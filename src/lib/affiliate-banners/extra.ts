// Extra banners on long pages (owner 2026-12-05): a second banner at ~40% and, on the longest pages with a second hardware topic, a third at ~70%.
// Rules: (1) each banner links to something the page really names: `anchor` must occur in the page's English article text (tested);
// (2) `query` is the shop search term (only used where the offer's shop link has a {q} slot); (3) a different picture than the top banner;
// (4) one-topic pages get at most one extra banner. The old end-of-article banner (AP3) on these pages is replaced by these.
// Keys: English path, no locale prefix. mid = AP2 (~40% of the text), late = AP4 (~70%).
import type { OfferId } from './copy'

export interface ExtraBanner {
  offer: OfferId
  /** Shop search term. */
  query: string
  /** Exact text that must appear in the page's English article (proves the banner refers to the page). */
  anchor: string
  /** Picture base (.webp); strips are <base without .webp>-strip[v]-<w>x<h>[@2x].webp */
  src: string
  alt: string
  /** Composition variant of a single-offer picture ('' | '-b' | '-c'); multi pictures have none. */
  v?: '' | '-b' | '-c'
}
export type ExtraSlot = 'mid' | 'late'
export interface PageExtras { mid: ExtraBanner; late?: ExtraBanner }

const M = (n: string) => `/images/aff-banner/neon-multi-${n}.webp`
const S = (n: string) => `/images/aff-banner/neon-${n}.webp`
const gpus3 = { src: M('gpus3'), alt: 'Three different graphics cards above a glossy floor with neon rings' }
const gpus4 = { src: M('gpus4'), alt: 'Four different graphics cards above a glossy floor with neon rings' }
const comp3 = { src: M('computers3'), alt: 'A compact desktop computer and two laptops above a glossy floor with neon rings' }
const comp2 = { src: M('computers2'), alt: 'A compact desktop computer and a laptop above a glossy floor with neon rings' }
const comp4 = { src: M('computers4'), alt: 'A compact desktop computer, two laptops and an all-in-one above a glossy floor with neon rings' }
const mem3 = { src: M('memory3'), alt: 'A memory module and two kinds of SSD above a glossy floor with neon rings' }
const mini3 = { src: M('mini3'), alt: 'Three different mini PCs above a glossy floor with neon rings' }
const lap4 = { src: M('laptops4'), alt: 'Four different laptops above a glossy floor with neon rings' }
const nas3 = { src: M('nas3'), alt: 'Three different network storage devices above a glossy floor with neon rings' }
const gpu = { src: S('gpu'), alt: 'Graphics card floating above a glossy floor with neon rings' }
const solar = { src: S('solar-kit'), alt: 'Solar panel and portable battery above a glossy floor with neon rings' }
const cloud = { src: S('cloud-gpu'), alt: 'Graphics card on a glowing cloud with neon rings' }

