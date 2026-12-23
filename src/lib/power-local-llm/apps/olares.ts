// Local AI App Directory — Olares (layer: open-source personal cloud OS on Kubernetes for a Linux machine you own, with a local AI stack: Lares assistant, Router AI gateway, llama.cpp / Ollama / vLLM / SGLang / Strata / Basalt engine apps from Olares Market).
// Added 2026-12-23 on an owner request (olares.com). This is Olares OS (github.com/beclab/Olares); the Olares One desktop hardware has its own page (olares-one-local-ai-review) and is not this tile.
// Facts read 2026-12-23 from the beclab/Olares README, olares.com docs (install via script / ISO / Docker Compose, Lares, Router, engine base apps), the Olares privacy policy and the GitHub API
// (AGPL-3.0; 5,431 stars; latest stable 1.12.8 published 2026-11-16, 1.12.9 pre-releases still published 2026-12-23, last push 2026-12-23).
// Install: README `curl -fsSL https://olares.sh | bash -` on Ubuntu 22.04-25.04 / Debian 12/13 (4 CPU cores, 8 GB RAM, 150 GB SSD), ISO image for a fresh x86-64 machine (docs: recommended), Docker Compose; activation needs the LarePass phone app and an Olares ID. PromptQuorum did not run the installer.
// GPU: optional, only NVIDIA Turing or newer (docs: install-olares). Privacy: the policy says content on your Olares device stays on the device and is not transmitted to or accessible by the company (attributed in the review, not verified).
// HQ: the privacy policy (https://www.olares.com/privacy, effective 2026-11-23) is issued by Bytefuture (HK) Limited with a mailing address in Kowloon, Hong Kong -> hqCountry HK.
// Category compare: hardware-edge categories have no compare segments, so no `compare` block. Not hands-on tested.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'olares',
  name: 'Olares',
  categories: ['workstation-appliance-software', 'kubernetes-cloud-native'],
  interfaces: ['web'],
  locality: 'hybrid', // models and files stay on your own machine per the vendor's policy; activation, reverse proxy / VPN and Olares Space use services run by Olares
  platforms: ['linux', 'selfhosted'], // ISO image, install script (Ubuntu / Debian) or Docker Compose; DGX Spark and Olares One have their own guides
  worksWith: ['llama.cpp', 'Ollama', 'vLLM', 'SGLang', 'OpenClaw', 'MCP'],
  engine: 'external', // engine apps (llama.cpp, Ollama, vLLM, SGLang, Strata, Basalt) are installed from Olares Market
  license: 'AGPL-3.0',
  price: 'free',
  hardware: { ramGb: 8, vramGb: null, cpuOnly: null, variesByModel: true }, // script install: 4 cores, 8 GB RAM, 150 GB SSD; GPU optional but most AI apps need one (NVIDIA Turing or newer)
  stars: 5431, // github.com/beclab/Olares, GitHub API 2026-12-23
  addedDate: '2026-12-23',
  status: 'listed',
  uses: ['agent', 'chat', 'serve'],
  url: 'olares.com',
  hqCountry: 'HK',
  hqCountrySource: 'https://www.olares.com/privacy',
  storeLinks: {
    web: 'https://www.olares.com',
    github: 'https://github.com/beclab/Olares',
  },
  installEffort: 'one-command',
  installOn: ['linux'],
  installEvidence: 'README and docs (read 2026-12-23): `curl -fsSL https://olares.sh | bash -` on Ubuntu 22.04-25.04 or Debian 12/13 with sudo (4 CPU cores, 8 GB RAM, 150 GB SSD; fails on an HDD); an ISO image is the recommended path for a fresh x86-64 machine and a Docker Compose guide exists. Setup ends with a Wizard URL and a one-time password; activation needs the LarePass phone app and an Olares ID, so it is not a single self-contained command. PromptQuorum did not run the installer.',
  mcpSupport: true,
  tagline: {
    en: 'Open-source personal cloud OS on Kubernetes for a Linux machine you own, with a Lares AI assistant, a Router gateway and llama.cpp, Ollama, vLLM or SGLang engine apps from its own app Market',
    de: 'Quelloffenes Personal-Cloud-OS auf Kubernetes für einen eigenen Linux-Rechner, mit KI-Assistent Lares, Router-Gateway und Engine-Apps für llama.cpp, Ollama, vLLM oder SGLang aus dem eigenen App-Market',
    fr: 'Système de cloud personnel open source sur Kubernetes pour une machine Linux que vous possédez, avec l\'assistant d\'IA Lares, la passerelle Router et des apps de moteur llama.cpp, Ollama, vLLM ou SGLang depuis son catalogue d\'apps',
    ja: '自分のLinuxマシンで動くKubernetesベースのオープンソース個人クラウドOS。AIアシスタントLares、ゲートウェイRouter、独自アプリマーケットからのllama.cpp・Ollama・vLLM・SGLangのエンジンアプリを備えます',
    zh: '运行在自有 Linux 机器上的开源个人云操作系统，基于 Kubernetes，带 AI 助手 Lares、Router 网关，以及来自自带应用市场的 llama.cpp、Ollama、vLLM、SGLang 引擎应用',
    es: 'Sistema operativo de nube personal de código abierto sobre Kubernetes para un equipo Linux propio, con el asistente de IA Lares, la pasarela Router y apps de motor llama.cpp, Ollama, vLLM o SGLang desde su tienda de apps',
    pt: 'Sistema operacional de nuvem pessoal de código aberto sobre Kubernetes para uma máquina Linux sua, com o assistente de IA Lares, o gateway Router e apps de motor llama.cpp, Ollama, vLLM ou SGLang da própria loja de apps',
    ar: 'نظام تشغيل سحابي شخصي مفتوح المصدر على Kubernetes لجهاز Linux تملكه، مع مساعد الذكاء الاصطناعي Lares وبوابة Router وتطبيقات محركات llama.cpp أو Ollama أو vLLM أو SGLang من متجر تطبيقاته',
    ko: '직접 가진 Linux 머신에서 동작하는 Kubernetes 기반 오픈소스 개인 클라우드 OS. AI 어시스턴트 Lares, 게이트웨이 Router, 자체 앱 마켓의 llama.cpp·Ollama·vLLM·SGLang 엔진 앱을 제공합니다',
  },
  reviewSlug: 'olares-review',
  pqReview: {
    date: '2026-12-23',
    version: '1.12.8',
    versionSourceUrl: 'https://github.com/beclab/Olares/releases/tag/1.12.8',
  },
  verdict: 'Best for home-lab users and small teams who can dedicate a Linux machine to a self-hosted cloud with a local AI assistant and accept a phone-based activation; it is a whole operating environment for NVIDIA-GPU Linux that releases often, its privacy statements come from the vendor, and PromptQuorum did not test it hands-on.',
  lastVerifiedDate: '2026-12-23',
  lastUpstreamUpdate: '2026-12-23', // GitHub API: last push 2026-12-23; latest stable 1.12.8 on 2026-11-16
  lastUpstreamUpdateSource: 'https://github.com/beclab/Olares',
}
