import type { Language } from '@/lib/blog/blogContent'
import type { PromptBiteArticle } from '../types'

export const article: Partial<Record<Language, PromptBiteArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/runpod-vs-vastai-pricing-overview-hero-en.webp',
    title: 'Runpod vs Vast.ai: Pricing Compared and Which to Pick',
    seoTitle: 'Runpod vs Vast.ai: Pricing Compared, Which to Pick',
    metaDescription: 'Runpod vs Vast.ai pricing: Runpod\'s published GPU rates, Vast.ai\'s host-set offers, plus billing, storage and data transfer. Pages read 2026-12-23.',
    twitterDescription: 'Runpod vs Vast.ai: published per-second GPU rates vs host-set offers, interruptible tiers, storage and data-transfer rules. Provider pages read 2026-12-23.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    last_full_refresh: '2026-12-23',
    next_seo_review_due: '2027-04-01',
    last_seo_review: '2026-12-23',
    current_models_mentioned: [],
    current_hardware_mentioned: ['RTX 3090', 'RTX 4090', 'RTX 5090', 'RTX A6000', 'L40S', 'A100', 'H100'],
    educationalLevel: 'Intermediate',
    audience: 'Developers choosing between Runpod and Vast.ai for GPU rentals',
    affiliateDisclosure: true,
    affiliatePage: true,
    parentArticle: '/power-local-llm/best-gpu-buying-guide-local-llm-2026',
    siblingBites: ['cloud-gpu-cost-per-hour', 'cheapest-way-to-run-70b-model-locally'],
    is_living_page: false,
    readTime: '6 min read',
    leadAnswerBlock:
      'Runpod publishes fixed hourly GPU rates; Vast.ai lists host-set offers and an interruptible tier that Runpod says it does not sell. Both bill per second. Which costs less depends on the GPU and the live offers, so compare both. Provider pages read on 23 December 2026.',
    toc: [
      { label: 'Quick Answer', anchor: '#best-pick' },
      { label: 'Runpod vs Vast.ai at a Glance', anchor: '#comparison' },
      { label: 'GPU Rates by Provider', anchor: '#price-reference' },
      { label: 'Don\'t Compare Only $/Hour', anchor: '#cost-per-output' },
      { label: 'For 70B Models', anchor: '#70b-models' },
      { label: 'How This Page Was Built', anchor: '#methodology' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Related Reading', anchor: '#related' },
    ],
    intro:
      'Runpod and Vast.ai both rent GPUs billed per second, but with different models. Runpod\'s pricing page lists a fixed rate per GPU. Vast.ai is a marketplace where hosts list machines and set prices, with on-demand, interruptible and reserved options. This page sets out what each provider states about pricing, billing, storage and data transfer, read from their own pages on 23 December 2026. PromptQuorum did not rent or benchmark either service.',
    snippetBlocks: [
      { type: 'one-sentence', text: 'Runpod lists fixed per-second GPU rates (RTX 4090: $0.89/hr, read on 23 December 2026), while Vast.ai prices come from host offers that include an interruptible, bid-based tier.' },
      { type: 'plain-terms', text: 'Think of Runpod as a price list and Vast.ai as a marketplace: one rate per GPU on one side, many host offers on the other. Compare storage, data transfer and interruptions as well as the hourly rate, using the providers\' own pages.' },
    ],
    quickAnswerTop: {
      en: {
        question: 'Runpod vs Vast.ai: how do their prices and billing differ?',
        answer: 'Runpod states fixed per-second rates (RTX 4090: $0.89/hr, read on 23 December 2026) and no interruptible tier. Vast.ai prices come from host offers, so the rate depends on the live listing; its interruptible tier is bid-based and can be stopped.',
        bullets: [
          'Runpod: published list rate per GPU, no spot tier per its pricing FAQ, no data-transfer fees per its docs.',
          'Vast.ai: host-set offers, on-demand, interruptible and reserved types, data transfer billed per byte at a host-specific price.',
          'Rates change on both sites. Check the provider pages before renting; this page dates every figure.',
        ],
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Runpod\'s pricing page lists fixed per-second rates per GPU (RTX 4090: $0.89/hr, read on 23 December 2026); Vast.ai prices come from host offers.',
          'Runpod\'s pricing FAQ says it sells no spot or preemptible instances; Vast.ai\'s interruptible tier is bid-based and can be stopped by higher bids.',
          'Compare total cost, not only $/hr: Runpod\'s docs list no data-transfer fees, Vast.ai bills bandwidth per byte at a host-specific price, and storage is billed while an instance is stopped.',
          'A Llama 3.3 70B Q4_K_M file is about 42.5 GB, more than any 24 GB card holds; RTX A6000 48GB is $0.69/hr and A100 PCIe 80GB $2.09/hr on Runpod.',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Quick Answer',
        content: [
          '<strong>Runpod and Vast.ai differ more in how prices are set than in billing: both bill per second.</strong> Runpod publishes a rate per GPU; Vast.ai shows live offers from hosts, so the same GPU can have many prices.',
        ],
        items: [
          'Runpod: published list rates on its pricing page, no interruptible tier, no data-transfer fees (Runpod docs).',
          'Vast.ai: host-set offers in on-demand, interruptible and reserved types, with data transfer billed per byte (Vast.ai docs).',
          'Which one costs less depends on the GPU, the live Vast.ai offers and how long the job runs, so compare both before renting.',
        ],
        affiliateLinks: [
          { url: 'https://www.runpod.io', productName: 'Runpod', productCategory: 'cloud-gpu', label: 'Check Runpod GPU prices' },
          { url: 'https://www.vast.ai', productName: 'Vast.ai', productCategory: 'cloud-gpu', label: 'Check Vast.ai GPU prices' },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Runpod vs Vast.ai at a Glance',
        content: [
          'Each row states what the provider publishes on its own pages ([Runpod pricing](https://www.runpod.io/pricing) and [Runpod docs](https://docs.runpod.io/pods/pricing); [Vast.ai pricing](https://vast.ai/pricing) and [Vast.ai docs](https://docs.vast.ai)), read on 23 December 2026. PromptQuorum did not rent or test either service.',
          'For provider write-ups, read the <a href="/power-local-llm/runpod-review" class="text-primary hover:underline">Runpod review</a> and the <a href="/power-local-llm/vast-ai-review" class="text-primary hover:underline">Vast.ai review</a>, or see the overview: <a href="/power-local-llm/best-cloud-gpu-providers" class="text-primary hover:underline">best cloud GPU providers</a>. A third marketplace option is covered in the <a href="/power-local-llm/clore-ai-review" class="text-primary hover:underline">Clore.ai review</a>.',
        ],
        columns: ['Topic', '[Runpod](https://www.runpod.io/pricing)', '[Vast.ai](https://vast.ai/pricing)'],
        rows: [
          { 'Topic': 'Pricing model', 'Runpod': 'Fixed list rate per GPU', 'Vast.ai': 'Host-set offers, live prices' },
          { 'Topic': 'Billing unit', 'Runpod': 'Per second', 'Vast.ai': 'Per second, no rounding up' },
          { 'Topic': 'Interruptible tier', 'Runpod': 'None (pricing FAQ)', 'Vast.ai': 'Yes, bid-based, can be stopped' },
          { 'Topic': 'Data transfer', 'Runpod': 'No ingress or egress fees', 'Vast.ai': 'Per byte, varies by host' },
          { 'Topic': 'Storage while stopped', 'Runpod': 'Volume disk $0.20/GB-month', 'Vast.ai': 'Billed while instance exists' },
          { 'Topic': 'Minimum to start', 'Runpod': '1 hour of credits', 'Vast.ai': '$5 minimum deposit' },
          { 'Topic': 'GPU range', 'Runpod': 'Listed GPUs, 30+ regions', 'Vast.ai': '68+ GPU types, 40+ data centers' },
          { 'Topic': 'Reliability info', 'Runpod': 'Secure Cloud: [T3/T4 data centers](https://docs.runpod.io/pods/overview)', 'Vast.ai': 'Reliability Score per offer' },
        ],
      },
      priceRef: {
        id: 'price-reference',
        title: 'GPU Rates by Provider',
        content: [
          'Runpod list rates per hour are from its [pricing page](https://www.runpod.io/pricing) (page dated 15 December 2026, read on 23 December 2026). Vast.ai\'s pricing page shows no fixed per-GPU rates: its prices are live host offers, which could not be read. Its [CLI page](https://vast.ai/developers/cli) advertises GPUs "from $0.14/hr (spot) and $0.50/hr (on-demand)", a floor that is not tied to one GPU.',
          'Third-party snapshot: [aliteq](https://aliteq.com/vast-ai-review) publishes typical Vast.ai on-demand prices from an hourly feed (18 December 2026, read on 23 December 2026). Aliteq runs a Vast.ai referral page and PromptQuorum did not verify its figures. The sources and dates differ, so the columns are not a like-for-like test.',
          'Aliteq lists the interruptible RTX 4090 median at $0.39/hr against $0.45/hr on-demand, so the interruptible saving is not always large.',
        ],
        columns: ['GPU', 'Runpod list rate', 'Vast.ai typical (aliteq)'],
        rows: [
          { 'GPU': 'RTX 3090', 'Runpod list rate': '$0.50/hr', 'Vast.ai typical (aliteq)': '$0.22/hr' },
          { 'GPU': 'RTX 4090', 'Runpod list rate': '$0.89/hr', 'Vast.ai typical (aliteq)': '$0.45/hr' },
          { 'GPU': 'RTX 5090', 'Runpod list rate': '$1.39/hr', 'Vast.ai typical (aliteq)': '$0.64/hr' },
          { 'GPU': 'RTX A6000 48GB', 'Runpod list rate': '$0.69/hr', 'Vast.ai typical (aliteq)': '$0.49/hr' },
          { 'GPU': 'L40S', 'Runpod list rate': '$1.09/hr', 'Vast.ai typical (aliteq)': '$0.63/hr' },
          { 'GPU': 'A100 SXM 80GB', 'Runpod list rate': '$2.19/hr', 'Vast.ai typical (aliteq)': '$1.14/hr' },
          { 'GPU': 'H100 SXM', 'Runpod list rate': '$4.39/hr', 'Vast.ai typical (aliteq)': '$3.34/hr' },
        ],
      },
      runpodDetail: {
        id: 'runpod-detail',
        title: 'Runpod: What Its Pages State',
        content: [
          'Runpod\'s pricing page lists on-demand pods billed per second with no commitment. Its [pods pricing docs](https://docs.runpod.io/pods/pricing) state there are no fees for data ingress or egress and that you need at least one hour of credits for the selected configuration to deploy an on-demand pod. Its pricing FAQ says Runpod sells no spot or preemptible instances.',
          'Storage is billed too: container disk $0.10/GB-month (not charged while stopped), volume disk $0.10/GB-month running and $0.20/GB-month stopped, network volume $0.09/GB-month. At a $0 balance pods stop, and pods without a network volume are terminated with their data unrecoverable, per the same docs. Runpod\'s [maintenance docs](https://docs.runpod.io/pods/maintenance-and-outages) say outages and maintenance can occur and that container storage is lost when a pod is stopped, interrupted or terminated.',
        ],
        affiliateLinks: [
          { url: 'https://www.runpod.io', productName: 'Runpod', productCategory: 'cloud-gpu', label: 'See current Runpod GPU prices' },
        ],
      },
      vastaiDetail: {
        id: 'vastai-detail',
        title: 'Vast.ai: What Its Pages State',
        content: [
          'Vast.ai is a marketplace: hosts list machines, and each offer card shows the price, a maximum duration and a Reliability Score ("a measure of the machine\'s historical uptime and health"; all machines start at 60%). Per the [Vast.ai docs](https://docs.vast.ai/guides/reference/faq/rental-types), on-demand has a fixed price set by the host and cannot be interrupted; interruptible means you set a bid and higher bids can stop your instance; reserved is up to 50% off on 1, 3 or 6 month terms.',
          'Costs beyond the GPU: storage is billed while the instance exists, even when stopped, so delete it to stop the charge. Bandwidth is billed per byte and varies by host; the offer-card price includes the hourly storage cost. The [minimum deposit](https://docs.vast.ai/documentation/get-started/quickstart) is $5. Vast.ai\'s security FAQ says individual hosts may have less formal security measures than its Secure Cloud tier; see the [Vast.ai review](/power-local-llm/vast-ai-review).',
        ],
        affiliateLinks: [
          { url: 'https://www.vast.ai', productName: 'Vast.ai', productCategory: 'cloud-gpu', label: 'Find GPUs on Vast.ai' },
        ],
      },
      costPerOutput: {
        id: 'cost-per-output',
        title: 'Don\'t Compare Only $/Hour',
        content: [
          'A lower hourly rate is not a lower cost if the machine is slower or the job moves large files. Cost per million output tokens = hourly price ÷ (tokens per second × 3600) × 1 million.',
          'Arithmetic with assumed speeds, not a measurement: at $0.89/hr (Runpod\'s RTX 4090 list rate) and an assumed 30 tokens per second, the result is about $8.24 per million tokens; at an assumed 60 tokens per second, about $4.12. Replace the assumed speed with your own measured value.',
          'Then add the lines outside the GPU rate: persistent storage time, and data transfer, which Runpod\'s docs list as free and Vast.ai bills per byte at a host-specific price.',
        ],
      },
      seventyB: {
        id: '70b-models',
        title: 'For 70B Models',
        content: [
          'A Llama 3.3 70B Q4_K_M GGUF file is 42.5 GB ([bartowski on Hugging Face](https://huggingface.co/bartowski/Llama-3.3-70B-Instruct-GGUF), read on 23 December 2026). That is before the context cache and above any 24 GB card, so a 48 GB or 80 GB card, or several GPUs, is the next size to look at.',
          'Runpod list rates for those sizes, read on 23 December 2026: RTX A6000 48GB $0.69/hr, A100 PCIe 80GB $2.09/hr, H100 SXM $4.39/hr. For an 8-hour session that is $5.52, $16.72 and $35.12 (arithmetic from the list rates). Whether a faster card lowers the cost per token depends on your measured speed, as the section above shows.',
          'For buying versus renting, see [Cheapest Ways to Run a 70B Model Locally](/prompt-bites/cheapest-way-to-run-70b-model-locally).',
        ],
      },
      jobDuration: {
        id: 'job-duration',
        title: 'Short Job or 24/7?',
        items: [
          'Short test: Vast.ai states no minimum hours and no rounding up, Runpod bills per second; the entry bar is Runpod\'s 1 hour of credits or Vast.ai\'s $5 deposit.',
          'Job that must not stop: Vast.ai on-demand cannot be interrupted per its docs, but offers show a maximum duration; Runpod\'s docs recommend network volumes and checkpointing because outages can occur.',
          'Interruptible batch work: only if the job checkpoints; Vast.ai\'s docs say interruptible instances are stopped and may wait a long time to resume.',
          'Always-on server: a month has about 730 hours, so $0.89/hr is about $650 per month at 24/7 (arithmetic); compare that with a monthly server price before renting by the hour.',
        ],
      },
      methodology: {
        id: 'methodology',
        title: 'How This Page Was Built',
        content: '**PromptQuorum did not rent or benchmark either service.** This page is built from provider pages and docs read on 23 December 2026.',
        items: [
          '**Provider-stated:** Runpod rates, billing, storage, no spot tier and maintenance notes ([runpod.io](https://www.runpod.io/pricing), [docs.runpod.io](https://docs.runpod.io/pods/pricing)); Vast.ai billing, instance types, offer-card fields, storage, bandwidth and minimum deposit ([vast.ai](https://vast.ai/pricing), [docs.vast.ai](https://docs.vast.ai)).',
          '**Not verified:** live Vast.ai per-GPU rates (not readable on its pricing page), and the uptime and speed of either service.',
          '**Third-party:** the aliteq price snapshot and the Hugging Face file size are cited as published; PromptQuorum did not measure them.',
          '**Arithmetic:** per-token and per-session figures are calculations from stated rates and assumed speeds.',
          '**Prices move:** both providers change rates; check their pages before renting.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Quick Answers About Runpod and Vast.ai',
        faqs: [
          {
            q: 'What is Runpod?',
            a: 'Runpod is a GPU cloud that rents on-demand pods billed per second (Runpod pricing page, read on 23 December 2026). It also offers Serverless endpoints at separate rates, for example $2.99/hr for an A100 80GB on its pricing page.',
          },
          {
            q: 'What is Vast.ai?',
            a: 'Vast.ai is a GPU marketplace where hosts and data centers list machines and renters pay per second. Offers come as on-demand, interruptible or reserved (Vast.ai pricing page and docs, read on 23 December 2026).',
          },
          {
            q: 'Is Vast.ai cheaper than Runpod?',
            a: 'Not always. Runpod lists fixed rates; Vast.ai prices vary by host and over time. A third-party snapshot (aliteq, 18 December 2026) shows lower typical Vast.ai on-demand rates than Runpod\'s list for the GPUs in the table above, but the sources differ and PromptQuorum did not verify it. Compare live offers.',
          },
          {
            q: 'Does Runpod have spot or interruptible instances?',
            a: 'Runpod\'s pricing FAQ says no: it sells on-demand pods billed per second, and on-demand resources cannot be displaced by another customer while the pod runs. Vast.ai\'s interruptible tier is bid-based, so higher bids can stop your instance.',
          },
          {
            q: 'What does interruptible mean on Vast.ai?',
            a: 'Per <a href="https://docs.vast.ai/guides/reference/faq/rental-types" class="text-primary hover:underline">docs.vast.ai</a>, you set a bid price and your instance can be stopped by higher bids. Running processes are killed and the instance may wait a long time to resume, so the docs advise checkpointing. Vast.ai\'s <a href="https://vast.ai/pricing" class="text-primary hover:underline">pricing page</a> calls interruptible "50%+ cheaper" than on-demand, and its rental-types docs say it "Saves 50-80%"; neither names a GPU.',
          },
          {
            q: 'Do these platforms charge for storage and bandwidth?',
            a: 'Storage, yes on both. For bandwidth, Runpod\'s docs state no fees for data ingress or egress, while Vast.ai bills bandwidth per byte at a host-specific price shown on the offer card. Vast.ai bills storage while the instance exists, even if stopped; Runpod bills volume disk at $0.20/GB-month while stopped.',
          },
          {
            q: 'Can I lose my GPU when I stop an instance?',
            a: 'Both providers say so. Runpod\'s <a href="https://docs.runpod.io/pods/troubleshooting/zero-gpus" class="text-primary hover:underline">zero-GPU troubleshooting docs</a> say a stopped pod may restart with zero GPUs if another user rented the GPU; Vast.ai\'s <a href="https://docs.vast.ai/guides/instances/manage-instances" class="text-primary hover:underline">instance docs</a> say a stopped instance\'s GPU may be reassigned and high-priority jobs can block a restart. Save checkpoints outside the instance.',
          },
          {
            q: 'Should I rent an H100 for a 70B model?',
            a: 'Not automatically. The Q4_K_M file is about 42.5 GB, which fits 48 GB and 80 GB cards. Whether an H100 (SXM $4.39/hr on Runpod) lowers the cost per token depends on your measured tokens per second, so calculate it as shown above.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Related Reading',
        items: [
          '[How Much Does Cloud GPU Cost Per Hour?](/prompt-bites/cloud-gpu-cost-per-hour) — work out what your 70B workload will actually cost',
          '[Cheapest Ways to Run a 70B Model Locally](/prompt-bites/cheapest-way-to-run-70b-model-locally) — price against speed, plus rental hours that equal each purchase price',
          '[Best GPU Buying Guide for Local LLMs 2026](/power-local-llm/best-gpu-buying-guide-local-llm-2026) — buy-vs-rent decision context',
          '[Best cloud GPU providers](/power-local-llm/best-cloud-gpu-providers) — [Runpod review](/power-local-llm/runpod-review) — [Vast.ai review](/power-local-llm/vast-ai-review)',
          '[Clore.ai review](/power-local-llm/clore-ai-review) — a third marketplace option',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/runpod-vs-vastai-pricing-overview-hero-de.webp',
    title: 'Runpod vs Vast.ai: Preise im Vergleich, was passt?',
    seoTitle: 'Runpod vs. Vast.ai: Preise im Vergleich, Auswahl',
    metaDescription: 'Runpod vs Vast.ai: veröffentlichte Runpod-GPU-Preise, Vast.ai-Host-Angebote, dazu Abrechnung, Speicher und Datentransfer. Seiten gelesen 2026-12-23.',
    twitterDescription: 'Runpod vs Vast.ai: veröffentlichte GPU-Preise pro Sekunde, Host-Angebote, unterbrechbare Tarife, Speicher und Datentransfer. Anbieterseiten gelesen 2026-12-23.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    last_full_refresh: '2026-12-23',
    next_seo_review_due: '2027-04-01',
    last_seo_review: '2026-12-23',
    current_models_mentioned: [],
    current_hardware_mentioned: ['RTX 3090', 'RTX 4090', 'RTX 5090', 'RTX A6000', 'L40S', 'A100', 'H100'],
    educationalLevel: 'Intermediate',
    audience: 'Entwickler, die zwischen Runpod und Vast.ai für GPU-Mieten entscheiden',
    affiliateDisclosure: true,
    parentArticle: '/power-local-llm/best-gpu-buying-guide-local-llm-2026',
    siblingBites: ['cloud-gpu-cost-per-hour', 'cheapest-way-to-run-70b-model-locally'],
    is_living_page: false,
    readTime: '6 Min. Lesezeit',
    leadAnswerBlock:
      'Runpod veröffentlicht feste Stundenpreise pro GPU; Vast.ai listet Host-Angebote und einen unterbrechbaren Tarif, den Runpod nach eigener Angabe nicht verkauft. Beide rechnen sekundengenau ab. Was günstiger ist, hängt von GPU und aktuellen Angeboten ab. Anbieterseiten gelesen am 23. Dezember 2026.',
    toc: [
      { label: 'Kurzantwort', anchor: '#best-pick' },
      { label: 'Runpod vs Vast.ai im Überblick', anchor: '#comparison' },
      { label: 'GPU-Preise je Anbieter', anchor: '#price-reference' },
      { label: 'Nicht nur $/Stunde vergleichen', anchor: '#cost-per-output' },
      { label: 'Für 70B-Modelle', anchor: '#70b-models' },
      { label: 'So ist diese Seite entstanden', anchor: '#methodology' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Weiterführende Artikel', anchor: '#related' },
    ],
    intro:
      'Runpod und Vast.ai vermieten beide GPUs mit sekundengenauer Abrechnung, aber nach unterschiedlichen Modellen. Die Preisseite von Runpod nennt einen festen Preis pro GPU. Vast.ai ist ein Marktplatz, auf dem Hosts Maschinen anbieten und Preise selbst festlegen, mit On-Demand-, unterbrechbaren und reservierten Optionen. Diese Seite stellt dar, was jeder Anbieter zu Preisen, Abrechnung, Speicher und Datentransfer angibt, gelesen auf den eigenen Seiten am 23. Dezember 2026. PromptQuorum hat keinen der beiden Dienste gemietet oder gemessen.',
    snippetBlocks: [
      { type: 'one-sentence', text: 'Runpod nennt feste GPU-Preise pro Sekunde (RTX 4090: 0,89 $/Std., gelesen am 23. Dezember 2026), während sich die Vast.ai-Preise aus Host-Angeboten ergeben, darunter ein unterbrechbarer Tarif mit Geboten.' },
      { type: 'plain-terms', text: 'Runpod ist eine Preisliste, Vast.ai ein Marktplatz: auf der einen Seite ein Preis pro GPU, auf der anderen viele Host-Angebote. Vergleichen Sie neben dem Stundenpreis auch Speicher, Datentransfer und Unterbrechungen, anhand der Anbieterseiten.' },
    ],
    quickAnswerTop: {
      de: {
        question: 'Runpod vs Vast.ai: Wie unterscheiden sich Preise und Abrechnung?',
        answer: 'Runpod nennt feste Preise pro Sekunde (RTX 4090: 0,89 $/Std., gelesen am 23. Dezember 2026) und keinen unterbrechbaren Tarif. Die Preise bei Vast.ai ergeben sich aus Host-Angeboten und hängen vom aktuellen Angebot ab; der unterbrechbare Tarif arbeitet mit Geboten und kann gestoppt werden.',
        bullets: [
          'Runpod: veröffentlichter Listenpreis pro GPU, laut Preis-FAQ kein Spot-Tarif, laut Dokumentation keine Gebühren für Datentransfer.',
          'Vast.ai: Host-Angebote als On-Demand, unterbrechbar oder reserviert; Datentransfer wird pro Byte zu einem hostspezifischen Preis berechnet.',
          'Die Preise ändern sich bei beiden Anbietern. Prüfen Sie vor dem Mieten die Anbieterseiten; diese Seite datiert jede Zahl.',
        ],
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Die Preisseite von Runpod nennt feste Sekundenpreise pro GPU (RTX 4090: 0,89 $/Std., gelesen am 23. Dezember 2026); die Preise bei Vast.ai ergeben sich aus Host-Angeboten.',
          'Laut Preis-FAQ verkauft Runpod keine Spot- oder Preemptible-Instanzen; der unterbrechbare Tarif von Vast.ai arbeitet mit Geboten, höhere Gebote können ihn stoppen.',
          'Vergleichen Sie die Gesamtkosten, nicht nur $/Std.: Runpods Dokumentation nennt keine Datentransfer-Gebühren, Vast.ai berechnet Bandbreite pro Byte zu einem hostspezifischen Preis, und Speicher wird auch bei gestoppter Instanz berechnet.',
          'Eine Llama-3.3-70B-Q4_K_M-Datei hat etwa 42,5 GB und passt auf keine 24-GB-Karte; RTX A6000 48GB kostet bei Runpod 0,69 $/Std., A100 PCIe 80GB 2,09 $/Std.',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Kurzantwort',
        content: [
          '<strong>Runpod und Vast.ai unterscheiden sich weniger in der Abrechnung als darin, wie Preise entstehen: beide rechnen sekundengenau ab.</strong> Runpod veröffentlicht einen Preis pro GPU; Vast.ai zeigt aktuelle Host-Angebote, sodass dieselbe GPU viele Preise haben kann.',
        ],
        items: [
          'Runpod: veröffentlichte Listenpreise auf der Preisseite, kein unterbrechbarer Tarif, keine Datentransfer-Gebühren (Runpod-Dokumentation).',
          'Vast.ai: Host-Angebote als On-Demand, unterbrechbar und reserviert, Datentransfer pro Byte berechnet (Vast.ai-Dokumentation).',
          'Was günstiger ist, hängt von GPU, aktuellen Vast.ai-Angeboten und Laufzeit des Jobs ab. Vergleichen Sie beide vor dem Mieten.',
        ],
        affiliateLinks: [
          { url: 'https://www.runpod.io', productName: 'Runpod', productCategory: 'cloud-gpu', label: 'Runpod-GPU-Preise ansehen' },
          { url: 'https://www.vast.ai', productName: 'Vast.ai', productCategory: 'cloud-gpu', label: 'Vast.ai-GPU-Preise ansehen' },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Runpod vs Vast.ai im Überblick',
        content: [
          'Jede Zeile nennt, was der Anbieter auf den eigenen Seiten veröffentlicht ([Runpod-Preise](https://www.runpod.io/pricing) und [Runpod-Dokumentation](https://docs.runpod.io/pods/pricing); [Vast.ai-Preise](https://vast.ai/pricing) und [Vast.ai-Dokumentation](https://docs.vast.ai)), gelesen am 23. Dezember 2026. PromptQuorum hat keinen der beiden Dienste gemietet oder getestet.',
          'Anbieterporträts finden Sie im <a href="/de/power-local-llm/runpod-review" class="text-primary hover:underline">Runpod-Review</a> und im <a href="/de/power-local-llm/vast-ai-review" class="text-primary hover:underline">Vast.ai-Review</a>; einen Überblick bietet <a href="/de/power-local-llm/best-cloud-gpu-providers" class="text-primary hover:underline">Die besten Cloud-GPU-Anbieter</a>. Eine dritte Marktplatz-Option behandelt das <a href="/de/power-local-llm/clore-ai-review" class="text-primary hover:underline">Clore.ai-Review</a>.',
        ],
        columns: ['Thema', '[Runpod](https://www.runpod.io/pricing)', '[Vast.ai](https://vast.ai/pricing)'],
        rows: [
          { 'Thema': 'Preismodell', 'Runpod': 'Fester Listenpreis pro GPU', 'Vast.ai': 'Host-Angebote, aktuelle Preise' },
          { 'Thema': 'Abrechnungseinheit', 'Runpod': 'Pro Sekunde', 'Vast.ai': 'Pro Sekunde, ohne Aufrunden' },
          { 'Thema': 'Unterbrechbarer Tarif', 'Runpod': 'Keiner (Preis-FAQ)', 'Vast.ai': 'Ja, mit Geboten, kann stoppen' },
          { 'Thema': 'Datentransfer', 'Runpod': 'Keine Ein-/Ausgangsgebühren', 'Vast.ai': 'Pro Byte, je nach Host' },
          { 'Thema': 'Speicher bei Stopp', 'Runpod': 'Volume-Disk 0,20 $/GB-Monat', 'Vast.ai': 'Berechnet, solange Instanz existiert' },
          { 'Thema': 'Mindestvoraussetzung', 'Runpod': '1 Stunde Guthaben', 'Vast.ai': '5 $ Mindesteinzahlung' },
          { 'Thema': 'GPU-Auswahl', 'Runpod': 'Gelistete GPUs, 30+ Regionen', 'Vast.ai': '68+ GPU-Typen, 40+ Rechenzentren' },
          { 'Thema': 'Zuverlässigkeit', 'Runpod': 'Secure Cloud: [T3/T4-Rechenzentren](https://docs.runpod.io/pods/overview)', 'Vast.ai': 'Reliability Score je Angebot' },
        ],
      },
      priceRef: {
        id: 'price-reference',
        title: 'GPU-Preise je Anbieter',
        content: [
          'Die Runpod-Listenpreise pro Stunde stammen von der [Preisseite](https://www.runpod.io/pricing) (Seitenstand 15. Dezember 2026, gelesen am 23. Dezember 2026). Die Preisseite von Vast.ai nennt keine festen Preise pro GPU: Die Preise sind aktuelle Host-Angebote, die sich nicht auslesen ließen. Die [CLI-Seite](https://vast.ai/developers/cli) wirbt mit GPUs „ab 0,14 $/Std. (Spot) und 0,50 $/Std. (On-Demand)“, einer Untergrenze, die nicht an eine bestimmte GPU gebunden ist.',
          'Momentaufnahme eines Dritten: [aliteq](https://aliteq.com/vast-ai-review) veröffentlicht typische Vast.ai-On-Demand-Preise aus einem stündlichen Feed (18. Dezember 2026, gelesen am 23. Dezember 2026). Aliteq betreibt eine Vast.ai-Empfehlungsseite, und PromptQuorum hat die Zahlen nicht geprüft. Quellen und Daten unterscheiden sich, die Spalten sind daher kein direkter Vergleich.',
          'Aliteq nennt für die unterbrechbare RTX 4090 einen Median von 0,39 $/Std. gegenüber 0,45 $/Std. On-Demand; die Ersparnis ist also nicht immer groß.',
        ],
        columns: ['GPU', 'Runpod-Listenpreis', 'Vast.ai typisch (aliteq)'],
        rows: [
          { 'GPU': 'RTX 3090', 'Runpod-Listenpreis': '0,50 $/Std.', 'Vast.ai typisch (aliteq)': '0,22 $/Std.' },
          { 'GPU': 'RTX 4090', 'Runpod-Listenpreis': '0,89 $/Std.', 'Vast.ai typisch (aliteq)': '0,45 $/Std.' },
          { 'GPU': 'RTX 5090', 'Runpod-Listenpreis': '1,39 $/Std.', 'Vast.ai typisch (aliteq)': '0,64 $/Std.' },
          { 'GPU': 'RTX A6000 48GB', 'Runpod-Listenpreis': '0,69 $/Std.', 'Vast.ai typisch (aliteq)': '0,49 $/Std.' },
          { 'GPU': 'L40S', 'Runpod-Listenpreis': '1,09 $/Std.', 'Vast.ai typisch (aliteq)': '0,63 $/Std.' },
          { 'GPU': 'A100 SXM 80GB', 'Runpod-Listenpreis': '2,19 $/Std.', 'Vast.ai typisch (aliteq)': '1,14 $/Std.' },
          { 'GPU': 'H100 SXM', 'Runpod-Listenpreis': '4,39 $/Std.', 'Vast.ai typisch (aliteq)': '3,34 $/Std.' },
        ],
      },
      runpodDetail: {
        id: 'runpod-detail',
        title: 'Runpod: Was die Seiten angeben',
        content: [
          'Die Preisseite von Runpod nennt On-Demand-Pods mit sekundengenauer Abrechnung ohne Bindung. Die [Pod-Preisdokumentation](https://docs.runpod.io/pods/pricing) nennt keine Gebühren für Datenein- und -ausgang und verlangt für den Start eines On-Demand-Pods mindestens eine Stunde Guthaben für die gewählte Konfiguration. Laut Preis-FAQ verkauft Runpod keine Spot- oder Preemptible-Instanzen.',
          'Auch Speicher wird berechnet: Container-Disk 0,10 $/GB-Monat (bei gestopptem Pod nicht berechnet), Volume-Disk 0,10 $/GB-Monat laufend und 0,20 $/GB-Monat gestoppt, Network Volume 0,09 $/GB-Monat. Bei einem Guthaben von 0 $ stoppen Pods, und Pods ohne Network Volume werden laut derselben Dokumentation beendet, ihre Daten sind nicht wiederherstellbar. Die [Wartungsdokumentation](https://docs.runpod.io/pods/maintenance-and-outages) von Runpod nennt mögliche Ausfälle und Wartungen sowie den Verlust des Container-Speichers, wenn ein Pod gestoppt, unterbrochen oder beendet wird.',
        ],
        affiliateLinks: [
          { url: 'https://www.runpod.io', productName: 'Runpod', productCategory: 'cloud-gpu', label: 'Aktuelle Runpod-GPU-Preise ansehen' },
        ],
      },
      vastaiDetail: {
        id: 'vastai-detail',
        title: 'Vast.ai: Was die Seiten angeben',
        content: [
          'Vast.ai ist ein Marktplatz: Hosts listen Maschinen, und jede Angebotskarte zeigt Preis, maximale Laufzeit und einen Reliability Score („ein Maß für die bisherige Verfügbarkeit und den Zustand der Maschine“; alle Maschinen starten bei 60 %). Laut [Vast.ai-Dokumentation](https://docs.vast.ai/guides/reference/faq/rental-types) hat On-Demand einen vom Host festgelegten Preis und kann nicht unterbrochen werden; bei „unterbrechbar“ legen Sie ein Gebot fest, und höhere Gebote können Ihre Instanz stoppen; reserviert bedeutet bis zu 50 % Rabatt bei Laufzeiten von 1, 3 oder 6 Monaten.',
          'Kosten neben der GPU: Speicher wird berechnet, solange die Instanz existiert, auch gestoppt; löschen Sie sie, um die Kosten zu beenden. Bandbreite wird pro Byte berechnet und hängt vom Host ab; der Preis auf der Angebotskarte enthält die stündlichen Speicherkosten. Die [Mindesteinzahlung](https://docs.vast.ai/documentation/get-started/quickstart) beträgt 5 $. Laut Sicherheits-FAQ von Vast.ai haben einzelne Hosts unter Umständen weniger formale Sicherheitsmaßnahmen als die Secure-Cloud-Stufe; siehe das [Vast.ai-Review](/de/power-local-llm/vast-ai-review).',
        ],
        affiliateLinks: [
          { url: 'https://www.vast.ai', productName: 'Vast.ai', productCategory: 'cloud-gpu', label: 'GPUs auf Vast.ai finden' },
        ],
      },
      costPerOutput: {
        id: 'cost-per-output',
        title: 'Nicht nur $/Stunde vergleichen',
        content: [
          'Ein niedrigerer Stundenpreis bedeutet nicht niedrigere Kosten, wenn die Maschine langsamer ist oder der Job große Dateien bewegt. Kosten pro Million Ausgabe-Tokens = Stundenpreis ÷ (Tokens pro Sekunde × 3600) × 1 Million.',
          'Rechenbeispiel mit angenommenen Geschwindigkeiten, keine Messung: Bei 0,89 $/Std. (Runpods Listenpreis für die RTX 4090) und angenommenen 30 Tokens pro Sekunde ergeben sich etwa 8,24 $ pro Million Tokens; bei angenommenen 60 Tokens pro Sekunde etwa 4,12 $. Ersetzen Sie die angenommene Geschwindigkeit durch Ihren eigenen Messwert.',
          'Addieren Sie dann die Posten außerhalb des GPU-Preises: Dauer des persistenten Speichers und Datentransfer, den Runpods Dokumentation als kostenlos nennt und den Vast.ai pro Byte zu einem hostspezifischen Preis berechnet.',
        ],
      },
      seventyB: {
        id: '70b-models',
        title: 'Für 70B-Modelle',
        content: [
          'Eine Llama-3.3-70B-Q4_K_M-GGUF-Datei hat 42,5 GB ([bartowski auf Hugging Face](https://huggingface.co/bartowski/Llama-3.3-70B-Instruct-GGUF), gelesen am 23. Dezember 2026). Das gilt vor dem Kontext-Cache und liegt über jeder 24-GB-Karte; als Nächstes kommen also eine 48-GB- oder 80-GB-Karte oder mehrere GPUs in Frage.',
          'Runpod-Listenpreise für diese Größen, gelesen am 23. Dezember 2026: RTX A6000 48GB 0,69 $/Std., A100 PCIe 80GB 2,09 $/Std., H100 SXM 4,39 $/Std. Für eine 8-Stunden-Sitzung sind das 5,52 $, 16,72 $ und 35,12 $ (Rechnung aus den Listenpreisen). Ob eine schnellere Karte die Kosten pro Token senkt, hängt von Ihrer gemessenen Geschwindigkeit ab, wie der Abschnitt oben zeigt.',
          'Zum Kaufen oder Mieten siehe [Die günstigsten Wege, ein 70B-Modell lokal zu betreiben](/de/prompt-bites/cheapest-way-to-run-70b-model-locally).',
        ],
      },
      jobDuration: {
        id: 'job-duration',
        title: 'Kurzer Job oder 24/7?',
        items: [
          'Kurzer Test: Vast.ai nennt keine Mindeststunden und kein Aufrunden, Runpod rechnet pro Sekunde ab; die Einstiegshürde ist bei Runpod 1 Stunde Guthaben, bei Vast.ai 5 $ Einzahlung.',
          'Job, der nicht stoppen darf: On-Demand bei Vast.ai kann laut Dokumentation nicht unterbrochen werden, die Angebote zeigen aber eine maximale Laufzeit; Runpods Dokumentation empfiehlt Network Volumes und Checkpoints, weil Ausfälle auftreten können.',
          'Unterbrechbare Batch-Jobs: nur, wenn der Job Checkpoints schreibt; laut Vast.ai-Dokumentation werden unterbrechbare Instanzen gestoppt und warten unter Umständen lange auf die Fortsetzung.',
          'Dauerbetrieb: Ein Monat hat etwa 730 Stunden, 0,89 $/Std. ergeben also etwa 650 $ pro Monat bei 24/7 (Rechnung); vergleichen Sie das mit dem Preis eines Monatsservers, bevor Sie stundenweise mieten.',
        ],
      },
      methodology: {
        id: 'methodology',
        title: 'So ist diese Seite entstanden',
        content: '**PromptQuorum hat keinen der beiden Dienste gemietet oder gemessen.** Diese Seite beruht auf Anbieterseiten und Dokumentation, gelesen am 23. Dezember 2026.',
        items: [
          '**Vom Anbieter angegeben:** Runpod-Preise, Abrechnung, Speicher, kein Spot-Tarif und Wartungshinweise ([runpod.io](https://www.runpod.io/pricing), [docs.runpod.io](https://docs.runpod.io/pods/pricing)); Vast.ai-Abrechnung, Instanztypen, Felder der Angebotskarte, Speicher, Bandbreite und Mindesteinzahlung ([vast.ai](https://vast.ai/pricing), [docs.vast.ai](https://docs.vast.ai)).',
          '**Nicht geprüft:** aktuelle Vast.ai-Preise pro GPU (auf der Preisseite nicht lesbar) sowie Verfügbarkeit und Geschwindigkeit beider Dienste.',
          '**Dritte:** die aliteq-Preismomentaufnahme und die Dateigröße von Hugging Face werden wie veröffentlicht zitiert; PromptQuorum hat sie nicht gemessen.',
          '**Rechnung:** Zahlen pro Token und pro Sitzung sind Berechnungen aus genannten Preisen und angenommenen Geschwindigkeiten.',
          '**Preise ändern sich:** beide Anbieter passen Preise an; prüfen Sie deren Seiten vor dem Mieten.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Kurze Antworten zu Runpod und Vast.ai',
        faqs: [
          {
            q: 'Was ist Runpod?',
            a: 'Runpod ist eine GPU-Cloud, die On-Demand-Pods mit sekundengenauer Abrechnung vermietet (Preisseite von Runpod, gelesen am 23. Dezember 2026). Außerdem gibt es Serverless-Endpunkte zu eigenen Preisen, auf der Preisseite zum Beispiel 2,99 $/Std. für eine A100 80GB.',
          },
          {
            q: 'Was ist Vast.ai?',
            a: 'Vast.ai ist ein GPU-Marktplatz, auf dem Hosts und Rechenzentren Maschinen anbieten und Mieter sekundengenau zahlen. Angebote gibt es als On-Demand, unterbrechbar oder reserviert (Preisseite und Dokumentation von Vast.ai, gelesen am 23. Dezember 2026).',
          },
          {
            q: 'Ist Vast.ai günstiger als Runpod?',
            a: 'Nicht immer. Runpod nennt feste Preise; die Preise bei Vast.ai schwanken je nach Host und Zeitpunkt. Eine Momentaufnahme eines Dritten (aliteq, 18. Dezember 2026) zeigt für die GPUs in der Tabelle oben niedrigere typische Vast.ai-On-Demand-Preise als Runpods Liste, doch die Quellen unterscheiden sich, und PromptQuorum hat sie nicht geprüft. Vergleichen Sie aktuelle Angebote.',
          },
          {
            q: 'Hat Runpod Spot- oder unterbrechbare Instanzen?',
            a: 'Laut Preis-FAQ von Runpod nicht: Es verkauft On-Demand-Pods mit sekundengenauer Abrechnung, und On-Demand-Ressourcen können nicht von einem anderen Kunden verdrängt werden, solange der Pod läuft. Der unterbrechbare Tarif von Vast.ai arbeitet mit Geboten, höhere Gebote können Ihre Instanz also stoppen.',
          },
          {
            q: 'Was bedeutet „unterbrechbar“ bei Vast.ai?',
            a: 'Laut <a href="https://docs.vast.ai/guides/reference/faq/rental-types" class="text-primary hover:underline">docs.vast.ai</a> legen Sie einen Gebotspreis fest, und höhere Gebote können Ihre Instanz stoppen. Laufende Prozesse werden beendet, und die Instanz wartet unter Umständen lange auf die Fortsetzung; die Dokumentation rät deshalb zu Checkpoints. Die <a href="https://vast.ai/pricing" class="text-primary hover:underline">Preisseite</a> von Vast.ai nennt „unterbrechbar“ „50%+ cheaper“ als On-Demand, die Dokumentation zu den Mietarten spricht von „Saves 50-80%“; beide nennen keine bestimmte GPU.',
          },
          {
            q: 'Berechnen diese Plattformen Speicher und Bandbreite?',
            a: 'Speicher ja, bei beiden. Zur Bandbreite: Runpods Dokumentation nennt keine Gebühren für Datenein- und -ausgang, Vast.ai berechnet Bandbreite pro Byte zu einem hostspezifischen Preis, der auf der Angebotskarte steht. Vast.ai berechnet Speicher, solange die Instanz existiert, auch gestoppt; Runpod berechnet Volume-Disk gestoppt mit 0,20 $/GB-Monat.',
          },
          {
            q: 'Kann ich meine GPU verlieren, wenn ich eine Instanz stoppe?',
            a: 'Beide Anbieter sagen ja. Laut <a href="https://docs.runpod.io/pods/troubleshooting/zero-gpus" class="text-primary hover:underline">Runpod-Dokumentation</a> startet ein gestoppter Pod unter Umständen ohne GPU neu, wenn jemand anderes die GPU gemietet hat; laut <a href="https://docs.vast.ai/guides/instances/manage-instances" class="text-primary hover:underline">Vast.ai-Dokumentation</a> kann die GPU einer gestoppten Instanz neu vergeben werden, und Jobs mit hoher Priorität können den Neustart blockieren. Speichern Sie Checkpoints außerhalb der Instanz.',
          },
          {
            q: 'Sollte ich für ein 70B-Modell eine H100 mieten?',
            a: 'Nicht automatisch. Die Q4_K_M-Datei hat etwa 42,5 GB und passt auf 48-GB- und 80-GB-Karten. Ob eine H100 (SXM 4,39 $/Std. bei Runpod) die Kosten pro Token senkt, hängt von Ihren gemessenen Tokens pro Sekunde ab; rechnen Sie es wie oben gezeigt nach.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Weiterführende Artikel',
        items: [
          '[Was kostet eine Cloud-GPU pro Stunde?](/de/prompt-bites/cloud-gpu-cost-per-hour) — berechnen, was Ihr 70B-Workload tatsächlich kostet',
          '[Die günstigsten Wege, ein 70B-Modell lokal zu betreiben](/de/prompt-bites/cheapest-way-to-run-70b-model-locally) — Preis gegen Geschwindigkeit, plus Mietstunden, die jedem Kaufpreis entsprechen',
          '[GPU-Kaufratgeber für lokale LLMs 2026](/de/power-local-llm/best-gpu-buying-guide-local-llm-2026) — Entscheidungshilfe Kaufen oder Mieten',
          '[Die besten Cloud-GPU-Anbieter](/de/power-local-llm/best-cloud-gpu-providers) — [Runpod-Review](/de/power-local-llm/runpod-review) — [Vast.ai-Review](/de/power-local-llm/vast-ai-review)',
          '[Clore.ai-Review](/de/power-local-llm/clore-ai-review) — eine dritte Marktplatz-Option',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/runpod-vs-vastai-pricing-overview-hero-fr.webp',
    title: 'Runpod vs Vast.ai : comparaison des prix, lequel choisir ?',
    seoTitle: 'Runpod vs Vast.ai : comparaison des prix et choix',
    metaDescription: 'Runpod vs Vast.ai : tarifs GPU publiés par Runpod, offres fixées par les hôtes de Vast.ai, facturation, stockage et transfert. Pages lues le 23/12/2026.',
    twitterDescription: 'Runpod vs Vast.ai : tarifs GPU à la seconde publiés, offres des hôtes, niveaux interruptibles, stockage et transfert de données. Pages lues le 23/12/2026.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    last_full_refresh: '2026-12-23',
    next_seo_review_due: '2027-04-01',
    last_seo_review: '2026-12-23',
    current_models_mentioned: [],
    current_hardware_mentioned: ['RTX 3090', 'RTX 4090', 'RTX 5090', 'RTX A6000', 'L40S', 'A100', 'H100'],
    educationalLevel: 'Intermediate',
    audience: 'Développeurs qui choisissent entre Runpod et Vast.ai pour louer des GPU',
    affiliateDisclosure: true,
    parentArticle: '/power-local-llm/best-gpu-buying-guide-local-llm-2026',
    siblingBites: ['cloud-gpu-cost-per-hour', 'cheapest-way-to-run-70b-model-locally'],
    is_living_page: false,
    readTime: '6 min de lecture',
    leadAnswerBlock:
      'Runpod publie des tarifs horaires fixes par GPU ; Vast.ai liste des offres d\'hôtes et un niveau interruptible que Runpod dit ne pas vendre. Les deux facturent à la seconde. Le moins cher dépend du GPU et des offres du moment. Pages lues le 23 décembre 2026.',
    toc: [
      { label: 'Réponse rapide', anchor: '#best-pick' },
      { label: 'Runpod vs Vast.ai en un coup d\'œil', anchor: '#comparison' },
      { label: 'Tarifs GPU par fournisseur', anchor: '#price-reference' },
      { label: 'Ne comparez pas que le $/heure', anchor: '#cost-per-output' },
      { label: 'Pour les modèles 70B', anchor: '#70b-models' },
      { label: 'Comment cette page a été établie', anchor: '#methodology' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Lectures associées', anchor: '#related' },
    ],
    intro:
      'Runpod et Vast.ai louent tous deux des GPU facturés à la seconde, mais selon des modèles différents. La page de tarifs de Runpod indique un prix fixe par GPU. Vast.ai est une place de marché où des hôtes proposent des machines et fixent leurs prix, avec des options à la demande, interruptibles et réservées. Cette page présente ce que chaque fournisseur indique sur les prix, la facturation, le stockage et le transfert de données, d\'après leurs propres pages lues le 23 décembre 2026. PromptQuorum n\'a loué ni mesuré aucun des deux services.',
    snippetBlocks: [
      { type: 'one-sentence', text: 'Runpod publie des tarifs GPU fixes à la seconde (RTX 4090 : 0,89 $/h, lu le 23 décembre 2026), tandis que les prix de Vast.ai viennent d\'offres d\'hôtes, dont un niveau interruptible par enchères.' },
      { type: 'plain-terms', text: 'Runpod ressemble à une grille tarifaire, Vast.ai à une place de marché : un prix par GPU d\'un côté, de nombreuses offres d\'hôtes de l\'autre. Comparez aussi le stockage, le transfert et les interruptions, d\'après les pages des fournisseurs.' },
    ],
    quickAnswerTop: {
      fr: {
        question: 'Runpod vs Vast.ai : en quoi diffèrent leurs prix et leur facturation ?',
        answer: 'Runpod indique des tarifs fixes à la seconde (RTX 4090 : 0,89 $/h, lu le 23 décembre 2026) et aucun niveau interruptible. Les prix de Vast.ai viennent des offres des hôtes et dépendent de l\'annonce du moment ; son niveau interruptible fonctionne par enchères et peut être arrêté.',
        bullets: [
          'Runpod : tarif public par GPU, pas de niveau spot selon sa FAQ tarifaire, pas de frais de transfert selon sa documentation.',
          'Vast.ai : offres des hôtes à la demande, interruptibles ou réservées ; le transfert de données est facturé à l\'octet, à un prix propre à chaque hôte.',
          'Les tarifs changent sur les deux sites. Consultez les pages des fournisseurs avant de louer ; cette page date chaque chiffre.',
        ],
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'La page de tarifs de Runpod indique des tarifs fixes à la seconde par GPU (RTX 4090 : 0,89 $/h, lu le 23 décembre 2026) ; les prix de Vast.ai viennent des offres des hôtes.',
          'Selon sa FAQ tarifaire, Runpod ne vend ni instances spot ni instances préemptibles ; le niveau interruptible de Vast.ai fonctionne par enchères et peut être arrêté par une enchère plus haute.',
          'Comparez le coût total, pas seulement le $/h : la documentation de Runpod ne mentionne aucun frais de transfert, Vast.ai facture la bande passante à l\'octet selon l\'hôte, et le stockage est facturé même instance arrêtée.',
          'Un fichier Llama 3.3 70B Q4_K_M pèse environ 42,5 Go, plus que ce que contient une carte de 24 Go ; chez Runpod, la RTX A6000 48GB coûte 0,69 $/h et l\'A100 PCIe 80GB 2,09 $/h.',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Réponse rapide',
        content: [
          '<strong>Runpod et Vast.ai diffèrent moins par la facturation que par la façon dont les prix sont fixés : les deux facturent à la seconde.</strong> Runpod publie un tarif par GPU ; Vast.ai affiche des offres d\'hôtes en direct, si bien qu\'un même GPU peut avoir de nombreux prix.',
        ],
        items: [
          'Runpod : tarifs publics sur sa page de prix, pas de niveau interruptible, pas de frais de transfert (documentation Runpod).',
          'Vast.ai : offres d\'hôtes à la demande, interruptibles et réservées, transfert facturé à l\'octet (documentation Vast.ai).',
          'Le moins cher dépend du GPU, des offres Vast.ai du moment et de la durée du job : comparez les deux avant de louer.',
        ],
        affiliateLinks: [
          { url: 'https://www.runpod.io', productName: 'Runpod', productCategory: 'cloud-gpu', label: 'Voir les prix GPU de Runpod' },
          { url: 'https://www.vast.ai', productName: 'Vast.ai', productCategory: 'cloud-gpu', label: 'Voir les prix GPU de Vast.ai' },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Runpod vs Vast.ai en un coup d\'œil',
        content: [
          'Chaque ligne indique ce que le fournisseur publie sur ses propres pages ([tarifs Runpod](https://www.runpod.io/pricing) et [documentation Runpod](https://docs.runpod.io/pods/pricing) ; [tarifs Vast.ai](https://vast.ai/pricing) et [documentation Vast.ai](https://docs.vast.ai)), lues le 23 décembre 2026. PromptQuorum n\'a loué ni testé aucun des deux services.',
          'Pour des présentations de chaque fournisseur, lisez l\'<a href="/fr/power-local-llm/runpod-review" class="text-primary hover:underline">avis sur Runpod</a> et l\'<a href="/fr/power-local-llm/vast-ai-review" class="text-primary hover:underline">avis sur Vast.ai</a>, ou le panorama : <a href="/fr/power-local-llm/best-cloud-gpu-providers" class="text-primary hover:underline">les meilleurs fournisseurs de GPU cloud</a>. Une troisième place de marché est traitée dans l\'<a href="/fr/power-local-llm/clore-ai-review" class="text-primary hover:underline">avis sur Clore.ai</a>.',
        ],
        columns: ['Sujet', '[Runpod](https://www.runpod.io/pricing)', '[Vast.ai](https://vast.ai/pricing)'],
        rows: [
          { 'Sujet': 'Modèle de prix', 'Runpod': 'Tarif fixe par GPU', 'Vast.ai': 'Offres d\'hôtes, prix en direct' },
          { 'Sujet': 'Unité de facturation', 'Runpod': 'À la seconde', 'Vast.ai': 'À la seconde, sans arrondi' },
          { 'Sujet': 'Niveau interruptible', 'Runpod': 'Aucun (FAQ tarifaire)', 'Vast.ai': 'Oui, par enchères, peut s\'arrêter' },
          { 'Sujet': 'Transfert de données', 'Runpod': 'Pas de frais d\'entrée/sortie', 'Vast.ai': 'À l\'octet, selon l\'hôte' },
          { 'Sujet': 'Stockage à l\'arrêt', 'Runpod': 'Disque volume 0,20 $/Go-mois', 'Vast.ai': 'Facturé tant que l\'instance existe' },
          { 'Sujet': 'Minimum pour démarrer', 'Runpod': '1 heure de crédit', 'Vast.ai': 'Dépôt minimum de 5 $' },
          { 'Sujet': 'Choix de GPU', 'Runpod': 'GPU listés, 30+ régions', 'Vast.ai': '68+ types de GPU, 40+ centres de données' },
          { 'Sujet': 'Fiabilité', 'Runpod': 'Secure Cloud : [centres T3/T4](https://docs.runpod.io/pods/overview)', 'Vast.ai': 'Reliability Score par offre' },
        ],
      },
      priceRef: {
        id: 'price-reference',
        title: 'Tarifs GPU par fournisseur',
        content: [
          'Les tarifs horaires de Runpod viennent de sa [page de tarifs](https://www.runpod.io/pricing) (page datée du 15 décembre 2026, lue le 23 décembre 2026). La page de tarifs de Vast.ai n\'affiche aucun tarif fixe par GPU : ses prix sont des offres d\'hôtes en direct, qui n\'ont pas pu être lues. Sa [page CLI](https://vast.ai/developers/cli) annonce des GPU « à partir de 0,14 $/h (spot) et 0,50 $/h (à la demande) », un plancher qui n\'est pas lié à un GPU précis.',
          'Relevé d\'un tiers : [aliteq](https://aliteq.com/vast-ai-review) publie des prix Vast.ai à la demande typiques, issus d\'un flux horaire (18 décembre 2026, lu le 23 décembre 2026). Aliteq gère une page de parrainage Vast.ai et PromptQuorum n\'a pas vérifié ses chiffres. Les sources et les dates diffèrent : les colonnes ne forment donc pas une comparaison à armes égales.',
          'Aliteq indique pour la RTX 4090 interruptible une médiane de 0,39 $/h contre 0,45 $/h à la demande : l\'économie n\'est donc pas toujours importante.',
        ],
        columns: ['GPU', 'Tarif Runpod', 'Vast.ai typique (aliteq)'],
        rows: [
          { 'GPU': 'RTX 3090', 'Tarif Runpod': '0,50 $/h', 'Vast.ai typique (aliteq)': '0,22 $/h' },
          { 'GPU': 'RTX 4090', 'Tarif Runpod': '0,89 $/h', 'Vast.ai typique (aliteq)': '0,45 $/h' },
          { 'GPU': 'RTX 5090', 'Tarif Runpod': '1,39 $/h', 'Vast.ai typique (aliteq)': '0,64 $/h' },
          { 'GPU': 'RTX A6000 48GB', 'Tarif Runpod': '0,69 $/h', 'Vast.ai typique (aliteq)': '0,49 $/h' },
          { 'GPU': 'L40S', 'Tarif Runpod': '1,09 $/h', 'Vast.ai typique (aliteq)': '0,63 $/h' },
          { 'GPU': 'A100 SXM 80GB', 'Tarif Runpod': '2,19 $/h', 'Vast.ai typique (aliteq)': '1,14 $/h' },
          { 'GPU': 'H100 SXM', 'Tarif Runpod': '4,39 $/h', 'Vast.ai typique (aliteq)': '3,34 $/h' },
        ],
      },
      runpodDetail: {
        id: 'runpod-detail',
        title: 'Runpod : ce qu\'indiquent ses pages',
        content: [
          'La page de tarifs de Runpod présente des pods à la demande facturés à la seconde, sans engagement. Sa [documentation sur les prix des pods](https://docs.runpod.io/pods/pricing) indique qu\'il n\'y a pas de frais d\'entrée ou de sortie de données et qu\'il faut au moins une heure de crédit pour la configuration choisie afin de déployer un pod à la demande. Sa FAQ tarifaire précise que Runpod ne vend ni instances spot ni instances préemptibles.',
          'Le stockage est aussi facturé : disque du conteneur 0,10 $/Go-mois (non facturé à l\'arrêt), disque volume 0,10 $/Go-mois en marche et 0,20 $/Go-mois à l\'arrêt, volume réseau 0,09 $/Go-mois. À un solde de 0 $, les pods s\'arrêtent, et ceux sans volume réseau sont supprimés avec des données irrécupérables, selon la même documentation. La [documentation de maintenance](https://docs.runpod.io/pods/maintenance-and-outages) de Runpod indique que des pannes et des maintenances peuvent survenir et que le stockage du conteneur est perdu lorsqu\'un pod est arrêté, interrompu ou supprimé.',
        ],
        affiliateLinks: [
          { url: 'https://www.runpod.io', productName: 'Runpod', productCategory: 'cloud-gpu', label: 'Voir les prix GPU actuels de Runpod' },
        ],
      },
      vastaiDetail: {
        id: 'vastai-detail',
        title: 'Vast.ai : ce qu\'indiquent ses pages',
        content: [
          'Vast.ai est une place de marché : des hôtes listent des machines, et chaque carte d\'offre affiche le prix, une durée maximale et un Reliability Score (« une mesure de la disponibilité et de la santé historiques de la machine » ; toutes les machines démarrent à 60 %). Selon la [documentation Vast.ai](https://docs.vast.ai/guides/reference/faq/rental-types), l\'offre à la demande a un prix fixe fixé par l\'hôte et ne peut pas être interrompue ; en interruptible, vous fixez une enchère et des enchères plus élevées peuvent arrêter votre instance ; le réservé offre jusqu\'à 50 % de remise sur 1, 3 ou 6 mois.',
          'Coûts hors GPU : le stockage est facturé tant que l\'instance existe, même arrêtée ; supprimez-la pour arrêter la facturation. La bande passante est facturée à l\'octet et varie selon l\'hôte ; le prix de la carte d\'offre inclut le coût horaire du stockage. Le [dépôt minimum](https://docs.vast.ai/documentation/get-started/quickstart) est de 5 $. La FAQ sécurité de Vast.ai indique que certains hôtes individuels peuvent avoir des mesures de sécurité moins formelles que son niveau Secure Cloud ; voir l\'[avis sur Vast.ai](/fr/power-local-llm/vast-ai-review).',
        ],
        affiliateLinks: [
          { url: 'https://www.vast.ai', productName: 'Vast.ai', productCategory: 'cloud-gpu', label: 'Trouver des GPU sur Vast.ai' },
        ],
      },
      costPerOutput: {
        id: 'cost-per-output',
        title: 'Ne comparez pas que le $/heure',
        content: [
          'Un tarif horaire plus bas ne donne pas un coût plus bas si la machine est plus lente ou si le job déplace de gros fichiers. Coût par million de tokens générés = prix horaire ÷ (tokens par seconde × 3600) × 1 million.',
          'Calcul avec des vitesses supposées, pas une mesure : à 0,89 $/h (tarif de la RTX 4090 chez Runpod) et 30 tokens par seconde supposés, le résultat est d\'environ 8,24 $ par million de tokens ; à 60 tokens par seconde supposés, d\'environ 4,12 $. Remplacez la vitesse supposée par votre propre mesure.',
          'Ajoutez ensuite les postes hors tarif GPU : durée du stockage persistant et transfert de données, que la documentation de Runpod indique comme gratuit et que Vast.ai facture à l\'octet à un prix propre à l\'hôte.',
        ],
      },
      seventyB: {
        id: '70b-models',
        title: 'Pour les modèles 70B',
        content: [
          'Un fichier GGUF Llama 3.3 70B Q4_K_M pèse 42,5 Go ([bartowski sur Hugging Face](https://huggingface.co/bartowski/Llama-3.3-70B-Instruct-GGUF), lu le 23 décembre 2026). C\'est avant le cache de contexte et au-dessus de toute carte de 24 Go : la taille suivante à examiner est donc une carte de 48 Go ou 80 Go, ou plusieurs GPU.',
          'Tarifs de Runpod pour ces tailles, lus le 23 décembre 2026 : RTX A6000 48GB 0,69 $/h, A100 PCIe 80GB 2,09 $/h, H100 SXM 4,39 $/h. Pour une session de 8 heures, cela donne 5,52 $, 16,72 $ et 35,12 $ (calcul à partir des tarifs). Qu\'une carte plus rapide réduise le coût par token dépend de votre vitesse mesurée, comme le montre la section ci-dessus.',
          'Pour acheter ou louer, voir [Les moyens les moins chers d\'exécuter un modèle 70B en local](/fr/prompt-bites/cheapest-way-to-run-70b-model-locally).',
        ],
      },
      jobDuration: {
        id: 'job-duration',
        title: 'Job court ou 24 h/24 ?',
        items: [
          'Test court : Vast.ai indique qu\'il n\'y a ni minimum d\'heures ni arrondi, Runpod facture à la seconde ; le ticket d\'entrée est 1 heure de crédit chez Runpod ou un dépôt de 5 $ chez Vast.ai.',
          'Job qui ne doit pas s\'arrêter : l\'offre à la demande de Vast.ai ne peut pas être interrompue selon sa documentation, mais les offres affichent une durée maximale ; la documentation de Runpod recommande volumes réseau et points de reprise, car des pannes peuvent survenir.',
          'Traitement par lots interruptible : seulement si le job écrit des points de reprise ; selon Vast.ai, les instances interruptibles sont arrêtées et peuvent attendre longtemps avant de reprendre.',
          'Serveur permanent : un mois compte environ 730 heures, donc 0,89 $/h font environ 650 $ par mois en 24 h/24 (calcul) ; comparez avec le prix d\'un serveur mensuel avant de louer à l\'heure.',
        ],
      },
      methodology: {
        id: 'methodology',
        title: 'Comment cette page a été établie',
        content: '**PromptQuorum n\'a loué ni mesuré aucun des deux services.** Cette page repose sur les pages et la documentation des fournisseurs, lues le 23 décembre 2026.',
        items: [
          '**Indiqué par les fournisseurs :** tarifs Runpod, facturation, stockage, absence de niveau spot et notes de maintenance ([runpod.io](https://www.runpod.io/pricing), [docs.runpod.io](https://docs.runpod.io/pods/pricing)) ; facturation Vast.ai, types d\'instance, champs de la carte d\'offre, stockage, bande passante et dépôt minimum ([vast.ai](https://vast.ai/pricing), [docs.vast.ai](https://docs.vast.ai)).',
          '**Non vérifié :** les tarifs Vast.ai en direct par GPU (illisibles sur sa page de tarifs), ainsi que la disponibilité et la vitesse des deux services.',
          '**Tiers :** le relevé de prix d\'aliteq et la taille de fichier sur Hugging Face sont cités tels que publiés ; PromptQuorum ne les a pas mesurés.',
          '**Calcul :** les chiffres par token et par session sont des calculs à partir de tarifs indiqués et de vitesses supposées.',
          '**Les prix bougent :** les deux fournisseurs modifient leurs tarifs ; consultez leurs pages avant de louer.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Réponses rapides sur Runpod et Vast.ai',
        faqs: [
          {
            q: 'Qu\'est-ce que Runpod ?',
            a: 'Runpod est un cloud GPU qui loue des pods à la demande facturés à la seconde (page de tarifs de Runpod, lue le 23 décembre 2026). Il propose aussi des points d\'accès Serverless à des tarifs distincts, par exemple 2,99 $/h pour une A100 80GB sur sa page de tarifs.',
          },
          {
            q: 'Qu\'est-ce que Vast.ai ?',
            a: 'Vast.ai est une place de marché de GPU où des hôtes et des centres de données listent des machines et où les locataires paient à la seconde. Les offres existent à la demande, interruptibles ou réservées (page de tarifs et documentation de Vast.ai, lues le 23 décembre 2026).',
          },
          {
            q: 'Vast.ai est-il moins cher que Runpod ?',
            a: 'Pas toujours. Runpod indique des tarifs fixes ; les prix de Vast.ai varient selon l\'hôte et le moment. Un relevé d\'un tiers (aliteq, 18 décembre 2026) montre des prix Vast.ai à la demande typiques plus bas que la grille de Runpod pour les GPU du tableau ci-dessus, mais les sources diffèrent et PromptQuorum ne l\'a pas vérifié. Comparez les offres en direct.',
          },
          {
            q: 'Runpod propose-t-il des instances spot ou interruptibles ?',
            a: 'Selon la FAQ tarifaire de Runpod, non : il vend des pods à la demande facturés à la seconde, et les ressources à la demande ne peuvent pas être reprises par un autre client tant que le pod tourne. Le niveau interruptible de Vast.ai fonctionne par enchères : des enchères plus hautes peuvent arrêter votre instance.',
          },
          {
            q: 'Que signifie interruptible sur Vast.ai ?',
            a: 'Selon <a href="https://docs.vast.ai/guides/reference/faq/rental-types" class="text-primary hover:underline">docs.vast.ai</a>, vous fixez une enchère et votre instance peut être arrêtée par des enchères plus élevées. Les processus en cours sont tués et l\'instance peut attendre longtemps avant de reprendre ; la documentation conseille donc les points de reprise. La <a href="https://vast.ai/pricing" class="text-primary hover:underline">page de tarifs</a> de Vast.ai présente l\'interruptible comme « 50%+ cheaper » que le à la demande, et sa documentation sur les types de location indique « Saves 50-80% » ; aucune ne cite un GPU précis.',
          },
          {
            q: 'Ces plateformes facturent-elles le stockage et la bande passante ?',
            a: 'Le stockage, oui, chez les deux. Pour la bande passante, la documentation de Runpod indique l\'absence de frais d\'entrée ou de sortie de données, alors que Vast.ai la facture à l\'octet à un prix propre à l\'hôte, affiché sur la carte d\'offre. Vast.ai facture le stockage tant que l\'instance existe, même arrêtée ; Runpod facture le disque volume à 0,20 $/Go-mois à l\'arrêt.',
          },
          {
            q: 'Puis-je perdre mon GPU quand j\'arrête une instance ?',
            a: 'Les deux fournisseurs le disent. Selon <a href="https://docs.runpod.io/pods/troubleshooting/zero-gpus" class="text-primary hover:underline">la documentation de Runpod</a>, un pod arrêté peut redémarrer sans GPU si un autre utilisateur a loué le GPU ; selon <a href="https://docs.vast.ai/guides/instances/manage-instances" class="text-primary hover:underline">celle de Vast.ai</a>, le GPU d\'une instance arrêtée peut être réattribué et des jobs prioritaires peuvent bloquer le redémarrage. Enregistrez vos points de reprise en dehors de l\'instance.',
          },
          {
            q: 'Dois-je louer une H100 pour un modèle 70B ?',
            a: 'Pas automatiquement. Le fichier Q4_K_M pèse environ 42,5 Go, ce qui tient sur des cartes de 48 Go et 80 Go. Qu\'une H100 (SXM 4,39 $/h chez Runpod) réduise le coût par token dépend de vos tokens par seconde mesurés ; calculez-le comme montré plus haut.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Lectures associées',
        items: [
          '[Combien coûte un GPU cloud par heure ?](/fr/prompt-bites/cloud-gpu-cost-per-hour) — calculer ce que coûtera réellement votre charge 70B',
          '[Les moyens les moins chers d\'exécuter un modèle 70B en local](/fr/prompt-bites/cheapest-way-to-run-70b-model-locally) — prix face à la vitesse, plus les heures de location égales à chaque prix d\'achat',
          '[Guide d\'achat de GPU pour LLM locaux 2026](/fr/power-local-llm/best-gpu-buying-guide-local-llm-2026) — contexte de décision acheter ou louer',
          '[Les meilleurs fournisseurs de GPU cloud](/fr/power-local-llm/best-cloud-gpu-providers) — [Avis Runpod](/fr/power-local-llm/runpod-review) — [Avis Vast.ai](/fr/power-local-llm/vast-ai-review)',
          '[Avis Clore.ai](/fr/power-local-llm/clore-ai-review) — une troisième place de marché',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/runpod-vs-vastai-pricing-overview-hero-ja.webp',
    title: 'RunpodとVast.aiの料金を比較、どちらを選ぶか',
    seoTitle: 'Runpod vs Vast.ai 料金・価格比較と選び方',
    metaDescription: 'RunpodとVast.aiの料金・価格を比較。Runpodの公開GPU料金、Vast.aiのホスト提示オファー、課金・ストレージ・データ転送の違いを各公式ページ（2026-12-23読み取り）から整理。',
    twitterDescription: 'Runpod vs Vast.ai：公開されている秒課金のGPU料金とホスト提示オファー、中断可能プラン、ストレージ、データ転送の違い。各公式ページ（2026-12-23読み取り）に基づく。',
    publishDate: '2026-05-22',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    last_full_refresh: '2026-12-23',
    next_seo_review_due: '2027-04-01',
    last_seo_review: '2026-12-23',
    current_models_mentioned: [],
    current_hardware_mentioned: ['RTX 3090', 'RTX 4090', 'RTX 5090', 'RTX A6000', 'L40S', 'A100', 'H100'],
    educationalLevel: 'Intermediate',
    audience: 'GPUレンタルでRunpodとVast.aiのどちらを使うか検討している開発者',
    affiliateDisclosure: true,
    parentArticle: '/power-local-llm/best-gpu-buying-guide-local-llm-2026',
    siblingBites: ['cloud-gpu-cost-per-hour', 'cheapest-way-to-run-70b-model-locally'],
    is_living_page: false,
    readTime: '6分で読める',
    leadAnswerBlock:
      'Runpodは時間あたりの固定GPU料金を公開しており、Vast.aiはホストが設定したオファーと、Runpodが販売していないと述べる中断可能プランを掲載しています。どちらも秒単位課金です。どちらが安いかはGPUと現在のオファー次第なので、両方を比較してください。各提供元のページは2026年12月23日に読み取りました。',
    toc: [
      { label: 'クイックアンサー', anchor: '#best-pick' },
      { label: 'RunpodとVast.aiの比較早見表', anchor: '#comparison' },
      { label: '提供元別のGPU料金', anchor: '#price-reference' },
      { label: '時間単価だけで比べない', anchor: '#cost-per-output' },
      { label: '70Bモデルの場合', anchor: '#70b-models' },
      { label: 'このページの作り方', anchor: '#methodology' },
      { label: 'FAQ', anchor: '#faq' },
      { label: '関連記事', anchor: '#related' },
    ],
    intro:
      'RunpodとVast.aiはどちらも秒単位課金でGPUを貸し出しますが、仕組みが異なります。Runpodの料金ページにはGPUごとの固定料金が載っています。Vast.aiはホストがマシンを出品して料金を決めるマーケットプレイスで、オンデマンド、中断可能、リザーブドの選択肢があります。このページは、各提供元が料金、課金方法、ストレージ、データ転送について自社ページで述べている内容を、2026年12月23日に読み取って整理したものです。PromptQuorumはどちらのサービスも借りておらず、ベンチマークもしていません。',
    snippetBlocks: [
      { type: 'one-sentence', text: 'Runpodは秒単位の固定GPU料金（RTX 4090：$0.89/時間、2026年12月23日に読み取った）を公開し、Vast.aiの料金は入札制の中断可能プランを含むホストのオファーで決まります。' },
      { type: 'plain-terms', text: 'Runpodは料金表、Vast.aiはマーケットプレイスと考えるとわかりやすく、前者はGPUごとに1つの料金、後者は多数のホストオファーです。時間単価に加えて、ストレージ、データ転送、中断も各提供元のページで比べてください。' },
    ],
    quickAnswerTop: {
      ja: {
        question: 'Runpod vs Vast.ai：料金と課金方法はどう違いますか？',
        answer: 'Runpodは秒単位の固定料金（RTX 4090：$0.89/時間、2026年12月23日に読み取った）を掲げ、中断可能プランはありません。Vast.aiの料金はホストのオファーで決まり、現在の掲載内容次第です。中断可能プランは入札制で、停止されることがあります。',
        bullets: [
          'Runpod：GPUごとの公開料金。料金ページのFAQによればスポットプランなし、ドキュメントによればデータ転送料なし。',
          'Vast.ai：ホスト提示のオンデマンド、中断可能、リザーブド。データ転送はホストごとの単価でバイト単位に課金されます。',
          '料金は両サイトで変動します。借りる前に各提供元のページを確認してください。このページでは各数値に日付を付けています。',
        ],
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Runpodの料金ページにはGPUごとの秒単位の固定料金が載っています（RTX 4090：$0.89/時間、2026年12月23日に読み取った）。Vast.aiの料金はホストのオファーで決まります。',
          'Runpodは料金ページのFAQで、スポットやプリエンプティブルのインスタンスは販売していないと述べています。Vast.aiの中断可能プランは入札制で、より高い入札により停止されることがあります。',
          '$/時間だけでなく総コストで比べましょう。Runpodのドキュメントにはデータ転送料の記載がなく、Vast.aiは帯域をホストごとの単価でバイト単位に課金し、ストレージは停止中も課金されます。',
          'Llama 3.3 70BのQ4_K_Mファイルは約42.5 GBで、24 GBのカード1枚には収まりません。RunpodではRTX A6000 48GBが$0.69/時間、A100 PCIe 80GBが$2.09/時間です。',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'クイックアンサー',
        content: [
          '<strong>RunpodとVast.aiの違いは、課金方法よりも料金の決まり方にあります。どちらも秒単位課金です。</strong>RunpodはGPUごとの料金を公開し、Vast.aiはホストのオファーをリアルタイムで表示するため、同じGPUでも料金が多数あります。',
        ],
        items: [
          'Runpod：料金ページの公開料金、中断可能プランなし、データ転送料なし（Runpodドキュメント）。',
          'Vast.ai：ホスト提示のオンデマンド、中断可能、リザーブドのオファー。データ転送はバイト単位で課金（Vast.aiドキュメント）。',
          'どちらが安いかはGPU、Vast.aiの現在のオファー、ジョブの長さによって決まるので、借りる前に両方を比較してください。',
        ],
        affiliateLinks: [
          { url: 'https://www.runpod.io', productName: 'Runpod', productCategory: 'cloud-gpu', label: 'RunpodのGPU料金を確認' },
          { url: 'https://www.vast.ai', productName: 'Vast.ai', productCategory: 'cloud-gpu', label: 'Vast.aiのGPU料金を確認' },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'RunpodとVast.aiの比較早見表',
        content: [
          '各行は、提供元が自社ページで公開している内容です（[Runpodの料金](https://www.runpod.io/pricing)と[Runpodドキュメント](https://docs.runpod.io/pods/pricing)、[Vast.aiの料金](https://vast.ai/pricing)と[Vast.aiドキュメント](https://docs.vast.ai)）。2026年12月23日に読み取りました。PromptQuorumはどちらのサービスも借りておらず、テストもしていません。',
          '各サービスの解説は<a href="/ja/power-local-llm/runpod-review" class="text-primary hover:underline">Runpodレビュー</a>と<a href="/ja/power-local-llm/vast-ai-review" class="text-primary hover:underline">Vast.aiレビュー</a>、全体像は<a href="/ja/power-local-llm/best-cloud-gpu-providers" class="text-primary hover:underline">クラウドGPUプロバイダー比較</a>をご覧ください。3つ目のマーケットプレイスは<a href="/ja/power-local-llm/clore-ai-review" class="text-primary hover:underline">Clore.aiレビュー</a>で扱っています。',
        ],
        columns: ['項目', '[Runpod](https://www.runpod.io/pricing)', '[Vast.ai](https://vast.ai/pricing)'],
        rows: [
          { '項目': '料金の決まり方', 'Runpod': 'GPUごとの固定料金', 'Vast.ai': 'ホスト提示のオファー、リアルタイム' },
          { '項目': '課金単位', 'Runpod': '秒単位', 'Vast.ai': '秒単位、切り上げなし' },
          { '項目': '中断可能プラン', 'Runpod': 'なし（料金FAQ）', 'Vast.ai': 'あり、入札制、停止の可能性' },
          { '項目': 'データ転送', 'Runpod': '受信・送信とも無料', 'Vast.ai': 'バイト単位、ホストにより異なる' },
          { '項目': '停止中のストレージ', 'Runpod': 'ボリュームディスク$0.20/GB・月', 'Vast.ai': 'インスタンスがある間は課金' },
          { '項目': '開始の最低条件', 'Runpod': '1時間分のクレジット', 'Vast.ai': '最低入金額$5' },
          { '項目': 'GPUの選択肢', 'Runpod': '掲載GPU、30以上のリージョン', 'Vast.ai': '68種類以上のGPU、40以上のデータセンター' },
          { '項目': '信頼性の情報', 'Runpod': 'Secure Cloud：[T3/T4データセンター](https://docs.runpod.io/pods/overview)', 'Vast.ai': 'オファーごとのReliability Score' },
        ],
      },
      priceRef: {
        id: 'price-reference',
        title: '提供元別のGPU料金',
        content: [
          'Runpodの時間あたり料金は[料金ページ](https://www.runpod.io/pricing)によるものです（ページの日付は2026年12月15日、2026年12月23日に読み取った）。Vast.aiの料金ページにはGPUごとの固定料金がなく、料金はホストのリアルタイムのオファーのため読み取れませんでした。[CLIのページ](https://vast.ai/developers/cli)には「$0.14/時間（スポット）、$0.50/時間（オンデマンド）から」とありますが、特定のGPUの価格ではなく下限の表示です。',
          '第三者のスナップショット：[aliteq](https://aliteq.com/vast-ai-review)は毎時のフィードから、Vast.aiの一般的なオンデマンド料金を公開しています（2026年12月18日、2026年12月23日に読み取った）。aliteqはVast.aiの紹介ページを運営しており、PromptQuorumは数値を検証していません。出典と日付が異なるため、2つの列は同条件の比較ではありません。',
          'aliteqは、中断可能なRTX 4090の中央値を$0.39/時間、オンデマンドを$0.45/時間としており、中断可能による節約が常に大きいわけではありません。',
          '国内の参考例として、さくらインターネットの「高火力 DOK」は秒単位課金で、料金は0.016円/秒（57.6円/時間）から（税込、[さくらインターネット](https://ai.sakura.ad.jp/gpu/)、2026年12月23日に読み取った）。同ページは、この料金がどのGPU構成に当たるかを示していません。',
        ],
        columns: ['GPU', 'Runpodの公開料金', 'Vast.ai一般的（aliteq）'],
        rows: [
          { 'GPU': 'RTX 3090', 'Runpodの公開料金': '$0.50/時間', 'Vast.ai一般的（aliteq）': '$0.22/時間' },
          { 'GPU': 'RTX 4090', 'Runpodの公開料金': '$0.89/時間', 'Vast.ai一般的（aliteq）': '$0.45/時間' },
          { 'GPU': 'RTX 5090', 'Runpodの公開料金': '$1.39/時間', 'Vast.ai一般的（aliteq）': '$0.64/時間' },
          { 'GPU': 'RTX A6000 48GB', 'Runpodの公開料金': '$0.69/時間', 'Vast.ai一般的（aliteq）': '$0.49/時間' },
          { 'GPU': 'L40S', 'Runpodの公開料金': '$1.09/時間', 'Vast.ai一般的（aliteq）': '$0.63/時間' },
          { 'GPU': 'A100 SXM 80GB', 'Runpodの公開料金': '$2.19/時間', 'Vast.ai一般的（aliteq）': '$1.14/時間' },
          { 'GPU': 'H100 SXM', 'Runpodの公開料金': '$4.39/時間', 'Vast.ai一般的（aliteq）': '$3.34/時間' },
        ],
      },
      runpodDetail: {
        id: 'runpod-detail',
        title: 'Runpod：公式ページの記載',
        content: [
          'Runpodの料金ページには、秒単位課金で契約不要のオンデマンドPodが載っています。[Podの料金ドキュメント](https://docs.runpod.io/pods/pricing)には、データの受信・送信に料金はかからず、オンデマンドPodをデプロイするには選択した構成で少なくとも1時間分のクレジットが必要だとあります。料金ページのFAQでは、スポットやプリエンプティブルのインスタンスは販売していないと述べています。',
          'ストレージも課金されます。コンテナディスクは$0.10/GB・月（停止中は課金なし）、ボリュームディスクは稼働中$0.10/GB・月、停止中$0.20/GB・月、ネットワークボリュームは$0.09/GB・月です。残高が$0になるとPodは停止し、ネットワークボリュームのないPodは削除されてデータを復元できないと、同じドキュメントにあります。Runpodの[メンテナンスのドキュメント](https://docs.runpod.io/pods/maintenance-and-outages)には、障害やメンテナンスが起こりうること、Podの停止・中断・削除時にコンテナのストレージが失われることが書かれています。',
        ],
        affiliateLinks: [
          { url: 'https://www.runpod.io', productName: 'Runpod', productCategory: 'cloud-gpu', label: 'RunpodのGPU料金を確認' },
        ],
      },
      vastaiDetail: {
        id: 'vastai-detail',
        title: 'Vast.ai：公式ページの記載',
        content: [
          'Vast.aiはマーケットプレイスで、ホストがマシンを出品し、各オファーカードには料金、最大期間、Reliability Score（「マシンの過去の稼働率と状態の指標」、すべてのマシンは60%から開始）が表示されます。[Vast.aiドキュメント](https://docs.vast.ai/guides/reference/faq/rental-types)によると、オンデマンドはホストが決めた固定料金で中断されません。中断可能は入札額を設定し、より高い入札でインスタンスが停止されることがあります。リザーブドは1・3・6か月の契約で最大50%割引です。',
          'GPU以外の費用：ストレージはインスタンスが存在する間、停止中も課金されるため、課金を止めるには削除します。帯域はバイト単位で課金され、ホストにより異なります。オファーカードの料金には1時間あたりのストレージ費が含まれます。[最低入金額](https://docs.vast.ai/documentation/get-started/quickstart)は$5です。Vast.aiのセキュリティFAQには、個々のホストはSecure Cloudの階層より形式的でないセキュリティ対策の場合があるとあります。詳しくは[Vast.aiレビュー](/ja/power-local-llm/vast-ai-review)をご覧ください。',
        ],
        affiliateLinks: [
          { url: 'https://www.vast.ai', productName: 'Vast.ai', productCategory: 'cloud-gpu', label: 'Vast.aiでGPUを探す' },
        ],
      },
      costPerOutput: {
        id: 'cost-per-output',
        title: '時間単価だけで比べない',
        content: [
          'マシンが遅い場合や、ジョブが大きなファイルを扱う場合は、時間単価が低くてもコストが低いとは限りません。出力100万トークンあたりのコスト＝時間単価÷（毎秒トークン数×3600）×100万です。',
          '仮定した速度による計算で、実測ではありません。$0.89/時間（RunpodのRTX 4090の公開料金）で毎秒30トークンと仮定すると約$8.24/100万トークン、毎秒60トークンと仮定すると約$4.12です。仮定した速度は、ご自身の実測値に置き換えてください。',
          'そのうえで、GPU料金以外の項目を加えます。永続ストレージの期間と、データ転送です。Runpodのドキュメントでは無料とされ、Vast.aiではホストごとの単価でバイト単位に課金されます。',
        ],
      },
      seventyB: {
        id: '70b-models',
        title: '70Bモデルの場合',
        content: [
          'Llama 3.3 70BのQ4_K_M GGUFファイルは42.5 GBです（[Hugging Faceのbartowski](https://huggingface.co/bartowski/Llama-3.3-70B-Instruct-GGUF)、2026年12月23日に読み取った）。これはコンテキストキャッシュを含まない値で、24 GBのカードには収まらないため、次に検討するのは48 GBまたは80 GBのカード、または複数GPUです。',
          'これらのサイズのRunpod公開料金（2026年12月23日に読み取った）：RTX A6000 48GBが$0.69/時間、A100 PCIe 80GBが$2.09/時間、H100 SXMが$4.39/時間です。8時間のセッションでは$5.52、$16.72、$35.12になります（公開料金からの計算）。速いカードでトークンあたりのコストが下がるかどうかは、上の節のとおり実測の速度次第です。',
          '購入とレンタルの比較は[70Bモデルをローカルで動かす最安の方法](/ja/prompt-bites/cheapest-way-to-run-70b-model-locally)をご覧ください。',
        ],
      },
      jobDuration: {
        id: 'job-duration',
        title: '短時間のジョブか、24時間稼働か',
        items: [
          '短いテスト：Vast.aiは最低時間なし・切り上げなしと述べ、Runpodは秒単位課金です。開始のハードルはRunpodが1時間分のクレジット、Vast.aiが$5の入金です。',
          '止まってはいけないジョブ：Vast.aiのオンデマンドはドキュメント上は中断されませんが、オファーには最大期間が表示されます。Runpodのドキュメントは障害が起こりうるため、ネットワークボリュームとチェックポイントを勧めています。',
          '中断可能なバッチ処理：ジョブがチェックポイントを保存する場合に限ります。Vast.aiのドキュメントによると、中断可能なインスタンスは停止され、再開まで長く待つことがあります。',
          '常時稼働のサーバー：1か月は約730時間なので、$0.89/時間は24時間稼働で月約$650です（計算）。時間単位で借りる前に、月額サーバーの料金と比較してください。',
        ],
      },
      methodology: {
        id: 'methodology',
        title: 'このページの作り方',
        content: '**PromptQuorumはどちらのサービスも借りておらず、ベンチマークもしていません。**このページは、2026年12月23日に読み取った提供元のページとドキュメントに基づいています。',
        items: [
          '**提供元の記載：**Runpodの料金、課金、ストレージ、スポットプランなし、メンテナンスの注意（[runpod.io](https://www.runpod.io/pricing)、[docs.runpod.io](https://docs.runpod.io/pods/pricing)）。Vast.aiの課金、インスタンスの種類、オファーカードの項目、ストレージ、帯域、最低入金額（[vast.ai](https://vast.ai/pricing)、[docs.vast.ai](https://docs.vast.ai)）。',
          '**未検証：**Vast.aiのGPUごとのリアルタイム料金（料金ページでは読み取れない）、および両サービスの稼働率と速度。',
          '**第三者：**aliteqの価格スナップショットとHugging Faceのファイルサイズは公開どおりに引用しており、PromptQuorumは測定していません。',
          '**計算：**トークンあたり・セッションあたりの数値は、記載された料金と仮定した速度からの計算です。',
          '**料金は変わります：**両社とも料金を改定するため、借りる前に各社のページを確認してください。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'RunpodとVast.aiのよくある質問',
        faqs: [
          {
            q: 'Runpodとは何ですか？',
            a: 'Runpodは、秒単位課金のオンデマンドPodを貸し出すGPUクラウドです（Runpodの料金ページ、2026年12月23日に読み取った）。別料金のServerlessエンドポイントもあり、料金ページではA100 80GBが$2.99/時間です。',
          },
          {
            q: 'Vast.aiとは何ですか？',
            a: 'Vast.aiは、ホストやデータセンターがマシンを出品し、借り手が秒単位で支払うGPUマーケットプレイスです。オファーはオンデマンド、中断可能、リザーブドの形で提供されます（Vast.aiの料金ページとドキュメント、2026年12月23日に読み取った）。',
          },
          {
            q: 'Vast.aiはRunpodより安いですか？',
            a: '常にそうとは限りません。Runpodは固定料金を公開し、Vast.aiの料金はホストや時期によって変わります。第三者のスナップショット（aliteq、2026年12月18日）では、上の表のGPUでVast.aiの一般的なオンデマンド料金がRunpodの公開料金より低くなっていますが、出典が異なり、PromptQuorumは検証していません。現在のオファーを比較してください。',
          },
          {
            q: 'Runpodにスポットや中断可能なインスタンスはありますか？',
            a: 'Runpodの料金ページのFAQによると、ありません。秒単位課金のオンデマンドPodを販売しており、オンデマンドのリソースはPodの稼働中に他の顧客に奪われることはありません。Vast.aiの中断可能プランは入札制で、より高い入札によりインスタンスが停止されることがあります。',
          },
          {
            q: 'Vast.aiの中断可能とは何ですか？',
            a: '<a href="https://docs.vast.ai/guides/reference/faq/rental-types" class="text-primary hover:underline">docs.vast.ai</a>によると、入札額を設定し、より高い入札でインスタンスが停止されることがあります。実行中のプロセスは終了し、再開まで長く待つことがあるため、ドキュメントはチェックポイントを勧めています。Vast.aiの<a href="https://vast.ai/pricing" class="text-primary hover:underline">料金ページ</a>は中断可能を「50%+ cheaper」（オンデマンドより50%以上安い）と記し、レンタル種別のドキュメントは「Saves 50-80%」としていますが、どちらも特定のGPUには触れていません。',
          },
          {
            q: '両サービスでストレージと帯域は課金されますか？',
            a: 'ストレージはどちらも課金されます。帯域については、Runpodのドキュメントはデータの受信・送信に料金はかからないとし、Vast.aiはオファーカードに表示されるホストごとの単価でバイト単位に課金します。Vast.aiはインスタンスが存在する間、停止中もストレージを課金し、Runpodは停止中のボリュームディスクを$0.20/GB・月で課金します。',
          },
          {
            q: 'インスタンスを停止するとGPUを失うことがありますか？',
            a: '両社ともあると述べています。<a href="https://docs.runpod.io/pods/troubleshooting/zero-gpus" class="text-primary hover:underline">Runpodのドキュメント</a>では、停止したPodは他のユーザーがGPUを借りていると、GPUなしで再起動する場合があります。<a href="https://docs.vast.ai/guides/instances/manage-instances" class="text-primary hover:underline">Vast.aiのドキュメント</a>では、停止したインスタンスのGPUは再割り当てされることがあり、優先度の高いジョブが再開を妨げることがあります。チェックポイントはインスタンスの外に保存してください。',
          },
          {
            q: '70BモデルのためにH100を借りるべきですか？',
            a: '自動的にそうする必要はありません。Q4_K_Mファイルは約42.5 GBで、48 GBや80 GBのカードに収まります。H100（RunpodでSXMが$4.39/時間）でトークンあたりのコストが下がるかどうかは、実測の毎秒トークン数次第です。上の方法で計算してください。',
          },
        ],
      },
      related: {
        id: 'related',
        title: '関連記事',
        items: [
          '[クラウドGPUは1時間いくらか](/ja/prompt-bites/cloud-gpu-cost-per-hour) — 70Bのワークロードに実際いくらかかるかを計算',
          '[70Bモデルをローカルで動かす最安の方法](/ja/prompt-bites/cheapest-way-to-run-70b-model-locally) — 価格と速度、購入価格に相当するレンタル時間',
          '[ローカルLLM向けGPU購入ガイド2026](/ja/power-local-llm/best-gpu-buying-guide-local-llm-2026) — 購入かレンタルかの判断材料',
          '[クラウドGPUプロバイダー比較](/ja/power-local-llm/best-cloud-gpu-providers) — [Runpodレビュー](/ja/power-local-llm/runpod-review) — [Vast.aiレビュー](/ja/power-local-llm/vast-ai-review)',
          '[Clore.aiレビュー](/ja/power-local-llm/clore-ai-review) — 3つ目のマーケットプレイス',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/runpod-vs-vastai-pricing-overview-hero-zh.webp',
    title: 'Runpod与Vast.ai价格对比：该选哪个',
    seoTitle: 'Runpod vs Vast.ai价格对比与选择',
    metaDescription: 'Runpod与Vast.ai价格对比：Runpod公布的GPU费率、Vast.ai主机自定的报价，以及计费、存储和数据传输规则。供应商页面读取于2026-12-23。',
    twitterDescription: 'Runpod vs Vast.ai：按秒计费的公布GPU费率与主机报价、可中断档位、存储和数据传输规则。供应商页面读取于2026-12-23。',
    publishDate: '2026-05-22',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    last_full_refresh: '2026-12-23',
    next_seo_review_due: '2027-04-01',
    last_seo_review: '2026-12-23',
    current_models_mentioned: [],
    current_hardware_mentioned: ['RTX 3090', 'RTX 4090', 'RTX 5090', 'RTX A6000', 'L40S', 'A100', 'H100'],
    educationalLevel: 'Intermediate',
    audience: '在Runpod与Vast.ai之间选择GPU租用的开发者',
    affiliateDisclosure: true,
    parentArticle: '/power-local-llm/best-gpu-buying-guide-local-llm-2026',
    siblingBites: ['cloud-gpu-cost-per-hour', 'cheapest-way-to-run-70b-model-locally'],
    is_living_page: false,
    readTime: '阅读约6分钟',
    leadAnswerBlock:
      'Runpod公布每种GPU的固定小时费率；Vast.ai列出主机自定的报价和一个可中断档位，而Runpod称自己不出售这种档位。两者都按秒计费。哪个更便宜取决于GPU和当前报价，请两边都比较。供应商页面读取于2026年12月23日。',
    toc: [
      { label: '快速回答', anchor: '#best-pick' },
      { label: 'Runpod与Vast.ai一览', anchor: '#comparison' },
      { label: '各供应商的GPU费率', anchor: '#price-reference' },
      { label: '不要只比较每小时价格', anchor: '#cost-per-output' },
      { label: '适用于70B模型', anchor: '#70b-models' },
      { label: '本页的编写方式', anchor: '#methodology' },
      { label: '常见问题', anchor: '#faq' },
      { label: '相关阅读', anchor: '#related' },
    ],
    intro:
      'Runpod和Vast.ai都按秒计费出租GPU，但模式不同。Runpod的价格页给出每种GPU的固定费率。Vast.ai是一个市场，主机自行挂出机器并定价，有按需、可中断和预留三种选项。本页整理两家供应商在各自页面上关于价格、计费、存储和数据传输的说明，读取于2026年12月23日。PromptQuorum没有租用或测试过这两项服务。',
    snippetBlocks: [
      { type: 'one-sentence', text: 'Runpod公布按秒计费的固定GPU费率（RTX 4090：$0.89/小时，读取于2026年12月23日），而Vast.ai的价格来自主机报价，其中包括采用竞价的可中断档位。' },
      { type: 'plain-terms', text: '可以把Runpod看作价目表，把Vast.ai看作市场：一边是每种GPU一个费率，另一边是众多主机报价。除每小时价格外，也请对照供应商页面比较存储、数据传输和中断情况。' },
    ],
    quickAnswerTop: {
      zh: {
        question: 'Runpod与Vast.ai：价格和计费有什么不同？',
        answer: 'Runpod给出按秒计费的固定费率（RTX 4090：$0.89/小时，读取于2026年12月23日），没有可中断档位。Vast.ai的价格来自主机报价，取决于当前的挂牌信息；其可中断档位采用竞价，可能被停止。',
        bullets: [
          'Runpod：每种GPU有公布的费率；价格页FAQ称没有竞价档位，文档称不收数据传输费。',
          'Vast.ai：主机报价分按需、可中断和预留；数据传输按字节计费，价格因主机而异。',
          '两个网站的费率都会变化。租用前请查看供应商页面；本页为每个数字标注了日期。',
        ],
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Runpod的价格页给出每种GPU按秒计费的固定费率（RTX 4090：$0.89/小时，读取于2026年12月23日）；Vast.ai的价格来自主机报价。',
          'Runpod在价格页FAQ中称不出售竞价或可抢占实例；Vast.ai的可中断档位采用竞价，更高的出价可能将其停止。',
          '比较总成本，而不只是$/小时：Runpod的文档未列数据传输费，Vast.ai按字节收取带宽费、价格因主机而异，实例停止后存储仍会计费。',
          'Llama 3.3 70B的Q4_K_M文件约42.5 GB，超过24 GB显卡的容量；在Runpod上，RTX A6000 48GB为$0.69/小时，A100 PCIe 80GB为$2.09/小时。',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: '快速回答',
        content: [
          '<strong>Runpod与Vast.ai的差别主要在价格如何确定，而不在计费方式：两者都按秒计费。</strong>Runpod公布每种GPU的费率；Vast.ai显示主机的实时报价，因此同一种GPU可能有很多种价格。',
        ],
        items: [
          'Runpod：价格页公布的费率，没有可中断档位，没有数据传输费（Runpod文档）。',
          'Vast.ai：主机报价，分按需、可中断和预留，数据传输按字节计费（Vast.ai文档）。',
          '哪个更便宜取决于GPU、Vast.ai当前的报价以及任务时长，租用前请比较两家。',
        ],
        affiliateLinks: [
          { url: 'https://www.runpod.io', productName: 'Runpod', productCategory: 'cloud-gpu', label: '查看Runpod的GPU价格' },
          { url: 'https://www.vast.ai', productName: 'Vast.ai', productCategory: 'cloud-gpu', label: '查看Vast.ai的GPU价格' },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Runpod与Vast.ai一览',
        content: [
          '每一行都是供应商在自家页面上公布的内容（[Runpod价格页](https://www.runpod.io/pricing)和[Runpod文档](https://docs.runpod.io/pods/pricing)；[Vast.ai价格页](https://vast.ai/pricing)和[Vast.ai文档](https://docs.vast.ai)），读取于2026年12月23日。PromptQuorum没有租用或测试过这两项服务。',
          '各供应商的详细介绍请阅读<a href="/zh/power-local-llm/runpod-review" class="text-primary hover:underline">Runpod评测</a>和<a href="/zh/power-local-llm/vast-ai-review" class="text-primary hover:underline">Vast.ai评测</a>，总览见<a href="/zh/power-local-llm/best-cloud-gpu-providers" class="text-primary hover:underline">云GPU供应商对比</a>。第三个市场型选项见<a href="/zh/power-local-llm/clore-ai-review" class="text-primary hover:underline">Clore.ai评测</a>。',
        ],
        columns: ['项目', '[Runpod](https://www.runpod.io/pricing)', '[Vast.ai](https://vast.ai/pricing)'],
        rows: [
          { '项目': '定价方式', 'Runpod': '每种GPU固定费率', 'Vast.ai': '主机报价，实时价格' },
          { '项目': '计费单位', 'Runpod': '按秒', 'Vast.ai': '按秒，不向上取整' },
          { '项目': '可中断档位', 'Runpod': '无（价格页FAQ）', 'Vast.ai': '有，竞价，可能被停止' },
          { '项目': '数据传输', 'Runpod': '无入站/出站费', 'Vast.ai': '按字节，因主机而异' },
          { '项目': '停止时的存储', 'Runpod': '卷盘$0.20/GB·月', 'Vast.ai': '实例存在期间持续计费' },
          { '项目': '起步门槛', 'Runpod': '1小时额度', 'Vast.ai': '最低充值$5' },
          { '项目': 'GPU范围', 'Runpod': '已列GPU，30+个区域', 'Vast.ai': '68+种GPU，40+个数据中心' },
          { '项目': '可靠性信息', 'Runpod': 'Secure Cloud：[T3/T4数据中心](https://docs.runpod.io/pods/overview)', 'Vast.ai': '每个报价有Reliability Score' },
        ],
      },
      priceRef: {
        id: 'price-reference',
        title: '各供应商的GPU费率',
        content: [
          'Runpod的每小时费率来自其[价格页](https://www.runpod.io/pricing)（页面日期2026年12月15日，读取于2026年12月23日）。Vast.ai的价格页没有每种GPU的固定费率：其价格是主机的实时报价，无法读取。其[CLI页面](https://vast.ai/developers/cli)宣传GPU“起价$0.14/小时（竞价）和$0.50/小时（按需）”，这是下限，并不对应某一种GPU。',
          '第三方快照：[aliteq](https://aliteq.com/vast-ai-review)根据每小时数据源公布Vast.ai的典型按需价格（2026年12月18日，读取于2026年12月23日）。Aliteq运营着Vast.ai的推荐页面，PromptQuorum未核实其数字。来源和日期不同，因此两列并非同条件比较。',
          'Aliteq给出可中断RTX 4090的中位价为$0.39/小时，按需为$0.45/小时，可见可中断带来的节省并不总是很大。',
        ],
        columns: ['GPU', 'Runpod公布费率', 'Vast.ai典型（aliteq）'],
        rows: [
          { 'GPU': 'RTX 3090', 'Runpod公布费率': '$0.50/小时', 'Vast.ai典型（aliteq）': '$0.22/小时' },
          { 'GPU': 'RTX 4090', 'Runpod公布费率': '$0.89/小时', 'Vast.ai典型（aliteq）': '$0.45/小时' },
          { 'GPU': 'RTX 5090', 'Runpod公布费率': '$1.39/小时', 'Vast.ai典型（aliteq）': '$0.64/小时' },
          { 'GPU': 'RTX A6000 48GB', 'Runpod公布费率': '$0.69/小时', 'Vast.ai典型（aliteq）': '$0.49/小时' },
          { 'GPU': 'L40S', 'Runpod公布费率': '$1.09/小时', 'Vast.ai典型（aliteq）': '$0.63/小时' },
          { 'GPU': 'A100 SXM 80GB', 'Runpod公布费率': '$2.19/小时', 'Vast.ai典型（aliteq）': '$1.14/小时' },
          { 'GPU': 'H100 SXM', 'Runpod公布费率': '$4.39/小时', 'Vast.ai典型（aliteq）': '$3.34/小时' },
        ],
      },
      runpodDetail: {
        id: 'runpod-detail',
        title: 'Runpod：其页面的说明',
        content: [
          'Runpod的价格页列出按秒计费、无需承诺的按需Pod。其[Pod价格文档](https://docs.runpod.io/pods/pricing)称数据入站和出站不收费，并且部署按需Pod时，所选配置至少需要一小时的额度。价格页FAQ称Runpod不出售竞价或可抢占实例。',
          '存储同样计费：容器盘$0.10/GB·月（停止时不计费），卷盘运行时$0.10/GB·月、停止时$0.20/GB·月，网络卷$0.09/GB·月。余额为$0时Pod会停止，同一文档称没有网络卷的Pod会被终止，数据无法恢复。Runpod的[维护文档](https://docs.runpod.io/pods/maintenance-and-outages)称可能出现故障和维护，Pod停止、中断或终止时容器存储会丢失。',
        ],
        affiliateLinks: [
          { url: 'https://www.runpod.io', productName: 'Runpod', productCategory: 'cloud-gpu', label: '查看Runpod当前GPU价格' },
        ],
      },
      vastaiDetail: {
        id: 'vastai-detail',
        title: 'Vast.ai：其页面的说明',
        content: [
          'Vast.ai是一个市场：主机挂出机器，每张报价卡显示价格、最长时长和Reliability Score（“机器历史在线率和健康状况的衡量”；所有机器起始为60%）。据[Vast.ai文档](https://docs.vast.ai/guides/reference/faq/rental-types)，按需为主机设定的固定价格且不会被中断；可中断是由你设定出价，更高的出价可能停止你的实例；预留在1、3或6个月期限下最高可享5折。',
          'GPU之外的成本：实例存在期间存储持续计费，即使已停止，因此要停止计费需删除实例。带宽按字节计费，因主机而异；报价卡上的价格包含每小时存储费。[最低充值](https://docs.vast.ai/documentation/get-started/quickstart)为$5。Vast.ai的安全FAQ称，个别主机的安全措施可能不如Secure Cloud档位正式；请参阅[Vast.ai评测](/zh/power-local-llm/vast-ai-review)。',
        ],
        affiliateLinks: [
          { url: 'https://www.vast.ai', productName: 'Vast.ai', productCategory: 'cloud-gpu', label: '在Vast.ai上查找GPU' },
        ],
      },
      costPerOutput: {
        id: 'cost-per-output',
        title: '不要只比较每小时价格',
        content: [
          '如果机器更慢，或任务要传输大文件，每小时价格低并不意味着成本低。每百万输出token的成本＝每小时价格÷（每秒token数×3600）×100万。',
          '这是用假设速度做的算术，不是实测：按$0.89/小时（Runpod的RTX 4090费率）和假设的每秒30个token，约为每百万token $8.24；按假设的每秒60个token，约为$4.12。请把假设速度换成你自己的实测值。',
          '然后再加上GPU费率之外的项目：持久存储的时长，以及数据传输，Runpod文档称数据传输免费，而Vast.ai按字节计费，价格因主机而异。',
        ],
      },
      seventyB: {
        id: '70b-models',
        title: '适用于70B模型',
        content: [
          'Llama 3.3 70B的Q4_K_M GGUF文件为42.5 GB（[Hugging Face上的bartowski](https://huggingface.co/bartowski/Llama-3.3-70B-Instruct-GGUF)，读取于2026年12月23日）。这还不含上下文缓存，已超过任何24 GB显卡，因此下一步应考虑48 GB或80 GB的显卡，或多块GPU。',
          'Runpod这些规格的费率，读取于2026年12月23日：RTX A6000 48GB为$0.69/小时，A100 PCIe 80GB为$2.09/小时，H100 SXM为$4.39/小时。8小时的会话分别为$5.52、$16.72和$35.12（按公布费率计算）。更快的显卡能否降低每token成本，取决于你的实测速度，如上一节所示。',
          '关于购买还是租用，请参阅[本地运行70B模型的最省钱方式](/zh/prompt-bites/cheapest-way-to-run-70b-model-locally)。',
        ],
      },
      jobDuration: {
        id: 'job-duration',
        title: '短任务还是24/7？',
        items: [
          '短时间测试：Vast.ai称没有最低时长且不向上取整，Runpod按秒计费；起步门槛是Runpod的1小时额度或Vast.ai的$5充值。',
          '不能停的任务：按Vast.ai文档，按需实例不会被中断，但报价会显示最长时长；Runpod文档因可能出现故障而建议使用网络卷和检查点。',
          '可中断的批处理：仅当任务会保存检查点时；Vast.ai文档称可中断实例会被停止，可能需要等待很久才能恢复。',
          '常开服务器：一个月约730小时，因此$0.89/小时在24/7下约为每月$650（计算）；按小时租用前，请与月付服务器价格比较。',
        ],
      },
      methodology: {
        id: 'methodology',
        title: '本页的编写方式',
        content: '**PromptQuorum没有租用或测试过这两项服务。**本页基于2026年12月23日读取的供应商页面和文档。',
        items: [
          '**供应商所述：**Runpod的费率、计费、存储、无竞价档位和维护说明（[runpod.io](https://www.runpod.io/pricing)、[docs.runpod.io](https://docs.runpod.io/pods/pricing)）；Vast.ai的计费、实例类型、报价卡字段、存储、带宽和最低充值（[vast.ai](https://vast.ai/pricing)、[docs.vast.ai](https://docs.vast.ai)）。',
          '**未核实：**Vast.ai每种GPU的实时费率（价格页无法读取），以及两项服务的在线率和速度。',
          '**第三方：**aliteq的价格快照和Hugging Face的文件大小均按其发布内容引用；PromptQuorum没有测量。',
          '**算术：**每token和每次会话的数字是根据所述费率和假设速度计算的。',
          '**价格会变：**两家供应商都会调整费率，租用前请查看它们的页面。',
        ],
      },
      faq: {
        id: 'faq',
        title: '关于Runpod和Vast.ai的快速解答',
        faqs: [
          {
            q: 'Runpod是什么？',
            a: 'Runpod是一个GPU云，出租按秒计费的按需Pod（Runpod价格页，读取于2026年12月23日）。它还提供费率另计的Serverless端点，例如其价格页上A100 80GB为$2.99/小时。',
          },
          {
            q: 'Vast.ai是什么？',
            a: 'Vast.ai是一个GPU市场，主机和数据中心挂出机器，租用者按秒付费。报价分按需、可中断或预留（Vast.ai价格页和文档，读取于2026年12月23日）。',
          },
          {
            q: 'Vast.ai比Runpod便宜吗？',
            a: '不一定。Runpod公布固定费率；Vast.ai的价格因主机和时间而异。第三方快照（aliteq，2026年12月18日）显示，上表中的GPU的Vast.ai典型按需价格低于Runpod的公布费率，但来源不同，PromptQuorum未核实。请比较实时报价。',
          },
          {
            q: 'Runpod有竞价或可中断实例吗？',
            a: '据Runpod价格页FAQ，没有：它出售按秒计费的按需Pod，Pod运行期间，按需资源不会被其他客户占用。Vast.ai的可中断档位采用竞价，更高的出价可能停止你的实例。',
          },
          {
            q: 'Vast.ai上的“可中断”是什么意思？',
            a: '据<a href="https://docs.vast.ai/guides/reference/faq/rental-types" class="text-primary hover:underline">docs.vast.ai</a>，你设定出价，更高的出价可能停止你的实例。运行中的进程会被终止，实例可能需要等待很久才能恢复，因此文档建议使用检查点。Vast.ai<a href="https://vast.ai/pricing" class="text-primary hover:underline">价格页</a>称可中断“50%+ cheaper”（比按需便宜50%以上），其租用类型文档称“Saves 50-80%”；两者都未指明具体GPU。',
          },
          {
            q: '这些平台会对存储和带宽收费吗？',
            a: '存储两家都收费。带宽方面，Runpod文档称数据入站和出站不收费，而Vast.ai按字节计费，价格因主机而异，显示在报价卡上。Vast.ai在实例存在期间即使停止也计存储费；Runpod对停止的卷盘按$0.20/GB·月计费。',
          },
          {
            q: '停止实例后我会失去GPU吗？',
            a: '两家都这样说明。据<a href="https://docs.runpod.io/pods/troubleshooting/zero-gpus" class="text-primary hover:underline">Runpod文档</a>，停止的Pod在GPU被其他用户租走后，重启时可能没有GPU；据<a href="https://docs.vast.ai/guides/instances/manage-instances" class="text-primary hover:underline">Vast.ai文档</a>，停止实例的GPU可能被重新分配，高优先级任务可能阻止重启。请把检查点保存在实例之外。',
          },
          {
            q: '跑70B模型应该租H100吗？',
            a: '不一定。Q4_K_M文件约42.5 GB，可放入48 GB和80 GB的显卡。H100（Runpod上SXM为$4.39/小时）能否降低每token成本，取决于你实测的每秒token数，请按上文方法计算。',
          },
        ],
      },
      related: {
        id: 'related',
        title: '相关阅读',
        items: [
          '[云GPU每小时多少钱？](/zh/prompt-bites/cloud-gpu-cost-per-hour) — 算出你的70B工作负载实际要花多少',
          '[本地运行70B模型的最省钱方式](/zh/prompt-bites/cheapest-way-to-run-70b-model-locally) — 价格与速度，以及与各购买价格相当的租用小时数',
          '[本地LLM的GPU选购指南2026](/zh/power-local-llm/best-gpu-buying-guide-local-llm-2026) — 购买还是租用的决策背景',
          '[云GPU供应商对比](/zh/power-local-llm/best-cloud-gpu-providers) — [Runpod评测](/zh/power-local-llm/runpod-review) — [Vast.ai评测](/zh/power-local-llm/vast-ai-review)',
          '[Clore.ai评测](/zh/power-local-llm/clore-ai-review) — 第三个市场型选项',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/runpod-vs-vastai-pricing-overview-hero-pt.webp',
    title: 'Runpod vs Vast.ai: preços comparados e qual escolher',
    seoTitle: 'Runpod vs Vast.ai: preços comparados, qual escolher',
    metaDescription: 'Runpod vs Vast.ai: tarifas de GPU da Runpod, ofertas de hosts da Vast.ai, além de cobrança, armazenamento e transferência. Páginas lidas 2026-12-23.',
    twitterDescription: 'Runpod vs Vast.ai: tarifas de GPU por segundo publicadas, ofertas de hosts, níveis interruptíveis, armazenamento e transferência. Páginas lidas 2026-12-23.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    last_full_refresh: '2026-12-23',
    next_seo_review_due: '2027-04-01',
    last_seo_review: '2026-12-23',
    current_models_mentioned: [],
    current_hardware_mentioned: ['RTX 3090', 'RTX 4090', 'RTX 5090', 'RTX A6000', 'L40S', 'A100', 'H100'],
    educationalLevel: 'Intermediate',
    audience: 'Desenvolvedores que escolhem entre Runpod e Vast.ai para alugar GPU',
    affiliateDisclosure: true,
    parentArticle: '/power-local-llm/best-gpu-buying-guide-local-llm-2026',
    siblingBites: ['cloud-gpu-cost-per-hour', 'cheapest-way-to-run-70b-model-locally'],
    is_living_page: false,
    readTime: '6 min de leitura',
    leadAnswerBlock:
      'A Runpod publica tarifas horárias fixas por GPU; a Vast.ai lista ofertas de hosts e um nível interruptível que a Runpod diz não vender. Ambas cobram por segundo. O mais barato depende da GPU e das ofertas do momento. Páginas lidas em 23 de dezembro de 2026.',
    toc: [
      { label: 'Resposta rápida', anchor: '#best-pick' },
      { label: 'Runpod vs Vast.ai em resumo', anchor: '#comparison' },
      { label: 'Tarifas de GPU por provedor', anchor: '#price-reference' },
      { label: 'Não compare só o $/hora', anchor: '#cost-per-output' },
      { label: 'Para modelos 70B', anchor: '#70b-models' },
      { label: 'Como esta página foi feita', anchor: '#methodology' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Leituras relacionadas', anchor: '#related' },
    ],
    intro:
      'Runpod e Vast.ai alugam GPUs cobradas por segundo, mas com modelos diferentes. A página de preços da Runpod traz uma tarifa fixa por GPU. A Vast.ai é um marketplace em que hosts anunciam máquinas e definem seus preços, com opções sob demanda, interruptíveis e reservadas. Esta página mostra o que cada provedor informa sobre preços, cobrança, armazenamento e transferência de dados, conforme as próprias páginas lidas em 23 de dezembro de 2026. A PromptQuorum não alugou nem mediu nenhum dos dois serviços.',
    snippetBlocks: [
      { type: 'one-sentence', text: 'A Runpod publica tarifas de GPU fixas por segundo (RTX 4090: US$ 0,89/h, lido em 23 de dezembro de 2026), enquanto os preços da Vast.ai vêm de ofertas de hosts, incluindo um nível interruptível por lances.' },
      { type: 'plain-terms', text: 'A Runpod lembra uma tabela de preços e a Vast.ai um marketplace: uma tarifa por GPU de um lado, muitas ofertas de hosts do outro. Compare também armazenamento, transferência e interrupções, usando as páginas dos provedores.' },
    ],
    quickAnswerTop: {
      pt: {
        question: 'Runpod vs Vast.ai: como seus preços e sua cobrança diferem?',
        answer: 'A Runpod informa tarifas fixas por segundo (RTX 4090: US$ 0,89/h, lido em 23 de dezembro de 2026) e nenhum nível interruptível. Os preços da Vast.ai vêm de ofertas de hosts e dependem do anúncio do momento; o nível interruptível funciona por lances e pode ser parado.',
        bullets: [
          'Runpod: tarifa pública por GPU, sem nível spot segundo a FAQ de preços, sem taxas de transferência segundo a documentação.',
          'Vast.ai: ofertas de hosts sob demanda, interruptíveis e reservadas; a transferência de dados é cobrada por byte, a um preço próprio de cada host.',
          'As tarifas mudam nos dois sites. Consulte as páginas dos provedores antes de alugar; esta página data cada número.',
        ],
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'A página de preços da Runpod traz tarifas fixas por segundo para cada GPU (RTX 4090: US$ 0,89/h, lido em 23 de dezembro de 2026); os preços da Vast.ai vêm de ofertas de hosts.',
          'Segundo a FAQ de preços, a Runpod não vende instâncias spot nem preemptíveis; o nível interruptível da Vast.ai funciona por lances e um lance maior pode pará-lo.',
          'Compare o custo total, não só o $/h: a documentação da Runpod não cita taxas de transferência, a Vast.ai cobra a banda por byte conforme o host, e o armazenamento é cobrado mesmo com a instância parada.',
          'Um arquivo Llama 3.3 70B Q4_K_M tem cerca de 42,5 GB, mais do que cabe em uma placa de 24 GB; na Runpod, a RTX A6000 48GB custa US$ 0,69/h e a A100 PCIe 80GB US$ 2,09/h.',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Resposta rápida',
        content: [
          '<strong>Runpod e Vast.ai diferem menos na cobrança do que em como os preços são definidos: ambas cobram por segundo.</strong> A Runpod publica uma tarifa por GPU; a Vast.ai mostra ofertas de hosts em tempo real, então a mesma GPU pode ter muitos preços.',
        ],
        items: [
          'Runpod: tarifas públicas na página de preços, sem nível interruptível, sem taxas de transferência (documentação da Runpod).',
          'Vast.ai: ofertas de hosts sob demanda, interruptíveis e reservadas, com transferência cobrada por byte (documentação da Vast.ai).',
          'O que sai mais barato depende da GPU, das ofertas da Vast.ai do momento e da duração do job: compare as duas antes de alugar.',
        ],
        affiliateLinks: [
          { url: 'https://www.runpod.io', productName: 'Runpod', productCategory: 'cloud-gpu', label: 'Ver preços de GPU da Runpod' },
          { url: 'https://www.vast.ai', productName: 'Vast.ai', productCategory: 'cloud-gpu', label: 'Ver preços de GPU da Vast.ai' },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Runpod vs Vast.ai em resumo',
        content: [
          'Cada linha informa o que o provedor publica nas próprias páginas ([preços da Runpod](https://www.runpod.io/pricing) e [documentação da Runpod](https://docs.runpod.io/pods/pricing); [preços da Vast.ai](https://vast.ai/pricing) e [documentação da Vast.ai](https://docs.vast.ai)), lidas em 23 de dezembro de 2026. A PromptQuorum não alugou nem testou nenhum dos dois serviços.',
          'Para análises de cada provedor, leia o <a href="/pt/power-local-llm/runpod-review" class="text-primary hover:underline">review da Runpod</a> e o <a href="/pt/power-local-llm/vast-ai-review" class="text-primary hover:underline">review da Vast.ai</a>, ou a visão geral: <a href="/pt/power-local-llm/best-cloud-gpu-providers" class="text-primary hover:underline">melhores provedores de GPU na nuvem</a>. Uma terceira opção de marketplace está no <a href="/pt/power-local-llm/clore-ai-review" class="text-primary hover:underline">review da Clore.ai</a>.',
        ],
        columns: ['Tema', '[Runpod](https://www.runpod.io/pricing)', '[Vast.ai](https://vast.ai/pricing)'],
        rows: [
          { 'Tema': 'Modelo de preço', 'Runpod': 'Tarifa fixa por GPU', 'Vast.ai': 'Ofertas de hosts, preços ao vivo' },
          { 'Tema': 'Unidade de cobrança', 'Runpod': 'Por segundo', 'Vast.ai': 'Por segundo, sem arredondar' },
          { 'Tema': 'Nível interruptível', 'Runpod': 'Nenhum (FAQ de preços)', 'Vast.ai': 'Sim, por lances, pode parar' },
          { 'Tema': 'Transferência de dados', 'Runpod': 'Sem taxas de entrada/saída', 'Vast.ai': 'Por byte, conforme o host' },
          { 'Tema': 'Armazenamento parado', 'Runpod': 'Disco de volume US$ 0,20/GB-mês', 'Vast.ai': 'Cobrado enquanto a instância existir' },
          { 'Tema': 'Mínimo para começar', 'Runpod': '1 hora de crédito', 'Vast.ai': 'Depósito mínimo de US$ 5' },
          { 'Tema': 'Oferta de GPU', 'Runpod': 'GPUs listadas, 30+ regiões', 'Vast.ai': '68+ tipos de GPU, 40+ data centers' },
          { 'Tema': 'Confiabilidade', 'Runpod': 'Secure Cloud: [data centers T3/T4](https://docs.runpod.io/pods/overview)', 'Vast.ai': 'Reliability Score por oferta' },
        ],
      },
      priceRef: {
        id: 'price-reference',
        title: 'Tarifas de GPU por provedor',
        content: [
          'As tarifas por hora da Runpod vêm da [página de preços](https://www.runpod.io/pricing) (página datada de 15 de dezembro de 2026, lida em 23 de dezembro de 2026). A página de preços da Vast.ai não mostra tarifas fixas por GPU: seus preços são ofertas de hosts ao vivo, que não puderam ser lidas. A [página da CLI](https://vast.ai/developers/cli) anuncia GPUs «a partir de US$ 0,14/h (spot) e US$ 0,50/h (sob demanda)», um piso que não está ligado a uma GPU específica.',
          'Levantamento de terceiros: a [aliteq](https://aliteq.com/vast-ai-review) publica preços típicos da Vast.ai sob demanda a partir de um feed por hora (18 de dezembro de 2026, lido em 23 de dezembro de 2026). A aliteq mantém uma página de indicação da Vast.ai e a PromptQuorum não verificou seus números. Fontes e datas diferem, então as colunas não são uma comparação em pé de igualdade.',
          'A aliteq indica para a RTX 4090 interruptível uma mediana de US$ 0,39/h contra US$ 0,45/h sob demanda, então a economia nem sempre é grande.',
        ],
        columns: ['GPU', 'Tarifa da Runpod', 'Vast.ai típico (aliteq)'],
        rows: [
          { 'GPU': 'RTX 3090', 'Tarifa da Runpod': 'US$ 0,50/h', 'Vast.ai típico (aliteq)': 'US$ 0,22/h' },
          { 'GPU': 'RTX 4090', 'Tarifa da Runpod': 'US$ 0,89/h', 'Vast.ai típico (aliteq)': 'US$ 0,45/h' },
          { 'GPU': 'RTX 5090', 'Tarifa da Runpod': 'US$ 1,39/h', 'Vast.ai típico (aliteq)': 'US$ 0,64/h' },
          { 'GPU': 'RTX A6000 48GB', 'Tarifa da Runpod': 'US$ 0,69/h', 'Vast.ai típico (aliteq)': 'US$ 0,49/h' },
          { 'GPU': 'L40S', 'Tarifa da Runpod': 'US$ 1,09/h', 'Vast.ai típico (aliteq)': 'US$ 0,63/h' },
          { 'GPU': 'A100 SXM 80GB', 'Tarifa da Runpod': 'US$ 2,19/h', 'Vast.ai típico (aliteq)': 'US$ 1,14/h' },
          { 'GPU': 'H100 SXM', 'Tarifa da Runpod': 'US$ 4,39/h', 'Vast.ai típico (aliteq)': 'US$ 3,34/h' },
        ],
      },
      runpodDetail: {
        id: 'runpod-detail',
        title: 'Runpod: o que suas páginas informam',
        content: [
          'A página de preços da Runpod traz pods sob demanda cobrados por segundo, sem compromisso. A [documentação de preços dos pods](https://docs.runpod.io/pods/pricing) informa que não há taxas de entrada ou saída de dados e que é preciso ter pelo menos uma hora de crédito para a configuração escolhida para implantar um pod sob demanda. A FAQ de preços diz que a Runpod não vende instâncias spot nem preemptíveis.',
          'O armazenamento também é cobrado: disco do contêiner US$ 0,10/GB-mês (não cobrado parado), disco de volume US$ 0,10/GB-mês em execução e US$ 0,20/GB-mês parado, volume de rede US$ 0,09/GB-mês. Com saldo de US$ 0 os pods param, e os pods sem volume de rede são encerrados com dados irrecuperáveis, segundo a mesma documentação. A [documentação de manutenção](https://docs.runpod.io/pods/maintenance-and-outages) da Runpod diz que podem ocorrer quedas e manutenções e que o armazenamento do contêiner é perdido quando um pod é parado, interrompido ou encerrado.',
        ],
        affiliateLinks: [
          { url: 'https://www.runpod.io', productName: 'Runpod', productCategory: 'cloud-gpu', label: 'Ver preços de GPU atuais da Runpod' },
        ],
      },
      vastaiDetail: {
        id: 'vastai-detail',
        title: 'Vast.ai: o que suas páginas informam',
        content: [
          'A Vast.ai é um marketplace: hosts anunciam máquinas, e cada cartão de oferta mostra o preço, uma duração máxima e um Reliability Score («uma medida do tempo de atividade e da saúde históricos da máquina»; todas as máquinas começam em 60%). Segundo a [documentação da Vast.ai](https://docs.vast.ai/guides/reference/faq/rental-types), a oferta sob demanda tem preço fixo definido pelo host e não pode ser interrompida; no interruptível você define um lance e lances maiores podem parar sua instância; a reservada dá até 50% de desconto em prazos de 1, 3 ou 6 meses.',
          'Custos além da GPU: o armazenamento é cobrado enquanto a instância existir, mesmo parada; exclua-a para parar a cobrança. A banda é cobrada por byte e varia conforme o host; o preço do cartão de oferta inclui o custo horário do armazenamento. O [depósito mínimo](https://docs.vast.ai/documentation/get-started/quickstart) é de US$ 5. A FAQ de segurança da Vast.ai diz que hosts individuais podem ter medidas de segurança menos formais do que o nível Secure Cloud; veja o [review da Vast.ai](/pt/power-local-llm/vast-ai-review).',
        ],
        affiliateLinks: [
          { url: 'https://www.vast.ai', productName: 'Vast.ai', productCategory: 'cloud-gpu', label: 'Encontrar GPUs na Vast.ai' },
        ],
      },
      costPerOutput: {
        id: 'cost-per-output',
        title: 'Não compare só o $/hora',
        content: [
          'Uma tarifa por hora menor não significa custo menor se a máquina for mais lenta ou o job mover arquivos grandes. Custo por milhão de tokens gerados = preço por hora ÷ (tokens por segundo × 3600) × 1 milhão.',
          'Conta com velocidades supostas, não uma medição: a US$ 0,89/h (tarifa da RTX 4090 na Runpod) e 30 tokens por segundo supostos, o resultado é de cerca de US$ 8,24 por milhão de tokens; a 60 tokens por segundo supostos, cerca de US$ 4,12. Troque a velocidade suposta pela sua própria medição.',
          'Depois some os itens fora da tarifa de GPU: tempo de armazenamento persistente e transferência de dados, que a documentação da Runpod indica como gratuita e que a Vast.ai cobra por byte a um preço próprio do host.',
        ],
      },
      seventyB: {
        id: '70b-models',
        title: 'Para modelos 70B',
        content: [
          'Um arquivo GGUF do Llama 3.3 70B Q4_K_M tem 42,5 GB ([bartowski no Hugging Face](https://huggingface.co/bartowski/Llama-3.3-70B-Instruct-GGUF), lido em 23 de dezembro de 2026). Isso é antes do cache de contexto e acima de qualquer placa de 24 GB, então o próximo tamanho a considerar é uma placa de 48 GB ou 80 GB, ou várias GPUs.',
          'Tarifas da Runpod para esses tamanhos, lidas em 23 de dezembro de 2026: RTX A6000 48GB US$ 0,69/h, A100 PCIe 80GB US$ 2,09/h, H100 SXM US$ 4,39/h. Em uma sessão de 8 horas são US$ 5,52, US$ 16,72 e US$ 35,12 (conta a partir das tarifas). Saber se uma placa mais rápida reduz o custo por token depende da sua velocidade medida, como mostra a seção acima.',
          'Para comprar ou alugar, veja [Formas mais baratas de rodar um modelo 70B localmente](/pt/prompt-bites/cheapest-way-to-run-70b-model-locally).',
        ],
      },
      jobDuration: {
        id: 'job-duration',
        title: 'Job curto ou 24/7?',
        items: [
          'Teste curto: a Vast.ai informa que não há mínimo de horas nem arredondamento e a Runpod cobra por segundo; a barreira de entrada é 1 hora de crédito na Runpod ou depósito de US$ 5 na Vast.ai.',
          'Job que não pode parar: a oferta sob demanda da Vast.ai não pode ser interrompida segundo a documentação, mas as ofertas mostram uma duração máxima; a documentação da Runpod recomenda volumes de rede e checkpoints porque podem ocorrer quedas.',
          'Processamento em lote interruptível: só se o job gravar checkpoints; segundo a Vast.ai, instâncias interruptíveis são paradas e podem esperar muito para retomar.',
          'Servidor sempre ligado: um mês tem cerca de 730 horas, então US$ 0,89/h dá cerca de US$ 650 por mês em 24/7 (conta); compare com o preço de um servidor mensal antes de alugar por hora.',
        ],
      },
      methodology: {
        id: 'methodology',
        title: 'Como esta página foi feita',
        content: '**A PromptQuorum não alugou nem mediu nenhum dos dois serviços.** Esta página se baseia em páginas e documentação dos provedores lidas em 23 de dezembro de 2026.',
        items: [
          '**Informado pelos provedores:** tarifas da Runpod, cobrança, armazenamento, ausência de nível spot e avisos de manutenção ([runpod.io](https://www.runpod.io/pricing), [docs.runpod.io](https://docs.runpod.io/pods/pricing)); cobrança da Vast.ai, tipos de instância, campos do cartão de oferta, armazenamento, banda e depósito mínimo ([vast.ai](https://vast.ai/pricing), [docs.vast.ai](https://docs.vast.ai)).',
          '**Não verificado:** as tarifas da Vast.ai por GPU ao vivo (ilegíveis na página de preços) e a disponibilidade e a velocidade dos dois serviços.',
          '**Terceiros:** o levantamento de preços da aliteq e o tamanho de arquivo do Hugging Face são citados como publicados; a PromptQuorum não os mediu.',
          '**Conta:** os números por token e por sessão são cálculos a partir de tarifas informadas e velocidades supostas.',
          '**Preços mudam:** os dois provedores alteram suas tarifas; consulte as páginas deles antes de alugar.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respostas rápidas sobre Runpod e Vast.ai',
        faqs: [
          {
            q: 'O que é a Runpod?',
            a: 'A Runpod é uma nuvem de GPU que aluga pods sob demanda cobrados por segundo (página de preços da Runpod, lida em 23 de dezembro de 2026). Também oferece endpoints Serverless com tarifas próprias, por exemplo US$ 2,99/h para uma A100 80GB na página de preços.',
          },
          {
            q: 'O que é a Vast.ai?',
            a: 'A Vast.ai é um marketplace de GPU em que hosts e data centers anunciam máquinas e os locatários pagam por segundo. As ofertas são sob demanda, interruptíveis ou reservadas (página de preços e documentação da Vast.ai, lidas em 23 de dezembro de 2026).',
          },
          {
            q: 'A Vast.ai é mais barata que a Runpod?',
            a: 'Nem sempre. A Runpod informa tarifas fixas; os preços da Vast.ai variam conforme o host e o momento. Um levantamento de terceiros (aliteq, 18 de dezembro de 2026) mostra preços típicos da Vast.ai sob demanda abaixo da lista da Runpod para as GPUs da tabela acima, mas as fontes diferem e a PromptQuorum não o verificou. Compare ofertas ao vivo.',
          },
          {
            q: 'A Runpod tem instâncias spot ou interruptíveis?',
            a: 'Segundo a FAQ de preços da Runpod, não: ela vende pods sob demanda cobrados por segundo, e os recursos sob demanda não podem ser tomados por outro cliente enquanto o pod roda. O nível interruptível da Vast.ai funciona por lances, então lances maiores podem parar sua instância.',
          },
          {
            q: 'O que significa interruptível na Vast.ai?',
            a: 'Segundo <a href="https://docs.vast.ai/guides/reference/faq/rental-types" class="text-primary hover:underline">docs.vast.ai</a>, você define um lance e sua instância pode ser parada por lances maiores. Os processos em execução são encerrados e a instância pode esperar muito para retomar, por isso a documentação recomenda checkpoints. A <a href="https://vast.ai/pricing" class="text-primary hover:underline">página de preços</a> da Vast.ai descreve o interruptível como «50%+ cheaper» que o sob demanda, e a documentação dos tipos de aluguel diz «Saves 50-80%»; nenhuma cita uma GPU específica.',
          },
          {
            q: 'Essas plataformas cobram armazenamento e banda?',
            a: 'Armazenamento, sim, nas duas. Quanto à banda, a documentação da Runpod informa que não há taxas de entrada ou saída de dados, enquanto a Vast.ai cobra por byte a um preço próprio do host, exibido no cartão de oferta. A Vast.ai cobra o armazenamento enquanto a instância existir, mesmo parada; a Runpod cobra o disco de volume parado a US$ 0,20/GB-mês.',
          },
          {
            q: 'Posso perder minha GPU ao parar uma instância?',
            a: 'Os dois provedores dizem que sim. Segundo <a href="https://docs.runpod.io/pods/troubleshooting/zero-gpus" class="text-primary hover:underline">a documentação da Runpod</a>, um pod parado pode reiniciar sem GPU se outro usuário alugou a GPU; segundo <a href="https://docs.vast.ai/guides/instances/manage-instances" class="text-primary hover:underline">a da Vast.ai</a>, a GPU de uma instância parada pode ser reatribuída e jobs de alta prioridade podem bloquear a retomada. Salve os checkpoints fora da instância.',
          },
          {
            q: 'Devo alugar uma H100 para um modelo 70B?',
            a: 'Não automaticamente. O arquivo Q4_K_M tem cerca de 42,5 GB e cabe em placas de 48 GB e 80 GB. Saber se uma H100 (SXM US$ 4,39/h na Runpod) reduz o custo por token depende dos seus tokens por segundo medidos; calcule como mostrado acima.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Leituras relacionadas',
        items: [
          '[Quanto custa uma GPU na nuvem por hora?](/pt/prompt-bites/cloud-gpu-cost-per-hour) — calcule quanto sua carga 70B vai custar de fato',
          '[Formas mais baratas de rodar um modelo 70B localmente](/pt/prompt-bites/cheapest-way-to-run-70b-model-locally) — preço versus velocidade, mais as horas de aluguel que igualam cada preço de compra',
          '[Guia de compra de GPU para LLMs locais 2026](/pt/power-local-llm/best-gpu-buying-guide-local-llm-2026) — contexto para decidir entre comprar e alugar',
          '[Melhores provedores de GPU na nuvem](/pt/power-local-llm/best-cloud-gpu-providers) — [Review da Runpod](/pt/power-local-llm/runpod-review) — [Review da Vast.ai](/pt/power-local-llm/vast-ai-review)',
          '[Review da Clore.ai](/pt/power-local-llm/clore-ai-review) — uma terceira opção de marketplace',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/runpod-vs-vastai-pricing-overview-hero-es.webp',
    title: 'Runpod vs Vast.ai: precios comparados y cuál elegir',
    seoTitle: 'Runpod vs Vast.ai: precios comparados, cuál elegir',
    metaDescription: 'Runpod vs Vast.ai: tarifas GPU de Runpod, ofertas de hosts de Vast.ai, más facturación, almacenamiento y transferencia. Páginas leídas 2026-12-23.',
    twitterDescription: 'Runpod vs Vast.ai: tarifas GPU por segundo publicadas, ofertas de hosts, niveles interrumpibles, almacenamiento y transferencia. Páginas leídas 2026-12-23.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    last_full_refresh: '2026-12-23',
    next_seo_review_due: '2027-04-01',
    last_seo_review: '2026-12-23',
    current_models_mentioned: [],
    current_hardware_mentioned: ['RTX 3090', 'RTX 4090', 'RTX 5090', 'RTX A6000', 'L40S', 'A100', 'H100'],
    educationalLevel: 'Intermediate',
    audience: 'Desarrolladores que eligen entre Runpod y Vast.ai para alquilar GPU',
    affiliateDisclosure: true,
    parentArticle: '/power-local-llm/best-gpu-buying-guide-local-llm-2026',
    siblingBites: ['cloud-gpu-cost-per-hour', 'cheapest-way-to-run-70b-model-locally'],
    is_living_page: false,
    readTime: '6 min de lectura',
    leadAnswerBlock:
      'Runpod publica tarifas horarias fijas por GPU; Vast.ai lista ofertas de hosts y un nivel interrumpible que Runpod dice no vender. Ambos facturan por segundo. Lo más barato depende de la GPU y de las ofertas del momento. Páginas leídas el 23 de diciembre de 2026.',
    toc: [
      { label: 'Respuesta rápida', anchor: '#best-pick' },
      { label: 'Runpod vs Vast.ai de un vistazo', anchor: '#comparison' },
      { label: 'Tarifas de GPU por proveedor', anchor: '#price-reference' },
      { label: 'No compares solo el $/hora', anchor: '#cost-per-output' },
      { label: 'Para modelos 70B', anchor: '#70b-models' },
      { label: 'Cómo se elaboró esta página', anchor: '#methodology' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Lecturas relacionadas', anchor: '#related' },
    ],
    intro:
      'Runpod y Vast.ai alquilan GPU facturadas por segundo, pero con modelos distintos. La página de precios de Runpod indica una tarifa fija por GPU. Vast.ai es un mercado donde los hosts ofrecen máquinas y fijan sus precios, con opciones bajo demanda, interrumpibles y reservadas. Esta página recoge lo que cada proveedor indica sobre precios, facturación, almacenamiento y transferencia de datos, según sus propias páginas leídas el 23 de diciembre de 2026. PromptQuorum no alquiló ni midió ninguno de los dos servicios.',
    snippetBlocks: [
      { type: 'one-sentence', text: 'Runpod publica tarifas GPU fijas por segundo (RTX 4090: 0,89 $/h, leído el 23 de diciembre de 2026), mientras que los precios de Vast.ai proceden de ofertas de hosts, con un nivel interrumpible por pujas.' },
      { type: 'plain-terms', text: 'Runpod se parece a una lista de precios y Vast.ai a un mercado: una tarifa por GPU por un lado, muchas ofertas de hosts por otro. Compara también almacenamiento, transferencia e interrupciones, con las páginas de los proveedores.' },
    ],
    quickAnswerTop: {
      es: {
        question: 'Runpod vs Vast.ai: ¿en qué se diferencian sus precios y su facturación?',
        answer: 'Runpod indica tarifas fijas por segundo (RTX 4090: 0,89 $/h, leído el 23 de diciembre de 2026) y ningún nivel interrumpible. Los precios de Vast.ai proceden de ofertas de hosts y dependen del anuncio del momento; su nivel interrumpible funciona por pujas y puede detenerse.',
        bullets: [
          'Runpod: tarifa pública por GPU, sin nivel spot según su FAQ de precios, sin cargos de transferencia según su documentación.',
          'Vast.ai: ofertas de hosts bajo demanda, interrumpibles y reservadas; la transferencia de datos se factura por byte a un precio propio de cada host.',
          'Las tarifas cambian en ambos sitios. Consulta las páginas de los proveedores antes de alquilar; esta página fecha cada cifra.',
        ],
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'La página de precios de Runpod indica tarifas fijas por segundo para cada GPU (RTX 4090: 0,89 $/h, leído el 23 de diciembre de 2026); los precios de Vast.ai proceden de ofertas de hosts.',
          'Según su FAQ de precios, Runpod no vende instancias spot ni preemptibles; el nivel interrumpible de Vast.ai funciona por pujas y una puja más alta puede detenerlo.',
          'Compara el coste total, no solo el $/h: la documentación de Runpod no menciona cargos de transferencia, Vast.ai factura el ancho de banda por byte según el host, y el almacenamiento se factura aunque la instancia esté detenida.',
          'Un archivo Llama 3.3 70B Q4_K_M pesa unos 42,5 GB, más de lo que cabe en una tarjeta de 24 GB; en Runpod la RTX A6000 48GB cuesta 0,69 $/h y la A100 PCIe 80GB 2,09 $/h.',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Respuesta rápida',
        content: [
          '<strong>Runpod y Vast.ai se diferencian menos en la facturación que en cómo se fijan los precios: ambos facturan por segundo.</strong> Runpod publica una tarifa por GPU; Vast.ai muestra ofertas de hosts en vivo, así que una misma GPU puede tener muchos precios.',
        ],
        items: [
          'Runpod: tarifas públicas en su página de precios, sin nivel interrumpible, sin cargos de transferencia (documentación de Runpod).',
          'Vast.ai: ofertas de hosts bajo demanda, interrumpibles y reservadas, con transferencia facturada por byte (documentación de Vast.ai).',
          'Cuál sale más barato depende de la GPU, de las ofertas de Vast.ai del momento y de lo que dure el trabajo: compara ambos antes de alquilar.',
        ],
        affiliateLinks: [
          { url: 'https://www.runpod.io', productName: 'Runpod', productCategory: 'cloud-gpu', label: 'Ver precios de GPU de Runpod' },
          { url: 'https://www.vast.ai', productName: 'Vast.ai', productCategory: 'cloud-gpu', label: 'Ver precios de GPU de Vast.ai' },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Runpod vs Vast.ai de un vistazo',
        content: [
          'Cada fila indica lo que el proveedor publica en sus propias páginas ([precios de Runpod](https://www.runpod.io/pricing) y [documentación de Runpod](https://docs.runpod.io/pods/pricing); [precios de Vast.ai](https://vast.ai/pricing) y [documentación de Vast.ai](https://docs.vast.ai)), leídas el 23 de diciembre de 2026. PromptQuorum no alquiló ni probó ninguno de los dos servicios.',
          'Para análisis de cada proveedor, lee la <a href="/es/power-local-llm/runpod-review" class="text-primary hover:underline">reseña de Runpod</a> y la <a href="/es/power-local-llm/vast-ai-review" class="text-primary hover:underline">reseña de Vast.ai</a>, o la visión general: <a href="/es/power-local-llm/best-cloud-gpu-providers" class="text-primary hover:underline">los mejores proveedores de GPU en la nube</a>. Una tercera opción de mercado se trata en la <a href="/es/power-local-llm/clore-ai-review" class="text-primary hover:underline">reseña de Clore.ai</a>.',
        ],
        columns: ['Tema', '[Runpod](https://www.runpod.io/pricing)', '[Vast.ai](https://vast.ai/pricing)'],
        rows: [
          { 'Tema': 'Modelo de precios', 'Runpod': 'Tarifa fija por GPU', 'Vast.ai': 'Ofertas de hosts, precios en vivo' },
          { 'Tema': 'Unidad de facturación', 'Runpod': 'Por segundo', 'Vast.ai': 'Por segundo, sin redondeo' },
          { 'Tema': 'Nivel interrumpible', 'Runpod': 'Ninguno (FAQ de precios)', 'Vast.ai': 'Sí, por pujas, puede detenerse' },
          { 'Tema': 'Transferencia de datos', 'Runpod': 'Sin cargos de entrada/salida', 'Vast.ai': 'Por byte, según el host' },
          { 'Tema': 'Almacenamiento detenido', 'Runpod': 'Disco de volumen 0,20 $/GB-mes', 'Vast.ai': 'Se factura mientras exista la instancia' },
          { 'Tema': 'Mínimo para empezar', 'Runpod': '1 hora de crédito', 'Vast.ai': 'Depósito mínimo de 5 $' },
          { 'Tema': 'Oferta de GPU', 'Runpod': 'GPU listadas, 30+ regiones', 'Vast.ai': '68+ tipos de GPU, 40+ centros de datos' },
          { 'Tema': 'Fiabilidad', 'Runpod': 'Secure Cloud: [centros T3/T4](https://docs.runpod.io/pods/overview)', 'Vast.ai': 'Reliability Score por oferta' },
        ],
      },
      priceRef: {
        id: 'price-reference',
        title: 'Tarifas de GPU por proveedor',
        content: [
          'Las tarifas por hora de Runpod proceden de su [página de precios](https://www.runpod.io/pricing) (página fechada el 15 de diciembre de 2026, leída el 23 de diciembre de 2026). La página de precios de Vast.ai no muestra tarifas fijas por GPU: sus precios son ofertas de hosts en vivo, que no se pudieron leer. Su [página de CLI](https://vast.ai/developers/cli) anuncia GPU «desde 0,14 $/h (spot) y 0,50 $/h (bajo demanda)», un mínimo que no está ligado a una GPU concreta.',
          'Muestra de un tercero: [aliteq](https://aliteq.com/vast-ai-review) publica precios Vast.ai bajo demanda típicos a partir de un feed horario (18 de diciembre de 2026, leído el 23 de diciembre de 2026). Aliteq gestiona una página de referidos de Vast.ai y PromptQuorum no verificó sus cifras. Las fuentes y las fechas difieren, así que las columnas no son una comparación en igualdad de condiciones.',
          'Aliteq indica para la RTX 4090 interrumpible una mediana de 0,39 $/h frente a 0,45 $/h bajo demanda, así que el ahorro no siempre es grande.',
        ],
        columns: ['GPU', 'Tarifa de Runpod', 'Vast.ai típico (aliteq)'],
        rows: [
          { 'GPU': 'RTX 3090', 'Tarifa de Runpod': '0,50 $/h', 'Vast.ai típico (aliteq)': '0,22 $/h' },
          { 'GPU': 'RTX 4090', 'Tarifa de Runpod': '0,89 $/h', 'Vast.ai típico (aliteq)': '0,45 $/h' },
          { 'GPU': 'RTX 5090', 'Tarifa de Runpod': '1,39 $/h', 'Vast.ai típico (aliteq)': '0,64 $/h' },
          { 'GPU': 'RTX A6000 48GB', 'Tarifa de Runpod': '0,69 $/h', 'Vast.ai típico (aliteq)': '0,49 $/h' },
          { 'GPU': 'L40S', 'Tarifa de Runpod': '1,09 $/h', 'Vast.ai típico (aliteq)': '0,63 $/h' },
          { 'GPU': 'A100 SXM 80GB', 'Tarifa de Runpod': '2,19 $/h', 'Vast.ai típico (aliteq)': '1,14 $/h' },
          { 'GPU': 'H100 SXM', 'Tarifa de Runpod': '4,39 $/h', 'Vast.ai típico (aliteq)': '3,34 $/h' },
        ],
      },
      runpodDetail: {
        id: 'runpod-detail',
        title: 'Runpod: lo que indican sus páginas',
        content: [
          'La página de precios de Runpod muestra pods bajo demanda facturados por segundo y sin compromiso. Su [documentación de precios de pods](https://docs.runpod.io/pods/pricing) indica que no hay cargos por entrada ni salida de datos y que hace falta al menos una hora de crédito para la configuración elegida para desplegar un pod bajo demanda. Su FAQ de precios dice que Runpod no vende instancias spot ni preemptibles.',
          'El almacenamiento también se factura: disco del contenedor 0,10 $/GB-mes (no se cobra detenido), disco de volumen 0,10 $/GB-mes en marcha y 0,20 $/GB-mes detenido, volumen de red 0,09 $/GB-mes. Con saldo de 0 $ los pods se detienen, y los que no tienen volumen de red se terminan y sus datos no se pueden recuperar, según la misma documentación. La [documentación de mantenimiento](https://docs.runpod.io/pods/maintenance-and-outages) de Runpod indica que pueden producirse caídas y mantenimientos y que el almacenamiento del contenedor se pierde cuando un pod se detiene, se interrumpe o se termina.',
        ],
        affiliateLinks: [
          { url: 'https://www.runpod.io', productName: 'Runpod', productCategory: 'cloud-gpu', label: 'Ver precios de GPU actuales de Runpod' },
        ],
      },
      vastaiDetail: {
        id: 'vastai-detail',
        title: 'Vast.ai: lo que indican sus páginas',
        content: [
          'Vast.ai es un mercado: los hosts listan máquinas, y cada tarjeta de oferta muestra el precio, una duración máxima y un Reliability Score («una medida del tiempo de actividad y la salud históricos de la máquina»; todas las máquinas empiezan en el 60 %). Según la [documentación de Vast.ai](https://docs.vast.ai/guides/reference/faq/rental-types), la oferta bajo demanda tiene un precio fijo establecido por el host y no se puede interrumpir; en interrumpible fijas una puja y pujas más altas pueden detener tu instancia; la reservada ofrece hasta un 50 % de descuento a 1, 3 o 6 meses.',
          'Costes más allá de la GPU: el almacenamiento se factura mientras la instancia exista, incluso detenida; elimínala para dejar de pagarlo. El ancho de banda se factura por byte y varía según el host; el precio de la tarjeta de oferta incluye el coste horario del almacenamiento. El [depósito mínimo](https://docs.vast.ai/documentation/get-started/quickstart) es de 5 $. La FAQ de seguridad de Vast.ai indica que algunos hosts individuales pueden tener medidas de seguridad menos formales que su nivel Secure Cloud; consulta la [reseña de Vast.ai](/es/power-local-llm/vast-ai-review).',
        ],
        affiliateLinks: [
          { url: 'https://www.vast.ai', productName: 'Vast.ai', productCategory: 'cloud-gpu', label: 'Encontrar GPU en Vast.ai' },
        ],
      },
      costPerOutput: {
        id: 'cost-per-output',
        title: 'No compares solo el $/hora',
        content: [
          'Una tarifa por hora más baja no implica un coste menor si la máquina es más lenta o el trabajo mueve archivos grandes. Coste por millón de tokens generados = precio por hora ÷ (tokens por segundo × 3600) × 1 millón.',
          'Cálculo con velocidades supuestas, no una medición: a 0,89 $/h (tarifa de Runpod para la RTX 4090) y 30 tokens por segundo supuestos, el resultado es de unos 8,24 $ por millón de tokens; a 60 tokens por segundo supuestos, de unos 4,12 $. Sustituye la velocidad supuesta por tu propia medición.',
          'Después suma las partidas ajenas a la tarifa de GPU: tiempo de almacenamiento persistente y transferencia de datos, que la documentación de Runpod indica como gratuita y que Vast.ai factura por byte a un precio propio del host.',
        ],
      },
      seventyB: {
        id: '70b-models',
        title: 'Para modelos 70B',
        content: [
          'Un archivo GGUF de Llama 3.3 70B Q4_K_M pesa 42,5 GB ([bartowski en Hugging Face](https://huggingface.co/bartowski/Llama-3.3-70B-Instruct-GGUF), leído el 23 de diciembre de 2026). Eso es antes de la caché de contexto y supera cualquier tarjeta de 24 GB, así que el siguiente tamaño que mirar es una tarjeta de 48 GB u 80 GB, o varias GPU.',
          'Tarifas de Runpod para esos tamaños, leídas el 23 de diciembre de 2026: RTX A6000 48GB 0,69 $/h, A100 PCIe 80GB 2,09 $/h, H100 SXM 4,39 $/h. En una sesión de 8 horas son 5,52 $, 16,72 $ y 35,12 $ (cálculo a partir de las tarifas). Que una tarjeta más rápida reduzca el coste por token depende de tu velocidad medida, como muestra la sección anterior.',
          'Para comprar o alquilar, consulta [Formas más baratas de ejecutar un modelo 70B en local](/es/prompt-bites/cheapest-way-to-run-70b-model-locally).',
        ],
      },
      jobDuration: {
        id: 'job-duration',
        title: '¿Trabajo corto o 24/7?',
        items: [
          'Prueba corta: Vast.ai indica que no hay mínimo de horas ni redondeo y Runpod factura por segundo; la barrera de entrada es 1 hora de crédito en Runpod o un depósito de 5 $ en Vast.ai.',
          'Trabajo que no debe detenerse: la oferta bajo demanda de Vast.ai no se puede interrumpir según su documentación, pero las ofertas muestran una duración máxima; la documentación de Runpod recomienda volúmenes de red y puntos de control porque puede haber caídas.',
          'Procesos por lotes interrumpibles: solo si el trabajo guarda puntos de control; según Vast.ai, las instancias interrumpibles se detienen y pueden esperar mucho para reanudarse.',
          'Servidor permanente: un mes tiene unas 730 horas, así que 0,89 $/h son unos 650 $ al mes en 24/7 (cálculo); compáralo con el precio de un servidor mensual antes de alquilar por horas.',
        ],
      },
      methodology: {
        id: 'methodology',
        title: 'Cómo se elaboró esta página',
        content: '**PromptQuorum no alquiló ni midió ninguno de los dos servicios.** Esta página se basa en páginas y documentación de los proveedores leídas el 23 de diciembre de 2026.',
        items: [
          '**Indicado por los proveedores:** tarifas de Runpod, facturación, almacenamiento, ausencia de nivel spot y notas de mantenimiento ([runpod.io](https://www.runpod.io/pricing), [docs.runpod.io](https://docs.runpod.io/pods/pricing)); facturación de Vast.ai, tipos de instancia, campos de la tarjeta de oferta, almacenamiento, ancho de banda y depósito mínimo ([vast.ai](https://vast.ai/pricing), [docs.vast.ai](https://docs.vast.ai)).',
          '**No verificado:** las tarifas de Vast.ai por GPU en vivo (no legibles en su página de precios) y la disponibilidad y velocidad de ambos servicios.',
          '**Terceros:** la muestra de precios de aliteq y el tamaño de archivo de Hugging Face se citan tal como se publican; PromptQuorum no los midió.',
          '**Cálculo:** las cifras por token y por sesión son cálculos a partir de tarifas indicadas y velocidades supuestas.',
          '**Los precios cambian:** ambos proveedores modifican sus tarifas; consulta sus páginas antes de alquilar.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respuestas rápidas sobre Runpod y Vast.ai',
        faqs: [
          {
            q: '¿Qué es Runpod?',
            a: 'Runpod es una nube de GPU que alquila pods bajo demanda facturados por segundo (página de precios de Runpod, leída el 23 de diciembre de 2026). También ofrece endpoints Serverless con tarifas aparte, por ejemplo 2,99 $/h para una A100 80GB en su página de precios.',
          },
          {
            q: '¿Qué es Vast.ai?',
            a: 'Vast.ai es un mercado de GPU donde hosts y centros de datos listan máquinas y los inquilinos pagan por segundo. Las ofertas son bajo demanda, interrumpibles o reservadas (página de precios y documentación de Vast.ai, leídas el 23 de diciembre de 2026).',
          },
          {
            q: '¿Es Vast.ai más barato que Runpod?',
            a: 'No siempre. Runpod indica tarifas fijas; los precios de Vast.ai varían según el host y el momento. Una muestra de un tercero (aliteq, 18 de diciembre de 2026) da precios Vast.ai bajo demanda típicos inferiores a la lista de Runpod para las GPU de la tabla anterior, pero las fuentes difieren y PromptQuorum no la verificó. Compara ofertas en vivo.',
          },
          {
            q: '¿Tiene Runpod instancias spot o interrumpibles?',
            a: 'Según la FAQ de precios de Runpod, no: vende pods bajo demanda facturados por segundo, y los recursos bajo demanda no pueden ser desplazados por otro cliente mientras el pod funciona. El nivel interrumpible de Vast.ai funciona por pujas, así que pujas más altas pueden detener tu instancia.',
          },
          {
            q: '¿Qué significa interrumpible en Vast.ai?',
            a: 'Según <a href="https://docs.vast.ai/guides/reference/faq/rental-types" class="text-primary hover:underline">docs.vast.ai</a>, fijas una puja y tu instancia puede ser detenida por pujas más altas. Los procesos en ejecución se terminan y la instancia puede esperar mucho para reanudarse, por lo que la documentación aconseja usar puntos de control. La <a href="https://vast.ai/pricing" class="text-primary hover:underline">página de precios</a> de Vast.ai describe lo interrumpible como «50%+ cheaper» que bajo demanda, y su documentación de tipos de alquiler dice «Saves 50-80%»; ninguna menciona una GPU concreta.',
          },
          {
            q: '¿Estas plataformas cobran almacenamiento y ancho de banda?',
            a: 'El almacenamiento, sí, ambas. En cuanto al ancho de banda, la documentación de Runpod indica que no hay cargos de entrada ni salida de datos, mientras que Vast.ai lo factura por byte a un precio propio del host que aparece en la tarjeta de oferta. Vast.ai factura el almacenamiento mientras exista la instancia, aunque esté detenida; Runpod factura el disco de volumen detenido a 0,20 $/GB-mes.',
          },
          {
            q: '¿Puedo perder mi GPU al detener una instancia?',
            a: 'Ambos proveedores lo indican. Según <a href="https://docs.runpod.io/pods/troubleshooting/zero-gpus" class="text-primary hover:underline">la documentación de Runpod</a>, un pod detenido puede reiniciarse sin GPU si otro usuario alquiló la GPU; según <a href="https://docs.vast.ai/guides/instances/manage-instances" class="text-primary hover:underline">la de Vast.ai</a>, la GPU de una instancia detenida puede reasignarse y los trabajos de alta prioridad pueden bloquear el reinicio. Guarda los puntos de control fuera de la instancia.',
          },
          {
            q: '¿Debo alquilar una H100 para un modelo 70B?',
            a: 'No automáticamente. El archivo Q4_K_M pesa unos 42,5 GB y cabe en tarjetas de 48 GB y 80 GB. Que una H100 (SXM 4,39 $/h en Runpod) reduzca el coste por token depende de tus tokens por segundo medidos; calcúlalo como se muestra arriba.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Lecturas relacionadas',
        items: [
          '[¿Cuánto cuesta una GPU en la nube por hora?](/es/prompt-bites/cloud-gpu-cost-per-hour) — calcula lo que costará realmente tu carga 70B',
          '[Formas más baratas de ejecutar un modelo 70B en local](/es/prompt-bites/cheapest-way-to-run-70b-model-locally) — precio frente a velocidad, más las horas de alquiler que igualan cada precio de compra',
          '[Guía de compra de GPU para LLM locales 2026](/es/power-local-llm/best-gpu-buying-guide-local-llm-2026) — contexto para decidir entre comprar y alquilar',
          '[Los mejores proveedores de GPU en la nube](/es/power-local-llm/best-cloud-gpu-providers) — [Reseña de Runpod](/es/power-local-llm/runpod-review) — [Reseña de Vast.ai](/es/power-local-llm/vast-ai-review)',
          '[Reseña de Clore.ai](/es/power-local-llm/clore-ai-review) — una tercera opción de mercado',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/runpod-vs-vastai-pricing-overview-hero-ar.webp',
    title: '⁨Runpod⁩ مقابل ⁨Vast.ai⁩: مقارنة الأسعار وأيهما تختار',
    seoTitle: '⁨Runpod⁩ مقابل ⁨Vast.ai⁩: مقارنة الأسعار والاختيار',
    metaDescription: 'مقارنة أسعار Runpod وVast.ai: أسعار GPU المنشورة وعروض المضيفين والفوترة والتخزين ونقل البيانات. صفحات المزوّدين قُرئت في 2026-12-23.',
    twitterDescription: 'Runpod مقابل Vast.ai: أسعار GPU المنشورة بالثانية وعروض المضيفين والمستوى القابل للمقاطعة والتخزين ونقل البيانات. صفحات المزوّدين قُرئت في 2026-12-23.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    last_full_refresh: '2026-12-23',
    next_seo_review_due: '2027-04-01',
    last_seo_review: '2026-12-23',
    current_models_mentioned: [],
    current_hardware_mentioned: ['RTX 3090', 'RTX 4090', 'RTX 5090', 'RTX A6000', 'L40S', 'A100', 'H100'],
    educationalLevel: 'Intermediate',
    audience: 'المطورون الذين يختارون بين Runpod وVast.ai لاستئجار GPU',
    affiliateDisclosure: true,
    parentArticle: '/power-local-llm/best-gpu-buying-guide-local-llm-2026',
    siblingBites: ['cloud-gpu-cost-per-hour', 'cheapest-way-to-run-70b-model-locally'],
    is_living_page: false,
    readTime: 'قراءة 6 دقائق',
    leadAnswerBlock:
      'تنشر Runpod أسعارًا ثابتة بالساعة لكل GPU، بينما تعرض Vast.ai عروضًا يحددها المضيفون ومستوى قابلًا للمقاطعة تقول Runpod إنها لا تبيعه. كلتاهما تفوتر بالثانية. يعتمد الأرخص على الـGPU والعروض الحالية، فقارن بينهما. صفحات المزوّدين قُرئت في 23 ديسمبر 2026.',
    toc: [
      { label: 'إجابة سريعة', anchor: '#best-pick' },
      { label: 'Runpod مقابل Vast.ai في لمحة', anchor: '#comparison' },
      { label: 'أسعار GPU لكل مزوّد', anchor: '#price-reference' },
      { label: 'لا تقارن بالسعر في الساعة فقط', anchor: '#cost-per-output' },
      { label: 'لنماذج 70B', anchor: '#70b-models' },
      { label: 'كيف أُعدّت هذه الصفحة', anchor: '#methodology' },
      { label: 'الأسئلة الشائعة', anchor: '#faq' },
      { label: 'قراءات ذات صلة', anchor: '#related' },
    ],
    intro:
      'تؤجّر Runpod وVast.ai وحدات GPU بفوترة بالثانية، لكن بنموذجين مختلفين. تعرض صفحة أسعار Runpod سعرًا ثابتًا لكل GPU. أما Vast.ai فهي سوق يعرض فيه المضيفون أجهزتهم ويحددون أسعارها، مع خيارات عند الطلب وقابلة للمقاطعة ومحجوزة. تعرض هذه الصفحة ما يذكره كل مزوّد عن الأسعار والفوترة والتخزين ونقل البيانات، وفق صفحاته قُرئت في 23 ديسمبر 2026. لم تستأجر PromptQuorum أيًّا من الخدمتين ولم تقِس أداءهما.',
    snippetBlocks: [
      { type: 'one-sentence', text: 'تنشر Runpod أسعار GPU ثابتة بالثانية (RTX 4090: $0.89/ساعة، قُرئ في 23 ديسمبر 2026)، بينما تأتي أسعار Vast.ai من عروض المضيفين، ومنها مستوى قابل للمقاطعة بالمزايدة.' },
      { type: 'plain-terms', text: 'تشبه Runpod قائمة أسعار وVast.ai سوقًا: سعر واحد لكل GPU في جهة، وعروض مضيفين كثيرة في الأخرى. قارن إلى جانب سعر الساعة التخزين ونقل البيانات والمقاطعات، من صفحات المزوّدين نفسها.' },
    ],
    quickAnswerTop: {
      ar: {
        question: 'Runpod مقابل Vast.ai: كيف تختلف الأسعار والفوترة؟',
        answer: 'تذكر Runpod أسعارًا ثابتة بالثانية (RTX 4090: $0.89/ساعة، قُرئ في 23 ديسمبر 2026) ولا تقدّم مستوى قابلًا للمقاطعة. أما أسعار Vast.ai فتأتي من عروض المضيفين وتعتمد على العرض الحالي؛ ومستواها القابل للمقاطعة يعمل بالمزايدة وقد يُوقَف.',
        bullets: [
          'Runpod: سعر منشور لكل GPU، ولا مستوى spot وفق الأسئلة الشائعة في صفحة الأسعار، ولا رسوم لنقل البيانات وفق الوثائق.',
          'Vast.ai: عروض مضيفين عند الطلب وقابلة للمقاطعة ومحجوزة؛ ويُفوتَر نقل البيانات بالبايت بسعر يخص كل مضيف.',
          'تتغير الأسعار في الموقعين. راجع صفحات المزوّدين قبل الاستئجار؛ وتؤرّخ هذه الصفحة كل رقم.',
        ],
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'تعرض صفحة أسعار Runpod أسعارًا ثابتة بالثانية لكل GPU (RTX 4090: $0.89/ساعة، قُرئ في 23 ديسمبر 2026)؛ وتأتي أسعار Vast.ai من عروض المضيفين.',
          'تقول Runpod في الأسئلة الشائعة بصفحة الأسعار إنها لا تبيع نسخ spot أو preemptible؛ ومستوى Vast.ai القابل للمقاطعة يعمل بالمزايدة وقد توقفه مزايدة أعلى.',
          'قارن التكلفة الإجمالية لا $/ساعة فقط: لا تذكر وثائق Runpod رسومًا لنقل البيانات، وتفوتر Vast.ai عرض النطاق بالبايت بسعر يخص المضيف، ويُفوتَر التخزين حتى عند إيقاف النسخة.',
          'ملف Llama 3.3 70B بصيغة Q4_K_M يبلغ نحو 42.5 GB، أي أكثر مما تتسع له بطاقة 24 GB؛ وفي Runpod تبلغ RTX A6000 48GB قيمة $0.69/ساعة وA100 PCIe 80GB قيمة $2.09/ساعة.',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'إجابة سريعة',
        content: [
          '<strong>يختلف Runpod وVast.ai في طريقة تحديد الأسعار أكثر من اختلافهما في الفوترة: كلاهما يفوتر بالثانية.</strong> تنشر Runpod سعرًا لكل GPU، وتعرض Vast.ai عروض المضيفين الحية، فقد يكون للـGPU نفسه أسعار كثيرة.',
        ],
        items: [
          'Runpod: أسعار منشورة في صفحة الأسعار، ولا مستوى قابل للمقاطعة، ولا رسوم نقل بيانات (وثائق Runpod).',
          'Vast.ai: عروض مضيفين عند الطلب وقابلة للمقاطعة ومحجوزة، ونقل البيانات يُفوتَر بالبايت (وثائق Vast.ai).',
          'يعتمد الأرخص على الـGPU وعروض Vast.ai الحالية ومدة المهمة، فقارن بينهما قبل الاستئجار.',
        ],
        affiliateLinks: [
          { url: 'https://www.runpod.io', productName: 'Runpod', productCategory: 'cloud-gpu', label: 'اطّلع على أسعار GPU في Runpod' },
          { url: 'https://www.vast.ai', productName: 'Vast.ai', productCategory: 'cloud-gpu', label: 'اطّلع على أسعار GPU في Vast.ai' },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Runpod مقابل Vast.ai في لمحة',
        content: [
          'يذكر كل صف ما ينشره المزوّد في صفحاته ([أسعار Runpod](https://www.runpod.io/pricing) و[وثائق Runpod](https://docs.runpod.io/pods/pricing)؛ [أسعار Vast.ai](https://vast.ai/pricing) و[وثائق Vast.ai](https://docs.vast.ai))، قُرئت في 23 ديسمبر 2026. لم تستأجر PromptQuorum أيًّا من الخدمتين ولم تختبرهما.',
          'لقراءة تقييم كل مزوّد، راجع <a href="/ar/power-local-llm/runpod-review" class="text-primary hover:underline">مراجعة Runpod</a> و<a href="/ar/power-local-llm/vast-ai-review" class="text-primary hover:underline">مراجعة Vast.ai</a>، أو النظرة العامة: <a href="/ar/power-local-llm/best-cloud-gpu-providers" class="text-primary hover:underline">أفضل مزوّدي GPU السحابيين</a>. وتُغطّى سوق ثالثة في <a href="/ar/power-local-llm/clore-ai-review" class="text-primary hover:underline">مراجعة Clore.ai</a>.',
        ],
        columns: ['البند', '[Runpod](https://www.runpod.io/pricing)', '[Vast.ai](https://vast.ai/pricing)'],
        rows: [
          { 'البند': 'نموذج التسعير', 'Runpod': 'سعر ثابت لكل GPU', 'Vast.ai': 'عروض مضيفين بأسعار حية' },
          { 'البند': 'وحدة الفوترة', 'Runpod': 'بالثانية', 'Vast.ai': 'بالثانية، دون تقريب للأعلى' },
          { 'البند': 'المستوى القابل للمقاطعة', 'Runpod': 'لا يوجد (أسئلة الأسعار)', 'Vast.ai': 'نعم، بالمزايدة، وقد يتوقف' },
          { 'البند': 'نقل البيانات', 'Runpod': 'لا رسوم دخول أو خروج', 'Vast.ai': 'بالبايت، ويختلف حسب المضيف' },
          { 'البند': 'التخزين أثناء الإيقاف', 'Runpod': 'قرص حجم $0.20/GB-شهر', 'Vast.ai': 'يُفوتَر ما دامت النسخة موجودة' },
          { 'البند': 'الحد الأدنى للبدء', 'Runpod': 'رصيد ساعة واحدة', 'Vast.ai': 'إيداع أدنى $5' },
          { 'البند': 'نطاق GPU', 'Runpod': 'GPU مدرجة، 30+ منطقة', 'Vast.ai': '68+ نوع GPU، 40+ مركز بيانات' },
          { 'البند': 'معلومات الموثوقية', 'Runpod': 'Secure Cloud: [مراكز T3/T4](https://docs.runpod.io/pods/overview)', 'Vast.ai': 'Reliability Score لكل عرض' },
        ],
      },
      priceRef: {
        id: 'price-reference',
        title: 'أسعار GPU لكل مزوّد',
        content: [
          'أسعار Runpod بالساعة مأخوذة من [صفحة الأسعار](https://www.runpod.io/pricing) (تاريخ الصفحة 15 ديسمبر 2026، قُرئت في 23 ديسمبر 2026). لا تعرض صفحة أسعار Vast.ai أسعارًا ثابتة لكل GPU: أسعارها عروض مضيفين حية لم يمكن قراءتها. وتعلن [صفحة CLI](https://vast.ai/developers/cli) عن GPU «ابتداءً من $0.14/ساعة (spot) و$0.50/ساعة (عند الطلب)»، وهو حد أدنى غير مرتبط بـGPU محدد.',
          'لقطة من طرف ثالث: تنشر [aliteq](https://aliteq.com/vast-ai-review) أسعار Vast.ai النموذجية عند الطلب من تغذية كل ساعة (18 ديسمبر 2026، قُرئت في 23 ديسمبر 2026). تدير aliteq صفحة إحالة لـVast.ai ولم تتحقق PromptQuorum من أرقامها. تختلف المصادر والتواريخ، لذا لا يمثل العمودان مقارنة على أساس واحد.',
          'تذكر aliteq وسيطًا قدره $0.39/ساعة لـRTX 4090 القابلة للمقاطعة مقابل $0.45/ساعة عند الطلب، فالتوفير لا يكون كبيرًا دائمًا.',
        ],
        columns: ['GPU', 'سعر Runpod المنشور', 'Vast.ai النموذجي (aliteq)'],
        rows: [
          { 'GPU': 'RTX 3090', 'سعر Runpod المنشور': '$0.50/ساعة', 'Vast.ai النموذجي (aliteq)': '$0.22/ساعة' },
          { 'GPU': 'RTX 4090', 'سعر Runpod المنشور': '$0.89/ساعة', 'Vast.ai النموذجي (aliteq)': '$0.45/ساعة' },
          { 'GPU': 'RTX 5090', 'سعر Runpod المنشور': '$1.39/ساعة', 'Vast.ai النموذجي (aliteq)': '$0.64/ساعة' },
          { 'GPU': 'RTX A6000 48GB', 'سعر Runpod المنشور': '$0.69/ساعة', 'Vast.ai النموذجي (aliteq)': '$0.49/ساعة' },
          { 'GPU': 'L40S', 'سعر Runpod المنشور': '$1.09/ساعة', 'Vast.ai النموذجي (aliteq)': '$0.63/ساعة' },
          { 'GPU': 'A100 SXM 80GB', 'سعر Runpod المنشور': '$2.19/ساعة', 'Vast.ai النموذجي (aliteq)': '$1.14/ساعة' },
          { 'GPU': 'H100 SXM', 'سعر Runpod المنشور': '$4.39/ساعة', 'Vast.ai النموذجي (aliteq)': '$3.34/ساعة' },
        ],
      },
      runpodDetail: {
        id: 'runpod-detail',
        title: 'Runpod: ما تذكره صفحاتها',
        content: [
          'تعرض صفحة أسعار Runpod حاويات Pod عند الطلب تُفوتَر بالثانية دون التزام. وتذكر [وثائق أسعار Pod](https://docs.runpod.io/pods/pricing) أنه لا رسوم على دخول البيانات أو خروجها، وأن نشر Pod عند الطلب يتطلب رصيدًا لا يقل عن ساعة واحدة للإعداد المختار. وتقول الأسئلة الشائعة في صفحة الأسعار إن Runpod لا تبيع نسخ spot أو preemptible.',
          'يُفوتَر التخزين أيضًا: قرص الحاوية $0.10/GB-شهر (لا يُفوتَر أثناء الإيقاف)، وقرص الحجم $0.10/GB-شهر أثناء التشغيل و$0.20/GB-شهر أثناء الإيقاف، والحجم الشبكي $0.09/GB-شهر. عند وصول الرصيد إلى $0 تتوقف حاويات Pod، وتُنهى الحاويات التي لا حجم شبكيًا لها وتتعذر استعادة بياناتها، وفق الوثائق نفسها. وتذكر [وثائق الصيانة](https://docs.runpod.io/pods/maintenance-and-outages) لدى Runpod أن الأعطال والصيانة قد تحدث وأن تخزين الحاوية يُفقد عند إيقاف Pod أو مقاطعته أو إنهائه.',
        ],
        affiliateLinks: [
          { url: 'https://www.runpod.io', productName: 'Runpod', productCategory: 'cloud-gpu', label: 'اطّلع على أسعار GPU الحالية في Runpod' },
        ],
      },
      vastaiDetail: {
        id: 'vastai-detail',
        title: 'Vast.ai: ما تذكره صفحاتها',
        content: [
          'Vast.ai سوق: يعرض المضيفون أجهزتهم، وتُظهر بطاقة كل عرض السعر وأقصى مدة وReliability Score («مقياس لوقت التشغيل التاريخي للجهاز وحالته»؛ تبدأ كل الأجهزة عند 60%). وفق [وثائق Vast.ai](https://docs.vast.ai/guides/reference/faq/rental-types)، العرض عند الطلب بسعر ثابت يحدده المضيف ولا يمكن مقاطعته؛ وفي القابل للمقاطعة تحدد مزايدتك وقد توقف المزايدات الأعلى نسختك؛ والمحجوز يمنح خصمًا حتى 50% لمدد 1 أو 3 أو 6 أشهر.',
          'تكاليف خارج الـGPU: يُفوتَر التخزين ما دامت النسخة موجودة حتى لو كانت متوقفة، فاحذفها لإيقاف الرسوم. ويُفوتَر عرض النطاق بالبايت ويختلف حسب المضيف؛ ويشمل سعر بطاقة العرض تكلفة التخزين بالساعة. [الحد الأدنى للإيداع](https://docs.vast.ai/documentation/get-started/quickstart) $5. وتذكر الأسئلة الشائعة الأمنية في Vast.ai أن بعض المضيفين الأفراد قد تكون إجراءاتهم الأمنية أقل رسمية من مستوى Secure Cloud؛ راجع [مراجعة Vast.ai](/ar/power-local-llm/vast-ai-review).',
        ],
        affiliateLinks: [
          { url: 'https://www.vast.ai', productName: 'Vast.ai', productCategory: 'cloud-gpu', label: 'ابحث عن GPU في Vast.ai' },
        ],
      },
      costPerOutput: {
        id: 'cost-per-output',
        title: 'لا تقارن بالسعر في الساعة فقط',
        content: [
          'لا يعني انخفاض سعر الساعة انخفاض التكلفة إن كان الجهاز أبطأ أو كانت المهمة تنقل ملفات كبيرة. التكلفة لكل مليون رمز ناتج = سعر الساعة ÷ (الرموز في الثانية × 3600) × مليون.',
          'حساب بسرعات مفترضة، وليس قياسًا: عند $0.89/ساعة (سعر RTX 4090 في Runpod) وسرعة مفترضة 30 رمزًا في الثانية، يكون الناتج نحو $8.24 لكل مليون رمز؛ وعند 60 رمزًا في الثانية مفترضة، نحو $4.12. استبدل السرعة المفترضة بقيمتك المقيسة.',
          'ثم أضف البنود خارج سعر الـGPU: مدة التخزين الدائم، ونقل البيانات الذي تذكر وثائق Runpod أنه مجاني وتفوتره Vast.ai بالبايت بسعر يخص المضيف.',
        ],
      },
      seventyB: {
        id: '70b-models',
        title: 'لنماذج 70B',
        content: [
          'يبلغ ملف GGUF لنموذج Llama 3.3 70B بصيغة Q4_K_M ‏42.5 GB ([bartowski على Hugging Face](https://huggingface.co/bartowski/Llama-3.3-70B-Instruct-GGUF)، قُرئ في 23 ديسمبر 2026). هذا قبل ذاكرة التخزين المؤقت للسياق وأكبر من أي بطاقة 24 GB، لذا فالحجم التالي الذي يستحق النظر بطاقة 48 GB أو 80 GB، أو عدة وحدات GPU.',
          'أسعار Runpod لهذه الأحجام، قُرئت في 23 ديسمبر 2026: RTX A6000 48GB بسعر $0.69/ساعة، وA100 PCIe 80GB بسعر $2.09/ساعة، وH100 SXM بسعر $4.39/ساعة. لجلسة مدتها 8 ساعات يكون الناتج $5.52 و$16.72 و$35.12 (حساب من الأسعار المنشورة). وتعتمد قدرة بطاقة أسرع على خفض التكلفة لكل رمز على سرعتك المقيسة، كما يوضح القسم أعلاه.',
          'للمفاضلة بين الشراء والاستئجار، راجع [أرخص طرق تشغيل نموذج 70B محليًا](/ar/prompt-bites/cheapest-way-to-run-70b-model-locally).',
        ],
      },
      jobDuration: {
        id: 'job-duration',
        title: 'مهمة قصيرة أم تشغيل دائم 24/7؟',
        items: [
          'اختبار قصير: تذكر Vast.ai أنه لا حد أدنى للساعات ولا تقريب للأعلى، وتفوتر Runpod بالثانية؛ وحد الدخول رصيد ساعة واحدة في Runpod أو إيداع $5 في Vast.ai.',
          'مهمة لا يجوز أن تتوقف: لا يمكن مقاطعة العرض عند الطلب في Vast.ai وفق وثائقها، لكن العروض تُظهر أقصى مدة؛ وتوصي وثائق Runpod بالأحجام الشبكية ونقاط الحفظ لأن الأعطال قد تحدث.',
          'معالجة دفعية قابلة للمقاطعة: فقط إن كانت المهمة تحفظ نقاط استئناف؛ وتقول وثائق Vast.ai إن النسخ القابلة للمقاطعة تُوقَف وقد تنتظر طويلًا قبل الاستئناف.',
          'خادم يعمل دائمًا: الشهر نحو 730 ساعة، فـ$0.89/ساعة تعادل نحو $650 شهريًا عند التشغيل 24/7 (حساب)؛ قارن ذلك بسعر خادم شهري قبل الاستئجار بالساعة.',
        ],
      },
      methodology: {
        id: 'methodology',
        title: 'كيف أُعدّت هذه الصفحة',
        content: '**لم تستأجر PromptQuorum أيًّا من الخدمتين ولم تقِس أداءهما.** تستند هذه الصفحة إلى صفحات المزوّدين ووثائقهم، قُرئت في 23 ديسمبر 2026.',
        items: [
          '**بحسب المزوّد:** أسعار Runpod والفوترة والتخزين وغياب مستوى spot وملاحظات الصيانة ([runpod.io](https://www.runpod.io/pricing)، [docs.runpod.io](https://docs.runpod.io/pods/pricing))؛ وفوترة Vast.ai وأنواع النسخ وحقول بطاقة العرض والتخزين وعرض النطاق والحد الأدنى للإيداع ([vast.ai](https://vast.ai/pricing)، [docs.vast.ai](https://docs.vast.ai)).',
          '**غير متحقق منه:** أسعار Vast.ai الحية لكل GPU (غير قابلة للقراءة في صفحة الأسعار)، ووقت التشغيل والسرعة في الخدمتين.',
          '**طرف ثالث:** لقطة أسعار aliteq وحجم الملف على Hugging Face مقتبسان كما نُشرا؛ ولم تقِسهما PromptQuorum.',
          '**حساب:** الأرقام لكل رمز ولكل جلسة حسابات من أسعار مذكورة وسرعات مفترضة.',
          '**الأسعار تتغير:** يعدّل المزوّدان أسعارهما؛ راجع صفحاتهما قبل الاستئجار.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'إجابات سريعة عن Runpod وVast.ai',
        faqs: [
          {
            q: 'ما هي Runpod؟',
            a: 'Runpod سحابة GPU تؤجّر حاويات Pod عند الطلب تُفوتَر بالثانية (صفحة أسعار Runpod، قُرئت في 23 ديسمبر 2026). وتقدّم أيضًا نقاط Serverless بأسعار منفصلة، مثل $2.99/ساعة لبطاقة A100 80GB في صفحة الأسعار.',
          },
          {
            q: 'ما هي Vast.ai؟',
            a: 'Vast.ai سوق GPU يعرض فيه المضيفون ومراكز البيانات أجهزتهم ويدفع المستأجرون بالثانية. تأتي العروض عند الطلب أو قابلة للمقاطعة أو محجوزة (صفحة أسعار Vast.ai ووثائقها، قُرئتا في 23 ديسمبر 2026).',
          },
          {
            q: 'هل Vast.ai أرخص من Runpod؟',
            a: 'ليس دائمًا. تذكر Runpod أسعارًا ثابتة؛ وتتفاوت أسعار Vast.ai حسب المضيف والوقت. تُظهر لقطة من طرف ثالث (aliteq، 18 ديسمبر 2026) أسعار Vast.ai النموذجية عند الطلب أقل من قائمة Runpod لوحدات GPU في الجدول أعلاه، لكن المصادر مختلفة ولم تتحقق منها PromptQuorum. قارن العروض الحية.',
          },
          {
            q: 'هل لدى Runpod نسخ spot أو قابلة للمقاطعة؟',
            a: 'وفق الأسئلة الشائعة في صفحة أسعار Runpod: لا. فهي تبيع حاويات Pod عند الطلب تُفوتَر بالثانية، ولا يمكن لعميل آخر انتزاع الموارد عند الطلب أثناء تشغيل Pod. أما مستوى Vast.ai القابل للمقاطعة فيعمل بالمزايدة، فقد توقف المزايدات الأعلى نسختك.',
          },
          {
            q: 'ماذا يعني «قابل للمقاطعة» في Vast.ai؟',
            a: 'وفق <a href="https://docs.vast.ai/guides/reference/faq/rental-types" class="text-primary hover:underline">docs.vast.ai</a>، تحدد سعر مزايدة وقد تُوقَف نسختك بمزايدات أعلى. تُنهى العمليات الجارية وقد تنتظر النسخة طويلًا قبل الاستئناف، لذا تنصح الوثائق بنقاط الحفظ. تصف <a href="https://vast.ai/pricing" class="text-primary hover:underline">صفحة أسعار</a> Vast.ai القابل للمقاطعة بأنه «50%+ cheaper» من العرض عند الطلب، وتقول وثائق أنواع الإيجار «Saves 50-80%»؛ ولا تذكر أيٌّ منهما GPU محددًا.',
          },
          {
            q: 'هل تحتسب المنصتان التخزين وعرض النطاق؟',
            a: 'التخزين نعم في كلتيهما. أما عرض النطاق فتذكر وثائق Runpod أنه لا رسوم على دخول البيانات أو خروجها، بينما تفوتر Vast.ai بالبايت بسعر يخص المضيف يظهر في بطاقة العرض. وتفوتر Vast.ai التخزين ما دامت النسخة موجودة حتى لو كانت متوقفة؛ وتفوتر Runpod قرص الحجم المتوقف بسعر $0.20/GB-شهر.',
          },
          {
            q: 'هل قد أفقد الـGPU عند إيقاف نسخة؟',
            a: 'يذكر المزوّدان ذلك. تقول <a href="https://docs.runpod.io/pods/troubleshooting/zero-gpus" class="text-primary hover:underline">وثائق Runpod</a> إن Pod المتوقف قد يعاد تشغيله دون GPU إذا استأجر مستخدم آخر الـGPU؛ وتقول <a href="https://docs.vast.ai/guides/instances/manage-instances" class="text-primary hover:underline">وثائق Vast.ai</a> إن GPU نسخة متوقفة قد يُعاد تخصيصه وإن المهام ذات الأولوية العالية قد تمنع إعادة التشغيل. احفظ نقاط الاستئناف خارج النسخة.',
          },
          {
            q: 'هل أستأجر H100 لنموذج 70B؟',
            a: 'ليس تلقائيًا. ملف Q4_K_M نحو 42.5 GB ويتسع في بطاقات 48 GB و80 GB. وتعتمد قدرة H100 (SXM بسعر $4.39/ساعة في Runpod) على خفض التكلفة لكل رمز على سرعتك المقيسة بالرموز في الثانية، فاحسبها كما هو موضح أعلاه.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'قراءات ذات صلة',
        items: [
          '[كم تكلفة GPU السحابية في الساعة؟](/ar/prompt-bites/cloud-gpu-cost-per-hour) — احسب ما ستكلفه فعليًا مهمتك على نموذج 70B',
          '[أرخص طرق تشغيل نموذج 70B محليًا](/ar/prompt-bites/cheapest-way-to-run-70b-model-locally) — السعر مقابل السرعة، مع ساعات الاستئجار المعادلة لكل سعر شراء',
          '[دليل شراء GPU لنماذج LLM المحلية 2026](/ar/power-local-llm/best-gpu-buying-guide-local-llm-2026) — سياق قرار الشراء أو الاستئجار',
          '[أفضل مزوّدي GPU السحابيين](/ar/power-local-llm/best-cloud-gpu-providers) — [مراجعة Runpod](/ar/power-local-llm/runpod-review) — [مراجعة Vast.ai](/ar/power-local-llm/vast-ai-review)',
          '[مراجعة Clore.ai](/ar/power-local-llm/clore-ai-review) — خيار سوق ثالث',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    theme: 'Tool Comparisons',
    heroImage: '/images/runpod-vs-vastai-pricing-overview-hero-ko.webp',
    title: 'Runpod vs Vast.ai 가격 비교, 어느 쪽을 고를까요',
    seoTitle: 'Runpod vs Vast.ai: 가격 비교와 선택',
    metaDescription: 'Runpod vs Vast.ai 가격 비교: Runpod가 공개한 GPU 요금, Vast.ai 호스트가 정한 제안, 과금·스토리지·데이터 전송 규정. 공급자 페이지를 2026-12-23에 읽음.',
    twitterDescription: 'Runpod vs Vast.ai: 초 단위로 공개된 GPU 요금과 호스트 제안, 중단 가능 등급, 스토리지와 데이터 전송 규정. 공급자 페이지를 2026-12-23에 읽음.',
    publishDate: '2026-05-22',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    last_full_refresh: '2026-12-23',
    next_seo_review_due: '2027-04-01',
    last_seo_review: '2026-12-23',
    current_models_mentioned: [],
    current_hardware_mentioned: ['RTX 3090', 'RTX 4090', 'RTX 5090', 'RTX A6000', 'L40S', 'A100', 'H100'],
    educationalLevel: 'Intermediate',
    audience: 'GPU 대여를 위해 Runpod와 Vast.ai 중 하나를 고르려는 개발자',
    affiliateDisclosure: true,
    parentArticle: '/power-local-llm/best-gpu-buying-guide-local-llm-2026',
    siblingBites: ['cloud-gpu-cost-per-hour', 'cheapest-way-to-run-70b-model-locally'],
    is_living_page: false,
    readTime: '6분 분량',
    leadAnswerBlock:
      'Runpod는 GPU별 고정 시간당 요금을 공개하고, Vast.ai는 호스트가 정한 제안과 Runpod가 판매하지 않는다고 밝힌 중단 가능 등급을 제공합니다. 둘 다 초 단위로 과금합니다. 어느 쪽이 저렴한지는 GPU와 현재 제안에 따라 다르므로 둘을 비교하십시오. 공급자 페이지는 2026년 12월 23일에 읽었습니다.',
    toc: [
      { label: '빠른 답변', anchor: '#best-pick' },
      { label: 'Runpod vs Vast.ai 한눈에 보기', anchor: '#comparison' },
      { label: '공급자별 GPU 요금', anchor: '#price-reference' },
      { label: '시간당 가격만 비교하지 마십시오', anchor: '#cost-per-output' },
      { label: '70B 모델의 경우', anchor: '#70b-models' },
      { label: '이 페이지의 작성 방식', anchor: '#methodology' },
      { label: 'FAQ', anchor: '#faq' },
      { label: '관련 글', anchor: '#related' },
    ],
    intro:
      'Runpod와 Vast.ai는 둘 다 초 단위로 과금하는 GPU를 대여하지만 방식이 다릅니다. Runpod의 요금 페이지에는 GPU별 고정 요금이 나와 있습니다. Vast.ai는 호스트가 머신을 올리고 가격을 직접 정하는 마켓플레이스이며, 온디맨드, 중단 가능, 예약 옵션이 있습니다. 이 페이지는 각 공급자가 요금, 과금, 스토리지, 데이터 전송에 대해 자사 페이지에서 밝힌 내용을 2026년 12월 23일에 읽고 정리한 것입니다. PromptQuorum은 두 서비스를 빌리거나 벤치마크하지 않았습니다.',
    snippetBlocks: [
      { type: 'one-sentence', text: 'Runpod는 초 단위 고정 GPU 요금(RTX 4090: $0.89/시간, 2026년 12월 23일에 읽음)을 공개하고, Vast.ai의 가격은 입찰 방식의 중단 가능 등급을 포함한 호스트 제안에서 나옵니다.' },
      { type: 'plain-terms', text: 'Runpod는 가격표, Vast.ai는 마켓플레이스로 볼 수 있습니다. 한쪽은 GPU마다 요금 하나, 다른 쪽은 호스트 제안 여러 개입니다. 시간당 가격 외에 스토리지, 데이터 전송, 중단도 공급자 페이지로 비교하십시오.' },
    ],
    quickAnswerTop: {
      ko: {
        question: 'Runpod vs Vast.ai: 가격과 과금은 어떻게 다릅니까?',
        answer: 'Runpod는 초 단위 고정 요금(RTX 4090: $0.89/시간, 2026년 12월 23일에 읽음)을 제시하며 중단 가능 등급이 없습니다. Vast.ai의 가격은 호스트 제안에서 나오므로 현재 등록된 내용에 따라 달라지고, 중단 가능 등급은 입찰 방식이라 중지될 수 있습니다.',
        bullets: [
          'Runpod: GPU별 공개 요금. 요금 페이지 FAQ에 따르면 스팟 등급 없음, 문서에 따르면 데이터 전송 요금 없음.',
          'Vast.ai: 호스트 제안은 온디맨드, 중단 가능, 예약으로 나뉘며 데이터 전송은 호스트별 단가로 바이트 단위 과금됩니다.',
          '요금은 두 사이트 모두 바뀝니다. 빌리기 전에 공급자 페이지를 확인하십시오. 이 페이지는 모든 수치에 날짜를 붙였습니다.',
        ],
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Runpod의 요금 페이지에는 GPU별 초 단위 고정 요금이 있습니다(RTX 4090: $0.89/시간, 2026년 12월 23일에 읽음). Vast.ai의 가격은 호스트 제안에서 나옵니다.',
          'Runpod는 요금 페이지 FAQ에서 스팟이나 선점형 인스턴스를 판매하지 않는다고 밝힙니다. Vast.ai의 중단 가능 등급은 입찰 방식이며 더 높은 입찰에 의해 중지될 수 있습니다.',
          '$/시간만이 아니라 총비용을 비교하십시오. Runpod 문서에는 데이터 전송 요금이 없고, Vast.ai는 대역폭을 호스트별 단가로 바이트 단위 과금하며, 중지된 인스턴스의 스토리지도 과금됩니다.',
          'Llama 3.3 70B Q4_K_M 파일은 약 42.5 GB로 24 GB 카드에는 들어가지 않습니다. Runpod에서 RTX A6000 48GB는 $0.69/시간, A100 PCIe 80GB는 $2.09/시간입니다.',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: '빠른 답변',
        content: [
          '<strong>Runpod와 Vast.ai는 과금 방식보다 가격이 정해지는 방식에서 더 크게 다릅니다. 둘 다 초 단위로 과금합니다.</strong> Runpod는 GPU별 요금을 공개하고, Vast.ai는 호스트의 실시간 제안을 보여 주므로 같은 GPU에도 여러 가격이 있을 수 있습니다.',
        ],
        items: [
          'Runpod: 요금 페이지의 공개 요금, 중단 가능 등급 없음, 데이터 전송 요금 없음(Runpod 문서).',
          'Vast.ai: 호스트 제안이 온디맨드, 중단 가능, 예약으로 나뉘며 데이터 전송은 바이트 단위 과금(Vast.ai 문서).',
          '어느 쪽이 저렴한지는 GPU, Vast.ai의 현재 제안, 작업 시간에 따라 다르므로 빌리기 전에 둘을 비교하십시오.',
        ],
        affiliateLinks: [
          { url: 'https://www.runpod.io', productName: 'Runpod', productCategory: 'cloud-gpu', label: 'Runpod GPU 요금 확인' },
          { url: 'https://www.vast.ai', productName: 'Vast.ai', productCategory: 'cloud-gpu', label: 'Vast.ai GPU 요금 확인' },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Runpod vs Vast.ai 한눈에 보기',
        content: [
          '각 행은 공급자가 자사 페이지에 공개한 내용입니다([Runpod 요금](https://www.runpod.io/pricing)과 [Runpod 문서](https://docs.runpod.io/pods/pricing), [Vast.ai 요금](https://vast.ai/pricing)과 [Vast.ai 문서](https://docs.vast.ai)). 2026년 12월 23일에 읽었습니다. PromptQuorum은 두 서비스를 빌리거나 테스트하지 않았습니다.',
          '공급자별 해설은 <a href="/ko/power-local-llm/runpod-review" class="text-primary hover:underline">Runpod 리뷰</a>와 <a href="/ko/power-local-llm/vast-ai-review" class="text-primary hover:underline">Vast.ai 리뷰</a>를, 전체 개요는 <a href="/ko/power-local-llm/best-cloud-gpu-providers" class="text-primary hover:underline">클라우드 GPU 공급자 비교</a>를 참고하십시오. 세 번째 마켓플레이스는 <a href="/ko/power-local-llm/clore-ai-review" class="text-primary hover:underline">Clore.ai 리뷰</a>에서 다룹니다.',
        ],
        columns: ['항목', '[Runpod](https://www.runpod.io/pricing)', '[Vast.ai](https://vast.ai/pricing)'],
        rows: [
          { '항목': '가격 방식', 'Runpod': 'GPU별 고정 요금', 'Vast.ai': '호스트 제안, 실시간 가격' },
          { '항목': '과금 단위', 'Runpod': '초 단위', 'Vast.ai': '초 단위, 올림 없음' },
          { '항목': '중단 가능 등급', 'Runpod': '없음(요금 FAQ)', 'Vast.ai': '있음, 입찰 방식, 중지 가능' },
          { '항목': '데이터 전송', 'Runpod': '수신·송신 요금 없음', 'Vast.ai': '바이트 단위, 호스트별 상이' },
          { '항목': '중지 시 스토리지', 'Runpod': '볼륨 디스크 $0.20/GB·월', 'Vast.ai': '인스턴스가 있는 동안 과금' },
          { '항목': '시작 최소 조건', 'Runpod': '1시간 분량 크레딧', 'Vast.ai': '최소 입금 $5' },
          { '항목': 'GPU 범위', 'Runpod': '등록 GPU, 30+개 리전', 'Vast.ai': 'GPU 68+종, 데이터센터 40+곳' },
          { '항목': '안정성 정보', 'Runpod': 'Secure Cloud: [T3/T4 데이터센터](https://docs.runpod.io/pods/overview)', 'Vast.ai': '제안별 Reliability Score' },
        ],
      },
      priceRef: {
        id: 'price-reference',
        title: '공급자별 GPU 요금',
        content: [
          'Runpod의 시간당 요금은 [요금 페이지](https://www.runpod.io/pricing)에서 가져왔습니다(페이지 날짜 2026년 12월 15일, 2026년 12월 23일에 읽음). Vast.ai의 요금 페이지에는 GPU별 고정 요금이 없습니다. 가격은 호스트의 실시간 제안이라 읽을 수 없었습니다. [CLI 페이지](https://vast.ai/developers/cli)는 GPU를 "$0.14/시간(스팟), $0.50/시간(온디맨드)부터"라고 안내하는데, 특정 GPU가 아닌 하한선입니다.',
          '제3자 스냅샷: [aliteq](https://aliteq.com/vast-ai-review)는 시간별 피드에서 Vast.ai의 일반적인 온디맨드 가격을 공개합니다(2026년 12월 18일, 2026년 12월 23일에 읽음). aliteq는 Vast.ai 추천 페이지를 운영하며 PromptQuorum은 수치를 검증하지 않았습니다. 출처와 날짜가 달라 두 열은 같은 조건의 비교가 아닙니다.',
          'aliteq는 중단 가능 RTX 4090의 중앙값을 $0.39/시간, 온디맨드를 $0.45/시간으로 제시하므로 중단 가능 등급의 절감이 항상 크지는 않습니다.',
        ],
        columns: ['GPU', 'Runpod 공개 요금', 'Vast.ai 일반(aliteq)'],
        rows: [
          { 'GPU': 'RTX 3090', 'Runpod 공개 요금': '$0.50/시간', 'Vast.ai 일반(aliteq)': '$0.22/시간' },
          { 'GPU': 'RTX 4090', 'Runpod 공개 요금': '$0.89/시간', 'Vast.ai 일반(aliteq)': '$0.45/시간' },
          { 'GPU': 'RTX 5090', 'Runpod 공개 요금': '$1.39/시간', 'Vast.ai 일반(aliteq)': '$0.64/시간' },
          { 'GPU': 'RTX A6000 48GB', 'Runpod 공개 요금': '$0.69/시간', 'Vast.ai 일반(aliteq)': '$0.49/시간' },
          { 'GPU': 'L40S', 'Runpod 공개 요금': '$1.09/시간', 'Vast.ai 일반(aliteq)': '$0.63/시간' },
          { 'GPU': 'A100 SXM 80GB', 'Runpod 공개 요금': '$2.19/시간', 'Vast.ai 일반(aliteq)': '$1.14/시간' },
          { 'GPU': 'H100 SXM', 'Runpod 공개 요금': '$4.39/시간', 'Vast.ai 일반(aliteq)': '$3.34/시간' },
        ],
      },
      runpodDetail: {
        id: 'runpod-detail',
        title: 'Runpod: 공식 페이지의 설명',
        content: [
          'Runpod의 요금 페이지에는 초 단위로 과금되고 약정이 없는 온디맨드 Pod가 나와 있습니다. [Pod 요금 문서](https://docs.runpod.io/pods/pricing)는 데이터 수신·송신에 요금이 없고, 온디맨드 Pod를 배포하려면 선택한 구성에 대해 최소 1시간 분량의 크레딧이 필요하다고 밝힙니다. 요금 페이지 FAQ는 Runpod가 스팟이나 선점형 인스턴스를 판매하지 않는다고 말합니다.',
          '스토리지도 과금됩니다. 컨테이너 디스크는 $0.10/GB·월(중지 시 과금 안 함), 볼륨 디스크는 실행 중 $0.10/GB·월, 중지 시 $0.20/GB·월, 네트워크 볼륨은 $0.09/GB·월입니다. 잔액이 $0이 되면 Pod가 중지되고, 네트워크 볼륨이 없는 Pod는 종료되어 데이터를 복구할 수 없다고 같은 문서에 나와 있습니다. Runpod의 [유지보수 문서](https://docs.runpod.io/pods/maintenance-and-outages)는 장애와 유지보수가 발생할 수 있고 Pod가 중지·중단·종료되면 컨테이너 스토리지가 사라진다고 설명합니다.',
        ],
        affiliateLinks: [
          { url: 'https://www.runpod.io', productName: 'Runpod', productCategory: 'cloud-gpu', label: 'Runpod 현재 GPU 요금 확인' },
        ],
      },
      vastaiDetail: {
        id: 'vastai-detail',
        title: 'Vast.ai: 공식 페이지의 설명',
        content: [
          'Vast.ai는 마켓플레이스로, 호스트가 머신을 등록하고 각 제안 카드에는 가격, 최대 기간, Reliability Score("머신의 과거 가동 시간과 상태를 나타내는 지표", 모든 머신은 60%에서 시작)가 표시됩니다. [Vast.ai 문서](https://docs.vast.ai/guides/reference/faq/rental-types)에 따르면 온디맨드는 호스트가 정한 고정 가격이며 중단되지 않습니다. 중단 가능은 입찰가를 정하고 더 높은 입찰이 인스턴스를 중지시킬 수 있으며, 예약은 1·3·6개월 약정에서 최대 50% 할인입니다.',
          'GPU 외 비용: 스토리지는 인스턴스가 존재하는 동안 중지 상태에서도 과금되므로 과금을 멈추려면 삭제해야 합니다. 대역폭은 바이트 단위로 과금되며 호스트마다 다릅니다. 제안 카드의 가격에는 시간당 스토리지 비용이 포함됩니다. [최소 입금액](https://docs.vast.ai/documentation/get-started/quickstart)은 $5입니다. Vast.ai의 보안 FAQ는 일부 개별 호스트가 Secure Cloud 등급보다 덜 공식적인 보안 조치를 가질 수 있다고 밝힙니다. [Vast.ai 리뷰](/ko/power-local-llm/vast-ai-review)를 참고하십시오.',
        ],
        affiliateLinks: [
          { url: 'https://www.vast.ai', productName: 'Vast.ai', productCategory: 'cloud-gpu', label: 'Vast.ai에서 GPU 찾기' },
        ],
      },
      costPerOutput: {
        id: 'cost-per-output',
        title: '시간당 가격만 비교하지 마십시오',
        content: [
          '머신이 느리거나 작업이 큰 파일을 옮기는 경우에는 시간당 요금이 낮아도 비용이 낮지 않습니다. 출력 100만 토큰당 비용 = 시간당 가격 ÷ (초당 토큰 수 × 3600) × 100만입니다.',
          '가정한 속도로 계산한 것이며 측정값이 아닙니다. $0.89/시간(Runpod의 RTX 4090 공개 요금)에 초당 30토큰을 가정하면 100만 토큰당 약 $8.24, 초당 60토큰을 가정하면 약 $4.12입니다. 가정한 속도는 직접 측정한 값으로 바꾸십시오.',
          '그다음 GPU 요금 밖의 항목을 더하십시오. 영구 스토리지 사용 기간과 데이터 전송이며, Runpod 문서는 데이터 전송을 무료로 명시하고 Vast.ai는 호스트별 단가로 바이트 단위 과금합니다.',
        ],
      },
      seventyB: {
        id: '70b-models',
        title: '70B 모델의 경우',
        content: [
          'Llama 3.3 70B Q4_K_M GGUF 파일은 42.5 GB입니다([Hugging Face의 bartowski](https://huggingface.co/bartowski/Llama-3.3-70B-Instruct-GGUF), 2026년 12월 23일에 읽음). 컨텍스트 캐시를 제외한 크기이며 24 GB 카드를 넘으므로, 다음으로 볼 크기는 48 GB 또는 80 GB 카드, 또는 여러 GPU입니다.',
          '해당 크기의 Runpod 공개 요금(2026년 12월 23일에 읽음): RTX A6000 48GB $0.69/시간, A100 PCIe 80GB $2.09/시간, H100 SXM $4.39/시간. 8시간 세션이면 각각 $5.52, $16.72, $35.12입니다(공개 요금으로 계산). 더 빠른 카드가 토큰당 비용을 낮추는지는 위 절에서 보듯 직접 측정한 속도에 달려 있습니다.',
          '구매와 대여 비교는 [70B 모델을 로컬에서 가장 저렴하게 실행하는 방법](/ko/prompt-bites/cheapest-way-to-run-70b-model-locally)을 참고하십시오.',
        ],
      },
      jobDuration: {
        id: 'job-duration',
        title: '단기 작업인가, 24시간 가동인가',
        items: [
          '짧은 테스트: Vast.ai는 최소 시간과 올림이 없다고 밝히고 Runpod는 초 단위로 과금합니다. 시작 조건은 Runpod가 1시간 분량 크레딧, Vast.ai가 $5 입금입니다.',
          '멈추면 안 되는 작업: Vast.ai의 온디맨드는 문서상 중단되지 않지만 제안에는 최대 기간이 표시됩니다. Runpod 문서는 장애가 발생할 수 있으므로 네트워크 볼륨과 체크포인트를 권장합니다.',
          '중단 가능한 배치 작업: 작업이 체크포인트를 저장할 때만 적합합니다. Vast.ai 문서에 따르면 중단 가능 인스턴스는 중지되며 재개까지 오래 기다릴 수 있습니다.',
          '상시 가동 서버: 한 달은 약 730시간이므로 $0.89/시간은 24시간 가동 시 월 약 $650입니다(계산). 시간 단위로 빌리기 전에 월 정액 서버 가격과 비교하십시오.',
        ],
      },
      methodology: {
        id: 'methodology',
        title: '이 페이지의 작성 방식',
        content: '**PromptQuorum은 두 서비스를 빌리거나 벤치마크하지 않았습니다.** 이 페이지는 2026년 12월 23일에 읽은 공급자 페이지와 문서를 바탕으로 합니다.',
        items: [
          '**공급자가 밝힌 내용:** Runpod 요금, 과금, 스토리지, 스팟 등급 없음, 유지보수 안내([runpod.io](https://www.runpod.io/pricing), [docs.runpod.io](https://docs.runpod.io/pods/pricing)). Vast.ai 과금, 인스턴스 유형, 제안 카드 항목, 스토리지, 대역폭, 최소 입금액([vast.ai](https://vast.ai/pricing), [docs.vast.ai](https://docs.vast.ai)).',
          '**검증하지 못한 내용:** Vast.ai의 GPU별 실시간 요금(요금 페이지에서 읽을 수 없음), 그리고 두 서비스의 가동률과 속도.',
          '**제3자:** aliteq의 가격 스냅샷과 Hugging Face의 파일 크기는 공개된 그대로 인용했으며 PromptQuorum이 측정한 것이 아닙니다.',
          '**계산:** 토큰당·세션당 수치는 명시된 요금과 가정한 속도로 계산한 값입니다.',
          '**가격은 바뀝니다:** 두 공급자 모두 요금을 바꾸므로 빌리기 전에 해당 페이지를 확인하십시오.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Runpod와 Vast.ai에 대한 빠른 답변',
        faqs: [
          {
            q: 'Runpod는 무엇입니까?',
            a: 'Runpod는 초 단위로 과금되는 온디맨드 Pod를 대여하는 GPU 클라우드입니다(Runpod 요금 페이지, 2026년 12월 23일에 읽음). 별도 요금의 Serverless 엔드포인트도 있으며, 요금 페이지에서 A100 80GB는 $2.99/시간입니다.',
          },
          {
            q: 'Vast.ai는 무엇입니까?',
            a: 'Vast.ai는 호스트와 데이터센터가 머신을 등록하고 대여자가 초 단위로 지불하는 GPU 마켓플레이스입니다. 제안은 온디맨드, 중단 가능, 예약으로 제공됩니다(Vast.ai 요금 페이지와 문서, 2026년 12월 23일에 읽음).',
          },
          {
            q: 'Vast.ai가 Runpod보다 저렴합니까?',
            a: '항상 그렇지는 않습니다. Runpod는 고정 요금을 공개하고, Vast.ai의 가격은 호스트와 시점에 따라 다릅니다. 제3자 스냅샷(aliteq, 2026년 12월 18일)은 위 표의 GPU에서 Vast.ai의 일반적인 온디맨드 가격이 Runpod 공개 요금보다 낮다고 보여 주지만, 출처가 다르고 PromptQuorum은 검증하지 않았습니다. 실시간 제안을 비교하십시오.',
          },
          {
            q: 'Runpod에 스팟이나 중단 가능 인스턴스가 있습니까?',
            a: 'Runpod의 요금 페이지 FAQ에 따르면 없습니다. 초 단위로 과금되는 온디맨드 Pod를 판매하며, 온디맨드 리소스는 Pod가 실행되는 동안 다른 고객이 빼앗을 수 없습니다. Vast.ai의 중단 가능 등급은 입찰 방식이라 더 높은 입찰이 인스턴스를 중지시킬 수 있습니다.',
          },
          {
            q: 'Vast.ai에서 중단 가능이란 무슨 뜻입니까?',
            a: '<a href="https://docs.vast.ai/guides/reference/faq/rental-types" class="text-primary hover:underline">docs.vast.ai</a>에 따르면 입찰가를 정하고, 더 높은 입찰에 인스턴스가 중지될 수 있습니다. 실행 중인 프로세스는 종료되고 재개까지 오래 기다릴 수 있어 문서는 체크포인트를 권장합니다. Vast.ai <a href="https://vast.ai/pricing" class="text-primary hover:underline">요금 페이지</a>는 중단 가능을 온디맨드보다 "50%+ cheaper"라고 표현하고, 대여 유형 문서는 "Saves 50-80%"라고 하며, 둘 다 특정 GPU는 언급하지 않습니다.',
          },
          {
            q: '두 플랫폼은 스토리지와 대역폭을 과금합니까?',
            a: '스토리지는 둘 다 과금합니다. 대역폭은 Runpod 문서가 데이터 수신·송신 요금이 없다고 밝히는 반면, Vast.ai는 제안 카드에 표시된 호스트별 단가로 바이트 단위 과금합니다. Vast.ai는 인스턴스가 존재하는 동안 중지 상태에서도 스토리지를 과금하고, Runpod는 중지된 볼륨 디스크를 $0.20/GB·월로 과금합니다.',
          },
          {
            q: '인스턴스를 중지하면 GPU를 잃을 수 있습니까?',
            a: '두 공급자 모두 그렇다고 밝힙니다. <a href="https://docs.runpod.io/pods/troubleshooting/zero-gpus" class="text-primary hover:underline">Runpod 문서</a>에 따르면 중지된 Pod는 다른 사용자가 GPU를 빌렸을 경우 GPU 없이 재시작될 수 있고, <a href="https://docs.vast.ai/guides/instances/manage-instances" class="text-primary hover:underline">Vast.ai 문서</a>에 따르면 중지된 인스턴스의 GPU가 재할당될 수 있으며 우선순위가 높은 작업이 재시작을 막을 수 있습니다. 체크포인트는 인스턴스 밖에 저장하십시오.',
          },
          {
            q: '70B 모델을 위해 H100을 빌려야 합니까?',
            a: '반드시 그렇지는 않습니다. Q4_K_M 파일은 약 42.5 GB로 48 GB와 80 GB 카드에 들어갑니다. H100(Runpod에서 SXM $4.39/시간)이 토큰당 비용을 낮추는지는 직접 측정한 초당 토큰 수에 달려 있으므로 위에서 보인 방식으로 계산하십시오.',
          },
        ],
      },
      related: {
        id: 'related',
        title: '관련 글',
        items: [
          '[클라우드 GPU는 시간당 얼마입니까?](/ko/prompt-bites/cloud-gpu-cost-per-hour) — 70B 워크로드에 실제로 드는 비용 계산',
          '[70B 모델을 로컬에서 가장 저렴하게 실행하는 방법](/ko/prompt-bites/cheapest-way-to-run-70b-model-locally) — 가격과 속도, 구매 가격에 해당하는 대여 시간',
          '[로컬 LLM용 GPU 구매 가이드 2026](/ko/power-local-llm/best-gpu-buying-guide-local-llm-2026) — 구매 대 대여 판단 배경',
          '[클라우드 GPU 공급자 비교](/ko/power-local-llm/best-cloud-gpu-providers) — [Runpod 리뷰](/ko/power-local-llm/runpod-review) — [Vast.ai 리뷰](/ko/power-local-llm/vast-ai-review)',
          '[Clore.ai 리뷰](/ko/power-local-llm/clore-ai-review) — 세 번째 마켓플레이스',
        ],
      },
    },
  },
}