export const AFF_EXTRA_BANNERS: Readonly<Record<string, PageExtras>> = {
  // three banners (10,000+ words, a second hardware topic on the page)
  '/local-llms/local-llm-hardware-guide': {
    mid: { offer: 'mac', query: 'Mac Studio 64GB', anchor: 'Mac Studio', ...comp3 },
    late: { offer: 'gpu-budget', query: 'RTX 5060 Ti 16GB', anchor: 'RTX 5060 Ti', ...gpus3 },
  },
  '/local-llms/qwen-local-deployment-guide-2026': {
    mid: { offer: 'mac', query: 'Mac mini M4 32GB', anchor: 'Mac mini', ...comp2 },
    late: { offer: 'gpu-budget', query: 'RTX 4070 Super 12GB', anchor: 'RTX 4070 Super', ...gpus3 },
  },
  '/local-llms/best-amd-mini-pc-local-llm-2026': {
    mid: { offer: 'mac', query: 'Mac Studio 64GB', anchor: 'Apple Silicon', ...comp4 },
    late: { offer: 'memory-storage', query: 'NVMe SSD 2TB', anchor: 'M.2', ...mem3 },
  },
  '/local-llms/best-gpus-for-local-llms': {
    mid: { offer: 'gpu-24gb', query: 'RTX 5090 32GB', anchor: 'RTX 5090', ...gpus4 },
    late: { offer: 'cloud-gpu', query: '', anchor: 'cloud GPU', ...cloud, v: '-b' },
  },
  '/local-llms/local-llm-pc-build-1000': {
    mid: { offer: 'memory-storage', query: 'DDR5 RAM 32GB', anchor: 'DDR5', ...mem3 },
    late: { offer: 'gpu-budget', query: 'RTX 5060 Ti 16GB', anchor: 'RTX 5060 Ti', ...gpus4 },
  },
  '/local-llms/local-llm-pc-build-2000': {
    mid: { offer: 'memory-storage', query: 'DDR5 RAM 64GB', anchor: 'DDR5', ...mem3 },
    late: { offer: 'gpu-24gb', query: 'RTX 3090 24GB', anchor: 'RTX 3090', ...gpu, v: '-b' },
  },
  '/local-llms/best-amd-gpus-local-llm': {
    mid: { offer: 'gpu-budget', query: 'Radeon RX 9070 XT 16GB', anchor: 'RX 9070 XT', ...gpus3 },
    late: { offer: 'gpu-24gb', query: 'RTX 5090 32GB', anchor: 'RTX 5090', ...gpus4 },
  },
  '/local-llms/best-laptops-local-llm': {
    mid: { offer: 'mac', query: 'MacBook Pro 16 M4', anchor: 'MacBook Pro', ...comp2 },
    late: { offer: 'laptop', query: 'laptop RTX 5080 16GB', anchor: 'RTX 5080', ...lap4 },
  },
  '/power-local-llm/deepseek-vs-qwen-coding-local-2026': {
    mid: { offer: 'gpu-24gb', query: 'RTX 4090 24GB', anchor: 'RTX 4090', ...gpu, v: '-c' },
    late: { offer: 'mini-pc', query: 'Minisforum UM890 Pro', anchor: 'Minisforum UM890', ...mini3 },
  },
  // two banners (one topic on the page, or 8,000 to 9,999 words)
  '/local-llms/alibaba-cloud-vs-tencent-cloud-gpu-ai-2026': { mid: { offer: 'gpu-24gb', query: 'RTX 4090 24GB', anchor: 'RTX 4090', ...gpu, v: '-b' } },
  '/local-llms/best-budget-gpus-local-llm': { mid: { offer: 'gpu-budget', query: 'RTX 5060 Ti 16GB', anchor: 'RTX 5060 Ti', ...gpus4 } },
  '/balcony-solar/plug-in-balcony-solar-uk-rules': { mid: { offer: 'solar-kit', query: 'EcoFlow STREAM balcony battery', anchor: 'EcoFlow STREAM', ...solar, v: '-b' } },
  '/power-local-llm/best-vpn-ai-privacy-local-llm-2026': { mid: { offer: 'vpn', query: '', anchor: 'Mullvad', src: S('vpn'), alt: 'Padlock inside a shield above a glossy floor with neon rings', v: '-c' } },
  '/power-local-llm/best-mac-for-local-ai-2026': { mid: { offer: 'mac', query: 'MacBook Pro M4 Max', anchor: 'MacBook Pro', ...comp3 } },
  '/local-llms/best-gpu-for-llm-inference-under-500-2026': { mid: { offer: 'gpu-budget', query: 'Radeon RX 7800 XT 16GB', anchor: 'RX 7800 XT', ...gpus3 } },
  '/balcony-solar/best-balcony-solar-batteries-2026': { mid: { offer: 'solar-kit', query: 'EcoFlow STREAM balcony battery', anchor: 'EcoFlow STREAM', ...solar, v: '-c' } },
  '/balcony-solar/best-balcony-solar-microinverters': { mid: { offer: 'solar-kit', query: 'APsystems EZ1-M microinverter', anchor: 'APsystems EZ1-M', ...solar, v: '-b' } },
  '/local-llms/multi-gpu-local-llms': { mid: { offer: 'gpu-24gb', query: 'RTX 5090 32GB', anchor: 'RTX 5090', ...gpus4 } },
  '/balcony-solar/ecoflow-vs-anker-vs-zendure-balcony-solar': { mid: { offer: 'solar-kit', query: 'Anker SOLIX balcony battery', anchor: 'Anker SOLIX', ...solar, v: '-b' } },
  '/power-local-llm/local-ai-video-generation-vs-cloud': { mid: { offer: 'gpu-24gb', query: 'RTX 4090 24GB', anchor: 'RTX 4090', ...gpu, v: '-b' } },
  '/local-llms/best-nas-storage-local-llm': { mid: { offer: 'nas', query: 'Synology NAS 4-bay', anchor: 'Synology', ...nas3 } },
  '/local-llms/rtx-5090-vs-rtx-4090-local-llm': { mid: { offer: 'gpu-24gb', query: 'RTX 4090 24GB', anchor: 'RTX 4090', ...gpu, v: '-b' } },
  '/smart-home/best-mini-pc-home-assistant-local-ai': { mid: { offer: 'mini-pc', query: 'Beelink SER8', anchor: 'Beelink SER8', ...mini3 } },
  '/power-local-llm/best-monitors-ai-development-2026': { mid: { offer: 'monitor', query: '34 inch ultrawide monitor', anchor: 'ultrawide', src: S('monitor'), alt: 'Computer monitor above a glossy floor with neon rings', v: '-b' } },
  '/local-llms/eu-cloud-gpu-gdpr-2026': { mid: { offer: 'gpu-24gb', query: 'RTX 4090 24GB', anchor: 'RTX4090', ...gpu, v: '-c' } },
}

/** 60 pages get a 160x600 side panel on very wide screens, one side per page (owner 2026-12-05: 30 left, 30 right, never both). Picked: the longest banner pages whose top-banner offer has a panel picture
 *  (the 2 test pages first, then by text length). The panel shows that page's own top-banner offer and search term (or its extra banner, where the page has one). */
