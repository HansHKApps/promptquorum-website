// Power Local LLM — Best Local AI Apps for Low-End PCs (8 GB RAM, No GPU)
// Slug: best-local-ai-app-low-end-pc
// All 9 locales authored (en/de/fr/ja/zh/es/pt/ar/ko).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    originalSource: 'none',
    nugget: 'none-found',
    publishDate: '2026-05-07',
    dateModified: '2026-12-26',
    last_full_refresh: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Easiest Desktop Apps',
    title: 'Best Local AI for Low-End PCs: 8 GB RAM and No-GPU Setups (2026)',
    seoTitle: 'Best Local AI for Low-End PCs: 8 GB RAM, No GPU (2026)',
    metaDescription:
      'Local AI for a low-end PC: apps and models that fit 8 GB RAM, how to run with no GPU, install routes, file sizes and CPU settings from maker docs.',
    twitterDescription:
      'Local AI on 8 GB RAM and no GPU: which apps run, which models fit and which settings help, checked against the makers\' own docs.',
    current_models_mentioned: [
      'Phi-4 Mini',
      'Llama 3.2 3B',
      'Llama 3.2 1B',
      'SmolLM 2 1.7B',
      'Qwen3.5 4B',
      'Granite 4.1 3B',
      'Ministral 3 3B',
      'Gemma 4 E2B',
    ],
    current_hardware_mentioned: [
      '8 GB RAM, no discrete GPU',
      'x64 CPU with AVX2 (Intel Haswell or newer, AMD Excavator or newer) or ARM64 CPU',
      'Intel Mac (x86, macOS 14+)',
      'Apple Silicon Mac (M1 or newer)',
    ],
    audience:
      'Owners of older or budget PCs with 8 GB RAM and no discrete GPU choosing their first local AI app.',
    readTime: '13 min read',
    educationalLevel: 'Beginner',
    primaryTerm: 'local AI on low-end PC',
    targetKeywords: [
      'local ai for low end pc',
      'low end local ai',
      'local ai without gpu',
      'local ai 8gb ram',
      'local llm for low end pc',
    ],
    intro:
      'For other setups, see the best local AI apps for [Windows](/power-local-llm/best-local-ai-apps-for-windows), [Linux](/power-local-llm/best-local-ai-apps-for-linux), [Raspberry Pi](/power-local-llm/best-local-ai-apps-for-raspberry-pi) and [apps you can use at no cost](/power-local-llm/best-free-open-source-local-ai-apps).',
    leadAnswerBlock:
      '**On 8 GB RAM with no GPU, install Jan for a point-and-click app or Ollama for the terminal, and pick a model of about 3B parameters or smaller. [GPT4All](https://github.com/nomic-ai/gpt4all) has had no update since 27 May 2025 and may be unmaintained: check before relying on it.**',
    quickAnswerTop: {
      en: {
        question: 'Which local AI runs on 8 GB RAM with no GPU?',
        answer:
          'Jan and Ollama both run on the CPU alone. Jan is the point-and-click choice and lists 8 GB RAM as its Windows minimum; Ollama works from the terminal and names no fixed minimum. Choose a model of about 3B parameters or smaller, such as Llama 3.2 3B at 2.0 GB.',
        bullets: [
          'Jan: desktop app, 8 GB RAM minimum on Windows, needs an x64 CPU with AVX2 or an ARM64 CPU',
          'Ollama: terminal and desktop app, no fixed RAM minimum, MIT licence',
          'llama.cpp and llamafile: command-line options that run on the CPU',
          'GPT4All: no update since 27 May 2025, may be unmaintained',
          'Model files: Llama 3.2 1B 1.3 GB, Llama 3.2 3B 2.0 GB, Phi-4 Mini 2.5 GB',
        ],
        updatedDate: '2026-12-26',
      },
    },
    toc: [
      {
        label: 'Key Takeaways',
        anchor: '#key-takeaways',
      },
      {
        label: 'What Runs on a PC With 8 GB RAM',
        anchor: '#8gb-ram',
      },
      {
        label: 'How to Run Local AI With No GPU',
        anchor: '#no-gpu',
      },
      {
        label: 'Apps That Run on 8 GB RAM Without a GPU, Compared',
        anchor: '#comparison-table',
      },
      {
        label: 'Which App to Pick for Your PC',
        anchor: '#which-one',
      },
      {
        label: 'Models That Fit 8 GB RAM, With File Sizes',
        anchor: '#best-models',
      },
      {
        label: 'Settings That Help on a Low-End PC',
        anchor: '#settings',
      },
      {
        label: 'Integrated Graphics: Check Before You Rely on It',
        anchor: '#igpu',
      },
      {
        label: 'Common Mistakes on 8 GB, No-GPU PCs',
        anchor: '#mistakes',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: 'Related Reading',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**8 GB RAM:** [Jan](https://docs.jan.ai/desktop/install/windows) lists 8 GB RAM as its Windows minimum and [GPT4All](https://github.com/nomic-ai/gpt4all/blob/main/gpt4all-chat/system_requirements.md) lists 8 GB for 3B models. [Ollama](https://ollama.com) and llama.cpp name no fixed minimum, so the model file you pick sets the limit.',
          '**No GPU:** Ollama, Jan, llama.cpp, GPT4All and llamafile can all run on the CPU. On Windows, Jan needs an x64 CPU with AVX2 or an ARM64 CPU.',
          '**Start with Jan or Ollama.** Jan is the app to click through. Ollama is the terminal choice and runs on Windows, macOS and Linux; its [Windows installer](https://github.com/ollama/ollama/blob/main/docs/windows.mdx) needs no administrator rights and installs in your home folder by default.',
          '**Pick a model of about 3B parameters or smaller.** In the Ollama library Llama 3.2 3B is 2.0 GB and Granite 4.1 3B is 2.1 GB; Phi-4 Mini (3.8B, 2.5 GB) is slightly above that size.',
          '**GPT4All has had no update since 27 May 2025** (last release [v3.10.0](https://github.com/nomic-ai/gpt4all/releases/tag/v3.10.0), 25 February 2025), so it may be unmaintained. Treat it as a fallback.',
          '**No speed figures on this page**. PromptQuorum has not tested these apps on 8 GB hardware; measure your own PC with `ollama run <model> --verbose` or llama.cpp\'s `llama-bench`.',
          '**Avoid models whose files nearly fill your RAM.** Gemma 4 E4B starts at 6.6 GB in the Ollama library, which leaves little room on an 8 GB PC.',
        ],
      },
      ram8gb: {
        id: '8gb-ram',
        title: 'What Runs on a PC With 8 GB RAM',
        content:
          '**On 8 GB RAM, run a model of about 3 billion parameters or smaller, and keep its file well below 8 GB, because the operating system and your other programs need memory too.** The Ollama library lists the file size of every model, so you can check the fit before you download.',
        items: [
          '**What the makers say:** [Jan](https://docs.jan.ai/desktop/install/windows) lists 8 GB RAM as its Windows minimum (16 GB recommended). On a Mac, [Jan\'s docs](https://docs.jan.ai/desktop/install/mac) say 8 GB typically runs models up to 3B comfortably. [GPT4All](https://github.com/nomic-ai/gpt4all/blob/main/gpt4all-chat/system_requirements.md) lists 16 GB, or 8 GB for 3B models. [GreenCube](https://greencube.app) says it runs on Windows or Linux with 8 GB of RAM or more. Ollama and llama.cpp name no fixed RAM minimum.',
          '**Start with about 3B parameters or smaller.** In the Ollama library Llama 3.2 3B is 2.0 GB and Granite 4.1 3B is 2.1 GB; Phi-4 Mini (3.8B, 2.5 GB) is slightly above that size. The model table below lists more.',
          '**The file size is only part of the memory.** [Ollama\'s docs](https://github.com/ollama/ollama/blob/main/docs/context-length.mdx) say a larger context length increases the memory a model needs, and on machines with under 24 GiB of VRAM, which includes every PC in this guide, the default context is 4k tokens.',
          '**Check the fit before you download.** [Jan\'s model Hub](https://docs.jan.ai/desktop/manage-models) labels each model Fits, May be slow or Won\'t fit for your hardware.',
          '**Check it after loading.** In Ollama, `ollama ps` lists the loaded model with the processor in use and the context length.',
          '**Treat larger models as try-and-see.** By file size, Granite 4.1 8B is 5.3 GB, Ministral 3 8B is 6.0 GB and Gemma 4 E4B starts at 6.6 GB in the Ollama library, which takes most of an 8 GB PC before the operating system and context are counted.',
        ],
        callouts: [
          {
            type: 'note',
            text:
              'PromptQuorum has not tested these apps on 8 GB hardware, so this page gives no tokens-per-second figures. The settings section shows how to measure your own PC.',
          },
        ],
      },
      noGpu: {
        id: 'no-gpu',
        title: 'How to Run Local AI With No GPU',
        content:
          '**Every app in this guide can run on the CPU alone; no graphics card is required.** The work is choosing a small model and confirming that the app uses the CPU the way you expect.',
        items: [
          '**Ollama:** `ollama ps` shows the processor in use, and per the [Ollama FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) 100% CPU means the model was loaded entirely in system memory. On Intel Macs Ollama runs on the CPU only, per its [macOS docs](https://github.com/ollama/ollama/blob/main/docs/macos.mdx).',
          '**Jan:** its [docs](https://docs.jan.ai/desktop/manage-models) say the llama.cpp engine runs GGUF models for local inference on CPU or GPU. On Windows it needs an ARM64 CPU or an x64 CPU with AVX2, which means Intel Haswell (2013) or newer, or AMD Excavator (2015) or newer, per [Jan\'s Windows requirements](https://docs.jan.ai/desktop/install/windows).',
          '**llama.cpp:** download a prebuilt binary from the [releases page](https://github.com/ggml-org/llama.cpp/releases), or build it for the CPU with `cmake -B build` and `cmake --build build --config Release` as described in its [build guide](https://github.com/ggml-org/llama.cpp/blob/master/docs/build.md).',
          '**llamafile:** [Mozilla\'s llamafile](https://github.com/mozilla-ai/llamafile) packs a model and its runtime into one file that runs on most operating systems and CPU architectures with no installation. On Windows, only executables under 4 GB run.',
          '**GPT4All:** its [system requirements](https://github.com/nomic-ai/gpt4all/blob/main/gpt4all-chat/system_requirements.md) name the Intel Core i3-2100, Pentium 7505, Celeron 6305 and AMD FX-4100 as minimum CPUs.',
          '**Check for AVX2.** According to [Wikipedia](https://en.wikipedia.org/wiki/Advanced_Vector_Extensions), Intel Haswell (2013) and newer chips have AVX2 except Celeron and Pentium models, which gained it starting with Tiger Lake (2020). Look up your exact CPU model in the maker\'s specification.',
        ],
        callouts: [
          {
            type: 'tip',
            text:
              'If replies are too slow, switch to a smaller model before you change anything else. Llama 3.2 1B is 1.3 GB in the Ollama library.',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Apps That Run on 8 GB RAM Without a GPU, Compared',
        content:
          '**Five apps run on the CPU: Ollama, Jan, llama.cpp, GPT4All and llamafile.** The table uses each maker\'s hardware notes and the app\'s directory record, not speed tests. Latest GitHub releases, checked on 26 December 2026: Ollama [v0.40.26](https://github.com/ollama/ollama/releases/tag/v0.40.26) (24 December 2026), Jan [v0.8.8](https://github.com/janhq/jan/releases) (28 October 2026), llama.cpp [v1.2.0](https://github.com/ggml-org/llama.cpp/releases) (16 December 2026), GPT4All [v3.10.0](https://github.com/nomic-ai/gpt4all/releases/tag/v3.10.0) (25 February 2025; last code push 27 May 2025).',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text:
              'On 8 GB RAM with no GPU, Jan (point-and-click) and Ollama (terminal) are the two apps to start with, paired with a model of about 3B parameters or smaller.',
          },
          {
            type: 'plain-terms',
            text:
              'Install Jan or Ollama, download a small model such as Llama 3.2 3B (2.0 GB in the Ollama library) and ask a question. In Ollama that is `ollama run llama3.2:3b`. Jan labels each model Fits, May be slow or Won\'t fit for your hardware.',
          },
        ],
        callouts: [
          {
            type: 'note',
            text:
              'Macs: Jan needs Apple Silicon (M1 or newer) on macOS 13.6 or later and no longer supports Intel Macs. Ollama on macOS needs macOS 14 (Sonoma) or newer and runs on Apple M-series chips with GPU support, or on x86 Macs on the CPU only.',
          },
        ],
        columns: ['App', 'How you use it', 'Hardware note (maker docs)', 'Licence', 'Verdict'],
        rows: [
          {
            App: '[Ollama](https://ollama.com)',
            'How you use it': 'Terminal and desktop app',
            'Hardware note (maker docs)': 'Windows 10 22H2+, macOS 14+',
            Licence: 'MIT',
            Verdict: 'Pick first if you use a terminal',
          },
          {
            App: '[Jan](https://jan.ai)',
            'How you use it': 'Desktop app',
            'Hardware note (maker docs)': '8 GB RAM minimum, x64 AVX2 or ARM64 CPU',
            Licence: 'Apache 2.0 (variant)',
            Verdict: 'Pick first if you avoid terminals',
          },
          {
            App: '[llama.cpp](https://github.com/ggml-org/llama.cpp)',
            'How you use it': 'Command line',
            'Hardware note (maker docs)': 'CPU builds; the model sets RAM',
            Licence: 'MIT',
            Verdict: 'Most control, most manual',
          },
          {
            App: '[GPT4All](https://nomic.ai/gpt4all)',
            'How you use it': 'Desktop app',
            'Hardware note (maker docs)': '8 GB RAM for 3B models',
            Licence: 'MIT',
            Verdict: 'Fallback: no update since 27 May 2025',
          },
          {
            App: '[llamafile](https://github.com/mozilla-ai/llamafile)',
            'How you use it': 'One file; terminal chat or browser UI',
            'Hardware note (maker docs)': 'Runs without installation',
            Licence: 'Apache 2.0',
            Verdict: 'Portable; started from the command line',
          },
        ],
      },
      whichOne: {
        id: 'which-one',
        title: 'Which App to Pick for Your PC',
        content:
          '**Pick by whether you use a terminal and which system you run.** Use this shortcut:',
        columns: ['Your situation', 'Pick'],
        rows: [
          {
            'Your situation': 'Windows laptop, no terminal',
            Pick: 'Jan',
          },
          {
            'Your situation': 'Comfortable with a terminal',
            Pick: 'Ollama',
          },
          {
            'Your situation': 'Mac with Apple Silicon (M1 or newer)',
            Pick: 'Jan or Ollama',
          },
          {
            'Your situation': 'Intel Mac on macOS 14 or newer',
            Pick: 'Ollama (CPU only)',
          },
          {
            'Your situation': 'Linux, want full control of settings',
            Pick: 'llama.cpp',
          },
          {
            'Your situation': 'Windows work laptop without administrator rights',
            Pick: 'Ollama (Windows installer: no administrator rights)',
          },
          {
            'Your situation': 'PC where you can install nothing',
            Pick: 'llamafile (one file, no installation)',
          },
          {
            'Your situation': 'Windows or Linux PC, no model choice wanted',
            Pick: 'GreenCube (free; not tested by PromptQuorum)',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text:
              'When in doubt, start with Ollama if you use a terminal and with Jan if you do not. Both run on the CPU alone. On a PC managed by your employer, check its IT policy before you install or run any of these.',
          },
        ],
      },
      bestModels: {
        id: 'best-models',
        title: 'Models That Fit 8 GB RAM, With File Sizes',
        content:
          '**The sizes below are the download sizes listed in the Ollama library; leave room for the context length and your other programs.** A smaller quantisation means a smaller file: Phi-4 Mini is 2.5 GB at Q4_K_M, 4.1 GB at Q8_0 and 7.7 GB at FP16.',
        columns: ['Model', 'Ollama tag', 'File size', 'Context window'],
        rows: [
          {
            Model: 'Llama 3.2 1B',
            'Ollama tag': 'llama3.2:1b',
            'File size': '1.3 GB',
            'Context window': '128K',
          },
          {
            Model: 'Llama 3.2 3B',
            'Ollama tag': 'llama3.2:3b',
            'File size': '2.0 GB',
            'Context window': '128K',
          },
          {
            Model: 'Phi-4 Mini 3.8B',
            'Ollama tag': 'phi4-mini',
            'File size': '2.5 GB',
            'Context window': '128K',
          },
          {
            Model: 'SmolLM2 1.7B (Q8_0)',
            'Ollama tag': 'smollm2:1.7b',
            'File size': '1.8 GB',
            'Context window': '8K',
          },
          {
            Model: 'Qwen3.5 0.8B',
            'Ollama tag': 'qwen3.5:0.8b',
            'File size': 'from 1.2 GB',
            'Context window': '256K',
          },
          {
            Model: 'Qwen3.5 2B',
            'Ollama tag': 'qwen3.5:2b',
            'File size': 'from 2.7 GB',
            'Context window': '256K',
          },
          {
            Model: 'Qwen3.5 4B',
            'Ollama tag': 'qwen3.5:4b',
            'File size': 'from 3.3 GB',
            'Context window': '256K',
          },
          {
            Model: 'Granite 4.1 3B',
            'Ollama tag': 'granite4.1:3b',
            'File size': '2.1 GB',
            'Context window': '128K',
          },
          {
            Model: 'Ministral 3 3B',
            'Ollama tag': 'ministral-3:3b',
            'File size': '3.0 GB',
            'Context window': '256K',
          },
          {
            Model: 'Gemma 4 E2B',
            'Ollama tag': 'gemma4:e2b',
            'File size': '4.6 GB',
            'Context window': '128K',
          },
        ],
        items: [
          '**Ollama:** `ollama pull llama3.2:3b`, then `ollama run llama3.2:3b`. Add `--verbose` to show timings.',
          '**Jan:** open the Hub and check the Fits label, or paste a Hugging Face model ID or link. Jan can also import a GGUF file.',
          '**llama.cpp:** pass a GGUF file with `-m`, or pull one from Hugging Face with `-hf <user>/<model>`; the quantisation defaults to Q4_K_M.',
          '**SmolLM2 1.7B:** the default `smollm2:1.7b` tag is a Q8_0 build of 1.8 GB; the Q4_K_M build `smollm2:1.7b-instruct-q4_K_M` is 1.1 GB.',
          '**Licences:** the Hugging Face model cards for [Qwen3.5-4B](https://huggingface.co/Qwen/Qwen3.5-4B), [Granite 4.1 3B](https://huggingface.co/ibm-granite/granite-4.1-3b) and [Ministral 3 3B](https://huggingface.co/mistralai/Ministral-3-3B-Instruct-2512) list Apache 2.0.',
        ],
        callouts: [
          {
            type: 'warning',
            text:
              'PromptQuorum has not tested any of these models on 8 GB, CPU-only hardware and has not measured their speed. Sizes are from the Ollama library on 26 December 2026.',
          },
        ],
      },
      settings: {
        id: 'settings',
        title: 'Settings That Help on a Low-End PC',
        content:
          '**On 8 GB RAM without a GPU, context length and thread count are the two settings to check first.** Measure each change on your own PC.',
        items: [
          '**Context length.** On PCs with under 24 GiB of VRAM, Ollama defaults to 4k tokens. In the Ollama app, lower it with the slider in the settings. Without the app, start the server with `OLLAMA_CONTEXT_LENGTH=1024 ollama serve` (shell syntax; on Windows, set the environment variable for your user account as the [Ollama FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) describes, after quitting Ollama). In llama.cpp use `-c 1024`; its default of 0 takes the length from the model.',
          '**Threads.** llama.cpp sets the CPU thread count with `-t` and defaults to -1. Try a count equal to your physical cores and compare results.',
          '**KV cache type.** llama.cpp stores the KV cache as f16 by default. `-ctk q8_0 -ctv q8_0` selects the q8_0 type instead.',
          '**Measure instead of guessing.** `ollama run <model> --verbose` shows timings after each reply, and llama.cpp\'s [llama-bench](https://github.com/ggml-org/llama.cpp/tree/master/tools/llama-bench) reports speed in tokens per second for the thread count you choose.',
          '**Confirm the CPU path.** `ollama ps` shows how the loaded model is split between CPU and GPU.',
          '**Close other programs before you load a model.** Browsers and chat apps use memory the model could use.',
        ],
        callouts: [
          {
            type: 'tip',
            text:
              'Change one setting at a time and re-run the same prompt, so you can see which change helped.',
          },
        ],
      },
      igpu: {
        id: 'igpu',
        title: 'Integrated Graphics: Check Before You Rely on It',
        content:
          '**Treat integrated graphics as optional: confirm that the app actually uses it, and stay on the CPU if it does not.** PromptQuorum has not tested integrated-graphics offload.',
        items: [
          '**Apple Silicon:** per its [macOS docs](https://github.com/ollama/ollama/blob/main/docs/macos.mdx), Ollama supports CPU and GPU on Apple M-series chips. Jan on a Mac requires Apple Silicon (M1 or newer).',
          '**Intel Macs:** Ollama supports x86 Macs on the CPU only, on macOS 14 or newer.',
          '**Windows and Linux:** Ollama\'s [GPU page](https://github.com/ollama/ollama/blob/main/docs/gpu.mdx) covers NVIDIA cards, AMD cards through ROCm, and further GPUs through Vulkan. Look up your exact chip there before you expect GPU use.',
          '**Jan:** [its Windows requirements](https://docs.jan.ai/desktop/install/windows) list a GPU line of 6 GB VRAM minimum for NVIDIA, AMD or Intel Arc cards, and an ARM64 CPU or an x64 CPU with AVX2 for the CPU path.',
          '**How to check:** load a model, read the processor column of `ollama ps`, and compare the timings you measure on each setup.',
        ],
        callouts: [
          {
            type: 'tip',
            text:
              'An integrated GPU uses part of the system RAM, so it adds no memory capacity to a PC with 8 GB.',
          },
        ],
      },
      mistakes: {
        id: 'mistakes',
        title: 'Common Mistakes on 8 GB, No-GPU PCs',
        content:
          '**Five mistakes to avoid on an 8 GB PC without a GPU, each with a fix:**',
        items: [
          '**Loading a model whose file nearly fills your RAM.** The file is only part of what a running model needs. **Fix:** compare the file size with your RAM, look for Jan\'s Fits label and check `ollama ps` after loading.',
          '**Leaving the context length at the default.** Ollama starts at 4k tokens on PCs with under 24 GiB of VRAM. **Fix:** lower it in the Ollama app\'s settings, with `OLLAMA_CONTEXT_LENGTH` or with `-c` in llama.cpp, when you do not need long input.',
          '**Running many programs at once.** Browser tabs and chat apps compete with the model for memory. **Fix:** close them before you load a model.',
          '**Downloading Q8_0 or FP16 by default.** Phi-4 Mini is 2.5 GB at Q4_K_M and 4.1 GB at Q8_0. **Fix:** start with the smaller build and move up only if the replies are not good enough for your task.',
          '**Trusting a speed figure from another PC.** CPU, memory and model all change the result. **Fix:** measure your own PC with `--verbose` or `llama-bench`.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Which local AI runs on a PC with 8 GB RAM and no GPU?',
            a:
              'Jan and Ollama are the two to start with. Jan lists 8 GB RAM as its Windows minimum and is the no-terminal choice. Ollama names no fixed RAM minimum and works from the terminal. Pair either with a model of about 3B parameters or smaller, such as Llama 3.2 3B at 2.0 GB in the Ollama library. llama.cpp and llamafile are command-line options, and GPT4All has had no update since 27 May 2025.',
          },
          {
            q: 'Can I run local AI without a GPU?',
            a:
              'Yes. Ollama, Jan, llama.cpp, GPT4All and llamafile can all run on the CPU. Use a small model and check with `ollama ps` that it is loaded in system memory (100% CPU). On Windows, Jan needs an x64 CPU with AVX2 or an ARM64 CPU. PromptQuorum has not tested CPU-only speed, so measure your own PC with `--verbose` or `llama-bench`.',
          },
          {
            q: 'How much RAM do I need for local AI?',
            a:
              'It depends on the model. The makers list: Jan 8 GB on Windows, GPT4All 16 GB (8 GB for 3B models) and GreenCube 8 GB. Ollama and llama.cpp name no fixed minimum. A model file such as Phi-4 Mini (2.5 GB) has to fit in RAM next to your operating system, and a longer context length needs more memory.',
          },
          {
            q: 'Can I run local AI on 4 GB RAM?',
            a:
              'None of the apps above lists 4 GB as a supported setup: Jan, GPT4All and GreenCube name 8 GB as their lowest figure. Ollama and llama.cpp name no minimum, and the smallest models in the table are Qwen3.5 0.8B (from 1.2 GB) and Llama 3.2 1B (1.3 GB). Compare each file size with your free memory before you try.',
          },
          {
            q: 'Does an old Intel or AMD CPU work for local AI?',
            a:
              'It depends on AVX2. Jan on Windows needs an ARM64 CPU or an x64 CPU with AVX2, which means Intel Haswell (2013) or newer, or AMD Excavator (2015) or newer. [Wikipedia](https://en.wikipedia.org/wiki/Advanced_Vector_Extensions) lists Intel Celeron and Pentium models as exceptions that gained AVX2 starting with Tiger Lake (2020), so check your exact model. GPT4All names the Intel Core i3-2100, Pentium 7505, Celeron 6305 and AMD FX-4100 as minimum CPUs.',
          },
          {
            q: 'Is integrated graphics enough for local AI?',
            a:
              'Treat it as optional. Ollama supports Apple M-series GPUs on macOS and lists NVIDIA, AMD (ROCm) and Vulkan GPUs on Windows and Linux; Jan lists 6 GB VRAM minimum for NVIDIA, AMD or Intel Arc cards. Look up your chip in the [Ollama GPU docs](https://github.com/ollama/ollama/blob/main/docs/gpu.mdx), check `ollama ps` to see which processor runs the model, and stay on the CPU if the GPU is not used.',
          },
          {
            q: 'Does Windows 10 still work for local AI in 2026?',
            a:
              'Yes. Ollama needs Windows 10 22H2 or newer (Home or Pro) and Jan needs Windows 10 or newer. Microsoft ended support for Windows 10 on 14 October 2025, and its consumer [Extended Security Updates](https://www.microsoft.com/en-us/windows/extended-security-updates) program for enrolled PCs ends on 12 October 2027, so plan an upgrade or a Linux install for later.',
          },
          {
            q: 'Should I still install GPT4All in 2026?',
            a:
              'It installs, but its latest release is [v3.10.0](https://github.com/nomic-ai/gpt4all/releases/tag/v3.10.0) from 25 February 2025 and its last code push was on 27 May 2025. Without new releases, users get no released fixes, so treat GPT4All as possibly unmaintained and prefer Jan or Ollama on a PC you plan to keep using.',
          },
          {
            q: 'Does local AI run on an Intel Mac with 8 GB RAM?',
            a:
              'Possibly. Ollama supports Intel Macs on the CPU only: its [macOS requirements](https://github.com/ollama/ollama/blob/main/docs/macos.mdx) list macOS Sonoma (14) or newer on Apple M-series or x86 (CPU only), so an Intel Mac that cannot run macOS 14 is not covered. Jan no longer supports Intel-based Macs. llama.cpp can also be built on a Mac. PromptQuorum has not tested speeds on Intel Macs.',
          },
          {
            q: 'Which Ollama setting changes the context length?',
            a:
              'Use the context-length slider in the Ollama app\'s settings. Without the app, set `OLLAMA_CONTEXT_LENGTH` when you start the server, for example `OLLAMA_CONTEXT_LENGTH=1024 ollama serve`, as described in the [Ollama FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx). That form is shell syntax; on Windows, the FAQ describes setting environment variables for your user account in the Windows settings, after quitting Ollama. On PCs with under 24 GiB of VRAM the default is 4k tokens.',
          },
          {
            q: 'Which small models fit an 8 GB PC without a GPU?',
            a:
              'By file size in the [Ollama library](https://ollama.com/library): Llama 3.2 1B (1.3 GB), Llama 3.2 3B (2.0 GB), Granite 4.1 3B (2.1 GB), Phi-4 Mini (3.8B, 2.5 GB) and Ministral 3 3B (3.0 GB). Qwen3.5 4B (from 3.3 GB) is above the 3B guideline, and Gemma 4 E2B starts at 4.6 GB, which is tight. Start with one model and measure on your own PC.',
          },
          {
            q: 'Can I use a Chromebook or a Raspberry Pi for local AI?',
            a:
              'Chromebooks that offer Google\'s [Linux development environment](https://support.google.com/chromebook/answer/9145439) can run Linux tools in principle, but PromptQuorum has not tested local AI on a Chromebook. For the Raspberry Pi, see the [best local AI apps for Raspberry Pi](/power-local-llm/best-local-ai-apps-for-raspberry-pi).',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Best Local AI Apps for Windows](/power-local-llm/best-local-ai-apps-for-windows) — the pick for each job on a Windows PC.',
          '[Best Local AI Apps for Linux](/power-local-llm/best-local-ai-apps-for-linux) — how each app installs on a Linux desktop.',
          '[Best Local AI Apps for Raspberry Pi](/power-local-llm/best-local-ai-apps-for-raspberry-pi) — if your low-end machine is a single-board computer.',
          '[Best Local AI Apps at No Cost](/power-local-llm/best-free-open-source-local-ai-apps) — apps you can use without paying.',
          '[Best CPU-Only Local LLM](/local-llms/best-cpu-only-llm) — model-focused list for PCs without a graphics card.',
          '[Easiest Local AI App for Each OS: Windows, Mac, Linux Picks](/power-local-llm/easiest-local-ai-app-windows-mac-linux) — this guide picks one app per operating system.',
          '[Best Local LLM Apps for Android](/power-local-llm/best-local-llm-apps-android) — natural alternative for low-end users with a recent Android phone.',
          '[Replace Zapier With Local AI Agents](/power-local-llm/replace-zapier-with-local-ai-agents) — workflow automation with local AI agents.',
          '[LM Studio vs Jan vs GPT4All: Which Local AI App Wins](/power-local-llm/lm-studio-vs-jan-vs-gpt4all) — head-to-head if you also want to consider LM Studio.',
          '[Best Budget GPUs for Local LLMs](/local-llms/best-budget-gpus-local-llm) — when you are ready to upgrade out of CPU-only territory.',
          '[Local LLM Hardware Guide](/local-llms/local-llm-hardware-guide) — RAM, CPU and GPU trade-offs in detail.',
          '[Power Local LLM Hub](/power-local-llm) — full guide library for the cluster.',
          '[Best Laptops for Running Local LLMs: Buying Guide](/power-local-llm/best-laptop-for-local-llm) -- portable alternative to a full desktop setup for running LLMs',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Best Local AI for Low-End PCs: 8 GB RAM and No-GPU Setups (2026)',
      description:
        'Which local AI apps and models run on a PC with 8 GB RAM and no GPU: Ollama, Jan, llama.cpp, GPT4All and llamafile, with file sizes, install routes and CPU settings from maker docs.',
      datePublished: '2026-05-07',
      dateModified: '2026-12-26',
      author: {
        '@type': 'Person',
        name: 'Hans Kuepper',
        url: 'https://www.promptquorum.com/about',
      },
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
        logo: {
          '@type': 'ImageObject',
          url: 'https://www.promptquorum.com/logo.svg',
        },
      },
      proficiencyLevel: 'Beginner',
      about: [
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
        {
          '@type': 'Thing',
          name: 'GPT4All',
        },
        {
          '@type': 'Thing',
          name: 'Jan (local AI app)',
        },
        {
          '@type': 'Thing',
          name: 'llama.cpp',
        },
        {
          '@type': 'Thing',
          name: 'Phi-4 Mini',
        },
        {
          '@type': 'Thing',
          name: 'Local LLM on low-end PC',
        },
      ],
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Local AI apps for PCs with 8 GB RAM and no GPU',
      numberOfItems: 5,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Ollama',
          description:
            'Terminal and desktop app for Windows, macOS and Linux; no fixed RAM minimum; runs on the CPU; MIT licence.',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Jan',
          description:
            'Open-source desktop app; 8 GB RAM minimum on Windows; needs an ARM64 CPU or an x64 CPU with AVX2; labels each model Fits, May be slow or Won\'t fit.',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'llama.cpp',
          description:
            'Command-line engine with prebuilt binaries and CPU builds; the model file sets the RAM need; MIT licence.',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'GPT4All',
          description:
            'Desktop app that lists 8 GB RAM for 3B models; last release v3.10.0 (25 February 2025) and no update since 27 May 2025, so it may be unmaintained.',
        },
        {
          '@type': 'ListItem',
          position: 5,
          name: 'llamafile',
          description:
            'Single-file runner that needs no installation and runs on most CPU architectures; on Windows only executables under 4 GB run.',
        },
      ],
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      'itemListElement': [
        {
          '@type': 'ListItem',
          'position': 1,
          'name': 'Home',
          'item': 'https://www.promptquorum.com',
        },
        {
          '@type': 'ListItem',
          'position': 2,
          'name': 'Power Local LLM',
          'item': 'https://www.promptquorum.com/power-local-llm',
        },
        {
          '@type': 'ListItem',
          'position': 3,
          'name': 'Best Local AI Apps for Low-End PCs',
          'item': 'https://www.promptquorum.com/power-local-llm/best-local-ai-app-low-end-pc',
        },
      ],
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-26',
    last_full_refresh: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Easiest Desktop Apps',
    title:
      'Beste lokale KI für leistungsschwache PCs: 8 GB RAM und ohne GPU (2026)',
    seoTitle: 'Lokale KI ohne GPU: Beste Apps für PCs mit 8 GB RAM (2026)',
    metaDescription:
      'Lokale KI auf einem schwachen PC: Apps und Modelle für 8 GB RAM, Betrieb ohne GPU, Installation, Dateigrößen und CPU-Einstellungen laut Herstellerangaben.',
    twitterDescription:
      'Lokale KI mit 8 GB RAM und ohne GPU: welche Apps laufen, welche Modelle passen und welche Einstellungen helfen, geprüft an den Herstellerdokumenten.',
    current_models_mentioned: [
      'Phi-4 Mini',
      'Llama 3.2 3B',
      'Llama 3.2 1B',
      'SmolLM 2 1.7B',
      'Qwen3.5 4B',
      'Granite 4.1 3B',
      'Ministral 3 3B',
      'Gemma 4 E2B',
    ],
    current_hardware_mentioned: [
      '8 GB RAM, keine dedizierte GPU',
      'x64-CPU mit AVX2 (Intel Haswell oder neuer, AMD Excavator oder neuer) oder ARM64-CPU',
      'Intel-Mac (x86, macOS 14+)',
      'Apple-Silicon-Mac (M1 oder neuer)',
    ],
    audience:
      'Besitzer älterer oder günstiger PCs mit 8 GB RAM ohne dedizierte GPU, die ihre erste lokale KI-App wählen.',
    readTime: '12 Min. Lesezeit',
    educationalLevel: 'Beginner',
    primaryTerm: 'lokale KI auf leistungsschwachem PC',
    targetKeywords: [
      'lokale ki ohne gpu',
      'lokale ki 8 gb ram',
      'lokale ki schwacher pc',
      'beste lokale ki',
      'lokale ki ohne grafikkarte',
    ],
    intro:
      'Für andere Systeme gibt es die besten lokalen KI-Apps für [Windows](/de/power-local-llm/best-local-ai-apps-for-windows), [Linux](/de/power-local-llm/best-local-ai-apps-for-linux), [Raspberry Pi](/de/power-local-llm/best-local-ai-apps-for-raspberry-pi) und [Apps, die Sie ohne Kosten nutzen können](/de/power-local-llm/best-free-open-source-local-ai-apps).',
    leadAnswerBlock:
      '**Installieren Sie mit 8 GB RAM ohne GPU Jan zum Anklicken oder Ollama im Terminal und wählen Sie ein Modell mit etwa 3B Parametern oder weniger. [GPT4All](https://github.com/nomic-ai/gpt4all) hat seit dem 27. Mai 2025 kein Update erhalten und wird eventuell nicht mehr gepflegt: Prüfen Sie das vorher.**',
    quickAnswerTop: {
      de: {
        question: 'Welche lokale KI läuft mit 8 GB RAM ohne GPU?',
        answer:
          'Jan und Ollama laufen beide allein auf der CPU. Jan ist die Wahl zum Anklicken und nennt 8 GB RAM als Windows-Minimum; Ollama arbeitet im Terminal und nennt kein festes Minimum. Wählen Sie ein Modell mit etwa 3B Parametern oder weniger, etwa Llama 3.2 3B mit 2,0 GB.',
        bullets: [
          'Jan: Desktop-App, mindestens 8 GB RAM unter Windows, x64-CPU mit AVX2 oder ARM64-CPU nötig',
          'Ollama: Terminal und Desktop-App, kein festes RAM-Minimum, MIT-Lizenz',
          'llama.cpp und llamafile: Kommandozeilen-Optionen, die auf der CPU laufen',
          'GPT4All: kein Update seit dem 27. Mai 2025, möglicherweise nicht mehr gepflegt',
          'Modelldateien: Llama 3.2 1B 1,3 GB, Llama 3.2 3B 2,0 GB, Phi-4 Mini 2,5 GB',
        ],
        updatedDate: '2026-12-26',
      },
    },
    toc: [
      {
        label: 'Zusammenfassung',
        anchor: '#key-takeaways',
      },
      {
        label: 'Was auf einem PC mit 8 GB RAM läuft',
        anchor: '#8gb-ram',
      },
      {
        label: 'Lokale KI ohne GPU betreiben',
        anchor: '#no-gpu',
      },
      {
        label: 'Apps für 8 GB RAM ohne GPU im Vergleich',
        anchor: '#comparison-table',
      },
      {
        label: 'Welche App zu Ihrem PC passt',
        anchor: '#which-one',
      },
      {
        label: 'Modelle für 8 GB RAM mit Dateigrößen',
        anchor: '#best-models',
      },
      {
        label: 'Einstellungen für schwache PCs',
        anchor: '#settings',
      },
      {
        label: 'Integrierte Grafik: erst prüfen, dann darauf verlassen',
        anchor: '#igpu',
      },
      {
        label: 'Häufige Fehler auf PCs mit 8 GB RAM ohne GPU',
        anchor: '#mistakes',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: 'Weiterführende Lektüre',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**8 GB RAM:** [Jan](https://docs.jan.ai/desktop/install/windows) nennt 8 GB RAM als Windows-Minimum, und [GPT4All](https://github.com/nomic-ai/gpt4all/blob/main/gpt4all-chat/system_requirements.md) nennt 8 GB für 3B-Modelle. [Ollama](https://ollama.com) und llama.cpp nennen kein festes Minimum, daher bestimmt die gewählte Modelldatei die Grenze.',
          '**Ohne GPU:** Ollama, Jan, llama.cpp, GPT4All und llamafile können alle auf der CPU laufen. Unter Windows braucht Jan eine x64-CPU mit AVX2 oder eine ARM64-CPU.',
          '**Beginnen Sie mit Jan oder Ollama.** Jan ist die App zum Anklicken. Ollama ist die Terminal-Wahl und läuft unter Windows, macOS und Linux; der [Windows-Installer](https://github.com/ollama/ollama/blob/main/docs/windows.mdx) braucht keine Administratorrechte und installiert standardmäßig im Home-Ordner.',
          '**Wählen Sie ein Modell mit etwa 3B Parametern oder weniger.** In der Ollama-Bibliothek ist Llama 3.2 3B 2,0 GB groß und Granite 4.1 3B 2,1 GB; Phi-4 Mini (3,8B; 2,5 GB) liegt etwas über dieser Größe.',
          '**GPT4All hat seit dem 27. Mai 2025 kein Update erhalten** (letzte Version [v3.10.0](https://github.com/nomic-ai/gpt4all/releases/tag/v3.10.0) vom 25. Februar 2025) und wird deshalb möglicherweise nicht mehr gepflegt. Betrachten Sie es nur als Ausweichlösung.',
          '**Keine Geschwindigkeitswerte auf dieser Seite**. PromptQuorum hat diese Apps nicht auf 8-GB-Hardware getestet; messen Sie Ihren eigenen PC mit `ollama run <model> --verbose` oder mit `llama-bench` von llama.cpp.',
          '**Meiden Sie Modelle, deren Dateien Ihren RAM fast füllen.** Gemma 4 E4B ist in der Ollama-Bibliothek ab 6,6 GB groß und lässt auf einem 8-GB-PC wenig Platz.',
        ],
      },
      ram8gb: {
        id: '8gb-ram',
        title: 'Was auf einem PC mit 8 GB RAM läuft',
        content:
          '**Betreiben Sie mit 8 GB RAM ein Modell mit etwa 3 Milliarden Parametern oder weniger und halten Sie die Datei deutlich unter 8 GB, denn das Betriebssystem und Ihre anderen Programme brauchen ebenfalls Speicher.** Die Ollama-Bibliothek nennt die Dateigröße jedes Modells, sodass Sie die Passung vor dem Download prüfen können.',
        items: [
          '**Was die Hersteller sagen:** [Jan](https://docs.jan.ai/desktop/install/windows) nennt 8 GB RAM als Windows-Minimum (16 GB empfohlen). Auf einem Mac führt Jan laut [Jan-Dokumentation](https://docs.jan.ai/desktop/install/mac) mit 8 GB typischerweise Modelle bis 3B problemlos aus. [GPT4All](https://github.com/nomic-ai/gpt4all/blob/main/gpt4all-chat/system_requirements.md) nennt 16 GB, für 3B-Modelle 8 GB. [GreenCube](https://greencube.app) läuft laut Hersteller unter Windows oder Linux mit 8 GB RAM oder mehr. Ollama und llama.cpp nennen kein festes RAM-Minimum.',
          '**Beginnen Sie mit etwa 3B Parametern oder weniger.** In der Ollama-Bibliothek ist Llama 3.2 3B 2,0 GB groß und Granite 4.1 3B 2,1 GB; Phi-4 Mini (3,8B; 2,5 GB) liegt etwas über dieser Größe. Die Modelltabelle unten nennt weitere.',
          '**Die Dateigröße ist nur ein Teil des Speichers.** Laut [Ollama-Dokumentation](https://github.com/ollama/ollama/blob/main/docs/context-length.mdx) erhöht eine größere Kontextlänge den Speicherbedarf eines Modells; auf Rechnern mit weniger als 24 GiB VRAM, also auf jedem PC in diesem Ratgeber, beträgt der Standardkontext 4k Tokens.',
          '**Prüfen Sie die Passung vor dem Download.** Der [Modell-Hub von Jan](https://docs.jan.ai/desktop/manage-models) kennzeichnet jedes Modell für Ihre Hardware mit „Fits“, „May be slow“ oder „Won\'t fit“.',
          '**Prüfen Sie nach dem Laden.** In Ollama listet `ollama ps` das geladene Modell mit dem verwendeten Prozessor und der Kontextlänge auf.',
          '**Größere Modelle sind eine Sache des Ausprobierens.** Nach Dateigröße ist Granite 4.1 8B 5,3 GB groß, Ministral 3 8B 6,0 GB und Gemma 4 E4B ab 6,6 GB (Ollama-Bibliothek). Das belegt den größten Teil eines 8-GB-PCs, bevor Betriebssystem und Kontext mitgezählt sind.',
        ],
        callouts: [
          {
            type: 'note',
            text:
              'PromptQuorum hat diese Apps nicht auf 8-GB-Hardware getestet, daher nennt diese Seite keine Tokens-pro-Sekunde-Werte. Der Abschnitt zu den Einstellungen zeigt, wie Sie Ihren eigenen PC messen.',
          },
        ],
      },
      noGpu: {
        id: 'no-gpu',
        title: 'Lokale KI ohne GPU betreiben',
        content:
          '**Jede App in diesem Ratgeber kann allein auf der CPU laufen; eine Grafikkarte ist nicht nötig.** Die Arbeit besteht darin, ein kleines Modell zu wählen und zu prüfen, ob die App die CPU so nutzt, wie Sie es erwarten.',
        items: [
          '**Ollama:** `ollama ps` zeigt den verwendeten Prozessor, und laut [Ollama-FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) bedeutet 100% CPU, dass das Modell vollständig im Systemspeicher geladen wurde. Auf Intel-Macs läuft Ollama laut [macOS-Dokumentation](https://github.com/ollama/ollama/blob/main/docs/macos.mdx) nur auf der CPU.',
          '**Jan:** Laut [Dokumentation](https://docs.jan.ai/desktop/manage-models) führt die llama.cpp-Engine GGUF-Modelle lokal auf CPU oder GPU aus. Unter Windows braucht Jan eine ARM64-CPU oder eine x64-CPU mit AVX2, also Intel Haswell (2013) oder neuer oder AMD Excavator (2015) oder neuer, laut [Jans Windows-Anforderungen](https://docs.jan.ai/desktop/install/windows).',
          '**llama.cpp:** Laden Sie eine fertige Binärdatei von der [Releases-Seite](https://github.com/ggml-org/llama.cpp/releases) herunter oder bauen Sie es für die CPU mit `cmake -B build` und `cmake --build build --config Release`, wie im [Build-Leitfaden](https://github.com/ggml-org/llama.cpp/blob/master/docs/build.md) beschrieben.',
          '**llamafile:** [Mozillas llamafile](https://github.com/mozilla-ai/llamafile) packt ein Modell und seine Laufzeitumgebung in eine einzige Datei, die auf den meisten Betriebssystemen und CPU-Architekturen ohne Installation läuft. Unter Windows laufen nur ausführbare Dateien unter 4 GB.',
          '**GPT4All:** Die [Systemanforderungen](https://github.com/nomic-ai/gpt4all/blob/main/gpt4all-chat/system_requirements.md) nennen Intel Core i3-2100, Pentium 7505, Celeron 6305 und AMD FX-4100 als Mindest-CPUs.',
          '**Prüfen Sie auf AVX2.** Laut [Wikipedia](https://en.wikipedia.org/wiki/Advanced_Vector_Extensions) haben Intel-Chips ab Haswell (2013) AVX2, außer Celeron- und Pentium-Modellen, die es erst ab Tiger Lake (2020) erhielten. Suchen Sie das genaue CPU-Modell in der Spezifikation des Herstellers.',
        ],
        callouts: [
          {
            type: 'tip',
            text:
              'Wenn die Antworten zu langsam sind, wechseln Sie zu einem kleineren Modell, bevor Sie etwas anderes ändern. Llama 3.2 1B ist in der Ollama-Bibliothek 1,3 GB groß.',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Apps für 8 GB RAM ohne GPU im Vergleich',
        content:
          '**Fünf Apps laufen auf der CPU: Ollama, Jan, llama.cpp, GPT4All und llamafile.** Die Tabelle stützt sich auf die Hardware-Hinweise der Hersteller und den Verzeichniseintrag der App, nicht auf Geschwindigkeitstests. Neueste GitHub-Versionen, geprüft am 26. Dezember 2026: Ollama [v0.40.26](https://github.com/ollama/ollama/releases/tag/v0.40.26) (24. Dezember 2026), Jan [v0.8.8](https://github.com/janhq/jan/releases) (28. Oktober 2026), llama.cpp [v1.2.0](https://github.com/ggml-org/llama.cpp/releases) (16. Dezember 2026), GPT4All [v3.10.0](https://github.com/nomic-ai/gpt4all/releases/tag/v3.10.0) (25. Februar 2025; letzter Code-Push 27. Mai 2025).',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text:
              'Mit 8 GB RAM und ohne GPU sind Jan (zum Anklicken) und Ollama (Terminal) die beiden Apps für den Einstieg, kombiniert mit einem Modell von etwa 3B Parametern oder weniger.',
          },
          {
            type: 'plain-terms',
            text:
              'Installieren Sie Jan oder Ollama, laden Sie ein kleines Modell wie Llama 3.2 3B (2,0 GB in der Ollama-Bibliothek) herunter und stellen Sie eine Frage. In Ollama lautet der Befehl `ollama run llama3.2:3b`. Jan kennzeichnet jedes Modell für Ihre Hardware mit „Fits“, „May be slow“ oder „Won\'t fit“.',
          },
        ],
        callouts: [
          {
            type: 'note',
            text:
              'Macs: Jan braucht Apple Silicon (M1 oder neuer) mit macOS 13.6 oder neuer und unterstützt keine Intel-Macs mehr. Ollama unter macOS braucht macOS 14 (Sonoma) oder neuer und läuft auf Apple-M-Chips mit GPU-Unterstützung oder auf x86-Macs nur auf der CPU.',
          },
        ],
        columns: ['App', 'Bedienung', 'Hardware-Hinweis (Herstellerdoku)', 'Lizenz', 'Verdikt'],
        rows: [
          {
            App: '[Ollama](https://ollama.com)',
            Bedienung: 'Terminal und Desktop-App',
            'Hardware-Hinweis (Herstellerdoku)': 'Windows 10 22H2+, macOS 14+',
            Lizenz: 'MIT',
            Verdikt: 'Erste Wahl mit Terminal',
          },
          {
            App: '[Jan](https://jan.ai)',
            Bedienung: 'Desktop-App',
            'Hardware-Hinweis (Herstellerdoku)': 'Mind. 8 GB RAM, x64-AVX2- oder ARM64-CPU',
            Lizenz: 'Apache 2.0 (Variante)',
            Verdikt: 'Erste Wahl ohne Terminal',
          },
          {
            App: '[llama.cpp](https://github.com/ggml-org/llama.cpp)',
            Bedienung: 'Kommandozeile',
            'Hardware-Hinweis (Herstellerdoku)': 'CPU-Builds; Modell bestimmt RAM',
            Lizenz: 'MIT',
            Verdikt: 'Viel Kontrolle, viel Handarbeit',
          },
          {
            App: '[GPT4All](https://nomic.ai/gpt4all)',
            Bedienung: 'Desktop-App',
            'Hardware-Hinweis (Herstellerdoku)': '8 GB RAM für 3B-Modelle',
            Lizenz: 'MIT',
            Verdikt: 'Ausweichlösung: kein Update seit 27. Mai 2025',
          },
          {
            App: '[llamafile](https://github.com/mozilla-ai/llamafile)',
            Bedienung: 'Eine Datei; Chat im Terminal oder Browser',
            'Hardware-Hinweis (Herstellerdoku)': 'Läuft ohne Installation',
            Lizenz: 'Apache 2.0',
            Verdikt: 'Portabel; Start über die Kommandozeile',
          },
        ],
      },
      whichOne: {
        id: 'which-one',
        title: 'Welche App zu Ihrem PC passt',
        content:
          '**Wählen Sie danach, ob Sie ein Terminal nutzen und welches System Sie haben.** Diese Kurzübersicht hilft:',
        columns: ['Ihre Situation', 'Wahl'],
        rows: [
          {
            'Ihre Situation': 'Windows-Laptop, kein Terminal',
            Wahl: 'Jan',
          },
          {
            'Ihre Situation': 'Sie kommen mit dem Terminal klar',
            Wahl: 'Ollama',
          },
          {
            'Ihre Situation': 'Mac mit Apple Silicon (M1 oder neuer)',
            Wahl: 'Jan oder Ollama',
          },
          {
            'Ihre Situation': 'Intel-Mac mit macOS 14 oder neuer',
            Wahl: 'Ollama (nur CPU)',
          },
          {
            'Ihre Situation': 'Linux, volle Kontrolle über Einstellungen',
            Wahl: 'llama.cpp',
          },
          {
            'Ihre Situation': 'Windows-Firmenlaptop ohne Administratorrechte',
            Wahl: 'Ollama (Windows-Installer: ohne Administratorrechte)',
          },
          {
            'Ihre Situation': 'PC, auf dem Sie nichts installieren können',
            Wahl: 'llamafile (eine Datei, keine Installation)',
          },
          {
            'Ihre Situation': 'Windows- oder Linux-PC, ohne Modellwahl',
            Wahl: 'GreenCube (kostenlos; nicht von PromptQuorum getestet)',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text:
              'Im Zweifel starten Sie mit Ollama, wenn Sie ein Terminal nutzen, und mit Jan, wenn nicht. Beide laufen allein auf der CPU. Prüfen Sie auf einem vom Arbeitgeber verwalteten PC vor der Installation oder dem Start die IT-Richtlinien.',
          },
        ],
      },
      bestModels: {
        id: 'best-models',
        title: 'Modelle für 8 GB RAM mit Dateigrößen',
        content:
          '**Die Größen unten sind die in der Ollama-Bibliothek angegebenen Downloadgrößen; lassen Sie Platz für die Kontextlänge und Ihre anderen Programme.** Eine kleinere Quantisierung ergibt eine kleinere Datei: Phi-4 Mini ist mit Q4_K_M 2,5 GB groß, mit Q8_0 4,1 GB und mit FP16 7,7 GB.',
        columns: ['Modell', 'Ollama-Tag', 'Dateigröße', 'Kontextfenster'],
        rows: [
          {
            Modell: 'Llama 3.2 1B',
            'Ollama-Tag': 'llama3.2:1b',
            'Dateigröße': '1,3 GB',
            Kontextfenster: '128K',
          },
          {
            Modell: 'Llama 3.2 3B',
            'Ollama-Tag': 'llama3.2:3b',
            'Dateigröße': '2,0 GB',
            Kontextfenster: '128K',
          },
          {
            Modell: 'Phi-4 Mini 3,8B',
            'Ollama-Tag': 'phi4-mini',
            'Dateigröße': '2,5 GB',
            Kontextfenster: '128K',
          },
          {
            Modell: 'SmolLM2 1,7B (Q8_0)',
            'Ollama-Tag': 'smollm2:1.7b',
            'Dateigröße': '1,8 GB',
            Kontextfenster: '8K',
          },
          {
            Modell: 'Qwen3.5 0,8B',
            'Ollama-Tag': 'qwen3.5:0.8b',
            'Dateigröße': 'ab 1,2 GB',
            Kontextfenster: '256K',
          },
          {
            Modell: 'Qwen3.5 2B',
            'Ollama-Tag': 'qwen3.5:2b',
            'Dateigröße': 'ab 2,7 GB',
            Kontextfenster: '256K',
          },
          {
            Modell: 'Qwen3.5 4B',
            'Ollama-Tag': 'qwen3.5:4b',
            'Dateigröße': 'ab 3,3 GB',
            Kontextfenster: '256K',
          },
          {
            Modell: 'Granite 4.1 3B',
            'Ollama-Tag': 'granite4.1:3b',
            'Dateigröße': '2,1 GB',
            Kontextfenster: '128K',
          },
          {
            Modell: 'Ministral 3 3B',
            'Ollama-Tag': 'ministral-3:3b',
            'Dateigröße': '3,0 GB',
            Kontextfenster: '256K',
          },
          {
            Modell: 'Gemma 4 E2B',
            'Ollama-Tag': 'gemma4:e2b',
            'Dateigröße': 'ab 4,6 GB',
            Kontextfenster: '128K',
          },
        ],
        items: [
          '**Ollama:** `ollama pull llama3.2:3b`, dann `ollama run llama3.2:3b`. Mit `--verbose` zeigt Ollama Zeitmessungen an.',
          '**Jan:** Öffnen Sie den Hub und achten Sie auf die Kennzeichnung „Fits“, oder fügen Sie eine Hugging-Face-Modell-ID oder einen Link ein. Jan kann auch eine GGUF-Datei importieren.',
          '**llama.cpp:** Übergeben Sie eine GGUF-Datei mit `-m` oder laden Sie eine von Hugging Face mit `-hf <user>/<model>`; die Quantisierung ist standardmäßig Q4_K_M.',
          '**SmolLM2 1,7B:** Der Standard-Tag `smollm2:1.7b` ist ein Q8_0-Build mit 1,8 GB; der Q4_K_M-Build `smollm2:1.7b-instruct-q4_K_M` ist 1,1 GB groß.',
          '**Lizenzen:** Die Hugging-Face-Modellkarten von [Qwen3.5-4B](https://huggingface.co/Qwen/Qwen3.5-4B), [Granite 4.1 3B](https://huggingface.co/ibm-granite/granite-4.1-3b) und [Ministral 3 3B](https://huggingface.co/mistralai/Ministral-3-3B-Instruct-2512) nennen Apache 2.0.',
        ],
        callouts: [
          {
            type: 'warning',
            text:
              'PromptQuorum hat keines dieser Modelle auf 8-GB-Hardware nur mit CPU getestet und ihre Geschwindigkeit nicht gemessen. Die Größen stammen aus der Ollama-Bibliothek vom 26. Dezember 2026.',
          },
        ],
      },
      settings: {
        id: 'settings',
        title: 'Einstellungen für schwache PCs',
        content:
          '**Mit 8 GB RAM und ohne GPU sind Kontextlänge und Thread-Anzahl die beiden Einstellungen, die Sie zuerst prüfen sollten.** Messen Sie jede Änderung auf Ihrem eigenen PC.',
        items: [
          '**Kontextlänge.** Auf PCs mit weniger als 24 GiB VRAM verwendet Ollama standardmäßig 4k Tokens. In der Ollama-App senken Sie ihn mit dem Schieberegler in den Einstellungen. Ohne die App starten Sie den Server mit `OLLAMA_CONTEXT_LENGTH=1024 ollama serve` (Shell-Syntax; unter Windows setzen Sie die Umgebungsvariable für Ihr Benutzerkonto, wie die [Ollama-FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) beschreibt, nachdem Sie Ollama beendet haben). In llama.cpp verwenden Sie `-c 1024`; der Standardwert 0 übernimmt die Länge aus dem Modell.',
          '**Threads.** llama.cpp legt die Anzahl der CPU-Threads mit `-t` fest, Standardwert ist -1. Probieren Sie eine Anzahl gleich Ihren physischen Kernen und vergleichen Sie die Ergebnisse.',
          '**KV-Cache-Typ.** llama.cpp speichert den KV-Cache standardmäßig als f16. Mit `-ctk q8_0 -ctv q8_0` wählen Sie stattdessen den Typ q8_0.',
          '**Messen statt raten.** `ollama run <model> --verbose` zeigt nach jeder Antwort Zeitmessungen, und [llama-bench](https://github.com/ggml-org/llama.cpp/tree/master/tools/llama-bench) von llama.cpp meldet die Geschwindigkeit in Tokens pro Sekunde für die gewählte Thread-Anzahl.',
          '**Prüfen Sie den CPU-Pfad.** `ollama ps` zeigt, wie das geladene Modell auf CPU und GPU verteilt ist.',
          '**Schließen Sie andere Programme, bevor Sie ein Modell laden.** Browser und Chat-Apps belegen Speicher, den das Modell nutzen könnte.',
        ],
        callouts: [
          {
            type: 'tip',
            text:
              'Ändern Sie jeweils nur eine Einstellung und führen Sie dieselbe Eingabe erneut aus, damit Sie sehen, welche Änderung geholfen hat.',
          },
        ],
      },
      igpu: {
        id: 'igpu',
        title: 'Integrierte Grafik: erst prüfen, dann darauf verlassen',
        content:
          '**Betrachten Sie integrierte Grafik als optional: Prüfen Sie, ob die App sie tatsächlich nutzt, und bleiben Sie bei der CPU, wenn nicht.** PromptQuorum hat das Auslagern auf integrierte Grafik nicht getestet.',
        items: [
          '**Apple Silicon:** Laut [macOS-Dokumentation](https://github.com/ollama/ollama/blob/main/docs/macos.mdx) unterstützt Ollama auf Apple-M-Chips CPU und GPU. Jan auf einem Mac setzt Apple Silicon (M1 oder neuer) voraus.',
          '**Intel-Macs:** Ollama unterstützt x86-Macs nur mit der CPU, ab macOS 14.',
          '**Windows und Linux:** Die [GPU-Seite von Ollama](https://github.com/ollama/ollama/blob/main/docs/gpu.mdx) behandelt NVIDIA-Karten, AMD-Karten über ROCm und weitere GPUs über Vulkan. Suchen Sie dort Ihren genauen Chip, bevor Sie GPU-Nutzung erwarten.',
          '**Jan:** [Die Windows-Anforderungen](https://docs.jan.ai/desktop/install/windows) nennen eine GPU-Zeile mit mindestens 6 GB VRAM für NVIDIA-, AMD- oder Intel-Arc-Karten und eine ARM64-CPU oder x64-CPU mit AVX2 für den CPU-Pfad.',
          '**So prüfen Sie es:** Laden Sie ein Modell, lesen Sie die Prozessor-Spalte von `ollama ps` und vergleichen Sie die Messwerte, die Sie mit jeder Einstellung erhalten.',
        ],
        callouts: [
          {
            type: 'tip',
            text:
              'Eine integrierte GPU nutzt einen Teil des Arbeitsspeichers, sie schafft also keine zusätzliche Speicherkapazität in einem PC mit 8 GB.',
          },
        ],
      },
      mistakes: {
        id: 'mistakes',
        title: 'Häufige Fehler auf PCs mit 8 GB RAM ohne GPU',
        content:
          '**Fünf Fehler, die Sie auf einem 8-GB-PC ohne GPU vermeiden sollten, jeweils mit Lösung:**',
        items: [
          '**Ein Modell laden, dessen Datei Ihren RAM fast füllt.** Die Datei ist nur ein Teil dessen, was ein laufendes Modell braucht. **Lösung:** Vergleichen Sie die Dateigröße mit Ihrem RAM, achten Sie auf Jans „Fits“-Kennzeichnung und prüfen Sie nach dem Laden `ollama ps`.',
          '**Die Kontextlänge auf dem Standard belassen.** Ollama startet auf PCs mit weniger als 24 GiB VRAM mit 4k Tokens. **Lösung:** Senken Sie sie in den Einstellungen der Ollama-App, mit `OLLAMA_CONTEXT_LENGTH` oder in llama.cpp mit `-c`, wenn Sie keine langen Eingaben brauchen.',
          '**Viele Programme gleichzeitig laufen lassen.** Browser-Tabs und Chat-Apps konkurrieren mit dem Modell um Speicher. **Lösung:** Schließen Sie sie, bevor Sie ein Modell laden.',
          '**Standardmäßig Q8_0 oder FP16 herunterladen.** Phi-4 Mini ist mit Q4_K_M 2,5 GB groß und mit Q8_0 4,1 GB. **Lösung:** Beginnen Sie mit dem kleineren Build und steigen Sie nur auf, wenn die Antworten für Ihre Aufgabe nicht reichen.',
          '**Einem Geschwindigkeitswert von einem anderen PC vertrauen.** CPU, Speicher und Modell verändern das Ergebnis. **Lösung:** Messen Sie Ihren eigenen PC mit `--verbose` oder `llama-bench`.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Welche lokale KI läuft auf einem PC mit 8 GB RAM ohne GPU?',
            a:
              'Jan und Ollama sind die beiden für den Einstieg. Jan nennt 8 GB RAM als Windows-Minimum und ist die Wahl ohne Terminal. Ollama nennt kein festes RAM-Minimum und arbeitet im Terminal. Kombinieren Sie beide mit einem Modell von etwa 3B Parametern oder weniger, etwa Llama 3.2 3B mit 2,0 GB in der Ollama-Bibliothek. llama.cpp und llamafile sind Kommandozeilen-Optionen, und GPT4All hat seit dem 27. Mai 2025 kein Update erhalten.',
          },
          {
            q: 'Kann ich lokale KI ohne GPU ausführen?',
            a:
              'Ja. Ollama, Jan, llama.cpp, GPT4All und llamafile können alle auf der CPU laufen. Verwenden Sie ein kleines Modell und prüfen Sie mit `ollama ps`, dass es im Systemspeicher geladen ist (100% CPU). Unter Windows braucht Jan eine x64-CPU mit AVX2 oder eine ARM64-CPU. PromptQuorum hat die reine CPU-Geschwindigkeit nicht getestet, messen Sie also Ihren eigenen PC mit `--verbose` oder `llama-bench`.',
          },
          {
            q: 'Wie viel RAM brauche ich für lokale KI?',
            a:
              'Das hängt vom Modell ab. Die Hersteller nennen: Jan 8 GB unter Windows, GPT4All 16 GB (8 GB für 3B-Modelle) und GreenCube 8 GB. Ollama und llama.cpp nennen kein festes Minimum. Eine Modelldatei wie Phi-4 Mini (2,5 GB) muss neben Ihrem Betriebssystem in den RAM passen, und eine längere Kontextlänge braucht mehr Speicher.',
          },
          {
            q: 'Kann ich lokale KI auf 4 GB RAM ausführen?',
            a:
              'Keine der obigen Apps nennt 4 GB als unterstützte Ausstattung: Jan, GPT4All und GreenCube nennen 8 GB als niedrigsten Wert. Ollama und llama.cpp nennen kein Minimum, und die kleinsten Modelle in der Tabelle sind Qwen3.5 0,8B (ab 1,2 GB) und Llama 3.2 1B (1,3 GB). Vergleichen Sie vor dem Versuch jede Dateigröße mit Ihrem freien Speicher.',
          },
          {
            q: 'Funktioniert eine alte Intel- oder AMD-CPU für lokale KI?',
            a:
              'Das hängt von AVX2 ab. Jan braucht unter Windows eine ARM64-CPU oder eine x64-CPU mit AVX2, also Intel Haswell (2013) oder neuer oder AMD Excavator (2015) oder neuer. [Wikipedia](https://en.wikipedia.org/wiki/Advanced_Vector_Extensions) nennt Intel-Celeron- und Pentium-Modelle als Ausnahmen, die AVX2 erst ab Tiger Lake (2020) erhielten; prüfen Sie also Ihr genaues Modell. GPT4All nennt Intel Core i3-2100, Pentium 7505, Celeron 6305 und AMD FX-4100 als Mindest-CPUs.',
          },
          {
            q: 'Reicht integrierte Grafik für lokale KI?',
            a:
              'Betrachten Sie sie als optional. Ollama unterstützt Apple-M-GPUs unter macOS und nennt NVIDIA-, AMD- (ROCm) und Vulkan-GPUs unter Windows und Linux; Jan nennt mindestens 6 GB VRAM für NVIDIA-, AMD- oder Intel-Arc-Karten. Suchen Sie Ihren Chip in der [Ollama-GPU-Dokumentation](https://github.com/ollama/ollama/blob/main/docs/gpu.mdx), prüfen Sie mit `ollama ps`, welcher Prozessor das Modell ausführt, und bleiben Sie bei der CPU, wenn die GPU nicht genutzt wird.',
          },
          {
            q: 'Funktioniert Windows 10 noch für lokale KI in 2026?',
            a:
              'Ja. Ollama braucht Windows 10 22H2 oder neuer (Home oder Pro), und Jan braucht Windows 10 oder neuer. Microsoft hat den Support für Windows 10 am 14. Oktober 2025 beendet, und das Programm für [erweiterte Sicherheitsupdates](https://www.microsoft.com/en-us/windows/extended-security-updates) für angemeldete Privat-PCs endet am 12. Oktober 2027; planen Sie also später ein Upgrade oder eine Linux-Installation.',
          },
          {
            q: 'Sollte ich GPT4All 2026 noch installieren?',
            a:
              'Es lässt sich installieren, aber die neueste Version ist [v3.10.0](https://github.com/nomic-ai/gpt4all/releases/tag/v3.10.0) vom 25. Februar 2025, und der letzte Code-Push war am 27. Mai 2025. Ohne neue Versionen erhalten Nutzer keine veröffentlichten Korrekturen; betrachten Sie GPT4All daher als möglicherweise nicht mehr gepflegt und bevorzugen Sie Jan oder Ollama auf einem PC, den Sie weiter nutzen wollen.',
          },
          {
            q: 'Läuft lokale KI auf einem Intel-Mac mit 8 GB RAM?',
            a:
              'Möglicherweise. Ollama unterstützt Intel-Macs nur mit der CPU: Die [macOS-Anforderungen](https://github.com/ollama/ollama/blob/main/docs/macos.mdx) nennen macOS Sonoma (14) oder neuer auf Apple-M-Chips oder x86 (nur CPU); ein Intel-Mac, auf dem macOS 14 nicht läuft, ist damit nicht abgedeckt. Jan unterstützt keine Intel-Macs mehr. llama.cpp lässt sich ebenfalls auf einem Mac bauen. PromptQuorum hat Geschwindigkeiten auf Intel-Macs nicht getestet.',
          },
          {
            q: 'Welche Ollama-Einstellung ändert die Kontextlänge?',
            a:
              'Nutzen Sie den Schieberegler für die Kontextlänge in den Einstellungen der Ollama-App. Ohne die App setzen Sie `OLLAMA_CONTEXT_LENGTH`, wenn Sie den Server starten, zum Beispiel `OLLAMA_CONTEXT_LENGTH=1024 ollama serve`, wie in der [Ollama-FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) beschrieben. Diese Schreibweise gilt für die Shell; unter Windows beschreibt die FAQ, wie Sie nach dem Beenden von Ollama Umgebungsvariablen für Ihr Benutzerkonto in den Windows-Einstellungen setzen. Auf PCs mit weniger als 24 GiB VRAM beträgt der Standard 4k Tokens.',
          },
          {
            q: 'Welche kleinen Modelle passen auf einen 8-GB-PC ohne GPU?',
            a:
              'Nach Dateigröße in der [Ollama-Bibliothek](https://ollama.com/library): Llama 3.2 1B (1,3 GB), Llama 3.2 3B (2,0 GB), Granite 4.1 3B (2,1 GB), Phi-4 Mini (3,8B; 2,5 GB) und Ministral 3 3B (3,0 GB). Qwen3.5 4B (ab 3,3 GB) liegt über der 3B-Richtgröße, und Gemma 4 E2B ist ab 4,6 GB groß, was knapp ist. Beginnen Sie mit einem Modell und messen Sie auf Ihrem eigenen PC.',
          },
          {
            q: 'Kann ich ein Chromebook oder einen Raspberry Pi für lokale KI nutzen?',
            a:
              'Chromebooks mit Googles [Linux-Entwicklungsumgebung](https://support.google.com/chromebook/answer/9145439) können Linux-Tools grundsätzlich ausführen, aber PromptQuorum hat lokale KI auf einem Chromebook nicht getestet. Für den Raspberry Pi siehe die [besten lokalen KI-Apps für den Raspberry Pi](/de/power-local-llm/best-local-ai-apps-for-raspberry-pi).',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Lektüre',
        items: [
          '[Beste lokale KI-Apps für Windows](/de/power-local-llm/best-local-ai-apps-for-windows) — die passende App für jede Aufgabe auf einem Windows-PC.',
          '[Beste lokale KI-Apps für Linux](/de/power-local-llm/best-local-ai-apps-for-linux) — wie sich jede App auf einem Linux-Desktop installieren lässt.',
          '[Beste lokale KI-Apps für den Raspberry Pi](/de/power-local-llm/best-local-ai-apps-for-raspberry-pi) — wenn Ihr schwacher Rechner ein Einplatinencomputer ist.',
          '[Beste lokale KI-Apps ohne Kosten](/de/power-local-llm/best-free-open-source-local-ai-apps) — Apps, die Sie nutzen können, ohne zu bezahlen.',
          '[Bestes CPU-only-LLM lokal](/de/local-llms/best-cpu-only-llm) — modellorientierte Liste für PCs ohne Grafikkarte.',
          '[Einfachste lokale KI-App pro Betriebssystem: Windows-, Mac-, Linux-Empfehlungen](/de/power-local-llm/easiest-local-ai-app-windows-mac-linux) — dieser Leitfaden wählt eine App pro Betriebssystem.',
          '[Beste lokale LLM-Apps für Android](/de/power-local-llm/best-local-llm-apps-android) — natürliche Alternative für Low-End-Nutzer mit einem aktuellen Android-Smartphone.',
          '[Zapier durch lokale KI-Agenten ersetzen](/de/power-local-llm/replace-zapier-with-local-ai-agents) — Workflow-Automatisierung mit lokalen KI-Agenten.',
          '[LM Studio vs Jan vs GPT4All: Welche lokale KI-App gewinnt](/de/power-local-llm/lm-studio-vs-jan-vs-gpt4all) — Direktvergleich, falls Sie auch LM Studio in Erwägung ziehen.',
          '[Beste Budget-GPUs für lokale LLMs](/de/local-llms/best-budget-gpus-local-llm) — wenn Sie bereit sind, das CPU-only-Territorium zu verlassen.',
          '[Hardware-Leitfaden für lokale LLMs](/de/local-llms/local-llm-hardware-guide) — ausführlicher Hardware-Leitfaden zu RAM, CPU und GPU.',
          '[Power Local LLM Hub](/de/power-local-llm) — vollständige Leitfadenbibliothek für den Cluster.',
          '[Die besten Laptops für lokale LLMs: Kaufberatung](/de/power-local-llm/best-laptop-for-local-llm) -- tragbare Alternative zum Desktop-Setup für lokale LLMs',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      url:
        'https://www.promptquorum.com/de/power-local-llm/best-local-ai-app-low-end-pc',
      headline:
        'Beste lokale KI für leistungsschwache PCs: 8 GB RAM und ohne GPU (2026)',
      description:
        'Welche lokalen KI-Apps und Modelle auf einem PC mit 8 GB RAM ohne GPU laufen: Ollama, Jan, llama.cpp, GPT4All und llamafile, mit Dateigrößen, Installationswegen und CPU-Einstellungen aus den Herstellerdokumenten.',
      datePublished: '2026-05-07',
      dateModified: '2026-12-26',
      author: {
        '@type': 'Person',
        name: 'Hans Kuepper',
        sameAs: 'https://www.linkedin.com/in/hanskuepper/',
      },
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
        logo: {
          '@type': 'ImageObject',
          url: 'https://www.promptquorum.com/logo.svg',
        },
      },
      proficiencyLevel: 'Beginner',
      about: [
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
        {
          '@type': 'Thing',
          name: 'GPT4All',
        },
        {
          '@type': 'Thing',
          name: 'Jan (lokale KI-App)',
        },
        {
          '@type': 'Thing',
          name: 'llama.cpp',
        },
        {
          '@type': 'Thing',
          name: 'Phi-4 Mini',
        },
        {
          '@type': 'Thing',
          name: 'Lokales LLM auf leistungsschwachem PC',
        },
      ],
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['.article-intro', '.key-takeaways'],
      },
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Lokale KI-Apps für PCs mit 8 GB RAM ohne GPU',
      numberOfItems: 5,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Ollama',
          description:
            'Terminal und Desktop-App für Windows, macOS und Linux; kein festes RAM-Minimum; läuft auf der CPU; MIT-Lizenz.',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Jan',
          description:
            'Open-Source-Desktop-App; mindestens 8 GB RAM unter Windows; braucht eine ARM64-CPU oder x64-CPU mit AVX2; kennzeichnet jedes Modell mit Fits, May be slow oder Won\'t fit.',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'llama.cpp',
          description:
            'Kommandozeilen-Engine mit fertigen Binärdateien und CPU-Builds; die Modelldatei bestimmt den RAM-Bedarf; MIT-Lizenz.',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'GPT4All',
          description:
            'Desktop-App mit 8 GB RAM für 3B-Modelle; letzte Version v3.10.0 (25. Februar 2025) und kein Update seit 27. Mai 2025, daher möglicherweise nicht mehr gepflegt.',
        },
        {
          '@type': 'ListItem',
          position: 5,
          name: 'llamafile',
          description:
            'Ein-Datei-Runner ohne Installation, läuft auf den meisten CPU-Architekturen; unter Windows laufen nur ausführbare Dateien unter 4 GB.',
        },
      ],
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      'itemListElement': [
        { '@type': 'ListItem', 'position': 1, 'name': 'Startseite', 'item': 'https://www.promptquorum.com/de' },
        { '@type': 'ListItem', 'position': 2, 'name': 'Power Local LLM', 'item': 'https://www.promptquorum.com/de/power-local-llm' },
        { '@type': 'ListItem', 'position': 3, 'name': 'Beste lokale KI-Apps für leistungsschwache PCs', 'item': 'https://www.promptquorum.com/de/power-local-llm/best-local-ai-app-low-end-pc' },
      ],
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-26',
    last_full_refresh: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Easiest Desktop Apps',
    title: 'Meilleure IA locale pour PC modeste : 8 Go de RAM et sans GPU (2026)',
    seoTitle: 'IA locale sur PC modeste : 8 Go de RAM, sans GPU (2026)',
    metaDescription:
      'IA locale sur un PC modeste : applications et modèles pour 8 Go de RAM, fonctionnement sans GPU, installation, tailles de fichiers et réglages CPU.',
    twitterDescription:
      'IA locale avec 8 Go de RAM et sans GPU : quelles applications fonctionnent, quels modèles tiennent et quels réglages aident, vérifiés dans les docs des éditeurs.',
    current_models_mentioned: [
      'Phi-4 Mini',
      'Llama 3.2 3B',
      'Llama 3.2 1B',
      'SmolLM 2 1.7B',
      'Qwen3.5 4B',
      'Granite 4.1 3B',
      'Ministral 3 3B',
      'Gemma 4 E2B',
    ],
    current_hardware_mentioned: [
      '8 Go de RAM, sans GPU dédié',
      'CPU x64 avec AVX2 (Intel Haswell ou plus récent, AMD Excavator ou plus récent) ou CPU ARM64',
      'Mac Intel (x86, macOS 14+)',
      'Mac Apple Silicon (M1 ou plus récent)',
    ],
    audience:
      'Propriétaires de PC anciens ou d\'entrée de gamme avec 8 Go de RAM et sans GPU dédié qui choisissent leur première application d\'IA locale.',
    readTime: '15 min de lecture',
    educationalLevel: 'Beginner',
    primaryTerm: 'IA locale sur PC modeste',
    targetKeywords: [
      'ia locale pc',
      'ia locale sans gpu',
      'ia locale 8 go ram',
      'meilleur ia local',
      'ia locale pc modeste',
    ],
    intro:
      'Pour d\'autres configurations, voyez les meilleures applications d\'IA locale pour [Windows](/fr/power-local-llm/best-local-ai-apps-for-windows), [Linux](/fr/power-local-llm/best-local-ai-apps-for-linux), [Raspberry Pi](/fr/power-local-llm/best-local-ai-apps-for-raspberry-pi) et [des applications utilisables sans payer](/fr/power-local-llm/best-free-open-source-local-ai-apps).',
    leadAnswerBlock:
      '**Avec 8 Go de RAM sans GPU, installez Jan pour cliquer ou Ollama pour le terminal, avec un modèle d\'environ 3 milliards de paramètres ou moins. [GPT4All](https://github.com/nomic-ai/gpt4all) n\'est plus mis à jour depuis le 27 mai 2025 et n\'est peut-être plus maintenu : vérifiez avant de vous y fier.**',
    quickAnswerTop: {
      fr: {
        question: 'Quelle IA locale fonctionne avec 8 Go de RAM sans GPU ?',
        answer:
          'Jan et Ollama fonctionnent tous deux avec le seul processeur. Jan est le choix à cliquer et indique 8 Go de RAM comme minimum sous Windows ; Ollama se pilote au terminal et ne donne aucun minimum fixe. Choisissez un modèle d\'environ 3 milliards de paramètres ou moins, comme Llama 3.2 3B (2.0 Go).',
        bullets: [
          'Jan : application de bureau, 8 Go de RAM minimum sous Windows, processeur x64 avec AVX2 ou processeur ARM64 requis',
          'Ollama : terminal et application de bureau, aucun minimum de RAM fixe, licence MIT',
          'llama.cpp et llamafile : options en ligne de commande qui fonctionnent sur le CPU',
          'GPT4All : aucune mise à jour depuis le 27 mai 2025, peut-être plus maintenu',
          'Fichiers de modèles : Llama 3.2 1B 1.3 Go, Llama 3.2 3B 2.0 Go, Phi-4 Mini 2.5 Go',
        ],
        updatedDate: '2026-12-26',
      },
    },
    toc: [
      {
        label: 'Points clés',
        anchor: '#key-takeaways',
      },
      {
        label: 'Ce qui tourne sur un PC avec 8 Go de RAM',
        anchor: '#8gb-ram',
      },
      {
        label: 'Faire tourner l\'IA locale sans GPU',
        anchor: '#no-gpu',
      },
      {
        label: 'Applications pour 8 Go de RAM sans GPU, comparées',
        anchor: '#comparison-table',
      },
      {
        label: 'Quelle application choisir pour votre PC',
        anchor: '#which-one',
      },
      {
        label: 'Modèles pour 8 Go de RAM, avec leur taille',
        anchor: '#best-models',
      },
      {
        label: 'Réglages utiles sur un PC modeste',
        anchor: '#settings',
      },
      {
        label: 'Graphiques intégrés : vérifier avant de s\'y fier',
        anchor: '#igpu',
      },
      {
        label: 'Erreurs courantes sur un PC de 8 Go sans GPU',
        anchor: '#mistakes',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: 'Lectures complémentaires',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**8 Go de RAM :** [Jan](https://docs.jan.ai/desktop/install/windows) indique 8 Go de RAM comme minimum sous Windows et [GPT4All](https://github.com/nomic-ai/gpt4all/blob/main/gpt4all-chat/system_requirements.md) indique 8 Go pour les modèles 3B. [Ollama](https://ollama.com) et llama.cpp ne donnent aucun minimum fixe : c\'est le fichier de modèle choisi qui fixe la limite.',
          '**Sans GPU :** Ollama, Jan, llama.cpp, GPT4All et llamafile peuvent tous fonctionner sur le CPU. Sous Windows, Jan exige un processeur ARM64 ou un processeur x64 avec AVX2.',
          '**Commencez par Jan ou Ollama.** Jan est l\'application à cliquer. Ollama est le choix du terminal et fonctionne sous Windows, macOS et Linux ; son [installateur Windows](https://github.com/ollama/ollama/blob/main/docs/windows.mdx) n\'exige pas de droits d\'administrateur et s\'installe par défaut dans votre dossier personnel.',
          '**Choisissez un modèle d\'environ 3 milliards de paramètres ou moins.** Dans la bibliothèque Ollama, Llama 3.2 3B pèse 2.0 Go et Granite 4.1 3B 2.1 Go ; Phi-4 Mini (3.8B, 2.5 Go) est un peu au-dessus de cette taille.',
          '**GPT4All n\'a plus reçu de mise à jour depuis le 27 mai 2025** (dernière version [v3.10.0](https://github.com/nomic-ai/gpt4all/releases/tag/v3.10.0) du 25 février 2025) et n\'est donc peut-être plus maintenu. Considérez-le comme un recours.',
          '**Aucune valeur de vitesse sur cette page**. PromptQuorum n\'a pas testé ces applications sur du matériel de 8 Go ; mesurez votre propre PC avec `ollama run <model> --verbose` ou avec `llama-bench` de llama.cpp.',
          '**Évitez les modèles dont le fichier remplit presque votre RAM.** Gemma 4 E4B pèse dès 6.6 Go dans la bibliothèque Ollama, ce qui laisse peu de place sur un PC de 8 Go.',
        ],
      },
      ram8gb: {
        id: '8gb-ram',
        title: 'Ce qui tourne sur un PC avec 8 Go de RAM',
        content:
          '**Avec 8 Go de RAM, utilisez un modèle d\'environ 3 milliards de paramètres ou moins et gardez son fichier nettement sous 8 Go, car le système d\'exploitation et vos autres programmes ont aussi besoin de mémoire.** La bibliothèque Ollama indique la taille de fichier de chaque modèle, ce qui permet de vérifier l\'adéquation avant le téléchargement.',
        items: [
          '**Ce que disent les éditeurs :** [Jan](https://docs.jan.ai/desktop/install/windows) indique 8 Go de RAM comme minimum sous Windows (16 Go recommandés). Sur un Mac, la [documentation de Jan](https://docs.jan.ai/desktop/install/mac) précise qu\'avec 8 Go on exécute en général sans souci des modèles jusqu\'à 3B. [GPT4All](https://github.com/nomic-ai/gpt4all/blob/main/gpt4all-chat/system_requirements.md) indique 16 Go, ou 8 Go pour les modèles 3B. [GreenCube](https://greencube.app) annonce fonctionner sous Windows ou Linux avec 8 Go de RAM ou plus. Ollama et llama.cpp ne donnent aucun minimum de RAM fixe.',
          '**Commencez avec environ 3 milliards de paramètres ou moins.** Dans la bibliothèque Ollama, Llama 3.2 3B pèse 2.0 Go et Granite 4.1 3B 2.1 Go ; Phi-4 Mini (3.8B, 2.5 Go) est un peu au-dessus de cette taille. Le tableau des modèles ci-dessous en liste d\'autres.',
          '**La taille du fichier n\'est qu\'une partie de la mémoire.** Selon la [documentation d\'Ollama](https://github.com/ollama/ollama/blob/main/docs/context-length.mdx), une longueur de contexte plus grande augmente la mémoire nécessaire à un modèle ; sur les machines avec moins de 24 GiB de VRAM, donc sur tous les PC de ce guide, le contexte par défaut est de 4k jetons.',
          '**Vérifiez l\'adéquation avant de télécharger.** Le [Hub de modèles de Jan](https://docs.jan.ai/desktop/manage-models) marque chaque modèle « Fits », « May be slow » ou « Won\'t fit » selon votre matériel.',
          '**Vérifiez après le chargement.** Dans Ollama, `ollama ps` liste le modèle chargé avec le processeur utilisé et la longueur de contexte.',
          '**Les modèles plus gros relèvent de l\'essai.** D\'après la taille des fichiers, Granite 4.1 8B pèse 5.3 Go, Ministral 3 8B 6.0 Go et Gemma 4 E4B dès 6.6 Go (bibliothèque Ollama), ce qui occupe l\'essentiel d\'un PC de 8 Go avant même de compter le système et le contexte.',
        ],
        callouts: [
          {
            type: 'note',
            text:
              'PromptQuorum n\'a pas testé ces applications sur du matériel de 8 Go ; cette page ne donne donc aucune valeur en jetons par seconde. La section sur les réglages montre comment mesurer votre propre PC.',
          },
        ],
      },
      noGpu: {
        id: 'no-gpu',
        title: 'Faire tourner l\'IA locale sans GPU',
        content:
          '**Chaque application de ce guide peut fonctionner avec le seul processeur ; aucune carte graphique n\'est nécessaire.** Le travail consiste à choisir un petit modèle et à vérifier que l\'application utilise bien le CPU comme prévu.',
        items: [
          '**Ollama :** `ollama ps` montre le processeur utilisé, et d\'après la [FAQ d\'Ollama](https://github.com/ollama/ollama/blob/main/docs/faq.mdx), 100% CPU signifie que le modèle a été chargé entièrement en mémoire système. Sur les Mac Intel, Ollama ne fonctionne que sur le CPU, selon sa [documentation macOS](https://github.com/ollama/ollama/blob/main/docs/macos.mdx).',
          '**Jan :** sa [documentation](https://docs.jan.ai/desktop/manage-models) indique que le moteur llama.cpp exécute des modèles GGUF en local sur CPU ou GPU. Sous Windows, il exige un processeur ARM64 ou un processeur x64 avec AVX2, c\'est-à-dire Intel Haswell (2013) ou plus récent, ou AMD Excavator (2015) ou plus récent, selon les [prérequis Windows de Jan](https://docs.jan.ai/desktop/install/windows).',
          '**llama.cpp :** téléchargez un binaire précompilé sur la [page des versions](https://github.com/ggml-org/llama.cpp/releases) ou compilez-le pour le CPU avec `cmake -B build` puis `cmake --build build --config Release`, comme décrit dans son [guide de compilation](https://github.com/ggml-org/llama.cpp/blob/master/docs/build.md).',
          '**llamafile :** [llamafile de Mozilla](https://github.com/mozilla-ai/llamafile) regroupe un modèle et son environnement d\'exécution dans un seul fichier qui tourne sur la plupart des systèmes d\'exploitation et architectures de processeur, sans installation. Sous Windows, seuls les exécutables de moins de 4 Go fonctionnent.',
          '**GPT4All :** ses [prérequis système](https://github.com/nomic-ai/gpt4all/blob/main/gpt4all-chat/system_requirements.md) citent Intel Core i3-2100, Pentium 7505, Celeron 6305 et AMD FX-4100 comme processeurs minimaux.',
          '**Vérifiez AVX2.** Selon [Wikipédia](https://en.wikipedia.org/wiki/Advanced_Vector_Extensions), les puces Intel à partir de Haswell (2013) disposent d\'AVX2, sauf les modèles Celeron et Pentium, qui l\'ont obtenu à partir de Tiger Lake (2020). Cherchez le modèle exact de votre processeur dans la fiche technique du fabricant.',
        ],
        callouts: [
          {
            type: 'tip',
            text:
              'Si les réponses sont trop lentes, passez à un modèle plus petit avant de modifier quoi que ce soit d\'autre. Llama 3.2 1B pèse 1.3 Go dans la bibliothèque Ollama.',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Applications pour 8 Go de RAM sans GPU, comparées',
        content:
          '**Cinq applications fonctionnent sur le CPU : Ollama, Jan, llama.cpp, GPT4All et llamafile.** Le tableau s\'appuie sur les indications matérielles des éditeurs et sur la fiche de chaque application dans le répertoire, pas sur des tests de vitesse. Dernières versions GitHub, vérifiées le 26 décembre 2026 : Ollama [v0.40.26](https://github.com/ollama/ollama/releases/tag/v0.40.26) (24 décembre 2026), Jan [v0.8.8](https://github.com/janhq/jan/releases) (28 octobre 2026), llama.cpp [v1.2.0](https://github.com/ggml-org/llama.cpp/releases) (16 décembre 2026), GPT4All [v3.10.0](https://github.com/nomic-ai/gpt4all/releases/tag/v3.10.0) (25 février 2025 ; dernier push de code le 27 mai 2025).',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text:
              'Avec 8 Go de RAM et sans GPU, Jan (à cliquer) et Ollama (terminal) sont les deux applications pour commencer, associées à un modèle d\'environ 3 milliards de paramètres ou moins.',
          },
          {
            type: 'plain-terms',
            text:
              'Installez Jan ou Ollama, téléchargez un petit modèle comme Llama 3.2 3B (2.0 Go dans la bibliothèque Ollama) et posez une question. Dans Ollama, la commande est `ollama run llama3.2:3b`. Jan marque chaque modèle « Fits », « May be slow » ou « Won\'t fit » selon votre matériel.',
          },
        ],
        callouts: [
          {
            type: 'note',
            text:
              'Mac : Jan exige Apple Silicon (M1 ou plus récent) avec macOS 13.6 ou plus récent et ne prend plus en charge les Mac Intel. Ollama sous macOS exige macOS 14 (Sonoma) ou plus récent et fonctionne sur les puces Apple M avec prise en charge du GPU, ou sur les Mac x86 uniquement sur le CPU.',
          },
        ],
        columns: ['Application', 'Utilisation', 'Matériel (docs de l\'éditeur)', 'Licence', 'Verdict'],
        rows: [
          {
            Application: '[Ollama](https://ollama.com)',
            Utilisation: 'Terminal et application de bureau',
            'Matériel (docs de l\'éditeur)': 'Windows 10 22H2+, macOS 14+',
            Licence: 'MIT',
            Verdict: '1er choix si vous utilisez un terminal',
          },
          {
            Application: '[Jan](https://jan.ai)',
            Utilisation: 'Application de bureau',
            'Matériel (docs de l\'éditeur)': '8 Go de RAM min., CPU x64 AVX2 ou ARM64',
            Licence: 'Apache 2.0 (variante)',
            Verdict: '1er choix sans terminal',
          },
          {
            Application: '[llama.cpp](https://github.com/ggml-org/llama.cpp)',
            Utilisation: 'Ligne de commande',
            'Matériel (docs de l\'éditeur)': 'Builds CPU ; le modèle fixe la RAM',
            Licence: 'MIT',
            Verdict: 'Le plus de contrôle, le plus manuel',
          },
          {
            Application: '[GPT4All](https://nomic.ai/gpt4all)',
            Utilisation: 'Application de bureau',
            'Matériel (docs de l\'éditeur)': '8 Go de RAM pour les modèles 3B',
            Licence: 'MIT',
            Verdict: 'Recours : aucune mise à jour depuis le 27 mai 2025',
          },
          {
            Application: '[llamafile](https://github.com/mozilla-ai/llamafile)',
            Utilisation: 'Un seul fichier ; chat au terminal ou dans le navigateur',
            'Matériel (docs de l\'éditeur)': 'Fonctionne sans installation',
            Licence: 'Apache 2.0',
            Verdict: 'Portable ; lancé en ligne de commande',
          },
        ],
      },
      whichOne: {
        id: 'which-one',
        title: 'Quelle application choisir pour votre PC',
        content:
          '**Choisissez selon que vous utilisez un terminal ou non et selon votre système.** Utilisez ce raccourci :',
        columns: ['Votre situation', 'Choix'],
        rows: [
          {
            'Votre situation': 'Portable Windows, pas de terminal',
            Choix: 'Jan',
          },
          {
            'Votre situation': 'À l\'aise avec un terminal',
            Choix: 'Ollama',
          },
          {
            'Votre situation': 'Mac Apple Silicon (M1 ou plus récent)',
            Choix: 'Jan ou Ollama',
          },
          {
            'Votre situation': 'Mac Intel avec macOS 14 ou plus récent',
            Choix: 'Ollama (CPU seul)',
          },
          {
            'Votre situation': 'Linux, contrôle total des réglages',
            Choix: 'llama.cpp',
          },
          {
            'Votre situation': 'Portable Windows pro sans droits d\'administrateur',
            Choix: 'Ollama (installateur Windows : sans droits d\'administrateur)',
          },
          {
            'Votre situation': 'PC où vous ne pouvez rien installer',
            Choix: 'llamafile (un fichier, sans installation)',
          },
          {
            'Votre situation': 'PC Windows ou Linux, sans choix de modèle',
            Choix: 'GreenCube (gratuit ; non testé par PromptQuorum)',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text:
              'En cas de doute, commencez par Ollama si vous utilisez un terminal et par Jan sinon. Les deux fonctionnent avec le seul CPU. Sur un PC géré par votre employeur, vérifiez sa politique informatique avant d\'installer ou de lancer ces applications.',
          },
        ],
      },
      bestModels: {
        id: 'best-models',
        title: 'Modèles pour 8 Go de RAM, avec leur taille',
        content:
          '**Les tailles ci-dessous sont les tailles de téléchargement indiquées dans la bibliothèque Ollama ; laissez de la place pour la longueur de contexte et vos autres programmes.** Une quantification plus petite donne un fichier plus petit : Phi-4 Mini pèse 2.5 Go en Q4_K_M, 4.1 Go en Q8_0 et 7.7 Go en FP16.',
        columns: ['Modèle', 'Tag Ollama', 'Taille du fichier', 'Fenêtre de contexte'],
        rows: [
          {
            'Modèle': 'Llama 3.2 1B',
            'Tag Ollama': 'llama3.2:1b',
            'Taille du fichier': '1.3 Go',
            'Fenêtre de contexte': '128K',
          },
          {
            'Modèle': 'Llama 3.2 3B',
            'Tag Ollama': 'llama3.2:3b',
            'Taille du fichier': '2.0 Go',
            'Fenêtre de contexte': '128K',
          },
          {
            'Modèle': 'Phi-4 Mini 3.8B',
            'Tag Ollama': 'phi4-mini',
            'Taille du fichier': '2.5 Go',
            'Fenêtre de contexte': '128K',
          },
          {
            'Modèle': 'SmolLM2 1.7B (Q8_0)',
            'Tag Ollama': 'smollm2:1.7b',
            'Taille du fichier': '1.8 Go',
            'Fenêtre de contexte': '8K',
          },
          {
            'Modèle': 'Qwen3.5 0.8B',
            'Tag Ollama': 'qwen3.5:0.8b',
            'Taille du fichier': 'dès 1.2 Go',
            'Fenêtre de contexte': '256K',
          },
          {
            'Modèle': 'Qwen3.5 2B',
            'Tag Ollama': 'qwen3.5:2b',
            'Taille du fichier': 'dès 2.7 Go',
            'Fenêtre de contexte': '256K',
          },
          {
            'Modèle': 'Qwen3.5 4B',
            'Tag Ollama': 'qwen3.5:4b',
            'Taille du fichier': 'dès 3.3 Go',
            'Fenêtre de contexte': '256K',
          },
          {
            'Modèle': 'Granite 4.1 3B',
            'Tag Ollama': 'granite4.1:3b',
            'Taille du fichier': '2.1 Go',
            'Fenêtre de contexte': '128K',
          },
          {
            'Modèle': 'Ministral 3 3B',
            'Tag Ollama': 'ministral-3:3b',
            'Taille du fichier': '3.0 Go',
            'Fenêtre de contexte': '256K',
          },
          {
            'Modèle': 'Gemma 4 E2B',
            'Tag Ollama': 'gemma4:e2b',
            'Taille du fichier': 'dès 4.6 Go',
            'Fenêtre de contexte': '128K',
          },
        ],
        items: [
          '**Ollama :** `ollama pull llama3.2:3b`, puis `ollama run llama3.2:3b`. Ajoutez `--verbose` pour afficher les temps.',
          '**Jan :** ouvrez le Hub et regardez la mention « Fits », ou collez l\'identifiant ou le lien d\'un modèle Hugging Face. Jan peut aussi importer un fichier GGUF.',
          '**llama.cpp :** passez un fichier GGUF avec `-m`, ou récupérez-en un depuis Hugging Face avec `-hf <user>/<model>` ; la quantification est Q4_K_M par défaut.',
          '**SmolLM2 1.7B :** le tag par défaut `smollm2:1.7b` est une version Q8_0 de 1.8 Go ; la version Q4_K_M `smollm2:1.7b-instruct-q4_K_M` pèse 1.1 Go.',
          '**Licences :** les fiches Hugging Face de [Qwen3.5-4B](https://huggingface.co/Qwen/Qwen3.5-4B), [Granite 4.1 3B](https://huggingface.co/ibm-granite/granite-4.1-3b) et [Ministral 3 3B](https://huggingface.co/mistralai/Ministral-3-3B-Instruct-2512) indiquent Apache 2.0.',
        ],
        callouts: [
          {
            type: 'warning',
            text:
              'PromptQuorum n\'a testé aucun de ces modèles sur du matériel de 8 Go sans GPU et n\'a pas mesuré leur vitesse. Les tailles proviennent de la bibliothèque Ollama au 26 décembre 2026.',
          },
        ],
      },
      settings: {
        id: 'settings',
        title: 'Réglages utiles sur un PC modeste',
        content:
          '**Avec 8 Go de RAM et sans GPU, la longueur de contexte et le nombre de threads sont les deux réglages à vérifier en premier.** Mesurez chaque changement sur votre propre PC.',
        items: [
          '**Longueur de contexte.** Sur les PC avec moins de 24 GiB de VRAM, Ollama utilise 4k jetons par défaut. Dans l\'application Ollama, réduisez-la avec le curseur des réglages. Sans l\'application, démarrez le serveur avec `OLLAMA_CONTEXT_LENGTH=1024 ollama serve` (syntaxe de shell ; sous Windows, définissez la variable d\'environnement pour votre compte utilisateur comme le décrit la [FAQ d\'Ollama](https://github.com/ollama/ollama/blob/main/docs/faq.mdx), après avoir quitté Ollama). Dans llama.cpp, utilisez `-c 1024` ; sa valeur par défaut 0 reprend la longueur du modèle.',
          '**Threads.** llama.cpp règle le nombre de threads CPU avec `-t` et utilise -1 par défaut. Essayez un nombre égal à vos cœurs physiques et comparez les résultats.',
          '**Type de cache KV.** llama.cpp stocke le cache KV en f16 par défaut. `-ctk q8_0 -ctv q8_0` choisit le type q8_0 à la place.',
          '**Mesurez au lieu de deviner.** `ollama run <model> --verbose` affiche les temps après chaque réponse, et [llama-bench](https://github.com/ggml-org/llama.cpp/tree/master/tools/llama-bench) de llama.cpp indique la vitesse en jetons par seconde pour le nombre de threads choisi.',
          '**Confirmez le chemin CPU.** `ollama ps` montre comment le modèle chargé est réparti entre CPU et GPU.',
          '**Fermez les autres programmes avant de charger un modèle.** Les navigateurs et les applications de messagerie utilisent de la mémoire que le modèle pourrait utiliser.',
        ],
        callouts: [
          {
            type: 'tip',
            text:
              'Ne changez qu\'un réglage à la fois et relancez la même requête pour voir lequel a aidé.',
          },
        ],
      },
      igpu: {
        id: 'igpu',
        title: 'Graphiques intégrés : vérifier avant de s\'y fier',
        content:
          '**Considérez les graphiques intégrés comme facultatifs : vérifiez que l\'application les utilise vraiment et restez sur le CPU sinon.** PromptQuorum n\'a pas testé le déport de calcul sur les graphiques intégrés.',
        items: [
          '**Apple Silicon :** selon sa [documentation macOS](https://github.com/ollama/ollama/blob/main/docs/macos.mdx), Ollama prend en charge le CPU et le GPU sur les puces Apple M. Jan sur Mac exige Apple Silicon (M1 ou plus récent).',
          '**Mac Intel :** Ollama prend en charge les Mac x86 uniquement sur le CPU, avec macOS 14 ou plus récent.',
          '**Windows et Linux :** la [page GPU d\'Ollama](https://github.com/ollama/ollama/blob/main/docs/gpu.mdx) couvre les cartes NVIDIA, les cartes AMD via ROCm et d\'autres GPU via Vulkan. Cherchez-y votre puce exacte avant de compter sur le GPU.',
          '**Jan :** [ses prérequis Windows](https://docs.jan.ai/desktop/install/windows) listent une ligne GPU de 6 Go de VRAM minimum pour les cartes NVIDIA, AMD ou Intel Arc, et un CPU ARM64 ou x64 avec AVX2 pour la voie CPU.',
          '**Comment vérifier :** chargez un modèle, lisez la colonne du processeur dans `ollama ps` et comparez les temps que vous mesurez avec chaque configuration.',
        ],
        callouts: [
          {
            type: 'tip',
            text:
              'Un GPU intégré utilise une partie de la RAM système ; il n\'ajoute donc aucune capacité mémoire à un PC de 8 Go.',
          },
        ],
      },
      mistakes: {
        id: 'mistakes',
        title: 'Erreurs courantes sur un PC de 8 Go sans GPU',
        content:
          '**Cinq erreurs à éviter sur un PC de 8 Go sans GPU, chacune avec sa solution :**',
        items: [
          '**Charger un modèle dont le fichier remplit presque votre RAM.** Le fichier n\'est qu\'une partie de ce dont un modèle en cours d\'exécution a besoin. **Solution :** comparez la taille du fichier à votre RAM, cherchez la mention « Fits » de Jan et vérifiez `ollama ps` après le chargement.',
          '**Laisser la longueur de contexte par défaut.** Ollama démarre à 4k jetons sur les PC avec moins de 24 GiB de VRAM. **Solution :** réduisez-la dans les réglages de l\'application Ollama, avec `OLLAMA_CONTEXT_LENGTH` ou avec `-c` dans llama.cpp, si vous n\'avez pas besoin de longues entrées.',
          '**Faire tourner beaucoup de programmes à la fois.** Les onglets de navigateur et les applications de messagerie se disputent la mémoire avec le modèle. **Solution :** fermez-les avant de charger un modèle.',
          '**Télécharger Q8_0 ou FP16 par défaut.** Phi-4 Mini pèse 2.5 Go en Q4_K_M et 4.1 Go en Q8_0. **Solution :** commencez par la version la plus petite et ne passez à la suivante que si les réponses ne suffisent pas pour votre tâche.',
          '**Se fier à une valeur de vitesse relevée sur un autre PC.** Le CPU, la mémoire et le modèle changent tous le résultat. **Solution :** mesurez votre propre PC avec `--verbose` ou `llama-bench`.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquemment posées',
        faqs: [
          {
            q: 'Quelle IA locale fonctionne sur un PC avec 8 Go de RAM sans GPU ?',
            a:
              'Jan et Ollama sont les deux pour commencer. Jan indique 8 Go de RAM comme minimum sous Windows et c\'est le choix sans terminal. Ollama ne donne aucun minimum de RAM fixe et se pilote au terminal. Associez l\'un ou l\'autre à un modèle d\'environ 3 milliards de paramètres ou moins, comme Llama 3.2 3B (2.0 Go dans la bibliothèque Ollama). llama.cpp et llamafile sont des options en ligne de commande, et GPT4All n\'a plus reçu de mise à jour depuis le 27 mai 2025.',
          },
          {
            q: 'Puis-je faire tourner de l\'IA locale sans GPU ?',
            a:
              'Oui. Ollama, Jan, llama.cpp, GPT4All et llamafile peuvent tous fonctionner sur le CPU. Utilisez un petit modèle et vérifiez avec `ollama ps` qu\'il est chargé en mémoire système (100% CPU). Sous Windows, Jan exige un processeur ARM64 ou un processeur x64 avec AVX2. PromptQuorum n\'a pas testé la vitesse sur CPU seul ; mesurez donc votre propre PC avec `--verbose` ou `llama-bench`.',
          },
          {
            q: 'De combien de RAM ai-je besoin pour l\'IA locale ?',
            a:
              'Cela dépend du modèle. Les éditeurs indiquent : Jan 8 Go sous Windows, GPT4All 16 Go (8 Go pour les modèles 3B) et GreenCube 8 Go. Ollama et llama.cpp ne donnent aucun minimum fixe. Un fichier de modèle comme Phi-4 Mini (2.5 Go) doit tenir dans la RAM à côté de votre système d\'exploitation, et une longueur de contexte plus grande demande plus de mémoire.',
          },
          {
            q: 'Puis-je faire tourner de l\'IA locale avec 4 Go de RAM ?',
            a:
              'Aucune des applications ci-dessus n\'indique 4 Go comme configuration prise en charge : Jan, GPT4All et GreenCube citent 8 Go comme valeur la plus basse. Ollama et llama.cpp ne donnent aucun minimum, et les plus petits modèles du tableau sont Qwen3.5 0.8B (dès 1.2 Go) et Llama 3.2 1B (1.3 Go). Comparez la taille de chaque fichier à votre mémoire libre avant d\'essayer.',
          },
          {
            q: 'Un vieux processeur Intel ou AMD convient-il à l\'IA locale ?',
            a:
              'Cela dépend d\'AVX2. Jan exige sous Windows un processeur ARM64 ou un processeur x64 avec AVX2, c\'est-à-dire Intel Haswell (2013) ou plus récent, ou AMD Excavator (2015) ou plus récent. [Wikipédia](https://en.wikipedia.org/wiki/Advanced_Vector_Extensions) cite les modèles Intel Celeron et Pentium comme des exceptions qui n\'ont reçu AVX2 qu\'à partir de Tiger Lake (2020) ; vérifiez donc votre modèle exact. GPT4All cite Intel Core i3-2100, Pentium 7505, Celeron 6305 et AMD FX-4100 comme processeurs minimaux.',
          },
          {
            q: 'Les graphiques intégrés suffisent-ils pour l\'IA locale ?',
            a:
              'Considérez-les comme facultatifs. Ollama prend en charge les GPU Apple M sous macOS et cite les GPU NVIDIA, AMD (ROCm) et Vulkan sous Windows et Linux ; Jan indique 6 Go de VRAM minimum pour les cartes NVIDIA, AMD ou Intel Arc. Cherchez votre puce dans la [documentation GPU d\'Ollama](https://github.com/ollama/ollama/blob/main/docs/gpu.mdx), vérifiez avec `ollama ps` quel processeur exécute le modèle et restez sur le CPU si le GPU n\'est pas utilisé.',
          },
          {
            q: 'Windows 10 fonctionne-t-il encore pour l\'IA locale en 2026 ?',
            a:
              'Oui. Ollama exige Windows 10 22H2 ou plus récent (Famille ou Pro) et Jan exige Windows 10 ou plus récent. Microsoft a mis fin au support de Windows 10 le 14 octobre 2025, et son programme de [mises à jour de sécurité étendues](https://www.microsoft.com/en-us/windows/extended-security-updates) pour les PC particuliers inscrits se termine le 12 octobre 2027 ; prévoyez donc une mise à niveau ou une installation de Linux pour plus tard.',
          },
          {
            q: 'Faut-il encore installer GPT4All en 2026 ?',
            a:
              'Il s\'installe, mais sa dernière version est [v3.10.0](https://github.com/nomic-ai/gpt4all/releases/tag/v3.10.0) du 25 février 2025 et son dernier push de code date du 27 mai 2025. Sans nouvelles versions, les utilisateurs ne reçoivent aucun correctif publié ; considérez donc GPT4All comme peut-être plus maintenu et préférez Jan ou Ollama sur un PC que vous comptez garder.',
          },
          {
            q: 'L\'IA locale fonctionne-t-elle sur un Mac Intel avec 8 Go de RAM ?',
            a:
              'Peut-être. Ollama prend en charge les Mac Intel uniquement sur le CPU : ses [prérequis macOS](https://github.com/ollama/ollama/blob/main/docs/macos.mdx) indiquent macOS Sonoma (14) ou plus récent sur Apple M ou x86 (CPU seul), donc un Mac Intel qui ne peut pas exécuter macOS 14 n\'est pas couvert. Jan ne prend plus en charge les Mac Intel. llama.cpp peut aussi être compilé sur un Mac. PromptQuorum n\'a pas testé les vitesses sur Mac Intel.',
          },
          {
            q: 'Quel réglage d\'Ollama modifie la longueur de contexte ?',
            a:
              'Utilisez le curseur de longueur de contexte dans les réglages de l\'application Ollama. Sans l\'application, définissez `OLLAMA_CONTEXT_LENGTH` au démarrage du serveur, par exemple `OLLAMA_CONTEXT_LENGTH=1024 ollama serve`, comme décrit dans la [FAQ d\'Ollama](https://github.com/ollama/ollama/blob/main/docs/faq.mdx). Cette forme est une syntaxe de shell ; sous Windows, la FAQ explique comment définir des variables d\'environnement pour votre compte utilisateur dans les paramètres Windows, après avoir quitté Ollama. Sur les PC avec moins de 24 GiB de VRAM, la valeur par défaut est de 4k jetons.',
          },
          {
            q: 'Quels petits modèles tiennent sur un PC de 8 Go sans GPU ?',
            a:
              'D\'après la taille des fichiers dans la [bibliothèque Ollama](https://ollama.com/library) : Llama 3.2 1B (1.3 Go), Llama 3.2 3B (2.0 Go), Granite 4.1 3B (2.1 Go), Phi-4 Mini (3.8B, 2.5 Go) et Ministral 3 3B (3.0 Go). Qwen3.5 4B (dès 3.3 Go) dépasse la taille indicative de 3B, et Gemma 4 E2B pèse dès 4.6 Go, ce qui est juste. Commencez par un seul modèle et mesurez sur votre propre PC.',
          },
          {
            q: 'Puis-je utiliser un Chromebook ou un Raspberry Pi pour l\'IA locale ?',
            a:
              'Les Chromebook qui proposent l\'[environnement de développement Linux](https://support.google.com/chromebook/answer/9145439) de Google peuvent en principe exécuter des outils Linux, mais PromptQuorum n\'a pas testé l\'IA locale sur un Chromebook. Pour le Raspberry Pi, voyez les [meilleures applications d\'IA locale pour Raspberry Pi](/fr/power-local-llm/best-local-ai-apps-for-raspberry-pi).',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Meilleures applications d\'IA locale pour Windows](/fr/power-local-llm/best-local-ai-apps-for-windows) — l\'application adaptée à chaque usage sur un PC Windows.',
          '[Meilleures applications d\'IA locale pour Linux](/fr/power-local-llm/best-local-ai-apps-for-linux) — comment chaque application s\'installe sur un bureau Linux.',
          '[Meilleures applications d\'IA locale pour Raspberry Pi](/fr/power-local-llm/best-local-ai-apps-for-raspberry-pi) — si votre machine modeste est un ordinateur monocarte.',
          '[Meilleures applications d\'IA locale sans frais](/fr/power-local-llm/best-free-open-source-local-ai-apps) — des applications utilisables sans payer.',
          '[Meilleur LLM local sur CPU seul](/fr/local-llms/best-cpu-only-llm) — liste centrée sur les modèles pour les PC sans carte graphique.',
          '[App d\'IA locale la plus simple par OS : recommandations Windows, Mac, Linux](/fr/power-local-llm/easiest-local-ai-app-windows-mac-linux) — ce guide choisit une app par système d\'exploitation.',
          '[Meilleures apps LLM locales pour Android](/fr/power-local-llm/best-local-llm-apps-android) — alternative naturelle pour les utilisateurs modestes avec un smartphone Android récent.',
          '[Remplacer Zapier par des agents IA locaux](/fr/power-local-llm/replace-zapier-with-local-ai-agents) — automatisation de flux de travail avec des agents d\'IA locale.',
          '[LM Studio vs Jan vs GPT4All : quelle app IA locale gagne](/fr/power-local-llm/lm-studio-vs-jan-vs-gpt4all) — face-à-face si vous voulez aussi considérer LM Studio.',
          '[Meilleurs GPU à petit budget pour LLM locaux](/fr/local-llms/best-budget-gpus-local-llm) — pour quand vous serez prêt à sortir du territoire CPU seul.',
          '[Guide matériel LLM local](/fr/local-llms/local-llm-hardware-guide) — guide matériel détaillé sur la RAM, le CPU et le GPU.',
          '[Hub Power Local LLM](/fr/power-local-llm) — bibliothèque de guides complète pour le cluster.',
          '[Les meilleurs ordinateurs portables pour LLM locaux : guide d\'achat](/fr/power-local-llm/best-laptop-for-local-llm) -- alternative portable à un setup desktop complet pour les LLM locaux',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      url:
        'https://www.promptquorum.com/fr/power-local-llm/best-local-ai-app-low-end-pc',
      headline: 'Meilleure IA locale pour PC modeste : 8 Go de RAM et sans GPU (2026)',
      description:
        'Quelles applications et quels modèles d\'IA locale fonctionnent sur un PC avec 8 Go de RAM sans GPU : Ollama, Jan, llama.cpp, GPT4All et llamafile, avec tailles de fichiers, voies d\'installation et réglages CPU tirés des docs des éditeurs.',
      datePublished: '2026-05-07',
      dateModified: '2026-12-26',
      author: {
        '@type': 'Person',
        name: 'Hans Kuepper',
        sameAs: 'https://www.linkedin.com/in/hanskuepper/',
      },
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
        logo: {
          '@type': 'ImageObject',
          url: 'https://www.promptquorum.com/logo.svg',
        },
      },
      proficiencyLevel: 'Beginner',
      about: [
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
        {
          '@type': 'Thing',
          name: 'GPT4All',
        },
        {
          '@type': 'Thing',
          name: 'Jan (app IA locale)',
        },
        {
          '@type': 'Thing',
          name: 'llama.cpp',
        },
        {
          '@type': 'Thing',
          name: 'Phi-4 Mini',
        },
        {
          '@type': 'Thing',
          name: 'LLM local sur PC modeste',
        },
      ],
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['.article-intro', '.key-takeaways'],
      },
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Applications d\'IA locale pour PC avec 8 Go de RAM sans GPU',
      numberOfItems: 5,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Ollama',
          description:
            'Terminal et application de bureau pour Windows, macOS et Linux ; aucun minimum de RAM fixe ; fonctionne sur le CPU ; licence MIT.',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Jan',
          description:
            'Application de bureau open source ; 8 Go de RAM minimum sous Windows ; exige un processeur ARM64 ou x64 avec AVX2 ; marque chaque modèle Fits, May be slow ou Won\'t fit.',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'llama.cpp',
          description:
            'Moteur en ligne de commande avec binaires précompilés et builds CPU ; le fichier de modèle fixe le besoin en RAM ; licence MIT.',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'GPT4All',
          description:
            'Application de bureau indiquant 8 Go de RAM pour les modèles 3B ; dernière version v3.10.0 (25 février 2025) et aucune mise à jour depuis le 27 mai 2025, donc peut-être plus maintenue.',
        },
        {
          '@type': 'ListItem',
          position: 5,
          name: 'llamafile',
          description:
            'Exécuteur en un seul fichier sans installation, qui tourne sur la plupart des architectures de processeur ; sous Windows, seuls les exécutables de moins de 4 Go fonctionnent.',
        },
      ],
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      'itemListElement': [
        { '@type': 'ListItem', 'position': 1, 'name': 'Accueil', 'item': 'https://www.promptquorum.com/fr' },
        { '@type': 'ListItem', 'position': 2, 'name': 'Power Local LLM', 'item': 'https://www.promptquorum.com/fr/power-local-llm' },
        { '@type': 'ListItem', 'position': 3, 'name': 'Meilleures applications d\'IA locale pour PC modestes', 'item': 'https://www.promptquorum.com/fr/power-local-llm/best-local-ai-app-low-end-pc' },
      ],
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-26',
    last_full_refresh: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Easiest Desktop Apps',
    title: '低スペックPC向けローカルAI：8GB RAM・GPUなしで動くアプリとモデル（2026年）',
    seoTitle: '低スペックPC向けローカルAI｜8GB・GPUなし（2026年）',
    metaDescription:
      '低スペックPCでローカルAIを動かす方法。8GB RAMに収まるアプリとモデル、GPUなしでの使い方、ファイルサイズ、CPU向け設定を提供元の資料で整理しました。',
    twitterDescription: '8GB RAM・GPUなしのPCでローカルAIを動かす方法。動くアプリ、収まるモデル、効く設定を提供元の公式資料で確認しました。',
    current_models_mentioned: [
      'Phi-4 Mini',
      'Llama 3.2 3B',
      'Llama 3.2 1B',
      'SmolLM 2 1.7B',
      'Qwen3.5 4B',
      'Granite 4.1 3B',
      'Ministral 3 3B',
      'Gemma 4 E2B',
    ],
    current_hardware_mentioned: [
      '8GB RAM・専用GPUなし',
      'AVX2対応x64 CPU（Intel Haswell以降、AMD Excavator以降）またはARM64 CPU',
      'Intel Mac（x86、macOS 14以降）',
      'Apple Silicon搭載Mac（M1以降）',
    ],
    audience: '8GB RAMで専用GPUのない古いPCや低価格PCを使っていて、最初のローカルAIアプリを選ぶ人。',
    readTime: '13分で読める',
    educationalLevel: 'Beginner',
    primaryTerm: 'ロースペックPC ローカルAI',
    targetKeywords: ['ローカルai 低スペック', 'ローカルllm 低スペックpc', 'ローカルai 8gb', 'ローカルllm cpuのみ', 'ローカルai gpuなし'],
    intro:
      'ほかの環境については、[Windows](/ja/power-local-llm/best-local-ai-apps-for-windows)、[Linux](/ja/power-local-llm/best-local-ai-apps-for-linux)、[Raspberry Pi](/ja/power-local-llm/best-local-ai-apps-for-raspberry-pi)向けのローカルAIアプリ一覧と、[無料で使えるアプリ](/ja/power-local-llm/best-free-open-source-local-ai-apps)の一覧もご覧ください。',
    leadAnswerBlock:
      '**8GB RAM・GPUなしなら、クリックで使うJanか、ターミナルで使うOllamaを入れ、約3B（30億）パラメータ以下のモデルを選びます。[GPT4All](https://github.com/nomic-ai/gpt4all)は2025年5月27日以降更新がなく、メンテナンスが止まっている可能性があります。使う前に確認してください。**',
    quickAnswerTop: {
      ja: {
        question: '8GB RAM・GPUなしで動くローカルAIは？',
        answer:
          'JanとOllamaはどちらもCPUだけで動きます。Janはクリックで使えるアプリで、Windowsの最小要件に8GB RAMを挙げています。Ollamaはターミナルで使い、固定の最小要件はありません。モデルは約3B（30億）パラメータ以下から選びます。例えばLlama 3.2 3Bは2.0 GBです。',
        bullets: [
          'Jan：デスクトップアプリ、Windowsで最低8GB RAM、AVX2対応x64 CPUまたはARM64 CPUが必要',
          'Ollama：ターミナルとデスクトップアプリ、固定のRAM最小要件なし、MITライセンス',
          'llama.cppとllamafile：CPUで動くコマンドラインの選択肢',
          'GPT4All：2025年5月27日以降更新なし、メンテナンス停止の可能性',
          'モデルファイル：Llama 3.2 1Bは1.3 GB、Llama 3.2 3Bは2.0 GB、Phi-4 Miniは2.5 GB',
        ],
        updatedDate: '2026-12-26',
      },
    },
    toc: [
      {
        label: '重要ポイント',
        anchor: '#key-takeaways',
      },
      {
        label: '8GB RAMのPCで動くもの',
        anchor: '#8gb-ram',
      },
      {
        label: 'GPUなしでローカルAIを動かす方法',
        anchor: '#no-gpu',
      },
      {
        label: '8GB RAM・GPUなしで動くアプリの比較',
        anchor: '#comparison-table',
      },
      {
        label: 'PCに合うアプリの選び方',
        anchor: '#which-one',
      },
      {
        label: '8GB RAMに収まるモデルとファイルサイズ',
        anchor: '#best-models',
      },
      {
        label: '低スペックPCで効く設定',
        anchor: '#settings',
      },
      {
        label: '統合グラフィックス：使う前に確認する',
        anchor: '#igpu',
      },
      {
        label: '8GB・GPUなしPCでよくある間違い',
        anchor: '#mistakes',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: '関連記事',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**8GB RAM：** [Jan](https://docs.jan.ai/desktop/install/windows)はWindowsの最小要件に8GB RAMを挙げ、[GPT4All](https://github.com/nomic-ai/gpt4all/blob/main/gpt4all-chat/system_requirements.md)は3Bモデル向けに8GBを挙げています。[Ollama](https://ollama.com)とllama.cppは固定の最小要件を示していないため、選ぶモデルファイルが上限を決めます。',
          '**GPUなし：** Ollama、Jan、llama.cpp、GPT4All、llamafileはいずれもCPUで動かせます。JanはWindowsでAVX2対応のx64 CPUまたはARM64 CPUが必要です。',
          '**まずはJanかOllamaから。** Janはクリックで使えるアプリです。Ollamaはターミナル向けで、Windows、macOS、Linuxで動きます。[Windows版インストーラー](https://github.com/ollama/ollama/blob/main/docs/windows.mdx)は管理者権限が不要で、標準ではホームフォルダにインストールされます。',
          '**約3B（30億）パラメータ以下のモデルを選びます。** Ollamaライブラリでは、Llama 3.2 3Bは2.0 GB、Granite 4.1 3Bは2.1 GBです。Phi-4 Mini（3.8B、2.5 GB）はそれよりやや大きめです。',
          '**GPT4Allは2025年5月27日以降更新がありません**（最新リリースは2025年2月25日の[v3.10.0](https://github.com/nomic-ai/gpt4all/releases/tag/v3.10.0)）。メンテナンスが止まっている可能性があるため、予備として考えてください。',
          '**このページに速度の数値はありません**。PromptQuorumはこれらのアプリを8GBのハードウェアでテストしていません。`ollama run <model> --verbose`またはllama.cppの`llama-bench`で、お使いのPCを計測してください。',
          '**ファイルがRAMをほぼ埋めるモデルは避けます。** Gemma 4 E4BはOllamaライブラリで6.6 GBからあり、8GBのPCでは余裕がほとんど残りません。',
        ],
      },
      ram8gb: {
        id: '8gb-ram',
        title: '8GB RAMのPCで動くもの',
        content:
          '**8GB RAMでは、約30億パラメータ以下のモデルを使い、ファイルは8GBよりかなり小さいものにします。OSやほかのプログラムもメモリを使うためです。** Ollamaライブラリには各モデルのファイルサイズが載っているので、ダウンロード前に収まるかどうか確認できます。',
        items: [
          '**提供元の説明：** [Jan](https://docs.jan.ai/desktop/install/windows)はWindowsの最小要件に8GB RAM（推奨は16GB）を挙げています。Macでは、[Janのドキュメント](https://docs.jan.ai/desktop/install/mac)によれば8GBで3Bまでのモデルが通常は快適に動きます。[GPT4All](https://github.com/nomic-ai/gpt4all/blob/main/gpt4all-chat/system_requirements.md)は16GB、3Bモデルなら8GBとしています。[GreenCube](https://greencube.app)は8GB以上のRAMを積んだWindowsまたはLinuxで動くとしています。Ollamaとllama.cppは固定のRAM最小要件を示していません。',
          '**約3Bパラメータ以下から始めます。** Ollamaライブラリでは、Llama 3.2 3Bは2.0 GB、Granite 4.1 3Bは2.1 GBです。Phi-4 Mini（3.8B、2.5 GB）はそれよりやや大きめです。ほかのモデルは下の表にあります。',
          '**ファイルサイズはメモリの一部にすぎません。** [Ollamaのドキュメント](https://github.com/ollama/ollama/blob/main/docs/context-length.mdx)によると、コンテキスト長を大きくするとモデルに必要なメモリが増えます。VRAMが24 GiB未満のマシン、つまりこのガイドのすべてのPCでは、既定のコンテキストは4kトークンです。',
          '**ダウンロード前に収まるか確認します。** [JanのモデルHub](https://docs.jan.ai/desktop/manage-models)は、各モデルをお使いのハードウェア向けに「Fits」「May be slow」「Won\'t fit」で表示します。',
          '**読み込み後にも確認します。** Ollamaでは`ollama ps`で、読み込んだモデルと使用中のプロセッサ、コンテキスト長を確認できます。',
          '**大きなモデルは試してみる扱いです。** ファイルサイズでは、Granite 4.1 8Bは5.3 GB、Ministral 3 8Bは6.0 GB、Gemma 4 E4Bは6.6 GBからです（Ollamaライブラリ）。OSとコンテキストを数える前に、8GBのPCの大半を使ってしまいます。',
        ],
        callouts: [
          {
            type: 'note',
            text:
              'PromptQuorumはこれらのアプリを8GBのハードウェアでテストしていないため、このページにはトークン毎秒の数値を載せていません。お使いのPCを計測する方法は設定のセクションにあります。',
          },
        ],
      },
      noGpu: {
        id: 'no-gpu',
        title: 'GPUなしでローカルAIを動かす方法',
        content:
          '**このガイドのアプリはどれもCPUだけで動かせます。グラフィックスカードは不要です。** 必要なのは、小さなモデルを選ぶことと、アプリが想定どおりCPUを使っているか確認することです。',
        items: [
          '**Ollama：** `ollama ps`で使用中のプロセッサが分かります。[OllamaのFAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)によると、100% CPUはモデルがすべてシステムメモリに読み込まれたことを意味します。Intel Macでは、[macOSのドキュメント](https://github.com/ollama/ollama/blob/main/docs/macos.mdx)のとおりCPUのみで動きます。',
          '**Jan：** [ドキュメント](https://docs.jan.ai/desktop/manage-models)によると、llama.cppエンジンがGGUFモデルをCPUまたはGPUでローカル実行します。WindowsではARM64 CPU、またはx64でAVX2対応のCPU、つまりIntel Haswell（2013年）以降またはAMD Excavator（2015年）以降が必要です（[JanのWindows要件](https://docs.jan.ai/desktop/install/windows)）。',
          '**llama.cpp：** [リリースページ](https://github.com/ggml-org/llama.cpp/releases)から構築済みバイナリをダウンロードするか、[ビルドガイド](https://github.com/ggml-org/llama.cpp/blob/master/docs/build.md)のとおり`cmake -B build`と`cmake --build build --config Release`でCPU向けにビルドします。',
          '**llamafile：** [Mozillaのllamafile](https://github.com/mozilla-ai/llamafile)は、モデルと実行環境を1つのファイルにまとめたもので、ほとんどのOSとCPUアーキテクチャでインストールなしに動きます。Windowsでは4GB未満の実行ファイルのみ動作します。',
          '**GPT4All：** [システム要件](https://github.com/nomic-ai/gpt4all/blob/main/gpt4all-chat/system_requirements.md)では、最小のCPUとしてIntel Core i3-2100、Pentium 7505、Celeron 6305、AMD FX-4100が挙げられています。',
          '**AVX2を確認します。** [Wikipedia](https://en.wikipedia.org/wiki/Advanced_Vector_Extensions)によると、IntelはHaswell（2013年）以降のチップにAVX2を備えていますが、CeleronとPentiumのモデルはTiger Lake（2020年）以降です。お使いのCPUの正確な型番は、メーカーの仕様で確認してください。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '応答が遅すぎる場合は、ほかを変える前に小さなモデルへ切り替えてください。Llama 3.2 1BはOllamaライブラリで1.3 GBです。',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: '8GB RAM・GPUなしで動くアプリの比較',
        content:
          '**CPUで動くアプリは5つです：Ollama、Jan、llama.cpp、GPT4All、llamafile。** 表は速度テストではなく、各提供元のハードウェア情報と、各アプリのディレクトリ記録に基づいています。GitHubの最新リリース（2026年12月26日時点）：Ollama [v0.40.26](https://github.com/ollama/ollama/releases/tag/v0.40.26)（2026年12月24日）、Jan [v0.8.8](https://github.com/janhq/jan/releases)（2026年10月28日）、llama.cpp [v1.2.0](https://github.com/ggml-org/llama.cpp/releases)（2026年12月16日）、GPT4All [v3.10.0](https://github.com/nomic-ai/gpt4all/releases/tag/v3.10.0)（2025年2月25日、最後のコードpushは2025年5月27日）。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text:
              '8GB RAM・GPUなしでは、Jan（クリック操作）とOllama（ターミナル）の2つから始めて、約3Bパラメータ以下のモデルと組み合わせます。',
          },
          {
            type: 'plain-terms',
            text:
              'JanかOllamaをインストールし、Llama 3.2 3B（Ollamaライブラリで2.0 GB）のような小さなモデルをダウンロードして質問します。Ollamaでは`ollama run llama3.2:3b`です。Janは各モデルをお使いのハードウェア向けに「Fits」「May be slow」「Won\'t fit」で表示します。',
          },
        ],
        callouts: [
          {
            type: 'note',
            text:
              'Mac：JanはmacOS 13.6以降のApple Silicon（M1以降）が必要で、Intel Macにはもう対応していません。macOSのOllamaはmacOS 14（Sonoma）以降が必要で、Apple Mシリーズチップ（GPU対応）か、x86 Macで（CPUのみ）動きます。',
          },
        ],
        columns: ['アプリ', '使い方', 'ハードウェア（提供元資料）', 'ライセンス', '評価'],
        rows: [
          {
            'アプリ': '[Ollama](https://ollama.com)',
            '使い方': 'ターミナルとデスクトップアプリ',
            'ハードウェア（提供元資料）': 'Windows 10 22H2以降、macOS 14以降',
            'ライセンス': 'MIT',
            '評価': 'ターミナルを使うなら第一候補',
          },
          {
            'アプリ': '[Jan](https://jan.ai)',
            '使い方': 'デスクトップアプリ',
            'ハードウェア（提供元資料）': '最低8GB RAM、AVX2対応x64またはARM64 CPU',
            'ライセンス': 'Apache 2.0（派生版）',
            '評価': 'ターミナルなしなら第一候補',
          },
          {
            'アプリ': '[llama.cpp](https://github.com/ggml-org/llama.cpp)',
            '使い方': 'コマンドライン',
            'ハードウェア（提供元資料）': 'CPU向けビルド、RAMはモデル次第',
            'ライセンス': 'MIT',
            '評価': '自由度は高いが手作業が多い',
          },
          {
            'アプリ': '[GPT4All](https://nomic.ai/gpt4all)',
            '使い方': 'デスクトップアプリ',
            'ハードウェア（提供元資料）': '3Bモデルに8GB RAM',
            'ライセンス': 'MIT',
            '評価': '予備：2025年5月27日以降更新なし',
          },
          {
            'アプリ': '[llamafile](https://github.com/mozilla-ai/llamafile)',
            '使い方': '1ファイル、ターミナルチャットまたはブラウザUI',
            'ハードウェア（提供元資料）': 'インストールなしで動作',
            'ライセンス': 'Apache 2.0',
            '評価': '持ち運びやすい、コマンドラインから起動',
          },
        ],
      },
      whichOne: {
        id: 'which-one',
        title: 'PCに合うアプリの選び方',
        content: '**ターミナルを使うかどうかと、お使いのシステムで選びます。** 目安は次のとおりです。',
        columns: ['状況', '選択'],
        rows: [
          {
            '状況': 'Windowsノート、ターミナルは使わない',
            '選択': 'Jan',
          },
          {
            '状況': 'ターミナルに抵抗がない',
            '選択': 'Ollama',
          },
          {
            '状況': 'Apple Silicon搭載Mac（M1以降）',
            '選択': 'JanまたはOllama',
          },
          {
            '状況': 'macOS 14以降のIntel Mac',
            '選択': 'Ollama（CPUのみ）',
          },
          {
            '状況': 'Linuxで設定を細かく制御したい',
            '選択': 'llama.cpp',
          },
          {
            '状況': '管理者権限のないWindowsの業務用ノートPC',
            '選択': 'Ollama（Windows版インストーラーは管理者権限が不要）',
          },
          {
            '状況': '何もインストールできないPC',
            '選択': 'llamafile（1ファイル、インストール不要）',
          },
          {
            '状況': 'WindowsまたはLinuxのPC、モデル選びは不要',
            '選択': 'GreenCube（無料、PromptQuorumは未テスト）',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text:
              '迷ったら、ターミナルを使うならOllama、使わないならJanから始めてください。どちらもCPUだけで動きます。会社が管理しているPCでは、インストールや起動の前に勤務先のIT規定を確認してください。',
          },
        ],
      },
      bestModels: {
        id: 'best-models',
        title: '8GB RAMに収まるモデルとファイルサイズ',
        content:
          '**以下のサイズはOllamaライブラリに載っているダウンロードサイズです。コンテキスト長とほかのプログラム用に余裕を残してください。** 量子化が小さいほどファイルも小さくなります。Phi-4 MiniはQ4_K_Mで2.5 GB、Q8_0で4.1 GB、FP16で7.7 GBです。',
        columns: ['モデル', 'Ollamaタグ', 'ファイルサイズ', 'コンテキスト長'],
        rows: [
          {
            'モデル': 'Llama 3.2 1B',
            'Ollamaタグ': 'llama3.2:1b',
            'ファイルサイズ': '1.3 GB',
            'コンテキスト長': '128K',
          },
          {
            'モデル': 'Llama 3.2 3B',
            'Ollamaタグ': 'llama3.2:3b',
            'ファイルサイズ': '2.0 GB',
            'コンテキスト長': '128K',
          },
          {
            'モデル': 'Phi-4 Mini 3.8B',
            'Ollamaタグ': 'phi4-mini',
            'ファイルサイズ': '2.5 GB',
            'コンテキスト長': '128K',
          },
          {
            'モデル': 'SmolLM2 1.7B (Q8_0)',
            'Ollamaタグ': 'smollm2:1.7b',
            'ファイルサイズ': '1.8 GB',
            'コンテキスト長': '8K',
          },
          {
            'モデル': 'Qwen3.5 0.8B',
            'Ollamaタグ': 'qwen3.5:0.8b',
            'ファイルサイズ': '1.2 GB〜',
            'コンテキスト長': '256K',
          },
          {
            'モデル': 'Qwen3.5 2B',
            'Ollamaタグ': 'qwen3.5:2b',
            'ファイルサイズ': '2.7 GB〜',
            'コンテキスト長': '256K',
          },
          {
            'モデル': 'Qwen3.5 4B',
            'Ollamaタグ': 'qwen3.5:4b',
            'ファイルサイズ': '3.3 GB〜',
            'コンテキスト長': '256K',
          },
          {
            'モデル': 'Granite 4.1 3B',
            'Ollamaタグ': 'granite4.1:3b',
            'ファイルサイズ': '2.1 GB',
            'コンテキスト長': '128K',
          },
          {
            'モデル': 'Ministral 3 3B',
            'Ollamaタグ': 'ministral-3:3b',
            'ファイルサイズ': '3.0 GB',
            'コンテキスト長': '256K',
          },
          {
            'モデル': 'Gemma 4 E2B',
            'Ollamaタグ': 'gemma4:e2b',
            'ファイルサイズ': '4.6 GB〜',
            'コンテキスト長': '128K',
          },
        ],
        items: [
          '**Ollama：** `ollama pull llama3.2:3b`のあと`ollama run llama3.2:3b`を実行します。`--verbose`を付けると所要時間が表示されます。',
          '**Jan：** Hubを開いて「Fits」の表示を確認するか、Hugging FaceのモデルIDやリンクを貼り付けます。GGUFファイルのインポートにも対応しています。',
          '**llama.cpp：** GGUFファイルは`-m`で指定するか、`-hf <user>/<model>`でHugging Faceから取得します。量子化の既定はQ4_K_Mです。',
          '**SmolLM2 1.7B：** 既定のタグ`smollm2:1.7b`はQ8_0ビルドで1.8 GBです。Q4_K_Mビルドの`smollm2:1.7b-instruct-q4_K_M`は1.1 GBです。',
          '**ライセンス：** [Qwen3.5-4B](https://huggingface.co/Qwen/Qwen3.5-4B)、[Granite 4.1 3B](https://huggingface.co/ibm-granite/granite-4.1-3b)、[Ministral 3 3B](https://huggingface.co/mistralai/Ministral-3-3B-Instruct-2512)のHugging Faceモデルカードには、Apache 2.0と記載されています。',
        ],
        callouts: [
          {
            type: 'warning',
            text:
              'PromptQuorumは、これらのモデルを8GBのCPUのみのハードウェアでテストしておらず、速度も計測していません。サイズは2026年12月26日時点のOllamaライブラリによります。',
          },
        ],
      },
      settings: {
        id: 'settings',
        title: '低スペックPCで効く設定',
        content: '**8GB RAM・GPUなしでは、コンテキスト長とスレッド数をまず確認します。** 変更のたびに、お使いのPCで計測してください。',
        items: [
          '**コンテキスト長。** VRAMが24 GiB未満のPCでは、Ollamaの既定は4kトークンです。Ollamaアプリでは、設定のスライダーで小さい値にできます。アプリなしなら`OLLAMA_CONTEXT_LENGTH=1024 ollama serve`でサーバーを起動します（シェルの構文です。Windowsでは、[OllamaのFAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)にあるとおり、Ollamaを終了してからユーザーアカウントの環境変数を設定します）。llama.cppでは`-c 1024`を使います。既定の0はモデルから長さを取ります。',
          '**スレッド数。** llama.cppはCPUスレッド数を`-t`で指定し、既定は-1です。物理コア数と同じ値を試し、結果を比べてください。',
          '**KVキャッシュの型。** llama.cppのKVキャッシュは既定でf16です。`-ctk q8_0 -ctv q8_0`でq8_0型に変えられます。',
          '**推測せず計測します。** `ollama run <model> --verbose`は各応答のあとに所要時間を表示し、llama.cppの[llama-bench](https://github.com/ggml-org/llama.cpp/tree/master/tools/llama-bench)は指定したスレッド数でのトークン毎秒の速度を報告します。',
          '**CPUで動いているか確認します。** `ollama ps`で、読み込んだモデルがCPUとGPUにどう分かれているか分かります。',
          '**モデルを読み込む前にほかのプログラムを閉じます。** ブラウザやチャットアプリは、モデルが使えるはずのメモリを使います。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '設定は一度に1つだけ変え、同じプロンプトで再実行すると、どの変更が効いたか分かります。',
          },
        ],
      },
      igpu: {
        id: 'igpu',
        title: '統合グラフィックス：使う前に確認する',
        content:
          '**統合グラフィックスは任意と考え、アプリが実際に使っているか確認し、使っていなければCPUのままにします。** PromptQuorumは統合グラフィックスへのオフロードをテストしていません。',
        items: [
          '**Apple Silicon：** [macOSのドキュメント](https://github.com/ollama/ollama/blob/main/docs/macos.mdx)によると、OllamaはAppleのMシリーズチップでCPUとGPUに対応しています。MacのJanにはApple Silicon（M1以降）が必要です。',
          '**Intel Mac：** Ollamaはx86 MacをCPUのみで対応します（macOS 14以降）。',
          '**WindowsとLinux：** [OllamaのGPUページ](https://github.com/ollama/ollama/blob/main/docs/gpu.mdx)は、NVIDIAのカード、ROCm経由のAMDのカード、Vulkan経由のその他のGPUを扱っています。GPUの利用を期待する前に、お使いのチップをそこで調べてください。',
          '**Jan：** [Windowsの要件](https://docs.jan.ai/desktop/install/windows)には、NVIDIA、AMD、Intel Arcのカード向けにVRAM 6GB以上というGPU欄と、CPU側のAVX2対応x64 CPUまたはARM64 CPUが挙げられています。',
          '**確認方法：** モデルを読み込み、`ollama ps`のプロセッサ欄を読み、それぞれの設定で計測した所要時間を比べます。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '統合GPUはシステムRAMの一部を使うため、8GBのPCにメモリ容量は増えません。',
          },
        ],
      },
      mistakes: {
        id: 'mistakes',
        title: '8GB・GPUなしPCでよくある間違い',
        content: '**8GB・GPUなしのPCで避けたい5つの間違いと、その対処法です。**',
        items: [
          '**ファイルがRAMをほぼ埋めるモデルを読み込む。** ファイルは、動作中のモデルが必要とするメモリの一部にすぎません。**対処：** ファイルサイズをRAMと比べ、Janの「Fits」表示を探し、読み込み後に`ollama ps`を確認します。',
          '**コンテキスト長を既定のままにする。** VRAMが24 GiB未満のPCでは、Ollamaは4kトークンで始まります。**対処：** 長い入力が不要なら、Ollamaアプリの設定か`OLLAMA_CONTEXT_LENGTH`（llama.cppでは`-c`）で小さくします。',
          '**多くのプログラムを同時に動かす。** ブラウザのタブやチャットアプリは、モデルとメモリを奪い合います。**対処：** モデルを読み込む前に閉じます。',
          '**既定でQ8_0やFP16をダウンロードする。** Phi-4 MiniはQ4_K_Mで2.5 GB、Q8_0で4.1 GBです。**対処：** 小さいビルドから始め、作業に足りないときだけ上げます。',
          '**別のPCの速度の数値を信じる。** CPU、メモリ、モデルのすべてが結果を変えます。**対処：** `--verbose`か`llama-bench`で自分のPCを計測します。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: '8GB RAM・GPUなしのPCで動くローカルAIはどれですか？',
            a:
              '始めるならJanとOllamaの2つです。JanはWindowsの最小要件に8GB RAMを挙げており、ターミナルなしで使えます。Ollamaは固定のRAM最小要件を示さず、ターミナルで使います。どちらも約3B（30億）パラメータ以下のモデルと組み合わせます。例えばOllamaライブラリで2.0 GBのLlama 3.2 3Bです。llama.cppとllamafileはコマンドライン向けの選択肢で、GPT4Allは2025年5月27日以降更新がありません。',
          },
          {
            q: 'GPUなしでローカルAIを動かせますか？',
            a:
              'はい。Ollama、Jan、llama.cpp、GPT4All、llamafileはいずれもCPUで動かせます。小さなモデルを使い、`ollama ps`でシステムメモリに読み込まれていること（100% CPU）を確認してください。JanはWindowsでAVX2対応のx64 CPUまたはARM64 CPUが必要です。PromptQuorumはCPUのみの速度をテストしていないため、`--verbose`か`llama-bench`でお使いのPCを計測してください。',
          },
          {
            q: 'ローカルAIにはどれくらいのRAMが必要ですか？',
            a:
              'モデル次第です。提供元の記載は、JanがWindowsで8GB、GPT4Allが16GB（3Bモデルは8GB）、GreenCubeが8GBです。Ollamaとllama.cppは固定の最小要件を示していません。Phi-4 Mini（2.5 GB）のようなモデルファイルは、OSと並んでRAMに収まる必要があり、コンテキスト長を大きくするとメモリも増えます。',
          },
          {
            q: '4GB RAMでローカルAIを動かせますか？',
            a:
              '上のアプリのどれも、4GBを対応環境として挙げていません。Jan、GPT4All、GreenCubeが挙げる最小値は8GBです。Ollamaとllama.cppは最小要件を示しておらず、表で最も小さいモデルはQwen3.5 0.8B（1.2 GBから）とLlama 3.2 1B（1.3 GB）です。試す前に、各ファイルのサイズを空きメモリと比べてください。',
          },
          {
            q: '古いIntelやAMDのCPUでもローカルAIは動きますか？',
            a:
              'AVX2次第です。JanはWindowsでARM64 CPU、またはAVX2対応のx64 CPU、つまりIntel Haswell（2013年）以降またはAMD Excavator（2015年）以降が必要です。[Wikipedia](https://en.wikipedia.org/wiki/Advanced_Vector_Extensions)は、IntelのCeleronとPentiumのモデルを例外とし、AVX2を備えたのはTiger Lake（2020年）以降としています。お使いの型番を確認してください。GPT4Allは最小CPUとしてIntel Core i3-2100、Pentium 7505、Celeron 6305、AMD FX-4100を挙げています。',
          },
          {
            q: '統合グラフィックスでローカルAIには十分ですか？',
            a:
              '任意のものと考えてください。OllamaはmacOSでAppleのMシリーズGPUに対応し、WindowsとLinuxではNVIDIA、AMD（ROCm）、VulkanのGPUを挙げています。JanはNVIDIA、AMD、Intel Arcのカード向けにVRAM 6GB以上を挙げています。[OllamaのGPUドキュメント](https://github.com/ollama/ollama/blob/main/docs/gpu.mdx)でお使いのチップを調べ、`ollama ps`でどのプロセッサがモデルを動かしているか確認し、GPUが使われていなければCPUのままにします。',
          },
          {
            q: '2026年でもWindows 10はローカルAIに使えますか？',
            a:
              'はい。OllamaはWindows 10 22H2以降（HomeまたはPro）、JanはWindows 10以降が必要です。MicrosoftはWindows 10のサポートを2025年10月14日に終了しており、登録した個人向けPCの[拡張セキュリティ更新](https://www.microsoft.com/en-us/windows/extended-security-updates)プログラムは2027年10月12日に終了します。今後のアップグレードやLinuxの導入を計画してください。',
          },
          {
            q: '2026年でもGPT4Allをインストールすべきですか？',
            a:
              'インストールはできますが、最新リリースは2025年2月25日の[v3.10.0](https://github.com/nomic-ai/gpt4all/releases/tag/v3.10.0)で、最後のコードpushは2025年5月27日です。新しいリリースがなければ、公開された修正は届きません。GPT4Allはメンテナンスが止まっている可能性があるものとして扱い、使い続けるPCにはJanかOllamaを選んでください。',
          },
          {
            q: 'Intel Macの8GB RAMでローカルAIは動きますか？',
            a:
              '動く可能性があります。OllamaはIntel MacをCPUのみで対応しています。[macOSの要件](https://github.com/ollama/ollama/blob/main/docs/macos.mdx)には、AppleのMシリーズまたはx86（CPUのみ）でmacOS Sonoma（14）以降と記載されているため、macOS 14を実行できないIntel Macは対象外です。JanはもうIntel Macに対応していません。llama.cppもMac上でビルドできます。PromptQuorumはIntel Macでの速度をテストしていません。',
          },
          {
            q: 'Ollamaのどの設定でコンテキスト長を変えられますか？',
            a:
              'Ollamaアプリの設定にあるコンテキスト長のスライダーを使います。アプリなしで使う場合は、サーバーの起動時に`OLLAMA_CONTEXT_LENGTH`を設定します。例：`OLLAMA_CONTEXT_LENGTH=1024 ollama serve`（[OllamaのFAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)参照）。この書き方はシェルの構文です。WindowsではOllamaを終了してから、Windowsの設定でユーザーアカウントの環境変数を設定する手順がFAQに書かれています。VRAMが24 GiB未満のPCでは、既定は4kトークンです。',
          },
          {
            q: 'GPUなしの8GB PCで動く小さなモデルはどれですか？',
            a:
              '[Ollamaライブラリ](https://ollama.com/library)のファイルサイズでは、Llama 3.2 1B（1.3 GB）、Llama 3.2 3B（2.0 GB）、Granite 4.1 3B（2.1 GB）、Phi-4 Mini（3.8B、2.5 GB）、Ministral 3 3B（3.0 GB）です。Qwen3.5 4B（3.3 GBから）は3Bの目安を超えており、Gemma 4 E2Bは4.6 GBからでぎりぎりです。1つから始めて、お使いのPCで計測してください。',
          },
          {
            q: 'ChromebookやRaspberry PiでローカルAIは使えますか？',
            a:
              'GoogleのLinux開発環境（[Linux development environment](https://support.google.com/chromebook/answer/9145439)）を使えるChromebookなら、原理的にはLinuxのツールを実行できますが、PromptQuorumはChromebookでのローカルAIをテストしていません。Raspberry Piについては、[Raspberry Pi向けローカルAIアプリ](/ja/power-local-llm/best-local-ai-apps-for-raspberry-pi)をご覧ください。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Windows向けローカルAIアプリおすすめ](/ja/power-local-llm/best-local-ai-apps-for-windows) — WindowsのPCで用途ごとに選ぶアプリ。',
          '[Linux向けローカルAIアプリおすすめ](/ja/power-local-llm/best-local-ai-apps-for-linux) — Linuxデスクトップでの各アプリのインストール方法。',
          '[Raspberry Pi向けローカルAIアプリおすすめ](/ja/power-local-llm/best-local-ai-apps-for-raspberry-pi) — 低スペックな機器がシングルボードコンピューターの場合。',
          '[無料で使えるローカルAIアプリ](/ja/power-local-llm/best-free-open-source-local-ai-apps) — 料金を払わずに使えるアプリ。',
          '[CPUのみで動くローカルLLM](/ja/local-llms/best-cpu-only-llm) — グラフィックスカードのないPC向けのモデル中心の一覧。',
          '[OS別最簡ローカルAIアプリ：Windows、Mac、Linuxの推奨](/ja/power-local-llm/easiest-local-ai-app-windows-mac-linux) — このガイドはOSごとにアプリを1つ選びます。',
          '[Android向けベストローカルLLMアプリ](/ja/power-local-llm/best-local-llm-apps-android) — 最新Android端末を持つロースペックユーザーの自然な代替肢。',
          '[ローカルAIエージェントでZapierを置き換える](/ja/power-local-llm/replace-zapier-with-local-ai-agents) — ローカルAIエージェントによるワークフロー自動化。',
          '[LM Studio vs Jan vs GPT4All：勝つローカルAIアプリは](/ja/power-local-llm/lm-studio-vs-jan-vs-gpt4all) — LM Studioも候補に入れる場合の直接比較。',
          '[ローカルLLM向けベスト予算GPU](/ja/local-llms/best-budget-gpus-local-llm) — CPU専用領域から脱却する準備ができた時に。',
          '[ローカルLLMハードウェアガイド](/ja/local-llms/local-llm-hardware-guide) — RAM、CPU、GPUのトレードオフを詳しく解説するハードウェアガイド。',
          '[Power Local LLMハブ](/ja/power-local-llm) — クラスター完全ガイドライブラリ。',
          '[ローカルLLM向けノートパソコンのおすすめ：購入ガイド](/ja/power-local-llm/best-laptop-for-local-llm) -- ローカルLLMを動かすためのフルデスクトップセットアップに代わるポータブルな選択肢',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      url:
        'https://www.promptquorum.com/ja/power-local-llm/best-local-ai-app-low-end-pc',
      headline: '低スペックPC向けローカルAI：8GB RAM・GPUなしで動くアプリとモデル（2026年）',
      description:
        '8GB RAM・GPUなしのPCで動くローカルAIアプリとモデル：Ollama、Jan、llama.cpp、GPT4All、llamafileを、提供元の資料に基づくファイルサイズ、インストール方法、CPU設定とともに紹介します。',
      datePublished: '2026-05-07',
      dateModified: '2026-12-26',
      author: {
        '@type': 'Organization',
        name: 'PromptQuorum',
      },
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
        logo: {
          '@type': 'ImageObject',
          url: 'https://www.promptquorum.com/logo.svg',
        },
      },
      proficiencyLevel: 'Beginner',
      about: [
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
        {
          '@type': 'Thing',
          name: 'GPT4All',
        },
        {
          '@type': 'Thing',
          name: 'Jan（ローカルAIアプリ）',
        },
        {
          '@type': 'Thing',
          name: 'llama.cpp',
        },
        {
          '@type': 'Thing',
          name: 'Phi-4 Mini',
        },
        {
          '@type': 'Thing',
          name: 'ロースペックPCのローカルLLM',
        },
      ],
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['.article-intro', '.key-takeaways'],
      },
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: '8GB RAM・GPUなしのPC向けローカルAIアプリ',
      numberOfItems: 5,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Ollama',
          description: 'Windows、macOS、Linux向けのターミナルとデスクトップアプリ。固定のRAM最小要件なし。CPUで動作。MITライセンス。',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Jan',
          description:
            'オープンソースのデスクトップアプリ。Windowsで最低8GB RAM。AVX2対応x64 CPUまたはARM64 CPUが必要。各モデルをFits、May be slow、Won\'t fitで表示。',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'llama.cpp',
          description: '構築済みバイナリとCPU向けビルドを備えたコマンドラインエンジン。必要なRAMはモデルファイル次第。MITライセンス。',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'GPT4All',
          description:
            '3Bモデルに8GB RAMを挙げるデスクトップアプリ。最新リリースはv3.10.0（2025年2月25日）で、2025年5月27日以降更新がなく、メンテナンス停止の可能性。',
        },
        {
          '@type': 'ListItem',
          position: 5,
          name: 'llamafile',
          description: 'インストール不要で、ほとんどのCPUアーキテクチャで動く1ファイルの実行環境。Windowsでは4GB未満の実行ファイルのみ動作。',
        },
      ],
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      'itemListElement': [
        { '@type': 'ListItem', 'position': 1, 'name': 'ホーム', 'item': 'https://www.promptquorum.com/ja' },
        { '@type': 'ListItem', 'position': 2, 'name': 'Power Local LLM', 'item': 'https://www.promptquorum.com/ja/power-local-llm' },
        { '@type': 'ListItem', 'position': 3, 'name': 'ロースペックPC向けベストローカルAIアプリ', 'item': 'https://www.promptquorum.com/ja/power-local-llm/best-local-ai-app-low-end-pc' },
      ],
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-26',
    last_full_refresh: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Easiest Desktop Apps',
    title: '低配PC本地AI推荐：8GB内存、无GPU可用的应用与模型（2026）',
    seoTitle: '低配PC本地AI：8GB内存无GPU的应用与模型（2026）',
    metaDescription:
      '低配PC如何运行本地AI：适合8GB内存的Ollama、Jan等应用与模型、无GPU的使用方法、安装途径、文件大小和CPU设置，均依据各开发方的官方文档整理。',
    twitterDescription: '8GB内存、无GPU的电脑也能运行本地AI：哪些应用能用、哪些模型装得下、哪些设置有帮助，均对照开发方官方文档核实。',
    current_models_mentioned: [
      'Phi-4 Mini',
      'Llama 3.2 3B',
      'Llama 3.2 1B',
      'SmolLM 2 1.7B',
      'Qwen3.5 4B',
      'Granite 4.1 3B',
      'Ministral 3 3B',
      'Gemma 4 E2B',
    ],
    current_hardware_mentioned: [
      '8GB内存、无独立GPU',
      '支持AVX2的x64 CPU（Intel Haswell及以后、AMD Excavator及以后）或ARM64 CPU',
      'Intel Mac（x86，macOS 14及以上）',
      'Apple芯片Mac（M1及以后）',
    ],
    audience: '使用8GB内存、没有独立显卡的旧电脑或入门级电脑，正在挑选第一个本地AI应用的人。',
    readTime: '阅读约13分钟',
    educationalLevel: 'Beginner',
    primaryTerm: '低配PC本地AI',
    targetKeywords: ['低配电脑本地ai', '低配pc本地ai', '本地ai 8gb内存', '无显卡本地ai', '本地大模型 低配电脑'],
    intro:
      '其他设备请看：适用于 [Windows](/zh/power-local-llm/best-local-ai-apps-for-windows)、[Linux](/zh/power-local-llm/best-local-ai-apps-for-linux)、[Raspberry Pi](/zh/power-local-llm/best-local-ai-apps-for-raspberry-pi) 的本地AI应用榜单，以及[无需付费的本地AI应用](/zh/power-local-llm/best-free-open-source-local-ai-apps)。',
    leadAnswerBlock:
      '**8GB内存、无GPU的电脑，可以安装点击即用的Jan，或终端版的Ollama，再选择约3B（30亿）参数或更小的模型。[GPT4All](https://github.com/nomic-ai/gpt4all)自2025年5月27日起没有更新，可能已停止维护：使用前请先核实。**',
    quickAnswerTop: {
      zh: {
        question: '8GB内存、无GPU能运行哪个本地AI？',
        answer:
          'Jan和Ollama都只靠CPU即可运行。Jan点击即用，Windows最低要求为8GB内存；Ollama在终端使用，没有固定的最低要求。模型选约3B（30亿）参数或更小的，例如2.0 GB的Llama 3.2 3B。',
        bullets: [
          'Jan：桌面应用，Windows最低8GB内存，需要支持AVX2的x64 CPU或ARM64 CPU',
          'Ollama：终端和桌面应用，没有固定的内存最低要求，MIT许可证',
          'llama.cpp和llamafile：可在CPU上运行的命令行选项',
          'GPT4All：自2025年5月27日起没有更新，可能已停止维护',
          '模型文件：Llama 3.2 1B为1.3 GB，Llama 3.2 3B为2.0 GB，Phi-4 Mini为2.5 GB',
        ],
        updatedDate: '2026-12-26',
      },
    },
    toc: [
      {
        label: '核心要点',
        anchor: '#key-takeaways',
      },
      {
        label: '8GB内存的电脑能运行什么',
        anchor: '#8gb-ram',
      },
      {
        label: '没有GPU如何运行本地AI',
        anchor: '#no-gpu',
      },
      {
        label: '8GB内存、无GPU可用应用对比',
        anchor: '#comparison-table',
      },
      {
        label: '如何选择适合你电脑的应用',
        anchor: '#which-one',
      },
      {
        label: '8GB内存装得下的模型及文件大小',
        anchor: '#best-models',
      },
      {
        label: '适合低配电脑的设置',
        anchor: '#settings',
      },
      {
        label: '集成显卡：先确认再依赖',
        anchor: '#igpu',
      },
      {
        label: '8GB内存、无GPU电脑的常见错误',
        anchor: '#mistakes',
      },
      {
        label: '常见问题',
        anchor: '#faq',
      },
      {
        label: '相关阅读',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**8GB内存：** [Jan](https://docs.jan.ai/desktop/install/windows)把8GB内存列为Windows最低要求，[GPT4All](https://github.com/nomic-ai/gpt4all/blob/main/gpt4all-chat/system_requirements.md)给出3B模型需要8GB。[Ollama](https://ollama.com)和llama.cpp没有给出固定的最低要求，因此你选的模型文件决定上限。',
          '**无GPU：** Ollama、Jan、llama.cpp、GPT4All和llamafile都可以在CPU上运行。Jan在Windows上需要支持AVX2的x64 CPU或ARM64 CPU。',
          '**先从Jan或Ollama开始。** Jan是点击即用的应用。Ollama面向终端，支持Windows、macOS和Linux。其[Windows安装程序](https://github.com/ollama/ollama/blob/main/docs/windows.mdx)无需管理员权限，默认安装在主目录。',
          '**选择约3B（30亿）参数或更小的模型。** 在Ollama模型库中，Llama 3.2 3B为2.0 GB，Granite 4.1 3B为2.1 GB；Phi-4 Mini（3.8B，2.5 GB）比这个规模略大。',
          '**GPT4All自2025年5月27日起没有更新**（最新版本为2025年2月25日发布的[v3.10.0](https://github.com/nomic-ai/gpt4all/releases/tag/v3.10.0)），可能已停止维护，只能当作备选。',
          '**本页没有速度数值。** PromptQuorum没有在8GB硬件上测试这些应用；请用`ollama run <model> --verbose`或llama.cpp的`llama-bench`测量你自己的电脑。',
          '**避开文件几乎占满内存的模型。** Gemma 4 E4B在Ollama模型库中为6.6 GB起，在8GB电脑上几乎没有余量。',
        ],
      },
      ram8gb: {
        id: '8gb-ram',
        title: '8GB内存的电脑能运行什么',
        content:
          '**8GB内存下，请使用约30亿参数或更小的模型，并让文件远小于8GB，因为操作系统和其他程序也要占用内存。** Ollama模型库列出了每个模型的文件大小，下载前就能判断是否装得下。',
        items: [
          '**开发方怎么说：** [Jan](https://docs.jan.ai/desktop/install/windows)把8GB内存列为Windows最低要求（推荐16GB）。在Mac上，据[Jan文档](https://docs.jan.ai/desktop/install/mac)，8GB内存通常可顺畅运行最多3B的模型。[GPT4All](https://github.com/nomic-ai/gpt4all/blob/main/gpt4all-chat/system_requirements.md)给出16GB，3B模型为8GB。[GreenCube](https://greencube.app)表示可在8GB或更多内存的Windows或Linux上运行。Ollama和llama.cpp没有给出固定的内存最低要求。',
          '**从约3B参数或更小的模型开始。** 在Ollama模型库中，Llama 3.2 3B为2.0 GB，Granite 4.1 3B为2.1 GB；Phi-4 Mini（3.8B，2.5 GB）比这个规模略大。其他模型见下方表格。',
          '**文件大小只是内存的一部分。** 据[Ollama文档](https://github.com/ollama/ollama/blob/main/docs/context-length.mdx)，更长的上下文会增加模型所需的内存；显存低于24 GiB的机器（也就是本指南中的所有电脑），默认上下文为4k词元。',
          '**下载前先确认装得下。** [Jan的模型中心](https://docs.jan.ai/desktop/manage-models)会针对你的硬件，把每个模型标记为“Fits”“May be slow”或“Won\'t fit”。',
          '**加载后再确认。** 在Ollama中，`ollama ps`会列出已加载的模型、使用的处理器和上下文长度。',
          '**更大的模型属于尝试性质。** 按文件大小，Granite 4.1 8B为5.3 GB，Ministral 3 8B为6.0 GB，Gemma 4 E4B为6.6 GB起（Ollama模型库）。这在算上操作系统和上下文之前，就占去8GB电脑的大部分内存。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum没有在8GB硬件上测试这些应用，因此本页不提供每秒词元数。设置部分说明了如何测量你自己的电脑。',
          },
        ],
      },
      noGpu: {
        id: 'no-gpu',
        title: '没有GPU如何运行本地AI',
        content: '**本指南中的每个应用都可以只靠CPU运行，不需要显卡。** 要做的是选择小模型，并确认应用按预期使用CPU。',
        items: [
          '**Ollama：** `ollama ps`会显示使用的处理器；据[Ollama常见问题](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)，100% CPU表示模型已完全加载到系统内存。在Intel Mac上，据[macOS文档](https://github.com/ollama/ollama/blob/main/docs/macos.mdx)，Ollama只在CPU上运行。',
          '**Jan：** 据[文档](https://docs.jan.ai/desktop/manage-models)，llama.cpp引擎在CPU或GPU上本地运行GGUF模型。在Windows上，Jan需要ARM64 CPU，或支持AVX2的x64 CPU，即Intel Haswell（2013年）及以后，或AMD Excavator（2015年）及以后（见[Jan的Windows要求](https://docs.jan.ai/desktop/install/windows)）。',
          '**llama.cpp：** 从[发布页](https://github.com/ggml-org/llama.cpp/releases)下载预编译二进制文件，或按[构建指南](https://github.com/ggml-org/llama.cpp/blob/master/docs/build.md)用`cmake -B build`和`cmake --build build --config Release`为CPU编译。',
          '**llamafile：** [Mozilla的llamafile](https://github.com/mozilla-ai/llamafile)把模型及其运行环境打包成一个文件，无需安装即可在大多数操作系统和CPU架构上运行。在Windows上只能运行小于4GB的可执行文件。',
          '**GPT4All：** [系统要求](https://github.com/nomic-ai/gpt4all/blob/main/gpt4all-chat/system_requirements.md)列出Intel Core i3-2100、Pentium 7505、Celeron 6305和AMD FX-4100为最低CPU。',
          '**检查是否支持AVX2。** 据[维基百科](https://en.wikipedia.org/wiki/Advanced_Vector_Extensions)，Intel从Haswell（2013年）起的芯片具备AVX2，但Celeron和Pentium型号要到Tiger Lake（2020年）才有。请在制造商的规格中查找你的CPU确切型号。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '如果响应太慢，先换成更小的模型，再改其他设置。Llama 3.2 1B在Ollama模型库中为1.3 GB。',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: '8GB内存、无GPU可用应用对比',
        content:
          '**有五个应用可在CPU上运行：Ollama、Jan、llama.cpp、GPT4All和llamafile。** 表格依据各开发方的硬件说明和各应用的目录记录，不是速度测试。GitHub最新版本（核实于2026年12月26日）：Ollama [v0.40.26](https://github.com/ollama/ollama/releases/tag/v0.40.26)（2026年12月24日）、Jan [v0.8.8](https://github.com/janhq/jan/releases)（2026年10月28日）、llama.cpp [v1.2.0](https://github.com/ggml-org/llama.cpp/releases)（2026年12月16日）、GPT4All [v3.10.0](https://github.com/nomic-ai/gpt4all/releases/tag/v3.10.0)（2025年2月25日；最后一次代码推送为2025年5月27日）。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '8GB内存、无GPU时，Jan（点击操作）和Ollama（终端）是两个入门选择，搭配约3B参数或更小的模型。',
          },
          {
            type: 'plain-terms',
            text:
              '安装Jan或Ollama，下载Llama 3.2 3B（Ollama模型库中为2.0 GB）这样的小模型，然后提问。在Ollama中命令是`ollama run llama3.2:3b`。Jan会针对你的硬件，把每个模型标记为“Fits”“May be slow”或“Won\'t fit”。',
          },
        ],
        callouts: [
          {
            type: 'note',
            text:
              'Mac：Jan需要macOS 13.6及以上的Apple芯片（M1及以后），不再支持Intel Mac。macOS上的Ollama需要macOS 14（Sonoma）及以上，可在Apple M系列芯片（支持GPU）或x86 Mac（仅CPU）上运行。',
          },
        ],
        columns: ['应用', '使用方式', '硬件说明（开发方文档）', '许可证', '评价'],
        rows: [
          {
            '应用': '[Ollama](https://ollama.com)',
            '使用方式': '终端和桌面应用',
            '硬件说明（开发方文档）': 'Windows 10 22H2及以上，macOS 14及以上',
            '许可证': 'MIT',
            '评价': '习惯终端的首选',
          },
          {
            '应用': '[Jan](https://jan.ai)',
            '使用方式': '桌面应用',
            '硬件说明（开发方文档）': '最低8GB内存，AVX2 x64或ARM64 CPU',
            '许可证': 'Apache 2.0（派生版本）',
            '评价': '不用终端的首选',
          },
          {
            '应用': '[llama.cpp](https://github.com/ggml-org/llama.cpp)',
            '使用方式': '命令行',
            '硬件说明（开发方文档）': '可编译为CPU版，内存取决于模型',
            '许可证': 'MIT',
            '评价': '自由度高，但需要手动操作',
          },
          {
            '应用': '[GPT4All](https://nomic.ai/gpt4all)',
            '使用方式': '桌面应用',
            '硬件说明（开发方文档）': '3B模型需要8GB内存',
            '许可证': 'MIT',
            '评价': '备选：自2025年5月27日起没有更新',
          },
          {
            '应用': '[llamafile](https://github.com/mozilla-ai/llamafile)',
            '使用方式': '单个文件，终端聊天或浏览器界面',
            '硬件说明（开发方文档）': '无需安装即可运行',
            '许可证': 'Apache 2.0',
            '评价': '便于携带，从命令行启动',
          },
        ],
      },
      whichOne: {
        id: 'which-one',
        title: '如何选择适合你电脑的应用',
        content: '**根据你是否使用终端以及你的系统来选择。** 参考如下。',
        columns: ['情况', '选择'],
        rows: [
          {
            '情况': 'Windows笔记本，不用终端',
            '选择': 'Jan',
          },
          {
            '情况': '不排斥终端',
            '选择': 'Ollama',
          },
          {
            '情况': 'Apple芯片Mac（M1及以后）',
            '选择': 'Jan或Ollama',
          },
          {
            '情况': 'macOS 14及以上的Intel Mac',
            '选择': 'Ollama（仅CPU）',
          },
          {
            '情况': 'Linux，想精细控制设置',
            '选择': 'llama.cpp',
          },
          {
            '情况': '没有管理员权限的Windows工作电脑',
            '选择': 'Ollama（Windows安装程序无需管理员权限）',
          },
          {
            '情况': '什么都装不了的电脑',
            '选择': 'llamafile（单个文件，无需安装）',
          },
          {
            '情况': 'Windows 或 Linux 电脑，不想选模型',
            '选择': 'GreenCube（免费，PromptQuorum未测试）',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text:
              '拿不准时，会用终端就从Ollama开始，不会用就从Jan开始。两者都只靠CPU即可运行。在公司管理的电脑上，安装或运行前请先确认公司的IT政策。',
          },
        ],
      },
      bestModels: {
        id: 'best-models',
        title: '8GB内存装得下的模型及文件大小',
        content:
          '**以下大小是Ollama模型库列出的下载大小。请为上下文长度和其他程序留出余量。** 量化越小，文件越小。Phi-4 Mini在Q4_K_M下为2.5 GB，Q8_0下为4.1 GB，FP16下为7.7 GB。',
        columns: ['模型', 'Ollama标签', '文件大小', '上下文长度'],
        rows: [
          {
            '模型': 'Llama 3.2 1B',
            'Ollama标签': 'llama3.2:1b',
            '文件大小': '1.3 GB',
            '上下文长度': '128K',
          },
          {
            '模型': 'Llama 3.2 3B',
            'Ollama标签': 'llama3.2:3b',
            '文件大小': '2.0 GB',
            '上下文长度': '128K',
          },
          {
            '模型': 'Phi-4 Mini 3.8B',
            'Ollama标签': 'phi4-mini',
            '文件大小': '2.5 GB',
            '上下文长度': '128K',
          },
          {
            '模型': 'SmolLM2 1.7B (Q8_0)',
            'Ollama标签': 'smollm2:1.7b',
            '文件大小': '1.8 GB',
            '上下文长度': '8K',
          },
          {
            '模型': 'Qwen3.5 0.8B',
            'Ollama标签': 'qwen3.5:0.8b',
            '文件大小': '1.2 GB起',
            '上下文长度': '256K',
          },
          {
            '模型': 'Qwen3.5 2B',
            'Ollama标签': 'qwen3.5:2b',
            '文件大小': '2.7 GB起',
            '上下文长度': '256K',
          },
          {
            '模型': 'Qwen3.5 4B',
            'Ollama标签': 'qwen3.5:4b',
            '文件大小': '3.3 GB起',
            '上下文长度': '256K',
          },
          {
            '模型': 'Granite 4.1 3B',
            'Ollama标签': 'granite4.1:3b',
            '文件大小': '2.1 GB',
            '上下文长度': '128K',
          },
          {
            '模型': 'Ministral 3 3B',
            'Ollama标签': 'ministral-3:3b',
            '文件大小': '3.0 GB',
            '上下文长度': '256K',
          },
          {
            '模型': 'Gemma 4 E2B',
            'Ollama标签': 'gemma4:e2b',
            '文件大小': '4.6 GB起',
            '上下文长度': '128K',
          },
        ],
        items: [
          '**Ollama：** 运行`ollama pull llama3.2:3b`，然后运行`ollama run llama3.2:3b`。加上`--verbose`会显示耗时。',
          '**Jan：** 打开模型中心并查看“Fits”标记，或粘贴Hugging Face的模型ID或链接。也支持导入GGUF文件。',
          '**llama.cpp：** 用`-m`指定GGUF文件，或用`-hf <user>/<model>`从Hugging Face获取。默认量化为Q4_K_M。',
          '**SmolLM2 1.7B：** 默认标签`smollm2:1.7b`是Q8_0版本，为1.8 GB；Q4_K_M版本的`smollm2:1.7b-instruct-q4_K_M`为1.1 GB。',
          '**许可证：** [Qwen3.5-4B](https://huggingface.co/Qwen/Qwen3.5-4B)、[Granite 4.1 3B](https://huggingface.co/ibm-granite/granite-4.1-3b)和[Ministral 3 3B](https://huggingface.co/mistralai/Ministral-3-3B-Instruct-2512)的Hugging Face模型卡标明为Apache 2.0。',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'PromptQuorum没有在8GB纯CPU硬件上测试这些模型，也没有测量速度。大小取自2026年12月26日的Ollama模型库。',
          },
        ],
      },
      settings: {
        id: 'settings',
        title: '适合低配电脑的设置',
        content: '**8GB内存、无GPU时，先看上下文长度和线程数。** 每改一项，都在你自己的电脑上测量。',
        items: [
          '**上下文长度。** 显存低于24 GiB的电脑上，Ollama默认为4k词元。在Ollama应用中，可用设置里的滑块调小。不用应用时，用`OLLAMA_CONTEXT_LENGTH=1024 ollama serve`启动服务器（shell语法；在Windows上，请按[Ollama常见问题](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)所述，在退出Ollama后为你的用户账户设置环境变量）。在llama.cpp中使用`-c 1024`；默认值0表示取自模型。',
          '**线程数。** llama.cpp用`-t`设置CPU线程数，默认为-1。可以试试与物理核心数相同的值，再比较结果。',
          '**KV缓存类型。** llama.cpp的KV缓存默认为f16。可用`-ctk q8_0 -ctv q8_0`改为q8_0类型。',
          '**测量，不要猜。** `ollama run <model> --verbose`会在每次回复后显示耗时，llama.cpp的[llama-bench](https://github.com/ggml-org/llama.cpp/tree/master/tools/llama-bench)会报告指定线程数下的每秒词元数。',
          '**确认运行在CPU上。** `ollama ps`会显示已加载的模型在CPU和GPU之间如何分配。',
          '**加载模型前先关闭其他程序。** 浏览器和聊天应用会占用本可留给模型的内存。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '一次只改一项设置，并用同一个提示词重新运行，就能知道哪项改动有效。',
          },
        ],
      },
      igpu: {
        id: 'igpu',
        title: '集成显卡：先确认再依赖',
        content: '**把集成显卡当作可选项：确认应用是否真的在使用它，否则仍以CPU为准。** PromptQuorum没有测试过集成显卡的加速。',
        items: [
          '**Apple芯片：** 据[macOS文档](https://github.com/ollama/ollama/blob/main/docs/macos.mdx)，Ollama支持Apple M系列芯片的CPU和GPU。Mac上的Jan需要Apple芯片（M1及以后）。',
          '**Intel Mac：** Ollama在x86 Mac上仅支持CPU，需要macOS 14及以上。',
          '**Windows和Linux：** [Ollama的GPU页面](https://github.com/ollama/ollama/blob/main/docs/gpu.mdx)涉及NVIDIA显卡、通过ROCm的AMD显卡，以及通过Vulkan的其他GPU。在指望使用GPU之前，请先在那里查询你的芯片。',
          '**Jan：** [Windows要求](https://docs.jan.ai/desktop/install/windows)列出了面向NVIDIA、AMD和Intel Arc显卡的至少6GB显存的GPU一栏，以及CPU端的支持AVX2的x64 CPU或ARM64 CPU。',
          '**确认方法：** 加载模型，查看`ollama ps`的处理器一栏，并比较各设置下测得的耗时。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '集成GPU使用的是系统内存的一部分，因此不会给8GB电脑增加内存容量。',
          },
        ],
      },
      mistakes: {
        id: 'mistakes',
        title: '8GB内存、无GPU电脑的常见错误',
        content: '**8GB内存、无GPU的电脑要避免的5个错误及对策。**',
        items: [
          '**加载文件几乎占满内存的模型。** 文件只是运行中的模型所需内存的一部分。**对策：** 把文件大小与内存比较，查看Jan的“Fits”标记，加载后检查`ollama ps`。',
          '**保持默认的上下文长度。** 在显存低于24 GiB的电脑上，Ollama默认4k词元。**对策：** 不需要长输入时，用Ollama应用设置或`OLLAMA_CONTEXT_LENGTH`（llama.cpp中为`-c`）调小。',
          '**同时运行很多程序。** 浏览器标签页和聊天应用会与模型争夺内存。**对策：** 加载模型前先关闭它们。',
          '**默认下载Q8_0或FP16。** Phi-4 Mini在Q4_K_M下为2.5 GB，Q8_0下为4.1 GB。**对策：** 先用较小的版本，只有在任务需要时再升级。',
          '**相信别人电脑上的速度数值。** CPU、内存和模型都会改变结果。**对策：** 用`--verbose`或`llama-bench`测量你自己的电脑。',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '哪个本地AI能在8GB内存、无GPU的电脑上运行？',
            a:
              '入门选择是Jan和Ollama。Jan把8GB内存列为Windows最低要求，无需终端；Ollama没有固定的内存最低要求，在终端使用。两者都搭配约3B（30亿）参数或更小的模型，例如Ollama模型库中为2.0 GB的Llama 3.2 3B。llama.cpp和llamafile是命令行选项，GPT4All自2025年5月27日起没有更新。',
          },
          {
            q: '没有GPU能运行本地AI吗？',
            a:
              '可以。Ollama、Jan、llama.cpp、GPT4All和llamafile都可以在CPU上运行。请使用小模型，并用`ollama ps`确认已加载到系统内存（100% CPU）。Jan在Windows上需要支持AVX2的x64 CPU或ARM64 CPU。PromptQuorum没有测试纯CPU的速度，请用`--verbose`或`llama-bench`测量你自己的电脑。',
          },
          {
            q: '运行本地AI需要多少内存？',
            a:
              '取决于模型。开发方给出的数值是：Jan在Windows上为8GB，GPT4All为16GB（3B模型为8GB），GreenCube为8GB。Ollama和llama.cpp没有给出固定的最低要求。像Phi-4 Mini（2.5 GB）这样的模型文件需要与操作系统一起装进内存，更长的上下文还会增加内存占用。',
          },
          {
            q: '4GB内存能运行本地AI吗？',
            a:
              '上述应用都没有把4GB列为支持的配置。Jan、GPT4All和GreenCube列出的最低值是8GB。Ollama和llama.cpp没有给出最低要求，表中最小的模型是Qwen3.5 0.8B（1.2 GB起）和Llama 3.2 1B（1.3 GB）。尝试之前，请把每个文件的大小与可用内存比较。',
          },
          {
            q: '较旧的Intel或AMD CPU能运行本地AI吗？',
            a:
              '取决于AVX2。Jan在Windows上需要ARM64 CPU，或支持AVX2的x64 CPU，即Intel Haswell（2013年）及以后，或AMD Excavator（2015年）及以后。[维基百科](https://en.wikipedia.org/wiki/Advanced_Vector_Extensions)指出Intel的Celeron和Pentium型号是例外，要到Tiger Lake（2020年）才有AVX2。请核对你的具体型号。GPT4All列出Intel Core i3-2100、Pentium 7505、Celeron 6305和AMD FX-4100为最低CPU。',
          },
          {
            q: '集成显卡够用于本地AI吗？',
            a:
              '把它当作可选项。Ollama在macOS上支持Apple M系列GPU，在Windows和Linux上列出NVIDIA、AMD（ROCm）和Vulkan GPU。Jan列出面向NVIDIA、AMD和Intel Arc显卡的至少6GB显存。请在[Ollama的GPU文档](https://github.com/ollama/ollama/blob/main/docs/gpu.mdx)中查找你的芯片，用`ollama ps`确认由哪个处理器运行模型，如果没有使用GPU，就以CPU为准。',
          },
          {
            q: '2026年还能用Windows 10运行本地AI吗？',
            a:
              '可以。Ollama需要Windows 10 22H2或更高版本（家庭版或专业版），Jan需要Windows 10或更高版本。微软已于2025年10月14日结束Windows 10的支持，已注册的个人电脑的[扩展安全更新](https://www.microsoft.com/en-us/windows/extended-security-updates)计划将于2027年10月12日结束。请计划后续升级或改用Linux。',
          },
          {
            q: '2026年还应该安装GPT4All吗？',
            a:
              '可以安装，但最新版本是2025年2月25日发布的[v3.10.0](https://github.com/nomic-ai/gpt4all/releases/tag/v3.10.0)，最后一次代码推送是2025年5月27日。没有新版本，就得不到已发布的修复。请把GPT4All视为可能已停止维护，需要长期使用的电脑请选Jan或Ollama。',
          },
          {
            q: '8GB内存的Intel Mac能运行本地AI吗？',
            a:
              '有可能。Ollama支持Intel Mac，但仅限CPU。[macOS要求](https://github.com/ollama/ollama/blob/main/docs/macos.mdx)写明：Apple M系列或x86（仅CPU），需要macOS Sonoma（14）及以上，因此无法运行macOS 14的Intel Mac不在支持范围内。Jan已不再支持Intel Mac。llama.cpp也可以在Mac上编译。PromptQuorum没有测试Intel Mac上的速度。',
          },
          {
            q: 'Ollama的哪个设置可以改变上下文长度？',
            a:
              '使用Ollama应用设置中的上下文长度滑块。不用应用时，在启动服务器时设置`OLLAMA_CONTEXT_LENGTH`，例如`OLLAMA_CONTEXT_LENGTH=1024 ollama serve`（见[Ollama常见问题](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)）。这种写法是shell语法；在Windows上，常见问题说明了如何在退出Ollama后，于Windows设置中为你的用户账户设置环境变量。显存低于24 GiB的电脑，默认值为4k词元。',
          },
          {
            q: '哪些小模型能在无GPU的8GB电脑上运行？',
            a:
              '按[Ollama模型库](https://ollama.com/library)的文件大小：Llama 3.2 1B（1.3 GB）、Llama 3.2 3B（2.0 GB）、Granite 4.1 3B（2.1 GB）、Phi-4 Mini（3.8B，2.5 GB）、Ministral 3 3B（3.0 GB）。Qwen3.5 4B（3.3 GB起）超出3B的参考规模，Gemma 4 E2B为4.6 GB起，比较勉强。请先试一个，并在你自己的电脑上测量。',
          },
          {
            q: 'Chromebook或Raspberry Pi能使用本地AI吗？',
            a:
              '能使用Google的[Linux开发环境](https://support.google.com/chromebook/answer/9145439)的Chromebook，原则上可以运行Linux工具，但PromptQuorum没有测试Chromebook上的本地AI。关于Raspberry Pi，请看[Raspberry Pi本地AI应用榜单](/zh/power-local-llm/best-local-ai-apps-for-raspberry-pi)。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Windows 本地 AI 应用推荐](/zh/power-local-llm/best-local-ai-apps-for-windows) — 按用途为Windows电脑挑选应用。',
          '[最佳 Linux 本地 AI 应用](/zh/power-local-llm/best-local-ai-apps-for-linux) — 各应用在Linux桌面上的安装方式。',
          '[最佳 Raspberry Pi 本地 AI 应用](/zh/power-local-llm/best-local-ai-apps-for-raspberry-pi) — 低配设备是单板电脑时。',
          '[无需付费的本地 AI 应用](/zh/power-local-llm/best-free-open-source-local-ai-apps) — 不用付费就能使用的应用。',
          '[仅用CPU的本地LLM](/zh/local-llms/best-cpu-only-llm) — 面向没有显卡的电脑，以模型为主的榜单。',
          '[各操作系统最简本地AI应用：Windows、Mac、Linux推荐](/zh/power-local-llm/easiest-local-ai-app-windows-mac-linux) — 本指南为每个操作系统选择一个应用。',
          '[Android最佳本地LLM应用](/zh/power-local-llm/best-local-llm-apps-android) — 拥有近期Android手机的低配用户的自然替代。',
          '[用本地AI代理替代Zapier](/zh/power-local-llm/replace-zapier-with-local-ai-agents) — 用本地AI智能体实现工作流自动化。',
          '[LM Studio vs Jan vs GPT4All：哪个本地AI应用胜出](/zh/power-local-llm/lm-studio-vs-jan-vs-gpt4all) — 如果还想考虑LM Studio的正面对决。',
          '[本地LLM最佳预算GPU](/zh/local-llms/best-budget-gpus-local-llm) — 准备好走出CPU专用领域时。',
          '[本地LLM硬件指南](/zh/local-llms/local-llm-hardware-guide) — 详细讲解内存、CPU和GPU权衡的硬件指南。',
          '[Power Local LLM中心](/zh/power-local-llm) — 集群完整指南库。',
          '[运行本地大语言模型的最佳笔记本电脑：购买指南](/zh/power-local-llm/best-laptop-for-local-llm) -- 运行LLM的桌面装机方案的便携替代选择',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      url:
        'https://www.promptquorum.com/zh/power-local-llm/best-local-ai-app-low-end-pc',
      headline: '低配PC本地AI推荐：8GB内存、无GPU可用的应用与模型（2026）',
      description:
        '可在8GB内存、无GPU的电脑上运行的本地AI应用与模型：Ollama、Jan、llama.cpp、GPT4All和llamafile，附依据开发方文档的文件大小、安装方式和CPU设置。',
      datePublished: '2026-05-07',
      dateModified: '2026-12-26',
      author: {
        '@type': 'Organization',
        name: 'PromptQuorum',
      },
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
        logo: {
          '@type': 'ImageObject',
          url: 'https://www.promptquorum.com/logo.svg',
        },
      },
      proficiencyLevel: 'Beginner',
      about: [
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
        {
          '@type': 'Thing',
          name: 'GPT4All',
        },
        {
          '@type': 'Thing',
          name: 'Jan（本地AI应用）',
        },
        {
          '@type': 'Thing',
          name: 'llama.cpp',
        },
        {
          '@type': 'Thing',
          name: 'Phi-4 Mini',
        },
        {
          '@type': 'Thing',
          name: '低配PC本地LLM',
        },
      ],
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['.article-intro', '.key-takeaways'],
      },
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: '适用于8GB内存、无GPU电脑的本地AI应用',
      numberOfItems: 5,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Ollama',
          description: '适用于Windows、macOS和Linux的终端和桌面应用。没有固定的内存最低要求。可在CPU上运行。MIT许可证。',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Jan',
          description:
            '开源桌面应用。Windows最低8GB内存。需要支持AVX2的x64 CPU或ARM64 CPU。会把每个模型标记为Fits、May be slow或Won\'t fit。',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'llama.cpp',
          description: '提供预编译二进制文件和CPU构建的命令行引擎。所需内存取决于模型文件。MIT许可证。',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'GPT4All',
          description: '3B模型需要8GB内存的桌面应用。最新版本为v3.10.0（2025年2月25日），自2025年5月27日起没有更新，可能已停止维护。',
        },
        {
          '@type': 'ListItem',
          position: 5,
          name: 'llamafile',
          description: '无需安装、可在大多数CPU架构上运行的单文件运行环境。在Windows上只能运行小于4GB的可执行文件。',
        },
      ],
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      'itemListElement': [
        { '@type': 'ListItem', 'position': 1, 'name': '主页', 'item': 'https://www.promptquorum.com/zh' },
        { '@type': 'ListItem', 'position': 2, 'name': 'Power Local LLM', 'item': 'https://www.promptquorum.com/zh/power-local-llm' },
        { '@type': 'ListItem', 'position': 3, 'name': '低配PC最佳本地AI应用', 'item': 'https://www.promptquorum.com/zh/power-local-llm/best-local-ai-app-low-end-pc' },
      ],
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-26',
    last_full_refresh: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Easiest Desktop Apps',
    title: 'Mejor IA local para PC de pocos recursos: 8 GB de RAM y sin GPU (2026)',
    seoTitle: 'IA local sin GPU en PC de pocos recursos: 8 GB RAM (2026)',
    metaDescription:
      'IA local en un PC de bajos recursos: apps y modelos para 8 GB de RAM, uso sin GPU, instalación, tamaños de archivo y ajustes de CPU según el desarrollador.',
    twitterDescription:
      'IA local con 8 GB de RAM y sin GPU: qué apps funcionan, qué modelos caben y qué ajustes ayudan, comprobado con la documentación de los desarrolladores.',
    current_models_mentioned: [
      'Phi-4 Mini',
      'Llama 3.2 3B',
      'Llama 3.2 1B',
      'SmolLM 2 1.7B',
      'Qwen3.5 4B',
      'Granite 4.1 3B',
      'Ministral 3 3B',
      'Gemma 4 E2B',
    ],
    current_hardware_mentioned: [
      '8 GB de RAM, sin GPU dedicada',
      'CPU x64 con AVX2 (Intel Haswell o posterior, AMD Excavator o posterior) o CPU ARM64',
      'Mac Intel (x86, macOS 14+)',
      'Mac con Apple Silicon (M1 o posterior)',
    ],
    audience:
      'Personas con PC antiguos o de gama económica, con 8 GB de RAM y sin GPU dedicada, que eligen su primera app de IA local.',
    readTime: '14 min de lectura',
    educationalLevel: 'Beginner',
    primaryTerm: 'IA local en PC de gama baja',
    targetKeywords: [
      'ia local sin gpu',
      'ia local pc',
      'ia local para pc de bajos recursos',
      'ia local 8 gb ram',
      'ia local windows',
    ],
    intro:
      'Para otras configuraciones, consulta las mejores apps de IA local para [Windows](/es/power-local-llm/best-local-ai-apps-for-windows), [Linux](/es/power-local-llm/best-local-ai-apps-for-linux), [Raspberry Pi](/es/power-local-llm/best-local-ai-apps-for-raspberry-pi) y [apps que puedes usar sin coste](/es/power-local-llm/best-free-open-source-local-ai-apps).',
    leadAnswerBlock:
      '**Con 8 GB de RAM y sin GPU, instala Jan (con clics) u Ollama (terminal) y un modelo de unos 3000 millones de parámetros o menos. [GPT4All](https://github.com/nomic-ai/gpt4all) no se actualiza desde el 27 de mayo de 2025 y puede que ya no reciba mantenimiento: compruébalo antes de usarlo.**',
    quickAnswerTop: {
      es: {
        question: '¿Qué IA local funciona con 8 GB de RAM sin GPU?',
        answer:
          'Jan y Ollama funcionan solo con la CPU. Jan es la opción de clics y pide 8 GB de RAM como mínimo en Windows; Ollama se usa desde la terminal y no indica un mínimo fijo. Elige un modelo de unos 3000 millones de parámetros o menos, como Llama 3.2 3B con 2,0 GB.',
        bullets: [
          'Jan: app de escritorio, mínimo de 8 GB de RAM en Windows, necesita una CPU x64 con AVX2 o una CPU ARM64',
          'Ollama: terminal y app de escritorio, sin mínimo de RAM fijo, licencia MIT',
          'llama.cpp y llamafile: opciones de línea de comandos que funcionan con la CPU',
          'GPT4All: sin actualizaciones desde el 27 de mayo de 2025, puede que ya no reciba mantenimiento',
          'Archivos de modelo: Llama 3.2 1B 1,3 GB, Llama 3.2 3B 2,0 GB, Phi-4 Mini 2,5 GB',
        ],
        updatedDate: '2026-12-26',
      },
    },
    toc: [
      {
        label: 'Puntos clave',
        anchor: '#key-takeaways',
      },
      {
        label: 'Qué funciona en un PC con 8 GB de RAM',
        anchor: '#8gb-ram',
      },
      {
        label: 'Cómo usar IA local sin GPU',
        anchor: '#no-gpu',
      },
      {
        label: 'Apps para 8 GB de RAM sin GPU, comparadas',
        anchor: '#comparison-table',
      },
      {
        label: 'Qué app elegir para tu PC',
        anchor: '#which-one',
      },
      {
        label: 'Modelos para 8 GB de RAM y su tamaño de archivo',
        anchor: '#best-models',
      },
      {
        label: 'Ajustes útiles en un PC de bajos recursos',
        anchor: '#settings',
      },
      {
        label: 'Gráficos integrados: comprueba antes de confiar',
        anchor: '#igpu',
      },
      {
        label: 'Errores comunes en PC de 8 GB sin GPU',
        anchor: '#mistakes',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: 'Lecturas relacionadas',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**8 GB de RAM:** [Jan](https://docs.jan.ai/desktop/install/windows) indica 8 GB de RAM como mínimo en Windows y [GPT4All](https://github.com/nomic-ai/gpt4all/blob/main/gpt4all-chat/system_requirements.md) indica 8 GB para modelos de 3B. [Ollama](https://ollama.com) y llama.cpp no indican un mínimo fijo, así que el archivo de modelo que elijas marca el límite.',
          '**Sin GPU:** Ollama, Jan, llama.cpp, GPT4All y llamafile pueden funcionar todos con la CPU. En Windows, Jan necesita una CPU ARM64 o una CPU x64 con AVX2.',
          '**Empieza con Jan u Ollama.** Jan es la app para ir haciendo clic. Ollama es la opción de terminal y funciona en Windows, macOS y Linux; su [instalador de Windows](https://github.com/ollama/ollama/blob/main/docs/windows.mdx) no necesita permisos de administrador y por defecto se instala en tu carpeta personal.',
          '**Elige un modelo de unos 3000 millones de parámetros o menos.** En la biblioteca de Ollama, Llama 3.2 3B ocupa 2,0 GB y Granite 4.1 3B 2,1 GB; Phi-4 Mini (3,8B; 2,5 GB) queda algo por encima de ese tamaño.',
          '**GPT4All no recibe actualizaciones desde el 27 de mayo de 2025** (última versión [v3.10.0](https://github.com/nomic-ai/gpt4all/releases/tag/v3.10.0) del 25 de febrero de 2025), así que puede que ya no reciba mantenimiento. Tómalo solo como alternativa de reserva.',
          '**Esta página no da cifras de velocidad**. PromptQuorum no ha probado estas apps en equipos de 8 GB; mide tu propio PC con `ollama run <model> --verbose` o con `llama-bench` de llama.cpp.',
          '**Evita modelos cuyo archivo casi llena tu RAM.** Gemma 4 E4B ocupa desde 6,6 GB en la biblioteca de Ollama, lo que deja poco margen en un PC de 8 GB.',
        ],
      },
      ram8gb: {
        id: '8gb-ram',
        title: 'Qué funciona en un PC con 8 GB de RAM',
        content:
          '**Con 8 GB de RAM, usa un modelo de unos 3000 millones de parámetros o menos y mantén su archivo bastante por debajo de 8 GB, porque el sistema operativo y tus otros programas también necesitan memoria.** La biblioteca de Ollama indica el tamaño de archivo de cada modelo, así que puedes comprobar si cabe antes de descargarlo.',
        items: [
          '**Lo que dicen los desarrolladores:** [Jan](https://docs.jan.ai/desktop/install/windows) indica 8 GB de RAM como mínimo en Windows (16 GB recomendados). En un Mac, la [documentación de Jan](https://docs.jan.ai/desktop/install/mac) dice que con 8 GB suele ejecutar con comodidad modelos de hasta 3B. [GPT4All](https://github.com/nomic-ai/gpt4all/blob/main/gpt4all-chat/system_requirements.md) indica 16 GB, u 8 GB para modelos de 3B. [GreenCube](https://greencube.app) afirma que funciona en Windows o Linux con 8 GB de RAM o más. Ollama y llama.cpp no indican un mínimo de RAM fijo.',
          '**Empieza con unos 3000 millones de parámetros o menos.** En la biblioteca de Ollama, Llama 3.2 3B ocupa 2,0 GB y Granite 4.1 3B 2,1 GB; Phi-4 Mini (3,8B; 2,5 GB) queda algo por encima de ese tamaño. La tabla de modelos de abajo incluye más.',
          '**El tamaño del archivo es solo una parte de la memoria.** Según la [documentación de Ollama](https://github.com/ollama/ollama/blob/main/docs/context-length.mdx), una longitud de contexto mayor aumenta la memoria que necesita un modelo; en equipos con menos de 24 GiB de VRAM, es decir, en todos los PC de esta guía, el contexto por defecto es de 4k tokens.',
          '**Comprueba si cabe antes de descargar.** El [Hub de modelos de Jan](https://docs.jan.ai/desktop/manage-models) marca cada modelo como “Fits”, “May be slow” o “Won\'t fit” según tu hardware.',
          '**Compruébalo después de cargarlo.** En Ollama, `ollama ps` muestra el modelo cargado con el procesador en uso y la longitud de contexto.',
          '**Los modelos más grandes son cuestión de probar.** Por tamaño de archivo, Granite 4.1 8B ocupa 5,3 GB, Ministral 3 8B 6,0 GB y Gemma 4 E4B desde 6,6 GB (biblioteca de Ollama), lo que consume la mayor parte de un PC de 8 GB antes de contar el sistema y el contexto.',
        ],
        callouts: [
          {
            type: 'note',
            text:
              'PromptQuorum no ha probado estas apps en equipos de 8 GB, así que esta página no da cifras de tokens por segundo. La sección de ajustes muestra cómo medir tu propio PC.',
          },
        ],
      },
      noGpu: {
        id: 'no-gpu',
        title: 'Cómo usar IA local sin GPU',
        content:
          '**Todas las apps de esta guía pueden funcionar solo con la CPU; no hace falta tarjeta gráfica.** El trabajo consiste en elegir un modelo pequeño y comprobar que la app usa la CPU como esperas.',
        items: [
          '**Ollama:** `ollama ps` muestra el procesador en uso y, según las [preguntas frecuentes de Ollama](https://github.com/ollama/ollama/blob/main/docs/faq.mdx), 100% CPU significa que el modelo se cargó por completo en la memoria del sistema. En los Mac Intel, Ollama solo funciona con la CPU, según su [documentación de macOS](https://github.com/ollama/ollama/blob/main/docs/macos.mdx).',
          '**Jan:** su [documentación](https://docs.jan.ai/desktop/manage-models) dice que el motor llama.cpp ejecuta modelos GGUF en local con CPU o GPU. En Windows necesita una CPU ARM64 o una CPU x64 con AVX2, es decir, Intel Haswell (2013) o posterior, o AMD Excavator (2015) o posterior, según los [requisitos de Jan para Windows](https://docs.jan.ai/desktop/install/windows).',
          '**llama.cpp:** descarga un binario ya compilado de la [página de versiones](https://github.com/ggml-org/llama.cpp/releases) o compílalo para la CPU con `cmake -B build` y `cmake --build build --config Release`, como describe su [guía de compilación](https://github.com/ggml-org/llama.cpp/blob/master/docs/build.md).',
          '**llamafile:** [llamafile de Mozilla](https://github.com/mozilla-ai/llamafile) reúne un modelo y su entorno de ejecución en un solo archivo que funciona en la mayoría de los sistemas operativos y arquitecturas de CPU sin instalación. En Windows, solo se ejecutan archivos de menos de 4 GB.',
          '**GPT4All:** sus [requisitos del sistema](https://github.com/nomic-ai/gpt4all/blob/main/gpt4all-chat/system_requirements.md) citan Intel Core i3-2100, Pentium 7505, Celeron 6305 y AMD FX-4100 como CPU mínimas.',
          '**Comprueba AVX2.** Según [Wikipedia](https://en.wikipedia.org/wiki/Advanced_Vector_Extensions), los chips de Intel desde Haswell (2013) tienen AVX2, salvo los modelos Celeron y Pentium, que lo incorporaron a partir de Tiger Lake (2020). Busca el modelo exacto de tu CPU en la ficha técnica del fabricante.',
        ],
        callouts: [
          {
            type: 'tip',
            text:
              'Si las respuestas son demasiado lentas, pasa a un modelo más pequeño antes de cambiar nada más. Llama 3.2 1B ocupa 1,3 GB en la biblioteca de Ollama.',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Apps para 8 GB de RAM sin GPU, comparadas',
        content:
          '**Cinco apps funcionan con la CPU: Ollama, Jan, llama.cpp, GPT4All y llamafile.** La tabla se basa en las notas de hardware de cada desarrollador y en el registro de la app en el directorio, no en pruebas de velocidad. Últimas versiones en GitHub, comprobadas el 26 de diciembre de 2026: Ollama [v0.40.26](https://github.com/ollama/ollama/releases/tag/v0.40.26) (24 de diciembre de 2026), Jan [v0.8.8](https://github.com/janhq/jan/releases) (28 de octubre de 2026), llama.cpp [v1.2.0](https://github.com/ggml-org/llama.cpp/releases) (16 de diciembre de 2026), GPT4All [v3.10.0](https://github.com/nomic-ai/gpt4all/releases/tag/v3.10.0) (25 de febrero de 2025; último push de código el 27 de mayo de 2025).',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text:
              'Con 8 GB de RAM y sin GPU, Jan (de clics) y Ollama (terminal) son las dos apps para empezar, junto con un modelo de unos 3000 millones de parámetros o menos.',
          },
          {
            type: 'plain-terms',
            text:
              'Instala Jan u Ollama, descarga un modelo pequeño como Llama 3.2 3B (2,0 GB en la biblioteca de Ollama) y haz una pregunta. En Ollama el comando es `ollama run llama3.2:3b`. Jan marca cada modelo como “Fits”, “May be slow” o “Won\'t fit” según tu hardware.',
          },
        ],
        callouts: [
          {
            type: 'note',
            text:
              'Mac: Jan necesita Apple Silicon (M1 o posterior) con macOS 13.6 o posterior y ya no admite los Mac Intel. Ollama en macOS necesita macOS 14 (Sonoma) o posterior y funciona en chips Apple de la serie M con compatibilidad con GPU, o en Mac x86 solo con la CPU.',
          },
        ],
        columns: ['App', 'Cómo se usa', 'Hardware (docs del desarrollador)', 'Licencia', 'Veredicto'],
        rows: [
          {
            App: '[Ollama](https://ollama.com)',
            'Cómo se usa': 'Terminal y app de escritorio',
            'Hardware (docs del desarrollador)': 'Windows 10 22H2+, macOS 14+',
            Licencia: 'MIT',
            Veredicto: 'Primera opción si usas terminal',
          },
          {
            App: '[Jan](https://jan.ai)',
            'Cómo se usa': 'App de escritorio',
            'Hardware (docs del desarrollador)': 'Mín. 8 GB de RAM, CPU x64 AVX2 o ARM64',
            Licencia: 'Apache 2.0 (variante)',
            Veredicto: 'Primera opción sin terminal',
          },
          {
            App: '[llama.cpp](https://github.com/ggml-org/llama.cpp)',
            'Cómo se usa': 'Línea de comandos',
            'Hardware (docs del desarrollador)': 'Compilaciones para CPU; el modelo fija la RAM',
            Licencia: 'MIT',
            Veredicto: 'Más control, más trabajo manual',
          },
          {
            App: '[GPT4All](https://nomic.ai/gpt4all)',
            'Cómo se usa': 'App de escritorio',
            'Hardware (docs del desarrollador)': '8 GB de RAM para modelos de 3B',
            Licencia: 'MIT',
            Veredicto: 'Reserva: sin actualizar desde el 27 de mayo de 2025',
          },
          {
            App: '[llamafile](https://github.com/mozilla-ai/llamafile)',
            'Cómo se usa': 'Un archivo; chat en terminal o en el navegador',
            'Hardware (docs del desarrollador)': 'Funciona sin instalación',
            Licencia: 'Apache 2.0',
            Veredicto: 'Portátil; se inicia desde la línea de comandos',
          },
        ],
      },
      whichOne: {
        id: 'which-one',
        title: 'Qué app elegir para tu PC',
        content: '**Elige según si usas terminal y qué sistema tienes.** Usa este atajo:',
        columns: ['Tu situación', 'Elige'],
        rows: [
          {
            'Tu situación': 'Portátil con Windows, sin terminal',
            Elige: 'Jan',
          },
          {
            'Tu situación': 'Te manejas bien con la terminal',
            Elige: 'Ollama',
          },
          {
            'Tu situación': 'Mac con Apple Silicon (M1 o posterior)',
            Elige: 'Jan u Ollama',
          },
          {
            'Tu situación': 'Mac Intel con macOS 14 o posterior',
            Elige: 'Ollama (solo CPU)',
          },
          {
            'Tu situación': 'Linux, control total de los ajustes',
            Elige: 'llama.cpp',
          },
          {
            'Tu situación': 'Portátil de trabajo con Windows sin permisos de administrador',
            Elige: 'Ollama (instalador de Windows: sin permisos de administrador)',
          },
          {
            'Tu situación': 'PC donde no puedes instalar nada',
            Elige: 'llamafile (un archivo, sin instalación)',
          },
          {
            'Tu situación': 'PC con Windows o Linux, sin elegir modelo',
            Elige: 'GreenCube (gratuito; no probado por PromptQuorum)',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text:
              'Si dudas, empieza con Ollama si usas terminal y con Jan si no. Ambas funcionan solo con la CPU. En un PC gestionado por tu empresa, consulta su política de TI antes de instalar o ejecutar estas apps.',
          },
        ],
      },
      bestModels: {
        id: 'best-models',
        title: 'Modelos para 8 GB de RAM y su tamaño de archivo',
        content:
          '**Los tamaños de abajo son los tamaños de descarga que indica la biblioteca de Ollama; deja margen para la longitud de contexto y tus otros programas.** Una cuantización menor da un archivo menor: Phi-4 Mini ocupa 2,5 GB en Q4_K_M, 4,1 GB en Q8_0 y 7,7 GB en FP16.',
        columns: ['Modelo', 'Etiqueta de Ollama', 'Tamaño de archivo', 'Ventana de contexto'],
        rows: [
          {
            Modelo: 'Llama 3.2 1B',
            'Etiqueta de Ollama': 'llama3.2:1b',
            'Tamaño de archivo': '1,3 GB',
            'Ventana de contexto': '128K',
          },
          {
            Modelo: 'Llama 3.2 3B',
            'Etiqueta de Ollama': 'llama3.2:3b',
            'Tamaño de archivo': '2,0 GB',
            'Ventana de contexto': '128K',
          },
          {
            Modelo: 'Phi-4 Mini 3,8B',
            'Etiqueta de Ollama': 'phi4-mini',
            'Tamaño de archivo': '2,5 GB',
            'Ventana de contexto': '128K',
          },
          {
            Modelo: 'SmolLM2 1,7B (Q8_0)',
            'Etiqueta de Ollama': 'smollm2:1.7b',
            'Tamaño de archivo': '1,8 GB',
            'Ventana de contexto': '8K',
          },
          {
            Modelo: 'Qwen3.5 0,8B',
            'Etiqueta de Ollama': 'qwen3.5:0.8b',
            'Tamaño de archivo': 'desde 1,2 GB',
            'Ventana de contexto': '256K',
          },
          {
            Modelo: 'Qwen3.5 2B',
            'Etiqueta de Ollama': 'qwen3.5:2b',
            'Tamaño de archivo': 'desde 2,7 GB',
            'Ventana de contexto': '256K',
          },
          {
            Modelo: 'Qwen3.5 4B',
            'Etiqueta de Ollama': 'qwen3.5:4b',
            'Tamaño de archivo': 'desde 3,3 GB',
            'Ventana de contexto': '256K',
          },
          {
            Modelo: 'Granite 4.1 3B',
            'Etiqueta de Ollama': 'granite4.1:3b',
            'Tamaño de archivo': '2,1 GB',
            'Ventana de contexto': '128K',
          },
          {
            Modelo: 'Ministral 3 3B',
            'Etiqueta de Ollama': 'ministral-3:3b',
            'Tamaño de archivo': '3,0 GB',
            'Ventana de contexto': '256K',
          },
          {
            Modelo: 'Gemma 4 E2B',
            'Etiqueta de Ollama': 'gemma4:e2b',
            'Tamaño de archivo': 'desde 4,6 GB',
            'Ventana de contexto': '128K',
          },
        ],
        items: [
          '**Ollama:** `ollama pull llama3.2:3b` y luego `ollama run llama3.2:3b`. Añade `--verbose` para ver los tiempos.',
          '**Jan:** abre el Hub y fíjate en la marca “Fits”, o pega el identificador o el enlace de un modelo de Hugging Face. Jan también puede importar un archivo GGUF.',
          '**llama.cpp:** pasa un archivo GGUF con `-m`, o descarga uno de Hugging Face con `-hf <user>/<model>`; la cuantización por defecto es Q4_K_M.',
          '**SmolLM2 1,7B:** la etiqueta por defecto `smollm2:1.7b` es una versión Q8_0 de 1,8 GB; la versión Q4_K_M `smollm2:1.7b-instruct-q4_K_M` ocupa 1,1 GB.',
          '**Licencias:** las fichas de Hugging Face de [Qwen3.5-4B](https://huggingface.co/Qwen/Qwen3.5-4B), [Granite 4.1 3B](https://huggingface.co/ibm-granite/granite-4.1-3b) y [Ministral 3 3B](https://huggingface.co/mistralai/Ministral-3-3B-Instruct-2512) indican Apache 2.0.',
        ],
        callouts: [
          {
            type: 'warning',
            text:
              'PromptQuorum no ha probado ninguno de estos modelos en equipos de 8 GB solo con CPU ni ha medido su velocidad. Los tamaños son de la biblioteca de Ollama del 26 de diciembre de 2026.',
          },
        ],
      },
      settings: {
        id: 'settings',
        title: 'Ajustes útiles en un PC de bajos recursos',
        content:
          '**Con 8 GB de RAM y sin GPU, la longitud de contexto y el número de hilos son los dos ajustes que conviene revisar primero.** Mide cada cambio en tu propio PC.',
        items: [
          '**Longitud de contexto.** En PC con menos de 24 GiB de VRAM, Ollama usa 4k tokens por defecto. En la app de Ollama, redúcela con el control deslizante de los ajustes. Sin la app, inicia el servidor con `OLLAMA_CONTEXT_LENGTH=1024 ollama serve` (sintaxis de shell; en Windows, define la variable de entorno para tu cuenta de usuario como describen las [preguntas frecuentes de Ollama](https://github.com/ollama/ollama/blob/main/docs/faq.mdx), tras cerrar Ollama). En llama.cpp usa `-c 1024`; su valor por defecto, 0, toma la longitud del modelo.',
          '**Hilos.** llama.cpp fija el número de hilos de CPU con `-t` y usa -1 por defecto. Prueba un número igual al de tus núcleos físicos y compara los resultados.',
          '**Tipo de caché KV.** llama.cpp guarda la caché KV en f16 por defecto. `-ctk q8_0 -ctv q8_0` elige el tipo q8_0 en su lugar.',
          '**Mide en vez de adivinar.** `ollama run <model> --verbose` muestra tiempos tras cada respuesta, y [llama-bench](https://github.com/ggml-org/llama.cpp/tree/master/tools/llama-bench) de llama.cpp indica la velocidad en tokens por segundo para el número de hilos que elijas.',
          '**Confirma que usa la CPU.** `ollama ps` muestra cómo se reparte el modelo cargado entre CPU y GPU.',
          '**Cierra otros programas antes de cargar un modelo.** Los navegadores y las apps de mensajería usan memoria que el modelo podría usar.',
        ],
        callouts: [
          {
            type: 'tip',
            text:
              'Cambia un solo ajuste cada vez y repite la misma petición para ver cuál ayudó.',
          },
        ],
      },
      igpu: {
        id: 'igpu',
        title: 'Gráficos integrados: comprueba antes de confiar',
        content:
          '**Considera los gráficos integrados como opcionales: confirma que la app los usa de verdad y quédate en la CPU si no es así.** PromptQuorum no ha probado la descarga de cálculo a gráficos integrados.',
        items: [
          '**Apple Silicon:** según su [documentación de macOS](https://github.com/ollama/ollama/blob/main/docs/macos.mdx), Ollama admite CPU y GPU en los chips Apple de la serie M. Jan en un Mac exige Apple Silicon (M1 o posterior).',
          '**Mac Intel:** Ollama admite los Mac x86 solo con la CPU, con macOS 14 o posterior.',
          '**Windows y Linux:** la [página de GPU de Ollama](https://github.com/ollama/ollama/blob/main/docs/gpu.mdx) cubre tarjetas NVIDIA, tarjetas AMD mediante ROCm y otras GPU mediante Vulkan. Busca ahí tu chip exacto antes de esperar uso de GPU.',
          '**Jan:** [sus requisitos para Windows](https://docs.jan.ai/desktop/install/windows) listan una línea de GPU con 6 GB de VRAM como mínimo para tarjetas NVIDIA, AMD o Intel Arc, y una CPU ARM64 o x64 con AVX2 para la vía de CPU.',
          '**Cómo comprobarlo:** carga un modelo, mira la columna del procesador de `ollama ps` y compara los tiempos que midas con cada configuración.',
        ],
        callouts: [
          {
            type: 'tip',
            text:
              'Una GPU integrada usa parte de la RAM del sistema, así que no añade capacidad de memoria a un PC con 8 GB.',
          },
        ],
      },
      mistakes: {
        id: 'mistakes',
        title: 'Errores comunes en PC de 8 GB sin GPU',
        content:
          '**Cinco errores que evitar en un PC de 8 GB sin GPU, cada uno con su solución:**',
        items: [
          '**Cargar un modelo cuyo archivo casi llena tu RAM.** El archivo es solo una parte de lo que necesita un modelo en ejecución. **Solución:** compara el tamaño del archivo con tu RAM, busca la marca “Fits” de Jan y revisa `ollama ps` tras cargarlo.',
          '**Dejar la longitud de contexto por defecto.** Ollama arranca con 4k tokens en PC con menos de 24 GiB de VRAM. **Solución:** redúcela en los ajustes de la app de Ollama, con `OLLAMA_CONTEXT_LENGTH` o con `-c` en llama.cpp, cuando no necesites entradas largas.',
          '**Tener muchos programas abiertos a la vez.** Las pestañas del navegador y las apps de mensajería compiten con el modelo por la memoria. **Solución:** ciérralos antes de cargar un modelo.',
          '**Descargar Q8_0 o FP16 por defecto.** Phi-4 Mini ocupa 2,5 GB en Q4_K_M y 4,1 GB en Q8_0. **Solución:** empieza con la versión más pequeña y sube solo si las respuestas no bastan para tu tarea.',
          '**Fiarse de una cifra de velocidad de otro PC.** La CPU, la memoria y el modelo cambian el resultado. **Solución:** mide tu propio PC con `--verbose` o `llama-bench`.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Qué IA local funciona en un PC con 8 GB de RAM sin GPU?',
            a:
              'Jan y Ollama son las dos para empezar. Jan indica 8 GB de RAM como mínimo en Windows y es la opción sin terminal. Ollama no indica un mínimo de RAM fijo y se usa desde la terminal. Combina cualquiera de las dos con un modelo de unos 3000 millones de parámetros o menos, como Llama 3.2 3B con 2,0 GB en la biblioteca de Ollama. llama.cpp y llamafile son opciones de línea de comandos, y GPT4All no recibe actualizaciones desde el 27 de mayo de 2025.',
          },
          {
            q: '¿Puedo usar IA local sin GPU?',
            a:
              'Sí. Ollama, Jan, llama.cpp, GPT4All y llamafile pueden funcionar todos con la CPU. Usa un modelo pequeño y comprueba con `ollama ps` que está cargado en la memoria del sistema (100% CPU). En Windows, Jan necesita una CPU ARM64 o una CPU x64 con AVX2. PromptQuorum no ha probado la velocidad solo con CPU, así que mide tu propio PC con `--verbose` o `llama-bench`.',
          },
          {
            q: '¿Cuánta RAM necesito para IA local?',
            a:
              'Depende del modelo. Los desarrolladores indican: Jan 8 GB en Windows, GPT4All 16 GB (8 GB para modelos de 3B) y GreenCube 8 GB. Ollama y llama.cpp no indican un mínimo fijo. Un archivo de modelo como Phi-4 Mini (2,5 GB) tiene que caber en la RAM junto al sistema operativo, y una longitud de contexto mayor necesita más memoria.',
          },
          {
            q: '¿Puedo usar IA local con 4 GB de RAM?',
            a:
              'Ninguna de las apps anteriores indica 4 GB como configuración admitida: Jan, GPT4All y GreenCube citan 8 GB como su cifra más baja. Ollama y llama.cpp no indican un mínimo, y los modelos más pequeños de la tabla son Qwen3.5 0,8B (desde 1,2 GB) y Llama 3.2 1B (1,3 GB). Compara el tamaño de cada archivo con tu memoria libre antes de probar.',
          },
          {
            q: '¿Sirve una CPU antigua de Intel o AMD para IA local?',
            a:
              'Depende de AVX2. Jan en Windows necesita una CPU ARM64 o una CPU x64 con AVX2, es decir, Intel Haswell (2013) o posterior, o AMD Excavator (2015) o posterior. [Wikipedia](https://en.wikipedia.org/wiki/Advanced_Vector_Extensions) cita los modelos Intel Celeron y Pentium como excepciones que incorporaron AVX2 a partir de Tiger Lake (2020), así que comprueba tu modelo exacto. GPT4All cita Intel Core i3-2100, Pentium 7505, Celeron 6305 y AMD FX-4100 como CPU mínimas.',
          },
          {
            q: '¿Bastan los gráficos integrados para la IA local?',
            a:
              'Considéralos opcionales. Ollama admite las GPU Apple de la serie M en macOS y cita GPU NVIDIA, AMD (ROCm) y Vulkan en Windows y Linux; Jan indica 6 GB de VRAM como mínimo para tarjetas NVIDIA, AMD o Intel Arc. Busca tu chip en la [documentación de GPU de Ollama](https://github.com/ollama/ollama/blob/main/docs/gpu.mdx), comprueba con `ollama ps` qué procesador ejecuta el modelo y quédate en la CPU si no se usa la GPU.',
          },
          {
            q: '¿Sigue funcionando Windows 10 para IA local en 2026?',
            a:
              'Sí. Ollama necesita Windows 10 22H2 o posterior (Home o Pro) y Jan necesita Windows 10 o posterior. Microsoft terminó el soporte de Windows 10 el 14 de octubre de 2025, y su programa de [actualizaciones de seguridad extendidas](https://www.microsoft.com/en-us/windows/extended-security-updates) para PC de consumo inscritos termina el 12 de octubre de 2027; planifica, por tanto, una actualización o una instalación de Linux para más adelante.',
          },
          {
            q: '¿Conviene seguir instalando GPT4All en 2026?',
            a:
              'Se instala, pero su última versión es [v3.10.0](https://github.com/nomic-ai/gpt4all/releases/tag/v3.10.0) del 25 de febrero de 2025 y su último push de código fue el 27 de mayo de 2025. Sin versiones nuevas, los usuarios no reciben correcciones publicadas; trata GPT4All como posiblemente sin mantenimiento y prefiere Jan u Ollama en un PC que vayas a seguir usando.',
          },
          {
            q: '¿Funciona la IA local en un Mac Intel con 8 GB de RAM?',
            a:
              'Posiblemente. Ollama admite los Mac Intel solo con la CPU: sus [requisitos de macOS](https://github.com/ollama/ollama/blob/main/docs/macos.mdx) indican macOS Sonoma (14) o posterior en chips Apple de la serie M o x86 (solo CPU), así que un Mac Intel que no pueda ejecutar macOS 14 queda fuera. Jan ya no admite los Mac Intel. llama.cpp también se puede compilar en un Mac. PromptQuorum no ha probado velocidades en Mac Intel.',
          },
          {
            q: '¿Qué ajuste de Ollama cambia la longitud de contexto?',
            a:
              'Usa el control deslizante de longitud de contexto en los ajustes de la app de Ollama. Sin la app, define `OLLAMA_CONTEXT_LENGTH` al iniciar el servidor, por ejemplo `OLLAMA_CONTEXT_LENGTH=1024 ollama serve`, como describen las [preguntas frecuentes de Ollama](https://github.com/ollama/ollama/blob/main/docs/faq.mdx). Esa forma es sintaxis de shell; en Windows, las preguntas frecuentes explican cómo definir variables de entorno para tu cuenta de usuario en los ajustes de Windows, tras cerrar Ollama. En PC con menos de 24 GiB de VRAM, el valor por defecto es de 4k tokens.',
          },
          {
            q: '¿Qué modelos pequeños caben en un PC de 8 GB sin GPU?',
            a:
              'Por tamaño de archivo en la [biblioteca de Ollama](https://ollama.com/library): Llama 3.2 1B (1,3 GB), Llama 3.2 3B (2,0 GB), Granite 4.1 3B (2,1 GB), Phi-4 Mini (3,8B; 2,5 GB) y Ministral 3 3B (3,0 GB). Qwen3.5 4B (desde 3,3 GB) supera la referencia de 3B, y Gemma 4 E2B ocupa desde 4,6 GB, lo que va justo. Empieza con un modelo y mide en tu propio PC.',
          },
          {
            q: '¿Puedo usar un Chromebook o una Raspberry Pi para IA local?',
            a:
              'Los Chromebook que ofrecen el [entorno de desarrollo de Linux](https://support.google.com/chromebook/answer/9145439) de Google pueden en principio ejecutar herramientas de Linux, pero PromptQuorum no ha probado IA local en un Chromebook. Para la Raspberry Pi, consulta las [mejores apps de IA local para Raspberry Pi](/es/power-local-llm/best-local-ai-apps-for-raspberry-pi).',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Mejores apps de IA local para Windows](/es/power-local-llm/best-local-ai-apps-for-windows) — la app adecuada para cada tarea en un PC con Windows.',
          '[Mejores apps de IA local para Linux](/es/power-local-llm/best-local-ai-apps-for-linux) — cómo se instala cada app en un escritorio Linux.',
          '[Mejores apps de IA local para Raspberry Pi](/es/power-local-llm/best-local-ai-apps-for-raspberry-pi) — si tu equipo modesto es un ordenador de placa única.',
          '[Mejores apps de IA local sin coste](/es/power-local-llm/best-free-open-source-local-ai-apps) — apps que puedes usar sin pagar.',
          '[Mejor LLM local solo para CPU](/es/local-llms/best-cpu-only-llm) — lista centrada en modelos para PC sin tarjeta gráfica.',
          '[App de IA local más sencilla por SO: recomendaciones Windows, Mac y Linux](/es/power-local-llm/easiest-local-ai-app-windows-mac-linux) — esta guía elige una app por sistema operativo.',
          '[Mejores apps LLM locales para Android](/es/power-local-llm/best-local-llm-apps-android) — alternativa natural para usuarios con recursos limitados que tienen un smartphone Android reciente.',
          '[Reemplaza Zapier con agentes de IA local](/es/power-local-llm/replace-zapier-with-local-ai-agents) — automatización de flujos de trabajo con agentes de IA local.',
          '[LM Studio vs Jan vs GPT4All: cuál gana](/es/power-local-llm/lm-studio-vs-jan-vs-gpt4all) — comparativa directa si también quieres considerar LM Studio.',
          '[Mejores GPUs económicas para LLMs locales](/es/local-llms/best-budget-gpus-local-llm) — para cuando estés listo para salir del territorio solo CPU.',
          '[Guía de hardware para LLMs locales](/es/local-llms/local-llm-hardware-guide) — guía de hardware detallada sobre RAM, CPU y GPU.',
          '[Hub Power Local LLM](/es/power-local-llm) — biblioteca completa de guías del cluster.',
          '[Los mejores portátiles para ejecutar LLMs locales: guía de compra](/es/power-local-llm/best-laptop-for-local-llm) -- alternativa portátil a un setup de escritorio completo para LLMs locales',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      url:
        'https://www.promptquorum.com/es/power-local-llm/best-local-ai-app-low-end-pc',
      headline: 'Mejor IA local para PC de pocos recursos: 8 GB de RAM y sin GPU (2026)',
      description:
        'Qué apps y modelos de IA local funcionan en un PC con 8 GB de RAM sin GPU: Ollama, Jan, llama.cpp, GPT4All y llamafile, con tamaños de archivo, vías de instalación y ajustes de CPU según la documentación de los desarrolladores.',
      datePublished: '2026-05-07',
      dateModified: '2026-12-26',
      author: {
        '@type': 'Person',
        name: 'Hans Kuepper',
        sameAs: 'https://www.linkedin.com/in/hanskuepper/',
      },
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
        logo: {
          '@type': 'ImageObject',
          url: 'https://www.promptquorum.com/logo.svg',
        },
      },
      proficiencyLevel: 'Beginner',
      about: [
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
        {
          '@type': 'Thing',
          name: 'GPT4All',
        },
        {
          '@type': 'Thing',
          name: 'Jan (app de IA local)',
        },
        {
          '@type': 'Thing',
          name: 'llama.cpp',
        },
        {
          '@type': 'Thing',
          name: 'Phi-4 Mini',
        },
        {
          '@type': 'Thing',
          name: 'LLM local en PC de gama baja',
        },
      ],
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['.article-intro', '.key-takeaways'],
      },
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Apps de IA local para PC con 8 GB de RAM sin GPU',
      numberOfItems: 5,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Ollama',
          description:
            'Terminal y app de escritorio para Windows, macOS y Linux; sin mínimo de RAM fijo; funciona con la CPU; licencia MIT.',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Jan',
          description:
            'App de escritorio de código abierto; mínimo de 8 GB de RAM en Windows; necesita una CPU ARM64 o x64 con AVX2; marca cada modelo como Fits, May be slow o Won\'t fit.',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'llama.cpp',
          description:
            'Motor de línea de comandos con binarios ya compilados y compilaciones para CPU; el archivo de modelo fija la RAM necesaria; licencia MIT.',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'GPT4All',
          description:
            'App de escritorio que indica 8 GB de RAM para modelos de 3B; última versión v3.10.0 (25 de febrero de 2025) y sin actualizaciones desde el 27 de mayo de 2025, por lo que puede que ya no reciba mantenimiento.',
        },
        {
          '@type': 'ListItem',
          position: 5,
          name: 'llamafile',
          description:
            'Ejecutor de un solo archivo que no necesita instalación y funciona en la mayoría de las arquitecturas de CPU; en Windows solo se ejecutan archivos de menos de 4 GB.',
        },
      ],
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      'itemListElement': [
        { '@type': 'ListItem', 'position': 1, 'name': 'Inicio', 'item': 'https://www.promptquorum.com/es' },
        { '@type': 'ListItem', 'position': 2, 'name': 'Power Local LLM', 'item': 'https://www.promptquorum.com/es/power-local-llm' },
        { '@type': 'ListItem', 'position': 3, 'name': 'Mejores apps de IA local para PCs de gama baja', 'item': 'https://www.promptquorum.com/es/power-local-llm/best-local-ai-app-low-end-pc' },
      ],
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-26',
    last_full_refresh: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Easiest Desktop Apps',
    title: 'Melhor IA local para PC fraco: 8 GB de RAM e sem GPU (2026)',
    seoTitle: 'IA local para PC fraco: 8 GB de RAM e sem GPU (2026)',
    metaDescription:
      'IA local em um PC fraco: apps e modelos para 8 GB de RAM, uso sem GPU, instalação, tamanhos de arquivo e ajustes de CPU segundo os desenvolvedores.',
    twitterDescription:
      'IA local com 8 GB de RAM e sem GPU: quais apps funcionam, quais modelos cabem e quais ajustes ajudam, conferido na documentação dos desenvolvedores.',
    current_models_mentioned: [
      'Phi-4 Mini',
      'Llama 3.2 3B',
      'Llama 3.2 1B',
      'SmolLM 2 1.7B',
      'Qwen3.5 4B',
      'Granite 4.1 3B',
      'Ministral 3 3B',
      'Gemma 4 E2B',
    ],
    current_hardware_mentioned: [
      '8 GB de RAM, sem GPU dedicada',
      'CPU x64 com AVX2 (Intel Haswell ou mais recente, AMD Excavator ou mais recente) ou CPU ARM64',
      'Mac Intel (x86, macOS 14+)',
      'Mac com Apple Silicon (M1 ou mais recente)',
    ],
    audience:
      'Pessoas com PCs antigos ou de entrada, com 8 GB de RAM e sem GPU dedicada, que escolhem seu primeiro app de IA local.',
    readTime: '15 min de leitura',
    educationalLevel: 'Beginner',
    primaryTerm: 'IA local em PC de baixo desempenho',
    targetKeywords: [
      'ia local para pc fraco',
      'ia local leve',
      'ia local sem gpu',
      'ia local 8gb ram',
      'ia local para pc',
    ],
    intro:
      'Para outras configurações, veja os melhores apps de IA local para [Windows](/pt/power-local-llm/best-local-ai-apps-for-windows), [Linux](/pt/power-local-llm/best-local-ai-apps-for-linux), [Raspberry Pi](/pt/power-local-llm/best-local-ai-apps-for-raspberry-pi) e [apps que você pode usar sem custo](/pt/power-local-llm/best-free-open-source-local-ai-apps).',
    leadAnswerBlock:
      '**Com 8 GB de RAM e sem GPU, instale o Jan (com cliques) ou o Ollama (terminal) e escolha um modelo de cerca de 3 bilhões de parâmetros ou menos. O [GPT4All](https://github.com/nomic-ai/gpt4all) não recebe atualização desde 27 de maio de 2025 e pode não estar mais sendo mantido: confira antes de usá-lo.**',
    quickAnswerTop: {
      pt: {
        question: 'Qual IA local roda com 8 GB de RAM sem GPU?',
        answer:
          'O Jan e o Ollama rodam só na CPU. O Jan é a opção de cliques e pede 8 GB de RAM como mínimo no Windows; o Ollama funciona no terminal e não informa um mínimo fixo. Escolha um modelo de cerca de 3 bilhões de parâmetros ou menos, como o Llama 3.2 3B, com 2,0 GB.',
        bullets: [
          'Jan: app de desktop, mínimo de 8 GB de RAM no Windows, exige CPU x64 com AVX2 ou CPU ARM64',
          'Ollama: terminal e app de desktop, sem mínimo de RAM fixo, licença MIT',
          'llama.cpp e llamafile: opções de linha de comando que rodam na CPU',
          'GPT4All: sem atualização desde 27 de maio de 2025, pode não estar mais sendo mantido',
          'Arquivos de modelo: Llama 3.2 1B 1,3 GB, Llama 3.2 3B 2,0 GB, Phi-4 Mini 2,5 GB',
        ],
        updatedDate: '2026-12-26',
      },
    },
    toc: [
      {
        label: 'Pontos principais',
        anchor: '#key-takeaways',
      },
      {
        label: 'O que roda em um PC com 8 GB de RAM',
        anchor: '#8gb-ram',
      },
      {
        label: 'Como rodar IA local sem GPU',
        anchor: '#no-gpu',
      },
      {
        label: 'Apps para 8 GB de RAM sem GPU, comparados',
        anchor: '#comparison-table',
      },
      {
        label: 'Qual app escolher para o seu PC',
        anchor: '#which-one',
      },
      {
        label: 'Modelos para 8 GB de RAM e o tamanho dos arquivos',
        anchor: '#best-models',
      },
      {
        label: 'Ajustes que ajudam em um PC fraco',
        anchor: '#settings',
      },
      {
        label: 'Gráficos integrados: confira antes de contar com eles',
        anchor: '#igpu',
      },
      {
        label: 'Erros comuns em PCs de 8 GB sem GPU',
        anchor: '#mistakes',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: 'Leitura relacionada',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**8 GB de RAM:** o [Jan](https://docs.jan.ai/desktop/install/windows) informa 8 GB de RAM como mínimo no Windows e o [GPT4All](https://github.com/nomic-ai/gpt4all/blob/main/gpt4all-chat/system_requirements.md) informa 8 GB para modelos de 3B. O [Ollama](https://ollama.com) e o llama.cpp não informam um mínimo fixo, então o arquivo de modelo que você escolher define o limite.',
          '**Sem GPU:** Ollama, Jan, llama.cpp, GPT4All e llamafile podem rodar todos na CPU. No Windows, o Jan exige uma CPU ARM64 ou uma CPU x64 com AVX2.',
          '**Comece pelo Jan ou pelo Ollama.** O Jan é o app para ir clicando. O Ollama é a escolha do terminal e roda em Windows, macOS e Linux; o [instalador do Windows](https://github.com/ollama/ollama/blob/main/docs/windows.mdx) não exige direitos de administrador e, por padrão, instala na sua pasta pessoal.',
          '**Escolha um modelo de cerca de 3 bilhões de parâmetros ou menos.** Na biblioteca do Ollama, o Llama 3.2 3B tem 2,0 GB e o Granite 4.1 3B tem 2,1 GB; o Phi-4 Mini (3,8B; 2,5 GB) fica um pouco acima desse tamanho.',
          '**O GPT4All não recebe atualização desde 27 de maio de 2025** (última versão [v3.10.0](https://github.com/nomic-ai/gpt4all/releases/tag/v3.10.0), de 25 de fevereiro de 2025) e por isso pode não estar mais sendo mantido. Trate-o só como reserva.',
          '**Esta página não traz valores de velocidade**. A PromptQuorum não testou estes apps em equipamentos de 8 GB; meça o seu próprio PC com `ollama run <model> --verbose` ou com o `llama-bench` do llama.cpp.',
          '**Evite modelos cujo arquivo quase enche a sua RAM.** O Gemma 4 E4B tem a partir de 6,6 GB na biblioteca do Ollama, o que deixa pouca folga em um PC de 8 GB.',
        ],
      },
      ram8gb: {
        id: '8gb-ram',
        title: 'O que roda em um PC com 8 GB de RAM',
        content:
          '**Com 8 GB de RAM, use um modelo de cerca de 3 bilhões de parâmetros ou menos e mantenha o arquivo bem abaixo de 8 GB, porque o sistema operacional e seus outros programas também precisam de memória.** A biblioteca do Ollama informa o tamanho do arquivo de cada modelo, então você pode conferir se ele cabe antes de baixar.',
        items: [
          '**O que os desenvolvedores dizem:** o [Jan](https://docs.jan.ai/desktop/install/windows) informa 8 GB de RAM como mínimo no Windows (16 GB recomendados). Em um Mac, a [documentação do Jan](https://docs.jan.ai/desktop/install/mac) diz que, com 8 GB, ele costuma rodar com folga modelos de até 3B. O [GPT4All](https://github.com/nomic-ai/gpt4all/blob/main/gpt4all-chat/system_requirements.md) informa 16 GB, ou 8 GB para modelos de 3B. O [GreenCube](https://greencube.app) diz que roda no Windows ou no Linux com 8 GB de RAM ou mais. O Ollama e o llama.cpp não informam um mínimo de RAM fixo.',
          '**Comece com cerca de 3 bilhões de parâmetros ou menos.** Na biblioteca do Ollama, o Llama 3.2 3B tem 2,0 GB e o Granite 4.1 3B tem 2,1 GB; o Phi-4 Mini (3,8B; 2,5 GB) fica um pouco acima desse tamanho. A tabela de modelos abaixo lista outros.',
          '**O tamanho do arquivo é só parte da memória.** Segundo a [documentação do Ollama](https://github.com/ollama/ollama/blob/main/docs/context-length.mdx), um comprimento de contexto maior aumenta a memória de que um modelo precisa; em máquinas com menos de 24 GiB de VRAM, ou seja, em todo PC deste guia, o contexto padrão é de 4k tokens.',
          '**Confira se cabe antes de baixar.** O [Hub de modelos do Jan](https://docs.jan.ai/desktop/manage-models) marca cada modelo como “Fits”, “May be slow” ou “Won\'t fit” para o seu hardware.',
          '**Confira depois de carregar.** No Ollama, `ollama ps` lista o modelo carregado com o processador em uso e o comprimento de contexto.',
          '**Modelos maiores são questão de tentar.** Pelo tamanho do arquivo, o Granite 4.1 8B tem 5,3 GB, o Ministral 3 8B tem 6,0 GB e o Gemma 4 E4B tem a partir de 6,6 GB (biblioteca do Ollama), o que ocupa a maior parte de um PC de 8 GB antes de contar o sistema e o contexto.',
        ],
        callouts: [
          {
            type: 'note',
            text:
              'A PromptQuorum não testou estes apps em equipamentos de 8 GB, então esta página não traz valores de tokens por segundo. A seção de ajustes mostra como medir o seu próprio PC.',
          },
        ],
      },
      noGpu: {
        id: 'no-gpu',
        title: 'Como rodar IA local sem GPU',
        content:
          '**Todo app deste guia pode rodar só na CPU; não é preciso placa de vídeo.** O trabalho é escolher um modelo pequeno e conferir se o app usa a CPU como você espera.',
        items: [
          '**Ollama:** `ollama ps` mostra o processador em uso e, segundo o [FAQ do Ollama](https://github.com/ollama/ollama/blob/main/docs/faq.mdx), 100% CPU significa que o modelo foi carregado inteiro na memória do sistema. Em Macs Intel, o Ollama roda só na CPU, conforme sua [documentação do macOS](https://github.com/ollama/ollama/blob/main/docs/macos.mdx).',
          '**Jan:** sua [documentação](https://docs.jan.ai/desktop/manage-models) diz que o motor llama.cpp executa modelos GGUF localmente na CPU ou na GPU. No Windows ele exige uma CPU ARM64 ou uma CPU x64 com AVX2, ou seja, Intel Haswell (2013) ou mais recente, ou AMD Excavator (2015) ou mais recente, segundo os [requisitos do Jan para Windows](https://docs.jan.ai/desktop/install/windows).',
          '**llama.cpp:** baixe um binário pronto na [página de versões](https://github.com/ggml-org/llama.cpp/releases) ou compile-o para a CPU com `cmake -B build` e `cmake --build build --config Release`, como descrito no [guia de compilação](https://github.com/ggml-org/llama.cpp/blob/master/docs/build.md).',
          '**llamafile:** o [llamafile da Mozilla](https://github.com/mozilla-ai/llamafile) reúne um modelo e seu ambiente de execução em um único arquivo que roda na maioria dos sistemas operacionais e arquiteturas de CPU, sem instalação. No Windows, só rodam executáveis com menos de 4 GB.',
          '**GPT4All:** seus [requisitos de sistema](https://github.com/nomic-ai/gpt4all/blob/main/gpt4all-chat/system_requirements.md) citam Intel Core i3-2100, Pentium 7505, Celeron 6305 e AMD FX-4100 como CPUs mínimas.',
          '**Confira o AVX2.** Segundo a [Wikipédia](https://en.wikipedia.org/wiki/Advanced_Vector_Extensions), os chips Intel a partir do Haswell (2013) têm AVX2, exceto os modelos Celeron e Pentium, que o ganharam a partir do Tiger Lake (2020). Procure o modelo exato da sua CPU na especificação do fabricante.',
        ],
        callouts: [
          {
            type: 'tip',
            text:
              'Se as respostas forem lentas demais, troque por um modelo menor antes de mudar qualquer outra coisa. O Llama 3.2 1B tem 1,3 GB na biblioteca do Ollama.',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Apps para 8 GB de RAM sem GPU, comparados',
        content:
          '**Cinco apps rodam na CPU: Ollama, Jan, llama.cpp, GPT4All e llamafile.** A tabela usa as notas de hardware de cada desenvolvedor e o registro do app no diretório, não testes de velocidade. Últimas versões no GitHub, conferidas em 26 de dezembro de 2026: Ollama [v0.40.26](https://github.com/ollama/ollama/releases/tag/v0.40.26) (24 de dezembro de 2026), Jan [v0.8.8](https://github.com/janhq/jan/releases) (28 de outubro de 2026), llama.cpp [v1.2.0](https://github.com/ggml-org/llama.cpp/releases) (16 de dezembro de 2026), GPT4All [v3.10.0](https://github.com/nomic-ai/gpt4all/releases/tag/v3.10.0) (25 de fevereiro de 2025; último push de código em 27 de maio de 2025).',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text:
              'Com 8 GB de RAM e sem GPU, o Jan (com cliques) e o Ollama (terminal) são os dois apps para começar, junto com um modelo de cerca de 3 bilhões de parâmetros ou menos.',
          },
          {
            type: 'plain-terms',
            text:
              'Instale o Jan ou o Ollama, baixe um modelo pequeno como o Llama 3.2 3B (2,0 GB na biblioteca do Ollama) e faça uma pergunta. No Ollama o comando é `ollama run llama3.2:3b`. O Jan marca cada modelo como “Fits”, “May be slow” ou “Won\'t fit” para o seu hardware.',
          },
        ],
        callouts: [
          {
            type: 'note',
            text:
              'Macs: o Jan exige Apple Silicon (M1 ou mais recente) com macOS 13.6 ou mais recente e não oferece mais suporte a Macs Intel. O Ollama no macOS exige macOS 14 (Sonoma) ou mais recente e roda em chips Apple da série M com suporte a GPU, ou em Macs x86 apenas na CPU.',
          },
        ],
        columns: ['App', 'Como se usa', 'Hardware (docs do desenvolvedor)', 'Licença', 'Veredicto'],
        rows: [
          {
            App: '[Ollama](https://ollama.com)',
            'Como se usa': 'Terminal e app de desktop',
            'Hardware (docs do desenvolvedor)': 'Windows 10 22H2+, macOS 14+',
            'Licença': 'MIT',
            Veredicto: 'Primeira opção se você usa terminal',
          },
          {
            App: '[Jan](https://jan.ai)',
            'Como se usa': 'App de desktop',
            'Hardware (docs do desenvolvedor)': 'Mín. 8 GB de RAM, CPU x64 AVX2 ou ARM64',
            'Licença': 'Apache 2.0 (variante)',
            Veredicto: 'Primeira opção sem terminal',
          },
          {
            App: '[llama.cpp](https://github.com/ggml-org/llama.cpp)',
            'Como se usa': 'Linha de comando',
            'Hardware (docs do desenvolvedor)': 'Builds para CPU; o modelo define a RAM',
            'Licença': 'MIT',
            Veredicto: 'Mais controle, mais trabalho manual',
          },
          {
            App: '[GPT4All](https://nomic.ai/gpt4all)',
            'Como se usa': 'App de desktop',
            'Hardware (docs do desenvolvedor)': '8 GB de RAM para modelos de 3B',
            'Licença': 'MIT',
            Veredicto: 'Reserva: sem atualização desde 27 de maio de 2025',
          },
          {
            App: '[llamafile](https://github.com/mozilla-ai/llamafile)',
            'Como se usa': 'Um arquivo; chat no terminal ou no navegador',
            'Hardware (docs do desenvolvedor)': 'Roda sem instalação',
            'Licença': 'Apache 2.0',
            Veredicto: 'Portátil; iniciado pela linha de comando',
          },
        ],
      },
      whichOne: {
        id: 'which-one',
        title: 'Qual app escolher para o seu PC',
        content:
          '**Escolha conforme você use ou não o terminal e conforme o seu sistema.** Use este atalho:',
        columns: ['Sua situação', 'Escolha'],
        rows: [
          {
            'Sua situação': 'Notebook com Windows, sem terminal',
            Escolha: 'Jan',
          },
          {
            'Sua situação': 'Você se vira bem no terminal',
            Escolha: 'Ollama',
          },
          {
            'Sua situação': 'Mac com Apple Silicon (M1 ou mais recente)',
            Escolha: 'Jan ou Ollama',
          },
          {
            'Sua situação': 'Mac Intel com macOS 14 ou mais recente',
            Escolha: 'Ollama (só CPU)',
          },
          {
            'Sua situação': 'Linux, controle total dos ajustes',
            Escolha: 'llama.cpp',
          },
          {
            'Sua situação': 'Notebook de trabalho com Windows sem direitos de administrador',
            Escolha: 'Ollama (instalador do Windows: sem direitos de administrador)',
          },
          {
            'Sua situação': 'PC onde você não pode instalar nada',
            Escolha: 'llamafile (um arquivo, sem instalação)',
          },
          {
            'Sua situação': 'PC com Windows ou Linux, sem escolher modelo',
            Escolha: 'GreenCube (gratuito; não testado pela PromptQuorum)',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text:
              'Na dúvida, comece pelo Ollama se você usa terminal e pelo Jan se não usa. Os dois rodam só na CPU. Em um PC gerenciado pela sua empresa, consulte a política de TI antes de instalar ou executar esses apps.',
          },
        ],
      },
      bestModels: {
        id: 'best-models',
        title: 'Modelos para 8 GB de RAM e o tamanho dos arquivos',
        content:
          '**Os tamanhos abaixo são os tamanhos de download informados na biblioteca do Ollama; deixe folga para o comprimento de contexto e seus outros programas.** Uma quantização menor gera um arquivo menor: o Phi-4 Mini tem 2,5 GB em Q4_K_M, 4,1 GB em Q8_0 e 7,7 GB em FP16.',
        columns: ['Modelo', 'Tag do Ollama', 'Tamanho do arquivo', 'Janela de contexto'],
        rows: [
          {
            Modelo: 'Llama 3.2 1B',
            'Tag do Ollama': 'llama3.2:1b',
            'Tamanho do arquivo': '1,3 GB',
            'Janela de contexto': '128K',
          },
          {
            Modelo: 'Llama 3.2 3B',
            'Tag do Ollama': 'llama3.2:3b',
            'Tamanho do arquivo': '2,0 GB',
            'Janela de contexto': '128K',
          },
          {
            Modelo: 'Phi-4 Mini 3,8B',
            'Tag do Ollama': 'phi4-mini',
            'Tamanho do arquivo': '2,5 GB',
            'Janela de contexto': '128K',
          },
          {
            Modelo: 'SmolLM2 1,7B (Q8_0)',
            'Tag do Ollama': 'smollm2:1.7b',
            'Tamanho do arquivo': '1,8 GB',
            'Janela de contexto': '8K',
          },
          {
            Modelo: 'Qwen3.5 0,8B',
            'Tag do Ollama': 'qwen3.5:0.8b',
            'Tamanho do arquivo': 'a partir de 1,2 GB',
            'Janela de contexto': '256K',
          },
          {
            Modelo: 'Qwen3.5 2B',
            'Tag do Ollama': 'qwen3.5:2b',
            'Tamanho do arquivo': 'a partir de 2,7 GB',
            'Janela de contexto': '256K',
          },
          {
            Modelo: 'Qwen3.5 4B',
            'Tag do Ollama': 'qwen3.5:4b',
            'Tamanho do arquivo': 'a partir de 3,3 GB',
            'Janela de contexto': '256K',
          },
          {
            Modelo: 'Granite 4.1 3B',
            'Tag do Ollama': 'granite4.1:3b',
            'Tamanho do arquivo': '2,1 GB',
            'Janela de contexto': '128K',
          },
          {
            Modelo: 'Ministral 3 3B',
            'Tag do Ollama': 'ministral-3:3b',
            'Tamanho do arquivo': '3,0 GB',
            'Janela de contexto': '256K',
          },
          {
            Modelo: 'Gemma 4 E2B',
            'Tag do Ollama': 'gemma4:e2b',
            'Tamanho do arquivo': 'a partir de 4,6 GB',
            'Janela de contexto': '128K',
          },
        ],
        items: [
          '**Ollama:** `ollama pull llama3.2:3b` e depois `ollama run llama3.2:3b`. Adicione `--verbose` para ver os tempos.',
          '**Jan:** abra o Hub e olhe a marca “Fits”, ou cole o ID ou o link de um modelo do Hugging Face. O Jan também importa um arquivo GGUF.',
          '**llama.cpp:** passe um arquivo GGUF com `-m`, ou baixe um do Hugging Face com `-hf <user>/<model>`; a quantização padrão é Q4_K_M.',
          '**SmolLM2 1,7B:** a tag padrão `smollm2:1.7b` é uma versão Q8_0 de 1,8 GB; a versão Q4_K_M `smollm2:1.7b-instruct-q4_K_M` tem 1,1 GB.',
          '**Licenças:** as fichas do Hugging Face de [Qwen3.5-4B](https://huggingface.co/Qwen/Qwen3.5-4B), [Granite 4.1 3B](https://huggingface.co/ibm-granite/granite-4.1-3b) e [Ministral 3 3B](https://huggingface.co/mistralai/Ministral-3-3B-Instruct-2512) indicam Apache 2.0.',
        ],
        callouts: [
          {
            type: 'warning',
            text:
              'A PromptQuorum não testou nenhum destes modelos em equipamentos de 8 GB só com CPU nem mediu a velocidade deles. Os tamanhos vêm da biblioteca do Ollama em 26 de dezembro de 2026.',
          },
        ],
      },
      settings: {
        id: 'settings',
        title: 'Ajustes que ajudam em um PC fraco',
        content:
          '**Com 8 GB de RAM e sem GPU, o comprimento de contexto e o número de threads são os dois ajustes para conferir primeiro.** Meça cada mudança no seu próprio PC.',
        items: [
          '**Comprimento de contexto.** Em PCs com menos de 24 GiB de VRAM, o Ollama usa 4k tokens por padrão. No app do Ollama, reduza-o com o controle deslizante nos ajustes. Sem o app, inicie o servidor com `OLLAMA_CONTEXT_LENGTH=1024 ollama serve` (sintaxe de shell; no Windows, defina a variável de ambiente para a sua conta de usuário como descreve o [FAQ do Ollama](https://github.com/ollama/ollama/blob/main/docs/faq.mdx), depois de fechar o Ollama). No llama.cpp use `-c 1024`; o padrão 0 toma o comprimento do modelo.',
          '**Threads.** O llama.cpp define o número de threads da CPU com `-t` e usa -1 por padrão. Teste um número igual ao de núcleos físicos e compare os resultados.',
          '**Tipo de cache KV.** O llama.cpp guarda o cache KV em f16 por padrão. `-ctk q8_0 -ctv q8_0` escolhe o tipo q8_0 no lugar.',
          '**Meça em vez de adivinhar.** `ollama run <model> --verbose` mostra tempos após cada resposta, e o [llama-bench](https://github.com/ggml-org/llama.cpp/tree/master/tools/llama-bench) do llama.cpp informa a velocidade em tokens por segundo para o número de threads escolhido.',
          '**Confirme o uso da CPU.** `ollama ps` mostra como o modelo carregado se divide entre CPU e GPU.',
          '**Feche outros programas antes de carregar um modelo.** Navegadores e apps de mensagens usam memória que o modelo poderia usar.',
        ],
        callouts: [
          {
            type: 'tip',
            text:
              'Mude um ajuste por vez e repita o mesmo pedido, para ver qual mudança ajudou.',
          },
        ],
      },
      igpu: {
        id: 'igpu',
        title: 'Gráficos integrados: confira antes de contar com eles',
        content:
          '**Trate os gráficos integrados como opcionais: confirme que o app realmente os usa e fique na CPU se não usar.** A PromptQuorum não testou a descarga de cálculo para gráficos integrados.',
        items: [
          '**Apple Silicon:** segundo sua [documentação do macOS](https://github.com/ollama/ollama/blob/main/docs/macos.mdx), o Ollama oferece suporte a CPU e GPU em chips Apple da série M. O Jan em um Mac exige Apple Silicon (M1 ou mais recente).',
          '**Macs Intel:** o Ollama oferece suporte a Macs x86 apenas com a CPU, com macOS 14 ou mais recente.',
          '**Windows e Linux:** a [página de GPU do Ollama](https://github.com/ollama/ollama/blob/main/docs/gpu.mdx) cobre placas NVIDIA, placas AMD via ROCm e outras GPUs via Vulkan. Procure ali o seu chip exato antes de esperar uso de GPU.',
          '**Jan:** [seus requisitos para Windows](https://docs.jan.ai/desktop/install/windows) listam uma linha de GPU com no mínimo 6 GB de VRAM para placas NVIDIA, AMD ou Intel Arc, e uma CPU ARM64 ou x64 com AVX2 para o caminho da CPU.',
          '**Como conferir:** carregue um modelo, leia a coluna do processador em `ollama ps` e compare os tempos que você medir em cada configuração.',
        ],
        callouts: [
          {
            type: 'tip',
            text:
              'Uma GPU integrada usa parte da RAM do sistema, então não acrescenta capacidade de memória a um PC com 8 GB.',
          },
        ],
      },
      mistakes: {
        id: 'mistakes',
        title: 'Erros comuns em PCs de 8 GB sem GPU',
        content:
          '**Cinco erros a evitar em um PC de 8 GB sem GPU, cada um com a solução:**',
        items: [
          '**Carregar um modelo cujo arquivo quase enche a sua RAM.** O arquivo é só parte do que um modelo em execução precisa. **Solução:** compare o tamanho do arquivo com a sua RAM, procure a marca “Fits” do Jan e confira `ollama ps` depois de carregar.',
          '**Deixar o comprimento de contexto no padrão.** O Ollama começa com 4k tokens em PCs com menos de 24 GiB de VRAM. **Solução:** reduza nos ajustes do app do Ollama, com `OLLAMA_CONTEXT_LENGTH` ou com `-c` no llama.cpp, quando você não precisar de entradas longas.',
          '**Rodar muitos programas ao mesmo tempo.** Abas de navegador e apps de mensagens disputam memória com o modelo. **Solução:** feche-os antes de carregar um modelo.',
          '**Baixar Q8_0 ou FP16 por padrão.** O Phi-4 Mini tem 2,5 GB em Q4_K_M e 4,1 GB em Q8_0. **Solução:** comece com a versão menor e só suba se as respostas não bastarem para a sua tarefa.',
          '**Confiar em um valor de velocidade de outro PC.** CPU, memória e modelo mudam o resultado. **Solução:** meça o seu próprio PC com `--verbose` ou `llama-bench`.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Qual IA local roda em um PC com 8 GB de RAM sem GPU?',
            a:
              'Jan e Ollama são os dois para começar. O Jan informa 8 GB de RAM como mínimo no Windows e é a escolha sem terminal. O Ollama não informa um mínimo de RAM fixo e funciona no terminal. Combine qualquer um deles com um modelo de cerca de 3 bilhões de parâmetros ou menos, como o Llama 3.2 3B, com 2,0 GB na biblioteca do Ollama. llama.cpp e llamafile são opções de linha de comando, e o GPT4All não recebe atualização desde 27 de maio de 2025.',
          },
          {
            q: 'Posso rodar IA local sem GPU?',
            a:
              'Sim. Ollama, Jan, llama.cpp, GPT4All e llamafile podem rodar todos na CPU. Use um modelo pequeno e confira com `ollama ps` que ele está carregado na memória do sistema (100% CPU). No Windows, o Jan exige uma CPU ARM64 ou uma CPU x64 com AVX2. A PromptQuorum não testou a velocidade só com CPU, então meça o seu próprio PC com `--verbose` ou `llama-bench`.',
          },
          {
            q: 'De quanta RAM preciso para IA local?',
            a:
              'Depende do modelo. Os desenvolvedores informam: Jan 8 GB no Windows, GPT4All 16 GB (8 GB para modelos de 3B) e GreenCube 8 GB. Ollama e llama.cpp não informam um mínimo fixo. Um arquivo de modelo como o Phi-4 Mini (2,5 GB) precisa caber na RAM junto com o sistema operacional, e um comprimento de contexto maior exige mais memória.',
          },
          {
            q: 'Posso rodar IA local com 4 GB de RAM?',
            a:
              'Nenhum dos apps acima informa 4 GB como configuração com suporte: Jan, GPT4All e GreenCube citam 8 GB como o valor mais baixo. Ollama e llama.cpp não informam mínimo, e os menores modelos da tabela são o Qwen3.5 0,8B (a partir de 1,2 GB) e o Llama 3.2 1B (1,3 GB). Compare o tamanho de cada arquivo com a sua memória livre antes de tentar.',
          },
          {
            q: 'Uma CPU antiga da Intel ou da AMD serve para IA local?',
            a:
              'Depende do AVX2. O Jan no Windows exige uma CPU ARM64 ou uma CPU x64 com AVX2, ou seja, Intel Haswell (2013) ou mais recente, ou AMD Excavator (2015) ou mais recente. A [Wikipédia](https://en.wikipedia.org/wiki/Advanced_Vector_Extensions) cita os modelos Intel Celeron e Pentium como exceções que ganharam AVX2 a partir do Tiger Lake (2020), então confira o seu modelo exato. O GPT4All cita Intel Core i3-2100, Pentium 7505, Celeron 6305 e AMD FX-4100 como CPUs mínimas.',
          },
          {
            q: 'Gráficos integrados bastam para IA local?',
            a:
              'Trate-os como opcionais. O Ollama oferece suporte a GPUs Apple da série M no macOS e cita GPUs NVIDIA, AMD (ROCm) e Vulkan no Windows e no Linux; o Jan informa no mínimo 6 GB de VRAM para placas NVIDIA, AMD ou Intel Arc. Procure o seu chip na [documentação de GPU do Ollama](https://github.com/ollama/ollama/blob/main/docs/gpu.mdx), confira com `ollama ps` qual processador executa o modelo e fique na CPU se a GPU não for usada.',
          },
          {
            q: 'O Windows 10 ainda funciona para IA local em 2026?',
            a:
              'Sim. O Ollama exige Windows 10 22H2 ou mais recente (Home ou Pro) e o Jan exige Windows 10 ou mais recente. A Microsoft encerrou o suporte ao Windows 10 em 14 de outubro de 2025, e o programa de [atualizações de segurança estendidas](https://www.microsoft.com/en-us/windows/extended-security-updates) para PCs de consumidor inscritos termina em 12 de outubro de 2027; planeje, portanto, uma atualização ou uma instalação do Linux para depois.',
          },
          {
            q: 'Vale a pena instalar o GPT4All em 2026?',
            a:
              'Ele instala, mas sua última versão é a [v3.10.0](https://github.com/nomic-ai/gpt4all/releases/tag/v3.10.0), de 25 de fevereiro de 2025, e seu último push de código foi em 27 de maio de 2025. Sem versões novas, os usuários não recebem correções publicadas; trate o GPT4All como possivelmente sem manutenção e prefira o Jan ou o Ollama em um PC que você vai continuar usando.',
          },
          {
            q: 'A IA local roda em um Mac Intel com 8 GB de RAM?',
            a:
              'Possivelmente. O Ollama oferece suporte a Macs Intel apenas na CPU: seus [requisitos do macOS](https://github.com/ollama/ollama/blob/main/docs/macos.mdx) listam macOS Sonoma (14) ou mais recente em chips Apple da série M ou x86 (só CPU), então um Mac Intel que não consegue executar o macOS 14 fica de fora. O Jan não oferece mais suporte a Macs Intel. O llama.cpp também pode ser compilado em um Mac. A PromptQuorum não testou velocidades em Macs Intel.',
          },
          {
            q: 'Qual ajuste do Ollama muda o comprimento de contexto?',
            a:
              'Use o controle deslizante de comprimento de contexto nos ajustes do app do Ollama. Sem o app, defina `OLLAMA_CONTEXT_LENGTH` ao iniciar o servidor, por exemplo `OLLAMA_CONTEXT_LENGTH=1024 ollama serve`, como descrito no [FAQ do Ollama](https://github.com/ollama/ollama/blob/main/docs/faq.mdx). Essa forma é sintaxe de shell; no Windows, o FAQ explica como definir variáveis de ambiente para a sua conta de usuário nas configurações do Windows, depois de fechar o Ollama. Em PCs com menos de 24 GiB de VRAM, o padrão é de 4k tokens.',
          },
          {
            q: 'Quais modelos pequenos cabem em um PC de 8 GB sem GPU?',
            a:
              'Pelo tamanho do arquivo na [biblioteca do Ollama](https://ollama.com/library): Llama 3.2 1B (1,3 GB), Llama 3.2 3B (2,0 GB), Granite 4.1 3B (2,1 GB), Phi-4 Mini (3,8B; 2,5 GB) e Ministral 3 3B (3,0 GB). O Qwen3.5 4B (a partir de 3,3 GB) passa da referência de 3B, e o Gemma 4 E2B tem a partir de 4,6 GB, o que é apertado. Comece por um modelo e meça no seu próprio PC.',
          },
          {
            q: 'Posso usar um Chromebook ou um Raspberry Pi para IA local?',
            a:
              'Chromebooks que oferecem o [ambiente de desenvolvimento do Linux](https://support.google.com/chromebook/answer/9145439) do Google podem, em princípio, executar ferramentas Linux, mas a PromptQuorum não testou IA local em um Chromebook. Para o Raspberry Pi, veja os [melhores apps de IA local para Raspberry Pi](/pt/power-local-llm/best-local-ai-apps-for-raspberry-pi).',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Melhores apps de IA local para Windows](/pt/power-local-llm/best-local-ai-apps-for-windows) — o app certo para cada tarefa em um PC com Windows.',
          '[Melhores apps de IA local para Linux](/pt/power-local-llm/best-local-ai-apps-for-linux) — como cada app se instala em um desktop Linux.',
          '[Melhores apps de IA local para Raspberry Pi](/pt/power-local-llm/best-local-ai-apps-for-raspberry-pi) — se a sua máquina simples é um computador de placa única.',
          '[Melhores apps de IA local sem custo](/pt/power-local-llm/best-free-open-source-local-ai-apps) — apps que você pode usar sem pagar.',
          '[Melhor LLM local só com CPU](/pt/local-llms/best-cpu-only-llm) — lista focada em modelos para PCs sem placa de vídeo.',
          '[App de IA local mais simples para cada SO: recomendações Windows, Mac e Linux](/pt/power-local-llm/easiest-local-ai-app-windows-mac-linux) — este guia escolhe um app por sistema operacional.',
          '[Melhores apps de LLM local para Android](/pt/power-local-llm/best-local-llm-apps-android) — alternativa natural para usuários com recursos limitados que têm um smartphone Android recente.',
          '[Substitua o Zapier por agentes de IA local](/pt/power-local-llm/replace-zapier-with-local-ai-agents) — automação de fluxos de trabalho com agentes de IA local.',
          '[LM Studio vs Jan vs GPT4All: qual vence](/pt/power-local-llm/lm-studio-vs-jan-vs-gpt4all) — comparativo direto se você também quiser considerar o LM Studio.',
          '[Melhores GPUs econômicas para LLMs locais](/pt/local-llms/best-budget-gpus-local-llm) — para quando você estiver pronto para sair do território só CPU.',
          '[Guia de hardware para LLMs locais](/pt/local-llms/local-llm-hardware-guide) — guia de hardware detalhado sobre RAM, CPU e GPU.',
          '[Hub Power Local LLM](/pt/power-local-llm) — biblioteca completa de guias do cluster.',
          '[Os melhores notebooks para rodar LLMs locais: guia de compra](/pt/power-local-llm/best-laptop-for-local-llm) -- alternativa portátil a um setup de desktop completo para LLMs locais',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      url:
        'https://www.promptquorum.com/pt/power-local-llm/best-local-ai-app-low-end-pc',
      headline: 'Melhor IA local para PC fraco: 8 GB de RAM e sem GPU (2026)',
      description:
        'Quais apps e modelos de IA local rodam em um PC com 8 GB de RAM sem GPU: Ollama, Jan, llama.cpp, GPT4All e llamafile, com tamanhos de arquivo, caminhos de instalação e ajustes de CPU segundo a documentação dos desenvolvedores.',
      datePublished: '2026-05-07',
      dateModified: '2026-12-26',
      author: {
        '@type': 'Person',
        name: 'Hans Kuepper',
        sameAs: 'https://www.linkedin.com/in/hanskuepper/',
      },
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
        logo: {
          '@type': 'ImageObject',
          url: 'https://www.promptquorum.com/logo.svg',
        },
      },
      proficiencyLevel: 'Beginner',
      about: [
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
        {
          '@type': 'Thing',
          name: 'GPT4All',
        },
        {
          '@type': 'Thing',
          name: 'Jan (app de IA local)',
        },
        {
          '@type': 'Thing',
          name: 'llama.cpp',
        },
        {
          '@type': 'Thing',
          name: 'Phi-4 Mini',
        },
        {
          '@type': 'Thing',
          name: 'LLM local em PC de baixo desempenho',
        },
      ],
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['.article-intro', '.key-takeaways'],
      },
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Apps de IA local para PCs com 8 GB de RAM sem GPU',
      numberOfItems: 5,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Ollama',
          description:
            'Terminal e app de desktop para Windows, macOS e Linux; sem mínimo de RAM fixo; roda na CPU; licença MIT.',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Jan',
          description:
            'App de desktop de código aberto; mínimo de 8 GB de RAM no Windows; exige CPU ARM64 ou x64 com AVX2; marca cada modelo como Fits, May be slow ou Won\'t fit.',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'llama.cpp',
          description:
            'Motor de linha de comando com binários prontos e builds para CPU; o arquivo do modelo define a RAM necessária; licença MIT.',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'GPT4All',
          description:
            'App de desktop que informa 8 GB de RAM para modelos de 3B; última versão v3.10.0 (25 de fevereiro de 2025) e sem atualização desde 27 de maio de 2025, portanto pode não estar mais sendo mantido.',
        },
        {
          '@type': 'ListItem',
          position: 5,
          name: 'llamafile',
          description:
            'Executor de arquivo único que dispensa instalação e roda na maioria das arquiteturas de CPU; no Windows só rodam executáveis com menos de 4 GB.',
        },
      ],
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      'itemListElement': [
        { '@type': 'ListItem', 'position': 1, 'name': 'Início', 'item': 'https://www.promptquorum.com/pt' },
        { '@type': 'ListItem', 'position': 2, 'name': 'Power Local LLM', 'item': 'https://www.promptquorum.com/pt/power-local-llm' },
        { '@type': 'ListItem', 'position': 3, 'name': 'Melhores apps de IA local para PCs de baixo desempenho', 'item': 'https://www.promptquorum.com/pt/power-local-llm/best-local-ai-app-low-end-pc' },
      ],
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-26',
    last_full_refresh: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Easiest Desktop Apps',
    title:
      'أفضل ذكاء اصطناعي محلي للأجهزة الضعيفة: ⁨8 GB RAM⁩ وبدون ⁨GPU⁩ ⁨(2026)⁩',
    seoTitle: 'ذكاء اصطناعي محلي لأجهزة ضعيفة: ⁨8 GB RAM⁩ بدون ⁨GPU⁩',
    metaDescription:
      'كيف تشغّل الذكاء الاصطناعي المحلي على جهاز ضعيف: تطبيقات ونماذج تناسب 8 GB RAM، والتشغيل بدون GPU، وأحجام الملفات وإعدادات CPU وفق وثائق المطورين.',
    twitterDescription:
      'الذكاء الاصطناعي المحلي على جهاز بـ8 GB RAM وبدون GPU: التطبيقات التي تعمل والنماذج التي تتسع والإعدادات المفيدة، مع التحقق من وثائق المطورين.',
    current_models_mentioned: [
      'Phi-4 Mini',
      'Llama 3.2 3B',
      'Llama 3.2 1B',
      'SmolLM 2 1.7B',
      'Qwen3.5 4B',
      'Granite 4.1 3B',
      'Ministral 3 3B',
      'Gemma 4 E2B',
    ],
    current_hardware_mentioned: [
      '8 GB RAM بدون GPU مخصصة',
      'CPU بمعمارية x64 يدعم AVX2 (Intel Haswell أو أحدث، AMD Excavator أو أحدث) أو CPU بمعمارية ARM64',
      'Mac بمعالج Intel (x86، macOS 14 أو أحدث)',
      'Mac بمعالج Apple Silicon (M1 أو أحدث)',
    ],
    audience:
      'أصحاب أجهزة قديمة أو اقتصادية بذاكرة 8 GB RAM وبدون بطاقة رسوميات مخصصة، ممن يختارون أول تطبيق للذكاء الاصطناعي المحلي.',
    readTime: '12 دقيقة للقراءة',
    educationalLevel: 'Beginner',
    primaryTerm: 'الذكاء الاصطناعي المحلي على جهاز ضعيف',
    targetKeywords: [
      'ذكاء اصطناعي محلي للأجهزة الضعيفة',
      'ذكاء اصطناعي محلي بدون gpu',
      'ذكاء اصطناعي محلي 8 gb ram',
      'نموذج لغوي محلي للأجهزة الضعيفة',
      'تشغيل ذكاء اصطناعي محلي على cpu',
    ],
    intro:
      'لأجهزة أخرى، راجع أفضل تطبيقات الذكاء الاصطناعي المحلي لنظام [Windows](/ar/power-local-llm/best-local-ai-apps-for-windows) و[Linux](/ar/power-local-llm/best-local-ai-apps-for-linux) و[Raspberry Pi](/ar/power-local-llm/best-local-ai-apps-for-raspberry-pi)، وكذلك [التطبيقات التي تستخدمها دون تكلفة](/ar/power-local-llm/best-free-open-source-local-ai-apps).',
    leadAnswerBlock:
      '**على جهاز بذاكرة 8 GB RAM وبدون GPU، ثبّت Jan إذا أردت تطبيقاً يعمل بالنقر، أو Ollama إذا فضّلت الطرفية، واختر نموذجاً بنحو 3B معامل أو أقل. لم يتلقَّ [GPT4All](https://github.com/nomic-ai/gpt4all) أي تحديث منذ 27 مايو 2025 وقد يكون متوقفاً عن الصيانة: تحقق قبل الاعتماد عليه.**',
    quickAnswerTop: {
      ar: {
        question: 'أي ذكاء اصطناعي محلي يعمل على 8 GB RAM بدون GPU؟',
        answer:
          'يعمل Jan وOllama كلاهما على CPU وحده. Jan تطبيق يعمل بالنقر ويذكر 8 GB RAM حداً أدنى على Windows، أما Ollama فيُستخدم من الطرفية ولا يذكر حداً أدنى ثابتاً. اختر نموذجاً بنحو 3B معامل أو أقل، مثل Llama 3.2 3B بحجم 2.0 GB.',
        bullets: [
          'Jan: تطبيق سطح مكتب، حد أدنى 8 GB RAM على Windows، ويحتاج CPU بمعمارية x64 يدعم AVX2 أو CPU بمعمارية ARM64',
          'Ollama: الطرفية وتطبيق سطح مكتب، بلا حد أدنى ثابت للذاكرة، ترخيص MIT',
          'llama.cpp وllamafile: خياران بسطر الأوامر يعملان على CPU',
          'GPT4All: بلا تحديث منذ 27 مايو 2025، وقد يكون متوقفاً عن الصيانة',
          'ملفات النماذج: Llama 3.2 1B بحجم 1.3 GB، وLlama 3.2 3B بحجم 2.0 GB، وPhi-4 Mini بحجم 2.5 GB',
        ],
        updatedDate: '2026-12-26',
      },
    },
    toc: [
      {
        label: 'النقاط الرئيسية',
        anchor: '#key-takeaways',
      },
      {
        label: 'ما الذي يعمل على جهاز بذاكرة 8 GB RAM',
        anchor: '#8gb-ram',
      },
      {
        label: 'كيف تشغّل الذكاء الاصطناعي المحلي بدون GPU',
        anchor: '#no-gpu',
      },
      {
        label: 'مقارنة تطبيقات 8 GB RAM بدون GPU',
        anchor: '#comparison-table',
      },
      {
        label: 'كيف تختار التطبيق المناسب لجهازك',
        anchor: '#which-one',
      },
      {
        label: 'النماذج التي تتسع في 8 GB RAM وأحجام ملفاتها',
        anchor: '#best-models',
      },
      {
        label: 'إعدادات تفيد الأجهزة الضعيفة',
        anchor: '#settings',
      },
      {
        label: 'الرسوميات المدمجة: تحقق قبل الاعتماد عليها',
        anchor: '#igpu',
      },
      {
        label: 'أخطاء شائعة على أجهزة 8 GB RAM بدون GPU',
        anchor: '#mistakes',
      },
      {
        label: 'الأسئلة الشائعة',
        anchor: '#faq',
      },
      {
        label: 'قراءة ذات صلة',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**8 GB RAM:** يذكر [Jan](https://docs.jan.ai/desktop/install/windows) ذاكرة 8 GB RAM حداً أدنى على Windows، ويذكر [GPT4All](https://github.com/nomic-ai/gpt4all/blob/main/gpt4all-chat/system_requirements.md) ذاكرة 8 GB لنماذج 3B. أما [Ollama](https://ollama.com) وllama.cpp فلا يذكران حداً أدنى ثابتاً، فيحدد ملف النموذج الذي تختاره السقف.',
          '**بدون GPU:** يمكن لكل من Ollama وJan وllama.cpp وGPT4All وllamafile العمل على CPU. ويحتاج Jan على Windows إلى CPU بمعمارية ARM64 أو CPU بمعمارية x64 يدعم AVX2.',
          '**ابدأ بـJan أو Ollama.** Jan تطبيق يعمل بالنقر. وOllama للطرفية، ويعمل على Windows وmacOS وLinux؛ أما [مثبّت Windows](https://github.com/ollama/ollama/blob/main/docs/windows.mdx) فلا يحتاج إلى صلاحيات المسؤول ويُثبَّت افتراضياً في المجلد الشخصي.',
          '**اختر نموذجاً بنحو 3B معامل أو أقل.** في مكتبة Ollama حجم Llama 3.2 3B هو 2.0 GB، وGranite 4.1 3B هو 2.1 GB؛ أما Phi-4 Mini (3.8B، بحجم 2.5 GB) فأكبر قليلاً من هذا الحجم.',
          '**لم يتلقَّ GPT4All أي تحديث منذ 27 مايو 2025** (آخر إصدار [v3.10.0](https://github.com/nomic-ai/gpt4all/releases/tag/v3.10.0) في 25 فبراير 2025)، وقد يكون متوقفاً عن الصيانة، فاعتبره خياراً احتياطياً فقط.',
          '**لا توجد أرقام سرعة في هذه الصفحة.** لم تختبر PromptQuorum هذه التطبيقات على عتاد 8 GB؛ قِس جهازك بالأمر `ollama run <model> --verbose` أو `llama-bench` من llama.cpp.',
          '**تجنب النماذج التي تملأ ملفاتها الذاكرة تقريباً.** حجم Gemma 4 E4B في مكتبة Ollama يبدأ من 6.6 GB، ولا يترك سوى هامش ضئيل على جهاز 8 GB.',
        ],
      },
      ram8gb: {
        id: '8gb-ram',
        title: 'ما الذي يعمل على جهاز بذاكرة 8 GB RAM',
        content:
          '**مع 8 GB RAM، شغّل نموذجاً بنحو 3 مليارات معامل أو أقل، وأبقِ حجم الملف أقل بكثير من 8 GB، لأن نظام التشغيل وبرامجك الأخرى تستهلك الذاكرة أيضاً.** تذكر مكتبة Ollama حجم ملف كل نموذج، فيمكنك التحقق من ملاءمته قبل التنزيل.',
        items: [
          '**ما يقوله المطورون:** يذكر [Jan](https://docs.jan.ai/desktop/install/windows) ذاكرة 8 GB RAM حداً أدنى على Windows (والموصى به 16 GB). وعلى Mac، وفق [وثائق Jan](https://docs.jan.ai/desktop/install/mac)، تشغّل ذاكرة 8 GB نماذج حتى 3B عادةً دون مشكلة. ويذكر [GPT4All](https://github.com/nomic-ai/gpt4all/blob/main/gpt4all-chat/system_requirements.md) ذاكرة 16 GB، و8 GB لنماذج 3B. ويقول [GreenCube](https://greencube.app) إنه يعمل على Windows أو Linux بذاكرة 8 GB أو أكثر. أما Ollama وllama.cpp فلا يذكران حداً أدنى ثابتاً للذاكرة.',
          '**ابدأ بنحو 3B معامل أو أقل.** في مكتبة Ollama حجم Llama 3.2 3B هو 2.0 GB، وGranite 4.1 3B هو 2.1 GB؛ أما Phi-4 Mini (3.8B، بحجم 2.5 GB) فأكبر قليلاً من هذا الحجم. ويضم الجدول أدناه نماذج أخرى.',
          '**حجم الملف جزء واحد فقط من الذاكرة.** وفق [وثائق Ollama](https://github.com/ollama/ollama/blob/main/docs/context-length.mdx)، يزيد طول السياق الأكبر الذاكرة التي يحتاجها النموذج؛ وعلى الأجهزة ذات VRAM أقل من 24 GiB، أي كل جهاز في هذا الدليل، يكون السياق الافتراضي 4k رمز.',
          '**تحقق من الملاءمة قبل التنزيل.** يصنّف [مركز نماذج Jan](https://docs.jan.ai/desktop/manage-models) كل نموذج بحسب عتادك إلى «Fits» أو «May be slow» أو «Won\'t fit».',
          '**تحقق بعد التحميل.** في Ollama يعرض الأمر `ollama ps` النموذج المحمّل والمعالج المستخدم وطول السياق.',
          '**النماذج الأكبر تجربة بحتة.** بحسب حجم الملف، Granite 4.1 8B بحجم 5.3 GB، وMinistral 3 8B بحجم 6.0 GB، وGemma 4 E4B بحجم يبدأ من 6.6 GB (مكتبة Ollama). وهذا يستهلك معظم جهاز 8 GB قبل احتساب نظام التشغيل والسياق.',
        ],
        callouts: [
          {
            type: 'note',
            text:
              'لم تختبر PromptQuorum هذه التطبيقات على عتاد 8 GB، لذلك لا تذكر هذه الصفحة أرقام tokens في الثانية. يوضح قسم الإعدادات كيف تقيس جهازك بنفسك.',
          },
        ],
      },
      noGpu: {
        id: 'no-gpu',
        title: 'كيف تشغّل الذكاء الاصطناعي المحلي بدون GPU',
        content:
          '**كل تطبيق في هذا الدليل يمكنه العمل على CPU وحده، ولا حاجة إلى بطاقة رسوميات.** المطلوب هو اختيار نموذج صغير والتأكد من أن التطبيق يستخدم CPU كما تتوقع.',
        items: [
          '**Ollama:** يعرض `ollama ps` المعالج المستخدم، ووفق [الأسئلة الشائعة لـOllama](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) تعني 100% CPU أن النموذج حُمّل بالكامل في ذاكرة النظام. وعلى أجهزة Mac بمعالج Intel يعمل على CPU فقط، كما في [وثائق macOS](https://github.com/ollama/ollama/blob/main/docs/macos.mdx).',
          '**Jan:** وفق [الوثائق](https://docs.jan.ai/desktop/manage-models) يشغّل محرك llama.cpp نماذج GGUF محلياً على CPU أو GPU. وعلى Windows يحتاج Jan إلى CPU بمعمارية ARM64 أو CPU بمعمارية x64 يدعم AVX2، أي Intel Haswell (2013) أو أحدث أو AMD Excavator (2015) أو أحدث، بحسب [متطلبات Jan لنظام Windows](https://docs.jan.ai/desktop/install/windows).',
          '**llama.cpp:** نزّل ملفاً تنفيذياً جاهزاً من [صفحة الإصدارات](https://github.com/ggml-org/llama.cpp/releases)، أو ابنِه لـCPU بالأمرين `cmake -B build` و`cmake --build build --config Release` كما في [دليل البناء](https://github.com/ggml-org/llama.cpp/blob/master/docs/build.md).',
          '**llamafile:** يجمع [llamafile من Mozilla](https://github.com/mozilla-ai/llamafile) النموذج وبيئة تشغيله في ملف واحد يعمل دون تثبيت على معظم أنظمة التشغيل ومعماريات CPU. وعلى Windows لا تعمل إلا الملفات التنفيذية الأصغر من 4 GB.',
          '**GPT4All:** تذكر [متطلبات النظام](https://github.com/nomic-ai/gpt4all/blob/main/gpt4all-chat/system_requirements.md) المعالجات Intel Core i3-2100 وPentium 7505 وCeleron 6305 وAMD FX-4100 حداً أدنى.',
          '**تحقق من AVX2.** وفق [ويكيبيديا](https://en.wikipedia.org/wiki/Advanced_Vector_Extensions) تتضمن شرائح Intel بدءاً من Haswell (2013) دعم AVX2، باستثناء طرازات Celeron وPentium التي لم تدعمه إلا من Tiger Lake (2020). ابحث عن طراز CPU لديك بدقة في مواصفات الشركة المصنّعة.',
        ],
        callouts: [
          {
            type: 'tip',
            text:
              'إذا كانت الاستجابة بطيئة جداً، انتقل إلى نموذج أصغر قبل تغيير أي شيء آخر. حجم Llama 3.2 1B في مكتبة Ollama هو 1.3 GB.',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'مقارنة تطبيقات 8 GB RAM بدون GPU',
        content:
          '**خمسة تطبيقات تعمل على CPU: Ollama وJan وllama.cpp وGPT4All وllamafile.** يستند الجدول إلى إرشادات العتاد من كل مطور وإلى سجل كل تطبيق في الدليل، وليس إلى اختبارات سرعة. أحدث إصدارات GitHub (تم التحقق في 26 ديسمبر 2026): Ollama [v0.40.26](https://github.com/ollama/ollama/releases/tag/v0.40.26) (24 ديسمبر 2026)، وJan [v0.8.8](https://github.com/janhq/jan/releases) (28 أكتوبر 2026)، وllama.cpp [v1.2.0](https://github.com/ggml-org/llama.cpp/releases) (16 ديسمبر 2026)، وGPT4All [v3.10.0](https://github.com/nomic-ai/gpt4all/releases/tag/v3.10.0) (25 فبراير 2025؛ وآخر دفع للشيفرة 27 مايو 2025).',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text:
              'على 8 GB RAM وبدون GPU، يُعدّ Jan (بالنقر) وOllama (بالطرفية) أفضل تطبيقين للبدء، مع نموذج بنحو 3B معامل أو أقل.',
          },
          {
            type: 'plain-terms',
            text:
              'ثبّت Jan أو Ollama، ونزّل نموذجاً صغيراً مثل Llama 3.2 3B (بحجم 2.0 GB في مكتبة Ollama)، ثم اطرح سؤالاً. في Ollama الأمر هو `ollama run llama3.2:3b`. ويصنّف Jan كل نموذج بحسب عتادك إلى «Fits» أو «May be slow» أو «Won\'t fit».',
          },
        ],
        callouts: [
          {
            type: 'note',
            text:
              'أجهزة Mac: يحتاج Jan إلى Apple Silicon (M1 أو أحدث) مع macOS 13.6 أو أحدث، ولم يعد يدعم أجهزة Mac بمعالج Intel. ويحتاج Ollama على macOS إلى macOS 14 (Sonoma) أو أحدث، ويعمل على شرائح Apple من سلسلة M (مع دعم GPU) أو على أجهزة x86 (CPU فقط).',
          },
        ],
        columns: ['التطبيق', 'طريقة الاستخدام', 'العتاد (وثائق المطور)', 'الترخيص', 'التقييم'],
        rows: [
          {
            'التطبيق': '[Ollama](https://ollama.com)',
            'طريقة الاستخدام': 'الطرفية وتطبيق سطح مكتب',
            'العتاد (وثائق المطور)': 'Windows 10 22H2 أو أحدث، macOS 14 أو أحدث',
            'الترخيص': 'MIT',
            'التقييم': 'الخيار الأول لمن يرتاح للطرفية',
          },
          {
            'التطبيق': '[Jan](https://jan.ai)',
            'طريقة الاستخدام': 'تطبيق سطح مكتب',
            'العتاد (وثائق المطور)': '8 GB RAM كحد أدنى، CPU بـx64 يدعم AVX2 أو ARM64',
            'الترخيص': 'Apache 2.0 (نسخة مشتقة)',
            'التقييم': 'الخيار الأول بدون طرفية',
          },
          {
            'التطبيق': '[llama.cpp](https://github.com/ggml-org/llama.cpp)',
            'طريقة الاستخدام': 'سطر الأوامر',
            'العتاد (وثائق المطور)': 'بناء لـCPU، والذاكرة بحسب النموذج',
            'الترخيص': 'MIT',
            'التقييم': 'مرونة عالية لكن عمل يدوي أكثر',
          },
          {
            'التطبيق': '[GPT4All](https://nomic.ai/gpt4all)',
            'طريقة الاستخدام': 'تطبيق سطح مكتب',
            'العتاد (وثائق المطور)': '8 GB RAM لنماذج 3B',
            'الترخيص': 'MIT',
            'التقييم': 'احتياطي: بلا تحديث منذ 27 مايو 2025',
          },
          {
            'التطبيق': '[llamafile](https://github.com/mozilla-ai/llamafile)',
            'طريقة الاستخدام': 'ملف واحد؛ دردشة في الطرفية أو واجهة المتصفح',
            'العتاد (وثائق المطور)': 'يعمل دون تثبيت',
            'الترخيص': 'Apache 2.0',
            'التقييم': 'سهل النقل، يبدأ من سطر الأوامر',
          },
        ],
      },
      whichOne: {
        id: 'which-one',
        title: 'كيف تختار التطبيق المناسب لجهازك',
        content: '**اختر بحسب استخدامك للطرفية ونظام تشغيلك.** والقاعدة العملية كالتالي.',
        columns: ['الحالة', 'الاختيار'],
        rows: [
          {
            'الحالة': 'لابتوب Windows بدون طرفية',
            'الاختيار': 'Jan',
          },
          {
            'الحالة': 'ترتاح للطرفية',
            'الاختيار': 'Ollama',
          },
          {
            'الحالة': 'Mac بمعالج Apple Silicon (M1 أو أحدث)',
            'الاختيار': 'Jan أو Ollama',
          },
          {
            'الحالة': 'Mac بمعالج Intel مع macOS 14 أو أحدث',
            'الاختيار': 'Ollama (CPU فقط)',
          },
          {
            'الحالة': 'Linux مع رغبة في تحكم دقيق بالإعدادات',
            'الاختيار': 'llama.cpp',
          },
          {
            'الحالة': 'لابتوب عمل بنظام Windows بلا صلاحيات المسؤول',
            'الاختيار': 'Ollama (مثبّت Windows: بلا صلاحيات المسؤول)',
          },
          {
            'الحالة': 'جهاز لا يمكن تثبيت شيء عليه',
            'الاختيار': 'llamafile (ملف واحد بلا تثبيت)',
          },
          {
            'الحالة': 'جهاز Windows أو Linux، بلا اختيار نماذج',
            'الاختيار': 'GreenCube (مجاني، لم تختبره PromptQuorum)',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text:
              'إن ترددت، فابدأ بـOllama إذا كنت ترتاح للطرفية، وإلا فابدأ بـJan. كلاهما يعمل على CPU وحده. على حاسوب تديره جهة عملك، راجع سياسة تقنية المعلومات قبل التثبيت أو التشغيل.',
          },
        ],
      },
      bestModels: {
        id: 'best-models',
        title: 'النماذج التي تتسع في 8 GB RAM وأحجام ملفاتها',
        content:
          '**الأحجام أدناه هي أحجام التنزيل المدرجة في مكتبة Ollama. اترك هامشاً لطول السياق وللبرامج الأخرى.** كلما صغر التكميم صغر الملف. حجم Phi-4 Mini هو 2.5 GB بتكميم Q4_K_M، و4.1 GB بتكميم Q8_0، و7.7 GB بتكميم FP16.',
        columns: ['النموذج', 'وسم Ollama', 'حجم الملف', 'طول السياق'],
        rows: [
          {
            'النموذج': 'Llama 3.2 1B',
            'وسم Ollama': 'llama3.2:1b',
            'حجم الملف': '1.3 GB',
            'طول السياق': '128K',
          },
          {
            'النموذج': 'Llama 3.2 3B',
            'وسم Ollama': 'llama3.2:3b',
            'حجم الملف': '2.0 GB',
            'طول السياق': '128K',
          },
          {
            'النموذج': 'Phi-4 Mini 3.8B',
            'وسم Ollama': 'phi4-mini',
            'حجم الملف': '2.5 GB',
            'طول السياق': '128K',
          },
          {
            'النموذج': 'SmolLM2 1.7B (Q8_0)',
            'وسم Ollama': 'smollm2:1.7b',
            'حجم الملف': '1.8 GB',
            'طول السياق': '8K',
          },
          {
            'النموذج': 'Qwen3.5 0.8B',
            'وسم Ollama': 'qwen3.5:0.8b',
            'حجم الملف': 'من 1.2 GB',
            'طول السياق': '256K',
          },
          {
            'النموذج': 'Qwen3.5 2B',
            'وسم Ollama': 'qwen3.5:2b',
            'حجم الملف': 'من 2.7 GB',
            'طول السياق': '256K',
          },
          {
            'النموذج': 'Qwen3.5 4B',
            'وسم Ollama': 'qwen3.5:4b',
            'حجم الملف': 'من 3.3 GB',
            'طول السياق': '256K',
          },
          {
            'النموذج': 'Granite 4.1 3B',
            'وسم Ollama': 'granite4.1:3b',
            'حجم الملف': '2.1 GB',
            'طول السياق': '128K',
          },
          {
            'النموذج': 'Ministral 3 3B',
            'وسم Ollama': 'ministral-3:3b',
            'حجم الملف': '3.0 GB',
            'طول السياق': '256K',
          },
          {
            'النموذج': 'Gemma 4 E2B',
            'وسم Ollama': 'gemma4:e2b',
            'حجم الملف': 'من 4.6 GB',
            'طول السياق': '128K',
          },
        ],
        items: [
          '**Ollama:** شغّل `ollama pull llama3.2:3b` ثم `ollama run llama3.2:3b`. ويعرض الخيار `--verbose` أزمنة التنفيذ.',
          '**Jan:** افتح المركز وانظر إلى علامة «Fits»، أو الصق معرّف نموذج من Hugging Face أو رابطه. ويدعم أيضاً استيراد ملفات GGUF.',
          '**llama.cpp:** حدد ملف GGUF بالخيار `-m`، أو اجلبه من Hugging Face بالخيار `-hf <user>/<model>`. والتكميم الافتراضي هو Q4_K_M.',
          '**SmolLM2 1.7B:** الوسم الافتراضي `smollm2:1.7b` هو نسخة Q8_0 بحجم 1.8 GB، أما نسخة Q4_K_M بالوسم `smollm2:1.7b-instruct-q4_K_M` فحجمها 1.1 GB.',
          '**الترخيص:** تذكر بطاقات نماذج Hugging Face لـ[Qwen3.5-4B](https://huggingface.co/Qwen/Qwen3.5-4B) و[Granite 4.1 3B](https://huggingface.co/ibm-granite/granite-4.1-3b) و[Ministral 3 3B](https://huggingface.co/mistralai/Ministral-3-3B-Instruct-2512) الترخيص Apache 2.0.',
        ],
        callouts: [
          {
            type: 'warning',
            text:
              'لم تختبر PromptQuorum هذه النماذج على عتاد 8 GB يعمل بـCPU فقط، ولم تقس سرعتها. الأحجام مأخوذة من مكتبة Ollama بتاريخ 26 ديسمبر 2026.',
          },
        ],
      },
      settings: {
        id: 'settings',
        title: 'إعدادات تفيد الأجهزة الضعيفة',
        content:
          '**على 8 GB RAM وبدون GPU، ابدأ بطول السياق وعدد الخيوط.** وقِس جهازك بعد كل تغيير.',
        items: [
          '**طول السياق.** على الأجهزة ذات VRAM أقل من 24 GiB يكون الافتراضي في Ollama هو 4k رمز. في تطبيق Ollama يمكنك تقليله بمنزلق الإعدادات. وبدون التطبيق شغّل الخادم بالأمر `OLLAMA_CONTEXT_LENGTH=1024 ollama serve` (صيغة shell؛ وعلى Windows اضبط متغير البيئة لحسابك كما تشرح [الأسئلة الشائعة لـOllama](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) بعد إغلاق Ollama). وفي llama.cpp استخدم `-c 1024`؛ والقيمة الافتراضية 0 تأخذ الطول من النموذج.',
          '**عدد الخيوط.** يحدد llama.cpp عدد خيوط CPU بالخيار `-t`، وقيمته الافتراضية -1. جرّب قيمة تساوي عدد الأنوية الفعلية وقارن النتائج.',
          '**نوع ذاكرة KV المؤقتة.** ذاكرة KV المؤقتة في llama.cpp افتراضياً من النوع f16. ويمكن تغييرها إلى q8_0 بالخيارين `-ctk q8_0 -ctv q8_0`.',
          '**قِس ولا تخمّن.** يعرض `ollama run <model> --verbose` أزمنة التنفيذ بعد كل رد، ويعرض [llama-bench](https://github.com/ggml-org/llama.cpp/tree/master/tools/llama-bench) من llama.cpp عدد tokens في الثانية بعدد الخيوط الذي تحدده.',
          '**تحقق من أن العمل على CPU.** يبيّن `ollama ps` كيف يتوزع النموذج المحمّل بين CPU وGPU.',
          '**أغلق البرامج الأخرى قبل تحميل النموذج.** فالمتصفحات وتطبيقات المحادثة تستهلك ذاكرة كان يمكن أن يستخدمها النموذج.',
        ],
        callouts: [
          {
            type: 'tip',
            text:
              'غيّر إعداداً واحداً في كل مرة، وأعد التشغيل بالموجّه نفسه، لتعرف أي تغيير أفاد.',
          },
        ],
      },
      igpu: {
        id: 'igpu',
        title: 'الرسوميات المدمجة: تحقق قبل الاعتماد عليها',
        content:
          '**اعتبر الرسوميات المدمجة أمراً اختيارياً: تحقق من أن التطبيق يستخدمها فعلاً، وإلا فاعتمد على CPU.** لم تختبر PromptQuorum تفريغ العمل إلى الرسوميات المدمجة.',
        items: [
          '**Apple Silicon:** وفق [وثائق macOS](https://github.com/ollama/ollama/blob/main/docs/macos.mdx) يدعم Ollama كلاً من CPU وGPU في شرائح Apple من سلسلة M. ويحتاج Jan على Mac إلى Apple Silicon (M1 أو أحدث).',
          '**Mac بمعالج Intel:** يدعم Ollama أجهزة x86 على CPU فقط، مع macOS 14 أو أحدث.',
          '**Windows وLinux:** تتناول [صفحة GPU في Ollama](https://github.com/ollama/ollama/blob/main/docs/gpu.mdx) بطاقات NVIDIA، وبطاقات AMD عبر ROCm، وغيرها من وحدات GPU عبر Vulkan. ابحث عن شريحتك هناك قبل أن تتوقع استخدام GPU.',
          '**Jan:** تذكر [متطلبات Windows](https://docs.jan.ai/desktop/install/windows) بنداً لـGPU بسعة VRAM لا تقل عن 6 GB لبطاقات NVIDIA وAMD وIntel Arc، وCPU بمعمارية x64 يدعم AVX2 أو CPU بمعمارية ARM64 في جانب CPU.',
          '**طريقة التحقق:** حمّل نموذجاً، واقرأ عمود المعالج في `ollama ps`، وقارن الأزمنة التي قستها لكل إعداد.',
        ],
        callouts: [
          {
            type: 'tip',
            text:
              'تستخدم وحدة GPU المدمجة جزءاً من ذاكرة النظام، لذلك لا تزيد سعة الذاكرة على جهاز 8 GB.',
          },
        ],
      },
      mistakes: {
        id: 'mistakes',
        title: 'أخطاء شائعة على أجهزة 8 GB RAM بدون GPU',
        content: '**خمسة أخطاء تجنبها على جهاز 8 GB RAM بدون GPU، مع الحل.**',
        items: [
          '**تحميل نموذج يملأ ملفه الذاكرة تقريباً.** الملف جزء فقط من الذاكرة التي يحتاجها النموذج أثناء التشغيل. **الحل:** قارن حجم الملف بالذاكرة، وابحث عن علامة «Fits» في Jan، وافحص `ollama ps` بعد التحميل.',
          '**ترك طول السياق على الافتراضي.** على الأجهزة ذات VRAM أقل من 24 GiB يبدأ Ollama بـ4k رمز. **الحل:** قلّله من إعدادات تطبيق Ollama أو بـ`OLLAMA_CONTEXT_LENGTH` (أو `-c` في llama.cpp) إن لم تحتج إلى مدخلات طويلة.',
          '**تشغيل برامج كثيرة معاً.** تتنافس علامات تبويب المتصفح وتطبيقات المحادثة مع النموذج على الذاكرة. **الحل:** أغلقها قبل تحميل النموذج.',
          '**تنزيل Q8_0 أو FP16 افتراضياً.** حجم Phi-4 Mini هو 2.5 GB بتكميم Q4_K_M و4.1 GB بتكميم Q8_0. **الحل:** ابدأ بالنسخة الأصغر، ولا ترفع إلا إذا لم تكفِ لمهمتك.',
          '**تصديق أرقام سرعة من جهاز آخر.** يغيّر كل من CPU والذاكرة والنموذج النتيجة. **الحل:** قِس جهازك بـ`--verbose` أو `llama-bench`.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'أي ذكاء اصطناعي محلي يعمل على جهاز بذاكرة 8 GB RAM وبدون GPU؟',
            a:
              'نقطتا البداية هما Jan وOllama. يذكر Jan ذاكرة 8 GB RAM حداً أدنى على Windows ويعمل دون طرفية؛ ولا يذكر Ollama حداً أدنى ثابتاً للذاكرة ويُستخدم من الطرفية. اقرن أياً منهما بنموذج بنحو 3B معامل أو أقل، مثل Llama 3.2 3B بحجم 2.0 GB في مكتبة Ollama. أما llama.cpp وllamafile فخياران بسطر الأوامر، وGPT4All بلا تحديث منذ 27 مايو 2025.',
          },
          {
            q: 'هل يمكن تشغيل الذكاء الاصطناعي المحلي بدون GPU؟',
            a:
              'نعم. يمكن لكل من Ollama وJan وllama.cpp وGPT4All وllamafile العمل على CPU. استخدم نموذجاً صغيراً وتأكد بـ`ollama ps` من أنه حُمّل في ذاكرة النظام (100% CPU). ويحتاج Jan على Windows إلى CPU بمعمارية ARM64 أو CPU بمعمارية x64 يدعم AVX2. لم تختبر PromptQuorum سرعات CPU فقط، فقِس جهازك بـ`--verbose` أو `llama-bench`.',
          },
          {
            q: 'كم ذاكرة RAM يحتاجها الذكاء الاصطناعي المحلي؟',
            a:
              'يعتمد ذلك على النموذج. القيم التي يذكرها المطورون: 8 GB لـJan على Windows، و16 GB لـGPT4All (و8 GB لنماذج 3B)، و8 GB لـGreenCube. أما Ollama وllama.cpp فلا يذكران حداً أدنى ثابتاً. ويجب أن يتسع ملف النموذج، مثل Phi-4 Mini (2.5 GB)، في الذاكرة إلى جانب نظام التشغيل، ويزيد طول السياق الأكبر استهلاك الذاكرة.',
          },
          {
            q: 'هل يمكن تشغيل الذكاء الاصطناعي المحلي على 4 GB RAM؟',
            a:
              'لا يذكر أي من التطبيقات أعلاه ذاكرة 4 GB بيئةً مدعومة. الحد الأدنى الذي يذكره Jan وGPT4All وGreenCube هو 8 GB. ولا يذكر Ollama وllama.cpp حداً أدنى، وأصغر النماذج في الجدول هي Qwen3.5 0.8B (من 1.2 GB) وLlama 3.2 1B (1.3 GB). قارن حجم كل ملف بالذاكرة الحرة قبل أن تجرّب.',
          },
          {
            q: 'هل تشغّل معالجات Intel وAMD القديمة الذكاء الاصطناعي المحلي؟',
            a:
              'يعتمد ذلك على AVX2. يحتاج Jan على Windows إلى CPU بمعمارية ARM64 أو CPU بمعمارية x64 يدعم AVX2، أي Intel Haswell (2013) أو أحدث أو AMD Excavator (2015) أو أحدث. وتشير [ويكيبيديا](https://en.wikipedia.org/wiki/Advanced_Vector_Extensions) إلى أن طرازات Intel Celeron وPentium استثناء، إذ لم تدعم AVX2 إلا من Tiger Lake (2020). تحقق من طراز معالجك بدقة. ويذكر GPT4All المعالجات Intel Core i3-2100 وPentium 7505 وCeleron 6305 وAMD FX-4100 حداً أدنى.',
          },
          {
            q: 'هل تكفي الرسوميات المدمجة للذكاء الاصطناعي المحلي؟',
            a:
              'اعتبرها أمراً اختيارياً. يدعم Ollama وحدات GPU من Apple سلسلة M على macOS، ويذكر على Windows وLinux وحدات NVIDIA وAMD (ROCm) وVulkan. ويذكر Jan سعة VRAM لا تقل عن 6 GB لبطاقات NVIDIA وAMD وIntel Arc. ابحث عن شريحتك في [وثائق GPU لـOllama](https://github.com/ollama/ollama/blob/main/docs/gpu.mdx)، وتأكد بـ`ollama ps` من المعالج الذي يشغّل النموذج، واعتمد على CPU إن لم تُستخدم GPU.',
          },
          {
            q: 'هل يمكن استخدام Windows 10 للذكاء الاصطناعي المحلي في 2026؟',
            a:
              'نعم. يحتاج Ollama إلى Windows 10 22H2 أو أحدث (Home أو Pro)، ويحتاج Jan إلى Windows 10 أو أحدث. أنهت Microsoft دعم Windows 10 في 14 أكتوبر 2025، وينتهي برنامج [التحديثات الأمنية الموسعة](https://www.microsoft.com/en-us/windows/extended-security-updates) للأجهزة الشخصية المسجّلة في 12 أكتوبر 2027. خطط للترقية لاحقاً أو للانتقال إلى Linux.',
          },
          {
            q: 'هل يزال تثبيت GPT4All مناسباً في 2026؟',
            a:
              'يمكنك تثبيته، لكن آخر إصدار له هو [v3.10.0](https://github.com/nomic-ai/gpt4all/releases/tag/v3.10.0) في 25 فبراير 2025، وآخر دفع للشيفرة كان في 27 مايو 2025. من دون إصدارات جديدة لا تصل المستخدمين إصلاحات منشورة. اعتبر GPT4All قد يكون متوقفاً عن الصيانة، واختر Jan أو Ollama للجهاز الذي ستواصل استخدامه.',
          },
          {
            q: 'هل يعمل الذكاء الاصطناعي المحلي على Mac بمعالج Intel وذاكرة 8 GB؟',
            a:
              'ربما. يدعم Ollama أجهزة Mac بمعالج Intel على CPU فقط. تذكر [متطلبات macOS](https://github.com/ollama/ollama/blob/main/docs/macos.mdx) شرائح Apple من سلسلة M أو x86 (CPU فقط) مع macOS Sonoma (14) أو أحدث، وبذلك يخرج عن النطاق أي Mac بمعالج Intel لا يستطيع تشغيل macOS 14. ولم يعد Jan يدعم أجهزة Mac بمعالج Intel. ويمكن أيضاً بناء llama.cpp على Mac. لم تختبر PromptQuorum السرعة على Mac بمعالج Intel.',
          },
          {
            q: 'أي إعداد في Ollama يغيّر طول السياق؟',
            a:
              'استخدم منزلق طول السياق في إعدادات تطبيق Ollama. وإن لم تستخدم التطبيق فاضبط `OLLAMA_CONTEXT_LENGTH` عند تشغيل الخادم، مثل `OLLAMA_CONTEXT_LENGTH=1024 ollama serve` (راجع [الأسئلة الشائعة لـOllama](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)). هذه الصيغة خاصة بالـshell؛ وعلى Windows تشرح الأسئلة الشائعة كيف تضبط متغيرات البيئة لحسابك في إعدادات Windows بعد إغلاق Ollama. وعلى الأجهزة ذات VRAM أقل من 24 GiB تكون القيمة الافتراضية 4k رمز.',
          },
          {
            q: 'ما النماذج الصغيرة التي تعمل على جهاز 8 GB بدون GPU؟',
            a:
              'بحسب أحجام الملفات في [مكتبة Ollama](https://ollama.com/library): Llama 3.2 1B (1.3 GB)، وLlama 3.2 3B (2.0 GB)، وGranite 4.1 3B (2.1 GB)، وPhi-4 Mini (3.8B، بحجم 2.5 GB)، وMinistral 3 3B (3.0 GB). أما Qwen3.5 4B (من 3.3 GB) فيتجاوز مرجع 3B، وGemma 4 E2B يبدأ من 4.6 GB وهامشه ضيق. جرّب نموذجاً واحداً وقِس الأداء على جهازك.',
          },
          {
            q:
              'هل يمكن استخدام الذكاء الاصطناعي المحلي على Chromebook أو Raspberry Pi؟',
            a:
              'يمكن من حيث المبدأ لأجهزة Chromebook التي تدعم [بيئة تطوير Linux](https://support.google.com/chromebook/answer/9145439) من Google تشغيل أدوات Linux، لكن PromptQuorum لم تختبر الذكاء الاصطناعي المحلي على Chromebook. وبخصوص Raspberry Pi، راجع [تطبيقات الذكاء الاصطناعي المحلي لجهاز Raspberry Pi](/ar/power-local-llm/best-local-ai-apps-for-raspberry-pi).',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءة ذات صلة',
        items: [
          '[أفضل تطبيقات الذكاء الاصطناعي المحلي لنظام Windows](/ar/power-local-llm/best-local-ai-apps-for-windows) — تطبيقات تُختار بحسب الاستخدام على أجهزة Windows.',
          '[أفضل تطبيقات الذكاء الاصطناعي المحلي لنظام Linux](/ar/power-local-llm/best-local-ai-apps-for-linux) — كيفية تثبيت كل تطبيق على سطح مكتب Linux.',
          '[أفضل تطبيقات الذكاء الاصطناعي المحلي لجهاز Raspberry Pi](/ar/power-local-llm/best-local-ai-apps-for-raspberry-pi) — إذا كان الجهاز الضعيف حاسوباً أحادي اللوحة.',
          '[تطبيقات الذكاء الاصطناعي المحلي دون تكلفة](/ar/power-local-llm/best-free-open-source-local-ai-apps) — تطبيقات تستخدمها دون دفع.',
          '[نماذج LLM محلية تعمل على CPU فقط](/ar/local-llms/best-cpu-only-llm) — قائمة تركّز على النماذج للأجهزة بلا بطاقة رسوميات.',
          '[أبسط تطبيق ذكاء اصطناعي محلي لكل نظام تشغيل: توصيات Windows وMac وLinux](/ar/power-local-llm/easiest-local-ai-app-windows-mac-linux) — يختار هذا الدليل تطبيقاً واحداً لكل نظام تشغيل.',
          '[أفضل تطبيقات LLM المحلي لنظام Android](/ar/power-local-llm/best-local-llm-apps-android) — بديل طبيعي للمستخدمين ذوي الموارد المحدودة الذين لديهم هاتف Android حديث.',
          '[استبدل Zapier بعملاء الذكاء الاصطناعي المحلي](/ar/power-local-llm/replace-zapier-with-local-ai-agents) — أتمتة سير العمل باستخدام وكلاء الذكاء الاصطناعي المحلي.',
          '[LM Studio مقابل Jan مقابل GPT4All: أيها يفوز](/ar/power-local-llm/lm-studio-vs-jan-vs-gpt4all) — مقارنة مباشرة إذا أردت أيضاً النظر في LM Studio.',
          '[أفضل وحدات معالجة الرسومات الاقتصادية للنماذج اللغوية المحلية](/ar/local-llms/best-budget-gpus-local-llm) — عندما تكون مستعداً للخروج من منطقة CPU فقط.',
          '[دليل أجهزة النماذج اللغوية المحلية](/ar/local-llms/local-llm-hardware-guide) — دليل أجهزة مفصّل عن الذاكرة وCPU وGPU.',
          '[مركز Power Local LLM](/ar/power-local-llm) — المكتبة الكاملة من الأدلة.',
          '[أفضل أجهزة الكمبيوتر المحمولة لتشغيل النماذج اللغوية المحلية: دليل الشراء](/ar/power-local-llm/best-laptop-for-local-llm) -- البديل المحمول لإعداد سطح المكتب الكامل لتشغيل النماذج المحلية',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      url:
        'https://www.promptquorum.com/ar/power-local-llm/best-local-ai-app-low-end-pc',
      headline:
        'أفضل ذكاء اصطناعي محلي للأجهزة الضعيفة: ⁨8 GB RAM⁩ وبدون ⁨GPU⁩ ⁨(2026)⁩',
      description:
        'تطبيقات ونماذج الذكاء الاصطناعي المحلي التي تعمل على جهاز بذاكرة 8 GB RAM وبدون GPU: Ollama وJan وllama.cpp وGPT4All وllamafile، مع أحجام الملفات وطرق التثبيت وإعدادات CPU وفق وثائق المطورين.',
      datePublished: '2026-05-07',
      dateModified: '2026-12-26',
      author: {
        '@type': 'Person',
        name: 'Hans Kuepper',
        sameAs: 'https://www.linkedin.com/in/hanskuepper/',
      },
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
        logo: {
          '@type': 'ImageObject',
          url: 'https://www.promptquorum.com/logo.svg',
        },
      },
      proficiencyLevel: 'Beginner',
      about: [
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
        {
          '@type': 'Thing',
          name: 'GPT4All',
        },
        {
          '@type': 'Thing',
          name: 'Jan (تطبيق الذكاء الاصطناعي المحلي)',
        },
        {
          '@type': 'Thing',
          name: 'llama.cpp',
        },
        {
          '@type': 'Thing',
          name: 'Phi-4 Mini',
        },
        {
          '@type': 'Thing',
          name: 'LLM محلي على جهاز ضعيف',
        },
      ],
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['.article-intro', '.key-takeaways'],
      },
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'تطبيقات الذكاء الاصطناعي المحلي لأجهزة 8 GB RAM بدون GPU',
      numberOfItems: 5,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Ollama',
          description:
            'تطبيق للطرفية وسطح المكتب على Windows وmacOS وLinux. بلا حد أدنى ثابت للذاكرة. يعمل على CPU. ترخيص MIT.',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Jan',
          description:
            'تطبيق سطح مكتب مفتوح المصدر. حد أدنى 8 GB RAM على Windows. يحتاج CPU بمعمارية x64 يدعم AVX2 أو CPU بمعمارية ARM64. يصنّف كل نموذج إلى Fits أو May be slow أو Won\'t fit.',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'llama.cpp',
          description:
            'محرك بسطر الأوامر مع ملفات تنفيذية جاهزة وبناء لـCPU. تعتمد الذاكرة المطلوبة على ملف النموذج. ترخيص MIT.',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'GPT4All',
          description:
            'تطبيق سطح مكتب يذكر 8 GB RAM لنماذج 3B. آخر إصدار v3.10.0 (25 فبراير 2025)، وبلا تحديث منذ 27 مايو 2025، وقد يكون متوقفاً عن الصيانة.',
        },
        {
          '@type': 'ListItem',
          position: 5,
          name: 'llamafile',
          description:
            'بيئة تشغيل بملف واحد تعمل دون تثبيت على معظم معماريات CPU. على Windows لا تعمل إلا الملفات التنفيذية الأصغر من 4 GB.',
        },
      ],
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      'itemListElement': [
        { '@type': 'ListItem', 'position': 1, 'name': 'الرئيسية', 'item': 'https://www.promptquorum.com/ar' },
        { '@type': 'ListItem', 'position': 2, 'name': 'Power Local LLM', 'item': 'https://www.promptquorum.com/ar/power-local-llm' },
        { '@type': 'ListItem', 'position': 3, 'name': 'أفضل تطبيقات الذكاء الاصطناعي المحلي للأجهزة الضعيفة', 'item': 'https://www.promptquorum.com/ar/power-local-llm/best-local-ai-app-low-end-pc' },
      ],
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-26',
    last_full_refresh: '2026-12-26',
    next_refresh_due: '2027-06-26',
    theme: 'Easiest Desktop Apps',
    title: '저사양 PC용 로컬 AI: 8 GB RAM과 GPU 없이 쓰는 앱과 모델 (2026)',
    seoTitle: '저사양 PC 로컬 AI: 8 GB RAM, GPU 없음 (2026)',
    metaDescription:
      '저사양 PC에서 로컬 AI를 쓰는 방법입니다. 8 GB RAM에 맞는 앱과 모델, GPU 없이 실행하는 법, 파일 크기와 CPU 설정을 공식 문서 기준으로 정리했습니다.',
    twitterDescription:
      '8 GB RAM, GPU 없는 PC에서 로컬 AI를 돌리는 방법. 실행되는 앱, 들어가는 모델, 도움이 되는 설정을 제작사 공식 문서로 확인했습니다.',
    current_models_mentioned: [
      'Phi-4 Mini',
      'Llama 3.2 3B',
      'Llama 3.2 1B',
      'SmolLM 2 1.7B',
      'Qwen3.5 4B',
      'Granite 4.1 3B',
      'Ministral 3 3B',
      'Gemma 4 E2B',
    ],
    current_hardware_mentioned: [
      '8 GB RAM, 외장 GPU 없음',
      'AVX2 지원 x64 CPU(Intel Haswell 이후, AMD Excavator 이후) 또는 ARM64 CPU',
      'Intel Mac(x86, macOS 14 이상)',
      'Apple 실리콘 Mac(M1 이후)',
    ],
    audience: '8 GB RAM에 외장 그래픽카드가 없는 오래된 PC나 보급형 노트북으로 첫 로컬 AI 앱을 고르는 사람.',
    readTime: '13분 읽기',
    educationalLevel: 'Beginner',
    primaryTerm: '저사양 PC 로컬 AI',
    targetKeywords: ['저사양 pc 로컬 ai', '로컬 ai gpu 없이', '로컬 ai 8gb ram', '노트북 로컬 ai', '로컬 llm cpu'],
    intro:
      '다른 환경은 [Windows](/ko/power-local-llm/best-local-ai-apps-for-windows), [Linux](/ko/power-local-llm/best-local-ai-apps-for-linux), [Raspberry Pi](/ko/power-local-llm/best-local-ai-apps-for-raspberry-pi)용 로컬 AI 앱 목록과 [비용 없이 쓸 수 있는 앱](/ko/power-local-llm/best-free-open-source-local-ai-apps) 목록을 참고하세요.',
    leadAnswerBlock:
      '**8 GB RAM에 GPU가 없다면 클릭으로 쓰는 Jan이나 터미널용 Ollama를 설치하고, 약 3B(30억) 파라미터 이하의 모델을 고르세요. [GPT4All](https://github.com/nomic-ai/gpt4all)은 2025년 5월 27일 이후 업데이트가 없어 관리가 중단되었을 수 있으니 사용 전에 확인하세요.**',
    quickAnswerTop: {
      ko: {
        question: '8 GB RAM, GPU 없이 돌아가는 로컬 AI는?',
        answer:
          'Jan과 Ollama는 둘 다 CPU만으로 실행됩니다. Jan은 클릭으로 쓰는 앱이며 Windows 최소 사양으로 8 GB RAM을 제시하고, Ollama는 터미널에서 쓰며 고정된 최소 사양이 없습니다. 모델은 약 3B(30억) 파라미터 이하로 고르세요. 예를 들어 Llama 3.2 3B는 2.0 GB입니다.',
        bullets: [
          'Jan: 데스크톱 앱, Windows 최소 8 GB RAM, AVX2 지원 x64 CPU 또는 ARM64 CPU 필요',
          'Ollama: 터미널과 데스크톱 앱, 고정된 RAM 최소 사양 없음, MIT 라이선스',
          'llama.cpp와 llamafile: CPU에서 실행되는 명령줄 선택지',
          'GPT4All: 2025년 5월 27일 이후 업데이트 없음, 관리 중단 가능성',
          '모델 파일: Llama 3.2 1B는 1.3 GB, Llama 3.2 3B는 2.0 GB, Phi-4 Mini는 2.5 GB',
        ],
        updatedDate: '2026-12-26',
      },
    },
    toc: [
      {
        label: '핵심 요점',
        anchor: '#key-takeaways',
      },
      {
        label: '8 GB RAM PC에서 실행되는 것',
        anchor: '#8gb-ram',
      },
      {
        label: 'GPU 없이 로컬 AI를 실행하는 방법',
        anchor: '#no-gpu',
      },
      {
        label: '8 GB RAM, GPU 없이 쓰는 앱 비교',
        anchor: '#comparison-table',
      },
      {
        label: '내 PC에 맞는 앱 고르기',
        anchor: '#which-one',
      },
      {
        label: '8 GB RAM에 들어가는 모델과 파일 크기',
        anchor: '#best-models',
      },
      {
        label: '저사양 PC에 도움이 되는 설정',
        anchor: '#settings',
      },
      {
        label: '내장 그래픽: 먼저 확인하고 의지하기',
        anchor: '#igpu',
      },
      {
        label: '8 GB RAM, GPU 없는 PC의 흔한 실수',
        anchor: '#mistakes',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: '관련 읽기',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**8 GB RAM:** [Jan](https://docs.jan.ai/desktop/install/windows)은 Windows 최소 사양으로 8 GB RAM을 제시하고, [GPT4All](https://github.com/nomic-ai/gpt4all/blob/main/gpt4all-chat/system_requirements.md)은 3B 모델에 8 GB를 제시합니다. [Ollama](https://ollama.com)와 llama.cpp는 고정된 최소 사양을 밝히지 않으므로, 고른 모델 파일이 한계를 정합니다.',
          '**GPU 없음:** Ollama, Jan, llama.cpp, GPT4All, llamafile은 모두 CPU에서 실행할 수 있습니다. Jan은 Windows에서 AVX2를 지원하는 x64 CPU 또는 ARM64 CPU가 필요합니다.',
          '**Jan이나 Ollama로 시작하세요.** Jan은 클릭으로 쓰는 앱입니다. Ollama는 터미널용으로 Windows, macOS, Linux에서 실행됩니다. [Windows 설치 프로그램](https://github.com/ollama/ollama/blob/main/docs/windows.mdx)은 관리자 권한이 필요 없고 기본적으로 홈 폴더에 설치됩니다.',
          '**약 3B(30억) 파라미터 이하의 모델을 고르세요.** Ollama 라이브러리에서 Llama 3.2 3B는 2.0 GB, Granite 4.1 3B는 2.1 GB입니다. Phi-4 Mini(3.8B, 2.5 GB)는 이 크기보다 조금 큽니다.',
          '**GPT4All은 2025년 5월 27일 이후 업데이트가 없습니다**(최신 릴리스는 2025년 2월 25일의 [v3.10.0](https://github.com/nomic-ai/gpt4all/releases/tag/v3.10.0)). 관리가 중단되었을 수 있으므로 예비 선택지로만 보세요.',
          '**이 페이지에는 속도 수치가 없습니다.** PromptQuorum은 이 앱들을 8 GB 하드웨어에서 테스트하지 않았습니다. `ollama run <model> --verbose`나 llama.cpp의 `llama-bench`로 직접 측정하세요.',
          '**파일이 RAM을 거의 채우는 모델은 피하세요.** Gemma 4 E4B는 Ollama 라이브러리에서 6.6 GB부터이며, 8 GB PC에는 여유가 거의 남지 않습니다.',
        ],
      },
      ram8gb: {
        id: '8gb-ram',
        title: '8 GB RAM PC에서 실행되는 것',
        content:
          '**8 GB RAM에서는 약 30억 파라미터 이하의 모델을 쓰고, 파일은 8 GB보다 한참 작게 유지하세요. 운영체제와 다른 프로그램도 메모리를 쓰기 때문입니다.** Ollama 라이브러리에는 모델별 파일 크기가 나와 있어 다운로드 전에 맞는지 확인할 수 있습니다.',
        items: [
          '**제작사의 설명:** [Jan](https://docs.jan.ai/desktop/install/windows)은 Windows 최소 사양으로 8 GB RAM(권장 16 GB)을 제시합니다. Mac에서는 [Jan 문서](https://docs.jan.ai/desktop/install/mac)에 따르면 8 GB로 최대 3B 모델이 보통 원활하게 실행됩니다. [GPT4All](https://github.com/nomic-ai/gpt4all/blob/main/gpt4all-chat/system_requirements.md)은 16 GB, 3B 모델은 8 GB를 제시합니다. [GreenCube](https://greencube.app)는 8 GB 이상 RAM의 Windows 또는 Linux에서 실행된다고 밝힙니다. Ollama와 llama.cpp는 고정된 RAM 최소 사양을 밝히지 않습니다.',
          '**약 3B 파라미터 이하로 시작하세요.** Ollama 라이브러리에서 Llama 3.2 3B는 2.0 GB, Granite 4.1 3B는 2.1 GB입니다. Phi-4 Mini(3.8B, 2.5 GB)는 이 크기보다 조금 큽니다. 다른 모델은 아래 표에 있습니다.',
          '**파일 크기는 메모리의 일부일 뿐입니다.** [Ollama 문서](https://github.com/ollama/ollama/blob/main/docs/context-length.mdx)에 따르면 컨텍스트가 길어지면 모델에 필요한 메모리가 늘어납니다. VRAM이 24 GiB 미만인 기기, 즉 이 가이드의 모든 PC에서 기본 컨텍스트는 4k 토큰입니다.',
          '**다운로드 전에 맞는지 확인하세요.** [Jan의 모델 허브](https://docs.jan.ai/desktop/manage-models)는 각 모델을 내 하드웨어 기준으로 "Fits", "May be slow", "Won\'t fit"으로 표시합니다.',
          '**불러온 뒤에도 확인하세요.** Ollama에서는 `ollama ps`가 불러온 모델과 사용 중인 프로세서, 컨텍스트 길이를 보여 줍니다.',
          '**더 큰 모델은 시험 삼아 써 보는 수준입니다.** 파일 크기로 Granite 4.1 8B는 5.3 GB, Ministral 3 8B는 6.0 GB, Gemma 4 E4B는 6.6 GB부터입니다(Ollama 라이브러리). 운영체제와 컨텍스트를 더하기 전에 8 GB PC의 대부분을 차지합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text:
              'PromptQuorum은 이 앱들을 8 GB 하드웨어에서 테스트하지 않았으므로 이 페이지에는 초당 토큰 수치가 없습니다. 내 PC를 측정하는 방법은 설정 섹션에 있습니다.',
          },
        ],
      },
      noGpu: {
        id: 'no-gpu',
        title: 'GPU 없이 로컬 AI를 실행하는 방법',
        content:
          '**이 가이드의 모든 앱은 CPU만으로 실행할 수 있으며 그래픽카드는 필요하지 않습니다.** 작은 모델을 고르고, 앱이 예상대로 CPU를 쓰는지 확인하면 됩니다.',
        items: [
          '**Ollama:** `ollama ps`가 사용 중인 프로세서를 보여 주며, [Ollama FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)에 따르면 100% CPU는 모델이 전부 시스템 메모리에 올라갔다는 뜻입니다. Intel Mac에서는 [macOS 문서](https://github.com/ollama/ollama/blob/main/docs/macos.mdx)대로 CPU만으로 실행됩니다.',
          '**Jan:** [문서](https://docs.jan.ai/desktop/manage-models)에 따르면 llama.cpp 엔진이 GGUF 모델을 CPU 또는 GPU에서 로컬로 실행합니다. Windows에서는 ARM64 CPU 또는 AVX2를 지원하는 x64 CPU, 즉 Intel Haswell(2013년) 이후 또는 AMD Excavator(2015년) 이후가 필요합니다([Jan의 Windows 요구 사양](https://docs.jan.ai/desktop/install/windows)).',
          '**llama.cpp:** [릴리스 페이지](https://github.com/ggml-org/llama.cpp/releases)에서 빌드된 바이너리를 내려받거나, [빌드 가이드](https://github.com/ggml-org/llama.cpp/blob/master/docs/build.md)대로 `cmake -B build`와 `cmake --build build --config Release`로 CPU용으로 빌드합니다.',
          '**llamafile:** [Mozilla의 llamafile](https://github.com/mozilla-ai/llamafile)은 모델과 실행 환경을 파일 하나로 묶은 것으로, 대부분의 운영체제와 CPU 아키텍처에서 설치 없이 실행됩니다. Windows에서는 4 GB 미만의 실행 파일만 동작합니다.',
          '**GPT4All:** [시스템 요구 사양](https://github.com/nomic-ai/gpt4all/blob/main/gpt4all-chat/system_requirements.md)은 최소 CPU로 Intel Core i3-2100, Pentium 7505, Celeron 6305, AMD FX-4100을 제시합니다.',
          '**AVX2를 확인하세요.** [위키백과](https://en.wikipedia.org/wiki/Advanced_Vector_Extensions)에 따르면 Intel은 Haswell(2013년) 이후 칩에 AVX2를 탑재했지만 Celeron과 Pentium 모델은 Tiger Lake(2020년)부터입니다. 내 CPU의 정확한 모델명은 제조사 사양에서 확인하세요.',
        ],
        callouts: [
          {
            type: 'tip',
            text:
              '응답이 너무 느리면 다른 것을 바꾸기 전에 더 작은 모델로 바꿔 보세요. Llama 3.2 1B는 Ollama 라이브러리에서 1.3 GB입니다.',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: '8 GB RAM, GPU 없이 쓰는 앱 비교',
        content:
          '**CPU에서 실행되는 앱은 Ollama, Jan, llama.cpp, GPT4All, llamafile의 다섯 가지입니다.** 표는 속도 테스트가 아니라 각 제작사의 하드웨어 안내와 각 앱의 디렉터리 기록에 근거합니다. GitHub 최신 릴리스(2026년 12월 26일 확인): Ollama [v0.40.26](https://github.com/ollama/ollama/releases/tag/v0.40.26)(2026년 12월 24일), Jan [v0.8.8](https://github.com/janhq/jan/releases)(2026년 10월 28일), llama.cpp [v1.2.0](https://github.com/ggml-org/llama.cpp/releases)(2026년 12월 16일), GPT4All [v3.10.0](https://github.com/nomic-ai/gpt4all/releases/tag/v3.10.0)(2025년 2월 25일, 마지막 코드 푸시 2025년 5월 27일).',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text:
              '8 GB RAM에 GPU가 없다면 Jan(클릭으로 사용)과 Ollama(터미널)가 시작하기 좋은 두 앱이며, 약 3B 파라미터 이하의 모델과 함께 쓰세요.',
          },
          {
            type: 'plain-terms',
            text:
              'Jan이나 Ollama를 설치하고 Llama 3.2 3B(Ollama 라이브러리에서 2.0 GB) 같은 작은 모델을 내려받아 질문하면 됩니다. Ollama에서는 `ollama run llama3.2:3b`입니다. Jan은 각 모델을 내 하드웨어 기준으로 "Fits", "May be slow", "Won\'t fit"으로 표시합니다.',
          },
        ],
        callouts: [
          {
            type: 'note',
            text:
              'Mac: Jan은 macOS 13.6 이상의 Apple 실리콘(M1 이후)이 필요하며 Intel Mac은 더 이상 지원하지 않습니다. macOS의 Ollama는 macOS 14(Sonoma) 이상이 필요하며 Apple M 시리즈 칩(GPU 지원) 또는 x86 Mac(CPU만)에서 실행됩니다.',
          },
        ],
        columns: ['앱', '사용 방식', '하드웨어(제작사 문서)', '라이선스', '평가'],
        rows: [
          {
            '앱': '[Ollama](https://ollama.com)',
            '사용 방식': '터미널과 데스크톱 앱',
            '하드웨어(제작사 문서)': 'Windows 10 22H2 이상, macOS 14 이상',
            '라이선스': 'MIT',
            '평가': '터미널이 괜찮다면 1순위',
          },
          {
            '앱': '[Jan](https://jan.ai)',
            '사용 방식': '데스크톱 앱',
            '하드웨어(제작사 문서)': '최소 8 GB RAM, AVX2 x64 또는 ARM64 CPU',
            '라이선스': 'Apache 2.0(파생 버전)',
            '평가': '터미널이 싫다면 1순위',
          },
          {
            '앱': '[llama.cpp](https://github.com/ggml-org/llama.cpp)',
            '사용 방식': '명령줄',
            '하드웨어(제작사 문서)': 'CPU용 빌드, RAM은 모델에 따라',
            '라이선스': 'MIT',
            '평가': '자유도는 높지만 수작업이 많음',
          },
          {
            '앱': '[GPT4All](https://nomic.ai/gpt4all)',
            '사용 방식': '데스크톱 앱',
            '하드웨어(제작사 문서)': '3B 모델에 8 GB RAM',
            '라이선스': 'MIT',
            '평가': '예비용: 2025년 5월 27일 이후 업데이트 없음',
          },
          {
            '앱': '[llamafile](https://github.com/mozilla-ai/llamafile)',
            '사용 방식': '파일 하나, 터미널 채팅 또는 브라우저 UI',
            '하드웨어(제작사 문서)': '설치 없이 실행',
            '라이선스': 'Apache 2.0',
            '평가': '휴대하기 쉬움, 명령줄에서 실행',
          },
        ],
      },
      whichOne: {
        id: 'which-one',
        title: '내 PC에 맞는 앱 고르기',
        content: '**터미널을 쓸지 여부와 내 시스템에 따라 고르세요.** 기준은 다음과 같습니다.',
        columns: ['상황', '선택'],
        rows: [
          {
            '상황': 'Windows 노트북, 터미널은 쓰지 않음',
            '선택': 'Jan',
          },
          {
            '상황': '터미널이 괜찮음',
            '선택': 'Ollama',
          },
          {
            '상황': 'Apple 실리콘 Mac(M1 이후)',
            '선택': 'Jan 또는 Ollama',
          },
          {
            '상황': 'macOS 14 이상의 Intel Mac',
            '선택': 'Ollama(CPU만)',
          },
          {
            '상황': 'Linux에서 설정을 세밀하게 제어하고 싶음',
            '선택': 'llama.cpp',
          },
          {
            '상황': '관리자 권한이 없는 Windows 업무용 노트북',
            '선택': 'Ollama(Windows 설치 프로그램: 관리자 권한 불필요)',
          },
          {
            '상황': '아무것도 설치할 수 없는 PC',
            '선택': 'llamafile(파일 하나, 설치 불필요)',
          },
          {
            '상황': 'Windows 또는 Linux PC, 모델 선택 없이 쓰고 싶음',
            '선택': 'GreenCube(무료, PromptQuorum 미테스트)',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text:
              '고민된다면 터미널을 쓸 수 있으면 Ollama, 아니면 Jan으로 시작하세요. 둘 다 CPU만으로 실행됩니다. 회사에서 관리하는 PC라면 설치하거나 실행하기 전에 회사의 IT 정책을 확인하십시오.',
          },
        ],
      },
      bestModels: {
        id: 'best-models',
        title: '8 GB RAM에 들어가는 모델과 파일 크기',
        content:
          '**아래 크기는 Ollama 라이브러리에 표시된 다운로드 크기입니다. 컨텍스트 길이와 다른 프로그램을 위한 여유를 남기세요.** 양자화가 작을수록 파일도 작아집니다. Phi-4 Mini는 Q4_K_M에서 2.5 GB, Q8_0에서 4.1 GB, FP16에서 7.7 GB입니다.',
        columns: ['모델', 'Ollama 태그', '파일 크기', '컨텍스트 길이'],
        rows: [
          {
            '모델': 'Llama 3.2 1B',
            'Ollama 태그': 'llama3.2:1b',
            '파일 크기': '1.3 GB',
            '컨텍스트 길이': '128K',
          },
          {
            '모델': 'Llama 3.2 3B',
            'Ollama 태그': 'llama3.2:3b',
            '파일 크기': '2.0 GB',
            '컨텍스트 길이': '128K',
          },
          {
            '모델': 'Phi-4 Mini 3.8B',
            'Ollama 태그': 'phi4-mini',
            '파일 크기': '2.5 GB',
            '컨텍스트 길이': '128K',
          },
          {
            '모델': 'SmolLM2 1.7B (Q8_0)',
            'Ollama 태그': 'smollm2:1.7b',
            '파일 크기': '1.8 GB',
            '컨텍스트 길이': '8K',
          },
          {
            '모델': 'Qwen3.5 0.8B',
            'Ollama 태그': 'qwen3.5:0.8b',
            '파일 크기': '1.2 GB부터',
            '컨텍스트 길이': '256K',
          },
          {
            '모델': 'Qwen3.5 2B',
            'Ollama 태그': 'qwen3.5:2b',
            '파일 크기': '2.7 GB부터',
            '컨텍스트 길이': '256K',
          },
          {
            '모델': 'Qwen3.5 4B',
            'Ollama 태그': 'qwen3.5:4b',
            '파일 크기': '3.3 GB부터',
            '컨텍스트 길이': '256K',
          },
          {
            '모델': 'Granite 4.1 3B',
            'Ollama 태그': 'granite4.1:3b',
            '파일 크기': '2.1 GB',
            '컨텍스트 길이': '128K',
          },
          {
            '모델': 'Ministral 3 3B',
            'Ollama 태그': 'ministral-3:3b',
            '파일 크기': '3.0 GB',
            '컨텍스트 길이': '256K',
          },
          {
            '모델': 'Gemma 4 E2B',
            'Ollama 태그': 'gemma4:e2b',
            '파일 크기': '4.6 GB부터',
            '컨텍스트 길이': '128K',
          },
        ],
        items: [
          '**Ollama:** `ollama pull llama3.2:3b` 다음에 `ollama run llama3.2:3b`를 실행하세요. `--verbose`를 붙이면 소요 시간이 표시됩니다.',
          '**Jan:** 허브를 열어 "Fits" 표시를 확인하거나 Hugging Face 모델 ID나 링크를 붙여 넣으세요. GGUF 파일 가져오기도 지원합니다.',
          '**llama.cpp:** GGUF 파일은 `-m`으로 지정하거나 `-hf <user>/<model>`로 Hugging Face에서 가져옵니다. 기본 양자화는 Q4_K_M입니다.',
          '**SmolLM2 1.7B:** 기본 태그 `smollm2:1.7b`는 Q8_0 빌드로 1.8 GB이고, Q4_K_M 빌드인 `smollm2:1.7b-instruct-q4_K_M`은 1.1 GB입니다.',
          '**라이선스:** [Qwen3.5-4B](https://huggingface.co/Qwen/Qwen3.5-4B), [Granite 4.1 3B](https://huggingface.co/ibm-granite/granite-4.1-3b), [Ministral 3 3B](https://huggingface.co/mistralai/Ministral-3-3B-Instruct-2512)의 Hugging Face 모델 카드에는 Apache 2.0으로 표기되어 있습니다.',
        ],
        callouts: [
          {
            type: 'warning',
            text:
              'PromptQuorum은 이 모델들을 8 GB의 CPU 전용 하드웨어에서 테스트하지 않았고 속도도 측정하지 않았습니다. 크기는 2026년 12월 26일 기준 Ollama 라이브러리를 따랐습니다.',
          },
        ],
      },
      settings: {
        id: 'settings',
        title: '저사양 PC에 도움이 되는 설정',
        content:
          '**8 GB RAM에 GPU가 없다면 컨텍스트 길이와 스레드 수부터 살펴보세요.** 하나를 바꿀 때마다 내 PC에서 측정하세요.',
        items: [
          '**컨텍스트 길이.** VRAM이 24 GiB 미만인 PC에서 Ollama의 기본값은 4k 토큰입니다. Ollama 앱에서는 설정의 슬라이더로 줄일 수 있습니다. 앱 없이 쓴다면 `OLLAMA_CONTEXT_LENGTH=1024 ollama serve`로 서버를 시작하세요(셸 문법이며, Windows에서는 [Ollama FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx)의 설명대로 Ollama를 종료한 뒤 사용자 계정의 환경 변수를 지정합니다). llama.cpp에서는 `-c 1024`를 쓰며, 기본값 0은 모델에서 가져옵니다.',
          '**스레드 수.** llama.cpp는 CPU 스레드 수를 `-t`로 지정하며 기본값은 -1입니다. 물리 코어 수와 같은 값을 시도해 보고 결과를 비교하세요.',
          '**KV 캐시 유형.** llama.cpp의 KV 캐시는 기본적으로 f16입니다. `-ctk q8_0 -ctv q8_0`으로 q8_0 유형으로 바꿀 수 있습니다.',
          '**추측하지 말고 측정하세요.** `ollama run <model> --verbose`는 응답마다 소요 시간을 보여 주고, llama.cpp의 [llama-bench](https://github.com/ggml-org/llama.cpp/tree/master/tools/llama-bench)는 지정한 스레드 수에서의 초당 토큰 수를 보고합니다.',
          '**CPU에서 실행되는지 확인하세요.** `ollama ps`는 불러온 모델이 CPU와 GPU에 어떻게 나뉘어 있는지 보여 줍니다.',
          '**모델을 불러오기 전에 다른 프로그램을 닫으세요.** 브라우저와 채팅 앱은 모델이 쓸 수 있었을 메모리를 차지합니다.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '한 번에 한 가지 설정만 바꾸고 같은 프롬프트로 다시 실행하면 어떤 변경이 효과가 있었는지 알 수 있습니다.',
          },
        ],
      },
      igpu: {
        id: 'igpu',
        title: '내장 그래픽: 먼저 확인하고 의지하기',
        content:
          '**내장 그래픽은 선택 사항으로 보고, 앱이 실제로 쓰는지 확인한 다음, 쓰지 않으면 CPU 기준으로 생각하세요.** PromptQuorum은 내장 그래픽 오프로딩을 테스트하지 않았습니다.',
        items: [
          '**Apple 실리콘:** [macOS 문서](https://github.com/ollama/ollama/blob/main/docs/macos.mdx)에 따르면 Ollama는 Apple M 시리즈 칩의 CPU와 GPU를 지원합니다. Mac의 Jan은 Apple 실리콘(M1 이후)이 필요합니다.',
          '**Intel Mac:** Ollama는 x86 Mac에서 CPU만 지원합니다(macOS 14 이상).',
          '**Windows와 Linux:** [Ollama의 GPU 페이지](https://github.com/ollama/ollama/blob/main/docs/gpu.mdx)는 NVIDIA 카드, ROCm을 통한 AMD 카드, Vulkan을 통한 기타 GPU를 다룹니다. GPU 사용을 기대하기 전에 그곳에서 내 칩을 찾아보세요.',
          '**Jan:** [Windows 요구 사양](https://docs.jan.ai/desktop/install/windows)에는 NVIDIA, AMD, Intel Arc 카드용으로 VRAM 6 GB 이상이라는 GPU 항목과 CPU 쪽으로 AVX2 지원 x64 CPU 또는 ARM64 CPU가 나와 있습니다.',
          '**확인 방법:** 모델을 불러오고 `ollama ps`의 프로세서 열을 읽고, 설정별로 측정한 소요 시간을 비교하세요.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '내장 GPU는 시스템 RAM의 일부를 사용하므로 8 GB PC의 메모리 용량이 늘어나지 않습니다.',
          },
        ],
      },
      mistakes: {
        id: 'mistakes',
        title: '8 GB RAM, GPU 없는 PC의 흔한 실수',
        content: '**8 GB RAM에 GPU가 없는 PC에서 피해야 할 다섯 가지 실수와 대처법입니다.**',
        items: [
          '**파일이 RAM을 거의 채우는 모델을 불러오기.** 파일은 실행 중인 모델에 필요한 메모리의 일부일 뿐입니다. **대처:** 파일 크기를 RAM과 비교하고 Jan의 "Fits" 표시를 확인하며 불러온 뒤 `ollama ps`를 보세요.',
          '**컨텍스트 길이를 기본값으로 두기.** VRAM이 24 GiB 미만인 PC에서 Ollama는 4k 토큰으로 시작합니다. **대처:** 긴 입력이 필요 없다면 Ollama 앱 설정이나 `OLLAMA_CONTEXT_LENGTH`(llama.cpp에서는 `-c`)로 줄이세요.',
          '**많은 프로그램을 동시에 실행하기.** 브라우저 탭과 채팅 앱이 모델과 메모리를 두고 경쟁합니다. **대처:** 모델을 불러오기 전에 닫으세요.',
          '**기본으로 Q8_0이나 FP16 내려받기.** Phi-4 Mini는 Q4_K_M에서 2.5 GB, Q8_0에서 4.1 GB입니다. **대처:** 작은 빌드로 시작하고 작업에 부족할 때만 올리세요.',
          '**다른 PC의 속도 수치를 믿기.** CPU, 메모리, 모델이 모두 결과를 바꿉니다. **대처:** `--verbose`나 `llama-bench`로 내 PC를 측정하세요.',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '8 GB RAM, GPU 없는 PC에서 돌아가는 로컬 AI는 무엇인가요?',
            a:
              '시작하기 좋은 것은 Jan과 Ollama입니다. Jan은 Windows 최소 사양으로 8 GB RAM을 제시하며 터미널 없이 쓸 수 있고, Ollama는 고정된 RAM 최소 사양이 없고 터미널에서 씁니다. 둘 다 약 3B(30억) 파라미터 이하의 모델과 함께 쓰세요. 예를 들어 Ollama 라이브러리에서 2.0 GB인 Llama 3.2 3B가 있습니다. llama.cpp와 llamafile은 명령줄 선택지이고, GPT4All은 2025년 5월 27일 이후 업데이트가 없습니다.',
          },
          {
            q: 'GPU 없이 로컬 AI를 실행할 수 있나요?',
            a:
              '네. Ollama, Jan, llama.cpp, GPT4All, llamafile은 모두 CPU에서 실행할 수 있습니다. 작은 모델을 쓰고 `ollama ps`로 시스템 메모리에 올라갔는지(100% CPU) 확인하세요. Jan은 Windows에서 AVX2를 지원하는 x64 CPU 또는 ARM64 CPU가 필요합니다. PromptQuorum은 CPU 전용 속도를 테스트하지 않았으므로 `--verbose`나 `llama-bench`로 내 PC를 측정하세요.',
          },
          {
            q: '로컬 AI에는 RAM이 얼마나 필요한가요?',
            a:
              '모델에 따라 다릅니다. 제작사가 밝힌 수치는 Jan이 Windows에서 8 GB, GPT4All이 16 GB(3B 모델은 8 GB), GreenCube가 8 GB입니다. Ollama와 llama.cpp는 고정된 최소 사양을 밝히지 않습니다. Phi-4 Mini(2.5 GB) 같은 모델 파일은 운영체제와 함께 RAM에 들어가야 하고, 컨텍스트가 길어지면 메모리도 늘어납니다.',
          },
          {
            q: '4 GB RAM으로 로컬 AI를 실행할 수 있나요?',
            a:
              '위 앱 중 4 GB를 지원 환경으로 밝힌 곳은 없습니다. Jan, GPT4All, GreenCube가 제시한 최소값은 8 GB입니다. Ollama와 llama.cpp는 최소 사양을 밝히지 않으며, 표에서 가장 작은 모델은 Qwen3.5 0.8B(1.2 GB부터)와 Llama 3.2 1B(1.3 GB)입니다. 시도하기 전에 각 파일 크기를 남은 메모리와 비교하세요.',
          },
          {
            q: '오래된 Intel이나 AMD CPU에서도 로컬 AI가 실행되나요?',
            a:
              'AVX2에 달려 있습니다. Jan은 Windows에서 ARM64 CPU 또는 AVX2를 지원하는 x64 CPU, 즉 Intel Haswell(2013년) 이후 또는 AMD Excavator(2015년) 이후가 필요합니다. [위키백과](https://en.wikipedia.org/wiki/Advanced_Vector_Extensions)는 Intel의 Celeron과 Pentium 모델은 예외로 Tiger Lake(2020년)부터 AVX2가 있다고 설명합니다. 내 CPU 모델명을 확인하세요. GPT4All은 최소 CPU로 Intel Core i3-2100, Pentium 7505, Celeron 6305, AMD FX-4100을 제시합니다.',
          },
          {
            q: '내장 그래픽만으로도 로컬 AI에 충분한가요?',
            a:
              '선택 사항으로 보세요. Ollama는 macOS에서 Apple M 시리즈 GPU를 지원하고 Windows와 Linux에서는 NVIDIA, AMD(ROCm), Vulkan GPU를 다룹니다. Jan은 NVIDIA, AMD, Intel Arc 카드용으로 VRAM 6 GB 이상을 제시합니다. [Ollama GPU 문서](https://github.com/ollama/ollama/blob/main/docs/gpu.mdx)에서 내 칩을 찾아보고 `ollama ps`로 어떤 프로세서가 모델을 실행하는지 확인하세요. GPU가 쓰이지 않는다면 CPU 기준으로 생각하세요.',
          },
          {
            q: '2026년에도 Windows 10에서 로컬 AI를 쓸 수 있나요?',
            a:
              '네. Ollama는 Windows 10 22H2 이상(Home 또는 Pro), Jan은 Windows 10 이상이 필요합니다. Microsoft는 Windows 10 지원을 2025년 10월 14일에 종료했고, 등록된 개인용 PC의 [확장 보안 업데이트](https://www.microsoft.com/en-us/windows/extended-security-updates) 프로그램은 2027년 10월 12일에 종료됩니다. 이후 업그레이드나 Linux 전환을 계획하세요.',
          },
          {
            q: '2026년에도 GPT4All을 설치해도 되나요?',
            a:
              '설치할 수는 있지만, 최신 릴리스는 2025년 2월 25일의 [v3.10.0](https://github.com/nomic-ai/gpt4all/releases/tag/v3.10.0)이고 마지막 코드 푸시는 2025년 5월 27일입니다. 새 릴리스가 없으면 공개된 수정을 받을 수 없습니다. GPT4All은 관리가 중단되었을 수 있는 앱으로 보고, 계속 쓸 PC에는 Jan이나 Ollama를 고르세요.',
          },
          {
            q: '8 GB RAM의 Intel Mac에서도 로컬 AI가 실행되나요?',
            a:
              '가능할 수 있습니다. Ollama는 Intel Mac을 CPU만으로 지원합니다. [macOS 요구 사양](https://github.com/ollama/ollama/blob/main/docs/macos.mdx)에는 Apple M 시리즈 또는 x86(CPU만), macOS Sonoma(14) 이상으로 나와 있으므로 macOS 14를 실행할 수 없는 Intel Mac은 해당되지 않습니다. Jan은 더 이상 Intel Mac을 지원하지 않습니다. llama.cpp도 Mac에서 빌드할 수 있습니다. PromptQuorum은 Intel Mac에서의 속도를 테스트하지 않았습니다.',
          },
          {
            q: 'Ollama에서 컨텍스트 길이는 어떤 설정으로 바꾸나요?',
            a:
              'Ollama 앱 설정의 컨텍스트 길이 슬라이더를 사용하세요. 앱 없이 쓴다면 서버를 시작할 때 `OLLAMA_CONTEXT_LENGTH`를 설정하세요. 예: `OLLAMA_CONTEXT_LENGTH=1024 ollama serve`([Ollama FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) 참고). 이 형식은 셸 문법이며, Windows에서는 Ollama를 종료한 뒤 Windows 설정에서 사용자 계정의 환경 변수를 지정하는 방법이 FAQ에 나와 있습니다. VRAM이 24 GiB 미만인 PC에서 기본값은 4k 토큰입니다.',
          },
          {
            q: 'GPU 없는 8 GB PC에서 돌아가는 작은 모델은 무엇인가요?',
            a:
              '[Ollama 라이브러리](https://ollama.com/library)의 파일 크기 기준으로 Llama 3.2 1B(1.3 GB), Llama 3.2 3B(2.0 GB), Granite 4.1 3B(2.1 GB), Phi-4 Mini(3.8B, 2.5 GB), Ministral 3 3B(3.0 GB)가 있습니다. Qwen3.5 4B(3.3 GB부터)는 3B 기준을 넘고, Gemma 4 E2B는 4.6 GB부터로 빠듯합니다. 하나를 골라 내 PC에서 직접 측정하세요.',
          },
          {
            q: 'Chromebook이나 Raspberry Pi에서도 로컬 AI를 쓸 수 있나요?',
            a:
              'Google의 [Linux 개발 환경](https://support.google.com/chromebook/answer/9145439)을 쓸 수 있는 Chromebook은 원칙적으로 Linux 도구를 실행할 수 있지만, PromptQuorum은 Chromebook에서의 로컬 AI를 테스트하지 않았습니다. Raspberry Pi는 [Raspberry Pi용 로컬 AI 앱 목록](/ko/power-local-llm/best-local-ai-apps-for-raspberry-pi)을 참고하세요.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽기',
        items: [
          '[윈도우 로컬 AI 앱 추천](/ko/power-local-llm/best-local-ai-apps-for-windows) — Windows PC에서 용도별로 고르는 앱.',
          '[Linux용 로컬 AI 앱 추천](/ko/power-local-llm/best-local-ai-apps-for-linux) — Linux 데스크톱에서 각 앱을 설치하는 방법.',
          '[Raspberry Pi용 로컬 AI 앱 추천](/ko/power-local-llm/best-local-ai-apps-for-raspberry-pi) — 저사양 기기가 싱글 보드 컴퓨터인 경우.',
          '[비용 없이 쓸 수 있는 로컬 AI 앱](/ko/power-local-llm/best-free-open-source-local-ai-apps) — 요금을 내지 않고 쓸 수 있는 앱.',
          '[CPU만으로 돌리는 로컬 LLM](/ko/local-llms/best-cpu-only-llm) — 그래픽카드가 없는 PC를 위한 모델 중심 목록.',
          '[모든 OS에서 가장 쉬운 로컬 AI 앱](/ko/power-local-llm/easiest-local-ai-app-windows-mac-linux)',
          '[Android 최고의 로컬 LLM 앱](/ko/power-local-llm/best-local-llm-apps-android)',
          '[Zapier를 로컬 AI 에이전트로 교체](/ko/power-local-llm/replace-zapier-with-local-ai-agents)',
          '[LM Studio vs Jan vs GPT4All: 최고의 로컬 AI 앱은](/ko/power-local-llm/lm-studio-vs-jan-vs-gpt4all) — LM Studio도 함께 고려하고 싶을 때의 직접 비교',
          '[로컬 LLM용 최고의 가성비 GPU](/ko/local-llms/best-budget-gpus-local-llm) — CPU 전용 환경에서 벗어날 준비가 되었을 때',
          '[로컬 LLM 하드웨어 가이드](/ko/local-llms/local-llm-hardware-guide) — RAM, CPU, GPU 간 절충을 다룬 하드웨어 가이드',
          '[Power Local LLM 허브](/ko/power-local-llm)',
          '[로컬 LLM 실행을 위한 최고의 노트북: 구매 가이드](/ko/power-local-llm/best-laptop-for-local-llm) -- 로컬 LLM 실행을 위한 데스크톱 풀 셋업의 휴대용 대안',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      url:
        'https://www.promptquorum.com/ko/power-local-llm/best-local-ai-app-low-end-pc',
      headline: '저사양 PC용 로컬 AI: 8 GB RAM과 GPU 없이 쓰는 앱과 모델 (2026)',
      description:
        '8 GB RAM, GPU 없는 PC에서 실행되는 로컬 AI 앱과 모델: Ollama, Jan, llama.cpp, GPT4All, llamafile을 제작사 문서에 근거한 파일 크기, 설치 방법, CPU 설정과 함께 소개합니다.',
      datePublished: '2026-05-07',
      dateModified: '2026-12-26',
      inLanguage: 'ko',
      author: {
        '@type': 'Person',
        name: 'Hans Kuepper',
        sameAs: 'https://www.linkedin.com/in/hanskuepper/',
      },
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: '8 GB RAM, GPU 없는 PC용 로컬 AI 앱',
      numberOfItems: 5,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Ollama',
          description:
            'Windows, macOS, Linux용 터미널 및 데스크톱 앱. 고정된 RAM 최소 사양 없음. CPU에서 실행. MIT 라이선스.',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Jan',
          description:
            '오픈소스 데스크톱 앱. Windows 최소 8 GB RAM. AVX2 지원 x64 CPU 또는 ARM64 CPU 필요. 각 모델을 Fits, May be slow, Won\'t fit으로 표시.',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'llama.cpp',
          description: '빌드된 바이너리와 CPU용 빌드를 제공하는 명령줄 엔진. 필요한 RAM은 모델 파일에 따라 다름. MIT 라이선스.',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'GPT4All',
          description:
            '3B 모델에 8 GB RAM을 제시하는 데스크톱 앱. 최신 릴리스는 v3.10.0(2025년 2월 25일)이며 2025년 5월 27일 이후 업데이트가 없어 관리 중단 가능성이 있음.',
        },
        {
          '@type': 'ListItem',
          position: 5,
          name: 'llamafile',
          description: '설치 없이 대부분의 CPU 아키텍처에서 실행되는 단일 파일 실행 환경. Windows에서는 4 GB 미만의 실행 파일만 동작.',
        },
      ],
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      'itemListElement': [
        { '@type': 'ListItem', 'position': 1, 'name': '홈', 'item': 'https://www.promptquorum.com/ko' },
        { '@type': 'ListItem', 'position': 2, 'name': 'Power Local LLM', 'item': 'https://www.promptquorum.com/ko/power-local-llm' },
        { '@type': 'ListItem', 'position': 3, 'name': '저사양 PC를 위한 최고의 로컬 AI 앱', 'item': 'https://www.promptquorum.com/ko/power-local-llm/best-local-ai-app-low-end-pc' },
      ],
    },
  },
}
