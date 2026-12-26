// Local AI App Directory — BambooAI (layer: AI data analysis workbench; an analyst model writes and runs Python in a persistent kernel, records every cell and replays cited numbers; bring-your-own model, Ollama and vLLM supported).
// Added 2026-12-23 from the owner's pasted 50-app list (wave 4). No maker outreach; no founder-review badge; not hands-on tested. Review: bambooai-review.
// Facts read 2026-12-23 from github.com/pgalko/BambooAI (README of v2.11.0; GitHub API: MIT, 861 stars, last push 2026-12-21), PyPI (bambooai 2.11.0 uploaded 2026-12-09) and bambooai.org (home page text:
// "Open source, MIT licence", "Free to try on open models, with 20 queries a month. Stronger models and more computing power are pay as you go.").
// Install: README "pip install bambooai" then "bambooai serve"; needs Python 3.11+ and Docker (code executor) or --compute local (no container isolation); first start builds the executor image.
// Models: default `cost` preset needs an OpenRouter key; `performance` and `max` also an Anthropic key; seats can use Ollama (REMOTE_OLLAMA, context >= 32,768 advised) or vLLM (README-tested setup: one 48 GB GPU).
// README: "When using remote models, requests may include dataset descriptions, code and outputs. Local execution is not the same as local inference."
// NAME NOTE: BambooAI 1.x was a Python library (pip install "bambooai<2"); version 2 replaced it with this workbench.
// HQ: NOT SET. bambooai.org and bambooai.io have no privacy policy, terms or about page (404); the site footer says "Built in public by Palo Galko" (individual maintainer), README contact palo@bambooai.io. No company, address or governing law found.
// Last upstream update: 2026-12-21 (last push on the default branch; release 2.11.0 on 2026-12-09) -> NOT stale (3-month rule).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'bambooai',
  name: 'BambooAI',
  categories: ['chat-with-data', 'autonomous-agents'],
  interfaces: ['web', 'cli'], // browser UI served locally by `bambooai serve` (127.0.0.1:5001); CLI commands serve/init/where/run
  locality: 'hybrid', // app and code execution run on the user's machine; default model presets call cloud providers, Ollama/vLLM seats keep model requests local
  platforms: ['mac', 'win', 'linux', 'selfhosted', 'web'], // README: Docker Desktop on macOS and Windows, Docker Engine on Linux; hosted version at bambooai.org
  worksWith: ['Ollama', 'vLLM', 'OpenRouter', 'Docker', 'Python', 'Intervals.icu'],
  engine: 'external', // no built-in inference engine; models come from providers, Ollama or vLLM
  license: 'MIT', // README / GitHub API
  price: 'freemium', // self-hosted app free (MIT); hosted bambooai.org: free to try on open models (20 queries a month), stronger models and compute pay as you go (site)
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true }, // no requirement stated; README's tested vLLM setup uses one 48 GB GPU
  stars: 861, // GitHub API, 2026-12-23
  addedDate: '2026-12-23',
  status: 'listed',
  uses: ['agent', 'code'],
  url: 'bambooai.org',
  storeLinks: { web: 'https://bambooai.org', github: 'https://github.com/pgalko/BambooAI' },
  installEffort: 'one-command',
  installEvidence: 'README Installation: Python 3.11+ with Docker running, then "pip install bambooai" and "bambooai serve" (first start builds the executor image, several minutes); add a provider key to ~/bambooai/.env. No GitHub Releases installers; PyPI 2.11.0 (uploaded 2026-12-09). checked 2026-12-23',
  lastUpstreamUpdate: '2026-12-21',
  lastUpstreamUpdateSource: 'https://github.com/pgalko/BambooAI',
  pqReview: { date: '2026-12-23', version: '2.11.0', versionSourceUrl: 'https://pypi.org/project/bambooai/2.11.0/' },
  // compare (autonomous-agents segment): localLlm + ollama true <- README Configuration "Ollama" and "vLLM" (seat provider can be ollama or vllm);
  // codeExecution true <- README "Where the Code Runs" (analysis cells run in a persistent Python kernel); sandbox true <- README: Python executes in an isolated Docker container by default.
  // webBrowsing, memory omitted: web search runs through a search-model seat (not browsing) and saved-analysis memory was not assessed ("—", never "no").
  compare: { localLlm: true, ollama: true, codeExecution: true, sandbox: true, naturalQuery: true, dataFiles: true },
  tagline: {"en":"Open-source AI data analysis workbench where an analyst model writes and runs Python, records every step and replays its numbers; Ollama and vLLM models are supported","de":"Quelloffene KI-Umgebung für Datenanalyse, in der ein Analyst-Modell Python schreibt und ausführt, jeden Schritt festhält und seine Zahlen wiederholt; Ollama- und vLLM-Modelle werden unterstützt","fr":"Atelier open source d’analyse de données par IA où un modèle analyste écrit et exécute du Python, consigne chaque étape et rejoue ses chiffres ; modèles Ollama et vLLM pris en charge","ja":"アナリストのモデルがPythonを書いて実行し、各ステップを記録して数値を再実行で検証する、オープンソースのAIデータ分析ワークベンチ。OllamaとvLLMのモデルに対応","zh":"开源 AI 数据分析工作台，分析师模型编写并运行 Python、记录每一步并重放其数字；支持 Ollama 和 vLLM 模型","es":"Banco de trabajo de código abierto para analizar datos con IA, en el que un modelo analista escribe y ejecuta Python, registra cada paso y repite sus cifras; admite modelos de Ollama y vLLM","pt":"Bancada de código aberto para análise de dados com IA, em que um modelo analista escreve e executa Python, registra cada passo e repete seus números; aceita modelos do Ollama e do vLLM","ar":"منصة مفتوحة المصدر لتحليل البيانات بالذكاء الاصطناعي، يكتب فيها نموذج محلل شيفرة Python وينفّذها ويسجّل كل خطوة ويعيد تشغيل أرقامه؛ تدعم نماذج Ollama وvLLM","ko":"분석가 모델이 Python을 작성해 실행하고 모든 단계를 기록하며 수치를 다시 실행해 검증하는 오픈소스 AI 데이터 분석 워크벤치로, Ollama와 vLLM 모델을 지원합니다"},
  verdict: 'Best for analysts and developers who want to see and rerun every step behind an AI-generated number and can handle Python, Docker and a model provider or local model server; limited by default presets that send data to cloud providers, a Docker and provider-key setup, a local-process mode without container isolation, no privacy policy found for the hosted version, and no hands-on test by PromptQuorum.',
  reviewSlug: 'bambooai-review',
  lastVerifiedDate: '2026-12-23',
}
