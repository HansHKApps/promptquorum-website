// Local AI App Directory — Frigate (layer: NVR / security cameras)
// Added 2026-12-18. Facts from the GitHub repo, docs.frigate.video (hardware, genai_config, network_requirements) and frigate.video/plus, read 2026-12-18; no hands-on testing.
// hybrid: detection is local computer vision; the LLM is optional (local Ollama/llama.cpp or cloud providers). hqCountry unset: Frigate, Inc. names no country.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'frigate',
  name: 'Frigate',
  categories: ['security-cameras-nvr', 'smart-home-ai'],
  interfaces: ['web'],
  locality: 'hybrid',
  platforms: ['linux', 'mac'], // Docker; Apple Silicon listed in install docs, Windows not officially supported
  worksWith: ['Home Assistant', 'Ollama'],
  engine: 'builtin',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true },
  stars: 38732, // GitHub API, 2026-12-18
  addedDate: '2026-12-18',
  status: 'listed',
  uses: ['agent', 'serve'],
  url: 'frigate.video',
  storeLinks: { web: 'https://frigate.video', github: 'https://github.com/blakeblackshear/frigate' },
  installEffort: 'terminal-setup',
  installEvidence: 'docs.frigate.video/frigate/installation: Docker Compose recommended. checked 2026-12-18',
  lastUpstreamUpdate: '2026-12-18',
  lastUpstreamUpdateSource: 'https://github.com/blakeblackshear/frigate',
  pqReview: { date: '2026-12-18', version: 'v0.18.4', versionSourceUrl: 'https://github.com/blakeblackshear/frigate/releases' },
  tagline: {"en":"Self-hosted NVR with local object detection for IP cameras; optional event descriptions from a local LLM","de":"Selbst gehosteter NVR mit lokaler Objekterkennung; optionale Ereignisbeschreibungen durch ein lokales LLM","fr":"NVR auto-hébergé avec détection d’objets locale ; descriptions optionnelles par un LLM local","ja":"物体検知をローカルで行うセルフホストNVR。任意でローカルLLMがイベントを説明","zh":"本地目标检测的自托管监控录像系统；可选本地大模型描述事件","es":"NVR autoalojado con detección de objetos local; descripciones opcionales con un LLM local","pt":"NVR auto-hospedado com detecção local de objetos; descrições opcionais por um LLM local","ar":"مسجل كاميرات تستضيفه بنفسك بكشف محلي للأجسام ووصف اختياري بنموذج LLM محلي","ko":"IP 카메라의 객체를 로컬에서 감지하는 자체 호스팅 NVR. 선택적으로 로컬 LLM이 이벤트 설명"},
  reviewSlug: 'frigate-review',
  // Topic comparison attributes from the official site, README or store listing, read 2026-12-25 (a missing key = not stated, never false).
  compare: { objectDetection: true, recording: true, aiSummaries: true, localLlm: true, homeAssistant: true },
  lastVerifiedDate: '2026-12-18',
}
