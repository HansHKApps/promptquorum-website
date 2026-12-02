// Banner pilot assignment: static, no per-visitor randomisation. Stratified-random (cluster x traffic tier), seed 20261108,
// from GSC 28 days to 2026-11-06. Keys are English paths; all 9 locale versions share the arm. offerIds are in page-offers.ts.
// PHASE 1 (until AFF_BANNER_PHASE2_START, config.ts): the 52 treated groups (A1 x 13, A3 x 14, B1 x 13, B3 x 12) and 20 matched controls,
// every treated group at AP2. PHASE 2 (from that day): the phase 1 groups plus the 2026-12-01 expansion (20 treated, 7 controls), every treated
// group at AP1 (no rotation). AFF_BANNER_GROUPS / AFF_BANNER_CONTROLS are the phase 2 lists; the phase 1 lists stay frozen so the
// numbers of each phase can be read separately (phases.ts picks the list of a day; Heisenberg 13.4 does the same).
// 2026-11-22: 7 pages that also sit in the promo pilot were removed from this pilot (promo pilot keeps them, owner decision).
// 2026-11-22: the uncensored creative-writing page (former solo stratum, B1) was removed from the affiliate programme at the owner's request.
// 2026-12-01: expansion drawn by scripts/assign-affiliate-banner-expansion.mjs (same seed; checked by the validator). Two controls moved to
// their current URLs (the -2026 addresses redirect; the cells of the 52 treated groups did not change).
// 2026-12-02: owner decision: all 20 drawn expansion pages stay treated, including two whose offer does not fit the topic
// (local-llm-voice-audio-compared, enterprise-gpu-server-buying-guide): see the known mismatches in docs/affiliate-banner-pilot.md.
// Totals: 72 treated (18 per cell), 27 controls. 2026-12-02: no further pages could be added: every other affiliate-regime page is in the promo pilot,
// is one of the excluded pages, or is not published (see scripts/data/aff-banner-expansion-2026-12-01.json).
import type { BannerCell } from './types'

export interface AssignmentEntry { cell: BannerCell; tier: 'high' | 'medium' | 'solo' }

