// Local AI App Directory — OpenMAIC (layer: self-hosted AI classroom generator)
// Added 2026-12-25 (owner's list). Official website open.maic.chat (project site and hosted version); repository THU-MAIC/OpenMAIC.
// Facts verified 2026-12-25 against the site, README, release v1.7.1 and repository security advisories. No compare segment for tutors.
// HQ: the website footer says it is built by the Tsinghua MAIC team (清华大学) -> CN.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'openmaic',
  name: 'OpenMAIC',
  categories: ['tutors-learning', 'education'],
  interfaces: ['web', 'cli'],
  locality: 'hybrid', // self-hosted app; model local via Ollama/Lemonade or cloud provider; hosted version also exists
  platforms: ['mac', 'win', 'linux', 'selfhosted'],
  worksWith: ['Ollama', 'Lemonade'],
  engine: 'external',
  license: 'MIT',
  price: 'free',
  hardware: { ramGb: null, vramGb: null, cpuOnly: null, variesByModel: true },
  stars: 49120,
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['chat', 'docs'],
  url: 'open.maic.chat',
  storeLinks: {
    web: 'https://open.maic.chat',
    github: 'https://github.com/THU-MAIC/OpenMAIC',
  },
  installEffort: 'terminal-setup',
  installEvidence: 'README Quick Start: Node.js >= 24 + pnpm >= 10 (git clone, pnpm install, .env.local, pnpm dev) or docker compose up --build; checked 2026-12-25',
  hqCountry: 'CN',
  hqCountrySource: 'https://open.maic.chat',
  tagline: {
    en: 'Self-hostable AI classroom: turns a topic or document into slides, quizzes and discussions led by AI teachers',
    de: 'Selbst hostbarer KI-Unterricht: macht aus Thema oder Dokument Folien, Quiz und Diskussionen mit KI-Lehrern',
    fr: 'Classe IA auto-hébergeable : transforme un sujet ou document en diapos, quiz et débats menés par des professeurs IA',
    ja: 'テーマや資料からAIの先生がスライド、クイズ、討論を進める、自分で設置できるAI教室',
    zh: '可自托管的 AI 课堂：把主题或文档变成由 AI 教师主持的幻灯片、测验和讨论',
    es: 'Aula de IA autoalojable: convierte un tema o documento en diapositivas, cuestionarios y debates con profesores de IA',
    pt: 'Sala de aula com IA auto-hospedável: transforma tema ou documento em slides, quizzes e debates com professores de IA',
    ar: 'فصل ذكاء اصطناعي ذاتي الاستضافة يحوّل موضوعا أو مستندا إلى شرائح واختبارات ونقاشات يقودها معلمون من AI',
    ko: '주제나 문서를 AI 교사가 이끄는 슬라이드, 퀴즈, 토론으로 바꾸는 자체 호스팅 AI 교실',
  },
  reviewSlug: 'openmaic-review',
  pqReview: { date: '2026-12-25', version: '1.7.1', versionSourceUrl: 'https://github.com/THU-MAIC/OpenMAIC/releases/tag/v1.7.1' },
  verdict: 'Best for teachers and developers who can run Node.js or Docker and want AI-led lessons from their own topics; setup is technical and a shared server needs an access code and prompt updates.',
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-12-25', // commit on main 2026-12-25; release v1.7.1 published 2026-12-22 -> NOT stale
  lastUpstreamUpdateSource: 'https://github.com/THU-MAIC/OpenMAIC/commits/main',
}
