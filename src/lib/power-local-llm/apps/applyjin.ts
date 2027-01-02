// Local AI App Directory — ApplyJin (shamiquekhan/ApplyJin), self-run job application assistant: resume tailoring and cover letters.
// Added 2027-01-02 at the owner's request. No maker outreach — independent PromptQuorum entry; no founder badge.
// Facts read 2027-01-02 from the repository (README, docs/, config/llm_config.example.yml, source code) and GitHub API. Not installed or run.
// Local generation gate: config/llm_config.example.yml ships an Ollama entry (ollama/llama3.1) and a vLLM entry; utils/llm_router.py skips cloud entries without a key.
// Licence CC BY-NC 4.0: source-available, non-commercial, NOT open source.
// No releases or tags; version 0.1.0 from pyproject.toml.
// HQ: no privacy policy or imprint found; maker's GitHub profile names a town but no country -> hqCountry unset.
// Menu languages: no official statement -> unset.
// smallestLlm: llama3.1 is the smallest model the shipped configuration names. The repo also holds a vLLM speed benchmark with Qwen2.5-0.5B-Instruct (not a usability statement).
// Last upstream update: last commit 2026-10-05 UTC (GitHub pushed_at); the 90-day 'quiet' warning starts 2027-01-04 unless a newer commit is verified.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'applyjin',
  name: 'ApplyJin',
  categories: ['writing-email'],
  interfaces: ['web', 'cli'],
  locality: 'hybrid', // local generation with Ollama or vLLM; the shipped chain lists Gemini first when a key is set; job search contacts job boards
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['Ollama', 'vLLM', 'Google Gemini', 'Groq', 'OpenRouter', 'OpenAI', 'NVIDIA NIM', 'Docker'],
  engine: 'external',
  license: 'CC BY-NC 4.0 (source-available)',
  price: 'free', // free for non-commercial use; commercial use needs a separate licence from the author
  hardware: null,
  stars: 1, // GitHub API, 2027-01-02
  addedDate: '2027-01-02',
  status: 'listed',
  uses: ['docs', 'agent'],
  url: 'apply-jin.vercel.app',
  storeLinks: {
    web: 'https://apply-jin.vercel.app',
    github: 'https://github.com/shamiquekhan/ApplyJin',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'README "Quickstart": git clone, Python venv, pip install, Playwright browser, applyjin serve, plus npm for the frontend; GitHub has no releases; checked 2027-01-02 (not run)',
  tagline: {
    en: 'Job application assistant you run yourself: tailors resumes and drafts cover letters with Ollama or a cloud model; free for non-commercial use',
    de: 'Bewerbungsassistent zum Selbstbetreiben: passt Lebensläufe an und entwirft Anschreiben mit Ollama oder Cloud-Modell; nur nichtkommerziell frei',
    fr: 'Assistant de candidature à héberger soi-même : adapte le CV et rédige des lettres avec Ollama ou un modèle cloud ; usage non commercial',
    es: 'Asistente de candidaturas que ejecutas tú: adapta el currículum y redacta cartas con Ollama o un modelo en la nube; solo uso no comercial',
    pt: 'Assistente de candidaturas que você mesmo executa: adapta o currículo e redige cartas com Ollama ou nuvem; uso não comercial',
    ja: '自分で動かす応募支援ツール。Ollamaやクラウドのモデルで職務経歴書を調整し、カバーレターを下書き（非商用は無料）',
    zh: '自行运行的求职助手：用 Ollama 或云端模型定制简历、起草求职信；仅限非商业免费使用',
    ar: 'مساعد طلبات توظيف تشغّله بنفسك: يكيّف السيرة ويصوغ خطابات التقديم عبر Ollama أو نموذج سحابي؛ مجاني لغير الأغراض التجارية',
    ko: '직접 실행하는 입사 지원 도우미: Ollama나 클라우드 모델로 이력서를 맞추고 자기소개서 초안 작성(비상업용 무료)',
  },
  reviewSlug: 'applyjin-review',
  pqReview: {
    date: '2027-01-02',
    version: '0.1.0',
    versionSourceUrl: 'https://github.com/shamiquekhan/ApplyJin/blob/main/pyproject.toml',
  },
  compare: { resumeBuilder: true, emailTools: true, ollama: true, customEndpoint: true, mcp: false, documentEditor: false },
  verdict: 'Best for non-commercial job seekers who are comfortable with Python and a terminal and want tailoring on their own machine; remove cloud keys for local-only use and review every line and form before sending.',
  smallestLlm: { basis: 'smallest-named', model: 'llama3.1', externalServers: ['Ollama', 'vLLM'], sourceUrl: 'https://github.com/shamiquekhan/ApplyJin/blob/main/config/llm_config.example.yml', readDate: '2027-01-02' },
  lastVerifiedDate: '2027-01-02',
  lastUpstreamUpdate: '2026-10-05',
  lastUpstreamUpdateSource: 'https://github.com/shamiquekhan/ApplyJin/commits/main',
}