/** Phase 1 treated groups (frozen). */
export const AFF_BANNER_GROUPS_PHASE1: Readonly<Record<string, AssignmentEntry>> = {
  '/balcony-solar/best-balcony-solar-microinverters': { cell: 'A1', tier: 'high' },
  '/local-llms/rtx-5090-vs-rtx-4090-local-llm': { cell: 'A1', tier: 'high' },
  '/power-local-llm/digitalocean-vs-aws-cloud-for-ai-companies': { cell: 'A1', tier: 'medium' },
  '/power-local-llm/local-llm-images-video-compared': { cell: 'A1', tier: 'medium' },
  '/power-local-llm/loci-ai-review-offline-local-ai': { cell: 'A1', tier: 'medium' },
  '/power-local-llm/rtx-3090-local-llm-buy-or-rent': { cell: 'A1', tier: 'high' },
  '/prompt-bites/best-gpu-local-llm-japan-price': { cell: 'A1', tier: 'medium' },
  '/prompt-bites/best-gpu-under-300-local-llm': { cell: 'A1', tier: 'high' },
  '/prompt-bites/best-npu-copilot-pc-local-llm': { cell: 'A1', tier: 'high' },
  '/prompt-bites/best-vpn-downloading-ai-models': { cell: 'A1', tier: 'medium' },
  '/prompt-bites/runpod-vs-vastai-pricing': { cell: 'A1', tier: 'medium' },
  '/smart-home/beelink-eq14-local-ai-review': { cell: 'A1', tier: 'medium' },
  '/smart-home/minisforum-um890-pro-local-ai-review': { cell: 'A1', tier: 'high' },
  '/balcony-solar/ecoflow-vs-anker-vs-zendure-balcony-solar': { cell: 'A3', tier: 'medium' },
  '/local-llms/best-gpu-for-llm-inference-under-500-2026': { cell: 'A3', tier: 'medium' },
  '/power-local-llm/best-ai-coding-tools-comparison-2026': { cell: 'A3', tier: 'high' },
  '/power-local-llm/elevenlabs-vs-local-tts-piper-xtts': { cell: 'A3', tier: 'medium' },
  '/power-local-llm/local-ai-video-generation-vs-cloud': { cell: 'A3', tier: 'high' },
  '/power-local-llm/locally-ai-review': { cell: 'A3', tier: 'high' },
  '/power-local-llm/wechat-bot-local-llm-personal-assistant-2026': { cell: 'A3', tier: 'medium' },
  '/prompt-bites/best-local-llm-32gb-unified-memory-mac': { cell: 'A3', tier: 'high' },
  '/prompt-bites/best-local-llm-macbook-air-no-egpu': { cell: 'A3', tier: 'high' },
  '/prompt-bites/cloud-gpu-cost-per-hour': { cell: 'A3', tier: 'medium' },
  '/prompt-bites/deepseek-r1-distill-vram-cheatsheet': { cell: 'A3', tier: 'medium' },
  '/prompt-bites/local-llm-raspberry-pi-5': { cell: 'A3', tier: 'high' },
  '/smart-home/beelink-ser8-local-ai-review': { cell: 'A3', tier: 'high' },
  '/smart-home/geekom-a9-max-local-ai-review': { cell: 'A3', tier: 'medium' },
  '/balcony-solar/bluetti-balcony-solar': { cell: 'B1', tier: 'medium' },
  '/local-llms/best-nas-storage-local-llm': { cell: 'B1', tier: 'medium' },
  '/power-local-llm/aquavoice-review': { cell: 'B1', tier: 'medium' },
  '/power-local-llm/best-rag-tools-for-business-documents-2026': { cell: 'B1', tier: 'medium' },
  '/power-local-llm/deepseek-offline-china-self-hosted-2026': { cell: 'B1', tier: 'high' },
  '/power-local-llm/local-llm-run-serve-compared': { cell: 'B1', tier: 'high' },
  '/prompt-bites/best-budget-ai-laptop-under-1000': { cell: 'B1', tier: 'high' },
  '/prompt-bites/best-intel-arc-gpu-local-llm': { cell: 'B1', tier: 'high' },
  '/prompt-bites/best-local-llm-obsidian-integration': { cell: 'B1', tier: 'medium' },
  '/prompt-bites/best-vpn-for-ai-development-china-2026': { cell: 'B1', tier: 'medium' },
  '/prompt-bites/mac-mini-m4-local-llm': { cell: 'B1', tier: 'high' },
  '/smart-home/best-mini-pc-home-assistant-local-ai': { cell: 'B1', tier: 'high' },
  '/smart-home/gmktec-g3-plus-local-ai-review': { cell: 'B1', tier: 'high' },
  '/balcony-solar/local-platforms-balcony-solar-home-assistant-alternatives': { cell: 'B3', tier: 'high' },
  '/local-llms/eu-cloud-gpu-gdpr-2026': { cell: 'B3', tier: 'medium' },
  '/power-local-llm/best-vpn-ai-privacy-local-llm-2026': { cell: 'B3', tier: 'medium' },
  '/power-local-llm/chatterbox-vs-elevenlabs': { cell: 'B3', tier: 'medium' },
  '/power-local-llm/kokoro-vs-elevenlabs': { cell: 'B3', tier: 'medium' },
  '/prompt-bites/best-local-llm-benchmarking-tool': { cell: 'B3', tier: 'high' },
  '/prompt-bites/best-rtx-4090-setup-70b-models': { cell: 'B3', tier: 'medium' },
  '/prompt-bites/cheapest-way-to-run-70b-model-locally': { cell: 'B3', tier: 'medium' },
  '/prompt-bites/m4-max-vs-m4-pro-local-llm': { cell: 'B3', tier: 'high' },
  '/prompt-bites/rtx-4060-vs-rtx-3060-12gb': { cell: 'B3', tier: 'medium' },
  '/smart-home/best-smart-home-hubs-2027': { cell: 'B3', tier: 'medium' },
  '/smart-home/best-zigbee-thread-dongles-2027': { cell: 'B3', tier: 'high' },
}

/** Expansion treated groups: banners start with phase 2. */
export const AFF_BANNER_EXPANSION_GROUPS: Readonly<Record<string, AssignmentEntry>> = {
  '/local-llms/enterprise-gpu-server-buying-guide': { cell: 'A1', tier: 'high' },
  '/power-local-llm/asus-mini-pc-local-ai': { cell: 'A1', tier: 'high' },
  '/prompt-bites/best-gpu-under-600-local-llm': { cell: 'A1', tier: 'high' },
  '/prompt-bites/best-local-llm-reasoning-ui': { cell: 'A1', tier: 'medium' },
  '/prompt-bites/fine-tuning-7b-model-locally-hardware': { cell: 'A1', tier: 'medium' },
  '/power-local-llm/vast-ai-review': { cell: 'A3', tier: 'high' },
  '/prompt-bites/best-gpu-under-1000-local-llm': { cell: 'A3', tier: 'medium' },
  '/prompt-bites/cursor-pro-vs-continue-dev': { cell: 'A3', tier: 'medium' },
  '/smart-home/best-energy-monitoring-smart-plugs-2027': { cell: 'A3', tier: 'high' },
  '/local-llms/local-llm-pc-build-1000': { cell: 'B1', tier: 'medium' },
  '/local-llms/local-llm-pc-build-2000': { cell: 'B1', tier: 'high' },
  '/power-local-llm/cursor-vs-windsurf-vs-copilot-cline': { cell: 'B1', tier: 'high' },
  '/power-local-llm/gpu-server-hosting-cudo-cherry-database-mart': { cell: 'B1', tier: 'medium' },
  '/power-local-llm/vultr-digitalocean-upcloud-gpu-cloud': { cell: 'B1', tier: 'medium' },
  '/local-llms/best-llm-fine-tuning-framework': { cell: 'B3', tier: 'high' },
  '/power-local-llm/local-llm-voice-audio-compared': { cell: 'B3', tier: 'high' },
  '/power-local-llm/novita-ai-review': { cell: 'B3', tier: 'medium' },
  '/prompt-bites/best-cloud-gpu-for-fine-tuning-under-1-per-hour': { cell: 'B3', tier: 'medium' },
  '/prompt-bites/best-gpu-local-llm-uae-price': { cell: 'B3', tier: 'medium' },
  '/prompt-bites/best-windows-laptop-local-llm-under-1500': { cell: 'B3', tier: 'high' },
}

