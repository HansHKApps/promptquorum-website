// Shop search term per page (owner 2026-12-05): the banner on a page searches for what that page is about (the page's own pick),
// not the offer's generic term. Pages without an entry keep the offer default from the routing table. Keys: English path, no locale prefix.
// Terms are plain product names (no claims, no brand pushing); only used where the shop link has a {q} search slot.
export const PAGE_QUERIES: Readonly<Record<string, string>> = {
  '/local-llms/best-laptops-local-llm': 'MacBook Pro 24GB',
  '/local-llms/best-budget-gpus-local-llm': 'RTX 3060 12GB',
  '/local-llms/best-mini-pcs-local-llm': 'Mac mini 64GB',
  '/local-llms/local-ai-workstations-strix-halo-vs-dgx-spark': 'Strix Halo 128GB mini PC',
  '/local-llms/multi-gpu-local-llms': 'RTX 4090 24GB',
  '/local-llms/best-amd-gpus-local-llm': 'Radeon RX 7900 XTX 24GB',
  '/local-llms/best-amd-mini-pc-local-llm-2026': 'Ryzen AI Max+ 395 mini PC',
  '/power-local-llm/animatediff-video-generation-guide': 'RTX 4090 24GB',
  '/power-local-llm/best-laptop-for-local-llm': 'laptop RTX 16GB',
  '/power-local-llm/best-workstation-build-local-ai-2026': 'RTX 4090 24GB',
  '/power-local-llm/local-ai-workstation-build-guide': 'RTX 4090 24GB',
  '/power-local-llm/best-nas-storage-local-ai-models-2026': 'Synology NAS 4-bay',
  '/balcony-solar/allpowers-balcony-solar': 'balcony solar kit 800W',
  '/local-llms/alibaba-cloud-vs-tencent-cloud-gpu-ai-2026': 'cloud GPU server',
  '/local-llms/best-ai-agent-framework': 'AI agent framework',
  '/local-llms/best-local-reasoning-model-deepseek-r1-2026': 'DeepSeek R1',
  '/local-llms/local-llm-cost-calculator-build-vs-rent-2026': 'RTX 4090 24GB',
  '/local-llms/local-llm-hardware-guide': 'DDR5 64GB',
  '/local-llms/soc2-iso27001-self-hosted-llm-compliance': 'SOC 2 compliance software',
  '/power-local-llm/apple-mlx-vs-nvidia-cuda-local-llm-2026': 'Mac Studio 64GB',
  '/power-local-llm/best-affiliate-tools-ai-developers-2026': 'affiliate marketing software',
  '/power-local-llm/best-ai-courses-certifications-2026': 'machine learning course',
  '/power-local-llm/best-monitors-ai-development-2026': '27 inch 4K monitor',
  '/power-local-llm/best-web-hosting': 'VPS hosting',
  '/power-local-llm/clore-ai-review': 'cloud GPU server',
  '/smart-home/best-smart-thermostats-local-ai-2027': 'smart thermostat',
}

/** Query for a page path as sent by the banner (may carry a locale prefix); null = use the offer default. */
export function pageQueryFor(page: string | null | undefined): string | null {
  const path = (page ?? '').replace(/^\/(de|fr|ja|zh|es|pt|ar|ko)(?=\/)/, '')
  return PAGE_QUERIES[path] ?? null
}
