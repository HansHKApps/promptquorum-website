// Local AI App Directory — Hyperlink (Nexa AI) (layer: assistant)
// Added from apps-to-add.md Section B (Hans sign-off 2026-09-05).
// DRAFT — enrichment fields ('TODO'/null) are unverified and pending human review.
//
// Source doc's concern was "parent company status ambiguous after Qualcomm absorption": Qualcomm
// acquired Nexa AI in 2026. Looked up 2026-12-13: hyperlink.nexa.ai does not resolve, nexa.ai redirects
// to Qualcomm AI Hub, the old installer links refuse access and the Microsoft Store catalog reports the
// product as not available. Last release 1.1.1 (2025-12-12, archived official changelog). No official
// shutdown notice found. stars stays null — closed source, no public repo.

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'hyperlink-nexa',
  name: 'Hyperlink (Nexa AI)',
  categories: ['local-search'],
  interfaces: ['desktop'],
  locality: 'local',
  platforms: ['mac', 'win'],
  worksWith: null,
  engine: 'builtin',
  license: 'Proprietary',
  price: 'free',
  hardware: { ramGb: 16, vramGb: 8, cpuOnly: false }, // per Nexa AI's own published tiers (blogs.nvidia.com/blog/rtx-ai-garage-nexa-hyperlink-local-agent and product listings): Apple Silicon Mac needs 16GB RAM, Windows w/ NVIDIA or AMD discrete GPU needs 8GB VRAM, Windows w/ AMD Ryzen AI (no discrete GPU) needs 32GB RAM — figures shown are the lower/more common discrete-GPU tier, verified 2026-09-13
  stars: null, // closed source, no public repo
  addedDate: '2026-09-05',
  status: 'listed',
  uses: ['docs', 'chat'],
  url: 'www.producthunt.com/products/hyperlink-by-nexa-ai', // official site offline since 2026
  tagline: {
    en: 'On-device AI assistant that searches and answers questions across your local files — acquired by Qualcomm in 2026',
    de: 'On-Device-KI-Assistent, der lokale Dateien durchsucht und Fragen dazu beantwortet – 2026 von Qualcomm übernommen',
    fr: 'Assistant IA sur l\'appareil qui recherche et répond à des questions sur vos fichiers locaux — racheté par Qualcomm en 2026',
    ja: 'ローカルファイルを検索して質問に回答するオンデバイスAIアシスタント — 2026年にQualcommが買収',
    zh: '在设备端搜索并回答本地文件相关问题的AI助手——2026年被高通收购',
    es: 'Asistente de IA en el dispositivo que busca y responde preguntas sobre tus archivos locales, adquirido por Qualcomm en 2026',
    pt: 'Assistente de IA no dispositivo que pesquisa e responde perguntas sobre seus arquivos locais — adquirida pela Qualcomm em 2026',
    ar: 'مساعد ذكاء اصطناعي على الجهاز يبحث في ملفاتك المحلية ويجيب عن الأسئلة المتعلقة بها — استحوذت عليه Qualcomm عام 2026',
    ko: '로컬 파일을 검색하고 질문에 답하는 온디바이스 AI 어시스턴트 — 2026년 Qualcomm에 인수됨',
  },
  lastVerifiedDate: null, // TODO: not yet founder-verified
  compare: { localLlm: true, privateDocs: true, citations: true }, // verified against the PromptQuorum review article and tile sources on 2026-12-26; missing key = not stated, never false
  reviewSlug: 'hyperlink-nexa-review',
  upstreamStatus: { state: 'delisted' },
  lastUpstreamUpdate: '2025-12-12', // Hyperlink 1.1.1, official changelog (archived copy), read 2026-12-13
  lastUpstreamUpdateSource: 'https://web.archive.org/web/20260313003751/https://hyperlink.nexa.ai/changelog',
}
