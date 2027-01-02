import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-inference-engines/de'
import { copy as fr } from './best-local-inference-engines/fr'
import { copy as ja } from './best-local-inference-engines/ja'
import { copy as zh } from './best-local-inference-engines/zh'
import { copy as es } from './best-local-inference-engines/es'
import { copy as pt } from './best-local-inference-engines/pt'
import { copy as ar } from './best-local-inference-engines/ar'
import { copy as ko } from './best-local-inference-engines/ko'

// List #7 (wave 1): inference engines. Question answered: "which local inference engine should I pick to run and serve models on my own hardware?"
// Engine-vs-runtime-vs-gateway comparison by kind belongs to the guide (local-llm-run-serve-compared); this page is the pick list by hardware and need.
// Picks cover any computer (llama.cpp, Ollama), GPU servers (vLLM), Apple Silicon (MLX-LM), AMD Ryzen AI (FastFlowLM), Intel (OpenVINO Model Server),
// phones and edge (LiteRT-LM) and pooled computers (exo). The all-apps table is the `inference-engines` tag only.
export const en: ListCopy = {
  title: 'Best Local LLM Inference Engines: 9 Picks by Hardware and Need',
  seoTitle: 'Best Local LLM Inference Engines: 9 Picks by Hardware',
  metaDescription: 'Nine local inference engines by hardware and need: llama.cpp, Ollama, vLLM, MLX-LM, FastFlowLM and more. Platforms and licence from app records.',
  twitterDescription: 'Which local inference engine should you pick? Nine engines that run and serve models on your own hardware, by CPU, GPU, Apple Silicon, Ryzen AI, Intel and phone, with platforms and licence from the app records.',
  intro: 'Nine engines cover the main ways to run and serve a model on your own hardware: {app:llama-cpp}, {app:ollama}, {app:vllm}, {app:mlx-lm}, {app:fastflowlm}, {app:openvino-model-server}, {app:litert-lm} and {app:exo}. This list is for choosing an engine, the program that loads a model and answers requests; to compare engines, runtimes and gateways by kind, use the [run and serve guide](/power-local-llm/local-llm-run-serve-compared). Platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} apps tagged inference engines. {app:zinc} is also a pick, for AMD Radeon cards on Linux.',
  audience: 'Developers and advanced users who run a model server on their own computer, server or phone and want to know which engine fits their hardware',
  readTime: '8 min read',
  primaryTerm: 'local LLM inference engines',
  targetKeywords: ['best local inference engine', 'local llm inference engine', 'best inference engine', 'local inference engines', 'best inference engine for mac', 'best inference engine for windows', 'best llm inference engine', 'openai compatible local server'],
  leadAnswerBlock: '**Start with llama.cpp for one engine on any Windows, macOS or Linux computer, or Ollama for a one-command start.** Choose vLLM for many users on GPUs, MLX-LM on Apple Silicon, FastFlowLM on Ryzen AI, OpenVINO Model Server on Intel, LiteRT-LM on phones and exo to pool computers.',
  quickAnswer: {
    question: 'What is the best local inference engine?',
    answer: 'It depends on your hardware and on how many people or programs call the engine at once. llama.cpp is an all-round engine for Windows, macOS and Linux, Ollama starts with one command and a model library, and vLLM is the pick for serving many users from GPUs. Apple Silicon, Ryzen AI, Intel and phones each have an engine built for that hardware.',
    bullets: [
      'Any Windows, macOS or Linux computer: llama.cpp (free, MIT licence). One-command start with a model library: Ollama (MIT licence).',
      'Many users on NVIDIA or AMD GPUs: vLLM (Linux, Apache-2.0 licence).',
      'Apple Silicon Mac: MLX-LM. AMD Ryzen AI PC with an XDNA2 NPU: FastFlowLM. Intel CPU, GPU or NPU: OpenVINO Model Server.',
      'Phone, Raspberry Pi or other edge device: LiteRT-LM. Several computers working as one: exo.',
      'Comparing engines, runtimes and gateways by kind is a different job: see the [run and serve guide](/power-local-llm/local-llm-run-serve-compared).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Nine inference engines are picked by hardware and need, with platforms, licence and last update read from each app’s directory record.',
    plain: 'An inference engine is the program that loads a model and computes the answers; apps and agents then talk to it, often through an OpenAI-compatible API. “Local” means the engine does that work on your own computer, server or phone. Check the Runs column in the table, because a few apps in the directory can also use online services.',
    items: [
      'All-round and one-command start: {app:llama-cpp} (Windows, macOS, Linux) and {app:ollama} (model library, OpenAI-compatible API).',
      'GPU server for many users: {app:vllm} (NVIDIA or AMD GPUs, Linux).',
      'Apple Silicon: {app:mlx-lm}. AMD Ryzen AI NPU: {app:fastflowlm}. Intel CPU, GPU or NPU: {app:openvino-model-server}.',
      'Phones and edge devices: {app:litert-lm}. Several computers working as one: {app:exo}.',
      'Comparing engines, runtimes and gateways by kind is a different job: see the [run and serve guide](/power-local-llm/local-llm-run-serve-compared).',
      'AMD Radeon card on Linux, one binary with API and browser chat: {app:zinc}.',
    ],
  },
  which: {
    title: 'Pick by Hardware First, Then by How Many Users Call the Engine',
    text: '**Pick by hardware first, then by how many people or programs will send requests at once.** Each line names the engine to try first.',
    items: [
      '**One engine for any Windows, macOS or Linux computer:** {app:llama-cpp}. **One file, no install:** {app:llamafile}.',
      '**One-command start with a model library and an OpenAI-compatible API:** {app:ollama}.',
      '**Many users on NVIDIA or AMD GPUs:** {app:vllm}. **An NVIDIA-made engine for NVIDIA GPUs:** {app:tensorrt-llm}.',
      '**Apple Silicon Mac:** {app:mlx-lm}. {app:ollama} and {app:llama-cpp} also run on a Mac.',
      '**AMD Ryzen AI PC with an XDNA2 NPU:** {app:fastflowlm}.',
      '**Intel CPU, GPU or NPU:** {app:openvino-model-server}.',
      '**Phone, Raspberry Pi or other edge device:** {app:litert-lm} or {app:mlc-llm}.',
      '**Several computers working as one:** {app:exo}.',
      '**An OpenAI-format API in front of several backends:** {app:localai}.',
      '**AMD Radeon (RDNA4) card on Linux:** {app:zinc}.',
      '**One operating system only:** a separate list with its own picks exists for [Mac](/power-local-llm/best-local-inference-engines-for-mac) and [Windows](/power-local-llm/best-local-inference-engines-for-windows).',
    ],
  },
  picks: [
    {
      slug: 'llama-cpp',
      role: 'All-Round Engine for Windows, macOS and Linux',
      bestFor: 'One engine for Windows, macOS and Linux',
      why: '**llama.cpp is a free, MIT-licensed C/C++ engine that runs language models on a CPU or a GPU on Windows, macOS and Linux.** Its [build guide](https://github.com/ggml-org/llama.cpp/blob/master/docs/build.md) covers a CPU build, Metal on macOS, CUDA for NVIDIA GPUs and HIP for AMD GPUs, and its [server documentation](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) lists OpenAI API compatible routes; its [README](https://github.com/ggml-org/llama.cpp) describes a server started with `llama serve`.',
      skip: 'Skip it if you want a graphical app or a one-command model library: it is a command-line engine, and {app:ollama} is the easier start. For serving many users at once from GPUs, look at {app:vllm}.',
    },
    {
      slug: 'ollama',
      role: 'One-Command Start With a Model Library and an OpenAI-Compatible API',
      bestFor: 'One-command start',
      why: '**Ollama is an MIT-licensed tool that downloads and runs open models on Windows, macOS and Linux with one command and serves them through a local REST API.** Its [documentation](https://docs.ollama.com/api/openai-compatibility) lists OpenAI-compatible endpoints at `http://localhost:11434/v1`, its models come from the [Ollama model library](https://ollama.com/library), and its [README](https://github.com/ollama/ollama) names llama.cpp as a supported backend.',
      skip: 'Skip it if you need to serve many users from a GPU server, which is what {app:vllm} is built for. Ollama also offers cloud models that run on Ollama’s servers instead of your machine: its [cloud documentation](https://docs.ollama.com/cloud) says they need an Ollama account and its [pricing page](https://ollama.com/pricing) lists paid plans and usage credits, so check which one a setup uses.',
    },
    {
      slug: 'vllm',
      role: 'GPU Server for Many Users',
      bestFor: 'Serving many users from GPUs',
      why: '**vLLM is a free, Apache-2.0 library and server for LLM inference and serving, picked here for serving many users from GPUs.** Its [README](https://github.com/vllm-project/vllm) lists continuous batching of incoming requests, NVIDIA, AMD and Intel GPUs, x86, ARM and PowerPC CPUs, an OpenAI-compatible API server and tensor and pipeline parallelism for distributed inference.',
      skip: 'Skip it if you use Windows or serve a single user from a small machine: its [GPU installation guide](https://docs.vllm.ai/en/latest/getting_started/installation/gpu/) lists Linux as the OS and says vLLM does not support Windows natively, and it is server software rather than a desktop app.',
    },
    {
      slug: 'mlx-lm',
      role: 'Apple Silicon Engine Built on MLX',
      bestFor: 'Apple Silicon Macs',
      why: '**MLX-LM is a free, MIT-licensed Python package for generating text and fine-tuning language models on Apple Silicon with MLX.** The [MLX README](https://github.com/ml-explore/mlx) calls MLX an array framework brought to you by Apple machine learning research, and the [MLX-LM README](https://github.com/ml-explore/mlx-lm) lists Hugging Face Hub integration, quantization and an `mlx_lm.server` command for a local server.',
      skip: 'Skip it if you use Windows, Linux or an Intel Mac: its README describes it for Apple silicon. Its [server documentation](https://github.com/ml-explore/mlx-lm/blob/main/mlx_lm/SERVER.md) describes the API as similar to the OpenAI chat API, so check the details before you point an OpenAI client at it.',
    },
    {
      slug: 'fastflowlm',
      role: 'AMD Ryzen AI PCs With an XDNA2 NPU',
      bestFor: 'Ryzen AI NPU',
      why: '**FastFlowLM is a free, MIT-licensed command-line runtime that runs models on the NPU of AMD Ryzen AI computers.** Its [README](https://github.com/FastFlowLM/FastFlowLM) states the MIT licence, describes Windows and Linux support and a local server started with `flm serve`, and its [API documentation](https://fastflowlm.com/docs/instructions/server/openapi/) says it follows the OpenAI API format in server mode.',
      skip: 'Skip it if your PC has no AMD Ryzen AI chip with an XDNA2 NPU: its [Linux guide](https://fastflowlm.com/docs/install_lin/) says NPU models require an XDNA2 NPU and that Ryzen AI 7000, 8000 and 200-series chips (XDNA1) are not supported. Its [server documentation](https://fastflowlm.com/docs/instructions/server/) says no route has authentication, so keep it on its default local address.',
    },
    {
      slug: 'openvino-model-server',
      role: 'Model Server for Intel CPUs, GPUs and NPUs',
      bestFor: 'Intel hardware',
      why: '**OpenVINO Model Server is a free, Apache-2.0 model server for Intel CPUs, GPUs and NPUs.** Its [README](https://github.com/openvinotoolkit/model_server) lists an OpenAI-compatible API alongside KServe APIs, and deployment with Docker, on bare metal, on Kubernetes or on Windows.',
      skip: 'Skip it if you do not run Intel hardware, or if you cannot restrict the network: according to its [documentation](https://github.com/openvinotoolkit/model_server/blob/main/docs/parameters.md) it listens on all network interfaces by default and needs no key unless you set one, so bind it to your own machine first.',
    },
    {
      slug: 'litert-lm',
      role: 'Phones, Raspberry Pi and Edge Devices',
      bestFor: 'Phones and edge devices',
      why: '**LiteRT-LM is Google’s free, Apache-2.0 runtime for running language models in the .litertlm format on Android, iOS, the web, desktops and Raspberry Pi.** Its [overview](https://developers.google.com/edge/litert-lm/overview) lists Android, iOS, web, desktop and IoT such as Raspberry Pi, and its [CLI documentation](https://developers.google.com/edge/litert-lm/cli/openai_server) describes a `litert-lm serve` command for an OpenAI-compatible server. The default `--host` is 0.0.0.0 in that documentation but 127.0.0.1 in the [project source](https://github.com/google-ai-edge/LiteRT-LM/blob/main/python/litert_lm_cli/commands/serve/module.py), so set it yourself.',
      skip: 'Skip it if your models are GGUF files or you want a finished chat window: its [README](https://github.com/google-ai-edge/LiteRT-LM) describes running a model from a single .litertlm file and does not mention GGUF, and it is a building block for developers.',
    },
    {
      slug: 'exo',
      role: 'Pool Several Computers Into One',
      bestFor: 'Models too big for one computer',
      why: '**exo is a free, Apache-2.0 framework from exo labs that links several devices on the same network so one model can run across all of them.** Its [README](https://github.com/exo-explore/exo) describes automatic device discovery, a macOS app for Macs with Apple silicon, running on the CPU on Linux for now and compatibility with the OpenAI Chat Completions API.',
      skip: 'Skip it if you have one computer or use Windows: its README describes the macOS app and running from source on macOS or Linux, and says GPU support for Linux platforms is under development.',
    },
      {
      slug: 'zinc',
      role: 'One Binary for AMD Radeon on Linux',
      bestFor: 'AMD Radeon on Linux',
      why: '**ZINC is a free, MIT-licensed engine that puts a command line, an OpenAI-compatible API and a browser chat into one Zig program, aimed first at AMD Radeon cards on Linux.** Its [README](https://github.com/zolotukhin/zinc#readme) lists HIP/ROCm for AMD RDNA4, Vulkan for Intel Arc and a Metal preview for Apple silicon, and the [hardware guide](https://zolotukhin.ai/zinc/docs/hardware-requirements/) names the validated cards.',
      skip: 'Skip it on a network you do not trust unless you block its port: in the 0.7.0 source the server listens on all network interfaces, and we found no host setting or API key option. The documentation lists no tested catalog models for cards under 16 GB.',
    },
  ],
  table: {
    title: 'Comparison of the 9 Picks',
    text: 'Read across a row to compare one engine, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by Hardware, Number of Users and Where the Server Listens',
    items: [
      '**Start with your hardware.** An NVIDIA or AMD GPU, an Apple Silicon Mac, a Ryzen AI or Intel chip, a phone and a group of computers each have an engine built for them, and llama.cpp and Ollama are the two picks that run on Windows, macOS and Linux.',
      '**Decide how many people or programs call the engine.** One user on one machine is the job of llama.cpp or Ollama, and serving many requests at once from GPUs is what vLLM is built for.',
      '**Check the API.** Eight of the nine picks document an OpenAI-compatible API, so many clients written for the OpenAI API can be pointed at them by changing the address; MLX-LM’s server documentation describes its API as similar to the OpenAI chat API, so check the details first.',
      '**Check where the server listens.** According to their documentation, OpenVINO Model Server listens on all network interfaces by default and FastFlowLM on the local address, while for LiteRT-LM the documentation and the source code name different default hosts, so check the address and whether a key is needed before you use any of them on a shared network. In ZINC’s 0.7.0 source the server listens on all network interfaces, and we found no host setting or API key option.',
      '**Read the Runs column and the update date with care.** Runs shows Local or Hybrid, an engine with no update for more than three months carries a warning on its tile and, for the picks, on this page, and the licence of each model you download is separate from the licence of the engine.',
    ],
  },
  all: {
    title: 'All {N} Inference Engines in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged inference engines. It includes model servers, runtimes and a few desktop or phone apps where an engine is one part of a larger app, so read the Platforms and Runs columns. It fills itself from the directory, so new engines appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review.',
      'The picks follow each maker’s website, README or documentation. PromptQuorum did not run or benchmark these engines for this list, so it makes no claim about speed, throughput or accuracy.',
      'An engine is only listed with its own PromptQuorum review. Apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Choosing an engine for a speed claim.** PromptQuorum did not benchmark any of these engines, and results depend on the model, its quantization and your hardware, so test your own model before you commit.',
      '**Exposing a model server to the network without noticing.** According to its documentation, OpenVINO Model Server listens on all network interfaces by default and needs no key unless you set one; check the listening address of any server before you use it on a shared network. In ZINC’s 0.7.0 source the server listens on all network interfaces, and we found no host setting or API key option.',
      '**Using a GPU-server engine for one user.** vLLM’s README describes serving with continuous batching of incoming requests, and its GPU installation guide lists Linux; on a single Mac or Windows PC, llama.cpp, Ollama or MLX-LM are the simpler fit.',
      '**Assuming one model file works in every engine.** LiteRT-LM’s README describes running a single .litertlm file and does not mention GGUF, so check the format an engine accepts before you download a model.',
      '**Skipping the model licence.** The engines on this list use free software licences such as MIT or Apache-2.0, but every model you download carries its own licence, and it can differ from the engine’s.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local inference engine?', a: 'For one engine on a Windows, macOS or Linux computer, llama.cpp; for a one-command start with a model library, Ollama. To serve many users from NVIDIA or AMD GPUs, vLLM; on an Apple Silicon Mac, MLX-LM; on a Ryzen AI PC, FastFlowLM; on Intel hardware, OpenVINO Model Server. The right pick depends on your hardware and on how many users call the engine.' },
      { q: 'Is Ollama an inference engine or a runtime?', a: 'Both: the directory tags Ollama as an inference engine and as a runtime and manager, because it runs models and also downloads them from a model library. An engine is the program that loads a model and computes the answers; a runtime or manager adds downloading, a model library or a desktop app. For the comparison by kind, see the [run and serve guide](/power-local-llm/local-llm-run-serve-compared).' },
      { q: 'Which inference engine is best for a Mac with Apple Silicon?', a: 'MLX-LM is a Python package for Apple Silicon built on Apple’s MLX framework, and Ollama and llama.cpp also run on a Mac. To pool several Macs into one cluster, exo has a macOS app. The table lists further Apple Silicon engines such as {app:mlx-serve} and {app:swiftlm}.' },
      { q: 'Which inference engine is best for NVIDIA or AMD GPUs?', a: 'For many users at once, vLLM, whose [README](https://github.com/vllm-project/vllm) lists NVIDIA and AMD GPUs and whose [GPU installation guide](https://docs.vllm.ai/en/latest/getting_started/installation/gpu/) lists Linux. TensorRT-LLM’s [README](https://github.com/NVIDIA/TensorRT-LLM) describes inference on NVIDIA GPUs, and llama.cpp’s build guide covers CUDA for NVIDIA and HIP for AMD GPUs. PromptQuorum did not benchmark any of them.' },
      { q: 'Which inference engines run on a CPU only?', a: 'Several picks list CPU use on their own pages: llama.cpp’s [build guide](https://github.com/ggml-org/llama.cpp/blob/master/docs/build.md) has a CPU build, OpenVINO Model Server’s [README](https://github.com/openvinotoolkit/model_server) lists Intel CPUs, LiteRT-LM’s [overview](https://developers.google.com/edge/litert-lm/overview) lists a CPU backend, and exo’s [README](https://github.com/exo-explore/exo) says it runs on the CPU on Linux for now. PromptQuorum did not benchmark any of them, so this page makes no claim about speed on a CPU.' },
      { q: 'What is an OpenAI-compatible API, and which picks have one?', a: 'It is a local web address that accepts requests in the same format as the OpenAI API, so many apps and agents can use a local model by changing the address. llama.cpp, Ollama, vLLM, FastFlowLM, OpenVINO Model Server, LiteRT-LM and exo document one, while MLX-LM’s server documentation describes its API as similar to the OpenAI chat API. ZINC documents one too.' },
      { q: 'Which inference engine runs on a phone or a Raspberry Pi?', a: 'LiteRT-LM’s [overview](https://developers.google.com/edge/litert-lm/overview) lists Android, iOS, the web, desktops and Raspberry Pi. MLC LLM’s [README](https://github.com/mlc-ai/mlc-llm) lists iOS, iPadOS and Android, and the table at the end shows every tagged app that names iOS or Android under Platforms.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each engine’s official website, README or documentation, linked from its PromptQuorum review.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
      'Maker pages for the nine picks: [llama.cpp](https://github.com/ggml-org/llama.cpp), [Ollama](https://docs.ollama.com/api/openai-compatibility), [vLLM](https://github.com/vllm-project/vllm), [MLX-LM](https://github.com/ml-explore/mlx-lm), [FastFlowLM](https://fastflowlm.com/docs/), [OpenVINO Model Server](https://github.com/openvinotoolkit/model_server), [LiteRT-LM](https://developers.google.com/edge/litert-lm/overview) and [exo](https://github.com/exo-explore/exo).',
      'ZINC: [README](https://github.com/zolotukhin/zinc#readme), [Hardware](https://zolotukhin.ai/zinc/docs/hardware-requirements/), [Getting started](https://zolotukhin.ai/zinc/docs/getting-started/).',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Inference Engines, Runtimes & Gateways Compared](/power-local-llm/local-llm-run-serve-compared): the guide that compares engines, runtimes and gateways by kind, with a table generated from the same records.',
      '[Local AI Engines Compared](/local-llms/local-ai-engines-compared): a longer comparison of nine engines by hardware, model size and workload.',
      '[llama.cpp vs Ollama vs vLLM](/local-llms/llamacpp-vs-ollama-vs-vllm): a head-to-head comparison of three widely used engines.',
      '[MLX vs Ollama vs llama.cpp on Mac](/local-llms/mlx-vs-ollama-vs-llama-cpp-mac): which engine to use on Apple Silicon.',
      '[Best Local LLM Inference Engines for Mac](/power-local-llm/best-local-inference-engines-for-mac): a separate list for Mac with its own picks.',
      '[Best Local LLM Inference Engines for Windows](/power-local-llm/best-local-inference-engines-for-windows): a separate list for Windows with its own picks.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Inference engine', 'Local LLM inference', 'OpenAI-compatible API'],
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
  slug: 'best-local-inference-engines',
  theme: 'Overview & Reference',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  roundup: { cats: ['inference-engines'] },
  guideSlug: 'local-llm-run-serve-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
