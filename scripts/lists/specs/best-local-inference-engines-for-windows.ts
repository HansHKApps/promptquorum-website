import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-inference-engines-for-windows/de'
import { copy as fr } from './best-local-inference-engines-for-windows/fr'
import { copy as ja } from './best-local-inference-engines-for-windows/ja'
import { copy as zh } from './best-local-inference-engines-for-windows/zh'
import { copy as es } from './best-local-inference-engines-for-windows/es'
import { copy as pt } from './best-local-inference-engines-for-windows/pt'
import { copy as ar } from './best-local-inference-engines-for-windows/ar'
import { copy as ko } from './best-local-inference-engines-for-windows/ko'

// Sub-list of best-local-inference-engines (wave 3): "which inference engine should I pick on a Windows PC?"
// Own picks for Windows: graphics card or NPU as the makers state it (CUDA, ROCm, Vulkan, SYCL, XDNA2, Snapdragon), install route (installer, winget, PowerShell, zip, single file) and listening address.
// Overlaps: the guide local-llm-run-serve-compared (kinds), local-ai-engines-compared (3-8 engines head to head) and prompt-bites/wsl2-vs-native-windows-ollama (one engine, WSL2 vs native); this page is the pick list for Windows.
// Not picks on purpose: tierlm (README says early status), flyx (NVIDIA only, product page and README disagree), basalt (Blackwell only), kindi, tensorrt-llm (record says Windows, the README read does not), exllamav2 (old), koboldcpp (frozen title-test app); all stay in the table.
// Each pick was read on the maker's own page on 2026-12-26.
export const en: ListCopy = {
  title: 'Best Local LLM Inference Engines for Windows: 8 Picks by GPU and NPU',
  seoTitle: 'Best Local LLM Inference Engines for Windows: 8 Picks',
  metaDescription: 'Eight local inference engines for Windows: Ollama, llama.cpp, Ocak, FastFlowLM and more. GPU, NPU, install route and licence from the app records.',
  twitterDescription: 'Which local inference engine should you pick on a Windows PC? Eight engines by graphics card or NPU, install route and listening address, with facts from the maker pages and the app records.',
  intro: 'Eight engines cover the main ways to run and serve a model on a Windows PC: {app:ollama}, {app:llama-cpp}, {app:ocak}, {app:magnitude}, {app:llamafile}, {app:fastflowlm}, {app:openvino-model-server} and {app:geniex}. This list is for choosing an engine, the program that loads a model and answers requests, on one operating system; for other computers see the [list for every device](/power-local-llm/best-local-inference-engines), and to compare engines, runtimes and gateways by kind use the [run and serve guide](/power-local-llm/local-llm-run-serve-compared). Platforms, licence and last update come from each app’s directory record, and the table at the end lists all {N} Windows apps tagged inference engines.',
  audience: 'Windows users and developers who want to run and serve language models on their own PC and need to know which engine fits their graphics card or NPU and their install preference',
  readTime: '8 min read',
  primaryTerm: 'local LLM inference engines for Windows',
  targetKeywords: ['best inference engine for windows', 'local llm inference engine windows', 'run llm locally on windows', 'llama.cpp windows install', 'ollama alternative windows', 'npu inference engine windows', 'openai compatible server windows', 'vulkan llm engine windows'],
  leadAnswerBlock: '**Start with Ollama for a Windows installer and a model library, or llama.cpp for CUDA, Vulkan and other GPU builds through winget.** Pick FastFlowLM for an AMD Ryzen AI NPU, OpenVINO Model Server for Intel hardware, and GenieX for a Snapdragon X PC.',
  quickAnswer: {
    question: 'What is the best local inference engine for Windows?',
    answer: 'It depends on your graphics card or NPU, how you want to install the engine and which model format you use. Ollama is the installer with a model library, and llama.cpp installs with winget and comes in CUDA, HIP, Vulkan and SYCL builds. FastFlowLM, OpenVINO Model Server and GenieX target NPUs, and Ocak, Magnitude and llamafile each cover another case.',
    bullets: [
      'An installer and a model library: Ollama (MIT licence; its docs list Windows 10 22H2 or newer). GPU builds and winget: llama.cpp (MIT licence).',
      'Its own Vulkan kernels: Ocak. A model spread across GPU memory, RAM and SSD: Magnitude (Apache-2.0 licence).',
      'One file and no install: llamafile. An AMD Ryzen AI NPU: FastFlowLM. Intel CPU, GPU and NPU: OpenVINO Model Server.',
      'A Snapdragon X PC on Windows on Arm: GenieX.',
      'Comparing engines, runtimes and gateways by kind is a different job: see the [run and serve guide](/power-local-llm/local-llm-run-serve-compared).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eight Windows inference engines are picked by graphics card or NPU, install route and listening address, with platforms, licence and last update read from each app’s directory record.',
    plain: 'An inference engine is the program that loads a model and computes the answers; apps and agents then talk to it, often through an OpenAI-compatible API. “Local” means the engine does that work on your own PC. Check the Runs column in the table, because a few apps in the directory can also use online services.',
    items: [
      'An installer and a model library: {app:ollama}. GPU builds and winget: {app:llama-cpp}. A single file, no install: {app:llamafile}.',
      'Its own Vulkan kernels: {app:ocak}. A model spread across GPU memory, RAM and SSD: {app:magnitude}.',
      'AMD Ryzen AI NPU: {app:fastflowlm}. Intel CPU, GPU and NPU: {app:openvino-model-server}.',
      'Snapdragon X PC on Windows on Arm: {app:geniex}.',
      'Comparing engines, runtimes and gateways by kind is a different job: see the [run and serve guide](/power-local-llm/local-llm-run-serve-compared).',
    ],
  },
  which: {
    title: 'Pick by Graphics Card or NPU First, Then by Install Route',
    text: '**Check which graphics card or NPU your PC has first, then choose by how you want to install the engine and which model format you use.** This page covers Windows only; the [list for every device](/power-local-llm/best-local-inference-engines) has the wider spread, and each line below names the engine to try first.',
    items: [
      '**An installer and a model library, no administrator rights:** {app:ollama}. **An NVIDIA, AMD or Intel GPU and a choice of builds:** {app:llama-cpp}, whose build guide lists CUDA, HIP, Vulkan and SYCL.',
      '**GGUF models on a Vulkan GPU:** {app:ocak}. **Models larger than your GPU memory:** {app:magnitude}, which keeps the tiers in GPU memory, RAM and SSD. **One file, no install:** {app:llamafile}.',
      '**An AMD Ryzen AI PC with an XDNA2 NPU:** {app:fastflowlm}. **Intel CPU, GPU or NPU:** {app:openvino-model-server}. **A Snapdragon X PC on Windows on Arm:** {app:geniex}.',
      '**Native Windows, WSL or Docker:** all eight picks have a native Windows route; for one engine in WSL2, see [Ollama on Windows vs WSL2 vs Linux](/prompt-bites/wsl2-vs-native-windows-ollama).',
      '**A chat window instead of an engine:** the [Windows apps list](/power-local-llm/best-local-ai-apps-for-windows) and the [chat apps list](/power-local-llm/best-local-ai-chat-apps).',
      '**Another computer:** the [Mac engines list](/power-local-llm/best-local-inference-engines-for-mac) and the [list for every device](/power-local-llm/best-local-inference-engines).',
    ],
  },
  picks: [
    {
      slug: 'ollama',
      role: 'Windows Installer With a Model Library and a Local API',
      bestFor: 'Installer and model library',
      why: '**Ollama is an MIT-licensed tool that downloads and runs open models on a Windows PC and serves them through a local REST API.** Its [Windows documentation](https://docs.ollama.com/windows) describes an OllamaSetup.exe installer that does not need administrator rights and lists Windows 10 22H2 or newer, NVIDIA drivers 551.61 or newer, and AMD Radeon GPUs through ROCm or Vulkan. After installation it runs in the background with an `ollama` command in a terminal and an API at `http://localhost:11434`, and models come from the [Ollama model library](https://ollama.com/library).',
      skip: 'Skip it if your PC has an NPU you want to use: the Windows documentation lists NVIDIA and AMD Radeon GPUs, so see {app:fastflowlm}, {app:openvino-model-server} and {app:geniex} for NPUs. Ollama also offers cloud models that run on Ollama’s servers: its [cloud documentation](https://docs.ollama.com/cloud) says inference runs in Ollama’s cloud service and needs an Ollama account, so check which kind a setup uses.',
    },
    {
      slug: 'llama-cpp',
      role: 'winget Install and a Choice of GPU Builds for GGUF Models',
      bestFor: 'GPU builds and winget',
      why: '**llama.cpp is a free, MIT-licensed C/C++ engine that runs GGUF language models, and on Windows it installs with winget.** Its [install guide](https://github.com/ggml-org/llama.cpp/blob/master/docs/install.md) lists `winget install llama.cpp`, which it says updates automatically with new releases, and conda-forge builds with CUDA and Vulkan on Windows, while its [build guide](https://github.com/ggml-org/llama.cpp/blob/master/docs/build.md) describes builds for CUDA, HIP, Vulkan and SYCL plus OpenCL for Windows Arm64. The [README](https://github.com/ggml-org/llama.cpp) describes an OpenAI-compatible API server and Docker images.',
      skip: 'Skip it if you want a tray app or a model library: it is a command-line engine, and {app:ollama} is the easier start. Matching the build to your GPU is up to you, and the README examples download GGUF models from Hugging Face, so expect to choose the model file yourself.',
    },
    {
      slug: 'ocak',
      role: 'Rust Engine With Its Own Vulkan Kernels for Windows and Linux',
      bestFor: 'Vulkan GPUs, no CUDA',
      why: '**Ocak is a free, MIT-licensed Rust engine and API server that runs GGUF models on the GPU with its own Vulkan kernels.** Its [README](https://github.com/Mechres/ocak) lists prebuilt binaries for Windows x86-64 and Linux x86-64, installs with a PowerShell script into `%LOCALAPPDATA%\\Programs\\Ocak` and adds it to your PATH, or from a zip on GitHub Releases. It serves OpenAI- and Anthropic-compatible APIs and a dashboard at `http://127.0.0.1:8090/ui`, and says it needs no CUDA, ROCm or llama.cpp.',
      skip: 'Skip it if you use a Mac or want a model library: the README lists Windows and Linux x86-64 binaries only. It describes the project as developed on and tuned for one AMD desktop and lists the GPUs it was verified on, and says the optional HIP backend is Linux-only, so check that list for your graphics card before you install.',
    },
    {
      slug: 'magnitude',
      role: 'Engine and Desktop App That Spreads a Model Across GPU, RAM and SSD',
      bestFor: 'Models larger than GPU memory',
      why: '**Magnitude is a free, Apache-2.0 open-source inference engine with a desktop app that spreads a model across GPU memory, system RAM and an NVMe SSD.** Its [README](https://github.com/magnitudedev/magnitude) lists Windows on x64 and Arm, desktop installers, a CLI-only option and Docker installs, and says it works on Apple Silicon, NVIDIA, AMD, Intel or just a CPU. Its FAQ says other tools connect through its OpenAI-compatible API.',
      skip: 'Skip it if you want to pick any GGUF file yourself: the FAQ says it runs GGUF models from supported families, which the maker lists on its [models page](https://magnitude.dev/models), so check that list first. {app:llama-cpp} reads GGUF files directly.',
    },
    {
      slug: 'llamafile',
      role: 'One File, No Installation',
      bestFor: 'Single file, no install',
      why: '**llamafile is a free, Apache-2.0 Mozilla project that runs language models from a single file on most operating systems and CPU architectures.** Its [README](https://github.com/Mozilla-Ocho/llamafile) says it needs no installation and, on Windows, asks you to rename the file to add the `.exe` extension before running it. It also says only executables under 4 GB can run on Windows, so a larger model has to use external GGUF weights.',
      skip: 'Skip it if you need a model library or an installed service: it is a single-file tool. The README’s Windows notes cover the `.exe` rename and the 4 GB limit, so check the project’s documentation for GPU and server options before you rely on them.',
    },
    {
      slug: 'fastflowlm',
      role: 'AMD Ryzen AI NPU Runtime and Local Server',
      bestFor: 'AMD Ryzen AI NPU',
      why: '**FastFlowLM is a free runtime and local server that runs language models on AMD Ryzen AI NPUs, and its README says all of it is open source under the MIT License, NPU kernels included.** The [README](https://github.com/FastFlowLM/FastFlowLM) says it supports Ryzen AI chips with XDNA2 NPUs (Strix, Strix Halo, Kraken and Gorgon Point), installs from `flm-setup.msi` and asks for AMD NPU driver 32.0.203.311 or above. `flm serve` starts a server on port 52625 by default with a REST and an OpenAI-compatible API, and the runtime uses the NPU and the iGPU.',
      skip: 'Skip it if your PC has no Ryzen AI chip with an XDNA2 NPU: the README lists only those chips. It names a default port but not the address the server binds to, so check the listening address before you use it on a shared network.',
    },
    {
      slug: 'openvino-model-server',
      role: 'Intel CPU, GPU and NPU Model Server With a Windows Zip Package',
      bestFor: 'Intel CPU, GPU and NPU',
      why: '**OpenVINO Model Server is an Apache-2.0 C++ inference server that serves models over network APIs on Intel CPUs, integrated and discrete Intel GPUs, and NPUs.** The [bare-metal documentation](https://docs.openvino.ai/2026/model-server/ovms_docs_deploying_server_baremetal.html) describes precompiled packages for Windows 11: extract `ovms_windows.zip`, install the Microsoft Visual C++ Redistributable (x64) and run `ovms.exe` from the extracted folder, with an optional Windows service script and an embedded Python runtime. The [overview](https://docs.openvino.ai/2026/model-server/ovms_what_is_openvino_model_server.html) lists an OpenAI-compatible API for text generation, embeddings, image generation and audio, and Docker has its own page.',
      skip: 'Skip it if you want a one-click app or have no Intel hardware to use: it is a server you configure. Its [parameters documentation](https://docs.openvino.ai/2026/model-server/ovms_docs_parameters.html) lists 0.0.0.0, all interfaces, as the default bind address and says requests need no authorization when no API key is set, so set a key or a narrower address before you share the PC on a network.',
    },
    {
      slug: 'geniex',
      role: 'Qualcomm Runtime for Snapdragon X PCs on Windows on Arm',
      bestFor: 'Snapdragon X NPU',
      why: '**GenieX is Qualcomm’s command-line runtime and Python package for running GGUF and pre-compiled models on a Snapdragon NPU, GPU or CPU, and its README labels it a Developer Preview.** The [README](https://github.com/qualcomm/GenieX) lists Windows ARM64 on Snapdragon X devices, installs from a Windows installer on GitHub Releases or with `pip install geniex`, and says `geniex serve` serves an OpenAI-compatible API at `http://127.0.0.1:18181/v1`. Its llama.cpp runtime uses GGUF models on the NPU, GPU or CPU, and its QAIRT runtime uses pre-compiled bundles from Qualcomm AI Hub on the NPU only.',
      skip: 'Skip it on a PC without a Snapdragon chip: the README says it runs only on Qualcomm Snapdragon. The README gives the licence as BSD 3-Clause and says use is also subject to Qualcomm’s Terms of Use, so read both before you use it for work.',
    },
  ],
  table: {
    title: 'Comparison of the 8 Picks',
    text: 'Read across a row to compare one engine, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts come from the directory records.',
  },
  how: {
    title: 'Choose by Graphics Card or NPU, Install Route, Model Format and Listening Address',
    items: [
      '**Check your graphics card or NPU first.** The makers state their own limits: Ollama’s docs list NVIDIA drivers 551.61 or newer and AMD Radeon through ROCm or Vulkan, FastFlowLM’s README lists Ryzen AI chips with XDNA2 NPUs, GenieX runs only on Qualcomm Snapdragon, and Ocak uses Vulkan.',
      '**Choose how you want to install it.** Ollama has an installer that needs no administrator rights, FastFlowLM an MSI installer, GenieX an installer or pip, llama.cpp winget, Ocak and Magnitude a PowerShell command or a download, OpenVINO Model Server a zip package, and llamafile a single file you rename to .exe.',
      '**Choose the model format.** llama.cpp, Ocak and Magnitude run GGUF models, GenieX uses GGUF through llama.cpp or pre-compiled bundles, and Ollama downloads models from its own library; FastFlowLM and OpenVINO Model Server have their own model lists and setup, so check the maker page before you download a model.',
      '**Check where the server listens.** According to their documentation, GenieX serves on 127.0.0.1, Ocak’s examples use 127.0.0.1, Ollama’s address is localhost, OpenVINO Model Server lists all interfaces as its default bind address, and FastFlowLM’s README names a port but no address.',
      '**Read the Runs column and the update date with care.** Runs shows Local or Hybrid, an engine with no update for more than three months carries a warning on its tile and, for the picks, on this page, and the licence of each model you download is separate from the licence of the engine.',
    ],
  },
  all: {
    title: 'All {N} Windows Inference Engines in the Directory',
    text: 'This table lists every app with a PromptQuorum review that is tagged inference engines and whose record lists Windows under platforms. It includes model servers, runtimes, libraries and a few Windows apps where an engine is one part of a larger product, so read the Platforms and Runs columns; the platform says only Windows, so check the maker’s page for x64 or Arm64 and for your graphics card. An assistant app, a computer-vision server, a Docker packaging tool and a session-memory layer are left out, the records rather than PromptQuorum tests give platform and licence, and the table fills itself from the directory so new engines appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each app’s directory record. This page reads them from there, so it cannot disagree with the app’s review. A licence named here covers the engine itself; every model you download carries its own licence.',
      'The picks follow each maker’s website, README or documentation, linked in the picks, including the graphics card, NPU and Windows limits they state. PromptQuorum did not run or benchmark these engines for this list, so it makes no claim about speed, throughput or accuracy.',
      'An engine is only listed with its own PromptQuorum review, and the engines inside other Windows apps are not covered here. Apps with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Choosing an engine for a speed claim.** PromptQuorum did not benchmark any of these engines, and results depend on the model, its quantization, the context length and your graphics card, so test your own model before you commit.',
      '**Installing an NPU engine on the wrong chip.** [FastFlowLM’s README](https://github.com/FastFlowLM/FastFlowLM) lists Ryzen AI chips with XDNA2 NPUs and [GenieX’s README](https://github.com/qualcomm/GenieX) says it runs only on Qualcomm Snapdragon, so check your processor under Settings and About before you install either.',
      '**Assuming a server is reachable only from your own PC.** [OpenVINO Model Server’s parameters documentation](https://docs.openvino.ai/2026/model-server/ovms_docs_parameters.html) lists all interfaces as the default bind address, and [FastFlowLM’s README](https://github.com/FastFlowLM/FastFlowLM) names a port but no address, so check the listening address before you share a PC on a network. This page is general information, not security advice.',
      '**Running a llamafile larger than 4 GB on Windows.** [llamafile’s README](https://github.com/Mozilla-Ocho/llamafile) says only executables under 4 GB can run on Windows, so a larger model needs external GGUF weights instead of a single bundled file.',
      '**Assuming every Ollama model runs on your PC.** According to [Ollama’s cloud documentation](https://docs.ollama.com/cloud), cloud models run in Ollama’s cloud service and need an account, so check the model name and the Runs column before you rely on a setup staying local.',
      '**Skipping the driver requirement.** [Ollama’s Windows documentation](https://docs.ollama.com/windows) lists NVIDIA drivers 551.61 or newer, and [FastFlowLM’s README](https://github.com/FastFlowLM/FastFlowLM) lists AMD NPU driver 32.0.203.311 or above and says earlier versions are no longer supported, so read the requirement before you debug a model that will not start.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local inference engine for Windows?', a: 'It depends on your graphics card or NPU and on how you want to install the engine. Ollama is the installer with a model library, and llama.cpp installs with winget and comes in several GPU builds. The picks above give the reason for each, and PromptQuorum did not benchmark any of them.' },
      { q: 'Do I need an NVIDIA graphics card?', a: 'No. According to the makers, [Ollama’s Windows documentation](https://docs.ollama.com/windows) lists NVIDIA GPUs and AMD Radeon GPUs through ROCm or Vulkan, Ocak uses its own Vulkan kernels, llama.cpp’s build guide covers CUDA, HIP, Vulkan and SYCL, and Magnitude says it works on NVIDIA, AMD, Intel or just a CPU. Check each maker page for your card before you install.' },
      { q: 'Which of these engines use an NPU?', a: 'FastFlowLM runs models on AMD Ryzen AI NPUs with XDNA2, OpenVINO Model Server lists Intel NPUs next to Intel CPUs and GPUs, and GenieX runs on Snapdragon NPUs through its llama.cpp and QAIRT runtimes. Each maker page lists the chips it supports, so check yours before you install.' },
      { q: 'Should I run these engines natively, in WSL or in Docker?', a: 'All eight picks have a native Windows route on their maker pages. llama.cpp’s README lists Docker images, OpenVINO Model Server documents Docker on a separate page, and [Ollama on Windows vs WSL2 vs Linux](/prompt-bites/wsl2-vs-native-windows-ollama) compares the options for one engine. PromptQuorum did not compare their speed.' },
      { q: 'Which of these engines have an OpenAI-compatible API?', a: 'Ollama, llama.cpp, Ocak, Magnitude, FastFlowLM, OpenVINO Model Server and GenieX document one; check llamafile’s own documentation for its server options. That lets many chat apps and coding tools use a local model by changing the address; see the [code assistants list](/power-local-llm/best-local-ai-code-assistants) for apps that accept one.' },
      { q: 'How much GPU memory do I need for these engines?', a: 'The maker pages do not give one number, because it depends on the model and its quantization. [Magnitude’s README](https://github.com/magnitudedev/magnitude) describes keeping the most used parts of a model in GPU memory and the rest in system RAM and on an NVMe SSD, and [Ollama’s Windows documentation](https://docs.ollama.com/windows) says the install needs at least 4 GB of disk plus space for models. PromptQuorum did not measure memory use.' },
      { q: 'How do I start a local server on Windows?', a: 'Each pick has its own way: the Ollama app serves on `http://localhost:11434` once installed, `flm serve llama3.2:1b` starts FastFlowLM, and `geniex serve` starts GenieX at `http://127.0.0.1:18181/v1`. Read the pick’s maker page for the model and flags, and check the listening address before using any server on a shared network.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each engine’s official website, README or documentation, linked from its pick and from its PromptQuorum review.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
      'Maker pages for the eight picks: [Ollama](https://docs.ollama.com/windows), [llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/docs/install.md), [Ocak](https://github.com/Mechres/ocak), [Magnitude](https://github.com/magnitudedev/magnitude), [llamafile](https://github.com/Mozilla-Ocho/llamafile), [FastFlowLM](https://github.com/FastFlowLM/FastFlowLM), [OpenVINO Model Server](https://docs.openvino.ai/2026/model-server/ovms_docs_deploying_server_baremetal.html) and [GenieX](https://github.com/qualcomm/GenieX).',
      '[OpenVINO Model Server parameters](https://docs.openvino.ai/2026/model-server/ovms_docs_parameters.html): the bind address and API key notes used in the picks and mistakes.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Inference Engines, Runtimes & Gateways Compared](/power-local-llm/local-llm-run-serve-compared): the guide that compares engines, runtimes and gateways by kind, with a table generated from the same records.',
      '[Best Local LLM Inference Engines](/power-local-llm/best-local-inference-engines): the parent list with picks for every kind of hardware.',
      '[Best Local LLM Inference Engines for Mac](/power-local-llm/best-local-inference-engines-for-mac): the sibling list for Macs with Apple silicon.',
      '[Local AI Engines Compared](/local-llms/local-ai-engines-compared): a head-to-head comparison of llama.cpp, MLX, vLLM and more.',
      '[Ollama on Windows vs WSL2 vs Linux](/prompt-bites/wsl2-vs-native-windows-ollama): which setup to pick for the most common first engine.',
      '[Best Local AI Apps for Windows](/power-local-llm/best-local-ai-apps-for-windows) and [Best Local AI Chat Apps](/power-local-llm/best-local-ai-chat-apps): the neighbour lists for apps with a window; this page is for the engine underneath.',
      '[Best Local AI Code Assistants](/power-local-llm/best-local-ai-code-assistants): coding tools that can use a local engine through an OpenAI-compatible address.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Inference engine', 'NPU', 'Vulkan'],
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
  slug: 'best-local-inference-engines-for-windows',
  theme: 'Overview & Reference',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-inference-engines',
  roundup: { cats: ['inference-engines'], plat: 'win', exclude: ['loci-ai', 'roboflow-inference', 'cog', 'ramen'] },
  guideSlug: 'local-llm-run-serve-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
