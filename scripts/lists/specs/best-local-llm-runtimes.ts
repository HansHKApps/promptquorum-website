import type { ListSpec } from '../list-spec'
import { build } from '../list-build'
import { SRC } from './best-local-llm-runtimes/src'
import { copy as de } from './best-local-llm-runtimes/de'
import { copy as fr } from './best-local-llm-runtimes/fr'
import { copy as ja } from './best-local-llm-runtimes/ja'
import { copy as zh } from './best-local-llm-runtimes/zh'
import { copy as es } from './best-local-llm-runtimes/es'
import { copy as pt } from './best-local-llm-runtimes/pt'
import { copy as ar } from './best-local-llm-runtimes/ar'
import { copy as ko } from './best-local-llm-runtimes/ko'

// Runtimes and model managers (2027-01-02). Question: "what do I use to download, manage and run local models?"
// The inference-engine list (best-local-inference-engines) answers a different question and is only linked.
export const en = build('en', SRC, {
  title: 'Best Local LLM Runtimes and Model Managers: 7 Picks for Running Models',
  seo: 'Best Local LLM Runtimes: 7 Model Managers Compared',
  meta: 'Download and run local models: Ollama, LM Studio, Jan, Lemonade, llama.app, RamaLama and Docker Model Runner, compared by interface, platform and licence.',
  tw: 'Seven ways to download, manage and run local models, and which fits you.',
  intro: 'For most people {app:ollama} is the simplest start. Choose {app:lm-studio} or {app:jan} for a graphical app, {app:lemonade} for AMD hardware, {app:llama-app} for a small menu-bar front end to llama.cpp, and {app:ramalama} or {app:docker-model-runner} if you already work with containers. All seven run models on your own computer; some can also connect to cloud services. The table at the end lists all {N} reviewed apps in our directory that are tagged runtimes and model managers.',
  audience: 'People who want to download and run language models on their own computer and choose a tool that fits their way of working',
  term: 'local llm runtime',
  kw: ['local llm runtime', 'run llm locally', 'ollama alternative', 'lm studio vs ollama', 'local model manager', 'docker model runner alternative', 'llm server for amd'],
  lead: '**The best local LLM runtime for most people is Ollama: one command downloads and runs a model and serves a local API. Pick LM Studio or Jan for a graphical app, and Lemonade for AMD hardware.**',
  q: 'What is the best local LLM runtime?',
  a: 'Ollama is our pick for a simple command line and local API. LM Studio and Jan offer graphical apps, Lemonade targets AMD hardware, llama.app is a small Mac and Windows front end for llama.cpp, and RamaLama and Docker Model Runner run models with container tools.',
  one: 'Ollama is the simple default; LM Studio and Jan add graphical apps; Lemonade, llama.app, RamaLama and Docker Model Runner cover AMD, a tray app and containers.',
  plain: 'A runtime is the program that loads a model file and answers requests; a model manager also downloads and organises the models.',
  caveat: 'A runtime that can reach cloud services only stays local if you keep to local models.',
  picks: [
    ['Command Line Runtime With a Local API', 'A simple start and an API for other apps', '**Ollama is a free, MIT-licensed tool that downloads open-weight models, runs them and serves a local API.** It also has a desktop app, according to its [repository](https://github.com/ollama/ollama).', 'Skip it if you want to tune every engine setting in a window; a graphical app suits that better.'],
    ['Graphical App With Model Browser', 'A polished graphical app', '**LM Studio is a free desktop app that downloads and runs models through a graphical interface, with a model browser and a local OpenAI-compatible server.** The maker [states it is free for work](https://lmstudio.ai/blog/free-for-work) as well as personal use.', 'Skip it if you need open-source software: the app is proprietary, per its [terms](https://lmstudio.ai/app-terms).'],
    ['Open-Source Desktop Chat App', 'An open-source graphical app', '**Jan is a free desktop app that runs models on your computer through a built-in llama.cpp engine, with optional cloud providers.** Its [licence file](https://github.com/janhq/jan/blob/main/LICENSE) is an Apache 2.0 variant with an added attribution request.', 'Skip it if you need a server without a desktop interface.'],
    ['Local Server for AMD and Other Hardware', 'AMD Ryzen AI and Radeon computers', '**Lemonade is a free, Apache-2.0 local AI server that serves chat, vision, image and speech models through an OpenAI-compatible API.** According to its [README](https://github.com/lemonade-sdk/lemonade), AMD sponsors the project.', 'Check the README for the backends that fit your chip before you install; not every model format runs on every device.'],
    ['Small Tray App From the llama.cpp Team', 'A tray app for llama.cpp', '**Llama (llama.app) is a free, MIT-licensed Mac and Windows 11 app that installs llama.cpp, recommends models for your memory and serves a local API.** The details come from [llama.app](https://llama.app) and its repositories.', 'Skip it on Linux or if you want a finished, stable release: the apps are early 0.x versions.'],
    ['Run Models in Containers', 'Container users on Podman or Docker', '**RamaLama is a free, MIT-licensed command-line tool that runs models inside containers matched to your GPU.** Its [README](https://github.com/containers/ramalama/blob/v0.26.0/README.md) says that with Podman or Docker, a run has no network access.', 'Skip it if you want a graphical app. Use full publisher/model names, and note that the container isolation applies only with Podman or Docker installed.'],
    ['Model Commands Inside Docker', 'Teams already using Docker', '**Docker Model Runner lets you pull and run models with `docker model` commands.** It is part of Docker Desktop and Docker Engine and uses llama.cpp or vLLM, according to its [repository](https://github.com/docker/model-runner).', 'Skip it if you do not use Docker. Docker Desktop has its [own licence terms](https://docs.docker.com/subscription/desktop-license/) for larger companies, so check them.'],
  ],
  how: ['**Pick the interface first:** command line, graphical app or containers.', '**Check your hardware.** GPU vendor and memory decide which backends and model sizes work.', '**Check the licence** if you use it at work.', '**Keep the API local** unless you have set up access control.'],
  allTitle: 'All Runtimes and Model Managers in the Directory',
  allText: 'The table lists all {N} reviewed apps tagged runtimes and model managers, in alphabetical order, including model finders, routers and SDKs.',
  mistakes: ['**Downloading a model larger than your memory.** Check the size before you pull.', '**Running two runtimes that fight for the same GPU memory.**', '**Opening the API to your network** without a key.'],
  faqs: [
    ['What is the best local LLM runtime?', 'Ollama for a simple command line and API, LM Studio or Jan for a graphical app, Lemonade for AMD hardware.'],
    ['Ollama or LM Studio?', 'Ollama is open source and built around the command line and API. LM Studio is a proprietary graphical app with a model browser.'],
    ['Are these free?', 'All seven can be used at no cost. Docker Desktop has paid plans for some organisations, and LM Studio is proprietary.'],
    ['Do they work offline?', 'Local models run without a connection once downloaded. Cloud features need one.'],
    ['What is the difference from an inference engine?', 'An engine such as llama.cpp or vLLM does the calculation; a runtime or manager wraps engines with downloads, an interface and an API.'],
    ['Which one fits containers?', 'RamaLama with Podman or Docker, or Docker Model Runner if you already use Docker.'],
  ],
  about: ['LLM runtime', 'Model manager', 'Local AI'],
  guides: ['[Best Local LLM Inference Engines](/power-local-llm/best-local-inference-engines): the engines underneath.', '[Local Inference Engines, Runtimes and Gateways Compared](/power-local-llm/local-llm-run-serve-compared): feature table.', '[Best Local LLM Routers and Gateways](/power-local-llm/best-local-llm-routers-gateways): one address in front of several servers.'],
})

export const spec: ListSpec = {
  slug: 'best-local-llm-runtimes',
  theme: 'Productivity & Knowledge Tools',
  publishDate: '2027-01-02',
  nextRefreshDue: '2027-07-02',
  hero: true,
  roundup: { cats: ['runtimes-managers'] },
  guideSlug: 'local-llm-run-serve-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
