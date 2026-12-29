import type { Language } from '@/lib/blog/blogContent'
import type { PromptBiteArticle } from '../types'

export const article: Partial<Record<Language, PromptBiteArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'Hardware Guides',
    heroImage: '/images/best-gpu-local-llm-japan-price-overview-hero-en.webp',
    title: 'What Is the Best Value GPU for Local LLMs in Japan?',
    seoTitle: 'Best Value GPU for Local LLM Japan 2026: RTX 3060–3090',
    metaDescription:
      'RTX 3060 12GB is the best-value GPU for local LLMs in Japan: ~¥54,000 used, ¥69,800 new (26 December 2026). For 16 GB, see the RX 7800 XT and RTX 5060 Ti.',
    publishDate: '2026-05-27',
    dateModified: '2026-11-30',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-02-27',
    current_models_mentioned: [],
    current_hardware_mentioned: ['RTX 3060 12GB', 'RX 7800 XT 16GB', 'RTX 4060 Ti 16GB', 'RTX 5060 Ti 16GB', 'RTX 3090 24GB'],
    educationalLevel: 'Intermediate',
    audience: 'Japan-based users buying a GPU for local LLM inference',
    affiliateDisclosure: true,
    affiliatePage: true,
    parentArticle: '/local-llms/best-budget-gpus-local-llm',
    siblingBites: ['best-ollama-models-rtx-3060-12gb', 'best-egpu-ollama-macbook'],
    is_living_page: false,
    leadAnswerBlock:
      'In Japan, the RTX 3060 12 GB offers the best price-performance for local LLMs: about ¥54,000 used or ¥69,800 new on 26 December 2026. Its 12 GB of VRAM holds 7B models and dense 12B–14B models at Q4; the community [llama.cpp CUDA scoreboard](https://github.com/ggml-org/llama.cpp/discussions/15013) lists 75.6 tok/s for Llama 2 7B Q4_0 on this card. If you need 16 GB, a used RX 7800 XT (from about ¥86,000) is the cheapest option found and a new RTX 5060 Ti 16 GB (¥124,980) comes with a warranty. A used RTX 3090 24 GB costs about ¥188,000–235,000 from private sellers and may have been used for mining.',
    toc: [
      { label: 'GPUs by Price Range in Japan', anchor: '#gpus-by-price' },
      { label: 'Japan Buying Guide', anchor: '#buying-guide' },
      { label: 'FAQ', anchor: '#faq' },
    ],
    intro:
      'GPU prices in Japan include 10% consumption tax and change often. This guide compares five GPUs for local LLMs at prices read on 26 December 2026 from Japanese price trackers, used-hardware listings and auction records.',
    quickAnswerTop: {
      en: {
        question: 'What is the best value GPU for local LLMs in Japan?',
        answer:
          'At prices read on 26 December 2026, the RTX 3060 12GB is the best value GPU for local LLMs in Japan: about ¥54,000 used or ¥69,800 new. It holds 7B models and dense 12B–14B models at Q4, and CUDA works without extra setup.',
        bullets: [
          'RTX 3060 12GB: ~¥54,000 used / ¥69,800 new — best value for 7B to 14B models.',
          'RX 7800 XT 16GB: ~¥86,000–93,000 used — cheapest 16 GB card found, AMD ROCm.',
          'RTX 5060 Ti 16GB: ¥124,980 new — 16 GB with a warranty; a used RTX 4060 Ti 16GB (~¥115,000–127,000) saves little.',
          'RTX 3090 24GB: ~¥188,000–235,000 used — possible mining history and 350W (~¥2,604/month).',
        ],
        updatedDate: '2026-12',
      },
      de: {
        question: 'Welche GPU bietet in Japan das beste Preis-Leistungs-Verhältnis für lokale LLMs?',
        answer:
          'Zu den am 26. Dezember 2026 abgelesenen Preisen bietet die RTX 3060 12 GB in Japan das beste Preis-Leistungs-Verhältnis: gebraucht rund ¥54.000, neu ¥69.800. Sie fasst 7B-Modelle und dichte 12B- bis 14B-Modelle in Q4.',
        bullets: [
          'RTX 3060 12 GB: ~¥54.000 gebraucht / ¥69.800 neu — für 7B- bis 14B-Modelle.',
          'RX 7800 XT 16 GB: ~¥86.000–93.000 gebraucht — günstigste gefundene 16-GB-Karte.',
          'RTX 5060 Ti 16 GB: ¥124.980 neu — 16 GB mit Garantie.',
          'RTX 3090 24 GB: ~¥188.000–235.000 gebraucht — 350 W, Mining-Vorgeschichte möglich.',
        ],
        updatedDate: '2026-12',
      },
      fr: {
        question: 'Quel est le GPU au meilleur rapport qualité-prix pour LLM locaux au Japon ?',
        answer:
          'Aux prix relevés le 26 décembre 2026, la RTX 3060 12 Go offre le meilleur rapport qualité-prix au Japon : environ ¥54 000 d\'occasion ou ¥69 800 neuve. Elle contient des modèles 7B et des modèles denses de 12B à 14B en Q4.',
        bullets: [
          'RTX 3060 12 Go : ~¥54 000 d\'occasion / ¥69 800 neuve — pour les modèles 7B à 14B.',
          'RX 7800 XT 16 Go : ~¥86 000–93 000 d\'occasion — carte 16 Go la moins chère trouvée.',
          'RTX 5060 Ti 16 Go : ¥124 980 neuve — 16 Go avec garantie.',
          'RTX 3090 24 Go : ~¥188 000–235 000 d\'occasion — 350 W, passé de minage possible.',
        ],
        updatedDate: '2026-12',
      },
      ja: {
        question: '日本でコスパ最強のローカルLLM用GPUは？',
        answer:
          '2026年12月26日に確認した価格では、RTX 3060 12 GBが日本でコスパ最強です。中古約¥54,000、新品¥69,800です。7BモデルとQ4の密な12B〜14Bモデルが収まり、CUDAの追加設定も不要です。',
        bullets: [
          'RTX 3060 12 GB：中古約¥54,000／新品¥69,800 — 7B〜14Bモデルに最高のコスパ。',
          'RX 7800 XT 16 GB：中古約¥86,000〜93,000 — 確認できた中で最安の16 GBカード、AMD ROCm対応。',
          'RTX 5060 Ti 16 GB：新品¥124,980 — 保証付きの16 GB。中古のRTX 4060 Ti 16 GB（約¥115,000〜127,000）との差は小さい。',
          'RTX 3090 24 GB：中古約¥188,000〜235,000 — マイニング使用歴の可能性があり、350W（月約¥2,604）。',
        ],
        updatedDate: '2026-12',
      },
      zh: {
        question: '在日本性价比最高的本地LLM显卡是什么？',
        answer:
          '按2026年12月26日查到的价格，RTX 3060 12 GB在日本性价比最高：二手约¥54,000，新品¥69,800。它可装下7B模型以及Q4量化的12B–14B稠密模型。',
        bullets: [
          'RTX 3060 12 GB：二手约¥54,000／新品¥69,800 — 适合7B至14B模型。',
          'RX 7800 XT 16 GB：二手约¥86,000–93,000 — 查到的最便宜16 GB显卡。',
          'RTX 5060 Ti 16 GB：新品¥124,980 — 带保修的16 GB。',
          'RTX 3090 24 GB：二手约¥188,000–235,000 — 350W，可能有挖矿史。',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Best value: RTX 3060 12GB at ~¥54,000 used / ¥69,800 new (26 December 2026) — runs 7B models and dense 12B–14B models at Q4',
          '16 GB with warranty: RTX 5060 Ti 16GB at ¥124,980 new',
          'Cheapest 16 GB found: used RX 7800 XT at ~¥86,000–93,000, AMD ROCm on Linux and Windows',
          'RTX 3090 24GB: used only, ~¥188,000–235,000; 350W draws ~¥2,604/month at ¥31/kWh',
          'Used market: Mercari (メルカリ), Yahoo Auctions (Yahoo!オークション), Dospara (ドスパラ) used stock',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'The RTX 3060 12GB, at about ¥54,000 used or ¥69,800 new, is the best value GPU for local LLMs in Japan.',
          },
          {
            type: 'plain-terms',
            text: 'The RTX 3060 12GB holds 7B models and dense 12B–14B models at Q4. On 26 December 2026 it cost about ¥54,000 used at Dospara and ¥69,800 new.',
          },
        ],
      },
      body1: {
        id: 'gpus-by-price',
        title: 'GPUs by Price Range in Japan',
        content: [
          '<strong>GPU prices in Japan include 10% consumption tax and change often. The five cards below run from about ¥54,000 used (RTX 3060 12GB) to about ¥235,000 used (RTX 3090 24GB).</strong>',
          'Prices were read on 26 December 2026. New: [gpuprix RTX 3060](https://gpuprix.com/ja/japan/gpus/geforce-rtx-3060-12gb), [RTX 5060 Ti 16GB](https://gpuprix.com/ja/japan/gpus/geforce-rtx-5060-ti-16gb), [RTX 4060 Ti 16GB](https://gpuprix.com/ja/japan/gpus/geforce-rtx-4060-ti-16gb), [RX 7800 XT](https://gpuprix.com/ja/japan/gpus/radeon-rx-7800-xt). Used: Dospara listings for the [RTX 3060](https://www.dospara.co.jp/products/all-item?q=RTX3060+12GB), [RTX 4060 Ti](https://www.dospara.co.jp/products/all-item?q=RTX+4060+Ti+16GB) and [RX 7800 XT](https://www.dospara.co.jp/products/all-item?q=RX7800XT). For the RTX 3090, Dospara [showed no card](https://www.dospara.co.jp/products/all-item?q=RTX3090+24GB); the range comes from [price-rank](https://price-rank.com/p/9362?condition=used) listings (lowest ¥234,500) and [Yahoo auction results of 13–16 November 2026](https://corespec-pc.com/column_used_gpu_risk.html) (¥188,000–230,000). The RTX 4060 Ti and RX 7800 XT are only left as remaining new stock at about ¥225,000, so only used prices are shown. No used RTX 5060 Ti price was verified.',
        ],
        columns: ['GPU + VRAM', 'New / Used Price (¥)', 'Best for'],
        rows: [
          {
            'GPU + VRAM': 'RTX 3060 12GB',
            'New / Used Price (¥)': '¥69,800 / ~¥54,000',
            'Best for': '7B–14B models, best value',
          },
          {
            'GPU + VRAM': 'RX 7800 XT 16GB',
            'New / Used Price (¥)': '— / ~¥86,000–93,000',
            'Best for': 'Cheapest 16 GB card, AMD ROCm on Linux and Windows',
          },
          {
            'GPU + VRAM': 'RTX 4060 Ti 16GB',
            'New / Used Price (¥)': '— / ~¥115,000–127,000',
            'Best for': '16 GB on CUDA, used only',
          },
          {
            'GPU + VRAM': 'RTX 5060 Ti 16GB',
            'New / Used Price (¥)': '¥124,980 / —',
            'Best for': '16 GB on CUDA, new with warranty',
          },
          {
            'GPU + VRAM': 'RTX 3090 24GB',
            'New / Used Price (¥)': '— / ~¥188,000–235,000',
            'Best for': '30B-class models (check mining history; 350W)',
          },
        ],
        callouts: [
          {
            type: 'verdict',
            text: 'RTX 3060 12GB — Best for: first GPU build, 7B to 14B models, budget buyers. Skip if: you need models larger than 14B.',
          },
          {
            type: 'verdict',
            text: 'RTX 4060 Ti 16GB — Best for: a used 16 GB CUDA card. Skip if: you can add about ¥10,000 and buy a new RTX 5060 Ti 16GB with a warranty.',
          },
          {
            type: 'verdict',
            text: 'RX 7800 XT 16GB — Best for: the lowest price for 16 GB, with ROCm on Linux or Windows. Skip if: you prefer the CUDA ecosystem.',
          },
          {
            type: 'verdict',
            text: 'RTX 5060 Ti 16GB — Best for: buyers who want a new card with a warranty and 16 GB. Skip if: the RTX 3060 12GB already covers your model sizes.',
          },
          {
            type: 'warning',
            text: 'RTX 3090 24GB — used about ¥188,000–235,000 (read 26 December 2026). The 30 series was on sale during the 2021–22 mining boom, so a used card may have been used for mining. It also draws 350W (~¥2,604/month at ¥31/kWh). Buy only if you need 24 GB, can inspect the card and have a ventilated room.',
          },
        ],
        items: [
          'For GPU-free inference in Japan, see our [Japan mini PC guide](/prompt-bites/best-mini-pc-local-llm-japan).',
          'For the best Japanese-language models to run on these GPUs, see our [Japanese LLM models guide](/prompt-bites/best-japanese-language-models-local).',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.co.jp/s?k=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12GB',
            productCategory: 'gpu',
            label: 'Check RTX 3060 12GB price on Amazon.co.jp',
          },
          {
            url: 'https://www.tsukumo.co.jp/search/?keyword=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12GB',
            productCategory: 'gpu',
            label: 'Check RTX 3060 12GB price at Tsukumo (ツクモ)',
          },
          {
            url: 'https://www.dospara.co.jp/search/?keywords=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12GB',
            productCategory: 'gpu',
            label: 'Check RTX 3060 12GB price at Dospara (ドスパラ)',
          },
          {
            url: 'https://www.yodobashi.com/category/11010/11012/?searchWord=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12GB',
            productCategory: 'gpu',
            label: 'Check RTX 3060 12GB price at Yodobashi (ヨドバシ)',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=RTX+4060+Ti+16GB',
            productName: 'NVIDIA RTX 4060 Ti 16GB',
            productCategory: 'gpu',
            label: 'Check RTX 4060 Ti 16GB price on Amazon.co.jp',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=RX+7800+XT',
            productName: 'AMD RX 7800 XT 16GB',
            productCategory: 'gpu',
            label: 'Check RX 7800 XT price on Amazon.co.jp',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=RTX+5060+Ti+16GB',
            productName: 'NVIDIA RTX 5060 Ti 16 GB',
            productCategory: 'gpu',
            label: 'Check RTX 5060 Ti 16GB price on Amazon.co.jp',
          },
        ],
      },
      body2: {
        id: 'buying-guide',
        title: 'Japan Buying Guide',
        content: [
          '<strong>Japan offers two reliable buying channels for GPUs: new from authorized retailers (Amazon.co.jp, Tsukumo, Dospara, Yodobashi Camera) and used from Mercari, Yahoo Auctions, or Janpara in Akihabara.</strong> For first-time buyers, Akihabara has a decisive advantage: you can inspect the card in person, ask staff about compatibility, and walk out same day.',
          'New GPU retailers in Japan: Amazon.co.jp ships nationwide with next-day Prime delivery. Tsukumo (ツクモ) at 1-chome, Akihabara has the broadest stock and knowledgeable staff for LLM builds. Dospara (ドスパラ) Akihabara is strong on NVIDIA cards. Yodobashi Camera (ヨドバシカメラ) Multi Akiba carries all major brands with Yodobashi points.',
          'Used GPU sources: Mercari (メルカリ) and Yahoo! Auctions (Yahoo!オークション) offer the widest selection, and Dospara sells used cards. Janpara (じゃんぱら) is a used specialist, but on 26 December 2026 [its online shop was suspended after unauthorised access](https://www.janpara.co.jp/sale/search/result/?KEYWORDS=rtx3090). When buying used on Mercari: check the listing for 保証 (warranty) status, ask the seller if the GPU was used for マイニング (mining), and avoid listings without multiple clear photos of the actual card. A card used for mining may have run under load around the clock, so ask about its history and check fans and temperatures.',
          'Budget decision matrix: about ¥55,000 → used RTX 3060 12GB. About ¥70,000 → new RTX 3060 12GB. About ¥90,000 → used RX 7800 XT 16GB. About ¥125,000 → new RTX 5060 Ti 16GB. From about ¥190,000 → used RTX 3090 (only if you can inspect it and have a separate, ventilated room).',
          'Japan electricity cost note: Japan averages ¥31/kWh (as of 2026). At 8 hours of daily inference use: RTX 3060 12GB (170W) costs ~¥1,265/month. RTX 4060 Ti 16GB (165W) costs ~¥1,229/month. RTX 3090 24GB (350W) costs ~¥2,604/month. That is about ¥1,340/month more than the 3060 at the same usage; over a year of daily use the gap alone adds up to roughly ¥16,000, which is worth weighing against the RTX 3090\'s higher upfront price and used-market risk.',
          'For the broader context on GPU choices across all budgets, see our [best budget GPUs for local LLM guide](/local-llms/best-budget-gpus-local-llm). For AMD-specific GPU picks, see [best AMD GPUs for local LLM](/local-llms/best-amd-gpus-local-llm).',
        ],
        affiliateLinks: [
          {
            url: 'https://jp.mercari.com/search?keyword=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12GB (used)',
            productCategory: 'gpu',
            label: 'Search used RTX 3060 12GB on Mercari (メルカリ)',
          },
          {
            url: 'https://auctions.yahoo.co.jp/search/search?p=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12GB (used)',
            productCategory: 'gpu',
            label: 'Search used RTX 3060 12GB on Yahoo Auctions (Yahoo!オークション)',
          },
          {
            url: 'https://www.janpara.co.jp/sale/search/?KEYWORDS=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12GB (used)',
            productCategory: 'gpu',
            label: 'Search used RTX 3060 12GB at Janpara (じゃんぱら)',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'FAQ: Buying a GPU for Local LLMs in Japan',
        faqs: [
          {
            q: 'Which GPU is the best コスパ (value) for local LLMs in Japan in 2026?',
            a: 'The RTX 3060 12GB is the best コスパ pick: about ¥54,000 used or ¥69,800 new on 26 December 2026. Its 12 GB of VRAM holds 7B models and dense 12B–14B models at Q4, and CUDA works without extra setup. For 16 GB, a used RX 7800 XT (~¥86,000–93,000) is the cheapest option found, and a new RTX 5060 Ti 16GB (¥124,980) has a warranty. A used RTX 3090 24GB (~¥188,000–235,000) gives you 24 GB for 30B-class models, but it may have a mining history from 2021–22 and draws 350W.',
          },
          {
            q: 'What is the difference between the RTX 3060 12GB and 8GB versions?',
            a: 'The 8GB version can run most 7B models at Q4_K_M comfortably — a 7B model at that quantization needs roughly 4-5 GB of VRAM, which fits within 8GB even with typical context overhead. The real gap shows up higher: the 12GB version has enough headroom for 12B-14B models, longer context windows, and higher-quality Q5_K_M or Q8 quantization at 7B that the 8GB card handles less comfortably. For local LLMs the 12GB version is the more future-proof buy if your budget allows it, but the 8GB version is not unusable — it just runs out of headroom sooner as you move to bigger models or longer contexts.',
          },
          {
            q: 'Does Ollama work with AMD GPUs like the RX 7800 XT?',
            a: 'Yes. [Ollama\'s GPU documentation](https://docs.ollama.com/gpu) lists the RX 7800 XT for AMD ROCm on both Linux and Windows; on Windows it needs a current ROCm-capable AMD driver. Support in other local-AI tools varies, and NVIDIA CUDA is the more widely supported path, so for the simplest setup the RTX 3060 12GB or RTX 5060 Ti 16GB are easier choices.',
          },
          {
            q: 'What should I check when buying a GPU on Mercari (メルカリ)?',
            a: 'Check the listing for 保証 (warranty) status — ideally you want at least one month of remaining manufacturer warranty. Ask the seller directly whether the GPU was used for マイニング (mining). A mining card may have run at high load around the clock. Verify the seller\'s rating is above 95%, and only buy from listings with multiple clear photos showing the actual card (not stock photos). Avoid listings that say "動作確認済" (operation confirmed) without accompanying photos or any warranty details.',
          },
          {
            q: 'Can you use an eGPU with a MacBook for local LLM inference in Japan?',
            a: 'Not with Ollama on an Apple Silicon MacBook. [Apple supports external GPUs only on Intel Macs](https://support.apple.com/en-us/102363) and lists AMD Radeon cards only, so an RTX 3060 or 4060 Ti in an eGPU enclosure will not speed up Ollama or llama.cpp there. Tiny Corp\'s TinyGPU driver allows eGPU compute through tinygrad, not through Ollama. On Apple Silicon, more unified memory is the upgrade. See our [eGPU + MacBook Ollama guide](/prompt-bites/best-egpu-ollama-macbook).',
          },
          {
            q: 'What are the electricity costs for running a GPU in Japan?',
            a: 'Japan averages approximately ¥31/kWh in 2026. At 4 hours of daily inference use: RTX 3060 12GB (170W) costs ~¥632/month. RTX 4060 Ti 16GB (165W) costs ~¥615/month. RTX 3090 24GB (350W) costs ~¥1,302/month. At 8 hours/day, double those figures. The RTX 3090\'s high power draw makes it significantly more expensive to operate in Japan\'s high electricity cost environment — factor this into the total cost of ownership before buying.',
          },
        ],
      },
    },
  },

  de: {
    designSkin: 'hub',
    theme: 'Hardware Guides',
    heroImage: '/images/best-gpu-local-llm-japan-price-overview-hero-de.webp',
    title: 'Welche GPU bietet in Japan das beste Preis-Leistungs-Verhältnis für lokale LLMs?',
    seoTitle: 'Beste Preis-Leistungs-GPU für LLMs Japan 2026',
    metaDescription:
      'RTX 3060 12 GB: bestes Preis-Leistungs-Verhältnis für lokale LLMs in Japan, gebraucht ~310 €, neu ~405 € (26.12.2026). 16 GB: RX 7800 XT und RTX 5060 Ti.',
    publishDate: '2026-05-27',
    dateModified: '2026-11-30',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-02-27',
    current_models_mentioned: [],
    current_hardware_mentioned: ['RTX 3060 12GB', 'RX 7800 XT 16GB', 'RTX 4060 Ti 16GB', 'RTX 5060 Ti 16GB', 'RTX 3090 24GB'],
    educationalLevel: 'Intermediate',
    audience: 'In Japan lebende Käufer, die eine GPU für lokale LLM-Inferenz suchen',
    affiliateDisclosure: true,
    parentArticle: '/local-llms/best-budget-gpus-local-llm',
    siblingBites: ['best-ollama-models-rtx-3060-12gb', 'best-egpu-ollama-macbook'],
    is_living_page: false,
    readTime: '5 Min. Lesezeit',
    leadAnswerBlock:
      'In Japan bietet die RTX 3060 12 GB das beste Preis-Leistungs-Verhältnis: am 26. Dezember 2026 gebraucht rund 310 €, neu rund 405 €. Ihre 12 GB VRAM fassen 7B-Modelle und dichte 12B- bis 14B-Modelle in Q4; das [CUDA-Scoreboard von llama.cpp](https://github.com/ggml-org/llama.cpp/discussions/15013) mit Community-Einsendungen nennt für diese Karte 75,6 tok/s bei Llama 2 7B Q4_0. Wer 16 GB braucht, findet in einer gebrauchten RX 7800 XT (ab rund 495 €) die günstigste gefundene Option; eine neue RTX 5060 Ti 16 GB (rund 720 €) hat Garantie. Eine gebrauchte RTX 3090 24 GB kostet bei Privatverkäufern rund 1.085–1.355 € und kann zum Mining genutzt worden sein.',
    toc: [
      { label: 'GPUs nach Preisklasse in Japan', anchor: '#gpus-by-price' },
      { label: 'Einkaufsführer für Japan', anchor: '#buying-guide' },
      { label: 'FAQ', anchor: '#faq' },
    ],
    intro:
      'GPU-Preise in Japan enthalten 10 % Verbrauchsteuer und ändern sich oft. Dieser Leitfaden vergleicht fünf GPUs für lokale LLMs zu Preisen, die am 26. Dezember 2026 bei japanischen Preisportalen, Gebrauchtangeboten und Auktionsergebnissen abgelesen wurden. Die Euro-Beträge sind zum Kurs dieses Tages umgerechnet.',
    quickAnswerTop: {
      de: {
        question: 'Welche GPU bietet in Japan das beste Preis-Leistungs-Verhältnis für lokale LLMs?',
        answer:
          'Zu den am 26. Dezember 2026 abgelesenen Preisen bietet die RTX 3060 12 GB in Japan das beste Preis-Leistungs-Verhältnis: gebraucht rund 310 €, neu rund 405 €. Sie fasst 7B-Modelle und dichte 12B- bis 14B-Modelle in Q4, und CUDA läuft ohne zusätzliche Einrichtung.',
        bullets: [
          'RTX 3060 12 GB: ~310 € gebraucht / ~405 € neu — bestes Preis-Leistungs-Verhältnis für 7B- bis 14B-Modelle.',
          'RX 7800 XT 16 GB: ~495–535 € gebraucht — günstigste gefundene 16-GB-Karte, AMD ROCm.',
          'RTX 5060 Ti 16 GB: ~720 € neu — 16 GB mit Garantie; eine gebrauchte RTX 4060 Ti 16 GB (~665–735 €) spart wenig.',
          'RTX 3090 24 GB: ~1.085–1.355 € gebraucht — Mining-Vorgeschichte möglich, 350 W (~2.604 ¥/Monat).',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Beste Wahl: RTX 3060 12 GB für ~310 € gebraucht / ~405 € neu (26. Dezember 2026) — 7B-Modelle und dichte 12B- bis 14B-Modelle in Q4',
          '16 GB mit Garantie: RTX 5060 Ti 16 GB neu für ~720 €',
          'Günstigste gefundene 16-GB-Karte: gebrauchte RX 7800 XT für ~495–535 €, AMD ROCm unter Linux und Windows',
          'RTX 3090 24 GB: nur gebraucht, ~1.085–1.355 €; 350 W kosten ~2.604 ¥/Monat bei ¥31/kWh',
          'Gebrauchtmarkt: Mercari (メルカリ), Yahoo Auctions (Yahoo!オークション), Gebrauchtware bei Dospara (ドスパラ)',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Die RTX 3060 12 GB, gebraucht rund 310 € oder neu rund 405 €, bietet in Japan das beste Preis-Leistungs-Verhältnis für lokale LLMs.',
          },
          {
            type: 'plain-terms',
            text: 'Die RTX 3060 12 GB fasst 7B-Modelle und dichte 12B- bis 14B-Modelle in Q4. Am 26. Dezember 2026 kostete sie gebraucht bei Dospara rund 310 € und neu rund 405 €.',
          },
        ],
      },
      body1: {
        id: 'gpus-by-price',
        title: 'GPUs nach Preisklasse in Japan',
        content: [
          '<strong>GPU-Preise in Japan enthalten 10 % Verbrauchsteuer und ändern sich oft. Die fünf Karten unten reichen von rund 310 € gebraucht (RTX 3060 12 GB) bis rund 1.355 € gebraucht (RTX 3090 24 GB).</strong>',
          'Die Preise wurden am 26. Dezember 2026 abgelesen und zum Tageskurs in Euro umgerechnet. Neu: [gpuprix RTX 3060](https://gpuprix.com/ja/japan/gpus/geforce-rtx-3060-12gb), [RTX 5060 Ti 16 GB](https://gpuprix.com/ja/japan/gpus/geforce-rtx-5060-ti-16gb), [RTX 4060 Ti 16 GB](https://gpuprix.com/ja/japan/gpus/geforce-rtx-4060-ti-16gb), [RX 7800 XT](https://gpuprix.com/ja/japan/gpus/radeon-rx-7800-xt). Gebraucht: Dospara-Angebote zur [RTX 3060](https://www.dospara.co.jp/products/all-item?q=RTX3060+12GB), [RTX 4060 Ti](https://www.dospara.co.jp/products/all-item?q=RTX+4060+Ti+16GB) und [RX 7800 XT](https://www.dospara.co.jp/products/all-item?q=RX7800XT). Für die RTX 3090 [zeigte Dospara keine Karte](https://www.dospara.co.jp/products/all-item?q=RTX3090+24GB); die Spanne stammt aus Angeboten bei [price-rank](https://price-rank.com/p/9362?condition=used) (ab 234.500 ¥) und [Yahoo-Auktionsergebnissen vom 13.–16. November 2026](https://corespec-pc.com/column_used_gpu_risk.html) (188.000–230.000 ¥). RTX 4060 Ti und RX 7800 XT sind neu nur noch als Restbestand für rund 1.300 € zu haben, daher stehen dort nur Gebrauchtpreise. Für die RTX 5060 Ti wurde kein Gebrauchtpreis verifiziert.',
        ],
        columns: ['GPU + VRAM', 'Neu / Gebraucht (€)', 'Geeignet für'],
        rows: [
          {
            'GPU + VRAM': 'RTX 3060 12GB',
            'Neu / Gebraucht (€)': '~405 € / ~310 €',
            'Geeignet für': '7B- bis 14B-Modelle, bestes Preis-Leistungs-Verhältnis',
          },
          {
            'GPU + VRAM': 'RX 7800 XT 16GB',
            'Neu / Gebraucht (€)': '— / ~495–535 €',
            'Geeignet für': 'Günstigste 16-GB-Karte, AMD ROCm unter Linux und Windows',
          },
          {
            'GPU + VRAM': 'RTX 4060 Ti 16GB',
            'Neu / Gebraucht (€)': '— / ~665–735 €',
            'Geeignet für': '16 GB mit CUDA, nur gebraucht',
          },
          {
            'GPU + VRAM': 'RTX 5060 Ti 16GB',
            'Neu / Gebraucht (€)': '~720 € / —',
            'Geeignet für': '16 GB mit CUDA, neu mit Garantie',
          },
          {
            'GPU + VRAM': 'RTX 3090 24GB',
            'Neu / Gebraucht (€)': '— / ~1.085–1.355 €',
            'Geeignet für': 'Modelle der 30B-Klasse (Mining-Vorgeschichte prüfen; 350 W)',
          },
        ],
        callouts: [
          {
            type: 'verdict',
            text: 'RTX 3060 12 GB — Geeignet für: Erstbuild, 7B- bis 14B-Modelle, Budget-Käufer. Meiden, wenn: Sie Modelle über 14B benötigen.',
          },
          {
            type: 'verdict',
            text: 'RTX 4060 Ti 16 GB — Geeignet für: eine gebrauchte 16-GB-Karte mit CUDA. Meiden, wenn: Sie rund 60 € drauflegen und eine neue RTX 5060 Ti 16 GB mit Garantie kaufen können.',
          },
          {
            type: 'verdict',
            text: 'RX 7800 XT 16 GB — Geeignet für: den niedrigsten Preis für 16 GB, mit ROCm unter Linux oder Windows. Meiden, wenn: Sie das CUDA-Ökosystem bevorzugen.',
          },
          {
            type: 'verdict',
            text: 'RTX 5060 Ti 16 GB — Geeignet für: Käufer, die eine neue Karte mit Garantie und 16 GB wollen. Meiden, wenn: die RTX 3060 12 GB Ihre Modellgrößen bereits abdeckt.',
          },
          {
            type: 'warning',
            text: 'RTX 3090 24 GB — gebraucht rund 1.085–1.355 € (Stand 26. Dezember 2026). Die 30er-Serie war im Mining-Boom 2021–22 im Handel, eine gebrauchte Karte kann also zum Mining genutzt worden sein. Zudem 350 W (~2.604 ¥/Monat bei ¥31/kWh). Nur kaufen, wenn Sie 24 GB brauchen, die Karte prüfen können und ein belüftetes Zimmer haben.',
          },
        ],
        items: [
          'Für GPU-freie Inferenz in Japan via Mini-PC: [Japan Mini-PC-Leitfaden](/de/prompt-bites/best-mini-pc-local-llm-japan).',
          'Für die besten japanischsprachigen Modelle auf diesen GPUs: [Japanische LLM-Modelle](/de/prompt-bites/best-japanese-language-models-local).',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.co.jp/s?k=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB',
            productCategory: 'gpu',
            label: 'RTX 3060 12 GB Preis auf Amazon.co.jp prüfen',
          },
          {
            url: 'https://www.tsukumo.co.jp/search/?keyword=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB',
            productCategory: 'gpu',
            label: 'RTX 3060 12 GB Preis bei Tsukumo (ツクモ) prüfen',
          },
          {
            url: 'https://www.dospara.co.jp/search/?keywords=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB',
            productCategory: 'gpu',
            label: 'RTX 3060 12 GB Preis bei Dospara (ドスパラ) prüfen',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=RTX+4060+Ti+16GB',
            productName: 'NVIDIA RTX 4060 Ti 16 GB',
            productCategory: 'gpu',
            label: 'RTX 4060 Ti 16 GB Preis auf Amazon.co.jp prüfen',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=RTX+5060+Ti+16GB',
            productName: 'NVIDIA RTX 5060 Ti 16 GB',
            productCategory: 'gpu',
            label: 'RTX 5060 Ti 16 GB Preis auf Amazon.co.jp prüfen',
          },
        ],
      },
      body2: {
        id: 'buying-guide',
        title: 'Einkaufsführer für Japan',
        content: [
          '<strong>Japan bietet zwei zuverlässige Kaufkanäle für GPUs: neu bei autorisierten Händlern (Amazon.co.jp, Tsukumo, Dospara, Yodobashi Camera) und gebraucht bei Mercari, Yahoo Auctions oder Janpara in Akihabara.</strong> Für Erstkäufer hat Akihabara einen entscheidenden Vorteil: Sie können die Karte persönlich begutachten, das Personal zu Kompatibilität befragen und noch am selben Tag ausliefern lassen.',
          'Neue GPU-Händler in Japan: Amazon.co.jp liefert bundesweit per Prime am nächsten Tag. Tsukumo (ツクモ) in der 1-chome Akihabara hat das breiteste Sortiment und kenntnisreiches Personal für LLM-Builds. Dospara (ドスパラ) Akihabara ist stark bei NVIDIA-Karten. Yodobashi Camera (ヨドバシカメラ) Multi Akiba führt alle großen Marken mit Yodobashi-Punkten.',
          'Quellen für gebrauchte GPUs: Mercari (メルカリ) und Yahoo! Auctions (Yahoo!オークション) bieten die größte Auswahl, und Dospara verkauft Gebrauchtkarten. Janpara (じゃんぱら) ist ein Gebrauchtspezialist, doch am 26. Dezember 2026 [war sein Online-Shop nach einem unbefugten Zugriff ausgesetzt](https://www.janpara.co.jp/sale/search/result/?KEYWORDS=rtx3090). Beim Kauf auf Mercari: Prüfen Sie den 保証-Status (Garantie), fragen Sie, ob die GPU zum マイニング (Mining) genutzt wurde, und meiden Sie Angebote ohne mehrere klare Fotos der tatsächlichen Karte. Eine zum Mining genutzte Karte kann rund um die Uhr unter Last gelaufen sein; fragen Sie nach der Vorgeschichte und prüfen Sie Lüfter und Temperaturen.',
          'Budget-Entscheidungsmatrix (EUR-Äquivalente): rund 320 € → gebrauchte RTX 3060 12 GB. Rund 405 € → neue RTX 3060 12 GB. Rund 520 € → gebrauchte RX 7800 XT 16 GB. Rund 720 € → neue RTX 5060 Ti 16 GB. Ab rund 1.100 € → gebrauchte RTX 3090 (nur wenn Sie die Karte prüfen können und ein separates, belüftetes Zimmer haben).',
          'Stromkosten in Japan: Japan durchschnittlich ¥31/kWh (2026). Bei 8 Stunden täglicher Inferenz: RTX 3060 12 GB (170 W) ~¥1.265/Monat. RTX 4060 Ti 16 GB (165 W) ~¥1.229/Monat. RTX 3090 24 GB (350 W) ~¥2.604/Monat. Das sind rund ¥1.340 pro Monat mehr als bei der 3060, bei täglicher Nutzung etwa ¥16.000 im Jahr.',
          'Für die Übersicht aller GPU-Klassen: [Beste Budget-GPUs für lokale LLMs](/local-llms/best-budget-gpus-local-llm). Für AMD-spezifische Auswahl: [Beste AMD-GPUs für lokale LLMs](/local-llms/best-amd-gpus-local-llm).',
        ],
        affiliateLinks: [
          {
            url: 'https://jp.mercari.com/search?keyword=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB (gebraucht)',
            productCategory: 'gpu',
            label: 'Gebrauchte RTX 3060 12 GB auf Mercari (メルカリ) suchen',
          },
          {
            url: 'https://auctions.yahoo.co.jp/search/search?p=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB (gebraucht)',
            productCategory: 'gpu',
            label: 'Gebrauchte RTX 3060 12 GB auf Yahoo Auctions (Yahoo!オークション) suchen',
          },
          {
            url: 'https://www.janpara.co.jp/sale/search/?KEYWORDS=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB (gebraucht)',
            productCategory: 'gpu',
            label: 'Gebrauchte RTX 3060 12 GB bei Janpara (じゃんぱら) suchen',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'FAQ: GPU für lokale LLMs in Japan kaufen',
        faqs: [
          {
            q: 'Welche GPU bietet 2026 das beste Preis-Leistungs-Verhältnis für lokale LLMs in Japan?',
            a: 'Die RTX 3060 12 GB hat das beste Preis-Leistungs-Verhältnis: am 26. Dezember 2026 gebraucht rund 310 €, neu rund 405 €. Ihre 12 GB VRAM fassen 7B-Modelle und dichte 12B- bis 14B-Modelle in Q4, und CUDA läuft ohne zusätzliche Einrichtung. Für 16 GB ist eine gebrauchte RX 7800 XT (~495–535 €) die günstigste gefundene Option; eine neue RTX 5060 Ti 16 GB (~720 €) hat Garantie. Eine gebrauchte RTX 3090 24 GB (~1.085–1.355 €) bietet 24 GB für Modelle der 30B-Klasse, kann aber eine Mining-Vorgeschichte aus 2021–22 haben und zieht 350 W.',
          },
          {
            q: 'Was ist der Unterschied zwischen RTX 3060 12 GB und 8 GB?',
            a: 'Die 8-GB-Version kann die meisten 7B-Modelle bei Q4_K_M-Quantisierung problemlos ausführen — ein 7B-Modell benötigt bei dieser Quantisierung nur etwa 4-5 GB VRAM, was selbst mit typischem Kontext-Overhead in 8 GB passt. Der eigentliche Unterschied zeigt sich weiter oben: Die 12-GB-Version hat genug Spielraum für 12B-14B-Modelle, längere Kontextfenster und höherwertige Q5_K_M- oder Q8-Quantisierung bei 7B, womit die 8-GB-Karte weniger komfortabel zurechtkommt. Für lokale LLMs ist die 12-GB-Version die zukunftssicherere Wahl, wenn das Budget es zulässt — die 8-GB-Version ist aber keineswegs unbrauchbar, sie stößt nur früher an ihre Grenzen bei größeren Modellen oder längeren Kontexten.',
          },
          {
            q: 'Funktioniert Ollama mit AMD-GPUs wie der RX 7800 XT?',
            a: 'Ja. Die [GPU-Dokumentation von Ollama](https://docs.ollama.com/gpu) führt die RX 7800 XT für AMD ROCm unter Linux und Windows auf; unter Windows ist ein aktueller ROCm-fähiger AMD-Treiber nötig. In anderen lokalen KI-Tools ist die Unterstützung unterschiedlich, und NVIDIA CUDA ist der breiter unterstützte Weg. Für die einfachste Einrichtung sind RTX 3060 12 GB oder RTX 5060 Ti 16 GB die bessere Wahl.',
          },
          {
            q: 'Worauf achten beim Kauf auf Mercari (メルカリ)?',
            a: 'Listing auf 保証 (Garantie)-Status prüfen — mindestens ein Monat Herstellergarantie ist wünschenswert. Den Verkäufer direkt fragen, ob die GPU für マイニング (Mining) genutzt wurde. Eine Mining-Karte kann rund um die Uhr unter hoher Last gelaufen sein. Verkäuferbewertung sollte über 95 % liegen; nur bei Listings mit mehreren klaren Fotos der echten Karte kaufen.',
          },
          {
            q: 'Kann man ein eGPU mit einem MacBook für lokale LLM-Inferenz nutzen?',
            a: 'Mit Ollama auf einem MacBook mit Apple Silicon nicht. [Apple unterstützt externe GPUs nur auf Intel-Macs](https://support.apple.com/en-us/102363) und nennt nur AMD-Radeon-Karten; eine RTX 3060 oder 4060 Ti im eGPU-Gehäuse beschleunigt dort weder Ollama noch llama.cpp. Der TinyGPU-Treiber von Tiny Corp ermöglicht eGPU-Berechnungen über tinygrad, nicht über Ollama. Auf Apple Silicon ist mehr gemeinsamer Arbeitsspeicher das sinnvolle Upgrade. Mehr dazu im [eGPU- und MacBook-Leitfaden für Ollama](/de/prompt-bites/best-egpu-ollama-macbook).',
          },
          {
            q: 'Was sind die Stromkosten für GPU-Betrieb in Japan?',
            a: 'Japan durchschnittlich ca. ¥31/kWh (2026). Bei 4 Stunden täglicher Inferenz: RTX 3060 12 GB (170 W) ~¥632/Monat. RTX 4060 Ti 16 GB (165 W) ~¥615/Monat. RTX 3090 24 GB (350 W) ~¥1.302/Monat. Bei 8 Stunden/Tag verdoppeln sich diese Werte. Diese Kosten bei der Gesamtbetriebskostenrechnung berücksichtigen.',
          },
        ],
      },
    },
  },

  fr: {
    designSkin: 'hub',
    theme: 'Hardware Guides',
    heroImage: '/images/best-gpu-local-llm-japan-price-overview-hero-fr.webp',
    title: 'Quel est le GPU au meilleur rapport qualité-prix pour LLM locaux au Japon ?',
    seoTitle: 'Meilleur GPU qualité-prix LLM Japon 2026 : RTX 3060–3090',
    metaDescription:
      'RTX 3060 12 Go : meilleur rapport qualité-prix pour les LLM locaux au Japon, ~310 € d\'occasion, ~405 € neuve (26/12/2026). 16 Go : RX 7800 XT, RTX 5060 Ti.',
    publishDate: '2026-05-27',
    dateModified: '2026-11-30',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-02-27',
    current_models_mentioned: [],
    current_hardware_mentioned: ['RTX 3060 12GB', 'RX 7800 XT 16GB', 'RTX 4060 Ti 16GB', 'RTX 5060 Ti 16GB', 'RTX 3090 24GB'],
    educationalLevel: 'Intermediate',
    audience: 'Utilisateurs résidant au Japon qui achètent un GPU pour l\'inférence LLM locale',
    affiliateDisclosure: true,
    parentArticle: '/local-llms/best-budget-gpus-local-llm',
    siblingBites: ['best-ollama-models-rtx-3060-12gb', 'best-egpu-ollama-macbook'],
    is_living_page: false,
    readTime: '5 min de lecture',
    leadAnswerBlock:
      'Au Japon, la RTX 3060 12 Go offre le meilleur rapport qualité-prix : le 26 décembre 2026, environ 310 € d\'occasion et 405 € neuve. Ses 12 Go de VRAM contiennent des modèles 7B et des modèles denses de 12B à 14B en Q4 ; le [tableau CUDA de llama.cpp](https://github.com/ggml-org/llama.cpp/discussions/15013), alimenté par la communauté, indique 75,6 tok/s pour Llama 2 7B Q4_0 sur cette carte. S\'il vous faut 16 Go, une RX 7800 XT d\'occasion (à partir d\'environ 495 €) est l\'option la moins chère trouvée, et une RTX 5060 Ti 16 Go neuve (environ 720 €) est garantie. Une RTX 3090 24 Go d\'occasion coûte environ 1 085 à 1 355 € chez des particuliers et peut avoir servi au minage.',
    toc: [
      { label: 'GPU par gamme de prix au Japon', anchor: '#gpus-by-price' },
      { label: 'Guide d\'achat au Japon', anchor: '#buying-guide' },
      { label: 'FAQ', anchor: '#faq' },
    ],
    intro:
      'Les prix des GPU au Japon incluent une taxe à la consommation de 10 % et changent souvent. Ce guide compare cinq GPU pour les LLM locaux à des prix relevés le 26 décembre 2026 sur des comparateurs japonais, des annonces d\'occasion et des résultats d\'enchères. Les montants en euros sont convertis au taux de ce jour.',
    quickAnswerTop: {
      fr: {
        question: 'Quel est le GPU au meilleur rapport qualité-prix pour LLM locaux au Japon ?',
        answer:
          'Aux prix relevés le 26 décembre 2026, la RTX 3060 12 Go offre le meilleur rapport qualité-prix au Japon : environ 310 € d\'occasion ou 405 € neuve. Elle contient des modèles 7B et des modèles denses de 12B à 14B en Q4, et CUDA fonctionne sans configuration supplémentaire.',
        bullets: [
          'RTX 3060 12 Go : ~310 € d\'occasion / ~405 € neuve — meilleur rapport qualité-prix pour les modèles 7B à 14B.',
          'RX 7800 XT 16 Go : ~495–535 € d\'occasion — carte 16 Go la moins chère trouvée, AMD ROCm.',
          'RTX 5060 Ti 16 Go : ~720 € neuve — 16 Go avec garantie ; une RTX 4060 Ti 16 Go d\'occasion (~665–735 €) fait peu économiser.',
          'RTX 3090 24 Go : ~1 085–1 355 € d\'occasion — passé de minage possible et 350 W (~2 604 ¥/mois).',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Meilleur choix : RTX 3060 12 Go à ~310 € d\'occasion / ~405 € neuve (26 décembre 2026) — modèles 7B et modèles denses de 12B à 14B en Q4',
          '16 Go avec garantie : RTX 5060 Ti 16 Go neuve à ~720 €',
          'Carte 16 Go la moins chère trouvée : RX 7800 XT d\'occasion à ~495–535 €, AMD ROCm sous Linux et Windows',
          'RTX 3090 24 Go : occasion uniquement, ~1 085–1 355 € ; 350 W coûtent ~2 604 ¥/mois à ¥31/kWh',
          'Marché de l\'occasion : Mercari (メルカリ), Yahoo Auctions (Yahoo!オークション), stock d\'occasion de Dospara (ドスパラ)',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'La RTX 3060 12 Go, à environ 310 € d\'occasion ou 405 € neuve, offre le meilleur rapport qualité-prix pour les LLM locaux au Japon.',
          },
          {
            type: 'plain-terms',
            text: 'La RTX 3060 12 Go contient des modèles 7B et des modèles denses de 12B à 14B en Q4. Le 26 décembre 2026, elle coûtait environ 310 € d\'occasion chez Dospara et 405 € neuve.',
          },
        ],
      },
      body1: {
        id: 'gpus-by-price',
        title: 'GPU par gamme de prix au Japon',
        content: [
          '<strong>Les prix des GPU au Japon incluent une taxe à la consommation de 10 % et changent souvent. Les cinq cartes ci-dessous vont d\'environ 310 € d\'occasion (RTX 3060 12 Go) à environ 1 355 € d\'occasion (RTX 3090 24 Go).</strong>',
          'Les prix ont été relevés le 26 décembre 2026 et convertis en euros au taux du jour. Neuf : [gpuprix RTX 3060](https://gpuprix.com/ja/japan/gpus/geforce-rtx-3060-12gb), [RTX 5060 Ti 16 Go](https://gpuprix.com/ja/japan/gpus/geforce-rtx-5060-ti-16gb), [RTX 4060 Ti 16 Go](https://gpuprix.com/ja/japan/gpus/geforce-rtx-4060-ti-16gb), [RX 7800 XT](https://gpuprix.com/ja/japan/gpus/radeon-rx-7800-xt). Occasion : annonces Dospara pour la [RTX 3060](https://www.dospara.co.jp/products/all-item?q=RTX3060+12GB), la [RTX 4060 Ti](https://www.dospara.co.jp/products/all-item?q=RTX+4060+Ti+16GB) et la [RX 7800 XT](https://www.dospara.co.jp/products/all-item?q=RX7800XT). Pour la RTX 3090, [Dospara n\'affichait aucune carte](https://www.dospara.co.jp/products/all-item?q=RTX3090+24GB) ; la fourchette vient des annonces de [price-rank](https://price-rank.com/p/9362?condition=used) (à partir de 234 500 ¥) et des [résultats d\'enchères Yahoo du 13 au 16 novembre 2026](https://corespec-pc.com/column_used_gpu_risk.html) (188 000–230 000 ¥). La RTX 4060 Ti et la RX 7800 XT ne restent neuves qu\'en fin de stock à environ 1 300 €, d\'où l\'affichage des seuls prix d\'occasion. Aucun prix d\'occasion de la RTX 5060 Ti n\'a été vérifié.',
        ],
        columns: ['GPU + VRAM', 'Neuve / Occasion (€)', 'Idéal pour'],
        rows: [
          {
            'GPU + VRAM': 'RTX 3060 12GB',
            'Neuve / Occasion (€)': '~405 € / ~310 €',
            'Idéal pour': 'Modèles 7B à 14B, meilleur rapport qualité-prix',
          },
          {
            'GPU + VRAM': 'RX 7800 XT 16GB',
            'Neuve / Occasion (€)': '— / ~495–535 €',
            'Idéal pour': 'Carte 16 Go la moins chère, AMD ROCm sous Linux et Windows',
          },
          {
            'GPU + VRAM': 'RTX 4060 Ti 16GB',
            'Neuve / Occasion (€)': '— / ~665–735 €',
            'Idéal pour': '16 Go avec CUDA, occasion uniquement',
          },
          {
            'GPU + VRAM': 'RTX 5060 Ti 16GB',
            'Neuve / Occasion (€)': '~720 € / —',
            'Idéal pour': '16 Go avec CUDA, neuve avec garantie',
          },
          {
            'GPU + VRAM': 'RTX 3090 24GB',
            'Neuve / Occasion (€)': '— / ~1 085–1 355 €',
            'Idéal pour': 'Modèles de classe 30B (vérifiez le passé de minage ; 350 W)',
          },
        ],
        callouts: [
          {
            type: 'verdict',
            text: 'RTX 3060 12 Go — Idéal pour : premier build GPU, modèles 7B à 14B, petits budgets. À éviter si : vous avez besoin de modèles de plus de 14B.',
          },
          {
            type: 'verdict',
            text: 'RTX 4060 Ti 16 Go — Idéal pour : une carte 16 Go CUDA d\'occasion. À éviter si : vous pouvez ajouter environ 60 € et acheter une RTX 5060 Ti 16 Go neuve et garantie.',
          },
          {
            type: 'verdict',
            text: 'RX 7800 XT 16 Go — Idéal pour : le prix le plus bas pour 16 Go, avec ROCm sous Linux ou Windows. À éviter si : vous préférez l\'écosystème CUDA.',
          },
          {
            type: 'verdict',
            text: 'RTX 5060 Ti 16 Go — Idéal pour : ceux qui veulent une carte neuve, garantie, avec 16 Go. À éviter si : la RTX 3060 12 Go couvre déjà vos tailles de modèles.',
          },
          {
            type: 'warning',
            text: 'RTX 3090 24 Go — d\'occasion environ 1 085–1 355 € (relevé le 26 décembre 2026). La série 30 était en vente pendant le boom du minage 2021–22, une carte d\'occasion peut donc avoir servi au minage. Elle consomme aussi 350 W (~2 604 ¥/mois à ¥31/kWh). N\'achetez que si vous avez besoin de 24 Go, pouvez inspecter la carte et disposez d\'une pièce ventilée.',
          },
        ],
        items: [
          'Pour une inférence sans GPU via mini PC au Japon : [guide mini PC Japon](/fr/prompt-bites/best-mini-pc-local-llm-japan).',
          'Pour les meilleurs modèles en langue japonaise sur ces GPU : [guide modèles LLM japonais](/fr/prompt-bites/best-japanese-language-models-local).',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.co.jp/s?k=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 Go',
            productCategory: 'gpu',
            label: 'Vérifier le prix RTX 3060 12 Go sur Amazon.co.jp',
          },
          {
            url: 'https://www.tsukumo.co.jp/search/?keyword=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 Go',
            productCategory: 'gpu',
            label: 'Vérifier le prix RTX 3060 12 Go chez Tsukumo (ツクモ)',
          },
          {
            url: 'https://www.dospara.co.jp/search/?keywords=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 Go',
            productCategory: 'gpu',
            label: 'Vérifier le prix RTX 3060 12 Go chez Dospara (ドスパラ)',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=RTX+4060+Ti+16GB',
            productName: 'NVIDIA RTX 4060 Ti 16 Go',
            productCategory: 'gpu',
            label: 'Vérifier le prix RTX 4060 Ti 16 Go sur Amazon.co.jp',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=RTX+5060+Ti+16GB',
            productName: 'NVIDIA RTX 5060 Ti 16 GB',
            productCategory: 'gpu',
            label: 'Vérifier le prix RTX 5060 Ti 16 Go sur Amazon.co.jp',
          },
        ],
      },
      body2: {
        id: 'buying-guide',
        title: 'Guide d\'achat au Japon',
        content: [
          '<strong>Le Japon offre deux canaux d\'achat fiables pour les GPU : neufs chez des revendeurs agréés (Amazon.co.jp, Tsukumo, Dospara, Yodobashi Camera) et d\'occasion sur Mercari, Yahoo Auctions ou chez Janpara à Akihabara.</strong> Pour les primo-acheteurs, Akihabara présente un avantage décisif : vous pouvez inspecter la carte en personne, interroger le personnel sur la compatibilité et repartir le jour même.',
          'Revendeurs de GPU neufs au Japon : Amazon.co.jp livre partout au Japon en Prime J+1. Tsukumo (ツクモ) au 1-chome d\'Akihabara propose le plus grand stock et un personnel expert pour les builds LLM. Dospara (ドスパラ) Akihabara est fort sur les cartes NVIDIA. Yodobashi Camera (ヨドバシカメラ) Multi Akiba couvre toutes les grandes marques avec des points Yodobashi.',
          'Sources de GPU d\'occasion : Mercari (メルカリ) et Yahoo! Auctions (Yahoo!オークション) offrent le plus large choix, et Dospara vend des cartes d\'occasion. Janpara (じゃんぱら) est un spécialiste de l\'occasion, mais le 26 décembre 2026 [sa boutique en ligne était suspendue après un accès non autorisé](https://www.janpara.co.jp/sale/search/result/?KEYWORDS=rtx3090). Pour un achat sur Mercari : vérifiez la mention 保証 (garantie), demandez si le GPU a servi au マイニング (minage) et évitez les annonces sans plusieurs photos nettes de la carte réelle. Une carte utilisée pour le minage a pu tourner en charge jour et nuit : demandez son historique et contrôlez ventilateurs et températures.',
          'Matrice de décision budgétaire (équivalents EUR) : environ 320 € → RTX 3060 12 Go d\'occasion. Environ 405 € → RTX 3060 12 Go neuve. Environ 520 € → RX 7800 XT 16 Go d\'occasion. Environ 720 € → RTX 5060 Ti 16 Go neuve. À partir d\'environ 1 100 € → RTX 3090 d\'occasion (uniquement si vous pouvez inspecter la carte et disposez d\'une pièce dédiée et ventilée).',
          'Coût de l\'électricité au Japon : moyenne ¥31/kWh (2026). À 8 heures d\'inférence quotidienne : RTX 3060 12 Go (170 W) ~¥1 265/mois. RTX 4060 Ti 16 Go (165 W) ~¥1 229/mois. RTX 3090 24 Go (350 W) ~¥2 604/mois. Soit environ ¥1 340 de plus par mois que la 3060, autour de ¥16 000 par an en usage quotidien.',
          'Pour la vue d\'ensemble de toutes les gammes de GPU : [meilleurs GPU budget pour LLM local](/local-llms/best-budget-gpus-local-llm). Pour les GPU AMD : [meilleurs GPU AMD pour LLM local](/local-llms/best-amd-gpus-local-llm).',
        ],
        affiliateLinks: [
          {
            url: 'https://jp.mercari.com/search?keyword=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 Go (d\'occasion)',
            productCategory: 'gpu',
            label: 'Chercher RTX 3060 12 Go d\'occasion sur Mercari (メルカリ)',
          },
          {
            url: 'https://auctions.yahoo.co.jp/search/search?p=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 Go (d\'occasion)',
            productCategory: 'gpu',
            label: 'Chercher RTX 3060 12 Go d\'occasion sur Yahoo Auctions (Yahoo!オークション)',
          },
          {
            url: 'https://www.janpara.co.jp/sale/search/?KEYWORDS=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 Go (d\'occasion)',
            productCategory: 'gpu',
            label: 'Chercher RTX 3060 12 Go d\'occasion chez Janpara (じゃんぱら)',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'FAQ : acheter un GPU pour LLM local au Japon',
        faqs: [
          {
            q: 'Quelle est la différence entre la RTX 3060 12 Go et la version 8 Go ?',
            a: 'La version 8 Go peut exécuter la plupart des modèles 7B en quantification Q4_K_M sans problème — un modèle 7B à cette quantification nécessite environ 4-5 Go de VRAM, ce qui tient dans 8 Go même avec l\'overhead de contexte habituel. La vraie différence apparaît plus haut : la version 12 Go a assez de marge pour des modèles 13B-14B, des fenêtres de contexte plus longues et une quantification Q5_K_M ou Q8 de meilleure qualité en 7B, que la carte 8 Go gère moins confortablement. Pour les LLM locaux, la version 12 Go est l\'achat le plus pérenne si le budget le permet, mais la version 8 Go n\'est pas inutilisable — elle manque simplement de marge plus tôt sur des modèles plus gros ou des contextes plus longs.',
          },
          {
            q: 'Ollama fonctionne-t-il avec les GPU AMD comme la RX 7800 XT ?',
            a: 'Oui. La [documentation GPU d\'Ollama](https://docs.ollama.com/gpu) liste la RX 7800 XT pour AMD ROCm sous Linux et Windows ; sous Windows, il faut un pilote AMD récent compatible ROCm. La prise en charge varie dans les autres outils d\'IA locale, et NVIDIA CUDA reste la voie la plus largement prise en charge : pour l\'installation la plus simple, la RTX 3060 12 Go ou la RTX 5060 Ti 16 Go sont préférables.',
          },
          {
            q: 'Que vérifier lors d\'un achat sur Mercari (メルカリ) ?',
            a: 'Vérifiez le statut 保証 (garantie) dans l\'annonce — au moins un mois de garantie fabricant est souhaitable. Demandez directement au vendeur si le GPU a été utilisé pour le マイニング (minage). Une carte de minage peut avoir tourné en continu à forte charge. La note du vendeur doit dépasser 95 % ; n\'achetez qu\'aux annonces avec plusieurs photos nettes de la vraie carte.',
          },
          {
            q: 'Peut-on utiliser un eGPU avec un MacBook pour l\'inférence LLM locale au Japon ?',
            a: 'Pas avec Ollama sur un MacBook Apple Silicon. [Apple ne prend en charge les GPU externes que sur les Mac Intel](https://support.apple.com/en-us/102363) et ne cite que des cartes AMD Radeon : une RTX 3060 ou 4060 Ti dans un boîtier eGPU n\'y accélère ni Ollama ni llama.cpp. Le pilote TinyGPU de Tiny Corp permet le calcul sur eGPU via tinygrad, pas via Ollama. Sur Apple Silicon, la bonne évolution est davantage de mémoire unifiée. Voir notre [guide eGPU + MacBook pour Ollama](/fr/prompt-bites/best-egpu-ollama-macbook).',
          },
          {
            q: 'Quels sont les coûts en électricité pour faire fonctionner un GPU au Japon ?',
            a: 'Le Japon facture en moyenne environ ¥31/kWh (2026). À 4 heures d\'inférence quotidienne : RTX 3060 12 Go (170 W) ~¥632/mois. RTX 4060 Ti 16 Go (165 W) ~¥615/mois. RTX 3090 24 Go (350 W) ~¥1 302/mois. À 8 h/jour, doublez ces chiffres. Intégrez ce coût dans le calcul du coût total de possession avant d\'acheter.',
          },
        ],
      },
    },
  },

  ja: {
    designSkin: 'hub',
    theme: 'Hardware Guides',
    heroImage: '/images/best-gpu-local-llm-japan-price-overview-hero-ja.webp',
    title: '日本でコスパ最強のローカルLLM用GPUは？',
    seoTitle: '日本のローカルLLMコスパ最強GPU 2026：RTX 3060〜3090',
    metaDescription:
      '日本でローカルLLM用にコスパ最強のGPUはRTX 3060 12GB。中古約¥54,000、新品¥69,800（2026年12月26日時点）。16GBならRX 7800 XTとRTX 5060 Ti。',
    publishDate: '2026-05-27',
    dateModified: '2026-11-30',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-02-27',
    current_models_mentioned: [],
    current_hardware_mentioned: ['RTX 3060 12GB', 'RX 7800 XT 16GB', 'RTX 4060 Ti 16GB', 'RTX 5060 Ti 16GB', 'RTX 3090 24GB'],
    educationalLevel: 'Intermediate',
    audience: '日本在住でローカルLLM推論用GPUを購入するユーザー',
    affiliateDisclosure: true,
    parentArticle: '/local-llms/best-budget-gpus-local-llm',
    siblingBites: ['best-ollama-models-rtx-3060-12gb', 'best-egpu-ollama-macbook'],
    is_living_page: false,
    readTime: '5分で読める',
    leadAnswerBlock:
      '日本ではRTX 3060 12 GBがコスパ最強です。2026年12月26日時点で中古約¥54,000、新品¥69,800です。12 GB VRAMには7Bモデルと、Q4の密な12B〜14Bモデルが収まります。コミュニティ投稿による[llama.cppのCUDAスコアボード](https://github.com/ggml-org/llama.cpp/discussions/15013)では、このカードのLlama 2 7B Q4_0は75.6 tok/sです。16 GBが必要なら、確認できた中で最も安いのは中古のRX 7800 XT（約¥86,000から）で、新品のRTX 5060 Ti 16 GB（¥124,980）には保証があります。中古のRTX 3090 24 GBは個人出品で約¥188,000〜235,000で、マイニングに使われた可能性があります。',
    toc: [
      { label: '価格帯別GPU一覧（日本）', anchor: '#gpus-by-price' },
      { label: '日本での購入ガイド', anchor: '#buying-guide' },
      { label: 'FAQ', anchor: '#faq' },
    ],
    intro:
      '日本のGPU価格は消費税10%を含み、変動が頻繁です。このガイドでは、2026年12月26日に日本の価格比較サイト、中古出品、オークション結果で確認した価格をもとに、ローカルLLM向けの5枚のGPUを比較します。',
    quickAnswerTop: {
      ja: {
        question: '日本でコスパ最強のローカルLLM用GPUは？',
        answer:
          '2026年12月26日に確認した価格では、RTX 3060 12 GBが日本でコスパ最強です。中古約¥54,000、新品¥69,800です。7BモデルとQ4の密な12B〜14Bモデルが収まり、CUDAの追加設定も不要です。',
        bullets: [
          'RTX 3060 12 GB：中古約¥54,000／新品¥69,800 — 7B〜14Bモデルに最高のコスパ。',
          'RX 7800 XT 16 GB：中古約¥86,000〜93,000 — 確認できた中で最安の16 GBカード、AMD ROCm対応。',
          'RTX 5060 Ti 16 GB：新品¥124,980 — 保証付きの16 GB。中古のRTX 4060 Ti 16 GB（約¥115,000〜127,000）との差は小さい。',
          'RTX 3090 24 GB：中古約¥188,000〜235,000 — マイニング使用歴の可能性があり、350W（月約¥2,604）。',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'コスパ最強：RTX 3060 12 GB 中古約¥54,000／新品¥69,800（2026年12月26日時点）— 7BモデルとQ4の密な12B〜14Bモデルに対応',
          '保証付きの16 GB：RTX 5060 Ti 16 GB 新品¥124,980',
          '確認できた最安の16 GB：中古RX 7800 XT 約¥86,000〜93,000、LinuxとWindowsでAMD ROCmに対応',
          'RTX 3090 24 GB：中古のみ約¥188,000〜235,000。350Wで¥31/kWhなら月約¥2,604',
          '中古市場：メルカリ、Yahoo!オークション、ドスパラの中古在庫',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '中古約¥54,000、新品¥69,800のRTX 3060 12 GBが、日本でローカルLLM用にコスパ最強のGPUです。',
          },
          {
            type: 'plain-terms',
            text: 'RTX 3060 12 GBには7BモデルとQ4の密な12B〜14Bモデルが収まります。2026年12月26日時点で、ドスパラの中古は約¥54,000、新品は¥69,800でした。',
          },
        ],
      },
      body1: {
        id: 'gpus-by-price',
        title: '価格帯別GPU一覧（日本）',
        content: [
          '<strong>日本のGPU価格は消費税10%を含み、変動が頻繁です。以下の5枚は、中古約¥54,000（RTX 3060 12GB）から中古約¥235,000（RTX 3090 24GB）までです。</strong>',
          '価格は2026年12月26日に確認しました。新品：[gpuprix RTX 3060](https://gpuprix.com/ja/japan/gpus/geforce-rtx-3060-12gb)、[RTX 5060 Ti 16GB](https://gpuprix.com/ja/japan/gpus/geforce-rtx-5060-ti-16gb)、[RTX 4060 Ti 16GB](https://gpuprix.com/ja/japan/gpus/geforce-rtx-4060-ti-16gb)、[RX 7800 XT](https://gpuprix.com/ja/japan/gpus/radeon-rx-7800-xt)。中古：ドスパラの[RTX 3060](https://www.dospara.co.jp/products/all-item?q=RTX3060+12GB)、[RTX 4060 Ti](https://www.dospara.co.jp/products/all-item?q=RTX+4060+Ti+16GB)、[RX 7800 XT](https://www.dospara.co.jp/products/all-item?q=RX7800XT)の出品。RTX 3090は[ドスパラに在庫がなく](https://www.dospara.co.jp/products/all-item?q=RTX3090+24GB)、価格帯は[price-rank](https://price-rank.com/p/9362?condition=used)の出品（最安¥234,500）と[2026年11月13〜16日のYahoo!オークション落札例](https://corespec-pc.com/column_used_gpu_risk.html)（¥188,000〜230,000）に基づきます。RTX 4060 TiとRX 7800 XTの新品は約¥225,000の残り在庫のみのため、中古価格だけを掲載します。RTX 5060 Tiの中古価格は確認できていません。',
        ],
        columns: ['GPU + VRAM', '新品 / 中古価格（¥）', '最適な用途'],
        rows: [
          {
            'GPU + VRAM': 'RTX 3060 12GB',
            '新品 / 中古価格（¥）': '¥69,800 / ~¥54,000',
            '最適な用途': '7B〜14Bモデル、コスパ最強',
          },
          {
            'GPU + VRAM': 'RX 7800 XT 16GB',
            '新品 / 中古価格（¥）': '— / ~¥86,000–93,000',
            '最適な用途': '最安の16 GBカード、AMD ROCm（Linux・Windows）',
          },
          {
            'GPU + VRAM': 'RTX 4060 Ti 16GB',
            '新品 / 中古価格（¥）': '— / ~¥115,000–127,000',
            '最適な用途': 'CUDAで16 GB、中古のみ',
          },
          {
            'GPU + VRAM': 'RTX 5060 Ti 16GB',
            '新品 / 中古価格（¥）': '¥124,980 / —',
            '最適な用途': 'CUDAで16 GB、保証付き新品',
          },
          {
            'GPU + VRAM': 'RTX 3090 24GB',
            '新品 / 中古価格（¥）': '— / ~¥188,000–235,000',
            '最適な用途': '30B級モデル（要注意：マイニング使用歴を確認。350W）',
          },
        ],
        callouts: [
          {
            type: 'verdict',
            text: 'RTX 3060 12 GB — 最適：初めてのGPUビルド、7B〜14Bモデル、予算重視の方。見送り条件：14Bを超えるモデルが必要な場合。',
          },
          {
            type: 'verdict',
            text: 'RTX 4060 Ti 16 GB — 最適：中古のCUDA対応16 GBカードを探す方。見送り条件：約¥10,000を足して保証付きの新品RTX 5060 Ti 16 GBを買える場合。',
          },
          {
            type: 'verdict',
            text: 'RX 7800 XT 16 GB — 最適：16 GBを最も安く手に入れたい方、LinuxまたはWindowsでのROCm。見送り条件：CUDAエコシステムを好む場合。',
          },
          {
            type: 'verdict',
            text: 'RTX 5060 Ti 16 GB — 最適：保証付きの新品で16 GBが欲しい方。見送り条件：RTX 3060 12 GBで使いたいモデルが足りる場合。',
          },
          {
            type: 'warning',
            text: 'RTX 3090 24 GB — 中古で約¥188,000〜235,000（2026年12月26日確認）。30系は2021〜22年のマイニングブーム期に販売されていたため、中古品はマイニングに使われた可能性があります。350W（¥31/kWhで月約¥2,604）も消費します。24 GBが必要で、実機を確認でき、換気の良い部屋がある場合のみ購入してください。',
          },
        ],
        items: [
          '日本でGPU不要のミニPCによる推論については、[日本ミニPCガイド](/ja/prompt-bites/best-mini-pc-local-llm-japan)をご覧ください。',
          'これらのGPUで動かすのに最適な日本語モデルについては、[日本語LLMモデルガイド](/ja/prompt-bites/best-japanese-language-models-local)をご覧ください。',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.co.jp/s?k=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB',
            productCategory: 'gpu',
            label: 'Amazon.co.jpでRTX 3060 12GBの価格を確認',
          },
          {
            url: 'https://www.tsukumo.co.jp/search/?keyword=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB',
            productCategory: 'gpu',
            label: 'ツクモでRTX 3060 12GBの価格を確認',
          },
          {
            url: 'https://www.dospara.co.jp/search/?keywords=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB',
            productCategory: 'gpu',
            label: 'ドスパラでRTX 3060 12GBの価格を確認',
          },
          {
            url: 'https://www.yodobashi.com/category/11010/11012/?searchWord=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB',
            productCategory: 'gpu',
            label: 'ヨドバシカメラでRTX 3060 12GBの価格を確認',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=RTX+4060+Ti+16GB',
            productName: 'NVIDIA RTX 4060 Ti 16 GB',
            productCategory: 'gpu',
            label: 'Amazon.co.jpでRTX 4060 Ti 16GBの価格を確認',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=RX+7800+XT',
            productName: 'AMD RX 7800 XT 16 GB',
            productCategory: 'gpu',
            label: 'Amazon.co.jpでRX 7800 XTの価格を確認',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=RTX+5060+Ti+16GB',
            productName: 'NVIDIA RTX 5060 Ti 16 GB',
            productCategory: 'gpu',
            label: 'Amazon.co.jpでRTX 5060 Ti 16GBの価格を確認',
          },
        ],
      },
      body2: {
        id: 'buying-guide',
        title: '日本での購入ガイド',
        content: [
          '<strong>日本のGPU購入には2つの信頼できるチャネルがあります：正規販売店での新品（Amazon.co.jp、ツクモ、ドスパラ、ヨドバシカメラ）と、メルカリ・Yahoo!オークション・秋葉原のじゃんぱらでの中古購入です。</strong>初めて買う方には秋葉原に大きなメリットがあります：実機を手に取って確認でき、スタッフに互換性を相談でき、当日持ち帰れます。',
          '新品GPUの販売店：Amazon.co.jpは全国にPrime翌日配送。秋葉原の1丁目にあるツクモ（ツクモ）はLLMビルドに詳しいスタッフが揃い、最も豊富な在庫を誇ります。ドスパラ（ドスパラ）秋葉原店はNVIDIAカードが充実。ヨドバシカメラ マルチメディアAkibaは全主要ブランドを扱い、ヨドバシポイントも貯まります。',
          '中古GPUの入手先：メルカリとYahoo!オークションは品揃えが最も豊富で、ドスパラも中古カードを販売しています。じゃんぱらは中古専門店ですが、2026年12月26日時点では[不正アクセスを受けてオンライン販売を停止しています](https://www.janpara.co.jp/sale/search/result/?KEYWORDS=rtx3090)。メルカリで買う場合は、保証の有無を確認し、マイニングに使ったかを出品者に尋ね、実物の鮮明な写真が複数ない出品は避けてください。マイニングに使われたカードは昼夜を問わず高負荷で動いていた可能性があるため、使用歴を確認し、ファンと温度をチェックしましょう。',
          '予算別購入フローチャート：約¥55,000 → 中古RTX 3060 12 GB。約¥70,000 → 新品RTX 3060 12 GB。約¥90,000 → 中古RX 7800 XT 16 GB。約¥125,000 → 新品RTX 5060 Ti 16 GB。約¥190,000以上 → 中古RTX 3090（実機を確認でき、換気の良い専用部屋がある場合のみ）。',
          '日本の電気代：日本の平均電気代は¥31/kWh（2026年）。1日8時間の推論使用で：RTX 3060 12 GB（170W）は月約¥1,265。RTX 4060 Ti 16 GB（165W）は月約¥1,229。RTX 3090 24 GB（350W）は月約¥2,604。これは同じ使用時間で3060より月約¥1,340高い計算です。毎日使用した場合、この差だけで年間約¥16,000に達するため、RTX 3090の高い初期費用や中古市場のリスクと合わせて検討する価値があります。',
          '全予算帯のGPU選び概要：[ローカルLLM向けベストバジェットGPUガイド](/local-llms/best-budget-gpus-local-llm)。AMD GPU特化の選び方：[ローカルLLM向けベストAMD GPUガイド](/local-llms/best-amd-gpus-local-llm)。',
        ],
        affiliateLinks: [
          {
            url: 'https://jp.mercari.com/search?keyword=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB（中古）',
            productCategory: 'gpu',
            label: 'メルカリで中古RTX 3060 12GBを検索',
          },
          {
            url: 'https://auctions.yahoo.co.jp/search/search?p=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB（中古）',
            productCategory: 'gpu',
            label: 'Yahoo!オークションで中古RTX 3060 12GBを検索',
          },
          {
            url: 'https://www.janpara.co.jp/sale/search/?KEYWORDS=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB（中古）',
            productCategory: 'gpu',
            label: 'じゃんぱらで中古RTX 3060 12GBを検索',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'FAQ：日本でローカルLLM用GPUを購入する',
        faqs: [
          {
            q: '2026年、日本のローカルLLMでコスパ最強のGPUはどれですか？',
            a: 'コスパ最強はRTX 3060 12 GBです。2026年12月26日時点で中古約¥54,000、新品¥69,800です。12 GBのVRAMには7BモデルとQ4の密な12B〜14Bモデルが収まり、CUDAの追加設定も不要です。16 GBなら、確認できた中で最安は中古のRX 7800 XT（約¥86,000〜93,000）で、新品のRTX 5060 Ti 16 GB（¥124,980）には保証があります。中古のRTX 3090 24 GB（約¥188,000〜235,000）は30B級モデル向けに24 GBを確保できますが、2021〜22年のマイニング使用歴がある可能性があり、350Wを消費します。',
          },
          {
            q: 'RTX 3060の12 GB版と8 GB版の違いは何ですか？',
            a: '8 GB版でもQ4_K_M量子化なら、ほとんどの7Bモデルを問題なく実行できます。この量子化では7Bモデルに必要なVRAMは約4〜5 GBで、通常のコンテキストオーバーヘッドを加えても8 GBに収まります。実際の差はもっと上のクラスで生じます。12 GB版なら12B〜14Bモデル、より長いコンテキストウィンドウ、7Bでの高品質なQ5_K_MやQ8量子化にも余裕を持って対応でき、8 GBカードではそこまで快適にはいきません。予算が許すならローカルLLM用には12 GB版のほうが将来性がありますが、8 GB版が使い物にならないわけではなく、大きなモデルや長いコンテキストに移るタイミングが早く来るだけです。',
          },
          {
            q: 'OllamaはRX 7800 XTなどのAMD GPUで動作しますか？',
            a: 'はい。[OllamaのGPUドキュメント](https://docs.ollama.com/gpu)では、RX 7800 XTがLinuxとWindowsの両方でAMD ROCmの対応GPUに挙げられています。Windowsでは最新のROCm対応AMDドライバーが必要です。他のローカルAIツールの対応状況はさまざまで、NVIDIA CUDAのほうが広く対応されています。セットアップを最も簡単にしたいなら、RTX 3060 12 GBまたはRTX 5060 Ti 16 GBが無難です。',
          },
          {
            q: 'メルカリ（メルカリ）で購入する際に確認すべき点は？',
            a: '出品ページの保証（保証）ステータスを確認してください。できればメーカー保証が1ヶ月以上残っているものが理想です。マイニング（マイニング）使用歴を必ず出品者に直接確認してください。マイニングに使われたカードは、長時間の高負荷で稼働した可能性があります。販売者評価は95%以上のものを選び、実際のカードの鮮明な写真が複数枚掲載されている出品のみ購入してください。',
          },
          {
            q: 'MacBookにeGPUを接続してローカルLLM推論に使えますか？',
            a: 'Apple Silicon搭載のMacBookでは、Ollamaでは使えません。[Appleが外付けGPUに対応するのはIntel搭載Macのみ](https://support.apple.com/en-us/102363)で、対象はAMD Radeonカードに限られます。そのため、eGPUエンクロージャーに入れたRTX 3060や4060 TiでOllamaやllama.cppが速くなることはありません。Tiny CorpのTinyGPUドライバーはtinygrad経由のeGPU演算を可能にしますが、Ollamaには使えません。Apple Siliconでは、ユニファイドメモリを増やすのが有効なアップグレードです。詳しくは[eGPU + MacBook Ollamaガイド](/ja/prompt-bites/best-egpu-ollama-macbook)をご覧ください。',
          },
          {
            q: '日本でGPUを動かすときの電気代はいくらですか？',
            a: '日本の電気代は平均約¥31/kWh（2026年）。1日4時間の推論使用で：RTX 3060 12 GB（170W）は月約¥632。RTX 4060 Ti 16 GB（165W）は月約¥615。RTX 3090 24 GB（350W）は月約¥1,302。1日8時間ならこれらを2倍にしてください。購入前に総所有コストに電気代も含めて計算することをお勧めします。',
          },
        ],
      },
    },
  },

  zh: {
    designSkin: 'hub',
    theme: 'Hardware Guides',
    heroImage: '/images/best-gpu-local-llm-japan-price-overview-hero-zh.webp',
    title: '在日本性价比最高的本地LLM显卡是什么？',
    seoTitle: '日本本地LLM性价比最高显卡2026：RTX 3060 12 GB',
    metaDescription:
      '在日本运行本地LLM，性价比最高的显卡是RTX 3060 12GB：二手约$335，新品约$430（2026年12月26日）。需要16GB可看RX 7800 XT和RTX 5060 Ti。',
    publishDate: '2026-05-27',
    dateModified: '2026-11-30',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-02-27',
    current_models_mentioned: [],
    current_hardware_mentioned: ['RTX 3060 12GB', 'RX 7800 XT 16GB', 'RTX 4060 Ti 16GB', 'RTX 5060 Ti 16GB', 'RTX 3090 24GB'],
    educationalLevel: 'Intermediate',
    audience: '居住在日本、为本地LLM推断购买显卡的用户',
    affiliateDisclosure: true,
    parentArticle: '/local-llms/best-budget-gpus-local-llm',
    siblingBites: ['best-ollama-models-rtx-3060-12gb', 'best-egpu-ollama-macbook'],
    is_living_page: false,
    readTime: '阅读约5分钟',
    leadAnswerBlock:
      '在日本，RTX 3060 12 GB性价比最高：2026年12月26日二手约$335，新品约$430。12 GB显存可装下7B模型以及Q4量化的12B–14B稠密模型；社区提交的[llama.cpp CUDA记分板](https://github.com/ggml-org/llama.cpp/discussions/15013)显示该卡运行Llama 2 7B Q4_0为75.6 tok/s。如果需要16 GB，二手RX 7800 XT（约$530起）是查到的最便宜选择，全新RTX 5060 Ti 16 GB（约$770）带保修。二手RTX 3090 24 GB在个人卖家处约$1,160–1,450，可能被用于挖矿。',
    toc: [
      { label: '日本各价位显卡一览', anchor: '#gpus-by-price' },
      { label: '日本购买指南', anchor: '#buying-guide' },
      { label: '常见问题', anchor: '#faq' },
    ],
    intro:
      '日本显卡价格含10%消费税，且变动频繁。本指南根据2026年12月26日在日本比价网站、二手商品页面和拍卖结果中查到的价格，比较五款用于本地LLM的显卡。美元金额按当日汇率换算。',
    quickAnswerTop: {
      zh: {
        question: '在日本性价比最高的本地LLM显卡是什么？',
        answer:
          '按2026年12月26日查到的价格，RTX 3060 12 GB在日本性价比最高：二手约$335，新品约$430。它可装下7B模型以及Q4量化的12B–14B稠密模型，CUDA无需额外配置。',
        bullets: [
          'RTX 3060 12 GB：二手约$335／新品约$430 — 7B至14B模型最佳性价比。',
          'RX 7800 XT 16 GB：二手约$530–575 — 查到的最便宜16 GB显卡，支持AMD ROCm。',
          'RTX 5060 Ti 16 GB：新品约$770 — 带保修的16 GB；二手RTX 4060 Ti 16 GB（约$710–785）省不了多少。',
          'RTX 3090 24 GB：二手约$1,160–1,450 — 可能有挖矿史，功耗350W（每月约¥2,604）。',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '性价比最优：RTX 3060 12 GB二手约$335／新品约$430（2026年12月26日）— 可运行7B模型及Q4量化的12B–14B稠密模型',
          '带保修的16 GB：RTX 5060 Ti 16 GB新品约$770',
          '查到的最便宜16 GB：二手RX 7800 XT约$530–575，Linux和Windows均支持AMD ROCm',
          'RTX 3090 24 GB：仅有二手，约$1,160–1,450；350W功耗按¥31/kWh计每月约¥2,604',
          '二手市场：Mercari（メルカリ）、Yahoo拍卖（Yahoo!オークション）、Dospara（ドスパラ）二手库存',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '二手约$335、新品约$430的RTX 3060 12 GB，是在日本运行本地LLM性价比最高的显卡。',
          },
          {
            type: 'plain-terms',
            text: 'RTX 3060 12 GB可装下7B模型以及Q4量化的12B–14B稠密模型。2026年12月26日，Dospara的二手价约$335，新品价约$430。',
          },
        ],
      },
      body1: {
        id: 'gpus-by-price',
        title: '日本各价位显卡一览',
        content: [
          '<strong>日本显卡价格含10%消费税，且变动频繁。以下五款显卡从二手约$335（RTX 3060 12 GB）到二手约$1,450（RTX 3090 24 GB）。</strong>',
          '价格查询于2026年12月26日，按当日汇率换算为美元。新品：[gpuprix RTX 3060](https://gpuprix.com/ja/japan/gpus/geforce-rtx-3060-12gb)、[RTX 5060 Ti 16 GB](https://gpuprix.com/ja/japan/gpus/geforce-rtx-5060-ti-16gb)、[RTX 4060 Ti 16 GB](https://gpuprix.com/ja/japan/gpus/geforce-rtx-4060-ti-16gb)、[RX 7800 XT](https://gpuprix.com/ja/japan/gpus/radeon-rx-7800-xt)。二手：Dospara的[RTX 3060](https://www.dospara.co.jp/products/all-item?q=RTX3060+12GB)、[RTX 4060 Ti](https://www.dospara.co.jp/products/all-item?q=RTX+4060+Ti+16GB)和[RX 7800 XT](https://www.dospara.co.jp/products/all-item?q=RX7800XT)商品页面。RTX 3090方面，[Dospara没有任何在售卡](https://www.dospara.co.jp/products/all-item?q=RTX3090+24GB)；价格区间来自[price-rank](https://price-rank.com/p/9362?condition=used)的挂单（最低¥234,500）和[2026年11月13–16日的Yahoo拍卖成交记录](https://corespec-pc.com/column_used_gpu_risk.html)（¥188,000–230,000）。RTX 4060 Ti和RX 7800 XT的新品只剩约$1,390的尾货，因此只列二手价。未查到经核实的二手RTX 5060 Ti价格。',
        ],
        columns: ['显卡 + 显存', '新品 / 二手价格（USD）', '最适用途'],
        rows: [
          {
            '显卡 + 显存': 'RTX 3060 12GB',
            '新品 / 二手价格（USD）': '~$430 / ~$335',
            '最适用途': '7B至14B模型，最佳性价比',
          },
          {
            '显卡 + 显存': 'RX 7800 XT 16GB',
            '新品 / 二手价格（USD）': '— / ~$530–575',
            '最适用途': '最便宜的16 GB显卡，AMD ROCm（Linux和Windows）',
          },
          {
            '显卡 + 显存': 'RTX 4060 Ti 16GB',
            '新品 / 二手价格（USD）': '— / ~$710–785',
            '最适用途': 'CUDA 16 GB，仅二手',
          },
          {
            '显卡 + 显存': 'RTX 5060 Ti 16GB',
            '新品 / 二手价格（USD）': '~$770 / —',
            '最适用途': 'CUDA 16 GB，全新带保修',
          },
          {
            '显卡 + 显存': 'RTX 3090 24GB',
            '新品 / 二手价格（USD）': '— / ~$1,160–1,450',
            '最适用途': '30B级模型（请核实挖矿史；350W）',
          },
        ],
        callouts: [
          {
            type: 'verdict',
            text: 'RTX 3060 12 GB — 适合：首次GPU构建、7B至14B模型、预算有限的用户。不推荐：需要运行大于14B的模型时。',
          },
          {
            type: 'verdict',
            text: 'RTX 4060 Ti 16 GB — 适合：想要二手CUDA 16 GB显卡的人。不推荐：能多花约$60购买带保修的全新RTX 5060 Ti 16 GB时。',
          },
          {
            type: 'verdict',
            text: 'RX 7800 XT 16 GB — 适合：想以最低价格获得16 GB、在Linux或Windows上使用ROCm的人。不推荐：偏好CUDA生态时。',
          },
          {
            type: 'verdict',
            text: 'RTX 5060 Ti 16 GB — 适合：想要带保修的全新16 GB显卡的人。不推荐：RTX 3060 12 GB已能满足所需模型大小时。',
          },
          {
            type: 'warning',
            text: 'RTX 3090 24 GB — 二手约$1,160–1,450（2026年12月26日查询）。30系在2021–22年挖矿热潮期间在售，二手卡可能被用于挖矿。功耗350W（以¥31/kWh计每月约¥2,604电费）。仅在确实需要24 GB、可当面验卡且有通风房间时购买。',
          },
        ],
        items: [
          '如需在日本使用无需GPU的迷你主机推理，请参见[日本迷你主机指南](/zh/prompt-bites/best-mini-pc-local-llm-japan)。',
          '如需了解在这些显卡上运行的最佳日语模型，请参见[日语LLM模型指南](/zh/prompt-bites/best-japanese-language-models-local)。',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.co.jp/s?k=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB',
            productCategory: 'gpu',
            label: '在Amazon.co.jp查看RTX 3060 12GB价格',
          },
          {
            url: 'https://www.tsukumo.co.jp/search/?keyword=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB',
            productCategory: 'gpu',
            label: '在Tsukumo（ツクモ）查看RTX 3060 12GB价格',
          },
          {
            url: 'https://www.dospara.co.jp/search/?keywords=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB',
            productCategory: 'gpu',
            label: '在Dospara（ドスパラ）查看RTX 3060 12GB价格',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=RTX+4060+Ti+16GB',
            productName: 'NVIDIA RTX 4060 Ti 16 GB',
            productCategory: 'gpu',
            label: '在Amazon.co.jp查看RTX 4060 Ti 16GB价格',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=RX+7800+XT',
            productName: 'AMD RX 7800 XT 16 GB',
            productCategory: 'gpu',
            label: '在Amazon.co.jp查看RX 7800 XT价格',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=RTX+5060+Ti+16GB',
            productName: 'NVIDIA RTX 5060 Ti 16 GB',
            productCategory: 'gpu',
            label: '在Amazon.co.jp查看RTX 5060 Ti 16GB价格',
          },
        ],
      },
      body2: {
        id: 'buying-guide',
        title: '日本购买指南',
        content: [
          '<strong>在日本购买显卡有两条可靠渠道：从正规授权零售商购买新品（Amazon.co.jp、Tsukumo、Dospara、Yodobashi Camera），或从Mercari、Yahoo拍卖或秋叶原Janpara购买二手。</strong>对于首次购买者，秋叶原有决定性优势：可以亲手检查显卡、向店员咨询兼容性，并当天带走。',
          '日本新品显卡零售商：Amazon.co.jp全国Prime次日达。秋叶原1丁目的Tsukumo（ツクモ）库存最丰富，员工具备LLM构建专业知识。Dospara（ドスパラ）秋叶原店NVIDIA显卡品类强大。Yodobashi Camera（ヨドバシカメラ）Multi Akiba覆盖所有主要品牌并可积累Yodobashi积分。',
          '二手显卡渠道：Mercari（メルカリ）和Yahoo拍卖（Yahoo!オークション）选择最多，Dospara也出售二手卡。Janpara（じゃんぱら）是二手专门店，但2026年12月26日[其网店因遭到未授权访问而暂停](https://www.janpara.co.jp/sale/search/result/?KEYWORDS=rtx3090)。在Mercari购买时：确认保証（保修）状态，询问卖家显卡是否用于マイニング（挖矿），避开没有多张实物清晰照片的商品。用于挖矿的显卡可能昼夜高负载运行，请询问使用史并检查风扇和温度。',
          '预算决策矩阵：约$340 → 二手RTX 3060 12 GB。约$430 → 全新RTX 3060 12 GB。约$560 → 二手RX 7800 XT 16 GB。约$770 → 全新RTX 5060 Ti 16 GB。约$1,160以上 → 二手RTX 3090（仅在可当面验卡、有专用房间且通风良好时）。',
          '日本电费说明：日本2026年平均约¥31/kWh。每日8小时推理使用：RTX 3060 12 GB（170W）约¥1,265/月。RTX 4060 Ti 16 GB（165W）约¥1,229/月。RTX 3090 24 GB（350W）约¥2,604/月。RTX 3090每月电费比3060多约¥1,340，每天使用一年约多¥16,000。',
          '全预算显卡选购概览：[本地LLM最佳预算显卡指南](/local-llms/best-budget-gpus-local-llm)。AMD显卡专项指南：[本地LLM最佳AMD显卡](/local-llms/best-amd-gpus-local-llm)。',
        ],
        affiliateLinks: [
          {
            url: 'https://jp.mercari.com/search?keyword=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB（二手）',
            productCategory: 'gpu',
            label: '在Mercari（メルカリ）搜索二手RTX 3060 12 GB',
          },
          {
            url: 'https://auctions.yahoo.co.jp/search/search?p=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB（二手）',
            productCategory: 'gpu',
            label: '在Yahoo拍卖（Yahoo!オークション）搜索二手RTX 3060 12 GB',
          },
          {
            url: 'https://www.janpara.co.jp/sale/search/?KEYWORDS=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB（二手）',
            productCategory: 'gpu',
            label: '在Janpara（じゃんぱら）搜索二手RTX 3060 12 GB',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题：在日本购买本地LLM显卡',
        faqs: [
          {
            q: '2026年，在日本运行本地LLM性价比（コスパ）最高的显卡是哪款？',
            a: '性价比最高的是RTX 3060 12 GB：2026年12月26日二手约$335，新品约$430。12 GB显存可装下7B模型以及Q4量化的12B–14B稠密模型，CUDA无需额外配置。如需16 GB，查到的最便宜选择是二手RX 7800 XT（约$530–575），全新RTX 5060 Ti 16 GB（约$770）带保修。二手RTX 3090 24 GB（约$1,160–1,450）可提供24 GB运行30B级模型，但可能有2021–22年的挖矿史，且功耗达350W。',
          },
          {
            q: 'RTX 3060 12 GB和8 GB版本有什么区别？',
            a: '8 GB版本在Q4_K_M量化下可以顺畅运行大多数7B模型——该量化下7B模型只需约4-5 GB显存，即使算上典型的上下文开销也能装入8 GB。真正的差距出现在更高的层级：12 GB版本有足够余量运行12B-14B模型、更长的上下文窗口，以及在7B规模下使用质量更高的Q5_K_M或Q8量化，而这些是8 GB显卡运行起来不太宽裕的场景。如果预算允许，12 GB版本是本地LLM更具前瞻性的选择，但8 GB版本并非不能用——只是在转向更大模型或更长上下文时会更早遇到瓶颈。',
          },
          {
            q: 'Ollama是否支持RX 7800 XT等AMD显卡？',
            a: '是的。[Ollama的GPU文档](https://docs.ollama.com/gpu)将RX 7800 XT列为Linux和Windows上均支持AMD ROCm的显卡；在Windows上需要支持ROCm的新版AMD驱动。其他本地AI工具的支持情况各不相同，NVIDIA CUDA的支持范围更广，因此若想配置最省事，RTX 3060 12 GB或RTX 5060 Ti 16 GB是更方便的选择。',
          },
          {
            q: '在Mercari（メルカリ）购买显卡时需要检查什么？',
            a: '检查清单中的保証（保证）状态——最好还有至少一个月的制造商保修。直接询问卖家显卡是否用于マイニング（挖矿）。挖矿显卡可能长时间高负载运行过。卖家评级需高于95%，只购买有多张清晰实物照片的清单（而非产品图）。',
          },
          {
            q: '可以在日本用eGPU连接MacBook进行本地LLM推理吗？',
            a: '在Apple芯片的MacBook上，Ollama无法使用eGPU。[Apple只在Intel Mac上支持外接显卡](https://support.apple.com/en-us/102363)，且仅列出AMD Radeon显卡，因此装在eGPU机箱里的RTX 3060或4060 Ti无法为Ollama或llama.cpp加速。Tiny Corp的TinyGPU驱动支持通过tinygrad进行eGPU计算，但不适用于Ollama。在Apple芯片上，增加统一内存才是有效的升级方式。详见[eGPU + MacBook Ollama指南](/zh/prompt-bites/best-egpu-ollama-macbook)。',
          },
          {
            q: '在日本运行显卡的电费是多少？',
            a: '日本2026年平均约¥31/kWh。每日4小时推理使用：RTX 3060 12 GB（170W）约¥632/月。RTX 4060 Ti 16 GB（165W）约¥615/月。RTX 3090 24 GB（350W）约¥1,302/月。每日8小时则将这些数字翻倍。购买前请将电费纳入总拥有成本计算。',
          },
        ],
      },
    },
  },

  es: {
    designSkin: 'hub',
    theme: 'Hardware Guides',
    heroImage: '/images/best-gpu-local-llm-japan-price-overview-hero-es.webp',
    title: '¿Cuál es la mejor GPU por precio para LLMs locales en Japón?',
    seoTitle: 'Mejor GPU por precio para LLM local Japón 2026: RTX 3060',
    metaDescription:
      'RTX 3060 12 GB: la mejor GPU por precio para LLMs locales en Japón, ~310 € usada, ~405 € nueva (26/12/2026). Para 16 GB: RX 7800 XT y RTX 5060 Ti.',
    publishDate: '2026-05-27',
    dateModified: '2026-11-30',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-02-27',
    current_models_mentioned: [],
    current_hardware_mentioned: ['RTX 3060 12GB', 'RX 7800 XT 16GB', 'RTX 4060 Ti 16GB', 'RTX 5060 Ti 16GB', 'RTX 3090 24GB'],
    educationalLevel: 'Intermediate',
    audience: 'Usuarios en Japón que compran una GPU para inferencia local con LLMs',
    affiliateDisclosure: true,
    parentArticle: '/local-llms/best-budget-gpus-local-llm',
    siblingBites: ['best-ollama-models-rtx-3060-12gb', 'best-egpu-ollama-macbook'],
    is_living_page: false,
    readTime: '5 min de lectura',
    leadAnswerBlock:
      'En Japón, la RTX 3060 12 GB ofrece el mejor precio/rendimiento: el 26 de diciembre de 2026, unos 310 € de segunda mano y 405 € nueva. Sus 12 GB de VRAM alojan modelos 7B y modelos densos de 12B a 14B en Q4; el [marcador CUDA de llama.cpp](https://github.com/ggml-org/llama.cpp/discussions/15013), con envíos de la comunidad, indica 75,6 tok/s en Llama 2 7B Q4_0 para esta tarjeta. Si necesitas 16 GB, una RX 7800 XT usada (desde unos 495 €) es la opción más barata encontrada y una RTX 5060 Ti 16 GB nueva (unos 720 €) tiene garantía. Una RTX 3090 24 GB de segunda mano cuesta unos 1.085–1.355 € entre particulares y puede haberse dedicado a minar.',
    toc: [
      { label: 'GPUs por rango de precio en Japón', anchor: '#gpus-by-price' },
      { label: 'Guía de compra en Japón', anchor: '#buying-guide' },
      { label: 'FAQ', anchor: '#faq' },
    ],
    intro:
      'Los precios de GPUs en Japón incluyen un 10% de impuesto al consumo y cambian a menudo. Esta guía compara cinco GPUs para LLMs locales con precios consultados el 26 de diciembre de 2026 en comparadores japoneses, anuncios de segunda mano y resultados de subastas. Los importes en euros están convertidos al cambio de ese día.',
    quickAnswerTop: {
      en: {
        question: 'What is the best value GPU for local LLMs in Japan?',
        answer: 'RTX 3060 12GB from ~¥54,000 used (26 December 2026).',
        bullets: ['RTX 3060 12GB: ¥69,800 new / ~¥54,000 used', 'RTX 5060 Ti 16GB: ¥124,980 new'],
        updatedDate: '2026-12',
      },
      de: {
        question: 'Beste GPU für LLMs Japan?',
        answer: 'RTX 3060 12 GB — bestes Preis-Leistungs-Verhältnis (26. Dezember 2026).',
        bullets: ['RTX 3060: ¥69.800 neu / ~¥54.000 gebraucht'],
        updatedDate: '2026-12',
      },
      fr: {
        question: 'Meilleure GPU LLM Japon ?',
        answer: 'RTX 3060 12 Go — meilleur rapport qualité-prix (26 décembre 2026).',
        bullets: ['RTX 3060 : ¥69 800 neuve / ~¥54 000 occasion'],
        updatedDate: '2026-12',
      },
      ja: {
        question: '日本でコスパ最強のLLM用GPUは？',
        answer: 'RTX 3060 12 GB（中古約¥54,000）がコスパ最強（2026年12月26日時点）。',
        bullets: ['RTX 3060: 新品¥69,800/中古約¥54,000'],
        updatedDate: '2026-12',
      },
      zh: {
        question: '日本LLM最佳性价比显卡？',
        answer: 'RTX 3060 12 GB（二手约¥54,000）性价比最高（2026年12月26日）。',
        bullets: ['RTX 3060: 新品¥69,800/二手约¥54,000'],
        updatedDate: '2026-12',
      },
      es: {
        question: '¿Cuál es la mejor GPU por precio para LLMs locales en Japón?',
        answer:
          'Con los precios consultados el 26 de diciembre de 2026, la RTX 3060 12 GB es la mejor GPU por precio en Japón: unos 310 € usada o 405 € nueva. Aloja modelos 7B y modelos densos de 12B a 14B en Q4, y CUDA funciona sin configuración adicional.',
        bullets: [
          'RTX 3060 12 GB: ~310 € usada / ~405 € nueva — mejor valor para modelos de 7B a 14B.',
          'RX 7800 XT 16 GB: ~495–535 € usada — la tarjeta de 16 GB más barata encontrada, AMD ROCm.',
          'RTX 5060 Ti 16 GB: ~720 € nueva — 16 GB con garantía; una RTX 4060 Ti 16 GB usada (~665–735 €) ahorra poco.',
          'RTX 3090 24 GB: ~1.085–1.355 € usada — posible historial de minería y 350W (~¥2,604/mes).',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Mejor valor: RTX 3060 12 GB a ~310 € usada / ~405 € nueva (26 de diciembre de 2026) — modelos 7B y modelos densos de 12B a 14B en Q4',
          '16 GB con garantía: RTX 5060 Ti 16 GB nueva a ~720 €',
          'La tarjeta de 16 GB más barata encontrada: RX 7800 XT usada a ~495–535 €, AMD ROCm en Linux y Windows',
          'RTX 3090 24 GB: solo usada, ~1.085–1.355 €; 350W cuestan ~¥2,604/mes a ¥31/kWh',
          'Mercado de segunda mano: Mercari (メルカリ), Yahoo Auctions (Yahoo!オークション), stock usado de Dospara (ドスパラ)',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'La RTX 3060 12 GB, a unos 310 € usada o 405 € nueva, es la mejor GPU por precio para LLMs locales en Japón.',
          },
          {
            type: 'plain-terms',
            text: 'La RTX 3060 12 GB aloja modelos 7B y modelos densos de 12B a 14B en Q4. El 26 de diciembre de 2026 costaba unos 310 € usada en Dospara y 405 € nueva.',
          },
        ],
      },
      body1: {
        id: 'gpus-by-price',
        title: 'GPUs por rango de precio en Japón',
        content: [
          '<strong>Los precios de GPUs en Japón incluyen un 10% de impuesto al consumo y cambian a menudo. Las cinco tarjetas siguientes van de unos 310 € usada (RTX 3060 12 GB) a unos 1.355 € usada (RTX 3090 24 GB).</strong>',
          'Los precios se consultaron el 26 de diciembre de 2026 y se convirtieron a euros al cambio del día. Nuevas: [gpuprix RTX 3060](https://gpuprix.com/ja/japan/gpus/geforce-rtx-3060-12gb), [RTX 5060 Ti 16 GB](https://gpuprix.com/ja/japan/gpus/geforce-rtx-5060-ti-16gb), [RTX 4060 Ti 16 GB](https://gpuprix.com/ja/japan/gpus/geforce-rtx-4060-ti-16gb), [RX 7800 XT](https://gpuprix.com/ja/japan/gpus/radeon-rx-7800-xt). Usadas: anuncios de Dospara de la [RTX 3060](https://www.dospara.co.jp/products/all-item?q=RTX3060+12GB), la [RTX 4060 Ti](https://www.dospara.co.jp/products/all-item?q=RTX+4060+Ti+16GB) y la [RX 7800 XT](https://www.dospara.co.jp/products/all-item?q=RX7800XT). Para la RTX 3090, [Dospara no mostraba ninguna tarjeta](https://www.dospara.co.jp/products/all-item?q=RTX3090+24GB); el rango sale de anuncios de [price-rank](https://price-rank.com/p/9362?condition=used) (desde ¥234.500) y de [resultados de subastas de Yahoo del 13 al 16 de noviembre de 2026](https://corespec-pc.com/column_used_gpu_risk.html) (¥188.000–230.000). De la RTX 4060 Ti y la RX 7800 XT solo quedan nuevas unidades sueltas a unos 1.300 €, por eso se muestran solo precios de segunda mano. No se verificó ningún precio usado de la RTX 5060 Ti.',
        ],
        columns: ['GPU + VRAM', 'Precio nueva / segunda mano (€)', 'Mejor para'],
        rows: [
          {
            'GPU + VRAM': 'RTX 3060 12GB',
            'Precio nueva / segunda mano (€)': '~405 € / ~310 €',
            'Mejor para': 'Modelos 7B a 14B, mejor valor',
          },
          {
            'GPU + VRAM': 'RX 7800 XT 16GB',
            'Precio nueva / segunda mano (€)': '— / ~495–535 €',
            'Mejor para': 'La tarjeta de 16 GB más barata, AMD ROCm en Linux y Windows',
          },
          {
            'GPU + VRAM': 'RTX 4060 Ti 16GB',
            'Precio nueva / segunda mano (€)': '— / ~665–735 €',
            'Mejor para': '16 GB con CUDA, solo usada',
          },
          {
            'GPU + VRAM': 'RTX 5060 Ti 16GB',
            'Precio nueva / segunda mano (€)': '~720 € / —',
            'Mejor para': '16 GB con CUDA, nueva con garantía',
          },
          {
            'GPU + VRAM': 'RTX 3090 24GB',
            'Precio nueva / segunda mano (€)': '— / ~1.085–1.355 €',
            'Mejor para': 'Modelos de clase 30B (revisa el historial de minería; 350W)',
          },
        ],
        callouts: [
          {
            type: 'verdict',
            text: 'RTX 3060 12 GB — Ideal para: primera build con GPU, modelos de 7B a 14B, presupuesto ajustado. Evita si: necesitas modelos de más de 14B.',
          },
          {
            type: 'verdict',
            text: 'RTX 4060 Ti 16 GB — Ideal para: una tarjeta CUDA de 16 GB de segunda mano. Evita si: puedes añadir unos 60 € y comprar una RTX 5060 Ti 16 GB nueva con garantía.',
          },
          {
            type: 'verdict',
            text: 'RX 7800 XT 16 GB — Ideal para: el precio más bajo por 16 GB, con ROCm en Linux o Windows. Evita si: prefieres el ecosistema CUDA.',
          },
          {
            type: 'verdict',
            text: 'RTX 5060 Ti 16 GB — Ideal para: quien quiere una tarjeta nueva, con garantía y 16 GB. Evita si: la RTX 3060 12 GB ya cubre tus tamaños de modelo.',
          },
          {
            type: 'warning',
            text: 'RTX 3090 24 GB — usada, unos 1.085–1.355 € (consultado el 26 de diciembre de 2026). La serie 30 estaba a la venta durante el boom de minería de 2021–22, así que una tarjeta usada puede haberse dedicado a minar. Además consume 350W (~¥2,604/mes a ¥31/kWh). Cómprala solo si necesitas 24 GB, puedes inspeccionar la tarjeta y tienes una habitación ventilada.',
          },
        ],
        items: [
          'Para inferencia sin GPU en Japón con mini PC, consulta nuestra [guía de mini PCs para Japón](/es/prompt-bites/best-mini-pc-local-llm-japan).',
          'Para los mejores modelos en japonés, consulta nuestra [guía de modelos LLM en japonés](/es/prompt-bites/best-japanese-language-models-local).',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.co.jp/s?k=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB',
            productCategory: 'gpu',
            label: 'Ver precio RTX 3060 12 GB en Amazon.co.jp',
          },
          {
            url: 'https://www.tsukumo.co.jp/search/?keyword=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB',
            productCategory: 'gpu',
            label: 'Ver precio RTX 3060 12 GB en Tsukumo (ツクモ)',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=RTX+4060+Ti+16GB',
            productName: 'NVIDIA RTX 4060 Ti 16 GB',
            productCategory: 'gpu',
            label: 'Ver precio RTX 4060 Ti 16 GB en Amazon.co.jp',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=RX+7800+XT',
            productName: 'AMD RX 7800 XT 16 GB',
            productCategory: 'gpu',
            label: 'Ver precio RX 7800 XT en Amazon.co.jp',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=RTX+5060+Ti+16GB',
            productName: 'NVIDIA RTX 5060 Ti 16 GB',
            productCategory: 'gpu',
            label: 'Ver precio RTX 5060 Ti 16 GB en Amazon.co.jp',
          },
        ],
      },
      body2: {
        id: 'buying-guide',
        title: 'Guía de compra en Japón',
        content: [
          '<strong>Japón ofrece dos canales de compra fiables para GPUs: nuevo en tiendas autorizadas (Amazon.co.jp, Tsukumo, Dospara, Yodobashi Camera) y de segunda mano en Mercari, Yahoo Auctions o Janpara en Akihabara.</strong> Para compradores por primera vez, Akihabara tiene una ventaja decisiva: puedes inspeccionar la tarjeta en persona y llevártela el mismo día.',
          'Vendedores de GPUs nuevas en Japón: Amazon.co.jp envía a todo el país con entrega Prime al día siguiente. Tsukumo (ツクモ) en el 1-chome de Akihabara tiene el stock más amplio. Dospara (ドスパラ) Akihabara es fuerte en tarjetas NVIDIA. Yodobashi Camera (ヨドバシカメラ) Multi Akiba tiene todas las marcas principales.',
          'Fuentes de segunda mano: Mercari (メルカリ) y Yahoo! Auctions (Yahoo!オークション) ofrecen la mayor selección, y Dospara vende tarjetas usadas. Janpara (じゃんぱら) es un especialista en segunda mano, pero el 26 de diciembre de 2026 [su tienda online estaba suspendida tras un acceso no autorizado](https://www.janpara.co.jp/sale/search/result/?KEYWORDS=rtx3090). Al comprar en Mercari: revisa el estado de 保証 (garantía), pregunta si la GPU se usó para マイニング (minería) y evita anuncios sin varias fotos claras de la tarjeta real. Una tarjeta usada para minar puede haber funcionado con carga día y noche: pregunta por su historial y revisa ventiladores y temperaturas.',
          'Matriz de decisión (equivalente en euros): unos 320 € → RTX 3060 12 GB usada. Unos 405 € → RTX 3060 12 GB nueva. Unos 520 € → RX 7800 XT 16 GB usada. Unos 720 € → RTX 5060 Ti 16 GB nueva. Desde unos 1.100 € → RTX 3090 usada (solo si puedes inspeccionarla y tienes una habitación dedicada con buena ventilación).',
          'Nota sobre electricidad en Japón: Japón promedia ¥31/kWh (2026). A 8 horas de uso diario: RTX 3060 12 GB (170W) cuesta ~¥1,265/mes. RTX 4060 Ti 16 GB (165W) cuesta ~¥1,229/mes. RTX 3090 24 GB (350W) cuesta ~¥2,604/mes.',
        ],
        affiliateLinks: [
          {
            url: 'https://jp.mercari.com/search?keyword=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB (segunda mano)',
            productCategory: 'gpu',
            label: 'Buscar RTX 3060 12 GB de segunda mano en Mercari (メルカリ)',
          },
          {
            url: 'https://auctions.yahoo.co.jp/search/search?p=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB (segunda mano)',
            productCategory: 'gpu',
            label: 'Buscar RTX 3060 12 GB en Yahoo Auctions (Yahoo!オークション)',
          },
          {
            url: 'https://www.janpara.co.jp/sale/search/?KEYWORDS=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB (segunda mano)',
            productCategory: 'gpu',
            label: 'Buscar RTX 3060 12 GB en Janpara (じゃんぱら)',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'FAQ: Comprar una GPU para LLMs locales en Japón',
        faqs: [
          {
            q: '¿Cuál es la GPU con mejor relación calidad-precio (コスパ) para LLMs locales en Japón en 2026?',
            a: 'La RTX 3060 12 GB es la mejor opción por precio: el 26 de diciembre de 2026, unos 310 € usada o 405 € nueva. Sus 12 GB de VRAM alojan modelos 7B y modelos densos de 12B a 14B en Q4, y CUDA funciona sin configuración adicional. Para 16 GB, una RX 7800 XT usada (~495–535 €) es la opción más barata encontrada, y una RTX 5060 Ti 16 GB nueva (~720 €) tiene garantía. Una RTX 3090 24 GB usada (~1.085–1.355 €) da 24 GB para modelos de clase 30B, pero puede tener historial de minería de 2021–22 y consume 350W.',
          },
          {
            q: '¿Cuál es la diferencia entre la RTX 3060 12 GB y la versión de 8 GB?',
            a: 'La versión de 8 GB puede ejecutar la mayoría de modelos 7B en cuantización Q4_K_M sin problema — un modelo 7B a esa cuantización necesita solo unos 4-5 GB de VRAM, lo que cabe en 8 GB incluso con el overhead de contexto habitual. La diferencia real aparece más arriba: la versión de 12 GB tiene margen suficiente para modelos 13B-14B, ventanas de contexto más largas y cuantización Q5_K_M o Q8 de mayor calidad en 7B, algo que la tarjeta de 8 GB maneja con menos holgura. Para LLMs locales, la versión de 12 GB es la compra más duradera si el presupuesto lo permite, pero la de 8 GB no es inutilizable — simplemente se queda sin margen antes al pasar a modelos más grandes o contextos más largos.',
          },
          {
            q: '¿Ollama funciona con GPUs AMD como la RX 7800 XT?',
            a: 'Sí. La [documentación de GPU de Ollama](https://docs.ollama.com/gpu) incluye la RX 7800 XT para AMD ROCm en Linux y Windows; en Windows necesita un controlador AMD reciente compatible con ROCm. El soporte en otras herramientas de IA local varía, y NVIDIA CUDA es la vía con soporte más amplio. Para la configuración más sencilla, la RTX 3060 12 GB o la RTX 5060 Ti 16 GB son opciones más fáciles.',
          },
          {
            q: '¿Qué debo comprobar al comprar en Mercari (メルカリ)?',
            a: 'Comprueba el estado de garantía (保証) — idealmente con al menos un mes restante. Pregunta al vendedor si la GPU se usó para minería (マイニング). Verifica que la valoración del vendedor sea superior al 95% y compra solo listings con varias fotos claras de la tarjeta real.',
          },
          {
            q: '¿Se puede usar una eGPU con un MacBook para inferencia local en Japón?',
            a: 'Con Ollama en un MacBook con Apple Silicon, no. [Apple solo admite GPUs externas en Macs con Intel](https://support.apple.com/en-us/102363) y únicamente tarjetas AMD Radeon, así que una RTX 3060 o 4060 Ti en una carcasa eGPU no acelerará allí Ollama ni llama.cpp. El controlador TinyGPU de Tiny Corp permite cálculo en eGPU mediante tinygrad, no mediante Ollama. En Apple Silicon, la mejora útil es más memoria unificada. Consulta también: [eGPU en Mac para Ollama](/es/prompt-bites/best-egpu-ollama-macbook).',
          },
          {
            q: '¿Cuánto cuesta la electricidad para ejecutar una GPU en Japón?',
            a: 'Japón promedia aproximadamente ¥31/kWh en 2026. A 4 horas de uso diario: RTX 3060 12 GB (170W) cuesta ~¥632/mes. RTX 4060 Ti 16 GB (165W) cuesta ~¥615/mes. RTX 3090 24 GB (350W) cuesta ~¥1,302/mes.',
          },
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    theme: 'Hardware Guides',
    heroImage: '/images/best-gpu-local-llm-japan-price-overview-hero-ar.webp',
    title: 'ما أفضل معالج رسومات من حيث السعر لتشغيل النماذج اللغوية الكبيرة محلياً في اليابان؟',
    seoTitle: 'أفضل ⁨GPU⁩ قيمةً للـ ⁨LLMs⁩ المحلية في اليابان ⁨2026⁩: ⁨RTX 3060⁩',
    metaDescription:
      'RTX 3060 12GB أفضل قيمة للنماذج المحلية في اليابان: نحو $335 مستعملة و$430 جديدة (26 ديسمبر 2026). ولسعة 16GB: ‏RX 7800 XT وRTX 5060 Ti.',
    publishDate: '2026-05-27',
    dateModified: '2026-11-30',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-02-27',
    current_models_mentioned: [],
    current_hardware_mentioned: ['RTX 3060 12GB', 'RX 7800 XT 16GB', 'RTX 4060 Ti 16GB', 'RTX 5060 Ti 16GB', 'RTX 3090 24GB'],
    educationalLevel: 'Intermediate',
    audience: 'المستخدمون في اليابان الذين يشترون معالج رسومات للاستدلال المحلي بالنماذج اللغوية الكبيرة',
    affiliateDisclosure: true,
    parentArticle: '/ar/local-llms/best-budget-gpus-local-llm',
    siblingBites: ['best-ollama-models-rtx-3060-12gb', 'best-egpu-ollama-macbook'],
    is_living_page: false,
    readTime: 'قراءة 5 دقائق',
    leadAnswerBlock:
      'في اليابان، تقدم RTX 3060 12 GB أفضل أداء مقابل السعر: نحو $335 مستعملة و$430 جديدة في 26 ديسمبر 2026. وتتسع ذاكرتها البالغة 12 جيجابايت لنماذج 7B ونماذج 12B–14B الكثيفة بتكميم Q4؛ وتذكر [لوحة نتائج CUDA في llama.cpp](https://github.com/ggml-org/llama.cpp/discussions/15013) المعتمدة على مساهمات المجتمع 75.6 رمز/ثانية لهذه البطاقة مع Llama 2 7B Q4_0. وإذا احتجت إلى 16 جيجابايت، فإن RX 7800 XT المستعملة (من نحو $530) هي أرخص خيار عُثر عليه، وRTX 5060 Ti 16 GB الجديدة (نحو $770) تأتي بضمان. أما RTX 3090 24 GB المستعملة فتكلف نحو $1,160–1,450 لدى البائعين الأفراد، وقد تكون استُخدمت في التعدين.',
    toc: [
      { label: 'معالجات الرسومات حسب الفئة السعرية في اليابان', anchor: '#gpus-by-price' },
      { label: 'دليل الشراء في اليابان', anchor: '#buying-guide' },
      { label: 'أسئلة شائعة', anchor: '#faq' },
    ],
    intro:
      'تشمل أسعار معالجات الرسومات في اليابان ضريبة استهلاك بنسبة 10% وتتغير كثيرًا. يقارن هذا الدليل خمسة معالجات رسومات للنماذج المحلية بأسعار رُصدت في 26 ديسمبر 2026 من مواقع مقارنة أسعار يابانية وإعلانات المستعمل ونتائج المزادات. المبالغ بالدولار محوّلة بسعر صرف ذلك اليوم.',
    quickAnswerTop: {
      ar: {
        question: 'ما أفضل معالج رسومات من حيث السعر لتشغيل النماذج اللغوية الكبيرة محلياً في اليابان؟',
        answer:
          'وفق الأسعار المرصودة في 26 ديسمبر 2026، تُعدّ RTX 3060 12 GB أفضل قيمة في اليابان: نحو $335 مستعملة أو $430 جديدة. وتتسع لنماذج 7B ونماذج 12B–14B الكثيفة بتكميم Q4، وتعمل CUDA دون إعداد إضافي.',
        bullets: [
          'RTX 3060 12 GB: نحو $335 مستعملة / $430 جديدة — أفضل قيمة لنماذج من 7B إلى 14B.',
          'RX 7800 XT 16 GB: نحو $530–575 مستعملة — أرخص بطاقة 16 جيجابايت عُثر عليها، مع AMD ROCm.',
          'RTX 5060 Ti 16 GB: نحو $770 جديدة — 16 جيجابايت مع ضمان؛ وRTX 4060 Ti 16 GB المستعملة (نحو $710–785) لا توفّر كثيرًا.',
          'RTX 3090 24 GB: نحو $1,160–1,450 مستعملة — احتمال استخدامها في التعدين، و350 واط (~¥2,604/شهر).',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'الأفضل قيمةً: RTX 3060 12 GB بنحو $335 مستعملة / $430 جديدة (26 ديسمبر 2026) — نماذج 7B ونماذج 12B–14B الكثيفة بتكميم Q4',
          '16 جيجابايت مع ضمان: RTX 5060 Ti 16 GB جديدة بنحو $770',
          'أرخص بطاقة 16 جيجابايت عُثر عليها: RX 7800 XT مستعملة بنحو $530–575، مع AMD ROCm على Linux وWindows',
          'RTX 3090 24 GB: مستعملة فقط بنحو $1,160–1,450؛ و350 واط تكلف ~¥2,604/شهر بسعر ¥31/كيلوواط ساعة',
          'سوق المستعمل: Mercari (メルカリ)، وYahoo Auctions (Yahoo!オークション)، ومخزون المستعمل لدى Dospara (ドスパラ)',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'RTX 3060 12 GB، بنحو $335 مستعملة أو $430 جديدة، هي أفضل معالج رسومات قيمةً للنماذج المحلية في اليابان.',
          },
          {
            type: 'plain-terms',
            text: 'تتسع RTX 3060 12 GB لنماذج 7B ونماذج 12B–14B الكثيفة بتكميم Q4. وفي 26 ديسمبر 2026 بلغ سعرها نحو $335 مستعملة لدى Dospara و$430 جديدة.',
          },
        ],
      },
      body1: {
        id: 'gpus-by-price',
        title: 'معالجات الرسومات حسب الفئة السعرية في اليابان',
        content: [
          '<strong>تشمل أسعار معالجات الرسومات في اليابان ضريبة استهلاك بنسبة 10% وتتغير كثيرًا. تتراوح البطاقات الخمس أدناه من نحو $335 مستعملة (RTX 3060 12 GB) إلى نحو $1,450 مستعملة (RTX 3090 24 GB).</strong>',
          'رُصدت الأسعار في 26 ديسمبر 2026 وحُوّلت إلى الدولار بسعر صرف ذلك اليوم. الجديدة: [gpuprix RTX 3060](https://gpuprix.com/ja/japan/gpus/geforce-rtx-3060-12gb) و[RTX 5060 Ti 16 GB](https://gpuprix.com/ja/japan/gpus/geforce-rtx-5060-ti-16gb) و[RTX 4060 Ti 16 GB](https://gpuprix.com/ja/japan/gpus/geforce-rtx-4060-ti-16gb) و[RX 7800 XT](https://gpuprix.com/ja/japan/gpus/radeon-rx-7800-xt). المستعملة: إعلانات Dospara لكل من [RTX 3060](https://www.dospara.co.jp/products/all-item?q=RTX3060+12GB) و[RTX 4060 Ti](https://www.dospara.co.jp/products/all-item?q=RTX+4060+Ti+16GB) و[RX 7800 XT](https://www.dospara.co.jp/products/all-item?q=RX7800XT). أما RTX 3090 فلم [تعرض Dospara أي بطاقة منها](https://www.dospara.co.jp/products/all-item?q=RTX3090+24GB)؛ ويستند النطاق إلى إعلانات [price-rank](https://price-rank.com/p/9362?condition=used) (أدناها ¥234,500) و[نتائج مزادات Yahoo بين 13 و16 نوفمبر 2026](https://corespec-pc.com/column_used_gpu_risk.html) (¥188,000–230,000). ولا يتوفر من RTX 4060 Ti وRX 7800 XT جديدةً سوى بقايا مخزون بنحو $1,390، لذا تظهر أسعار المستعمل فقط. ولم يُتحقق من أي سعر لبطاقة RTX 5060 Ti مستعملة.',
        ],
        columns: ['معالج الرسومات + VRAM', 'السعر جديد / مستعمل (USD)', 'الأفضل لـ'],
        rows: [
          {
            'معالج الرسومات + VRAM': 'RTX 3060 12GB',
            'السعر جديد / مستعمل (USD)': '~$430 / ~$335',
            'الأفضل لـ': 'نماذج 7B إلى 14B، أفضل قيمة',
          },
          {
            'معالج الرسومات + VRAM': 'RX 7800 XT 16GB',
            'السعر جديد / مستعمل (USD)': '— / ~$530–575',
            'الأفضل لـ': 'أرخص بطاقة 16 جيجابايت، AMD ROCm على Linux وWindows',
          },
          {
            'معالج الرسومات + VRAM': 'RTX 4060 Ti 16GB',
            'السعر جديد / مستعمل (USD)': '— / ~$710–785',
            'الأفضل لـ': '16 جيجابايت مع CUDA، مستعملة فقط',
          },
          {
            'معالج الرسومات + VRAM': 'RTX 5060 Ti 16GB',
            'السعر جديد / مستعمل (USD)': '~$770 / —',
            'الأفضل لـ': '16 جيجابايت مع CUDA، جديدة بضمان',
          },
          {
            'معالج الرسومات + VRAM': 'RTX 3090 24GB',
            'السعر جديد / مستعمل (USD)': '— / ~$1,160–1,450',
            'الأفضل لـ': 'نماذج فئة 30B (تحقق من سجل التعدين؛ 350 واط)',
          },
        ],
        callouts: [
          {
            type: 'verdict',
            text: 'RTX 3060 12 GB — مثالي لـ: أول بناء بمعالج رسومات، نماذج من 7B إلى 14B، الميزانية المحدودة. تجنّب إذا: احتجت نماذج أكبر من 14B.',
          },
          {
            type: 'verdict',
            text: 'RTX 4060 Ti 16 GB — مثالي لـ: من يريد بطاقة CUDA مستعملة بسعة 16 جيجابايت. تجنّب إذا: أمكنك إضافة نحو $60 وشراء RTX 5060 Ti 16 GB جديدة بضمان.',
          },
          {
            type: 'verdict',
            text: 'RX 7800 XT 16 GB — مثالي لـ: أقل سعر مقابل 16 جيجابايت مع ROCm على Linux أو Windows. تجنّب إذا: تفضل نظام CUDA البيئي.',
          },
          {
            type: 'verdict',
            text: 'RTX 5060 Ti 16 GB — مثالي لـ: من يريد بطاقة جديدة بضمان وبسعة 16 جيجابايت. تجنّب إذا: كانت RTX 3060 12 GB تكفي لأحجام نماذجك.',
          },
          {
            type: 'warning',
            text: 'RTX 3090 24 GB — مستعملة بنحو $1,160–1,450 (رُصد في 26 ديسمبر 2026). كانت سلسلة 30 معروضة للبيع خلال طفرة التعدين 2021–22، لذا قد تكون البطاقة المستعملة استُخدمت في التعدين. كما تستهلك 350 واط (~¥2,604/شهر بسعر ¥31/كيلوواط ساعة). لا تشترها إلا إذا احتجت إلى 24 جيجابايت وأمكنك فحصها وكانت لديك غرفة جيدة التهوية.',
          },
        ],
        items: [
          'للاستدلال بدون معالج رسومات في اليابان مع حاسب مصغر، راجع [دليل الحاسبات المصغرة لليابان](/ar/prompt-bites/best-mini-pc-local-llm-japan).',
          'لأفضل النماذج باللغة اليابانية، راجع [دليل نماذج LLM اليابانية](/ar/prompt-bites/best-japanese-language-models-local).',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.co.jp/s?k=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB',
            productCategory: 'gpu',
            label: 'عرض سعر RTX 3060 12 GB على Amazon.co.jp',
          },
          {
            url: 'https://www.tsukumo.co.jp/search/?keyword=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB',
            productCategory: 'gpu',
            label: 'عرض سعر RTX 3060 12 GB في Tsukumo (ツクモ)',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=RTX+4060+Ti+16GB',
            productName: 'NVIDIA RTX 4060 Ti 16 GB',
            productCategory: 'gpu',
            label: 'عرض سعر RTX 4060 Ti 16 GB على Amazon.co.jp',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=RX+7800+XT',
            productName: 'AMD RX 7800 XT 16 GB',
            productCategory: 'gpu',
            label: 'عرض سعر RX 7800 XT على Amazon.co.jp',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=RTX+5060+Ti+16GB',
            productName: 'NVIDIA RTX 5060 Ti 16 GB',
            productCategory: 'gpu',
            label: 'عرض سعر RTX 5060 Ti 16 GB على Amazon.co.jp',
          },
        ],
      },
      body2: {
        id: 'buying-guide',
        title: 'دليل الشراء في اليابان',
        content: [
          '<strong>تتوفر في اليابان قناتا شراء موثوقتان لمعالجات الرسومات: جديد لدى تجار معتمدين (Amazon.co.jp وTsukumo وDospara وYodobashi Camera) ومستعمل على Mercari وYahoo Auctions أو Janpara في أكيهابارا.</strong> لمن يشتري لأول مرة، تتميز أكيهابارا بميزة حاسمة: يمكنك فحص البطاقة شخصياً والمغادرة بها في نفس اليوم.',
          'بائعو معالجات الرسومات الجديدة في اليابان: Amazon.co.jp توصّل في جميع أنحاء البلاد مع توصيل Prime في اليوم التالي. Tsukumo (ツクモ) في أكيهابارا رقم 1-chome لديها أوسع مخزون وموظفون متمرسون في بناء أجهزة النماذج اللغوية الكبيرة. Dospara (ドスパラ) أكيهابارا قوية في بطاقات NVIDIA. Yodobashi Camera (ヨドバシカメラ) Multi Akiba تغطي جميع الماركات الرئيسية.',
          'مصادر البطاقات المستعملة: يوفّر Mercari (メルカリ) وYahoo! Auctions (Yahoo!オークション) أوسع تشكيلة، وتبيع Dospara بطاقات مستعملة. أما Janpara (じゃんぱら) فمتخصصة في المستعمل، لكن [متجرها الإلكتروني كان متوقفًا بعد وصول غير مصرّح به](https://www.janpara.co.jp/sale/search/result/?KEYWORDS=rtx3090) في 26 ديسمبر 2026. عند الشراء من Mercari: تحقق من حالة 保証 (الضمان)، واسأل البائع هل استُخدمت البطاقة في マイニング (التعدين)، وتجنّب الإعلانات التي تخلو من عدة صور واضحة للبطاقة الفعلية. قد تكون بطاقة التعدين عملت تحت الحمل ليلًا ونهارًا، فاسأل عن تاريخها وافحص المراوح ودرجات الحرارة.',
          'مصفوفة قرار الميزانية (بمعادل الدولار): نحو $340 → RTX 3060 12 GB مستعملة. نحو $430 → RTX 3060 12 GB جديدة. نحو $560 → RX 7800 XT 16 GB مستعملة. نحو $770 → RTX 5060 Ti 16 GB جديدة. من نحو $1,160 فأكثر → RTX 3090 مستعملة (بشرط إمكانية فحصها وتوفر غرفة مخصصة وتهوية جيدة).',
          'ملاحظة حول الكهرباء في اليابان: معدل ¥31/كيلوواط ساعة (2026). بـ8 ساعات استدلال يومياً: RTX 3060 12 GB (170 واط) تكلف ~¥1,265/شهر. RTX 4060 Ti 16 GB (165 واط) تكلف ~¥1,229/شهر. RTX 3090 24 GB (350 واط) تكلف ~¥2,604/شهر.',
        ],
        affiliateLinks: [
          {
            url: 'https://jp.mercari.com/search?keyword=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB (مستعمل)',
            productCategory: 'gpu',
            label: 'البحث عن RTX 3060 12 GB مستعمل في Mercari (メルカリ)',
          },
          {
            url: 'https://auctions.yahoo.co.jp/search/search?p=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB (مستعمل)',
            productCategory: 'gpu',
            label: 'البحث عن RTX 3060 12 GB في Yahoo Auctions (Yahoo!オークション)',
          },
          {
            url: 'https://www.janpara.co.jp/sale/search/?KEYWORDS=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB (مستعمل)',
            productCategory: 'gpu',
            label: 'البحث عن RTX 3060 12 GB في Janpara (じゃんぱら)',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'أسئلة شائعة: شراء معالج رسومات للنماذج اللغوية الكبيرة في اليابان',
        faqs: [
          {
            q: 'ما أفضل معالج رسومات من حيث القيمة (コスパ) للنماذج اللغوية الكبيرة المحلية في اليابان عام 2026؟',
            a: 'أفضل خيار من حيث القيمة هو RTX 3060 12 GB: نحو $335 مستعملة أو $430 جديدة في 26 ديسمبر 2026. تتسع ذاكرتها البالغة 12 جيجابايت لنماذج 7B ونماذج 12B–14B الكثيفة بتكميم Q4، وتعمل CUDA دون إعداد إضافي. ولسعة 16 جيجابايت، فإن RX 7800 XT المستعملة (نحو $530–575) أرخص خيار عُثر عليه، وRTX 5060 Ti 16 GB الجديدة (نحو $770) تأتي بضمان. وتوفّر RTX 3090 24 GB المستعملة (نحو $1,160–1,450) سعة 24 جيجابايت لنماذج فئة 30B، لكن قد يكون لها سجل تعدين من 2021–22 وهي تستهلك 350 واط.',
          },
          {
            q: 'ما الفرق بين RTX 3060 12 GB وإصدار 8 جيجابايت؟',
            a: 'يمكن لإصدار 8 جيجابايت تشغيل معظم نماذج 7B بتكميم Q4_K_M دون مشكلة — يحتاج نموذج 7B بهذا التكميم إلى نحو 4-5 جيجابايت VRAM فقط، وهو ما يتسع ضمن 8 جيجابايت حتى مع عبء السياق المعتاد. يظهر الفرق الحقيقي في الفئات الأعلى: يوفر إصدار 12 جيجابايت هامشاً كافياً لنماذج 12B-14B، ونوافذ سياق أطول، وتكميم Q5_K_M أو Q8 الأعلى جودة عند 7B، وهي أمور تتعامل معها بطاقة 8 جيجابايت بأريحية أقل. للنماذج اللغوية الكبيرة المحلية، يُعد إصدار 12 جيجابايت الخيار الأكثر ثباتاً على المدى الطويل إذا سمحت الميزانية، لكن إصدار 8 جيجابايت ليس عديم الفائدة — فقط ينفد هامشه أبكر عند الانتقال إلى نماذج أكبر أو سياقات أطول.',
          },
          {
            q: 'هل يعمل Ollama مع معالجات رسومات AMD مثل RX 7800 XT؟',
            a: 'نعم. تُدرج [وثائق GPU الخاصة بـOllama](https://docs.ollama.com/gpu) بطاقة RX 7800 XT ضمن البطاقات المدعومة بـAMD ROCm على Linux وWindows؛ ويتطلب Windows تعريف AMD حديثًا يدعم ROCm. ويتفاوت الدعم في أدوات الذكاء الاصطناعي المحلي الأخرى، ومسار NVIDIA CUDA هو الأوسع دعمًا. ولأبسط إعداد، تُعدّ RTX 3060 12 GB أو RTX 5060 Ti 16 GB خيارين أسهل.',
          },
          {
            q: 'ما الذي يجب التحقق منه عند الشراء من Mercari (メルカリ)؟',
            a: 'تحقق من حالة الضمان (保証) في القائمة — يفضل أن يتبقى شهر على الأقل من ضمان الشركة المصنعة. اسأل البائع مباشرةً إذا كانت بطاقة الرسومات استُخدمت للتعدين (マイニング). تحقق من أن تقييم البائع أعلى من 95% واشترِ فقط من قوائم بصور واضحة متعددة للبطاقة الفعلية.',
          },
          {
            q: 'هل يمكن استخدام eGPU مع MacBook للاستدلال المحلي في اليابان؟',
            a: 'لا مع Ollama على MacBook بمعالج Apple Silicon. [تدعم Apple معالجات الرسومات الخارجية على أجهزة Mac بمعالج Intel فقط](https://support.apple.com/en-us/102363) ولا تذكر سوى بطاقات AMD Radeon، لذا لن تسرّع بطاقة RTX 3060 أو 4060 Ti داخل حاوية eGPU تشغيل Ollama أو llama.cpp على هذه الأجهزة. ويتيح تعريف TinyGPU من Tiny Corp الحوسبة على eGPU عبر tinygrad لا عبر Ollama. والترقية المفيدة على Apple Silicon هي زيادة الذاكرة الموحدة. انظر أيضًا: [eGPU على Mac مع Ollama](/ar/prompt-bites/best-egpu-ollama-macbook).',
          },
          {
            q: 'ما تكاليف الكهرباء لتشغيل معالج رسومات في اليابان؟',
            a: 'يبلغ متوسط اليابان نحو ¥31/كيلوواط ساعة في 2026. بـ4 ساعات استدلال يومياً: RTX 3060 12 GB (170 واط) تكلف ~¥632/شهر. RTX 4060 Ti 16 GB (165 واط) تكلف ~¥615/شهر. RTX 3090 24 GB (350 واط) تكلف ~¥1,302/شهر.',
          },
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    theme: 'Hardware Guides',
    heroImage: '/images/best-gpu-local-llm-japan-price-overview-hero-pt.webp',
    title: 'Qual é a melhor GPU por custo-benefício para LLMs locais no Japão?',
    seoTitle: 'Melhor GPU custo-benefício para LLM local Japão 2026: RTX 3060',
    metaDescription:
      'RTX 3060 12 GB: melhor custo-benefício para LLMs locais no Japão, ~R$1.880 usada, ~R$2.440 nova (26/12/2026). Para 16 GB: RX 7800 XT e RTX 5060 Ti.',
    publishDate: '2026-05-27',
    dateModified: '2026-11-30',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-02-27',
    current_models_mentioned: [],
    current_hardware_mentioned: ['RTX 3060 12GB', 'RX 7800 XT 16GB', 'RTX 4060 Ti 16GB', 'RTX 5060 Ti 16GB', 'RTX 3090 24GB'],
    educationalLevel: 'Intermediate',
    audience: 'Usuários no Japão comprando uma GPU para inferência local com LLMs',
    affiliateDisclosure: true,
    parentArticle: '/local-llms/best-budget-gpus-local-llm',
    siblingBites: ['best-ollama-models-rtx-3060-12gb', 'best-egpu-ollama-macbook'],
    is_living_page: false,
    readTime: '5 min de leitura',
    leadAnswerBlock:
      'No Japão, a RTX 3060 12 GB oferece o melhor custo-benefício: em 26 de dezembro de 2026, cerca de R$1.880 usada e R$2.440 nova. Seus 12 GB de VRAM comportam modelos 7B e modelos densos de 12B a 14B em Q4; o [placar CUDA do llama.cpp](https://github.com/ggml-org/llama.cpp/discussions/15013), com envios da comunidade, registra 75,6 tok/s no Llama 2 7B Q4_0 para esta placa. Se você precisa de 16 GB, uma RX 7800 XT usada (a partir de cerca de R$3.000) é a opção mais barata encontrada, e uma RTX 5060 Ti 16 GB nova (cerca de R$4.360) tem garantia. Uma RTX 3090 24 GB usada custa cerca de R$6.560–8.200 entre particulares e pode ter sido usada para minerar.',
    toc: [
      { label: 'GPUs por faixa de preço no Japão', anchor: '#gpus-by-price' },
      { label: 'Guia de compra no Japão', anchor: '#buying-guide' },
      { label: 'FAQ', anchor: '#faq' },
    ],
    intro:
      'Os preços de GPUs no Japão incluem 10% de imposto de consumo e mudam com frequência. Este guia compara cinco GPUs para LLMs locais com preços consultados em 26 de dezembro de 2026 em comparadores japoneses, anúncios de usados e resultados de leilões. Os valores em reais foram convertidos pelo câmbio desse dia e não incluem frete nem impostos de importação para o Brasil.',
    quickAnswerTop: {
      en: {
        question: 'What is the best value GPU for local LLMs in Japan?',
        answer: 'RTX 3060 12GB from ~¥54,000 used (26 December 2026).',
        bullets: ['RTX 3060 12GB: ¥69,800 new / ~¥54,000 used', 'RTX 5060 Ti 16GB: ¥124,980 new'],
        updatedDate: '2026-12',
      },
      de: {
        question: 'Beste GPU für LLMs Japan?',
        answer: 'RTX 3060 12 GB — bestes Preis-Leistungs-Verhältnis (26. Dezember 2026).',
        bullets: ['RTX 3060: ¥69.800 neu / ~¥54.000 gebraucht'],
        updatedDate: '2026-12',
      },
      fr: {
        question: 'Meilleure GPU LLM Japon ?',
        answer: 'RTX 3060 12 Go — meilleur rapport qualité-prix (26 décembre 2026).',
        bullets: ['RTX 3060 : ¥69 800 neuve / ~¥54 000 occasion'],
        updatedDate: '2026-12',
      },
      ja: {
        question: '日本でコスパ最強のLLM用GPUは？',
        answer: 'RTX 3060 12 GB（中古約¥54,000）がコスパ最強（2026年12月26日時点）。',
        bullets: ['RTX 3060: 新品¥69,800/中古約¥54,000'],
        updatedDate: '2026-12',
      },
      zh: {
        question: '日本LLM最佳性价比显卡？',
        answer: 'RTX 3060 12 GB（二手约¥54,000）性价比最高（2026年12月26日）。',
        bullets: ['RTX 3060: 新品¥69,800/二手约¥54,000'],
        updatedDate: '2026-12',
      },
      es: {
        question: '¿Cuál es la mejor GPU por precio para LLMs locales en Japón?',
        answer:
          'Con los precios consultados el 26 de diciembre de 2026, la RTX 3060 12 GB es la mejor GPU por precio en Japón: unos 310 € usada o 405 € nueva. Aloja modelos 7B y modelos densos de 12B a 14B en Q4, y CUDA funciona sin configuración adicional.',
        bullets: [
          'RTX 3060 12 GB: ~310 € usada / ~405 € nueva — mejor valor para modelos de 7B a 14B.',
          'RX 7800 XT 16 GB: ~495–535 € usada — la tarjeta de 16 GB más barata encontrada, AMD ROCm.',
          'RTX 5060 Ti 16 GB: ~720 € nueva — 16 GB con garantía; una RTX 4060 Ti 16 GB usada (~665–735 €) ahorra poco.',
          'RTX 3090 24 GB: ~1.085–1.355 € usada — posible historial de minería y 350W (~¥2,604/mes).',
        ],
        updatedDate: '2026-12',
      },
      pt: {
        question: 'Qual é a melhor GPU por custo-benefício para LLMs locais no Japão?',
        answer:
          'Pelos preços consultados em 26 de dezembro de 2026, a RTX 3060 12 GB é a melhor GPU por custo-benefício no Japão: cerca de R$1.880 usada ou R$2.440 nova. Ela comporta modelos 7B e modelos densos de 12B a 14B em Q4, e o CUDA funciona sem configuração adicional.',
        bullets: [
          'RTX 3060 12 GB: ~R$1.880 usada / ~R$2.440 nova — melhor valor para modelos de 7B a 14B.',
          'RX 7800 XT 16 GB: ~R$3.000–3.250 usada — a placa de 16 GB mais barata encontrada, AMD ROCm.',
          'RTX 5060 Ti 16 GB: ~R$4.360 nova — 16 GB com garantia; uma RTX 4060 Ti 16 GB usada (~R$4.010–4.430) economiza pouco.',
          'RTX 3090 24 GB: ~R$6.560–8.200 usada — possível histórico de mineração e 350W (~¥2.604/mês).',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Melhor valor: RTX 3060 12 GB a ~R$1.880 usada / ~R$2.440 nova (26 de dezembro de 2026) — modelos 7B e modelos densos de 12B a 14B em Q4',
          '16 GB com garantia: RTX 5060 Ti 16 GB nova a ~R$4.360',
          'A placa de 16 GB mais barata encontrada: RX 7800 XT usada a ~R$3.000–3.250, AMD ROCm no Linux e no Windows',
          'RTX 3090 24 GB: somente usada, ~R$6.560–8.200; 350W custam ~¥2.604/mês a ¥31/kWh',
          'Mercado de usados: Mercari (メルカリ), Yahoo Auctions (Yahoo!オークション), estoque de usados da Dospara (ドスパラ)',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'A RTX 3060 12 GB, a cerca de R$1.880 usada ou R$2.440 nova, é a melhor GPU por custo-benefício para LLMs locais no Japão.',
          },
          {
            type: 'plain-terms',
            text: 'A RTX 3060 12 GB comporta modelos 7B e modelos densos de 12B a 14B em Q4. Em 26 de dezembro de 2026, custava cerca de R$1.880 usada na Dospara e R$2.440 nova.',
          },
        ],
      },
      body1: {
        id: 'gpus-by-price',
        title: 'GPUs por faixa de preço no Japão',
        content: [
          '<strong>Os preços de GPUs no Japão incluem 10% de imposto de consumo e mudam com frequência. As cinco placas abaixo vão de cerca de R$1.880 usada (RTX 3060 12 GB) a cerca de R$8.200 usada (RTX 3090 24 GB).</strong>',
          'Os preços foram consultados em 26 de dezembro de 2026 e convertidos para reais pelo câmbio do dia. Novas: [gpuprix RTX 3060](https://gpuprix.com/ja/japan/gpus/geforce-rtx-3060-12gb), [RTX 5060 Ti 16 GB](https://gpuprix.com/ja/japan/gpus/geforce-rtx-5060-ti-16gb), [RTX 4060 Ti 16 GB](https://gpuprix.com/ja/japan/gpus/geforce-rtx-4060-ti-16gb), [RX 7800 XT](https://gpuprix.com/ja/japan/gpus/radeon-rx-7800-xt). Usadas: anúncios da Dospara da [RTX 3060](https://www.dospara.co.jp/products/all-item?q=RTX3060+12GB), da [RTX 4060 Ti](https://www.dospara.co.jp/products/all-item?q=RTX+4060+Ti+16GB) e da [RX 7800 XT](https://www.dospara.co.jp/products/all-item?q=RX7800XT). Para a RTX 3090, a [Dospara não mostrava nenhuma placa](https://www.dospara.co.jp/products/all-item?q=RTX3090+24GB); a faixa vem de anúncios do [price-rank](https://price-rank.com/p/9362?condition=used) (a partir de ¥234.500) e de [resultados de leilões do Yahoo de 13 a 16 de novembro de 2026](https://corespec-pc.com/column_used_gpu_risk.html) (¥188.000–230.000). A RTX 4060 Ti e a RX 7800 XT novas só restam em sobras de estoque por cerca de R$7.840, por isso aparecem apenas preços de usadas. Nenhum preço de RTX 5060 Ti usada foi verificado.',
        ],
        columns: ['GPU + VRAM', 'Preço nova / usada (R$)', 'Melhor para'],
        rows: [
          {
            'GPU + VRAM': 'RTX 3060 12GB',
            'Preço nova / usada (R$)': '~R$2.440 / ~R$1.880',
            'Melhor para': 'Modelos 7B a 14B, melhor valor',
          },
          {
            'GPU + VRAM': 'RX 7800 XT 16GB',
            'Preço nova / usada (R$)': '— / ~R$3.000–3.250',
            'Melhor para': 'Placa de 16 GB mais barata, AMD ROCm no Linux e no Windows',
          },
          {
            'GPU + VRAM': 'RTX 4060 Ti 16GB',
            'Preço nova / usada (R$)': '— / ~R$4.010–4.430',
            'Melhor para': '16 GB com CUDA, somente usada',
          },
          {
            'GPU + VRAM': 'RTX 5060 Ti 16GB',
            'Preço nova / usada (R$)': '~R$4.360 / —',
            'Melhor para': '16 GB com CUDA, nova com garantia',
          },
          {
            'GPU + VRAM': 'RTX 3090 24GB',
            'Preço nova / usada (R$)': '— / ~R$6.560–8.200',
            'Melhor para': 'Modelos da classe 30B (verifique o histórico de mineração; 350W)',
          },
        ],
        callouts: [
          {
            type: 'verdict',
            text: 'RTX 3060 12 GB — Ideal para: primeira build com GPU, modelos de 7B a 14B, compradores com orçamento reduzido. Evite se: precisar de modelos acima de 14B.',
          },
          {
            type: 'verdict',
            text: 'RTX 4060 Ti 16 GB — Ideal para: uma placa CUDA de 16 GB usada. Evite se: puder acrescentar cerca de R$350 e comprar uma RTX 5060 Ti 16 GB nova com garantia.',
          },
          {
            type: 'verdict',
            text: 'RX 7800 XT 16 GB — Ideal para: o menor preço por 16 GB, com ROCm no Linux ou no Windows. Evite se: preferir o ecossistema CUDA.',
          },
          {
            type: 'verdict',
            text: 'RTX 5060 Ti 16 GB — Ideal para: quem quer uma placa nova, com garantia e 16 GB. Evite se: a RTX 3060 12 GB já atende aos seus tamanhos de modelo.',
          },
          {
            type: 'warning',
            text: 'RTX 3090 24 GB — usada, cerca de R$6.560–8.200 (consultado em 26 de dezembro de 2026). A série 30 estava à venda no boom de mineração de 2021–22, então uma placa usada pode ter sido usada para minerar. Também consome 350W (~¥2.604/mês a ¥31/kWh). Compre somente se precisar de 24 GB, puder inspecionar a placa e tiver um quarto ventilado.',
          },
        ],
        items: [
          'Para inferência sem GPU no Japão com mini PC, consulte nosso [guia de mini PCs para o Japão](/pt/prompt-bites/best-mini-pc-local-llm-japan).',
          'Para os melhores modelos em japonês, consulte nosso [guia de modelos LLM em japonês](/pt/prompt-bites/best-japanese-language-models-local).',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.co.jp/s?k=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB',
            productCategory: 'gpu',
            label: 'Ver preço da RTX 3060 12 GB na Amazon.co.jp',
          },
          {
            url: 'https://www.tsukumo.co.jp/search/?keyword=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB',
            productCategory: 'gpu',
            label: 'Ver preço da RTX 3060 12 GB na Tsukumo (ツクモ)',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=RTX+4060+Ti+16GB',
            productName: 'NVIDIA RTX 4060 Ti 16 GB',
            productCategory: 'gpu',
            label: 'Ver preço da RTX 4060 Ti 16 GB na Amazon.co.jp',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=RX+7800+XT',
            productName: 'AMD RX 7800 XT 16 GB',
            productCategory: 'gpu',
            label: 'Ver preço da RX 7800 XT na Amazon.co.jp',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=RTX+5060+Ti+16GB',
            productName: 'NVIDIA RTX 5060 Ti 16 GB',
            productCategory: 'gpu',
            label: 'Ver preço da RTX 5060 Ti 16 GB na Amazon.co.jp',
          },
        ],
      },
      body2: {
        id: 'buying-guide',
        title: 'Guia de compra no Japão',
        content: [
          '<strong>O Japão oferece dois canais de compra confiáveis para GPUs: novo em varejistas autorizados (Amazon.co.jp, Tsukumo, Dospara, Yodobashi Camera) e usado no Mercari, Yahoo Auctions ou Janpara em Akihabara.</strong> Para compradores de primeira vez, Akihabara tem uma vantagem decisiva: você pode inspecionar a placa pessoalmente e sair no mesmo dia.',
          'Varejistas de GPUs novas no Japão: Amazon.co.jp entrega em todo o país com Prime no dia seguinte. Tsukumo (ツクモ) em 1-chome, Akihabara tem o estoque mais amplo e equipe experiente para builds LLM. Dospara (ドスパラ) Akihabara é forte em placas NVIDIA. Yodobashi Camera (ヨドバシカメラ) Multi Akiba cobre todas as marcas principais com pontos Yodobashi.',
          'Fontes de GPUs usadas: Mercari (メルカリ) e Yahoo! Auctions (Yahoo!オークション) oferecem a maior seleção, e a Dospara vende placas usadas. A Janpara (じゃんぱら) é especializada em usados, mas em 26 de dezembro de 2026 [sua loja online estava suspensa após um acesso não autorizado](https://www.janpara.co.jp/sale/search/result/?KEYWORDS=rtx3090). Ao comprar no Mercari: verifique o status de 保証 (garantia), pergunte se a GPU foi usada para マイニング (mineração) e evite anúncios sem várias fotos nítidas da placa real. Uma placa usada para minerar pode ter funcionado sob carga dia e noite: pergunte pelo histórico e verifique ventoinhas e temperaturas.',
          'Matriz de decisão de orçamento (equivalente em reais): cerca de R$1.900 → RTX 3060 12 GB usada. Cerca de R$2.440 → RTX 3060 12 GB nova. Cerca de R$3.150 → RX 7800 XT 16 GB usada. Cerca de R$4.360 → RTX 5060 Ti 16 GB nova. A partir de cerca de R$6.600 → RTX 3090 usada (somente se puder inspecioná-la e tiver um quarto dedicado e bem ventilado).',
          'Nota sobre eletricidade no Japão: média de ¥31/kWh (2026). A 8 horas de inferência diária: RTX 3060 12 GB (170W) custa ~¥1.265/mês. RTX 4060 Ti 16 GB (165W) custa ~¥1.229/mês. RTX 3090 24 GB (350W) custa ~¥2.604/mês.',
        ],
        affiliateLinks: [
          {
            url: 'https://jp.mercari.com/search?keyword=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB (usada)',
            productCategory: 'gpu',
            label: 'Buscar RTX 3060 12 GB usada no Mercari (メルカリ)',
          },
          {
            url: 'https://auctions.yahoo.co.jp/search/search?p=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB (usada)',
            productCategory: 'gpu',
            label: 'Buscar RTX 3060 12 GB usada no Yahoo Auctions (Yahoo!オークション)',
          },
          {
            url: 'https://www.janpara.co.jp/sale/search/?KEYWORDS=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB (usada)',
            productCategory: 'gpu',
            label: 'Buscar RTX 3060 12 GB usada na Janpara (じゃんぱら)',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'FAQ: Comprar uma GPU para LLMs locais no Japão',
        faqs: [
          {
            q: 'Qual é a GPU com melhor custo-benefício (コスパ) para LLMs locais no Japão em 2026?',
            a: 'A RTX 3060 12 GB é a melhor escolha por custo-benefício: em 26 de dezembro de 2026, cerca de R$1.880 usada ou R$2.440 nova. Seus 12 GB de VRAM comportam modelos 7B e modelos densos de 12B a 14B em Q4, e o CUDA funciona sem configuração adicional. Para 16 GB, uma RX 7800 XT usada (~R$3.000–3.250) é a opção mais barata encontrada, e uma RTX 5060 Ti 16 GB nova (~R$4.360) tem garantia. Uma RTX 3090 24 GB usada (~R$6.560–8.200) oferece 24 GB para modelos da classe 30B, mas pode ter histórico de mineração de 2021–22 e consome 350W.',
          },
          {
            q: 'Qual é a diferença entre a RTX 3060 12 GB e a versão de 8 GB?',
            a: 'A versão de 8 GB consegue executar a maioria dos modelos 7B em quantização Q4_K_M sem problemas — um modelo 7B nessa quantização precisa de apenas cerca de 4-5 GB de VRAM, o que cabe em 8 GB mesmo com o overhead de contexto típico. A diferença real aparece mais acima: a versão de 12 GB tem margem suficiente para modelos 13B-14B, janelas de contexto mais longas e quantização Q5_K_M ou Q8 de maior qualidade em 7B, algo que a placa de 8 GB suporta com menos folga. Para LLMs locais, a versão de 12 GB é a compra mais duradoura se o orçamento permitir, mas a versão de 8 GB não é inutilizável — apenas fica sem margem mais cedo ao migrar para modelos maiores ou contextos mais longos.',
          },
          {
            q: 'O Ollama funciona com GPUs AMD como a RX 7800 XT?',
            a: 'Sim. A [documentação de GPU do Ollama](https://docs.ollama.com/gpu) lista a RX 7800 XT para AMD ROCm no Linux e no Windows; no Windows é preciso um driver AMD recente compatível com ROCm. O suporte em outras ferramentas de IA local varia, e o NVIDIA CUDA é o caminho com suporte mais amplo, então para a configuração mais simples a RTX 3060 12 GB ou a RTX 5060 Ti 16 GB são escolhas mais fáceis.',
          },
          {
            q: 'O que devo verificar ao comprar no Mercari (メルカリ)?',
            a: 'Verifique o status de garantia (保証) na listagem — idealmente com pelo menos um mês de garantia do fabricante restante. Pergunte diretamente ao vendedor se a GPU foi usada para mineração (マイニング). Verifique se a avaliação do vendedor está acima de 95% e compre apenas de listagens com várias fotos claras da placa real.',
          },
          {
            q: 'Dá para usar uma eGPU com um MacBook para inferência local no Japão?',
            a: 'Com o Ollama em um MacBook com Apple Silicon, não. [A Apple só oferece suporte a GPUs externas em Macs com Intel](https://support.apple.com/en-us/102363) e lista apenas placas AMD Radeon, então uma RTX 3060 ou 4060 Ti em um gabinete eGPU não acelera o Ollama nem o llama.cpp nesses Macs. O driver TinyGPU da Tiny Corp permite computação em eGPU via tinygrad, não via Ollama. No Apple Silicon, a melhoria útil é mais memória unificada. Veja também: [eGPU no Mac para Ollama](/pt/prompt-bites/best-egpu-ollama-macbook).',
          },
          {
            q: 'Quais são os custos de eletricidade para rodar uma GPU no Japão?',
            a: 'O Japão tem média de aproximadamente ¥31/kWh em 2026. A 4 horas de inferência diária: RTX 3060 12 GB (170W) custa ~¥632/mês. RTX 4060 Ti 16 GB (165W) custa ~¥615/mês. RTX 3090 24 GB (350W) custa ~¥1.302/mês. A 8 horas/dia, dobre esses valores. Inclua isso no cálculo do custo total de propriedade antes de comprar.',
          },
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    theme: 'Hardware Guides',
    heroImage: '/images/best-gpu-local-llm-japan-price-overview-hero-ko.webp',
    title: '일본에서 로컬 LLM용 최고의 가성비 GPU는 무엇입니까?',
    seoTitle: '일본 로컬 LLM 가성비 최고 GPU 2026: RTX 3060',
    metaDescription:
      '일본에서 로컬 LLM용 가성비 최고 GPU는 RTX 3060 12GB: 중고 약 $335, 신품 약 $430(2026년 12월 26일). 16GB는 RX 7800 XT와 RTX 5060 Ti.',
    publishDate: '2026-05-27',
    dateModified: '2026-11-30',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-02-27',
    current_models_mentioned: [],
    current_hardware_mentioned: ['RTX 3060 12GB', 'RX 7800 XT 16GB', 'RTX 4060 Ti 16GB', 'RTX 5060 Ti 16GB', 'RTX 3090 24GB'],
    educationalLevel: 'Intermediate',
    audience: '로컬 LLM 추론을 위해 GPU를 구매하는 일본 거주 사용자',
    affiliateDisclosure: true,
    parentArticle: '/local-llms/best-budget-gpus-local-llm',
    siblingBites: ['best-ollama-models-rtx-3060-12gb', 'best-egpu-ollama-macbook'],
    is_living_page: false,
    readTime: '5분 분량',
    leadAnswerBlock:
      '일본에서 RTX 3060 12 GB는 가격 대비 성능이 가장 좋습니다. 2026년 12월 26일 기준 중고 약 $335, 신품 약 $430입니다. 12 GB VRAM에는 7B 모델과 Q4의 조밀한 12B–14B 모델이 들어갑니다. 커뮤니티가 제출한 [llama.cpp CUDA 스코어보드](https://github.com/ggml-org/llama.cpp/discussions/15013)에는 이 카드의 Llama 2 7B Q4_0 속도가 75.6 tok/s로 나와 있습니다. 16 GB가 필요하면 확인한 것 중 가장 저렴한 선택은 중고 RX 7800 XT(약 $530부터)이고, 신품 RTX 5060 Ti 16 GB(약 $770)는 보증이 있습니다. 중고 RTX 3090 24 GB는 개인 판매자 기준 약 $1,160–1,450이며 채굴에 사용되었을 수 있습니다.',
    toc: [
      { label: '일본의 가격대별 GPU', anchor: '#gpus-by-price' },
      { label: '일본 구매 가이드', anchor: '#buying-guide' },
      { label: '자주 묻는 질문', anchor: '#faq' },
    ],
    intro:
      '일본의 GPU 가격에는 10% 소비세가 포함되며 자주 바뀝니다. 이 가이드는 2026년 12월 26일 일본 가격 비교 사이트, 중고 매물, 경매 결과에서 확인한 가격으로 로컬 LLM용 GPU 5종을 비교합니다. 달러 금액은 당일 환율로 환산했습니다.',
    quickAnswerTop: {
      ko: {
        question: '일본에서 로컬 LLM용 가성비 최고의 GPU는 무엇입니까?',
        answer:
          '2026년 12월 26일에 확인한 가격 기준으로 RTX 3060 12 GB가 일본에서 가성비 최고입니다. 중고 약 $335, 신품 약 $430입니다. 7B 모델과 Q4의 조밀한 12B–14B 모델이 들어가며, CUDA는 추가 설정 없이 작동합니다.',
        bullets: [
          'RTX 3060 12 GB: 중고 약 $335 / 신품 약 $430 — 7B~14B 모델 최고 가성비',
          'RX 7800 XT 16 GB: 중고 약 $530–575 — 확인한 것 중 가장 저렴한 16 GB 카드, AMD ROCm',
          'RTX 5060 Ti 16 GB: 신품 약 $770 — 보증이 있는 16 GB. 중고 RTX 4060 Ti 16 GB(약 $710–785)와 차이가 작음',
          'RTX 3090 24 GB: 중고 약 $1,160–1,450 — 채굴 이력 가능성, 350W(월 ~¥2,604)',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '최고 가성비: RTX 3060 12 GB 중고 약 $335 / 신품 약 $430 (2026년 12월 26일) — 7B 모델과 Q4의 조밀한 12B–14B 모델 실행',
          '보증이 있는 16 GB: RTX 5060 Ti 16 GB 신품 약 $770',
          '확인한 것 중 가장 저렴한 16 GB: 중고 RX 7800 XT 약 $530–575, Linux와 Windows에서 AMD ROCm 지원',
          'RTX 3090 24 GB: 중고만 있으며 약 $1,160–1,450. 350W는 ¥31/kWh 기준 월 ~¥2,604',
          '중고 시장: Mercari (メルカリ), Yahoo Auctions (Yahoo!オークション), Dospara (ドスパラ) 중고 재고',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '중고 약 $335, 신품 약 $430인 RTX 3060 12 GB가 일본에서 로컬 LLM용 가성비 최고 GPU입니다.',
          },
          {
            type: 'plain-terms',
            text: 'RTX 3060 12 GB에는 7B 모델과 Q4의 조밀한 12B–14B 모델이 들어갑니다. 2026년 12월 26일 Dospara의 중고는 약 $335, 신품은 약 $430였습니다.',
          },
        ],
      },
      body1: {
        id: 'gpus-by-price',
        title: '일본의 가격대별 GPU',
        content: [
          '<strong>일본의 GPU 가격에는 10% 소비세가 포함되며 자주 바뀝니다. 아래 5종의 카드는 중고 약 $335(RTX 3060 12 GB)부터 중고 약 $1,450(RTX 3090 24 GB)까지입니다.</strong>',
          '가격은 2026년 12월 26일에 확인했으며 당일 환율로 달러 환산했습니다. 신품: [gpuprix RTX 3060](https://gpuprix.com/ja/japan/gpus/geforce-rtx-3060-12gb), [RTX 5060 Ti 16 GB](https://gpuprix.com/ja/japan/gpus/geforce-rtx-5060-ti-16gb), [RTX 4060 Ti 16 GB](https://gpuprix.com/ja/japan/gpus/geforce-rtx-4060-ti-16gb), [RX 7800 XT](https://gpuprix.com/ja/japan/gpus/radeon-rx-7800-xt). 중고: Dospara의 [RTX 3060](https://www.dospara.co.jp/products/all-item?q=RTX3060+12GB), [RTX 4060 Ti](https://www.dospara.co.jp/products/all-item?q=RTX+4060+Ti+16GB), [RX 7800 XT](https://www.dospara.co.jp/products/all-item?q=RX7800XT) 매물. RTX 3090은 [Dospara에 재고가 없었고](https://www.dospara.co.jp/products/all-item?q=RTX3090+24GB), 가격 범위는 [price-rank](https://price-rank.com/p/9362?condition=used) 매물(최저 ¥234,500)과 [2026년 11월 13–16일 Yahoo 경매 낙찰 결과](https://corespec-pc.com/column_used_gpu_risk.html)(¥188,000–230,000)를 바탕으로 합니다. RTX 4060 Ti와 RX 7800 XT 신품은 약 $1,390의 잔여 재고만 있어 중고 가격만 표시합니다. 검증된 중고 RTX 5060 Ti 가격은 없습니다.',
        ],
        columns: ['GPU + VRAM', '신품 / 중고 가격 (USD)', '추천 용도'],
        rows: [
          {
            'GPU + VRAM': 'RTX 3060 12GB',
            '신품 / 중고 가격 (USD)': '~$430 / ~$335',
            '추천 용도': '7B~14B 모델, 최고 가성비',
          },
          {
            'GPU + VRAM': 'RX 7800 XT 16GB',
            '신품 / 중고 가격 (USD)': '— / ~$530–575',
            '추천 용도': '가장 저렴한 16 GB 카드, AMD ROCm(Linux·Windows)',
          },
          {
            'GPU + VRAM': 'RTX 4060 Ti 16GB',
            '신품 / 중고 가격 (USD)': '— / ~$710–785',
            '추천 용도': 'CUDA 16 GB, 중고만',
          },
          {
            'GPU + VRAM': 'RTX 5060 Ti 16GB',
            '신품 / 중고 가격 (USD)': '~$770 / —',
            '추천 용도': 'CUDA 16 GB, 보증 있는 신품',
          },
          {
            'GPU + VRAM': 'RTX 3090 24GB',
            '신품 / 중고 가격 (USD)': '— / ~$1,160–1,450',
            '추천 용도': '30B급 모델(채굴 이력 확인, 350W)',
          },
        ],
        callouts: [
          {
            type: 'verdict',
            text: 'RTX 3060 12 GB — 추천 대상: 첫 GPU 빌드, 7B~14B 모델, 예산이 빠듯한 경우. 비추천: 14B보다 큰 모델이 필요한 경우.',
          },
          {
            type: 'verdict',
            text: 'RTX 4060 Ti 16 GB — 추천 대상: 중고 CUDA 16 GB 카드를 찾는 경우. 비추천: 약 $60를 더 내고 보증 있는 신품 RTX 5060 Ti 16 GB를 살 수 있는 경우.',
          },
          {
            type: 'verdict',
            text: 'RX 7800 XT 16 GB — 추천 대상: 16 GB를 가장 저렴하게 구하고 Linux 또는 Windows에서 ROCm을 쓰는 경우. 비추천: CUDA 생태계를 선호하는 경우.',
          },
          {
            type: 'verdict',
            text: 'RTX 5060 Ti 16 GB — 추천 대상: 보증 있는 신품 16 GB를 원하는 경우. 비추천: RTX 3060 12 GB로 원하는 모델 크기가 충분한 경우.',
          },
          {
            type: 'warning',
            text: 'RTX 3090 24 GB — 중고 약 $1,160–1,450(2026년 12월 26일 확인). 30 시리즈는 2021–22년 채굴 붐 당시 판매 중이었으므로 중고 카드는 채굴에 사용되었을 수 있습니다. 또한 350W(¥31/kWh 기준 월 ~¥2,604 전기료)를 소비합니다. 24 GB가 꼭 필요하고, 직접 검수할 수 있으며, 환기되는 공간이 있을 때만 구입하십시오.',
          },
        ],
        items: [
          'GPU 없이 일본에서 미니 PC로 추론하는 방법은 [일본 미니 PC 가이드](/ko/prompt-bites/best-mini-pc-local-llm-japan)를 참조하십시오.',
          '일본어 최적화 LLM 모델은 [일본어 LLM 모델 가이드](/ko/prompt-bites/best-japanese-language-models-local)를 참조하십시오.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.co.jp/s?k=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB',
            productCategory: 'gpu',
            label: 'Amazon.co.jp에서 RTX 3060 12 GB 가격 확인',
          },
          {
            url: 'https://www.tsukumo.co.jp/search/?keyword=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB',
            productCategory: 'gpu',
            label: 'Tsukumo (ツクモ)에서 RTX 3060 12 GB 가격 확인',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=RTX+4060+Ti+16GB',
            productName: 'NVIDIA RTX 4060 Ti 16 GB',
            productCategory: 'gpu',
            label: 'Amazon.co.jp에서 RTX 4060 Ti 16 GB 가격 확인',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=RX+7800+XT',
            productName: 'AMD RX 7800 XT 16 GB',
            productCategory: 'gpu',
            label: 'Amazon.co.jp에서 RX 7800 XT 가격 확인',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=RTX+5060+Ti+16GB',
            productName: 'NVIDIA RTX 5060 Ti 16 GB',
            productCategory: 'gpu',
            label: 'Amazon.co.jp에서 RTX 5060 Ti 16 GB 가격 확인',
          },
        ],
      },
      body2: {
        id: 'buying-guide',
        title: '일본 구매 가이드',
        content: [
          '<strong>일본에서는 GPU를 구입할 수 있는 두 가지 신뢰할 수 있는 채널이 있습니다: 공인 판매점(Amazon.co.jp, Tsukumo, Dospara, Yodobashi Camera)에서 신품 구입, 그리고 Mercari·Yahoo Auctions 또는 아키하바라의 Janpara에서 중고 구입입니다.</strong> 처음 구매하는 분께는 아키하바라가 결정적인 장점이 있습니다. 직접 카드를 확인하고 당일 가져갈 수 있습니다.',
          '일본의 신품 GPU 판매점: Amazon.co.jp는 전국에 Prime 익일 배송을 합니다. Tsukumo (ツクモ) 아키하바라 1초메는 가장 넓은 재고를 보유합니다. Dospara (ドスパラ) 아키하바라는 NVIDIA 카드를 강점으로 합니다. Yodobashi Camera (ヨドバシカメラ) Multi Akiba는 모든 주요 브랜드를 취급합니다.',
          '중고 GPU 구입처: Mercari (メルカリ)와 Yahoo! Auctions (Yahoo!オークション)가 선택지가 가장 많고, Dospara도 중고 카드를 판매합니다. Janpara (じゃんぱら)는 중고 전문점이지만 2026년 12월 26일에는 [무단 접근 때문에 온라인 매장이 중단된 상태였습니다](https://www.janpara.co.jp/sale/search/result/?KEYWORDS=rtx3090). Mercari에서 살 때는 保証(보증) 상태를 확인하고, 판매자에게 マイニング(채굴)에 사용했는지 묻고, 실물 사진이 여러 장 없는 매물은 피하십시오. 채굴에 쓴 카드는 밤낮으로 부하가 걸렸을 수 있으니 이력을 묻고 팬과 온도를 확인하십시오.',
          '예산별 의사결정 매트릭스(달러 환산): 약 $340 → 중고 RTX 3060 12 GB. 약 $430 → 신품 RTX 3060 12 GB. 약 $560 → 중고 RX 7800 XT 16 GB. 약 $770 → 신품 RTX 5060 Ti 16 GB. 약 $1,160 이상 → 중고 RTX 3090(직접 검수 가능하며 전용 공간과 충분한 환기가 있는 경우에만).',
          '일본 전기 요금 참고: 2026년 기준 평균 ¥31/kWh입니다. 하루 8시간 사용 시: RTX 3060 12 GB (170W)는 월 ~¥1,265. RTX 4060 Ti 16 GB (165W)는 월 ~¥1,229. RTX 3090 24 GB (350W)는 월 ~¥2,604입니다.',
        ],
        affiliateLinks: [
          {
            url: 'https://jp.mercari.com/search?keyword=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB (중고)',
            productCategory: 'gpu',
            label: 'Mercari (メルカリ)에서 RTX 3060 12 GB 중고 검색',
          },
          {
            url: 'https://auctions.yahoo.co.jp/search/search?p=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB (중고)',
            productCategory: 'gpu',
            label: 'Yahoo Auctions (Yahoo!オークション)에서 RTX 3060 12 GB 검색',
          },
          {
            url: 'https://www.janpara.co.jp/sale/search/?KEYWORDS=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB (중고)',
            productCategory: 'gpu',
            label: 'Janpara (じゃんぱら)에서 RTX 3060 12 GB 검색',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문: 일본에서 로컬 LLM용 GPU 구매',
        faqs: [
          {
            q: '2026년 일본에서 로컬 LLM용으로 가성비(コスパ)가 가장 좋은 GPU는 무엇입니까?',
            a: '가성비 최고는 RTX 3060 12 GB입니다. 2026년 12월 26일 기준 중고 약 $335, 신품 약 $430입니다. 12 GB VRAM에는 7B 모델과 Q4의 조밀한 12B–14B 모델이 들어가며, CUDA는 추가 설정 없이 작동합니다. 16 GB가 필요하면 확인한 것 중 가장 저렴한 선택은 중고 RX 7800 XT(약 $530–575)이고, 신품 RTX 5060 Ti 16 GB(약 $770)는 보증이 있습니다. 중고 RTX 3090 24 GB(약 $1,160–1,450)는 30B급 모델용 24 GB를 제공하지만 2021–22년 채굴 이력이 있을 수 있으며 350W를 소비합니다.',
          },
          {
            q: 'RTX 3060 12 GB와 8 GB 버전의 차이점은 무엇입니까?',
            a: '8 GB 버전도 Q4_K_M 양자화에서 대부분의 7B 모델을 문제없이 실행할 수 있습니다. 이 양자화에서 7B 모델에 필요한 VRAM은 약 4-5 GB로, 일반적인 컨텍스트 오버헤드를 더해도 8 GB 안에 들어갑니다. 실제 차이는 그보다 위에서 나타납니다. 12 GB 버전은 12B-14B 모델, 더 긴 컨텍스트 윈도, 7B에서의 고품질 Q5_K_M 또는 Q8 양자화까지 여유롭게 처리할 수 있는 반면, 8 GB 카드는 이 부분에서 여유가 덜합니다. 예산이 허락한다면 로컬 LLM용으로는 12 GB 버전이 더 미래 지향적인 선택이지만, 8 GB 버전이 쓸모없는 것은 아닙니다 — 더 큰 모델이나 더 긴 컨텍스트로 넘어갈 때 여유가 조금 더 일찍 바닥날 뿐입니다.',
          },
          {
            q: 'Ollama는 RX 7800 XT와 같은 AMD GPU에서 작동합니까?',
            a: '예. [Ollama GPU 문서](https://docs.ollama.com/gpu)에는 RX 7800 XT가 Linux와 Windows 모두에서 AMD ROCm 지원 GPU로 올라 있습니다. Windows에서는 ROCm을 지원하는 최신 AMD 드라이버가 필요합니다. 다른 로컬 AI 도구의 지원 수준은 제각각이며, NVIDIA CUDA가 더 폭넓게 지원됩니다. 가장 간단하게 설정하려면 RTX 3060 12 GB나 RTX 5060 Ti 16 GB가 더 쉬운 선택입니다.',
          },
          {
            q: 'Mercari (メルカリ)에서 구입할 때 무엇을 확인해야 합니까?',
            a: '매물에서 보증 상태(保証)를 확인하십시오. 이상적으로는 제조사 보증이 최소 1개월 이상 남아 있어야 합니다. 판매자에게 GPU가 채굴(マイニング)에 사용된 적 있는지 직접 문의하십시오. 판매자 평점이 95% 이상인지 확인하고, 실제 카드의 선명한 사진이 여러 장 있는 매물에서만 구입하십시오.',
          },
          {
            q: '일본에서 MacBook에 eGPU를 연결하여 로컬 추론을 사용할 수 있습니까?',
            a: 'Apple Silicon MacBook의 Ollama에서는 사용할 수 없습니다. [Apple은 Intel Mac에서만 외장 GPU를 지원하며](https://support.apple.com/en-us/102363) AMD Radeon 카드만 안내하므로, eGPU 인클로저의 RTX 3060이나 4060 Ti로는 해당 Mac에서 Ollama나 llama.cpp가 빨라지지 않습니다. Tiny Corp의 TinyGPU 드라이버는 tinygrad를 통한 eGPU 연산을 지원하지만 Ollama에는 적용되지 않습니다. Apple Silicon에서는 통합 메모리를 늘리는 것이 유효한 업그레이드입니다. 함께 보기: [Mac eGPU와 Ollama](/ko/prompt-bites/best-egpu-ollama-macbook).',
          },
          {
            q: '일본에서 GPU를 실행할 때 전기 요금은 얼마입니까?',
            a: '2026년 기준 일본의 평균 전기 요금은 약 ¥31/kWh입니다. 하루 4시간 사용 시: RTX 3060 12 GB (170W)는 월 ~¥632. RTX 4060 Ti 16 GB (165W)는 월 ~¥615. RTX 3090 24 GB (350W)는 월 ~¥1,302입니다.',
          },
        ],
      },
    },
  },
}
