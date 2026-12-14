import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { formatDisplayDate } from '@/lib/formatDisplayDate'
import { starsFor } from '@/lib/power-local-llm/app-facts'

const st = {
  en: starsFor('en'), de: starsFor('de'), fr: starsFor('fr'), ja: starsFor('ja'), zh: starsFor('zh'), es: starsFor('es'), pt: starsFor('pt'), ar: starsFor('ar'), ko: starsFor('ko'),
}

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'Overview & Reference',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-03-19',
    publishDate: '2026-09-19',
    dateModified: '2026-12-14',
    educationalLevel: 'Advanced',
    audience: 'Developers who want a Rust-native, OpenAI-compatible local LLM serving engine, on CUDA or Apple Metal, without a Python runtime dependency',
    primaryTerm: 'candle-vllm',
    title: 'candle-vllm Review: vLLM-Style LLM Server in Rust, on Candle',
    seoTitle: 'candle-vllm Review: vLLM-Style Rust Server on Candle',
    intro: 'candle-vllm ([github.com/EricLBuehler/candle-vllm](https://github.com/EricLBuehler/candle-vllm)) is a free, open-source, Rust-native LLM inference and serving engine built on Hugging Face\'s Candle machine learning framework, offering an OpenAI-compatible API server and aiming for vLLM-style serving behavior without a Python runtime. It runs on both NVIDIA CUDA and Apple Metal from the same codebase. This review covers what it does, how it compares to the built-with-Python vLLM project it takes its serving model from, and who it fits.',
    metaDescription: 'candle-vllm is a free Rust LLM server built on Candle, with an OpenAI-compatible API for CUDA on Linux and Metal on macOS. Setup, limits and alternatives.',
    readTime: '10 min read',
    targetKeywords: ['candle-vllm', 'vllm rust', 'candle llm', 'candle rust', 'rust vllm'],
    leadAnswerBlock: '**candle-vllm is a free, open-source, Rust-native LLM inference and serving engine built on Hugging Face\'s Candle machine learning framework, providing an OpenAI-compatible API server with vLLM-style serving features (continuous batching, PagedAttention-style memory management, quantization support) implemented natively in Rust rather than as a Python port.** It runs the same codebase on NVIDIA CUDA (Linux) and Apple Metal (macOS/Apple Silicon), plus CPU fallback, and supports a wide range of open model families in SafeTensors, GGUF, GPTQ, AWQ, and other formats.',
    quickAnswerTop: {
      en: {
        question: 'What is candle-vllm and how much does it cost?',
        answer: 'candle-vllm is a free, open-source (MIT) LLM serving engine written entirely in Rust, built on Hugging Face\'s Candle ML framework, that exposes an OpenAI-compatible API server for running local or self-hosted inference. It draws its serving design (continuous batching, efficient KV-cache handling) from the Python vLLM project\'s approach but is a ground-up Rust reimplementation, not a Python-to-Rust port or wrapper.',
        bullets: [
          'Free and open source under the MIT license',
          'Server written in Rust on Hugging Face\'s Candle framework',
          'Prebuilt packages for CUDA on Linux and Metal on Apple Silicon; no Windows package',
          'OpenAI-compatible chat and embeddings endpoints, optional web UI',
          'Binds to all network interfaces by default, so restrict it before use on a shared network',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'TL;DR', anchor: 'tldr' },
      { label: 'What Is candle-vllm?', anchor: 'what-is-candle-vllm' },
      { label: 'What Does candle-vllm Actually Do?', anchor: 'what-it-does' },
      { label: 'Platform, Pricing, and Licensing', anchor: 'platform-and-licensing' },
      { label: 'Install candle-vllm', anchor: 'download-links' },
      { label: 'Check the Network Defaults First', anchor: 'network-defaults' },
      { label: 'candle-vllm vs. Python vLLM', anchor: 'vs-vllm' },
      { label: 'Who Should Use candle-vllm?', anchor: 'who-should-use' },
      { label: 'What candle-vllm Is Not Good For', anchor: 'not-good-for' },
      { label: 'Common Mistakes When Evaluating candle-vllm', anchor: 'common-mistakes' },
      { label: 'Competitors and Alternatives', anchor: 'competitors' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR: candle-vllm',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'candle-vllm is a free, open-source (MIT) LLM serving engine written natively in Rust on top of Hugging Face\'s Candle framework, offering an OpenAI-compatible API server with vLLM-style serving behavior on both NVIDIA CUDA and Apple Metal.',
          },
          {
            type: 'plain-terms',
            text: 'candle-vllm is a program that runs an AI language model on your own computer or server and lets other apps talk to it in the same request format as OpenAI\'s API, so many tools built for that API can use it after a base-URL change. It is written in Rust and borrows the serving design of the Python project vLLM without reusing its Python code.',
          },
        ],
        items: [
          'candle-vllm ([github.com/EricLBuehler/candle-vllm](https://github.com/EricLBuehler/candle-vllm)) is a free, open-source, Rust-native inference and serving engine',
          'Built on Hugging Face\'s Candle framework; the repository sits under EricLBuehler, and Guoqing Bao (guoqingbao) has the most commits',
          'MIT licensed, confirmed via the repository\'s license',
          'Draws its serving approach — continuous batching, efficient KV-cache handling — from the Python vLLM project\'s design, cited via the vLLM paper (arxiv.org/abs/2309.06180), but is a ground-up Rust reimplementation rather than a port of vLLM\'s Python code',
          'Runs an OpenAI-compatible API server on `http://localhost:2000` by default, with an optional built-in web UI',
          'Runs on NVIDIA CUDA (Linux) and Apple Metal (macOS); the code falls back to CPU when it finds no GPU',
          `${st.en('candle-vllm')} GitHub stars`,
          `Latest release v0.9.1 (${formatDisplayDate('2026-08-20', 'en')}); last code update ${formatDisplayDate('2026-10-18', 'en')}`,
        ],
        callouts: [
          {
            type: 'note',
            text: 'This review is based on the project\'s own GitHub repository and README. It does not repeat the project\'s self-reported decode-speed benchmarks as independently verified figures, since PromptQuorum has not run its own hands-on performance testing of candle-vllm.',
          },
        ],
      },
      overview: {
        id: 'what-is-candle-vllm',
        title: 'What Is candle-vllm?',
        content: '**candle-vllm is a free, open-source LLM inference and serving engine written entirely in Rust, built on top of Hugging Face\'s Candle machine learning framework, rather than on Python.** Its source is on GitHub in EricLBuehler\'s account.',
        items: [
          'Product type: a serving engine / API server you run yourself, not a hosted service or a desktop chat app',
          'Developers: Eric Buehler (repository owner and license holder) and Guoqing Bao (most commits, listed as package maintainer)',
          'Underlying framework: Candle, Hugging Face\'s Rust-native machine learning framework — candle-vllm is built on top of it, not a fork or rename of Candle itself',
          'License: MIT',
          'Funding: no funding round, investor, or commercial backing was found for this review — treat it as an independently maintained, community open-source project',
          `Scale: ${st.en('candle-vllm')} GitHub stars and under 100 forks`,
        ],
        note: 'candle-vllm is one of several Rust-based inference projects built on Candle; verify you are looking at github.com/EricLBuehler/candle-vllm specifically, since Candle itself hosts multiple example and derivative serving projects under the wider Hugging Face ecosystem.',
      },
      whatItDoes: {
        id: 'what-it-does',
        title: 'What Does candle-vllm Actually Do?',
        content: '**candle-vllm loads an open LLM and serves it over an OpenAI-compatible HTTP API, applying serving optimizations similar in spirit to the Python vLLM project — continuous batching, efficient memory management for the attention cache, and quantization support — implemented natively in Rust.**',
        items: [
          'OpenAI-compatible API server: listens on `http://localhost:2000` by default, so clients built against the OpenAI API format can often connect with a base-URL change',
          'Optional built-in web UI: add `--ui-server`; it listens on the API port minus one (1999 when the API is on 2000)',
          'Broad model-family support per the README: Qwen, Llama, Mistral, Phi3/Phi4, DeepSeek (including V3/R1), GLM, Yi, StableLM, Gemma, QwQ, and vision-language models',
          'Model format support: SafeTensors, GGUF, GPTQ, AWQ, Marlin, MXFP4, and NVFP4, per the project documentation',
          'Performance features described in the README: Flash Attention, a FlashInfer backend option, CUDA Graphs, continuous batching, and prefix caching (KV-cache reuse across requests)',
          'Memory-efficiency feature: "TurboQuant" KV-cache compression, which the README describes as achieving substantial context-length extension via 2–4 bit cache quantization variants',
          'Multi-GPU and multi-node: tensor-parallel inference (the number of GPUs must be a power of 2, per the README) and TCP-based multi-node coordination without MPI',
          'Tool integration: documented Model Context Protocol (MCP) support and OpenAI-compatible tool/function calling',
          'Endpoints registered by the server: `/v1/chat/completions`, `/v1/models` and `/v1/embeddings`; the server code shows no legacy `/v1/completions` route',
          'Speculative decoding for Qwen3.5, 3.6 and 3.8 models: MTP and DFlash2. DFlash2 was added after release v0.9.1, so it needs a source build',
        ],
        note: 'This review does not restate candle-vllm\'s self-reported tokens-per-second figures as verified benchmarks, since these depend heavily on model size, quantization, and hardware, and PromptQuorum has not independently reproduced them. Check the project\'s GitHub repository for current, hardware-specific numbers before relying on any figure.',
      },
      platformLicensing: {
        id: 'platform-and-licensing',
        itemHeadings: true,
        title: 'Platform, Pricing, and Licensing',
        columns: ['Aspect', 'What candle-vllm states'],
        rows: [
          {
            Aspect: 'Platform',
            'What candle-vllm states': 'Server process or Rust library. CUDA 11/12/13 on Linux, Metal on Apple Silicon; CPU fallback in the code, with no prebuilt CPU-only package.',
          },
          {
            Aspect: 'Cost',
            'What candle-vllm states': 'Free and open source, with no paid tier. You supply your own compute and download open model weights separately (e.g., from Hugging Face).',
          },
          { Aspect: 'Licensing', 'What candle-vllm states': 'MIT license.' },
          {
            Aspect: 'Install method',
            'What candle-vllm states': 'One-line shell script (DEB or binary), `cargo install` from source with CUDA or Metal features, or a Docker build.',
          },
          {
            Aspect: 'Windows',
            'What candle-vllm states': 'No Windows package in the releases, and the README documents no Windows setup.',
          },
          {
            Aspect: 'Release status',
            'What candle-vllm states': `v0.9.1 (${formatDisplayDate('2026-08-20', 'en')}); last code update ${formatDisplayDate('2026-10-18', 'en')}.`,
          },
        ],
        note: 'Verify the current recommended install method and CUDA/driver compatibility on [github.com/EricLBuehler/candle-vllm](https://github.com/EricLBuehler/candle-vllm) before running any command, since install instructions and supported CUDA versions can change between releases.',
      },
      downloadLinks: {
        id: 'download-links',
        title: 'Install candle-vllm',
        content: '**candle-vllm installs free via a shell script, cargo (source build), or Docker, and its source code is on GitHub.**',
        rows: [
          {
            Source: 'GitHub repository (source code, MIT)',
            Link: '[github.com/EricLBuehler/candle-vllm](https://github.com/EricLBuehler/candle-vllm)',
          },
          {
            Source: 'Prebuilt packages (Linux DEB and archives, macOS archive)',
            Link: '[GitHub Releases](https://github.com/EricLBuehler/candle-vllm/releases)',
          },
          {
            Source: 'Candle framework (underlying ML framework)',
            Link: '[github.com/huggingface/candle](https://github.com/huggingface/candle)',
          },
          { Source: 'Local LLM Software Directory entry', Link: '[Local LLM Software Directory](/directory)' },
        ],
        columns: ['Source', 'Link'],
        note: 'The install script picks the package from your GPU. CUDA 12.6 builds need NVIDIA driver 525.60.13 or newer; CUDA 13.0 builds (sm90 and newer) need 580.65.06 or newer. On Linux without an NVIDIA GPU the script stops unless you set a platform by hand. There is no graphical installer.',
      },
      networkDefaults: {
        id: 'network-defaults',
        title: 'Check the Network Defaults First',
        content: '**By default candle-vllm listens on `0.0.0.0`, which means every network interface of the machine, not only your own computer.** The points below come from reading the server source code.',
        items: [
          'The bind address defaults to `0.0.0.0` on port 2000',
          'The server code shows no API-key check on its endpoints',
          'Its CORS rule accepts requests from any web origin',
        ],
        note: 'For single-machine use, start it with `--h 127.0.0.1`. For network access, put it behind a firewall or an authenticating reverse proxy. The optional web UI (`--ui-server`) listens on `0.0.0.0` even then, so block its port if others share the network.',
      },
      vsVllm: {
        id: 'vs-vllm',
        title: 'candle-vllm vs. Python vLLM',
        content: '**candle-vllm is not a fork or port of the original Python vLLM project — it is a separate, ground-up Rust implementation that follows a similar serving design (continuous batching, efficient KV-cache management) and cites the vLLM paper as its reference approach.**',
        columns: ['Factor', 'candle-vllm', 'Python vLLM'],
        rows: [
          {
            Factor: 'Language/runtime',
            'candle-vllm': 'Rust, no Python runtime needed to run the server',
            'Python vLLM': 'Python, requires a Python environment',
          },
          {
            Factor: 'Underlying framework',
            'candle-vllm': 'Hugging Face Candle (Rust ML framework)',
            'Python vLLM': 'PyTorch',
          },
          {
            Factor: 'API compatibility',
            'candle-vllm': 'OpenAI-compatible HTTP API',
            'Python vLLM': 'OpenAI-compatible HTTP API',
          },
          {
            Factor: 'Platform support',
            'candle-vllm': 'CUDA, Apple Metal, CPU — same codebase',
            'Python vLLM': 'CUDA, ROCm and others; Apple Silicon through the community-maintained vllm-metal plugin',
          },
          {
            Factor: 'Ecosystem maturity',
            'candle-vllm': `Smaller community (${st.en('candle-vllm')} stars)`,
            'Python vLLM': 'Large, widely deployed in production LLM-serving stacks',
          },
        ],
        itemHeadings: true,
        note: 'This comparison reflects each project\'s own documentation, not independent PromptQuorum benchmarking of either project. Verify current feature parity and performance directly with each project before choosing.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use candle-vllm?',
        content: 'candle-vllm fits developers who want an OpenAI-compatible local serving engine without a Python dependency, and who value running the identical codebase across CUDA and Apple Metal.',
        subsections: [
          {
            title: 'Use candle-vllm if you',
            list: [
              'Want to avoid a Python runtime dependency for your inference-serving layer, for deployment simplicity or native-compilation reasons',
              'Need to run the same serving codebase on both an NVIDIA CUDA server and an Apple Silicon Mac',
              'Are comfortable working with Rust tooling (cargo) or prebuilt binaries/Docker images rather than a pip-installed Python package',
              'Want vLLM-style serving behavior (continuous batching, KV-cache reuse) without adopting the full Python vLLM stack',
              'Need broad quantization-format support (GGUF, GPTQ, AWQ, Marlin, MXFP4, NVFP4) in one serving engine',
            ],
          },
          {
            title: 'Look elsewhere if you',
            list: [
              'Need the largest, most mature ecosystem and community support — Python vLLM has substantially more production deployments and third-party integrations',
              'Want a graphical, no-terminal installer — candle-vllm is a server/API component configured from the command line or Docker',
              'Rely on a specific Python-vLLM-only integration or plugin that has no Rust/candle-vllm equivalent',
              'Need independently verified, hardware-specific throughput numbers before committing — this review does not restate the project\'s self-reported benchmarks as confirmed figures',
            ],
          },
        ],
      },
      notGoodFor: {
        id: 'not-good-for',
        title: 'What candle-vllm Is Not Good For',
        content: '**candle-vllm is not a good fit if you need the largest existing ecosystem of integrations, a no-terminal GUI installer, or independently verified performance numbers before you commit.**',
        items: [
          'Not the most mature ecosystem — Python vLLM has a much larger community, more third-party integrations, and more production track record as of this review',
          'Not a GUI or one-click desktop install — it is a server/API component set up via shell script, cargo build, or Docker',
          'Not a drop-in replacement for every Python-vLLM-specific plugin or workflow — some tooling built specifically around Python vLLM\'s internals has no direct Rust equivalent here',
          'Not independently benchmarked by PromptQuorum — this review does not confirm the project\'s self-reported decode-speed figures with its own hands-on testing',
          'Not backed by a funding round or company that this review could verify — treat it as an independently maintained, community-supported project',
          'No ready-made Windows package, so Windows users should look at another server',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Common Mistakes When Evaluating candle-vllm',
        content: 'Most confusion about candle-vllm comes from assuming it is a Python-to-Rust port of vLLM, or assuming it is written in Python because of the "vllm" in its name.',
        subsections: [
          {
            title: 'Mistake 1: Assuming candle-vllm is a Rust port of Python\'s vLLM',
            content: 'It is a separate, ground-up Rust implementation on the Candle framework that follows a similar serving design and cites the vLLM paper as its reference — it does not reuse or wrap vLLM\'s Python code.',
          },
          {
            title: 'Mistake 2: Assuming it is written in Python',
            content: 'The name includes "vllm," but the entire server is written in Rust on top of Hugging Face\'s Candle framework. No Python runtime is required to run it.',
          },
          {
            title: 'Mistake 3: Treating self-reported throughput numbers as independently verified',
            content: 'The project README states decode-speed figures for specific models and hardware. This review does not restate those as PromptQuorum-confirmed benchmarks — verify current numbers on hardware matching your own setup.',
          },
          {
            title: 'Mistake 4: Confusing candle-vllm with the Candle framework itself',
            content: 'Candle is Hugging Face\'s general-purpose Rust ML framework and ships no API server of its own in the way this project does; candle-vllm is a separate serving engine built on it (it currently builds against a fork of Candle maintained under guoqingbao).',
          },
        ],
      },
      competitors: {
        id: 'competitors',
        title: 'Competitors and Alternatives',
        content: '**Within local LLM inference and serving engines, candle-vllm is most comparable to other self-hosted, OpenAI-compatible serving platforms — its main differentiator is being Rust-native rather than Python-based, with native Apple Metal support alongside CUDA.**',
        rows: [
          {
            Tool: 'vLLM',
            'Best known for': 'The Python serving engine whose design candle-vllm follows',
            Link: '[vLLM Explained](/power-local-llm/vllm-explained)',
          },
          {
            Tool: 'mistral.rs',
            'Best known for': 'Rust inference engine with OpenAI-compatible server; installers for macOS, Linux and Windows',
            Link: '[github.com/EricLBuehler/mistral.rs](https://github.com/EricLBuehler/mistral.rs)',
          },
          {
            Tool: 'LMDeploy',
            'Best known for': 'Python-based LLM serving toolkit from the InternLM team, with quantization and high-throughput inference',
            Link: '[LMDeploy Review](/power-local-llm/lmdeploy-review)',
          },
          {
            Tool: 'NVIDIA Dynamo',
            'Best known for': 'Distributed inference-serving framework for large-scale, multi-node LLM deployments',
            Link: '[Dynamo Review](/power-local-llm/dynamo-review)',
          },
          {
            Tool: 'LoRAX',
            'Best known for': 'Multi-LoRA-adapter serving framework for running many fine-tuned variants from one base model',
            Link: '[LoRAX Review](/power-local-llm/lorax-review)',
          },
        ],
        columns: ['Tool', 'Best known for', 'Link'],
        note: 'This list reflects tools commonly compared to candle-vllm within the inference/serving-engine segment, not an independent PromptQuorum ranking — verify each tool\'s current feature set before choosing.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is there a vLLM written in Rust?',
            a: 'The vLLM project itself is Python. candle-vllm is an independent Rust server that follows its design, with continuous batching and PagedAttention, and cites the vLLM paper.',
          },
          {
            q: 'Is candle-vllm the same as Candle?',
            a: 'No. Candle is the Rust machine learning framework from Hugging Face; candle-vllm is an LLM server built on top of it, and the Candle README lists it as an external project.',
          },
          {
            q: 'Can candle-vllm run without a GPU?',
            a: 'The code falls back to the CPU and logs a warning when neither CUDA nor Metal is available. The project documents and packages GPU use only, so expect to build from source and test speed yourself.',
          },
          {
            q: 'How do I install candle-vllm?',
            a: 'Run `curl -sSL https://ericlbuehler.github.io/candle-vllm/install.sh | bash`, then start it with `candle-vllm --m <model-id>`. Read the script before piping it to a shell; source and Docker builds are the alternatives.',
          },
          {
            q: 'Who develops candle-vllm?',
            a: 'It lives in Eric Buehler\'s GitHub account, and Guoqing Bao has contributed the most commits and is named as package maintainer.',
          },
          {
            q: 'Does candle-vllm run on Windows?',
            a: 'There is no Windows package in the releases and the README documents only Linux with CUDA and macOS with Metal. A user question about Windows 11 on GitHub had no answer when this page was last updated.',
          },
          {
            q: 'Has PromptQuorum independently benchmarked candle-vllm\'s performance claims?',
            a: 'No. This review is based on the project\'s own GitHub repository and README, not hands-on performance testing by PromptQuorum.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        links: [
          {
            url: 'https://github.com/EricLBuehler/candle-vllm',
            title: 'EricLBuehler/candle-vllm on GitHub',
            description: 'The canonical, MIT-licensed source code repository, including README, supported model list, and install instructions.',
          },
          {
            url: 'https://github.com/huggingface/candle',
            title: 'huggingface/candle on GitHub',
            description: 'The underlying Rust machine learning framework that candle-vllm is built on.',
          },
          {
            url: 'https://github.com/EricLBuehler/candle-vllm/releases',
            title: 'candle-vllm Releases',
            description: 'Release dates and the list of prebuilt packages.',
          },
          {
            url: 'https://github.com/EricLBuehler/candle-vllm/blob/master/src/main.rs',
            title: 'candle-vllm src/main.rs',
            description: 'Server code: bind address, CORS rule, routes and command-line flags.',
          },
          {
            url: 'https://github.com/EricLBuehler/mistral.rs',
            title: 'EricLBuehler/mistral.rs',
            description: 'README of the Rust inference engine listed as an alternative.',
          },
          {
            url: 'https://github.com/vllm-project/vllm-metal',
            title: 'vllm-project/vllm-metal',
            description: 'Community-maintained vLLM plugin for Apple Silicon.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Local LLM run and serve tools compared](/power-local-llm/local-llm-run-serve-compared): inference engines, runtimes and gateways side by side.',
          '[LMDeploy Review](/power-local-llm/lmdeploy-review) — a Python-based LLM serving toolkit with quantization and high-throughput inference, for comparison against Rust-native candle-vllm.',
          '[Dynamo Review](/power-local-llm/dynamo-review) — a distributed inference-serving framework for large-scale, multi-node LLM deployments.',
          '[LoRAX Review](/power-local-llm/lorax-review) — a multi-LoRA-adapter serving framework for running many fine-tuned variants from one base model.',
          '[Local LLM Software Directory 2026](/directory) — the full catalog of local AI tools this article belongs to.',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    theme: 'Overview & Reference',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-03-19',
    publishDate: '2026-09-19',
    dateModified: '2026-12-14',
    educationalLevel: 'Advanced',
    audience: 'Entwickler, die eine Rust-native, OpenAI-kompatible lokale LLM-Serving-Engine für CUDA oder Apple Metal ohne Python-Laufzeitabhängigkeit suchen',
    primaryTerm: 'candle-vllm',
    title: 'candle-vllm-Rezension: LLM-Server im vLLM-Stil in Rust',
    seoTitle: 'candle-vllm-Test: LLM-Server in Rust auf Candle-Basis',
    intro: 'candle-vllm ([github.com/EricLBuehler/candle-vllm](https://github.com/EricLBuehler/candle-vllm)) ist eine kostenlose, quelloffene, Rust-native LLM-Inferenz- und Serving-Engine, die auf Hugging Faces Candle-Machine-Learning-Framework aufbaut. Sie bietet einen OpenAI-kompatiblen API-Server und strebt ein Serving-Verhalten im Stil von vLLM an – ohne Python-Laufzeit. Sie läuft aus derselben Codebasis sowohl auf NVIDIA CUDA als auch auf Apple Metal. Diese Rezension beleuchtet die Funktionen, den Vergleich mit dem in Python geschriebenen vLLM-Projekt, an dessen Serving-Modell sie sich orientiert, und für wen sie geeignet ist.',
    metaDescription: 'candle-vllm ist ein kostenloser LLM-Server in Rust auf Candle-Basis mit OpenAI-kompatibler API für CUDA unter Linux und Metal unter macOS. Mit Grenzen.',
    readTime: '10 Min. Lesezeit',
    targetKeywords: ['candle-vllm', 'vLLM Rust', 'Candle LLM', 'Candle Rust', 'LLM-Server in Rust'],
    leadAnswerBlock: '**candle-vllm ist eine kostenlose, quelloffene, Rust-native LLM-Inferenz- und Serving-Engine, die auf Hugging Faces Candle-Machine-Learning-Framework aufbaut und einen OpenAI-kompatiblen API-Server mit vLLM-ähnlichen Serving-Funktionen (Continuous Batching, PagedAttention-artiges Speichermanagement, Quantisierungsunterstützung) bereitstellt – nativ in Rust implementiert, nicht als Python-Portierung.** Sie nutzt dieselbe Codebasis auf NVIDIA CUDA (Linux) und Apple Metal (macOS/Apple Silicon) sowie als CPU-Fallback und unterstützt zahlreiche offene Modellfamilien in den Formaten SafeTensors, GGUF, GPTQ, AWQ und weiteren.',
    quickAnswerTop: {
      de: {
        question: 'Was ist candle-vllm und was kostet es?',
        answer: 'candle-vllm ist eine kostenlose, quelloffene (MIT) LLM-Serving-Engine, die vollständig in Rust geschrieben und auf Hugging Faces Candle-ML-Framework aufgebaut ist. Sie stellt einen OpenAI-kompatiblen API-Server für lokale oder selbst gehostete Inferenz bereit. Das Serving-Design – Continuous Batching, effizientes KV-Cache-Handling – orientiert sich am Ansatz des Python-Projekts vLLM, ist aber eine von Grund auf neue Rust-Implementierung, keine Python-zu-Rust-Portierung oder ein Wrapper.',
        bullets: [
          'Kostenlos und quelloffen unter der MIT-Lizenz',
          'In Rust geschriebener Server auf Hugging Faces Candle-Framework',
          'Fertige Pakete für CUDA unter Linux und Metal auf Apple Silicon; kein Windows-Paket',
          'OpenAI-kompatible Endpunkte für Chat und Embeddings, optionale Weboberfläche',
          'Lauscht standardmäßig auf allen Netzwerkschnittstellen, im geteilten Netz also vorher absichern',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Kurzfassung', anchor: 'tldr' },
      { label: 'Was ist candle-vllm?', anchor: 'what-is-candle-vllm' },
      { label: 'Was leistet candle-vllm konkret?', anchor: 'what-it-does' },
      { label: 'Plattform, Preise und Lizenzierung', anchor: 'platform-and-licensing' },
      { label: 'candle-vllm installieren', anchor: 'download-links' },
      { label: 'Zuerst die Netzwerk-Voreinstellungen prüfen', anchor: 'network-defaults' },
      { label: 'candle-vllm vs. Python-vLLM', anchor: 'vs-vllm' },
      { label: 'Für wen eignet sich candle-vllm?', anchor: 'who-should-use' },
      { label: 'Wofür candle-vllm nicht geeignet ist', anchor: 'not-good-for' },
      { label: 'Häufige Fehler bei der Bewertung von candle-vllm', anchor: 'common-mistakes' },
      { label: 'Konkurrenten und Alternativen', anchor: 'competitors' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Zusammenfassung: candle-vllm',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'candle-vllm ist eine kostenlose, quelloffene (MIT) LLM-Serving-Engine, die nativ in Rust auf Basis von Hugging Faces Candle-Framework geschrieben ist und einen OpenAI-kompatiblen API-Server mit vLLM-ähnlichem Serving-Verhalten auf NVIDIA CUDA und Apple Metal bietet.',
          },
          {
            type: 'plain-terms',
            text: 'candle-vllm ist ein Programm, das ein KI-Sprachmodell auf dem eigenen Computer oder Server ausführt und anderen Apps im Anfrageformat der OpenAI-API zur Verfügung stellt. Viele dafür gebaute Tools lassen sich nach Änderung der Basis-URL nutzen. Es ist in Rust geschrieben und übernimmt das Serving-Design des Python-Projekts vLLM, ohne dessen Python-Code zu verwenden.',
          },
        ],
        items: [
          'candle-vllm ([github.com/EricLBuehler/candle-vllm](https://github.com/EricLBuehler/candle-vllm)) ist eine kostenlose, quelloffene, Rust-native Inferenz- und Serving-Engine',
          'Aufgebaut auf Hugging Faces Candle-Framework; das Repository gehört zu EricLBuehler, die meisten Commits stammen von Guoqing Bao (guoqingbao)',
          'MIT-lizenziert, bestätigt über die Lizenz des Repositorys',
          'Übernimmt sein Serving-Konzept – Continuous Batching, effizientes KV-Cache-Handling – vom Python-Projekt vLLM, zitiert über das vLLM-Paper (arxiv.org/abs/2309.06180), ist aber eine von Grund auf neue Rust-Implementierung und keine Portierung von vLLMs Python-Code',
          'Betreibt standardmäßig einen OpenAI-kompatiblen API-Server unter `http://localhost:2000`, mit optionaler integrierter Weboberfläche',
          'Läuft auf NVIDIA CUDA (Linux) und Apple Metal (macOS); findet der Code keine GPU, weicht er auf die CPU aus',
          `${st.de('candle-vllm')} GitHub-Stars`,
          `Neuestes Release v0.9.1 (${formatDisplayDate('2026-08-20', 'de')}); letzte Code-Änderung am ${formatDisplayDate('2026-10-18', 'de')}`,
        ],
        callouts: [
          {
            type: 'note',
            text: 'Diese Rezension basiert auf dem eigenen GitHub-Repository und der README des Projekts. Die vom Projekt selbst angegebenen Decode-Geschwindigkeits-Benchmarks werden nicht als unabhängig verifizierte Werte wiedergegeben, da PromptQuorum keine eigenen praktischen Performance-Tests von candle-vllm durchgeführt hat.',
          },
        ],
      },
      overview: {
        id: 'what-is-candle-vllm',
        title: 'Was ist candle-vllm?',
        content: '**candle-vllm ist eine kostenlose, quelloffene LLM-Inferenz- und Serving-Engine, die vollständig in Rust geschrieben ist und auf Hugging Faces Candle-Machine-Learning-Framework aufbaut – nicht auf Python.** Der Quellcode liegt auf GitHub im Konto von EricLBuehler.',
        items: [
          'Produkttyp: eine selbst betriebene Serving-Engine bzw. ein API-Server, kein gehosteter Dienst und keine Desktop-Chat-App',
          'Entwickler: Eric Buehler (Inhaber des Repositorys und Lizenzgeber) und Guoqing Bao (die meisten Commits, als Paket-Maintainer genannt)',
          'Zugrunde liegendes Framework: Candle, Hugging Faces Rust-natives Machine-Learning-Framework — candle-vllm baut darauf auf, ist aber kein Fork oder Umbenennung von Candle selbst',
          'Lizenz: MIT',
          'Finanzierung: Für diese Rezension wurde keine Finanzierungsrunde, kein Investor und kein kommerzieller Träger gefunden — als unabhängig gepflegtes Open-Source-Community-Projekt zu betrachten',
          `Umfang: ${st.de('candle-vllm')} GitHub-Stars und unter 100 Forks`,
        ],
        note: 'candle-vllm ist eines von mehreren Rust-basierten Inferenzprojekten auf Basis von Candle; stellen Sie sicher, dass Sie speziell github.com/EricLBuehler/candle-vllm betrachten, da Candle selbst mehrere Beispiel- und abgeleitete Serving-Projekte im weiteren Hugging-Face-Ökosystem hostet.',
      },
      whatItDoes: {
        id: 'what-it-does',
        title: 'Was leistet candle-vllm konkret?',
        content: '**candle-vllm lädt ein offenes LLM und stellt es über eine OpenAI-kompatible HTTP-API bereit, mit Serving-Optimierungen, die im Geiste dem Python-Projekt vLLM ähneln — Continuous Batching, effizientes Speichermanagement für den Attention-Cache und Quantisierungsunterstützung —, nativ in Rust implementiert.**',
        items: [
          'OpenAI-kompatibler API-Server: lauscht standardmäßig auf `http://localhost:2000`, sodass Clients, die für das OpenAI-API-Format gebaut wurden, sich oft mit einer Änderung der Basis-URL verbinden können',
          'Optionale integrierte Weboberfläche: mit `--ui-server`; sie nutzt den API-Port minus eins (1999, wenn die API auf 2000 läuft)',
          'Breite Modellfamilien-Unterstützung laut README: Qwen, Llama, Mistral, Phi3/Phi4, DeepSeek (inklusive V3/R1), GLM, Yi, StableLM, Gemma, QwQ sowie Vision-Language-Modelle',
          'Unterstützte Modellformate laut Projektdokumentation: SafeTensors, GGUF, GPTQ, AWQ, Marlin, MXFP4 und NVFP4',
          'In der README beschriebene Performance-Funktionen: Flash Attention, eine FlashInfer-Backend-Option, CUDA Graphs, Continuous Batching und Prefix-Caching (Wiederverwendung des KV-Cache über Anfragen hinweg)',
          'Speichereffizienz-Funktion: "TurboQuant"-KV-Cache-Komprimierung, die laut README durch 2–4-Bit-Cache-Quantisierungsvarianten eine deutliche Erweiterung der Kontextlänge ermöglichen soll',
          'Multi-GPU und Multi-Node: tensor-parallele Inferenz (laut README muss die GPU-Anzahl eine Zweierpotenz sein) und TCP-basierte Koordination mehrerer Rechner ohne MPI',
          'Tool-Integration: dokumentierte Unterstützung für das Model Context Protocol (MCP) und OpenAI-kompatibles Tool-/Function-Calling',
          'Vom Server registrierte Endpunkte: `/v1/chat/completions`, `/v1/models` und `/v1/embeddings`; eine ältere Route `/v1/completions` ist im Servercode nicht zu finden',
          'Spekulatives Decoding für Qwen3.5-, 3.6- und 3.8-Modelle: MTP und DFlash2. DFlash2 kam nach Release v0.9.1 hinzu und erfordert daher einen Quellbau',
        ],
        note: 'Diese Rezension gibt die vom Projekt selbst gemeldeten Tokens-pro-Sekunde-Werte nicht als verifizierte Benchmarks wieder, da diese stark von Modellgröße, Quantisierung und Hardware abhängen und PromptQuorum sie nicht unabhängig reproduziert hat. Prüfen Sie vor Verwendung eines Werts das GitHub-Repository des Projekts auf aktuelle, hardwarespezifische Zahlen.',
      },
      platformLicensing: {
        id: 'platform-and-licensing',
        itemHeadings: true,
        title: 'Plattform, Preise und Lizenzierung',
        columns: ['Aspekt', 'Was candle-vllm angibt'],
        rows: [
          {
            Aspekt: 'Plattform',
            'Was candle-vllm angibt': 'Server-Prozess oder Rust-Bibliothek. CUDA 11/12/13 unter Linux, Metal auf Apple Silicon; CPU-Fallback im Code, aber kein fertiges CPU-Paket.',
          },
          {
            Aspekt: 'Kosten',
            'Was candle-vllm angibt': 'Kostenlos und quelloffen, keine kostenpflichtige Stufe. Sie stellen eigene Rechenleistung und laden offene Modellgewichte separat herunter (z. B. von Hugging Face).',
          },
          { Aspekt: 'Lizenzierung', 'Was candle-vllm angibt': 'MIT-Lizenz.' },
          {
            Aspekt: 'Installationsmethode',
            'Was candle-vllm angibt': 'Ein-Zeilen-Shell-Skript (DEB oder Binärdatei), `cargo install` aus dem Quellcode mit CUDA- oder Metal-Features oder ein Docker-Build.',
          },
          {
            Aspekt: 'Windows',
            'Was candle-vllm angibt': 'Kein Windows-Paket in den Releases, und die README beschreibt keine Windows-Einrichtung.',
          },
          {
            Aspekt: 'Release-Stand',
            'Was candle-vllm angibt': `v0.9.1 (${formatDisplayDate('2026-08-20', 'de')}); letzte Code-Änderung am ${formatDisplayDate('2026-10-18', 'de')}.`,
          },
        ],
        note: 'Prüfen Sie die aktuell empfohlene Installationsmethode und CUDA-/Treiberkompatibilität auf [github.com/EricLBuehler/candle-vllm](https://github.com/EricLBuehler/candle-vllm), bevor Sie einen Befehl ausführen, da sich Installationsanweisungen und unterstützte CUDA-Versionen zwischen Releases ändern können.',
      },
      downloadLinks: {
        id: 'download-links',
        title: 'candle-vllm installieren',
        content: '**candle-vllm lässt sich kostenlos per Shell-Skript, Cargo (Quellbau) oder Docker installieren, der Quellcode liegt auf GitHub.**',
        rows: [
          {
            Quelle: 'GitHub-Repository (Quellcode, MIT)',
            Link: '[github.com/EricLBuehler/candle-vllm](https://github.com/EricLBuehler/candle-vllm)',
          },
          {
            Quelle: 'Fertige Pakete (Linux-DEB und Archive, macOS-Archiv)',
            Link: '[GitHub Releases](https://github.com/EricLBuehler/candle-vllm/releases)',
          },
          {
            Quelle: 'Candle-Framework (zugrunde liegendes ML-Framework)',
            Link: '[github.com/huggingface/candle](https://github.com/huggingface/candle)',
          },
          {
            Quelle: 'Eintrag im Local LLM Software Directory',
            Link: '[Local LLM Software Directory](/de/directory)',
          },
        ],
        columns: ['Quelle', 'Link'],
        note: 'Das Installationsskript wählt das Paket passend zur GPU. Builds mit CUDA 12.6 brauchen den NVIDIA-Treiber 525.60.13 oder neuer, Builds mit CUDA 13.0 (ab sm90) 580.65.06 oder neuer. Unter Linux ohne NVIDIA-GPU bricht das Skript ab, sofern Sie keine Plattform manuell setzen. Einen grafischen Installer gibt es nicht.',
      },
      networkDefaults: {
        id: 'network-defaults',
        title: 'Zuerst die Netzwerk-Voreinstellungen prüfen',
        content: '**Standardmäßig lauscht candle-vllm auf `0.0.0.0`, also auf allen Netzwerkschnittstellen des Rechners und nicht nur lokal.** Die folgenden Punkte stammen aus dem Quellcode des Servers.',
        items: [
          'Die Bind-Adresse ist standardmäßig `0.0.0.0`, Port 2000',
          'Im Servercode ist keine API-Key-Prüfung für die Endpunkte zu finden',
          'Die CORS-Regel akzeptiert Anfragen von jeder Web-Herkunft',
        ],
        note: 'Für die Nutzung auf nur einem Rechner starten Sie den Server mit `--h 127.0.0.1`. Für den Netzwerkzugriff gehört er hinter eine Firewall oder einen Reverse-Proxy mit Authentifizierung. Die optionale Weboberfläche (`--ui-server`) lauscht auch dann auf `0.0.0.0`; sperren Sie ihren Port in geteilten Netzen.',
      },
      vsVllm: {
        id: 'vs-vllm',
        title: 'candle-vllm vs. Python-vLLM',
        content: '**candle-vllm ist kein Fork oder Port des ursprünglichen Python-vLLM-Projekts — es ist eine eigenständige, von Grund auf neue Rust-Implementierung, die einem ähnlichen Serving-Design folgt (Continuous Batching, effizientes KV-Cache-Management) und das vLLM-Paper als Referenzansatz zitiert.**',
        columns: ['Faktor', 'candle-vllm', 'Python-vLLM'],
        rows: [
          {
            Faktor: 'Sprache/Laufzeit',
            'candle-vllm': 'Rust, keine Python-Laufzeit zum Betrieb des Servers nötig',
            'Python-vLLM': 'Python, benötigt eine Python-Umgebung',
          },
          {
            Faktor: 'Zugrunde liegendes Framework',
            'candle-vllm': 'Hugging Face Candle (Rust-ML-Framework)',
            'Python-vLLM': 'PyTorch',
          },
          {
            Faktor: 'API-Kompatibilität',
            'candle-vllm': 'OpenAI-kompatible HTTP-API',
            'Python-vLLM': 'OpenAI-kompatible HTTP-API',
          },
          {
            Faktor: 'Plattformunterstützung',
            'candle-vllm': 'CUDA, Apple Metal, CPU — dieselbe Codebasis',
            'Python-vLLM': 'CUDA, ROCm und weitere; Apple Silicon über das von der Community gepflegte Plugin vllm-metal',
          },
          {
            Faktor: 'Ökosystem-Reife',
            'candle-vllm': `Kleinere Community (${st.de('candle-vllm')} Stars)`,
            'Python-vLLM': 'Groß, breit im Produktiveinsatz von LLM-Serving-Stacks',
          },
        ],
        itemHeadings: true,
        note: 'Dieser Vergleich spiegelt die jeweils eigene Dokumentation der Projekte wider, keine unabhängige PromptQuorum-Benchmarking. Prüfen Sie aktuelle Feature-Parität und Performance direkt bei jedem Projekt, bevor Sie sich entscheiden.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen eignet sich candle-vllm?',
        content: 'candle-vllm eignet sich für Entwickler, die eine OpenAI-kompatible lokale Serving-Engine ohne Python-Abhängigkeit wollen und Wert darauf legen, dieselbe Codebasis auf CUDA und Apple Metal zu betreiben.',
        subsections: [
          {
            title: 'Nutzen Sie candle-vllm, wenn Sie',
            list: [
              'aus Gründen der Deployment-Einfachheit oder nativen Kompilierung eine Python-Laufzeitabhängigkeit in Ihrer Inferenz-Serving-Schicht vermeiden möchten',
              'dieselbe Serving-Codebasis sowohl auf einem NVIDIA-CUDA-Server als auch auf einem Apple-Silicon-Mac betreiben müssen',
              'sich mit Rust-Tooling (Cargo) oder vorgefertigten Binärdateien/Docker-Images statt eines per pip installierten Python-Pakets wohlfühlen',
              'ein vLLM-artiges Serving-Verhalten (Continuous Batching, KV-Cache-Wiederverwendung) wollen, ohne den vollständigen Python-vLLM-Stack zu übernehmen',
              'breite Quantisierungsformat-Unterstützung (GGUF, GPTQ, AWQ, Marlin, MXFP4, NVFP4) in einer Serving-Engine benötigen',
            ],
          },
          {
            title: 'Sehen Sie sich anderswo um, wenn Sie',
            list: [
              'das größte, ausgereifteste Ökosystem und die breiteste Community-Unterstützung benötigen — Python-vLLM hat deutlich mehr Produktiveinsätze und Drittanbieter-Integrationen',
              'einen grafischen Installer ohne Terminal wünschen — candle-vllm ist eine Server-/API-Komponente, die über die Kommandozeile oder Docker konfiguriert wird',
              'auf eine bestimmte, nur für Python-vLLM verfügbare Integration oder ein Plugin angewiesen sind, für das es kein Rust-/candle-vllm-Äquivalent gibt',
              'vor einer Entscheidung unabhängig verifizierte, hardwarespezifische Durchsatzzahlen benötigen — diese Rezension gibt die vom Projekt selbst gemeldeten Benchmarks nicht als bestätigte Werte wieder',
            ],
          },
        ],
      },
      notGoodFor: {
        id: 'not-good-for',
        title: 'Wofür candle-vllm nicht geeignet ist',
        content: '**candle-vllm ist keine gute Wahl, wenn Sie das größte bestehende Integrations-Ökosystem, einen GUI-Installer ohne Terminal oder unabhängig verifizierte Performance-Zahlen benötigen, bevor Sie sich festlegen.**',
        items: [
          'Nicht das ausgereifteste Ökosystem — Python-vLLM hat zum Zeitpunkt dieser Rezension eine viel größere Community, mehr Drittanbieter-Integrationen und mehr Produktions-Erfahrung',
          'Keine GUI- oder Ein-Klick-Desktop-Installation — es handelt sich um eine Server-/API-Komponente, die per Shell-Skript, Cargo-Build oder Docker eingerichtet wird',
          'Kein Drop-in-Ersatz für jedes Python-vLLM-spezifische Plugin oder jeden Workflow — manche Tools, die speziell für die internen Abläufe von Python-vLLM gebaut wurden, haben hier kein direktes Rust-Äquivalent',
          'Nicht unabhängig von PromptQuorum benchmarkt — diese Rezension bestätigt die vom Projekt selbst gemeldeten Decode-Geschwindigkeitswerte nicht durch eigene praktische Tests',
          'Keine für diese Rezension verifizierbare Finanzierungsrunde oder Firma dahinter — als unabhängig gepflegtes, community-getragenes Projekt zu betrachten',
          'Kein fertiges Windows-Paket; Windows-Nutzer sollten einen anderen Server prüfen',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Häufige Fehler bei der Bewertung von candle-vllm',
        content: 'Die meisten Missverständnisse zu candle-vllm entstehen durch die Annahme, es handle sich um eine Python-zu-Rust-Portierung von vLLM, oder durch die Annahme, es sei wegen des "vllm" im Namen in Python geschrieben.',
        subsections: [
          {
            title: 'Fehler 1: Annahme, candle-vllm sei eine Rust-Portierung von Pythons vLLM',
            content: 'Es handelt sich um eine eigenständige, von Grund auf neue Rust-Implementierung auf dem Candle-Framework, die einem ähnlichen Serving-Design folgt und das vLLM-Paper als Referenz zitiert — es verwendet oder umschließt vLLMs Python-Code nicht.',
          },
          {
            title: 'Fehler 2: Annahme, es sei in Python geschrieben',
            content: 'Der Name enthält "vllm", aber der gesamte Server ist in Rust auf Basis von Hugging Faces Candle-Framework geschrieben. Zum Betrieb ist keine Python-Laufzeit erforderlich.',
          },
          {
            title: 'Fehler 3: Selbst gemeldete Durchsatzzahlen als unabhängig verifiziert behandeln',
            content: 'Die Projekt-README nennt Decode-Geschwindigkeitswerte für bestimmte Modelle und Hardware. Diese Rezension gibt diese nicht als von PromptQuorum bestätigte Benchmarks wieder — prüfen Sie aktuelle Werte auf Hardware, die Ihrem eigenen Setup entspricht.',
          },
          {
            title: 'Fehler 4: Verwechslung von candle-vllm mit dem Candle-Framework selbst',
            content: 'Candle ist Hugging Faces universelles Rust-ML-Framework und bringt keinen API-Server wie dieses Projekt mit; candle-vllm ist eine eigene Serving-Engine darauf (derzeit auf Basis eines unter guoqingbao gepflegten Forks von Candle).',
          },
        ],
      },
      competitors: {
        id: 'competitors',
        title: 'Konkurrenten und Alternativen',
        content: '**Innerhalb lokaler LLM-Inferenz- und Serving-Engines ist candle-vllm am ehesten mit anderen selbst gehosteten, OpenAI-kompatiblen Serving-Plattformen vergleichbar — sein Hauptunterscheidungsmerkmal ist, Rust-nativ statt Python-basiert zu sein, mit nativer Apple-Metal-Unterstützung neben CUDA.**',
        rows: [
          {
            Tool: 'vLLM',
            'Bekannt für': 'Die Python-Serving-Engine, an deren Design sich candle-vllm orientiert',
            Link: '[vLLM erklärt](/de/power-local-llm/vllm-explained)',
          },
          {
            Tool: 'mistral.rs',
            'Bekannt für': 'Rust-Engine mit OpenAI-kompatiblem Server; Installer für macOS, Linux, Windows',
            Link: '[github.com/EricLBuehler/mistral.rs](https://github.com/EricLBuehler/mistral.rs)',
          },
          {
            Tool: 'LMDeploy',
            'Bekannt für': 'Python-basiertes LLM-Serving-Toolkit des InternLM-Teams mit Quantisierung und Hochdurchsatz-Inferenz',
            Link: '[LMDeploy-Rezension](/de/power-local-llm/lmdeploy-review)',
          },
          {
            Tool: 'NVIDIA Dynamo',
            'Bekannt für': 'Verteiltes Inferenz-Serving-Framework für großskalige, Multi-Node-LLM-Deployments',
            Link: '[Dynamo-Rezension](/de/power-local-llm/dynamo-review)',
          },
          {
            Tool: 'LoRAX',
            'Bekannt für': 'Multi-LoRA-Adapter-Serving-Framework zum Betrieb vieler feinjustierter Varianten eines Basismodells',
            Link: '[LoRAX-Rezension](/de/power-local-llm/lorax-review)',
          },
        ],
        columns: ['Tool', 'Bekannt für', 'Link'],
        note: 'Diese Liste spiegelt Tools wider, die häufig mit candle-vllm im Bereich Inferenz-/Serving-Engines verglichen werden, keine unabhängige PromptQuorum-Rangliste — prüfen Sie vor der Wahl den aktuellen Funktionsumfang jedes Tools.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Gibt es ein in Rust geschriebenes vLLM?',
            a: 'Das vLLM-Projekt selbst ist in Python geschrieben. candle-vllm ist ein unabhängiger Rust-Server, der dessen Design mit Continuous Batching und PagedAttention folgt und das vLLM-Paper zitiert.',
          },
          {
            q: 'Ist candle-vllm dasselbe wie Candle?',
            a: 'Nein. Candle ist das Rust-Framework für Machine Learning von Hugging Face; candle-vllm ist ein darauf aufbauender LLM-Server, den die Candle-README als externes Projekt aufführt.',
          },
          {
            q: 'Läuft candle-vllm ohne GPU?',
            a: 'Der Code weicht auf die CPU aus und gibt eine Warnung aus, wenn weder CUDA noch Metal verfügbar ist. Dokumentiert und paketiert ist nur der GPU-Betrieb; rechnen Sie also mit einem Quellbau und testen Sie die Geschwindigkeit selbst.',
          },
          {
            q: 'Wie installiere ich candle-vllm?',
            a: 'Führen Sie `curl -sSL https://ericlbuehler.github.io/candle-vllm/install.sh | bash` aus und starten Sie mit `candle-vllm --m <model-id>`. Lesen Sie das Skript vorher; Alternativen sind Quellbau und Docker.',
          },
          {
            q: 'Wer entwickelt candle-vllm?',
            a: 'Das Projekt liegt im GitHub-Konto von Eric Buehler; die meisten Commits stammen von Guoqing Bao, der auch als Paket-Maintainer genannt ist.',
          },
          {
            q: 'Läuft candle-vllm unter Windows?',
            a: 'In den Releases gibt es kein Windows-Paket, und die README beschreibt nur Linux mit CUDA und macOS mit Metal. Eine Nutzerfrage zu Windows 11 auf GitHub war beim letzten Update dieser Seite unbeantwortet.',
          },
          {
            q: 'Hat PromptQuorum die Performance-Angaben von candle-vllm unabhängig überprüft?',
            a: 'Nein. Diese Rezension basiert auf dem eigenen GitHub-Repository und der README des Projekts, nicht auf praktischen Performance-Tests durch PromptQuorum.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        links: [
          {
            url: 'https://github.com/EricLBuehler/candle-vllm',
            title: 'EricLBuehler/candle-vllm auf GitHub',
            description: 'Das kanonische, MIT-lizenzierte Quellcode-Repository, inklusive README, unterstützter Modellliste und Installationsanweisungen.',
          },
          {
            url: 'https://github.com/huggingface/candle',
            title: 'huggingface/candle auf GitHub',
            description: 'Das zugrunde liegende Rust-Machine-Learning-Framework, auf dem candle-vllm aufbaut.',
          },
          {
            url: 'https://github.com/EricLBuehler/candle-vllm/releases',
            title: 'candle-vllm Releases',
            description: 'Release-Daten und Liste der fertigen Pakete.',
          },
          {
            url: 'https://github.com/EricLBuehler/candle-vllm/blob/master/src/main.rs',
            title: 'candle-vllm src/main.rs',
            description: 'Servercode: Bind-Adresse, CORS-Regel, Routen und Kommandozeilenoptionen.',
          },
          {
            url: 'https://github.com/EricLBuehler/mistral.rs',
            title: 'EricLBuehler/mistral.rs',
            description: 'README der als Alternative genannten Rust-Inferenz-Engine.',
          },
          {
            url: 'https://github.com/vllm-project/vllm-metal',
            title: 'vllm-project/vllm-metal',
            description: 'Von der Community gepflegtes vLLM-Plugin für Apple Silicon.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Tools zum Ausführen und Bereitstellen lokaler LLMs im Vergleich](/de/power-local-llm/local-llm-run-serve-compared): Inferenz-Engines, Laufzeiten und Gateways nebeneinander.',
          '[LMDeploy-Rezension](/de/power-local-llm/lmdeploy-review) — ein Python-basiertes LLM-Serving-Toolkit mit Quantisierung und Hochdurchsatz-Inferenz, zum Vergleich mit dem Rust-nativen candle-vllm.',
          '[Dynamo-Rezension](/de/power-local-llm/dynamo-review) — ein verteiltes Inferenz-Serving-Framework für großskalige, Multi-Node-LLM-Deployments.',
          '[LoRAX-Rezension](/de/power-local-llm/lorax-review) — ein Multi-LoRA-Adapter-Serving-Framework zum Betrieb vieler feinjustierter Varianten eines Basismodells.',
          '[Local LLM Software Directory 2026](/de/directory) — der vollständige Katalog lokaler KI-Tools, zu dem dieser Artikel gehört.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    theme: 'Overview & Reference',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-03-19',
    publishDate: '2026-09-19',
    dateModified: '2026-12-14',
    educationalLevel: 'Advanced',
    audience: 'Développeurs souhaitant un moteur de serving LLM local Rust-natif et compatible OpenAI, sur CUDA ou Apple Metal, sans dépendance à un runtime Python',
    primaryTerm: 'candle-vllm',
    title: 'candle-vllm : serveur LLM en Rust de style vLLM, sur Candle',
    seoTitle: 'candle-vllm : test du serveur vLLM en Rust sur Candle',
    intro: 'candle-vllm ([github.com/EricLBuehler/candle-vllm](https://github.com/EricLBuehler/candle-vllm)) est un moteur d\'inférence et de serving LLM gratuit, open source et Rust-natif, construit sur le framework de machine learning Candle de Hugging Face. Il propose un serveur API compatible OpenAI et vise un comportement de serving proche de vLLM, sans runtime Python. Il fonctionne à partir de la même base de code sur NVIDIA CUDA et sur Apple Metal. Ce test présente ses fonctionnalités, sa comparaison avec le projet vLLM écrit en Python dont il reprend le modèle de serving, et le public auquel il convient.',
    metaDescription: 'candle-vllm est un serveur LLM gratuit écrit en Rust sur Candle, avec une API compatible OpenAI pour CUDA sous Linux et Metal sur macOS. Limites incluses.',
    readTime: '10 min de lecture',
    targetKeywords: ['candle-vllm', 'vllm rust', 'rust vllm', 'candle llm', 'candle rust'],
    leadAnswerBlock: '**candle-vllm est un moteur d\'inférence et de serving LLM gratuit, open source et Rust-natif, construit sur le framework de machine learning Candle de Hugging Face, proposant un serveur API compatible OpenAI avec des fonctionnalités de serving façon vLLM (traitement par lots continu, gestion mémoire façon PagedAttention, prise en charge de la quantification) implémentées nativement en Rust plutôt que comme un portage Python.** Il utilise la même base de code sur NVIDIA CUDA (Linux) et Apple Metal (macOS/Apple Silicon), avec repli CPU, et prend en charge de nombreuses familles de modèles ouverts aux formats SafeTensors, GGUF, GPTQ, AWQ et autres.',
    quickAnswerTop: {
      fr: {
        question: 'Qu\'est-ce que candle-vllm et combien ça coûte ?',
        answer: 'candle-vllm est un moteur de serving LLM gratuit, open source (MIT), écrit entièrement en Rust et construit sur le framework ML Candle de Hugging Face, qui expose un serveur API compatible OpenAI pour l\'inférence locale ou auto-hébergée. Il reprend l\'approche de serving (traitement par lots continu, gestion efficace du cache KV) du projet Python vLLM, mais il s\'agit d\'une réimplémentation Rust construite de zéro, pas d\'un portage ou d\'un wrapper Python-vers-Rust.',
        bullets: [
          'Gratuit et open source sous licence MIT',
          'Serveur écrit en Rust sur le framework Candle de Hugging Face',
          'Paquets prêts pour CUDA sous Linux et Metal sur Apple Silicon ; aucun paquet Windows',
          'Points d\'accès de chat et d\'embeddings compatibles OpenAI, interface web en option',
          'Écoute par défaut sur toutes les interfaces réseau : à restreindre sur un réseau partagé',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Résumé', anchor: 'tldr' },
      { label: 'Qu\'est-ce que candle-vllm ?', anchor: 'what-is-candle-vllm' },
      { label: 'Que fait concrètement candle-vllm ?', anchor: 'what-it-does' },
      { label: 'Plateforme, tarifs et licence', anchor: 'platform-and-licensing' },
      { label: 'Installer candle-vllm', anchor: 'download-links' },
      { label: 'Vérifiez d\'abord les réglages réseau', anchor: 'network-defaults' },
      { label: 'candle-vllm vs. vLLM Python', anchor: 'vs-vllm' },
      { label: 'À qui s\'adresse candle-vllm ?', anchor: 'who-should-use' },
      { label: 'Pour quoi candle-vllm n\'est pas adapté', anchor: 'not-good-for' },
      { label: 'Erreurs courantes en évaluant candle-vllm', anchor: 'common-mistakes' },
      { label: 'Concurrents et alternatives', anchor: 'competitors' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Points clés : candle-vllm',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'candle-vllm est un moteur de serving LLM gratuit et open source (MIT), écrit nativement en Rust sur le framework Candle de Hugging Face, offrant un serveur API compatible OpenAI avec un comportement de serving façon vLLM sur NVIDIA CUDA et Apple Metal.',
          },
          {
            type: 'plain-terms',
            text: 'candle-vllm est un programme qui exécute un modèle de langage sur votre ordinateur ou votre serveur et le met à disposition d\'autres applications au format de l\'API OpenAI. Beaucoup d\'outils conçus pour cette API fonctionnent après un changement d\'URL de base. Écrit en Rust, il reprend la conception de service du projet Python vLLM sans réutiliser son code Python.',
          },
        ],
        items: [
          'candle-vllm ([github.com/EricLBuehler/candle-vllm](https://github.com/EricLBuehler/candle-vllm)) est un moteur d\'inférence et de serving gratuit, open source et Rust-natif',
          'Construit sur le framework Candle de Hugging Face ; le dépôt est celui d\'EricLBuehler et Guoqing Bao (guoqingbao) a le plus de commits',
          'Sous licence MIT, confirmé via la licence du dépôt',
          'Reprend son approche de serving — traitement par lots continu, gestion efficace du cache KV — du projet Python vLLM, citée via le papier vLLM (arxiv.org/abs/2309.06180), mais il s\'agit d\'une réimplémentation Rust construite de zéro, pas d\'un portage du code Python de vLLM',
          'Exécute un serveur API compatible OpenAI sur `http://localhost:2000` par défaut, avec une interface web intégrée optionnelle',
          'Fonctionne sur NVIDIA CUDA (Linux) et Apple Metal (macOS) ; sans GPU détecté, le code bascule sur le CPU',
          `${st.fr('candle-vllm')} étoiles GitHub`,
          `Dernière version v0.9.1 (${formatDisplayDate('2026-08-20', 'fr')}) ; dernière mise à jour du code le ${formatDisplayDate('2026-10-18', 'fr')}`,
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce test s\'appuie sur le dépôt GitHub et le README du projet lui-même. Il ne présente pas les benchmarks de vitesse de décodage auto-déclarés par le projet comme des chiffres vérifiés indépendamment, PromptQuorum n\'ayant pas réalisé ses propres tests de performance pratiques de candle-vllm.',
          },
        ],
      },
      overview: {
        id: 'what-is-candle-vllm',
        title: 'Qu\'est-ce que candle-vllm ?',
        content: '**candle-vllm est un moteur d\'inférence et de serving LLM gratuit et open source, écrit entièrement en Rust, construit sur le framework de machine learning Candle de Hugging Face plutôt qu\'en Python.** Son code source est sur GitHub, dans le compte d\'EricLBuehler.',
        items: [
          'Type de produit : un moteur de serving / serveur API que vous exécutez vous-même, pas un service hébergé ni une application de chat de bureau',
          'Développeurs : Eric Buehler (propriétaire du dépôt et titulaire de la licence) et Guoqing Bao (le plus de commits, désigné mainteneur du paquet)',
          'Framework sous-jacent : Candle, le framework de machine learning Rust-natif de Hugging Face — candle-vllm est construit dessus, ce n\'est ni un fork ni un renommage de Candle lui-même',
          'Licence : MIT',
          'Financement : aucune levée de fonds, investisseur ou soutien commercial n\'a été identifié pour ce test — à considérer comme un projet open source communautaire maintenu de façon indépendante',
          `Échelle : ${st.fr('candle-vllm')} étoiles GitHub et moins de 100 forks`,
        ],
        note: 'candle-vllm est l\'un des nombreux projets d\'inférence basés sur Rust construits sur Candle ; vérifiez que vous consultez bien github.com/EricLBuehler/candle-vllm, car Candle héberge lui-même plusieurs projets d\'exemple et dérivés de serving dans l\'écosystème plus large de Hugging Face.',
      },
      whatItDoes: {
        id: 'what-it-does',
        title: 'Que fait concrètement candle-vllm ?',
        content: '**candle-vllm charge un LLM ouvert et le sert via une API HTTP compatible OpenAI, en appliquant des optimisations de serving proches dans l\'esprit du projet Python vLLM — traitement par lots continu, gestion mémoire efficace du cache d\'attention et prise en charge de la quantification — implémentées nativement en Rust.**',
        items: [
          'Serveur API compatible OpenAI : écoute par défaut sur `http://localhost:2000`, si bien que les clients conçus pour le format de l\'API OpenAI peuvent souvent s\'y connecter avec un simple changement d\'URL de base',
          'Interface web intégrée en option : ajoutez `--ui-server` ; elle écoute sur le port de l\'API moins un (1999 si l\'API est sur 2000)',
          'Large prise en charge de familles de modèles selon le README : Qwen, Llama, Mistral, Phi3/Phi4, DeepSeek (y compris V3/R1), GLM, Yi, StableLM, Gemma, QwQ et des modèles vision-langage',
          'Formats de modèles pris en charge selon la documentation du projet : SafeTensors, GGUF, GPTQ, AWQ, Marlin, MXFP4 et NVFP4',
          'Fonctionnalités de performance décrites dans le README : Flash Attention, une option de backend FlashInfer, CUDA Graphs, traitement par lots continu et mise en cache de préfixe (réutilisation du cache KV entre requêtes)',
          'Fonctionnalité d\'efficacité mémoire : compression du cache KV « TurboQuant », que le README décrit comme permettant une extension substantielle de la longueur de contexte via des variantes de quantification du cache sur 2 à 4 bits',
          'Multi-GPU et multi-nœud : inférence en parallélisme de tenseurs (le nombre de GPU doit être une puissance de 2 selon le README) et coordination multi-nœud par TCP sans MPI',
          'Intégration d\'outils : prise en charge documentée du Model Context Protocol (MCP) et des appels de fonction/outils compatibles OpenAI',
          'Points d\'accès enregistrés par le serveur : `/v1/chat/completions`, `/v1/models` et `/v1/embeddings` ; le code du serveur ne montre pas d\'ancienne route `/v1/completions`',
          'Décodage spéculatif pour les modèles Qwen3.5, 3.6 et 3.8 : MTP et DFlash2. DFlash2 a été ajouté après la version v0.9.1 et demande donc une compilation depuis les sources',
        ],
        note: 'Ce test ne présente pas les chiffres de tokens par seconde auto-déclarés de candle-vllm comme des benchmarks vérifiés, car ils dépendent fortement de la taille du modèle, de la quantification et du matériel, et PromptQuorum ne les a pas reproduits de façon indépendante. Consultez le dépôt GitHub du projet pour des chiffres actuels et spécifiques au matériel avant de vous y fier.',
      },
      platformLicensing: {
        id: 'platform-and-licensing',
        itemHeadings: true,
        title: 'Plateforme, tarifs et licence',
        columns: ['Aspect', 'Ce que déclare candle-vllm'],
        rows: [
          {
            Aspect: 'Plateforme',
            'Ce que déclare candle-vllm': 'Processus serveur ou bibliothèque Rust. CUDA 11/12/13 sous Linux, Metal sur Apple Silicon ; repli CPU dans le code, sans paquet CPU prêt.',
          },
          {
            Aspect: 'Coût',
            'Ce que déclare candle-vllm': 'Gratuit et open source, sans palier payant. Vous fournissez votre propre puissance de calcul et téléchargez séparément les poids de modèles ouverts (ex. depuis Hugging Face).',
          },
          { Aspect: 'Licence', 'Ce que déclare candle-vllm': 'Licence MIT.' },
          {
            Aspect: 'Méthode d\'installation',
            'Ce que déclare candle-vllm': 'Script shell en une ligne (DEB ou binaire), `cargo install` depuis les sources avec CUDA ou Metal, ou build Docker.',
          },
          {
            Aspect: 'Windows',
            'Ce que déclare candle-vllm': 'Aucun paquet Windows dans les releases, et le README ne décrit aucune installation Windows.',
          },
          {
            Aspect: 'État des versions',
            'Ce que déclare candle-vllm': `v0.9.1 (${formatDisplayDate('2026-08-20', 'fr')}) ; dernière mise à jour du code le ${formatDisplayDate('2026-10-18', 'fr')}.`,
          },
        ],
        note: 'Vérifiez la méthode d\'installation actuellement recommandée et la compatibilité CUDA/pilote sur [github.com/EricLBuehler/candle-vllm](https://github.com/EricLBuehler/candle-vllm) avant d\'exécuter une commande, car les instructions d\'installation et les versions CUDA prises en charge peuvent changer d\'une version à l\'autre.',
      },
      downloadLinks: {
        id: 'download-links',
        title: 'Installer candle-vllm',
        content: '**candle-vllm s\'installe gratuitement via un script shell, cargo (compilation depuis les sources) ou Docker, et son code source est sur GitHub.**',
        rows: [
          {
            Source: 'Dépôt GitHub (code source, MIT)',
            Link: '[github.com/EricLBuehler/candle-vllm](https://github.com/EricLBuehler/candle-vllm)',
          },
          {
            Source: 'Paquets prêts (DEB et archives Linux, archive macOS)',
            Link: '[GitHub Releases](https://github.com/EricLBuehler/candle-vllm/releases)',
          },
          {
            Source: 'Framework Candle (framework ML sous-jacent)',
            Link: '[github.com/huggingface/candle](https://github.com/huggingface/candle)',
          },
          {
            Source: 'Fiche du Local LLM Software Directory',
            Link: '[Local LLM Software Directory](/fr/directory)',
          },
        ],
        columns: ['Source', 'Link'],
        note: 'Le script d\'installation choisit le paquet selon le GPU. Les builds CUDA 12.6 exigent le pilote NVIDIA 525.60.13 ou plus récent, les builds CUDA 13.0 (sm90 et au-delà) le 580.65.06 ou plus récent. Sous Linux sans GPU NVIDIA, le script s\'arrête sauf si vous indiquez la plateforme. Il n\'y a pas d\'installateur graphique.',
      },
      networkDefaults: {
        id: 'network-defaults',
        title: 'Vérifiez d\'abord les réglages réseau',
        content: '**Par défaut, candle-vllm écoute sur `0.0.0.0`, c\'est-à-dire sur toutes les interfaces réseau de la machine et pas seulement en local.** Les points suivants viennent de la lecture du code du serveur.',
        items: [
          'L\'adresse d\'écoute par défaut est `0.0.0.0`, port 2000',
          'Le code du serveur ne montre aucune vérification de clé API sur ses points d\'accès',
          'La règle CORS accepte les requêtes de toute origine web',
        ],
        note: 'Pour un usage sur une seule machine, lancez-le avec `--h 127.0.0.1`. Pour un accès réseau, placez-le derrière un pare-feu ou un proxy inverse avec authentification. L\'interface web optionnelle (`--ui-server`) écoute même alors sur `0.0.0.0` : bloquez son port sur un réseau partagé.',
      },
      vsVllm: {
        id: 'vs-vllm',
        title: 'candle-vllm vs. vLLM Python',
        content: '**candle-vllm n\'est ni un fork ni un portage du projet Python vLLM original — c\'est une implémentation Rust distincte, construite de zéro, qui suit une conception de serving similaire (traitement par lots continu, gestion efficace du cache KV) et cite le papier vLLM comme référence.**',
        columns: ['Facteur', 'candle-vllm', 'vLLM Python'],
        rows: [
          {
            Facteur: 'Langage/runtime',
            'candle-vllm': 'Rust, aucun runtime Python nécessaire pour exécuter le serveur',
            'vLLM Python': 'Python, nécessite un environnement Python',
          },
          {
            Facteur: 'Framework sous-jacent',
            'candle-vllm': 'Hugging Face Candle (framework ML Rust)',
            'vLLM Python': 'PyTorch',
          },
          {
            Facteur: 'Compatibilité API',
            'candle-vllm': 'API HTTP compatible OpenAI',
            'vLLM Python': 'API HTTP compatible OpenAI',
          },
          {
            Facteur: 'Prise en charge des plateformes',
            'candle-vllm': 'CUDA, Apple Metal, CPU — même base de code',
            'vLLM Python': 'CUDA, ROCm et autres ; Apple Silicon via le plugin communautaire vllm-metal',
          },
          {
            Facteur: 'Maturité de l\'écosystème',
            'candle-vllm': `Communauté plus petite (${st.fr('candle-vllm')} étoiles)`,
            'vLLM Python': 'Vaste, largement déployé en production dans des stacks de serving LLM',
          },
        ],
        itemHeadings: true,
        note: 'Cette comparaison reflète la documentation propre à chaque projet, pas un benchmarking indépendant de PromptQuorum. Vérifiez la parité de fonctionnalités et les performances actuelles directement auprès de chaque projet avant de choisir.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui s\'adresse candle-vllm ?',
        content: 'candle-vllm convient aux développeurs qui veulent un moteur de serving local compatible OpenAI sans dépendance Python, et qui valorisent le fait d\'exécuter la même base de code sur CUDA et Apple Metal.',
        subsections: [
          {
            title: 'Utilisez candle-vllm si vous',
            list: [
              'souhaitez éviter une dépendance à un runtime Python dans votre couche de serving d\'inférence, pour des raisons de simplicité de déploiement ou de compilation native',
              'devez exécuter la même base de code de serving à la fois sur un serveur NVIDIA CUDA et sur un Mac Apple Silicon',
              'êtes à l\'aise avec l\'outillage Rust (cargo) ou des binaires/images Docker précompilés plutôt qu\'un paquet Python installé via pip',
              'voulez un comportement de serving façon vLLM (traitement par lots continu, réutilisation du cache KV) sans adopter la stack Python vLLM complète',
              'avez besoin d\'une large prise en charge de formats de quantification (GGUF, GPTQ, AWQ, Marlin, MXFP4, NVFP4) dans un seul moteur de serving',
            ],
          },
          {
            title: 'Regardez ailleurs si vous',
            list: [
              'avez besoin de l\'écosystème le plus vaste et le plus mature et du plus large soutien communautaire — vLLM Python compte nettement plus de déploiements en production et d\'intégrations tierces',
              'voulez un installateur graphique sans terminal — candle-vllm est un composant serveur/API configuré en ligne de commande ou via Docker',
              'dépendez d\'une intégration ou d\'un plugin spécifique à vLLM Python sans équivalent Rust/candle-vllm',
              'avez besoin de chiffres de débit vérifiés indépendamment et spécifiques au matériel avant de vous engager — ce test ne présente pas les benchmarks auto-déclarés du projet comme des chiffres confirmés',
            ],
          },
        ],
      },
      notGoodFor: {
        id: 'not-good-for',
        title: 'Pour quoi candle-vllm n\'est pas adapté',
        content: '**candle-vllm n\'est pas un bon choix si vous avez besoin du plus vaste écosystème d\'intégrations existant, d\'un installateur graphique sans terminal, ou de chiffres de performance vérifiés indépendamment avant de vous engager.**',
        items: [
          'Pas l\'écosystème le plus mature — vLLM Python dispose d\'une communauté bien plus large, de plus d\'intégrations tierces et de plus de retours en production au moment de ce test',
          'Pas d\'installation graphique ou en un clic — c\'est un composant serveur/API configuré via un script shell, une compilation cargo ou Docker',
          'Pas un remplacement direct pour chaque plugin ou workflow spécifique à vLLM Python — certains outils construits spécifiquement autour des mécanismes internes de vLLM Python n\'ont pas d\'équivalent Rust direct ici',
          'Pas benchmarké de façon indépendante par PromptQuorum — ce test ne confirme pas les chiffres de vitesse de décodage auto-déclarés du projet par ses propres tests pratiques',
          'Aucune levée de fonds ou société vérifiable pour ce test — à considérer comme un projet maintenu de façon indépendante et soutenu par la communauté',
          'Aucun paquet Windows prêt à l\'emploi ; sous Windows, regardez un autre serveur',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erreurs courantes en évaluant candle-vllm',
        content: 'La plupart des confusions autour de candle-vllm viennent de l\'hypothèse qu\'il s\'agit d\'un portage Python-vers-Rust de vLLM, ou de l\'hypothèse qu\'il est écrit en Python à cause du « vllm » dans son nom.',
        subsections: [
          {
            title: 'Erreur 1 : penser que candle-vllm est un portage Rust du vLLM Python',
            content: 'C\'est une implémentation Rust distincte, construite de zéro sur le framework Candle, qui suit une conception de serving similaire et cite le papier vLLM comme référence — elle ne réutilise ni n\'encapsule le code Python de vLLM.',
          },
          {
            title: 'Erreur 2 : penser qu\'il est écrit en Python',
            content: 'Le nom contient « vllm », mais l\'intégralité du serveur est écrite en Rust sur le framework Candle de Hugging Face. Aucun runtime Python n\'est requis pour l\'exécuter.',
          },
          {
            title: 'Erreur 3 : traiter les chiffres de débit auto-déclarés comme vérifiés de façon indépendante',
            content: 'Le README du projet indique des chiffres de vitesse de décodage pour des modèles et matériels spécifiques. Ce test ne les présente pas comme des benchmarks confirmés par PromptQuorum — vérifiez les chiffres actuels sur un matériel correspondant à votre propre configuration.',
          },
          {
            title: 'Erreur 4 : confondre candle-vllm avec le framework Candle lui-même',
            content: 'Candle est le framework ML généraliste en Rust de Hugging Face et ne fournit pas de serveur d\'API comme ce projet ; candle-vllm est un moteur de service distinct construit dessus (il s\'appuie actuellement sur un fork de Candle maintenu sous guoqingbao).',
          },
        ],
      },
      competitors: {
        id: 'competitors',
        title: 'Concurrents et alternatives',
        content: '**Parmi les moteurs d\'inférence et de serving LLM locaux, candle-vllm se compare surtout à d\'autres plateformes de serving auto-hébergées et compatibles OpenAI — son principal différenciateur est d\'être Rust-natif plutôt que basé sur Python, avec une prise en charge native d\'Apple Metal en plus de CUDA.**',
        rows: [
          {
            Tool: 'vLLM',
            'Le plus connu pour': 'Le moteur de service Python dont candle-vllm suit la conception',
            Link: '[vLLM expliqué](/fr/power-local-llm/vllm-explained)',
          },
          {
            Tool: 'mistral.rs',
            'Le plus connu pour': 'Moteur Rust avec serveur compatible OpenAI ; macOS, Linux et Windows',
            Link: '[github.com/EricLBuehler/mistral.rs](https://github.com/EricLBuehler/mistral.rs)',
          },
          {
            Tool: 'LMDeploy',
            'Le plus connu pour': 'Boîte à outils de serving LLM en Python de l\'équipe InternLM, avec quantification et inférence à haut débit',
            Link: '[Test de LMDeploy](/fr/power-local-llm/lmdeploy-review)',
          },
          {
            Tool: 'NVIDIA Dynamo',
            'Le plus connu pour': 'Framework de serving d\'inférence distribué pour déploiements LLM multi-nœuds à grande échelle',
            Link: '[Test de Dynamo](/fr/power-local-llm/dynamo-review)',
          },
          {
            Tool: 'LoRAX',
            'Le plus connu pour': 'Framework de serving multi-adaptateurs LoRA pour variantes fine-tunées d\'un modèle de base',
            Link: '[Test de LoRAX](/fr/power-local-llm/lorax-review)',
          },
        ],
        columns: ['Tool', 'Le plus connu pour', 'Link'],
        note: 'Cette liste reflète des outils couramment comparés à candle-vllm dans le segment des moteurs d\'inférence/serving, pas un classement indépendant de PromptQuorum — vérifiez les fonctionnalités actuelles de chaque outil avant de choisir.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Existe-t-il un vLLM écrit en Rust ?',
            a: 'Le projet vLLM lui-même est en Python. candle-vllm est un serveur Rust indépendant qui suit sa conception, avec batching continu et PagedAttention, et cite l\'article de vLLM.',
          },
          {
            q: 'candle-vllm et Candle, est-ce la même chose ?',
            a: 'Non. Candle est le framework de machine learning en Rust de Hugging Face ; candle-vllm est un serveur LLM construit dessus, que le README de Candle cite comme projet externe.',
          },
          {
            q: 'candle-vllm fonctionne-t-il sans GPU ?',
            a: 'Le code bascule sur le CPU avec un avertissement si ni CUDA ni Metal ne sont disponibles. Seul l\'usage GPU est documenté et empaqueté : prévoyez une compilation et testez vous-même la vitesse.',
          },
          {
            q: 'Comment installer candle-vllm ?',
            a: 'Exécutez `curl -sSL https://ericlbuehler.github.io/candle-vllm/install.sh | bash`, puis lancez `candle-vllm --m <model-id>`. Lisez le script avant ; sinon compilez depuis les sources ou utilisez Docker.',
          },
          {
            q: 'Qui développe candle-vllm ?',
            a: 'Le projet est hébergé sur le compte GitHub d\'Eric Buehler ; Guoqing Bao a le plus de commits et il est désigné mainteneur du paquet.',
          },
          {
            q: 'candle-vllm fonctionne-t-il sous Windows ?',
            a: 'Les releases ne contiennent aucun paquet Windows et le README ne documente que Linux avec CUDA et macOS avec Metal. Une question d\'utilisateur sur Windows 11 sur GitHub était sans réponse lors de la dernière mise à jour de cette page.',
          },
          {
            q: 'PromptQuorum a-t-il vérifié de façon indépendante les affirmations de performance de candle-vllm ?',
            a: 'Non. Ce test s\'appuie sur le dépôt GitHub et le README du projet lui-même, pas sur des tests de performance pratiques réalisés par PromptQuorum.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        links: [
          {
            url: 'https://github.com/EricLBuehler/candle-vllm',
            title: 'EricLBuehler/candle-vllm sur GitHub',
            description: 'Le dépôt de code source canonique, sous licence MIT, incluant le README, la liste des modèles pris en charge et les instructions d\'installation.',
          },
          {
            url: 'https://github.com/huggingface/candle',
            title: 'huggingface/candle sur GitHub',
            description: 'Le framework de machine learning Rust sous-jacent sur lequel candle-vllm est construit.',
          },
          {
            url: 'https://github.com/EricLBuehler/candle-vllm/releases',
            title: 'candle-vllm Releases',
            description: 'Dates des versions et liste des paquets prêts.',
          },
          {
            url: 'https://github.com/EricLBuehler/candle-vllm/blob/master/src/main.rs',
            title: 'candle-vllm src/main.rs',
            description: 'Code du serveur : adresse d\'écoute, règle CORS, routes et options.',
          },
          {
            url: 'https://github.com/EricLBuehler/mistral.rs',
            title: 'EricLBuehler/mistral.rs',
            description: 'README du moteur d\'inférence Rust cité comme alternative.',
          },
          {
            url: 'https://github.com/vllm-project/vllm-metal',
            title: 'vllm-project/vllm-metal',
            description: 'Plugin vLLM communautaire pour Apple Silicon.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Comparatif des outils pour exécuter et servir des LLM en local](/fr/power-local-llm/local-llm-run-serve-compared) : moteurs d\'inférence, runtimes et passerelles côte à côte.',
          '[Test de LMDeploy](/fr/power-local-llm/lmdeploy-review) — une boîte à outils de serving LLM en Python avec quantification et inférence à haut débit, à comparer avec candle-vllm, Rust-natif.',
          '[Test de Dynamo](/fr/power-local-llm/dynamo-review) — un framework de serving d\'inférence distribué pour des déploiements LLM multi-nœuds à grande échelle.',
          '[Test de LoRAX](/fr/power-local-llm/lorax-review) — un framework de serving multi-adaptateurs LoRA pour exécuter de nombreuses variantes fine-tunées depuis un modèle de base.',
          '[Local LLM Software Directory 2026](/fr/directory) — le catalogue complet des outils d\'IA locale auquel appartient cet article.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    theme: 'Overview & Reference',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-03-19',
    publishDate: '2026-09-19',
    dateModified: '2026-12-14',
    educationalLevel: 'Advanced',
    audience: 'Pythonランタイムに依存せず、CUDAまたはApple Metal上でRustネイティブかつOpenAI互換のローカルLLMサービングエンジンを求める開発者',
    primaryTerm: 'candle-vllm',
    title: 'candle-vllmレビュー: Candle上のRust製vLLM方式LLMサーバー',
    seoTitle: 'candle-vllm: Candle製Rust LLMサーバー',
    intro: 'candle-vllm（[github.com/EricLBuehler/candle-vllm](https://github.com/EricLBuehler/candle-vllm)）は、Hugging FaceのCandle機械学習フレームワーク上に構築された、無料でオープンソースのRustネイティブLLM推論・サービングエンジンです。OpenAI互換のAPIサーバーを提供し、Pythonランタイムなしでvllm的なサービング挙動を目指しています。同じコードベースでNVIDIA CUDAとApple Metalの両方で動作します。このレビューでは、その機能、サービングモデルの元になったPython製vLLMプロジェクトとの比較、そしてどのような人に向いているかを解説します。',
    metaDescription: 'candle-vllmはRustのCandle上で作られた無料のLLMサーバーです。LinuxのCUDAとmacOSのMetalでOpenAI互換APIを提供します。導入方法と制限を解説。',
    readTime: '10分で読める',
    targetKeywords: ['candle-vllm', 'candle rust', 'rust candle', 'vllm rust', 'candle llm'],
    leadAnswerBlock: '**candle-vllmは、Hugging FaceのCandle機械学習フレームワーク上に構築された、無料・オープンソースのRustネイティブLLM推論・サービングエンジンであり、Pythonへの移植ではなくRustでネイティブに実装されたvLLM的なサービング機能（継続的バッチ処理、PagedAttention的なメモリ管理、量子化サポート）を備えたOpenAI互換のAPIサーバーを提供します。** NVIDIA CUDA（Linux）とApple Metal（macOS/Apple Silicon）で同じコードベースを実行し、CPUフォールバックも備え、SafeTensors、GGUF、GPTQ、AWQなど幅広い形式のオープンモデルファミリーをサポートします。',
    quickAnswerTop: {
      ja: {
        question: 'candle-vllmとは何ですか？費用はいくらですか？',
        answer: 'candle-vllmは、Hugging FaceのCandle MLフレームワーク上に構築された、完全にRustで書かれた無料・オープンソース（MIT）のLLMサービングエンジンで、ローカルまたはセルフホスト推論用にOpenAI互換のAPIサーバーを公開します。サービング設計（継続的バッチ処理、効率的なKVキャッシュ処理）はPython製vLLMプロジェクトのアプローチを踏襲していますが、Pythonからの移植やラッパーではなく、ゼロから構築されたRustの再実装です。',
        bullets: [
          'MITライセンスの無料オープンソース',
          'Hugging FaceのCandleフレームワーク上にRustで書かれたサーバー',
          'LinuxのCUDAとApple SiliconのMetal向けビルド済みパッケージあり。Windows向けはなし',
          'OpenAI互換のチャットと埋め込みのエンドポイント、任意のWeb UI',
          '初期設定では全ネットワークインターフェースで待ち受けるため、共有ネットワークでは制限が必要',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '重要ポイント', anchor: 'tldr' },
      { label: 'candle-vllmとは？', anchor: 'what-is-candle-vllm' },
      { label: 'candle-vllmは実際に何をするのか？', anchor: 'what-it-does' },
      { label: 'プラットフォーム、価格、ライセンス', anchor: 'platform-and-licensing' },
      { label: 'candle-vllmをインストールする', anchor: 'download-links' },
      { label: 'まずネットワークの初期設定を確認', anchor: 'network-defaults' },
      { label: 'candle-vllm vs. Python版vLLM', anchor: 'vs-vllm' },
      { label: 'candle-vllmはどんな人向けか？', anchor: 'who-should-use' },
      { label: 'candle-vllmが向いていないケース', anchor: 'not-good-for' },
      { label: 'candle-vllm評価時のよくある誤解', anchor: 'common-mistakes' },
      { label: '競合と代替ツール', anchor: 'competitors' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '重要ポイント: candle-vllm',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'candle-vllmは、Hugging FaceのCandleフレームワーク上でネイティブにRustで書かれた無料・オープンソース（MIT）のLLMサービングエンジンで、NVIDIA CUDAとApple Metalの両方でvLLM的なサービング挙動を持つOpenAI互換APIサーバーを提供します。',
          },
          {
            type: 'plain-terms',
            text: 'candle-vllmは、AIの言語モデルを自分のパソコンやサーバーで動かし、OpenAIのAPIと同じ形式で他のアプリから使えるようにするプログラムです。そのAPI向けのツールの多くは、接続先のベースURLを変えれば利用できます。Rustで書かれており、Python版vLLMのサービング設計を取り入れていますが、Pythonのコードは使っていません。',
          },
        ],
        items: [
          'candle-vllm（[github.com/EricLBuehler/candle-vllm](https://github.com/EricLBuehler/candle-vllm)）は無料・オープンソースのRustネイティブ推論・サービングエンジン',
          'Hugging FaceのCandle上に構築。リポジトリはEricLBuehlerのもので、コミット数が最も多いのはGuoqing Bao（guoqingbao）',
          'リポジトリのライセンス表記で確認済みのMITライセンス',
          'サービング手法（継続的バッチ処理、効率的なKVキャッシュ処理）はPython製vLLMプロジェクトから、vLLM論文（arxiv.org/abs/2309.06180）を引用する形で踏襲しているが、vLLMのPythonコードの移植ではなく、ゼロから構築されたRustの再実装',
          'デフォルトで`http://localhost:2000`上でOpenAI互換のAPIサーバーを実行し、オプションで組み込みWeb UIあり',
          'NVIDIA CUDA（Linux）とApple Metal（macOS）で動作。GPUが見つからない場合はCPUに切り替わる実装',
          `GitHubスター数 ${st.ja('candle-vllm')}`,
          `最新リリースはv0.9.1（${formatDisplayDate('2026-08-20', 'ja')}）。コードの最終更新は${formatDisplayDate('2026-10-18', 'ja')}`,
        ],
        callouts: [
          {
            type: 'note',
            text: 'このレビューはプロジェクト自身のGitHubリポジトリとREADMEに基づいています。PromptQuorumはcandle-vllm自体のハンズオン性能テストを行っていないため、プロジェクトが自己申告するデコード速度のベンチマークを独立検証済みの数値として扱ってはいません。',
          },
        ],
      },
      overview: {
        id: 'what-is-candle-vllm',
        title: 'candle-vllmとは？',
        content: '**candle-vllmは、Pythonではなく完全にRustで書かれ、Hugging FaceのCandle機械学習フレームワーク上に構築された、無料・オープンソースのLLM推論・サービングエンジンです。** ソースコードはGitHubのEricLBuehlerのアカウントで公開されています。',
        items: [
          '製品タイプ: 自分で実行するサービングエンジン/APIサーバーであり、ホスト型サービスやデスクトップチャットアプリではない',
          '開発者: Eric Buehler（リポジトリ所有者でライセンスの著作権者）とGuoqing Bao（コミット数が最多でパッケージのメンテナーとして記載）',
          '基盤フレームワーク: Hugging FaceのRustネイティブ機械学習フレームワークであるCandle — candle-vllmはその上に構築されているが、Candle自体のフォークやリネームではない',
          'ライセンス: MIT',
          '資金調達: 本レビューでは資金調達ラウンド、投資家、商業的な後ろ盾は確認できず — 独立して維持されているコミュニティ主導のオープンソースプロジェクトとして扱う',
          `規模: GitHubスター${st.ja('candle-vllm')}、フォークは100未満`,
        ],
        note: 'candle-vllmはCandle上に構築された複数のRustベース推論プロジェクトの1つです。Candle自体は、Hugging Faceのより広いエコシステム内で複数のサンプル・派生サービングプロジェクトをホストしているため、特にgithub.com/EricLBuehler/candle-vllmを見ていることを確認してください。',
      },
      whatItDoes: {
        id: 'what-it-does',
        title: 'candle-vllmは実際に何をするのか？',
        content: '**candle-vllmはオープンなLLMをロードし、OpenAI互換のHTTP API経由で提供します。継続的バッチ処理、アテンションキャッシュの効率的なメモリ管理、量子化サポートなど、Python製vLLMプロジェクトと精神的には近いサービング最適化を、Rustでネイティブに実装しています。**',
        items: [
          'OpenAI互換APIサーバー: デフォルトで`http://localhost:2000`をリッスンするため、OpenAI API形式向けに構築されたクライアントは、ベースURLの変更だけで接続できることが多い',
          '任意の内蔵Web UI: `--ui-server`を付けて起動。APIポートより1小さいポートで待ち受け（APIが2000なら1999）',
          'READMEによる幅広いモデルファミリー対応: Qwen、Llama、Mistral、Phi3/Phi4、DeepSeek（V3/R1を含む）、GLM、Yi、StableLM、Gemma、QwQ、および視覚言語モデル',
          'プロジェクトドキュメントによるモデル形式対応: SafeTensors、GGUF、GPTQ、AWQ、Marlin、MXFP4、NVFP4',
          'READMEに記載されている性能関連機能: Flash Attention、FlashInferバックエンドオプション、CUDA Graphs、継続的バッチ処理、プレフィックスキャッシング（リクエスト間でのKVキャッシュ再利用）',
          'メモリ効率化機能: 「TurboQuant」によるKVキャッシュ圧縮。READMEでは2〜4ビットのキャッシュ量子化バリアントにより、コンテキスト長を大幅に拡張できるとされている',
          'マルチGPUとマルチノード: テンソル並列推論（READMEによるとGPU数は2の累乗）と、MPIを使わないTCPベースのノード間連携',
          'ツール連携: Model Context Protocol（MCP）対応とOpenAI互換のツール/関数呼び出しがドキュメント化されている',
          'サーバーが登録するエンドポイントは`/v1/chat/completions`、`/v1/models`、`/v1/embeddings`。旧形式の`/v1/completions`はサーバーのコードに見当たりません',
          'Qwen3.5、3.6、3.8系モデルの投機的デコード: MTPとDFlash2。DFlash2はv0.9.1の後に追加されたため、ソースからのビルドが必要',
        ],
        note: 'このレビューでは、candle-vllmが自己申告するトークン毎秒の数値を検証済みベンチマークとしては扱っていません。これらの数値はモデルサイズ、量子化、ハードウェアに大きく依存し、PromptQuorumは独立して再現していないためです。数値を利用する前に、プロジェクトのGitHubリポジトリで最新かつハードウェア固有の数値を確認してください。',
      },
      platformLicensing: {
        id: 'platform-and-licensing',
        itemHeadings: true,
        title: 'プラットフォーム、価格、ライセンス',
        columns: ['項目', 'candle-vllmの記載内容'],
        rows: [
          {
            '項目': 'プラットフォーム',
            'candle-vllmの記載内容': 'サーバープロセスまたはRustライブラリ。LinuxはCUDA 11/12/13、Apple SiliconはMetal。CPUへの切り替えはコード内にありますが、CPU専用パッケージはありません。',
          },
          {
            '項目': '費用',
            'candle-vllmの記載内容': '無料・オープンソースで、有料プランなし。計算資源は自分で用意し、オープンモデルの重みは別途ダウンロードする（例: Hugging Faceから）。',
          },
          { '項目': 'ライセンス', 'candle-vllmの記載内容': 'MITライセンス。' },
          {
            '項目': 'インストール方法',
            'candle-vllmの記載内容': '1行のシェルスクリプト（DEBまたはバイナリ）、CUDAかMetalを指定した`cargo install`、またはDockerビルド。',
          },
          { '項目': 'Windows', 'candle-vllmの記載内容': 'リリースにWindows向けパッケージはなく、READMEにもWindowsの手順はありません。' },
          {
            '項目': 'リリース状況',
            'candle-vllmの記載内容': `v0.9.1（${formatDisplayDate('2026-08-20', 'ja')}）。コードの最終更新は${formatDisplayDate('2026-10-18', 'ja')}。`,
          },
        ],
        note: 'コマンドを実行する前に、[github.com/EricLBuehler/candle-vllm](https://github.com/EricLBuehler/candle-vllm)で現在推奨されているインストール方法とCUDA/ドライバの互換性を確認してください。インストール手順や対応CUDAバージョンはリリースごとに変わる可能性があります。',
      },
      downloadLinks: {
        id: 'download-links',
        title: 'candle-vllmをインストールする',
        content: '**candle-vllmは、シェルスクリプト、cargo（ソースビルド）、またはDockerで無料でインストールでき、ソースコードはGitHub上にあります。**',
        rows: [
          {
            'ソース': 'GitHubリポジトリ（ソースコード、MIT）',
            Link: '[github.com/EricLBuehler/candle-vllm](https://github.com/EricLBuehler/candle-vllm)',
          },
          {
            'ソース': 'ビルド済みパッケージ（LinuxのDEBとアーカイブ、macOSのアーカイブ）',
            Link: '[GitHub Releases](https://github.com/EricLBuehler/candle-vllm/releases)',
          },
          {
            'ソース': 'Candleフレームワーク（基盤となるMLフレームワーク）',
            Link: '[github.com/huggingface/candle](https://github.com/huggingface/candle)',
          },
          {
            'ソース': 'Local LLM Software Directoryの掲載ページ',
            Link: '[Local LLM Software Directory](/ja/directory)',
          },
        ],
        columns: ['ソース', 'Link'],
        note: 'インストールスクリプトはGPUに合ったパッケージを選びます。CUDA 12.6版はNVIDIAドライバー525.60.13以上、CUDA 13.0版（sm90以降）は580.65.06以上が必要です。NVIDIA GPUのないLinuxでは、プラットフォームを手動指定しない限り停止します。GUIインストーラーはありません。',
      },
      networkDefaults: {
        id: 'network-defaults',
        title: 'まずネットワークの初期設定を確認',
        content: '**candle-vllmは初期設定で`0.0.0.0`、つまり自分のPC内だけでなくマシンの全ネットワークインターフェースで待ち受けます。** 以下はサーバーのソースコードを読んで確認した内容です。',
        items: [
          '待ち受けアドレスの初期値は`0.0.0.0`、ポートは2000',
          'サーバーのコードにはエンドポイントのAPIキー確認が見当たりません',
          'CORS設定はあらゆるWebオリジンからのリクエストを受け付けます',
        ],
        note: '1台だけで使う場合は`--h 127.0.0.1`を付けて起動してください。ネットワーク越しに使う場合は、ファイアウォールか認証付きリバースプロキシの内側に置いてください。任意のWeb UI（`--ui-server`）はその場合も`0.0.0.0`で待ち受けるため、共有ネットワークではそのポートを遮断してください。',
      },
      vsVllm: {
        id: 'vs-vllm',
        title: 'candle-vllm vs. Python版vLLM',
        content: '**candle-vllmは、オリジナルのPython製vLLMプロジェクトのフォークや移植ではありません。継続的バッチ処理や効率的なKVキャッシュ管理といった類似のサービング設計に従い、vLLM論文を参照アプローチとして引用する、独立してゼロから構築されたRust実装です。**',
        columns: ['要素', 'candle-vllm', 'Python版vLLM'],
        rows: [
          {
            '要素': '言語/ランタイム',
            'candle-vllm': 'Rust、サーバー実行にPythonランタイムは不要',
            'Python版vLLM': 'Python、Python環境が必要',
          },
          {
            '要素': '基盤フレームワーク',
            'candle-vllm': 'Hugging Face Candle（Rust製MLフレームワーク）',
            'Python版vLLM': 'PyTorch',
          },
          { '要素': 'API互換性', 'candle-vllm': 'OpenAI互換HTTP API', 'Python版vLLM': 'OpenAI互換HTTP API' },
          {
            '要素': 'プラットフォーム対応',
            'candle-vllm': 'CUDA、Apple Metal、CPU — 同一コードベース',
            'Python版vLLM': 'CUDA、ROCmなど。Apple Siliconはコミュニティ管理のvllm-metalプラグイン経由',
          },
          {
            '要素': 'エコシステムの成熟度',
            'candle-vllm': `小規模なコミュニティ（スター${st.ja('candle-vllm')}）`,
            'Python版vLLM': '大規模で、LLMサービングスタックの本番環境に広く導入済み',
          },
        ],
        itemHeadings: true,
        note: 'この比較は各プロジェクト自身のドキュメントを反映したものであり、PromptQuorumによる独立したベンチマークではありません。選択前に、各プロジェクトで最新の機能パリティと性能を直接確認してください。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'candle-vllmはどんな人向けか？',
        content: 'candle-vllmは、Python依存のないOpenAI互換ローカルサービングエンジンを求め、CUDAとApple Metalで同一コードベースを実行できることに価値を見出す開発者に向いています。',
        subsections: [
          {
            title: '次のような場合にcandle-vllmを使う',
            list: [
              'デプロイの簡潔さやネイティブコンパイルの観点から、推論サービング層にPythonランタイム依存を持ちたくない場合',
              'NVIDIA CUDAサーバーとApple SiliconのMacの両方で、同一のサービングコードベースを実行する必要がある場合',
              'pipでインストールするPythonパッケージではなく、Rustツール（cargo）やビルド済みバイナリ/Dockerイメージに抵抗がない場合',
              'Python版vLLMのスタック全体を導入せずに、vLLM的なサービング挙動（継続的バッチ処理、KVキャッシュ再利用）が欲しい場合',
              '1つのサービングエンジンで、幅広い量子化形式（GGUF、GPTQ、AWQ、Marlin、MXFP4、NVFP4）への対応が必要な場合',
            ],
          },
          {
            title: '次のような場合は他の選択肢を検討する',
            list: [
              '最大かつ最も成熟したエコシステムとコミュニティサポートが必要な場合 — Python版vLLMは本番導入やサードパーティ連携が大幅に多い',
              'ターミナル不要のグラフィカルなインストーラーが欲しい場合 — candle-vllmはコマンドラインまたはDockerで設定するサーバー/APIコンポーネント',
              'Python版vLLM専用の統合やプラグインに依存しており、それに相当するRust/candle-vllm版が存在しない場合',
              '導入を決める前に、独立検証済みでハードウェア固有のスループット数値が必要な場合 — このレビューではプロジェクトの自己申告ベンチマークを確定値としては扱っていない',
            ],
          },
        ],
      },
      notGoodFor: {
        id: 'not-good-for',
        title: 'candle-vllmが向いていないケース',
        content: '**candle-vllmは、決定前に最大級の既存統合エコシステム、ターミナル不要のGUIインストーラー、または独立検証済みの性能数値が必要な場合には向いていません。**',
        items: [
          '最も成熟したエコシステムではない — 本レビュー時点でPython版vLLMの方がコミュニティがはるかに大きく、サードパーティ連携も本番実績も多い',
          'GUIやワンクリックのデスクトップインストールではない — シェルスクリプト、cargoビルド、またはDockerでセットアップするサーバー/APIコンポーネント',
          'Python版vLLM固有のあらゆるプラグインやワークフローの代替にはならない — Python版vLLMの内部構造専用に作られたツールの一部は、ここでは直接対応するRust版が存在しない',
          'PromptQuorumによる独立ベンチマークは未実施 — このレビューでは、プロジェクトが自己申告するデコード速度の数値を独自のハンズオンテストで確認していない',
          '本レビューで確認できる資金調達ラウンドや企業の後ろ盾はない — 独立して維持されているコミュニティ支援プロジェクトとして扱う',
          'Windows向けのビルド済みパッケージがないため、Windowsでは別のサーバーを検討',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'candle-vllm評価時のよくある誤解',
        content: 'candle-vllmに関する混乱の多くは、それがvLLMのPythonからRustへの移植版だという思い込みや、名前に「vllm」が含まれることからPythonで書かれていると思い込むことから生じます。',
        subsections: [
          {
            title: '誤解1: candle-vllmはPython版vLLMのRust移植版だという思い込み',
            content: '実際には、Candleフレームワーク上で類似のサービング設計に従い、vLLM論文を参照として引用する、独立してゼロから構築されたRust実装です。vLLMのPythonコードを再利用したりラップしたりはしていません。',
          },
          {
            title: '誤解2: Pythonで書かれていると思い込む',
            content: '名前には「vllm」が含まれていますが、サーバー全体はHugging FaceのCandleフレームワーク上でRustで書かれています。実行にPythonランタイムは不要です。',
          },
          {
            title: '誤解3: 自己申告のスループット数値を独立検証済みとして扱う',
            content: 'プロジェクトのREADMEには、特定のモデルとハードウェアに対するデコード速度の数値が記載されています。このレビューでは、それらをPromptQuorumが確認したベンチマークとしては扱っていません — 自分の環境に近いハードウェアで最新の数値を確認してください。',
          },
          {
            title: '誤解4: candle-vllmをCandleフレームワーク自体と混同する',
            content: 'CandleはHugging Faceの汎用Rust機械学習フレームワークで、本プロジェクトのようなAPIサーバーではありません。candle-vllmはその上に作られた別のサービングエンジンです（現在はguoqingbao管理のCandleフォークを使ってビルド）。',
          },
        ],
      },
      competitors: {
        id: 'competitors',
        title: '競合と代替ツール',
        content: '**ローカルLLM推論・サービングエンジンの中で、candle-vllmは他のセルフホスト型・OpenAI互換のサービングプラットフォームと最も比較されます。その主な差別化ポイントは、Pythonベースではなくrustネイティブであり、CUDAに加えてApple Metalをネイティブサポートしている点です。**',
        rows: [
          {
            Tool: 'vLLM',
            '主な特徴': 'candle-vllmが設計の手本にしたPython製サービングエンジン',
            Link: '[vLLM解説](/ja/power-local-llm/vllm-explained)',
          },
          {
            Tool: 'mistral.rs',
            '主な特徴': 'OpenAI互換サーバー付きのRust推論エンジン。macOS・Linux・Windows対応',
            Link: '[github.com/EricLBuehler/mistral.rs](https://github.com/EricLBuehler/mistral.rs)',
          },
          {
            Tool: 'LMDeploy',
            '主な特徴': 'InternLMチームによるPythonベースのLLMサービングツールキット。量子化と高スループット推論に強み',
            Link: '[LMDeployレビュー](/ja/power-local-llm/lmdeploy-review)',
          },
          {
            Tool: 'NVIDIA Dynamo',
            '主な特徴': '大規模・マルチノードLLMデプロイ向けの分散推論サービングフレームワーク',
            Link: '[Dynamoレビュー](/ja/power-local-llm/dynamo-review)',
          },
          {
            Tool: 'LoRAX',
            '主な特徴': '1つのベースモデルから多数のファインチューニング済みバリアントを提供する、マルチLoRAアダプターサービングフレームワーク',
            Link: '[LoRAXレビュー](/ja/power-local-llm/lorax-review)',
          },
        ],
        columns: ['Tool', '主な特徴', 'Link'],
        note: 'このリストは、推論/サービングエンジン分野でcandle-vllmと一般的に比較されるツールを反映したものであり、PromptQuorumによる独立したランキングではありません。選択前に各ツールの最新機能を確認してください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Rustで書かれたvLLMはありますか？',
            a: 'vLLM本体はPython製です。candle-vllmは独立したRust製サーバーで、連続バッチ処理やPagedAttentionなどの設計を踏襲し、vLLMの論文を参照しています。',
          },
          {
            q: 'candle-vllmとCandleは同じですか？',
            a: '違います。CandleはHugging FaceのRust機械学習フレームワークで、candle-vllmはその上に作られたLLMサーバーです。CandleのREADMEでは外部プロジェクトとして紹介されています。',
          },
          {
            q: 'candle-vllmはGPUなしで動きますか？',
            a: 'CUDAもMetalも使えない場合、コードは警告を出してCPUに切り替わります。文書化とパッケージ配布があるのはGPU利用だけなので、ソースからビルドして速度を自分で確かめる前提になります。',
          },
          {
            q: 'candle-vllmはどうやってインストールしますか？',
            a: '`curl -sSL https://ericlbuehler.github.io/candle-vllm/install.sh | bash`を実行し、`candle-vllm --m <model-id>`で起動します。実行前にスクリプトを読んでください。ソースビルドとDockerも使えます。',
          },
          {
            q: 'candle-vllmの開発者は誰ですか？',
            a: 'Eric BuehlerのGitHubアカウントで公開されており、コミット数が最も多くパッケージのメンテナーとして記載されているのはGuoqing Baoです。',
          },
          {
            q: 'candle-vllmはWindowsで動きますか？',
            a: 'リリースにWindows向けパッケージはなく、READMEが扱うのはCUDAのLinuxとMetalのmacOSだけです。GitHubに投稿されたWindows 11に関する利用者の質問は、このページの最終更新時点で未回答でした。',
          },
          {
            q: 'PromptQuorumはcandle-vllmの性能に関する主張を独立して検証しましたか？',
            a: 'いいえ。このレビューはプロジェクト自身のGitHubリポジトリとREADMEに基づいており、PromptQuorumによるハンズオンの性能テストには基づいていません。',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        links: [
          {
            url: 'https://github.com/EricLBuehler/candle-vllm',
            title: 'GitHub上のEricLBuehler/candle-vllm',
            description: 'README、対応モデル一覧、インストール手順を含む、MITライセンスの正式なソースコードリポジトリ。',
          },
          {
            url: 'https://github.com/huggingface/candle',
            title: 'GitHub上のhuggingface/candle',
            description: 'candle-vllmが構築されている基盤のRust機械学習フレームワーク。',
          },
          {
            url: 'https://github.com/EricLBuehler/candle-vllm/releases',
            title: 'candle-vllm Releases',
            description: 'リリース日とビルド済みパッケージの一覧。',
          },
          {
            url: 'https://github.com/EricLBuehler/candle-vllm/blob/master/src/main.rs',
            title: 'candle-vllm src/main.rs',
            description: 'サーバーのコード: 待ち受けアドレス、CORS設定、ルート、起動オプション。',
          },
          {
            url: 'https://github.com/EricLBuehler/mistral.rs',
            title: 'EricLBuehler/mistral.rs',
            description: '代替候補として挙げたRust推論エンジンのREADME。',
          },
          {
            url: 'https://github.com/vllm-project/vllm-metal',
            title: 'vllm-project/vllm-metal',
            description: 'コミュニティ管理のApple Silicon向けvLLMプラグイン。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[ローカルLLMの実行・配信ツール比較](/ja/power-local-llm/local-llm-run-serve-compared): 推論エンジン、ランタイム、ゲートウェイを横並びで比較。',
          '[LMDeployレビュー](/ja/power-local-llm/lmdeploy-review) — 量子化と高スループット推論を備えたPythonベースのLLMサービングツールキット。RustネイティブのCandle-vllmとの比較対象。',
          '[Dynamoレビュー](/ja/power-local-llm/dynamo-review) — 大規模・マルチノードLLMデプロイ向けの分散推論サービングフレームワーク。',
          '[LoRAXレビュー](/ja/power-local-llm/lorax-review) — 1つのベースモデルから多数のファインチューニング済みバリアントを提供する、マルチLoRAアダプターサービングフレームワーク。',
          '[Local LLM Software Directory 2026](/ja/directory) — この記事が属する、ローカルAIツールの総合カタログ。',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    theme: 'Overview & Reference',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-03-19',
    publishDate: '2026-09-19',
    dateModified: '2026-12-14',
    educationalLevel: 'Advanced',
    audience: '希望在CUDA或Apple Metal上使用Rust原生、兼容OpenAI的本地LLM服务引擎、且不依赖Python运行时的开发者',
    primaryTerm: 'candle-vllm',
    title: 'candle-vllm评测：基于Candle的Rust版vLLM风格LLM服务器',
    seoTitle: 'candle-vllm：基于Candle的Rust推理服务器',
    intro: 'candle-vllm（[github.com/EricLBuehler/candle-vllm](https://github.com/EricLBuehler/candle-vllm)）是一个免费、开源、Rust原生的LLM推理与服务引擎，构建在Hugging Face的Candle机器学习框架之上，提供兼容OpenAI的API服务器，力求实现类似vLLM的服务行为，但不依赖Python运行时。它可以用同一套代码库同时运行在NVIDIA CUDA和Apple Metal上。本评测介绍它的功能、与其服务模型所借鉴的Python版vLLM项目的对比，以及适合哪些用户。',
    metaDescription: 'candle-vllm是用Rust基于Candle开发的免费大模型服务器，在Linux的CUDA和macOS的Metal上提供OpenAI兼容API。本文介绍安装方法、网络默认设置与局限。',
    readTime: '阅读约10分钟',
    targetKeywords: ['candle-vllm', 'vllm rust', 'candle rust', 'Rust 大模型推理', 'candle llm'],
    leadAnswerBlock: '**candle-vllm是一个免费、开源的Rust原生LLM推理与服务引擎，构建在Hugging Face的Candle机器学习框架之上，提供兼容OpenAI的API服务器，具备类似vLLM的服务功能（连续批处理、类似PagedAttention的内存管理、量化支持），这些功能是用Rust原生实现的，而不是Python移植版。**它在NVIDIA CUDA（Linux）和Apple Metal（macOS/Apple Silicon）上运行同一套代码库，并支持CPU回退，同时支持SafeTensors、GGUF、GPTQ、AWQ等多种格式的开放模型系列。',
    quickAnswerTop: {
      zh: {
        question: 'candle-vllm是什么？需要多少费用？',
        answer: 'candle-vllm是一个免费、开源（MIT协议）的LLM服务引擎，完全用Rust编写，构建在Hugging Face的Candle机器学习框架之上，为本地或自托管推理提供兼容OpenAI的API服务器。它在服务设计上（连续批处理、高效的KV缓存处理）借鉴了Python版vLLM项目的思路，但属于从零开始构建的Rust重新实现，而不是Python到Rust的移植版或包装器。',
        bullets: [
          'MIT协议的免费开源软件',
          '基于Hugging Face的Candle框架、用Rust编写的服务器',
          '提供Linux CUDA和Apple Silicon Metal的预编译包，没有Windows包',
          'OpenAI兼容的对话与嵌入接口，可选Web界面',
          '默认监听所有网络接口，在共享网络中使用前应加以限制',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '核心要点', anchor: 'tldr' },
      { label: 'candle-vllm是什么？', anchor: 'what-is-candle-vllm' },
      { label: 'candle-vllm实际能做什么？', anchor: 'what-it-does' },
      { label: '平台、价格与许可', anchor: 'platform-and-licensing' },
      { label: '安装candle-vllm', anchor: 'download-links' },
      { label: '先检查网络默认设置', anchor: 'network-defaults' },
      { label: 'candle-vllm对比Python版vLLM', anchor: 'vs-vllm' },
      { label: '谁适合使用candle-vllm？', anchor: 'who-should-use' },
      { label: 'candle-vllm不适合哪些场景', anchor: 'not-good-for' },
      { label: '评估candle-vllm时的常见误区', anchor: 'common-mistakes' },
      { label: '竞品与替代方案', anchor: 'competitors' },
      { label: '常见问题', anchor: 'faq' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '核心要点：candle-vllm',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'candle-vllm是一个免费开源（MIT协议）的LLM服务引擎，基于Hugging Face的Candle框架用Rust原生编写，在NVIDIA CUDA和Apple Metal上提供兼容OpenAI、具备类似vLLM服务行为的API服务器。',
          },
          {
            type: 'plain-terms',
            text: 'candle-vllm是一个在自己的电脑或服务器上运行AI语言模型的程序，并以OpenAI API的请求格式供其他应用调用，许多为该API开发的工具改一下基础URL即可使用。它用Rust编写，借鉴了Python项目vLLM的服务设计，但没有沿用其Python代码。',
          },
        ],
        items: [
          'candle-vllm（[github.com/EricLBuehler/candle-vllm](https://github.com/EricLBuehler/candle-vllm)）是一个免费、开源、Rust原生的推理与服务引擎',
          '基于Hugging Face的Candle框架；仓库属于EricLBuehler，提交最多的是Guoqing Bao（guoqingbao）',
          '通过仓库许可证确认采用MIT协议',
          '其服务方式——连续批处理、高效的KV缓存处理——借鉴自Python版vLLM项目，并引用了vLLM论文（arxiv.org/abs/2309.06180），但它是从零开始构建的Rust重新实现，而非vLLM Python代码的移植版',
          '默认在`http://localhost:2000`上运行兼容OpenAI的API服务器，可选内置Web界面',
          '运行于NVIDIA CUDA（Linux）和Apple Metal（macOS）；检测不到GPU时代码会回退到CPU',
          `GitHub星标数 ${st.zh('candle-vllm')}`,
          `最新版本v0.9.1（${formatDisplayDate('2026-08-20', 'zh')}）；代码最后更新于${formatDisplayDate('2026-10-18', 'zh')}`,
        ],
        callouts: [
          {
            type: 'note',
            text: '本评测基于该项目自身的GitHub仓库和README。由于PromptQuorum尚未对candle-vllm进行自己的实测性能测试，因此本文不会把项目自报的解码速度基准视为独立验证过的数据。',
          },
        ],
      },
      overview: {
        id: 'what-is-candle-vllm',
        title: 'candle-vllm是什么？',
        content: '**candle-vllm是一个免费、开源的LLM推理与服务引擎，完全用Rust编写，构建在Hugging Face的Candle机器学习框架之上，而不是Python。**源代码托管在GitHub上EricLBuehler的账户下。',
        items: [
          '产品类型：需要自行运行的服务引擎/API服务器，而非托管服务或桌面聊天应用',
          '开发者：Eric Buehler（仓库所有者和许可证版权人）与Guoqing Bao（提交最多，列为软件包维护者）',
          '底层框架：Candle，即Hugging Face的Rust原生机器学习框架——candle-vllm构建在其之上，但并非Candle本身的分支或改名',
          '许可协议：MIT',
          '资金情况：本评测未发现该项目有融资轮次、投资方或商业背景——应视为一个独立维护的社区开源项目',
          `规模：GitHub星标${st.zh('candle-vllm')}，分支不到100个`,
        ],
        note: 'candle-vllm是基于Candle构建的多个Rust推理项目之一；请确认你查看的确实是github.com/EricLBuehler/candle-vllm，因为Candle本身在更广泛的Hugging Face生态中托管了多个示例和衍生的服务项目。',
      },
      whatItDoes: {
        id: 'what-it-does',
        title: 'candle-vllm实际能做什么？',
        content: '**candle-vllm加载一个开放LLM，并通过兼容OpenAI的HTTP API提供服务，采用在思路上类似Python版vLLM项目的服务优化——连续批处理、高效的注意力缓存内存管理和量化支持——全部用Rust原生实现。**',
        items: [
          '兼容OpenAI的API服务器：默认监听`http://localhost:2000`，因此为OpenAI API格式构建的客户端通常只需更改基础URL即可连接',
          '可选内置Web界面：加上`--ui-server`启动，监听端口为API端口减一（API为2000时是1999）',
          '根据README，支持广泛的模型系列：Qwen、Llama、Mistral、Phi3/Phi4、DeepSeek（包括V3/R1）、GLM、Yi、StableLM、Gemma、QwQ以及视觉语言模型',
          '根据项目文档，支持的模型格式包括：SafeTensors、GGUF、GPTQ、AWQ、Marlin、MXFP4和NVFP4',
          'README中描述的性能特性：Flash Attention、可选的FlashInfer后端、CUDA Graphs、连续批处理以及前缀缓存（跨请求复用KV缓存）',
          '内存效率特性："TurboQuant" KV缓存压缩，README称其通过2至4位的缓存量化变体实现大幅的上下文长度扩展',
          '多GPU与多节点：张量并行推理（README要求GPU数量为2的幂），以及无需MPI、基于TCP的多节点协调',
          '工具集成：文档中说明支持模型上下文协议（MCP）以及兼容OpenAI的工具/函数调用',
          '服务器注册的接口有`/v1/chat/completions`、`/v1/models`和`/v1/embeddings`；服务器代码中没有旧式的`/v1/completions`路由',
          '针对Qwen3.5、3.6、3.8系列模型的推测解码：MTP和DFlash2。DFlash2在v0.9.1发布后加入，需要从源码编译',
        ],
        note: '由于这些数值高度依赖模型大小、量化方式和硬件，且PromptQuorum尚未独立复现，本评测不会把candle-vllm自报的每秒Token数视为验证过的基准。在依赖任何数值之前，请查阅该项目的GitHub仓库以获取当前、针对具体硬件的数据。',
      },
      platformLicensing: {
        id: 'platform-and-licensing',
        itemHeadings: true,
        title: '平台、价格与许可',
        columns: ['方面', 'candle-vllm的说明'],
        rows: [
          {
            '方面': '平台',
            'candle-vllm的说明': '服务器进程或Rust库。Linux上支持CUDA 11/12/13，Apple Silicon上支持Metal；代码内有CPU回退，但没有纯CPU预编译包。',
          },
          { '方面': '费用', 'candle-vllm的说明': '免费开源，没有付费层级。你需要自行提供算力，并单独下载开放模型权重（例如从Hugging Face）。' },
          { '方面': '许可协议', 'candle-vllm的说明': 'MIT协议。' },
          {
            '方面': '安装方式',
            'candle-vllm的说明': '一行shell脚本（DEB或二进制）、带CUDA或Metal特性的`cargo install`源码编译，或Docker构建。',
          },
          { '方面': 'Windows', 'candle-vllm的说明': '发布页没有Windows安装包，README也没有Windows的安装说明。' },
          {
            '方面': '版本状态',
            'candle-vllm的说明': `v0.9.1（${formatDisplayDate('2026-08-20', 'zh')}）；代码最后更新于${formatDisplayDate('2026-10-18', 'zh')}。`,
          },
        ],
        note: '在运行任何命令之前，请在[github.com/EricLBuehler/candle-vllm](https://github.com/EricLBuehler/candle-vllm)上确认当前推荐的安装方法及CUDA/驱动兼容性，因为安装说明和支持的CUDA版本可能随版本更新而变化。',
      },
      downloadLinks: {
        id: 'download-links',
        title: '安装candle-vllm',
        content: '**candle-vllm可以通过Shell脚本、cargo（源码构建）或Docker免费安装，源代码托管在GitHub上。**',
        rows: [
          {
            '来源': 'GitHub仓库（源代码，MIT协议）',
            Link: '[github.com/EricLBuehler/candle-vllm](https://github.com/EricLBuehler/candle-vllm)',
          },
          {
            '来源': '预编译包（Linux的DEB和压缩包、macOS压缩包）',
            Link: '[GitHub Releases](https://github.com/EricLBuehler/candle-vllm/releases)',
          },
          {
            '来源': 'Candle框架（底层ML框架）',
            Link: '[github.com/huggingface/candle](https://github.com/huggingface/candle)',
          },
          { '来源': 'Local LLM Software Directory条目', Link: '[Local LLM Software Directory](/zh/directory)' },
        ],
        columns: ['来源', 'Link'],
        note: '安装脚本会根据GPU选择软件包。CUDA 12.6版本需要NVIDIA驱动525.60.13或更高，CUDA 13.0版本（sm90及以上）需要580.65.06或更高。在没有NVIDIA GPU的Linux上，除非手动指定平台，脚本会直接退出。没有图形化安装程序。',
      },
      networkDefaults: {
        id: 'network-defaults',
        title: '先检查网络默认设置',
        content: '**candle-vllm默认监听`0.0.0.0`，也就是机器的所有网络接口，而不只是本机。** 以下几点来自对服务器源码的阅读。',
        items: ['监听地址默认为`0.0.0.0`，端口2000', '服务器代码中没有对接口做API密钥校验', 'CORS规则接受任意网页来源的请求'],
        note: '单机使用时请用`--h 127.0.0.1`启动；需要网络访问时，请放在防火墙或带身份验证的反向代理之后。可选的Web界面（`--ui-server`）即使如此仍监听`0.0.0.0`，在共享网络中请封锁其端口。',
      },
      vsVllm: {
        id: 'vs-vllm',
        title: 'candle-vllm对比Python版vLLM',
        content: '**candle-vllm并非原始Python版vLLM项目的分支或移植版——它是一个独立的、从零开始构建的Rust实现，遵循类似的服务设计（连续批处理、高效的KV缓存管理），并引用vLLM论文作为参考方案。**',
        columns: ['对比项', 'candle-vllm', 'Python版vLLM'],
        rows: [
          { '对比项': '语言/运行时', 'candle-vllm': 'Rust，运行服务器无需Python运行时', 'Python版vLLM': 'Python，需要Python环境' },
          { '对比项': '底层框架', 'candle-vllm': 'Hugging Face Candle（Rust ML框架）', 'Python版vLLM': 'PyTorch' },
          { '对比项': 'API兼容性', 'candle-vllm': '兼容OpenAI的HTTP API', 'Python版vLLM': '兼容OpenAI的HTTP API' },
          {
            '对比项': '平台支持',
            'candle-vllm': 'CUDA、Apple Metal、CPU——同一代码库',
            'Python版vLLM': 'CUDA、ROCm等；Apple Silicon通过社区维护的vllm-metal插件支持',
          },
          {
            '对比项': '生态成熟度',
            'candle-vllm': `社区规模较小（星标${st.zh('candle-vllm')}）`,
            'Python版vLLM': '规模大，广泛部署于生产环境的LLM服务栈',
          },
        ],
        itemHeadings: true,
        note: '此对比反映的是各项目自身的文档内容，并非PromptQuorum的独立基准测试。在做出选择前，请直接向各项目确认当前的功能对齐情况和性能表现。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '谁适合使用candle-vllm？',
        content: 'candle-vllm适合希望使用兼容OpenAI、无Python依赖的本地服务引擎，并且看重能在CUDA和Apple Metal上运行同一代码库的开发者。',
        subsections: [
          {
            title: '如果你符合以下情况，可以使用candle-vllm',
            list: [
              '出于部署简洁性或原生编译方面的考虑，希望在推理服务层避免Python运行时依赖',
              '需要在NVIDIA CUDA服务器和Apple Silicon Mac上运行同一套服务代码库',
              '习惯使用Rust工具链（cargo）或预编译二进制文件/Docker镜像，而不是通过pip安装的Python包',
              '希望获得类似vLLM的服务行为（连续批处理、KV缓存复用），但不想引入完整的Python版vLLM技术栈',
              '需要在一个服务引擎中支持广泛的量化格式（GGUF、GPTQ、AWQ、Marlin、MXFP4、NVFP4）',
            ],
          },
          {
            title: '如果你符合以下情况，建议考虑其他方案',
            list: [
              '需要最大、最成熟的生态系统和社区支持——Python版vLLM拥有明显更多的生产部署和第三方集成',
              '希望使用无需终端操作的图形化安装程序——candle-vllm是通过命令行或Docker配置的服务器/API组件',
              '依赖某个仅限Python版vLLM使用的特定集成或插件，而这些在Rust/candle-vllm上没有直接对应版本',
              '在做决定前需要独立验证过、针对具体硬件的吞吐量数据——本评测不会把项目自报的基准视为已确认的数值',
            ],
          },
        ],
      },
      notGoodFor: {
        id: 'not-good-for',
        title: 'candle-vllm不适合哪些场景',
        content: '**如果你在做出决定前需要最庞大的现有集成生态、无需终端的图形化安装程序，或独立验证过的性能数据，那么candle-vllm并不是好的选择。**',
        items: [
          '并非最成熟的生态系统——截至本评测，Python版vLLM拥有大得多的社区、更多第三方集成以及更多生产环境经验',
          '不是图形化或一键式桌面安装——它是通过Shell脚本、cargo构建或Docker设置的服务器/API组件',
          '并非所有Python版vLLM专属插件或工作流的直接替代品——一些专门围绕Python版vLLM内部机制构建的工具，在这里没有直接的Rust对应版本',
          '未经PromptQuorum独立基准测试——本评测未通过自己的实测来确认该项目自报的解码速度数据',
          '本评测未能确认存在融资轮次或公司背景——应视为独立维护、由社区支持的项目',
          '没有现成的Windows安装包，Windows用户应考虑其他服务器',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '评估candle-vllm时的常见误区',
        content: '关于candle-vllm的大多数误解，来自于认为它是vLLM从Python移植到Rust的版本，或者因为名字中带有“vllm”而误以为它是用Python编写的。',
        subsections: [
          {
            title: '误区1：认为candle-vllm是Python版vLLM的Rust移植版',
            content: '实际上，它是基于Candle框架从零开始构建的独立Rust实现，遵循类似的服务设计，并引用vLLM论文作为参考——它并未复用或封装vLLM的Python代码。',
          },
          {
            title: '误区2：认为它是用Python编写的',
            content: '名字中包含“vllm”，但整个服务器是基于Hugging Face的Candle框架用Rust编写的。运行它无需Python运行时。',
          },
          {
            title: '误区3：把自报的吞吐量数据当作独立验证过的结果',
            content: '项目README中列出了针对特定模型和硬件的解码速度数据。本评测不会将这些数据视为PromptQuorum确认过的基准——请在与你自己环境相符的硬件上核实当前数据。',
          },
          {
            title: '误区4：把candle-vllm与Candle框架本身混淆',
            content: 'Candle是Hugging Face的通用Rust机器学习框架，并不像本项目那样提供API服务器；candle-vllm是构建在它之上的独立推理服务引擎（目前基于guoqingbao维护的Candle分支编译）。',
          },
        ],
      },
      competitors: {
        id: 'competitors',
        title: '竞品与替代方案',
        content: '**在本地LLM推理与服务引擎领域，candle-vllm最常与其他自托管、兼容OpenAI的服务平台相比较——它的主要差异点在于Rust原生而非基于Python，并在CUDA之外原生支持Apple Metal。**',
        rows: [
          {
            Tool: 'vLLM',
            '主要特点': 'candle-vllm在设计上参照的Python推理服务引擎',
            Link: '[vLLM详解](/zh/power-local-llm/vllm-explained)',
          },
          {
            Tool: 'mistral.rs',
            '主要特点': '带OpenAI兼容服务器的Rust推理引擎，支持macOS、Linux和Windows',
            Link: '[github.com/EricLBuehler/mistral.rs](https://github.com/EricLBuehler/mistral.rs)',
          },
          {
            Tool: 'LMDeploy',
            '主要特点': 'InternLM团队推出的基于Python的LLM服务工具包，擅长量化和高吞吐推理',
            Link: '[LMDeploy评测](/zh/power-local-llm/lmdeploy-review)',
          },
          {
            Tool: 'NVIDIA Dynamo',
            '主要特点': '面向大规模、多节点LLM部署的分布式推理服务框架',
            Link: '[Dynamo评测](/zh/power-local-llm/dynamo-review)',
          },
          {
            Tool: 'LoRAX',
            '主要特点': '多LoRA适配器服务框架，可从一个基础模型运行大量微调变体',
            Link: '[LoRAX评测](/zh/power-local-llm/lorax-review)',
          },
        ],
        columns: ['Tool', '主要特点', 'Link'],
        note: '此列表反映了在推理/服务引擎领域常与candle-vllm比较的工具，并非PromptQuorum的独立排名——选择前请确认各工具当前的功能情况。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '有没有用Rust写的vLLM？',
            a: 'vLLM项目本身是用Python编写的。candle-vllm是一个独立的Rust服务器，沿用了连续批处理和PagedAttention等设计，并引用了vLLM论文。',
          },
          {
            q: 'candle-vllm和Candle是一回事吗？',
            a: '不是。Candle是Hugging Face的Rust机器学习框架；candle-vllm是构建在其上的LLM服务器，Candle的README把它列为外部项目。',
          },
          {
            q: '没有GPU能运行candle-vllm吗？',
            a: '当CUDA和Metal都不可用时，代码会给出警告并回退到CPU。项目只为GPU场景提供文档和安装包，因此需要自行从源码编译并测试速度。',
          },
          {
            q: '如何安装candle-vllm？',
            a: '执行`curl -sSL https://ericlbuehler.github.io/candle-vllm/install.sh | bash`，然后用`candle-vllm --m <model-id>`启动。运行前请先阅读脚本，也可以从源码编译或使用Docker。',
          },
          { q: 'candle-vllm由谁开发？', a: '项目托管在Eric Buehler的GitHub账户下，提交最多并被列为软件包维护者的是Guoqing Bao。' },
          {
            q: 'candle-vllm能在Windows上运行吗？',
            a: '发布页没有Windows安装包，README只介绍带CUDA的Linux和带Metal的macOS。GitHub上一位用户关于Windows 11的提问，在本页最后更新时仍无回复。',
          },
          {
            q: 'PromptQuorum是否独立验证过candle-vllm的性能宣称？',
            a: '没有。本评测基于该项目自身的GitHub仓库和README，并非基于PromptQuorum自己的实测性能测试。',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        links: [
          {
            url: 'https://github.com/EricLBuehler/candle-vllm',
            title: 'GitHub上的EricLBuehler/candle-vllm',
            description: '权威的MIT协议源代码仓库，包含README、支持的模型列表和安装说明。',
          },
          {
            url: 'https://github.com/huggingface/candle',
            title: 'GitHub上的huggingface/candle',
            description: 'candle-vllm所构建于其上的底层Rust机器学习框架。',
          },
          {
            url: 'https://github.com/EricLBuehler/candle-vllm/releases',
            title: 'candle-vllm Releases',
            description: '版本发布日期和预编译包清单。',
          },
          {
            url: 'https://github.com/EricLBuehler/candle-vllm/blob/master/src/main.rs',
            title: 'candle-vllm src/main.rs',
            description: '服务器代码：监听地址、CORS规则、路由和命令行参数。',
          },
          {
            url: 'https://github.com/EricLBuehler/mistral.rs',
            title: 'EricLBuehler/mistral.rs',
            description: '作为替代方案列出的Rust推理引擎的README。',
          },
          {
            url: 'https://github.com/vllm-project/vllm-metal',
            title: 'vllm-project/vllm-metal',
            description: '社区维护的Apple Silicon版vLLM插件。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[本地LLM运行与服务工具对比](/zh/power-local-llm/local-llm-run-serve-compared)：推理引擎、运行时与网关并列对比。',
          '[LMDeploy评测](/zh/power-local-llm/lmdeploy-review) — 一个基于Python的LLM服务工具包，擅长量化和高吞吐推理，可与Rust原生的candle-vllm对比。',
          '[Dynamo评测](/zh/power-local-llm/dynamo-review) — 一个面向大规模、多节点LLM部署的分布式推理服务框架。',
          '[LoRAX评测](/zh/power-local-llm/lorax-review) — 一个多LoRA适配器服务框架，可从一个基础模型运行大量微调变体。',
          '[Local LLM Software Directory 2026](/zh/directory) — 本文所属的本地AI工具完整目录。',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    theme: 'Overview & Reference',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-03-19',
    publishDate: '2026-09-19',
    dateModified: '2026-12-14',
    educationalLevel: 'Advanced',
    audience: 'Desarrolladores que buscan un motor de serving LLM local, nativo en Rust y compatible con OpenAI, para CUDA o Apple Metal, sin depender de un runtime de Python',
    primaryTerm: 'candle-vllm',
    title: 'Reseña de candle-vllm: servidor LLM estilo vLLM en Rust',
    seoTitle: 'candle-vllm: servidor LLM en Rust basado en Candle',
    intro: 'candle-vllm ([github.com/EricLBuehler/candle-vllm](https://github.com/EricLBuehler/candle-vllm)) es un motor de inferencia y serving de LLM gratuito, de código abierto y nativo en Rust, construido sobre el framework de machine learning Candle de Hugging Face. Ofrece un servidor API compatible con OpenAI y busca un comportamiento de serving al estilo vLLM sin necesidad de un runtime de Python. Funciona con la misma base de código tanto en NVIDIA CUDA como en Apple Metal. Esta reseña cubre qué hace, cómo se compara con el proyecto vLLM escrito en Python del que toma su modelo de serving, y para quién es adecuado.',
    metaDescription: 'candle-vllm es un servidor LLM gratuito en Rust sobre Candle, con API compatible con OpenAI para CUDA en Linux y Metal en macOS. Con sus límites.',
    readTime: '10 min de lectura',
    targetKeywords: ['candle-vllm', 'vllm rust', 'candle llm', 'candle rust', 'servidor LLM en Rust'],
    leadAnswerBlock: '**candle-vllm es un motor de inferencia y serving de LLM gratuito, de código abierto y nativo en Rust, construido sobre el framework de machine learning Candle de Hugging Face, que ofrece un servidor API compatible con OpenAI con funciones de serving al estilo vLLM (batching continuo, gestión de memoria similar a PagedAttention, soporte de cuantización) implementadas de forma nativa en Rust en lugar de como un port de Python.** Ejecuta la misma base de código en NVIDIA CUDA (Linux) y Apple Metal (macOS/Apple Silicon), además de fallback a CPU, y admite una amplia gama de familias de modelos abiertos en formatos SafeTensors, GGUF, GPTQ, AWQ y otros.',
    quickAnswerTop: {
      es: {
        question: '¿Qué es candle-vllm y cuánto cuesta?',
        answer: 'candle-vllm es un motor de serving de LLM gratuito y de código abierto (MIT), escrito enteramente en Rust y construido sobre el framework ML Candle de Hugging Face, que expone un servidor API compatible con OpenAI para inferencia local o autoalojada. Toma su diseño de serving (batching continuo, gestión eficiente de la caché KV) del enfoque del proyecto vLLM en Python, pero es una reimplementación en Rust construida desde cero, no un port o wrapper de Python a Rust.',
        bullets: [
          'Gratuito y de código abierto con licencia MIT',
          'Servidor escrito en Rust sobre el framework Candle de Hugging Face',
          'Paquetes listos para CUDA en Linux y Metal en Apple Silicon; sin paquete para Windows',
          'Endpoints de chat y embeddings compatibles con OpenAI, interfaz web opcional',
          'Por defecto escucha en todas las interfaces de red: restríngelo en una red compartida',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Puntos clave', anchor: 'tldr' },
      { label: '¿Qué es candle-vllm?', anchor: 'what-is-candle-vllm' },
      { label: '¿Qué hace candle-vllm en la práctica?', anchor: 'what-it-does' },
      { label: 'Plataforma, precio y licencia', anchor: 'platform-and-licensing' },
      { label: 'Instalar candle-vllm', anchor: 'download-links' },
      { label: 'Revisa primero la configuración de red', anchor: 'network-defaults' },
      { label: 'candle-vllm vs. vLLM en Python', anchor: 'vs-vllm' },
      { label: '¿Quién debería usar candle-vllm?', anchor: 'who-should-use' },
      { label: 'Para qué no es buena opción candle-vllm', anchor: 'not-good-for' },
      { label: 'Errores comunes al evaluar candle-vllm', anchor: 'common-mistakes' },
      { label: 'Competidores y alternativas', anchor: 'competitors' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Puntos clave: candle-vllm',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'candle-vllm es un motor de serving de LLM gratuito y de código abierto (MIT), escrito de forma nativa en Rust sobre el framework Candle de Hugging Face, que ofrece un servidor API compatible con OpenAI con un comportamiento de serving al estilo vLLM tanto en NVIDIA CUDA como en Apple Metal.',
          },
          {
            type: 'plain-terms',
            text: 'candle-vllm es un programa que ejecuta un modelo de lenguaje en tu propio ordenador o servidor y lo ofrece a otras aplicaciones con el formato de la API de OpenAI. Muchas herramientas creadas para esa API funcionan tras cambiar la URL base. Está escrito en Rust y toma el diseño de servicio del proyecto Python vLLM sin reutilizar su código Python.',
          },
        ],
        items: [
          'candle-vllm ([github.com/EricLBuehler/candle-vllm](https://github.com/EricLBuehler/candle-vllm)) es un motor de inferencia y serving gratuito, de código abierto y nativo en Rust',
          'Construido sobre el framework Candle de Hugging Face; el repositorio es de EricLBuehler y Guoqing Bao (guoqingbao) tiene más commits',
          'Con licencia MIT, confirmada a través de la licencia del repositorio',
          'Toma su enfoque de serving —batching continuo, gestión eficiente de la caché KV— del proyecto vLLM en Python, citado a través del paper de vLLM (arxiv.org/abs/2309.06180), pero es una reimplementación en Rust construida desde cero, no un port del código Python de vLLM',
          'Ejecuta un servidor API compatible con OpenAI en `http://localhost:2000` por defecto, con una interfaz web integrada opcional',
          'Funciona con NVIDIA CUDA (Linux) y Apple Metal (macOS); si no detecta GPU, el código pasa a la CPU',
          `${st.es('candle-vllm')} estrellas en GitHub`,
          `Última versión v0.9.1 (${formatDisplayDate('2026-08-20', 'es')}); última actualización del código el ${formatDisplayDate('2026-10-18', 'es')}`,
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta reseña se basa en el propio repositorio de GitHub y el README del proyecto. No presenta los benchmarks de velocidad de decodificación autoinformados por el proyecto como cifras verificadas de forma independiente, ya que PromptQuorum no ha realizado sus propias pruebas de rendimiento prácticas de candle-vllm.',
          },
        ],
      },
      overview: {
        id: 'what-is-candle-vllm',
        title: '¿Qué es candle-vllm?',
        content: '**candle-vllm es un motor de inferencia y serving de LLM gratuito y de código abierto, escrito enteramente en Rust, construido sobre el framework de machine learning Candle de Hugging Face en lugar de sobre Python.** Su código está en GitHub, en la cuenta de EricLBuehler.',
        items: [
          'Tipo de producto: un motor de serving / servidor API que tú mismo ejecutas, no un servicio alojado ni una app de chat de escritorio',
          'Desarrolladores: Eric Buehler (dueño del repositorio y titular de la licencia) y Guoqing Bao (más commits, figura como mantenedor del paquete)',
          'Framework subyacente: Candle, el framework de machine learning nativo en Rust de Hugging Face — candle-vllm está construido sobre él, no es un fork ni un cambio de nombre de Candle en sí',
          'Licencia: MIT',
          'Financiación: no se encontró ninguna ronda de financiación, inversor ni respaldo comercial para esta reseña — trátalo como un proyecto de código abierto mantenido de forma independiente por la comunidad',
          `Escala: ${st.es('candle-vllm')} estrellas en GitHub y menos de 100 forks`,
        ],
        note: 'candle-vllm es uno de varios proyectos de inferencia basados en Rust construidos sobre Candle; verifica que estás viendo específicamente github.com/EricLBuehler/candle-vllm, ya que Candle en sí aloja varios proyectos de ejemplo y derivados de serving dentro del ecosistema más amplio de Hugging Face.',
      },
      whatItDoes: {
        id: 'what-it-does',
        title: '¿Qué hace candle-vllm en la práctica?',
        content: '**candle-vllm carga un LLM abierto y lo sirve a través de una API HTTP compatible con OpenAI, aplicando optimizaciones de serving similares en espíritu al proyecto vLLM en Python —batching continuo, gestión de memoria eficiente para la caché de atención y soporte de cuantización—, implementadas de forma nativa en Rust.**',
        items: [
          'Servidor API compatible con OpenAI: escucha en `http://localhost:2000` por defecto, por lo que los clientes construidos para el formato de la API de OpenAI a menudo pueden conectarse con un cambio de URL base',
          'Interfaz web integrada opcional: añade `--ui-server`; escucha en el puerto de la API menos uno (1999 si la API está en el 2000)',
          'Amplio soporte de familias de modelos según el README: Qwen, Llama, Mistral, Phi3/Phi4, DeepSeek (incluyendo V3/R1), GLM, Yi, StableLM, Gemma, QwQ y modelos de visión-lenguaje',
          'Soporte de formatos de modelo según la documentación del proyecto: SafeTensors, GGUF, GPTQ, AWQ, Marlin, MXFP4 y NVFP4',
          'Funciones de rendimiento descritas en el README: Flash Attention, una opción de backend FlashInfer, CUDA Graphs, batching continuo y prefix caching (reutilización de la caché KV entre solicitudes)',
          'Función de eficiencia de memoria: compresión de caché KV "TurboQuant", que el README describe como capaz de lograr una extensión sustancial de la longitud de contexto mediante variantes de cuantización de caché de 2 a 4 bits',
          'Multi-GPU y multinodo: inferencia con paralelismo de tensores (según el README, el número de GPU debe ser potencia de 2) y coordinación entre nodos por TCP sin MPI',
          'Integración de herramientas: soporte documentado del Model Context Protocol (MCP) y llamadas a herramientas/funciones compatibles con OpenAI',
          'Endpoints registrados por el servidor: `/v1/chat/completions`, `/v1/models` y `/v1/embeddings`; el código del servidor no muestra la ruta antigua `/v1/completions`',
          'Decodificación especulativa para modelos Qwen3.5, 3.6 y 3.8: MTP y DFlash2. DFlash2 se añadió después de la versión v0.9.1, así que requiere compilar desde el código',
        ],
        note: 'Esta reseña no presenta las cifras de tokens por segundo autoinformadas de candle-vllm como benchmarks verificados, ya que dependen en gran medida del tamaño del modelo, la cuantización y el hardware, y PromptQuorum no las ha reproducido de forma independiente. Consulta el repositorio de GitHub del proyecto para obtener cifras actuales y específicas de hardware antes de confiar en alguna.',
      },
      platformLicensing: {
        id: 'platform-and-licensing',
        itemHeadings: true,
        title: 'Plataforma, precio y licencia',
        columns: ['Aspecto', 'Lo que indica candle-vllm'],
        rows: [
          {
            Aspecto: 'Plataforma',
            'Lo que indica candle-vllm': 'Proceso servidor o biblioteca Rust. CUDA 11/12/13 en Linux, Metal en Apple Silicon; respaldo en CPU en el código, sin paquete solo CPU.',
          },
          {
            Aspecto: 'Costo',
            'Lo que indica candle-vllm': 'Gratuito y de código abierto, sin nivel de pago. Tú aportas tu propio cómputo y descargas los pesos de modelos abiertos por separado (por ejemplo, desde Hugging Face).',
          },
          { Aspecto: 'Licencia', 'Lo que indica candle-vllm': 'Licencia MIT.' },
          {
            Aspecto: 'Método de instalación',
            'Lo que indica candle-vllm': 'Script de shell de una línea (DEB o binario), `cargo install` desde el código con CUDA o Metal, o compilación con Docker.',
          },
          {
            Aspecto: 'Windows',
            'Lo que indica candle-vllm': 'No hay paquete para Windows en las releases y el README no documenta instalación en Windows.',
          },
          {
            Aspecto: 'Estado de versiones',
            'Lo que indica candle-vllm': `v0.9.1 (${formatDisplayDate('2026-08-20', 'es')}); última actualización del código el ${formatDisplayDate('2026-10-18', 'es')}.`,
          },
        ],
        note: 'Verifica el método de instalación recomendado actualmente y la compatibilidad de CUDA/drivers en [github.com/EricLBuehler/candle-vllm](https://github.com/EricLBuehler/candle-vllm) antes de ejecutar cualquier comando, ya que las instrucciones de instalación y las versiones de CUDA compatibles pueden cambiar entre versiones.',
      },
      downloadLinks: {
        id: 'download-links',
        title: 'Instalar candle-vllm',
        content: '**candle-vllm se instala de forma gratuita mediante un script de shell, cargo (compilación desde el código fuente) o Docker, y su código fuente está en GitHub.**',
        rows: [
          {
            Fuente: 'Repositorio de GitHub (código fuente, MIT)',
            Link: '[github.com/EricLBuehler/candle-vllm](https://github.com/EricLBuehler/candle-vllm)',
          },
          {
            Fuente: 'Paquetes listos (DEB y archivos para Linux, archivo para macOS)',
            Link: '[GitHub Releases](https://github.com/EricLBuehler/candle-vllm/releases)',
          },
          {
            Fuente: 'Framework Candle (framework ML subyacente)',
            Link: '[github.com/huggingface/candle](https://github.com/huggingface/candle)',
          },
          {
            Fuente: 'Entrada en el Local LLM Software Directory',
            Link: '[Local LLM Software Directory](/es/directory)',
          },
        ],
        columns: ['Fuente', 'Link'],
        note: 'El script elige el paquete según la GPU. Las compilaciones con CUDA 12.6 necesitan el controlador NVIDIA 525.60.13 o posterior y las de CUDA 13.0 (sm90 en adelante) el 580.65.06 o posterior. En Linux sin GPU NVIDIA el script se detiene salvo que indiques la plataforma. No hay instalador gráfico.',
      },
      networkDefaults: {
        id: 'network-defaults',
        title: 'Revisa primero la configuración de red',
        content: '**Por defecto candle-vllm escucha en `0.0.0.0`, es decir, en todas las interfaces de red del equipo y no solo en local.** Los puntos siguientes salen del código fuente del servidor.',
        items: [
          'La dirección de escucha por defecto es `0.0.0.0`, puerto 2000',
          'El código del servidor no muestra comprobación de clave API en sus endpoints',
          'La regla CORS acepta peticiones de cualquier origen web',
        ],
        note: 'Para usarlo en un solo equipo, arráncalo con `--h 127.0.0.1`. Para acceso por red, colócalo detrás de un cortafuegos o de un proxy inverso con autenticación. La interfaz web opcional (`--ui-server`) sigue escuchando en `0.0.0.0`: bloquea su puerto en redes compartidas.',
      },
      vsVllm: {
        id: 'vs-vllm',
        title: 'candle-vllm vs. vLLM en Python',
        content: '**candle-vllm no es un fork ni un port del proyecto original vLLM en Python — es una implementación en Rust independiente, construida desde cero, que sigue un diseño de serving similar (batching continuo, gestión eficiente de la caché KV) y cita el paper de vLLM como su enfoque de referencia.**',
        columns: ['Factor', 'candle-vllm', 'vLLM en Python'],
        rows: [
          {
            Factor: 'Lenguaje/runtime',
            'candle-vllm': 'Rust, no requiere runtime de Python para ejecutar el servidor',
            'vLLM en Python': 'Python, requiere un entorno de Python',
          },
          {
            Factor: 'Framework subyacente',
            'candle-vllm': 'Hugging Face Candle (framework ML en Rust)',
            'vLLM en Python': 'PyTorch',
          },
          {
            Factor: 'Compatibilidad de API',
            'candle-vllm': 'API HTTP compatible con OpenAI',
            'vLLM en Python': 'API HTTP compatible con OpenAI',
          },
          {
            Factor: 'Soporte de plataformas',
            'candle-vllm': 'CUDA, Apple Metal, CPU — misma base de código',
            'vLLM en Python': 'CUDA, ROCm y otros; Apple Silicon con el plugin comunitario vllm-metal',
          },
          {
            Factor: 'Madurez del ecosistema',
            'candle-vllm': `Comunidad más pequeña (${st.es('candle-vllm')} estrellas)`,
            'vLLM en Python': 'Grande, ampliamente desplegado en stacks de serving de LLM en producción',
          },
        ],
        itemHeadings: true,
        note: 'Esta comparación refleja la documentación propia de cada proyecto, no un benchmarking independiente de PromptQuorum. Verifica la paridad de funciones y el rendimiento actuales directamente con cada proyecto antes de elegir.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '¿Quién debería usar candle-vllm?',
        content: 'candle-vllm es adecuado para desarrolladores que quieren un motor de serving local compatible con OpenAI sin dependencia de Python, y que valoran ejecutar la misma base de código en CUDA y Apple Metal.',
        subsections: [
          {
            title: 'Usa candle-vllm si',
            list: [
              'quieres evitar una dependencia de runtime de Python en tu capa de serving de inferencia, por simplicidad de despliegue o por razones de compilación nativa',
              'necesitas ejecutar la misma base de código de serving tanto en un servidor con NVIDIA CUDA como en un Mac con Apple Silicon',
              'te sientes cómodo trabajando con herramientas de Rust (cargo) o binarios/imágenes Docker preconstruidos en lugar de un paquete de Python instalado con pip',
              'quieres un comportamiento de serving al estilo vLLM (batching continuo, reutilización de caché KV) sin adoptar todo el stack de vLLM en Python',
              'necesitas un soporte amplio de formatos de cuantización (GGUF, GPTQ, AWQ, Marlin, MXFP4, NVFP4) en un solo motor de serving',
            ],
          },
          {
            title: 'Busca otra opción si',
            list: [
              'necesitas el ecosistema más grande y maduro con el mayor soporte de comunidad — vLLM en Python tiene sustancialmente más despliegues en producción e integraciones de terceros',
              'quieres un instalador gráfico sin terminal — candle-vllm es un componente de servidor/API que se configura desde la línea de comandos o Docker',
              'dependes de una integración o plugin específico exclusivo de vLLM en Python que no tenga un equivalente en Rust/candle-vllm',
              'necesitas cifras de rendimiento verificadas de forma independiente y específicas de hardware antes de comprometerte — esta reseña no presenta los benchmarks autoinformados del proyecto como cifras confirmadas',
            ],
          },
        ],
      },
      notGoodFor: {
        id: 'not-good-for',
        title: 'Para qué no es buena opción candle-vllm',
        content: '**candle-vllm no es una buena opción si necesitas el ecosistema de integraciones existente más grande, un instalador gráfico sin terminal, o cifras de rendimiento verificadas de forma independiente antes de comprometerte.**',
        items: [
          'No es el ecosistema más maduro — vLLM en Python tiene una comunidad mucho más grande, más integraciones de terceros y más trayectoria en producción al momento de esta reseña',
          'No es una instalación gráfica o de un clic para escritorio — es un componente de servidor/API configurado mediante script de shell, compilación con cargo o Docker',
          'No es un reemplazo directo para cada plugin o flujo de trabajo específico de vLLM en Python — algunas herramientas construidas específicamente alrededor de los mecanismos internos de vLLM en Python no tienen un equivalente directo en Rust aquí',
          'No ha sido evaluado de forma independiente por PromptQuorum — esta reseña no confirma las cifras de velocidad de decodificación autoinformadas del proyecto con sus propias pruebas prácticas',
          'No hay una ronda de financiación o empresa que esta reseña pueda verificar — trátalo como un proyecto mantenido de forma independiente y apoyado por la comunidad',
          'No hay paquete listo para Windows; en Windows conviene mirar otro servidor',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Errores comunes al evaluar candle-vllm',
        content: 'La mayor parte de la confusión sobre candle-vllm proviene de asumir que es un port de Python a Rust de vLLM, o de asumir que está escrito en Python por el "vllm" en su nombre.',
        subsections: [
          {
            title: 'Error 1: asumir que candle-vllm es un port en Rust del vLLM de Python',
            content: 'Es una implementación en Rust independiente, construida desde cero sobre el framework Candle, que sigue un diseño de serving similar y cita el paper de vLLM como referencia — no reutiliza ni envuelve el código Python de vLLM.',
          },
          {
            title: 'Error 2: asumir que está escrito en Python',
            content: 'El nombre incluye "vllm", pero todo el servidor está escrito en Rust sobre el framework Candle de Hugging Face. No se requiere ningún runtime de Python para ejecutarlo.',
          },
          {
            title: 'Error 3: tratar las cifras de rendimiento autoinformadas como verificadas de forma independiente',
            content: 'El README del proyecto indica cifras de velocidad de decodificación para modelos y hardware específicos. Esta reseña no las presenta como benchmarks confirmados por PromptQuorum — verifica las cifras actuales en hardware similar al de tu propia configuración.',
          },
          {
            title: 'Error 4: confundir candle-vllm con el framework Candle en sí',
            content: 'Candle es el framework de ML de propósito general en Rust de Hugging Face y no incluye un servidor de API como este proyecto; candle-vllm es un motor de servicio aparte construido sobre él (hoy compila contra un fork de Candle mantenido bajo guoqingbao).',
          },
        ],
      },
      competitors: {
        id: 'competitors',
        title: 'Competidores y alternativas',
        content: '**Dentro de los motores de inferencia y serving de LLM locales, candle-vllm se compara sobre todo con otras plataformas de serving autoalojadas y compatibles con OpenAI — su principal diferenciador es ser nativo en Rust en lugar de basado en Python, con soporte nativo de Apple Metal junto a CUDA.**',
        rows: [
          {
            Tool: 'vLLM',
            'Más conocido por': 'El motor de servicio en Python cuyo diseño sigue candle-vllm',
            Link: '[vLLM explicado](/es/power-local-llm/vllm-explained)',
          },
          {
            Tool: 'mistral.rs',
            'Más conocido por': 'Motor en Rust con servidor compatible con OpenAI; macOS, Linux y Windows',
            Link: '[github.com/EricLBuehler/mistral.rs](https://github.com/EricLBuehler/mistral.rs)',
          },
          {
            Tool: 'LMDeploy',
            'Más conocido por': 'Kit de serving de LLM en Python del equipo InternLM, con cuantización e inferencia de alto rendimiento',
            Link: '[Reseña de LMDeploy](/es/power-local-llm/lmdeploy-review)',
          },
          {
            Tool: 'NVIDIA Dynamo',
            'Más conocido por': 'Framework de serving de inferencia distribuido para despliegues de LLM multi-nodo a gran escala',
            Link: '[Reseña de Dynamo](/es/power-local-llm/dynamo-review)',
          },
          {
            Tool: 'LoRAX',
            'Más conocido por': 'Framework de serving multi-adaptador LoRA para ejecutar muchas variantes ajustadas desde un modelo base',
            Link: '[Reseña de LoRAX](/es/power-local-llm/lorax-review)',
          },
        ],
        columns: ['Tool', 'Más conocido por', 'Link'],
        note: 'Esta lista refleja herramientas que se comparan habitualmente con candle-vllm dentro del segmento de motores de inferencia/serving, no una clasificación independiente de PromptQuorum — verifica el conjunto de funciones actual de cada herramienta antes de elegir.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Existe un vLLM escrito en Rust?',
            a: 'El proyecto vLLM está escrito en Python. candle-vllm es un servidor Rust independiente que sigue su diseño, con batching continuo y PagedAttention, y cita el artículo de vLLM.',
          },
          {
            q: '¿candle-vllm es lo mismo que Candle?',
            a: 'No. Candle es el framework de machine learning en Rust de Hugging Face; candle-vllm es un servidor LLM construido sobre él, que el README de Candle menciona como proyecto externo.',
          },
          {
            q: '¿Funciona candle-vllm sin GPU?',
            a: 'El código pasa a la CPU y muestra un aviso cuando no hay CUDA ni Metal. Solo el uso con GPU está documentado y empaquetado, así que cuenta con compilar desde el código y medir la velocidad tú mismo.',
          },
          {
            q: '¿Cómo instalo candle-vllm?',
            a: 'Ejecuta `curl -sSL https://ericlbuehler.github.io/candle-vllm/install.sh | bash` y arranca con `candle-vllm --m <model-id>`. Lee el script antes; las alternativas son compilar o usar Docker.',
          },
          {
            q: '¿Quién desarrolla candle-vllm?',
            a: 'Está en la cuenta de GitHub de Eric Buehler; Guoqing Bao tiene más commits y figura como mantenedor del paquete.',
          },
          {
            q: '¿candle-vllm funciona en Windows?',
            a: 'Las releases no incluyen paquete para Windows y el README solo documenta Linux con CUDA y macOS con Metal. Una pregunta de un usuario sobre Windows 11 en GitHub seguía sin respuesta en la última actualización de esta página.',
          },
          {
            q: '¿Ha verificado PromptQuorum de forma independiente las afirmaciones de rendimiento de candle-vllm?',
            a: 'No. Esta reseña se basa en el propio repositorio de GitHub y el README del proyecto, no en pruebas de rendimiento prácticas realizadas por PromptQuorum.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        links: [
          {
            url: 'https://github.com/EricLBuehler/candle-vllm',
            title: 'EricLBuehler/candle-vllm en GitHub',
            description: 'El repositorio de código fuente canónico, con licencia MIT, que incluye el README, la lista de modelos compatibles y las instrucciones de instalación.',
          },
          {
            url: 'https://github.com/huggingface/candle',
            title: 'huggingface/candle en GitHub',
            description: 'El framework de machine learning en Rust subyacente sobre el que está construido candle-vllm.',
          },
          {
            url: 'https://github.com/EricLBuehler/candle-vllm/releases',
            title: 'candle-vllm Releases',
            description: 'Fechas de las versiones y lista de paquetes listos.',
          },
          {
            url: 'https://github.com/EricLBuehler/candle-vllm/blob/master/src/main.rs',
            title: 'candle-vllm src/main.rs',
            description: 'Código del servidor: dirección de escucha, regla CORS, rutas y opciones.',
          },
          {
            url: 'https://github.com/EricLBuehler/mistral.rs',
            title: 'EricLBuehler/mistral.rs',
            description: 'README del motor de inferencia en Rust citado como alternativa.',
          },
          {
            url: 'https://github.com/vllm-project/vllm-metal',
            title: 'vllm-project/vllm-metal',
            description: 'Plugin comunitario de vLLM para Apple Silicon.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Comparativa de herramientas para ejecutar y servir LLM en local](/es/power-local-llm/local-llm-run-serve-compared): motores de inferencia, runtimes y pasarelas.',
          '[Reseña de LMDeploy](/es/power-local-llm/lmdeploy-review) — un kit de herramientas de serving de LLM basado en Python con cuantización e inferencia de alto rendimiento, para comparar con el candle-vllm nativo en Rust.',
          '[Reseña de Dynamo](/es/power-local-llm/dynamo-review) — un framework de serving de inferencia distribuido para despliegues de LLM multi-nodo a gran escala.',
          '[Reseña de LoRAX](/es/power-local-llm/lorax-review) — un framework de serving multi-adaptador LoRA para ejecutar muchas variantes ajustadas desde un modelo base.',
          '[Local LLM Software Directory 2026](/es/directory) — el catálogo completo de herramientas de IA local al que pertenece este artículo.',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    theme: 'Overview & Reference',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-03-19',
    publishDate: '2026-09-19',
    dateModified: '2026-12-14',
    educationalLevel: 'Advanced',
    audience: 'Desenvolvedores que querem um mecanismo de serving de LLM local, nativo em Rust e compatível com OpenAI, para CUDA ou Apple Metal, sem depender de um runtime Python',
    primaryTerm: 'candle-vllm',
    title: 'Análise do candle-vllm: servidor LLM estilo vLLM em Rust',
    seoTitle: 'candle-vllm: servidor LLM em Rust baseado no Candle',
    intro: 'O candle-vllm ([github.com/EricLBuehler/candle-vllm](https://github.com/EricLBuehler/candle-vllm)) é um mecanismo de inferência e serving de LLM gratuito, open source e nativo em Rust, construído sobre o framework de machine learning Candle da Hugging Face. Ele oferece um servidor de API compatível com OpenAI e busca um comportamento de serving no estilo vLLM sem exigir um runtime Python. Roda a partir da mesma base de código tanto em NVIDIA CUDA quanto em Apple Metal. Esta análise cobre o que ele faz, como se compara ao projeto vLLM escrito em Python do qual herda seu modelo de serving, e para quem ele é indicado.',
    metaDescription: 'candle-vllm é um servidor LLM gratuito em Rust sobre o Candle, com API compatível com a OpenAI para CUDA no Linux e Metal no macOS. Veja os limites.',
    readTime: '10 min de leitura',
    targetKeywords: ['candle-vllm', 'vllm rust', 'candle llm', 'candle rust', 'servidor LLM em Rust'],
    leadAnswerBlock: '**O candle-vllm é um mecanismo de inferência e serving de LLM gratuito, open source e nativo em Rust, construído sobre o framework de machine learning Candle da Hugging Face, que fornece um servidor de API compatível com OpenAI com recursos de serving no estilo vLLM (batching contínuo, gerenciamento de memória semelhante ao PagedAttention, suporte a quantização) implementados nativamente em Rust em vez de como uma portabilidade de Python.** Ele executa a mesma base de código em NVIDIA CUDA (Linux) e Apple Metal (macOS/Apple Silicon), além de fallback para CPU, e é compatível com diversas famílias de modelos abertos nos formatos SafeTensors, GGUF, GPTQ, AWQ e outros.',
    quickAnswerTop: {
      pt: {
        question: 'O que é o candle-vllm e quanto custa?',
        answer: 'O candle-vllm é um mecanismo de serving de LLM gratuito e open source (MIT), escrito inteiramente em Rust e construído sobre o framework ML Candle da Hugging Face, que expõe um servidor de API compatível com OpenAI para inferência local ou auto-hospedada. Ele segue o design de serving (batching contínuo, gerenciamento eficiente de cache KV) do projeto vLLM em Python, mas é uma reimplementação em Rust construída do zero, não uma portabilidade ou wrapper de Python para Rust.',
        bullets: [
          'Gratuito e de código aberto sob a licença MIT',
          'Servidor escrito em Rust sobre o framework Candle da Hugging Face',
          'Pacotes prontos para CUDA no Linux e Metal no Apple Silicon; sem pacote para Windows',
          'Endpoints de chat e embeddings compatíveis com a OpenAI, interface web opcional',
          'Por padrão escuta em todas as interfaces de rede: restrinja em redes compartilhadas',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Pontos principais', anchor: 'tldr' },
      { label: 'O que é o candle-vllm?', anchor: 'what-is-candle-vllm' },
      { label: 'O que o candle-vllm realmente faz?', anchor: 'what-it-does' },
      { label: 'Plataforma, preço e licenciamento', anchor: 'platform-and-licensing' },
      { label: 'Instalar o candle-vllm', anchor: 'download-links' },
      { label: 'Confira primeiro os padrões de rede', anchor: 'network-defaults' },
      { label: 'candle-vllm vs. vLLM em Python', anchor: 'vs-vllm' },
      { label: 'Quem deveria usar o candle-vllm?', anchor: 'who-should-use' },
      { label: 'Para que o candle-vllm não é indicado', anchor: 'not-good-for' },
      { label: 'Erros comuns ao avaliar o candle-vllm', anchor: 'common-mistakes' },
      { label: 'Concorrentes e alternativas', anchor: 'competitors' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Pontos principais: candle-vllm',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O candle-vllm é um mecanismo de serving de LLM gratuito e open source (MIT), escrito nativamente em Rust sobre o framework Candle da Hugging Face, oferecendo um servidor de API compatível com OpenAI com comportamento de serving no estilo vLLM tanto em NVIDIA CUDA quanto em Apple Metal.',
          },
          {
            type: 'plain-terms',
            text: 'O candle-vllm é um programa que executa um modelo de linguagem no seu próprio computador ou servidor e o oferece a outros aplicativos no formato da API da OpenAI. Muitas ferramentas feitas para essa API funcionam depois de trocar a URL base. Ele é escrito em Rust e adota o desenho de serviço do projeto Python vLLM sem reaproveitar o código Python.',
          },
        ],
        items: [
          'O candle-vllm ([github.com/EricLBuehler/candle-vllm](https://github.com/EricLBuehler/candle-vllm)) é um mecanismo de inferência e serving gratuito, open source e nativo em Rust',
          'Construído sobre o framework Candle da Hugging Face; o repositório é de EricLBuehler e Guoqing Bao (guoqingbao) tem mais commits',
          'Licenciado sob MIT, confirmado pela licença do repositório',
          'Segue sua abordagem de serving — batching contínuo, gerenciamento eficiente de cache KV — do projeto vLLM em Python, citado por meio do paper do vLLM (arxiv.org/abs/2309.06180), mas é uma reimplementação em Rust construída do zero, não uma portabilidade do código Python do vLLM',
          'Executa um servidor de API compatível com OpenAI em `http://localhost:2000` por padrão, com interface web integrada opcional',
          'Roda em NVIDIA CUDA (Linux) e Apple Metal (macOS); sem GPU detectada, o código passa para a CPU',
          `${st.pt('candle-vllm')} estrelas no GitHub`,
          `Versão mais recente v0.9.1 (${formatDisplayDate('2026-08-20', 'pt')}); última atualização do código em ${formatDisplayDate('2026-10-18', 'pt')}`,
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta análise é baseada no próprio repositório GitHub e no README do projeto. Ela não reproduz os benchmarks de velocidade de decodificação autodeclarados pelo projeto como números verificados de forma independente, já que a PromptQuorum não realizou seus próprios testes práticos de desempenho do candle-vllm.',
          },
        ],
      },
      overview: {
        id: 'what-is-candle-vllm',
        title: 'O que é o candle-vllm?',
        content: '**O candle-vllm é um mecanismo de inferência e serving de LLM gratuito e open source, escrito inteiramente em Rust, construído sobre o framework de machine learning Candle da Hugging Face, em vez de sobre Python.** O código está no GitHub, na conta de EricLBuehler.',
        items: [
          'Tipo de produto: um mecanismo de serving / servidor de API que você mesmo executa, não um serviço hospedado nem um aplicativo de chat para desktop',
          'Desenvolvedores: Eric Buehler (dono do repositório e titular da licença) e Guoqing Bao (mais commits, listado como mantenedor do pacote)',
          'Framework subjacente: Candle, o framework de machine learning nativo em Rust da Hugging Face — o candle-vllm é construído sobre ele, não é um fork nem uma renomeação do próprio Candle',
          'Licença: MIT',
          'Financiamento: nenhuma rodada de investimento, investidor ou apoio comercial foi encontrado para esta análise — trate-o como um projeto open source mantido de forma independente pela comunidade',
          `Escala: ${st.pt('candle-vllm')} estrelas no GitHub e menos de 100 forks`,
        ],
        note: 'O candle-vllm é um dos vários projetos de inferência baseados em Rust construídos sobre o Candle; verifique se você está olhando especificamente para github.com/EricLBuehler/candle-vllm, já que o próprio Candle hospeda vários projetos de exemplo e derivados de serving dentro do ecossistema mais amplo da Hugging Face.',
      },
      whatItDoes: {
        id: 'what-it-does',
        title: 'O que o candle-vllm realmente faz?',
        content: '**O candle-vllm carrega um LLM aberto e o disponibiliza por meio de uma API HTTP compatível com OpenAI, aplicando otimizações de serving semelhantes em espírito ao projeto vLLM em Python — batching contínuo, gerenciamento eficiente de memória para o cache de atenção e suporte a quantização — implementadas nativamente em Rust.**',
        items: [
          'Servidor de API compatível com OpenAI: escuta em `http://localhost:2000` por padrão, então clientes construídos para o formato da API da OpenAI muitas vezes conseguem se conectar com uma mudança na URL base',
          'Interface web integrada opcional: adicione `--ui-server`; ela usa a porta da API menos um (1999 quando a API está na 2000)',
          'Amplo suporte a famílias de modelos segundo o README: Qwen, Llama, Mistral, Phi3/Phi4, DeepSeek (incluindo V3/R1), GLM, Yi, StableLM, Gemma, QwQ e modelos de visão-linguagem',
          'Suporte a formatos de modelo segundo a documentação do projeto: SafeTensors, GGUF, GPTQ, AWQ, Marlin, MXFP4 e NVFP4',
          'Recursos de desempenho descritos no README: Flash Attention, uma opção de backend FlashInfer, CUDA Graphs, batching contínuo e prefix caching (reutilização do cache KV entre solicitações)',
          'Recurso de eficiência de memória: compressão de cache KV "TurboQuant", que o README descreve como capaz de proporcionar uma extensão substancial do comprimento de contexto por meio de variantes de quantização de cache de 2 a 4 bits',
          'Multi-GPU e multinó: inferência com paralelismo de tensores (segundo o README, o número de GPUs deve ser potência de 2) e coordenação entre nós por TCP sem MPI',
          'Integração com ferramentas: suporte documentado ao Model Context Protocol (MCP) e chamadas de ferramentas/funções compatíveis com OpenAI',
          'Endpoints registrados pelo servidor: `/v1/chat/completions`, `/v1/models` e `/v1/embeddings`; o código do servidor não mostra a rota antiga `/v1/completions`',
          'Decodificação especulativa para modelos Qwen3.5, 3.6 e 3.8: MTP e DFlash2. O DFlash2 entrou depois da versão v0.9.1, então exige compilar a partir do código',
        ],
        note: 'Esta análise não reproduz os números de tokens por segundo autodeclarados do candle-vllm como benchmarks verificados, já que dependem fortemente do tamanho do modelo, da quantização e do hardware, e a PromptQuorum não os reproduziu de forma independente. Consulte o repositório GitHub do projeto para números atuais e específicos de hardware antes de confiar em qualquer valor.',
      },
      platformLicensing: {
        id: 'platform-and-licensing',
        itemHeadings: true,
        title: 'Plataforma, preço e licenciamento',
        columns: ['Aspecto', 'O que o candle-vllm declara'],
        rows: [
          {
            Aspecto: 'Plataforma',
            'O que o candle-vllm declara': 'Processo servidor ou biblioteca Rust. CUDA 11/12/13 no Linux, Metal no Apple Silicon; alternativa em CPU no código, sem pacote só para CPU.',
          },
          {
            Aspecto: 'Custo',
            'O que o candle-vllm declara': 'Gratuito e open source, sem nível pago. Você fornece seu próprio poder computacional e baixa os pesos de modelos abertos separadamente (por exemplo, do Hugging Face).',
          },
          { Aspecto: 'Licenciamento', 'O que o candle-vllm declara': 'Licença MIT.' },
          {
            Aspecto: 'Método de instalação',
            'O que o candle-vllm declara': 'Script de shell em uma linha (DEB ou binário), `cargo install` a partir do código com CUDA ou Metal, ou build com Docker.',
          },
          {
            Aspecto: 'Windows',
            'O que o candle-vllm declara': 'Não há pacote para Windows nas releases e o README não documenta instalação no Windows.',
          },
          {
            Aspecto: 'Situação das versões',
            'O que o candle-vllm declara': `v0.9.1 (${formatDisplayDate('2026-08-20', 'pt')}); última atualização do código em ${formatDisplayDate('2026-10-18', 'pt')}.`,
          },
        ],
        note: 'Verifique o método de instalação atualmente recomendado e a compatibilidade de CUDA/driver em [github.com/EricLBuehler/candle-vllm](https://github.com/EricLBuehler/candle-vllm) antes de executar qualquer comando, já que as instruções de instalação e as versões de CUDA suportadas podem mudar entre versões.',
      },
      downloadLinks: {
        id: 'download-links',
        title: 'Instalar o candle-vllm',
        content: '**O candle-vllm é instalado gratuitamente via script shell, cargo (compilação a partir do código-fonte) ou Docker, e seu código-fonte está no GitHub.**',
        rows: [
          {
            Fonte: 'Repositório GitHub (código-fonte, MIT)',
            Link: '[github.com/EricLBuehler/candle-vllm](https://github.com/EricLBuehler/candle-vllm)',
          },
          {
            Fonte: 'Pacotes prontos (DEB e arquivos para Linux, arquivo para macOS)',
            Link: '[GitHub Releases](https://github.com/EricLBuehler/candle-vllm/releases)',
          },
          {
            Fonte: 'Framework Candle (framework ML subjacente)',
            Link: '[github.com/huggingface/candle](https://github.com/huggingface/candle)',
          },
          {
            Fonte: 'Entrada no Local LLM Software Directory',
            Link: '[Local LLM Software Directory](/pt/directory)',
          },
        ],
        columns: ['Fonte', 'Link'],
        note: 'O script escolhe o pacote conforme a GPU. Builds com CUDA 12.6 precisam do driver NVIDIA 525.60.13 ou mais novo, e builds com CUDA 13.0 (sm90 em diante) do 580.65.06 ou mais novo. No Linux sem GPU NVIDIA o script para, a menos que você informe a plataforma. Não há instalador gráfico.',
      },
      networkDefaults: {
        id: 'network-defaults',
        title: 'Confira primeiro os padrões de rede',
        content: '**Por padrão, o candle-vllm escuta em `0.0.0.0`, ou seja, em todas as interfaces de rede da máquina e não apenas localmente.** Os pontos abaixo vêm do código-fonte do servidor.',
        items: [
          'O endereço de escuta padrão é `0.0.0.0`, porta 2000',
          'O código do servidor não mostra verificação de chave de API nos endpoints',
          'A regra de CORS aceita requisições de qualquer origem web',
        ],
        note: 'Para uso em uma só máquina, inicie com `--h 127.0.0.1`. Para acesso pela rede, coloque atrás de um firewall ou de um proxy reverso com autenticação. A interface web opcional (`--ui-server`) continua escutando em `0.0.0.0`: bloqueie a porta dela em redes compartilhadas.',
      },
      vsVllm: {
        id: 'vs-vllm',
        title: 'candle-vllm vs. vLLM em Python',
        content: '**O candle-vllm não é um fork nem uma portabilidade do projeto vLLM original em Python — é uma implementação em Rust independente, construída do zero, que segue um design de serving semelhante (batching contínuo, gerenciamento eficiente de cache KV) e cita o paper do vLLM como sua abordagem de referência.**',
        columns: ['Fator', 'candle-vllm', 'vLLM em Python'],
        rows: [
          {
            Fator: 'Linguagem/runtime',
            'candle-vllm': 'Rust, sem necessidade de runtime Python para rodar o servidor',
            'vLLM em Python': 'Python, exige um ambiente Python',
          },
          {
            Fator: 'Framework subjacente',
            'candle-vllm': 'Hugging Face Candle (framework ML em Rust)',
            'vLLM em Python': 'PyTorch',
          },
          {
            Fator: 'Compatibilidade de API',
            'candle-vllm': 'API HTTP compatível com OpenAI',
            'vLLM em Python': 'API HTTP compatível com OpenAI',
          },
          {
            Fator: 'Suporte de plataforma',
            'candle-vllm': 'CUDA, Apple Metal, CPU — mesma base de código',
            'vLLM em Python': 'CUDA, ROCm e outros; Apple Silicon pelo plugin comunitário vllm-metal',
          },
          {
            Fator: 'Maturidade do ecossistema',
            'candle-vllm': `Comunidade menor (${st.pt('candle-vllm')} estrelas)`,
            'vLLM em Python': 'Grande, amplamente implantado em stacks de serving de LLM em produção',
          },
        ],
        itemHeadings: true,
        note: 'Esta comparação reflete a documentação própria de cada projeto, não um benchmarking independente da PromptQuorum. Verifique a paridade de recursos e o desempenho atuais diretamente com cada projeto antes de escolher.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Quem deveria usar o candle-vllm?',
        content: 'O candle-vllm é indicado para desenvolvedores que querem um mecanismo de serving local compatível com OpenAI sem dependência de Python, e que valorizam rodar a mesma base de código em CUDA e Apple Metal.',
        subsections: [
          {
            title: 'Use o candle-vllm se você',
            list: [
              'quer evitar uma dependência de runtime Python na sua camada de serving de inferência, por simplicidade de implantação ou motivos de compilação nativa',
              'precisa rodar a mesma base de código de serving tanto em um servidor NVIDIA CUDA quanto em um Mac com Apple Silicon',
              'está confortável trabalhando com ferramentas Rust (cargo) ou binários/imagens Docker pré-compilados, em vez de um pacote Python instalado via pip',
              'quer um comportamento de serving no estilo vLLM (batching contínuo, reutilização de cache KV) sem adotar toda a stack Python do vLLM',
              'precisa de amplo suporte a formatos de quantização (GGUF, GPTQ, AWQ, Marlin, MXFP4, NVFP4) em um único mecanismo de serving',
            ],
          },
          {
            title: 'Procure outra opção se você',
            list: [
              'precisa do ecossistema mais amplo e maduro, com o maior suporte de comunidade — o vLLM em Python tem substancialmente mais implantações em produção e integrações de terceiros',
              'quer um instalador gráfico sem terminal — o candle-vllm é um componente de servidor/API configurado pela linha de comando ou Docker',
              'depende de uma integração ou plugin específico exclusivo do vLLM em Python, sem equivalente em Rust/candle-vllm',
              'precisa de números de throughput verificados de forma independente e específicos de hardware antes de se comprometer — esta análise não apresenta os benchmarks autodeclarados do projeto como números confirmados',
            ],
          },
        ],
      },
      notGoodFor: {
        id: 'not-good-for',
        title: 'Para que o candle-vllm não é indicado',
        content: '**O candle-vllm não é uma boa opção se você precisa do maior ecossistema de integrações existente, de um instalador gráfico sem terminal, ou de números de desempenho verificados de forma independente antes de se comprometer.**',
        items: [
          'Não é o ecossistema mais maduro — o vLLM em Python tem uma comunidade muito maior, mais integrações de terceiros e mais histórico em produção no momento desta análise',
          'Não é uma instalação gráfica ou de um clique para desktop — é um componente de servidor/API configurado via script shell, compilação com cargo ou Docker',
          'Não é um substituto direto para todo plugin ou fluxo de trabalho específico do vLLM em Python — algumas ferramentas construídas especificamente em torno dos mecanismos internos do vLLM em Python não têm um equivalente direto em Rust aqui',
          'Não foi avaliado de forma independente pela PromptQuorum — esta análise não confirma os números de velocidade de decodificação autodeclarados do projeto com seus próprios testes práticos',
          'Não há rodada de investimento ou empresa que esta análise consiga verificar — trate-o como um projeto mantido de forma independente e apoiado pela comunidade',
          'Não há pacote pronto para Windows; nesse sistema vale procurar outro servidor',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erros comuns ao avaliar o candle-vllm',
        content: 'A maior parte da confusão em torno do candle-vllm vem de supor que ele é uma portabilidade de Python para Rust do vLLM, ou de supor que ele é escrito em Python por causa do "vllm" no nome.',
        subsections: [
          {
            title: 'Erro 1: supor que o candle-vllm é uma portabilidade em Rust do vLLM em Python',
            content: 'Na verdade, é uma implementação em Rust independente, construída do zero sobre o framework Candle, que segue um design de serving semelhante e cita o paper do vLLM como referência — não reutiliza nem envolve o código Python do vLLM.',
          },
          {
            title: 'Erro 2: supor que ele é escrito em Python',
            content: 'O nome inclui "vllm", mas todo o servidor é escrito em Rust sobre o framework Candle da Hugging Face. Nenhum runtime Python é necessário para executá-lo.',
          },
          {
            title: 'Erro 3: tratar números de throughput autodeclarados como verificados de forma independente',
            content: 'O README do projeto indica números de velocidade de decodificação para modelos e hardware específicos. Esta análise não os apresenta como benchmarks confirmados pela PromptQuorum — verifique os números atuais em hardware compatível com sua própria configuração.',
          },
          {
            title: 'Erro 4: confundir o candle-vllm com o próprio framework Candle',
            content: 'O Candle é o framework de ML de uso geral em Rust da Hugging Face e não traz um servidor de API como este projeto; o candle-vllm é um motor de serviço separado construído sobre ele (hoje compila contra um fork do Candle mantido sob guoqingbao).',
          },
        ],
      },
      competitors: {
        id: 'competitors',
        title: 'Concorrentes e alternativas',
        content: '**Entre os mecanismos de inferência e serving de LLM locais, o candle-vllm é mais comparável a outras plataformas de serving auto-hospedadas e compatíveis com OpenAI — seu principal diferencial é ser nativo em Rust em vez de baseado em Python, com suporte nativo a Apple Metal além de CUDA.**',
        rows: [
          {
            Tool: 'vLLM',
            'Mais conhecido por': 'O motor de serviço em Python cujo desenho o candle-vllm segue',
            Link: '[vLLM explicado](/pt/power-local-llm/vllm-explained)',
          },
          {
            Tool: 'mistral.rs',
            'Mais conhecido por': 'Motor em Rust com servidor compatível com a OpenAI; macOS, Linux e Windows',
            Link: '[github.com/EricLBuehler/mistral.rs](https://github.com/EricLBuehler/mistral.rs)',
          },
          {
            Tool: 'LMDeploy',
            'Mais conhecido por': 'Kit de serving de LLM em Python da equipe InternLM, com quantização e inferência de alto throughput',
            Link: '[Análise do LMDeploy](/pt/power-local-llm/lmdeploy-review)',
          },
          {
            Tool: 'NVIDIA Dynamo',
            'Mais conhecido por': 'Framework de serving de inferência distribuída para implantações de LLM multi-nó em larga escala',
            Link: '[Análise do Dynamo](/pt/power-local-llm/dynamo-review)',
          },
          {
            Tool: 'LoRAX',
            'Mais conhecido por': 'Framework de serving multi-adaptador LoRA para rodar muitas variantes ajustadas a partir de um modelo base',
            Link: '[Análise do LoRAX](/pt/power-local-llm/lorax-review)',
          },
        ],
        columns: ['Tool', 'Mais conhecido por', 'Link'],
        note: 'Esta lista reflete ferramentas comumente comparadas ao candle-vllm dentro do segmento de mecanismos de inferência/serving, não um ranking independente da PromptQuorum — verifique o conjunto de recursos atual de cada ferramenta antes de escolher.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Existe um vLLM escrito em Rust?',
            a: 'O projeto vLLM em si é em Python. O candle-vllm é um servidor Rust independente que segue o mesmo desenho, com batching contínuo e PagedAttention, e cita o artigo do vLLM.',
          },
          {
            q: 'candle-vllm é a mesma coisa que Candle?',
            a: 'Não. O Candle é o framework de machine learning em Rust da Hugging Face; o candle-vllm é um servidor LLM construído sobre ele, citado no README do Candle como projeto externo.',
          },
          {
            q: 'O candle-vllm roda sem GPU?',
            a: 'O código passa para a CPU e emite um aviso quando não há CUDA nem Metal. Só o uso com GPU é documentado e empacotado, então conte em compilar a partir do código e medir a velocidade você mesmo.',
          },
          {
            q: 'Como instalo o candle-vllm?',
            a: 'Execute `curl -sSL https://ericlbuehler.github.io/candle-vllm/install.sh | bash` e inicie com `candle-vllm --m <model-id>`. Leia o script antes; as alternativas são compilar ou usar Docker.',
          },
          {
            q: 'Quem desenvolve o candle-vllm?',
            a: 'O projeto fica na conta de Eric Buehler no GitHub; Guoqing Bao tem mais commits e é listado como mantenedor do pacote.',
          },
          {
            q: 'O candle-vllm roda no Windows?',
            a: 'As releases não trazem pacote para Windows e o README documenta apenas Linux com CUDA e macOS com Metal. Uma pergunta de usuário sobre Windows 11 no GitHub estava sem resposta na última atualização desta página.',
          },
          {
            q: 'A PromptQuorum verificou de forma independente as alegações de desempenho do candle-vllm?',
            a: 'Não. Esta análise é baseada no próprio repositório GitHub e no README do projeto, não em testes práticos de desempenho realizados pela PromptQuorum.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        links: [
          {
            url: 'https://github.com/EricLBuehler/candle-vllm',
            title: 'EricLBuehler/candle-vllm no GitHub',
            description: 'O repositório de código-fonte canônico, licenciado sob MIT, incluindo README, lista de modelos suportados e instruções de instalação.',
          },
          {
            url: 'https://github.com/huggingface/candle',
            title: 'huggingface/candle no GitHub',
            description: 'O framework de machine learning em Rust subjacente sobre o qual o candle-vllm é construído.',
          },
          {
            url: 'https://github.com/EricLBuehler/candle-vllm/releases',
            title: 'candle-vllm Releases',
            description: 'Datas das versões e lista de pacotes prontos.',
          },
          {
            url: 'https://github.com/EricLBuehler/candle-vllm/blob/master/src/main.rs',
            title: 'candle-vllm src/main.rs',
            description: 'Código do servidor: endereço de escuta, regra de CORS, rotas e opções.',
          },
          {
            url: 'https://github.com/EricLBuehler/mistral.rs',
            title: 'EricLBuehler/mistral.rs',
            description: 'README do motor de inferência em Rust citado como alternativa.',
          },
          {
            url: 'https://github.com/vllm-project/vllm-metal',
            title: 'vllm-project/vllm-metal',
            description: 'Plugin comunitário do vLLM para Apple Silicon.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Comparativo de ferramentas para executar e servir LLMs localmente](/pt/power-local-llm/local-llm-run-serve-compared): motores de inferência, runtimes e gateways.',
          '[Análise do LMDeploy](/pt/power-local-llm/lmdeploy-review) — um kit de ferramentas de serving de LLM baseado em Python com quantização e inferência de alto throughput, para comparação com o candle-vllm, nativo em Rust.',
          '[Análise do Dynamo](/pt/power-local-llm/dynamo-review) — um framework de serving de inferência distribuída para implantações de LLM multi-nó em larga escala.',
          '[Análise do LoRAX](/pt/power-local-llm/lorax-review) — um framework de serving multi-adaptador LoRA para rodar muitas variantes ajustadas a partir de um modelo base.',
          '[Local LLM Software Directory 2026](/pt/directory) — o catálogo completo de ferramentas de IA local ao qual este artigo pertence.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    theme: 'Overview & Reference',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-03-19',
    publishDate: '2026-09-19',
    dateModified: '2026-12-14',
    educationalLevel: 'Advanced',
    audience: 'المطورون الذين يريدون محرك تقديم نماذج لغوية محلية أصلي بلغة Rust ومتوافق مع OpenAI، يعمل على CUDA أو Apple Metal، دون الاعتماد على بيئة تشغيل Python',
    primaryTerm: 'candle-vllm',
    title: 'مراجعة candle-vllm: خادم LLM بلغة Rust على نمط vLLM',
    seoTitle: 'candle-vllm: خادم LLM بلغة Rust مبني على Candle',
    intro: 'candle-vllm ([github.com/EricLBuehler/candle-vllm](https://github.com/EricLBuehler/candle-vllm)) هو محرك استدلال وتقديم مجاني ومفتوح المصدر للنماذج اللغوية الكبيرة، مكتوب بالكامل بلغة Rust، ومبني على إطار عمل التعلم الآلي Candle من Hugging Face. يوفر خادم API متوافقًا مع OpenAI، ويهدف إلى سلوك تقديم شبيه بـ vLLM دون الحاجة إلى بيئة تشغيل Python. يعمل بنفس قاعدة الكود على كل من NVIDIA CUDA وApple Metal. تتناول هذه المراجعة ما يقدمه، ومقارنته بمشروع vLLM المكتوب بلغة Python الذي استمد منه نموذج التقديم، ومن هي الفئة المناسبة له.',
    metaDescription: 'candle-vllm خادم LLM مجاني بلغة Rust مبني على Candle، بواجهة متوافقة مع OpenAI على CUDA في Linux وMetal في macOS. مع طريقة التثبيت والقيود.',
    readTime: '10 دقائق للقراءة',
    targetKeywords: ['candle-vllm', 'vllm rust', 'candle llm', 'candle rust', 'خادم LLM بلغة Rust'],
    leadAnswerBlock: '**candle-vllm هو محرك استدلال وتقديم مجاني ومفتوح المصدر للنماذج اللغوية الكبيرة، مكتوب بالكامل بلغة Rust ومبني على إطار عمل التعلم الآلي Candle من Hugging Face، ويوفر خادم API متوافقًا مع OpenAI مع ميزات تقديم شبيهة بـ vLLM (المعالجة الدُفعية المستمرة، إدارة ذاكرة شبيهة بـ PagedAttention، دعم الضغط الكمّي) منفَّذة أصليًا بلغة Rust وليست منقولة عن Python.** يستخدم نفس قاعدة الكود على NVIDIA CUDA (على Linux) وApple Metal (على macOS/Apple Silicon)، بالإضافة إلى العمل الاحتياطي على المعالج CPU، ويدعم مجموعة واسعة من عائلات النماذج المفتوحة بصيغ SafeTensors وGGUF وGPTQ وAWQ وغيرها.',
    quickAnswerTop: {
      ar: {
        question: 'ما هو candle-vllm وكم تكلفته؟',
        answer: 'candle-vllm هو محرك تقديم نماذج لغوية مجاني ومفتوح المصدر (رخصة MIT)، مكتوب بالكامل بلغة Rust ومبني على إطار عمل Candle للتعلم الآلي من Hugging Face، يوفّر خادم API متوافقًا مع OpenAI للاستدلال المحلي أو المستضاف ذاتيًا. يستمد تصميم التقديم فيه (المعالجة الدُفعية المستمرة، الإدارة الفعّالة لذاكرة التخزين المؤقت KV) من نهج مشروع vLLM المكتوب بلغة Python، لكنه إعادة تنفيذ كاملة بلغة Rust من الصفر، وليس نقلاً أو غلافًا من Python إلى Rust.',
        bullets: [
          'مجاني ومفتوح المصدر برخصة MIT',
          'خادم مكتوب بلغة Rust على إطار Candle من Hugging Face',
          'حزم جاهزة لـ CUDA على Linux وMetal على Apple Silicon، ولا توجد حزمة لنظام Windows',
          'نقاط وصول للمحادثة والتضمينات متوافقة مع OpenAI وواجهة ويب اختيارية',
          'يستمع افتراضيًا على جميع واجهات الشبكة، لذا قيّده قبل استخدامه في شبكة مشتركة',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'النقاط الرئيسية', anchor: 'tldr' },
      { label: 'ما هو candle-vllm؟', anchor: 'what-is-candle-vllm' },
      { label: 'ماذا يقدم candle-vllm فعليًا؟', anchor: 'what-it-does' },
      { label: 'المنصة والتسعير والترخيص', anchor: 'platform-and-licensing' },
      { label: 'تثبيت candle-vllm', anchor: 'download-links' },
      { label: 'راجع إعدادات الشبكة الافتراضية أولًا', anchor: 'network-defaults' },
      { label: 'candle-vllm مقابل vLLM بلغة Python', anchor: 'vs-vllm' },
      { label: 'من يجب أن يستخدم candle-vllm؟', anchor: 'who-should-use' },
      { label: 'ما لا يصلح له candle-vllm', anchor: 'not-good-for' },
      { label: 'أخطاء شائعة عند تقييم candle-vllm', anchor: 'common-mistakes' },
      { label: 'المنافسون والبدائل', anchor: 'competitors' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'النقاط الرئيسية: candle-vllm',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'candle-vllm هو محرك تقديم نماذج لغوية مجاني ومفتوح المصدر (رخصة MIT)، مكتوب أصليًا بلغة Rust فوق إطار عمل Candle من Hugging Face، ويوفر خادم API متوافقًا مع OpenAI مع سلوك تقديم شبيه بـ vLLM على كل من NVIDIA CUDA وApple Metal.',
          },
          {
            type: 'plain-terms',
            text: 'candle-vllm برنامج يشغّل نموذج ذكاء اصطناعي لغويًا على حاسوبك أو خادمك ويتيحه للتطبيقات الأخرى بصيغة طلبات واجهة OpenAI نفسها، فتعمل معه أدوات كثيرة بعد تغيير العنوان الأساسي. وهو مكتوب بلغة Rust ويأخذ تصميم الخدمة من مشروع vLLM المكتوب بلغة Python دون إعادة استخدام شيفرته.',
          },
        ],
        items: [
          'candle-vllm ([github.com/EricLBuehler/candle-vllm](https://github.com/EricLBuehler/candle-vllm)) محرك استدلال وتقديم مجاني ومفتوح المصدر وأصلي بلغة Rust',
          'مبني على إطار Candle من Hugging Face؛ المستودع تابع لـ EricLBuehler وصاحب أكبر عدد من التعديلات هو Guoqing Bao ‏(guoqingbao)',
          'مرخّص بموجب MIT، ومؤكد من خلال رخصة المستودع',
          'يستمد نهج التقديم فيه — المعالجة الدُفعية المستمرة، الإدارة الفعّالة لذاكرة التخزين المؤقت KV — من مشروع vLLM بلغة Python، وذلك بالاستناد إلى ورقة vLLM البحثية (arxiv.org/abs/2309.06180)، لكنه إعادة تنفيذ كاملة بلغة Rust من الصفر، وليس نقلاً لكود vLLM بلغة Python',
          'يشغّل خادم API متوافقًا مع OpenAI على `http://localhost:2000` افتراضيًا، مع واجهة ويب مدمجة اختيارية',
          'يعمل على NVIDIA CUDA ‏(Linux) وApple Metal ‏(macOS)؛ وإذا لم يجد معالج رسوميات ينتقل إلى المعالج المركزي',
          `${st.ar('candle-vllm')} نجمة على GitHub`,
          `أحدث إصدار v0.9.1 ‏(${formatDisplayDate('2026-08-20', 'ar')})؛ آخر تحديث للشيفرة في ${formatDisplayDate('2026-10-18', 'ar')}`,
        ],
        callouts: [
          {
            type: 'note',
            text: 'تستند هذه المراجعة إلى مستودع GitHub وملف README الخاص بالمشروع نفسه. ولا تُعرض مقاييس سرعة فك التشفير التي يعلن عنها المشروع بنفسه كأرقام تم التحقق منها بشكل مستقل، إذ لم تُجرِ PromptQuorum اختبارات أداء عملية خاصة بها على candle-vllm.',
          },
        ],
      },
      overview: {
        id: 'what-is-candle-vllm',
        title: 'ما هو candle-vllm؟',
        content: '**candle-vllm هو محرك استدلال وتقديم مجاني ومفتوح المصدر للنماذج اللغوية الكبيرة، مكتوب بالكامل بلغة Rust، ومبني على إطار عمل Candle للتعلم الآلي من Hugging Face بدلاً من Python.** شيفرته المصدرية على GitHub في حساب EricLBuehler.',
        items: [
          'نوع المنتج: محرك تقديم / خادم API تقوم بتشغيله بنفسك، وليس خدمة مستضافة أو تطبيق دردشة لسطح المكتب',
          'المطورون: Eric Buehler (مالك المستودع وصاحب حقوق الرخصة) وGuoqing Bao (أكثر التعديلات، ومذكور بصفته مشرف الحزمة)',
          'الإطار الأساسي: Candle، إطار عمل التعلم الآلي الأصلي بلغة Rust من Hugging Face — candle-vllm مبني فوقه، وليس نسخة متفرعة أو إعادة تسمية لـ Candle نفسه',
          'الترخيص: MIT',
          'التمويل: لم يُعثر على أي جولة تمويل أو مستثمر أو جهة دعم تجارية لهذه المراجعة — يُعامَل كمشروع مفتوح المصدر يُصان بشكل مستقل من قِبل المجتمع',
          `الحجم: ${st.ar('candle-vllm')} نجمة على GitHub وأقل من 100 تفرّع`,
        ],
        note: 'candle-vllm هو أحد عدة مشاريع استدلال قائمة على Rust ومبنية فوق Candle؛ تأكد من أنك تنظر تحديدًا إلى github.com/EricLBuehler/candle-vllm، إذ يستضيف Candle نفسه عدة مشاريع أمثلة ومشتقات تقديم ضمن نظام Hugging Face الأوسع.',
      },
      whatItDoes: {
        id: 'what-it-does',
        title: 'ماذا يقدم candle-vllm فعليًا؟',
        content: '**يقوم candle-vllm بتحميل نموذج لغوي مفتوح وتقديمه عبر واجهة API متوافقة مع OpenAI عبر HTTP، مطبِّقًا تحسينات تقديم قريبة في جوهرها من مشروع vLLM بلغة Python — المعالجة الدُفعية المستمرة، الإدارة الفعّالة للذاكرة الخاصة بذاكرة الانتباه المؤقتة، ودعم الضغط الكمّي — منفَّذة أصليًا بلغة Rust.**',
        items: [
          'خادم API متوافق مع OpenAI: يستمع افتراضيًا على `http://localhost:2000`، لذا يمكن للعملاء المبنيين لصيغة واجهة OpenAI الاتصال غالبًا بتغيير عنوان URL الأساسي فقط',
          'واجهة ويب مدمجة اختيارية: أضف `--ui-server`، وتعمل على منفذ الواجهة البرمجية ناقص واحد (1999 حين تكون الواجهة على 2000)',
          'دعم واسع لعائلات النماذج وفقًا لملف README: Qwen وLlama وMistral وPhi3/Phi4 وDeepSeek (بما في ذلك V3/R1) وGLM وYi وStableLM وGemma وQwQ ونماذج الرؤية واللغة',
          'دعم صيغ النماذج وفقًا لوثائق المشروع: SafeTensors وGGUF وGPTQ وAWQ وMarlin وMXFP4 وNVFP4',
          'ميزات الأداء الموضحة في README: Flash Attention، خيار خلفية FlashInfer، CUDA Graphs، المعالجة الدُفعية المستمرة، والتخزين المؤقت للبادئة (prefix caching) لإعادة استخدام ذاكرة KV المؤقتة بين الطلبات',
          'ميزة كفاءة الذاكرة: ضغط ذاكرة KV المؤقتة المسمى "TurboQuant"، والذي يصفه README بأنه يحقق توسيعًا كبيرًا في طول السياق عبر إصدارات ضغط كمّي للذاكرة المؤقتة بين 2 و4 بت',
          'تعدد معالجات الرسوميات والعقد: استدلال متوازي للموترات (عدد المعالجات يجب أن يكون من قوى العدد 2 بحسب README) وتنسيق بين العقد عبر TCP دون MPI',
          'تكامل الأدوات: دعم موثَّق لبروتوكول سياق النموذج (MCP) واستدعاء الأدوات/الوظائف المتوافق مع OpenAI',
          'نقاط الوصول التي يسجلها الخادم: `/v1/chat/completions` و`/v1/models` و`/v1/embeddings`؛ ولا يظهر في شيفرة الخادم المسار القديم `/v1/completions`',
          'فك ترميز تخميني لنماذج Qwen3.5 و3.6 و3.8: ‏MTP وDFlash2. أضيف DFlash2 بعد الإصدار v0.9.1، لذا يتطلب البناء من المصدر',
        ],
        note: 'لا تعيد هذه المراجعة عرض أرقام الرموز في الثانية (tokens per second) التي يعلن عنها المشروع بنفسه كمقاييس أداء تم التحقق منها، إذ تعتمد هذه الأرقام بشكل كبير على حجم النموذج والضغط الكمّي والعتاد، ولم تُعد PromptQuorum إنتاجها بشكل مستقل. راجع مستودع GitHub الخاص بالمشروع للحصول على أرقام حديثة وخاصة بعتاد معين قبل الاعتماد على أي رقم.',
      },
      platformLicensing: {
        id: 'platform-and-licensing',
        itemHeadings: true,
        title: 'المنصة والتسعير والترخيص',
        columns: ['الجانب', 'ما يذكره candle-vllm'],
        rows: [
          {
            'الجانب': 'المنصة',
            'ما يذكره candle-vllm': 'عملية خادم أو مكتبة Rust. ‏CUDA 11/12/13 على Linux وMetal على Apple Silicon؛ الانتقال للمعالج المركزي موجود في الشيفرة دون حزمة خاصة به.',
          },
          {
            'الجانب': 'التكلفة',
            'ما يذكره candle-vllm': 'مجاني ومفتوح المصدر، بلا مستوى مدفوع. توفّر قدرة الحوسبة الخاصة بك وتنزّل أوزان النماذج المفتوحة بشكل منفصل (مثلاً من Hugging Face).',
          },
          { 'الجانب': 'الترخيص', 'ما يذكره candle-vllm': 'رخصة MIT.' },
          {
            'الجانب': 'طريقة التثبيت',
            'ما يذكره candle-vllm': 'سكربت shell من سطر واحد (DEB أو ملف ثنائي)، أو `cargo install` من المصدر مع CUDA أو Metal، أو بناء Docker.',
          },
          {
            'الجانب': 'Windows',
            'ما يذكره candle-vllm': 'لا توجد حزمة Windows ضمن الإصدارات، ولا يصف README طريقة إعداد على Windows.',
          },
          {
            'الجانب': 'حالة الإصدارات',
            'ما يذكره candle-vllm': `v0.9.1 ‏(${formatDisplayDate('2026-08-20', 'ar')})؛ آخر تحديث للشيفرة في ${formatDisplayDate('2026-10-18', 'ar')}.`,
          },
        ],
        note: 'تحقق من طريقة التثبيت الموصى بها حاليًا وتوافق CUDA/برامج التشغيل على [github.com/EricLBuehler/candle-vllm](https://github.com/EricLBuehler/candle-vllm) قبل تشغيل أي أمر، إذ قد تتغير تعليمات التثبيت وإصدارات CUDA المدعومة بين الإصدارات.',
      },
      downloadLinks: {
        id: 'download-links',
        title: 'تثبيت candle-vllm',
        content: '**يُثبَّت candle-vllm مجانًا عبر سكربت shell أو cargo (بناء من المصدر) أو Docker، وكوده المصدري متاح على GitHub.**',
        rows: [
          {
            'المصدر': 'مستودع GitHub (الكود المصدري، MIT)',
            Link: '[github.com/EricLBuehler/candle-vllm](https://github.com/EricLBuehler/candle-vllm)',
          },
          {
            'المصدر': 'حزم جاهزة (DEB وأرشيفات Linux، وأرشيف macOS)',
            Link: '[GitHub Releases](https://github.com/EricLBuehler/candle-vllm/releases)',
          },
          {
            'المصدر': 'إطار عمل Candle (إطار العمل الأساسي للتعلم الآلي)',
            Link: '[github.com/huggingface/candle](https://github.com/huggingface/candle)',
          },
          {
            'المصدر': 'إدراج في Local LLM Software Directory',
            Link: '[Local LLM Software Directory](/ar/directory)',
          },
        ],
        columns: ['المصدر', 'Link'],
        note: 'يختار سكربت التثبيت الحزمة حسب معالج الرسوميات. تتطلب نسخ CUDA 12.6 تعريف NVIDIA ‏525.60.13 أو أحدث، ونسخ CUDA 13.0 ‏(sm90 فما فوق) تعريف 580.65.06 أو أحدث. على Linux دون معالج NVIDIA يتوقف السكربت ما لم تحدد المنصة يدويًا. لا يوجد مثبّت رسومي.',
      },
      networkDefaults: {
        id: 'network-defaults',
        title: 'راجع إعدادات الشبكة الافتراضية أولًا',
        content: '**يستمع candle-vllm افتراضيًا على `0.0.0.0`، أي على جميع واجهات الشبكة في الجهاز لا على جهازك وحده.** النقاط التالية مستخلصة من قراءة شيفرة الخادم.',
        items: [
          'عنوان الاستماع الافتراضي `0.0.0.0` والمنفذ 2000',
          'لا تُظهر شيفرة الخادم أي تحقق من مفتاح API على نقاط الوصول',
          'تقبل قاعدة CORS الطلبات من أي مصدر ويب',
        ],
        note: 'للاستخدام على جهاز واحد شغّله بالخيار `--h 127.0.0.1`. وللوصول عبر الشبكة ضعه خلف جدار ناري أو وكيل عكسي يتحقق من الهوية. وتظل واجهة الويب الاختيارية (`--ui-server`) تستمع على `0.0.0.0`، فاحجب منفذها في الشبكات المشتركة.',
      },
      vsVllm: {
        id: 'vs-vllm',
        title: 'candle-vllm مقابل vLLM بلغة Python',
        content: '**candle-vllm ليس نسخة متفرعة أو منقولة من مشروع vLLM الأصلي بلغة Python — بل هو تنفيذ Rust مستقل ومبني من الصفر، يتبع تصميم تقديم مشابهًا (المعالجة الدُفعية المستمرة، الإدارة الفعّالة لذاكرة KV المؤقتة)، ويستشهد بورقة vLLM البحثية كنهج مرجعي.**',
        columns: ['العامل', 'candle-vllm', 'vLLM بلغة Python'],
        rows: [
          {
            'العامل': 'اللغة/بيئة التشغيل',
            'candle-vllm': 'Rust، لا حاجة إلى بيئة تشغيل Python لتشغيل الخادم',
            'vLLM بلغة Python': 'Python، يتطلب بيئة Python',
          },
          {
            'العامل': 'الإطار الأساسي',
            'candle-vllm': 'Hugging Face Candle (إطار تعلم آلي بلغة Rust)',
            'vLLM بلغة Python': 'PyTorch',
          },
          {
            'العامل': 'توافق واجهة API',
            'candle-vllm': 'واجهة API عبر HTTP متوافقة مع OpenAI',
            'vLLM بلغة Python': 'واجهة API عبر HTTP متوافقة مع OpenAI',
          },
          {
            'العامل': 'دعم المنصات',
            'candle-vllm': 'CUDA وApple Metal وCPU — نفس قاعدة الكود',
            'vLLM بلغة Python': 'CUDA وROCm وغيرها؛ وApple Silicon عبر إضافة vllm-metal التي يصونها المجتمع',
          },
          {
            'العامل': 'نضج النظام البيئي',
            'candle-vllm': `مجتمع أصغر (${st.ar('candle-vllm')} نجمة)`,
            'vLLM بلغة Python': 'كبير، ومنشور على نطاق واسع في بيئات إنتاج لتقديم النماذج اللغوية',
          },
        ],
        itemHeadings: true,
        note: 'تعكس هذه المقارنة وثائق كل مشروع الخاصة به، وليست اختبار قياس أداء مستقل من PromptQuorum. تحقق من تكافؤ الميزات والأداء الحاليين مباشرة من كل مشروع قبل الاختيار.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'من يجب أن يستخدم candle-vllm؟',
        content: 'candle-vllm مناسب للمطورين الذين يريدون محرك تقديم محلي متوافق مع OpenAI دون الاعتماد على Python، ويقدّرون تشغيل نفس قاعدة الكود على CUDA وApple Metal.',
        subsections: [
          {
            title: 'استخدم candle-vllm إذا كنت',
            list: [
              'تريد تجنّب الاعتماد على بيئة تشغيل Python في طبقة تقديم الاستدلال لديك، لأسباب تتعلق ببساطة النشر أو الترجمة الأصلية للكود',
              'تحتاج إلى تشغيل نفس قاعدة كود التقديم على خادم NVIDIA CUDA وجهاز Mac بمعالج Apple Silicon في آن واحد',
              'مرتاح للعمل مع أدوات Rust (cargo) أو ملفات ثنائية/صور Docker جاهزة بدلاً من حزمة Python مثبَّتة عبر pip',
              'تريد سلوك تقديم شبيه بـ vLLM (المعالجة الدُفعية المستمرة، إعادة استخدام ذاكرة KV المؤقتة) دون تبنّي حزمة vLLM الكاملة بلغة Python',
              'تحتاج إلى دعم واسع لصيغ الضغط الكمّي (GGUF وGPTQ وAWQ وMarlin وMXFP4 وNVFP4) في محرك تقديم واحد',
            ],
          },
          {
            title: 'ابحث في مكان آخر إذا كنت',
            list: [
              'تحتاج إلى أكبر نظام بيئي وأكثره نضجًا وأوسع دعم من المجتمع — يمتلك vLLM بلغة Python نشرات إنتاجية وتكاملات خارجية أكثر بكثير',
              'تريد مثبِّتًا برسوميًا دون طرفية — candle-vllm مكوّن خادم/API يُهيَّأ من سطر الأوامر أو Docker',
              'تعتمد على تكامل أو إضافة معيّنة خاصة بـ vLLM بلغة Python فقط، دون مكافئ لها في Rust/candle-vllm',
              'تحتاج إلى أرقام إنتاجية تم التحقق منها بشكل مستقل وخاصة بعتاد معين قبل الالتزام — لا تعرض هذه المراجعة مقاييس المشروع المعلَنة ذاتيًا كأرقام مؤكدة',
            ],
          },
        ],
      },
      notGoodFor: {
        id: 'not-good-for',
        title: 'ما لا يصلح له candle-vllm',
        content: '**candle-vllm ليس خيارًا جيدًا إذا كنت بحاجة إلى أكبر نظام بيئي موجود من التكاملات، أو مثبِّت رسومي دون طرفية، أو أرقام أداء تم التحقق منها بشكل مستقل قبل الالتزام.**',
        items: [
          'ليس النظام البيئي الأكثر نضجًا — يمتلك vLLM بلغة Python مجتمعًا أكبر بكثير، وتكاملات خارجية أكثر، وسجل إنتاجي أوسع وقت إعداد هذه المراجعة',
          'ليس تثبيتًا رسوميًا أو بنقرة واحدة لسطح المكتب — إنه مكوّن خادم/API يُعَدّ عبر سكربت shell أو بناء cargo أو Docker',
          'ليس بديلاً مباشرًا لكل إضافة أو سير عمل خاص بـ vLLM بلغة Python — بعض الأدوات المبنية خصيصًا حول آليات vLLM الداخلية بلغة Python ليس لها مكافئ مباشر في Rust هنا',
          'لم تُقيَّم أداؤه بشكل مستقل من PromptQuorum — لا تؤكد هذه المراجعة أرقام سرعة فك التشفير المعلَنة ذاتيًا من المشروع من خلال اختباراتها العملية الخاصة',
          'لا توجد جولة تمويل أو شركة يمكن لهذه المراجعة التحقق منها — يُعامَل كمشروع يُصان بشكل مستقل وبدعم من المجتمع',
          'لا توجد حزمة جاهزة لنظام Windows، لذا ينبغي لمستخدميه النظر في خادم آخر',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'أخطاء شائعة عند تقييم candle-vllm',
        content: 'ينشأ معظم اللبس حول candle-vllm من افتراض أنه نسخة منقولة من Python إلى Rust لمشروع vLLM، أو افتراض أنه مكتوب بلغة Python بسبب كلمة "vllm" في اسمه.',
        subsections: [
          {
            title: 'الخطأ 1: افتراض أن candle-vllm نسخة منقولة بلغة Rust من vLLM بلغة Python',
            content: 'إنه تنفيذ Rust مستقل ومبني من الصفر على إطار عمل Candle، يتبع تصميم تقديم مشابهًا ويستشهد بورقة vLLM البحثية كمرجع — ولا يعيد استخدام كود vLLM بلغة Python أو يغلّفه.',
          },
          {
            title: 'الخطأ 2: افتراض أنه مكتوب بلغة Python',
            content: 'يحتوي الاسم على كلمة "vllm"، لكن الخادم بالكامل مكتوب بلغة Rust فوق إطار عمل Candle من Hugging Face. لا حاجة إلى أي بيئة تشغيل Python لتشغيله.',
          },
          {
            title: 'الخطأ 3: التعامل مع أرقام الإنتاجية المعلَنة ذاتيًا كأنها تم التحقق منها بشكل مستقل',
            content: 'يذكر ملف README الخاص بالمشروع أرقام سرعة فك التشفير لنماذج وعتاد محددين. لا تعرض هذه المراجعة هذه الأرقام كمقاييس أكدتها PromptQuorum — تحقق من الأرقام الحالية على عتاد مشابه لإعدادك الخاص.',
          },
          {
            title: 'الخطأ 4: الخلط بين candle-vllm وإطار عمل Candle نفسه',
            content: 'Candle إطار تعلم آلي عام بلغة Rust من Hugging Face ولا يقدم خادم واجهة برمجية كهذا المشروع؛ أما candle-vllm فمحرك خدمة منفصل مبني عليه (ويُبنى حاليًا على تفرّع من Candle تحت حساب guoqingbao).',
          },
        ],
      },
      competitors: {
        id: 'competitors',
        title: 'المنافسون والبدائل',
        content: '**ضمن محركات استدلال وتقديم النماذج اللغوية المحلية، يُقارَن candle-vllm غالبًا بمنصات تقديم أخرى مستضافة ذاتيًا ومتوافقة مع OpenAI — أبرز ما يميّزه هو كونه أصليًا بلغة Rust بدلاً من كونه قائمًا على Python، مع دعم أصلي لـ Apple Metal إلى جانب CUDA.**',
        rows: [
          {
            Tool: 'vLLM',
            'أشهر ما يُعرف به': 'محرك الخدمة بلغة Python الذي يتبع candle-vllm تصميمه',
            Link: '[شرح vLLM](/ar/power-local-llm/vllm-explained)',
          },
          {
            Tool: 'mistral.rs',
            'أشهر ما يُعرف به': 'محرك استدلال بلغة Rust بخادم متوافق مع OpenAI لأنظمة macOS وLinux وWindows',
            Link: '[github.com/EricLBuehler/mistral.rs](https://github.com/EricLBuehler/mistral.rs)',
          },
          {
            Tool: 'LMDeploy',
            'أشهر ما يُعرف به': 'أداة تقديم نماذج لغوية بلغة Python من فريق InternLM، مع الضغط الكمّي والاستدلال عالي الإنتاجية',
            Link: '[مراجعة LMDeploy](/ar/power-local-llm/lmdeploy-review)',
          },
          {
            Tool: 'NVIDIA Dynamo',
            'أشهر ما يُعرف به': 'إطار عمل تقديم استدلال موزَّع لعمليات نشر النماذج اللغوية الكبيرة متعددة العقد وواسعة النطاق',
            Link: '[مراجعة Dynamo](/ar/power-local-llm/dynamo-review)',
          },
          {
            Tool: 'LoRAX',
            'أشهر ما يُعرف به': 'إطار عمل تقديم متعدد محولات LoRA لتشغيل العديد من النسخ المضبوطة بدقة من نموذج أساسي واحد',
            Link: '[مراجعة LoRAX](/ar/power-local-llm/lorax-review)',
          },
        ],
        columns: ['Tool', 'أشهر ما يُعرف به', 'Link'],
        note: 'تعكس هذه القائمة أدوات تُقارَن بشكل شائع بـ candle-vllm ضمن قطاع محركات الاستدلال/التقديم، وليست ترتيبًا مستقلاً من PromptQuorum — تحقق من مجموعة الميزات الحالية لكل أداة قبل الاختيار.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يوجد vLLM مكتوب بلغة Rust؟',
            a: 'مشروع vLLM نفسه مكتوب بلغة Python. أما candle-vllm فخادم Rust مستقل يتبع تصميمه بالتجميع المستمر وPagedAttention ويستشهد بورقة vLLM البحثية.',
          },
          {
            q: 'هل candle-vllm هو نفسه Candle؟',
            a: 'لا. Candle إطار التعلم الآلي بلغة Rust من Hugging Face، وcandle-vllm خادم LLM مبني فوقه، ويذكره README الخاص بـ Candle كمشروع خارجي.',
          },
          {
            q: 'هل يعمل candle-vllm دون معالج رسوميات؟',
            a: 'تنتقل الشيفرة إلى المعالج المركزي مع تحذير عند غياب CUDA وMetal. لكن التوثيق والحزم تخص معالجات الرسوميات فقط، فتوقع البناء من المصدر واختبر السرعة بنفسك.',
          },
          {
            q: 'كيف أثبّت candle-vllm؟',
            a: 'نفّذ `curl -sSL https://ericlbuehler.github.io/candle-vllm/install.sh | bash` ثم شغّله بالأمر `candle-vllm --m <model-id>`. اقرأ السكربت قبل تنفيذه؛ والبديلان هما البناء من المصدر أو Docker.',
          },
          {
            q: 'من يطوّر candle-vllm؟',
            a: 'المشروع في حساب Eric Buehler على GitHub، وصاحب أكبر عدد من التعديلات والمذكور بصفته مشرف الحزمة هو Guoqing Bao.',
          },
          {
            q: 'هل يعمل candle-vllm على Windows؟',
            a: 'لا تتضمن الإصدارات حزمة Windows، ولا يوثّق README سوى Linux مع CUDA وmacOS مع Metal. وكان سؤال أحد المستخدمين عن Windows 11 على GitHub بلا رد عند آخر تحديث لهذه الصفحة.',
          },
          {
            q: 'هل تحقّقت PromptQuorum بشكل مستقل من ادعاءات أداء candle-vllm؟',
            a: 'لا. تستند هذه المراجعة إلى مستودع GitHub وملف README الخاص بالمشروع نفسه، وليس إلى اختبارات أداء عملية أجرتها PromptQuorum.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        links: [
          {
            url: 'https://github.com/EricLBuehler/candle-vllm',
            title: 'EricLBuehler/candle-vllm على GitHub',
            description: 'مستودع الكود المصدري الرسمي المرخّص بموجب MIT، بما في ذلك ملف README وقائمة النماذج المدعومة وتعليمات التثبيت.',
          },
          {
            url: 'https://github.com/huggingface/candle',
            title: 'huggingface/candle على GitHub',
            description: 'إطار عمل التعلم الآلي الأساسي بلغة Rust الذي يُبنى عليه candle-vllm.',
          },
          {
            url: 'https://github.com/EricLBuehler/candle-vllm/releases',
            title: 'candle-vllm Releases',
            description: 'تواريخ الإصدارات وقائمة الحزم الجاهزة.',
          },
          {
            url: 'https://github.com/EricLBuehler/candle-vllm/blob/master/src/main.rs',
            title: 'candle-vllm src/main.rs',
            description: 'شيفرة الخادم: عنوان الاستماع وقاعدة CORS والمسارات وخيارات التشغيل.',
          },
          {
            url: 'https://github.com/EricLBuehler/mistral.rs',
            title: 'EricLBuehler/mistral.rs',
            description: 'ملف README لمحرك الاستدلال بلغة Rust المذكور كبديل.',
          },
          {
            url: 'https://github.com/vllm-project/vllm-metal',
            title: 'vllm-project/vllm-metal',
            description: 'إضافة vLLM لأجهزة Apple Silicon يصونها المجتمع.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مقارنة أدوات تشغيل وخدمة النماذج اللغوية محليًا](/ar/power-local-llm/local-llm-run-serve-compared): محركات الاستدلال وبيئات التشغيل والبوابات.',
          '[مراجعة LMDeploy](/ar/power-local-llm/lmdeploy-review) — مجموعة أدوات تقديم نماذج لغوية قائمة على Python مع دعم الضغط الكمّي والاستدلال عالي الإنتاجية، للمقارنة مع candle-vllm الأصلي بلغة Rust.',
          '[مراجعة Dynamo](/ar/power-local-llm/dynamo-review) — إطار عمل تقديم استدلال موزَّع لعمليات نشر النماذج اللغوية الكبيرة متعددة العقد وواسعة النطاق.',
          '[مراجعة LoRAX](/ar/power-local-llm/lorax-review) — إطار عمل تقديم متعدد محولات LoRA لتشغيل العديد من النسخ المضبوطة بدقة من نموذج أساسي واحد.',
          '[Local LLM Software Directory 2026](/ar/directory) — الدليل الكامل لأدوات الذكاء الاصطناعي المحلي الذي ينتمي إليه هذا المقال.',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    theme: 'Overview & Reference',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-03-19',
    publishDate: '2026-09-19',
    dateModified: '2026-12-14',
    educationalLevel: 'Advanced',
    audience: 'Python 런타임에 의존하지 않고 CUDA 또는 Apple Metal에서 동작하는 Rust 네이티브, OpenAI 호환 로컬 LLM 서빙 엔진을 원하는 개발자',
    primaryTerm: 'candle-vllm',
    title: 'candle-vllm 리뷰: Candle 기반 Rust vLLM 방식 LLM 서버',
    seoTitle: 'candle-vllm: Candle 기반 Rust vLLM 서버',
    intro: 'candle-vllm([github.com/EricLBuehler/candle-vllm](https://github.com/EricLBuehler/candle-vllm))은 Hugging Face의 Candle 머신러닝 프레임워크 위에 구축된, 무료이며 오픈소스인 Rust 네이티브 LLM 추론 및 서빙 엔진입니다. OpenAI 호환 API 서버를 제공하며, Python 런타임 없이 vLLM 스타일의 서빙 동작을 목표로 합니다. 동일한 코드베이스로 NVIDIA CUDA와 Apple Metal 모두에서 실행됩니다. 이 리뷰에서는 candle-vllm이 무엇을 하는지, 서빙 모델의 기반이 된 Python 기반 vLLM 프로젝트와 어떻게 비교되는지, 그리고 어떤 사용자에게 적합한지를 다룹니다.',
    metaDescription: 'candle-vllm은 Rust의 Candle 위에 만든 무료 LLM 서버로, Linux의 CUDA와 macOS의 Metal에서 OpenAI 호환 API를 제공합니다. 설치와 한계를 정리했습니다.',
    readTime: '10분 읽기',
    targetKeywords: ['candle-vllm', 'vllm rust', 'rust vllm', 'candle rust', 'rust llm engine'],
    leadAnswerBlock: '**candle-vllm은 Hugging Face의 Candle 머신러닝 프레임워크 위에 구축된, 무료이며 오픈소스인 Rust 네이티브 LLM 추론 및 서빙 엔진으로, Python 포팅이 아니라 Rust로 네이티브 구현된 vLLM 스타일의 서빙 기능(연속 배칭, PagedAttention과 유사한 메모리 관리, 양자화 지원)을 갖춘 OpenAI 호환 API 서버를 제공합니다.** NVIDIA CUDA(Linux)와 Apple Metal(macOS/Apple Silicon)에서 동일한 코드베이스를 실행하며 CPU 폴백도 지원하고, SafeTensors, GGUF, GPTQ, AWQ 등 다양한 형식의 오픈 모델 패밀리를 지원합니다.',
    quickAnswerTop: {
      ko: {
        question: 'candle-vllm이란 무엇이며, 비용은 얼마입니까?',
        answer: 'candle-vllm은 Hugging Face의 Candle ML 프레임워크 위에 구축된, 전적으로 Rust로 작성된 무료 오픈소스(MIT) LLM 서빙 엔진으로, 로컬 또는 자체 호스팅 추론을 위한 OpenAI 호환 API 서버를 제공합니다. 서빙 설계(연속 배칭, 효율적인 KV 캐시 처리)는 Python 기반 vLLM 프로젝트의 접근 방식을 따르지만, Python에서 Rust로의 포팅이나 래퍼가 아니라 처음부터 새로 구축된 Rust 재구현체입니다.',
        bullets: [
          'MIT 라이선스의 무료 오픈소스',
          'Hugging Face Candle 프레임워크 위에 Rust로 작성한 서버',
          'Linux CUDA와 Apple Silicon Metal용 사전 빌드 패키지 제공, Windows 패키지는 없음',
          'OpenAI 호환 채팅 및 임베딩 엔드포인트, 선택형 웹 UI',
          '기본적으로 모든 네트워크 인터페이스에서 대기하므로 공유망에서는 먼저 제한 필요',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '핵심 내용', anchor: 'tldr' },
      { label: 'candle-vllm이란 무엇입니까?', anchor: 'what-is-candle-vllm' },
      { label: 'candle-vllm은 실제로 무엇을 합니까?', anchor: 'what-it-does' },
      { label: '플랫폼, 가격, 라이선스', anchor: 'platform-and-licensing' },
      { label: 'candle-vllm 설치하기', anchor: 'download-links' },
      { label: '네트워크 기본 설정부터 확인', anchor: 'network-defaults' },
      { label: 'candle-vllm과 Python판 vLLM 비교', anchor: 'vs-vllm' },
      { label: '누구에게 candle-vllm이 적합합니까?', anchor: 'who-should-use' },
      { label: 'candle-vllm이 적합하지 않은 경우', anchor: 'not-good-for' },
      { label: 'candle-vllm 평가 시 흔한 오해', anchor: 'common-mistakes' },
      { label: '경쟁 제품 및 대안', anchor: 'competitors' },
      { label: '자주 묻는 질문', anchor: 'faq' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '핵심 내용: candle-vllm',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'candle-vllm은 Hugging Face의 Candle 프레임워크 위에서 Rust로 네이티브 작성된 무료 오픈소스(MIT) LLM 서빙 엔진으로, NVIDIA CUDA와 Apple Metal 모두에서 vLLM 스타일의 서빙 동작을 갖춘 OpenAI 호환 API 서버를 제공합니다.',
          },
          {
            type: 'plain-terms',
            text: 'candle-vllm은 AI 언어 모델을 내 컴퓨터나 서버에서 실행하고 OpenAI API와 같은 요청 형식으로 다른 앱에서 쓸 수 있게 해 주는 프로그램입니다. 해당 API용 도구 상당수는 기본 URL만 바꾸면 사용할 수 있습니다. Rust로 작성되었고 Python 프로젝트 vLLM의 서빙 설계를 따르지만 Python 코드는 쓰지 않습니다.',
          },
        ],
        items: [
          'candle-vllm([github.com/EricLBuehler/candle-vllm](https://github.com/EricLBuehler/candle-vllm))은 무료 오픈소스 Rust 네이티브 추론·서빙 엔진임',
          'Hugging Face Candle 위에 구축. 저장소는 EricLBuehler 소유이며 커밋이 가장 많은 사람은 Guoqing Bao(guoqingbao)',
          '저장소 라이선스를 통해 확인된 MIT 라이선스',
          '서빙 방식(연속 배칭, 효율적인 KV 캐시 처리)은 vLLM 논문(arxiv.org/abs/2309.06180)을 인용하며 Python판 vLLM 프로젝트를 따르지만, vLLM의 Python 코드를 이식한 것이 아니라 처음부터 새로 구축된 Rust 재구현체임',
          '기본적으로 `http://localhost:2000`에서 OpenAI 호환 API 서버를 실행하며, 내장 웹 UI를 선택적으로 제공함',
          'NVIDIA CUDA(Linux)와 Apple Metal(macOS)에서 동작. GPU를 찾지 못하면 코드가 CPU로 전환',
          `GitHub 스타 ${st.ko('candle-vllm')}`,
          `최신 릴리스 v0.9.1(${formatDisplayDate('2026-08-20', 'ko')}), 코드 최종 업데이트 ${formatDisplayDate('2026-10-18', 'ko')}`,
        ],
        callouts: [
          {
            type: 'note',
            text: '이 리뷰는 프로젝트 자체의 GitHub 저장소와 README를 바탕으로 작성되었습니다. PromptQuorum이 candle-vllm에 대해 자체적인 실제 성능 테스트를 수행하지 않았으므로, 프로젝트가 자체적으로 발표한 디코딩 속도 벤치마크를 독립적으로 검증된 수치로 제시하지 않습니다.',
          },
        ],
      },
      overview: {
        id: 'what-is-candle-vllm',
        title: 'candle-vllm이란 무엇입니까?',
        content: '**candle-vllm은 Python이 아니라 전적으로 Rust로 작성되고, Hugging Face의 Candle 머신러닝 프레임워크 위에 구축된 무료 오픈소스 LLM 추론·서빙 엔진입니다.** 소스 코드는 GitHub의 EricLBuehler 계정에 있습니다.',
        items: [
          '제품 유형: 직접 실행하는 서빙 엔진/API 서버이며, 호스팅 서비스나 데스크톱 채팅 앱이 아님',
          '개발자: Eric Buehler(저장소 소유자이자 라이선스 저작권자)와 Guoqing Bao(커밋 최다, 패키지 관리자로 표기)',
          '기반 프레임워크: Hugging Face의 Rust 네이티브 머신러닝 프레임워크인 Candle — candle-vllm은 이 위에 구축되었으며, Candle 자체를 포크하거나 이름만 바꾼 것이 아님',
          '라이선스: MIT',
          '자금 지원: 본 리뷰에서는 이 프로젝트에 대한 투자 라운드, 투자자, 상업적 후원을 확인하지 못했습니다 — 독립적으로 유지 관리되는 커뮤니티 오픈소스 프로젝트로 간주해야 함',
          `규모: GitHub 스타 ${st.ko('candle-vllm')}, 포크 100개 미만`,
        ],
        note: 'candle-vllm은 Candle 위에 구축된 여러 Rust 기반 추론 프로젝트 중 하나입니다. Candle 자체가 더 넓은 Hugging Face 생태계 내에서 여러 예제 및 파생 서빙 프로젝트를 호스팅하므로, github.com/EricLBuehler/candle-vllm을 정확히 보고 있는지 확인하시기 바랍니다.',
      },
      whatItDoes: {
        id: 'what-it-does',
        title: 'candle-vllm은 실제로 무엇을 합니까?',
        content: '**candle-vllm은 오픈 LLM을 로드하고 OpenAI 호환 HTTP API를 통해 서빙하며, Python판 vLLM 프로젝트와 정신적으로 유사한 서빙 최적화 — 연속 배칭, 어텐션 캐시에 대한 효율적인 메모리 관리, 양자화 지원 — 를 Rust로 네이티브 구현했습니다.**',
        items: [
          'OpenAI 호환 API 서버: 기본적으로 `http://localhost:2000`에서 대기하므로, OpenAI API 형식에 맞춰 구축된 클라이언트가 기본 URL만 변경해 연결할 수 있는 경우가 많음',
          '선택형 내장 웹 UI: `--ui-server`를 추가하면 API 포트에서 1을 뺀 포트에서 대기(API가 2000이면 1999)',
          'README 기준 폭넓은 모델 패밀리 지원: Qwen, Llama, Mistral, Phi3/Phi4, DeepSeek(V3/R1 포함), GLM, Yi, StableLM, Gemma, QwQ, 비전-언어 모델',
          '프로젝트 문서 기준 지원 모델 형식: SafeTensors, GGUF, GPTQ, AWQ, Marlin, MXFP4, NVFP4',
          'README에 설명된 성능 관련 기능: Flash Attention, FlashInfer 백엔드 옵션, CUDA Graphs, 연속 배칭, 프리픽스 캐싱(요청 간 KV 캐시 재사용)',
          '메모리 효율화 기능: "TurboQuant" KV 캐시 압축 — README에 따르면 2~4비트 캐시 양자화 변형을 통해 컨텍스트 길이를 크게 확장할 수 있다고 설명함',
          '멀티 GPU와 멀티 노드: 텐서 병렬 추론(README에 따르면 GPU 수는 2의 거듭제곱)과 MPI 없는 TCP 기반 노드 간 연동',
          '도구 통합: Model Context Protocol(MCP) 지원과 OpenAI 호환 도구/함수 호출이 문서화되어 있음',
          '서버가 등록하는 엔드포인트는 `/v1/chat/completions`, `/v1/models`, `/v1/embeddings`이며, 서버 코드에는 구형 `/v1/completions` 경로가 없습니다',
          'Qwen3.5, 3.6, 3.8 계열 모델용 추측 디코딩: MTP와 DFlash2. DFlash2는 v0.9.1 이후 추가되어 소스 빌드가 필요',
        ],
        note: '이 수치들은 모델 크기, 양자화, 하드웨어에 크게 좌우되며 PromptQuorum이 독립적으로 재현하지 않았으므로, 이 리뷰는 candle-vllm이 자체적으로 발표한 초당 토큰 수 수치를 검증된 벤치마크로 제시하지 않습니다. 특정 수치에 의존하기 전에 프로젝트의 GitHub 저장소에서 최신의 하드웨어별 수치를 확인하시기 바랍니다.',
      },
      platformLicensing: {
        id: 'platform-and-licensing',
        itemHeadings: true,
        title: '플랫폼, 가격, 라이선스',
        columns: ['항목', 'candle-vllm의 명시 내용'],
        rows: [
          {
            '항목': '플랫폼',
            'candle-vllm의 명시 내용': '서버 프로세스 또는 Rust 라이브러리. Linux는 CUDA 11/12/13, Apple Silicon은 Metal. CPU 전환은 코드에만 있고 CPU 전용 패키지는 없습니다.',
          },
          {
            '항목': '비용',
            'candle-vllm의 명시 내용': '무료·오픈소스이며 유료 등급이 없음. 컴퓨팅 자원은 직접 준비해야 하며, 오픈 모델 가중치는 별도로 다운로드해야 함(예: Hugging Face에서).',
          },
          { '항목': '라이선스', 'candle-vllm의 명시 내용': 'MIT 라이선스.' },
          {
            '항목': '설치 방법',
            'candle-vllm의 명시 내용': '한 줄 셸 스크립트(DEB 또는 바이너리), CUDA나 Metal 기능을 지정한 `cargo install` 소스 빌드, 또는 Docker 빌드.',
          },
          { '항목': 'Windows', 'candle-vllm의 명시 내용': '릴리스에 Windows 패키지가 없고 README에도 Windows 설치 안내가 없습니다.' },
          {
            '항목': '릴리스 현황',
            'candle-vllm의 명시 내용': `v0.9.1(${formatDisplayDate('2026-08-20', 'ko')}), 코드 최종 업데이트 ${formatDisplayDate('2026-10-18', 'ko')}.`,
          },
        ],
        note: '명령을 실행하기 전에 [github.com/EricLBuehler/candle-vllm](https://github.com/EricLBuehler/candle-vllm)에서 현재 권장되는 설치 방법과 CUDA/드라이버 호환성을 확인하시기 바랍니다. 설치 지침과 지원되는 CUDA 버전은 릴리스마다 바뀔 수 있습니다.',
      },
      downloadLinks: {
        id: 'download-links',
        title: 'candle-vllm 설치하기',
        content: '**candle-vllm은 셸 스크립트, cargo(소스 빌드), Docker를 통해 무료로 설치할 수 있으며, 소스 코드는 GitHub에 있습니다.**',
        rows: [
          {
            '출처': 'GitHub 저장소(소스 코드, MIT)',
            Link: '[github.com/EricLBuehler/candle-vllm](https://github.com/EricLBuehler/candle-vllm)',
          },
          {
            '출처': '사전 빌드 패키지(Linux DEB 및 압축 파일, macOS 압축 파일)',
            Link: '[GitHub Releases](https://github.com/EricLBuehler/candle-vllm/releases)',
          },
          {
            '출처': 'Candle 프레임워크(기반 ML 프레임워크)',
            Link: '[github.com/huggingface/candle](https://github.com/huggingface/candle)',
          },
          {
            '출처': 'Local LLM Software Directory 등재 항목',
            Link: '[Local LLM Software Directory](/ko/directory)',
          },
        ],
        columns: ['출처', 'Link'],
        note: '설치 스크립트가 GPU에 맞는 패키지를 고릅니다. CUDA 12.6 빌드는 NVIDIA 드라이버 525.60.13 이상, CUDA 13.0 빌드(sm90 이상)는 580.65.06 이상이 필요합니다. NVIDIA GPU가 없는 Linux에서는 플랫폼을 직접 지정하지 않으면 스크립트가 중단됩니다. 그래픽 설치 프로그램은 없습니다.',
      },
      networkDefaults: {
        id: 'network-defaults',
        title: '네트워크 기본 설정부터 확인',
        content: '**candle-vllm은 기본적으로 `0.0.0.0`, 즉 내 컴퓨터뿐 아니라 기기의 모든 네트워크 인터페이스에서 대기합니다.** 아래 내용은 서버 소스 코드를 읽고 확인한 것입니다.',
        items: ['기본 바인드 주소는 `0.0.0.0`, 포트는 2000', '서버 코드에는 엔드포인트의 API 키 확인 절차가 없습니다', 'CORS 규칙은 모든 웹 출처의 요청을 허용합니다'],
        note: '한 대에서만 쓴다면 `--h 127.0.0.1`로 실행하십시오. 네트워크로 접근하려면 방화벽이나 인증 기능이 있는 리버스 프록시 뒤에 두십시오. 선택형 웹 UI(`--ui-server`)는 이 경우에도 `0.0.0.0`에서 대기하므로 공유망에서는 해당 포트를 차단하십시오.',
      },
      vsVllm: {
        id: 'vs-vllm',
        title: 'candle-vllm과 Python판 vLLM 비교',
        content: '**candle-vllm은 원본 Python판 vLLM 프로젝트의 포크나 포팅이 아니라, 유사한 서빙 설계(연속 배칭, 효율적인 KV 캐시 관리)를 따르고 vLLM 논문을 참조 접근 방식으로 인용하는, 처음부터 새로 구축된 별개의 Rust 구현체입니다.**',
        columns: ['요소', 'candle-vllm', 'Python판 vLLM'],
        rows: [
          {
            '요소': '언어/런타임',
            'candle-vllm': 'Rust, 서버 실행에 Python 런타임 불필요',
            'Python판 vLLM': 'Python, Python 환경 필요',
          },
          { '요소': '기반 프레임워크', 'candle-vllm': 'Hugging Face Candle(Rust ML 프레임워크)', 'Python판 vLLM': 'PyTorch' },
          { '요소': 'API 호환성', 'candle-vllm': 'OpenAI 호환 HTTP API', 'Python판 vLLM': 'OpenAI 호환 HTTP API' },
          {
            '요소': '플랫폼 지원',
            'candle-vllm': 'CUDA, Apple Metal, CPU — 동일한 코드베이스',
            'Python판 vLLM': 'CUDA, ROCm 등. Apple Silicon은 커뮤니티가 관리하는 vllm-metal 플러그인으로 지원',
          },
          {
            '요소': '생태계 성숙도',
            'candle-vllm': `작은 커뮤니티(스타 ${st.ko('candle-vllm')})`,
            'Python판 vLLM': '규모가 크며 프로덕션 LLM 서빙 스택에 광범위하게 배포됨',
          },
        ],
        itemHeadings: true,
        note: '이 비교는 각 프로젝트 자체 문서를 반영한 것이며, PromptQuorum의 독립적인 벤치마크가 아닙니다. 선택하기 전에 각 프로젝트에서 직접 최신 기능 동등성과 성능을 확인하시기 바랍니다.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '누구에게 candle-vllm이 적합합니까?',
        content: 'candle-vllm은 Python 의존성 없는 OpenAI 호환 로컬 서빙 엔진을 원하고, CUDA와 Apple Metal에서 동일한 코드베이스를 실행할 수 있다는 점을 중요하게 여기는 개발자에게 적합합니다.',
        subsections: [
          {
            title: '다음에 해당하면 candle-vllm을 사용하십시오',
            list: [
              '배포의 단순함이나 네이티브 컴파일을 이유로, 추론 서빙 계층에서 Python 런타임 의존성을 피하고 싶은 경우',
              'NVIDIA CUDA 서버와 Apple Silicon Mac 양쪽에서 동일한 서빙 코드베이스를 실행해야 하는 경우',
              'pip로 설치하는 Python 패키지 대신 Rust 도구(cargo)나 미리 빌드된 바이너리/Docker 이미지를 다루는 데 익숙한 경우',
              'Python판 vLLM 스택 전체를 도입하지 않으면서 vLLM 스타일의 서빙 동작(연속 배칭, KV 캐시 재사용)을 원하는 경우',
              '하나의 서빙 엔진에서 폭넓은 양자화 형식(GGUF, GPTQ, AWQ, Marlin, MXFP4, NVFP4) 지원이 필요한 경우',
            ],
          },
          {
            title: '다음에 해당하면 다른 대안을 찾아보십시오',
            list: [
              '가장 크고 성숙한 생태계와 가장 폭넓은 커뮤니티 지원이 필요한 경우 — Python판 vLLM은 프로덕션 배포와 서드파티 연동이 훨씬 더 많음',
              '터미널이 필요 없는 그래픽 설치 프로그램을 원하는 경우 — candle-vllm은 명령줄이나 Docker로 설정하는 서버/API 구성 요소임',
              'Rust/candle-vllm에 상응하는 기능이 없는, Python판 vLLM 전용 특정 통합이나 플러그인에 의존하는 경우',
              '도입을 결정하기 전에 독립적으로 검증된, 하드웨어별 처리량 수치가 필요한 경우 — 이 리뷰는 프로젝트가 자체적으로 발표한 벤치마크를 확정된 수치로 제시하지 않음',
            ],
          },
        ],
      },
      notGoodFor: {
        id: 'not-good-for',
        title: 'candle-vllm이 적합하지 않은 경우',
        content: '**도입을 결정하기 전에 가장 큰 기존 통합 생태계, 터미널이 필요 없는 GUI 설치 프로그램, 또는 독립적으로 검증된 성능 수치가 필요하다면 candle-vllm은 좋은 선택이 아닙니다.**',
        items: [
          '가장 성숙한 생태계는 아님 — 본 리뷰 작성 시점 기준 Python판 vLLM이 훨씬 더 큰 커뮤니티, 더 많은 서드파티 연동, 더 많은 프로덕션 실적을 보유함',
          'GUI나 원클릭 데스크톱 설치가 아님 — 셸 스크립트, cargo 빌드, 또는 Docker로 설정하는 서버/API 구성 요소임',
          'Python판 vLLM 전용 플러그인이나 워크플로 전체를 대체하지는 못함 — Python판 vLLM 내부 메커니즘을 중심으로 특별히 만들어진 일부 도구는 여기서 직접적인 Rust 대응물이 없음',
          'PromptQuorum에서 독립적으로 벤치마크하지 않음 — 이 리뷰는 자체적인 실제 테스트로 프로젝트가 자체 발표한 디코딩 속도 수치를 확인하지 않음',
          '본 리뷰에서 확인할 수 있는 투자 라운드나 배후 기업이 없음 — 독립적으로 유지 관리되며 커뮤니티가 지원하는 프로젝트로 간주해야 함',
          '바로 쓸 수 있는 Windows 패키지가 없으므로 Windows 사용자는 다른 서버를 검토',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'candle-vllm 평가 시 흔한 오해',
        content: 'candle-vllm에 대한 혼란 대부분은, 이를 vLLM의 Python-to-Rust 포팅 버전으로 여기거나 이름에 "vllm"이 들어 있다는 이유로 Python으로 작성되었다고 가정하는 데서 비롯됩니다.',
        subsections: [
          {
            title: '오해 1: candle-vllm이 Python판 vLLM의 Rust 포팅 버전이라는 가정',
            content: '실제로는 Candle 프레임워크 위에서 처음부터 새로 구축된 별개의 Rust 구현체로, 유사한 서빙 설계를 따르고 vLLM 논문을 참조로 인용하지만 vLLM의 Python 코드를 재사용하거나 감싸지 않습니다.',
          },
          {
            title: '오해 2: Python으로 작성되었다는 가정',
            content: '이름에 "vllm"이 포함되어 있지만, 서버 전체는 Hugging Face의 Candle 프레임워크 위에서 Rust로 작성되었습니다. 실행에는 Python 런타임이 전혀 필요하지 않습니다.',
          },
          {
            title: '오해 3: 자체 발표된 처리량 수치를 독립적으로 검증된 것으로 취급',
            content: '프로젝트 README에는 특정 모델과 하드웨어에 대한 디코딩 속도 수치가 나와 있습니다. 이 리뷰는 이를 PromptQuorum이 확인한 벤치마크로 제시하지 않습니다 — 본인의 환경과 유사한 하드웨어에서 최신 수치를 직접 확인하시기 바랍니다.',
          },
          {
            title: '오해 4: candle-vllm을 Candle 프레임워크 자체와 혼동',
            content: 'Candle은 Hugging Face의 범용 Rust 머신러닝 프레임워크로, 이 프로젝트 같은 API 서버를 제공하지 않습니다. candle-vllm은 그 위에 만든 별도의 서빙 엔진입니다(현재 guoqingbao가 관리하는 Candle 포크로 빌드).',
          },
        ],
      },
      competitors: {
        id: 'competitors',
        title: '경쟁 제품 및 대안',
        content: '**로컬 LLM 추론·서빙 엔진 분야에서 candle-vllm은 다른 자체 호스팅, OpenAI 호환 서빙 플랫폼과 가장 많이 비교됩니다. 가장 큰 차별점은 Python 기반이 아니라 Rust 네이티브라는 점과, CUDA와 함께 Apple Metal을 네이티브로 지원한다는 점입니다.**',
        rows: [
          {
            Tool: 'vLLM',
            '주요 특징': 'candle-vllm이 설계를 따르는 Python 서빙 엔진',
            Link: '[vLLM 설명](/ko/power-local-llm/vllm-explained)',
          },
          {
            Tool: 'mistral.rs',
            '주요 특징': 'OpenAI 호환 서버를 갖춘 Rust 추론 엔진. macOS, Linux, Windows 지원',
            Link: '[github.com/EricLBuehler/mistral.rs](https://github.com/EricLBuehler/mistral.rs)',
          },
          {
            Tool: 'LMDeploy',
            '주요 특징': 'InternLM 팀이 만든 Python 기반 LLM 서빙 툴킷으로, 양자화와 고처리량 추론에 강점',
            Link: '[LMDeploy 리뷰](/ko/power-local-llm/lmdeploy-review)',
          },
          {
            Tool: 'NVIDIA Dynamo',
            '주요 특징': '대규모 멀티 노드 LLM 배포를 위한 분산 추론 서빙 프레임워크',
            Link: '[Dynamo 리뷰](/ko/power-local-llm/dynamo-review)',
          },
          {
            Tool: 'LoRAX',
            '주요 특징': '하나의 기본 모델에서 다수의 파인튜닝 변형을 서빙하는 멀티 LoRA 어댑터 서빙 프레임워크',
            Link: '[LoRAX 리뷰](/ko/power-local-llm/lorax-review)',
          },
        ],
        columns: ['Tool', '주요 특징', 'Link'],
        note: '이 목록은 추론/서빙 엔진 분야에서 candle-vllm과 흔히 비교되는 도구들을 반영한 것이며, PromptQuorum의 독립적인 순위가 아닙니다 — 선택하기 전에 각 도구의 최신 기능을 확인하시기 바랍니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Rust로 작성된 vLLM이 있습니까?',
            a: 'vLLM 프로젝트 자체는 Python입니다. candle-vllm은 연속 배치와 PagedAttention 등 그 설계를 따르는 독립적인 Rust 서버이며 vLLM 논문을 인용합니다.',
          },
          {
            q: 'candle-vllm은 Candle과 같은 것입니까?',
            a: '아닙니다. Candle은 Hugging Face의 Rust 머신러닝 프레임워크이고, candle-vllm은 그 위에 만든 LLM 서버입니다. Candle README에서는 외부 프로젝트로 소개합니다.',
          },
          {
            q: 'GPU 없이 candle-vllm을 실행할 수 있습니까?',
            a: 'CUDA와 Metal이 모두 없으면 코드가 경고를 남기고 CPU로 전환합니다. 문서와 패키지는 GPU 사용만 다루므로 소스 빌드 후 속도를 직접 확인해야 합니다.',
          },
          {
            q: 'candle-vllm은 어떻게 설치합니까?',
            a: '`curl -sSL https://ericlbuehler.github.io/candle-vllm/install.sh | bash`를 실행한 뒤 `candle-vllm --m <model-id>`로 시작합니다. 실행 전에 스크립트를 읽어 보십시오. 소스 빌드와 Docker도 가능합니다.',
          },
          {
            q: 'candle-vllm은 누가 개발합니까?',
            a: 'Eric Buehler의 GitHub 계정에 있으며, 커밋이 가장 많고 패키지 관리자로 표기된 사람은 Guoqing Bao입니다.',
          },
          {
            q: 'candle-vllm은 Windows에서 실행됩니까?',
            a: '릴리스에 Windows 패키지가 없고 README는 CUDA를 쓰는 Linux와 Metal을 쓰는 macOS만 안내합니다. GitHub에 올라온 Windows 11 관련 사용자 질문은 이 페이지의 최종 업데이트 시점에 답변이 없었습니다.',
          },
          {
            q: 'PromptQuorum이 candle-vllm의 성능 주장을 독립적으로 검증했습니까?',
            a: '아닙니다. 이 리뷰는 프로젝트 자체의 GitHub 저장소와 README를 바탕으로 하며, PromptQuorum의 실제 성능 테스트에 기반한 것이 아닙니다.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        links: [
          {
            url: 'https://github.com/EricLBuehler/candle-vllm',
            title: 'GitHub의 EricLBuehler/candle-vllm',
            description: 'README, 지원 모델 목록, 설치 지침을 포함한 MIT 라이선스의 공식 소스 코드 저장소.',
          },
          {
            url: 'https://github.com/huggingface/candle',
            title: 'GitHub의 huggingface/candle',
            description: 'candle-vllm이 구축된 기반 Rust 머신러닝 프레임워크.',
          },
          {
            url: 'https://github.com/EricLBuehler/candle-vllm/releases',
            title: 'candle-vllm Releases',
            description: '릴리스 날짜와 사전 빌드 패키지 목록.',
          },
          {
            url: 'https://github.com/EricLBuehler/candle-vllm/blob/master/src/main.rs',
            title: 'candle-vllm src/main.rs',
            description: '서버 코드: 바인드 주소, CORS 규칙, 경로, 명령줄 옵션.',
          },
          {
            url: 'https://github.com/EricLBuehler/mistral.rs',
            title: 'EricLBuehler/mistral.rs',
            description: '대안으로 소개한 Rust 추론 엔진의 README.',
          },
          {
            url: 'https://github.com/vllm-project/vllm-metal',
            title: 'vllm-project/vllm-metal',
            description: '커뮤니티가 관리하는 Apple Silicon용 vLLM 플러그인.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽을거리',
        items: [
          '[로컬 LLM 실행 및 서빙 도구 비교](/ko/power-local-llm/local-llm-run-serve-compared): 추론 엔진, 런타임, 게이트웨이를 나란히 비교.',
          '[LMDeploy 리뷰](/ko/power-local-llm/lmdeploy-review) — 양자화와 고처리량 추론을 갖춘 Python 기반 LLM 서빙 툴킷으로, Rust 네이티브인 candle-vllm과 비교할 만한 대상.',
          '[Dynamo 리뷰](/ko/power-local-llm/dynamo-review) — 대규모 멀티 노드 LLM 배포를 위한 분산 추론 서빙 프레임워크.',
          '[LoRAX 리뷰](/ko/power-local-llm/lorax-review) — 하나의 기본 모델에서 다수의 파인튜닝 변형을 서빙하는 멀티 LoRA 어댑터 서빙 프레임워크.',
          '[Local LLM Software Directory 2026](/ko/directory) — 이 글이 속한, 로컬 AI 도구 전체 카탈로그.',
        ],
      },
    },
  },
}
