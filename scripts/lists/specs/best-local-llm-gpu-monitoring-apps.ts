import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-llm-gpu-monitoring-apps/de'
import { copy as fr } from './best-local-llm-gpu-monitoring-apps/fr'
import { copy as ja } from './best-local-llm-gpu-monitoring-apps/ja'
import { copy as zh } from './best-local-llm-gpu-monitoring-apps/zh'
import { copy as es } from './best-local-llm-gpu-monitoring-apps/es'
import { copy as pt } from './best-local-llm-gpu-monitoring-apps/pt'
import { copy as ar } from './best-local-llm-gpu-monitoring-apps/ar'
import { copy as ko } from './best-local-llm-gpu-monitoring-apps/ko'
import { spec as mac } from './best-local-rag-frameworks-for-mac'

// Apps to watch GPU, memory and system load while running local LLMs (directory category gpu-monitoring).
// Facts per pick come from the apps' PromptQuorum reviews (read 2026-12-17 to 2027-01-01); upstream activity re-checked 2027-01-02.
export const en: ListCopy = {
  title: 'Best GPU Monitors for Local LLMs: See What Your Hardware Is Doing',
  seoTitle: 'Best GPU and System Load Monitors for Local LLMs',
  metaDescription: 'See GPU and memory use while local models run: SiliconScope, LLM Radar and 1Panel compared by platform, price, licence, readouts and last update.',
  twitterDescription: 'Three apps that show GPU, memory and system load for local LLM work, on Apple Silicon Macs and Linux servers, with platform, price and licence.',
  intro: 'Three apps in the directory show what your hardware does while local models run: {app:siliconscope}, {app:llm-radar} and {app:1panel}. Two are for Apple Silicon Macs and one is a browser panel for Linux servers. The two Mac apps do not run models themselves, while the server panel installs programs that do. The table at the end lists all {N} entries on this list.',
  audience: 'People who run local LLMs and want to see GPU, memory and system load',
  readTime: '5 min read',
  primaryTerm: 'GPU monitor for local LLM',
  targetKeywords: ['gpu monitor local llm', 'llm vram monitor', 'mac gpu monitor ollama', 'apple silicon llm monitor', 'nvidia gpu monitoring linux server ollama', 'see model memory usage mac', 'local ai system monitor'],
  leadAnswerBlock: '**On an Apple Silicon Mac, start with SiliconScope for chip and memory readouts, or LLM Radar to see which apps hold models.** On a Linux server with an NVIDIA card, 1Panel shows GPU use in the browser.',
  quickAnswer: {
    question: 'What is the best app to monitor your GPU while running local LLMs?',
    answer: 'It depends on your machine. SiliconScope reads the chip of an Apple Silicon Mac, LLM Radar lists which Mac apps keep a model in memory, and 1Panel shows NVIDIA GPU use on a Linux server.',
    bullets: [
      'Memory bandwidth, compute, heat and power on a Mac: SiliconScope.',
      'Which app holds which model in memory on a Mac: LLM Radar.',
      'A browser panel for a Linux server with Ollama: 1Panel.',
      'Several machines in one window: SiliconScope with its agent.',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Three apps that show hardware load for local AI are picked by platform and by what they measure.',
    plain: 'A local model has to fit into memory and be computed by a chip. A monitor shows how full the memory is, how busy the GPU is and how warm the machine runs, so you can choose a model size that fits your hardware.',
    items: [
      'Apple Silicon readouts: {app:siliconscope}.',
      'Loaded models per app on a Mac: {app:llm-radar}.',
      'Linux server panel with GPU page: {app:1panel}.',
      'PromptQuorum has not run or measured these apps.',
    ],
  },
  which: {
    title: 'Which Monitor Fits Your Machine',
    text: 'Start with the computer that runs the model.',
    items: [
      'An Apple Silicon Mac where a model feels slow: {app:siliconscope}.',
      'A Mac where several apps load models: {app:llm-radar}.',
      'A Linux server you manage from a browser: {app:1panel}.',
      'A Linux GPU box you want to watch from your Mac: {app:siliconscope} with its agent.',
    ],
  },
  picks: [
    { slug: 'siliconscope', role: 'Chip, Memory and Heat Readouts on Apple Silicon', bestFor: 'Seeing what limits a model',
      why: '**SiliconScope is a free, MIT-licensed Mac monitor whose [README](https://github.com/kennss/SiliconScope) lists CPU, GPU, Neural Engine, memory bandwidth, power and temperature readouts.** It adds cards for local AI work that name the busy engine and the loaded model, and a small agent can report from a Linux NVIDIA box or another Mac.',
      skip: 'Keep in mind that the full app needs macOS 14 or later on Apple Silicon, and that it reads private Apple interfaces, so a macOS update can change what it shows.' },
    { slug: 'llm-radar', role: 'Which Mac Apps Hold a Model in Memory', bestFor: 'Finding forgotten models',
      why: '**LLM Radar is a Mac menu bar app that, according to [its maker](https://llm-radar-eta.vercel.app), lists which local AI apps hold a model, how much memory each takes and how long it has been idle.** Monitoring is free, and a one-time Pro licence adds deleting model files.',
      skip: 'Keep in mind that it is closed source, and that the [privacy policy](https://llm-radar-eta.vercel.app/#privacy) says usage statistics and crash reports are on until you switch them off.' },
    { slug: '1panel', role: 'GPU Page in a Linux Server Panel', bestFor: 'NVIDIA servers in a browser',
      why: '**1Panel is a GPL-3.0 server panel for Linux whose [GPU page](https://1panel.pro/docs/v2/user_manual/ai/gpu/) shows NVIDIA cards, read through nvidia-smi.** The same panel installs Ollama and manages models and containers.',
      skip: 'Keep in mind that it is a full server panel, so its login gives access to the server: keep it updated and closed to the open internet. Some AI features need a paid edition.' },
  ],
  table: { title: 'The Picks Side by Side', text: 'Platforms, price, licence and last update, read from each app’s directory record.' },
  how: {
    title: 'How to Choose',
    items: [
      '**Platform.** Two picks are for Apple Silicon Macs; one runs on Linux servers.',
      '**Question.** Decide whether you want chip readouts, a list of loaded models or a server overview.',
      '**Where you look.** A menu bar, a desktop window or a browser on another computer.',
      '**Data.** Check what the app sends and which switches you can turn off.',
    ],
  },
  all: { title: 'All {N} Monitoring Apps on This List', text: 'Directory entries tagged for GPU monitoring. Entries with no recent update carry a warning.' },
  method: {
    title: 'How We Chose',
    content: [
      'A pick needs its own PromptQuorum review, a documented way to show GPU or model memory use and an upstream update within the last three months. Picks are editorial choices for different machines, not a measured ranking.',
      'The facts come from each app’s review and the maker pages it links, read between 17 December 2026 and 2 January 2027. PromptQuorum did not run these apps, so it makes no claim about how exact their readings are.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Watching only GPU percent.** Memory use and memory bandwidth can limit a model while the GPU looks idle.',
      '**Forgetting loaded models.** A model can stay in memory after you stop chatting.',
      '**Loading a model that barely fits.** Leave room for the context and for the operating system.',
      '**Putting a server panel on the open internet.** Restrict access first. This page is general information, not security advice.',
    ],
  },
  faq: {
    title: 'FAQ',
    faqs: [
      { q: 'Do I need a monitor to run a local model?', a: 'No. A monitor helps you see why a model is slow or does not fit, and which program holds memory.' },
      { q: 'What about Windows?', a: 'The picks here are for Macs and Linux servers. SiliconScope’s agent can also report from a Windows PC with fewer readings, according to its documentation.' },
      { q: 'Are these apps free?', a: 'SiliconScope is listed as free. LLM Radar and 1Panel are listed as freemium, with paid features beside free monitoring.' },
      { q: 'Does a monitor contain an AI model?', a: 'SiliconScope and LLM Radar watch models that other apps run. 1Panel installs and manages programs such as Ollama that run them.' },
      { q: 'How much memory does a model need?', a: 'It depends on the model size and its quantization. A monitor shows what a loaded model takes on your machine.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the apps on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each app’s review and the maker pages linked in its pick, read between 17 December 2026 and 2 January 2027.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Local LLM run and serve tools compared](/power-local-llm/local-llm-run-serve-compared): the programs whose load you watch.',
      '[Best local inference engines](/power-local-llm/best-local-inference-engines): what runs the model.',
      '[Local AI app directory](/directory): more local AI tools.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['GPU monitoring', 'Local LLM', 'VRAM'],
  labels: mac.copy.en.labels,
}

export const spec: ListSpec = {
  slug: 'best-local-llm-gpu-monitoring-apps',
  theme: 'Overview & Reference',
  publishDate: '2027-01-02',
  nextRefreshDue: '2027-07-02',
  hero: true,
  roundup: { cats: ['gpu-monitoring'] },
  guideSlug: 'local-llm-run-serve-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