/** Phase 2 treated groups: phase 1 plus the expansion. */
export const AFF_BANNER_GROUPS: Readonly<Record<string, AssignmentEntry>> = { ...AFF_BANNER_GROUPS_PHASE1, ...AFF_BANNER_EXPANSION_GROUPS }

/** Phase 1 matched controls (frozen): no banner. */
export const AFF_BANNER_CONTROLS_PHASE1: readonly string[] = [
  '/balcony-solar/best-balcony-solar-kits-2026',
  '/balcony-solar/jackery-balcony-solar',
  '/local-llms/data-residency-sovereign-ai-eu-gdpr-enterprise',
  '/local-llms/renting-gpu-cloud-vs-buying-on-prem-enterprise-ai',
  '/power-local-llm/backyard-ai-review-local-roleplay',
  '/power-local-llm/enterprise-llm-inference-servers-vllm-tgi-nim',
  '/power-local-llm/local-ai-image-generation-vs-cloud',
  '/power-local-llm/local-llm-chat-assistants-compared',
  '/power-local-llm/local-llm-code-development-compared',
  '/power-local-llm/qwen-local-deployment-complete-guide-2026',
  '/prompt-bites/best-egpu-ollama-macbook',
  '/prompt-bites/best-egpu-setup-for-macbook-local-llm-2026',
  '/prompt-bites/best-mini-pc-for-ollama-server-always-on',
  '/prompt-bites/best-mini-pc-local-llm-japan',
  '/prompt-bites/best-ssd-fast-model-loading',
  '/prompt-bites/strix-halo-ollama-vulkan',
  '/smart-home/best-hardware-for-local-smart-home',
  '/smart-home/best-local-security-cameras-2027',
  '/smart-home/best-smart-home-devices-2026',
  '/smart-home/best-smart-locks-local-control-2027',
]

/** Expansion controls: no banner. */
export const AFF_BANNER_EXPANSION_CONTROLS: readonly string[] = [
  '/local-llms/local-ai-code-review-vs-coderabbit',
  '/power-local-llm/best-cloud-gpu-providers',
  '/power-local-llm/local-llm-train-operate-compared',
  '/power-local-llm/runpod-review',
  '/prompt-bites/best-ai-text-to-speech-for-content-creators',
  '/prompt-bites/best-deepseek-distill-for-your-gpu',
  '/prompt-bites/sglang-vs-vllm-local-serving',
]

/** Phase 2 controls: phase 1 plus the expansion. */
export const AFF_BANNER_CONTROLS: readonly string[] = [...AFF_BANNER_CONTROLS_PHASE1, ...AFF_BANNER_EXPANSION_CONTROLS]

/**
 * NO-FIT CONTROLS (owner decision 2026-12-02): the 21 affiliate-regime pages for which none of the 13 banner offers fits the topic (the "excluded" pages of
 * scripts/data/aff-banner-expansion-2026-12-01.json with that reason). They get NO banner, in every phase, so they act as a second control group.
 * They are NOT random controls: they were chosen because no offer fits, so they differ from the treated pages in topic. The lift is read against
 * AFF_BANNER_CONTROLS (the random controls) only; these pages are shown next to it for context and tagged "no-fit control".
 */
export const AFF_BANNER_NOFIT_CONTROLS: readonly string[] = [
  '/local-llms/best-ai-agent-framework',
  '/local-llms/best-ai-code-review-tools',
  '/local-llms/best-llm-api-gateway',
  '/local-llms/best-llm-evaluation-tools',
  '/local-llms/best-llm-observability-tools',
  '/local-llms/best-vector-database',
  '/local-llms/soc2-iso27001-self-hosted-llm-compliance',
  '/power-local-llm/arbiter-local-ai-chat-review',
  '/power-local-llm/best-affiliate-tools-ai-developers-2026',
  '/power-local-llm/best-ai-courses-certifications-2026',
  '/power-local-llm/best-ai-hr-software-enterprise',
  '/power-local-llm/best-ai-marketing-software-enterprise',
  '/power-local-llm/best-local-llms-customer-support-call-centers-enterprise',
  '/power-local-llm/best-web-hosting',
  '/power-local-llm/enterprise-chatbot-deployment-helpdesk-hr-bots',
  '/power-local-llm/enterprise-rag-vector-database-deployment-guide',
  '/power-local-llm/local-pdf-parsers-compared',
  '/power-local-llm/pinecone-vs-weaviate-vs-qdrant-vs-chroma',
  '/prompt-bites/best-model-merging-tool-mergekit',
  '/prompt-bites/best-pii-redaction-tool-local-llm',
  '/smart-home/best-smart-thermostats-local-ai-2027',
]
