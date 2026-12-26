// Local AI App Directory — Mirobody by Theta Health (layer: self-hosted personal health record with agent + MCP)
// Added 2026-12-25. Facts verified 2026-12-25 against mirobody.ai, github.com/thetahealth/mirobody (README, LICENSE, docs/local-models.md,
// SECURITY.md, releases, default-branch commits, GitHub API), docs.mirobody.ai/en/self-host and the Theta Health privacy policy
// (thetahealth.ai/protocol-privacy.html, updated 2026-12-14: Theta Health, Inc., data stored in Oregon, US).
// Latest release 1.6.6 (2026-12-17); newest default-branch commit 2026-12-25 (fix merges). Health data: neutral wording, not medical advice.
// No compare block: health-wellness and mcp-servers-skills have no comparison segment. No hands-on testing by PromptQuorum.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'mirobody',
  name: 'Mirobody',
  categories: ['health-wellness', 'mcp-servers-skills'],
  interfaces: ['web', 'cli', 'library'],
  locality: 'hybrid', // README: default quick start uses a cloud model key; llama.cpp profile runs fully on the machine
  platforms: ['mac', 'win', 'linux', 'selfhosted'], // Docker Compose; Windows via WSL 2; native script for Debian/Ubuntu
  worksWith: ['llama.cpp', 'Docker', 'OpenRouter', 'OpenAI', 'Claude Code', 'Codex', 'Cursor', 'Garmin', 'Oura', 'Whoop', 'Apple Health'],
  engine: 'external', // llama.cpp server (bundled as a Compose service) or a cloud API
  license: 'Apache 2.0',
  price: 'free', // open-source edition; Theta is a separate hosted product
  hardware: { ramGb: 16, vramGb: null, cpuOnly: true }, // docs/local-models.md: small size 16 GB RAM, no GPU required
  stars: 2027, // GitHub API read 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs', 'chat', 'agent'],
  url: 'mirobody.ai',
  storeLinks: {
    web: 'https://mirobody.ai',
    github: 'https://github.com/thetahealth/mirobody',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'README checked 2026-12-25: git clone + ./deploy.sh (Docker Compose), or docker run ... mirobody init then docker compose up; no desktop installer in releases (wheel and sdist only)',
  mcpSupport: true,
  tagline: {
    en: 'Open-source (Apache 2.0) self-hosted health record from lab reports, wearables and genetic files, with a local llama.cpp option; not medical advice',
    de: 'Quelloffene (Apache 2.0), selbst gehostete Gesundheitsakte aus Laborberichten, Wearables und Gendateien, mit lokaler llama.cpp-Option; keine medizinische Beratung',
    fr: 'Dossier de santé auto-hébergé open source (Apache 2.0) à partir d’analyses, d’objets connectés et de fichiers génétiques, avec option locale llama.cpp ; pas un avis médical',
    ja: '検査結果・ウェアラブル・遺伝子ファイルをまとめる自己ホスト型の健康記録（Apache 2.0）。llama.cppでローカル実行可能。医療上の助言ではありません',
    zh: '开源（Apache 2.0）自托管健康档案，整合化验单、可穿戴设备和基因文件，可用 llama.cpp 本地运行；不构成医疗建议',
    es: 'Historial de salud autoalojado de código abierto (Apache 2.0) a partir de analíticas, wearables y archivos genéticos, con opción local llama.cpp; no es consejo médico',
    pt: 'Registro de saúde auto-hospedado de código aberto (Apache 2.0) com exames, wearables e arquivos genéticos, com opção local via llama.cpp; não é orientação médica',
    ar: 'سجل صحي مفتوح المصدر (Apache 2.0) تستضيفه بنفسك من تقارير المختبر والأجهزة والملفات الجينية، مع خيار llama.cpp المحلي؛ ليس نصيحة طبية',
    ko: '검사 결과·웨어러블·유전자 파일을 모으는 오픈소스(Apache 2.0) 셀프 호스팅 건강 기록으로 llama.cpp 로컬 실행을 지원합니다. 의학적 조언이 아닙니다',
  },
  hqCountry: 'US',
  hqCountrySource: 'https://thetahealth.ai/protocol-privacy.html',
  reviewSlug: 'mirobody-review',
  pqReview: {
    date: '2026-12-25',
    version: '1.6.6',
    versionSourceUrl: 'https://github.com/thetahealth/mirobody/releases',
  },
  verdict: 'Best for people who want to keep a personal or family health record on their own hardware and can run Docker; limited by a terminal setup, a cloud default in the quick start and no at-rest encryption yet for readings and genotypes. Not medical advice; accuracy not tested by PromptQuorum.',
  // Comparison attributes from the tile and the review, read 2026-12-26 (a missing key = not stated, never false).
  compare: { webUi: true, cliTool: true, dockerDeploy: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25', // newest default-branch commit; release 1.6.6 2026-12-17
  lastUpstreamUpdateSource: 'https://github.com/thetahealth/mirobody/commits/main',
}
