// Slug: nvidia-dgx-spark-local-ai-workstation
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { machineBuyLink } from '@/lib/affiliate-links'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-31',
    dateModified: '2027-01-01',
    next_refresh_due: '2027-05-01',
    current_hardware_mentioned: [
      'NVIDIA DGX Spark',
      'NVIDIA GB10 Grace Blackwell Superchip',
      'AMD Ryzen AI Halo',
    ],
    designSkin: 'hub',
    affiliateDisclosure: true,
    affiliatePage: true,
    originalSource: 'https://www.nvidia.com/en-us/products/workstations/dgx-spark/',
    nugget: { angle: 'Clusters up to four', fact: 'ConnectX-7 at 200 Gbps; NVIDIA states clustering of up to four systems (FAQ: four need a switch; its HPC Developer Kit links four in a ring).', sourceUrl: 'https://www.nvidia.com/en-us/products/workstations/dgx-spark/', readDate: '2027-01-01' },
    theme: 'Overview & Reference',
    heroImage: '/images/nvidia-dgx-spark-local-ai-workstation-hero-en.webp',
    title: 'NVIDIA DGX Spark Price and Specs for Local AI',
    seoTitle: 'NVIDIA DGX Spark Price: Local AI, Clusters Up to Four',
    intro:
      'The NVIDIA DGX Spark is a 1.2 kg desktop computer built around the GB10 Grace Blackwell Superchip, with 128 GB of unified memory and a 200 Gbps ConnectX-7 network adapter for linking boxes. It targets developers who want CUDA and NVIDIA\'s AI software stack on a desk. Its price has risen since launch, so the price table below names a source for each line.',
    metaDescription:
      'NVIDIA DGX Spark price: $6,950 for 128 GB in the US, 64 GB from $4,999, from €8,490 in Germany. Local AI specs, alternatives and who should buy it.',
    twitterDescription:
      'NVIDIA DGX Spark for local AI: dated US and German prices, GB10 specs, third-party test results, alternatives and who it suits.',
    readTime: '8 min read',
    educationalLevel: 'Intermediate',
    audience: 'Buyers and developers considering the NVIDIA DGX Spark (GB10) as a local AI workstation',
    primaryTerm: 'NVIDIA DGX Spark',
    targetKeywords: [
      'nvidia dgx spark',
      'dgx spark price',
      'dgx spark specs',
      'gb10 local ai',
      'dgx spark vs ryzen ai halo',
    ],
    leadAnswerBlock:
      '**The NVIDIA DGX Spark costs $6,950 in the US for the 128 GB model, its price since October 2026; 64 GB OEM models start at $4,999, and in Germany the 128 GB Founders Edition is listed from €8,490. It is worth buying if you need CUDA, fine-tuning or clustering and work in Linux; for Windows or a lower price, see the alternatives below.**',
    quickAnswerTop: {
      en: {
        question: 'Is the NVIDIA DGX Spark worth buying for local AI?',
        answer:
          'It suits developers who need CUDA, NVIDIA\'s software stack or two-box clustering, and who can run Linux. It is less suited to buyers who want Windows or a low price per gigabyte of memory. Prices have risen since launch, so compare current listings first.',
        bullets: [
          'Hardware: GB10, 20 Arm cores, 128 GB unified memory at 273 GB/s',
          'Price: $6,950 for 128 GB in the US (2026-10-03); 64 GB OEM models from $4,999; from €8,490 in Germany (2027-01-01)',
          'StorageReview vLLM test (2026-07-06): Spark ahead of the Ryzen AI Halo in all 18 scenarios at batch 64',
          'NVIDIA lists DGX OS (Ubuntu-based) as the operating system; no Windows listed',
        ],
        updatedDate: '2027-01',
      },
    },
    toc: [
      { label: 'Key Takeaways', anchor: 'tldr' },
      { label: 'NVIDIA DGX Spark Price and Availability', anchor: 'pricing' },
      { label: 'What the NVIDIA DGX Spark Is', anchor: 'overview' },
      { label: 'NVIDIA DGX Spark Specs', anchor: 'specs' },
      { label: 'What Independent Reports Show', anchor: 'evidence' },
      { label: 'Who It Suits and Who Should Skip It', anchor: 'fit' },
      { label: 'Alternatives in the Same Class', anchor: 'alternatives' },
      { label: 'NVIDIA DGX Spark Compared With Two Alternatives', anchor: 'comparison' },
      { label: 'Where to Buy the NVIDIA DGX Spark', anchor: 'buy' },
      { label: 'FAQ', anchor: 'faq' },
      { label: 'Sources', anchor: 'sources' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'The NVIDIA DGX Spark is a compact GB10 desktop with 128 GB of unified memory for developers who need CUDA and clustering, at a price that has risen well above its launch figure.' },
      { type: 'plain-terms', content: 'This page rests on NVIDIA\'s specifications and third-party reports; PromptQuorum has not tested the machine. Unified memory means the processor and graphics share one pool of RAM, so models too large for a graphics card\'s own memory can still load.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Key Takeaways',
        isTldr: true,
        items: [
          'Memory: 128 GB of LPDDR5x on a 256-bit bus at 273 GB/s; NVIDIA states inference on models up to 200B parameters.',
          'Price: $6,950 for the 128 GB model in the US and from €8,490 in Germany; 64 GB OEM models start at $4,999.',
          'Speed: in StorageReview\'s vLLM serving test the Spark beat the AMD Ryzen AI Halo in all 18 scenarios at batch 64.',
          'Clustering: 200 Gbps ConnectX-7 with two QSFP ports links boxes; NVIDIA states 700B parameters across four systems.',
          'Software: NVIDIA lists DGX OS (Ubuntu-based) as the operating system. Buyers who need Windows should look at the alternatives below.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'NVIDIA DGX Spark Price and Availability',
        itemHeadings: true,
        content:
          '**The 128 GB NVIDIA DGX Spark costs $6,950 in the US and is listed from €8,490 in Germany.** The 64 GB OEM models start at $4,999. Check the live listing before you order, because prices differ by seller. To compare all machines of this class, see [Local AI Workstations: Strix Halo vs. DGX Spark](/local-llms/local-ai-workstations-strix-halo-vs-dgx-spark).',
        columns: ['Configuration', 'Price', 'Source and date', 'Status'],
        rows: [
          { 'Configuration': '128 GB / 4 TB, US', 'Price': '$6,950', 'Source and date': 'ServeTheHome, 2026-10-03', 'Status': 'Current US price' },
          { 'Configuration': '64 GB (OEM only), US', 'Price': 'From $4,999', 'Source and date': 'NVIDIA blog, 2026-10-02', 'Status': 'Via six OEMs since 2026-10-23' },
          { 'Configuration': '128 GB Founders Edition, Germany', 'Price': 'From €8,490', 'Source and date': '[Geizhals](https://geizhals.de/pny-nvidia-dgx-spark-dgxspark-founedit-eu-a3552134.html), 2027-01-01', 'Status': 'PNY listing; VAT incl., plus shipping' },
          { 'Configuration': 'Founders Edition, 128 GB, US', 'Price': '$4,699', 'Source and date': 'NVIDIA developer forum, 2026-02-25', 'Status': 'Replaced in October 2026' },
          { 'Configuration': 'Launch price, 128 GB, US', 'Price': '$3,999', 'Source and date': 'NVIDIA developer forum, 2026-02-25', 'Status': 'Replaced' },
        ],
        note: 'NVIDIA\'s product page shows no price and sends buyers to the NVIDIA Marketplace and retail partners. German offers for NVIDIA\'s own Founders Edition listing started at €8,948.98 on [Geizhals](https://geizhals.de/nvidia-dgx-spark-founders-edition-940-54242-0005-000-a3635144.html) on 2027-01-01.',
      },
      overview: {
        id: 'overview',
        title: 'What the NVIDIA DGX Spark Is',
        content: [
          '**The DGX Spark is NVIDIA\'s small desktop AI computer, built around the GB10 Grace Blackwell Superchip: a 20-core Arm CPU and a Blackwell GPU sharing one memory pool.** NVIDIA sells a Founders Edition through its marketplace and through retail partners. OEM versions of the same platform come from partners.',
          'On 2026-10-02 NVIDIA announced a 64 GB configuration sold only through Acer, ASUS, Dell, Gigabyte, HP and MSI, available from 2026-10-23. It uses the same GB10 chip, DGX OS and software stack as the 128 GB model.',
        ],
      },
      specs: {
        id: 'specs',
        title: 'NVIDIA DGX Spark Specs',
        itemHeadings: true,
        columns: ['Spec', 'Detail'],
        rows: [
          { 'Spec': 'Processor', 'Detail': '20-core Arm: 10 Cortex-X925 + 10 Cortex-A725' },
          { 'Spec': 'GPU', 'Detail': 'Blackwell, 5th-gen Tensor Cores, 4th-gen RT Cores' },
          { 'Spec': 'AI performance', 'Detail': 'Up to 1 PFLOP FP4 (theoretical, with sparsity)' },
          { 'Spec': 'Memory', 'Detail': '128 GB LPDDR5x unified; 64 GB only via OEM partners' },
          { 'Spec': 'Memory bus and bandwidth', 'Detail': '256-bit, 273 GB/s' },
          { 'Spec': 'Storage', 'Detail': 'Up to 4 TB NVMe M.2, self-encrypting' },
          { 'Spec': 'Networking', 'Detail': 'ConnectX-7 200 Gbps (2x QSFP), 10 GbE RJ-45, Wi-Fi 7, Bluetooth 5.4' },
          { 'Spec': 'Ports and display', 'Detail': '4x USB-C, 1x HDMI 2.1a, up to 3x DisplayPort over USB-C' },
          { 'Spec': 'Power', 'Detail': '240 W power supply; GB10 TDP 140 W' },
          { 'Spec': 'Size and weight', 'Detail': '150 x 150 x 50.5 mm, 1.2 kg' },
          { 'Spec': 'Operating system', 'Detail': 'NVIDIA DGX OS (Ubuntu-based)' },
          { 'Spec': 'Noise (ECMA-109)', 'Detail': '35 dB sound power at maximum GPU load, 19 dB idle' },
          { 'Spec': 'NVIDIA model-size claims', 'Detail': 'Inference up to 200B (128 GB) or 100B (64 GB); fine-tuning up to 70B; 400B across two 128 GB boxes; 700B across four' },
        ],
        note: 'All rows come from [NVIDIA\'s DGX Spark product page](https://www.nvidia.com/en-us/products/workstations/dgx-spark/). NVIDIA states that clusters of two or three systems can use a direct QSFP cable and that four need an external 200 GbE switch. The same page also offers an HPC Developer Kit that links four systems in a ring without a switch. The page does not state a CUDA core count.',
      },
      evidence: {
        id: 'evidence',
        title: 'What Independent Reports Show',
        content: [
          '**The head-to-head with published numbers that we found is [StorageReview\'s Ryzen AI Halo review](https://www.storagereview.com/review/amd-ryzen-ai-halo-review-a-dual-os-200b-parameter-desktop-takes-on-the-dgx-spark), published 2026-07-06, where the Spark led in all 18 vLLM scenarios.** The test used online serving on Linux at batch 64 with six models, including GPT OSS 120B. The Spark was ahead by about 1.9x to 13.4x in 16 scenarios and by about 11-12% in two decode-heavy runs. The same review notes the Ryzen AI Halo has a single 10GbE port and no 200G fabric.',
          '**[ServeTheHome\'s launch review](https://www.servethehome.com/nvidia-dgx-spark-review-the-gb10-machine-is-so-freaking-cool/3/), published 2025-10-14, measured untuned Ollama at 14.48 tokens per second for gpt-oss 120B and often over 49 for gpt-oss 20B.** It describes an early sample, reports display problems, and tested Linux only. Readers in its comments questioned the 120B figure, so treat it as an out-of-the-box number, not a ceiling.',
          'Tom\'s Hardware published a [DGX Spark review](https://www.tomshardware.com/pc-components/gpus/nvidia-dgx-spark-review/4) whose headline says the Spark beats the Ryzen AI Max+ 395; we cite no figures from it. Published results also move with runtime and software version.',
        ],
      },
      fit: {
        id: 'fit',
        title: 'Who It Suits and Who Should Skip It',
        content:
          '**The DGX Spark suits developers who need CUDA, NVIDIA\'s AI software stack, fine-tuning up to 70B parameters or a two-box cluster, and who are comfortable working in Linux.** It suits buyers less who want Windows, the lowest price per gigabyte of memory or a general-purpose PC. To compare it with GPUs, Macs and other mini PCs by memory tier, see the [local LLM hardware guide](/local-llms/local-llm-hardware-guide).',
        items: [
          'Choose it if your workflow depends on CUDA or NVIDIA\'s AI software, and you can work in Linux.',
          'Choose it if you plan to link two boxes over the 200 Gbps ports for larger models.',
          'Choose it for fine-tuning experiments; NVIDIA states support up to 70B parameters.',
          'Skip it if you need Windows or more than 128 GB; the Ryzen AI Halo lists Windows 11, and the Framework Desktop offers a 192 GB configuration on pre-order.',
          'Skip it if price per gigabyte of memory decides the purchase; the sourced price table shows how far it has moved.',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'Alternatives in the Same Class',
        items: [
          '[Ryzen AI Halo](/local-llms/amd-ryzen-ai-halo-local-ai-workstation): AMD\'s 128 GB developer platform with Windows 11 or Linux, but a single 10GbE port and slower in StorageReview\'s serving test.',
          '[Framework Desktop](/local-llms/framework-desktop-local-ai-workstation): offers a 192 GB configuration on pre-order in a 4.5 L chassis, per [Framework](https://frame.work/desktop); batch status is on its page.',
          '[Local AI Workstations: Strix Halo vs. DGX Spark](/local-llms/local-ai-workstations-strix-halo-vs-dgx-spark): the category comparison of all machines in this class.',
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'NVIDIA DGX Spark Compared With Two Alternatives',
        content:
          '**The DGX Spark ships with a 200 Gbps network adapter for clustering; the AMD Ryzen AI Halo has one 10GbE port and was reported at $3,999 in July 2026.** Each price carries the date it was reported.',
        columns: ['Machine', 'Memory', 'Bandwidth', 'US price and date', 'Operating system'],
        rows: [
          { 'Machine': 'NVIDIA DGX Spark', 'Memory': '128 GB', 'Bandwidth': '273 GB/s', 'US price and date': '$6,950 (2026-10-03)', 'Operating system': 'DGX OS (Linux)' },
          { 'Machine': 'AMD Ryzen AI Halo', 'Memory': '128 GB', 'Bandwidth': '256 GB/s', 'US price and date': '$3,999 (2026-07-06)', 'Operating system': 'Windows 11 or Linux' },
          { 'Machine': 'Framework Desktop', 'Memory': '192 GB', 'Bandwidth': '273 GB/s', 'US price and date': '$6,799 (2026-10-01)', 'Operating system': 'Linux; no Windows on 192 GB' },
        ],
      },
      buy: {
        id: 'buy',
        title: 'Where to Buy the NVIDIA DGX Spark',
        content:
          '**Buy it through NVIDIA\'s product page, which links to the NVIDIA Marketplace and retail partners.** These are plain links that earn no commission.',
        affiliateLinks: [
          machineBuyLink('nvidia-dgx-spark', 'nvidia', 'en', 'NVIDIA product page'),
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can the DGX Spark run Windows?',
            a: 'NVIDIA lists DGX OS, which it describes as Ubuntu-based, as the operating system. StorageReview describes the Spark as running only Linux-based DGX OS.',
          },
          {
            q: 'Can two DGX Sparks be combined?',
            a: 'Yes. NVIDIA states clusters of two or three systems can connect with a direct QSFP cable, and a four-system cluster needs an external 200 GbE switch. The same page also offers an HPC Developer Kit that links four systems in a ring without a switch.',
          },
          {
            q: 'Who sells OEM versions of the DGX Spark?',
            a: 'NVIDIA names Acer, ASUS, Dell, Gigabyte, HP and MSI as partners for the 64 GB model.',
          },
          {
            q: 'How loud is it?',
            a: 'NVIDIA states a mean A-weighted sound power of 35 dB under maximum GPU stress and 19 dB at idle, measured to ECMA-109.',
          },
          {
            q: 'Does the 64 GB model run the same software?',
            a: 'Yes, per NVIDIA. It uses the same GB10 chip, DGX OS and AI software stack, with a stated single-unit limit of 100B parameters for inference.',
          },
          {
            q: 'Can I buy a DGX Spark for less than $6,950?',
            a: 'Yes, with less memory: NVIDIA states that 64 GB OEM models start at $4,999. The $6,950 figure is for the 128 GB / 4 TB model in the US.',
          },
          {
            q: 'Should I buy one 128 GB DGX Spark or two 64 GB units?',
            a: 'One 128 GB unit costs less: two 64 GB units start at $9,998 against $6,950. Two units add a second GB10 chip, and NVIDIA states support for models up to 200B parameters across the pair.',
          },
          {
            q: 'Can the DGX Spark run a 70B model?',
            a: 'Yes by memory: NVIDIA states inference on up to 200B parameters on 128 GB and fine-tuning up to 70B. PromptQuorum has not verified any measured 70B speed, so this page states none.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[NVIDIA DGX Spark: Official Product Page](https://www.nvidia.com/en-us/products/workstations/dgx-spark/) — Specifications, model-size claims, clustering and OS.',
          '[NVIDIA Blog: DGX Spark 64GB](https://blogs.nvidia.com/?p=98570) — Published 2026-10-02: 64 GB configuration, $4,999 start price, six OEM partners, availability 2026-10-23.',
          '[NVIDIA Developer Forum: Price Change Announcement](https://forums.developer.nvidia.com/t/2-23-2026-price-change-announcement/361713) — Founders Edition MSRP raised from $3,999 to $4,699, posted 2026-02-25.',
          '[ServeTheHome: DGX Spark 64GB launched, 128GB price increases](https://servethehome.com/nvidia-dgx-spark-64gb-launched-and-big-128gb-gb10-price-increases) — Reported 2026-10-03: 128 GB at $6,950 and the 64 GB OEM start price.',
          '[StorageReview: AMD Ryzen AI Halo vs. DGX Spark](https://www.storagereview.com/review/amd-ryzen-ai-halo-review-a-dual-os-200b-parameter-desktop-takes-on-the-dgx-spark) — vLLM serving comparison published 2026-07-06.',
          '[ServeTheHome: NVIDIA DGX Spark Review](https://www.servethehome.com/nvidia-dgx-spark-review-the-gb10-machine-is-so-freaking-cool/3/) — Launch review published 2025-10-14 with untuned Ollama results.',
          '[Tom\'s Hardware: NVIDIA DGX Spark Review](https://www.tomshardware.com/pc-components/gpus/nvidia-dgx-spark-review/4) — Review whose headline compares the Spark with the Ryzen AI Max+ 395.',
          '[Geizhals: PNY NVIDIA DGX Spark Founders Edition](https://geizhals.de/pny-nvidia-dgx-spark-dgxspark-founedit-eu-a3552134.html) — German price, read 2027-01-01.',
          '[BornCity: Framework Desktop 192 GB](https://borncity.com/news/framework-desktop-bis-zu-192-gb-ram-und-preise-ab-6-799-us-dollar/) — 192 GB configuration price, published 2026-10-01.',
          '[Framework Community: 192GB Framework Desktop open for pre-order](https://community.frame.work/t/192gb-framework-desktop-open-for-pre-order/85192) — 273 GB/s, Linux only, 2026-09-30.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      'headline': 'NVIDIA DGX Spark Price and Specs for Local AI',
      'description': 'NVIDIA DGX Spark price: $6,950 for 128 GB in the US, 64 GB from $4,999, from €8,490 in Germany. Local AI specs, alternatives and who should buy it.',
      'datePublished': '2026-10-31',
      'dateModified': '2027-01-01',
      'author': {
        '@type': 'Person',
        'name': 'Hans Kuepper',
        'sameAs': 'https://www.linkedin.com/in/hanskuepper/',
      },
      'publisher': {
        '@type': 'Organization',
        'name': 'PromptQuorum',
        'url': 'https://www.promptquorum.com',
      },
      'inLanguage': 'en',
      'url': 'https://www.promptquorum.com/local-llms/nvidia-dgx-spark-local-ai-workstation',
      'articleBody': 'The NVIDIA DGX Spark costs $6,950 in the US for the 128 GB model, its price since October 2026; 64 GB OEM models start at $4,999, and in Germany the 128 GB Founders Edition is listed from €8,490. It is worth buying if you need CUDA, fine-tuning or clustering and work in Linux; for Windows or a lower price, see the alternatives below.',
      'educationalLevel': 'Intermediate',
      'proficiencyLevel': 'Intermediate',
      'audience': { '@type': 'Audience', 'audienceType': 'Buyers and developers considering the NVIDIA DGX Spark (GB10) as a local AI workstation' },
    },
  },
  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-31',
    dateModified: '2027-01-01',
    next_refresh_due: '2027-05-01',
    current_hardware_mentioned: [
      'NVIDIA DGX Spark',
      'NVIDIA GB10 Grace Blackwell Superchip',
      'AMD Ryzen AI Halo',
    ],
    designSkin: 'hub',
    affiliateDisclosure: true,
    theme: 'Overview & Reference',
    heroImage: '/images/nvidia-dgx-spark-local-ai-workstation-hero-de.webp',
    title: 'NVIDIA DGX Spark Preis und Spezifikationen für lokale KI',
    seoTitle: 'NVIDIA DGX Spark Preis: lokale KI, bis zu vier koppelbar',
    intro:
      'Die NVIDIA DGX Spark ist ein 1,2 kg schwerer Desktop-Computer auf Basis des GB10 Grace Blackwell Superchip, mit 128 GB Unified Memory und einem ConnectX-7-Netzwerkadapter (200 Gbit/s) zum Koppeln mehrerer Geräte. Sie richtet sich an Entwickler, die CUDA und NVIDIAs KI-Software-Stack auf dem Schreibtisch nutzen wollen. Der Preis ist seit dem Marktstart gestiegen, daher nennt die Preistabelle unten für jede Zeile eine Quelle.',
    metaDescription:
      'NVIDIA DGX Spark Preis: 128 GB ab 8.490 € in Deutschland, 6.950 $ in den USA, 64 GB ab 4.999 $. Specs für lokale KI, Alternativen und Kaufrat.',
    twitterDescription:
      'NVIDIA DGX Spark für lokale KI: datierte Preise für Deutschland und die USA, GB10-Daten, Tests Dritter, Alternativen und für wen sie passt.',
    readTime: '8 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    audience: 'Käufer und Entwickler, die die NVIDIA DGX Spark (GB10) als lokale KI-Workstation in Betracht ziehen',
    primaryTerm: 'NVIDIA DGX Spark',
    targetKeywords: [
      'nvidia dgx spark',
      'dgx spark preis',
      'dgx spark spezifikationen',
      'gb10 lokale ki',
      'dgx spark vs ryzen ai halo',
    ],
    leadAnswerBlock:
      '**Die NVIDIA DGX Spark mit 128 GB wird in Deutschland als Founders Edition ab 8.490 € gelistet und kostet in den USA seit Oktober 2026 6.950 $; OEM-Modelle mit 64 GB beginnen bei 4.999 $. Der Kauf lohnt sich, wenn Sie CUDA, Fine-Tuning oder Clustering brauchen und unter Linux arbeiten; für Windows oder einen niedrigeren Preis sehen Sie sich die Alternativen unten an.**',
    quickAnswerTop: {
      de: {
        question: 'Lohnt sich die NVIDIA DGX Spark für lokale KI?',
        answer:
          'Sie eignet sich für Entwickler, die CUDA, NVIDIAs Software-Stack oder das Koppeln zweier Geräte brauchen und mit Linux arbeiten können. Weniger geeignet ist sie für Käufer, die Windows oder einen niedrigen Preis pro Gigabyte Speicher wollen. Die Preise sind seit dem Marktstart gestiegen, vergleichen Sie daher zuerst aktuelle Angebote.',
        bullets: [
          'Hardware: GB10, 20 Arm-Kerne, 128 GB Unified Memory mit 273 GB/s',
          'Preis: ab 8.490 € in Deutschland (2027-01-01); 6.950 $ für 128 GB in den USA (2026-10-03); OEM-Modelle mit 64 GB ab 4.999 $',
          'vLLM-Test von StorageReview (2026-07-06): Spark in allen 18 Szenarien bei Batch 64 vor dem Ryzen AI Halo',
          'NVIDIA nennt DGX OS (Ubuntu-basiert) als Betriebssystem; Windows wird nicht aufgeführt',
        ],
        updatedDate: '2027-01',
      },
    },
    toc: [
      { label: 'Zusammenfassung', anchor: 'tldr' },
      { label: 'NVIDIA DGX Spark Preis und Verfügbarkeit', anchor: 'pricing' },
      { label: 'Was die NVIDIA DGX Spark ist', anchor: 'overview' },
      { label: 'NVIDIA DGX Spark Spezifikationen', anchor: 'specs' },
      { label: 'Was unabhängige Berichte zeigen', anchor: 'evidence' },
      { label: 'Für wen sie geeignet ist und wer verzichten sollte', anchor: 'fit' },
      { label: 'Alternativen in derselben Klasse', anchor: 'alternatives' },
      { label: 'NVIDIA DGX Spark im Vergleich mit zwei Alternativen', anchor: 'comparison' },
      { label: 'Wo Sie die NVIDIA DGX Spark kaufen können', anchor: 'buy' },
      { label: 'Häufig gestellte Fragen', anchor: 'faq' },
      { label: 'Quellen', anchor: 'sources' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Die NVIDIA DGX Spark ist ein kompakter GB10-Desktop mit 128 GB Unified Memory für Entwickler, die CUDA und Clustering brauchen, zu einem Preis, der deutlich über den Wert zum Marktstart gestiegen ist.' },
      { type: 'plain-terms', content: 'Diese Seite stützt sich auf die Spezifikationen von NVIDIA und Berichte Dritter; PromptQuorum hat das Gerät nicht getestet. Unified Memory bedeutet, dass Prozessor und Grafikeinheit sich einen RAM-Pool teilen; Modelle, die nicht in den eigenen Speicher einer Grafikkarte passen, lassen sich so trotzdem laden.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Zusammenfassung',
        isTldr: true,
        items: [
          'Speicher: 128 GB LPDDR5x an einem 256-Bit-Bus mit 273 GB/s; NVIDIA gibt Inferenz für Modelle bis 200B Parameter an.',
          'Preis: 128 GB ab 8.490 € in Deutschland und 6.950 $ in den USA; OEM-Modelle mit 64 GB ab 4.999 $.',
          'Tempo: In StorageReviews vLLM-Serving-Test schlug die Spark den AMD Ryzen AI Halo in allen 18 Szenarien bei Batch 64.',
          'Clustering: ConnectX-7 mit 200 Gbit/s und zwei QSFP-Anschlüssen koppelt Geräte; NVIDIA gibt 700B Parameter über vier Systeme an.',
          'Software: NVIDIA nennt DGX OS (Ubuntu-basiert) als Betriebssystem. Käufer, die Windows brauchen, sollten sich die Alternativen unten ansehen.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'NVIDIA DGX Spark Preis und Verfügbarkeit',
        itemHeadings: true,
        content:
          '**Die NVIDIA DGX Spark mit 128 GB wird in Deutschland ab 8.490 € gelistet und kostet in den USA 6.950 $.** OEM-Modelle mit 64 GB beginnen bei 4.999 $. Prüfen Sie vor der Bestellung das aktuelle Angebot, denn die Preise unterscheiden sich je nach Anbieter. Den Vergleich aller Geräte dieser Klasse finden Sie unter [Lokale KI-Workstations: Strix Halo vs. DGX Spark](/de/local-llms/local-ai-workstations-strix-halo-vs-dgx-spark).',
        columns: ['Konfiguration', 'Preis', 'Quelle und Datum', 'Status'],
        rows: [
          { 'Konfiguration': '128 GB Founders Edition, Deutschland', 'Preis': 'Ab 8.490 €', 'Quelle und Datum': '[Geizhals](https://geizhals.de/pny-nvidia-dgx-spark-dgxspark-founedit-eu-a3552134.html), 2027-01-01', 'Status': 'PNY-Angebot; inkl. MwSt., zzgl. Versand' },
          { 'Konfiguration': '128 GB / 4 TB, USA', 'Preis': '6.950 $', 'Quelle und Datum': 'ServeTheHome, 2026-10-03', 'Status': 'Aktueller US-Preis' },
          { 'Konfiguration': '64 GB (nur OEM), USA', 'Preis': 'Ab 4.999 $', 'Quelle und Datum': 'NVIDIA-Blog, 2026-10-02', 'Status': 'Seit 2026-10-23 über sechs OEMs' },
          { 'Konfiguration': 'Founders Edition, 128 GB, USA', 'Preis': '4.699 $', 'Quelle und Datum': 'NVIDIA-Entwicklerforum, 2026-02-25', 'Status': 'Im Oktober 2026 ersetzt' },
          { 'Konfiguration': 'Marktstartpreis, 128 GB, USA', 'Preis': '3.999 $', 'Quelle und Datum': 'NVIDIA-Entwicklerforum, 2026-02-25', 'Status': 'Ersetzt' },
        ],
        note: 'Die Produktseite von NVIDIA nennt keinen Preis und verweist Käufer auf den NVIDIA Marketplace und Handelspartner. Angebote für NVIDIAs eigene Founders Edition begannen am 2027-01-01 auf [Geizhals](https://geizhals.de/nvidia-dgx-spark-founders-edition-940-54242-0005-000-a3635144.html) bei 8.948,98 €.',
      },
      overview: {
        id: 'overview',
        title: 'Was die NVIDIA DGX Spark ist',
        content: [
          '**Die DGX Spark ist NVIDIAs kleiner Desktop-KI-Computer auf Basis des GB10 Grace Blackwell Superchip: eine Arm-CPU mit 20 Kernen und eine Blackwell-GPU, die sich einen Speicherpool teilen.** NVIDIA verkauft eine Founders Edition über den eigenen Marketplace und über Handelspartner. OEM-Versionen derselben Plattform stammen von Partnern.',
          'Am 2026-10-02 kündigte NVIDIA eine Konfiguration mit 64 GB an, die nur über Acer, ASUS, Dell, Gigabyte, HP und MSI verkauft wird und ab 2026-10-23 erhältlich ist. Sie nutzt denselben GB10-Chip, dasselbe DGX OS und denselben Software-Stack wie das Modell mit 128 GB.',
        ],
      },
      specs: {
        id: 'specs',
        title: 'NVIDIA DGX Spark Spezifikationen',
        itemHeadings: true,
        columns: ['Spezifikation', 'Detail'],
        rows: [
          { 'Spezifikation': 'Prozessor', 'Detail': '20 Arm-Kerne: 10 Cortex-X925 + 10 Cortex-A725' },
          { 'Spezifikation': 'GPU', 'Detail': 'Blackwell, Tensor Cores der 5. Generation, RT Cores der 4. Generation' },
          { 'Spezifikation': 'KI-Leistung', 'Detail': 'Bis zu 1 PFLOP FP4 (theoretisch, mit Sparsity)' },
          { 'Spezifikation': 'Speicher', 'Detail': '128 GB LPDDR5x Unified; 64 GB nur über OEM-Partner' },
          { 'Spezifikation': 'Speicherbus und Bandbreite', 'Detail': '256-Bit, 273 GB/s' },
          { 'Spezifikation': 'Massenspeicher', 'Detail': 'Bis zu 4 TB NVMe M.2, selbstverschlüsselnd' },
          { 'Spezifikation': 'Netzwerk', 'Detail': 'ConnectX-7 200 Gbit/s (2x QSFP), 10 GbE RJ-45, Wi-Fi 7, Bluetooth 5.4' },
          { 'Spezifikation': 'Anschlüsse und Display', 'Detail': '4x USB-C, 1x HDMI 2.1a, bis zu 3x DisplayPort über USB-C' },
          { 'Spezifikation': 'Leistung', 'Detail': '240-W-Netzteil; GB10 TDP 140 W' },
          { 'Spezifikation': 'Größe und Gewicht', 'Detail': '150 x 150 x 50,5 mm, 1,2 kg' },
          { 'Spezifikation': 'Betriebssystem', 'Detail': 'NVIDIA DGX OS (Ubuntu-basiert)' },
          { 'Spezifikation': 'Lautstärke (ECMA-109)', 'Detail': '35 dB Schallleistung bei maximaler GPU-Last, 19 dB im Leerlauf' },
          { 'Spezifikation': 'Modellgrößen laut NVIDIA', 'Detail': 'Inferenz bis 200B (128 GB) bzw. 100B (64 GB); Fine-Tuning bis 70B; 400B über zwei Geräte mit 128 GB; 700B über vier' },
        ],
        note: 'Alle Zeilen stammen von der [Produktseite der NVIDIA DGX Spark](https://www.nvidia.com/en-us/products/workstations/dgx-spark/). NVIDIA gibt an, dass Cluster aus zwei oder drei Systemen ein direktes QSFP-Kabel nutzen können und vier Systeme einen externen 200-GbE-Switch brauchen. Dieselbe Seite bietet außerdem ein HPC Developer Kit an, das vier Systeme ohne Switch im Ring verbindet. Die Seite nennt keine Anzahl der CUDA-Kerne.',
      },
      evidence: {
        id: 'evidence',
        title: 'Was unabhängige Berichte zeigen',
        content: [
          '**Der Direktvergleich mit veröffentlichten Zahlen, den wir gefunden haben, ist der [Test des Ryzen AI Halo von StorageReview](https://www.storagereview.com/review/amd-ryzen-ai-halo-review-a-dual-os-200b-parameter-desktop-takes-on-the-dgx-spark), veröffentlicht am 2026-07-06; darin lag die Spark in allen 18 vLLM-Szenarien vorn.** Der Test nutzte Online-Serving unter Linux bei Batch 64 mit sechs Modellen, darunter GPT OSS 120B. In 16 Szenarien lag die Spark um etwa das 1,9- bis 13,4-Fache vorn, in zwei Decode-lastigen Läufen um rund 11–12 %. Derselbe Test vermerkt, dass der Ryzen AI Halo nur einen 10GbE-Anschluss und keine 200G-Fabric hat.',
          '**Der [Launch-Test von ServeTheHome](https://www.servethehome.com/nvidia-dgx-spark-review-the-gb10-machine-is-so-freaking-cool/3/), veröffentlicht am 2025-10-14, maß mit nicht optimiertem Ollama 14,48 Token pro Sekunde für gpt-oss 120B und oft über 49 für gpt-oss 20B.** Er beschreibt ein frühes Muster, berichtet von Problemen mit der Bildausgabe und testete nur unter Linux. Leser stellten in den Kommentaren den Wert für 120B infrage; verstehen Sie ihn daher als Wert ab Werk, nicht als Obergrenze.',
          'Tom\'s Hardware hat einen [Test der DGX Spark](https://www.tomshardware.com/pc-components/gpus/nvidia-dgx-spark-review/4) veröffentlicht, dessen Überschrift besagt, dass die Spark den Ryzen AI Max+ 395 schlägt; wir nennen keine Zahlen daraus. Veröffentlichte Ergebnisse verschieben sich außerdem mit Laufzeitumgebung und Softwareversion.',
        ],
      },
      fit: {
        id: 'fit',
        title: 'Für wen sie geeignet ist und wer verzichten sollte',
        content:
          '**Die DGX Spark eignet sich für Entwickler, die CUDA, NVIDIAs KI-Software-Stack, Fine-Tuning bis 70B Parameter oder einen Verbund aus zwei Geräten brauchen und unter Linux arbeiten.** Weniger geeignet ist sie für alle, die Windows, den niedrigsten Preis pro Gigabyte Speicher oder einen Allzweck-PC suchen. Wie sie sich nach Speicherstufe gegen Grafikkarten, Macs und andere Mini-PCs schlägt, zeigt der [Hardware-Leitfaden für lokale LLMs](/de/local-llms/local-llm-hardware-guide).',
        items: [
          'Wählen Sie sie, wenn Ihr Workflow von CUDA oder NVIDIAs KI-Software abhängt und Sie unter Linux arbeiten können.',
          'Wählen Sie sie, wenn Sie zwei Geräte über die 200-Gbit/s-Anschlüsse für größere Modelle koppeln wollen.',
          'Wählen Sie sie für Fine-Tuning-Experimente; NVIDIA gibt Unterstützung bis 70B Parameter an.',
          'Verzichten Sie, wenn Sie Windows oder mehr als 128 GB brauchen; der Ryzen AI Halo nennt Windows 11, und der Framework Desktop bietet eine Konfiguration mit 192 GB auf Vorbestellung.',
          'Verzichten Sie, wenn der Preis pro Gigabyte Speicher die Kaufentscheidung bestimmt; die belegte Preistabelle zeigt, wie weit er sich verschoben hat.',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'Alternativen in derselben Klasse',
        items: [
          '[Ryzen AI Halo](/de/local-llms/amd-ryzen-ai-halo-local-ai-workstation): AMDs Entwicklerplattform mit 128 GB und Windows 11 oder Linux, aber nur einem 10GbE-Anschluss und im Serving-Test von StorageReview langsamer.',
          '[Framework Desktop](/de/local-llms/framework-desktop-local-ai-workstation): bietet laut [Framework](https://frame.work/desktop) eine Konfiguration mit 192 GB auf Vorbestellung in einem Gehäuse mit 4,5 l; der Stand der Chargen steht auf der zugehörigen Seite.',
          '[Lokale KI-Workstations: Strix Halo vs. DGX Spark](/de/local-llms/local-ai-workstations-strix-halo-vs-dgx-spark): der Kategorievergleich aller Geräte dieser Klasse.',
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'NVIDIA DGX Spark im Vergleich mit zwei Alternativen',
        content:
          '**Die DGX Spark bringt einen 200-Gbit/s-Adapter zum Clustern mit; der AMD Ryzen AI Halo hat einen 10GbE-Anschluss und wurde im Juli 2026 mit 3.999 $ gemeldet.** Jeder Preis trägt das Datum der Meldung. Für die beiden Alternativen haben wir keinen geprüften deutschen Preis gefunden, daher stehen sie in US-Dollar.',
        columns: ['Gerät', 'Speicher', 'Bandbreite', 'US-Preis und Datum', 'Betriebssystem'],
        rows: [
          { 'Gerät': 'NVIDIA DGX Spark', 'Speicher': '128 GB', 'Bandbreite': '273 GB/s', 'US-Preis und Datum': '6.950 $ (2026-10-03)', 'Betriebssystem': 'DGX OS (Linux)' },
          { 'Gerät': 'AMD Ryzen AI Halo', 'Speicher': '128 GB', 'Bandbreite': '256 GB/s', 'US-Preis und Datum': '3.999 $ (2026-07-06)', 'Betriebssystem': 'Windows 11 oder Linux' },
          { 'Gerät': 'Framework Desktop', 'Speicher': '192 GB', 'Bandbreite': '273 GB/s', 'US-Preis und Datum': '6.799 $ (2026-10-01)', 'Betriebssystem': 'Linux; 192 GB ohne Windows' },
        ],
      },
      buy: {
        id: 'buy',
        title: 'Wo Sie die NVIDIA DGX Spark kaufen können',
        content:
          '**Kaufen können Sie sie über NVIDIAs Produktseite mit Marketplace und Handelspartnern oder bei deutschen Händlern aus dem Preisvergleich.** Das sind einfache Links ohne Provision.',
        affiliateLinks: [
          machineBuyLink('nvidia-dgx-spark', 'geizhals', 'de', 'Preise bei Geizhals'),
          machineBuyLink('nvidia-dgx-spark', 'nvidia', 'de', 'NVIDIA-Produktseite'),
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Kann die DGX Spark Windows ausführen?',
            a: 'NVIDIA nennt DGX OS, das es als Ubuntu-basiert beschreibt, als Betriebssystem. StorageReview beschreibt die Spark als Gerät, das nur das Linux-basierte DGX OS ausführt.',
          },
          {
            q: 'Lassen sich zwei DGX Spark kombinieren?',
            a: 'Ja. NVIDIA gibt an, dass sich Cluster aus zwei oder drei Systemen mit einem direkten QSFP-Kabel verbinden lassen und ein Cluster aus vier Systemen einen externen 200-GbE-Switch braucht. Dieselbe Seite bietet außerdem ein HPC Developer Kit an, das vier Systeme ohne Switch im Ring verbindet.',
          },
          {
            q: 'Wer verkauft OEM-Versionen der DGX Spark?',
            a: 'NVIDIA nennt Acer, ASUS, Dell, Gigabyte, HP und MSI als Partner für das Modell mit 64 GB.',
          },
          {
            q: 'Wie laut ist sie?',
            a: 'NVIDIA gibt einen mittleren A-bewerteten Schallleistungspegel von 35 dB unter maximaler GPU-Last und 19 dB im Leerlauf an, gemessen nach ECMA-109.',
          },
          {
            q: 'Führt das Modell mit 64 GB dieselbe Software aus?',
            a: 'Ja, laut NVIDIA. Es nutzt denselben GB10-Chip, dasselbe DGX OS und denselben KI-Software-Stack, mit einer angegebenen Grenze von 100B Parametern für Inferenz auf einem einzelnen Gerät.',
          },
          {
            q: 'Gibt es die DGX Spark für weniger als 6.950 $?',
            a: 'Ja, mit weniger Speicher: Laut NVIDIA beginnen OEM-Modelle mit 64 GB bei 4.999 $. Die 6.950 $ gelten für das Modell mit 128 GB und 4 TB in den USA.',
          },
          {
            q: 'Lieber eine DGX Spark mit 128 GB oder zwei mit 64 GB?',
            a: 'Ein Gerät mit 128 GB ist günstiger: Zwei mit 64 GB beginnen bei 9.998 $, eines mit 128 GB kostet 6.950 $. Zwei Geräte bringen einen zweiten GB10-Chip mit, und NVIDIA gibt für das Paar Modelle bis 200B Parameter an.',
          },
          {
            q: 'Läuft ein 70B-Modell auf der DGX Spark?',
            a: 'Vom Speicher her ja: NVIDIA gibt Inferenz bis 200B Parameter auf 128 GB und Fine-Tuning bis 70B an. Wir haben keinen gemessenen 70B-Wert gefunden, den wir prüfen konnten, und nennen daher keinen.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[NVIDIA DGX Spark: Official Product Page](https://www.nvidia.com/en-us/products/workstations/dgx-spark/) — Spezifikationen, Angaben zu Modellgrößen, Clustering und Betriebssystem.',
          '[NVIDIA Blog: DGX Spark 64GB](https://blogs.nvidia.com/?p=98570) — Veröffentlicht am 2026-10-02: Konfiguration mit 64 GB, Startpreis 4.999 $, sechs OEM-Partner, Verfügbarkeit ab 2026-10-23.',
          '[NVIDIA Developer Forum: Price Change Announcement](https://forums.developer.nvidia.com/t/2-23-2026-price-change-announcement/361713) — UVP der Founders Edition von 3.999 $ auf 4.699 $ angehoben, veröffentlicht am 2026-02-25.',
          '[ServeTheHome: DGX Spark 64GB launched, 128GB price increases](https://servethehome.com/nvidia-dgx-spark-64gb-launched-and-big-128gb-gb10-price-increases) — Gemeldet am 2026-10-03: 128 GB für 6.950 $ und der OEM-Startpreis für 64 GB.',
          '[StorageReview: AMD Ryzen AI Halo vs. DGX Spark](https://www.storagereview.com/review/amd-ryzen-ai-halo-review-a-dual-os-200b-parameter-desktop-takes-on-the-dgx-spark) — vLLM-Serving-Vergleich, veröffentlicht am 2026-07-06.',
          '[ServeTheHome: NVIDIA DGX Spark Review](https://www.servethehome.com/nvidia-dgx-spark-review-the-gb10-machine-is-so-freaking-cool/3/) — Launch-Test vom 2025-10-14 mit Ergebnissen für nicht optimiertes Ollama.',
          '[Tom\'s Hardware: NVIDIA DGX Spark Review](https://www.tomshardware.com/pc-components/gpus/nvidia-dgx-spark-review/4) — Test, dessen Überschrift die Spark mit dem Ryzen AI Max+ 395 vergleicht.',
          '[Geizhals: PNY NVIDIA DGX Spark Founders Edition](https://geizhals.de/pny-nvidia-dgx-spark-dgxspark-founedit-eu-a3552134.html) — Preis in Deutschland, gelesen am 2027-01-01.',
          '[BornCity: Framework Desktop 192 GB](https://borncity.com/news/framework-desktop-bis-zu-192-gb-ram-und-preise-ab-6-799-us-dollar/) — Preis der 192-GB-Konfiguration, veröffentlicht am 2026-10-01.',
          '[Framework Community: 192GB Framework Desktop open for pre-order](https://community.frame.work/t/192gb-framework-desktop-open-for-pre-order/85192) — 273 GB/s, Linux only, 2026-09-30.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      'headline': 'NVIDIA DGX Spark Preis und Spezifikationen für lokale KI',
      'description': 'NVIDIA DGX Spark Preis: 128 GB ab 8.490 € in Deutschland, 6.950 $ in den USA, 64 GB ab 4.999 $. Specs für lokale KI, Alternativen und Kaufrat.',
      'datePublished': '2026-10-31',
      'dateModified': '2027-01-01',
      'author': {
        '@type': 'Person',
        'name': 'Hans Kuepper',
        'sameAs': 'https://www.linkedin.com/in/hanskuepper/',
      },
      'publisher': {
        '@type': 'Organization',
        'name': 'PromptQuorum',
        'url': 'https://www.promptquorum.com',
      },
      'inLanguage': 'de',
      'url': 'https://www.promptquorum.com/de/local-llms/nvidia-dgx-spark-local-ai-workstation',
      'articleBody': 'Die NVIDIA DGX Spark mit 128 GB wird in Deutschland als Founders Edition ab 8.490 € gelistet und kostet in den USA seit Oktober 2026 6.950 $; OEM-Modelle mit 64 GB beginnen bei 4.999 $. Der Kauf lohnt sich, wenn Sie CUDA, Fine-Tuning oder Clustering brauchen und unter Linux arbeiten; für Windows oder einen niedrigeren Preis sehen Sie sich die Alternativen unten an.',
      'educationalLevel': 'Intermediate',
      'proficiencyLevel': 'Intermediate',
      'audience': { '@type': 'Audience', 'audienceType': 'Käufer und Entwickler, die die NVIDIA DGX Spark (GB10) als lokale KI-Workstation in Betracht ziehen' },
    },
  },
  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-31',
    dateModified: '2027-01-01',
    next_refresh_due: '2027-05-01',
    current_hardware_mentioned: [
      'NVIDIA DGX Spark',
      'NVIDIA GB10 Grace Blackwell Superchip',
      'AMD Ryzen AI Halo',
    ],
    designSkin: 'hub',
    affiliateDisclosure: true,
    theme: 'Overview & Reference',
    heroImage: '/images/nvidia-dgx-spark-local-ai-workstation-hero-fr.webp',
    title: 'NVIDIA DGX Spark : prix et caractéristiques pour l\'IA locale',
    seoTitle: 'NVIDIA DGX Spark prix : IA locale, cluster jusqu’à 4',
    intro:
      "Le NVIDIA DGX Spark est un ordinateur de bureau de 1.2 kg construit autour du GB10 Grace Blackwell Superchip, avec 128 Go de mémoire unifiée et un adaptateur réseau ConnectX-7 de 200 Gbit/s pour relier plusieurs machines. Il s'adresse aux développeurs qui veulent CUDA et la pile logicielle IA de NVIDIA sur leur bureau. Son prix a augmenté depuis le lancement : le tableau des prix ci-dessous indique donc une source pour chaque ligne.",
    metaDescription:
      'NVIDIA DGX Spark prix : 128 Go dès 9 400 € TTC en France, $6,950 aux États-Unis, 64 Go dès $4,999. Specs pour l’IA locale, alternatives et avis.',
    twitterDescription:
      'NVIDIA DGX Spark pour l’IA locale : prix datés en France et aux États-Unis, specs GB10, tests de tiers, alternatives et profils concernés.',
    readTime: '8 min de lecture',
    educationalLevel: 'Intermediate',
    audience: "Acheteurs et développeurs qui envisagent le NVIDIA DGX Spark (GB10) comme station de travail IA locale",
    primaryTerm: 'NVIDIA DGX Spark',
    targetKeywords: [
      'nvidia dgx spark',
      'prix dgx spark',
      'caractéristiques dgx spark',
      'gb10 ia locale',
      'dgx spark vs ryzen ai halo',
    ],
    leadAnswerBlock:
      '**La NVIDIA DGX Spark 128 Go est affichée en France à partir de 9 400 € TTC et coûte $6,950 aux États-Unis depuis octobre 2026 ; les modèles OEM 64 Go débutent à $4,999. Elle vaut l’achat si vous avez besoin de CUDA, de fine-tuning ou de clustering et travaillez sous Linux ; pour Windows ou un prix plus bas, voyez les alternatives ci-dessous.**',
    quickAnswerTop: {
      fr: {
        question: "Le NVIDIA DGX Spark vaut-il l'achat pour l'IA locale ?",
        answer:
          "Il convient aux développeurs qui ont besoin de CUDA, de la pile logicielle de NVIDIA ou d'un clustering de deux machines, et qui peuvent travailler sous Linux. Il convient moins à ceux qui veulent Windows ou un faible prix par gigaoctet de mémoire. Les prix ont augmenté depuis le lancement : comparez d'abord les annonces actuelles.",
        bullets: [
          'Matériel : GB10, 20 cœurs Arm, 128 Go de mémoire unifiée à 273 Go/s',
          'Prix : dès 9 400 € TTC en France (2027-01-01) ; $6,950 pour 128 Go aux États-Unis (2026-10-03) ; modèles OEM 64 Go dès $4,999',
          'Test vLLM de StorageReview (2026-07-06) : la Spark devant la Ryzen AI Halo dans les 18 scénarios à un lot de 64',
          "NVIDIA indique DGX OS (basé sur Ubuntu) comme système d'exploitation ; Windows n'est pas mentionné",
        ],
        updatedDate: '2027-01',
      },
    },
    toc: [
      { label: 'Points clés', anchor: 'tldr' },
      { label: 'Prix du NVIDIA DGX Spark et disponibilité', anchor: 'pricing' },
      { label: 'Ce qu\'est le NVIDIA DGX Spark', anchor: 'overview' },
      { label: 'Caractéristiques techniques du NVIDIA DGX Spark', anchor: 'specs' },
      { label: 'Ce que montrent les tests indépendants', anchor: 'evidence' },
      { label: 'À qui il convient, et qui devrait s\'abstenir', anchor: 'fit' },
      { label: 'Alternatives de la même classe', anchor: 'alternatives' },
      { label: 'NVIDIA DGX Spark face à deux alternatives', anchor: 'comparison' },
      { label: 'Où acheter la NVIDIA DGX Spark', anchor: 'buy' },
      { label: 'FAQ', anchor: 'faq' },
      { label: 'Sources', anchor: 'sources' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: "Le NVIDIA DGX Spark est un ordinateur de bureau GB10 compact, avec 128 Go de mémoire unifiée, pour les développeurs qui ont besoin de CUDA et du clustering, à un prix qui a nettement dépassé celui du lancement." },
      { type: 'plain-terms', content: "Cette page repose sur les spécifications de NVIDIA et sur des rapports tiers ; PromptQuorum n'a pas testé la machine. La mémoire unifiée signifie que le processeur et le graphique partagent un même pool de RAM : des modèles trop grands pour la mémoire propre d'une carte graphique peuvent donc quand même se charger." },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Points clés',
        isTldr: true,
        items: [
          "Mémoire : 128 Go de LPDDR5x sur un bus de 256 bits à 273 Go/s ; NVIDIA indique une inférence sur des modèles jusqu'à 200B de paramètres.",
          'Prix : 128 Go dès 9 400 € TTC en France et $6,950 aux États-Unis ; modèles OEM 64 Go dès $4,999.',
          "Vitesse : dans le test de service vLLM de StorageReview, le Spark a devancé l'AMD Ryzen AI Halo dans les 18 scénarios à un lot de 64.",
          "Clustering : ConnectX-7 à 200 Gbit/s avec deux ports QSFP relie les machines ; NVIDIA indique 700B de paramètres sur quatre systèmes.",
          "Logiciel : NVIDIA indique DGX OS (basé sur Ubuntu) comme système d'exploitation. Les acheteurs qui ont besoin de Windows peuvent regarder les alternatives ci-dessous.",
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Prix du NVIDIA DGX Spark et disponibilité',
        itemHeadings: true,
        content:
          '**La NVIDIA DGX Spark 128 Go est affichée en France à partir de 9 400 € TTC et coûte $6,950 aux États-Unis.** Les modèles OEM 64 Go débutent à $4,999. Vérifiez l’annonce avant de commander, car les prix varient selon le vendeur. Pour comparer toutes les machines de cette classe, voyez [Stations IA locales : Strix Halo ou DGX Spark](/fr/local-llms/local-ai-workstations-strix-halo-vs-dgx-spark).',
        columns: ['Configuration', 'Prix', 'Source et date', 'Statut'],
        rows: [
          { 'Configuration': '128 Go Founders Edition, France', 'Prix': 'Dès 9 400 € TTC', 'Source et date': '[IAMNUC](https://iamnuc.com/fr/dgx-spark/23810-dgx-spark-3760153658165.html), 2027-01-01', 'Statut': 'En stock à la lecture' },
          { 'Configuration': '128 Go / 4 To, États-Unis', 'Prix': '$6,950', 'Source et date': 'ServeTheHome, 2026-10-03', 'Statut': 'Prix américain actuel' },
          { 'Configuration': '64 Go (OEM seulement), États-Unis', 'Prix': 'Dès $4,999', 'Source et date': 'Blog NVIDIA, 2026-10-02', 'Statut': 'Via six OEM depuis le 2026-10-23' },
          { 'Configuration': 'Founders Edition 128 Go, États-Unis', 'Prix': '$4,699', 'Source et date': 'Forum développeurs NVIDIA, 2026-02-25', 'Statut': 'Remplacé en octobre 2026' },
          { 'Configuration': 'Prix de lancement 128 Go, États-Unis', 'Prix': '$3,999', 'Source et date': 'Forum développeurs NVIDIA, 2026-02-25', 'Statut': 'Remplacé' },
        ],
        note: 'La page produit de NVIDIA n’affiche aucun prix et renvoie vers la NVIDIA Marketplace et les revendeurs partenaires.',
      },
      overview: {
        id: 'overview',
        title: "Ce qu'est le NVIDIA DGX Spark",
        content: [
          "**Le DGX Spark est le petit ordinateur de bureau IA de NVIDIA, construit autour du GB10 Grace Blackwell Superchip : un processeur Arm à 20 cœurs et un GPU Blackwell qui partagent un même pool de mémoire.** NVIDIA vend une Founders Edition via sa boutique et ses revendeurs partenaires. Les versions OEM de la même plateforme viennent de partenaires.",
          "Le 2026-10-02, NVIDIA a annoncé une configuration de 64 Go vendue uniquement par Acer, ASUS, Dell, Gigabyte, HP et MSI, disponible à partir du 2026-10-23. Elle utilise la même puce GB10, le même DGX OS et la même pile logicielle que le modèle de 128 Go.",
        ],
      },
      specs: {
        id: 'specs',
        title: 'Caractéristiques techniques du NVIDIA DGX Spark',
        itemHeadings: true,
        columns: ['Caractéristique', 'Détail'],
        rows: [
          { 'Caractéristique': 'Processeur', 'Détail': 'Arm à 20 cœurs : 10 Cortex-X925 + 10 Cortex-A725' },
          { 'Caractéristique': 'GPU', 'Détail': 'Blackwell, Tensor Cores de 5e génération, RT Cores de 4e génération' },
          { 'Caractéristique': 'Performance IA', 'Détail': "Jusqu'à 1 PFLOP en FP4 (théorique, avec sparsité)" },
          { 'Caractéristique': 'Mémoire', 'Détail': '128 Go de LPDDR5x unifiée ; 64 Go uniquement via les partenaires OEM' },
          { 'Caractéristique': 'Bus mémoire et bande passante', 'Détail': '256 bits, 273 Go/s' },
          { 'Caractéristique': 'Stockage', 'Détail': "Jusqu'à 4 To NVMe M.2, auto-chiffrant" },
          { 'Caractéristique': 'Réseau', 'Détail': 'ConnectX-7 200 Gbit/s (2x QSFP), 10 GbE RJ-45, Wi-Fi 7, Bluetooth 5.4' },
          { 'Caractéristique': 'Ports et affichage', 'Détail': "4x USB-C, 1x HDMI 2.1a, jusqu'à 3x DisplayPort via USB-C" },
          { 'Caractéristique': 'Alimentation', 'Détail': 'Bloc secteur de 240 W ; TDP du GB10 : 140 W' },
          { 'Caractéristique': 'Dimensions et poids', 'Détail': '150 x 150 x 50.5 mm, 1.2 kg' },
          { 'Caractéristique': "Système d'exploitation", 'Détail': 'NVIDIA DGX OS (basé sur Ubuntu)' },
          { 'Caractéristique': 'Bruit (ECMA-109)', 'Détail': '35 dB de puissance acoustique à pleine charge GPU, 19 dB au repos' },
          { 'Caractéristique': 'Taille de modèles annoncée par NVIDIA', 'Détail': "Inférence jusqu'à 200B (128 Go) ou 100B (64 Go) ; fine-tuning jusqu'à 70B ; 400B sur deux machines de 128 Go ; 700B sur quatre" },
        ],
        note: "Toutes les lignes proviennent de [la page produit du DGX Spark de NVIDIA](https://www.nvidia.com/en-us/products/workstations/dgx-spark/). NVIDIA indique que des grappes de deux ou trois systèmes peuvent utiliser un câble QSFP direct et que quatre systèmes nécessitent un commutateur 200 GbE externe. La même page propose aussi un HPC Developer Kit qui relie quatre systèmes en anneau sans commutateur. La page n'indique pas de nombre de cœurs CUDA.",
      },
      evidence: {
        id: 'evidence',
        title: 'Ce que montrent les tests indépendants',
        content: [
          "**Le duel direct avec des chiffres publiés que nous avons trouvé est [le test du Ryzen AI Halo par StorageReview](https://www.storagereview.com/review/amd-ryzen-ai-halo-review-a-dual-os-200b-parameter-desktop-takes-on-the-dgx-spark), publié le 2026-07-06, où le Spark a mené dans les 18 scénarios vLLM.** Le test a utilisé du service en ligne sous Linux avec un lot de 64 sur six modèles, dont GPT OSS 120B. Le Spark était devant d'environ 1.9x à 13.4x dans 16 scénarios et d'environ 11-12 % dans deux exécutions à décodage dominant. Le même test note que le Ryzen AI Halo n'a qu'un seul port 10GbE et aucune interconnexion 200G.",
          "**[Le test de lancement de ServeTheHome](https://www.servethehome.com/nvidia-dgx-spark-review-the-gb10-machine-is-so-freaking-cool/3/), publié le 2025-10-14, a mesuré 14.48 tokens par seconde pour gpt-oss 120B avec Ollama non optimisé, et souvent plus de 49 pour gpt-oss 20B.** Il décrit un échantillon précoce, signale des problèmes d'affichage, et n'a été réalisé que sous Linux. Des lecteurs ont mis en doute le chiffre du 120B dans les commentaires : voyez-y une valeur de sortie d'usine, pas un plafond.",
          "Tom's Hardware a publié un [test du DGX Spark](https://www.tomshardware.com/pc-components/gpus/nvidia-dgx-spark-review/4) dont le titre affirme que le Spark bat le Ryzen AI Max+ 395 ; nous n'en citons aucun chiffre. Les résultats publiés évoluent aussi avec le moteur d'exécution et la version du logiciel.",
        ],
      },
      fit: {
        id: 'fit',
        title: "À qui il convient, et qui devrait s'abstenir",
        content:
          '**Le DGX Spark convient aux développeurs qui ont besoin de CUDA, de la pile logicielle IA de NVIDIA, du fine-tuning jusqu\'à 70B paramètres ou d\'un cluster de deux machines, et qui travaillent sous Linux.** Il convient moins à ceux qui veulent Windows, le prix par gigaoctet de mémoire le plus bas ou un PC polyvalent. Pour le comparer aux cartes graphiques, aux Mac et aux autres mini-PC selon la mémoire, consultez le [guide matériel des LLM locaux](/fr/local-llms/local-llm-hardware-guide).',
        items: [
          "Choisissez-le si votre flux de travail dépend de CUDA ou du logiciel IA de NVIDIA, et si vous pouvez travailler sous Linux.",
          "Choisissez-le si vous comptez relier deux machines par les ports de 200 Gbit/s pour des modèles plus grands.",
          "Choisissez-le pour des expériences de fine-tuning ; NVIDIA indique une prise en charge jusqu'à 70B de paramètres.",
          "Évitez-le si vous avez besoin de Windows ou de plus de 128 Go ; le Ryzen AI Halo indique Windows 11, et le Framework Desktop propose une configuration de 192 Go en précommande.",
          "Évitez-le si le prix par gigaoctet de mémoire décide de l'achat ; le tableau des prix sourcés montre de combien il a bougé.",
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'Alternatives de la même classe',
        items: [
          "[Ryzen AI Halo](/fr/local-llms/amd-ryzen-ai-halo-local-ai-workstation) : plateforme développeur de 128 Go d'AMD avec Windows 11 ou Linux, mais un seul port 10GbE et plus lente dans le test de service de StorageReview.",
          "[Framework Desktop](/fr/local-llms/framework-desktop-local-ai-workstation) : propose une configuration de 192 Go en précommande dans un boîtier de 4.5 L, selon [Framework](https://frame.work/desktop) ; l'état des lots figure sur sa page.",
          "[Stations de travail IA locales : AMD Strix Halo contre NVIDIA DGX Spark](/fr/local-llms/local-ai-workstations-strix-halo-vs-dgx-spark) : le comparatif de catégorie de toutes les machines de cette classe.",
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'NVIDIA DGX Spark face à deux alternatives',
        content:
          '**La DGX Spark embarque un adaptateur 200 Gbit/s pour le clustering ; l’AMD Ryzen AI Halo a un port 10GbE et était annoncée à $3,999 en juillet 2026.** Chaque prix porte sa date de publication. Pour les deux alternatives, nous n’avons trouvé aucun prix français vérifié : ils sont indiqués en dollars.',
        columns: ['Machine', 'Mémoire', 'Bande passante', 'Prix US et date', 'Système'],
        rows: [
          { 'Machine': 'NVIDIA DGX Spark', 'Mémoire': '128 Go', 'Bande passante': '273 Go/s', 'Prix US et date': '$6,950 (2026-10-03)', 'Système': 'DGX OS (Linux)' },
          { 'Machine': 'AMD Ryzen AI Halo', 'Mémoire': '128 Go', 'Bande passante': '256 Go/s', 'Prix US et date': '$3,999 (2026-07-06)', 'Système': 'Windows 11 ou Linux' },
          { 'Machine': 'Framework Desktop', 'Mémoire': '192 Go', 'Bande passante': '273 Go/s', 'Prix US et date': '$6,799 (2026-10-01)', 'Système': 'Linux ; pas de Windows en 192 Go' },
        ],
      },
      buy: {
        id: 'buy',
        title: 'Où acheter la NVIDIA DGX Spark',
        content:
          '**Vous pouvez l’acheter via la page produit de NVIDIA, qui renvoie vers la Marketplace et les partenaires, ou chez un revendeur français.** Ce sont des liens simples, sans commission.',
        affiliateLinks: [
          machineBuyLink('nvidia-dgx-spark', 'iamnuc', 'fr', 'Offre IAMNUC'),
          machineBuyLink('nvidia-dgx-spark', 'nvidia', 'fr', 'Page produit NVIDIA'),
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Le DGX Spark peut-il fonctionner sous Windows ?',
            a: "NVIDIA indique DGX OS, qu'elle décrit comme basé sur Ubuntu, comme système d'exploitation. StorageReview décrit le Spark comme fonctionnant uniquement sous DGX OS, basé sur Linux.",
          },
          {
            q: 'Peut-on combiner deux DGX Spark ?',
            a: "Oui. NVIDIA indique que des grappes de deux ou trois systèmes peuvent se connecter par un câble QSFP direct, et qu'une grappe de quatre systèmes nécessite un commutateur 200 GbE externe. La même page propose aussi un HPC Developer Kit qui relie quatre systèmes en anneau sans commutateur.",
          },
          {
            q: 'Qui vend des versions OEM du DGX Spark ?',
            a: "NVIDIA cite Acer, ASUS, Dell, Gigabyte, HP et MSI comme partenaires du modèle de 64 Go.",
          },
          {
            q: 'Est-il bruyant ?',
            a: "NVIDIA indique une puissance acoustique moyenne pondérée A de 35 dB sous contrainte GPU maximale et de 19 dB au repos, mesurée selon ECMA-109.",
          },
          {
            q: 'Le modèle de 64 Go exécute-t-il le même logiciel ?',
            a: "Oui, selon NVIDIA. Il utilise la même puce GB10, le même DGX OS et la même pile logicielle IA, avec une limite indiquée de 100B de paramètres en inférence pour une seule machine.",
          },
          {
            q: 'Peut-on acheter une DGX Spark à moins de $6,950 ?',
            a: 'Oui, avec moins de mémoire : selon NVIDIA, les modèles OEM 64 Go débutent à $4,999. Le montant de $6,950 concerne le modèle 128 Go / 4 To aux États-Unis.',
          },
          {
            q: 'Une DGX Spark 128 Go ou deux de 64 Go ?',
            a: 'Une machine 128 Go coûte moins cher : deux de 64 Go débutent à $9,998 contre $6,950. Deux unités ajoutent une seconde puce GB10, et NVIDIA annonce pour la paire des modèles jusqu’à 200B paramètres.',
          },
          {
            q: 'La DGX Spark fait-elle tourner un modèle 70B ?',
            a: 'Oui côté mémoire : NVIDIA annonce l’inférence jusqu’à 200B paramètres sur 128 Go et le fine-tuning jusqu’à 70B. Nous n’avons trouvé aucune vitesse 70B mesurée et vérifiable, nous n’en citons donc pas.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[NVIDIA DGX Spark: Official Product Page](https://www.nvidia.com/en-us/products/workstations/dgx-spark/) — Caractéristiques, tailles de modèles annoncées, clustering et système d\'exploitation.',
          '[NVIDIA Blog: DGX Spark 64GB](https://blogs.nvidia.com/?p=98570) — Publié le 2026-10-02 : configuration de 64 Go, prix de départ de $4,999, six partenaires OEM, disponibilité le 2026-10-23.',
          '[NVIDIA Developer Forum: Price Change Announcement](https://forums.developer.nvidia.com/t/2-23-2026-price-change-announcement/361713) — Prix public conseillé de la Founders Edition relevé de $3,999 à $4,699, publié le 2026-02-25.',
          '[ServeTheHome: DGX Spark 64GB launched, 128GB price increases](https://servethehome.com/nvidia-dgx-spark-64gb-launched-and-big-128gb-gb10-price-increases) — Signalé le 2026-10-03 : 128 Go à $6,950 et prix de départ des modèles OEM de 64 Go.',
          '[StorageReview: AMD Ryzen AI Halo vs. DGX Spark](https://www.storagereview.com/review/amd-ryzen-ai-halo-review-a-dual-os-200b-parameter-desktop-takes-on-the-dgx-spark) — Comparaison de service vLLM publiée le 2026-07-06.',
          '[ServeTheHome: NVIDIA DGX Spark Review](https://www.servethehome.com/nvidia-dgx-spark-review-the-gb10-machine-is-so-freaking-cool/3/) — Test de lancement publié le 2025-10-14, avec des résultats Ollama non optimisés.',
          '[Tom\'s Hardware: NVIDIA DGX Spark Review](https://www.tomshardware.com/pc-components/gpus/nvidia-dgx-spark-review/4) — Test dont le titre compare le Spark au Ryzen AI Max+ 395.',
          '[IAMNUC : DGX Spark Founders Edition](https://iamnuc.com/fr/dgx-spark/23810-dgx-spark-3760153658165.html) — prix en France, relevé le 2027-01-01.',
          '[BornCity: Framework Desktop 192 GB](https://borncity.com/news/framework-desktop-bis-zu-192-gb-ram-und-preise-ab-6-799-us-dollar/) — prix de la configuration 192 Go, publié le 2026-10-01.',
          '[Framework Community: 192GB Framework Desktop open for pre-order](https://community.frame.work/t/192gb-framework-desktop-open-for-pre-order/85192) — 273 GB/s, Linux only, 2026-09-30.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      'headline': 'NVIDIA DGX Spark : prix et caractéristiques pour l\'IA locale',
      'description': 'NVIDIA DGX Spark prix : 128 Go dès 9 400 € TTC en France, $6,950 aux États-Unis, 64 Go dès $4,999. Specs pour l’IA locale, alternatives et avis.',
      'datePublished': '2026-10-31',
      'dateModified': '2027-01-01',
      'author': {
        '@type': 'Person',
        'name': 'Hans Kuepper',
        'sameAs': 'https://www.linkedin.com/in/hanskuepper/',
      },
      'publisher': {
        '@type': 'Organization',
        'name': 'PromptQuorum',
        'url': 'https://www.promptquorum.com',
      },
      'inLanguage': 'fr',
      'url': 'https://www.promptquorum.com/fr/local-llms/nvidia-dgx-spark-local-ai-workstation',
      'articleBody': 'La NVIDIA DGX Spark 128 Go est affichée en France à partir de 9 400 € TTC et coûte $6,950 aux États-Unis depuis octobre 2026 ; les modèles OEM 64 Go débutent à $4,999. Elle vaut l’achat si vous avez besoin de CUDA, de fine-tuning ou de clustering et travaillez sous Linux ; pour Windows ou un prix plus bas, voyez les alternatives ci-dessous.',
      'educationalLevel': 'Intermediate',
      'proficiencyLevel': 'Intermediate',
      'audience': { '@type': 'Audience', 'audienceType': "Acheteurs et développeurs qui envisagent le NVIDIA DGX Spark (GB10) comme station de travail IA locale" },
    },
  },
  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-31',
    dateModified: '2027-01-01',
    next_refresh_due: '2027-05-01',
    current_hardware_mentioned: [
      'NVIDIA DGX Spark',
      'NVIDIA GB10 Grace Blackwell Superchip',
      'AMD Ryzen AI Halo',
    ],
    designSkin: 'hub',
    affiliateDisclosure: true,
    theme: 'Overview & Reference',
    heroImage: '/images/nvidia-dgx-spark-local-ai-workstation-hero-ja.webp',
    title: 'ローカルAI向けNVIDIA DGX Sparkの価格と仕様',
    seoTitle: 'NVIDIA DGX Spark価格｜ローカルAI・4台連結',
    intro:
      'NVIDIA DGX Sparkは、GB10 Grace Blackwell Superchipを中核とする重さ1.2kgのデスクトップコンピュータで、128GBのユニファイドメモリと、複数台を接続するための200Gbps ConnectX-7ネットワークアダプタを備えています。机の上でCUDAとNVIDIAのAIソフトウェアスタックを使いたい開発者向けの製品です。発売後に価格が上昇しているため、下の価格表では各行に情報源を明記しています。',
    metaDescription:
      'NVIDIA DGX Sparkの価格：米国で128GB版は$6,950、64GB版は$4,999から。ローカルAI向けの仕様、代替機との比較、向いている人を解説。',
    twitterDescription:
      'ローカルAI向けNVIDIA DGX Spark：日付入りの米国価格、GB10の仕様、第三者テスト、代替機、向いている人。',
    readTime: '8分で読める',
    educationalLevel: 'Intermediate',
    audience: 'ローカルAIワークステーションとしてNVIDIA DGX Spark（GB10）を検討している購入者と開発者',
    primaryTerm: 'NVIDIA DGX Spark',
    targetKeywords: [
      'nvidia dgx spark',
      'dgx spark 価格',
      'dgx spark スペック',
      'gb10 ローカルai',
      'dgx spark vs ryzen ai halo',
    ],
    leadAnswerBlock:
      '**NVIDIA DGX Sparkの128GB版は米国で2026年10月から$6,950、64GBのOEM版は$4,999からです。CUDA、ファインチューニング、複数台接続が必要でLinuxを使える人には買う価値があり、Windowsや低価格を重視する人は下の代替機を検討してください。**',
    quickAnswerTop: {
      ja: {
        question: 'ローカルAI向けにNVIDIA DGX Sparkを買う価値はありますか？',
        answer:
          'CUDAやNVIDIAのソフトウェアスタック、2台クラスタリングが必要で、Linuxを使える開発者に向いています。Windowsを使いたい人や、メモリ容量あたりの価格を重視する人にはあまり向きません。発売後に価格が上昇しているため、まず最新の掲載価格を比較してください。',
        bullets: [
          'ハードウェア: GB10、Arm 20コア、273GB/sの128GBユニファイドメモリ',
          '価格：米国で128GB版$6,950（2026-10-03）、64GBのOEM版は$4,999から',
          'StorageReviewのvLLMテスト（2026-07-06）：バッチ64の18シナリオすべてでSparkがRyzen AI Haloを上回る',
          'NVIDIAはOSとしてDGX OS（Ubuntuベース）を挙げており、Windowsの記載はなし',
        ],
        updatedDate: '2027-01',
      },
    },
    toc: [
      { label: '重要ポイント', anchor: 'tldr' },
      { label: 'NVIDIA DGX Sparkの価格と入手性', anchor: 'pricing' },
      { label: 'NVIDIA DGX Sparkとは', anchor: 'overview' },
      { label: 'NVIDIA DGX Sparkの仕様', anchor: 'specs' },
      { label: '独立した報道が示すこと', anchor: 'evidence' },
      { label: '向いている人と見送るべき人', anchor: 'fit' },
      { label: '同じクラスの代替機', anchor: 'alternatives' },
      { label: 'NVIDIA DGX Sparkと代替2機種の比較', anchor: 'comparison' },
      { label: 'NVIDIA DGX Sparkの購入先', anchor: 'buy' },
      { label: 'FAQ', anchor: 'faq' },
      { label: '情報源', anchor: 'sources' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'NVIDIA DGX Sparkは、128GBのユニファイドメモリを搭載したコンパクトなGB10デスクトップで、CUDAとクラスタリングが必要な開発者向けですが、価格は発売時を大きく上回っています。' },
      { type: 'plain-terms', content: 'このページはNVIDIAの仕様とサードパーティの報道に基づいており、PromptQuorumはこのマシンをテストしていません。ユニファイドメモリとは、プロセッサとグラフィックスが1つのRAMプールを共有する仕組みで、グラフィックスカード自身のメモリに収まらないモデルでも読み込めます。' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '重要ポイント',
        isTldr: true,
        items: [
          'メモリ: 256ビットバス上の128GB LPDDR5xで273GB/s。NVIDIAは最大200Bパラメータのモデルの推論に対応すると述べています。',
          '価格：米国で128GB版は$6,950、64GBのOEM版は$4,999から。',
          '速度: StorageReviewのvLLMサービングテストでは、バッチ64の18シナリオすべてでSparkがAMD Ryzen AI Haloを上回りました。',
          'クラスタリング: 2つのQSFPポートを備えた200GbpsのConnectX-7で機器を接続できます。NVIDIAは4台で700Bパラメータに対応すると述べています。',
          'ソフトウェア: NVIDIAはOSとしてDGX OS（Ubuntuベース）を挙げています。Windowsが必要な人は、下の代替機を検討してください。',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'NVIDIA DGX Sparkの価格と入手性',
        itemHeadings: true,
        content:
          '**NVIDIA DGX Sparkの128GB版は米国で$6,950、64GBのOEM版は$4,999からです。** 価格は米ドル表記です。日本での価格は地域や販売店によって異なります。このクラスの全機種の比較は[ローカルAIワークステーション：Strix HaloとDGX Spark](/ja/local-llms/local-ai-workstations-strix-halo-vs-dgx-spark)をご覧ください。',
        columns: ['構成', '価格', '情報源と日付', '状況'],
        rows: [
          { '構成': '128GB / 4TB、米国', '価格': '$6,950', '情報源と日付': 'ServeTheHome、2026-10-03', '状況': '現在の米国価格' },
          { '構成': '64GB（OEMのみ）、米国', '価格': '$4,999から', '情報源と日付': 'NVIDIAブログ、2026-10-02', '状況': '2026-10-23から6社が販売' },
          { '構成': 'Founders Edition 128GB、米国', '価格': '$4,699', '情報源と日付': 'NVIDIA開発者フォーラム、2026-02-25', '状況': '2026年10月に改定' },
          { '構成': '発売時価格 128GB、米国', '価格': '$3,999', '情報源と日付': 'NVIDIA開発者フォーラム、2026-02-25', '状況': '改定済み' },
        ],
        note: 'NVIDIAの製品ページには価格が載っておらず、NVIDIA Marketplaceと小売パートナーへ案内しています。[ITmedia PC USER](https://www.itmedia.co.jp/pcuser/articles/2610/02/news072.html)は2026-10-02の時点で、日本国内価格の改定は発表されていないと報じています。',
      },
      overview: {
        id: 'overview',
        title: 'NVIDIA DGX Sparkとは',
        content: [
          '**DGX SparkはNVIDIAの小型デスクトップAIコンピュータで、GB10 Grace Blackwell Superchipを中核としています。20コアのArm CPUとBlackwell GPUが1つのメモリプールを共有する構成です。** NVIDIAはFounders EditionをNVIDIA Marketplaceと小売パートナー経由で販売しており、同じプラットフォームのOEM版はパートナー各社から提供されます。',
          '2026-10-02、NVIDIAはAcer、ASUS、Dell、Gigabyte、HP、MSIのみが販売する64GB構成を発表し、2026-10-23から入手可能になりました。128GB版と同じGB10チップ、DGX OS、ソフトウェアスタックを使用します。',
        ],
      },
      specs: {
        id: 'specs',
        title: 'NVIDIA DGX Sparkの仕様',
        itemHeadings: true,
        columns: ['項目', '詳細'],
        rows: [
          { '項目': 'プロセッサ', '詳細': 'Arm 20コア: Cortex-X925が10 + Cortex-A725が10' },
          { '項目': 'GPU', '詳細': 'Blackwell、第5世代Tensor Core、第4世代RT Core' },
          { '項目': 'AI性能', '詳細': '最大1 PFLOP FP4（理論値、スパース性利用時）' },
          { '項目': 'メモリ', '詳細': '128GB LPDDR5xユニファイド。64GB版はOEMパートナー経由のみ' },
          { '項目': 'メモリバスと帯域幅', '詳細': '256ビット、273GB/s' },
          { '項目': 'ストレージ', '詳細': '最大4TB NVMe M.2、自己暗号化' },
          { '項目': 'ネットワーク', '詳細': 'ConnectX-7 200Gbps（QSFP×2）、10GbE RJ-45、Wi-Fi 7、Bluetooth 5.4' },
          { '項目': 'ポートとディスプレイ', '詳細': 'USB-C×4、HDMI 2.1a×1、USB-C経由で最大DisplayPort×3' },
          { '項目': '電源', '詳細': '240W電源。GB10のTDPは140W' },
          { '項目': 'サイズと重量', '詳細': '150 x 150 x 50.5 mm、1.2kg' },
          { '項目': 'オペレーティングシステム', '詳細': 'NVIDIA DGX OS（Ubuntuベース）' },
          { '項目': '騒音（ECMA-109）', '詳細': 'GPU最大負荷時の音響パワー35 dB、アイドル時19 dB' },
          { '項目': 'NVIDIAが示すモデルサイズ', '詳細': '推論は最大200B（128GB）または100B（64GB）、ファインチューニングは最大70B、128GB機2台で400B、4台で700B' },
        ],
        note: 'すべての行は[NVIDIAのDGX Spark製品ページ](https://www.nvidia.com/en-us/products/workstations/dgx-spark/)に基づいています。NVIDIAは、2台または3台のクラスタは直接QSFPケーブルで接続でき、4台には外部の200GbEスイッチが必要だと述べています。同じページには、4台をスイッチなしでリング接続するHPC Developer Kitも掲載されています。同ページにCUDAコア数の記載はありません。',
      },
      evidence: {
        id: 'evidence',
        title: '独立した報道が示すこと',
        content: [
          '**数値が公開されている直接比較で確認できたのは、2026-07-06公開の[StorageReviewによるRyzen AI Haloのレビュー](https://www.storagereview.com/review/amd-ryzen-ai-halo-review-a-dual-os-200b-parameter-desktop-takes-on-the-dgx-spark)のみで、vLLMの18シナリオすべてでSparkが上回りました。** テストはLinux上でバッチ64のオンラインサービングを行い、GPT OSS 120Bを含む6つのモデルを使用しています。Sparkは16シナリオで約1.9倍〜13.4倍、デコード中心の2つの実行では約11〜12%の差をつけました。同レビューは、Ryzen AI Haloには10GbEポートが1つしかなく、200Gのファブリックがないことにも触れています。',
          '**2025-10-14公開の[ServeTheHomeのローンチ時レビュー](https://www.servethehome.com/nvidia-dgx-spark-review-the-gb10-machine-is-so-freaking-cool/3/)は、チューニングなしのOllamaでgpt-oss 120Bが毎秒14.48トークン、gpt-oss 20Bがしばしば49超と測定しています。** 初期サンプルによるテストで、ディスプレイ出力に問題があったと報告しており、テストはLinuxのみです。コメント欄では120Bの数値に疑問を呈する読者もいたため、上限ではなく、初期設定のままの数値として扱ってください。',
          'Tom\'s Hardwareは、見出しでSparkがRyzen AI Max+ 395を上回るとする[DGX Sparkのレビュー](https://www.tomshardware.com/pc-components/gpus/nvidia-dgx-spark-review/4)を公開していますが、数値は引用していません。公開されている結果は、ランタイムやソフトウェアのバージョンによっても変わります。',
        ],
      },
      fit: {
        id: 'fit',
        title: '向いている人と見送るべき人',
        content:
          '**DGX Sparkは、CUDAやNVIDIAのAIソフトウェア、70Bパラメータまでのファインチューニング、2台クラスタを必要とし、Linuxで作業できる開発者に向いています。** Windowsや1GBあたりの最安価格、汎用PCを求める人には、あまり向きません。メモリ容量別にGPU、Mac、他のミニPCと比べるには、[ローカルLLMのハードウェアガイド](/ja/local-llms/local-llm-hardware-guide)をご覧ください。',
        items: [
          'ワークフローがCUDAやNVIDIAのAIソフトウェアに依存しており、Linuxで作業できるなら選んでください。',
          '大きなモデルのために、200Gbpsポートで2台を接続する予定があるなら選んでください。',
          'ファインチューニングの実験にも向いています。NVIDIAは最大70Bパラメータまで対応すると述べています。',
          'Windowsが必要な場合や、128GBを超えるメモリが必要な場合は見送ってください。Ryzen AI HaloはWindows 11に対応し、Framework Desktopは192GB構成を予約受付中です。',
          'メモリ容量あたりの価格が購入の決め手なら見送ってください。出典付きの価格表を見れば、どれだけ上昇したかがわかります。',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: '同じクラスの代替機',
        items: [
          '[Ryzen AI Halo](/ja/local-llms/amd-ryzen-ai-halo-local-ai-workstation): AMD自身の128GB開発者向けプラットフォーム。Windows 11またはLinuxに対応しますが、10GbEポートは1つで、StorageReviewのサービングテストではDGX Sparkより低速でした。',
          '[Framework Desktop](/ja/local-llms/framework-desktop-local-ai-workstation): [Framework](https://frame.work/desktop)によると、4.5Lの筐体で192GB構成を予約受付中。バッチの状況は同ページに記載しています。',
          '[ローカルAIワークステーション: Strix Halo vs. DGX Spark](/ja/local-llms/local-ai-workstations-strix-halo-vs-dgx-spark): このクラスの全機種を比較したカテゴリページ。',
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'NVIDIA DGX Sparkと代替2機種の比較',
        content:
          '**DGX Sparkはクラスタ用の200Gbpsアダプタを備えています。AMD Ryzen AI Haloは10GbEポート1基で、2026年7月に$3,999と報じられました。** 各価格には報道日を付けています。代替2機種は日本での確認済み価格が見つからないため、米ドルで示しています。',
        columns: ['機種', 'メモリ', '帯域幅', '米国価格と日付', 'OS'],
        rows: [
          { '機種': 'NVIDIA DGX Spark', 'メモリ': '128GB', '帯域幅': '273GB/s', '米国価格と日付': '$6,950（2026-10-03）', 'OS': 'DGX OS（Linux）' },
          { '機種': 'AMD Ryzen AI Halo', 'メモリ': '128GB', '帯域幅': '256GB/s', '米国価格と日付': '$3,999（2026-07-06）', 'OS': 'Windows 11またはLinux' },
          { '機種': 'Framework Desktop', 'メモリ': '192GB', '帯域幅': '273GB/s', '米国価格と日付': '$6,799（2026-10-01）', 'OS': 'Linux（192GB版はWindowsなし）' },
        ],
      },
      buy: {
        id: 'buy',
        title: 'NVIDIA DGX Sparkの購入先',
        content:
          '**NVIDIAの製品ページから、NVIDIA Marketplaceと小売パートナーに進んで購入できます。** 手数料の発生しない通常のリンクです。',
        affiliateLinks: [
          machineBuyLink('nvidia-dgx-spark', 'nvidia', 'ja', 'NVIDIA製品ページ'),
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'DGX SparkでWindowsは動きますか？',
            a: 'NVIDIAはOSとしてDGX OS（Ubuntuベースと説明）を挙げています。StorageReviewも、SparkはLinuxベースのDGX OSでのみ動作すると記しています。',
          },
          {
            q: 'DGX Sparkを2台組み合わせられますか？',
            a: 'はい。NVIDIAは、2台または3台のクラスタは直接QSFPケーブルで接続でき、4台のクラスタには外部の200GbEスイッチが必要だと述べています。同じページには、4台をスイッチなしでリング接続するHPC Developer Kitも掲載されています。',
          },
          {
            q: 'DGX SparkのOEM版はどこが販売していますか？',
            a: 'NVIDIAは、64GBモデルのパートナーとしてAcer、ASUS、Dell、Gigabyte、HP、MSIを挙げています。',
          },
          {
            q: '動作音はどれくらいですか？',
            a: 'NVIDIAは、ECMA-109に基づく測定で、GPU最大負荷時のA特性音響パワー平均が35 dB、アイドル時が19 dBだと述べています。',
          },
          {
            q: '64GBモデルでも同じソフトウェアが動きますか？',
            a: 'NVIDIAによれば、はい。同じGB10チップ、DGX OS、AIソフトウェアスタックを使用し、1台あたりの推論の上限は100Bパラメータとされています。',
          },
          {
            q: 'DGX Sparkは$6,950より安く買えますか？',
            a: 'メモリを減らせば可能です。NVIDIAによると64GBのOEM版は$4,999からです。$6,950は米国の128GB / 4TB版の価格です。',
          },
          {
            q: '128GB版1台と64GB版2台ではどちらがよいですか？',
            a: '128GB版1台の方が安く済みます。64GB版2台は$9,998から、128GB版は$6,950です。2台構成ではGB10チップがもう1基増え、NVIDIAは2台で最大200Bパラメータのモデルに対応するとしています。',
          },
          {
            q: 'DGX Sparkで70Bモデルは動きますか？',
            a: 'メモリ上は可能です。NVIDIAは128GBで最大200Bパラメータの推論と、70Bまでのファインチューニングに対応するとしています。検証できる70Bの実測速度は見つからなかったため、記載していません。',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[NVIDIA DGX Spark: Official Product Page](https://www.nvidia.com/en-us/products/workstations/dgx-spark/)：仕様、モデルサイズの主張、クラスタリング、OS。',
          '[NVIDIA Blog: DGX Spark 64GB](https://blogs.nvidia.com/?p=98570)：2026-10-02公開: 64GB構成、$4,999からの価格、OEMパートナー6社、2026-10-23入手可能。',
          '[NVIDIA Developer Forum: Price Change Announcement](https://forums.developer.nvidia.com/t/2-23-2026-price-change-announcement/361713)：Founders EditionのMSRPを$3,999から$4,699へ引き上げ、2026-02-25投稿。',
          '[ServeTheHome: DGX Spark 64GB launched, 128GB price increases](https://servethehome.com/nvidia-dgx-spark-64gb-launched-and-big-128gb-gb10-price-increases)：2026-10-03の報道: 128GB版$6,950とOEM 64GB版の開始価格。',
          '[StorageReview: AMD Ryzen AI Halo vs. DGX Spark](https://www.storagereview.com/review/amd-ryzen-ai-halo-review-a-dual-os-200b-parameter-desktop-takes-on-the-dgx-spark)：2026-07-06公開のvLLMサービング比較。',
          '[ServeTheHome: NVIDIA DGX Spark Review](https://www.servethehome.com/nvidia-dgx-spark-review-the-gb10-machine-is-so-freaking-cool/3/)：2025-10-14公開のローンチ時レビュー。チューニングなしのOllama結果を掲載。',
          '[Tom\'s Hardware: NVIDIA DGX Spark Review](https://www.tomshardware.com/pc-components/gpus/nvidia-dgx-spark-review/4)：見出しでSparkとRyzen AI Max+ 395を比較するレビュー。',
          '[ITmedia PC USER：DGX Sparkの64GB版と価格改定](https://www.itmedia.co.jp/pcuser/articles/2610/02/news072.html) — 2026-10-02。日本国内価格の改定は未発表と報道。',
          '[BornCity: Framework Desktop 192 GB](https://borncity.com/news/framework-desktop-bis-zu-192-gb-ram-und-preise-ab-6-799-us-dollar/) — 192GB構成の価格、2026-10-01公開。',
          '[Framework Community: 192GB Framework Desktop open for pre-order](https://community.frame.work/t/192gb-framework-desktop-open-for-pre-order/85192) — 273 GB/s, Linux only, 2026-09-30.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      'headline': 'ローカルAI向けNVIDIA DGX Sparkの価格と仕様',
      'description': 'NVIDIA DGX Sparkの価格：米国で128GB版は$6,950、64GB版は$4,999から。ローカルAI向けの仕様、代替機との比較、向いている人を解説。',
      'datePublished': '2026-10-31',
      'dateModified': '2027-01-01',
      'author': {
        '@type': 'Person',
        'name': 'Hans Kuepper',
        'sameAs': 'https://www.linkedin.com/in/hanskuepper/',
      },
      'publisher': {
        '@type': 'Organization',
        'name': 'PromptQuorum',
        'url': 'https://www.promptquorum.com',
      },
      'inLanguage': 'ja',
      'url': 'https://www.promptquorum.com/ja/local-llms/nvidia-dgx-spark-local-ai-workstation',
      'articleBody': 'NVIDIA DGX Sparkの128GB版は米国で2026年10月から$6,950、64GBのOEM版は$4,999からです。CUDA、ファインチューニング、複数台接続が必要でLinuxを使える人には買う価値があり、Windowsや低価格を重視する人は下の代替機を検討してください。',
      'educationalLevel': 'Intermediate',
      'proficiencyLevel': 'Intermediate',
      'audience': { '@type': 'Audience', 'audienceType': 'ローカルAIワークステーションとしてNVIDIA DGX Spark（GB10）を検討している購入者と開発者' },
    },
  },
  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-31',
    dateModified: '2027-01-01',
    next_refresh_due: '2027-05-01',
    current_hardware_mentioned: [
      'NVIDIA DGX Spark',
      'NVIDIA GB10 Grace Blackwell Superchip',
      'AMD Ryzen AI Halo',
    ],
    designSkin: 'hub',
    affiliateDisclosure: true,
    theme: 'Overview & Reference',
    heroImage: '/images/nvidia-dgx-spark-local-ai-workstation-hero-zh.webp',
    title: '用于本地AI的NVIDIA DGX Spark价格与规格',
    seoTitle: 'NVIDIA DGX Spark价格与本地AI：最多四台互联',
    intro:
      'NVIDIA DGX Spark是一台重1.2 kg的桌面电脑，搭载GB10 Grace Blackwell Superchip，配有128 GB统一内存和一块200 Gbps的ConnectX-7网络适配器，可用于多台机器互联。它面向希望在桌面上使用CUDA和NVIDIA AI软件栈的开发者。自发布以来其价格已经上涨，因此下方价格表为每一行都标注了来源。',
    metaDescription:
      'NVIDIA DGX Spark价格：美国128 GB版$6,950，64 GB版$4,999起。介绍本地AI相关规格、两款替代机型对比，以及哪些用户适合购买。',
    twitterDescription:
      '用于本地AI的NVIDIA DGX Spark：带日期的美国价格、GB10规格、第三方测试、替代机型与适合人群。',
    readTime: '阅读约8分钟',
    educationalLevel: 'Intermediate',
    audience: '正在考虑将NVIDIA DGX Spark (GB10) 用作本地AI工作站的买家和开发者',
    primaryTerm: 'NVIDIA DGX Spark',
    targetKeywords: [
      'nvidia dgx spark',
      'dgx spark 价格',
      'dgx spark 规格',
      'gb10 本地ai',
      'dgx spark 对比 ryzen ai halo',
    ],
    leadAnswerBlock:
      '**NVIDIA DGX Spark的128 GB版自2026年10月起在美国售价$6,950，64 GB的OEM版本$4,999起。如果你需要CUDA、微调或多机互联，并且使用Linux，它值得购买；若需要Windows或更低价格，请看下面的替代机型。**',
    quickAnswerTop: {
      zh: {
        question: 'NVIDIA DGX Spark值得买来做本地AI吗？',
        answer:
          '它适合需要CUDA、NVIDIA软件栈或双机互联、且能使用Linux的开发者。对于想用Windows或在意每GB内存价格的买家，它就不那么合适。自发布以来价格已经上涨，请先对比当前报价。',
        bullets: [
          '硬件：GB10，20个Arm核心，128 GB统一内存，273 GB/s',
          '价格：美国128 GB版$6,950（2026-10-03）；64 GB OEM版$4,999起',
          'StorageReview的vLLM测试（2026-07-06）：Spark在批量64的全部18个场景中领先Ryzen AI Halo',
          'NVIDIA将DGX OS（基于Ubuntu）列为操作系统，未列出Windows',
        ],
        updatedDate: '2027-01',
      },
    },
    toc: [
      { label: '核心要点', anchor: 'tldr' },
      { label: 'NVIDIA DGX Spark价格与供货', anchor: 'pricing' },
      { label: 'NVIDIA DGX Spark是什么', anchor: 'overview' },
      { label: 'NVIDIA DGX Spark规格', anchor: 'specs' },
      { label: '独立报道显示了什么', anchor: 'evidence' },
      { label: '适合谁，谁该跳过', anchor: 'fit' },
      { label: '同级别的替代品', anchor: 'alternatives' },
      { label: 'NVIDIA DGX Spark与两款替代机型对比', anchor: 'comparison' },
      { label: '在哪里购买NVIDIA DGX Spark', anchor: 'buy' },
      { label: '常见问题', anchor: 'faq' },
      { label: '来源', anchor: 'sources' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'NVIDIA DGX Spark是一台配备128 GB统一内存的紧凑型GB10桌面机，面向需要CUDA和多机互联的开发者，其价格已远高于发布时的数字。' },
      { type: 'plain-terms', content: '本页依据NVIDIA的规格和第三方报道；PromptQuorum没有测试过这台机器。统一内存是指处理器和显卡共用同一块内存，因此装不进显卡自带显存的大模型仍然可以加载。' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '核心要点',
        isTldr: true,
        items: [
          '内存：128 GB LPDDR5x，256位总线，273 GB/s；NVIDIA声明可推理最高200B参数的模型。',
          '价格：美国128 GB版$6,950；64 GB OEM版$4,999起。',
          '速度：在StorageReview的vLLM服务测试中，Spark在批量64的全部18个场景中领先AMD Ryzen AI Halo。',
          '互联：200 Gbps 的 ConnectX-7（两个QSFP端口）可连接多台机器；NVIDIA声明四台系统可支持700B参数。',
          '软件：NVIDIA将DGX OS（基于Ubuntu）列为操作系统。需要Windows的买家应查看下方的替代品。',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'NVIDIA DGX Spark价格与供货',
        itemHeadings: true,
        content:
          '**NVIDIA DGX Spark的128 GB版在美国售价$6,950，64 GB的OEM版本$4,999起。** 下单前请查看实时报价，因为不同卖家价格不同。同级别全部机型对比见[本地AI工作站：Strix Halo与DGX Spark](/zh/local-llms/local-ai-workstations-strix-halo-vs-dgx-spark)。',
        columns: ['配置', '价格', '来源与日期', '状态'],
        rows: [
          { '配置': '128 GB / 4 TB，美国', '价格': '$6,950', '来源与日期': 'ServeTheHome，2026-10-03', '状态': '当前美国价格' },
          { '配置': '64 GB（仅OEM），美国', '价格': '$4,999起', '来源与日期': 'NVIDIA博客，2026-10-02', '状态': '2026-10-23起由六家OEM销售' },
          { '配置': 'Founders Edition 128 GB，美国', '价格': '$4,699', '来源与日期': 'NVIDIA开发者论坛，2026-02-25', '状态': '已于2026年10月调整' },
          { '配置': '发布价 128 GB，美国', '价格': '$3,999', '来源与日期': 'NVIDIA开发者论坛，2026-02-25', '状态': '已调整' },
        ],
        note: 'NVIDIA产品页面不显示价格，而是引导买家前往NVIDIA Marketplace和零售合作伙伴。',
      },
      overview: {
        id: 'overview',
        title: 'NVIDIA DGX Spark是什么',
        content: [
          '**DGX Spark是NVIDIA推出的小型桌面AI电脑，围绕GB10 Grace Blackwell Superchip打造：一颗20核Arm CPU和一颗Blackwell GPU共用同一块内存。** NVIDIA通过其官方商城和零售合作伙伴销售Founders Edition。同一平台的OEM版本由合作伙伴提供。',
          '2026-10-02，NVIDIA宣布推出一款64 GB配置，仅通过Acer、ASUS、Dell、Gigabyte、HP和MSI销售，2026-10-23起供货。它与128 GB机型使用相同的GB10芯片、DGX OS和软件栈。',
        ],
      },
      specs: {
        id: 'specs',
        title: 'NVIDIA DGX Spark规格',
        itemHeadings: true,
        columns: ['规格', '详情'],
        rows: [
          { '规格': '处理器', '详情': '20核Arm：10个Cortex-X925 + 10个Cortex-A725' },
          { '规格': 'GPU', '详情': 'Blackwell，第5代Tensor Core，第4代RT Core' },
          { '规格': 'AI性能', '详情': '最高1 PFLOP FP4（理论值，含稀疏性）' },
          { '规格': '内存', '详情': '128 GB LPDDR5x统一内存；64 GB仅通过OEM合作伙伴提供' },
          { '规格': '内存总线与带宽', '详情': '256位，273 GB/s' },
          { '规格': '存储', '详情': '最高4 TB NVMe M.2，自加密' },
          { '规格': '网络', '详情': 'ConnectX-7 200 Gbps（2个QSFP），10 GbE RJ-45，Wi-Fi 7，蓝牙5.4' },
          { '规格': '接口与显示', '详情': '4个USB-C，1个HDMI 2.1a，通过USB-C最多3路DisplayPort' },
          { '规格': '功耗', '详情': '240 W电源；GB10 TDP 140 W' },
          { '规格': '尺寸与重量', '详情': '150 x 150 x 50.5 mm，1.2 kg' },
          { '规格': '操作系统', '详情': 'NVIDIA DGX OS（基于Ubuntu）' },
          { '规格': '噪音 (ECMA-109)', '详情': 'GPU满载时声功率35 dB，空闲时19 dB' },
          { '规格': 'NVIDIA的模型规模声明', '详情': '推理最高200B（128 GB）或100B（64 GB）；微调最高70B；两台128 GB机器可达400B；四台可达700B' },
        ],
        note: '所有行均来自[NVIDIA的DGX Spark产品页面](https://www.nvidia.com/en-us/products/workstations/dgx-spark/)。NVIDIA声明，两台或三台系统组成的集群可使用直连QSFP线缆，四台则需要外置200 GbE交换机。同一页面还提供一款HPC Developer Kit，可将四台系统以环形直连，无需交换机。该页面没有给出CUDA核心数量。',
      },
      evidence: {
        id: 'evidence',
        title: '独立报道显示了什么',
        content: [
          '**我们找到的、有公开数据的正面对比，是[StorageReview对Ryzen AI Halo的评测](https://www.storagereview.com/review/amd-ryzen-ai-halo-review-a-dual-os-200b-parameter-desktop-takes-on-the-dgx-spark)（发布于2026-07-06），其中Spark在全部18个vLLM场景中领先。** 该测试在Linux上以批量64对六个模型（包括GPT OSS 120B）进行在线服务。Spark在16个场景中领先约1.9倍至13.4倍，在两个解码密集型运行中领先约11-12%。同一评测指出，Ryzen AI Halo只有一个10GbE端口，没有200G互联。',
          '**[ServeTheHome的发布评测](https://www.servethehome.com/nvidia-dgx-spark-review-the-gb10-machine-is-so-freaking-cool/3/)（发布于2025-10-14）测得未调优的Ollama运行gpt-oss 120B为每秒14.48个token，运行gpt-oss 20B则常常超过49。** 该评测使用的是早期样机，报告了显示方面的问题，且仅在Linux上测试。评论区的读者对120B的数字提出了质疑，因此请把它视为开箱即用的数字，而不是上限。',
          'Tom\'s Hardware发表了一篇[DGX Spark评测](https://www.tomshardware.com/pc-components/gpus/nvidia-dgx-spark-review/4)，其标题称Spark胜过Ryzen AI Max+ 395；本页不引用其中的数字。已发布的结果也会随运行时和软件版本而变化。',
        ],
      },
      fit: {
        id: 'fit',
        title: '适合谁，谁该跳过',
        content:
          '**DGX Spark适合需要CUDA、NVIDIA AI软件栈、最高70B参数微调或双机互联、且习惯使用Linux的开发者。** 如果你想要Windows、最低的每GB内存价格或通用电脑，它就不太合适。想按内存档位对比显卡、Mac和其他迷你主机，请参阅[本地LLM硬件指南](/zh/local-llms/local-llm-hardware-guide)。',
        items: [
          '如果你的工作流依赖CUDA或NVIDIA的AI软件，并且能在Linux下工作，就选它。',
          '如果你打算通过200 Gbps端口连接两台机器来运行更大的模型，就选它。',
          '如果要做微调实验，就选它；NVIDIA声明支持最高70B参数。',
          '如果你需要Windows或超过128 GB的内存，就跳过它；Ryzen AI Halo可选Windows 11，Framework Desktop则提供可预订的192 GB配置。',
          '如果每GB内存的价格是决定购买的因素，就跳过它；有来源的价格表显示了价格上涨的幅度。',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: '同级别的替代品',
        items: [
          '[Ryzen AI Halo](/zh/local-llms/amd-ryzen-ai-halo-local-ai-workstation)：AMD的128 GB开发者平台，可选Windows 11或Linux，但只有一个10GbE端口，在StorageReview的服务测试中速度较慢。',
          '[Framework Desktop](/zh/local-llms/framework-desktop-local-ai-workstation)：据[Framework](https://frame.work/desktop)介绍，提供4.5升机箱的192 GB预订配置；批次状态见其页面。',
          '[本地AI工作站：Strix Halo对比DGX Spark](/zh/local-llms/local-ai-workstations-strix-halo-vs-dgx-spark)：对这一类别所有机器的分类对比。',
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'NVIDIA DGX Spark与两款替代机型对比',
        content:
          '**DGX Spark配有用于集群的200 Gbps网络适配器；AMD Ryzen AI Halo只有一个10GbE接口，2026年7月报道价格为$3,999。** 每个价格都标注了报道日期。两款替代机型没有可核实的本地价格，因此以美元列出。',
        columns: ['机型', '内存', '带宽', '美国价格与日期', '操作系统'],
        rows: [
          { '机型': 'NVIDIA DGX Spark', '内存': '128 GB', '带宽': '273 GB/s', '美国价格与日期': '$6,950（2026-10-03）', '操作系统': 'DGX OS（Linux）' },
          { '机型': 'AMD Ryzen AI Halo', '内存': '128 GB', '带宽': '256 GB/s', '美国价格与日期': '$3,999（2026-07-06）', '操作系统': 'Windows 11或Linux' },
          { '机型': 'Framework Desktop', '内存': '192 GB', '带宽': '273 GB/s', '美国价格与日期': '$6,799（2026-10-01）', '操作系统': 'Linux；192 GB版无Windows' },
        ],
      },
      buy: {
        id: 'buy',
        title: '在哪里购买NVIDIA DGX Spark',
        content:
          '**可通过NVIDIA产品页面前往NVIDIA Marketplace和零售合作伙伴购买。** 这些是普通链接，不产生佣金。',
        affiliateLinks: [
          machineBuyLink('nvidia-dgx-spark', 'nvidia', 'zh', 'NVIDIA产品页面'),
        ],
      },
      faqSection: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'DGX Spark能运行Windows吗？',
            a: 'NVIDIA将DGX OS列为操作系统，并称其基于Ubuntu。StorageReview称Spark只运行基于Linux的DGX OS。',
          },
          {
            q: '两台DGX Spark可以组合使用吗？',
            a: '可以。NVIDIA声明，两台或三台系统组成的集群可以通过直连QSFP线缆连接，四台系统的集群则需要外置200 GbE交换机。同一页面还提供一款HPC Developer Kit，可将四台系统以环形直连，无需交换机。',
          },
          {
            q: '谁在销售DGX Spark的OEM版本？',
            a: 'NVIDIA将Acer、ASUS、Dell、Gigabyte、HP和MSI列为64 GB机型的合作伙伴。',
          },
          {
            q: '它的噪音大吗？',
            a: 'NVIDIA声明，按ECMA-109测量，GPU满载时平均A计权声功率为35 dB，空闲时为19 dB。',
          },
          {
            q: '64 GB机型运行相同的软件吗？',
            a: '是的，据NVIDIA称。它使用相同的GB10芯片、DGX OS和AI软件栈，单机推理的声明上限为100B参数。',
          },
          {
            q: '能以低于$6,950的价格买到DGX Spark吗？',
            a: '可以，但内存更小：NVIDIA称64 GB的OEM版本$4,999起。$6,950是美国128 GB / 4 TB版的价格。',
          },
          {
            q: '买一台128 GB版还是两台64 GB版？',
            a: '一台128 GB版更便宜：两台64 GB版$9,998起，而128 GB版为$6,950。两台会多一颗GB10芯片，NVIDIA称两台组合支持最多200B参数的模型。',
          },
          {
            q: 'DGX Spark能运行70B模型吗？',
            a: '从内存看可以：NVIDIA称128 GB支持最多200B参数的推理和最多70B的微调。我们没有找到可核实的70B实测速度，因此不给出数值。',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[NVIDIA DGX Spark: Official Product Page](https://www.nvidia.com/en-us/products/workstations/dgx-spark/)：规格、模型规模声明、集群互联和操作系统。',
          '[NVIDIA Blog: DGX Spark 64GB](https://blogs.nvidia.com/?p=98570)：发布于2026-10-02：64 GB配置、$4,999起售价、六家OEM合作伙伴、2026-10-23供货。',
          '[NVIDIA Developer Forum: Price Change Announcement](https://forums.developer.nvidia.com/t/2-23-2026-price-change-announcement/361713)：Founders Edition建议零售价从$3,999上调至$4,699，发布于2026-02-25。',
          '[ServeTheHome: DGX Spark 64GB launched, 128GB price increases](https://servethehome.com/nvidia-dgx-spark-64gb-launched-and-big-128gb-gb10-price-increases)：2026-10-03报道：128 GB为$6,950，以及64 GB OEM起售价。',
          '[StorageReview: AMD Ryzen AI Halo vs. DGX Spark](https://www.storagereview.com/review/amd-ryzen-ai-halo-review-a-dual-os-200b-parameter-desktop-takes-on-the-dgx-spark)：2026-07-06发布的vLLM服务对比。',
          '[ServeTheHome: NVIDIA DGX Spark Review](https://www.servethehome.com/nvidia-dgx-spark-review-the-gb10-machine-is-so-freaking-cool/3/)：2025-10-14发布的发布评测，含未调优的Ollama结果。',
          '[Tom\'s Hardware: NVIDIA DGX Spark Review](https://www.tomshardware.com/pc-components/gpus/nvidia-dgx-spark-review/4)：标题将Spark与Ryzen AI Max+ 395对比的评测。',
          '[BornCity: Framework Desktop 192 GB](https://borncity.com/news/framework-desktop-bis-zu-192-gb-ram-und-preise-ab-6-799-us-dollar/) — 192 GB配置价格，发布于2026-10-01。',
          '[Framework Community: 192GB Framework Desktop open for pre-order](https://community.frame.work/t/192gb-framework-desktop-open-for-pre-order/85192) — 273 GB/s, Linux only, 2026-09-30.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      'headline': '用于本地AI的NVIDIA DGX Spark价格与规格',
      'description': 'NVIDIA DGX Spark价格：美国128 GB版$6,950，64 GB版$4,999起。介绍本地AI相关规格、两款替代机型对比，以及哪些用户适合购买。',
      'datePublished': '2026-10-31',
      'dateModified': '2027-01-01',
      'author': {
        '@type': 'Person',
        'name': 'Hans Kuepper',
        'sameAs': 'https://www.linkedin.com/in/hanskuepper/',
      },
      'publisher': {
        '@type': 'Organization',
        'name': 'PromptQuorum',
        'url': 'https://www.promptquorum.com',
      },
      'inLanguage': 'zh',
      'url': 'https://www.promptquorum.com/zh/local-llms/nvidia-dgx-spark-local-ai-workstation',
      'articleBody': 'NVIDIA DGX Spark的128 GB版自2026年10月起在美国售价$6,950，64 GB的OEM版本$4,999起。如果你需要CUDA、微调或多机互联，并且使用Linux，它值得购买；若需要Windows或更低价格，请看下面的替代机型。',
      'educationalLevel': 'Intermediate',
      'proficiencyLevel': 'Intermediate',
      'audience': { '@type': 'Audience', 'audienceType': '正在考虑将NVIDIA DGX Spark (GB10) 用作本地AI工作站的买家和开发者' },
    },
  },
  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-31',
    dateModified: '2027-01-01',
    next_refresh_due: '2027-05-01',
    current_hardware_mentioned: [
      'NVIDIA DGX Spark',
      'NVIDIA GB10 Grace Blackwell Superchip',
      'AMD Ryzen AI Halo',
    ],
    designSkin: 'hub',
    affiliateDisclosure: true,
    theme: 'Overview & Reference',
    heroImage: '/images/nvidia-dgx-spark-local-ai-workstation-hero-es.webp',
    title: 'NVIDIA DGX Spark: precio y especificaciones para IA local',
    seoTitle: 'NVIDIA DGX Spark precio: IA local, clúster de hasta 4',
    intro:
      'La NVIDIA DGX Spark es un ordenador de sobremesa de 1.2 kg construido en torno al GB10 Grace Blackwell Superchip, con 128 GB de memoria unificada y un adaptador de red ConnectX-7 de 200 Gbps para enlazar equipos. Está dirigida a desarrolladores que quieren CUDA y el software de IA de NVIDIA en su escritorio. Su precio ha subido desde el lanzamiento, así que la tabla de precios de abajo cita una fuente para cada línea.',
    metaDescription:
      'NVIDIA DGX Spark precio: 128 GB por 7.999 € en España y $6,950 en EE. UU., 64 GB desde $4,999. Specs para IA local, alternativas y para quién es.',
    twitterDescription:
      'NVIDIA DGX Spark para IA local: precios con fecha en España y EE. UU., specs del GB10, pruebas de terceros, alternativas y para quién es.',
    readTime: '8 min de lectura',
    educationalLevel: 'Intermediate',
    audience: 'Compradores y desarrolladores que consideran la NVIDIA DGX Spark (GB10) como estación de trabajo de IA local',
    primaryTerm: 'NVIDIA DGX Spark',
    targetKeywords: [
      'nvidia dgx spark',
      'precio dgx spark',
      'especificaciones dgx spark',
      'gb10 ia local',
      'dgx spark vs ryzen ai halo',
    ],
    leadAnswerBlock:
      '**La NVIDIA DGX Spark de 128 GB cuesta 7.999 € en PcComponentes en España y $6,950 en EE. UU. desde octubre de 2026; los modelos OEM de 64 GB parten de $4,999. Merece la compra si necesitas CUDA, fine-tuning o clústeres y trabajas en Linux; si quieres Windows o pagar menos, mira las alternativas de abajo.**',
    quickAnswerTop: {
      es: {
        question: '¿Vale la pena comprar la NVIDIA DGX Spark para IA local?',
        answer:
          'Encaja con desarrolladores que necesitan CUDA, el software de NVIDIA o clustering de dos cajas, y que pueden usar Linux. Encaja peor con quienes quieren Windows o un precio bajo por gigabyte de memoria. Los precios han subido desde el lanzamiento, así que compara primero los anuncios actuales.',
        bullets: [
          'Hardware: GB10, 20 núcleos Arm, 128 GB de memoria unificada a 273 GB/s',
          'Precio: 7.999 € en España (2027-01-01); $6,950 por 128 GB en EE. UU. (2026-10-03); modelos OEM de 64 GB desde $4,999',
          'Prueba vLLM de StorageReview (2026-07-06): la Spark por delante del Ryzen AI Halo en los 18 escenarios con batch 64',
          'NVIDIA indica DGX OS (basado en Ubuntu) como sistema operativo; no menciona Windows',
        ],
        updatedDate: '2027-01',
      },
    },
    toc: [
      { label: 'Puntos clave', anchor: 'tldr' },
      { label: 'Precio de la NVIDIA DGX Spark y disponibilidad', anchor: 'pricing' },
      { label: 'Qué es la NVIDIA DGX Spark', anchor: 'overview' },
      { label: 'Especificaciones de la NVIDIA DGX Spark', anchor: 'specs' },
      { label: 'Qué muestran los informes independientes', anchor: 'evidence' },
      { label: 'Para quién es y quién debe descartarla', anchor: 'fit' },
      { label: 'Alternativas de la misma clase', anchor: 'alternatives' },
      { label: 'NVIDIA DGX Spark frente a dos alternativas', anchor: 'comparison' },
      { label: 'Dónde comprar la NVIDIA DGX Spark', anchor: 'buy' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
      { label: 'Fuentes', anchor: 'sources' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'La NVIDIA DGX Spark es un equipo de sobremesa compacto con GB10 y 128 GB de memoria unificada para desarrolladores que necesitan CUDA y clustering, a un precio que ha subido muy por encima del de lanzamiento.' },
      { type: 'plain-terms', content: 'Esta página se basa en las especificaciones de NVIDIA y en informes de terceros; PromptQuorum no ha probado la máquina. Memoria unificada significa que el procesador y los gráficos comparten un único conjunto de RAM, de modo que modelos demasiado grandes para la memoria propia de una tarjeta gráfica aún pueden cargarse.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Puntos clave',
        isTldr: true,
        items: [
          'Memoria: 128 GB de LPDDR5x en un bus de 256 bits a 273 GB/s; NVIDIA indica inferencia con modelos de hasta 200B parámetros.',
          'Precio: 128 GB por 7.999 € en España y $6,950 en EE. UU.; modelos OEM de 64 GB desde $4,999.',
          'Velocidad: en la prueba de servicio con vLLM de StorageReview, la Spark superó al AMD Ryzen AI Halo en los 18 escenarios con batch 64.',
          'Clustering: ConnectX-7 de 200 Gbps con dos puertos QSFP enlaza equipos; NVIDIA indica 700B parámetros con cuatro sistemas.',
          'Software: NVIDIA indica DGX OS (basado en Ubuntu) como sistema operativo. Quien necesite Windows debería mirar las alternativas de abajo.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Precio de la NVIDIA DGX Spark y disponibilidad',
        itemHeadings: true,
        content:
          '**La NVIDIA DGX Spark de 128 GB cuesta 7.999 € en PcComponentes en España y $6,950 en EE. UU.** Los modelos OEM de 64 GB parten de $4,999. Comprueba el anuncio antes de pedirla, porque el precio cambia según el vendedor. Para comparar todos los equipos de esta clase, consulta [Workstations de IA local: Strix Halo vs. DGX Spark](/es/local-llms/local-ai-workstations-strix-halo-vs-dgx-spark).',
        columns: ['Configuración', 'Precio', 'Fuente y fecha', 'Estado'],
        rows: [
          { 'Configuración': '128 GB / 4 TB, España', 'Precio': '7.999 €', 'Fuente y fecha': '[PcComponentes](https://www.pccomponentes.com/mini-pc-pc-sobremesa-nvidia-dgx-spark-gb10-128gb-4tb-ssd-nvidia-blackwell-dgx-os-wifi7-bluetooth-54), 2027-01-01', 'Estado': 'Precio de oferta a la lectura' },
          { 'Configuración': '128 GB / 4 TB, EE. UU.', 'Precio': '$6,950', 'Fuente y fecha': 'ServeTheHome, 2026-10-03', 'Estado': 'Precio actual en EE. UU.' },
          { 'Configuración': '64 GB (solo OEM), EE. UU.', 'Precio': 'Desde $4,999', 'Fuente y fecha': 'Blog de NVIDIA, 2026-10-02', 'Estado': 'Vía seis OEM desde 2026-10-23' },
          { 'Configuración': 'Founders Edition 128 GB, EE. UU.', 'Precio': '$4,699', 'Fuente y fecha': 'Foro de desarrolladores NVIDIA, 2026-02-25', 'Estado': 'Sustituido en octubre de 2026' },
          { 'Configuración': 'Precio de lanzamiento 128 GB, EE. UU.', 'Precio': '$3,999', 'Fuente y fecha': 'Foro de desarrolladores NVIDIA, 2026-02-25', 'Estado': 'Sustituido' },
        ],
        note: 'La página de producto de NVIDIA no muestra precio y remite a la NVIDIA Marketplace y a distribuidores asociados.',
      },
      overview: {
        id: 'overview',
        title: 'Qué es la NVIDIA DGX Spark',
        content: [
          '**La DGX Spark es el pequeño ordenador de IA de sobremesa de NVIDIA, construido en torno al GB10 Grace Blackwell Superchip: una CPU Arm de 20 núcleos y una GPU Blackwell que comparten un único conjunto de memoria.** NVIDIA vende una Founders Edition a través de su marketplace y de socios minoristas. Los socios ofrecen versiones OEM de la misma plataforma.',
          'El 2026-10-02 NVIDIA anunció una configuración de 64 GB que se vende solo a través de Acer, ASUS, Dell, Gigabyte, HP y MSI, disponible desde el 2026-10-23. Usa el mismo chip GB10, DGX OS y pila de software que el modelo de 128 GB.',
        ],
      },
      specs: {
        id: 'specs',
        title: 'Especificaciones de la NVIDIA DGX Spark',
        itemHeadings: true,
        columns: ['Especificación', 'Detalle'],
        rows: [
          { 'Especificación': 'Procesador', 'Detalle': 'Arm de 20 núcleos: 10 Cortex-X925 + 10 Cortex-A725' },
          { 'Especificación': 'GPU', 'Detalle': 'Blackwell, Tensor Cores de 5.ª gen., RT Cores de 4.ª gen.' },
          { 'Especificación': 'Rendimiento de IA', 'Detalle': 'Hasta 1 PFLOP en FP4 (teórico, con sparsity)' },
          { 'Especificación': 'Memoria', 'Detalle': '128 GB LPDDR5x unificada; 64 GB solo con socios OEM' },
          { 'Especificación': 'Bus de memoria y ancho de banda', 'Detalle': '256 bits, 273 GB/s' },
          { 'Especificación': 'Almacenamiento', 'Detalle': 'Hasta 4 TB NVMe M.2, autocifrado' },
          { 'Especificación': 'Red', 'Detalle': 'ConnectX-7 de 200 Gbps (2x QSFP), 10 GbE RJ-45, Wi-Fi 7, Bluetooth 5.4' },
          { 'Especificación': 'Puertos y pantalla', 'Detalle': '4x USB-C, 1x HDMI 2.1a, hasta 3x DisplayPort sobre USB-C' },
          { 'Especificación': 'Alimentación', 'Detalle': 'Fuente de 240 W; TDP del GB10 de 140 W' },
          { 'Especificación': 'Tamaño y peso', 'Detalle': '150 x 150 x 50.5 mm, 1.2 kg' },
          { 'Especificación': 'Sistema operativo', 'Detalle': 'NVIDIA DGX OS (basado en Ubuntu)' },
          { 'Especificación': 'Ruido (ECMA-109)', 'Detalle': '35 dB de potencia sonora con GPU a máxima carga, 19 dB en reposo' },
          { 'Especificación': 'Tamaños de modelo según NVIDIA', 'Detalle': 'Inferencia hasta 200B (128 GB) o 100B (64 GB); fine-tuning hasta 70B; 400B con dos cajas de 128 GB; 700B con cuatro' },
        ],
        note: 'Todas las filas proceden de la [página de producto de la DGX Spark de NVIDIA](https://www.nvidia.com/en-us/products/workstations/dgx-spark/). NVIDIA indica que los clústeres de dos o tres sistemas pueden usar un cable QSFP directo y que cuatro necesitan un switch externo de 200 GbE. La misma página ofrece además un HPC Developer Kit que une cuatro sistemas en anillo sin switch. La página no indica el número de núcleos CUDA.',
      },
      evidence: {
        id: 'evidence',
        title: 'Qué muestran los informes independientes',
        content: [
          '**El cara a cara con cifras publicadas que encontramos es la [reseña del Ryzen AI Halo de StorageReview](https://www.storagereview.com/review/amd-ryzen-ai-halo-review-a-dual-os-200b-parameter-desktop-takes-on-the-dgx-spark), publicada el 2026-07-06, en la que la Spark ganó en los 18 escenarios de vLLM.** La prueba usó servicio en línea en Linux con batch 64 y seis modelos, entre ellos GPT OSS 120B. La Spark fue más rápida entre aproximadamente 1.9x y 13.4x en 16 escenarios y en torno a un 11-12% en dos ejecuciones centradas en la decodificación. La misma reseña señala que el Ryzen AI Halo tiene un único puerto 10GbE y ninguna red de 200G.',
          '**La [reseña de lanzamiento de ServeTheHome](https://www.servethehome.com/nvidia-dgx-spark-review-the-gb10-machine-is-so-freaking-cool/3/), publicada el 2025-10-14, midió Ollama sin ajustes en 14.48 tokens por segundo con gpt-oss 120B y a menudo más de 49 con gpt-oss 20B.** Describe una muestra temprana, informa de problemas de pantalla, y probó solo Linux. Lectores en sus comentarios cuestionaron la cifra del 120B, así que tómala como un valor de fábrica, no como un techo.',
          'Tom\'s Hardware publicó una [reseña de la DGX Spark](https://www.tomshardware.com/pc-components/gpus/nvidia-dgx-spark-review/4) cuyo titular dice que la Spark supera al Ryzen AI Max+ 395; no citamos ninguna cifra de ella. Los resultados publicados también cambian según el runtime y la versión del software.',
        ],
      },
      fit: {
        id: 'fit',
        title: 'Para quién es y quién debe descartarla',
        content:
          '**La DGX Spark encaja con desarrolladores que necesitan CUDA, la pila de software de IA de NVIDIA, fine-tuning de hasta 70B parámetros o un clúster de dos equipos, y que trabajan en Linux.** Encaja menos con quien busca Windows, el menor precio por gigabyte de memoria o un PC de uso general. Para compararla por nivel de memoria con GPU, Mac y otros mini PC, consulta la [guía de hardware para LLM locales](/es/local-llms/local-llm-hardware-guide).',
        items: [
          'Elígela si tu flujo de trabajo depende de CUDA o del software de IA de NVIDIA y puedes trabajar en Linux.',
          'Elígela si piensas enlazar dos cajas con los puertos de 200 Gbps para modelos más grandes.',
          'Elígela para experimentos de fine-tuning; NVIDIA indica compatibilidad hasta 70B parámetros.',
          'Descártala si necesitas Windows o más de 128 GB; la Ryzen AI Halo incluye Windows 11 y la Framework Desktop ofrece una configuración de 192 GB en reserva.',
          'Descártala si el precio por gigabyte de memoria decide la compra; la tabla de precios con fuentes muestra cuánto se ha movido.',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'Alternativas de la misma clase',
        items: [
          '[Ryzen AI Halo](/es/local-llms/amd-ryzen-ai-halo-local-ai-workstation): la plataforma de desarrollo de 128 GB de AMD con Windows 11 o Linux, pero con un único puerto 10GbE y más lenta en la prueba de servicio de StorageReview.',
          '[Framework Desktop](/es/local-llms/framework-desktop-local-ai-workstation): ofrece una configuración de 192 GB en reserva en un chasis de 4.5 L, según [Framework](https://frame.work/desktop); el estado de los lotes está en su página.',
          '[Estaciones de trabajo de IA local: Strix Halo vs. DGX Spark](/es/local-llms/local-ai-workstations-strix-halo-vs-dgx-spark): la comparativa de categoría con todas las máquinas de esta clase.',
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'NVIDIA DGX Spark frente a dos alternativas',
        content:
          '**La DGX Spark incorpora un adaptador de 200 Gbps para clústeres; el AMD Ryzen AI Halo tiene un puerto 10GbE y se publicó a $3,999 en julio de 2026.** Cada precio indica su fecha de publicación. Para las dos alternativas no encontramos un precio verificado en España, por eso figuran en dólares.',
        columns: ['Equipo', 'Memoria', 'Ancho de banda', 'Precio EE. UU. y fecha', 'Sistema operativo'],
        rows: [
          { 'Equipo': 'NVIDIA DGX Spark', 'Memoria': '128 GB', 'Ancho de banda': '273 GB/s', 'Precio EE. UU. y fecha': '$6,950 (2026-10-03)', 'Sistema operativo': 'DGX OS (Linux)' },
          { 'Equipo': 'AMD Ryzen AI Halo', 'Memoria': '128 GB', 'Ancho de banda': '256 GB/s', 'Precio EE. UU. y fecha': '$3,999 (2026-07-06)', 'Sistema operativo': 'Windows 11 o Linux' },
          { 'Equipo': 'Framework Desktop', 'Memoria': '192 GB', 'Ancho de banda': '273 GB/s', 'Precio EE. UU. y fecha': '$6,799 (2026-10-01)', 'Sistema operativo': 'Linux; sin Windows en 192 GB' },
        ],
      },
      buy: {
        id: 'buy',
        title: 'Dónde comprar la NVIDIA DGX Spark',
        content:
          '**Puedes comprarla en PcComponentes o desde la página de producto de NVIDIA, que enlaza a la Marketplace y a distribuidores.** Son enlaces simples, sin comisión.',
        affiliateLinks: [
          machineBuyLink('nvidia-dgx-spark', 'pccomponentes', 'es', 'Ver en PcComponentes'),
          machineBuyLink('nvidia-dgx-spark', 'nvidia', 'es', 'Página de NVIDIA'),
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Puede la DGX Spark ejecutar Windows?',
            a: 'NVIDIA indica DGX OS, que describe como basado en Ubuntu, como sistema operativo. StorageReview describe la Spark como un equipo que ejecuta solo DGX OS, basado en Linux.',
          },
          {
            q: '¿Se pueden combinar dos DGX Spark?',
            a: 'Sí. NVIDIA indica que los clústeres de dos o tres sistemas pueden conectarse con un cable QSFP directo y que un clúster de cuatro sistemas necesita un switch externo de 200 GbE. La misma página ofrece además un HPC Developer Kit que une cuatro sistemas en anillo sin switch.',
          },
          {
            q: '¿Quién vende versiones OEM de la DGX Spark?',
            a: 'NVIDIA nombra a Acer, ASUS, Dell, Gigabyte, HP y MSI como socios del modelo de 64 GB.',
          },
          {
            q: '¿Qué tan ruidosa es?',
            a: 'NVIDIA indica una potencia sonora media ponderada A de 35 dB con la GPU a máxima carga y de 19 dB en reposo, medida según ECMA-109.',
          },
          {
            q: '¿El modelo de 64 GB ejecuta el mismo software?',
            a: 'Sí, según NVIDIA. Usa el mismo chip GB10, DGX OS y pila de software de IA, con un límite indicado de 100B parámetros para inferencia en una sola unidad.',
          },
          {
            q: '¿Se puede comprar una DGX Spark por menos de $6,950?',
            a: 'Sí, con menos memoria: según NVIDIA, los modelos OEM de 64 GB parten de $4,999. La cifra de $6,950 es del modelo de 128 GB / 4 TB en EE. UU.',
          },
          {
            q: '¿Una DGX Spark de 128 GB o dos de 64 GB?',
            a: 'Una de 128 GB sale más barata: dos de 64 GB parten de $9,998 frente a $6,950. Dos unidades añaden un segundo chip GB10, y NVIDIA indica modelos de hasta 200B parámetros para la pareja.',
          },
          {
            q: '¿Puede la DGX Spark ejecutar un modelo de 70B?',
            a: 'Por memoria sí: NVIDIA indica inferencia de hasta 200B parámetros en 128 GB y fine-tuning de hasta 70B. No encontramos ninguna velocidad medida con 70B que pudiéramos verificar, así que no damos ninguna.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[NVIDIA DGX Spark: Official Product Page](https://www.nvidia.com/en-us/products/workstations/dgx-spark/) — Especificaciones, tamaños de modelo indicados, clustering y sistema operativo.',
          '[NVIDIA Blog: DGX Spark 64GB](https://blogs.nvidia.com/?p=98570) — Publicado el 2026-10-02: configuración de 64 GB, precio inicial de $4,999, seis socios OEM, disponibilidad el 2026-10-23.',
          '[NVIDIA Developer Forum: Price Change Announcement](https://forums.developer.nvidia.com/t/2-23-2026-price-change-announcement/361713) — MSRP de la Founders Edition subido de $3,999 a $4,699, publicado el 2026-02-25.',
          '[ServeTheHome: DGX Spark 64GB launched, 128GB price increases](https://servethehome.com/nvidia-dgx-spark-64gb-launched-and-big-128gb-gb10-price-increases) — Informado el 2026-10-03: 128 GB a $6,950 y precio inicial OEM de 64 GB.',
          '[StorageReview: AMD Ryzen AI Halo vs. DGX Spark](https://www.storagereview.com/review/amd-ryzen-ai-halo-review-a-dual-os-200b-parameter-desktop-takes-on-the-dgx-spark) — Comparación de servicio con vLLM publicada el 2026-07-06.',
          '[ServeTheHome: NVIDIA DGX Spark Review](https://www.servethehome.com/nvidia-dgx-spark-review-the-gb10-machine-is-so-freaking-cool/3/) — Reseña de lanzamiento publicada el 2025-10-14 con resultados de Ollama sin ajustes.',
          '[Tom\'s Hardware: NVIDIA DGX Spark Review](https://www.tomshardware.com/pc-components/gpus/nvidia-dgx-spark-review/4) — Reseña cuyo titular compara la Spark con el Ryzen AI Max+ 395.',
          '[PcComponentes: NVIDIA DGX Spark](https://www.pccomponentes.com/mini-pc-pc-sobremesa-nvidia-dgx-spark-gb10-128gb-4tb-ssd-nvidia-blackwell-dgx-os-wifi7-bluetooth-54) — precio en España, leído el 2027-01-01.',
          '[BornCity: Framework Desktop 192 GB](https://borncity.com/news/framework-desktop-bis-zu-192-gb-ram-und-preise-ab-6-799-us-dollar/) — precio de la configuración de 192 GB, publicado el 2026-10-01.',
          '[Framework Community: 192GB Framework Desktop open for pre-order](https://community.frame.work/t/192gb-framework-desktop-open-for-pre-order/85192) — 273 GB/s, Linux only, 2026-09-30.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      'headline': 'NVIDIA DGX Spark: precio y especificaciones para IA local',
      'description': 'NVIDIA DGX Spark precio: 128 GB por 7.999 € en España y $6,950 en EE. UU., 64 GB desde $4,999. Specs para IA local, alternativas y para quién es.',
      'datePublished': '2026-10-31',
      'dateModified': '2027-01-01',
      'author': {
        '@type': 'Person',
        'name': 'Hans Kuepper',
        'sameAs': 'https://www.linkedin.com/in/hanskuepper/',
      },
      'publisher': {
        '@type': 'Organization',
        'name': 'PromptQuorum',
        'url': 'https://www.promptquorum.com',
      },
      'inLanguage': 'es',
      'url': 'https://www.promptquorum.com/es/local-llms/nvidia-dgx-spark-local-ai-workstation',
      'articleBody': 'La NVIDIA DGX Spark de 128 GB cuesta 7.999 € en PcComponentes en España y $6,950 en EE. UU. desde octubre de 2026; los modelos OEM de 64 GB parten de $4,999. Merece la compra si necesitas CUDA, fine-tuning o clústeres y trabajas en Linux; si quieres Windows o pagar menos, mira las alternativas de abajo.',
      'educationalLevel': 'Intermediate',
      'proficiencyLevel': 'Intermediate',
      'audience': { '@type': 'Audience', 'audienceType': 'Compradores y desarrolladores que consideran la NVIDIA DGX Spark (GB10) como estación de trabajo de IA local' },
    },
  },
  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-31',
    dateModified: '2027-01-01',
    next_refresh_due: '2027-05-01',
    current_hardware_mentioned: [
      'NVIDIA DGX Spark',
      'NVIDIA GB10 Grace Blackwell Superchip',
      'AMD Ryzen AI Halo',
    ],
    designSkin: 'hub',
    affiliateDisclosure: true,
    theme: 'Overview & Reference',
    heroImage: '/images/nvidia-dgx-spark-local-ai-workstation-hero-pt.webp',
    title: 'NVIDIA DGX Spark: preço e especificações para IA local',
    seoTitle: 'NVIDIA DGX Spark preço: IA local, cluster de até 4',
    intro:
      'O NVIDIA DGX Spark é um computador de mesa de 1.2 kg construído em torno do GB10 Grace Blackwell Superchip, com 128 GB de memória unificada e um adaptador de rede ConnectX-7 de 200 Gbps para ligar caixas entre si. Ele se destina a desenvolvedores que querem CUDA e a pilha de software de IA da NVIDIA em cima da mesa. O preço subiu desde o lançamento, por isso a tabela de preços abaixo indica a fonte de cada linha.',
    metaDescription:
      'NVIDIA DGX Spark preço: 128 GB por $6,950 e 64 GB a partir de $4,999 nos EUA. Specs para IA local, alternativas comparadas e para quem vale a compra.',
    twitterDescription:
      'NVIDIA DGX Spark para IA local: preços nos EUA com data, specs do GB10, testes de terceiros, alternativas e para quem serve.',
    readTime: '8 min de leitura',
    educationalLevel: 'Intermediate',
    audience: 'Compradores e desenvolvedores que avaliam o NVIDIA DGX Spark (GB10) como workstation de IA local',
    primaryTerm: 'NVIDIA DGX Spark',
    targetKeywords: [
      'nvidia dgx spark',
      'preço dgx spark',
      'especificações dgx spark',
      'gb10 ia local',
      'dgx spark vs ryzen ai halo',
    ],
    leadAnswerBlock:
      '**A NVIDIA DGX Spark de 128 GB custa $6,950 nos EUA desde outubro de 2026, e os modelos OEM de 64 GB começam em $4,999; no Brasil, o preço com importação pode ser bem maior. Vale a compra se você precisa de CUDA, fine-tuning ou cluster e trabalha no Linux; para Windows ou um preço menor, veja as alternativas abaixo.**',
    quickAnswerTop: {
      pt: {
        question: 'Vale a pena comprar o NVIDIA DGX Spark para IA local?',
        answer:
          'Ele serve a desenvolvedores que precisam de CUDA, da pilha de software da NVIDIA ou de clustering de duas caixas e que conseguem usar Linux. Serve menos a quem quer Windows ou um preço baixo por gigabyte de memória. Os preços subiram desde o lançamento, então compare os anúncios atuais primeiro.',
        bullets: [
          'Hardware: GB10, 20 núcleos Arm, 128 GB de memória unificada a 273 GB/s',
          'Preço: $6,950 por 128 GB nos EUA (2026-10-03); modelos OEM de 64 GB a partir de $4,999',
          'Teste vLLM da StorageReview (2026-07-06): a Spark à frente do Ryzen AI Halo nos 18 cenários em batch 64',
          'A NVIDIA lista o DGX OS (baseado em Ubuntu) como sistema operacional; Windows não consta',
        ],
        updatedDate: '2027-01',
      },
    },
    toc: [
      { label: 'Pontos principais', anchor: 'tldr' },
      { label: 'Preço do NVIDIA DGX Spark e disponibilidade', anchor: 'pricing' },
      { label: 'O que é o NVIDIA DGX Spark', anchor: 'overview' },
      { label: 'Especificações do NVIDIA DGX Spark', anchor: 'specs' },
      { label: 'O que mostram os relatos independentes', anchor: 'evidence' },
      { label: 'Para quem serve e quem deve evitar', anchor: 'fit' },
      { label: 'Alternativas na mesma classe', anchor: 'alternatives' },
      { label: 'NVIDIA DGX Spark comparada com duas alternativas', anchor: 'comparison' },
      { label: 'Onde comprar a NVIDIA DGX Spark', anchor: 'buy' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
      { label: 'Fontes', anchor: 'sources' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'O NVIDIA DGX Spark é um desktop compacto com GB10 e 128 GB de memória unificada para desenvolvedores que precisam de CUDA e clustering, a um preço que subiu bem acima do valor de lançamento.' },
      { type: 'plain-terms', content: 'Esta página se baseia nas especificações da NVIDIA e em relatos de terceiros; a PromptQuorum não testou a máquina. Memória unificada significa que o processador e a parte gráfica compartilham um único bloco de RAM, então modelos grandes demais para a memória da própria placa de vídeo ainda podem ser carregados.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Pontos principais',
        isTldr: true,
        items: [
          'Memória: 128 GB de LPDDR5x em um barramento de 256 bits a 273 GB/s; a NVIDIA indica inferência de modelos de até 200B parâmetros.',
          'Preço: 128 GB por $6,950 nos EUA; modelos OEM de 64 GB a partir de $4,999.',
          'Velocidade: no teste de serving com vLLM da StorageReview, o Spark superou o AMD Ryzen AI Halo nos 18 cenários em batch 64.',
          'Clustering: ConnectX-7 de 200 Gbps com duas portas QSFP liga caixas entre si; a NVIDIA indica 700B parâmetros com quatro sistemas.',
          'Software: a NVIDIA lista o DGX OS (baseado em Ubuntu) como sistema operacional. Quem precisa de Windows deve olhar as alternativas abaixo.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Preço do NVIDIA DGX Spark e disponibilidade',
        itemHeadings: true,
        content:
          '**A NVIDIA DGX Spark de 128 GB custa $6,950 nos EUA, e os modelos OEM de 64 GB começam em $4,999.** Os preços no Brasil podem variar bastante devido a impostos de importação. Para comparar todas as máquinas desta classe, veja [Workstations de IA local: Strix Halo vs. DGX Spark](/pt/local-llms/local-ai-workstations-strix-halo-vs-dgx-spark).',
        columns: ['Configuração', 'Preço', 'Fonte e data', 'Status'],
        rows: [
          { 'Configuração': '128 GB / 4 TB, EUA', 'Preço': '$6,950', 'Fonte e data': 'ServeTheHome, 2026-10-03', 'Status': 'Preço atual nos EUA' },
          { 'Configuração': '64 GB (apenas OEM), EUA', 'Preço': 'A partir de $4,999', 'Fonte e data': 'Blog da NVIDIA, 2026-10-02', 'Status': 'Por seis OEMs desde 2026-10-23' },
          { 'Configuração': 'Founders Edition 128 GB, EUA', 'Preço': '$4,699', 'Fonte e data': 'Fórum de desenvolvedores NVIDIA, 2026-02-25', 'Status': 'Substituído em outubro de 2026' },
          { 'Configuração': 'Preço de lançamento 128 GB, EUA', 'Preço': '$3,999', 'Fonte e data': 'Fórum de desenvolvedores NVIDIA, 2026-02-25', 'Status': 'Substituído' },
        ],
        note: 'A página de produto da NVIDIA não mostra preço e encaminha para a NVIDIA Marketplace e parceiros de varejo.',
      },
      overview: {
        id: 'overview',
        title: 'O que é o NVIDIA DGX Spark',
        content: [
          '**O DGX Spark é o pequeno computador de mesa de IA da NVIDIA, construído em torno do GB10 Grace Blackwell Superchip: uma CPU Arm de 20 núcleos e uma GPU Blackwell que compartilham um único bloco de memória.** A NVIDIA vende uma Founders Edition pelo seu marketplace e por parceiros de varejo. Versões OEM da mesma plataforma vêm de parceiros.',
          'Em 2026-10-02, a NVIDIA anunciou uma configuração de 64 GB vendida apenas por Acer, ASUS, Dell, Gigabyte, HP e MSI, disponível a partir de 2026-10-23. Ela usa o mesmo chip GB10, o mesmo DGX OS e a mesma pilha de software do modelo de 128 GB.',
        ],
      },
      specs: {
        id: 'specs',
        title: 'Especificações do NVIDIA DGX Spark',
        itemHeadings: true,
        columns: ['Especificação', 'Detalhe'],
        rows: [
          { 'Especificação': 'Processador', 'Detalhe': 'Arm de 20 núcleos: 10 Cortex-X925 + 10 Cortex-A725' },
          { 'Especificação': 'GPU', 'Detalhe': 'Blackwell, Tensor Cores de 5ª geração, RT Cores de 4ª geração' },
          { 'Especificação': 'Desempenho de IA', 'Detalhe': 'Até 1 PFLOP em FP4 (teórico, com sparsity)' },
          { 'Especificação': 'Memória', 'Detalhe': '128 GB LPDDR5x unificada; 64 GB apenas via parceiros OEM' },
          { 'Especificação': 'Barramento e largura de banda da memória', 'Detalhe': '256 bits, 273 GB/s' },
          { 'Especificação': 'Armazenamento', 'Detalhe': 'Até 4 TB NVMe M.2, autocriptografado' },
          { 'Especificação': 'Rede', 'Detalhe': 'ConnectX-7 de 200 Gbps (2x QSFP), 10 GbE RJ-45, Wi-Fi 7, Bluetooth 5.4' },
          { 'Especificação': 'Portas e vídeo', 'Detalhe': '4x USB-C, 1x HDMI 2.1a, até 3x DisplayPort via USB-C' },
          { 'Especificação': 'Energia', 'Detalhe': 'Fonte de 240 W; TDP do GB10 de 140 W' },
          { 'Especificação': 'Tamanho e peso', 'Detalhe': '150 x 150 x 50.5 mm, 1.2 kg' },
          { 'Especificação': 'Sistema operacional', 'Detalhe': 'NVIDIA DGX OS (baseado em Ubuntu)' },
          { 'Especificação': 'Ruído (ECMA-109)', 'Detalhe': '35 dB de potência sonora com GPU em carga máxima, 19 dB em repouso' },
          { 'Especificação': 'Afirmações da NVIDIA sobre tamanho de modelo', 'Detalhe': 'Inferência até 200B (128 GB) ou 100B (64 GB); fine-tuning até 70B; 400B com duas caixas de 128 GB; 700B com quatro' },
        ],
        note: 'Todas as linhas vêm da [página de produto do DGX Spark da NVIDIA](https://www.nvidia.com/en-us/products/workstations/dgx-spark/). A NVIDIA indica que clusters de dois ou três sistemas podem usar um cabo QSFP direto e que quatro precisam de um switch externo de 200 GbE. A mesma página também oferece um HPC Developer Kit que liga quatro sistemas em anel sem switch. A página não informa a quantidade de núcleos CUDA.',
      },
      evidence: {
        id: 'evidence',
        title: 'O que mostram os relatos independentes',
        content: [
          '**O confronto direto com números publicados que encontramos é a [análise do Ryzen AI Halo da StorageReview](https://www.storagereview.com/review/amd-ryzen-ai-halo-review-a-dual-os-200b-parameter-desktop-takes-on-the-dgx-spark), publicada em 2026-07-06, na qual o Spark liderou os 18 cenários com vLLM.** O teste usou serving online no Linux em batch 64 com seis modelos, incluindo o GPT OSS 120B. O Spark ficou à frente por cerca de 1.9x a 13.4x em 16 cenários e por cerca de 11-12% em duas execuções com carga predominante de decode. A mesma análise observa que o Ryzen AI Halo tem uma única porta 10GbE e nenhuma malha de 200G.',
          '**A [análise de lançamento da ServeTheHome](https://www.servethehome.com/nvidia-dgx-spark-review-the-gb10-machine-is-so-freaking-cool/3/), publicada em 2025-10-14, mediu o Ollama sem ajustes em 14.48 tokens por segundo para o gpt-oss 120B e, muitas vezes, mais de 49 para o gpt-oss 20B.** Ela descreve uma amostra inicial, relata problemas de vídeo e testou apenas Linux. Leitores nos comentários questionaram o valor do 120B, então trate-o como um número de fábrica, não como um teto.',
          'A Tom\'s Hardware publicou uma [análise do DGX Spark](https://www.tomshardware.com/pc-components/gpus/nvidia-dgx-spark-review/4) cuja manchete diz que o Spark supera o Ryzen AI Max+ 395; não citamos nenhum número dela. Os resultados publicados também mudam conforme o runtime e a versão do software.',
        ],
      },
      fit: {
        id: 'fit',
        title: 'Para quem serve e quem deve evitar',
        content:
          '**O DGX Spark serve para desenvolvedores que precisam de CUDA, da pilha de software de IA da NVIDIA, de fine-tuning de até 70B parâmetros ou de um cluster de duas caixas, e que trabalham em Linux.** Serve menos para quem quer Windows, o menor preço por gigabyte de memória ou um PC de uso geral. Para compará-lo por nível de memória com GPUs, Macs e outros mini PCs, veja o [guia de hardware para LLMs locais](/pt/local-llms/local-llm-hardware-guide).',
        items: [
          'Escolha-o se o seu fluxo de trabalho depende de CUDA ou do software de IA da NVIDIA e você consegue trabalhar em Linux.',
          'Escolha-o se pretende ligar duas caixas pelas portas de 200 Gbps para rodar modelos maiores.',
          'Escolha-o para experimentos de fine-tuning; a NVIDIA indica suporte até 70B parâmetros.',
          'Evite-o se precisa de Windows ou de mais de 128 GB; o Ryzen AI Halo lista Windows 11 e o Framework Desktop oferece uma configuração de 192 GB em pré-encomenda.',
          'Evite-o se o preço por gigabyte de memória decide a compra; a tabela de preços com fontes mostra o quanto ele subiu.',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'Alternativas na mesma classe',
        items: [
          '[Ryzen AI Halo](/pt/local-llms/amd-ryzen-ai-halo-local-ai-workstation): a plataforma de 128 GB da AMD para desenvolvedores, com Windows 11 ou Linux, mas com uma única porta 10GbE e mais lenta no teste de serving da StorageReview.',
          '[Framework Desktop](/pt/local-llms/framework-desktop-local-ai-workstation): oferece uma configuração de 192 GB em pré-encomenda em um gabinete de 4.5 L, segundo a [Framework](https://frame.work/desktop); o status do lote está na página dele.',
          '[Workstations de IA local: Strix Halo vs. DGX Spark](/pt/local-llms/local-ai-workstations-strix-halo-vs-dgx-spark): a comparação da categoria com todas as máquinas desta classe.',
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'NVIDIA DGX Spark comparada com duas alternativas',
        content:
          '**A DGX Spark traz um adaptador de 200 Gbps para cluster; o AMD Ryzen AI Halo tem uma porta 10GbE e foi noticiado a $3,999 em julho de 2026.** Cada preço traz a data da publicação. Para as duas alternativas não encontramos preço verificado no Brasil, por isso aparecem em dólares.',
        columns: ['Máquina', 'Memória', 'Largura de banda', 'Preço EUA e data', 'Sistema'],
        rows: [
          { 'Máquina': 'NVIDIA DGX Spark', 'Memória': '128 GB', 'Largura de banda': '273 GB/s', 'Preço EUA e data': '$6,950 (2026-10-03)', 'Sistema': 'DGX OS (Linux)' },
          { 'Máquina': 'AMD Ryzen AI Halo', 'Memória': '128 GB', 'Largura de banda': '256 GB/s', 'Preço EUA e data': '$3,999 (2026-07-06)', 'Sistema': 'Windows 11 ou Linux' },
          { 'Máquina': 'Framework Desktop', 'Memória': '192 GB', 'Largura de banda': '273 GB/s', 'Preço EUA e data': '$6,799 (2026-10-01)', 'Sistema': 'Linux; sem Windows em 192 GB' },
        ],
      },
      buy: {
        id: 'buy',
        title: 'Onde comprar a NVIDIA DGX Spark',
        content:
          '**A compra passa pela página de produto da NVIDIA, que leva à Marketplace e a parceiros de varejo.** São links simples, sem comissão.',
        affiliateLinks: [
          machineBuyLink('nvidia-dgx-spark', 'nvidia', 'pt', 'Página da NVIDIA'),
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O DGX Spark roda Windows?',
            a: 'A NVIDIA lista o DGX OS, que descreve como baseado em Ubuntu, como sistema operacional. A StorageReview descreve o Spark como rodando apenas o DGX OS, baseado em Linux.',
          },
          {
            q: 'Dois DGX Spark podem ser combinados?',
            a: 'Sim. A NVIDIA indica que clusters de dois ou três sistemas podem se conectar com um cabo QSFP direto, e um cluster de quatro sistemas precisa de um switch externo de 200 GbE. A mesma página também oferece um HPC Developer Kit que liga quatro sistemas em anel sem switch.',
          },
          {
            q: 'Quem vende versões OEM do DGX Spark?',
            a: 'A NVIDIA cita Acer, ASUS, Dell, Gigabyte, HP e MSI como parceiros do modelo de 64 GB.',
          },
          {
            q: 'Ele faz muito barulho?',
            a: 'A NVIDIA indica uma potência sonora média ponderada em A de 35 dB sob estresse máximo da GPU e de 19 dB em repouso, medida conforme a ECMA-109.',
          },
          {
            q: 'O modelo de 64 GB roda o mesmo software?',
            a: 'Sim, segundo a NVIDIA. Ele usa o mesmo chip GB10, o mesmo DGX OS e a mesma pilha de software de IA, com um limite indicado de 100B parâmetros para inferência em uma única unidade.',
          },
          {
            q: 'Dá para comprar uma DGX Spark por menos de $6,950?',
            a: 'Sim, com menos memória: segundo a NVIDIA, os modelos OEM de 64 GB começam em $4,999. O valor de $6,950 é do modelo de 128 GB / 4 TB nos EUA.',
          },
          {
            q: 'Uma DGX Spark de 128 GB ou duas de 64 GB?',
            a: 'Uma de 128 GB sai mais barata: duas de 64 GB começam em $9,998 contra $6,950. Duas unidades somam um segundo chip GB10, e a NVIDIA informa modelos de até 200B parâmetros para o par.',
          },
          {
            q: 'A DGX Spark roda um modelo de 70B?',
            a: 'Pela memória, sim: a NVIDIA informa inferência até 200B parâmetros em 128 GB e fine-tuning até 70B. Não encontramos velocidade medida em 70B que pudéssemos verificar, então não citamos nenhuma.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[NVIDIA DGX Spark: Official Product Page](https://www.nvidia.com/en-us/products/workstations/dgx-spark/) — Especificações, afirmações sobre tamanho de modelo, clustering e SO.',
          '[NVIDIA Blog: DGX Spark 64GB](https://blogs.nvidia.com/?p=98570) — Publicado em 2026-10-02: configuração de 64 GB, preço inicial de $4,999, seis parceiros OEM, disponibilidade em 2026-10-23.',
          '[NVIDIA Developer Forum: Price Change Announcement](https://forums.developer.nvidia.com/t/2-23-2026-price-change-announcement/361713) — MSRP da Founders Edition elevado de $3,999 para $4,699, publicado em 2026-02-25.',
          '[ServeTheHome: DGX Spark 64GB launched, 128GB price increases](https://servethehome.com/nvidia-dgx-spark-64gb-launched-and-big-128gb-gb10-price-increases) — Reportado em 2026-10-03: 128 GB a $6,950 e o preço inicial OEM de 64 GB.',
          '[StorageReview: AMD Ryzen AI Halo vs. DGX Spark](https://www.storagereview.com/review/amd-ryzen-ai-halo-review-a-dual-os-200b-parameter-desktop-takes-on-the-dgx-spark) — Comparação de serving com vLLM publicada em 2026-07-06.',
          '[ServeTheHome: NVIDIA DGX Spark Review](https://www.servethehome.com/nvidia-dgx-spark-review-the-gb10-machine-is-so-freaking-cool/3/) — Análise de lançamento publicada em 2025-10-14 com resultados do Ollama sem ajustes.',
          '[Tom\'s Hardware: NVIDIA DGX Spark Review](https://www.tomshardware.com/pc-components/gpus/nvidia-dgx-spark-review/4) — Análise cuja manchete compara o Spark com o Ryzen AI Max+ 395.',
          '[BornCity: Framework Desktop 192 GB](https://borncity.com/news/framework-desktop-bis-zu-192-gb-ram-und-preise-ab-6-799-us-dollar/) — preço da configuração de 192 GB, publicado em 2026-10-01.',
          '[Framework Community: 192GB Framework Desktop open for pre-order](https://community.frame.work/t/192gb-framework-desktop-open-for-pre-order/85192) — 273 GB/s, Linux only, 2026-09-30.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      'headline': 'NVIDIA DGX Spark: preço e especificações para IA local',
      'description': 'NVIDIA DGX Spark preço: 128 GB por $6,950 e 64 GB a partir de $4,999 nos EUA. Specs para IA local, alternativas comparadas e para quem vale a compra.',
      'datePublished': '2026-10-31',
      'dateModified': '2027-01-01',
      'author': {
        '@type': 'Person',
        'name': 'Hans Kuepper',
        'sameAs': 'https://www.linkedin.com/in/hanskuepper/',
      },
      'publisher': {
        '@type': 'Organization',
        'name': 'PromptQuorum',
        'url': 'https://www.promptquorum.com',
      },
      'inLanguage': 'pt-BR',
      'url': 'https://www.promptquorum.com/pt/local-llms/nvidia-dgx-spark-local-ai-workstation',
      'articleBody': 'A NVIDIA DGX Spark de 128 GB custa $6,950 nos EUA desde outubro de 2026, e os modelos OEM de 64 GB começam em $4,999; no Brasil, o preço com importação pode ser bem maior. Vale a compra se você precisa de CUDA, fine-tuning ou cluster e trabalha no Linux; para Windows ou um preço menor, veja as alternativas abaixo.',
      'educationalLevel': 'Intermediate',
      'proficiencyLevel': 'Intermediate',
      'audience': { '@type': 'Audience', 'audienceType': 'Compradores e desenvolvedores que avaliam o NVIDIA DGX Spark (GB10) como workstation de IA local' },
    },
  },
  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-31',
    dateModified: '2027-01-01',
    next_refresh_due: '2027-05-01',
    current_hardware_mentioned: [
      'NVIDIA DGX Spark',
      'NVIDIA GB10 Grace Blackwell Superchip',
      'AMD Ryzen AI Halo',
    ],
    designSkin: 'hub',
    affiliateDisclosure: true,
    theme: 'Overview & Reference',
    heroImage: '/images/nvidia-dgx-spark-local-ai-workstation-hero-ar.webp',
    title: 'سعر NVIDIA DGX Spark ومواصفاته للذكاء الاصطناعي المحلي',
    seoTitle: 'سعر NVIDIA DGX Spark للذكاء المحلي: ربط حتى 4 أجهزة',
    intro:
      'NVIDIA DGX Spark حاسوب مكتبي بوزن 1.2 كغ مبني حول شريحة GB10 Grace Blackwell Superchip، بذاكرة موحدة سعتها 128 GB ومحوّل شبكة ConnectX-7 بسرعة 200 Gbps لربط الأجهزة ببعضها. يستهدف المطورين الذين يريدون CUDA وحزمة برمجيات NVIDIA للذكاء الاصطناعي على مكتبهم. وقد ارتفع سعره منذ الإطلاق، لذلك يذكر جدول الأسعار أدناه مصدرًا لكل سطر.',
    metaDescription:
      'سعر NVIDIA DGX Spark: نسخة 128 GB بـ $6,950 في أمريكا ونسخ 64 GB من $4,999. المواصفات للذكاء الاصطناعي المحلي والبدائل ولمن يناسب الشراء.',
    twitterDescription:
      'NVIDIA DGX Spark للذكاء الاصطناعي المحلي: أسعار أمريكية مؤرخة ومواصفات GB10 واختبارات أطراف ثالثة وبدائل ولمن يناسب.',
    readTime: '8 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    audience: 'المشترون والمطورون الذين يفكرون في NVIDIA DGX Spark (GB10) كمحطة عمل للذكاء الاصطناعي المحلي',
    primaryTerm: 'NVIDIA DGX Spark',
    targetKeywords: [
      'nvidia dgx spark',
      'سعر dgx spark',
      'مواصفات dgx spark',
      'gb10 ذكاء اصطناعي محلي',
      'dgx spark مقابل ryzen ai halo',
    ],
    leadAnswerBlock:
      '**يبلغ سعر NVIDIA DGX Spark بسعة 128 GB في الولايات المتحدة $6,950 منذ أكتوبر 2026، وتبدأ نسخ OEM بسعة 64 GB من $4,999. يستحق الشراء إذا كنت تحتاج إلى CUDA أو الضبط الدقيق أو ربط الأجهزة وتعمل على Linux؛ أما إذا أردت Windows أو سعرًا أقل فانظر البدائل أدناه.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يستحق NVIDIA DGX Spark الشراء للذكاء الاصطناعي المحلي؟',
        answer:
          'يناسب المطورين الذين يحتاجون CUDA وحزمة برمجيات NVIDIA أو ربط جهازين، ويستطيعون العمل على لينكس. وهو أقل ملاءمة لمن يريد ويندوز أو سعرًا منخفضًا لكل غيغابايت من الذاكرة. ارتفعت الأسعار منذ الإطلاق، لذا قارن العروض الحالية أولًا.',
        bullets: [
          'العتاد: GB10، و20 نواة Arm، وذاكرة موحدة 128 GB بسرعة 273 GB/s',
          'السعر: $6,950 لنسخة 128 GB في أمريكا (2026-10-03)؛ نسخ OEM بسعة 64 GB من $4,999',
          'اختبار vLLM من StorageReview (2026-07-06): تقدمت Spark على Ryzen AI Halo في السيناريوهات الـ18 كلها عند دفعة 64',
          'تذكر NVIDIA نظام DGX OS (القائم على Ubuntu) كنظام تشغيل؛ ولا تذكر ويندوز',
        ],
        updatedDate: '2027-01',
      },
    },
    toc: [
      { label: 'النقاط الرئيسية', anchor: 'tldr' },
      { label: 'سعر NVIDIA DGX Spark وتوفره', anchor: 'pricing' },
      { label: 'ما هو NVIDIA DGX Spark', anchor: 'overview' },
      { label: 'مواصفات NVIDIA DGX Spark', anchor: 'specs' },
      { label: 'ما الذي تُظهره التقارير المستقلة', anchor: 'evidence' },
      { label: 'لمن يناسب ولمن لا يناسب', anchor: 'fit' },
      { label: 'بدائل من الفئة نفسها', anchor: 'alternatives' },
      { label: 'مقارنة NVIDIA DGX Spark ببديلين', anchor: 'comparison' },
      { label: 'أين تشتري NVIDIA DGX Spark', anchor: 'buy' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
      { label: 'المصادر', anchor: 'sources' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'NVIDIA DGX Spark جهاز مكتبي مدمج بشريحة GB10 وذاكرة موحدة سعتها 128 GB، موجّه للمطورين الذين يحتاجون CUDA والربط بين الأجهزة، بسعر ارتفع كثيرًا عن سعر إطلاقه.' },
      { type: 'plain-terms', content: 'تستند هذه الصفحة إلى مواصفات NVIDIA وتقارير أطراف ثالثة؛ ولم تختبر PromptQuorum الجهاز. الذاكرة الموحدة تعني أن المعالج ورقاقة الرسومات يتشاركان مجموعة واحدة من الذاكرة، فيمكن تحميل نماذج أكبر من ذاكرة بطاقة الرسومات الخاصة.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'النقاط الرئيسية',
        isTldr: true,
        items: [
          'الذاكرة: 128 GB من LPDDR5x على ناقل بعرض 256 بت بسرعة 273 GB/s؛ وتذكر NVIDIA أنه يدعم الاستدلال على نماذج تصل إلى 200B معامل.',
          'السعر: $6,950 لنسخة 128 GB في أمريكا؛ ونسخ OEM بسعة 64 GB من $4,999.',
          'السرعة: في اختبار خدمة vLLM من StorageReview تفوّق Spark على AMD Ryzen AI Halo في جميع السيناريوهات الـ18 عند دفعة 64.',
          'الربط: يربط ConnectX-7 بسرعة 200 Gbps ومنفذي QSFP الأجهزة ببعضها؛ وتذكر NVIDIA نماذج بحجم 700B معامل عبر أربعة أنظمة.',
          'البرمجيات: تذكر NVIDIA نظام DGX OS (القائم على Ubuntu) كنظام تشغيل. على من يحتاج ويندوز أن ينظر في البدائل أدناه.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'سعر NVIDIA DGX Spark وتوفره',
        itemHeadings: true,
        content:
          '**يبلغ سعر NVIDIA DGX Spark بسعة 128 GB في الولايات المتحدة $6,950، وتبدأ نسخ OEM بسعة 64 GB من $4,999.** تحقق من العرض الحي قبل الطلب لأن الأسعار تختلف من بائع إلى آخر. لمقارنة جميع أجهزة هذه الفئة انظر [محطات الذكاء الاصطناعي المحلي: Strix Halo مقابل DGX Spark](/ar/local-llms/local-ai-workstations-strix-halo-vs-dgx-spark).',
        columns: ['الإعداد', 'السعر', 'المصدر والتاريخ', 'الحالة'],
        rows: [
          { 'الإعداد': '128 GB / 4 TB، أمريكا', 'السعر': '$6,950', 'المصدر والتاريخ': 'ServeTheHome، 2026-10-03', 'الحالة': 'السعر الأمريكي الحالي' },
          { 'الإعداد': '64 GB (عبر OEM فقط)، أمريكا', 'السعر': 'من $4,999', 'المصدر والتاريخ': 'مدونة NVIDIA، 2026-10-02', 'الحالة': 'عبر ست شركات منذ 2026-10-23' },
          { 'الإعداد': 'Founders Edition 128 GB، أمريكا', 'السعر': '$4,699', 'المصدر والتاريخ': 'منتدى مطوري NVIDIA، 2026-02-25', 'الحالة': 'استُبدل في أكتوبر 2026' },
          { 'الإعداد': 'سعر الإطلاق 128 GB، أمريكا', 'السعر': '$3,999', 'المصدر والتاريخ': 'منتدى مطوري NVIDIA، 2026-02-25', 'الحالة': 'استُبدل' },
        ],
        note: 'لا تعرض صفحة منتج NVIDIA سعرًا، بل توجه المشترين إلى NVIDIA Marketplace وشركاء البيع.',
      },
      overview: {
        id: 'overview',
        title: 'ما هو NVIDIA DGX Spark',
        content: [
          '**DGX Spark هو حاسوب NVIDIA المكتبي الصغير للذكاء الاصطناعي، مبني حول شريحة GB10 Grace Blackwell Superchip: معالج Arm بـ20 نواة ورقاقة رسومات Blackwell تتشاركان مجموعة ذاكرة واحدة.** تبيع NVIDIA إصدار Founders Edition عبر متجرها وعبر شركاء التجزئة. أما إصدارات OEM من المنصة نفسها فتأتي من الشركاء.',
          'في 2026-10-02 أعلنت NVIDIA إعدادًا بذاكرة 64 GB يُباع حصريًا عبر Acer وASUS وDell وGigabyte وHP وMSI، ومتاحًا من 2026-10-23. يستخدم شريحة GB10 نفسها ونظام DGX OS وحزمة البرمجيات نفسها المستخدمة في طراز 128 GB.',
        ],
      },
      specs: {
        id: 'specs',
        title: 'مواصفات NVIDIA DGX Spark',
        itemHeadings: true,
        columns: ['المواصفة', 'التفاصيل'],
        rows: [
          { 'المواصفة': 'المعالج', 'التفاصيل': 'Arm بـ20 نواة: 10 Cortex-X925 + 10 Cortex-A725' },
          { 'المواصفة': 'رقاقة الرسومات', 'التفاصيل': 'Blackwell، أنوية Tensor من الجيل الخامس، وأنوية RT من الجيل الرابع' },
          { 'المواصفة': 'أداء الذكاء الاصطناعي', 'التفاصيل': 'حتى 1 PFLOP بدقة FP4 (نظريًا، مع sparsity)' },
          { 'المواصفة': 'الذاكرة', 'التفاصيل': '128 GB LPDDR5x موحدة؛ ذاكرة 64 GB عبر شركاء OEM فقط' },
          { 'المواصفة': 'ناقل الذاكرة وعرض النطاق', 'التفاصيل': '256 بت، 273 GB/s' },
          { 'المواصفة': 'التخزين', 'التفاصيل': 'حتى 4 TB NVMe M.2، ذاتي التشفير' },
          { 'المواصفة': 'الشبكات', 'التفاصيل': 'ConnectX-7 بسرعة 200 Gbps (منفذا QSFP)، و10 GbE RJ-45، وWi-Fi 7، وBluetooth 5.4' },
          { 'المواصفة': 'المنافذ والشاشة', 'التفاصيل': '4 منافذ USB-C، ومنفذ HDMI 2.1a، وحتى 3 منافذ DisplayPort عبر USB-C' },
          { 'المواصفة': 'الطاقة', 'التفاصيل': 'مزود طاقة 240 W؛ استهلاك GB10 (TDP) 140 W' },
          { 'المواصفة': 'الحجم والوزن', 'التفاصيل': '150 × 150 × 50.5 مم، 1.2 كغ' },
          { 'المواصفة': 'نظام التشغيل', 'التفاصيل': 'NVIDIA DGX OS (قائم على Ubuntu)' },
          { 'المواصفة': 'الضوضاء (ECMA-109)', 'التفاصيل': 'قدرة صوتية 35 dB عند أقصى حمل للرسومات، و19 dB في وضع الخمول' },
          { 'المواصفة': 'ادعاءات NVIDIA لحجم النماذج', 'التفاصيل': 'استدلال حتى 200B (128 GB) أو 100B (64 GB)؛ ضبط دقيق حتى 70B؛ 400B عبر جهازين بذاكرة 128 GB؛ 700B عبر أربعة' },
        ],
        note: 'جميع الصفوف مأخوذة من [صفحة منتج NVIDIA DGX Spark](https://www.nvidia.com/en-us/products/workstations/dgx-spark/). تذكر NVIDIA أن مجموعات من جهازين أو ثلاثة يمكن ربطها بكابل QSFP مباشر، وأن أربعة أجهزة تحتاج إلى مبدّل 200 GbE خارجي. وتعرض الصفحة نفسها أيضًا حزمة HPC Developer Kit تربط أربعة أجهزة في حلقة دون مبدّل. ولا تذكر الصفحة عدد أنوية CUDA.',
      },
      evidence: {
        id: 'evidence',
        title: 'ما الذي تُظهره التقارير المستقلة',
        content: [
          '**المواجهة المباشرة التي وجدنا لها أرقامًا منشورة هي [مراجعة StorageReview لـRyzen AI Halo](https://www.storagereview.com/review/amd-ryzen-ai-halo-review-a-dual-os-200b-parameter-desktop-takes-on-the-dgx-spark)، المنشورة في 2026-07-06، حيث تقدّم Spark في جميع سيناريوهات vLLM الـ18.** استخدم الاختبار خدمة عبر الإنترنت على لينكس بدفعة 64 مع ستة نماذج، منها GPT OSS 120B. تقدّم Spark بنحو 1.9x إلى 13.4x في 16 سيناريو، وبنحو 11-12% في تشغيلين يعتمدان على فك الترميز (decode). وتذكر المراجعة نفسها أن Ryzen AI Halo يملك منفذ 10GbE واحدًا فقط ولا يملك نسيج 200G.',
          '**[مراجعة ServeTheHome عند الإطلاق](https://www.servethehome.com/nvidia-dgx-spark-review-the-gb10-machine-is-so-freaking-cool/3/)، المنشورة في 2025-10-14، قاست Ollama دون ضبط عند 14.48 توكن في الثانية لنموذج gpt-oss 120B، وغالبًا فوق 49 لنموذج gpt-oss 20B.** تصف المراجعة عينة مبكرة، وتذكر مشكلات في العرض على الشاشة، واختبرت لينكس فقط. وشكّك قراء في تعليقاتها في رقم 120B، فاعتبره رقمًا جاهزًا من العلبة وليس حدًا أعلى.',
          'نشرت Tom\'s Hardware [مراجعة لـDGX Spark](https://www.tomshardware.com/pc-components/gpus/nvidia-dgx-spark-review/4) يقول عنوانها إن Spark يتفوق على Ryzen AI Max+ 395؛ ولا نستشهد بأي أرقام منها. كما تتغير النتائج المنشورة بتغير بيئة التشغيل وإصدار البرنامج.',
        ],
      },
      fit: {
        id: 'fit',
        title: 'لمن يناسب ولمن لا يناسب',
        content:
          '**يناسب DGX Spark المطورين الذين يحتاجون CUDA أو حزمة برمجيات الذكاء الاصطناعي من NVIDIA أو الضبط الدقيق (fine-tuning) حتى 70B معامل أو ربط جهازين، ويعملون على لينكس.** ويناسب أقل من يريد Windows أو أقل سعر لكل غيغابايت من الذاكرة أو حاسوبًا للاستخدام العام. لمقارنته بوحدات GPU وأجهزة Mac والحواسيب المصغرة الأخرى حسب حجم الذاكرة، راجع [دليل عتاد النماذج المحلية](/ar/local-llms/local-llm-hardware-guide).',
        items: [
          'اختره إذا كان عملك يعتمد على CUDA أو برمجيات NVIDIA للذكاء الاصطناعي، وتستطيع العمل على لينكس.',
          'اختره إذا كنت تخطط لربط جهازين عبر منفذَي 200 Gbps لتشغيل نماذج أكبر.',
          'اختره لتجارب الضبط الدقيق (fine-tuning)؛ إذ تذكر NVIDIA دعمًا حتى 70B معامل.',
          'تجاوزه إذا كنت تحتاج ويندوز أو أكثر من 128 GB؛ فـRyzen AI Halo يدعم ويندوز 11، ويقدّم Framework Desktop إعدادًا بذاكرة 192 GB بالطلب المسبق.',
          'تجاوزه إذا كان سعر الغيغابايت من الذاكرة هو ما يحسم الشراء؛ فجدول الأسعار الموثق يُظهر مدى ارتفاعه.',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'بدائل من الفئة نفسها',
        items: [
          '[Ryzen AI Halo](/ar/local-llms/amd-ryzen-ai-halo-local-ai-workstation): منصة المطورين من AMD بذاكرة 128 GB مع ويندوز 11 أو لينكس، لكن بمنفذ 10GbE واحد، وأبطأ في اختبار الخدمة من StorageReview.',
          '[Framework Desktop](/ar/local-llms/framework-desktop-local-ai-workstation): يقدّم إعدادًا بذاكرة 192 GB بالطلب المسبق في هيكل بسعة 4.5 L، بحسب [Framework](https://frame.work/desktop)؛ وتوجد حالة الدفعات في صفحته.',
          '[محطات عمل الذكاء الاصطناعي المحلي: Strix Halo مقابل DGX Spark](/ar/local-llms/local-ai-workstations-strix-halo-vs-dgx-spark): المقارنة الشاملة لجميع الأجهزة في هذه الفئة.',
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'مقارنة NVIDIA DGX Spark ببديلين',
        content:
          '**يأتي DGX Spark بمحوّل 200 Gbps لربط الأجهزة؛ أما AMD Ryzen AI Halo ففيه منفذ 10GbE واحد وذُكر سعره $3,999 في يوليو 2026.** يحمل كل سعر تاريخ نشره. لم نجد سعرًا محليًا موثقًا للبديلين، لذلك يظهران بالدولار الأمريكي.',
        columns: ['الجهاز', 'الذاكرة', 'عرض النطاق', 'السعر الأمريكي والتاريخ', 'نظام التشغيل'],
        rows: [
          { 'الجهاز': 'NVIDIA DGX Spark', 'الذاكرة': '128 GB', 'عرض النطاق': '273 GB/s', 'السعر الأمريكي والتاريخ': '$6,950 (2026-10-03)', 'نظام التشغيل': 'DGX OS (Linux)' },
          { 'الجهاز': 'AMD Ryzen AI Halo', 'الذاكرة': '128 GB', 'عرض النطاق': '256 GB/s', 'السعر الأمريكي والتاريخ': '$3,999 (2026-07-06)', 'نظام التشغيل': 'Windows 11 أو Linux' },
          { 'الجهاز': 'Framework Desktop', 'الذاكرة': '192 GB', 'عرض النطاق': '273 GB/s', 'السعر الأمريكي والتاريخ': '$6,799 (2026-10-01)', 'نظام التشغيل': 'Linux؛ بلا Windows في 192 GB' },
        ],
      },
      buy: {
        id: 'buy',
        title: 'أين تشتري NVIDIA DGX Spark',
        content:
          '**يمكنك الشراء عبر صفحة منتج NVIDIA التي تحيل إلى NVIDIA Marketplace وشركاء البيع.** هذه روابط عادية بلا عمولة.',
        affiliateLinks: [
          machineBuyLink('nvidia-dgx-spark', 'nvidia', 'en', 'صفحة منتج NVIDIA'),
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يستطيع DGX Spark تشغيل ويندوز؟',
            a: 'تذكر NVIDIA نظام DGX OS، الذي تصفه بأنه قائم على Ubuntu، كنظام التشغيل. وتصف StorageReview جهاز Spark بأنه يعمل بنظام DGX OS القائم على لينكس فقط.',
          },
          {
            q: 'هل يمكن الجمع بين جهازَي DGX Spark؟',
            a: 'نعم. تذكر NVIDIA أن مجموعات من جهازين أو ثلاثة يمكن ربطها بكابل QSFP مباشر، وأن مجموعة من أربعة أجهزة تحتاج إلى مبدّل 200 GbE خارجي. وتعرض الصفحة نفسها أيضًا حزمة HPC Developer Kit تربط أربعة أجهزة في حلقة دون مبدّل.',
          },
          {
            q: 'من يبيع إصدارات OEM من DGX Spark؟',
            a: 'تسمّي NVIDIA كلًا من Acer وASUS وDell وGigabyte وHP وMSI شركاء لطراز 64 GB.',
          },
          {
            q: 'ما مستوى ضجيجه؟',
            a: 'تذكر NVIDIA قدرة صوتية متوسطة مرجّحة بالوزن A تبلغ 35 dB عند أقصى إجهاد للرسومات و19 dB في وضع الخمول، مقيسة وفق ECMA-109.',
          },
          {
            q: 'هل يشغّل طراز 64 GB البرمجيات نفسها؟',
            a: 'نعم، بحسب NVIDIA. يستخدم شريحة GB10 نفسها ونظام DGX OS وحزمة برمجيات الذكاء الاصطناعي نفسها، مع حد معلن للجهاز الواحد يبلغ 100B معامل للاستدلال.',
          },
          {
            q: 'هل يمكن شراء DGX Spark بأقل من $6,950؟',
            a: 'نعم، بذاكرة أقل: تذكر NVIDIA أن نسخ OEM بسعة 64 GB تبدأ من $4,999. أما $6,950 فهو سعر نسخة 128 GB / 4 TB في أمريكا.',
          },
          {
            q: 'جهاز واحد بسعة 128 GB أم جهازان بسعة 64 GB؟',
            a: 'الجهاز الواحد أرخص: يبدأ جهازان بسعة 64 GB من $9,998 مقابل $6,950. يضيف الجهازان شريحة GB10 ثانية، وتذكر NVIDIA دعم نماذج حتى 200B معاملًا للاثنين معًا.',
          },
          {
            q: 'هل يشغّل DGX Spark نموذج 70B؟',
            a: 'من حيث الذاكرة نعم: تذكر NVIDIA الاستدلال حتى 200B معاملًا على 128 GB والضبط الدقيق حتى 70B. لم نجد سرعة مقاسة لنموذج 70B يمكننا التحقق منها، لذلك لا نذكر رقمًا.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[NVIDIA DGX Spark: Official Product Page](https://www.nvidia.com/en-us/products/workstations/dgx-spark/) — المواصفات وادعاءات حجم النماذج والربط ونظام التشغيل.',
          '[NVIDIA Blog: DGX Spark 64GB](https://blogs.nvidia.com/?p=98570) — نُشرت في 2026-10-02: إعداد 64 GB وسعر البداية $4,999 وستة شركاء OEM والتوفر في 2026-10-23.',
          '[NVIDIA Developer Forum: Price Change Announcement](https://forums.developer.nvidia.com/t/2-23-2026-price-change-announcement/361713) — رفع سعر Founders Edition الموصى به من $3,999 إلى $4,699، نُشر في 2026-02-25.',
          '[ServeTheHome: DGX Spark 64GB launched, 128GB price increases](https://servethehome.com/nvidia-dgx-spark-64gb-launched-and-big-128gb-gb10-price-increases) — أُفيد في 2026-10-03: طراز 128 GB بسعر $6,950 وسعر بداية طرازات OEM بذاكرة 64 GB.',
          '[StorageReview: AMD Ryzen AI Halo vs. DGX Spark](https://www.storagereview.com/review/amd-ryzen-ai-halo-review-a-dual-os-200b-parameter-desktop-takes-on-the-dgx-spark) — مقارنة في خدمة vLLM نُشرت في 2026-07-06.',
          '[ServeTheHome: NVIDIA DGX Spark Review](https://www.servethehome.com/nvidia-dgx-spark-review-the-gb10-machine-is-so-freaking-cool/3/) — مراجعة الإطلاق المنشورة في 2025-10-14 مع نتائج Ollama دون ضبط.',
          '[Tom\'s Hardware: NVIDIA DGX Spark Review](https://www.tomshardware.com/pc-components/gpus/nvidia-dgx-spark-review/4) — مراجعة يقارن عنوانها Spark بـRyzen AI Max+ 395.',
          '[BornCity: Framework Desktop 192 GB](https://borncity.com/news/framework-desktop-bis-zu-192-gb-ram-und-preise-ab-6-799-us-dollar/) — سعر إعداد 192 GB، نُشر في 2026-10-01.',
          '[Framework Community: 192GB Framework Desktop open for pre-order](https://community.frame.work/t/192gb-framework-desktop-open-for-pre-order/85192) — 273 GB/s, Linux only, 2026-09-30.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      'headline': 'سعر NVIDIA DGX Spark ومواصفاته للذكاء الاصطناعي المحلي',
      'description': 'سعر NVIDIA DGX Spark: نسخة 128 GB بـ $6,950 في أمريكا ونسخ 64 GB من $4,999. المواصفات للذكاء الاصطناعي المحلي والبدائل ولمن يناسب الشراء.',
      'datePublished': '2026-10-31',
      'dateModified': '2027-01-01',
      'author': {
        '@type': 'Person',
        'name': 'Hans Kuepper',
        'sameAs': 'https://www.linkedin.com/in/hanskuepper/',
      },
      'publisher': {
        '@type': 'Organization',
        'name': 'PromptQuorum',
        'url': 'https://www.promptquorum.com',
      },
      'inLanguage': 'ar',
      'url': 'https://www.promptquorum.com/ar/local-llms/nvidia-dgx-spark-local-ai-workstation',
      'articleBody': 'يبلغ سعر NVIDIA DGX Spark بسعة 128 GB في الولايات المتحدة $6,950 منذ أكتوبر 2026، وتبدأ نسخ OEM بسعة 64 GB من $4,999. يستحق الشراء إذا كنت تحتاج إلى CUDA أو الضبط الدقيق أو ربط الأجهزة وتعمل على Linux؛ أما إذا أردت Windows أو سعرًا أقل فانظر البدائل أدناه.',
      'educationalLevel': 'Intermediate',
      'proficiencyLevel': 'Intermediate',
      'audience': { '@type': 'Audience', 'audienceType': 'المشترون والمطورون الذين يفكرون في NVIDIA DGX Spark (GB10) كمحطة عمل للذكاء الاصطناعي المحلي' },
    },
  },
  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-10-31',
    dateModified: '2027-01-01',
    next_refresh_due: '2027-05-01',
    current_hardware_mentioned: [
      'NVIDIA DGX Spark',
      'NVIDIA GB10 Grace Blackwell Superchip',
      'AMD Ryzen AI Halo',
    ],
    designSkin: 'hub',
    affiliateDisclosure: true,
    theme: 'Overview & Reference',
    heroImage: '/images/nvidia-dgx-spark-local-ai-workstation-hero-ko.webp',
    title: '로컬 AI용 NVIDIA DGX Spark 가격과 사양',
    seoTitle: 'NVIDIA DGX Spark 가격: 로컬 AI, 최대 4대 연결',
    intro:
      'NVIDIA DGX Spark는 GB10 Grace Blackwell Superchip을 중심으로 만든 1.2kg의 데스크톱 컴퓨터로, 128GB 통합 메모리와 기기 간 연결용 200Gbps ConnectX-7 네트워크 어댑터를 갖추었습니다. 책상 위에서 CUDA와 NVIDIA의 AI 소프트웨어 스택을 쓰고자 하는 개발자를 대상으로 합니다. 출시 이후 가격이 올랐으므로, 아래 가격표에는 각 항목마다 출처를 표기했습니다.',
    metaDescription:
      'NVIDIA DGX Spark 가격: 국내 128GB 최저 ₩12,500,000, 미국 $6,950, 64GB는 $4,999부터. 로컬 AI용 사양, 대안 비교, 추천 대상을 정리했습니다.',
    twitterDescription:
      '로컬 AI용 NVIDIA DGX Spark: 날짜가 표시된 국내·미국 가격, GB10 사양, 제3자 테스트, 대안과 추천 대상.',
    readTime: '8분 읽기',
    educationalLevel: 'Intermediate',
    audience: 'NVIDIA DGX Spark(GB10)를 로컬 AI 워크스테이션으로 고려하는 구매자와 개발자',
    primaryTerm: 'NVIDIA DGX Spark',
    targetKeywords: [
      'nvidia dgx spark',
      'dgx spark 가격',
      'dgx spark 사양',
      'gb10 로컬 ai',
      'dgx spark vs ryzen ai halo',
    ],
    leadAnswerBlock:
      '**NVIDIA DGX Spark 128GB는 국내 다나와 최저가가 ₩12,500,000이고 미국에서는 2026년 10월부터 $6,950이며, 64GB OEM 모델은 $4,999부터입니다. CUDA, 파인튜닝, 클러스터링이 필요하고 Linux를 쓴다면 살 만하고, Windows나 더 낮은 가격을 원하면 아래 대안을 확인하십시오.**',
    quickAnswerTop: {
      ko: {
        question: 'NVIDIA DGX Spark는 로컬 AI용으로 구매할 만합니까?',
        answer:
          'CUDA, NVIDIA의 소프트웨어 스택 또는 2대 클러스터링이 필요하고 Linux를 사용할 수 있는 개발자에게 적합합니다. Windows를 원하거나 기가바이트당 낮은 가격을 중시하는 구매자에게는 덜 적합합니다. 출시 이후 가격이 올랐으므로 먼저 현재 판매 가격을 비교하십시오.',
        bullets: [
          '하드웨어: GB10, Arm 코어 20개, 273 GB/s의 128GB 통합 메모리',
          '가격: 국내 최저 ₩12,500,000(2026-12-21 갱신), 미국 128GB $6,950(2026-10-03), 64GB OEM 모델 $4,999부터',
          'StorageReview의 vLLM 테스트(2026-07-06): Spark가 배치 64의 18개 시나리오 모두에서 Ryzen AI Halo를 앞섰습니다',
          'NVIDIA는 운영체제로 DGX OS(Ubuntu 기반)를 명시하며 Windows는 명시하지 않음',
        ],
        updatedDate: '2027-01',
      },
    },
    toc: [
      { label: '핵심 내용', anchor: 'tldr' },
      { label: 'NVIDIA DGX Spark 가격 및 구매 가능 여부', anchor: 'pricing' },
      { label: 'NVIDIA DGX Spark란', anchor: 'overview' },
      { label: 'NVIDIA DGX Spark 사양', anchor: 'specs' },
      { label: '독립 보고서가 보여 주는 것', anchor: 'evidence' },
      { label: '적합한 경우와 피해야 할 경우', anchor: 'fit' },
      { label: '같은 범주의 대안', anchor: 'alternatives' },
      { label: 'NVIDIA DGX Spark와 대안 2종 비교', anchor: 'comparison' },
      { label: 'NVIDIA DGX Spark 구매처', anchor: 'buy' },
      { label: '자주 묻는 질문', anchor: 'faq' },
      { label: '출처', anchor: 'sources' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'NVIDIA DGX Spark는 128GB 통합 메모리를 갖춘 소형 GB10 데스크톱으로, CUDA와 클러스터링이 필요한 개발자를 위한 제품이며 가격은 출시가보다 크게 올랐습니다.' },
      { type: 'plain-terms', content: '이 페이지는 NVIDIA의 사양서와 제3자 보고서를 바탕으로 하며, PromptQuorum은 이 기기를 테스트하지 않았습니다. 통합 메모리란 프로세서와 그래픽이 하나의 RAM 풀을 공유한다는 뜻으로, 그래픽 카드 자체 메모리에 들어가지 않는 큰 모델도 불러올 수 있습니다.' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '핵심 내용',
        isTldr: true,
        items: [
          '메모리: 256비트 버스에 273 GB/s의 LPDDR5x 128GB이며, NVIDIA는 최대 200B 파라미터 모델의 추론을 지원한다고 밝히고 있습니다.',
          '가격: 128GB는 국내 최저 ₩12,500,000, 미국 $6,950이며 64GB OEM 모델은 $4,999부터입니다.',
          '속도: StorageReview의 vLLM 서빙 테스트에서 Spark는 배치 64의 18개 시나리오 모두에서 AMD Ryzen AI Halo를 앞섰습니다.',
          '클러스터링: QSFP 포트 두 개를 갖춘 200Gbps ConnectX-7로 기기를 연결하며, NVIDIA는 시스템 네 대로 700B 파라미터를 지원한다고 밝히고 있습니다.',
          '소프트웨어: NVIDIA는 운영체제로 DGX OS(Ubuntu 기반)를 명시합니다. Windows가 필요한 구매자는 아래 대안을 확인하십시오.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'NVIDIA DGX Spark 가격 및 구매 가능 여부',
        itemHeadings: true,
        content:
          '**NVIDIA DGX Spark 128GB는 국내 다나와 최저가가 ₩12,500,000이고 미국에서는 $6,950입니다.** 64GB OEM 모델은 $4,999부터입니다. 판매처마다 가격이 다르므로 주문 전에 실시간 판매 페이지를 확인하십시오. 같은 급의 모든 기기 비교는 [로컬 AI 워크스테이션: Strix Halo와 DGX Spark](/ko/local-llms/local-ai-workstations-strix-halo-vs-dgx-spark)를 참고하십시오.',
        columns: ['구성', '가격', '출처 및 날짜', '상태'],
        rows: [
          { '구성': '128GB / 4TB, 한국', '가격': '₩12,500,000부터', '출처 및 날짜': '[다나와](https://prod.danawa.com/info/?pcode=122686466), 2026-12-21', '상태': '다나와 최저가' },
          { '구성': '128GB / 4TB, 미국', '가격': '$6,950', '출처 및 날짜': 'ServeTheHome, 2026-10-03', '상태': '현재 미국 가격' },
          { '구성': '64GB(OEM 전용), 미국', '가격': '$4,999부터', '출처 및 날짜': 'NVIDIA 블로그, 2026-10-02', '상태': '2026-10-23부터 6개 OEM 판매' },
          { '구성': 'Founders Edition 128GB, 미국', '가격': '$4,699', '출처 및 날짜': 'NVIDIA 개발자 포럼, 2026-02-25', '상태': '2026년 10월 변경' },
          { '구성': '출시가 128GB, 미국', '가격': '$3,999', '출처 및 날짜': 'NVIDIA 개발자 포럼, 2026-02-25', '상태': '변경됨' },
        ],
        note: 'NVIDIA 제품 페이지에는 가격이 없으며 구매자를 NVIDIA 마켓플레이스와 리테일 파트너로 안내합니다. 국내 가격은 판매처와 세금에 따라 다를 수 있습니다.',
      },
      overview: {
        id: 'overview',
        title: 'NVIDIA DGX Spark란',
        content: [
          '**DGX Spark는 GB10 Grace Blackwell Superchip을 중심으로 만든 NVIDIA의 소형 데스크톱 AI 컴퓨터로, 20코어 Arm CPU와 Blackwell GPU가 하나의 메모리 풀을 공유합니다.** NVIDIA는 자사 마켓플레이스와 리테일 파트너를 통해 Founders Edition을 판매합니다. 같은 플랫폼의 OEM 버전은 파트너사가 제공합니다.',
          'NVIDIA는 2026-10-02에 Acer, ASUS, Dell, Gigabyte, HP, MSI를 통해서만 판매되는 64GB 구성을 발표했으며, 2026-10-23부터 구매할 수 있습니다. 128GB 모델과 같은 GB10 칩, DGX OS, 소프트웨어 스택을 사용합니다.',
        ],
      },
      specs: {
        id: 'specs',
        title: 'NVIDIA DGX Spark 사양',
        itemHeadings: true,
        columns: ['사양', '세부 내용'],
        rows: [
          { '사양': '프로세서', '세부 내용': '20코어 Arm: Cortex-X925 10개 + Cortex-A725 10개' },
          { '사양': 'GPU', '세부 내용': 'Blackwell, 5세대 Tensor Core, 4세대 RT Core' },
          { '사양': 'AI 성능', '세부 내용': '최대 1 PFLOP FP4 (이론치, 희소성 적용 시)' },
          { '사양': '메모리', '세부 내용': '128GB LPDDR5x 통합 메모리, 64GB는 OEM 파트너 전용' },
          { '사양': '메모리 버스 및 대역폭', '세부 내용': '256비트, 273 GB/s' },
          { '사양': '스토리지', '세부 내용': '최대 4TB NVMe M.2, 자체 암호화' },
          { '사양': '네트워킹', '세부 내용': 'ConnectX-7 200Gbps(QSFP 2개), 10GbE RJ-45, Wi-Fi 7, Bluetooth 5.4' },
          { '사양': '포트 및 디스플레이', '세부 내용': 'USB-C 4개, HDMI 2.1a 1개, USB-C 경유 최대 DisplayPort 3개' },
          { '사양': '전원', '세부 내용': '240W 전원 어댑터, GB10 TDP 140W' },
          { '사양': '크기 및 무게', '세부 내용': '150 x 150 x 50.5 mm, 1.2kg' },
          { '사양': '운영체제', '세부 내용': 'NVIDIA DGX OS(Ubuntu 기반)' },
          { '사양': '소음(ECMA-109)', '세부 내용': 'GPU 최대 부하 시 음향 파워 35dB, 유휴 시 19dB' },
          { '사양': 'NVIDIA의 모델 크기 주장', '세부 내용': '추론 최대 200B(128GB) 또는 100B(64GB), 파인튜닝 최대 70B, 128GB 기기 2대로 400B, 4대로 700B' },
        ],
        note: '모든 행은 [NVIDIA DGX Spark 제품 페이지](https://www.nvidia.com/en-us/products/workstations/dgx-spark/)에서 가져왔습니다. NVIDIA는 시스템 두세 대의 클러스터는 QSFP 케이블로 직접 연결할 수 있고, 네 대는 외부 200GbE 스위치가 필요하다고 밝히고 있습니다. 같은 페이지에는 네 대를 스위치 없이 링으로 연결하는 HPC Developer Kit도 소개되어 있습니다. 이 페이지에는 CUDA 코어 수가 명시되어 있지 않습니다.',
      },
      evidence: {
        id: 'evidence',
        title: '독립 보고서가 보여 주는 것',
        content: [
          '**저희가 찾은, 수치가 공개된 직접 비교는 2026-07-06에 게시된 [StorageReview의 Ryzen AI Halo 리뷰](https://www.storagereview.com/review/amd-ryzen-ai-halo-review-a-dual-os-200b-parameter-desktop-takes-on-the-dgx-spark)이며, 여기서 Spark는 vLLM 18개 시나리오 모두에서 앞섰습니다.** 이 테스트는 Linux에서 배치 64로 GPT OSS 120B를 포함한 여섯 개 모델에 대해 온라인 서빙을 실행했습니다. Spark는 16개 시나리오에서 약 1.9배~13.4배 앞섰고, 디코드 중심의 두 실행에서는 약 11~12% 앞섰습니다. 같은 리뷰는 Ryzen AI Halo에 10GbE 포트가 하나뿐이며 200G 패브릭이 없다고 언급합니다.',
          '**[ServeTheHome의 출시 리뷰](https://www.servethehome.com/nvidia-dgx-spark-review-the-gb10-machine-is-so-freaking-cool/3/)는 2025-10-14에 게시되었으며, 튜닝하지 않은 Ollama에서 gpt-oss 120B는 초당 14.48토큰, gpt-oss 20B는 종종 49토큰 이상을 측정했습니다.** 이 리뷰는 초기 샘플을 다루었고, 디스플레이 문제를 보고했으며, Linux에서만 테스트했습니다. 댓글에서 독자들이 120B 수치에 의문을 제기했으므로, 상한이 아니라 기본 설정에서의 수치로 받아들이십시오.',
          'Tom\'s Hardware는 헤드라인에서 Spark가 Ryzen AI Max+ 395를 앞선다고 밝힌 [DGX Spark 리뷰](https://www.tomshardware.com/pc-components/gpus/nvidia-dgx-spark-review/4)를 게시했습니다. 이 리뷰의 수치는 인용하지 않습니다. 공개된 결과는 런타임과 소프트웨어 버전에 따라서도 달라집니다.',
        ],
      },
      fit: {
        id: 'fit',
        title: '적합한 경우와 피해야 할 경우',
        content:
          '**DGX Spark는 CUDA, NVIDIA AI 소프트웨어 스택, 최대 70B 파라미터 파인튜닝, 2대 클러스터링이 필요하고 Linux에서 작업할 수 있는 개발자에게 적합합니다.** Windows, GB당 최저 가격, 범용 PC를 원하는 분에게는 덜 적합합니다. 메모리 구간별로 GPU, Mac, 다른 미니 PC와 비교하려면 [로컬 LLM 하드웨어 가이드](/ko/local-llms/local-llm-hardware-guide)를 참고하세요.',
        items: [
          '작업 흐름이 CUDA나 NVIDIA의 AI 소프트웨어에 의존하고 Linux에서 작업할 수 있다면 선택하십시오.',
          '더 큰 모델을 위해 200Gbps 포트로 두 대를 연결할 계획이라면 선택하십시오.',
          '파인튜닝 실험에는 선택하십시오. NVIDIA는 최대 70B 파라미터까지 지원한다고 밝히고 있습니다.',
          'Windows가 필요하거나 128GB를 넘는 메모리가 필요하다면 피하십시오. Ryzen AI Halo는 Windows 11를 지원하고, Framework Desktop은 192GB 구성을 사전 주문으로 제공합니다.',
          '기가바이트당 가격이 구매를 좌우한다면 피하십시오. 출처가 표기된 가격표에서 가격이 얼마나 움직였는지 확인할 수 있습니다.',
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: '같은 범주의 대안',
        items: [
          '[Ryzen AI Halo](/ko/local-llms/amd-ryzen-ai-halo-local-ai-workstation): Windows 11 또는 Linux를 지원하는 AMD의 128GB 개발자 플랫폼이지만, 10GbE 포트가 하나뿐이고 StorageReview의 서빙 테스트에서 더 느렸습니다.',
          '[Framework Desktop](/ko/local-llms/framework-desktop-local-ai-workstation): [Framework](https://frame.work/desktop)에 따르면 4.5L 케이스에 192GB 구성을 사전 주문으로 제공합니다. 배치 상태는 해당 페이지에서 확인하십시오.',
          '[로컬 AI 워크스테이션: Strix Halo 대 DGX Spark](/ko/local-llms/local-ai-workstations-strix-halo-vs-dgx-spark): 이 범주의 모든 기기를 비교한 범주 비교 글입니다.',
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'NVIDIA DGX Spark와 대안 2종 비교',
        content:
          '**DGX Spark는 클러스터용 200Gbps 어댑터를 갖추었고, AMD Ryzen AI Halo는 10GbE 포트가 하나이며 2026년 7월 $3,999로 보도되었습니다.** 각 가격에는 보도일을 표시했습니다. 두 대안은 확인된 국내 가격을 찾지 못해 미국 달러로 표시했습니다.',
        columns: ['기기', '메모리', '대역폭', '미국 가격 및 날짜', '운영체제'],
        rows: [
          { '기기': 'NVIDIA DGX Spark', '메모리': '128GB', '대역폭': '273GB/s', '미국 가격 및 날짜': '$6,950(2026-10-03)', '운영체제': 'DGX OS(Linux)' },
          { '기기': 'AMD Ryzen AI Halo', '메모리': '128GB', '대역폭': '256GB/s', '미국 가격 및 날짜': '$3,999(2026-07-06)', '운영체제': 'Windows 11 또는 Linux' },
          { '기기': 'Framework Desktop', '메모리': '192GB', '대역폭': '273GB/s', '미국 가격 및 날짜': '$6,799(2026-10-01)', '운영체제': 'Linux(192GB는 Windows 미지원)' },
        ],
      },
      buy: {
        id: 'buy',
        title: 'NVIDIA DGX Spark 구매처',
        content:
          '**다나와의 국내 판매처 또는 NVIDIA 제품 페이지에서 연결되는 마켓플레이스와 파트너를 통해 구매할 수 있습니다.** 수수료가 없는 일반 링크입니다.',
        affiliateLinks: [
          machineBuyLink('nvidia-dgx-spark', 'danawa', 'ko', '다나와 가격 비교'),
          machineBuyLink('nvidia-dgx-spark', 'nvidia', 'ko', 'NVIDIA 제품 페이지'),
        ],
      },
      faqSection: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'DGX Spark에서 Windows를 실행할 수 있습니까?',
            a: 'NVIDIA는 운영체제로 DGX OS를 명시하며 이를 Ubuntu 기반이라고 설명합니다. StorageReview는 Spark가 Linux 기반 DGX OS만 실행한다고 설명합니다.',
          },
          {
            q: 'DGX Spark 두 대를 결합할 수 있습니까?',
            a: '예. NVIDIA는 시스템 두세 대의 클러스터는 QSFP 케이블로 직접 연결할 수 있고, 네 대 클러스터는 외부 200GbE 스위치가 필요하다고 밝히고 있습니다. 같은 페이지에는 네 대를 스위치 없이 링으로 연결하는 HPC Developer Kit도 소개되어 있습니다.',
          },
          {
            q: 'DGX Spark의 OEM 버전은 어디서 판매합니까?',
            a: 'NVIDIA는 64GB 모델의 파트너로 Acer, ASUS, Dell, Gigabyte, HP, MSI를 꼽습니다.',
          },
          {
            q: '소음은 어느 정도입니까?',
            a: 'NVIDIA는 ECMA-109 기준으로 측정한 평균 A 가중 음향 파워가 최대 GPU 부하에서 35dB, 유휴 시 19dB라고 밝히고 있습니다.',
          },
          {
            q: '64GB 모델도 같은 소프트웨어를 실행합니까?',
            a: 'NVIDIA에 따르면 그렇습니다. 같은 GB10 칩, DGX OS, AI 소프트웨어 스택을 사용하며, 단일 기기의 추론 한계는 100B 파라미터로 명시되어 있습니다.',
          },
          {
            q: 'DGX Spark를 $6,950보다 싸게 살 수 있나요?',
            a: '메모리를 줄이면 가능합니다. NVIDIA에 따르면 64GB OEM 모델은 $4,999부터입니다. $6,950은 미국의 128GB / 4TB 모델 가격입니다.',
          },
          {
            q: '128GB 한 대와 64GB 두 대 중 어느 쪽이 낫나요?',
            a: '128GB 한 대가 더 저렴합니다. 64GB 두 대는 $9,998부터이고 128GB는 $6,950입니다. 두 대를 쓰면 GB10 칩이 하나 늘며, NVIDIA는 두 대 조합에서 최대 200B 파라미터 모델을 지원한다고 밝힙니다.',
          },
          {
            q: 'DGX Spark에서 70B 모델이 돌아가나요?',
            a: '메모리상으로는 가능합니다. NVIDIA는 128GB에서 최대 200B 파라미터 추론과 70B까지의 파인튜닝을 명시합니다. 검증 가능한 70B 실측 속도는 찾지 못해 수치를 싣지 않았습니다.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[NVIDIA DGX Spark: Official Product Page](https://www.nvidia.com/en-us/products/workstations/dgx-spark/) — 사양, 모델 크기 주장, 클러스터링, 운영체제.',
          '[NVIDIA Blog: DGX Spark 64GB](https://blogs.nvidia.com/?p=98570) — 2026-10-02 게시: 64GB 구성, 시작가 $4,999, OEM 파트너 여섯 곳, 2026-10-23 구매 가능.',
          '[NVIDIA Developer Forum: Price Change Announcement](https://forums.developer.nvidia.com/t/2-23-2026-price-change-announcement/361713) — Founders Edition 권장 소비자 가격을 $3,999에서 $4,699로 인상, 2026-02-25 게시.',
          '[ServeTheHome: DGX Spark 64GB launched, 128GB price increases](https://servethehome.com/nvidia-dgx-spark-64gb-launched-and-big-128gb-gb10-price-increases) — 2026-10-03 보도: 128GB $6,950와 64GB OEM 시작가.',
          '[StorageReview: AMD Ryzen AI Halo vs. DGX Spark](https://www.storagereview.com/review/amd-ryzen-ai-halo-review-a-dual-os-200b-parameter-desktop-takes-on-the-dgx-spark) — 2026-07-06에 게시된 vLLM 서빙 비교.',
          '[ServeTheHome: NVIDIA DGX Spark Review](https://www.servethehome.com/nvidia-dgx-spark-review-the-gb10-machine-is-so-freaking-cool/3/) — 튜닝하지 않은 Ollama 결과가 포함된 2025-10-14 게시 출시 리뷰.',
          '[Tom\'s Hardware: NVIDIA DGX Spark Review](https://www.tomshardware.com/pc-components/gpus/nvidia-dgx-spark-review/4) — 헤드라인에서 Spark를 Ryzen AI Max+ 395와 비교한 리뷰입니다.',
          '[다나와: NVIDIA DGX Spark 128GB](https://prod.danawa.com/info/?pcode=122686466) — 국내 가격, 2026-12-21 갱신.',
          '[BornCity: Framework Desktop 192 GB](https://borncity.com/news/framework-desktop-bis-zu-192-gb-ram-und-preise-ab-6-799-us-dollar/) — 192GB 구성 가격, 2026-10-01 게시.',
          '[Framework Community: 192GB Framework Desktop open for pre-order](https://community.frame.work/t/192gb-framework-desktop-open-for-pre-order/85192) — 273 GB/s, Linux only, 2026-09-30.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      'headline': '로컬 AI용 NVIDIA DGX Spark 가격과 사양',
      'description': 'NVIDIA DGX Spark 가격: 국내 128GB 최저 ₩12,500,000, 미국 $6,950, 64GB는 $4,999부터. 로컬 AI용 사양, 대안 비교, 추천 대상을 정리했습니다.',
      'datePublished': '2026-10-31',
      'dateModified': '2027-01-01',
      'author': {
        '@type': 'Person',
        'name': 'Hans Kuepper',
        'sameAs': 'https://www.linkedin.com/in/hanskuepper/',
      },
      'publisher': {
        '@type': 'Organization',
        'name': 'PromptQuorum',
        'url': 'https://www.promptquorum.com',
      },
      'inLanguage': 'ko',
      'url': 'https://www.promptquorum.com/ko/local-llms/nvidia-dgx-spark-local-ai-workstation',
      'articleBody': 'NVIDIA DGX Spark 128GB는 국내 다나와 최저가가 ₩12,500,000이고 미국에서는 2026년 10월부터 $6,950이며, 64GB OEM 모델은 $4,999부터입니다. CUDA, 파인튜닝, 클러스터링이 필요하고 Linux를 쓴다면 살 만하고, Windows나 더 낮은 가격을 원하면 아래 대안을 확인하십시오.',
      'educationalLevel': 'Intermediate',
      'proficiencyLevel': 'Intermediate',
      'audience': { '@type': 'Audience', 'audienceType': 'NVIDIA DGX Spark(GB10)를 로컬 AI 워크스테이션으로 고려하는 구매자와 개발자' },
    },
  },
}
