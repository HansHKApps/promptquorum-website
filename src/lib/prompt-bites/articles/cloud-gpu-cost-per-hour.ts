import type { Language } from '@/lib/blog/blogContent'
import type { PromptBiteArticle } from '../types'

export const article: Partial<Record<Language, PromptBiteArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/cloud-gpu-cost-per-hour-overview-hero-en.webp',
    title: 'How Much Does a Cloud GPU Cost Per Hour in 2026?',
    seoTitle: 'Cloud GPU Cost Per Hour 2026: RTX 4090, A100, H100',
    metaDescription: 'Cloud GPU cost per hour: Runpod lists RTX 4090 at $0.89, A100 80GB $2.09-2.19, H100 $2.89-4.39; Lambda H100 $3.79-4.89. Rates read 2026-12-23.',
    twitterDescription: 'Cloud GPU cost per hour from the providers\' own pricing pages: Runpod, Lambda, DigitalOcean, plus marketplace listings. Rates read 2026-12-23.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    last_full_refresh: '2026-12-23',
    next_seo_review_due: '2027-04-01',
    last_seo_review: '2026-12-23',
    current_models_mentioned: [],
    current_hardware_mentioned: ['RTX 4090', 'RTX 5090', 'RTX 3090', 'RTX A5000', 'A100 80 GB', 'H100'],
    educationalLevel: 'Intermediate',
    audience: 'Developers comparing cloud GPU pricing for LLM workloads',
    affiliateDisclosure: true,
    affiliatePage: true,
    parentArticle: '/power-local-llm/best-gpu-buying-guide-local-llm-2026',
    siblingBites: ['runpod-vs-vastai-pricing', 'best-gpu-under-600-local-llm'],
    is_living_page: false,
    readTime: '7 min read',
    leadAnswerBlock:
      'Runpod\'s pricing page lists an RTX 4090 at $0.89/hr, an A100 80 GB at $2.09-2.19/hr and an H100 at $2.89-4.39/hr; Lambda lists H100 rates of $3.79-4.89/hr. Both pages were read on 23 December 2026. Marketplace rates set by hosts vary.',
    toc: [
      { label: 'Quick Answer', anchor: '#best-pick' },
      { label: 'Hourly Rates by Card', anchor: '#comparison' },
      { label: 'Marketplace Rates', anchor: '#marketplace' },
      { label: 'Lower-Priced Cards', anchor: '#cheapest' },
      { label: 'What the Hourly Rate Leaves Out', anchor: '#beyond-hourly' },
      { label: 'Per Job and Per Month', anchor: '#monthly-cost' },
      { label: 'Europe, Japan and Korea', anchor: '#regional' },
      { label: 'How This Page Was Built', anchor: '#methodology' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Related Reading', anchor: '#related' },
    ],
    intro:
      'Cloud GPU prices in 2026 depend on the card, the variant (PCIe, SXM or NVL), the provider and whether the host is a managed cloud or a marketplace. This page sets out the hourly rates that Runpod, Lambda and other providers publish on their own pages, and what those rates leave out. All figures were read on 23 December 2026; PromptQuorum did not rent or benchmark any of these services.',
    quickAnswerTop: {
      en: {
        question: 'How much does a cloud GPU cost per hour in 2026?',
        answer: 'Runpod\'s pricing page lists an RTX 4090 at $0.89/hr, an A100 80 GB at $2.09-2.19/hr and an H100 at $2.89-4.39/hr; Lambda lists H100 rates of $3.79-4.89/hr (both read on 23 December 2026). Marketplace rates vary by host.',
        bullets: [
          'Runpod lists no Community Cloud rates on its pricing page, and its docs say it is no longer accepting new Community Cloud hosts.',
          'Lambda lists H100 rates of $3.79/hr (PCIe) to $4.89/hr (SXM, 1 GPU) and no RTX 4090 or RTX 5090.',
          'In the snapshots read, marketplaces such as Vast.ai and Clore.ai show lower asking prices set by hosts; they change by the minute, so read the live listing.',
        ],
        updatedDate: '2026-12-23',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Runpod\'s pricing page lists an RTX 4090 at $0.89/hr, an A100 80 GB at $2.09-2.19/hr and an H100 at $2.89-4.39/hr; Lambda lists H100 rates of $3.79-4.89/hr (both read on 23 December 2026).',
          'Runpod\'s pricing page lists no Community Cloud rates, and its docs say it is no longer accepting new Community Cloud hosts, so Community prices quoted on older pages may be out of date.',
          'In the snapshots read, marketplace asking prices are lower but host-set: aliteq lists a typical Vast.ai RTX 4090 at $0.45/hr (18 December 2026) and the Clore.ai review a median unrented RTX 4090 at $0.42/hr (23 December 2026).',
          'The hourly rate is not the whole bill: storage, stopped instances and data transfer are billed under each provider\'s own rules.',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Quick Answer: Match the Card to the Model',
        content: [
          '<strong>The VRAM your model needs sets the card; the hourly rate comes second.</strong> In PromptQuorum\'s assessment, paying for an H100 to run a 13B model buys memory the job does not use.',
          'For 7B-13B inference, a 24 GB card such as the RTX 4090 ($0.89/hr on Runpod, read on 23 December 2026) or a marketplace host is a common starting point. A Llama 3.3 70B Q4_K_M file is about 42.5 GB ([bartowski on Hugging Face](https://huggingface.co/bartowski/Llama-3.3-70B-Instruct-GGUF)), so in PromptQuorum\'s assessment a 48 GB card (RTX A6000, $0.69/hr on Runpod) is tight once the context cache is added, and an 80 GB card (A100 PCIe, $2.09/hr) leaves room.',
          'For training or latency-sensitive serving, H100 rates run from $2.89/hr (Runpod PCIe) to $4.89/hr (Lambda, 1 GPU SXM). Whether that pays off depends on the throughput you measure, not on the list rate.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.runpod.io',
            productName: 'Runpod cloud GPUs',
            productCategory: 'cloud-gpu',
            label: 'Check current Runpod GPU rates',
          },
          {
            url: 'https://www.vast.ai',
            productName: 'Vast.ai marketplace',
            productCategory: 'cloud-gpu',
            label: 'Check current Vast.ai GPU rates',
          },
          {
            url: 'https://lambdalabs.com',
            productName: 'Lambda Labs cloud GPUs',
            productCategory: 'cloud-gpu',
            label: 'Check current Lambda Labs GPU rates',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Hourly Rates by Card',
        content: [
          '<strong>These are list prices per GPU per hour.</strong> They were read on 23 December 2026 from [Runpod\'s pricing page](https://www.runpod.io/pricing) (dated 15 December 2026) and [Lambda\'s pricing page](https://lambda.com/pricing). Runpod lists Secure Cloud on-demand pods; Lambda lists A100 80 GB only in 8-GPU instances. Ranges span the PCIe and SXM variants where a provider lists both.',
          'Runpod also lists an H100 NVL at $3.19/hr; it is a 94 GB variant and is not in the H100 range. Vast.ai and Clore.ai are in the next section because their prices are set by hosts.',
        ],
        columns: ['GPU', 'VRAM', 'Runpod list rate', 'Lambda list rate'],
        rows: [
          {
            'GPU': 'RTX 4090',
            'VRAM': '24 GB',
            'Runpod list rate': '$0.89/hr',
            'Lambda list rate': 'Not listed',
          },
          {
            'GPU': 'RTX 5090',
            'VRAM': '32 GB',
            'Runpod list rate': '$1.39/hr',
            'Lambda list rate': 'Not listed',
          },
          {
            'GPU': 'A100 80 GB',
            'VRAM': '80 GB',
            'Runpod list rate': '$2.09-2.19/hr',
            'Lambda list rate': '$3.19/hr (8-GPU)',
          },
          {
            'GPU': 'H100',
            'VRAM': '80 GB',
            'Runpod list rate': '$2.89-4.39/hr',
            'Lambda list rate': '$3.79-4.89/hr',
          },
        ],
      },
      marketplace: {
        id: 'marketplace',
        title: 'Marketplace Rates: Vast.ai and Clore.ai',
        content: [
          '<strong>Marketplace prices are set by hosts and move with supply, so there is no single list rate.</strong> [Vast.ai\'s CLI page](https://vast.ai/developers/cli) advertises GPUs "from $0.14/hr (spot) and $0.50/hr (on-demand)", a floor that is not tied to one card; its pricing page shows no per-GPU rates (read on 23 December 2026).',
          'The table mixes two sources that are not like-for-like. The Vast.ai column is the typical (median) on-demand offer from an hourly feed on 18 December 2026, published by [aliteq](https://aliteq.com/vast-ai-review), which runs a Vast.ai referral page; PromptQuorum did not verify it. The Clore.ai columns are listings from its public marketplace API as tabulated in the [Clore.ai review](/power-local-llm/clore-ai-review) (read on 23 December 2026); "lowest" includes listings that may already be rented, and the review lists no unrented A100 80 GB PCIe listing.',
        ],
        columns: ['GPU', 'Vast.ai typical (aliteq)', 'Clore.ai lowest', 'Clore.ai median, unrented'],
        rows: [
          {
            'GPU': 'RTX 3090',
            'Vast.ai typical (aliteq)': '$0.22/hr',
            'Clore.ai lowest': '$0.06/hr',
            'Clore.ai median, unrented': '$0.18/hr',
          },
          {
            'GPU': 'RTX 4090',
            'Vast.ai typical (aliteq)': '$0.45/hr',
            'Clore.ai lowest': '$0.17/hr',
            'Clore.ai median, unrented': '$0.42/hr',
          },
          {
            'GPU': 'RTX 5090',
            'Vast.ai typical (aliteq)': '$0.64/hr',
            'Clore.ai lowest': '$0.24/hr',
            'Clore.ai median, unrented': '$0.62/hr',
          },
          {
            'GPU': 'A100 80 GB',
            'Vast.ai typical (aliteq)': '$1.14/hr (SXM4)',
            'Clore.ai lowest': '$0.23/hr (PCIe)',
            'Clore.ai median, unrented': 'None unrented',
          },
          {
            'GPU': 'H100',
            'Vast.ai typical (aliteq)': '$3.34/hr (SXM)',
            'Clore.ai lowest': '$1.25/hr (NVL)',
            'Clore.ai median, unrented': '$1.27/hr (NVL)',
          },
        ],
        items: [
          'For provider write-ups see the [Vast.ai review](/power-local-llm/vast-ai-review), the [Clore.ai review](/power-local-llm/clore-ai-review) and [Runpod vs Vast.ai pricing](/prompt-bites/runpod-vs-vastai-pricing).',
        ],
      },
      cheapest: {
        id: 'cheapest',
        title: 'Lower-Priced Cards by the Hour',
        content: [
          '<strong>Among the Runpod pod rates read, the lowest for a 24 GB card is the RTX A5000 at $0.27/hr.</strong> Older and smaller cards cost less per hour than an A100 or H100, and they suit small-model inference and testing rather than large training runs. The table adds the other listed rates that PromptQuorum read for the same cards.',
        ],
        columns: ['GPU', 'VRAM', 'Runpod list rate', 'Lambda / DigitalOcean'],
        rows: [
          {
            'GPU': 'RTX A5000',
            'VRAM': '24 GB',
            'Runpod list rate': '$0.27/hr',
            'Lambda / DigitalOcean': 'Not listed',
          },
          {
            'GPU': 'RTX 3090',
            'VRAM': '24 GB',
            'Runpod list rate': '$0.50/hr',
            'Lambda / DigitalOcean': 'Not listed',
          },
          {
            'GPU': 'L4',
            'VRAM': '24 GB',
            'Runpod list rate': '$0.69/hr',
            'Lambda / DigitalOcean': 'Not listed',
          },
          {
            'GPU': 'RTX A6000',
            'VRAM': '48 GB',
            'Runpod list rate': '$0.69/hr',
            'Lambda / DigitalOcean': 'Lambda $1.09/hr',
          },
          {
            'GPU': 'L40S',
            'VRAM': '48 GB',
            'Runpod list rate': '$1.09/hr',
            'Lambda / DigitalOcean': 'DigitalOcean $1.57/hr',
          },
          {
            'GPU': 'A10',
            'VRAM': '24 GB',
            'Runpod list rate': 'Not listed',
            'Lambda / DigitalOcean': 'Lambda $1.29/hr',
          },
          {
            'GPU': 'RTX 4000 Ada',
            'VRAM': '20 GB',
            'Runpod list rate': 'Not listed',
            'Lambda / DigitalOcean': 'DigitalOcean $0.76/hr',
          },
        ],
        items: [
          'Renting instead of buying: see [cloud GPU providers compared](/power-local-llm/best-cloud-gpu-providers), the [Clore.ai review](/power-local-llm/clore-ai-review), the [Novita AI review](/power-local-llm/novita-ai-review) and the [Vultr, DigitalOcean and UpCloud GPU comparison](/power-local-llm/vultr-digitalocean-upcloud-gpu-cloud).',
          'DigitalOcean rates are per GPU for its [GPU Droplets](https://www.digitalocean.com/pricing/gpu-droplets) (HGX H100 $4.41/hr, read on 23 December 2026).',
        ],
      },
      beyondHourly: {
        id: 'beyond-hourly',
        title: 'What the Hourly Rate Leaves Out',
        content: [
          '<strong>A list rate covers the GPU while the instance runs; storage, stopped instances and data transfer follow each provider\'s own rules.</strong> Read these lines before comparing two rates. Sources: [Runpod docs](https://docs.runpod.io/pods/pricing), [Lambda billing docs](https://docs.lambda.com/platform/billing/), [DigitalOcean GPU Droplets](https://www.digitalocean.com/products/gpu-droplets) and [Vast.ai billing docs](https://docs.vast.ai/guides/reference/billing), read on 23 December 2026.',
        ],
        columns: ['Provider', 'Billing unit', 'Storage and stopped', 'Data transfer'],
        rows: [
          {
            'Provider': 'Runpod',
            'Billing unit': 'Per second',
            'Storage and stopped': 'Volume disk $0.10/GB-mo, $0.20 stopped',
            'Data transfer': 'No ingress or egress fees',
          },
          {
            'Provider': 'Lambda',
            'Billing unit': 'One-minute increments',
            'Storage and stopped': 'Filesystems billed per GiB-month',
            'Data transfer': 'Docs: no ingress or egress charge',
          },
          {
            'Provider': 'DigitalOcean',
            'Billing unit': 'Per second, 5-minute minimum',
            'Storage and stopped': 'Powered-off droplets still billed',
            'Data transfer': 'Not read',
          },
          {
            'Provider': 'Vast.ai',
            'Billing unit': 'Per second',
            'Storage and stopped': 'Billed while the instance exists',
            'Data transfer': 'Per byte, varies by host',
          },
        ],
        items: [
          'Runpod: you need at least one hour of credits to deploy a pod, pods stop at a $0 balance, and pods without a network volume are terminated; a network volume costs $0.09/GB-month on the pricing page.',
          'Rounding matters for short jobs: at $0.89/hr billed per second, a 20-minute run costs about $0.30 (arithmetic), where hourly billing would charge a full hour.',
          'Lambda\'s billing docs state "you are not charged for ingress or egress" in their filesystems section; PromptQuorum did not test what that covers.',
          'Serverless and cluster products have separate rates: Runpod lists A100 Serverless at $2.99/hr and H100 SXM clusters at $5.27/GPU/hr.',
        ],
      },
      monthlyCost: {
        id: 'monthly-cost',
        title: 'Per Job and Per Month',
        content: [
          '<strong>Hourly rates only become a budget once multiplied by hours.</strong> The table is arithmetic from the Runpod list rates above, not a quote: 240 hours is an assumed 8 hours a day for 30 days, and 730 hours is an always-on month.',
        ],
        columns: ['GPU (Runpod list rate)', 'Rate', '240 hours', '730 hours'],
        rows: [
          {
            'GPU (Runpod list rate)': 'RTX 4090',
            'Rate': '$0.89/hr',
            '240 hours': '$213.60',
            '730 hours': '$649.70',
          },
          {
            'GPU (Runpod list rate)': 'A100 PCIe 80 GB',
            'Rate': '$2.09/hr',
            '240 hours': '$501.60',
            '730 hours': '$1,525.70',
          },
          {
            'GPU (Runpod list rate)': 'H100 SXM',
            'Rate': '$4.39/hr',
            '240 hours': '$1,053.60',
            '730 hours': '$3,204.70',
          },
        ],
        items: [
          'Per job: a 20-hour fine-tuning run on an A100 PCIe at $2.09/hr is $41.80 before storage (arithmetic).',
          'Buy or rent: divide a purchase price by the hourly rate. A hypothetical $1,000 purchase equals about 1,124 hours at $0.89/hr, ignoring power, resale value and storage; see [Local LLM vs Cloud GPU Cost](/local-llms/local-llm-vs-cloud-gpu-cost).',
        ],
      },
      regional: {
        id: 'regional',
        title: 'Europe, Japan and Korea: Local-Currency Providers',
        content: [
          '<strong>Providers outside the US often bill in local currency and name the data-center location.</strong> The figures below come from each provider\'s own page, read on 23 December 2026; VAT treatment is stated where the page states it. Where data must stay in a region, the location is a question for your own legal advice; see [EU GDPR Cloud GPU: Hetzner vs Scaleway vs OVHcloud](/local-llms/eu-cloud-gpu-gdpr-2026) (not legal advice).',
        ],
        items: [
          'Germany: [Hetzner GEX45](https://www.hetzner.com/dedicated-rootserver/gex45/), a dedicated server with an RTX PRO 4000 Blackwell SFF (24 GB), €214.00 per month or €0.3429 per hour excluding VAT, plus a €209 one-time setup fee.',
          'Europe: [Cherry Servers](https://www.cherryservers.com/dedicated-gpu-servers) lists an A100 80 GB from €2.019/hr, an A40 from €0.685/hr and an A10 from €0.443/hr, all marked "Join waiting list"; the page does not state VAT treatment.',
          'Japan: [Sakura Internet](https://ai.sakura.ad.jp/gpu/) lists 高火力DOK from ¥0.016 per second (¥57.6 per hour), billed per second, with V100 and H100 models; 高火力VRT starts at ¥481 per hour, billed hourly; both prices include tax.',
          'Korea: [NAVER Cloud](https://www.ncloud.com/product/compute/gpuServer) lists its smallest L40S 48 GB server (16 vCPU, 96 GB RAM) at ₩4,309 per hour and its smallest L4 24 GB server (4 vCPU, 48 GB RAM) at ₩1,447 per hour, VAT excluded; the base disk is billed separately and larger sizes cost more.',
          'Not read: the UpCloud and Vultr pricing pages returned an access error on 23 December 2026; see the [Vultr, DigitalOcean and UpCloud GPU comparison](/power-local-llm/vultr-digitalocean-upcloud-gpu-cloud).',
        ],
      },
      methodology: {
        id: 'methodology',
        title: 'How This Page Was Built',
        content: '**PromptQuorum did not rent or benchmark any of these services.** This page is built from provider pages and docs read on 23 December 2026.',
        items: [
          '**Provider-stated:** rates, billing and storage terms from the pricing pages and docs of Runpod, Lambda, DigitalOcean, Vast.ai, Hetzner, Cherry Servers, Sakura Internet and NAVER Cloud (links in the sections above).',
          '**Third-party or marketplace data:** aliteq\'s Vast.ai snapshot, the Hugging Face file size, and Clore.ai listings as tabulated in the Clore.ai review. PromptQuorum did not verify them.',
          '**Not verified:** live Vast.ai per-GPU offers, UpCloud and Vultr rates (access error on 23 December 2026), and the uptime, speed and availability of any provider.',
          '**Arithmetic:** monthly, per-job and break-even figures are calculations from the stated rates and assumed hours.',
          '**Prices move:** providers change rates; check their pages before renting.',
        ],
      },
      snippets: {
        id: 'snippets',
        title: 'Summary',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Runpod lists an RTX 4090 at $0.89/hr, an A100 80 GB at $2.09-2.19/hr and an H100 at $2.89-4.39/hr, and Lambda lists H100 rates of $3.79-4.89/hr (both read on 23 December 2026).' },
          { type: 'plain-terms', text: 'Cloud GPUs are billed by the second, minute or hour, and the price depends on the card, the provider and whether the host is a managed cloud or a marketplace. Compare storage and data-transfer terms as well as the hourly rate, and check the provider page before booking.' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Quick Answers About Cloud GPU Pricing',
        faqs: [
          {
            q: 'How much does hourly GPU rental cost?',
            a: 'Per Runpod\'s pricing page (read on 23 December 2026), pods run from $0.27/hr for an RTX A5000 and $0.89/hr for an RTX 4090 to $2.09-2.19/hr for an A100 80 GB and $2.89-4.39/hr for an H100. Lambda lists H100 rates of $3.79-4.89/hr. Marketplace rates on Vast.ai and Clore.ai are set by hosts and vary.',
          },
          {
            q: 'What is the lowest hourly rate for a cloud GPU?',
            a: 'Among the fixed list rates read, Runpod\'s RTX A5000 at $0.27/hr is the lowest 24 GB pod. Marketplace listings can be lower: the Clore.ai review lists a lowest RTX 3090 listing at $0.06/hr, but listings may already be rented and vary by host, so check the live offer.',
          },
          {
            q: 'How much does an H100 cost per hour?',
            a: 'Runpod lists an H100 PCIe at $2.89/hr, an NVL at $3.19/hr and an SXM at $4.39/hr; Lambda lists $3.79/hr for a PCIe and $4.59-4.89/hr per GPU for SXM instances; DigitalOcean lists an HGX H100 at $4.41/hr per GPU (all read on 23 December 2026). The variant and the instance size change the rate, so compare the same variant.',
          },
          {
            q: 'Does Runpod still list Community Cloud prices?',
            a: 'Not on the pricing page read on 23 December 2026, which lists no Community Cloud rates. Runpod\'s [docs](https://docs.runpod.io/pods/choose-a-pod) say it is no longer accepting new hosts for Community Cloud and that existing resources remain available. Community prices quoted on older pages may be out of date.',
          },
          {
            q: 'When is renting a cloud GPU cheaper than buying one?',
            a: 'Divide the purchase price by the hourly rate to get break-even hours, ignoring power, resale value and storage. A hypothetical $1,000 purchase equals about 1,124 hours at $0.89/hr or 478 hours at $2.09/hr. Renting suits short or bursty work; buying suits sustained daily use. See [Local LLM vs Cloud GPU Cost](/local-llms/local-llm-vs-cloud-gpu-cost).',
          },
          {
            q: 'Why does the same GPU cost different amounts across providers?',
            a: 'The variant (PCIe, SXM, NVL), instance size, billing unit, region and provider type all differ. Runpod and Lambda publish list rates; Vast.ai and Clore.ai are marketplaces where hosts set prices and reliability varies. Compare like with like, per GPU per hour.',
          },
          {
            q: 'Do quoted rates include storage and bandwidth?',
            a: 'Not necessarily. Runpod bills volume disk at $0.10/GB-month while running and $0.20 while stopped and states no ingress or egress fees; Vast.ai bills storage while an instance exists, even when stopped, and bandwidth per byte at a host-specific price (provider docs, read on 23 December 2026).',
          },
          {
            q: 'How do I compare providers for my workload?',
            a: 'Work out the VRAM the model needs (a Llama 3.3 70B Q4_K_M file is about 42.5 GB per [Hugging Face](https://huggingface.co/bartowski/Llama-3.3-70B-Instruct-GGUF)), pick the same GPU variant at each provider, multiply the rate by your hours, then add storage and data transfer. Check at least one fixed-rate provider and one marketplace before booking.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Related Reading',
        items: [
          '[Runpod vs Vast.ai Pricing](/prompt-bites/runpod-vs-vastai-pricing) — fixed list rates vs marketplace offers',
          '[Cheapest Ways to Run a 70B Model Locally](/prompt-bites/cheapest-way-to-run-70b-model-locally) — price against speed, plus rental hours that equal each purchase price',
          '[Best GPU Under $600 for Local LLMs](/prompt-bites/best-gpu-under-600-local-llm) — buy vs rent decision context',
          '[Best GPU Buying Guide for Local LLMs 2026](/power-local-llm/best-gpu-buying-guide-local-llm-2026) — full hardware-buying overview',
          '[Local LLM vs Cloud GPU Cost](/local-llms/local-llm-vs-cloud-gpu-cost) — break-even hours and cost per token',
          '[EU GDPR Cloud GPU: Hetzner vs Scaleway vs OVHcloud](/local-llms/eu-cloud-gpu-gdpr-2026) — data location and EU providers',
          'Provider write-ups: [cloud GPU providers compared](/power-local-llm/best-cloud-gpu-providers), [Runpod review](/power-local-llm/runpod-review), [Vast.ai review](/power-local-llm/vast-ai-review), [Clore.ai review](/power-local-llm/clore-ai-review), [Novita AI review](/power-local-llm/novita-ai-review) and [Vultr, DigitalOcean and UpCloud GPU comparison](/power-local-llm/vultr-digitalocean-upcloud-gpu-cloud)',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/cloud-gpu-cost-per-hour-overview-hero-de.webp',
    title: 'Wie viel kostet eine Cloud-GPU pro Stunde 2026?',
    seoTitle: 'Cloud-GPU-Kosten pro Stunde 2026: RTX 4090, A100, H100',
    metaDescription: 'Cloud-GPU-Kosten pro Stunde: Runpod nennt RTX 4090 mit 0,89 $, A100 80 GB 2,09-2,19 $, H100 2,89-4,39 $; Lambda H100 3,79-4,89 $. Gelesen 2026-12-23.',
    twitterDescription: 'Cloud-GPU-Kosten pro Stunde laut den Preisseiten der Anbieter: Runpod, Lambda, DigitalOcean und Marktplatz-Angebote. Preise gelesen am 2026-12-23.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    last_full_refresh: '2026-12-23',
    next_seo_review_due: '2027-04-01',
    last_seo_review: '2026-12-23',
    current_models_mentioned: [],
    current_hardware_mentioned: ['RTX 4090', 'RTX 5090', 'RTX 3090', 'RTX A5000', 'A100 80 GB', 'H100'],
    educationalLevel: 'Intermediate',
    audience: 'Entwickler, die Cloud-GPU-Preise für LLM-Workloads vergleichen',
    affiliateDisclosure: true,
    affiliatePage: true,
    parentArticle: '/power-local-llm/best-gpu-buying-guide-local-llm-2026',
    siblingBites: ['runpod-vs-vastai-pricing', 'best-gpu-under-600-local-llm'],
    is_living_page: false,
    readTime: '7 Min. Lesezeit',
    leadAnswerBlock:
      'Die Preisseite von Runpod nennt für die RTX 4090 0,89 $/Std., für eine A100 80 GB 2,09-2,19 $/Std. und für eine H100 2,89-4,39 $/Std.; Lambda nennt für die H100 3,79-4,89 $/Std. Beide Seiten wurden am 23. Dezember 2026 gelesen. Marktplatz-Preise legen die Hosts fest.',
    toc: [
      { label: 'Kurzantwort', anchor: '#best-pick' },
      { label: 'Stundenpreise nach Karte', anchor: '#comparison' },
      { label: 'Marktplatz-Preise', anchor: '#marketplace' },
      { label: 'Günstigere Karten', anchor: '#cheapest' },
      { label: 'Was der Stundenpreis nicht enthält', anchor: '#beyond-hourly' },
      { label: 'Pro Job und pro Monat', anchor: '#monthly-cost' },
      { label: 'Europa, Japan und Korea', anchor: '#regional' },
      { label: 'So ist diese Seite entstanden', anchor: '#methodology' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Weiterführende Artikel', anchor: '#related' },
    ],
    intro:
      'Die Preise für Cloud-GPUs hängen 2026 von der Karte, der Variante (PCIe, SXM oder NVL), dem Anbieter und davon ab, ob der Host eine Managed Cloud oder ein Marktplatz ist. Diese Seite zeigt die Stundenpreise, die Runpod, Lambda und andere Anbieter auf ihren eigenen Seiten veröffentlichen, und was diese Preise nicht enthalten. Alle Angaben wurden am 23. Dezember 2026 gelesen; PromptQuorum hat keinen dieser Dienste gemietet oder gemessen.',
    quickAnswerTop: {
      de: {
        question: 'Wie viel kostet eine Cloud-GPU pro Stunde 2026?',
        answer: 'Die Preisseite von Runpod nennt für die RTX 4090 0,89 $/Std., für eine A100 80 GB 2,09-2,19 $/Std. und für eine H100 2,89-4,39 $/Std.; Lambda nennt für die H100 3,79-4,89 $/Std. (beide gelesen am 23. Dezember 2026). Marktplatz-Preise schwanken je nach Host.',
        bullets: [
          'Runpod nennt auf seiner Preisseite keine Community-Cloud-Preise, und laut Dokumentation nimmt Runpod keine neuen Community-Cloud-Hosts mehr auf.',
          'Lambda nennt für die H100 3,79 $/Std. (PCIe) bis 4,89 $/Std. (SXM, 1 GPU) und keine RTX 4090 oder RTX 5090.',
          'In den gelesenen Momentaufnahmen zeigen Marktplätze wie Vast.ai und Clore.ai niedrigere Angebotspreise, die die Hosts festlegen; sie ändern sich minütlich, lesen Sie also das aktuelle Angebot.',
        ],
        updatedDate: '2026-12-23',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Die Preisseite von Runpod nennt für die RTX 4090 0,89 $/Std., für eine A100 80 GB 2,09-2,19 $/Std. und für eine H100 2,89-4,39 $/Std.; Lambda nennt für die H100 3,79-4,89 $/Std. (beide gelesen am 23. Dezember 2026).',
          'Auf der Preisseite von Runpod stehen keine Community-Cloud-Preise, und laut Dokumentation nimmt Runpod keine neuen Community-Cloud-Hosts mehr auf; Community-Preise auf älteren Seiten können daher veraltet sein.',
          'In den gelesenen Momentaufnahmen sind Marktplatz-Angebote günstiger, aber vom Host festgelegt: aliteq nennt für eine typische Vast.ai-RTX-4090 0,45 $/Std. (18. Dezember 2026), die Clore.ai-Rezension einen Median von 0,42 $/Std. für nicht vermietete RTX 4090 (23. Dezember 2026).',
          'Der Stundenpreis ist nicht die ganze Rechnung: Speicher, gestoppte Instanzen und Datentransfer werden bei jedem Anbieter nach eigenen Regeln berechnet.',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Kurzantwort: Die Karte zum Modell wählen',
        content: [
          '<strong>Der VRAM, den Ihr Modell braucht, bestimmt die Karte; der Stundenpreis kommt danach.</strong> Nach Einschätzung von PromptQuorum bezahlt man mit einer H100 für ein 13B-Modell Speicher, den der Job nicht nutzt.',
          'Für 7B-13B-Inferenz ist eine 24-GB-Karte wie die RTX 4090 (0,89 $/Std. bei Runpod, gelesen am 23. Dezember 2026) oder ein Marktplatz-Host ein üblicher Ausgangspunkt. Eine Llama-3.3-70B-Q4_K_M-Datei ist etwa 42,5 GB groß ([bartowski auf Hugging Face](https://huggingface.co/bartowski/Llama-3.3-70B-Instruct-GGUF)); nach Einschätzung von PromptQuorum wird es daher auf einer 48-GB-Karte (RTX A6000, 0,69 $/Std. bei Runpod) mit dem Kontext-Cache eng, während eine 80-GB-Karte (A100 PCIe, 2,09 $/Std.) Spielraum lässt.',
          'Für Training oder latenzkritisches Serving liegen die H100-Preise zwischen 2,89 $/Std. (Runpod PCIe) und 4,89 $/Std. (Lambda, 1 GPU SXM). Ob sich das lohnt, hängt vom gemessenen Durchsatz ab, nicht vom Listenpreis.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.runpod.io',
            productName: 'Runpod cloud GPUs',
            productCategory: 'cloud-gpu',
            label: 'Aktuelle Runpod-GPU-Preise ansehen',
          },
          {
            url: 'https://www.vast.ai',
            productName: 'Vast.ai marketplace',
            productCategory: 'cloud-gpu',
            label: 'Aktuelle Vast.ai-GPU-Preise ansehen',
          },
          {
            url: 'https://lambdalabs.com',
            productName: 'Lambda Labs cloud GPUs',
            productCategory: 'cloud-gpu',
            label: 'Aktuelle Lambda-Labs-GPU-Preise ansehen',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Stundenpreise nach Karte',
        content: [
          '<strong>Das sind Listenpreise pro GPU und Stunde.</strong> Sie wurden am 23. Dezember 2026 auf der [Preisseite von Runpod](https://www.runpod.io/pricing) (Stand 15. Dezember 2026) und der [Preisseite von Lambda](https://lambda.com/pricing) gelesen. Runpod listet On-Demand-Pods der Secure Cloud; Lambda listet die A100 80 GB nur in 8-GPU-Instanzen. Die Spannen umfassen PCIe- und SXM-Varianten, sofern ein Anbieter beide listet.',
          'Runpod listet außerdem eine H100 NVL für 3,19 $/Std.; sie ist eine 94-GB-Variante und nicht in der H100-Spanne enthalten. Vast.ai und Clore.ai stehen im nächsten Abschnitt, weil die Hosts dort die Preise festlegen.',
        ],
        columns: ['GPU', 'VRAM', 'Runpod-Listenpreis', 'Lambda-Listenpreis'],
        rows: [
          {
            'GPU': 'RTX 4090',
            'VRAM': '24 GB',
            'Runpod-Listenpreis': '0,89 $/Std.',
            'Lambda-Listenpreis': 'Nicht gelistet',
          },
          {
            'GPU': 'RTX 5090',
            'VRAM': '32 GB',
            'Runpod-Listenpreis': '1,39 $/Std.',
            'Lambda-Listenpreis': 'Nicht gelistet',
          },
          {
            'GPU': 'A100 80 GB',
            'VRAM': '80 GB',
            'Runpod-Listenpreis': '2,09-2,19 $/Std.',
            'Lambda-Listenpreis': '3,19 $/Std. (8-GPU)',
          },
          {
            'GPU': 'H100',
            'VRAM': '80 GB',
            'Runpod-Listenpreis': '2,89-4,39 $/Std.',
            'Lambda-Listenpreis': '3,79-4,89 $/Std.',
          },
        ],
      },
      marketplace: {
        id: 'marketplace',
        title: 'Marktplatz-Preise: Vast.ai und Clore.ai',
        content: [
          '<strong>Marktplatz-Preise legen die Hosts fest und sie folgen dem Angebot; einen einzigen Listenpreis gibt es nicht.</strong> Die [CLI-Seite von Vast.ai](https://vast.ai/developers/cli) nennt GPUs „ab 0,14 $/Std. (Spot) und 0,50 $/Std. (On-Demand)“, eine Untergrenze, die an keine bestimmte Karte gebunden ist; die Preisseite zeigt keine Preise pro GPU (gelesen am 23. Dezember 2026).',
          'Die Tabelle mischt zwei Quellen, die nicht direkt vergleichbar sind. Die Vast.ai-Spalte zeigt das typische (mediane) On-Demand-Angebot aus einem stündlichen Feed vom 18. Dezember 2026, veröffentlicht von [aliteq](https://aliteq.com/vast-ai-review), das eine Vast.ai-Empfehlungsseite betreibt; PromptQuorum hat es nicht überprüft. Die Clore.ai-Spalten sind Angebote aus der öffentlichen Marktplatz-API, wie sie die [Clore.ai-Rezension](/de/power-local-llm/clore-ai-review) tabelliert (gelesen am 23. Dezember 2026); „niedrigster“ schließt Angebote ein, die bereits vermietet sein können, und die Rezension nennt kein freies A100-80-GB-PCIe-Angebot.',
        ],
        columns: ['GPU', 'Vast.ai typisch (aliteq)', 'Clore.ai niedrigster', 'Clore.ai Median, frei'],
        rows: [
          {
            'GPU': 'RTX 3090',
            'Vast.ai typisch (aliteq)': '0,22 $/Std.',
            'Clore.ai niedrigster': '0,06 $/Std.',
            'Clore.ai Median, frei': '0,18 $/Std.',
          },
          {
            'GPU': 'RTX 4090',
            'Vast.ai typisch (aliteq)': '0,45 $/Std.',
            'Clore.ai niedrigster': '0,17 $/Std.',
            'Clore.ai Median, frei': '0,42 $/Std.',
          },
          {
            'GPU': 'RTX 5090',
            'Vast.ai typisch (aliteq)': '0,64 $/Std.',
            'Clore.ai niedrigster': '0,24 $/Std.',
            'Clore.ai Median, frei': '0,62 $/Std.',
          },
          {
            'GPU': 'A100 80 GB',
            'Vast.ai typisch (aliteq)': '1,14 $/Std. (SXM4)',
            'Clore.ai niedrigster': '0,23 $/Std. (PCIe)',
            'Clore.ai Median, frei': 'Keine frei',
          },
          {
            'GPU': 'H100',
            'Vast.ai typisch (aliteq)': '3,34 $/Std. (SXM)',
            'Clore.ai niedrigster': '1,25 $/Std. (NVL)',
            'Clore.ai Median, frei': '1,27 $/Std. (NVL)',
          },
        ],
        items: [
          'Anbieterporträts finden Sie in der [Vast.ai-Rezension](/de/power-local-llm/vast-ai-review), der [Clore.ai-Rezension](/de/power-local-llm/clore-ai-review) und im [Preisvergleich Runpod vs Vast.ai](/de/prompt-bites/runpod-vs-vastai-pricing).',
        ],
      },
      cheapest: {
        id: 'cheapest',
        title: 'Günstigere Karten pro Stunde',
        content: [
          '<strong>Unter den gelesenen Runpod-Pod-Preisen ist der niedrigste für eine 24-GB-Karte die RTX A5000 mit 0,27 $/Std.</strong> Ältere und kleinere Karten kosten pro Stunde weniger als eine A100 oder H100 und eignen sich für Inferenz mit kleinen Modellen und für Tests, nicht für große Trainingsläufe. Die Tabelle ergänzt die weiteren gelisteten Preise, die PromptQuorum für dieselben Karten gelesen hat.',
        ],
        columns: ['GPU', 'VRAM', 'Runpod-Listenpreis', 'Lambda / DigitalOcean'],
        rows: [
          {
            'GPU': 'RTX A5000',
            'VRAM': '24 GB',
            'Runpod-Listenpreis': '0,27 $/Std.',
            'Lambda / DigitalOcean': 'Nicht gelistet',
          },
          {
            'GPU': 'RTX 3090',
            'VRAM': '24 GB',
            'Runpod-Listenpreis': '0,50 $/Std.',
            'Lambda / DigitalOcean': 'Nicht gelistet',
          },
          {
            'GPU': 'L4',
            'VRAM': '24 GB',
            'Runpod-Listenpreis': '0,69 $/Std.',
            'Lambda / DigitalOcean': 'Nicht gelistet',
          },
          {
            'GPU': 'RTX A6000',
            'VRAM': '48 GB',
            'Runpod-Listenpreis': '0,69 $/Std.',
            'Lambda / DigitalOcean': 'Lambda 1,09 $/Std.',
          },
          {
            'GPU': 'L40S',
            'VRAM': '48 GB',
            'Runpod-Listenpreis': '1,09 $/Std.',
            'Lambda / DigitalOcean': 'DigitalOcean 1,57 $/Std.',
          },
          {
            'GPU': 'A10',
            'VRAM': '24 GB',
            'Runpod-Listenpreis': 'Nicht gelistet',
            'Lambda / DigitalOcean': 'Lambda 1,29 $/Std.',
          },
          {
            'GPU': 'RTX 4000 Ada',
            'VRAM': '20 GB',
            'Runpod-Listenpreis': 'Nicht gelistet',
            'Lambda / DigitalOcean': 'DigitalOcean 0,76 $/Std.',
          },
        ],
        items: [
          'Mieten statt kaufen: siehe den [Vergleich der Cloud-GPU-Anbieter](/de/power-local-llm/best-cloud-gpu-providers), die [Clore.ai-Rezension](/de/power-local-llm/clore-ai-review), die [Novita-AI-Rezension](/de/power-local-llm/novita-ai-review) und den [Vergleich Vultr, DigitalOcean und UpCloud](/de/power-local-llm/vultr-digitalocean-upcloud-gpu-cloud).',
          'Die DigitalOcean-Preise gelten pro GPU für die [GPU Droplets](https://www.digitalocean.com/pricing/gpu-droplets) (HGX H100 4,41 $/Std., gelesen am 23. Dezember 2026).',
        ],
      },
      beyondHourly: {
        id: 'beyond-hourly',
        title: 'Was der Stundenpreis nicht enthält',
        content: [
          '<strong>Ein Listenpreis deckt die GPU ab, solange die Instanz läuft; Speicher, gestoppte Instanzen und Datentransfer folgen den Regeln des jeweiligen Anbieters.</strong> Lesen Sie diese Zeilen, bevor Sie zwei Preise vergleichen. Quellen: [Runpod-Dokumentation](https://docs.runpod.io/pods/pricing), [Lambda-Abrechnungsdokumentation](https://docs.lambda.com/platform/billing/), [DigitalOcean GPU Droplets](https://www.digitalocean.com/products/gpu-droplets) und [Vast.ai-Abrechnungsdokumentation](https://docs.vast.ai/guides/reference/billing), gelesen am 23. Dezember 2026.',
        ],
        columns: ['Anbieter', 'Abrechnung', 'Speicher und gestoppt', 'Datentransfer'],
        rows: [
          {
            'Anbieter': 'Runpod',
            'Abrechnung': 'Pro Sekunde',
            'Speicher und gestoppt': 'Volume-Disk 0,10 $/GB-Monat, 0,20 $ gestoppt',
            'Datentransfer': 'Keine Ingress-/Egress-Gebühren',
          },
          {
            'Anbieter': 'Lambda',
            'Abrechnung': 'Minutenweise',
            'Speicher und gestoppt': 'Dateisysteme pro GiB-Monat',
            'Datentransfer': 'Laut Doku keine Ingress-/Egress-Gebühr',
          },
          {
            'Anbieter': 'DigitalOcean',
            'Abrechnung': 'Pro Sekunde, min. 5 Minuten',
            'Speicher und gestoppt': 'Ausgeschaltete Droplets werden berechnet',
            'Datentransfer': 'Nicht gelesen',
          },
          {
            'Anbieter': 'Vast.ai',
            'Abrechnung': 'Pro Sekunde',
            'Speicher und gestoppt': 'Berechnet, solange die Instanz existiert',
            'Datentransfer': 'Pro Byte, je nach Host',
          },
        ],
        items: [
          'Runpod: Zum Starten eines Pods brauchen Sie mindestens eine Stunde Guthaben, Pods stoppen bei einem Guthaben von 0 $, und Pods ohne Network Volume werden beendet; ein Network Volume kostet laut Preisseite 0,09 $/GB-Monat.',
          'Bei kurzen Jobs zählt die Rundung: Bei 0,89 $/Std., sekundengenau abgerechnet, kostet ein 20-Minuten-Lauf etwa 0,30 $ (Rechnung), während eine stundenweise Abrechnung eine volle Stunde berechnen würde.',
          'In der Lambda-Abrechnungsdokumentation steht im Abschnitt zu Dateisystemen „you are not charged for ingress or egress“; PromptQuorum hat nicht geprüft, was das umfasst.',
          'Serverless- und Cluster-Produkte haben eigene Preise: Runpod nennt A100 Serverless mit 2,99 $/Std. und H100-SXM-Cluster mit 5,27 $/GPU/Std.',
        ],
      },
      monthlyCost: {
        id: 'monthly-cost',
        title: 'Pro Job und pro Monat',
        content: [
          '<strong>Stundenpreise werden erst mit den Stunden multipliziert zu einem Budget.</strong> Die Tabelle ist eine Rechnung aus den oben genannten Runpod-Listenpreisen, kein Angebot: 240 Stunden sind angenommene 8 Stunden pro Tag über 30 Tage, 730 Stunden ein Monat im Dauerbetrieb.',
        ],
        columns: ['GPU (Runpod-Listenpreis)', 'Preis', '240 Stunden', '730 Stunden'],
        rows: [
          {
            'GPU (Runpod-Listenpreis)': 'RTX 4090',
            'Preis': '0,89 $/Std.',
            '240 Stunden': '213,60 $',
            '730 Stunden': '649,70 $',
          },
          {
            'GPU (Runpod-Listenpreis)': 'A100 PCIe 80 GB',
            'Preis': '2,09 $/Std.',
            '240 Stunden': '501,60 $',
            '730 Stunden': '1.525,70 $',
          },
          {
            'GPU (Runpod-Listenpreis)': 'H100 SXM',
            'Preis': '4,39 $/Std.',
            '240 Stunden': '1.053,60 $',
            '730 Stunden': '3.204,70 $',
          },
        ],
        items: [
          'Pro Job: Ein 20-stündiger Fine-Tuning-Lauf auf einer A100 PCIe kostet bei 2,09 $/Std. 41,80 $ vor Speicherkosten (Rechnung).',
          'Kaufen oder mieten: Teilen Sie den Kaufpreis durch den Stundenpreis. Ein hypothetischer Kaufpreis von 1.000 $ entspricht bei 0,89 $/Std. etwa 1.124 Stunden, ohne Strom, Wiederverkaufswert und Speicher; siehe [Lokales LLM vs. Cloud-GPU: Kosten](/de/local-llms/local-llm-vs-cloud-gpu-cost).',
        ],
      },
      regional: {
        id: 'regional',
        title: 'Europa, Japan und Korea: Anbieter mit lokaler Währung',
        content: [
          '<strong>Anbieter außerhalb der USA rechnen oft in lokaler Währung ab und nennen den Standort des Rechenzentrums.</strong> Die folgenden Angaben stammen von der jeweiligen Anbieterseite, gelesen am 23. Dezember 2026; die Behandlung der Umsatzsteuer ist angegeben, wo die Seite sie nennt. Wenn Daten in einer Region bleiben müssen, ist der Standort eine Frage für Ihre eigene Rechtsberatung; siehe [EU-DSGVO-Cloud-GPU: Hetzner vs Scaleway vs OVHcloud](/de/local-llms/eu-cloud-gpu-gdpr-2026) (keine Rechtsberatung).',
        ],
        items: [
          'Deutschland: [Hetzner GEX45](https://www.hetzner.com/dedicated-rootserver/gex45/), ein Dedicated Server mit RTX PRO 4000 Blackwell SFF (24 GB), 214,00 € pro Monat oder 0,3429 € pro Stunde ohne USt., zuzüglich 209 € einmaliger Einrichtungsgebühr.',
          'Europa: [Cherry Servers](https://www.cherryservers.com/dedicated-gpu-servers) listet eine A100 80 GB ab 2,019 €/Std., eine A40 ab 0,685 €/Std. und eine A10 ab 0,443 €/Std., alle mit dem Hinweis „Join waiting list“ (Warteliste); die Seite nennt die Umsatzsteuer nicht.',
          'Japan: [Sakura Internet](https://ai.sakura.ad.jp/gpu/) listet 高火力DOK ab 0,016 ¥ pro Sekunde (57,6 ¥ pro Stunde), sekundengenau abgerechnet, mit V100- und H100-Modellen; 高火力VRT beginnt bei 481 ¥ pro Stunde, stundenweise abgerechnet; beide Preise inklusive Steuer.',
          'Korea: [NAVER Cloud](https://www.ncloud.com/product/compute/gpuServer) listet als kleinste Konfiguration einen L40S-48-GB-Server (16 vCPU, 96 GB RAM) für 4.309 ₩ pro Stunde und einen L4-24-GB-Server (4 vCPU, 48 GB RAM) für 1.447 ₩ pro Stunde, ohne USt.; der Basisdatenträger wird separat berechnet, größere Konfigurationen kosten mehr.',
          'Nicht gelesen: Die Preisseiten von UpCloud und Vultr lieferten am 23. Dezember 2026 einen Zugriffsfehler; siehe den [Vergleich Vultr, DigitalOcean und UpCloud](/de/power-local-llm/vultr-digitalocean-upcloud-gpu-cloud).',
        ],
      },
      methodology: {
        id: 'methodology',
        title: 'So ist diese Seite entstanden',
        content: '**PromptQuorum hat keinen dieser Dienste gemietet oder gemessen.** Diese Seite beruht auf Anbieterseiten und Dokumentationen, gelesen am 23. Dezember 2026.',
        items: [
          '**Vom Anbieter angegeben:** Preise, Abrechnung und Speicherbedingungen von den Preisseiten und Dokumentationen von Runpod, Lambda, DigitalOcean, Vast.ai, Hetzner, Cherry Servers, Sakura Internet und NAVER Cloud (Links in den Abschnitten oben).',
          '**Drittquellen oder Marktplatzdaten:** der Vast.ai-Schnappschuss von aliteq, die Dateigröße auf Hugging Face und Clore.ai-Angebote, wie sie die Clore.ai-Rezension tabelliert. PromptQuorum hat sie nicht überprüft.',
          '**Nicht überprüft:** aktuelle Vast.ai-Angebote pro GPU, UpCloud- und Vultr-Preise (Zugriffsfehler am 23. Dezember 2026) sowie Verfügbarkeit, Geschwindigkeit und Stabilität eines Anbieters.',
          '**Rechnung:** Monats-, Job- und Break-even-Werte sind Berechnungen aus den genannten Preisen und angenommenen Stunden.',
          '**Preise ändern sich:** Anbieter passen ihre Preise an; prüfen Sie die Seiten, bevor Sie mieten.',
        ],
      },
      snippets: {
        id: 'snippets',
        title: 'Zusammenfassung',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Runpod nennt für die RTX 4090 0,89 $/Std., für eine A100 80 GB 2,09-2,19 $/Std. und für eine H100 2,89-4,39 $/Std.; Lambda nennt für die H100 3,79-4,89 $/Std. (beide gelesen am 23. Dezember 2026).' },
          { type: 'plain-terms', text: 'Cloud-GPUs werden pro Sekunde, Minute oder Stunde abgerechnet, und der Preis hängt von der Karte, dem Anbieter und davon ab, ob der Host eine Managed Cloud oder ein Marktplatz ist. Vergleichen Sie neben dem Stundenpreis auch Speicher und Datentransfer und prüfen Sie die Anbieterseite, bevor Sie buchen.' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Kurze Antworten zu Cloud-GPU-Preisen',
        faqs: [
          {
            q: 'Was kostet die stundenweise GPU-Miete?',
            a: 'Laut der Preisseite von Runpod (gelesen am 23. Dezember 2026) reichen die Pods von 0,27 $/Std. für eine RTX A5000 und 0,89 $/Std. für eine RTX 4090 bis zu 2,09-2,19 $/Std. für eine A100 80 GB und 2,89-4,39 $/Std. für eine H100. Lambda nennt für die H100 3,79-4,89 $/Std. Die Marktplatz-Preise bei Vast.ai und Clore.ai legen die Hosts fest, sie schwanken.',
          },
          {
            q: 'Was ist der niedrigste Stundenpreis für eine Cloud-GPU?',
            a: 'Unter den gelesenen festen Listenpreisen ist die RTX A5000 von Runpod mit 0,27 $/Std. der niedrigste 24-GB-Pod. Marktplatz-Angebote können niedriger sein: Die Clore.ai-Rezension nennt als niedrigstes RTX-3090-Angebot 0,06 $/Std., doch Angebote können bereits vermietet sein und schwanken je nach Host, prüfen Sie also das aktuelle Angebot.',
          },
          {
            q: 'Was kostet eine H100 pro Stunde?',
            a: 'Runpod nennt für die H100 PCIe 2,89 $/Std., für die NVL 3,19 $/Std. und für die SXM 4,39 $/Std.; Lambda nennt 3,79 $/Std. für die PCIe und 4,59-4,89 $/Std. pro GPU für SXM-Instanzen; DigitalOcean nennt für die HGX H100 4,41 $/Std. pro GPU (alle gelesen am 23. Dezember 2026). Variante und Instanzgröße verändern den Preis, vergleichen Sie daher dieselbe Variante.',
          },
          {
            q: 'Nennt Runpod noch Preise für die Community Cloud?',
            a: 'Nicht auf der am 23. Dezember 2026 gelesenen Preisseite, die keine Community-Cloud-Preise nennt. Laut [Dokumentation](https://docs.runpod.io/pods/choose-a-pod) nimmt Runpod keine neuen Hosts für die Community Cloud mehr auf, vorhandene Ressourcen bleiben verfügbar. Community-Preise auf älteren Seiten können veraltet sein.',
          },
          {
            q: 'Wann ist das Mieten einer Cloud-GPU günstiger als der Kauf?',
            a: 'Teilen Sie den Kaufpreis durch den Stundenpreis, um die Break-even-Stunden zu erhalten, ohne Strom, Wiederverkaufswert und Speicher. Ein hypothetischer Kaufpreis von 1.000 $ entspricht etwa 1.124 Stunden bei 0,89 $/Std. oder 478 Stunden bei 2,09 $/Std. Mieten passt zu kurzen oder stoßweisen Aufgaben, Kaufen zu dauerhafter täglicher Nutzung. Siehe [Lokales LLM vs. Cloud-GPU: Kosten](/de/local-llms/local-llm-vs-cloud-gpu-cost).',
          },
          {
            q: 'Warum kostet dieselbe GPU bei verschiedenen Anbietern unterschiedlich viel?',
            a: 'Variante (PCIe, SXM, NVL), Instanzgröße, Abrechnungseinheit, Region und Anbietertyp unterscheiden sich. Runpod und Lambda veröffentlichen Listenpreise; Vast.ai und Clore.ai sind Marktplätze, auf denen die Hosts die Preise festlegen und die Zuverlässigkeit schwankt. Vergleichen Sie Gleiches mit Gleichem, pro GPU und Stunde.',
          },
          {
            q: 'Enthalten die genannten Preise Speicher und Bandbreite?',
            a: 'Nicht unbedingt. Runpod berechnet Volume-Disk mit 0,10 $/GB-Monat im Betrieb und 0,20 $ im gestoppten Zustand und nennt keine Ingress- oder Egress-Gebühren; Vast.ai berechnet Speicher, solange eine Instanz existiert, auch wenn sie gestoppt ist, und Bandbreite pro Byte zu einem hostspezifischen Preis (Anbieterdokumentation, gelesen am 23. Dezember 2026).',
          },
          {
            q: 'Wie vergleiche ich Anbieter für meinen Workload?',
            a: 'Ermitteln Sie den benötigten VRAM (eine Llama-3.3-70B-Q4_K_M-Datei ist laut [Hugging Face](https://huggingface.co/bartowski/Llama-3.3-70B-Instruct-GGUF) etwa 42,5 GB groß), wählen Sie bei jedem Anbieter dieselbe GPU-Variante, multiplizieren Sie den Preis mit Ihren Stunden und addieren Sie Speicher und Datentransfer. Prüfen Sie vor der Buchung mindestens einen Anbieter mit festem Preis und einen Marktplatz.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Weiterführende Artikel',
        items: [
          '[Runpod vs Vast.ai: Preise im Vergleich](/de/prompt-bites/runpod-vs-vastai-pricing) — feste Listenpreise gegen Marktplatz-Angebote',
          '[Die günstigsten Wege, ein 70B-Modell lokal zu betreiben](/de/prompt-bites/cheapest-way-to-run-70b-model-locally) — Preis gegen Geschwindigkeit, plus Mietstunden, die jedem Kaufpreis entsprechen',
          '[Beste GPU unter 600 $ für lokale LLMs](/de/prompt-bites/best-gpu-under-600-local-llm) — Entscheidungshilfe Kaufen oder Mieten',
          '[GPU-Kaufratgeber für lokale LLMs 2026](/de/power-local-llm/best-gpu-buying-guide-local-llm-2026) — Überblick über den Hardwarekauf',
          '[Lokales LLM vs. Cloud-GPU: Kosten](/de/local-llms/local-llm-vs-cloud-gpu-cost) — Break-even-Stunden und Kosten pro Token',
          '[EU-DSGVO-Cloud-GPU: Hetzner vs Scaleway vs OVHcloud](/de/local-llms/eu-cloud-gpu-gdpr-2026) — Datenstandort und EU-Anbieter',
          'Anbieterporträts: [Vergleich der Cloud-GPU-Anbieter](/de/power-local-llm/best-cloud-gpu-providers), [Runpod-Rezension](/de/power-local-llm/runpod-review), [Vast.ai-Rezension](/de/power-local-llm/vast-ai-review), [Clore.ai-Rezension](/de/power-local-llm/clore-ai-review), [Novita-AI-Rezension](/de/power-local-llm/novita-ai-review) und [Vergleich Vultr, DigitalOcean und UpCloud](/de/power-local-llm/vultr-digitalocean-upcloud-gpu-cloud)',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/cloud-gpu-cost-per-hour-overview-hero-fr.webp',
    title: 'Combien coûte un GPU cloud par heure en 2026 ?',
    seoTitle: 'Coût horaire d\'un GPU cloud 2026 : RTX 4090, A100, H100',
    metaDescription: 'Coût horaire d\'un GPU cloud : Runpod indique la RTX 4090 à 0,89 $, l\'A100 80 GB à 2,09-2,19 $, la H100 à 2,89-4,39 $. Tarifs lus le 2026-12-23.',
    twitterDescription: 'Coût horaire d\'un GPU cloud d\'après les pages de tarifs des fournisseurs : Runpod, Lambda, DigitalOcean et offres de marketplaces. Tarifs lus le 2026-12-23.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    last_full_refresh: '2026-12-23',
    next_seo_review_due: '2027-04-01',
    last_seo_review: '2026-12-23',
    current_models_mentioned: [],
    current_hardware_mentioned: ['RTX 4090', 'RTX 5090', 'RTX 3090', 'RTX A5000', 'A100 80 GB', 'H100'],
    educationalLevel: 'Intermediate',
    audience: 'Développeurs qui comparent les tarifs de GPU cloud pour des charges LLM',
    affiliateDisclosure: true,
    affiliatePage: true,
    parentArticle: '/power-local-llm/best-gpu-buying-guide-local-llm-2026',
    siblingBites: ['runpod-vs-vastai-pricing', 'best-gpu-under-600-local-llm'],
    is_living_page: false,
    readTime: '7 min de lecture',
    leadAnswerBlock:
      'Runpod indique la RTX 4090 à 0,89 $/h, l\'A100 80 GB à 2,09-2,19 $/h et la H100 à 2,89-4,39 $/h ; Lambda indique la H100 à 3,79-4,89 $/h. Pages lues le 23 décembre 2026. Les prix des marketplaces sont fixés par les hôtes.',
    toc: [
      { label: 'Réponse rapide', anchor: '#best-pick' },
      { label: 'Tarifs horaires par carte', anchor: '#comparison' },
      { label: 'Tarifs des marketplaces', anchor: '#marketplace' },
      { label: 'Cartes à moindre prix', anchor: '#cheapest' },
      { label: 'Ce que le tarif horaire n\'inclut pas', anchor: '#beyond-hourly' },
      { label: 'Par job et par mois', anchor: '#monthly-cost' },
      { label: 'Europe, Japon et Corée', anchor: '#regional' },
      { label: 'Comment cette page a été construite', anchor: '#methodology' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Lectures associées', anchor: '#related' },
    ],
    intro:
      'En 2026, le prix d\'un GPU cloud dépend de la carte, de la variante (PCIe, SXM ou NVL), du fournisseur et du type d\'hôte : cloud géré ou marketplace. Cette page présente les tarifs horaires que Runpod, Lambda et d\'autres fournisseurs publient sur leurs propres pages, et ce que ces tarifs n\'incluent pas. Tous les chiffres ont été lus le 23 décembre 2026 ; PromptQuorum n\'a ni loué ni mesuré aucun de ces services.',
    quickAnswerTop: {
      fr: {
        question: 'Combien coûte un GPU cloud par heure en 2026 ?',
        answer: 'La page de tarifs de Runpod indique la RTX 4090 à 0,89 $/h, l\'A100 80 GB à 2,09-2,19 $/h et la H100 à 2,89-4,39 $/h ; Lambda indique la H100 à 3,79-4,89 $/h (pages lues le 23 décembre 2026). Les tarifs des marketplaces varient selon l\'hôte.',
        bullets: [
          'Runpod n\'affiche aucun tarif Community Cloud sur sa page de tarifs, et sa documentation indique qu\'il n\'accepte plus de nouveaux hôtes Community Cloud.',
          'Lambda indique la H100 de 3,79 $/h (PCIe) à 4,89 $/h (SXM, 1 GPU), et ne liste ni RTX 4090 ni RTX 5090.',
          'Dans les relevés lus, les marketplaces comme Vast.ai et Clore.ai affichent des prix demandés plus bas, fixés par les hôtes ; ils changent à la minute, lisez donc l\'offre en direct.',
        ],
        updatedDate: '2026-12-23',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'La page de tarifs de Runpod indique la RTX 4090 à 0,89 $/h, l\'A100 80 GB à 2,09-2,19 $/h et la H100 à 2,89-4,39 $/h ; Lambda indique la H100 à 3,79-4,89 $/h (pages lues le 23 décembre 2026).',
          'La page de tarifs de Runpod n\'affiche aucun tarif Community Cloud, et sa documentation indique qu\'il n\'accepte plus de nouveaux hôtes Community Cloud ; les prix Community cités sur d\'anciennes pages peuvent donc être périmés.',
          'Dans les relevés lus, les prix des marketplaces sont plus bas mais fixés par les hôtes : aliteq indique une RTX 4090 Vast.ai typique à 0,45 $/h (18 décembre 2026) et l\'avis sur Clore.ai une médiane de 0,42 $/h pour les RTX 4090 non louées (23 décembre 2026).',
          'Le tarif horaire n\'est pas toute la facture : le stockage, les instances arrêtées et le transfert de données sont facturés selon les règles de chaque fournisseur.',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Réponse rapide : choisir la carte selon le modèle',
        content: [
          '<strong>La VRAM dont votre modèle a besoin détermine la carte ; le tarif horaire vient ensuite.</strong> Selon l\'évaluation de PromptQuorum, payer une H100 pour un modèle 13B revient à payer de la mémoire que le job n\'utilise pas.',
          'Pour l\'inférence 7B-13B, une carte de 24 GB comme la RTX 4090 (0,89 $/h chez Runpod, lu le 23 décembre 2026) ou un hôte de marketplace est un point de départ courant. Un fichier Llama 3.3 70B Q4_K_M pèse environ 42,5 GB ([bartowski sur Hugging Face](https://huggingface.co/bartowski/Llama-3.3-70B-Instruct-GGUF)) ; selon l\'évaluation de PromptQuorum, une carte de 48 GB (RTX A6000, 0,69 $/h chez Runpod) est donc juste une fois le cache de contexte ajouté, alors qu\'une carte de 80 GB (A100 PCIe, 2,09 $/h) laisse de la marge.',
          'Pour l\'entraînement ou un service sensible à la latence, les tarifs de la H100 vont de 2,89 $/h (Runpod PCIe) à 4,89 $/h (Lambda, 1 GPU SXM). Savoir si cela vaut le coup dépend du débit que vous mesurez, pas du tarif affiché.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.runpod.io',
            productName: 'Runpod cloud GPUs',
            productCategory: 'cloud-gpu',
            label: 'Voir les tarifs GPU actuels de Runpod',
          },
          {
            url: 'https://www.vast.ai',
            productName: 'Vast.ai marketplace',
            productCategory: 'cloud-gpu',
            label: 'Voir les tarifs GPU actuels de Vast.ai',
          },
          {
            url: 'https://lambdalabs.com',
            productName: 'Lambda Labs cloud GPUs',
            productCategory: 'cloud-gpu',
            label: 'Voir les tarifs GPU actuels de Lambda Labs',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Tarifs horaires par carte',
        content: [
          '<strong>Ce sont des tarifs affichés par GPU et par heure.</strong> Ils ont été lus le 23 décembre 2026 sur la [page de tarifs de Runpod](https://www.runpod.io/pricing) (datée du 15 décembre 2026) et la [page de tarifs de Lambda](https://lambda.com/pricing). Runpod liste des pods à la demande de la Secure Cloud ; Lambda ne liste l\'A100 80 GB que dans des instances à 8 GPU. Les fourchettes couvrent les variantes PCIe et SXM lorsqu\'un fournisseur liste les deux.',
          'Runpod liste aussi une H100 NVL à 3,19 $/h ; c\'est une variante de 94 GB, absente de la fourchette H100. Vast.ai et Clore.ai figurent dans la section suivante, car les hôtes y fixent les prix.',
        ],
        columns: ['GPU', 'VRAM', 'Tarif Runpod', 'Tarif Lambda'],
        rows: [
          {
            'GPU': 'RTX 4090',
            'VRAM': '24 GB',
            'Tarif Runpod': '0,89 $/h',
            'Tarif Lambda': 'Non listée',
          },
          {
            'GPU': 'RTX 5090',
            'VRAM': '32 GB',
            'Tarif Runpod': '1,39 $/h',
            'Tarif Lambda': 'Non listée',
          },
          {
            'GPU': 'A100 80 GB',
            'VRAM': '80 GB',
            'Tarif Runpod': '2,09-2,19 $/h',
            'Tarif Lambda': '3,19 $/h (8 GPU)',
          },
          {
            'GPU': 'H100',
            'VRAM': '80 GB',
            'Tarif Runpod': '2,89-4,39 $/h',
            'Tarif Lambda': '3,79-4,89 $/h',
          },
        ],
      },
      marketplace: {
        id: 'marketplace',
        title: 'Tarifs des marketplaces : Vast.ai et Clore.ai',
        content: [
          '<strong>Les prix des marketplaces sont fixés par les hôtes et suivent l\'offre ; il n\'existe donc pas de tarif unique.</strong> La [page CLI de Vast.ai](https://vast.ai/developers/cli) annonce des GPU « à partir de 0,14 $/h (spot) et 0,50 $/h (à la demande) », un plancher qui n\'est lié à aucune carte ; sa page de tarifs n\'affiche aucun prix par GPU (lue le 23 décembre 2026).',
          'Le tableau mélange deux sources qui ne sont pas directement comparables. La colonne Vast.ai donne l\'offre à la demande typique (médiane) d\'un flux horaire du 18 décembre 2026, publié par [aliteq](https://aliteq.com/vast-ai-review), qui tient une page de parrainage Vast.ai ; PromptQuorum ne l\'a pas vérifiée. Les colonnes Clore.ai sont des annonces de son API publique de marketplace, telles que les tabule l\'[avis sur Clore.ai](/fr/power-local-llm/clore-ai-review) (lu le 23 décembre 2026) ; « le plus bas » inclut des annonces peut-être déjà louées, et l\'avis ne liste aucune annonce A100 80 GB PCIe libre.',
        ],
        columns: ['GPU', 'Vast.ai typique (aliteq)', 'Clore.ai le plus bas', 'Clore.ai médiane, libre'],
        rows: [
          {
            'GPU': 'RTX 3090',
            'Vast.ai typique (aliteq)': '0,22 $/h',
            'Clore.ai le plus bas': '0,06 $/h',
            'Clore.ai médiane, libre': '0,18 $/h',
          },
          {
            'GPU': 'RTX 4090',
            'Vast.ai typique (aliteq)': '0,45 $/h',
            'Clore.ai le plus bas': '0,17 $/h',
            'Clore.ai médiane, libre': '0,42 $/h',
          },
          {
            'GPU': 'RTX 5090',
            'Vast.ai typique (aliteq)': '0,64 $/h',
            'Clore.ai le plus bas': '0,24 $/h',
            'Clore.ai médiane, libre': '0,62 $/h',
          },
          {
            'GPU': 'A100 80 GB',
            'Vast.ai typique (aliteq)': '1,14 $/h (SXM4)',
            'Clore.ai le plus bas': '0,23 $/h (PCIe)',
            'Clore.ai médiane, libre': 'Aucune libre',
          },
          {
            'GPU': 'H100',
            'Vast.ai typique (aliteq)': '3,34 $/h (SXM)',
            'Clore.ai le plus bas': '1,25 $/h (NVL)',
            'Clore.ai médiane, libre': '1,27 $/h (NVL)',
          },
        ],
        items: [
          'Pour les présentations des fournisseurs, voir l\'[avis sur Vast.ai](/fr/power-local-llm/vast-ai-review), l\'[avis sur Clore.ai](/fr/power-local-llm/clore-ai-review) et la [comparaison de prix Runpod vs Vast.ai](/fr/prompt-bites/runpod-vs-vastai-pricing).',
        ],
      },
      cheapest: {
        id: 'cheapest',
        title: 'Cartes à moindre prix par heure',
        content: [
          '<strong>Parmi les tarifs de pods Runpod lus, le plus bas pour une carte de 24 GB est la RTX A5000 à 0,27 $/h.</strong> Les cartes plus anciennes et plus petites coûtent moins cher par heure qu\'une A100 ou une H100 ; elles conviennent à l\'inférence de petits modèles et aux tests, pas aux gros entraînements. Le tableau ajoute les autres tarifs listés que PromptQuorum a lus pour les mêmes cartes.',
        ],
        columns: ['GPU', 'VRAM', 'Tarif Runpod', 'Lambda / DigitalOcean'],
        rows: [
          {
            'GPU': 'RTX A5000',
            'VRAM': '24 GB',
            'Tarif Runpod': '0,27 $/h',
            'Lambda / DigitalOcean': 'Non listée',
          },
          {
            'GPU': 'RTX 3090',
            'VRAM': '24 GB',
            'Tarif Runpod': '0,50 $/h',
            'Lambda / DigitalOcean': 'Non listée',
          },
          {
            'GPU': 'L4',
            'VRAM': '24 GB',
            'Tarif Runpod': '0,69 $/h',
            'Lambda / DigitalOcean': 'Non listée',
          },
          {
            'GPU': 'RTX A6000',
            'VRAM': '48 GB',
            'Tarif Runpod': '0,69 $/h',
            'Lambda / DigitalOcean': 'Lambda 1,09 $/h',
          },
          {
            'GPU': 'L40S',
            'VRAM': '48 GB',
            'Tarif Runpod': '1,09 $/h',
            'Lambda / DigitalOcean': 'DigitalOcean 1,57 $/h',
          },
          {
            'GPU': 'A10',
            'VRAM': '24 GB',
            'Tarif Runpod': 'Non listée',
            'Lambda / DigitalOcean': 'Lambda 1,29 $/h',
          },
          {
            'GPU': 'RTX 4000 Ada',
            'VRAM': '20 GB',
            'Tarif Runpod': 'Non listée',
            'Lambda / DigitalOcean': 'DigitalOcean 0,76 $/h',
          },
        ],
        items: [
          'Louer plutôt qu\'acheter : voir la [comparaison des fournisseurs de GPU cloud](/fr/power-local-llm/best-cloud-gpu-providers), l\'[avis sur Clore.ai](/fr/power-local-llm/clore-ai-review), l\'[avis sur Novita AI](/fr/power-local-llm/novita-ai-review) et la [comparaison Vultr, DigitalOcean et UpCloud](/fr/power-local-llm/vultr-digitalocean-upcloud-gpu-cloud).',
          'Les tarifs DigitalOcean sont par GPU pour ses [GPU Droplets](https://www.digitalocean.com/pricing/gpu-droplets) (HGX H100 4,41 $/h, lu le 23 décembre 2026).',
        ],
      },
      beyondHourly: {
        id: 'beyond-hourly',
        title: 'Ce que le tarif horaire n\'inclut pas',
        content: [
          '<strong>Un tarif affiché couvre le GPU tant que l\'instance tourne ; le stockage, les instances arrêtées et le transfert de données suivent les règles de chaque fournisseur.</strong> Lisez ces lignes avant de comparer deux tarifs. Sources : [documentation Runpod](https://docs.runpod.io/pods/pricing), [documentation de facturation Lambda](https://docs.lambda.com/platform/billing/), [DigitalOcean GPU Droplets](https://www.digitalocean.com/products/gpu-droplets) et [documentation de facturation Vast.ai](https://docs.vast.ai/guides/reference/billing), lues le 23 décembre 2026.',
        ],
        columns: ['Fournisseur', 'Facturation', 'Stockage et arrêt', 'Transfert de données'],
        rows: [
          {
            'Fournisseur': 'Runpod',
            'Facturation': 'À la seconde',
            'Stockage et arrêt': 'Disque 0,10 $/GB-mois, 0,20 $ à l\'arrêt',
            'Transfert de données': 'Pas de frais d\'entrée/sortie',
          },
          {
            'Fournisseur': 'Lambda',
            'Facturation': 'Par minute',
            'Stockage et arrêt': 'Systèmes de fichiers par GiB-mois',
            'Transfert de données': 'Doc : pas de frais entrée/sortie',
          },
          {
            'Fournisseur': 'DigitalOcean',
            'Facturation': 'À la seconde, 5 min minimum',
            'Stockage et arrêt': 'Droplets éteints toujours facturés',
            'Transfert de données': 'Non lu',
          },
          {
            'Fournisseur': 'Vast.ai',
            'Facturation': 'À la seconde',
            'Stockage et arrêt': 'Facturé tant que l\'instance existe',
            'Transfert de données': 'Par octet, selon l\'hôte',
          },
        ],
        items: [
          'Runpod : il faut au moins une heure de crédit pour déployer un pod, les pods s\'arrêtent à un solde de 0 $, et les pods sans network volume sont supprimés ; un network volume coûte 0,09 $/GB-mois selon la page de tarifs.',
          'L\'arrondi compte pour les jobs courts : à 0,89 $/h facturé à la seconde, une exécution de 20 minutes coûte environ 0,30 $ (calcul), alors qu\'une facturation horaire compterait une heure entière.',
          'La documentation de facturation de Lambda indique « you are not charged for ingress or egress » dans sa section sur les systèmes de fichiers ; PromptQuorum n\'a pas vérifié ce que cela couvre.',
          'Les produits serverless et cluster ont leurs propres tarifs : Runpod indique l\'A100 Serverless à 2,99 $/h et les clusters H100 SXM à 5,27 $/GPU/h.',
        ],
      },
      monthlyCost: {
        id: 'monthly-cost',
        title: 'Par job et par mois',
        content: [
          '<strong>Un tarif horaire ne devient un budget qu\'une fois multiplié par les heures.</strong> Le tableau est un calcul à partir des tarifs Runpod ci-dessus, pas un devis : 240 heures correspondent à 8 heures par jour pendant 30 jours (hypothèse), et 730 heures à un mois en fonctionnement continu.',
        ],
        columns: ['GPU (tarif Runpod)', 'Tarif', '240 heures', '730 heures'],
        rows: [
          {
            'GPU (tarif Runpod)': 'RTX 4090',
            'Tarif': '0,89 $/h',
            '240 heures': '213,60 $',
            '730 heures': '649,70 $',
          },
          {
            'GPU (tarif Runpod)': 'A100 PCIe 80 GB',
            'Tarif': '2,09 $/h',
            '240 heures': '501,60 $',
            '730 heures': '1 525,70 $',
          },
          {
            'GPU (tarif Runpod)': 'H100 SXM',
            'Tarif': '4,39 $/h',
            '240 heures': '1 053,60 $',
            '730 heures': '3 204,70 $',
          },
        ],
        items: [
          'Par job : un fine-tuning de 20 heures sur une A100 PCIe à 2,09 $/h coûte 41,80 $ hors stockage (calcul).',
          'Acheter ou louer : divisez le prix d\'achat par le tarif horaire. Un achat hypothétique de 1 000 $ équivaut à environ 1 124 heures à 0,89 $/h, hors électricité, valeur de revente et stockage ; voir [LLM local vs GPU cloud : coûts](/fr/local-llms/local-llm-vs-cloud-gpu-cost).',
        ],
      },
      regional: {
        id: 'regional',
        title: 'Europe, Japon et Corée : fournisseurs en monnaie locale',
        content: [
          '<strong>Les fournisseurs hors des États-Unis facturent souvent en monnaie locale et indiquent l\'emplacement du centre de données.</strong> Les chiffres ci-dessous viennent de la page de chaque fournisseur, lue le 23 décembre 2026 ; le traitement de la TVA est indiqué lorsque la page le précise. Si des données doivent rester dans une région, l\'emplacement relève de votre propre conseil juridique ; voir [GPU cloud, RGPD et UE : Hetzner vs Scaleway vs OVHcloud](/fr/local-llms/eu-cloud-gpu-gdpr-2026) (pas un conseil juridique).',
        ],
        items: [
          'Allemagne : [Hetzner GEX45](https://www.hetzner.com/dedicated-rootserver/gex45/), un serveur dédié avec une RTX PRO 4000 Blackwell SFF (24 GB), 214,00 € par mois ou 0,3429 € par heure hors TVA, plus 209 € de frais d\'installation uniques.',
          'Europe : [Cherry Servers](https://www.cherryservers.com/dedicated-gpu-servers) liste une A100 80 GB à partir de 2,019 €/h, une A40 à partir de 0,685 €/h et une A10 à partir de 0,443 €/h, toutes avec la mention « Join waiting list » (liste d\'attente) ; la page n\'indique pas le traitement de la TVA.',
          'Japon : [Sakura Internet](https://ai.sakura.ad.jp/gpu/) liste 高火力DOK à partir de 0,016 ¥ par seconde (57,6 ¥ par heure), facturé à la seconde, avec des modèles V100 et H100 ; 高火力VRT commence à 481 ¥ par heure, facturé à l\'heure ; les deux prix s\'entendent taxe comprise.',
          'Corée : [NAVER Cloud](https://www.ncloud.com/product/compute/gpuServer) liste, en configuration d\'entrée, un serveur L40S 48 GB (16 vCPU, 96 GB de RAM) à 4 309 ₩ par heure et un serveur L4 24 GB (4 vCPU, 48 GB de RAM) à 1 447 ₩ par heure, hors TVA ; le disque de base est facturé à part et les configurations plus grandes coûtent plus cher.',
          'Non lu : les pages de tarifs d\'UpCloud et de Vultr ont renvoyé une erreur d\'accès le 23 décembre 2026 ; voir la [comparaison Vultr, DigitalOcean et UpCloud](/fr/power-local-llm/vultr-digitalocean-upcloud-gpu-cloud).',
        ],
      },
      methodology: {
        id: 'methodology',
        title: 'Comment cette page a été construite',
        content: '**PromptQuorum n\'a ni loué ni mesuré aucun de ces services.** Cette page repose sur des pages de fournisseurs et des documentations lues le 23 décembre 2026.',
        items: [
          '**Indiqué par le fournisseur :** tarifs, facturation et conditions de stockage tirés des pages de tarifs et des documentations de Runpod, Lambda, DigitalOcean, Vast.ai, Hetzner, Cherry Servers, Sakura Internet et NAVER Cloud (liens dans les sections ci-dessus).',
          '**Sources tierces ou données de marketplace :** l\'instantané Vast.ai d\'aliteq, la taille du fichier sur Hugging Face et les annonces Clore.ai telles que les tabule l\'avis sur Clore.ai. PromptQuorum ne les a pas vérifiés.',
          '**Non vérifié :** les offres Vast.ai en direct par GPU, les tarifs UpCloud et Vultr (erreur d\'accès le 23 décembre 2026), ainsi que la disponibilité, la vitesse et la stabilité de tout fournisseur.',
          '**Calcul :** les montants mensuels, par job et de point mort sont des calculs à partir des tarifs indiqués et d\'heures supposées.',
          '**Les prix bougent :** les fournisseurs modifient leurs tarifs ; consultez leurs pages avant de louer.',
        ],
      },
      snippets: {
        id: 'snippets',
        title: 'Résumé',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Runpod indique la RTX 4090 à 0,89 $/h, l\'A100 80 GB à 2,09-2,19 $/h et la H100 à 2,89-4,39 $/h, et Lambda indique la H100 à 3,79-4,89 $/h (pages lues le 23 décembre 2026).' },
          { type: 'plain-terms', text: 'Les GPU cloud sont facturés à la seconde, à la minute ou à l\'heure, et le prix dépend de la carte, du fournisseur et du type d\'hôte : cloud géré ou marketplace. Comparez le stockage et le transfert de données en plus du tarif horaire, et consultez la page du fournisseur avant de réserver.' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Réponses rapides sur les prix des GPU cloud',
        faqs: [
          {
            q: 'Combien coûte la location d\'un GPU à l\'heure ?',
            a: 'Selon la page de tarifs de Runpod (lue le 23 décembre 2026), les pods vont de 0,27 $/h pour une RTX A5000 et 0,89 $/h pour une RTX 4090 à 2,09-2,19 $/h pour une A100 80 GB et 2,89-4,39 $/h pour une H100. Lambda indique la H100 à 3,79-4,89 $/h. Les tarifs des marketplaces Vast.ai et Clore.ai sont fixés par les hôtes et varient.',
          },
          {
            q: 'Quel est le tarif horaire le plus bas pour un GPU cloud ?',
            a: 'Parmi les tarifs fixes lus, la RTX A5000 de Runpod à 0,27 $/h est le pod de 24 GB le moins cher. Les annonces de marketplace peuvent être plus basses : l\'avis sur Clore.ai indique une annonce RTX 3090 à 0,06 $/h au plus bas, mais les annonces peuvent déjà être louées et varient selon l\'hôte ; vérifiez donc l\'offre en direct.',
          },
          {
            q: 'Combien coûte une H100 par heure ?',
            a: 'Runpod indique la H100 PCIe à 2,89 $/h, la NVL à 3,19 $/h et la SXM à 4,39 $/h ; Lambda indique 3,79 $/h pour la PCIe et 4,59-4,89 $/h par GPU pour les instances SXM ; DigitalOcean indique la HGX H100 à 4,41 $/h par GPU (pages lues le 23 décembre 2026). La variante et la taille de l\'instance modifient le tarif ; comparez donc la même variante.',
          },
          {
            q: 'Runpod affiche-t-il encore des prix Community Cloud ?',
            a: 'Pas sur la page de tarifs lue le 23 décembre 2026, qui ne liste aucun tarif Community Cloud. La [documentation](https://docs.runpod.io/pods/choose-a-pod) de Runpod indique qu\'il n\'accepte plus de nouveaux hôtes pour la Community Cloud et que les ressources existantes restent disponibles. Les prix Community cités sur d\'anciennes pages peuvent être périmés.',
          },
          {
            q: 'Quand louer un GPU cloud revient-il moins cher qu\'en acheter un ?',
            a: 'Divisez le prix d\'achat par le tarif horaire pour obtenir les heures de point mort, hors électricité, valeur de revente et stockage. Un achat hypothétique de 1 000 $ équivaut à environ 1 124 heures à 0,89 $/h ou 478 heures à 2,09 $/h. La location convient aux usages courts ou ponctuels, l\'achat à un usage quotidien soutenu. Voir [LLM local vs GPU cloud : coûts](/fr/local-llms/local-llm-vs-cloud-gpu-cost).',
          },
          {
            q: 'Pourquoi le même GPU coûte-t-il des montants différents selon les fournisseurs ?',
            a: 'La variante (PCIe, SXM, NVL), la taille de l\'instance, l\'unité de facturation, la région et le type de fournisseur diffèrent. Runpod et Lambda publient des tarifs affichés ; Vast.ai et Clore.ai sont des marketplaces où les hôtes fixent les prix et où la fiabilité varie. Comparez des choses comparables, par GPU et par heure.',
          },
          {
            q: 'Les tarifs indiqués incluent-ils le stockage et la bande passante ?',
            a: 'Pas forcément. Runpod facture le disque de volume 0,10 $/GB-mois en fonctionnement et 0,20 $ à l\'arrêt, et indique ne pas facturer l\'entrée ni la sortie de données ; Vast.ai facture le stockage tant qu\'une instance existe, même arrêtée, et la bande passante à l\'octet à un prix propre à l\'hôte (documentations des fournisseurs, lues le 23 décembre 2026).',
          },
          {
            q: 'Comment comparer les fournisseurs pour ma charge de travail ?',
            a: 'Déterminez la VRAM nécessaire (un fichier Llama 3.3 70B Q4_K_M pèse environ 42,5 GB selon [Hugging Face](https://huggingface.co/bartowski/Llama-3.3-70B-Instruct-GGUF)), choisissez la même variante de GPU chez chaque fournisseur, multipliez le tarif par vos heures, puis ajoutez le stockage et le transfert de données. Vérifiez au moins un fournisseur à tarif fixe et une marketplace avant de réserver.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Lectures associées',
        items: [
          '[Runpod vs Vast.ai : comparaison des prix](/fr/prompt-bites/runpod-vs-vastai-pricing) — tarifs affichés contre offres de marketplace',
          '[Les moyens les moins chers d\'exécuter un modèle 70B en local](/fr/prompt-bites/cheapest-way-to-run-70b-model-locally) — prix contre vitesse, plus les heures de location équivalentes à chaque prix d\'achat',
          '[Meilleur GPU à moins de 600 $ pour LLM locaux](/fr/prompt-bites/best-gpu-under-600-local-llm) — aide à la décision achat ou location',
          '[Guide d\'achat de GPU pour LLM locaux 2026](/fr/power-local-llm/best-gpu-buying-guide-local-llm-2026) — vue d\'ensemble de l\'achat de matériel',
          '[LLM local vs GPU cloud : coûts](/fr/local-llms/local-llm-vs-cloud-gpu-cost) — heures de point mort et coût par token',
          '[GPU cloud, RGPD et UE : Hetzner vs Scaleway vs OVHcloud](/fr/local-llms/eu-cloud-gpu-gdpr-2026) — emplacement des données et fournisseurs de l\'UE',
          'Présentations des fournisseurs : [comparaison des fournisseurs de GPU cloud](/fr/power-local-llm/best-cloud-gpu-providers), [avis sur Runpod](/fr/power-local-llm/runpod-review), [avis sur Vast.ai](/fr/power-local-llm/vast-ai-review), [avis sur Clore.ai](/fr/power-local-llm/clore-ai-review), [avis sur Novita AI](/fr/power-local-llm/novita-ai-review) et [comparaison Vultr, DigitalOcean et UpCloud](/fr/power-local-llm/vultr-digitalocean-upcloud-gpu-cloud)',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/cloud-gpu-cost-per-hour-overview-hero-ja.webp',
    title: '2026年、クラウドGPUの時間料金はいくら？',
    seoTitle: 'クラウドGPU 時間料金 2026 | Prompt Bites',
    metaDescription: 'クラウドGPUの時間料金：RunpodはRTX 4090を$0.89、A100 80 GBを$2.09-2.19、H100を$2.89-4.39と掲載。Lambdaも比較。2026-12-23に読み取りました。',
    twitterDescription: '各社の料金ページで見るクラウドGPUの時間料金：Runpod、Lambda、DigitalOcean、マーケットプレイスの掲載価格。2026-12-23に読み取りました。',
    publishDate: '2026-05-22',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    last_full_refresh: '2026-12-23',
    next_seo_review_due: '2027-04-01',
    last_seo_review: '2026-12-23',
    current_models_mentioned: [],
    current_hardware_mentioned: ['RTX 4090', 'RTX 5090', 'RTX 3090', 'RTX A5000', 'A100 80 GB', 'H100'],
    educationalLevel: 'Intermediate',
    audience: 'LLM向けのクラウドGPU料金を比較する開発者',
    affiliateDisclosure: true,
    affiliatePage: true,
    parentArticle: '/power-local-llm/best-gpu-buying-guide-local-llm-2026',
    siblingBites: ['runpod-vs-vastai-pricing', 'best-gpu-under-600-local-llm'],
    is_living_page: false,
    readTime: '7分で読める',
    leadAnswerBlock:
      'Runpodの料金ページはRTX 4090を$0.89/時間、A100 80 GBを$2.09-2.19/時間、H100を$2.89-4.39/時間と掲載し、LambdaはH100を$3.79-4.89/時間と掲載しています。どちらも2026年12月23日に読み取りました。マーケットプレイスの料金はホストが決めます。',
    toc: [
      { label: 'クイックアンサー', anchor: '#best-pick' },
      { label: 'カード別の時間料金', anchor: '#comparison' },
      { label: 'マーケットプレイスの料金', anchor: '#marketplace' },
      { label: '料金が低めのカード', anchor: '#cheapest' },
      { label: '時間料金に含まれないもの', anchor: '#beyond-hourly' },
      { label: 'ジョブ単位と月単位', anchor: '#monthly-cost' },
      { label: '日本・欧州・韓国の事業者', anchor: '#regional' },
      { label: 'このページの作り方', anchor: '#methodology' },
      { label: 'FAQ', anchor: '#faq' },
      { label: '関連記事', anchor: '#related' },
    ],
    intro:
      '2026年のクラウドGPU料金は、カード、バリアント（PCIe、SXM、NVL）、事業者、そしてホストがマネージドクラウドかマーケットプレイスかによって変わります。このページでは、Runpod、Lambdaなどが各社のページで公開している時間料金と、その料金に含まれないものをまとめます。数値はすべて2026年12月23日に読み取ったもので、PromptQuorumはこれらのサービスを借りたり測定したりしていません。',
    quickAnswerTop: {
      ja: {
        question: '2026年、クラウドGPUの時間料金はいくらですか？',
        answer: 'Runpodの料金ページはRTX 4090を$0.89/時間、A100 80 GBを$2.09-2.19/時間、H100を$2.89-4.39/時間と掲載し、LambdaはH100を$3.79-4.89/時間と掲載しています（どちらも2026年12月23日に読み取りました）。マーケットプレイスの料金はホストによって異なります。',
        bullets: [
          'Runpodは料金ページにCommunity Cloudの料金を載せておらず、ドキュメントでは新規のCommunity Cloudホストの受け入れを終了したと説明しています。',
          'LambdaはH100を$3.79/時間（PCIe）から$4.89/時間（SXM、1 GPU）まで掲載しており、RTX 4090とRTX 5090は掲載していません。',
          '読み取ったスナップショットでは、Vast.aiやClore.aiのようなマーケットプレイスはホストが決めた低めの希望価格を表示していますが、分単位で変わるため、最新の掲載内容を確認してください。',
        ],
        updatedDate: '2026-12-23',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Runpodの料金ページはRTX 4090を$0.89/時間、A100 80 GBを$2.09-2.19/時間、H100を$2.89-4.39/時間と掲載し、LambdaはH100を$3.79-4.89/時間と掲載しています（どちらも2026年12月23日に読み取りました）。',
          'Runpodの料金ページにCommunity Cloudの料金はなく、ドキュメントでは新規のCommunity Cloudホストを受け付けていないと説明しています。古いページに載っているCommunity価格は現在と異なる可能性があります。',
          '読み取ったスナップショットでは、マーケットプレイスの希望価格は低めですが、ホストが決めます。aliteqは一般的なVast.aiのRTX 4090を$0.45/時間（2026年12月18日）、Clore.aiのレビューは未レンタルのRTX 4090の中央値を$0.42/時間（2026年12月23日）としています。',
          '時間料金だけが請求額ではありません。ストレージ、停止中のインスタンス、データ転送の扱いは事業者ごとに異なります。',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'クイックアンサー：モデルに合うカードを選ぶ',
        content: [
          '<strong>カードはモデルが必要とするVRAMで決まり、時間料金はその次です。</strong>PromptQuorumの見立てでは、13BモデルのためにH100を借りると、ジョブが使わないメモリ分まで支払うことになります。',
          '7B-13Bの推論では、RTX 4090のような24 GBカード（Runpodで$0.89/時間、2026年12月23日に読み取り）やマーケットプレイスのホストが一般的な出発点です。Llama 3.3 70BのQ4_K_Mファイルは約42.5 GBです（[Hugging FaceのbartowskiのGGUF](https://huggingface.co/bartowski/Llama-3.3-70B-Instruct-GGUF)）。PromptQuorumの見立てでは、48 GBカード（RTX A6000、Runpodで$0.69/時間）はコンテキストキャッシュを加えると余裕が少なく、80 GBカード（A100 PCIe、$2.09/時間）なら余裕があります。',
          '学習やレイテンシに敏感な運用では、H100は$2.89/時間（Runpod PCIe）から$4.89/時間（Lambda、1 GPU SXM）です。見合うかどうかは、掲載料金ではなく実測したスループットで決まります。',
        ],
        affiliateLinks: [
          {
            url: 'https://www.runpod.io',
            productName: 'Runpod cloud GPUs',
            productCategory: 'cloud-gpu',
            label: 'Runpodの現在のGPU料金を確認',
          },
          {
            url: 'https://www.vast.ai',
            productName: 'Vast.ai marketplace',
            productCategory: 'cloud-gpu',
            label: 'Vast.aiの現在のGPU料金を確認',
          },
          {
            url: 'https://lambdalabs.com',
            productName: 'Lambda Labs cloud GPUs',
            productCategory: 'cloud-gpu',
            label: 'Lambda Labsの現在のGPU料金を確認',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'カード別の時間料金',
        content: [
          '<strong>以下は1 GPUあたり1時間の掲載料金です。</strong>[Runpodの料金ページ](https://www.runpod.io/pricing)（2026年12月15日付）と[Lambdaの料金ページ](https://lambda.com/pricing)から、2026年12月23日に読み取りました。RunpodはSecure Cloudのオンデマンドポッドを掲載し、LambdaはA100 80 GBを8 GPUのインスタンスでのみ掲載しています。範囲は、事業者がPCIeとSXMの両方を掲載している場合は両方を含みます。',
          'RunpodはH100 NVLも$3.19/時間で掲載していますが、これは94 GBのバリアントのため、H100の範囲には含めていません。Vast.aiとClore.aiはホストが価格を決めるため、次のセクションで扱います。',
        ],
        columns: ['GPU', 'VRAM', 'Runpodの掲載料金', 'Lambdaの掲載料金'],
        rows: [
          {
            'GPU': 'RTX 4090',
            'VRAM': '24 GB',
            'Runpodの掲載料金': '$0.89/時間',
            'Lambdaの掲載料金': '掲載なし',
          },
          {
            'GPU': 'RTX 5090',
            'VRAM': '32 GB',
            'Runpodの掲載料金': '$1.39/時間',
            'Lambdaの掲載料金': '掲載なし',
          },
          {
            'GPU': 'A100 80 GB',
            'VRAM': '80 GB',
            'Runpodの掲載料金': '$2.09-2.19/時間',
            'Lambdaの掲載料金': '$3.19/時間（8 GPU）',
          },
          {
            'GPU': 'H100',
            'VRAM': '80 GB',
            'Runpodの掲載料金': '$2.89-4.39/時間',
            'Lambdaの掲載料金': '$3.79-4.89/時間',
          },
        ],
      },
      marketplace: {
        id: 'marketplace',
        title: 'マーケットプレイスの料金：Vast.aiとClore.ai',
        content: [
          '<strong>マーケットプレイスの価格はホストが決め、需給で動くため、単一の掲載料金はありません。</strong>[Vast.aiのCLIページ](https://vast.ai/developers/cli)は「GPUは$0.14/時間（スポット）、$0.50/時間（オンデマンド）から」と案内していますが、これは特定のカードに結び付いた下限ではありません。料金ページにGPUごとの料金は載っていません（2026年12月23日に読み取り）。',
          '表は、そのまま比べられない2つの情報源を並べています。Vast.aiの列は、[aliteq](https://aliteq.com/vast-ai-review)が公開する2026年12月18日の時間別フィードにある一般的な（中央値の）オンデマンド価格です。aliteqはVast.aiの紹介ページを運営しており、PromptQuorumは数値を検証していません。Clore.aiの列は、公開マーケットプレイスAPIの掲載内容を[Clore.aiのレビュー](/ja/power-local-llm/clore-ai-review)が表にしたものです（2026年12月23日に読み取り）。「最低」にはすでにレンタル中の掲載が含まれる場合があり、レビューには空きのあるA100 80 GB PCIeの掲載はありません。',
        ],
        columns: ['GPU', 'Vast.ai一般的（aliteq）', 'Clore.ai最低', 'Clore.ai中央値（空き）'],
        rows: [
          {
            'GPU': 'RTX 3090',
            'Vast.ai一般的（aliteq）': '$0.22/時間',
            'Clore.ai最低': '$0.06/時間',
            'Clore.ai中央値（空き）': '$0.18/時間',
          },
          {
            'GPU': 'RTX 4090',
            'Vast.ai一般的（aliteq）': '$0.45/時間',
            'Clore.ai最低': '$0.17/時間',
            'Clore.ai中央値（空き）': '$0.42/時間',
          },
          {
            'GPU': 'RTX 5090',
            'Vast.ai一般的（aliteq）': '$0.64/時間',
            'Clore.ai最低': '$0.24/時間',
            'Clore.ai中央値（空き）': '$0.62/時間',
          },
          {
            'GPU': 'A100 80 GB',
            'Vast.ai一般的（aliteq）': '$1.14/時間（SXM4）',
            'Clore.ai最低': '$0.23/時間（PCIe）',
            'Clore.ai中央値（空き）': '空きなし',
          },
          {
            'GPU': 'H100',
            'Vast.ai一般的（aliteq）': '$3.34/時間（SXM）',
            'Clore.ai最低': '$1.25/時間（NVL）',
            'Clore.ai中央値（空き）': '$1.27/時間（NVL）',
          },
        ],
        items: [
          '各サービスの詳細は、[Vast.aiのレビュー](/ja/power-local-llm/vast-ai-review)、[Clore.aiのレビュー](/ja/power-local-llm/clore-ai-review)、[RunpodとVast.aiの料金比較](/ja/prompt-bites/runpod-vs-vastai-pricing)を参照してください。',
        ],
      },
      cheapest: {
        id: 'cheapest',
        title: '料金が低めのカード',
        content: [
          '<strong>読み取ったRunpodのポッド料金のうち、24 GBカードで最も低いのはRTX A5000の$0.27/時間です。</strong>古い世代や小さいカードは、A100やH100より時間あたりの料金が低く、小さいモデルの推論やテスト向きで、大規模な学習には向きません。表には、同じカードについてPromptQuorumが読み取った他社の掲載料金を加えています。',
        ],
        columns: ['GPU', 'VRAM', 'Runpodの掲載料金', 'Lambda / DigitalOcean'],
        rows: [
          {
            'GPU': 'RTX A5000',
            'VRAM': '24 GB',
            'Runpodの掲載料金': '$0.27/時間',
            'Lambda / DigitalOcean': '掲載なし',
          },
          {
            'GPU': 'RTX 3090',
            'VRAM': '24 GB',
            'Runpodの掲載料金': '$0.50/時間',
            'Lambda / DigitalOcean': '掲載なし',
          },
          {
            'GPU': 'L4',
            'VRAM': '24 GB',
            'Runpodの掲載料金': '$0.69/時間',
            'Lambda / DigitalOcean': '掲載なし',
          },
          {
            'GPU': 'RTX A6000',
            'VRAM': '48 GB',
            'Runpodの掲載料金': '$0.69/時間',
            'Lambda / DigitalOcean': 'Lambda $1.09/時間',
          },
          {
            'GPU': 'L40S',
            'VRAM': '48 GB',
            'Runpodの掲載料金': '$1.09/時間',
            'Lambda / DigitalOcean': 'DigitalOcean $1.57/時間',
          },
          {
            'GPU': 'A10',
            'VRAM': '24 GB',
            'Runpodの掲載料金': '掲載なし',
            'Lambda / DigitalOcean': 'Lambda $1.29/時間',
          },
          {
            'GPU': 'RTX 4000 Ada',
            'VRAM': '20 GB',
            'Runpodの掲載料金': '掲載なし',
            'Lambda / DigitalOcean': 'DigitalOcean $0.76/時間',
          },
        ],
        items: [
          '購入ではなくレンタルを検討する場合は、[クラウドGPU事業者の比較](/ja/power-local-llm/best-cloud-gpu-providers)、[Clore.aiのレビュー](/ja/power-local-llm/clore-ai-review)、[Novita AIのレビュー](/ja/power-local-llm/novita-ai-review)、[Vultr・DigitalOcean・UpCloudのGPU比較](/ja/power-local-llm/vultr-digitalocean-upcloud-gpu-cloud)を参照してください。',
          'DigitalOceanの料金は[GPU Droplets](https://www.digitalocean.com/pricing/gpu-droplets)の1 GPUあたりです（HGX H100は$4.41/時間、2026年12月23日に読み取り）。',
        ],
      },
      beyondHourly: {
        id: 'beyond-hourly',
        title: '時間料金に含まれないもの',
        content: [
          '<strong>掲載料金はインスタンスが稼働している間のGPU料金です。ストレージ、停止中のインスタンス、データ転送は事業者ごとのルールに従います。</strong>2つの料金を比べる前に、この表を確認してください。出典は、[Runpodのドキュメント](https://docs.runpod.io/pods/pricing)、[Lambdaの課金ドキュメント](https://docs.lambda.com/platform/billing/)、[DigitalOcean GPU Droplets](https://www.digitalocean.com/products/gpu-droplets)、[Vast.aiの課金ドキュメント](https://docs.vast.ai/guides/reference/billing)で、2026年12月23日に読み取りました。',
        ],
        columns: ['事業者', '課金単位', 'ストレージと停止中', 'データ転送'],
        rows: [
          {
            '事業者': 'Runpod',
            '課金単位': '秒単位',
            'ストレージと停止中': 'ボリュームディスク$0.10/GB・月、停止中$0.20',
            'データ転送': '受信・送信とも無料',
          },
          {
            '事業者': 'Lambda',
            '課金単位': '1分単位',
            'ストレージと停止中': 'ファイルシステムはGiB・月で課金',
            'データ転送': 'ドキュメント上は受信・送信の課金なし',
          },
          {
            '事業者': 'DigitalOcean',
            '課金単位': '秒単位、最低5分',
            'ストレージと停止中': '電源オフのDropletも課金',
            'データ転送': '未確認',
          },
          {
            '事業者': 'Vast.ai',
            '課金単位': '秒単位',
            'ストレージと停止中': 'インスタンスが存在する間は課金',
            'データ転送': 'バイト単位、ホストにより異なる',
          },
        ],
        items: [
          'Runpod：ポッドのデプロイには1時間分以上のクレジットが必要で、残高が$0になるとポッドは停止し、ネットワークボリュームのないポッドは削除されます。ネットワークボリュームは料金ページで$0.09/GB・月です。',
          '短いジョブでは課金の丸めが効きます。秒単位課金なら、$0.89/時間で20分の実行は約$0.30です（計算）。時間単位の課金では1時間分が請求されます。',
          'Lambdaの課金ドキュメントはファイルシステムの項で「you are not charged for ingress or egress」と述べています。何が対象かはPromptQuorumでは確認していません。',
          'サーバーレスとクラスターは別料金です。RunpodはA100 Serverlessを$2.99/時間、H100 SXMクラスターを$5.27/GPU/時間と掲載しています。',
        ],
      },
      monthlyCost: {
        id: 'monthly-cost',
        title: 'ジョブ単位と月単位',
        content: [
          '<strong>時間料金は、時間数を掛けて初めて予算になります。</strong>表は上のRunpodの掲載料金から計算した値で、見積もりではありません。240時間は1日8時間を30日間と仮定した値、730時間は24時間稼働の1か月です。',
        ],
        columns: ['GPU（Runpodの掲載料金）', '料金', '240時間', '730時間'],
        rows: [
          {
            'GPU（Runpodの掲載料金）': 'RTX 4090',
            '料金': '$0.89/時間',
            '240時間': '$213.60',
            '730時間': '$649.70',
          },
          {
            'GPU（Runpodの掲載料金）': 'A100 PCIe 80 GB',
            '料金': '$2.09/時間',
            '240時間': '$501.60',
            '730時間': '$1,525.70',
          },
          {
            'GPU（Runpodの掲載料金）': 'H100 SXM',
            '料金': '$4.39/時間',
            '240時間': '$1,053.60',
            '730時間': '$3,204.70',
          },
        ],
        items: [
          'ジョブ単位：A100 PCIeで20時間のファインチューニングを$2.09/時間で行うと、ストレージを除いて$41.80です（計算）。',
          '購入かレンタルか：購入価格を時間料金で割ります。仮に$1,000で購入する場合、$0.89/時間なら約1,124時間に相当します（電気代、再販価値、ストレージは除く）。詳しくは[ローカルLLMとクラウドGPUのコスト比較](/ja/local-llms/local-llm-vs-cloud-gpu-cost)を参照してください。',
        ],
      },
      regional: {
        id: 'regional',
        title: '日本・欧州・韓国：現地通貨で課金する事業者',
        content: [
          '<strong>米国外の事業者は、現地通貨で課金し、データセンターの所在地を示していることが多くあります。</strong>以下の数値は各社のページから2026年12月23日に読み取ったもので、税の扱いはページに記載がある場合のみ示しています。データを特定の地域に置く必要がある場合、所在地の判断はご自身の法的助言に従ってください。[EU GDPRとクラウドGPU：Hetzner・Scaleway・OVHcloud](/ja/local-llms/eu-cloud-gpu-gdpr-2026)も参照してください（法的助言ではありません）。',
        ],
        items: [
          '日本：[さくらインターネット](https://ai.sakura.ad.jp/gpu/)は、高火力DOKを0.016円/秒（57.6円/時間）から、秒単位課金で掲載しており、V100とH100のモデルがあります。高火力VRTは481円/時間から、時間単位課金です。どちらも税込です。',
          'ドイツ：[Hetzner GEX45](https://www.hetzner.com/dedicated-rootserver/gex45/)は、RTX PRO 4000 Blackwell SFF（24 GB）搭載の専用サーバーで、月額€214.00または1時間あたり€0.3429（いずれも付加価値税別）、ほかに初期費用€209です。',
          '欧州：[Cherry Servers](https://www.cherryservers.com/dedicated-gpu-servers)は、A100 80 GBを€2.019/時間から、A40を€0.685/時間から、A10を€0.443/時間からで掲載し、いずれも「Join waiting list」（順番待ち）の表示です。ページに税の扱いの記載はありません。',
          '韓国：[NAVER Cloud](https://www.ncloud.com/product/compute/gpuServer)は、最小構成のL40S 48 GBサーバー（16 vCPU、メモリ96 GB）を1時間あたり4,309ウォン、最小構成のL4 24 GBサーバー（4 vCPU、メモリ48 GB）を1時間あたり1,447ウォンで掲載しています（付加価値税別）。基本ディスクは別料金で、大きい構成はより高くなります。',
          '未確認：UpCloudとVultrの料金ページは2026年12月23日にアクセスエラーとなりました。[Vultr・DigitalOcean・UpCloudのGPU比較](/ja/power-local-llm/vultr-digitalocean-upcloud-gpu-cloud)を参照してください。',
        ],
      },
      methodology: {
        id: 'methodology',
        title: 'このページの作り方',
        content: '**PromptQuorumはこれらのサービスを借りたり測定したりしていません。**このページは、2026年12月23日に読み取った事業者のページとドキュメントに基づいています。',
        items: [
          '**事業者の記載：**Runpod、Lambda、DigitalOcean、Vast.ai、Hetzner、Cherry Servers、さくらインターネット、NAVER Cloudの料金、課金、ストレージの条件は、各社の料金ページとドキュメントによります（リンクは上の各セクション）。',
          '**第三者またはマーケットプレイスのデータ：**aliteqのVast.aiスナップショット、Hugging Faceのファイルサイズ、Clore.aiのレビューが表にしたClore.aiの掲載内容です。PromptQuorumは検証していません。',
          '**未確認：**Vast.aiのGPUごとの最新オファー、UpCloudとVultrの料金（2026年12月23日にアクセスエラー）、各事業者の稼働率、速度、提供状況。',
          '**計算：**月額、ジョブ単位、損益分岐の数値は、記載された料金と仮定した時間から計算した値です。',
          '**料金は変わります：**事業者は料金を改定します。借りる前に各社のページを確認してください。',
        ],
      },
      snippets: {
        id: 'snippets',
        title: 'まとめ',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Runpodの料金ページはRTX 4090を$0.89/時間、A100 80 GBを$2.09-2.19/時間、H100を$2.89-4.39/時間と掲載し、LambdaはH100を$3.79-4.89/時間と掲載しています（どちらも2026年12月23日に読み取りました）。' },
          { type: 'plain-terms', text: 'クラウドGPUは秒・分・時間単位で課金され、価格はカード、事業者、ホストがマネージドクラウドかマーケットプレイスかで変わります。時間料金に加えてストレージとデータ転送の条件も比べ、予約の前に事業者のページを確認してください。' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'クラウドGPU料金のよくある質問',
        faqs: [
          {
            q: 'GPUを時間単位でレンタルする料金はいくらですか？',
            a: 'Runpodの料金ページ（2026年12月23日に読み取り）では、ポッドはRTX A5000の$0.27/時間、RTX 4090の$0.89/時間から、A100 80 GBの$2.09-2.19/時間、H100の$2.89-4.39/時間までです。LambdaはH100を$3.79-4.89/時間と掲載しています。Vast.aiとClore.aiのマーケットプレイス料金はホストが決めるため変動します。',
          },
          {
            q: 'クラウドGPUの時間料金で最も低いのはいくらですか？',
            a: '読み取った固定の掲載料金のうち、24 GBポッドで最も低いのはRunpodのRTX A5000の$0.27/時間です。マーケットプレイスの掲載はさらに低い場合があり、Clore.aiのレビューではRTX 3090の最低掲載が$0.06/時間ですが、すでにレンタル中の場合があり、ホストによっても異なるため、最新のオファーを確認してください。',
          },
          {
            q: 'H100は1時間いくらですか？',
            a: 'RunpodはH100 PCIeを$2.89/時間、NVLを$3.19/時間、SXMを$4.39/時間と掲載しています。LambdaはPCIeを$3.79/時間、SXMインスタンスを1 GPUあたり$4.59-4.89/時間、DigitalOceanはHGX H100を1 GPUあたり$4.41/時間と掲載しています（いずれも2026年12月23日に読み取り）。バリアントとインスタンスの大きさで料金が変わるため、同じバリアントどうしで比べてください。',
          },
          {
            q: 'RunpodはまだCommunity Cloudの料金を掲載していますか？',
            a: '2026年12月23日に読み取った料金ページには、Community Cloudの料金はありません。Runpodの[ドキュメント](https://docs.runpod.io/pods/choose-a-pod)は、Community Cloudの新規ホストの受け入れを終了し、既存のリソースは引き続き利用できると述べています。古いページに載っているCommunity価格は現在と異なる可能性があります。',
          },
          {
            q: 'クラウドGPUのレンタルと購入はどちらが安くなりますか？',
            a: '購入価格を時間料金で割ると損益分岐の時間数が出ます（電気代、再販価値、ストレージは除く）。仮に$1,000で購入する場合、$0.89/時間なら約1,124時間、$2.09/時間なら約478時間に相当します。レンタルは短時間や不定期の作業に、購入は毎日の継続的な利用に向きます。[ローカルLLMとクラウドGPUのコスト比較](/ja/local-llms/local-llm-vs-cloud-gpu-cost)を参照してください。',
          },
          {
            q: '同じGPUでも事業者によって料金が違うのはなぜですか？',
            a: 'バリアント（PCIe、SXM、NVL）、インスタンスの大きさ、課金単位、リージョン、事業者の種類が異なるためです。RunpodとLambdaは掲載料金を公開し、Vast.aiとClore.aiはホストが価格を決めるマーケットプレイスで、信頼性もまちまちです。1 GPU・1時間あたりで、同じ条件どうしを比べてください。',
          },
          {
            q: '掲載料金にストレージと帯域は含まれますか？',
            a: '含まれるとは限りません。Runpodはボリュームディスクを稼働中$0.10/GB・月、停止中$0.20で課金し、受信・送信の料金はないと述べています。Vast.aiはインスタンスが存在する間は停止中でもストレージを課金し、帯域はホスト固有の価格でバイト単位に課金します（各社のドキュメント、2026年12月23日に読み取り）。データ転送料が気になる場合は、この点を事業者ごとに確認してください。',
          },
          {
            q: '自分の用途に合う事業者はどう比べればよいですか？',
            a: 'まずモデルに必要なVRAMを調べます（Llama 3.3 70BのQ4_K_Mファイルは[Hugging Face](https://huggingface.co/bartowski/Llama-3.3-70B-Instruct-GGUF)によると約42.5 GBです）。次に各事業者で同じGPUバリアントを選び、料金に利用時間を掛け、ストレージとデータ転送を加えます。予約の前に、固定料金の事業者とマーケットプレイスを少なくとも1つずつ確認してください。',
          },
        ],
      },
      related: {
        id: 'related',
        title: '関連記事',
        items: [
          '[RunpodとVast.aiの料金比較](/ja/prompt-bites/runpod-vs-vastai-pricing) — 固定の掲載料金とマーケットプレイスのオファー',
          '[70Bモデルをローカルで動かす最も安い方法](/ja/prompt-bites/cheapest-way-to-run-70b-model-locally) — 価格と速度、購入価格に相当するレンタル時間',
          '[ローカルLLM向け600ドル以下のGPU](/ja/prompt-bites/best-gpu-under-600-local-llm) — 購入かレンタルかの判断材料',
          '[ローカルLLM向けGPU購入ガイド2026](/ja/power-local-llm/best-gpu-buying-guide-local-llm-2026) — ハードウェア購入の全体像',
          '[ローカルLLMとクラウドGPUのコスト比較](/ja/local-llms/local-llm-vs-cloud-gpu-cost) — 損益分岐の時間とトークンあたりのコスト',
          '[EU GDPRとクラウドGPU：Hetzner・Scaleway・OVHcloud](/ja/local-llms/eu-cloud-gpu-gdpr-2026) — データの所在地とEUの事業者',
          '各サービスの詳細：[クラウドGPU事業者の比較](/ja/power-local-llm/best-cloud-gpu-providers)、[Runpodのレビュー](/ja/power-local-llm/runpod-review)、[Vast.aiのレビュー](/ja/power-local-llm/vast-ai-review)、[Clore.aiのレビュー](/ja/power-local-llm/clore-ai-review)、[Novita AIのレビュー](/ja/power-local-llm/novita-ai-review)、[Vultr・DigitalOcean・UpCloudのGPU比較](/ja/power-local-llm/vultr-digitalocean-upcloud-gpu-cloud)',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/cloud-gpu-cost-per-hour-overview-hero-zh.webp',
    title: '2026年云GPU每小时多少钱？',
    seoTitle: '云GPU每小时价格 2026 | Prompt Bites',
    metaDescription: '云GPU每小时价格：Runpod标价RTX 4090 $0.89、A100 80 GB $2.09-2.19、H100 $2.89-4.39；Lambda H100 $3.79-4.89。读取于2026-12-23。',
    twitterDescription: '依据各供应商价格页的云GPU每小时价格：Runpod、Lambda、DigitalOcean及市场平台挂牌价。价格读取于2026-12-23。',
    publishDate: '2026-05-22',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    last_full_refresh: '2026-12-23',
    next_seo_review_due: '2027-04-01',
    last_seo_review: '2026-12-23',
    current_models_mentioned: [],
    current_hardware_mentioned: ['RTX 4090', 'RTX 5090', 'RTX 3090', 'RTX A5000', 'A100 80 GB', 'H100'],
    educationalLevel: 'Intermediate',
    audience: '为LLM工作负载比较云GPU价格的开发者',
    affiliateDisclosure: true,
    affiliatePage: true,
    parentArticle: '/power-local-llm/best-gpu-buying-guide-local-llm-2026',
    siblingBites: ['runpod-vs-vastai-pricing', 'best-gpu-under-600-local-llm'],
    is_living_page: false,
    readTime: '阅读约7分钟',
    leadAnswerBlock:
      'Runpod价格页标注RTX 4090为$0.89/小时，A100 80 GB为$2.09-2.19/小时，H100为$2.89-4.39/小时；Lambda标注H100为$3.79-4.89/小时。两个页面均读取于2026年12月23日。市场平台的价格由主机自行设定。',
    toc: [
      { label: '快速回答', anchor: '#best-pick' },
      { label: '各显卡每小时价格', anchor: '#comparison' },
      { label: '市场平台价格', anchor: '#marketplace' },
      { label: '价格较低的显卡', anchor: '#cheapest' },
      { label: '小时价格不包含什么', anchor: '#beyond-hourly' },
      { label: '按任务和按月计算', anchor: '#monthly-cost' },
      { label: '欧洲、日本和韩国', anchor: '#regional' },
      { label: '本页如何制作', anchor: '#methodology' },
      { label: '常见问题', anchor: '#faq' },
      { label: '相关阅读', anchor: '#related' },
    ],
    intro:
      '2026年云GPU的价格取决于显卡型号、变体（PCIe、SXM或NVL）、供应商，以及主机是托管云还是市场平台。本页整理Runpod、Lambda等供应商在各自页面上公布的每小时价格，以及这些价格不包含的费用。所有数字读取于2026年12月23日；PromptQuorum没有租用或测试过这些服务。',
    quickAnswerTop: {
      zh: {
        question: '2026年云GPU每小时多少钱？',
        answer: 'Runpod价格页标注RTX 4090为$0.89/小时，A100 80 GB为$2.09-2.19/小时，H100为$2.89-4.39/小时；Lambda标注H100为$3.79-4.89/小时（均读取于2026年12月23日）。市场平台的价格因主机而异。',
        bullets: [
          'Runpod的价格页没有列出Community Cloud价格，其文档称不再接受新的Community Cloud主机。',
          'Lambda标注H100为$3.79/小时（PCIe）至$4.89/小时（SXM，1块GPU），没有列出RTX 4090或RTX 5090。',
          '在读取的快照中，Vast.ai和Clore.ai等市场平台显示由主机设定的较低挂牌价，这些价格每分钟都在变化，请查看实时报价。',
        ],
        updatedDate: '2026-12-23',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Runpod价格页标注RTX 4090为$0.89/小时，A100 80 GB为$2.09-2.19/小时，H100为$2.89-4.39/小时；Lambda标注H100为$3.79-4.89/小时（均读取于2026年12月23日）。',
          'Runpod的价格页没有列出Community Cloud价格，其文档称不再接受新的Community Cloud主机，因此旧页面上引用的Community价格可能已经过时。',
          '在读取的快照中，市场平台的挂牌价更低，但由主机设定：aliteq给出Vast.ai上典型RTX 4090为$0.45/小时（2026年12月18日），Clore.ai点评给出未出租RTX 4090的中位数为$0.42/小时（2026年12月23日）。',
          '每小时价格不是全部账单：存储、已停止的实例和数据传输，各供应商按各自的规则计费。',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: '快速回答：按模型选择显卡',
        content: [
          '<strong>模型所需的显存决定选哪张卡，每小时价格排在其后。</strong>在PromptQuorum看来，为13B模型租用H100，是在为任务用不到的显存付费。',
          '对于7B-13B推理，RTX 4090这样的24 GB显卡（Runpod上$0.89/小时，读取于2026年12月23日）或市场平台的主机是常见的起点。Llama 3.3 70B的Q4_K_M文件约为42.5 GB（[Hugging Face上的bartowski](https://huggingface.co/bartowski/Llama-3.3-70B-Instruct-GGUF)）。在PromptQuorum看来，加上上下文缓存后，48 GB显卡（RTX A6000，Runpod上$0.69/小时）会比较紧张，而80 GB显卡（A100 PCIe，$2.09/小时）留有余量。',
          '对于训练或对延迟敏感的服务，H100的价格从$2.89/小时（Runpod PCIe）到$4.89/小时（Lambda，1块GPU SXM）。是否划算取决于你实测的吞吐量，而不是标价。',
        ],
        affiliateLinks: [
          {
            url: 'https://www.runpod.io',
            productName: 'Runpod cloud GPUs',
            productCategory: 'cloud-gpu',
            label: '查看Runpod当前GPU价格',
          },
          {
            url: 'https://www.vast.ai',
            productName: 'Vast.ai marketplace',
            productCategory: 'cloud-gpu',
            label: '查看Vast.ai当前GPU价格',
          },
          {
            url: 'https://lambdalabs.com',
            productName: 'Lambda Labs cloud GPUs',
            productCategory: 'cloud-gpu',
            label: '查看Lambda Labs当前GPU价格',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: '各显卡每小时价格',
        content: [
          '<strong>以下是每块GPU每小时的标价。</strong>读取于2026年12月23日，来源是[Runpod价格页](https://www.runpod.io/pricing)（页面日期为2026年12月15日）和[Lambda价格页](https://lambda.com/pricing)。Runpod列出的是Secure Cloud的按需Pod；Lambda只在8块GPU的实例中列出A100 80 GB。当供应商同时列出PCIe和SXM变体时，区间同时涵盖两者。',
          'Runpod还列出了H100 NVL，$3.19/小时；它是94 GB的变体，不在H100区间内。Vast.ai和Clore.ai的价格由主机设定，放在下一节。',
        ],
        columns: ['GPU', '显存', 'Runpod标价', 'Lambda标价'],
        rows: [
          {
            'GPU': 'RTX 4090',
            '显存': '24 GB',
            'Runpod标价': '$0.89/小时',
            'Lambda标价': '未列出',
          },
          {
            'GPU': 'RTX 5090',
            '显存': '32 GB',
            'Runpod标价': '$1.39/小时',
            'Lambda标价': '未列出',
          },
          {
            'GPU': 'A100 80 GB',
            '显存': '80 GB',
            'Runpod标价': '$2.09-2.19/小时',
            'Lambda标价': '$3.19/小时（8块GPU）',
          },
          {
            'GPU': 'H100',
            '显存': '80 GB',
            'Runpod标价': '$2.89-4.39/小时',
            'Lambda标价': '$3.79-4.89/小时',
          },
        ],
      },
      marketplace: {
        id: 'marketplace',
        title: '市场平台价格：Vast.ai和Clore.ai',
        content: [
          '<strong>市场平台的价格由主机设定并随供需变化，因此没有统一的标价。</strong>[Vast.ai的CLI页面](https://vast.ai/developers/cli)标示GPU“起价$0.14/小时（竞价）和$0.50/小时（按需）”，这是一个下限，并不对应某一款显卡；其价格页没有列出每块GPU的价格（读取于2026年12月23日）。',
          '下表混合了两个不能直接比较的来源。Vast.ai一列是[aliteq](https://aliteq.com/vast-ai-review)发布的2026年12月18日每小时数据中的典型（中位数）按需报价；aliteq运营着Vast.ai的推荐页面，PromptQuorum没有核实这些数字。Clore.ai各列来自其公开市场API的挂牌数据，由[Clore.ai点评](/zh/power-local-llm/clore-ai-review)汇总成表（读取于2026年12月23日）；“最低”包含可能已被租走的挂牌，该点评中没有空闲的A100 80 GB PCIe挂牌。',
        ],
        columns: ['GPU', 'Vast.ai典型（aliteq）', 'Clore.ai最低', 'Clore.ai中位数（空闲）'],
        rows: [
          {
            'GPU': 'RTX 3090',
            'Vast.ai典型（aliteq）': '$0.22/小时',
            'Clore.ai最低': '$0.06/小时',
            'Clore.ai中位数（空闲）': '$0.18/小时',
          },
          {
            'GPU': 'RTX 4090',
            'Vast.ai典型（aliteq）': '$0.45/小时',
            'Clore.ai最低': '$0.17/小时',
            'Clore.ai中位数（空闲）': '$0.42/小时',
          },
          {
            'GPU': 'RTX 5090',
            'Vast.ai典型（aliteq）': '$0.64/小时',
            'Clore.ai最低': '$0.24/小时',
            'Clore.ai中位数（空闲）': '$0.62/小时',
          },
          {
            'GPU': 'A100 80 GB',
            'Vast.ai典型（aliteq）': '$1.14/小时（SXM4）',
            'Clore.ai最低': '$0.23/小时（PCIe）',
            'Clore.ai中位数（空闲）': '无空闲',
          },
          {
            'GPU': 'H100',
            'Vast.ai典型（aliteq）': '$3.34/小时（SXM）',
            'Clore.ai最低': '$1.25/小时（NVL）',
            'Clore.ai中位数（空闲）': '$1.27/小时（NVL）',
          },
        ],
        items: [
          '各服务商的详细介绍见[Vast.ai点评](/zh/power-local-llm/vast-ai-review)、[Clore.ai点评](/zh/power-local-llm/clore-ai-review)和[Runpod与Vast.ai价格对比](/zh/prompt-bites/runpod-vs-vastai-pricing)。',
        ],
      },
      cheapest: {
        id: 'cheapest',
        title: '每小时价格较低的显卡',
        content: [
          '<strong>在读取的Runpod Pod价格中，24 GB显卡里最低的是RTX A5000，$0.27/小时。</strong>较旧、较小的显卡每小时价格低于A100或H100，适合小模型推理和测试，不适合大规模训练。下表补充了PromptQuorum为同样的显卡读取到的其他标价。',
        ],
        columns: ['GPU', '显存', 'Runpod标价', 'Lambda / DigitalOcean'],
        rows: [
          {
            'GPU': 'RTX A5000',
            '显存': '24 GB',
            'Runpod标价': '$0.27/小时',
            'Lambda / DigitalOcean': '未列出',
          },
          {
            'GPU': 'RTX 3090',
            '显存': '24 GB',
            'Runpod标价': '$0.50/小时',
            'Lambda / DigitalOcean': '未列出',
          },
          {
            'GPU': 'L4',
            '显存': '24 GB',
            'Runpod标价': '$0.69/小时',
            'Lambda / DigitalOcean': '未列出',
          },
          {
            'GPU': 'RTX A6000',
            '显存': '48 GB',
            'Runpod标价': '$0.69/小时',
            'Lambda / DigitalOcean': 'Lambda $1.09/小时',
          },
          {
            'GPU': 'L40S',
            '显存': '48 GB',
            'Runpod标价': '$1.09/小时',
            'Lambda / DigitalOcean': 'DigitalOcean $1.57/小时',
          },
          {
            'GPU': 'A10',
            '显存': '24 GB',
            'Runpod标价': '未列出',
            'Lambda / DigitalOcean': 'Lambda $1.29/小时',
          },
          {
            'GPU': 'RTX 4000 Ada',
            '显存': '20 GB',
            'Runpod标价': '未列出',
            'Lambda / DigitalOcean': 'DigitalOcean $0.76/小时',
          },
        ],
        items: [
          '租用而不是购买：参见[云GPU供应商对比](/zh/power-local-llm/best-cloud-gpu-providers)、[Clore.ai点评](/zh/power-local-llm/clore-ai-review)、[Novita AI点评](/zh/power-local-llm/novita-ai-review)和[Vultr、DigitalOcean与UpCloud GPU对比](/zh/power-local-llm/vultr-digitalocean-upcloud-gpu-cloud)。',
          'DigitalOcean的价格按其[GPU Droplets](https://www.digitalocean.com/pricing/gpu-droplets)的每块GPU计（HGX H100为$4.41/小时，读取于2026年12月23日）。',
        ],
      },
      beyondHourly: {
        id: 'beyond-hourly',
        title: '小时价格不包含什么',
        content: [
          '<strong>标价只覆盖实例运行期间的GPU费用；存储、已停止的实例和数据传输遵循各供应商自己的规则。</strong>比较两个价格之前，请先看下表。来源：[Runpod文档](https://docs.runpod.io/pods/pricing)、[Lambda计费文档](https://docs.lambda.com/platform/billing/)、[DigitalOcean GPU Droplets](https://www.digitalocean.com/products/gpu-droplets)和[Vast.ai计费文档](https://docs.vast.ai/guides/reference/billing)，读取于2026年12月23日。',
        ],
        columns: ['供应商', '计费单位', '存储与停止后', '数据传输'],
        rows: [
          {
            '供应商': 'Runpod',
            '计费单位': '按秒',
            '存储与停止后': '卷磁盘$0.10/GB·月，停止后$0.20',
            '数据传输': '入站、出站均不收费',
          },
          {
            '供应商': 'Lambda',
            '计费单位': '按分钟',
            '存储与停止后': '文件系统按GiB·月计费',
            '数据传输': '文档称不收入站、出站费用',
          },
          {
            '供应商': 'DigitalOcean',
            '计费单位': '按秒，最低5分钟',
            '存储与停止后': '关机的Droplet仍计费',
            '数据传输': '未读取',
          },
          {
            '供应商': 'Vast.ai',
            '计费单位': '按秒',
            '存储与停止后': '实例存在期间持续计费',
            '数据传输': '按字节，因主机而异',
          },
        ],
        items: [
          'Runpod：部署Pod至少需要1小时的余额，余额降到$0时Pod会停止，没有网络卷的Pod会被终止；价格页标注网络卷为$0.09/GB·月。',
          '对于短任务，计费取整很重要：按秒计费时，$0.89/小时运行20分钟约为$0.30（计算），而按小时计费会收取整整一小时。',
          'Lambda的计费文档在文件系统部分写道“you are not charged for ingress or egress”；这涵盖哪些范围，PromptQuorum没有测试。',
          '无服务器和集群产品有单独的价格：Runpod标注A100 Serverless为$2.99/小时，H100 SXM集群为$5.27/GPU/小时。',
        ],
      },
      monthlyCost: {
        id: 'monthly-cost',
        title: '按任务和按月计算',
        content: [
          '<strong>每小时价格乘以小时数，才成为预算。</strong>下表是根据上面的Runpod标价算出的结果，不是报价：240小时按每天8小时、共30天假设，730小时是全天运行的一个月。',
        ],
        columns: ['GPU（Runpod标价）', '价格', '240小时', '730小时'],
        rows: [
          {
            'GPU（Runpod标价）': 'RTX 4090',
            '价格': '$0.89/小时',
            '240小时': '$213.60',
            '730小时': '$649.70',
          },
          {
            'GPU（Runpod标价）': 'A100 PCIe 80 GB',
            '价格': '$2.09/小时',
            '240小时': '$501.60',
            '730小时': '$1,525.70',
          },
          {
            'GPU（Runpod标价）': 'H100 SXM',
            '价格': '$4.39/小时',
            '240小时': '$1,053.60',
            '730小时': '$3,204.70',
          },
        ],
        items: [
          '按任务：在A100 PCIe上以$2.09/小时进行20小时微调，不含存储为$41.80（计算）。',
          '买还是租：用购买价格除以每小时价格。假设购买价为$1,000，按$0.89/小时约相当于1,124小时，不计电费、转售价值和存储；参见[本地LLM与云GPU成本对比](/zh/local-llms/local-llm-vs-cloud-gpu-cost)。',
        ],
      },
      regional: {
        id: 'regional',
        title: '欧洲、日本和韩国：使用本地货币计费的供应商',
        content: [
          '<strong>美国以外的供应商常以本地货币计费，并注明数据中心所在地。</strong>以下数字来自各供应商自己的页面，读取于2026年12月23日；页面注明增值税处理方式的，照其所述标出。如果数据必须留在某个地区，所在地属于你自己的法律咨询范围；另见[欧盟GDPR云GPU：Hetzner、Scaleway与OVHcloud对比](/zh/local-llms/eu-cloud-gpu-gdpr-2026)（不构成法律意见）。',
        ],
        items: [
          '德国：[Hetzner GEX45](https://www.hetzner.com/dedicated-rootserver/gex45/)是搭载RTX PRO 4000 Blackwell SFF（24 GB）的专用服务器，每月€214.00或每小时€0.3429（均不含增值税），另有€209的一次性开通费。',
          '欧洲：[Cherry Servers](https://www.cherryservers.com/dedicated-gpu-servers)列出A100 80 GB起价€2.019/小时、A40起价€0.685/小时、A10起价€0.443/小时，三者均标注“Join waiting list”（需排队等候）；页面没有说明增值税处理方式。',
          '日本：[Sakura Internet（さくらインターネット）](https://ai.sakura.ad.jp/gpu/)列出高火力DOK起价¥0.016/秒（¥57.6/小时），按秒计费，提供V100和H100型号；高火力VRT起价¥481/小时，按小时计费；两项价格均含税。',
          '韩国：[NAVER Cloud](https://www.ncloud.com/product/compute/gpuServer)列出入门配置的L40S 48 GB服务器（16个vCPU、96 GB内存）每小时₩4,309，入门配置的L4 24 GB服务器（4个vCPU、48 GB内存）每小时₩1,447，均不含增值税；基础磁盘另行计费，更大配置价格更高。',
          '未读取：UpCloud和Vultr的价格页在2026年12月23日返回访问错误；参见[Vultr、DigitalOcean与UpCloud GPU对比](/zh/power-local-llm/vultr-digitalocean-upcloud-gpu-cloud)。',
        ],
      },
      methodology: {
        id: 'methodology',
        title: '本页如何制作',
        content: '**PromptQuorum没有租用或测试过这些服务。**本页基于2026年12月23日读取的供应商页面和文档制作。',
        items: [
          '**供应商自述：**Runpod、Lambda、DigitalOcean、Vast.ai、Hetzner、Cherry Servers、Sakura Internet和NAVER Cloud的价格、计费和存储条款，取自它们各自的价格页和文档（链接见上文各节）。',
          '**第三方或市场平台数据：**aliteq的Vast.ai快照、Hugging Face上的文件大小，以及由Clore.ai点评汇总的Clore.ai挂牌数据。PromptQuorum没有核实这些数据。',
          '**未核实：**Vast.ai每块GPU的实时报价、UpCloud和Vultr的价格（2026年12月23日访问出错），以及任何供应商的正常运行时间、速度和可用性。',
          '**计算：**按月、按任务和回本点的数字，是根据所列价格和假设小时数算出的。',
          '**价格会变：**供应商会调整价格；租用前请查看其页面。',
        ],
      },
      snippets: {
        id: 'snippets',
        title: '摘要',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Runpod标注RTX 4090为$0.89/小时，A100 80 GB为$2.09-2.19/小时，H100为$2.89-4.39/小时，Lambda标注H100为$3.79-4.89/小时（均读取于2026年12月23日）。' },
          { type: 'plain-terms', text: '云GPU按秒、分钟或小时计费，价格取决于显卡、供应商，以及主机是托管云还是市场平台。除每小时价格外，还要比较存储和数据传输条款，预订前请查看供应商页面。' },
        ],
      },
      faq: {
        id: 'faq',
        title: '关于云GPU价格的快速解答',
        faqs: [
          {
            q: '按小时租用GPU要多少钱？',
            a: '根据Runpod价格页（读取于2026年12月23日），Pod的价格从RTX A5000的$0.27/小时和RTX 4090的$0.89/小时，到A100 80 GB的$2.09-2.19/小时和H100的$2.89-4.39/小时。Lambda标注H100为$3.79-4.89/小时。Vast.ai和Clore.ai的市场价格由主机设定，会有波动。',
          },
          {
            q: '云GPU每小时最低价是多少？',
            a: '在读取的固定标价中，Runpod的RTX A5000以$0.27/小时是最低价的24 GB Pod。市场平台的挂牌价可能更低：Clore.ai点评列出的RTX 3090最低挂牌为$0.06/小时，但这类挂牌可能已被租走，且因主机而异，请查看实时报价。',
          },
          {
            q: 'H100每小时多少钱？',
            a: 'Runpod标注H100 PCIe为$2.89/小时、NVL为$3.19/小时、SXM为$4.39/小时；Lambda标注PCIe为$3.79/小时，SXM实例每块GPU为$4.59-4.89/小时；DigitalOcean标注HGX H100每块GPU为$4.41/小时（均读取于2026年12月23日）。变体和实例规模会改变价格，因此请比较同一种变体。',
          },
          {
            q: 'Runpod还列出Community Cloud价格吗？',
            a: '2026年12月23日读取的价格页没有列出Community Cloud价格。Runpod的[文档](https://docs.runpod.io/pods/choose-a-pod)称不再接受新的Community Cloud主机，现有资源仍可使用。旧页面上引用的Community价格可能已经过时。',
          },
          {
            q: '什么时候租云GPU比买更划算？',
            a: '用购买价格除以每小时价格，得到回本小时数，不计电费、转售价值和存储。假设购买价为$1,000，按$0.89/小时约相当于1,124小时，按$2.09/小时约相当于478小时。租用适合短期或间歇性的工作，购买适合每天持续使用。参见[本地LLM与云GPU成本对比](/zh/local-llms/local-llm-vs-cloud-gpu-cost)。',
          },
          {
            q: '同一款GPU在不同供应商价格为什么不同？',
            a: '变体（PCIe、SXM、NVL）、实例规模、计费单位、地区和供应商类型都不同。Runpod和Lambda公布标价；Vast.ai和Clore.ai是市场平台，价格由主机设定，可靠性也参差不齐。请按每块GPU每小时、在同等条件下比较。',
          },
          {
            q: '标价包含存储和带宽吗？',
            a: '不一定。Runpod对卷磁盘运行时按$0.10/GB·月、停止后按$0.20计费，并称不收入站或出站费用；Vast.ai在实例存在期间（即使已停止）收取存储费，并按字节收取带宽费，价格因主机而异（供应商文档，读取于2026年12月23日）。',
          },
          {
            q: '怎样为我的工作负载比较供应商？',
            a: '先算出模型需要的显存（根据[Hugging Face](https://huggingface.co/bartowski/Llama-3.3-70B-Instruct-GGUF)，Llama 3.3 70B的Q4_K_M文件约42.5 GB），在每家供应商选同一种GPU变体，用价格乘以你的使用小时数，再加上存储和数据传输。预订前，至少比较一家固定标价的供应商和一个市场平台。',
          },
        ],
      },
      related: {
        id: 'related',
        title: '相关阅读',
        items: [
          '[Runpod与Vast.ai价格对比](/zh/prompt-bites/runpod-vs-vastai-pricing) — 固定标价与市场平台报价',
          '[本地运行70B模型最省钱的方式](/zh/prompt-bites/cheapest-way-to-run-70b-model-locally) — 价格与速度，以及相当于各购买价格的租用小时数',
          '[600美元以下适合本地LLM的GPU](/zh/prompt-bites/best-gpu-under-600-local-llm) — 买还是租的决策参考',
          '[本地LLM的GPU选购指南2026](/zh/power-local-llm/best-gpu-buying-guide-local-llm-2026) — 硬件选购总览',
          '[本地LLM与云GPU成本对比](/zh/local-llms/local-llm-vs-cloud-gpu-cost) — 回本小时数与每token成本',
          '[欧盟GDPR云GPU：Hetzner、Scaleway与OVHcloud对比](/zh/local-llms/eu-cloud-gpu-gdpr-2026) — 数据所在地与欧盟供应商',
          '服务商介绍：[云GPU供应商对比](/zh/power-local-llm/best-cloud-gpu-providers)、[Runpod点评](/zh/power-local-llm/runpod-review)、[Vast.ai点评](/zh/power-local-llm/vast-ai-review)、[Clore.ai点评](/zh/power-local-llm/clore-ai-review)、[Novita AI点评](/zh/power-local-llm/novita-ai-review)和[Vultr、DigitalOcean与UpCloud GPU对比](/zh/power-local-llm/vultr-digitalocean-upcloud-gpu-cloud)',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/cloud-gpu-cost-per-hour-overview-hero-pt.webp',
    title: 'Quanto custa uma GPU na nuvem por hora em 2026?',
    seoTitle: 'Preço de GPU na nuvem por hora 2026 | Prompt Bites',
    metaDescription: 'Custo de GPU na nuvem por hora: Runpod lista RTX 4090 a US$ 0,89, A100 80 GB a US$ 2,09-2,19, H100 a US$ 2,89-4,39. Preços lidos em 2026-12-23.',
    twitterDescription: 'Custo de GPU na nuvem por hora segundo as páginas de preços dos provedores: Runpod, Lambda, DigitalOcean e ofertas de marketplaces. Preços lidos em 2026-12-23.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    last_full_refresh: '2026-12-23',
    next_seo_review_due: '2027-04-01',
    last_seo_review: '2026-12-23',
    current_models_mentioned: [],
    current_hardware_mentioned: ['RTX 4090', 'RTX 5090', 'RTX 3090', 'RTX A5000', 'A100 80 GB', 'H100'],
    educationalLevel: 'Intermediate',
    audience: 'Desenvolvedores que comparam preços de GPU na nuvem para cargas de trabalho com LLMs',
    affiliateDisclosure: true,
    affiliatePage: true,
    parentArticle: '/power-local-llm/best-gpu-buying-guide-local-llm-2026',
    siblingBites: ['runpod-vs-vastai-pricing', 'best-gpu-under-600-local-llm'],
    is_living_page: false,
    readTime: '7 min de leitura',
    leadAnswerBlock:
      'A Runpod lista a RTX 4090 a US$ 0,89/h, a A100 80 GB a US$ 2,09-2,19/h e a H100 a US$ 2,89-4,39/h; a Lambda lista a H100 a US$ 3,79-4,89/h. Páginas lidas em 23 de dezembro de 2026. Marketplaces: preços definidos pelos hosts.',
    toc: [
      { label: 'Resposta rápida', anchor: '#best-pick' },
      { label: 'Preços por hora por placa', anchor: '#comparison' },
      { label: 'Preços nos marketplaces', anchor: '#marketplace' },
      { label: 'Placas de menor preço', anchor: '#cheapest' },
      { label: 'O que o preço por hora não inclui', anchor: '#beyond-hourly' },
      { label: 'Por job e por mês', anchor: '#monthly-cost' },
      { label: 'Europa, Japão e Coreia', anchor: '#regional' },
      { label: 'Como esta página foi feita', anchor: '#methodology' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Leituras relacionadas', anchor: '#related' },
    ],
    intro:
      'Em 2026, o preço de uma GPU na nuvem depende da placa, da variante (PCIe, SXM ou NVL), do provedor e de o host ser uma nuvem gerenciada ou um marketplace. Esta página reúne os preços por hora que a Runpod, a Lambda e outros provedores publicam nas próprias páginas e o que esses preços não incluem. Todos os números foram lidos em 23 de dezembro de 2026; a PromptQuorum não alugou nem mediu nenhum desses serviços.',
    quickAnswerTop: {
      pt: {
        question: 'Quanto custa uma GPU na nuvem por hora em 2026?',
        answer: 'A página de preços da Runpod lista a RTX 4090 a US$ 0,89/h, a A100 80 GB a US$ 2,09-2,19/h e a H100 a US$ 2,89-4,39/h; a Lambda lista a H100 a US$ 3,79-4,89/h (lidas em 23 de dezembro de 2026). Os preços dos marketplaces variam conforme o host.',
        bullets: [
          'A Runpod não lista preços da Community Cloud em sua página de preços, e a documentação diz que ela não aceita mais novos hosts da Community Cloud.',
          'A Lambda lista a H100 de US$ 3,79/h (PCIe) a US$ 4,89/h (SXM, 1 GPU) e não lista RTX 4090 nem RTX 5090.',
          'Nos instantâneos lidos, marketplaces como Vast.ai e Clore.ai mostram preços pedidos mais baixos, definidos pelos hosts; eles mudam a cada minuto, então leia a oferta ao vivo.',
        ],
        updatedDate: '2026-12-23',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'A página de preços da Runpod lista a RTX 4090 a US$ 0,89/h, a A100 80 GB a US$ 2,09-2,19/h e a H100 a US$ 2,89-4,39/h; a Lambda lista a H100 a US$ 3,79-4,89/h (lidas em 23 de dezembro de 2026).',
          'A página de preços da Runpod não lista preços da Community Cloud, e a documentação diz que ela não aceita mais novos hosts da Community Cloud; por isso, preços Community citados em páginas antigas podem estar desatualizados.',
          'Nos instantâneos lidos, os preços pedidos nos marketplaces são menores, mas definidos pelos hosts: a aliteq lista uma RTX 4090 típica na Vast.ai a US$ 0,45/h (18 de dezembro de 2026) e a análise da Clore.ai uma mediana de US$ 0,42/h para RTX 4090 não alugadas (23 de dezembro de 2026).',
          'O preço por hora não é a conta inteira: armazenamento, instâncias paradas e transferência de dados são cobrados pelas regras de cada provedor.',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Resposta rápida: escolha a placa conforme o modelo',
        content: [
          '<strong>A VRAM de que o modelo precisa define a placa; o preço por hora vem depois.</strong> Na avaliação da PromptQuorum, pagar por uma H100 para rodar um modelo 13B é pagar por memória que o job não usa.',
          'Para inferência de 7B-13B, uma placa de 24 GB como a RTX 4090 (US$ 0,89/h na Runpod, lido em 23 de dezembro de 2026) ou um host de marketplace é um ponto de partida comum. Um arquivo Llama 3.3 70B Q4_K_M tem cerca de 42,5 GB ([bartowski no Hugging Face](https://huggingface.co/bartowski/Llama-3.3-70B-Instruct-GGUF)); na avaliação da PromptQuorum, uma placa de 48 GB (RTX A6000, US$ 0,69/h na Runpod) fica apertada quando se soma o cache de contexto, enquanto uma de 80 GB (A100 PCIe, US$ 2,09/h) deixa folga.',
          'Para treinamento ou serviço sensível à latência, os preços da H100 vão de US$ 2,89/h (Runpod PCIe) a US$ 4,89/h (Lambda, 1 GPU SXM). Se compensa depende da vazão que você medir, não do preço de tabela.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.runpod.io',
            productName: 'Runpod cloud GPUs',
            productCategory: 'cloud-gpu',
            label: 'Ver os preços atuais de GPU da Runpod',
          },
          {
            url: 'https://www.vast.ai',
            productName: 'Vast.ai marketplace',
            productCategory: 'cloud-gpu',
            label: 'Ver os preços atuais de GPU da Vast.ai',
          },
          {
            url: 'https://lambdalabs.com',
            productName: 'Lambda Labs cloud GPUs',
            productCategory: 'cloud-gpu',
            label: 'Ver os preços atuais de GPU da Lambda Labs',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Preços por hora por placa',
        content: [
          '<strong>São preços de tabela por GPU e por hora.</strong> Foram lidos em 23 de dezembro de 2026 na [página de preços da Runpod](https://www.runpod.io/pricing) (datada de 15 de dezembro de 2026) e na [página de preços da Lambda](https://lambda.com/pricing). A Runpod lista pods sob demanda da Secure Cloud; a Lambda lista a A100 80 GB apenas em instâncias de 8 GPUs. As faixas abrangem as variantes PCIe e SXM quando o provedor lista as duas.',
          'A Runpod também lista uma H100 NVL a US$ 3,19/h; é uma variante de 94 GB e não entra na faixa da H100. Vast.ai e Clore.ai estão na próxima seção porque os hosts definem os preços.',
        ],
        columns: ['GPU', 'VRAM', 'Tabela da Runpod', 'Tabela da Lambda'],
        rows: [
          {
            'GPU': 'RTX 4090',
            'VRAM': '24 GB',
            'Tabela da Runpod': 'US$ 0,89/h',
            'Tabela da Lambda': 'Não listada',
          },
          {
            'GPU': 'RTX 5090',
            'VRAM': '32 GB',
            'Tabela da Runpod': 'US$ 1,39/h',
            'Tabela da Lambda': 'Não listada',
          },
          {
            'GPU': 'A100 80 GB',
            'VRAM': '80 GB',
            'Tabela da Runpod': 'US$ 2,09-2,19/h',
            'Tabela da Lambda': 'US$ 3,19/h (8 GPUs)',
          },
          {
            'GPU': 'H100',
            'VRAM': '80 GB',
            'Tabela da Runpod': 'US$ 2,89-4,39/h',
            'Tabela da Lambda': 'US$ 3,79-4,89/h',
          },
        ],
      },
      marketplace: {
        id: 'marketplace',
        title: 'Preços nos marketplaces: Vast.ai e Clore.ai',
        content: [
          '<strong>Os preços dos marketplaces são definidos pelos hosts e acompanham a oferta; não existe um preço de tabela único.</strong> A [página de CLI da Vast.ai](https://vast.ai/developers/cli) anuncia GPUs "a partir de US$ 0,14/h (spot) e US$ 0,50/h (sob demanda)", um piso que não está ligado a uma placa específica; a página de preços não mostra valores por GPU (lida em 23 de dezembro de 2026).',
          'A tabela mistura duas fontes que não são diretamente comparáveis. A coluna da Vast.ai traz a oferta sob demanda típica (mediana) de um feed por hora de 18 de dezembro de 2026, publicado pela [aliteq](https://aliteq.com/vast-ai-review), que mantém uma página de indicação da Vast.ai; a PromptQuorum não verificou esses números. As colunas da Clore.ai são anúncios de sua API pública de marketplace, como tabulados na [análise da Clore.ai](/pt/power-local-llm/clore-ai-review) (lida em 23 de dezembro de 2026); "mais baixo" inclui anúncios que podem já estar alugados, e a análise não lista nenhum anúncio livre de A100 80 GB PCIe.',
        ],
        columns: ['GPU', 'Vast.ai típico (aliteq)', 'Clore.ai mais baixo', 'Clore.ai mediana, livre'],
        rows: [
          {
            'GPU': 'RTX 3090',
            'Vast.ai típico (aliteq)': 'US$ 0,22/h',
            'Clore.ai mais baixo': 'US$ 0,06/h',
            'Clore.ai mediana, livre': 'US$ 0,18/h',
          },
          {
            'GPU': 'RTX 4090',
            'Vast.ai típico (aliteq)': 'US$ 0,45/h',
            'Clore.ai mais baixo': 'US$ 0,17/h',
            'Clore.ai mediana, livre': 'US$ 0,42/h',
          },
          {
            'GPU': 'RTX 5090',
            'Vast.ai típico (aliteq)': 'US$ 0,64/h',
            'Clore.ai mais baixo': 'US$ 0,24/h',
            'Clore.ai mediana, livre': 'US$ 0,62/h',
          },
          {
            'GPU': 'A100 80 GB',
            'Vast.ai típico (aliteq)': 'US$ 1,14/h (SXM4)',
            'Clore.ai mais baixo': 'US$ 0,23/h (PCIe)',
            'Clore.ai mediana, livre': 'Nenhuma livre',
          },
          {
            'GPU': 'H100',
            'Vast.ai típico (aliteq)': 'US$ 3,34/h (SXM)',
            'Clore.ai mais baixo': 'US$ 1,25/h (NVL)',
            'Clore.ai mediana, livre': 'US$ 1,27/h (NVL)',
          },
        ],
        items: [
          'Para ver cada provedor em detalhe, leia a [análise da Vast.ai](/pt/power-local-llm/vast-ai-review), a [análise da Clore.ai](/pt/power-local-llm/clore-ai-review) e a [comparação de preços Runpod vs Vast.ai](/pt/prompt-bites/runpod-vs-vastai-pricing).',
        ],
      },
      cheapest: {
        id: 'cheapest',
        title: 'Placas de menor preço por hora',
        content: [
          '<strong>Entre os preços de pods da Runpod lidos, o mais baixo para uma placa de 24 GB é o da RTX A5000, US$ 0,27/h.</strong> Placas mais antigas e menores custam menos por hora do que uma A100 ou H100 e servem para inferência com modelos pequenos e testes, não para grandes treinamentos. A tabela acrescenta os outros preços listados que a PromptQuorum leu para as mesmas placas.',
        ],
        columns: ['GPU', 'VRAM', 'Tabela da Runpod', 'Lambda / DigitalOcean'],
        rows: [
          {
            'GPU': 'RTX A5000',
            'VRAM': '24 GB',
            'Tabela da Runpod': 'US$ 0,27/h',
            'Lambda / DigitalOcean': 'Não listada',
          },
          {
            'GPU': 'RTX 3090',
            'VRAM': '24 GB',
            'Tabela da Runpod': 'US$ 0,50/h',
            'Lambda / DigitalOcean': 'Não listada',
          },
          {
            'GPU': 'L4',
            'VRAM': '24 GB',
            'Tabela da Runpod': 'US$ 0,69/h',
            'Lambda / DigitalOcean': 'Não listada',
          },
          {
            'GPU': 'RTX A6000',
            'VRAM': '48 GB',
            'Tabela da Runpod': 'US$ 0,69/h',
            'Lambda / DigitalOcean': 'Lambda US$ 1,09/h',
          },
          {
            'GPU': 'L40S',
            'VRAM': '48 GB',
            'Tabela da Runpod': 'US$ 1,09/h',
            'Lambda / DigitalOcean': 'DigitalOcean US$ 1,57/h',
          },
          {
            'GPU': 'A10',
            'VRAM': '24 GB',
            'Tabela da Runpod': 'Não listada',
            'Lambda / DigitalOcean': 'Lambda US$ 1,29/h',
          },
          {
            'GPU': 'RTX 4000 Ada',
            'VRAM': '20 GB',
            'Tabela da Runpod': 'Não listada',
            'Lambda / DigitalOcean': 'DigitalOcean US$ 0,76/h',
          },
        ],
        items: [
          'Alugar em vez de comprar: veja a [comparação de provedores de GPU na nuvem](/pt/power-local-llm/best-cloud-gpu-providers), a [análise da Clore.ai](/pt/power-local-llm/clore-ai-review), a [análise da Novita AI](/pt/power-local-llm/novita-ai-review) e a [comparação Vultr, DigitalOcean e UpCloud](/pt/power-local-llm/vultr-digitalocean-upcloud-gpu-cloud).',
          'Os preços da DigitalOcean são por GPU para as suas [GPU Droplets](https://www.digitalocean.com/pricing/gpu-droplets) (HGX H100 a US$ 4,41/h, lido em 23 de dezembro de 2026).',
        ],
      },
      beyondHourly: {
        id: 'beyond-hourly',
        title: 'O que o preço por hora não inclui',
        content: [
          '<strong>O preço de tabela cobre a GPU enquanto a instância roda; armazenamento, instâncias paradas e transferência de dados seguem as regras de cada provedor.</strong> Leia estas linhas antes de comparar dois preços. Fontes: [documentação da Runpod](https://docs.runpod.io/pods/pricing), [documentação de cobrança da Lambda](https://docs.lambda.com/platform/billing/), [DigitalOcean GPU Droplets](https://www.digitalocean.com/products/gpu-droplets) e [documentação de cobrança da Vast.ai](https://docs.vast.ai/guides/reference/billing), lidas em 23 de dezembro de 2026.',
        ],
        columns: ['Provedor', 'Unidade de cobrança', 'Armazenamento e parada', 'Transferência de dados'],
        rows: [
          {
            'Provedor': 'Runpod',
            'Unidade de cobrança': 'Por segundo',
            'Armazenamento e parada': 'Disco de volume US$ 0,10/GB-mês, US$ 0,20 parado',
            'Transferência de dados': 'Sem taxas de entrada/saída',
          },
          {
            'Provedor': 'Lambda',
            'Unidade de cobrança': 'Por minuto',
            'Armazenamento e parada': 'Sistemas de arquivos por GiB-mês',
            'Transferência de dados': 'Doc: sem cobrança de entrada/saída',
          },
          {
            'Provedor': 'DigitalOcean',
            'Unidade de cobrança': 'Por segundo, mín. 5 min',
            'Armazenamento e parada': 'Droplets desligados ainda são cobrados',
            'Transferência de dados': 'Não lido',
          },
          {
            'Provedor': 'Vast.ai',
            'Unidade de cobrança': 'Por segundo',
            'Armazenamento e parada': 'Cobrado enquanto a instância existe',
            'Transferência de dados': 'Por byte, varia por host',
          },
        ],
        items: [
          'Runpod: para implantar um pod é preciso ter pelo menos uma hora de crédito, os pods param com saldo de US$ 0 e os pods sem network volume são encerrados; um network volume custa US$ 0,09/GB-mês na página de preços.',
          'O arredondamento pesa em jobs curtos: a US$ 0,89/h cobrados por segundo, uma execução de 20 minutos custa cerca de US$ 0,30 (conta), enquanto a cobrança por hora cobraria uma hora inteira.',
          'A documentação de cobrança da Lambda diz "you are not charged for ingress or egress" na seção de sistemas de arquivos; a PromptQuorum não testou o que isso abrange.',
          'Produtos serverless e de cluster têm preços próprios: a Runpod lista a A100 Serverless a US$ 2,99/h e clusters H100 SXM a US$ 5,27/GPU/h.',
        ],
      },
      monthlyCost: {
        id: 'monthly-cost',
        title: 'Por job e por mês',
        content: [
          '<strong>O preço por hora só vira orçamento quando multiplicado pelas horas.</strong> A tabela é uma conta feita a partir dos preços de tabela da Runpod acima, não uma cotação: 240 horas são 8 horas por dia durante 30 dias (suposição), e 730 horas são um mês ligado o tempo todo.',
        ],
        columns: ['GPU (tabela da Runpod)', 'Preço', '240 horas', '730 horas'],
        rows: [
          {
            'GPU (tabela da Runpod)': 'RTX 4090',
            'Preço': 'US$ 0,89/h',
            '240 horas': 'US$ 213,60',
            '730 horas': 'US$ 649,70',
          },
          {
            'GPU (tabela da Runpod)': 'A100 PCIe 80 GB',
            'Preço': 'US$ 2,09/h',
            '240 horas': 'US$ 501,60',
            '730 horas': 'US$ 1.525,70',
          },
          {
            'GPU (tabela da Runpod)': 'H100 SXM',
            'Preço': 'US$ 4,39/h',
            '240 horas': 'US$ 1.053,60',
            '730 horas': 'US$ 3.204,70',
          },
        ],
        items: [
          'Por job: um fine-tuning de 20 horas em uma A100 PCIe a US$ 2,09/h custa US$ 41,80 sem o armazenamento (conta).',
          'Comprar ou alugar: divida o preço de compra pelo preço por hora. Uma compra hipotética de US$ 1.000 equivale a cerca de 1.124 horas a US$ 0,89/h, sem contar energia, valor de revenda e armazenamento; veja [LLM local vs GPU na nuvem: custos](/pt/local-llms/local-llm-vs-cloud-gpu-cost).',
        ],
      },
      regional: {
        id: 'regional',
        title: 'Europa, Japão e Coreia: provedores com moeda local',
        content: [
          '<strong>Provedores fora dos EUA costumam cobrar em moeda local e informar a localização do data center.</strong> Os valores abaixo vêm da página de cada provedor, lida em 23 de dezembro de 2026; o tratamento de impostos é indicado quando a página o informa. Se os dados precisam ficar em uma região, a localização é uma questão para a sua própria assessoria jurídica; veja [GPU na nuvem na UE e GDPR: Hetzner vs Scaleway vs OVHcloud](/pt/local-llms/eu-cloud-gpu-gdpr-2026) (não é aconselhamento jurídico).',
        ],
        items: [
          'Alemanha: [Hetzner GEX45](https://www.hetzner.com/dedicated-rootserver/gex45/), um servidor dedicado com RTX PRO 4000 Blackwell SFF (24 GB), € 214,00 por mês ou € 0,3429 por hora sem IVA, mais € 209 de taxa de instalação única.',
          'Europa: a [Cherry Servers](https://www.cherryservers.com/dedicated-gpu-servers) lista uma A100 80 GB a partir de € 2,019/h, uma A40 a partir de € 0,685/h e uma A10 a partir de € 0,443/h, todas com a indicação "Join waiting list" (lista de espera); a página não informa o tratamento de impostos.',
          'Japão: a [Sakura Internet](https://ai.sakura.ad.jp/gpu/) lista o 高火力DOK a partir de ¥ 0,016 por segundo (¥ 57,6 por hora), cobrado por segundo, com modelos V100 e H100; o 高火力VRT começa em ¥ 481 por hora, cobrado por hora; ambos os preços incluem impostos.',
          'Coreia: a [NAVER Cloud](https://www.ncloud.com/product/compute/gpuServer) lista, como configuração de entrada, um servidor L40S de 48 GB (16 vCPUs, 96 GB de RAM) a ₩ 4.309 por hora e um servidor L4 de 24 GB (4 vCPUs, 48 GB de RAM) a ₩ 1.447 por hora, sem IVA (VAT); o disco base é cobrado à parte e configurações maiores custam mais.',
          'Não lido: as páginas de preços da UpCloud e da Vultr retornaram erro de acesso em 23 de dezembro de 2026; veja a [comparação Vultr, DigitalOcean e UpCloud](/pt/power-local-llm/vultr-digitalocean-upcloud-gpu-cloud).',
        ],
      },
      methodology: {
        id: 'methodology',
        title: 'Como esta página foi feita',
        content: '**A PromptQuorum não alugou nem mediu nenhum desses serviços.** Esta página se baseia em páginas e documentações de provedores lidas em 23 de dezembro de 2026.',
        items: [
          '**Informado pelo provedor:** preços, cobrança e condições de armazenamento das páginas de preços e documentações de Runpod, Lambda, DigitalOcean, Vast.ai, Hetzner, Cherry Servers, Sakura Internet e NAVER Cloud (links nas seções acima).',
          '**Fontes de terceiros ou dados de marketplace:** o instantâneo da Vast.ai da aliteq, o tamanho do arquivo no Hugging Face e os anúncios da Clore.ai como tabulados na análise da Clore.ai. A PromptQuorum não os verificou.',
          '**Não verificado:** ofertas ao vivo da Vast.ai por GPU, preços da UpCloud e da Vultr (erro de acesso em 23 de dezembro de 2026) e o tempo de atividade, a velocidade e a disponibilidade de qualquer provedor.',
          '**Conta:** os valores mensais, por job e de ponto de equilíbrio são cálculos a partir dos preços informados e de horas supostas.',
          '**Os preços mudam:** os provedores alteram seus preços; confira as páginas antes de alugar.',
        ],
      },
      snippets: {
        id: 'snippets',
        title: 'Resumo',
        snippetBlocks: [
          { type: 'one-sentence', text: 'A Runpod lista a RTX 4090 a US$ 0,89/h, a A100 80 GB a US$ 2,09-2,19/h e a H100 a US$ 2,89-4,39/h, e a Lambda lista a H100 a US$ 3,79-4,89/h (lidas em 23 de dezembro de 2026).' },
          { type: 'plain-terms', text: 'GPUs na nuvem são cobradas por segundo, minuto ou hora, e o preço depende da placa, do provedor e de o host ser uma nuvem gerenciada ou um marketplace. Compare também armazenamento e transferência de dados, além do preço por hora, e confira a página do provedor antes de reservar.' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respostas rápidas sobre preços de GPU na nuvem',
        faqs: [
          {
            q: 'Quanto custa alugar uma GPU por hora?',
            a: 'Segundo a página de preços da Runpod (lida em 23 de dezembro de 2026), os pods vão de US$ 0,27/h para uma RTX A5000 e US$ 0,89/h para uma RTX 4090 a US$ 2,09-2,19/h para uma A100 80 GB e US$ 2,89-4,39/h para uma H100. A Lambda lista a H100 a US$ 3,79-4,89/h. Os preços nos marketplaces Vast.ai e Clore.ai são definidos pelos hosts e variam.',
          },
          {
            q: 'Qual é o menor preço por hora de uma GPU na nuvem?',
            a: 'Entre os preços de tabela fixos lidos, a RTX A5000 da Runpod, a US$ 0,27/h, é o pod de 24 GB de menor preço. Anúncios de marketplace podem ser menores: a análise da Clore.ai lista um anúncio de RTX 3090 a US$ 0,06/h como o mais baixo, mas anúncios podem já estar alugados e variam por host, então confira a oferta ao vivo.',
          },
          {
            q: 'Quanto custa uma H100 por hora?',
            a: 'A Runpod lista a H100 PCIe a US$ 2,89/h, a NVL a US$ 3,19/h e a SXM a US$ 4,39/h; a Lambda lista US$ 3,79/h para a PCIe e US$ 4,59-4,89/h por GPU para instâncias SXM; a DigitalOcean lista a HGX H100 a US$ 4,41/h por GPU (todas lidas em 23 de dezembro de 2026). A variante e o tamanho da instância mudam o preço, então compare a mesma variante.',
          },
          {
            q: 'A Runpod ainda lista preços da Community Cloud?',
            a: 'Não na página de preços lida em 23 de dezembro de 2026, que não lista preços da Community Cloud. A [documentação](https://docs.runpod.io/pods/choose-a-pod) da Runpod diz que ela não aceita mais novos hosts da Community Cloud e que os recursos existentes continuam disponíveis. Preços Community citados em páginas antigas podem estar desatualizados.',
          },
          {
            q: 'Quando alugar uma GPU na nuvem sai mais barato do que comprar?',
            a: 'Divida o preço de compra pelo preço por hora para obter as horas de ponto de equilíbrio, sem contar energia, valor de revenda e armazenamento. Uma compra hipotética de US$ 1.000 equivale a cerca de 1.124 horas a US$ 0,89/h ou 478 horas a US$ 2,09/h. Alugar serve para trabalhos curtos ou esporádicos; comprar serve para uso diário contínuo. Veja [LLM local vs GPU na nuvem: custos](/pt/local-llms/local-llm-vs-cloud-gpu-cost).',
          },
          {
            q: 'Por que a mesma GPU custa valores diferentes em cada provedor?',
            a: 'A variante (PCIe, SXM, NVL), o tamanho da instância, a unidade de cobrança, a região e o tipo de provedor são diferentes. Runpod e Lambda publicam preços de tabela; Vast.ai e Clore.ai são marketplaces em que os hosts definem os preços e a confiabilidade varia. Compare coisas equivalentes, por GPU e por hora.',
          },
          {
            q: 'Os preços informados incluem armazenamento e banda?',
            a: 'Nem sempre. A Runpod cobra o disco de volume a US$ 0,10/GB-mês em execução e US$ 0,20 parado e informa que não há taxas de entrada ou saída de dados; a Vast.ai cobra armazenamento enquanto a instância existe, mesmo parada, e banda por byte a um preço específico do host (documentações dos provedores, lidas em 23 de dezembro de 2026).',
          },
          {
            q: 'Como comparo provedores para a minha carga de trabalho?',
            a: 'Descubra a VRAM de que o modelo precisa (um arquivo Llama 3.3 70B Q4_K_M tem cerca de 42,5 GB segundo o [Hugging Face](https://huggingface.co/bartowski/Llama-3.3-70B-Instruct-GGUF)), escolha a mesma variante de GPU em cada provedor, multiplique o preço pelas suas horas e some armazenamento e transferência de dados. Confira ao menos um provedor de preço fixo e um marketplace antes de reservar.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Leituras relacionadas',
        items: [
          '[Runpod vs Vast.ai: comparação de preços](/pt/prompt-bites/runpod-vs-vastai-pricing) — preços de tabela fixos versus ofertas de marketplace',
          '[As formas mais baratas de rodar um modelo 70B localmente](/pt/prompt-bites/cheapest-way-to-run-70b-model-locally) — preço versus velocidade, mais as horas de aluguel equivalentes a cada preço de compra',
          '[Melhor GPU até US$ 600 para LLMs locais](/pt/prompt-bites/best-gpu-under-600-local-llm) — contexto para decidir entre comprar e alugar',
          '[Guia de compra de GPU para LLMs locais 2026](/pt/power-local-llm/best-gpu-buying-guide-local-llm-2026) — visão geral da compra de hardware',
          '[LLM local vs GPU na nuvem: custos](/pt/local-llms/local-llm-vs-cloud-gpu-cost) — horas de ponto de equilíbrio e custo por token',
          '[GPU na nuvem na UE e GDPR: Hetzner vs Scaleway vs OVHcloud](/pt/local-llms/eu-cloud-gpu-gdpr-2026) — localização dos dados e provedores da UE',
          'Provedores em detalhe: [comparação de provedores de GPU na nuvem](/pt/power-local-llm/best-cloud-gpu-providers), [análise da Runpod](/pt/power-local-llm/runpod-review), [análise da Vast.ai](/pt/power-local-llm/vast-ai-review), [análise da Clore.ai](/pt/power-local-llm/clore-ai-review), [análise da Novita AI](/pt/power-local-llm/novita-ai-review) e [comparação Vultr, DigitalOcean e UpCloud](/pt/power-local-llm/vultr-digitalocean-upcloud-gpu-cloud)',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/cloud-gpu-cost-per-hour-overview-hero-es.webp',
    title: '¿Cuánto cuesta un GPU en la nube por hora en 2026?',
    seoTitle: 'Precio GPU en la nube por hora 2026 | Prompt Bites',
    metaDescription: 'Costo de GPU en la nube por hora: Runpod indica RTX 4090 a 0,89 $, A100 80 GB a 2,09-2,19 $, H100 a 2,89-4,39 $. Precios leídos el 2026-12-23.',
    twitterDescription: 'Costo de GPU en la nube por hora según las páginas de precios de los proveedores: Runpod, Lambda, DigitalOcean y ofertas de marketplaces. Precios leídos el 2026-12-23.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    last_full_refresh: '2026-12-23',
    next_seo_review_due: '2027-04-01',
    last_seo_review: '2026-12-23',
    current_models_mentioned: [],
    current_hardware_mentioned: ['RTX 4090', 'RTX 5090', 'RTX 3090', 'RTX A5000', 'A100 80 GB', 'H100'],
    educationalLevel: 'Intermediate',
    audience: 'Desarrolladores que comparan precios de GPU en la nube para cargas de trabajo con LLM',
    affiliateDisclosure: true,
    affiliatePage: true,
    parentArticle: '/power-local-llm/best-gpu-buying-guide-local-llm-2026',
    siblingBites: ['runpod-vs-vastai-pricing', 'best-gpu-under-600-local-llm'],
    is_living_page: false,
    readTime: '7 min de lectura',
    leadAnswerBlock:
      'Runpod indica la RTX 4090 a 0,89 $/h, la A100 80 GB a 2,09-2,19 $/h y la H100 a 2,89-4,39 $/h; Lambda indica la H100 a 3,79-4,89 $/h. Páginas leídas el 23 de diciembre de 2026. En marketplaces, los precios los fijan los hosts.',
    toc: [
      { label: 'Respuesta rápida', anchor: '#best-pick' },
      { label: 'Precios por hora según la tarjeta', anchor: '#comparison' },
      { label: 'Precios en marketplaces', anchor: '#marketplace' },
      { label: 'Tarjetas de menor precio', anchor: '#cheapest' },
      { label: 'Lo que el precio por hora no incluye', anchor: '#beyond-hourly' },
      { label: 'Por trabajo y por mes', anchor: '#monthly-cost' },
      { label: 'Europa, Japón y Corea', anchor: '#regional' },
      { label: 'Cómo se hizo esta página', anchor: '#methodology' },
      { label: 'Preguntas frecuentes', anchor: '#faq' },
      { label: 'Lecturas relacionadas', anchor: '#related' },
    ],
    intro:
      'En 2026, el precio de un GPU en la nube depende de la tarjeta, de la variante (PCIe, SXM o NVL), del proveedor y de si el host es una nube gestionada o un marketplace. Esta página reúne los precios por hora que Runpod, Lambda y otros proveedores publican en sus propias páginas, y lo que esos precios no incluyen. Todas las cifras se leyeron el 23 de diciembre de 2026; PromptQuorum no alquiló ni midió ninguno de estos servicios.',
    quickAnswerTop: {
      es: {
        question: '¿Cuánto cuesta un GPU en la nube por hora en 2026?',
        answer: 'La página de precios de Runpod indica la RTX 4090 a 0,89 $/h, la A100 80 GB a 2,09-2,19 $/h y la H100 a 2,89-4,39 $/h; Lambda indica la H100 a 3,79-4,89 $/h (leídas el 23 de diciembre de 2026). Los precios de los marketplaces varían según el host.',
        bullets: [
          'Runpod no lista precios de Community Cloud en su página de precios, y su documentación dice que ya no acepta nuevos hosts de Community Cloud.',
          'Lambda indica la H100 desde 3,79 $/h (PCIe) hasta 4,89 $/h (SXM, 1 GPU) y no lista RTX 4090 ni RTX 5090.',
          'En las instantáneas leídas, marketplaces como Vast.ai y Clore.ai muestran precios solicitados más bajos, fijados por los hosts; cambian cada minuto, así que lee la oferta en vivo.',
        ],
        updatedDate: '2026-12-23',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'La página de precios de Runpod indica la RTX 4090 a 0,89 $/h, la A100 80 GB a 2,09-2,19 $/h y la H100 a 2,89-4,39 $/h; Lambda indica la H100 a 3,79-4,89 $/h (leídas el 23 de diciembre de 2026).',
          'La página de precios de Runpod no lista precios de Community Cloud, y su documentación dice que ya no acepta nuevos hosts de Community Cloud; por eso, los precios Community citados en páginas antiguas pueden estar desactualizados.',
          'En las instantáneas leídas, los precios solicitados en marketplaces son más bajos, pero los fijan los hosts: aliteq indica una RTX 4090 típica en Vast.ai a 0,45 $/h (18 de diciembre de 2026) y la reseña de Clore.ai una mediana de 0,42 $/h para RTX 4090 sin alquilar (23 de diciembre de 2026).',
          'El precio por hora no es toda la factura: el almacenamiento, las instancias detenidas y la transferencia de datos se cobran según las reglas de cada proveedor.',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Respuesta rápida: elige la tarjeta según el modelo',
        content: [
          '<strong>La VRAM que necesita tu modelo decide la tarjeta; el precio por hora viene después.</strong> En la valoración de PromptQuorum, pagar una H100 para un modelo 13B es pagar memoria que el trabajo no usa.',
          'Para inferencia de 7B-13B, una tarjeta de 24 GB como la RTX 4090 (0,89 $/h en Runpod, leído el 23 de diciembre de 2026) o un host de marketplace es un punto de partida habitual. Un archivo Llama 3.3 70B Q4_K_M ocupa unos 42,5 GB ([bartowski en Hugging Face](https://huggingface.co/bartowski/Llama-3.3-70B-Instruct-GGUF)); en la valoración de PromptQuorum, una tarjeta de 48 GB (RTX A6000, 0,69 $/h en Runpod) queda justa al sumar la caché de contexto, mientras que una de 80 GB (A100 PCIe, 2,09 $/h) deja margen.',
          'Para entrenamiento o servicio sensible a la latencia, los precios de la H100 van de 2,89 $/h (Runpod PCIe) a 4,89 $/h (Lambda, 1 GPU SXM). Que merezca la pena depende del rendimiento que midas, no del precio de lista.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.runpod.io',
            productName: 'Runpod cloud GPUs',
            productCategory: 'cloud-gpu',
            label: 'Ver los precios actuales de GPU de Runpod',
          },
          {
            url: 'https://www.vast.ai',
            productName: 'Vast.ai marketplace',
            productCategory: 'cloud-gpu',
            label: 'Ver los precios actuales de GPU de Vast.ai',
          },
          {
            url: 'https://lambdalabs.com',
            productName: 'Lambda Labs cloud GPUs',
            productCategory: 'cloud-gpu',
            label: 'Ver los precios actuales de GPU de Lambda Labs',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Precios por hora según la tarjeta',
        content: [
          '<strong>Son precios de lista por GPU y hora.</strong> Se leyeron el 23 de diciembre de 2026 en la [página de precios de Runpod](https://www.runpod.io/pricing) (fechada el 15 de diciembre de 2026) y en la [página de precios de Lambda](https://lambda.com/pricing). Runpod lista pods bajo demanda de Secure Cloud; Lambda solo lista la A100 80 GB en instancias de 8 GPU. Los rangos abarcan las variantes PCIe y SXM cuando un proveedor lista ambas.',
          'Runpod también lista una H100 NVL a 3,19 $/h; es una variante de 94 GB y no está en el rango de la H100. Vast.ai y Clore.ai van en la siguiente sección porque allí los hosts fijan los precios.',
        ],
        columns: ['GPU', 'VRAM', 'Precio de lista Runpod', 'Precio de lista Lambda'],
        rows: [
          {
            'GPU': 'RTX 4090',
            'VRAM': '24 GB',
            'Precio de lista Runpod': '0,89 $/h',
            'Precio de lista Lambda': 'No listada',
          },
          {
            'GPU': 'RTX 5090',
            'VRAM': '32 GB',
            'Precio de lista Runpod': '1,39 $/h',
            'Precio de lista Lambda': 'No listada',
          },
          {
            'GPU': 'A100 80 GB',
            'VRAM': '80 GB',
            'Precio de lista Runpod': '2,09-2,19 $/h',
            'Precio de lista Lambda': '3,19 $/h (8 GPU)',
          },
          {
            'GPU': 'H100',
            'VRAM': '80 GB',
            'Precio de lista Runpod': '2,89-4,39 $/h',
            'Precio de lista Lambda': '3,79-4,89 $/h',
          },
        ],
      },
      marketplace: {
        id: 'marketplace',
        title: 'Precios en marketplaces: Vast.ai y Clore.ai',
        content: [
          '<strong>Los precios de los marketplaces los fijan los hosts y siguen la oferta; no existe un único precio de lista.</strong> La [página de CLI de Vast.ai](https://vast.ai/developers/cli) anuncia GPU «desde 0,14 $/h (spot) y 0,50 $/h (bajo demanda)», un mínimo que no está ligado a una tarjeta concreta; su página de precios no muestra importes por GPU (leída el 23 de diciembre de 2026).',
          'La tabla mezcla dos fuentes que no son directamente comparables. La columna de Vast.ai es la oferta bajo demanda típica (mediana) de un feed por horas del 18 de diciembre de 2026, publicado por [aliteq](https://aliteq.com/vast-ai-review), que mantiene una página de referidos de Vast.ai; PromptQuorum no verificó esas cifras. Las columnas de Clore.ai son anuncios de su API pública de marketplace, tal como los tabula la [reseña de Clore.ai](/es/power-local-llm/clore-ai-review) (leída el 23 de diciembre de 2026); «más bajo» incluye anuncios que pueden estar ya alquilados, y la reseña no lista ningún anuncio libre de A100 80 GB PCIe.',
        ],
        columns: ['GPU', 'Vast.ai típico (aliteq)', 'Clore.ai más bajo', 'Clore.ai mediana, libre'],
        rows: [
          {
            'GPU': 'RTX 3090',
            'Vast.ai típico (aliteq)': '0,22 $/h',
            'Clore.ai más bajo': '0,06 $/h',
            'Clore.ai mediana, libre': '0,18 $/h',
          },
          {
            'GPU': 'RTX 4090',
            'Vast.ai típico (aliteq)': '0,45 $/h',
            'Clore.ai más bajo': '0,17 $/h',
            'Clore.ai mediana, libre': '0,42 $/h',
          },
          {
            'GPU': 'RTX 5090',
            'Vast.ai típico (aliteq)': '0,64 $/h',
            'Clore.ai más bajo': '0,24 $/h',
            'Clore.ai mediana, libre': '0,62 $/h',
          },
          {
            'GPU': 'A100 80 GB',
            'Vast.ai típico (aliteq)': '1,14 $/h (SXM4)',
            'Clore.ai más bajo': '0,23 $/h (PCIe)',
            'Clore.ai mediana, libre': 'Ninguna libre',
          },
          {
            'GPU': 'H100',
            'Vast.ai típico (aliteq)': '3,34 $/h (SXM)',
            'Clore.ai más bajo': '1,25 $/h (NVL)',
            'Clore.ai mediana, libre': '1,27 $/h (NVL)',
          },
        ],
        items: [
          'Para ver cada proveedor en detalle, consulta la [reseña de Vast.ai](/es/power-local-llm/vast-ai-review), la [reseña de Clore.ai](/es/power-local-llm/clore-ai-review) y la [comparación de precios Runpod vs Vast.ai](/es/prompt-bites/runpod-vs-vastai-pricing).',
        ],
      },
      cheapest: {
        id: 'cheapest',
        title: 'Tarjetas de menor precio por hora',
        content: [
          '<strong>Entre los precios de pods de Runpod leídos, el más bajo para una tarjeta de 24 GB es el de la RTX A5000, 0,27 $/h.</strong> Las tarjetas más antiguas y pequeñas cuestan menos por hora que una A100 o una H100 y sirven para inferencia con modelos pequeños y pruebas, no para grandes entrenamientos. La tabla añade los demás precios listados que PromptQuorum leyó para las mismas tarjetas.',
        ],
        columns: ['GPU', 'VRAM', 'Precio de lista Runpod', 'Lambda / DigitalOcean'],
        rows: [
          {
            'GPU': 'RTX A5000',
            'VRAM': '24 GB',
            'Precio de lista Runpod': '0,27 $/h',
            'Lambda / DigitalOcean': 'No listada',
          },
          {
            'GPU': 'RTX 3090',
            'VRAM': '24 GB',
            'Precio de lista Runpod': '0,50 $/h',
            'Lambda / DigitalOcean': 'No listada',
          },
          {
            'GPU': 'L4',
            'VRAM': '24 GB',
            'Precio de lista Runpod': '0,69 $/h',
            'Lambda / DigitalOcean': 'No listada',
          },
          {
            'GPU': 'RTX A6000',
            'VRAM': '48 GB',
            'Precio de lista Runpod': '0,69 $/h',
            'Lambda / DigitalOcean': 'Lambda 1,09 $/h',
          },
          {
            'GPU': 'L40S',
            'VRAM': '48 GB',
            'Precio de lista Runpod': '1,09 $/h',
            'Lambda / DigitalOcean': 'DigitalOcean 1,57 $/h',
          },
          {
            'GPU': 'A10',
            'VRAM': '24 GB',
            'Precio de lista Runpod': 'No listada',
            'Lambda / DigitalOcean': 'Lambda 1,29 $/h',
          },
          {
            'GPU': 'RTX 4000 Ada',
            'VRAM': '20 GB',
            'Precio de lista Runpod': 'No listada',
            'Lambda / DigitalOcean': 'DigitalOcean 0,76 $/h',
          },
        ],
        items: [
          'Alquilar en lugar de comprar: consulta la [comparación de proveedores de GPU en la nube](/es/power-local-llm/best-cloud-gpu-providers), la [reseña de Clore.ai](/es/power-local-llm/clore-ai-review), la [reseña de Novita AI](/es/power-local-llm/novita-ai-review) y la [comparación Vultr, DigitalOcean y UpCloud](/es/power-local-llm/vultr-digitalocean-upcloud-gpu-cloud).',
          'Los precios de DigitalOcean son por GPU para sus [GPU Droplets](https://www.digitalocean.com/pricing/gpu-droplets) (HGX H100 a 4,41 $/h, leído el 23 de diciembre de 2026).',
        ],
      },
      beyondHourly: {
        id: 'beyond-hourly',
        title: 'Lo que el precio por hora no incluye',
        content: [
          '<strong>Un precio de lista cubre la GPU mientras la instancia está en marcha; el almacenamiento, las instancias detenidas y la transferencia de datos siguen las reglas de cada proveedor.</strong> Lee estas líneas antes de comparar dos precios. Fuentes: [documentación de Runpod](https://docs.runpod.io/pods/pricing), [documentación de facturación de Lambda](https://docs.lambda.com/platform/billing/), [DigitalOcean GPU Droplets](https://www.digitalocean.com/products/gpu-droplets) y [documentación de facturación de Vast.ai](https://docs.vast.ai/guides/reference/billing), leídas el 23 de diciembre de 2026.',
        ],
        columns: ['Proveedor', 'Unidad de cobro', 'Almacenamiento y parada', 'Transferencia de datos'],
        rows: [
          {
            'Proveedor': 'Runpod',
            'Unidad de cobro': 'Por segundo',
            'Almacenamiento y parada': 'Disco de volumen 0,10 $/GB-mes, 0,20 $ parado',
            'Transferencia de datos': 'Sin tarifas de entrada/salida',
          },
          {
            'Proveedor': 'Lambda',
            'Unidad de cobro': 'Por minuto',
            'Almacenamiento y parada': 'Sistemas de archivos por GiB-mes',
            'Transferencia de datos': 'Doc.: sin cargo de entrada/salida',
          },
          {
            'Proveedor': 'DigitalOcean',
            'Unidad de cobro': 'Por segundo, mín. 5 minutos',
            'Almacenamiento y parada': 'Droplets apagados se siguen cobrando',
            'Transferencia de datos': 'No leído',
          },
          {
            'Proveedor': 'Vast.ai',
            'Unidad de cobro': 'Por segundo',
            'Almacenamiento y parada': 'Se cobra mientras exista la instancia',
            'Transferencia de datos': 'Por byte, según el host',
          },
        ],
        items: [
          'Runpod: para desplegar un pod hace falta al menos una hora de crédito, los pods se detienen con saldo de 0 $ y los pods sin network volume se eliminan; un network volume cuesta 0,09 $/GB-mes en la página de precios.',
          'El redondeo importa en trabajos cortos: a 0,89 $/h cobrados por segundo, una ejecución de 20 minutos cuesta unos 0,30 $ (cálculo), mientras que la facturación por horas cobraría una hora completa.',
          'La documentación de facturación de Lambda dice «you are not charged for ingress or egress» en su sección de sistemas de archivos; PromptQuorum no comprobó qué abarca.',
          'Los productos serverless y de clúster tienen precios propios: Runpod lista A100 Serverless a 2,99 $/h y clústeres H100 SXM a 5,27 $/GPU/h.',
        ],
      },
      monthlyCost: {
        id: 'monthly-cost',
        title: 'Por trabajo y por mes',
        content: [
          '<strong>El precio por hora solo se convierte en presupuesto al multiplicarlo por las horas.</strong> La tabla es un cálculo a partir de los precios de lista de Runpod de arriba, no una cotización: 240 horas son 8 horas al día durante 30 días (supuesto) y 730 horas son un mes encendido todo el tiempo.',
        ],
        columns: ['GPU (lista Runpod)', 'Precio', '240 horas', '730 horas'],
        rows: [
          {
            'GPU (lista Runpod)': 'RTX 4090',
            'Precio': '0,89 $/h',
            '240 horas': '213,60 $',
            '730 horas': '649,70 $',
          },
          {
            'GPU (lista Runpod)': 'A100 PCIe 80 GB',
            'Precio': '2,09 $/h',
            '240 horas': '501,60 $',
            '730 horas': '1.525,70 $',
          },
          {
            'GPU (lista Runpod)': 'H100 SXM',
            'Precio': '4,39 $/h',
            '240 horas': '1.053,60 $',
            '730 horas': '3.204,70 $',
          },
        ],
        items: [
          'Por trabajo: un fine-tuning de 20 horas en una A100 PCIe a 2,09 $/h cuesta 41,80 $ sin almacenamiento (cálculo).',
          'Comprar o alquilar: divide el precio de compra entre el precio por hora. Una compra hipotética de 1.000 $ equivale a unas 1.124 horas a 0,89 $/h, sin contar electricidad, valor de reventa ni almacenamiento; consulta [LLM local vs GPU en la nube: costes](/es/local-llms/local-llm-vs-cloud-gpu-cost).',
        ],
      },
      regional: {
        id: 'regional',
        title: 'Europa, Japón y Corea: proveedores con moneda local',
        content: [
          '<strong>Los proveedores de fuera de EE. UU. suelen facturar en moneda local e indicar la ubicación del centro de datos.</strong> Las cifras de abajo salen de la página de cada proveedor, leída el 23 de diciembre de 2026; el tratamiento del IVA se indica cuando la página lo señala. Si los datos deben quedarse en una región, la ubicación es una cuestión para tu propio asesor jurídico; consulta [GPU en la nube en la UE y RGPD: Hetzner vs Scaleway vs OVHcloud](/es/local-llms/eu-cloud-gpu-gdpr-2026) (no es asesoramiento jurídico).',
        ],
        items: [
          'Alemania: [Hetzner GEX45](https://www.hetzner.com/dedicated-rootserver/gex45/), un servidor dedicado con RTX PRO 4000 Blackwell SFF (24 GB), 214,00 € al mes o 0,3429 € por hora sin IVA, más 209 € de cuota de alta única.',
          'Europa: [Cherry Servers](https://www.cherryservers.com/dedicated-gpu-servers) lista una A100 80 GB desde 2,019 €/h, una A40 desde 0,685 €/h y una A10 desde 0,443 €/h, todas con la indicación «Join waiting list» (lista de espera); la página no indica el tratamiento del IVA.',
          'Japón: [Sakura Internet](https://ai.sakura.ad.jp/gpu/) lista 高火力DOK desde 0,016 ¥ por segundo (57,6 ¥ por hora), facturado por segundo, con modelos V100 y H100; 高火力VRT empieza en 481 ¥ por hora, facturado por horas; ambos precios incluyen impuestos.',
          'Corea: [NAVER Cloud](https://www.ncloud.com/product/compute/gpuServer) lista, como configuración de entrada, un servidor L40S de 48 GB (16 vCPU, 96 GB de RAM) a 4.309 ₩ por hora y un servidor L4 de 24 GB (4 vCPU, 48 GB de RAM) a 1.447 ₩ por hora, sin IVA; el disco base se factura aparte y las configuraciones mayores cuestan más.',
          'No leído: las páginas de precios de UpCloud y Vultr devolvieron un error de acceso el 23 de diciembre de 2026; consulta la [comparación Vultr, DigitalOcean y UpCloud](/es/power-local-llm/vultr-digitalocean-upcloud-gpu-cloud).',
        ],
      },
      methodology: {
        id: 'methodology',
        title: 'Cómo se hizo esta página',
        content: '**PromptQuorum no alquiló ni midió ninguno de estos servicios.** Esta página se basa en páginas y documentación de proveedores leídas el 23 de diciembre de 2026.',
        items: [
          '**Indicado por el proveedor:** precios, facturación y condiciones de almacenamiento de las páginas de precios y la documentación de Runpod, Lambda, DigitalOcean, Vast.ai, Hetzner, Cherry Servers, Sakura Internet y NAVER Cloud (enlaces en las secciones anteriores).',
          '**Fuentes de terceros o datos de marketplace:** la instantánea de Vast.ai de aliteq, el tamaño del archivo en Hugging Face y los anuncios de Clore.ai tal como los tabula la reseña de Clore.ai. PromptQuorum no los verificó.',
          '**No verificado:** ofertas en vivo de Vast.ai por GPU, precios de UpCloud y Vultr (error de acceso el 23 de diciembre de 2026) y el tiempo de actividad, la velocidad y la disponibilidad de cualquier proveedor.',
          '**Cálculo:** las cifras mensuales, por trabajo y de punto de equilibrio son cálculos a partir de los precios indicados y de horas supuestas.',
          '**Los precios cambian:** los proveedores modifican sus tarifas; consulta sus páginas antes de alquilar.',
        ],
      },
      snippets: {
        id: 'snippets',
        title: 'Resumen',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Runpod indica la RTX 4090 a 0,89 $/h, la A100 80 GB a 2,09-2,19 $/h y la H100 a 2,89-4,39 $/h, y Lambda indica la H100 a 3,79-4,89 $/h (leídas el 23 de diciembre de 2026).' },
          { type: 'plain-terms', text: 'Los GPU en la nube se cobran por segundo, minuto u hora, y el precio depende de la tarjeta, del proveedor y de si el host es una nube gestionada o un marketplace. Compara también el almacenamiento y la transferencia de datos, además del precio por hora, y consulta la página del proveedor antes de reservar.' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respuestas rápidas sobre precios de GPU en la nube',
        faqs: [
          {
            q: '¿Cuánto cuesta alquilar un GPU por hora?',
            a: 'Según la página de precios de Runpod (leída el 23 de diciembre de 2026), los pods van desde 0,27 $/h para una RTX A5000 y 0,89 $/h para una RTX 4090 hasta 2,09-2,19 $/h para una A100 80 GB y 2,89-4,39 $/h para una H100. Lambda indica la H100 a 3,79-4,89 $/h. Los precios de los marketplaces Vast.ai y Clore.ai los fijan los hosts y varían.',
          },
          {
            q: '¿Cuál es el precio por hora más bajo de un GPU en la nube?',
            a: 'Entre los precios de lista fijos leídos, la RTX A5000 de Runpod, a 0,27 $/h, es el pod de 24 GB más barato. Los anuncios de marketplace pueden ser más bajos: la reseña de Clore.ai lista un anuncio de RTX 3090 a 0,06 $/h como el más bajo, pero los anuncios pueden estar ya alquilados y varían según el host, así que comprueba la oferta en vivo.',
          },
          {
            q: '¿Cuánto cuesta una H100 por hora?',
            a: 'Runpod lista la H100 PCIe a 2,89 $/h, la NVL a 3,19 $/h y la SXM a 4,39 $/h; Lambda lista 3,79 $/h para la PCIe y 4,59-4,89 $/h por GPU para instancias SXM; DigitalOcean lista la HGX H100 a 4,41 $/h por GPU (todas leídas el 23 de diciembre de 2026). La variante y el tamaño de la instancia cambian el precio, así que compara la misma variante.',
          },
          {
            q: '¿Runpod sigue listando precios de Community Cloud?',
            a: 'No en la página de precios leída el 23 de diciembre de 2026, que no lista precios de Community Cloud. La [documentación](https://docs.runpod.io/pods/choose-a-pod) de Runpod dice que ya no acepta nuevos hosts de Community Cloud y que los recursos existentes siguen disponibles. Los precios Community citados en páginas antiguas pueden estar desactualizados.',
          },
          {
            q: '¿Cuándo sale más barato alquilar un GPU en la nube que comprarlo?',
            a: 'Divide el precio de compra entre el precio por hora para obtener las horas de punto de equilibrio, sin contar electricidad, valor de reventa ni almacenamiento. Una compra hipotética de 1.000 $ equivale a unas 1.124 horas a 0,89 $/h o 478 horas a 2,09 $/h. Alquilar encaja con trabajos cortos o esporádicos; comprar, con un uso diario sostenido. Consulta [LLM local vs GPU en la nube: costes](/es/local-llms/local-llm-vs-cloud-gpu-cost).',
          },
          {
            q: '¿Por qué el mismo GPU cuesta distinto según el proveedor?',
            a: 'La variante (PCIe, SXM, NVL), el tamaño de la instancia, la unidad de cobro, la región y el tipo de proveedor son distintos. Runpod y Lambda publican precios de lista; Vast.ai y Clore.ai son marketplaces donde los hosts fijan los precios y la fiabilidad varía. Compara cosas equivalentes, por GPU y por hora.',
          },
          {
            q: '¿Los precios indicados incluyen almacenamiento y ancho de banda?',
            a: 'No necesariamente. Runpod cobra el disco de volumen a 0,10 $/GB-mes en ejecución y 0,20 $ detenido, y no indica tarifas de entrada ni salida de datos; Vast.ai cobra el almacenamiento mientras exista la instancia, aunque esté detenida, y el ancho de banda por byte a un precio propio del host (documentación de los proveedores, leída el 23 de diciembre de 2026).',
          },
          {
            q: '¿Cómo comparo proveedores para mi carga de trabajo?',
            a: 'Calcula la VRAM que necesita el modelo (un archivo Llama 3.3 70B Q4_K_M ocupa unos 42,5 GB según [Hugging Face](https://huggingface.co/bartowski/Llama-3.3-70B-Instruct-GGUF)), elige la misma variante de GPU en cada proveedor, multiplica el precio por tus horas y suma almacenamiento y transferencia de datos. Comprueba al menos un proveedor de precio fijo y un marketplace antes de reservar.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Lecturas relacionadas',
        items: [
          '[Runpod vs Vast.ai: comparación de precios](/es/prompt-bites/runpod-vs-vastai-pricing) — precios de lista fijos frente a ofertas de marketplace',
          '[Las formas más baratas de ejecutar un modelo 70B en local](/es/prompt-bites/cheapest-way-to-run-70b-model-locally) — precio frente a velocidad, más las horas de alquiler equivalentes a cada precio de compra',
          '[Mejor GPU por menos de 600 $ para LLM locales](/es/prompt-bites/best-gpu-under-600-local-llm) — contexto para decidir entre comprar y alquilar',
          '[Guía de compra de GPU para LLM locales 2026](/es/power-local-llm/best-gpu-buying-guide-local-llm-2026) — visión general de la compra de hardware',
          '[LLM local vs GPU en la nube: costes](/es/local-llms/local-llm-vs-cloud-gpu-cost) — horas de punto de equilibrio y coste por token',
          '[GPU en la nube en la UE y RGPD: Hetzner vs Scaleway vs OVHcloud](/es/local-llms/eu-cloud-gpu-gdpr-2026) — ubicación de los datos y proveedores de la UE',
          'Proveedores en detalle: [comparación de proveedores de GPU en la nube](/es/power-local-llm/best-cloud-gpu-providers), [reseña de Runpod](/es/power-local-llm/runpod-review), [reseña de Vast.ai](/es/power-local-llm/vast-ai-review), [reseña de Clore.ai](/es/power-local-llm/clore-ai-review), [reseña de Novita AI](/es/power-local-llm/novita-ai-review) y [comparación Vultr, DigitalOcean y UpCloud](/es/power-local-llm/vultr-digitalocean-upcloud-gpu-cloud)',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/cloud-gpu-cost-per-hour-overview-hero-ar.webp',
    title: 'كم تكلّف وحدة ⁨GPU⁩ السحابية في الساعة عام 2026؟',
    seoTitle: 'تكلفة ⁨GPU⁩ السحابية في الساعة 2026 | ⁨Prompt Bites⁩',
    metaDescription: 'تكلفة ⁨GPU⁩ السحابية في الساعة: تعرض ⁨Runpod⁩ بطاقة ⁨RTX 4090⁩ بـ⁨$0.89⁩ وبطاقة ⁨H100⁩ بـ⁨$2.89-4.39⁩ وتعرض ⁨Lambda⁩ بطاقة ⁨H100⁩ بـ⁨$3.79-4.89⁩.',
    twitterDescription: 'تكلفة ⁨GPU⁩ السحابية في الساعة وفق صفحات أسعار المزوّدين: ⁨Runpod⁩ و⁨Lambda⁩ و⁨DigitalOcean⁩ وعروض الأسواق. الأسعار قُرئت في 2026-12-23.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    last_full_refresh: '2026-12-23',
    next_seo_review_due: '2027-04-01',
    last_seo_review: '2026-12-23',
    current_models_mentioned: [],
    current_hardware_mentioned: ['RTX 4090', 'RTX 5090', 'RTX 3090', 'RTX A5000', 'A100 80 GB', 'H100'],
    educationalLevel: 'Intermediate',
    audience: 'مطوّرون يقارنون أسعار ⁨GPU⁩ السحابية لأحمال عمل نماذج اللغة الكبيرة',
    affiliateDisclosure: true,
    affiliatePage: true,
    parentArticle: '/power-local-llm/best-gpu-buying-guide-local-llm-2026',
    siblingBites: ['runpod-vs-vastai-pricing', 'best-gpu-under-600-local-llm'],
    is_living_page: false,
    readTime: '7 دقائق للقراءة',
    leadAnswerBlock:
      'تعرض صفحة أسعار ⁨Runpod⁩ بطاقة ⁨RTX 4090⁩ بسعر ⁨$0.89⁩ في الساعة و⁨A100 80 GB⁩ بسعر ⁨$2.09-2.19⁩ و⁨H100⁩ بسعر ⁨$2.89-4.39⁩، وتعرض ⁨Lambda⁩ بطاقة ⁨H100⁩ بسعر ⁨$3.79-4.89⁩. قُرئت الصفحتان في 23 ديسمبر 2026. أسعار الأسواق يحددها المضيفون.',
    toc: [
      { label: 'الإجابة السريعة', anchor: '#best-pick' },
      { label: 'الأسعار بالساعة حسب البطاقة', anchor: '#comparison' },
      { label: 'أسعار الأسواق', anchor: '#marketplace' },
      { label: 'بطاقات أقل سعرًا', anchor: '#cheapest' },
      { label: 'ما لا يشمله السعر بالساعة', anchor: '#beyond-hourly' },
      { label: 'لكل مهمة ولكل شهر', anchor: '#monthly-cost' },
      { label: 'أوروبا واليابان وكوريا', anchor: '#regional' },
      { label: 'كيف أُعدّت هذه الصفحة', anchor: '#methodology' },
      { label: 'الأسئلة الشائعة', anchor: '#faq' },
      { label: 'قراءات ذات صلة', anchor: '#related' },
    ],
    intro:
      'يعتمد سعر ⁨GPU⁩ السحابية في 2026 على البطاقة ونسختها (⁨PCIe⁩ أو ⁨SXM⁩ أو ⁨NVL⁩) والمزوّد، وعلى كون المضيف سحابة مُدارة أو سوقًا. تعرض هذه الصفحة الأسعار بالساعة التي تنشرها ⁨Runpod⁩ و⁨Lambda⁩ ومزوّدون آخرون في صفحاتهم، وما لا تشمله هذه الأسعار. قُرئت كل الأرقام في 23 ديسمبر 2026؛ ولم تستأجر ⁨PromptQuorum⁩ أيًّا من هذه الخدمات ولم تقِسها.',
    quickAnswerTop: {
      ar: {
        question: 'كم تكلّف وحدة ⁨GPU⁩ السحابية في الساعة عام 2026؟',
        answer: 'تعرض صفحة أسعار ⁨Runpod⁩ بطاقة ⁨RTX 4090⁩ بسعر ⁨$0.89⁩ في الساعة و⁨A100 80 GB⁩ بسعر ⁨$2.09-2.19⁩ و⁨H100⁩ بسعر ⁨$2.89-4.39⁩، وتعرض ⁨Lambda⁩ بطاقة ⁨H100⁩ بسعر ⁨$3.79-4.89⁩ (قُرئت الصفحتان في 23 ديسمبر 2026). تختلف أسعار الأسواق باختلاف المضيف.',
        bullets: [
          'لا تعرض ⁨Runpod⁩ أسعار ⁨Community Cloud⁩ في صفحة أسعارها، وتذكر وثائقها أنها لم تعد تقبل مضيفين جددًا في ⁨Community Cloud⁩.',
          'تعرض ⁨Lambda⁩ بطاقة ⁨H100⁩ من ⁨$3.79⁩ في الساعة (⁨PCIe⁩) إلى ⁨$4.89⁩ (⁨SXM⁩، وحدة ⁨GPU⁩ واحدة) ولا تعرض ⁨RTX 4090⁩ أو ⁨RTX 5090⁩.',
          'في اللقطات التي قُرئت، تعرض أسواق مثل ⁨Vast.ai⁩ و⁨Clore.ai⁩ أسعارًا مطلوبة أقل يحددها المضيفون؛ وهي تتغير كل دقيقة، فاقرأ العرض الحي.',
        ],
        updatedDate: '2026-12-23',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'تعرض صفحة أسعار ⁨Runpod⁩ بطاقة ⁨RTX 4090⁩ بسعر ⁨$0.89⁩ في الساعة و⁨A100 80 GB⁩ بسعر ⁨$2.09-2.19⁩ و⁨H100⁩ بسعر ⁨$2.89-4.39⁩، وتعرض ⁨Lambda⁩ بطاقة ⁨H100⁩ بسعر ⁨$3.79-4.89⁩ (قُرئت الصفحتان في 23 ديسمبر 2026).',
          'لا تعرض صفحة أسعار ⁨Runpod⁩ أسعار ⁨Community Cloud⁩، وتذكر وثائقها أنها لم تعد تقبل مضيفين جددًا في ⁨Community Cloud⁩؛ لذا قد تكون أسعار ⁨Community⁩ المذكورة في صفحات أقدم قديمة.',
          'في اللقطات المقروءة، أسعار الأسواق المطلوبة أقل لكن يحددها المضيفون: تذكر ⁨aliteq⁩ أن ⁨RTX 4090⁩ النموذجية على ⁨Vast.ai⁩ بسعر ⁨$0.45⁩ في الساعة (18 ديسمبر 2026)، وتذكر مراجعة ⁨Clore.ai⁩ وسيطًا قدره ⁨$0.42⁩ لبطاقات ⁨RTX 4090⁩ غير المؤجّرة (23 ديسمبر 2026).',
          'السعر بالساعة ليس الفاتورة كلها: يُحتسب التخزين والمثيلات المتوقفة ونقل البيانات وفق قواعد كل مزوّد.',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'الإجابة السريعة: اختر البطاقة المناسبة للنموذج',
        content: [
          '<strong>تحدد ⁨VRAM⁩ التي يحتاجها نموذجك البطاقة، ثم يأتي السعر بالساعة.</strong> في تقدير ⁨PromptQuorum⁩، دفع ثمن ⁨H100⁩ لتشغيل نموذج ⁨13B⁩ يعني دفع ثمن ذاكرة لا تستخدمها المهمة.',
          'لاستدلال ⁨7B-13B⁩، تُعدّ بطاقة ⁨24 GB⁩ مثل ⁨RTX 4090⁩ (بسعر ⁨$0.89⁩ في الساعة لدى ⁨Runpod⁩، قُرئ في 23 ديسمبر 2026) أو مضيف في سوق نقطة بداية شائعة. ملف ⁨Llama 3.3 70B⁩ بصيغة ⁨Q4_K_M⁩ حجمه نحو ⁨42.5 GB⁩ ([⁨bartowski⁩ على ⁨Hugging Face⁩](https://huggingface.co/bartowski/Llama-3.3-70B-Instruct-GGUF))؛ وفي تقدير ⁨PromptQuorum⁩ تصبح بطاقة ⁨48 GB⁩ (⁨RTX A6000⁩ بسعر ⁨$0.69⁩ لدى ⁨Runpod⁩) ضيقة عند إضافة ذاكرة السياق المؤقتة، بينما تترك بطاقة ⁨80 GB⁩ (⁨A100 PCIe⁩ بسعر ⁨$2.09⁩) هامشًا.',
          'للتدريب أو الخدمة الحساسة للتأخير، تتراوح أسعار ⁨H100⁩ من ⁨$2.89⁩ (⁨Runpod PCIe⁩) إلى ⁨$4.89⁩ (⁨Lambda⁩، وحدة ⁨GPU⁩ واحدة ⁨SXM⁩). ويعتمد جدوى ذلك على الإنتاجية التي تقيسها، لا على السعر المعلن.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.runpod.io',
            productName: 'Runpod cloud GPUs',
            productCategory: 'cloud-gpu',
            label: 'اطّلع على أسعار ⁨GPU⁩ الحالية لدى ⁨Runpod⁩',
          },
          {
            url: 'https://www.vast.ai',
            productName: 'Vast.ai marketplace',
            productCategory: 'cloud-gpu',
            label: 'اطّلع على أسعار ⁨GPU⁩ الحالية لدى ⁨Vast.ai⁩',
          },
          {
            url: 'https://lambdalabs.com',
            productName: 'Lambda Labs cloud GPUs',
            productCategory: 'cloud-gpu',
            label: 'اطّلع على أسعار ⁨GPU⁩ الحالية لدى ⁨Lambda Labs⁩',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'الأسعار بالساعة حسب البطاقة',
        content: [
          '<strong>هذه أسعار معلنة لكل وحدة ⁨GPU⁩ في الساعة.</strong> قُرئت في 23 ديسمبر 2026 من [صفحة أسعار ⁨Runpod⁩](https://www.runpod.io/pricing) (مؤرّخة 15 ديسمبر 2026) و[صفحة أسعار ⁨Lambda⁩](https://lambda.com/pricing). تعرض ⁨Runpod⁩ حاويات ⁨Secure Cloud⁩ عند الطلب؛ وتعرض ⁨Lambda⁩ بطاقة ⁨A100 80 GB⁩ في مثيلات من 8 وحدات ⁨GPU⁩ فقط. تشمل النطاقات نسختي ⁨PCIe⁩ و⁨SXM⁩ حين يعرض المزوّد كلتيهما.',
          'تعرض ⁨Runpod⁩ أيضًا ⁨H100 NVL⁩ بسعر ⁨$3.19⁩ في الساعة؛ وهي نسخة ⁨94 GB⁩ وليست ضمن نطاق ⁨H100⁩. يرد ⁨Vast.ai⁩ و⁨Clore.ai⁩ في القسم التالي لأن المضيفين يحددون الأسعار فيهما.',
        ],
        columns: ['GPU', 'VRAM', 'سعر Runpod المعلن', 'سعر Lambda المعلن'],
        rows: [
          {
            'GPU': '⁨RTX 4090⁩',
            'VRAM': '⁨24 GB⁩',
            'سعر Runpod المعلن': '⁨$0.89⁩ في الساعة',
            'سعر Lambda المعلن': 'غير معروضة',
          },
          {
            'GPU': '⁨RTX 5090⁩',
            'VRAM': '⁨32 GB⁩',
            'سعر Runpod المعلن': '⁨$1.39⁩ في الساعة',
            'سعر Lambda المعلن': 'غير معروضة',
          },
          {
            'GPU': '⁨A100 80 GB⁩',
            'VRAM': '⁨80 GB⁩',
            'سعر Runpod المعلن': '⁨$2.09-2.19⁩ في الساعة',
            'سعر Lambda المعلن': '⁨$3.19⁩ (8 وحدات ⁨GPU⁩)',
          },
          {
            'GPU': '⁨H100⁩',
            'VRAM': '⁨80 GB⁩',
            'سعر Runpod المعلن': '⁨$2.89-4.39⁩ في الساعة',
            'سعر Lambda المعلن': '⁨$3.79-4.89⁩ في الساعة',
          },
        ],
      },
      marketplace: {
        id: 'marketplace',
        title: 'أسعار الأسواق: ⁨Vast.ai⁩ و⁨Clore.ai⁩',
        content: [
          '<strong>يحدد المضيفون أسعار الأسواق وتتبع العرض والطلب، فلا يوجد سعر معلن واحد.</strong> تعلن [صفحة ⁨CLI⁩ في ⁨Vast.ai⁩](https://vast.ai/developers/cli) عن وحدات ⁨GPU⁩ «بدءًا من ⁨$0.14⁩ في الساعة (⁨spot⁩) و⁨$0.50⁩ (عند الطلب)»، وهو حد أدنى غير مرتبط ببطاقة بعينها؛ ولا تعرض صفحة الأسعار سعرًا لكل وحدة ⁨GPU⁩ (قُرئت في 23 ديسمبر 2026).',
          'يجمع الجدول مصدرين لا يمكن مقارنتهما مباشرة. عمود ⁨Vast.ai⁩ هو العرض النموذجي (الوسيط) عند الطلب من تغذية ساعية بتاريخ 18 ديسمبر 2026 نشرتها [⁨aliteq⁩](https://aliteq.com/vast-ai-review) التي تدير صفحة إحالة إلى ⁨Vast.ai⁩؛ ولم تتحقق ⁨PromptQuorum⁩ من أرقامها. أما أعمدة ⁨Clore.ai⁩ فهي إعلانات من واجهتها البرمجية العامة للسوق كما جمعتها [مراجعة ⁨Clore.ai⁩](/ar/power-local-llm/clore-ai-review) (قُرئت في 23 ديسمبر 2026)؛ ويشمل «الأدنى» إعلانات قد تكون مؤجّرة بالفعل، ولا تذكر المراجعة أي إعلان متاح لـ ⁨A100 80 GB PCIe⁩.',
        ],
        columns: ['GPU', 'Vast.ai النموذجي (aliteq)', 'Clore.ai الأدنى', 'Clore.ai الوسيط (المتاح)'],
        rows: [
          {
            'GPU': '⁨RTX 3090⁩',
            'Vast.ai النموذجي (aliteq)': '⁨$0.22⁩ في الساعة',
            'Clore.ai الأدنى': '⁨$0.06⁩ في الساعة',
            'Clore.ai الوسيط (المتاح)': '⁨$0.18⁩ في الساعة',
          },
          {
            'GPU': '⁨RTX 4090⁩',
            'Vast.ai النموذجي (aliteq)': '⁨$0.45⁩ في الساعة',
            'Clore.ai الأدنى': '⁨$0.17⁩ في الساعة',
            'Clore.ai الوسيط (المتاح)': '⁨$0.42⁩ في الساعة',
          },
          {
            'GPU': '⁨RTX 5090⁩',
            'Vast.ai النموذجي (aliteq)': '⁨$0.64⁩ في الساعة',
            'Clore.ai الأدنى': '⁨$0.24⁩ في الساعة',
            'Clore.ai الوسيط (المتاح)': '⁨$0.62⁩ في الساعة',
          },
          {
            'GPU': '⁨A100 80 GB⁩',
            'Vast.ai النموذجي (aliteq)': '⁨$1.14⁩ (⁨SXM4⁩)',
            'Clore.ai الأدنى': '⁨$0.23⁩ (⁨PCIe⁩)',
            'Clore.ai الوسيط (المتاح)': 'لا يوجد متاح',
          },
          {
            'GPU': '⁨H100⁩',
            'Vast.ai النموذجي (aliteq)': '⁨$3.34⁩ (⁨SXM⁩)',
            'Clore.ai الأدنى': '⁨$1.25⁩ (⁨NVL⁩)',
            'Clore.ai الوسيط (المتاح)': '⁨$1.27⁩ (⁨NVL⁩)',
          },
        ],
        items: [
          'للاطلاع على تفاصيل كل مزوّد، راجع [مراجعة ⁨Vast.ai⁩](/ar/power-local-llm/vast-ai-review) و[مراجعة ⁨Clore.ai⁩](/ar/power-local-llm/clore-ai-review) و[مقارنة أسعار ⁨Runpod⁩ و⁨Vast.ai⁩](/ar/prompt-bites/runpod-vs-vastai-pricing).',
        ],
      },
      cheapest: {
        id: 'cheapest',
        title: 'بطاقات أقل سعرًا في الساعة',
        content: [
          '<strong>من بين أسعار حاويات ⁨Runpod⁩ التي قُرئت، أقل سعر لبطاقة ⁨24 GB⁩ هو ⁨RTX A5000⁩ بسعر ⁨$0.27⁩ في الساعة.</strong> تكلّف البطاقات الأقدم والأصغر في الساعة أقل من ⁨A100⁩ أو ⁨H100⁩، وتناسب استدلال النماذج الصغيرة والاختبار لا التدريب الكبير. يضيف الجدول الأسعار المعروضة الأخرى التي قرأتها ⁨PromptQuorum⁩ للبطاقات نفسها.',
        ],
        columns: ['GPU', 'VRAM', 'سعر Runpod المعلن', 'Lambda / DigitalOcean'],
        rows: [
          {
            'GPU': '⁨RTX A5000⁩',
            'VRAM': '⁨24 GB⁩',
            'سعر Runpod المعلن': '⁨$0.27⁩ في الساعة',
            'Lambda / DigitalOcean': 'غير معروضة',
          },
          {
            'GPU': '⁨RTX 3090⁩',
            'VRAM': '⁨24 GB⁩',
            'سعر Runpod المعلن': '⁨$0.50⁩ في الساعة',
            'Lambda / DigitalOcean': 'غير معروضة',
          },
          {
            'GPU': '⁨L4⁩',
            'VRAM': '⁨24 GB⁩',
            'سعر Runpod المعلن': '⁨$0.69⁩ في الساعة',
            'Lambda / DigitalOcean': 'غير معروضة',
          },
          {
            'GPU': '⁨RTX A6000⁩',
            'VRAM': '⁨48 GB⁩',
            'سعر Runpod المعلن': '⁨$0.69⁩ في الساعة',
            'Lambda / DigitalOcean': '⁨Lambda $1.09⁩',
          },
          {
            'GPU': '⁨L40S⁩',
            'VRAM': '⁨48 GB⁩',
            'سعر Runpod المعلن': '⁨$1.09⁩ في الساعة',
            'Lambda / DigitalOcean': '⁨DigitalOcean $1.57⁩',
          },
          {
            'GPU': '⁨A10⁩',
            'VRAM': '⁨24 GB⁩',
            'سعر Runpod المعلن': 'غير معروضة',
            'Lambda / DigitalOcean': '⁨Lambda $1.29⁩',
          },
          {
            'GPU': '⁨RTX 4000 Ada⁩',
            'VRAM': '⁨20 GB⁩',
            'سعر Runpod المعلن': 'غير معروضة',
            'Lambda / DigitalOcean': '⁨DigitalOcean $0.76⁩',
          },
        ],
        items: [
          'للاستئجار بدل الشراء: راجع [مقارنة مزوّدي ⁨GPU⁩ السحابية](/ar/power-local-llm/best-cloud-gpu-providers) و[مراجعة ⁨Clore.ai⁩](/ar/power-local-llm/clore-ai-review) و[مراجعة ⁨Novita AI⁩](/ar/power-local-llm/novita-ai-review) و[مقارنة ⁨Vultr⁩ و⁨DigitalOcean⁩ و⁨UpCloud⁩](/ar/power-local-llm/vultr-digitalocean-upcloud-gpu-cloud).',
          'أسعار ⁨DigitalOcean⁩ لكل وحدة ⁨GPU⁩ في [⁨GPU Droplets⁩](https://www.digitalocean.com/pricing/gpu-droplets) لديها (⁨HGX H100⁩ بسعر ⁨$4.41⁩ في الساعة، قُرئ في 23 ديسمبر 2026).',
        ],
      },
      beyondHourly: {
        id: 'beyond-hourly',
        title: 'ما لا يشمله السعر بالساعة',
        content: [
          '<strong>يغطي السعر المعلن وحدة ⁨GPU⁩ أثناء تشغيل المثيل؛ أما التخزين والمثيلات المتوقفة ونقل البيانات فتتبع قواعد كل مزوّد.</strong> اقرأ هذه الأسطر قبل مقارنة سعرين. المصادر: [وثائق ⁨Runpod⁩](https://docs.runpod.io/pods/pricing) و[وثائق الفوترة لدى ⁨Lambda⁩](https://docs.lambda.com/platform/billing/) و[⁨DigitalOcean GPU Droplets⁩](https://www.digitalocean.com/products/gpu-droplets) و[وثائق الفوترة لدى ⁨Vast.ai⁩](https://docs.vast.ai/guides/reference/billing)، وقد قُرئت في 23 ديسمبر 2026.',
        ],
        columns: ['المزوّد', 'وحدة الفوترة', 'التخزين والإيقاف', 'نقل البيانات'],
        rows: [
          {
            'المزوّد': '⁨Runpod⁩',
            'وحدة الفوترة': 'بالثانية',
            'التخزين والإيقاف': 'قرص ⁨$0.10/GB⁩ شهريًا، ⁨$0.20⁩ متوقفًا',
            'نقل البيانات': 'بلا رسوم دخول أو خروج',
          },
          {
            'المزوّد': '⁨Lambda⁩',
            'وحدة الفوترة': 'بالدقيقة',
            'التخزين والإيقاف': 'أنظمة الملفات بالـ ⁨GiB⁩ شهريًا',
            'نقل البيانات': 'الوثائق: لا رسوم دخول أو خروج',
          },
          {
            'المزوّد': '⁨DigitalOcean⁩',
            'وحدة الفوترة': 'بالثانية، حد أدنى 5 دقائق',
            'التخزين والإيقاف': '⁨Droplets⁩ المطفأة تُفوتَر',
            'نقل البيانات': 'لم يُقرأ',
          },
          {
            'المزوّد': '⁨Vast.ai⁩',
            'وحدة الفوترة': 'بالثانية',
            'التخزين والإيقاف': 'يُفوتَر ما دام المثيل موجودًا',
            'نقل البيانات': 'بالبايت، يختلف حسب المضيف',
          },
        ],
        items: [
          '⁨Runpod⁩: يلزم رصيد ساعة واحدة على الأقل لنشر حاوية، وتتوقف الحاويات عند رصيد ⁨$0⁩، وتُنهى الحاويات التي بلا ⁨network volume⁩؛ وتذكر صفحة الأسعار أن ⁨network volume⁩ بسعر ⁨$0.09/GB⁩ شهريًا.',
          'التقريب مهم في المهام القصيرة: بسعر ⁨$0.89⁩ في الساعة وفوترة بالثانية، يكلّف تشغيل مدته 20 دقيقة نحو ⁨$0.30⁩ (حساب)، بينما تحتسب الفوترة بالساعة ساعة كاملة.',
          'تذكر وثائق الفوترة لدى ⁨Lambda⁩ في قسم أنظمة الملفات «⁨you are not charged for ingress or egress⁩»؛ ولم تختبر ⁨PromptQuorum⁩ ما يشمله ذلك.',
          'لمنتجات ⁨serverless⁩ والعناقيد أسعار منفصلة: تعرض ⁨Runpod⁩ بطاقة ⁨A100 Serverless⁩ بسعر ⁨$2.99⁩ في الساعة وعناقيد ⁨H100 SXM⁩ بسعر ⁨$5.27⁩ لكل ⁨GPU⁩ في الساعة.',
        ],
      },
      monthlyCost: {
        id: 'monthly-cost',
        title: 'لكل مهمة ولكل شهر',
        content: [
          '<strong>لا يصبح السعر بالساعة ميزانية إلا بعد ضربه في عدد الساعات.</strong> الجدول حساب من أسعار ⁨Runpod⁩ المعلنة أعلاه وليس عرض سعر: 240 ساعة تعني 8 ساعات يوميًا لمدة 30 يومًا (افتراض)، و730 ساعة تعني شهرًا من التشغيل المتواصل.',
        ],
        columns: ['GPU (سعر Runpod المعلن)', 'السعر', '240 ساعة', '730 ساعة'],
        rows: [
          {
            'GPU (سعر Runpod المعلن)': '⁨RTX 4090⁩',
            'السعر': '⁨$0.89⁩ في الساعة',
            '240 ساعة': '⁨$213.60⁩',
            '730 ساعة': '⁨$649.70⁩',
          },
          {
            'GPU (سعر Runpod المعلن)': '⁨A100 PCIe 80 GB⁩',
            'السعر': '⁨$2.09⁩ في الساعة',
            '240 ساعة': '⁨$501.60⁩',
            '730 ساعة': '⁨$1,525.70⁩',
          },
          {
            'GPU (سعر Runpod المعلن)': '⁨H100 SXM⁩',
            'السعر': '⁨$4.39⁩ في الساعة',
            '240 ساعة': '⁨$1,053.60⁩',
            '730 ساعة': '⁨$3,204.70⁩',
          },
        ],
        items: [
          'لكل مهمة: ضبط دقيق مدته 20 ساعة على ⁨A100 PCIe⁩ بسعر ⁨$2.09⁩ في الساعة يكلّف ⁨$41.80⁩ قبل التخزين (حساب).',
          'الشراء أو الاستئجار: اقسم سعر الشراء على السعر بالساعة. شراء افتراضي بسعر ⁨$1,000⁩ يعادل نحو 1,124 ساعة بسعر ⁨$0.89⁩ في الساعة، دون احتساب الكهرباء وقيمة إعادة البيع والتخزين؛ راجع [تكلفة ⁨LLM⁩ المحلي مقابل ⁨GPU⁩ السحابية](/ar/local-llms/local-llm-vs-cloud-gpu-cost).',
        ],
      },
      regional: {
        id: 'regional',
        title: 'أوروبا واليابان وكوريا: مزوّدون بعملة محلية',
        content: [
          '<strong>يفوتر المزوّدون خارج الولايات المتحدة غالبًا بالعملة المحلية ويذكرون موقع مركز البيانات.</strong> الأرقام أدناه من صفحة كل مزوّد، وقد قُرئت في 23 ديسمبر 2026؛ ويُذكر التعامل مع ضريبة القيمة المضافة حيث تذكره الصفحة. إذا وجب أن تبقى البيانات في منطقة معينة، فالموقع مسألة تخص مستشارك القانوني؛ راجع [⁨GPU⁩ السحابية في الاتحاد الأوروبي و⁨GDPR⁩: ⁨Hetzner⁩ مقابل ⁨Scaleway⁩ مقابل ⁨OVHcloud⁩](/ar/local-llms/eu-cloud-gpu-gdpr-2026) (ليست استشارة قانونية).',
        ],
        items: [
          'ألمانيا: [⁨Hetzner GEX45⁩](https://www.hetzner.com/dedicated-rootserver/gex45/)، خادم مخصص ببطاقة ⁨RTX PRO 4000 Blackwell SFF⁩ (⁨24 GB⁩)، بسعر ⁨€214.00⁩ شهريًا أو ⁨€0.3429⁩ في الساعة دون ضريبة القيمة المضافة، إضافة إلى رسوم إعداد لمرة واحدة قدرها ⁨€209⁩.',
          'أوروبا: تعرض [⁨Cherry Servers⁩](https://www.cherryservers.com/dedicated-gpu-servers) بطاقة ⁨A100 80 GB⁩ بدءًا من ⁨€2.019⁩ في الساعة وبطاقة ⁨A40⁩ بدءًا من ⁨€0.685⁩ وبطاقة ⁨A10⁩ بدءًا من ⁨€0.443⁩، وكلها مع عبارة «⁨Join waiting list⁩» (قائمة انتظار)؛ ولا تذكر الصفحة التعامل مع ضريبة القيمة المضافة.',
          'اليابان: تعرض [⁨Sakura Internet⁩](https://ai.sakura.ad.jp/gpu/) خدمة 高火力⁨DOK⁩ بدءًا من ⁨¥0.016⁩ في الثانية (⁨¥57.6⁩ في الساعة)، بفوترة بالثانية، مع طرازي ⁨V100⁩ و⁨H100⁩؛ وتبدأ خدمة 高火力⁨VRT⁩ من ⁨¥481⁩ في الساعة بفوترة بالساعة؛ والسعران شاملان للضريبة.',
          'كوريا: تعرض [⁨NAVER Cloud⁩](https://www.ncloud.com/product/compute/gpuServer) خادم ⁨L40S⁩ بسعة ⁨48 GB⁩ بأصغر تكوين (⁨16 vCPU⁩ و⁨96 GB⁩ ذاكرة) بسعر ⁨₩4,309⁩ في الساعة وخادم ⁨L4⁩ بسعة ⁨24 GB⁩ بأصغر تكوين (⁨4 vCPU⁩ و⁨48 GB⁩ ذاكرة) بسعر ⁨₩1,447⁩ في الساعة، دون ضريبة القيمة المضافة؛ ويُفوتَر القرص الأساسي بشكل منفصل، وتكلّف التكوينات الأكبر أكثر.',
          'لم يُقرأ: أعادت صفحتا أسعار ⁨UpCloud⁩ و⁨Vultr⁩ خطأ وصول في 23 ديسمبر 2026؛ راجع [مقارنة ⁨Vultr⁩ و⁨DigitalOcean⁩ و⁨UpCloud⁩](/ar/power-local-llm/vultr-digitalocean-upcloud-gpu-cloud).',
        ],
      },
      methodology: {
        id: 'methodology',
        title: 'كيف أُعدّت هذه الصفحة',
        content: '**لم تستأجر ⁨PromptQuorum⁩ أيًّا من هذه الخدمات ولم تقِسها.** تستند هذه الصفحة إلى صفحات المزوّدين ووثائقهم التي قُرئت في 23 ديسمبر 2026.',
        items: [
          '**ما يذكره المزوّد:** الأسعار والفوترة وشروط التخزين من صفحات الأسعار والوثائق لدى ⁨Runpod⁩ و⁨Lambda⁩ و⁨DigitalOcean⁩ و⁨Vast.ai⁩ و⁨Hetzner⁩ و⁨Cherry Servers⁩ و⁨Sakura Internet⁩ و⁨NAVER Cloud⁩ (الروابط في الأقسام أعلاه).',
          '**مصادر خارجية أو بيانات الأسواق:** لقطة ⁨aliteq⁩ لـ ⁨Vast.ai⁩ وحجم الملف على ⁨Hugging Face⁩ وإعلانات ⁨Clore.ai⁩ كما جمعتها مراجعة ⁨Clore.ai⁩. لم تتحقق ⁨PromptQuorum⁩ منها.',
          '**لم يُتحقق منه:** العروض الحية لكل وحدة ⁨GPU⁩ على ⁨Vast.ai⁩ وأسعار ⁨UpCloud⁩ و⁨Vultr⁩ (خطأ وصول في 23 ديسمبر 2026)، وكذلك مدة التشغيل المتواصل لأي مزوّد وسرعته وتوافر خدماته.',
          '**حساب:** الأرقام الشهرية ولكل مهمة ونقطة التعادل حسابات من الأسعار المذكورة وساعات مفترضة.',
          '**الأسعار تتغير:** يعدّل المزوّدون أسعارهم؛ تحقق من صفحاتهم قبل الاستئجار.',
        ],
      },
      snippets: {
        id: 'snippets',
        title: 'الملخص',
        snippetBlocks: [
          { type: 'one-sentence', text: 'تعرض ⁨Runpod⁩ بطاقة ⁨RTX 4090⁩ بسعر ⁨$0.89⁩ في الساعة و⁨A100 80 GB⁩ بسعر ⁨$2.09-2.19⁩ و⁨H100⁩ بسعر ⁨$2.89-4.39⁩، وتعرض ⁨Lambda⁩ بطاقة ⁨H100⁩ بسعر ⁨$3.79-4.89⁩ (قُرئت الصفحتان في 23 ديسمبر 2026).' },
          { type: 'plain-terms', text: 'تُفوتَر ⁨GPU⁩ السحابية بالثانية أو الدقيقة أو الساعة، ويعتمد السعر على البطاقة والمزوّد وعلى كون المضيف سحابة مُدارة أو سوقًا. قارن التخزين ونقل البيانات إلى جانب السعر بالساعة، وتحقق من صفحة المزوّد قبل الحجز.' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'إجابات سريعة عن أسعار ⁨GPU⁩ السحابية',
        faqs: [
          {
            q: 'كم يكلّف استئجار ⁨GPU⁩ بالساعة؟',
            a: 'وفق صفحة أسعار ⁨Runpod⁩ (قُرئت في 23 ديسمبر 2026)، تتراوح الحاويات من ⁨$0.27⁩ في الساعة لـ ⁨RTX A5000⁩ و⁨$0.89⁩ لـ ⁨RTX 4090⁩ إلى ⁨$2.09-2.19⁩ لـ ⁨A100 80 GB⁩ و⁨$2.89-4.39⁩ لـ ⁨H100⁩. وتعرض ⁨Lambda⁩ بطاقة ⁨H100⁩ بسعر ⁨$3.79-4.89⁩. أما أسعار الأسواق في ⁨Vast.ai⁩ و⁨Clore.ai⁩ فيحددها المضيفون وتتغير.',
          },
          {
            q: 'ما أقل سعر بالساعة لوحدة ⁨GPU⁩ سحابية؟',
            a: 'من بين الأسعار الثابتة المعلنة التي قُرئت، تُعدّ ⁨RTX A5000⁩ لدى ⁨Runpod⁩ بسعر ⁨$0.27⁩ في الساعة أقل حاوية بسعة ⁨24 GB⁩ سعرًا. وقد تكون إعلانات الأسواق أقل: تذكر مراجعة ⁨Clore.ai⁩ أن أدنى إعلان لـ ⁨RTX 3090⁩ بسعر ⁨$0.06⁩، لكن الإعلانات قد تكون مؤجّرة بالفعل وتختلف باختلاف المضيف، فتحقق من العرض الحي.',
          },
          {
            q: 'كم تكلّف ⁨H100⁩ في الساعة؟',
            a: 'تعرض ⁨Runpod⁩ بطاقة ⁨H100 PCIe⁩ بسعر ⁨$2.89⁩ في الساعة و⁨NVL⁩ بسعر ⁨$3.19⁩ و⁨SXM⁩ بسعر ⁨$4.39⁩؛ وتعرض ⁨Lambda $3.79⁩ لـ ⁨PCIe⁩ و⁨$4.59-4.89⁩ لكل وحدة ⁨GPU⁩ في مثيلات ⁨SXM⁩؛ وتعرض ⁨DigitalOcean⁩ بطاقة ⁨HGX H100⁩ بسعر ⁨$4.41⁩ لكل وحدة ⁨GPU⁩ (قُرئت كلها في 23 ديسمبر 2026). تغيّر النسخة وحجم المثيل السعر، فقارن النسخة نفسها.',
          },
          {
            q: 'هل ما زالت ⁨Runpod⁩ تعرض أسعار ⁨Community Cloud⁩؟',
            a: 'ليس في صفحة الأسعار التي قُرئت في 23 ديسمبر 2026، فهي لا تعرض أسعار ⁨Community Cloud⁩. وتذكر [وثائق](https://docs.runpod.io/pods/choose-a-pod) ⁨Runpod⁩ أنها لم تعد تقبل مضيفين جددًا في ⁨Community Cloud⁩ وأن الموارد القائمة تبقى متاحة. قد تكون أسعار ⁨Community⁩ المذكورة في صفحات أقدم قديمة.',
          },
          {
            q: 'متى يكون استئجار ⁨GPU⁩ سحابية أرخص من شرائها؟',
            a: 'اقسم سعر الشراء على السعر بالساعة لتحصل على ساعات التعادل، دون احتساب الكهرباء وقيمة إعادة البيع والتخزين. شراء افتراضي بسعر ⁨$1,000⁩ يعادل نحو 1,124 ساعة بسعر ⁨$0.89⁩ في الساعة أو 478 ساعة بسعر ⁨$2.09⁩. يناسب الاستئجار الأعمال القصيرة أو المتقطعة، ويناسب الشراء الاستخدام اليومي المتواصل. راجع [تكلفة ⁨LLM⁩ المحلي مقابل ⁨GPU⁩ السحابية](/ar/local-llms/local-llm-vs-cloud-gpu-cost).',
          },
          {
            q: 'لماذا تختلف تكلفة وحدة ⁨GPU⁩ نفسها بين المزوّدين؟',
            a: 'تختلف النسخة (⁨PCIe⁩ أو ⁨SXM⁩ أو ⁨NVL⁩) وحجم المثيل ووحدة الفوترة والمنطقة ونوع المزوّد. تنشر ⁨Runpod⁩ و⁨Lambda⁩ أسعارًا معلنة؛ أما ⁨Vast.ai⁩ و⁨Clore.ai⁩ فسوقان يحدد فيهما المضيفون الأسعار وتتفاوت الموثوقية. قارن المتماثل بالمتماثل، لكل وحدة ⁨GPU⁩ في الساعة.',
          },
          {
            q: 'هل تشمل الأسعار المعلنة التخزين وعرض النطاق؟',
            a: 'ليس بالضرورة. تفوتر ⁨Runpod⁩ قرص الحجم بسعر ⁨$0.10⁩ لكل ⁨GB⁩ شهريًا أثناء التشغيل و⁨$0.20⁩ أثناء الإيقاف، وتذكر أنه لا رسوم على دخول البيانات أو خروجها؛ وتفوتر ⁨Vast.ai⁩ التخزين ما دام المثيل موجودًا حتى لو كان متوقفًا، وعرض النطاق بالبايت بسعر خاص بالمضيف (وثائق المزوّدين، قُرئت في 23 ديسمبر 2026).',
          },
          {
            q: 'كيف أقارن المزوّدين لحمل العمل الخاص بي؟',
            a: 'احسب ⁨VRAM⁩ التي يحتاجها النموذج (ملف ⁨Llama 3.3 70B⁩ بصيغة ⁨Q4_K_M⁩ حجمه نحو ⁨42.5 GB⁩ وفق [⁨Hugging Face⁩](https://huggingface.co/bartowski/Llama-3.3-70B-Instruct-GGUF))، واختر النسخة نفسها من ⁨GPU⁩ لدى كل مزوّد، واضرب السعر في ساعاتك، ثم أضف التخزين ونقل البيانات. تحقق من مزوّد بسعر ثابت وسوق واحد على الأقل قبل الحجز.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'قراءات ذات صلة',
        items: [
          '[مقارنة أسعار ⁨Runpod⁩ و⁨Vast.ai⁩](/ar/prompt-bites/runpod-vs-vastai-pricing) — أسعار معلنة ثابتة مقابل عروض الأسواق',
          '[أرخص الطرق لتشغيل نموذج ⁨70B⁩ محليًا](/ar/prompt-bites/cheapest-way-to-run-70b-model-locally) — السعر مقابل السرعة، وساعات الاستئجار المعادلة لكل سعر شراء',
          '[أفضل ⁨GPU⁩ بأقل من 600 دولار لنماذج ⁨LLM⁩ المحلية](/ar/prompt-bites/best-gpu-under-600-local-llm) — سياق لقرار الشراء أو الاستئجار',
          '[دليل شراء ⁨GPU⁩ لنماذج ⁨LLM⁩ المحلية 2026](/ar/power-local-llm/best-gpu-buying-guide-local-llm-2026) — نظرة عامة على شراء العتاد',
          '[تكلفة ⁨LLM⁩ المحلي مقابل ⁨GPU⁩ السحابية](/ar/local-llms/local-llm-vs-cloud-gpu-cost) — ساعات التعادل والتكلفة لكل ⁨token⁩',
          '[⁨GPU⁩ السحابية في الاتحاد الأوروبي و⁨GDPR⁩: ⁨Hetzner⁩ مقابل ⁨Scaleway⁩ مقابل ⁨OVHcloud⁩](/ar/local-llms/eu-cloud-gpu-gdpr-2026) — موقع البيانات ومزوّدو الاتحاد الأوروبي',
          'المزوّدون بالتفصيل: [مقارنة مزوّدي ⁨GPU⁩ السحابية](/ar/power-local-llm/best-cloud-gpu-providers) و[مراجعة ⁨Runpod⁩](/ar/power-local-llm/runpod-review) و[مراجعة ⁨Vast.ai⁩](/ar/power-local-llm/vast-ai-review) و[مراجعة ⁨Clore.ai⁩](/ar/power-local-llm/clore-ai-review) و[مراجعة ⁨Novita AI⁩](/ar/power-local-llm/novita-ai-review) و[مقارنة ⁨Vultr⁩ و⁨DigitalOcean⁩ و⁨UpCloud⁩](/ar/power-local-llm/vultr-digitalocean-upcloud-gpu-cloud)',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/cloud-gpu-cost-per-hour-overview-hero-ko.webp',
    title: '2026년 클라우드 GPU 시간당 비용은 얼마입니까?',
    seoTitle: '클라우드 GPU 시간당 가격 2026 | Prompt Bites',
    metaDescription: 'Runpod는 RTX 4090을 시간당 $0.89, A100 80 GB를 $2.09-2.19, H100을 $2.89-4.39로 게시합니다. 2026-12-23에 읽었습니다.',
    twitterDescription: '각 사 가격 페이지로 본 클라우드 GPU 시간당 가격: Runpod, Lambda, DigitalOcean, 마켓플레이스 등록 가격. 2026-12-23에 읽었습니다.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    last_full_refresh: '2026-12-23',
    next_seo_review_due: '2027-04-01',
    last_seo_review: '2026-12-23',
    current_models_mentioned: [],
    current_hardware_mentioned: ['RTX 4090', 'RTX 5090', 'RTX 3090', 'RTX A5000', 'A100 80 GB', 'H100'],
    educationalLevel: 'Intermediate',
    audience: 'LLM 워크로드용 클라우드 GPU 가격을 비교하는 개발자',
    affiliateDisclosure: true,
    affiliatePage: true,
    parentArticle: '/power-local-llm/best-gpu-buying-guide-local-llm-2026',
    siblingBites: ['runpod-vs-vastai-pricing', 'best-gpu-under-600-local-llm'],
    is_living_page: false,
    readTime: '7분 읽기',
    leadAnswerBlock:
      'Runpod 가격 페이지는 RTX 4090을 시간당 $0.89, A100 80 GB를 $2.09-2.19, H100을 $2.89-4.39로 게시하고 Lambda는 H100을 $3.79-4.89로 게시합니다. 두 페이지 모두 2026년 12월 23일에 읽었습니다. 마켓플레이스 가격은 호스트가 정합니다.',
    toc: [
      { label: '빠른 답변', anchor: '#best-pick' },
      { label: '카드별 시간당 가격', anchor: '#comparison' },
      { label: '마켓플레이스 가격', anchor: '#marketplace' },
      { label: '가격이 낮은 카드', anchor: '#cheapest' },
      { label: '시간당 가격에 포함되지 않는 것', anchor: '#beyond-hourly' },
      { label: '작업별·월별 비용', anchor: '#monthly-cost' },
      { label: '한국·일본·유럽 사업자', anchor: '#regional' },
      { label: '이 페이지를 만든 방법', anchor: '#methodology' },
      { label: 'FAQ', anchor: '#faq' },
      { label: '관련 글', anchor: '#related' },
    ],
    intro:
      '2026년 클라우드 GPU 가격은 카드, 변형(PCIe, SXM, NVL), 사업자, 그리고 호스트가 관리형 클라우드인지 마켓플레이스인지에 따라 달라집니다. 이 페이지는 Runpod, Lambda 등이 각자의 페이지에 게시한 시간당 가격과 그 가격에 포함되지 않는 항목을 정리합니다. 모든 수치는 2026년 12월 23일에 읽은 것이며, PromptQuorum은 이 서비스들을 임대하거나 측정하지 않았습니다.',
    quickAnswerTop: {
      ko: {
        question: '2026년 클라우드 GPU 시간당 비용은 얼마입니까?',
        answer: 'Runpod 가격 페이지는 RTX 4090을 시간당 $0.89, A100 80 GB를 $2.09-2.19, H100을 $2.89-4.39로 게시하고 Lambda는 H100을 $3.79-4.89로 게시합니다(두 페이지 모두 2026년 12월 23일에 읽음). 마켓플레이스 가격은 호스트마다 다릅니다.',
        bullets: [
          'Runpod는 가격 페이지에 Community Cloud 가격을 게시하지 않으며, 문서에서 신규 Community Cloud 호스트를 더 이상 받지 않는다고 밝힙니다.',
          'Lambda는 H100을 시간당 $3.79(PCIe)에서 $4.89(SXM, GPU 1개)까지 게시하며 RTX 4090과 RTX 5090은 게시하지 않습니다.',
          '읽은 스냅숏에서 Vast.ai, Clore.ai 같은 마켓플레이스는 호스트가 정한 더 낮은 희망 가격을 보여 주며 분 단위로 바뀌므로 실시간 등록 내용을 확인하십시오.',
        ],
        updatedDate: '2026-12-23',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Runpod 가격 페이지는 RTX 4090을 시간당 $0.89, A100 80 GB를 $2.09-2.19, H100을 $2.89-4.39로 게시하고 Lambda는 H100을 $3.79-4.89로 게시합니다(두 페이지 모두 2026년 12월 23일에 읽음).',
          'Runpod 가격 페이지에는 Community Cloud 가격이 없고 문서에서 신규 Community Cloud 호스트를 받지 않는다고 밝히므로, 오래된 페이지에 인용된 Community 가격은 현재와 다를 수 있습니다.',
          '읽은 스냅숏에서 마켓플레이스의 희망 가격은 더 낮지만 호스트가 정합니다. aliteq는 일반적인 Vast.ai RTX 4090을 시간당 $0.45(2026년 12월 18일), Clore.ai 리뷰는 임대되지 않은 RTX 4090의 중앙값을 $0.42(2026년 12월 23일)로 제시합니다.',
          '시간당 가격이 청구액 전부는 아닙니다. 스토리지, 중지된 인스턴스, 데이터 전송은 사업자마다 다른 규칙으로 청구됩니다.',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: '빠른 답변: 모델에 맞는 카드 고르기',
        content: [
          '<strong>카드는 모델이 필요로 하는 VRAM이 정하고, 시간당 가격은 그다음입니다.</strong> PromptQuorum의 평가로는 13B 모델을 돌리려고 H100을 빌리면 작업이 쓰지 않는 메모리 값까지 내게 됩니다.',
          '7B-13B 추론에는 RTX 4090 같은 24 GB 카드(Runpod에서 시간당 $0.89, 2026년 12월 23일에 읽음)나 마켓플레이스 호스트가 흔한 출발점입니다. Llama 3.3 70B Q4_K_M 파일은 약 42.5 GB입니다([Hugging Face의 bartowski](https://huggingface.co/bartowski/Llama-3.3-70B-Instruct-GGUF)). PromptQuorum의 평가로는 컨텍스트 캐시를 더하면 48 GB 카드(Runpod RTX A6000, 시간당 $0.69)는 여유가 적고, 80 GB 카드(A100 PCIe, 시간당 $2.09)는 여유가 있습니다.',
          '학습이나 지연 시간에 민감한 서비스에서 H100은 시간당 $2.89(Runpod PCIe)에서 $4.89(Lambda, GPU 1개 SXM)입니다. 그만한 값어치가 있는지는 게시 가격이 아니라 직접 측정한 처리량에 달려 있습니다.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.runpod.io',
            productName: 'Runpod cloud GPUs',
            productCategory: 'cloud-gpu',
            label: 'Runpod 현재 GPU 가격 확인',
          },
          {
            url: 'https://www.vast.ai',
            productName: 'Vast.ai marketplace',
            productCategory: 'cloud-gpu',
            label: 'Vast.ai 현재 GPU 가격 확인',
          },
          {
            url: 'https://lambdalabs.com',
            productName: 'Lambda Labs cloud GPUs',
            productCategory: 'cloud-gpu',
            label: 'Lambda Labs 현재 GPU 가격 확인',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: '카드별 시간당 가격',
        content: [
          '<strong>아래는 GPU 1개당 시간당 게시 가격입니다.</strong> [Runpod 가격 페이지](https://www.runpod.io/pricing)(2026년 12월 15일자)와 [Lambda 가격 페이지](https://lambda.com/pricing)에서 2026년 12월 23일에 읽었습니다. Runpod는 Secure Cloud 온디맨드 포드를 게시하고, Lambda는 A100 80 GB를 GPU 8개 인스턴스로만 게시합니다. 사업자가 PCIe와 SXM을 모두 게시하는 경우 범위는 두 변형을 포함합니다.',
          'Runpod는 H100 NVL도 시간당 $3.19로 게시합니다. 이는 94 GB 변형이어서 H100 범위에 포함하지 않았습니다. Vast.ai와 Clore.ai는 호스트가 가격을 정하므로 다음 섹션에서 다룹니다.',
        ],
        columns: ['GPU', 'VRAM', 'Runpod 게시 가격', 'Lambda 게시 가격'],
        rows: [
          {
            'GPU': 'RTX 4090',
            'VRAM': '24 GB',
            'Runpod 게시 가격': '$0.89/시간',
            'Lambda 게시 가격': '게시 없음',
          },
          {
            'GPU': 'RTX 5090',
            'VRAM': '32 GB',
            'Runpod 게시 가격': '$1.39/시간',
            'Lambda 게시 가격': '게시 없음',
          },
          {
            'GPU': 'A100 80 GB',
            'VRAM': '80 GB',
            'Runpod 게시 가격': '$2.09-2.19/시간',
            'Lambda 게시 가격': '$3.19/시간(GPU 8개)',
          },
          {
            'GPU': 'H100',
            'VRAM': '80 GB',
            'Runpod 게시 가격': '$2.89-4.39/시간',
            'Lambda 게시 가격': '$3.79-4.89/시간',
          },
        ],
      },
      marketplace: {
        id: 'marketplace',
        title: '마켓플레이스 가격: Vast.ai와 Clore.ai',
        content: [
          '<strong>마켓플레이스 가격은 호스트가 정하고 수급에 따라 움직이므로 하나의 게시 가격이 없습니다.</strong> [Vast.ai CLI 페이지](https://vast.ai/developers/cli)는 GPU를 "시간당 $0.14(스팟), $0.50(온디맨드)부터"라고 안내하지만, 이는 특정 카드와 연결된 하한이 아닙니다. 가격 페이지에는 GPU별 가격이 없습니다(2026년 12월 23일에 읽음).',
          '표는 직접 비교할 수 없는 두 출처를 섞었습니다. Vast.ai 열은 [aliteq](https://aliteq.com/vast-ai-review)가 공개한 2026년 12월 18일 시간별 피드의 일반적인(중앙값) 온디맨드 가격입니다. aliteq는 Vast.ai 추천 페이지를 운영하며, PromptQuorum은 이 수치를 검증하지 않았습니다. Clore.ai 열은 공개 마켓플레이스 API의 등록 내용을 [Clore.ai 리뷰](/ko/power-local-llm/clore-ai-review)가 표로 정리한 것입니다(2026년 12월 23일에 읽음). "최저"에는 이미 임대 중인 등록이 포함될 수 있으며, 이 리뷰에는 임대되지 않은 A100 80 GB PCIe 등록이 없습니다.',
        ],
        columns: ['GPU', 'Vast.ai 일반(aliteq)', 'Clore.ai 최저', 'Clore.ai 중앙값(여유)'],
        rows: [
          {
            'GPU': 'RTX 3090',
            'Vast.ai 일반(aliteq)': '$0.22/시간',
            'Clore.ai 최저': '$0.06/시간',
            'Clore.ai 중앙값(여유)': '$0.18/시간',
          },
          {
            'GPU': 'RTX 4090',
            'Vast.ai 일반(aliteq)': '$0.45/시간',
            'Clore.ai 최저': '$0.17/시간',
            'Clore.ai 중앙값(여유)': '$0.42/시간',
          },
          {
            'GPU': 'RTX 5090',
            'Vast.ai 일반(aliteq)': '$0.64/시간',
            'Clore.ai 최저': '$0.24/시간',
            'Clore.ai 중앙값(여유)': '$0.62/시간',
          },
          {
            'GPU': 'A100 80 GB',
            'Vast.ai 일반(aliteq)': '$1.14/시간(SXM4)',
            'Clore.ai 최저': '$0.23/시간(PCIe)',
            'Clore.ai 중앙값(여유)': '여유 없음',
          },
          {
            'GPU': 'H100',
            'Vast.ai 일반(aliteq)': '$3.34/시간(SXM)',
            'Clore.ai 최저': '$1.25/시간(NVL)',
            'Clore.ai 중앙값(여유)': '$1.27/시간(NVL)',
          },
        ],
        items: [
          '각 서비스의 자세한 내용은 [Vast.ai 리뷰](/ko/power-local-llm/vast-ai-review), [Clore.ai 리뷰](/ko/power-local-llm/clore-ai-review), [Runpod와 Vast.ai 가격 비교](/ko/prompt-bites/runpod-vs-vastai-pricing)를 참고하십시오.',
        ],
      },
      cheapest: {
        id: 'cheapest',
        title: '시간당 가격이 낮은 카드',
        content: [
          '<strong>읽은 Runpod 포드 가격 중 24 GB 카드에서 가장 낮은 것은 RTX A5000의 시간당 $0.27입니다.</strong> 오래되고 작은 카드는 A100이나 H100보다 시간당 가격이 낮으며, 대규모 학습이 아니라 소형 모델 추론과 테스트에 적합합니다. 표에는 같은 카드에 대해 PromptQuorum이 읽은 다른 사업자의 게시 가격을 함께 실었습니다.',
        ],
        columns: ['GPU', 'VRAM', 'Runpod 게시 가격', 'Lambda / DigitalOcean'],
        rows: [
          {
            'GPU': 'RTX A5000',
            'VRAM': '24 GB',
            'Runpod 게시 가격': '$0.27/시간',
            'Lambda / DigitalOcean': '게시 없음',
          },
          {
            'GPU': 'RTX 3090',
            'VRAM': '24 GB',
            'Runpod 게시 가격': '$0.50/시간',
            'Lambda / DigitalOcean': '게시 없음',
          },
          {
            'GPU': 'L4',
            'VRAM': '24 GB',
            'Runpod 게시 가격': '$0.69/시간',
            'Lambda / DigitalOcean': '게시 없음',
          },
          {
            'GPU': 'RTX A6000',
            'VRAM': '48 GB',
            'Runpod 게시 가격': '$0.69/시간',
            'Lambda / DigitalOcean': 'Lambda $1.09/시간',
          },
          {
            'GPU': 'L40S',
            'VRAM': '48 GB',
            'Runpod 게시 가격': '$1.09/시간',
            'Lambda / DigitalOcean': 'DigitalOcean $1.57/시간',
          },
          {
            'GPU': 'A10',
            'VRAM': '24 GB',
            'Runpod 게시 가격': '게시 없음',
            'Lambda / DigitalOcean': 'Lambda $1.29/시간',
          },
          {
            'GPU': 'RTX 4000 Ada',
            'VRAM': '20 GB',
            'Runpod 게시 가격': '게시 없음',
            'Lambda / DigitalOcean': 'DigitalOcean $0.76/시간',
          },
        ],
        items: [
          '구매 대신 임대를 고려한다면 [클라우드 GPU 사업자 비교](/ko/power-local-llm/best-cloud-gpu-providers), [Clore.ai 리뷰](/ko/power-local-llm/clore-ai-review), [Novita AI 리뷰](/ko/power-local-llm/novita-ai-review), [Vultr·DigitalOcean·UpCloud GPU 비교](/ko/power-local-llm/vultr-digitalocean-upcloud-gpu-cloud)를 참고하십시오.',
          'DigitalOcean 가격은 [GPU Droplets](https://www.digitalocean.com/pricing/gpu-droplets)의 GPU 1개당 가격입니다(HGX H100 시간당 $4.41, 2026년 12월 23일에 읽음).',
        ],
      },
      beyondHourly: {
        id: 'beyond-hourly',
        title: '시간당 가격에 포함되지 않는 것',
        content: [
          '<strong>게시 가격은 인스턴스가 실행되는 동안의 GPU 비용입니다. 스토리지, 중지된 인스턴스, 데이터 전송은 사업자별 규칙을 따릅니다.</strong> 두 가격을 비교하기 전에 이 표를 확인하십시오. 출처는 [Runpod 문서](https://docs.runpod.io/pods/pricing), [Lambda 청구 문서](https://docs.lambda.com/platform/billing/), [DigitalOcean GPU Droplets](https://www.digitalocean.com/products/gpu-droplets), [Vast.ai 청구 문서](https://docs.vast.ai/guides/reference/billing)이며 2026년 12월 23일에 읽었습니다.',
        ],
        columns: ['사업자', '청구 단위', '스토리지와 중지 시', '데이터 전송'],
        rows: [
          {
            '사업자': 'Runpod',
            '청구 단위': '초 단위',
            '스토리지와 중지 시': '볼륨 디스크 $0.10/GB·월, 중지 시 $0.20',
            '데이터 전송': '수신·송신 요금 없음',
          },
          {
            '사업자': 'Lambda',
            '청구 단위': '분 단위',
            '스토리지와 중지 시': '파일시스템은 GiB·월 단위 청구',
            '데이터 전송': '문서상 수신·송신 요금 없음',
          },
          {
            '사업자': 'DigitalOcean',
            '청구 단위': '초 단위, 최소 5분',
            '스토리지와 중지 시': '전원을 끈 Droplet도 청구',
            '데이터 전송': '읽지 않음',
          },
          {
            '사업자': 'Vast.ai',
            '청구 단위': '초 단위',
            '스토리지와 중지 시': '인스턴스가 존재하는 동안 청구',
            '데이터 전송': '바이트 단위, 호스트마다 다름',
          },
        ],
        items: [
          'Runpod: 포드를 배포하려면 최소 1시간 분량의 크레딧이 필요하고, 잔액이 $0이 되면 포드가 중지되며, 네트워크 볼륨이 없는 포드는 삭제됩니다. 가격 페이지의 네트워크 볼륨은 $0.09/GB·월입니다.',
          '짧은 작업에서는 청구 단위의 올림이 중요합니다. 시간당 $0.89를 초 단위로 청구하면 20분 실행은 약 $0.30이고(계산), 시간 단위 청구라면 1시간이 청구됩니다.',
          'Lambda 청구 문서는 파일시스템 항목에서 "you are not charged for ingress or egress"라고 밝힙니다. 이것이 무엇을 포함하는지는 PromptQuorum이 확인하지 않았습니다.',
          '서버리스와 클러스터 제품은 별도 가격입니다. Runpod는 A100 Serverless를 시간당 $2.99, H100 SXM 클러스터를 GPU당 시간당 $5.27로 게시합니다.',
        ],
      },
      monthlyCost: {
        id: 'monthly-cost',
        title: '작업별·월별 비용',
        content: [
          '<strong>시간당 가격은 시간 수를 곱해야 예산이 됩니다.</strong> 표는 위의 Runpod 게시 가격으로 계산한 값이며 견적이 아닙니다. 240시간은 하루 8시간씩 30일로 가정한 값이고, 730시간은 한 달 내내 켜 둔 경우입니다.',
        ],
        columns: ['GPU(Runpod 게시 가격)', '가격', '240시간', '730시간'],
        rows: [
          {
            'GPU(Runpod 게시 가격)': 'RTX 4090',
            '가격': '$0.89/시간',
            '240시간': '$213.60',
            '730시간': '$649.70',
          },
          {
            'GPU(Runpod 게시 가격)': 'A100 PCIe 80 GB',
            '가격': '$2.09/시간',
            '240시간': '$501.60',
            '730시간': '$1,525.70',
          },
          {
            'GPU(Runpod 게시 가격)': 'H100 SXM',
            '가격': '$4.39/시간',
            '240시간': '$1,053.60',
            '730시간': '$3,204.70',
          },
        ],
        items: [
          '작업별: A100 PCIe에서 20시간 파인튜닝을 시간당 $2.09로 돌리면 스토리지를 제외하고 $41.80입니다(계산).',
          '구매할지 임대할지: 구매 가격을 시간당 가격으로 나눕니다. 가상의 $1,000 구매는 시간당 $0.89에서 약 1,124시간에 해당하며, 전기료, 재판매 가치, 스토리지는 제외한 값입니다. [로컬 LLM과 클라우드 GPU 비용 비교](/ko/local-llms/local-llm-vs-cloud-gpu-cost)를 참고하십시오.',
        ],
      },
      regional: {
        id: 'regional',
        title: '한국·일본·유럽: 현지 통화로 청구하는 사업자',
        content: [
          '<strong>미국 밖의 사업자는 현지 통화로 청구하고 데이터센터 위치를 밝히는 경우가 많습니다.</strong> 아래 수치는 각 사업자의 페이지에서 2026년 12월 23일에 읽은 것이며, 부가가치세 처리는 페이지에 명시된 경우에만 적었습니다. 데이터를 특정 지역에 두어야 한다면 위치 판단은 본인의 법률 자문 사항입니다. [EU GDPR 클라우드 GPU: Hetzner·Scaleway·OVHcloud 비교](/ko/local-llms/eu-cloud-gpu-gdpr-2026)도 참고하십시오(법률 자문이 아닙니다).',
        ],
        items: [
          '한국: [NAVER Cloud](https://www.ncloud.com/product/compute/gpuServer)는 최소 사양인 L40S 48 GB 서버(vCPU 16개, 메모리 96 GB)를 시간당 4,309원, 최소 사양인 L4 24 GB 서버(vCPU 4개, 메모리 48 GB)를 시간당 1,447원으로 게시합니다(부가가치세 별도). 기본 디스크는 별도 청구되며 더 큰 사양은 가격이 더 높습니다.',
          '일본: [Sakura Internet(さくらインターネット)](https://ai.sakura.ad.jp/gpu/)은 高火力DOK를 초당 0.016엔(시간당 57.6엔)부터, 초 단위 청구로 게시하며 V100과 H100 모델이 있습니다. 高火力VRT는 시간당 481엔부터이며 시간 단위로 청구합니다. 두 가격 모두 세금 포함입니다.',
          '독일: [Hetzner GEX45](https://www.hetzner.com/dedicated-rootserver/gex45/)는 RTX PRO 4000 Blackwell SFF(24 GB)를 탑재한 전용 서버로, 월 €214.00 또는 시간당 €0.3429(모두 부가가치세 별도)이며 일회성 설치비 €209가 별도입니다.',
          '유럽: [Cherry Servers](https://www.cherryservers.com/dedicated-gpu-servers)는 A100 80 GB를 시간당 €2.019부터, A40을 €0.685부터, A10을 €0.443부터 게시하며 모두 "Join waiting list"(대기 명단)로 표시되어 있습니다. 페이지에 부가가치세 처리는 적혀 있지 않습니다.',
          '읽지 못함: UpCloud와 Vultr 가격 페이지는 2026년 12월 23일에 접근 오류가 났습니다. [Vultr·DigitalOcean·UpCloud GPU 비교](/ko/power-local-llm/vultr-digitalocean-upcloud-gpu-cloud)를 참고하십시오.',
        ],
      },
      methodology: {
        id: 'methodology',
        title: '이 페이지를 만든 방법',
        content: '**PromptQuorum은 이 서비스들을 임대하거나 측정하지 않았습니다.** 이 페이지는 2026년 12월 23일에 읽은 사업자 페이지와 문서를 바탕으로 합니다.',
        items: [
          '**사업자가 밝힌 내용:** Runpod, Lambda, DigitalOcean, Vast.ai, Hetzner, Cherry Servers, Sakura Internet, NAVER Cloud의 가격, 청구, 스토리지 조건은 각 사의 가격 페이지와 문서에서 가져왔습니다(링크는 위 각 섹션).',
          '**제3자 또는 마켓플레이스 데이터:** aliteq의 Vast.ai 스냅숏, Hugging Face의 파일 크기, Clore.ai 리뷰가 표로 정리한 Clore.ai 등록 내용입니다. PromptQuorum은 검증하지 않았습니다.',
          '**검증하지 않은 것:** Vast.ai의 GPU별 실시간 제안, UpCloud와 Vultr 가격(2026년 12월 23일 접근 오류), 각 사업자의 가동 시간, 속도, 이용 가능성.',
          '**계산:** 월별, 작업별, 손익분기 수치는 게시된 가격과 가정한 시간으로 계산한 값입니다.',
          '**가격은 바뀝니다:** 사업자는 가격을 조정하므로 임대 전에 각 사의 페이지를 확인하십시오.',
        ],
      },
      snippets: {
        id: 'snippets',
        title: '요약',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Runpod는 RTX 4090을 시간당 $0.89, A100 80 GB를 $2.09-2.19, H100을 $2.89-4.39로 게시하고 Lambda는 H100을 $3.79-4.89로 게시합니다(두 페이지 모두 2026년 12월 23일에 읽음).' },
          { type: 'plain-terms', text: '클라우드 GPU는 초, 분 또는 시간 단위로 청구되며, 가격은 카드, 사업자, 호스트가 관리형 클라우드인지 마켓플레이스인지에 따라 달라집니다. 시간당 가격 외에 스토리지와 데이터 전송 조건도 비교하고, 예약 전에 사업자 페이지를 확인하십시오.' },
        ],
      },
      faq: {
        id: 'faq',
        title: '클라우드 GPU 가격 빠른 답변',
        faqs: [
          {
            q: 'GPU를 시간 단위로 임대하면 얼마입니까?',
            a: 'Runpod 가격 페이지(2026년 12월 23일에 읽음)에서 포드는 RTX A5000 시간당 $0.27, RTX 4090 $0.89에서 A100 80 GB $2.09-2.19, H100 $2.89-4.39까지입니다. Lambda는 H100을 $3.79-4.89로 게시합니다. Vast.ai와 Clore.ai의 마켓플레이스 가격은 호스트가 정하므로 변동됩니다.',
          },
          {
            q: '클라우드 GPU의 시간당 최저 가격은 얼마입니까?',
            a: '읽은 고정 게시 가격 중 24 GB 포드에서 가장 낮은 것은 Runpod의 RTX A5000, 시간당 $0.27입니다. 마켓플레이스 등록은 더 낮을 수 있으며, Clore.ai 리뷰는 RTX 3090 최저 등록을 시간당 $0.06으로 제시합니다. 다만 이미 임대 중일 수 있고 호스트마다 다르므로 실시간 제안을 확인하십시오.',
          },
          {
            q: 'H100은 시간당 얼마입니까?',
            a: 'Runpod는 H100 PCIe를 시간당 $2.89, NVL을 $3.19, SXM을 $4.39로 게시합니다. Lambda는 PCIe를 $3.79, SXM 인스턴스를 GPU당 $4.59-4.89로, DigitalOcean은 HGX H100을 GPU당 $4.41로 게시합니다(모두 2026년 12월 23일에 읽음). 변형과 인스턴스 크기에 따라 가격이 달라지므로 같은 변형끼리 비교하십시오.',
          },
          {
            q: 'Runpod는 아직 Community Cloud 가격을 게시합니까?',
            a: '2026년 12월 23일에 읽은 가격 페이지에는 Community Cloud 가격이 없습니다. Runpod [문서](https://docs.runpod.io/pods/choose-a-pod)는 Community Cloud 신규 호스트를 더 이상 받지 않으며 기존 리소스는 계속 이용할 수 있다고 밝힙니다. 오래된 페이지에 인용된 Community 가격은 현재와 다를 수 있습니다.',
          },
          {
            q: '클라우드 GPU 임대가 구매보다 저렴한 때는 언제입니까?',
            a: '구매 가격을 시간당 가격으로 나누면 손익분기 시간이 나옵니다(전기료, 재판매 가치, 스토리지 제외). 가상의 $1,000 구매는 시간당 $0.89에서 약 1,124시간, $2.09에서 약 478시간에 해당합니다. 임대는 짧거나 간헐적인 작업에, 구매는 매일 꾸준한 사용에 맞습니다. [로컬 LLM과 클라우드 GPU 비용 비교](/ko/local-llms/local-llm-vs-cloud-gpu-cost)를 참고하십시오.',
          },
          {
            q: '같은 GPU인데 사업자마다 가격이 다른 이유는 무엇입니까?',
            a: '변형(PCIe, SXM, NVL), 인스턴스 크기, 청구 단위, 지역, 사업자 유형이 다르기 때문입니다. Runpod와 Lambda는 게시 가격을 공개하고, Vast.ai와 Clore.ai는 호스트가 가격을 정하는 마켓플레이스라 안정성도 제각각입니다. GPU 1개당 시간당 가격으로, 같은 조건끼리 비교하십시오.',
          },
          {
            q: '게시된 가격에 스토리지와 대역폭이 포함됩니까?',
            a: '반드시 그렇지는 않습니다. Runpod는 볼륨 디스크를 실행 중 $0.10/GB·월, 중지 시 $0.20으로 청구하고 수신·송신 요금은 없다고 밝힙니다. Vast.ai는 인스턴스가 존재하는 동안 중지 상태에서도 스토리지를 청구하고, 대역폭은 호스트별 가격으로 바이트 단위 청구합니다(각 사 문서, 2026년 12월 23일에 읽음).',
          },
          {
            q: '내 워크로드에 맞게 사업자를 어떻게 비교합니까?',
            a: '먼저 모델에 필요한 VRAM을 확인합니다(Llama 3.3 70B Q4_K_M 파일은 [Hugging Face](https://huggingface.co/bartowski/Llama-3.3-70B-Instruct-GGUF)에 따르면 약 42.5 GB입니다). 각 사업자에서 같은 GPU 변형을 고르고, 가격에 사용 시간을 곱한 뒤 스토리지와 데이터 전송을 더하십시오. 예약 전에 고정 가격 사업자와 마켓플레이스를 각각 하나 이상 확인하십시오.',
          },
        ],
      },
      related: {
        id: 'related',
        title: '관련 글',
        items: [
          '[Runpod와 Vast.ai 가격 비교](/ko/prompt-bites/runpod-vs-vastai-pricing) — 고정 게시 가격과 마켓플레이스 제안',
          '[70B 모델을 로컬에서 돌리는 가장 저렴한 방법](/ko/prompt-bites/cheapest-way-to-run-70b-model-locally) — 가격과 속도, 각 구매 가격에 해당하는 임대 시간',
          '[로컬 LLM용 600달러 이하 GPU](/ko/prompt-bites/best-gpu-under-600-local-llm) — 구매 대 임대 판단 자료',
          '[로컬 LLM용 GPU 구매 가이드 2026](/ko/power-local-llm/best-gpu-buying-guide-local-llm-2026) — 하드웨어 구매 전체 개요',
          '[로컬 LLM과 클라우드 GPU 비용 비교](/ko/local-llms/local-llm-vs-cloud-gpu-cost) — 손익분기 시간과 토큰당 비용',
          '[EU GDPR 클라우드 GPU: Hetzner·Scaleway·OVHcloud 비교](/ko/local-llms/eu-cloud-gpu-gdpr-2026) — 데이터 위치와 EU 사업자',
          '서비스별 자세한 내용: [클라우드 GPU 사업자 비교](/ko/power-local-llm/best-cloud-gpu-providers), [Runpod 리뷰](/ko/power-local-llm/runpod-review), [Vast.ai 리뷰](/ko/power-local-llm/vast-ai-review), [Clore.ai 리뷰](/ko/power-local-llm/clore-ai-review), [Novita AI 리뷰](/ko/power-local-llm/novita-ai-review), [Vultr·DigitalOcean·UpCloud GPU 비교](/ko/power-local-llm/vultr-digitalocean-upcloud-gpu-cloud)',
        ],
      },
    },
  },
}
