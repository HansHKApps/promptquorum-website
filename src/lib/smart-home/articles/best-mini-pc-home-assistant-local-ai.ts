import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-04-25',
    theme: 'Decision & Comparison',
    designSkin: 'hub',
    affiliateDisclosure: true,
    affiliatePage: true,
    title: 'Best Mini PCs for Home Assistant + Local AI (2026)',
    seoTitle: 'Best Mini PC for Home Assistant + Local AI in 2026',
    intro:
      'The best mini PC for Home Assistant plus a local LLM on one box in 2026 is the Beelink SER8 (Ryzen 7 8845HS, Radeon 780M, 24 GB), about $799 (Beelink list price on 25 October 2026), which runs the hub, Frigate, and a 7B model via Ollama. On a budget, an Intel N150 box like the Beelink EQ14 or GMKtec G3 Plus (about $330–360) runs Home Assistant and a small model. For the strongest on-device AI and vision, the GEEKOM A9 Max (Ryzen AI 9 HX 370, about $1,299–1,599) steps up further. This buyer\'s guide compares all five specific units side by side, gives a direct recommendation for each use case, and covers setup notes — cross-linking to the local-llms hardware guide for VRAM depth.',
    metaDescription:
      'Best mini PC for Home Assistant 2026: Beelink SER8 for Frigate + a 7B model, N150 boxes (~$330–360) for budget, GEEKOM A9 Max for AI.',
    heroImage: '/images/best-mini-pc-home-assistant-local-ai-class-comparison-hero-en.webp',
    twitterDescription:
      'Best mini PC for Home Assistant 2026: Beelink SER8 runs Frigate + a 7B model on Ollama; budget Intel N150 boxes (~$330–360); GEEKOM A9 Max (~$1,299+) for on-device AI. 5 units compared.',
    readTime: '10 min read',
    educationalLevel: 'Intermediate',
    audience: 'Buyers choosing a mini PC for Home Assistant and local AI',
    primaryTerm: 'best mini PC Home Assistant local AI',
    targetKeywords: [
      'best mini pc home assistant local ai',
      'mini pc home assistant llm',
      'home assistant local ai hardware',
      'mini pc ollama home assistant',
      'home assistant mini pc 2026',
    ],
    leadAnswerBlock:
      '**The best all-round mini PC for Home Assistant plus a local LLM in 2026 is the Beelink SER8 (Ryzen 7 8845HS, Radeon 780M, 24 GB), about $799 (Beelink list price on 25 October 2026) — it runs the hub, Frigate, and a 7B model on Ollama on one box.** For a budget or fanless build, an Intel N150 box like the Beelink EQ14 or GMKtec G3 Plus (about $330–360) runs Home Assistant and a small model. For the strongest on-device AI, the GEEKOM A9 Max (about $1,299–1,599) steps up further. Prioritise RAM and the iGPU over raw CPU clock for AI latency.',
    quickAnswerTop: {
      en: {
        question: 'What mini PC is best for Home Assistant and local AI in 2026?',
        answer:
          'For most people the Beelink SER8 (Ryzen 7 8845HS, Radeon 780M, 24 GB, about $799 Beelink list price on 25 October 2026) is the best pick — its strong iGPU runs a 7B model on Ollama alongside Home Assistant, Frigate, and Whisper. On a budget or for a near-fanless box, an Intel N150 mini PC such as the Beelink EQ14 or GMKtec G3 Plus (about $330–360) runs Home Assistant plus a small model. For the strongest on-device AI and vision, a Ryzen AI mini PC like the GEEKOM A9 Max (about $1,299–1,599) steps up further.',
        bullets: [
          'Best all-round: Beelink SER8 (Ryzen 7 8845HS, 24 GB), about $799 (Beelink list price on 25 October 2026) — HA + Frigate + a 7B model on Ollama',
          'Budget / near-fanless: Intel N150 (Beelink EQ14, GMKtec G3 Plus) ~$330–360 — HA + a small model',
          'Best for local AI: GEEKOM A9 Max (Ryzen AI 9 HX 370) ~$1,299–1,599 — strongest iGPU + NPU for vision',
          'Prioritise RAM and a capable iGPU over CPU clock; more RAM fits a larger model',
          'See the local-llms hardware guide for VRAM depth',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'TL;DR', anchor: 'tldr' },
      { label: 'Quick Picks', anchor: 'quick-picks' },
      { label: 'What You Need for HA + LLM', anchor: 'what-you-need' },
      { label: 'The 5 Mini PCs Compared', anchor: 'mini-pc-picks' },
      { label: 'Comparison', anchor: 'comparison' },
      { label: 'Suitability at a Glance', anchor: 'ai-capabilities' },
      { label: 'Best For…', anchor: 'best-for' },
      { label: 'Budget vs Performance', anchor: 'budget-performance' },
      { label: 'Which One Should You Buy?', anchor: 'which-to-buy' },
      { label: 'Total Cost and Power', anchor: 'cost-and-power' },
      { label: 'Setup Notes', anchor: 'setup-notes' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'The best mini PC for Home Assistant plus a local LLM has ample RAM and a capable iGPU or NPU to run the hub and a small model on one box.' },
      { type: 'plain-terms', content: 'A mini PC is a small, low-power computer that can run your whole smart home plus a local AI model. The two things that matter most are RAM (enough to hold the model and the hub) and a capable graphics chip or NPU (to keep the AI responsive). CPU clock speed matters less.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        items: [
          'Prioritise RAM and a capable integrated GPU or NPU over raw CPU clock',
          'A low-power Intel N150 mini PC (~$330–360) runs Home Assistant and a small model',
          'A Ryzen 7/9 mini PC with a strong iGPU (about $799, Beelink list price on 25 October 2026) handles a 7B model alongside the hub',
          'A Ryzen AI NPU-equipped mini PC (~$1,299+) is the strongest option for on-device AI and vision',
          'One mini PC can run Home Assistant, Ollama, Whisper, and Frigate together',
          'See the cross-cluster local-llms hardware guide for VRAM specifics',
        ],
      },
      quickPicks: {
        id: 'quick-picks',
        title: 'Quick Picks',
        content:
          '**Three configurations cover most Home Assistant + local AI setups.** Pick by budget and the model size you want to run.',
        items: [
          '**Best overall — Beelink SER8 (24 GB):** runs Home Assistant, Frigate, and a 7B model on Ollama on one box. $799 was the official Beelink list price of the 24 GB / 1 TB configuration on 2026-10-25; on 2026-12-26 the store no longer listed this model. A 32 GB configuration costs more — check the current listing.',
          '**Best budget — Beelink EQ14 or GMKtec G3 Plus (Intel N150):** runs Home Assistant plus a small model (1–3B) for about $330–360.',
          '**Best for local AI — GEEKOM A9 Max (Ryzen AI 9 HX 370):** the strongest iGPU and an NPU for on-device vision; typically $1,299–1,599 depending on configuration and retailer.',
        ],
        affiliateLinks: [
          { label: 'Beelink SER8 on Amazon', url: 'https://www.amazon.com/s?k=Beelink+SER8', productName: 'Beelink SER8', productCategory: 'Mini PC' },
          { label: 'Check EQ14 price →', url: 'https://www.bee-link.com/products/beelink-eq14-n150', productName: 'Beelink EQ14', productCategory: 'Mini PC' },
          { label: 'Beelink EQ14 on Amazon', url: 'https://www.amazon.com/s?k=Beelink+EQ14', productName: 'Beelink EQ14', productCategory: 'Mini PC' },
          { label: 'Check A9 Max price →', url: 'https://www.geekompc.com/geekom-a9-max-mini-pc/', productName: 'GEEKOM A9 Max', productCategory: 'Mini PC' },
          { label: 'GEEKOM A9 Max on Amazon', url: 'https://www.amazon.com/s?k=GEEKOM+A9+Max', productName: 'GEEKOM A9 Max', productCategory: 'Mini PC' },
        ],
        note: 'Prices — official store list prices in USD. EQ14, G3 Plus and UM890 Pro checked 2026-12-26. SER8 (8845HS) and A9 Max (HX 370) figures were recorded 2026-10-25; on 2026-12-26 the Beelink store no longer listed the SER8 8845HS. Mini PC pricing moves quickly and third-party retailer prices (not verified here) can differ; confirm the current listing before buying.',
      },
      whatYouNeed: {
        id: 'what-you-need',
        title: 'What You Need for HA + LLM on One Box',
        content:
          '**You need enough RAM to hold the model plus Home Assistant, and a capable iGPU or NPU to keep the model responsive.** CPU clock is secondary for this workload.',
        items: [
          'RAM: enough headroom for the model size you want plus the hub and add-ons.',
          'Graphics/NPU: a capable integrated GPU or NPU lowers LLM and Whisper latency.',
          'Storage: room for recordings if you also run Frigate — see [local AI security cameras](/smart-home/local-ai-security-camera).',
        ],
      },
      productCards: {
        id: 'mini-pc-picks',
        title: 'The 5 Mini PCs Compared',
        content:
          '**Three classes cover most needs: low-power N-series for light AI, Ryzen/Core i-series with a strong iGPU for a 7B model, and NPU-equipped mini PCs for efficient on-device AI.** Below is what each of the five specific units in this guide is built for, based on their published specifications — not independent testing by PromptQuorum.',
        rankedItems: [
          {
            rank: 1,
            name: 'Beelink SER8',
            tagline: 'Best overall for Home Assistant + a 7B model',
            verdict:
              'With a Ryzen 7 8845HS and Radeon 780M iGPU, this is expected to be the strongest single-box option in this guide for running Home Assistant, Frigate, and a 7B-class model on Ollama together. The 780M iGPU — not an NPU — does the heavy lifting for local-LLM inference. Independent community benchmarks of the Radeon 780M running a quantized 7B model (Q4_K_M) via [llama.cpp with Vulkan GPU offload](https://github.com/ggml-org/llama.cpp/discussions/10879) report roughly 8–18 tokens/sec depending on the specific model and context length — a useful reference point, though not a PromptQuorum measurement on this exact unit.',
            pros: [
              'Strong integrated GPU for 7B-class models',
              '24 GB of RAM (upgradable) leaves headroom for the hub plus add-ons',
              'Handles Home Assistant, Frigate, and Whisper on one box',
              'Idle power draw is modest for the performance class (see Comparison table)',
              'One 2.5GbE port for a reliable wired connection',
            ],
            cons: [
              'Pricier than an N150 box',
              'Higher power draw under AI load than a low-power box',
              'Overkill if you only need Home Assistant with no local AI',
            ],
            affiliateLinks: [
              { label: 'Beelink SER8 on Amazon', url: 'https://www.amazon.com/s?k=Beelink+SER8', productName: 'Beelink SER8', productCategory: 'Mini PC' },
            ],
          },
          {
            rank: 2,
            name: 'Beelink EQ14',
            tagline: 'Budget pick for Home Assistant + a small model',
            verdict:
              'The Intel N150 is a 6 W-TDP chip built for efficiency, not throughput — expected to run Home Assistant and a 1–3B model comfortably, but a 7B model would likely be noticeably slower on this class of hardware.',
            pros: [
              'Lowest price point in this guide',
              'Very low idle power draw, well suited to a 24/7 box',
              'Near-silent operation is common at this power class',
            ],
            cons: [
              'Slower on anything above a small model',
              'Less RAM headroom than the Ryzen-class options',
              'Not a strong fit if you plan to add Frigate with multiple cameras',
            ],
            affiliateLinks: [
              { label: 'Check price →', url: 'https://www.bee-link.com/products/beelink-eq14-n150' },
              { label: 'Beelink EQ14 on Amazon', url: 'https://www.amazon.com/s?k=Beelink+EQ14', productName: 'Beelink EQ14', productCategory: 'Mini PC' },
            ],
          },
          {
            rank: 3,
            name: 'GMKtec G3 Plus',
            tagline: 'Budget alternative to the EQ14',
            verdict:
              'Same Intel N150 class as the EQ14, with the notable difference that its RAM is a user-replaceable SO-DIMM on most configurations rather than soldered — worth checking if you may want to upgrade RAM later.',
            pros: [
              'Similar price and performance profile to the EQ14',
              'Upgradable RAM (SO-DIMM, up to 32 GB) on some configurations',
              'Dual M.2 storage expansion for Frigate recordings',
            ],
            cons: [
              'Same AI-performance ceiling as other N150-class boxes',
              'Availability and exact configuration vary by retailer',
            ],
            affiliateLinks: [
              { label: 'Check price →', url: 'https://www.gmktec.com/products/nucbox-g3-plus-enhanced-performance-mini-pc-with-intel-n150-processor' },
              { label: 'GMKtec G3 Plus on Amazon', url: 'https://www.amazon.com/s?k=GMKtec+G3+Plus', productName: 'GMKtec G3 Plus', productCategory: 'Mini PC' },
            ],
          },
          {
            rank: 4,
            name: 'Minisforum UM890 Pro',
            tagline: 'Performance alternative to the SER8',
            verdict:
              'Built around a Ryzen 9 8945HS with a configurable TDP up to 70 W, this is expected to deliver similar or slightly higher sustained AI throughput than the SER8 once configured with 32 GB RAM, at the cost of higher power draw under load.',
            pros: [
              'Configurable TDP for more sustained performance under load',
              'Same class of iGPU as the SER8',
              'Barebones pricing gives flexibility to choose your own RAM/storage',
            ],
            cons: [
              'Higher power draw under sustained load than the SER8',
              'Barebones units need RAM and storage purchased separately',
              'Landed pricing can shift with import costs',
            ],
            affiliateLinks: [
              { label: 'Check price →', url: 'https://store.minisforum.com/products/minisforum-um890pro-mini-pc' },
              { label: 'Minisforum UM890 Pro on Amazon', url: 'https://www.amazon.com/s?k=Minisforum+UM890+Pro', productName: 'Minisforum UM890 Pro', productCategory: 'Mini PC' },
            ],
          },
          {
            rank: 5,
            name: 'GEEKOM A9 Max',
            tagline: 'Best for local AI and on-device vision',
            verdict:
              'The Ryzen AI 9 HX 370 pairs a strong Radeon 890M iGPU with a dedicated NPU. For local-LLM inference the iGPU is still expected to do most of the work — the NPU\'s advantage shows up in vision tasks like Frigate\'s object detection, not raw LLM throughput.',
            pros: [
              'Strongest iGPU (Radeon 890M) in this guide',
              'NPU offloads some vision-detection work from the CPU/GPU',
              'RAM expandable to 128 GB for running larger models alongside the hub',
            ],
            cons: [
              'Highest price in this guide by a wide margin',
              'The NPU does not meaningfully speed up local-LLM chat — don\'t buy this expecting an NPU-driven LLM boost',
              'More capability than most Home Assistant setups actually need',
            ],
            affiliateLinks: [
              { label: 'Check price →', url: 'https://www.geekompc.com/geekom-a9-max-mini-pc/' },
              { label: 'GEEKOM A9 Max on Amazon', url: 'https://www.amazon.com/s?k=GEEKOM+A9+Max', productName: 'GEEKOM A9 Max', productCategory: 'Mini PC' },
            ],
          },
        ],
      },
      comparison: {
        id: 'comparison',
        itemHeadings: true,
        title: 'Comparison',
        content:
          '**Match the unit to your target model and budget.** Prices, power figures, and connectivity specs are approximate, drawn from manufacturer listings and independent hardware reviews — confirm the current listing before buying.',
        columns: ['Model', 'CPU', 'GPU/iGPU', 'RAM (listed / max)', 'Ethernet', 'Storage', 'Official list price', 'Idle / typical power', 'Best for'],
        rows: [
          { 'Model': '[Beelink EQ14](/smart-home/beelink-eq14-local-ai-review)', 'CPU': 'Intel N150', 'GPU/iGPU': 'Intel UHD (integrated)', 'RAM (listed / max)': '16 GB / 16 GB max (1 SO-DIMM)', 'Ethernet': 'Dual 2.5GbE', 'Storage': '2x M.2 NVMe SSD', 'Official list price': '~$359', 'Idle / typical power': '~8–10W idle, ~21–32W under load', 'Best for': 'HA + a small model' },
          { 'Model': '[GMKtec G3 Plus](/smart-home/gmktec-g3-plus-local-ai-review)', 'CPU': 'Intel N150', 'GPU/iGPU': 'Intel UHD (integrated)', 'RAM (listed / max)': '16 GB / officially 16 GB, up to 32 GB reported (1 SO-DIMM)', 'Ethernet': '1x 2.5GbE', 'Storage': 'Dual M.2 (2280 NVMe up to 4TB + 2242 SATA up to 2TB)', 'Official list price': '~$329.99', 'Idle / typical power': '~9–14W idle, ~21–32W under load', 'Best for': 'HA + a small model, budget flexibility' },
          { 'Model': '[Beelink SER8](/smart-home/beelink-ser8-local-ai-review)', 'CPU': 'Ryzen 7 8845HS', 'GPU/iGPU': 'Radeon 780M', 'RAM (listed / max)': '24 GB / up to 256 GB (2x DDR5 SO-DIMM)', 'Ethernet': '1x 2.5GbE', 'Storage': 'Dual M.2 PCIe 4.0 (up to 8TB combined)', 'Official list price': '~$799 (24GB/1TB)', 'Idle / typical power': '~7–10W idle, ~45W+ under sustained AI load', 'Best for': 'HA + Frigate + a 7B model' },
          { 'Model': '[Minisforum UM890 Pro](/smart-home/minisforum-um890-pro-local-ai-review)', 'CPU': 'Ryzen 9 8945HS', 'GPU/iGPU': 'Same class as SER8', 'RAM (listed / max)': '32 GB / up to 96 GB (2x DDR5 SO-DIMM)', 'Ethernet': 'Dual 2.5GbE', 'Storage': 'Dual M.2 NVMe + OCuLink for external expansion', 'Official list price': '~$1,039 (32GB/1TB) / ~$479 barebones', 'Idle / typical power': '~7–9W idle, ~54–90W under sustained load', 'Best for': 'Similar to SER8, more configurable' },
          { 'Model': '[GEEKOM A9 Max](/smart-home/geekom-a9-max-local-ai-review)', 'CPU': 'Ryzen AI 9 HX 370', 'GPU/iGPU': 'Radeon 890M + NPU', 'RAM (listed / max)': '32 GB / up to 128 GB (2x DDR5 SO-DIMM)', 'Ethernet': 'Dual 2.5GbE', 'Storage': 'Dual M.2 NVMe SSD', 'Official list price': '~$1,299–1,599 (HX 370)', 'Idle / typical power': '~7–9W idle, ~20–34W typical use', 'Best for': 'Strongest on-device AI + vision' },
        ],
        items: [
          'The A9 Max prices above are for the Ryzen AI 9 HX 370 model. GEEKOM also sells a 2026 edition with the Ryzen AI 9 HX 470 at a higher price: [Notebookcheck](https://www.notebookcheck.net/Geekom-releases-A9-Max-2026-globally-with-new-AMD-processor-and-launch-discounts.1295757.0.html) reported on 13 May 2026 a US launch price of $1,799 (32 GB / 2 TB) against a $2,299 MSRP. Confirm the current listing before buying.',
          'For VRAM and quantization depth, see the cross-cluster [best mini PCs for local LLMs](/local-llms/best-mini-pcs-local-llm).',
          'Networking note: every unit here ships at least one 2.5GbE port — the EQ14, Minisforum UM890 Pro, and GEEKOM A9 Max even ship two — for Home Assistant plus camera streams, a wired 2.5GbE connection reduces the chance of the network becoming the bottleneck.',
        ],
        image: '/images/best-mini-pc-home-assistant-local-ai-class-comparison-hero-en.webp',
        imageCaption: 'Mini PC Classes for Home Assistant AI -- RAM guidance and what each can run',
      },
      aiCapabilities: {
        id: 'ai-capabilities',
        title: 'Suitability at a Glance',
        content:
          '**Ratings below reflect expected suitability based on each unit\'s published specifications and component class, not independently measured benchmarks by PromptQuorum on these exact units — treat this as a starting point for sizing your setup, not a guarantee.** ★★★★★ = excellent fit, ★★☆☆☆ = usable but limited.',
        columns: ['Mini PC', 'Local AI (7B+)', 'Frigate (cameras)', 'Noise', 'Price tier'],
        rows: [
          { 'Mini PC': '[Beelink SER8](/smart-home/beelink-ser8-local-ai-review)', 'Local AI (7B+)': '★★★★☆', 'Frigate (cameras)': '★★★★☆', 'Noise': 'Low (small fan)', 'Price tier': '$$$' },
          { 'Mini PC': '[Beelink EQ14](/smart-home/beelink-eq14-local-ai-review)', 'Local AI (7B+)': '★★☆☆☆', 'Frigate (cameras)': '★★★☆☆', 'Noise': 'Near-silent', 'Price tier': '$' },
          { 'Mini PC': '[GMKtec G3 Plus](/smart-home/gmktec-g3-plus-local-ai-review)', 'Local AI (7B+)': '★★☆☆☆', 'Frigate (cameras)': '★★★☆☆', 'Noise': 'Near-silent', 'Price tier': '$' },
          { 'Mini PC': '[Minisforum UM890 Pro](/smart-home/minisforum-um890-pro-local-ai-review)', 'Local AI (7B+)': '★★★★☆', 'Frigate (cameras)': '★★★★☆', 'Noise': 'Low-moderate (higher under load)', 'Price tier': '$$$' },
          { 'Mini PC': '[GEEKOM A9 Max](/smart-home/geekom-a9-max-local-ai-review)', 'Local AI (7B+)': '★★★★★', 'Frigate (cameras)': '★★★★★', 'Noise': 'Low-moderate', 'Price tier': '$$$$' },
        ],
        note: 'Frigate camera-count guidance (from Frigate\'s own planning documentation, not PromptQuorum testing): CPU-only detection struggles beyond a couple of cameras regardless of the box — Frigate\'s docs recommend hardware-accelerated detection (via the iGPU, a Coral USB accelerator, or an OpenVINO-compatible NPU) once you go past light, occasional-motion use. As a rough guide: N150-class boxes are comfortable with a handful of cameras (2–4) using GPU/Coral-assisted detection; Ryzen 780M/890M-class boxes with GPU-accelerated detection can reasonably handle a mid-size camera count (roughly 6–10) before you should plan for dedicated NVR hardware. Confirm against Frigate\'s planning guide for your specific camera count, resolution, and frame rate.',
      },
      decisionFilters: {
        id: 'best-for',
        title: 'Best For…',
        items: [
          '**Budget around $330–360:** an Intel N150 box (Beelink EQ14 or GMKtec G3 Plus) covers Home Assistant plus a small model.',
          '**Want a 7B model and Frigate together:** step up to a Ryzen 7/9 mini PC with a strong iGPU — the Beelink SER8 or Minisforum UM890 Pro.',
          '**Want a quiet, low-power 24/7 box and don\'t need a large model:** an N150 box draws the least power at idle and is often near-silent.',
          '**Want the strongest on-device AI and vision:** the GEEKOM A9 Max\'s combination of a strong iGPU and NPU is the most capable option here, at the highest price.',
        ],
      },
      budgetPerformance: {
        id: 'budget-performance',
        title: 'Budget vs Performance',
        content:
          '**Buy the cheapest box that runs your target model at acceptable latency — usually a Ryzen/Core i mini PC with a strong iGPU for a 7B model.** Do not overspend on CPU or NPU capability you will not use — see [Which One Should You Buy?](#which-to-buy) below for a direct recommendation by use case.',
        items: [
          'Budget: a low-power N150 box for HA plus a tiny model.',
          'Balanced: a Ryzen 7/9 mini PC with a strong iGPU for a 7B model.',
          'For the broader hardware decision (Pi vs mini PC vs NAS), see [best hardware for a local smart home](/smart-home/best-hardware-for-local-smart-home).',
        ],
        image: '/images/best-mini-pc-home-assistant-local-ai-pick-guide-hero-en.webp',
        imageCaption: 'Budget vs Performance Pick -- Buy the cheapest box that fits your model',
      },
      whichToBuy: {
        id: 'which-to-buy',
        title: 'Which One Should You Buy?',
        content:
          '**Match the box to your actual workload rather than buying the most capable unit available.**',
        items: [
          'If Home Assistant is your only workload: buy the Beelink EQ14 or GMKtec G3 Plus.',
          'If you want Home Assistant plus a local 7B model on one box: buy the Beelink SER8 (24 GB configuration).',
          'If local AI performance is the priority and budget allows: step up to the GEEKOM A9 Max or Minisforum UM890 Pro.',
          'If you are running Frigate with several cameras: prioritise RAM and storage for recordings over raw CPU speed — see [local AI security cameras](/smart-home/local-ai-security-camera) for storage planning.',
        ],
        callouts: [
          { type: 'warning', text: 'Don\'t buy the SER8 or a similarly priced box if you only want Home Assistant and a handful of automations — an N150 box is considerably cheaper and sufficient for that workload.' },
          { type: 'warning', text: 'Don\'t buy an N150 box if your goal is a responsive 7B-class model, Whisper, and Frigate running at the same time — expect it to feel slow at that combined workload.' },
          { type: 'warning', text: 'Don\'t buy the GEEKOM A9 Max expecting its NPU to accelerate local-LLM chat — the iGPU does most of that work; the NPU\'s benefit shows up mainly in vision tasks like Frigate.' },
        ],
      },
      costAndPower: {
        id: 'cost-and-power',
        title: 'Total Cost and Power Considerations',
        content:
          '**Hardware is the main up-front cost — the core software stack is free.** Home Assistant, Ollama, and Frigate are free and open-source software, and many local models are free to download under their own licences; the mini PC is the main budget line, with electricity and recording storage as running costs.',
        items: [
          '**Hardware cost by tier:** budget N150 box ~$330–360; balanced Ryzen 7/9 box ~$799 (24 GB/1 TB, official store, 2026-10-25); step-up NPU box ~$1,299–1,599.',
          '**Power for a 24/7 box:** idle draw is broadly similar across all five units in this guide (roughly 7–14W), but sustained AI-inference load varies more — an N150 box draws noticeably less under load (~21–32W) than a Ryzen 7/9 box running a 7B model (~45W or more). For a box that runs around the clock, that difference adds up over a year more than peak benchmark performance does.',
          'Manufacturer-published TDP figures set the upper bound (N150: 6W; 8845HS/8945HS: 45W, configurable up to 70W on some boards; HX 370: configurable 15–54W) — actual draw depends on workload and BIOS power-mode settings.',
        ],
      },
      setupNotes: {
        id: 'setup-notes',
        title: 'Setup Notes',
        content:
          '**Run Home Assistant OS or a container, install Ollama, and confirm the iGPU/NPU is used for inference.** Keep the box wired to your network for reliability.',
        items: [
          'Install Home Assistant — see [getting started](/smart-home/home-assistant-getting-started).',
          'Install Ollama and pull a small model — see [how to install Ollama](/local-llms/how-to-install-ollama).',
          'Wire Ollama into Home Assistant — see [the Ollama integration guide](/smart-home/home-assistant-ollama-integration).',
        ],
        note: 'Recommended software stack: for a single-purpose box, Home Assistant OS (HAOS) installed directly is the simplest path — it manages its own updates and add-ons with the least setup friction. If you want to run Frigate, Ollama, and Home Assistant as separate, independently updatable services on one machine — or plan to add other self-hosted apps later — a Proxmox (or similar hypervisor) layer with HAOS in its own VM and Frigate/Ollama in containers gives more flexibility at the cost of extra setup time. For Ollama specifically: pull a quantized model (Q4_K_M is a reasonable default for RAM-constrained boxes), and confirm GPU offload is active — on AMD iGPUs this typically means the Vulkan or ROCm backend is being used rather than falling back to CPU-only inference, which is significantly slower.',
      },
      faqSection: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          { q: 'Can one mini PC do both Home Assistant and a local LLM?', a: 'Yes. A mini PC with enough RAM and a capable integrated GPU or NPU runs Home Assistant and a small local LLM together, and can add Whisper and Frigate. This single-box approach is the simplest way to get a local-AI smart home.' },
          { q: 'How much RAM do I need?', a: 'Enough to hold your target model plus Home Assistant and any add-ons. A small model needs only modest RAM, while running a 7B model comfortably alongside the hub benefits from ample RAM. Match RAM to the largest model you plan to run.' },
          { q: 'Intel or AMD for a Home Assistant mini PC?', a: 'Both work. A low-power Intel N-series box is cheapest for light use; an AMD Ryzen or Intel Core i mini PC with a strong integrated GPU handles a 7B model better. Choose based on the model size and latency you want.' },
          { q: 'What is the cheapest mini PC that runs a local LLM?', a: 'A low-power Intel N-series mini PC is the cheapest that can run Home Assistant plus a very small model, though responses are slower. For a snappier 7B-class assistant, step up to a Ryzen or Core i mini PC with a strong iGPU.' },
          { q: 'How much does the whole setup cost, including software?', a: 'Hardware is the main up-front cost. Home Assistant, Ollama, and Frigate are free and open-source software, and many local models are free to download under their own licences (check each model\'s licence for commercial use). Running costs include electricity and, if you record video, storage. Hardware ranges from about $330 for an N150 box to around $1,299+ for the strongest NPU-equipped option in this guide.' },
          { q: 'Home Assistant Green or a mini PC?', a: 'It depends on whether you want local AI. Home Assistant Green is the official plug-and-play box and is enough for automations alone. Running a local language model through Ollama, Frigate object detection, or Whisper on the same device is outside what it is designed for; for that you would typically add a mini PC, or run those services on a separate machine on your network. If you want only Home Assistant today but plan local AI later, an Intel N150 mini PC from about $330 saves buying twice.' },
          { q: 'Are there mini PCs with Home Assistant preinstalled?', a: 'Occasionally, but it is rarely worth paying for. The official preinstalled route is the project\'s own Home Assistant devices; on ordinary mini PCs a preinstalled system is mostly a surcharge for a step you can do yourself in about 15 minutes. You write the Home Assistant OS image to the internal drive, using a USB installer stick or a live system. RAM and storage that fit your goal matter more than preinstallation.' },
          { q: 'What should I look for when buying a mini PC for Home Assistant?', a: 'Four things: RAM, storage, networking, and TDP. Home Assistant alone runs on 8 GB; once a 7B-class model should run alongside it, 16 GB is the lower limit and 32 GB is comfortable. An NVMe SSD instead of eMMC avoids database bottlenecks. 2.5 Gbit Ethernet helps with several cameras. TDP decides continuous power draw and noise: 6 W for the Intel N series versus 45 W and more for Ryzen 7/9 boxes.' },
          { q: 'Is there a fanless mini PC for Home Assistant?', a: 'Fully fanless enclosures are a separate, usually more expensive category. The budget N150 boxes in this guide are not fanless but are close to silent in use: at 6 W TDP the fan is barely audible day to day. For a box in a living space that is the deciding point in practice. Ryzen 7/9 boxes at 45–70 W are clearly audible under AI load and belong in a utility room.' },
          { q: 'Which computer is suitable for Home Assistant?', a: 'Mini PC, computer and desktop mean the same thing here: the choice depends on the goal, not the form factor. For Home Assistant plus a small model, an Intel N150 mini PC from about $330 is enough. For Frigate object detection together with a 7B model, a Ryzen 7/9 box with 32 GB is the right class, such as the Beelink SER8; its 24 GB configuration was about $799, and 32 GB costs more. An NPU box only pays off once language models should run on the device permanently.' },
          { q: 'Intel N100 or N150 for Home Assistant?', a: 'Both are enough for Home Assistant. The N150 is the newer revision of the same efficiency class with slightly higher clock speeds; the roughly 6 W TDP does not change. For automations, add-ons and a small model the two differ little day to day. Both hit the same limit: for a responsive 7B-class model together with Frigate this class is too weak.' },
          { q: 'Is a mini PC suitable as an AI and smart-home server on a home network?', a: 'Yes, but not in the budget class. A Ryzen 7/9 box with 32 GB exposes an OpenAI-compatible endpoint through Ollama on the home network, which Home Assistant and other devices can share. Under sustained load, N150 boxes draw about 21–32 W and Ryzen boxes clearly more. An N150 box works as an AI server only for very small models.' },
        ],
      },
      unitReviews: {
        id: 'unit-reviews',
        title: 'Full Reviews of Each Mini PC',
        content:
          '**Each mini PC below has a dedicated page covering configuration, compatibility, and buying considerations.**',
        items: [
          '[Beelink SER8 — full review](/smart-home/beelink-ser8-local-ai-review)',
          '[GEEKOM A9 Max — full review](/smart-home/geekom-a9-max-local-ai-review)',
          '[Minisforum UM890 Pro — full review](/smart-home/minisforum-um890-pro-local-ai-review)',
          '[Beelink EQ14 — full review](/smart-home/beelink-eq14-local-ai-review)',
          '[GMKtec G3 Plus — full review](/smart-home/gmktec-g3-plus-local-ai-review)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Best Hardware for a Local Smart Home](/smart-home/best-hardware-for-local-smart-home) — Pi vs mini PC vs NAS vs server',
          '[Running Your Smart Home on a Local LLM](/smart-home/local-llm-smart-home-complete-guide) — what the box runs',
          '[Connect Ollama to Home Assistant](/smart-home/home-assistant-ollama-integration) — wire the model in',
          '[Best Mini PCs for Local LLMs](/local-llms/best-mini-pcs-local-llm) — cross-cluster: VRAM and hardware depth',
          '[Local AI Security Cameras](/smart-home/local-ai-security-camera) — storage and camera-count planning for Frigate',
          '[No-Cloud Balcony Solar with Home Assistant](/balcony-solar/home-assistant-balcony-solar-no-cloud) — monitor solar output locally from the same box',
          '[NVIDIA Jetson Orin Nano for Smart Home AI: Review (2026)](/smart-home/nvidia-jetson-orin-nano-smart-home-review) — GPU-class alternative to a mini PC',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Best Mini PCs for Home Assistant + Local AI (2026)',
      description: 'Best mini PC for Home Assistant 2026: Beelink SER8 for Frigate + a 7B model, N150 boxes (~$330–360) for budget, GEEKOM A9 Max for AI.',
      url: 'https://www.promptquorum.com/smart-home/best-mini-pc-home-assistant-local-ai',
      inLanguage: 'en',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-13',
      about: [{ '@type': 'Thing', name: 'Mini PC' }, { '@type': 'Thing', name: 'Home Assistant' }, { '@type': 'Thing', name: 'Local LLM' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'en',
      mainEntity: [
        { '@type': 'Question', name: 'Can one mini PC do both Home Assistant and a local LLM?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. A mini PC with enough RAM and a capable iGPU or NPU runs Home Assistant and a small local LLM together, and can add Whisper and Frigate.' } },
        { '@type': 'Question', name: 'How much RAM do I need?', acceptedAnswer: { '@type': 'Answer', text: 'Enough to hold your target model plus Home Assistant and add-ons. A small model needs modest RAM; running a 7B model comfortably benefits from ample RAM.' } },
        { '@type': 'Question', name: 'Intel or AMD for a Home Assistant mini PC?', acceptedAnswer: { '@type': 'Answer', text: 'Both work. A low-power Intel N-series box is cheapest for light use; an AMD Ryzen or Intel Core i mini PC with a strong iGPU handles a 7B model better.' } },
        { '@type': 'Question', name: 'What is the cheapest mini PC that runs a local LLM?', acceptedAnswer: { '@type': 'Answer', text: 'A low-power Intel N-series mini PC can run Home Assistant plus a very small model, though slower. For a snappier 7B assistant, step up to a Ryzen or Core i box with a strong iGPU.' } },
        { '@type': 'Question', name: 'How much does the whole setup cost, including software?', acceptedAnswer: { '@type': 'Answer', text: 'Hardware is the main up-front cost. Home Assistant, Ollama, and Frigate are free and open-source software, and many local models are free to download under their own licences (check each model\'s licence for commercial use). Running costs include electricity and, if you record video, storage. Hardware ranges from about $330 for an N150 box to around $1,299+ for the strongest NPU-equipped option in this guide.' } },
        { '@type': 'Question', name: 'Home Assistant Green or a mini PC?', acceptedAnswer: { '@type': 'Answer', text: 'It depends on whether you want local AI. Home Assistant Green is the official plug-and-play box and is enough for automations alone. Running a local language model through Ollama, Frigate object detection, or Whisper on the same device is outside what it is designed for; for that you would typically add a mini PC, or run those services on a separate machine on your network. If you want only Home Assistant today but plan local AI later, an Intel N150 mini PC from about $330 saves buying twice.' } },
        { '@type': 'Question', name: 'Are there mini PCs with Home Assistant preinstalled?', acceptedAnswer: { '@type': 'Answer', text: 'Occasionally, but it is rarely worth paying for. The official preinstalled route is the project\'s own Home Assistant devices; on ordinary mini PCs a preinstalled system is mostly a surcharge for a step you can do yourself in about 15 minutes. You write the Home Assistant OS image to the internal drive, using a USB installer stick or a live system. RAM and storage that fit your goal matter more than preinstallation.' } },
        { '@type': 'Question', name: 'What should I look for when buying a mini PC for Home Assistant?', acceptedAnswer: { '@type': 'Answer', text: 'Four things: RAM, storage, networking, and TDP. Home Assistant alone runs on 8 GB; once a 7B-class model should run alongside it, 16 GB is the lower limit and 32 GB is comfortable. An NVMe SSD instead of eMMC avoids database bottlenecks. 2.5 Gbit Ethernet helps with several cameras. TDP decides continuous power draw and noise: 6 W for the Intel N series versus 45 W and more for Ryzen 7/9 boxes.' } },
        { '@type': 'Question', name: 'Is there a fanless mini PC for Home Assistant?', acceptedAnswer: { '@type': 'Answer', text: 'Fully fanless enclosures are a separate, usually more expensive category. The budget N150 boxes in this guide are not fanless but are close to silent in use: at 6 W TDP the fan is barely audible day to day. For a box in a living space that is the deciding point in practice. Ryzen 7/9 boxes at 45–70 W are clearly audible under AI load and belong in a utility room.' } },
        { '@type': 'Question', name: 'Which computer is suitable for Home Assistant?', acceptedAnswer: { '@type': 'Answer', text: 'Mini PC, computer and desktop mean the same thing here: the choice depends on the goal, not the form factor. For Home Assistant plus a small model, an Intel N150 mini PC from about $330 is enough. For Frigate object detection together with a 7B model, a Ryzen 7/9 box with 32 GB is the right class, such as the Beelink SER8; its 24 GB configuration was about $799, and 32 GB costs more. An NPU box only pays off once language models should run on the device permanently.' } },
        { '@type': 'Question', name: 'Intel N100 or N150 for Home Assistant?', acceptedAnswer: { '@type': 'Answer', text: 'Both are enough for Home Assistant. The N150 is the newer revision of the same efficiency class with slightly higher clock speeds; the roughly 6 W TDP does not change. For automations, add-ons and a small model the two differ little day to day. Both hit the same limit: for a responsive 7B-class model together with Frigate this class is too weak.' } },
        { '@type': 'Question', name: 'Is a mini PC suitable as an AI and smart-home server on a home network?', acceptedAnswer: { '@type': 'Answer', text: 'Yes, but not in the budget class. A Ryzen 7/9 box with 32 GB exposes an OpenAI-compatible endpoint through Ollama on the home network, which Home Assistant and other devices can share. Under sustained load, N150 boxes draw about 21–32 W and Ryzen boxes clearly more. An N150 box works as an AI server only for very small models.' } },
      ],
    },
  },

  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-04-25',
    theme: 'Decision & Comparison',
    designSkin: 'hub',
    affiliateDisclosure: true,
    title: 'أفضل ⁨Mini PCs⁩ لـ ⁨Home Assistant⁩ + الذكاء الاصطناعي المحلي (⁨2026⁩)',
    seoTitle: 'أفضل ⁨Mini PC⁩ لـ ⁨Home Assistant + LLM⁩ محلي ⁨2026⁩',
    intro:
      'أفضل mini PC لـ Home Assistant مع نموذج LLM محلي على صندوق واحد في 2026 هو Beelink SER8 (Ryzen 7 8845HS، Radeon 780M، 24 GB) بنحو ‎$799‎ (سعر قائمة Beelink في 25 أكتوبر 2026)، إذ يشغّل المركز وFrigate ونموذج 7B عبر Ollama. وبميزانية محدودة، يشغّل صندوق Intel N150 مثل Beelink EQ14 أو GMKtec G3 Plus (نحو ‎$330–360‎) Home Assistant ونموذجًا صغيرًا. وللحصول على أقوى ذكاء اصطناعي على الجهاز ورؤية، يرتقي GEEKOM A9 Max (Ryzen AI 9 HX 370، نحو ‎$1,299–1,599‎) خطوة أخرى. يقارن هذا الدليل الشرائي الأجهزة الخمسة المحددة جنبًا إلى جنب، ويقدّم توصية مباشرة لكل حالة استخدام، ويغطي ملاحظات الإعداد — مع إحالات متقاطعة إلى دليل أجهزة local-llms لتفاصيل VRAM.',
    metaDescription:
      'أفضل mini PC لـ Home Assistant 2026: Beelink SER8 لـ Frigate، وأجهزة N150 (‎$330–360‎) للميزانية، وGEEKOM A9 Max للذكاء الاصطناعي.',
    heroImage: '/images/best-mini-pc-home-assistant-local-ai-class-comparison-hero-ar.webp',
    twitterDescription:
      'أفضل mini PC لـ Home Assistant 2026: Beelink SER8 يشغّل Frigate + نموذج 7B على Ollama؛ صناديق Intel N150 الاقتصادية (نحو ‎$330–360‎)؛ GEEKOM A9 Max (نحو ‎$1,299+‎) لذكاء اصطناعي على الجهاز. مقارنة 5 أجهزة.',
    readTime: '10 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    audience: 'المشترون الذين يختارون mini PC لـ Home Assistant والذكاء الاصطناعي المحلي',
    primaryTerm: 'best mini PC Home Assistant local AI',
    targetKeywords: [
      'أفضل mini pc home assistant ذكاء اصطناعي محلي',
      'mini pc home assistant llm',
      'أجهزة home assistant ذكاء اصطناعي محلي',
      'mini pc ollama home assistant',
      'home assistant mini pc 2026',
    ],
    leadAnswerBlock:
      '**أفضل mini PC شامل لـ Home Assistant مع نموذج LLM محلي في 2026 هو Beelink SER8 (Ryzen 7 8845HS، Radeon 780M، 24 GB) بنحو ‎$799‎ (سعر قائمة Beelink في 25 أكتوبر 2026) — يشغّل المركز وFrigate ونموذج 7B على Ollama على صندوق واحد.** لبناء اقتصادي أو شبه صامت، يشغّل صندوق Intel N150 مثل Beelink EQ14 أو GMKtec G3 Plus (نحو ‎$330–360‎) Home Assistant ونموذجًا صغيرًا. وللحصول على أقوى ذكاء اصطناعي على الجهاز، يرتقي GEEKOM A9 Max (نحو ‎$1,299–1,599‎) خطوة أخرى. أعطِ الأولوية لـ RAM وiGPU على تردد CPU الخام لزمن استجابة الذكاء الاصطناعي.',
    quickAnswerTop: {
      ar: {
        question: 'ما أفضل mini PC لـ Home Assistant والذكاء الاصطناعي المحلي في 2026؟',
        answer:
          'لمعظم الناس، Beelink SER8 (Ryzen 7 8845HS، Radeon 780M، 24 GB، نحو ‎$799‎ بسعر قائمة Beelink في 25 أكتوبر 2026) هو أفضل اختيار — iGPU القوية تشغّل نموذج 7B على Ollama إلى جانب Home Assistant وFrigate وWhisper. بميزانية محدودة أو لصندوق شبه صامت، يشغّل mini PC بـ Intel N150 مثل Beelink EQ14 أو GMKtec G3 Plus (نحو ‎$330–360‎) Home Assistant مع نموذج صغير. وللحصول على أقوى ذكاء اصطناعي على الجهاز ورؤية، يرتقي mini PC بـ Ryzen AI مثل GEEKOM A9 Max (نحو ‎$1,299–1,599‎) خطوة أخرى.',
        bullets: [
          'الأفضل شاملًا: Beelink SER8 (Ryzen 7 8845HS، 24 GB) نحو ‎$799‎ (سعر قائمة Beelink في 25 أكتوبر 2026) — HA + Frigate + نموذج 7B على Ollama',
          'اقتصادي / شبه صامت: Intel N150 (Beelink EQ14، GMKtec G3 Plus) نحو ‎$330–360‎ — HA + نموذج صغير',
          'الأفضل للذكاء الاصطناعي المحلي: GEEKOM A9 Max (Ryzen AI 9 HX 370) نحو ‎$1,299–1,599‎ — أقوى iGPU + NPU للرؤية',
          'أعطِ الأولوية لـ RAM وiGPU قادرة على تردد CPU؛ RAM أكثر يستوعب نموذجًا أكبر',
          'راجع دليل أجهزة local-llms لتفاصيل VRAM',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'ملخص سريع', anchor: 'tldr' },
      { label: 'اختيارات سريعة', anchor: 'quick-picks' },
      { label: 'ما تحتاجه لـ HA + LLM', anchor: 'what-you-need' },
      { label: 'مقارنة الأجهزة الخمسة', anchor: 'mini-pc-picks' },
      { label: 'المقارنة', anchor: 'comparison' },
      { label: 'مدى الملاءمة بلمحة', anchor: 'ai-capabilities' },
      { label: 'الأفضل لـ…', anchor: 'best-for' },
      { label: 'الميزانية مقابل الأداء', anchor: 'budget-performance' },
      { label: 'أيهما يجب أن تشتري؟', anchor: 'which-to-buy' },
      { label: 'التكلفة الإجمالية واستهلاك الطاقة', anchor: 'cost-and-power' },
      { label: 'ملاحظات الإعداد', anchor: 'setup-notes' },
      { label: 'أسئلة شائعة', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'أفضل mini PC لـ Home Assistant مع نموذج LLM محلي يمتلك RAM وافرًا وiGPU أو NPU قادرة لتشغيل المركز ونموذج صغير على صندوق واحد.' },
      { type: 'plain-terms', content: 'mini PC هو حاسوب صغير منخفض الطاقة يمكنه تشغيل منزلك الذكي بالكامل مع نموذج ذكاء اصطناعي محلي. أهم شيئين هما RAM (كافٍ لاستيعاب النموذج والمركز) وشريحة رسومات أو NPU قادرة (لإبقاء الذكاء الاصطناعي سريع الاستجابة). تردد CPU يهم أقل.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'ملخص سريع',
        isTldr: true,
        items: [
          'أعطِ الأولوية لـ RAM وGPU متكاملة أو NPU قادرة على تردد CPU الخام',
          'mini PC اقتصادي بـ Intel N150 (نحو ‎$330–360‎) يشغّل Home Assistant ونموذجًا صغيرًا',
          'mini PC بـ Ryzen 7/9 مع iGPU قوية (نحو ‎$799‎، سعر قائمة Beelink في 25 أكتوبر 2026) يتعامل مع نموذج 7B إلى جانب المركز',
          'mini PC بـ Ryzen AI مزوّد بـ NPU (نحو ‎$1,299+‎) هو الخيار الأقوى للذكاء الاصطناعي على الجهاز والرؤية',
          'يمكن لـ mini PC واحد تشغيل Home Assistant وOllama وWhisper وFrigate معًا',
          'راجع دليل أجهزة local-llms متعدد العناقيد لتفاصيل VRAM',
        ],
      },
      quickPicks: {
        id: 'quick-picks',
        title: 'اختيارات سريعة',
        content:
          '**ثلاث تكوينات تغطي معظم إعدادات Home Assistant + الذكاء الاصطناعي المحلي.** اختر حسب الميزانية وحجم النموذج الذي تريد تشغيله.',
        items: [
          '**الأفضل شاملًا — Beelink SER8 (24 GB):** يشغّل Home Assistant وFrigate ونموذج 7B على Ollama على صندوق واحد. كان ‎$799‎ سعر القائمة الرسمي في متجر Beelink لتكوين ‎24 GB / 1 TB‎ بتاريخ 2026-10-25؛ وفي 2026-12-26 لم يعد المتجر يعرض هذا الطراز. تكوين ‎32 GB‎ أغلى — راجع العرض الحالي.',
          '**الأفضل اقتصاديًا — Beelink EQ14 أو GMKtec G3 Plus (Intel N150):** يشغّل Home Assistant مع نموذج صغير (1–3B) بنحو ‎$330–360‎.',
          '**الأفضل للذكاء الاصطناعي المحلي — GEEKOM A9 Max (Ryzen AI 9 HX 370):** أقوى iGPU وNPU للرؤية على الجهاز؛ عادةً بين ‎$1,299‎ و‎$1,599‎ حسب التكوين والبائع.',
        ],
        affiliateLinks: [
          { label: 'Beelink SER8 على Amazon.ae', url: 'https://www.amazon.ae/s?k=Beelink+SER8', productName: 'Beelink SER8', productCategory: 'Mini PC' },
          { label: 'راجع سعر EQ14 ←', url: 'https://www.bee-link.com/products/beelink-eq14-n150', productName: 'Beelink EQ14', productCategory: 'Mini PC' },
          { label: 'Beelink EQ14 على Amazon.ae', url: 'https://www.amazon.ae/s?k=Beelink+EQ14', productName: 'Beelink EQ14', productCategory: 'Mini PC' },
          { label: 'راجع سعر A9 Max ←', url: 'https://www.geekompc.com/geekom-a9-max-mini-pc/', productName: 'GEEKOM A9 Max', productCategory: 'Mini PC' },
          { label: 'GEEKOM A9 Max على Amazon.ae', url: 'https://www.amazon.ae/s?k=GEEKOM+A9+Max', productName: 'GEEKOM A9 Max', productCategory: 'Mini PC' },
        ],
        note: 'الأسعار — أسعار القائمة الرسمية بالدولار الأمريكي في المتاجر الرسمية. جرى التحقق من EQ14 وG3 Plus وUM890 Pro في 2026-12-26. أما أرقام SER8 (8845HS) وA9 Max (HX 370) فسُجّلت في 2026-10-25؛ وفي 2026-12-26 لم يعد متجر Beelink يعرض SER8 8845HS. تتغيّر أسعار mini PC بسرعة، وقد تختلف أسعار البائعين الخارجيين (غير موثّقة هنا)؛ تأكد من العرض الحالي قبل الشراء.',
      },
      whatYouNeed: {
        id: 'what-you-need',
        title: 'ما تحتاجه لـ HA + LLM على صندوق واحد',
        content:
          '**تحتاج RAM كافيًا لاستيعاب النموذج مع Home Assistant، وiGPU أو NPU قادرة لإبقاء النموذج سريع الاستجابة.** تردد CPU ثانوي لهذا حمل العمل.',
        items: [
          'RAM: حيّز كافٍ لحجم النموذج الذي تريده مع المركز والإضافات.',
          'الرسومات/NPU: GPU متكاملة أو NPU قادرة تخفض زمن استجابة LLM وWhisper.',
          'التخزين: مساحة للتسجيلات إذا شغّلت أيضًا Frigate — راجع [كاميرات الأمان بالذكاء الاصطناعي المحلي](/ar/smart-home/local-ai-security-camera).',
        ],
      },
      productCards: {
        id: 'mini-pc-picks',
        title: 'مقارنة الأجهزة الخمسة',
        content:
          '**ثلاث فئات تغطي معظم الاحتياجات: N-series منخفض الطاقة للذكاء الاصطناعي الخفيف، وRyzen/Core i مع iGPU قوية لنموذج 7B، وmini PCs مجهّزة بـ NPU للذكاء الاصطناعي الفعال على الجهاز.** فيما يلي الغرض من كل جهاز من الأجهزة الخمسة المحددة في هذا الدليل، بناءً على مواصفاته المنشورة — وليس اختبارات مستقلة أجرتها PromptQuorum.',
        rankedItems: [
          {
            rank: 1,
            name: 'Beelink SER8',
            tagline: 'الأفضل شاملًا لـ Home Assistant + نموذج 7B',
            verdict:
              'بمعالج Ryzen 7 8845HS وiGPU من طراز Radeon 780M، من المتوقع أن يكون هذا أقوى خيار جهاز واحد في هذا الدليل لتشغيل Home Assistant وFrigate ونموذج من فئة 7B على Ollama معًا. iGPU طراز 780M — وليس NPU — هو من يؤدي العمل الأثقل في استدلال LLM المحلي. تشير اختبارات مجتمعية مستقلة لتشغيل نموذج 7B مكمّم (Q4_K_M) عبر [llama.cpp مع تسريع Vulkan](https://github.com/ggml-org/llama.cpp/discussions/10879) على Radeon 780M إلى نحو ‎8–18‎ رمزًا/ثانية حسب النموذج المحدد وطول السياق — مرجع مفيد، لكنه ليس قياسًا أجرته PromptQuorum على هذا الجهاز بالتحديد.',
            pros: [
              'GPU متكاملة قوية لنماذج فئة 7B',
              'ذاكرة 24 GB من RAM (قابلة للترقية) تترك حيّزًا للمركز والإضافات',
              'يتعامل مع Home Assistant وFrigate وWhisper على صندوق واحد',
              'استهلاك الطاقة عند الخمول معتدل لفئة أدائه (راجع جدول المقارنة)',
              'منفذ ‎2.5GbE‎ واحد لاتصال سلكي موثوق',
            ],
            cons: [
              'أغلى من صندوق N150',
              'استهلاك طاقة أعلى تحت حِمل الذكاء الاصطناعي مقارنةً بصندوق منخفض الطاقة',
              'مبالغ فيه إذا كنت تحتاج Home Assistant فقط دون ذكاء اصطناعي محلي',
            ],
            affiliateLinks: [
              { label: 'Beelink SER8 على Amazon.ae', url: 'https://www.amazon.ae/s?k=Beelink+SER8', productName: 'Beelink SER8', productCategory: 'Mini PC' },
            ],
          },
          {
            rank: 2,
            name: 'Beelink EQ14',
            tagline: 'الاختيار الاقتصادي لـ Home Assistant + نموذج صغير',
            verdict:
              'شريحة Intel N150 مصمّمة بقدرة حرارية ‎6W‎ للكفاءة لا للإنتاجية — يُتوقع أن تشغّل Home Assistant ونموذجًا بحجم 1–3B بارتياح، لكن نموذج 7B سيكون على الأرجح أبطأ بوضوح على هذه الفئة من الأجهزة.',
            pros: [
              'أقل نقطة سعرية في هذا الدليل',
              'استهلاك طاقة منخفض جدًا عند الخمول، مناسب لصندوق يعمل على مدار الساعة',
              'التشغيل شبه الصامت شائع في هذه الفئة من الاستهلاك',
            ],
            cons: [
              'أبطأ في أي شيء يفوق نموذجًا صغيرًا',
              'حيّز RAM أقل من خيارات فئة Ryzen',
              'ليس خيارًا قويًا إذا كنت تخطط لإضافة Frigate مع عدة كاميرات',
            ],
            affiliateLinks: [
              { label: 'راجع السعر ←', url: 'https://www.bee-link.com/products/beelink-eq14-n150' },
              { label: 'Beelink EQ14 على Amazon.ae', url: 'https://www.amazon.ae/s?k=Beelink+EQ14', productName: 'Beelink EQ14', productCategory: 'Mini PC' },
            ],
          },
          {
            rank: 3,
            name: 'GMKtec G3 Plus',
            tagline: 'بديل اقتصادي لـ EQ14',
            verdict:
              'نفس فئة Intel N150 مثل EQ14، مع فارق ملحوظ هو أن ذاكرة RAM قابلة للاستبدال من المستخدم (SO-DIMM) في معظم التكوينات بدلًا من كونها ملحومة — يستحق التحقق إذا كنت تريد ترقية RAM لاحقًا.',
            pros: [
              'ملف سعر وأداء مشابه لـ EQ14',
              'RAM قابلة للترقية (SO-DIMM، حتى 32 GB) في بعض التكوينات',
              'توسعة تخزين ‎M.2‎ مزدوجة لتسجيلات Frigate',
            ],
            cons: [
              'نفس سقف أداء الذكاء الاصطناعي مثل صناديق فئة N150 الأخرى',
              'التوفر والتكوين الدقيق يختلفان حسب البائع',
            ],
            affiliateLinks: [
              { label: 'راجع السعر ←', url: 'https://www.gmktec.com/products/nucbox-g3-plus-enhanced-performance-mini-pc-with-intel-n150-processor' },
              { label: 'GMKtec G3 Plus على Amazon.ae', url: 'https://www.amazon.ae/s?k=GMKtec+G3+Plus', productName: 'GMKtec G3 Plus', productCategory: 'Mini PC' },
            ],
          },
          {
            rank: 4,
            name: 'Minisforum UM890 Pro',
            tagline: 'بديل أعلى أداءً لـ SER8',
            verdict:
              'مبني حول معالج Ryzen 9 8945HS بقدرة حرارية قابلة للتكوين تصل إلى ‎70W‎ — يُتوقع أن يقدّم إنتاجية ذكاء اصطناعي مستدامة مماثلة أو أعلى قليلًا من SER8 عند تكوينه بـ 32 GB من RAM، مقابل استهلاك طاقة أعلى تحت الحِمل.',
            pros: [
              'قدرة حرارية قابلة للتكوين لأداء مستدام أكبر تحت الحِمل',
              'نفس فئة iGPU الموجودة في SER8',
              'التسعير بدون تجهيزات يمنح مرونة في اختيار RAM/التخزين الخاص بك',
            ],
            cons: [
              'استهلاك طاقة أعلى تحت الحِمل المستمر مقارنةً بـ SER8',
              'الوحدات بدون تجهيزات تتطلب شراء RAM والتخزين بشكل منفصل',
              'السعر النهائي قد يتغيّر مع تكاليف الاستيراد',
            ],
            affiliateLinks: [
              { label: 'راجع السعر ←', url: 'https://store.minisforum.com/products/minisforum-um890pro-mini-pc' },
              { label: 'Minisforum UM890 Pro على Amazon.ae', url: 'https://www.amazon.ae/s?k=Minisforum+UM890+Pro', productName: 'Minisforum UM890 Pro', productCategory: 'Mini PC' },
            ],
          },
          {
            rank: 5,
            name: 'GEEKOM A9 Max',
            tagline: 'الأفضل للذكاء الاصطناعي المحلي والرؤية على الجهاز',
            verdict:
              'يجمع Ryzen AI 9 HX 370 بين iGPU قوية من طراز Radeon 890M وNPU مخصصة. بالنسبة لاستدلال LLM المحلي، يُتوقع أن تظل iGPU تؤدي معظم العمل — تظهر ميزة NPU في مهام الرؤية مثل كشف الأجسام في Frigate، وليس في إنتاجية LLM الخام.',
            pros: [
              'أقوى iGPU (Radeon 890M) في هذا الدليل',
              'تُخفف NPU جزءًا من عمل كشف الرؤية عن CPU/GPU',
              'ذاكرة RAM قابلة للتوسيع حتى 128 GB لتشغيل نماذج أكبر إلى جانب المركز',
            ],
            cons: [
              'أعلى سعر في هذا الدليل بفارق كبير',
              'لا تسرّع NPU دردشة LLM المحلية بشكل ملموس — لا تشترِ هذا الجهاز متوقعًا تحسينًا في LLM مدفوعًا بـ NPU',
              'قدرة أكبر مما تحتاجه معظم إعدادات Home Assistant فعليًا',
            ],
            affiliateLinks: [
              { label: 'راجع السعر ←', url: 'https://www.geekompc.com/geekom-a9-max-mini-pc/' },
              { label: 'GEEKOM A9 Max على Amazon.ae', url: 'https://www.amazon.ae/s?k=GEEKOM+A9+Max', productName: 'GEEKOM A9 Max', productCategory: 'Mini PC' },
            ],
          },
        ],
      },
      comparison: {
        id: 'comparison',
        itemHeadings: true,
        title: 'المقارنة',
        content:
          '**طابق الجهاز مع نموذجك المستهدف وميزانيتك.** الأسعار وأرقام استهلاك الطاقة ومواصفات الاتصال تقريبية، مستمدة من قوائم الشركات المصنّعة وأسعار القوائم الرسمية ومراجعات أجهزة مستقلة — تأكد من القائمة الحالية قبل الشراء.',
        columns: ['الجهاز', 'CPU', 'GPU/iGPU', 'RAM (المُعلنة/الأقصى)', 'الشبكة السلكية', 'التخزين', 'سعر القائمة الرسمي', 'استهلاك الطاقة عند الخمول/النموذجي', 'الأفضل لـ'],
        rows: [
          { 'الجهاز': '[Beelink EQ14](/smart-home/beelink-eq14-local-ai-review)', 'CPU': 'Intel N150', 'GPU/iGPU': 'Intel UHD (متكاملة)', 'RAM (المُعلنة/الأقصى)': '16 GB / أقصى 16 GB (منفذ SO-DIMM واحد)', 'الشبكة السلكية': 'منفذا ‎2.5GbE‎', 'التخزين': 'منفذا ‎M.2 NVMe‎', 'سعر القائمة الرسمي': '‎$359‎', 'استهلاك الطاقة عند الخمول/النموذجي': '‎8–10W‎ خمول، ‎21–32W‎ تحت الحِمل', 'الأفضل لـ': 'HA + نموذج صغير' },
          { 'الجهاز': '[GMKtec G3 Plus](/smart-home/gmktec-g3-plus-local-ai-review)', 'CPU': 'Intel N150', 'GPU/iGPU': 'Intel UHD (متكاملة)', 'RAM (المُعلنة/الأقصى)': '16 GB / رسميًا 16 GB، وأُفيد بـ 32 GB (منفذ SO-DIMM واحد)', 'الشبكة السلكية': 'منفذ ‎2.5GbE‎ واحد', 'التخزين': 'منفذا ‎M.2‎ (‎2280 NVMe‎ حتى ‎4TB‎ + ‎2242 SATA‎ حتى ‎2TB‎)', 'سعر القائمة الرسمي': '‎$329.99‎', 'استهلاك الطاقة عند الخمول/النموذجي': '‎9–14W‎ خمول، ‎21–32W‎ تحت الحِمل', 'الأفضل لـ': 'HA + نموذج صغير، مرونة في الميزانية' },
          { 'الجهاز': '[Beelink SER8](/smart-home/beelink-ser8-local-ai-review)', 'CPU': 'Ryzen 7 8845HS', 'GPU/iGPU': 'Radeon 780M', 'RAM (المُعلنة/الأقصى)': '24 GB / حتى 256 GB (منفذا ‎DDR5 SO-DIMM‎)', 'الشبكة السلكية': 'منفذ ‎2.5GbE‎ واحد', 'التخزين': 'منفذا ‎M.2 PCIe 4.0‎ (حتى ‎8TB‎ مجتمعة)', 'سعر القائمة الرسمي': '‎$799‎ (24GB/1TB)', 'استهلاك الطاقة عند الخمول/النموذجي': '‎7–10W‎ خمول، ‎45W+‎ تحت حِمل ذكاء اصطناعي مستدام', 'الأفضل لـ': 'HA + Frigate + نموذج 7B' },
          { 'الجهاز': '[Minisforum UM890 Pro](/smart-home/minisforum-um890-pro-local-ai-review)', 'CPU': 'Ryzen 9 8945HS', 'GPU/iGPU': 'نفس فئة SER8', 'RAM (المُعلنة/الأقصى)': '32 GB / حتى 96 GB (منفذا ‎DDR5 SO-DIMM‎)', 'الشبكة السلكية': 'منفذا ‎2.5GbE‎', 'التخزين': 'منفذا ‎M.2 NVMe‎ + ‎OCuLink‎ للتوسعة الخارجية', 'سعر القائمة الرسمي': '‎$1,039‎ (32GB/1TB) / ‎$479‎ بدون تجهيزات', 'استهلاك الطاقة عند الخمول/النموذجي': '‎7–9W‎ خمول، ‎54–90W‎ تحت حِمل مستمر', 'الأفضل لـ': 'مشابه لـ SER8، أكثر قابلية للتكوين' },
          { 'الجهاز': '[GEEKOM A9 Max](/smart-home/geekom-a9-max-local-ai-review)', 'CPU': 'Ryzen AI 9 HX 370', 'GPU/iGPU': 'Radeon 890M + NPU', 'RAM (المُعلنة/الأقصى)': '32 GB / حتى 128 GB (منفذا ‎DDR5 SO-DIMM‎)', 'الشبكة السلكية': 'منفذا ‎2.5GbE‎', 'التخزين': 'منفذا ‎M.2 NVMe‎', 'سعر القائمة الرسمي': '‎$1,299–1,599‎ (HX 370)', 'استهلاك الطاقة عند الخمول/النموذجي': '‎7–9W‎ خمول، ‎20–34W‎ استخدام نموذجي', 'الأفضل لـ': 'أقوى ذكاء اصطناعي على الجهاز + رؤية' },
        ],
        items: [
          'أسعار A9 Max أعلاه خاصة بطراز Ryzen AI 9 HX 370. وتبيع GEEKOM أيضًا إصدار 2026 بمعالج Ryzen AI 9 HX 470 بسعر أعلى: أفاد موقع [Notebookcheck](https://www.notebookcheck.net/Geekom-releases-A9-Max-2026-globally-with-new-AMD-processor-and-launch-discounts.1295757.0.html) في 13 مايو 2026 بسعر إطلاق أمريكي قدره ‎$1,799‎ (32 GB / 2 TB) مقابل سعر تجزئة مقترح ‎$2,299‎. تحقق من العرض الحالي قبل الشراء، فقد تختلف الأسعار حسب السوق ورسوم الاستيراد.',
          'لـ VRAM وعمق التكميم، راجع متعدد العناقيد [أفضل mini PCs للنماذج اللغوية المحلية](/ar/local-llms/best-mini-pcs-local-llm).',
          'ملاحظة الشبكة: كل جهاز هنا يحتوي على منفذ ‎2.5GbE‎ واحد على الأقل — بل إن EQ14 وMinisforum UM890 Pro وGEEKOM A9 Max تحتوي على منفذين — لـ Home Assistant مع تدفقات الكاميرات، يقلل الاتصال السلكي بسرعة ‎2.5GbE‎ من احتمال أن تصبح الشبكة عنق الزجاجة.',
        ],
        image: '/images/best-mini-pc-home-assistant-local-ai-class-comparison-hero-ar.webp',
        imageCaption: 'فئات الحاسوب المصغر لذكاء Home Assistant -- إرشادات الذاكرة وما يمكن تشغيله',
      },
      aiCapabilities: {
        id: 'ai-capabilities',
        title: 'مدى الملاءمة بلمحة',
        content:
          '**تعكس التقييمات أدناه مدى الملاءمة المتوقعة بناءً على المواصفات المنشورة لكل جهاز وفئة مكوناته، وليست اختبارات أداء قِيست بشكل مستقل من PromptQuorum على هذه الأجهزة بالتحديد — اعتبرها نقطة انطلاق لتحديد حجم إعدادك، لا ضمانًا.** ★★★★★ = ملاءمة ممتازة، ★★☆☆☆ = قابلة للاستخدام لكن محدودة.',
        columns: ['الجهاز', 'الذكاء الاصطناعي المحلي (7B+)', 'Frigate (الكاميرات)', 'الضوضاء', 'فئة السعر'],
        rows: [
          { 'الجهاز': '[Beelink SER8](/smart-home/beelink-ser8-local-ai-review)', 'الذكاء الاصطناعي المحلي (7B+)': '★★★★☆', 'Frigate (الكاميرات)': '★★★★☆', 'الضوضاء': 'منخفضة (مروحة صغيرة)', 'فئة السعر': '$$$' },
          { 'الجهاز': '[Beelink EQ14](/smart-home/beelink-eq14-local-ai-review)', 'الذكاء الاصطناعي المحلي (7B+)': '★★☆☆☆', 'Frigate (الكاميرات)': '★★★☆☆', 'الضوضاء': 'شبه صامت', 'فئة السعر': '$' },
          { 'الجهاز': '[GMKtec G3 Plus](/smart-home/gmktec-g3-plus-local-ai-review)', 'الذكاء الاصطناعي المحلي (7B+)': '★★☆☆☆', 'Frigate (الكاميرات)': '★★★☆☆', 'الضوضاء': 'شبه صامت', 'فئة السعر': '$' },
          { 'الجهاز': '[Minisforum UM890 Pro](/smart-home/minisforum-um890-pro-local-ai-review)', 'الذكاء الاصطناعي المحلي (7B+)': '★★★★☆', 'Frigate (الكاميرات)': '★★★★☆', 'الضوضاء': 'منخفضة إلى متوسطة (أعلى تحت الحِمل)', 'فئة السعر': '$$$' },
          { 'الجهاز': '[GEEKOM A9 Max](/smart-home/geekom-a9-max-local-ai-review)', 'الذكاء الاصطناعي المحلي (7B+)': '★★★★★', 'Frigate (الكاميرات)': '★★★★★', 'الضوضاء': 'منخفضة إلى متوسطة', 'فئة السعر': '$$$$' },
        ],
        note: 'إرشادات عدد كاميرات Frigate (من وثائق تخطيط Frigate الرسمية، وليست اختبارات من PromptQuorum): يواجه الكشف المعتمد على CPU فقط صعوبة بعد كاميرا أو اثنتين بغضّ النظر عن الجهاز — توصي وثائق Frigate بالكشف المُسرَّع بالأجهزة (عبر iGPU، أو مسرّع Coral USB، أو NPU متوافقة مع OpenVINO) بمجرد تجاوز الاستخدام الخفيف وغير المتكرر. كإرشاد تقريبي: أجهزة فئة N150 مريحة مع عدد قليل من الكاميرات (2–4) باستخدام كشف مدعوم بـ GPU/Coral؛ أما أجهزة فئة Ryzen 780M/890M مع كشف مُسرَّع بـ GPU فيمكنها التعامل بشكل معقول مع عدد كاميرات متوسط (نحو 6–10) قبل أن تحتاج لتخطيط أجهزة NVR مخصصة. تأكد من وثائق تخطيط Frigate لعدد الكاميرات والدقة ومعدل الإطارات الخاص بك.',
      },
      decisionFilters: {
        id: 'best-for',
        title: 'الأفضل لـ…',
        items: [
          '**ميزانية نحو ‎$330–360‎:** جهاز Intel N150 (Beelink EQ14 أو GMKtec G3 Plus) يغطي Home Assistant مع نموذج صغير.',
          '**تريد نموذج 7B وFrigate معًا:** انتقل إلى mini PC بـ Ryzen 7/9 مع iGPU قوية — Beelink SER8 أو Minisforum UM890 Pro.',
          '**تريد جهازًا هادئًا منخفض الطاقة يعمل على مدار الساعة ولا تحتاج نموذجًا كبيرًا:** جهاز N150 يستهلك أقل عند الخمول وغالبًا ما يكون شبه صامت.',
          '**تريد أقوى ذكاء اصطناعي على الجهاز ورؤية:** الجمع بين iGPU قوية وNPU في GEEKOM A9 Max هو الخيار الأكثر قدرة هنا، بأعلى سعر.',
        ],
      },
      budgetPerformance: {
        id: 'budget-performance',
        title: 'الميزانية مقابل الأداء',
        content:
          '**اشترِ أرخص جهاز يشغّل نموذجك المستهدف بزمن استجابة مقبول — عادةً mini PC بـ Ryzen/Core i مع iGPU قوية لنموذج 7B.** لا تنفق زيادةً على قدرة CPU أو NPU لن تستخدمها — راجع [أيهما يجب أن تشتري؟](#which-to-buy) أدناه للحصول على توصية مباشرة حسب حالة الاستخدام.',
        items: [
          'الميزانية: صندوق N150 منخفض الطاقة لـ HA مع نموذج صغير جدًا.',
          'متوازن: mini PC بـ Ryzen 7/9 مع iGPU قوية لنموذج 7B.',
          'لقرار الأجهزة الأوسع (Pi مقابل mini PC مقابل NAS)، راجع [أفضل أجهزة المنزل الذكي المحلي](/ar/smart-home/best-hardware-for-local-smart-home).',
        ],
        image: '/images/best-mini-pc-home-assistant-local-ai-pick-guide-hero-ar.webp',
        imageCaption: 'اختيار الميزانية مقابل الأداء -- اشترِ أرخص جهاز يناسب نموذجك',
      },
      whichToBuy: {
        id: 'which-to-buy',
        title: 'أيهما يجب أن تشتري؟',
        content:
          '**طابق الجهاز مع حِمل عملك الفعلي بدلًا من شراء أكثر وحدة قدرةً متاحة.**',
        items: [
          'إذا كان Home Assistant هو حِمل عملك الوحيد: اشترِ Beelink EQ14 أو GMKtec G3 Plus.',
          'إذا كنت تريد Home Assistant مع نموذج 7B محلي على صندوق واحد: اشترِ Beelink SER8 (تكوين 24 GB).',
          'إذا كان أداء الذكاء الاصطناعي المحلي هو الأولوية وتسمح الميزانية: انتقل إلى GEEKOM A9 Max أو Minisforum UM890 Pro.',
          'إذا كنت تشغّل Frigate مع عدة كاميرات: أعطِ الأولوية لـ RAM والتخزين للتسجيلات على سرعة CPU الخام — راجع [كاميرات الأمان بالذكاء الاصطناعي المحلي](/ar/smart-home/local-ai-security-camera) لتخطيط التخزين.',
        ],
        callouts: [
          { type: 'warning', text: 'لا تشترِ SER8 أو جهازًا بسعر مماثل إذا كنت تريد فقط Home Assistant وبعض الأتمتة — جهاز N150 أرخص كثيرًا وكافٍ لهذا الحِمل.' },
          { type: 'warning', text: 'لا تشترِ جهاز N150 إذا كان هدفك نموذجًا سريع الاستجابة من فئة 7B مع Whisper وFrigate يعملان في الوقت نفسه — توقّع أن يبدو ذلك بطيئًا مع هذا الحِمل المدمج.' },
          { type: 'warning', text: 'لا تشترِ GEEKOM A9 Max متوقعًا أن تسرّع NPU الخاصة به دردشة LLM المحلية — تؤدي iGPU معظم ذلك العمل؛ تظهر فائدة NPU بشكل أساسي في مهام الرؤية مثل Frigate.' },
        ],
      },
      costAndPower: {
        id: 'cost-and-power',
        title: 'التكلفة الإجمالية واستهلاك الطاقة',
        content:
          '**الأجهزة هي التكلفة الأولية الرئيسية — أما حزمة البرامج الأساسية فمجانية.** فبرامج Home Assistant وOllama وFrigate مجانية ومفتوحة المصدر، وكثير من النماذج المحلية مجاني التنزيل بموجب تراخيصه الخاصة؛ ويمثّل mini PC بند الميزانية الرئيسي، بينما تُعدّ الكهرباء وتخزين التسجيلات تكاليف تشغيل.',
        items: [
          '**تكلفة الأجهزة حسب الفئة:** جهاز N150 اقتصادي نحو ‎$330–360‎؛ جهاز Ryzen 7/9 متوازن نحو ‎$799‎ (24 GB/1 TB، المتجر الرسمي، 2026-10-25)؛ جهاز NPU متقدم نحو ‎$1,299–1,599‎.',
          '**استهلاك الطاقة لجهاز يعمل على مدار الساعة:** استهلاك الخمول متقارب بشكل عام بين الأجهزة الخمسة في هذا الدليل (نحو ‎7–14W‎)، لكن حِمل استدلال الذكاء الاصطناعي المستمر يتفاوت أكثر — يستهلك جهاز N150 أقل بوضوح تحت الحِمل (نحو ‎21–32W‎) مقارنةً بجهاز Ryzen 7/9 يشغّل نموذج 7B (نحو ‎45W‎ أو أكثر). بالنسبة لجهاز يعمل على مدار الساعة، يتراكم هذا الفارق على مدى عام أكثر من أداء الاختبارات القصوى.',
          'أرقام القدرة الحرارية (TDP) المنشورة من الشركة المصنّعة تحدد الحد الأعلى (N150: ‎6W‎؛ 8845HS/8945HS: ‎45W‎، قابلة للتكوين حتى ‎70W‎ على بعض اللوحات؛ HX 370: قابلة للتكوين ‎15–54W‎) — يعتمد الاستهلاك الفعلي على حِمل العمل وإعدادات وضع الطاقة في BIOS.',
        ],
      },
      setupNotes: {
        id: 'setup-notes',
        title: 'ملاحظات الإعداد',
        content:
          '**شغّل Home Assistant OS أو حاوية، ثبّت Ollama، وتأكد من استخدام iGPU/NPU للاستنتاج.** ابقِ الصندوق متصلًا بالشبكة سلكيًا للموثوقية.',
        items: [
          'ثبّت Home Assistant — راجع [البدء](/ar/smart-home/home-assistant-getting-started).',
          'ثبّت Ollama واسحب نموذجًا صغيرًا — راجع [كيفية تثبيت Ollama](/ar/local-llms/how-to-install-ollama).',
          'اربط Ollama بـ Home Assistant — راجع [دليل تكامل Ollama](/ar/smart-home/home-assistant-ollama-integration).',
        ],
        note: 'مكدس البرمجيات الموصى به: لجهاز أحادي الغرض، يُعدّ تثبيت Home Assistant OS (HAOS) مباشرة أبسط طريق — إذ يدير تحديثاته وإضافاته بأقل قدر من التعقيد. إذا أردت تشغيل Frigate وOllama وHome Assistant كخدمات منفصلة قابلة للتحديث بشكل مستقل على جهاز واحد — أو تخطط لإضافة تطبيقات أخرى ذاتية الاستضافة لاحقًا — فإن طبقة Proxmox (أو مُفَعِّل تجازي مشابه) مع HAOS في آلة افتراضية خاصة به وFrigate/Ollama في حاويات تمنحك مرونة أكبر مقابل وقت إعداد إضافي. بخصوص Ollama تحديدًا: نزّل نموذجًا مكمّمًا (Q4_K_M خيار افتراضي معقول للأجهزة محدودة RAM)، وتأكد من تفعيل تسريع GPU — على وحدات iGPU من AMD، يعني هذا عادةً استخدام واجهة Vulkan أو ROCm بدلًا من الرجوع إلى الاستدلال بواسطة CPU فقط، وهو أبطأ بكثير.',
      },
      faqSection: {
        id: 'faq',
        title: 'أسئلة شائعة',
        faqs: [
          { q: 'هل يستطيع mini PC واحد تشغيل Home Assistant ونموذج LLM محلي معًا؟', a: 'نعم. mini PC مع RAM كافٍ وGPU متكاملة أو NPU قادرة يشغّل Home Assistant ونموذج LLM محلي صغيرًا معًا، ويمكنه إضافة Whisper وFrigate. هذا النهج بصندوق واحد هو أبسط طريقة للحصول على منزل ذكي بذكاء اصطناعي محلي.' },
          { q: 'كم من RAM أحتاج؟', a: 'كافٍ لاستيعاب نموذجك المستهدف مع Home Assistant وأي إضافات. نموذج صغير يحتاج RAM متواضعًا، بينما يستفيد تشغيل نموذج 7B بشكل مريح إلى جانب المركز من RAM وافر. طابق RAM مع أكبر نموذج تخطط لتشغيله.' },
          { q: 'Intel أم AMD لـ mini PC بـ Home Assistant؟', a: 'كلاهما يعمل. صندوق Intel N-series منخفض الطاقة هو الأرخص للاستخدام الخفيف؛ mini PC بـ AMD Ryzen أو Intel Core i مع GPU متكاملة قوية يتعامل بشكل أفضل مع نموذج 7B. اختر حسب حجم النموذج وزمن الاستجابة الذي تريده.' },
          { q: 'ما أرخص mini PC يشغّل نموذج LLM محلي؟', a: 'Intel N-series mini PC منخفض الطاقة هو الأرخص الذي يمكنه تشغيل Home Assistant مع نموذج صغير جدًا، وإن كانت الاستجابات أبطأ. لمساعد 7B أسرع استجابةً، ترقَّ إلى Ryzen أو Core i mini PC مع iGPU قوية.' },
          { q: 'كم تبلغ تكلفة الإعداد الكامل، شاملة البرمجيات؟', a: 'الأجهزة هي التكلفة الأولية الرئيسية. فبرامج Home Assistant وOllama وFrigate مجانية ومفتوحة المصدر، وكثير من النماذج المحلية مجاني التنزيل بموجب تراخيصه الخاصة (راجع ترخيص كل نموذج للاستخدام التجاري). وتشمل تكاليف التشغيل الكهرباء، والتخزين إذا كنت تسجّل الفيديو. تتراوح أسعار الأجهزة من نحو ‎$330‎ لصندوق N150 إلى نحو ‎$1,299+‎ لأقوى خيار مزوّد بـ NPU في هذا الدليل.' },
          { q: 'هل أختار Home Assistant Green أم mini PC؟', a: 'الأمر يعتمد على رغبتك في تشغيل ذكاء اصطناعي محلي. جهاز Home Assistant Green هو الصندوق الرسمي الجاهز للاستخدام، وهو كافٍ للأتمتة وحدها. أما تشغيل نموذج لغوي محلي عبر Ollama، أو الكشف عن الأجسام عبر Frigate، أو Whisper على الجهاز نفسه فيتجاوز ما صُمّم له؛ ولذلك عادةً ما تضيف mini PC، أو تشغّل هذه الخدمات على جهاز منفصل في شبكتك. وإذا كنت تريد Home Assistant فقط اليوم لكنك تخطط لذكاء اصطناعي محلي لاحقًا، فإن mini PC بمعالج Intel N150 بسعر يبدأ من نحو ‎$330‎ يجنّبك الشراء مرتين.' },
          { q: 'هل توجد أجهزة mini PC مثبَّت عليها Home Assistant مسبقًا؟', a: 'أحيانًا، لكن نادرًا ما يستحق الأمر الدفع. المسار الرسمي المثبَّت مسبقًا هو أجهزة Home Assistant الخاصة بالمشروع نفسه؛ أما على أجهزة mini PC العادية فالنظام المثبَّت مسبقًا غالبًا ما يكون رسمًا إضافيًا مقابل خطوة يمكنك إنجازها بنفسك في نحو 15 دقيقة. تُكتب صورة Home Assistant OS على القرص الداخلي باستخدام ذاكرة USB للتثبيت أو نظام تشغيل حي. وملاءمة RAM والتخزين لهدفك أهم من التثبيت المسبق.' },
          { q: 'ماذا أنظر إليه عند شراء mini PC لـ Home Assistant؟', a: 'أربعة أمور: RAM والتخزين والشبكة وTDP. يعمل Home Assistant وحده على 8 GB؛ وعندما يُراد تشغيل نموذج من فئة 7B إلى جانبه، يكون 16 GB هو الحد الأدنى و32 GB مريحًا. ويتجنّب SSD من نوع NVMe بدلًا من eMMC اختناقات قاعدة البيانات. ويفيد Ethernet بسرعة 2.5 Gbit عند وجود عدة كاميرات. أما TDP فيحدد استهلاك الطاقة المستمر والضجيج: 6 W لسلسلة Intel N مقابل 45 W وأكثر لأجهزة Ryzen 7/9.' },
          { q: 'هل يوجد mini PC بلا مروحة لـ Home Assistant؟', a: 'الأجهزة بلا مروحة تمامًا فئة منفصلة وأغلى عادةً. أجهزة N150 الاقتصادية في هذا الدليل ليست بلا مروحة، لكنها شبه صامتة عند الاستخدام: فعند TDP قدره 6 W تكاد المروحة لا تُسمع في الاستخدام اليومي. وهذه هي النقطة الحاسمة عمليًا للجهاز الموضوع في مساحة معيشة. أما أجهزة Ryzen 7/9 بقدرة 45–70 W فتُسمع بوضوح تحت حمل الذكاء الاصطناعي ومكانها غرفة الخدمات.' },
          { q: 'أي جهاز كمبيوتر يناسب Home Assistant؟', a: 'mini PC والكمبيوتر وسطح المكتب تعني الشيء نفسه هنا: الاختيار يعتمد على الهدف لا على شكل الجهاز. لتشغيل Home Assistant مع نموذج صغير، يكفي mini PC بمعالج Intel N150 بسعر يبدأ من نحو ‎$330‎. ولاكتشاف الأجسام عبر Frigate مع نموذج 7B، فإن جهاز Ryzen 7/9 مع 32 GB هو الفئة المناسبة، مثل Beelink SER8؛ كان تكوين ‎24 GB‎ منه بنحو ‎$799‎، أما ‎32 GB‎ فأغلى. ولا يستحق جهاز NPU ثمنه إلا عندما يُراد تشغيل النماذج اللغوية على الجهاز بشكل دائم.' },
          { q: 'هل أختار Intel N100 أم N150 لـ Home Assistant؟', a: 'كلاهما يكفي لـ Home Assistant. N150 هو الإصدار الأحدث من الفئة نفسها في كفاءة الطاقة، بسرعات ساعة أعلى قليلًا؛ ولا يتغير TDP البالغ نحو 6 W. وللأتمتة والإضافات ونموذج صغير، يكاد الفرق بينهما لا يُذكر في الاستخدام اليومي. ويصطدم كلاهما بالحد نفسه: لتشغيل نموذج من فئة 7B بسرعة استجابة جيدة مع Frigate، تُعد هذه الفئة ضعيفة جدًا.' },
          { q: 'هل يصلح mini PC كخادم ذكاء اصطناعي ومنزل ذكي على الشبكة المنزلية؟', a: 'نعم، لكن ليس في الفئة الاقتصادية. جهاز Ryzen 7/9 مع 32 GB يوفّر نقطة وصول متوافقة مع OpenAI عبر Ollama على الشبكة المنزلية، يمكن لـ Home Assistant وللأجهزة الأخرى مشاركتها. وتحت حمل مستمر تستهلك أجهزة N150 نحو 21–32 W وأجهزة Ryzen أكثر بوضوح. ولا يصلح جهاز N150 كخادم ذكاء اصطناعي إلا للنماذج الصغيرة جدًا.' },
        ],
      },
      unitReviews: {
        id: 'unit-reviews',
        title: 'نظرة تفصيلية على كل mini PC',
        content:
          '**لكل mini PC أدناه صفحة مخصّصة تغطي التكوين والتوافق واعتبارات الشراء.**',
        items: [
          '[Beelink SER8 — النظرة التفصيلية الكاملة](/smart-home/beelink-ser8-local-ai-review)',
          '[GEEKOM A9 Max — النظرة التفصيلية الكاملة](/smart-home/geekom-a9-max-local-ai-review)',
          '[Minisforum UM890 Pro — النظرة التفصيلية الكاملة](/smart-home/minisforum-um890-pro-local-ai-review)',
          '[Beelink EQ14 — النظرة التفصيلية الكاملة](/smart-home/beelink-eq14-local-ai-review)',
          '[GMKtec G3 Plus — النظرة التفصيلية الكاملة](/smart-home/gmktec-g3-plus-local-ai-review)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءة ذات صلة',
        items: [
          '[أفضل أجهزة المنزل الذكي المحلي](/ar/smart-home/best-hardware-for-local-smart-home) — Pi مقابل mini PC مقابل NAS مقابل خادم',
          '[تشغيل منزلك الذكي على نموذج LLM محلي](/ar/smart-home/local-llm-smart-home-complete-guide) — ما يشغّله الصندوق',
          '[ربط Ollama بـ Home Assistant](/ar/smart-home/home-assistant-ollama-integration) — ربط النموذج',
          '[أفضل Mini PCs للنماذج اللغوية المحلية](/ar/local-llms/best-mini-pcs-local-llm) — متعدد العناقيد: VRAM وعمق الأجهزة',
          '[كاميرات الأمان بالذكاء الاصطناعي المحلي](/ar/smart-home/local-ai-security-camera) — تخطيط التخزين وعدد الكاميرات لـ Frigate',
          '[طاقة شمسية للشرفة بدون سحابة مع Home Assistant](/ar/balcony-solar/home-assistant-balcony-solar-no-cloud) — مراقبة الإنتاج الشمسي محلياً من نفس الصندوق',
          '[مراجعة NVIDIA Jetson Orin Nano للذكاء الاصطناعي في المنزل الذكي (2026)](/ar/smart-home/nvidia-jetson-orin-nano-smart-home-review) — بديل بمعالج رسومات لجهاز mini PC',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'أفضل Mini PCs لـ Home Assistant + الذكاء الاصطناعي المحلي (2026)',
      description: 'أفضل mini PC لـ Home Assistant 2026: Beelink SER8 لـ Frigate، وأجهزة N150 (‎$330–360‎) للميزانية، وGEEKOM A9 Max للذكاء الاصطناعي.',
      url: 'https://www.promptquorum.com/ar/smart-home/best-mini-pc-home-assistant-local-ai',
      inLanguage: 'ar',
      author: { '@type': 'Organization', name: 'PromptQuorum' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-13',
      about: [{ '@type': 'Thing', name: 'Mini PC' }, { '@type': 'Thing', name: 'Home Assistant' }, { '@type': 'Thing', name: 'نموذج LLM محلي' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'ar',
      mainEntity: [
        { '@type': 'Question', name: 'هل يستطيع mini PC واحد تشغيل Home Assistant ونموذج LLM محلي معًا؟', acceptedAnswer: { '@type': 'Answer', text: 'نعم. mini PC مع RAM كافٍ وiGPU أو NPU قادرة يشغّل Home Assistant ونموذج LLM محلي صغيرًا معًا، ويمكنه إضافة Whisper وFrigate.' } },
        { '@type': 'Question', name: 'كم من RAM أحتاج؟', acceptedAnswer: { '@type': 'Answer', text: 'كافٍ لاستيعاب نموذجك المستهدف مع Home Assistant والإضافات. نموذج صغير يحتاج RAM متواضعًا؛ تشغيل نموذج 7B بشكل مريح يستفيد من RAM وافر.' } },
        { '@type': 'Question', name: 'Intel أم AMD لـ mini PC بـ Home Assistant؟', acceptedAnswer: { '@type': 'Answer', text: 'كلاهما يعمل. Intel N-series منخفض الطاقة هو الأرخص للاستخدام الخفيف؛ AMD Ryzen أو Intel Core i مع iGPU قوية يتعامل بشكل أفضل مع نموذج 7B.' } },
        { '@type': 'Question', name: 'ما أرخص mini PC يشغّل نموذج LLM محلي؟', acceptedAnswer: { '@type': 'Answer', text: 'Intel N-series منخفض الطاقة يمكنه تشغيل Home Assistant مع نموذج صغير جدًا، وإن كانت الاستجابات أبطأ. لمساعد 7B أسرع، ترقَّ إلى Ryzen أو Core i مع iGPU قوية.' } },
        { '@type': 'Question', name: 'كم تبلغ تكلفة الإعداد الكامل، شاملة البرمجيات؟', acceptedAnswer: { '@type': 'Answer', text: 'الأجهزة هي التكلفة الأولية الرئيسية. فبرامج Home Assistant وOllama وFrigate مجانية ومفتوحة المصدر، وكثير من النماذج المحلية مجاني التنزيل بموجب تراخيصه الخاصة (راجع ترخيص كل نموذج للاستخدام التجاري). وتشمل تكاليف التشغيل الكهرباء، والتخزين إذا كنت تسجّل الفيديو. تتراوح أسعار الأجهزة من نحو ‎$330‎ لصندوق N150 إلى نحو ‎$1,299+‎ لأقوى خيار مزوّد بـ NPU في هذا الدليل.' } },
        { '@type': 'Question', name: 'هل أختار Home Assistant Green أم mini PC؟', acceptedAnswer: { '@type': 'Answer', text: 'الأمر يعتمد على رغبتك في تشغيل ذكاء اصطناعي محلي. جهاز Home Assistant Green هو الصندوق الرسمي الجاهز للاستخدام، وهو كافٍ للأتمتة وحدها. أما تشغيل نموذج لغوي محلي عبر Ollama، أو الكشف عن الأجسام عبر Frigate، أو Whisper على الجهاز نفسه فيتجاوز ما صُمّم له؛ ولذلك عادةً ما تضيف mini PC، أو تشغّل هذه الخدمات على جهاز منفصل في شبكتك. وإذا كنت تريد Home Assistant فقط اليوم لكنك تخطط لذكاء اصطناعي محلي لاحقًا، فإن mini PC بمعالج Intel N150 بسعر يبدأ من نحو ‎$330‎ يجنّبك الشراء مرتين.' } },
        { '@type': 'Question', name: 'هل توجد أجهزة mini PC مثبَّت عليها Home Assistant مسبقًا؟', acceptedAnswer: { '@type': 'Answer', text: 'أحيانًا، لكن نادرًا ما يستحق الأمر الدفع. المسار الرسمي المثبَّت مسبقًا هو أجهزة Home Assistant الخاصة بالمشروع نفسه؛ أما على أجهزة mini PC العادية فالنظام المثبَّت مسبقًا غالبًا ما يكون رسمًا إضافيًا مقابل خطوة يمكنك إنجازها بنفسك في نحو 15 دقيقة. تُكتب صورة Home Assistant OS على القرص الداخلي باستخدام ذاكرة USB للتثبيت أو نظام تشغيل حي. وملاءمة RAM والتخزين لهدفك أهم من التثبيت المسبق.' } },
        { '@type': 'Question', name: 'ماذا أنظر إليه عند شراء mini PC لـ Home Assistant؟', acceptedAnswer: { '@type': 'Answer', text: 'أربعة أمور: RAM والتخزين والشبكة وTDP. يعمل Home Assistant وحده على 8 GB؛ وعندما يُراد تشغيل نموذج من فئة 7B إلى جانبه، يكون 16 GB هو الحد الأدنى و32 GB مريحًا. ويتجنّب SSD من نوع NVMe بدلًا من eMMC اختناقات قاعدة البيانات. ويفيد Ethernet بسرعة 2.5 Gbit عند وجود عدة كاميرات. أما TDP فيحدد استهلاك الطاقة المستمر والضجيج: 6 W لسلسلة Intel N مقابل 45 W وأكثر لأجهزة Ryzen 7/9.' } },
        { '@type': 'Question', name: 'هل يوجد mini PC بلا مروحة لـ Home Assistant؟', acceptedAnswer: { '@type': 'Answer', text: 'الأجهزة بلا مروحة تمامًا فئة منفصلة وأغلى عادةً. أجهزة N150 الاقتصادية في هذا الدليل ليست بلا مروحة، لكنها شبه صامتة عند الاستخدام: فعند TDP قدره 6 W تكاد المروحة لا تُسمع في الاستخدام اليومي. وهذه هي النقطة الحاسمة عمليًا للجهاز الموضوع في مساحة معيشة. أما أجهزة Ryzen 7/9 بقدرة 45–70 W فتُسمع بوضوح تحت حمل الذكاء الاصطناعي ومكانها غرفة الخدمات.' } },
        { '@type': 'Question', name: 'أي جهاز كمبيوتر يناسب Home Assistant؟', acceptedAnswer: { '@type': 'Answer', text: 'mini PC والكمبيوتر وسطح المكتب تعني الشيء نفسه هنا: الاختيار يعتمد على الهدف لا على شكل الجهاز. لتشغيل Home Assistant مع نموذج صغير، يكفي mini PC بمعالج Intel N150 بسعر يبدأ من نحو ‎$330‎. ولاكتشاف الأجسام عبر Frigate مع نموذج 7B، فإن جهاز Ryzen 7/9 مع 32 GB هو الفئة المناسبة، مثل Beelink SER8؛ كان تكوين ‎24 GB‎ منه بنحو ‎$799‎، أما ‎32 GB‎ فأغلى. ولا يستحق جهاز NPU ثمنه إلا عندما يُراد تشغيل النماذج اللغوية على الجهاز بشكل دائم.' } },
        { '@type': 'Question', name: 'هل أختار Intel N100 أم N150 لـ Home Assistant؟', acceptedAnswer: { '@type': 'Answer', text: 'كلاهما يكفي لـ Home Assistant. N150 هو الإصدار الأحدث من الفئة نفسها في كفاءة الطاقة، بسرعات ساعة أعلى قليلًا؛ ولا يتغير TDP البالغ نحو 6 W. وللأتمتة والإضافات ونموذج صغير، يكاد الفرق بينهما لا يُذكر في الاستخدام اليومي. ويصطدم كلاهما بالحد نفسه: لتشغيل نموذج من فئة 7B بسرعة استجابة جيدة مع Frigate، تُعد هذه الفئة ضعيفة جدًا.' } },
        { '@type': 'Question', name: 'هل يصلح mini PC كخادم ذكاء اصطناعي ومنزل ذكي على الشبكة المنزلية؟', acceptedAnswer: { '@type': 'Answer', text: 'نعم، لكن ليس في الفئة الاقتصادية. جهاز Ryzen 7/9 مع 32 GB يوفّر نقطة وصول متوافقة مع OpenAI عبر Ollama على الشبكة المنزلية، يمكن لـ Home Assistant وللأجهزة الأخرى مشاركتها. وتحت حمل مستمر تستهلك أجهزة N150 نحو 21–32 W وأجهزة Ryzen أكثر بوضوح. ولا يصلح جهاز N150 كخادم ذكاء اصطناعي إلا للنماذج الصغيرة جدًا.' } },
      ],
    },
  },

  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-04-25',
    theme: 'Decision & Comparison',
    designSkin: 'hub',
    affiliateDisclosure: true,
    title: 'Beste Mini-PCs für Home Assistant + lokale KI (2026)',
    seoTitle: 'Bester Mini-PC für Home Assistant + lokale KI 2026',
    intro:
      'Der beste Mini-PC für Home Assistant plus ein lokales LLM auf einem Gerät ist 2026 der Beelink SER8 (Ryzen 7 8845HS, Radeon 780M, 24 GB) für rund 799 $ (Beelink-Listenpreis am 25. Oktober 2026), der den Hub, Frigate und ein 7B-Modell über Ollama betreibt. Mit knapperem Budget betreibt ein Intel-N150-Gerät wie der Beelink EQ14 oder GMKtec G3 Plus (rund 330–360 $) Home Assistant und ein kleines Modell. Für die stärkste On-Device-KI und Bildverarbeitung geht der GEEKOM A9 Max (Ryzen AI 9 HX 370, rund 1.299–1.599 $) noch einen Schritt weiter. Diese Kaufberatung vergleicht alle fünf konkreten Geräte direkt nebeneinander, gibt eine klare Empfehlung für jeden Anwendungsfall und behandelt Einrichtungshinweise – mit Querverweis auf den local-llms-Hardware-Leitfaden für VRAM-Tiefe.',
    metaDescription:
      'Welcher Mini-PC für Home Assistant? Beelink SER8 für Frigate + 7B-Modell, N150-Geräte ab ~330 $ fürs Budget, GEEKOM A9 Max für KI. Vergleich.',
    heroImage: '/images/best-mini-pc-home-assistant-local-ai-class-comparison-hero-de.webp',
    twitterDescription:
      'Bester Mini-PC für Home Assistant 2026: Beelink SER8 betreibt Frigate + ein 7B-Modell auf Ollama; günstige Intel-N150-Geräte (~330–360 $); GEEKOM A9 Max (~1.299 $+) für On-Device-KI. 5 Geräte im Vergleich.',
    readTime: '10 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    audience: 'Käufer, die einen Mini-PC für Home Assistant und lokale KI wählen',
    primaryTerm: 'best mini PC Home Assistant local AI',
    targetKeywords: [
      'bester mini pc home assistant lokale ki',
      'mini pc home assistant llm',
      'home assistant lokale ki hardware',
      'mini pc ollama home assistant',
      'home assistant mini pc 2026',
    ],
    leadAnswerBlock:
      '**Der beste Allround-Mini-PC für Home Assistant plus ein lokales LLM ist 2026 der Beelink SER8 (Ryzen 7 8845HS, Radeon 780M, 24 GB) für rund 799 $ (Beelink-Listenpreis am 25. Oktober 2026) – er betreibt den Hub, Frigate und ein 7B-Modell auf Ollama auf einem Gerät.** Für einen günstigen oder nahezu lautlosen Aufbau betreibt ein Intel-N150-Gerät wie der Beelink EQ14 oder GMKtec G3 Plus (rund 330–360 $) Home Assistant und ein kleines Modell. Für die stärkste On-Device-KI geht der GEEKOM A9 Max (rund 1.299–1.599 $) noch einen Schritt weiter. Priorisieren Sie RAM und die iGPU für die KI-Latenz über die rohe CPU-Taktung.',
    quickAnswerTop: {
      de: {
        question: 'Welcher Mini-PC ist 2026 am besten für Home Assistant und lokale KI?',
        answer:
          'Für die meisten ist der Beelink SER8 (Ryzen 7 8845HS, Radeon 780M, 24 GB, rund 799 $ Beelink-Listenpreis am 25. Oktober 2026) die beste Wahl – seine starke iGPU betreibt ein 7B-Modell auf Ollama neben Home Assistant, Frigate und Whisper. Mit knapperem Budget oder für ein nahezu lautloses Gerät betreibt ein Intel-N150-Mini-PC wie der Beelink EQ14 oder GMKtec G3 Plus (rund 330–360 $) Home Assistant plus ein kleines Modell. Für die stärkste On-Device-KI und Bildverarbeitung geht ein Ryzen-AI-Mini-PC wie der GEEKOM A9 Max (rund 1.299–1.599 $) noch einen Schritt weiter.',
        bullets: [
          'Beste Allround-Wahl: Beelink SER8 (Ryzen 7 8845HS, 24 GB), ca. 799 $ (Beelink-Listenpreis am 25. Oktober 2026) – HA + Frigate + ein 7B-Modell auf Ollama',
          'Budget / nahezu lautlos: Intel N150 (Beelink EQ14, GMKtec G3 Plus) ca. 330–360 $ – HA + ein kleines Modell',
          'Beste Wahl für lokale KI: GEEKOM A9 Max (Ryzen AI 9 HX 370) ca. 1.299–1.599 $ – stärkste iGPU + NPU für Bildverarbeitung',
          'RAM und eine leistungsfähige iGPU über die CPU-Taktung priorisieren; mehr RAM fasst ein größeres Modell',
          'Für VRAM-Tiefe siehe den local-llms-Hardware-Leitfaden',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Kurzfassung', anchor: 'tldr' },
      { label: 'Schnellauswahl', anchor: 'quick-picks' },
      { label: 'Was Sie für HA + LLM brauchen', anchor: 'what-you-need' },
      { label: 'Die 5 Mini-PCs im Vergleich', anchor: 'mini-pc-picks' },
      { label: 'Vergleich', anchor: 'comparison' },
      { label: 'Eignung auf einen Blick', anchor: 'ai-capabilities' },
      { label: 'Ideal Für…', anchor: 'best-for' },
      { label: 'Budget vs Leistung', anchor: 'budget-performance' },
      { label: 'Welches sollten Sie kaufen?', anchor: 'which-to-buy' },
      { label: 'Gesamtkosten und Stromverbrauch', anchor: 'cost-and-power' },
      { label: 'Einrichtungshinweise', anchor: 'setup-notes' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Der beste Mini-PC für Home Assistant plus ein lokales LLM hat reichlich RAM und eine leistungsfähige iGPU oder NPU, um den Hub und ein kleines Modell auf einem Gerät zu betreiben.' },
      { type: 'plain-terms', content: 'Ein Mini-PC ist ein kleiner, stromsparender Computer, der Ihr ganzes Smart Home plus ein lokales KI-Modell betreiben kann. Die zwei wichtigsten Dinge sind RAM (genug, um Modell und Hub zu fassen) und ein leistungsfähiger Grafikchip oder eine NPU (um die KI reaktionsschnell zu halten). Die CPU-Taktung zählt weniger.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Kurzfassung',
        isTldr: true,
        items: [
          'RAM und eine leistungsfähige integrierte GPU oder NPU über die rohe CPU-Taktung priorisieren',
          'Ein stromsparender Intel-N150-Mini-PC (~330–360 $) betreibt Home Assistant und ein kleines Modell',
          'Ein Ryzen-7/9-Mini-PC mit starker iGPU (~799 $, Beelink-Listenpreis am 25. Oktober 2026) bewältigt ein 7B-Modell neben dem Hub',
          'Ein Ryzen-AI-Mini-PC mit NPU (~1.299 $+) ist die stärkste Option für On-Device-KI und Bildverarbeitung',
          'Ein Mini-PC kann Home Assistant, Ollama, Whisper und Frigate zusammen betreiben',
          'Für VRAM-Details siehe den clusterübergreifenden local-llms-Hardware-Leitfaden',
        ],
      },
      quickPicks: {
        id: 'quick-picks',
        title: 'Schnellauswahl',
        content:
          '**Drei Konfigurationen decken die meisten Home-Assistant-plus-lokale-KI-Aufbauten ab.** Wählen Sie nach Budget und der gewünschten Modellgröße.',
        items: [
          '**Beste Allround-Wahl — Beelink SER8 (24 GB):** betreibt Home Assistant, Frigate und ein 7B-Modell auf Ollama auf einem Gerät. 799 $ war am 25.10.2026 der offizielle Beelink-Listenpreis für 24 GB / 1 TB; am 26.12.2026 führte der Shop dieses Modell nicht mehr. Eine 32-GB-Konfiguration kostet mehr – aktuelles Angebot prüfen.',
          '**Beste Budget-Wahl — Beelink EQ14 oder GMKtec G3 Plus (Intel N150):** betreibt Home Assistant plus ein kleines Modell (1–3B) für rund 330–360 $.',
          '**Beste Wahl für lokale KI — GEEKOM A9 Max (Ryzen AI 9 HX 370):** stärkste iGPU und eine NPU für On-Device-Bildverarbeitung; üblicherweise 1.299–1.599 $ je nach Konfiguration und Händler.',
        ],
        affiliateLinks: [
          { label: 'Beelink SER8 bei Amazon.de', url: 'https://www.amazon.de/s?k=Beelink+SER8', productName: 'Beelink SER8', productCategory: 'Mini PC' },
          { label: 'EQ14-Preis prüfen →', url: 'https://www.bee-link.com/products/beelink-eq14-n150', productName: 'Beelink EQ14', productCategory: 'Mini PC' },
          { label: 'Beelink EQ14 bei Amazon.de', url: 'https://www.amazon.de/s?k=Beelink+EQ14', productName: 'Beelink EQ14', productCategory: 'Mini PC' },
          { label: 'A9-Max-Preis prüfen →', url: 'https://www.geekompc.com/geekom-a9-max-mini-pc/', productName: 'GEEKOM A9 Max', productCategory: 'Mini PC' },
          { label: 'GEEKOM A9 Max bei Amazon.de', url: 'https://www.amazon.de/s?k=GEEKOM+A9+Max', productName: 'GEEKOM A9 Max', productCategory: 'Mini PC' },
        ],
        note: 'Preise – offizielle Shop-Listenpreise in US-Dollar; in der EU weichen die Preise ab. EQ14, G3 Plus und UM890 Pro geprüft am 26.12.2026. Die Werte für SER8 (8845HS) und A9 Max (HX 370) wurden am 25.10.2026 erfasst; am 26.12.2026 führte der Beelink-Shop den SER8 8845HS nicht mehr. Mini-PC-Preise ändern sich schnell, und Preise bei Dritthändlern (hier nicht geprüft) können abweichen; prüfen Sie das aktuelle Angebot vor dem Kauf.',
      },
      whatYouNeed: {
        id: 'what-you-need',
        title: 'Was Sie für HA + LLM auf einem Gerät brauchen',
        content:
          '**Sie brauchen genug RAM, um das Modell plus Home Assistant zu fassen, und eine leistungsfähige iGPU oder NPU, um das Modell reaktionsschnell zu halten.** Die CPU-Taktung ist für diesen Workload zweitrangig.',
        items: [
          'RAM: genug Reserve für die gewünschte Modellgröße plus Hub und Add-ons.',
          'Grafik/NPU: eine leistungsfähige integrierte GPU oder NPU senkt die LLM- und Whisper-Latenz.',
          'Speicher: Platz für Aufnahmen, wenn Sie auch Frigate betreiben – siehe [lokale KI-Sicherheitskameras](/de/smart-home/local-ai-security-camera).',
        ],
      },
      productCards: {
        id: 'mini-pc-picks',
        title: 'Die 5 Mini-PCs im Vergleich',
        content:
          '**Drei Klassen decken die meisten Bedürfnisse ab: stromsparende N-Serie für leichte KI, Ryzen/Core-i mit starker iGPU für ein 7B-Modell und NPU-bestückte Mini-PCs für effiziente On-Device-KI.** Im Folgenden sehen Sie, wofür jedes der fünf konkreten Geräte dieser Übersicht ausgelegt ist – basierend auf den veröffentlichten Spezifikationen, nicht auf unabhängigen Tests von PromptQuorum.',
        rankedItems: [
          {
            rank: 1,
            name: 'Beelink SER8',
            tagline: 'Beste Allround-Wahl für Home Assistant + ein 7B-Modell',
            verdict:
              'Mit einem Ryzen 7 8845HS und einer Radeon-780M-iGPU dürfte dies die stärkste Einzelgerät-Option dieser Übersicht sein, um Home Assistant, Frigate und ein Modell der 7B-Klasse gemeinsam auf Ollama zu betreiben. Die 780M-iGPU – nicht eine NPU – übernimmt die Hauptarbeit bei der lokalen LLM-Inferenz. Unabhängige Community-Benchmarks eines quantisierten 7B-Modells (Q4_K_M) über [llama.cpp mit Vulkan-GPU-Offload](https://github.com/ggml-org/llama.cpp/discussions/10879) auf der Radeon 780M berichten von rund 8–18 Tokens/Sekunde, je nach Modell und Kontextlänge – ein nützlicher Referenzwert, aber keine PromptQuorum-Messung an diesem konkreten Gerät.',
            pros: [
              'Starke integrierte GPU für Modelle der 7B-Klasse',
              '24 GB RAM (aufrüstbar) lassen Spielraum für den Hub plus Add-ons',
              'Bewältigt Home Assistant, Frigate und Whisper auf einem Gerät',
              'Leerlauf-Stromverbrauch ist für diese Leistungsklasse moderat (siehe Vergleichstabelle)',
              'Ein 2,5GbE-Anschluss für eine zuverlässige kabelgebundene Verbindung',
            ],
            cons: [
              'Teurer als ein N150-Gerät',
              'Höherer Stromverbrauch unter KI-Last als ein stromsparendes Gerät',
              'Überdimensioniert, wenn Sie nur Home Assistant ohne lokale KI benötigen',
            ],
            affiliateLinks: [
              { label: 'Beelink SER8 bei Amazon.de', url: 'https://www.amazon.de/s?k=Beelink+SER8', productName: 'Beelink SER8', productCategory: 'Mini PC' },
            ],
          },
          {
            rank: 2,
            name: 'Beelink EQ14',
            tagline: 'Budget-Wahl für Home Assistant + ein kleines Modell',
            verdict:
              'Der Intel N150 ist ein Chip mit 6 W TDP, der auf Effizienz statt Durchsatz ausgelegt ist – erwartungsgemäß betreibt er Home Assistant und ein 1–3B-Modell komfortabel, ein 7B-Modell dürfte auf dieser Hardwareklasse jedoch spürbar langsamer laufen.',
            pros: [
              'Niedrigster Preispunkt dieser Übersicht',
              'Sehr niedriger Leerlauf-Stromverbrauch, gut geeignet für ein 24/7-Gerät',
              'Nahezu lautloser Betrieb ist in dieser Leistungsklasse üblich',
            ],
            cons: [
              'Langsamer bei allem oberhalb eines kleinen Modells',
              'Weniger RAM-Spielraum als die Ryzen-Klasse',
              'Weniger geeignet, wenn Sie Frigate mit mehreren Kameras hinzufügen möchten',
            ],
            affiliateLinks: [
              { label: 'Preis prüfen →', url: 'https://www.bee-link.com/products/beelink-eq14-n150' },
              { label: 'Beelink EQ14 bei Amazon.de', url: 'https://www.amazon.de/s?k=Beelink+EQ14', productName: 'Beelink EQ14', productCategory: 'Mini PC' },
            ],
          },
          {
            rank: 3,
            name: 'GMKtec G3 Plus',
            tagline: 'Budget-Alternative zum EQ14',
            verdict:
              'Gleiche Intel-N150-Klasse wie der EQ14, mit dem bemerkenswerten Unterschied, dass der RAM bei den meisten Konfigurationen als vom Nutzer austauschbares SO-DIMM statt verlötet ausgeführt ist – prüfenswert, falls Sie den RAM später aufrüsten möchten.',
            pros: [
              'Ähnliches Preis-Leistungs-Profil wie der EQ14',
              'Aufrüstbarer RAM (SO-DIMM, bis 32 GB) bei manchen Konfigurationen',
              'Doppelte M.2-Speichererweiterung für Frigate-Aufnahmen',
            ],
            cons: [
              'Gleiche KI-Leistungsobergrenze wie andere Geräte der N150-Klasse',
              'Verfügbarkeit und genaue Konfiguration variieren je nach Händler',
            ],
            affiliateLinks: [
              { label: 'Preis prüfen →', url: 'https://www.gmktec.com/products/nucbox-g3-plus-enhanced-performance-mini-pc-with-intel-n150-processor' },
              { label: 'GMKtec G3 Plus bei Amazon.de', url: 'https://www.amazon.de/s?k=GMKtec+G3+Plus', productName: 'GMKtec G3 Plus', productCategory: 'Mini PC' },
            ],
          },
          {
            rank: 4,
            name: 'Minisforum UM890 Pro',
            tagline: 'Leistungsalternative zum SER8',
            verdict:
              'Aufgebaut um einen Ryzen 9 8945HS mit konfigurierbarem TDP bis 70 W – erwartungsgemäß liefert dies mit 32 GB RAM konfiguriert einen ähnlichen oder etwas höheren nachhaltigen KI-Durchsatz als der SER8, auf Kosten eines höheren Stromverbrauchs unter Last.',
            pros: [
              'Konfigurierbares TDP für mehr nachhaltige Leistung unter Last',
              'Gleiche iGPU-Klasse wie der SER8',
              'Barebone-Preisgestaltung gibt Flexibilität bei RAM/Speicher',
            ],
            cons: [
              'Höherer Stromverbrauch unter Dauerlast als der SER8',
              'Barebone-Einheiten benötigen separat gekauften RAM und Speicher',
              'Der Endpreis kann sich mit Importkosten ändern',
            ],
            affiliateLinks: [
              { label: 'Preis prüfen →', url: 'https://store.minisforum.com/products/minisforum-um890pro-mini-pc' },
              { label: 'Minisforum UM890 Pro bei Amazon.de', url: 'https://www.amazon.de/s?k=Minisforum+UM890+Pro', productName: 'Minisforum UM890 Pro', productCategory: 'Mini PC' },
            ],
          },
          {
            rank: 5,
            name: 'GEEKOM A9 Max',
            tagline: 'Beste Wahl für lokale KI und On-Device-Bildverarbeitung',
            verdict:
              'Der Ryzen AI 9 HX 370 kombiniert eine starke Radeon-890M-iGPU mit einer dedizierten NPU. Für die lokale LLM-Inferenz übernimmt erwartungsgemäß weiterhin die iGPU den Großteil der Arbeit – der Vorteil der NPU zeigt sich bei Bildaufgaben wie der Objekterkennung von Frigate, nicht beim reinen LLM-Durchsatz.',
            pros: [
              'Stärkste iGPU (Radeon 890M) dieser Übersicht',
              'Die NPU entlastet CPU/GPU bei Bilderkennungsaufgaben',
              'RAM bis 128 GB erweiterbar für größere Modelle neben dem Hub',
            ],
            cons: [
              'Höchster Preis dieser Übersicht, mit deutlichem Abstand',
              'Die NPU beschleunigt lokalen LLM-Chat nicht spürbar – kaufen Sie dieses Gerät nicht in Erwartung eines NPU-gestützten LLM-Boosts',
              'Mehr Leistung, als die meisten Home-Assistant-Aufbauten tatsächlich benötigen',
            ],
            affiliateLinks: [
              { label: 'Preis prüfen →', url: 'https://www.geekompc.com/geekom-a9-max-mini-pc/' },
              { label: 'GEEKOM A9 Max bei Amazon.de', url: 'https://www.amazon.de/s?k=GEEKOM+A9+Max', productName: 'GEEKOM A9 Max', productCategory: 'Mini PC' },
            ],
          },
        ],
      },
      comparison: {
        id: 'comparison',
        itemHeadings: true,
        title: 'Vergleich',
        content:
          '**Passen Sie das Gerät an Ihr Zielmodell und Budget an.** Preise, Verbrauchsangaben und Anschlussdetails sind Näherungswerte, entnommen aus Herstellerangaben und unabhängigen Hardware-Tests, Stand: offizielle Shop-Listenpreise – prüfen Sie das aktuelle Angebot vor dem Kauf.',
        columns: ['Modell', 'CPU', 'GPU/iGPU', 'RAM (gelistet/max.)', 'Ethernet', 'Speicher', 'Listenpreis (offiziell)', 'Leerlauf-/typischer Verbrauch', 'Ideal für'],
        rows: [
          { 'Modell': '[Beelink EQ14](/smart-home/beelink-eq14-local-ai-review)', 'CPU': 'Intel N150', 'GPU/iGPU': 'Intel UHD (integriert)', 'RAM (gelistet/max.)': '16 GB / max. 16 GB (1 SO-DIMM)', 'Ethernet': '2x 2,5GbE', 'Speicher': '2x M.2-NVMe-SSD', 'Listenpreis (offiziell)': '~359 $', 'Leerlauf-/typischer Verbrauch': '~8–10W Leerlauf, ~21–32W unter Last', 'Ideal für': 'HA + ein kleines Modell' },
          { 'Modell': '[GMKtec G3 Plus](/smart-home/gmktec-g3-plus-local-ai-review)', 'CPU': 'Intel N150', 'GPU/iGPU': 'Intel UHD (integriert)', 'RAM (gelistet/max.)': '16 GB / offiziell 16 GB, berichtet bis 32 GB (1 SO-DIMM)', 'Ethernet': '1x 2,5GbE', 'Speicher': '2x M.2 (2280 NVMe bis 4TB + 2242 SATA bis 2TB)', 'Listenpreis (offiziell)': '~329.99 $', 'Leerlauf-/typischer Verbrauch': '~9–14W Leerlauf, ~21–32W unter Last', 'Ideal für': 'HA + ein kleines Modell, Budget-Flexibilität' },
          { 'Modell': '[Beelink SER8](/smart-home/beelink-ser8-local-ai-review)', 'CPU': 'Ryzen 7 8845HS', 'GPU/iGPU': 'Radeon 780M', 'RAM (gelistet/max.)': '24 GB / bis 256 GB (2x DDR5-SO-DIMM)', 'Ethernet': '1x 2,5GbE', 'Speicher': '2x M.2 PCIe 4.0 (bis 8TB kombiniert)', 'Listenpreis (offiziell)': '~799 $ (24GB/1TB)', 'Leerlauf-/typischer Verbrauch': '~7–10W Leerlauf, ~45W+ unter nachhaltiger KI-Last', 'Ideal für': 'HA + Frigate + ein 7B-Modell' },
          { 'Modell': '[Minisforum UM890 Pro](/smart-home/minisforum-um890-pro-local-ai-review)', 'CPU': 'Ryzen 9 8945HS', 'GPU/iGPU': 'Gleiche Klasse wie SER8', 'RAM (gelistet/max.)': '32 GB / bis 96 GB (2x DDR5-SO-DIMM)', 'Ethernet': '2x 2,5GbE', 'Speicher': '2x M.2 NVMe + OCuLink für externe Erweiterung', 'Listenpreis (offiziell)': '~1.039 $ (32GB/1TB) / ~479 $ Barebone', 'Leerlauf-/typischer Verbrauch': '~7–9W Leerlauf, ~54–90W unter Dauerlast', 'Ideal für': 'Ähnlich SER8, konfigurierbarer' },
          { 'Modell': '[GEEKOM A9 Max](/smart-home/geekom-a9-max-local-ai-review)', 'CPU': 'Ryzen AI 9 HX 370', 'GPU/iGPU': 'Radeon 890M + NPU', 'RAM (gelistet/max.)': '32 GB / bis 128 GB (2x DDR5-SO-DIMM)', 'Ethernet': '2x 2,5GbE', 'Speicher': '2x M.2-NVMe-SSD', 'Listenpreis (offiziell)': '~1.299–1.599 $ (HX 370)', 'Leerlauf-/typischer Verbrauch': '~7–9W Leerlauf, ~20–34W typische Nutzung', 'Ideal für': 'Stärkste On-Device-KI + Bildverarbeitung' },
        ],
        items: [
          'Die A9-Max-Preise oben gelten für das Modell mit Ryzen AI 9 HX 370. GEEKOM verkauft außerdem eine Ausgabe 2026 mit Ryzen AI 9 HX 470 zu einem höheren Preis: [Notebookcheck](https://www.notebookcheck.net/Geekom-releases-A9-Max-2026-globally-with-new-AMD-processor-and-launch-discounts.1295757.0.html) nannte am 13. Mai 2026 einen Einführungspreis von 1.699 € in der Eurozone und 1.799 $ in den USA (jeweils 32 GB / 2 TB) bei einer UVP von 2.299 $. Prüfen Sie vor dem Kauf das aktuelle Angebot.',
          'Für VRAM und Quantisierungs-Tiefe siehe clusterübergreifend [beste Mini-PCs für lokale LLMs](/de/local-llms/best-mini-pcs-local-llm).',
          'Netzwerkhinweis: Jedes Gerät hier hat mindestens einen 2,5GbE-Anschluss – der EQ14, der Minisforum UM890 Pro und der GEEKOM A9 Max sogar zwei – für Home Assistant plus Kamera-Streams verringert eine kabelgebundene 2,5GbE-Verbindung das Risiko, dass das Netzwerk zum Flaschenhals wird.',
        ],
        image: '/images/best-mini-pc-home-assistant-local-ai-class-comparison-hero-de.webp',
        imageCaption: 'Mini-PC-Klassen für Home Assistant KI -- RAM-Empfehlung und Leistungsfähigkeit',
      },
      aiCapabilities: {
        id: 'ai-capabilities',
        title: 'Eignung auf einen Blick',
        content:
          '**Die Bewertungen unten spiegeln die erwartete Eignung basierend auf den veröffentlichten Spezifikationen und der Komponentenklasse jedes Geräts wider – nicht unabhängig von PromptQuorum an diesen konkreten Geräten gemessene Benchmarks. Betrachten Sie dies als Ausgangspunkt für die Dimensionierung Ihres Aufbaus, nicht als Garantie.** ★★★★★ = ausgezeichnete Eignung, ★★☆☆☆ = nutzbar, aber eingeschränkt.',
        columns: ['Mini-PC', 'Lokale KI (7B+)', 'Frigate (Kameras)', 'Lautstärke', 'Preisklasse'],
        rows: [
          { 'Mini-PC': '[Beelink SER8](/smart-home/beelink-ser8-local-ai-review)', 'Lokale KI (7B+)': '★★★★☆', 'Frigate (Kameras)': '★★★★☆', 'Lautstärke': 'Leise (kleiner Lüfter)', 'Preisklasse': '$$$' },
          { 'Mini-PC': '[Beelink EQ14](/smart-home/beelink-eq14-local-ai-review)', 'Lokale KI (7B+)': '★★☆☆☆', 'Frigate (Kameras)': '★★★☆☆', 'Lautstärke': 'Nahezu lautlos', 'Preisklasse': '$' },
          { 'Mini-PC': '[GMKtec G3 Plus](/smart-home/gmktec-g3-plus-local-ai-review)', 'Lokale KI (7B+)': '★★☆☆☆', 'Frigate (Kameras)': '★★★☆☆', 'Lautstärke': 'Nahezu lautlos', 'Preisklasse': '$' },
          { 'Mini-PC': '[Minisforum UM890 Pro](/smart-home/minisforum-um890-pro-local-ai-review)', 'Lokale KI (7B+)': '★★★★☆', 'Frigate (Kameras)': '★★★★☆', 'Lautstärke': 'Leise bis moderat (unter Last höher)', 'Preisklasse': '$$$' },
          { 'Mini-PC': '[GEEKOM A9 Max](/smart-home/geekom-a9-max-local-ai-review)', 'Lokale KI (7B+)': '★★★★★', 'Frigate (Kameras)': '★★★★★', 'Lautstärke': 'Leise bis moderat', 'Preisklasse': '$$$$' },
        ],
        note: 'Frigate-Kamera-Richtwerte (aus Frigates eigener Planungsdokumentation, keine PromptQuorum-Tests): Reine CPU-Erkennung stößt bei jedem Gerät bereits nach ein oder zwei Kameras an ihre Grenzen – Frigates Dokumentation empfiehlt hardwarebeschleunigte Erkennung (über die iGPU, einen Coral-USB-Beschleuniger oder eine OpenVINO-kompatible NPU) sobald Sie über leichte, gelegentliche Nutzung hinausgehen. Als grober Anhaltspunkt: Geräte der N150-Klasse eignen sich gut für eine Handvoll Kameras (2–4) mit GPU-/Coral-unterstützter Erkennung; Geräte der Ryzen-780M/890M-Klasse mit GPU-beschleunigter Erkennung können eine mittlere Kameraanzahl (etwa 6–10) angemessen bewältigen, bevor dedizierte NVR-Hardware sinnvoll wird. Prüfen Sie Frigates Planungsleitfaden für Ihre konkrete Kameraanzahl, Auflösung und Bildrate.',
      },
      decisionFilters: {
        id: 'best-for',
        title: 'Ideal Für…',
        items: [
          '**Budget um 330–360 $:** ein Intel-N150-Gerät (Beelink EQ14 oder GMKtec G3 Plus) deckt Home Assistant plus ein kleines Modell ab.',
          '**Möchten Sie ein 7B-Modell und Frigate zusammen:** steigen Sie auf einen Ryzen-7/9-Mini-PC mit starker iGPU um – den Beelink SER8 oder den Minisforum UM890 Pro.',
          '**Möchten Sie ein leises, stromsparendes 24/7-Gerät und benötigen kein großes Modell:** ein N150-Gerät verbraucht im Leerlauf am wenigsten und ist oft nahezu lautlos.',
          '**Möchten Sie die stärkste On-Device-KI und Bildverarbeitung:** die Kombination aus starker iGPU und NPU des GEEKOM A9 Max ist hier die leistungsfähigste Option, zum höchsten Preis.',
        ],
      },
      budgetPerformance: {
        id: 'budget-performance',
        title: 'Budget vs Leistung',
        content:
          '**Kaufen Sie das günstigste Gerät, das Ihr Zielmodell bei akzeptabler Latenz betreibt – meist ein Ryzen/Core-i-Mini-PC mit starker iGPU für ein 7B-Modell.** Geben Sie nicht zu viel für CPU- oder NPU-Leistung aus, die Sie nicht nutzen – siehe [Welches sollten Sie kaufen?](#which-to-buy) unten für eine direkte Empfehlung je Anwendungsfall.',
        items: [
          'Budget: ein stromsparendes N150-Gerät für HA plus ein winziges Modell.',
          'Ausgewogen: ein Ryzen-7/9-Mini-PC mit starker iGPU für ein 7B-Modell.',
          'Für die breitere Hardware-Entscheidung (Pi vs Mini-PC vs NAS) siehe [beste Hardware für ein lokales Smart Home](/de/smart-home/best-hardware-for-local-smart-home).',
        ],
        image: '/images/best-mini-pc-home-assistant-local-ai-pick-guide-hero-de.webp',
        imageCaption: 'Budget vs. Leistung: Die Wahl -- Kaufe die günstigste Box, die zu deinem Modell passt',
      },
      whichToBuy: {
        id: 'which-to-buy',
        title: 'Welches sollten Sie kaufen?',
        content:
          '**Passen Sie das Gerät an Ihren tatsächlichen Workload an, statt das leistungsfähigste verfügbare Gerät zu kaufen.**',
        items: [
          'Wenn Home Assistant Ihr einziger Workload ist: kaufen Sie den Beelink EQ14 oder den GMKtec G3 Plus.',
          'Wenn Sie Home Assistant plus ein lokales 7B-Modell auf einem Gerät möchten: kaufen Sie den Beelink SER8 (24-GB-Konfiguration).',
          'Wenn lokale KI-Leistung Priorität hat und das Budget es zulässt: steigen Sie auf den GEEKOM A9 Max oder den Minisforum UM890 Pro um.',
          'Wenn Sie Frigate mit mehreren Kameras betreiben: priorisieren Sie RAM und Speicher für Aufnahmen gegenüber roher CPU-Geschwindigkeit – siehe [lokale KI-Sicherheitskameras](/de/smart-home/local-ai-security-camera) zur Speicherplanung.',
        ],
        callouts: [
          { type: 'warning', text: 'Kaufen Sie den SER8 oder ein ähnlich teures Gerät nicht, wenn Sie nur Home Assistant und ein paar Automatisierungen möchten – ein N150-Gerät ist deutlich günstiger und für diesen Workload ausreichend.' },
          { type: 'warning', text: 'Kaufen Sie kein N150-Gerät, wenn Ihr Ziel ein reaktionsschnelles Modell der 7B-Klasse, Whisper und Frigate gleichzeitig ist – erwarten Sie, dass sich diese kombinierte Last langsam anfühlt.' },
          { type: 'warning', text: 'Kaufen Sie den GEEKOM A9 Max nicht in der Erwartung, dass seine NPU den lokalen LLM-Chat beschleunigt – das übernimmt größtenteils die iGPU; der Vorteil der NPU zeigt sich vor allem bei Bildaufgaben wie Frigate.' },
        ],
      },
      costAndPower: {
        id: 'cost-and-power',
        title: 'Gesamtkosten und Stromverbrauch',
        content:
          '**Die Hardware ist der wichtigste Kostenfaktor bei der Anschaffung – der Kern-Software-Stack ist kostenlos.** Home Assistant, Ollama und Frigate sind kostenlose Open-Source-Software, und viele lokale Modelle lassen sich unter ihrer jeweiligen Lizenz kostenlos herunterladen; der Mini-PC ist der größte Budgetposten, hinzu kommen Strom und Speicherplatz für Aufzeichnungen als laufende Kosten.',
        items: [
          '**Hardwarekosten nach Klasse:** günstiges N150-Gerät ~330–360 $; ausgewogenes Ryzen-7/9-Gerät ab ~799 $ (24 GB/1 TB, offizieller Shop, 25.10.2026); NPU-Spitzengerät ~1.299–1.599 $.',
          '**Stromverbrauch für ein 24/7-Gerät:** der Leerlaufverbrauch ist bei allen fünf Geräten dieser Übersicht weitgehend ähnlich (etwa 7–14W), aber die nachhaltige KI-Inferenzlast variiert stärker – ein N150-Gerät verbraucht unter Last deutlich weniger (~21–32W) als ein Ryzen-7/9-Gerät, das ein 7B-Modell betreibt (~45W oder mehr). Für ein rund um die Uhr laufendes Gerät summiert sich dieser Unterschied über ein Jahr mehr als die maximale Benchmark-Leistung.',
          'Die vom Hersteller veröffentlichten TDP-Werte setzen die Obergrenze (N150: 6W; 8845HS/8945HS: 45W, bei manchen Boards konfigurierbar bis 70W; HX 370: konfigurierbar 15–54W) – der tatsächliche Verbrauch hängt vom Workload und den BIOS-Energiemodus-Einstellungen ab.',
        ],
      },
      setupNotes: {
        id: 'setup-notes',
        title: 'Einrichtungshinweise',
        content:
          '**Betreiben Sie Home Assistant OS oder einen Container, installieren Sie Ollama und bestätigen Sie, dass die iGPU/NPU für die Inferenz genutzt wird.** Halten Sie das Gerät für Zuverlässigkeit per Kabel am Netzwerk.',
        items: [
          'Installieren Sie Home Assistant – siehe [Erste Schritte](/de/smart-home/home-assistant-getting-started).',
          'Installieren Sie Ollama und laden Sie ein kleines Modell – siehe [Ollama installieren](/de/local-llms/how-to-install-ollama).',
          'Verdrahten Sie Ollama in Home Assistant – siehe [der Leitfaden zur Ollama-Integration](/de/smart-home/home-assistant-ollama-integration).',
        ],
        note: 'Empfohlener Software-Stack: Für ein Gerät mit einem einzigen Zweck ist die direkte Installation von Home Assistant OS (HAOS) der einfachste Weg – es verwaltet seine eigenen Updates und Add-ons mit dem geringsten Einrichtungsaufwand. Wenn Sie Frigate, Ollama und Home Assistant als separate, unabhängig aktualisierbare Dienste auf einem Gerät betreiben möchten – oder später weitere selbst gehostete Apps hinzufügen wollen –, bietet eine Proxmox-Schicht (oder ein ähnlicher Hypervisor) mit HAOS in einer eigenen VM und Frigate/Ollama in Containern mehr Flexibilität, kostet aber zusätzliche Einrichtungszeit. Speziell für Ollama: Laden Sie ein quantisiertes Modell (Q4_K_M ist ein vernünftiger Standard für RAM-begrenzte Geräte) und bestätigen Sie, dass GPU-Offload aktiv ist – bei AMD-iGPUs bedeutet das in der Regel, dass das Vulkan- oder ROCm-Backend genutzt wird statt auf reine CPU-Inferenz zurückzufallen, die deutlich langsamer ist.',
      },
      faqSection: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          { q: 'Home Assistant Green oder lieber ein Mini-PC?', a: 'Das hängt davon ab, ob Sie lokale KI nutzen möchten. Home Assistant Green ist die offizielle Plug-and-play-Box und reicht für Automatisierungen allein aus. Ein lokales Sprachmodell über Ollama, die Objekterkennung mit Frigate oder Whisper auf demselben Gerät zu betreiben, liegt außerhalb dessen, wofür es ausgelegt ist; dafür würden Sie in der Regel einen Mini-PC ergänzen oder diese Dienste auf einem separaten Rechner in Ihrem Netzwerk betreiben. Wenn Sie heute nur Home Assistant nutzen, aber später lokale KI planen, erspart Ihnen ein Intel-N150-Mini-PC ab rund 330 $ einen doppelten Kauf.' },
          { q: 'Gibt es Mini-PCs mit vorinstalliertem Home Assistant?', a: 'Vereinzelt, aber es lohnt sich selten. Die offizielle vorinstallierte Route sind die Home-Assistant-Geräte des Projekts selbst; bei gewöhnlichen Mini-PCs ist ein vorinstalliertes System eher ein Aufpreis für einen Schritt, den Sie in etwa 15 Minuten selbst erledigen. Das Image von Home Assistant OS wird auf das interne Laufwerk geschrieben, über einen USB-Installationsstick oder ein Live-System. Wichtiger als die Vorinstallation ist, dass RAM und Datenträger zu Ihrem Ziel passen.' },
          { q: 'Worauf sollte ich beim Kauf eines Mini-PCs für Home Assistant achten?', a: 'Auf vier Punkte: RAM, Datenträger, Netzwerk und TDP. Für Home Assistant allein genügen 8 GB; sobald ein Modell der 7B-Klasse mitlaufen soll, sind 16 GB die untere Grenze und 32 GB komfortabel. Eine NVMe-SSD statt eMMC verhindert Engpässe bei der Datenbank. 2,5-Gbit-Ethernet hilft bei mehreren Kameras. Die TDP entscheidet über Dauerstromverbrauch und Lautstärke: 6 W bei der Intel-N-Serie gegenüber 45 W und mehr bei Ryzen-7/9-Geräten.' },
          { q: 'Gibt es einen lüfterlosen Mini-PC für Home Assistant?', a: 'Vollständig lüfterlose Gehäuse sind eine eigene, meist teurere Gerätekategorie. Die günstigen N150-Geräte in dieser Übersicht sind nicht lüfterlos, im Betrieb aber nahezu lautlos – bei 6 W TDP läuft der Lüfter im Alltag kaum hörbar. Für ein Gerät im Wohnraum ist das in der Praxis der entscheidende Punkt. Ryzen-7/9-Geräte mit 45 bis 70 W sind unter KI-Last deutlich hörbar und gehören eher in den Technikraum.' },
          { q: 'Welcher Rechner eignet sich für Home Assistant?', a: 'Mini-PC, Rechner und Computer meinen hier dasselbe – die Auswahl richtet sich nach dem Ziel, nicht nach der Bauform. Für Home Assistant plus ein kleines Modell genügt ein Intel-N150-Rechner ab rund 330 $. Für Frigate-Objekterkennung zusammen mit einem 7B-Modell ist ein Ryzen-7/9-Gerät mit 32 GB die passende Klasse, etwa der Beelink SER8; die 24-GB-Konfiguration kostete rund 799 $, 32 GB kosten mehr. Erst wenn Sprachmodelle dauerhaft auf dem Gerät laufen sollen, lohnt ein NPU-Gerät.' },
          { q: 'Intel N100 oder N150 für Home Assistant?', a: 'Beide reichen für Home Assistant aus. Der N150 ist die neuere Ausgabe derselben Effizienzklasse mit etwas höheren Taktraten; am Verbrauch von rund 6 W TDP ändert sich nichts. Für Automatisierungen, Add-ons und ein kleines Modell nehmen sich die beiden im Alltag wenig. Die Grenze ist bei beiden dieselbe: für ein reaktionsschnelles Modell der 7B-Klasse zusammen mit Frigate ist diese Klasse zu schwach.' },
          { q: 'Taugt ein Mini-PC als KI- und Smart-Home-Server im Heimnetz?', a: 'Ja, aber nicht in der Budgetklasse. Ein Ryzen-7/9-Gerät mit 32 GB stellt über Ollama einen OpenAI-kompatiblen Endpunkt im Heimnetz bereit, den Home Assistant und andere Geräte gemeinsam nutzen können. Unter Dauerlast liegt der Verbrauch bei N150-Geräten bei etwa 21 bis 32 W und bei Ryzen-Geräten deutlich darüber. Ein N150-Rechner eignet sich als KI-Server nur für sehr kleine Modelle.' },
          { q: 'Kann ein Mini-PC sowohl Home Assistant als auch ein lokales LLM betreiben?', a: 'Ja. Ein Mini-PC mit genug RAM und einer leistungsfähigen integrierten GPU oder NPU betreibt Home Assistant und ein kleines lokales LLM zusammen und kann Whisper und Frigate hinzufügen. Dieser Ein-Geräte-Ansatz ist der einfachste Weg zu einem lokalen KI-Smart-Home.' },
          { q: 'Wie viel RAM brauche ich?', a: 'Genug, um Ihr Zielmodell plus Home Assistant und etwaige Add-ons zu fassen. Ein kleines Modell braucht nur bescheidenen RAM, während es einem 7B-Modell, das bequem neben dem Hub läuft, von reichlich RAM profitiert. Passen Sie den RAM an das größte geplante Modell an.' },
          { q: 'Intel oder AMD für einen Home-Assistant-Mini-PC?', a: 'Beides funktioniert. Ein stromsparendes Intel-N-Serie-Gerät ist für leichte Nutzung am günstigsten; ein Mini-PC mit AMD Ryzen oder Intel Core i und starker integrierter GPU bewältigt ein 7B-Modell besser. Wählen Sie nach der gewünschten Modellgröße und Latenz.' },
          { q: 'Was ist der günstigste Mini-PC, der ein lokales LLM betreibt?', a: 'Ein stromsparender Intel-N-Serie-Mini-PC ist der günstigste, der Home Assistant plus ein sehr kleines Modell betreiben kann, wenn auch mit langsameren Antworten. Für einen flotteren Assistenten der 7B-Klasse steigen Sie auf einen Ryzen- oder Core-i-Mini-PC mit starker iGPU um.' },
          { q: 'Wie viel kostet der gesamte Aufbau inklusive Software?', a: 'Die Hardware ist der wichtigste Kostenfaktor bei der Anschaffung. Home Assistant, Ollama und Frigate sind kostenlose Open-Source-Software, und viele lokale Modelle lassen sich unter ihrer jeweiligen Lizenz kostenlos herunterladen (prüfen Sie die Lizenz des jeweiligen Modells auf kommerzielle Nutzung). Zu den laufenden Kosten zählen Strom und, wenn Sie Video aufzeichnen, Speicherplatz. Die Hardware reicht von rund 330 $ für ein N150-Gerät bis zu etwa 1.299 $+ für die stärkste NPU-Option in diesem Ratgeber.' },
        ],
      },
      unitReviews: {
        id: 'unit-reviews',
        title: 'Ausführliche Übersicht der einzelnen Mini-PCs',
        content:
          '**Jeder Mini-PC unten hat eine eigene Seite mit Konfiguration, Kompatibilität und Kaufüberlegungen.**',
        items: [
          '[Beelink SER8 — vollständige Übersicht](/smart-home/beelink-ser8-local-ai-review)',
          '[GEEKOM A9 Max — vollständige Übersicht](/smart-home/geekom-a9-max-local-ai-review)',
          '[Minisforum UM890 Pro — vollständige Übersicht](/smart-home/minisforum-um890-pro-local-ai-review)',
          '[Beelink EQ14 — vollständige Übersicht](/smart-home/beelink-eq14-local-ai-review)',
          '[GMKtec G3 Plus — vollständige Übersicht](/smart-home/gmktec-g3-plus-local-ai-review)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Lektüre',
        items: [
          '[Beste Hardware für ein lokales Smart Home](/de/smart-home/best-hardware-for-local-smart-home) – Pi vs Mini-PC vs NAS vs Server',
          '[Ihr Smart Home mit einem lokalen LLM betreiben](/de/smart-home/local-llm-smart-home-complete-guide) – was das Gerät betreibt',
          '[Ollama mit Home Assistant verbinden](/de/smart-home/home-assistant-ollama-integration) – das Modell einbinden',
          '[Beste Mini-PCs für lokale LLMs](/de/local-llms/best-mini-pcs-local-llm) – clusterübergreifend: VRAM und Hardware-Tiefe',
          '[Lokale KI-Sicherheitskameras](/de/smart-home/local-ai-security-camera) – Speicher- und Kameraanzahl-Planung für Frigate',
          '[Balkonkraftwerk ohne Cloud mit Home Assistant](/de/balcony-solar/home-assistant-balcony-solar-no-cloud) — Solarertrag lokal vom gleichen Gerät überwachen',
          '[NVIDIA Jetson Orin Nano für Smart-Home-KI: Test (2026)](/de/smart-home/nvidia-jetson-orin-nano-smart-home-review) – GPU-Alternative zum Mini-PC',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Beste Mini-PCs für Home Assistant + lokale KI (2026)',
      description: 'Bester Mini-PC für Home Assistant 2026: Beelink SER8 für Frigate + ein 7B-Modell; Intel-N150-Geräte (~330–360 $) fürs Budget; GEEKOM A9 Max (~1.299 $+) für On-Device-KI. Direkt verglichen.',
      url: 'https://www.promptquorum.com/de/smart-home/best-mini-pc-home-assistant-local-ai',
      inLanguage: 'de',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-13',
      about: [{ '@type': 'Thing', name: 'Mini-PC' }, { '@type': 'Thing', name: 'Home Assistant' }, { '@type': 'Thing', name: 'Lokales LLM' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'de',
      mainEntity: [
        { '@type': 'Question', name: 'Home Assistant Green oder lieber ein Mini-PC?', acceptedAnswer: { '@type': 'Answer', text: 'Das hängt davon ab, ob Sie lokale KI nutzen möchten. Home Assistant Green ist die offizielle Plug-and-play-Box und reicht für Automatisierungen allein aus. Ein lokales Sprachmodell über Ollama, die Objekterkennung mit Frigate oder Whisper auf demselben Gerät zu betreiben, liegt außerhalb dessen, wofür es ausgelegt ist; dafür würden Sie in der Regel einen Mini-PC ergänzen oder diese Dienste auf einem separaten Rechner in Ihrem Netzwerk betreiben. Wenn Sie heute nur Home Assistant nutzen, aber später lokale KI planen, erspart Ihnen ein Intel-N150-Mini-PC ab rund 330 $ einen doppelten Kauf.' } },
        { '@type': 'Question', name: 'Gibt es Mini-PCs mit vorinstalliertem Home Assistant?', acceptedAnswer: { '@type': 'Answer', text: 'Vereinzelt, aber es lohnt sich selten. Die offizielle vorinstallierte Route sind die Home-Assistant-Geräte des Projekts selbst; bei gewöhnlichen Mini-PCs ist ein vorinstalliertes System eher ein Aufpreis für einen Schritt, den Sie in etwa 15 Minuten selbst erledigen. Das Image von Home Assistant OS wird auf das interne Laufwerk geschrieben, über einen USB-Installationsstick oder ein Live-System. Wichtiger als die Vorinstallation ist, dass RAM und Datenträger zu Ihrem Ziel passen.' } },
        { '@type': 'Question', name: 'Worauf sollte ich beim Kauf eines Mini-PCs für Home Assistant achten?', acceptedAnswer: { '@type': 'Answer', text: 'Auf vier Punkte: RAM, Datenträger, Netzwerk und TDP. Für Home Assistant allein genügen 8 GB; sobald ein Modell der 7B-Klasse mitlaufen soll, sind 16 GB die untere Grenze und 32 GB komfortabel. Eine NVMe-SSD statt eMMC verhindert Engpässe bei der Datenbank. 2,5-Gbit-Ethernet hilft bei mehreren Kameras. Die TDP entscheidet über Dauerstromverbrauch und Lautstärke: 6 W bei der Intel-N-Serie gegenüber 45 W und mehr bei Ryzen-7/9-Geräten.' } },
        { '@type': 'Question', name: 'Gibt es einen lüfterlosen Mini-PC für Home Assistant?', acceptedAnswer: { '@type': 'Answer', text: 'Vollständig lüfterlose Gehäuse sind eine eigene, meist teurere Gerätekategorie. Die günstigen N150-Geräte in dieser Übersicht sind nicht lüfterlos, im Betrieb aber nahezu lautlos – bei 6 W TDP läuft der Lüfter im Alltag kaum hörbar. Für ein Gerät im Wohnraum ist das in der Praxis der entscheidende Punkt. Ryzen-7/9-Geräte mit 45 bis 70 W sind unter KI-Last deutlich hörbar und gehören eher in den Technikraum.' } },
        { '@type': 'Question', name: 'Welcher Rechner eignet sich für Home Assistant?', acceptedAnswer: { '@type': 'Answer', text: 'Mini-PC, Rechner und Computer meinen hier dasselbe – die Auswahl richtet sich nach dem Ziel, nicht nach der Bauform. Für Home Assistant plus ein kleines Modell genügt ein Intel-N150-Rechner ab rund 330 $. Für Frigate-Objekterkennung zusammen mit einem 7B-Modell ist ein Ryzen-7/9-Gerät mit 32 GB die passende Klasse, etwa der Beelink SER8; die 24-GB-Konfiguration kostete rund 799 $, 32 GB kosten mehr. Erst wenn Sprachmodelle dauerhaft auf dem Gerät laufen sollen, lohnt ein NPU-Gerät.' } },
        { '@type': 'Question', name: 'Intel N100 oder N150 für Home Assistant?', acceptedAnswer: { '@type': 'Answer', text: 'Beide reichen für Home Assistant aus. Der N150 ist die neuere Ausgabe derselben Effizienzklasse mit etwas höheren Taktraten; am Verbrauch von rund 6 W TDP ändert sich nichts. Für Automatisierungen, Add-ons und ein kleines Modell nehmen sich die beiden im Alltag wenig. Die Grenze ist bei beiden dieselbe: für ein reaktionsschnelles Modell der 7B-Klasse zusammen mit Frigate ist diese Klasse zu schwach.' } },
        { '@type': 'Question', name: 'Taugt ein Mini-PC als KI- und Smart-Home-Server im Heimnetz?', acceptedAnswer: { '@type': 'Answer', text: 'Ja, aber nicht in der Budgetklasse. Ein Ryzen-7/9-Gerät mit 32 GB stellt über Ollama einen OpenAI-kompatiblen Endpunkt im Heimnetz bereit, den Home Assistant und andere Geräte gemeinsam nutzen können. Unter Dauerlast liegt der Verbrauch bei N150-Geräten bei etwa 21 bis 32 W und bei Ryzen-Geräten deutlich darüber. Ein N150-Rechner eignet sich als KI-Server nur für sehr kleine Modelle.' } },
        { '@type': 'Question', name: 'Kann ein Mini-PC sowohl Home Assistant als auch ein lokales LLM betreiben?', acceptedAnswer: { '@type': 'Answer', text: 'Ja. Ein Mini-PC mit genug RAM und einer leistungsfähigen iGPU oder NPU betreibt Home Assistant und ein kleines lokales LLM zusammen und kann Whisper und Frigate hinzufügen.' } },
        { '@type': 'Question', name: 'Wie viel RAM brauche ich?', acceptedAnswer: { '@type': 'Answer', text: 'Genug, um Ihr Zielmodell plus Home Assistant und Add-ons zu fassen. Ein kleines Modell braucht bescheidenen RAM; ein 7B-Modell bequem zu betreiben profitiert von reichlich RAM.' } },
        { '@type': 'Question', name: 'Intel oder AMD für einen Home-Assistant-Mini-PC?', acceptedAnswer: { '@type': 'Answer', text: 'Beides funktioniert. Ein stromsparendes Intel-N-Serie-Gerät ist für leichte Nutzung am günstigsten; ein AMD Ryzen oder Intel Core i mit starker iGPU bewältigt ein 7B-Modell besser.' } },
        { '@type': 'Question', name: 'Was ist der günstigste Mini-PC, der ein lokales LLM betreibt?', acceptedAnswer: { '@type': 'Answer', text: 'Ein stromsparender Intel-N-Serie-Mini-PC kann Home Assistant plus ein sehr kleines Modell betreiben, wenn auch langsamer. Für einen flotteren 7B-Assistenten steigen Sie auf einen Ryzen oder Core i mit starker iGPU um.' } },
        { '@type': 'Question', name: 'Wie viel kostet der gesamte Aufbau inklusive Software?', acceptedAnswer: { '@type': 'Answer', text: 'Die Hardware ist der wichtigste Kostenfaktor bei der Anschaffung. Home Assistant, Ollama und Frigate sind kostenlose Open-Source-Software, und viele lokale Modelle lassen sich unter ihrer jeweiligen Lizenz kostenlos herunterladen (prüfen Sie die Lizenz des jeweiligen Modells auf kommerzielle Nutzung). Zu den laufenden Kosten zählen Strom und, wenn Sie Video aufzeichnen, Speicherplatz. Die Hardware reicht von rund 330 $ für ein N150-Gerät bis zu etwa 1.299 $+ für die stärkste NPU-Option in diesem Ratgeber.' } },
      ],
    },
  },

  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-04-25',
    theme: 'Decision & Comparison',
    designSkin: 'hub',
    affiliateDisclosure: true,
    title: 'Mejores Mini PC para Home Assistant + IA Local (2026)',
    seoTitle: 'Mejor Mini PC para Home Assistant + IA Local en 2026',
    intro:
      'El mejor mini PC para ejecutar Home Assistant más un LLM local en un solo equipo en 2026 es el Beelink SER8 (Ryzen 7 8845HS, Radeon 780M, 24 GB), unos US$799 (precio de lista de Beelink el 25 de octubre de 2026), que ejecuta el hub, Frigate y un modelo 7B con Ollama. Con menos presupuesto, un equipo Intel N150 como el Beelink EQ14 o el GMKtec G3 Plus (unos US$330–360) ejecuta Home Assistant y un modelo pequeño. Para la IA en el dispositivo y la visión más potentes, el GEEKOM A9 Max (Ryzen AI 9 HX 370, desde US$1.299) sube un escalón más. Esta guía de compra compara los cinco equipos concretos uno junto a otro, da una recomendación directa para cada caso de uso y cubre notas de configuración, con enlace cruzado a la guía de hardware de local-llms para la profundidad de VRAM.',
    metaDescription:
      'Mejor mini PC para Home Assistant 2026: Beelink SER8 con Frigate + modelo 7B, equipos N150 (~US$330–360) económicos, GEEKOM A9 Max para IA.',
    heroImage: '/images/best-mini-pc-home-assistant-local-ai-class-comparison-hero-es.webp',
    twitterDescription:
      'Mejor mini PC para Home Assistant 2026: el Beelink SER8 ejecuta Frigate + un modelo 7B con Ollama; equipos Intel N150 económicos (~US$330–360); GEEKOM A9 Max (~US$1.299+) para IA en el dispositivo. 5 equipos comparados.',
    readTime: '10 min de lectura',
    educationalLevel: 'Intermediate',
    audience: 'Compradores que eligen un mini PC para Home Assistant e IA local',
    primaryTerm: 'best mini PC Home Assistant local AI',
    targetKeywords: [
      'mejor mini pc home assistant ia local',
      'mini pc home assistant llm',
      'home assistant ia local hardware',
      'mini pc ollama home assistant',
      'home assistant mini pc 2026',
    ],
    leadAnswerBlock:
      '**El mejor mini PC integral para Home Assistant más un LLM local en 2026 es el Beelink SER8 (Ryzen 7 8845HS, Radeon 780M, 24 GB), unos US$799 (precio de lista de Beelink el 25 de octubre de 2026): ejecuta el hub, Frigate y un modelo 7B con Ollama en un solo equipo.** Para una configuración económica o casi silenciosa, un equipo Intel N150 como el Beelink EQ14 o el GMKtec G3 Plus (unos US$330–360) ejecuta Home Assistant y un modelo pequeño. Para la IA en el dispositivo más potente, el GEEKOM A9 Max (desde US$1.299) sube un escalón más. Prioriza la RAM y la iGPU sobre la frecuencia bruta de la CPU para la latencia de IA.',
    quickAnswerTop: {
      es: {
        question: '¿Qué mini PC es mejor para Home Assistant e IA local en 2026?',
        answer:
          'Para la mayoría, el Beelink SER8 (Ryzen 7 8845HS, Radeon 780M, 24 GB, unos US$799, precio de lista de Beelink el 25 de octubre de 2026) es la mejor opción: su iGPU fuerte ejecuta un modelo 7B con Ollama junto a Home Assistant, Frigate y Whisper. Con menos presupuesto o para un equipo casi silencioso, un mini PC Intel N150 como el Beelink EQ14 o el GMKtec G3 Plus (unos US$330–360) ejecuta Home Assistant más un modelo pequeño. Para la IA en el dispositivo y la visión más potentes, un mini PC Ryzen AI como el GEEKOM A9 Max (desde US$1.299) sube un escalón más.',
        bullets: [
          'Mejor integral: Beelink SER8 (Ryzen 7 8845HS, 24 GB), ~US$799 (precio de lista de Beelink el 25 de octubre de 2026) — HA + Frigate + un modelo 7B con Ollama',
          'Económico / casi silencioso: Intel N150 (Beelink EQ14, GMKtec G3 Plus) ~US$330–360 — HA + un modelo pequeño',
          'Mejor para IA local: GEEKOM A9 Max (Ryzen AI 9 HX 370) ~US$1.299+ — la iGPU + NPU más potentes para visión',
          'Prioriza la RAM y una iGPU capaz sobre la frecuencia de la CPU; más RAM aloja un modelo mayor',
          'Consulta la guía de hardware de local-llms para la profundidad de VRAM',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resumen', anchor: 'tldr' },
      { label: 'Selecciones Rápidas', anchor: 'quick-picks' },
      { label: 'Qué necesitas para HA + LLM', anchor: 'what-you-need' },
      { label: 'Los 5 Mini PC Comparados', anchor: 'mini-pc-picks' },
      { label: 'Comparación', anchor: 'comparison' },
      { label: 'Idoneidad de un Vistazo', anchor: 'ai-capabilities' },
      { label: 'Ideal Para…', anchor: 'best-for' },
      { label: 'Presupuesto vs Rendimiento', anchor: 'budget-performance' },
      { label: '¿Cuál Deberías Comprar?', anchor: 'which-to-buy' },
      { label: 'Coste Total y Consumo', anchor: 'cost-and-power' },
      { label: 'Notas de configuración', anchor: 'setup-notes' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'El mejor mini PC para Home Assistant más un LLM local tiene RAM amplia y una iGPU o NPU capaz para ejecutar el hub y un modelo pequeño en un solo equipo.' },
      { type: 'plain-terms', content: 'Un mini PC es un ordenador pequeño y de bajo consumo que puede ejecutar todo tu smart home más un modelo de IA local. Las dos cosas que más importan son la RAM (suficiente para alojar el modelo y el hub) y un chip gráfico o NPU capaz (para mantener la IA con buena respuesta). La frecuencia de la CPU importa menos.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Resumen',
        isTldr: true,
        items: [
          'Prioriza la RAM y una GPU integrada o NPU capaz sobre la frecuencia bruta de la CPU',
          'Un mini PC de bajo consumo de la serie N de Intel (~US$330–360) ejecuta Home Assistant y un modelo pequeño',
          'Un mini PC Ryzen 7/9 con una iGPU fuerte (~US$799, precio de lista de Beelink el 25 de octubre de 2026) maneja un modelo 7B junto al hub',
          'Un mini PC con NPU Ryzen AI (~US$1.299+) es la opción más potente para IA en el dispositivo y visión',
          'Un solo mini PC puede ejecutar Home Assistant, Ollama, Whisper y Frigate juntos',
          'Consulta la guía de hardware de local-llms (entre clústeres) para detalles de VRAM',
        ],
      },
      quickPicks: {
        id: 'quick-picks',
        title: 'Selecciones Rápidas',
        content:
          '**Tres configuraciones cubren la mayoría de instalaciones de Home Assistant + IA local.** Elige según tu presupuesto y el tamaño de modelo que quieras ejecutar.',
        items: [
          '**Mejor en general — Beelink SER8 (24 GB):** ejecuta Home Assistant, Frigate y un modelo 7B con Ollama en un solo equipo. US$799 era el precio de lista oficial de Beelink para 24 GB / 1 TB el 25-10-2026; el 26-12-2026 la tienda ya no ofrecía este modelo. Una configuración de 32 GB cuesta más — consulta la oferta actual.',
          '**Mejor económico — Beelink EQ14 o GMKtec G3 Plus (Intel N150):** ejecuta Home Assistant más un modelo pequeño (1–3B) por unos US$330–360.',
          '**Mejor para IA local — GEEKOM A9 Max (Ryzen AI 9 HX 370):** la iGPU más potente y una NPU para visión en el dispositivo; normalmente US$1.299–1.599 según configuración y vendedor.',
        ],
        affiliateLinks: [
          { label: 'Beelink SER8 en Amazon.es', url: 'https://www.amazon.es/s?k=Beelink+SER8', productName: 'Beelink SER8', productCategory: 'Mini PC' },
          { label: 'Ver precio del EQ14 →', url: 'https://www.bee-link.com/products/beelink-eq14-n150', productName: 'Beelink EQ14', productCategory: 'Mini PC' },
          { label: 'Beelink EQ14 en Amazon.es', url: 'https://www.amazon.es/s?k=Beelink+EQ14', productName: 'Beelink EQ14', productCategory: 'Mini PC' },
          { label: 'Ver precio del A9 Max →', url: 'https://www.geekompc.com/geekom-a9-max-mini-pc/', productName: 'GEEKOM A9 Max', productCategory: 'Mini PC' },
          { label: 'GEEKOM A9 Max en Amazon.es', url: 'https://www.amazon.es/s?k=GEEKOM+A9+Max', productName: 'GEEKOM A9 Max', productCategory: 'Mini PC' },
        ],
        note: 'Precios — precios de lista de las tiendas oficiales en dólares estadounidenses; en tu país pueden variar según impuestos locales. EQ14, G3 Plus y UM890 Pro comprobados el 26-12-2026. Las cifras del SER8 (8845HS) y del A9 Max (HX 370) se registraron el 25-10-2026; el 26-12-2026 la tienda Beelink ya no ofrecía el SER8 8845HS. El precio de los mini PC cambia con rapidez y los precios de terceros (no verificados aquí) pueden diferir; confirma la oferta vigente antes de comprar.',
      },
      whatYouNeed: {
        id: 'what-you-need',
        title: 'Qué necesitas para HA + LLM en un equipo',
        content:
          '**Necesitas suficiente RAM para alojar el modelo más Home Assistant, y una iGPU o NPU capaz para mantener el modelo con buena respuesta.** La frecuencia de la CPU es secundaria para esta carga.',
        items: [
          'RAM: margen suficiente para el tamaño de modelo que quieras más el hub y los complementos.',
          'Gráficos/NPU: una GPU integrada o NPU capaz reduce la latencia del LLM y de Whisper.',
          'Almacenamiento: espacio para grabaciones si también ejecutas Frigate — consulta [cámaras de seguridad con IA local](/es/smart-home/local-ai-security-camera).',
        ],
      },
      productCards: {
        id: 'mini-pc-picks',
        title: 'Los 5 Mini PC Comparados',
        content:
          '**Tres clases cubren la mayoría de necesidades: la serie N de bajo consumo para IA ligera, Ryzen/Core i con una iGPU fuerte para un modelo 7B, y mini PC con NPU para IA eficiente en el dispositivo.** A continuación se explica para qué está pensado cada uno de los cinco equipos concretos de esta guía, según sus especificaciones publicadas — no pruebas independientes realizadas por PromptQuorum.',
        rankedItems: [
          {
            rank: 1,
            name: 'Beelink SER8',
            tagline: 'Mejor opción general para Home Assistant + un modelo 7B',
            verdict:
              'Con un Ryzen 7 8845HS y una iGPU Radeon 780M, se espera que sea la opción de un solo equipo más potente de esta guía para ejecutar Home Assistant, Frigate y un modelo de clase 7B con Ollama juntos. La iGPU 780M — no una NPU — es la que realiza el trabajo pesado de la inferencia del LLM local. Pruebas independientes de la comunidad de un modelo 7B cuantizado (Q4_K_M) usando [llama.cpp con offload de GPU vía Vulkan](https://github.com/ggml-org/llama.cpp/discussions/10879) en la Radeon 780M reportan entre 8 y 18 tokens/segundo, según el modelo concreto y la longitud de contexto — un dato de referencia útil, aunque no una medición de PromptQuorum en este equipo exacto.',
            pros: [
              'GPU integrada potente para modelos de clase 7B',
              'Los 24 GB de RAM (ampliables) dejan margen para el hub más complementos',
              'Maneja Home Assistant, Frigate y Whisper en un solo equipo',
              'El consumo en reposo es moderado para su clase de rendimiento (ver tabla de Comparación)',
              'Un puerto 2.5GbE para una conexión cableada fiable',
            ],
            cons: [
              'Más caro que un equipo N150',
              'Mayor consumo bajo carga de IA que un equipo de bajo consumo',
              'Excesivo si solo necesitas Home Assistant sin IA local',
            ],
            affiliateLinks: [
              { label: 'Beelink SER8 en Amazon.es', url: 'https://www.amazon.es/s?k=Beelink+SER8', productName: 'Beelink SER8', productCategory: 'Mini PC' },
            ],
          },
          {
            rank: 2,
            name: 'Beelink EQ14',
            tagline: 'Opción económica para Home Assistant + un modelo pequeño',
            verdict:
              'El Intel N150 es un chip de 6 W de TDP diseñado para la eficiencia, no para el rendimiento — se espera que ejecute Home Assistant y un modelo de 1–3B con comodidad, pero un modelo 7B probablemente sería notablemente más lento en esta clase de hardware.',
            pros: [
              'El precio más bajo de esta guía',
              'Consumo en reposo muy bajo, adecuado para un equipo que funciona 24/7',
              'Funcionamiento casi silencioso, habitual en esta clase de consumo',
            ],
            cons: [
              'Más lento con cualquier cosa por encima de un modelo pequeño',
              'Menos margen de RAM que las opciones de clase Ryzen',
              'No es la mejor opción si planeas añadir Frigate con varias cámaras',
            ],
            affiliateLinks: [
              { label: 'Ver precio →', url: 'https://www.bee-link.com/products/beelink-eq14-n150' },
              { label: 'Beelink EQ14 en Amazon.es', url: 'https://www.amazon.es/s?k=Beelink+EQ14', productName: 'Beelink EQ14', productCategory: 'Mini PC' },
            ],
          },
          {
            rank: 3,
            name: 'GMKtec G3 Plus',
            tagline: 'Alternativa económica al EQ14',
            verdict:
              'Misma clase Intel N150 que el EQ14, con la diferencia notable de que su RAM es un módulo SO-DIMM reemplazable por el usuario en la mayoría de configuraciones en lugar de estar soldada — merece la pena comprobarlo si más adelante quieres ampliar la RAM.',
            pros: [
              'Perfil de precio y rendimiento similar al EQ14',
              'RAM ampliable (SO-DIMM, hasta 32 GB) en algunas configuraciones',
              'Expansión de almacenamiento M.2 doble para grabaciones de Frigate',
            ],
            cons: [
              'Mismo límite de rendimiento de IA que otros equipos de clase N150',
              'La disponibilidad y la configuración exacta varían según el vendedor',
            ],
            affiliateLinks: [
              { label: 'Ver precio →', url: 'https://www.gmktec.com/products/nucbox-g3-plus-enhanced-performance-mini-pc-with-intel-n150-processor' },
              { label: 'GMKtec G3 Plus en Amazon.es', url: 'https://www.amazon.es/s?k=GMKtec+G3+Plus', productName: 'GMKtec G3 Plus', productCategory: 'Mini PC' },
            ],
          },
          {
            rank: 4,
            name: 'Minisforum UM890 Pro',
            tagline: 'Alternativa de mayor rendimiento al SER8',
            verdict:
              'Construido en torno a un Ryzen 9 8945HS con un TDP configurable de hasta 70 W, se espera que ofrezca un rendimiento de IA sostenido similar o ligeramente superior al del SER8 una vez configurado con 32 GB de RAM, a costa de un mayor consumo bajo carga.',
            pros: [
              'TDP configurable para un rendimiento más sostenido bajo carga',
              'Misma clase de iGPU que el SER8',
              'El precio "barebones" da flexibilidad para elegir tu propia RAM/almacenamiento',
            ],
            cons: [
              'Mayor consumo bajo carga sostenida que el SER8',
              'Las unidades barebones requieren comprar RAM y almacenamiento por separado',
              'El precio final puede variar con los costes de importación',
            ],
            affiliateLinks: [
              { label: 'Ver precio →', url: 'https://store.minisforum.com/products/minisforum-um890pro-mini-pc' },
              { label: 'Minisforum UM890 Pro en Amazon.es', url: 'https://www.amazon.es/s?k=Minisforum+UM890+Pro', productName: 'Minisforum UM890 Pro', productCategory: 'Mini PC' },
            ],
          },
          {
            rank: 5,
            name: 'GEEKOM A9 Max',
            tagline: 'Mejor para IA local y visión en el dispositivo',
            verdict:
              'El Ryzen AI 9 HX 370 combina una iGPU Radeon 890M potente con una NPU dedicada. Para la inferencia del LLM local, se espera que la iGPU siga haciendo la mayor parte del trabajo — la ventaja de la NPU se nota en tareas de visión como la detección de objetos de Frigate, no en el rendimiento bruto del LLM.',
            pros: [
              'La iGPU más potente (Radeon 890M) de esta guía',
              'La NPU descarga parte del trabajo de detección visual de la CPU/GPU',
              'RAM ampliable hasta 128 GB para ejecutar modelos mayores junto al hub',
            ],
            cons: [
              'El precio más alto de esta guía, por un margen amplio',
              'La NPU no acelera de forma significativa el chat con LLM local — no la compres esperando una mejora del LLM impulsada por la NPU',
              'Más capacidad de la que la mayoría de instalaciones de Home Assistant realmente necesita',
            ],
            affiliateLinks: [
              { label: 'Ver precio →', url: 'https://www.geekompc.com/geekom-a9-max-mini-pc/' },
              { label: 'GEEKOM A9 Max en Amazon.es', url: 'https://www.amazon.es/s?k=GEEKOM+A9+Max', productName: 'GEEKOM A9 Max', productCategory: 'Mini PC' },
            ],
          },
        ],
      },
      comparison: {
        id: 'comparison',
        itemHeadings: true,
        title: 'Comparación',
        content:
          '**Ajusta el equipo a tu modelo objetivo y presupuesto.** Los precios, las cifras de consumo y los datos de conectividad son aproximados, obtenidos de listados del fabricante y análisis de hardware independientes según los precios de lista de las tiendas oficiales — confirma el listado vigente antes de comprar.',
        columns: ['Modelo', 'CPU', 'GPU/iGPU', 'RAM (listada/máx.)', 'Ethernet', 'Almacenamiento', 'Precio de lista oficial', 'Consumo en reposo / típico', 'Ideal para'],
        rows: [
          { 'Modelo': '[Beelink EQ14](/smart-home/beelink-eq14-local-ai-review)', 'CPU': 'Intel N150', 'GPU/iGPU': 'Intel UHD (integrada)', 'RAM (listada/máx.)': '16 GB / máx. 16 GB (1 SO-DIMM)', 'Ethernet': '2x 2.5GbE', 'Almacenamiento': '2x SSD M.2 NVMe', 'Precio de lista oficial': '~US$359', 'Consumo en reposo / típico': '~8–10W en reposo, ~21–32W bajo carga', 'Ideal para': 'HA + un modelo pequeño' },
          { 'Modelo': '[GMKtec G3 Plus](/smart-home/gmktec-g3-plus-local-ai-review)', 'CPU': 'Intel N150', 'GPU/iGPU': 'Intel UHD (integrada)', 'RAM (listada/máx.)': '16 GB / oficialmente 16 GB, hasta 32 GB reportado (1 SO-DIMM)', 'Ethernet': '1x 2.5GbE', 'Almacenamiento': '2x M.2 (2280 NVMe hasta 4TB + 2242 SATA hasta 2TB)', 'Precio de lista oficial': '~US$329.99', 'Consumo en reposo / típico': '~9–14W en reposo, ~21–32W bajo carga', 'Ideal para': 'HA + un modelo pequeño, flexibilidad de presupuesto' },
          { 'Modelo': '[Beelink SER8](/smart-home/beelink-ser8-local-ai-review)', 'CPU': 'Ryzen 7 8845HS', 'GPU/iGPU': 'Radeon 780M', 'RAM (listada/máx.)': '24 GB / hasta 256 GB (2x SO-DIMM DDR5)', 'Ethernet': '1x 2.5GbE', 'Almacenamiento': '2x M.2 PCIe 4.0 (hasta 8TB combinados)', 'Precio de lista oficial': '~US$799 (24GB/1TB)', 'Consumo en reposo / típico': '~7–10W en reposo, ~45W+ bajo carga de IA sostenida', 'Ideal para': 'HA + Frigate + un modelo 7B' },
          { 'Modelo': '[Minisforum UM890 Pro](/smart-home/minisforum-um890-pro-local-ai-review)', 'CPU': 'Ryzen 9 8945HS', 'GPU/iGPU': 'Misma clase que el SER8', 'RAM (listada/máx.)': '32 GB / hasta 96 GB (2x SO-DIMM DDR5)', 'Ethernet': '2x 2.5GbE', 'Almacenamiento': '2x M.2 NVMe + OCuLink para expansión externa', 'Precio de lista oficial': '~US$1.039 (32GB/1TB) / ~US$479 barebones', 'Consumo en reposo / típico': '~7–9W en reposo, ~54–90W bajo carga sostenida', 'Ideal para': 'Similar al SER8, más configurable' },
          { 'Modelo': '[GEEKOM A9 Max](/smart-home/geekom-a9-max-local-ai-review)', 'CPU': 'Ryzen AI 9 HX 370', 'GPU/iGPU': 'Radeon 890M + NPU', 'RAM (listada/máx.)': '32 GB / hasta 128 GB (2x SO-DIMM DDR5)', 'Ethernet': '2x 2.5GbE', 'Almacenamiento': '2x SSD M.2 NVMe', 'Precio de lista oficial': '~US$1.299–1.599 (HX 370)', 'Consumo en reposo / típico': '~7–9W en reposo, ~20–34W en uso típico', 'Ideal para': 'La IA en el dispositivo + visión más potentes' },
        ],
        items: [
          'Los precios del A9 Max de arriba corresponden al modelo con Ryzen AI 9 HX 370. GEEKOM también vende una edición 2026 con Ryzen AI 9 HX 470 a un precio mayor: [Notebookcheck](https://www.notebookcheck.net/Geekom-releases-A9-Max-2026-globally-with-new-AMD-processor-and-launch-discounts.1295757.0.html) informó el 13 de mayo de 2026 de un precio de lanzamiento de 1.699 € en la eurozona y de US$1.799 en EE. UU. (32 GB / 2 TB), frente a un PVP recomendado de US$2.299. Confirma la oferta actual antes de comprar.',
          'Para VRAM y profundidad de cuantización, consulta entre clústeres [mejores mini PC para LLM locales](/es/local-llms/best-mini-pcs-local-llm).',
          'Nota sobre red: todos los equipos de esta guía llevan al menos un puerto 2.5GbE — el EQ14, el Minisforum UM890 Pro y el GEEKOM A9 Max incluso llevan dos — para Home Assistant más streams de cámaras, una conexión cableada de 2.5GbE reduce la probabilidad de que la red se convierta en el cuello de botella.',
        ],
        image: '/images/best-mini-pc-home-assistant-local-ai-class-comparison-hero-es.webp',
        imageCaption: 'Clases de Mini PC para IA de Home Assistant -- Guía de RAM y capacidades',
      },
      aiCapabilities: {
        id: 'ai-capabilities',
        title: 'Idoneidad de un Vistazo',
        content:
          '**Las valoraciones de abajo reflejan la idoneidad esperada según las especificaciones publicadas y la clase de componentes de cada equipo, no benchmarks medidos de forma independiente por PromptQuorum en estos equipos concretos — trátalo como punto de partida para dimensionar tu instalación, no como una garantía.** ★★★★★ = excelente ajuste, ★★☆☆☆ = utilizable pero limitado.',
        columns: ['Mini PC', 'IA local (7B+)', 'Frigate (cámaras)', 'Ruido', 'Nivel de precio'],
        rows: [
          { 'Mini PC': '[Beelink SER8](/smart-home/beelink-ser8-local-ai-review)', 'IA local (7B+)': '★★★★☆', 'Frigate (cámaras)': '★★★★☆', 'Ruido': 'Bajo (ventilador pequeño)', 'Nivel de precio': '$$$' },
          { 'Mini PC': '[Beelink EQ14](/smart-home/beelink-eq14-local-ai-review)', 'IA local (7B+)': '★★☆☆☆', 'Frigate (cámaras)': '★★★☆☆', 'Ruido': 'Casi silencioso', 'Nivel de precio': '$' },
          { 'Mini PC': '[GMKtec G3 Plus](/smart-home/gmktec-g3-plus-local-ai-review)', 'IA local (7B+)': '★★☆☆☆', 'Frigate (cámaras)': '★★★☆☆', 'Ruido': 'Casi silencioso', 'Nivel de precio': '$' },
          { 'Mini PC': '[Minisforum UM890 Pro](/smart-home/minisforum-um890-pro-local-ai-review)', 'IA local (7B+)': '★★★★☆', 'Frigate (cámaras)': '★★★★☆', 'Ruido': 'Bajo-moderado (más alto bajo carga)', 'Nivel de precio': '$$$' },
          { 'Mini PC': '[GEEKOM A9 Max](/smart-home/geekom-a9-max-local-ai-review)', 'IA local (7B+)': '★★★★★', 'Frigate (cámaras)': '★★★★★', 'Ruido': 'Bajo-moderado', 'Nivel de precio': '$$$$' },
        ],
        note: 'Guía de número de cámaras para Frigate (de la propia documentación de planificación de Frigate, no pruebas de PromptQuorum): la detección solo con CPU tiene dificultades pasadas una o dos cámaras, sea cual sea el equipo — la documentación de Frigate recomienda detección acelerada por hardware (mediante la iGPU, un acelerador Coral USB, o una NPU compatible con OpenVINO) en cuanto superas el uso ligero y ocasional. Como guía aproximada: los equipos de clase N150 son cómodos con un puñado de cámaras (2–4) usando detección asistida por GPU/Coral; los equipos de clase Ryzen 780M/890M con detección acelerada por GPU pueden manejar razonablemente un número medio de cámaras (aproximadamente 6–10) antes de que convenga planificar hardware NVR dedicado. Confirma con la guía de planificación de Frigate para tu número de cámaras, resolución y fotogramas concretos.',
      },
      decisionFilters: {
        id: 'best-for',
        title: 'Ideal Para…',
        items: [
          '**Presupuesto de unos US$330–360:** un equipo Intel N150 (Beelink EQ14 o GMKtec G3 Plus) cubre Home Assistant más un modelo pequeño.',
          '**Quieres un modelo 7B y Frigate a la vez:** sube a un mini PC Ryzen 7/9 con una iGPU fuerte — el Beelink SER8 o el Minisforum UM890 Pro.',
          '**Quieres un equipo silencioso y de bajo consumo funcionando 24/7 y no necesitas un modelo grande:** un equipo N150 consume menos en reposo y suele ser casi silencioso.',
          '**Quieres la IA en el dispositivo y la visión más potentes:** la combinación de una iGPU fuerte y una NPU del GEEKOM A9 Max es la opción más capaz aquí, al precio más alto.',
        ],
      },
      budgetPerformance: {
        id: 'budget-performance',
        title: 'Presupuesto vs rendimiento',
        content:
          '**Compra el equipo más barato que ejecute tu modelo objetivo con latencia aceptable — normalmente un mini PC Ryzen/Core i con una iGPU fuerte para un modelo 7B.** No gastes de más en capacidad de CPU o NPU que no vayas a usar — consulta [¿Cuál Deberías Comprar?](#which-to-buy) más abajo para una recomendación directa según el caso de uso.',
        items: [
          'Económico: un equipo de la serie N de bajo consumo para HA más un modelo diminuto.',
          'Equilibrado: un mini PC Ryzen 7/9 con una iGPU fuerte para un modelo 7B.',
          'Para la decisión de hardware más amplia (Pi vs mini PC vs NAS), consulta [mejor hardware para un smart home local](/es/smart-home/best-hardware-for-local-smart-home).',
        ],
        image: '/images/best-mini-pc-home-assistant-local-ai-pick-guide-hero-es.webp',
        imageCaption: 'Presupuesto vs Rendimiento: la Elección -- Compra la caja más barata que se ajuste a tu modelo',
      },
      whichToBuy: {
        id: 'which-to-buy',
        title: '¿Cuál Deberías Comprar?',
        content:
          '**Ajusta el equipo a tu carga de trabajo real en lugar de comprar la unidad más capaz disponible.**',
        items: [
          'Si Home Assistant es tu única carga de trabajo: compra el Beelink EQ14 o el GMKtec G3 Plus.',
          'Si quieres Home Assistant más un modelo 7B local en un solo equipo: compra el Beelink SER8 (configuración de 24 GB).',
          'Si el rendimiento de IA local es la prioridad y el presupuesto lo permite: sube al GEEKOM A9 Max o al Minisforum UM890 Pro.',
          'Si ejecutas Frigate con varias cámaras: prioriza la RAM y el almacenamiento para grabaciones sobre la velocidad bruta de la CPU — consulta [cámaras de seguridad con IA local](/es/smart-home/local-ai-security-camera) para planificar el almacenamiento.',
        ],
        callouts: [
          { type: 'warning', text: 'No compres el SER8 ni un equipo de precio similar si solo quieres Home Assistant y unas cuantas automatizaciones — un equipo N150 es bastante más barato y suficiente para esa carga de trabajo.' },
          { type: 'warning', text: 'No compres un equipo N150 si tu objetivo es un modelo de clase 7B con buena respuesta, Whisper y Frigate funcionando a la vez — espera que se note lento con esa carga combinada.' },
          { type: 'warning', text: 'No compres el GEEKOM A9 Max esperando que su NPU acelere el chat con LLM local — la iGPU hace la mayor parte de ese trabajo; el beneficio de la NPU se nota sobre todo en tareas de visión como Frigate.' },
        ],
      },
      costAndPower: {
        id: 'cost-and-power',
        title: 'Coste Total y Consumo',
        content:
          '**El hardware es el principal coste inicial — la pila de software principal es gratuita.** Home Assistant, Ollama y Frigate son software gratuito y de código abierto, y muchos modelos locales se pueden descargar gratis bajo sus propias licencias; el mini PC es la principal partida del presupuesto, con la electricidad y el almacenamiento de las grabaciones como costes de funcionamiento.',
        items: [
          '**Coste de hardware por nivel:** equipo económico N150 ~US$330–360; equipo equilibrado Ryzen 7/9 desde ~US$799 (24 GB/1 TB, tienda oficial, 25-10-2026); equipo con NPU de gama superior ~US$1.299–1.599.',
          '**Consumo para un equipo 24/7:** el consumo en reposo es bastante similar entre los cinco equipos de esta guía (aproximadamente 7–14W), pero la carga sostenida de inferencia de IA varía más — un equipo N150 consume notablemente menos bajo carga (~21–32W) que un equipo Ryzen 7/9 ejecutando un modelo 7B (~45W o más). Para un equipo que funciona las 24 horas, esa diferencia se acumula a lo largo de un año más que el rendimiento máximo en pruebas comparativas.',
          'Las cifras de TDP publicadas por el fabricante marcan el límite superior (N150: 6W; 8845HS/8945HS: 45W, configurable hasta 70W en algunas placas; HX 370: configurable 15–54W) — el consumo real depende de la carga de trabajo y de los ajustes del modo de energía en la BIOS.',
        ],
      },
      setupNotes: {
        id: 'setup-notes',
        title: 'Notas de configuración',
        content:
          '**Ejecuta Home Assistant OS o un contenedor, instala Ollama y confirma que la iGPU/NPU se usa para la inferencia.** Mantén el equipo cableado a tu red para fiabilidad.',
        items: [
          'Instala Home Assistant — consulta [primeros pasos](/es/smart-home/home-assistant-getting-started).',
          'Instala Ollama y descarga un modelo pequeño — consulta [cómo instalar Ollama](/es/local-llms/how-to-install-ollama).',
          'Cablea Ollama en Home Assistant — consulta [la guía de integración de Ollama](/es/smart-home/home-assistant-ollama-integration).',
        ],
        note: 'Pila de software recomendada: para un equipo de propósito único, instalar Home Assistant OS (HAOS) directamente es el camino más simple — gestiona sus propias actualizaciones y complementos con la mínima fricción. Si quieres ejecutar Frigate, Ollama y Home Assistant como servicios separados y actualizables de forma independiente en un solo equipo — o planeas añadir otras apps autoalojadas más adelante —, una capa de Proxmox (u otro hipervisor similar) con HAOS en su propia VM y Frigate/Ollama en contenedores da más flexibilidad a costa de tiempo de configuración adicional. En cuanto a Ollama: descarga un modelo cuantizado (Q4_K_M es un valor por defecto razonable para equipos con RAM limitada) y confirma que el offload a GPU está activo — en iGPUs de AMD esto normalmente significa que se está usando el backend Vulkan o ROCm en lugar de caer en inferencia solo con CPU, que es notablemente más lenta.',
      },
      faqSection: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          { q: '¿Puede un mini PC hacer tanto Home Assistant como un LLM local?', a: 'Sí. Un mini PC con suficiente RAM y una GPU integrada o NPU capaz ejecuta Home Assistant y un LLM local pequeño juntos, y puede añadir Whisper y Frigate. Este enfoque de un solo equipo es la forma más simple de tener un smart home con IA local.' },
          { q: '¿Cuánta RAM necesito?', a: 'Suficiente para alojar tu modelo objetivo más Home Assistant y cualquier complemento. Un modelo pequeño necesita poca RAM, mientras que ejecutar un modelo 7B cómodamente junto al hub se beneficia de RAM amplia. Ajusta la RAM al modelo más grande que planees ejecutar.' },
          { q: '¿Intel o AMD para un mini PC de Home Assistant?', a: 'Ambos funcionan. Un equipo de la serie N de Intel de bajo consumo es el más barato para uso ligero; un mini PC con AMD Ryzen o Intel Core i con una GPU integrada fuerte maneja mejor un modelo 7B. Elige según el tamaño de modelo y la latencia que quieras.' },
          { q: '¿Cuál es el mini PC más barato que ejecuta un LLM local?', a: 'Un mini PC de la serie N de Intel de bajo consumo es el más barato que puede ejecutar Home Assistant más un modelo muy pequeño, aunque las respuestas son más lentas. Para un asistente más ágil de clase 7B, sube a un mini PC Ryzen o Core i con una iGPU fuerte.' },
          { q: '¿Cuánto cuesta toda la instalación, incluyendo el software?', a: 'El hardware es el principal coste inicial. Home Assistant, Ollama y Frigate son software gratuito y de código abierto, y muchos modelos locales se pueden descargar gratis bajo sus propias licencias (revisa la licencia de cada modelo para uso comercial). Los costes de funcionamiento incluyen la electricidad y, si grabas vídeo, el almacenamiento. El hardware va desde unos US$330 por un equipo N150 hasta alrededor de US$1.299+ por la opción con NPU más potente de esta guía.' },
          { q: '¿Home Assistant Green o un mini PC?', a: 'Depende de si quieres IA local. Home Assistant Green es la caja oficial plug-and-play y basta para automatizaciones por sí solo. Ejecutar un modelo de lenguaje local con Ollama, la detección de objetos de Frigate o Whisper en el mismo dispositivo queda fuera de aquello para lo que está diseñado; para eso normalmente añadirías un mini PC, o ejecutarías esos servicios en otro equipo de tu red. Si hoy solo quieres Home Assistant pero planeas incorporar IA local más adelante, un mini PC Intel N150 desde unos US$330 te evita comprar dos veces.' },
          { q: '¿Existen mini PC con Home Assistant preinstalado?', a: 'En ocasiones, pero rara vez vale la pena pagar por ello. La vía preinstalada oficial son los dispositivos propios del proyecto Home Assistant; en los mini PC corrientes, un sistema preinstalado suele ser un sobrecoste por un paso que puedes hacer tú mismo en unos 15 minutos. La imagen de Home Assistant OS se escribe en la unidad interna mediante una memoria USB de instalación o un sistema live. Importan más una RAM y un almacenamiento acordes con tu objetivo que la preinstalación.' },
          { q: '¿Qué debo tener en cuenta al comprar un mini PC para Home Assistant?', a: 'Cuatro cosas: RAM, almacenamiento, red y TDP. Home Assistant por sí solo funciona con 8 GB; si además quieres ejecutar un modelo de clase 7B, 16 GB es el mínimo y 32 GB es lo cómodo. Un SSD NVMe en lugar de eMMC evita cuellos de botella en la base de datos. Ethernet de 2.5 Gbit ayuda con varias cámaras. El TDP determina el consumo continuo y el ruido: 6 W en la serie N de Intel frente a 45 W o más en los equipos Ryzen 7/9.' },
          { q: '¿Existe un mini PC sin ventilador para Home Assistant?', a: 'Las carcasas totalmente sin ventilador son una categoría aparte, normalmente más cara. Los equipos N150 económicos de esta guía no son fanless, pero son casi silenciosos en uso: con un TDP de 6 W, el ventilador apenas se oye en el día a día. Para un equipo en una zona de estar, ese es el punto decisivo en la práctica. Los equipos Ryzen 7/9 de 45–70 W se oyen claramente con carga de IA y pertenecen a un cuarto de servicio.' },
          { q: '¿Qué equipo sirve para Home Assistant?', a: 'Aquí mini PC, equipo y desktop significan lo mismo: la elección depende del objetivo, no del formato. Para Home Assistant más un modelo pequeño, basta un mini PC Intel N150 desde unos US$330. Para la detección de objetos de Frigate junto con un modelo 7B, un equipo Ryzen 7/9 con 32 GB es la clase adecuada, como el Beelink SER8; su configuración de 24 GB costaba unos US$799 y la de 32 GB cuesta más. Un equipo con NPU solo compensa cuando quieres que los modelos de lenguaje se ejecuten en el dispositivo de forma permanente.' },
          { q: '¿Intel N100 o N150 para Home Assistant?', a: 'Ambos bastan para Home Assistant. El N150 es la revisión más reciente de la misma clase de eficiencia, con frecuencias de reloj algo mayores; el TDP de unos 6 W no cambia. Para automatizaciones, complementos y un modelo pequeño, la diferencia en el día a día es mínima. Ambos chocan con el mismo límite: para un modelo de clase 7B con buena respuesta junto con Frigate, esta clase se queda corta.' },
          { q: '¿Sirve un mini PC como servidor de IA y smart home en la red doméstica?', a: 'Sí, pero no en la gama económica. Un equipo Ryzen 7/9 con 32 GB expone un endpoint compatible con OpenAI mediante Ollama en la red doméstica, que Home Assistant y otros dispositivos pueden compartir. Con carga sostenida, los equipos N150 consumen unos 21–32 W y los Ryzen claramente más. Un equipo N150 sirve como servidor de IA solo para modelos muy pequeños.' },
        ],
      },
      unitReviews: {
        id: 'unit-reviews',
        title: 'Análisis detallado de cada mini PC',
        content:
          '**Cada mini PC de abajo tiene una página dedicada que cubre configuración, compatibilidad y consideraciones de compra.**',
        items: [
          '[Beelink SER8 — análisis completo](/smart-home/beelink-ser8-local-ai-review)',
          '[GEEKOM A9 Max — análisis completo](/smart-home/geekom-a9-max-local-ai-review)',
          '[Minisforum UM890 Pro — análisis completo](/smart-home/minisforum-um890-pro-local-ai-review)',
          '[Beelink EQ14 — análisis completo](/smart-home/beelink-eq14-local-ai-review)',
          '[GMKtec G3 Plus — análisis completo](/smart-home/gmktec-g3-plus-local-ai-review)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Mejor hardware para un smart home local](/es/smart-home/best-hardware-for-local-smart-home) — Pi vs mini PC vs NAS vs servidor',
          '[Ejecutar tu smart home con un LLM local](/es/smart-home/local-llm-smart-home-complete-guide) — qué ejecuta el equipo',
          '[Conectar Ollama a Home Assistant](/es/smart-home/home-assistant-ollama-integration) — integra el modelo',
          '[Mejores mini PC para LLM locales](/es/local-llms/best-mini-pcs-local-llm) — entre clústeres: VRAM y detalle de hardware',
          '[Cámaras de seguridad con IA local](/es/smart-home/local-ai-security-camera) — planificación de almacenamiento y número de cámaras para Frigate',
          '[Solar de balcón sin nube con Home Assistant](/es/balcony-solar/home-assistant-balcony-solar-no-cloud) — monitoriza la producción solar localmente desde el mismo equipo',
          '[NVIDIA Jetson Orin Nano para IA en el hogar inteligente: análisis (2026)](/es/smart-home/nvidia-jetson-orin-nano-smart-home-review) — alternativa con GPU al mini PC',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Mejores Mini PC para Home Assistant + IA Local (2026)',
      description: 'Mejor mini PC para Home Assistant 2026: Beelink SER8 con Frigate + modelo 7B, equipos N150 (~US$330–360) económicos, GEEKOM A9 Max para IA.',
      url: 'https://www.promptquorum.com/es/smart-home/best-mini-pc-home-assistant-local-ai',
      inLanguage: 'es',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-13',
      about: [{ '@type': 'Thing', name: 'Mini PC' }, { '@type': 'Thing', name: 'Home Assistant' }, { '@type': 'Thing', name: 'LLM local' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'es',
      mainEntity: [
        { '@type': 'Question', name: '¿Puede un mini PC hacer tanto Home Assistant como un LLM local?', acceptedAnswer: { '@type': 'Answer', text: 'Sí. Un mini PC con suficiente RAM y una iGPU o NPU capaz ejecuta Home Assistant y un LLM local pequeño juntos, y puede añadir Whisper y Frigate.' } },
        { '@type': 'Question', name: '¿Cuánta RAM necesito?', acceptedAnswer: { '@type': 'Answer', text: 'Suficiente para alojar tu modelo objetivo más Home Assistant y complementos. Un modelo pequeño necesita poca RAM; ejecutar un modelo 7B cómodamente se beneficia de RAM amplia.' } },
        { '@type': 'Question', name: '¿Intel o AMD para un mini PC de Home Assistant?', acceptedAnswer: { '@type': 'Answer', text: 'Ambos funcionan. Un equipo de la serie N de Intel de bajo consumo es el más barato para uso ligero; un AMD Ryzen o Intel Core i con una iGPU fuerte maneja mejor un modelo 7B.' } },
        { '@type': 'Question', name: '¿Cuál es el mini PC más barato que ejecuta un LLM local?', acceptedAnswer: { '@type': 'Answer', text: 'Un mini PC de la serie N de Intel de bajo consumo puede ejecutar Home Assistant más un modelo muy pequeño, aunque más lento. Para un asistente 7B más ágil, sube a un Ryzen o Core i con una iGPU fuerte.' } },
        { '@type': 'Question', name: '¿Cuánto cuesta toda la instalación, incluyendo el software?', acceptedAnswer: { '@type': 'Answer', text: 'El hardware es el principal coste inicial. Home Assistant, Ollama y Frigate son software gratuito y de código abierto, y muchos modelos locales se pueden descargar gratis bajo sus propias licencias (revisa la licencia de cada modelo para uso comercial). Los costes de funcionamiento incluyen la electricidad y, si grabas vídeo, el almacenamiento. El hardware va desde unos US$330 por un equipo N150 hasta alrededor de US$1.299+ por la opción con NPU más potente de esta guía.' } },
        { '@type': 'Question', name: '¿Home Assistant Green o un mini PC?', acceptedAnswer: { '@type': 'Answer', text: 'Depende de si quieres IA local. Home Assistant Green es la caja oficial plug-and-play y basta para automatizaciones por sí solo. Ejecutar un modelo de lenguaje local con Ollama, la detección de objetos de Frigate o Whisper en el mismo dispositivo queda fuera de aquello para lo que está diseñado; para eso normalmente añadirías un mini PC, o ejecutarías esos servicios en otro equipo de tu red. Si hoy solo quieres Home Assistant pero planeas incorporar IA local más adelante, un mini PC Intel N150 desde unos US$330 te evita comprar dos veces.' } },
        { '@type': 'Question', name: '¿Existen mini PC con Home Assistant preinstalado?', acceptedAnswer: { '@type': 'Answer', text: 'En ocasiones, pero rara vez vale la pena pagar por ello. La vía preinstalada oficial son los dispositivos propios del proyecto Home Assistant; en los mini PC corrientes, un sistema preinstalado suele ser un sobrecoste por un paso que puedes hacer tú mismo en unos 15 minutos. La imagen de Home Assistant OS se escribe en la unidad interna mediante una memoria USB de instalación o un sistema live. Importan más una RAM y un almacenamiento acordes con tu objetivo que la preinstalación.' } },
        { '@type': 'Question', name: '¿Qué debo tener en cuenta al comprar un mini PC para Home Assistant?', acceptedAnswer: { '@type': 'Answer', text: 'Cuatro cosas: RAM, almacenamiento, red y TDP. Home Assistant por sí solo funciona con 8 GB; si además quieres ejecutar un modelo de clase 7B, 16 GB es el mínimo y 32 GB es lo cómodo. Un SSD NVMe en lugar de eMMC evita cuellos de botella en la base de datos. Ethernet de 2.5 Gbit ayuda con varias cámaras. El TDP determina el consumo continuo y el ruido: 6 W en la serie N de Intel frente a 45 W o más en los equipos Ryzen 7/9.' } },
        { '@type': 'Question', name: '¿Existe un mini PC sin ventilador para Home Assistant?', acceptedAnswer: { '@type': 'Answer', text: 'Las carcasas totalmente sin ventilador son una categoría aparte, normalmente más cara. Los equipos N150 económicos de esta guía no son fanless, pero son casi silenciosos en uso: con un TDP de 6 W, el ventilador apenas se oye en el día a día. Para un equipo en una zona de estar, ese es el punto decisivo en la práctica. Los equipos Ryzen 7/9 de 45–70 W se oyen claramente con carga de IA y pertenecen a un cuarto de servicio.' } },
        { '@type': 'Question', name: '¿Qué equipo sirve para Home Assistant?', acceptedAnswer: { '@type': 'Answer', text: 'Aquí mini PC, equipo y desktop significan lo mismo: la elección depende del objetivo, no del formato. Para Home Assistant más un modelo pequeño, basta un mini PC Intel N150 desde unos US$330. Para la detección de objetos de Frigate junto con un modelo 7B, un equipo Ryzen 7/9 con 32 GB es la clase adecuada, como el Beelink SER8; su configuración de 24 GB costaba unos US$799 y la de 32 GB cuesta más. Un equipo con NPU solo compensa cuando quieres que los modelos de lenguaje se ejecuten en el dispositivo de forma permanente.' } },
        { '@type': 'Question', name: '¿Intel N100 o N150 para Home Assistant?', acceptedAnswer: { '@type': 'Answer', text: 'Ambos bastan para Home Assistant. El N150 es la revisión más reciente de la misma clase de eficiencia, con frecuencias de reloj algo mayores; el TDP de unos 6 W no cambia. Para automatizaciones, complementos y un modelo pequeño, la diferencia en el día a día es mínima. Ambos chocan con el mismo límite: para un modelo de clase 7B con buena respuesta junto con Frigate, esta clase se queda corta.' } },
        { '@type': 'Question', name: '¿Sirve un mini PC como servidor de IA y smart home en la red doméstica?', acceptedAnswer: { '@type': 'Answer', text: 'Sí, pero no en la gama económica. Un equipo Ryzen 7/9 con 32 GB expone un endpoint compatible con OpenAI mediante Ollama en la red doméstica, que Home Assistant y otros dispositivos pueden compartir. Con carga sostenida, los equipos N150 consumen unos 21–32 W y los Ryzen claramente más. Un equipo N150 sirve como servidor de IA solo para modelos muy pequeños.' } },
      ],
    },
  },
  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-04-25',
    theme: 'Decision & Comparison',
    designSkin: 'hub',
    affiliateDisclosure: true,
    title: 'Home Assistant + 로컬 AI 미니 PC 추천 (2026)',
    seoTitle: '2026 Home Assistant 로컬 AI 미니 PC 추천',
    intro:
      '2026년 하나의 기기에서 Home Assistant와 로컬 LLM을 실행하기 위한 최고의 미니 PC는 Beelink SER8(Ryzen 7 8845HS, Radeon 780M, 24 GB, 2026년 10월 25일 Beelink 정가 기준 약 $799)로, 허브와 Frigate, Ollama의 7B 모델을 함께 실행합니다. 예산이 빠듯하다면 Beelink EQ14 또는 GMKtec G3 Plus 같은 Intel N150 기기(약 $330–360)가 Home Assistant와 소형 모델을 실행합니다. 가장 강력한 온-디바이스 AI와 비전을 원한다면 GEEKOM A9 Max(Ryzen AI 9 HX 370, 약 $1,299–1,599)가 한 단계 더 나아갑니다. 이 구매 가이드는 다섯 가지 구체적인 제품을 나란히 비교하고, 각 사용 사례에 대한 직접적인 추천을 제공하며, 설정 메모를 다룹니다. VRAM 심층 정보는 local-llms 하드웨어 가이드로 크로스 링크합니다. 이 페이지의 금액은 달러 기준 미국 가격이며, 국내 판매가는 환율·세금·유통 비용에 따라 다릅니다. 국내 가격은 다나와에서 확인하세요.',
    metaDescription:
      'Home Assistant 미니 PC 추천 2026: Beelink SER8, 예산형 Intel N150, AI용 GEEKOM A9 Max.',
    heroImage: '/images/best-mini-pc-home-assistant-local-ai-class-comparison-hero-ko.webp',
    twitterDescription:
      '2026년 Home Assistant 최고의 미니 PC: Beelink SER8이 Frigate + 7B 모델을 실행; 예산용 Intel N150 기기(약 $330–360); 온-디바이스 AI용 GEEKOM A9 Max(약 $1,299+). 5개 제품 비교.',
    readTime: '10분 읽기',
    educationalLevel: 'Intermediate',
    audience: 'Home Assistant와 로컬 AI를 위한 미니 PC를 선택하는 구매자',
    primaryTerm: 'best mini PC Home Assistant local AI',
    targetKeywords: [
      'home assistant 로컬 AI 최고의 미니 PC',
      '미니 PC home assistant LLM',
      'home assistant 로컬 AI 하드웨어',
      '미니 PC ollama home assistant',
      'home assistant 미니 PC 2026',
    ],
    leadAnswerBlock:
      '**2026년 Home Assistant와 로컬 LLM을 위한 최고의 올라운드 미니 PC는 Beelink SER8(Ryzen 7 8845HS, Radeon 780M, 24 GB, 2026년 10월 25일 Beelink 정가 기준 약 $799)입니다 — 허브와 Frigate, Ollama의 7B 모델을 하나의 기기에서 실행합니다.** 예산형 또는 거의 무소음 구성으로는 Beelink EQ14 또는 GMKtec G3 Plus 같은 Intel N150 기기(약 $330–360)가 Home Assistant와 소형 모델을 실행합니다. 가장 강력한 온-디바이스 AI를 원한다면 GEEKOM A9 Max(약 $1,299–1,599)가 한 단계 더 나아갑니다. AI 지연 시간을 위해 원시 CPU 클럭보다 RAM과 iGPU를 우선시하십시오.',
    quickAnswerTop: {
      ko: {
        question: '2026년 Home Assistant와 로컬 AI에 가장 적합한 미니 PC는 무엇입니까?',
        answer:
          '대부분의 사용자에게는 Beelink SER8(Ryzen 7 8845HS, Radeon 780M, 24 GB, 2026년 10월 25일 Beelink 정가 기준 약 $799)이 최고의 선택입니다 — 강력한 iGPU가 Home Assistant, Frigate, Whisper와 함께 Ollama의 7B 모델을 실행합니다. 예산이 빠듯하거나 거의 무소음 기기를 원한다면 Beelink EQ14 또는 GMKtec G3 Plus 같은 Intel N150 미니 PC(약 $330–360)가 Home Assistant와 소형 모델을 실행합니다. 가장 강력한 온-디바이스 AI와 비전을 원한다면 GEEKOM A9 Max(약 $1,299–1,599) 같은 Ryzen AI 미니 PC가 한 단계 더 나아갑니다.',
        bullets: [
          '최고의 올라운드: Beelink SER8(Ryzen 7 8845HS, 24 GB), 2026년 10월 25일 Beelink 정가 기준 약 $799 — HA + Frigate + Ollama의 7B 모델',
          '예산형 / 거의 무소음: Intel N150(Beelink EQ14, GMKtec G3 Plus) 미국 가격 약 $330–360 — HA + 소형 모델',
          '로컬 AI 최고 선택: GEEKOM A9 Max(Ryzen AI 9 HX 370) 미국 가격 약 $1,299–1,599 — 비전을 위한 최강 iGPU + NPU',
          'CPU 클럭보다 RAM과 고성능 iGPU를 우선시하십시오; RAM이 많을수록 더 큰 모델을 담습니다',
          'VRAM 심층 정보는 local-llms 하드웨어 가이드를 참조하십시오',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'TL;DR', anchor: 'tldr' },
      { label: '빠른 선택', anchor: 'quick-picks' },
      { label: 'HA + LLM에 필요한 것', anchor: 'what-you-need' },
      { label: '5개 미니 PC 비교', anchor: 'mini-pc-picks' },
      { label: '비교', anchor: 'comparison' },
      { label: '적합성 한눈에 보기', anchor: 'ai-capabilities' },
      { label: '이런 경우에 최적…', anchor: 'best-for' },
      { label: '예산 대 성능', anchor: 'budget-performance' },
      { label: '어느 것을 구매해야 할까?', anchor: 'which-to-buy' },
      { label: '총비용 및 전력 소비', anchor: 'cost-and-power' },
      { label: '설정 메모', anchor: 'setup-notes' },
      { label: '자주 묻는 질문', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Home Assistant와 로컬 LLM을 위한 최고의 미니 PC는 허브와 소형 모델을 하나의 기기에서 실행하기 위한 충분한 RAM과 고성능 iGPU 또는 NPU를 갖추고 있습니다.' },
      { type: 'plain-terms', content: '미니 PC는 스마트 홈 전체와 로컬 AI 모델을 실행할 수 있는 소형 저전력 컴퓨터입니다. 가장 중요한 두 가지는 RAM(모델과 허브를 수용하기에 충분한)과 고성능 그래픽 칩 또는 NPU(AI 응답성 유지)입니다. CPU 클럭 속도는 덜 중요합니다.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        items: [
          '원시 CPU 클럭보다 RAM과 고성능 내장 GPU 또는 NPU를 우선시하십시오',
          '저전력 Intel N150 미니 PC(미국 가격 약 $330–360)는 Home Assistant와 소형 모델을 실행합니다',
          '강력한 iGPU가 있는 Ryzen 7/9 미니 PC(2026년 10월 25일 Beelink 정가 기준 약 $799)는 허브 옆에서 7B 모델을 처리합니다',
          'NPU가 있는 Ryzen AI 미니 PC(미국 가격 약 $1,299+)는 온-디바이스 AI와 비전을 위한 최강 옵션입니다',
          '하나의 미니 PC로 Home Assistant, Ollama, Whisper, Frigate를 함께 실행할 수 있습니다',
          'VRAM 세부 사항은 크로스 클러스터 local-llms 하드웨어 가이드를 참조하십시오',
        ],
      },
      quickPicks: {
        id: 'quick-picks',
        title: '빠른 선택',
        content:
          '**세 가지 구성이 대부분의 Home Assistant + 로컬 AI 설정을 다룹니다.** 예산과 실행하려는 모델 크기에 따라 선택하십시오.',
        items: [
          '**최고의 올라운드 — Beelink SER8(24 GB):** Home Assistant, Frigate, Ollama의 7B 모델을 하나의 기기에서 실행합니다. $799는 2026-10-25 기준 Beelink 공식 스토어의 24 GB / 1 TB 구성 미국 정가였으며, 2026-12-26에는 스토어에 이 모델이 더 이상 없었습니다. 32 GB 구성은 더 비싸므로 현재 목록을 확인하십시오.',
          '**최고의 예산 선택 — Beelink EQ14 또는 GMKtec G3 Plus(Intel N150):** Home Assistant와 소형 모델(1–3B)을 미국 가격 약 $330–360에 실행합니다.',
          '**로컬 AI 최고 선택 — GEEKOM A9 Max(Ryzen AI 9 HX 370):** 온-디바이스 비전을 위한 최강 iGPU와 NPU를 탑재; 구성과 판매처에 따라 일반적으로 $1,299–1,599입니다.',
        ],
        affiliateLinks: [
          { label: 'Beelink SER8 (Amazon)', url: 'https://www.amazon.com/s?k=Beelink+SER8', productName: 'Beelink SER8', productCategory: 'Mini PC' },
          { label: 'EQ14 가격 확인 →', url: 'https://www.bee-link.com/products/beelink-eq14-n150', productName: 'Beelink EQ14', productCategory: 'Mini PC' },
          { label: 'Beelink EQ14 (Amazon)', url: 'https://www.amazon.com/s?k=Beelink+EQ14', productName: 'Beelink EQ14', productCategory: 'Mini PC' },
          { label: 'A9 Max 가격 확인 →', url: 'https://www.geekompc.com/geekom-a9-max-mini-pc/', productName: 'GEEKOM A9 Max', productCategory: 'Mini PC' },
          { label: 'GEEKOM A9 Max (Amazon)', url: 'https://www.amazon.com/s?k=GEEKOM+A9+Max', productName: 'GEEKOM A9 Max', productCategory: 'Mini PC' },
          { label: "다나와에서 'Beelink SER8' 최저가 확인", url: 'https://search.danawa.com/dsearch.php?query=Beelink%20SER8', productName: 'Beelink SER8', productCategory: 'Mini PC' },
          { label: "다나와에서 'Beelink EQ14' 최저가 확인", url: 'https://search.danawa.com/dsearch.php?query=Beelink%20EQ14', productName: 'Beelink EQ14', productCategory: 'Mini PC' },
          { label: "다나와에서 'GMKtec G3 Plus' 최저가 확인", url: 'https://search.danawa.com/dsearch.php?query=GMKtec%20G3%20Plus', productName: 'GMKtec G3 Plus', productCategory: 'Mini PC' },
          { label: "다나와에서 'Minisforum UM890 Pro' 최저가 확인", url: 'https://search.danawa.com/dsearch.php?query=Minisforum%20UM890%20Pro', productName: 'Minisforum UM890 Pro', productCategory: 'Mini PC' },
          { label: "다나와에서 'GEEKOM A9 Max' 최저가 확인", url: 'https://search.danawa.com/dsearch.php?query=GEEKOM%20A9%20Max', productName: 'GEEKOM A9 Max', productCategory: 'Mini PC' },
        ],
        note: '가격 — 공식 스토어 미국 달러 정가이며 국내 가격은 다를 수 있습니다. EQ14, G3 Plus, UM890 Pro는 2026-12-26에 확인했습니다. SER8(8845HS)과 A9 Max(HX 370) 수치는 2026-10-25 기록이며, 2026-12-26에는 Beelink 공식 스토어에 SER8 8845HS가 더 이상 없었습니다. 미니 PC 가격은 빠르게 변동하며 서드파티 판매처 가격(여기서는 확인하지 않음)은 다를 수 있으므로 구매 전 현재 목록을 확인하십시오. 한국에서의 가격은 다를 수 있습니다.',
      },
      whatYouNeed: {
        id: 'what-you-need',
        title: '하나의 기기에서 HA + LLM에 필요한 것',
        content:
          '**모델과 Home Assistant를 수용하기에 충분한 RAM과 모델의 응답성을 유지하기 위한 고성능 iGPU 또는 NPU가 필요합니다.** CPU 클럭은 이 워크로드에서 부차적입니다.',
        items: [
          'RAM: 원하는 모델 크기와 허브 및 부가 기능을 위한 충분한 여유.',
          '그래픽/NPU: 고성능 내장 GPU 또는 NPU는 LLM 및 Whisper 지연 시간을 줄입니다.',
          '저장소: Frigate도 실행한다면 녹화를 위한 공간 — [로컬 AI 보안 카메라](/ko/smart-home/local-ai-security-camera)를 참조하십시오.',
        ],
      },
      productCards: {
        id: 'mini-pc-picks',
        title: '5개 미니 PC 비교',
        content:
          '**세 가지 클래스가 대부분의 요구를 충족합니다: 경량 AI를 위한 저전력 N-시리즈, 7B 모델을 위한 강력한 iGPU가 있는 Ryzen/Core i-시리즈, 효율적인 온-디바이스 AI를 위한 NPU 탑재 미니 PC.** 아래는 이 가이드에 포함된 다섯 가지 제품 각각이 무엇에 적합한지, 게시된 사양을 근거로 정리한 내용입니다 — PromptQuorum의 독립적인 테스트 결과가 아닙니다.',
        rankedItems: [
          {
            rank: 1,
            name: 'Beelink SER8',
            tagline: 'Home Assistant + 7B 모델을 위한 최고의 올라운드 선택',
            verdict:
              'Ryzen 7 8845HS와 Radeon 780M iGPU를 갖춘 이 제품은 Home Assistant, Frigate, 7B급 모델을 Ollama에서 함께 실행하는 데 있어 이 가이드에서 가장 강력한 단일 기기 옵션일 것으로 예상됩니다. 780M iGPU가 — NPU가 아니라 — 로컬 LLM 추론의 핵심 작업을 담당합니다. Radeon 780M에서 양자화된 7B 모델(Q4_K_M)을 [Vulkan GPU 오프로드를 적용한 llama.cpp](https://github.com/ggml-org/llama.cpp/discussions/10879)로 실행한 독립적인 커뮤니티 벤치마크에 따르면 모델과 컨텍스트 길이에 따라 초당 약 8–18 토큰이 보고되었습니다 — 유용한 참고치이지만, 이 정확한 기기에서 PromptQuorum이 측정한 값은 아닙니다.',
            pros: [
              '7B급 모델을 위한 강력한 내장 GPU',
              '24 GB RAM(업그레이드 가능)이 허브와 부가 기능을 위한 여유를 제공',
              'Home Assistant, Frigate, Whisper를 한 기기에서 처리',
              '이 성능 등급 대비 유휴 전력 소비가 적당함(비교 표 참조)',
              '안정적인 유선 연결을 위한 2.5GbE 포트 1개',
            ],
            cons: [
              'N150 기기보다 비쌈',
              '저전력 기기보다 AI 부하 시 전력 소비가 높음',
              '로컬 AI 없이 Home Assistant만 필요하다면 과한 사양',
            ],
            affiliateLinks: [
              { label: 'Beelink SER8 (Amazon)', url: 'https://www.amazon.com/s?k=Beelink+SER8', productName: 'Beelink SER8', productCategory: 'Mini PC' },
            ],
          },
          {
            rank: 2,
            name: 'Beelink EQ14',
            tagline: 'Home Assistant + 소형 모델을 위한 예산 선택',
            verdict:
              'Intel N150은 처리량보다 효율성을 위해 설계된 6W TDP 칩입니다 — Home Assistant와 1–3B 모델은 무난히 실행할 것으로 예상되지만, 7B 모델은 이 하드웨어 등급에서 눈에 띄게 느려질 가능성이 높습니다.',
            pros: [
              '이 가이드에서 가장 낮은 가격대',
              '유휴 전력 소비가 매우 낮아 24/7 기기에 적합',
              '이 전력 등급에서는 거의 무소음 작동이 일반적',
            ],
            cons: [
              '소형 모델을 넘어서는 작업에서는 느림',
              'Ryzen 등급보다 RAM 여유가 적음',
              '여러 카메라로 Frigate를 추가할 계획이라면 적합하지 않음',
            ],
            affiliateLinks: [
              { label: '가격 확인 →', url: 'https://www.bee-link.com/products/beelink-eq14-n150' },
              { label: 'Beelink EQ14 (Amazon)', url: 'https://www.amazon.com/s?k=Beelink+EQ14', productName: 'Beelink EQ14', productCategory: 'Mini PC' },
            ],
          },
          {
            rank: 3,
            name: 'GMKtec G3 Plus',
            tagline: 'EQ14의 예산 대안',
            verdict:
              'EQ14와 동일한 Intel N150 등급이지만, 대부분의 구성에서 RAM이 납땜된 형태가 아니라 사용자가 교체 가능한 SO-DIMM이라는 주목할 만한 차이가 있습니다 — 나중에 RAM을 업그레이드하고 싶다면 확인해 볼 가치가 있습니다.',
            pros: [
              'EQ14와 비슷한 가격 및 성능 프로필',
              '일부 구성에서 업그레이드 가능한 RAM(SO-DIMM, 최대 32 GB)',
              'Frigate 녹화를 위한 듀얼 M.2 저장소 확장',
            ],
            cons: [
              '다른 N150 등급 기기와 동일한 AI 성능 한계',
              '가용성과 정확한 구성은 판매처마다 다름',
            ],
            affiliateLinks: [
              { label: '가격 확인 →', url: 'https://www.gmktec.com/products/nucbox-g3-plus-enhanced-performance-mini-pc-with-intel-n150-processor' },
              { label: 'GMKtec G3 Plus (Amazon)', url: 'https://www.amazon.com/s?k=GMKtec+G3+Plus', productName: 'GMKtec G3 Plus', productCategory: 'Mini PC' },
            ],
          },
          {
            rank: 4,
            name: 'Minisforum UM890 Pro',
            tagline: 'SER8의 성능 대안',
            verdict:
              '최대 70W까지 조정 가능한 TDP를 가진 Ryzen 9 8945HS 기반으로, 32 GB RAM 구성 시 SER8과 비슷하거나 다소 높은 지속적인 AI 처리량을 제공할 것으로 예상되며, 그 대가로 부하 시 전력 소비가 더 높습니다.',
            pros: [
              '부하 시 더 지속적인 성능을 위한 조정 가능한 TDP',
              'SER8과 동일한 등급의 iGPU',
              '베어본 가격 정책으로 RAM/저장소를 직접 선택하는 유연성 제공',
            ],
            cons: [
              'SER8보다 지속 부하 시 전력 소비가 높음',
              '베어본 제품은 RAM과 저장소를 별도로 구매해야 함',
              '수입 비용에 따라 최종 가격이 변동될 수 있음',
            ],
            affiliateLinks: [
              { label: '가격 확인 →', url: 'https://store.minisforum.com/products/minisforum-um890pro-mini-pc' },
              { label: 'Minisforum UM890 Pro (Amazon)', url: 'https://www.amazon.com/s?k=Minisforum+UM890+Pro', productName: 'Minisforum UM890 Pro', productCategory: 'Mini PC' },
            ],
          },
          {
            rank: 5,
            name: 'GEEKOM A9 Max',
            tagline: '로컬 AI와 온-디바이스 비전을 위한 최고 선택',
            verdict:
              'Ryzen AI 9 HX 370은 강력한 Radeon 890M iGPU와 전용 NPU를 결합합니다. 로컬 LLM 추론에서는 여전히 iGPU가 대부분의 작업을 처리할 것으로 예상되며 — NPU의 장점은 Frigate의 객체 감지 같은 비전 작업에서 드러나지, 순수 LLM 처리량에서 드러나지 않습니다.',
            pros: [
              '이 가이드에서 가장 강력한 iGPU(Radeon 890M)',
              'NPU가 CPU/GPU의 비전 감지 작업을 일부 분담',
              'RAM을 128 GB까지 확장해 허브와 함께 더 큰 모델 실행 가능',
            ],
            cons: [
              '이 가이드에서 가장 높은 가격, 그것도 큰 차이로',
              'NPU가 로컬 LLM 채팅을 눈에 띄게 가속하지는 않음 — NPU 기반 LLM 성능 향상을 기대하고 구매하지 마십시오',
              '대부분의 Home Assistant 설정에 실제로 필요한 것보다 더 많은 성능',
            ],
            affiliateLinks: [
              { label: '가격 확인 →', url: 'https://www.geekompc.com/geekom-a9-max-mini-pc/' },
              { label: 'GEEKOM A9 Max (Amazon)', url: 'https://www.amazon.com/s?k=GEEKOM+A9+Max', productName: 'GEEKOM A9 Max', productCategory: 'Mini PC' },
            ],
          },
        ],
      },
      comparison: {
        id: 'comparison',
        itemHeadings: true,
        title: '비교',
        content:
          '**목표 모델과 예산에 맞는 기기를 선택하십시오.** 가격, 전력 수치, 연결 사양은 근사치이며, 제조사 게시 정보, 공식 스토어 정가, 독립적인 하드웨어 리뷰에서 가져왔습니다 — 구매 전 현재 목록을 확인하십시오. 달러는 미국 정가이므로 국내 가격은 다나와 등에서 확인하세요.',
        columns: ['제품', 'CPU', 'GPU/iGPU', 'RAM(공식 구성/최대)', '이더넷', '저장소', '미국 공식 정가(달러)', '유휴/일반 전력 소비', '이런 경우에 최적'],
        rows: [
          { '제품': '[Beelink EQ14](/ko/smart-home/beelink-eq14-local-ai-review)', 'CPU': 'Intel N150', 'GPU/iGPU': 'Intel UHD(내장)', 'RAM(공식 구성/최대)': '16 GB / 최대 16 GB(SO-DIMM 1개)', '이더넷': '2.5GbE 2개', '저장소': 'M.2 NVMe SSD 2개', '미국 공식 정가(달러)': '약 $359', '유휴/일반 전력 소비': '유휴 약 8–10W, 부하 시 약 21–32W', '이런 경우에 최적': 'HA + 소형 모델' },
          { '제품': '[GMKtec G3 Plus](/ko/smart-home/gmktec-g3-plus-local-ai-review)', 'CPU': 'Intel N150', 'GPU/iGPU': 'Intel UHD(내장)', 'RAM(공식 구성/최대)': '16 GB / 공식 16 GB, 32 GB까지 보고됨(SO-DIMM 1개)', '이더넷': '2.5GbE 1개', '저장소': 'M.2 2개(2280 NVMe 최대 4TB + 2242 SATA 최대 2TB)', '미국 공식 정가(달러)': '약 $329.99', '유휴/일반 전력 소비': '유휴 약 9–14W, 부하 시 약 21–32W', '이런 경우에 최적': 'HA + 소형 모델, 예산 유연성' },
          { '제품': '[Beelink SER8](/ko/smart-home/beelink-ser8-local-ai-review)', 'CPU': 'Ryzen 7 8845HS', 'GPU/iGPU': 'Radeon 780M', 'RAM(공식 구성/최대)': '24 GB / 최대 256 GB(DDR5 SO-DIMM 2개)', '이더넷': '2.5GbE 1개', '저장소': 'M.2 PCIe 4.0 2개(합산 최대 8TB)', '미국 공식 정가(달러)': '약 $799(24GB/1TB)', '유휴/일반 전력 소비': '유휴 약 7–10W, 지속적인 AI 부하 시 약 45W 이상', '이런 경우에 최적': 'HA + Frigate + 7B 모델' },
          { '제품': '[Minisforum UM890 Pro](/ko/smart-home/minisforum-um890-pro-local-ai-review)', 'CPU': 'Ryzen 9 8945HS', 'GPU/iGPU': 'SER8과 동일 등급', 'RAM(공식 구성/최대)': '32 GB / 최대 96 GB(DDR5 SO-DIMM 2개)', '이더넷': '2.5GbE 2개', '저장소': 'M.2 NVMe 2개 + 외부 확장용 OCuLink', '미국 공식 정가(달러)': '약 $1,039(32GB/1TB) / 약 $479 베어본', '유휴/일반 전력 소비': '유휴 약 7–9W, 지속 부하 시 약 54–90W', '이런 경우에 최적': 'SER8과 유사, 더 구성 가능' },
          { '제품': '[GEEKOM A9 Max](/ko/smart-home/geekom-a9-max-local-ai-review)', 'CPU': 'Ryzen AI 9 HX 370', 'GPU/iGPU': 'Radeon 890M + NPU', 'RAM(공식 구성/최대)': '32 GB / 최대 128 GB(DDR5 SO-DIMM 2개)', '이더넷': '2.5GbE 2개', '저장소': 'M.2 NVMe SSD 2개', '미국 공식 정가(달러)': '약 $1,299–1,599 (HX 370)', '유휴/일반 전력 소비': '유휴 약 7–9W, 일반 사용 시 약 20–34W', '이런 경우에 최적': '최강 온-디바이스 AI + 비전' },
        ],
        items: [
          '위 A9 Max 가격은 Ryzen AI 9 HX 370 모델 기준입니다. GEEKOM은 더 높은 가격의 Ryzen AI 9 HX 470 탑재 2026년형도 판매합니다. [Notebookcheck](https://www.notebookcheck.net/Geekom-releases-A9-Max-2026-globally-with-new-AMD-processor-and-launch-discounts.1295757.0.html)는 2026년 5월 13일 미국 출시 가격을 $1,799(32 GB / 2 TB), 권장 소비자 가격을 $2,299로 보도했습니다. 구매 전 현재 판매 정보를 확인하십시오.',
          'VRAM 및 양자화 심도는 크로스 클러스터 [로컬 LLM을 위한 최고의 미니 PC](/ko/local-llms/best-mini-pcs-local-llm)를 참조하십시오.',
          '네트워크 참고: 여기 모든 제품은 2.5GbE 포트를 최소 1개 갖추고 있으며, EQ14, Minisforum UM890 Pro, GEEKOM A9 Max는 2개를 갖추고 있습니다 — Home Assistant와 카메라 스트림을 함께 사용할 경우, 유선 2.5GbE 연결로 네트워크가 병목이 될 가능성을 줄일 수 있습니다.',
        ],
        image: '/images/best-mini-pc-home-assistant-local-ai-class-comparison-hero-ko.webp',
        imageCaption: 'Home Assistant AI용 미니 PC 등급 -- RAM 가이드와 실행 가능 범위',
      },
      aiCapabilities: {
        id: 'ai-capabilities',
        title: '적합성 한눈에 보기',
        content:
          '**아래 등급은 각 기기의 게시된 사양과 구성 요소 등급을 근거로 한 예상 적합성을 반영하며, PromptQuorum이 이 정확한 기기에서 독립적으로 측정한 벤치마크가 아닙니다 — 보장이 아니라 설정 규모를 정하기 위한 출발점으로 활용하십시오.** ★★★★★ = 매우 적합, ★★☆☆☆ = 사용 가능하지만 제한적.',
        columns: ['미니 PC', '로컬 AI(7B+)', 'Frigate(카메라)', '소음', '가격대'],
        rows: [
          { '미니 PC': '[Beelink SER8](/ko/smart-home/beelink-ser8-local-ai-review)', '로컬 AI(7B+)': '★★★★☆', 'Frigate(카메라)': '★★★★☆', '소음': '낮음(소형 팬)', '가격대': '$$$' },
          { '미니 PC': '[Beelink EQ14](/ko/smart-home/beelink-eq14-local-ai-review)', '로컬 AI(7B+)': '★★☆☆☆', 'Frigate(카메라)': '★★★☆☆', '소음': '거의 무음', '가격대': '$' },
          { '미니 PC': '[GMKtec G3 Plus](/ko/smart-home/gmktec-g3-plus-local-ai-review)', '로컬 AI(7B+)': '★★☆☆☆', 'Frigate(카메라)': '★★★☆☆', '소음': '거의 무음', '가격대': '$' },
          { '미니 PC': '[Minisforum UM890 Pro](/ko/smart-home/minisforum-um890-pro-local-ai-review)', '로컬 AI(7B+)': '★★★★☆', 'Frigate(카메라)': '★★★★☆', '소음': '낮음-중간(부하 시 더 높음)', '가격대': '$$$' },
          { '미니 PC': '[GEEKOM A9 Max](/ko/smart-home/geekom-a9-max-local-ai-review)', '로컬 AI(7B+)': '★★★★★', 'Frigate(카메라)': '★★★★★', '소음': '낮음-중간', '가격대': '$$$$' },
        ],
        note: 'Frigate 카메라 대수 가이드(PromptQuorum 테스트가 아닌 Frigate 자체 계획 문서 기준): CPU 전용 감지는 기기와 상관없이 카메라 한두 대만 넘어가도 어려움을 겪습니다 — Frigate 문서는 가벼운, 간헐적인 사용을 넘어서면 하드웨어 가속 감지(iGPU, Coral USB 가속기, 또는 OpenVINO 호환 NPU를 통해)를 권장합니다. 대략적인 기준으로: N150 등급 기기는 GPU/Coral 보조 감지로 카메라 몇 대(2–4대)까지 무난하며, GPU 가속 감지를 사용하는 Ryzen 780M/890M 등급 기기는 전용 NVR 하드웨어를 계획해야 하기 전까지 중간 규모의 카메라 대수(대략 6–10대)를 합리적으로 처리할 수 있습니다. 정확한 카메라 대수, 해상도, 프레임률에 대해서는 Frigate 계획 가이드로 확인하십시오.',
      },
      decisionFilters: {
        id: 'best-for',
        title: '이런 경우에 최적…',
        items: [
          '**예산 미국 가격 약 $330–360:** Intel N150 기기(Beelink EQ14 또는 GMKtec G3 Plus)가 Home Assistant와 소형 모델을 다룹니다.',
          '**7B 모델과 Frigate를 함께 원함:** 강력한 iGPU가 있는 Ryzen 7/9 미니 PC — Beelink SER8 또는 Minisforum UM890 Pro로 업그레이드하십시오.',
          '**조용하고 저전력인 24/7 기기를 원하며 큰 모델이 필요 없음:** N150 기기는 유휴 시 전력 소비가 가장 적고 종종 거의 무소음입니다.',
          '**가장 강력한 온-디바이스 AI와 비전을 원함:** GEEKOM A9 Max의 강력한 iGPU와 NPU 조합이 여기서 가장 강력한 옵션이며, 가격도 가장 높습니다.',
        ],
      },
      budgetPerformance: {
        id: 'budget-performance',
        title: '예산 대 성능',
        content:
          '**허용 가능한 지연 시간으로 목표 모델을 실행하는 가장 저렴한 기기를 구매하십시오. 일반적으로 7B 모델을 위한 강력한 iGPU가 있는 Ryzen/Core i 미니 PC입니다.** 사용하지 않을 CPU나 NPU 성능에 과도하게 지출하지 마십시오 — 사용 사례별 직접적인 추천은 아래 [어느 것을 구매해야 할까?](#which-to-buy)를 참조하십시오.',
        items: [
          '경제적: 매우 소형 모델과 함께 HA를 위한 저전력 N150 기기.',
          '균형적: 7B 모델을 위한 강력한 iGPU가 있는 Ryzen 7/9 미니 PC.',
          '더 넓은 하드웨어 결정(Pi 대 미니 PC 대 NAS)은 [로컬 스마트 홈을 위한 최고의 하드웨어](/ko/smart-home/best-hardware-for-local-smart-home)를 참조하십시오.',
        ],
        image: '/images/best-mini-pc-home-assistant-local-ai-pick-guide-hero-ko.webp',
        imageCaption: '예산 대 성능 선택 -- 모델에 맞는 가장 저렴한 기기 구매',
      },
      whichToBuy: {
        id: 'which-to-buy',
        title: '어느 것을 구매해야 할까?',
        content:
          '**사용 가능한 가장 강력한 기기를 구매하기보다 실제 워크로드에 맞는 기기를 선택하십시오.** 국내에서 구매할 때는 다나와(가격 비교)에서 가격을 확인하고, 쿠팡과 컴퓨존에서도 재고와 가격을 확인하세요. 아래 링크에서 다나와의 최신 최저가를 바로 확인할 수 있습니다. 이 페이지의 달러 가격은 미국 정가이므로 국내 판매가는 환율·세금·유통 비용에 따라 달라지며, 국내 정식 유통 제품인지 확인하는 것이 좋습니다. 해외 직구 제품은 KC 인증, 전압(220V) 호환, 국내 AS 가능 여부를 구매 전에 확인하세요. 중고는 당근마켓, 중고나라에서 상태와 보증을 확인하세요.',
        items: [
          'Home Assistant가 유일한 워크로드라면: Beelink EQ14 또는 GMKtec G3 Plus를 구매하십시오.',
          'Home Assistant와 로컬 7B 모델을 하나의 기기에서 원한다면: Beelink SER8(24 GB 구성)을 구매하십시오.',
          '로컬 AI 성능이 우선이고 예산이 허락한다면: GEEKOM A9 Max 또는 Minisforum UM890 Pro로 업그레이드하십시오.',
          '여러 카메라로 Frigate를 실행한다면: 원시 CPU 속도보다 녹화를 위한 RAM과 저장소를 우선시하십시오 — 저장소 계획은 [로컬 AI 보안 카메라](/ko/smart-home/local-ai-security-camera)를 참조하십시오.',
        ],
        callouts: [
          { type: 'warning', text: 'Home Assistant와 몇 가지 자동화만 원한다면 SER8이나 비슷한 가격대의 기기는 피하십시오 — N150 기기가 훨씬 저렴하며 이 워크로드에는 충분합니다.' },
          { type: 'warning', text: '반응성 있는 7B급 모델, Whisper, Frigate를 동시에 실행하는 것이 목표라면 N150 기기는 피하십시오 — 이 결합된 부하에서는 느리게 느껴질 것으로 예상됩니다.' },
          { type: 'warning', text: 'NPU가 로컬 LLM 채팅을 가속해 줄 것이라 기대하며 GEEKOM A9 Max를 구매하지 마십시오 — 그 작업의 대부분은 iGPU가 처리하며, NPU의 이점은 주로 Frigate 같은 비전 작업에서 나타납니다.' },
        ],
      },
      costAndPower: {
        id: 'cost-and-power',
        title: '총비용 및 전력 소비',
        content:
          '**하드웨어가 주된 초기 비용이며, 핵심 소프트웨어 스택은 무료입니다.** Home Assistant, Ollama, Frigate는 무료 오픈 소스 소프트웨어이며, 많은 로컬 모델도 각자의 라이선스에 따라 무료로 다운로드할 수 있습니다. 미니 PC가 주된 예산 항목이고, 전기료와 녹화 저장 장치 비용이 운영 비용입니다.',
        items: [
          '**등급별 하드웨어 비용:** 예산형 N150 기기 미국 가격 약 $330–360; 균형형 Ryzen 7/9 기기 약 $799(공식 스토어 24 GB/1 TB, 2026-10-25); 최상위 NPU 기기 약 $1,299–1,599.',
          '**24/7 기기의 전력 소비:** 이 가이드의 다섯 기기 모두 유휴 전력 소비는 대체로 비슷하지만(약 7–14W), 지속적인 AI 추론 부하는 더 크게 다릅니다 — N150 기기는 부하 시 눈에 띄게 적게 소비하며(약 21–32W), 7B 모델을 실행하는 Ryzen 7/9 기기(약 45W 이상)와 비교됩니다. 24시간 내내 작동하는 기기라면 이 차이는 최고 벤치마크 성능보다 1년 동안 더 많이 누적됩니다.',
          '제조사가 게시한 TDP 수치가 상한선을 정합니다(N150: 6W; 8845HS/8945HS: 45W, 일부 보드에서는 최대 70W까지 조정 가능; HX 370: 15–54W 조정 가능) — 실제 소비 전력은 워크로드와 BIOS 전력 모드 설정에 따라 달라집니다.',
        ],
      },
      setupNotes: {
        id: 'setup-notes',
        title: '설정 메모',
        content:
          '**Home Assistant OS 또는 컨테이너를 실행하고, Ollama를 설치하며, 추론에 iGPU/NPU가 사용되는지 확인하십시오.** 안정성을 위해 기기를 네트워크에 유선으로 연결하십시오.',
        items: [
          'Home Assistant를 설치하십시오 — [시작하기](/ko/smart-home/home-assistant-getting-started)를 참조하십시오.',
          'Ollama를 설치하고 소형 모델을 다운로드하십시오 — [Ollama 설치 방법](/ko/local-llms/how-to-install-ollama)을 참조하십시오.',
          'Ollama를 Home Assistant에 연결하십시오 — [Ollama 통합 가이드](/ko/smart-home/home-assistant-ollama-integration)를 참조하십시오.',
        ],
        note: '권장 소프트웨어 스택: 단일 목적 기기라면 Home Assistant OS(HAOS)를 직접 설치하는 것이 가장 간단한 방법입니다 — 자체 업데이트와 애드온을 최소한의 설정 부담으로 관리합니다. Frigate, Ollama, Home Assistant을 한 기기에서 독립적으로 업데이트 가능한 별도 서비스로 운영하고 싶거나 나중에 다른 셀프호스팅 앱을 추가할 계획이라면, HAOS를 자체 VM에, Frigate/Ollama를 컨테이너에 배치하는 Proxmox(또는 유사한 하이퍼바이저) 계층이 추가 설정 시간을 들이는 대신 더 큰 유연성을 제공합니다. Ollama 관련: 양자화된 모델을 받으십시오(RAM이 제한적인 기기에는 Q4_K_M이 합리적인 기본값입니다), GPU 오프로드가 활성화되어 있는지 확인하십시오 — AMD iGPU에서는 일반적으로 Vulkan 또는 ROCm 백엔드가 사용되는지 확인하는 것을 의미하며, 그렇지 않으면 훨씬 느린 CPU 전용 추론으로 대체됩니다.',
      },
      faqSection: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          { q: '하나의 미니 PC로 Home Assistant와 로컬 LLM 모두 실행할 수 있습니까?', a: '네. 충분한 RAM과 고성능 내장 GPU 또는 NPU가 있는 미니 PC는 Home Assistant와 소형 로컬 LLM을 함께 실행하고 Whisper와 Frigate를 추가할 수 있습니다. 이 단일 기기 접근 방식이 로컬 AI 스마트 홈을 구축하는 가장 간단한 방법입니다.' },
          { q: 'RAM이 얼마나 필요합니까?', a: '목표 모델과 Home Assistant 및 부가 기능을 수용하기에 충분한 양이 필요합니다. 소형 모델은 적당한 RAM만 필요하지만 허브 옆에서 7B 모델을 편안하게 실행하려면 충분한 RAM이 도움이 됩니다. 실행할 가장 큰 모델에 맞게 RAM을 선택하십시오.' },
          { q: 'Home Assistant 미니 PC에는 Intel과 AMD 중 어느 것이 좋습니까?', a: '둘 다 작동합니다. 저전력 Intel N-시리즈 기기는 경량 사용에 가장 저렴하고, 강력한 내장 GPU가 있는 AMD Ryzen 또는 Intel Core i 미니 PC는 7B 모델을 더 잘 처리합니다. 원하는 모델 크기와 지연 시간에 따라 선택하십시오.' },
          { q: '로컬 LLM을 실행하는 가장 저렴한 미니 PC는 무엇입니까?', a: '저전력 Intel N-시리즈 미니 PC가 Home Assistant와 매우 소형 모델을 실행할 수 있는 가장 저렴한 것이지만 응답이 더 느립니다. 더 빠른 7B급 어시스턴트를 원한다면 강력한 iGPU가 있는 Ryzen 또는 Core i 미니 PC로 업그레이드하십시오.' },
          { q: '소프트웨어를 포함한 전체 설정 비용은 얼마입니까?', a: '하드웨어가 주된 초기 비용입니다. Home Assistant, Ollama, Frigate는 무료 오픈 소스 소프트웨어이며, 많은 로컬 모델도 각자의 라이선스에 따라 무료로 다운로드할 수 있습니다(상업적 이용 가능 여부는 각 모델의 라이선스를 확인하십시오). 운영 비용에는 전기료가 포함되며, 영상을 녹화하는 경우 저장 장치 비용도 듭니다. 하드웨어 가격은 N150 기기의 미국 가격 약 $330부터 이 가이드에서 NPU를 탑재한 가장 강력한 옵션의 약 $1,299 이상까지 다양합니다.' },
          { q: 'Home Assistant Green과 미니 PC 중 무엇을 선택해야 합니까?', a: '로컬 AI를 원하는지에 따라 다릅니다. Home Assistant Green은 공식 플러그 앤 플레이 기기이며, 자동화만 사용한다면 충분합니다. 같은 기기에서 Ollama를 통한 로컬 언어 모델, Frigate 객체 감지, Whisper를 실행하는 것은 설계 범위를 벗어납니다. 이런 용도에는 보통 미니 PC를 추가하거나, 네트워크상의 별도 기기에서 해당 서비스를 실행하게 됩니다. 지금은 Home Assistant만 사용하되 나중에 로컬 AI를 도입할 계획이라면, 미국 가격 약 $330부터 시작하는 Intel N150 미니 PC가 이중 구매를 피하는 데 도움이 됩니다.' },
          { q: 'Home Assistant가 사전 설치된 미니 PC가 있습니까?', a: '가끔 있지만 추가 비용을 낼 만한 경우는 드뭅니다. 공식적으로 사전 설치된 방식은 프로젝트 자체의 Home Assistant 기기이며, 일반 미니 PC의 사전 설치 시스템은 약 15분이면 직접 할 수 있는 작업에 대한 추가 요금에 가까운 경우가 대부분입니다. USB 설치 스틱이나 라이브 시스템을 사용해 Home Assistant OS 이미지를 내장 드라이브에 기록합니다. 사전 설치 여부보다 목표에 맞는 RAM과 저장 장치가 더 중요합니다.' },
          { q: 'Home Assistant용 미니 PC를 구매할 때 무엇을 확인해야 합니까?', a: 'RAM, 저장 장치, 네트워크, TDP의 네 가지입니다. Home Assistant만 실행한다면 8 GB로 충분하며, 7B급 모델을 함께 실행하려면 16 GB가 최소 기준이고 32 GB면 여유롭습니다. eMMC 대신 NVMe SSD를 사용하면 데이터베이스 병목을 피할 수 있습니다. 카메라가 여러 대라면 2.5 Gbit 이더넷이 도움이 됩니다. TDP는 지속적인 소비 전력과 소음을 좌우하며, Intel N 시리즈는 6 W, Ryzen 7/9 기기는 45 W 이상입니다.' },
          { q: 'Home Assistant용 팬리스 미니 PC가 있습니까?', a: '완전 팬리스 케이스는 별도의 범주이며 대체로 더 비쌉니다. 이 가이드의 보급형 N150 기기는 팬리스는 아니지만 사용 중 거의 무소음에 가깝습니다. TDP 6 W에서는 팬 소리가 일상에서 거의 들리지 않습니다. 거실 같은 생활 공간에 두는 기기라면 이 점이 실질적으로 결정적인 요소입니다. 45–70 W의 Ryzen 7/9 기기는 AI 부하 시 소음이 뚜렷하므로 별도의 설비실에 두는 것이 좋습니다.' },
          { q: 'Home Assistant에는 어떤 컴퓨터가 적합합니까?', a: '여기서 미니 PC, 컴퓨터, 데스크톱은 같은 의미입니다. 선택은 폼 팩터가 아니라 목적에 따라 달라집니다. Home Assistant와 소형 모델을 함께 사용한다면 미국 가격 약 $330부터 시작하는 Intel N150 미니 PC로 충분합니다. Frigate 객체 감지와 7B 모델을 함께 실행하려면 32 GB를 갖춘 Ryzen 7/9 기기가 적합한 등급이며, 예를 들어 Beelink SER8이 있습니다. 24 GB 구성은 약 $799였고 32 GB 구성은 더 비쌉니다. NPU 기기는 언어 모델을 기기에서 상시 실행하려는 경우에만 투자 가치가 있습니다.' },
          { q: 'Home Assistant에는 Intel N100과 N150 중 어느 쪽이 좋습니까?', a: '둘 다 Home Assistant에는 충분합니다. N150은 같은 고효율 등급의 신형 리비전으로 클럭이 약간 더 높으며, 약 6 W의 TDP는 달라지지 않습니다. 자동화, 부가 기능, 소형 모델을 사용할 때 일상에서의 차이는 크지 않습니다. 둘 다 같은 한계에 부딪힙니다. Frigate와 함께 반응이 빠른 7B급 모델을 실행하기에는 이 등급이 너무 약합니다.' },
          { q: '미니 PC를 가정 네트워크의 AI 및 스마트 홈 서버로 사용할 수 있습니까?', a: '네, 다만 보급형 등급에서는 어렵습니다. 32 GB를 갖춘 Ryzen 7/9 기기는 Ollama를 통해 가정 네트워크에 OpenAI 호환 엔드포인트를 제공할 수 있으며, Home Assistant와 다른 기기가 이를 공유할 수 있습니다. 지속적인 부하에서 N150 기기는 약 21–32 W를 소비하며 Ryzen 기기는 이보다 훨씬 많습니다. N150 기기는 매우 작은 모델에 한해서만 AI 서버로 사용할 수 있습니다.' },
          { q: '국내에서 미니 PC는 어디서 사고 AS는 어떻게 받나요?', a: '국내에서 구매할 때는 다나와, 쿠팡, 컴퓨존 등에서 가격과 재고를 확인하세요. AS는 국내 정식 유통 여부와 판매처의 AS 정책에 따라 달라지므로, 구매 전에 보증 기간과 접수 방법을 확인하는 것이 좋습니다. 해외 직구 제품은 국내 AS가 가능한지 먼저 확인하세요.' },
          { q: '해외 직구 미니 PC는 국내 전압(220V)에서 그대로 쓸 수 있나요?', a: '제품에 딸린 전원 어댑터의 정격 입력 전압 표기를 구매 전에 확인하세요. 판매 페이지의 사양란에 지원 전압이 적혀 있는지도 함께 보는 것이 좋습니다. 해외 직구 제품은 KC 인증과 국내 AS 가능 여부도 구매 전에 확인하세요.' },
          { q: '미니 PC의 국내 가격은 어디서 비교할 수 있나요?', a: '다나와에서 제품명을 검색하면 여러 판매처의 가격을 한 번에 비교할 수 있습니다. 쿠팡과 컴퓨존의 판매 페이지도 함께 확인하세요. 이 페이지의 달러 가격은 미국 정가이므로 국내 판매가와는 따로 봐야 합니다.' },
        ],
      },
      unitReviews: {
        id: 'unit-reviews',
        title: '각 미니 PC 상세 정보',
        content:
          '**아래 각 미니 PC마다 구성, 호환성, 구매 고려 사항을 다루는 전용 페이지가 있습니다.**',
        items: [
          '[Beelink SER8 — 전체 정보](/ko/smart-home/beelink-ser8-local-ai-review)',
          '[GEEKOM A9 Max — 전체 정보](/ko/smart-home/geekom-a9-max-local-ai-review)',
          '[Minisforum UM890 Pro — 전체 정보](/ko/smart-home/minisforum-um890-pro-local-ai-review)',
          '[Beelink EQ14 — 전체 정보](/ko/smart-home/beelink-eq14-local-ai-review)',
          '[GMKtec G3 Plus — 전체 정보](/ko/smart-home/gmktec-g3-plus-local-ai-review)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽을거리',
        items: [
          '[로컬 스마트 홈을 위한 최고의 하드웨어](/ko/smart-home/best-hardware-for-local-smart-home) — Pi 대 미니 PC 대 NAS 대 서버',
          '[로컬 LLM으로 스마트 홈 운영하기](/ko/smart-home/local-llm-smart-home-complete-guide) — 기기가 실행하는 것',
          '[Ollama를 Home Assistant에 연결하기](/ko/smart-home/home-assistant-ollama-integration) — 모델 연결',
          '[로컬 LLM을 위한 최고의 미니 PC](/ko/local-llms/best-mini-pcs-local-llm) — 크로스 클러스터: VRAM 및 하드웨어 심층 정보',
          '[로컬 AI 보안 카메라](/ko/smart-home/local-ai-security-camera) — Frigate를 위한 저장소 및 카메라 대수 계획',
          '[Home Assistant로 클라우드 없는 발코니 태양광](/ko/balcony-solar/home-assistant-balcony-solar-no-cloud) — 같은 기기에서 태양광 출력을 로컬로 모니터링',
          '[스마트홈 AI용 NVIDIA Jetson Orin Nano 리뷰 (2026)](/ko/smart-home/nvidia-jetson-orin-nano-smart-home-review) — 미니 PC의 GPU 대안',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Home Assistant + 로컬 AI 미니 PC 추천 (2026)',
      description: 'Home Assistant 미니 PC 추천 2026: Beelink SER8, 예산형 Intel N150, AI용 GEEKOM A9 Max.',
      url: 'https://www.promptquorum.com/ko/smart-home/best-mini-pc-home-assistant-local-ai',
      inLanguage: 'ko',
      author: { '@type': 'Organization', name: 'PromptQuorum' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-13',
      about: [{ '@type': 'Thing', name: '미니 PC' }, { '@type': 'Thing', name: 'Home Assistant' }, { '@type': 'Thing', name: '로컬 LLM' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'ko',
      mainEntity: [
        { '@type': 'Question', name: '하나의 미니 PC로 Home Assistant와 로컬 LLM 모두 실행할 수 있습니까?', acceptedAnswer: { '@type': 'Answer', text: '네. 충분한 RAM과 고성능 iGPU 또는 NPU가 있는 미니 PC는 Home Assistant와 소형 로컬 LLM을 함께 실행하고 Whisper와 Frigate를 추가할 수 있습니다.' } },
        { '@type': 'Question', name: 'RAM이 얼마나 필요합니까?', acceptedAnswer: { '@type': 'Answer', text: '목표 모델과 Home Assistant 및 부가 기능을 수용하기에 충분한 양이 필요합니다. 소형 모델은 적당한 RAM만 필요하지만 7B 모델을 편안하게 실행하려면 충분한 RAM이 도움이 됩니다.' } },
        { '@type': 'Question', name: 'Home Assistant 미니 PC에는 Intel과 AMD 중 어느 것이 좋습니까?', acceptedAnswer: { '@type': 'Answer', text: '둘 다 작동합니다. 저전력 Intel N-시리즈 기기는 경량 사용에 가장 저렴하고, 강력한 iGPU가 있는 AMD Ryzen 또는 Intel Core i는 7B 모델을 더 잘 처리합니다.' } },
        { '@type': 'Question', name: '로컬 LLM을 실행하는 가장 저렴한 미니 PC는 무엇입니까?', acceptedAnswer: { '@type': 'Answer', text: '저전력 Intel N-시리즈 미니 PC가 Home Assistant와 매우 소형 모델을 실행할 수 있지만 응답이 더 느립니다. 더 빠른 7B 어시스턴트를 원한다면 강력한 iGPU가 있는 Ryzen 또는 Core i로 업그레이드하십시오.' } },
        { '@type': 'Question', name: '소프트웨어를 포함한 전체 설정 비용은 얼마입니까?', acceptedAnswer: { '@type': 'Answer', text: '하드웨어가 주된 초기 비용입니다. Home Assistant, Ollama, Frigate는 무료 오픈 소스 소프트웨어이며, 많은 로컬 모델도 각자의 라이선스에 따라 무료로 다운로드할 수 있습니다(상업적 이용 가능 여부는 각 모델의 라이선스를 확인하십시오). 운영 비용에는 전기료가 포함되며, 영상을 녹화하는 경우 저장 장치 비용도 듭니다. 하드웨어 가격은 N150 기기의 미국 가격 약 $330부터 이 가이드에서 NPU를 탑재한 가장 강력한 옵션의 약 $1,299 이상까지 다양합니다.' } },
        { '@type': 'Question', name: 'Home Assistant Green과 미니 PC 중 무엇을 선택해야 합니까?', acceptedAnswer: { '@type': 'Answer', text: '로컬 AI를 원하는지에 따라 다릅니다. Home Assistant Green은 공식 플러그 앤 플레이 기기이며, 자동화만 사용한다면 충분합니다. 같은 기기에서 Ollama를 통한 로컬 언어 모델, Frigate 객체 감지, Whisper를 실행하는 것은 설계 범위를 벗어납니다. 이런 용도에는 보통 미니 PC를 추가하거나, 네트워크상의 별도 기기에서 해당 서비스를 실행하게 됩니다. 지금은 Home Assistant만 사용하되 나중에 로컬 AI를 도입할 계획이라면, 미국 가격 약 $330부터 시작하는 Intel N150 미니 PC가 이중 구매를 피하는 데 도움이 됩니다.' } },
        { '@type': 'Question', name: 'Home Assistant가 사전 설치된 미니 PC가 있습니까?', acceptedAnswer: { '@type': 'Answer', text: '가끔 있지만 추가 비용을 낼 만한 경우는 드뭅니다. 공식적으로 사전 설치된 방식은 프로젝트 자체의 Home Assistant 기기이며, 일반 미니 PC의 사전 설치 시스템은 약 15분이면 직접 할 수 있는 작업에 대한 추가 요금에 가까운 경우가 대부분입니다. USB 설치 스틱이나 라이브 시스템을 사용해 Home Assistant OS 이미지를 내장 드라이브에 기록합니다. 사전 설치 여부보다 목표에 맞는 RAM과 저장 장치가 더 중요합니다.' } },
        { '@type': 'Question', name: 'Home Assistant용 미니 PC를 구매할 때 무엇을 확인해야 합니까?', acceptedAnswer: { '@type': 'Answer', text: 'RAM, 저장 장치, 네트워크, TDP의 네 가지입니다. Home Assistant만 실행한다면 8 GB로 충분하며, 7B급 모델을 함께 실행하려면 16 GB가 최소 기준이고 32 GB면 여유롭습니다. eMMC 대신 NVMe SSD를 사용하면 데이터베이스 병목을 피할 수 있습니다. 카메라가 여러 대라면 2.5 Gbit 이더넷이 도움이 됩니다. TDP는 지속적인 소비 전력과 소음을 좌우하며, Intel N 시리즈는 6 W, Ryzen 7/9 기기는 45 W 이상입니다.' } },
        { '@type': 'Question', name: 'Home Assistant용 팬리스 미니 PC가 있습니까?', acceptedAnswer: { '@type': 'Answer', text: '완전 팬리스 케이스는 별도의 범주이며 대체로 더 비쌉니다. 이 가이드의 보급형 N150 기기는 팬리스는 아니지만 사용 중 거의 무소음에 가깝습니다. TDP 6 W에서는 팬 소리가 일상에서 거의 들리지 않습니다. 거실 같은 생활 공간에 두는 기기라면 이 점이 실질적으로 결정적인 요소입니다. 45–70 W의 Ryzen 7/9 기기는 AI 부하 시 소음이 뚜렷하므로 별도의 설비실에 두는 것이 좋습니다.' } },
        { '@type': 'Question', name: 'Home Assistant에는 어떤 컴퓨터가 적합합니까?', acceptedAnswer: { '@type': 'Answer', text: '여기서 미니 PC, 컴퓨터, 데스크톱은 같은 의미입니다. 선택은 폼 팩터가 아니라 목적에 따라 달라집니다. Home Assistant와 소형 모델을 함께 사용한다면 미국 가격 약 $330부터 시작하는 Intel N150 미니 PC로 충분합니다. Frigate 객체 감지와 7B 모델을 함께 실행하려면 32 GB를 갖춘 Ryzen 7/9 기기가 적합한 등급이며, 예를 들어 Beelink SER8이 있습니다. 24 GB 구성은 약 $799였고 32 GB 구성은 더 비쌉니다. NPU 기기는 언어 모델을 기기에서 상시 실행하려는 경우에만 투자 가치가 있습니다.' } },
        { '@type': 'Question', name: 'Home Assistant에는 Intel N100과 N150 중 어느 쪽이 좋습니까?', acceptedAnswer: { '@type': 'Answer', text: '둘 다 Home Assistant에는 충분합니다. N150은 같은 고효율 등급의 신형 리비전으로 클럭이 약간 더 높으며, 약 6 W의 TDP는 달라지지 않습니다. 자동화, 부가 기능, 소형 모델을 사용할 때 일상에서의 차이는 크지 않습니다. 둘 다 같은 한계에 부딪힙니다. Frigate와 함께 반응이 빠른 7B급 모델을 실행하기에는 이 등급이 너무 약합니다.' } },
        { '@type': 'Question', name: '미니 PC를 가정 네트워크의 AI 및 스마트 홈 서버로 사용할 수 있습니까?', acceptedAnswer: { '@type': 'Answer', text: '네, 다만 보급형 등급에서는 어렵습니다. 32 GB를 갖춘 Ryzen 7/9 기기는 Ollama를 통해 가정 네트워크에 OpenAI 호환 엔드포인트를 제공할 수 있으며, Home Assistant와 다른 기기가 이를 공유할 수 있습니다. 지속적인 부하에서 N150 기기는 약 21–32 W를 소비하며 Ryzen 기기는 이보다 훨씬 많습니다. N150 기기는 매우 작은 모델에 한해서만 AI 서버로 사용할 수 있습니다.' } },
        { '@type': 'Question', name: '국내에서 미니 PC는 어디서 사고 AS는 어떻게 받나요?', acceptedAnswer: { '@type': 'Answer', text: '국내에서 구매할 때는 다나와, 쿠팡, 컴퓨존 등에서 가격과 재고를 확인하세요. AS는 국내 정식 유통 여부와 판매처의 AS 정책에 따라 달라지므로, 구매 전에 보증 기간과 접수 방법을 확인하는 것이 좋습니다. 해외 직구 제품은 국내 AS가 가능한지 먼저 확인하세요.' } },
        { '@type': 'Question', name: '해외 직구 미니 PC는 국내 전압(220V)에서 그대로 쓸 수 있나요?', acceptedAnswer: { '@type': 'Answer', text: '제품에 딸린 전원 어댑터의 정격 입력 전압 표기를 구매 전에 확인하세요. 판매 페이지의 사양란에 지원 전압이 적혀 있는지도 함께 보는 것이 좋습니다. 해외 직구 제품은 KC 인증과 국내 AS 가능 여부도 구매 전에 확인하세요.' } },
        { '@type': 'Question', name: '미니 PC의 국내 가격은 어디서 비교할 수 있나요?', acceptedAnswer: { '@type': 'Answer', text: '다나와에서 제품명을 검색하면 여러 판매처의 가격을 한 번에 비교할 수 있습니다. 쿠팡과 컴퓨존의 판매 페이지도 함께 확인하세요. 이 페이지의 달러 가격은 미국 정가이므로 국내 판매가와는 따로 봐야 합니다.' } },
      ],
    },
  },

  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-04-25',
    theme: 'Decision & Comparison',
    designSkin: 'hub',
    affiliateDisclosure: true,
    title: 'Meilleurs Mini-PC pour Home Assistant + IA Locale (2026)',
    seoTitle: 'Meilleur Mini-PC pour Home Assistant + IA Locale 2026',
    intro:
      'Le meilleur mini-PC pour faire tourner Home Assistant plus un LLM local sur une seule machine en 2026 est le Beelink SER8 (Ryzen 7 8845HS, Radeon 780M, 24 Go), environ 799 $ (prix catalogue Beelink au 25 octobre 2026), qui fait tourner le hub, Frigate et un modèle 7B via Ollama. Avec un budget serré, une machine Intel N150 comme le Beelink EQ14 ou le GMKtec G3 Plus (environ 330–360 $) fait tourner Home Assistant et un petit modèle. Pour l\'IA embarquée et la vision les plus puissantes, le GEEKOM A9 Max (Ryzen AI 9 HX 370, environ 1 299–1 599 $) monte encore d\'un cran. Ce guide d\'achat compare les cinq machines concrètes côte à côte, donne une recommandation directe pour chaque cas d\'usage et couvre des notes de configuration — avec lien croisé vers le guide matériel de local-llms pour la profondeur de VRAM.',
    metaDescription:
      'Meilleur mini-PC pour Home Assistant 2026 : Beelink SER8, machines N150 (~330–360 $) petit budget, GEEKOM A9 Max pour l\'IA. Comparatif.',
    heroImage: '/images/best-mini-pc-home-assistant-local-ai-class-comparison-hero-fr.webp',
    twitterDescription:
      'Meilleur mini-PC pour Home Assistant 2026 : le Beelink SER8 fait tourner Frigate + un modèle 7B sur Ollama ; machines Intel N150 abordables (~330–360 $) ; GEEKOM A9 Max (~1 299 $+) pour l\'IA embarquée. 5 machines comparées.',
    readTime: '10 min de lecture',
    educationalLevel: 'Intermediate',
    audience: 'Acheteurs choisissant un mini-PC pour Home Assistant et l\'IA locale',
    primaryTerm: 'best mini PC Home Assistant local AI',
    targetKeywords: [
      'meilleur mini pc home assistant ia locale',
      'mini pc home assistant llm',
      'home assistant ia locale matériel',
      'mini pc ollama home assistant',
      'home assistant mini pc 2026',
    ],
    leadAnswerBlock:
      '**Le meilleur mini-PC polyvalent pour Home Assistant plus un LLM local en 2026 est le Beelink SER8 (Ryzen 7 8845HS, Radeon 780M, 24 Go), environ 799 $ (prix catalogue Beelink au 25 octobre 2026) — il fait tourner le hub, Frigate et un modèle 7B sur Ollama sur une seule machine.** Pour une configuration abordable ou quasi silencieuse, une machine Intel N150 comme le Beelink EQ14 ou le GMKtec G3 Plus (environ 330–360 $) fait tourner Home Assistant et un petit modèle. Pour l\'IA embarquée la plus puissante, le GEEKOM A9 Max (environ 1 299–1 599 $) monte encore d\'un cran. Priorisez la RAM et l\'iGPU plutôt que la fréquence brute du CPU pour la latence de l\'IA.',
    quickAnswerTop: {
      fr: {
        question: 'Quel mini-PC est le meilleur pour Home Assistant et l\'IA locale en 2026 ?',
        answer:
          'Pour la plupart des gens, le Beelink SER8 (Ryzen 7 8845HS, Radeon 780M, 24 Go, environ 799 $, prix catalogue Beelink au 25 octobre 2026) est le meilleur choix : son iGPU puissant fait tourner un modèle 7B sur Ollama aux côtés de Home Assistant, Frigate et Whisper. Avec un budget serré ou pour une machine quasi silencieuse, un mini-PC Intel N150 comme le Beelink EQ14 ou le GMKtec G3 Plus (environ 330–360 $) fait tourner Home Assistant plus un petit modèle. Pour l\'IA embarquée et la vision les plus puissantes, un mini-PC Ryzen AI comme le GEEKOM A9 Max (environ 1 299–1 599 $) monte encore d\'un cran.',
        bullets: [
          'Meilleur polyvalent : Beelink SER8 (Ryzen 7 8845HS, 24 Go), ~799 $ (prix catalogue Beelink au 25 octobre 2026) — HA + Frigate + un modèle 7B sur Ollama',
          'Abordable / quasi silencieux : Intel N150 (Beelink EQ14, GMKtec G3 Plus) ~330–360 $ — HA + un petit modèle',
          'Meilleur pour l\'IA locale : GEEKOM A9 Max (Ryzen AI 9 HX 370) ~1 299–1 599 $ — l\'iGPU + le NPU les plus puissants pour la vision',
          'Priorisez la RAM et un iGPU capable plutôt que la fréquence du CPU ; plus de RAM contient un plus gros modèle',
          'Voir le guide matériel de local-llms pour la profondeur de VRAM',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'En bref', anchor: 'tldr' },
      { label: 'Sélections rapides', anchor: 'quick-picks' },
      { label: 'Ce qu\'il vous faut pour HA + LLM', anchor: 'what-you-need' },
      { label: 'Les 5 mini-PC comparés', anchor: 'mini-pc-picks' },
      { label: 'Comparaison', anchor: 'comparison' },
      { label: 'Adéquation en un coup d\'œil', anchor: 'ai-capabilities' },
      { label: 'Idéal pour…', anchor: 'best-for' },
      { label: 'Budget vs performances', anchor: 'budget-performance' },
      { label: 'Lequel devriez-vous acheter ?', anchor: 'which-to-buy' },
      { label: 'Coût total et consommation', anchor: 'cost-and-power' },
      { label: 'Notes de configuration', anchor: 'setup-notes' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Le meilleur mini-PC pour Home Assistant plus un LLM local a une RAM ample et un iGPU ou NPU capable pour faire tourner le hub et un petit modèle sur une seule machine.' },
      { type: 'plain-terms', content: 'Un mini-PC est un petit ordinateur basse consommation qui peut faire tourner toute votre maison connectée plus un modèle d\'IA local. Les deux choses qui comptent le plus sont la RAM (assez pour contenir le modèle et le hub) et une puce graphique ou un NPU capable (pour garder l\'IA réactive). La fréquence du CPU compte moins.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'En bref',
        isTldr: true,
        items: [
          'Priorisez la RAM et un GPU intégré ou NPU capable plutôt que la fréquence brute du CPU',
          'Un mini-PC Intel N150 économique (~330–360 $) fait tourner Home Assistant et un petit modèle',
          'Un mini-PC Ryzen 7/9 avec un iGPU puissant (~799 $, prix catalogue Beelink au 25 octobre 2026) gère un modèle 7B aux côtés du hub',
          'Un mini-PC Ryzen AI à NPU (~1 299 $+) est l\'option la plus puissante pour l\'IA embarquée et la vision',
          'Un mini-PC peut faire tourner Home Assistant, Ollama, Whisper et Frigate ensemble',
          'Voir le guide matériel de local-llms (inter-clusters) pour les détails de VRAM',
        ],
      },
      quickPicks: {
        id: 'quick-picks',
        title: 'Sélections rapides',
        content:
          '**Trois configurations couvrent la plupart des installations Home Assistant + IA locale.** Choisissez selon votre budget et la taille de modèle voulue.',
        items: [
          '**Meilleur polyvalent — Beelink SER8 (24 Go) :** fait tourner Home Assistant, Frigate et un modèle 7B sur Ollama sur une seule machine. 799 $ était le prix catalogue officiel Beelink de la configuration 24 Go / 1 To au 25/10/2026 ; au 26/12/2026, la boutique ne proposait plus ce modèle. Une configuration 32 Go coûte plus cher — vérifiez l\'offre actuelle.',
          '**Meilleur abordable — Beelink EQ14 ou GMKtec G3 Plus (Intel N150) :** fait tourner Home Assistant plus un petit modèle (1–3B) pour environ 330–360 $.',
          '**Meilleur pour l\'IA locale — GEEKOM A9 Max (Ryzen AI 9 HX 370) :** l\'iGPU le plus puissant et un NPU pour la vision embarquée ; généralement entre 1 299 et 1 599 $ selon la configuration et le vendeur.',
        ],
        affiliateLinks: [
          { label: 'Beelink SER8 sur Amazon.fr', url: 'https://www.amazon.fr/s?k=Beelink+SER8', productName: 'Beelink SER8', productCategory: 'Mini PC' },
          { label: 'Voir le prix de l\'EQ14 →', url: 'https://www.bee-link.com/products/beelink-eq14-n150', productName: 'Beelink EQ14', productCategory: 'Mini PC' },
          { label: 'Beelink EQ14 sur Amazon.fr', url: 'https://www.amazon.fr/s?k=Beelink+EQ14', productName: 'Beelink EQ14', productCategory: 'Mini PC' },
          { label: 'Voir le prix de l\'A9 Max →', url: 'https://www.geekompc.com/geekom-a9-max-mini-pc/', productName: 'GEEKOM A9 Max', productCategory: 'Mini PC' },
          { label: 'GEEKOM A9 Max sur Amazon.fr', url: 'https://www.amazon.fr/s?k=GEEKOM+A9+Max', productName: 'GEEKOM A9 Max', productCategory: 'Mini PC' },
        ],
        note: 'Prix — prix catalogue des boutiques officielles en dollars américains ; ils diffèrent en France. EQ14, G3 Plus et UM890 Pro vérifiés le 26/12/2026. Les chiffres du SER8 (8845HS) et de l\'A9 Max (HX 370) ont été relevés le 25/10/2026 ; au 26/12/2026, la boutique Beelink ne proposait plus le SER8 8845HS. Les prix des mini-PC évoluent rapidement et ceux des revendeurs tiers (non vérifiés ici) peuvent différer ; vérifiez l\'offre actuelle avant d\'acheter.',
      },
      whatYouNeed: {
        id: 'what-you-need',
        title: 'Ce qu\'il vous faut pour HA + LLM sur une machine',
        content:
          '**Il vous faut assez de RAM pour contenir le modèle plus Home Assistant, et un iGPU ou NPU capable pour garder le modèle réactif.** La fréquence du CPU est secondaire pour cette charge.',
        items: [
          'RAM : assez de marge pour la taille de modèle voulue plus le hub et les add-ons.',
          'Graphique/NPU : un GPU intégré ou NPU capable réduit la latence du LLM et de Whisper.',
          'Stockage : de la place pour les enregistrements si vous faites aussi tourner Frigate — voir [caméras de sécurité à IA locale](/fr/smart-home/local-ai-security-camera).',
        ],
      },
      productCards: {
        id: 'mini-pc-picks',
        title: 'Les 5 mini-PC comparés',
        content:
          '**Trois classes couvrent la plupart des besoins : série N basse consommation pour l\'IA légère, Ryzen/Core i avec iGPU puissant pour un modèle 7B, et mini-PC à NPU pour une IA efficace sur l\'appareil.** Voici à quoi est destinée chacune des cinq machines de ce guide, selon leurs spécifications publiées — pas des tests indépendants menés par PromptQuorum.',
        rankedItems: [
          {
            rank: 1,
            name: 'Beelink SER8',
            tagline: 'Meilleur polyvalent pour Home Assistant + un modèle 7B',
            verdict:
              'Avec un Ryzen 7 8845HS et un iGPU Radeon 780M, cette machine devrait être l\'option monoposte la plus puissante de ce guide pour faire tourner Home Assistant, Frigate et un modèle de classe 7B sur Ollama ensemble. C\'est l\'iGPU 780M — pas un NPU — qui fait le gros du travail pour l\'inférence LLM locale. Des benchmarks communautaires indépendants d\'un modèle 7B quantifié (Q4_K_M) via [llama.cpp avec offload GPU Vulkan](https://github.com/ggml-org/llama.cpp/discussions/10879) sur la Radeon 780M rapportent environ 8 à 18 tokens/seconde selon le modèle précis et la longueur de contexte — une référence utile, mais pas une mesure PromptQuorum sur cette machine exacte.',
            pros: [
              'GPU intégré puissant pour des modèles de classe 7B',
              'Les 24 Go de RAM (évolutifs) laissent de la marge pour le hub plus des add-ons',
              'Gère Home Assistant, Frigate et Whisper sur une seule machine',
              'Consommation au repos modérée pour sa classe de performance (voir le tableau de comparaison)',
              'Un port 2,5GbE pour une connexion filaire fiable',
            ],
            cons: [
              'Plus cher qu\'une machine N150',
              'Consommation plus élevée sous charge IA qu\'une machine basse consommation',
              'Surdimensionné si vous n\'avez besoin que de Home Assistant sans IA locale',
            ],
            affiliateLinks: [
              { label: 'Beelink SER8 sur Amazon.fr', url: 'https://www.amazon.fr/s?k=Beelink+SER8', productName: 'Beelink SER8', productCategory: 'Mini PC' },
            ],
          },
          {
            rank: 2,
            name: 'Beelink EQ14',
            tagline: 'Choix abordable pour Home Assistant + un petit modèle',
            verdict:
              'L\'Intel N150 est une puce à 6 W de TDP conçue pour l\'efficacité, pas le débit — elle devrait faire tourner Home Assistant et un modèle 1–3B confortablement, mais un modèle 7B serait probablement nettement plus lent sur cette classe de matériel.',
            pros: [
              'Le prix le plus bas de ce guide',
              'Consommation au repos très faible, bien adaptée à une machine 24/7',
              'Le fonctionnement quasi silencieux est courant dans cette classe de consommation',
            ],
            cons: [
              'Plus lent au-delà d\'un petit modèle',
              'Moins de marge de RAM que les options de classe Ryzen',
              'Pas idéal si vous prévoyez d\'ajouter Frigate avec plusieurs caméras',
            ],
            affiliateLinks: [
              { label: 'Voir le prix →', url: 'https://www.bee-link.com/products/beelink-eq14-n150' },
              { label: 'Beelink EQ14 sur Amazon.fr', url: 'https://www.amazon.fr/s?k=Beelink+EQ14', productName: 'Beelink EQ14', productCategory: 'Mini PC' },
            ],
          },
          {
            rank: 3,
            name: 'GMKtec G3 Plus',
            tagline: 'Alternative abordable à l\'EQ14',
            verdict:
              'Même classe Intel N150 que l\'EQ14, avec une différence notable : sa RAM est un module SO-DIMM remplaçable par l\'utilisateur sur la plupart des configurations plutôt que soudée — à vérifier si vous voulez faire évoluer la RAM plus tard.',
            pros: [
              'Profil prix/performance similaire à l\'EQ14',
              'RAM évolutive (SO-DIMM, jusqu\'à 32 Go) sur certaines configurations',
              'Double extension de stockage M.2 pour les enregistrements Frigate',
            ],
            cons: [
              'Même plafond de performance IA que les autres machines de classe N150',
              'La disponibilité et la configuration exacte varient selon le vendeur',
            ],
            affiliateLinks: [
              { label: 'Voir le prix →', url: 'https://www.gmktec.com/products/nucbox-g3-plus-enhanced-performance-mini-pc-with-intel-n150-processor' },
              { label: 'GMKtec G3 Plus sur Amazon.fr', url: 'https://www.amazon.fr/s?k=GMKtec+G3+Plus', productName: 'GMKtec G3 Plus', productCategory: 'Mini PC' },
            ],
          },
          {
            rank: 4,
            name: 'Minisforum UM890 Pro',
            tagline: 'Alternative plus performante au SER8',
            verdict:
              'Construit autour d\'un Ryzen 9 8945HS avec un TDP configurable jusqu\'à 70 W, ce modèle devrait offrir un débit IA soutenu similaire ou légèrement supérieur au SER8 une fois configuré avec 32 Go de RAM, au prix d\'une consommation plus élevée sous charge.',
            pros: [
              'TDP configurable pour une performance plus soutenue sous charge',
              'Même classe d\'iGPU que le SER8',
              'La tarification en configuration nue offre une flexibilité pour choisir sa propre RAM/stockage',
            ],
            cons: [
              'Consommation plus élevée sous charge soutenue que le SER8',
              'Les unités nues nécessitent l\'achat séparé de RAM et de stockage',
              'Le prix final peut varier avec les coûts d\'importation',
            ],
            affiliateLinks: [
              { label: 'Voir le prix →', url: 'https://store.minisforum.com/products/minisforum-um890pro-mini-pc' },
              { label: 'Minisforum UM890 Pro sur Amazon.fr', url: 'https://www.amazon.fr/s?k=Minisforum+UM890+Pro', productName: 'Minisforum UM890 Pro', productCategory: 'Mini PC' },
            ],
          },
          {
            rank: 5,
            name: 'GEEKOM A9 Max',
            tagline: 'Meilleur pour l\'IA locale et la vision embarquée',
            verdict:
              'Le Ryzen AI 9 HX 370 associe un iGPU Radeon 890M puissant à un NPU dédié. Pour l\'inférence LLM locale, c\'est l\'iGPU qui devrait continuer à faire la majeure partie du travail — l\'avantage du NPU se manifeste dans les tâches de vision comme la détection d\'objets de Frigate, pas dans le débit brut du LLM.',
            pros: [
              'L\'iGPU le plus puissant (Radeon 890M) de ce guide',
              'Le NPU décharge une partie du travail de détection visuelle du CPU/GPU',
              'RAM extensible jusqu\'à 128 Go pour faire tourner de plus gros modèles aux côtés du hub',
            ],
            cons: [
              'Le prix le plus élevé de ce guide, avec une marge importante',
              'Le NPU n\'accélère pas de manière significative le chat LLM local — ne l\'achetez pas en espérant un gain de performance LLM grâce au NPU',
              'Plus de capacité que ce dont la plupart des installations Home Assistant ont réellement besoin',
            ],
            affiliateLinks: [
              { label: 'Voir le prix →', url: 'https://www.geekompc.com/geekom-a9-max-mini-pc/' },
              { label: 'GEEKOM A9 Max sur Amazon.fr', url: 'https://www.amazon.fr/s?k=GEEKOM+A9+Max', productName: 'GEEKOM A9 Max', productCategory: 'Mini PC' },
            ],
          },
        ],
      },
      comparison: {
        id: 'comparison',
        itemHeadings: true,
        title: 'Comparaison',
        content:
          '**Adaptez la machine à votre modèle cible et à votre budget.** Les prix, les chiffres de consommation et les caractéristiques réseau sont approximatifs, tirés des fiches constructeur et de tests matériels indépendants d\'après les prix catalogue des boutiques officielles — vérifiez l\'offre actuelle avant d\'acheter.',
        columns: ['Modèle', 'CPU', 'GPU/iGPU', 'RAM (annoncée/max)', 'Ethernet', 'Stockage', 'Prix catalogue officiel', 'Consommation au repos/typique', 'Idéal pour'],
        rows: [
          { 'Modèle': '[Beelink EQ14](/smart-home/beelink-eq14-local-ai-review)', 'CPU': 'Intel N150', 'GPU/iGPU': 'Intel UHD (intégré)', 'RAM (annoncée/max)': '16 Go / 16 Go max (1 SO-DIMM)', 'Ethernet': '2x 2,5GbE', 'Stockage': '2x SSD M.2 NVMe', 'Prix catalogue officiel': '~359 $', 'Consommation au repos/typique': '~8–10W au repos, ~21–32W en charge', 'Idéal pour': 'HA + un petit modèle' },
          { 'Modèle': '[GMKtec G3 Plus](/smart-home/gmktec-g3-plus-local-ai-review)', 'CPU': 'Intel N150', 'GPU/iGPU': 'Intel UHD (intégré)', 'RAM (annoncée/max)': '16 Go / officiellement 16 Go, jusqu\'à 32 Go signalé (1 SO-DIMM)', 'Ethernet': '1x 2,5GbE', 'Stockage': '2x M.2 (2280 NVMe jusqu\'à 4To + 2242 SATA jusqu\'à 2To)', 'Prix catalogue officiel': '~329.99 $', 'Consommation au repos/typique': '~9–14W au repos, ~21–32W en charge', 'Idéal pour': 'HA + un petit modèle, flexibilité budgétaire' },
          { 'Modèle': '[Beelink SER8](/smart-home/beelink-ser8-local-ai-review)', 'CPU': 'Ryzen 7 8845HS', 'GPU/iGPU': 'Radeon 780M', 'RAM (annoncée/max)': '24 Go / jusqu\'à 256 Go (2x SO-DIMM DDR5)', 'Ethernet': '1x 2,5GbE', 'Stockage': '2x M.2 PCIe 4.0 (jusqu\'à 8To combinés)', 'Prix catalogue officiel': '~799 $ (24Go/1To)', 'Consommation au repos/typique': '~7–10W au repos, ~45W+ en charge IA soutenue', 'Idéal pour': 'HA + Frigate + un modèle 7B' },
          { 'Modèle': '[Minisforum UM890 Pro](/smart-home/minisforum-um890-pro-local-ai-review)', 'CPU': 'Ryzen 9 8945HS', 'GPU/iGPU': 'Même classe que le SER8', 'RAM (annoncée/max)': '32 Go / jusqu\'à 96 Go (2x SO-DIMM DDR5)', 'Ethernet': '2x 2,5GbE', 'Stockage': '2x M.2 NVMe + OCuLink pour extension externe', 'Prix catalogue officiel': '~1 039 $ (32Go/1To) / ~479 $ nu', 'Consommation au repos/typique': '~7–9W au repos, ~54–90W en charge soutenue', 'Idéal pour': 'Similaire au SER8, plus configurable' },
          { 'Modèle': '[GEEKOM A9 Max](/smart-home/geekom-a9-max-local-ai-review)', 'CPU': 'Ryzen AI 9 HX 370', 'GPU/iGPU': 'Radeon 890M + NPU', 'RAM (annoncée/max)': '32 Go / jusqu\'à 128 Go (2x SO-DIMM DDR5)', 'Ethernet': '2x 2,5GbE', 'Stockage': '2x SSD M.2 NVMe', 'Prix catalogue officiel': '~1 299–1 599 $ (HX 370)', 'Consommation au repos/typique': '~7–9W au repos, ~20–34W en usage typique', 'Idéal pour': 'IA embarquée + vision les plus puissantes' },
        ],
        items: [
          'Les prix de l\'A9 Max ci-dessus correspondent au modèle Ryzen AI 9 HX 370. GEEKOM vend aussi une édition 2026 avec Ryzen AI 9 HX 470 à un prix plus élevé : [Notebookcheck](https://www.notebookcheck.net/Geekom-releases-A9-Max-2026-globally-with-new-AMD-processor-and-launch-discounts.1295757.0.html) a indiqué le 13 mai 2026 un prix de lancement de 1 699 € en zone euro et de 1 799 $ aux États-Unis (32 Go / 2 To), pour un prix public conseillé de 2 299 $. Vérifiez l\'offre actuelle avant d\'acheter.',
          'Pour la VRAM et la profondeur de quantification, voir inter-clusters [meilleurs mini-PC pour LLM locaux](/fr/local-llms/best-mini-pcs-local-llm).',
          'Remarque réseau : chaque machine ici a au moins un port 2,5GbE — l\'EQ14, le Minisforum UM890 Pro et le GEEKOM A9 Max en ont même deux — pour Home Assistant plus des flux caméra, une connexion filaire en 2,5GbE réduit le risque que le réseau devienne le goulot d\'étranglement.',
        ],
        image: '/images/best-mini-pc-home-assistant-local-ai-class-comparison-hero-fr.webp',
        imageCaption: 'Classes de Mini PC pour l\'IA Home Assistant -- Recommandations RAM et capacités',
      },
      aiCapabilities: {
        id: 'ai-capabilities',
        title: 'Adéquation en un coup d\'œil',
        content:
          '**Les évaluations ci-dessous reflètent l\'adéquation attendue selon les spécifications publiées et la classe de composants de chaque machine, pas des benchmarks mesurés indépendamment par PromptQuorum sur ces machines précises — considérez-les comme un point de départ pour dimensionner votre installation, pas une garantie.** ★★★★★ = excellente adéquation, ★★☆☆☆ = utilisable mais limité.',
        columns: ['Mini-PC', 'IA locale (7B+)', 'Frigate (caméras)', 'Bruit', 'Niveau de prix'],
        rows: [
          { 'Mini-PC': '[Beelink SER8](/smart-home/beelink-ser8-local-ai-review)', 'IA locale (7B+)': '★★★★☆', 'Frigate (caméras)': '★★★★☆', 'Bruit': 'Faible (petit ventilateur)', 'Niveau de prix': '$$$' },
          { 'Mini-PC': '[Beelink EQ14](/smart-home/beelink-eq14-local-ai-review)', 'IA locale (7B+)': '★★☆☆☆', 'Frigate (caméras)': '★★★☆☆', 'Bruit': 'Quasi silencieux', 'Niveau de prix': '$' },
          { 'Mini-PC': '[GMKtec G3 Plus](/smart-home/gmktec-g3-plus-local-ai-review)', 'IA locale (7B+)': '★★☆☆☆', 'Frigate (caméras)': '★★★☆☆', 'Bruit': 'Quasi silencieux', 'Niveau de prix': '$' },
          { 'Mini-PC': '[Minisforum UM890 Pro](/smart-home/minisforum-um890-pro-local-ai-review)', 'IA locale (7B+)': '★★★★☆', 'Frigate (caméras)': '★★★★☆', 'Bruit': 'Faible à modéré (plus élevé en charge)', 'Niveau de prix': '$$$' },
          { 'Mini-PC': '[GEEKOM A9 Max](/smart-home/geekom-a9-max-local-ai-review)', 'IA locale (7B+)': '★★★★★', 'Frigate (caméras)': '★★★★★', 'Bruit': 'Faible à modéré', 'Niveau de prix': '$$$$' },
        ],
        note: 'Guide du nombre de caméras pour Frigate (issu de la documentation de planification propre à Frigate, pas de tests PromptQuorum) : la détection uniquement par CPU peine dès une ou deux caméras, quelle que soit la machine — la documentation de Frigate recommande une détection accélérée matériellement (via l\'iGPU, un accélérateur Coral USB, ou un NPU compatible OpenVINO) dès que vous dépassez un usage léger et occasionnel. Comme repère approximatif : les machines de classe N150 sont à l\'aise avec une poignée de caméras (2–4) en détection assistée par GPU/Coral ; les machines de classe Ryzen 780M/890M avec détection accélérée par GPU peuvent raisonnablement gérer un nombre moyen de caméras (environ 6–10) avant qu\'il ne faille prévoir du matériel NVR dédié. Confirmez avec le guide de planification de Frigate pour votre nombre de caméras, résolution et fréquence d\'images précis.',
      },
      decisionFilters: {
        id: 'best-for',
        title: 'Idéal pour…',
        items: [
          '**Budget d\'environ 330–360 $ :** une machine Intel N150 (Beelink EQ14 ou GMKtec G3 Plus) couvre Home Assistant plus un petit modèle.',
          '**Vous voulez un modèle 7B et Frigate ensemble :** passez à un mini-PC Ryzen 7/9 avec un iGPU puissant — le Beelink SER8 ou le Minisforum UM890 Pro.',
          '**Vous voulez une machine silencieuse, basse consommation, en fonctionnement 24/7, et n\'avez pas besoin d\'un gros modèle :** une machine N150 consomme le moins au repos et est souvent quasi silencieuse.',
          '**Vous voulez l\'IA embarquée et la vision les plus puissantes :** la combinaison d\'un iGPU puissant et d\'un NPU du GEEKOM A9 Max est l\'option la plus capable ici, au prix le plus élevé.',
        ],
      },
      budgetPerformance: {
        id: 'budget-performance',
        title: 'Budget vs performances',
        content:
          '**Achetez la machine la moins chère qui fait tourner votre modèle cible à une latence acceptable — généralement un mini-PC Ryzen/Core i avec un iGPU puissant pour un modèle 7B.** Ne dépensez pas trop en capacité CPU ou NPU que vous n\'utiliserez pas — voir [Lequel devriez-vous acheter ?](#which-to-buy) ci-dessous pour une recommandation directe selon le cas d\'usage.',
        items: [
          'Économique : une machine N150 basse consommation pour HA plus un modèle minuscule.',
          'Équilibré : un mini-PC Ryzen 7/9 avec un iGPU puissant pour un modèle 7B.',
          'Pour la décision matérielle plus large (Pi vs mini-PC vs NAS), voir [meilleur matériel pour une maison connectée locale](/fr/smart-home/best-hardware-for-local-smart-home).',
        ],
        image: '/images/best-mini-pc-home-assistant-local-ai-pick-guide-hero-fr.webp',
        imageCaption: 'Budget vs Performance : le Choix -- Achetez le boîtier le moins cher adapté à votre modèle',
      },
      whichToBuy: {
        id: 'which-to-buy',
        title: 'Lequel devriez-vous acheter ?',
        content:
          '**Adaptez la machine à votre charge de travail réelle plutôt que d\'acheter l\'unité la plus capable disponible.**',
        items: [
          'Si Home Assistant est votre seule charge de travail : achetez le Beelink EQ14 ou le GMKtec G3 Plus.',
          'Si vous voulez Home Assistant plus un modèle 7B local sur une seule machine : achetez le Beelink SER8 (configuration 24 Go).',
          'Si la performance IA locale est la priorité et que le budget le permet : passez au GEEKOM A9 Max ou au Minisforum UM890 Pro.',
          'Si vous faites tourner Frigate avec plusieurs caméras : priorisez la RAM et le stockage pour les enregistrements plutôt que la vitesse brute du CPU — voir [caméras de sécurité à IA locale](/fr/smart-home/local-ai-security-camera) pour la planification du stockage.',
        ],
        callouts: [
          { type: 'warning', text: 'N\'achetez pas le SER8 ni une machine de prix similaire si vous voulez seulement Home Assistant et quelques automatisations — une machine N150 est nettement moins chère et suffisante pour cette charge.' },
          { type: 'warning', text: 'N\'achetez pas une machine N150 si votre objectif est un modèle de classe 7B réactif, Whisper et Frigate fonctionnant en même temps — attendez-vous à ce que ce soit lent avec cette charge combinée.' },
          { type: 'warning', text: 'N\'achetez pas le GEEKOM A9 Max en vous attendant à ce que son NPU accélère le chat LLM local — c\'est l\'iGPU qui fait l\'essentiel de ce travail ; l\'avantage du NPU se manifeste surtout dans les tâches de vision comme Frigate.' },
        ],
      },
      costAndPower: {
        id: 'cost-and-power',
        title: 'Coût total et consommation',
        content:
          '**Le matériel est le principal coût initial — la pile logicielle de base est gratuite.** Home Assistant, Ollama et Frigate sont des logiciels gratuits et open source, et de nombreux modèles locaux sont téléchargeables gratuitement selon leurs propres licences ; le mini-PC est le principal poste de budget, l\'électricité et le stockage des enregistrements constituant les coûts récurrents.',
        items: [
          '**Coût matériel par palier :** machine N150 économique ~330–360 $ ; machine Ryzen 7/9 équilibrée à partir de ~799 $ (24 Go/1 To, boutique officielle, 25/10/2026) ; machine NPU haut de gamme ~1 299–1 599 $.',
          '**Consommation pour une machine 24/7 :** la consommation au repos est globalement similaire entre les cinq machines de ce guide (environ 7–14W), mais la charge d\'inférence IA soutenue varie davantage — une machine N150 consomme nettement moins en charge (~21–32W) qu\'une machine Ryzen 7/9 faisant tourner un modèle 7B (~45W ou plus). Pour une machine qui tourne en continu, cette différence s\'accumule sur une année plus que la performance de pointe en benchmark.',
          'Les chiffres de TDP publiés par le constructeur fixent la limite supérieure (N150 : 6W ; 8845HS/8945HS : 45W, configurable jusqu\'à 70W sur certaines cartes ; HX 370 : configurable 15–54W) — la consommation réelle dépend de la charge de travail et des réglages du mode d\'alimentation dans le BIOS.',
        ],
      },
      setupNotes: {
        id: 'setup-notes',
        title: 'Notes de configuration',
        content:
          '**Faites tourner Home Assistant OS ou un conteneur, installez Ollama et confirmez que l\'iGPU/NPU est utilisé pour l\'inférence.** Gardez la machine câblée à votre réseau pour la fiabilité.',
        items: [
          'Installez Home Assistant — voir [premiers pas](/fr/smart-home/home-assistant-getting-started).',
          'Installez Ollama et téléchargez un petit modèle — voir [comment installer Ollama](/fr/local-llms/how-to-install-ollama).',
          'Câblez Ollama dans Home Assistant — voir [le guide d\'intégration Ollama](/fr/smart-home/home-assistant-ollama-integration).',
        ],
        note: 'Pile logicielle recommandée : pour une machine à usage unique, installer directement Home Assistant OS (HAOS) est le chemin le plus simple — il gère ses propres mises à jour et modules complémentaires avec le moins de friction possible. Si vous voulez faire tourner Frigate, Ollama et Home Assistant comme des services séparés et mis à jour indépendamment sur une même machine — ou prévoyez d\'ajouter d\'autres applications auto-hébergées plus tard —, une couche Proxmox (ou un hyperviseur similaire) avec HAOS dans sa propre VM et Frigate/Ollama en conteneurs offre plus de flexibilité au prix d\'un temps de configuration supplémentaire. Pour Ollama spécifiquement : téléchargez un modèle quantifié (Q4_K_M est un choix par défaut raisonnable pour les machines à RAM limitée), et vérifiez que l\'offload GPU est actif — sur les iGPU AMD, cela signifie généralement que le backend Vulkan ou ROCm est utilisé plutôt qu\'un repli vers l\'inférence CPU seule, nettement plus lente.',
      },
      faqSection: {
        id: 'faq',
        title: 'Questions fréquemment posées',
        faqs: [
          { q: 'Un seul mini-PC peut-il faire à la fois Home Assistant et un LLM local ?', a: 'Oui. Un mini-PC avec assez de RAM et un GPU intégré ou NPU capable fait tourner Home Assistant et un petit LLM local ensemble, et peut ajouter Whisper et Frigate. Cette approche en une machine est la façon la plus simple d\'obtenir une maison connectée à IA locale.' },
          { q: 'De combien de RAM ai-je besoin ?', a: 'Assez pour contenir votre modèle cible plus Home Assistant et les add-ons. Un petit modèle ne nécessite que peu de RAM, tandis que faire tourner confortablement un modèle 7B aux côtés du hub profite d\'une RAM ample. Adaptez la RAM au plus gros modèle prévu.' },
          { q: 'Intel ou AMD pour un mini-PC Home Assistant ?', a: 'Les deux fonctionnent. Une machine de la série N d\'Intel basse consommation est la moins chère pour un usage léger ; un mini-PC AMD Ryzen ou Intel Core i avec un GPU intégré puissant gère mieux un modèle 7B. Choisissez selon la taille de modèle et la latence voulues.' },
          { q: 'Quel est le mini-PC le moins cher qui fait tourner un LLM local ?', a: 'Un mini-PC de la série N d\'Intel basse consommation est le moins cher qui puisse faire tourner Home Assistant plus un très petit modèle, bien que les réponses soient plus lentes. Pour un assistant de classe 7B plus vif, montez vers un mini-PC Ryzen ou Core i avec un iGPU puissant.' },
          { q: 'Combien coûte l\'installation complète, logiciel inclus ?', a: 'Le matériel est le principal coût initial. Home Assistant, Ollama et Frigate sont des logiciels gratuits et open source, et de nombreux modèles locaux sont téléchargeables gratuitement selon leurs propres licences (vérifiez la licence de chaque modèle pour un usage commercial). Les coûts récurrents comprennent l\'électricité et, si vous enregistrez de la vidéo, le stockage. Le matériel va d\'environ 330 $ pour une machine N150 à environ 1 299 $+ pour l\'option la plus puissante équipée d\'un NPU dans ce guide.' },
          { q: 'Home Assistant Green ou un mini-PC ?', a: 'Cela dépend de votre envie d\'IA locale. Home Assistant Green est le boîtier officiel prêt à l\'emploi et suffit pour les seules automatisations. Faire tourner un modèle de langage local via Ollama, la détection d\'objets de Frigate ou Whisper sur ce même appareil dépasse ce pour quoi il est conçu ; pour cela, vous ajouteriez généralement un mini-PC, ou vous feriez tourner ces services sur une machine distincte de votre réseau. Si vous ne voulez que Home Assistant aujourd\'hui mais prévoyez de l\'IA locale plus tard, un mini-PC Intel N150 à partir d\'environ 330 $ évite d\'acheter deux fois.' },
          { q: 'Existe-t-il des mini-PC avec Home Assistant préinstallé ?', a: 'Parfois, mais cela vaut rarement la peine de payer. La voie préinstallée officielle correspond aux appareils Home Assistant du projet lui-même ; sur les mini-PC ordinaires, un système préinstallé n\'est souvent qu\'un supplément pour une étape que vous réalisez vous-même en 15 minutes environ. L\'image de Home Assistant OS s\'écrit sur le disque interne, à l\'aide d\'une clé USB d\'installation ou d\'un système live. Une RAM et un stockage adaptés à votre objectif comptent davantage que la préinstallation.' },
          { q: 'À quoi faut-il faire attention en achetant un mini-PC pour Home Assistant ?', a: 'À quatre points : RAM, stockage, réseau et TDP. Home Assistant seul tourne avec 8 Go ; dès qu\'un modèle de classe 7B doit fonctionner en parallèle, 16 Go constituent le minimum et 32 Go le confort. Un SSD NVMe plutôt que de l\'eMMC évite les goulots d\'étranglement de la base de données. L\'Ethernet 2,5 Gbit aide avec plusieurs caméras. Le TDP détermine la consommation continue et le bruit : 6 W pour la série Intel N contre 45 W et plus pour les machines Ryzen 7/9.' },
          { q: 'Existe-t-il un mini-PC sans ventilateur pour Home Assistant ?', a: 'Les boîtiers entièrement sans ventilateur forment une catégorie à part, généralement plus chère. Les machines N150 économiques de ce guide ne sont pas sans ventilateur, mais restent quasi silencieuses à l\'usage : à 6 W de TDP, le ventilateur est à peine audible au quotidien. Pour une machine placée dans une pièce de vie, c\'est le critère décisif en pratique. Les machines Ryzen 7/9 à 45–70 W sont nettement audibles sous charge IA et conviennent mieux à un local technique.' },
          { q: 'Quel ordinateur convient pour Home Assistant ?', a: 'Mini-PC, ordinateur et PC de bureau désignent ici la même chose : le choix dépend de l\'objectif, pas du format. Pour Home Assistant avec un petit modèle, un mini-PC Intel N150 à partir d\'environ 330 $ suffit. Pour la détection d\'objets Frigate avec un modèle 7B, une machine Ryzen 7/9 avec 32 Go est la bonne classe, par exemple le Beelink SER8 ; sa configuration 24 Go coûtait environ 799 $, et 32 Go coûtent plus cher. Une machine à NPU ne se justifie que si des modèles de langage doivent tourner en permanence sur l\'appareil.' },
          { q: 'Intel N100 ou N150 pour Home Assistant ?', a: 'Les deux suffisent pour Home Assistant. Le N150 est la révision plus récente de la même classe d\'efficacité, avec des fréquences un peu plus élevées ; le TDP d\'environ 6 W ne change pas. Pour les automatisations, les modules complémentaires et un petit modèle, les deux diffèrent peu au quotidien. Ils atteignent la même limite : pour un modèle de classe 7B réactif avec Frigate, cette classe est trop faible.' },
          { q: 'Un mini-PC convient-il comme serveur d\'IA et de maison connectée sur un réseau domestique ?', a: 'Oui, mais pas dans la gamme économique. Une machine Ryzen 7/9 avec 32 Go expose via Ollama un point d\'accès compatible OpenAI sur le réseau domestique, que Home Assistant et d\'autres appareils peuvent partager. Sous charge soutenue, les machines N150 consomment environ 21–32 W et les machines Ryzen nettement plus. Une machine N150 ne sert de serveur d\'IA que pour de très petits modèles.' },
        ],
      },
      unitReviews: {
        id: 'unit-reviews',
        title: 'Aperçu détaillé de chaque mini-PC',
        content:
          '**Chaque mini-PC ci-dessous a une page dédiée couvrant la configuration, la compatibilité et les considérations d\'achat.**',
        items: [
          '[Beelink SER8 — aperçu complet](/smart-home/beelink-ser8-local-ai-review)',
          '[GEEKOM A9 Max — aperçu complet](/smart-home/geekom-a9-max-local-ai-review)',
          '[Minisforum UM890 Pro — aperçu complet](/smart-home/minisforum-um890-pro-local-ai-review)',
          '[Beelink EQ14 — aperçu complet](/smart-home/beelink-eq14-local-ai-review)',
          '[GMKtec G3 Plus — aperçu complet](/smart-home/gmktec-g3-plus-local-ai-review)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Meilleur matériel pour une maison connectée locale](/fr/smart-home/best-hardware-for-local-smart-home) — Pi vs mini-PC vs NAS vs serveur',
          '[Faire tourner votre maison connectée sur un LLM local](/fr/smart-home/local-llm-smart-home-complete-guide) — ce que la machine exécute',
          '[Connecter Ollama à Home Assistant](/fr/smart-home/home-assistant-ollama-integration) — intégrer le modèle',
          '[Meilleurs mini-PC pour LLM locaux](/fr/local-llms/best-mini-pcs-local-llm) — inter-clusters : VRAM et détail matériel',
          '[Caméras de sécurité à IA locale](/fr/smart-home/local-ai-security-camera) — planification du stockage et du nombre de caméras pour Frigate',
          '[Solaire de balcon sans cloud avec Home Assistant](/fr/balcony-solar/home-assistant-balcony-solar-no-cloud) — surveiller la production solaire en local depuis la même machine',
          '[NVIDIA Jetson Orin Nano pour la maison connectée : test (2026)](/fr/smart-home/nvidia-jetson-orin-nano-smart-home-review) — alternative GPU au mini-PC',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Meilleurs Mini-PC pour Home Assistant + IA Locale (2026)',
      description: 'Meilleur mini-PC pour Home Assistant 2026 : Beelink SER8, machines N150 (~330–360 $) petit budget, GEEKOM A9 Max pour l\'IA. Comparatif.',
      url: 'https://www.promptquorum.com/fr/smart-home/best-mini-pc-home-assistant-local-ai',
      inLanguage: 'fr',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-13',
      about: [{ '@type': 'Thing', name: 'Mini-PC' }, { '@type': 'Thing', name: 'Home Assistant' }, { '@type': 'Thing', name: 'LLM local' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'fr',
      mainEntity: [
        { '@type': 'Question', name: 'Un seul mini-PC peut-il faire à la fois Home Assistant et un LLM local ?', acceptedAnswer: { '@type': 'Answer', text: 'Oui. Un mini-PC avec assez de RAM et un GPU intégré ou NPU capable fait tourner Home Assistant et un petit LLM local ensemble, et peut ajouter Whisper et Frigate.' } },
        { '@type': 'Question', name: 'De combien de RAM ai-je besoin ?', acceptedAnswer: { '@type': 'Answer', text: 'Assez pour contenir votre modèle cible plus Home Assistant et les add-ons. Un petit modèle nécessite peu de RAM ; faire tourner confortablement un modèle 7B profite d\'une RAM ample.' } },
        { '@type': 'Question', name: 'Intel ou AMD pour un mini-PC Home Assistant ?', acceptedAnswer: { '@type': 'Answer', text: 'Les deux fonctionnent. Une machine de la série N d\'Intel basse consommation est la moins chère pour un usage léger ; un AMD Ryzen ou Intel Core i avec un iGPU puissant gère mieux un modèle 7B.' } },
        { '@type': 'Question', name: 'Quel est le mini-PC le moins cher qui fait tourner un LLM local ?', acceptedAnswer: { '@type': 'Answer', text: 'Un mini-PC de la série N d\'Intel basse consommation peut faire tourner Home Assistant plus un très petit modèle, bien que plus lentement. Pour un assistant 7B plus vif, montez vers un Ryzen ou Core i avec un iGPU puissant.' } },
        { '@type': 'Question', name: 'Combien coûte l\'installation complète, logiciel inclus ?', acceptedAnswer: { '@type': 'Answer', text: 'Le matériel est le principal coût initial. Home Assistant, Ollama et Frigate sont des logiciels gratuits et open source, et de nombreux modèles locaux sont téléchargeables gratuitement selon leurs propres licences (vérifiez la licence de chaque modèle pour un usage commercial). Les coûts récurrents comprennent l\'électricité et, si vous enregistrez de la vidéo, le stockage. Le matériel va d\'environ 330 $ pour une machine N150 à environ 1 299 $+ pour l\'option la plus puissante équipée d\'un NPU dans ce guide.' } },
        { '@type': 'Question', name: 'Home Assistant Green ou un mini-PC ?', acceptedAnswer: { '@type': 'Answer', text: 'Cela dépend de votre envie d\'IA locale. Home Assistant Green est le boîtier officiel prêt à l\'emploi et suffit pour les seules automatisations. Faire tourner un modèle de langage local via Ollama, la détection d\'objets de Frigate ou Whisper sur ce même appareil dépasse ce pour quoi il est conçu ; pour cela, vous ajouteriez généralement un mini-PC, ou vous feriez tourner ces services sur une machine distincte de votre réseau. Si vous ne voulez que Home Assistant aujourd\'hui mais prévoyez de l\'IA locale plus tard, un mini-PC Intel N150 à partir d\'environ 330 $ évite d\'acheter deux fois.' } },
        { '@type': 'Question', name: 'Existe-t-il des mini-PC avec Home Assistant préinstallé ?', acceptedAnswer: { '@type': 'Answer', text: 'Parfois, mais cela vaut rarement la peine de payer. La voie préinstallée officielle correspond aux appareils Home Assistant du projet lui-même ; sur les mini-PC ordinaires, un système préinstallé n\'est souvent qu\'un supplément pour une étape que vous réalisez vous-même en 15 minutes environ. L\'image de Home Assistant OS s\'écrit sur le disque interne, à l\'aide d\'une clé USB d\'installation ou d\'un système live. Une RAM et un stockage adaptés à votre objectif comptent davantage que la préinstallation.' } },
        { '@type': 'Question', name: 'À quoi faut-il faire attention en achetant un mini-PC pour Home Assistant ?', acceptedAnswer: { '@type': 'Answer', text: 'À quatre points : RAM, stockage, réseau et TDP. Home Assistant seul tourne avec 8 Go ; dès qu\'un modèle de classe 7B doit fonctionner en parallèle, 16 Go constituent le minimum et 32 Go le confort. Un SSD NVMe plutôt que de l\'eMMC évite les goulots d\'étranglement de la base de données. L\'Ethernet 2,5 Gbit aide avec plusieurs caméras. Le TDP détermine la consommation continue et le bruit : 6 W pour la série Intel N contre 45 W et plus pour les machines Ryzen 7/9.' } },
        { '@type': 'Question', name: 'Existe-t-il un mini-PC sans ventilateur pour Home Assistant ?', acceptedAnswer: { '@type': 'Answer', text: 'Les boîtiers entièrement sans ventilateur forment une catégorie à part, généralement plus chère. Les machines N150 économiques de ce guide ne sont pas sans ventilateur, mais restent quasi silencieuses à l\'usage : à 6 W de TDP, le ventilateur est à peine audible au quotidien. Pour une machine placée dans une pièce de vie, c\'est le critère décisif en pratique. Les machines Ryzen 7/9 à 45–70 W sont nettement audibles sous charge IA et conviennent mieux à un local technique.' } },
        { '@type': 'Question', name: 'Quel ordinateur convient pour Home Assistant ?', acceptedAnswer: { '@type': 'Answer', text: 'Mini-PC, ordinateur et PC de bureau désignent ici la même chose : le choix dépend de l\'objectif, pas du format. Pour Home Assistant avec un petit modèle, un mini-PC Intel N150 à partir d\'environ 330 $ suffit. Pour la détection d\'objets Frigate avec un modèle 7B, une machine Ryzen 7/9 avec 32 Go est la bonne classe, par exemple le Beelink SER8 ; sa configuration 24 Go coûtait environ 799 $, et 32 Go coûtent plus cher. Une machine à NPU ne se justifie que si des modèles de langage doivent tourner en permanence sur l\'appareil.' } },
        { '@type': 'Question', name: 'Intel N100 ou N150 pour Home Assistant ?', acceptedAnswer: { '@type': 'Answer', text: 'Les deux suffisent pour Home Assistant. Le N150 est la révision plus récente de la même classe d\'efficacité, avec des fréquences un peu plus élevées ; le TDP d\'environ 6 W ne change pas. Pour les automatisations, les modules complémentaires et un petit modèle, les deux diffèrent peu au quotidien. Ils atteignent la même limite : pour un modèle de classe 7B réactif avec Frigate, cette classe est trop faible.' } },
        { '@type': 'Question', name: 'Un mini-PC convient-il comme serveur d\'IA et de maison connectée sur un réseau domestique ?', acceptedAnswer: { '@type': 'Answer', text: 'Oui, mais pas dans la gamme économique. Une machine Ryzen 7/9 avec 32 Go expose via Ollama un point d\'accès compatible OpenAI sur le réseau domestique, que Home Assistant et d\'autres appareils peuvent partager. Sous charge soutenue, les machines N150 consomment environ 21–32 W et les machines Ryzen nettement plus. Une machine N150 ne sert de serveur d\'IA que pour de très petits modèles.' } },
      ],
    },
  },

  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-04-25',
    theme: 'Decision & Comparison',
    designSkin: 'hub',
    affiliateDisclosure: true,
    title: 'Home Assistant + ローカルAIにおすすめのミニPC（2026）',
    seoTitle: 'Home Assistant向けローカルAIミニPCおすすめ2026',
    intro:
      '2026年、Home Assistant とローカル LLM を一台で動かすのに最適なミニPCは Beelink SER8（Ryzen 7 8845HS、Radeon 780M、24 GB、2026年10月25日時点のBeelink定価で約$799）で、ハブと Frigate、Ollama の 7B モデルを動かします。予算を抑えるなら、Beelink EQ14 や GMKtec G3 Plus といった Intel N150 機（約$330〜360）が Home Assistant と小型モデルを動かします。最も強力なオンデバイスAIと映像処理を求めるなら、GEEKOM A9 Max（Ryzen AI 9 HX 370、約$1,299〜1,599）がさらに一段上です。本購入ガイドは五つの具体的な機種を並べて比較し、用途ごとに明確な推奨を示し、設定上の注意を扱います——VRAM の詳細は local-llms のハードウェアガイドへ相互リンクします。なお本ページの金額は米ドルの米国価格で、日本国内の販売価格は税金・輸入コスト・為替で異なります。国内価格は価格.comで確認してください。',
    metaDescription:
      'Home Assistant 向けおすすめミニPC（2026年）：Beelink SER8でFrigate＋7B、予算重視はIntel N150機、AI重視はGEEKOM A9 Max。',
    heroImage: '/images/best-mini-pc-home-assistant-local-ai-class-comparison-hero-ja.webp',
    twitterDescription:
      'Home Assistant 向けおすすめミニPC（2026年）：Beelink SER8が Frigate＋7B モデルを動かす。予算重視は Intel N150 機（約$330〜360）、オンデバイスAIには GEEKOM A9 Max（約$1,299〜）。5機種比較。',
    readTime: '10分で読める',
    educationalLevel: 'Intermediate',
    audience: 'Home Assistant とローカルAIのためミニPCを選ぶ購入者',
    primaryTerm: 'best mini PC Home Assistant local AI',
    targetKeywords: [
      '最適 ミニpc home assistant ローカルai',
      'ミニpc home assistant llm',
      'home assistant ローカルai ハードウェア',
      'ミニpc ollama home assistant',
      'home assistant ミニpc 2026',
    ],
    leadAnswerBlock:
      '**2026年、Home Assistant とローカル LLM に最適なオールラウンドなミニPCは Beelink SER8（Ryzen 7 8845HS、Radeon 780M、24 GB、2026年10月25日時点のBeelink定価で約$799）です——ハブと Frigate、Ollama の 7B モデルを一台で動かします。** 予算重視やほぼ無音の構成なら、Beelink EQ14 や GMKtec G3 Plus といった Intel N150 機（約$330〜360）が Home Assistant と小型モデルを動かします。最も強力なオンデバイスAIを求めるなら、GEEKOM A9 Max（約$1,299〜1,599）がさらに一段上です。AI のレイテンシのため、生の CPU クロックより RAM と iGPU を優先しましょう。',
    quickAnswerTop: {
      ja: {
        question: '2026年、Home Assistant とローカルAIに最適なミニPCは？',
        answer:
          '多くの人には Beelink SER8（Ryzen 7 8845HS、Radeon 780M、24 GB、2026年10月25日時点のBeelink定価で約$799）が最適です——強力な iGPU が Home Assistant、Frigate、Whisper と並べて Ollama の 7B モデルを動かします。予算重視やほぼ無音の機器なら、Beelink EQ14 や GMKtec G3 Plus といった Intel N150 のミニPC（約$330〜360）が Home Assistant と小型モデルを動かします。最も強力なオンデバイスAIと映像処理を求めるなら、GEEKOM A9 Max（約$1,299〜1,599）のような Ryzen AI のミニPCがさらに一段上です。',
        bullets: [
          'オールラウンド最適：Beelink SER8（Ryzen 7 8845HS、24 GB）2026年10月25日時点のBeelink定価で約$799——HA + Frigate + Ollama の 7B モデル',
          '予算重視／ほぼ無音：Intel N150（Beelink EQ14、GMKtec G3 Plus）米国価格 約$330〜360——HA + 小型モデル',
          'ローカルAI最適：GEEKOM A9 Max（Ryzen AI 9 HX 370）米国価格 約$1,299〜1,599——映像処理に最強の iGPU + NPU',
          'CPU クロックより RAM と高性能な iGPU を優先；RAM が多いほど大きなモデルが載る',
          'VRAM の詳細は local-llms のハードウェアガイドを参照',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '要点まとめ', anchor: 'tldr' },
      { label: 'クイックピック', anchor: 'quick-picks' },
      { label: 'HA + LLM に必要なもの', anchor: 'what-you-need' },
      { label: '5機種比較', anchor: 'mini-pc-picks' },
      { label: '比較', anchor: 'comparison' },
      { label: '適性の早見表', anchor: 'ai-capabilities' },
      { label: 'こんな人に最適…', anchor: 'best-for' },
      { label: '予算対性能', anchor: 'budget-performance' },
      { label: 'どれを買うべきか', anchor: 'which-to-buy' },
      { label: '総コストと消費電力', anchor: 'cost-and-power' },
      { label: '設定の注意', anchor: 'setup-notes' },
      { label: 'よくある質問', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Home Assistant とローカル LLM に最適なミニPCは、潤沢な RAM と高性能な iGPU または NPU を備え、ハブと小型モデルを一台で動かします。' },
      { type: 'plain-terms', content: 'ミニPCは、スマートホーム全体とローカルAIモデルを動かせる小型で低消費電力のコンピューターです。最も重要なのは二つ：RAM（モデルとハブを保持するのに十分）と、高性能なグラフィックチップまたは NPU（AI を反応良く保つため）です。CPU のクロックはそれほど重要ではありません。' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '要点まとめ',
        isTldr: true,
        items: [
          '生の CPU クロックより、RAM と高性能な統合 GPU または NPU を優先する',
          '低消費電力の Intel N150 ミニPC（米国価格 約$330〜360）は Home Assistant と小型モデルを動かす',
          '強力な iGPU を備えた Ryzen 7/9 のミニPC（2026年10月25日時点のBeelink定価で約$799）はハブと並べて 7B モデルを扱う',
          'NPU を備えた Ryzen AI のミニPC（米国価格 約$1,299〜）はオンデバイスAIと映像処理に最強の選択肢',
          '一台のミニPCで Home Assistant、Ollama、Whisper、Frigate を一緒に動かせる',
          'VRAM の詳細はクラスター横断の local-llms ハードウェアガイドを参照',
        ],
      },
      quickPicks: {
        id: 'quick-picks',
        title: 'クイックピック',
        content:
          '**三つの構成でHome Assistant＋ローカルAIのほとんどのニーズをカバーできます。** 予算と動かしたいモデルサイズで選びましょう。',
        items: [
          '**総合最適 — Beelink SER8（24 GB）：** Home Assistant、Frigate、Ollama の 7B モデルを一台で動かします。$799は2026年10月25日時点の24 GB／1 TB構成のBeelink公式定価（米国）で、2026年12月26日には公式ストアにこのモデルの掲載はありませんでした。32 GB構成はより高価なため、最新の掲載価格を確認してください。',
          '**予算最適 — Beelink EQ14 または GMKtec G3 Plus（Intel N150）：** Home Assistant と小型モデル（1〜3B）を米国価格 約$330〜360で動かします。',
          '**ローカルAI最適 — GEEKOM A9 Max（Ryzen AI 9 HX 370）：** オンデバイス映像処理に最強の iGPU と NPU を搭載；構成と販売店により通常米国価格 約$1,299〜1,599です。',
        ],
        affiliateLinks: [
          { label: 'Beelink SER8（Amazon.co.jp）', url: 'https://www.amazon.co.jp/s?k=Beelink+SER8', productName: 'Beelink SER8', productCategory: 'Mini PC' },
          { label: 'EQ14の価格を見る →', url: 'https://www.bee-link.com/products/beelink-eq14-n150', productName: 'Beelink EQ14', productCategory: 'Mini PC' },
          { label: 'Beelink EQ14（Amazon.co.jp）', url: 'https://www.amazon.co.jp/s?k=Beelink+EQ14', productName: 'Beelink EQ14', productCategory: 'Mini PC' },
          { label: 'A9 Maxの価格を見る →', url: 'https://www.geekompc.com/geekom-a9-max-mini-pc/', productName: 'GEEKOM A9 Max', productCategory: 'Mini PC' },
          { label: 'GEEKOM A9 Max（Amazon.co.jp）', url: 'https://www.amazon.co.jp/s?k=GEEKOM+A9+Max', productName: 'GEEKOM A9 Max', productCategory: 'Mini PC' },
          { label: '価格.comで「Beelink SER8」の最安値を確認', url: 'https://kakaku.com/search_results/Beelink%20SER8/', productName: 'Beelink SER8', productCategory: 'Mini PC' },
          { label: '価格.comで「Beelink EQ14」の最安値を確認', url: 'https://kakaku.com/search_results/Beelink%20EQ14/', productName: 'Beelink EQ14', productCategory: 'Mini PC' },
          { label: '価格.comで「GMKtec G3 Plus」の最安値を確認', url: 'https://kakaku.com/search_results/GMKtec%20G3%20Plus/', productName: 'GMKtec G3 Plus', productCategory: 'Mini PC' },
          { label: '価格.comで「Minisforum UM890 Pro」の最安値を確認', url: 'https://kakaku.com/search_results/Minisforum%20UM890%20Pro/', productName: 'Minisforum UM890 Pro', productCategory: 'Mini PC' },
          { label: '価格.comで「GEEKOM A9 Max」の最安値を確認', url: 'https://kakaku.com/search_results/GEEKOM%20A9%20Max/', productName: 'GEEKOM A9 Max', productCategory: 'Mini PC' },
        ],
        note: '価格——公式ストアの米ドル標準価格で、日本国内の価格とは異なる場合があります。EQ14、G3 Plus、UM890 Proは2026年12月26日に確認しました。SER8（8845HS）とA9 Max（HX 370）の数値は2026年10月25日の記録で、2026年12月26日にはBeelink公式ストアにSER8 8845HSの掲載はありませんでした。ミニPCの価格は急速に変動し、サードパーティ販売店の価格（ここでは未確認）は異なる場合があります。購入前に最新の掲載価格を確認してください。価格は地域・販売店により異なります。',
      },
      whatYouNeed: {
        id: 'what-you-need',
        title: '一台で HA + LLM に必要なもの',
        content:
          '**モデルと Home Assistant を保持する十分な RAM と、モデルを反応良く保つ高性能な iGPU または NPU が必要です。** このワークロードでは CPU クロックは二次的です。',
        items: [
          'RAM：欲しいモデルサイズに加え、ハブとアドオンのための十分な余裕。',
          'グラフィック/NPU：高性能な統合 GPU または NPU が LLM と Whisper のレイテンシを下げます。',
          'ストレージ：Frigate も動かすなら録画用の余地を——[ローカルAIセキュリティカメラ](/ja/smart-home/local-ai-security-camera)を参照。',
        ],
      },
      productCards: {
        id: 'mini-pc-picks',
        title: '5機種比較',
        content:
          '**三つのクラスが大半のニーズを満たします：軽い AI には低消費電力の N シリーズ、7B モデルには強力な iGPU 付きの Ryzen/Core i、効率的なオンデバイス AI には NPU 搭載のミニPC。** 以下は、このガイドで扱う五つの具体的な機種がそれぞれ何に向いているかを、公開されている仕様に基づいてまとめたものです——PromptQuorum による独自のテスト結果ではありません。',
        rankedItems: [
          {
            rank: 1,
            name: 'Beelink SER8',
            tagline: 'Home Assistant + 7B モデルに最適な総合選択',
            verdict:
              'Ryzen 7 8845HS と Radeon 780M の iGPU を搭載し、Home Assistant、Frigate、Ollama の 7B クラスモデルを一緒に動かす上で、このガイドで最も強力な一台構成になると見込まれます。ローカル LLM 推論の主な処理を担うのは 780M iGPU であり、NPU ではありません。独立したコミュニティによるベンチマークでは、Radeon 780M 上で量子化された7Bモデル（Q4_K_M）を[VulkanのGPUオフロードを使ったllama.cpp](https://github.com/ggml-org/llama.cpp/discussions/10879)で実行した場合、モデルやコンテキスト長にもよりますが毎秒約8〜18トークンという結果が報告されています——参考にはなりますが、この機種そのものでPromptQuorumが測定した値ではありません。',
            pros: [
              '7B クラスのモデルに向いた強力な内蔵GPU',
              '24 GB の RAM（増設可能）でハブとアドオンの余裕を確保',
              'Home Assistant、Frigate、Whisper を一台でこなせる',
              'この性能クラスとしては待機時消費電力が控えめ（比較表を参照）',
              '信頼性の高い有線接続用に2.5GbEポートを1基搭載',
            ],
            cons: [
              'N150 機より高価',
              'AI 負荷時の消費電力は低電力機より高い',
              'ローカルAI不要でHome Assistantのみなら過剰スペック',
            ],
            affiliateLinks: [
              { label: 'Beelink SER8（Amazon.co.jp）', url: 'https://www.amazon.co.jp/s?k=Beelink+SER8', productName: 'Beelink SER8', productCategory: 'Mini PC' },
            ],
          },
          {
            rank: 2,
            name: 'Beelink EQ14',
            tagline: 'Home Assistant + 小型モデルの予算選択',
            verdict:
              'Intel N150 はスループットではなく効率を重視した6WのTDPチップです——Home Assistant と 1〜3B モデルは無理なく動くと見込まれますが、7B モデルはこのハードウェアクラスでは明らかに遅くなる可能性が高いです。',
            pros: [
              'このガイドで最も低い価格帯',
              '待機時消費電力が非常に低く、24時間稼働機に適する',
              'この電力クラスではほぼ無音動作が一般的',
            ],
            cons: [
              '小型モデルを超える処理では遅い',
              'Ryzenクラスよりも RAM の余裕が少ない',
              '複数カメラでFrigateを追加する予定には向かない',
            ],
            affiliateLinks: [
              { label: '価格を見る →', url: 'https://www.bee-link.com/products/beelink-eq14-n150' },
              { label: 'Beelink EQ14（Amazon.co.jp）', url: 'https://www.amazon.co.jp/s?k=Beelink+EQ14', productName: 'Beelink EQ14', productCategory: 'Mini PC' },
            ],
          },
          {
            rank: 3,
            name: 'GMKtec G3 Plus',
            tagline: 'EQ14 の予算代替機',
            verdict:
              'EQ14 と同じ Intel N150 クラスですが、注目すべき違いとして、ほとんどの構成でRAMが基板に直付けではなくユーザーが交換可能なSO-DIMMとなっています——後からRAMを増設したい場合には確認する価値があります。',
            pros: [
              'EQ14 と同様の価格・性能プロファイル',
              '一部構成でアップグレード可能な RAM（SO-DIMM、最大32 GB）',
              'Frigate 録画用のデュアル M.2 ストレージ拡張',
            ],
            cons: [
              '他の N150 クラス機と同じ AI 性能の上限',
              '在庫状況や正確な構成は販売店により異なる',
            ],
            affiliateLinks: [
              { label: '価格を見る →', url: 'https://www.gmktec.com/products/nucbox-g3-plus-enhanced-performance-mini-pc-with-intel-n150-processor' },
              { label: 'GMKtec G3 Plus（Amazon.co.jp）', url: 'https://www.amazon.co.jp/s?k=GMKtec+G3+Plus', productName: 'GMKtec G3 Plus', productCategory: 'Mini PC' },
            ],
          },
          {
            rank: 4,
            name: 'Minisforum UM890 Pro',
            tagline: 'SER8 の性能重視代替機',
            verdict:
              '最大70WまでTDPを調整可能なRyzen 9 8945HSを中心に構成され、32 GB RAM構成時にはSER8と同等かやや高い持続的AI処理能力が見込まれますが、その分、負荷時の消費電力は高くなります。',
            pros: [
              '負荷時により持続的な性能を発揮する調整可能なTDP',
              'SER8 と同クラスの iGPU',
              'ベアボーン価格設定によりRAM／ストレージを自由に選べる柔軟性',
            ],
            cons: [
              '持続負荷時の消費電力がSER8より高い',
              'ベアボーン機はRAMとストレージを別途購入する必要がある',
              '輸入コストにより最終価格が変動する可能性がある',
            ],
            affiliateLinks: [
              { label: '価格を見る →', url: 'https://store.minisforum.com/products/minisforum-um890pro-mini-pc' },
              { label: 'Minisforum UM890 Pro（Amazon.co.jp）', url: 'https://www.amazon.co.jp/s?k=Minisforum+UM890+Pro', productName: 'Minisforum UM890 Pro', productCategory: 'Mini PC' },
            ],
          },
          {
            rank: 5,
            name: 'GEEKOM A9 Max',
            tagline: 'ローカルAIとオンデバイス映像処理に最適',
            verdict:
              'Ryzen AI 9 HX 370 は強力な Radeon 890M iGPU と専用 NPU を組み合わせています。ローカル LLM 推論では依然として iGPU が大半の処理を担うと見込まれ——NPU の優位性は Frigate の物体検知のような映像処理タスクに現れるものであり、純粋なLLMの処理速度には現れません。',
            pros: [
              'このガイドで最も強力な iGPU（Radeon 890M）',
              'NPU が CPU/GPU の映像検知処理の一部を肩代わり',
              'RAM を 128 GB まで拡張でき、ハブと並べてより大きなモデルを動かせる',
            ],
            cons: [
              'このガイドで大差をつけて最も高価',
              'NPU がローカル LLM チャットを大きく高速化するわけではない——NPUによるLLM性能向上を期待して購入しないこと',
              'ほとんどの Home Assistant 構成が実際に必要とする以上の性能',
            ],
            affiliateLinks: [
              { label: '価格を見る →', url: 'https://www.geekompc.com/geekom-a9-max-mini-pc/' },
              { label: 'GEEKOM A9 Max（Amazon.co.jp）', url: 'https://www.amazon.co.jp/s?k=GEEKOM+A9+Max', productName: 'GEEKOM A9 Max', productCategory: 'Mini PC' },
            ],
          },
        ],
      },
      comparison: {
        id: 'comparison',
        itemHeadings: true,
        title: '比較',
        content:
          '**目標のモデルと予算に合った機種を選びましょう。** 価格、消費電力、接続仕様の数値はおおよそのもので、メーカー公表情報、公式ストアの標準価格、独立系ハードウェアレビューから引用しています——購入前に最新の掲載価格を確認してください。 米ドルは米国の標準価格で、日本国内の価格は価格.comなどで確認してください。',
        columns: ['機種', 'CPU', 'GPU/iGPU', 'RAM（掲載構成／最大）', 'イーサネット', 'ストレージ', '米国公式標準価格（米ドル）', '待機時／通常時消費電力', 'こんな人に最適'],
        rows: [
          { '機種': '[Beelink EQ14](/smart-home/beelink-eq14-local-ai-review)', 'CPU': 'Intel N150', 'GPU/iGPU': 'Intel UHD（内蔵）', 'RAM（掲載構成／最大）': '16 GB／最大16 GB（SO-DIMM 1基）', 'イーサネット': '2.5GbE×2', 'ストレージ': 'M.2 NVMe SSD×2', '米国公式標準価格（米ドル）': '約$359', '待機時／通常時消費電力': '待機時約8〜10W、負荷時約21〜32W', 'こんな人に最適': 'HA + 小型モデル' },
          { '機種': '[GMKtec G3 Plus](/smart-home/gmktec-g3-plus-local-ai-review)', 'CPU': 'Intel N150', 'GPU/iGPU': 'Intel UHD（内蔵）', 'RAM（掲載構成／最大）': '16 GB／公式16 GB、32 GBまで報告例あり（SO-DIMM 1基）', 'イーサネット': '2.5GbE×1', 'ストレージ': 'M.2×2（2280 NVMe最大4TB＋2242 SATA最大2TB）', '米国公式標準価格（米ドル）': '約$329.99', '待機時／通常時消費電力': '待機時約9〜14W、負荷時約21〜32W', 'こんな人に最適': 'HA + 小型モデル、予算の柔軟性' },
          { '機種': '[Beelink SER8](/smart-home/beelink-ser8-local-ai-review)', 'CPU': 'Ryzen 7 8845HS', 'GPU/iGPU': 'Radeon 780M', 'RAM（掲載構成／最大）': '24 GB／最大256 GB（DDR5 SO-DIMM×2）', 'イーサネット': '2.5GbE×1', 'ストレージ': 'M.2 PCIe 4.0×2（合計最大8TB）', '米国公式標準価格（米ドル）': '約$799（24GB/1TB）', '待機時／通常時消費電力': '待機時約7〜10W、持続的AI負荷時約45W以上', 'こんな人に最適': 'HA + Frigate + 7B モデル' },
          { '機種': '[Minisforum UM890 Pro](/smart-home/minisforum-um890-pro-local-ai-review)', 'CPU': 'Ryzen 9 8945HS', 'GPU/iGPU': 'SER8 と同クラス', 'RAM（掲載構成／最大）': '32 GB／最大96 GB（DDR5 SO-DIMM×2）', 'イーサネット': '2.5GbE×2', 'ストレージ': 'M.2 NVMe×2＋外部拡張用OCuLink', '米国公式標準価格（米ドル）': '約$1,039（32GB/1TB）／約$479（ベアボーン）', '待機時／通常時消費電力': '待機時約7〜9W、持続負荷時約54〜90W', 'こんな人に最適': 'SER8に類似、より構成の自由度が高い' },
          { '機種': '[GEEKOM A9 Max](/smart-home/geekom-a9-max-local-ai-review)', 'CPU': 'Ryzen AI 9 HX 370', 'GPU/iGPU': 'Radeon 890M + NPU', 'RAM（掲載構成／最大）': '32 GB／最大128 GB（DDR5 SO-DIMM×2）', 'イーサネット': '2.5GbE×2', 'ストレージ': 'M.2 NVMe SSD×2', '米国公式標準価格（米ドル）': '約$1,299〜1,599 (HX 370)', '待機時／通常時消費電力': '待機時約7〜9W、通常使用時約20〜34W', 'こんな人に最適': '最強のオンデバイスAI + 映像処理' },
        ],
        items: [
          '上記の A9 Max の価格は Ryzen AI 9 HX 370 搭載モデルのものです。GEEKOM は Ryzen AI 9 HX 470 を搭載した2026年版も、より高い価格で販売しています。[Notebookcheck](https://www.notebookcheck.net/Geekom-releases-A9-Max-2026-globally-with-new-AMD-processor-and-launch-discounts.1295757.0.html) は2026年5月13日付で、米国の発売価格が$1,799（32 GB／2 TB）、希望小売価格が$2,299と報じています。購入前に最新の掲載価格をご確認ください。',
          'VRAM と量子化の詳細は、クラスター横断で[ローカルLLMに最適なミニPC](/ja/local-llms/best-mini-pcs-local-llm)を参照。',
          'ネットワークに関する注記：ここに挙げた機種はすべて2.5GbEポートを少なくとも1基備えており、EQ14、Minisforum UM890 Pro、GEEKOM A9 Maxは2基備えています——Home Assistantとカメラのストリームを併用する場合、有線2.5GbE接続によりネットワークがボトルネックになる可能性を減らせます。',
        ],
        image: '/images/best-mini-pc-home-assistant-local-ai-class-comparison-hero-ja.webp',
        imageCaption: 'Home Assistant AI向けミニPCクラス -- RAM目安とできること',
      },
      aiCapabilities: {
        id: 'ai-capabilities',
        title: '適性の早見表',
        content:
          '**下記の評価は、各機種の公開仕様とコンポーネントクラスに基づく予測適性であり、PromptQuorum がこれらの機種そのものを独自に測定したベンチマークではありません——設定の目安として活用してください。保証ではありません。** ★★★★★ = 非常に適している、★★☆☆☆ = 使用可能だが限定的。',
        columns: ['ミニPC', 'ローカルAI（7B+）', 'Frigate（カメラ）', '静音性', '価格帯'],
        rows: [
          { 'ミニPC': '[Beelink SER8](/smart-home/beelink-ser8-local-ai-review)', 'ローカルAI（7B+）': '★★★★☆', 'Frigate（カメラ）': '★★★★☆', '静音性': '静か（小型ファン）', '価格帯': '$$$' },
          { 'ミニPC': '[Beelink EQ14](/smart-home/beelink-eq14-local-ai-review)', 'ローカルAI（7B+）': '★★☆☆☆', 'Frigate（カメラ）': '★★★☆☆', '静音性': 'ほぼ無音', '価格帯': '$' },
          { 'ミニPC': '[GMKtec G3 Plus](/smart-home/gmktec-g3-plus-local-ai-review)', 'ローカルAI（7B+）': '★★☆☆☆', 'Frigate（カメラ）': '★★★☆☆', '静音性': 'ほぼ無音', '価格帯': '$' },
          { 'ミニPC': '[Minisforum UM890 Pro](/smart-home/minisforum-um890-pro-local-ai-review)', 'ローカルAI（7B+）': '★★★★☆', 'Frigate（カメラ）': '★★★★☆', '静音性': '静か〜中程度（負荷時は上昇）', '価格帯': '$$$' },
          { 'ミニPC': '[GEEKOM A9 Max](/smart-home/geekom-a9-max-local-ai-review)', 'ローカルAI（7B+）': '★★★★★', 'Frigate（カメラ）': '★★★★★', '静音性': '静か〜中程度', '価格帯': '$$$$' },
        ],
        note: 'Frigateのカメラ台数の目安（Frigate自身の計画ドキュメントに基づくもので、PromptQuorumのテストではありません）：CPUのみによる検知は機種を問わず1〜2台のカメラを超えると苦しくなります——Frigateのドキュメントでは、軽度・非頻繁な用途を超える場合、ハードウェアアクセラレーテッド検知（iGPU、Coral USBアクセラレータ、またはOpenVINO対応NPU経由）を推奨しています。大まかな目安として：N150クラスの機種はGPU/Coral支援検知でカメラ数台（2〜4台）まで無理なく対応でき、GPUアクセラレーテッド検知を使うRyzen 780M/890Mクラスの機種は、専用NVRハードウェアを検討すべき段階に至る前に、中規模のカメラ台数（おおよそ6〜10台）を妥当に処理できます。実際のカメラ台数、解像度、フレームレートについてはFrigateの計画ガイドで確認してください。',
      },
      decisionFilters: {
        id: 'best-for',
        title: 'こんな人に最適…',
        items: [
          '**予算は米国価格 約$330〜360：** Intel N150機（Beelink EQ14 または GMKtec G3 Plus）で Home Assistant と小型モデルをカバー。',
          '**7B モデルと Frigate を両方使いたい：** 強力な iGPU を備えた Ryzen 7/9 のミニPC——Beelink SER8 または Minisforum UM890 Pro にステップアップ。',
          '**静かで低消費電力の24時間稼働機を求め、大型モデルは不要：** N150 機は待機時消費電力が最も低く、しばしばほぼ無音です。',
          '**最も強力なオンデバイスAIと映像処理を求める：** GEEKOM A9 Max の強力な iGPU と NPU の組み合わせが最も高性能な選択肢ですが、価格も最も高くなります。',
        ],
      },
      budgetPerformance: {
        id: 'budget-performance',
        title: '予算対性能',
        content:
          '**目標モデルを許容できるレイテンシで動かせる最も安い機器を買いましょう——たいていは 7B モデル向けに強力な iGPU を備えた Ryzen/Core i のミニPC。** 使わない CPU や NPU の性能に払いすぎないように——用途別の直接的な推奨は下記の[どれを買うべきか](#which-to-buy)を参照。',
        items: [
          '予算重視：HA と極小モデル向けの低消費電力 N150 機。',
          'バランス：7B モデル向けに強力な iGPU を備えた Ryzen 7/9 のミニPC。',
          'より広いハードウェアの判断（Pi 対 ミニPC 対 NAS）は[ローカルスマートホームに最適なハードウェア](/ja/smart-home/best-hardware-for-local-smart-home)を参照。',
        ],
        image: '/images/best-mini-pc-home-assistant-local-ai-pick-guide-hero-ja.webp',
        imageCaption: '予算対性能の選び方 -- モデルに合った最も安価なボックスを購入',
      },
      whichToBuy: {
        id: 'which-to-buy',
        title: 'どれを買うべきか',
        content:
          '**入手可能な最も高性能な機種を買うのではなく、実際のワークロードに合った機種を選びましょう。** 日本で購入する場合は、Amazon.co.jp と価格.com（価格比較）で価格を確認し、ドスパラ、ツクモ、ヨドバシ、ソフマップなどの大手電子機器販売店でも在庫と価格を確認してください。下のリンクから、価格.comの最新の最安値を直接確認できます。本ページの米ドル価格は米国の標準価格のため、国内の販売価格は為替・税金・輸入コストで変わります。海外から直接輸入する場合はPSEマーク（電源）、技適（Wi-Fi/Bluetooth）、国内保証・サポートの有無を購入前に確認してください。中古を検討する場合は、メルカリ、ヤフオク!、じゃんぱらなどで状態と保証を確認してください。',
        items: [
          'Home Assistant のみが目的なら：Beelink EQ14 または GMKtec G3 Plus を購入。',
          'Home Assistant とローカル 7B モデルを一台でこなしたいなら：Beelink SER8（24 GB構成）を購入。',
          'ローカルAI性能を優先し予算が許すなら：GEEKOM A9 Max または Minisforum UM890 Pro にステップアップ。',
          '複数カメラで Frigate を運用するなら：CPUの生の速度よりも録画用のRAMとストレージを優先——ストレージ計画は[ローカルAIセキュリティカメラ](/ja/smart-home/local-ai-security-camera)を参照。',
        ],
        callouts: [
          { type: 'warning', text: 'Home Assistant といくつかの自動化だけが目的なら、SER8や同程度の価格帯の機種は避けましょう——N150機のほうがはるかに安く、その用途には十分です。' },
          { type: 'warning', text: '反応の良い7Bクラスモデル、Whisper、Frigateを同時に動かすのが目的なら、N150機は避けましょう——その組み合わせの負荷では動作が遅く感じられると見込まれます。' },
          { type: 'warning', text: 'NPUがローカルLLMチャットを高速化してくれると期待してGEEKOM A9 Maxを購入しないでください——その処理の大部分はiGPUが担い、NPUの効果は主にFrigateのような映像処理タスクに現れます。' },
        ],
      },
      costAndPower: {
        id: 'cost-and-power',
        title: '総コストと消費電力',
        content:
          '**主な初期費用はハードウェアです。基本となるソフトウェアスタックは無料です。** Home Assistant、Ollama、Frigateは無料のオープンソースソフトウェアで、多くのローカルモデルも各モデル自身のライセンスのもとで無料でダウンロードできます。ミニPCが予算の中心となり、ランニングコストは電気代と録画用ストレージです。',
        items: [
          '**クラス別ハードウェアコスト：** 予算重視のN150機は米国価格 約$330〜360；バランス型のRyzen 7/9機は約$799（公式ストア24 GB／1 TB、2026年10月25日）；最上位のNPU機は約$1,299〜1,599。',
          '**24時間稼働機の消費電力：** このガイドの5機種すべてで待機時消費電力はおおむね同程度（約7〜14W）ですが、持続的なAI推論負荷はより大きく異なります——N150機は負荷時の消費電力が明らかに少なく（約21〜32W）、7Bモデルを動かすRyzen 7/9機（約45W以上）と比較されます。24時間稼働する機器の場合、この差はピーク時のベンチマーク性能よりも1年間で大きく積み重なります。',
          'メーカー公表のTDP値が上限を定めます（N150：6W；8845HS/8945HS：45W、一部の基板では最大70Wまで調整可；HX 370：15〜54W調整可）——実際の消費電力はワークロードとBIOSの電源モード設定によって変わります。',
        ],
      },
      setupNotes: {
        id: 'setup-notes',
        title: '設定の注意',
        content:
          '**Home Assistant OS かコンテナを動かし、Ollama をインストールし、推論に iGPU/NPU が使われていることを確認しましょう。** 信頼性のため、機器は有線でネットワークにつなぎます。',
        items: [
          'Home Assistant をインストール——[入門](/ja/smart-home/home-assistant-getting-started)を参照。',
          'Ollama をインストールし、小型モデルをプル——[Ollama のインストール方法](/ja/local-llms/how-to-install-ollama)を参照。',
          'Ollama を Home Assistant に配線——[Ollama 統合ガイド](/ja/smart-home/home-assistant-ollama-integration)を参照。',
        ],
        note: '推奨ソフトウェアスタック：単一用途の機器であれば、Home Assistant OS（HAOS）を直接インストールするのが最もシンプルな方法です——独自のアップデートとアドオンを最小限の手間で管理できます。Frigate、Ollama、Home Assistantを一台の機器上で個別に更新可能なサービスとして運用したい場合や、後から他のセルフホスト型アプリを追加する予定がある場合は、HAOSを専用VMに、Frigate/OllamaをコンテナにまとめたProxmox（または類似のハイパーバイザー）層を用いると、設定に手間はかかりますがより柔軟になります。Ollamaに関して具体的には：量子化されたモデルをダウンロードし（RAMが限られた機器にはQ4_K_Mが妥当な既定値です）、GPUオフロードが有効になっているか確認してください——AMDのiGPUでは通常、VulkanまたはROCmバックエンドが使用されているかを意味し、そうでない場合ははるかに遅いCPUのみの推論にフォールバックしてしまいます。',
      },
      faqSection: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          { q: '一台のミニPCで Home Assistant とローカル LLM の両方をこなせますか？', a: 'はい。十分な RAM と高性能な統合 GPU または NPU を備えたミニPCは、Home Assistant と小型のローカル LLM を一緒に動かし、Whisper と Frigate を加えられます。この一台アプローチは、ローカルAIのスマートホームを得る最もシンプルな方法です。' },
          { q: 'RAM はどれくらい必要ですか？', a: '目標モデルに加え、Home Assistant と各アドオンを保持できるだけ必要です。小型モデルは控えめな RAM で済み、7B モデルをハブと並べて快適に動かすには潤沢な RAM が役立ちます。動かす予定の最大のモデルに RAM を合わせましょう。' },
          { q: 'Home Assistant のミニPCは Intel と AMD のどちら？', a: 'どちらも動きます。低消費電力の Intel N シリーズ機は軽い用途に最も安く、強力な統合 GPU を備えた AMD Ryzen または Intel Core i のミニPCは 7B モデルをより良く扱います。欲しいモデルサイズとレイテンシで選びましょう。' },
          { q: 'ローカル LLM を動かせる最も安いミニPCは？', a: '低消費電力の Intel N シリーズのミニPCが、Home Assistant と非常に小さなモデルを動かせる最も安い機種ですが、応答は遅めです。よりキビキビした 7B クラスのアシスタントには、強力な iGPU を備えた Ryzen または Core i のミニPCへ上げましょう。' },
          { q: 'ソフトウェアを含めた全体のセットアップ費用はどのくらいですか？', a: '主な初期費用はハードウェアです。Home Assistant、Ollama、Frigateは無料のオープンソースソフトウェアで、多くのローカルモデルも各モデル自身のライセンスのもとで無料でダウンロードできます(商用利用については各モデルのライセンスをご確認ください)。ランニングコストには電気代があり、映像を録画する場合はストレージも必要です。ハードウェアの価格は、N150搭載機の米国価格 約$330から、このガイドで最も高性能なNPU搭載モデルの約$1,299以上までです。' },
          { q: 'Home Assistant Green とミニPCのどちらを選ぶべきですか？', a: 'ローカルAIを使いたいかどうかによります。Home Assistant Greenは公式のプラグアンドプレイ機器で、オートメーションだけなら十分です。同じ機器でOllama経由のローカル言語モデル、Frigateの物体検出、Whisperを動かすことは、設計の想定外です。その場合は通常、ミニPCを追加するか、それらのサービスをネットワーク上の別のマシンで動かします。今はHome Assistantだけを使い、将来ローカルAIを導入する予定がある場合は、米国価格 約$330からのIntel N150搭載ミニPCを選べば、買い直しを避けられます。' },
          { q: 'Home Assistant がプリインストールされたミニPCはありますか？', a: 'まれにありますが、お金を払う価値があることは少ないです。公式のプリインストール機は、プロジェクト自身の Home Assistant 機器です。一般的なミニPCでのプリインストールは、約15分で自分でできる作業への上乗せ料金になりがちです。USB インストーラーやライブシステムを使い、Home Assistant OS のイメージを内蔵ドライブに書き込みます。プリインストールの有無より、目的に合った RAM とストレージのほうが重要です。' },
          { q: 'Home Assistant 用のミニPCを買うときは何を見ればよいですか？', a: 'RAM、ストレージ、ネットワーク、TDP の四点です。Home Assistant 単体なら 8 GB で動きますが、7B クラスのモデルを並行して動かすなら 16 GB が下限で、32 GB なら余裕があります。eMMC ではなく NVMe SSD を選ぶと、データベースのボトルネックを避けられます。複数のカメラを使うなら 2.5 Gbit Ethernet が役立ちます。TDP は常時の消費電力と騒音を左右し、Intel N シリーズの 6 W に対して、Ryzen 7/9 機は 45 W 以上です。' },
          { q: 'Home Assistant 用のファンレスミニPCはありますか？', a: '完全ファンレスの筐体は別カテゴリで、価格は高めが一般的です。このガイドの低価格な N150 機はファンレスではありませんが、TDP 6 W なのでファンの音は日常ではほとんど気にならず、静かに使えます。リビングなどに置くなら、実際にはこの点が決め手になります。45〜70 W の Ryzen 7/9 機は、AI の負荷時にははっきり聞こえるため、ユーティリティルームなどに置くのが向いています。' },
          { q: 'Home Assistant にはどんなコンピューターが向いていますか？', a: 'ここではミニPC、コンピューター、デスクトップは同じ意味で、選ぶ基準は形状ではなく目的です。Home Assistant と小型モデルなら、米国価格 約$330からの Intel N150 ミニPCで足ります。Frigate の物体検知と 7B モデルを併用するなら、32 GB を備えた Ryzen 7/9 機が適したクラスで、例として Beelink SER8 があります。24 GB 構成は約$799で、32 GB はより高価です。NPU 搭載機が見合うのは、言語モデルを常にデバイス上で動かしたい場合だけです。' },
          { q: 'Home Assistant には Intel N100 と N150 のどちらがよいですか？', a: 'どちらも Home Assistant には十分です。N150 は同じ省電力クラスの新しいリビジョンで、クロックがやや高く、約 6 W の TDP は変わりません。自動化、アドオン、小型モデルの用途では、日常的な差はほとんどありません。どちらにも共通の限界があり、7B クラスのモデルを Frigate と並行して快適に動かすには、このクラスでは力不足です。' },
          { q: 'ミニPCは家庭内ネットワークのAI・スマートホームサーバーとして使えますか？', a: '使えますが、低価格クラスでは難しいです。32 GB を備えた Ryzen 7/9 機は、Ollama を通じて OpenAI 互換のエンドポイントを家庭内ネットワークに公開でき、Home Assistant などの機器と共有できます。高負荷が続く場合の消費電力は、N150 機で約 21〜32 W、Ryzen 機ではそれを明らかに上回ります。N150 機をAIサーバーとして使えるのは、ごく小さなモデルに限られます。' },
          { q: '日本でミニPCを買うならどこで確認すればよいですか？ 保証はどうなりますか？', a: '国内で買う場合は、Amazon.co.jp、価格.com、ドスパラ、ツクモ、ヨドバシ、ソフマップなどで価格と在庫を確認してください。保証は販売店やメーカーの国内サポートの有無で変わるため、購入前に保証期間と修理の受け付け方法を確認しましょう。海外から直接輸入する場合は、国内でサポートを受けられるかを事前に確認してください。' },
          { q: '海外モデルのミニPCは日本の電源（100V）でそのまま使えますか？', a: '製品付属の電源アダプターの定格入力電圧の表示を、購入前に確認してください。国内向けの販売ページや仕様欄に対応電圧が書かれているかも確認しましょう。海外から直接輸入する場合は、PSEマーク（電源）や技適（Wi-Fi/Bluetooth）の有無も、購入前にあわせて確認してください。' },
          { q: 'ミニPCの日本での価格はどこで比較できますか？', a: '価格.comで機種名を検索すると、複数の販売店の価格を並べて確認できます。Amazon.co.jp や大手電子機器販売店の販売ページも、あわせて確認してください。本ページの米ドル価格は米国の標準価格のため、国内の販売価格とは別に見る必要があります。' },
        ],
      },
      unitReviews: {
        id: 'unit-reviews',
        title: '各ミニPCの詳細情報',
        content:
          '**以下の各ミニPCには、構成・互換性・購入時の検討事項をまとめた専用ページがあります。**',
        items: [
          '[Beelink SER8 — 詳細情報](/smart-home/beelink-ser8-local-ai-review)',
          '[GEEKOM A9 Max — 詳細情報](/smart-home/geekom-a9-max-local-ai-review)',
          '[Minisforum UM890 Pro — 詳細情報](/smart-home/minisforum-um890-pro-local-ai-review)',
          '[Beelink EQ14 — 詳細情報](/smart-home/beelink-eq14-local-ai-review)',
          '[GMKtec G3 Plus — 詳細情報](/smart-home/gmktec-g3-plus-local-ai-review)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[ローカルスマートホームに最適なハードウェア](/ja/smart-home/best-hardware-for-local-smart-home) — Pi 対 ミニPC 対 NAS 対 サーバー',
          '[ローカルLLMでスマートホームを動かす](/ja/smart-home/local-llm-smart-home-complete-guide) — 機器が何を動かすか',
          '[Ollama を Home Assistant に接続する](/ja/smart-home/home-assistant-ollama-integration) — モデルを組み込む',
          '[ローカルLLMに最適なミニPC](/ja/local-llms/best-mini-pcs-local-llm) — クラスター横断：VRAM とハードウェアの詳細',
          '[ローカルAIセキュリティカメラ](/ja/smart-home/local-ai-security-camera) — Frigate向けのストレージとカメラ台数の計画',
          '[Home Assistantでクラウドなしのバルコニー太陽光発電](/ja/balcony-solar/home-assistant-balcony-solar-no-cloud) — 同じ機器でローカルに太陽光出力を監視',
          '[NVIDIA Jetson Orin Nanoでスマートホームaiを実現：レビュー（2026年）](/ja/smart-home/nvidia-jetson-orin-nano-smart-home-review) — ミニPCに代わるGPU搭載機',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Home Assistant + ローカルAIにおすすめのミニPC（2026）',
      description: 'Home Assistant 向けおすすめミニPC（2026年）：Beelink SER8でFrigate＋7B、予算重視はIntel N150機、AI重視はGEEKOM A9 Max。',
      url: 'https://www.promptquorum.com/ja/smart-home/best-mini-pc-home-assistant-local-ai',
      inLanguage: 'ja',
      author: { '@type': 'Organization', name: 'PromptQuorum' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-13',
      about: [{ '@type': 'Thing', name: 'ミニPC' }, { '@type': 'Thing', name: 'Home Assistant' }, { '@type': 'Thing', name: 'ローカルLLM' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'ja',
      mainEntity: [
        { '@type': 'Question', name: '一台のミニPCで Home Assistant とローカル LLM の両方をこなせますか？', acceptedAnswer: { '@type': 'Answer', text: 'はい。十分な RAM と高性能な統合 GPU または NPU を備えたミニPCは、Home Assistant と小型のローカル LLM を一緒に動かし、Whisper と Frigate を加えられます。' } },
        { '@type': 'Question', name: 'RAM はどれくらい必要ですか？', acceptedAnswer: { '@type': 'Answer', text: '目標モデルに加え、Home Assistant とアドオンを保持できるだけ必要です。小型モデルは控えめな RAM で済み、7B モデルを快適に動かすには潤沢な RAM が役立ちます。' } },
        { '@type': 'Question', name: 'Home Assistant のミニPCは Intel と AMD のどちら？', acceptedAnswer: { '@type': 'Answer', text: 'どちらも動きます。低消費電力の Intel N シリーズ機は軽い用途に最も安く、強力な iGPU を備えた AMD Ryzen または Intel Core i は 7B モデルをより良く扱います。' } },
        { '@type': 'Question', name: 'ローカル LLM を動かせる最も安いミニPCは？', acceptedAnswer: { '@type': 'Answer', text: '低消費電力の Intel N シリーズのミニPCが、Home Assistant と非常に小さなモデルを動かせる最も安い機種ですが遅めです。よりキビキビした 7B には強力な iGPU の Ryzen か Core i へ。' } },
        { '@type': 'Question', name: 'ソフトウェアを含めた全体のセットアップ費用はどのくらいですか？', acceptedAnswer: { '@type': 'Answer', text: '主な初期費用はハードウェアです。Home Assistant、Ollama、Frigateは無料のオープンソースソフトウェアで、多くのローカルモデルも各モデル自身のライセンスのもとで無料でダウンロードできます(商用利用については各モデルのライセンスをご確認ください)。ランニングコストには電気代があり、映像を録画する場合はストレージも必要です。ハードウェアの価格は、N150搭載機の米国価格 約$330から、このガイドで最も高性能なNPU搭載モデルの約$1,299以上までです。' } },
        { '@type': 'Question', name: 'Home Assistant Green とミニPCのどちらを選ぶべきですか？', acceptedAnswer: { '@type': 'Answer', text: 'ローカルAIを使いたいかどうかによります。Home Assistant Greenは公式のプラグアンドプレイ機器で、オートメーションだけなら十分です。同じ機器でOllama経由のローカル言語モデル、Frigateの物体検出、Whisperを動かすことは、設計の想定外です。その場合は通常、ミニPCを追加するか、それらのサービスをネットワーク上の別のマシンで動かします。今はHome Assistantだけを使い、将来ローカルAIを導入する予定がある場合は、米国価格 約$330からのIntel N150搭載ミニPCを選べば、買い直しを避けられます。' } },
        { '@type': 'Question', name: 'Home Assistant がプリインストールされたミニPCはありますか？', acceptedAnswer: { '@type': 'Answer', text: 'まれにありますが、お金を払う価値があることは少ないです。公式のプリインストール機は、プロジェクト自身の Home Assistant 機器です。一般的なミニPCでのプリインストールは、約15分で自分でできる作業への上乗せ料金になりがちです。USB インストーラーやライブシステムを使い、Home Assistant OS のイメージを内蔵ドライブに書き込みます。プリインストールの有無より、目的に合った RAM とストレージのほうが重要です。' } },
        { '@type': 'Question', name: 'Home Assistant 用のミニPCを買うときは何を見ればよいですか？', acceptedAnswer: { '@type': 'Answer', text: 'RAM、ストレージ、ネットワーク、TDP の四点です。Home Assistant 単体なら 8 GB で動きますが、7B クラスのモデルを並行して動かすなら 16 GB が下限で、32 GB なら余裕があります。eMMC ではなく NVMe SSD を選ぶと、データベースのボトルネックを避けられます。複数のカメラを使うなら 2.5 Gbit Ethernet が役立ちます。TDP は常時の消費電力と騒音を左右し、Intel N シリーズの 6 W に対して、Ryzen 7/9 機は 45 W 以上です。' } },
        { '@type': 'Question', name: 'Home Assistant 用のファンレスミニPCはありますか？', acceptedAnswer: { '@type': 'Answer', text: '完全ファンレスの筐体は別カテゴリで、価格は高めが一般的です。このガイドの低価格な N150 機はファンレスではありませんが、TDP 6 W なのでファンの音は日常ではほとんど気にならず、静かに使えます。リビングなどに置くなら、実際にはこの点が決め手になります。45〜70 W の Ryzen 7/9 機は、AI の負荷時にははっきり聞こえるため、ユーティリティルームなどに置くのが向いています。' } },
        { '@type': 'Question', name: 'Home Assistant にはどんなコンピューターが向いていますか？', acceptedAnswer: { '@type': 'Answer', text: 'ここではミニPC、コンピューター、デスクトップは同じ意味で、選ぶ基準は形状ではなく目的です。Home Assistant と小型モデルなら、米国価格 約$330からの Intel N150 ミニPCで足ります。Frigate の物体検知と 7B モデルを併用するなら、32 GB を備えた Ryzen 7/9 機が適したクラスで、例として Beelink SER8 があります。24 GB 構成は約$799で、32 GB はより高価です。NPU 搭載機が見合うのは、言語モデルを常にデバイス上で動かしたい場合だけです。' } },
        { '@type': 'Question', name: 'Home Assistant には Intel N100 と N150 のどちらがよいですか？', acceptedAnswer: { '@type': 'Answer', text: 'どちらも Home Assistant には十分です。N150 は同じ省電力クラスの新しいリビジョンで、クロックがやや高く、約 6 W の TDP は変わりません。自動化、アドオン、小型モデルの用途では、日常的な差はほとんどありません。どちらにも共通の限界があり、7B クラスのモデルを Frigate と並行して快適に動かすには、このクラスでは力不足です。' } },
        { '@type': 'Question', name: 'ミニPCは家庭内ネットワークのAI・スマートホームサーバーとして使えますか？', acceptedAnswer: { '@type': 'Answer', text: '使えますが、低価格クラスでは難しいです。32 GB を備えた Ryzen 7/9 機は、Ollama を通じて OpenAI 互換のエンドポイントを家庭内ネットワークに公開でき、Home Assistant などの機器と共有できます。高負荷が続く場合の消費電力は、N150 機で約 21〜32 W、Ryzen 機ではそれを明らかに上回ります。N150 機をAIサーバーとして使えるのは、ごく小さなモデルに限られます。' } },
        { '@type': 'Question', name: '日本でミニPCを買うならどこで確認すればよいですか？ 保証はどうなりますか？', acceptedAnswer: { '@type': 'Answer', text: '国内で買う場合は、Amazon.co.jp、価格.com、ドスパラ、ツクモ、ヨドバシ、ソフマップなどで価格と在庫を確認してください。保証は販売店やメーカーの国内サポートの有無で変わるため、購入前に保証期間と修理の受け付け方法を確認しましょう。海外から直接輸入する場合は、国内でサポートを受けられるかを事前に確認してください。' } },
        { '@type': 'Question', name: '海外モデルのミニPCは日本の電源（100V）でそのまま使えますか？', acceptedAnswer: { '@type': 'Answer', text: '製品付属の電源アダプターの定格入力電圧の表示を、購入前に確認してください。国内向けの販売ページや仕様欄に対応電圧が書かれているかも確認しましょう。海外から直接輸入する場合は、PSEマーク（電源）や技適（Wi-Fi/Bluetooth）の有無も、購入前にあわせて確認してください。' } },
        { '@type': 'Question', name: 'ミニPCの日本での価格はどこで比較できますか？', acceptedAnswer: { '@type': 'Answer', text: '価格.comで機種名を検索すると、複数の販売店の価格を並べて確認できます。Amazon.co.jp や大手電子機器販売店の販売ページも、あわせて確認してください。本ページの米ドル価格は米国の標準価格のため、国内の販売価格とは別に見る必要があります。' } },
      ],
    },
  },

  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-04-25',
    theme: 'Decision & Comparison',
    designSkin: 'hub',
    affiliateDisclosure: true,
    title: 'Melhores Mini PCs para Home Assistant + IA Local (2026)',
    seoTitle: 'Melhor Mini PC para Home Assistant + IA Local em 2026',
    intro:
      'O melhor mini PC para rodar o Home Assistant mais um LLM local em uma só máquina em 2026 é o Beelink SER8 (Ryzen 7 8845HS, Radeon 780M, 24 GB), cerca de US$799 (preço de tabela da Beelink em 25 de outubro de 2026), que roda o hub, o Frigate e um modelo 7B via Ollama. Com orçamento apertado, uma máquina Intel N150 como o Beelink EQ14 ou o GMKtec G3 Plus (cerca de US$330–360) roda o Home Assistant e um modelo pequeno. Para a IA embarcada e a visão mais potentes, o GEEKOM A9 Max (Ryzen AI 9 HX 370, cerca de US$1.299–1.599) sobe mais um nível. Este guia de compra compara as cinco máquinas concretas lado a lado, dá uma recomendação direta para cada caso de uso e cobre notas de configuração — com link cruzado para o guia de hardware do local-llms para a profundidade de VRAM.',
    metaDescription:
      'Melhor mini PC para Home Assistant 2026: Beelink SER8, máquinas N150 (~US$330–360) econômicas e GEEKOM A9 Max para IA.',
    heroImage: '/images/best-mini-pc-home-assistant-local-ai-class-comparison-hero-pt.webp',
    twitterDescription:
      'Melhor mini PC para Home Assistant 2026: o Beelink SER8 roda Frigate + um modelo 7B no Ollama; máquinas Intel N150 acessíveis (~US$330–360); GEEKOM A9 Max (~US$1.299+) para IA embarcada. 5 máquinas comparadas.',
    readTime: '10 min de leitura',
    educationalLevel: 'Intermediate',
    audience: 'Compradores escolhendo um mini PC para Home Assistant e IA local',
    primaryTerm: 'best mini PC Home Assistant local AI',
    targetKeywords: [
      'melhor mini pc home assistant ia local',
      'mini pc home assistant llm',
      'home assistant ia local hardware',
      'mini pc ollama home assistant',
      'home assistant mini pc 2026',
    ],
    leadAnswerBlock:
      '**O melhor mini PC completo para o Home Assistant mais um LLM local em 2026 é o Beelink SER8 (Ryzen 7 8845HS, Radeon 780M, 24 GB), cerca de US$799 (preço de tabela da Beelink em 25 de outubro de 2026) — ele roda o hub, o Frigate e um modelo 7B no Ollama em uma só máquina.** Para uma configuração econômica ou quase silenciosa, uma máquina Intel N150 como o Beelink EQ14 ou o GMKtec G3 Plus (cerca de US$330–360) roda o Home Assistant e um modelo pequeno. Para a IA embarcada mais potente, o GEEKOM A9 Max (cerca de US$1.299–1.599) sobe mais um nível. Os preços no Brasil podem variar bastante devido a impostos de importação. Priorize a RAM e a iGPU sobre a frequência bruta da CPU para a latência da IA.',
    quickAnswerTop: {
      pt: {
        question: 'Qual mini PC é melhor para Home Assistant e IA local em 2026?',
        answer:
          'Para a maioria, o Beelink SER8 (Ryzen 7 8845HS, Radeon 780M, 24 GB, ~US$799, preço de tabela da Beelink em 25 de outubro de 2026) é a melhor escolha — sua iGPU forte roda um modelo 7B no Ollama ao lado do Home Assistant, do Frigate e do Whisper. Com orçamento apertado ou para uma máquina quase silenciosa, um mini PC Intel N150 como o Beelink EQ14 ou o GMKtec G3 Plus (cerca de US$330–360) roda o Home Assistant mais um modelo pequeno. Para a IA embarcada e a visão mais potentes, um mini PC Ryzen AI como o GEEKOM A9 Max (cerca de US$1.299–1.599) sobe mais um nível.',
        bullets: [
          'Melhor completo: Beelink SER8 (Ryzen 7 8845HS, 24 GB), ~US$799 (preço de tabela da Beelink em 25 de outubro de 2026) — HA + Frigate + um modelo 7B no Ollama',
          'Econômico / quase silencioso: Intel N150 (Beelink EQ14, GMKtec G3 Plus) ~US$330–360 — HA + um modelo pequeno',
          'Melhor para IA local: GEEKOM A9 Max (Ryzen AI 9 HX 370) ~US$1.299–1.599 — a iGPU + NPU mais potentes para visão',
          'Priorize a RAM e uma iGPU capaz sobre a frequência da CPU; mais RAM comporta um modelo maior',
          'Veja o guia de hardware do local-llms para a profundidade de VRAM',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resumo', anchor: 'tldr' },
      { label: 'Escolhas rápidas', anchor: 'quick-picks' },
      { label: 'O que você precisa para HA + LLM', anchor: 'what-you-need' },
      { label: 'Os 5 mini PCs comparados', anchor: 'mini-pc-picks' },
      { label: 'Comparação', anchor: 'comparison' },
      { label: 'Idoneidade num Piscar de Olhos', anchor: 'ai-capabilities' },
      { label: 'Ideal para…', anchor: 'best-for' },
      { label: 'Orçamento vs desempenho', anchor: 'budget-performance' },
      { label: 'Qual você deveria comprar?', anchor: 'which-to-buy' },
      { label: 'Custo total e consumo de energia', anchor: 'cost-and-power' },
      { label: 'Notas de configuração', anchor: 'setup-notes' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'O melhor mini PC para o Home Assistant mais um LLM local tem RAM ampla e uma iGPU ou NPU capaz para rodar o hub e um modelo pequeno em uma só máquina.' },
      { type: 'plain-terms', content: 'Um mini PC é um computador pequeno e de baixo consumo que pode rodar toda a sua casa inteligente mais um modelo de IA local. As duas coisas que mais importam são a RAM (suficiente para abrigar o modelo e o hub) e um chip gráfico ou NPU capaz (para manter a IA responsiva). A frequência da CPU importa menos.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Resumo',
        isTldr: true,
        items: [
          'Priorize a RAM e uma GPU integrada ou NPU capaz sobre a frequência bruta da CPU',
          'Um mini PC Intel N150 econômico (~US$330–360) roda o Home Assistant e um modelo pequeno',
          'Um mini PC Ryzen 7/9 com uma iGPU forte (~US$799, preço de tabela da Beelink em 25 de outubro de 2026) lida com um modelo 7B ao lado do hub',
          'Um mini PC Ryzen AI com NPU (~US$1.299+) é a opção mais potente para IA embarcada e visão',
          'Um mini PC pode rodar Home Assistant, Ollama, Whisper e Frigate juntos',
          'Veja o guia de hardware do local-llms (entre clusters) para detalhes de VRAM',
        ],
      },
      quickPicks: {
        id: 'quick-picks',
        title: 'Escolhas rápidas',
        content:
          '**Três configurações cobrem a maioria das instalações de Home Assistant + IA local.** Escolha pelo orçamento e pelo tamanho de modelo que você quer rodar.',
        items: [
          '**Melhor completo — Beelink SER8 (24 GB):** roda o Home Assistant, o Frigate e um modelo 7B no Ollama em uma só máquina. US$799 era o preço de tabela oficial da Beelink para 24 GB / 1 TB em 25/10/2026; em 26/12/2026 a loja já não listava este modelo. Uma configuração de 32 GB custa mais — confira a oferta atual.',
          '**Melhor econômico — Beelink EQ14 ou GMKtec G3 Plus (Intel N150):** roda o Home Assistant mais um modelo pequeno (1–3B) por cerca de US$330–360.',
          '**Melhor para IA local — GEEKOM A9 Max (Ryzen AI 9 HX 370):** a iGPU mais forte e uma NPU para visão embarcada; normalmente entre US$1.299 e US$1.599, dependendo da configuração e do revendedor.',
        ],
        affiliateLinks: [
          { label: 'Beelink SER8 na Amazon.com.br', url: 'https://www.amazon.com.br/s?k=Beelink+SER8', productName: 'Beelink SER8', productCategory: 'Mini PC' },
          { label: 'Ver preço do EQ14 →', url: 'https://www.bee-link.com/products/beelink-eq14-n150', productName: 'Beelink EQ14', productCategory: 'Mini PC' },
          { label: 'Beelink EQ14 na Amazon.com.br', url: 'https://www.amazon.com.br/s?k=Beelink+EQ14', productName: 'Beelink EQ14', productCategory: 'Mini PC' },
          { label: 'Ver preço do A9 Max →', url: 'https://www.geekompc.com/geekom-a9-max-mini-pc/', productName: 'GEEKOM A9 Max', productCategory: 'Mini PC' },
          { label: 'GEEKOM A9 Max na Amazon.com.br', url: 'https://www.amazon.com.br/s?k=GEEKOM+A9+Max', productName: 'GEEKOM A9 Max', productCategory: 'Mini PC' },
        ],
        note: 'Preços — preços de tabela das lojas oficiais em dólares americanos; no Brasil os valores variam bastante devido a impostos de importação. EQ14, G3 Plus e UM890 Pro verificados em 26/12/2026. Os valores do SER8 (8845HS) e do A9 Max (HX 370) foram registrados em 25/10/2026; em 26/12/2026 a loja da Beelink já não listava o SER8 8845HS. O preço de mini PCs muda rapidamente e os preços de revendedores (não verificados aqui) podem diferir; confira a oferta atual antes de comprar.',
      },
      whatYouNeed: {
        id: 'what-you-need',
        title: 'O que você precisa para HA + LLM em uma máquina',
        content:
          '**Você precisa de RAM suficiente para abrigar o modelo mais o Home Assistant, e de uma iGPU ou NPU capaz para manter o modelo responsivo.** A frequência da CPU é secundária para essa carga.',
        items: [
          'RAM: folga suficiente para o tamanho de modelo que você quer mais o hub e os complementos.',
          'Gráficos/NPU: uma GPU integrada ou NPU capaz reduz a latência do LLM e do Whisper.',
          'Armazenamento: espaço para gravações se você também rodar o Frigate — veja [câmeras de segurança com IA local](/pt/smart-home/local-ai-security-camera).',
        ],
      },
      productCards: {
        id: 'mini-pc-picks',
        title: 'Os 5 mini PCs comparados',
        content:
          '**Três classes cobrem a maioria das necessidades: série N de baixo consumo para IA leve, Ryzen/Core i com iGPU forte para um modelo 7B, e mini PCs com NPU para IA eficiente no dispositivo.** Abaixo está para que cada uma das cinco máquinas deste guia é indicada, com base nas especificações publicadas — não em testes independentes feitos pela PromptQuorum.',
        rankedItems: [
          {
            rank: 1,
            name: 'Beelink SER8',
            tagline: 'Melhor opção completa para Home Assistant + um modelo 7B',
            verdict:
              'Com um Ryzen 7 8845HS e uma iGPU Radeon 780M, espera-se que esta seja a opção de uma só máquina mais forte deste guia para rodar o Home Assistant, o Frigate e um modelo de classe 7B no Ollama juntos. A iGPU 780M — não uma NPU — faz o trabalho pesado da inferência de LLM local. Em benchmarks publicados pela comunidade do llama.cpp com Vulkan, a 780M atinge cerca de 8–18 tokens/s em modelos de 7B quantizados em Q4_K_M ([discussão no GitHub](https://github.com/ggml-org/llama.cpp/discussions/10879)) — um valor útil como referência de faixa, não um número medido pela PromptQuorum.',
            pros: [
              'GPU integrada forte para modelos de classe 7B',
              'Os 24 GB de RAM (expansíveis) deixam folga para o hub mais complementos',
              'Lida com Home Assistant, Frigate e Whisper em uma só máquina',
              'Consumo em repouso moderado para essa classe de desempenho (veja a tabela de comparação)',
              'Uma porta 2,5GbE para uma conexão cabeada confiável',
            ],
            cons: [
              'Mais caro que uma máquina N150',
              'Consumo mais alto sob carga de IA do que uma máquina de baixo consumo',
              'Exagerado se você só precisa do Home Assistant, sem IA local',
            ],
            affiliateLinks: [
              { label: 'Beelink SER8 na Amazon.com.br', url: 'https://www.amazon.com.br/s?k=Beelink+SER8', productName: 'Beelink SER8', productCategory: 'Mini PC' },
            ],
          },
          {
            rank: 2,
            name: 'Beelink EQ14',
            tagline: 'Escolha econômica para Home Assistant + um modelo pequeno',
            verdict:
              'O Intel N150 é um chip de 6 W de TDP feito para eficiência, não para vazão — espera-se que rode o Home Assistant e um modelo de 1–3B com folga, mas um modelo 7B provavelmente ficaria bem mais lento nessa classe de hardware.',
            pros: [
              'O preço mais baixo deste guia',
              'Consumo em repouso muito baixo, bem adequado a uma máquina 24/7',
              'Operação quase silenciosa é comum nessa classe de consumo',
            ],
            cons: [
              'Mais lento em qualquer coisa acima de um modelo pequeno',
              'Menos folga de RAM que as opções de classe Ryzen',
              'Não é uma boa opção se você planeja adicionar o Frigate com várias câmeras',
            ],
            affiliateLinks: [
              { label: 'Ver preço →', url: 'https://www.bee-link.com/products/beelink-eq14-n150' },
              { label: 'Beelink EQ14 na Amazon.com.br', url: 'https://www.amazon.com.br/s?k=Beelink+EQ14', productName: 'Beelink EQ14', productCategory: 'Mini PC' },
            ],
          },
          {
            rank: 3,
            name: 'GMKtec G3 Plus',
            tagline: 'Alternativa econômica ao EQ14',
            verdict:
              'Mesma classe Intel N150 do EQ14, com uma diferença notável: a RAM é um módulo SO-DIMM trocável pelo usuário na maioria das configurações, em vez de soldada — vale a pena verificar se você quiser expandir a RAM depois.',
            pros: [
              'Perfil de preço e desempenho semelhante ao EQ14',
              'RAM expansível (SO-DIMM, até 32 GB) em algumas configurações',
              'Expansão dupla de armazenamento M.2 para gravações do Frigate',
            ],
            cons: [
              'Mesmo teto de desempenho de IA que outras máquinas de classe N150',
              'Disponibilidade e configuração exata variam por revendedor',
            ],
            affiliateLinks: [
              { label: 'Ver preço →', url: 'https://www.gmktec.com/products/nucbox-g3-plus-enhanced-performance-mini-pc-with-intel-n150-processor' },
              { label: 'GMKtec G3 Plus na Amazon.com.br', url: 'https://www.amazon.com.br/s?k=GMKtec+G3+Plus', productName: 'GMKtec G3 Plus', productCategory: 'Mini PC' },
            ],
          },
          {
            rank: 4,
            name: 'Minisforum UM890 Pro',
            tagline: 'Alternativa de maior desempenho ao SER8',
            verdict:
              'Construído em torno de um Ryzen 9 8945HS com TDP configurável até 70 W, espera-se que entregue vazão de IA sustentada semelhante ou um pouco superior ao SER8 quando configurado com 32 GB de RAM, ao custo de um consumo mais alto sob carga.',
            pros: [
              'TDP configurável para desempenho mais sustentado sob carga',
              'Mesma classe de iGPU do SER8',
              'Preço em versão sem componentes dá flexibilidade para escolher sua própria RAM/armazenamento',
            ],
            cons: [
              'Consumo mais alto sob carga sustentada do que o SER8',
              'Unidades sem componentes exigem compra separada de RAM e armazenamento',
              'O preço final pode variar com custos de importação',
            ],
            affiliateLinks: [
              { label: 'Ver preço →', url: 'https://store.minisforum.com/products/minisforum-um890pro-mini-pc' },
              { label: 'Minisforum UM890 Pro na Amazon.com.br', url: 'https://www.amazon.com.br/s?k=Minisforum+UM890+Pro', productName: 'Minisforum UM890 Pro', productCategory: 'Mini PC' },
            ],
          },
          {
            rank: 5,
            name: 'GEEKOM A9 Max',
            tagline: 'Melhor para IA local e visão embarcada',
            verdict:
              'O Ryzen AI 9 HX 370 combina uma iGPU Radeon 890M forte com uma NPU dedicada. Para inferência de LLM local, espera-se que a iGPU continue fazendo a maior parte do trabalho — a vantagem da NPU aparece em tarefas de visão como a detecção de objetos do Frigate, não na vazão bruta do LLM.',
            pros: [
              'A iGPU mais forte (Radeon 890M) deste guia',
              'A NPU tira parte do trabalho de detecção visual da CPU/GPU',
              'RAM expansível até 128 GB para rodar modelos maiores ao lado do hub',
            ],
            cons: [
              'O preço mais alto deste guia, com folga',
              'A NPU não acelera de forma significativa o chat de LLM local — não compre esperando um ganho de desempenho de LLM vindo da NPU',
              'Mais capacidade do que a maioria das instalações de Home Assistant realmente precisa',
            ],
            affiliateLinks: [
              { label: 'Ver preço →', url: 'https://www.geekompc.com/geekom-a9-max-mini-pc/' },
              { label: 'GEEKOM A9 Max na Amazon.com.br', url: 'https://www.amazon.com.br/s?k=GEEKOM+A9+Max', productName: 'GEEKOM A9 Max', productCategory: 'Mini PC' },
            ],
          },
        ],
      },
      comparison: {
        id: 'comparison',
        itemHeadings: true,
        title: 'Comparação',
        content:
          '**Ajuste a máquina ao seu modelo-alvo e orçamento.** Os preços e os números de consumo são aproximados, obtidos de listagens do fabricante e análises de hardware independentes e em preços de tabela das lojas oficiais — confira a oferta atual antes de comprar.',
        columns: ['Modelo', 'CPU', 'GPU/iGPU', 'RAM (listada / máx.)', 'Ethernet', 'Armazenamento', 'Preço de tabela oficial', 'Consumo em repouso/típico', 'Ideal para'],
        rows: [
          { 'Modelo': '[Beelink EQ14](/smart-home/beelink-eq14-local-ai-review)', 'CPU': 'Intel N150', 'GPU/iGPU': 'Intel UHD (integrada)', 'RAM (listada / máx.)': '16 GB / máx. 16 GB (1x SO-DIMM)', 'Ethernet': '2x 2.5GbE', 'Armazenamento': '2x SSD M.2 NVMe', 'Preço de tabela oficial': '~US$359', 'Consumo em repouso/típico': '~8–10W em repouso, ~21–32W sob carga', 'Ideal para': 'HA + um modelo pequeno' },
          { 'Modelo': '[GMKtec G3 Plus](/smart-home/gmktec-g3-plus-local-ai-review)', 'CPU': 'Intel N150', 'GPU/iGPU': 'Intel UHD (integrada)', 'RAM (listada / máx.)': '16 GB / oficialmente 16 GB, há relatos de 32 GB (1x SO-DIMM)', 'Ethernet': '1x 2.5GbE', 'Armazenamento': '2x M.2 (2280 NVMe até 4TB + 2242 SATA até 2TB)', 'Preço de tabela oficial': '~US$329.99', 'Consumo em repouso/típico': '~9–14W em repouso, ~21–32W sob carga', 'Ideal para': 'HA + um modelo pequeno, flexibilidade de orçamento' },
          { 'Modelo': '[Beelink SER8](/smart-home/beelink-ser8-local-ai-review)', 'CPU': 'Ryzen 7 8845HS', 'GPU/iGPU': 'Radeon 780M', 'RAM (listada / máx.)': '24 GB / máx. 256 GB (2x SO-DIMM DDR5)', 'Ethernet': '1x 2.5GbE', 'Armazenamento': '2x M.2 PCIe 4.0 (até 8TB no total)', 'Preço de tabela oficial': '~US$799 (24GB/1TB)', 'Consumo em repouso/típico': '~7–10W em repouso, ~45W+ sob carga de IA sustentada', 'Ideal para': 'HA + Frigate + um modelo 7B' },
          { 'Modelo': '[Minisforum UM890 Pro](/smart-home/minisforum-um890-pro-local-ai-review)', 'CPU': 'Ryzen 9 8945HS', 'GPU/iGPU': 'Mesma classe do SER8', 'RAM (listada / máx.)': '32 GB / máx. 96 GB (2x SO-DIMM DDR5)', 'Ethernet': '2x 2.5GbE', 'Armazenamento': '2x M.2 NVMe + OCuLink para expansão externa', 'Preço de tabela oficial': '~US$1.039 (32GB/1TB) / ~US$479 sem componentes', 'Consumo em repouso/típico': '~7–9W em repouso, ~54–90W sob carga sustentada', 'Ideal para': 'Similar ao SER8, mais configurável' },
          { 'Modelo': '[GEEKOM A9 Max](/smart-home/geekom-a9-max-local-ai-review)', 'CPU': 'Ryzen AI 9 HX 370', 'GPU/iGPU': 'Radeon 890M + NPU', 'RAM (listada / máx.)': '32 GB / máx. 128 GB (2x SO-DIMM DDR5)', 'Ethernet': '2x 2.5GbE', 'Armazenamento': '2x SSD M.2 NVMe', 'Preço de tabela oficial': '~US$1.299–1.599 (HX 370)', 'Consumo em repouso/típico': '~7–9W em repouso, ~20–34W em uso típico', 'Ideal para': 'IA embarcada + visão mais potentes' },
        ],
        items: [
          'Os preços do A9 Max acima são do modelo com Ryzen AI 9 HX 370. A GEEKOM também vende uma edição 2026 com Ryzen AI 9 HX 470 por um preço maior: o [Notebookcheck](https://www.notebookcheck.net/Geekom-releases-A9-Max-2026-globally-with-new-AMD-processor-and-launch-discounts.1295757.0.html) informou em 13 de maio de 2026 um preço de lançamento de US$1.799 nos EUA (32 GB / 2 TB), frente a um preço sugerido de US$2.299. Os preços no Brasil podem variar bastante devido a impostos de importação; confira a oferta atual antes de comprar.',
          'Para VRAM e profundidade de quantização, veja entre clusters [melhores mini PCs para LLMs locais](/pt/local-llms/best-mini-pcs-local-llm).',
          'Nota sobre rede: todas as máquinas aqui trazem pelo menos uma porta 2.5GbE — o EQ14, o Minisforum UM890 Pro e o GEEKOM A9 Max trazem duas — se você combina o Home Assistant com streams de câmera, uma conexão cabeada em 2.5GbE reduz o risco de a rede virar o gargalo.',
        ],
        image: '/images/best-mini-pc-home-assistant-local-ai-class-comparison-hero-pt.webp',
        imageCaption: 'Classes de Mini PC para IA do Home Assistant -- Orientação de RAM e capacidades',
      },
      aiCapabilities: {
        id: 'ai-capabilities',
        title: 'Idoneidade num Piscar de Olhos',
        content:
          '**As avaliações abaixo são a idoneidade esperada com base nas especificações publicadas e na classe de componentes de cada máquina — não são benchmarks medidos de forma independente pela PromptQuorum nestas unidades. Use como ponto de partida para dimensionar sua instalação, não como garantia.** ★★★★★ = excelente idoneidade, ★★☆☆☆ = utilizável mas limitado.',
        columns: ['Mini PC', 'IA local (7B+)', 'Frigate (câmeras)', 'Ruído', 'Faixa de preço'],
        rows: [
          { 'Mini PC': '[Beelink SER8](/smart-home/beelink-ser8-local-ai-review)', 'IA local (7B+)': '★★★★☆', 'Frigate (câmeras)': '★★★★☆', 'Ruído': 'Silencioso (ventoinha pequena)', 'Faixa de preço': '$$$' },
          { 'Mini PC': '[Beelink EQ14](/smart-home/beelink-eq14-local-ai-review)', 'IA local (7B+)': '★★☆☆☆', 'Frigate (câmeras)': '★★★☆☆', 'Ruído': 'Quase inaudível', 'Faixa de preço': '$' },
          { 'Mini PC': '[GMKtec G3 Plus](/smart-home/gmktec-g3-plus-local-ai-review)', 'IA local (7B+)': '★★☆☆☆', 'Frigate (câmeras)': '★★★☆☆', 'Ruído': 'Quase inaudível', 'Faixa de preço': '$' },
          { 'Mini PC': '[Minisforum UM890 Pro](/smart-home/minisforum-um890-pro-local-ai-review)', 'IA local (7B+)': '★★★★☆', 'Frigate (câmeras)': '★★★★☆', 'Ruído': 'Silencioso a moderado (sobe sob carga)', 'Faixa de preço': '$$$' },
          { 'Mini PC': '[GEEKOM A9 Max](/smart-home/geekom-a9-max-local-ai-review)', 'IA local (7B+)': '★★★★★', 'Frigate (câmeras)': '★★★★★', 'Ruído': 'Silencioso a moderado', 'Faixa de preço': '$$$$' },
        ],
        note: 'Orientação sobre quantidade de câmeras no Frigate (baseada na própria documentação de planejamento do Frigate, não em testes da PromptQuorum): a detecção somente por CPU fica sobrecarregada além de 1–2 câmeras em qualquer uma dessas máquinas — a documentação do Frigate recomenda detecção acelerada por hardware (via iGPU, acelerador USB Coral ou NPU compatível com OpenVINO) além de um uso leve e pouco frequente. Como regra geral: máquinas classe N150 com detecção assistida por GPU/Coral lidam razoavelmente bem com um punhado de câmeras (2–4); máquinas classe Ryzen 780M/890M com detecção acelerada por GPU conseguem lidar de forma razoável com uma contagem média de câmeras (aproximadamente 6–10) antes de valer a pena considerar hardware de NVR dedicado. Confira a contagem real de câmeras, resolução e taxa de quadros no guia de planejamento do Frigate.',
      },
      decisionFilters: {
        id: 'best-for',
        title: 'Ideal para…',
        items: [
          '**Orçamento em torno de US$ 330–360:** uma máquina Intel N150 (Beelink EQ14 ou GMKtec G3 Plus) cobre o Home Assistant mais um modelo pequeno.',
          '**Você quer um modelo 7B e o Frigate juntos:** suba para um mini PC Ryzen 7/9 com uma iGPU forte — o Beelink SER8 ou o Minisforum UM890 Pro.',
          '**Você quer uma máquina silenciosa, de baixo consumo, funcionando 24/7, e não precisa de um modelo grande:** uma máquina N150 consome menos em repouso e costuma ser quase silenciosa.',
          '**Você quer a IA embarcada e a visão mais potentes:** a combinação de uma iGPU forte e uma NPU do GEEKOM A9 Max é a opção mais capaz aqui, pelo preço mais alto.',
        ],
      },
      budgetPerformance: {
        id: 'budget-performance',
        title: 'Orçamento vs desempenho',
        content:
          '**Compre a máquina mais barata que roda o seu modelo-alvo com latência aceitável — geralmente um mini PC Ryzen/Core i com uma iGPU forte para um modelo 7B.** Não gaste demais em capacidade de CPU ou NPU que você não vai usar — veja [Qual você deveria comprar?](#which-to-buy) abaixo para uma recomendação direta por caso de uso.',
        items: [
          'Econômico: uma máquina N150 de baixo consumo para HA mais um modelo minúsculo.',
          'Equilibrado: um mini PC Ryzen 7/9 com uma iGPU forte para um modelo 7B.',
          'Para a decisão de hardware mais ampla (Pi vs mini PC vs NAS), veja [melhor hardware para uma casa inteligente local](/pt/smart-home/best-hardware-for-local-smart-home).',
        ],
        image: '/images/best-mini-pc-home-assistant-local-ai-pick-guide-hero-pt.webp',
        imageCaption: 'Orçamento vs Desempenho: a Escolha -- Compre a caixa mais barata que caiba no seu modelo',
      },
      whichToBuy: {
        id: 'which-to-buy',
        title: 'Qual você deveria comprar?',
        content:
          '**Ajuste a máquina à sua carga de trabalho real, em vez de comprar a unidade mais capaz disponível.**',
        items: [
          'Se o Home Assistant é sua única carga de trabalho: compre o Beelink EQ14 ou o GMKtec G3 Plus.',
          'Se você quer o Home Assistant mais um modelo 7B local em uma só máquina: compre o Beelink SER8 (configuração de 24 GB).',
          'Se o desempenho de IA local é a prioridade e o orçamento permite: suba para o GEEKOM A9 Max ou o Minisforum UM890 Pro.',
          'Se você roda o Frigate com várias câmeras: priorize RAM e armazenamento para gravações em vez da velocidade bruta da CPU — veja [câmeras de segurança com IA local](/pt/smart-home/local-ai-security-camera) para planejar o armazenamento.',
        ],
        callouts: [
          { type: 'warning', text: 'Não compre o SER8 nem uma máquina de preço semelhante se você só quer o Home Assistant e algumas automações — uma máquina N150 é bem mais barata e suficiente para essa carga.' },
          { type: 'warning', text: 'Não compre uma máquina N150 se o seu objetivo é um modelo de classe 7B responsivo, Whisper e Frigate rodando ao mesmo tempo — espere que isso pareça lento com essa carga combinada.' },
          { type: 'warning', text: 'Não compre o GEEKOM A9 Max esperando que a NPU dele acelere o chat de LLM local — quem faz a maior parte desse trabalho é a iGPU; o benefício da NPU aparece principalmente em tarefas de visão como o Frigate.' },
        ],
      },
      costAndPower: {
        id: 'cost-and-power',
        title: 'Custo total e consumo de energia',
        content:
          '**O hardware é o principal custo inicial — a pilha de software principal é gratuita.** Home Assistant, Ollama e Frigate são softwares gratuitos e de código aberto, e muitos modelos locais podem ser baixados gratuitamente sob suas próprias licenças; o mini PC é o principal item do orçamento, com eletricidade e armazenamento das gravações como custos de operação.',
        items: [
          '**Custo de hardware por faixa:** máquina N150 econômica ~US$330–360; máquina Ryzen 7/9 equilibrada a partir de ~US$799 (24 GB/1 TB, loja oficial, 25/10/2026); máquina NPU de ponta ~US$1.299–1.599.',
          '**Consumo para uma máquina 24/7:** o consumo em repouso é amplamente semelhante entre as cinco máquinas deste guia (cerca de 7–14W), mas a carga de inferência de IA sustentada varia mais — uma máquina N150 consome bem menos sob carga (~21–32W) do que uma máquina Ryzen 7/9 rodando um modelo 7B (~45W ou mais). Para uma máquina que roda o tempo todo, essa diferença se acumula ao longo de um ano mais do que o desempenho de pico em benchmark.',
          'Os valores de TDP publicados pelo fabricante definem o limite superior (N150: 6W; 8845HS/8945HS: 45W, configurável até 70W em algumas placas; HX 370: configurável 15–54W) — o consumo real depende da carga de trabalho e das configurações do modo de energia na BIOS.',
        ],
      },
      setupNotes: {
        id: 'setup-notes',
        title: 'Notas de configuração',
        content:
          '**Rode o Home Assistant OS ou um contêiner, instale o Ollama e confirme que a iGPU/NPU é usada para a inferência.** Mantenha a máquina cabeada à sua rede para confiabilidade.',
        items: [
          'Instale o Home Assistant — veja [primeiros passos](/pt/smart-home/home-assistant-getting-started).',
          'Instale o Ollama e baixe um modelo pequeno — veja [como instalar o Ollama](/pt/local-llms/how-to-install-ollama).',
          'Cableie o Ollama no Home Assistant — veja [o guia de integração do Ollama](/pt/smart-home/home-assistant-ollama-integration).',
        ],
        note: 'Stack de software recomendado: para uma máquina de propósito único, instalar o Home Assistant OS (HAOS) diretamente é a forma mais simples — você gerencia suas próprias atualizações e add-ons com o mínimo de complicação. Se você quer o Frigate, o Ollama e o Home Assistant como serviços separados e atualizáveis individualmente na mesma máquina, ou planeja adicionar outros apps auto-hospedados depois, uma camada Proxmox (ou hipervisor similar) com o HAOS numa VM dedicada e o Frigate/Ollama em contêineres dá mais flexibilidade em troca de mais complexidade na configuração. No caso específico do Ollama: baixe um modelo quantizado (Q4_K_M é um padrão razoável para máquinas com RAM limitada) e confirme que o offload para GPU está ativo — em iGPUs AMD isso geralmente significa verificar se o backend Vulkan ou ROCm está em uso, e não recair na inferência somente por CPU, que é muito mais lenta.',
      },
      faqSection: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          { q: 'Um mini PC pode fazer tanto o Home Assistant quanto um LLM local?', a: 'Sim. Um mini PC com RAM suficiente e uma GPU integrada ou NPU capaz roda o Home Assistant e um LLM local pequeno juntos, e pode adicionar Whisper e Frigate. Essa abordagem de uma máquina é a forma mais simples de ter uma casa inteligente com IA local.' },
          { q: 'De quanta RAM eu preciso?', a: 'Suficiente para abrigar o seu modelo-alvo mais o Home Assistant e quaisquer complementos. Um modelo pequeno precisa de pouca RAM, enquanto rodar um modelo 7B confortavelmente ao lado do hub se beneficia de RAM ampla. Ajuste a RAM ao maior modelo que você planeja rodar.' },
          { q: 'Intel ou AMD para um mini PC de Home Assistant?', a: 'Ambos funcionam. Uma máquina da série N da Intel de baixo consumo é a mais barata para uso leve; um mini PC AMD Ryzen ou Intel Core i com uma GPU integrada forte lida melhor com um modelo 7B. Escolha com base no tamanho de modelo e na latência que você quer.' },
          { q: 'Qual o mini PC mais barato que roda um LLM local?', a: 'Um mini PC da série N da Intel de baixo consumo é o mais barato que pode rodar o Home Assistant mais um modelo muito pequeno, embora as respostas sejam mais lentas. Para um assistente de classe 7B mais ágil, suba para um mini PC Ryzen ou Core i com uma iGPU forte.' },
          { q: 'Quanto custa a instalação completa, incluindo o software?', a: 'O hardware é o principal custo inicial. Home Assistant, Ollama e Frigate são softwares gratuitos e de código aberto, e muitos modelos locais podem ser baixados gratuitamente sob suas próprias licenças (verifique a licença de cada modelo para uso comercial). Os custos de operação incluem eletricidade e, se você grava vídeo, armazenamento. O hardware vai de cerca de US$330 para uma caixa com N150 a cerca de US$1.299+ para a opção mais potente com NPU deste guia.' },
          { q: 'Home Assistant Green ou um mini PC?', a: 'Depende de você querer IA local ou não. O Home Assistant Green é a caixa oficial plug-and-play e basta para automações apenas. Rodar um modelo de linguagem local com o Ollama, a detecção de objetos do Frigate ou o Whisper no mesmo dispositivo está fora do que ele foi projetado para fazer; para isso, o mais comum é adicionar um mini PC ou rodar esses serviços em outra máquina da sua rede. Se você quer só o Home Assistant hoje, mas pretende usar IA local mais tarde, um mini PC Intel N150 a partir de cerca de US$330 evita comprar duas vezes.' },
          { q: 'Existem mini PCs com Home Assistant pré-instalado?', a: 'Ocasionalmente, mas raramente vale a pena pagar por isso. A via oficial pré-instalada são os dispositivos Home Assistant do próprio projeto; em mini PCs comuns, um sistema pré-instalado costuma ser só um acréscimo no preço por uma etapa que você mesmo faz em cerca de 15 minutos. A imagem do Home Assistant OS é gravada no disco interno, usando um pendrive instalador ou um sistema live. RAM e armazenamento adequados ao seu objetivo importam mais do que a pré-instalação.' },
          { q: 'O que observar ao comprar um mini PC para o Home Assistant?', a: 'Quatro coisas: RAM, armazenamento, rede e TDP. O Home Assistant sozinho roda com 8 GB; se um modelo da classe 7B deve rodar junto com ele, 16 GB é o mínimo e 32 GB é confortável. Um SSD NVMe em vez de eMMC evita gargalos no banco de dados. Ethernet de 2,5 Gbit ajuda com várias câmeras. O TDP define o consumo contínuo de energia e o ruído: 6 W nas séries Intel N contra 45 W ou mais nas máquinas Ryzen 7/9.' },
          { q: 'Existe um mini PC sem ventoinha para o Home Assistant?', a: 'Gabinetes totalmente sem ventoinha formam uma categoria à parte, em geral mais cara. As máquinas N150 econômicas deste guia não são fanless, mas são quase silenciosas no uso: com TDP de 6 W, a ventoinha mal é audível no dia a dia. Para uma máquina em um ambiente de convivência, esse é o ponto decisivo na prática. As máquinas Ryzen 7/9 de 45–70 W são claramente audíveis sob carga de IA e ficam melhor em uma área de serviço.' },
          { q: 'Qual computador é adequado para o Home Assistant?', a: 'Mini PC, computador e desktop significam a mesma coisa aqui: a escolha depende do objetivo, não do formato. Para o Home Assistant mais um modelo pequeno, um mini PC Intel N150 a partir de cerca de US$330 é suficiente. Para a detecção de objetos do Frigate junto com um modelo 7B, uma máquina Ryzen 7/9 com 32 GB é a classe certa, como o Beelink SER8; a configuração de 24 GB custava cerca de US$799, e a de 32 GB custa mais. Uma máquina com NPU só compensa quando os modelos de linguagem devem rodar no dispositivo de forma permanente.' },
          { q: 'Intel N100 ou N150 para o Home Assistant?', a: 'Ambos são suficientes para o Home Assistant. O N150 é a revisão mais recente da mesma classe de eficiência, com clocks um pouco mais altos; o TDP de cerca de 6 W não muda. Para automações, complementos e um modelo pequeno, os dois diferem pouco no dia a dia. Ambos esbarram no mesmo limite: para um modelo da classe 7B com boa resposta junto com o Frigate, essa classe é fraca demais.' },
          { q: 'Um mini PC serve como servidor de IA e casa inteligente na rede doméstica?', a: 'Sim, mas não na faixa econômica. Uma máquina Ryzen 7/9 com 32 GB expõe, pelo Ollama, um endpoint compatível com a OpenAI na rede doméstica, que o Home Assistant e outros dispositivos podem compartilhar. Sob carga contínua, as máquinas N150 consomem cerca de 21–32 W e as Ryzen claramente mais. Uma máquina N150 funciona como servidor de IA apenas para modelos muito pequenos.' },
        ],
      },
      unitReviews: {
        id: 'unit-reviews',
        title: 'Informações detalhadas de cada mini PC',
        content:
          '**Cada mini PC abaixo tem uma página dedicada cobrindo configuração, compatibilidade e considerações de compra.**',
        items: [
          '[Beelink SER8 — informações completas](/smart-home/beelink-ser8-local-ai-review)',
          '[GEEKOM A9 Max — informações completas](/smart-home/geekom-a9-max-local-ai-review)',
          '[Minisforum UM890 Pro — informações completas](/smart-home/minisforum-um890-pro-local-ai-review)',
          '[Beelink EQ14 — informações completas](/smart-home/beelink-eq14-local-ai-review)',
          '[GMKtec G3 Plus — informações completas](/smart-home/gmktec-g3-plus-local-ai-review)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Melhor hardware para uma casa inteligente local](/pt/smart-home/best-hardware-for-local-smart-home) — Pi vs mini PC vs NAS vs servidor',
          '[Rodar sua casa inteligente em um LLM local](/pt/smart-home/local-llm-smart-home-complete-guide) — o que a máquina roda',
          '[Conectar o Ollama ao Home Assistant](/pt/smart-home/home-assistant-ollama-integration) — integre o modelo',
          '[Melhores mini PCs para LLMs locais](/pt/local-llms/best-mini-pcs-local-llm) — entre clusters: VRAM e detalhe de hardware',
          '[Câmeras de segurança com IA local](/pt/smart-home/local-ai-security-camera) — planejamento de armazenamento e número de câmeras para o Frigate',
          '[Solar de varanda sem nuvem com Home Assistant](/pt/balcony-solar/home-assistant-balcony-solar-no-cloud) — monitorize a produção solar localmente no mesmo equipamento',
          '[NVIDIA Jetson Orin Nano para IA em casa inteligente: análise (2026)](/pt/smart-home/nvidia-jetson-orin-nano-smart-home-review) — alternativa com GPU ao mini PC',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Melhores Mini PCs para Home Assistant + IA Local (2026)',
      description: 'Melhor mini PC para Home Assistant 2026: Beelink SER8, máquinas N150 (~US$330–360) econômicas e GEEKOM A9 Max para IA.',
      url: 'https://www.promptquorum.com/pt/smart-home/best-mini-pc-home-assistant-local-ai',
      inLanguage: 'pt-BR',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-13',
      about: [{ '@type': 'Thing', name: 'Mini PC' }, { '@type': 'Thing', name: 'Home Assistant' }, { '@type': 'Thing', name: 'LLM local' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'pt-BR',
      mainEntity: [
        { '@type': 'Question', name: 'Um mini PC pode fazer tanto o Home Assistant quanto um LLM local?', acceptedAnswer: { '@type': 'Answer', text: 'Sim. Um mini PC com RAM suficiente e uma GPU integrada ou NPU capaz roda o Home Assistant e um LLM local pequeno juntos, e pode adicionar Whisper e Frigate.' } },
        { '@type': 'Question', name: 'De quanta RAM eu preciso?', acceptedAnswer: { '@type': 'Answer', text: 'Suficiente para abrigar o seu modelo-alvo mais o Home Assistant e complementos. Um modelo pequeno precisa de pouca RAM; rodar um modelo 7B confortavelmente se beneficia de RAM ampla.' } },
        { '@type': 'Question', name: 'Intel ou AMD para um mini PC de Home Assistant?', acceptedAnswer: { '@type': 'Answer', text: 'Ambos funcionam. Uma máquina da série N da Intel de baixo consumo é a mais barata para uso leve; um AMD Ryzen ou Intel Core i com uma iGPU forte lida melhor com um modelo 7B.' } },
        { '@type': 'Question', name: 'Qual o mini PC mais barato que roda um LLM local?', acceptedAnswer: { '@type': 'Answer', text: 'Um mini PC da série N da Intel de baixo consumo pode rodar o Home Assistant mais um modelo muito pequeno, embora mais lento. Para um assistente 7B mais ágil, suba para um Ryzen ou Core i com uma iGPU forte.' } },
        { '@type': 'Question', name: 'Quanto custa a instalação completa, incluindo o software?', acceptedAnswer: { '@type': 'Answer', text: 'O hardware é o principal custo inicial. Home Assistant, Ollama e Frigate são softwares gratuitos e de código aberto, e muitos modelos locais podem ser baixados gratuitamente sob suas próprias licenças (verifique a licença de cada modelo para uso comercial). Os custos de operação incluem eletricidade e, se você grava vídeo, armazenamento. O hardware vai de cerca de US$330 para uma caixa com N150 a cerca de US$1.299+ para a opção mais potente com NPU deste guia.' } },
        { '@type': 'Question', name: 'Home Assistant Green ou um mini PC?', acceptedAnswer: { '@type': 'Answer', text: 'Depende de você querer IA local ou não. O Home Assistant Green é a caixa oficial plug-and-play e basta para automações apenas. Rodar um modelo de linguagem local com o Ollama, a detecção de objetos do Frigate ou o Whisper no mesmo dispositivo está fora do que ele foi projetado para fazer; para isso, o mais comum é adicionar um mini PC ou rodar esses serviços em outra máquina da sua rede. Se você quer só o Home Assistant hoje, mas pretende usar IA local mais tarde, um mini PC Intel N150 a partir de cerca de US$330 evita comprar duas vezes.' } },
        { '@type': 'Question', name: 'Existem mini PCs com Home Assistant pré-instalado?', acceptedAnswer: { '@type': 'Answer', text: 'Ocasionalmente, mas raramente vale a pena pagar por isso. A via oficial pré-instalada são os dispositivos Home Assistant do próprio projeto; em mini PCs comuns, um sistema pré-instalado costuma ser só um acréscimo no preço por uma etapa que você mesmo faz em cerca de 15 minutos. A imagem do Home Assistant OS é gravada no disco interno, usando um pendrive instalador ou um sistema live. RAM e armazenamento adequados ao seu objetivo importam mais do que a pré-instalação.' } },
        { '@type': 'Question', name: 'O que observar ao comprar um mini PC para o Home Assistant?', acceptedAnswer: { '@type': 'Answer', text: 'Quatro coisas: RAM, armazenamento, rede e TDP. O Home Assistant sozinho roda com 8 GB; se um modelo da classe 7B deve rodar junto com ele, 16 GB é o mínimo e 32 GB é confortável. Um SSD NVMe em vez de eMMC evita gargalos no banco de dados. Ethernet de 2,5 Gbit ajuda com várias câmeras. O TDP define o consumo contínuo de energia e o ruído: 6 W nas séries Intel N contra 45 W ou mais nas máquinas Ryzen 7/9.' } },
        { '@type': 'Question', name: 'Existe um mini PC sem ventoinha para o Home Assistant?', acceptedAnswer: { '@type': 'Answer', text: 'Gabinetes totalmente sem ventoinha formam uma categoria à parte, em geral mais cara. As máquinas N150 econômicas deste guia não são fanless, mas são quase silenciosas no uso: com TDP de 6 W, a ventoinha mal é audível no dia a dia. Para uma máquina em um ambiente de convivência, esse é o ponto decisivo na prática. As máquinas Ryzen 7/9 de 45–70 W são claramente audíveis sob carga de IA e ficam melhor em uma área de serviço.' } },
        { '@type': 'Question', name: 'Qual computador é adequado para o Home Assistant?', acceptedAnswer: { '@type': 'Answer', text: 'Mini PC, computador e desktop significam a mesma coisa aqui: a escolha depende do objetivo, não do formato. Para o Home Assistant mais um modelo pequeno, um mini PC Intel N150 a partir de cerca de US$330 é suficiente. Para a detecção de objetos do Frigate junto com um modelo 7B, uma máquina Ryzen 7/9 com 32 GB é a classe certa, como o Beelink SER8; a configuração de 24 GB custava cerca de US$799, e a de 32 GB custa mais. Uma máquina com NPU só compensa quando os modelos de linguagem devem rodar no dispositivo de forma permanente.' } },
        { '@type': 'Question', name: 'Intel N100 ou N150 para o Home Assistant?', acceptedAnswer: { '@type': 'Answer', text: 'Ambos são suficientes para o Home Assistant. O N150 é a revisão mais recente da mesma classe de eficiência, com clocks um pouco mais altos; o TDP de cerca de 6 W não muda. Para automações, complementos e um modelo pequeno, os dois diferem pouco no dia a dia. Ambos esbarram no mesmo limite: para um modelo da classe 7B com boa resposta junto com o Frigate, essa classe é fraca demais.' } },
        { '@type': 'Question', name: 'Um mini PC serve como servidor de IA e casa inteligente na rede doméstica?', acceptedAnswer: { '@type': 'Answer', text: 'Sim, mas não na faixa econômica. Uma máquina Ryzen 7/9 com 32 GB expõe, pelo Ollama, um endpoint compatível com a OpenAI na rede doméstica, que o Home Assistant e outros dispositivos podem compartilhar. Sob carga contínua, as máquinas N150 consomem cerca de 21–32 W e as Ryzen claramente mais. Uma máquina N150 funciona como servidor de IA apenas para modelos muito pequenos.' } },
      ],
    },
  },

  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-04-25',
    theme: 'Decision & Comparison',
    designSkin: 'hub',
    affiliateDisclosure: true,
    title: 'Home Assistant + 本地 AI 的最佳迷你 PC（2026）',
    seoTitle: '2026最佳迷你PC：Home Assistant+本地AI',
    intro:
      '2026年在一台机器上运行 Home Assistant 加本地 LLM 的最佳迷你 PC 是 Beelink SER8（Ryzen 7 8845HS、Radeon 780M、24 GB，2026-10-25 Beelink 标价约 $799），可运行中枢、Frigate 以及通过 Ollama 的 7B 模型。若预算有限，Beelink EQ14 或 GMKtec G3 Plus 这类 Intel N150 机器（约 $330–360）可运行 Home Assistant 和一个小型模型。若追求最强的设备端 AI 与视觉处理，GEEKOM A9 Max（Ryzen AI 9 HX 370，约 $1,299–1,599）则更进一步。本购买指南将五款具体机型并排比较，为每种使用场景给出直接建议，并涵盖配置注意事项——并交叉链接到 local-llms 硬件指南以了解 VRAM 细节。',
    metaDescription:
      '2026年 Home Assistant 最佳迷你 PC：Beelink SER8、预算款 Intel N150（约 $330–360）、AI 用 GEEKOM A9 Max。',
    heroImage: '/images/best-mini-pc-home-assistant-local-ai-class-comparison-hero-zh.webp',
    twitterDescription:
      '2026年 Home Assistant 最佳迷你 PC：Beelink SER8运行 Frigate + 7B 模型；实惠的 Intel N150 机器（约 $330–360）；设备端 AI 首选 GEEKOM A9 Max（约 $1,299+）。5款机型对比。',
    readTime: '阅读约10分钟',
    educationalLevel: 'Intermediate',
    audience: '为 Home Assistant 和本地 AI 选购迷你 PC 的人',
    primaryTerm: 'best mini PC Home Assistant local AI',
    targetKeywords: [
      '最佳迷你pc home assistant 本地ai',
      '迷你pc home assistant llm',
      'home assistant 本地ai 硬件',
      '迷你pc ollama home assistant',
      'home assistant 迷你pc 2026',
    ],
    leadAnswerBlock:
      '**2026年 Home Assistant 加本地 LLM 的最佳全能迷你 PC 是 Beelink SER8（Ryzen 7 8845HS、Radeon 780M、24 GB，2026-10-25 Beelink 标价约 $799）——它在一台机器上运行中枢、Frigate 以及 Ollama 的 7B 模型。** 若追求预算或近乎无声的配置，Beelink EQ14 或 GMKtec G3 Plus 这类 Intel N150 机器（约 $330–360）可运行 Home Assistant 和一个小型模型。若追求最强的设备端 AI，GEEKOM A9 Max（约 $1,299–1,599）则更进一步。为了 AI 延迟，优先考虑内存和 iGPU，而非纯粹的 CPU 主频。',
    quickAnswerTop: {
      zh: {
        question: '2026年 Home Assistant 和本地 AI 用哪台迷你 PC 最好？',
        answer:
          '对大多数人，Beelink SER8（Ryzen 7 8845HS、Radeon 780M、24 GB，2026-10-25 Beelink 标价约 $799）是最佳选择——其强力 iGPU 可在 Home Assistant、Frigate 和 Whisper 之外运行 Ollama 的 7B 模型。若追求预算或近乎无声的机器，Beelink EQ14 或 GMKtec G3 Plus 这类 Intel N150 迷你 PC（约 $330–360）可运行 Home Assistant 加一个小型模型。若追求最强的设备端 AI 与视觉处理，GEEKOM A9 Max（约 $1,299–1,599）这类 Ryzen AI 迷你 PC 则更进一步。',
        bullets: [
          '全能最佳：Beelink SER8（Ryzen 7 8845HS、24 GB）2026-10-25 Beelink 标价约 $799 —— HA + Frigate + Ollama 的 7B 模型',
          '预算 / 近乎无声：Intel N150（Beelink EQ14、GMKtec G3 Plus）约 $330–360 —— HA + 一个小型模型',
          '本地 AI 首选：GEEKOM A9 Max（Ryzen AI 9 HX 370）约 $1,299–1,599 —— 视觉处理最强的 iGPU + NPU',
          '优先内存和强力 iGPU，而非 CPU 主频；内存越多可容纳越大的模型',
          '关于 VRAM 细节，参见 local-llms 硬件指南',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '要点速览', anchor: 'tldr' },
      { label: '快速推荐', anchor: 'quick-picks' },
      { label: 'HA + LLM 需要什么', anchor: 'what-you-need' },
      { label: '5款迷你 PC 对比', anchor: 'mini-pc-picks' },
      { label: '比较', anchor: 'comparison' },
      { label: '适用性一览', anchor: 'ai-capabilities' },
      { label: '适合场景…', anchor: 'best-for' },
      { label: '预算对性能', anchor: 'budget-performance' },
      { label: '该买哪一款', anchor: 'which-to-buy' },
      { label: '总成本与功耗', anchor: 'cost-and-power' },
      { label: '配置注意事项', anchor: 'setup-notes' },
      { label: '常见问题', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Home Assistant 加本地 LLM 的最佳迷你 PC，拥有充足内存和一块强力 iGPU 或 NPU，以在一台机器上运行中枢和一个小型模型。' },
      { type: 'plain-terms', content: '迷你 PC 是一台小而低功耗的电脑，可运行你的整个智能家居加一个本地 AI 模型。最重要的两点是内存（足以容纳模型和中枢）和一块强力的显示芯片或 NPU（以保持 AI 灵敏）。CPU 主频则次要。' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '要点速览',
        isTldr: true,
        items: [
          '优先内存和一块强力的集成 GPU 或 NPU，而非纯粹的 CPU 主频',
          '低功耗的 Intel N150 迷你 PC（约 $330–360）可运行 Home Assistant 和一个小型模型',
          '配强力 iGPU 的 Ryzen 7/9 迷你 PC（2026-10-25 Beelink 标价约 $799）能在中枢旁边处理 7B 模型',
          '配 NPU 的 Ryzen AI 迷你 PC（约 $1,299+）是设备端 AI 与视觉处理的最强选择',
          '一台迷你 PC 可同时运行 Home Assistant、Ollama、Whisper 和 Frigate',
          '关于 VRAM 细节，参见跨集群的 local-llms 硬件指南',
        ],
      },
      quickPicks: {
        id: 'quick-picks',
        title: '快速推荐',
        content:
          '**三种配置可覆盖大多数 Home Assistant + 本地 AI 需求。** 按预算和你想运行的模型大小来选择。',
        items: [
          '**全能最佳 — Beelink SER8（24 GB）：** 在一台机器上运行 Home Assistant、Frigate 以及 Ollama 的 7B 模型。$799 是 2026-10-25 时 Beelink 官方商店 24 GB / 1 TB 配置的美元标价；2026-12-26 时官方商店已不再列出该机型。32 GB 配置价格更高——请查看当前报价。',
          '**预算最佳 — Beelink EQ14 或 GMKtec G3 Plus（Intel N150）：** 以约 $330–360 运行 Home Assistant 加一个小型模型（1–3B）。',
          '**本地 AI 首选 — GEEKOM A9 Max（Ryzen AI 9 HX 370）：** 视觉处理最强的 iGPU 加 NPU；根据配置和经销商，通常约为 $1,299–1,599。',
        ],
        affiliateLinks: [
          { label: 'Beelink SER8（京东）', url: 'https://search.jd.com/Search?keyword=Beelink+SER8', productName: 'Beelink SER8', productCategory: 'Mini PC' },
          { label: '查看 EQ14 价格 →', url: 'https://www.bee-link.com/products/beelink-eq14-n150', productName: 'Beelink EQ14', productCategory: 'Mini PC' },
          { label: 'Beelink EQ14（京东）', url: 'https://search.jd.com/Search?keyword=Beelink+EQ14', productName: 'Beelink EQ14', productCategory: 'Mini PC' },
          { label: '查看 A9 Max 价格 →', url: 'https://www.geekompc.com/geekom-a9-max-mini-pc/', productName: 'GEEKOM A9 Max', productCategory: 'Mini PC' },
          { label: 'GEEKOM A9 Max（京东）', url: 'https://search.jd.com/Search?keyword=GEEKOM+A9+Max', productName: 'GEEKOM A9 Max', productCategory: 'Mini PC' },
        ],
        note: '价格——官方商店美元标价；各地价格会有差异。EQ14、G3 Plus 和 UM890 Pro 核对于 2026-12-26。SER8（8845HS）和 A9 Max（HX 370）的数字记录于 2026-10-25；2026-12-26 时 Beelink 官方商店已不再列出 SER8 8845HS。迷你 PC 价格变化很快，第三方经销商价格（此处未核实）可能不同；购买前请确认当前报价。',
      },
      whatYouNeed: {
        id: 'what-you-need',
        title: '在一台机器上实现 HA + LLM 需要什么',
        content:
          '**你需要足够的内存来容纳模型加 Home Assistant，以及一块强力的 iGPU 或 NPU 来保持模型灵敏。** 对这类工作负载，CPU 主频是次要的。',
        items: [
          '内存：为你想要的模型大小，外加中枢和加载项，留出足够余量。',
          '显示/NPU：一块强力的集成 GPU 或 NPU 可降低 LLM 和 Whisper 的延迟。',
          '存储：若你还运行 Frigate，要为录像留出空间——参见[本地 AI 安防摄像头](/zh/smart-home/local-ai-security-camera)。',
        ],
      },
      productCards: {
        id: 'mini-pc-picks',
        title: '5款迷你 PC 对比',
        content:
          '**三类涵盖大多数需求：轻量 AI 用低功耗 N 系列，7B 模型用配强力 iGPU 的 Ryzen/Core i，高效的设备端 AI 用配 NPU 的迷你 PC。** 以下是本指南中五款具体机型各自的定位，基于其公开规格——而非 PromptQuorum 的独立测试结果。',
        rankedItems: [
          {
            rank: 1,
            name: 'Beelink SER8',
            tagline: 'Home Assistant + 7B 模型的全能最佳选择',
            verdict:
              '搭载 Ryzen 7 8845HS 和 Radeon 780M iGPU，预计是本指南中一台机器同时运行 Home Assistant、Frigate 和 Ollama 上 7B 级模型的最强选择。780M iGPU——而非 NPU——承担本地 LLM 推理的主要工作。根据 llama.cpp 社区在 Vulkan 后端下发布的基准测试，780M 运行 Q4_K_M 量化的 7B 模型时约为 8–18 tokens/s（[GitHub 讨论](https://github.com/ggml-org/llama.cpp/discussions/10879)）——可作为参考区间，并非 PromptQuorum 自行测得的数据。',
            pros: [
              '为 7B 级模型配备强力集成 GPU',
              '24 GB 内存（可升级）为中枢和加载项留出余量',
              '可在一台机器上处理 Home Assistant、Frigate 和 Whisper',
              '相对这一性能级别，待机功耗适中（见比较表）',
              '配备一个 2.5GbE 网口，可提供稳定的有线连接',
            ],
            cons: [
              '比 N150 机型贵',
              'AI 负载下功耗高于低功耗机型',
              '若只需 Home Assistant 而不需要本地 AI，则显得过剩',
            ],
            affiliateLinks: [
              { label: 'Beelink SER8（京东）', url: 'https://search.jd.com/Search?keyword=Beelink+SER8', productName: 'Beelink SER8', productCategory: 'Mini PC' },
            ],
          },
          {
            rank: 2,
            name: 'Beelink EQ14',
            tagline: 'Home Assistant + 小型模型的预算之选',
            verdict:
              'Intel N150 是一款为效率而非吞吐量设计的 6W TDP 芯片——预计能轻松运行 Home Assistant 和 1–3B 模型，但 7B 模型在这类硬件上很可能明显变慢。',
            pros: [
              '本指南中价格最低',
              '待机功耗极低，非常适合 24/7 常开设备',
              '这一功耗级别下近乎无声的运行较为常见',
            ],
            cons: [
              '处理超出小型模型的任务时较慢',
              '内存余量小于 Ryzen 级别机型',
              '若计划为多摄像头添加 Frigate，则不够合适',
            ],
            affiliateLinks: [
              { label: '查看价格 →', url: 'https://www.bee-link.com/products/beelink-eq14-n150' },
              { label: 'Beelink EQ14（京东）', url: 'https://search.jd.com/Search?keyword=Beelink+EQ14', productName: 'Beelink EQ14', productCategory: 'Mini PC' },
            ],
          },
          {
            rank: 3,
            name: 'GMKtec G3 Plus',
            tagline: 'EQ14 的预算替代品',
            verdict:
              '与 EQ14 同为 Intel N150 级别，一个显著区别是：大多数配置中，其内存为用户可更换的 SO-DIMM，而非焊接式——若日后想升级内存，值得留意这一点。',
            pros: [
              '价格与性能表现与 EQ14 相近',
              '部分配置支持内存升级（SO-DIMM，最高 32 GB）',
              '双 M.2 存储扩展，方便存放 Frigate 录像',
            ],
            cons: [
              'AI 性能上限与其他 N150 级别机型相同',
              '可用性与具体配置因经销商而异',
            ],
            affiliateLinks: [
              { label: '查看价格 →', url: 'https://www.gmktec.com/products/nucbox-g3-plus-enhanced-performance-mini-pc-with-intel-n150-processor' },
              { label: 'GMKtec G3 Plus（京东）', url: 'https://search.jd.com/Search?keyword=GMKtec+G3+Plus', productName: 'GMKtec G3 Plus', productCategory: 'Mini PC' },
            ],
          },
          {
            rank: 4,
            name: 'Minisforum UM890 Pro',
            tagline: 'SER8 的性能向替代品',
            verdict:
              '以 TDP 可调至 70W 的 Ryzen 9 8945HS 为核心，配置 32 GB 内存后，预计能提供与 SER8 相近或略高的持续 AI 吞吐量，代价是负载下功耗更高。',
            pros: [
              'TDP 可调，负载下性能更持久',
              '与 SER8 同级别的 iGPU',
              '裸机定价让你可自由选择内存/存储',
            ],
            cons: [
              '持续负载下功耗高于 SER8',
              '裸机版本需另购内存和存储',
              '因进口成本，最终售价可能波动',
            ],
            affiliateLinks: [
              { label: '查看价格 →', url: 'https://store.minisforum.com/products/minisforum-um890pro-mini-pc' },
              { label: 'Minisforum UM890 Pro（京东）', url: 'https://search.jd.com/Search?keyword=Minisforum+UM890+Pro', productName: 'Minisforum UM890 Pro', productCategory: 'Mini PC' },
            ],
          },
          {
            rank: 5,
            name: 'GEEKOM A9 Max',
            tagline: '本地 AI 与设备端视觉处理的最佳之选',
            verdict:
              'Ryzen AI 9 HX 370 将强力的 Radeon 890M iGPU 与专用 NPU 相结合。对本地 LLM 推理而言，预计仍由 iGPU 承担大部分工作——NPU 的优势体现在 Frigate 物体检测这类视觉任务上，而非纯粹的 LLM 吞吐量。',
            pros: [
              '本指南中最强的 iGPU（Radeon 890M）',
              'NPU 可分担 CPU/GPU 的部分视觉检测工作',
              '内存可扩展至 128 GB，可在中枢旁边运行更大的模型',
            ],
            cons: [
              '本指南中价格最高，且差距明显',
              'NPU 并不能显著加速本地 LLM 聊天——不要期待 NPU 带来 LLM 性能提升而购买本机型',
              '性能超出大多数 Home Assistant 配置的实际需求',
            ],
            affiliateLinks: [
              { label: '查看价格 →', url: 'https://www.geekompc.com/geekom-a9-max-mini-pc/' },
              { label: 'GEEKOM A9 Max（京东）', url: 'https://search.jd.com/Search?keyword=GEEKOM+A9+Max', productName: 'GEEKOM A9 Max', productCategory: 'Mini PC' },
            ],
          },
        ],
      },
      comparison: {
        id: 'comparison',
        itemHeadings: true,
        title: '比较',
        content:
          '**根据你的目标模型和预算选择机型。** 价格与功耗数据为近似值，来自厂商信息、官方商店标价和独立硬件评测——购买前请确认当前报价。',
        columns: ['机型', 'CPU', 'GPU/iGPU', '内存（标称配置 / 最大）', '以太网', '存储', '官方标价', '待机/典型功耗', '适合场景'],
        rows: [
          { '机型': '[Beelink EQ14](/smart-home/beelink-eq14-local-ai-review)', 'CPU': 'Intel N150', 'GPU/iGPU': 'Intel UHD（集成）', '内存（标称配置 / 最大）': '16 GB / 最大 16 GB（1 根 SO-DIMM）', '以太网': '2x 2.5GbE', '存储': '2x M.2 NVMe SSD', '官方标价': '约 $359', '待机/典型功耗': '待机约8–10W，负载约21–32W', '适合场景': 'HA + 一个小型模型' },
          { '机型': '[GMKtec G3 Plus](/smart-home/gmktec-g3-plus-local-ai-review)', 'CPU': 'Intel N150', 'GPU/iGPU': 'Intel UHD（集成）', '内存（标称配置 / 最大）': '16 GB / 官方 16 GB，有用户报告可达 32 GB（1 根 SO-DIMM）', '以太网': '1x 2.5GbE', '存储': '2x M.2（2280 NVMe 最高 4TB + 2242 SATA 最高 2TB）', '官方标价': '约 $329.99', '待机/典型功耗': '待机约9–14W，负载约21–32W', '适合场景': 'HA + 一个小型模型，预算灵活' },
          { '机型': '[Beelink SER8](/smart-home/beelink-ser8-local-ai-review)', 'CPU': 'Ryzen 7 8845HS', 'GPU/iGPU': 'Radeon 780M', '内存（标称配置 / 最大）': '24 GB / 最大 256 GB（2 根 DDR5 SO-DIMM）', '以太网': '1x 2.5GbE', '存储': '2x M.2 PCIe 4.0（合计最高 8TB）', '官方标价': '约 $799（24GB/1TB）', '待机/典型功耗': '待机约7–10W，持续 AI 负载约45W以上', '适合场景': 'HA + Frigate + 7B 模型' },
          { '机型': '[Minisforum UM890 Pro](/smart-home/minisforum-um890-pro-local-ai-review)', 'CPU': 'Ryzen 9 8945HS', 'GPU/iGPU': '与 SER8 同级别', '内存（标称配置 / 最大）': '32 GB / 最大 96 GB（2 根 DDR5 SO-DIMM）', '以太网': '2x 2.5GbE', '存储': '2x M.2 NVMe + 外接扩展用 OCuLink', '官方标价': '约 $1,039（32GB/1TB）/ 约 $479（裸机）', '待机/典型功耗': '待机约7–9W，持续负载约54–90W', '适合场景': '类似 SER8，配置更灵活' },
          { '机型': '[GEEKOM A9 Max](/smart-home/geekom-a9-max-local-ai-review)', 'CPU': 'Ryzen AI 9 HX 370', 'GPU/iGPU': 'Radeon 890M + NPU', '内存（标称配置 / 最大）': '32 GB / 最大 128 GB（2 根 DDR5 SO-DIMM）', '以太网': '2x 2.5GbE', '存储': '2x M.2 NVMe SSD', '官方标价': '约 $1,299–1,599 (HX 370)', '待机/典型功耗': '待机约7–9W，典型使用约20–34W', '适合场景': '最强设备端 AI + 视觉处理' },
        ],
        items: [
          '上表 A9 Max 的价格对应 Ryzen AI 9 HX 370 机型。GEEKOM 还销售搭载 Ryzen AI 9 HX 470 的 2026 版，价格更高：[Notebookcheck](https://www.notebookcheck.net/Geekom-releases-A9-Max-2026-globally-with-new-AMD-processor-and-launch-discounts.1295757.0.html) 于2026年5月13日报道，美国发售价为 $1,799（32 GB / 2 TB），建议零售价为 $2,299。购买前请确认当前报价。',
          '关于 VRAM 和量化细节，参见跨集群的[本地 LLM 的最佳迷你 PC](/zh/local-llms/best-mini-pcs-local-llm)。',
          '关于网络的说明：这里的每款机型都至少配备一个 2.5GbE 网口——EQ14、Minisforum UM890 Pro 和 GEEKOM A9 Max 甚至配备两个——如果你同时运行 Home Assistant 和摄像头视频流，使用有线 2.5GbE 连接可以降低网络成为瓶颈的风险。',
        ],
        image: '/images/best-mini-pc-home-assistant-local-ai-class-comparison-hero-zh.webp',
        imageCaption: 'Home Assistant AI用迷你主机分类 -- 内存建议与可运行内容',
      },
      aiCapabilities: {
        id: 'ai-capabilities',
        title: '适用性一览',
        content:
          '**下方评级是基于每款机型公开规格和组件级别得出的预期适用性——并非 PromptQuorum 对这些机型的独立实测基准。请将其作为规划配置的起点，而非保证。** ★★★★★ = 非常适合，★★☆☆☆ = 可用但有限。',
        columns: ['迷你 PC', '本地 AI（7B+）', 'Frigate（摄像头）', '噪音', '价格档位'],
        rows: [
          { '迷你 PC': '[Beelink SER8](/smart-home/beelink-ser8-local-ai-review)', '本地 AI（7B+）': '★★★★☆', 'Frigate（摄像头）': '★★★★☆', '噪音': '安静（小风扇）', '价格档位': '$$$' },
          { '迷你 PC': '[Beelink EQ14](/smart-home/beelink-eq14-local-ai-review)', '本地 AI（7B+）': '★★☆☆☆', 'Frigate（摄像头）': '★★★☆☆', '噪音': '几乎无声', '价格档位': '$' },
          { '迷你 PC': '[GMKtec G3 Plus](/smart-home/gmktec-g3-plus-local-ai-review)', '本地 AI（7B+）': '★★☆☆☆', 'Frigate（摄像头）': '★★★☆☆', '噪音': '几乎无声', '价格档位': '$' },
          { '迷你 PC': '[Minisforum UM890 Pro](/smart-home/minisforum-um890-pro-local-ai-review)', '本地 AI（7B+）': '★★★★☆', 'Frigate（摄像头）': '★★★★☆', '噪音': '安静到中等（负载下升高）', '价格档位': '$$$' },
          { '迷你 PC': '[GEEKOM A9 Max](/smart-home/geekom-a9-max-local-ai-review)', '本地 AI（7B+）': '★★★★★', 'Frigate（摄像头）': '★★★★★', '噪音': '安静到中等', '价格档位': '$$$$' },
        ],
        note: 'Frigate 摄像头数量参考（基于 Frigate 官方规划文档，并非 PromptQuorum 的测试）：在这些机型上，仅靠 CPU 检测在超过 1–2 路摄像头后就会吃力——Frigate 文档建议，超出轻度、低频使用场景后应采用硬件加速检测（通过 iGPU、Coral USB 加速器，或支持 OpenVINO 的 NPU）。一般经验：N150 级机型配合 GPU/Coral 辅助检测可合理应对少量摄像头（2–4 路）；使用 GPU 加速检测的 Ryzen 780M/890M 级机型在需要考虑专用 NVR 硬件之前，可合理处理中等数量的摄像头（大约 6–10 路）。实际可支持的摄像头数量、分辨率和帧率请参考 Frigate 的规划指南。',
      },
      decisionFilters: {
        id: 'best-for',
        title: '适合场景…',
        items: [
          '**预算约 $330–360：** Intel N150 机型（Beelink EQ14 或 GMKtec G3 Plus）可满足 Home Assistant 加一个小型模型。',
          '**想同时运行 7B 模型和 Frigate：** 升级到配强力 iGPU 的 Ryzen 7/9 迷你 PC——Beelink SER8 或 Minisforum UM890 Pro。',
          '**想要安静、低功耗、24/7 常开且不需要大型模型：** N150 机型待机功耗最低，且通常近乎无声。',
          '**想要最强的设备端 AI 与视觉处理：** GEEKOM A9 Max 强力 iGPU 与 NPU 的组合是这里能力最强的选择，价格也最高。',
        ],
      },
      budgetPerformance: {
        id: 'budget-performance',
        title: '预算对性能',
        content:
          '**购买能以可接受延迟运行你目标模型的最便宜机器——通常是为 7B 模型配强力 iGPU 的 Ryzen/Core i 迷你 PC。** 不要为用不上的 CPU 或 NPU 性能多花钱——具体场景的直接建议见下方的[该买哪一款](#which-to-buy)。',
        items: [
          '预算型：为 HA 加一个极小模型选低功耗 N150 机器。',
          '均衡型：为 7B 模型选配强力 iGPU 的 Ryzen 7/9 迷你 PC。',
          '关于更广泛的硬件决策（Pi 对迷你 PC 对 NAS），参见[本地智能家居的最佳硬件](/zh/smart-home/best-hardware-for-local-smart-home)。',
        ],
        image: '/images/best-mini-pc-home-assistant-local-ai-pick-guide-hero-zh.webp',
        imageCaption: '预算与性能的选择 -- 购买适合你模型的最便宜设备',
      },
      whichToBuy: {
        id: 'which-to-buy',
        title: '该买哪一款',
        content:
          '**按实际工作负载选择机型，而不是买能买到的最强机型。**',
        items: [
          '若 Home Assistant 是唯一工作负载：购买 Beelink EQ14 或 GMKtec G3 Plus。',
          '若想在一台机器上同时运行 Home Assistant 和本地 7B 模型：购买 Beelink SER8（24 GB 配置）。',
          '若本地 AI 性能是首要考量且预算允许：升级到 GEEKOM A9 Max 或 Minisforum UM890 Pro。',
          '若使用多摄像头运行 Frigate：优先考虑用于录像的内存和存储，而非单纯的 CPU 速度——存储规划参见[本地 AI 安防摄像头](/zh/smart-home/local-ai-security-camera)。',
        ],
        callouts: [
          { type: 'warning', text: '如果你只需要 Home Assistant 和少量自动化，不要购买 SER8 或类似价位的机型——N150 机型便宜得多，且足以满足这类需求。' },
          { type: 'warning', text: '如果你的目标是同时流畅运行 7B 级模型、Whisper 和 Frigate，不要购买 N150 机型——在这种组合负载下预计会感到明显变慢。' },
          { type: 'warning', text: '不要期待 GEEKOM A9 Max 的 NPU 能加速本地 LLM 聊天而购买它——这部分工作主要由 iGPU 承担；NPU 的优势主要体现在 Frigate 这类视觉任务上。' },
        ],
      },
      costAndPower: {
        id: 'cost-and-power',
        title: '总成本与功耗',
        content:
          '**硬件是主要的前期成本——核心软件栈是免费的。** Home Assistant、Ollama 和 Frigate 是免费的开源软件，许多本地模型也可按各自的许可证免费下载；迷你 PC 是主要的预算项，电费和录像存储则是运行成本。',
        items: [
          '**按级别划分的硬件成本：** 预算型 N150 机型约 $330–360；均衡型 Ryzen 7/9 机型约 $799（官方商店 24 GB/1 TB，2026-10-25）；顶配 NPU 机型约 $1,299–1,599。',
          '**24/7 设备的功耗：** 本指南中五款机型的待机功耗大体相近（约 7–14W），但持续 AI 推理负载下差异更大——N150 机型在负载下的功耗（约21–32W）明显低于运行 7B 模型的 Ryzen 7/9 机型（约45W 或更高）。对于全天候运行的设备，这一差异在一年内累积下来，比峰值基准性能更重要。',
          '厂商公布的 TDP 数值划定了上限（N150：6W；8845HS/8945HS：45W，部分主板可调至 70W；HX 370：可调 15–54W）——实际功耗取决于工作负载和 BIOS 电源模式设置。',
        ],
      },
      setupNotes: {
        id: 'setup-notes',
        title: '配置注意事项',
        content:
          '**运行 Home Assistant OS 或容器，安装 Ollama，并确认推理使用了 iGPU/NPU。** 为可靠性，把机器有线连接到你的网络。',
        items: [
          '安装 Home Assistant——参见[入门](/zh/smart-home/home-assistant-getting-started)。',
          '安装 Ollama 并拉取一个小型模型——参见[如何安装 Ollama](/zh/local-llms/how-to-install-ollama)。',
          '把 Ollama 接入 Home Assistant——参见[Ollama 集成指南](/zh/smart-home/home-assistant-ollama-integration)。',
        ],
        note: '推荐软件方案：如果只用于单一用途，直接安装 Home Assistant OS（HAOS）是最简单的方式——你只需以最少的麻烦管理自己的更新和插件。如果你希望 Frigate、Ollama 和 Home Assistant 在同一台机器上作为可独立更新的服务运行，或计划以后添加其他自托管应用，使用 Proxmox（或类似的虚拟化平台）——将 HAOS 放入专用虚拟机、Frigate/Ollama 放入容器——配置更复杂，但灵活性更高。关于 Ollama 的具体建议：下载一个量化模型（对于内存有限的机器，Q4_K_M 是合理的默认选择），并确认已启用 GPU 卸载——在 AMD iGPU 上，这通常意味着确认使用的是 Vulkan 或 ROCm 后端，而不是回退到慢得多的纯 CPU 推理。',
      },
      faqSection: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          { q: '一台迷你 PC 能同时做 Home Assistant 和本地 LLM 吗？', a: '能。一台内存足够、配强力集成 GPU 或 NPU 的迷你 PC 可同时运行 Home Assistant 和一个小型本地 LLM，并能加入 Whisper 和 Frigate。这种单机方式是获得本地 AI 智能家居最简单的途径。' },
          { q: '我需要多少内存？', a: '足以容纳你的目标模型，外加 Home Assistant 和任何加载项。小型模型只需不多的内存，而要在中枢旁边从容运行 7B 模型则受益于充裕内存。把内存匹配到你计划运行的最大模型。' },
          { q: 'Home Assistant 迷你 PC 选 Intel 还是 AMD？', a: '两者都行。低功耗的 Intel N 系列机器在轻量使用上最便宜；配强力集成 GPU 的 AMD Ryzen 或 Intel Core i 迷你 PC 能更好地处理 7B 模型。按你想要的模型大小和延迟来选。' },
          { q: '能运行本地 LLM 的最便宜迷你 PC 是哪台？', a: '低功耗的 Intel N 系列迷你 PC 是能运行 Home Assistant 加一个非常小模型的最便宜机型，尽管响应较慢。要想 7B 级助手更灵敏，就升级到配强力 iGPU 的 Ryzen 或 Core i 迷你 PC。' },
          { q: '包含软件在内，整套配置需要多少钱？', a: '硬件是主要的前期成本。Home Assistant、Ollama 和 Frigate 是免费的开源软件，许多本地模型也可按各自的许可证免费下载（商业使用请查看每个模型的许可证）。运行成本包括电费，以及（如果你录制视频）存储空间。硬件价格从 N150 机型的约 $330，到本指南中配备 NPU 的最强选项的约 $1,299 以上不等。' },
          { q: 'Home Assistant Green 还是迷你 PC？', a: '这取决于你是否想要本地 AI。Home Assistant Green 是官方即插即用的盒子，仅用于自动化就已足够。在同一设备上通过 Ollama 运行本地语言模型、运行 Frigate 目标检测或 Whisper，超出了它的设计范围；为此，你通常需要再添加一台迷你 PC，或在网络中的另一台机器上运行这些服务。如果你现在只想用 Home Assistant，但打算以后再上本地 AI，那么一台约 $330 起的 Intel N150 迷你 PC 可以避免重复购买。' },
          { q: '有预装 Home Assistant 的迷你 PC 吗？', a: '偶尔有，但很少值得为此多花钱。官方的预装方案是项目自己的 Home Assistant 设备；普通迷你 PC 上的预装系统多半只是为一个你自己约 15 分钟就能完成的步骤加价。Home Assistant OS 以镜像形式写入 U 盘，然后直接安装到设备上。与是否预装相比，与你的目标相匹配的内存和存储更重要。' },
          { q: '为 Home Assistant 选购迷你 PC 时应该看什么？', a: '四点：内存、存储、网络和 TDP。单独运行 Home Assistant 有 8 GB 就够；如果要在旁边再运行 7B 级模型，16 GB 是下限，32 GB 才从容。用 NVMe SSD 而不是 eMMC 可以避免数据库瓶颈。接入多路摄像头时，2.5 Gbit 以太网更有帮助。TDP 决定持续功耗和噪音：Intel N 系列为 6 W，而 Ryzen 7/9 机型为 45 W 甚至更高。' },
          { q: '有适合 Home Assistant 的无风扇迷你 PC 吗？', a: '完全无风扇的机箱属于另一类，通常更贵。本指南中的入门级 N150 机型并非无风扇，但日常使用中近乎无声：在 6 W TDP 下，风扇平时几乎听不到。对放在起居空间的设备来说，这是实际决定因素。45–70 W 的 Ryzen 7/9 机型在 AI 负载下噪音明显，适合放在设备间。' },
          { q: '哪种电脑适合运行 Home Assistant？', a: '这里的迷你 PC、电脑和台式机是同一回事：选择取决于目标，而不是外形。Home Assistant 加一个小型模型，约 $330 起的 Intel N150 迷你 PC 就够了。要同时运行 Frigate 目标检测和 7B 模型，32 GB 内存的 Ryzen 7/9 机型才是合适的级别，例如 Beelink SER8；其 24 GB 配置约 $799，32 GB 价格更高。只有当语言模型需要长期在设备本地运行时，NPU 机型才物有所值。' },
          { q: 'Home Assistant 选 Intel N100 还是 N150？', a: '两者都够用。N150 是同一能效级别的较新版本，时钟频率略高；约 6 W 的 TDP 不变。对于自动化、加载项和小型模型，两者在日常使用中差别不大。它们也有同样的上限：要让 7B 级模型配合 Frigate 流畅运行，这一级别的性能偏弱。' },
          { q: '迷你 PC 适合在家庭网络中充当 AI 和智能家居服务器吗？', a: '适合，但不是入门级。32 GB 内存的 Ryzen 7/9 机型可以通过 Ollama 在家庭网络中提供兼容 OpenAI 的接口，Home Assistant 和其他设备都能共用。持续负载下，N150 机型功耗约 21–32 W，Ryzen 机型则明显更高。N150 机型只适合作为运行极小模型的 AI 服务器。' },
        ],
      },
      unitReviews: {
        id: 'unit-reviews',
        title: '各款迷你主机的详细信息',
        content:
          '**下方每款迷你 PC 都有专门页面，涵盖配置、兼容性和购买注意事项。**',
        items: [
          '[Beelink SER8 — 完整信息](/smart-home/beelink-ser8-local-ai-review)',
          '[GEEKOM A9 Max — 完整信息](/smart-home/geekom-a9-max-local-ai-review)',
          '[Minisforum UM890 Pro — 完整信息](/smart-home/minisforum-um890-pro-local-ai-review)',
          '[Beelink EQ14 — 完整信息](/smart-home/beelink-eq14-local-ai-review)',
          '[GMKtec G3 Plus — 完整信息](/smart-home/gmktec-g3-plus-local-ai-review)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[本地智能家居的最佳硬件](/zh/smart-home/best-hardware-for-local-smart-home) — Pi 对迷你 PC 对 NAS 对服务器',
          '[用本地LLM运行你的智能家居](/zh/smart-home/local-llm-smart-home-complete-guide) — 这台机器运行什么',
          '[把 Ollama 连接到 Home Assistant](/zh/smart-home/home-assistant-ollama-integration) — 把模型接入',
          '[本地 LLM 的最佳迷你 PC](/zh/local-llms/best-mini-pcs-local-llm) — 跨集群：VRAM 与硬件细节',
          '[本地 AI 安防摄像头](/zh/smart-home/local-ai-security-camera) — Frigate 的存储与摄像头数量规划',
          '[Home Assistant 本地监控阳台太阳能（无云端）](/zh/balcony-solar/home-assistant-balcony-solar-no-cloud) — 在同一台设备上本地监控太阳能输出',
          '[NVIDIA Jetson Orin Nano智能家居AI评测（2026年）](/zh/smart-home/nvidia-jetson-orin-nano-smart-home-review) — 迷你 PC 之外的 GPU 方案',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Home Assistant + 本地 AI 的最佳迷你 PC（2026）',
      description: '2026年 Home Assistant 最佳迷你 PC：Beelink SER8、预算款 Intel N150（约 $330–360）、AI 用 GEEKOM A9 Max。',
      url: 'https://www.promptquorum.com/zh/smart-home/best-mini-pc-home-assistant-local-ai',
      inLanguage: 'zh',
      author: { '@type': 'Organization', name: 'PromptQuorum' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-06-04',
      dateModified: '2026-12-13',
      about: [{ '@type': 'Thing', name: '迷你 PC' }, { '@type': 'Thing', name: 'Home Assistant' }, { '@type': 'Thing', name: '本地 LLM' }],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'zh',
      mainEntity: [
        { '@type': 'Question', name: '一台迷你 PC 能同时做 Home Assistant 和本地 LLM 吗？', acceptedAnswer: { '@type': 'Answer', text: '能。一台内存足够、配强力集成 GPU 或 NPU 的迷你 PC 可同时运行 Home Assistant 和一个小型本地 LLM，并能加入 Whisper 和 Frigate。' } },
        { '@type': 'Question', name: '我需要多少内存？', acceptedAnswer: { '@type': 'Answer', text: '足以容纳你的目标模型，外加 Home Assistant 和加载项。小型模型只需不多内存；从容运行 7B 模型则受益于充裕内存。' } },
        { '@type': 'Question', name: 'Home Assistant 迷你 PC 选 Intel 还是 AMD？', acceptedAnswer: { '@type': 'Answer', text: '两者都行。低功耗 Intel N 系列在轻量使用上最便宜；配强力 iGPU 的 AMD Ryzen 或 Intel Core i 能更好地处理 7B 模型。' } },
        { '@type': 'Question', name: '能运行本地 LLM 的最便宜迷你 PC 是哪台？', acceptedAnswer: { '@type': 'Answer', text: '低功耗 Intel N 系列迷你 PC 可运行 Home Assistant 加一个非常小的模型，但较慢。要 7B 助手更灵敏，就升级到配强力 iGPU 的 Ryzen 或 Core i。' } },
        { '@type': 'Question', name: '包含软件在内，整套配置需要多少钱？', acceptedAnswer: { '@type': 'Answer', text: '硬件是主要的前期成本。Home Assistant、Ollama 和 Frigate 是免费的开源软件，许多本地模型也可按各自的许可证免费下载（商业使用请查看每个模型的许可证）。运行成本包括电费，以及（如果你录制视频）存储空间。硬件价格从 N150 机型的约 $330，到本指南中配备 NPU 的最强选项的约 $1,299 以上不等。' } },
        { '@type': 'Question', name: 'Home Assistant Green 还是迷你 PC？', acceptedAnswer: { '@type': 'Answer', text: '这取决于你是否想要本地 AI。Home Assistant Green 是官方即插即用的盒子，仅用于自动化就已足够。在同一设备上通过 Ollama 运行本地语言模型、运行 Frigate 目标检测或 Whisper，超出了它的设计范围；为此，你通常需要再添加一台迷你 PC，或在网络中的另一台机器上运行这些服务。如果你现在只想用 Home Assistant，但打算以后再上本地 AI，那么一台约 $330 起的 Intel N150 迷你 PC 可以避免重复购买。' } },
        { '@type': 'Question', name: '有预装 Home Assistant 的迷你 PC 吗？', acceptedAnswer: { '@type': 'Answer', text: '偶尔有，但很少值得为此多花钱。官方的预装方案是项目自己的 Home Assistant 设备；普通迷你 PC 上的预装系统多半只是为一个你自己约 15 分钟就能完成的步骤加价。Home Assistant OS 以镜像形式写入 U 盘，然后直接安装到设备上。与是否预装相比，与你的目标相匹配的内存和存储更重要。' } },
        { '@type': 'Question', name: '为 Home Assistant 选购迷你 PC 时应该看什么？', acceptedAnswer: { '@type': 'Answer', text: '四点：内存、存储、网络和 TDP。单独运行 Home Assistant 有 8 GB 就够；如果要在旁边再运行 7B 级模型，16 GB 是下限，32 GB 才从容。用 NVMe SSD 而不是 eMMC 可以避免数据库瓶颈。接入多路摄像头时，2.5 Gbit 以太网更有帮助。TDP 决定持续功耗和噪音：Intel N 系列为 6 W，而 Ryzen 7/9 机型为 45 W 甚至更高。' } },
        { '@type': 'Question', name: '有适合 Home Assistant 的无风扇迷你 PC 吗？', acceptedAnswer: { '@type': 'Answer', text: '完全无风扇的机箱属于另一类，通常更贵。本指南中的入门级 N150 机型并非无风扇，但日常使用中近乎无声：在 6 W TDP 下，风扇平时几乎听不到。对放在起居空间的设备来说，这是实际决定因素。45–70 W 的 Ryzen 7/9 机型在 AI 负载下噪音明显，适合放在设备间。' } },
        { '@type': 'Question', name: '哪种电脑适合运行 Home Assistant？', acceptedAnswer: { '@type': 'Answer', text: '这里的迷你 PC、电脑和台式机是同一回事：选择取决于目标，而不是外形。Home Assistant 加一个小型模型，约 $330 起的 Intel N150 迷你 PC 就够了。要同时运行 Frigate 目标检测和 7B 模型，32 GB 内存的 Ryzen 7/9 机型才是合适的级别，例如 Beelink SER8；其 24 GB 配置约 $799，32 GB 价格更高。只有当语言模型需要长期在设备本地运行时，NPU 机型才物有所值。' } },
        { '@type': 'Question', name: 'Home Assistant 选 Intel N100 还是 N150？', acceptedAnswer: { '@type': 'Answer', text: '两者都够用。N150 是同一能效级别的较新版本，时钟频率略高；约 6 W 的 TDP 不变。对于自动化、加载项和小型模型，两者在日常使用中差别不大。它们也有同样的上限：要让 7B 级模型配合 Frigate 流畅运行，这一级别的性能偏弱。' } },
        { '@type': 'Question', name: '迷你 PC 适合在家庭网络中充当 AI 和智能家居服务器吗？', acceptedAnswer: { '@type': 'Answer', text: '适合，但不是入门级。32 GB 内存的 Ryzen 7/9 机型可以通过 Ollama 在家庭网络中提供兼容 OpenAI 的接口，Home Assistant 和其他设备都能共用。持续负载下，N150 机型功耗约 21–32 W，Ryzen 机型则明显更高。N150 机型只适合作为运行极小模型的 AI 服务器。' } },
      ],
    },
  },
}
