import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-05-22',
    last_full_refresh: '2026-11-22',
    designSkin: 'hub',
    originalSource: 'none',
    theme: 'Hardware & Performance',
    title: 'Best GPU for LLM Inference Under $500 (2026)',
    seoTitle: 'Best GPU Under $500 for Local LLMs (2026): RTX 3060 12GB',
    metaDescription: 'The best GPU for LLM inference under $500 is a used RTX 3060 12GB at about $357: 12 GB VRAM, CUDA and 31–35 tok/s on Qwen3 14B. New from about $390.',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: true,
    affiliatePage: true,
    affiliateLinks: [
      { url: 'https://www.amazon.com/s?k=RTX+3060+12GB', productName: 'RTX 3060 12GB (used)', productCategory: 'gpu', priceRange: '$357 used median (US, Dec 2026); new from $390', label: 'Check RTX 3060 12GB price →' },
      {
        url: 'https://www.amazon.com/s?k=Intel+Arc+B580',
        productName: 'Intel Arc B580 12GB',
        productCategory: 'gpu',
        priceRange: '$380 new (US store price, 1 Jan 2027)',
        label: 'Check Intel Arc B580 12GB price →',
      },
      {
        url: 'https://www.amazon.com/s?k=RX+7800+XT+16GB',
        productName: 'RX 7800 XT 16GB (used)',
        productCategory: 'gpu',
        priceRange: '$645 used median (US, Dec 2026)',
        label: 'Check RX 7800 XT 16GB price →',
      },
    ],
    publishDate: '2026-05-26',
    leadAnswerBlock: '**The best GPU for LLM inference under $500 is a used RTX 3060 12GB at about $357: it runs Qwen3 14B at 31–35 tok/s and Qwen3 8B at 55–61 tok/s. Buying new, pick the same card, from about $390.** We rank on VRAM, software support and price evidence. Speeds are other publishers’ measurements at Q4 with a 4K context ([Hardware Corner](https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/), [ComputingForGeeks](https://computingforgeeks.com/best-gpu-under-500-ai/)); longer contexts are slower. Used price: median of 232 eBay US sales including shipping, checked 23 December 2026 ([Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). New price: Micro Center store price on 1 January 2027 ([rtx.live](https://rtx.live/gpus/geforce-rtx-3060)).',
    quickAnswerTop: {
      question: 'What is the best GPU for running LLMs locally under $500?',
      answer: '**The best pick is a used RTX 3060 12GB at about $357.** It gives you 12 GB of VRAM and CUDA, and runs Qwen3 14B at 31–35 tok/s at Q4 with a 4K context ([Hardware Corner](https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/), [ComputingForGeeks](https://computingforgeeks.com/best-gpu-under-500-ai/)). The price is the median of 232 eBay US sales, checked 23 December 2026 ([Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). New, the same card starts at about $390, and the Intel Arc B580 12GB is $379.99.',
      bullets: [
        '**Our pick:** used RTX 3060 12GB — about $357, 31–35 tok/s on Qwen3 14B',
        '**Buying new:** RTX 3060 12GB from about $390; Arc B580 12GB $379.99',
        '**16 GB step-up:** used RX 7800 XT — median $645',
        '**24 GB step-up:** used RTX 3090 — median $1,700',
      ],
      updatedDate: '2026-11-28',
    },
    sections: {
      tldr: {
        isTldr: true,
        items: [
          '**Best GPU under $500: a used RTX 3060 12GB at about $357, with 12 GB of VRAM, CUDA and 31–35 tok/s on Qwen3 14B (Q4, 4K context)**',
          'Buying new: RTX 3060 12GB from about $390, or Intel Arc B580 12GB at $379.99 (Micro Center, 1 January 2027)',
          '16 GB: a used RX 7800 XT has a $645 median; the older RX 6800 16GB is about $490',
          'Used RTX 4060 Ti 16GB: about $680, above this budget',
          'Used RTX 3090 (24 GB): about $1,700',
          'All prices are US and the basis of each is named. Speeds are other publishers’ measurements; PromptQuorum has not benchmarked these cards.',
        ],
      },
      rankedList: {
        title: 'Best GPUs for LLM Inference Under $500 — Ranked',
        snippetBlocks: [
          { type: 'one-sentence', text: 'The best GPU for local LLM inference under $500 is a used RTX 3060 12GB at about $357, with 12 GB of VRAM, CUDA support and 31–35 tok/s on Qwen3 14B.' },
          {
            type: 'plain-terms',
            text: 'GPU VRAM determines which AI models you can run. A 16 GB GPU runs 14B models at Q4 with more room for longer context. A 24 GB GPU (like a used RTX 3090) runs 30B-class models at Q4. With 8 GB, plan on 7B–8B models at Q4.',
          },
        ],
        rankedItems: [
          {
            rank: 1,
            title: 'RTX 3060 12GB Used — Our Pick',
            content: 'A used NVIDIA GeForce RTX 3060 12GB is our editorial pick at about $357, the median of 232 eBay US sales including shipping, checked 23 December 2026 ([Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). It runs Qwen3 14B at 31–35 tok/s and Qwen3 8B at 55–61 tok/s at Q4 with a 4K context ([Hardware Corner](https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/), [ComputingForGeeks](https://computingforgeeks.com/best-gpu-under-500-ai/)). At a 32K context, the 14B model fell to 12.1 tok/s in the ComputingForGeeks test. A 14B model at Q4 fits in its 12 GB; a 14B at Q8 does not. In our view CUDA gives it the simplest tool support of the three cards, including for LoRA fine-tuning; check each project\'s docs. The [Ollama GPU docs](https://docs.ollama.com/gpu) list it as supported. New, it was $390 at Micro Center, $400 at Newegg and $460 at Amazon on 1 January 2027 ([rtx.live](https://rtx.live/gpus/geforce-rtx-3060)). Used cards carry condition and warranty risk, so test within the return window.',
            affiliateLinks: [
              { label: 'RTX 3060 12GB on Amazon', url: 'https://www.amazon.com/s?k=RTX+3060+12GB' },
              { label: 'RTX 3060 12GB on Newegg', url: 'https://www.newegg.com/p/pl?d=RTX+3060+12GB' },
            ],
          },
          {
            rank: 2,
            title: 'Intel Arc B580 12GB — Alternative New Card',
            content: 'The Intel Arc B580 12GB is a second new-card route: $379.99 at Micro Center on 1 January 2027, a store price ([vga.live](https://vga.live/gpus/arc-b580)). Used, the eBay US median was $402 across 32 sales, checked 23 December 2026 ([Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). We rank it second for software support: the [Ollama GPU docs](https://docs.ollama.com/gpu) do not list Arc cards by name and describe Vulkan as additional GPU support, so confirm that your tool works.',
            affiliateLinks: [
              { label: 'Intel Arc B580 12GB on Amazon', url: 'https://www.amazon.com/s?k=Intel+Arc+B580' },
              { label: 'Intel Arc B580 12GB on Newegg', url: 'https://www.newegg.com/p/pl?d=Intel+Arc+B580' },
            ],
          },
          {
            rank: 3,
            title: 'RX 7800 XT 16GB Used — 16 GB Step-Up',
            content: 'A used AMD Radeon RX 7800 XT gives you 16 GB of VRAM for longer context. The median was $645 across 34 eBay US sales in the 30 days to 31 December 2026, before postage (pcprice.watch figures in the [InsiderLLM used GPU buying guide](https://insiderllm.com/guides/used-gpu-buying-guide-local-ai/)), so plan to spend past $500. To stay near $500 with 16 GB, the same source puts the older RX 6800 16GB at about $490 (32 sales, before postage). The [Ollama GPU docs](https://docs.ollama.com/gpu) list the RX 7800 XT for Linux and Windows with a ROCm driver. AMD uses ROCm rather than NVIDIA\'s CUDA, so check that each tool you plan to use, including for fine-tuning, supports your card.',
            affiliateLinks: [
              { label: 'RX 7800 XT 16GB on Amazon', url: 'https://www.amazon.com/s?k=RX+7800+XT+16GB' },
              { label: 'RX 7800 XT 16GB on Newegg', url: 'https://www.newegg.com/p/pl?d=RX+7800+XT+16GB' },
            ],
          },
        ],
      },
      benchmarkTable: {
        title: 'GPU Comparison — Price Evidence and Capacity',
        content: 'The table shows VRAM, price and model capacity; PromptQuorum has not benchmarked these cards. Used RTX 3060 and Arc B580 prices are sold medians from [Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a); the RX 7800 XT figure is a pcprice.watch median before postage, cited by [InsiderLLM](https://insiderllm.com/guides/used-gpu-buying-guide-local-ai/), so it is not fully like for like. New prices are store prices on 1 January 2027 ([rtx.live](https://rtx.live/gpus/geforce-rtx-3060), [vga.live](https://vga.live/gpus/arc-b580)). Above $500: used RTX 3090 (median $1,700), used RTX 4060 Ti 16GB (median $680), new RTX 5060 Ti 16GB ($769.99 at Micro Center, [rtx.live](https://rtx.live/gpus/geforce-rtx-5060-ti-16gb)) and used RTX 4070 (from $649.99 asking on resale, 10–11 December, [BuySellRAM](https://www.buysellram.com/blog/nvidia-consumer-gpu-market-update/)).',
        columns: ['GPU', 'VRAM', 'Typical price', 'Max Model'],
        rows: [
          { GPU: 'RTX 3060 12GB (used) ★', VRAM: '12 GB', 'Typical price': '$357 used / $390 new', 'Max Model': '14B (Q4)' },
          { GPU: 'Intel Arc B580 12GB', VRAM: '12 GB', 'Typical price': '$380 new / $402 used', 'Max Model': '14B (Q4)' },
          { GPU: 'RX 7800 XT 16GB (used)', VRAM: '16 GB', 'Typical price': '$645 used', 'Max Model': '14B (Q4, more context)' },
        ],
      },
      methodology: {
        title: 'How We Selected These GPUs',
        content: 'Selection: at least 12 GB of VRAM, a documented or reported way to run local models, and a price at or near $500. The order is an editorial pick based on VRAM, software support and price evidence; PromptQuorum did not benchmark the cards. All prices are US. Used sold medians: [Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a) (eBay US, shipping included, checked 23 December 2026) and pcprice.watch figures in the [InsiderLLM used GPU buying guide](https://insiderllm.com/guides/used-gpu-buying-guide-local-ai/) (before postage, to 31 December 2026). New store prices on 1 January 2027: [rtx.live](https://rtx.live/gpus/geforce-rtx-3060) and [vga.live](https://vga.live/gpus/arc-b580). Speeds: [Hardware Corner](https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/), [ComputingForGeeks](https://computingforgeeks.com/best-gpu-under-500-ai/) (Q4). Market reports link the 2026 price rises to memory shortages ([InsiderLLM tracker](https://insiderllm.com/guides/nvidia-gpu-prices-rising/)).',
      },
      vramGuide: {
        title: 'VRAM Requirements by Model Size',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'VRAM requirements: 7B model needs ~4–5 GB (Q4) or ~7–8 GB (Q8); 14B model needs ~9–10 GB (Q4) or ~16 GB (Q8); 30B model needs ~18–20 GB (Q4); 70B model needs ~43 GB (Q4).',
          },
          {
            type: 'plain-terms',
            text: 'Think of VRAM like RAM for AI models. The model must fit entirely in VRAM for fast inference. If it spills to CPU RAM (called "offloading"), speed typically drops sharply, often by a large factor, depending on how much spills over. Q4 quantization cuts the size by roughly 40–50% vs Q8 at a small quality cost.',
          },
        ],
        items: [
          '7B model at Q4: ~4.5 GB VRAM — any GPU on this list handles it easily',
          '7B model at Q8: ~7.5 GB VRAM — fits all GPUs here',
          '13B model at Q4: [about 7.4 GB in Ollama](https://ollama.com/library/llama2:13b) — fits all GPUs on this list',
          '14B model at Q8: [Ollama lists Qwen3 14B](https://ollama.com/library/qwen3/tags) at 16 GB — with context it needs more than 16 GB, so none of the three cards here holds it fully in VRAM',
          '30B model at Q4: ~19 GB VRAM — needs a 24 GB card, such as a used RTX 3090, for comfortable use',
          '70B model at Q4: [about 43 GB in Ollama](https://ollama.com/library/llama3.3:70b) — requires two GPUs or CPU offloading',
        ],
      },
      decisionMatrix: {
        title: 'Which GPU Should You Buy?',
        content: 'Use this decision guide based on your primary use case:',
        items: [
          '**CUDA within budget** → used RTX 3060 12GB at about $357, or new from about $390.',
          '**A second new-card option** → Intel Arc B580 12GB at $379.99, if your tool supports it.',
          '**Need 16 GB** → used RX 7800 XT (median $645), or the older RX 6800 16GB at about $490 before postage.',
          '**Need 30B model capability?** → A 24 GB card such as a used RTX 3090, median $1,700.',
          '**Windows user** → In our view the used RTX 3060 12GB with CUDA is the simpler path.',
          '**Need more than 12 GB for a test?** Instead of stretching the budget, [rent a 24 GB card for a few dollars](/power-local-llm/best-cloud-gpu-providers) and see whether the larger models are worth it.',
        ],
      },
      softwareCompat: {
        title: 'Software Compatibility by GPU',
        content: 'Support changes quickly, so check each project\'s docs. The [Ollama GPU docs](https://docs.ollama.com/gpu) list the RTX 3060 and RX 7800 XT and do not list Arc cards by name.',
        columns: ['GPU', 'Ollama', 'LM Studio', 'vLLM', 'Text Gen WebUI', 'CUDA Fine-Tuning'],
        rows: [
          { GPU: 'RTX 3060 12GB', Ollama: '✅', 'LM Studio': '✅', vLLM: '✅', 'Text Gen WebUI': '✅', 'CUDA Fine-Tuning': '✅' },
          { GPU: 'Intel Arc B580 12GB', Ollama: '⚠️ Vulkan', 'LM Studio': '⚠️ check docs', vLLM: '⚠️ partial', 'Text Gen WebUI': '⚠️ check docs', 'CUDA Fine-Tuning': '❌' },
          { GPU: 'RX 7800 XT 16GB', Ollama: '✅ (ROCm)', 'LM Studio': '⚠️ check docs', vLLM: '⚠️ check docs', 'Text Gen WebUI': '⚠️ check docs', 'CUDA Fine-Tuning': '❌' },
        ],
      },
      powerAndCooling: {
        title: 'Power Draw and System Requirements',
        content: 'GPU power draw determines what PSU and case you need. Check the card maker\'s recommended PSU wattage and connectors for your exact model.',
        items: [
          'RTX 3060 12GB: 170 W; [NVIDIA lists](https://www.nvidia.com/en-us/geforce/graphics-cards/30-series/rtx-3060-3060ti/) a 550 W system power requirement and one 8-pin connector; partner cards can differ',
          'Intel Arc B580 12GB: 190 W; [Intel lists](https://www.intel.com/content/www/us/en/products/sku/241598/intel-arc-b580-graphics/specifications.html) a 600 W minimum PSU and one 8-pin connector; partner cards can differ',
          'RX 7800 XT 16GB: 263 W; [AMD lists](https://www.amd.com/en/products/graphics/desktops/radeon/7000-series/amd-radeon-rx-7800-xt.html) a 700 W minimum PSU and two 8-pin connectors; partner cards can differ',
        ],
      },
      faq: {
        id: 'faq',
        faqs: [
          {
            q: 'Is 8 GB VRAM enough for running LLMs locally?',
            a: '8 GB is enough for 7B and 8B models at Q4, but not for a 14B model held fully in VRAM. A 14B model at Q4 is about 9.3 GB in Ollama, so part of it runs on the CPU, and speed typically drops sharply, depending on how much spills over. For local LLM use, we suggest 12 GB as the practical minimum and 16 GB for more room.',
          },
          {
            q: 'Can I still buy a used RTX 3090 for under $500 in 2026?',
            a: 'No. Used RTX 3090 cards are well above that budget: the median was $1,700 across 199 eBay US sales including shipping, checked 23 December 2026 ([Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). Under $500, our pick is a used RTX 3060 12GB. The 24 GB of VRAM is what keeps the 3090 attractive: it is a CUDA route to 30B-class models, which need roughly 18–20 GB at Q4. A used RX 7900 XTX also has 24 GB, with a $1,275 median across 49 sales in the same check; it has no CUDA.',
          },
          {
            q: 'Does AMD work for running LLMs locally?',
            a: 'Yes, with caveats. The [Ollama GPU docs](https://docs.ollama.com/gpu) list the RX 7800 XT for Linux and Windows with a ROCm driver. AMD uses ROCm rather than NVIDIA\'s CUDA, so check that each tool you plan to use, including for fine-tuning, supports your card. A used RX 7800 XT had a $645 median (34 sales to 31 December 2026, pcprice.watch via [InsiderLLM](https://insiderllm.com/guides/used-gpu-buying-guide-local-ai/)), which is above $500. For fine-tuning or less setup, we would pick a used RTX 3060 12GB.',
          },
          {
            q: 'What about Intel Arc GPUs for AI?',
            a: 'The Arc B580 is a 12 GB option at $379.99 new at Micro Center (1 January 2027, [vga.live](https://vga.live/gpus/arc-b580)), with a $402 used median ([Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). Software is the limit: the [Ollama GPU docs](https://docs.ollama.com/gpu) do not list Arc by name, and the [vLLM docs](https://docs.vllm.ai/en/latest/getting_started/installation/gpu/) describe Intel GPU support as initial. For LoRA fine-tuning, we would pick a used RTX 3060 12GB.',
          },
          {
            q: 'Can I run a 70B model on a single GPU under $500?',
            a: 'Not at full speed. Even the RTX 3090 (24 GB) cannot hold 70B Q4 (about 43 GB) entirely in VRAM. You can use CPU offloading with llama.cpp to split the model between GPU VRAM and system RAM, but generation then runs far below the speed of a model that fits in VRAM, which makes interactive use impractical. To run 70B models on GPUs, you need two 24 GB cards (2× RTX 3090 totaling 48 GB) or cloud inference.',
          },
          {
            q: 'Will newer GPUs (RTX 5060 Ti) make these obsolete?',
            a: 'Not at this budget: the new RTX 5060 Ti 16GB was $769.99 at Micro Center on 1 January 2027, a store price ([rtx.live](https://rtx.live/gpus/geforce-rtx-5060-ti-16gb)). It has 16 GB of VRAM and a $429 list price. If a reputable seller offers one under $500, it is worth considering.',
          },
          {
            q: 'How much does a used RTX 4060 Ti 16GB cost?',
            a: 'About $680: the median of 27 eBay US sales including shipping, checked 23 December 2026 ([Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). That is above this $500 budget. The sample is small, so check sold (not active) eBay listings and confirm it is the 16 GB variant.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[RTX 3090 for Local LLMs: Buy Used or Rent?](/power-local-llm/rtx-3090-local-llm-buy-or-rent) -- is the 24GB card worth buying used, or cheaper to rent by the hour?',
          '[Best GPUs for Local LLMs](/local-llms/best-gpus-for-local-llms) -- best GPUs for local LLMs',
          '[Best Budget GPUs for Local LLMs](/local-llms/best-budget-gpus-local-llm) -- best budget GPUs for local LLMs',
          '[How Much VRAM Do You Need for Local LLMs?](/local-llms/how-much-vram-local-llm) -- how much VRAM do you need?',
          '[VRAM Calculator for Local LLMs](/local-llms/vram-calculator-local-llm) -- VRAM calculator for local LLMs',
          '[Buying Used GPUs for Local LLMs](/local-llms/used-gpus-for-local-llms) -- buying used GPUs for local LLMs',
          '[Rent a 24 GB card for a few dollars](/power-local-llm/best-cloud-gpu-providers) -- GPU rental providers compared, for trying a larger card before you buy.',
        ],
      },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Is 8 GB VRAM enough for running LLMs locally?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '8 GB is enough for 7B and 8B models at Q4, but not for a 14B model held fully in VRAM. A 14B model at Q4 is about 9.3 GB in Ollama, so part of it runs on the CPU, and speed typically drops sharply, depending on how much spills over. For local LLM use, we suggest 12 GB as the practical minimum and 16 GB for more room.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can I still buy a used RTX 3090 for under $500 in 2026?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No. Used RTX 3090 cards are well above that budget: the median was $1,700 across 199 eBay US sales including shipping, checked 23 December 2026 (Can I Run Local). Under $500, our pick is a used RTX 3060 12GB. The 24 GB of VRAM is what keeps the 3090 attractive: it is a CUDA route to 30B-class models, which need roughly 18–20 GB at Q4. A used RX 7900 XTX also has 24 GB, with a $1,275 median across 49 sales in the same check; it has no CUDA.',
          },
        },
        {
          '@type': 'Question',
          name: 'Does AMD work for running LLMs locally?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes, with caveats. The Ollama GPU docs list the RX 7800 XT for Linux and Windows with a ROCm driver. AMD uses ROCm rather than NVIDIA\'s CUDA, so check that each tool you plan to use, including for fine-tuning, supports your card. A used RX 7800 XT had a $645 median (34 sales to 31 December 2026, pcprice.watch via InsiderLLM), which is above $500. For fine-tuning or less setup, we would pick a used RTX 3060 12GB.',
          },
        },
        {
          '@type': 'Question',
          name: 'What about Intel Arc GPUs for AI?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The Arc B580 is a 12 GB option at $379.99 new at Micro Center (1 January 2027, vga.live), with a $402 used median (Can I Run Local). Software is the limit: the Ollama GPU docs do not list Arc by name, and the vLLM docs describe Intel GPU support as initial. For LoRA fine-tuning, we would pick a used RTX 3060 12GB.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can I run a 70B model on a single GPU under $500?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Not at full speed. Even the RTX 3090 (24 GB) cannot hold 70B Q4 (about 43 GB) entirely in VRAM. You can use CPU offloading with llama.cpp to split the model between GPU VRAM and system RAM, but generation then runs far below the speed of a model that fits in VRAM, which makes interactive use impractical. To run 70B models on GPUs, you need two 24 GB cards (2× RTX 3090 totaling 48 GB) or cloud inference.',
          },
        },
        {
          '@type': 'Question',
          name: 'Will newer GPUs (RTX 5060 Ti) make these obsolete?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Not at this budget: the new RTX 5060 Ti 16GB was $769.99 at Micro Center on 1 January 2027, a store price (rtx.live). It has 16 GB of VRAM and a $429 list price. If a reputable seller offers one under $500, it is worth considering.',
          },
        },
        {
          '@type': 'Question',
          name: 'How much does a used RTX 4060 Ti 16GB cost?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'About $680: the median of 27 eBay US sales including shipping, checked 23 December 2026 (Can I Run Local). That is above this $500 budget. The sample is small, so check sold (not active) eBay listings and confirm it is the 16 GB variant.',
          },
        },
      ],
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Best GPUs for LLM Inference Under $500 (2026)',
      numberOfItems: 3,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'NVIDIA RTX 3060 12GB (used)', description: 'Editorial pick — 12 GB VRAM, CUDA, used median about $357' },
        { '@type': 'ListItem', position: 2, name: 'Intel Arc B580 12GB', description: 'Alternative new card with 12 GB at $379.99' },
        { '@type': 'ListItem', position: 3, name: 'AMD Radeon RX 7800 XT 16GB (used)', description: '16 GB step-up — used median $645' },
      ],
    },
    schema: {
      '@type': 'TechArticle',
      headline: 'Best GPU for LLM Inference Under $500 (2026)',
      description: 'The best GPU for LLM inference under $500: a used RTX 3060 12GB at about $357, plus the Intel Arc B580 12GB and a used RX 7800 XT 16GB, with the basis of every price.',
      datePublished: '2026-05-26',
      dateModified: '2026-11-28',
      url: 'https://www.promptquorum.com/local-llms/best-gpu-for-llm-inference-under-500',
      inLanguage: 'en',
      proficiencyLevel: 'Intermediate',
    },
  },
  es: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-05-22',
    last_full_refresh: '2026-11-22',
    designSkin: 'hub',
    theme: 'Hardware & Performance',
    title: 'Mejor GPU para inferencia LLM por menos de $500 (2026)',
    seoTitle: 'Mejor GPU por menos de $500 para LLM locales (2026)',
    metaDescription: 'La mejor GPU para inferencia LLM por menos de $500 es una RTX 3060 12GB usada por unos $357: 12 GB de VRAM, CUDA y 31–35 tok/s en Qwen3 14B.',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: true,
    affiliateLinks: [
      {
        url: 'https://www.amazon.com/s?k=RTX+3060+12GB',
        productName: 'RTX 3060 12GB (usada)',
        productCategory: 'gpu',
        priceRange: 'mediana $357 usada (EE. UU., dic. 2026); nueva desde $390',
        label: 'Ver precio de la RTX 3060 12GB →',
      },
      {
        url: 'https://www.amazon.com/s?k=Intel+Arc+B580',
        productName: 'Intel Arc B580 12GB',
        productCategory: 'gpu',
        priceRange: '$380 nueva (precio en tienda EE. UU., 1 ene. 2027)',
        label: 'Ver precio de la Intel Arc B580 12GB →',
      },
      {
        url: 'https://www.amazon.com/s?k=RX+7800+XT+16GB',
        productName: 'RX 7800 XT 16GB (usada)',
        productCategory: 'gpu',
        priceRange: 'mediana $645 usada (EE. UU., dic. 2026)',
        label: 'Ver precio de la RX 7800 XT 16GB →',
      },
    ],
    publishDate: '2026-05-26',
    leadAnswerBlock: '**La mejor GPU para inferencia LLM por menos de $500 es una RTX 3060 12GB usada por unos $357: ejecuta Qwen3 14B a 31–35 tok/s y Qwen3 8B a 55–61 tok/s. Si compras nueva, elige la misma tarjeta, desde unos $390.** Ordenamos por VRAM, compatibilidad de software y evidencia de precios. Las velocidades son mediciones de otros medios en Q4 con contexto de 4K ([Hardware Corner](https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/), [ComputingForGeeks](https://computingforgeeks.com/best-gpu-under-500-ai/)); con más contexto va más lenta. Precio usado: mediana de 232 ventas en eBay EE. UU. con envío, consultada el 23 de diciembre de 2026 ([Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). Precio nuevo: en tienda física de Micro Center a 1 de enero de 2027 ([rtx.live](https://rtx.live/gpus/geforce-rtx-3060)). Precios en dólares. Los precios en tu país pueden variar.',
    quickAnswerTop: {
      question: '¿Cuál es la mejor GPU para ejecutar LLMs localmente por menos de $500?',
      answer: '**La mejor opción es una RTX 3060 12GB usada por unos $357.** Aporta 12 GB de VRAM con CUDA y ejecuta Qwen3 14B a 31–35 tok/s en Q4 con contexto de 4K ([Hardware Corner](https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/), [ComputingForGeeks](https://computingforgeeks.com/best-gpu-under-500-ai/)). El precio es la mediana de 232 ventas en eBay EE. UU., consultada el 23 de diciembre de 2026 ([Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). Nueva, la misma tarjeta empieza en unos $390, y la Intel Arc B580 12GB cuesta $379.99. Precios en dólares. Los precios en tu país pueden variar.',
      bullets: [
        '**Nuestra elección:** RTX 3060 12GB usada — unos $357, 31–35 tok/s en Qwen3 14B',
        '**Si compras nueva:** RTX 3060 12GB desde unos $390; Arc B580 12GB $379.99',
        '**Subir a 16 GB:** RX 7800 XT usada — mediana $645',
        '**Subir a 24 GB:** RTX 3090 usada — mediana $1,700',
      ],
      updatedDate: '2026-11-28',
    },
    sections: {
      tldr: {
        isTldr: true,
        items: [
          '**Mejor GPU por menos de $500: una RTX 3060 12GB usada por unos $357, con 12 GB de VRAM, CUDA y 31–35 tok/s en Qwen3 14B (Q4, contexto 4K)**',
          'Nueva: RTX 3060 12GB desde unos $390, o Intel Arc B580 12GB por $379.99 (Micro Center, 1 de enero de 2027)',
          '16 GB: la RX 7800 XT usada tiene una mediana de $645; la anterior RX 6800 16GB ronda los $490',
          'RTX 4060 Ti 16GB usada: unos $680, por encima de este presupuesto',
          'RTX 3090 usada (24 GB): unos $1,700',
          'Todos los precios son de EE. UU. y se indica la base de cada uno. Las velocidades son de otros medios; PromptQuorum no ha medido estas tarjetas.',
        ],
      },
      rankedList: {
        title: 'Mejores GPU para inferencia LLM por menos de $500 — Clasificadas',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'La mejor GPU para inferencia LLM local por menos de $500 es una RTX 3060 12GB usada por unos $357, con 12 GB de VRAM, CUDA y 31–35 tok/s en Qwen3 14B.',
          },
          {
            type: 'plain-terms',
            text: 'El VRAM de la GPU determina qué modelos de IA puedes ejecutar. Una GPU de 16 GB ejecuta modelos 14B en Q4 con más margen para contextos largos. Una GPU de 24 GB (como una RTX 3090 de segunda mano) ejecuta modelos de clase 30B en Q4. Con 8 GB, cuenta con modelos 7B–8B en Q4.',
          },
        ],
        rankedItems: [
          {
            rank: 1,
            title: 'RTX 3060 12GB usada — Nuestra elección',
            content: 'La NVIDIA GeForce RTX 3060 12GB usada es nuestra elección editorial por unos $357, la mediana de 232 ventas en eBay EE. UU. con envío, consultada el 23 de diciembre de 2026 ([Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). Ejecuta Qwen3 14B a 31–35 tok/s y Qwen3 8B a 55–61 tok/s en Q4 con contexto de 4K ([Hardware Corner](https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/), [ComputingForGeeks](https://computingforgeeks.com/best-gpu-under-500-ai/)). Con contexto de 32K, el modelo 14B bajó a 12.1 tok/s en la prueba de ComputingForGeeks. Un modelo 14B en Q4 cabe en sus 12 GB; un 14B en Q8 no. A nuestro juicio, CUDA le da el soporte de herramientas más sencillo de las tres tarjetas, también para fine-tuning LoRA; revisa la documentación de cada proyecto. La [documentación de GPU de Ollama](https://docs.ollama.com/gpu) la incluye como compatible. Nueva, costaba $390 en Micro Center, $400 en Newegg y $460 en Amazon el 1 de enero de 2027 ([rtx.live](https://rtx.live/gpus/geforce-rtx-3060)). Las tarjetas usadas tienen riesgos de estado y garantía, así que pruébala dentro del plazo de devolución. Precios en dólares. Los precios en tu país pueden variar.',
            affiliateLinks: [
              { label: 'RTX 3060 12GB en Amazon', url: 'https://www.amazon.com/s?k=RTX+3060+12GB' },
              { label: 'RTX 3060 12GB en Newegg', url: 'https://www.newegg.com/p/pl?d=RTX+3060+12GB' },
            ],
          },
          {
            rank: 2,
            title: 'Intel Arc B580 12GB — Tarjeta nueva alternativa',
            content: 'La Intel Arc B580 12GB es una segunda vía con tarjeta nueva: $379.99 en Micro Center el 1 de enero de 2027, precio en tienda ([vga.live](https://vga.live/gpus/arc-b580)). Usada, la mediana en eBay EE. UU. fue de $402 en 32 ventas, consultada el 23 de diciembre de 2026 ([Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). La situamos segunda por el soporte de software: la [documentación de GPU de Ollama](https://docs.ollama.com/gpu) no menciona las Arc por su nombre y describe Vulkan como soporte GPU adicional, así que confirma que tu herramienta funciona.',
            affiliateLinks: [
              { label: 'Intel Arc B580 12GB en Amazon', url: 'https://www.amazon.com/s?k=Intel+Arc+B580' },
              { label: 'Intel Arc B580 12GB en Newegg', url: 'https://www.newegg.com/p/pl?d=Intel+Arc+B580' },
            ],
          },
          {
            rank: 3,
            title: 'RX 7800 XT 16GB usada — Subir a 16 GB',
            content: 'Una AMD Radeon RX 7800 XT usada ofrece 16 GB de VRAM para contextos más largos. La mediana fue de $645 en 34 ventas en eBay EE. UU. en los 30 días hasta el 31 de diciembre de 2026, sin envío (cifras de pcprice.watch en la [guía de GPU usadas de InsiderLLM](https://insiderllm.com/guides/used-gpu-buying-guide-local-ai/)), así que cuenta con pasar de $500. Para quedarte cerca de $500 con 16 GB, la misma fuente sitúa la anterior RX 6800 16GB en unos $490 (32 ventas, sin envío). La [documentación de GPU de Ollama](https://docs.ollama.com/gpu) incluye la RX 7800 XT para Linux y Windows con controlador ROCm. AMD usa ROCm en lugar de CUDA de NVIDIA, así que comprueba que cada herramienta, también para fine-tuning, admita tu tarjeta.',
            affiliateLinks: [
              { label: 'RX 7800 XT 16GB en Amazon', url: 'https://www.amazon.com/s?k=RX+7800+XT+16GB' },
              { label: 'RX 7800 XT 16GB en Newegg', url: 'https://www.newegg.com/p/pl?d=RX+7800+XT+16GB' },
            ],
          },
        ],
      },
      benchmarkTable: {
        title: 'Comparativa de GPU — Datos de precio y capacidad',
        content: 'La tabla muestra VRAM, precio y capacidad de modelo; PromptQuorum no ha medido estas tarjetas. Los precios usados de la RTX 3060 y la Arc B580 son medianas de venta de [Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a); el de la RX 7800 XT es una mediana de pcprice.watch sin envío, citada por [InsiderLLM](https://insiderllm.com/guides/used-gpu-buying-guide-local-ai/), así que no es del todo comparable. Los precios nuevos son de tienda a 1 de enero de 2027 ([rtx.live](https://rtx.live/gpus/geforce-rtx-3060), [vga.live](https://vga.live/gpus/arc-b580)). Por encima de $500: RTX 3090 usada (mediana $1,700), RTX 4060 Ti 16GB usada (mediana $680), RTX 5060 Ti 16GB nueva ($769.99 en Micro Center, [rtx.live](https://rtx.live/gpus/geforce-rtx-5060-ti-16gb)) y RTX 4070 usada (desde $649.99 en anuncios de reventa, 10–11 de diciembre, [BuySellRAM](https://www.buysellram.com/blog/nvidia-consumer-gpu-market-update/)). Precios en dólares. Los precios en tu país pueden variar.',
        columns: ['GPU', 'VRAM', 'Precio habitual', 'Modelo máximo'],
        rows: [
          { GPU: 'RTX 3060 12GB (usada) ★', VRAM: '12 GB', 'Precio habitual': '$357 usada / $390 nueva', 'Modelo máximo': '14B (Q4)' },
          { GPU: 'Intel Arc B580 12GB', VRAM: '12 GB', 'Precio habitual': '$380 nueva / $402 usada', 'Modelo máximo': '14B (Q4)' },
          { GPU: 'RX 7800 XT 16GB (usada)', VRAM: '16 GB', 'Precio habitual': '$645 usada', 'Modelo máximo': '14B (Q4, más contexto)' },
        ],
      },
      methodology: {
        title: 'Cómo seleccionamos estas GPU',
        content: 'Selección: al menos 12 GB de VRAM, una forma documentada o reportada de ejecutar modelos locales y un precio de $500 o cercano. El orden es una elección editorial según VRAM, soporte de software y evidencia de precios; PromptQuorum no midió las tarjetas. Todos los precios son de EE. UU. Medianas de venta de usadas: [Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a) (eBay EE. UU., envío incluido, 23 de diciembre de 2026) y cifras de pcprice.watch en la [guía de GPU usadas de InsiderLLM](https://insiderllm.com/guides/used-gpu-buying-guide-local-ai/) (sin envío, hasta el 31 de diciembre de 2026). Precios nuevos en tienda a 1 de enero de 2027: [rtx.live](https://rtx.live/gpus/geforce-rtx-3060) y [vga.live](https://vga.live/gpus/arc-b580). Velocidades: [Hardware Corner](https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/), [ComputingForGeeks](https://computingforgeeks.com/best-gpu-under-500-ai/) (Q4). Los informes de mercado vinculan las subidas de 2026 con la escasez de memoria ([tracker de InsiderLLM](https://insiderllm.com/guides/nvidia-gpu-prices-rising/)).',
      },
      vramGuide: {
        title: 'Requisitos de VRAM por tamaño de modelo',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Requisitos de VRAM: el modelo 7B necesita ~4–5 GB (Q4) o ~7–8 GB (Q8); el modelo 14B necesita ~9–10 GB (Q4) o ~16 GB (Q8); el modelo 30B necesita ~18–20 GB (Q4); el modelo 70B necesita ~43 GB (Q4).',
          },
          {
            type: 'plain-terms',
            text: 'Piensa en el VRAM como la RAM para los modelos de IA. El modelo debe caber completamente en VRAM para una inferencia rápida. Si se desborda a la RAM del sistema (llamado "offloading"), la velocidad suele caer de forma brusca, a menudo por un factor grande, según cuánto se desborde. La cuantización Q4 reduce el tamaño en torno a un 40–50% respecto a Q8, con un pequeño coste en calidad.',
          },
        ],
        items: [
          'Modelo 7B en Q4: ~4.5 GB VRAM — cualquier GPU de esta lista lo maneja fácilmente',
          'Modelo 7B en Q8: ~7.5 GB VRAM — cabe en todas las GPU aquí',
          'Modelo 13B en Q4: [unos 7.4 GB en Ollama](https://ollama.com/library/llama2:13b) — cabe en todas las GPU de esta lista',
          'Modelo 14B en Q8: [Ollama indica 16 GB para Qwen3 14B](https://ollama.com/library/qwen3/tags); con el contexto requiere más de 16 GB, así que ninguna de las tres tarjetas lo aloja entero en VRAM',
          'Modelo 30B en Q4: ~19 GB VRAM — requiere 24 GB (RTX 3090 usada)',
          'Modelo 70B en Q4: [unos 43 GB en Ollama](https://ollama.com/library/llama3.3:70b) — requiere dos GPU o descarga a CPU',
        ],
      },
      decisionMatrix: {
        title: '¿Qué GPU deberías comprar?',
        content: 'Usa esta guía de decisión según tu caso de uso principal:',
        items: [
          '**CUDA dentro del presupuesto** → RTX 3060 12GB usada por unos $357, o nueva desde unos $390.',
          '**Segunda opción nueva** → Intel Arc B580 12GB por $379.99, si tu herramienta la admite.',
          '**Necesitas 16 GB** → RX 7800 XT usada (mediana $645), o la anterior RX 6800 16GB por unos $490 sin envío.',
          '**¿Necesitas modelos 30B?** → Una tarjeta de 24 GB como la RTX 3090 usada, mediana $1,700.',
          '**Usuario de Windows** → En nuestra opinión, la RTX 3060 12GB usada con CUDA es el camino más sencillo.',
          '**¿Necesitas más de 12 GB para una prueba?** En lugar de estirar el presupuesto, puedes [alquilar una tarjeta de 24 GB por unos pocos dólares](/es/power-local-llm/best-cloud-gpu-providers) y comprobar si los modelos más grandes valen la pena.',
        ],
      },
      softwareCompat: {
        title: 'Compatibilidad de software por GPU',
        content: 'El soporte cambia rápido, así que consulta la documentación de cada proyecto. La [documentación de GPU de Ollama](https://docs.ollama.com/gpu) incluye la RTX 3060 y la RX 7800 XT y no menciona las tarjetas Arc por su nombre.',
        columns: ['GPU', 'Ollama', 'LM Studio', 'vLLM', 'Text Gen WebUI', 'Fine-Tuning CUDA'],
        rows: [
          { GPU: 'RTX 3060 12GB', Ollama: '✅', 'LM Studio': '✅', vLLM: '✅', 'Text Gen WebUI': '✅', 'Fine-Tuning CUDA': '✅' },
          { GPU: 'Intel Arc B580 12GB', Ollama: '⚠️ Vulkan', 'LM Studio': '⚠️ ver docs', vLLM: '⚠️ parcial', 'Text Gen WebUI': '⚠️ ver docs', 'Fine-Tuning CUDA': '❌' },
          { GPU: 'RX 7800 XT 16GB', Ollama: '✅ (ROCm)', 'LM Studio': '⚠️ ver docs', vLLM: '⚠️ ver docs', 'Text Gen WebUI': '⚠️ ver docs', 'Fine-Tuning CUDA': '❌' },
        ],
      },
      powerAndCooling: {
        title: 'Consumo energético y requisitos del sistema',
        content: 'El consumo de la GPU determina qué fuente de alimentación y chasis necesitas. Comprueba la potencia de fuente y los conectores que recomienda el fabricante para tu modelo exacto.',
        items: [
          'RTX 3060 12GB: 170 W; [NVIDIA indica](https://www.nvidia.com/en-us/geforce/graphics-cards/30-series/rtx-3060-3060ti/) una fuente de sistema de 550 W y un conector de 8 pines; las tarjetas de otros ensambladores pueden variar',
          'Intel Arc B580 12GB: 190 W; [Intel indica](https://www.intel.com/content/www/us/en/products/sku/241598/intel-arc-b580-graphics/specifications.html) una fuente de al menos 600 W y un conector de 8 pines; las tarjetas de otros ensambladores pueden variar',
          'RX 7800 XT 16GB: 263 W; [AMD indica](https://www.amd.com/en/products/graphics/desktops/radeon/7000-series/amd-radeon-rx-7800-xt.html) una fuente de al menos 700 W y dos conectores de 8 pines; las tarjetas de otros ensambladores pueden variar',
        ],
      },
      faq: {
        id: 'faq',
        faqs: [
          {
            q: '¿Son suficientes 8 GB de VRAM para ejecutar LLMs localmente?',
            a: '8 GB bastan para modelos 7B y 8B en Q4, pero no para alojar un modelo 14B entero en la VRAM. Un 14B en Q4 ocupa unos 9.3 GB en Ollama, así que una parte se ejecuta en la CPU y la velocidad suele caer de forma brusca, según cuánto se desborde. Para usar LLM en local, proponemos 12 GB como mínimo práctico y 16 GB para tener más margen.',
          },
          {
            q: '¿Puedo comprar una RTX 3090 de segunda mano por menos de $500 en 2026?',
            a: 'No. La RTX 3090 usada queda muy por encima: la mediana fue de $1,700 en 199 ventas en eBay EE. UU. con envío, consultada el 23 de diciembre de 2026 ([Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). Por menos de $500 nuestra elección es una RTX 3060 12GB usada. Los 24 GB de VRAM mantienen atractiva la 3090: es una vía CUDA a modelos de clase 30B, que necesitan unos 18–20 GB en Q4. Una RX 7900 XTX usada también tiene 24 GB, con mediana de $1,275 en 49 ventas de la misma consulta; no tiene CUDA. Precios en dólares. Los precios en tu país pueden variar.',
          },
          {
            q: '¿Funciona AMD para ejecutar LLMs localmente?',
            a: 'Sí, con matices. La [documentación de GPU de Ollama](https://docs.ollama.com/gpu) incluye la RX 7800 XT para Linux y Windows con controlador ROCm. AMD usa ROCm en lugar de CUDA de NVIDIA, así que comprueba que cada herramienta, también para fine-tuning, admita tu tarjeta. La RX 7800 XT usada tuvo una mediana de $645 (34 ventas hasta el 31 de diciembre de 2026, pcprice.watch vía [InsiderLLM](https://insiderllm.com/guides/used-gpu-buying-guide-local-ai/)), por encima de $500. Para fine-tuning o menos configuración elegiríamos una RTX 3060 12GB usada.',
          },
          {
            q: '¿Qué hay de las GPU Intel Arc para IA?',
            a: 'La Arc B580 es una opción de 12 GB a $379.99 nueva en Micro Center (1 de enero de 2027, [vga.live](https://vga.live/gpus/arc-b580)), con una mediana usada de $402 ([Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). El límite es el software: la [documentación de GPU de Ollama](https://docs.ollama.com/gpu) no menciona Arc por su nombre y la [documentación de vLLM](https://docs.vllm.ai/en/latest/getting_started/installation/gpu/) describe el soporte de GPU Intel como inicial. Para fine-tuning LoRA elegiríamos una RTX 3060 12GB usada.',
          },
          {
            q: '¿Puedo ejecutar un modelo de 70B en una sola GPU por menos de $500?',
            a: 'No a plena velocidad. Incluso la RTX 3090 (24 GB) no puede almacenar 70B Q4 (unos 43 GB) completamente en VRAM. Puedes usar descarga a CPU con llama.cpp para dividir el modelo entre VRAM y RAM del sistema, pero entonces la generación va muy por debajo de la velocidad de un modelo que cabe en la VRAM, lo que hace poco práctico el uso interactivo. Para ejecutar modelos 70B en GPU, necesitas dos tarjetas de 24 GB (2× RTX 3090 con 48 GB en total) o inferencia en la nube.',
          },
          {
            q: '¿Los nuevos modelos (RTX 5060 Ti) harán obsoletas estas GPU?',
            a: 'No en este presupuesto: la RTX 5060 Ti 16GB nueva costaba $769.99 en Micro Center el 1 de enero de 2027, precio en tienda ([rtx.live](https://rtx.live/gpus/geforce-rtx-5060-ti-16gb)). Tiene 16 GB de VRAM y un precio de lista de $429. Si un vendedor fiable la ofrece por menos de $500, merece la pena considerarla.',
          },
          {
            q: '¿Cuánto cuesta una RTX 4060 Ti 16GB de segunda mano?',
            a: 'Unos $680: la mediana de 27 ventas en eBay EE. UU. con envío, consultada el 23 de diciembre de 2026 ([Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). Supera el presupuesto de $500. La muestra es pequeña, así que revisa ventas cerradas (no anuncios activos) y confirma que sea la versión de 16 GB.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectura relacionada',
        items: [
          '[Mejores GPUs para LLMs locales](/es/local-llms/best-gpus-for-local-llms) -- mejores GPUs para LLMs locales',
          '[Mejores GPUs económicas para LLMs locales](/es/local-llms/best-budget-gpus-local-llm) -- mejores GPUs económicas para LLMs locales',
          '[¿Cuánta VRAM necesitas para LLMs locales?](/es/local-llms/how-much-vram-local-llm) -- ¿cuánta VRAM necesitas?',
          '[Calculadora de VRAM para LLMs locales](/es/local-llms/vram-calculator-local-llm) -- calculadora de VRAM para LLMs locales',
          '[Comprar GPUs de segunda mano para LLMs locales](/es/local-llms/used-gpus-for-local-llms) -- comprar GPUs de segunda mano para LLMs locales',
          '[Alquilar una tarjeta de 24 GB por unos pocos dólares](/es/power-local-llm/best-cloud-gpu-providers) -- Proveedores de alquiler de GPU comparados, para probar una tarjeta más grande antes de comprar.',
        ],
      },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: '¿Son suficientes 8 GB de VRAM para ejecutar LLMs localmente?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '8 GB bastan para modelos 7B y 8B en Q4, pero no para alojar un modelo 14B entero en la VRAM. Un 14B en Q4 ocupa unos 9.3 GB en Ollama, así que una parte se ejecuta en la CPU y la velocidad suele caer de forma brusca, según cuánto se desborde. Para usar LLM en local, proponemos 12 GB como mínimo práctico y 16 GB para tener más margen.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Puedo comprar una RTX 3090 de segunda mano por menos de $500 en 2026?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No. La RTX 3090 usada queda muy por encima: la mediana fue de $1,700 en 199 ventas en eBay EE. UU. con envío, consultada el 23 de diciembre de 2026 (Can I Run Local). Por menos de $500 nuestra elección es una RTX 3060 12GB usada. Los 24 GB de VRAM mantienen atractiva la 3090: es una vía CUDA a modelos de clase 30B, que necesitan unos 18–20 GB en Q4. Una RX 7900 XTX usada también tiene 24 GB, con mediana de $1,275 en 49 ventas de la misma consulta; no tiene CUDA. Precios en dólares. Los precios en tu país pueden variar.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Funciona AMD para ejecutar LLMs localmente?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Sí, con matices. La documentación de GPU de Ollama incluye la RX 7800 XT para Linux y Windows con controlador ROCm. AMD usa ROCm en lugar de CUDA de NVIDIA, así que comprueba que cada herramienta, también para fine-tuning, admita tu tarjeta. La RX 7800 XT usada tuvo una mediana de $645 (34 ventas hasta el 31 de diciembre de 2026, pcprice.watch vía InsiderLLM), por encima de $500. Para fine-tuning o menos configuración elegiríamos una RTX 3060 12GB usada.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Qué hay de las GPU Intel Arc para IA?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'La Arc B580 es una opción de 12 GB a $379.99 nueva en Micro Center (1 de enero de 2027, vga.live), con una mediana usada de $402 (Can I Run Local). El límite es el software: la documentación de GPU de Ollama no menciona Arc por su nombre y la documentación de vLLM describe el soporte de GPU Intel como inicial. Para fine-tuning LoRA elegiríamos una RTX 3060 12GB usada.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Puedo ejecutar un modelo de 70B en una sola GPU por menos de $500?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No a plena velocidad. Incluso la RTX 3090 (24 GB) no puede almacenar 70B Q4 (unos 43 GB) completamente en VRAM. Puedes usar descarga a CPU con llama.cpp para dividir el modelo entre VRAM y RAM del sistema, pero entonces la generación va muy por debajo de la velocidad de un modelo que cabe en la VRAM, lo que hace poco práctico el uso interactivo. Para ejecutar modelos 70B en GPU, necesitas dos tarjetas de 24 GB (2× RTX 3090 con 48 GB en total) o inferencia en la nube.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Los nuevos modelos (RTX 5060 Ti) harán obsoletas estas GPU?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No en este presupuesto: la RTX 5060 Ti 16GB nueva costaba $769.99 en Micro Center el 1 de enero de 2027, precio en tienda (rtx.live). Tiene 16 GB de VRAM y un precio de lista de $429. Si un vendedor fiable la ofrece por menos de $500, merece la pena considerarla.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Cuánto cuesta una RTX 4060 Ti 16GB de segunda mano?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Unos $680: la mediana de 27 ventas en eBay EE. UU. con envío, consultada el 23 de diciembre de 2026 (Can I Run Local). Supera el presupuesto de $500. La muestra es pequeña, así que revisa ventas cerradas (no anuncios activos) y confirma que sea la versión de 16 GB.',
          },
        },
      ],
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Mejores GPU para inferencia LLM por menos de $500 (2026)',
      numberOfItems: 3,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'NVIDIA RTX 3060 12GB (usada)', description: 'Elección editorial — 12 GB VRAM, CUDA, mediana usada de unos $357' },
        { '@type': 'ListItem', position: 2, name: 'Intel Arc B580 12GB', description: 'Tarjeta nueva alternativa de 12 GB por $379.99' },
        { '@type': 'ListItem', position: 3, name: 'AMD Radeon RX 7800 XT 16GB (usada)', description: 'Subida a 16 GB — mediana usada $645' },
      ],
    },
    schema: {
      '@type': 'TechArticle',
      headline: 'Mejor GPU para inferencia LLM por menos de $500 (2026)',
      description: 'La mejor GPU para inferencia LLM por menos de $500: una RTX 3060 12GB usada por unos $357, más Arc B580 12GB y RX 7800 XT 16GB, con la base de cada precio.',
      datePublished: '2026-05-26',
      dateModified: '2026-11-28',
      url: 'https://www.promptquorum.com/es/local-llms/best-gpu-for-llm-inference-under-500',
      inLanguage: 'es',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      proficiencyLevel: 'Intermediate',
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['.article-intro', '.key-takeaways'],
      },
      about: [
        { '@type': 'Thing', name: 'GPU para inferencia LLM' },
        { '@type': 'Thing', name: 'Inteligencia Artificial local' },
        { '@type': 'Thing', name: 'NVIDIA GeForce RTX 3060' },
      ],
      mentions: [
        { '@type': 'SoftwareApplication', name: 'Ollama' },
        { '@type': 'SoftwareApplication', name: 'LM Studio' },
        { '@type': 'SoftwareApplication', name: 'llama.cpp' },
      ],
    },
  },
  ar: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-05-22',
    last_full_refresh: '2026-11-22',
    designSkin: 'hub',
    theme: 'Hardware & Performance',
    title: 'أفضل ⁨GPU⁩ للاستدلال على نماذج ⁨LLM⁩ بأقل من $⁨500⁩ (⁨2026⁩)',
    seoTitle: 'أفضل GPU بأقل من $500 للنماذج المحلية (2026)',
    metaDescription: 'أفضل GPU للاستدلال على نماذج LLM بأقل من $500 هي RTX 3060 12GB مستعملة بنحو $357: ‏12 GB من VRAM وCUDA و31–35 tok/s مع Qwen3 14B. الجديدة من $390.',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: true,
    affiliateLinks: [
      {
        url: 'https://www.amazon.com/s?k=RTX+3060+12GB',
        productName: 'RTX 3060 12GB (مستعملة)',
        productCategory: 'gpu',
        priceRange: 'وسيط $357 مستعملة (أمريكا، ديسمبر 2026)؛ الجديدة من $390',
        label: 'تحقق من سعر RTX 3060 12GB ←',
      },
      {
        url: 'https://www.amazon.com/s?k=Intel+Arc+B580',
        productName: 'Intel Arc B580 12GB',
        productCategory: 'gpu',
        priceRange: '$380 جديدة (سعر المتجر الأمريكي، 1 يناير 2027)',
        label: 'تحقق من سعر Intel Arc B580 12GB ←',
      },
      {
        url: 'https://www.amazon.com/s?k=RX+7800+XT+16GB',
        productName: 'RX 7800 XT 16GB (مستعملة)',
        productCategory: 'gpu',
        priceRange: 'وسيط $645 مستعملة (أمريكا، ديسمبر 2026)',
        label: 'تحقق من سعر RX 7800 XT 16GB ←',
      },
    ],
    publishDate: '2026-05-26',
    leadAnswerBlock: '**أفضل GPU للاستدلال على نماذج LLM بأقل من $500 هي RTX 3060 12GB مستعملة بنحو $357: تشغّل Qwen3 14B بسرعة 31–35 tok/s وQwen3 8B بسرعة 55–61 tok/s. ولمن يشتري جديدة: البطاقة نفسها بدءاً من نحو $390.** نرتّب حسب VRAM ودعم البرمجيات وأدلة الأسعار. السرعات قياسات ناشرين آخرين بتكميم Q4 وسياق 4K ([Hardware Corner](https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/), [ComputingForGeeks](https://computingforgeeks.com/best-gpu-under-500-ai/))، والسياق الأطول أبطأ. سعر المستعملة: وسيط 232 عملية بيع على eBay الأمريكي شاملاً الشحن، بتاريخ 23 ديسمبر 2026 ([Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). سعر الجديدة: داخل متاجر Micro Center في 1 يناير 2027 ([rtx.live](https://rtx.live/gpus/geforce-rtx-3060)). الأسعار بالدولار الأمريكي وقد تختلف في بلدك.',
    quickAnswerTop: {
      question: 'ما أفضل GPU لتشغيل نماذج LLM محليًا بأقل من $500؟',
      answer: '**أفضل اختيار هو RTX 3060 12GB مستعملة بنحو $357.** توفر 12 GB من VRAM مع CUDA، وتشغّل Qwen3 14B بسرعة 31–35 tok/s بتكميم Q4 وسياق 4K ([Hardware Corner](https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/), [ComputingForGeeks](https://computingforgeeks.com/best-gpu-under-500-ai/)). السعر هو وسيط 232 عملية بيع على eBay الأمريكي بتاريخ 23 ديسمبر 2026 ([Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). البطاقة نفسها جديدة تبدأ من نحو $390، وسعر Intel Arc B580 12GB هو $379.99. الأسعار بالدولار الأمريكي وقد تختلف في بلدك.',
      bullets: [
        '**اختيارنا:** RTX 3060 12GB مستعملة — نحو $357، و31–35 tok/s مع Qwen3 14B',
        '**للشراء جديدة:** RTX 3060 12GB من نحو $390؛ Arc B580 12GB بسعر $379.99',
        '**للترقية إلى 16 GB:** ‏RX 7800 XT مستعملة — الوسيط $645',
        '**للترقية إلى 24 GB:** ‏RTX 3090 مستعملة — الوسيط $1,700',
      ],
      updatedDate: '2026-11-28',
    },
    sections: {
      tldr: {
        isTldr: true,
        items: [
          '**أفضل GPU بأقل من $500: ‏RTX 3060 12GB مستعملة بنحو $357، مع 12 GB من VRAM وCUDA و31–35 tok/s مع Qwen3 14B (Q4، سياق 4K)**',
          'جديدة: RTX 3060 12GB من نحو $390، أو Intel Arc B580 12GB بسعر $379.99 (Micro Center، ‏1 يناير 2027)',
          '16 GB: وسيط RX 7800 XT المستعملة $645، وRX 6800 16GB الأقدم نحو $490',
          'RTX 4060 Ti 16GB مستعملة: نحو $680، فوق هذه الميزانية',
          'RTX 3090 مستعملة (24 GB): نحو $1,700',
          'جميع الأسعار أمريكية وأساس كل منها مذكور. السرعات من ناشرين آخرين، ولم تختبر PromptQuorum أداء هذه البطاقات.',
        ],
      },
      rankedList: {
        title: 'أفضل بطاقات GPU للاستدلال على نماذج LLM بأقل من $500 — مصنّفة',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'أفضل GPU للاستدلال المحلي على نماذج LLM بأقل من $500 هي RTX 3060 12GB مستعملة بنحو $357، مع 12 GB من VRAM ودعم CUDA و31–35 tok/s مع Qwen3 14B.',
          },
          {
            type: 'plain-terms',
            text: 'تحدد VRAM في GPU أي نماذج ذكاء اصطناعي يمكنك تشغيلها. بطاقة بسعة 16 GB تشغّل نماذج 14B بتكميم Q4 مع متسع أكبر لسياق أطول. بطاقة بسعة 24 GB (مثل RTX 3090 مستعملة) تشغّل نماذج فئة 30B بتكميم Q4. مع 8 GB خطط لنماذج 7B–8B بتكميم Q4.',
          },
        ],
        rankedItems: [
          {
            rank: 1,
            title: 'RTX 3060 12GB مستعملة — اختيارنا',
            content: 'RTX 3060 12GB المستعملة من NVIDIA GeForce هي اختيارنا التحريري بنحو $357، وهو وسيط 232 عملية بيع على eBay الأمريكي شاملاً الشحن، بتاريخ 23 ديسمبر 2026 ([Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). تشغّل Qwen3 14B بسرعة 31–35 tok/s وQwen3 8B بسرعة 55–61 tok/s بتكميم Q4 وسياق 4K ([Hardware Corner](https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/), [ComputingForGeeks](https://computingforgeeks.com/best-gpu-under-500-ai/)). وعند سياق 32K تراجع نموذج 14B إلى 12.1 tok/s في اختبار ComputingForGeeks. نموذج 14B بتكميم Q4 يتسع في 12 GB، أما 14B بتكميم Q8 فلا. نرى أن CUDA تمنحها أبسط دعم للأدوات بين البطاقات الثلاث، بما في ذلك ضبط LoRA؛ راجع توثيق كل مشروع. ويدرجها [توثيق GPU لدى Ollama](https://docs.ollama.com/gpu) ضمن المدعومة. وبلغ سعرها جديدة $390 لدى Micro Center و$400 لدى Newegg و$460 لدى Amazon في 1 يناير 2027 ([rtx.live](https://rtx.live/gpus/geforce-rtx-3060)). البطاقات المستعملة تحمل مخاطر في الحالة والضمان، فاختبرها خلال مهلة الإرجاع. الأسعار بالدولار الأمريكي وقد تختلف في بلدك.',
            affiliateLinks: [
              { label: 'RTX 3060 12GB على Amazon', url: 'https://www.amazon.com/s?k=RTX+3060+12GB' },
              { label: 'RTX 3060 12GB على Newegg', url: 'https://www.newegg.com/p/pl?d=RTX+3060+12GB' },
            ],
          },
          {
            rank: 2,
            title: 'Intel Arc B580 12GB — بطاقة جديدة بديلة',
            content: 'Intel Arc B580 12GB طريق ثانٍ لبطاقة جديدة: ‏$379.99 لدى Micro Center في 1 يناير 2027، وهو سعر داخل المتجر ([vga.live](https://vga.live/gpus/arc-b580)). ومستعملةً بلغ الوسيط على eBay الأمريكي $402 في 32 عملية بيع، بتاريخ 23 ديسمبر 2026 ([Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). نضعها ثانية بسبب دعم البرمجيات: [توثيق GPU لدى Ollama](https://docs.ollama.com/gpu) لا يذكر بطاقات Arc بالاسم ويصف Vulkan بأنه دعم GPU إضافي، فتأكد من أن أداتك تعمل.',
            affiliateLinks: [
              { label: 'Intel Arc B580 12GB على Amazon', url: 'https://www.amazon.com/s?k=Intel+Arc+B580' },
              { label: 'Intel Arc B580 12GB على Newegg', url: 'https://www.newegg.com/p/pl?d=Intel+Arc+B580' },
            ],
          },
          {
            rank: 3,
            title: 'RX 7800 XT 16GB مستعملة — ترقية إلى 16 GB',
            content: 'توفر AMD Radeon RX 7800 XT المستعملة 16 GB من VRAM لسياق أطول. بلغ الوسيط $645 في 34 عملية بيع على eBay الأمريكي خلال 30 يوماً حتى 31 ديسمبر 2026، دون الشحن (أرقام pcprice.watch في [دليل InsiderLLM لبطاقات GPU المستعملة](https://insiderllm.com/guides/used-gpu-buying-guide-local-ai/))، فتوقّع تجاوز $500. وللبقاء قرب $500 مع 16 GB يضع المصدر نفسه RX 6800 16GB الأقدم عند نحو $490 (32 عملية بيع، دون الشحن). ويدرج [توثيق GPU لدى Ollama](https://docs.ollama.com/gpu) ‏RX 7800 XT على Linux وWindows مع برنامج تشغيل ROCm. تستخدم AMD ‏ROCm بدلاً من CUDA من NVIDIA، فتحقق من دعم كل أداة لبطاقتك، بما في ذلك الضبط الدقيق.',
            affiliateLinks: [
              { label: 'RX 7800 XT 16GB على Amazon', url: 'https://www.amazon.com/s?k=RX+7800+XT+16GB' },
              { label: 'RX 7800 XT 16GB على Newegg', url: 'https://www.newegg.com/p/pl?d=RX+7800+XT+16GB' },
            ],
          },
        ],
      },
      benchmarkTable: {
        title: 'مقارنة GPU — أدلة السعر والسعة',
        content: 'يعرض الجدول VRAM والسعر وسعة النموذج؛ ولم تختبر PromptQuorum أداء هذه البطاقات. أسعار RTX 3060 وArc B580 المستعملة هي وسيط المبيعات من [Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)، أما رقم RX 7800 XT فوسيط من pcprice.watch دون الشحن نقله [InsiderLLM](https://insiderllm.com/guides/used-gpu-buying-guide-local-ai/)، لذا فالمقارنة ليست متطابقة تماماً. أسعار الجديدة أسعار متاجر في 1 يناير 2027 ([rtx.live](https://rtx.live/gpus/geforce-rtx-3060)، [vga.live](https://vga.live/gpus/arc-b580)). فوق $500: ‏RTX 3090 مستعملة (الوسيط $1,700)، وRTX 4060 Ti 16GB مستعملة (الوسيط $680)، وRTX 5060 Ti 16GB جديدة ($769.99 لدى Micro Center، [rtx.live](https://rtx.live/gpus/geforce-rtx-5060-ti-16gb))، وRTX 4070 مستعملة (من $649.99 سعر عرض لإعادة البيع في 10–11 ديسمبر، [BuySellRAM](https://www.buysellram.com/blog/nvidia-consumer-gpu-market-update/)). الأسعار بالدولار الأمريكي وقد تختلف في بلدك.',
        columns: ['GPU', 'VRAM', 'السعر النموذجي', 'أقصى نموذج'],
        rows: [
          { GPU: 'RTX 3060 12GB (مستعملة) ★', VRAM: '12 GB', 'السعر النموذجي': '$357 مستعملة / $390 جديدة', 'أقصى نموذج': '14B (Q4)' },
          { GPU: 'Intel Arc B580 12GB', VRAM: '12 GB', 'السعر النموذجي': '$380 جديدة / $402 مستعملة', 'أقصى نموذج': '14B (Q4)' },
          { GPU: 'RX 7800 XT 16GB (مستعملة)', VRAM: '16 GB', 'السعر النموذجي': '$645 مستعملة', 'أقصى نموذج': '14B (Q4، سياق أوسع)' },
        ],
      },
      methodology: {
        title: 'كيف اخترنا هذه البطاقات',
        content: 'معايير الاختيار: 12 GB من VRAM على الأقل، وطريقة موثقة أو مُبلّغ عنها لتشغيل النماذج المحلية، وسعر عند $500 أو قريب منه. الترتيب اختيار تحريري يستند إلى VRAM ودعم البرمجيات وأدلة الأسعار؛ ولم تختبر PromptQuorum أداء البطاقات. جميع الأسعار أمريكية. وسيط مبيعات المستعملة: [Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a) (eBay الأمريكي، شامل الشحن، 23 ديسمبر 2026) وأرقام pcprice.watch في [دليل InsiderLLM لبطاقات GPU المستعملة](https://insiderllm.com/guides/used-gpu-buying-guide-local-ai/) (دون الشحن، حتى 31 ديسمبر 2026). أسعار الجديدة في المتاجر في 1 يناير 2027: ‏[rtx.live](https://rtx.live/gpus/geforce-rtx-3060) و[vga.live](https://vga.live/gpus/arc-b580). السرعات: [Hardware Corner](https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/), [ComputingForGeeks](https://computingforgeeks.com/best-gpu-under-500-ai/) (Q4). تربط تقارير السوق ارتفاعات 2026 بنقص الذاكرة ([متتبع InsiderLLM](https://insiderllm.com/guides/nvidia-gpu-prices-rising/)).',
      },
      vramGuide: {
        title: 'متطلبات VRAM حسب حجم النموذج',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'متطلبات VRAM: نموذج 7B يحتاج ~4–5 GB (Q4) أو ~7–8 GB (Q8)؛ نموذج 14B يحتاج ~9–10 GB (Q4) أو ~16 GB (Q8)؛ نموذج 30B يحتاج ~18–20 GB (Q4)؛ نموذج 70B يحتاج ~43 GB (Q4).',
          },
          {
            type: 'plain-terms',
            text: 'فكّر في VRAM كذاكرة RAM لنماذج الذكاء الاصطناعي. يجب أن يناسب النموذج بالكامل في VRAM لاستدلال سريع. إذا فاض إلى RAM النظام (يُسمى "offloading")، تنخفض السرعة عادةً بشكل حاد، وغالباً بعامل كبير، بحسب مقدار ما يفيض. تكميم Q4 يقلّص الحجم بنحو 40–50% مقارنة بـ Q8 بتكلفة صغيرة في الجودة.',
          },
        ],
        items: [
          'نموذج 7B بتكميم Q4: ~4.5 GB VRAM — أي GPU في هذه القائمة تتعامل معه بسهولة',
          'نموذج 7B بتكميم Q8: ~7.5 GB VRAM — يناسب كل بطاقات GPU هنا',
          'نموذج 13B بتكميم Q4: [نحو 7.4 GB في Ollama](https://ollama.com/library/llama2:13b) — يناسب كل بطاقات GPU في هذه القائمة',
          'نموذج 14B بتكميم Q8: [يذكر Ollama أن حجم Qwen3 14B هو 16 GB](https://ollama.com/library/qwen3/tags)، ومع السياق يحتاج إلى أكثر من 16 GB، لذا لا تستوعبه أي من البطاقات الثلاث بالكامل في VRAM',
          'نموذج 30B بتكميم Q4: ~19 GB VRAM — يتطلب 24 GB (RTX 3090 مستعملة)',
          'نموذج 70B بتكميم Q4: [نحو 43 GB في Ollama](https://ollama.com/library/llama3.3:70b) — يتطلب بطاقتي GPU أو تفريغاً إلى CPU',
        ],
      },
      decisionMatrix: {
        title: 'أي GPU يجب أن تشتري؟',
        content: 'استخدم دليل القرار هذا وفقاً لحالة استخدامك الرئيسية:',
        items: [
          '**CUDA ضمن الميزانية** ← RTX 3060 12GB مستعملة بنحو $357، أو جديدة من نحو $390.',
          '**خيار ثانٍ لبطاقة جديدة** ← Intel Arc B580 12GB بسعر $379.99 إن كانت أداتك تدعمها.',
          '**تحتاج 16 GB** ← RX 7800 XT مستعملة (الوسيط $645)، أو RX 6800 16GB الأقدم بنحو $490 دون الشحن.',
          '**تحتاج نماذج 30B؟** ← بطاقة بسعة 24 GB مثل RTX 3090 المستعملة، الوسيط $1,700.',
          '**مستخدم Windows** ← في رأينا، RTX 3060 12GB المستعملة مع CUDA هي الطريق الأبسط.',
          '**هل تحتاج إلى أكثر من 12 GB لاختبار؟** بدلًا من توسيع الميزانية، يمكنك [استئجار بطاقة 24 GB مقابل بضعة دولارات](/ar/power-local-llm/best-cloud-gpu-providers) ومعرفة ما إذا كانت النماذج الأكبر تستحق ذلك.',
        ],
      },
      softwareCompat: {
        title: 'توافق البرمجيات حسب GPU',
        content: 'يتغير الدعم بسرعة، فراجع وثائق كل مشروع. تدرج [وثائق GPU الخاصة بـ Ollama](https://docs.ollama.com/gpu) بطاقتي RTX 3060 وRX 7800 XT ولا تذكر بطاقات Arc بالاسم.',
        columns: ['GPU', 'Ollama', 'LM Studio', 'vLLM', 'Text Gen WebUI', 'Fine-Tuning CUDA'],
        rows: [
          { GPU: 'RTX 3060 12GB', Ollama: '✅', 'LM Studio': '✅', vLLM: '✅', 'Text Gen WebUI': '✅', 'Fine-Tuning CUDA': '✅' },
          { GPU: 'Intel Arc B580 12GB', Ollama: '⚠️ Vulkan', 'LM Studio': '⚠️ راجع الوثائق', vLLM: '⚠️ جزئي', 'Text Gen WebUI': '⚠️ راجع الوثائق', 'Fine-Tuning CUDA': '❌' },
          { GPU: 'RX 7800 XT 16GB', Ollama: '✅ (ROCm)', 'LM Studio': '⚠️ راجع الوثائق', vLLM: '⚠️ راجع الوثائق', 'Text Gen WebUI': '⚠️ راجع الوثائق', 'Fine-Tuning CUDA': '❌' },
        ],
      },
      powerAndCooling: {
        title: 'استهلاك الطاقة ومتطلبات النظام',
        content: 'يحدد استهلاك GPU أي مزود طاقة وصندوق تحتاج. تحقق من قدرة مزود الطاقة والموصلات التي توصي بها الشركة المصنّعة لطرازك بالتحديد.',
        items: [
          'RTX 3060 12GB: 170 W؛ [تذكر NVIDIA](https://www.nvidia.com/en-us/geforce/graphics-cards/30-series/rtx-3060-3060ti/) قدرة نظام 550 W وموصلاً واحداً بثمانية سنون، وقد تختلف بطاقات الشركات الشريكة',
          'Intel Arc B580 12GB: 190 W؛ [تذكر Intel](https://www.intel.com/content/www/us/en/products/sku/241598/intel-arc-b580-graphics/specifications.html) مزود طاقة بحد أدنى 600 W وموصلاً واحداً بثمانية سنون، وقد تختلف بطاقات الشركات الشريكة',
          'RX 7800 XT 16GB: 263 W؛ [تذكر AMD](https://www.amd.com/en/products/graphics/desktops/radeon/7000-series/amd-radeon-rx-7800-xt.html) مزود طاقة بحد أدنى 700 W وموصلين بثمانية سنون، وقد تختلف بطاقات الشركات الشريكة',
        ],
      },
      faq: {
        id: 'faq',
        faqs: [
          {
            q: 'هل 8 GB من VRAM كافية لتشغيل نماذج LLM محلياً؟',
            a: 'تكفي 8 GB لنماذج 7B و8B بتكميم Q4، لكنها لا تكفي لاستيعاب نموذج 14B بالكامل في VRAM. يبلغ حجم نموذج 14B بتكميم Q4 نحو 9.3 GB في Ollama، لذا يعمل جزء منه على CPU وتنخفض السرعة عادةً بشكل حاد، بحسب مقدار ما يفيض. للاستخدام المحلي لنماذج LLM نقترح 12 GB حداً أدنى عملياً و16 GB لمتسع أكبر.',
          },
          {
            q: 'هل لا يزال بإمكاني شراء RTX 3090 مستعملة بأقل من $500 في 2026؟',
            a: 'لا. RTX 3090 المستعملة أعلى بكثير من هذه الميزانية: بلغ الوسيط $1,700 في 199 عملية بيع على eBay الأمريكي شاملاً الشحن، بتاريخ 23 ديسمبر 2026 ([Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). بأقل من $500 اختيارنا RTX 3060 12GB مستعملة. ما يبقي 3090 جذابة هو 24 GB من VRAM: فهي طريق CUDA إلى نماذج فئة 30B التي تحتاج نحو 18–20 GB بتكميم Q4. وتوفر RX 7900 XTX المستعملة 24 GB أيضاً بوسيط $1,275 في 49 عملية بيع ضمن الفحص نفسه، لكنها لا تدعم CUDA. الأسعار بالدولار الأمريكي وقد تختلف في بلدك.',
          },
          {
            q: 'هل تعمل AMD لتشغيل نماذج LLM محلياً؟',
            a: 'نعم، مع تحفظات. يدرج [توثيق GPU لدى Ollama](https://docs.ollama.com/gpu) ‏RX 7800 XT على Linux وWindows مع برنامج تشغيل ROCm. تستخدم AMD ‏ROCm بدلاً من CUDA من NVIDIA، فتحقق من دعم كل أداة لبطاقتك، بما في ذلك الضبط الدقيق. بلغ وسيط RX 7800 XT المستعملة $645 (34 عملية بيع حتى 31 ديسمبر 2026، pcprice.watch عبر [InsiderLLM](https://insiderllm.com/guides/used-gpu-buying-guide-local-ai/))، وهو فوق $500. للضبط الدقيق أو لإعداد أقل نختار RTX 3060 12GB مستعملة.',
          },
          {
            q: 'ماذا عن بطاقات Intel Arc للذكاء الاصطناعي؟',
            a: 'Arc B580 خيار بسعة 12 GB بسعر $379.99 جديدة لدى Micro Center (‏1 يناير 2027، [vga.live](https://vga.live/gpus/arc-b580))، بوسيط $402 للمستعملة ([Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). القيد هو البرمجيات: [توثيق GPU لدى Ollama](https://docs.ollama.com/gpu) لا يذكر Arc بالاسم، ويصف [توثيق vLLM](https://docs.vllm.ai/en/latest/getting_started/installation/gpu/) دعم بطاقات Intel بأنه أولي. لضبط LoRA نختار RTX 3060 12GB مستعملة.',
          },
          {
            q: 'هل يمكنني تشغيل نموذج 70B على بطاقة GPU واحدة بأقل من $500؟',
            a: 'ليس بكامل السرعة. حتى RTX 3090 (24 GB) لا تستطيع تخزين 70B Q4 (نحو 43 GB) بالكامل في VRAM. يمكنك استخدام التفريغ إلى CPU مع llama.cpp لتقسيم النموذج بين VRAM وRAM النظام، لكن التوليد حينها يجري بسرعة أقل بكثير من نموذج يتسع في VRAM، ما يجعل الاستخدام التفاعلي غير عملي. لتشغيل نماذج 70B على GPU، تحتاج إلى بطاقتين بسعة 24 GB (2× RTX 3090 بسعة 48 GB إجمالاً) أو استدلال سحابي.',
          },
          {
            q: 'هل ستجعل البطاقات الجديدة (RTX 5060 Ti) هذه البطاقات قديمة؟',
            a: 'ليس ضمن هذه الميزانية: بلغ سعر RTX 5060 Ti 16GB الجديدة $769.99 لدى Micro Center في 1 يناير 2027، وهو سعر داخل المتجر ([rtx.live](https://rtx.live/gpus/geforce-rtx-5060-ti-16gb)). فيها 16 GB من VRAM وسعرها الرسمي $429. وإذا عرضها بائع موثوق بأقل من $500 فهي جديرة بالنظر.',
          },
          {
            q: 'كم يكلّف RTX 4060 Ti 16GB مستعملة؟',
            a: 'نحو $680: وسيط 27 عملية بيع على eBay الأمريكي شاملاً الشحن، بتاريخ 23 ديسمبر 2026 ([Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). وهو فوق ميزانية $500. العينة صغيرة، فراجع المبيعات المكتملة (لا العروض النشطة) وتأكد أنها نسخة 16 GB.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'مزيد من القراءة',
        items: [
          '[أفضل وحدات معالجة الرسومات للنماذج اللغوية المحلية](/ar/local-llms/best-gpus-for-local-llms) -- أفضل وحدات معالجة الرسومات للنماذج اللغوية المحلية',
          '[أفضل وحدات معالجة الرسومات الاقتصادية للنماذج اللغوية المحلية](/ar/local-llms/best-budget-gpus-local-llm) -- أفضل وحدات معالجة الرسومات الاقتصادية',
          '[كم تحتاج من VRAM للنماذج اللغوية المحلية؟](/ar/local-llms/how-much-vram-local-llm) -- كم تحتاج من VRAM؟',
          '[حاسبة VRAM للنماذج اللغوية المحلية](/ar/local-llms/vram-calculator-local-llm) -- حاسبة VRAM للنماذج اللغوية المحلية',
          '[شراء وحدات معالجة الرسومات المستعملة للنماذج اللغوية المحلية](/ar/local-llms/used-gpus-for-local-llms) -- شراء وحدات معالجة الرسومات المستعملة',
          '[استئجار بطاقة 24 GB مقابل بضعة دولارات](/ar/power-local-llm/best-cloud-gpu-providers) -- مقارنة بين مزوّدي تأجير GPU لتجربة بطاقة أكبر قبل الشراء.',
        ],
      },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'ar',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'هل 8 GB من VRAM كافية لتشغيل نماذج LLM محلياً؟',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'تكفي 8 GB لنماذج 7B و8B بتكميم Q4، لكنها لا تكفي لاستيعاب نموذج 14B بالكامل في VRAM. يبلغ حجم نموذج 14B بتكميم Q4 نحو 9.3 GB في Ollama، لذا يعمل جزء منه على CPU وتنخفض السرعة عادةً بشكل حاد، بحسب مقدار ما يفيض. للاستخدام المحلي لنماذج LLM نقترح 12 GB حداً أدنى عملياً و16 GB لمتسع أكبر.',
          },
        },
        {
          '@type': 'Question',
          name: 'هل لا يزال بإمكاني شراء RTX 3090 مستعملة بأقل من $500 في 2026؟',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'لا. RTX 3090 المستعملة أعلى بكثير من هذه الميزانية: بلغ الوسيط $1,700 في 199 عملية بيع على eBay الأمريكي شاملاً الشحن، بتاريخ 23 ديسمبر 2026 (Can I Run Local). بأقل من $500 اختيارنا RTX 3060 12GB مستعملة. ما يبقي 3090 جذابة هو 24 GB من VRAM: فهي طريق CUDA إلى نماذج فئة 30B التي تحتاج نحو 18–20 GB بتكميم Q4. وتوفر RX 7900 XTX المستعملة 24 GB أيضاً بوسيط $1,275 في 49 عملية بيع ضمن الفحص نفسه، لكنها لا تدعم CUDA. الأسعار بالدولار الأمريكي وقد تختلف في بلدك.',
          },
        },
        {
          '@type': 'Question',
          name: 'هل تعمل AMD لتشغيل نماذج LLM محلياً؟',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'نعم، مع تحفظات. يدرج توثيق GPU لدى Ollama ‏RX 7800 XT على Linux وWindows مع برنامج تشغيل ROCm. تستخدم AMD ‏ROCm بدلاً من CUDA من NVIDIA، فتحقق من دعم كل أداة لبطاقتك، بما في ذلك الضبط الدقيق. بلغ وسيط RX 7800 XT المستعملة $645 (34 عملية بيع حتى 31 ديسمبر 2026، pcprice.watch عبر InsiderLLM)، وهو فوق $500. للضبط الدقيق أو لإعداد أقل نختار RTX 3060 12GB مستعملة.',
          },
        },
        {
          '@type': 'Question',
          name: 'ماذا عن بطاقات Intel Arc للذكاء الاصطناعي؟',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Arc B580 خيار بسعة 12 GB بسعر $379.99 جديدة لدى Micro Center (‏1 يناير 2027، vga.live)، بوسيط $402 للمستعملة (Can I Run Local). القيد هو البرمجيات: توثيق GPU لدى Ollama لا يذكر Arc بالاسم، ويصف توثيق vLLM دعم بطاقات Intel بأنه أولي. لضبط LoRA نختار RTX 3060 12GB مستعملة.',
          },
        },
        {
          '@type': 'Question',
          name: 'هل يمكنني تشغيل نموذج 70B على بطاقة GPU واحدة بأقل من $500؟',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'ليس بكامل السرعة. حتى RTX 3090 (24 GB) لا تستطيع تخزين 70B Q4 (نحو 43 GB) بالكامل في VRAM. يمكنك استخدام التفريغ إلى CPU مع llama.cpp لتقسيم النموذج بين VRAM وRAM النظام، لكن التوليد حينها يجري بسرعة أقل بكثير من نموذج يتسع في VRAM، ما يجعل الاستخدام التفاعلي غير عملي. لتشغيل نماذج 70B على GPU، تحتاج إلى بطاقتين بسعة 24 GB (2× RTX 3090 بسعة 48 GB إجمالاً) أو استدلال سحابي.',
          },
        },
        {
          '@type': 'Question',
          name: 'هل ستجعل البطاقات الجديدة (RTX 5060 Ti) هذه البطاقات قديمة؟',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'ليس ضمن هذه الميزانية: بلغ سعر RTX 5060 Ti 16GB الجديدة $769.99 لدى Micro Center في 1 يناير 2027، وهو سعر داخل المتجر (rtx.live). فيها 16 GB من VRAM وسعرها الرسمي $429. وإذا عرضها بائع موثوق بأقل من $500 فهي جديرة بالنظر.',
          },
        },
        {
          '@type': 'Question',
          name: 'كم يكلّف RTX 4060 Ti 16GB مستعملة؟',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'نحو $680: وسيط 27 عملية بيع على eBay الأمريكي شاملاً الشحن، بتاريخ 23 ديسمبر 2026 (Can I Run Local). وهو فوق ميزانية $500. العينة صغيرة، فراجع المبيعات المكتملة (لا العروض النشطة) وتأكد أنها نسخة 16 GB.',
          },
        },
      ],
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      inLanguage: 'ar',
      name: 'أفضل بطاقات GPU للاستدلال على نماذج LLM بأقل من $500 (2026)',
      numberOfItems: 3,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'NVIDIA RTX 3060 12GB (مستعملة)', description: 'اختيار تحريري — 12 GB من VRAM وCUDA، وسيط المستعملة نحو $357' },
        { '@type': 'ListItem', position: 2, name: 'Intel Arc B580 12GB', description: 'بطاقة جديدة بديلة بسعة 12 GB بسعر $379.99' },
        { '@type': 'ListItem', position: 3, name: 'AMD Radeon RX 7800 XT 16GB (مستعملة)', description: 'ترقية إلى 16 GB — وسيط المستعملة $645' },
      ],
    },
    schema: {
      '@type': 'TechArticle',
      headline: 'أفضل GPU للاستدلال على نماذج LLM بأقل من $500 (2026)',
      description: 'أفضل GPU للاستدلال على نماذج LLM بأقل من $500: ‏RTX 3060 12GB مستعملة بنحو $357، مع Arc B580 وRX 7800 XT وأساس كل سعر.',
      datePublished: '2026-05-26',
      dateModified: '2026-11-28',
      url: 'https://www.promptquorum.com/ar/local-llms/best-gpu-for-llm-inference-under-500',
      inLanguage: 'ar',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      proficiencyLevel: 'Intermediate',
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['.article-intro', '.key-takeaways'],
      },
      about: [
        { '@type': 'Thing', name: 'GPU للاستدلال على نماذج LLM' },
        { '@type': 'Thing', name: 'الذكاء الاصطناعي المحلي' },
        { '@type': 'Thing', name: 'NVIDIA GeForce RTX 3060' },
      ],
      mentions: [
        { '@type': 'SoftwareApplication', name: 'Ollama' },
        { '@type': 'SoftwareApplication', name: 'LM Studio' },
        { '@type': 'SoftwareApplication', name: 'llama.cpp' },
      ],
    },
  },
  pt: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-05-22',
    last_full_refresh: '2026-11-22',
    designSkin: 'hub',
    theme: 'Hardware & Performance',
    title: 'Melhor GPU para inferência de LLM por menos de US$ 500 (2026)',
    seoTitle: 'Melhor GPU até US$ 500 para LLMs locais (2026): RTX 3060',
    metaDescription: 'A melhor GPU para inferência de LLM até US$ 500 é uma RTX 3060 12GB usada por cerca de US$ 357: 12 GB de VRAM, CUDA e 31–35 tok/s no Qwen3 14B.',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: true,
    affiliateLinks: [
      {
        url: 'https://www.amazon.com/s?k=RTX+3060+12GB',
        productName: 'RTX 3060 12GB (usada)',
        productCategory: 'gpu',
        priceRange: 'mediana US$ 357 usada (EUA, dez. 2026); nova a partir de US$ 390',
        label: 'Ver preço da RTX 3060 12GB →',
      },
      {
        url: 'https://www.amazon.com/s?k=Intel+Arc+B580',
        productName: 'Intel Arc B580 12GB',
        productCategory: 'gpu',
        priceRange: 'US$ 380 nova (preço de loja nos EUA, 1 jan. 2027)',
        label: 'Ver preço da Intel Arc B580 12GB →',
      },
      {
        url: 'https://www.amazon.com/s?k=RX+7800+XT+16GB',
        productName: 'RX 7800 XT 16GB (usada)',
        productCategory: 'gpu',
        priceRange: 'mediana US$ 645 usada (EUA, dez. 2026)',
        label: 'Ver preço da RX 7800 XT 16GB →',
      },
    ],
    publishDate: '2026-05-26',
    leadAnswerBlock: '**A melhor GPU para inferência de LLM até US$ 500 é uma RTX 3060 12GB usada por cerca de US$ 357: ela roda o Qwen3 14B a 31–35 tok/s e o Qwen3 8B a 55–61 tok/s. Para comprar nova, escolha a mesma placa, a partir de cerca de US$ 390.** Classificamos por VRAM, suporte de software e evidência de preço. As velocidades são medições de outros veículos em Q4 com contexto de 4K ([Hardware Corner](https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/), [ComputingForGeeks](https://computingforgeeks.com/best-gpu-under-500-ai/)); contextos maiores são mais lentos. Preço usado: mediana de 232 vendas no eBay dos EUA com frete, consultada em 23 de dezembro de 2026 ([Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). Preço novo: em loja física da Micro Center em 1º de janeiro de 2027 ([rtx.live](https://rtx.live/gpus/geforce-rtx-3060)). No Brasil os preços podem variar (impostos de importação e câmbio).',
    quickAnswerTop: {
      question: 'Qual é a melhor GPU para rodar LLMs localmente por menos de US$ 500?',
      answer: '**A melhor escolha é uma RTX 3060 12GB usada por cerca de US$ 357.** Ela traz 12 GB de VRAM com CUDA e roda o Qwen3 14B a 31–35 tok/s em Q4 com contexto de 4K ([Hardware Corner](https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/), [ComputingForGeeks](https://computingforgeeks.com/best-gpu-under-500-ai/)). O preço é a mediana de 232 vendas no eBay dos EUA, consultada em 23 de dezembro de 2026 ([Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). Nova, a mesma placa parte de cerca de US$ 390, e a Intel Arc B580 12GB custa US$ 379,99. No Brasil os preços podem variar.',
      bullets: [
        '**Nossa escolha:** RTX 3060 12GB usada — cerca de US$ 357, 31–35 tok/s no Qwen3 14B',
        '**Comprando nova:** RTX 3060 12GB a partir de cerca de US$ 390; Arc B580 12GB US$ 379,99',
        '**Subir para 16 GB:** RX 7800 XT usada — mediana US$ 645',
        '**Subir para 24 GB:** RTX 3090 usada — mediana US$ 1.700',
      ],
      updatedDate: '2026-11-28',
    },
    sections: {
      tldr: {
        isTldr: true,
        items: [
          '**Melhor GPU até US$ 500: uma RTX 3060 12GB usada por cerca de US$ 357, com 12 GB de VRAM, CUDA e 31–35 tok/s no Qwen3 14B (Q4, contexto 4K)**',
          'Nova: RTX 3060 12GB a partir de cerca de US$ 390, ou Intel Arc B580 12GB por US$ 379,99 (Micro Center, 1º de janeiro de 2027)',
          '16 GB: a RX 7800 XT usada tem mediana de US$ 645; a antiga RX 6800 16GB fica em cerca de US$ 490',
          'RTX 4060 Ti 16GB usada: cerca de US$ 680, acima deste orçamento',
          'RTX 3090 usada (24 GB): cerca de US$ 1.700',
          'Todos os preços são dos EUA e a base de cada um é informada. As velocidades são de outros veículos; a PromptQuorum não fez benchmark destas placas.',
        ],
      },
      rankedList: {
        title: 'Melhores GPUs para inferência de LLM por menos de US$ 500 — Classificadas',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'A melhor GPU para inferência de LLM local até US$ 500 é uma RTX 3060 12GB usada por cerca de US$ 357, com 12 GB de VRAM, CUDA e 31–35 tok/s no Qwen3 14B.',
          },
          {
            type: 'plain-terms',
            text: 'A VRAM da GPU determina quais modelos de IA você consegue rodar. Uma GPU de 16 GB roda modelos 14B em Q4 com mais folga para contextos longos. Uma GPU de 24 GB (como uma RTX 3090 de segunda mão) roda modelos da classe 30B em Q4. Com 8 GB, conte com modelos 7B–8B em Q4.',
          },
        ],
        rankedItems: [
          {
            rank: 1,
            title: 'RTX 3060 12GB usada — Nossa escolha',
            content: 'A NVIDIA GeForce RTX 3060 12GB usada é a nossa escolha editorial por cerca de US$ 357, a mediana de 232 vendas no eBay dos EUA com frete, consultada em 23 de dezembro de 2026 ([Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). Ela roda o Qwen3 14B a 31–35 tok/s e o Qwen3 8B a 55–61 tok/s em Q4 com contexto de 4K ([Hardware Corner](https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/), [ComputingForGeeks](https://computingforgeeks.com/best-gpu-under-500-ai/)). Com contexto de 32K, o modelo 14B caiu para 12,1 tok/s no teste do ComputingForGeeks. Um modelo 14B em Q4 cabe nos seus 12 GB; um 14B em Q8 não. Na nossa visão, o CUDA lhe dá o suporte de ferramentas mais simples das três placas, inclusive para fine-tuning LoRA; confira a documentação de cada projeto. A [documentação de GPU do Ollama](https://docs.ollama.com/gpu) a lista como compatível. Nova, custava US$ 390 na Micro Center, US$ 400 na Newegg e US$ 460 na Amazon em 1º de janeiro de 2027 ([rtx.live](https://rtx.live/gpus/geforce-rtx-3060)). Placas usadas têm risco de estado e garantia, então teste dentro do prazo de devolução. No Brasil os preços podem variar.',
            affiliateLinks: [
              { label: 'RTX 3060 12GB na Amazon', url: 'https://www.amazon.com/s?k=RTX+3060+12GB' },
              { label: 'RTX 3060 12GB na Newegg', url: 'https://www.newegg.com/p/pl?d=RTX+3060+12GB' },
            ],
          },
          {
            rank: 2,
            title: 'Intel Arc B580 12GB — Placa nova alternativa',
            content: 'A Intel Arc B580 12GB é um segundo caminho com placa nova: US$ 379,99 na Micro Center em 1º de janeiro de 2027, preço de loja ([vga.live](https://vga.live/gpus/arc-b580)). Usada, a mediana no eBay dos EUA foi de US$ 402 em 32 vendas, consultada em 23 de dezembro de 2026 ([Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). Ela fica em segundo pelo suporte de software: a [documentação de GPU do Ollama](https://docs.ollama.com/gpu) não cita as Arc pelo nome e descreve o Vulkan como suporte adicional de GPU, então confirme que a sua ferramenta funciona.',
            affiliateLinks: [
              { label: 'Intel Arc B580 12GB na Amazon', url: 'https://www.amazon.com/s?k=Intel+Arc+B580' },
              { label: 'Intel Arc B580 12GB na Newegg', url: 'https://www.newegg.com/p/pl?d=Intel+Arc+B580' },
            ],
          },
          {
            rank: 3,
            title: 'RX 7800 XT 16GB usada — Subir para 16 GB',
            content: 'Uma AMD Radeon RX 7800 XT usada oferece 16 GB de VRAM para contextos mais longos. A mediana foi de US$ 645 em 34 vendas no eBay dos EUA nos 30 dias até 31 de dezembro de 2026, sem frete (números do pcprice.watch no [guia de GPUs usadas da InsiderLLM](https://insiderllm.com/guides/used-gpu-buying-guide-local-ai/)), então conte com passar de US$ 500. Para ficar perto de US$ 500 com 16 GB, a mesma fonte coloca a antiga RX 6800 16GB em cerca de US$ 490 (32 vendas, sem frete). A [documentação de GPU do Ollama](https://docs.ollama.com/gpu) lista a RX 7800 XT para Linux e Windows com driver ROCm. A AMD usa ROCm em vez do CUDA da NVIDIA, então confirme que cada ferramenta, inclusive para fine-tuning, aceita a sua placa.',
            affiliateLinks: [
              { label: 'RX 7800 XT 16GB na Amazon', url: 'https://www.amazon.com/s?k=RX+7800+XT+16GB' },
              { label: 'RX 7800 XT 16GB na Newegg', url: 'https://www.newegg.com/p/pl?d=RX+7800+XT+16GB' },
            ],
          },
        ],
      },
      benchmarkTable: {
        title: 'Comparação de GPUs — Dados de preço e capacidade',
        content: 'A tabela mostra VRAM, preço e capacidade de modelo; a PromptQuorum não fez benchmark destas placas. Os preços usados da RTX 3060 e da Arc B580 são medianas de venda do [Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a); o da RX 7800 XT é uma mediana do pcprice.watch sem frete, citada pela [InsiderLLM](https://insiderllm.com/guides/used-gpu-buying-guide-local-ai/), portanto não é totalmente comparável. Os preços novos são de loja em 1º de janeiro de 2027 ([rtx.live](https://rtx.live/gpus/geforce-rtx-3060), [vga.live](https://vga.live/gpus/arc-b580)). Acima de US$ 500: RTX 3090 usada (mediana US$ 1.700), RTX 4060 Ti 16GB usada (mediana US$ 680), RTX 5060 Ti 16GB nova (US$ 769,99 na Micro Center, [rtx.live](https://rtx.live/gpus/geforce-rtx-5060-ti-16gb)) e RTX 4070 usada (a partir de US$ 649,99 em anúncios de revenda, 10–11 de dezembro, [BuySellRAM](https://www.buysellram.com/blog/nvidia-consumer-gpu-market-update/)). No Brasil os preços podem variar.',
        columns: ['GPU', 'VRAM', 'Preço típico', 'Modelo máximo'],
        rows: [
          { GPU: 'RTX 3060 12GB (usada) ★', VRAM: '12 GB', 'Preço típico': 'US$ 357 usada / US$ 390 nova', 'Modelo máximo': '14B (Q4)' },
          { GPU: 'Intel Arc B580 12GB', VRAM: '12 GB', 'Preço típico': 'US$ 380 nova / US$ 402 usada', 'Modelo máximo': '14B (Q4)' },
          { GPU: 'RX 7800 XT 16GB (usada)', VRAM: '16 GB', 'Preço típico': 'US$ 645 usada', 'Modelo máximo': '14B (Q4, mais contexto)' },
        ],
      },
      methodology: {
        title: 'Como selecionamos estas GPUs',
        content: 'Seleção: pelo menos 12 GB de VRAM, uma forma documentada ou relatada de rodar modelos locais e preço de US$ 500 ou próximo. A ordem é uma escolha editorial baseada em VRAM, suporte de software e evidência de preço; a PromptQuorum não fez benchmark das placas. Todos os preços são dos EUA. Medianas de venda de usadas: [Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a) (eBay EUA, frete incluído, 23 de dezembro de 2026) e números do pcprice.watch no [guia de GPUs usadas da InsiderLLM](https://insiderllm.com/guides/used-gpu-buying-guide-local-ai/) (sem frete, até 31 de dezembro de 2026). Preços novos de loja em 1º de janeiro de 2027: [rtx.live](https://rtx.live/gpus/geforce-rtx-3060) e [vga.live](https://vga.live/gpus/arc-b580). Velocidades: [Hardware Corner](https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/), [ComputingForGeeks](https://computingforgeeks.com/best-gpu-under-500-ai/) (Q4). Relatos de mercado ligam as altas de 2026 à falta de memória ([tracker da InsiderLLM](https://insiderllm.com/guides/nvidia-gpu-prices-rising/)).',
      },
      vramGuide: {
        title: 'Requisitos de VRAM por tamanho de modelo',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Requisitos de VRAM: o modelo 7B precisa de ~4–5 GB (Q4) ou ~7–8 GB (Q8); o modelo 14B precisa de ~9–10 GB (Q4) ou ~16 GB (Q8); o modelo 30B precisa de ~18–20 GB (Q4); o modelo 70B precisa de ~43 GB (Q4).',
          },
          {
            type: 'plain-terms',
            text: 'Pense na VRAM como a RAM para os modelos de IA. O modelo precisa caber inteiramente na VRAM para uma inferência rápida. Se transbordar para a RAM do sistema (chamado de "offloading"), a velocidade normalmente cai de forma acentuada, muitas vezes por um fator grande, dependendo de quanto transborda. A quantização Q4 reduz o tamanho em cerca de 40–50% em relação ao Q8, com um pequeno custo em qualidade.',
          },
        ],
        items: [
          'Modelo 7B em Q4: ~4,5 GB de VRAM — qualquer GPU desta lista dá conta facilmente',
          'Modelo 7B em Q8: ~7,5 GB de VRAM — cabe em todas as GPUs aqui',
          'Modelo 13B em Q4: [cerca de 7,4 GB no Ollama](https://ollama.com/library/llama2:13b) — cabe em todas as GPUs desta lista',
          'Modelo 14B em Q8: o [Ollama lista o Qwen3 14B](https://ollama.com/library/qwen3/tags) com 16 GB; com o contexto, precisa de mais de 16 GB, então nenhuma das três placas o mantém inteiro na VRAM',
          'Modelo 30B em Q4: ~19 GB de VRAM — requer 24 GB (RTX 3090 de segunda mão)',
          'Modelo 70B em Q4: [cerca de 43 GB no Ollama](https://ollama.com/library/llama3.3:70b) — exige duas GPUs ou offload para CPU',
        ],
      },
      decisionMatrix: {
        title: 'Qual GPU você deve comprar?',
        content: 'Use este guia de decisão conforme seu caso de uso principal:',
        items: [
          '**CUDA dentro do orçamento** → RTX 3060 12GB usada por cerca de US$ 357, ou nova a partir de cerca de US$ 390.',
          '**Segunda opção nova** → Intel Arc B580 12GB por US$ 379,99, se a sua ferramenta aceitar.',
          '**Precisa de 16 GB** → RX 7800 XT usada (mediana US$ 645), ou a antiga RX 6800 16GB por cerca de US$ 490 sem frete.',
          '**Precisa de modelos 30B?** → Uma placa de 24 GB como a RTX 3090 usada, mediana US$ 1.700.',
          '**Usuário de Windows** → Na nossa avaliação, a RTX 3060 12GB usada com CUDA é o caminho mais simples.',
          '**Precisa de mais de 12 GB para um teste?** Em vez de esticar o orçamento, você pode [alugar uma placa de 24 GB por poucos dólares](/pt/power-local-llm/best-cloud-gpu-providers) e ver se os modelos maiores valem a pena.',
        ],
      },
      softwareCompat: {
        title: 'Compatibilidade de software por GPU',
        content: 'O suporte muda rápido, então confira a documentação de cada projeto. A [documentação de GPU do Ollama](https://docs.ollama.com/gpu) lista a RTX 3060 e a RX 7800 XT e não cita placas Arc pelo nome.',
        columns: ['GPU', 'Ollama', 'LM Studio', 'vLLM', 'Text Gen WebUI', 'Fine-Tuning CUDA'],
        rows: [
          { GPU: 'RTX 3060 12GB', Ollama: '✅', 'LM Studio': '✅', vLLM: '✅', 'Text Gen WebUI': '✅', 'Fine-Tuning CUDA': '✅' },
          { GPU: 'Intel Arc B580 12GB', Ollama: '⚠️ Vulkan', 'LM Studio': '⚠️ ver docs', vLLM: '⚠️ parcial', 'Text Gen WebUI': '⚠️ ver docs', 'Fine-Tuning CUDA': '❌' },
          { GPU: 'RX 7800 XT 16GB', Ollama: '✅ (ROCm)', 'LM Studio': '⚠️ ver docs', vLLM: '⚠️ ver docs', 'Text Gen WebUI': '⚠️ ver docs', 'Fine-Tuning CUDA': '❌' },
        ],
      },
      powerAndCooling: {
        title: 'Consumo de energia e requisitos do sistema',
        content: 'O consumo da GPU determina qual fonte de alimentação e gabinete você precisa. Confira a potência de fonte e os conectores recomendados pelo fabricante para o seu modelo exato.',
        items: [
          'RTX 3060 12GB: 170 W; a [NVIDIA indica](https://www.nvidia.com/en-us/geforce/graphics-cards/30-series/rtx-3060-3060ti/) fonte de sistema de 550 W e um conector de 8 pinos; placas de parceiras podem variar',
          'Intel Arc B580 12GB: 190 W; a [Intel indica](https://www.intel.com/content/www/us/en/products/sku/241598/intel-arc-b580-graphics/specifications.html) fonte de no mínimo 600 W e um conector de 8 pinos; placas de parceiras podem variar',
          'RX 7800 XT 16GB: 263 W; a [AMD indica](https://www.amd.com/en/products/graphics/desktops/radeon/7000-series/amd-radeon-rx-7800-xt.html) fonte de pelo menos 700 W e dois conectores de 8 pinos; placas de parceiras podem variar',
        ],
      },
      faq: {
        id: 'faq',
        faqs: [
          {
            q: '8 GB de VRAM são suficientes para rodar LLMs localmente?',
            a: '8 GB bastam para modelos 7B e 8B em Q4, mas não para manter um modelo 14B inteiro na VRAM. Um 14B em Q4 ocupa cerca de 9,3 GB no Ollama, então parte dele roda na CPU e a velocidade normalmente cai de forma acentuada, dependendo de quanto transborda. Para usar LLMs localmente, sugerimos 12 GB como mínimo prático e 16 GB para ter mais folga.',
          },
          {
            q: 'Ainda posso comprar uma RTX 3090 de segunda mão por menos de US$ 500 em 2026?',
            a: 'Não. A RTX 3090 usada fica bem acima desse valor: a mediana foi de US$ 1.700 em 199 vendas no eBay dos EUA com frete, consultada em 23 de dezembro de 2026 ([Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). Até US$ 500, nossa escolha é uma RTX 3060 12GB usada. Os 24 GB de VRAM mantêm a 3090 atraente: é um caminho CUDA para modelos da classe 30B, que pedem cerca de 18–20 GB em Q4. Uma RX 7900 XTX usada também tem 24 GB, com mediana de US$ 1.275 em 49 vendas da mesma consulta; ela não tem CUDA. No Brasil os preços podem variar.',
          },
          {
            q: 'A AMD funciona para rodar LLMs localmente?',
            a: 'Sim, com ressalvas. A [documentação de GPU do Ollama](https://docs.ollama.com/gpu) lista a RX 7800 XT para Linux e Windows com driver ROCm. A AMD usa ROCm em vez do CUDA da NVIDIA, então confirme que cada ferramenta, inclusive para fine-tuning, aceita a sua placa. A RX 7800 XT usada teve mediana de US$ 645 (34 vendas até 31 de dezembro de 2026, pcprice.watch via [InsiderLLM](https://insiderllm.com/guides/used-gpu-buying-guide-local-ai/)), acima de US$ 500. Para fine-tuning ou menos configuração, escolheríamos uma RTX 3060 12GB usada.',
          },
          {
            q: 'E as GPUs Intel Arc para IA?',
            a: 'A Arc B580 é uma opção de 12 GB por US$ 379,99 nova na Micro Center (1º de janeiro de 2027, [vga.live](https://vga.live/gpus/arc-b580)), com mediana usada de US$ 402 ([Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). O limite é o software: a [documentação de GPU do Ollama](https://docs.ollama.com/gpu) não cita a Arc pelo nome e a [documentação do vLLM](https://docs.vllm.ai/en/latest/getting_started/installation/gpu/) descreve o suporte a GPUs Intel como inicial. Para fine-tuning LoRA, escolheríamos uma RTX 3060 12GB usada.',
          },
          {
            q: 'Posso rodar um modelo 70B em uma única GPU por menos de US$ 500?',
            a: 'Não em velocidade plena. Mesmo a RTX 3090 (24 GB) não consegue armazenar 70B Q4 (cerca de 43 GB) inteiramente na VRAM. Você pode usar offload para CPU com o llama.cpp para dividir o modelo entre VRAM e RAM do sistema, mas a geração fica muito abaixo da velocidade de um modelo que cabe na VRAM, o que torna o uso interativo impraticável. Para rodar modelos 70B em GPU, você precisa de duas placas de 24 GB (2× RTX 3090 com 48 GB no total) ou inferência na nuvem.',
          },
          {
            q: 'As novas placas (RTX 5060 Ti) vão tornar essas GPUs obsoletas?',
            a: 'Não neste orçamento: a RTX 5060 Ti 16GB nova custava US$ 769,99 na Micro Center em 1º de janeiro de 2027, preço de loja ([rtx.live](https://rtx.live/gpus/geforce-rtx-5060-ti-16gb)). Ela tem 16 GB de VRAM e preço de lista de US$ 429. Se um vendedor confiável oferecer uma abaixo de US$ 500, vale considerar.',
          },
          {
            q: 'Quanto custa uma RTX 4060 Ti 16GB usada?',
            a: 'Cerca de US$ 680: a mediana de 27 vendas no eBay dos EUA com frete, consultada em 23 de dezembro de 2026 ([Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). Está acima do orçamento de US$ 500. A amostra é pequena, então confira vendas concluídas (não anúncios ativos) e se é a versão de 16 GB.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Melhores GPUs para LLMs locais](/pt/local-llms/best-gpus-for-local-llms) -- melhores GPUs para LLMs locais',
          '[Melhores GPUs econômicas para LLMs locais](/pt/local-llms/best-budget-gpus-local-llm) -- melhores GPUs econômicas para LLMs locais',
          '[Quanta VRAM você precisa para LLMs locais?](/pt/local-llms/how-much-vram-local-llm) -- quanta VRAM você precisa?',
          '[Calculadora de VRAM para LLMs locais](/pt/local-llms/vram-calculator-local-llm) -- calculadora de VRAM para LLMs locais',
          '[Comprar GPUs usadas para LLMs locais](/pt/local-llms/used-gpus-for-local-llms) -- comprar GPUs usadas para LLMs locais',
          '[Alugar uma placa de 24 GB por poucos dólares](/pt/power-local-llm/best-cloud-gpu-providers) -- Provedores de aluguel de GPU comparados, para testar uma placa maior antes de comprar.',
        ],
      },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: '8 GB de VRAM são suficientes para rodar LLMs localmente?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '8 GB bastam para modelos 7B e 8B em Q4, mas não para manter um modelo 14B inteiro na VRAM. Um 14B em Q4 ocupa cerca de 9,3 GB no Ollama, então parte dele roda na CPU e a velocidade normalmente cai de forma acentuada, dependendo de quanto transborda. Para usar LLMs localmente, sugerimos 12 GB como mínimo prático e 16 GB para ter mais folga.',
          },
        },
        {
          '@type': 'Question',
          name: 'Ainda posso comprar uma RTX 3090 de segunda mão por menos de US$ 500 em 2026?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Não. A RTX 3090 usada fica bem acima desse valor: a mediana foi de US$ 1.700 em 199 vendas no eBay dos EUA com frete, consultada em 23 de dezembro de 2026 (Can I Run Local). Até US$ 500, nossa escolha é uma RTX 3060 12GB usada. Os 24 GB de VRAM mantêm a 3090 atraente: é um caminho CUDA para modelos da classe 30B, que pedem cerca de 18–20 GB em Q4. Uma RX 7900 XTX usada também tem 24 GB, com mediana de US$ 1.275 em 49 vendas da mesma consulta; ela não tem CUDA. No Brasil os preços podem variar.',
          },
        },
        {
          '@type': 'Question',
          name: 'A AMD funciona para rodar LLMs localmente?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Sim, com ressalvas. A documentação de GPU do Ollama lista a RX 7800 XT para Linux e Windows com driver ROCm. A AMD usa ROCm em vez do CUDA da NVIDIA, então confirme que cada ferramenta, inclusive para fine-tuning, aceita a sua placa. A RX 7800 XT usada teve mediana de US$ 645 (34 vendas até 31 de dezembro de 2026, pcprice.watch via InsiderLLM), acima de US$ 500. Para fine-tuning ou menos configuração, escolheríamos uma RTX 3060 12GB usada.',
          },
        },
        {
          '@type': 'Question',
          name: 'E as GPUs Intel Arc para IA?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'A Arc B580 é uma opção de 12 GB por US$ 379,99 nova na Micro Center (1º de janeiro de 2027, vga.live), com mediana usada de US$ 402 (Can I Run Local). O limite é o software: a documentação de GPU do Ollama não cita a Arc pelo nome e a documentação do vLLM descreve o suporte a GPUs Intel como inicial. Para fine-tuning LoRA, escolheríamos uma RTX 3060 12GB usada.',
          },
        },
        {
          '@type': 'Question',
          name: 'Posso rodar um modelo 70B em uma única GPU por menos de US$ 500?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Não em velocidade plena. Mesmo a RTX 3090 (24 GB) não consegue armazenar 70B Q4 (cerca de 43 GB) inteiramente na VRAM. Você pode usar offload para CPU com o llama.cpp para dividir o modelo entre VRAM e RAM do sistema, mas a geração fica muito abaixo da velocidade de um modelo que cabe na VRAM, o que torna o uso interativo impraticável. Para rodar modelos 70B em GPU, você precisa de duas placas de 24 GB (2× RTX 3090 com 48 GB no total) ou inferência na nuvem.',
          },
        },
        {
          '@type': 'Question',
          name: 'As novas placas (RTX 5060 Ti) vão tornar essas GPUs obsoletas?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Não neste orçamento: a RTX 5060 Ti 16GB nova custava US$ 769,99 na Micro Center em 1º de janeiro de 2027, preço de loja (rtx.live). Ela tem 16 GB de VRAM e preço de lista de US$ 429. Se um vendedor confiável oferecer uma abaixo de US$ 500, vale considerar.',
          },
        },
        {
          '@type': 'Question',
          name: 'Quanto custa uma RTX 4060 Ti 16GB usada?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Cerca de US$ 680: a mediana de 27 vendas no eBay dos EUA com frete, consultada em 23 de dezembro de 2026 (Can I Run Local). Está acima do orçamento de US$ 500. A amostra é pequena, então confira vendas concluídas (não anúncios ativos) e se é a versão de 16 GB.',
          },
        },
      ],
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Melhores GPUs para inferência de LLM por menos de US$ 500 (2026)',
      numberOfItems: 3,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'NVIDIA RTX 3060 12GB (usada)', description: 'Escolha editorial — 12 GB de VRAM, CUDA, mediana usada de cerca de US$ 357' },
        { '@type': 'ListItem', position: 2, name: 'Intel Arc B580 12GB', description: 'Placa nova alternativa de 12 GB por US$ 379,99' },
        { '@type': 'ListItem', position: 3, name: 'AMD Radeon RX 7800 XT 16GB (usada)', description: 'Subida para 16 GB — mediana usada de US$ 645' },
      ],
    },
    schema: {
      '@type': 'TechArticle',
      headline: 'Melhor GPU para inferência de LLM por menos de US$ 500 (2026)',
      description: 'A melhor GPU para inferência de LLM até US$ 500: uma RTX 3060 12GB usada por cerca de US$ 357, além da Arc B580 e da RX 7800 XT, com a base de cada preço.',
      datePublished: '2026-05-26',
      dateModified: '2026-11-28',
      url: 'https://www.promptquorum.com/pt/local-llms/best-gpu-for-llm-inference-under-500',
      inLanguage: 'pt-BR',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      proficiencyLevel: 'Intermediate',
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['.article-intro', '.key-takeaways'],
      },
      about: [
        { '@type': 'Thing', name: 'GPU para inferência de LLM' },
        { '@type': 'Thing', name: 'Inteligência Artificial local' },
        { '@type': 'Thing', name: 'NVIDIA GeForce RTX 3060' },
      ],
      mentions: [
        { '@type': 'SoftwareApplication', name: 'Ollama' },
        { '@type': 'SoftwareApplication', name: 'LM Studio' },
        { '@type': 'SoftwareApplication', name: 'llama.cpp' },
      ],
    },
  },
  de: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-05-22',
    last_full_refresh: '2026-11-22',
    designSkin: 'hub',
    theme: 'Hardware & Performance',
    title: 'Beste GPU für LLM-Inferenz unter 500 $ (2026)',
    seoTitle: 'Beste GPU unter 500 $ für lokale LLMs (2026): RTX 3060',
    metaDescription: 'Die beste GPU unter 500 $ für LLM-Inferenz ist eine gebrauchte RTX 3060 12GB für rund 357 $: 12 GB VRAM, CUDA, Qwen3 14B mit 31–35 Tok/s. Neu ab 390 $.',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: true,
    affiliateLinks: [
      {
        url: 'https://www.amazon.com/s?k=RTX+3060+12GB',
        productName: 'RTX 3060 12GB (gebraucht)',
        productCategory: 'gpu',
        priceRange: 'Median 357 $ gebraucht (USA, Dez. 2026); neu ab 390 $',
        label: 'Preis der RTX 3060 12GB ansehen →',
      },
      {
        url: 'https://www.amazon.com/s?k=Intel+Arc+B580',
        productName: 'Intel Arc B580 12GB',
        productCategory: 'gpu',
        priceRange: '380 $ neu (US-Filialpreis, 1. Jan. 2027)',
        label: 'Preis der Intel Arc B580 12GB ansehen →',
      },
      {
        url: 'https://www.amazon.com/s?k=RX+7800+XT+16GB',
        productName: 'RX 7800 XT 16GB (gebraucht)',
        productCategory: 'gpu',
        priceRange: 'Median 645 $ gebraucht (USA, Dez. 2026)',
        label: 'Preis der RX 7800 XT 16GB ansehen →',
      },
    ],
    publishDate: '2026-05-26',
    leadAnswerBlock: '**Die beste GPU für LLM-Inferenz unter 500 $ ist eine gebrauchte RTX 3060 12GB für rund 357 $: Sie schafft Qwen3 14B mit 31–35 Tok/s und Qwen3 8B mit 55–61 Tok/s. Wer neu kauft, nimmt dieselbe Karte ab etwa 390 $.** Wir bewerten nach VRAM, Softwareunterstützung und Preisbelegen. Die Tempowerte sind Messungen anderer Anbieter in Q4 bei 4K Kontext ([Hardware Corner](https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/), [ComputingForGeeks](https://computingforgeeks.com/best-gpu-under-500-ai/)); mit längerem Kontext sinkt das Tempo. Gebrauchtpreis: Median aus 232 Verkäufen auf eBay US inklusive Versand, Stand 23. Dezember 2026 ([Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). Neupreis: Filialpreis bei Micro Center am 1. Januar 2027 ([rtx.live](https://rtx.live/gpus/geforce-rtx-3060)). Preise in US-Dollar; in Deutschland können sie abweichen.',
    quickAnswerTop: {
      question: 'Welche GPU ist am besten für lokale KI-Modelle unter 500 $?',
      answer: '**Die beste Wahl ist eine gebrauchte RTX 3060 12GB für rund 357 $.** Sie bietet 12 GB VRAM mit CUDA und schafft Qwen3 14B mit 31–35 Tok/s in Q4 bei 4K Kontext ([Hardware Corner](https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/), [ComputingForGeeks](https://computingforgeeks.com/best-gpu-under-500-ai/)). Der Preis ist der Median aus 232 Verkäufen auf eBay US, Stand 23. Dezember 2026 ([Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). Neu gibt es dieselbe Karte ab etwa 390 $, den Intel Arc B580 12GB für 379,99 $. Preise in US-Dollar; in Deutschland können sie abweichen.',
      bullets: [
        '**Unsere Wahl:** RTX 3060 12GB gebraucht — rund 357 $, 31–35 Tok/s mit Qwen3 14B',
        '**Neukauf:** RTX 3060 12GB ab etwa 390 $; Arc B580 12GB 379,99 $',
        '**Mehr VRAM (16 GB):** RX 7800 XT gebraucht — Median 645 $',
        '**Mehr VRAM (24 GB):** RTX 3090 gebraucht — Median 1.700 $',
      ],
      updatedDate: '2026-11-28',
    },
    sections: {
      tldr: {
        isTldr: true,
        items: [
          '**Beste GPU unter 500 $: eine gebrauchte RTX 3060 12GB für rund 357 $, mit 12 GB VRAM, CUDA und 31–35 Tok/s mit Qwen3 14B (Q4, 4K Kontext)**',
          'Neukauf: RTX 3060 12GB ab etwa 390 $ oder Intel Arc B580 12GB für 379,99 $ (Micro Center, 1. Januar 2027)',
          '16 GB: RX 7800 XT gebraucht im Median 645 $; die ältere RX 6800 16GB rund 490 $',
          'RTX 4060 Ti 16GB gebraucht: rund 680 $, über diesem Budget',
          'RTX 3090 gebraucht (24 GB): rund 1.700 $',
          'Alle Preise sind US-Preise, die Basis ist jeweils genannt. Die Tempowerte stammen von anderen Anbietern; PromptQuorum hat diese Karten nicht gebenchmarkt.',
        ],
      },
      rankedList: {
        title: 'Beste GPUs für LLM-Inferenz unter 500 $ — Rangfolge',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Die beste GPU für lokale LLM-Inferenz unter 500 $ ist eine gebrauchte RTX 3060 12GB für rund 357 $, mit 12 GB VRAM, CUDA und 31–35 Tok/s mit Qwen3 14B.',
          },
          {
            type: 'plain-terms',
            text: 'VRAM bestimmt, welche KI-Modelle du lokal ausführen kannst. 16 GB reichen für 14B-Modelle in Q4 mit mehr Platz für längeren Kontext. 24 GB (gebrauchte RTX 3090) ermöglichen 30B-Modelle. Mit 8 GB solltest du mit 7B- bis 8B-Modellen in Q4 planen.',
          },
        ],
        rankedItems: [
          {
            rank: 1,
            title: 'RTX 3060 12GB gebraucht — Unsere Wahl',
            content: 'Die gebrauchte NVIDIA GeForce RTX 3060 12GB ist unsere redaktionelle Wahl für rund 357 $, der Median aus 232 Verkäufen auf eBay US inklusive Versand, Stand 23. Dezember 2026 ([Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). Sie schafft Qwen3 14B mit 31–35 Tok/s und Qwen3 8B mit 55–61 Tok/s in Q4 bei 4K Kontext ([Hardware Corner](https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/), [ComputingForGeeks](https://computingforgeeks.com/best-gpu-under-500-ai/)). Bei 32K Kontext fiel das 14B-Modell im Test von ComputingForGeeks auf 12,1 Tok/s. Ein 14B-Modell in Q4 passt in ihre 12 GB, ein 14B in Q8 nicht. Aus unserer Sicht hat sie dank CUDA die unkomplizierteste Werkzeugunterstützung der drei Karten, auch für LoRA-Fine-Tuning; prüfen Sie die Dokumentation des jeweiligen Projekts. Die [Ollama-GPU-Dokumentation](https://docs.ollama.com/gpu) führt sie als unterstützt. Neu kostete sie am 1. Januar 2027 390 $ bei Micro Center, 400 $ bei Newegg und 460 $ bei Amazon ([rtx.live](https://rtx.live/gpus/geforce-rtx-3060)). Gebrauchte Karten bergen Zustands- und Garantierisiken, also innerhalb der Rückgabefrist testen. Preise in US-Dollar; die Preise in Deutschland können abweichen.',
            affiliateLinks: [{ label: 'RTX 3060 12GB bei Amazon.de', url: 'https://www.amazon.de/s?k=RTX+3060+12GB' }],
          },
          {
            rank: 2,
            title: 'Intel Arc B580 12GB — Alternative Neukarte',
            content: 'Der Intel Arc B580 12GB ist ein zweiter Weg zur Neukarte: 379,99 $ bei Micro Center am 1. Januar 2027, ein Filialpreis ([vga.live](https://vga.live/gpus/arc-b580)). Gebraucht lag der Median auf eBay US bei 402 $ aus 32 Verkäufen, Stand 23. Dezember 2026 ([Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). Wegen der Softwareunterstützung steht er auf Platz 2: Die [Ollama-GPU-Dokumentation](https://docs.ollama.com/gpu) nennt keine Arc-Karten namentlich und beschreibt Vulkan als zusätzliche GPU-Unterstützung. Prüfen Sie daher, ob Ihr Tool läuft.',
            affiliateLinks: [{ label: 'Intel Arc B580 12GB bei Amazon.de', url: 'https://www.amazon.de/s?k=Intel+Arc+B580' }],
          },
          {
            rank: 3,
            title: 'RX 7800 XT 16GB gebraucht — Aufstieg auf 16 GB',
            content: 'Eine gebrauchte AMD Radeon RX 7800 XT bietet 16 GB VRAM für längeren Kontext. Der Median lag bei 645 $ aus 34 Verkäufen auf eBay US in den 30 Tagen bis 31. Dezember 2026, ohne Porto (Zahlen von pcprice.watch im [InsiderLLM-Ratgeber zu Gebraucht-GPUs](https://insiderllm.com/guides/used-gpu-buying-guide-local-ai/)); planen Sie also mehr als 500 $ ein. Wer mit 16 GB nahe 500 $ bleiben will: Dieselbe Quelle nennt für die ältere RX 6800 16GB rund 490 $ (32 Verkäufe, ohne Porto). Die [Ollama-GPU-Dokumentation](https://docs.ollama.com/gpu) führt die RX 7800 XT für Linux und Windows mit ROCm-Treiber. AMD nutzt ROCm statt CUDA von NVIDIA; prüfen Sie daher, ob jedes geplante Tool, auch fürs Fine-Tuning, Ihre Karte unterstützt.',
            affiliateLinks: [{ label: 'RX 7800 XT 16GB bei Amazon.de', url: 'https://www.amazon.de/s?k=RX+7800+XT+16GB' }],
          },
        ],
      },
      benchmarkTable: {
        title: 'GPU-Vergleich — Preisbelege und Kapazität',
        content: 'Die Tabelle zeigt VRAM, Preis und Modellkapazität; PromptQuorum hat diese Karten nicht gebenchmarkt. Die Gebrauchtpreise zu RTX 3060 und Arc B580 sind Verkaufsmediane von [Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a); der Wert zur RX 7800 XT ist ein Median von pcprice.watch ohne Porto, zitiert bei [InsiderLLM](https://insiderllm.com/guides/used-gpu-buying-guide-local-ai/), also nicht ganz eins zu eins vergleichbar. Neupreise sind Filialpreise vom 1. Januar 2027 ([rtx.live](https://rtx.live/gpus/geforce-rtx-3060), [vga.live](https://vga.live/gpus/arc-b580)). Über 500 $ liegen: gebrauchte RTX 3090 (Median 1.700 $), gebrauchte RTX 4060 Ti 16GB (Median 680 $), neue RTX 5060 Ti 16GB (769,99 $ bei Micro Center, [rtx.live](https://rtx.live/gpus/geforce-rtx-5060-ti-16gb)) und gebrauchte RTX 4070 (ab 649,99 $ Angebotspreis im Wiederverkauf, 10.–11. Dezember, [BuySellRAM](https://www.buysellram.com/blog/nvidia-consumer-gpu-market-update/)). Preise in US-Dollar; in Deutschland können sie abweichen.',
        columns: ['GPU', 'VRAM', 'Typischer Preis', 'Max. Modell'],
        rows: [
          { GPU: 'RTX 3060 12GB (gebraucht) ★', VRAM: '12 GB', 'Typischer Preis': '357 $ gebraucht / 390 $ neu', 'Max. Modell': '14B (Q4)' },
          { GPU: 'Intel Arc B580 12GB', VRAM: '12 GB', 'Typischer Preis': '380 $ neu / 402 $ gebraucht', 'Max. Modell': '14B (Q4)' },
          { GPU: 'RX 7800 XT 16GB (gebraucht)', VRAM: '16 GB', 'Typischer Preis': '645 $ gebraucht', 'Max. Modell': '14B (Q4, mehr Kontext)' },
        ],
      },
      methodology: {
        title: 'Wie wir diese GPUs ausgewählt haben',
        content: 'Auswahl: mindestens 12 GB VRAM, ein dokumentierter oder berichteter Weg für lokale Modelle und ein Preis bei oder nahe 500 $. Die Reihenfolge ist eine redaktionelle Wahl nach VRAM, Softwareunterstützung und Preisbelegen; PromptQuorum hat die Karten nicht gebenchmarkt. Alle Preise sind US-Preise. Verkaufsmediane gebraucht: [Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a) (eBay US, inklusive Versand, Stand 23. Dezember 2026) und Zahlen von pcprice.watch im [InsiderLLM-Ratgeber zu Gebraucht-GPUs](https://insiderllm.com/guides/used-gpu-buying-guide-local-ai/) (ohne Porto, bis 31. Dezember 2026). Neu-Filialpreise vom 1. Januar 2027: [rtx.live](https://rtx.live/gpus/geforce-rtx-3060) und [vga.live](https://vga.live/gpus/arc-b580). Tempo: [Hardware Corner](https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/), [ComputingForGeeks](https://computingforgeeks.com/best-gpu-under-500-ai/) (Q4). Marktberichte bringen die Preissteigerungen 2026 mit Speicherknappheit in Verbindung ([InsiderLLM-Tracker](https://insiderllm.com/guides/nvidia-gpu-prices-rising/)).',
      },
      vramGuide: {
        title: 'VRAM-Anforderungen nach Modellgröße',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'VRAM-Anforderungen: 7B-Modell benötigt ~4–5 GB (Q4) oder ~7–8 GB (Q8); 14B-Modell benötigt ~9–10 GB (Q4) oder ~16 GB (Q8); 30B-Modell benötigt ~18–20 GB (Q4); 70B-Modell benötigt ~43 GB (Q4).',
          },
          {
            type: 'plain-terms',
            text: 'VRAM funktioniert wie RAM für KI-Modelle. Das Modell muss vollständig in den VRAM passen, um schnell zu laufen. Fließt es in den System-RAM über ("Offloading"), sinkt die Geschwindigkeit typischerweise stark, oft um ein Vielfaches, je nachdem, wie viel überläuft. Q4-Quantisierung verkleinert die Größe gegenüber Q8 um rund 40–50 % bei kleinem Qualitätsverlust.',
          },
        ],
        items: [
          '7B-Modell mit Q4: ~4,5 GB VRAM — jede GPU auf dieser Liste bewältigt das mühelos',
          '7B-Modell mit Q8: ~7,5 GB VRAM — passt auf alle GPUs hier',
          '13B-Modell mit Q4: [rund 7,4 GB bei Ollama](https://ollama.com/library/llama2:13b) — passt auf alle GPUs dieser Liste',
          '14B-Modell mit Q8: [Ollama nennt für Qwen3 14B](https://ollama.com/library/qwen3/tags) 16 GB — mit Kontext sind mehr als 16 GB nötig, sodass keine der drei Karten es vollständig im VRAM hält',
          '30B-Modell mit Q4: ~19 GB VRAM — braucht für komfortables Arbeiten eine 24-GB-Karte, etwa eine gebrauchte RTX 3090',
          '70B-Modell mit Q4: [rund 43 GB bei Ollama](https://ollama.com/library/llama3.3:70b) — erfordert zwei GPUs oder CPU-Offloading',
        ],
      },
      decisionMatrix: {
        title: 'Welche GPU solltest du kaufen?',
        content: 'Nutze diesen Entscheidungsleitfaden je nach Haupteinsatzzweck:',
        items: [
          '**CUDA im Budget** → RTX 3060 12GB gebraucht für rund 357 $ oder neu ab etwa 390 $.',
          '**Zweite Neukarten-Option** → Intel Arc B580 12GB für 379,99 $, wenn Ihr Tool ihn unterstützt.',
          '**16 GB nötig** → gebrauchte RX 7800 XT (Median 645 $) oder die ältere RX 6800 16GB für rund 490 $ ohne Porto.',
          '**30B-Modell-Fähigkeit gewünscht?** → Eine 24-GB-Karte wie die gebrauchte RTX 3090, Median 1.700 $.',
          '**Windows-Nutzer** → Aus unserer Sicht ist die gebrauchte RTX 3060 12GB mit CUDA der einfachere Weg.',
          '**Mehr als 12 GB für einen Test nötig?** Statt das Budget zu sprengen, lässt sich [eine 24-GB-Karte für wenige Dollar mieten](/de/power-local-llm/best-cloud-gpu-providers), um zu prüfen, ob sich die größeren Modelle lohnen.',
        ],
      },
      softwareCompat: {
        title: 'Software-Kompatibilität nach GPU',
        content: 'Die Unterstützung ändert sich schnell, daher die Dokumentation des jeweiligen Projekts prüfen. Die [Ollama-GPU-Dokumentation](https://docs.ollama.com/gpu) führt RTX 3060 und RX 7800 XT und nennt keine Arc-Karten namentlich.',
        columns: ['GPU', 'Ollama', 'LM Studio', 'vLLM', 'Text Gen WebUI', 'CUDA-Fine-Tuning'],
        rows: [
          { GPU: 'RTX 3060 12GB', Ollama: '✅', 'LM Studio': '✅', vLLM: '✅', 'Text Gen WebUI': '✅', 'CUDA-Fine-Tuning': '✅' },
          { GPU: 'Intel Arc B580 12GB', Ollama: '⚠️ Vulkan', 'LM Studio': '⚠️ Doku prüfen', vLLM: '⚠️ teilweise', 'Text Gen WebUI': '⚠️ Doku prüfen', 'CUDA-Fine-Tuning': '❌' },
          { GPU: 'RX 7800 XT 16GB', Ollama: '✅ (ROCm)', 'LM Studio': '⚠️ Doku prüfen', vLLM: '⚠️ Doku prüfen', 'Text Gen WebUI': '⚠️ Doku prüfen', 'CUDA-Fine-Tuning': '❌' },
        ],
      },
      powerAndCooling: {
        title: 'Stromverbrauch und Systemanforderungen',
        content: 'Der Stromverbrauch der GPU bestimmt, welches Netzteil und Gehäuse nötig sind. Empfohlene Netzteilleistung und Anschlüsse laut Hersteller für das genaue Modell prüfen.',
        items: [
          'RTX 3060 12GB: 170 W; [NVIDIA nennt](https://www.nvidia.com/en-us/geforce/graphics-cards/30-series/rtx-3060-3060ti/) 550 W Systemleistung und einen 8-Pin-Anschluss; Partnerkarten können abweichen',
          'Intel Arc B580 12GB: 190 W; [Intel nennt](https://www.intel.com/content/www/us/en/products/sku/241598/intel-arc-b580-graphics/specifications.html) ein Netzteil mit mindestens 600 W und einen 8-Pin-Anschluss; Partnerkarten können abweichen',
          'RX 7800 XT 16GB: 263 W; [AMD nennt](https://www.amd.com/en/products/graphics/desktops/radeon/7000-series/amd-radeon-rx-7800-xt.html) mindestens ein 700-W-Netzteil und zwei 8-Pin-Anschlüsse; Partnerkarten können abweichen',
        ],
      },
      faq: {
        id: 'faq',
        faqs: [
          {
            q: 'Reichen 8 GB VRAM für lokale KI-Modelle?',
            a: '8 GB reichen für 7B- und 8B-Modelle in Q4, aber nicht, um ein 14B-Modell vollständig im VRAM zu halten. Ein 14B-Modell in Q4 belegt bei Ollama rund 9,3 GB, ein Teil läuft also auf der CPU, und die Geschwindigkeit sinkt typischerweise stark, je nachdem, wie viel überläuft. Für lokale LLMs empfehlen wir 12 GB als praktisches Minimum und 16 GB für mehr Spielraum.',
          },
          {
            q: 'Kann ich AMD GPUs für lokale KI verwenden?',
            a: 'Ja, mit Einschränkungen. Die [Ollama-GPU-Dokumentation](https://docs.ollama.com/gpu) führt die RX 7800 XT für Linux und Windows mit ROCm-Treiber. AMD nutzt ROCm statt CUDA von NVIDIA; prüfen Sie daher, ob jedes geplante Tool, auch fürs Fine-Tuning, Ihre Karte unterstützt. Gebrauchte RX 7800 XT lagen im Median bei 645 $ (34 Verkäufe bis 31. Dezember 2026, pcprice.watch via [InsiderLLM](https://insiderllm.com/guides/used-gpu-buying-guide-local-ai/)), also über 500 $. Für Fine-Tuning oder weniger Einrichtung würden wir eine gebrauchte RTX 3060 12GB wählen.',
          },
          {
            q: 'Kann ich eine gebrauchte RTX 3090 noch für unter 500 $ kaufen?',
            a: 'Nein. Gebrauchte RTX 3090 liegen deutlich über diesem Budget: Der Median betrug 1.700 $ aus 199 Verkäufen auf eBay US inklusive Versand, Stand 23. Dezember 2026 ([Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). Unter 500 $ ist unsere Wahl eine gebrauchte RTX 3060 12GB. Die 24 GB VRAM machen die 3090 weiterhin interessant: Sie ist ein CUDA-Weg zu Modellen der 30B-Klasse, die in Q4 etwa 18–20 GB brauchen. Auch eine gebrauchte RX 7900 XTX hat 24 GB, mit 1.275 $ Median aus 49 Verkäufen derselben Erhebung; sie hat kein CUDA. Preise in US-Dollar; in Deutschland können sie abweichen.',
          },
          {
            q: 'Was ist mit Intel-Arc-GPUs für KI?',
            a: 'Der Arc B580 ist eine 12-GB-Option für 379,99 $ neu bei Micro Center (1. Januar 2027, [vga.live](https://vga.live/gpus/arc-b580)), gebraucht im Median 402 $ ([Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). Die Grenze ist die Software: Die [Ollama-GPU-Dokumentation](https://docs.ollama.com/gpu) nennt Arc nicht namentlich, und die [vLLM-Dokumentation](https://docs.vllm.ai/en/latest/getting_started/installation/gpu/) beschreibt die Unterstützung für Intel-GPUs als anfänglich. Für LoRA-Fine-Tuning würden wir eine gebrauchte RTX 3060 12GB wählen.',
          },
          {
            q: 'Kann ich ein 70B-Modell auf einer einzigen GPU unter 500 $ ausführen?',
            a: 'Nicht mit voller Geschwindigkeit. Selbst die RTX 3090 (24 GB) kann 70B Q4 (rund 43 GB) nicht vollständig im VRAM unterbringen. Mit CPU-Offloading über llama.cpp lässt sich das Modell zwischen GPU-VRAM und System-RAM aufteilen, aber die Erzeugung läuft dann weit unter der Geschwindigkeit eines Modells, das ins VRAM passt, was interaktive Nutzung unpraktisch macht. Für 70B-Modelle auf GPUs brauchst du zwei 24-GB-Karten (2× RTX 3090 mit insgesamt 48 GB) oder Cloud-Inferenz.',
          },
          {
            q: 'Machen neuere GPUs (RTX 5060 Ti) diese Karten überflüssig?',
            a: 'Nicht in diesem Budget: Die neue RTX 5060 Ti 16GB kostete am 1. Januar 2027 bei Micro Center 769,99 $, ein Filialpreis ([rtx.live](https://rtx.live/gpus/geforce-rtx-5060-ti-16gb)). Sie hat 16 GB VRAM und eine UVP von 429 $. Bietet ein seriöser Händler eine unter 500 $ an, ist sie eine Überlegung wert.',
          },
          {
            q: 'Was kostet eine gebrauchte RTX 4060 Ti 16GB?',
            a: 'Rund 680 $: der Median aus 27 Verkäufen auf eBay US inklusive Versand, Stand 23. Dezember 2026 ([Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). Das liegt über dem 500-$-Budget. Die Stichprobe ist klein; prüfen Sie verkaufte (nicht aktive) eBay-Angebote und ob es die 16-GB-Variante ist.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Lektüre',
        items: [
          '[Beste GPUs für lokale LLMs](/de/local-llms/best-gpus-for-local-llms) -- beste GPUs für lokale LLMs',
          '[Beste Budget-GPUs für lokale LLMs](/de/local-llms/best-budget-gpus-local-llm) -- beste Budget-GPUs für lokale LLMs',
          '[Wie viel VRAM benötigst du für lokale LLMs?](/de/local-llms/how-much-vram-local-llm) -- wie viel VRAM benötigst du?',
          '[VRAM-Rechner für lokale LLMs](/de/local-llms/vram-calculator-local-llm) -- VRAM-Rechner für lokale LLMs',
          '[Gebrauchte GPUs für lokale LLMs kaufen](/de/local-llms/used-gpus-for-local-llms) -- gebrauchte GPUs für lokale LLMs kaufen',
          '[Eine 24-GB-Karte für wenige Dollar mieten](/de/power-local-llm/best-cloud-gpu-providers) -- Anbieter für GPU-Miete im Vergleich, um eine größere Karte vor dem Kauf auszuprobieren.',
        ],
      },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Reichen 8 GB VRAM für lokale KI-Modelle?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '8 GB reichen für 7B- und 8B-Modelle in Q4, aber nicht, um ein 14B-Modell vollständig im VRAM zu halten. Ein 14B-Modell in Q4 belegt bei Ollama rund 9,3 GB, ein Teil läuft also auf der CPU, und die Geschwindigkeit sinkt typischerweise stark, je nachdem, wie viel überläuft. Für lokale LLMs empfehlen wir 12 GB als praktisches Minimum und 16 GB für mehr Spielraum.',
          },
        },
        {
          '@type': 'Question',
          name: 'Kann ich AMD GPUs für lokale KI verwenden?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Ja, mit Einschränkungen. Die Ollama-GPU-Dokumentation führt die RX 7800 XT für Linux und Windows mit ROCm-Treiber. AMD nutzt ROCm statt CUDA von NVIDIA; prüfen Sie daher, ob jedes geplante Tool, auch fürs Fine-Tuning, Ihre Karte unterstützt. Gebrauchte RX 7800 XT lagen im Median bei 645 $ (34 Verkäufe bis 31. Dezember 2026, pcprice.watch via InsiderLLM), also über 500 $. Für Fine-Tuning oder weniger Einrichtung würden wir eine gebrauchte RTX 3060 12GB wählen.',
          },
        },
        {
          '@type': 'Question',
          name: 'Kann ich eine gebrauchte RTX 3090 noch für unter 500 $ kaufen?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Nein. Gebrauchte RTX 3090 liegen deutlich über diesem Budget: Der Median betrug 1.700 $ aus 199 Verkäufen auf eBay US inklusive Versand, Stand 23. Dezember 2026 (Can I Run Local). Unter 500 $ ist unsere Wahl eine gebrauchte RTX 3060 12GB. Die 24 GB VRAM machen die 3090 weiterhin interessant: Sie ist ein CUDA-Weg zu Modellen der 30B-Klasse, die in Q4 etwa 18–20 GB brauchen. Auch eine gebrauchte RX 7900 XTX hat 24 GB, mit 1.275 $ Median aus 49 Verkäufen derselben Erhebung; sie hat kein CUDA. Preise in US-Dollar; in Deutschland können sie abweichen.',
          },
        },
        {
          '@type': 'Question',
          name: 'Was ist mit Intel-Arc-GPUs für KI?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Der Arc B580 ist eine 12-GB-Option für 379,99 $ neu bei Micro Center (1. Januar 2027, vga.live), gebraucht im Median 402 $ (Can I Run Local). Die Grenze ist die Software: Die Ollama-GPU-Dokumentation nennt Arc nicht namentlich, und die vLLM-Dokumentation beschreibt die Unterstützung für Intel-GPUs als anfänglich. Für LoRA-Fine-Tuning würden wir eine gebrauchte RTX 3060 12GB wählen.',
          },
        },
        {
          '@type': 'Question',
          name: 'Kann ich ein 70B-Modell auf einer einzigen GPU unter 500 $ ausführen?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Nicht mit voller Geschwindigkeit. Selbst die RTX 3090 (24 GB) kann 70B Q4 (rund 43 GB) nicht vollständig im VRAM unterbringen. Mit CPU-Offloading über llama.cpp lässt sich das Modell zwischen GPU-VRAM und System-RAM aufteilen, aber die Erzeugung läuft dann weit unter der Geschwindigkeit eines Modells, das ins VRAM passt, was interaktive Nutzung unpraktisch macht. Für 70B-Modelle auf GPUs brauchst du zwei 24-GB-Karten (2× RTX 3090 mit insgesamt 48 GB) oder Cloud-Inferenz.',
          },
        },
        {
          '@type': 'Question',
          name: 'Machen neuere GPUs (RTX 5060 Ti) diese Karten überflüssig?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Nicht in diesem Budget: Die neue RTX 5060 Ti 16GB kostete am 1. Januar 2027 bei Micro Center 769,99 $, ein Filialpreis (rtx.live). Sie hat 16 GB VRAM und eine UVP von 429 $. Bietet ein seriöser Händler eine unter 500 $ an, ist sie eine Überlegung wert.',
          },
        },
        {
          '@type': 'Question',
          name: 'Was kostet eine gebrauchte RTX 4060 Ti 16GB?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Rund 680 $: der Median aus 27 Verkäufen auf eBay US inklusive Versand, Stand 23. Dezember 2026 (Can I Run Local). Das liegt über dem 500-$-Budget. Die Stichprobe ist klein; prüfen Sie verkaufte (nicht aktive) eBay-Angebote und ob es die 16-GB-Variante ist.',
          },
        },
      ],
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Beste GPUs für LLM-Inferenz unter 500 $ (2026)',
      numberOfItems: 3,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'NVIDIA RTX 3060 12GB (gebraucht)', description: 'Redaktionelle Wahl — 12 GB VRAM, CUDA, gebraucht im Median rund 357 $' },
        { '@type': 'ListItem', position: 2, name: 'Intel Arc B580 12GB', description: 'Alternative Neukarte mit 12 GB für 379,99 $' },
        { '@type': 'ListItem', position: 3, name: 'AMD Radeon RX 7800 XT 16GB (gebraucht)', description: 'Aufstieg auf 16 GB — gebraucht im Median 645 $' },
      ],
    },
    schema: {
      '@type': 'TechArticle',
      headline: 'Beste GPU für LLM-Inferenz unter 500 $ (2026)',
      datePublished: '2026-05-26',
      dateModified: '2026-11-28',
      url: 'https://www.promptquorum.com/de/local-llms/best-gpu-for-llm-inference-under-500',
      inLanguage: 'de',
    },
  },
  fr: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-05-22',
    last_full_refresh: '2026-11-22',
    designSkin: 'hub',
    theme: 'Hardware & Performance',
    title: 'Meilleure GPU pour l\'inférence LLM à moins de 500 $ (2026)',
    seoTitle: 'Meilleure GPU sous 500 $ pour les LLM locaux (2026)',
    metaDescription: 'La meilleure GPU pour l’inférence LLM sous 500 $ est une RTX 3060 12 Go d’occasion à environ 357 $ : 12 Go de VRAM, CUDA et 31–35 tok/s avec Qwen3 14B.',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: true,
    affiliateLinks: [
      {
        url: 'https://www.amazon.com/s?k=RTX+3060+12GB',
        productName: 'RTX 3060 12 Go (occasion)',
        productCategory: 'gpu',
        priceRange: 'médiane 357 $ d’occasion (US, déc. 2026) ; neuve dès 390 $',
        label: 'Voir le prix de la RTX 3060 12 Go →',
      },
      {
        url: 'https://www.amazon.com/s?k=Intel+Arc+B580',
        productName: 'Intel Arc B580 12 Go',
        productCategory: 'gpu',
        priceRange: '380 $ neuve (prix en magasin US, 1er janv. 2027)',
        label: 'Voir le prix de l\'Intel Arc B580 12 Go →',
      },
      {
        url: 'https://www.amazon.com/s?k=RX+7800+XT+16GB',
        productName: 'RX 7800 XT 16GB (occasion)',
        productCategory: 'gpu',
        priceRange: 'médiane 645 $ d’occasion (US, déc. 2026)',
        label: 'Voir le prix de la RX 7800 XT 16Go →',
      },
    ],
    publishDate: '2026-05-26',
    leadAnswerBlock: '**La meilleure GPU pour l’inférence LLM sous 500 $ est une RTX 3060 12 Go d’occasion à environ 357 $ : elle fait tourner Qwen3 14B à 31–35 tok/s et Qwen3 8B à 55–61 tok/s. En neuf, choisissez la même carte, à partir d’environ 390 $.** Nous classons selon la VRAM, la prise en charge logicielle et les preuves de prix. Les vitesses sont des mesures d’autres éditeurs en Q4 avec un contexte de 4K ([Hardware Corner](https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/), [ComputingForGeeks](https://computingforgeeks.com/best-gpu-under-500-ai/)) ; un contexte plus long ralentit. Prix d’occasion : médiane de 232 ventes sur eBay US, livraison comprise, relevée le 23 décembre 2026 ([Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). Prix neuf : prix en magasin chez Micro Center au 1er janvier 2027 ([rtx.live](https://rtx.live/gpus/geforce-rtx-3060)). Prix en dollars américains ; en France ils peuvent différer.',
    quickAnswerTop: {
      question: 'Quelle est la meilleure GPU pour faire tourner des LLMs en local à moins de 500 $ ?',
      answer: '**Le meilleur choix est une RTX 3060 12 Go d’occasion à environ 357 $.** Elle offre 12 Go de VRAM avec CUDA et fait tourner Qwen3 14B à 31–35 tok/s en Q4 avec un contexte de 4K ([Hardware Corner](https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/), [ComputingForGeeks](https://computingforgeeks.com/best-gpu-under-500-ai/)). Le prix est la médiane de 232 ventes sur eBay US, relevée le 23 décembre 2026 ([Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). En neuf, la même carte débute vers 390 $, et l’Intel Arc B580 12 Go coûte 379,99 $. Prix en dollars américains ; en France ils peuvent différer.',
      bullets: [
        '**Notre choix :** RTX 3060 12 Go d’occasion — environ 357 $, 31–35 tok/s avec Qwen3 14B',
        '**En neuf :** RTX 3060 12 Go dès environ 390 $ ; Arc B580 12 Go 379,99 $',
        '**Passer à 16 Go :** RX 7800 XT d’occasion — médiane 645 $',
        '**Passer à 24 Go :** RTX 3090 d’occasion — médiane 1 700 $',
      ],
      updatedDate: '2026-11-28',
    },
    sections: {
      tldr: {
        isTldr: true,
        items: [
          '**Meilleure GPU sous 500 $ : une RTX 3060 12 Go d’occasion à environ 357 $, avec 12 Go de VRAM, CUDA et 31–35 tok/s avec Qwen3 14B (Q4, contexte 4K)**',
          'En neuf : RTX 3060 12 Go dès environ 390 $, ou Intel Arc B580 12 Go à 379,99 $ (Micro Center, 1er janvier 2027)',
          '16 Go : la RX 7800 XT d’occasion a une médiane de 645 $ ; l’ancienne RX 6800 16 Go vaut environ 490 $',
          'RTX 4060 Ti 16 Go d’occasion : environ 680 $, au-dessus de ce budget',
          'RTX 3090 d’occasion (24 Go) : environ 1 700 $',
          'Tous les prix sont américains et leur base est indiquée. Les vitesses viennent d’autres éditeurs ; PromptQuorum n’a pas testé ces cartes.',
        ],
      },
      rankedList: {
        title: 'Meilleures GPU pour l\'inférence LLM sous 500 $ — Classement',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'La meilleure GPU pour l’inférence LLM locale sous 500 $ est une RTX 3060 12 Go d’occasion à environ 357 $, avec 12 Go de VRAM, CUDA et 31–35 tok/s avec Qwen3 14B.',
          },
          {
            type: 'plain-terms',
            text: 'Le VRAM de la GPU détermine quels modèles d\'IA vous pouvez faire tourner. 16 Go suffisent pour les modèles 14B en Q4 avec plus de marge pour un long contexte. 24 Go (RTX 3090 occasion) permettent les modèles 30B. Avec 8 Go, prévoyez des modèles 7B à 8B en Q4.',
          },
        ],
        rankedItems: [
          {
            rank: 1,
            title: 'RTX 3060 12 Go d’occasion — Notre choix',
            content: 'La NVIDIA GeForce RTX 3060 12 Go d’occasion est notre choix éditorial à environ 357 $, la médiane de 232 ventes sur eBay US, livraison comprise, relevée le 23 décembre 2026 ([Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). Elle fait tourner Qwen3 14B à 31–35 tok/s et Qwen3 8B à 55–61 tok/s en Q4 avec un contexte de 4K ([Hardware Corner](https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/), [ComputingForGeeks](https://computingforgeeks.com/best-gpu-under-500-ai/)). Avec un contexte de 32K, le modèle 14B est tombé à 12,1 tok/s dans le test de ComputingForGeeks. Un modèle 14B en Q4 tient dans ses 12 Go ; un 14B en Q8 non. À notre avis, CUDA lui donne la prise en charge d’outils la plus simple des trois cartes, y compris pour le fine-tuning LoRA ; vérifiez la documentation de chaque projet. La [documentation GPU d’Ollama](https://docs.ollama.com/gpu) la liste comme prise en charge. En neuf, elle coûtait 390 $ chez Micro Center, 400 $ chez Newegg et 460 $ chez Amazon au 1er janvier 2027 ([rtx.live](https://rtx.live/gpus/geforce-rtx-3060)). L’occasion comporte des risques d’état et de garantie : testez la carte pendant le délai de retour. Prix en dollars américains ; en France ils peuvent différer.',
            affiliateLinks: [{ label: 'RTX 3060 12 Go sur Amazon.fr', url: 'https://www.amazon.fr/s?k=RTX+3060+12GB' }],
          },
          {
            rank: 2,
            title: 'Intel Arc B580 12 Go — Carte neuve alternative',
            content: 'L’Intel Arc B580 12 Go est une seconde voie en neuf : 379,99 $ chez Micro Center au 1er janvier 2027, un prix en magasin ([vga.live](https://vga.live/gpus/arc-b580)). D’occasion, la médiane sur eBay US était de 402 $ sur 32 ventes, relevée le 23 décembre 2026 ([Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). Nous la classons deuxième pour la prise en charge logicielle : la [documentation GPU d’Ollama](https://docs.ollama.com/gpu) ne cite pas les Arc par leur nom et décrit Vulkan comme une prise en charge GPU supplémentaire ; vérifiez donc que votre outil fonctionne.',
            affiliateLinks: [{ label: 'Intel Arc B580 12 Go sur Amazon.fr', url: 'https://www.amazon.fr/s?k=Intel+Arc+B580' }],
          },
          {
            rank: 3,
            title: 'RX 7800 XT 16 Go d’occasion — Passer à 16 Go',
            content: 'Une AMD Radeon RX 7800 XT d’occasion offre 16 Go de VRAM pour des contextes plus longs. La médiane était de 645 $ sur 34 ventes eBay US dans les 30 jours jusqu’au 31 décembre 2026, hors port (chiffres pcprice.watch dans le [guide InsiderLLM des GPU d’occasion](https://insiderllm.com/guides/used-gpu-buying-guide-local-ai/)) : prévoyez donc plus de 500 $. Pour rester près de 500 $ avec 16 Go, la même source situe l’ancienne RX 6800 16 Go à environ 490 $ (32 ventes, hors port). La [documentation GPU d’Ollama](https://docs.ollama.com/gpu) liste la RX 7800 XT sous Linux et Windows avec un pilote ROCm. AMD utilise ROCm plutôt que CUDA de NVIDIA : vérifiez que chaque outil prévu, y compris pour le fine-tuning, prend votre carte en charge.',
            affiliateLinks: [{ label: 'RX 7800 XT 16Go sur Amazon.fr', url: 'https://www.amazon.fr/s?k=RX+7800+XT+16GB' }],
          },
        ],
      },
      benchmarkTable: {
        title: 'Comparatif GPU — Données de prix et capacité',
        content: 'Le tableau indique la VRAM, le prix et la capacité de modèle ; PromptQuorum n’a pas testé ces cartes. Les prix d’occasion de la RTX 3060 et de l’Arc B580 sont des médianes de vente de [Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a) ; celui de la RX 7800 XT est une médiane pcprice.watch hors port, citée par [InsiderLLM](https://insiderllm.com/guides/used-gpu-buying-guide-local-ai/), donc pas entièrement comparable. Les prix neufs sont des prix en magasin au 1er janvier 2027 ([rtx.live](https://rtx.live/gpus/geforce-rtx-3060), [vga.live](https://vga.live/gpus/arc-b580)). Au-dessus de 500 $ : RTX 3090 d’occasion (médiane 1 700 $), RTX 4060 Ti 16 Go d’occasion (médiane 680 $), RTX 5060 Ti 16 Go neuve (769,99 $ chez Micro Center, [rtx.live](https://rtx.live/gpus/geforce-rtx-5060-ti-16gb)) et RTX 4070 d’occasion (à partir de 649,99 $ en annonce de revente, 10–11 décembre, [BuySellRAM](https://www.buysellram.com/blog/nvidia-consumer-gpu-market-update/)). Prix en dollars américains ; en France ils peuvent différer.',
        columns: ['GPU', 'VRAM', 'Prix habituel', 'Modèle max'],
        rows: [
          { GPU: 'RTX 3060 12 Go (occasion) ★', VRAM: '12 Go', 'Prix habituel': '357 $ occasion / 390 $ neuve', 'Modèle max': '14B (Q4)' },
          { GPU: 'Intel Arc B580 12 Go', VRAM: '12 Go', 'Prix habituel': '380 $ neuve / 402 $ occasion', 'Modèle max': '14B (Q4)' },
          { GPU: 'RX 7800 XT 16 Go (occasion)', VRAM: '16 Go', 'Prix habituel': '645 $ occasion', 'Modèle max': '14B (Q4, plus de contexte)' },
        ],
      },
      methodology: {
        title: 'Comment nous avons sélectionné ces GPU',
        content: 'Sélection : au moins 12 Go de VRAM, un moyen documenté ou rapporté d’exécuter des modèles locaux et un prix de 500 $ ou proche. L’ordre est un choix éditorial fondé sur la VRAM, la prise en charge logicielle et les preuves de prix ; PromptQuorum n’a pas testé les cartes. Tous les prix sont américains. Médianes de vente d’occasion : [Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a) (eBay US, livraison comprise, 23 décembre 2026) et chiffres pcprice.watch dans le [guide InsiderLLM des GPU d’occasion](https://insiderllm.com/guides/used-gpu-buying-guide-local-ai/) (hors port, jusqu’au 31 décembre 2026). Prix neufs en magasin au 1er janvier 2027 : [rtx.live](https://rtx.live/gpus/geforce-rtx-3060) et [vga.live](https://vga.live/gpus/arc-b580). Vitesses : [Hardware Corner](https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/), [ComputingForGeeks](https://computingforgeeks.com/best-gpu-under-500-ai/) (Q4). Des analyses de marché relient les hausses de 2026 à la pénurie de mémoire ([suivi InsiderLLM](https://insiderllm.com/guides/nvidia-gpu-prices-rising/)).',
      },
      vramGuide: {
        title: 'Besoins en VRAM selon la taille du modèle',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Besoins en VRAM : un modèle 7B nécessite ~4–5 Go (Q4) ou ~7–8 Go (Q8) ; un modèle 14B nécessite ~9–10 Go (Q4) ou ~16 Go (Q8) ; un modèle 30B nécessite ~18–20 Go (Q4) ; un modèle 70B nécessite ~43 Go (Q4).',
          },
          {
            type: 'plain-terms',
            text: 'Pensez au VRAM comme à la RAM des modèles d\'IA. Le modèle doit tenir entièrement dans le VRAM pour une inférence rapide. S\'il déborde vers la RAM système (le « offloading »), la vitesse chute généralement fortement, souvent d\'un facteur important, selon l\'ampleur du débordement. La quantification Q4 réduit la taille d’environ 40 à 50 % par rapport au Q8, pour une légère perte de qualité.',
          },
        ],
        items: [
          'Modèle 7B en Q4 : ~4,5 Go de VRAM — toutes les GPU de cette liste gèrent cela facilement',
          'Modèle 7B en Q8 : ~7,5 Go de VRAM — convient à toutes les GPU ici',
          'Modèle 13B en Q4 : [environ 7,4 Go dans Ollama](https://ollama.com/library/llama2:13b) — convient à toutes les GPU de cette liste',
          'Modèle 14B en Q8 : [Ollama indique 16 Go pour Qwen3 14B](https://ollama.com/library/qwen3/tags) ; avec le contexte, il faut plus de 16 Go, donc aucune des trois cartes ne le garde entièrement en VRAM',
          'Modèle 30B en Q4 : ~19 Go de VRAM — une carte de 24 Go, comme une RTX 3090 d\'occasion, est nécessaire pour être à l\'aise',
          'Modèle 70B en Q4 : [environ 43 Go dans Ollama](https://ollama.com/library/llama3.3:70b) — nécessite deux GPU ou un offloading CPU',
        ],
      },
      decisionMatrix: {
        title: 'Quelle GPU devriez-vous acheter ?',
        content: 'Utilisez ce guide de décision selon votre usage principal :',
        items: [
          '**CUDA dans le budget** → RTX 3060 12 Go d’occasion à environ 357 $, ou neuve dès environ 390 $.',
          '**Seconde option neuve** → Intel Arc B580 12 Go à 379,99 $, si votre outil la prend en charge.',
          '**Besoin de 16 Go** → RX 7800 XT d’occasion (médiane 645 $), ou l’ancienne RX 6800 16 Go à environ 490 $ hors port.',
          '**Besoin de modèles 30B ?** → Une carte de 24 Go comme la RTX 3090 d’occasion, médiane 1 700 $.',
          '**Utilisateur Windows** → À notre avis, la RTX 3060 12 Go d’occasion avec CUDA est la voie la plus simple.',
          '**Besoin de plus de 12 Go pour un test ?** Plutôt que de dépasser votre budget, vous pouvez [louer une carte de 24 Go pour quelques dollars](/fr/power-local-llm/best-cloud-gpu-providers) et voir si les modèles plus grands en valent la peine.',
        ],
      },
      softwareCompat: {
        title: 'Compatibilité logicielle par GPU',
        content: 'La prise en charge évolue vite : consultez la documentation de chaque projet. La [documentation GPU d’Ollama](https://docs.ollama.com/gpu) liste la RTX 3060 et la RX 7800 XT et ne cite pas les cartes Arc par leur nom.',
        columns: ['GPU', 'Ollama', 'LM Studio', 'vLLM', 'Text Gen WebUI', 'Fine-Tuning CUDA'],
        rows: [
          { GPU: 'RTX 3060 12 Go', Ollama: '✅', 'LM Studio': '✅', vLLM: '✅', 'Text Gen WebUI': '✅', 'Fine-Tuning CUDA': '✅' },
          { GPU: 'Intel Arc B580 12 Go', Ollama: '⚠️ Vulkan', 'LM Studio': '⚠️ voir doc', vLLM: '⚠️ partiel', 'Text Gen WebUI': '⚠️ voir doc', 'Fine-Tuning CUDA': '❌' },
          { GPU: 'RX 7800 XT 16GB', Ollama: '✅ (ROCm)', 'LM Studio': '⚠️ voir doc', vLLM: '⚠️ voir doc', 'Text Gen WebUI': '⚠️ voir doc', 'Fine-Tuning CUDA': '❌' },
        ],
      },
      powerAndCooling: {
        title: 'Consommation électrique et exigences système',
        content: 'La consommation de la GPU détermine l\'alimentation et le boîtier nécessaires. Vérifiez la puissance d\'alimentation et les connecteurs recommandés par le fabricant pour votre modèle exact.',
        items: [
          'RTX 3060 12 Go : 170 W ; [NVIDIA indique](https://www.nvidia.com/en-us/geforce/graphics-cards/30-series/rtx-3060-3060ti/) une puissance système de 550 W et un connecteur 8 broches ; les cartes partenaires peuvent différer',
          'Intel Arc B580 12 Go : 190 W ; [Intel indique](https://www.intel.com/content/www/us/en/products/sku/241598/intel-arc-b580-graphics/specifications.html) une alimentation de 600 W minimum et un connecteur 8 broches ; les cartes partenaires peuvent différer',
          'RX 7800 XT 16 Go : 263 W ; [AMD indique](https://www.amd.com/en/products/graphics/desktops/radeon/7000-series/amd-radeon-rx-7800-xt.html) une alimentation d’au moins 700 W et deux connecteurs 8 broches ; les cartes partenaires peuvent différer',
        ],
      },
      faq: {
        id: 'faq',
        faqs: [
          {
            q: '8 Go de VRAM suffisent-ils pour les LLMs en local ?',
            a: '8 Go suffisent pour les modèles 7B et 8B en Q4, mais pas pour garder un modèle 14B entièrement en VRAM. Un 14B en Q4 occupe environ 9,3 Go dans Ollama : une partie tourne donc sur le CPU et la vitesse chute généralement fortement, selon la part qui déborde. Pour utiliser des LLM en local, nous conseillons 12 Go comme minimum pratique et 16 Go pour plus de marge.',
          },
          {
            q: 'Peut-on encore acheter une RTX 3090 occasion pour moins de 500 $ ?',
            a: 'Non. La RTX 3090 d’occasion dépasse largement ce budget : la médiane était de 1 700 $ sur 199 ventes eBay US, livraison comprise, relevée le 23 décembre 2026 ([Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). Sous 500 $, notre choix est une RTX 3060 12 Go d’occasion. Les 24 Go de VRAM gardent la 3090 attrayante : c’est une voie CUDA vers les modèles de classe 30B, qui demandent environ 18–20 Go en Q4. Une RX 7900 XTX d’occasion offre aussi 24 Go, avec une médiane de 1 275 $ sur 49 ventes du même relevé ; elle n’a pas CUDA. Prix en dollars américains ; en France ils peuvent différer.',
          },
          {
            q: 'Les GPU AMD fonctionnent-elles pour l\'IA locale ?',
            a: 'Oui, avec des réserves. La [documentation GPU d’Ollama](https://docs.ollama.com/gpu) liste la RX 7800 XT sous Linux et Windows avec un pilote ROCm. AMD utilise ROCm plutôt que CUDA de NVIDIA : vérifiez que chaque outil prévu, y compris pour le fine-tuning, prend votre carte en charge. La RX 7800 XT d’occasion avait une médiane de 645 $ (34 ventes jusqu’au 31 décembre 2026, pcprice.watch via [InsiderLLM](https://insiderllm.com/guides/used-gpu-buying-guide-local-ai/)), au-dessus de 500 $. Pour le fine-tuning ou moins de configuration, nous choisirions une RTX 3060 12 Go d’occasion.',
          },
          {
            q: 'Qu\'en est-il des GPU Intel Arc pour l\'IA ?',
            a: 'L’Arc B580 est une option de 12 Go à 379,99 $ neuve chez Micro Center (1er janvier 2027, [vga.live](https://vga.live/gpus/arc-b580)), avec une médiane d’occasion de 402 $ ([Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). La limite est logicielle : la [documentation GPU d’Ollama](https://docs.ollama.com/gpu) ne cite pas Arc par son nom et la [documentation vLLM](https://docs.vllm.ai/en/latest/getting_started/installation/gpu/) décrit la prise en charge des GPU Intel comme initiale. Pour le fine-tuning LoRA, nous choisirions une RTX 3060 12 Go d’occasion.',
          },
          {
            q: 'Puis-je faire tourner un modèle 70B sur une seule GPU sous 500 $ ?',
            a: 'Pas à pleine vitesse. Même la RTX 3090 (24 Go) ne peut pas contenir 70B Q4 (environ 43 Go) entièrement en VRAM. Vous pouvez utiliser l\'offloading CPU avec llama.cpp pour répartir le modèle entre la VRAM et la RAM système, mais la génération tourne alors bien en dessous de la vitesse d\'un modèle qui tient en VRAM, ce qui rend l\'usage interactif peu pratique. Pour faire tourner des modèles 70B sur GPU, il faut deux cartes de 24 Go (2× RTX 3090, soit 48 Go au total) ou de l\'inférence cloud.',
          },
          {
            q: 'Les nouvelles GPU (RTX 5060 Ti) rendront-elles ces cartes obsolètes ?',
            a: 'Pas dans ce budget : la RTX 5060 Ti 16 Go neuve coûtait 769,99 $ chez Micro Center au 1er janvier 2027, un prix en magasin ([rtx.live](https://rtx.live/gpus/geforce-rtx-5060-ti-16gb)). Elle a 16 Go de VRAM et un prix de lancement de 429 $. Si un vendeur fiable en propose une sous 500 $, elle mérite d’être envisagée.',
          },
          {
            q: 'Combien coûte une RTX 4060 Ti 16 Go d\'occasion ?',
            a: 'Environ 680 $ : la médiane de 27 ventes eBay US, livraison comprise, relevée le 23 décembre 2026 ([Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). C’est au-dessus du budget de 500 $. L’échantillon est petit : consultez les ventes conclues (pas les annonces actives) et vérifiez qu’il s’agit de la version 16 Go.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Meilleures GPU pour LLM locaux](/fr/local-llms/best-gpus-for-local-llms) -- meilleures GPU pour LLM locaux',
          '[Meilleures GPU économiques pour LLM locaux](/fr/local-llms/best-budget-gpus-local-llm) -- meilleures GPU économiques pour LLM locaux',
          '[Quelle quantité de VRAM pour les LLM locaux ?](/fr/local-llms/how-much-vram-local-llm) -- quelle quantité de VRAM vous faut-il ?',
          '[Calculateur de VRAM pour LLM locaux](/fr/local-llms/vram-calculator-local-llm) -- calculateur de VRAM pour LLM locaux',
          '[Acheter des GPU d\'occasion pour les LLM locaux](/fr/local-llms/used-gpus-for-local-llms) -- acheter des GPU d\'occasion pour les LLM locaux',
          '[Louer une carte de 24 Go pour quelques dollars](/fr/power-local-llm/best-cloud-gpu-providers) -- Comparatif des fournisseurs de location de GPU pour essayer une carte plus puissante avant l\'achat.',
        ],
      },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: '8 Go de VRAM suffisent-ils pour les LLMs en local ?',
          acceptedAnswer: { '@type': 'Answer', text: '8 Go suffisent pour les modèles 7B et 8B en Q4, mais pas pour garder un modèle 14B entièrement en VRAM. Un 14B en Q4 occupe environ 9,3 Go dans Ollama : une partie tourne donc sur le CPU et la vitesse chute généralement fortement, selon la part qui déborde. Pour utiliser des LLM en local, nous conseillons 12 Go comme minimum pratique et 16 Go pour plus de marge.' },
        },
        {
          '@type': 'Question',
          name: 'Peut-on encore acheter une RTX 3090 occasion pour moins de 500 $ ?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Non. La RTX 3090 d’occasion dépasse largement ce budget : la médiane était de 1 700 $ sur 199 ventes eBay US, livraison comprise, relevée le 23 décembre 2026 (Can I Run Local). Sous 500 $, notre choix est une RTX 3060 12 Go d’occasion. Les 24 Go de VRAM gardent la 3090 attrayante : c’est une voie CUDA vers les modèles de classe 30B, qui demandent environ 18–20 Go en Q4. Une RX 7900 XTX d’occasion offre aussi 24 Go, avec une médiane de 1 275 $ sur 49 ventes du même relevé ; elle n’a pas CUDA. Prix en dollars américains ; en France ils peuvent différer.',
          },
        },
        {
          '@type': 'Question',
          name: 'Les GPU AMD fonctionnent-elles pour l\'IA locale ?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Oui, avec des réserves. La documentation GPU d’Ollama liste la RX 7800 XT sous Linux et Windows avec un pilote ROCm. AMD utilise ROCm plutôt que CUDA de NVIDIA : vérifiez que chaque outil prévu, y compris pour le fine-tuning, prend votre carte en charge. La RX 7800 XT d’occasion avait une médiane de 645 $ (34 ventes jusqu’au 31 décembre 2026, pcprice.watch via InsiderLLM), au-dessus de 500 $. Pour le fine-tuning ou moins de configuration, nous choisirions une RTX 3060 12 Go d’occasion.',
          },
        },
        {
          '@type': 'Question',
          name: 'Qu\'en est-il des GPU Intel Arc pour l\'IA ?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'L’Arc B580 est une option de 12 Go à 379,99 $ neuve chez Micro Center (1er janvier 2027, vga.live), avec une médiane d’occasion de 402 $ (Can I Run Local). La limite est logicielle : la documentation GPU d’Ollama ne cite pas Arc par son nom et la documentation vLLM décrit la prise en charge des GPU Intel comme initiale. Pour le fine-tuning LoRA, nous choisirions une RTX 3060 12 Go d’occasion.',
          },
        },
        {
          '@type': 'Question',
          name: 'Puis-je faire tourner un modèle 70B sur une seule GPU sous 500 $ ?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Pas à pleine vitesse. Même la RTX 3090 (24 Go) ne peut pas contenir 70B Q4 (environ 43 Go) entièrement en VRAM. Vous pouvez utiliser l\'offloading CPU avec llama.cpp pour répartir le modèle entre la VRAM et la RAM système, mais la génération tourne alors bien en dessous de la vitesse d\'un modèle qui tient en VRAM, ce qui rend l\'usage interactif peu pratique. Pour faire tourner des modèles 70B sur GPU, il faut deux cartes de 24 Go (2× RTX 3090, soit 48 Go au total) ou de l\'inférence cloud.',
          },
        },
        {
          '@type': 'Question',
          name: 'Les nouvelles GPU (RTX 5060 Ti) rendront-elles ces cartes obsolètes ?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Pas dans ce budget : la RTX 5060 Ti 16 Go neuve coûtait 769,99 $ chez Micro Center au 1er janvier 2027, un prix en magasin (rtx.live). Elle a 16 Go de VRAM et un prix de lancement de 429 $. Si un vendeur fiable en propose une sous 500 $, elle mérite d’être envisagée.',
          },
        },
        {
          '@type': 'Question',
          name: 'Combien coûte une RTX 4060 Ti 16 Go d\'occasion ?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Environ 680 $ : la médiane de 27 ventes eBay US, livraison comprise, relevée le 23 décembre 2026 (Can I Run Local). C’est au-dessus du budget de 500 $. L’échantillon est petit : consultez les ventes conclues (pas les annonces actives) et vérifiez qu’il s’agit de la version 16 Go.',
          },
        },
      ],
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Meilleures GPU pour l\'inférence LLM sous 500 $ (2026)',
      numberOfItems: 3,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'NVIDIA RTX 3060 12 Go (occasion)', description: 'Choix éditorial — 12 Go de VRAM, CUDA, médiane d’occasion d’environ 357 $' },
        { '@type': 'ListItem', position: 2, name: 'Intel Arc B580 12 Go', description: 'Carte neuve alternative de 12 Go à 379,99 $' },
        { '@type': 'ListItem', position: 3, name: 'AMD Radeon RX 7800 XT 16 Go (occasion)', description: 'Passage à 16 Go — médiane d’occasion 645 $' },
      ],
    },
    schema: {
      '@type': 'TechArticle',
      headline: 'Meilleure GPU pour l\'inférence LLM à moins de 500 $ (2026)',
      datePublished: '2026-05-26',
      dateModified: '2026-11-28',
      url: 'https://www.promptquorum.com/fr/local-llms/best-gpu-for-llm-inference-under-500',
      inLanguage: 'fr',
    },
  },
  ja: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-05-22',
    last_full_refresh: '2026-11-22',
    designSkin: 'hub',
    theme: 'Hardware & Performance',
    title: '500ドル以下のLLM推論向けGPUおすすめランキング（2026年）',
    seoTitle: '$500以下のローカルLLM向けGPU：中古RTX 3060',
    metaDescription: '$500以下のLLM推論向けで最もおすすめのGPUは約$357の中古RTX 3060 12GB。VRAM 12GBとCUDAを備え、Qwen3 14Bは31〜35 tok/s。新品は約$390から。',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: true,
    affiliateLinks: [
      { url: 'https://www.amazon.com/s?k=RTX+3060+12GB', productName: 'RTX 3060 12GB（中古）', productCategory: 'gpu', priceRange: '中古中央値$357（米国、2026年12月）、新品$390から', label: 'RTX 3060 12GBの価格を見る →' },
      { url: 'https://www.amazon.com/s?k=Intel+Arc+B580', productName: 'Intel Arc B580 12GB', productCategory: 'gpu', priceRange: '新品$380（米国店頭価格、2027年1月1日）', label: 'Intel Arc B580 12GBの価格を見る →' },
      { url: 'https://www.amazon.com/s?k=RX+7800+XT+16GB', productName: 'RX 7800 XT 16GB（中古）', productCategory: 'gpu', priceRange: '中古中央値$645（米国、2026年12月）', label: 'RX 7800 XT 16GBの価格を見る →' },
    ],
    publishDate: '2026-05-26',
    leadAnswerBlock: '**$500以下のLLM推論向けで最もおすすめのGPUは、約$357の中古RTX 3060 12GBです。Qwen3 14Bを31〜35 tok/s、Qwen3 8Bを55〜61 tok/sで動かせます。新品なら同じカードが約$390からです。**順位はVRAM、ソフト対応、価格の根拠で決めています。速度は他媒体がQ4・コンテキスト4Kで実測した値です（[Hardware Corner](https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/), [ComputingForGeeks](https://computingforgeeks.com/best-gpu-under-500-ai/)）。コンテキストが長いと遅くなります。中古価格はeBay米国の成約232件の中央値（送料込み、2026年12月23日確認、[Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)）、新品価格は2027年1月1日時点のMicro Center店頭価格です（[rtx.live](https://rtx.live/gpus/geforce-rtx-3060)）。価格は米ドルで、日本での価格は異なる場合があります。',
    quickAnswerTop: {
      question: '$500以下でローカルAIモデルを動かす最高のGPUは何ですか？',
      answer: '**おすすめは約$357の中古RTX 3060 12GBです。**12GBのVRAMとCUDAを備え、Qwen3 14BをQ4・コンテキスト4Kで31〜35 tok/sで動かせます（[Hardware Corner](https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/), [ComputingForGeeks](https://computingforgeeks.com/best-gpu-under-500-ai/)）。価格はeBay米国の成約232件の中央値です（2026年12月23日確認、[Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)）。新品は同じカードが約$390から、Intel Arc B580 12GBは$379.99です。日本での価格は異なる場合があります。',
      bullets: [
        '**おすすめ：** 中古RTX 3060 12GB。約$357、Qwen3 14Bで31〜35 tok/s',
        '**新品なら：** RTX 3060 12GBが約$390から。Arc B580 12GBは$379.99',
        '**16GBへ：** 中古RX 7800 XT。中央値$645',
        '**24GBへ：** 中古RTX 3090。中央値$1,700',
      ],
      updatedDate: '2026-11-28',
    },
    sections: {
      tldr: {
        isTldr: true,
        items: [
          '**$500以下の最適GPUは約$357の中古RTX 3060 12GB。VRAM 12GBとCUDAを備え、Qwen3 14Bは31〜35 tok/s（Q4、コンテキスト4K）**',
          '新品：RTX 3060 12GBが約$390から、またはIntel Arc B580 12GBが$379.99（Micro Center、2027年1月1日）',
          '16GB：中古RX 7800 XTは中央値$645、旧型のRX 6800 16GBは約$490',
          '中古RTX 4060 Ti 16GB：約$680で予算超え',
          '中古RTX 3090（24GB）：約$1,700',
          '価格はすべて米国のもので、根拠を明記しています。速度は他媒体の実測で、PromptQuorumはこれらのカードをベンチマークしていません。',
        ],
      },
      rankedList: {
        title: '500ドル以下LLM推論GPUランキング',
        snippetBlocks: [
          { type: 'one-sentence', text: '$500以下のローカルLLM推論向けで最もおすすめのGPUは、約$357の中古RTX 3060 12GBです。VRAM 12GB、CUDA対応で、Qwen3 14Bを31〜35 tok/sで動かせます。' },
          { type: 'plain-terms', text: 'GPU VRAMはどのAIモデルをローカルで実行できるかを決定します。16GBならQ4の14Bモデルを長めのコンテキストにも余裕を持って使えます。24GB（中古RTX 3090）で30Bモデル対応。8GBなら、Q4の7B〜8Bモデルが目安です。' },
        ],
        rankedItems: [
          {
            rank: 1,
            title: '中古RTX 3060 12GB — 当サイトの選定',
            content: '中古のNVIDIA GeForce RTX 3060 12GBは、約$357の当サイトの編集部推奨です。eBay米国の成約232件の中央値（送料込み、2026年12月23日確認、[Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)）です。Q4・コンテキスト4Kで、Qwen3 14Bを31〜35 tok/s、Qwen3 8Bを55〜61 tok/sで動かせます（[Hardware Corner](https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/), [ComputingForGeeks](https://computingforgeeks.com/best-gpu-under-500-ai/)）。コンテキスト32KではComputingForGeeksの実測で14Bが12.1 tok/sに下がりました。14BはQ4なら12GBに収まりますが、Q8は収まりません。当サイトの見解では、CUDAにより3枚の中でツール対応が最も簡単で、LoRAのファインチューニングにも使えます。各プロジェクトのドキュメントを確認してください。[OllamaのGPUドキュメント](https://docs.ollama.com/gpu)は対応カードとして掲載しています。新品は2027年1月1日時点でMicro Center $390、Newegg $400、Amazon $460でした（[rtx.live](https://rtx.live/gpus/geforce-rtx-3060)）。中古品は状態と保証のリスクがあるため、返品期間内に動作確認してください。日本での価格は異なる場合があります。',
            affiliateLinks: [{ label: 'RTX 3060 12GB をAmazonで確認', url: 'https://www.amazon.co.jp/s?k=RTX+3060+12GB' }],
          },
          {
            rank: 2,
            title: 'Intel Arc B580 12GB — 新品の代替候補',
            content: 'Intel Arc B580 12GBは新品を選ぶもう一つの道です。2027年1月1日時点でMicro Centerの店頭価格は$379.99でした（[vga.live](https://vga.live/gpus/arc-b580)）。中古はeBay米国の成約32件の中央値が$402です（2026年12月23日確認、[Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)）。2位とした理由はソフト対応です。[OllamaのGPUドキュメント](https://docs.ollama.com/gpu)はArcを製品名では挙げず、Vulkanを追加のGPU対応と説明しているため、使うツールが動くか確認してください。',
            affiliateLinks: [{ label: 'Intel Arc B580 12GB をAmazonで確認', url: 'https://www.amazon.co.jp/s?k=Intel+Arc+B580' }],
          },
          {
            rank: 3,
            title: '中古RX 7800 XT 16GB — 16GBへのステップアップ',
            content: '中古のAMD Radeon RX 7800 XTは16GBのVRAMで長いコンテキストを扱えます。2026年12月31日までの30日間、eBay米国の成約34件の中央値は$645（送料別、[InsiderLLMの中古GPU購入ガイド](https://insiderllm.com/guides/used-gpu-buying-guide-local-ai/)掲載のpcprice.watch集計）なので、$500超を見込んでください。16GBで$500付近に抑えるなら、同じ情報源では旧型のRX 6800 16GBが約$490です（32件、送料別）。[OllamaのGPUドキュメント](https://docs.ollama.com/gpu)はRX 7800 XTをLinuxとWindowsのROCmドライバー対応として掲載しています。AMDはNVIDIAのCUDAではなくROCmを使うため、ファインチューニングを含め使うツールの対応を確認してください。',
            affiliateLinks: [{ label: 'RX 7800 XT 16GB をAmazonで確認', url: 'https://www.amazon.co.jp/s?k=RX+7800+XT+16GB' }],
          },
        ],
      },
      benchmarkTable: {
        title: 'GPU比較 — 価格の根拠と容量',
        content: '表はVRAM、価格、モデル容量を示します。PromptQuorumはこれらのカードをベンチマークしていません。RTX 3060とArc B580の中古価格は[Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)の成約中央値、RX 7800 XTは[InsiderLLM](https://insiderllm.com/guides/used-gpu-buying-guide-local-ai/)が引用するpcprice.watchの送料別中央値で、完全に同じ条件ではありません。新品価格は2027年1月1日の店頭価格です（[rtx.live](https://rtx.live/gpus/geforce-rtx-3060)、[vga.live](https://vga.live/gpus/arc-b580)）。$500超：中古RTX 3090（中央値$1,700）、中古RTX 4060 Ti 16GB（中央値$680）、新品RTX 5060 Ti 16GB（Micro Center $769.99、[rtx.live](https://rtx.live/gpus/geforce-rtx-5060-ti-16gb)）、中古RTX 4070（12月10〜11日の再販出品価格$649.99から、[BuySellRAM](https://www.buysellram.com/blog/nvidia-consumer-gpu-market-update/)）。日本での価格は異なる場合があります。',
        columns: ['GPU', 'VRAM', '一般的な価格', '最大モデル'],
        rows: [
          { GPU: 'RTX 3060 12GB（中古） ★', VRAM: '12GB', '一般的な価格': '中古$357 / 新品$390', '最大モデル': '14B (Q4)' },
          { GPU: 'Intel Arc B580 12GB', VRAM: '12GB', '一般的な価格': '新品$380 / 中古$402', '最大モデル': '14B (Q4)' },
          { GPU: 'RX 7800 XT 16GB（中古）', VRAM: '16GB', '一般的な価格': '中古$645', '最大モデル': '14B (Q4、長めの文脈)' },
        ],
      },
      methodology: {
        title: 'これらのGPUを選定した方法',
        content: '選定基準：VRAM 12GB以上、ローカルモデルを動かす方法が文書化または報告されていること、価格が$500以下かその近くであること。順位はVRAM、ソフト対応、価格の根拠に基づく編集判断で、PromptQuorumはベンチマークしていません。価格はすべて米国のものです。中古の成約中央値は[Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)（eBay米国、送料込み、2026年12月23日）と、[InsiderLLMの中古GPU購入ガイド](https://insiderllm.com/guides/used-gpu-buying-guide-local-ai/)掲載のpcprice.watch集計（送料別、2026年12月31日まで）。新品の店頭価格は2027年1月1日時点の[rtx.live](https://rtx.live/gpus/geforce-rtx-3060)と[vga.live](https://vga.live/gpus/arc-b580)。速度は[Hardware Corner](https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/), [ComputingForGeeks](https://computingforgeeks.com/best-gpu-under-500-ai/)（Q4）。市場レポートは2026年の値上がりをメモリ不足と結び付けています（[InsiderLLMの価格トラッカー](https://insiderllm.com/guides/nvidia-gpu-prices-rising/)）。',
      },
      vramGuide: {
        title: 'モデルサイズ別のVRAM要件',
        snippetBlocks: [
          { type: 'one-sentence', text: 'VRAM要件：7Bモデルは約4〜5GB（Q4）または約7〜8GB（Q8）；14Bモデルは約9〜10GB（Q4）または約16GB（Q8）；30Bモデルは約18〜20GB（Q4）；70Bモデルは約43GB（Q4）が必要です。' },
          { type: 'plain-terms', text: 'VRAMはAIモデル用のRAMのようなものと考えてください。高速な推論には、モデル全体がVRAMに収まる必要があります。CPU RAMに溢れる場合（「オフロード」と呼ばれます）、速度は大幅に低下します（溢れる量によって異なります）。Q4量子化はQ8と比べてサイズを約40〜50%削減し、品質への影響はわずかです。' },
        ],
        items: [
          '7BモデルのQ4：約4.5GB VRAM——このリストのどのGPUでも簡単に扱えます',
          '7BモデルのQ8：約7.5GB VRAM——ここに挙げたすべてのGPUに収まります',
          '13BモデルのQ4：[Ollamaで約7.4GB](https://ollama.com/library/llama2:13b)——このリストのすべてのGPUに収まります',
          '14BモデルのQ8：[OllamaはQwen3 14Bを16GBと掲載](https://ollama.com/library/qwen3/tags)——コンテキストを含めると16GB超が必要で、ここの3枚はいずれもVRAMに収めきれません',
          '30BモデルのQ4：約19GB VRAM——余裕を持って使うには中古RTX 3090などの24GBカードが必要',
          '70BモデルのQ4：[Ollamaで約43GB](https://ollama.com/library/llama3.3:70b)——GPU2枚またはCPUオフロードが必要',
        ],
      },
      decisionMatrix: {
        title: 'どのGPUを買うべきですか？',
        content: '主な用途に応じてこの選択ガイドを活用してください：',
        items: [
          '**予算内でCUDA** → 中古RTX 3060 12GBが約$357、新品は約$390から。',
          '**新品の第2候補** → 使うツールが対応していれば、Intel Arc B580 12GBが$379.99。',
          '**16GBが必要** → 中古RX 7800 XT（中央値$645）、または旧型RX 6800 16GBが送料別で約$490。',
          '**30Bモデルを使いたい** → 中古RTX 3090などの24GBカード、中央値$1,700。',
          '**Windowsユーザー** → 当サイトの見解では、CUDAが使える中古RTX 3060 12GBが手軽です。',
          '**テストに12 GB以上が必要ですか？** 予算を広げる代わりに、[24 GBカードを数ドルでレンタル](/ja/power-local-llm/best-cloud-gpu-providers)して、大きなモデルが価値に見合うかを確かめられます。',
        ],
      },
      softwareCompat: {
        title: 'GPU別ソフトウェア互換性',
        content: '対応状況は変わりやすいため、各プロジェクトのドキュメントを確認してください。[OllamaのGPUドキュメント](https://docs.ollama.com/gpu)にはRTX 3060とRX 7800 XTが掲載され、Arcのカード名はありません。',
        columns: ['GPU', 'Ollama', 'LM Studio', 'vLLM', 'Text Gen WebUI', 'CUDAファインチューニング'],
        rows: [
          { GPU: 'RTX 3060 12GB', Ollama: '✅', 'LM Studio': '✅', vLLM: '✅', 'Text Gen WebUI': '✅', 'CUDAファインチューニング': '✅' },
          { GPU: 'Intel Arc B580 12GB', Ollama: '⚠️ Vulkan', 'LM Studio': '⚠️ 要確認', vLLM: '⚠️ 一部対応', 'Text Gen WebUI': '⚠️ 要確認', 'CUDAファインチューニング': '❌' },
          { GPU: 'RX 7800 XT 16GB', Ollama: '✅ (ROCm)', 'LM Studio': '⚠️ 要確認', vLLM: '⚠️ 要確認', 'Text Gen WebUI': '⚠️ 要確認', 'CUDAファインチューニング': '❌' },
        ],
      },
      powerAndCooling: {
        title: '消費電力とシステム要件',
        content: 'GPUの消費電力によって必要な電源とケースが決まります。必要な電源容量とコネクタは、お使いのモデルについてメーカーの推奨を確認してください。',
        items: [
          'RTX 3060 12GB：170W；[NVIDIAの仕様](https://www.nvidia.com/en-us/geforce/graphics-cards/30-series/rtx-3060-3060ti/)ではシステム電源550W、8ピンコネクタ1本；他社製カードは異なる場合があります',
          'Intel Arc B580 12GB：190W——[Intelの仕様](https://www.intel.com/content/www/us/en/products/sku/241598/intel-arc-b580-graphics/specifications.html)では電源は最低600W、8ピンコネクタ1本です。他社製モデルは異なる場合があります',
          'RX 7800 XT 16GB：263W；[AMDの仕様](https://www.amd.com/en/products/graphics/desktops/radeon/7000-series/amd-radeon-rx-7800-xt.html)では700W以上の電源と8ピンコネクタ2本；他社製カードは異なる場合があります',
        ],
      },
      faq: {
        id: 'faq',
        faqs: [
          { q: '8GB VRAMはローカルLLMに十分ですか？', a: '8GBあればQ4の7B・8Bモデルには十分ですが、14BモデルをすべてVRAMに収めることはできません。Q4の14BはOllamaで約9.3GBあるため、一部がCPUで処理され、溢れる量に応じて速度は大幅に低下するのが一般的です。ローカルLLM利用では、実用上の最低ラインとして12GB、余裕を持つなら16GBをおすすめします。' },
          {
            q: '中古RTX 3090は今でも$500以下で買えますか？',
            a: 'いいえ。中古RTX 3090はこの予算を大きく超えます。eBay米国の成約199件の中央値は$1,700でした（送料込み、2026年12月23日確認、[Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)）。$500以下でのおすすめは中古RTX 3060 12GBです。3090の魅力は24GBのVRAMで、Q4で約18〜20GBを要する30BクラスへのCUDAルートです。中古RX 7900 XTXも24GBで、同じ調査の成約49件の中央値は$1,275ですが、CUDAはありません。日本での価格は異なる場合があります。',
          },
          {
            q: 'AMD GPUはローカルAIに使えますか？',
            a: 'はい、ただし注意点があります。[OllamaのGPUドキュメント](https://docs.ollama.com/gpu)はRX 7800 XTをLinuxとWindowsのROCmドライバー対応として掲載しています。AMDはNVIDIAのCUDAではなくROCmを使うため、ファインチューニングを含め使うツールの対応を確認してください。中古RX 7800 XTの中央値は$645（2026年12月31日まで34件、pcprice.watch、[InsiderLLM](https://insiderllm.com/guides/used-gpu-buying-guide-local-ai/)経由）で$500超です。ファインチューニングや設定の手軽さを重視するなら、中古RTX 3060 12GBを選びます。',
          },
          {
            q: 'AI用のIntel Arc GPUはどうですか？',
            a: 'Arc B580は12GBの選択肢で、新品はMicro Centerで$379.99（2027年1月1日、[vga.live](https://vga.live/gpus/arc-b580)）、中古の中央値は$402です（[Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)）。制約はソフトです。[OllamaのGPUドキュメント](https://docs.ollama.com/gpu)はArcを製品名で挙げず、[vLLMのドキュメント](https://docs.vllm.ai/en/latest/getting_started/installation/gpu/)はIntel GPU対応を初期段階としています。LoRAのファインチューニングには中古RTX 3060 12GBを選びます。',
          },
          {
            q: '$500以下のGPU1枚で70Bモデルを実行できますか？',
            a: 'フル速度では不可能です。RTX 3090（24GB）でさえ、70B Q4（約43GB）を完全にVRAMに収めることはできません。llama.cppのCPUオフロードを使えばGPU VRAMとシステムRAMにモデルを分割できますが、その場合の生成速度はVRAMに収まるモデルを大きく下回り、対話的な用途には実用的ではありません。70Bモデルは、24GBカード2枚（RTX 3090×2枚で計48GB）またはクラウド推論で動かすのが現実的です。',
          },
          {
            q: '新しいGPU（RTX 5060 Ti）はこれらを時代遅れにしますか？',
            a: 'この予算ではそうなりません。新品のRTX 5060 Ti 16GBは2027年1月1日時点でMicro Centerの店頭価格が$769.99でした（[rtx.live](https://rtx.live/gpus/geforce-rtx-5060-ti-16gb)）。VRAMは16GB、定価は$429です。信頼できる販売店が$500未満で出すなら検討する価値があります。',
          },
          {
            q: '中古のRTX 4060 Ti 16GBはいくらですか？',
            a: '約$680です。eBay米国の成約27件の中央値（送料込み、2026年12月23日確認、[Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)）で、$500の予算を超えます。件数が少ないため、出品中ではなく成約済みを確認し、16GB版かどうかも確かめてください。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[ローカルLLM向けベストGPU](/ja/local-llms/best-gpus-for-local-llms) -- ローカルLLM向けベストGPU',
          '[ローカルLLM向けベスト低価格GPU](/ja/local-llms/best-budget-gpus-local-llm) -- ローカルLLM向けベスト低価格GPU',
          '[ローカルLLMに必要なVRAM量は？](/ja/local-llms/how-much-vram-local-llm) -- 必要なVRAM量の目安',
          '[ローカルLLM VRAMカリキュレーター](/ja/local-llms/vram-calculator-local-llm) -- ローカルLLM VRAMカリキュレーター',
          '[ローカルLLM向け中古GPU購入ガイド](/ja/local-llms/used-gpus-for-local-llms) -- ローカルLLM向け中古GPU購入ガイド',
          '[24 GBカードを数ドルでレンタル](/ja/power-local-llm/best-cloud-gpu-providers) -- GPUレンタル事業者の比較。購入前に大きなカードを試すために。',
        ],
      },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: '8GB VRAMはローカルLLMに十分ですか？',
          acceptedAnswer: { '@type': 'Answer', text: '8GBあればQ4の7B・8Bモデルには十分ですが、14BモデルをすべてVRAMに収めることはできません。Q4の14BはOllamaで約9.3GBあるため、一部がCPUで処理され、溢れる量に応じて速度は大幅に低下するのが一般的です。ローカルLLM利用では、実用上の最低ラインとして12GB、余裕を持つなら16GBをおすすめします。' },
        },
        {
          '@type': 'Question',
          name: '中古RTX 3090は今でも$500以下で買えますか？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'いいえ。中古RTX 3090はこの予算を大きく超えます。eBay米国の成約199件の中央値は$1,700でした（送料込み、2026年12月23日確認、Can I Run Local）。$500以下でのおすすめは中古RTX 3060 12GBです。3090の魅力は24GBのVRAMで、Q4で約18〜20GBを要する30BクラスへのCUDAルートです。中古RX 7900 XTXも24GBで、同じ調査の成約49件の中央値は$1,275ですが、CUDAはありません。日本での価格は異なる場合があります。',
          },
        },
        {
          '@type': 'Question',
          name: 'AMD GPUはローカルAIに使えますか？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'はい、ただし注意点があります。OllamaのGPUドキュメントはRX 7800 XTをLinuxとWindowsのROCmドライバー対応として掲載しています。AMDはNVIDIAのCUDAではなくROCmを使うため、ファインチューニングを含め使うツールの対応を確認してください。中古RX 7800 XTの中央値は$645（2026年12月31日まで34件、pcprice.watch、InsiderLLM経由）で$500超です。ファインチューニングや設定の手軽さを重視するなら、中古RTX 3060 12GBを選びます。',
          },
        },
        {
          '@type': 'Question',
          name: 'AI用のIntel Arc GPUはどうですか？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Arc B580は12GBの選択肢で、新品はMicro Centerで$379.99（2027年1月1日、vga.live）、中古の中央値は$402です（Can I Run Local）。制約はソフトです。OllamaのGPUドキュメントはArcを製品名で挙げず、vLLMのドキュメントはIntel GPU対応を初期段階としています。LoRAのファインチューニングには中古RTX 3060 12GBを選びます。',
          },
        },
        {
          '@type': 'Question',
          name: '$500以下のGPU1枚で70Bモデルを実行できますか？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'フル速度では不可能です。RTX 3090（24GB）でさえ、70B Q4（約43GB）を完全にVRAMに収めることはできません。llama.cppのCPUオフロードを使えばGPU VRAMとシステムRAMにモデルを分割できますが、その場合の生成速度はVRAMに収まるモデルを大きく下回り、対話的な用途には実用的ではありません。70Bモデルは、24GBカード2枚（RTX 3090×2枚で計48GB）またはクラウド推論で動かすのが現実的です。',
          },
        },
        {
          '@type': 'Question',
          name: '新しいGPU（RTX 5060 Ti）はこれらを時代遅れにしますか？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'この予算ではそうなりません。新品のRTX 5060 Ti 16GBは2027年1月1日時点でMicro Centerの店頭価格が$769.99でした（rtx.live）。VRAMは16GB、定価は$429です。信頼できる販売店が$500未満で出すなら検討する価値があります。',
          },
        },
        {
          '@type': 'Question',
          name: '中古のRTX 4060 Ti 16GBはいくらですか？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '約$680です。eBay米国の成約27件の中央値（送料込み、2026年12月23日確認、Can I Run Local）で、$500の予算を超えます。件数が少ないため、出品中ではなく成約済みを確認し、16GB版かどうかも確かめてください。',
          },
        },
      ],
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: '500ドル以下のLLM推論向けGPUランキング（2026年）',
      numberOfItems: 3,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'NVIDIA RTX 3060 12GB（中古）', description: '編集部推奨 — VRAM 12GB、CUDA、中古中央値約$357' },
        { '@type': 'ListItem', position: 2, name: 'Intel Arc B580 12GB', description: 'VRAM 12GBの新品代替カード、$379.99' },
        { '@type': 'ListItem', position: 3, name: 'AMD Radeon RX 7800 XT 16GB（中古）', description: '16GBへのステップアップ — 中古中央値$645' },
      ],
    },
    schema: {
      '@type': 'TechArticle',
      headline: '500ドル以下のLLM推論向けGPUおすすめランキング（2026年）',
      datePublished: '2026-05-26',
      dateModified: '2026-11-28',
      url: 'https://www.promptquorum.com/ja/local-llms/best-gpu-for-llm-inference-under-500',
      inLanguage: 'ja',
    },
  },
  zh: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-05-22',
    last_full_refresh: '2026-11-22',
    designSkin: 'hub',
    theme: 'Hardware & Performance',
    title: '2026年500美元以下LLM推理最佳GPU排行',
    seoTitle: '$500以下本地LLM显卡推荐：二手RTX 3060',
    metaDescription: '$500以下LLM推理最值得买的显卡是约$357的二手RTX 3060 12GB：12GB显存、CUDA，Qwen3 14B可达31–35 tok/s。新卡约$390起。',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: true,
    affiliateLinks: [
      { url: 'https://www.amazon.com/s?k=RTX+3060+12GB', productName: 'RTX 3060 12GB（二手）', productCategory: 'gpu', priceRange: '二手中位数$357（美国，2026年12月）；新卡$390起', label: '查看RTX 3060 12GB价格 →' },
      { url: 'https://www.amazon.com/s?k=Intel+Arc+B580', productName: 'Intel Arc B580 12GB', productCategory: 'gpu', priceRange: '全新$380（美国门店价，2027年1月1日）', label: '查看Intel Arc B580 12GB价格 →' },
      { url: 'https://www.amazon.com/s?k=RX+7800+XT+16GB', productName: 'RX 7800 XT 16GB（二手）', productCategory: 'gpu', priceRange: '二手中位数$645（美国，2026年12月）', label: '查看RX 7800 XT 16GB价格 →' },
    ],
    publishDate: '2026-05-26',
    leadAnswerBlock: '**$500以下LLM推理最佳显卡是约$357的二手RTX 3060 12GB：Qwen3 14B可达31–35 tok/s，Qwen3 8B可达55–61 tok/s。买新卡就选同一张卡，约$390起。**我们按显存、软件支持和价格依据排序。速度为其他媒体在Q4、4K上下文下的实测（[Hardware Corner](https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/), [ComputingForGeeks](https://computingforgeeks.com/best-gpu-under-500-ai/)）；上下文越长越慢。二手价为eBay美国站232笔成交中位数（含运费），2026年12月23日核对（[Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)）；新卡价为2027年1月1日Micro Center门店价格（[rtx.live](https://rtx.live/gpus/geforce-rtx-3060)）。价格以美元计，各地区价格可能不同。',
    quickAnswerTop: {
      question: '$500以下跑本地大模型最好的GPU是什么？',
      answer: '**首选是约$357的二手RTX 3060 12GB。**它有12GB显存和CUDA，Q4、4K上下文下运行Qwen3 14B可达31–35 tok/s（[Hardware Corner](https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/), [ComputingForGeeks](https://computingforgeeks.com/best-gpu-under-500-ai/)）。价格为eBay美国站232笔成交中位数，2026年12月23日核对（[Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)）。同款新卡约$390起，Intel Arc B580 12GB为$379.99。各地区价格可能不同。',
      bullets: [
        '**本站首选：** 二手RTX 3060 12GB，约$357，Qwen3 14B达31–35 tok/s',
        '**买新卡：** RTX 3060 12GB约$390起；Arc B580 12GB $379.99',
        '**升到16GB：** 二手RX 7800 XT，中位数$645',
        '**升到24GB：** 二手RTX 3090，中位数$1,700',
      ],
      updatedDate: '2026-11-28',
    },
    sections: {
      tldr: {
        isTldr: true,
        items: [
          '**$500以下最佳显卡：约$357的二手RTX 3060 12GB，12GB显存、CUDA，Qwen3 14B达31–35 tok/s（Q4，4K上下文）**',
          '新卡：RTX 3060 12GB约$390起，或Intel Arc B580 12GB $379.99（Micro Center，2027年1月1日）',
          '16GB：二手RX 7800 XT中位数$645；较早的RX 6800 16GB约$490',
          '二手RTX 4060 Ti 16GB：约$680，超出本预算',
          '二手RTX 3090（24GB）：约$1,700',
          '所有价格均为美国价格并注明依据。速度来自其他媒体实测，PromptQuorum未对这些显卡做基准测试。',
        ],
      },
      rankedList: {
        title: '500美元以下LLM推理GPU排名',
        snippetBlocks: [
          { type: 'one-sentence', text: '$500以下本地LLM推理最佳显卡是约$357的二手RTX 3060 12GB：12GB显存、支持CUDA，Qwen3 14B可达31–35 tok/s。' },
          { type: 'plain-terms', text: 'GPU显存决定了你能在本地运行哪些AI模型。16GB显存可运行Q4的14B模型，并为更长上下文留出余量。24GB（二手RTX 3090）支持30B模型。8GB显存建议以Q4的7B–8B模型为主。' },
        ],
        rankedItems: [
          {
            rank: 1,
            title: '二手RTX 3060 12GB — 本站首选',
            content: '二手NVIDIA GeForce RTX 3060 12GB是本站的编辑首选，约$357，为eBay美国站232笔成交中位数（含运费），2026年12月23日核对（[Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)）。Q4、4K上下文下，Qwen3 14B达31–35 tok/s，Qwen3 8B达55–61 tok/s（[Hardware Corner](https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/), [ComputingForGeeks](https://computingforgeeks.com/best-gpu-under-500-ai/)）。在32K上下文下，ComputingForGeeks实测14B降至12.1 tok/s。14B模型Q4可装入12GB，Q8则不行。本站认为，凭借CUDA，它是三张卡中工具支持最省心的，包括LoRA微调；请查阅各项目文档。[Ollama GPU文档](https://docs.ollama.com/gpu)将其列为受支持显卡。2027年1月1日新卡价格为Micro Center $390、Newegg $400、Amazon $460（[rtx.live](https://rtx.live/gpus/geforce-rtx-3060)）。二手卡存在成色和保修风险，请在退货期内测试。各地区价格可能不同。',
            affiliateLinks: [
              { label: '在京东查看RTX 3060 12GB', url: 'https://search.jd.com/Search?keyword=RTX+3060+12GB' },
              { label: '在淘宝查看RTX 3060 12GB', url: 'https://s.taobao.com/search?q=RTX+3060+12GB' },
            ],
          },
          {
            rank: 2,
            title: 'Intel Arc B580 12GB — 新卡备选',
            content: 'Intel Arc B580 12GB是买新卡的另一条路：2027年1月1日Micro Center门店价$379.99（[vga.live](https://vga.live/gpus/arc-b580)）。二手方面，eBay美国站32笔成交中位数为$402，2026年12月23日核对（[Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)）。排第二是因为软件支持：[Ollama GPU文档](https://docs.ollama.com/gpu)未按型号列出Arc，并把Vulkan描述为额外的GPU支持，请确认你的工具能运行。',
            affiliateLinks: [
              { label: '在京东查看Intel Arc B580 12GB', url: 'https://search.jd.com/Search?keyword=Intel+Arc+B580' },
              { label: '在淘宝查看Intel Arc B580 12GB', url: 'https://s.taobao.com/search?q=Intel+Arc+B580' },
            ],
          },
          {
            rank: 3,
            title: '二手RX 7800 XT 16GB — 升级到16GB',
            content: '二手AMD Radeon RX 7800 XT提供16GB显存，可用更长的上下文。截至2026年12月31日的30天内，eBay美国站34笔成交中位数为$645（不含邮费，[InsiderLLM 二手 GPU 选购指南](https://insiderllm.com/guides/used-gpu-buying-guide-local-ai/)中的pcprice.watch数据），因此要准备超过$500。若想用$500左右买到16GB，同一来源显示较早的RX 6800 16GB约$490（32笔，不含邮费）。[Ollama GPU文档](https://docs.ollama.com/gpu)列出RX 7800 XT支持Linux和Windows的ROCm驱动。AMD使用ROCm而非NVIDIA的CUDA，请确认你要用的每个工具（包括微调）都支持该卡。',
            affiliateLinks: [{ label: '在京东查看RX 7800 XT 16GB', url: 'https://search.jd.com/Search?keyword=RX+7800+XT+16GB' }],
          },
        ],
      },
      benchmarkTable: {
        title: '显卡对比——价格依据与容量',
        content: '下表列出显存、价格和模型容量；PromptQuorum未对这些显卡做基准测试。RTX 3060和Arc B580的二手价为[Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)的成交中位数；RX 7800 XT为[InsiderLLM](https://insiderllm.com/guides/used-gpu-buying-guide-local-ai/)引用的pcprice.watch不含邮费中位数，口径不完全一致。新卡价为2027年1月1日门店价格（[rtx.live](https://rtx.live/gpus/geforce-rtx-3060)、[vga.live](https://vga.live/gpus/arc-b580)）。超过$500的有：二手RTX 3090（中位数$1,700）、二手RTX 4060 Ti 16GB（中位数$680）、全新RTX 5060 Ti 16GB（Micro Center $769.99，[rtx.live](https://rtx.live/gpus/geforce-rtx-5060-ti-16gb)）和二手RTX 4070（12月10–11日转售挂牌价$649.99起，[BuySellRAM](https://www.buysellram.com/blog/nvidia-consumer-gpu-market-update/)）。各地区价格可能不同。',
        columns: ['GPU', '显存', '常见价格', '最大模型'],
        rows: [
          { GPU: 'RTX 3060 12GB（二手） ★', '显存': '12GB', '常见价格': '二手$357 / 全新$390', '最大模型': '14B (Q4)' },
          { GPU: 'Intel Arc B580 12GB', '显存': '12GB', '常见价格': '全新$380 / 二手$402', '最大模型': '14B (Q4)' },
          { GPU: 'RX 7800 XT 16GB（二手）', '显存': '16GB', '常见价格': '二手$645', '最大模型': '14B (Q4，上下文更充裕)' },
        ],
      },
      methodology: {
        title: '我们如何挑选这些GPU',
        content: '筛选条件：至少12GB显存、有文档或公开报告的本地模型运行方式、价格在$500左右或以下。排序是基于显存、软件支持和价格依据的编辑选择，PromptQuorum未做基准测试。所有价格均为美国价格。二手成交中位数：[Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)（eBay美国站，含运费，2026年12月23日）以及[InsiderLLM 二手 GPU 选购指南](https://insiderllm.com/guides/used-gpu-buying-guide-local-ai/)中的pcprice.watch数据（不含邮费，截至2026年12月31日）。新卡门店价（2027年1月1日）：[rtx.live](https://rtx.live/gpus/geforce-rtx-3060)和[vga.live](https://vga.live/gpus/arc-b580)。速度：[Hardware Corner](https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/), [ComputingForGeeks](https://computingforgeeks.com/best-gpu-under-500-ai/)（Q4）。市场报道将2026年的涨价与内存短缺联系在一起（[InsiderLLM价格追踪](https://insiderllm.com/guides/nvidia-gpu-prices-rising/)）。',
      },
      vramGuide: {
        title: '按模型规模划分的显存需求',
        snippetBlocks: [
          { type: 'one-sentence', text: '显存需求：7B模型需要约4–5GB（Q4）或约7–8GB（Q8）；14B模型需要约9–10GB（Q4）或约16GB（Q8）；30B模型需要约18–20GB（Q4）；70B模型需要约43GB（Q4）。' },
          { type: 'plain-terms', text: '可以把显存理解为AI模型专用的内存。模型必须完全放入显存才能快速推理。如果溢出到CPU内存（称为"卸载"），速度通常会大幅下降，降幅往往很大，具体取决于溢出多少。Q4量化相比Q8体积约缩小40–50%，质量损失很小。' },
        ],
        items: [
          '7B模型Q4：约4.5GB显存——本榜单任意一款GPU都能轻松运行',
          '7B模型Q8：约7.5GB显存——本榜单所有GPU均可运行',
          '13B模型Q4：[Ollama中约7.4GB](https://ollama.com/library/llama2:13b)——本榜单所有GPU均可运行',
          '14B模型Q8：[Ollama标注Qwen3 14B为16GB](https://ollama.com/library/qwen3/tags)——加上上下文需要超过16GB，本页三张卡都无法将其完全装入显存',
          '30B模型Q4：约19GB显存——要轻松运行需要24GB显卡，如二手RTX 3090',
          '70B模型Q4：[Ollama中约43GB](https://ollama.com/library/llama3.3:70b)——需要双GPU或CPU卸载',
        ],
      },
      decisionMatrix: {
        title: '你应该买哪款GPU？',
        content: '根据你的主要用途参考以下决策指南：',
        items: [
          '**预算内要CUDA** → 二手RTX 3060 12GB约$357，或新卡约$390起。',
          '**第二个新卡选项** → Intel Arc B580 12GB $379.99，前提是你的工具支持。',
          '**需要16GB** → 二手RX 7800 XT（中位数$645），或较早的RX 6800 16GB约$490（不含邮费）。',
          '**需要跑30B模型？** → 选24GB显卡，如二手RTX 3090，中位数$1,700。',
          '**Windows用户** → 我们认为带CUDA的二手RTX 3060 12GB更省心。',
          '**测试需要超过12 GB显存？** 与其放宽预算，不如[花几美元租用24 GB显卡](/zh/power-local-llm/best-cloud-gpu-providers)，看看更大的模型是否值得。',
        ],
      },
      softwareCompat: {
        title: '各GPU的软件兼容性',
        content: '支持情况变化很快，请查看各项目文档。[Ollama GPU文档](https://docs.ollama.com/gpu)列出了RTX 3060和RX 7800 XT，未按名称列出Arc显卡。',
        columns: ['GPU', 'Ollama', 'LM Studio', 'vLLM', 'Text Gen WebUI', 'CUDA微调'],
        rows: [
          { GPU: 'RTX 3060 12GB', Ollama: '✅', 'LM Studio': '✅', vLLM: '✅', 'Text Gen WebUI': '✅', 'CUDA微调': '✅' },
          { GPU: 'Intel Arc B580 12GB', Ollama: '⚠️ Vulkan', 'LM Studio': '⚠️ 请查文档', vLLM: '⚠️ 部分支持', 'Text Gen WebUI': '⚠️ 请查文档', 'CUDA微调': '❌' },
          { GPU: 'RX 7800 XT 16GB', Ollama: '✅ (ROCm)', 'LM Studio': '⚠️ 请查文档', vLLM: '⚠️ 请查文档', 'Text Gen WebUI': '⚠️ 请查文档', 'CUDA微调': '❌' },
        ],
      },
      powerAndCooling: {
        title: '功耗与系统要求',
        content: 'GPU功耗决定了你需要的电源和机箱。具体电源功率和接口请以厂商对你所购型号的推荐为准。',
        items: ['RTX 3060 12GB：170W；[NVIDIA规格](https://www.nvidia.com/en-us/geforce/graphics-cards/30-series/rtx-3060-3060ti/)要求系统电源550W、一个8针接口；第三方显卡可能不同', 'Intel Arc B580 12GB：190W——[Intel规格](https://www.intel.com/content/www/us/en/products/sku/241598/intel-arc-b580-graphics/specifications.html)标明电源至少600W、一个8针接口；各品牌型号可能不同', 'RX 7800 XT 16GB：263W；[AMD规格](https://www.amd.com/en/products/graphics/desktops/radeon/7000-series/amd-radeon-rx-7800-xt.html)建议至少700W电源、两个8针接口；第三方显卡可能不同'],
      },
      faq: {
        id: 'faq',
        faqs: [
          { q: '8GB显存跑本地大模型够用吗？', a: '8GB显存足够运行Q4的7B和8B模型，但无法把14B模型完全装入显存。Q4的14B模型在Ollama中约9.3GB，因此会有一部分在CPU上运行，速度通常大幅下降，具体取决于溢出多少。本地运行大模型，本站建议以12GB为实用最低配置，16GB则更从容。' },
          {
            q: '二手RTX 3090还能以$500以下买到吗？',
            a: '不能。二手RTX 3090远超该预算：eBay美国站199笔成交中位数为$1,700（含运费），2026年12月23日核对（[Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)）。$500以下本站首选二手RTX 3060 12GB。3090的吸引力在于24GB显存：它是通往30B级模型的CUDA路线，这类模型Q4下约需18–20GB。二手RX 7900 XTX同样有24GB，同一批数据中49笔成交中位数为$1,275，但没有CUDA。各地区价格可能不同。',
          },
          {
            q: 'AMD显卡能用于本地AI吗？',
            a: '可以，但有注意事项。[Ollama GPU文档](https://docs.ollama.com/gpu)列出RX 7800 XT支持Linux和Windows的ROCm驱动。AMD使用ROCm而非NVIDIA的CUDA，请确认你要用的每个工具（包括微调）都支持该卡。二手RX 7800 XT中位数为$645（截至2026年12月31日34笔，pcprice.watch，经[InsiderLLM](https://insiderllm.com/guides/used-gpu-buying-guide-local-ai/)引用），高于$500。若要微调或少折腾，本站选二手RTX 3060 12GB。',
          },
          {
            q: 'AI用的Intel Arc显卡怎么样？',
            a: 'Arc B580是12GB选项，Micro Center全新$379.99（2027年1月1日，[vga.live](https://vga.live/gpus/arc-b580)），二手中位数$402（[Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)）。限制在软件：[Ollama GPU文档](https://docs.ollama.com/gpu)未按型号列出Arc，[vLLM文档](https://docs.vllm.ai/en/latest/getting_started/installation/gpu/)称Intel GPU支持尚处于初期。做LoRA微调，本站选二手RTX 3060 12GB。',
          },
          { q: '单块500美元以下的GPU能跑70B模型吗？', a: '无法流畅运行。即使是RTX 3090（24GB）也无法将70B Q4（约43GB）完全装入显存。用llama.cpp进行CPU卸载可以分割模型，但此时生成速度远低于完全放进显存的模型，交互使用并不实用。在GPU上运行70B模型需要两张24GB显卡（如2×RTX 3090共48GB）或云推理服务。' },
          {
            q: '新款GPU（RTX 5060 Ti）会让这些显卡过时吗？',
            a: '在这个预算内不会：全新RTX 5060 Ti 16GB在2027年1月1日的Micro Center门店价为$769.99（[rtx.live](https://rtx.live/gpus/geforce-rtx-5060-ti-16gb)）。它有16GB显存，首发价$429。如果可靠卖家以低于$500出售，值得考虑。',
          },
          {
            q: '二手RTX 4060 Ti 16GB多少钱？',
            a: '约$680：eBay美国站27笔成交中位数（含运费），2026年12月23日核对（[Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)），超出$500预算。样本较小，请查看已成交记录（而非在售挂牌），并确认是16GB版本。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[本地LLM最佳GPU](/zh/local-llms/best-gpus-for-local-llms) -- 本地LLM最佳GPU',
          '[本地LLM最佳低价GPU](/zh/local-llms/best-budget-gpus-local-llm) -- 本地LLM最佳低价GPU',
          '[本地LLM需要多少VRAM？](/zh/local-llms/how-much-vram-local-llm) -- 本地LLM需要多少VRAM？',
          '[本地LLM VRAM计算器](/zh/local-llms/vram-calculator-local-llm) -- 本地LLM VRAM计算器',
          '[为本地LLM购买二手GPU](/zh/local-llms/used-gpus-for-local-llms) -- 为本地LLM购买二手GPU',
          '[花几美元租用24 GB显卡](/zh/power-local-llm/best-cloud-gpu-providers) -- GPU租用服务商对比，可在购买前试用更大的显卡。',
        ],
      },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: '8GB显存跑本地大模型够用吗？',
          acceptedAnswer: { '@type': 'Answer', text: '8GB显存足够运行Q4的7B和8B模型，但无法把14B模型完全装入显存。Q4的14B模型在Ollama中约9.3GB，因此会有一部分在CPU上运行，速度通常大幅下降，具体取决于溢出多少。本地运行大模型，本站建议以12GB为实用最低配置，16GB则更从容。' },
        },
        {
          '@type': 'Question',
          name: '二手RTX 3090还能以$500以下买到吗？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '不能。二手RTX 3090远超该预算：eBay美国站199笔成交中位数为$1,700（含运费），2026年12月23日核对（Can I Run Local）。$500以下本站首选二手RTX 3060 12GB。3090的吸引力在于24GB显存：它是通往30B级模型的CUDA路线，这类模型Q4下约需18–20GB。二手RX 7900 XTX同样有24GB，同一批数据中49笔成交中位数为$1,275，但没有CUDA。各地区价格可能不同。',
          },
        },
        {
          '@type': 'Question',
          name: 'AMD显卡能用于本地AI吗？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '可以，但有注意事项。Ollama GPU文档列出RX 7800 XT支持Linux和Windows的ROCm驱动。AMD使用ROCm而非NVIDIA的CUDA，请确认你要用的每个工具（包括微调）都支持该卡。二手RX 7800 XT中位数为$645（截至2026年12月31日34笔，pcprice.watch，经InsiderLLM引用），高于$500。若要微调或少折腾，本站选二手RTX 3060 12GB。',
          },
        },
        {
          '@type': 'Question',
          name: 'AI用的Intel Arc显卡怎么样？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Arc B580是12GB选项，Micro Center全新$379.99（2027年1月1日，vga.live），二手中位数$402（Can I Run Local）。限制在软件：Ollama GPU文档未按型号列出Arc，vLLM文档称Intel GPU支持尚处于初期。做LoRA微调，本站选二手RTX 3060 12GB。',
          },
        },
        {
          '@type': 'Question',
          name: '单块500美元以下的GPU能跑70B模型吗？',
          acceptedAnswer: { '@type': 'Answer', text: '无法流畅运行。即使是RTX 3090（24GB）也无法将70B Q4（约43GB）完全装入显存。用llama.cpp进行CPU卸载可以分割模型，但此时生成速度远低于完全放进显存的模型，交互使用并不实用。在GPU上运行70B模型需要两张24GB显卡（如2×RTX 3090共48GB）或云推理服务。' },
        },
        {
          '@type': 'Question',
          name: '新款GPU（RTX 5060 Ti）会让这些显卡过时吗？',
          acceptedAnswer: { '@type': 'Answer', text: '在这个预算内不会：全新RTX 5060 Ti 16GB在2027年1月1日的Micro Center门店价为$769.99（rtx.live）。它有16GB显存，首发价$429。如果可靠卖家以低于$500出售，值得考虑。' },
        },
        {
          '@type': 'Question',
          name: '二手RTX 4060 Ti 16GB多少钱？',
          acceptedAnswer: { '@type': 'Answer', text: '约$680：eBay美国站27笔成交中位数（含运费），2026年12月23日核对（Can I Run Local），超出$500预算。样本较小，请查看已成交记录（而非在售挂牌），并确认是16GB版本。' },
        },
      ],
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: '2026年500美元以下LLM推理最佳GPU排行',
      numberOfItems: 3,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'NVIDIA RTX 3060 12GB（二手）', description: '编辑首选 — 12GB显存、CUDA，二手中位数约$357' },
        { '@type': 'ListItem', position: 2, name: 'Intel Arc B580 12GB', description: '12GB新卡备选，$379.99' },
        { '@type': 'ListItem', position: 3, name: 'AMD Radeon RX 7800 XT 16GB（二手）', description: '升级到16GB — 二手中位数$645' },
      ],
    },
    schema: {
      '@type': 'TechArticle',
      headline: '2026年500美元以下LLM推理最佳GPU排行',
      datePublished: '2026-05-26',
      dateModified: '2026-11-28',
      url: 'https://www.promptquorum.com/zh/local-llms/best-gpu-for-llm-inference-under-500',
      inLanguage: 'zh',
    },
  },
  ko: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-05-22',
    last_full_refresh: '2026-11-22',
    designSkin: 'hub',
    theme: '하드웨어 & 성능',
    title: '500달러 이하 LLM 추론용 최고 GPU 순위 (2026년)',
    seoTitle: '$500 이하 로컬 LLM GPU (2026): 중고 RTX 3060',
    metaDescription: '$500 이하 LLM 추론용 최고의 GPU는 약 $357의 중고 RTX 3060 12GB입니다. 12GB VRAM, CUDA, Qwen3 14B 31–35 tok/s. 새 제품은 약 $390부터.',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: true,
    affiliateLinks: [
      { url: 'https://www.amazon.com/s?k=RTX+3060+12GB', productName: 'RTX 3060 12GB(중고)', productCategory: 'gpu', priceRange: '중고 중앙값 $357 (미국, 2026년 12월), 새 제품 $390부터', label: 'RTX 3060 12GB 가격 확인 →' },
      { url: 'https://www.amazon.com/s?k=Intel+Arc+B580', productName: 'Intel Arc B580 12GB', productCategory: 'gpu', priceRange: '새 제품 $380 (미국 매장가, 2027년 1월 1일)', label: 'Intel Arc B580 12GB 가격 확인 →' },
      { url: 'https://www.amazon.com/s?k=RX+7800+XT+16GB', productName: 'RX 7800 XT 16GB (중고)', productCategory: 'gpu', priceRange: '중고 중앙값 $645 (미국, 2026년 12월)', label: 'RX 7800 XT 16GB 가격 확인 →' },
    ],
    publishDate: '2026-05-26',
    leadAnswerBlock: '**$500 이하 LLM 추론용 최고의 GPU는 약 $357의 중고 RTX 3060 12GB입니다. Qwen3 14B를 31–35 tok/s, Qwen3 8B를 55–61 tok/s로 실행합니다. 새 제품을 산다면 같은 카드를 약 $390부터 고르세요.** VRAM, 소프트웨어 지원, 가격 근거로 순위를 정했습니다. 속도는 다른 매체가 Q4, 컨텍스트 4K에서 실측한 값이며([Hardware Corner](https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/), [ComputingForGeeks](https://computingforgeeks.com/best-gpu-under-500-ai/)), 컨텍스트가 길면 느려집니다. 중고 가격은 eBay 미국 체결 232건의 중앙값(배송비 포함, 2026년 12월 23일 확인, [Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a))이고, 새 제품 가격은 2027년 1월 1일 Micro Center 매장가 기준([rtx.live](https://rtx.live/gpus/geforce-rtx-3060))입니다. 가격은 미국 달러 기준이며 한국 내 가격은 다를 수 있습니다.',
    quickAnswerTop: {
      question: '$500 이하에서 LLM을 로컬로 실행하기에 가장 좋은 GPU는 무엇입니까?',
      answer: '**가장 좋은 선택은 약 $357의 중고 RTX 3060 12GB입니다.** 12GB VRAM과 CUDA를 제공하고, Q4와 컨텍스트 4K에서 Qwen3 14B를 31–35 tok/s로 실행합니다([Hardware Corner](https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/), [ComputingForGeeks](https://computingforgeeks.com/best-gpu-under-500-ai/)). 가격은 eBay 미국 체결 232건의 중앙값입니다(2026년 12월 23일 확인, [Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). 같은 카드의 새 제품은 약 $390부터이고 Intel Arc B580 12GB는 $379.99입니다. 한국 내 가격은 다를 수 있습니다.',
      bullets: [
        '**저희의 선택:** 중고 RTX 3060 12GB — 약 $357, Qwen3 14B 31–35 tok/s',
        '**새 제품:** RTX 3060 12GB 약 $390부터, Arc B580 12GB $379.99',
        '**16GB로 올리기:** 중고 RX 7800 XT — 중앙값 $645',
        '**24GB로 올리기:** 중고 RTX 3090 — 중앙값 $1,700',
      ],
      updatedDate: '2026-11-28',
    },
    sections: {
      tldr: {
        isTldr: true,
        items: [
          '**$500 이하 최고의 GPU: 약 $357의 중고 RTX 3060 12GB. 12GB VRAM, CUDA, Qwen3 14B 31–35 tok/s (Q4, 컨텍스트 4K)**',
          '새 제품: RTX 3060 12GB 약 $390부터, 또는 Intel Arc B580 12GB $379.99 (Micro Center, 2027년 1월 1일)',
          '16GB: 중고 RX 7800 XT 중앙값 $645, 이전 세대 RX 6800 16GB 약 $490',
          '중고 RTX 4060 Ti 16GB: 약 $680으로 예산 초과',
          '중고 RTX 3090 (24GB): 약 $1,700',
          '모든 가격은 미국 기준이며 근거를 밝혔습니다. 속도는 다른 매체의 실측값이며 PromptQuorum은 이 카드들을 벤치마크하지 않았습니다.',
        ],
      },
      rankedList: {
        title: '500달러 이하 LLM 추론 GPU 순위',
        snippetBlocks: [
          { type: 'one-sentence', text: '$500 이하 로컬 LLM 추론용 최고의 GPU는 약 $357의 중고 RTX 3060 12GB입니다. 12GB VRAM과 CUDA를 지원하며 Qwen3 14B를 31–35 tok/s로 실행합니다.' },
          { type: 'plain-terms', text: 'GPU VRAM은 어떤 AI 모델을 실행할 수 있는지 결정합니다. 16GB GPU는 14B 모델을 Q4로 실행하면서 긴 컨텍스트에 쓸 여유가 더 있습니다. 24GB GPU(중고 RTX 3090 등)는 30B급 모델을 Q4로 실행합니다. 8GB라면 Q4 기준 7B–8B 모델을 염두에 두세요.' },
        ],
        rankedItems: [
          {
            rank: 1,
            title: '중고 RTX 3060 12GB — 저희의 선택',
            content: '중고 NVIDIA GeForce RTX 3060 12GB는 약 $357의 편집부 추천 카드입니다. eBay 미국 체결 232건의 중앙값(배송비 포함, 2026년 12월 23일 확인, [Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a))입니다. Q4와 컨텍스트 4K에서 Qwen3 14B를 31–35 tok/s, Qwen3 8B를 55–61 tok/s로 실행합니다([Hardware Corner](https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/), [ComputingForGeeks](https://computingforgeeks.com/best-gpu-under-500-ai/)). 컨텍스트 32K에서는 ComputingForGeeks 실측 기준 14B 모델이 12.1 tok/s로 떨어졌습니다. 14B 모델은 Q4라면 12GB에 들어가지만 Q8은 들어가지 않습니다. 저희 견해로는 CUDA 덕분에 세 카드 중 도구 지원이 가장 간단하며 LoRA 파인튜닝에도 쓸 수 있습니다. 각 프로젝트 문서를 확인하세요. [Ollama GPU 문서](https://docs.ollama.com/gpu)는 이 카드를 지원 목록에 올려 두었습니다. 새 제품은 2027년 1월 1일 Micro Center $390, Newegg $400, Amazon $460이었습니다([rtx.live](https://rtx.live/gpus/geforce-rtx-3060)). 중고 카드는 상태와 보증 위험이 있으니 반품 기간 안에 테스트하세요. 한국 내 가격은 다를 수 있습니다.',
            affiliateLinks: [
              { label: 'Amazon에서 RTX 3060 12GB 보기', url: 'https://www.amazon.com/s?k=RTX+3060+12GB' },
              { label: 'Newegg에서 RTX 3060 12GB 보기', url: 'https://www.newegg.com/p/pl?d=RTX+3060+12GB' },
            ],
          },
          {
            rank: 2,
            title: 'Intel Arc B580 12GB — 새 제품 대안',
            content: 'Intel Arc B580 12GB는 새 제품을 고르는 또 다른 길입니다. 2027년 1월 1일 Micro Center 매장가는 $379.99였습니다([vga.live](https://vga.live/gpus/arc-b580)). 중고는 eBay 미국 체결 32건의 중앙값이 $402입니다(2026년 12월 23일 확인, [Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). 소프트웨어 지원 때문에 2위로 두었습니다. [Ollama GPU 문서](https://docs.ollama.com/gpu)는 Arc 카드를 모델명으로 나열하지 않고 Vulkan을 추가 GPU 지원으로 설명하므로, 쓰려는 도구가 작동하는지 확인하세요.',
            affiliateLinks: [
              { label: 'Amazon에서 Intel Arc B580 12GB 보기', url: 'https://www.amazon.com/s?k=Intel+Arc+B580' },
              { label: 'Newegg에서 Intel Arc B580 12GB 보기', url: 'https://www.newegg.com/p/pl?d=Intel+Arc+B580' },
            ],
          },
          {
            rank: 3,
            title: '중고 RX 7800 XT 16GB — 16GB로 올리기',
            content: '중고 AMD Radeon RX 7800 XT는 16GB VRAM으로 더 긴 컨텍스트를 다룰 수 있습니다. 2026년 12월 31일까지 30일간 eBay 미국 체결 34건의 중앙값은 $645(배송비 제외, [InsiderLLM 중고 GPU 구매 가이드](https://insiderllm.com/guides/used-gpu-buying-guide-local-ai/)의 pcprice.watch 집계)이므로 $500 이상을 예상하세요. 16GB를 $500 근처에서 원한다면 같은 출처에서 이전 세대 RX 6800 16GB가 약 $490입니다(32건, 배송비 제외). [Ollama GPU 문서](https://docs.ollama.com/gpu)는 RX 7800 XT를 Linux와 Windows의 ROCm 드라이버 지원 카드로 안내합니다. AMD는 NVIDIA의 CUDA 대신 ROCm을 쓰므로 파인튜닝을 포함해 사용할 도구가 지원하는지 확인하세요.',
            affiliateLinks: [
              { label: 'Amazon에서 RX 7800 XT 16GB 보기', url: 'https://www.amazon.com/s?k=RX+7800+XT+16GB' },
              { label: 'Newegg에서 RX 7800 XT 16GB 보기', url: 'https://www.newegg.com/p/pl?d=RX+7800+XT+16GB' },
            ],
          },
        ],
      },
      benchmarkTable: {
        title: 'GPU 비교 — 가격 근거와 용량',
        content: '표는 VRAM, 가격, 모델 용량을 보여 줍니다. PromptQuorum은 이 카드들을 벤치마크하지 않았습니다. RTX 3060과 Arc B580의 중고 가격은 [Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)의 체결 중앙값이고, RX 7800 XT는 [InsiderLLM](https://insiderllm.com/guides/used-gpu-buying-guide-local-ai/)이 인용한 pcprice.watch의 배송비 제외 중앙값이라 조건이 완전히 같지는 않습니다. 새 제품 가격은 2027년 1월 1일 매장가입니다([rtx.live](https://rtx.live/gpus/geforce-rtx-3060), [vga.live](https://vga.live/gpus/arc-b580)). $500 초과: 중고 RTX 3090(중앙값 $1,700), 중고 RTX 4060 Ti 16GB(중앙값 $680), 새 RTX 5060 Ti 16GB(Micro Center $769.99, [rtx.live](https://rtx.live/gpus/geforce-rtx-5060-ti-16gb)), 중고 RTX 4070(12월 10–11일 재판매 호가 $649.99부터, [BuySellRAM](https://www.buysellram.com/blog/nvidia-consumer-gpu-market-update/)). 한국 내 가격은 다를 수 있습니다.',
        columns: ['GPU', 'VRAM', '일반적인 가격', '최대 모델'],
        rows: [
          { GPU: 'RTX 3060 12GB (중고) ★', VRAM: '12 GB', '일반적인 가격': '중고 $357 / 새 제품 $390', '최대 모델': '14B (Q4)' },
          { GPU: 'Intel Arc B580 12GB', VRAM: '12 GB', '일반적인 가격': '새 제품 $380 / 중고 $402', '최대 모델': '14B (Q4)' },
          { GPU: 'RX 7800 XT 16GB (중고)', VRAM: '16 GB', '일반적인 가격': '중고 $645', '최대 모델': '14B (Q4, 긴 컨텍스트)' },
        ],
      },
      methodology: {
        title: 'GPU 선정 방법',
        content: '선정 기준: VRAM 12GB 이상, 로컬 모델 실행 방법이 문서화되었거나 보고된 카드, $500 이하 또는 그 근처의 가격. 순위는 VRAM, 소프트웨어 지원, 가격 근거에 따른 편집상의 선택이며 PromptQuorum은 벤치마크하지 않았습니다. 가격은 모두 미국 기준입니다. 중고 체결 중앙값: [Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a) (eBay 미국, 배송비 포함, 2026년 12월 23일)과 [InsiderLLM 중고 GPU 구매 가이드](https://insiderllm.com/guides/used-gpu-buying-guide-local-ai/)의 pcprice.watch 집계(배송비 제외, 2026년 12월 31일까지). 새 제품 매장가(2027년 1월 1일): [rtx.live](https://rtx.live/gpus/geforce-rtx-3060), [vga.live](https://vga.live/gpus/arc-b580). 속도: [Hardware Corner](https://www.hardware-corner.net/gpu-llm-benchmarks/rtx-3060-12gb/), [ComputingForGeeks](https://computingforgeeks.com/best-gpu-under-500-ai/) (Q4). 시장 보도는 2026년 가격 상승을 메모리 부족과 연결합니다([InsiderLLM 가격 트래커](https://insiderllm.com/guides/nvidia-gpu-prices-rising/)).',
      },
      vramGuide: {
        title: '모델 크기별 VRAM 요구량',
        snippetBlocks: [
          { type: 'one-sentence', text: 'VRAM 요구량: 7B 모델은 약 4~5GB(Q4) 또는 약 7~8GB(Q8); 14B 모델은 약 9~10GB(Q4) 또는 약 16GB(Q8); 30B 모델은 약 18~20GB(Q4); 70B 모델은 약 43GB(Q4)가 필요합니다.' },
          { type: 'plain-terms', text: 'VRAM을 AI 모델용 RAM으로 생각하십시오. 빠른 추론을 위해 모델 전체가 VRAM에 들어가야 합니다. 시스템 RAM으로 넘치면(이를 "오프로딩"이라 함) 속도가 보통 크게 떨어지며, 그 폭은 넘치는 양에 따라 달라집니다. Q4 양자화는 약간의 품질 손실로 Q8 대비 크기를 약 40~50% 줄입니다.' },
        ],
        items: [
          '7B 모델 Q4: 약 4.5GB VRAM — 이 목록의 모든 GPU에서 쉽게 처리 가능',
          '7B 모델 Q8: 약 7.5GB VRAM — 여기 있는 모든 GPU에 맞음',
          '13B 모델 Q4: [Ollama 기준 약 7.4GB](https://ollama.com/library/llama2:13b) — 이 목록의 모든 GPU에 맞음',
          '14B 모델 Q8: [Ollama는 Qwen3 14B를 16GB로 표기](https://ollama.com/library/qwen3/tags)합니다. 컨텍스트까지 고려하면 16GB 넘게 필요하므로 여기의 세 카드 중 어느 것도 VRAM에 모두 담지 못합니다',
          '30B 모델 Q4: 약 19GB VRAM — 24GB 필요 (중고 RTX 3090)',
          '70B 모델 Q4: [Ollama 기준 약 43GB](https://ollama.com/library/llama3.3:70b) — GPU 2개 또는 CPU 오프로딩 필요',
        ],
      },
      decisionMatrix: {
        title: '어떤 GPU를 구매해야 합니까?',
        content: '주요 용도에 따라 이 결정 가이드를 활용하십시오:',
        items: [
          '**예산 안에서 CUDA** → 중고 RTX 3060 12GB 약 $357, 또는 새 제품 약 $390부터.',
          '**두 번째 새 제품 선택지** → 도구가 지원한다면 Intel Arc B580 12GB $379.99.',
          '**16GB가 필요** → 중고 RX 7800 XT(중앙값 $645), 또는 이전 세대 RX 6800 16GB 약 $490(배송비 제외).',
          '**30B 모델이 필요?** → 중고 RTX 3090 같은 24GB 카드, 중앙값 $1,700.',
          '**Windows 사용자** → 저희가 보기에 CUDA를 쓰는 중고 RTX 3060 12GB가 더 간편합니다.',
          '**테스트에 12 GB보다 많은 용량이 필요하십니까?** 예산을 늘리는 대신 [24 GB 카드를 몇 달러에 대여](/ko/power-local-llm/best-cloud-gpu-providers)하여 더 큰 모델이 그만한 가치가 있는지 확인할 수 있습니다.',
        ],
      },
      softwareCompat: {
        title: 'GPU별 소프트웨어 호환성',
        content: '지원 상황은 빠르게 바뀌므로 각 프로젝트 문서를 확인하십시오. [Ollama GPU 문서](https://docs.ollama.com/gpu)에는 RTX 3060과 RX 7800 XT가 있고 Arc 카드는 이름으로 나오지 않습니다.',
        columns: ['GPU', 'Ollama', 'LM Studio', 'vLLM', 'Text Gen WebUI', 'CUDA 파인튜닝'],
        rows: [
          { GPU: 'RTX 3060 12GB', Ollama: '✅', 'LM Studio': '✅', vLLM: '✅', 'Text Gen WebUI': '✅', 'CUDA 파인튜닝': '✅' },
          { GPU: 'Intel Arc B580 12GB', Ollama: '⚠️ Vulkan', 'LM Studio': '⚠️ 문서 확인', vLLM: '⚠️ 부분', 'Text Gen WebUI': '⚠️ 문서 확인', 'CUDA 파인튜닝': '❌' },
          { GPU: 'RX 7800 XT 16GB', Ollama: '✅ (ROCm)', 'LM Studio': '⚠️ 문서 확인', vLLM: '⚠️ 문서 확인', 'Text Gen WebUI': '⚠️ 문서 확인', 'CUDA 파인튜닝': '❌' },
        ],
      },
      powerAndCooling: {
        title: '소비 전력 및 시스템 요구 사항',
        content: 'GPU 소비 전력은 필요한 파워서플라이와 케이스를 결정합니다. 필요한 파워서플라이 용량과 커넥터는 사용하시는 모델에 대한 제조사 권장 사항을 확인하십시오.',
        items: [
          'RTX 3060 12GB: 170W; [NVIDIA 사양](https://www.nvidia.com/en-us/geforce/graphics-cards/30-series/rtx-3060-3060ti/)은 시스템 전원 550W와 8핀 커넥터 1개; 파트너사 카드는 다를 수 있음',
          'Intel Arc B580 12GB: 190W. [Intel 사양](https://www.intel.com/content/www/us/en/products/sku/241598/intel-arc-b580-graphics/specifications.html)은 최소 600W 파워서플라이와 8핀 커넥터 1개를 명시합니다. 제조사별 모델은 다를 수 있습니다',
          'RX 7800 XT 16GB: 263W; [AMD 사양](https://www.amd.com/en/products/graphics/desktops/radeon/7000-series/amd-radeon-rx-7800-xt.html)은 최소 700W 파워서플라이와 8핀 커넥터 2개; 파트너사 카드는 다를 수 있음',
        ],
      },
      faq: {
        id: 'faq',
        faqs: [
          {
            q: '8GB VRAM으로 로컬에서 LLM을 실행하기에 충분합니까?',
            a: '8GB는 Q4 기준 7B·8B 모델에는 충분하지만, 14B 모델을 VRAM에 전부 올리기에는 부족합니다. Q4 14B 모델은 Ollama에서 약 9.3GB이므로 일부가 CPU에서 처리되며, 넘치는 양에 따라 속도가 보통 크게 떨어집니다. 로컬 LLM 용도로는 실용적인 최소 사양으로 12GB, 여유를 원하면 16GB를 권합니다.',
          },
          {
            q: '2026년에 중고 RTX 3090을 $500 이하로 구매할 수 있습니까?',
            a: '아니요. 중고 RTX 3090은 이 예산을 크게 넘습니다. eBay 미국 체결 199건의 중앙값은 $1,700이었습니다(배송비 포함, 2026년 12월 23일 확인, [Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). $500 이하에서 저희의 선택은 중고 RTX 3060 12GB입니다. 3090의 매력은 24GB VRAM으로, Q4에서 약 18–20GB가 필요한 30B급 모델로 가는 CUDA 경로입니다. 중고 RX 7900 XTX도 24GB이며 같은 조사에서 체결 49건의 중앙값이 $1,275이지만 CUDA가 없습니다. 한국 내 가격은 다를 수 있습니다.',
          },
          {
            q: 'AMD GPU로 로컬 LLM을 실행할 수 있습니까?',
            a: '네, 다만 주의점이 있습니다. [Ollama GPU 문서](https://docs.ollama.com/gpu)는 RX 7800 XT를 Linux와 Windows의 ROCm 드라이버 지원 카드로 안내합니다. AMD는 NVIDIA의 CUDA 대신 ROCm을 쓰므로 파인튜닝을 포함해 사용할 도구가 지원하는지 확인하세요. 중고 RX 7800 XT의 중앙값은 $645(2026년 12월 31일까지 34건, pcprice.watch, [InsiderLLM](https://insiderllm.com/guides/used-gpu-buying-guide-local-ai/) 인용)로 $500을 넘습니다. 파인튜닝이나 간단한 설정이 중요하면 중고 RTX 3060 12GB를 고르겠습니다.',
          },
          {
            q: 'AI용 Intel Arc GPU는 어떻습니까?',
            a: 'Arc B580은 12GB 선택지로, Micro Center 새 제품이 $379.99(2027년 1월 1일, [vga.live](https://vga.live/gpus/arc-b580)), 중고 중앙값이 $402입니다([Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). 제약은 소프트웨어입니다. [Ollama GPU 문서](https://docs.ollama.com/gpu)는 Arc를 모델명으로 나열하지 않고, [vLLM 문서](https://docs.vllm.ai/en/latest/getting_started/installation/gpu/)는 Intel GPU 지원을 초기 단계로 설명합니다. LoRA 파인튜닝에는 중고 RTX 3060 12GB를 고르겠습니다.',
          },
          {
            q: '500달러 이하 GPU 한 장으로 70B 모델을 실행할 수 있습니까?',
            a: '전체 속도로는 불가능합니다. RTX 3090(24GB)조차 70B Q4(약 43GB)를 VRAM에 완전히 담을 수 없습니다. llama.cpp의 CPU 오프로드로 모델을 GPU VRAM과 시스템 RAM에 나눌 수 있지만, 이 경우 생성 속도가 VRAM에 완전히 올린 모델보다 크게 낮아 대화형 사용에는 실용적이지 않습니다. GPU에서 70B 모델을 실행하려면 24GB 카드 2장(RTX 3090 ×2, 48GB 합산) 또는 클라우드 추론이 필요합니다.',
          },
          {
            q: '새로운 GPU(RTX 5060 Ti)가 이 GPU들을 구식으로 만들 것입니까?',
            a: '이 예산에서는 아닙니다. 새 RTX 5060 Ti 16GB는 2027년 1월 1일 Micro Center 매장가가 $769.99였습니다([rtx.live](https://rtx.live/gpus/geforce-rtx-5060-ti-16gb)). 16GB VRAM에 출시가는 $429입니다. 믿을 만한 판매처가 $500 아래로 내놓으면 고려할 만합니다.',
          },
          {
            q: '중고 RTX 4060 Ti 16GB의 가격은 얼마입니까?',
            a: '약 $680입니다. eBay 미국 체결 27건의 중앙값(배송비 포함, 2026년 12월 23일 확인, [Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a))으로 $500 예산을 넘습니다. 표본이 작으니 판매 중 매물이 아닌 체결 내역을 확인하고 16GB 모델인지 살펴보세요.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽기',
        items: [
          '[로컬 LLM을 위한 최고 GPU](/ko/local-llms/best-gpus-for-local-llms) -- 로컬 LLM을 위한 최고 GPU',
          '[로컬 LLM을 위한 최고 보급형 GPU](/ko/local-llms/best-budget-gpus-local-llm) -- 로컬 LLM을 위한 최고 보급형 GPU',
          '[로컬 LLM에 필요한 VRAM 용량은?](/ko/local-llms/how-much-vram-local-llm) -- 필요한 VRAM 용량은?',
          '[로컬 LLM VRAM 계산기](/ko/local-llms/vram-calculator-local-llm) -- 로컬 LLM VRAM 계산기',
          '[로컬 LLM을 위한 중고 GPU 구매 가이드](/ko/local-llms/used-gpus-for-local-llms) -- 로컬 LLM을 위한 중고 GPU 구매 가이드',
          '[24 GB 카드를 몇 달러에 대여](/ko/power-local-llm/best-cloud-gpu-providers) -- 구매 전에 더 큰 카드를 시험해 볼 수 있는 GPU 대여 업체 비교.',
        ],
      },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'ko',
      mainEntity: [
        {
          '@type': 'Question',
          name: '8GB VRAM으로 로컬에서 LLM을 실행하기에 충분합니까?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '8GB는 Q4 기준 7B·8B 모델에는 충분하지만, 14B 모델을 VRAM에 전부 올리기에는 부족합니다. Q4 14B 모델은 Ollama에서 약 9.3GB이므로 일부가 CPU에서 처리되며, 넘치는 양에 따라 속도가 보통 크게 떨어집니다. 로컬 LLM 용도로는 실용적인 최소 사양으로 12GB, 여유를 원하면 16GB를 권합니다.',
          },
        },
        {
          '@type': 'Question',
          name: '2026년에 중고 RTX 3090을 $500 이하로 구매할 수 있습니까?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '아니요. 중고 RTX 3090은 이 예산을 크게 넘습니다. eBay 미국 체결 199건의 중앙값은 $1,700이었습니다(배송비 포함, 2026년 12월 23일 확인, Can I Run Local). $500 이하에서 저희의 선택은 중고 RTX 3060 12GB입니다. 3090의 매력은 24GB VRAM으로, Q4에서 약 18–20GB가 필요한 30B급 모델로 가는 CUDA 경로입니다. 중고 RX 7900 XTX도 24GB이며 같은 조사에서 체결 49건의 중앙값이 $1,275이지만 CUDA가 없습니다. 한국 내 가격은 다를 수 있습니다.',
          },
        },
        {
          '@type': 'Question',
          name: 'AMD GPU로 로컬 LLM을 실행할 수 있습니까?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '네, 다만 주의점이 있습니다. Ollama GPU 문서는 RX 7800 XT를 Linux와 Windows의 ROCm 드라이버 지원 카드로 안내합니다. AMD는 NVIDIA의 CUDA 대신 ROCm을 쓰므로 파인튜닝을 포함해 사용할 도구가 지원하는지 확인하세요. 중고 RX 7800 XT의 중앙값은 $645(2026년 12월 31일까지 34건, pcprice.watch, InsiderLLM 인용)로 $500을 넘습니다. 파인튜닝이나 간단한 설정이 중요하면 중고 RTX 3060 12GB를 고르겠습니다.',
          },
        },
        {
          '@type': 'Question',
          name: 'AI용 Intel Arc GPU는 어떻습니까?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Arc B580은 12GB 선택지로, Micro Center 새 제품이 $379.99(2027년 1월 1일, vga.live), 중고 중앙값이 $402입니다(Can I Run Local). 제약은 소프트웨어입니다. Ollama GPU 문서는 Arc를 모델명으로 나열하지 않고, vLLM 문서는 Intel GPU 지원을 초기 단계로 설명합니다. LoRA 파인튜닝에는 중고 RTX 3060 12GB를 고르겠습니다.',
          },
        },
        {
          '@type': 'Question',
          name: '500달러 이하 GPU 한 장으로 70B 모델을 실행할 수 있습니까?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '전체 속도로는 불가능합니다. RTX 3090(24GB)조차 70B Q4(약 43GB)를 VRAM에 완전히 담을 수 없습니다. llama.cpp의 CPU 오프로드로 모델을 GPU VRAM과 시스템 RAM에 나눌 수 있지만, 이 경우 생성 속도가 VRAM에 완전히 올린 모델보다 크게 낮아 대화형 사용에는 실용적이지 않습니다. GPU에서 70B 모델을 실행하려면 24GB 카드 2장(RTX 3090 ×2, 48GB 합산) 또는 클라우드 추론이 필요합니다.',
          },
        },
        {
          '@type': 'Question',
          name: '새로운 GPU(RTX 5060 Ti)가 이 GPU들을 구식으로 만들 것입니까?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '이 예산에서는 아닙니다. 새 RTX 5060 Ti 16GB는 2027년 1월 1일 Micro Center 매장가가 $769.99였습니다(rtx.live). 16GB VRAM에 출시가는 $429입니다. 믿을 만한 판매처가 $500 아래로 내놓으면 고려할 만합니다.',
          },
        },
        {
          '@type': 'Question',
          name: '중고 RTX 4060 Ti 16GB의 가격은 얼마입니까?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '약 $680입니다. eBay 미국 체결 27건의 중앙값(배송비 포함, 2026년 12월 23일 확인, Can I Run Local)으로 $500 예산을 넘습니다. 표본이 작으니 판매 중 매물이 아닌 체결 내역을 확인하고 16GB 모델인지 살펴보세요.',
          },
        },
      ],
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      inLanguage: 'ko',
      name: '500달러 이하 LLM 추론용 최고 GPU 순위 (2026년)',
      numberOfItems: 3,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'NVIDIA RTX 3060 12GB (중고)', description: '편집부 추천 — 12GB VRAM, CUDA, 중고 중앙값 약 $357' },
        { '@type': 'ListItem', position: 2, name: 'Intel Arc B580 12GB', description: '12GB 새 제품 대안, $379.99' },
        { '@type': 'ListItem', position: 3, name: 'AMD Radeon RX 7800 XT 16GB (중고)', description: '16GB로 올리기 — 중고 중앙값 $645' },
      ],
    },
    schema: {
      '@type': 'TechArticle',
      headline: '500달러 이하 LLM 추론용 최고 GPU 순위 (2026년)',
      description: '$500 이하 LLM 추론용 최고의 GPU는 약 $357의 중고 RTX 3060 12GB입니다. Arc B580과 RX 7800 XT도 각 가격의 근거와 함께 정리했습니다.',
      datePublished: '2026-05-26',
      dateModified: '2026-11-28',
      url: 'https://www.promptquorum.com/ko/local-llms/best-gpu-for-llm-inference-under-500',
      inLanguage: 'ko',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      proficiencyLevel: 'Intermediate',
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['.article-intro', '.key-takeaways'],
      },
      about: [{ '@type': 'Thing', name: 'LLM 추론용 GPU' }, { '@type': 'Thing', name: '로컬 인공지능' }, { '@type': 'Thing', name: 'NVIDIA GeForce RTX 3060' }],
      mentions: [
        { '@type': 'SoftwareApplication', name: 'Ollama' },
        { '@type': 'SoftwareApplication', name: 'LM Studio' },
        { '@type': 'SoftwareApplication', name: 'llama.cpp' },
      ],
    },
  },
}
