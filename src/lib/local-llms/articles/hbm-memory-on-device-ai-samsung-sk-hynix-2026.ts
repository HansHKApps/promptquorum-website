// Slug: hbm-memory-on-device-ai-samsung-sk-hynix-2026
import type { Language } from "@/lib/blog/blogContent";
import type { LLMArticle } from "@/lib/local-llms/types";

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'monthly',
    next_refresh_due: '2027-01-01',
    last_full_refresh: '2026-12-13',
    current_hardware_mentioned: ['LPDDR5X', 'LPDDR5X-PIM', 'LPDDR6', 'HBM3E', 'HBM4', 'HBM4E', 'Exynos 2600', 'Nvidia H100/H200'],
    designSkin: 'hub',
    theme: 'Hardware & Performance',
    heroImage: '/images/hbm-memory-on-device-ai-samsung-sk-hynix-2026-overview-hero-en.webp',
    title: 'On-Device AI & Memory: Why HBM Memory Drives Local AI Speed (2026)',
    seoTitle: 'HBM vs LPDDR5X Memory: On-Device AI Bandwidth Explained',
    intro: 'Memory bandwidth, not compute TOPS, usually limits how fast a local LLM writes text. A phone-class LPDDR5X setup (10.7 Gbps on a 64-bit bus) peaks at 85.6 GB/s; a single HBM3E stack reaches about 1.2 TB/s, 14x more, and an Nvidia H200 combines its stacks into 4.8 TB/s. SK hynix, Samsung and Micron make HBM: Counterpoint Research put Q3 2026 HBM revenue share at 44%, 35% and 21%. In August 2026 Samsung also showed LPDDR5X-PIM (Processing-In-Memory), which reached 3.01x the token throughput of standard LPDDR5X in Samsung\'s own test. This guide explains the memory bottleneck, the difference between LPDDR and HBM, and what it means for on-device AI.',
    metaDescription: 'HBM vs LPDDR5X: Memory bandwidth is the AI bottleneck. SK Hynix HBM4 vs Samsung LPDDR5X-PIM (Samsung test: 3x token throughput). Why on-device AI is slow and data-center AI is fast.',
    publishDate: '2026-06-15',
    dateModified: '2026-12-13',
    readTime: '11 min read',
    educationalLevel: 'Advanced',
    audience: 'AI engineers, hardware designers, anyone curious about why local AI is slower than cloud AI',
    primaryTerm: 'HBM memory on-device AI',
    targetKeywords: ['hbm memory', 'hbm4 bandwidth', 'lpddr5x bandwidth', 'lpddr5x-pim', 'memory bandwidth bottleneck', 'on device ai speed', 'sk hynix', 'samsung hbm'],
    leadAnswerBlock: '**LLM text generation (the decode phase) is mostly bandwidth-bound: the ceiling in tokens/sec ≈ memory bandwidth ÷ model size in bytes. LPDDR5X at 85.6 GB/s caps a 3.5 GB model (7B, Q4) at about 24 tokens/sec; one HBM3E stack at about 1.2 TB/s raises that ceiling about 14x. HBM4 (more than 2 TB/s per stack) is in mass production, and SK hynix, Samsung and Micron split Q3 2026 HBM revenue 44% / 35% / 21% (Counterpoint Research). On the phone side, Samsung\'s LPDDR5X-PIM ran Llama-3.1-8B at 81.3 tokens/sec versus 27.0 on standard LPDDR5X in its Hot Chips 2026 test. These are ceilings and vendor results; PromptQuorum has not tested them.**',
    quickAnswerTop: {
      en: {
        question: 'Why is on-device AI so much slower than cloud AI?',
        answer: 'Memory bandwidth. To write each token, the chip reads the model weights again, so speed is capped by how fast memory delivers them. Phone-class LPDDR5X (85.6 GB/s) has 14x less bandwidth than one HBM3E stack (about 1.2 TB/s), and data-center GPUs use several stacks. Samsung\'s LPDDR5X-PIM computes inside the memory chip and narrows part of the gap.',
        bullets: [
          'Ceiling: tokens/sec ≈ memory bandwidth ÷ model size in bytes (decode phase)',
          '7B model in FP16 (14 GB) at 85.6 GB/s: about 6 tokens/sec; in Q4 (3.5 GB): about 24',
          'One HBM3E stack (about 1.2 TB/s): about 88 tokens/sec for 7B FP16, about 351 for Q4',
          'Q3 2026 HBM revenue share: SK hynix 44%, Samsung 35%, Micron 21% (Counterpoint Research)',
          'Samsung LPDDR5X-PIM: 81.3 vs 27.0 tokens/sec on Llama-3.1-8B in Samsung\'s own test',
          'HBM4 is in mass production; it goes into AI accelerators, not phones',
        ],
        updatedDate: '2026-12-13'
      }
    },
    toc: [
      { label: 'Key Takeaways', anchor: '#key-takeaways' },
      { label: 'Why Memory Bandwidth Determines AI Speed', anchor: '#why-memory-matters' },
      { label: 'Memory Bandwidth Comparison: LPDDR5X vs HBM', anchor: '#bandwidth-table' },
      { label: 'LPDDR5X Bandwidth by Speed and Bus Width', anchor: '#lpddr5x-bandwidth' },
      { label: 'LPDDR vs HBM: What Is the Difference?', anchor: '#lpddr-vs-hbm' },
      { label: 'Samsung and SK Hynix: Who Makes What', anchor: '#samsung-sk-hynix-roles' },
      { label: 'On-Device AI Limits on the Galaxy S26', anchor: '#on-device-limits' },
      { label: 'Data Center vs. Phone: The 14x Bandwidth Gap', anchor: '#datacenter-vs-phone' },
      { label: 'Memory Roadmap: HBM4 and LPDDR6', anchor: '#future-roadmap' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Sources', anchor: '#sources' },
      { label: 'Related Reading', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Memory bandwidth, not TOPS, usually limits the decode phase. The ceiling is bandwidth ÷ model size: a 7B model in Q4 (3.5 GB) on 85.6 GB/s cannot exceed about 24 tokens/sec.',
          'One HBM3E stack delivers about 1.2 TB/s, 14x the phone figure. A full GPU combines stacks: Nvidia lists 3.35 TB/s for the H100 SXM and 4.8 TB/s for the H200.',
          'HBM market, Q3 2026 by revenue (Counterpoint Research): SK hynix 44%, Samsung 35%, Micron 21%. SK hynix still leads, but its share was 56% a year earlier.',
          'Samsung presented LPDDR5X-PIM at Hot Chips 2026: 81.3 vs 27.0 tokens/sec on Llama-3.1-8B (3.01x throughput, 2.28x shorter run time) on its own edge AI accelerator chip.',
          'Phones will keep trailing data-center GPUs for large models: HBM needs very wide interfaces and advanced packaging that phone designs do not use.',
          'For phones, smaller and quantized models remain the practical lever. PIM is an extra option that is not yet in a shipping phone.',
        ]
      },
      'why-memory-matters': {
        id: 'why-memory-matters',
        title: 'Why Memory Bandwidth Determines AI Speed',
        content: [
          'During the decode phase, an LLM produces one token at a time, and for each token the processor reads the model weights from memory. The usual bottleneck is how fast those bytes arrive, not how many operations the NPU or GPU can run.',
          'Simplified formula: maximum tokens/sec = memory bandwidth ÷ model size in bytes. Model size = parameters × bytes per weight. A 7B model in FP16 (2 bytes per weight) is about 14 GB, so 85.6 GB/s gives a ceiling of about 6 tokens/sec.',
          'Quantization changes the result. Q4 (about 0.5 bytes per weight) shrinks a 7B model to about 3.5 GB, so the same memory has a ceiling of about 24 tokens/sec. Real speeds are lower than the ceiling.',
          'A GPU with more bandwidth raises the ceiling in proportion: at about 1.2 TB/s for one HBM3E stack, the 7B Q4 ceiling is about 351 tokens/sec. Large models are not limited to data centers, but they need both enough memory capacity and enough bandwidth.',
          'Prompt processing and training lean much more on compute. Token-by-token generation for a single user is where bandwidth matters most.',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'LLM decode is memory-bandwidth-bound: the ceiling is bandwidth ÷ model size. 85.6 GB/s vs about 1.2 TB/s per HBM3E stack is a 14x gap.' },
          { type: 'plain-terms', text: 'Think of a factory: compute is the workers, memory bandwidth is the delivery line. More workers do not help if parts arrive at the same rate.' }
        ],
      },
      'bandwidth-table': {
        id: 'bandwidth-table',
        title: 'Memory Bandwidth Comparison: LPDDR5X vs HBM',
        image: '/images/hbm-bandwidth-comparison-en.svg',
        imageCaption: 'Peak bandwidth: LPDDR5X 85.6 GB/s (10.7 Gbps, 64-bit) against HBM2E, HBM3, HBM3E, HBM4 and HBM4E per stack. Token figures are calculated ceilings, not measurements.',
        columns: ['Memory Type', 'Bandwidth', 'Used In', 'Tokens/sec (7B FP16)', 'Tokens/sec (7B Q4)'],
        rows: [
          { 'Memory Type': 'LPDDR5X 10.7 Gbps', 'Bandwidth': '85.6 GB/s (64-bit)', 'Used In': 'Galaxy S26 class phones', 'Tokens/sec (7B FP16)': 'max. ~6', 'Tokens/sec (7B Q4)': 'max. ~24' },
          { 'Memory Type': 'HBM2E', 'Bandwidth': '~460 GB/s per stack', 'Used In': 'Nvidia A100 80GB (2 TB/s total)', 'Tokens/sec (7B FP16)': 'max. ~33', 'Tokens/sec (7B Q4)': 'max. ~131' },
          { 'Memory Type': 'HBM3', 'Bandwidth': '~819 GB/s per stack', 'Used In': 'Nvidia H100 SXM (3.35 TB/s total)', 'Tokens/sec (7B FP16)': 'max. ~59', 'Tokens/sec (7B Q4)': 'max. ~234' },
          { 'Memory Type': 'HBM3E', 'Bandwidth': '~1.2 TB/s per stack', 'Used In': 'Nvidia H200 (4.8 TB/s total)', 'Tokens/sec (7B FP16)': 'max. ~88', 'Tokens/sec (7B Q4)': 'max. ~351' },
          { 'Memory Type': 'HBM4', 'Bandwidth': '>2 TB/s per stack', 'Used In': 'AI accelerators, in mass production', 'Tokens/sec (7B FP16)': '>143', 'Tokens/sec (7B Q4)': '>571' },
          { 'Memory Type': 'HBM4E', 'Bandwidth': 'up to 3.6–4 TB/s per stack', 'Used In': 'Samples from May/June 2026', 'Tokens/sec (7B FP16)': 'max. ~257', 'Tokens/sec (7B Q4)': 'max. ~1,029' },
          { 'Memory Type': 'LPDDR5X-PIM', 'Bandwidth': '76.8 GB/s; 614 GB/s internal', 'Used In': 'Samsung test chip, not in phones yet', 'Tokens/sec (7B FP16)': 'not measured', 'Tokens/sec (7B Q4)': 'Llama-3.1-8B: 81.3 / 27.0' },
          { 'Memory Type': 'LPDDR6', 'Bandwidth': '~114–154 GB/s (96-bit)', 'Used In': 'First phone chip validation, Sep 2026', 'Tokens/sec (7B FP16)': 'max. ~8–11', 'Tokens/sec (7B Q4)': 'max. ~33–44' },
        ],
      },
      'lpddr5x-bandwidth': {
        id: 'lpddr5x-bandwidth',
        title: 'LPDDR5X Bandwidth by Speed and Bus Width',
        content: [
          'Peak bandwidth = data rate × bus width ÷ 8. The same LPDDR5X generation can therefore give very different figures: a laptop or mini PC with a 256-bit bus has four times the bandwidth of a 64-bit design at the same data rate.',
          'The table shows calculated theoretical peaks. Delivered bandwidth is lower, because the memory is shared with the CPU, GPU and other blocks and access patterns are never ideal. Check the real bus width of a device before comparing it.',
        ],
        columns: ['Data rate', '64-bit', '128-bit', '256-bit'],
        rows: [
          { 'Data rate': '8,533 MT/s', '64-bit': '68.3 GB/s', '128-bit': '136.5 GB/s', '256-bit': '273.1 GB/s' },
          { 'Data rate': '9,600 MT/s', '64-bit': '76.8 GB/s', '128-bit': '153.6 GB/s', '256-bit': '307.2 GB/s' },
          { 'Data rate': '10,700 MT/s', '64-bit': '85.6 GB/s', '128-bit': '171.2 GB/s', '256-bit': '342.4 GB/s' },
          { 'Data rate': '12,700 MT/s', '64-bit': '101.6 GB/s', '128-bit': '203.2 GB/s', '256-bit': '406.4 GB/s' },
        ],
      },
      'lpddr-vs-hbm': {
        id: 'lpddr-vs-hbm',
        title: 'LPDDR vs HBM: What Is the Difference?',
        content: [
          'LPDDR (Low-Power DDR) is built for power efficiency and compact devices. HBM (High Bandwidth Memory) stacks DRAM dies and connects them through a very wide interface next to the processor.',
        ],
        columns: ['Property', 'LPDDR5X', 'HBM3E / HBM4'],
        rows: [
          { 'Property': 'Interface width', 'LPDDR5X': '64-bit typical in phones', 'HBM3E / HBM4': '1,024-bit / 2,048-bit per stack' },
          { 'Property': 'Construction', 'LPDDR5X': 'Package on or beside the SoC', 'HBM3E / HBM4': 'Stacked dies joined by TSVs' },
          { 'Property': 'Peak bandwidth', 'LPDDR5X': '85.6 GB/s (10.7 Gbps, 64-bit)', 'HBM3E / HBM4': 'About 1.2 / over 2 TB/s per stack' },
          { 'Property': 'Main goal', 'LPDDR5X': 'Low power and low cost', 'HBM3E / HBM4': 'Maximum bandwidth' },
          { 'Property': 'Typical devices', 'LPDDR5X': 'Phones, laptops, edge chips', 'HBM3E / HBM4': 'AI GPUs and accelerators' },
        ],
      },
      'samsung-sk-hynix-roles': {
        id: 'samsung-sk-hynix-roles',
        title: 'Samsung and SK Hynix: Who Makes What',
        content: [
          '**SK hynix: HBM revenue leader.** Counterpoint Research puts SK hynix at 44% of HBM revenue in Q3 2026, down from 56% a year earlier. The company says HBM4 mass production and customer supply started in Q2 2026. It shipped 12-layer HBM4E samples on June 18, 2026, rated up to 16 Gbps per pin, and has shown a 16-layer 48 GB HBM4 stack.',
          '**Samsung: fast-rising HBM share and LPDDR5X-PIM.** Samsung reached 35% of HBM revenue in Q3 2026, up from 23% a year earlier. It began HBM4 mass production in February 2026 and announced 12-layer HBM4E samples on May 29, 2026, at up to 3.6 TB/s per stack.',
          '**LPDDR5X-PIM test.** At Hot Chips 2026 Samsung reported 81.3 vs 27.0 tokens/sec on Llama-3.1-8B, with 614 GB/s of internal PIM bandwidth against 76.8 GB/s on the normal path. The 16 GB part uses the standard 561-ball package, and software support is still needed.',
          '**Micron: the third HBM supplier.** Micron held 21% of HBM revenue in Q3 2026. None of the three supplies the GPU compute itself; accelerator designers such as Nvidia and AMD buy the memory and package it with their chips.',
          '**Timeline.** HBM4 is in mass production now, HBM4E is at the sampling stage, and LPDDR5X-PIM is demonstrated silicon without an announced phone design win. JEDEC work on LPDDR6-PIM is ongoing.',
        ],
      },
      'on-device-limits': {
        id: 'on-device-limits',
        title: 'On-Device AI Limits on the Galaxy S26',
        content: [
          'Galaxy S26 models are reported to use LPDDR5X at up to 10.7 Gbps. On a 64-bit bus that is 85.6 GB/s; Samsung does not publish a bandwidth figure for the Exynos 2600. PromptQuorum has not tested LLM speed on this phone.',
          'A 7B model in Q4 (about 3.5 GB) has a ceiling of about 24 tokens/sec at that bandwidth. A 13B model in Q4 (about 6.5 GB) drops to about 13 tokens/sec and takes a large part of a 12 GB phone\'s memory.',
          'Capacity is the second limit. A 70B model in Q4 needs roughly 35–40 GB, far more than a phone has.',
          'Quantization is essential. Q4 is a common balance of size and quality; lower bit depths save space and lose quality. See [how much VRAM local LLMs need](/local-llms/how-much-vram-local-llm).',
          'Good fits are autocomplete, short summaries, transcription and simple assistants. Long reasoning chains are slow. For app choices, see [mobile local LLMs](/local-llms/mobile-local-llms).',
          'Heat matters too: sustained generation can throttle a phone, so long runs can be slower than short ones.',
        ],
        items: [
          'Estimate the ceiling: bandwidth ÷ model size in GB',
          '7B Q4 (3.5 GB): about 24 tokens/sec ceiling',
          '13B Q4 (6.5 GB): about 13 tokens/sec ceiling',
          '3B Q4 (1.5 GB): about 57 tokens/sec ceiling',
          '1B Q4 (0.5 GB): about 171 tokens/sec ceiling',
          'Leave RAM for the operating system and apps',
        ],
      },
      'datacenter-vs-phone': {
        id: 'datacenter-vs-phone',
        title: 'Data Center vs. Phone: The 14x Bandwidth Gap',
        image: '/images/hbm-datacenter-vs-phone-gap-en.svg',
        imageCaption: 'Phone (LPDDR5X 85.6 GB/s) vs one HBM3E stack (about 1.2 TB/s) for the same 7B Q4 model: ceilings of about 24 and 351 tokens/sec. A full H200 has 4.8 TB/s.',
        content: [
          'One HBM3E stack delivers about 1.2 TB/s, 14x the 85.6 GB/s of a 64-bit LPDDR5X phone design. A whole H200 has 4.8 TB/s, about 56x the phone figure.',
          'HBM stacks DRAM dies and connects them with through-silicon vias (TSVs) to a very wide interface, placed next to the GPU on advanced packaging.',
          'Height is not the problem: JEDEC package thickness is under 1 mm (720 µm for HBM3, 775 µm for HBM4). The obstacles for phones are the wide interface, the advanced packaging, power and cost.',
          'So for large models, a phone will be slower than a data-center GPU. Smaller models, quantization and caching are the practical answers.',
          'The upside of running locally: prompts are processed by a model on your own device instead of being sent to a cloud provider, and it works without a network. Check what each app sends.',
          'Samsung\'s LPDDR5X-PIM result (3.01x token throughput) shows that moving compute into memory can help without HBM. It is one vendor test on one model, not a phone benchmark.',
          'LPDDR6 also raises bandwidth, with JEDEC data rates of 10,667–14,400 MT/s. Neither step brings phones to HBM-class bandwidth.',
        ],
      },
      'future-roadmap': {
        id: 'future-roadmap',
        title: 'Memory Roadmap: HBM4 and LPDDR6',
        content: [
          '**HBM4 / HBM4E:** HBM4 is in mass production, with more than 2 TB/s per stack and a 2,048-bit interface. HBM4E samples from Samsung (up to 3.6 TB/s) and SK hynix (up to 16 Gbps per pin) followed in 2026. These parts target AI accelerators, not phones.',
          '**LPDDR5X-PIM:** Samsung showed tested silicon at Hot Chips 2026 (August 25, 2026). No shipping phone with it had been announced when this page was updated.',
          '**LPDDR6:** JEDEC published the standard (JESD209-6) in July 2025. Samsung reports validating 16 GB LPDDR6 at 10.7 Gbps on Qualcomm\'s Snapdragon 8 Elite Extreme Gen 6. A 96-bit LPDDR6 design works out to about 114–154 GB/s.',
          '**Which phones get LPDDR6 first:** reports point to higher-end configurations only, and Samsung has not confirmed which Galaxy models will use it.',
          '**For on-device AI today:** plan around LPDDR5X. Check a device\'s data rate and bus width, then estimate the ceiling with the formula above.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          { q: 'What is LPDDR5X memory bandwidth?', a: 'It depends on data rate and bus width. At 10.7 Gbps on a 64-bit bus it is 85.6 GB/s; at 9.6 Gbps it is 76.8 GB/s; a 256-bit bus gives four times as much.' },
          { q: 'Why is memory bandwidth the bottleneck for AI inference?', a: 'To generate each token the processor reads the model weights again. For a single user, memory usually cannot deliver them as fast as the compute units could use them.' },
          { q: 'What is the tokens/sec formula for on-device AI?', a: 'Ceiling ≈ memory bandwidth ÷ model size in bytes. 85.6 ÷ 14 GB (7B FP16) is about 6 tokens/sec; 85.6 ÷ 3.5 GB (7B Q4) is about 24. Real speeds are lower.' },
          { q: 'Does SK Hynix dominate HBM?', a: 'SK hynix leads but by less than before: 44% of HBM revenue in Q3 2026, against 35% for Samsung and 21% for Micron, according to Counterpoint Research.' },
          { q: 'Can Samsung catch up to SK Hynix in HBM?', a: 'The gap narrowed to 9 points in Q3 2026, from 33 points a year earlier (Counterpoint Research). Whether it closes depends on HBM4 and HBM4E orders.' },
          { q: 'When does LPDDR6 ship?', a: 'The JEDEC standard was published in July 2025, and Samsung reported a chip validation in September 2026. Broad availability in phones has no confirmed date.' },
          { q: 'Why can\'t you put HBM in a phone?', a: 'It needs a very wide interface and advanced packaging next to the processor, and it costs far more than LPDDR. Height is not the issue: the package is under 1 mm thick.' },
          { q: 'Will LPDDR5X-PIM close the gap with HBM?', a: 'Only partly. Samsung measured 3.01x token throughput over standard LPDDR5X on Llama-3.1-8B, while one HBM3E stack has 14x the bandwidth of a 64-bit LPDDR5X design.' },
          { q: 'Is compute FLOPS relevant for on-device AI?', a: 'Yes, especially for processing long prompts and for image models. For token-by-token text generation, memory bandwidth is usually the tighter limit.' },
          { q: 'Can I run a 70B model on Galaxy S26?', a: 'Not in practice. A 70B model in Q4 needs roughly 35–40 GB, and the phone has far less RAM than that.' },
          { q: 'What is the best model size for on-device?', a: 'On a 12 GB phone, 3B to 7B models in Q4 are a sensible range. Smaller models answer faster; larger ones answer better but use more memory.' },
          { q: 'Will LPDDR5X-PIM be in the Galaxy S27?', a: 'Samsung has not announced it. PIM also needs software support, so a tested memory chip does not mean a phone feature.' },
          { q: 'Can memory bandwidth for AI inference be increased?', a: 'Yes: faster data rates, wider buses, LPDDR6 and processing-in-memory all help. In a phone, power, space and cost set the limits.' },
          { q: 'LPDDR vs HBM: what is the difference?', a: 'LPDDR is low-power memory for phones and laptops. HBM is stacked DRAM with a 1,024-bit or 2,048-bit interface per stack, used in AI accelerators for much higher bandwidth.' },
        ]
      },
      'sources': {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Counterpoint Research: HBM revenue share by quarter](https://counterpointresearch.com/en/insights/global-dram-and-hbm-market-share)',
          '[Samsung Newsroom: HBM4E sample shipment](https://news.samsung.com/global/samsung-electronics-begins-shipment-of-industry-first-hbm4e-samples)',
          '[NVIDIA: H200 memory bandwidth](https://www.nvidia.com/en-us/data-center/h200/)',
          '[ServeTheHome: LPDDR5X-PIM at Hot Chips 2026](https://www.servethehome.com/samsung-lpddr5x-pim-at-hot-chips-2026/)',
          '[TrendForce: LPDDR6 chip validation](https://www.trendforce.com/news/2026/09/23/news-samsungs-lpddr6-passes-industry-first-snapdragon-validation-at-10-7-gbps-galaxy-s27-may-split-memory-tiers/)',
          '[TrendForce: SK hynix HBM4E samples (report)](https://www.trendforce.com/news/2026/06/18/news-sk-hynix-ships-12-high-hbm4e-samples-boosts-bandwidth-to-16gbps-and-power-efficiency-by-over-20/)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Running Local AI on the Galaxy S26: On-Device AI Explained (2026)](/local-llms/galaxy-s26-local-ai-on-device-2026) -- on-device AI on the Galaxy S26',
          '[MRAM and In-Memory Computing: The Next Leap for On-Device AI?](/local-llms/mram-in-memory-computing-local-ai-2026) -- MRAM and in-memory computing for AI',
          '[How Much VRAM Do You Need for Local LLMs?](/local-llms/how-much-vram-local-llm) -- how much VRAM you need for local LLMs',
          '[Local LLM Hardware Guide](/local-llms/local-llm-hardware-guide) -- local LLM hardware guide 2026',
          '[Mobile Local LLMs 2026: iPhone 16 Pro, iPad M4 & Snapdragon X](/local-llms/mobile-local-llms) -- local LLMs on mobile',
        ],
      }
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      'headline': 'On-Device AI & Memory: Why HBM Memory Drives Local AI Speed (2026)',
      'description': 'HBM vs LPDDR5X: Memory bandwidth is the AI bottleneck. SK Hynix HBM4 vs Samsung LPDDR5X-PIM (Samsung test: 3x token throughput). Why on-device AI is slow and data-center AI is fast.',
      'image': 'https://www.promptquorum.com/og-images/hbm-memory-on-device-ai-samsung-sk-hynix-2026.png',
      'datePublished': '2026-06-15',
      'dateModified': '2026-12-13',
      'author': { '@type': 'Organization', 'name': 'PromptQuorum' },
      'publisher': { '@type': 'Organization', 'name': 'PromptQuorum', 'url': 'https://www.promptquorum.com' },
      'inLanguage': 'en',
      'url': 'https://www.promptquorum.com/local-llms/hbm-memory-on-device-ai-samsung-sk-hynix-2026',
      'articleBody': 'Memory bandwidth, not compute TOPS, usually limits local LLM speed. A 64-bit LPDDR5X design peaks at 85.6 GB/s; one HBM3E stack reaches about 1.2 TB/s, 14x more.',

      'proficiencyLevel': 'Advanced',
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      'inLanguage': 'en',
      'mainEntity': [
        {
          '@type': 'Question',
          'name': 'Why is memory bandwidth the bottleneck for AI inference?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'To generate each token the processor reads the model weights again. For a single user, memory usually cannot deliver them as fast as the compute units could use them.'
          }
        }
      ]
    }
  },
  ko: {
    designSkin: 'hub',
    theme: 'Hardware & Performance',
    heroImage: '/images/hbm-memory-on-device-ai-samsung-sk-hynix-2026-overview-hero-ko.webp',
    title: 'HBM과 온디바이스 AI: 삼성·SK하이닉스 메모리가 AI 속도를 결정하는 이유 (2026)',
    seoTitle: 'HBM vs LPDDR5X 메모리: 온디바이스 AI 대역폭 완전 가이드',
    intro: '로컬 LLM이 글을 쓰는 속도를 주로 제한하는 것은 연산 성능(TOPS)이 아니라 메모리 대역폭입니다. 스마트폰급 LPDDR5X(64비트 버스, 10.7 Gbps)는 최대 85.6 GB/s입니다. HBM3E는 스택 하나가 약 1.2 TB/s로 14배이며, Nvidia H200은 여러 스택을 합쳐 4.8 TB/s에 이릅니다. HBM은 SK하이닉스, 삼성, Micron이 생산합니다. Counterpoint Research에 따르면 2026년 3분기 HBM 매출 점유율은 각각 44%, 35%, 21%입니다. 2026년 8월 삼성은 LPDDR5X-PIM(메모리 내 처리)도 공개했으며, 자체 시험에서 표준 LPDDR5X의 3.01배 토큰 처리량을 기록했습니다. 이 가이드는 메모리 병목, LPDDR과 HBM의 차이, 온디바이스 AI에 미치는 영향을 설명합니다.',
    metaDescription: 'HBM vs LPDDR5X: 메모리 대역폭은 AI 병목입니다. SK하이닉스 HBM4 vs Samsung LPDDR5X-PIM(삼성 테스트: 토큰 처리량 3배). 온디바이스 AI가 느리고 데이터 센터 AI가 빠른 이유.',
    publishDate: '2026-06-15',
    dateModified: '2026-12-13',
    readTime: '11분 읽기',
    educationalLevel: 'Advanced',
    audience: 'AI 엔지니어, 하드웨어 디자이너, 로컬 AI가 클라우드 AI보다 느린 이유에 관심 있는 사람',
    primaryTerm: 'HBM 메모리 온디바이스 AI',
    leadAnswerBlock: '**LLM의 텍스트 생성(디코드 단계)은 주로 대역폭에 좌우됩니다. tokens/sec 상한 ≈ 메모리 대역폭 ÷ 모델 바이트 크기입니다. 85.6 GB/s의 LPDDR5X에서는 3.5 GB 모델(7B, Q4)의 상한이 약 24 tokens/sec이며, 약 1.2 TB/s의 HBM3E 스택은 이 상한을 약 14배 높입니다. HBM4(스택당 2 TB/s 초과)는 양산 중이며, 2026년 3분기 HBM 매출 점유율은 SK하이닉스 44%, 삼성 35%, Micron 21%입니다(Counterpoint Research). 스마트폰 쪽에서는 삼성 LPDDR5X-PIM이 Hot Chips 2026에서 공개한 시험에서 Llama-3.1-8B를 81.3 tokens/sec로 실행했고 표준 LPDDR5X는 27.0이었습니다. 모두 이론상 상한 또는 제조사 수치이며 PromptQuorum은 직접 시험하지 않았습니다.**',
    quickAnswerTop: {
      ko: {
        question: '온디바이스 AI는 왜 클라우드 AI보다 훨씬 느립니까?',
        answer: '메모리 대역폭 때문입니다. 토큰 하나를 쓸 때마다 칩이 모델 가중치를 다시 읽으므로 속도 상한은 메모리가 정합니다. 스마트폰급 LPDDR5X(85.6 GB/s)의 대역폭은 HBM3E 스택 하나(약 1.2 TB/s)의 14분의 1이며, 데이터센터 GPU는 여러 스택을 씁니다. 삼성 LPDDR5X-PIM은 메모리 칩 안에서 연산해 격차의 일부를 줄입니다.',
        bullets: [
          '상한: tokens/sec ≈ 메모리 대역폭 ÷ 모델 바이트 크기(디코드 단계)',
          'FP16 7B 모델(14 GB)은 85.6 GB/s에서 약 6 tokens/sec, Q4(3.5 GB)는 약 24',
          'HBM3E 스택 하나(약 1.2 TB/s): 7B FP16 약 88, Q4 약 351 tokens/sec',
          '2026년 3분기 HBM 매출 점유율: SK하이닉스 44%, 삼성 35%, Micron 21%(Counterpoint Research)',
          '삼성 LPDDR5X-PIM: 자체 시험의 Llama-3.1-8B에서 81.3 대 27.0 tokens/sec',
          'HBM4는 양산 중이며 스마트폰이 아닌 AI 가속기에 쓰입니다',
        ],
        updatedDate: '2026-12-13'
      }
    },
    toc: [
      { label: '핵심 내용', anchor: '#key-takeaways' },
      { label: '메모리 대역폭이 AI 속도를 결정하는 이유', anchor: '#why-memory-matters' },
      { label: '메모리 대역폭 비교: LPDDR5X vs HBM', anchor: '#bandwidth-table' },
      { label: '속도와 버스 폭별 LPDDR5X 대역폭', anchor: '#lpddr5x-bandwidth' },
      { label: 'LPDDR과 HBM의 차이는 무엇입니까?', anchor: '#lpddr-vs-hbm' },
      { label: '삼성과 SK하이닉스: 누가 무엇을 만드는가', anchor: '#samsung-sk-hynix-roles' },
      { label: 'Galaxy S26의 온디바이스 AI 한계', anchor: '#on-device-limits' },
      { label: '데이터센터 vs 스마트폰: 14배 대역폭 격차', anchor: '#datacenter-vs-phone' },
      { label: '메모리 로드맵: HBM4와 LPDDR6', anchor: '#future-roadmap' },
      { label: '자주 묻는 질문', anchor: '#faq' },
      { label: '출처', anchor: '#sources' },
      { label: '관련 읽을거리', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '디코드 단계를 제한하는 것은 보통 TOPS가 아니라 대역폭입니다. 상한은 대역폭 ÷ 모델 크기이므로, Q4 7B 모델(3.5 GB)은 85.6 GB/s에서 약 24 tokens/sec를 넘을 수 없습니다.',
          'HBM3E 스택 하나는 약 1.2 TB/s로 스마트폰의 14배입니다. GPU는 여러 스택을 묶습니다. Nvidia 표기 값은 H100 SXM 3.35 TB/s, H200 4.8 TB/s입니다.',
          '2026년 3분기 매출 기준 HBM 시장(Counterpoint Research): SK하이닉스 44%, 삼성 35%, Micron 21%. SK하이닉스가 여전히 1위이지만 1년 전에는 56%였습니다.',
          '삼성은 Hot Chips 2026에서 LPDDR5X-PIM을 공개했습니다. 자사 엣지 AI 가속기에서 Llama-3.1-8B가 81.3 대 27.0 tokens/sec(처리량 3.01배, 실행 시간 2.28배 단축)였습니다.',
          '대형 모델에서 스마트폰은 데이터센터 GPU에 계속 뒤처집니다. HBM은 매우 넓은 인터페이스와 첨단 패키징이 필요하지만 스마트폰 설계에는 쓰이지 않기 때문입니다.',
          '스마트폰에서는 더 작은 양자화 모델이 현실적인 수단입니다. PIM은 추가 선택지이며 아직 판매 중인 기기에는 없습니다.',
        ]
      },
      'why-memory-matters': {
        id: 'why-memory-matters',
        title: '메모리 대역폭이 AI 속도를 결정하는 이유',
        content: [
          '디코드 단계의 LLM은 토큰을 하나씩 생성하며, 그때마다 메모리에서 모델 가중치를 읽습니다. 일반적인 병목은 NPU나 GPU의 연산 횟수가 아니라 이 데이터가 도착하는 속도입니다.',
          '단순화한 공식: 최대 tokens/sec = 메모리 대역폭 ÷ 모델 바이트 크기. 모델 크기 = 매개변수 수 × 가중치당 바이트입니다. FP16(가중치당 2바이트) 7B 모델은 약 14 GB이므로 85.6 GB/s에서 상한은 약 6 tokens/sec입니다.',
          '양자화는 결과를 바꿉니다. Q4(가중치당 약 0.5바이트)는 7B 모델을 약 3.5 GB로 줄여 같은 메모리에서 상한이 약 24 tokens/sec가 됩니다. 실제 속도는 상한보다 낮습니다.',
          '대역폭이 늘면 상한도 비례해 올라갑니다. HBM3E 스택 하나의 약 1.2 TB/s에서는 7B Q4 상한이 약 351 tokens/sec입니다. 대형 모델이 데이터센터 전용은 아니지만 충분한 용량과 대역폭이 모두 필요합니다.',
          '프롬프트 처리와 학습은 연산 성능에 훨씬 더 의존합니다. 대역폭의 영향이 가장 큰 것은 사용자 한 명을 위한 토큰 단위 생성입니다.',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'LLM 디코드는 대역폭에 제한됩니다. 상한 = 대역폭 ÷ 모델 크기. 85.6 GB/s와 HBM3E 스택당 약 1.2 TB/s의 격차는 14배입니다.' },
          { type: 'plain-terms', text: '공장에 비유하면 연산은 작업자, 대역폭은 부품 공급 라인입니다. 부품이 같은 속도로 도착하면 작업자를 늘려도 소용없습니다.' }
        ],
      },
      'bandwidth-table': {
        id: 'bandwidth-table',
        title: '메모리 대역폭 비교: LPDDR5X vs HBM',
        image: '/images/hbm-bandwidth-comparison-ko.svg',
        imageCaption: '최대 대역폭: LPDDR5X 85.6 GB/s(10.7 Gbps, 64비트)와 스택당 HBM2E, HBM3, HBM3E, HBM4, HBM4E. 토큰 수치는 계산상 상한이며 측정값이 아닙니다.',
        columns: ['메모리 유형', '대역폭', '사용처', 'Tokens/sec(7B FP16)', 'Tokens/sec(7B Q4)'],
        rows: [
          { '메모리 유형': 'LPDDR5X 10.7 Gbps', '대역폭': '85.6 GB/s (64비트)', '사용처': 'Galaxy S26급 스마트폰', 'Tokens/sec(7B FP16)': '최대 ~6', 'Tokens/sec(7B Q4)': '최대 ~24' },
          { '메모리 유형': 'HBM2E', '대역폭': '~460 GB/s/스택', '사용처': 'Nvidia A100 80GB(합계 2 TB/s)', 'Tokens/sec(7B FP16)': '최대 ~33', 'Tokens/sec(7B Q4)': '최대 ~131' },
          { '메모리 유형': 'HBM3', '대역폭': '~819 GB/s/스택', '사용처': 'Nvidia H100 SXM(합계 3.35 TB/s)', 'Tokens/sec(7B FP16)': '최대 ~59', 'Tokens/sec(7B Q4)': '최대 ~234' },
          { '메모리 유형': 'HBM3E', '대역폭': '~1.2 TB/s/스택', '사용처': 'Nvidia H200(합계 4.8 TB/s)', 'Tokens/sec(7B FP16)': '최대 ~88', 'Tokens/sec(7B Q4)': '최대 ~351' },
          { '메모리 유형': 'HBM4', '대역폭': '>2 TB/s/스택', '사용처': 'AI 가속기, 양산 중', 'Tokens/sec(7B FP16)': '>143', 'Tokens/sec(7B Q4)': '>571' },
          { '메모리 유형': 'HBM4E', '대역폭': '최대 3.6–4 TB/s/스택', '사용처': '2026년 5~6월부터 샘플', 'Tokens/sec(7B FP16)': '최대 ~257', 'Tokens/sec(7B Q4)': '최대 ~1,029' },
          { '메모리 유형': 'LPDDR5X-PIM', '대역폭': '76.8 GB/s, 내부 614 GB/s', '사용처': '삼성 시험 칩, 스마트폰 미탑재', 'Tokens/sec(7B FP16)': '미측정', 'Tokens/sec(7B Q4)': 'Llama-3.1-8B: 81.3 / 27.0' },
          { '메모리 유형': 'LPDDR6', '대역폭': '~114–154 GB/s (96비트)', '사용처': '2026년 9월 스마트폰 칩 첫 검증', 'Tokens/sec(7B FP16)': '최대 ~8–11', 'Tokens/sec(7B Q4)': '최대 ~33–44' },
        ],
      },
      'lpddr5x-bandwidth': {
        id: 'lpddr5x-bandwidth',
        title: '속도와 버스 폭별 LPDDR5X 대역폭',
        content: [
          '최대 대역폭 = 데이터 전송률 × 버스 폭 ÷ 8입니다. 따라서 같은 LPDDR5X라도 수치가 크게 다를 수 있습니다. 256비트 버스의 노트북이나 미니 PC는 같은 전송률의 64비트 설계보다 대역폭이 4배입니다.',
          '표는 계산한 이론상 최대값입니다. CPU, GPU 등이 메모리를 공유하고 접근 패턴도 이상적이지 않으므로 실제 대역폭은 더 낮습니다. 비교하기 전에 기기의 실제 버스 폭을 확인하십시오.',
        ],
        columns: ['전송률', '64비트', '128비트', '256비트'],
        rows: [
          { '전송률': '8,533 MT/s', '64비트': '68.3 GB/s', '128비트': '136.5 GB/s', '256비트': '273.1 GB/s' },
          { '전송률': '9,600 MT/s', '64비트': '76.8 GB/s', '128비트': '153.6 GB/s', '256비트': '307.2 GB/s' },
          { '전송률': '10,700 MT/s', '64비트': '85.6 GB/s', '128비트': '171.2 GB/s', '256비트': '342.4 GB/s' },
          { '전송률': '12,700 MT/s', '64비트': '101.6 GB/s', '128비트': '203.2 GB/s', '256비트': '406.4 GB/s' },
        ],
      },
      'lpddr-vs-hbm': {
        id: 'lpddr-vs-hbm',
        title: 'LPDDR과 HBM의 차이는 무엇입니까?',
        content: [
          'LPDDR(저전력 DDR)은 전력 효율과 소형 기기를 위한 메모리입니다. HBM(고대역폭 메모리)은 DRAM 다이를 적층해 프로세서 가까이에서 매우 넓은 인터페이스로 연결합니다.',
        ],
        columns: ['항목', 'LPDDR5X', 'HBM3E / HBM4'],
        rows: [
          { '항목': '인터페이스 폭', 'LPDDR5X': '스마트폰은 보통 64비트', 'HBM3E / HBM4': '스택당 1,024 / 2,048비트' },
          { '항목': '구조', 'LPDDR5X': 'SoC 위 또는 옆의 패키지', 'HBM3E / HBM4': 'TSV로 연결한 적층 다이' },
          { '항목': '최대 대역폭', 'LPDDR5X': '85.6 GB/s(10.7 Gbps, 64비트)', 'HBM3E / HBM4': '스택당 약 1.2 / 2 TB/s 초과' },
          { '항목': '주요 목표', 'LPDDR5X': '저전력과 저비용', 'HBM3E / HBM4': '대역폭 극대화' },
          { '항목': '대표 기기', 'LPDDR5X': '스마트폰, 노트북, 엣지 칩', 'HBM3E / HBM4': 'AI GPU와 가속기' },
        ],
      },
      'samsung-sk-hynix-roles': {
        id: 'samsung-sk-hynix-roles',
        title: '삼성과 SK하이닉스: 누가 무엇을 만드는가',
        content: [
          '**SK하이닉스: HBM 매출 1위.** Counterpoint Research 기준 2026년 3분기 HBM 매출 점유율은 44%로, 1년 전 56%에서 낮아졌습니다. 회사는 HBM4 양산과 고객 공급이 2026년 2분기에 시작됐다고 밝혔습니다. 2026년 6월 18일 핀당 최대 16 Gbps의 12단 HBM4E 샘플을 출하했고, 16단 48 GB HBM4 스택도 전시했습니다.',
          '**삼성: 빠르게 늘어난 HBM 점유율과 LPDDR5X-PIM.** 삼성의 2026년 3분기 HBM 매출 점유율은 35%로 1년 전 23%에서 올랐습니다. 2026년 2월 HBM4 양산을 시작했고, 2026년 5월 29일 스택당 최대 3.6 TB/s의 12단 HBM4E 샘플을 발표했습니다.',
          '**LPDDR5X-PIM 시험.** Hot Chips 2026에서 삼성은 Llama-3.1-8B 81.3 대 27.0 tokens/sec, 내부 PIM 대역폭 614 GB/s(일반 경로 76.8 GB/s)를 발표했습니다. 16 GB 부품은 표준 561볼 패키지를 쓰지만 소프트웨어 지원은 필요합니다.',
          '**Micron: 세 번째 HBM 공급사.** Micron의 2026년 3분기 HBM 매출 점유율은 21%입니다. 세 회사 모두 GPU 연산부는 공급하지 않으며, Nvidia와 AMD 같은 설계 업체가 메모리를 구매해 자사 칩과 함께 패키징합니다.',
          '**일정.** HBM4는 양산 중이고 HBM4E는 샘플 단계이며, LPDDR5X-PIM은 시연된 실리콘으로 스마트폰 채택은 발표되지 않았습니다. LPDDR6-PIM은 JEDEC에서 작업이 진행 중입니다.',
        ],
      },
      'on-device-limits': {
        id: 'on-device-limits',
        title: 'Galaxy S26의 온디바이스 AI 한계',
        content: [
          'Galaxy S26 모델은 최대 10.7 Gbps LPDDR5X를 사용하는 것으로 보도됐습니다. 64비트 버스라면 85.6 GB/s입니다. 삼성은 Exynos 2600의 대역폭 수치를 공개하지 않습니다. PromptQuorum은 이 스마트폰에서 LLM 속도를 시험하지 않았습니다.',
          'Q4 7B 모델(약 3.5 GB)은 이 대역폭에서 상한이 약 24 tokens/sec입니다. Q4 13B 모델(약 6.5 GB)은 약 13 tokens/sec로 떨어지고 12 GB 기기 메모리의 상당 부분을 차지합니다.',
          '두 번째 한계는 용량입니다. Q4 70B 모델은 약 35~40 GB가 필요해 스마트폰 메모리를 크게 넘습니다.',
          '양자화는 필수입니다. Q4는 크기와 품질의 일반적인 절충점이며, 비트를 더 낮추면 용량은 줄지만 품질이 떨어집니다. [로컬 LLM에 필요한 VRAM](/ko/local-llms/how-much-vram-local-llm)을 참고하십시오.',
          '자동완성, 짧은 요약, 받아쓰기, 간단한 도우미에 적합합니다. 긴 추론은 느립니다. 앱 선택은 [모바일 로컬 LLM](/ko/local-llms/mobile-local-llms)을 참고하십시오.',
          '발열도 영향을 줍니다. 오래 생성하면 성능이 제한되어 긴 실행이 짧은 실행보다 느려질 수 있습니다.',
        ],
        items: [
          '상한 추정: 대역폭 ÷ 모델 크기(GB)',
          '7B Q4(3.5 GB): 상한 약 24 tokens/sec',
          '13B Q4(6.5 GB): 상한 약 13 tokens/sec',
          '3B Q4(1.5 GB): 상한 약 57 tokens/sec',
          '1B Q4(0.5 GB): 상한 약 171 tokens/sec',
          '운영체제와 앱을 위한 RAM을 남기십시오',
        ],
      },
      'datacenter-vs-phone': {
        id: 'datacenter-vs-phone',
        title: '데이터센터 vs 스마트폰: 14배 대역폭 격차',
        image: '/images/hbm-datacenter-vs-phone-gap-ko.svg',
        imageCaption: '스마트폰(LPDDR5X 85.6 GB/s)과 HBM3E 스택 하나(약 1.2 TB/s)에서 같은 7B Q4 비교: 상한은 약 24와 351 tokens/sec입니다. H200 전체는 4.8 TB/s입니다.',
        content: [
          'HBM3E 스택 하나는 약 1.2 TB/s로, 64비트 LPDDR5X 설계의 85.6 GB/s보다 14배 높습니다. H200 전체는 4.8 TB/s로 스마트폰의 약 56배입니다.',
          'HBM은 DRAM 다이를 적층하고 실리콘 관통 전극(TSV)으로 매우 넓은 인터페이스에 연결하며, 첨단 패키징으로 GPU 옆에 배치합니다.',
          '높이는 문제가 아닙니다. JEDEC 패키지 두께는 1 mm 미만입니다(HBM3 720 µm, HBM4 775 µm). 스마트폰의 장벽은 넓은 인터페이스, 패키징, 전력, 비용입니다.',
          '따라서 대형 모델에서 스마트폰은 데이터센터 GPU보다 느립니다. 더 작은 모델, 양자화, 캐싱이 현실적인 해법입니다.',
          '로컬 실행의 장점은 프롬프트를 클라우드 업체에 보내지 않고 내 기기의 모델이 처리하며 네트워크 없이도 작동한다는 점입니다. 각 앱이 무엇을 전송하는지 확인하십시오.',
          'LPDDR5X-PIM 결과(처리량 3.01배)는 HBM 없이도 메모리 내 연산이 도움이 된다는 것을 보여줍니다. 다만 한 모델에 대한 제조사 시험이며 스마트폰 벤치마크는 아닙니다.',
          'LPDDR6도 대역폭을 높이며 JEDEC 전송률은 10,667~14,400 MT/s입니다. 어느 쪽도 스마트폰을 HBM 수준으로 만들지는 못합니다.',
        ],
      },
      'future-roadmap': {
        id: 'future-roadmap',
        title: '메모리 로드맵: HBM4와 LPDDR6',
        content: [
          '**HBM4 / HBM4E:** HBM4는 양산 중이며 스택당 2 TB/s 초과, 인터페이스는 2,048비트입니다. 2026년에는 삼성(최대 3.6 TB/s)과 SK하이닉스(핀당 최대 16 Gbps)의 HBM4E 샘플이 이어졌습니다. 대상은 AI 가속기입니다.',
          '**LPDDR5X-PIM:** 삼성은 Hot Chips 2026(2026년 8월 25일)에서 시험을 거친 실리콘을 공개했습니다. 이 페이지 업데이트 시점에 이를 탑재한 판매용 스마트폰은 발표되지 않았습니다.',
          '**LPDDR6:** JEDEC은 2025년 7월 표준(JESD209-6)을 발표했습니다. 삼성은 16 GB LPDDR6를 Qualcomm Snapdragon 8 Elite Extreme Gen 6에서 10.7 Gbps로 검증했다고 밝혔습니다. 96비트 LPDDR6 설계는 약 114~154 GB/s입니다.',
          '**어떤 스마트폰이 먼저 LPDDR6를 쓰는가:** 보도는 상위 구성만 언급하며, 삼성은 해당 Galaxy 모델을 확인하지 않았습니다.',
          '**현재의 온디바이스 AI:** LPDDR5X를 기준으로 계획하십시오. 기기의 전송률과 버스 폭을 확인한 뒤 위 공식으로 상한을 추정하십시오.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          { q: 'LPDDR5X 메모리 대역폭은 얼마입니까?', a: '전송률과 버스 폭에 따라 다릅니다. 64비트 10.7 Gbps는 85.6 GB/s, 9.6 Gbps는 76.8 GB/s이며, 256비트 버스는 4배입니다.' },
          { q: 'AI 추론에서 왜 메모리 대역폭이 병목입니까?', a: '토큰을 생성할 때마다 프로세서가 모델 가중치를 다시 읽기 때문입니다. 사용자 한 명일 때는 메모리가 연산 장치가 처리할 수 있는 속도로 공급하지 못하는 것이 보통입니다.' },
          { q: '온디바이스 AI의 tokens/sec 공식은 무엇입니까?', a: '상한 ≈ 대역폭 ÷ 모델 바이트 크기입니다. 85.6 ÷ 14 GB(7B FP16)는 약 6, 85.6 ÷ 3.5 GB(7B Q4)는 약 24 tokens/sec입니다. 실제 속도는 더 낮습니다.' },
          { q: 'SK하이닉스가 HBM 시장을 지배합니까?', a: '1위이지만 격차가 줄었습니다. Counterpoint Research에 따르면 2026년 3분기 매출 점유율은 SK하이닉스 44%, 삼성 35%, Micron 21%입니다.' },
          { q: '삼성이 HBM에서 SK하이닉스를 따라잡을 수 있습니까?', a: '격차는 1년 전 33%포인트에서 2026년 3분기 9%포인트로 줄었습니다(Counterpoint Research). 앞으로는 HBM4와 HBM4E 수주에 달려 있습니다.' },
          { q: 'LPDDR6는 언제 출시됩니까?', a: 'JEDEC 표준은 2025년 7월에 발표됐고 삼성은 2026년 9월 칩 검증을 알렸습니다. 스마트폰 대중화 시점은 확정되지 않았습니다.' },
          { q: '왜 스마트폰에 HBM을 넣을 수 없습니까?', a: '매우 넓은 인터페이스와 프로세서 옆의 첨단 패키징이 필요하고 LPDDR보다 훨씬 비쌉니다. 높이는 문제가 아니며 패키지는 1 mm 미만입니다.' },
          { q: 'LPDDR5X-PIM이 HBM과의 격차를 없앱니까?', a: '일부만 줄입니다. 삼성은 Llama-3.1-8B에서 표준 LPDDR5X의 3.01배를 측정했지만, HBM3E 스택 하나는 64비트 LPDDR5X 설계의 14배 대역폭입니다.' },
          { q: '온디바이스 AI에서 FLOPS가 중요합니까?', a: '중요합니다. 특히 긴 프롬프트 처리와 이미지 모델에서 그렇습니다. 토큰 단위 텍스트 생성에서는 보통 대역폭이 더 빡빡한 제약입니다.' },
          { q: 'Galaxy S26에서 70B 모델을 실행할 수 있습니까?', a: '현실적으로 불가능합니다. Q4 70B 모델은 약 35~40 GB가 필요하며 스마트폰 RAM은 이보다 훨씬 적습니다.' },
          { q: '온디바이스에 가장 적합한 모델 크기는 무엇입니까?', a: '12 GB 스마트폰에서는 Q4 3B~7B가 합리적인 범위입니다. 작은 모델은 빠르고, 큰 모델은 답이 낫지만 메모리를 더 씁니다.' },
          { q: 'Galaxy S27에 LPDDR5X-PIM이 탑재됩니까?', a: '삼성은 발표하지 않았습니다. PIM은 소프트웨어 지원도 필요하므로 시험을 거친 메모리 칩이 곧 스마트폰 기능은 아닙니다.' },
          { q: 'AI 추론의 메모리 대역폭을 늘릴 수 있습니까?', a: '가능합니다. 더 빠른 전송률, 더 넓은 버스, LPDDR6, 메모리 내 처리가 도움이 됩니다. 스마트폰에서는 전력, 공간, 비용이 한계를 정합니다.' },
          { q: 'LPDDR과 HBM의 차이는 무엇입니까?', a: 'LPDDR은 스마트폰과 노트북용 저전력 메모리입니다. HBM은 스택당 1,024비트 또는 2,048비트 인터페이스의 적층 DRAM으로, 훨씬 높은 대역폭 때문에 AI 가속기에 쓰입니다.' },
        ]
      },
      'sources': {
        id: 'sources',
        title: '출처',
        items: [
          '[Counterpoint Research: 분기별 HBM 매출 점유율](https://counterpointresearch.com/en/insights/global-dram-and-hbm-market-share)',
          '[Samsung Newsroom: HBM4E 샘플 출하](https://news.samsung.com/global/samsung-electronics-begins-shipment-of-industry-first-hbm4e-samples)',
          '[NVIDIA: H200 메모리 대역폭](https://www.nvidia.com/en-us/data-center/h200/)',
          '[ServeTheHome: Hot Chips 2026의 LPDDR5X-PIM](https://www.servethehome.com/samsung-lpddr5x-pim-at-hot-chips-2026/)',
          '[TrendForce: LPDDR6 칩 검증](https://www.trendforce.com/news/2026/09/23/news-samsungs-lpddr6-passes-industry-first-snapdragon-validation-at-10-7-gbps-galaxy-s27-may-split-memory-tiers/)',
          '[TrendForce: SK하이닉스 HBM4E 샘플(보도)](https://www.trendforce.com/news/2026/06/18/news-sk-hynix-ships-12-high-hbm4e-samples-boosts-bandwidth-to-16gbps-and-power-efficiency-by-over-20/)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽을거리',
        items: [
          '[갤럭시 S26 온디바이스 AI 완벽 가이드: Galaxy AI·NPU 작동 원리 (2026)](/ko/local-llms/galaxy-s26-local-ai-on-device-2026) -- 갤럭시 S26 온디바이스 AI',
          '[MRAM과 인메모리 컴퓨팅: 온디바이스 AI의 다음 도약?](/ko/local-llms/mram-in-memory-computing-local-ai-2026) -- AI를 위한 MRAM과 인메모리 컴퓨팅',
          '[로컬 LLM에 VRAM이 얼마나 필요한가?](/ko/local-llms/how-much-vram-local-llm) -- 로컬 LLM에 필요한 VRAM 용량',
          '[로컬 LLM 하드웨어 가이드](/ko/local-llms/local-llm-hardware-guide) -- 로컬 LLM 하드웨어 가이드 2026',
          '[모바일 로컬 LLM 2026: iPhone 16 Pro, iPad M4 & Snapdragon X](/ko/local-llms/mobile-local-llms) -- 모바일에서 로컬 LLM',
        ],
      }
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      'headline': 'HBM과 온디바이스 AI: 삼성·SK하이닉스 메모리가 AI 속도를 결정하는 이유 (2026)',
      'description': 'HBM vs LPDDR5X: 메모리 대역폭은 AI 병목입니다. SK하이닉스 HBM4 vs Samsung LPDDR5X-PIM(삼성 테스트: 토큰 처리량 3배). 온디바이스 AI가 느리고 데이터 센터 AI가 빠른 이유.',
      'image': 'https://www.promptquorum.com/og-images/hbm-memory-on-device-ai-samsung-sk-hynix-2026.png',
      'datePublished': '2026-06-15',
      'dateModified': '2026-12-13',
      'author': { '@type': 'Organization', 'name': 'PromptQuorum' },
      'publisher': { '@type': 'Organization', 'name': 'PromptQuorum', 'url': 'https://www.promptquorum.com' },
      'inLanguage': 'ko',
      'url': 'https://www.promptquorum.com/ko/local-llms/hbm-memory-on-device-ai-samsung-sk-hynix-2026',
      'articleBody': '로컬 LLM 속도를 제한하는 것은 보통 TOPS보다 메모리 대역폭입니다. 64비트 LPDDR5X 설계는 최대 85.6 GB/s, HBM3E 스택 하나는 약 1.2 TB/s로 14배입니다.'
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      'inLanguage': 'ko',
      'mainEntity': [
        {
          '@type': 'Question',
          'name': 'AI 추론에서 왜 메모리 대역폭이 병목입니까?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': '토큰을 생성할 때마다 프로세서가 모델 가중치를 다시 읽기 때문입니다. 사용자 한 명일 때는 메모리가 연산 장치가 처리할 수 있는 속도로 공급하지 못하는 것이 보통입니다.'
          }
        }
      ]
    }
  },
  es: {
    freshness_tier: 'monthly',
    next_refresh_due: '2027-01-01',
    last_full_refresh: '2026-12-13',
    designSkin: 'hub',
    theme: 'Hardware & Performance',
    heroImage: '/images/hbm-memory-on-device-ai-samsung-sk-hynix-2026-overview-hero-es.webp',
    title: 'IA en Dispositivo y Memoria: Por Qué HBM Determina la Velocidad de IA Local (2026)',
    seoTitle: 'HBM vs LPDDR5X: Ancho de Banda para IA en Dispositivo Explicado',
    intro: 'Lo que suele limitar la velocidad con la que un LLM local escribe texto es el ancho de banda de memoria, no los TOPS de cómputo. Una LPDDR5X de teléfono (10.7 Gbps en un bus de 64 bits) alcanza como máximo 85.6 GB/s; una sola pila HBM3E llega a unos 1.2 TB/s, 14 veces más, y una Nvidia H200 suma varias pilas hasta 4.8 TB/s. La HBM la fabrican SK Hynix, Samsung y Micron: según Counterpoint Research, sus cuotas de ingresos HBM en el tercer trimestre de 2026 fueron 44 %, 35 % y 21 %. En agosto de 2026 Samsung también mostró LPDDR5X-PIM (procesamiento en memoria), que en su propia prueba logró 3.01 veces los tokens por segundo de la LPDDR5X estándar. Esta guía explica el cuello de botella de la memoria, la diferencia entre LPDDR y HBM y qué implica para la IA en el dispositivo.',
    metaDescription: 'HBM vs LPDDR5X: El ancho de banda de memoria es el cuello de botella de IA. SK Hynix HBM3E vs Samsung LPDDR5X-PIM. Por qué la IA en dispositivo es lenta y la IA en centro de datos es rápida.',
    publishDate: '2026-06-15',
    dateModified: '2026-12-13',
    readTime: 'Lectura de 11 min',
    educationalLevel: 'Intermedio',
    audience: 'Ingenieros de IA, diseñadores de hardware, cualquiera curioso sobre por qué la IA local es más lenta que la IA en la nube',
    primaryTerm: 'Memoria HBM en IA en dispositivo',
    targetKeywords: ['memoria hbm', 'ancho de banda hbm3e', 'ancho de banda lpddr5x', 'cuello de botella ancho de banda memoria', 'velocidad ia en dispositivo', 'sk hynix', 'samsung hbm'],
    leadAnswerBlock: '**La generación de texto de un LLM (fase de decodificación) depende sobre todo del ancho de banda: el techo en tokens/s ≈ ancho de banda de memoria ÷ tamaño del modelo en bytes. LPDDR5X a 85.6 GB/s limita un modelo de 3.5 GB (7B, Q4) a unos 24 tokens/s; una pila HBM3E de unos 1.2 TB/s eleva ese techo unas 14 veces. La HBM4 (más de 2 TB/s por pila) ya se fabrica en masa, y SK Hynix, Samsung y Micron se repartieron los ingresos HBM del tercer trimestre de 2026 en 44 % / 35 % / 21 % (Counterpoint Research). En los teléfonos, la LPDDR5X-PIM de Samsung ejecutó Llama-3.1-8B a 81.3 tokens/s frente a 27.0 con LPDDR5X estándar en su prueba de Hot Chips 2026. Son techos y datos del fabricante; PromptQuorum no los ha probado.**',
    quickAnswerTop: {
      es: {
        question: '¿Por qué la IA en el dispositivo es mucho más lenta que la IA en la nube?',
        answer: 'Por el ancho de banda de memoria. Para escribir cada token, el chip vuelve a leer los pesos del modelo, así que la memoria marca el límite. La LPDDR5X de un teléfono (85.6 GB/s) tiene 14 veces menos ancho de banda que una pila HBM3E (unos 1.2 TB/s), y las GPU de centro de datos usan varias pilas. La LPDDR5X-PIM de Samsung calcula dentro del propio chip de memoria y reduce parte de la diferencia.',
        bullets: [
          'Techo: tokens/s ≈ ancho de banda ÷ tamaño del modelo en bytes (fase de decodificación)',
          'Modelo 7B en FP16 (14 GB) a 85.6 GB/s: unos 6 tokens/s; en Q4 (3.5 GB): unos 24',
          'Una pila HBM3E (unos 1.2 TB/s): unos 88 tokens/s con 7B FP16 y unos 351 con Q4',
          'Cuota de ingresos HBM T3 2026: SK Hynix 44 %, Samsung 35 %, Micron 21 % (Counterpoint Research)',
          'LPDDR5X-PIM de Samsung: 81.3 frente a 27.0 tokens/s con Llama-3.1-8B en su propia prueba',
          'La HBM4 ya se fabrica en masa; va en aceleradores de IA, no en teléfonos',
        ],
        updatedDate: '2026-12-13'
      }
    },
    toc: [
      { label: 'Puntos clave', anchor: '#key-takeaways' },
      { label: 'Por qué el ancho de banda de memoria determina la velocidad de la IA', anchor: '#why-memory-matters' },
      { label: 'Comparación de ancho de banda: LPDDR5X vs HBM', anchor: '#bandwidth-table' },
      { label: 'Ancho de banda de LPDDR5X según velocidad y bus', anchor: '#lpddr5x-bandwidth' },
      { label: 'LPDDR frente a HBM: ¿cuál es la diferencia?', anchor: '#lpddr-vs-hbm' },
      { label: 'Samsung y SK Hynix: quién fabrica qué', anchor: '#samsung-sk-hynix-roles' },
      { label: 'Límites de la IA en el dispositivo en el Galaxy S26', anchor: '#on-device-limits' },
      { label: 'Centro de datos frente a teléfono: la brecha de 14x', anchor: '#datacenter-vs-phone' },
      { label: 'Hoja de ruta de la memoria: HBM4 y LPDDR6', anchor: '#future-roadmap' },
      { label: 'Preguntas frecuentes', anchor: '#faq' },
      { label: 'Fuentes', anchor: '#sources' },
      { label: 'Lecturas relacionadas', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Lo que suele limitar la decodificación es el ancho de banda, no los TOPS. El techo es ancho de banda ÷ tamaño del modelo: un 7B en Q4 (3.5 GB) a 85.6 GB/s no puede superar unos 24 tokens/s.',
          'Una pila HBM3E entrega unos 1.2 TB/s, 14 veces la cifra del teléfono. Una GPU combina varias pilas: Nvidia indica 3.35 TB/s para la H100 SXM y 4.8 TB/s para la H200.',
          'Mercado HBM en el T3 2026 por ingresos (Counterpoint Research): SK Hynix 44 %, Samsung 35 %, Micron 21 %. SK Hynix sigue primero, pero un año antes tenía el 56 %.',
          'Samsung presentó LPDDR5X-PIM en Hot Chips 2026: 81.3 frente a 27.0 tokens/s con Llama-3.1-8B (3.01 veces el rendimiento, ejecución 2.28 veces más corta) en un acelerador de IA propio.',
          'Con modelos grandes, los teléfonos seguirán por detrás de las GPU de centro de datos: la HBM necesita interfaces muy anchas y un empaquetado avanzado que los teléfonos no usan.',
          'En el teléfono, los modelos pequeños y cuantizados siguen siendo la palanca práctica. PIM es una opción añadida que aún no está en ningún teléfono a la venta.',
        ]
      },
      'why-memory-matters': {
        id: 'why-memory-matters',
        title: 'Por qué el ancho de banda de memoria determina la velocidad de la IA',
        content: [
          'En la fase de decodificación, un LLM produce un token cada vez y para cada uno lee de la memoria los pesos del modelo. El cuello de botella habitual es la rapidez con la que llegan esos bytes, no cuántas operaciones puede hacer la NPU o la GPU.',
          'Fórmula simplificada: máximo de tokens/s = ancho de banda ÷ tamaño del modelo en bytes. Tamaño = parámetros × bytes por peso. Un 7B en FP16 (2 bytes por peso) ocupa unos 14 GB, así que con 85.6 GB/s el techo ronda los 6 tokens/s.',
          'La cuantización cambia el resultado. Q4 (unos 0.5 bytes por peso) reduce un 7B a unos 3.5 GB, y la misma memoria permite como máximo unos 24 tokens/s. Las velocidades reales quedan por debajo.',
          'Más ancho de banda sube el techo en proporción: con los 1.2 TB/s de una pila HBM3E, el techo para 7B Q4 es de unos 351 tokens/s. Los modelos grandes no son exclusivos del centro de datos, pero exigen capacidad y ancho de banda suficientes.',
          'El procesamiento del prompt y el entrenamiento dependen mucho más del cómputo. La generación token a token para un solo usuario es donde más pesa el ancho de banda.',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'La decodificación de un LLM está limitada por el ancho de banda: techo = ancho de banda ÷ tamaño del modelo. 85.6 GB/s frente a unos 1.2 TB/s por pila HBM3E es una brecha de 14x.' },
          { type: 'plain-terms', text: 'Imagina una fábrica: el cómputo son los operarios y el ancho de banda es la cinta de suministro. Más operarios no ayudan si las piezas llegan al mismo ritmo.' }
        ],
      },
      'bandwidth-table': {
        id: 'bandwidth-table',
        title: 'Comparación de ancho de banda: LPDDR5X vs HBM',
        image: '/images/hbm-bandwidth-comparison-es.svg',
        imageCaption: 'Ancho de banda máximo: LPDDR5X 85.6 GB/s (10.7 Gbps, 64 bits) frente a HBM2E, HBM3, HBM3E, HBM4 y HBM4E por pila. Los tokens son techos calculados, no mediciones.',
        columns: ['Tipo de memoria', 'Ancho de banda', 'Se usa en', 'Tokens/s (7B FP16)', 'Tokens/s (7B Q4)'],
        rows: [
          { 'Tipo de memoria': 'LPDDR5X 10.7 Gbps', 'Ancho de banda': '85.6 GB/s (64 bits)', 'Se usa en': 'Teléfonos de la clase Galaxy S26', 'Tokens/s (7B FP16)': 'máx. ~6', 'Tokens/s (7B Q4)': 'máx. ~24' },
          { 'Tipo de memoria': 'HBM2E', 'Ancho de banda': '~460 GB/s por pila', 'Se usa en': 'Nvidia A100 80GB (2 TB/s en total)', 'Tokens/s (7B FP16)': 'máx. ~33', 'Tokens/s (7B Q4)': 'máx. ~131' },
          { 'Tipo de memoria': 'HBM3', 'Ancho de banda': '~819 GB/s por pila', 'Se usa en': 'Nvidia H100 SXM (3.35 TB/s en total)', 'Tokens/s (7B FP16)': 'máx. ~59', 'Tokens/s (7B Q4)': 'máx. ~234' },
          { 'Tipo de memoria': 'HBM3E', 'Ancho de banda': '~1.2 TB/s por pila', 'Se usa en': 'Nvidia H200 (4.8 TB/s en total)', 'Tokens/s (7B FP16)': 'máx. ~88', 'Tokens/s (7B Q4)': 'máx. ~351' },
          { 'Tipo de memoria': 'HBM4', 'Ancho de banda': '>2 TB/s por pila', 'Se usa en': 'Aceleradores de IA, en producción', 'Tokens/s (7B FP16)': '>143', 'Tokens/s (7B Q4)': '>571' },
          { 'Tipo de memoria': 'HBM4E', 'Ancho de banda': 'hasta 3.6–4 TB/s por pila', 'Se usa en': 'Muestras desde mayo/junio de 2026', 'Tokens/s (7B FP16)': 'máx. ~257', 'Tokens/s (7B Q4)': 'máx. ~1,029' },
          { 'Tipo de memoria': 'LPDDR5X-PIM', 'Ancho de banda': '76.8 GB/s; 614 GB/s internos', 'Se usa en': 'Chip de prueba; aún no en teléfonos', 'Tokens/s (7B FP16)': 'sin medir', 'Tokens/s (7B Q4)': 'Llama-3.1-8B: 81.3 / 27.0' },
          { 'Tipo de memoria': 'LPDDR6', 'Ancho de banda': '~114–154 GB/s (96 bits)', 'Se usa en': 'Primera validación en chip móvil, 09/2026', 'Tokens/s (7B FP16)': 'máx. ~8–11', 'Tokens/s (7B Q4)': 'máx. ~33–44' },
        ],
      },
      'lpddr5x-bandwidth': {
        id: 'lpddr5x-bandwidth',
        title: 'Ancho de banda de LPDDR5X según velocidad y bus',
        content: [
          'Ancho de banda máximo = tasa de datos × ancho del bus ÷ 8. Por eso la misma generación LPDDR5X puede dar cifras muy distintas: un portátil o mini PC con bus de 256 bits tiene cuatro veces el ancho de banda de un diseño de 64 bits a la misma tasa.',
          'La tabla muestra máximos teóricos calculados. El ancho de banda real es menor, porque CPU, GPU y otros bloques comparten la memoria y los accesos nunca son ideales. Comprueba el ancho de bus real antes de comparar un equipo.',
        ],
        columns: ['Tasa de datos', '64 bits', '128 bits', '256 bits'],
        rows: [
          { 'Tasa de datos': '8,533 MT/s', '64 bits': '68.3 GB/s', '128 bits': '136.5 GB/s', '256 bits': '273.1 GB/s' },
          { 'Tasa de datos': '9,600 MT/s', '64 bits': '76.8 GB/s', '128 bits': '153.6 GB/s', '256 bits': '307.2 GB/s' },
          { 'Tasa de datos': '10,700 MT/s', '64 bits': '85.6 GB/s', '128 bits': '171.2 GB/s', '256 bits': '342.4 GB/s' },
          { 'Tasa de datos': '12,700 MT/s', '64 bits': '101.6 GB/s', '128 bits': '203.2 GB/s', '256 bits': '406.4 GB/s' },
        ],
      },
      'lpddr-vs-hbm': {
        id: 'lpddr-vs-hbm',
        title: 'LPDDR frente a HBM: ¿cuál es la diferencia?',
        content: [
          'LPDDR (DDR de bajo consumo) está pensada para la eficiencia y los equipos compactos. HBM (memoria de gran ancho de banda) apila chips DRAM y los conecta con una interfaz muy ancha junto al procesador.',
        ],
        columns: ['Característica', 'LPDDR5X', 'HBM3E / HBM4'],
        rows: [
          { 'Característica': 'Ancho de interfaz', 'LPDDR5X': '64 bits habituales en teléfonos', 'HBM3E / HBM4': '1,024 / 2,048 bits por pila' },
          { 'Característica': 'Construcción', 'LPDDR5X': 'Encapsulado sobre o junto al SoC', 'HBM3E / HBM4': 'Chips apilados unidos por TSV' },
          { 'Característica': 'Ancho de banda máximo', 'LPDDR5X': '85.6 GB/s (10.7 Gbps, 64 bits)', 'HBM3E / HBM4': 'Unos 1.2 / más de 2 TB/s por pila' },
          { 'Característica': 'Objetivo principal', 'LPDDR5X': 'Bajo consumo y coste', 'HBM3E / HBM4': 'Máximo ancho de banda' },
          { 'Característica': 'Equipos típicos', 'LPDDR5X': 'Teléfonos, portátiles, chips edge', 'HBM3E / HBM4': 'GPU y aceleradores de IA' },
        ],
      },
      'samsung-sk-hynix-roles': {
        id: 'samsung-sk-hynix-roles',
        title: 'Samsung y SK Hynix: quién fabrica qué',
        content: [
          '**SK Hynix: líder en ingresos HBM.** Counterpoint Research sitúa a SK Hynix en el 44 % de los ingresos HBM del T3 2026, frente al 56 % un año antes. La empresa indica que la producción en masa y el suministro de HBM4 empezaron en el T2 2026. El 18 de junio de 2026 envió muestras HBM4E de 12 capas de hasta 16 Gbps por pin, y ha mostrado una pila HBM4 de 16 capas y 48 GB.',
          '**Samsung: cuota HBM en ascenso y LPDDR5X-PIM.** Samsung alcanzó el 35 % de los ingresos HBM en el T3 2026, frente al 23 % un año antes. Inició la producción en masa de HBM4 en febrero de 2026 y anunció muestras HBM4E de 12 capas el 29 de mayo de 2026, con hasta 3.6 TB/s por pila.',
          '**La prueba de LPDDR5X-PIM.** En Hot Chips 2026, Samsung informó de 81.3 frente a 27.0 tokens/s con Llama-3.1-8B, con 614 GB/s de ancho de banda PIM interno frente a 76.8 GB/s por la vía normal. La pieza de 16 GB usa el encapsulado estándar de 561 contactos, y aun así requiere soporte de software.',
          '**Micron: el tercer proveedor de HBM.** Micron tuvo el 21 % de los ingresos HBM en el T3 2026. Ninguno de los tres suministra el cómputo de la GPU; diseñadores como Nvidia y AMD compran la memoria y la integran con sus chips.',
          '**Calendario.** La HBM4 ya se fabrica en masa, la HBM4E está en fase de muestras y la LPDDR5X-PIM es silicio demostrado sin ningún diseño de teléfono anunciado. JEDEC sigue trabajando en LPDDR6-PIM.',
        ],
      },
      'on-device-limits': {
        id: 'on-device-limits',
        title: 'Límites de la IA en el dispositivo en el Galaxy S26',
        content: [
          'Se ha informado de que los modelos Galaxy S26 usan LPDDR5X de hasta 10.7 Gbps. En un bus de 64 bits son 85.6 GB/s; Samsung no publica una cifra de ancho de banda para el Exynos 2600. PromptQuorum no ha probado la velocidad de LLM en este teléfono.',
          'Un 7B en Q4 (unos 3.5 GB) tiene con ese ancho de banda un techo de unos 24 tokens/s. Un 13B en Q4 (unos 6.5 GB) baja a unos 13 tokens/s y ocupa buena parte de un teléfono de 12 GB.',
          'La capacidad es el segundo límite. Un modelo de 70B en Q4 necesita unos 35–40 GB, mucho más de lo que tiene un teléfono.',
          'La cuantización es imprescindible. Q4 es un equilibrio habitual entre tamaño y calidad; con menos bits se ahorra espacio y se pierde calidad. Consulta [cuánta VRAM necesitan los LLM locales](/es/local-llms/how-much-vram-local-llm).',
          'Encaja bien para autocompletado, resúmenes cortos, transcripción y asistentes sencillos. Las cadenas largas de razonamiento son lentas. Para elegir apps, consulta [LLM locales en el móvil](/es/local-llms/mobile-local-llms).',
          'El calor también cuenta: generar de forma continuada puede hacer que el teléfono reduzca la frecuencia, y las sesiones largas pueden ir más lentas.',
        ],
        items: [
          'Estima el techo: ancho de banda ÷ tamaño del modelo en GB',
          '7B Q4 (3.5 GB): techo de unos 24 tokens/s',
          '13B Q4 (6.5 GB): techo de unos 13 tokens/s',
          '3B Q4 (1.5 GB): techo de unos 57 tokens/s',
          '1B Q4 (0.5 GB): techo de unos 171 tokens/s',
          'Deja RAM para el sistema y las apps',
        ],
      },
      'datacenter-vs-phone': {
        id: 'datacenter-vs-phone',
        title: 'Centro de datos frente a teléfono: la brecha de 14x',
        image: '/images/hbm-datacenter-vs-phone-gap-es.svg',
        imageCaption: 'Teléfono (LPDDR5X 85.6 GB/s) frente a una pila HBM3E (unos 1.2 TB/s) con el mismo 7B Q4: techos de unos 24 y 351 tokens/s. Una H200 completa tiene 4.8 TB/s.',
        content: [
          'Una pila HBM3E entrega unos 1.2 TB/s, 14 veces los 85.6 GB/s de un diseño LPDDR5X de 64 bits. Una H200 completa tiene 4.8 TB/s, unas 56 veces la cifra del teléfono.',
          'La HBM apila chips DRAM y los conecta mediante vías a través del silicio (TSV) a una interfaz muy ancha, colocada junto a la GPU con empaquetado avanzado.',
          'La altura no es el problema: el grosor JEDEC del encapsulado es inferior a 1 mm (720 µm en HBM3, 775 µm en HBM4). Los obstáculos en teléfonos son la interfaz ancha, el empaquetado, el consumo y el coste.',
          'Por eso, con modelos grandes, un teléfono será más lento que una GPU de centro de datos. Los modelos pequeños, la cuantización y el almacenamiento en caché son las respuestas prácticas.',
          'La ventaja de ejecutar en local: un modelo en tu propio dispositivo procesa los prompts, en lugar de enviarlos a un proveedor en la nube, y funciona sin red. Comprueba qué envía cada app.',
          'El resultado de LPDDR5X-PIM (3.01 veces los tokens/s) muestra que calcular en la memoria puede ayudar sin HBM. Es una prueba del fabricante con un modelo, no un benchmark de teléfono.',
          'LPDDR6 también sube el ancho de banda, con tasas JEDEC de 10,667–14,400 MT/s. Ninguno de estos pasos lleva los teléfonos al nivel de la HBM.',
        ],
      },
      'future-roadmap': {
        id: 'future-roadmap',
        title: 'Hoja de ruta de la memoria: HBM4 y LPDDR6',
        content: [
          '**HBM4 / HBM4E:** la HBM4 se fabrica en masa, con más de 2 TB/s por pila e interfaz de 2,048 bits. En 2026 llegaron muestras HBM4E de Samsung (hasta 3.6 TB/s) y SK Hynix (hasta 16 Gbps por pin). Van dirigidas a aceleradores de IA, no a teléfonos.',
          '**LPDDR5X-PIM:** Samsung mostró silicio probado en Hot Chips 2026 (25 de agosto de 2026). Al actualizar esta página no se había anunciado ningún teléfono a la venta con ella.',
          '**LPDDR6:** JEDEC publicó el estándar (JESD209-6) en julio de 2025. Samsung informa de la validación de 16 GB LPDDR6 a 10.7 Gbps en el Snapdragon 8 Elite Extreme Gen 6 de Qualcomm. Un diseño LPDDR6 de 96 bits equivale a unos 114–154 GB/s.',
          '**Qué teléfonos tendrán antes LPDDR6:** los informes apuntan solo a configuraciones de gama alta, y Samsung no ha confirmado qué modelos Galaxy la usarán.',
          '**Para la IA en el dispositivo hoy:** planifica con LPDDR5X. Comprueba la tasa de datos y el ancho de bus del equipo y estima el techo con la fórmula anterior.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          { q: '¿Cuál es el ancho de banda de la memoria LPDDR5X?', a: 'Depende de la tasa de datos y del bus. A 10.7 Gbps en 64 bits son 85.6 GB/s; a 9.6 Gbps, 76.8 GB/s; un bus de 256 bits multiplica por cuatro.' },
          { q: '¿Por qué el ancho de banda de memoria es el cuello de botella de la inferencia?', a: 'Para generar cada token, el procesador vuelve a leer los pesos del modelo. Con un solo usuario, la memoria no suele entregarlos tan rápido como el cómputo podría usarlos.' },
          { q: '¿Cuál es la fórmula de tokens por segundo en el dispositivo?', a: 'Techo ≈ ancho de banda ÷ tamaño del modelo en bytes. 85.6 ÷ 14 GB (7B FP16) da unos 6 tokens/s; 85.6 ÷ 3.5 GB (7B Q4), unos 24. La velocidad real es menor.' },
          { q: '¿Domina SK Hynix el mercado HBM?', a: 'SK Hynix lidera, pero con menos margen: 44 % de los ingresos HBM en el T3 2026, frente al 35 % de Samsung y el 21 % de Micron, según Counterpoint Research.' },
          { q: '¿Puede Samsung alcanzar a SK Hynix en HBM?', a: 'La distancia bajó a 9 puntos en el T3 2026, desde 33 un año antes (Counterpoint Research). Que se cierre depende de los pedidos de HBM4 y HBM4E.' },
          { q: '¿Cuándo llega LPDDR6?', a: 'El estándar JEDEC se publicó en julio de 2025 y Samsung informó de una validación en septiembre de 2026. No hay fecha confirmada para su llegada generalizada a teléfonos.' },
          { q: '¿Por qué no se puede poner HBM en un teléfono?', a: 'Necesita una interfaz muy ancha y empaquetado avanzado junto al procesador, y cuesta mucho más que la LPDDR. La altura no es el problema: el encapsulado mide menos de 1 mm.' },
          { q: '¿Cerrará LPDDR5X-PIM la brecha con la HBM?', a: 'Solo en parte. Samsung midió 3.01 veces los tokens/s de la LPDDR5X estándar con Llama-3.1-8B, mientras que una pila HBM3E tiene 14 veces el ancho de banda de un diseño LPDDR5X de 64 bits.' },
          { q: '¿Importan los FLOPS en la IA en el dispositivo?', a: 'Sí, sobre todo para procesar prompts largos y para modelos de imagen. En la generación de texto token a token, el límite más estrecho suele ser el ancho de banda.' },
          { q: '¿Puedo ejecutar un modelo de 70B en el Galaxy S26?', a: 'En la práctica no. Un 70B en Q4 necesita unos 35–40 GB y el teléfono tiene mucha menos RAM.' },
          { q: '¿Cuál es el mejor tamaño de modelo en el dispositivo?', a: 'En un teléfono de 12 GB, los modelos de 3B a 7B en Q4 son un rango sensato. Los pequeños responden antes; los grandes responden mejor pero usan más memoria.' },
          { q: '¿Tendrá el Galaxy S27 LPDDR5X-PIM?', a: 'Samsung no lo ha anunciado. PIM además requiere soporte de software, así que un chip de memoria probado no es todavía una función del teléfono.' },
          { q: '¿Se puede aumentar el ancho de banda para la inferencia?', a: 'Sí: tasas de datos más altas, buses más anchos, LPDDR6 y el procesamiento en memoria ayudan. En un teléfono, el consumo, el espacio y el coste ponen el límite.' },
          { q: 'LPDDR frente a HBM: ¿cuál es la diferencia?', a: 'LPDDR es memoria de bajo consumo para teléfonos y portátiles. HBM es DRAM apilada con una interfaz de 1,024 o 2,048 bits por pila, usada en aceleradores de IA por su ancho de banda mucho mayor.' },
        ]
      },
      'sources': {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Counterpoint Research: Cuota de ingresos HBM por trimestre](https://counterpointresearch.com/en/insights/global-dram-and-hbm-market-share)',
          '[Samsung Newsroom: Envío de muestras HBM4E](https://news.samsung.com/global/samsung-electronics-begins-shipment-of-industry-first-hbm4e-samples)',
          '[NVIDIA: Ancho de banda de la H200](https://www.nvidia.com/en-us/data-center/h200/)',
          '[ServeTheHome: LPDDR5X-PIM en Hot Chips 2026](https://www.servethehome.com/samsung-lpddr5x-pim-at-hot-chips-2026/)',
          '[TrendForce: Validación de chip LPDDR6](https://www.trendforce.com/news/2026/09/23/news-samsungs-lpddr6-passes-industry-first-snapdragon-validation-at-10-7-gbps-galaxy-s27-may-split-memory-tiers/)',
          '[TrendForce: Muestras HBM4E de SK Hynix (noticia)](https://www.trendforce.com/news/2026/06/18/news-sk-hynix-ships-12-high-hbm4e-samples-boosts-bandwidth-to-16gbps-and-power-efficiency-by-over-20/)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Ejecutar IA Local en Galaxy S26: IA en Dispositivo Explicada (2026)](/es/local-llms/galaxy-s26-local-ai-on-device-2026) -- IA en dispositivo en el Galaxy S26',
          '[MRAM e Informática en Memoria: ¿El próximo salto para IA en dispositivo?](/es/local-llms/mram-in-memory-computing-local-ai-2026) -- MRAM e informática en memoria para IA',
          '[¿Cuánta VRAM necesitas para LLMs locales?](/es/local-llms/how-much-vram-local-llm) -- cuánta VRAM necesitas para LLMs locales',
          '[Guía de hardware para LLM locales](/es/local-llms/local-llm-hardware-guide) -- guía de hardware para LLM locales 2026',
          '[LLMs locales en móviles 2026: iPhone 16 Pro, iPad M4 y Snapdragon X](/es/local-llms/mobile-local-llms) -- LLMs locales en móvil',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      'headline': 'IA en Dispositivo y Memoria: Por Qué HBM Determina la Velocidad de IA Local (2026)',
      'description': 'HBM vs LPDDR5X: El ancho de banda de memoria es el cuello de botella de IA. SK Hynix HBM4 vs Samsung LPDDR5X-PIM (prueba de Samsung: 3x más tokens/s). Por qué la IA en dispositivo es lenta y la IA en centro de datos es rápida.',
      'image': 'https://www.promptquorum.com/og-images/hbm-memory-on-device-ai-samsung-sk-hynix-2026.png',
      'datePublished': '2026-06-15',
      'dateModified': '2026-12-13',
      'author': { '@type': 'Organization', 'name': 'PromptQuorum' },
      'publisher': { '@type': 'Organization', 'name': 'PromptQuorum', 'url': 'https://www.promptquorum.com' },
      'inLanguage': 'es',
      'url': 'https://www.promptquorum.com/es/local-llms/hbm-memory-on-device-ai-samsung-sk-hynix-2026',
      'articleBody': 'El ancho de banda de memoria, más que los TOPS, suele limitar la velocidad de un LLM local. Un diseño LPDDR5X de 64 bits llega a 85.6 GB/s; una pila HBM3E a unos 1.2 TB/s, 14 veces más.'
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      'inLanguage': 'es',
      'mainEntity': [
        {
          '@type': 'Question',
          'name': '¿Por qué el ancho de banda de memoria es el cuello de botella de la inferencia?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'Para generar cada token, el procesador vuelve a leer los pesos del modelo. Con un solo usuario, la memoria no suele entregarlos tan rápido como el cómputo podría usarlos.'
          }
        }
      ]
    }
  },
  de: {
    freshness_tier: 'monthly',
    next_refresh_due: '2027-01-01',
    last_full_refresh: '2026-12-13',
    designSkin: 'hub',
    theme: 'Hardware & Performance',
    heroImage: '/images/hbm-memory-on-device-ai-samsung-sk-hynix-2026-overview-hero-de.webp',
    title: 'On-Device KI und Speicher: Warum HBM die Geschwindigkeit lokaler KI antreibt (2026)',
    seoTitle: 'HBM vs LPDDR5X-Speicher: On-Device KI-Bandbreite erklärt',
    intro: 'Meist begrenzt die Speicherbandbreite, nicht die Rechenleistung in TOPS, wie schnell ein lokales LLM Text schreibt. LPDDR5X in Smartphone-Konfiguration (10,7 Gbit/s an einem 64-Bit-Bus) erreicht höchstens 85,6 GB/s; ein einzelner HBM3E-Stack schafft rund 1,2 TB/s, also das 14-Fache, und eine Nvidia H200 kommt mit mehreren Stacks auf 4,8 TB/s. HBM stellen SK Hynix, Samsung und Micron her: Laut Counterpoint Research lagen ihre HBM-Umsatzanteile im 3. Quartal 2026 bei 44 %, 35 % und 21 %. Im August 2026 zeigte Samsung außerdem LPDDR5X-PIM (Processing-In-Memory), das im eigenen Test den 3,01-fachen Token-Durchsatz von Standard-LPDDR5X erreichte. Dieser Leitfaden erklärt den Speicherengpass, den Unterschied zwischen LPDDR und HBM und die Folgen für On-Device-KI.',
    metaDescription: 'HBM vs LPDDR5X: Speicherbandbreite ist der KI-Engpass. SK Hynix HBM3E vs Samsung LPDDR5X-PIM. Warum On-Device KI langsam und Rechenzentrum-KI schnell ist.',
    publishDate: '2026-06-15',
    dateModified: '2026-12-13',
    readTime: '11 Min Lesedauer',
    educationalLevel: 'Intermediate',
    audience: 'KI-Ingenieure, Hardware-Designer, alle, die neugierig sind, warum lokale KI langsamer als Cloud KI ist',
    primaryTerm: 'HBM-Speicher On-Device KI',
    targetKeywords: ['hbm speicher', 'hbm3e bandbreite', 'lpddr5x bandbreite', 'speicherbandbreite engpass', 'on device ki geschwindigkeit', 'sk hynix', 'samsung hbm'],
    leadAnswerBlock: '**Die Texterzeugung eines LLM (Dekodierphase) ist vor allem durch die Bandbreite begrenzt: Obergrenze in Tokens/s ≈ Speicherbandbreite ÷ Modellgröße in Bytes. LPDDR5X mit 85,6 GB/s deckelt ein 3,5-GB-Modell (7B, Q4) bei etwa 24 Tokens/s; ein HBM3E-Stack mit rund 1,2 TB/s hebt diese Grenze etwa um das 14-Fache an. HBM4 (über 2 TB/s pro Stack) wird in Serie gefertigt, und SK Hynix, Samsung und Micron teilten sich den HBM-Umsatz im 3. Quartal 2026 mit 44 % / 35 % / 21 % (Counterpoint Research). Auf der Smartphone-Seite führte Samsungs LPDDR5X-PIM im Test zur Hot Chips 2026 Llama-3.1-8B mit 81,3 statt 27,0 Tokens/s aus. Das sind Obergrenzen und Herstellerangaben; PromptQuorum hat sie nicht getestet.**',
    quickAnswerTop: {
      de: {
        question: 'Warum ist On-Device-KI so viel langsamer als Cloud-KI?',
        answer: 'Wegen der Speicherbandbreite. Für jedes Token liest der Chip die Modellgewichte erneut, deshalb begrenzt der Speicher das Tempo. LPDDR5X in Smartphones (85,6 GB/s) bietet 14-mal weniger Bandbreite als ein HBM3E-Stack (rund 1,2 TB/s), und Rechenzentrums-GPUs nutzen mehrere Stacks. Samsungs LPDDR5X-PIM rechnet im Speicherchip selbst und verkleinert einen Teil der Lücke.',
        bullets: [
          'Obergrenze: Tokens/s ≈ Speicherbandbreite ÷ Modellgröße in Bytes (Dekodierphase)',
          '7B-Modell in FP16 (14 GB) bei 85,6 GB/s: etwa 6 Tokens/s; in Q4 (3,5 GB): etwa 24',
          'Ein HBM3E-Stack (rund 1,2 TB/s): etwa 88 Tokens/s bei 7B FP16, etwa 351 bei Q4',
          'HBM-Umsatzanteile Q3 2026: SK Hynix 44 %, Samsung 35 %, Micron 21 % (Counterpoint Research)',
          'Samsung LPDDR5X-PIM: 81,3 statt 27,0 Tokens/s bei Llama-3.1-8B in Samsungs eigenem Test',
          'HBM4 wird in Serie gefertigt; es ist für KI-Beschleuniger gedacht, nicht für Smartphones',
        ],
        updatedDate: '2026-12-13'
      }
    },
    toc: [
      { label: 'Wichtige Erkenntnisse', anchor: '#key-takeaways' },
      { label: 'Warum Speicherbandbreite die KI-Geschwindigkeit bestimmt', anchor: '#why-memory-matters' },
      { label: 'Speicherbandbreite im Vergleich: LPDDR5X vs HBM', anchor: '#bandwidth-table' },
      { label: 'LPDDR5X-Bandbreite nach Takt und Busbreite', anchor: '#lpddr5x-bandwidth' },
      { label: 'LPDDR vs HBM: Was ist der Unterschied?', anchor: '#lpddr-vs-hbm' },
      { label: 'Samsung und SK Hynix: Wer macht was', anchor: '#samsung-sk-hynix-roles' },
      { label: 'On-Device-KI-Grenzen beim Galaxy S26', anchor: '#on-device-limits' },
      { label: 'Rechenzentrum vs. Telefon: Die 14x-Bandbreitenlücke', anchor: '#datacenter-vs-phone' },
      { label: 'Speicher-Roadmap: HBM4 und LPDDR6', anchor: '#future-roadmap' },
      { label: 'Häufig gestellte Fragen', anchor: '#faq' },
      { label: 'Quellen', anchor: '#sources' },
      { label: 'Weiterführende Artikel', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Meist begrenzt die Bandbreite, nicht TOPS, die Dekodierphase. Die Obergrenze ist Bandbreite ÷ Modellgröße: Ein 7B-Modell in Q4 (3,5 GB) kommt bei 85,6 GB/s nicht über etwa 24 Tokens/s.',
          'Ein HBM3E-Stack liefert rund 1,2 TB/s, das 14-Fache des Smartphone-Werts. Eine GPU bündelt mehrere Stacks: Nvidia nennt 3,35 TB/s für die H100 SXM und 4,8 TB/s für die H200.',
          'HBM-Markt im 3. Quartal 2026 nach Umsatz (Counterpoint Research): SK Hynix 44 %, Samsung 35 %, Micron 21 %. SK Hynix führt weiter, lag ein Jahr zuvor aber bei 56 %.',
          'Samsung stellte LPDDR5X-PIM auf der Hot Chips 2026 vor: 81,3 statt 27,0 Tokens/s bei Llama-3.1-8B (3,01-facher Durchsatz, 2,28-mal kürzere Laufzeit) auf einem eigenen Edge-KI-Beschleuniger.',
          'Bei großen Modellen bleiben Smartphones hinter Rechenzentrums-GPUs zurück: HBM braucht sehr breite Schnittstellen und aufwendiges Packaging, das Smartphones nicht nutzen.',
          'Auf dem Smartphone bleiben kleinere, quantisierte Modelle der praktische Hebel. PIM ist eine zusätzliche Option, die noch in keinem ausgelieferten Telefon steckt.',
        ]
      },
      'why-memory-matters': {
        id: 'why-memory-matters',
        title: 'Warum Speicherbandbreite die KI-Geschwindigkeit bestimmt',
        content: [
          'In der Dekodierphase erzeugt ein LLM ein Token nach dem anderen und liest dafür jedes Mal die Modellgewichte aus dem Speicher. Der übliche Engpass ist, wie schnell diese Bytes ankommen, nicht wie viele Rechenoperationen NPU oder GPU schaffen.',
          'Vereinfachte Formel: maximale Tokens/s = Speicherbandbreite ÷ Modellgröße in Bytes. Modellgröße = Parameter × Bytes pro Gewicht. Ein 7B-Modell in FP16 (2 Bytes pro Gewicht) ist rund 14 GB groß, bei 85,6 GB/s liegt die Obergrenze also bei etwa 6 Tokens/s.',
          'Quantisierung ändert das Ergebnis. Q4 (etwa 0,5 Bytes pro Gewicht) verkleinert ein 7B-Modell auf rund 3,5 GB, derselbe Speicher erlaubt dann höchstens etwa 24 Tokens/s. Reale Werte liegen darunter.',
          'Mehr Bandbreite hebt die Obergrenze proportional an: Bei rund 1,2 TB/s eines HBM3E-Stacks liegt sie für 7B Q4 bei etwa 351 Tokens/s. Große Modelle laufen nicht nur im Rechenzentrum, brauchen aber genug Speicherkapazität und Bandbreite.',
          'Prompt-Verarbeitung und Training hängen viel stärker von der Rechenleistung ab. Bei der Token-für-Token-Erzeugung für einzelne Nutzer zählt die Bandbreite am meisten.',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Die LLM-Dekodierung ist bandbreitenbegrenzt: Obergrenze = Bandbreite ÷ Modellgröße. 85,6 GB/s gegenüber rund 1,2 TB/s pro HBM3E-Stack ist eine 14-fache Lücke.' },
          { type: 'plain-terms', text: 'Stellen Sie sich eine Fabrik vor: Die Rechenleistung sind die Arbeiter, die Bandbreite ist das Zulieferband. Mehr Arbeiter helfen nicht, wenn die Teile gleich langsam ankommen.' }
        ],
      },
      'bandwidth-table': {
        id: 'bandwidth-table',
        title: 'Speicherbandbreite im Vergleich: LPDDR5X vs HBM',
        image: '/images/hbm-bandwidth-comparison-de.svg',
        imageCaption: 'Spitzenbandbreite: LPDDR5X 85,6 GB/s (10,7 Gbit/s, 64 Bit) gegenüber HBM2E, HBM3, HBM3E, HBM4 und HBM4E pro Stack. Die Token-Werte sind berechnete Obergrenzen, keine Messungen.',
        columns: ['Speichertyp', 'Bandbreite', 'Verwendet in', 'Tokens/s (7B FP16)', 'Tokens/s (7B Q4)'],
        rows: [
          { 'Speichertyp': 'LPDDR5X 10,7 Gbps', 'Bandbreite': '85,6 GB/s (64 Bit)', 'Verwendet in': 'Smartphones der Galaxy-S26-Klasse', 'Tokens/s (7B FP16)': 'max. ~6', 'Tokens/s (7B Q4)': 'max. ~24' },
          { 'Speichertyp': 'HBM2E', 'Bandbreite': '~460 GB/s pro Stack', 'Verwendet in': 'Nvidia A100 80GB (gesamt 2 TB/s)', 'Tokens/s (7B FP16)': 'max. ~33', 'Tokens/s (7B Q4)': 'max. ~131' },
          { 'Speichertyp': 'HBM3', 'Bandbreite': '~819 GB/s pro Stack', 'Verwendet in': 'Nvidia H100 SXM (gesamt 3,35 TB/s)', 'Tokens/s (7B FP16)': 'max. ~59', 'Tokens/s (7B Q4)': 'max. ~234' },
          { 'Speichertyp': 'HBM3E', 'Bandbreite': '~1,2 TB/s pro Stack', 'Verwendet in': 'Nvidia H200 (gesamt 4,8 TB/s)', 'Tokens/s (7B FP16)': 'max. ~88', 'Tokens/s (7B Q4)': 'max. ~351' },
          { 'Speichertyp': 'HBM4', 'Bandbreite': '>2 TB/s pro Stack', 'Verwendet in': 'KI-Beschleuniger, in Serienfertigung', 'Tokens/s (7B FP16)': '>143', 'Tokens/s (7B Q4)': '>571' },
          { 'Speichertyp': 'HBM4E', 'Bandbreite': 'bis 3,6–4 TB/s pro Stack', 'Verwendet in': 'Muster seit Mai/Juni 2026', 'Tokens/s (7B FP16)': 'max. ~257', 'Tokens/s (7B Q4)': 'max. ~1.029' },
          { 'Speichertyp': 'LPDDR5X-PIM', 'Bandbreite': '76,8 GB/s; intern 614 GB/s', 'Verwendet in': 'Samsung-Testchip, noch in keinem Telefon', 'Tokens/s (7B FP16)': 'nicht gemessen', 'Tokens/s (7B Q4)': 'Llama-3.1-8B: 81,3 / 27,0' },
          { 'Speichertyp': 'LPDDR6', 'Bandbreite': '~114–154 GB/s (96 Bit)', 'Verwendet in': 'Erste Validierung mit Phone-Chip, 09/2026', 'Tokens/s (7B FP16)': 'max. ~8–11', 'Tokens/s (7B Q4)': 'max. ~33–44' },
        ],
      },
      'lpddr5x-bandwidth': {
        id: 'lpddr5x-bandwidth',
        title: 'LPDDR5X-Bandbreite nach Takt und Busbreite',
        content: [
          'Spitzenbandbreite = Datenrate × Busbreite ÷ 8. Dieselbe LPDDR5X-Generation kann deshalb sehr unterschiedliche Werte liefern: Ein Laptop oder Mini-PC mit 256-Bit-Bus hat bei gleicher Datenrate die vierfache Bandbreite eines 64-Bit-Designs.',
          'Die Tabelle zeigt berechnete theoretische Spitzenwerte. Die nutzbare Bandbreite ist niedriger, weil sich CPU, GPU und andere Blöcke den Speicher teilen und Zugriffsmuster nie ideal sind. Prüfen Sie vor einem Vergleich die tatsächliche Busbreite eines Geräts.',
        ],
        columns: ['Datenrate', '64 Bit', '128 Bit', '256 Bit'],
        rows: [
          { 'Datenrate': '8.533 MT/s', '64 Bit': '68,3 GB/s', '128 Bit': '136,5 GB/s', '256 Bit': '273,1 GB/s' },
          { 'Datenrate': '9.600 MT/s', '64 Bit': '76,8 GB/s', '128 Bit': '153,6 GB/s', '256 Bit': '307,2 GB/s' },
          { 'Datenrate': '10.700 MT/s', '64 Bit': '85,6 GB/s', '128 Bit': '171,2 GB/s', '256 Bit': '342,4 GB/s' },
          { 'Datenrate': '12.700 MT/s', '64 Bit': '101,6 GB/s', '128 Bit': '203,2 GB/s', '256 Bit': '406,4 GB/s' },
        ],
      },
      'lpddr-vs-hbm': {
        id: 'lpddr-vs-hbm',
        title: 'LPDDR vs HBM: Was ist der Unterschied?',
        content: [
          'LPDDR (Low-Power DDR) ist auf Energieeffizienz und kompakte Geräte ausgelegt. HBM (High Bandwidth Memory) stapelt DRAM-Dies und bindet sie über eine sehr breite Schnittstelle direkt neben dem Prozessor an.',
        ],
        columns: ['Merkmal', 'LPDDR5X', 'HBM3E / HBM4'],
        rows: [
          { 'Merkmal': 'Schnittstellenbreite', 'LPDDR5X': 'In Smartphones meist 64 Bit', 'HBM3E / HBM4': '1.024 / 2.048 Bit pro Stack' },
          { 'Merkmal': 'Aufbau', 'LPDDR5X': 'Package auf oder neben dem SoC', 'HBM3E / HBM4': 'Gestapelte Dies mit TSVs' },
          { 'Merkmal': 'Spitzenbandbreite', 'LPDDR5X': '85,6 GB/s (10,7 Gbit/s, 64 Bit)', 'HBM3E / HBM4': 'Rund 1,2 / über 2 TB/s pro Stack' },
          { 'Merkmal': 'Hauptziel', 'LPDDR5X': 'Wenig Strom, niedrige Kosten', 'HBM3E / HBM4': 'Maximale Bandbreite' },
          { 'Merkmal': 'Typische Geräte', 'LPDDR5X': 'Smartphones, Laptops, Edge-Chips', 'HBM3E / HBM4': 'KI-GPUs und Beschleuniger' },
        ],
      },
      'samsung-sk-hynix-roles': {
        id: 'samsung-sk-hynix-roles',
        title: 'Samsung und SK Hynix: Wer macht was',
        content: [
          '**SK Hynix: führend beim HBM-Umsatz.** Counterpoint Research sieht SK Hynix im 3. Quartal 2026 bei 44 % des HBM-Umsatzes, nach 56 % ein Jahr zuvor. Laut Unternehmen begannen Serienfertigung und Kundenlieferung von HBM4 im 2. Quartal 2026. Am 18. Juni 2026 lieferte es 12-lagige HBM4E-Muster mit bis zu 16 Gbit/s pro Pin aus und hat einen 16-lagigen HBM4-Stack mit 48 GB gezeigt.',
          '**Samsung: schnell wachsender HBM-Anteil und LPDDR5X-PIM.** Samsung erreichte im 3. Quartal 2026 35 % des HBM-Umsatzes, nach 23 % ein Jahr zuvor. Die HBM4-Serienfertigung begann im Februar 2026; am 29. Mai 2026 kündigte Samsung 12-lagige HBM4E-Muster mit bis zu 3,6 TB/s pro Stack an.',
          '**Test von LPDDR5X-PIM.** Auf der Hot Chips 2026 meldete Samsung 81,3 statt 27,0 Tokens/s bei Llama-3.1-8B, mit 614 GB/s interner PIM-Bandbreite gegenüber 76,8 GB/s auf dem normalen Weg. Der 16-GB-Baustein nutzt das Standard-Package mit 561 Kontakten; Software-Unterstützung ist trotzdem nötig.',
          '**Micron: der dritte HBM-Anbieter.** Micron hielt im 3. Quartal 2026 21 % des HBM-Umsatzes. Keiner der drei liefert die GPU-Rechenwerke selbst; Entwickler von Beschleunigern wie Nvidia und AMD kaufen den Speicher und integrieren ihn mit ihren Chips.',
          '**Zeitplan.** HBM4 wird jetzt in Serie gefertigt, HBM4E ist in der Musterphase, und LPDDR5X-PIM ist vorgeführtes Silizium ohne angekündigtes Smartphone-Design. Bei JEDEC läuft die Arbeit an LPDDR6-PIM.',
        ],
      },
      'on-device-limits': {
        id: 'on-device-limits',
        title: 'On-Device-KI-Grenzen beim Galaxy S26',
        content: [
          'Für die Galaxy-S26-Modelle wird LPDDR5X mit bis zu 10,7 Gbit/s berichtet. An einem 64-Bit-Bus sind das 85,6 GB/s; Samsung veröffentlicht für den Exynos 2600 keinen Bandbreitenwert. PromptQuorum hat die LLM-Geschwindigkeit auf diesem Telefon nicht getestet.',
          'Ein 7B-Modell in Q4 (rund 3,5 GB) hat bei dieser Bandbreite eine Obergrenze von etwa 24 Tokens/s. Ein 13B-Modell in Q4 (rund 6,5 GB) fällt auf etwa 13 Tokens/s und belegt einen großen Teil eines 12-GB-Telefons.',
          'Die Kapazität ist die zweite Grenze. Ein 70B-Modell in Q4 braucht etwa 35–40 GB, weit mehr als ein Smartphone bietet.',
          'Quantisierung ist unverzichtbar. Q4 ist ein gängiger Kompromiss aus Größe und Qualität; niedrigere Bittiefen sparen Platz und kosten Qualität. Siehe [wie viel VRAM lokale LLMs brauchen](/de/local-llms/how-much-vram-local-llm).',
          'Gut geeignet sind Autovervollständigung, kurze Zusammenfassungen, Transkription und einfache Assistenten. Lange Denkketten sind langsam. Zur App-Auswahl siehe [mobile lokale LLMs](/de/local-llms/mobile-local-llms).',
          'Auch Wärme zählt: Dauerhaftes Erzeugen kann ein Smartphone drosseln, sodass lange Läufe langsamer werden als kurze.',
        ],
        items: [
          'Obergrenze schätzen: Bandbreite ÷ Modellgröße in GB',
          '7B Q4 (3,5 GB): höchstens etwa 24 Tokens/s',
          '13B Q4 (6,5 GB): höchstens etwa 13 Tokens/s',
          '3B Q4 (1,5 GB): höchstens etwa 57 Tokens/s',
          '1B Q4 (0,5 GB): höchstens etwa 171 Tokens/s',
          'RAM für Betriebssystem und Apps freihalten',
        ],
      },
      'datacenter-vs-phone': {
        id: 'datacenter-vs-phone',
        title: 'Rechenzentrum vs. Telefon: Die 14x-Bandbreitenlücke',
        image: '/images/hbm-datacenter-vs-phone-gap-de.svg',
        imageCaption: 'Telefon (LPDDR5X 85,6 GB/s) vs ein HBM3E-Stack (rund 1,2 TB/s) beim selben 7B-Q4-Modell: Obergrenzen von etwa 24 und 351 Tokens/s. Eine ganze H200 hat 4,8 TB/s.',
        content: [
          'Ein HBM3E-Stack liefert rund 1,2 TB/s, das 14-Fache der 85,6 GB/s eines 64-Bit-LPDDR5X-Designs im Telefon. Eine ganze H200 kommt auf 4,8 TB/s, etwa das 56-Fache.',
          'HBM stapelt DRAM-Dies und verbindet sie über Through-Silicon-Vias (TSVs) mit einer sehr breiten Schnittstelle, die auf aufwendigem Packaging neben der GPU sitzt.',
          'Die Höhe ist nicht das Problem: Die JEDEC-Package-Dicke liegt unter 1 mm (720 µm bei HBM3, 775 µm bei HBM4). Hindernisse für Smartphones sind die breite Schnittstelle, das Packaging, der Stromverbrauch und die Kosten.',
          'Bei großen Modellen ist ein Telefon deshalb langsamer als eine Rechenzentrums-GPU. Kleinere Modelle, Quantisierung und Caching sind die praktischen Antworten.',
          'Der Vorteil des lokalen Betriebs: Prompts verarbeitet ein Modell auf dem eigenen Gerät, statt an einen Cloud-Anbieter gesendet zu werden, und es funktioniert ohne Netz. Prüfen Sie, was die jeweilige App überträgt.',
          'Samsungs LPDDR5X-PIM-Ergebnis (3,01-facher Token-Durchsatz) zeigt, dass Rechnen im Speicher auch ohne HBM helfen kann. Es ist ein Herstellertest mit einem Modell, kein Smartphone-Benchmark.',
          'Auch LPDDR6 erhöht die Bandbreite, mit JEDEC-Datenraten von 10.667–14.400 MT/s. Keiner der Schritte bringt Smartphones auf HBM-Niveau.',
        ],
      },
      'future-roadmap': {
        id: 'future-roadmap',
        title: 'Speicher-Roadmap: HBM4 und LPDDR6',
        content: [
          '**HBM4 / HBM4E:** HBM4 wird in Serie gefertigt, mit über 2 TB/s pro Stack und 2.048-Bit-Schnittstelle. HBM4E-Muster von Samsung (bis 3,6 TB/s) und SK Hynix (bis 16 Gbit/s pro Pin) folgten 2026. Diese Bausteine zielen auf KI-Beschleuniger, nicht auf Smartphones.',
          '**LPDDR5X-PIM:** Samsung zeigte getestetes Silizium auf der Hot Chips 2026 (25. August 2026). Bei Aktualisierung dieser Seite war noch kein ausgeliefertes Smartphone damit angekündigt.',
          '**LPDDR6:** JEDEC veröffentlichte den Standard (JESD209-6) im Juli 2025. Samsung meldet die Validierung von 16 GB LPDDR6 mit 10,7 Gbit/s auf Qualcomms Snapdragon 8 Elite Extreme Gen 6. Ein 96-Bit-Design mit LPDDR6 kommt rechnerisch auf etwa 114–154 GB/s.',
          '**Welche Smartphones LPDDR6 zuerst bekommen:** Berichte nennen nur höherwertige Konfigurationen, und Samsung hat nicht bestätigt, welche Galaxy-Modelle es nutzen.',
          '**Für On-Device-KI heute:** Planen Sie mit LPDDR5X. Prüfen Sie Datenrate und Busbreite eines Geräts und schätzen Sie die Obergrenze mit der Formel oben.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          { q: 'Wie hoch ist die Speicherbandbreite von LPDDR5X?', a: 'Das hängt von Datenrate und Busbreite ab. Bei 10,7 Gbit/s an 64 Bit sind es 85,6 GB/s, bei 9,6 Gbit/s 76,8 GB/s; ein 256-Bit-Bus liefert das Vierfache.' },
          { q: 'Warum ist Speicherbandbreite der Engpass für KI-Inferenz?', a: 'Für jedes Token liest der Prozessor die Modellgewichte erneut. Bei einzelnen Nutzern liefert der Speicher sie meist nicht so schnell, wie die Recheneinheiten sie verarbeiten könnten.' },
          { q: 'Was ist die Tokens-pro-Sekunde-Formel für On-Device-KI?', a: 'Obergrenze ≈ Speicherbandbreite ÷ Modellgröße in Bytes. 85,6 ÷ 14 GB (7B FP16) ergibt etwa 6 Tokens/s, 85,6 ÷ 3,5 GB (7B Q4) etwa 24. Reale Werte liegen darunter.' },
          { q: 'Dominiert SK Hynix den HBM-Markt?', a: 'SK Hynix führt, aber knapper als früher: 44 % des HBM-Umsatzes im 3. Quartal 2026, vor Samsung mit 35 % und Micron mit 21 % (Counterpoint Research).' },
          { q: 'Kann Samsung SK Hynix bei HBM einholen?', a: 'Der Abstand schrumpfte im 3. Quartal 2026 auf 9 Punkte, nach 33 Punkten ein Jahr zuvor (Counterpoint Research). Ob er sich schließt, hängt von den Aufträgen für HBM4 und HBM4E ab.' },
          { q: 'Wann kommt LPDDR6?', a: 'Der JEDEC-Standard erschien im Juli 2025, und Samsung meldete im September 2026 eine Chip-Validierung. Für eine breite Verfügbarkeit in Smartphones gibt es keinen bestätigten Termin.' },
          { q: 'Warum kann man kein HBM in ein Telefon packen?', a: 'HBM braucht eine sehr breite Schnittstelle und aufwendiges Packaging neben dem Prozessor und kostet weit mehr als LPDDR. Die Höhe ist nicht das Problem: Das Package ist unter 1 mm dick.' },
          { q: 'Wird LPDDR5X-PIM die Lücke zu HBM schließen?', a: 'Nur teilweise. Samsung maß bei Llama-3.1-8B den 3,01-fachen Token-Durchsatz gegenüber Standard-LPDDR5X, während ein HBM3E-Stack die 14-fache Bandbreite eines 64-Bit-LPDDR5X-Designs hat.' },
          { q: 'Ist FLOPS-Rechenleistung für On-Device-KI relevant?', a: 'Ja, besonders beim Verarbeiten langer Prompts und bei Bildmodellen. Bei der Texterzeugung Token für Token ist meist die Speicherbandbreite die engere Grenze.' },
          { q: 'Kann ich ein 70B-Modell auf dem Galaxy S26 ausführen?', a: 'Praktisch nicht. Ein 70B-Modell in Q4 braucht etwa 35–40 GB, und das Telefon hat weit weniger RAM.' },
          { q: 'Welche Modellgröße ist auf dem Gerät am besten?', a: 'Auf einem 12-GB-Telefon sind 3B- bis 7B-Modelle in Q4 ein sinnvoller Bereich. Kleinere antworten schneller, größere besser, brauchen aber mehr Speicher.' },
          { q: 'Kommt LPDDR5X-PIM ins Galaxy S27?', a: 'Samsung hat das nicht angekündigt. PIM braucht zudem Software-Unterstützung; ein getesteter Speicherchip ist noch keine Smartphone-Funktion.' },
          { q: 'Lässt sich die Speicherbandbreite für KI-Inferenz erhöhen?', a: 'Ja: höhere Datenraten, breitere Busse, LPDDR6 und Processing-In-Memory helfen. Im Smartphone setzen Strom, Platz und Kosten die Grenzen.' },
          { q: 'LPDDR vs HBM: Was ist der Unterschied?', a: 'LPDDR ist stromsparender Speicher für Smartphones und Laptops. HBM ist gestapeltes DRAM mit 1.024 oder 2.048 Bit Schnittstelle pro Stack und dient in KI-Beschleunigern für viel höhere Bandbreite.' },
        ]
      },
      'sources': {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Counterpoint Research: HBM-Umsatzanteile je Quartal](https://counterpointresearch.com/en/insights/global-dram-and-hbm-market-share)',
          '[Samsung Newsroom: Auslieferung der HBM4E-Muster](https://news.samsung.com/global/samsung-electronics-begins-shipment-of-industry-first-hbm4e-samples)',
          '[NVIDIA: Speicherbandbreite der H200](https://www.nvidia.com/en-us/data-center/h200/)',
          '[ServeTheHome: LPDDR5X-PIM auf der Hot Chips 2026](https://www.servethehome.com/samsung-lpddr5x-pim-at-hot-chips-2026/)',
          '[TrendForce: LPDDR6-Chipvalidierung](https://www.trendforce.com/news/2026/09/23/news-samsungs-lpddr6-passes-industry-first-snapdragon-validation-at-10-7-gbps-galaxy-s27-may-split-memory-tiers/)',
          '[TrendForce: HBM4E-Muster von SK Hynix (Bericht)](https://www.trendforce.com/news/2026/06/18/news-sk-hynix-ships-12-high-hbm4e-samples-boosts-bandwidth-to-16gbps-and-power-efficiency-by-over-20/)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Galaxy S26 Lokale KI Leitfaden: Galaxy AI & NPU erklärt (2026)](/de/local-llms/galaxy-s26-local-ai-on-device-2026) -- On-Device-KI auf dem Galaxy S26',
          '[MRAM und In-Memory-Computing: Der nächste Sprung für On-Device-KI?](/de/local-llms/mram-in-memory-computing-local-ai-2026) -- MRAM und In-Memory-Computing für KI',
          '[Wie viel VRAM braucht man für lokale LLMs?](/de/local-llms/how-much-vram-local-llm) -- Wie viel VRAM für lokale LLMs benötigt wird',
          '[Lokale LLM Hardware Guide](/de/local-llms/local-llm-hardware-guide) -- lokaler LLM Hardware-Guide 2026',
          '[Mobile lokale LLMs 2026: iPhone 16 Pro, iPad M4 & Snapdragon X](/de/local-llms/mobile-local-llms) -- lokale LLMs auf Mobilgeräten',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      'headline': 'On-Device KI und Speicher: Warum HBM die Geschwindigkeit lokaler KI antreibt (2026)',
      'description': 'HBM vs LPDDR5X: Speicherbandbreite ist der KI-Engpass. SK Hynix HBM4 vs Samsung LPDDR5X-PIM (Samsung-Test: 3-facher Token-Durchsatz). Warum On-Device KI langsam und Rechenzentrum-KI schnell ist.',
      'image': 'https://www.promptquorum.com/og-images/hbm-memory-on-device-ai-samsung-sk-hynix-2026.png',
      'datePublished': '2026-06-15',
      'dateModified': '2026-12-13',
      'author': { '@type': 'Organization', 'name': 'PromptQuorum' },
      'publisher': { '@type': 'Organization', 'name': 'PromptQuorum', 'url': 'https://www.promptquorum.com' },
      'inLanguage': 'de',
      'url': 'https://www.promptquorum.com/de/local-llms/hbm-memory-on-device-ai-samsung-sk-hynix-2026',
      'articleBody': 'Meist begrenzt die Speicherbandbreite, nicht die Rechenleistung, das Tempo lokaler LLMs. Ein 64-Bit-Design mit LPDDR5X erreicht höchstens 85,6 GB/s; ein HBM3E-Stack rund 1,2 TB/s, das 14-Fache.'
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      'inLanguage': 'de',
      'mainEntity': [
        {
          '@type': 'Question',
          'name': 'Warum ist Speicherbandbreite der Engpass für KI-Inferenz?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'Für jedes Token liest der Prozessor die Modellgewichte erneut. Bei einzelnen Nutzern liefert der Speicher sie meist nicht so schnell, wie die Recheneinheiten sie verarbeiten könnten.'
          }
        }
      ]
    }
  },
  fr: {
    freshness_tier: 'monthly',
    next_refresh_due: '2027-01-01',
    last_full_refresh: '2026-12-13',
    designSkin: 'hub',
    theme: 'Hardware & Performance',
    heroImage: '/images/hbm-memory-on-device-ai-samsung-sk-hynix-2026-overview-hero-fr.webp',
    title: 'IA Sur Appareil et Mémoire: Pourquoi HBM Détermine la Vitesse de l\'IA Locale (2026)',
    seoTitle: 'HBM vs LPDDR5X: Bande Passante IA Sur Appareil Expliquée',
    intro: 'Ce qui limite le plus souvent la vitesse d’écriture d’un LLM local, c’est la bande passante mémoire, pas les TOPS de calcul. Une LPDDR5X de smartphone (10.7 Gbit/s sur un bus 64 bits) plafonne à 85.6 GB/s ; une seule pile HBM3E atteint environ 1.2 TB/s, soit 14 fois plus, et une Nvidia H200 cumule plusieurs piles pour 4.8 TB/s. La HBM est produite par SK Hynix, Samsung et Micron : selon Counterpoint Research, leurs parts du chiffre d’affaires HBM au T3 2026 étaient de 44 %, 35 % et 21 %. En août 2026, Samsung a aussi montré la LPDDR5X-PIM (calcul en mémoire), qui a atteint dans son propre test 3.01 fois le débit de tokens d’une LPDDR5X standard. Ce guide explique le goulot d’étranglement mémoire, la différence entre LPDDR et HBM et ses conséquences pour l’IA sur appareil.',
    metaDescription: 'HBM vs LPDDR5X: La bande passante mémoire est le goulot d\'étranglement IA. SK Hynix HBM3E vs Samsung LPDDR5X-PIM. Pourquoi l\'IA sur appareil est lente et l\'IA data center est rapide.',
    publishDate: '2026-06-15',
    dateModified: '2026-12-13',
    readTime: 'Lecture 11 min',
    educationalLevel: 'Intermediate',
    audience: 'Ingénieurs IA, concepteurs matériel, quiconque curieux de savoir pourquoi l\'IA locale est plus lente que l\'IA cloud',
    primaryTerm: 'Mémoire HBM IA sur appareil',
    targetKeywords: ['mémoire hbm', 'bande passante hbm3e', 'bande passante lpddr5x', 'goulot d\'étranglement bande passante mémoire', 'vitesse ia sur appareil', 'sk hynix', 'samsung hbm'],
    leadAnswerBlock: '**La génération de texte d’un LLM (phase de décodage) dépend surtout de la bande passante : plafond en tokens/s ≈ bande passante mémoire ÷ taille du modèle en octets. La LPDDR5X à 85.6 GB/s plafonne un modèle de 3.5 GB (7B, Q4) vers 24 tokens/s ; une pile HBM3E d’environ 1.2 TB/s relève ce plafond d’un facteur 14. La HBM4 (plus de 2 TB/s par pile) est produite en série, et SK Hynix, Samsung et Micron se sont partagé le chiffre d’affaires HBM du T3 2026 à 44 % / 35 % / 21 % (Counterpoint Research). Côté smartphone, la LPDDR5X-PIM de Samsung a exécuté Llama-3.1-8B à 81.3 tokens/s contre 27.0 en LPDDR5X standard lors de son test présenté à Hot Chips 2026. Il s’agit de plafonds et de chiffres constructeur ; PromptQuorum ne les a pas testés.**',
    quickAnswerTop: {
      fr: {
        question: 'Pourquoi l’IA sur appareil est-elle bien plus lente que l’IA cloud ?',
        answer: 'À cause de la bande passante mémoire. Pour écrire chaque token, la puce relit les poids du modèle : la mémoire fixe donc la limite. La LPDDR5X d’un smartphone (85.6 GB/s) offre 14 fois moins de bande passante qu’une pile HBM3E (environ 1.2 TB/s), et les GPU de centre de données utilisent plusieurs piles. La LPDDR5X-PIM de Samsung calcule dans la puce mémoire elle-même et réduit une partie de l’écart.',
        bullets: [
          'Plafond : tokens/s ≈ bande passante ÷ taille du modèle en octets (phase de décodage)',
          'Modèle 7B en FP16 (14 GB) à 85.6 GB/s : environ 6 tokens/s ; en Q4 (3.5 GB) : environ 24',
          'Une pile HBM3E (environ 1.2 TB/s) : environ 88 tokens/s en 7B FP16, environ 351 en Q4',
          'Parts du chiffre d’affaires HBM T3 2026 : SK Hynix 44 %, Samsung 35 %, Micron 21 % (Counterpoint Research)',
          'LPDDR5X-PIM de Samsung : 81.3 contre 27.0 tokens/s sur Llama-3.1-8B dans son propre test',
          'La HBM4 est produite en série ; elle équipe les accélérateurs d’IA, pas les smartphones',
        ],
        updatedDate: '2026-12-13'
      }
    },
    toc: [
      { label: 'Points clés', anchor: '#key-takeaways' },
      { label: 'Pourquoi la bande passante mémoire détermine la vitesse de l’IA', anchor: '#why-memory-matters' },
      { label: 'Comparaison de bande passante : LPDDR5X contre HBM', anchor: '#bandwidth-table' },
      { label: 'Bande passante LPDDR5X selon le débit et le bus', anchor: '#lpddr5x-bandwidth' },
      { label: 'LPDDR ou HBM : quelle différence ?', anchor: '#lpddr-vs-hbm' },
      { label: 'Samsung et SK Hynix : qui fabrique quoi', anchor: '#samsung-sk-hynix-roles' },
      { label: 'Limites de l’IA sur appareil du Galaxy S26', anchor: '#on-device-limits' },
      { label: 'Centre de données contre smartphone : l’écart de 14x', anchor: '#datacenter-vs-phone' },
      { label: 'Feuille de route mémoire : HBM4 et LPDDR6', anchor: '#future-roadmap' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Sources', anchor: '#sources' },
      { label: 'Lectures complémentaires', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'C’est généralement la bande passante, pas les TOPS, qui limite le décodage. Le plafond vaut bande passante ÷ taille du modèle : un 7B en Q4 (3.5 GB) à 85.6 GB/s ne peut dépasser environ 24 tokens/s.',
          'Une pile HBM3E fournit environ 1.2 TB/s, 14 fois le chiffre du smartphone. Un GPU cumule plusieurs piles : Nvidia indique 3.35 TB/s pour la H100 SXM et 4.8 TB/s pour la H200.',
          'Marché HBM au T3 2026 en chiffre d’affaires (Counterpoint Research) : SK Hynix 44 %, Samsung 35 %, Micron 21 %. SK Hynix reste premier, mais détenait 56 % un an plus tôt.',
          'Samsung a présenté la LPDDR5X-PIM à Hot Chips 2026 : 81.3 contre 27.0 tokens/s sur Llama-3.1-8B (débit x3.01, exécution 2.28 fois plus courte) sur son propre accélérateur d’IA.',
          'Pour les grands modèles, les smartphones resteront derrière les GPU de centre de données : la HBM exige des interfaces très larges et un packaging avancé que les smartphones n’utilisent pas.',
          'Sur smartphone, les modèles petits et quantifiés restent le levier pratique. La PIM est une option en plus, absente des téléphones commercialisés.',
        ]
      },
      'why-memory-matters': {
        id: 'why-memory-matters',
        title: 'Pourquoi la bande passante mémoire détermine la vitesse de l’IA',
        content: [
          'En phase de décodage, un LLM produit un token à la fois et relit pour chacun les poids du modèle en mémoire. Le goulot d’étranglement habituel est la vitesse d’arrivée de ces octets, pas le nombre d’opérations que le NPU ou le GPU peut exécuter.',
          'Formule simplifiée : tokens/s maximum = bande passante ÷ taille du modèle en octets. Taille = paramètres × octets par poids. Un 7B en FP16 (2 octets par poids) pèse environ 14 GB ; à 85.6 GB/s, le plafond est d’environ 6 tokens/s.',
          'La quantification change le résultat. Q4 (environ 0.5 octet par poids) ramène un 7B à environ 3.5 GB, et la même mémoire autorise au plus environ 24 tokens/s. Les vitesses réelles sont inférieures.',
          'Plus de bande passante relève le plafond en proportion : avec les 1.2 TB/s d’une pile HBM3E, le plafond du 7B Q4 est d’environ 351 tokens/s. Les grands modèles ne sont pas réservés aux centres de données, mais il leur faut assez de capacité et de bande passante.',
          'Le traitement du prompt et l’entraînement dépendent bien davantage du calcul. C’est la génération token par token pour un seul utilisateur qui dépend le plus de la bande passante.',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Le décodage d’un LLM est limité par la bande passante : plafond = bande passante ÷ taille du modèle. 85.6 GB/s contre environ 1.2 TB/s par pile HBM3E, soit un écart de 14x.' },
          { type: 'plain-terms', text: 'Imaginez une usine : le calcul, ce sont les ouvriers ; la bande passante, la chaîne d’approvisionnement. Ajouter des ouvriers ne sert à rien si les pièces arrivent au même rythme.' }
        ],
      },
      'bandwidth-table': {
        id: 'bandwidth-table',
        title: 'Comparaison de bande passante : LPDDR5X contre HBM',
        image: '/images/hbm-bandwidth-comparison-fr.svg',
        imageCaption: 'Bande passante maximale : LPDDR5X 85.6 GB/s (10.7 Gbit/s, 64 bits) face à la HBM2E, HBM3, HBM3E, HBM4 et HBM4E par pile. Les tokens sont des plafonds calculés, pas des mesures.',
        columns: ['Type de mémoire', 'Bande passante', 'Utilisée dans', 'Tokens/s (7B FP16)', 'Tokens/s (7B Q4)'],
        rows: [
          { 'Type de mémoire': 'LPDDR5X 10.7 Gbps', 'Bande passante': '85.6 GB/s (64 bits)', 'Utilisée dans': 'Smartphones de classe Galaxy S26', 'Tokens/s (7B FP16)': 'max. ~6', 'Tokens/s (7B Q4)': 'max. ~24' },
          { 'Type de mémoire': 'HBM2E', 'Bande passante': '~460 GB/s par pile', 'Utilisée dans': 'Nvidia A100 80GB (2 TB/s au total)', 'Tokens/s (7B FP16)': 'max. ~33', 'Tokens/s (7B Q4)': 'max. ~131' },
          { 'Type de mémoire': 'HBM3', 'Bande passante': '~819 GB/s par pile', 'Utilisée dans': 'Nvidia H100 SXM (3.35 TB/s au total)', 'Tokens/s (7B FP16)': 'max. ~59', 'Tokens/s (7B Q4)': 'max. ~234' },
          { 'Type de mémoire': 'HBM3E', 'Bande passante': '~1.2 TB/s par pile', 'Utilisée dans': 'Nvidia H200 (4.8 TB/s au total)', 'Tokens/s (7B FP16)': 'max. ~88', 'Tokens/s (7B Q4)': 'max. ~351' },
          { 'Type de mémoire': 'HBM4', 'Bande passante': '>2 TB/s par pile', 'Utilisée dans': 'Accélérateurs d’IA, en série', 'Tokens/s (7B FP16)': '>143', 'Tokens/s (7B Q4)': '>571' },
          { 'Type de mémoire': 'HBM4E', 'Bande passante': 'jusqu’à 3.6–4 TB/s par pile', 'Utilisée dans': 'Échantillons depuis mai/juin 2026', 'Tokens/s (7B FP16)': 'max. ~257', 'Tokens/s (7B Q4)': 'max. ~1 029' },
          { 'Type de mémoire': 'LPDDR5X-PIM', 'Bande passante': '76.8 GB/s ; 614 GB/s en interne', 'Utilisée dans': 'Puce de test, pas encore en téléphone', 'Tokens/s (7B FP16)': 'non mesuré', 'Tokens/s (7B Q4)': 'Llama-3.1-8B: 81.3 / 27.0' },
          { 'Type de mémoire': 'LPDDR6', 'Bande passante': '~114–154 GB/s (96 bits)', 'Utilisée dans': '1re validation sur puce mobile, 09/2026', 'Tokens/s (7B FP16)': 'max. ~8–11', 'Tokens/s (7B Q4)': 'max. ~33–44' },
        ],
      },
      'lpddr5x-bandwidth': {
        id: 'lpddr5x-bandwidth',
        title: 'Bande passante LPDDR5X selon le débit et le bus',
        content: [
          'Bande passante maximale = débit de données × largeur de bus ÷ 8. La même génération LPDDR5X donne donc des chiffres très différents : un portable ou mini PC à bus 256 bits offre quatre fois la bande passante d’une conception 64 bits au même débit.',
          'Le tableau montre des maximums théoriques calculés. La bande passante réellement disponible est plus faible, car CPU, GPU et autres blocs partagent la mémoire et les accès ne sont jamais idéaux. Vérifiez la largeur de bus réelle d’un appareil avant de comparer.',
        ],
        columns: ['Débit', '64 bits', '128 bits', '256 bits'],
        rows: [
          { 'Débit': '8 533 MT/s', '64 bits': '68.3 GB/s', '128 bits': '136.5 GB/s', '256 bits': '273.1 GB/s' },
          { 'Débit': '9 600 MT/s', '64 bits': '76.8 GB/s', '128 bits': '153.6 GB/s', '256 bits': '307.2 GB/s' },
          { 'Débit': '10 700 MT/s', '64 bits': '85.6 GB/s', '128 bits': '171.2 GB/s', '256 bits': '342.4 GB/s' },
          { 'Débit': '12 700 MT/s', '64 bits': '101.6 GB/s', '128 bits': '203.2 GB/s', '256 bits': '406.4 GB/s' },
        ],
      },
      'lpddr-vs-hbm': {
        id: 'lpddr-vs-hbm',
        title: 'LPDDR ou HBM : quelle différence ?',
        content: [
          'La LPDDR (DDR basse consommation) est conçue pour l’efficacité énergétique et les appareils compacts. La HBM (mémoire à large bande passante) empile des puces DRAM et les relie par une interface très large près du processeur.',
        ],
        columns: ['Critère', 'LPDDR5X', 'HBM3E / HBM4'],
        rows: [
          { 'Critère': 'Largeur d’interface', 'LPDDR5X': '64 bits en général sur smartphone', 'HBM3E / HBM4': '1 024 / 2 048 bits par pile' },
          { 'Critère': 'Construction', 'LPDDR5X': 'Boîtier sur ou près du SoC', 'HBM3E / HBM4': 'Puces empilées reliées par TSV' },
          { 'Critère': 'Bande passante max.', 'LPDDR5X': '85.6 GB/s (10.7 Gbit/s, 64 bits)', 'HBM3E / HBM4': 'Env. 1.2 / plus de 2 TB/s par pile' },
          { 'Critère': 'Objectif principal', 'LPDDR5X': 'Faible consommation et coût', 'HBM3E / HBM4': 'Bande passante maximale' },
          { 'Critère': 'Appareils types', 'LPDDR5X': 'Smartphones, portables, puces edge', 'HBM3E / HBM4': 'GPU et accélérateurs d’IA' },
        ],
      },
      'samsung-sk-hynix-roles': {
        id: 'samsung-sk-hynix-roles',
        title: 'Samsung et SK Hynix : qui fabrique quoi',
        content: [
          '**SK Hynix : premier en chiffre d’affaires HBM.** Counterpoint Research crédite SK Hynix de 44 % du chiffre d’affaires HBM au T3 2026, contre 56 % un an plus tôt. L’entreprise indique que la production en série et la livraison de la HBM4 ont commencé au T2 2026. Le 18 juin 2026, elle a expédié des échantillons HBM4E à 12 couches allant jusqu’à 16 Gbit/s par broche, et elle a montré une pile HBM4 à 16 couches de 48 GB.',
          '**Samsung : part HBM en forte hausse et LPDDR5X-PIM.** Samsung a atteint 35 % du chiffre d’affaires HBM au T3 2026, contre 23 % un an plus tôt. La production en série de la HBM4 a débuté en février 2026, et des échantillons HBM4E à 12 couches ont été annoncés le 29 mai 2026, jusqu’à 3.6 TB/s par pile.',
          '**Le test LPDDR5X-PIM.** À Hot Chips 2026, Samsung a annoncé 81.3 contre 27.0 tokens/s sur Llama-3.1-8B, avec 614 GB/s de bande passante PIM interne contre 76.8 GB/s par le chemin classique. Le composant de 16 GB utilise le boîtier standard à 561 billes ; un support logiciel reste nécessaire.',
          '**Micron : le troisième fournisseur de HBM.** Micron détenait 21 % du chiffre d’affaires HBM au T3 2026. Aucun des trois ne fournit le calcul du GPU ; des concepteurs comme Nvidia et AMD achètent la mémoire et l’assemblent avec leurs puces.',
          '**Calendrier.** La HBM4 est produite en série, la HBM4E en est aux échantillons et la LPDDR5X-PIM est un silicium démontré, sans conception de smartphone annoncée. Les travaux JEDEC sur la LPDDR6-PIM se poursuivent.',
        ],
      },
      'on-device-limits': {
        id: 'on-device-limits',
        title: 'Limites de l’IA sur appareil du Galaxy S26',
        content: [
          'Les modèles Galaxy S26 utiliseraient de la LPDDR5X jusqu’à 10.7 Gbit/s, d’après les informations publiées. Sur un bus 64 bits, cela donne 85.6 GB/s ; Samsung ne publie pas de bande passante pour l’Exynos 2600. PromptQuorum n’a pas testé la vitesse d’un LLM sur ce téléphone.',
          'Un 7B en Q4 (environ 3.5 GB) a, à cette bande passante, un plafond d’environ 24 tokens/s. Un 13B en Q4 (environ 6.5 GB) tombe à environ 13 tokens/s et occupe une bonne part d’un téléphone de 12 GB.',
          'La capacité est la seconde limite. Un modèle 70B en Q4 demande environ 35–40 GB, bien plus que n’offre un smartphone.',
          'La quantification est indispensable. Q4 est un compromis courant entre taille et qualité ; moins de bits économisent de la place et coûtent en qualité. Voir [combien de VRAM il faut aux LLM locaux](/fr/local-llms/how-much-vram-local-llm).',
          'Bons usages : saisie prédictive, résumés courts, transcription, assistants simples. Les longs raisonnements sont lents. Pour choisir une application, voir [les LLM locaux sur mobile](/fr/local-llms/mobile-local-llms).',
          'La chaleur compte aussi : une génération prolongée peut brider le téléphone, et les longues sessions ralentissent.',
        ],
        items: [
          'Estimer le plafond : bande passante ÷ taille du modèle en GB',
          '7B Q4 (3.5 GB) : plafond d’environ 24 tokens/s',
          '13B Q4 (6.5 GB) : plafond d’environ 13 tokens/s',
          '3B Q4 (1.5 GB) : plafond d’environ 57 tokens/s',
          '1B Q4 (0.5 GB) : plafond d’environ 171 tokens/s',
          'Laisser de la RAM au système et aux applications',
        ],
      },
      'datacenter-vs-phone': {
        id: 'datacenter-vs-phone',
        title: 'Centre de données contre smartphone : l’écart de 14x',
        image: '/images/hbm-datacenter-vs-phone-gap-fr.svg',
        imageCaption: 'Smartphone (LPDDR5X 85.6 GB/s) face à une pile HBM3E (environ 1.2 TB/s) pour le même 7B Q4 : plafonds d’environ 24 et 351 tokens/s. Une H200 entière offre 4.8 TB/s.',
        content: [
          'Une pile HBM3E fournit environ 1.2 TB/s, 14 fois les 85.6 GB/s d’une conception LPDDR5X 64 bits. Une H200 entière atteint 4.8 TB/s, environ 56 fois le chiffre du smartphone.',
          'La HBM empile des puces DRAM et les relie par des vias traversant le silicium (TSV) à une interface très large, placée près du GPU grâce à un packaging avancé.',
          'La hauteur n’est pas le problème : l’épaisseur JEDEC du boîtier est inférieure à 1 mm (720 µm pour la HBM3, 775 µm pour la HBM4). Les obstacles sont l’interface large, le packaging, la consommation et le coût.',
          'Pour les grands modèles, un smartphone sera donc plus lent qu’un GPU de centre de données. Modèles plus petits, quantification et mise en cache sont les réponses pratiques.',
          'L’atout de l’exécution locale : un modèle sur votre appareil traite les prompts au lieu de les envoyer à un fournisseur cloud, et cela fonctionne sans réseau. Vérifiez ce que chaque application transmet.',
          'Le résultat LPDDR5X-PIM (débit x3.01) montre que calculer dans la mémoire peut aider sans HBM. C’est un test constructeur sur un modèle, pas un benchmark de smartphone.',
          'La LPDDR6 augmente aussi la bande passante, avec des débits JEDEC de 10 667 à 14 400 MT/s. Aucune de ces étapes n’amène les smartphones au niveau de la HBM.',
        ],
      },
      'future-roadmap': {
        id: 'future-roadmap',
        title: 'Feuille de route mémoire : HBM4 et LPDDR6',
        content: [
          '**HBM4 / HBM4E :** la HBM4 est produite en série, avec plus de 2 TB/s par pile et une interface de 2 048 bits. Des échantillons HBM4E de Samsung (jusqu’à 3.6 TB/s) et de SK Hynix (jusqu’à 16 Gbit/s par broche) ont suivi en 2026. Ils visent les accélérateurs d’IA, pas les smartphones.',
          '**LPDDR5X-PIM :** Samsung a montré un silicium testé à Hot Chips 2026 (25 août 2026). Aucun smartphone commercialisé avec cette mémoire n’était annoncé à la mise à jour de cette page.',
          '**LPDDR6 :** JEDEC a publié la norme (JESD209-6) en juillet 2025. Samsung indique avoir validé 16 GB de LPDDR6 à 10.7 Gbit/s sur le Snapdragon 8 Elite Extreme Gen 6 de Qualcomm. Une conception LPDDR6 96 bits correspond à environ 114–154 GB/s.',
          '**Quels smartphones auront d’abord la LPDDR6 :** les informations publiées ne citent que des configurations haut de gamme, et Samsung n’a pas confirmé les modèles Galaxy concernés.',
          '**Pour l’IA sur appareil aujourd’hui :** raisonnez en LPDDR5X. Vérifiez le débit et la largeur de bus de l’appareil, puis estimez le plafond avec la formule ci-dessus.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          { q: 'Quelle est la bande passante de la mémoire LPDDR5X ?', a: 'Elle dépend du débit et du bus. À 10.7 Gbit/s sur 64 bits : 85.6 GB/s ; à 9.6 Gbit/s : 76.8 GB/s ; un bus 256 bits quadruple le chiffre.' },
          { q: 'Pourquoi la bande passante mémoire limite-t-elle l’inférence ?', a: 'Pour générer chaque token, le processeur relit les poids du modèle. Pour un seul utilisateur, la mémoire ne les livre généralement pas aussi vite que le calcul pourrait les exploiter.' },
          { q: 'Quelle est la formule des tokens par seconde sur appareil ?', a: 'Plafond ≈ bande passante ÷ taille du modèle en octets. 85.6 ÷ 14 GB (7B FP16) donne environ 6 tokens/s ; 85.6 ÷ 3.5 GB (7B Q4), environ 24. La vitesse réelle est inférieure.' },
          { q: 'SK Hynix domine-t-il la HBM ?', a: 'SK Hynix mène, mais avec moins d’avance : 44 % du chiffre d’affaires HBM au T3 2026, contre 35 % pour Samsung et 21 % pour Micron, selon Counterpoint Research.' },
          { q: 'Samsung peut-il rattraper SK Hynix sur la HBM ?', a: 'L’écart est tombé à 9 points au T3 2026, contre 33 un an plus tôt (Counterpoint Research). Sa fermeture dépend des commandes de HBM4 et HBM4E.' },
          { q: 'Quand la LPDDR6 arrive-t-elle ?', a: 'La norme JEDEC est parue en juillet 2025 et Samsung a annoncé une validation en septembre 2026. Aucune date n’est confirmée pour une diffusion large dans les smartphones.' },
          { q: 'Pourquoi ne peut-on pas mettre de la HBM dans un smartphone ?', a: 'Il faut une interface très large et un packaging avancé près du processeur, et elle coûte bien plus que la LPDDR. La hauteur n’est pas en cause : le boîtier fait moins de 1 mm.' },
          { q: 'La LPDDR5X-PIM comblera-t-elle l’écart avec la HBM ?', a: 'En partie seulement. Samsung a mesuré un débit x3.01 face à la LPDDR5X standard sur Llama-3.1-8B, alors qu’une pile HBM3E a 14 fois la bande passante d’une conception LPDDR5X 64 bits.' },
          { q: 'Les FLOPS comptent-ils pour l’IA sur appareil ?', a: 'Oui, surtout pour traiter de longs prompts et pour les modèles d’image. Pour la génération de texte token par token, la bande passante est généralement la limite la plus serrée.' },
          { q: 'Puis-je exécuter un modèle 70B sur le Galaxy S26 ?', a: 'En pratique, non. Un 70B en Q4 demande environ 35–40 GB, bien plus que la RAM du téléphone.' },
          { q: 'Quelle taille de modèle choisir sur appareil ?', a: 'Sur un téléphone de 12 GB, des modèles de 3B à 7B en Q4 forment une plage raisonnable. Les petits répondent plus vite ; les grands mieux, avec plus de mémoire.' },
          { q: 'Le Galaxy S27 aura-t-il la LPDDR5X-PIM ?', a: 'Samsung ne l’a pas annoncé. La PIM exige aussi un support logiciel : une puce mémoire testée n’est pas encore une fonction du téléphone.' },
          { q: 'Peut-on augmenter la bande passante pour l’inférence ?', a: 'Oui : débits plus élevés, bus plus larges, LPDDR6 et calcul en mémoire y aident. Dans un smartphone, consommation, place et coût fixent les limites.' },
          { q: 'LPDDR ou HBM : quelle différence ?', a: 'La LPDDR est une mémoire basse consommation pour smartphones et portables. La HBM est de la DRAM empilée à interface de 1 024 ou 2 048 bits par pile, utilisée dans les accélérateurs d’IA pour sa bande passante bien supérieure.' },
        ]
      },
      'sources': {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Counterpoint Research: Parts du chiffre d’affaires HBM par trimestre](https://counterpointresearch.com/en/insights/global-dram-and-hbm-market-share)',
          '[Samsung Newsroom: Envoi d’échantillons HBM4E](https://news.samsung.com/global/samsung-electronics-begins-shipment-of-industry-first-hbm4e-samples)',
          '[NVIDIA: Bande passante mémoire de la H200](https://www.nvidia.com/en-us/data-center/h200/)',
          '[ServeTheHome: LPDDR5X-PIM à Hot Chips 2026](https://www.servethehome.com/samsung-lpddr5x-pim-at-hot-chips-2026/)',
          '[TrendForce: Validation d’une puce LPDDR6](https://www.trendforce.com/news/2026/09/23/news-samsungs-lpddr6-passes-industry-first-snapdragon-validation-at-10-7-gbps-galaxy-s27-may-split-memory-tiers/)',
          '[TrendForce: Échantillons HBM4E de SK Hynix (article)](https://www.trendforce.com/news/2026/06/18/news-sk-hynix-ships-12-high-hbm4e-samples-boosts-bandwidth-to-16gbps-and-power-efficiency-by-over-20/)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures recommandées',
        items: [
          '[Guide Galaxy S26 IA Locale: Galaxy AI et NPU Expliqués (2026)](/fr/local-llms/galaxy-s26-local-ai-on-device-2026) -- IA locale sur le Galaxy S26',
          '[MRAM et informatique en mémoire: le prochain bond pour l\'IA sur appareil?](/fr/local-llms/mram-in-memory-computing-local-ai-2026) -- MRAM et informatique en mémoire pour IA',
          '[Combien de VRAM faut-il pour les LLM locaux ?](/fr/local-llms/how-much-vram-local-llm) -- VRAM nécessaire pour les LLM locaux',
          '[Guide matériel LLM local](/fr/local-llms/local-llm-hardware-guide) -- guide matériel LLM local 2026',
          '[LLMs locaux mobiles 2026 : iPhone 16 Pro, iPad M4 & Snapdragon X](/fr/local-llms/mobile-local-llms) -- LLMs locaux sur mobile',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      'headline': 'IA Sur Appareil et Mémoire: Pourquoi HBM Détermine la Vitesse de l\'IA Locale (2026)',
      'description': 'HBM vs LPDDR5X: La bande passante mémoire est le goulot d\'étranglement IA. SK Hynix HBM4 vs Samsung LPDDR5X-PIM (test Samsung : 3x plus de tokens/s). Pourquoi l\'IA sur appareil est lente et l\'IA data center est rapide.',
      'image': 'https://www.promptquorum.com/og-images/hbm-memory-on-device-ai-samsung-sk-hynix-2026.png',
      'datePublished': '2026-06-15',
      'dateModified': '2026-12-13',
      'author': { '@type': 'Organization', 'name': 'PromptQuorum' },
      'publisher': { '@type': 'Organization', 'name': 'PromptQuorum', 'url': 'https://www.promptquorum.com' },
      'inLanguage': 'fr',
      'url': 'https://www.promptquorum.com/fr/local-llms/hbm-memory-on-device-ai-samsung-sk-hynix-2026',
      'articleBody': 'La bande passante mémoire, plus que les TOPS, limite généralement la vitesse d’un LLM local. Une conception LPDDR5X 64 bits plafonne à 85.6 GB/s ; une pile HBM3E atteint environ 1.2 TB/s, 14 fois plus.'
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      'inLanguage': 'fr',
      'mainEntity': [
        {
          '@type': 'Question',
          'name': 'Pourquoi la bande passante mémoire limite-t-elle l’inférence ?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'Pour générer chaque token, le processeur relit les poids du modèle. Pour un seul utilisateur, la mémoire ne les livre généralement pas aussi vite que le calcul pourrait les exploiter.'
          }
        }
      ]
    }
  },
  ja: {
    freshness_tier: 'monthly',
    next_refresh_due: '2027-01-01',
    last_full_refresh: '2026-12-13',
    designSkin: 'hub',
    theme: 'Hardware & Performance',
    heroImage: '/images/hbm-memory-on-device-ai-samsung-sk-hynix-2026-overview-hero-ja.webp',
    title: 'オンデバイスAIとメモリ: HBMメモリがローカルAIを加速する理由 (2026)',
    seoTitle: 'HBM vs LPDDR5X: オンデバイスAI帯域幅の完全ガイド',
    intro: 'ローカルLLMが文章を書く速さを主に制限するのは、演算性能のTOPSではなくメモリ帯域幅です。スマートフォン級のLPDDR5X(64ビットバスで10.7 Gbps)は最大85.6 GB/sです。HBM3Eは1スタックで約1.2 TB/sと14倍に達し、Nvidia H200は複数スタックで4.8 TB/sになります。HBMはSK Hynix、Samsung、Micronが製造しており、Counterpoint Researchによる2026年第3四半期のHBM売上シェアはそれぞれ44%、35%、21%です。2026年8月にはSamsungがLPDDR5X-PIM(メモリ内処理)を発表し、自社テストで標準LPDDR5Xの3.01倍のトークン処理量を記録しました。このガイドでは、メモリのボトルネック、LPDDRとHBMの違い、オンデバイスAIへの影響を説明します。',
    metaDescription: 'HBM vs LPDDR5X: メモリ帯域幅はAIボトルネック。SK Hynix HBM3E vs Samsung LPDDR5X-PIM。オンデバイスAIが遅い理由、データセンターAIが速い理由。',
    publishDate: '2026-06-15',
    dateModified: '2026-12-13',
    readTime: '11分で読了',
    educationalLevel: 'Intermediate',
    audience: 'AIエンジニア、ハードウェア設計者、ローカルAIがクラウドAIより遅い理由に関心のある人',
    primaryTerm: 'HBMメモリ オンデバイスAI',
    targetKeywords: ['hbm memory', 'hbm3e bandwidth', 'lpddr5x bandwidth', 'memory bandwidth bottleneck', 'on device ai speed', 'sk hynix', 'samsung hbm'],
    leadAnswerBlock: '**LLMの文章生成(デコード段階)は主に帯域幅で決まります。上限tokens/sec ≈ メモリ帯域幅 ÷ モデルのバイト数です。85.6 GB/sのLPDDR5Xでは3.5 GBのモデル(7B、Q4)は約24 tokens/secが上限で、約1.2 TB/sのHBM3Eスタックなら上限は約14倍になります。HBM4(1スタックあたり2 TB/s超)は量産中で、2026年第3四半期のHBM売上シェアはSK Hynix 44%、Samsung 35%、Micron 21%です(Counterpoint Research)。スマートフォン側では、SamsungのLPDDR5X-PIMがHot Chips 2026のテストでLlama-3.1-8Bを81.3 tokens/sec(標準LPDDR5Xは27.0)で実行しました。いずれも理論上限またはメーカー公表値で、PromptQuorumは検証していません。**',
    quickAnswerTop: {
      ja: {
        question: 'なぜオンデバイスAIはクラウドAIよりずっと遅いのですか?',
        answer: 'メモリ帯域幅が理由です。1トークンを書くたびにチップはモデルの重みを読み直すため、速度はメモリで頭打ちになります。スマートフォン級のLPDDR5X(85.6 GB/s)は、HBM3E 1スタック(約1.2 TB/s)より帯域幅が14分の1で、データセンターGPUは複数スタックを使います。SamsungのLPDDR5X-PIMはメモリチップ内で計算し、差の一部を縮めます。',
        bullets: [
          '上限: tokens/sec ≈ メモリ帯域幅 ÷ モデルのバイト数(デコード段階)',
          'FP16の7Bモデル(14 GB)は85.6 GB/sで約6 tokens/sec、Q4(3.5 GB)なら約24',
          'HBM3E 1スタック(約1.2 TB/s): 7B FP16で約88、Q4で約351 tokens/sec',
          '2026年Q3のHBM売上シェア: SK Hynix 44%、Samsung 35%、Micron 21%(Counterpoint Research)',
          'SamsungのLPDDR5X-PIM: 自社テストのLlama-3.1-8Bで81.3対27.0 tokens/sec',
          'HBM4は量産中。搭載先はAIアクセラレータで、スマートフォンではありません',
        ],
        updatedDate: '2026-12-13'
      }
    },
    toc: [
      { label: '重要ポイント', anchor: '#key-takeaways' },
      { label: 'メモリ帯域幅がAI速度を決める理由', anchor: '#why-memory-matters' },
      { label: 'メモリ帯域幅の比較: LPDDR5X vs HBM', anchor: '#bandwidth-table' },
      { label: '速度とバス幅ごとのLPDDR5X帯域幅', anchor: '#lpddr5x-bandwidth' },
      { label: 'LPDDRとHBMの違い', anchor: '#lpddr-vs-hbm' },
      { label: 'SamsungとSK Hynix: 何を作っているか', anchor: '#samsung-sk-hynix-roles' },
      { label: 'Galaxy S26のオンデバイスAIの限界', anchor: '#on-device-limits' },
      { label: 'データセンターとスマートフォン: 14倍の帯域幅差', anchor: '#datacenter-vs-phone' },
      { label: 'メモリのロードマップ: HBM4とLPDDR6', anchor: '#future-roadmap' },
      { label: 'よくある質問', anchor: '#faq' },
      { label: '出典', anchor: '#sources' },
      { label: '関連記事', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'デコード段階を制限するのは通常TOPSではなく帯域幅です。上限は帯域幅÷モデルサイズで、Q4の7Bモデル(3.5 GB)は85.6 GB/sでは約24 tokens/secを超えられません。',
          'HBM3E 1スタックは約1.2 TB/sで、スマートフォンの14倍です。GPUは複数スタックを束ねます。Nvidiaの公表値はH100 SXMが3.35 TB/s、H200が4.8 TB/sです。',
          '2026年Q3の売上ベースHBM市場(Counterpoint Research): SK Hynix 44%、Samsung 35%、Micron 21%。SK Hynixは首位ですが、1年前は56%でした。',
          'SamsungはHot Chips 2026でLPDDR5X-PIMを発表しました。自社のエッジAIアクセラレータ上で、Llama-3.1-8Bが81.3対27.0 tokens/sec(処理量3.01倍、実行時間は2.28分の1)です。',
          '大規模モデルではスマートフォンはデータセンターGPUに及びません。HBMには非常に幅の広いインターフェースと高度なパッケージングが必要だからです。',
          'スマートフォンでは小型の量子化モデルが現実的な手段です。PIMは追加の選択肢ですが、発売済みの端末にはまだ搭載されていません。',
        ]
      },
      'why-memory-matters': {
        id: 'why-memory-matters',
        title: 'メモリ帯域幅がAI速度を決める理由',
        content: [
          'デコード段階のLLMはトークンを1つずつ生成し、そのたびにモデルの重みをメモリから読みます。通常の制約はNPUやGPUの演算回数ではなく、データが届く速さです。',
          '簡略式: 最大tokens/sec = メモリ帯域幅 ÷ モデルのバイト数。モデルサイズ = パラメータ数 × 重み1つのバイト数です。FP16(重み2バイト)の7Bモデルは約14 GBで、85.6 GB/sでは上限が約6 tokens/secです。',
          '量子化で結果は変わります。Q4(重み約0.5バイト)なら7Bは約3.5 GBになり、同じメモリでの上限は約24 tokens/secです。実際の速度はこれより低くなります。',
          '帯域幅が増えれば上限も比例して上がります。HBM3E 1スタックの約1.2 TB/sでは、7B Q4の上限は約351 tokens/secです。大規模モデルはデータセンター専用ではありませんが、十分な容量と帯域幅の両方が必要です。',
          'プロンプト処理と学習は演算性能への依存がずっと大きくなります。帯域幅が最も効くのは、1人のユーザー向けのトークンごとの生成です。',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'LLMのデコードは帯域幅で制限されます。上限 = 帯域幅 ÷ モデルサイズ。85.6 GB/sとHBM3E 1スタック約1.2 TB/sの差は14倍です。' },
          { type: 'plain-terms', text: '工場にたとえると、演算は作業員、帯域幅は部品の搬入ラインです。部品の届く速さが同じなら、作業員を増やしても意味がありません。' }
        ],
      },
      'bandwidth-table': {
        id: 'bandwidth-table',
        title: 'メモリ帯域幅の比較: LPDDR5X vs HBM',
        image: '/images/hbm-bandwidth-comparison-ja.svg',
        imageCaption: '最大帯域幅: LPDDR5X 85.6 GB/s(10.7 Gbps、64ビット)と、HBM2E、HBM3、HBM3E、HBM4、HBM4Eの1スタック値。トークン値は計算上の上限で、実測ではありません。',
        columns: ['メモリの種類', '帯域幅', '搭載先', 'Tokens/sec (7B FP16)', 'Tokens/sec (7B Q4)'],
        rows: [
          { 'メモリの種類': 'LPDDR5X 10.7 Gbps', '帯域幅': '85.6 GB/s (64ビット)', '搭載先': 'Galaxy S26級のスマートフォン', 'Tokens/sec (7B FP16)': '最大 ~6', 'Tokens/sec (7B Q4)': '最大 ~24' },
          { 'メモリの種類': 'HBM2E', '帯域幅': '~460 GB/s/スタック', '搭載先': 'Nvidia A100 80GB(合計2 TB/s)', 'Tokens/sec (7B FP16)': '最大 ~33', 'Tokens/sec (7B Q4)': '最大 ~131' },
          { 'メモリの種類': 'HBM3', '帯域幅': '~819 GB/s/スタック', '搭載先': 'Nvidia H100 SXM(合計3.35 TB/s)', 'Tokens/sec (7B FP16)': '最大 ~59', 'Tokens/sec (7B Q4)': '最大 ~234' },
          { 'メモリの種類': 'HBM3E', '帯域幅': '~1.2 TB/s/スタック', '搭載先': 'Nvidia H200(合計4.8 TB/s)', 'Tokens/sec (7B FP16)': '最大 ~88', 'Tokens/sec (7B Q4)': '最大 ~351' },
          { 'メモリの種類': 'HBM4', '帯域幅': '>2 TB/s/スタック', '搭載先': 'AIアクセラレータ(量産中)', 'Tokens/sec (7B FP16)': '>143', 'Tokens/sec (7B Q4)': '>571' },
          { 'メモリの種類': 'HBM4E', '帯域幅': '最大 3.6–4 TB/s/スタック', '搭載先': '2026年5〜6月にサンプル出荷', 'Tokens/sec (7B FP16)': '最大 ~257', 'Tokens/sec (7B Q4)': '最大 ~1,029' },
          { 'メモリの種類': 'LPDDR5X-PIM', '帯域幅': '76.8 GB/s、内部614 GB/s', '搭載先': 'Samsungの試験チップ(端末未搭載)', 'Tokens/sec (7B FP16)': '未測定', 'Tokens/sec (7B Q4)': 'Llama-3.1-8B: 81.3 / 27.0' },
          { 'メモリの種類': 'LPDDR6', '帯域幅': '~114–154 GB/s (96ビット)', '搭載先': '2026年9月にスマホ用SoCで初検証', 'Tokens/sec (7B FP16)': '最大 ~8–11', 'Tokens/sec (7B Q4)': '最大 ~33–44' },
        ],
      },
      'lpddr5x-bandwidth': {
        id: 'lpddr5x-bandwidth',
        title: '速度とバス幅ごとのLPDDR5X帯域幅',
        content: [
          '最大帯域幅 = データレート × バス幅 ÷ 8です。そのため同じLPDDR5Xでも数値は大きく異なります。256ビットバスのノートPCやミニPCは、同じデータレートの64ビット構成の4倍の帯域幅です。',
          '表は計算上の理論最大値です。CPU、GPUなどがメモリを共有し、アクセスも理想的ではないため、実際の帯域幅は低くなります。比較する前に端末の実際のバス幅を確認してください。',
        ],
        columns: ['データレート', '64ビット', '128ビット', '256ビット'],
        rows: [
          { 'データレート': '8,533 MT/s', '64ビット': '68.3 GB/s', '128ビット': '136.5 GB/s', '256ビット': '273.1 GB/s' },
          { 'データレート': '9,600 MT/s', '64ビット': '76.8 GB/s', '128ビット': '153.6 GB/s', '256ビット': '307.2 GB/s' },
          { 'データレート': '10,700 MT/s', '64ビット': '85.6 GB/s', '128ビット': '171.2 GB/s', '256ビット': '342.4 GB/s' },
          { 'データレート': '12,700 MT/s', '64ビット': '101.6 GB/s', '128ビット': '203.2 GB/s', '256ビット': '406.4 GB/s' },
        ],
      },
      'lpddr-vs-hbm': {
        id: 'lpddr-vs-hbm',
        title: 'LPDDRとHBMの違い',
        content: [
          'LPDDR(低消費電力DDR)は省電力と小型機器向けです。HBM(広帯域メモリ)はDRAMダイを積層し、プロセッサの近くで非常に幅の広いインターフェースに接続します。',
        ],
        columns: ['項目', 'LPDDR5X', 'HBM3E / HBM4'],
        rows: [
          { '項目': 'インターフェース幅', 'LPDDR5X': 'スマホでは通常64ビット', 'HBM3E / HBM4': '1,024 / 2,048ビット(1スタック)' },
          { '項目': '構造', 'LPDDR5X': 'SoCの上または隣のパッケージ', 'HBM3E / HBM4': 'TSVで接続した積層ダイ' },
          { '項目': '最大帯域幅', 'LPDDR5X': '85.6 GB/s(10.7 Gbps、64ビット)', 'HBM3E / HBM4': '約1.2 / 2超 TB/s(1スタック)' },
          { '項目': '主な目的', 'LPDDR5X': '低消費電力と低コスト', 'HBM3E / HBM4': '帯域幅の最大化' },
          { '項目': '主な搭載機器', 'LPDDR5X': 'スマホ、ノートPC、エッジ用チップ', 'HBM3E / HBM4': 'AI向けGPUとアクセラレータ' },
        ],
      },
      'samsung-sk-hynix-roles': {
        id: 'samsung-sk-hynix-roles',
        title: 'SamsungとSK Hynix: 何を作っているか',
        content: [
          '**SK Hynix: HBM売上の首位。** Counterpoint Researchによると、2026年Q3のHBM売上シェアは44%で、1年前の56%から下がりました。同社はHBM4の量産と顧客への供給を2026年Q2に始めたとしています。2026年6月18日には1ピンあたり最大16 Gbpsの12層HBM4Eサンプルを出荷し、16層48 GBのHBM4スタックも披露しています。',
          '**Samsung: HBMシェアの急伸とLPDDR5X-PIM。** 2026年Q3のHBM売上シェアは35%で、1年前は23%でした。HBM4の量産は2026年2月に開始し、2026年5月29日には1スタック最大3.6 TB/sの12層HBM4Eサンプルを発表しました。',
          '**LPDDR5X-PIMのテスト。** Hot Chips 2026でSamsungは、Llama-3.1-8Bで81.3対27.0 tokens/sec、内部PIM帯域幅614 GB/s(通常経路は76.8 GB/s)を報告しました。16 GBの部品は標準の561ボールパッケージですが、ソフトウェア対応が必要です。',
          '**Micron: 3社目のHBMサプライヤー。** Micronの2026年Q3のHBM売上シェアは21%です。3社ともGPUの演算部は供給せず、NvidiaやAMDなどの設計会社がメモリを調達して自社チップと組み合わせます。',
          '**スケジュール。** HBM4は量産中、HBM4Eはサンプル段階、LPDDR5X-PIMは実証済みシリコンですが、スマートフォンへの採用は発表されていません。LPDDR6-PIMはJEDECで策定作業が続いています。',
        ],
      },
      'on-device-limits': {
        id: 'on-device-limits',
        title: 'Galaxy S26のオンデバイスAIの限界',
        content: [
          'Galaxy S26は最大10.7 GbpsのLPDDR5Xを採用すると報じられています。64ビットバスなら85.6 GB/sです。SamsungはExynos 2600の帯域幅を公表していません。PromptQuorumはこの端末でのLLM速度を測定していません。',
          'Q4の7Bモデル(約3.5 GB)は、この帯域幅では約24 tokens/secが上限です。Q4の13Bモデル(約6.5 GB)は約13 tokens/secに下がり、12 GB端末のメモリの大きな部分を使います。',
          '2つ目の制約は容量です。Q4の70Bモデルには約35〜40 GBが必要で、スマートフォンの容量を大きく超えます。',
          '量子化は必須です。Q4はサイズと品質の一般的な落としどころで、ビット数を下げると容量は減りますが品質も下がります。[ローカルLLMに必要なVRAM](/ja/local-llms/how-much-vram-local-llm)もご覧ください。',
          '向いている用途は入力補完、短い要約、文字起こし、簡単なアシスタントです。長い推論は時間がかかります。アプリ選びは[モバイルのローカルLLM](/ja/local-llms/mobile-local-llms)をご覧ください。',
          '発熱も影響します。長時間の生成ではクロックが抑えられ、短時間の場合より遅くなることがあります。',
        ],
        items: [
          '上限の目安: 帯域幅 ÷ モデルサイズ(GB)',
          '7B Q4(3.5 GB): 上限約24 tokens/sec',
          '13B Q4(6.5 GB): 上限約13 tokens/sec',
          '3B Q4(1.5 GB): 上限約57 tokens/sec',
          '1B Q4(0.5 GB): 上限約171 tokens/sec',
          'OSとアプリ用のRAMを残す',
        ],
      },
      'datacenter-vs-phone': {
        id: 'datacenter-vs-phone',
        title: 'データセンターとスマートフォン: 14倍の帯域幅差',
        image: '/images/hbm-datacenter-vs-phone-gap-ja.svg',
        imageCaption: 'スマートフォン(LPDDR5X 85.6 GB/s)とHBM3E 1スタック(約1.2 TB/s)で同じ7B Q4を比較: 上限は約24と約351 tokens/sec。H200全体では4.8 TB/sです。',
        content: [
          'HBM3E 1スタックは約1.2 TB/sで、64ビットLPDDR5X構成の85.6 GB/sの14倍です。H200全体では4.8 TB/sで、約56倍になります。',
          'HBMはDRAMダイを積層し、シリコン貫通ビア(TSV)で非常に幅の広いインターフェースに接続して、高度なパッケージングでGPUの隣に配置します。',
          '高さは問題ではありません。JEDECのパッケージ厚は1 mm未満です(HBM3は720 µm、HBM4は775 µm)。スマートフォンでの障壁は、幅広いインターフェース、パッケージング、消費電力、コストです。',
          'そのため大規模モデルでは、スマートフォンはデータセンターGPUより遅くなります。小型モデル、量子化、キャッシュが現実的な対策です。',
          'ローカル実行の利点は、プロンプトをクラウド事業者に送らず手元の端末のモデルで処理でき、通信なしでも使えることです。各アプリが何を送信するかは確認してください。',
          'LPDDR5X-PIMの結果(処理量3.01倍)は、HBMがなくてもメモリ内演算が役立つことを示します。ただし1モデルでのメーカーテストであり、スマートフォンのベンチマークではありません。',
          'LPDDR6も帯域幅を高めます。JEDECのデータレートは10,667〜14,400 MT/sです。いずれもスマートフォンをHBM級にはしません。',
        ],
      },
      'future-roadmap': {
        id: 'future-roadmap',
        title: 'メモリのロードマップ: HBM4とLPDDR6',
        content: [
          '**HBM4 / HBM4E:** HBM4は量産中で、1スタックあたり2 TB/s超、インターフェースは2,048ビットです。2026年にはSamsung(最大3.6 TB/s)とSK Hynix(1ピン最大16 Gbps)のHBM4Eサンプルが続きました。用途はAIアクセラレータです。',
          '**LPDDR5X-PIM:** SamsungはHot Chips 2026(2026年8月25日)で試験済みシリコンを示しました。このページの更新時点で、搭載した市販スマートフォンは発表されていません。',
          '**LPDDR6:** JEDECは2025年7月に規格(JESD209-6)を公開しました。Samsungは16 GBのLPDDR6をQualcommのSnapdragon 8 Elite Extreme Gen 6上で10.7 Gbps検証したと発表しています。96ビット構成では約114〜154 GB/sです。',
          '**どの端末が先にLPDDR6を採用するか:** 報道では上位構成に限られ、Samsungは対象のGalaxy機種を確認していません。',
          '**現時点のオンデバイスAI:** LPDDR5Xを前提にしてください。端末のデータレートとバス幅を確認し、上の式で上限を見積もります。',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          { q: 'LPDDR5Xのメモリ帯域幅は?', a: 'データレートとバス幅で決まります。64ビットで10.7 Gbpsなら85.6 GB/s、9.6 Gbpsなら76.8 GB/sで、256ビットならその4倍です。' },
          { q: 'なぜメモリ帯域幅がAI推論のボトルネックになるのですか?', a: 'トークンを生成するたびにプロセッサが重みを読み直すためです。1人で使う場合、メモリは演算部が処理できる速さで供給できないのが普通です。' },
          { q: 'オンデバイスAIのtokens/secの計算式は?', a: '上限 ≈ 帯域幅 ÷ モデルのバイト数です。85.6 ÷ 14 GB(7B FP16)で約6、85.6 ÷ 3.5 GB(7B Q4)で約24 tokens/secです。実測はこれより低くなります。' },
          { q: 'SK HynixはHBMを独占していますか?', a: '首位ですが差は縮まっています。2026年Q3の売上シェアはSK Hynix 44%、Samsung 35%、Micron 21%です(Counterpoint Research)。' },
          { q: 'SamsungはHBMでSK Hynixに追いつけますか?', a: '差は1年前の33ポイントから2026年Q3には9ポイントに縮まりました(Counterpoint Research)。今後はHBM4とHBM4Eの受注次第です。' },
          { q: 'LPDDR6はいつ登場しますか?', a: 'JEDEC規格は2025年7月に公開され、Samsungは2026年9月にチップ検証を発表しました。スマートフォンへの本格普及時期は未確定です。' },
          { q: 'なぜスマートフォンにHBMを載せられないのですか?', a: '非常に幅の広いインターフェースと高度なパッケージングが必要で、コストもLPDDRよりずっと高いためです。高さは問題ではなく、パッケージは1 mm未満です。' },
          { q: 'LPDDR5X-PIMはHBMとの差を埋めますか?', a: '一部だけです。SamsungはLlama-3.1-8Bで標準LPDDR5Xの3.01倍を測定しましたが、HBM3E 1スタックは64ビットLPDDR5X構成の14倍の帯域幅があります。' },
          { q: 'オンデバイスAIでFLOPSは重要ですか?', a: '重要です。特に長いプロンプトの処理や画像モデルで効きます。トークンごとの文章生成では、通常は帯域幅のほうが厳しい制約です。' },
          { q: 'Galaxy S26で70Bモデルは動きますか?', a: '実用上は動きません。Q4の70Bには約35〜40 GBが必要で、端末のRAMはそれよりずっと少ないためです。' },
          { q: 'オンデバイスに最適なモデルサイズは?', a: '12 GB端末ならQ4の3B〜7Bが妥当な範囲です。小さいほど速く、大きいほど回答は良くなりますがメモリを使います。' },
          { q: 'Galaxy S27にLPDDR5X-PIMは載りますか?', a: 'Samsungは発表していません。PIMにはソフトウェア対応も必要で、試験済みのメモリがそのままスマートフォンの機能になるわけではありません。' },
          { q: 'AI推論のメモリ帯域幅は増やせますか?', a: '増やせます。高速なデータレート、広いバス、LPDDR6、メモリ内処理が有効です。スマートフォンでは消費電力、スペース、コストが限界を決めます。' },
          { q: 'LPDDRとHBMの違いは何ですか?', a: 'LPDDRはスマートフォンやノートPC向けの省電力メモリです。HBMは1スタックあたり1,024または2,048ビットの積層DRAMで、はるかに高い帯域幅のためAIアクセラレータに使われます。' },
        ]
      },
      'sources': {
        id: 'sources',
        title: '出典',
        items: [
          '[Counterpoint Research: 四半期ごとのHBM売上シェア](https://counterpointresearch.com/en/insights/global-dram-and-hbm-market-share)',
          '[Samsung Newsroom: HBM4Eサンプル出荷](https://news.samsung.com/global/samsung-electronics-begins-shipment-of-industry-first-hbm4e-samples)',
          '[NVIDIA: H200のメモリ帯域幅](https://www.nvidia.com/en-us/data-center/h200/)',
          '[ServeTheHome: Hot Chips 2026のLPDDR5X-PIM](https://www.servethehome.com/samsung-lpddr5x-pim-at-hot-chips-2026/)',
          '[TrendForce: LPDDR6チップの検証](https://www.trendforce.com/news/2026/09/23/news-samsungs-lpddr6-passes-industry-first-snapdragon-validation-at-10-7-gbps-galaxy-s27-may-split-memory-tiers/)',
          '[TrendForce: SK HynixのHBM4Eサンプル(報道)](https://www.trendforce.com/news/2026/06/18/news-sk-hynix-ships-12-high-hbm4e-samples-boosts-bandwidth-to-16gbps-and-power-efficiency-by-over-20/)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Galaxy S26 でのローカル AI 実行: オンデバイス AI を完全解説 (2026)](/ja/local-llms/galaxy-s26-local-ai-on-device-2026) -- Galaxy S26のオンデバイスAI',
          '[MRAMとメモリ内コンピューティング：オンデバイスAIの次のステップ?](/ja/local-llms/mram-in-memory-computing-local-ai-2026) -- AIのためのMRAMとメモリ内コンピューティング',
          '[ローカルLLMに必要なVRAM容量は？](/ja/local-llms/how-much-vram-local-llm) -- ローカルLLMに必要なVRAM',
          '[ローカルLLMハードウェアガイド](/ja/local-llms/local-llm-hardware-guide) -- ローカルLLMハードウェアガイド2026',
          '[モバイル向けローカルLLM 2026：iPhone 16 Pro・iPad M4・Snapdragon X](/ja/local-llms/mobile-local-llms) -- モバイルのローカルLLM',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      'headline': 'オンデバイスAIとメモリ: HBMメモリがローカルAIを加速する理由 (2026)',
      'description': 'HBM vs LPDDR5X: メモリ帯域幅はAIボトルネック。SK Hynix HBM4 vs Samsung LPDDR5X-PIM(Samsungのテスト：トークン処理量3倍)。オンデバイスAIが遅い理由、データセンターAIが速い理由。',
      'image': 'https://www.promptquorum.com/og-images/hbm-memory-on-device-ai-samsung-sk-hynix-2026.png',
      'datePublished': '2026-06-15',
      'dateModified': '2026-12-13',
      'author': { '@type': 'Organization', 'name': 'PromptQuorum' },
      'publisher': { '@type': 'Organization', 'name': 'PromptQuorum', 'url': 'https://www.promptquorum.com' },
      'inLanguage': 'ja',
      'url': 'https://www.promptquorum.com/ja/local-llms/hbm-memory-on-device-ai-samsung-sk-hynix-2026',
      'articleBody': 'ローカルLLMの速度を主に制限するのはTOPSではなくメモリ帯域幅です。64ビットのLPDDR5Xは最大85.6 GB/s、HBM3E 1スタックは約1.2 TB/sで14倍です。'
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      'inLanguage': 'ja',
      'mainEntity': [
        {
          '@type': 'Question',
          'name': 'なぜメモリ帯域幅がAI推論のボトルネックになるのですか?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'トークンを生成するたびにプロセッサが重みを読み直すためです。1人で使う場合、メモリは演算部が処理できる速さで供給できないのが普通です。'
          }
        }
      ]
    }
  },
  zh: {
    freshness_tier: 'monthly',
    next_refresh_due: '2027-01-01',
    last_full_refresh: '2026-12-13',
    designSkin: 'hub',
    theme: 'Hardware & Performance',
    heroImage: '/images/hbm-memory-on-device-ai-samsung-sk-hynix-2026-overview-hero-zh.webp',
    title: '设备上的AI和内存：为什么HBM内存驱动本地AI速度 (2026)',
    seoTitle: 'HBM与LPDDR5X内存：设备上AI带宽解释',
    intro: '本地 LLM 生成文字的速度，通常受限于内存带宽，而不是算力 TOPS。手机级 LPDDR5X（64 位总线、10.7 Gbps）峰值为 85.6 GB/s；单个 HBM3E 堆栈约 1.2 TB/s，是前者的 14 倍，Nvidia H200 用多个堆栈合计达到 4.8 TB/s。HBM 由 SK 海力士、三星和美光生产：据 Counterpoint Research，2026 年第三季度三家的 HBM 营收份额分别为 44%、35% 和 21%。2026 年 8 月，三星还展示了 LPDDR5X-PIM（内存内处理），在其自家测试中 token 吞吐量达到标准 LPDDR5X 的 3.01 倍。本指南解释内存瓶颈、LPDDR 与 HBM 的区别，以及这对端侧 AI 的意义。',
    metaDescription: 'HBM与LPDDR5X:内存带宽是AI瓶颈。SK Hynix HBM3E vs Samsung LPDDR5X-PIM。为什么设备上AI缓慢而数据中心AI快速。',
    publishDate: '2026-06-15',
    dateModified: '2026-12-13',
    readTime: '11分钟阅读',
    educationalLevel: 'Intermediate',
    audience: 'AI工程师、硬件设计师、对为什么本地AI比云AI慢感到好奇的任何人',
    primaryTerm: 'HBM内存设备上AI',
    targetKeywords: ['hbm内存', 'hbm3e带宽', 'lpddr5x带宽', '内存带宽瓶颈', '设备上ai速度', 'sk海力士', '三星hbm'],
    leadAnswerBlock: '**LLM 的文字生成（解码阶段）主要受带宽限制：tokens/sec 上限 ≈ 内存带宽 ÷ 模型字节数。85.6 GB/s 的 LPDDR5X 使 3.5 GB 模型（7B、Q4）最多约 24 tokens/sec；约 1.2 TB/s 的单个 HBM3E 堆栈可将上限提高约 14 倍。HBM4（每堆栈超过 2 TB/s）已量产，2026 年第三季度 HBM 营收份额为 SK 海力士 44%、三星 35%、美光 21%（Counterpoint Research）。手机方面，三星 LPDDR5X-PIM 在 Hot Chips 2026 公布的测试中运行 Llama-3.1-8B 达到 81.3 tokens/sec，标准 LPDDR5X 为 27.0。以上均为理论上限或厂商数据，PromptQuorum 未进行测试。**',
    quickAnswerTop: {
      zh: {
        question: '为什么端侧 AI 比云端 AI 慢这么多？',
        answer: '原因是内存带宽。每生成一个 token，芯片都要重新读取模型权重，因此速度受内存限制。手机级 LPDDR5X（85.6 GB/s）的带宽只有单个 HBM3E 堆栈（约 1.2 TB/s）的十四分之一，而数据中心 GPU 使用多个堆栈。三星 LPDDR5X-PIM 在内存芯片内部计算，缩小了部分差距。',
        bullets: [
          '上限：tokens/sec ≈ 内存带宽 ÷ 模型字节数（解码阶段）',
          'FP16 的 7B 模型（14 GB）在 85.6 GB/s 下约 6 tokens/sec；Q4（3.5 GB）约 24',
          '单个 HBM3E 堆栈（约 1.2 TB/s）：7B FP16 约 88 tokens/sec，Q4 约 351',
          '2026 年 Q3 HBM 营收份额：SK 海力士 44%、三星 35%、美光 21%（Counterpoint Research）',
          '三星 LPDDR5X-PIM：自家测试中 Llama-3.1-8B 为 81.3 对 27.0 tokens/sec',
          'HBM4 已量产，用于 AI 加速器，而非手机',
        ],
        updatedDate: '2026-12-13'
      }
    },
    toc: [
      { label: '核心要点', anchor: '#key-takeaways' },
      { label: '为什么内存带宽决定 AI 速度', anchor: '#why-memory-matters' },
      { label: '内存带宽对比：LPDDR5X 与 HBM', anchor: '#bandwidth-table' },
      { label: '不同速率和位宽下的 LPDDR5X 带宽', anchor: '#lpddr5x-bandwidth' },
      { label: 'LPDDR 与 HBM 有什么区别？', anchor: '#lpddr-vs-hbm' },
      { label: '三星与 SK 海力士：各自生产什么', anchor: '#samsung-sk-hynix-roles' },
      { label: 'Galaxy S26 端侧 AI 的限制', anchor: '#on-device-limits' },
      { label: '数据中心与手机：14 倍带宽差距', anchor: '#datacenter-vs-phone' },
      { label: '内存路线图：HBM4 与 LPDDR6', anchor: '#future-roadmap' },
      { label: '常见问题', anchor: '#faq' },
      { label: '资料来源', anchor: '#sources' },
      { label: '相关阅读', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '限制解码阶段的通常是带宽而不是 TOPS。上限等于带宽 ÷ 模型大小：Q4 的 7B 模型（3.5 GB）在 85.6 GB/s 下最多约 24 tokens/sec。',
          '单个 HBM3E 堆栈约 1.2 TB/s，是手机数值的 14 倍。GPU 会组合多个堆栈：Nvidia 标称 H100 SXM 为 3.35 TB/s，H200 为 4.8 TB/s。',
          '2026 年 Q3 按营收计的 HBM 市场（Counterpoint Research）：SK 海力士 44%、三星 35%、美光 21%。SK 海力士仍居首，但一年前为 56%。',
          '三星在 Hot Chips 2026 发布 LPDDR5X-PIM：在自家边缘 AI 加速芯片上运行 Llama-3.1-8B 为 81.3 对 27.0 tokens/sec（吞吐 3.01 倍，运行时间缩短为 1/2.28）。',
          '大模型上手机仍会落后于数据中心 GPU：HBM 需要极宽的接口和先进封装，手机设计并未采用。',
          '对手机而言，更小的量化模型仍是实用手段。PIM 是额外选项，目前尚未进入量产手机。',
        ]
      },
      'why-memory-matters': {
        id: 'why-memory-matters',
        title: '为什么内存带宽决定 AI 速度',
        content: [
          '在解码阶段，LLM 一次生成一个 token，每次都要从内存读取模型权重。常见瓶颈是这些数据到达的速度，而不是 NPU 或 GPU 能执行多少运算。',
          '简化公式：最大 tokens/sec = 内存带宽 ÷ 模型字节数。模型大小 = 参数量 × 每个权重的字节数。FP16（每权重 2 字节）的 7B 模型约 14 GB，在 85.6 GB/s 下上限约 6 tokens/sec。',
          '量化会改变结果。Q4（每权重约 0.5 字节）把 7B 模型缩小到约 3.5 GB，同样的内存上限约 24 tokens/sec。实际速度低于上限。',
          '带宽越高，上限按比例提高：单个 HBM3E 堆栈约 1.2 TB/s，7B Q4 上限约 351 tokens/sec。大模型并非只能在数据中心运行，但需要足够的容量和带宽。',
          '提示词处理和训练对算力的依赖大得多。单用户逐 token 生成时，带宽的影响最大。',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'LLM 解码受带宽限制：上限 = 带宽 ÷ 模型大小。85.6 GB/s 对比单个 HBM3E 堆栈约 1.2 TB/s，差距为 14 倍。' },
          { type: 'plain-terms', text: '把它想成工厂：算力是工人，带宽是送料线。零件送达速度不变时，增加工人也无济于事。' }
        ],
      },
      'bandwidth-table': {
        id: 'bandwidth-table',
        title: '内存带宽对比：LPDDR5X 与 HBM',
        image: '/images/hbm-bandwidth-comparison-zh.svg',
        imageCaption: '峰值带宽：LPDDR5X 85.6 GB/s（10.7 Gbps、64 位）对比单堆栈 HBM2E、HBM3、HBM3E、HBM4、HBM4E。token 数为计算上限，并非实测。',
        columns: ['内存类型', '带宽', '用于', 'Tokens/sec（7B FP16）', 'Tokens/sec（7B Q4）'],
        rows: [
          { '内存类型': 'LPDDR5X 10.7 Gbps', '带宽': '85.6 GB/s (64 位)', '用于': 'Galaxy S26 级手机', 'Tokens/sec（7B FP16）': '最高 ~6', 'Tokens/sec（7B Q4）': '最高 ~24' },
          { '内存类型': 'HBM2E', '带宽': '~460 GB/s/堆栈', '用于': 'Nvidia A100 80GB（合计 2 TB/s）', 'Tokens/sec（7B FP16）': '最高 ~33', 'Tokens/sec（7B Q4）': '最高 ~131' },
          { '内存类型': 'HBM3', '带宽': '~819 GB/s/堆栈', '用于': 'Nvidia H100 SXM（合计 3.35 TB/s）', 'Tokens/sec（7B FP16）': '最高 ~59', 'Tokens/sec（7B Q4）': '最高 ~234' },
          { '内存类型': 'HBM3E', '带宽': '~1.2 TB/s/堆栈', '用于': 'Nvidia H200（合计 4.8 TB/s）', 'Tokens/sec（7B FP16）': '最高 ~88', 'Tokens/sec（7B Q4）': '最高 ~351' },
          { '内存类型': 'HBM4', '带宽': '>2 TB/s/堆栈', '用于': 'AI 加速器，已量产', 'Tokens/sec（7B FP16）': '>143', 'Tokens/sec（7B Q4）': '>571' },
          { '内存类型': 'HBM4E', '带宽': '最高 3.6–4 TB/s/堆栈', '用于': '2026 年 5—6 月起送样', 'Tokens/sec（7B FP16）': '最高 ~257', 'Tokens/sec（7B Q4）': '最高 ~1,029' },
          { '内存类型': 'LPDDR5X-PIM', '带宽': '76.8 GB/s；内部 614 GB/s', '用于': '三星测试芯片，尚未用于手机', 'Tokens/sec（7B FP16）': '未测量', 'Tokens/sec（7B Q4）': 'Llama-3.1-8B: 81.3 / 27.0' },
          { '内存类型': 'LPDDR6', '带宽': '~114–154 GB/s (96 位)', '用于': '2026 年 9 月首次通过手机芯片验证', 'Tokens/sec（7B FP16）': '最高 ~8–11', 'Tokens/sec（7B Q4）': '最高 ~33–44' },
        ],
      },
      'lpddr5x-bandwidth': {
        id: 'lpddr5x-bandwidth',
        title: '不同速率和位宽下的 LPDDR5X 带宽',
        content: [
          '峰值带宽 = 数据速率 × 总线位宽 ÷ 8。因此同一代 LPDDR5X 的数值可以相差很大：256 位总线的笔记本或迷你主机，在相同速率下带宽是 64 位设计的四倍。',
          '表中为计算得出的理论峰值。由于 CPU、GPU 等模块共享内存，访问模式也不理想，实际可用带宽更低。比较设备前请先确认真实位宽。',
        ],
        columns: ['数据速率', '64 位', '128 位', '256 位'],
        rows: [
          { '数据速率': '8,533 MT/s', '64 位': '68.3 GB/s', '128 位': '136.5 GB/s', '256 位': '273.1 GB/s' },
          { '数据速率': '9,600 MT/s', '64 位': '76.8 GB/s', '128 位': '153.6 GB/s', '256 位': '307.2 GB/s' },
          { '数据速率': '10,700 MT/s', '64 位': '85.6 GB/s', '128 位': '171.2 GB/s', '256 位': '342.4 GB/s' },
          { '数据速率': '12,700 MT/s', '64 位': '101.6 GB/s', '128 位': '203.2 GB/s', '256 位': '406.4 GB/s' },
        ],
      },
      'lpddr-vs-hbm': {
        id: 'lpddr-vs-hbm',
        title: 'LPDDR 与 HBM 有什么区别？',
        content: [
          'LPDDR（低功耗 DDR）面向能效和紧凑设备。HBM（高带宽内存）堆叠 DRAM 裸片，并通过极宽的接口紧邻处理器连接。',
        ],
        columns: ['属性', 'LPDDR5X', 'HBM3E / HBM4'],
        rows: [
          { '属性': '接口位宽', 'LPDDR5X': '手机上通常为 64 位', 'HBM3E / HBM4': '每堆栈 1,024 / 2,048 位' },
          { '属性': '结构', 'LPDDR5X': '封装在 SoC 上方或旁边', 'HBM3E / HBM4': '经 TSV 连接的堆叠裸片' },
          { '属性': '峰值带宽', 'LPDDR5X': '85.6 GB/s（10.7 Gbps、64 位）', 'HBM3E / HBM4': '每堆栈约 1.2 / 超过 2 TB/s' },
          { '属性': '主要目标', 'LPDDR5X': '低功耗、低成本', 'HBM3E / HBM4': '带宽最大化' },
          { '属性': '典型设备', 'LPDDR5X': '手机、笔记本、边缘芯片', 'HBM3E / HBM4': 'AI GPU 与加速器' },
        ],
      },
      'samsung-sk-hynix-roles': {
        id: 'samsung-sk-hynix-roles',
        title: '三星与 SK 海力士：各自生产什么',
        content: [
          '**SK 海力士：HBM 营收第一。** Counterpoint Research 数据显示，其 2026 年 Q3 的 HBM 营收份额为 44%，低于一年前的 56%。公司称 HBM4 量产和客户供货于 2026 年 Q2 开始。2026 年 6 月 18 日送出 12 层 HBM4E 样品，单引脚最高 16 Gbps，并展示过 16 层 48 GB 的 HBM4 堆栈。',
          '**三星：HBM 份额快速上升与 LPDDR5X-PIM。** 三星 2026 年 Q3 的 HBM 营收份额为 35%，一年前为 23%。HBM4 于 2026 年 2 月开始量产，2026 年 5 月 29 日宣布 12 层 HBM4E 样品，每堆栈最高 3.6 TB/s。',
          '**LPDDR5X-PIM 测试。** 三星在 Hot Chips 2026 公布：Llama-3.1-8B 为 81.3 对 27.0 tokens/sec，内部 PIM 带宽 614 GB/s，常规路径为 76.8 GB/s。16 GB 器件采用标准 561 球封装，但仍需软件支持。',
          '**美光：第三家 HBM 供应商。** 美光 2026 年 Q3 的 HBM 营收份额为 21%。三家都不提供 GPU 的计算部分；Nvidia、AMD 等设计公司采购内存并与自家芯片一起封装。',
          '**时间表。** HBM4 已量产，HBM4E 处于送样阶段，LPDDR5X-PIM 是已演示的硅片，尚无公开的手机采用方案。JEDEC 仍在制定 LPDDR6-PIM。',
        ],
      },
      'on-device-limits': {
        id: 'on-device-limits',
        title: 'Galaxy S26 端侧 AI 的限制',
        content: [
          '据报道，Galaxy S26 机型使用最高 10.7 Gbps 的 LPDDR5X。按 64 位总线计算为 85.6 GB/s；三星未公布 Exynos 2600 的带宽数值。PromptQuorum 未在这款手机上测试过 LLM 速度。',
          '在该带宽下，Q4 的 7B 模型（约 3.5 GB）上限约 24 tokens/sec。Q4 的 13B 模型（约 6.5 GB）降到约 13 tokens/sec，并占用 12 GB 手机的很大一部分内存。',
          '第二个限制是容量。Q4 的 70B 模型约需 35—40 GB，远超手机内存。',
          '量化必不可少。Q4 是常见的体积与质量折中；位数更低可省空间，但质量下降。参见[本地 LLM 需要多少显存](/zh/local-llms/how-much-vram-local-llm)。',
          '适合的场景有自动补全、短摘要、语音转写和简单助手。长链推理会很慢。应用选择见[手机本地 LLM](/zh/local-llms/mobile-local-llms)。',
          '散热也有影响：持续生成可能触发降频，长时间运行会比短时间运行慢。',
        ],
        items: [
          '估算上限：带宽 ÷ 模型大小（GB）',
          '7B Q4（3.5 GB）：上限约 24 tokens/sec',
          '13B Q4（6.5 GB）：上限约 13 tokens/sec',
          '3B Q4（1.5 GB）：上限约 57 tokens/sec',
          '1B Q4（0.5 GB）：上限约 171 tokens/sec',
          '为系统和应用预留内存',
        ],
      },
      'datacenter-vs-phone': {
        id: 'datacenter-vs-phone',
        title: '数据中心与手机：14 倍带宽差距',
        image: '/images/hbm-datacenter-vs-phone-gap-zh.svg',
        imageCaption: '手机（LPDDR5X 85.6 GB/s）与单个 HBM3E 堆栈（约 1.2 TB/s）运行同一 7B Q4：上限约 24 与 351 tokens/sec。整颗 H200 为 4.8 TB/s。',
        content: [
          '单个 HBM3E 堆栈约 1.2 TB/s，是 64 位 LPDDR5X 设计 85.6 GB/s 的 14 倍。整颗 H200 为 4.8 TB/s，约为手机数值的 56 倍。',
          'HBM 堆叠 DRAM 裸片，通过硅通孔（TSV）连接到极宽的接口，并借助先进封装放在 GPU 旁边。',
          '高度并不是问题：JEDEC 规定的封装厚度不到 1 mm（HBM3 为 720 µm，HBM4 为 775 µm）。手机的障碍在于宽接口、封装、功耗和成本。',
          '因此在大模型上，手机会比数据中心 GPU 慢。更小的模型、量化和缓存是实用的办法。',
          '本地运行的好处：提示词由你自己设备上的模型处理，而不是发送给云服务商，并且无需网络。请确认各应用实际发送了什么。',
          '三星 LPDDR5X-PIM 的结果（吞吐 3.01 倍）表明，即使没有 HBM，内存内计算也有帮助。但这只是厂商在单一模型上的测试，并非手机基准。',
          'LPDDR6 也会提高带宽，JEDEC 数据速率为 10,667—14,400 MT/s。这两项都不会让手机达到 HBM 级带宽。',
        ],
      },
      'future-roadmap': {
        id: 'future-roadmap',
        title: '内存路线图：HBM4 与 LPDDR6',
        content: [
          '**HBM4 / HBM4E：** HBM4 已量产，每堆栈超过 2 TB/s，接口为 2,048 位。2026 年三星（最高 3.6 TB/s）和 SK 海力士（单引脚最高 16 Gbps）相继送出 HBM4E 样品。面向 AI 加速器，而非手机。',
          '**LPDDR5X-PIM：** 三星在 Hot Chips 2026（2026 年 8 月 25 日）展示了经过测试的硅片。本页更新时，尚无公开发布的搭载它的量产手机。',
          '**LPDDR6：** JEDEC 于 2025 年 7 月发布标准（JESD209-6）。三星称已在高通 Snapdragon 8 Elite Extreme Gen 6 上以 10.7 Gbps 验证 16 GB LPDDR6。96 位 LPDDR6 设计约合 114—154 GB/s。',
          '**哪些手机先用 LPDDR6：** 报道仅提到高端配置，三星尚未确认哪些 Galaxy 机型采用。',
          '**当前的端侧 AI：** 按 LPDDR5X 规划。先查设备的数据速率和位宽，再用上面的公式估算上限。',
        ],
      },
      faqSection: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          { q: 'LPDDR5X 的内存带宽是多少？', a: '取决于数据速率和位宽。64 位、10.7 Gbps 为 85.6 GB/s；9.6 Gbps 为 76.8 GB/s；256 位总线则为四倍。' },
          { q: '为什么内存带宽是 AI 推理的瓶颈？', a: '每生成一个 token，处理器都要重新读取模型权重。单用户场景下，内存通常跟不上计算单元的处理速度。' },
          { q: '端侧 AI 的 tokens/sec 公式是什么？', a: '上限 ≈ 内存带宽 ÷ 模型字节数。85.6 ÷ 14 GB（7B FP16）约 6 tokens/sec；85.6 ÷ 3.5 GB（7B Q4）约 24。实际速度更低。' },
          { q: 'SK 海力士主导 HBM 市场吗？', a: '它仍然领先，但优势缩小：据 Counterpoint Research，2026 年 Q3 营收份额为 SK 海力士 44%、三星 35%、美光 21%。' },
          { q: '三星能在 HBM 上赶上 SK 海力士吗？', a: '差距从一年前的 33 个百分点缩小到 2026 年 Q3 的 9 个百分点（Counterpoint Research）。能否追平取决于 HBM4 和 HBM4E 订单。' },
          { q: 'LPDDR6 什么时候上市？', a: 'JEDEC 标准于 2025 年 7 月发布，三星于 2026 年 9 月宣布芯片验证。手机大规模采用的时间尚未确认。' },
          { q: '为什么手机装不了 HBM？', a: '它需要极宽的接口和紧邻处理器的先进封装，成本也远高于 LPDDR。高度不是问题，封装厚度不到 1 mm。' },
          { q: 'LPDDR5X-PIM 能追平 HBM 吗？', a: '只能缩小一部分。三星在 Llama-3.1-8B 上测得吞吐量为标准 LPDDR5X 的 3.01 倍，而单个 HBM3E 堆栈的带宽是 64 位 LPDDR5X 设计的 14 倍。' },
          { q: 'FLOPS 算力对端侧 AI 重要吗？', a: '重要，尤其是处理长提示词和图像模型时。逐 token 生成文字时，带宽通常是更紧的限制。' },
          { q: 'Galaxy S26 能运行 70B 模型吗？', a: '实际上不行。Q4 的 70B 模型约需 35—40 GB，手机内存远少于此。' },
          { q: '端侧用多大的模型最合适？', a: '12 GB 手机上，Q4 的 3B 到 7B 模型是合理范围。小模型回答更快，大模型效果更好但更占内存。' },
          { q: 'Galaxy S27 会采用 LPDDR5X-PIM 吗？', a: '三星尚未宣布。PIM 还需要软件支持，通过测试的内存芯片并不等于手机功能。' },
          { q: 'AI 推理的内存带宽能提高吗？', a: '可以：更高速率、更宽总线、LPDDR6 和内存内处理都有帮助。手机上的限制来自功耗、空间和成本。' },
          { q: 'LPDDR 和 HBM 有什么区别？', a: 'LPDDR 是手机和笔记本用的低功耗内存。HBM 是堆叠 DRAM，每堆栈接口为 1,024 或 2,048 位，带宽高得多，用于 AI 加速器。' },
        ]
      },
      'sources': {
        id: 'sources',
        title: '资料来源',
        items: [
          '[Counterpoint Research: 各季度 HBM 营收份额](https://counterpointresearch.com/en/insights/global-dram-and-hbm-market-share)',
          '[Samsung Newsroom: HBM4E 样品出货](https://news.samsung.com/global/samsung-electronics-begins-shipment-of-industry-first-hbm4e-samples)',
          '[NVIDIA: H200 内存带宽](https://www.nvidia.com/en-us/data-center/h200/)',
          '[ServeTheHome: Hot Chips 2026 上的 LPDDR5X-PIM](https://www.servethehome.com/samsung-lpddr5x-pim-at-hot-chips-2026/)',
          '[TrendForce: LPDDR6 芯片验证](https://www.trendforce.com/news/2026/09/23/news-samsungs-lpddr6-passes-industry-first-snapdragon-validation-at-10-7-gbps-galaxy-s27-may-split-memory-tiers/)',
          '[TrendForce: SK 海力士 HBM4E 样品（报道）](https://www.trendforce.com/news/2026/06/18/news-sk-hynix-ships-12-high-hbm4e-samples-boosts-bandwidth-to-16gbps-and-power-efficiency-by-over-20/)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[在Galaxy S26上运行本地AI: 本地设备AI解析指南 (2026)](/zh/local-llms/galaxy-s26-local-ai-on-device-2026) -- Galaxy S26上的本地AI',
          '[MRAM与内存计算：片上AI的下一个飞跃？](/zh/local-llms/mram-in-memory-computing-local-ai-2026) -- AI的MRAM与内存计算',
          '[本地LLM需要多少VRAM？](/zh/local-llms/how-much-vram-local-llm) -- 本地LLM所需VRAM',
          '[本地LLM硬件指南](/zh/local-llms/local-llm-hardware-guide) -- 本地LLM硬件指南2026',
          '[移动本地LLM 2026：iPhone 16 Pro、iPad M4与Snapdragon X对比](/zh/local-llms/mobile-local-llms) -- 移动端本地LLM',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      'headline': '设备上的AI和内存：为什么HBM内存驱动本地AI速度 (2026)',
      'description': 'HBM与LPDDR5X:内存带宽是AI瓶颈。SK Hynix HBM4 vs Samsung LPDDR5X-PIM(三星测试:token吞吐量3倍)。为什么设备上AI缓慢而数据中心AI快速。',
      'image': 'https://www.promptquorum.com/og-images/hbm-memory-on-device-ai-samsung-sk-hynix-2026.png',
      'datePublished': '2026-06-15',
      'dateModified': '2026-12-13',
      'author': { '@type': 'Organization', 'name': 'PromptQuorum' },
      'publisher': { '@type': 'Organization', 'name': 'PromptQuorum', 'url': 'https://www.promptquorum.com' },
      'inLanguage': 'zh',
      'url': 'https://www.promptquorum.com/zh/local-llms/hbm-memory-on-device-ai-samsung-sk-hynix-2026',
      'articleBody': '限制本地 LLM 速度的通常是内存带宽而非 TOPS。64 位 LPDDR5X 设计峰值为 85.6 GB/s；单个 HBM3E 堆栈约 1.2 TB/s，是前者的 14 倍。'
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      'inLanguage': 'zh',
      'mainEntity': [
        {
          '@type': 'Question',
          'name': '为什么内存带宽是 AI 推理的瓶颈？',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': '每生成一个 token，处理器都要重新读取模型权重。单用户场景下，内存通常跟不上计算单元的处理速度。'
          }
        }
      ]
    }
  },
  pt: {
    freshness_tier: 'monthly',
    next_refresh_due: '2027-01-01',
    last_full_refresh: '2026-12-13',
    designSkin: 'hub',
    theme: 'Hardware & Performance',
    heroImage: '/images/hbm-memory-on-device-ai-samsung-sk-hynix-2026-overview-hero-pt.webp',
    title: 'IA no Dispositivo e Memória: Por que a Memória HBM Impulsiona a Velocidade de IA Local (2026)',
    seoTitle: 'HBM vs LPDDR5X: Largura de Banda de IA no Dispositivo Explicada',
    intro: 'O que costuma limitar a velocidade com que um LLM local escreve texto é a largura de banda de memória, não os TOPS de processamento. Uma LPDDR5X de celular (10.7 Gbps em um barramento de 64 bits) chega a no máximo 85.6 GB/s; uma única pilha HBM3E alcança cerca de 1.2 TB/s, 14 vezes mais, e uma Nvidia H200 soma várias pilhas até 4.8 TB/s. A HBM é fabricada por SK Hynix, Samsung e Micron: segundo a Counterpoint Research, as participações na receita de HBM no 3º trimestre de 2026 foram 44%, 35% e 21%. Em agosto de 2026, a Samsung também mostrou a LPDDR5X-PIM (processamento na memória), que no teste da própria empresa atingiu 3.01 vezes os tokens por segundo da LPDDR5X padrão. Este guia explica o gargalo de memória, a diferença entre LPDDR e HBM e o que isso significa para a IA no dispositivo.',
    metaDescription: 'HBM vs LPDDR5X: Largura de banda de memória é o gargalo de IA. SK Hynix HBM3E vs Samsung LPDDR5X-PIM. Por que IA no dispositivo é lenta e IA em data center é rápida.',
    publishDate: '2026-06-15',
    dateModified: '2026-12-13',
    readTime: '11 min de leitura',
    educationalLevel: 'Intermediate',
    audience: 'Engenheiros de IA, designers de hardware, qualquer pessoa curiosa sobre por que IA local é mais lenta que IA em nuvem',
    primaryTerm: 'Memória HBM IA no dispositivo',
    targetKeywords: ['memória hbm', 'largura de banda hbm3e', 'largura de banda lpddr5x', 'gargalo largura de banda memória', 'velocidade ia dispositivo', 'sk hynix', 'samsung hbm'],
    leadAnswerBlock: '**A geração de texto de um LLM (fase de decodificação) depende principalmente da largura de banda: teto em tokens/s ≈ largura de banda de memória ÷ tamanho do modelo em bytes. A LPDDR5X a 85.6 GB/s limita um modelo de 3.5 GB (7B, Q4) a cerca de 24 tokens/s; uma pilha HBM3E de cerca de 1.2 TB/s eleva esse teto em cerca de 14 vezes. A HBM4 (mais de 2 TB/s por pilha) está em produção em massa, e SK Hynix, Samsung e Micron dividiram a receita de HBM do 3º trimestre de 2026 em 44% / 35% / 21% (Counterpoint Research). No lado dos celulares, a LPDDR5X-PIM da Samsung executou o Llama-3.1-8B a 81.3 tokens/s contra 27.0 na LPDDR5X padrão, no teste apresentado na Hot Chips 2026. São tetos e dados do fabricante; a PromptQuorum não os testou.**',
    quickAnswerTop: {
      pt: {
        question: 'Por que a IA no dispositivo é tão mais lenta que a IA na nuvem?',
        answer: 'Por causa da largura de banda de memória. Para escrever cada token, o chip lê os pesos do modelo novamente, então a memória define o limite. A LPDDR5X de um celular (85.6 GB/s) tem 14 vezes menos largura de banda que uma pilha HBM3E (cerca de 1.2 TB/s), e GPUs de data center usam várias pilhas. A LPDDR5X-PIM da Samsung calcula dentro do próprio chip de memória e reduz parte da diferença.',
        bullets: [
          'Teto: tokens/s ≈ largura de banda ÷ tamanho do modelo em bytes (decodificação)',
          'Modelo 7B em FP16 (14 GB) a 85.6 GB/s: cerca de 6 tokens/s; em Q4 (3.5 GB): cerca de 24',
          'Uma pilha HBM3E (cerca de 1.2 TB/s): cerca de 88 tokens/s em 7B FP16 e 351 em Q4',
          'Receita de HBM no 3º tri de 2026: SK Hynix 44%, Samsung 35%, Micron 21% (Counterpoint Research)',
          'LPDDR5X-PIM da Samsung: 81.3 contra 27.0 tokens/s no Llama-3.1-8B em teste próprio',
          'A HBM4 está em produção em massa; vai em aceleradores de IA, não em celulares',
        ],
        updatedDate: '2026-12-13'
      }
    },
    toc: [
      { label: 'Pontos principais', anchor: '#key-takeaways' },
      { label: 'Por que a largura de banda de memória determina a velocidade da IA', anchor: '#why-memory-matters' },
      { label: 'Comparação de largura de banda: LPDDR5X vs HBM', anchor: '#bandwidth-table' },
      { label: 'Largura de banda da LPDDR5X por velocidade e barramento', anchor: '#lpddr5x-bandwidth' },
      { label: 'LPDDR vs HBM: qual é a diferença?', anchor: '#lpddr-vs-hbm' },
      { label: 'Samsung e SK Hynix: quem fabrica o quê', anchor: '#samsung-sk-hynix-roles' },
      { label: 'Limites da IA no dispositivo no Galaxy S26', anchor: '#on-device-limits' },
      { label: 'Data center vs. celular: a diferença de 14x', anchor: '#datacenter-vs-phone' },
      { label: 'Roteiro de memória: HBM4 e LPDDR6', anchor: '#future-roadmap' },
      { label: 'Perguntas frequentes', anchor: '#faq' },
      { label: 'Fontes', anchor: '#sources' },
      { label: 'Leitura relacionada', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'O que costuma limitar a decodificação é a largura de banda, não os TOPS. O teto é largura de banda ÷ tamanho do modelo: um 7B em Q4 (3.5 GB) a 85.6 GB/s não passa de cerca de 24 tokens/s.',
          'Uma pilha HBM3E entrega cerca de 1.2 TB/s, 14 vezes o valor do celular. Uma GPU combina várias pilhas: a Nvidia informa 3.35 TB/s para a H100 SXM e 4.8 TB/s para a H200.',
          'Mercado de HBM no 3º trimestre de 2026 por receita (Counterpoint Research): SK Hynix 44%, Samsung 35%, Micron 21%. A SK Hynix segue na frente, mas tinha 56% um ano antes.',
          'A Samsung apresentou a LPDDR5X-PIM na Hot Chips 2026: 81.3 contra 27.0 tokens/s no Llama-3.1-8B (3.01 vezes a vazão, execução 2.28 vezes mais curta) em um acelerador de IA próprio.',
          'Em modelos grandes, os celulares continuarão atrás das GPUs de data center: a HBM exige interfaces muito largas e empacotamento avançado, que os celulares não usam.',
          'No celular, modelos menores e quantizados continuam sendo o caminho prático. A PIM é uma opção extra que ainda não está em nenhum aparelho à venda.',
        ]
      },
      'why-memory-matters': {
        id: 'why-memory-matters',
        title: 'Por que a largura de banda de memória determina a velocidade da IA',
        content: [
          'Na fase de decodificação, um LLM produz um token por vez e, para cada um, lê os pesos do modelo na memória. O gargalo usual é a rapidez com que esses bytes chegam, não quantas operações a NPU ou a GPU conseguem fazer.',
          'Fórmula simplificada: máximo de tokens/s = largura de banda ÷ tamanho do modelo em bytes. Tamanho = parâmetros × bytes por peso. Um 7B em FP16 (2 bytes por peso) tem cerca de 14 GB; a 85.6 GB/s o teto é de cerca de 6 tokens/s.',
          'A quantização muda o resultado. Q4 (cerca de 0.5 byte por peso) reduz um 7B a cerca de 3.5 GB, e a mesma memória permite no máximo cerca de 24 tokens/s. As velocidades reais ficam abaixo.',
          'Mais largura de banda eleva o teto na mesma proporção: com 1.2 TB/s de uma pilha HBM3E, o teto do 7B Q4 é de cerca de 351 tokens/s. Modelos grandes não são exclusivos de data centers, mas exigem capacidade e largura de banda suficientes.',
          'O processamento do prompt e o treinamento dependem muito mais de cálculo. A geração token a token para um único usuário é onde a largura de banda mais pesa.',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'A decodificação de um LLM é limitada pela largura de banda: teto = largura de banda ÷ tamanho do modelo. 85.6 GB/s contra cerca de 1.2 TB/s por pilha HBM3E é uma diferença de 14x.' },
          { type: 'plain-terms', text: 'Pense em uma fábrica: o processamento são os operários e a largura de banda é a esteira de abastecimento. Mais operários não ajudam se as peças chegam no mesmo ritmo.' }
        ],
      },
      'bandwidth-table': {
        id: 'bandwidth-table',
        title: 'Comparação de largura de banda: LPDDR5X vs HBM',
        image: '/images/hbm-bandwidth-comparison-pt.svg',
        imageCaption: 'Largura de banda máxima: LPDDR5X 85.6 GB/s (10.7 Gbps, 64 bits) contra HBM2E, HBM3, HBM3E, HBM4 e HBM4E por pilha. Os tokens são tetos calculados, não medições.',
        columns: ['Tipo de memória', 'Largura de banda', 'Usada em', 'Tokens/s (7B FP16)', 'Tokens/s (7B Q4)'],
        rows: [
          { 'Tipo de memória': 'LPDDR5X 10.7 Gbps', 'Largura de banda': '85.6 GB/s (64 bits)', 'Usada em': 'Celulares da classe Galaxy S26', 'Tokens/s (7B FP16)': 'máx. ~6', 'Tokens/s (7B Q4)': 'máx. ~24' },
          { 'Tipo de memória': 'HBM2E', 'Largura de banda': '~460 GB/s por pilha', 'Usada em': 'Nvidia A100 80GB (2 TB/s no total)', 'Tokens/s (7B FP16)': 'máx. ~33', 'Tokens/s (7B Q4)': 'máx. ~131' },
          { 'Tipo de memória': 'HBM3', 'Largura de banda': '~819 GB/s por pilha', 'Usada em': 'Nvidia H100 SXM (3.35 TB/s no total)', 'Tokens/s (7B FP16)': 'máx. ~59', 'Tokens/s (7B Q4)': 'máx. ~234' },
          { 'Tipo de memória': 'HBM3E', 'Largura de banda': '~1.2 TB/s por pilha', 'Usada em': 'Nvidia H200 (4.8 TB/s no total)', 'Tokens/s (7B FP16)': 'máx. ~88', 'Tokens/s (7B Q4)': 'máx. ~351' },
          { 'Tipo de memória': 'HBM4', 'Largura de banda': '>2 TB/s por pilha', 'Usada em': 'Aceleradores de IA, em produção', 'Tokens/s (7B FP16)': '>143', 'Tokens/s (7B Q4)': '>571' },
          { 'Tipo de memória': 'HBM4E', 'Largura de banda': 'até 3.6–4 TB/s por pilha', 'Usada em': 'Amostras desde maio/junho de 2026', 'Tokens/s (7B FP16)': 'máx. ~257', 'Tokens/s (7B Q4)': 'máx. ~1,029' },
          { 'Tipo de memória': 'LPDDR5X-PIM', 'Largura de banda': '76.8 GB/s; 614 GB/s internos', 'Usada em': 'Chip de teste; ainda não em celulares', 'Tokens/s (7B FP16)': 'não medido', 'Tokens/s (7B Q4)': 'Llama-3.1-8B: 81.3 / 27.0' },
          { 'Tipo de memória': 'LPDDR6', 'Largura de banda': '~114–154 GB/s (96 bits)', 'Usada em': '1ª validação em chip de celular, 09/2026', 'Tokens/s (7B FP16)': 'máx. ~8–11', 'Tokens/s (7B Q4)': 'máx. ~33–44' },
        ],
      },
      'lpddr5x-bandwidth': {
        id: 'lpddr5x-bandwidth',
        title: 'Largura de banda da LPDDR5X por velocidade e barramento',
        content: [
          'Largura de banda máxima = taxa de dados × largura do barramento ÷ 8. Por isso a mesma geração LPDDR5X pode ter números muito diferentes: um notebook ou mini PC com barramento de 256 bits tem quatro vezes a largura de banda de um projeto de 64 bits na mesma taxa.',
          'A tabela mostra máximos teóricos calculados. A largura de banda entregue é menor, porque CPU, GPU e outros blocos compartilham a memória e os acessos nunca são ideais. Confira o barramento real do aparelho antes de comparar.',
        ],
        columns: ['Taxa de dados', '64 bits', '128 bits', '256 bits'],
        rows: [
          { 'Taxa de dados': '8,533 MT/s', '64 bits': '68.3 GB/s', '128 bits': '136.5 GB/s', '256 bits': '273.1 GB/s' },
          { 'Taxa de dados': '9,600 MT/s', '64 bits': '76.8 GB/s', '128 bits': '153.6 GB/s', '256 bits': '307.2 GB/s' },
          { 'Taxa de dados': '10,700 MT/s', '64 bits': '85.6 GB/s', '128 bits': '171.2 GB/s', '256 bits': '342.4 GB/s' },
          { 'Taxa de dados': '12,700 MT/s', '64 bits': '101.6 GB/s', '128 bits': '203.2 GB/s', '256 bits': '406.4 GB/s' },
        ],
      },
      'lpddr-vs-hbm': {
        id: 'lpddr-vs-hbm',
        title: 'LPDDR vs HBM: qual é a diferença?',
        content: [
          'A LPDDR (DDR de baixo consumo) é feita para eficiência energética e aparelhos compactos. A HBM (memória de alta largura de banda) empilha chips DRAM e os liga por uma interface muito larga ao lado do processador.',
        ],
        columns: ['Característica', 'LPDDR5X', 'HBM3E / HBM4'],
        rows: [
          { 'Característica': 'Largura da interface', 'LPDDR5X': '64 bits em geral nos celulares', 'HBM3E / HBM4': '1,024 / 2,048 bits por pilha' },
          { 'Característica': 'Construção', 'LPDDR5X': 'Encapsulamento sobre ou junto ao SoC', 'HBM3E / HBM4': 'Chips empilhados ligados por TSVs' },
          { 'Característica': 'Largura de banda máxima', 'LPDDR5X': '85.6 GB/s (10.7 Gbps, 64 bits)', 'HBM3E / HBM4': 'Cerca de 1.2 / mais de 2 TB/s por pilha' },
          { 'Característica': 'Objetivo principal', 'LPDDR5X': 'Baixo consumo e baixo custo', 'HBM3E / HBM4': 'Máxima largura de banda' },
          { 'Característica': 'Aparelhos típicos', 'LPDDR5X': 'Celulares, notebooks, chips edge', 'HBM3E / HBM4': 'GPUs e aceleradores de IA' },
        ],
      },
      'samsung-sk-hynix-roles': {
        id: 'samsung-sk-hynix-roles',
        title: 'Samsung e SK Hynix: quem fabrica o quê',
        content: [
          '**SK Hynix: líder em receita de HBM.** A Counterpoint Research dá à SK Hynix 44% da receita de HBM no 3º trimestre de 2026, contra 56% um ano antes. A empresa informa que a produção em massa e o fornecimento da HBM4 começaram no 2º trimestre de 2026. Em 18 de junho de 2026 enviou amostras HBM4E de 12 camadas com até 16 Gbps por pino, e já mostrou uma pilha HBM4 de 16 camadas e 48 GB.',
          '**Samsung: participação em alta na HBM e LPDDR5X-PIM.** A Samsung chegou a 35% da receita de HBM no 3º trimestre de 2026, contra 23% um ano antes. Começou a produção em massa da HBM4 em fevereiro de 2026 e anunciou amostras HBM4E de 12 camadas em 29 de maio de 2026, com até 3.6 TB/s por pilha.',
          '**O teste da LPDDR5X-PIM.** Na Hot Chips 2026, a Samsung informou 81.3 contra 27.0 tokens/s no Llama-3.1-8B, com 614 GB/s de largura de banda PIM interna contra 76.8 GB/s no caminho normal. A peça de 16 GB usa o encapsulamento padrão de 561 contatos e ainda precisa de suporte de software.',
          '**Micron: a terceira fornecedora de HBM.** A Micron teve 21% da receita de HBM no 3º trimestre de 2026. Nenhuma das três fornece o processamento da GPU; projetistas como Nvidia e AMD compram a memória e a integram aos seus chips.',
          '**Cronograma.** A HBM4 está em produção em massa, a HBM4E está em fase de amostras e a LPDDR5X-PIM é silício demonstrado, sem projeto de celular anunciado. A JEDEC segue trabalhando na LPDDR6-PIM.',
        ],
      },
      'on-device-limits': {
        id: 'on-device-limits',
        title: 'Limites da IA no dispositivo no Galaxy S26',
        content: [
          'Segundo o que foi noticiado, os modelos Galaxy S26 usam LPDDR5X de até 10.7 Gbps. Em um barramento de 64 bits são 85.6 GB/s; a Samsung não publica a largura de banda do Exynos 2600. A PromptQuorum não testou a velocidade de LLM neste celular.',
          'Um 7B em Q4 (cerca de 3.5 GB) tem, com essa largura de banda, teto de cerca de 24 tokens/s. Um 13B em Q4 (cerca de 6.5 GB) cai para cerca de 13 tokens/s e ocupa boa parte de um celular de 12 GB.',
          'A capacidade é o segundo limite. Um modelo de 70B em Q4 precisa de uns 35–40 GB, muito mais do que um celular tem.',
          'A quantização é indispensável. Q4 é um equilíbrio comum entre tamanho e qualidade; menos bits economizam espaço e custam qualidade. Veja [quanta VRAM os LLMs locais precisam](/pt/local-llms/how-much-vram-local-llm).',
          'Funciona bem para preenchimento automático, resumos curtos, transcrição e assistentes simples. Raciocínios longos são lentos. Para escolher apps, veja [LLMs locais no celular](/pt/local-llms/mobile-local-llms).',
          'O calor também conta: gerar de forma contínua pode fazer o aparelho reduzir o desempenho, e sessões longas ficam mais lentas.',
        ],
        items: [
          'Estime o teto: largura de banda ÷ tamanho do modelo em GB',
          '7B Q4 (3.5 GB): teto de cerca de 24 tokens/s',
          '13B Q4 (6.5 GB): teto de cerca de 13 tokens/s',
          '3B Q4 (1.5 GB): teto de cerca de 57 tokens/s',
          '1B Q4 (0.5 GB): teto de cerca de 171 tokens/s',
          'Deixe RAM para o sistema e os apps',
        ],
      },
      'datacenter-vs-phone': {
        id: 'datacenter-vs-phone',
        title: 'Data center vs. celular: a diferença de 14x',
        image: '/images/hbm-datacenter-vs-phone-gap-pt.svg',
        imageCaption: 'Celular (LPDDR5X 85.6 GB/s) vs uma pilha HBM3E (cerca de 1.2 TB/s) no mesmo 7B Q4: tetos de cerca de 24 e 351 tokens/s. Uma H200 inteira tem 4.8 TB/s.',
        content: [
          'Uma pilha HBM3E entrega cerca de 1.2 TB/s, 14 vezes os 85.6 GB/s de um projeto LPDDR5X de 64 bits. Uma H200 inteira chega a 4.8 TB/s, cerca de 56 vezes o valor do celular.',
          'A HBM empilha chips DRAM e os liga por vias através do silício (TSVs) a uma interface muito larga, posicionada ao lado da GPU com empacotamento avançado.',
          'A altura não é o problema: a espessura JEDEC do encapsulamento é menor que 1 mm (720 µm na HBM3, 775 µm na HBM4). Os obstáculos no celular são a interface larga, o empacotamento, o consumo e o custo.',
          'Por isso, em modelos grandes, um celular será mais lento que uma GPU de data center. Modelos menores, quantização e cache são as respostas práticas.',
          'A vantagem de rodar localmente: um modelo no seu próprio aparelho processa os prompts, em vez de enviá-los a um provedor de nuvem, e funciona sem rede. Verifique o que cada app envia.',
          'O resultado da LPDDR5X-PIM (3.01 vezes os tokens/s) mostra que calcular na memória pode ajudar sem HBM. É um teste do fabricante com um modelo, não um benchmark de celular.',
          'A LPDDR6 também aumenta a largura de banda, com taxas JEDEC de 10,667–14,400 MT/s. Nenhum desses passos leva os celulares ao nível da HBM.',
        ],
      },
      'future-roadmap': {
        id: 'future-roadmap',
        title: 'Roteiro de memória: HBM4 e LPDDR6',
        content: [
          '**HBM4 / HBM4E:** a HBM4 está em produção em massa, com mais de 2 TB/s por pilha e interface de 2,048 bits. Em 2026 vieram amostras HBM4E da Samsung (até 3.6 TB/s) e da SK Hynix (até 16 Gbps por pino). O alvo são aceleradores de IA, não celulares.',
          '**LPDDR5X-PIM:** a Samsung mostrou silício testado na Hot Chips 2026 (25 de agosto de 2026). Quando esta página foi atualizada, nenhum celular à venda com ela havia sido anunciado.',
          '**LPDDR6:** a JEDEC publicou o padrão (JESD209-6) em julho de 2025. A Samsung informa a validação de 16 GB LPDDR6 a 10.7 Gbps no Snapdragon 8 Elite Extreme Gen 6 da Qualcomm. Um projeto LPDDR6 de 96 bits equivale a cerca de 114–154 GB/s.',
          '**Quais celulares recebem LPDDR6 primeiro:** as notícias citam apenas configurações topo de linha, e a Samsung não confirmou quais modelos Galaxy vão usá-la.',
          '**Para IA no dispositivo hoje:** planeje com LPDDR5X. Confira a taxa de dados e o barramento do aparelho e estime o teto com a fórmula acima.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          { q: 'Qual é a largura de banda da memória LPDDR5X?', a: 'Depende da taxa de dados e do barramento. A 10.7 Gbps em 64 bits são 85.6 GB/s; a 9.6 Gbps, 76.8 GB/s; um barramento de 256 bits quadruplica o valor.' },
          { q: 'Por que a largura de banda é o gargalo da inferência de IA?', a: 'Para gerar cada token, o processador lê os pesos do modelo novamente. Com um único usuário, a memória costuma não entregá-los tão rápido quanto o processamento poderia usá-los.' },
          { q: 'Qual é a fórmula de tokens por segundo no dispositivo?', a: 'Teto ≈ largura de banda ÷ tamanho do modelo em bytes. 85.6 ÷ 14 GB (7B FP16) dá cerca de 6 tokens/s; 85.6 ÷ 3.5 GB (7B Q4), cerca de 24. A velocidade real é menor.' },
          { q: 'A SK Hynix domina a HBM?', a: 'A SK Hynix lidera, mas com menos folga: 44% da receita de HBM no 3º trimestre de 2026, contra 35% da Samsung e 21% da Micron, segundo a Counterpoint Research.' },
          { q: 'A Samsung pode alcançar a SK Hynix em HBM?', a: 'A distância caiu para 9 pontos no 3º trimestre de 2026, ante 33 um ano antes (Counterpoint Research). Fechá-la depende dos pedidos de HBM4 e HBM4E.' },
          { q: 'Quando chega a LPDDR6?', a: 'O padrão JEDEC saiu em julho de 2025 e a Samsung anunciou uma validação em setembro de 2026. Não há data confirmada para a chegada ampla aos celulares.' },
          { q: 'Por que não dá para colocar HBM em um celular?', a: 'Ela precisa de uma interface muito larga e de empacotamento avançado ao lado do processador, e custa muito mais que a LPDDR. A altura não é o problema: o encapsulamento tem menos de 1 mm.' },
          { q: 'A LPDDR5X-PIM vai eliminar a diferença para a HBM?', a: 'Só em parte. A Samsung mediu 3.01 vezes os tokens/s da LPDDR5X padrão no Llama-3.1-8B, enquanto uma pilha HBM3E tem 14 vezes a largura de banda de um projeto LPDDR5X de 64 bits.' },
          { q: 'FLOPS importam para IA no dispositivo?', a: 'Sim, principalmente para processar prompts longos e para modelos de imagem. Na geração de texto token a token, o limite mais apertado costuma ser a largura de banda.' },
          { q: 'Posso rodar um modelo de 70B no Galaxy S26?', a: 'Na prática, não. Um 70B em Q4 precisa de uns 35–40 GB, e o celular tem bem menos RAM.' },
          { q: 'Qual o melhor tamanho de modelo no dispositivo?', a: 'Em um celular de 12 GB, modelos de 3B a 7B em Q4 são uma faixa sensata. Os menores respondem mais rápido; os maiores respondem melhor e usam mais memória.' },
          { q: 'O Galaxy S27 terá LPDDR5X-PIM?', a: 'A Samsung não anunciou isso. A PIM também exige suporte de software, então um chip de memória testado ainda não é um recurso do celular.' },
          { q: 'Dá para aumentar a largura de banda na inferência?', a: 'Sim: taxas de dados maiores, barramentos mais largos, LPDDR6 e processamento na memória ajudam. No celular, consumo, espaço e custo impõem o limite.' },
          { q: 'LPDDR vs HBM: qual é a diferença?', a: 'LPDDR é memória de baixo consumo para celulares e notebooks. HBM é DRAM empilhada com interface de 1,024 ou 2,048 bits por pilha, usada em aceleradores de IA pela largura de banda muito maior.' },
        ]
      },
      'sources': {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Counterpoint Research: Participação na receita de HBM por trimestre](https://counterpointresearch.com/en/insights/global-dram-and-hbm-market-share)',
          '[Samsung Newsroom: Envio de amostras HBM4E](https://news.samsung.com/global/samsung-electronics-begins-shipment-of-industry-first-hbm4e-samples)',
          '[NVIDIA: Largura de banda da H200](https://www.nvidia.com/en-us/data-center/h200/)',
          '[ServeTheHome: LPDDR5X-PIM na Hot Chips 2026](https://www.servethehome.com/samsung-lpddr5x-pim-at-hot-chips-2026/)',
          '[TrendForce: Validação de chip LPDDR6](https://www.trendforce.com/news/2026/09/23/news-samsungs-lpddr6-passes-industry-first-snapdragon-validation-at-10-7-gbps-galaxy-s27-may-split-memory-tiers/)',
          '[TrendForce: Amostras HBM4E da SK Hynix (notícia)](https://www.trendforce.com/news/2026/06/18/news-sk-hynix-ships-12-high-hbm4e-samples-boosts-bandwidth-to-16gbps-and-power-efficiency-by-over-20/)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura Relacionada',
        items: [
          '[Executar IA Local no Galaxy S26: IA no Dispositivo Explicada (2026)](/pt/local-llms/galaxy-s26-local-ai-on-device-2026) -- IA no dispositivo no Galaxy S26',
          '[MRAM e Computação em Memória: O próximo salto para IA em dispositivo?](/pt/local-llms/mram-in-memory-computing-local-ai-2026) -- MRAM e computação em memória para IA',
          '[Quanta VRAM você precisa para LLMs locais?](/pt/local-llms/how-much-vram-local-llm) -- VRAM necessária para LLMs locais',
          '[Guia de Hardware para LLM Local](/pt/local-llms/local-llm-hardware-guide) -- guia de hardware LLM local 2026',
          '[LLMs Locais em Celulares 2026: iPhone 16 Pro, iPad M4 e Snapdragon X](/pt/local-llms/mobile-local-llms) -- LLMs locais em celular',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      'headline': 'IA no Dispositivo e Memória: Por que a Memória HBM Impulsiona a Velocidade de IA Local (2026)',
      'description': 'HBM vs LPDDR5X: Largura de banda de memória é o gargalo de IA. SK Hynix HBM4 vs Samsung LPDDR5X-PIM (teste da Samsung: 3x mais tokens/s). Por que IA no dispositivo é lenta e IA em data center é rápida.',
      'image': 'https://www.promptquorum.com/og-images/hbm-memory-on-device-ai-samsung-sk-hynix-2026.png',
      'datePublished': '2026-06-15',
      'dateModified': '2026-12-13',
      'author': { '@type': 'Organization', 'name': 'PromptQuorum' },
      'publisher': { '@type': 'Organization', 'name': 'PromptQuorum', 'url': 'https://www.promptquorum.com' },
      'inLanguage': 'pt',
      'url': 'https://www.promptquorum.com/pt/local-llms/hbm-memory-on-device-ai-samsung-sk-hynix-2026',
      'articleBody': 'O que costuma limitar a velocidade de um LLM local é a largura de banda, mais que os TOPS. Um projeto LPDDR5X de 64 bits chega a 85.6 GB/s; uma pilha HBM3E a cerca de 1.2 TB/s, 14 vezes mais.'
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      'inLanguage': 'pt',
      'mainEntity': [
        {
          '@type': 'Question',
          'name': 'Por que a largura de banda é o gargalo da inferência de IA?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'Para gerar cada token, o processador lê os pesos do modelo novamente. Com um único usuário, a memória costuma não entregá-los tão rápido quanto o processamento poderia usá-los.'
          }
        }
      ]
    }
  },
  ar: {
    freshness_tier: 'monthly',
    next_refresh_due: '2027-01-01',
    last_full_refresh: '2026-12-13',
    designSkin: 'hub',
    theme: 'Hardware & Performance',
    heroImage: '/images/hbm-memory-on-device-ai-samsung-sk-hynix-2026-overview-hero-ar.webp',
    title: 'الذكاء الاصطناعي على الجهاز والذاكرة: لماذا تدفع ذاكرة ⁨HBM⁩ سرعة الذكاء الاصطناعي المحلي (⁨2026⁩)',
    seoTitle: 'ذاكرة ⁨HBM⁩ مقابل ⁨LPDDR5X⁩: النطاق للذكاء على الجهاز',
    intro: 'ما يحدّ غالباً من سرعة كتابة النص في LLM محلي هو عرض نطاق الذاكرة، لا قدرة الحساب TOPS. ذاكرة LPDDR5X في الهاتف (10.7 Gbps على ناقل 64 بت) تبلغ 85.6 GB/s كحد أقصى، بينما تصل رزمة HBM3E واحدة إلى نحو 1.2 TB/s، أي 14 ضعفاً، وتجمع Nvidia H200 عدة رزم لتبلغ 4.8 TB/s. تصنع HBM شركات SK Hynix وSamsung وMicron: ووفق Counterpoint Research بلغت حصصها من إيرادات HBM في الربع الثالث من 2026 نحو 44% و35% و21%. وفي أغسطس 2026 عرضت Samsung أيضاً LPDDR5X-PIM (المعالجة داخل الذاكرة) التي حققت في اختبار الشركة 3.01 أضعاف إنتاجية الرموز مقارنةً بـ LPDDR5X القياسية. يشرح هذا الدليل عنق الزجاجة في الذاكرة والفرق بين LPDDR وHBM وما يعنيه ذلك للذكاء الاصطناعي على الجهاز.',
    metaDescription: 'عرض النطاق الترددي للذاكرة هو اختناق الذكاء الاصطناعي. ⁨SK Hynix HBM3E⁩ مقابل ⁨Samsung LPDDR5X⁩: لماذا الذكاء على الجهاز أبطأ من مراكز البيانات.',
    publishDate: '2026-06-15',
    dateModified: '2026-12-13',
    readTime: 'قراءة 11 دقيقة',
    educationalLevel: 'Intermediate',
    audience: 'مهندسو الذكاء الاصطناعي، مصممو الأجهزة، أي شخص فضولي حول سبب كون الذكاء الاصطناعي المحلي أبطأ من الذكاء الاصطناعي بالسحابة',
    primaryTerm: 'ذاكرة HBM الذكاء الاصطناعي على الجهاز',
    targetKeywords: ['ذاكرة hbm', 'عرض النطاق الترددي hbm3e', 'عرض النطاق الترددي lpddr5x', 'اختناق عرض النطاق الترددي للذاكرة', 'سرعة ذكاء اصطناعي على الجهاز', 'sk hynix', 'samsung hbm'],
    leadAnswerBlock: '**توليد النص في LLM (مرحلة فك الترميز) محكوم أساساً بعرض النطاق: الحد الأقصى بالرموز في الثانية ≈ عرض نطاق الذاكرة ÷ حجم النموذج بالبايت. ذاكرة LPDDR5X بسرعة 85.6 GB/s تحدّ نموذجاً بحجم 3.5 GB (7B، Q4) بنحو 24 رمزاً في الثانية، ورزمة HBM3E بنحو 1.2 TB/s ترفع هذا الحد نحو 14 مرة. يجري إنتاج HBM4 (أكثر من 2 TB/s لكل رزمة) بكميات كبيرة، وتقاسمت SK Hynix وSamsung وMicron إيرادات HBM في الربع الثالث من 2026 بنسب 44% / 35% / 21% (Counterpoint Research). وفي جانب الهواتف شغّلت LPDDR5X-PIM من Samsung نموذج Llama-3.1-8B بسرعة 81.3 رمزاً في الثانية مقابل 27.0 على LPDDR5X القياسية في اختبارها المعروض في Hot Chips 2026. هذه حدود نظرية وأرقام من الشركة المصنّعة؛ ولم تختبرها PromptQuorum.**',
    quickAnswerTop: {
      ar: {
        question: 'لماذا يكون الذكاء الاصطناعي على الجهاز أبطأ بكثير من الذكاء الاصطناعي السحابي؟',
        answer: 'السبب هو عرض نطاق الذاكرة. لكتابة كل رمز تقرأ الشريحة أوزان النموذج من جديد، فتضع الذاكرة سقف السرعة. عرض نطاق LPDDR5X في الهاتف (85.6 GB/s) أقل 14 مرة من رزمة HBM3E واحدة (نحو 1.2 TB/s)، ومعالجات GPU في مراكز البيانات تستخدم عدة رزم. وتحسب LPDDR5X-PIM من Samsung داخل شريحة الذاكرة نفسها فتقلّص جزءاً من الفجوة.',
        bullets: [
          'الحد الأقصى: الرموز/ثانية ≈ عرض النطاق ÷ حجم النموذج بالبايت (فك الترميز)',
          'نموذج 7B بصيغة FP16 (14 GB) على 85.6 GB/s: نحو 6 رموز/ثانية؛ وبصيغة Q4 (3.5 GB): نحو 24',
          'رزمة HBM3E واحدة (نحو 1.2 TB/s): نحو 88 رمزاً/ثانية مع 7B FP16 ونحو 351 مع Q4',
          'حصص إيرادات HBM في الربع الثالث 2026: SK Hynix 44% وSamsung 35% وMicron 21% (Counterpoint Research)',
          'LPDDR5X-PIM من Samsung: 81.3 مقابل 27.0 رمزاً/ثانية مع Llama-3.1-8B في اختبارها الخاص',
          'يُنتَج HBM4 بكميات كبيرة، وهو لمسرّعات الذكاء الاصطناعي لا للهواتف',
        ],
        updatedDate: '2026-12-13'
      }
    },
    toc: [
      { label: 'النقاط الرئيسية', anchor: '#key-takeaways' },
      { label: 'لماذا يحدد عرض نطاق الذاكرة سرعة الذكاء الاصطناعي', anchor: '#why-memory-matters' },
      { label: 'مقارنة عرض النطاق: LPDDR5X مقابل HBM', anchor: '#bandwidth-table' },
      { label: 'عرض نطاق LPDDR5X حسب السرعة وعرض الناقل', anchor: '#lpddr5x-bandwidth' },
      { label: 'LPDDR مقابل HBM: ما الفرق؟', anchor: '#lpddr-vs-hbm' },
      { label: 'Samsung وSK Hynix: من يصنع ماذا', anchor: '#samsung-sk-hynix-roles' },
      { label: 'حدود الذكاء الاصطناعي على الجهاز في Galaxy S26', anchor: '#on-device-limits' },
      { label: 'مركز البيانات مقابل الهاتف: فجوة 14 ضعفاً', anchor: '#datacenter-vs-phone' },
      { label: 'خارطة طريق الذاكرة: HBM4 وLPDDR6', anchor: '#future-roadmap' },
      { label: 'الأسئلة الشائعة', anchor: '#faq' },
      { label: 'المصادر', anchor: '#sources' },
      { label: 'قراءات ذات صلة', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'ما يحدّ مرحلة فك الترميز عادةً هو عرض النطاق لا TOPS. الحد الأقصى هو عرض النطاق ÷ حجم النموذج: نموذج 7B بصيغة Q4 (3.5 GB) على 85.6 GB/s لا يتجاوز نحو 24 رمزاً/ثانية.',
          'تقدّم رزمة HBM3E نحو 1.2 TB/s، أي 14 ضعف رقم الهاتف. ويجمع GPU عدة رزم: تذكر Nvidia قيمة 3.35 TB/s لبطاقة H100 SXM و4.8 TB/s لبطاقة H200.',
          'سوق HBM في الربع الثالث 2026 حسب الإيرادات (Counterpoint Research): SK Hynix 44% وSamsung 35% وMicron 21%. ما زالت SK Hynix في الصدارة، لكن حصتها كانت 56% قبل عام.',
          'عرضت Samsung ذاكرة LPDDR5X-PIM في Hot Chips 2026: 81.3 مقابل 27.0 رمزاً/ثانية مع Llama-3.1-8B (إنتاجية 3.01 أضعاف وزمن تشغيل أقصر 2.28 مرة) على مسرّع ذكاء اصطناعي طرفي من صنعها.',
          'في النماذج الكبيرة ستبقى الهواتف خلف GPU مراكز البيانات: فذاكرة HBM تحتاج واجهات عريضة جداً وتغليفاً متقدماً لا تستخدمهما تصاميم الهواتف.',
          'على الهاتف تبقى النماذج الأصغر والمكمَّمة هي الخيار العملي. وPIM خيار إضافي لم يصل بعد إلى أي هاتف مطروح للبيع.',
        ]
      },
      'why-memory-matters': {
        id: 'why-memory-matters',
        title: 'لماذا يحدد عرض نطاق الذاكرة سرعة الذكاء الاصطناعي',
        content: [
          'في مرحلة فك الترميز ينتج LLM رمزاً واحداً في كل مرة، ويقرأ لكل رمز أوزان النموذج من الذاكرة. عنق الزجاجة المعتاد هو سرعة وصول هذه البايتات، لا عدد العمليات التي ينفذها NPU أو GPU.',
          'صيغة مبسّطة: أقصى رموز/ثانية = عرض النطاق ÷ حجم النموذج بالبايت. والحجم = عدد المعاملات × البايتات لكل وزن. نموذج 7B بصيغة FP16 (2 بايت لكل وزن) يبلغ نحو 14 GB، فيكون الحد على 85.6 GB/s نحو 6 رموز/ثانية.',
          'التكميم يغيّر النتيجة. صيغة Q4 (نحو 0.5 بايت لكل وزن) تقلّص نموذج 7B إلى نحو 3.5 GB، فتسمح الذاكرة نفسها بنحو 24 رمزاً/ثانية كحد أقصى. السرعات الفعلية أقل.',
          'زيادة عرض النطاق ترفع الحد بالنسبة نفسها: مع 1.2 TB/s لرزمة HBM3E يبلغ حد 7B Q4 نحو 351 رمزاً/ثانية. النماذج الكبيرة ليست حكراً على مراكز البيانات، لكنها تحتاج سعة وعرض نطاق كافيين.',
          'معالجة المُدخَل والتدريب يعتمدان على الحساب بدرجة أكبر بكثير. ويكون لعرض النطاق أكبر أثر في التوليد رمزاً برمز لمستخدم واحد.',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'فك الترميز في LLM محكوم بعرض النطاق: الحد = عرض النطاق ÷ حجم النموذج. والفجوة بين 85.6 GB/s ونحو 1.2 TB/s لرزمة HBM3E هي 14 ضعفاً.' },
          { type: 'plain-terms', text: 'تخيّل مصنعاً: الحساب هو العمال، وعرض النطاق هو خط التوريد. زيادة العمال لا تنفع إذا وصلت القطع بالوتيرة نفسها.' }
        ],
      },
      'bandwidth-table': {
        id: 'bandwidth-table',
        title: 'مقارنة عرض النطاق: LPDDR5X مقابل HBM',
        image: '/images/hbm-bandwidth-comparison-ar.svg',
        imageCaption: 'أقصى عرض نطاق: LPDDR5X بقيمة 85.6 GB/s (10.7 Gbps، 64 بت) مقابل HBM2E وHBM3 وHBM3E وHBM4 وHBM4E لكل رزمة. أرقام الرموز حدود محسوبة وليست قياسات.',
        columns: ['نوع الذاكرة', 'عرض النطاق', 'تُستخدم في', 'رموز/ث (7B FP16)', 'رموز/ث (7B Q4)'],
        rows: [
          { 'نوع الذاكرة': 'LPDDR5X 10.7 Gbps', 'عرض النطاق': '85.6 GB/s (64 بت)', 'تُستخدم في': 'هواتف فئة Galaxy S26', 'رموز/ث (7B FP16)': 'حتى ~6', 'رموز/ث (7B Q4)': 'حتى ~24' },
          { 'نوع الذاكرة': 'HBM2E', 'عرض النطاق': '~460 GB/s لكل رزمة', 'تُستخدم في': 'Nvidia A100 80GB (إجمالاً 2 TB/s)', 'رموز/ث (7B FP16)': 'حتى ~33', 'رموز/ث (7B Q4)': 'حتى ~131' },
          { 'نوع الذاكرة': 'HBM3', 'عرض النطاق': '~819 GB/s لكل رزمة', 'تُستخدم في': 'Nvidia H100 SXM (إجمالاً 3.35 TB/s)', 'رموز/ث (7B FP16)': 'حتى ~59', 'رموز/ث (7B Q4)': 'حتى ~234' },
          { 'نوع الذاكرة': 'HBM3E', 'عرض النطاق': '~1.2 TB/s لكل رزمة', 'تُستخدم في': 'Nvidia H200 (إجمالاً 4.8 TB/s)', 'رموز/ث (7B FP16)': 'حتى ~88', 'رموز/ث (7B Q4)': 'حتى ~351' },
          { 'نوع الذاكرة': 'HBM4', 'عرض النطاق': '>2 TB/s لكل رزمة', 'تُستخدم في': 'مسرّعات ذكاء اصطناعي، إنتاج واسع', 'رموز/ث (7B FP16)': '>143', 'رموز/ث (7B Q4)': '>571' },
          { 'نوع الذاكرة': 'HBM4E', 'عرض النطاق': 'حتى 3.6–4 TB/s لكل رزمة', 'تُستخدم في': 'عيّنات منذ مايو/يونيو 2026', 'رموز/ث (7B FP16)': 'حتى ~257', 'رموز/ث (7B Q4)': 'حتى ~1,029' },
          { 'نوع الذاكرة': 'LPDDR5X-PIM', 'عرض النطاق': '76.8 GB/s؛ داخلياً 614 GB/s', 'تُستخدم في': 'شريحة اختبار، ليست في الهواتف بعد', 'رموز/ث (7B FP16)': 'لم يُقَس', 'رموز/ث (7B Q4)': 'Llama-3.1-8B: 81.3 / 27.0' },
          { 'نوع الذاكرة': 'LPDDR6', 'عرض النطاق': '~114–154 GB/s (96 بت)', 'تُستخدم في': 'أول تحقق على شريحة هاتف، 09/2026', 'رموز/ث (7B FP16)': 'حتى ~8–11', 'رموز/ث (7B Q4)': 'حتى ~33–44' },
        ],
      },
      'lpddr5x-bandwidth': {
        id: 'lpddr5x-bandwidth',
        title: 'عرض نطاق LPDDR5X حسب السرعة وعرض الناقل',
        content: [
          'أقصى عرض نطاق = معدل البيانات × عرض الناقل ÷ 8. لذلك قد يعطي الجيل نفسه من LPDDR5X أرقاماً متباينة جداً: حاسوب محمول أو حاسوب صغير بناقل 256 بت يملك أربعة أضعاف عرض نطاق تصميم 64 بت بالمعدل نفسه.',
          'يعرض الجدول قيماً نظرية قصوى محسوبة. العرض المتاح فعلياً أقل، لأن CPU وGPU ووحدات أخرى تتشارك الذاكرة، ولأن أنماط الوصول ليست مثالية. تحقق من عرض الناقل الفعلي للجهاز قبل المقارنة.',
        ],
        columns: ['معدل البيانات', '64 بت', '128 بت', '256 بت'],
        rows: [
          { 'معدل البيانات': '8,533 MT/s', '64 بت': '68.3 GB/s', '128 بت': '136.5 GB/s', '256 بت': '273.1 GB/s' },
          { 'معدل البيانات': '9,600 MT/s', '64 بت': '76.8 GB/s', '128 بت': '153.6 GB/s', '256 بت': '307.2 GB/s' },
          { 'معدل البيانات': '10,700 MT/s', '64 بت': '85.6 GB/s', '128 بت': '171.2 GB/s', '256 بت': '342.4 GB/s' },
          { 'معدل البيانات': '12,700 MT/s', '64 بت': '101.6 GB/s', '128 بت': '203.2 GB/s', '256 بت': '406.4 GB/s' },
        ],
      },
      'lpddr-vs-hbm': {
        id: 'lpddr-vs-hbm',
        title: 'LPDDR مقابل HBM: ما الفرق؟',
        content: [
          'صُممت LPDDR (ذاكرة DDR منخفضة الطاقة) لكفاءة الطاقة والأجهزة المدمجة. أما HBM (ذاكرة عرض النطاق العالي) فتكدّس رقائق DRAM وتربطها بواجهة عريضة جداً بجوار المعالج.',
        ],
        columns: ['الخاصية', 'LPDDR5X', 'HBM3E / HBM4'],
        rows: [
          { 'الخاصية': 'عرض الواجهة', 'LPDDR5X': 'عادةً 64 بت في الهواتف', 'HBM3E / HBM4': '1,024 / 2,048 بت لكل رزمة' },
          { 'الخاصية': 'البنية', 'LPDDR5X': 'حزمة فوق SoC أو بجواره', 'HBM3E / HBM4': 'رقائق مكدّسة موصولة عبر TSV' },
          { 'الخاصية': 'أقصى عرض نطاق', 'LPDDR5X': '85.6 GB/s (10.7 Gbps، 64 بت)', 'HBM3E / HBM4': 'نحو 1.2 / أكثر من 2 TB/s للرزمة' },
          { 'الخاصية': 'الهدف الأساسي', 'LPDDR5X': 'طاقة وكلفة منخفضتان', 'HBM3E / HBM4': 'أقصى عرض نطاق' },
          { 'الخاصية': 'الأجهزة المعتادة', 'LPDDR5X': 'هواتف وحواسيب محمولة ورقائق طرفية', 'HBM3E / HBM4': 'GPU ومسرّعات ذكاء اصطناعي' },
        ],
      },
      'samsung-sk-hynix-roles': {
        id: 'samsung-sk-hynix-roles',
        title: 'Samsung وSK Hynix: من يصنع ماذا',
        content: [
          '**SK Hynix: المتصدرة في إيرادات HBM.** تمنح Counterpoint Research شركة SK Hynix حصة 44% من إيرادات HBM في الربع الثالث 2026، مقابل 56% قبل عام. وتقول الشركة إن الإنتاج الواسع لذاكرة HBM4 وتوريدها بدأ في الربع الثاني 2026. وفي 18 يونيو 2026 شحنت عيّنات HBM4E من 12 طبقة بسرعة تصل إلى 16 Gbps لكل طرف، وعرضت رزمة HBM4 من 16 طبقة بسعة 48 GB.',
          '**Samsung: حصة HBM متنامية وLPDDR5X-PIM.** بلغت Samsung 35% من إيرادات HBM في الربع الثالث 2026 مقابل 23% قبل عام. بدأت الإنتاج الواسع لذاكرة HBM4 في فبراير 2026، وأعلنت في 29 مايو 2026 عيّنات HBM4E من 12 طبقة بسرعة تصل إلى 3.6 TB/s لكل رزمة.',
          '**اختبار LPDDR5X-PIM.** في Hot Chips 2026 أعلنت Samsung نتيجة 81.3 مقابل 27.0 رمزاً/ثانية مع Llama-3.1-8B، بعرض نطاق PIM داخلي 614 GB/s مقابل 76.8 GB/s في المسار العادي. تستخدم القطعة بسعة 16 GB الحزمة القياسية ذات 561 طرفاً، وتبقى بحاجة إلى دعم برمجي.',
          '**Micron: المورّد الثالث لذاكرة HBM.** حصلت Micron على 21% من إيرادات HBM في الربع الثالث 2026. لا يورّد أي من الثلاثة وحدات الحساب في GPU؛ فشركات التصميم مثل Nvidia وAMD تشتري الذاكرة وتدمجها مع رقائقها.',
          '**الجدول الزمني.** يُنتَج HBM4 بكميات كبيرة، وHBM4E في مرحلة العيّنات، وLPDDR5X-PIM سيليكون معروض دون إعلان اعتماده في أي هاتف. ويستمر عمل JEDEC على LPDDR6-PIM.',
        ],
      },
      'on-device-limits': {
        id: 'on-device-limits',
        title: 'حدود الذكاء الاصطناعي على الجهاز في Galaxy S26',
        content: [
          'تفيد التقارير بأن طرازات Galaxy S26 تستخدم LPDDR5X بسرعة تصل إلى 10.7 Gbps. وعلى ناقل 64 بت يعني ذلك 85.6 GB/s؛ ولا تنشر Samsung رقماً لعرض نطاق Exynos 2600. لم تختبر PromptQuorum سرعة LLM على هذا الهاتف.',
          'نموذج 7B بصيغة Q4 (نحو 3.5 GB) له عند هذا العرض حد أقصى نحو 24 رمزاً/ثانية. ونموذج 13B بصيغة Q4 (نحو 6.5 GB) ينخفض إلى نحو 13 رمزاً/ثانية ويشغل جزءاً كبيراً من ذاكرة هاتف بسعة 12 GB.',
          'السعة هي الحد الثاني. يحتاج نموذج 70B بصيغة Q4 إلى نحو 35–40 GB، وهو أكثر بكثير مما في الهاتف.',
          'التكميم ضروري. تُعد Q4 توازناً شائعاً بين الحجم والجودة؛ وخفض البتات يوفر المساحة على حساب الجودة. راجع [كم تحتاج نماذج LLM المحلية من VRAM](/ar/local-llms/how-much-vram-local-llm).',
          'تناسبه مهام الإكمال التلقائي والملخصات القصيرة والنسخ الصوتي والمساعدات البسيطة. أما سلاسل الاستدلال الطويلة فبطيئة. لاختيار التطبيقات راجع [نماذج LLM المحلية على الهاتف](/ar/local-llms/mobile-local-llms).',
          'للحرارة أثر أيضاً: قد يخفض التوليد المتواصل أداء الهاتف، فتصبح الجلسات الطويلة أبطأ.',
        ],
        items: [
          'قدّر الحد: عرض النطاق ÷ حجم النموذج بـ GB',
          '7B Q4 (3.5 GB): حد نحو 24 رمزاً/ثانية',
          '13B Q4 (6.5 GB): حد نحو 13 رمزاً/ثانية',
          '3B Q4 (1.5 GB): حد نحو 57 رمزاً/ثانية',
          '1B Q4 (0.5 GB): حد نحو 171 رمزاً/ثانية',
          'اترك ذاكرة RAM للنظام والتطبيقات',
        ],
      },
      'datacenter-vs-phone': {
        id: 'datacenter-vs-phone',
        title: 'مركز البيانات مقابل الهاتف: فجوة 14 ضعفاً',
        image: '/images/hbm-datacenter-vs-phone-gap-ar.svg',
        imageCaption: 'الهاتف (LPDDR5X بقيمة 85.6 GB/s) مقابل رزمة HBM3E (نحو 1.2 TB/s) للنموذج نفسه 7B Q4: الحدان نحو 24 و351 رمزاً/ثانية. وبطاقة H200 كاملة تبلغ 4.8 TB/s.',
        content: [
          'تقدّم رزمة HBM3E واحدة نحو 1.2 TB/s، أي 14 ضعف 85.6 GB/s لتصميم LPDDR5X بعرض 64 بت. وتبلغ H200 كاملة 4.8 TB/s، أي نحو 56 ضعف رقم الهاتف.',
          'تكدّس HBM رقائق DRAM وتربطها بفتحات عبر السيليكون (TSV) بواجهة عريضة جداً، توضع بجوار GPU بتغليف متقدم.',
          'الارتفاع ليس المشكلة: سماكة الحزمة وفق JEDEC أقل من 1 mm (720 µm في HBM3 و775 µm في HBM4). العوائق في الهواتف هي الواجهة العريضة والتغليف واستهلاك الطاقة والكلفة.',
          'لذلك سيكون الهاتف في النماذج الكبيرة أبطأ من GPU مركز البيانات. النماذج الأصغر والتكميم والتخزين المؤقت هي الحلول العملية.',
          'ميزة التشغيل المحلي: يعالج نموذج على جهازك المُدخلات بدلاً من إرسالها إلى مزوّد سحابي، ويعمل دون شبكة. تحقق مما يرسله كل تطبيق.',
          'تُظهر نتيجة LPDDR5X-PIM (إنتاجية 3.01 أضعاف) أن الحساب داخل الذاكرة يفيد حتى دون HBM. لكنها اختبار من الشركة على نموذج واحد، وليست معياراً لأداء الهواتف.',
          'ترفع LPDDR6 عرض النطاق أيضاً بمعدلات JEDEC تبلغ 10,667–14,400 MT/s. ولا توصل أي من الخطوتين الهواتف إلى مستوى HBM.',
        ],
      },
      'future-roadmap': {
        id: 'future-roadmap',
        title: 'خارطة طريق الذاكرة: HBM4 وLPDDR6',
        content: [
          '**HBM4 / HBM4E:** يُنتَج HBM4 بكميات كبيرة، بأكثر من 2 TB/s لكل رزمة وواجهة 2,048 بت. وتلتها في 2026 عيّنات HBM4E من Samsung (حتى 3.6 TB/s) وSK Hynix (حتى 16 Gbps لكل طرف). وهي موجهة لمسرّعات الذكاء الاصطناعي لا للهواتف.',
          '**LPDDR5X-PIM:** عرضت Samsung سيليكوناً مختبَراً في Hot Chips 2026 (25 أغسطس 2026). ولم يكن قد أُعلن عن أي هاتف مطروح للبيع يستخدمها عند تحديث هذه الصفحة.',
          '**LPDDR6:** نشرت JEDEC المعيار (JESD209-6) في يوليو 2025. وتفيد Samsung بأنها تحققت من LPDDR6 بسعة 16 GB وسرعة 10.7 Gbps على Snapdragon 8 Elite Extreme Gen 6 من Qualcomm. ويعادل تصميم LPDDR6 بعرض 96 بت نحو 114–154 GB/s.',
          '**أي الهواتف تحصل على LPDDR6 أولاً:** تشير التقارير إلى التكوينات العليا فقط، ولم تؤكد Samsung طرازات Galaxy التي ستستخدمها.',
          '**للذكاء الاصطناعي على الجهاز اليوم:** خطّط على أساس LPDDR5X. تحقق من معدل البيانات وعرض الناقل في الجهاز، ثم قدّر الحد بالصيغة أعلاه.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          { q: 'ما عرض نطاق ذاكرة LPDDR5X؟', a: 'يعتمد على معدل البيانات وعرض الناقل. عند 10.7 Gbps على 64 بت يبلغ 85.6 GB/s، وعند 9.6 Gbps يبلغ 76.8 GB/s، وناقل 256 بت يعطي أربعة أضعاف.' },
          { q: 'لماذا يُعد عرض نطاق الذاكرة عنق الزجاجة في الاستدلال؟', a: 'لتوليد كل رمز يقرأ المعالج أوزان النموذج من جديد. ومع مستخدم واحد لا تستطيع الذاكرة عادةً تسليمها بالسرعة التي يمكن لوحدات الحساب استخدامها.' },
          { q: 'ما صيغة الرموز في الثانية للذكاء الاصطناعي على الجهاز؟', a: 'الحد ≈ عرض النطاق ÷ حجم النموذج بالبايت. 85.6 ÷ 14 GB (7B FP16) نحو 6 رموز/ثانية، و85.6 ÷ 3.5 GB (7B Q4) نحو 24. والسرعة الفعلية أقل.' },
          { q: 'هل تهيمن SK Hynix على سوق HBM؟', a: 'تتصدر لكن بفارق أصغر: 44% من إيرادات HBM في الربع الثالث 2026، مقابل 35% لـ Samsung و21% لـ Micron، وفق Counterpoint Research.' },
          { q: 'هل تستطيع Samsung اللحاق بـ SK Hynix في HBM؟', a: 'تقلّص الفارق إلى 9 نقاط في الربع الثالث 2026 بعد 33 نقطة قبل عام (Counterpoint Research). ويتوقف إغلاقه على طلبات HBM4 وHBM4E.' },
          { q: 'متى تصل LPDDR6؟', a: 'نُشر معيار JEDEC في يوليو 2025، وأعلنت Samsung تحققاً على شريحة في سبتمبر 2026. لا يوجد موعد مؤكد لانتشارها الواسع في الهواتف.' },
          { q: 'لماذا لا يمكن وضع HBM في الهاتف؟', a: 'تحتاج واجهة عريضة جداً وتغليفاً متقدماً بجوار المعالج، وكلفتها أعلى بكثير من LPDDR. الارتفاع ليس المشكلة: سماكة الحزمة أقل من 1 mm.' },
          { q: 'هل ستغلق LPDDR5X-PIM الفجوة مع HBM؟', a: 'جزئياً فقط. قاست Samsung إنتاجية 3.01 أضعاف مقارنةً بـ LPDDR5X القياسية مع Llama-3.1-8B، بينما عرض نطاق رزمة HBM3E يساوي 14 ضعف تصميم LPDDR5X بعرض 64 بت.' },
          { q: 'هل تهم قدرة FLOPS للذكاء الاصطناعي على الجهاز؟', a: 'نعم، خصوصاً عند معالجة المُدخلات الطويلة وفي نماذج الصور. أما في توليد النص رمزاً برمز فعرض النطاق هو القيد الأضيق عادةً.' },
          { q: 'هل يمكنني تشغيل نموذج 70B على Galaxy S26؟', a: 'عملياً لا. يحتاج نموذج 70B بصيغة Q4 إلى نحو 35–40 GB، وذاكرة الهاتف أقل من ذلك بكثير.' },
          { q: 'ما أفضل حجم نموذج على الجهاز؟', a: 'على هاتف بسعة 12 GB تُعد نماذج 3B إلى 7B بصيغة Q4 نطاقاً معقولاً. الأصغر أسرع استجابةً، والأكبر أفضل إجابةً لكنه يستهلك ذاكرة أكثر.' },
          { q: 'هل ستأتي LPDDR5X-PIM في Galaxy S27؟', a: 'لم تعلن Samsung ذلك. وتحتاج PIM أيضاً إلى دعم برمجي، فشريحة ذاكرة مختبَرة ليست ميزة في الهاتف بعد.' },
          { q: 'هل يمكن زيادة عرض النطاق للاستدلال؟', a: 'نعم: معدلات بيانات أعلى ونواقل أعرض وLPDDR6 والمعالجة داخل الذاكرة كلها تساعد. وفي الهاتف تضع الطاقة والمساحة والكلفة الحدود.' },
          { q: 'LPDDR مقابل HBM: ما الفرق؟', a: 'LPDDR ذاكرة منخفضة الطاقة للهواتف والحواسيب المحمولة. أما HBM فهي DRAM مكدّسة بواجهة 1,024 أو 2,048 بت لكل رزمة، وتُستخدم في مسرّعات الذكاء الاصطناعي لعرض نطاقها الأعلى بكثير.' },
        ]
      },
      'sources': {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Counterpoint Research: حصص إيرادات HBM حسب الربع](https://counterpointresearch.com/en/insights/global-dram-and-hbm-market-share)',
          '[Samsung Newsroom: شحن عيّنات HBM4E](https://news.samsung.com/global/samsung-electronics-begins-shipment-of-industry-first-hbm4e-samples)',
          '[NVIDIA: عرض نطاق ذاكرة H200](https://www.nvidia.com/en-us/data-center/h200/)',
          '[ServeTheHome: LPDDR5X-PIM في Hot Chips 2026](https://www.servethehome.com/samsung-lpddr5x-pim-at-hot-chips-2026/)',
          '[TrendForce: التحقق من شريحة LPDDR6](https://www.trendforce.com/news/2026/09/23/news-samsungs-lpddr6-passes-industry-first-snapdragon-validation-at-10-7-gbps-galaxy-s27-may-split-memory-tiers/)',
          '[TrendForce: عيّنات HBM4E من SK Hynix (خبر)](https://www.trendforce.com/news/2026/06/18/news-sk-hynix-ships-12-high-hbm4e-samples-boosts-bandwidth-to-16gbps-and-power-efficiency-by-over-20/)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[تشغيل الذكاء الاصطناعي المحلي على Galaxy S26: شرح الذكاء الاصطناعي على الجهاز (2026)](/ar/local-llms/galaxy-s26-local-ai-on-device-2026) -- الذكاء الاصطناعي على الجهاز في Galaxy S26',
          '[MRAM والحوسبة داخل الذاكرة: الخطوة التالية لذكاء اصطناعي على الجهاز؟](/ar/local-llms/mram-in-memory-computing-local-ai-2026) -- MRAM والحوسبة داخل الذاكرة للذكاء الاصطناعي',
          '[كم من VRAM تحتاج لنماذج LLM المحلية؟](/ar/local-llms/how-much-vram-local-llm) -- VRAM المطلوبة لنماذج LLM المحلية',
          '[دليل أجهزة LLM المحلية](/ar/local-llms/local-llm-hardware-guide) -- دليل أجهزة LLM المحلية 2026',
          '[نماذج LLM المحلية على الهواتف 2026: iPhone 16 Pro وiPad M4 وSnapdragon X](/ar/local-llms/mobile-local-llms) -- نماذج LLM المحلية على الهاتف',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      'headline': 'الذكاء الاصطناعي على الجهاز والذاكرة: لماذا تدفع ذاكرة HBM سرعة الذكاء الاصطناعي المحلي (2026)',
      'description': 'HBM مقابل LPDDR5X: عرض النطاق الترددي للذاكرة هو اختناق الذكاء الاصطناعي. SK Hynix HBM4 مقابل Samsung LPDDR5X-PIM (اختبار Samsung: إنتاجية رموز أعلى 3 مرات). لماذا الذكاء الاصطناعي على الجهاز بطيء والذكاء الاصطناعي في مركز البيانات سريع.',
      'image': 'https://www.promptquorum.com/og-images/hbm-memory-on-device-ai-samsung-sk-hynix-2026.png',
      'datePublished': '2026-06-15',
      'dateModified': '2026-12-13',
      'author': { '@type': 'Organization', 'name': 'PromptQuorum' },
      'publisher': { '@type': 'Organization', 'name': 'PromptQuorum', 'url': 'https://www.promptquorum.com' },
      'inLanguage': 'ar',
      'url': 'https://www.promptquorum.com/ar/local-llms/hbm-memory-on-device-ai-samsung-sk-hynix-2026',
      'articleBody': 'ما يحدّ سرعة LLM المحلي عادةً هو عرض نطاق الذاكرة أكثر من TOPS. تصميم LPDDR5X بعرض 64 بت يبلغ 85.6 GB/s، ورزمة HBM3E نحو 1.2 TB/s، أي 14 ضعفاً.'
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      'inLanguage': 'ar',
      'mainEntity': [
        {
          '@type': 'Question',
          'name': 'لماذا يُعد عرض نطاق الذاكرة عنق الزجاجة في الاستدلال؟',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'لتوليد كل رمز يقرأ المعالج أوزان النموذج من جديد. ومع مستخدم واحد لا تستطيع الذاكرة عادةً تسليمها بالسرعة التي يمكن لوحدات الحساب استخدامها.'
          }
        }
      ]
    }
  }
};
