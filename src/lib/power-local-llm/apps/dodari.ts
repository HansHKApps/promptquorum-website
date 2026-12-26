// Dodari — open-source EPUB / PDF / TXT book translator with a local web interface.
// Sources read 2026-12-25: finpin.himion.com/dodari and /policy/termsOfService, github.com/vEduardovich/dodari (README, dodari.py, start
// scripts, release v2.1 of 2026-10-12, commits up to 2026-11-05). HQ: KR (terms of service, operator 희미한 주식회사). No hands-on testing.
// No compare block: the 'translation' segment uses a fixed tool list in compare-schema.ts.
import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'dodari',
  name: 'Dodari',
  categories: ['translation'],
  interfaces: ['web', 'plugin'],
  locality: 'hybrid', // local Gemma 4 (MLX / Ollama / vLLM) by default; optional Claude or Codex subscription engines
  platforms: ['mac', 'win', 'linux'],
  worksWith: ['Ollama', 'MLX', 'vLLM', 'Claude Code', 'Codex CLI'],
  engine: 'both',
  license: 'Apache-2.0',
  price: 'free', // subscription engines need a paid Claude or ChatGPT plan
  hardware: { ramGb: 8, vramGb: null, cpuOnly: true, variesByModel: true }, // README minimum; the Ubuntu script names a 24 GB GPU
  stars: 247, // GitHub API 2026-12-25
  addedDate: '2026-12-25',
  status: 'listed',
  uses: ['docs'],
  url: 'finpin.himion.com/dodari',
  storeLinks: { web: 'https://finpin.himion.com/dodari', github: 'https://github.com/vEduardovich/dodari' },
  installEffort: 'terminal-setup',
  installEvidence: 'ZIP or git clone, then start_windows.bat / sh start_mac.sh / sh start_ubuntu.sh; releases carry no installer assets; checked 2026-12-25',
  tagline: {
    en: 'Free, open-source translator for whole EPUB, PDF and TXT books with a local Gemma 4 model or your Claude or ChatGPT plan',
    de: 'Kostenloser Open-Source-Übersetzer für ganze EPUB-, PDF- und TXT-Bücher mit lokalem Gemma 4 oder Claude-/ChatGPT-Abo',
    fr: 'Traducteur gratuit et open source de livres EPUB, PDF et TXT, avec Gemma 4 en local ou votre offre Claude ou ChatGPT',
    es: 'Traductor gratuito y de código abierto de libros EPUB, PDF y TXT, con Gemma 4 local o tu plan de Claude o ChatGPT',
    pt: 'Tradutor gratuito e de código aberto de livros EPUB, PDF e TXT, com Gemma 4 local ou seu plano Claude ou ChatGPT',
    ja: 'EPUB・PDF・TXTの本を丸ごと翻訳する無料オープンソースツール。ローカルのGemma 4かClaude・ChatGPT契約を利用',
    zh: '免费开源的整本书翻译工具，支持EPUB、PDF和TXT，可用本地Gemma 4或Claude、ChatGPT订阅',
    ar: 'مترجم مجاني مفتوح المصدر لكتب EPUB وPDF وTXT كاملة بنموذج Gemma 4 محلي أو اشتراك Claude أو ChatGPT',
    ko: 'EPUB·PDF·TXT 책 전체를 번역하는 무료 오픈소스 도구. 로컬 Gemma 4 또는 Claude·ChatGPT 구독 사용',
  },
  reviewSlug: 'dodari-review',
  pqReview: { date: '2026-12-25', version: '2.1', versionSourceUrl: 'https://github.com/vEduardovich/dodari/releases/tag/v2.1' },
  verdict: 'Suits patient readers who translate whole books between its twelve listed languages; German, Spanish and Portuguese are not targets, the developer reports long run times, the install-with-AI route uses a subscription engine, and PromptQuorum did not test it.',
  compare: { localEngine: true, documents: true, ollama: true },
  lastVerifiedDate: '2026-12-25',
  lastUpstreamUpdate: '2026-11-05', // commit on main adding the translate plugin; release v2.1 is 2026-10-12
  lastUpstreamUpdateSource: 'https://github.com/vEduardovich/dodari/commits/main',
  hqCountry: 'KR',
  hqCountrySource: 'https://finpin.himion.com/policy/termsOfService',
}
