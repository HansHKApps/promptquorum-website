// Local AI App Directory — ChainForge (layer: visual prompt testing and model comparison on your computer; MIT; cloud APIs or local models through Ollama).
// Added 2026-12-25 from the owner's request. Review: chainforge-review. No maker outreach; no founder-review badge; not hands-on tested.
// Sources read 2026-12-25: chainforge.ai, chainforge.ai/docs, github.com/ianarawjo/ChainForge (README, packager/README, docker/README, LICENSE, releases, commits), pypi.org/project/chainforge.
// Notes:
// - Locality 'hybrid': the server and saved flows run on the user's computer; models are cloud providers or a local Ollama / OpenAI-compatible endpoint.
// - Install: pip install chainforge, then chainforge serve -> 'one-command' (Python 3.10+ needed). The Mac menu-bar app is built by the user.
// - Care: README says it can run Python code; packager README says it has no login. Secure (encrypted) mode is off by default.
// - HQ flag: NOT set (no company, imprint or privacy page found; individual creator).
// - Last upstream update: 2026-10-29 (PyPI 0.3.7.8 and newest commits on main) -> stale warning OFF.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'chainforge',
  name: 'ChainForge',
  categories: ['prompt-tooling-evals', 'evaluation-benchmarking'],
  interfaces: ['web'], // local server on localhost:8000, used in the browser
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux', 'selfhosted'], // pip package and Docker images
  worksWith: ['Ollama', 'OpenAI API', 'Anthropic', 'Google Gemini', 'DeepSeek', 'OpenRouter'], // README "Supported providers"
  engine: 'external', // small in-browser WebLLM models are downloaded on demand, none bundled
  license: 'MIT',
  price: 'free', // MIT code; cloud API cost is the user's
  hardware: null, // no figure published; depends on the model chosen
  stars: 3051, // GitHub API, 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build'],
  url: 'chainforge.ai',
  storeLinks: { web: 'https://chainforge.ai', github: 'https://github.com/ianarawjo/ChainForge' },
  installEffort: 'one-command',
  installEvidence: 'README: "pip install chainforge" then "chainforge serve" (Python 3.10 or higher); checked 2026-12-25 (not run)',
  lastUpstreamUpdate: '2026-10-29',
  lastUpstreamUpdateSource: 'https://pypi.org/project/chainforge/',
  pqReview: { date: '2026-12-25', version: '0.3.7.8', versionSourceUrl: 'https://pypi.org/project/chainforge/' },
  tagline: {
    en: 'Open-source visual environment to compare prompts and models and score the answers; runs on your computer with cloud APIs or Ollama',
    de: 'Quelloffene visuelle Umgebung zum Vergleichen von Prompts und Modellen mit Bewertung; läuft auf dem eigenen Rechner mit Cloud-APIs oder Ollama',
    fr: "Environnement visuel open source pour comparer prompts et modèles et noter les réponses ; sur votre ordinateur, avec des API cloud ou Ollama",
    es: 'Entorno visual de código abierto para comparar prompts y modelos y puntuar respuestas; en tu equipo, con API en la nube u Ollama',
    pt: 'Ambiente visual de código aberto para comparar prompts e modelos e pontuar respostas; roda no seu computador com APIs na nuvem ou Ollama',
    ja: 'プロンプトとモデルを比較して回答を採点するオープンソースのビジュアル環境。自分のPCで動き、クラウドAPIかOllamaを使う',
    zh: '开源可视化环境，用于比较提示词与模型并为回答打分；在本机运行，可接云端API或Ollama',
    ar: 'بيئة مرئية مفتوحة المصدر لمقارنة البرومبتات والنماذج وتقييم الإجابات؛ تعمل على حاسوبك مع واجهات سحابية أو Ollama',
    ko: '프롬프트와 모델을 비교하고 답변을 채점하는 오픈소스 시각 환경. 내 PC에서 실행하며 클라우드 API나 Ollama를 사용',
  },
  compare: { localLlm: true, ollama: true, evaluations: true, dockerDeploy: true }, // verified against the PromptQuorum review article and tile sources on 2026-12-26; missing key = not stated, never false
  reviewSlug: 'chainforge-review',
  lastVerifiedDate: '2026-12-25',
}