export const AFF_SIDE_PANEL_PAGES: Readonly<Record<string, 'left' | 'right'>> = {
  '/balcony-solar/allpowers-balcony-solar': 'left',
  '/balcony-solar/best-balcony-solar-batteries-2026': 'left',
  '/balcony-solar/best-balcony-solar-home-battery-us-2026': 'left',
  '/balcony-solar/best-balcony-solar-microinverters': 'right',
  '/balcony-solar/bluetti-balcony-solar': 'right',
  '/balcony-solar/ecoflow-vs-anker-vs-zendure-balcony-solar': 'right',
  '/balcony-solar/plug-in-balcony-solar-uk-rules': 'right',
  '/balcony-solar/renogy-balcony-solar': 'left',
  '/local-llms/alibaba-cloud-vs-tencent-cloud-gpu-ai-2026': 'left',
  '/local-llms/best-amd-gpus-local-llm': 'right',
  '/local-llms/best-amd-mini-pc-local-llm-2026': 'right',
  '/local-llms/best-budget-gpus-local-llm': 'right',
  '/local-llms/best-gpu-for-llm-inference-under-500-2026': 'right',
  '/local-llms/best-gpus-for-local-llms': 'left',
  '/local-llms/best-laptops-local-llm': 'left',
  '/local-llms/best-llm-fine-tuning-framework': 'right',
  '/local-llms/enterprise-gpu-server-buying-guide': 'right',
  '/local-llms/eu-cloud-gpu-gdpr-2026': 'right',
  '/local-llms/local-ai-workstations-strix-halo-vs-dgx-spark': 'left',
  '/local-llms/local-llm-cost-calculator-build-vs-rent-2026': 'right',
  '/local-llms/local-llm-pc-build-1000': 'left',
  '/local-llms/local-llm-pc-build-2000': 'right',
  '/power-local-llm/animatediff-video-generation-guide': 'left',
  '/power-local-llm/apple-mlx-vs-nvidia-cuda-local-llm-2026': 'left',
  '/power-local-llm/asus-mini-pc-local-ai': 'right',
  '/power-local-llm/best-gpu-buying-guide-local-llm-2026': 'right',
  '/power-local-llm/best-laptop-for-local-llm': 'left',
  '/power-local-llm/best-mac-for-local-ai-2026': 'left',
  '/power-local-llm/best-monitors-ai-development-2026': 'right',
  '/power-local-llm/best-nas-storage-local-ai-models-2026': 'right',
  '/power-local-llm/best-vpn-ai-privacy-local-llm-2026': 'left',
  '/power-local-llm/best-workstation-build-local-ai-2026': 'right',
  '/power-local-llm/clore-ai-review': 'right',
  '/power-local-llm/deepseek-offline-china-self-hosted-2026': 'right',
  '/power-local-llm/digitalocean-vs-aws-cloud-for-ai-companies': 'left',
  '/power-local-llm/gpu-server-hosting-cudo-cherry-database-mart': 'left',
  '/power-local-llm/local-ai-video-generation-vs-cloud': 'right',
  '/power-local-llm/local-ai-workstation-build-guide': 'left',
  '/power-local-llm/local-llm-electricity-cost-balcony-solar': 'left',
  '/power-local-llm/novita-ai-review': 'left',
  '/power-local-llm/rtx-3090-local-llm-buy-or-rent': 'right',
  '/power-local-llm/vast-ai-review': 'left',
  '/power-local-llm/vultr-digitalocean-upcloud-gpu-cloud': 'right',
  '/prompt-bites/best-cloud-gpu-for-fine-tuning-under-1-per-hour': 'right',
  '/prompt-bites/best-gpu-local-llm-japan-price': 'left',
  '/prompt-bites/best-gpu-local-llm-uae-price': 'left',
  '/prompt-bites/best-gpu-under-300-local-llm': 'right',
  '/prompt-bites/best-gpu-under-600-local-llm': 'right',
  '/prompt-bites/best-npu-copilot-pc-local-llm': 'right',
  '/prompt-bites/best-vpn-downloading-ai-models': 'left',
  '/prompt-bites/best-vpn-for-ai-development-china-2026': 'left',
  '/prompt-bites/cheapest-way-to-run-70b-model-locally': 'right',
  '/prompt-bites/deepseek-r1-distill-vram-cheatsheet': 'left',
  '/prompt-bites/mac-mini-m4-local-llm': 'right',
  '/smart-home/beelink-eq14-local-ai-review': 'left',
  '/smart-home/beelink-ser8-local-ai-review': 'left',
  '/smart-home/best-mini-pc-home-assistant-local-ai': 'left',
  '/smart-home/geekom-a9-max-local-ai-review': 'right',
  '/smart-home/gmktec-g3-plus-local-ai-review': 'left',
  '/smart-home/minisforum-um890-pro-local-ai-review': 'left',
}
