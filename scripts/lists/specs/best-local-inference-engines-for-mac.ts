import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-inference-engines-for-mac/de'
import { copy as fr } from './best-local-inference-engines-for-mac/fr'
import { copy as ja } from './best-local-inference-engines-for-mac/ja'
import { copy as zh } from './best-local-inference-engines-for-mac/zh'
import { copy as es } from './best-local-inference-engines-for-mac/es'
import { copy as pt } from './best-local-inference-engines-for-mac/pt'
import { copy as ar } from './best-local-inference-engines-for-mac/ar'
import { copy as ko } from './best-local-inference-engines-for-mac/ko'

// Sub-list of best-local-inference-engines (wave 3): "which inference engine should I pick on a Mac?"
// Own picks for the Mac: install route (app, Homebrew, pip, pre-built binary), chip and macOS limits as the makers state them, model format (MLX or GGUF), server mode and listening address.
// Overlaps: the guide local-llm-run-serve-compared (kinds) and the comparisons mlx-vs-ollama-vs-llama-cpp-mac / local-ai-engines-compared (3-8 engines head to head); this page is the pick list for the Mac.
// Not picks on purpose: omlx (frozen title-test app, stays in the table), mtplx, rapid-mlx, splash, pmetal, mlx-studio (more MLX engines or apps; the table lists them).
// Each pick was read on the maker's own page on 2026-12-26.
export const en: ListCopy = {
  title: 'Best Local LLM Inference Engines for Mac: 9 Picks for Apple Silicon',
  seoTitle: 'Best Local LLM Inference Engines for Mac: 9 Picks',
  metaDescription: 'Nine local inference engines for Mac: Ollama, MLX-LM, llama.cpp, mlx-serve, SwiftLM and more. Chip, macOS, install route and licence from app records.',
  twitterDescription: 'Which local inference engine should you pick on a Mac? Nine engines by chip, macOS version, install route and model format, with facts from the maker pages and the app records.',
  intro: 'Nine engines cover the main ways to run and serve a model on a Mac: {app:ollama}, {app:mlx-lm}, {app:llama-cpp}, {app:mlx-serve}, {app:swiftlm}, {app:vllm-mlx}, {app:exo} and {app:apfel}. This list is for choosing an engine, the program that loads a model and answers requests, on one operating system; for other computers see the [list for every device](/power-local-llm/best-local-inference-engines), and to compare engines, runtimes and gateways by kind use the [run and serve guide](/power-local-llm/local-llm-run-serve-compared). Platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} Mac apps tagged inference engines. {app:zinc} is also listed, as a preview rather than a finished Mac release.',
  audience: 'Mac users and developers who want to run and serve language models on their own Mac and need to know which engine fits their chip, macOS version and install preference',
  readTime: '8 min read',
  primaryTerm: 'local LLM inference engines for Mac',
  targetKeywords: ['best inference engine for mac', 'local llm inference engine mac', 'mlx vs llama.cpp mac', 'best local llm engine apple silicon', 'run llm locally on mac', 'openai compatible server mac', 'ollama alternative mac', 'mlx inference server'],
  leadAnswerBlock: '**Start with Ollama for a Mac app and a model library, or MLX-LM for Apple’s own MLX package on Apple silicon.** Pick llama.cpp for GGUF files and Homebrew, mlx-serve for a menu-bar server, and exo to pool several Macs.',
  quickAnswer: {
    question: 'What is the best local inference engine for Mac?',
    answer: 'It depends on your Mac’s chip and macOS version, how you want to install the engine and which model format you use. Ollama is the app with a model library, MLX-LM is Apple’s MLX package for Python, and llama.cpp installs with Homebrew and runs GGUF files. mlx-serve, SwiftLM, vllm-mlx, exo and apfel each cover one Mac-specific need.',
    bullets: [
      'An app with a model library: Ollama (MIT licence; its docs list macOS Sonoma 14 or newer). Apple’s MLX in Python: MLX-LM (MIT licence).',
      'GGUF files and a Homebrew install: llama.cpp. A menu-bar app that serves MLX and GGUF models: mlx-serve.',
      'No Python: SwiftLM, a Swift binary for MLX models. Several requests at once on one Mac: vllm-mlx.',
      'Several Macs working as one: exo. Apple’s built-in on-device model from Terminal: apfel.',
      'Comparing engines, runtimes and gateways by kind is a different job: see the [run and serve guide](/power-local-llm/local-llm-run-serve-compared).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Nine Mac inference engines are picked by chip, macOS version, install route and model format, with platforms, licence and last update read from each app’s directory record.',
    plain: 'An inference engine is the program that loads a model and computes the answers; apps and agents then talk to it, often through an OpenAI-compatible API. “Local” means the engine does that work on your own Mac. Check the Runs column in the table, because a few apps in the directory can also use online services.',
    items: [
      'An app with a model library: {app:ollama}. Apple’s MLX in Python: {app:mlx-lm}. GGUF files and Homebrew: {app:llama-cpp}.',
      'A menu-bar app for MLX and GGUF models: {app:mlx-serve}. A Swift binary with no Python: {app:swiftlm}.',
      'Several requests at once on one Mac: {app:vllm-mlx}. Several Macs working as one: {app:exo}.',
      'Apple’s built-in on-device model from Terminal: {app:apfel}.',
      'Comparing engines, runtimes and gateways by kind is a different job: see the [run and serve guide](/power-local-llm/local-llm-run-serve-compared).',
      'A Metal preview with API and browser chat: {app:zinc}.',
    ],
  },
  which: {
    title: 'Pick by Chip and macOS Version First, Then by Install Route and Model Format',
    text: '**Check your Mac’s chip and macOS version first, then choose by how you want to install the engine and which model format you use.** This page covers the Mac only; the [list for every device](/power-local-llm/best-local-inference-engines) has the wider spread, and each line below names the engine to try first.',
    items: [
      '**An app and a model library, no Python:** {app:ollama}. **An Intel Mac:** {app:ollama}, whose docs list CPU-only support for Intel; the MLX-based picks and {app:apfel} name Apple silicon.',
      '**Apple’s MLX framework in Python:** {app:mlx-lm}. **GGUF files and a Homebrew install:** {app:llama-cpp}.',
      '**A menu-bar app that serves MLX and GGUF models:** {app:mlx-serve}. **One Swift binary, no Python:** {app:swiftlm}.',
      '**Several requests at once on one Mac:** {app:vllm-mlx}. **Several Macs working as one:** {app:exo}.',
      '**Apple’s built-in on-device model from Terminal:** {app:apfel}.',
      '**Trying a Metal preview:** {app:zinc}.',
      '**A chat window instead of an engine:** the [Mac app list](/power-local-llm/best-local-llm-apps-mac) and the [chat apps list](/power-local-llm/best-local-ai-chat-apps). **Another computer:** the [Windows engines list](/power-local-llm/best-local-inference-engines-for-windows).',
    ],
  },
  picks: [
    {
      slug: 'ollama',
      role: 'Mac App With a Model Library and an OpenAI-Compatible API',
      bestFor: 'App and model library',
      why: '**Ollama is an MIT-licensed tool that downloads and runs open models on a Mac and serves them through a local REST API.** Its [macOS documentation](https://docs.ollama.com/macos) describes mounting ollama.dmg and dragging the app into Applications, and lists macOS Sonoma (v14) or newer with GPU support on Apple M-series chips. Models come from the [Ollama model library](https://ollama.com/library), and the [API documentation](https://docs.ollama.com/api/openai-compatibility) lists OpenAI-compatible endpoints at `http://localhost:11434/v1`.',
      skip: 'Skip it if you want to call Apple’s MLX package from your own Python code, which {app:mlx-lm} is built for. The macOS documentation lists CPU only on Intel Macs, and Ollama also offers cloud models that run on Ollama’s servers: its [cloud documentation](https://docs.ollama.com/cloud) says inference runs in Ollama’s cloud service and needs an Ollama account, so check which kind a setup uses.',
    },
    {
      slug: 'mlx-lm',
      role: 'Apple’s MLX Package for Python on Apple Silicon',
      bestFor: 'MLX in Python',
      why: '**MLX-LM is a free, MIT-licensed Python package for generating text and fine-tuning language models on Apple silicon with MLX.** Its [README](https://github.com/ml-explore/mlx-lm) installs it with `pip install mlx-lm` or conda, integrates with the Hugging Face Hub and lists `mlx_lm.chat` and `mlx_lm.server` commands. The [server documentation](https://github.com/ml-explore/mlx-lm/blob/main/mlx_lm/SERVER.md) says the server runs on port 8080 of localhost and that its API is meant to resemble the OpenAI chat API.',
      skip: 'Skip it if you want an app with a window or have an Intel Mac: it is a Python package for Apple silicon. The server documentation says the server is not recommended for production because it only implements basic security checks, and the README says its speedups for large models need macOS 15.0 or higher.',
    },
    {
      slug: 'llama-cpp',
      role: 'Homebrew Install, Metal Enabled by Default, GGUF Models',
      bestFor: 'GGUF files and Homebrew',
      why: '**llama.cpp is a free, MIT-licensed C/C++ engine that runs GGUF language models, and on a Mac it installs with a package manager.** Its [install guide](https://github.com/ggml-org/llama.cpp/blob/master/docs/install.md) lists `brew install llama.cpp` for Mac and Linux plus MacPorts, Nix and conda-forge, and its [build guide](https://github.com/ggml-org/llama.cpp/blob/master/docs/build.md) says Metal is enabled by default on macOS. The [README](https://github.com/ggml-org/llama.cpp) describes launching an OpenAI-compatible API server.',
      skip: 'Skip it if you want a menu-bar app or a model library: it is a command-line engine, and {app:ollama} is the easier start. The README examples download GGUF models from Hugging Face, so expect to choose the model file yourself.',
    },
    {
      slug: 'mlx-serve',
      role: 'Menu-Bar App and Server for MLX and GGUF Models',
      bestFor: 'Menu-bar app, MLX and GGUF',
      why: '**mlx-serve is a free, MIT-licensed inference server for Apple silicon with a native menu-bar app that bundles chat and media generation.** According to [the maker’s site](https://mlxserve.com) it runs MLX models natively and GGUF files through an embedded llama.cpp, offers OpenAI- and Anthropic-compatible APIs plus the Ollama API, and installs from a signed DMG on GitHub Releases or with Homebrew. The site says the HTTP server binds to 127.0.0.1 by default.',
      skip: 'Skip the app if your Mac runs a macOS older than 26: [the maker’s site](https://mlxserve.com) lists macOS 26 or later and an M1 to M5 chip for the Mac app. It also gives a minimum amount of unified memory for its largest model, so check that your Mac meets what the model you choose needs.',
    },
    {
      slug: 'swiftlm',
      role: 'Single Swift Binary for MLX Models, No Python',
      bestFor: 'No Python, one binary',
      why: '**SwiftLM is a free, MIT-licensed native Swift inference server for MLX models on Apple silicon, with no Python runtime.** Its [README](https://github.com/SharpAI/SwiftLM) lists macOS 14.0 or newer, a self-contained pre-built binary from the Releases page or a build from source, and a strict OpenAI-compatible API on 127.0.0.1 port 5413. It loads models in Hugging Face format, with mlx-community model IDs as its examples.',
      skip: 'Skip it if you want an app with a window or GGUF files: the README describes a command-line server for MLX-format models. A source build needs the Xcode Command Line Tools and the Metal Toolchain, so use the pre-built binary if you only want to run it.',
    },
    {
      slug: 'vllm-mlx',
      role: 'Several Requests at Once on One Mac',
      bestFor: 'Concurrent requests on a Mac',
      why: '**vllm-mlx is a free, Apache-2.0 vLLM-style inference server for Apple silicon Macs that serves OpenAI- and Anthropic-compatible APIs from one process.** Its [README](https://github.com/waybarrios/vllm-mlx) describes continuous batching for concurrent requests, switched on with a `--continuous-batching` flag, and installs with pip or uv on Python 3.10 or newer. The README says the project is inspired by vLLM, so it is not the vLLM project itself.',
      skip: 'Skip it if one person uses the engine at a time: continuous batching is aimed at concurrent requests, and {app:ollama} or {app:llama-cpp} are the simpler start. The README’s install command pins a reference release that it says is not the latest version, so check the project’s releases page.',
    },
    {
      slug: 'exo',
      role: 'Pool Several Macs Into One',
      bestFor: 'Models too big for one Mac',
      why: '**exo is a free, Apache-2.0 framework from exo labs that links several devices on the same network so one model can run across all of them.** Its [README](https://github.com/exo-explore/exo) describes a menu-bar app for Macs with Apple silicon and macOS Sequoia 15.1 or later, installed from a DMG or with `brew install --cask exo`, with automatic device discovery and an OpenAI Chat Completions API. It also describes RDMA over Thunderbolt 5 between Macs, which it says needs macOS 26.2 or later.',
      skip: 'Skip it if you have a single Mac or need a GPU on Linux: the README says exo runs on the CPU on Linux for now. One Mac is better served by one of the other picks.',
    },
    {
      slug: 'apfel',
      role: 'Apple’s Built-In On-Device Model From the Terminal',
      bestFor: 'Apple’s built-in model',
      why: '**apfel is a free, MIT-licensed command-line tool and local server for the on-device language model that Apple ships with macOS.** According to [the maker’s site](https://apfel.franzai.com) it needs Apple silicon, macOS Tahoe (26) or later and Apple Intelligence turned on, installs with `brew install apfel`, and `apfel --serve` starts an OpenAI-compatible server on 127.0.0.1 port 11434. The site says the model is fixed and not configurable.',
      skip: 'Skip it if you want to choose models or work with long prompts: the model is fixed, and the site lists a context window that depends on your macOS version and Mac. Its default port is the same as Ollama’s, so stop one of them or change the port before you start the other.',
    },
      {
      slug: 'zinc',
      role: 'Metal Preview on Apple Silicon',
      bestFor: 'Testing a Metal preview',
      why: '**ZINC is an MIT-licensed engine with a command line, an OpenAI-compatible API and a browser chat, but on a Mac it is a preview: the ready-made 0.7.0 release is for Linux.** Its [install guide](https://zolotukhin.ai/zinc/docs/getting-started/) describes building from source or unsigned Metal archives, which need native ARM64 and macOS 15 or later.',
      skip: 'Skip it if you want a finished Mac release: the preview archives are unsigned and not notarized. In the 0.7.0 source the server also listens on all network interfaces, and we found no host setting or API key option, so block the port on networks you do not trust.',
    },
  ],
  table: {
    title: 'Comparison of the 9 Picks',
    text: 'Read across a row to compare one engine, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by Chip, macOS Version, Install Route and Model Format',
    items: [
      '**Check your chip and macOS version first.** The makers state their own limits: Ollama’s docs list macOS Sonoma (v14), SwiftLM lists macOS 14.0, exo lists macOS Sequoia 15.1, and mlx-serve’s Mac app and apfel list macOS 26; the MLX-based picks and apfel name Apple silicon. ZINC’s Mac preview needs Apple silicon and macOS 15 or later.',
      '**Choose how you want to install it.** Ollama, mlx-serve and exo offer a DMG, llama.cpp, mlx-serve, apfel and exo list Homebrew, MLX-LM and vllm-mlx install with pip, and SwiftLM offers a pre-built binary. ZINC on a Mac is a source build or an unsigned preview archive.',
      '**Choose the model format.** MLX-LM, SwiftLM and vllm-mlx work with MLX-format models from the Hugging Face Hub, llama.cpp reads GGUF files, mlx-serve’s site lists both, and Ollama downloads models from its own library. ZINC loads GGUF files.',
      '**Check where the server listens.** According to their documentation, mlx-serve and SwiftLM bind to 127.0.0.1 and MLX-LM to localhost, MLX-LM’s server is not recommended for production, and apfel and Ollama use the same default port. In ZINC’s 0.7.0 source the server listens on all network interfaces, and we found no host setting or API key option.',
      '**Read the Runs column and the update date with care.** Runs shows Local or Hybrid, an engine with no update for more than three months carries a warning on its tile and, for the picks, on this page, and the licence of each model you download is separate from the licence of the engine.',
    ],
  },
  all: {
    title: 'All {N} Mac Inference Engines in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged inference engines and whose record lists Mac under platforms. It includes model servers, runtimes, libraries and a few Mac apps where an engine is one part of a larger product, so read the Platforms and Runs columns; an assistant app, a computer-vision server, a Docker packaging tool and a session-memory layer are left out. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new engines appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the engine itself; every model you download carries its own licence.',
      'The picks follow each maker’s website, README or documentation, linked in the picks, including the chip and macOS limits they state. PromptQuorum did not run or benchmark these engines for this list, so it makes no claim about speed, throughput or accuracy.',
      'An engine is only listed with its own PromptQuorum review, and the engines inside other Mac apps are not covered here. Apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Choosing an engine for a speed claim.** PromptQuorum did not benchmark any of these engines, and results depend on the model, its quantization, the context length and your Mac’s memory, so test your own model before you commit.',
      '**Installing an Apple silicon engine on an Intel Mac.** [MLX-LM’s README](https://github.com/ml-explore/mlx-lm) describes Apple silicon, [apfel’s site](https://apfel.franzai.com) and [SwiftLM’s README](https://github.com/SharpAI/SwiftLM) list Apple silicon, and [Ollama’s macOS documentation](https://docs.ollama.com/macos) lists CPU only on Intel, so check your chip under About This Mac first.',
      '**Running two servers on the same port.** [apfel’s site](https://apfel.franzai.com) and [Ollama’s documentation](https://docs.ollama.com/api/openai-compatibility) both name port 11434 as the default, so one of them will fail to start or answer in place of the other until you change a port.',
      '**Assuming every Ollama model runs on your Mac.** According to [Ollama’s cloud documentation](https://docs.ollama.com/cloud), cloud models run in Ollama’s cloud service and need an account, so check the model name and the Runs column before you rely on a setup staying local.',
      '**Pulling a model that does not fit your Mac’s memory.** [MLX-LM’s README](https://github.com/ml-explore/mlx-lm) describes a warning when a model needs more memory than is available and a macOS setting for the wired memory limit; read the instructions and the model’s size before you change a system setting.',
      '**Treating a local server as hardened.** [MLX-LM’s server documentation](https://github.com/ml-explore/mlx-lm/blob/main/mlx_lm/SERVER.md) says it only implements basic security checks, so keep servers on localhost and check the listening address before you share a Mac on a network. This page is general information, not security advice.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local inference engine for Mac?', a: 'It depends on your Mac and on how you want to install the engine. Ollama is the app with a model library, MLX-LM is Apple’s MLX package for Python, and llama.cpp installs with Homebrew and runs GGUF files. The picks above give the reason for each, and PromptQuorum did not benchmark any of them.' },
      { q: 'Do these engines need an Apple silicon Mac?', a: 'Most of them do. According to the makers, MLX-LM, SwiftLM, vllm-mlx, exo and apfel name Apple silicon and the mlx-serve app lists an M1 to M5 chip, while [Ollama’s macOS documentation](https://docs.ollama.com/macos) lists CPU only on Intel Macs. Check each maker page for your chip before you install. ZINC’s Mac preview needs Apple silicon and macOS 15 or later.' },
      { q: 'Should I use MLX models or GGUF files on a Mac?', a: 'It depends on the engine. MLX-LM, SwiftLM and vllm-mlx are built around MLX-format models, llama.cpp reads GGUF files, and [mlx-serve’s site](https://mlxserve.com) lists both. The model format is a property of the engine you pick, so choose the engine first and then download a model it accepts.' },
      { q: 'Does Ollama use MLX on a Mac?', a: 'Ollama’s blog post “Ollama is now powered by MLX on Apple Silicon in preview”, dated March 30, 2026, describes a preview aimed at Macs with more than 32 GB of unified memory. [The post](https://ollama.com/blog/mlx) is about a preview, so check Ollama’s blog and release notes for what is on by default for the model you pull.' },
      { q: 'Which of these engines have an OpenAI-compatible API?', a: 'Ollama, llama.cpp, mlx-serve, SwiftLM, vllm-mlx, exo and apfel document one, while MLX-LM’s server documentation describes its API as similar to the OpenAI chat API. That lets many chat apps and coding tools use a local model by changing the address; see the [code assistants list](/power-local-llm/best-local-ai-code-assistants) for apps that accept one. ZINC documents one too.' },
      { q: 'How much memory does a Mac need for these engines?', a: 'The maker pages do not give one number, because it depends on the model and its quantization. [MLX-LM’s README](https://github.com/ml-explore/mlx-lm) describes a warning when a model needs more memory than is available, and [mlx-serve’s site](https://mlxserve.com) gives a minimum for its largest model. PromptQuorum did not measure memory use.' },
      { q: 'How do I start a local server on a Mac?', a: 'Each pick has its own command: `apfel --serve`, `mlx_lm.server --model <model>`, `llama serve -hf <model>` or the Ollama app, which serves on `http://localhost:11434`. Read the pick’s maker page for the model and flags, and check the listening address before using any server on a shared network.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each engine’s official website, README or documentation, linked from its pick and from its PromptQuorum review.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
      'Maker pages for the nine picks: [Ollama](https://docs.ollama.com/macos), [MLX-LM](https://github.com/ml-explore/mlx-lm), [llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/docs/install.md), [mlx-serve](https://mlxserve.com), [SwiftLM](https://github.com/SharpAI/SwiftLM), [vllm-mlx](https://github.com/waybarrios/vllm-mlx), [exo](https://github.com/exo-explore/exo) and [apfel](https://apfel.franzai.com).',
      '[Ollama blog: Ollama is now powered by MLX on Apple Silicon in preview](https://ollama.com/blog/mlx): the post mentioned in the FAQ.',
      'ZINC: [README](https://github.com/zolotukhin/zinc#readme), [Hardware](https://zolotukhin.ai/zinc/docs/hardware-requirements/), [Getting started](https://zolotukhin.ai/zinc/docs/getting-started/).',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Inference Engines, Runtimes & Gateways Compared](/power-local-llm/local-llm-run-serve-compared): the guide that compares engines, runtimes and gateways by kind, with a table generated from the same records.',
      '[Best Local LLM Inference Engines](/power-local-llm/best-local-inference-engines): the parent list with picks for every kind of hardware.',
      '[Best Local LLM Inference Engines for Windows](/power-local-llm/best-local-inference-engines-for-windows): the sibling list for Windows PCs.',
      '[MLX vs Ollama vs llama.cpp on Mac](/local-llms/mlx-vs-ollama-vs-llama-cpp-mac): a head-to-head comparison of three engines on Apple Silicon.',
      '[Ollama on Mac With Apple Silicon: Setup Guide](/local-llms/ollama-on-mac-apple-silicon-setup): the step-by-step setup for the most common first engine.',
      '[Best Local LLM Apps for Mac](/power-local-llm/best-local-llm-apps-mac) and [Best Local AI Chat Apps](/power-local-llm/best-local-ai-chat-apps): the neighbour lists for apps with a chat window; this page is for the engine underneath.',
      '[Best Local AI Code Assistants](/power-local-llm/best-local-ai-code-assistants): coding tools that can use a local engine through an OpenAI-compatible address.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Inference engine', 'Apple silicon', 'MLX'],
  labels: {
    facts: 'Facts from the app record',
    price: 'Price',
    platforms: 'Platforms',
    licence: 'Licence',
    runs: 'Runs',
    lastUpdate: 'Last update',
    notDated: 'no dated update recorded',
    readReview: 'Read the review',
    selfHosted: 'Self-hosted',
    quietWarning: 'This app has had no update since {date}, so it may be unmaintained; check before relying on it.',
    colApp: 'App',
    colBestFor: 'Best for',
  },
}

export const spec: ListSpec = {
  slug: 'best-local-inference-engines-for-mac',
  theme: 'Overview & Reference',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-inference-engines',
  roundup: { cats: ['inference-engines'], plat: 'mac', exclude: ['loci-ai', 'roboflow-inference', 'cog', 'ramen'] },
  guideSlug: 'local-llm-run-serve-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
