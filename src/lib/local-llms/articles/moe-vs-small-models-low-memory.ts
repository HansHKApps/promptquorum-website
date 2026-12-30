// Big and Squeezed or Small and Sharp? Local LLMs for Small Computers (2026)
// Slug: moe-vs-small-models-low-memory  (cluster: local-llms, theme Hardware & Performance)
// Companion to: prompt-bites/best-moe-models-local-coding (model picks, not repeated here), local-llm-hardware-guide, how-much-vram-local-llm, fastest-local-llms-low-end-pcs
// Sources (read 2026-12-29, documentation and reports only, NO hands-on testing): huggingface.co model cards and file listings (Qwen4-35B-A3B, Qwen3.5-9B/4B, Qwen3.8-27B, Gemma 4 12B/E4B/26B A4B, gpt-oss-20b, unsloth/ggml-org/bartowski GGUF repos),
// unsloth.ai/docs/models/qwen4, hamutetublog.com, note.com (nobukofu_dev), dev.to (llms_query), arXiv 2511.15015 and 2612.20436 (abstracts only).
// Open points: no independent head-to-head of squeezed MoE vs small model; no first-hand Qwen4 speed on 16 GB, 24 GB or 16 GB Mac; Hamutetsu file size 33.75 GB vs 36.6 GB listed now; GPU behind Unsloth cache table unstated.
import type { Language } from "@/lib/blog/blogContent";
import type { LLMArticle } from "@/lib/local-llms/types";

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "none",
    nugget: "none-found",
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-29",
    dateModified: "2026-12-29",
    last_full_refresh: "2026-12-29",
    next_refresh_due: "2027-06-29",
    current_models_mentioned: ["Qwen4-35B-A3B", "Qwen3.6-35B-A3B", "Qwen3.8-27B", "Qwen3.5-9B", "Qwen3.5-4B", "Gemma 4 12B", "Gemma 4 E4B", "Gemma 4 26B A4B", "gpt-oss-20b"],
    current_hardware_mentioned: ["8 GB RAM", "16 GB RAM with integrated graphics", "8 GB VRAM + 32 GB RAM", "16 GB VRAM", "24 GB VRAM", "16 GB Apple unified memory"],
    theme: "Hardware & Performance",
    title: "Big and Squeezed or Small and Sharp? Local LLMs for Small Computers (2026)",
    seoTitle: "Local LLMs for Small Computers: MoE or Small Model (2026)",
    metaDescription: "Pick a local LLM for 8, 16 or 24 GB: a start-pick table with real file sizes, MoE vs small-model trade-offs, offloading speeds and a source for each claim.",
    twitterDescription: "Start picks for 8, 16 and 24 GB computers, real file sizes and reported speeds, with a source and label for every row.",
    intro: "The largest model that fits your memory is not automatically the best one to run. This guide helps you pick a model for the computer you already own, using official file sizes and community reports, and says where evidence is missing. PromptQuorum has not tested these setups.",
    readTime: "11 min read",
    educationalLevel: "Intermediate",
    primaryTerm: "MoE vs small models on low memory",
    targetKeywords: ["best moe model for 16gb vram", "best small moe models", "local llm 8gb vram", "local llm 16gb ram", "qwen4 35b a3b 16gb", "moe vs dense local llm", "run moe model without gpu"],
    leadAnswerBlock: "**Start with a small model that fits fully in your fastest memory, and move to a big, heavily quantized mixture-of-experts (MoE) model only if you have the RAM, an SSD and patience for slower loading.** The largest model that fits is not automatically the best one.",
    toc: [
      { label: "Key Takeaways", anchor: "#tldr" },
      { label: "Short Answer", anchor: "#short-answer" },
      { label: "Quick Pick by Memory Size", anchor: "#glance" },
      { label: "Starting Picks by Computer", anchor: "#hardware" },
      { label: "Example: 16 GB Mac", anchor: "#mac-scenario" },
      { label: "MoE Needs Memory for All Weights", anchor: "#moe" },
      { label: "Quantization: Build Over Bit Count", anchor: "#quantization" },
      { label: "Offloading and Speed", anchor: "#speed" },
      { label: "Big and Squeezed or Small and Sharp", anchor: "#compare" },
      { label: "Reported Setups and Sources", anchor: "#reports" },
      { label: "Three-Step Setup", anchor: "#setup" },
      { label: "When MoE Is Not the Right Choice", anchor: "#not-moe" },
      { label: "Frequently Asked Questions", anchor: "#faq" },
      { label: "How We Checked This Page", anchor: "#method" },
      { label: "Sources", anchor: "#sources" },
      { label: "Related Reading", anchor: "#related" }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Key Takeaways",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "On a small computer, a 9B to 12B model that fits entirely in VRAM or RAM is the safe start, and a 35B MoE model such as Qwen4-35B-A3B is a step-up that needs 16 GB or more of combined memory plus an SSD."
          },
          {
            type: "plain-terms",
            text: "A MoE model uses only a few of its parts for each word, but all parts must still be stored somewhere, so it saves speed, not space."
          }
        ],
        items: [
          "**Rule:** the largest model that fits is not automatically the best; speed, context length and quality at your bit count all matter.",
          "**Memory:** a MoE model needs room for all its weights. Qwen4-35B-A3B activates 3B of 35B parameters per token, yet its 4-bit files are 32 to 37 GB.",
          "**Squeezing:** Unsloth lists 2-bit builds at 12 to 16 GB of combined RAM and VRAM, with the 11.5 GB lookup table on SSD. Quality at that size depends on the build.",
          "**Evidence:** the only first-hand speed reports we read are two 8 GB GPU PCs at about 22 and 27 tokens per second with experts in RAM. Nothing on this page was tested by PromptQuorum.",
          "**Start small:** Qwen3.5-9B (5.68 GB at Q4_K_M) or Gemma 4 12B (6.98 GB QAT) leaves room for context on most 16 GB systems."
        ]
      },
      shortAnswer: {
        id: "short-answer",
        title: "The Largest Model That Fits Is Not Automatically the Best",
        content: [
          "**Pick by what runs comfortably, not by what loads.** A model that barely loads can leave no room for context, push the operating system into swapping, or read weights from disk for every answer.",
          "Use this order: first a small dense model that fits fully in your fastest memory (VRAM on a graphics card, unified memory on a Mac, RAM on a PC without one). Measure its speed on your own prompts. Only then try a bigger MoE model, and keep the small one as your fallback.",
          "This page is a decision guide. For a list of MoE models for programming and their memory tiers, see [best MoE models for local coding](/prompt-bites/best-moe-models-local-coding)."
        ]
      },
      glance: {
        id: "glance",
        title: "Quick Pick by Memory Size",
        content: [
          "**Find your computer, start with the model in the middle column, and treat the last column as an experiment.** Sizes, limits and sources are in the detailed table below."
        ],
        columns: ["Your computer", "Start with", "Try next"],
        rows: [
          { "Your computer": "8 GB total RAM, no GPU", "Start with": "Qwen3.5-4B", "Try next": "Gemma 4 E4B" },
          { "Your computer": "16 GB RAM, integrated graphics", "Start with": "Qwen3.5-9B", "Try next": "Gemma 4 12B" },
          { "Your computer": "16 GB Apple unified memory", "Start with": "Gemma 4 12B", "Try next": "Qwen3.5-9B at Q8_0" },
          { "Your computer": "8 GB VRAM + 32 GB RAM", "Start with": "Qwen3.5-9B", "Try next": "Qwen4-35B-A3B (MoE experiment)" },
          { "Your computer": "16 GB VRAM", "Start with": "Gemma 4 12B", "Try next": "Gemma 4 26B A4B" },
          { "Your computer": "24 GB VRAM", "Start with": "Qwen3.8-27B", "Try next": "Qwen4-35B-A3B" }
        ],
        note: "Same picks as the detailed table below. This is our judgement based on official file sizes; the community reports are labelled in the reports table."
      },
      hardware: {
        id: "hardware",
        title: "Starting Picks by Computer",
        content: [
          "**One row per computer type, with a safe start and a step-up.** VRAM is memory on the graphics card, system RAM is the PC's main memory, and unified memory is one pool shared by CPU and GPU on a Mac. The numbers are never interchangeable: a 16 GB Mac is not a 16 GB graphics card."
        ],
        columns: ["Your computer", "Safe start", "Step-up", "Main limit", "Basis"],
        rows: [
          { "Your computer": "8 GB total RAM, no GPU", "Safe start": "Qwen3.5-4B Q4_K_M, 2.74 GB", "Step-up": "Gemma 4 E4B QAT Q4_0, 5.15 GB", "Main limit": "CPU speed; short context", Basis: "Judgement; sizes official" },
          { "Your computer": "16 GB RAM, integrated graphics", "Safe start": "Qwen3.5-9B Q4_K_M, 5.68 GB", "Step-up": "Gemma 4 12B QAT Q4_0, 6.98 GB", "Main limit": "RAM shared with the system", Basis: "Judgement; sizes official" },
          { "Your computer": "8 GB VRAM + 32 GB RAM", "Safe start": "Qwen3.5-9B Q4_K_M, 5.68 GB", "Step-up": "Qwen4-35B-A3B UD-Q4_K_XL, experts in RAM", "Main limit": "Step-up reads SSD; RAM use grows", Basis: "Step-up: community report" },
          { "Your computer": "16 GB VRAM", "Safe start": "Gemma 4 12B QAT Q4_0, 6.98 GB", "Step-up": "Gemma 4 26B A4B QAT Q4_0, 14.44 GB", "Main limit": "26B A4B leaves little for context", Basis: "Judgement; sizes official" },
          { "Your computer": "24 GB VRAM", "Safe start": "Qwen3.8-27B UD-Q4_K_M, 16.56 GB", "Step-up": "Qwen4-35B-A3B UD-IQ4_XS, table on SSD", "Main limit": "Step-up: 32 GB download, 20.5 GB resident", Basis: "Step-up: vendor advice" },
          { "Your computer": "16 GB Apple unified memory", "Safe start": "Gemma 4 12B QAT Q4_0, 6.98 GB", "Step-up": "Qwen3.5-9B Q8_0, 9.53 GB", "Main limit": "macOS shares the same 16 GB", Basis: "Judgement; sizes official" }
        ],
        note: "Sizes are Hugging Face file listings read on 29 December 2026. Resident memory also needs context cache and runtime overhead, so leave headroom. PromptQuorum did not test any of these setups.",
        itemHeadings: true
      },
      scenario: {
        id: "mac-scenario",
        title: "Example: Why a 16 GB Mac Starts With a 12B Model",
        content: [
          "**In our view, a 16 GB Mac used as a local assistant is better served by a 12B model than by a big MoE model.** This is an editorial judgement from file sizes, not a speed test; we found no independent comparison of the two on a 16 GB Mac.",
          "The sizes explain it. Gemma 4 12B QAT is 6.98 GB, which leaves about 9 GB of the shared 16 GB for macOS, your apps and the context cache. The 4-bit Qwen4-35B-A3B files are 32 to 37 GB, and even the 2-bit builds that Unsloth lists need 12 to 16 GB of combined memory with the lookup table on SSD, so they would take nearly the whole machine.",
          "Try this order: run the 12B model on your own prompts and note speed and answer quality. Move to a squeezed MoE build only if the 12B model is not enough, and keep it as your fallback.",
          "**Next steps:** check what fits in [How much VRAM a local LLM needs](/local-llms/how-much-vram-local-llm), compare computers in the [Local LLM hardware guide](/local-llms/local-llm-hardware-guide), or see [Fastest local LLMs for low-end PCs](/local-llms/fastest-local-llms-low-end-pcs)."
        ]
      },
      moe: {
        id: "moe",
        title: "A MoE Model Needs Memory for All Weights, Not Just the Active Ones",
        content: [
          "**Active parameters set the work per token; total parameters set the storage.** The [Qwen4-35B-A3B model card](https://huggingface.co/Qwen/Qwen4-35B-A3B) lists 35B parameters with 3B activated, 256 experts of which 8 routed plus 1 shared are used per token, and a 20B n-gram embedding table plus 2B for multi-token prediction. The licence is Apache 2.0.",
          "The router picks different experts for each token, so every expert may be needed at any moment. All weights must therefore be reachable: in VRAM, in RAM or memory-mapped from disk. Each step down that list costs speed.",
          "The n-gram table behaves differently from the experts. [Unsloth](https://unsloth.ai/docs/models/qwen4) says Qwen4 keeps it on SSD and that its tooling moves it there automatically, cutting RAM and VRAM use by over 30%. That is why a roughly 36 GB download can need only about 22 GB resident: the [ggml-org Q4_K_M table](https://huggingface.co/ggml-org/Qwen4-35B-A3B-GGUF), as quoted by [one user](https://note.com/nobukofu_dev/n/n7df7b15b57ce?hl=en), lists a 36.0 GB file with 21.9 GB resident.",
          "Memory can also look free at first. The same user measured free RAM falling from 26.4 GB after loading to 8.4 GB after two long generations, because experts are read from the file on demand."
        ],
        note: "Label: model figures are official specification; the resident-memory figures are a community report. The 22 GB is RAM and VRAM combined, not graphics memory alone."
      },
      quantization: {
        id: "quantization",
        title: "Quantization: The Specific Build Matters More Than the Bit Count",
        content: [
          "**Two builds with the same bit label can differ in size and quality.** Bartowski's IQ2_M file is 25.52 GB while Unsloth's UD-IQ2_M is 26.6 GB, and in Unsloth's own test UD-IQ3_XXS scored higher than the larger UD-Q3_K_XL. Builds keep sensitive layers at higher precision, so judge a build, not a number.",
          "Unsloth tested its Qwen4 builds on 300 questions with four samples each (GSM8K, MATH-500, CRUXEval-O, MMLU-Pro) and reports 95.3% for the BF16 original. Accuracy gaps of about one point between neighbouring builds are within what such a test can show, so treat them as ties."
        ],
        columns: ["Build (Unsloth)", "Download", "Resident*", "Accuracy**", "Top-1 match"],
        rows: [
          { "Build (Unsloth)": "UD-IQ1_S (1-bit)", Download: "21.3 GB", "Resident*": "9.8 GB", "Accuracy**": "89.6%", "Top-1 match": "80.1%" },
          { "Build (Unsloth)": "UD-IQ2_XS (2-bit)", Download: "24.5 GB", "Resident*": "13.0 GB", "Accuracy**": "93.8%", "Top-1 match": "85.4%" },
          { "Build (Unsloth)": "UD-IQ2_S (2-bit)", Download: "25.5 GB", "Resident*": "14.0 GB", "Accuracy**": "94.7%", "Top-1 match": "86.8%" },
          { "Build (Unsloth)": "UD-IQ3_XXS (3-bit)", Download: "28.7 GB", "Resident*": "17.2 GB", "Accuracy**": "94.8%", "Top-1 match": "90.0%" },
          { "Build (Unsloth)": "UD-Q3_K_XL (3-bit)", Download: "30.9 GB", "Resident*": "19.4 GB", "Accuracy**": "94.0%", "Top-1 match": "91.4%" },
          { "Build (Unsloth)": "UD-IQ4_XS (4-bit)", Download: "32.0 GB", "Resident*": "20.5 GB", "Accuracy**": "95.2%", "Top-1 match": "91.8%" },
          { "Build (Unsloth)": "UD-Q4_K_XL (4-bit)", Download: "36.2 GB", "Resident*": "24.7 GB", "Accuracy**": "95.0%", "Top-1 match": "93.2%" }
        ],
        note: "*Weights with the lookup table on disk. **Vendor-reported accuracy on its own 300-question test; BF16 scored 95.3%. Top-1 match is how often the build picks the same next token as BF16. Label: community report from the quantizer, not independent. Mixed 2-bit research exists, for example [arXiv 2612.20436](https://arxiv.org/abs/2612.20436), which reports under 3 points average accuracy loss on three MoE models with a special precision allocator, but that method is not the same as downloading a GGUF file.",
        itemHeadings: true
      },
      speed: {
        id: "speed",
        title: "Offloading Moves the Bottleneck From Compute to Memory",
        content: [
          "**Five numbers describe speed, and offloading hurts them differently.** Loading time is reading the file from disk. Time to first token is mostly prompt processing, the rate at which your input is read. Generation speed is how fast new tokens appear and is mainly limited by memory bandwidth: each token reads the active weights, so slower memory means slower words. A CPU/GPU split decides which weights sit in which memory.",
          "Fewer active parameters do not guarantee more speed on a small computer. A [research system for single-GPU MoE serving](https://arxiv.org/abs/2511.15015) notes that offloading pays expert-loading costs on the critical path when many experts are used, and the reports below show the effect:"
        ],
        items: [
          "**Loading:** on an 8 GB GPU with 32 GB RAM, the [Hamutetsu report](https://hamutetublog.com/en/qwen4-35b-a3b-8gb-vram-llama-cpp/) says the server was ready in about 20 seconds, but the first answer took minutes because weights were still being read from the SSD (community report).",
          "**Prompt processing:** the [note.com user](https://note.com/nobukofu_dev/n/n7df7b15b57ce?hl=en) measured about 540 tokens per second with experts in RAM, so a 20,000-token prompt takes roughly 37 seconds (our arithmetic on that figure).",
          "**Context:** Qwen4 uses sparse attention in only 10 of its 40 layers, so its cache is small; the same user calculated about 1.4 GB at 128K tokens. A 128K setting looked like it fit in VRAM, but GPU memory had spilled into shared memory and loading was about 40% slower, so they settled on 96K."
        ],
        columns: ["--n-cpu-moe", "Total VRAM", "Generation"],
        rows: [
          { "--n-cpu-moe": "40 (all experts on CPU)", "Total VRAM": "4.5 GB", Generation: "about 20 tok/s" },
          { "--n-cpu-moe": "36", "Total VRAM": "6.7 GB", Generation: "about 22 tok/s" },
          { "--n-cpu-moe": "35", "Total VRAM": "7.2 GB", Generation: "about 21 tok/s" },
          { "--n-cpu-moe": "34", "Total VRAM": "7.6 to 7.9 GB", Generation: "5 to 23 tok/s" }
        ],
        note: "Community report, RTX 2080 SUPER 8 GB, 32 GB RAM, llama.cpp b13145, UD-Q4_K_XL, Hamutetsu, read 29 December 2026. Moving every expert to the GPU side gained about 10%; at 34 a browser using a little VRAM pushed it into shared memory and speed fell to around 5 tok/s.",
        itemHeadings: true
      },
      compare: {
        id: "compare",
        title: "Big and Squeezed or Small and Sharp Depends on the Job",
        content: [
          "**There is no universal winner, and we found no independent test comparing a squeezed 35B MoE with a 9B to 12B model on the same hardware.** The table gives a starting lean and says how solid the evidence is."
        ],
        columns: ["Job", "Lean toward", "Why", "Evidence"],
        rows: [
          { Job: "Chat", "Lean toward": "Small and sharp", Why: "Fast replies matter; 9B to 12B is usually enough", Evidence: "Judgement" },
          { Job: "Writing", "Lean toward": "Small first, big if style falls short", Why: "Long outputs reward steady speed", Evidence: "Judgement" },
          { Job: "Coding", "Lean toward": "Big, if prompts load fast", Why: "Vendor scores favour the 35B MoE", Evidence: "Vendor claim only" },
          { Job: "Agents", "Lean toward": "Big only with strong prompt speed", Why: "Long contexts, many tool turns", Evidence: "Judgement; thin" }
        ],
        note: "Unsloth reports 61.8 on DeepSWE v1.1 and 21.2 on Terminal-Bench 4.1 for Qwen4-35B-A3B; we found no like-for-like figure for a small model on those tests. The Qwen4 model card also warns that lower reasoning effort can raise total task time in multi-turn agent work.",
        itemHeadings: true
      },
      reports: {
        id: "reports",
        title: "Reported Setups and Their Sources",
        content: [
          "**Each row is one report with its build, size and conditions.** None of these runs was repeated by PromptQuorum. Speeds are single-machine results and will differ on your hardware."
        ],
        columns: ["Setup", "Build and size", "Runtime and offload", "Reported speed", "Source, date, label"],
        rows: [
          {
            Setup: "8 GB VRAM, 32 GB RAM, RTX 2080 SUPER",
            "Build and size": "Qwen4-35B-A3B UD-Q4_K_XL, 33.75 GB as reported (36.6 GB listed now)",
            "Runtime and offload": "llama.cpp b13145; 36 expert layers on CPU, 16K context; about 20 GB RAM in use",
            "Reported speed": "about 22 tok/s, 6.7 GB VRAM",
            "Source, date, label": "[Hamutetsu](https://hamutetublog.com/en/qwen4-35b-a3b-8gb-vram-llama-cpp/), Dec 2026; community report"
          },
          {
            Setup: "8 GB VRAM (RTX 5060), 48 GB RAM",
            "Build and size": "Qwen4-35B-A3B Q4_K_M, 36.0 GB file, 21.9 GB resident",
            "Runtime and offload": "llama.cpp b12974; all experts in RAM; 96K context",
            "Reported speed": "about 27 tok/s, prompt about 540 tok/s",
            "Source, date, label": "[note.com](https://note.com/nobukofu_dev/n/n7df7b15b57ce?hl=en), 6 Dec 2026; community report"
          },
          {
            Setup: "16 GB and 24 GB GPUs",
            "Build and size": "Qwen4-35B-A3B UD-IQ2_S (25.5 GB) and UD-IQ4_XS (32.0 GB)",
            "Runtime and offload": "Unsloth Desktop or llama.cpp; table on SSD; expert cache option",
            "Reported speed": "Decode 127 vs 70 tok/s (16 GB), 131 to 138 vs 69 to 72 (24 GB)",
            "Source, date, label": "[Unsloth](https://unsloth.ai/docs/models/qwen4), 28 Dec 2026; vendor report, GPU model not stated"
          },
          {
            Setup: "Mac M5 Max, 128 GB",
            "Build and size": "Qwen4-35B-A3B MLX 4-bit, 34.0 GB, peak 35.0 GB",
            "Runtime and offload": "mlx-lm; no offload; text only",
            "Reported speed": "75 tok/s decode at 512-token prompt",
            "Source, date, label": "[Unsloth](https://unsloth.ai/docs/models/qwen4), 28 Dec 2026; vendor report. Does not fit a 16 GB Mac"
          },
          {
            Setup: "8 GB and 16 GB GPUs, small models",
            "Build and size": "Qwen3.5-9B Q4_K_M 5.68 GB; Gemma 4 12B QAT 6.98 GB; Gemma 4 26B A4B QAT 14.44 GB",
            "Runtime and offload": "llama.cpp-compatible GGUF; no offload needed for the first two",
            "Reported speed": "None found",
            "Source, date, label": "File sizes from [Hugging Face](https://huggingface.co/google/gemma-4-12B-it-qat-q4_0-gguf), 29 Dec 2026; official. Picks follow [dev.to](https://dev.to/llms_query/best-local-llm-for-16gb-vram-and-8gb-2026-picks-that-actually-fit-pk), 17 Dec 2026; community"
          }
        ],
        note: "Small-model cache estimates from the dev.to author, at 32K tokens with a 16-bit cache: about 0.8 GB for gpt-oss-20b, 0.9 GB for Gemma 4 12B and 26B A4B, 1.1 GB for Qwen3.5-9B. Estimates, not measurements.",
        itemHeadings: true
      },
      setup: {
        id: "setup",
        title: "Three Steps to a Setup That Fits",
        content: ["**Measure, start small, then step up.** The steps below are editorial judgement, using flags documented by the sources above."],
        numberedItems: [
          { title: "Write down your three memory numbers", whyItMatters: "VRAM, system RAM and unified memory are different pools. Subtract what the operating system and other apps use, then compare with the file size plus context cache." },
          { title: "Run a small model first and note its speed", whyItMatters: "A 5 to 7 GB model such as Qwen3.5-9B Q4_K_M gives a baseline for speed and quality on your own prompts, and stays your fallback." },
          { title: "Step up to a MoE build and watch memory", whyItMatters: "Use a recent llama.cpp build, since Unsloth says Qwen4 support starts in mainline from pull request 33626. Keep headroom: free RAM can fall during use, and spill into shared GPU memory slows generation sharply." }
        ],
        codeBlock: "llama-server -m Qwen4-35B-A3B-UD-Q4_K_XL-00001-of-00002.gguf --load-mode mmap --lazy-mode on -ot per_layer_token_embd=CPU -ngl 99 --n-cpu-moe 36 -c 16384 --jinja",
        codeLanguage: "bash",
        note: "Example from the Hamutetsu report for 8 GB VRAM and 32 GB RAM. Lower --n-cpu-moe moves more experts to the GPU; raise it toward 40 if speed drops."
      },
      notMoe: {
        id: "not-moe",
        title: "When a MoE Model Is Not the Right Choice",
        content: ["**Choose a small dense model when any of these apply.** These are editorial judgements built on the reports above."],
        items: [
          "**Your combined RAM and VRAM is below the build's resident size.** Experts then come from SSD during use, and replies stall.",
          "**You have 8 GB of RAM and no graphics card.** Even the smallest Qwen4 builds list 10 to 11 GB.",
          "**You need quick answers to short questions.** Loading and first-answer delays favour a model that sits fully in memory.",
          "**Other programs compete for memory.** A browser using a little VRAM triggered a drop to about 5 tok/s in one report.",
          "**Your runtime is older.** New architectures need current builds; the note.com author could not confirm Ollama support in their version.",
          "**Disk space is short.** The 4-bit files are 32 to 37 GB, and 8-bit builds reach 62 GB."
        ]
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Can I run Qwen4-35B-A3B on 16 GB?",
            a: "Not at 4-bit, where the files are 32 to 37 GB. Unsloth lists 2-bit builds at 12 to 16 GB of combined RAM and VRAM with the lookup table on SSD, and reports 93.8 to 94.7% accuracy for UD-IQ2_XS and UD-IQ2_S against 95.3% for BF16 on its own test. We have not tested it, so try a small model first."
          },
          {
            q: "Does MoE save memory?",
            a: "No. A MoE model uses fewer parameters per token, which saves compute and bandwidth, but all experts must still be stored in VRAM, RAM or on disk. Qwen4-35B-A3B activates 3B parameters yet ships 35B plus a 20B lookup table."
          },
          {
            q: "Which quantization should I choose?",
            a: "Choose the largest build that leaves headroom for context, and prefer 4-bit when it fits. Quality differs by build, not only by bit count: in Unsloth's test UD-IQ3_XXS (94.8%) beat the larger UD-Q3_K_XL (94.0%). Treat gaps near one point as ties."
          },
          {
            q: "Is a MoE model worth it without a graphics card?",
            a: "Usually not on 8 GB of RAM. One report ran Qwen4-35B-A3B with all experts in 32 GB of RAM at about 20 tokens per second, but it still used an 8 GB graphics card for the other layers; we found no pure CPU report. Without enough RAM, a small dense model is the safer choice."
          },
          {
            q: "What is the difference between VRAM, system RAM and unified memory?",
            a: "VRAM sits on the graphics card, system RAM is the PC's main memory, and unified memory is one shared pool on Apple silicon. Do not add or swap them in your head: a 16 GB Mac must also hold macOS, and a 16 GB card holds only the model and its cache."
          },
          {
            q: "Why does a 36 GB download need only about 22 GB in memory?",
            a: "Part of Qwen4 is a lookup table that is read on demand and can stay on SSD. The ggml-org Q4_K_M table, as quoted by a user, lists a 36.0 GB file with 21.9 GB resident. The figure covers RAM and VRAM together, not graphics memory alone."
          },
          {
            q: "How much context can I use?",
            a: "It depends on the cache, which differs by architecture. Qwen4 uses sparse attention in only 10 of 40 layers, and one user calculated about 1.4 GB at 128K tokens, yet found 96K the practical limit on 8 GB VRAM. Test your own length and check for spill into shared memory."
          },
          {
            q: "Should I pick a squeezed 2-bit big model or a 4-bit small model?",
            a: "We found no independent comparison. Start with the small 4-bit model for chat and writing, and test the big one for coding if prompts load quickly. Judge both on your own prompts, not on a leaderboard."
          }
        ]
      },
      method: {
        id: "method",
        title: "How We Checked This Page",
        content: [
          "**Every row carries one of three labels.** Official specification means a model card or file listing from the publisher, read on 29 December 2026. Community report means a named person's own setup, or a quantizer's own test. Editorial judgement means PromptQuorum's reasoning from those facts. A row without a source is marked as judgement.",
          "**PromptQuorum has not tested these setups.** We read documentation and reports only. Not verified: independent head-to-head quality of a squeezed MoE against a small model; any first-hand Qwen4 speed on 16 GB, 24 GB or a 16 GB Mac; speeds for the small models; the GPU behind Unsloth's cache table. One blog gives 3.8B active parameters for Qwen4 where the model card says 3B; we use the card."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "Official: [Qwen4-35B-A3B model card](https://huggingface.co/Qwen/Qwen4-35B-A3B) (repository created 3 December 2026, Apache 2.0, updated 7 December 2026 for the multi-token prediction module).",
          "Official: model cards and GGUF listings for [Qwen3.5-9B](https://huggingface.co/Qwen/Qwen3.5-9B), [Qwen3.5-4B](https://huggingface.co/Qwen/Qwen3.5-4B), [Qwen3.8-27B](https://huggingface.co/Qwen/Qwen3.8-27B), [Gemma 4 26B A4B](https://huggingface.co/google/gemma-4-26B-A4B-it) (25.2B total, 3.8B active) and [Gemma 4 12B](https://huggingface.co/google/gemma-4-12B-it), all Apache 2.0, plus [gpt-oss-20b](https://huggingface.co/openai/gpt-oss-20b).",
          "Vendor: [Unsloth Qwen4 guide](https://unsloth.ai/docs/models/qwen4), updated 28 December 2026, and [Unsloth GGUF files](https://huggingface.co/unsloth/Qwen4-35B-A3B-GGUF).",
          "Community: [Hamutetsu's Workshop, Qwen4 on 8 GB VRAM](https://hamutetublog.com/en/qwen4-35b-a3b-8gb-vram-llama-cpp/); [note.com, nobukofu_dev, 6 December 2026](https://note.com/nobukofu_dev/n/n7df7b15b57ce?hl=en); [dev.to, best local LLM for 16 GB and 8 GB](https://dev.to/llms_query/best-local-llm-for-16gb-vram-and-8gb-2026-picks-that-actually-fit-pk), 17 December 2026.",
          "Research: [arXiv 2511.15015, Dynamic Expert Quantization](https://arxiv.org/abs/2511.15015) and [arXiv 2612.20436, precision allocation in MoE models](https://arxiv.org/abs/2612.20436). The [Qwen4 benchmark matrix on GitHub](https://github.com/lifeidle/Qwen4-35B-A3B-Benchmarks) was read but not used, since many rows come from forks and derivative weights."
        ]
      },
      related: {
        id: "related",
        title: "Related Reading",
        items: [
          "[Best MoE models for local coding](/prompt-bites/best-moe-models-local-coding) for model picks by coding task.",
          "[Local LLM hardware guide](/local-llms/local-llm-hardware-guide) for choosing a computer.",
          "[How much VRAM a local LLM needs](/local-llms/how-much-vram-local-llm) for the memory arithmetic.",
          "[Fastest local LLMs for low-end PCs](/local-llms/fastest-local-llms-low-end-pcs) for CPU-only setups."
        ]
      }
    }
  },
  de: {
    originalSource: "none",
    nugget: "none-found",
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-29",
    dateModified: "2026-12-29",
    last_full_refresh: "2026-12-29",
    next_refresh_due: "2027-06-29",
    current_models_mentioned: ["Qwen4-35B-A3B", "Qwen3.6-35B-A3B", "Qwen3.8-27B", "Qwen3.5-9B", "Qwen3.5-4B", "Gemma 4 12B", "Gemma 4 E4B", "Gemma 4 26B A4B", "gpt-oss-20b"],
    current_hardware_mentioned: ["8 GB RAM", "16 GB RAM mit integrierter Grafik", "8 GB VRAM + 32 GB RAM", "16 GB VRAM", "24 GB VRAM", "16 GB Apple Unified Memory"],
    theme: "Hardware & Performance",
    title: "Groß und gequetscht oder klein und scharf? Lokale LLMs für kleine Rechner (2026)",
    seoTitle: "Lokale LLMs für kleine PCs: MoE oder kleines Modell (2026)",
    metaDescription: "Lokales LLM für 8, 16 oder 24 GB wählen: Tabelle mit Startempfehlungen, echten Dateigrößen, MoE-Abwägung, Offloading-Tempo und Quelle je Aussage.",
    twitterDescription: "Startempfehlungen für Rechner mit 8, 16 und 24 GB, echte Dateigrößen und berichtete Geschwindigkeiten, je Zeile mit Quelle und Kennzeichnung.",
    intro: "Das größte Modell, das in den Speicher passt, ist nicht automatisch das beste. Diese Anleitung hilft Ihnen, für den Rechner, den Sie schon besitzen, ein Modell zu wählen – mit offiziellen Dateigrößen und Erfahrungsberichten – und nennt offen, wo Belege fehlen. PromptQuorum hat diese Konfigurationen nicht getestet.",
    readTime: "11 Min. Lesezeit",
    educationalLevel: "Intermediate",
    primaryTerm: "MoE vs small models on low memory",
    targetKeywords: ["bestes moe modell 16gb vram", "kleine moe modelle lokal", "lokales llm 8gb vram", "lokales llm 16gb ram", "qwen4 35b a3b 16gb", "moe vs dense lokales llm", "moe modell ohne grafikkarte"],
    leadAnswerBlock: "**Beginnen Sie mit einem kleinen Modell, das vollständig in Ihren schnellsten Speicher passt, und wechseln Sie nur zu einem großen, stark quantisierten Mixture-of-Experts-Modell (MoE), wenn Sie genug RAM, eine SSD und Geduld für langsameres Laden haben.** Das größte passende Modell ist nicht automatisch das beste.",
    toc: [
      { label: "Zusammenfassung", anchor: "#tldr" },
      { label: "Kurze Antwort", anchor: "#short-answer" },
      { label: "Schnellauswahl nach Speichergröße", anchor: "#glance" },
      { label: "Startempfehlungen je Rechner", anchor: "#hardware" },
      { label: "Beispiel: Mac mit 16 GB", anchor: "#mac-scenario" },
      { label: "MoE braucht Speicher für alle Gewichte", anchor: "#moe" },
      { label: "Quantisierung: Build vor Bit-Zahl", anchor: "#quantization" },
      { label: "Offloading und Tempo", anchor: "#speed" },
      { label: "Groß und gequetscht oder klein und scharf", anchor: "#compare" },
      { label: "Berichte und Quellen", anchor: "#reports" },
      { label: "Einrichtung in drei Schritten", anchor: "#setup" },
      { label: "Wann MoE nicht die richtige Wahl ist", anchor: "#not-moe" },
      { label: "Häufig gestellte Fragen", anchor: "#faq" },
      { label: "So wurde diese Seite geprüft", anchor: "#method" },
      { label: "Quellen", anchor: "#sources" },
      { label: "Weiterführende Artikel", anchor: "#related" }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Auf einem kleinen Rechner ist ein Modell mit 9B bis 12B, das vollständig in VRAM oder RAM passt, der sichere Start; ein 35B-MoE-Modell wie Qwen4-35B-A3B ist der nächste Schritt und braucht 16 GB oder mehr kombinierten Speicher plus SSD."
          },
          {
            type: "plain-terms",
            text: "Ein MoE-Modell nutzt je Wort nur wenige seiner Teile, aber alle Teile müssen irgendwo gespeichert sein – es spart also Tempo, nicht Platz."
          }
        ],
        items: [
          "**Regel:** Das größte passende Modell ist nicht automatisch das beste; Tempo, Kontextlänge und die Qualität bei Ihrer Bit-Zahl zählen mit.",
          "**Speicher:** Ein MoE-Modell braucht Platz für alle Gewichte. Qwen4-35B-A3B aktiviert 3B von 35B Parametern pro Token, die 4-Bit-Dateien sind trotzdem 32 bis 37 GB groß.",
          "**Quetschen:** Unsloth nennt für 2-Bit-Builds 12 bis 16 GB kombinierten RAM und VRAM, die 11,5-GB-Lookup-Tabelle liegt auf der SSD. Die Qualität bei dieser Größe hängt vom Build ab.",
          "**Belege:** Die einzigen Tempo-Berichte aus erster Hand, die wir gelesen haben, stammen von zwei PCs mit 8-GB-Grafikkarte: etwa 22 und 27 Token pro Sekunde mit Experten im RAM. PromptQuorum hat auf dieser Seite nichts selbst getestet.",
          "**Klein anfangen:** Qwen3.5-9B (5,68 GB bei Q4_K_M) oder Gemma 4 12B (6,98 GB QAT) lässt auf den meisten 16-GB-Systemen Platz für Kontext."
        ]
      },
      shortAnswer: {
        id: "short-answer",
        title: "Das größte passende Modell ist nicht automatisch das beste",
        content: [
          "**Wählen Sie nach dem, was bequem läuft, nicht nach dem, was sich gerade laden lässt.** Ein Modell, das knapp passt, lässt oft keinen Platz für den Kontext, treibt das Betriebssystem ins Auslagern oder liest die Gewichte bei jeder Antwort von der Platte.",
          "Gehen Sie in dieser Reihenfolge vor: zuerst ein kleines dichtes Modell, das vollständig in Ihren schnellsten Speicher passt (VRAM bei einer Grafikkarte, Unified Memory beim Mac, RAM bei einem PC ohne Grafikkarte). Messen Sie das Tempo mit Ihren eigenen Prompts. Erst danach ein größeres MoE-Modell ausprobieren – und das kleine als Rückfall behalten.",
          "Diese Seite ist ein Entscheidungshelfer. Eine Liste von MoE-Modellen für das Programmieren mit Speicherstufen finden Sie unter [beste MoE-Modelle für lokales Coding](/de/prompt-bites/best-moe-models-local-coding)."
        ]
      },
      glance: {
        id: "glance",
        title: "Schnellauswahl nach Speichergröße",
        content: [
          "**Suchen Sie Ihren Rechner, starten Sie mit dem Modell in der mittleren Spalte und sehen Sie die letzte Spalte als Experiment.** Größen, Grenzen und Quellen stehen in der ausführlichen Tabelle darunter."
        ],
        columns: ["Ihr Rechner", "Start mit", "Danach probieren"],
        rows: [
          { "Ihr Rechner": "8 GB RAM gesamt, keine GPU", "Start mit": "Qwen3.5-4B", "Danach probieren": "Gemma 4 E4B" },
          { "Ihr Rechner": "16 GB RAM, integrierte Grafik", "Start mit": "Qwen3.5-9B", "Danach probieren": "Gemma 4 12B" },
          { "Ihr Rechner": "16 GB Unified Memory (Mac)", "Start mit": "Gemma 4 12B", "Danach probieren": "Qwen3.5-9B mit Q8_0" },
          { "Ihr Rechner": "8 GB VRAM + 32 GB RAM", "Start mit": "Qwen3.5-9B", "Danach probieren": "Qwen4-35B-A3B (MoE-Experiment)" },
          { "Ihr Rechner": "16 GB VRAM", "Start mit": "Gemma 4 12B", "Danach probieren": "Gemma 4 26B A4B" },
          { "Ihr Rechner": "24 GB VRAM", "Start mit": "Qwen3.8-27B", "Danach probieren": "Qwen4-35B-A3B" }
        ],
        note: "Dieselben Empfehlungen wie in der ausführlichen Tabelle darunter. Es ist unsere Einschätzung auf Basis der offiziellen Dateigrößen; die Community-Berichte sind in der Berichtstabelle gekennzeichnet."
      },
      hardware: {
        id: "hardware",
        title: "Startempfehlungen je Rechner",
        content: [
          "**Eine Zeile je Rechnertyp, mit sicherem Start und nächstem Schritt.** VRAM ist der Speicher auf der Grafikkarte, System-RAM der Hauptspeicher des PCs, Unified Memory ein gemeinsamer Speicher von CPU und GPU beim Mac. Diese Werte sind nie austauschbar: Ein Mac mit 16 GB ist keine Grafikkarte mit 16 GB."
        ],
        columns: ["Ihr Rechner", "Sicherer Start", "Nächster Schritt", "Hauptgrenze", "Grundlage"],
        rows: [
          { "Ihr Rechner": "8 GB RAM gesamt, keine GPU", "Sicherer Start": "Qwen3.5-4B Q4_K_M, 2,74 GB", "Nächster Schritt": "Gemma 4 E4B QAT Q4_0, 5,15 GB", "Hauptgrenze": "CPU-Tempo; kurzer Kontext", Grundlage: "Einschätzung; Größen offiziell" },
          { "Ihr Rechner": "16 GB RAM, integrierte Grafik", "Sicherer Start": "Qwen3.5-9B Q4_K_M, 5,68 GB", "Nächster Schritt": "Gemma 4 12B QAT Q4_0, 6,98 GB", "Hauptgrenze": "RAM wird mit dem System geteilt", Grundlage: "Einschätzung; Größen offiziell" },
          { "Ihr Rechner": "8 GB VRAM + 32 GB RAM", "Sicherer Start": "Qwen3.5-9B Q4_K_M, 5,68 GB", "Nächster Schritt": "Qwen4-35B-A3B UD-Q4_K_XL, Experten im RAM", "Hauptgrenze": "Liest von SSD; RAM-Bedarf wächst", Grundlage: "Nächster Schritt: Erfahrungsbericht" },
          { "Ihr Rechner": "16 GB VRAM", "Sicherer Start": "Gemma 4 12B QAT Q4_0, 6,98 GB", "Nächster Schritt": "Gemma 4 26B A4B QAT Q4_0, 14,44 GB", "Hauptgrenze": "26B A4B lässt wenig für Kontext", Grundlage: "Einschätzung; Größen offiziell" },
          { "Ihr Rechner": "24 GB VRAM", "Sicherer Start": "Qwen3.8-27B UD-Q4_K_M, 16,56 GB", "Nächster Schritt": "Qwen4-35B-A3B UD-IQ4_XS, Tabelle auf SSD", "Hauptgrenze": "Nächster Schritt: 32 GB Download, 20,5 GB resident", Grundlage: "Nächster Schritt: Herstellerhinweis" },
          { "Ihr Rechner": "16 GB Apple Unified Memory", "Sicherer Start": "Gemma 4 12B QAT Q4_0, 6,98 GB", "Nächster Schritt": "Qwen3.5-9B Q8_0, 9,53 GB", "Hauptgrenze": "macOS teilt sich dieselben 16 GB", Grundlage: "Einschätzung; Größen offiziell" }
        ],
        note: "Die Größen stammen aus den Hugging-Face-Dateilisten vom 29. Dezember 2026. Der resident benötigte Speicher umfasst zusätzlich Kontext-Cache und Laufzeit-Overhead, planen Sie also Reserve ein. PromptQuorum hat keine dieser Konfigurationen getestet.",
        itemHeadings: true
      },
      scenario: {
        id: "mac-scenario",
        title: "Beispiel: Warum ein Mac mit 16 GB mit einem 12B-Modell startet",
        content: [
          "**Unserer Einschätzung nach ist ein 12B-Modell für einen Mac mit 16 GB als lokaler Assistent besser geeignet als ein großes MoE-Modell.** Das ist eine redaktionelle Einschätzung aus Dateigrößen, kein Geschwindigkeitstest; einen unabhängigen Vergleich beider Modelle auf einem Mac mit 16 GB haben wir nicht gefunden.",
          "Die Größen erklären es. Gemma 4 12B QAT ist 6,98 GB groß; von den gemeinsamen 16 GB bleiben damit etwa 9 GB für macOS, Ihre Apps und den Kontext-Cache. Die 4-Bit-Dateien von Qwen4-35B-A3B sind 32 bis 37 GB groß, und selbst die 2-Bit-Builds, die Unsloth auflistet, brauchen 12 bis 16 GB gemeinsamen Speicher mit der Lookup-Tabelle auf der SSD. Sie würden also fast den ganzen Rechner belegen.",
          "Probieren Sie diese Reihenfolge: Lassen Sie das 12B-Modell mit Ihren eigenen Prompts laufen und notieren Sie Tempo und Antwortqualität. Wechseln Sie nur dann zu einem stark komprimierten MoE-Build, wenn das 12B-Modell nicht reicht, und behalten Sie es als Rückfalloption.",
          "**Nächste Schritte:** Prüfen Sie in [Wie viel VRAM ein lokales LLM braucht](/de/local-llms/how-much-vram-local-llm), was passt, vergleichen Sie Rechner im [Hardware-Ratgeber für lokale LLMs](/de/local-llms/local-llm-hardware-guide) oder lesen Sie [Schnellste lokale LLMs für schwache PCs](/de/local-llms/fastest-local-llms-low-end-pcs)."
        ]
      },
      moe: {
        id: "moe",
        title: "MoE braucht Speicher für alle Gewichte, nicht nur für die aktiven",
        content: [
          "**Die aktiven Parameter bestimmen den Rechenaufwand pro Token, die Gesamtparameter den Speicherbedarf.** Die [Modellkarte von Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B) nennt 35B Parameter mit 3B aktiviert, 256 Experten (je Token 8 geroutete plus 1 gemeinsamer) sowie eine n-Gramm-Embedding-Tabelle mit 20B und 2B für Multi-Token-Vorhersage. Die Lizenz ist Apache 2.0.",
          "Der Router wählt für jedes Token andere Experten, daher kann jeder Experte jederzeit gebraucht werden. Alle Gewichte müssen deshalb erreichbar sein: im VRAM, im RAM oder per Memory-Mapping von der Platte. Jede Stufe nach unten kostet Tempo.",
          "Die n-Gramm-Tabelle verhält sich anders als die Experten. [Unsloth](https://unsloth.ai/docs/models/qwen4) schreibt, Qwen4 halte sie auf der SSD und das Werkzeug verlagere sie automatisch dorthin, was den RAM- und VRAM-Bedarf um über 30 % senkt. Deshalb kann ein Download von rund 36 GB mit etwa 22 GB resident auskommen: Die [Q4_K_M-Tabelle von ggml-org](https://huggingface.co/ggml-org/Qwen4-35B-A3B-GGUF), wie von [einem Nutzer](https://note.com/nobukofu_dev/n/n7df7b15b57ce?hl=en) zitiert, nennt eine Datei mit 36,0 GB und 21,9 GB resident.",
          "Der Speicher kann anfangs auch freier aussehen, als er ist. Derselbe Nutzer maß, dass der freie RAM von 26,4 GB nach dem Laden auf 8,4 GB nach zwei langen Generierungen fiel, weil Experten bei Bedarf aus der Datei gelesen werden."
        ],
        note: "Kennzeichnung: Die Modellangaben sind offizielle Spezifikation; die Werte zum resident benötigten Speicher sind ein Erfahrungsbericht. Die 22 GB gelten für RAM und VRAM zusammen, nicht nur für den Grafikspeicher."
      },
      quantization: {
        id: "quantization",
        title: "Quantisierung: Der konkrete Build zählt mehr als die Bit-Zahl",
        content: [
          "**Zwei Builds mit demselben Bit-Label können sich in Größe und Qualität unterscheiden.** Die Datei IQ2_M von Bartowski ist 25,52 GB groß, Unsloths UD-IQ2_M 26,6 GB, und in Unsloths eigenem Test schnitt UD-IQ3_XXS besser ab als das größere UD-Q3_K_XL. Builds halten empfindliche Schichten in höherer Genauigkeit – beurteilen Sie also den Build, nicht die Zahl.",
          "Unsloth hat seine Qwen4-Builds mit 300 Fragen und je vier Durchläufen getestet (GSM8K, MATH-500, CRUXEval-O, MMLU-Pro) und nennt 95,3 % für das BF16-Original. Abstände von etwa einem Punkt zwischen benachbarten Builds liegen im Rauschen eines solchen Tests und sind als Gleichstand zu lesen."
        ],
        columns: ["Build (Unsloth)", "Download", "Resident*", "Genauigkeit**", "Top-1-Treffer"],
        rows: [
          { "Build (Unsloth)": "UD-IQ1_S (1 Bit)", Download: "21,3 GB", "Resident*": "9,8 GB", "Genauigkeit**": "89,6 %", "Top-1-Treffer": "80,1 %" },
          { "Build (Unsloth)": "UD-IQ2_XS (2 Bit)", Download: "24,5 GB", "Resident*": "13,0 GB", "Genauigkeit**": "93,8 %", "Top-1-Treffer": "85,4 %" },
          { "Build (Unsloth)": "UD-IQ2_S (2 Bit)", Download: "25,5 GB", "Resident*": "14,0 GB", "Genauigkeit**": "94,7 %", "Top-1-Treffer": "86,8 %" },
          { "Build (Unsloth)": "UD-IQ3_XXS (3 Bit)", Download: "28,7 GB", "Resident*": "17,2 GB", "Genauigkeit**": "94,8 %", "Top-1-Treffer": "90,0 %" },
          { "Build (Unsloth)": "UD-Q3_K_XL (3 Bit)", Download: "30,9 GB", "Resident*": "19,4 GB", "Genauigkeit**": "94,0 %", "Top-1-Treffer": "91,4 %" },
          { "Build (Unsloth)": "UD-IQ4_XS (4 Bit)", Download: "32,0 GB", "Resident*": "20,5 GB", "Genauigkeit**": "95,2 %", "Top-1-Treffer": "91,8 %" },
          { "Build (Unsloth)": "UD-Q4_K_XL (4 Bit)", Download: "36,2 GB", "Resident*": "24,7 GB", "Genauigkeit**": "95,0 %", "Top-1-Treffer": "93,2 %" }
        ],
        note: "*Gewichte, Lookup-Tabelle auf der Platte. **Vom Hersteller berichtete Genauigkeit im eigenen 300-Fragen-Test; BF16 erreichte 95,3 %. Top-1-Treffer zeigt, wie oft der Build dasselbe nächste Token wählt wie BF16. Kennzeichnung: Erfahrungsbericht des Quantisierers, nicht unabhängig. Es gibt Forschung zu gemischtem 2-Bit, etwa [arXiv 2612.20436](https://arxiv.org/abs/2612.20436): Sie berichtet bei drei MoE-Modellen im Schnitt unter 3 Punkte Genauigkeitsverlust mit einem speziellen Präzisions-Zuteiler – das ist nicht dasselbe wie eine heruntergeladene GGUF-Datei.",
        itemHeadings: true
      },
      speed: {
        id: "speed",
        title: "Offloading verlagert den Engpass von der Rechenleistung zum Speicher",
        content: [
          "**Fünf Größen beschreiben das Tempo, und Offloading trifft sie unterschiedlich.** Die Ladezeit ist das Lesen der Datei von der Platte. Die Zeit bis zum ersten Token besteht größtenteils aus der Prompt-Verarbeitung, also der Geschwindigkeit, mit der Ihre Eingabe gelesen wird. Das Generierungstempo bestimmt, wie schnell neue Token erscheinen; es wird vor allem von der Speicherbandbreite begrenzt: Jedes Token liest die aktiven Gewichte, langsamerer Speicher bedeutet also langsamere Wörter. Die CPU/GPU-Aufteilung legt fest, welche Gewichte in welchem Speicher liegen.",
          "Weniger aktive Parameter garantieren auf einem kleinen Rechner kein höheres Tempo. Ein [Forschungssystem für MoE-Betrieb auf einer GPU](https://arxiv.org/abs/2511.15015) beschreibt, dass Offloading Ladekosten für Experten auf dem kritischen Pfad verursacht, wenn viele Experten genutzt werden; die folgenden Berichte zeigen den Effekt:"
        ],
        items: [
          "**Laden:** Auf einer 8-GB-Grafikkarte mit 32 GB RAM war der Server laut [Bericht von Hamutetsu](https://hamutetublog.com/en/qwen4-35b-a3b-8gb-vram-llama-cpp/) nach etwa 20 Sekunden bereit, aber die erste Antwort dauerte Minuten, weil Gewichte noch von der SSD gelesen wurden (Erfahrungsbericht).",
          "**Prompt-Verarbeitung:** Der [Nutzer auf note.com](https://note.com/nobukofu_dev/n/n7df7b15b57ce?hl=en) maß etwa 540 Token pro Sekunde mit Experten im RAM; ein Prompt mit 20.000 Token braucht damit rund 37 Sekunden (unsere Rechnung mit diesem Wert).",
          "**Kontext:** Qwen4 nutzt Sparse Attention nur in 10 seiner 40 Schichten, daher ist der Cache klein; derselbe Nutzer berechnete etwa 1,4 GB bei 128K Token. Eine Einstellung von 128K schien in den VRAM zu passen, doch der GPU-Speicher war in gemeinsamen Speicher ausgewichen und das Laden war etwa 40 % langsamer; er blieb bei 96K."
        ],
        columns: ["--n-cpu-moe", "VRAM gesamt", "Generierung"],
        rows: [
          { "--n-cpu-moe": "40 (alle Experten auf der CPU)", "VRAM gesamt": "4,5 GB", Generierung: "etwa 20 Token/s" },
          { "--n-cpu-moe": "36", "VRAM gesamt": "6,7 GB", Generierung: "etwa 22 Token/s" },
          { "--n-cpu-moe": "35", "VRAM gesamt": "7,2 GB", Generierung: "etwa 21 Token/s" },
          { "--n-cpu-moe": "34", "VRAM gesamt": "7,6 bis 7,9 GB", Generierung: "5 bis 23 Token/s" }
        ],
        note: "Erfahrungsbericht, RTX 2080 SUPER 8 GB, 32 GB RAM, llama.cpp b13145, UD-Q4_K_XL, Hamutetsu, gelesen am 29. Dezember 2026. Alle Experten auf die GPU-Seite zu legen brachte etwa 10 %; bei 34 drängte ein Browser mit etwas VRAM-Nutzung das Modell in gemeinsamen Speicher, und das Tempo fiel auf rund 5 Token/s.",
        itemHeadings: true
      },
      compare: {
        id: "compare",
        title: "Groß und gequetscht oder klein und scharf hängt von der Aufgabe ab",
        content: [
          "**Es gibt keinen allgemeinen Sieger, und wir haben keinen unabhängigen Test gefunden, der ein gequetschtes 35B-MoE mit einem Modell von 9B bis 12B auf gleicher Hardware vergleicht.** Die Tabelle nennt eine Starttendenz und wie belastbar die Belege sind."
        ],
        columns: ["Aufgabe", "Tendenz", "Grund", "Beleg"],
        rows: [
          { Aufgabe: "Chat", Tendenz: "Klein und scharf", Grund: "Schnelle Antworten zählen; 9B bis 12B reicht meist", Beleg: "Einschätzung" },
          { Aufgabe: "Schreiben", Tendenz: "Erst klein, groß bei Stilmängeln", Grund: "Lange Texte belohnen gleichmäßiges Tempo", Beleg: "Einschätzung" },
          { Aufgabe: "Coding", Tendenz: "Groß, wenn Prompts schnell laden", Grund: "Herstellerwerte sprechen für das 35B-MoE", Beleg: "Nur Herstellerangabe" },
          { Aufgabe: "Agenten", Tendenz: "Groß nur bei starkem Prompt-Tempo", Grund: "Lange Kontexte, viele Werkzeugrunden", Beleg: "Einschätzung; dünn" }
        ],
        note: "Unsloth nennt für Qwen4-35B-A3B 61,8 bei DeepSWE v1.1 und 21,2 bei Terminal-Bench 4.1; einen vergleichbaren Wert für ein kleines Modell in diesen Tests haben wir nicht gefunden. Die Qwen4-Modellkarte warnt zudem, dass ein geringerer Reasoning-Aufwand bei mehrstufigen Agentenaufgaben die Gesamtzeit verlängern kann.",
        itemHeadings: true
      },
      reports: {
        id: "reports",
        title: "Berichtete Konfigurationen und ihre Quellen",
        content: [
          "**Jede Zeile ist ein Bericht mit Build, Größe und Bedingungen.** PromptQuorum hat keinen dieser Läufe wiederholt. Die Geschwindigkeiten sind Ergebnisse einzelner Rechner und werden auf Ihrer Hardware abweichen."
        ],
        columns: ["Konfiguration", "Build und Größe", "Laufzeit und Offload", "Berichtetes Tempo", "Quelle, Datum, Art"],
        rows: [
          {
            Konfiguration: "8 GB VRAM, 32 GB RAM, RTX 2080 SUPER",
            "Build und Größe": "Qwen4-35B-A3B UD-Q4_K_XL, 33,75 GB laut Bericht (heute 36,6 GB gelistet)",
            "Laufzeit und Offload": "llama.cpp b13145; 36 Expertenschichten auf der CPU, 16K Kontext; etwa 20 GB RAM belegt",
            "Berichtetes Tempo": "etwa 22 Token/s, 6,7 GB VRAM",
            "Quelle, Datum, Art": "[Hamutetsu](https://hamutetublog.com/en/qwen4-35b-a3b-8gb-vram-llama-cpp/), Dez. 2026; Erfahrungsbericht"
          },
          {
            Konfiguration: "8 GB VRAM (RTX 5060), 48 GB RAM",
            "Build und Größe": "Qwen4-35B-A3B Q4_K_M, Datei 36,0 GB, 21,9 GB resident",
            "Laufzeit und Offload": "llama.cpp b12974; alle Experten im RAM; 96K Kontext",
            "Berichtetes Tempo": "etwa 27 Token/s, Prompt etwa 540 Token/s",
            "Quelle, Datum, Art": "[note.com](https://note.com/nobukofu_dev/n/n7df7b15b57ce?hl=en), 6. Dez. 2026; Erfahrungsbericht"
          },
          {
            Konfiguration: "GPUs mit 16 GB und 24 GB",
            "Build und Größe": "Qwen4-35B-A3B UD-IQ2_S (25,5 GB) und UD-IQ4_XS (32,0 GB)",
            "Laufzeit und Offload": "Unsloth Desktop oder llama.cpp; Tabelle auf SSD; Experten-Cache als Option",
            "Berichtetes Tempo": "Decode 127 statt 70 Token/s (16 GB), 131 bis 138 statt 69 bis 72 (24 GB)",
            "Quelle, Datum, Art": "[Unsloth](https://unsloth.ai/docs/models/qwen4), 28. Dez. 2026; Herstellerbericht, GPU-Modell nicht genannt"
          },
          {
            Konfiguration: "Mac M5 Max, 128 GB",
            "Build und Größe": "Qwen4-35B-A3B MLX 4-Bit, 34,0 GB, Spitze 35,0 GB",
            "Laufzeit und Offload": "mlx-lm; kein Offload; nur Text",
            "Berichtetes Tempo": "75 Token/s Decode bei 512-Token-Prompt",
            "Quelle, Datum, Art": "[Unsloth](https://unsloth.ai/docs/models/qwen4), 28. Dez. 2026; Herstellerbericht. Passt nicht auf einen Mac mit 16 GB"
          },
          {
            Konfiguration: "GPUs mit 8 GB und 16 GB, kleine Modelle",
            "Build und Größe": "Qwen3.5-9B Q4_K_M 5,68 GB; Gemma 4 12B QAT 6,98 GB; Gemma 4 26B A4B QAT 14,44 GB",
            "Laufzeit und Offload": "GGUF für llama.cpp; für die ersten beiden kein Offload nötig",
            "Berichtetes Tempo": "Keines gefunden",
            "Quelle, Datum, Art": "Dateigrößen von [Hugging Face](https://huggingface.co/google/gemma-4-12B-it-qat-q4_0-gguf), 29. Dez. 2026; offiziell. Auswahl nach [dev.to](https://dev.to/llms_query/best-local-llm-for-16gb-vram-and-8gb-2026-picks-that-actually-fit-pk), 17. Dez. 2026; Erfahrungsbericht"
          }
        ],
        note: "Cache-Schätzungen für kleine Modelle vom dev.to-Autor, bei 32K Token mit 16-Bit-Cache: etwa 0,8 GB für gpt-oss-20b, 0,9 GB für Gemma 4 12B und 26B A4B, 1,1 GB für Qwen3.5-9B. Schätzungen, keine Messungen.",
        itemHeadings: true
      },
      setup: {
        id: "setup",
        title: "Drei Schritte zu einer Konfiguration, die passt",
        content: ["**Messen, klein anfangen, dann steigern.** Die Schritte sind redaktionelle Einschätzung und nutzen Optionen, die in den obigen Quellen dokumentiert sind."],
        numberedItems: [
          { title: "Notieren Sie Ihre drei Speicherwerte", whyItMatters: "VRAM, System-RAM und Unified Memory sind getrennte Speicher. Ziehen Sie ab, was Betriebssystem und andere Programme belegen, und vergleichen Sie den Rest mit Dateigröße plus Kontext-Cache." },
          { title: "Starten Sie mit einem kleinen Modell und notieren Sie das Tempo", whyItMatters: "Ein Modell mit 5 bis 7 GB wie Qwen3.5-9B Q4_K_M liefert eine Basis für Tempo und Qualität mit Ihren eigenen Prompts und bleibt Ihr Rückfall." },
          { title: "Steigern Sie auf einen MoE-Build und beobachten Sie den Speicher", whyItMatters: "Nutzen Sie ein aktuelles llama.cpp, denn laut Unsloth ist Qwen4 im Hauptzweig ab Pull Request 33626 unterstützt. Lassen Sie Reserve: Der freie RAM kann im Betrieb sinken, und ein Ausweichen in gemeinsamen GPU-Speicher bremst die Generierung stark." }
        ],
        codeBlock: "llama-server -m Qwen4-35B-A3B-UD-Q4_K_XL-00001-of-00002.gguf --load-mode mmap --lazy-mode on -ot per_layer_token_embd=CPU -ngl 99 --n-cpu-moe 36 -c 16384 --jinja",
        codeLanguage: "bash",
        note: "Beispiel aus dem Bericht von Hamutetsu für 8 GB VRAM und 32 GB RAM. Ein kleineres --n-cpu-moe verlagert mehr Experten auf die GPU; erhöhen Sie es Richtung 40, wenn das Tempo fällt."
      },
      notMoe: {
        id: "not-moe",
        title: "Wann MoE nicht die richtige Wahl ist",
        content: ["**Wählen Sie ein kleines dichtes Modell, wenn einer dieser Punkte zutrifft.** Es sind redaktionelle Einschätzungen auf Grundlage der obigen Berichte."],
        items: [
          "**Ihr kombinierter RAM und VRAM liegt unter der resident benötigten Größe des Builds.** Dann kommen Experten während der Nutzung von der SSD, und Antworten stocken.",
          "**Sie haben 8 GB RAM und keine Grafikkarte.** Selbst die kleinsten Qwen4-Builds nennen 10 bis 11 GB.",
          "**Sie brauchen schnelle Antworten auf kurze Fragen.** Lade- und Erstantwort-Verzögerungen sprechen für ein Modell, das vollständig im Speicher liegt.",
          "**Andere Programme konkurrieren um Speicher.** Ein Browser mit etwas VRAM-Nutzung löste in einem Bericht einen Einbruch auf etwa 5 Token/s aus.",
          "**Ihre Laufzeit ist älter.** Neue Architekturen brauchen aktuelle Builds; der Autor auf note.com konnte die Ollama-Unterstützung in seiner Version nicht bestätigen.",
          "**Der Plattenplatz ist knapp.** Die 4-Bit-Dateien sind 32 bis 37 GB groß, 8-Bit-Builds erreichen 62 GB."
        ]
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Läuft Qwen4-35B-A3B mit 16 GB?",
            a: "Nicht mit 4 Bit, dort sind die Dateien 32 bis 37 GB groß. Unsloth nennt für 2-Bit-Builds 12 bis 16 GB kombinierten RAM und VRAM bei Lookup-Tabelle auf der SSD und berichtet 93,8 bis 94,7 % Genauigkeit für UD-IQ2_XS und UD-IQ2_S gegenüber 95,3 % für BF16 im eigenen Test. Wir haben es nicht getestet; probieren Sie zuerst ein kleines Modell."
          },
          {
            q: "Spart MoE Speicher?",
            a: "Nein. Ein MoE-Modell nutzt pro Token weniger Parameter, was Rechenaufwand und Bandbreite spart, aber alle Experten müssen weiterhin im VRAM, im RAM oder auf der Platte liegen. Qwen4-35B-A3B aktiviert 3B Parameter, umfasst aber 35B plus eine Lookup-Tabelle mit 20B."
          },
          {
            q: "Welche Quantisierung soll ich wählen?",
            a: "Wählen Sie den größten Build, der Reserve für den Kontext lässt, und bevorzugen Sie 4 Bit, wenn es passt. Die Qualität unterscheidet sich je Build, nicht nur je Bit-Zahl: In Unsloths Test schlug UD-IQ3_XXS (94,8 %) das größere UD-Q3_K_XL (94,0 %). Abstände um einen Punkt sind als Gleichstand zu lesen."
          },
          {
            q: "Lohnt sich ein MoE-Modell ohne Grafikkarte?",
            a: "Mit 8 GB RAM meist nicht. Ein Bericht ließ Qwen4-35B-A3B mit allen Experten in 32 GB RAM bei etwa 20 Token pro Sekunde laufen, nutzte aber weiterhin eine 8-GB-Grafikkarte für die übrigen Schichten; einen reinen CPU-Bericht haben wir nicht gefunden. Ohne genug RAM ist ein kleines dichtes Modell die sicherere Wahl."
          },
          {
            q: "Was ist der Unterschied zwischen VRAM, System-RAM und Unified Memory?",
            a: "VRAM sitzt auf der Grafikkarte, System-RAM ist der Hauptspeicher des PCs, und Unified Memory ist ein gemeinsamer Speicher bei Apple Silicon. Zählen Sie sie nicht zusammen und tauschen Sie sie nicht gedanklich aus: Ein Mac mit 16 GB muss auch macOS aufnehmen, eine Karte mit 16 GB nur Modell und Cache."
          },
          {
            q: "Warum braucht ein Download von 36 GB nur etwa 22 GB im Speicher?",
            a: "Ein Teil von Qwen4 ist eine Lookup-Tabelle, die bei Bedarf gelesen wird und auf der SSD bleiben kann. Die Q4_K_M-Tabelle von ggml-org nennt, wie von einem Nutzer zitiert, eine Datei mit 36,0 GB und 21,9 GB resident. Der Wert gilt für RAM und VRAM zusammen, nicht nur für den Grafikspeicher."
          },
          {
            q: "Wie viel Kontext kann ich nutzen?",
            a: "Das hängt vom Cache ab, der je nach Architektur verschieden ist. Qwen4 nutzt Sparse Attention nur in 10 von 40 Schichten, ein Nutzer berechnete etwa 1,4 GB bei 128K Token und fand dennoch 96K als praktische Grenze bei 8 GB VRAM. Testen Sie Ihre eigene Länge und achten Sie auf Ausweichen in gemeinsamen Speicher."
          },
          {
            q: "Soll ich ein gequetschtes 2-Bit-Großmodell oder ein kleines 4-Bit-Modell wählen?",
            a: "Einen unabhängigen Vergleich haben wir nicht gefunden. Beginnen Sie für Chat und Schreiben mit dem kleinen 4-Bit-Modell und testen Sie das große für Coding, wenn Prompts schnell laden. Beurteilen Sie beide mit Ihren eigenen Prompts, nicht nach einer Bestenliste."
          }
        ]
      },
      method: {
        id: "method",
        title: "So wurde diese Seite geprüft",
        content: [
          "**Jede Zeile trägt eine von drei Kennzeichnungen.** Offizielle Spezifikation heißt: Modellkarte oder Dateiliste des Herausgebers, gelesen am 29. Dezember 2026. Erfahrungsbericht heißt: die Konfiguration einer genannten Person oder der eigene Test eines Quantisierers. Redaktionelle Einschätzung heißt: Schlussfolgerung von PromptQuorum aus diesen Fakten. Eine Zeile ohne Quelle ist als Einschätzung markiert.",
          "**PromptQuorum hat diese Konfigurationen nicht getestet.** Wir haben nur Dokumentation und Berichte gelesen. Nicht überprüft: ein unabhängiger direkter Qualitätsvergleich eines gequetschten MoE mit einem kleinen Modell; ein Qwen4-Tempo aus erster Hand mit 16 GB, 24 GB oder einem Mac mit 16 GB; Tempo-Werte für die kleinen Modelle; die GPU hinter Unsloths Cache-Tabelle. Ein Blog nennt für Qwen4 3,8B aktive Parameter, die Modellkarte nennt 3B; wir folgen der Modellkarte."
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "Offiziell: [Modellkarte Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B) (Repository am 3. Dezember 2026 angelegt, Apache 2.0, am 7. Dezember 2026 für das Multi-Token-Vorhersage-Modul aktualisiert).",
          "Offiziell: Modellkarten und GGUF-Listen für [Qwen3.5-9B](https://huggingface.co/Qwen/Qwen3.5-9B), [Qwen3.5-4B](https://huggingface.co/Qwen/Qwen3.5-4B), [Qwen3.8-27B](https://huggingface.co/Qwen/Qwen3.8-27B), [Gemma 4 26B A4B](https://huggingface.co/google/gemma-4-26B-A4B-it) (25,2B gesamt, 3,8B aktiv) und [Gemma 4 12B](https://huggingface.co/google/gemma-4-12B-it), alle Apache 2.0, sowie [gpt-oss-20b](https://huggingface.co/openai/gpt-oss-20b).",
          "Hersteller: [Unsloth-Anleitung zu Qwen4](https://unsloth.ai/docs/models/qwen4), aktualisiert am 28. Dezember 2026, und [Unsloth-GGUF-Dateien](https://huggingface.co/unsloth/Qwen4-35B-A3B-GGUF).",
          "Erfahrungsberichte: [Hamutetsu's Workshop, Qwen4 mit 8 GB VRAM](https://hamutetublog.com/en/qwen4-35b-a3b-8gb-vram-llama-cpp/); [note.com, nobukofu_dev, 6. Dezember 2026](https://note.com/nobukofu_dev/n/n7df7b15b57ce?hl=en); [dev.to, bestes lokales LLM für 16 GB und 8 GB](https://dev.to/llms_query/best-local-llm-for-16gb-vram-and-8gb-2026-picks-that-actually-fit-pk), 17. Dezember 2026.",
          "Forschung: [arXiv 2511.15015, Dynamic Expert Quantization](https://arxiv.org/abs/2511.15015) und [arXiv 2612.20436, Präzisionszuteilung in MoE-Modellen](https://arxiv.org/abs/2612.20436). Die [Qwen4-Benchmark-Matrix auf GitHub](https://github.com/lifeidle/Qwen4-35B-A3B-Benchmarks) wurde gelesen, aber nicht verwendet, da viele Zeilen von Forks und abgeleiteten Gewichten stammen."
        ]
      },
      related: {
        id: "related",
        title: "Weiterführende Artikel",
        items: [
          "[Beste MoE-Modelle für lokales Coding](/de/prompt-bites/best-moe-models-local-coding) für Modellwahl nach Coding-Aufgabe.",
          "[Hardware-Ratgeber für lokale LLMs](/de/local-llms/local-llm-hardware-guide) für die Wahl des Rechners.",
          "[Wie viel VRAM ein lokales LLM braucht](/de/local-llms/how-much-vram-local-llm) für die Speicherrechnung.",
          "[Schnellste lokale LLMs für schwache PCs](/de/local-llms/fastest-local-llms-low-end-pcs) für Setups nur mit CPU."
        ]
      }
    }
  },
  fr: {
    originalSource: "none",
    nugget: "none-found",
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-29",
    dateModified: "2026-12-29",
    last_full_refresh: "2026-12-29",
    next_refresh_due: "2027-06-29",
    current_models_mentioned: ["Qwen4-35B-A3B", "Qwen3.6-35B-A3B", "Qwen3.8-27B", "Qwen3.5-9B", "Qwen3.5-4B", "Gemma 4 12B", "Gemma 4 E4B", "Gemma 4 26B A4B", "gpt-oss-20b"],
    current_hardware_mentioned: ["8 Go de RAM", "16 Go de RAM avec graphique intégré", "8 Go de VRAM + 32 Go de RAM", "16 Go de VRAM", "24 Go de VRAM", "16 Go de mémoire unifiée Apple"],
    theme: "Hardware & Performance",
    title: "Grand et comprimé ou petit et affûté ? LLM locaux pour petits ordinateurs (2026)",
    seoTitle: "LLM locaux pour petits PC : MoE ou petit modèle (2026)",
    metaDescription: "Choisir un LLM local pour 8, 16 ou 24 Go : tableau de départ, tailles de fichiers réelles, MoE ou petit modèle, vitesses avec offloading, sources.",
    twitterDescription: "Choix de départ pour 8, 16 et 24 Go, tailles de fichiers réelles et vitesses rapportées, avec source et étiquette pour chaque ligne.",
    intro: "Le plus gros modèle qui tient en mémoire n'est pas automatiquement le meilleur. Ce guide vous aide à choisir un modèle pour l'ordinateur que vous possédez déjà, à partir de tailles de fichiers officielles et de retours d'utilisateurs, et indique où les preuves manquent. PromptQuorum n'a pas testé ces configurations.",
    readTime: "11 min de lecture",
    educationalLevel: "Intermediate",
    primaryTerm: "MoE vs small models on low memory",
    targetKeywords: ["meilleur modèle moe 16 go vram", "petits modèles moe locaux", "llm local 8 go vram", "llm local 16 go ram", "qwen4 35b a3b 16 go", "moe ou modèle dense llm local", "modèle moe sans carte graphique"],
    leadAnswerBlock: "**Commencez par un petit modèle qui tient entièrement dans votre mémoire la plus rapide, et ne passez à un grand modèle MoE (mixture of experts) très quantifié que si vous avez la RAM, un SSD et la patience d'un chargement plus lent.** Le plus gros modèle qui tient n'est pas automatiquement le meilleur.",
    toc: [
      { label: "Points clés", anchor: "#tldr" },
      { label: "Réponse courte", anchor: "#short-answer" },
      { label: "Choix rapide selon la mémoire", anchor: "#glance" },
      { label: "Choix de départ par ordinateur", anchor: "#hardware" },
      { label: "Exemple : Mac de 16 Go", anchor: "#mac-scenario" },
      { label: "Le MoE exige la mémoire de tous les poids", anchor: "#moe" },
      { label: "Quantification : la version avant le nombre de bits", anchor: "#quantization" },
      { label: "Offloading et vitesse", anchor: "#speed" },
      { label: "Grand et comprimé ou petit et affûté", anchor: "#compare" },
      { label: "Configurations rapportées et sources", anchor: "#reports" },
      { label: "Mise en place en trois étapes", anchor: "#setup" },
      { label: "Quand le MoE n'est pas le bon choix", anchor: "#not-moe" },
      { label: "Questions fréquemment posées", anchor: "#faq" },
      { label: "Comment cette page a été vérifiée", anchor: "#method" },
      { label: "Sources", anchor: "#sources" },
      { label: "À lire aussi", anchor: "#related" }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Sur un petit ordinateur, un modèle de 9B à 12B qui tient entièrement en VRAM ou en RAM est le départ sûr, et un MoE de 35B comme Qwen4-35B-A3B est l'étape suivante, qui demande 16 Go ou plus de mémoire cumulée et un SSD."
          },
          {
            type: "plain-terms",
            text: "Un modèle MoE n'utilise que quelques-unes de ses parties pour chaque mot, mais toutes doivent être stockées quelque part : il économise de la vitesse, pas de l'espace."
          }
        ],
        items: [
          "**Règle :** le plus gros modèle qui tient n'est pas automatiquement le meilleur ; la vitesse, la longueur de contexte et la qualité à votre nombre de bits comptent aussi.",
          "**Mémoire :** un modèle MoE a besoin de place pour tous ses poids. Qwen4-35B-A3B active 3B de ses 35B paramètres par jeton, mais ses fichiers 4 bits pèsent de 32 à 37 Go.",
          "**Compression :** Unsloth indique 12 à 16 Go de RAM et VRAM cumulées pour les versions 2 bits, avec la table de consultation de 11.5 Go sur SSD. La qualité à cette taille dépend de la version.",
          "**Preuves :** les seuls retours de vitesse de première main que nous avons lus viennent de deux PC à carte graphique de 8 Go : environ 22 et 27 jetons par seconde avec les experts en RAM. PromptQuorum n'a rien testé sur cette page.",
          "**Commencer petit :** Qwen3.5-9B (5.68 Go en Q4_K_M) ou Gemma 4 12B (6.98 Go en QAT) laisse de la place au contexte sur la plupart des systèmes de 16 Go."
        ]
      },
      shortAnswer: {
        id: "short-answer",
        title: "Le plus gros modèle qui tient n'est pas automatiquement le meilleur",
        content: [
          "**Choisissez ce qui tourne confortablement, pas ce qui se charge à peine.** Un modèle qui se charge de justesse peut ne laisser aucune place au contexte, pousser le système à l'échange sur disque ou relire les poids depuis le disque à chaque réponse.",
          "Suivez cet ordre : d'abord un petit modèle dense qui tient entièrement dans votre mémoire la plus rapide (VRAM sur une carte graphique, mémoire unifiée sur un Mac, RAM sur un PC sans carte). Mesurez sa vitesse avec vos propres prompts. Essayez ensuite seulement un modèle MoE plus gros, en gardant le petit comme solution de repli.",
          "Cette page est un guide de décision. Pour une liste de modèles MoE pour la programmation avec leurs paliers de mémoire, voir [meilleurs modèles MoE pour le code en local](/fr/prompt-bites/best-moe-models-local-coding)."
        ]
      },
      glance: {
        id: "glance",
        title: "Choix rapide selon la mémoire",
        content: [
          "**Repérez votre ordinateur, commencez avec le modèle de la colonne centrale et considérez la dernière colonne comme une expérience.** Les tailles, limites et sources figurent dans le tableau détaillé ci-dessous."
        ],
        columns: ["Votre ordinateur", "Commencer avec", "À essayer ensuite"],
        rows: [
          { "Votre ordinateur": "8 Go de RAM au total, sans GPU", "Commencer avec": "Qwen3.5-4B", "À essayer ensuite": "Gemma 4 E4B" },
          { "Votre ordinateur": "16 Go de RAM, graphique intégré", "Commencer avec": "Qwen3.5-9B", "À essayer ensuite": "Gemma 4 12B" },
          { "Votre ordinateur": "16 Go de mémoire unifiée (Mac)", "Commencer avec": "Gemma 4 12B", "À essayer ensuite": "Qwen3.5-9B en Q8_0" },
          { "Votre ordinateur": "8 Go de VRAM + 32 Go de RAM", "Commencer avec": "Qwen3.5-9B", "À essayer ensuite": "Qwen4-35B-A3B (essai MoE)" },
          { "Votre ordinateur": "16 Go de VRAM", "Commencer avec": "Gemma 4 12B", "À essayer ensuite": "Gemma 4 26B A4B" },
          { "Votre ordinateur": "24 Go de VRAM", "Commencer avec": "Qwen3.8-27B", "À essayer ensuite": "Qwen4-35B-A3B" }
        ],
        note: "Mêmes choix que dans le tableau détaillé ci-dessous. C'est notre appréciation, fondée sur les tailles de fichiers officielles ; les témoignages de la communauté sont signalés dans le tableau des rapports."
      },
      hardware: {
        id: "hardware",
        title: "Choix de départ par ordinateur",
        content: [
          "**Une ligne par type d'ordinateur, avec un départ sûr et une étape suivante.** La VRAM est la mémoire de la carte graphique, la RAM système est la mémoire principale du PC, et la mémoire unifiée est un pool partagé entre CPU et GPU sur un Mac. Ces valeurs ne sont jamais interchangeables : un Mac de 16 Go n'est pas une carte graphique de 16 Go."
        ],
        columns: ["Votre ordinateur", "Départ sûr", "Étape suivante", "Limite principale", "Base"],
        rows: [
          { "Votre ordinateur": "8 Go de RAM au total, sans GPU", "Départ sûr": "Qwen3.5-4B Q4_K_M, 2.74 Go", "Étape suivante": "Gemma 4 E4B QAT Q4_0, 5.15 Go", "Limite principale": "Vitesse CPU ; contexte court", Base: "Avis ; tailles officielles" },
          { "Votre ordinateur": "16 Go de RAM, graphique intégré", "Départ sûr": "Qwen3.5-9B Q4_K_M, 5.68 Go", "Étape suivante": "Gemma 4 12B QAT Q4_0, 6.98 Go", "Limite principale": "RAM partagée avec le système", Base: "Avis ; tailles officielles" },
          { "Votre ordinateur": "8 Go de VRAM + 32 Go de RAM", "Départ sûr": "Qwen3.5-9B Q4_K_M, 5.68 Go", "Étape suivante": "Qwen4-35B-A3B UD-Q4_K_XL, experts en RAM", "Limite principale": "Lit le SSD ; la RAM utilisée grossit", Base: "Étape suivante : retour d'utilisateur" },
          { "Votre ordinateur": "16 Go de VRAM", "Départ sûr": "Gemma 4 12B QAT Q4_0, 6.98 Go", "Étape suivante": "Gemma 4 26B A4B QAT Q4_0, 14.44 Go", "Limite principale": "Le 26B A4B laisse peu au contexte", Base: "Avis ; tailles officielles" },
          { "Votre ordinateur": "24 Go de VRAM", "Départ sûr": "Qwen3.8-27B UD-Q4_K_M, 16.56 Go", "Étape suivante": "Qwen4-35B-A3B UD-IQ4_XS, table sur SSD", "Limite principale": "Étape suivante : 32 Go à télécharger, 20.5 Go résidents", Base: "Étape suivante : conseil de l'éditeur" },
          { "Votre ordinateur": "16 Go de mémoire unifiée Apple", "Départ sûr": "Gemma 4 12B QAT Q4_0, 6.98 Go", "Étape suivante": "Qwen3.5-9B Q8_0, 9.53 Go", "Limite principale": "macOS partage les mêmes 16 Go", Base: "Avis ; tailles officielles" }
        ],
        note: "Les tailles proviennent des listes de fichiers Hugging Face lues le 29 décembre 2026. La mémoire résidente doit aussi couvrir le cache de contexte et la surcharge du moteur : gardez de la marge. PromptQuorum n'a testé aucune de ces configurations.",
        itemHeadings: true
      },
      scenario: {
        id: "mac-scenario",
        title: "Exemple : pourquoi un Mac de 16 Go commence avec un modèle 12B",
        content: [
          "**À notre avis, un modèle 12B convient mieux qu'un grand modèle MoE à un Mac de 16 Go utilisé comme assistant local.** C'est un jugement éditorial tiré des tailles de fichiers, pas un test de vitesse ; nous n'avons trouvé aucune comparaison indépendante des deux sur un Mac de 16 Go.",
          "Les tailles l'expliquent. Gemma 4 12B QAT pèse 6,98 Go, ce qui laisse environ 9 Go des 16 Go partagés pour macOS, vos applications et le cache de contexte. Les fichiers 4 bits de Qwen4-35B-A3B font 32 à 37 Go, et même les versions 2 bits listées par Unsloth demandent 12 à 16 Go de mémoire combinée, avec la table de correspondance sur le SSD : elles occuperaient presque toute la machine.",
          "Procédez dans cet ordre : lancez le modèle 12B avec vos propres prompts et notez la vitesse et la qualité des réponses. Ne passez à une version MoE très compressée que si le 12B ne suffit pas, et gardez-le comme solution de repli.",
          "**Étapes suivantes :** vérifiez ce qui tient dans [Quelle VRAM pour un LLM local](/fr/local-llms/how-much-vram-local-llm), comparez les ordinateurs dans le [Guide matériel des LLM locaux](/fr/local-llms/local-llm-hardware-guide) ou consultez [LLM locaux les plus rapides pour PC modestes](/fr/local-llms/fastest-local-llms-low-end-pcs)."
        ]
      },
      moe: {
        id: "moe",
        title: "Un MoE exige la mémoire de tous les poids, pas seulement des poids actifs",
        content: [
          "**Les paramètres actifs fixent le travail par jeton ; les paramètres totaux fixent le stockage.** La [fiche du modèle Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B) indique 35B de paramètres dont 3B activés, 256 experts dont 8 routés plus 1 partagé par jeton, une table d'embeddings n-grammes de 20B et 2B pour la prédiction multi-jetons. La licence est Apache 2.0.",
          "Le routeur choisit d'autres experts à chaque jeton : n'importe lequel peut donc servir à tout moment. Tous les poids doivent par conséquent être accessibles, en VRAM, en RAM ou mappés en mémoire depuis le disque. Chaque palier descendu coûte de la vitesse.",
          "La table n-grammes se comporte autrement que les experts. [Unsloth](https://unsloth.ai/docs/models/qwen4) indique que Qwen4 la garde sur SSD et que son outil l'y déplace automatiquement, ce qui réduit l'usage de RAM et de VRAM de plus de 30 %. C'est pourquoi un téléchargement d'environ 36 Go peut ne demander qu'environ 22 Go résidents : le [tableau Q4_K_M de ggml-org](https://huggingface.co/ggml-org/Qwen4-35B-A3B-GGUF), cité par [un utilisateur](https://note.com/nobukofu_dev/n/n7df7b15b57ce?hl=en), indique un fichier de 36.0 Go pour 21.9 Go résidents.",
          "La mémoire peut aussi sembler libre au début. Le même utilisateur a mesuré une RAM libre passant de 26.4 Go après le chargement à 8.4 Go après deux longues générations, car les experts sont lus dans le fichier à la demande."
        ],
        note: "Étiquette : les chiffres du modèle sont une spécification officielle ; les chiffres de mémoire résidente sont un retour d'utilisateur. Les 22 Go correspondent à la RAM et à la VRAM cumulées, pas à la mémoire graphique seule."
      },
      quantization: {
        id: "quantization",
        title: "Quantification : la version précise compte plus que le nombre de bits",
        content: [
          "**Deux versions portant la même étiquette de bits peuvent différer en taille et en qualité.** Le fichier IQ2_M de Bartowski fait 25.52 Go, l'UD-IQ2_M d'Unsloth 26.6 Go, et dans le test d'Unsloth lui-même l'UD-IQ3_XXS a obtenu un meilleur score que l'UD-Q3_K_XL, plus gros. Les versions gardent les couches sensibles en plus haute précision : jugez une version, pas un nombre.",
          "Unsloth a testé ses versions de Qwen4 sur 300 questions avec quatre échantillons chacune (GSM8K, MATH-500, CRUXEval-O, MMLU-Pro) et indique 95.3 % pour l'original en BF16. Des écarts d'environ un point entre versions voisines relèvent de la marge d'un tel test : considérez-les comme des égalités."
        ],
        columns: ["Version (Unsloth)", "Téléchargement", "Résident*", "Précision**", "Top-1 identique"],
        rows: [
          { "Version (Unsloth)": "UD-IQ1_S (1 bit)", "Téléchargement": "21.3 Go", "Résident*": "9.8 Go", "Précision**": "89.6 %", "Top-1 identique": "80.1 %" },
          { "Version (Unsloth)": "UD-IQ2_XS (2 bits)", "Téléchargement": "24.5 Go", "Résident*": "13.0 Go", "Précision**": "93.8 %", "Top-1 identique": "85.4 %" },
          { "Version (Unsloth)": "UD-IQ2_S (2 bits)", "Téléchargement": "25.5 Go", "Résident*": "14.0 Go", "Précision**": "94.7 %", "Top-1 identique": "86.8 %" },
          { "Version (Unsloth)": "UD-IQ3_XXS (3 bits)", "Téléchargement": "28.7 Go", "Résident*": "17.2 Go", "Précision**": "94.8 %", "Top-1 identique": "90.0 %" },
          { "Version (Unsloth)": "UD-Q3_K_XL (3 bits)", "Téléchargement": "30.9 Go", "Résident*": "19.4 Go", "Précision**": "94.0 %", "Top-1 identique": "91.4 %" },
          { "Version (Unsloth)": "UD-IQ4_XS (4 bits)", "Téléchargement": "32.0 Go", "Résident*": "20.5 Go", "Précision**": "95.2 %", "Top-1 identique": "91.8 %" },
          { "Version (Unsloth)": "UD-Q4_K_XL (4 bits)", "Téléchargement": "36.2 Go", "Résident*": "24.7 Go", "Précision**": "95.0 %", "Top-1 identique": "93.2 %" }
        ],
        note: "*Poids, table de consultation sur le disque. **Précision annoncée par l'éditeur sur son propre test de 300 questions ; le BF16 a obtenu 95.3 %. Top-1 identique indique la fréquence à laquelle la version choisit le même jeton suivant que le BF16. Étiquette : retour du quantificateur, non indépendant. Il existe des recherches sur le 2 bits mixte, par exemple [arXiv 2612.20436](https://arxiv.org/abs/2612.20436), qui rapporte en moyenne moins de 3 points de perte de précision sur trois modèles MoE grâce à un allocateur de précision spécial ; cette méthode n'est pas équivalente au téléchargement d'un fichier GGUF.",
        itemHeadings: true
      },
      speed: {
        id: "speed",
        title: "L'offloading déplace le goulot d'étranglement du calcul vers la mémoire",
        content: [
          "**Cinq grandeurs décrivent la vitesse, et l'offloading les affecte différemment.** Le temps de chargement est la lecture du fichier sur le disque. Le délai avant le premier jeton est surtout le traitement du prompt, c'est-à-dire la vitesse à laquelle votre texte est lu. La vitesse de génération est la rapidité d'apparition des nouveaux jetons ; elle est surtout limitée par la bande passante mémoire : chaque jeton lit les poids actifs, donc une mémoire plus lente donne des mots plus lents. La répartition CPU/GPU décide quels poids vont dans quelle mémoire.",
          "Moins de paramètres actifs ne garantissent pas plus de vitesse sur un petit ordinateur. Un [système de recherche pour servir des MoE sur un seul GPU](https://arxiv.org/abs/2511.15015) note que l'offloading fait payer le chargement des experts sur le chemin critique quand beaucoup d'experts sont sollicités, et les retours ci-dessous montrent l'effet :"
        ],
        items: [
          "**Chargement :** sur un GPU de 8 Go avec 32 Go de RAM, le [retour de Hamutetsu](https://hamutetublog.com/en/qwen4-35b-a3b-8gb-vram-llama-cpp/) indique que le serveur était prêt en 20 secondes environ, mais que la première réponse a pris plusieurs minutes car les poids étaient encore lus depuis le SSD (retour d'utilisateur).",
          "**Traitement du prompt :** l'[utilisateur de note.com](https://note.com/nobukofu_dev/n/n7df7b15b57ce?hl=en) a mesuré environ 540 jetons par seconde avec les experts en RAM ; un prompt de 20 000 jetons prend donc environ 37 secondes (notre calcul à partir de ce chiffre).",
          "**Contexte :** Qwen4 n'utilise l'attention parcimonieuse que dans 10 de ses 40 couches, son cache est donc petit ; le même utilisateur a calculé environ 1.4 Go pour 128K jetons. Un réglage à 128K semblait tenir en VRAM, mais la mémoire du GPU débordait vers la mémoire partagée et le chargement était environ 40 % plus lent ; il s'est arrêté à 96K."
        ],
        columns: ["--n-cpu-moe", "VRAM totale", "Génération"],
        rows: [
          { "--n-cpu-moe": "40 (tous les experts sur CPU)", "VRAM totale": "4.5 Go", "Génération": "environ 20 jetons/s" },
          { "--n-cpu-moe": "36", "VRAM totale": "6.7 Go", "Génération": "environ 22 jetons/s" },
          { "--n-cpu-moe": "35", "VRAM totale": "7.2 Go", "Génération": "environ 21 jetons/s" },
          { "--n-cpu-moe": "34", "VRAM totale": "7.6 à 7.9 Go", "Génération": "5 à 23 jetons/s" }
        ],
        note: "Retour d'utilisateur, RTX 2080 SUPER 8 Go, 32 Go de RAM, llama.cpp b13145, UD-Q4_K_XL, Hamutetsu, lu le 29 décembre 2026. Placer tous les experts côté GPU n'a apporté qu'environ 10 % ; à 34, un navigateur utilisant un peu de VRAM a poussé le modèle vers la mémoire partagée et la vitesse est tombée à environ 5 jetons/s.",
        itemHeadings: true
      },
      compare: {
        id: "compare",
        title: "Grand et comprimé ou petit et affûté : cela dépend de la tâche",
        content: [
          "**Il n'y a pas de vainqueur universel, et nous n'avons trouvé aucun test indépendant comparant un MoE de 35B comprimé à un modèle de 9B à 12B sur le même matériel.** Le tableau donne une tendance de départ et la solidité des preuves."
        ],
        columns: ["Tâche", "Tendance", "Raison", "Preuve"],
        rows: [
          { "Tâche": "Chat", Tendance: "Petit et affûté", Raison: "Des réponses rapides comptent ; 9B à 12B suffit souvent", Preuve: "Avis" },
          { "Tâche": "Rédaction", Tendance: "Petit d'abord, grand si le style déçoit", Raison: "Les longs textes demandent une vitesse régulière", Preuve: "Avis" },
          { "Tâche": "Code", Tendance: "Grand, si les prompts se chargent vite", Raison: "Les scores éditeur favorisent le MoE de 35B", Preuve: "Annonce de l'éditeur seule" },
          { "Tâche": "Agents", Tendance: "Grand seulement avec un bon traitement du prompt", Raison: "Contextes longs, nombreux tours d'outils", Preuve: "Avis ; maigre" }
        ],
        note: "Unsloth indique 61.8 sur DeepSWE v1.1 et 21.2 sur Terminal-Bench 4.1 pour Qwen4-35B-A3B ; nous n'avons trouvé aucun chiffre comparable pour un petit modèle sur ces tests. La fiche de Qwen4 avertit aussi qu'un effort de raisonnement plus faible peut allonger le temps total des tâches d'agent à plusieurs tours.",
        itemHeadings: true
      },
      reports: {
        id: "reports",
        title: "Configurations rapportées et leurs sources",
        content: [
          "**Chaque ligne est un retour avec sa version, sa taille et ses conditions.** PromptQuorum n'a répété aucun de ces essais. Les vitesses sont des résultats d'une seule machine et différeront sur votre matériel."
        ],
        columns: ["Configuration", "Version et taille", "Moteur et offload", "Vitesse rapportée", "Source, date, étiquette"],
        rows: [
          {
            Configuration: "8 Go de VRAM, 32 Go de RAM, RTX 2080 SUPER",
            "Version et taille": "Qwen4-35B-A3B UD-Q4_K_XL, 33.75 Go selon le retour (36.6 Go listés aujourd'hui)",
            "Moteur et offload": "llama.cpp b13145 ; 36 couches d'experts sur CPU, contexte 16K ; environ 20 Go de RAM utilisés",
            "Vitesse rapportée": "environ 22 jetons/s, 6.7 Go de VRAM",
            "Source, date, étiquette": "[Hamutetsu](https://hamutetublog.com/en/qwen4-35b-a3b-8gb-vram-llama-cpp/), déc. 2026 ; retour d'utilisateur"
          },
          {
            Configuration: "8 Go de VRAM (RTX 5060), 48 Go de RAM",
            "Version et taille": "Qwen4-35B-A3B Q4_K_M, fichier de 36.0 Go, 21.9 Go résidents",
            "Moteur et offload": "llama.cpp b12974 ; tous les experts en RAM ; contexte 96K",
            "Vitesse rapportée": "environ 27 jetons/s, prompt environ 540 jetons/s",
            "Source, date, étiquette": "[note.com](https://note.com/nobukofu_dev/n/n7df7b15b57ce?hl=en), 6 déc. 2026 ; retour d'utilisateur"
          },
          {
            Configuration: "GPU de 16 Go et de 24 Go",
            "Version et taille": "Qwen4-35B-A3B UD-IQ2_S (25.5 Go) et UD-IQ4_XS (32.0 Go)",
            "Moteur et offload": "Unsloth Desktop ou llama.cpp ; table sur SSD ; cache d'experts en option",
            "Vitesse rapportée": "Décodage 127 contre 70 jetons/s (16 Go), 131 à 138 contre 69 à 72 (24 Go)",
            "Source, date, étiquette": "[Unsloth](https://unsloth.ai/docs/models/qwen4), 28 déc. 2026 ; rapport de l'éditeur, modèle de GPU non précisé"
          },
          {
            Configuration: "Mac M5 Max, 128 Go",
            "Version et taille": "Qwen4-35B-A3B MLX 4 bits, 34.0 Go, pic à 35.0 Go",
            "Moteur et offload": "mlx-lm ; pas d'offload ; texte seul",
            "Vitesse rapportée": "75 jetons/s en décodage pour un prompt de 512 jetons",
            "Source, date, étiquette": "[Unsloth](https://unsloth.ai/docs/models/qwen4), 28 déc. 2026 ; rapport de l'éditeur. Ne tient pas sur un Mac de 16 Go"
          },
          {
            Configuration: "GPU de 8 Go et de 16 Go, petits modèles",
            "Version et taille": "Qwen3.5-9B Q4_K_M 5.68 Go ; Gemma 4 12B QAT 6.98 Go ; Gemma 4 26B A4B QAT 14.44 Go",
            "Moteur et offload": "GGUF compatible llama.cpp ; pas d'offload nécessaire pour les deux premiers",
            "Vitesse rapportée": "Aucune trouvée",
            "Source, date, étiquette": "Tailles de fichiers sur [Hugging Face](https://huggingface.co/google/gemma-4-12B-it-qat-q4_0-gguf), 29 déc. 2026 ; officiel. Choix d'après [dev.to](https://dev.to/llms_query/best-local-llm-for-16gb-vram-and-8gb-2026-picks-that-actually-fit-pk), 17 déc. 2026 ; retour d'utilisateur"
          }
        ],
        note: "Estimations de cache pour les petits modèles par l'auteur de dev.to, à 32K jetons avec un cache 16 bits : environ 0.8 Go pour gpt-oss-20b, 0.9 Go pour Gemma 4 12B et 26B A4B, 1.1 Go pour Qwen3.5-9B. Ce sont des estimations, pas des mesures.",
        itemHeadings: true
      },
      setup: {
        id: "setup",
        title: "Trois étapes vers une configuration qui tient",
        content: ["**Mesurer, commencer petit, puis monter en gamme.** Ces étapes sont un avis éditorial et utilisent des options documentées dans les sources ci-dessus."],
        numberedItems: [
          { title: "Notez vos trois valeurs de mémoire", whyItMatters: "VRAM, RAM système et mémoire unifiée sont des pools différents. Retirez ce qu'utilisent le système et les autres applications, puis comparez le reste à la taille du fichier plus le cache de contexte." },
          { title: "Lancez d'abord un petit modèle et notez sa vitesse", whyItMatters: "Un modèle de 5 à 7 Go comme Qwen3.5-9B Q4_K_M donne une référence de vitesse et de qualité avec vos propres prompts, et reste votre solution de repli." },
          { title: "Passez à une version MoE et surveillez la mémoire", whyItMatters: "Utilisez un llama.cpp récent : selon Unsloth, Qwen4 est pris en charge dans la branche principale à partir de la pull request 33626. Gardez de la marge : la RAM libre peut baisser à l'usage, et un débordement vers la mémoire partagée du GPU ralentit fortement la génération." }
        ],
        codeBlock: "llama-server -m Qwen4-35B-A3B-UD-Q4_K_XL-00001-of-00002.gguf --load-mode mmap --lazy-mode on -ot per_layer_token_embd=CPU -ngl 99 --n-cpu-moe 36 -c 16384 --jinja",
        codeLanguage: "bash",
        note: "Exemple tiré du retour de Hamutetsu pour 8 Go de VRAM et 32 Go de RAM. Une valeur plus basse de --n-cpu-moe place plus d'experts sur le GPU ; montez vers 40 si la vitesse chute."
      },
      notMoe: {
        id: "not-moe",
        title: "Quand le MoE n'est pas le bon choix",
        content: ["**Choisissez un petit modèle dense si l'un de ces cas s'applique.** Ce sont des avis éditoriaux fondés sur les retours ci-dessus."],
        items: [
          "**Votre RAM et votre VRAM cumulées sont inférieures à la taille résidente de la version.** Les experts viennent alors du SSD pendant l'usage et les réponses saccadent.",
          "**Vous avez 8 Go de RAM et aucune carte graphique.** Même les plus petites versions de Qwen4 annoncent 10 à 11 Go.",
          "**Vous voulez des réponses rapides à de courtes questions.** Les délais de chargement et de première réponse favorisent un modèle entièrement en mémoire.",
          "**D'autres programmes se disputent la mémoire.** Un navigateur utilisant un peu de VRAM a provoqué une chute à environ 5 jetons/s dans un retour.",
          "**Votre moteur est ancien.** Les nouvelles architectures demandent des versions récentes ; l'auteur de note.com n'a pas pu confirmer la prise en charge par Ollama dans sa version.",
          "**L'espace disque est juste.** Les fichiers 4 bits pèsent 32 à 37 Go, et les versions 8 bits montent à 62 Go."
        ]
      },
      faq: {
        id: "faq",
        title: "Questions fréquemment posées",
        faqs: [
          {
            q: "Peut-on faire tourner Qwen4-35B-A3B avec 16 Go ?",
            a: "Pas en 4 bits, où les fichiers pèsent 32 à 37 Go. Unsloth indique 12 à 16 Go de RAM et VRAM cumulées pour les versions 2 bits avec la table sur SSD, et annonce 93.8 à 94.7 % de précision pour UD-IQ2_XS et UD-IQ2_S contre 95.3 % pour le BF16 sur son propre test. Nous ne l'avons pas testé : essayez d'abord un petit modèle."
          },
          {
            q: "Le MoE économise-t-il de la mémoire ?",
            a: "Non. Un modèle MoE utilise moins de paramètres par jeton, ce qui économise du calcul et de la bande passante, mais tous les experts doivent rester stockés en VRAM, en RAM ou sur disque. Qwen4-35B-A3B active 3B de paramètres mais en contient 35B, plus une table de consultation de 20B."
          },
          {
            q: "Quelle quantification choisir ?",
            a: "Prenez la plus grosse version qui laisse de la marge pour le contexte, et préférez le 4 bits quand il tient. La qualité varie selon la version, pas seulement selon le nombre de bits : dans le test d'Unsloth, UD-IQ3_XXS (94.8 %) a devancé UD-Q3_K_XL (94.0 %), plus gros. Considérez les écarts d'environ un point comme des égalités."
          },
          {
            q: "Un modèle MoE vaut-il le coup sans carte graphique ?",
            a: "Généralement pas avec 8 Go de RAM. Un retour a fait tourner Qwen4-35B-A3B avec tous les experts dans 32 Go de RAM à environ 20 jetons par seconde, mais en utilisant tout de même une carte graphique de 8 Go pour les autres couches ; nous n'avons trouvé aucun retour purement CPU. Sans assez de RAM, un petit modèle dense est le choix le plus sûr."
          },
          {
            q: "Quelle différence entre VRAM, RAM système et mémoire unifiée ?",
            a: "La VRAM se trouve sur la carte graphique, la RAM système est la mémoire principale du PC, et la mémoire unifiée est un pool partagé sur Apple silicon. Ne les additionnez pas et ne les échangez pas mentalement : un Mac de 16 Go doit aussi contenir macOS, alors qu'une carte de 16 Go ne contient que le modèle et son cache."
          },
          {
            q: "Pourquoi un téléchargement de 36 Go ne demande-t-il qu'environ 22 Go en mémoire ?",
            a: "Une partie de Qwen4 est une table de consultation lue à la demande, qui peut rester sur SSD. Le tableau Q4_K_M de ggml-org, cité par un utilisateur, indique un fichier de 36.0 Go pour 21.9 Go résidents. Ce chiffre couvre la RAM et la VRAM ensemble, pas la mémoire graphique seule."
          },
          {
            q: "Quelle longueur de contexte puis-je utiliser ?",
            a: "Cela dépend du cache, qui varie selon l'architecture. Qwen4 n'utilise l'attention parcimonieuse que dans 10 couches sur 40, et un utilisateur a calculé environ 1.4 Go pour 128K jetons, tout en trouvant 96K comme limite pratique avec 8 Go de VRAM. Testez votre propre longueur et surveillez tout débordement vers la mémoire partagée."
          },
          {
            q: "Faut-il choisir un grand modèle comprimé en 2 bits ou un petit modèle en 4 bits ?",
            a: "Nous n'avons trouvé aucune comparaison indépendante. Commencez par le petit modèle en 4 bits pour le chat et la rédaction, et testez le grand pour le code si les prompts se chargent vite. Jugez les deux avec vos propres prompts, pas sur un classement."
          }
        ]
      },
      method: {
        id: "method",
        title: "Comment cette page a été vérifiée",
        content: [
          "**Chaque ligne porte l'une de trois étiquettes.** Spécification officielle signifie une fiche de modèle ou une liste de fichiers de l'éditeur, lue le 29 décembre 2026. Retour d'utilisateur signifie la configuration d'une personne nommée, ou le test d'un quantificateur. Avis éditorial signifie le raisonnement de PromptQuorum à partir de ces faits. Une ligne sans source est marquée comme avis.",
          "**PromptQuorum n'a pas testé ces configurations.** Nous avons seulement lu de la documentation et des retours. Non vérifié : une comparaison directe indépendante de la qualité d'un MoE comprimé et d'un petit modèle ; toute vitesse de première main de Qwen4 avec 16 Go, 24 Go ou un Mac de 16 Go ; les vitesses des petits modèles ; le GPU derrière le tableau de cache d'Unsloth. Un blog donne 3.8B de paramètres actifs pour Qwen4 là où la fiche indique 3B ; nous suivons la fiche."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "Officiel : [fiche du modèle Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B) (dépôt créé le 3 décembre 2026, Apache 2.0, mis à jour le 7 décembre 2026 pour le module de prédiction multi-jetons).",
          "Officiel : fiches de modèles et listes GGUF pour [Qwen3.5-9B](https://huggingface.co/Qwen/Qwen3.5-9B), [Qwen3.5-4B](https://huggingface.co/Qwen/Qwen3.5-4B), [Qwen3.8-27B](https://huggingface.co/Qwen/Qwen3.8-27B), [Gemma 4 26B A4B](https://huggingface.co/google/gemma-4-26B-A4B-it) (25.2B au total, 3.8B actifs) et [Gemma 4 12B](https://huggingface.co/google/gemma-4-12B-it), tous sous Apache 2.0, ainsi que [gpt-oss-20b](https://huggingface.co/openai/gpt-oss-20b).",
          "Éditeur : [guide Unsloth pour Qwen4](https://unsloth.ai/docs/models/qwen4), mis à jour le 28 décembre 2026, et [fichiers GGUF d'Unsloth](https://huggingface.co/unsloth/Qwen4-35B-A3B-GGUF).",
          "Retours d'utilisateurs : [Hamutetsu's Workshop, Qwen4 avec 8 Go de VRAM](https://hamutetublog.com/en/qwen4-35b-a3b-8gb-vram-llama-cpp/) ; [note.com, nobukofu_dev, 6 décembre 2026](https://note.com/nobukofu_dev/n/n7df7b15b57ce?hl=en) ; [dev.to, meilleur LLM local pour 16 Go et 8 Go](https://dev.to/llms_query/best-local-llm-for-16gb-vram-and-8gb-2026-picks-that-actually-fit-pk), 17 décembre 2026.",
          "Recherche : [arXiv 2511.15015, Dynamic Expert Quantization](https://arxiv.org/abs/2511.15015) et [arXiv 2612.20436, allocation de précision dans les modèles MoE](https://arxiv.org/abs/2612.20436). La [matrice de benchmarks Qwen4 sur GitHub](https://github.com/lifeidle/Qwen4-35B-A3B-Benchmarks) a été lue mais non utilisée, car de nombreuses lignes viennent de forks et de poids dérivés."
        ]
      },
      related: {
        id: "related",
        title: "À lire aussi",
        items: [
          "[Meilleurs modèles MoE pour le code en local](/fr/prompt-bites/best-moe-models-local-coding) pour choisir un modèle selon la tâche de code.",
          "[Guide matériel des LLM locaux](/fr/local-llms/local-llm-hardware-guide) pour choisir un ordinateur.",
          "[Quelle VRAM pour un LLM local](/fr/local-llms/how-much-vram-local-llm) pour le calcul de mémoire.",
          "[LLM locaux les plus rapides pour PC modestes](/fr/local-llms/fastest-local-llms-low-end-pcs) pour les configurations CPU seul."
        ]
      }
    }
  },
  es: {
    originalSource: "none",
    nugget: "none-found",
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-29",
    dateModified: "2026-12-29",
    last_full_refresh: "2026-12-29",
    next_refresh_due: "2027-06-29",
    current_models_mentioned: ["Qwen4-35B-A3B", "Qwen3.6-35B-A3B", "Qwen3.8-27B", "Qwen3.5-9B", "Qwen3.5-4B", "Gemma 4 12B", "Gemma 4 E4B", "Gemma 4 26B A4B", "gpt-oss-20b"],
    current_hardware_mentioned: ["8 GB de RAM", "16 GB de RAM con gráficos integrados", "8 GB de VRAM + 32 GB de RAM", "16 GB de VRAM", "24 GB de VRAM", "16 GB de memoria unificada de Apple"],
    theme: "Hardware & Performance",
    title: "¿Grande y comprimido o pequeño y afilado? LLM locales para equipos modestos (2026)",
    seoTitle: "LLM locales para PCs modestos: MoE o modelo pequeño (2026)",
    metaDescription: "Elegir un LLM local para 8, 16 o 24 GB: tabla de partida con tamaños reales, MoE frente a modelos pequeños, velocidad con offloading y fuentes.",
    twitterDescription: "Modelos de partida para equipos de 8, 16 y 24 GB, tamaños de archivo reales y velocidades reportadas, con fuente y etiqueta en cada fila.",
    intro: "El modelo más grande que cabe en tu memoria no es automáticamente el mejor. Esta guía te ayuda a elegir un modelo para el equipo que ya tienes, con tamaños de archivo oficiales e informes de usuarios, e indica dónde faltan pruebas. PromptQuorum no ha probado estas configuraciones.",
    readTime: "11 min de lectura",
    educationalLevel: "Intermediate",
    primaryTerm: "MoE vs small models on low memory",
    targetKeywords: ["mejor modelo moe 16gb vram", "modelos moe pequeños locales", "llm local 8gb vram", "llm local 16gb ram", "qwen4 35b a3b 16gb", "moe vs denso llm local", "modelo moe sin tarjeta gráfica"],
    leadAnswerBlock: "**Empieza con un modelo pequeño que quepa por completo en tu memoria más rápida, y pasa a un modelo grande de mezcla de expertos (MoE) muy cuantizado solo si tienes la RAM, un SSD y paciencia para una carga más lenta.** El modelo más grande que cabe no es automáticamente el mejor.",
    toc: [
      { label: "Puntos clave", anchor: "#tldr" },
      { label: "Respuesta corta", anchor: "#short-answer" },
      { label: "Elección rápida según la memoria", anchor: "#glance" },
      { label: "Modelos de partida por equipo", anchor: "#hardware" },
      { label: "Ejemplo: Mac de 16 GB", anchor: "#mac-scenario" },
      { label: "MoE necesita memoria para todos los pesos", anchor: "#moe" },
      { label: "Cuantización: la versión importa más que los bits", anchor: "#quantization" },
      { label: "Offloading y velocidad", anchor: "#speed" },
      { label: "Grande y comprimido o pequeño y afilado", anchor: "#compare" },
      { label: "Configuraciones reportadas y fuentes", anchor: "#reports" },
      { label: "Configuración en tres pasos", anchor: "#setup" },
      { label: "Cuándo MoE no es la mejor opción", anchor: "#not-moe" },
      { label: "Preguntas frecuentes", anchor: "#faq" },
      { label: "Cómo se comprobó esta página", anchor: "#method" },
      { label: "Fuentes", anchor: "#sources" },
      { label: "Lecturas relacionadas", anchor: "#related" }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "En un equipo modesto, un modelo de 9B a 12B que quepa entero en VRAM o RAM es el punto de partida seguro, y un MoE de 35B como Qwen4-35B-A3B es el siguiente paso, que necesita 16 GB o más de memoria combinada y un SSD."
          },
          {
            type: "plain-terms",
            text: "Un modelo MoE usa solo unas pocas de sus partes para cada palabra, pero todas deben guardarse en algún sitio: ahorra velocidad, no espacio."
          }
        ],
        items: [
          "**Regla:** el modelo más grande que cabe no es automáticamente el mejor; cuentan también la velocidad, la longitud de contexto y la calidad con tu número de bits.",
          "**Memoria:** un modelo MoE necesita espacio para todos sus pesos. Qwen4-35B-A3B activa 3B de sus 35B parámetros por token, pero sus archivos de 4 bits pesan de 32 a 37 GB.",
          "**Compresión:** Unsloth indica de 12 a 16 GB de RAM y VRAM combinadas para las versiones de 2 bits, con la tabla de consulta de 11.5 GB en el SSD. La calidad a ese tamaño depende de la versión.",
          "**Pruebas:** los únicos informes de velocidad de primera mano que leímos son de dos PC con tarjeta de 8 GB: unos 22 y 27 tokens por segundo con los expertos en RAM. PromptQuorum no probó nada de esta página.",
          "**Empieza pequeño:** Qwen3.5-9B (5.68 GB en Q4_K_M) o Gemma 4 12B (6.98 GB en QAT) deja espacio para el contexto en la mayoría de los sistemas de 16 GB."
        ]
      },
      shortAnswer: {
        id: "short-answer",
        title: "El modelo más grande que cabe no es automáticamente el mejor",
        content: [
          "**Elige lo que funciona con holgura, no lo que apenas se carga.** Un modelo que carga justo puede no dejar sitio al contexto, empujar al sistema operativo a usar el disco como memoria o leer los pesos del disco en cada respuesta.",
          "Sigue este orden: primero un modelo pequeño y denso que quepa entero en tu memoria más rápida (VRAM en una tarjeta gráfica, memoria unificada en un Mac, RAM en un PC sin tarjeta). Mide su velocidad con tus propios prompts. Solo después prueba un MoE más grande, y conserva el pequeño como alternativa.",
          "Esta página es una guía de decisión. Para una lista de modelos MoE para programar con sus niveles de memoria, consulta [mejores modelos MoE para programar en local](/es/prompt-bites/best-moe-models-local-coding)."
        ]
      },
      glance: {
        id: "glance",
        title: "Elección rápida según la memoria",
        content: [
          "**Busca tu equipo, empieza con el modelo de la columna central y trata la última columna como un experimento.** Los tamaños, límites y fuentes están en la tabla detallada de abajo."
        ],
        columns: ["Tu equipo", "Empieza con", "Prueba después"],
        rows: [
          { "Tu equipo": "8 GB de RAM en total, sin GPU", "Empieza con": "Qwen3.5-4B", "Prueba después": "Gemma 4 E4B" },
          { "Tu equipo": "16 GB de RAM, gráficos integrados", "Empieza con": "Qwen3.5-9B", "Prueba después": "Gemma 4 12B" },
          { "Tu equipo": "16 GB de memoria unificada (Mac)", "Empieza con": "Gemma 4 12B", "Prueba después": "Qwen3.5-9B en Q8_0" },
          { "Tu equipo": "8 GB de VRAM + 32 GB de RAM", "Empieza con": "Qwen3.5-9B", "Prueba después": "Qwen4-35B-A3B (experimento MoE)" },
          { "Tu equipo": "16 GB de VRAM", "Empieza con": "Gemma 4 12B", "Prueba después": "Gemma 4 26B A4B" },
          { "Tu equipo": "24 GB de VRAM", "Empieza con": "Qwen3.8-27B", "Prueba después": "Qwen4-35B-A3B" }
        ],
        note: "Las mismas elecciones que en la tabla detallada de abajo. Es nuestro criterio, basado en los tamaños oficiales de los archivos; los informes de la comunidad están señalados en la tabla de informes."
      },
      hardware: {
        id: "hardware",
        title: "Modelos de partida por equipo",
        content: [
          "**Una fila por tipo de equipo, con un inicio seguro y un paso siguiente.** La VRAM es la memoria de la tarjeta gráfica, la RAM del sistema es la memoria principal del PC y la memoria unificada es un único conjunto compartido por CPU y GPU en un Mac. Estas cifras nunca son intercambiables: un Mac de 16 GB no es una tarjeta gráfica de 16 GB."
        ],
        columns: ["Tu equipo", "Inicio seguro", "Paso siguiente", "Límite principal", "Base"],
        rows: [
          { "Tu equipo": "8 GB de RAM en total, sin GPU", "Inicio seguro": "Qwen3.5-4B Q4_K_M, 2.74 GB", "Paso siguiente": "Gemma 4 E4B QAT Q4_0, 5.15 GB", "Límite principal": "Velocidad de CPU; contexto corto", Base: "Criterio; tamaños oficiales" },
          { "Tu equipo": "16 GB de RAM, gráficos integrados", "Inicio seguro": "Qwen3.5-9B Q4_K_M, 5.68 GB", "Paso siguiente": "Gemma 4 12B QAT Q4_0, 6.98 GB", "Límite principal": "RAM compartida con el sistema", Base: "Criterio; tamaños oficiales" },
          { "Tu equipo": "8 GB de VRAM + 32 GB de RAM", "Inicio seguro": "Qwen3.5-9B Q4_K_M, 5.68 GB", "Paso siguiente": "Qwen4-35B-A3B UD-Q4_K_XL, expertos en RAM", "Límite principal": "Lee del SSD; el uso de RAM crece", Base: "Paso siguiente: informe de usuario" },
          { "Tu equipo": "16 GB de VRAM", "Inicio seguro": "Gemma 4 12B QAT Q4_0, 6.98 GB", "Paso siguiente": "Gemma 4 26B A4B QAT Q4_0, 14.44 GB", "Límite principal": "El 26B A4B deja poco al contexto", Base: "Criterio; tamaños oficiales" },
          { "Tu equipo": "24 GB de VRAM", "Inicio seguro": "Qwen3.8-27B UD-Q4_K_M, 16.56 GB", "Paso siguiente": "Qwen4-35B-A3B UD-IQ4_XS, tabla en SSD", "Límite principal": "Paso siguiente: 32 GB de descarga, 20.5 GB residentes", Base: "Paso siguiente: consejo del fabricante" },
          { "Tu equipo": "16 GB de memoria unificada Apple", "Inicio seguro": "Gemma 4 12B QAT Q4_0, 6.98 GB", "Paso siguiente": "Qwen3.5-9B Q8_0, 9.53 GB", "Límite principal": "macOS comparte los mismos 16 GB", Base: "Criterio; tamaños oficiales" }
        ],
        note: "Los tamaños son listados de archivos de Hugging Face leídos el 29 de diciembre de 2026. La memoria residente también debe cubrir la caché de contexto y la sobrecarga del motor: deja margen. PromptQuorum no probó ninguna de estas configuraciones.",
        itemHeadings: true
      },
      scenario: {
        id: "mac-scenario",
        title: "Ejemplo: por qué un Mac de 16 GB empieza con un modelo de 12B",
        content: [
          "**En nuestra opinión, un Mac de 16 GB usado como asistente local rinde mejor con un modelo de 12B que con un modelo MoE grande.** Es un juicio editorial basado en tamaños de archivo, no una prueba de velocidad; no encontramos ninguna comparación independiente de ambos en un Mac de 16 GB.",
          "Los tamaños lo explican. Gemma 4 12B QAT ocupa 6,98 GB, lo que deja unos 9 GB de los 16 GB compartidos para macOS, tus aplicaciones y la caché de contexto. Los archivos de 4 bits de Qwen4-35B-A3B pesan entre 32 y 37 GB, e incluso las versiones de 2 bits que lista Unsloth necesitan entre 12 y 16 GB de memoria combinada con la tabla de consulta en el SSD, así que ocuparían casi todo el equipo.",
          "Prueba este orden: ejecuta el modelo de 12B con tus propios prompts y anota la velocidad y la calidad de las respuestas. Pasa a una versión MoE muy comprimida solo si el de 12B no basta, y consérvalo como alternativa.",
          "**Próximos pasos:** consulta qué cabe en [Cuánta VRAM necesita un LLM local](/es/local-llms/how-much-vram-local-llm), compara equipos en la [Guía de hardware para LLM locales](/es/local-llms/local-llm-hardware-guide) o mira [LLM locales más rápidos para PC modestos](/es/local-llms/fastest-local-llms-low-end-pcs)."
        ]
      },
      moe: {
        id: "moe",
        title: "MoE necesita memoria para todos los pesos, no solo para los activos",
        content: [
          "**Los parámetros activos fijan el trabajo por token; los parámetros totales fijan el almacenamiento.** La [ficha del modelo Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B) indica 35B parámetros con 3B activados, 256 expertos de los que se usan 8 enrutados más 1 compartido por token, y una tabla de embeddings de n-gramas de 20B más 2B para predicción multitoken. La licencia es Apache 2.0.",
          "El enrutador elige expertos distintos para cada token, así que cualquiera puede hacer falta en cualquier momento. Por eso todos los pesos deben ser accesibles: en VRAM, en RAM o mapeados en memoria desde el disco. Cada escalón hacia abajo cuesta velocidad.",
          "La tabla de n-gramas se comporta distinto que los expertos. [Unsloth](https://unsloth.ai/docs/models/qwen4) dice que Qwen4 la guarda en el SSD y que su herramienta la mueve allí automáticamente, lo que reduce más de un 30 % el uso de RAM y VRAM. Por eso una descarga de unos 36 GB puede necesitar solo unos 22 GB residentes: la [tabla Q4_K_M de ggml-org](https://huggingface.co/ggml-org/Qwen4-35B-A3B-GGUF), citada por [un usuario](https://note.com/nobukofu_dev/n/n7df7b15b57ce?hl=en), indica un archivo de 36.0 GB con 21.9 GB residentes.",
          "La memoria también puede parecer libre al principio. El mismo usuario midió que la RAM libre bajaba de 26.4 GB tras cargar a 8.4 GB tras dos generaciones largas, porque los expertos se leen del archivo bajo demanda."
        ],
        note: "Etiqueta: las cifras del modelo son especificación oficial; las cifras de memoria residente son un informe de usuario. Los 22 GB son RAM y VRAM combinadas, no solo memoria gráfica."
      },
      quantization: {
        id: "quantization",
        title: "Cuantización: la versión concreta importa más que el número de bits",
        content: [
          "**Dos versiones con la misma etiqueta de bits pueden diferir en tamaño y calidad.** El archivo IQ2_M de Bartowski pesa 25.52 GB y el UD-IQ2_M de Unsloth 26.6 GB, y en la propia prueba de Unsloth UD-IQ3_XXS puntuó más que el UD-Q3_K_XL, mayor. Las versiones mantienen las capas sensibles con más precisión: juzga la versión, no el número.",
          "Unsloth probó sus versiones de Qwen4 con 300 preguntas y cuatro muestras cada una (GSM8K, MATH-500, CRUXEval-O, MMLU-Pro) e indica 95.3 % para el original en BF16. Diferencias de alrededor de un punto entre versiones vecinas caen dentro del margen de una prueba así: trátalas como empates."
        ],
        columns: ["Versión (Unsloth)", "Descarga", "Residente*", "Precisión**", "Coincidencia top-1"],
        rows: [
          { "Versión (Unsloth)": "UD-IQ1_S (1 bit)", Descarga: "21.3 GB", "Residente*": "9.8 GB", "Precisión**": "89.6 %", "Coincidencia top-1": "80.1 %" },
          { "Versión (Unsloth)": "UD-IQ2_XS (2 bits)", Descarga: "24.5 GB", "Residente*": "13.0 GB", "Precisión**": "93.8 %", "Coincidencia top-1": "85.4 %" },
          { "Versión (Unsloth)": "UD-IQ2_S (2 bits)", Descarga: "25.5 GB", "Residente*": "14.0 GB", "Precisión**": "94.7 %", "Coincidencia top-1": "86.8 %" },
          { "Versión (Unsloth)": "UD-IQ3_XXS (3 bits)", Descarga: "28.7 GB", "Residente*": "17.2 GB", "Precisión**": "94.8 %", "Coincidencia top-1": "90.0 %" },
          { "Versión (Unsloth)": "UD-Q3_K_XL (3 bits)", Descarga: "30.9 GB", "Residente*": "19.4 GB", "Precisión**": "94.0 %", "Coincidencia top-1": "91.4 %" },
          { "Versión (Unsloth)": "UD-IQ4_XS (4 bits)", Descarga: "32.0 GB", "Residente*": "20.5 GB", "Precisión**": "95.2 %", "Coincidencia top-1": "91.8 %" },
          { "Versión (Unsloth)": "UD-Q4_K_XL (4 bits)", Descarga: "36.2 GB", "Residente*": "24.7 GB", "Precisión**": "95.0 %", "Coincidencia top-1": "93.2 %" }
        ],
        note: "*Pesos con la tabla de consulta en disco. **Precisión que declara el fabricante en su propia prueba de 300 preguntas; BF16 obtuvo 95.3 %. La coincidencia top-1 indica con qué frecuencia la versión elige el mismo token siguiente que BF16. Etiqueta: informe del cuantizador, no independiente. Hay investigación sobre 2 bits mixtos, por ejemplo [arXiv 2612.20436](https://arxiv.org/abs/2612.20436), que informa de menos de 3 puntos de pérdida media de precisión en tres modelos MoE con un asignador de precisión especial; ese método no equivale a descargar un archivo GGUF.",
        itemHeadings: true
      },
      speed: {
        id: "speed",
        title: "El offloading traslada el cuello de botella del cálculo a la memoria",
        content: [
          "**Cinco medidas describen la velocidad, y el offloading las afecta de forma distinta.** El tiempo de carga es la lectura del archivo desde el disco. El tiempo hasta el primer token es sobre todo el procesamiento del prompt, es decir, la rapidez con que se lee tu entrada. La velocidad de generación es lo rápido que aparecen los tokens nuevos y la limita sobre todo el ancho de banda de la memoria: cada token lee los pesos activos, así que una memoria más lenta da palabras más lentas. El reparto CPU/GPU decide qué pesos van en qué memoria.",
          "Menos parámetros activos no garantizan más velocidad en un equipo modesto. Un [sistema de investigación para servir MoE en una sola GPU](https://arxiv.org/abs/2511.15015) señala que el offloading paga costes de carga de expertos en la ruta crítica cuando se usan muchos expertos, y los informes siguientes muestran el efecto:"
        ],
        items: [
          "**Carga:** en una GPU de 8 GB con 32 GB de RAM, el [informe de Hamutetsu](https://hamutetublog.com/en/qwen4-35b-a3b-8gb-vram-llama-cpp/) dice que el servidor estuvo listo en unos 20 segundos, pero la primera respuesta tardó minutos porque los pesos aún se leían del SSD (informe de usuario).",
          "**Procesamiento del prompt:** el [usuario de note.com](https://note.com/nobukofu_dev/n/n7df7b15b57ce?hl=en) midió unos 540 tokens por segundo con los expertos en RAM, así que un prompt de 20 000 tokens tarda unos 37 segundos (nuestro cálculo con esa cifra).",
          "**Contexto:** Qwen4 usa atención dispersa solo en 10 de sus 40 capas, por lo que su caché es pequeña; el mismo usuario calculó unos 1.4 GB con 128K tokens. Un ajuste de 128K parecía caber en VRAM, pero la memoria de la GPU se desbordaba a memoria compartida y la carga era un 40 % más lenta, así que se quedó en 96K."
        ],
        columns: ["--n-cpu-moe", "VRAM total", "Generación"],
        rows: [
          { "--n-cpu-moe": "40 (todos los expertos en CPU)", "VRAM total": "4.5 GB", "Generación": "unos 20 tok/s" },
          { "--n-cpu-moe": "36", "VRAM total": "6.7 GB", "Generación": "unos 22 tok/s" },
          { "--n-cpu-moe": "35", "VRAM total": "7.2 GB", "Generación": "unos 21 tok/s" },
          { "--n-cpu-moe": "34", "VRAM total": "7.6 a 7.9 GB", "Generación": "5 a 23 tok/s" }
        ],
        note: "Informe de usuario, RTX 2080 SUPER 8 GB, 32 GB de RAM, llama.cpp b13145, UD-Q4_K_XL, Hamutetsu, leído el 29 de diciembre de 2026. Pasar todos los expertos al lado de la GPU ganó solo un 10 %; con 34, un navegador que usaba algo de VRAM empujó el modelo a memoria compartida y la velocidad cayó a unos 5 tok/s.",
        itemHeadings: true
      },
      compare: {
        id: "compare",
        title: "Grande y comprimido o pequeño y afilado depende de la tarea",
        content: [
          "**No hay un ganador universal, y no encontramos ninguna prueba independiente que compare un MoE de 35B comprimido con un modelo de 9B a 12B en el mismo hardware.** La tabla da una inclinación inicial y cuán sólida es la evidencia."
        ],
        columns: ["Tarea", "Inclinación", "Motivo", "Evidencia"],
        rows: [
          { Tarea: "Chat", "Inclinación": "Pequeño y afilado", Motivo: "Importan las respuestas rápidas; 9B a 12B suele bastar", Evidencia: "Criterio" },
          { Tarea: "Escritura", "Inclinación": "Primero pequeño; grande si el estilo no basta", Motivo: "Los textos largos premian una velocidad constante", Evidencia: "Criterio" },
          { Tarea: "Programación", "Inclinación": "Grande, si los prompts cargan rápido", Motivo: "Las puntuaciones del fabricante favorecen al MoE de 35B", Evidencia: "Solo afirmación del fabricante" },
          { Tarea: "Agentes", "Inclinación": "Grande solo con buen procesado de prompts", Motivo: "Contextos largos, muchas rondas de herramientas", Evidencia: "Criterio; escasa" }
        ],
        note: "Unsloth indica 61.8 en DeepSWE v1.1 y 21.2 en Terminal-Bench 4.1 para Qwen4-35B-A3B; no encontramos una cifra comparable para un modelo pequeño en esas pruebas. La ficha de Qwen4 también advierte de que un menor esfuerzo de razonamiento puede alargar el tiempo total en tareas de agentes de varios turnos.",
        itemHeadings: true
      },
      reports: {
        id: "reports",
        title: "Configuraciones reportadas y sus fuentes",
        content: [
          "**Cada fila es un informe con su versión, tamaño y condiciones.** PromptQuorum no repitió ninguna de estas pruebas. Las velocidades son resultados de una sola máquina y diferirán en tu hardware."
        ],
        columns: ["Configuración", "Versión y tamaño", "Motor y offload", "Velocidad reportada", "Fuente, fecha, etiqueta"],
        rows: [
          {
            "Configuración": "8 GB de VRAM, 32 GB de RAM, RTX 2080 SUPER",
            "Versión y tamaño": "Qwen4-35B-A3B UD-Q4_K_XL, 33.75 GB según el informe (hoy figuran 36.6 GB)",
            "Motor y offload": "llama.cpp b13145; 36 capas de expertos en CPU, contexto de 16K; unos 20 GB de RAM en uso",
            "Velocidad reportada": "unos 22 tok/s, 6.7 GB de VRAM",
            "Fuente, fecha, etiqueta": "[Hamutetsu](https://hamutetublog.com/en/qwen4-35b-a3b-8gb-vram-llama-cpp/), dic. 2026; informe de usuario"
          },
          {
            "Configuración": "8 GB de VRAM (RTX 5060), 48 GB de RAM",
            "Versión y tamaño": "Qwen4-35B-A3B Q4_K_M, archivo de 36.0 GB, 21.9 GB residentes",
            "Motor y offload": "llama.cpp b12974; todos los expertos en RAM; contexto de 96K",
            "Velocidad reportada": "unos 27 tok/s, prompt a unos 540 tok/s",
            "Fuente, fecha, etiqueta": "[note.com](https://note.com/nobukofu_dev/n/n7df7b15b57ce?hl=en), 6 dic. 2026; informe de usuario"
          },
          {
            "Configuración": "GPU de 16 GB y de 24 GB",
            "Versión y tamaño": "Qwen4-35B-A3B UD-IQ2_S (25.5 GB) y UD-IQ4_XS (32.0 GB)",
            "Motor y offload": "Unsloth Desktop o llama.cpp; tabla en SSD; caché de expertos opcional",
            "Velocidad reportada": "Decodificación 127 frente a 70 tok/s (16 GB), 131 a 138 frente a 69 a 72 (24 GB)",
            "Fuente, fecha, etiqueta": "[Unsloth](https://unsloth.ai/docs/models/qwen4), 28 dic. 2026; informe del fabricante, modelo de GPU sin indicar"
          },
          {
            "Configuración": "Mac M5 Max, 128 GB",
            "Versión y tamaño": "Qwen4-35B-A3B MLX 4 bits, 34.0 GB, pico de 35.0 GB",
            "Motor y offload": "mlx-lm; sin offload; solo texto",
            "Velocidad reportada": "75 tok/s de decodificación con un prompt de 512 tokens",
            "Fuente, fecha, etiqueta": "[Unsloth](https://unsloth.ai/docs/models/qwen4), 28 dic. 2026; informe del fabricante. No cabe en un Mac de 16 GB"
          },
          {
            "Configuración": "GPU de 8 GB y 16 GB, modelos pequeños",
            "Versión y tamaño": "Qwen3.5-9B Q4_K_M 5.68 GB; Gemma 4 12B QAT 6.98 GB; Gemma 4 26B A4B QAT 14.44 GB",
            "Motor y offload": "GGUF compatible con llama.cpp; sin offload en los dos primeros",
            "Velocidad reportada": "No se encontró ninguna",
            "Fuente, fecha, etiqueta": "Tamaños de archivo de [Hugging Face](https://huggingface.co/google/gemma-4-12B-it-qat-q4_0-gguf), 29 dic. 2026; oficial. Selección según [dev.to](https://dev.to/llms_query/best-local-llm-for-16gb-vram-and-8gb-2026-picks-that-actually-fit-pk), 17 dic. 2026; informe de usuario"
          }
        ],
        note: "Estimaciones de caché para modelos pequeños del autor de dev.to, con 32K tokens y caché de 16 bits: unos 0.8 GB para gpt-oss-20b, 0.9 GB para Gemma 4 12B y 26B A4B, 1.1 GB para Qwen3.5-9B. Son estimaciones, no mediciones.",
        itemHeadings: true
      },
      setup: {
        id: "setup",
        title: "Tres pasos hacia una configuración que encaje",
        content: ["**Mide, empieza pequeño y luego sube.** Los pasos son criterio editorial y usan opciones documentadas en las fuentes anteriores."],
        numberedItems: [
          { title: "Anota tus tres cifras de memoria", whyItMatters: "VRAM, RAM del sistema y memoria unificada son conjuntos distintos. Resta lo que usan el sistema operativo y otras apps, y compara lo que queda con el tamaño del archivo más la caché de contexto." },
          { title: "Ejecuta primero un modelo pequeño y anota su velocidad", whyItMatters: "Un modelo de 5 a 7 GB como Qwen3.5-9B Q4_K_M da una referencia de velocidad y calidad con tus propios prompts y sigue siendo tu alternativa." },
          { title: "Sube a una versión MoE y vigila la memoria", whyItMatters: "Usa una versión reciente de llama.cpp: según Unsloth, Qwen4 tiene soporte en la rama principal desde la pull request 33626. Deja margen: la RAM libre puede bajar durante el uso, y el desbordamiento a la memoria compartida de la GPU frena mucho la generación." }
        ],
        codeBlock: "llama-server -m Qwen4-35B-A3B-UD-Q4_K_XL-00001-of-00002.gguf --load-mode mmap --lazy-mode on -ot per_layer_token_embd=CPU -ngl 99 --n-cpu-moe 36 -c 16384 --jinja",
        codeLanguage: "bash",
        note: "Ejemplo del informe de Hamutetsu para 8 GB de VRAM y 32 GB de RAM. Un --n-cpu-moe menor pasa más expertos a la GPU; súbelo hacia 40 si baja la velocidad."
      },
      notMoe: {
        id: "not-moe",
        title: "Cuándo MoE no es la mejor opción",
        content: ["**Elige un modelo pequeño y denso si se da alguno de estos casos.** Son juicios editoriales basados en los informes anteriores."],
        items: [
          "**Tu RAM y VRAM combinadas son menores que el tamaño residente de la versión.** Los expertos se leen entonces del SSD durante el uso y las respuestas se atascan.",
          "**Tienes 8 GB de RAM y ninguna tarjeta gráfica.** Incluso las versiones más pequeñas de Qwen4 indican de 10 a 11 GB.",
          "**Necesitas respuestas rápidas a preguntas cortas.** Los retrasos de carga y de primera respuesta favorecen a un modelo que está entero en memoria.",
          "**Otros programas compiten por la memoria.** Un navegador que usaba algo de VRAM provocó una caída a unos 5 tok/s en un informe.",
          "**Tu motor es antiguo.** Las arquitecturas nuevas requieren versiones actuales; el autor de note.com no pudo confirmar el soporte de Ollama en su versión.",
          "**Te falta espacio en disco.** Los archivos de 4 bits pesan de 32 a 37 GB y las versiones de 8 bits llegan a 62 GB."
        ]
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Puedo ejecutar Qwen4-35B-A3B con 16 GB?",
            a: "No en 4 bits, donde los archivos pesan de 32 a 37 GB. Unsloth indica de 12 a 16 GB de RAM y VRAM combinadas para las versiones de 2 bits con la tabla en SSD, y declara 93.8 a 94.7 % de precisión para UD-IQ2_XS y UD-IQ2_S frente a 95.3 % de BF16 en su propia prueba. No lo hemos probado: empieza con un modelo pequeño."
          },
          {
            q: "¿MoE ahorra memoria?",
            a: "No. Un modelo MoE usa menos parámetros por token, lo que ahorra cálculo y ancho de banda, pero todos los expertos deben seguir guardados en VRAM, RAM o disco. Qwen4-35B-A3B activa 3B parámetros pero contiene 35B, más una tabla de consulta de 20B."
          },
          {
            q: "¿Qué cuantización debo elegir?",
            a: "Elige la versión más grande que deje margen para el contexto, y prefiere 4 bits cuando quepa. La calidad cambia según la versión, no solo según los bits: en la prueba de Unsloth, UD-IQ3_XXS (94.8 %) superó al mayor UD-Q3_K_XL (94.0 %). Trata las diferencias de alrededor de un punto como empates."
          },
          {
            q: "¿Vale la pena un modelo MoE sin tarjeta gráfica?",
            a: "Normalmente no con 8 GB de RAM. Un informe ejecutó Qwen4-35B-A3B con todos los expertos en 32 GB de RAM a unos 20 tokens por segundo, pero seguía usando una tarjeta gráfica de 8 GB para las demás capas; no encontramos ningún informe solo con CPU. Sin RAM suficiente, un modelo pequeño y denso es la opción más segura."
          },
          {
            q: "¿Qué diferencia hay entre VRAM, RAM del sistema y memoria unificada?",
            a: "La VRAM está en la tarjeta gráfica, la RAM del sistema es la memoria principal del PC y la memoria unificada es un único conjunto compartido en Apple silicon. No las sumes ni las cambies mentalmente: un Mac de 16 GB también debe alojar macOS, y una tarjeta de 16 GB solo guarda el modelo y su caché."
          },
          {
            q: "¿Por qué una descarga de 36 GB necesita solo unos 22 GB en memoria?",
            a: "Parte de Qwen4 es una tabla de consulta que se lee bajo demanda y puede quedarse en el SSD. La tabla Q4_K_M de ggml-org, citada por un usuario, indica un archivo de 36.0 GB con 21.9 GB residentes. La cifra incluye RAM y VRAM juntas, no solo la memoria gráfica."
          },
          {
            q: "¿Cuánto contexto puedo usar?",
            a: "Depende de la caché, que varía según la arquitectura. Qwen4 usa atención dispersa solo en 10 de 40 capas, y un usuario calculó unos 1.4 GB con 128K tokens, aunque halló que 96K era el límite práctico con 8 GB de VRAM. Prueba tu propia longitud y vigila el desbordamiento a memoria compartida."
          },
          {
            q: "¿Elijo un modelo grande comprimido a 2 bits o uno pequeño a 4 bits?",
            a: "No encontramos ninguna comparación independiente. Empieza con el modelo pequeño de 4 bits para chat y escritura, y prueba el grande para programar si los prompts cargan rápido. Juzga ambos con tus propios prompts, no con una clasificación."
          }
        ]
      },
      method: {
        id: "method",
        title: "Cómo se comprobó esta página",
        content: [
          "**Cada fila lleva una de tres etiquetas.** Especificación oficial significa una ficha de modelo o un listado de archivos del editor, leído el 29 de diciembre de 2026. Informe de usuario significa la configuración de una persona con nombre, o la prueba de un cuantizador. Criterio editorial significa el razonamiento de PromptQuorum a partir de esos hechos. Una fila sin fuente se marca como criterio.",
          "**PromptQuorum no ha probado estas configuraciones.** Solo leímos documentación e informes. No verificado: una comparación directa independiente de calidad entre un MoE comprimido y un modelo pequeño; cualquier velocidad de primera mano de Qwen4 con 16 GB, 24 GB o un Mac de 16 GB; las velocidades de los modelos pequeños; la GPU de la tabla de caché de Unsloth. Un blog da 3.8B parámetros activos para Qwen4 donde la ficha dice 3B; seguimos la ficha."
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "Oficial: [ficha del modelo Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B) (repositorio creado el 3 de diciembre de 2026, Apache 2.0, actualizado el 7 de diciembre de 2026 por el módulo de predicción multitoken).",
          "Oficial: fichas de modelo y listados GGUF de [Qwen3.5-9B](https://huggingface.co/Qwen/Qwen3.5-9B), [Qwen3.5-4B](https://huggingface.co/Qwen/Qwen3.5-4B), [Qwen3.8-27B](https://huggingface.co/Qwen/Qwen3.8-27B), [Gemma 4 26B A4B](https://huggingface.co/google/gemma-4-26B-A4B-it) (25.2B en total, 3.8B activos) y [Gemma 4 12B](https://huggingface.co/google/gemma-4-12B-it), todos Apache 2.0, además de [gpt-oss-20b](https://huggingface.co/openai/gpt-oss-20b).",
          "Fabricante: [guía de Unsloth sobre Qwen4](https://unsloth.ai/docs/models/qwen4), actualizada el 28 de diciembre de 2026, y [archivos GGUF de Unsloth](https://huggingface.co/unsloth/Qwen4-35B-A3B-GGUF).",
          "Informes de usuarios: [Hamutetsu's Workshop, Qwen4 con 8 GB de VRAM](https://hamutetublog.com/en/qwen4-35b-a3b-8gb-vram-llama-cpp/); [note.com, nobukofu_dev, 6 de diciembre de 2026](https://note.com/nobukofu_dev/n/n7df7b15b57ce?hl=en); [dev.to, mejor LLM local para 16 GB y 8 GB](https://dev.to/llms_query/best-local-llm-for-16gb-vram-and-8gb-2026-picks-that-actually-fit-pk), 17 de diciembre de 2026.",
          "Investigación: [arXiv 2511.15015, Dynamic Expert Quantization](https://arxiv.org/abs/2511.15015) y [arXiv 2612.20436, asignación de precisión en modelos MoE](https://arxiv.org/abs/2612.20436). La [matriz de benchmarks de Qwen4 en GitHub](https://github.com/lifeidle/Qwen4-35B-A3B-Benchmarks) se leyó pero no se usó, porque muchas filas proceden de forks y de pesos derivados."
        ]
      },
      related: {
        id: "related",
        title: "Lecturas relacionadas",
        items: [
          "[Mejores modelos MoE para programar en local](/es/prompt-bites/best-moe-models-local-coding) para elegir modelo según la tarea de código.",
          "[Guía de hardware para LLM locales](/es/local-llms/local-llm-hardware-guide) para elegir equipo.",
          "[Cuánta VRAM necesita un LLM local](/es/local-llms/how-much-vram-local-llm) para el cálculo de memoria.",
          "[LLM locales más rápidos para PC modestos](/es/local-llms/fastest-local-llms-low-end-pcs) para configuraciones solo con CPU."
        ]
      }
    }
  },
  pt: {
    originalSource: "none",
    nugget: "none-found",
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-29",
    dateModified: "2026-12-29",
    last_full_refresh: "2026-12-29",
    next_refresh_due: "2027-06-29",
    current_models_mentioned: ["Qwen4-35B-A3B", "Qwen3.6-35B-A3B", "Qwen3.8-27B", "Qwen3.5-9B", "Qwen3.5-4B", "Gemma 4 12B", "Gemma 4 E4B", "Gemma 4 26B A4B", "gpt-oss-20b"],
    current_hardware_mentioned: ["8 GB de RAM", "16 GB de RAM com gráficos integrados", "8 GB de VRAM + 32 GB de RAM", "16 GB de VRAM", "24 GB de VRAM", "16 GB de memória unificada da Apple"],
    theme: "Hardware & Performance",
    title: "Grande e espremido ou pequeno e afiado? LLMs locais para computadores modestos (2026)",
    seoTitle: "LLMs locais para PCs modestos: MoE ou modelo pequeno (2026)",
    metaDescription: "Escolha um LLM local para 8, 16 ou 24 GB: tabela inicial com tamanhos reais, MoE versus modelo pequeno, velocidade com offloading e fonte de cada dado.",
    twitterDescription: "Modelos iniciais para computadores de 8, 16 e 24 GB, tamanhos de arquivo reais e velocidades relatadas, com fonte e rótulo em cada linha.",
    intro: "O maior modelo que cabe na sua memória não é automaticamente o melhor. Este guia ajuda você a escolher um modelo para o computador que já tem, com tamanhos de arquivo oficiais e relatos de usuários, e diz onde faltam evidências. A PromptQuorum não testou essas configurações.",
    readTime: "11 min de leitura",
    educationalLevel: "Intermediate",
    primaryTerm: "MoE vs small models on low memory",
    targetKeywords: ["melhor modelo moe 16gb vram", "modelos moe pequenos locais", "llm local 8gb vram", "llm local 16gb ram", "qwen4 35b a3b 16gb", "moe vs denso llm local", "modelo moe sem placa de vídeo"],
    leadAnswerBlock: "**Comece com um modelo pequeno que caiba por inteiro na sua memória mais rápida e só passe para um modelo grande de mistura de especialistas (MoE) muito quantizado se tiver a RAM, um SSD e paciência para um carregamento mais lento.** O maior modelo que cabe não é automaticamente o melhor.",
    toc: [
      { label: "Pontos principais", anchor: "#tldr" },
      { label: "Resposta curta", anchor: "#short-answer" },
      { label: "Escolha rápida por memória", anchor: "#glance" },
      { label: "Modelos iniciais por computador", anchor: "#hardware" },
      { label: "Exemplo: Mac de 16 GB", anchor: "#mac-scenario" },
      { label: "MoE precisa de memória para todos os pesos", anchor: "#moe" },
      { label: "Quantização: a versão vale mais que os bits", anchor: "#quantization" },
      { label: "Offloading e velocidade", anchor: "#speed" },
      { label: "Grande e espremido ou pequeno e afiado", anchor: "#compare" },
      { label: "Configurações relatadas e fontes", anchor: "#reports" },
      { label: "Configuração em três passos", anchor: "#setup" },
      { label: "Quando MoE não é a melhor escolha", anchor: "#not-moe" },
      { label: "Perguntas frequentes", anchor: "#faq" },
      { label: "Como esta página foi verificada", anchor: "#method" },
      { label: "Fontes", anchor: "#sources" },
      { label: "Leituras relacionadas", anchor: "#related" }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Em um computador modesto, um modelo de 9B a 12B que caiba inteiro em VRAM ou RAM é o início seguro, e um MoE de 35B como o Qwen4-35B-A3B é o passo seguinte, que exige 16 GB ou mais de memória combinada e um SSD."
          },
          {
            type: "plain-terms",
            text: "Um modelo MoE usa só algumas das suas partes para cada palavra, mas todas precisam ficar guardadas em algum lugar: ele economiza velocidade, não espaço."
          }
        ],
        items: [
          "**Regra:** o maior modelo que cabe não é automaticamente o melhor; velocidade, tamanho de contexto e a qualidade no seu número de bits também contam.",
          "**Memória:** um modelo MoE precisa de espaço para todos os pesos. O Qwen4-35B-A3B ativa 3B de 35B parâmetros por token, mas seus arquivos de 4 bits têm de 32 a 37 GB.",
          "**Compressão:** a Unsloth indica de 12 a 16 GB de RAM e VRAM somadas para as versões de 2 bits, com a tabela de consulta de 11.5 GB no SSD. A qualidade nesse tamanho depende da versão.",
          "**Evidências:** os únicos relatos de velocidade de primeira mão que lemos são de dois PCs com placa de 8 GB: cerca de 22 e 27 tokens por segundo com os especialistas na RAM. A PromptQuorum não testou nada nesta página.",
          "**Comece pequeno:** o Qwen3.5-9B (5.68 GB em Q4_K_M) ou o Gemma 4 12B (6.98 GB em QAT) deixa espaço para contexto na maioria dos sistemas de 16 GB."
        ]
      },
      shortAnswer: {
        id: "short-answer",
        title: "O maior modelo que cabe não é automaticamente o melhor",
        content: [
          "**Escolha o que roda com folga, não o que mal carrega.** Um modelo que carrega no limite pode não deixar espaço para o contexto, empurrar o sistema operacional para a troca em disco ou reler os pesos do disco a cada resposta.",
          "Siga esta ordem: primeiro um modelo pequeno e denso que caiba inteiro na sua memória mais rápida (VRAM em uma placa de vídeo, memória unificada em um Mac, RAM em um PC sem placa). Meça a velocidade com seus próprios prompts. Só depois teste um MoE maior, mantendo o pequeno como reserva.",
          "Esta página é um guia de decisão. Para uma lista de modelos MoE para programação com seus níveis de memória, veja [melhores modelos MoE para programar localmente](/pt/prompt-bites/best-moe-models-local-coding)."
        ]
      },
      glance: {
        id: "glance",
        title: "Escolha rápida por memória",
        content: [
          "**Encontre seu computador, comece com o modelo da coluna do meio e trate a última coluna como um experimento.** Tamanhos, limites e fontes estão na tabela detalhada abaixo."
        ],
        columns: ["Seu computador", "Comece com", "Teste depois"],
        rows: [
          { "Seu computador": "8 GB de RAM no total, sem GPU", "Comece com": "Qwen3.5-4B", "Teste depois": "Gemma 4 E4B" },
          { "Seu computador": "16 GB de RAM, gráficos integrados", "Comece com": "Qwen3.5-9B", "Teste depois": "Gemma 4 12B" },
          { "Seu computador": "16 GB de memória unificada (Mac)", "Comece com": "Gemma 4 12B", "Teste depois": "Qwen3.5-9B em Q8_0" },
          { "Seu computador": "8 GB de VRAM + 32 GB de RAM", "Comece com": "Qwen3.5-9B", "Teste depois": "Qwen4-35B-A3B (experimento MoE)" },
          { "Seu computador": "16 GB de VRAM", "Comece com": "Gemma 4 12B", "Teste depois": "Gemma 4 26B A4B" },
          { "Seu computador": "24 GB de VRAM", "Comece com": "Qwen3.8-27B", "Teste depois": "Qwen4-35B-A3B" }
        ],
        note: "As mesmas escolhas da tabela detalhada abaixo. É a nossa avaliação, baseada nos tamanhos oficiais dos arquivos; os relatos da comunidade estão identificados na tabela de relatos."
      },
      hardware: {
        id: "hardware",
        title: "Modelos iniciais por computador",
        content: [
          "**Uma linha por tipo de computador, com um início seguro e um passo seguinte.** VRAM é a memória da placa de vídeo, RAM do sistema é a memória principal do PC e memória unificada é um único conjunto compartilhado por CPU e GPU em um Mac. Esses números nunca são intercambiáveis: um Mac de 16 GB não é uma placa de vídeo de 16 GB."
        ],
        columns: ["Seu computador", "Início seguro", "Passo seguinte", "Limite principal", "Base"],
        rows: [
          { "Seu computador": "8 GB de RAM no total, sem GPU", "Início seguro": "Qwen3.5-4B Q4_K_M, 2.74 GB", "Passo seguinte": "Gemma 4 E4B QAT Q4_0, 5.15 GB", "Limite principal": "Velocidade de CPU; contexto curto", Base: "Avaliação; tamanhos oficiais" },
          { "Seu computador": "16 GB de RAM, gráficos integrados", "Início seguro": "Qwen3.5-9B Q4_K_M, 5.68 GB", "Passo seguinte": "Gemma 4 12B QAT Q4_0, 6.98 GB", "Limite principal": "RAM dividida com o sistema", Base: "Avaliação; tamanhos oficiais" },
          { "Seu computador": "8 GB de VRAM + 32 GB de RAM", "Início seguro": "Qwen3.5-9B Q4_K_M, 5.68 GB", "Passo seguinte": "Qwen4-35B-A3B UD-Q4_K_XL, especialistas na RAM", "Limite principal": "Lê do SSD; uso de RAM cresce", Base: "Passo seguinte: relato de usuário" },
          { "Seu computador": "16 GB de VRAM", "Início seguro": "Gemma 4 12B QAT Q4_0, 6.98 GB", "Passo seguinte": "Gemma 4 26B A4B QAT Q4_0, 14.44 GB", "Limite principal": "O 26B A4B deixa pouco para contexto", Base: "Avaliação; tamanhos oficiais" },
          { "Seu computador": "24 GB de VRAM", "Início seguro": "Qwen3.8-27B UD-Q4_K_M, 16.56 GB", "Passo seguinte": "Qwen4-35B-A3B UD-IQ4_XS, tabela no SSD", "Limite principal": "Passo seguinte: 32 GB de download, 20.5 GB residentes", Base: "Passo seguinte: recomendação do fabricante" },
          { "Seu computador": "16 GB de memória unificada Apple", "Início seguro": "Gemma 4 12B QAT Q4_0, 6.98 GB", "Passo seguinte": "Qwen3.5-9B Q8_0, 9.53 GB", "Limite principal": "O macOS usa os mesmos 16 GB", Base: "Avaliação; tamanhos oficiais" }
        ],
        note: "Os tamanhos vêm das listas de arquivos do Hugging Face lidas em 29 de dezembro de 2026. A memória residente também precisa cobrir o cache de contexto e a sobrecarga do motor: deixe folga. A PromptQuorum não testou nenhuma dessas configurações.",
        itemHeadings: true
      },
      scenario: {
        id: "mac-scenario",
        title: "Exemplo: por que um Mac de 16 GB começa com um modelo de 12B",
        content: [
          "**Na nossa avaliação, um Mac de 16 GB usado como assistente local se dá melhor com um modelo de 12B do que com um grande modelo MoE.** É um julgamento editorial a partir dos tamanhos de arquivo, não um teste de velocidade; não encontramos nenhuma comparação independente dos dois em um Mac de 16 GB.",
          "Os tamanhos explicam. O Gemma 4 12B QAT tem 6,98 GB, o que deixa cerca de 9 GB dos 16 GB compartilhados para o macOS, seus aplicativos e o cache de contexto. Os arquivos de 4 bits do Qwen4-35B-A3B têm de 32 a 37 GB, e até as versões de 2 bits que a Unsloth lista precisam de 12 a 16 GB de memória combinada, com a tabela de consulta no SSD; elas ocupariam quase toda a máquina.",
          "Tente nesta ordem: rode o modelo de 12B com seus próprios prompts e anote a velocidade e a qualidade das respostas. Só passe para uma versão MoE muito comprimida se o de 12B não bastar, e mantenha-o como alternativa.",
          "**Próximos passos:** veja o que cabe em [Quanta VRAM um LLM local precisa](/pt/local-llms/how-much-vram-local-llm), compare computadores no [Guia de hardware para LLMs locais](/pt/local-llms/local-llm-hardware-guide) ou leia [LLMs locais mais rápidos para PCs modestos](/pt/local-llms/fastest-local-llms-low-end-pcs)."
        ]
      },
      moe: {
        id: "moe",
        title: "MoE precisa de memória para todos os pesos, não só para os ativos",
        content: [
          "**Os parâmetros ativos definem o trabalho por token; os parâmetros totais definem o armazenamento.** A [ficha do modelo Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B) lista 35B parâmetros com 3B ativados, 256 especialistas dos quais 8 roteados mais 1 compartilhado são usados por token, e uma tabela de embeddings de n-gramas de 20B mais 2B para previsão de vários tokens. A licença é Apache 2.0.",
          "O roteador escolhe especialistas diferentes para cada token, então qualquer um pode ser necessário a qualquer momento. Por isso todos os pesos precisam estar acessíveis: em VRAM, em RAM ou mapeados em memória a partir do disco. Cada degrau para baixo custa velocidade.",
          "A tabela de n-gramas se comporta de outro modo. A [Unsloth](https://unsloth.ai/docs/models/qwen4) diz que o Qwen4 a mantém no SSD e que sua ferramenta a move para lá automaticamente, reduzindo o uso de RAM e VRAM em mais de 30%. Por isso um download de cerca de 36 GB pode precisar de só cerca de 22 GB residentes: a [tabela Q4_K_M da ggml-org](https://huggingface.co/ggml-org/Qwen4-35B-A3B-GGUF), citada por [um usuário](https://note.com/nobukofu_dev/n/n7df7b15b57ce?hl=en), lista um arquivo de 36.0 GB com 21.9 GB residentes.",
          "A memória também pode parecer livre no início. O mesmo usuário mediu a RAM livre caindo de 26.4 GB após o carregamento para 8.4 GB após duas gerações longas, porque os especialistas são lidos do arquivo sob demanda."
        ],
        note: "Rótulo: os números do modelo são especificação oficial; os números de memória residente são um relato de usuário. Os 22 GB são RAM e VRAM somadas, não só memória gráfica."
      },
      quantization: {
        id: "quantization",
        title: "Quantização: a versão específica importa mais que o número de bits",
        content: [
          "**Duas versões com o mesmo rótulo de bits podem diferir em tamanho e qualidade.** O arquivo IQ2_M da Bartowski tem 25.52 GB e o UD-IQ2_M da Unsloth 26.6 GB, e no teste da própria Unsloth o UD-IQ3_XXS pontuou mais que o UD-Q3_K_XL, maior. As versões mantêm camadas sensíveis em maior precisão: avalie a versão, não o número.",
          "A Unsloth testou suas versões do Qwen4 com 300 perguntas e quatro amostras cada (GSM8K, MATH-500, CRUXEval-O, MMLU-Pro) e informa 95.3% para o original em BF16. Diferenças de cerca de um ponto entre versões vizinhas ficam dentro da margem de um teste assim: trate-as como empate."
        ],
        columns: ["Versão (Unsloth)", "Download", "Residente*", "Precisão**", "Acerto top-1"],
        rows: [
          { "Versão (Unsloth)": "UD-IQ1_S (1 bit)", Download: "21.3 GB", "Residente*": "9.8 GB", "Precisão**": "89.6%", "Acerto top-1": "80.1%" },
          { "Versão (Unsloth)": "UD-IQ2_XS (2 bits)", Download: "24.5 GB", "Residente*": "13.0 GB", "Precisão**": "93.8%", "Acerto top-1": "85.4%" },
          { "Versão (Unsloth)": "UD-IQ2_S (2 bits)", Download: "25.5 GB", "Residente*": "14.0 GB", "Precisão**": "94.7%", "Acerto top-1": "86.8%" },
          { "Versão (Unsloth)": "UD-IQ3_XXS (3 bits)", Download: "28.7 GB", "Residente*": "17.2 GB", "Precisão**": "94.8%", "Acerto top-1": "90.0%" },
          { "Versão (Unsloth)": "UD-Q3_K_XL (3 bits)", Download: "30.9 GB", "Residente*": "19.4 GB", "Precisão**": "94.0%", "Acerto top-1": "91.4%" },
          { "Versão (Unsloth)": "UD-IQ4_XS (4 bits)", Download: "32.0 GB", "Residente*": "20.5 GB", "Precisão**": "95.2%", "Acerto top-1": "91.8%" },
          { "Versão (Unsloth)": "UD-Q4_K_XL (4 bits)", Download: "36.2 GB", "Residente*": "24.7 GB", "Precisão**": "95.0%", "Acerto top-1": "93.2%" }
        ],
        note: "*Pesos com a tabela de consulta no disco. **Precisão informada pelo fabricante em seu próprio teste de 300 perguntas; o BF16 marcou 95.3%. O acerto top-1 mostra com que frequência a versão escolhe o mesmo próximo token que o BF16. Rótulo: relato do quantizador, não independente. Existe pesquisa sobre 2 bits misto, por exemplo [arXiv 2612.20436](https://arxiv.org/abs/2612.20436), que relata perda média de precisão abaixo de 3 pontos em três modelos MoE com um alocador de precisão especial; esse método não equivale a baixar um arquivo GGUF.",
        itemHeadings: true
      },
      speed: {
        id: "speed",
        title: "O offloading move o gargalo do cálculo para a memória",
        content: [
          "**Cinco medidas descrevem a velocidade, e o offloading afeta cada uma de modo diferente.** O tempo de carregamento é a leitura do arquivo no disco. O tempo até o primeiro token é em grande parte o processamento do prompt, ou seja, a rapidez com que sua entrada é lida. A velocidade de geração é a rapidez com que novos tokens aparecem e é limitada principalmente pela largura de banda da memória: cada token lê os pesos ativos, então memória mais lenta dá palavras mais lentas. A divisão CPU/GPU decide quais pesos ficam em qual memória.",
          "Menos parâmetros ativos não garantem mais velocidade em um computador modesto. Um [sistema de pesquisa para servir MoE em uma única GPU](https://arxiv.org/abs/2511.15015) observa que o offloading paga custos de carga de especialistas no caminho crítico quando muitos especialistas são usados, e os relatos abaixo mostram o efeito:"
        ],
        items: [
          "**Carregamento:** em uma GPU de 8 GB com 32 GB de RAM, o [relato de Hamutetsu](https://hamutetublog.com/en/qwen4-35b-a3b-8gb-vram-llama-cpp/) diz que o servidor ficou pronto em cerca de 20 segundos, mas a primeira resposta levou minutos porque os pesos ainda eram lidos do SSD (relato de usuário).",
          "**Processamento do prompt:** o [usuário do note.com](https://note.com/nobukofu_dev/n/n7df7b15b57ce?hl=en) mediu cerca de 540 tokens por segundo com os especialistas na RAM, então um prompt de 20.000 tokens leva cerca de 37 segundos (nossa conta com esse número).",
          "**Contexto:** o Qwen4 usa atenção esparsa em apenas 10 de suas 40 camadas, então seu cache é pequeno; o mesmo usuário calculou cerca de 1.4 GB com 128K tokens. Um ajuste de 128K parecia caber na VRAM, mas a memória da GPU havia transbordado para a memória compartilhada e o carregamento ficou cerca de 40% mais lento; ele ficou em 96K."
        ],
        columns: ["--n-cpu-moe", "VRAM total", "Geração"],
        rows: [
          { "--n-cpu-moe": "40 (todos os especialistas na CPU)", "VRAM total": "4.5 GB", "Geração": "cerca de 20 tok/s" },
          { "--n-cpu-moe": "36", "VRAM total": "6.7 GB", "Geração": "cerca de 22 tok/s" },
          { "--n-cpu-moe": "35", "VRAM total": "7.2 GB", "Geração": "cerca de 21 tok/s" },
          { "--n-cpu-moe": "34", "VRAM total": "7.6 a 7.9 GB", "Geração": "5 a 23 tok/s" }
        ],
        note: "Relato de usuário, RTX 2080 SUPER 8 GB, 32 GB de RAM, llama.cpp b13145, UD-Q4_K_XL, Hamutetsu, lido em 29 de dezembro de 2026. Mover todos os especialistas para o lado da GPU rendeu cerca de 10%; com 34, um navegador usando um pouco de VRAM empurrou o modelo para a memória compartilhada e a velocidade caiu para cerca de 5 tok/s.",
        itemHeadings: true
      },
      compare: {
        id: "compare",
        title: "Grande e espremido ou pequeno e afiado depende da tarefa",
        content: [
          "**Não há vencedor universal, e não encontramos nenhum teste independente comparando um MoE de 35B espremido com um modelo de 9B a 12B no mesmo hardware.** A tabela dá uma tendência inicial e o quanto a evidência é sólida."
        ],
        columns: ["Tarefa", "Tendência", "Motivo", "Evidência"],
        rows: [
          { Tarefa: "Chat", Tendência: "Pequeno e afiado", Motivo: "Respostas rápidas importam; 9B a 12B costuma bastar", Evidência: "Avaliação" },
          { Tarefa: "Escrita", Tendência: "Pequeno primeiro; grande se o estilo faltar", Motivo: "Textos longos premiam velocidade constante", Evidência: "Avaliação" },
          { Tarefa: "Programação", Tendência: "Grande, se os prompts carregarem rápido", Motivo: "Notas do fabricante favorecem o MoE de 35B", Evidência: "Só alegação do fabricante" },
          { Tarefa: "Agentes", Tendência: "Grande só com bom processamento de prompt", Motivo: "Contextos longos, muitas rodadas de ferramentas", Evidência: "Avaliação; escassa" }
        ],
        note: "A Unsloth informa 61.8 no DeepSWE v1.1 e 21.2 no Terminal-Bench 4.1 para o Qwen4-35B-A3B; não encontramos um número comparável para um modelo pequeno nesses testes. A ficha do Qwen4 também avisa que menor esforço de raciocínio pode aumentar o tempo total em tarefas de agentes com vários turnos.",
        itemHeadings: true
      },
      reports: {
        id: "reports",
        title: "Configurações relatadas e suas fontes",
        content: [
          "**Cada linha é um relato com versão, tamanho e condições.** A PromptQuorum não repetiu nenhuma dessas execuções. As velocidades são resultados de uma única máquina e diferirão no seu hardware."
        ],
        columns: ["Configuração", "Versão e tamanho", "Motor e offload", "Velocidade relatada", "Fonte, data, rótulo"],
        rows: [
          {
            "Configuração": "8 GB de VRAM, 32 GB de RAM, RTX 2080 SUPER",
            "Versão e tamanho": "Qwen4-35B-A3B UD-Q4_K_XL, 33.75 GB segundo o relato (hoje listados 36.6 GB)",
            "Motor e offload": "llama.cpp b13145; 36 camadas de especialistas na CPU, contexto de 16K; cerca de 20 GB de RAM em uso",
            "Velocidade relatada": "cerca de 22 tok/s, 6.7 GB de VRAM",
            "Fonte, data, rótulo": "[Hamutetsu](https://hamutetublog.com/en/qwen4-35b-a3b-8gb-vram-llama-cpp/), dez. 2026; relato de usuário"
          },
          {
            "Configuração": "8 GB de VRAM (RTX 5060), 48 GB de RAM",
            "Versão e tamanho": "Qwen4-35B-A3B Q4_K_M, arquivo de 36.0 GB, 21.9 GB residentes",
            "Motor e offload": "llama.cpp b12974; todos os especialistas na RAM; contexto de 96K",
            "Velocidade relatada": "cerca de 27 tok/s, prompt a cerca de 540 tok/s",
            "Fonte, data, rótulo": "[note.com](https://note.com/nobukofu_dev/n/n7df7b15b57ce?hl=en), 6 dez. 2026; relato de usuário"
          },
          {
            "Configuração": "GPUs de 16 GB e de 24 GB",
            "Versão e tamanho": "Qwen4-35B-A3B UD-IQ2_S (25.5 GB) e UD-IQ4_XS (32.0 GB)",
            "Motor e offload": "Unsloth Desktop ou llama.cpp; tabela no SSD; cache de especialistas opcional",
            "Velocidade relatada": "Decodificação 127 contra 70 tok/s (16 GB), 131 a 138 contra 69 a 72 (24 GB)",
            "Fonte, data, rótulo": "[Unsloth](https://unsloth.ai/docs/models/qwen4), 28 dez. 2026; relato do fabricante, modelo de GPU não informado"
          },
          {
            "Configuração": "Mac M5 Max, 128 GB",
            "Versão e tamanho": "Qwen4-35B-A3B MLX 4 bits, 34.0 GB, pico de 35.0 GB",
            "Motor e offload": "mlx-lm; sem offload; só texto",
            "Velocidade relatada": "75 tok/s de decodificação com prompt de 512 tokens",
            "Fonte, data, rótulo": "[Unsloth](https://unsloth.ai/docs/models/qwen4), 28 dez. 2026; relato do fabricante. Não cabe em um Mac de 16 GB"
          },
          {
            "Configuração": "GPUs de 8 GB e 16 GB, modelos pequenos",
            "Versão e tamanho": "Qwen3.5-9B Q4_K_M 5.68 GB; Gemma 4 12B QAT 6.98 GB; Gemma 4 26B A4B QAT 14.44 GB",
            "Motor e offload": "GGUF compatível com llama.cpp; sem offload nos dois primeiros",
            "Velocidade relatada": "Nenhuma encontrada",
            "Fonte, data, rótulo": "Tamanhos de arquivo do [Hugging Face](https://huggingface.co/google/gemma-4-12B-it-qat-q4_0-gguf), 29 dez. 2026; oficial. Seleção conforme [dev.to](https://dev.to/llms_query/best-local-llm-for-16gb-vram-and-8gb-2026-picks-that-actually-fit-pk), 17 dez. 2026; relato de usuário"
          }
        ],
        note: "Estimativas de cache para modelos pequenos do autor do dev.to, com 32K tokens e cache de 16 bits: cerca de 0.8 GB para o gpt-oss-20b, 0.9 GB para o Gemma 4 12B e 26B A4B, 1.1 GB para o Qwen3.5-9B. São estimativas, não medições.",
        itemHeadings: true
      },
      setup: {
        id: "setup",
        title: "Três passos para uma configuração que cabe",
        content: ["**Meça, comece pequeno e depois suba.** Os passos são avaliação editorial e usam opções documentadas nas fontes acima."],
        numberedItems: [
          { title: "Anote seus três números de memória", whyItMatters: "VRAM, RAM do sistema e memória unificada são conjuntos diferentes. Subtraia o que o sistema operacional e outros apps usam e compare o restante com o tamanho do arquivo mais o cache de contexto." },
          { title: "Rode primeiro um modelo pequeno e anote a velocidade", whyItMatters: "Um modelo de 5 a 7 GB como o Qwen3.5-9B Q4_K_M dá uma referência de velocidade e qualidade com seus próprios prompts e continua sendo sua reserva." },
          { title: "Suba para uma versão MoE e vigie a memória", whyItMatters: "Use um llama.cpp recente: segundo a Unsloth, o Qwen4 tem suporte na ramificação principal a partir do pull request 33626. Deixe folga: a RAM livre pode cair durante o uso, e o transbordo para a memória compartilhada da GPU reduz muito a geração." }
        ],
        codeBlock: "llama-server -m Qwen4-35B-A3B-UD-Q4_K_XL-00001-of-00002.gguf --load-mode mmap --lazy-mode on -ot per_layer_token_embd=CPU -ngl 99 --n-cpu-moe 36 -c 16384 --jinja",
        codeLanguage: "bash",
        note: "Exemplo do relato de Hamutetsu para 8 GB de VRAM e 32 GB de RAM. Um --n-cpu-moe menor move mais especialistas para a GPU; aumente em direção a 40 se a velocidade cair."
      },
      notMoe: {
        id: "not-moe",
        title: "Quando MoE não é a melhor escolha",
        content: ["**Escolha um modelo pequeno e denso se qualquer um destes casos se aplicar.** São avaliações editoriais baseadas nos relatos acima."],
        items: [
          "**Sua RAM e VRAM somadas são menores que o tamanho residente da versão.** Os especialistas passam então a vir do SSD durante o uso e as respostas travam.",
          "**Você tem 8 GB de RAM e nenhuma placa de vídeo.** Até as menores versões do Qwen4 indicam de 10 a 11 GB.",
          "**Você precisa de respostas rápidas a perguntas curtas.** Atrasos de carregamento e de primeira resposta favorecem um modelo que fica inteiro na memória.",
          "**Outros programas disputam a memória.** Um navegador usando um pouco de VRAM causou queda para cerca de 5 tok/s em um relato.",
          "**Seu motor é antigo.** Arquiteturas novas exigem versões atuais; o autor do note.com não conseguiu confirmar o suporte do Ollama na versão dele.",
          "**O espaço em disco é curto.** Os arquivos de 4 bits têm de 32 a 37 GB e as versões de 8 bits chegam a 62 GB."
        ]
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Dá para rodar o Qwen4-35B-A3B com 16 GB?",
            a: "Não em 4 bits, onde os arquivos têm de 32 a 37 GB. A Unsloth indica de 12 a 16 GB de RAM e VRAM somadas para as versões de 2 bits com a tabela no SSD e informa 93.8 a 94.7% de precisão para UD-IQ2_XS e UD-IQ2_S contra 95.3% do BF16 em seu próprio teste. Não testamos: comece com um modelo pequeno."
          },
          {
            q: "MoE economiza memória?",
            a: "Não. Um modelo MoE usa menos parâmetros por token, o que economiza cálculo e largura de banda, mas todos os especialistas ainda precisam ficar guardados em VRAM, RAM ou disco. O Qwen4-35B-A3B ativa 3B parâmetros, mas contém 35B, mais uma tabela de consulta de 20B."
          },
          {
            q: "Qual quantização devo escolher?",
            a: "Escolha a maior versão que deixe folga para o contexto e prefira 4 bits quando couber. A qualidade muda conforme a versão, não só conforme os bits: no teste da Unsloth, o UD-IQ3_XXS (94.8%) superou o maior UD-Q3_K_XL (94.0%). Trate diferenças de cerca de um ponto como empate."
          },
          {
            q: "Vale usar um modelo MoE sem placa de vídeo?",
            a: "Em geral não com 8 GB de RAM. Um relato rodou o Qwen4-35B-A3B com todos os especialistas em 32 GB de RAM a cerca de 20 tokens por segundo, mas ainda usava uma placa de 8 GB para as demais camadas; não encontramos relato só com CPU. Sem RAM suficiente, um modelo pequeno e denso é a escolha mais segura."
          },
          {
            q: "Qual a diferença entre VRAM, RAM do sistema e memória unificada?",
            a: "A VRAM fica na placa de vídeo, a RAM do sistema é a memória principal do PC e a memória unificada é um único conjunto compartilhado no Apple silicon. Não some nem troque uma pela outra: um Mac de 16 GB também precisa abrigar o macOS, e uma placa de 16 GB guarda só o modelo e seu cache."
          },
          {
            q: "Por que um download de 36 GB precisa de só cerca de 22 GB na memória?",
            a: "Parte do Qwen4 é uma tabela de consulta lida sob demanda que pode ficar no SSD. A tabela Q4_K_M da ggml-org, citada por um usuário, lista um arquivo de 36.0 GB com 21.9 GB residentes. O valor cobre RAM e VRAM juntas, não só a memória gráfica."
          },
          {
            q: "Quanto contexto posso usar?",
            a: "Depende do cache, que varia conforme a arquitetura. O Qwen4 usa atenção esparsa em apenas 10 de 40 camadas, e um usuário calculou cerca de 1.4 GB com 128K tokens, mas achou 96K o limite prático com 8 GB de VRAM. Teste seu próprio tamanho e observe se há transbordo para a memória compartilhada."
          },
          {
            q: "Devo escolher um modelo grande espremido em 2 bits ou um pequeno em 4 bits?",
            a: "Não encontramos comparação independente. Comece com o modelo pequeno de 4 bits para chat e escrita e teste o grande para programação se os prompts carregarem rápido. Avalie os dois com seus próprios prompts, não por um ranking."
          }
        ]
      },
      method: {
        id: "method",
        title: "Como esta página foi verificada",
        content: [
          "**Cada linha traz um de três rótulos.** Especificação oficial significa uma ficha de modelo ou lista de arquivos do publicador, lida em 29 de dezembro de 2026. Relato de usuário significa a configuração de uma pessoa identificada ou o teste de um quantizador. Avaliação editorial significa o raciocínio da PromptQuorum a partir desses fatos. Uma linha sem fonte é marcada como avaliação.",
          "**A PromptQuorum não testou essas configurações.** Lemos apenas documentação e relatos. Não verificado: uma comparação direta independente de qualidade entre um MoE espremido e um modelo pequeno; qualquer velocidade de primeira mão do Qwen4 com 16 GB, 24 GB ou um Mac de 16 GB; as velocidades dos modelos pequenos; a GPU por trás da tabela de cache da Unsloth. Um blog dá 3.8B parâmetros ativos para o Qwen4 onde a ficha diz 3B; seguimos a ficha."
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "Oficial: [ficha do modelo Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B) (repositório criado em 3 de dezembro de 2026, Apache 2.0, atualizado em 7 de dezembro de 2026 pelo módulo de previsão de vários tokens).",
          "Oficial: fichas de modelo e listas GGUF de [Qwen3.5-9B](https://huggingface.co/Qwen/Qwen3.5-9B), [Qwen3.5-4B](https://huggingface.co/Qwen/Qwen3.5-4B), [Qwen3.8-27B](https://huggingface.co/Qwen/Qwen3.8-27B), [Gemma 4 26B A4B](https://huggingface.co/google/gemma-4-26B-A4B-it) (25.2B no total, 3.8B ativos) e [Gemma 4 12B](https://huggingface.co/google/gemma-4-12B-it), todos Apache 2.0, além do [gpt-oss-20b](https://huggingface.co/openai/gpt-oss-20b).",
          "Fabricante: [guia da Unsloth sobre o Qwen4](https://unsloth.ai/docs/models/qwen4), atualizado em 28 de dezembro de 2026, e [arquivos GGUF da Unsloth](https://huggingface.co/unsloth/Qwen4-35B-A3B-GGUF).",
          "Relatos de usuários: [Hamutetsu's Workshop, Qwen4 com 8 GB de VRAM](https://hamutetublog.com/en/qwen4-35b-a3b-8gb-vram-llama-cpp/); [note.com, nobukofu_dev, 6 de dezembro de 2026](https://note.com/nobukofu_dev/n/n7df7b15b57ce?hl=en); [dev.to, melhor LLM local para 16 GB e 8 GB](https://dev.to/llms_query/best-local-llm-for-16gb-vram-and-8gb-2026-picks-that-actually-fit-pk), 17 de dezembro de 2026.",
          "Pesquisa: [arXiv 2511.15015, Dynamic Expert Quantization](https://arxiv.org/abs/2511.15015) e [arXiv 2612.20436, alocação de precisão em modelos MoE](https://arxiv.org/abs/2612.20436). A [matriz de benchmarks do Qwen4 no GitHub](https://github.com/lifeidle/Qwen4-35B-A3B-Benchmarks) foi lida, mas não usada, pois muitas linhas vêm de forks e de pesos derivados."
        ]
      },
      related: {
        id: "related",
        title: "Leituras relacionadas",
        items: [
          "[Melhores modelos MoE para programar localmente](/pt/prompt-bites/best-moe-models-local-coding) para escolher modelo por tarefa de código.",
          "[Guia de hardware para LLMs locais](/pt/local-llms/local-llm-hardware-guide) para escolher um computador.",
          "[Quanta VRAM um LLM local precisa](/pt/local-llms/how-much-vram-local-llm) para a conta de memória.",
          "[LLMs locais mais rápidos para PCs modestos](/pt/local-llms/fastest-local-llms-low-end-pcs) para configurações só com CPU."
        ]
      }
    }
  },
  ja: {
    originalSource: "none",
    nugget: "none-found",
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-29",
    dateModified: "2026-12-29",
    last_full_refresh: "2026-12-29",
    next_refresh_due: "2027-06-29",
    current_models_mentioned: ["Qwen4-35B-A3B", "Qwen3.6-35B-A3B", "Qwen3.8-27B", "Qwen3.5-9B", "Qwen3.5-4B", "Gemma 4 12B", "Gemma 4 E4B", "Gemma 4 26B A4B", "gpt-oss-20b"],
    current_hardware_mentioned: ["RAM 8 GB", "RAM 16 GB（内蔵グラフィックス）", "VRAM 8 GB + RAM 32 GB", "VRAM 16 GB", "VRAM 24 GB", "Apple ユニファイドメモリ 16 GB"],
    theme: "Hardware & Performance",
    title: "大きく圧縮するか、小さく鋭くか？ 小さなPC向けローカルLLM（2026）",
    seoTitle: "小さなPC向けローカルLLM：MoEか小型モデルか（2026）",
    metaDescription: "8・16・24 GBに合うローカルLLMの選び方。実ファイルサイズ付きの開始モデル表、MoEと小型モデルの比較、オフロード時の速度、各項目の出典を整理しました。",
    twitterDescription: "8・16・24 GB向けの開始モデル、実ファイルサイズと報告された速度。各行に出典とラベルを付けています。",
    intro: "メモリに入る最大のモデルが、そのまま最良とは限りません。このガイドは、今お持ちのPCに合うモデルを、公式のファイルサイズと利用者の報告から選ぶ手助けをし、根拠が足りない点も明記します。PromptQuorumはこれらの構成を検証していません。",
    readTime: "11分で読める",
    educationalLevel: "Intermediate",
    primaryTerm: "MoE vs small models on low memory",
    targetKeywords: ["moe モデル 16gb vram おすすめ", "小型 moe ローカル", "ローカルllm 8gb vram", "ローカルllm 16gb ram", "qwen4 35b a3b 16gb", "moe 密モデル 比較 ローカルllm", "グラボなし moe"],
    leadAnswerBlock: "**まず、最も速いメモリに丸ごと収まる小型モデルから始め、RAMとSSDがあり読み込みの遅さを許容できる場合だけ、大きく量子化したMoE（Mixture of Experts）モデルに進んでください。** 入る中で最大のモデルが最良とは限りません。",
    toc: [
      { label: "重要ポイント", anchor: "#tldr" },
      { label: "結論", anchor: "#short-answer" },
      { label: "メモリ容量別のクイック選択", anchor: "#glance" },
      { label: "PC別の開始モデル", anchor: "#hardware" },
      { label: "例：16 GBのMac", anchor: "#mac-scenario" },
      { label: "MoEは全重みぶんのメモリが必要", anchor: "#moe" },
      { label: "量子化：ビット数よりビルド", anchor: "#quantization" },
      { label: "オフロードと速度", anchor: "#speed" },
      { label: "大きく圧縮か、小さく鋭くか", anchor: "#compare" },
      { label: "報告された構成と出典", anchor: "#reports" },
      { label: "3ステップの設定", anchor: "#setup" },
      { label: "MoEが向かない場合", anchor: "#not-moe" },
      { label: "よくある質問", anchor: "#faq" },
      { label: "このページの確認方法", anchor: "#method" },
      { label: "出典", anchor: "#sources" },
      { label: "関連記事", anchor: "#related" }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "小さなPCでは、VRAMまたはRAMに丸ごと収まる9B〜12Bのモデルが安全な出発点で、Qwen4-35B-A3Bのような35B MoEは、合計16 GB以上のメモリとSSDを要する次の段階です。"
          },
          {
            type: "plain-terms",
            text: "MoEモデルは1語ごとに一部のパーツしか使いませんが、全パーツをどこかに保存する必要があるため、節約できるのは速度であって容量ではありません。"
          }
        ],
        items: [
          "**原則：** 入る中で最大のモデルが最良とは限りません。速度、コンテキスト長、そのビット数での品質も判断材料です。",
          "**メモリ：** MoEは全重みぶんの領域が必要です。Qwen4-35B-A3Bは1トークンあたり35Bのうち3Bを使いますが、4ビットのファイルは32〜37 GBあります。",
          "**圧縮：** Unslothは2ビット版をRAMとVRAMの合計12〜16 GBと案内しており、11.5 GBの参照テーブルはSSDに置きます。そのサイズでの品質はビルド次第です。",
          "**根拠：** 一次報告として読めた速度は、8 GB GPUのPC 2台で、エキスパートをRAMに置いて約22・約27トークン/秒でした。このページの内容はPromptQuorumが検証したものではありません。",
          "**小さく始める：** Qwen3.5-9B（Q4_K_Mで5.68 GB）やGemma 4 12B（QATで6.98 GB）なら、多くの16 GB環境でコンテキスト用の余裕が残ります。"
        ]
      },
      shortAnswer: {
        id: "short-answer",
        title: "入る中で最大のモデルが最良とは限りません",
        content: [
          "**読み込めるかどうかではなく、余裕を持って動くかどうかで選んでください。** ぎりぎり読み込めるモデルは、コンテキスト用の余地がなくなったり、OSのスワップを招いたり、回答のたびにディスクから重みを読み直したりします。",
          "順番は次のとおりです。まず、最も速いメモリ（グラフィックスカードならVRAM、Macならユニファイドメモリ、GPUなしのPCならRAM）に丸ごと収まる小型の密モデルを試し、自分のプロンプトで速度を測ります。そのうえで大きなMoEを試し、小型モデルは予備として残します。",
          "このページは判断のためのガイドです。コーディング向けMoEモデルの一覧とメモリ階層は、[ローカルコーディング向けMoEモデルのおすすめ](/ja/prompt-bites/best-moe-models-local-coding)をご覧ください。"
        ]
      },
      glance: {
        id: "glance",
        title: "メモリ容量別のクイック選択",
        content: [
          "**お使いのPCの行を探し、中央の列のモデルから始めてください。右の列は試してみる候補として扱います。** サイズ、制約、出典は下の詳細な表にあります。"
        ],
        columns: ["お使いのPC", "まずはこれ", "次に試す"],
        rows: [
          { "お使いのPC": "RAM合計8 GB、GPUなし", "まずはこれ": "Qwen3.5-4B", "次に試す": "Gemma 4 E4B" },
          { "お使いのPC": "RAM 16 GB、内蔵グラフィックス", "まずはこれ": "Qwen3.5-9B", "次に試す": "Gemma 4 12B" },
          { "お使いのPC": "ユニファイドメモリ16 GB（Mac）", "まずはこれ": "Gemma 4 12B", "次に試す": "Qwen3.5-9B（Q8_0）" },
          { "お使いのPC": "VRAM 8 GB + RAM 32 GB", "まずはこれ": "Qwen3.5-9B", "次に試す": "Qwen4-35B-A3B（MoEの実験）" },
          { "お使いのPC": "VRAM 16 GB", "まずはこれ": "Gemma 4 12B", "次に試す": "Gemma 4 26B A4B" },
          { "お使いのPC": "VRAM 24 GB", "まずはこれ": "Qwen3.8-27B", "次に試す": "Qwen4-35B-A3B" }
        ],
        note: "下の詳細な表と同じ選択です。公式のファイルサイズに基づく当サイトの判断であり、コミュニティの報告は報告の表に明記しています。"
      },
      hardware: {
        id: "hardware",
        title: "PC別の開始モデル",
        content: [
          "**PCの種類ごとに1行で、安全な開始モデルと次の段階を示します。** VRAMはグラフィックスカード上のメモリ、システムRAMはPC本体のメモリ、ユニファイドメモリはMacでCPUとGPUが共有する1つの領域です。これらの数値は互換ではありません。16 GBのMacは16 GBのグラフィックスカードとは別物です。"
        ],
        columns: ["お使いのPC", "安全な開始", "次の段階", "主な制約", "根拠"],
        rows: [
          { "お使いのPC": "RAM合計8 GB、GPUなし", "安全な開始": "Qwen3.5-4B Q4_K_M、2.74 GB", "次の段階": "Gemma 4 E4B QAT Q4_0、5.15 GB", "主な制約": "CPU速度、短いコンテキスト", "根拠": "編集部の判断、サイズは公式" },
          { "お使いのPC": "RAM 16 GB、内蔵グラフィックス", "安全な開始": "Qwen3.5-9B Q4_K_M、5.68 GB", "次の段階": "Gemma 4 12B QAT Q4_0、6.98 GB", "主な制約": "RAMをOSと共有", "根拠": "編集部の判断、サイズは公式" },
          { "お使いのPC": "VRAM 8 GB + RAM 32 GB", "安全な開始": "Qwen3.5-9B Q4_K_M、5.68 GB", "次の段階": "Qwen4-35B-A3B UD-Q4_K_XL、エキスパートはRAM", "主な制約": "SSDを読む、RAM使用量が増える", "根拠": "次の段階は利用者の報告" },
          { "お使いのPC": "VRAM 16 GB", "安全な開始": "Gemma 4 12B QAT Q4_0、6.98 GB", "次の段階": "Gemma 4 26B A4B QAT Q4_0、14.44 GB", "主な制約": "26B A4Bはコンテキストの余地が少ない", "根拠": "編集部の判断、サイズは公式" },
          { "お使いのPC": "VRAM 24 GB", "安全な開始": "Qwen3.8-27B UD-Q4_K_M、16.56 GB", "次の段階": "Qwen4-35B-A3B UD-IQ4_XS、テーブルはSSD", "主な制約": "次の段階はDL 32 GB、常駐20.5 GB", "根拠": "次の段階は提供元の案内" },
          { "お使いのPC": "Appleユニファイドメモリ 16 GB", "安全な開始": "Gemma 4 12B QAT Q4_0、6.98 GB", "次の段階": "Qwen3.5-9B Q8_0、9.53 GB", "主な制約": "macOSも同じ16 GBを使う", "根拠": "編集部の判断、サイズは公式" }
        ],
        note: "サイズは2026年12月29日に確認したHugging Faceのファイル一覧によります。常駐メモリにはコンテキストキャッシュと実行環境のオーバーヘッドも必要なので、余裕を見てください。PromptQuorumはこれらの構成を検証していません。",
        itemHeadings: true
      },
      scenario: {
        id: "mac-scenario",
        title: "例：16 GBのMacが12Bモデルから始める理由",
        content: [
          "**当サイトの見解では、ローカルアシスタントとして使う16 GBのMacには、大型のMoEモデルより12Bモデルのほうが向いています。** これはファイルサイズに基づく編集上の判断であり、速度テストではありません。16 GBのMacで両者を比べた独立した検証は見つかりませんでした。",
          "サイズがその理由です。Gemma 4 12B QATは6.98 GBで、共有された16 GBのうち約9 GBがmacOS、アプリ、コンテキストキャッシュ用に残ります。Qwen4-35B-A3Bの4ビット版は32～37 GBあり、Unslothが挙げる2ビット版でも、ルックアップテーブルをSSDに置いたうえで合計12～16 GBのメモリが必要です。ほぼマシン全体を使うことになります。",
          "次の順で試してください。まず12Bモデルを自分のプロンプトで動かし、速度と回答の質を記録します。12Bで足りない場合に限り、強く圧縮したMoE版に進み、12Bモデルは予備として残しておきます。",
          "**次のステップ：** 収まるかどうかは[ローカルLLMに必要なVRAM](/ja/local-llms/how-much-vram-local-llm)で、PC選びは[ローカルLLMのハードウェアガイド](/ja/local-llms/local-llm-hardware-guide)で、軽量なPC向けは[低スペックPC向けの最速ローカルLLM](/ja/local-llms/fastest-local-llms-low-end-pcs)で確認できます。"
        ]
      },
      moe: {
        id: "moe",
        title: "MoEは有効な重みだけでなく全重みのメモリが必要です",
        content: [
          "**有効パラメータは1トークンあたりの計算量を、総パラメータは保存容量を決めます。** [Qwen4-35B-A3Bのモデルカード](https://huggingface.co/Qwen/Qwen4-35B-A3B)には、35Bパラメータのうち3Bが有効、256のエキスパートのうち1トークンあたりルーティングされた8個と共有1個を使用、さらに20BのN-gram埋め込みテーブルとマルチトークン予測用の2Bがあると記載されています。ライセンスはApache 2.0です。",
          "ルーターはトークンごとに別のエキスパートを選ぶため、どのエキスパートもいつ必要になるか分かりません。そのため全重みにアクセスできる必要があり、置き場所はVRAM、RAM、またはディスクからのメモリマップのいずれかです。下の段に行くほど速度が落ちます。",
          "N-gramテーブルはエキスパートとは性質が違います。[Unsloth](https://unsloth.ai/docs/models/qwen4)は、Qwen4がこれをSSDに置き、同社のツールが自動でSSDへ移してRAMとVRAMの使用量を30%以上減らすと説明しています。ダウンロードが約36 GBでも常駐は約22 GBで済むのはこのためです。[ggml-orgのQ4_K_M表](https://huggingface.co/ggml-org/Qwen4-35B-A3B-GGUF)を[ある利用者](https://note.com/nobukofu_dev/n/n7df7b15b57ce?hl=en)が引用したところ、ファイル36.0 GBに対し常駐21.9 GBとなっていました。",
          "起動直後は空きメモリが多く見えることもあります。同じ利用者は、空きRAMが読み込み後の26.4 GBから、長い生成を2回行った後には8.4 GBまで減ったと測定しています。エキスパートが必要に応じてファイルから読まれるためです。"
        ],
        note: "ラベル：モデルの数値は公式仕様、常駐メモリの数値は利用者の報告です。22 GBはRAMとVRAMの合計で、グラフィックスメモリだけの値ではありません。"
      },
      quantization: {
        id: "quantization",
        title: "量子化：ビット数よりも具体的なビルドが重要です",
        content: [
          "**同じビット表記でも、ビルドによってサイズと品質は変わります。** BartowskiのIQ2_Mは25.52 GB、UnslothのUD-IQ2_Mは26.6 GBで、Unsloth自身のテストでは大きいUD-Q3_K_XLよりUD-IQ3_XXSの方が高得点でした。ビルドは重要な層を高精度で残すため、数字ではなくビルドで判断してください。",
          "Unslothは、Qwen4の各ビルドを300問×各4サンプル（GSM8K、MATH-500、CRUXEval-O、MMLU-Pro）で評価し、BF16の元モデルは95.3%と報告しています。隣り合うビルドの約1ポイントの差は、この規模のテストでは誤差の範囲なので、同等と見てください。"
        ],
        columns: ["ビルド（Unsloth）", "ダウンロード", "常駐*", "精度**", "Top-1一致"],
        rows: [
          { "ビルド（Unsloth）": "UD-IQ1_S（1ビット）", "ダウンロード": "21.3 GB", "常駐*": "9.8 GB", "精度**": "89.6%", "Top-1一致": "80.1%" },
          { "ビルド（Unsloth）": "UD-IQ2_XS（2ビット）", "ダウンロード": "24.5 GB", "常駐*": "13.0 GB", "精度**": "93.8%", "Top-1一致": "85.4%" },
          { "ビルド（Unsloth）": "UD-IQ2_S（2ビット）", "ダウンロード": "25.5 GB", "常駐*": "14.0 GB", "精度**": "94.7%", "Top-1一致": "86.8%" },
          { "ビルド（Unsloth）": "UD-IQ3_XXS（3ビット）", "ダウンロード": "28.7 GB", "常駐*": "17.2 GB", "精度**": "94.8%", "Top-1一致": "90.0%" },
          { "ビルド（Unsloth）": "UD-Q3_K_XL（3ビット）", "ダウンロード": "30.9 GB", "常駐*": "19.4 GB", "精度**": "94.0%", "Top-1一致": "91.4%" },
          { "ビルド（Unsloth）": "UD-IQ4_XS（4ビット）", "ダウンロード": "32.0 GB", "常駐*": "20.5 GB", "精度**": "95.2%", "Top-1一致": "91.8%" },
          { "ビルド（Unsloth）": "UD-Q4_K_XL（4ビット）", "ダウンロード": "36.2 GB", "常駐*": "24.7 GB", "精度**": "95.0%", "Top-1一致": "93.2%" }
        ],
        note: "*参照テーブルをディスクに置いた場合の重み。**提供元が自社の300問テストで報告した精度で、BF16は95.3%です。Top-1一致は、BF16と同じ次トークンを選ぶ頻度です。ラベル：量子化の作成元による報告で、独立した検証ではありません。混合2ビットの研究には[arXiv 2612.20436](https://arxiv.org/abs/2612.20436)があり、特別な精度割り当て手法で3つのMoEモデルの平均精度低下が3ポイント未満と報告していますが、GGUFファイルをダウンロードして使う場合とは別の手法です。",
        itemHeadings: true
      },
      speed: {
        id: "speed",
        title: "オフロードはボトルネックを計算からメモリへ移します",
        content: [
          "**速度を表す指標は5つあり、オフロードの影響は指標ごとに異なります。** 読み込み時間はディスクからファイルを読む時間です。最初のトークンまでの時間は、主にプロンプト処理（入力を読む速さ）で決まります。生成速度は新しいトークンが出る速さで、主にメモリ帯域に制限されます。1トークンごとに有効な重みを読むため、メモリが遅いと出力も遅くなります。CPU/GPUの分割は、どの重みをどのメモリに置くかを決めます。",
          "有効パラメータが少なくても、小さなPCで速度が上がるとは限りません。[単一GPUでMoEを動かす研究システム](https://arxiv.org/abs/2511.15015)は、多くのエキスパートが使われる場面ではオフロードがエキスパートの読み込みコストを処理の経路上で払うことになると述べており、次の報告でも同じ傾向が見られます。"
        ],
        items: [
          "**読み込み：** 8 GB GPUと32 GB RAMの環境では、[Hamutetsuの報告](https://hamutetublog.com/en/qwen4-35b-a3b-8gb-vram-llama-cpp/)によると、サーバーは約20秒で起動しましたが、重みをSSDから読み続けたため最初の回答までに数分かかりました（利用者の報告）。",
          "**プロンプト処理：** [note.comの利用者](https://note.com/nobukofu_dev/n/n7df7b15b57ce?hl=en)は、エキスパートをRAMに置いて約540トークン/秒と測定しています。この値から、20,000トークンのプロンプトは約37秒かかる計算です（編集部の試算）。",
          "**コンテキスト：** Qwen4はスパースアテンションを40層中10層でしか使わないため、キャッシュが小さく、同じ利用者は128Kトークンで約1.4 GBと計算しています。128K設定はVRAMに収まって見えましたが、実際にはGPUメモリが共有メモリにあふれて読み込みが約40%遅くなり、96Kに落ち着きました。"
        ],
        columns: ["--n-cpu-moe", "VRAM合計", "生成速度"],
        rows: [
          { "--n-cpu-moe": "40（全エキスパートをCPU）", "VRAM合計": "4.5 GB", "生成速度": "約20 tok/s" },
          { "--n-cpu-moe": "36", "VRAM合計": "6.7 GB", "生成速度": "約22 tok/s" },
          { "--n-cpu-moe": "35", "VRAM合計": "7.2 GB", "生成速度": "約21 tok/s" },
          { "--n-cpu-moe": "34", "VRAM合計": "7.6〜7.9 GB", "生成速度": "5〜23 tok/s" }
        ],
        note: "利用者の報告：RTX 2080 SUPER 8 GB、RAM 32 GB、llama.cpp b13145、UD-Q4_K_XL、Hamutetsu、2026年12月29日確認。全エキスパートをGPU側に移しても向上は約10%でした。34ではブラウザがわずかにVRAMを使っただけで共有メモリにあふれ、速度は約5 tok/sまで落ちました。",
        itemHeadings: true
      },
      compare: {
        id: "compare",
        title: "大きく圧縮か、小さく鋭くかは用途で変わります",
        content: [
          "**万能の勝者はなく、圧縮した35B MoEと9B〜12Bモデルを同じハードで比べた独立テストも見つかりませんでした。** 表は出発点となる傾向と、根拠の強さを示します。"
        ],
        columns: ["用途", "傾向", "理由", "根拠"],
        rows: [
          { "用途": "チャット", "傾向": "小さく鋭く", "理由": "素早い返答が重要、9B〜12Bで足りることが多い", "根拠": "編集部の判断" },
          { "用途": "文章作成", "傾向": "まず小型、不足なら大型", "理由": "長文は安定した速度が有利", "根拠": "編集部の判断" },
          { "用途": "コーディング", "傾向": "大型、プロンプトが速く読めるなら", "理由": "提供元のスコアは35B MoEが優位", "根拠": "提供元の主張のみ" },
          { "用途": "エージェント", "傾向": "プロンプト処理が速い場合のみ大型", "理由": "長いコンテキストとツール往復が多い", "根拠": "編集部の判断、根拠は薄い" }
        ],
        note: "UnslothはQwen4-35B-A3Bについて、DeepSWE v1.1で61.8、Terminal-Bench 4.1で21.2と報告しています。小型モデルの同条件の数値は見つかりませんでした。また、Qwen4のモデルカードは、推論の労力を下げると、複数ターンのエージェント作業では総所要時間が延びることがあると注意しています。",
        itemHeadings: true
      },
      reports: {
        id: "reports",
        title: "報告された構成と出典",
        content: [
          "**各行は、ビルド・サイズ・条件が分かる1件の報告です。** PromptQuorumはどの実行も再現していません。速度は1台の環境での結果で、お使いのハードでは異なります。"
        ],
        columns: ["構成", "ビルドとサイズ", "実行環境とオフロード", "報告された速度", "出典・日付・種別"],
        rows: [
          {
            "構成": "VRAM 8 GB、RAM 32 GB、RTX 2080 SUPER",
            "ビルドとサイズ": "Qwen4-35B-A3B UD-Q4_K_XL、報告では33.75 GB（現在の一覧は36.6 GB）",
            "実行環境とオフロード": "llama.cpp b13145、エキスパート36層をCPU、コンテキスト16K、RAM使用約20 GB",
            "報告された速度": "約22 tok/s、VRAM 6.7 GB",
            "出典・日付・種別": "[Hamutetsu](https://hamutetublog.com/en/qwen4-35b-a3b-8gb-vram-llama-cpp/)、2026年12月、利用者の報告"
          },
          {
            "構成": "VRAM 8 GB（RTX 5060）、RAM 48 GB",
            "ビルドとサイズ": "Qwen4-35B-A3B Q4_K_M、ファイル36.0 GB、常駐21.9 GB",
            "実行環境とオフロード": "llama.cpp b12974、全エキスパートをRAM、コンテキスト96K",
            "報告された速度": "約27 tok/s、プロンプト約540 tok/s",
            "出典・日付・種別": "[note.com](https://note.com/nobukofu_dev/n/n7df7b15b57ce?hl=en)、2026年12月6日、利用者の報告"
          },
          {
            "構成": "VRAM 16 GBと24 GBのGPU",
            "ビルドとサイズ": "Qwen4-35B-A3B UD-IQ2_S（25.5 GB）とUD-IQ4_XS（32.0 GB）",
            "実行環境とオフロード": "Unsloth Desktopまたはllama.cpp、テーブルはSSD、エキスパートキャッシュは任意",
            "報告された速度": "デコード127対70 tok/s（16 GB）、131〜138対69〜72（24 GB）",
            "出典・日付・種別": "[Unsloth](https://unsloth.ai/docs/models/qwen4)、2026年12月28日、提供元の報告（GPUモデルは未記載）"
          },
          {
            "構成": "Mac M5 Max、128 GB",
            "ビルドとサイズ": "Qwen4-35B-A3B MLX 4ビット、34.0 GB、ピーク35.0 GB",
            "実行環境とオフロード": "mlx-lm、オフロードなし、テキストのみ",
            "報告された速度": "512トークンのプロンプトでデコード75 tok/s",
            "出典・日付・種別": "[Unsloth](https://unsloth.ai/docs/models/qwen4)、2026年12月28日、提供元の報告。16 GBのMacには収まりません"
          },
          {
            "構成": "VRAM 8 GBと16 GBのGPU、小型モデル",
            "ビルドとサイズ": "Qwen3.5-9B Q4_K_M 5.68 GB、Gemma 4 12B QAT 6.98 GB、Gemma 4 26B A4B QAT 14.44 GB",
            "実行環境とオフロード": "llama.cpp対応のGGUF、最初の2つはオフロード不要",
            "報告された速度": "見つかりませんでした",
            "出典・日付・種別": "ファイルサイズは[Hugging Face](https://huggingface.co/google/gemma-4-12B-it-qat-q4_0-gguf)、2026年12月29日、公式。選定は[dev.to](https://dev.to/llms_query/best-local-llm-for-16gb-vram-and-8gb-2026-picks-that-actually-fit-pk)、2026年12月17日、利用者の報告"
          }
        ],
        note: "小型モデルのキャッシュ推定はdev.toの筆者によるもので、32Kトークン・16ビットキャッシュで、gpt-oss-20bが約0.8 GB、Gemma 4 12Bと26B A4Bが約0.9 GB、Qwen3.5-9Bが約1.1 GBです。推定であり実測ではありません。日本語の利用者向けの補足：上の2件の利用者報告はどちらも日本語のブログ記事で、Hamutetsuは日本語のプロンプトで試しています。",
        itemHeadings: true
      },
      setup: {
        id: "setup",
        title: "収まる構成にするための3ステップ",
        content: ["**測って、小さく始めて、段階的に上げます。** この手順は編集部の判断で、上記の出典に記載されたオプションを使っています。"],
        numberedItems: [
          { title: "3種類のメモリ容量を書き出す", whyItMatters: "VRAM、システムRAM、ユニファイドメモリは別の領域です。OSや他のアプリの使用分を引き、残りをファイルサイズとコンテキストキャッシュの合計と比べます。" },
          { title: "まず小型モデルを動かして速度を記録する", whyItMatters: "Qwen3.5-9B Q4_K_Mのような5〜7 GBのモデルは、自分のプロンプトでの速度と品質の基準になり、予備としても使えます。" },
          { title: "MoEビルドに上げてメモリを監視する", whyItMatters: "最新のllama.cppを使ってください。UnslothによればQwen4対応はプルリクエスト33626以降のメインラインにあります。余裕を残してください。使用中に空きRAMが減ることがあり、GPUの共有メモリにあふれると生成が大きく遅くなります。" }
        ],
        codeBlock: "llama-server -m Qwen4-35B-A3B-UD-Q4_K_XL-00001-of-00002.gguf --load-mode mmap --lazy-mode on -ot per_layer_token_embd=CPU -ngl 99 --n-cpu-moe 36 -c 16384 --jinja",
        codeLanguage: "bash",
        note: "VRAM 8 GB・RAM 32 GB向けの、Hamutetsuの報告にある例です。--n-cpu-moeを小さくするとより多くのエキスパートがGPUに載ります。速度が落ちたら40に近づけてください。"
      },
      notMoe: {
        id: "not-moe",
        title: "MoEが向かない場合",
        content: ["**次のどれかに当てはまるなら、小型の密モデルを選んでください。** 上の報告をもとにした編集部の判断です。"],
        items: [
          "**RAMとVRAMの合計が、ビルドの常駐サイズを下回る。** 使用中にエキスパートがSSDから読まれ、応答が止まりがちになります。",
          "**RAMが8 GBでグラフィックスカードがない。** Qwen4の最小級ビルドでも10〜11 GBが案内されています。",
          "**短い質問に素早く答えてほしい。** 読み込みや最初の回答の遅れは、丸ごとメモリに載るモデルが有利です。",
          "**他のプログラムとメモリを取り合っている。** ある報告では、ブラウザがわずかにVRAMを使っただけで約5 tok/sに落ちました。",
          "**実行環境が古い。** 新しいアーキテクチャには最新ビルドが必要で、note.comの筆者は手元のバージョンでOllama対応を確認できませんでした。",
          "**ディスク容量が足りない。** 4ビットのファイルは32〜37 GB、8ビットは62 GBに達します。"
        ]
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Qwen4-35B-A3Bは16 GBで動きますか？",
            a: "4ビットではファイルが32〜37 GBあるため無理です。Unslothは2ビット版をテーブルSSD配置でRAMとVRAMの合計12〜16 GBと案内し、自社テストでUD-IQ2_XSとUD-IQ2_Sが93.8〜94.7%（BF16は95.3%）と報告しています。当サイトでは未検証なので、まず小型モデルを試してください。"
          },
          {
            q: "MoEでメモリは節約できますか？",
            a: "できません。MoEは1トークンあたりの使用パラメータが少ないため計算量と帯域は節約できますが、全エキスパートをVRAM、RAM、ディスクのどこかに保存する必要があります。Qwen4-35B-A3Bは3Bを使いますが、35Bに加えて20Bの参照テーブルを持ちます。"
          },
          {
            q: "どの量子化を選べばよいですか？",
            a: "コンテキストの余裕が残る最大のビルドを選び、収まるなら4ビットを優先します。品質はビット数だけでなくビルドで変わり、Unslothのテストでは大きいUD-Q3_K_XL（94.0%）よりUD-IQ3_XXS（94.8%）が上でした。約1ポイントの差は同等とみなしてください。"
          },
          {
            q: "グラフィックスカードなしでもMoEは使う価値がありますか？",
            a: "RAM 8 GBでは通常は向きません。ある報告では32 GBのRAMに全エキスパートを置いて約20トークン/秒でしたが、それ以外の層には8 GBのグラフィックスカードを使っていました。CPUのみの報告は見つかっていません。RAMが足りないなら、小型の密モデルが安全です。"
          },
          {
            q: "VRAM、システムRAM、ユニファイドメモリの違いは何ですか？",
            a: "VRAMはグラフィックスカード上、システムRAMはPCの主記憶、ユニファイドメモリはApple siliconで共有される1つの領域です。頭の中で足したり置き換えたりしないでください。16 GBのMacにはmacOSも載り、16 GBのカードに載るのはモデルとキャッシュだけです。"
          },
          {
            q: "36 GBのダウンロードなのに、メモリは約22 GBで足りるのはなぜですか？",
            a: "Qwen4の一部は必要なときに読む参照テーブルで、SSDに置けます。ggml-orgのQ4_K_M表を利用者が引用したところ、ファイル36.0 GBに対して常駐21.9 GBでした。この値はRAMとVRAMの合計で、グラフィックスメモリだけではありません。"
          },
          {
            q: "どのくらいのコンテキストを使えますか？",
            a: "アーキテクチャごとに異なるキャッシュ次第です。Qwen4はスパースアテンションが40層中10層のみで、ある利用者は128Kトークンで約1.4 GBと計算しましたが、VRAM 8 GBでの実用上限は96Kでした。ご自身の長さで試し、共有メモリへのあふれを確認してください。"
          },
          {
            q: "圧縮した2ビットの大型と、4ビットの小型ではどちらがよいですか？",
            a: "独立した比較は見つかっていません。チャットと文章作成には4ビットの小型から始め、コーディングはプロンプトが速く読めるなら大型も試してください。どちらもランキングではなく、自分のプロンプトで判断してください。"
          }
        ]
      },
      method: {
        id: "method",
        title: "このページの確認方法",
        content: [
          "**各行は3種類のラベルのどれかを付けています。** 公式仕様は、公開元のモデルカードやファイル一覧で2026年12月29日に確認したものです。利用者の報告は、名前のある個人の環境や、量子化提供元自身のテストです。編集部の判断は、それらの事実からPromptQuorumが導いた見解です。出典のない行は判断として示しています。",
          "**PromptQuorumはこれらの構成を検証していません。** 読んだのはドキュメントと報告のみです。未確認の点：圧縮したMoEと小型モデルの独立した直接比較、16 GB・24 GB・16 GBのMacでのQwen4の一次速度報告、小型モデルの速度、Unslothのキャッシュ表のGPU。あるブログはQwen4の有効パラメータを3.8Bとしていますが、モデルカードは3Bで、当ページはモデルカードに従っています。"
        ]
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "公式：[Qwen4-35B-A3Bモデルカード](https://huggingface.co/Qwen/Qwen4-35B-A3B)（リポジトリ作成2026年12月3日、Apache 2.0、マルチトークン予測モジュールのため2026年12月7日更新）。",
          "公式：[Qwen3.5-9B](https://huggingface.co/Qwen/Qwen3.5-9B)、[Qwen3.5-4B](https://huggingface.co/Qwen/Qwen3.5-4B)、[Qwen3.8-27B](https://huggingface.co/Qwen/Qwen3.8-27B)、[Gemma 4 26B A4B](https://huggingface.co/google/gemma-4-26B-A4B-it)（総計25.2B、有効3.8B）、[Gemma 4 12B](https://huggingface.co/google/gemma-4-12B-it)（いずれもApache 2.0）、[gpt-oss-20b](https://huggingface.co/openai/gpt-oss-20b)のモデルカードとGGUF一覧。",
          "提供元：[UnslothのQwen4ガイド](https://unsloth.ai/docs/models/qwen4)（2026年12月28日更新）と[UnslothのGGUFファイル](https://huggingface.co/unsloth/Qwen4-35B-A3B-GGUF)。",
          "利用者の報告：[Hamutetsu's Workshop、VRAM 8 GBでのQwen4](https://hamutetublog.com/en/qwen4-35b-a3b-8gb-vram-llama-cpp/)、[note.com、nobukofu_dev、2026年12月6日](https://note.com/nobukofu_dev/n/n7df7b15b57ce?hl=en)、[dev.to、16 GBと8 GB向けのローカルLLM](https://dev.to/llms_query/best-local-llm-for-16gb-vram-and-8gb-2026-picks-that-actually-fit-pk)（2026年12月17日）。",
          "研究：[arXiv 2511.15015、Dynamic Expert Quantization](https://arxiv.org/abs/2511.15015)と[arXiv 2612.20436、MoEモデルの精度割り当て](https://arxiv.org/abs/2612.20436)。[GitHubのQwen4ベンチマーク表](https://github.com/lifeidle/Qwen4-35B-A3B-Benchmarks)は読みましたが、多くの行がフォークや派生重みによるため使用していません。"
        ]
      },
      related: {
        id: "related",
        title: "関連記事",
        items: [
          "[ローカルコーディング向けMoEモデルのおすすめ](/ja/prompt-bites/best-moe-models-local-coding)：コーディング用途別のモデル選び。",
          "[ローカルLLMのハードウェアガイド](/ja/local-llms/local-llm-hardware-guide)：PC選びの参考に。",
          "[ローカルLLMに必要なVRAM](/ja/local-llms/how-much-vram-local-llm)：メモリ計算の解説。",
          "[低スペックPC向けの最速ローカルLLM](/ja/local-llms/fastest-local-llms-low-end-pcs)：CPUのみの構成向け。"
        ]
      }
    }
  },
  zh: {
    originalSource: "none",
    nugget: "none-found",
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-29",
    dateModified: "2026-12-29",
    last_full_refresh: "2026-12-29",
    next_refresh_due: "2027-06-29",
    current_models_mentioned: ["Qwen4-35B-A3B", "Qwen3.6-35B-A3B", "Qwen3.8-27B", "Qwen3.5-9B", "Qwen3.5-4B", "Gemma 4 12B", "Gemma 4 E4B", "Gemma 4 26B A4B", "gpt-oss-20b"],
    current_hardware_mentioned: ["8 GB 内存", "16 GB 内存（集成显卡）", "8 GB 显存 + 32 GB 内存", "16 GB 显存", "24 GB 显存", "16 GB Apple 统一内存"],
    theme: "Hardware & Performance",
    title: "大而压缩，还是小而精悍？适合小电脑的本地大模型（2026）",
    seoTitle: "小电脑本地大模型：选 MoE 还是小模型（2026）",
    metaDescription: "8、16、24 GB 本地大模型选择指南：含真实文件大小的起步表、MoE 与小模型取舍、卸载后的速度，以及每条结论的来源。",
    twitterDescription: "8、16、24 GB 电脑的起步模型、真实文件大小与已报告速度，每行都标明来源和类别。",
    intro: "能装进内存的最大模型，并不自动是最好的。本指南根据官方文件大小和用户报告，帮你为现有电脑选模型，并说明哪些地方缺少证据。PromptQuorum 没有测试这些配置。",
    readTime: "阅读约11分钟",
    educationalLevel: "Intermediate",
    primaryTerm: "MoE vs small models on low memory",
    targetKeywords: ["16gb 显存 最佳 moe 模型", "本地小型 moe 模型", "本地大模型 8gb 显存", "本地大模型 16gb 内存", "qwen4 35b a3b 16gb", "moe 与稠密模型 本地", "无显卡 运行 moe"],
    leadAnswerBlock: "**先从能完整放进最快内存的小模型开始；只有在内存充足、有 SSD 并能接受较慢加载时，再换用经过大幅量化的大型混合专家（MoE）模型。** 能装下的最大模型并不自动是最好的。",
    toc: [
      { label: "核心要点", anchor: "#tldr" },
      { label: "简短回答", anchor: "#short-answer" },
      { label: "按内存大小快速选择", anchor: "#glance" },
      { label: "按电脑配置的起步选择", anchor: "#hardware" },
      { label: "示例：16 GB 的 Mac", anchor: "#mac-scenario" },
      { label: "MoE 需要为全部权重留出内存", anchor: "#moe" },
      { label: "量化：看具体版本，而非位数", anchor: "#quantization" },
      { label: "卸载与速度", anchor: "#speed" },
      { label: "大而压缩还是小而精悍", anchor: "#compare" },
      { label: "已报告的配置与来源", anchor: "#reports" },
      { label: "三步设置", anchor: "#setup" },
      { label: "MoE 不适合的情况", anchor: "#not-moe" },
      { label: "常见问题", anchor: "#faq" },
      { label: "本页如何核查", anchor: "#method" },
      { label: "来源", anchor: "#sources" },
      { label: "相关阅读", anchor: "#related" }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "在小电脑上，能完整放进显存或内存的 9B 到 12B 模型是稳妥的起点；像 Qwen4-35B-A3B 这样的 35B MoE 是下一步，需要合计 16 GB 以上内存并配合 SSD。"
          },
          {
            type: "plain-terms",
            text: "MoE 模型生成每个词只用到其中一小部分，但全部部分仍须存放在某处，所以它省的是速度，不是空间。"
          }
        ],
        items: [
          "**原则：** 能装下的最大模型并不自动是最好的；速度、上下文长度和该位数下的质量都要考虑。",
          "**内存：** MoE 模型需要为全部权重留出空间。Qwen4-35B-A3B 每个 token 激活 35B 中的 3B 参数，但其 4 位文件有 32 到 37 GB。",
          "**压缩：** Unsloth 给出的 2 位版本需要内存与显存合计 12 到 16 GB，11.5 GB 的查找表放在 SSD 上。该大小下的质量取决于具体版本。",
          "**证据：** 我们读到的第一手速度报告只有两台 8 GB 显卡的电脑：把专家放在内存中，约 22 和 27 token/秒。本页内容均未经 PromptQuorum 测试。",
          "**从小开始：** Qwen3.5-9B（Q4_K_M 为 5.68 GB）或 Gemma 4 12B（QAT 为 6.98 GB）在多数 16 GB 系统上为上下文留有余地。"
        ]
      },
      shortAnswer: {
        id: "short-answer",
        title: "能装下的最大模型并不自动是最好的",
        content: [
          "**按能舒适运行来选，而不是按能加载来选。** 勉强加载的模型可能没有余地容纳上下文，让操作系统频繁换页，或在每次回答时都从磁盘重新读取权重。",
          "建议按此顺序：先用一个能完整放进最快内存（独立显卡用显存，Mac 用统一内存，无显卡的 PC 用内存）的小型稠密模型，用你自己的提示词测速度；然后再试更大的 MoE，并把小模型留作备选。",
          "本页是决策指南。若想看面向编程的 MoE 模型清单及其内存档位，请见[本地编程最佳 MoE 模型](/zh/prompt-bites/best-moe-models-local-coding)。"
        ]
      },
      glance: {
        id: "glance",
        title: "按内存大小快速选择",
        content: [
          "**找到你的电脑，从中间一列的模型开始，把最后一列当作可选的尝试。** 大小、限制和来源见下方的详细表格。"
        ],
        columns: ["你的电脑", "先用", "再试"],
        rows: [
          { "你的电脑": "内存合计 8 GB，无 GPU", "先用": "Qwen3.5-4B", "再试": "Gemma 4 E4B" },
          { "你的电脑": "16 GB 内存，集成显卡", "先用": "Qwen3.5-9B", "再试": "Gemma 4 12B" },
          { "你的电脑": "16 GB 统一内存（Mac）", "先用": "Gemma 4 12B", "再试": "Qwen3.5-9B（Q8_0）" },
          { "你的电脑": "8 GB 显存 + 32 GB 内存", "先用": "Qwen3.5-9B", "再试": "Qwen4-35B-A3B（MoE 尝试）" },
          { "你的电脑": "16 GB 显存", "先用": "Gemma 4 12B", "再试": "Gemma 4 26B A4B" },
          { "你的电脑": "24 GB 显存", "先用": "Qwen3.8-27B", "再试": "Qwen4-35B-A3B" }
        ],
        note: "与下方详细表格的选择相同。这是我们依据官方文件大小作出的判断；社区报告已在报告表中标明。"
      },
      hardware: {
        id: "hardware",
        title: "按电脑配置的起步选择",
        content: [
          "**每种电脑一行，给出稳妥起点和进一步选择。** 显存是显卡上的内存，系统内存是 PC 的主内存，统一内存是 Mac 上 CPU 与 GPU 共用的一块内存。这些数字不能互换：16 GB 的 Mac 不等于 16 GB 的显卡。"
        ],
        columns: ["你的电脑", "稳妥起点", "进一步选择", "主要限制", "依据"],
        rows: [
          { "你的电脑": "内存合计 8 GB，无 GPU", "稳妥起点": "Qwen3.5-4B Q4_K_M，2.74 GB", "进一步选择": "Gemma 4 E4B QAT Q4_0，5.15 GB", "主要限制": "CPU 速度；上下文短", "依据": "编辑判断；大小为官方" },
          { "你的电脑": "16 GB 内存，集成显卡", "稳妥起点": "Qwen3.5-9B Q4_K_M，5.68 GB", "进一步选择": "Gemma 4 12B QAT Q4_0，6.98 GB", "主要限制": "内存与系统共用", "依据": "编辑判断；大小为官方" },
          { "你的电脑": "8 GB 显存 + 32 GB 内存", "稳妥起点": "Qwen3.5-9B Q4_K_M，5.68 GB", "进一步选择": "Qwen4-35B-A3B UD-Q4_K_XL，专家在内存", "主要限制": "要读 SSD；内存占用增长", "依据": "进一步选择：用户报告" },
          { "你的电脑": "16 GB 显存", "稳妥起点": "Gemma 4 12B QAT Q4_0，6.98 GB", "进一步选择": "Gemma 4 26B A4B QAT Q4_0，14.44 GB", "主要限制": "26B A4B 给上下文留得少", "依据": "编辑判断；大小为官方" },
          { "你的电脑": "24 GB 显存", "稳妥起点": "Qwen3.8-27B UD-Q4_K_M，16.56 GB", "进一步选择": "Qwen4-35B-A3B UD-IQ4_XS，表在 SSD", "主要限制": "进一步选择：下载 32 GB，常驻 20.5 GB", "依据": "进一步选择：厂商建议" },
          { "你的电脑": "16 GB Apple 统一内存", "稳妥起点": "Gemma 4 12B QAT Q4_0，6.98 GB", "进一步选择": "Qwen3.5-9B Q8_0，9.53 GB", "主要限制": "macOS 共用同一个 16 GB", "依据": "编辑判断；大小为官方" }
        ],
        note: "大小来自 2026 年 12 月 29 日查看的 Hugging Face 文件列表。常驻内存还需容纳上下文缓存和运行时开销，请留出余量。PromptQuorum 没有测试其中任何配置。",
        itemHeadings: true
      },
      scenario: {
        id: "mac-scenario",
        title: "示例：为什么 16 GB 的 Mac 先用 12B 模型",
        content: [
          "**我们认为，16 GB 的 Mac 用作本地助手时，12B 模型比大型 MoE 模型更合适。** 这是根据文件大小作出的编辑判断，不是速度测试；我们没有找到在 16 GB Mac 上对比两者的独立测试。",
          "大小可以说明原因。Gemma 4 12B QAT 为 6.98 GB，在共用的 16 GB 中还剩约 9 GB，供 macOS、你的应用和上下文缓存使用。Qwen4-35B-A3B 的 4 位文件有 32 到 37 GB，即使是 Unsloth 列出的 2 位版本，在查找表放在 SSD 上的情况下，也需要合计 12 到 16 GB 的内存，几乎会占满整台机器。",
          "建议按这个顺序尝试：先用自己的提示词运行 12B 模型，记录速度和回答质量。只有 12B 不够用时，才换成压缩很狠的 MoE 版本，并把 12B 留作备用。",
          "**下一步：** 在[本地大模型需要多少显存](/zh/local-llms/how-much-vram-local-llm)中查看能装下什么，在[本地大模型硬件指南](/zh/local-llms/local-llm-hardware-guide)中比较电脑，或阅读[低配 PC 上最快的本地大模型](/zh/local-llms/fastest-local-llms-low-end-pcs)。"
        ]
      },
      moe: {
        id: "moe",
        title: "MoE 需要为全部权重留出内存，而不只是激活的部分",
        content: [
          "**激活参数决定每个 token 的计算量，总参数决定存储量。** [Qwen4-35B-A3B 模型卡](https://huggingface.co/Qwen/Qwen4-35B-A3B)列出：35B 参数、3B 激活，256 个专家（每个 token 使用 8 个路由专家加 1 个共享专家），另有 20B 的 n-gram 嵌入表和 2B 的多 token 预测参数。许可证为 Apache 2.0。",
          "路由器为每个 token 选择不同的专家，因此任何专家随时都可能被用到。所以所有权重都必须可访问：在显存里、内存里，或从磁盘内存映射。每往下一级，速度就要付出代价。",
          "n-gram 表的行为与专家不同。[Unsloth](https://unsloth.ai/docs/models/qwen4) 称 Qwen4 把它放在 SSD 上，其工具会自动把它移到那里，使内存与显存占用减少 30% 以上。这就是约 36 GB 的下载只需约 22 GB 常驻的原因：[ggml-org 的 Q4_K_M 表](https://huggingface.co/ggml-org/Qwen4-35B-A3B-GGUF)经[一位用户](https://note.com/nobukofu_dev/n/n7df7b15b57ce?hl=en)转引，列出文件 36.0 GB、常驻 21.9 GB。",
          "内存起初也可能看起来很空闲。同一位用户测得，空闲内存从加载后的 26.4 GB，在两次长时间生成后降到 8.4 GB，因为专家是按需从文件读入的。"
        ],
        note: "类别：模型数据为官方规格；常驻内存数据为用户报告。22 GB 指内存与显存合计，而不只是显存。"
      },
      quantization: {
        id: "quantization",
        title: "量化：具体版本比位数更重要",
        content: [
          "**位数标签相同的两个版本，大小和质量可能不同。** Bartowski 的 IQ2_M 文件为 25.52 GB，Unsloth 的 UD-IQ2_M 为 26.6 GB；在 Unsloth 自己的测试中，UD-IQ3_XXS 的得分高于更大的 UD-Q3_K_XL。各版本会把敏感层保留为更高精度，所以要评判具体版本，而不是位数。",
          "Unsloth 用 300 道题、每题 4 个样本（GSM8K、MATH-500、CRUXEval-O、MMLU-Pro）测试其 Qwen4 版本，报告 BF16 原版为 95.3%。相邻版本之间约 1 个百分点的差距在这类测试的误差范围内，应视为持平。"
        ],
        columns: ["版本（Unsloth）", "下载", "常驻*", "准确率**", "Top-1 一致"],
        rows: [
          { "版本（Unsloth）": "UD-IQ1_S（1 位）", "下载": "21.3 GB", "常驻*": "9.8 GB", "准确率**": "89.6%", "Top-1 一致": "80.1%" },
          { "版本（Unsloth）": "UD-IQ2_XS（2 位）", "下载": "24.5 GB", "常驻*": "13.0 GB", "准确率**": "93.8%", "Top-1 一致": "85.4%" },
          { "版本（Unsloth）": "UD-IQ2_S（2 位）", "下载": "25.5 GB", "常驻*": "14.0 GB", "准确率**": "94.7%", "Top-1 一致": "86.8%" },
          { "版本（Unsloth）": "UD-IQ3_XXS（3 位）", "下载": "28.7 GB", "常驻*": "17.2 GB", "准确率**": "94.8%", "Top-1 一致": "90.0%" },
          { "版本（Unsloth）": "UD-Q3_K_XL（3 位）", "下载": "30.9 GB", "常驻*": "19.4 GB", "准确率**": "94.0%", "Top-1 一致": "91.4%" },
          { "版本（Unsloth）": "UD-IQ4_XS（4 位）", "下载": "32.0 GB", "常驻*": "20.5 GB", "准确率**": "95.2%", "Top-1 一致": "91.8%" },
          { "版本（Unsloth）": "UD-Q4_K_XL（4 位）", "下载": "36.2 GB", "常驻*": "24.7 GB", "准确率**": "95.0%", "Top-1 一致": "93.2%" }
        ],
        note: "*查找表放在磁盘上时的权重。**厂商在自家 300 题测试中报告的准确率；BF16 为 95.3%。Top-1 一致表示该版本与 BF16 选出相同下一个 token 的频率。类别：量化提供者的自述，非独立验证。关于混合 2 位也有研究，例如 [arXiv 2612.20436](https://arxiv.org/abs/2612.20436)，用特殊的精度分配器在三个 MoE 模型上平均准确率下降不到 3 个百分点，但这种方法不同于直接下载 GGUF 文件。",
        itemHeadings: true
      },
      speed: {
        id: "speed",
        title: "卸载把瓶颈从计算转移到了内存",
        content: [
          "**描述速度的有五个指标，卸载对它们的影响各不相同。** 加载时间是从磁盘读取文件的时间。首个 token 的等待时间主要是提示词处理，即读入你输入的速度。生成速度是新 token 出现的快慢，主要受内存带宽限制：每个 token 都要读取激活的权重，内存越慢，出字越慢。CPU/GPU 拆分决定哪些权重放在哪种内存里。",
          "激活参数更少，并不保证小电脑上更快。一个[面向单 GPU 的 MoE 推理研究系统](https://arxiv.org/abs/2511.15015)指出，当许多专家被用到时，卸载会在关键路径上付出专家加载的代价，下面的报告也显示了这种影响："
        ],
        items: [
          "**加载：** 在 8 GB 显卡加 32 GB 内存的环境中，[Hamutetsu 的报告](https://hamutetublog.com/en/qwen4-35b-a3b-8gb-vram-llama-cpp/)称服务器约 20 秒就绪，但第一次回答花了几分钟，因为权重仍在从 SSD 读取（用户报告）。",
          "**提示词处理：** [note.com 的用户](https://note.com/nobukofu_dev/n/n7df7b15b57ce?hl=en)在专家放内存的情况下测得约 540 token/秒，所以 20,000 token 的提示词约需 37 秒（我们据此数字的估算）。",
          "**上下文：** Qwen4 只在 40 层中的 10 层使用稀疏注意力，缓存很小；同一位用户计算 128K token 约 1.4 GB。128K 的设置看起来能放进显存，但实际上 GPU 内存溢出到了共享内存，加载慢了约 40%，最终他定在 96K。"
        ],
        columns: ["--n-cpu-moe", "显存合计", "生成速度"],
        rows: [
          { "--n-cpu-moe": "40（全部专家在 CPU）", "显存合计": "4.5 GB", "生成速度": "约 20 tok/s" },
          { "--n-cpu-moe": "36", "显存合计": "6.7 GB", "生成速度": "约 22 tok/s" },
          { "--n-cpu-moe": "35", "显存合计": "7.2 GB", "生成速度": "约 21 tok/s" },
          { "--n-cpu-moe": "34", "显存合计": "7.6 到 7.9 GB", "生成速度": "5 到 23 tok/s" }
        ],
        note: "用户报告：RTX 2080 SUPER 8 GB、32 GB 内存、llama.cpp b13145、UD-Q4_K_XL，Hamutetsu，2026 年 12 月 29 日查看。把全部专家移到 GPU 一侧只提升约 10%；设为 34 时，浏览器占用少量显存就使模型溢出到共享内存，速度降到约 5 tok/s。",
        itemHeadings: true
      },
      compare: {
        id: "compare",
        title: "大而压缩还是小而精悍，取决于任务",
        content: [
          "**没有通用的赢家，而且我们没有找到在同一硬件上比较压缩后的 35B MoE 与 9B 到 12B 模型的独立测试。** 下表给出起步倾向以及证据的可靠程度。"
        ],
        columns: ["任务", "倾向", "原因", "证据"],
        rows: [
          { "任务": "聊天", "倾向": "小而精悍", "原因": "响应快更重要，9B 到 12B 通常够用", "证据": "编辑判断" },
          { "任务": "写作", "倾向": "先小模型，风格不足再用大模型", "原因": "长文本更看重稳定速度", "证据": "编辑判断" },
          { "任务": "编程", "倾向": "大模型（提示词加载快时）", "原因": "厂商分数偏向 35B MoE", "证据": "仅厂商说法" },
          { "任务": "智能体", "倾向": "提示词处理很快时才选大模型", "原因": "上下文长，工具轮次多", "证据": "编辑判断；依据薄弱" }
        ],
        note: "Unsloth 报告 Qwen4-35B-A3B 在 DeepSWE v1.1 上为 61.8，在 Terminal-Bench 4.1 上为 21.2；我们没有找到小模型在这些测试上的同口径数字。Qwen4 模型卡还提醒，在多轮智能体任务中，降低推理强度反而可能增加总耗时。",
        itemHeadings: true
      },
      reports: {
        id: "reports",
        title: "已报告的配置及其来源",
        content: [
          "**每一行是一份带有版本、大小和条件的报告。** PromptQuorum 没有重复其中任何一次运行。速度只是单台机器的结果，在你的硬件上会不同。"
        ],
        columns: ["配置", "版本与大小", "运行环境与卸载", "报告的速度", "来源、日期、类别"],
        rows: [
          {
            "配置": "8 GB 显存，32 GB 内存，RTX 2080 SUPER",
            "版本与大小": "Qwen4-35B-A3B UD-Q4_K_XL，报告称 33.75 GB（现列为 36.6 GB）",
            "运行环境与卸载": "llama.cpp b13145；36 层专家在 CPU，16K 上下文；约用 20 GB 内存",
            "报告的速度": "约 22 tok/s，显存 6.7 GB",
            "来源、日期、类别": "[Hamutetsu](https://hamutetublog.com/en/qwen4-35b-a3b-8gb-vram-llama-cpp/)，2026 年 12 月；用户报告"
          },
          {
            "配置": "8 GB 显存（RTX 5060），48 GB 内存",
            "版本与大小": "Qwen4-35B-A3B Q4_K_M，文件 36.0 GB，常驻 21.9 GB",
            "运行环境与卸载": "llama.cpp b12974；全部专家在内存；96K 上下文",
            "报告的速度": "约 27 tok/s，提示词约 540 tok/s",
            "来源、日期、类别": "[note.com](https://note.com/nobukofu_dev/n/n7df7b15b57ce?hl=en)，2026 年 12 月 6 日；用户报告"
          },
          {
            "配置": "16 GB 与 24 GB 显卡",
            "版本与大小": "Qwen4-35B-A3B UD-IQ2_S（25.5 GB）与 UD-IQ4_XS（32.0 GB）",
            "运行环境与卸载": "Unsloth Desktop 或 llama.cpp；表在 SSD；可选专家缓存",
            "报告的速度": "解码 127 对 70 tok/s（16 GB），131 到 138 对 69 到 72（24 GB）",
            "来源、日期、类别": "[Unsloth](https://unsloth.ai/docs/models/qwen4)，2026 年 12 月 28 日；厂商报告，未说明显卡型号"
          },
          {
            "配置": "Mac M5 Max，128 GB",
            "版本与大小": "Qwen4-35B-A3B MLX 4 位，34.0 GB，峰值 35.0 GB",
            "运行环境与卸载": "mlx-lm；无卸载；仅文本",
            "报告的速度": "512 token 提示词下解码 75 tok/s",
            "来源、日期、类别": "[Unsloth](https://unsloth.ai/docs/models/qwen4)，2026 年 12 月 28 日；厂商报告。装不进 16 GB 的 Mac"
          },
          {
            "配置": "8 GB 与 16 GB 显卡，小模型",
            "版本与大小": "Qwen3.5-9B Q4_K_M 5.68 GB；Gemma 4 12B QAT 6.98 GB；Gemma 4 26B A4B QAT 14.44 GB",
            "运行环境与卸载": "兼容 llama.cpp 的 GGUF；前两个无需卸载",
            "报告的速度": "未找到",
            "来源、日期、类别": "文件大小来自 [Hugging Face](https://huggingface.co/google/gemma-4-12B-it-qat-q4_0-gguf)，2026 年 12 月 29 日；官方。选型参考 [dev.to](https://dev.to/llms_query/best-local-llm-for-16gb-vram-and-8gb-2026-picks-that-actually-fit-pk)，2026 年 12 月 17 日；用户报告"
          }
        ],
        note: "小模型的缓存估算来自 dev.to 作者，按 32K token、16 位缓存：gpt-oss-20b 约 0.8 GB，Gemma 4 12B 与 26B A4B 约 0.9 GB，Qwen3.5-9B 约 1.1 GB。这是估算，不是实测。",
        itemHeadings: true
      },
      setup: {
        id: "setup",
        title: "三步得到合适的配置",
        content: ["**先测量，从小开始，再逐步升级。** 这些步骤是编辑判断，使用的选项在上述来源中均有记载。"],
        numberedItems: [
          { title: "写下你的三个内存数字", whyItMatters: "显存、系统内存和统一内存是不同的内存池。先减去操作系统和其他应用的占用，再用剩余量与文件大小加上上下文缓存比较。" },
          { title: "先运行小模型并记录速度", whyItMatters: "像 Qwen3.5-9B Q4_K_M 这样 5 到 7 GB 的模型，能给出你自己提示词下的速度与质量基线，并且仍是你的备选。" },
          { title: "升级到 MoE 版本并留意内存", whyItMatters: "请使用较新的 llama.cpp，据 Unsloth，Qwen4 的支持自拉取请求 33626 起进入主线。要留出余量：使用中空闲内存可能下降，而溢出到 GPU 共享内存会让生成明显变慢。" }
        ],
        codeBlock: "llama-server -m Qwen4-35B-A3B-UD-Q4_K_XL-00001-of-00002.gguf --load-mode mmap --lazy-mode on -ot per_layer_token_embd=CPU -ngl 99 --n-cpu-moe 36 -c 16384 --jinja",
        codeLanguage: "bash",
        note: "示例来自 Hamutetsu 针对 8 GB 显存和 32 GB 内存的报告。调低 --n-cpu-moe 会把更多专家放到 GPU；速度下降时请调向 40。"
      },
      notMoe: {
        id: "not-moe",
        title: "MoE 不适合的情况",
        content: ["**出现以下任一情况时，请选小型稠密模型。** 这些是基于上述报告的编辑判断。"],
        items: [
          "**你的内存与显存合计低于该版本的常驻大小。** 使用时专家要从 SSD 读取，回答会卡顿。",
          "**你只有 8 GB 内存且没有显卡。** 即使最小的 Qwen4 版本也标注需要 10 到 11 GB。",
          "**你需要对短问题快速作答。** 加载和首次回答的延迟更利于完整放进内存的模型。",
          "**其他程序在争用内存。** 一份报告中，浏览器占用少量显存就使速度降到约 5 tok/s。",
          "**你的运行环境较旧。** 新架构需要较新的版本；note.com 的作者在其版本中无法确认 Ollama 是否支持。",
          "**磁盘空间紧张。** 4 位文件为 32 到 37 GB，8 位版本可达 62 GB。"
        ]
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "16 GB 能运行 Qwen4-35B-A3B 吗？",
            a: "4 位不行，文件有 32 到 37 GB。Unsloth 给出的 2 位版本在查找表放 SSD 时需要内存与显存合计 12 到 16 GB，并在自家测试中报告 UD-IQ2_XS 与 UD-IQ2_S 的准确率为 93.8% 到 94.7%（BF16 为 95.3%）。我们没有测试过，建议先试小模型。"
          },
          {
            q: "MoE 能节省内存吗？",
            a: "不能。MoE 模型每个 token 用到的参数更少，节省的是计算和带宽，但所有专家仍须存放在显存、内存或磁盘上。Qwen4-35B-A3B 激活 3B 参数，却包含 35B，外加 20B 的查找表。"
          },
          {
            q: "应该选哪种量化？",
            a: "选能为上下文留出余量的最大版本，能放下时优先 4 位。质量取决于具体版本，而不只是位数：在 Unsloth 的测试中，UD-IQ3_XXS（94.8%）胜过更大的 UD-Q3_K_XL（94.0%）。约 1 个百分点的差距请视为持平。"
          },
          {
            q: "没有显卡，运行 MoE 模型值得吗？",
            a: "内存只有 8 GB 时通常不值得。有一份报告把全部专家放在 32 GB 内存中，约 20 token/秒，但其他层仍用了一张 8 GB 显卡；我们没有找到纯 CPU 的报告。内存不足时，小型稠密模型更稳妥。"
          },
          {
            q: "显存、系统内存和统一内存有什么区别？",
            a: "显存在显卡上，系统内存是 PC 的主内存，统一内存是 Apple 芯片上共用的一块内存。不要在脑中把它们相加或互换：16 GB 的 Mac 还要容纳 macOS，而 16 GB 的显卡只放模型和缓存。"
          },
          {
            q: "为什么 36 GB 的下载只需约 22 GB 内存？",
            a: "Qwen4 的一部分是按需读取的查找表，可以留在 SSD 上。经一位用户转引，ggml-org 的 Q4_K_M 表列出文件 36.0 GB、常驻 21.9 GB。该数字是内存与显存合计，而不只是显存。"
          },
          {
            q: "我能用多长的上下文？",
            a: "取决于缓存，而缓存因架构而异。Qwen4 只在 40 层中的 10 层使用稀疏注意力，一位用户计算 128K token 约 1.4 GB，但发现 8 GB 显存下实际上限为 96K。请用自己的长度测试，并留意是否溢出到共享内存。"
          },
          {
            q: "该选压缩到 2 位的大模型，还是 4 位的小模型？",
            a: "我们没有找到独立的比较。聊天和写作先用 4 位小模型；如果提示词加载快，再试大模型用于编程。请用你自己的提示词评判两者，而不是看排行榜。"
          }
        ]
      },
      method: {
        id: "method",
        title: "本页如何核查",
        content: [
          "**每一行都带有三类标签之一。** 官方规格是指发布方的模型卡或文件列表，于 2026 年 12 月 29 日查看。用户报告是指具名个人的配置，或量化提供者自己的测试。编辑判断是指 PromptQuorum 基于这些事实的推理。没有来源的行标为判断。",
          "**PromptQuorum 没有测试这些配置。** 我们只阅读了文档和报告。未核实的内容：压缩后的 MoE 与小模型之间独立的直接质量对比；16 GB、24 GB 或 16 GB Mac 上 Qwen4 的第一手速度；小模型的速度；Unsloth 缓存表所用的 GPU。有一篇博客称 Qwen4 激活参数为 3.8B，而模型卡为 3B，我们以模型卡为准。"
        ]
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "官方：[Qwen4-35B-A3B 模型卡](https://huggingface.co/Qwen/Qwen4-35B-A3B)（仓库创建于 2026 年 12 月 3 日，Apache 2.0，因多 token 预测模块于 2026 年 12 月 7 日更新）。",
          "官方：[Qwen3.5-9B](https://huggingface.co/Qwen/Qwen3.5-9B)、[Qwen3.5-4B](https://huggingface.co/Qwen/Qwen3.5-4B)、[Qwen3.8-27B](https://huggingface.co/Qwen/Qwen3.8-27B)、[Gemma 4 26B A4B](https://huggingface.co/google/gemma-4-26B-A4B-it)（总计 25.2B，激活 3.8B）、[Gemma 4 12B](https://huggingface.co/google/gemma-4-12B-it)（均为 Apache 2.0）以及 [gpt-oss-20b](https://huggingface.co/openai/gpt-oss-20b) 的模型卡与 GGUF 文件列表。",
          "厂商：[Unsloth 的 Qwen4 指南](https://unsloth.ai/docs/models/qwen4)（2026 年 12 月 28 日更新）和 [Unsloth GGUF 文件](https://huggingface.co/unsloth/Qwen4-35B-A3B-GGUF)。",
          "用户报告：[Hamutetsu's Workshop，8 GB 显存运行 Qwen4](https://hamutetublog.com/en/qwen4-35b-a3b-8gb-vram-llama-cpp/)；[note.com，nobukofu_dev，2026 年 12 月 6 日](https://note.com/nobukofu_dev/n/n7df7b15b57ce?hl=en)；[dev.to，适合 16 GB 与 8 GB 的本地大模型](https://dev.to/llms_query/best-local-llm-for-16gb-vram-and-8gb-2026-picks-that-actually-fit-pk)，2026 年 12 月 17 日。",
          "研究：[arXiv 2511.15015，Dynamic Expert Quantization](https://arxiv.org/abs/2511.15015) 与 [arXiv 2612.20436，MoE 模型的精度分配](https://arxiv.org/abs/2612.20436)。[GitHub 上的 Qwen4 基准矩阵](https://github.com/lifeidle/Qwen4-35B-A3B-Benchmarks)已阅读但未采用，因为许多行来自分支和衍生权重。"
        ]
      },
      related: {
        id: "related",
        title: "相关阅读",
        items: [
          "[本地编程最佳 MoE 模型](/zh/prompt-bites/best-moe-models-local-coding)：按编程任务选模型。",
          "[本地大模型硬件指南](/zh/local-llms/local-llm-hardware-guide)：如何选电脑。",
          "[本地大模型需要多少显存](/zh/local-llms/how-much-vram-local-llm)：内存计算方法。",
          "[低配 PC 上最快的本地大模型](/zh/local-llms/fastest-local-llms-low-end-pcs)：仅用 CPU 的方案。"
        ]
      }
    }
  },
  ar: {
    originalSource: "none",
    nugget: "none-found",
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-29",
    dateModified: "2026-12-29",
    last_full_refresh: "2026-12-29",
    next_refresh_due: "2027-06-29",
    current_models_mentioned: ["Qwen4-35B-A3B", "Qwen3.6-35B-A3B", "Qwen3.8-27B", "Qwen3.5-9B", "Qwen3.5-4B", "Gemma 4 12B", "Gemma 4 E4B", "Gemma 4 26B A4B", "gpt-oss-20b"],
    current_hardware_mentioned: ["8 GB RAM", "16 GB RAM مع رسومات مدمجة", "8 GB VRAM + 32 GB RAM", "16 GB VRAM", "24 GB VRAM", "16 GB ذاكرة Apple الموحدة"],
    theme: "Hardware & Performance",
    title: "كبير ومضغوط أم صغير وحاد؟ نماذج LLM محلية للحواسيب المحدودة (2026)",
    seoTitle: "نماذج LLM محلية للحواسيب المحدودة: MoE أم نموذج صغير (2026)",
    metaDescription: "اختيار نموذج LLM محلي لذاكرة 8 أو 16 أو 24 GB: جدول اختيارات البداية بأحجام ملفات حقيقية، المقارنة بين MoE والنموذج الصغير، السرعة مع التفريغ، ومصدر لكل معلومة.",
    twitterDescription: "اختيارات البداية لحواسيب 8 و16 و24 GB، أحجام الملفات الحقيقية والسرعات المُبلَّغ عنها، مع مصدر وتصنيف لكل صف.",
    intro: "أكبر نموذج يتسع في ذاكرتك ليس بالضرورة الأفضل. يساعدك هذا الدليل على اختيار نموذج للحاسوب الذي تملكه بالفعل، اعتمادًا على أحجام الملفات الرسمية وتقارير المستخدمين، ويوضح أين تنقص الأدلة. لم تختبر PromptQuorum هذه الإعدادات.",
    readTime: "11 دقائق للقراءة",
    educationalLevel: "Intermediate",
    primaryTerm: "MoE vs small models on low memory",
    targetKeywords: ["أفضل نموذج moe لذاكرة 16gb", "نماذج moe صغيرة محلية", "نموذج llm محلي 8gb vram", "نموذج llm محلي 16gb ram", "qwen4 35b a3b 16gb", "moe مقابل النماذج الكثيفة", "تشغيل moe بدون بطاقة رسومات"],
    leadAnswerBlock: "**ابدأ بنموذج صغير يتسع كاملًا في أسرع ذاكرة لديك، ولا تنتقل إلى نموذج كبير من نوع خليط الخبراء (MoE) مضغوط بشدة إلا إذا توفرت لديك ذاكرة RAM كافية ووحدة SSD وصبر على تحميل أبطأ.** أكبر نموذج يتسع ليس بالضرورة الأفضل.",
    toc: [
      { label: "النقاط الرئيسية", anchor: "#tldr" },
      { label: "الإجابة المختصرة", anchor: "#short-answer" },
      { label: "اختيار سريع حسب حجم الذاكرة", anchor: "#glance" },
      { label: "اختيارات البداية حسب الحاسوب", anchor: "#hardware" },
      { label: "مثال: Mac بذاكرة 16 GB", anchor: "#mac-scenario" },
      { label: "MoE يحتاج ذاكرة لكل الأوزان", anchor: "#moe" },
      { label: "التكميم: الإصدار قبل عدد البتات", anchor: "#quantization" },
      { label: "التفريغ والسرعة", anchor: "#speed" },
      { label: "كبير ومضغوط أم صغير وحاد", anchor: "#compare" },
      { label: "إعدادات مُبلَّغ عنها ومصادرها", anchor: "#reports" },
      { label: "الإعداد في ثلاث خطوات", anchor: "#setup" },
      { label: "متى لا يكون MoE الخيار المناسب", anchor: "#not-moe" },
      { label: "الأسئلة الشائعة", anchor: "#faq" },
      { label: "كيف تم التحقق من هذه الصفحة", anchor: "#method" },
      { label: "المصادر", anchor: "#sources" },
      { label: "قراءات ذات صلة", anchor: "#related" }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "على حاسوب محدود، يكون نموذج من 9B إلى 12B يتسع كاملًا في VRAM أو RAM بداية آمنة، أما نموذج MoE بحجم 35B مثل Qwen4-35B-A3B فهو الخطوة التالية ويحتاج ذاكرة مجمعة لا تقل عن 16 GB مع SSD."
          },
          {
            type: "plain-terms",
            text: "نموذج MoE يستخدم أجزاء قليلة منه لكل كلمة، لكن يجب تخزين كل الأجزاء في مكان ما، فهو يوفّر السرعة لا المساحة."
          }
        ],
        items: [
          "**القاعدة:** أكبر نموذج يتسع ليس بالضرورة الأفضل؛ فالسرعة وطول السياق والجودة عند عدد البتات المختار كلها مهمة.",
          "**الذاكرة:** نموذج MoE يحتاج مساحة لكل أوزانه. يفعّل Qwen4-35B-A3B ما قدره 3B من أصل 35B معاملًا لكل رمز، لكن ملفاته بدقة 4 بت تبلغ 32 إلى 37 GB.",
          "**الضغط:** تذكر Unsloth أن إصدارات 2 بت تحتاج 12 إلى 16 GB من RAM وVRAM معًا، مع جدول البحث بحجم 11.5 GB على SSD. الجودة عند هذا الحجم تتوقف على الإصدار.",
          "**الأدلة:** تقارير السرعة الوحيدة من المصدر الأول التي قرأناها من حاسوبين ببطاقة 8 GB: نحو 22 و27 رمزًا في الثانية مع وضع الخبراء في RAM. لم تختبر PromptQuorum شيئًا مما في هذه الصفحة.",
          "**ابدأ صغيرًا:** Qwen3.5-9B (5.68 GB بصيغة Q4_K_M) أو Gemma 4 12B (6.98 GB بصيغة QAT) يترك مساحة للسياق في معظم أنظمة 16 GB."
        ]
      },
      shortAnswer: {
        id: "short-answer",
        title: "أكبر نموذج يتسع ليس بالضرورة الأفضل",
        content: [
          "**اختر ما يعمل بارتياح لا ما يكاد يُحمَّل.** النموذج الذي يُحمَّل بالكاد قد لا يترك مساحة للسياق، أو يدفع نظام التشغيل إلى التبديل على القرص، أو يعيد قراءة الأوزان من القرص مع كل إجابة.",
          "اتبع هذا الترتيب: ابدأ بنموذج كثيف صغير يتسع كاملًا في أسرع ذاكرة لديك (VRAM في بطاقة الرسومات، الذاكرة الموحدة في Mac، RAM في حاسوب بلا بطاقة). قِس سرعته بأوامرك أنت. ثم جرّب نموذج MoE أكبر، واحتفظ بالصغير بديلًا.",
          "هذه الصفحة دليل قرار. للاطلاع على قائمة نماذج MoE للبرمجة ومستويات ذاكرتها، راجع [أفضل نماذج MoE للبرمجة محليًا](/ar/prompt-bites/best-moe-models-local-coding)."
        ]
      },
      glance: {
        id: "glance",
        title: "اختيار سريع حسب حجم الذاكرة",
        content: [
          "**ابحث عن حاسوبك، وابدأ بالنموذج في العمود الأوسط، واعتبر العمود الأخير تجربة اختيارية.** الأحجام والقيود والمصادر في الجدول التفصيلي أدناه."
        ],
        columns: ["حاسوبك", "ابدأ بـ", "جرّب بعده"],
        rows: [
          { "حاسوبك": "8 GB RAM إجمالًا، بلا GPU", "ابدأ بـ": "Qwen3.5-4B", "جرّب بعده": "Gemma 4 E4B" },
          { "حاسوبك": "16 GB RAM، رسومات مدمجة", "ابدأ بـ": "Qwen3.5-9B", "جرّب بعده": "Gemma 4 12B" },
          { "حاسوبك": "ذاكرة موحدة 16 GB (Mac)", "ابدأ بـ": "Gemma 4 12B", "جرّب بعده": "Qwen3.5-9B بصيغة Q8_0" },
          { "حاسوبك": "8 GB VRAM + 32 GB RAM", "ابدأ بـ": "Qwen3.5-9B", "جرّب بعده": "Qwen4-35B-A3B (تجربة MoE)" },
          { "حاسوبك": "16 GB VRAM", "ابدأ بـ": "Gemma 4 12B", "جرّب بعده": "Gemma 4 26B A4B" },
          { "حاسوبك": "24 GB VRAM", "ابدأ بـ": "Qwen3.8-27B", "جرّب بعده": "Qwen4-35B-A3B" }
        ],
        note: "هذه هي الاختيارات نفسها في الجدول التفصيلي أدناه. وهي تقديرنا المبني على أحجام الملفات الرسمية؛ وتقارير المجتمع موسومة في جدول التقارير."
      },
      hardware: {
        id: "hardware",
        title: "اختيارات البداية حسب الحاسوب",
        content: [
          "**صف واحد لكل نوع حاسوب، مع بداية آمنة وخطوة تالية.** VRAM هي ذاكرة بطاقة الرسومات، وRAM النظام هي الذاكرة الرئيسية للحاسوب، والذاكرة الموحدة مجموعة واحدة مشتركة بين المعالج وبطاقة الرسومات في Mac. هذه الأرقام غير قابلة للتبادل: Mac بذاكرة 16 GB ليس بطاقة رسومات بذاكرة 16 GB."
        ],
        columns: ["حاسوبك", "البداية الآمنة", "الخطوة التالية", "القيد الرئيسي", "الأساس"],
        rows: [
          { "حاسوبك": "8 GB RAM إجمالًا، بلا GPU", "البداية الآمنة": "Qwen3.5-4B Q4_K_M، 2.74 GB", "الخطوة التالية": "Gemma 4 E4B QAT Q4_0، 5.15 GB", "القيد الرئيسي": "سرعة المعالج؛ سياق قصير", "الأساس": "تقدير تحريري؛ الأحجام رسمية" },
          { "حاسوبك": "16 GB RAM، رسومات مدمجة", "البداية الآمنة": "Qwen3.5-9B Q4_K_M، 5.68 GB", "الخطوة التالية": "Gemma 4 12B QAT Q4_0، 6.98 GB", "القيد الرئيسي": "RAM مشتركة مع النظام", "الأساس": "تقدير تحريري؛ الأحجام رسمية" },
          { "حاسوبك": "8 GB VRAM + 32 GB RAM", "البداية الآمنة": "Qwen3.5-9B Q4_K_M، 5.68 GB", "الخطوة التالية": "Qwen4-35B-A3B UD-Q4_K_XL، الخبراء في RAM", "القيد الرئيسي": "يقرأ من SSD؛ استهلاك RAM يزداد", "الأساس": "الخطوة التالية: تقرير مستخدم" },
          { "حاسوبك": "16 GB VRAM", "البداية الآمنة": "Gemma 4 12B QAT Q4_0، 6.98 GB", "الخطوة التالية": "Gemma 4 26B A4B QAT Q4_0، 14.44 GB", "القيد الرئيسي": "26B A4B يترك القليل للسياق", "الأساس": "تقدير تحريري؛ الأحجام رسمية" },
          { "حاسوبك": "24 GB VRAM", "البداية الآمنة": "Qwen3.8-27B UD-Q4_K_M، 16.56 GB", "الخطوة التالية": "Qwen4-35B-A3B UD-IQ4_XS، الجدول على SSD", "القيد الرئيسي": "الخطوة التالية: تنزيل 32 GB، مقيم 20.5 GB", "الأساس": "الخطوة التالية: نصيحة الجهة المطورة" },
          { "حاسوبك": "16 GB ذاكرة Apple الموحدة", "البداية الآمنة": "Gemma 4 12B QAT Q4_0، 6.98 GB", "الخطوة التالية": "Qwen3.5-9B Q8_0، 9.53 GB", "القيد الرئيسي": "macOS يشارك الـ 16 GB نفسها", "الأساس": "تقدير تحريري؛ الأحجام رسمية" }
        ],
        note: "الأحجام من قوائم ملفات Hugging Face التي قُرئت في 29 ديسمبر 2026. الذاكرة المقيمة تحتاج أيضًا إلى ذاكرة تخزين السياق وحمل بيئة التشغيل، فاترك هامشًا. لم تختبر PromptQuorum أيًا من هذه الإعدادات.",
        itemHeadings: true
      },
      scenario: {
        id: "mac-scenario",
        title: "مثال: لماذا يبدأ Mac بذاكرة 16 GB بنموذج 12B",
        content: [
          "**في رأينا، يناسب Mac بذاكرة 16 GB يُستخدم كمساعد محلي نموذجُ 12B أكثر من نموذج MoE كبير.** هذا تقدير تحريري مبني على أحجام الملفات وليس اختبار سرعة؛ ولم نجد مقارنة مستقلة بين النوعين على Mac بذاكرة 16 GB.",
          "تفسّر الأحجام ذلك. حجم Gemma 4 12B QAT هو 6.98 GB، فيبقى نحو 9 GB من الذاكرة المشتركة البالغة 16 GB لنظام macOS وتطبيقاتك وذاكرة السياق المؤقتة. أما ملفات Qwen4-35B-A3B بدقة 4 بت فحجمها من 32 إلى 37 GB، وحتى إصدارات 2 بت التي تدرجها Unsloth تحتاج إلى 12 إلى 16 GB من الذاكرة المجمّعة مع وضع جدول البحث على SSD، فتستهلك الجهاز كله تقريبًا.",
          "جرّب هذا الترتيب: شغّل نموذج 12B بموجّهاتك أنت ودوّن السرعة وجودة الإجابات. انتقل إلى إصدار MoE شديد الضغط فقط إذا لم يكفِ نموذج 12B، واحتفظ به كخيار احتياطي.",
          "**الخطوات التالية:** تحقق مما يناسب جهازك في [كم VRAM يحتاج نموذج LLM محلي](/ar/local-llms/how-much-vram-local-llm)، وقارن الحواسيب في [دليل عتاد نماذج LLM المحلية](/ar/local-llms/local-llm-hardware-guide)، أو اطّلع على [أسرع نماذج LLM محلية للحواسيب الضعيفة](/ar/local-llms/fastest-local-llms-low-end-pcs)."
        ]
      },
      moe: {
        id: "moe",
        title: "MoE يحتاج ذاكرة لكل الأوزان لا للنشطة منها فقط",
        content: [
          "**المعاملات النشطة تحدد العمل لكل رمز، والمعاملات الكلية تحدد التخزين.** تذكر [بطاقة نموذج Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B) أن لديه 35B معاملًا منها 3B نشطة، و256 خبيرًا يُستخدم منهم 8 موجَّهين وخبير مشترك واحد لكل رمز، وجدول تضمين n-gram بحجم 20B و2B للتنبؤ بعدة رموز. الترخيص هو Apache 2.0.",
          "يختار الموجِّه خبراء مختلفين لكل رمز، لذا قد يلزم أي خبير في أي لحظة. وعليه يجب أن تكون كل الأوزان في المتناول: في VRAM أو RAM أو مُعيَّنة في الذاكرة من القرص. وكل درجة إلى الأسفل تكلّف سرعة.",
          "جدول n-gram يتصرف بشكل مختلف عن الخبراء. تقول [Unsloth](https://unsloth.ai/docs/models/qwen4) إن Qwen4 يحتفظ به على SSD وإن أداتها تنقله إلى هناك تلقائيًا، فيقل استهلاك RAM وVRAM بأكثر من 30%. لذلك قد يحتاج تنزيل بحجم 36 GB تقريبًا إلى نحو 22 GB مقيمة فقط: يذكر [جدول Q4_K_M من ggml-org](https://huggingface.co/ggml-org/Qwen4-35B-A3B-GGUF)، كما نقله [أحد المستخدمين](https://note.com/nobukofu_dev/n/n7df7b15b57ce?hl=en)، ملفًا بحجم 36.0 GB مع 21.9 GB مقيمة.",
          "قد تبدو الذاكرة حرة في البداية أيضًا. قاس المستخدم نفسه انخفاض RAM الحرة من 26.4 GB بعد التحميل إلى 8.4 GB بعد توليدين طويلين، لأن الخبراء تُقرأ من الملف عند الطلب."
        ],
        note: "التصنيف: أرقام النموذج مواصفات رسمية؛ وأرقام الذاكرة المقيمة تقرير مستخدم. الـ 22 GB هي RAM وVRAM معًا، لا ذاكرة الرسومات وحدها."
      },
      quantization: {
        id: "quantization",
        title: "التكميم: الإصدار المحدد أهم من عدد البتات",
        content: [
          "**إصداران بالتسمية نفسها لعدد البتات قد يختلفان في الحجم والجودة.** ملف IQ2_M من Bartowski حجمه 25.52 GB، وUD-IQ2_M من Unsloth حجمه 26.6 GB، وفي اختبار Unsloth نفسها سجّل UD-IQ3_XXS درجة أعلى من UD-Q3_K_XL الأكبر. تُبقي الإصدارات الطبقات الحساسة بدقة أعلى، فاحكم على الإصدار لا على الرقم.",
          "اختبرت Unsloth إصدارات Qwen4 على 300 سؤال بأربع عينات لكل سؤال (GSM8K وMATH-500 وCRUXEval-O وMMLU-Pro) وتذكر 95.3% للأصل بصيغة BF16. فروق بنحو نقطة واحدة بين إصدارين متجاورين تقع ضمن هامش اختبار كهذا، فاعتبرها تعادلًا."
        ],
        columns: ["الإصدار (Unsloth)", "التنزيل", "المقيم*", "الدقة**", "تطابق Top-1"],
        rows: [
          { "الإصدار (Unsloth)": "UD-IQ1_S (1 بت)", "التنزيل": "21.3 GB", "المقيم*": "9.8 GB", "الدقة**": "89.6%", "تطابق Top-1": "80.1%" },
          { "الإصدار (Unsloth)": "UD-IQ2_XS (2 بت)", "التنزيل": "24.5 GB", "المقيم*": "13.0 GB", "الدقة**": "93.8%", "تطابق Top-1": "85.4%" },
          { "الإصدار (Unsloth)": "UD-IQ2_S (2 بت)", "التنزيل": "25.5 GB", "المقيم*": "14.0 GB", "الدقة**": "94.7%", "تطابق Top-1": "86.8%" },
          { "الإصدار (Unsloth)": "UD-IQ3_XXS (3 بت)", "التنزيل": "28.7 GB", "المقيم*": "17.2 GB", "الدقة**": "94.8%", "تطابق Top-1": "90.0%" },
          { "الإصدار (Unsloth)": "UD-Q3_K_XL (3 بت)", "التنزيل": "30.9 GB", "المقيم*": "19.4 GB", "الدقة**": "94.0%", "تطابق Top-1": "91.4%" },
          { "الإصدار (Unsloth)": "UD-IQ4_XS (4 بت)", "التنزيل": "32.0 GB", "المقيم*": "20.5 GB", "الدقة**": "95.2%", "تطابق Top-1": "91.8%" },
          { "الإصدار (Unsloth)": "UD-Q4_K_XL (4 بت)", "التنزيل": "36.2 GB", "المقيم*": "24.7 GB", "الدقة**": "95.0%", "تطابق Top-1": "93.2%" }
        ],
        note: "*الأوزان مع جدول البحث على القرص. **الدقة كما أبلغت عنها الجهة المطورة في اختبارها الخاص من 300 سؤال؛ وسجّل BF16 نسبة 95.3%. يبيّن تطابق Top-1 كم مرة يختار الإصدار الرمز التالي نفسه الذي يختاره BF16. التصنيف: تقرير من جهة التكميم، وليس مستقلًا. توجد أبحاث عن 2 بت المختلط، مثل [arXiv 2612.20436](https://arxiv.org/abs/2612.20436) التي تذكر فقدانًا متوسطًا في الدقة أقل من 3 نقاط على ثلاثة نماذج MoE بمخصِّص دقة خاص، لكن هذه الطريقة ليست مثل تنزيل ملف GGUF.",
        itemHeadings: true
      },
      speed: {
        id: "speed",
        title: "التفريغ ينقل عنق الزجاجة من الحوسبة إلى الذاكرة",
        content: [
          "**خمسة مقاييس تصف السرعة، والتفريغ يؤثر فيها بشكل مختلف.** زمن التحميل هو قراءة الملف من القرص. والزمن حتى أول رمز هو في معظمه معالجة الأمر المُدخَل، أي سرعة قراءة مدخلاتك. أما سرعة التوليد فهي سرعة ظهور الرموز الجديدة، ويحدّها أساسًا عرض نطاق الذاكرة: كل رمز يقرأ الأوزان النشطة، فالذاكرة الأبطأ تعني كلمات أبطأ. وتقسيم CPU/GPU يحدد أي الأوزان تقع في أي ذاكرة.",
          "قلة المعاملات النشطة لا تضمن سرعة أعلى على حاسوب محدود. يشير [نظام بحثي لتشغيل MoE على وحدة GPU واحدة](https://arxiv.org/abs/2511.15015) إلى أن التفريغ يدفع تكلفة تحميل الخبراء على المسار الحرج عند استخدام خبراء كثيرين، وتُظهر التقارير التالية الأثر نفسه:"
        ],
        items: [
          "**التحميل:** على بطاقة 8 GB مع 32 GB RAM، يذكر [تقرير Hamutetsu](https://hamutetublog.com/en/qwen4-35b-a3b-8gb-vram-llama-cpp/) أن الخادم كان جاهزًا في نحو 20 ثانية، لكن أول إجابة استغرقت دقائق لأن الأوزان كانت لا تزال تُقرأ من SSD (تقرير مستخدم).",
          "**معالجة الأمر المُدخَل:** قاس [مستخدم note.com](https://note.com/nobukofu_dev/n/n7df7b15b57ce?hl=en) نحو 540 رمزًا في الثانية مع الخبراء في RAM، فيستغرق أمر من 20,000 رمز نحو 37 ثانية (حسابنا من هذا الرقم).",
          "**السياق:** يستخدم Qwen4 الانتباه المتناثر في 10 فقط من طبقاته الأربعين، لذا فذاكرته المؤقتة صغيرة؛ وحسب المستخدم نفسه نحو 1.4 GB عند 128K رمز. بدا أن إعداد 128K يتسع في VRAM، لكن ذاكرة GPU كانت قد فاضت إلى الذاكرة المشتركة وصار التحميل أبطأ بنحو 40%، فاستقر على 96K."
        ],
        columns: ["--n-cpu-moe", "إجمالي VRAM", "التوليد"],
        rows: [
          { "--n-cpu-moe": "40 (كل الخبراء على CPU)", "إجمالي VRAM": "4.5 GB", "التوليد": "نحو 20 tok/s" },
          { "--n-cpu-moe": "36", "إجمالي VRAM": "6.7 GB", "التوليد": "نحو 22 tok/s" },
          { "--n-cpu-moe": "35", "إجمالي VRAM": "7.2 GB", "التوليد": "نحو 21 tok/s" },
          { "--n-cpu-moe": "34", "إجمالي VRAM": "7.6 إلى 7.9 GB", "التوليد": "5 إلى 23 tok/s" }
        ],
        note: "تقرير مستخدم، RTX 2080 SUPER 8 GB، 32 GB RAM، llama.cpp b13145، UD-Q4_K_XL، Hamutetsu، قُرئ في 29 ديسمبر 2026. نقل كل الخبراء إلى جانب GPU زاد السرعة بنحو 10% فقط؛ وعند 34 دفع متصفح يستخدم قدرًا قليلًا من VRAM النموذج إلى الذاكرة المشتركة فهبطت السرعة إلى نحو 5 tok/s.",
        itemHeadings: true
      },
      compare: {
        id: "compare",
        title: "كبير ومضغوط أم صغير وحاد: يعتمد على المهمة",
        content: [
          "**لا يوجد فائز شامل، ولم نجد اختبارًا مستقلًا يقارن MoE بحجم 35B مضغوطًا بنموذج من 9B إلى 12B على العتاد نفسه.** يعطي الجدول ميلًا مبدئيًا ومدى متانة الدليل."
        ],
        columns: ["المهمة", "الميل", "السبب", "الدليل"],
        rows: [
          { "المهمة": "المحادثة", "الميل": "صغير وحاد", "السبب": "السرعة تهم، و9B إلى 12B يكفي غالبًا", "الدليل": "تقدير تحريري" },
          { "المهمة": "الكتابة", "الميل": "صغير أولًا، وكبير إن قصّر الأسلوب", "السبب": "النصوص الطويلة تكافئ السرعة الثابتة", "الدليل": "تقدير تحريري" },
          { "المهمة": "البرمجة", "الميل": "كبير إن كانت الأوامر تُحمَّل بسرعة", "السبب": "درجات الجهة المطورة تميل لـ MoE 35B", "الدليل": "ادعاء الجهة المطورة فقط" },
          { "المهمة": "الوكلاء", "الميل": "كبير فقط مع معالجة قوية للأوامر", "السبب": "سياقات طويلة وجولات أدوات كثيرة", "الدليل": "تقدير تحريري؛ ضعيف" }
        ],
        note: "تذكر Unsloth أن Qwen4-35B-A3B حقق 61.8 في DeepSWE v1.1 و21.2 في Terminal-Bench 4.1؛ ولم نجد رقمًا مماثلًا لنموذج صغير في هذين الاختبارين. كما تحذّر بطاقة نموذج Qwen4 من أن خفض جهد الاستدلال قد يزيد الزمن الكلي في مهام الوكلاء متعددة الجولات.",
        itemHeadings: true
      },
      reports: {
        id: "reports",
        title: "الإعدادات المُبلَّغ عنها ومصادرها",
        content: [
          "**كل صف تقرير واحد مع إصداره وحجمه وظروفه.** لم تكرر PromptQuorum أيًا من هذه التجارب. السرعات نتائج جهاز واحد وستختلف على عتادك."
        ],
        columns: ["الإعداد", "الإصدار والحجم", "بيئة التشغيل والتفريغ", "السرعة المُبلَّغ عنها", "المصدر والتاريخ والتصنيف"],
        rows: [
          {
            "الإعداد": "8 GB VRAM، 32 GB RAM، RTX 2080 SUPER",
            "الإصدار والحجم": "Qwen4-35B-A3B UD-Q4_K_XL، 33.75 GB حسب التقرير (36.6 GB في القائمة الحالية)",
            "بيئة التشغيل والتفريغ": "llama.cpp b13145؛ 36 طبقة خبراء على CPU، سياق 16K؛ نحو 20 GB RAM قيد الاستخدام",
            "السرعة المُبلَّغ عنها": "نحو 22 tok/s، 6.7 GB VRAM",
            "المصدر والتاريخ والتصنيف": "[Hamutetsu](https://hamutetublog.com/en/qwen4-35b-a3b-8gb-vram-llama-cpp/)، ديسمبر 2026؛ تقرير مستخدم"
          },
          {
            "الإعداد": "8 GB VRAM (RTX 5060)، 48 GB RAM",
            "الإصدار والحجم": "Qwen4-35B-A3B Q4_K_M، ملف 36.0 GB، مقيم 21.9 GB",
            "بيئة التشغيل والتفريغ": "llama.cpp b12974؛ كل الخبراء في RAM؛ سياق 96K",
            "السرعة المُبلَّغ عنها": "نحو 27 tok/s، الأمر المُدخَل نحو 540 tok/s",
            "المصدر والتاريخ والتصنيف": "[note.com](https://note.com/nobukofu_dev/n/n7df7b15b57ce?hl=en)، 6 ديسمبر 2026؛ تقرير مستخدم"
          },
          {
            "الإعداد": "بطاقات 16 GB و24 GB",
            "الإصدار والحجم": "Qwen4-35B-A3B UD-IQ2_S (25.5 GB) وUD-IQ4_XS (32.0 GB)",
            "بيئة التشغيل والتفريغ": "Unsloth Desktop أو llama.cpp؛ الجدول على SSD؛ ذاكرة خبراء مؤقتة اختيارية",
            "السرعة المُبلَّغ عنها": "فك الترميز 127 مقابل 70 tok/s (16 GB)، و131 إلى 138 مقابل 69 إلى 72 (24 GB)",
            "المصدر والتاريخ والتصنيف": "[Unsloth](https://unsloth.ai/docs/models/qwen4)، 28 ديسمبر 2026؛ تقرير الجهة المطورة، طراز GPU غير مذكور"
          },
          {
            "الإعداد": "Mac M5 Max، 128 GB",
            "الإصدار والحجم": "Qwen4-35B-A3B MLX بدقة 4 بت، 34.0 GB، الذروة 35.0 GB",
            "بيئة التشغيل والتفريغ": "mlx-lm؛ بلا تفريغ؛ نص فقط",
            "السرعة المُبلَّغ عنها": "75 tok/s فك ترميز مع أمر من 512 رمزًا",
            "المصدر والتاريخ والتصنيف": "[Unsloth](https://unsloth.ai/docs/models/qwen4)، 28 ديسمبر 2026؛ تقرير الجهة المطورة. لا يتسع في Mac بذاكرة 16 GB"
          },
          {
            "الإعداد": "بطاقات 8 GB و16 GB، نماذج صغيرة",
            "الإصدار والحجم": "Qwen3.5-9B Q4_K_M 5.68 GB؛ Gemma 4 12B QAT 6.98 GB؛ Gemma 4 26B A4B QAT 14.44 GB",
            "بيئة التشغيل والتفريغ": "GGUF متوافق مع llama.cpp؛ لا حاجة للتفريغ في الأولين",
            "السرعة المُبلَّغ عنها": "لم نجد شيئًا",
            "المصدر والتاريخ والتصنيف": "أحجام الملفات من [Hugging Face](https://huggingface.co/google/gemma-4-12B-it-qat-q4_0-gguf)، 29 ديسمبر 2026؛ رسمي. الاختيارات وفق [dev.to](https://dev.to/llms_query/best-local-llm-for-16gb-vram-and-8gb-2026-picks-that-actually-fit-pk)، 17 ديسمبر 2026؛ تقرير مستخدم"
          }
        ],
        note: "تقديرات الذاكرة المؤقتة للنماذج الصغيرة من كاتب dev.to، عند 32K رمز وبذاكرة 16 بت: نحو 0.8 GB لـ gpt-oss-20b، و0.9 GB لـ Gemma 4 12B و26B A4B، و1.1 GB لـ Qwen3.5-9B. هذه تقديرات لا قياسات.",
        itemHeadings: true
      },
      setup: {
        id: "setup",
        title: "ثلاث خطوات لإعداد مناسب",
        content: ["**قِس، وابدأ صغيرًا، ثم ارتقِ.** الخطوات تقدير تحريري وتستخدم خيارات موثقة في المصادر أعلاه."],
        numberedItems: [
          { title: "دوّن أرقام ذاكرتك الثلاثة", whyItMatters: "VRAM وRAM النظام والذاكرة الموحدة مجموعات مختلفة. اطرح ما يستهلكه نظام التشغيل والتطبيقات الأخرى، ثم قارن الباقي بحجم الملف مضافًا إليه ذاكرة السياق المؤقتة." },
          { title: "شغّل نموذجًا صغيرًا أولًا وسجّل سرعته", whyItMatters: "نموذج بحجم 5 إلى 7 GB مثل Qwen3.5-9B Q4_K_M يعطيك مرجعًا للسرعة والجودة بأوامرك أنت، ويبقى بديلك." },
          { title: "ارتقِ إلى إصدار MoE وراقب الذاكرة", whyItMatters: "استخدم إصدارًا حديثًا من llama.cpp، فحسب Unsloth يبدأ دعم Qwen4 في الفرع الرئيسي من طلب الدمج 33626. اترك هامشًا: قد تنخفض RAM الحرة أثناء الاستخدام، والفيضان إلى ذاكرة GPU المشتركة يبطئ التوليد كثيرًا." }
        ],
        codeBlock: "llama-server -m Qwen4-35B-A3B-UD-Q4_K_XL-00001-of-00002.gguf --load-mode mmap --lazy-mode on -ot per_layer_token_embd=CPU -ngl 99 --n-cpu-moe 36 -c 16384 --jinja",
        codeLanguage: "bash",
        note: "مثال من تقرير Hamutetsu لذاكرة 8 GB VRAM و32 GB RAM. خفض --n-cpu-moe ينقل مزيدًا من الخبراء إلى GPU؛ ارفعه نحو 40 إذا انخفضت السرعة."
      },
      notMoe: {
        id: "not-moe",
        title: "متى لا يكون MoE الخيار المناسب",
        content: ["**اختر نموذجًا كثيفًا صغيرًا إذا انطبق أي مما يلي.** هذه أحكام تحريرية مبنية على التقارير أعلاه."],
        items: [
          "**مجموع RAM وVRAM لديك أقل من الحجم المقيم للإصدار.** عندئذ تأتي الخبراء من SSD أثناء الاستخدام فتتعثر الإجابات.",
          "**لديك 8 GB RAM وبلا بطاقة رسومات.** حتى أصغر إصدارات Qwen4 تذكر 10 إلى 11 GB.",
          "**تحتاج إجابات سريعة عن أسئلة قصيرة.** تأخيرات التحميل وأول إجابة تُفضّل نموذجًا يقيم كاملًا في الذاكرة.",
          "**برامج أخرى تنافس على الذاكرة.** في أحد التقارير تسبب متصفح يستخدم قدرًا قليلًا من VRAM في هبوط إلى نحو 5 tok/s.",
          "**بيئة التشغيل لديك قديمة.** المعماريات الجديدة تحتاج إصدارات حديثة؛ ولم يستطع كاتب note.com تأكيد دعم Ollama في إصداره.",
          "**مساحة القرص ضيقة.** ملفات 4 بت بحجم 32 إلى 37 GB، وإصدارات 8 بت تصل إلى 62 GB."
        ]
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يمكن تشغيل Qwen4-35B-A3B بذاكرة 16 GB؟",
            a: "ليس بدقة 4 بت حيث الملفات 32 إلى 37 GB. تذكر Unsloth أن إصدارات 2 بت تحتاج 12 إلى 16 GB من RAM وVRAM معًا مع الجدول على SSD، وتبلغ عن دقة 93.8 إلى 94.7% لـ UD-IQ2_XS وUD-IQ2_S مقابل 95.3% لـ BF16 في اختبارها الخاص. لم نختبر ذلك، فجرّب نموذجًا صغيرًا أولًا."
          },
          {
            q: "هل يوفّر MoE الذاكرة؟",
            a: "لا. نموذج MoE يستخدم معاملات أقل لكل رمز، فيوفّر الحوسبة وعرض النطاق، لكن كل الخبراء يجب أن تبقى مخزنة في VRAM أو RAM أو على القرص. يفعّل Qwen4-35B-A3B ما قدره 3B معاملًا لكنه يضم 35B بالإضافة إلى جدول بحث بحجم 20B."
          },
          {
            q: "أي تكميم أختار؟",
            a: "اختر أكبر إصدار يترك هامشًا للسياق، وفضّل 4 بت عندما يتسع. تختلف الجودة حسب الإصدار لا حسب عدد البتات وحده: في اختبار Unsloth تفوق UD-IQ3_XXS (94.8%) على UD-Q3_K_XL الأكبر (94.0%). اعتبر الفروق بنحو نقطة واحدة تعادلًا."
          },
          {
            q: "هل يستحق نموذج MoE العناء بلا بطاقة رسومات؟",
            a: "عادةً لا مع 8 GB RAM. شغّل أحد التقارير Qwen4-35B-A3B بكل الخبراء في 32 GB RAM بنحو 20 رمزًا في الثانية، لكنه ظل يستخدم بطاقة رسومات 8 GB للطبقات الأخرى؛ ولم نجد تقريرًا بمعالج فقط. بلا RAM كافية يكون النموذج الكثيف الصغير الخيار الأكثر أمانًا."
          },
          {
            q: "ما الفرق بين VRAM وRAM النظام والذاكرة الموحدة؟",
            a: "VRAM على بطاقة الرسومات، وRAM النظام هي الذاكرة الرئيسية للحاسوب، والذاكرة الموحدة مجموعة واحدة مشتركة في معالجات Apple. لا تجمعها ولا تبدّلها في ذهنك: Mac بذاكرة 16 GB يجب أن يستوعب macOS أيضًا، أما بطاقة 16 GB فتحمل النموذج وذاكرته المؤقتة فقط."
          },
          {
            q: "لماذا يحتاج تنزيل 36 GB إلى نحو 22 GB فقط في الذاكرة؟",
            a: "جزء من Qwen4 جدول بحث يُقرأ عند الطلب ويمكن أن يبقى على SSD. يذكر جدول Q4_K_M من ggml-org، كما نقله أحد المستخدمين، ملفًا بحجم 36.0 GB مع 21.9 GB مقيمة. الرقم يشمل RAM وVRAM معًا، لا ذاكرة الرسومات وحدها."
          },
          {
            q: "كم من السياق يمكنني استخدامه؟",
            a: "يعتمد على الذاكرة المؤقتة التي تختلف بحسب المعمارية. يستخدم Qwen4 الانتباه المتناثر في 10 من 40 طبقة، وحسب أحد المستخدمين نحو 1.4 GB عند 128K رمز، لكنه وجد 96K هو الحد العملي مع 8 GB VRAM. اختبر الطول الذي تحتاجه وراقب الفيضان إلى الذاكرة المشتركة."
          },
          {
            q: "هل أختار نموذجًا كبيرًا مضغوطًا بدقة 2 بت أم صغيرًا بدقة 4 بت؟",
            a: "لم نجد مقارنة مستقلة. ابدأ بالنموذج الصغير بدقة 4 بت للمحادثة والكتابة، وجرّب الكبير للبرمجة إن كانت الأوامر تُحمَّل بسرعة. قيّم الاثنين بأوامرك أنت لا بلوحة ترتيب."
          }
        ]
      },
      method: {
        id: "method",
        title: "كيف تم التحقق من هذه الصفحة",
        content: [
          "**يحمل كل صف أحد ثلاثة تصنيفات.** المواصفات الرسمية تعني بطاقة نموذج أو قائمة ملفات من الجهة الناشرة قُرئت في 29 ديسمبر 2026. تقرير المستخدم يعني إعداد شخص معروف الاسم أو اختبار أجرته جهة التكميم نفسها. التقدير التحريري يعني استنتاج PromptQuorum من هذه الحقائق. الصف بلا مصدر يُوسَم بأنه تقدير.",
          "**لم تختبر PromptQuorum هذه الإعدادات.** قرأنا الوثائق والتقارير فقط. غير متحقق منه: مقارنة جودة مستقلة ومباشرة بين MoE مضغوط ونموذج صغير؛ أي سرعة من المصدر الأول لـ Qwen4 على 16 GB أو 24 GB أو Mac بذاكرة 16 GB؛ سرعات النماذج الصغيرة؛ وحدة GPU المستخدمة في جدول الذاكرة المؤقتة لدى Unsloth. تذكر إحدى المدونات 3.8B معاملًا نشطًا لـ Qwen4 بينما تذكر بطاقة النموذج 3B؛ ونحن نتبع البطاقة."
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "رسمي: [بطاقة نموذج Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B) (أُنشئ المستودع في 3 ديسمبر 2026، Apache 2.0، حُدِّث في 7 ديسمبر 2026 لوحدة التنبؤ بعدة رموز).",
          "رسمي: بطاقات النماذج وقوائم GGUF لكل من [Qwen3.5-9B](https://huggingface.co/Qwen/Qwen3.5-9B) و[Qwen3.5-4B](https://huggingface.co/Qwen/Qwen3.5-4B) و[Qwen3.8-27B](https://huggingface.co/Qwen/Qwen3.8-27B) و[Gemma 4 26B A4B](https://huggingface.co/google/gemma-4-26B-A4B-it) (25.2B إجمالًا، 3.8B نشطة) و[Gemma 4 12B](https://huggingface.co/google/gemma-4-12B-it)، جميعها Apache 2.0، إضافة إلى [gpt-oss-20b](https://huggingface.co/openai/gpt-oss-20b).",
          "الجهة المطورة: [دليل Unsloth لـ Qwen4](https://unsloth.ai/docs/models/qwen4)، حُدِّث في 28 ديسمبر 2026، و[ملفات GGUF من Unsloth](https://huggingface.co/unsloth/Qwen4-35B-A3B-GGUF).",
          "تقارير المستخدمين: [Hamutetsu's Workshop، Qwen4 على 8 GB VRAM](https://hamutetublog.com/en/qwen4-35b-a3b-8gb-vram-llama-cpp/)؛ [note.com، nobukofu_dev، 6 ديسمبر 2026](https://note.com/nobukofu_dev/n/n7df7b15b57ce?hl=en)؛ [dev.to، أفضل LLM محلي لذاكرة 16 GB و8 GB](https://dev.to/llms_query/best-local-llm-for-16gb-vram-and-8gb-2026-picks-that-actually-fit-pk)، 17 ديسمبر 2026.",
          "أبحاث: [arXiv 2511.15015، Dynamic Expert Quantization](https://arxiv.org/abs/2511.15015) و[arXiv 2612.20436، تخصيص الدقة في نماذج MoE](https://arxiv.org/abs/2612.20436). قُرئت [مصفوفة قياسات Qwen4 على GitHub](https://github.com/lifeidle/Qwen4-35B-A3B-Benchmarks) لكنها لم تُستخدم، لأن كثيرًا من صفوفها من نسخ متفرعة وأوزان مشتقة."
        ]
      },
      related: {
        id: "related",
        title: "قراءات ذات صلة",
        items: [
          "[أفضل نماذج MoE للبرمجة محليًا](/ar/prompt-bites/best-moe-models-local-coding) لاختيار النموذج حسب مهمة البرمجة.",
          "[دليل عتاد نماذج LLM المحلية](/ar/local-llms/local-llm-hardware-guide) لاختيار الحاسوب.",
          "[كم VRAM يحتاج نموذج LLM محلي](/ar/local-llms/how-much-vram-local-llm) لحساب الذاكرة.",
          "[أسرع نماذج LLM محلية للحواسيب الضعيفة](/ar/local-llms/fastest-local-llms-low-end-pcs) للإعدادات التي تعتمد على المعالج فقط."
        ]
      }
    }
  },
  ko: {
    originalSource: "none",
    nugget: "none-found",
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-29",
    dateModified: "2026-12-29",
    last_full_refresh: "2026-12-29",
    next_refresh_due: "2027-06-29",
    current_models_mentioned: ["Qwen4-35B-A3B", "Qwen3.6-35B-A3B", "Qwen3.8-27B", "Qwen3.5-9B", "Qwen3.5-4B", "Gemma 4 12B", "Gemma 4 E4B", "Gemma 4 26B A4B", "gpt-oss-20b"],
    current_hardware_mentioned: ["RAM 8 GB", "RAM 16 GB(내장 그래픽)", "VRAM 8 GB + RAM 32 GB", "VRAM 16 GB", "VRAM 24 GB", "Apple 통합 메모리 16 GB"],
    theme: "Hardware & Performance",
    title: "크게 압축할까, 작고 날카롭게 갈까? 작은 컴퓨터를 위한 로컬 LLM(2026)",
    seoTitle: "작은 PC용 로컬 LLM: MoE냐 소형 모델이냐(2026)",
    metaDescription: "8·16·24 GB에 맞는 로컬 LLM 고르기: 실제 파일 크기가 담긴 시작 모델 표, MoE와 소형 모델 비교, 오프로딩 속도, 항목별 출처를 정리했습니다.",
    twitterDescription: "8·16·24 GB용 시작 모델, 실제 파일 크기와 보고된 속도. 모든 행에 출처와 분류를 표시했습니다.",
    intro: "메모리에 들어가는 가장 큰 모델이 곧 최선은 아닙니다. 이 가이드는 공식 파일 크기와 사용자 보고를 바탕으로 지금 가진 컴퓨터에 맞는 모델을 고르도록 돕고, 근거가 부족한 부분을 밝힙니다. PromptQuorum은 이 구성들을 테스트하지 않았습니다.",
    readTime: "11분 읽기",
    educationalLevel: "Intermediate",
    primaryTerm: "MoE vs small models on low memory",
    targetKeywords: ["16gb vram moe 모델 추천", "소형 moe 로컬", "로컬 llm 8gb vram", "로컬 llm 16gb ram", "qwen4 35b a3b 16gb", "moe 밀집 모델 비교 로컬 llm", "그래픽카드 없이 moe"],
    leadAnswerBlock: "**가장 빠른 메모리에 통째로 들어가는 소형 모델로 시작하고, RAM과 SSD가 충분하며 느린 로딩을 감수할 수 있을 때만 크게 양자화한 MoE(전문가 혼합) 모델로 넘어가십시오.** 들어가는 가장 큰 모델이 곧 최선은 아닙니다.",
    toc: [
      { label: "핵심 내용", anchor: "#tldr" },
      { label: "짧은 답", anchor: "#short-answer" },
      { label: "메모리 용량별 빠른 선택", anchor: "#glance" },
      { label: "컴퓨터별 시작 모델", anchor: "#hardware" },
      { label: "예시: 16 GB Mac", anchor: "#mac-scenario" },
      { label: "MoE는 모든 가중치의 메모리가 필요합니다", anchor: "#moe" },
      { label: "양자화: 비트 수보다 빌드", anchor: "#quantization" },
      { label: "오프로딩과 속도", anchor: "#speed" },
      { label: "크게 압축할까, 작고 날카롭게 갈까", anchor: "#compare" },
      { label: "보고된 구성과 출처", anchor: "#reports" },
      { label: "3단계 설정", anchor: "#setup" },
      { label: "MoE가 맞지 않는 경우", anchor: "#not-moe" },
      { label: "자주 묻는 질문", anchor: "#faq" },
      { label: "이 페이지의 확인 방법", anchor: "#method" },
      { label: "출처", anchor: "#sources" },
      { label: "함께 읽기", anchor: "#related" }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "작은 컴퓨터에서는 VRAM이나 RAM에 통째로 들어가는 9B~12B 모델이 안전한 시작점이고, Qwen4-35B-A3B 같은 35B MoE는 합산 16 GB 이상의 메모리와 SSD가 필요한 다음 단계입니다."
          },
          {
            type: "plain-terms",
            text: "MoE 모델은 단어마다 일부만 사용하지만 모든 부분을 어딘가에 저장해야 하므로, 절약되는 것은 속도이지 용량이 아닙니다."
          }
        ],
        items: [
          "**원칙:** 들어가는 가장 큰 모델이 곧 최선은 아닙니다. 속도, 컨텍스트 길이, 해당 비트 수에서의 품질도 함께 봐야 합니다.",
          "**메모리:** MoE 모델은 모든 가중치를 담을 공간이 필요합니다. Qwen4-35B-A3B는 토큰당 35B 중 3B 파라미터를 활성화하지만 4비트 파일은 32~37 GB입니다.",
          "**압축:** Unsloth는 2비트 빌드에 RAM과 VRAM 합산 12~16 GB가 필요하다고 안내하며, 11.5 GB 조회 테이블은 SSD에 둡니다. 이 크기에서의 품질은 빌드에 따라 달라집니다.",
          "**근거:** 직접 겪은 속도 보고로 읽은 것은 8 GB 그래픽카드 PC 두 대뿐이며, 전문가를 RAM에 두고 초당 약 22·27토큰이었습니다. 이 페이지의 내용은 PromptQuorum이 테스트한 것이 아닙니다.",
          "**작게 시작:** Qwen3.5-9B(Q4_K_M 5.68 GB)나 Gemma 4 12B(QAT 6.98 GB)는 대부분의 16 GB 시스템에서 컨텍스트용 여유를 남깁니다."
        ]
      },
      shortAnswer: {
        id: "short-answer",
        title: "들어가는 가장 큰 모델이 곧 최선은 아닙니다",
        content: [
          "**로딩되는지가 아니라 여유 있게 돌아가는지로 고르십시오.** 간신히 로딩되는 모델은 컨텍스트 공간이 없거나, 운영체제를 스왑으로 몰아가거나, 답변마다 디스크에서 가중치를 다시 읽을 수 있습니다.",
          "순서는 이렇습니다. 먼저 가장 빠른 메모리(그래픽카드는 VRAM, Mac은 통합 메모리, 그래픽카드가 없는 PC는 RAM)에 통째로 들어가는 소형 밀집 모델을 쓰고, 본인의 프롬프트로 속도를 재십시오. 그다음에 더 큰 MoE를 시도하되 소형 모델은 대비책으로 남겨 두십시오.",
          "이 페이지는 의사결정 가이드입니다. 코딩용 MoE 모델 목록과 메모리 구간은 [로컬 코딩용 MoE 모델 추천](/ko/prompt-bites/best-moe-models-local-coding)을 참고하십시오."
        ]
      },
      glance: {
        id: "glance",
        title: "메모리 용량별 빠른 선택",
        content: [
          "**내 컴퓨터를 찾아 가운데 열의 모델로 시작하고, 마지막 열은 시험 삼아 해 보는 선택지로 보십시오.** 크기, 제약, 출처는 아래의 상세 표에 있습니다."
        ],
        columns: ["내 컴퓨터", "먼저 사용", "다음에 시도"],
        rows: [
          { "내 컴퓨터": "RAM 합계 8 GB, GPU 없음", "먼저 사용": "Qwen3.5-4B", "다음에 시도": "Gemma 4 E4B" },
          { "내 컴퓨터": "RAM 16 GB, 내장 그래픽", "먼저 사용": "Qwen3.5-9B", "다음에 시도": "Gemma 4 12B" },
          { "내 컴퓨터": "통합 메모리 16 GB (Mac)", "먼저 사용": "Gemma 4 12B", "다음에 시도": "Qwen3.5-9B (Q8_0)" },
          { "내 컴퓨터": "VRAM 8 GB + RAM 32 GB", "먼저 사용": "Qwen3.5-9B", "다음에 시도": "Qwen4-35B-A3B (MoE 실험)" },
          { "내 컴퓨터": "VRAM 16 GB", "먼저 사용": "Gemma 4 12B", "다음에 시도": "Gemma 4 26B A4B" },
          { "내 컴퓨터": "VRAM 24 GB", "먼저 사용": "Qwen3.8-27B", "다음에 시도": "Qwen4-35B-A3B" }
        ],
        note: "아래 상세 표와 같은 선택입니다. 공식 파일 크기를 바탕으로 한 저희의 판단이며, 커뮤니티 보고는 보고 표에 표시해 두었습니다."
      },
      hardware: {
        id: "hardware",
        title: "컴퓨터별 시작 모델",
        content: [
          "**컴퓨터 유형마다 한 행씩, 안전한 시작과 다음 단계를 제시합니다.** VRAM은 그래픽카드의 메모리, 시스템 RAM은 PC의 주 메모리, 통합 메모리는 Mac에서 CPU와 GPU가 함께 쓰는 하나의 공간입니다. 이 수치들은 서로 바꿔 쓸 수 없습니다. 16 GB Mac은 16 GB 그래픽카드가 아닙니다."
        ],
        columns: ["내 컴퓨터", "안전한 시작", "다음 단계", "주된 제약", "근거"],
        rows: [
          { "내 컴퓨터": "RAM 합계 8 GB, GPU 없음", "안전한 시작": "Qwen3.5-4B Q4_K_M, 2.74 GB", "다음 단계": "Gemma 4 E4B QAT Q4_0, 5.15 GB", "주된 제약": "CPU 속도, 짧은 컨텍스트", "근거": "편집부 판단, 크기는 공식" },
          { "내 컴퓨터": "RAM 16 GB, 내장 그래픽", "안전한 시작": "Qwen3.5-9B Q4_K_M, 5.68 GB", "다음 단계": "Gemma 4 12B QAT Q4_0, 6.98 GB", "주된 제약": "RAM을 시스템과 공유", "근거": "편집부 판단, 크기는 공식" },
          { "내 컴퓨터": "VRAM 8 GB + RAM 32 GB", "안전한 시작": "Qwen3.5-9B Q4_K_M, 5.68 GB", "다음 단계": "Qwen4-35B-A3B UD-Q4_K_XL, 전문가는 RAM", "주된 제약": "SSD 읽기, RAM 사용량 증가", "근거": "다음 단계: 사용자 보고" },
          { "내 컴퓨터": "VRAM 16 GB", "안전한 시작": "Gemma 4 12B QAT Q4_0, 6.98 GB", "다음 단계": "Gemma 4 26B A4B QAT Q4_0, 14.44 GB", "주된 제약": "26B A4B는 컨텍스트 여유 적음", "근거": "편집부 판단, 크기는 공식" },
          { "내 컴퓨터": "VRAM 24 GB", "안전한 시작": "Qwen3.8-27B UD-Q4_K_M, 16.56 GB", "다음 단계": "Qwen4-35B-A3B UD-IQ4_XS, 테이블은 SSD", "주된 제약": "다음 단계: 다운로드 32 GB, 상주 20.5 GB", "근거": "다음 단계: 제공사 안내" },
          { "내 컴퓨터": "Apple 통합 메모리 16 GB", "안전한 시작": "Gemma 4 12B QAT Q4_0, 6.98 GB", "다음 단계": "Qwen3.5-9B Q8_0, 9.53 GB", "주된 제약": "macOS도 같은 16 GB 사용", "근거": "편집부 판단, 크기는 공식" }
        ],
        note: "크기는 2026년 12월 29일에 확인한 Hugging Face 파일 목록 기준입니다. 상주 메모리에는 컨텍스트 캐시와 실행 환경 오버헤드도 필요하므로 여유를 두십시오. PromptQuorum은 이 구성들을 테스트하지 않았습니다.",
        itemHeadings: true
      },
      scenario: {
        id: "mac-scenario",
        title: "예시: 16 GB Mac이 12B 모델로 시작하는 이유",
        content: [
          "**저희 견해로는 로컬 어시스턴트로 쓰는 16 GB Mac에는 대형 MoE 모델보다 12B 모델이 더 알맞습니다.** 이는 파일 크기를 바탕으로 한 편집상의 판단이며 속도 테스트가 아닙니다. 16 GB Mac에서 둘을 비교한 독립적인 자료는 찾지 못했습니다.",
          "크기가 이유를 설명합니다. Gemma 4 12B QAT는 6.98 GB이므로 공유되는 16 GB 중 약 9 GB가 macOS, 앱, 컨텍스트 캐시용으로 남습니다. Qwen4-35B-A3B의 4비트 파일은 32~37 GB이고, Unsloth가 제시하는 2비트 빌드도 조회 테이블을 SSD에 둔 상태에서 합계 12~16 GB의 메모리가 필요해 컴퓨터 거의 전체를 차지하게 됩니다.",
          "다음 순서로 시도하십시오. 먼저 12B 모델을 직접 만든 프롬프트로 실행하고 속도와 답변 품질을 기록합니다. 12B로 부족할 때만 강하게 압축한 MoE 빌드로 넘어가고, 12B 모델은 예비로 남겨 두십시오.",
          "**다음 단계:** 어떤 모델이 들어가는지는 [로컬 LLM에 필요한 VRAM](/ko/local-llms/how-much-vram-local-llm)에서, 컴퓨터 비교는 [로컬 LLM 하드웨어 가이드](/ko/local-llms/local-llm-hardware-guide)에서, 저사양 PC는 [저사양 PC용 가장 빠른 로컬 LLM](/ko/local-llms/fastest-local-llms-low-end-pcs)에서 확인하십시오."
        ]
      },
      moe: {
        id: "moe",
        title: "MoE는 활성 가중치만이 아니라 모든 가중치의 메모리가 필요합니다",
        content: [
          "**활성 파라미터는 토큰당 연산량을, 전체 파라미터는 저장 공간을 결정합니다.** [Qwen4-35B-A3B 모델 카드](https://huggingface.co/Qwen/Qwen4-35B-A3B)에는 35B 파라미터 중 3B 활성, 전문가 256개 중 토큰당 라우팅 8개와 공유 1개 사용, 20B의 n-gram 임베딩 테이블과 멀티 토큰 예측용 2B가 적혀 있습니다. 라이선스는 Apache 2.0입니다.",
          "라우터는 토큰마다 다른 전문가를 고르므로 어느 전문가든 언제든 필요할 수 있습니다. 따라서 모든 가중치에 접근할 수 있어야 하며, 위치는 VRAM, RAM, 또는 디스크에서의 메모리 매핑 중 하나입니다. 아래 단계로 내려갈수록 속도가 떨어집니다.",
          "n-gram 테이블은 전문가와 다르게 동작합니다. [Unsloth](https://unsloth.ai/docs/models/qwen4)는 Qwen4가 이를 SSD에 두며 자사 도구가 자동으로 SSD로 옮겨 RAM과 VRAM 사용량을 30% 넘게 줄인다고 설명합니다. 다운로드가 약 36 GB여도 상주 메모리는 약 22 GB면 되는 이유입니다. [ggml-org의 Q4_K_M 표](https://huggingface.co/ggml-org/Qwen4-35B-A3B-GGUF)를 [한 사용자](https://note.com/nobukofu_dev/n/n7df7b15b57ce?hl=en)가 인용한 바에 따르면 파일 36.0 GB에 상주 21.9 GB입니다.",
          "처음에는 메모리가 넉넉해 보일 수도 있습니다. 같은 사용자는 여유 RAM이 로딩 직후 26.4 GB에서 긴 생성을 두 번 한 뒤 8.4 GB로 줄어드는 것을 측정했습니다. 전문가가 필요할 때 파일에서 읽히기 때문입니다."
        ],
        note: "분류: 모델 수치는 공식 사양이고, 상주 메모리 수치는 사용자 보고입니다. 22 GB는 RAM과 VRAM의 합이며 그래픽 메모리만의 값이 아닙니다."
      },
      quantization: {
        id: "quantization",
        title: "양자화: 비트 수보다 구체적인 빌드가 더 중요합니다",
        content: [
          "**같은 비트 표기라도 빌드에 따라 크기와 품질이 다를 수 있습니다.** Bartowski의 IQ2_M 파일은 25.52 GB, Unsloth의 UD-IQ2_M은 26.6 GB이고, Unsloth 자체 테스트에서는 더 큰 UD-Q3_K_XL보다 UD-IQ3_XXS가 높은 점수를 받았습니다. 빌드는 민감한 층을 더 높은 정밀도로 유지하므로 숫자가 아니라 빌드를 평가하십시오.",
          "Unsloth는 Qwen4 빌드를 문항 300개, 문항당 샘플 4개(GSM8K, MATH-500, CRUXEval-O, MMLU-Pro)로 테스트했으며 BF16 원본은 95.3%라고 보고합니다. 인접한 빌드 사이의 약 1점 차이는 이런 테스트의 오차 범위 안이므로 동률로 보십시오."
        ],
        columns: ["빌드(Unsloth)", "다운로드", "상주*", "정확도**", "Top-1 일치"],
        rows: [
          { "빌드(Unsloth)": "UD-IQ1_S(1비트)", "다운로드": "21.3 GB", "상주*": "9.8 GB", "정확도**": "89.6%", "Top-1 일치": "80.1%" },
          { "빌드(Unsloth)": "UD-IQ2_XS(2비트)", "다운로드": "24.5 GB", "상주*": "13.0 GB", "정확도**": "93.8%", "Top-1 일치": "85.4%" },
          { "빌드(Unsloth)": "UD-IQ2_S(2비트)", "다운로드": "25.5 GB", "상주*": "14.0 GB", "정확도**": "94.7%", "Top-1 일치": "86.8%" },
          { "빌드(Unsloth)": "UD-IQ3_XXS(3비트)", "다운로드": "28.7 GB", "상주*": "17.2 GB", "정확도**": "94.8%", "Top-1 일치": "90.0%" },
          { "빌드(Unsloth)": "UD-Q3_K_XL(3비트)", "다운로드": "30.9 GB", "상주*": "19.4 GB", "정확도**": "94.0%", "Top-1 일치": "91.4%" },
          { "빌드(Unsloth)": "UD-IQ4_XS(4비트)", "다운로드": "32.0 GB", "상주*": "20.5 GB", "정확도**": "95.2%", "Top-1 일치": "91.8%" },
          { "빌드(Unsloth)": "UD-Q4_K_XL(4비트)", "다운로드": "36.2 GB", "상주*": "24.7 GB", "정확도**": "95.0%", "Top-1 일치": "93.2%" }
        ],
        note: "*조회 테이블을 디스크에 둔 경우의 가중치. **제공사가 자체 300문항 테스트에서 보고한 정확도이며 BF16은 95.3%입니다. Top-1 일치는 BF16과 같은 다음 토큰을 고르는 빈도입니다. 분류: 양자화 제작자의 자체 보고이며 독립 검증이 아닙니다. 혼합 2비트 연구로는 [arXiv 2612.20436](https://arxiv.org/abs/2612.20436)이 있으며, 특수한 정밀도 배분 방식으로 MoE 모델 세 가지에서 평균 정확도 하락이 3점 미만이라고 보고하지만, GGUF 파일을 내려받아 쓰는 것과는 다른 방법입니다.",
        itemHeadings: true
      },
      speed: {
        id: "speed",
        title: "오프로딩은 병목을 연산에서 메모리로 옮깁니다",
        content: [
          "**속도를 나타내는 지표는 다섯 가지이며, 오프로딩은 지표마다 다르게 영향을 줍니다.** 로딩 시간은 디스크에서 파일을 읽는 시간입니다. 첫 토큰까지의 시간은 대부분 프롬프트 처리, 즉 입력을 읽는 속도입니다. 생성 속도는 새 토큰이 나오는 빠르기이며 주로 메모리 대역폭에 제한됩니다. 토큰마다 활성 가중치를 읽으므로 메모리가 느리면 출력도 느립니다. CPU/GPU 분할은 어떤 가중치를 어느 메모리에 둘지 정합니다.",
          "활성 파라미터가 적다고 해서 작은 컴퓨터에서 반드시 빠른 것은 아닙니다. [단일 GPU에서 MoE를 서빙하는 연구 시스템](https://arxiv.org/abs/2511.15015)은 많은 전문가가 사용될 때 오프로딩이 전문가 로딩 비용을 핵심 경로에서 치르게 된다고 설명하며, 아래 보고들도 같은 효과를 보여 줍니다."
        ],
        items: [
          "**로딩:** 8 GB GPU와 32 GB RAM 환경에서 [Hamutetsu의 보고](https://hamutetublog.com/en/qwen4-35b-a3b-8gb-vram-llama-cpp/)에 따르면 서버는 약 20초 만에 준비됐지만, 가중치를 SSD에서 계속 읽느라 첫 답변에 수 분이 걸렸습니다(사용자 보고).",
          "**프롬프트 처리:** [note.com 사용자](https://note.com/nobukofu_dev/n/n7df7b15b57ce?hl=en)는 전문가를 RAM에 두고 초당 약 540토큰을 측정했습니다. 이 값으로 계산하면 20,000토큰 프롬프트에 약 37초가 걸립니다(편집부 계산).",
          "**컨텍스트:** Qwen4는 40개 층 중 10개 층에서만 희소 어텐션을 쓰므로 캐시가 작으며, 같은 사용자는 128K 토큰에서 약 1.4 GB로 계산했습니다. 128K 설정은 VRAM에 들어가는 것처럼 보였지만 실제로는 GPU 메모리가 공유 메모리로 넘쳐 로딩이 약 40% 느려졌고, 결국 96K로 정했습니다."
        ],
        columns: ["--n-cpu-moe", "VRAM 합계", "생성 속도"],
        rows: [
          { "--n-cpu-moe": "40(모든 전문가를 CPU에)", "VRAM 합계": "4.5 GB", "생성 속도": "약 20 tok/s" },
          { "--n-cpu-moe": "36", "VRAM 합계": "6.7 GB", "생성 속도": "약 22 tok/s" },
          { "--n-cpu-moe": "35", "VRAM 합계": "7.2 GB", "생성 속도": "약 21 tok/s" },
          { "--n-cpu-moe": "34", "VRAM 합계": "7.6~7.9 GB", "생성 속도": "5~23 tok/s" }
        ],
        note: "사용자 보고: RTX 2080 SUPER 8 GB, RAM 32 GB, llama.cpp b13145, UD-Q4_K_XL, Hamutetsu, 2026년 12월 29일 확인. 모든 전문가를 GPU 쪽으로 옮겨도 향상은 약 10%였고, 34에서는 브라우저가 VRAM을 조금 쓰는 것만으로 공유 메모리로 넘쳐 속도가 약 5 tok/s로 떨어졌습니다.",
        itemHeadings: true
      },
      compare: {
        id: "compare",
        title: "크게 압축할지 작고 날카롭게 갈지는 작업에 따라 다릅니다",
        content: [
          "**모든 경우의 승자는 없으며, 압축한 35B MoE와 9B~12B 모델을 같은 하드웨어에서 비교한 독립 테스트는 찾지 못했습니다.** 표는 시작 시의 경향과 근거의 강도를 보여 줍니다."
        ],
        columns: ["작업", "경향", "이유", "근거"],
        rows: [
          { "작업": "대화", "경향": "작고 날카롭게", "이유": "빠른 응답이 중요, 9B~12B면 대체로 충분", "근거": "편집부 판단" },
          { "작업": "글쓰기", "경향": "작은 모델 먼저, 문체가 부족하면 큰 모델", "이유": "긴 출력은 꾸준한 속도가 유리", "근거": "편집부 판단" },
          { "작업": "코딩", "경향": "큰 모델, 프롬프트가 빨리 로딩될 때", "이유": "제공사 점수는 35B MoE가 우세", "근거": "제공사 주장뿐" },
          { "작업": "에이전트", "경향": "프롬프트 처리가 빠를 때만 큰 모델", "이유": "긴 컨텍스트, 많은 도구 호출", "근거": "편집부 판단, 근거 빈약" }
        ],
        note: "Unsloth는 Qwen4-35B-A3B가 DeepSWE v1.1에서 61.8, Terminal-Bench 4.1에서 21.2라고 보고합니다. 같은 조건의 소형 모델 수치는 찾지 못했습니다. 또한 Qwen4 모델 카드는 추론 강도를 낮추면 여러 턴의 에이전트 작업에서 전체 소요 시간이 늘 수 있다고 경고합니다.",
        itemHeadings: true
      },
      reports: {
        id: "reports",
        title: "보고된 구성과 출처",
        content: [
          "**각 행은 빌드, 크기, 조건이 담긴 하나의 보고입니다.** PromptQuorum은 어느 실행도 재현하지 않았습니다. 속도는 한 대의 결과이므로 여러분의 하드웨어에서는 다를 수 있습니다."
        ],
        columns: ["구성", "빌드와 크기", "실행 환경과 오프로딩", "보고된 속도", "출처·날짜·분류"],
        rows: [
          {
            "구성": "VRAM 8 GB, RAM 32 GB, RTX 2080 SUPER",
            "빌드와 크기": "Qwen4-35B-A3B UD-Q4_K_XL, 보고상 33.75 GB(현재 목록은 36.6 GB)",
            "실행 환경과 오프로딩": "llama.cpp b13145, 전문가 36개 층을 CPU에, 컨텍스트 16K, RAM 약 20 GB 사용",
            "보고된 속도": "약 22 tok/s, VRAM 6.7 GB",
            "출처·날짜·분류": "[Hamutetsu](https://hamutetublog.com/en/qwen4-35b-a3b-8gb-vram-llama-cpp/), 2026년 12월, 사용자 보고"
          },
          {
            "구성": "VRAM 8 GB(RTX 5060), RAM 48 GB",
            "빌드와 크기": "Qwen4-35B-A3B Q4_K_M, 파일 36.0 GB, 상주 21.9 GB",
            "실행 환경과 오프로딩": "llama.cpp b12974, 모든 전문가를 RAM에, 컨텍스트 96K",
            "보고된 속도": "약 27 tok/s, 프롬프트 약 540 tok/s",
            "출처·날짜·분류": "[note.com](https://note.com/nobukofu_dev/n/n7df7b15b57ce?hl=en), 2026년 12월 6일, 사용자 보고"
          },
          {
            "구성": "VRAM 16 GB와 24 GB GPU",
            "빌드와 크기": "Qwen4-35B-A3B UD-IQ2_S(25.5 GB)와 UD-IQ4_XS(32.0 GB)",
            "실행 환경과 오프로딩": "Unsloth Desktop 또는 llama.cpp, 테이블은 SSD, 전문가 캐시 옵션",
            "보고된 속도": "디코드 127 대 70 tok/s(16 GB), 131~138 대 69~72(24 GB)",
            "출처·날짜·분류": "[Unsloth](https://unsloth.ai/docs/models/qwen4), 2026년 12월 28일, 제공사 보고(GPU 모델 미기재)"
          },
          {
            "구성": "Mac M5 Max, 128 GB",
            "빌드와 크기": "Qwen4-35B-A3B MLX 4비트, 34.0 GB, 최대 35.0 GB",
            "실행 환경과 오프로딩": "mlx-lm, 오프로딩 없음, 텍스트 전용",
            "보고된 속도": "512토큰 프롬프트에서 디코드 75 tok/s",
            "출처·날짜·분류": "[Unsloth](https://unsloth.ai/docs/models/qwen4), 2026년 12월 28일, 제공사 보고. 16 GB Mac에는 들어가지 않습니다"
          },
          {
            "구성": "VRAM 8 GB와 16 GB GPU, 소형 모델",
            "빌드와 크기": "Qwen3.5-9B Q4_K_M 5.68 GB, Gemma 4 12B QAT 6.98 GB, Gemma 4 26B A4B QAT 14.44 GB",
            "실행 환경과 오프로딩": "llama.cpp 호환 GGUF, 앞의 둘은 오프로딩 불필요",
            "보고된 속도": "찾지 못함",
            "출처·날짜·분류": "파일 크기는 [Hugging Face](https://huggingface.co/google/gemma-4-12B-it-qat-q4_0-gguf), 2026년 12월 29일, 공식. 선정은 [dev.to](https://dev.to/llms_query/best-local-llm-for-16gb-vram-and-8gb-2026-picks-that-actually-fit-pk), 2026년 12월 17일, 사용자 보고"
          }
        ],
        note: "소형 모델의 캐시 추정은 dev.to 저자의 값으로, 32K 토큰과 16비트 캐시 기준 gpt-oss-20b 약 0.8 GB, Gemma 4 12B와 26B A4B 약 0.9 GB, Qwen3.5-9B 약 1.1 GB입니다. 추정치이며 실측이 아닙니다.",
        itemHeadings: true
      },
      setup: {
        id: "setup",
        title: "맞는 구성을 위한 3단계",
        content: ["**재고, 작게 시작하고, 단계적으로 올리십시오.** 이 단계는 편집부 판단이며 위 출처에 문서화된 옵션을 사용합니다."],
        numberedItems: [
          { title: "세 가지 메모리 수치를 적어 둡니다", whyItMatters: "VRAM, 시스템 RAM, 통합 메모리는 서로 다른 공간입니다. 운영체제와 다른 앱이 쓰는 양을 빼고, 남은 양을 파일 크기와 컨텍스트 캐시의 합과 비교하십시오." },
          { title: "먼저 소형 모델을 돌리고 속도를 기록합니다", whyItMatters: "Qwen3.5-9B Q4_K_M처럼 5~7 GB인 모델은 본인 프롬프트에서의 속도와 품질 기준이 되며, 대비책으로도 남습니다." },
          { title: "MoE 빌드로 올리고 메모리를 지켜봅니다", whyItMatters: "최신 llama.cpp를 사용하십시오. Unsloth에 따르면 Qwen4 지원은 풀 리퀘스트 33626 이후 메인라인에 있습니다. 여유를 남기십시오. 사용 중 여유 RAM이 줄 수 있고, GPU 공유 메모리로 넘치면 생성 속도가 크게 떨어집니다." }
        ],
        codeBlock: "llama-server -m Qwen4-35B-A3B-UD-Q4_K_XL-00001-of-00002.gguf --load-mode mmap --lazy-mode on -ot per_layer_token_embd=CPU -ngl 99 --n-cpu-moe 36 -c 16384 --jinja",
        codeLanguage: "bash",
        note: "VRAM 8 GB와 RAM 32 GB용으로 Hamutetsu의 보고에 나온 예시입니다. --n-cpu-moe를 낮추면 더 많은 전문가가 GPU에 올라가며, 속도가 떨어지면 40 쪽으로 올리십시오."
      },
      notMoe: {
        id: "not-moe",
        title: "MoE가 맞지 않는 경우",
        content: ["**다음 중 하나라도 해당하면 소형 밀집 모델을 고르십시오.** 위 보고를 바탕으로 한 편집부 판단입니다."],
        items: [
          "**RAM과 VRAM의 합이 빌드의 상주 크기보다 작은 경우.** 사용 중 전문가가 SSD에서 읽혀 응답이 끊깁니다.",
          "**RAM이 8 GB이고 그래픽카드가 없는 경우.** Qwen4의 가장 작은 빌드도 10~11 GB를 안내합니다.",
          "**짧은 질문에 빠른 답이 필요한 경우.** 로딩과 첫 답변의 지연은 통째로 메모리에 올라가는 모델에 유리합니다.",
          "**다른 프로그램과 메모리를 다투는 경우.** 한 보고에서는 브라우저가 VRAM을 조금 쓰는 것만으로 속도가 약 5 tok/s로 떨어졌습니다.",
          "**실행 환경이 오래된 경우.** 새 아키텍처는 최신 빌드가 필요하며, note.com 저자는 자신의 버전에서 Ollama 지원을 확인하지 못했습니다.",
          "**디스크 공간이 부족한 경우.** 4비트 파일은 32~37 GB, 8비트 빌드는 62 GB에 이릅니다."
        ]
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Qwen4-35B-A3B를 16 GB에서 실행할 수 있나요?",
            a: "4비트로는 어렵습니다. 파일이 32~37 GB입니다. Unsloth는 테이블을 SSD에 두는 조건에서 2비트 빌드가 RAM과 VRAM 합산 12~16 GB라고 안내하며, 자체 테스트에서 UD-IQ2_XS와 UD-IQ2_S가 93.8~94.7%(BF16은 95.3%)라고 보고합니다. 저희는 테스트하지 않았으므로 먼저 소형 모델을 써 보십시오."
          },
          {
            q: "MoE는 메모리를 절약하나요?",
            a: "아닙니다. MoE 모델은 토큰당 쓰는 파라미터가 적어 연산량과 대역폭은 줄지만, 모든 전문가를 VRAM, RAM, 디스크 중 어딘가에 저장해야 합니다. Qwen4-35B-A3B는 3B를 활성화하지만 35B에 더해 20B의 조회 테이블을 가지고 있습니다."
          },
          {
            q: "어떤 양자화를 선택해야 하나요?",
            a: "컨텍스트 여유가 남는 가장 큰 빌드를 고르고, 들어간다면 4비트를 우선하십시오. 품질은 비트 수만이 아니라 빌드에 따라 달라지며, Unsloth 테스트에서는 더 큰 UD-Q3_K_XL(94.0%)보다 UD-IQ3_XXS(94.8%)가 높았습니다. 약 1점 차이는 동률로 보십시오."
          },
          {
            q: "그래픽카드 없이도 MoE 모델을 쓸 가치가 있나요?",
            a: "RAM 8 GB에서는 대체로 아닙니다. 한 보고는 32 GB RAM에 모든 전문가를 두고 초당 약 20토큰으로 Qwen4-35B-A3B를 실행했지만, 나머지 층에는 8 GB 그래픽카드를 사용했습니다. CPU만 쓴 보고는 찾지 못했습니다. RAM이 부족하면 소형 밀집 모델이 더 안전합니다."
          },
          {
            q: "VRAM, 시스템 RAM, 통합 메모리는 어떻게 다른가요?",
            a: "VRAM은 그래픽카드에 있고, 시스템 RAM은 PC의 주 메모리이며, 통합 메모리는 Apple 실리콘에서 공유하는 하나의 공간입니다. 머릿속에서 더하거나 바꿔 생각하지 마십시오. 16 GB Mac은 macOS도 담아야 하고, 16 GB 카드는 모델과 캐시만 담습니다."
          },
          {
            q: "다운로드가 36 GB인데 메모리는 왜 약 22 GB면 되나요?",
            a: "Qwen4의 일부는 필요할 때 읽는 조회 테이블이며 SSD에 둘 수 있습니다. ggml-org의 Q4_K_M 표를 한 사용자가 인용한 바에 따르면 파일 36.0 GB에 상주 21.9 GB입니다. 이 수치는 RAM과 VRAM의 합이며 그래픽 메모리만이 아닙니다."
          },
          {
            q: "컨텍스트는 얼마나 쓸 수 있나요?",
            a: "아키텍처마다 다른 캐시에 달려 있습니다. Qwen4는 40개 층 중 10개 층에서만 희소 어텐션을 쓰며, 한 사용자는 128K 토큰에서 약 1.4 GB로 계산했지만 VRAM 8 GB에서는 96K가 실용 한계였습니다. 본인의 길이로 테스트하고 공유 메모리로 넘치는지 확인하십시오."
          },
          {
            q: "2비트로 압축한 큰 모델과 4비트 소형 모델 중 무엇을 고를까요?",
            a: "독립적인 비교는 찾지 못했습니다. 대화와 글쓰기는 4비트 소형 모델로 시작하고, 코딩은 프롬프트가 빨리 로딩된다면 큰 모델도 시험해 보십시오. 순위표가 아니라 본인의 프롬프트로 둘 다 평가하십시오."
          }
        ]
      },
      method: {
        id: "method",
        title: "이 페이지의 확인 방법",
        content: [
          "**모든 행에는 세 가지 분류 중 하나가 붙어 있습니다.** 공식 사양은 게시자의 모델 카드나 파일 목록을 2026년 12월 29일에 확인한 것입니다. 사용자 보고는 실명 개인의 구성이나 양자화 제작자의 자체 테스트입니다. 편집부 판단은 그 사실들로부터 PromptQuorum이 도출한 추론입니다. 출처가 없는 행은 판단으로 표시했습니다.",
          "**PromptQuorum은 이 구성들을 테스트하지 않았습니다.** 문서와 보고만 읽었습니다. 확인하지 못한 것: 압축한 MoE와 소형 모델의 독립적인 직접 품질 비교, 16 GB·24 GB·16 GB Mac에서의 Qwen4 직접 속도 보고, 소형 모델의 속도, Unsloth 캐시 표에 쓰인 GPU. 한 블로그는 Qwen4의 활성 파라미터를 3.8B로 적었지만 모델 카드는 3B이며, 저희는 모델 카드를 따릅니다."
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "공식: [Qwen4-35B-A3B 모델 카드](https://huggingface.co/Qwen/Qwen4-35B-A3B)(저장소 생성 2026년 12월 3일, Apache 2.0, 멀티 토큰 예측 모듈로 2026년 12월 7일 갱신).",
          "공식: [Qwen3.5-9B](https://huggingface.co/Qwen/Qwen3.5-9B), [Qwen3.5-4B](https://huggingface.co/Qwen/Qwen3.5-4B), [Qwen3.8-27B](https://huggingface.co/Qwen/Qwen3.8-27B), [Gemma 4 26B A4B](https://huggingface.co/google/gemma-4-26B-A4B-it)(전체 25.2B, 활성 3.8B), [Gemma 4 12B](https://huggingface.co/google/gemma-4-12B-it)(모두 Apache 2.0)와 [gpt-oss-20b](https://huggingface.co/openai/gpt-oss-20b)의 모델 카드 및 GGUF 목록.",
          "제공사: [Unsloth의 Qwen4 가이드](https://unsloth.ai/docs/models/qwen4)(2026년 12월 28일 갱신)와 [Unsloth GGUF 파일](https://huggingface.co/unsloth/Qwen4-35B-A3B-GGUF).",
          "사용자 보고: [Hamutetsu's Workshop, VRAM 8 GB에서 Qwen4](https://hamutetublog.com/en/qwen4-35b-a3b-8gb-vram-llama-cpp/), [note.com, nobukofu_dev, 2026년 12월 6일](https://note.com/nobukofu_dev/n/n7df7b15b57ce?hl=en), [dev.to, 16 GB와 8 GB용 로컬 LLM](https://dev.to/llms_query/best-local-llm-for-16gb-vram-and-8gb-2026-picks-that-actually-fit-pk)(2026년 12월 17일).",
          "연구: [arXiv 2511.15015, Dynamic Expert Quantization](https://arxiv.org/abs/2511.15015)와 [arXiv 2612.20436, MoE 모델의 정밀도 배분](https://arxiv.org/abs/2612.20436). [GitHub의 Qwen4 벤치마크 표](https://github.com/lifeidle/Qwen4-35B-A3B-Benchmarks)는 읽었으나, 많은 행이 포크와 파생 가중치에서 온 것이어서 사용하지 않았습니다."
        ]
      },
      related: {
        id: "related",
        title: "함께 읽기",
        items: [
          "[로컬 코딩용 MoE 모델 추천](/ko/prompt-bites/best-moe-models-local-coding): 코딩 작업별 모델 선택.",
          "[로컬 LLM 하드웨어 가이드](/ko/local-llms/local-llm-hardware-guide): 컴퓨터 선택에 참고하십시오.",
          "[로컬 LLM에 필요한 VRAM](/ko/local-llms/how-much-vram-local-llm): 메모리 계산 방법.",
          "[저사양 PC용 가장 빠른 로컬 LLM](/ko/local-llms/fastest-local-llms-low-end-pcs): CPU 전용 구성."
        ]
      }
    }
  },
};
