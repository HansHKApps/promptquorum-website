// SkillSpector — NVIDIA's security scanner for AI agent skills.
// Read 2026-12-25 (no hands-on test): docs.nvidia.com/skills/scanning-agent-skills, GitHub NVIDIA/SkillSpector
// (Apache-2.0; release v2.14.0 of 2026-12-15; latest code commit 2026-12-17). Default scan uses an LLM provider
// (nv_build) unless --no-llm or another provider such as ollama is set. HQ: NVIDIA privacy policy.
import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'skillspector',
  name: 'SkillSpector',
  categories: ['guardrails', 'mcp-servers-skills'],
  interfaces: ['cli', 'library'],
  locality: 'hybrid',
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'vLLM', 'llama.cpp'],
  engine: 'external',
  license: 'Apache-2.0',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: true, variesByModel: true },
  stars: 30614,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['build'],
  url: 'docs.nvidia.com/skills/scanning-agent-skills',
  storeLinks: { web: 'https://docs.nvidia.com/skills/scanning-agent-skills', github: 'https://github.com/NVIDIA/SkillSpector' },
  installEffort: 'one-command',
  installEvidence: 'https://github.com/NVIDIA/SkillSpector#readme',
  hqCountry: 'US',
  hqCountrySource: 'https://www.nvidia.com/en-us/about-nvidia/privacy-policy/',
  pqReview: { date: '2026-12-25', version: '2.14.0', versionSourceUrl: 'https://github.com/NVIDIA/SkillSpector/releases/tag/v2.14.0' },
  verdict: 'A free first filter for third-party agent skills; choose the provider or use --no-llm before scanning private files.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { ollama: true, cliTool: true, promptInjection: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-17',
  lastUpstreamUpdateSource: 'https://github.com/NVIDIA/SkillSpector/commits/main',
  tagline: {
    en: 'NVIDIA’s scanner that checks AI agent skills for risks before you install them',
    de: 'NVIDIAs Scanner, der Skills für KI-Agenten vor der Installation auf Risiken prüft',
    fr: 'Le scanner de NVIDIA qui contrôle les skills d’agents IA avant leur installation',
    es: 'El escáner de NVIDIA que revisa skills de agentes de IA antes de instalarlas',
    pt: 'O scanner da NVIDIA que confere skills de agentes de IA antes da instalação',
    ja: 'AIエージェントのスキルを導入前に検査するNVIDIAのスキャナー',
    zh: 'NVIDIA 推出的扫描器，安装前检查 AI 智能体技能风险',
    ar: 'ماسح من NVIDIA يفحص مهارات وكلاء الذكاء الاصطناعي قبل تثبيتها',
    ko: 'AI 에이전트 스킬을 설치 전에 검사하는 NVIDIA의 스캐너',
  },
  reviewSlug: 'skillspector-review',
}
