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
      'RTX 3060 12 GB is the best-value GPU for local LLMs in Japan (~¥45,000). Used RTX 3090 ~¥130,000–180,000 may have a mining history; a new RTX 5060 Ti 16 GB carries less risk.',
    publishDate: '2026-05-27',
    dateModified: '2026-11-30',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-02-27',
    current_models_mentioned: [],
    current_hardware_mentioned: ['RTX 3060 12GB', 'RTX 4060 Ti 16GB', 'RX 7800 XT 16GB', 'RTX 3090 24GB'],
    educationalLevel: 'Intermediate',
    audience: 'Japan-based users buying a GPU for local LLM inference',
    affiliateDisclosure: true,
    affiliatePage: true,
    parentArticle: '/local-llms/best-budget-gpus-local-llm',
    siblingBites: ['best-ollama-models-rtx-3060-12gb', 'best-egpu-ollama-macbook'],
    is_living_page: false,
    leadAnswerBlock:
      'In Japan, the RTX 3060 12 GB offers the best price-performance for local LLMs (new ~¥45,000, used ~¥27,000): 12 GB of VRAM holds 7B models and dense 12B–14B models at Q4; the community [llama.cpp CUDA scoreboard](https://github.com/ggml-org/llama.cpp/discussions/15013) lists 75.6 tok/s for Llama 2 7B Q4_0 on this card. It is sold at Tsukumo and Dospara in Akihabara. A used RTX 3090 24 GB now runs ~¥130,000–180,000 — but the 30 series was on sale during the 2021–22 mining boom and a used card may have been mined on, so for cost-performance a new RTX 5060 Ti 16 GB (~¥100,000) or a used RX 7800 XT (~¥55,000) is the safer value pick.',
    toc: [
      { label: 'GPUs by Price Range in Japan', anchor: '#gpus-by-price' },
      { label: 'Japan Buying Guide', anchor: '#buying-guide' },
      { label: 'FAQ', anchor: '#faq' },
    ],
    intro:
      'GPU prices in Japan include 10% consumption tax and change often. Used cards from Mercari, Yahoo Auctions or Janpara usually cost less than new ones. This guide maps the four GPUs worth buying in Japan to their real August 2026 street prices — both new at Tsukumo, Dospara, Yodobashi, and used online.',
    quickAnswerTop: {
      en: {
        question: 'What is the best value GPU for local LLMs in Japan?',
        answer:
          'At August 2026 prices, the RTX 3060 12GB at ~¥45,000 new (¥27,000 used) is the best value GPU for local LLMs in Japan. 12 GB of VRAM holds 7B models and dense 12B–14B models at Q4, and CUDA works without extra setup.',
        bullets: [
          'RTX 3060 12GB: ¥45,000 new / ¥27,000 used — best value for 7B to 14B models.',
          'RTX 4060 Ti 16GB: ¥72,000 new / ¥55,000 used — 16 GB for more context and larger models.',
          'RTX 3090 24GB used ~¥130,000–180,000 — may have a mining history; skip for apartments (350W ~¥2,604/month) unless inspected.',
          'Safer コスパ pick: new RTX 5060 Ti 16GB (~¥100,000) or used RX 7800 XT (~¥55,000) — lower mining-history risk.',
        ],
        updatedDate: '2026-07',
      },
      de: {
        question: 'Welche GPU bietet in Japan das beste Preis-Leistungs-Verhältnis für lokale LLMs?',
        answer:
          'Zu Preisen vom August 2026 bietet die RTX 3060 12 GB für ~¥45.000 neu (¥27.000 gebraucht) in Japan das beste Preis-Leistungs-Verhältnis. Ihre 12 GB VRAM fassen 7B-Modelle und dichte 12B- bis 14B-Modelle in Q4.',
        bullets: [
          'RTX 3060 12 GB: ¥45.000 neu / ¥27.000 gebraucht — bestes Preis-Leistungs-Verhältnis für 7B- bis 14B-Modelle.',
          'RTX 4060 Ti 16 GB: ¥72.000 neu / ¥55.000 gebraucht — 16 GB für mehr Kontext und größere Modelle.',
          'RTX 3090 24 GB gebraucht ~¥130.000–180.000 — für japanische Apartments nicht empfohlen: 350 W.',
        ],
        updatedDate: '2026-05',
      },
      fr: {
        question: 'Quel est le GPU au meilleur rapport qualité-prix pour LLM locaux au Japon ?',
        answer:
          'Aux prix d\'août 2026, la RTX 3060 12 Go à ~¥45 000 neuve (¥27 000 d\'occasion) offre le meilleur rapport qualité-prix au Japon. Ses 12 Go de VRAM contiennent des modèles 7B et des modèles denses de 12B à 14B en Q4.',
        bullets: [
          'RTX 3060 12 Go : ¥45 000 neuve / ¥27 000 occasion — meilleur rapport qualité-prix pour les modèles 7B à 14B.',
          'RTX 4060 Ti 16 Go : ¥72 000 neuve / ¥55 000 occasion — 16 Go pour plus de contexte et des modèles plus grands.',
          'RTX 3090 24 Go d\'occasion ~¥130 000–180 000 — à éviter dans les appartements japonais : 350 W.',
        ],
        updatedDate: '2026-05',
      },
      ja: {
        question: '日本でコスパ最強のローカルLLM用GPUは？',
        answer:
          '2026年8月時点の価格では、RTX 3060 12 GB（新品~¥45,000、中古~¥27,000）が日本でコスパ最強です。12 GB VRAMには7Bモデルと、Q4の密な12B〜14Bモデルが収まります。秋葉原のツクモ、ドスパラで購入できます。',
        bullets: [
          'RTX 3060 12 GB：新品¥45,000/中古¥27,000 — 7B〜14Bモデルに最高のコスパ。',
          'RTX 4060 Ti 16 GB：新品¥72,000/中古¥55,000 — 16 GBでより長いコンテキストや大きいモデルに対応。',
          'RTX 3090 24 GB 中古~¥130,000–180,000 — 日本のアパートでは非推奨：350Wで電気代約¥2,604/月。',
        ],
        updatedDate: '2026-05',
      },
      zh: {
        question: '在日本性价比最高的本地LLM显卡是什么？',
        answer:
          '按2026年8月的价格，RTX 3060 12 GB（新品约¥45,000，二手约¥27,000）在日本性价比最高。12 GB显存可装下7B模型以及Q4量化的12B–14B稠密模型。可在秋叶原的Tsukumo和Dospara购买。',
        bullets: [
          'RTX 3060 12 GB：新品¥45,000/二手¥27,000 — 7B至14B模型最佳性价比。',
          'RTX 4060 Ti 16 GB：新品¥72,000/二手¥55,000 — 16 GB可容纳更长上下文和更大模型。',
          'RTX 3090 24 GB二手约¥130,000–180,000 — 日本公寓不推荐：350W功耗约¥2,604/月电费。',
        ],
        updatedDate: '2026-05',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Best value: RTX 3060 12GB at ~¥45,000 new / ¥27,000 used (August 2026) — runs 7B models and dense 12B–14B models at Q4',
          'Mid-range: RTX 4060 Ti 16GB at ¥72,000 new — 16 GB for longer context and larger models than 12 GB holds',
          'AMD alternative: RX 7800 XT 16GB at ¥70,000 — 16 GB VRAM, AMD ROCm on Linux and Windows',
          'Avoid: RTX 3090 24GB in Japan apartments — 350W TDP draws ~¥2,604/month at ¥31/kWh',
          'Used market: Mercari (メルカリ), Yahoo Auctions (Yahoo!オークション), Janpara (じゃんぱら) in Akihabara',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'The RTX 3060 12GB at ~¥45,000 new is the best value GPU for local LLMs in Japan.',
          },
          {
            type: 'plain-terms',
            text: 'The RTX 3060 12GB holds 7B models and dense 12B–14B models at Q4 and is sold at Tsukumo and Dospara in Akihabara, or used on Mercari for about ¥27,000 (August 2026).',
          },
        ],
      },
      body1: {
        id: 'gpus-by-price',
        title: 'GPUs by Price Range in Japan',
        content: [
          '<strong>GPU prices in Japan include 10% consumption tax and change often. The cards below cover every realistic budget for local LLM inference from ~¥27,000 used (RTX 3060 12GB) to ~¥130,000–180,000 used (RTX 3090 24GB).</strong>',
          'The table below uses August 2026 street prices from Tsukumo, Dospara, and Yodobashi for new cards, and Mercari/Yahoo Auctions midpoints for used. Prices fluctuate — verify before buying. Prices have moved since August: on 26 December 2026, [gpuprix](https://gpuprix.com/ja/japan/gpus/geforce-rtx-3060-12gb) listed the cheapest new RTX 3060 12GB in Japan at ¥69,800.',
        ],
        columns: ['GPU + VRAM', 'New / Used Price (¥)', 'Best for'],
        rows: [
          {
            'GPU + VRAM': 'RTX 3060 12GB',
            'New / Used Price (¥)': '¥45,000 / ¥27,000',
            'Best for': '7B–14B models, best value entry',
          },
          {
            'GPU + VRAM': 'RTX 4060 Ti 16GB',
            'New / Used Price (¥)': '¥72,000 / ¥55,000',
            'Best for': '16 GB: longer context, larger models',
          },
          {
            'GPU + VRAM': 'RX 7800 XT 16GB',
            'New / Used Price (¥)': '¥70,000 / ¥55,000',
            'Best for': 'AMD ROCm on Linux and Windows',
          },
          {
            'GPU + VRAM': 'RTX 5060 Ti 16GB',
            'New / Used Price (¥)': '~¥100,000 / —',
            'Best for': 'Newer 16GB card, warranty, no mining-history risk',
          },
          {
            'GPU + VRAM': 'RTX 3090 24GB',
            'New / Used Price (¥)': '— / ~¥130,000–180,000',
            'Best for': '30B+ models (CAUTION: check mining history; 350W, too hot for apartments)',
          },
        ],
        callouts: [
          {
            type: 'verdict',
            text: 'RTX 3060 12GB — Best for: first GPU build, 7B to 14B models, budget buyers. Skip if: you need models larger than 14B.',
          },
          {
            type: 'verdict',
            text: 'RTX 4060 Ti 16GB — Best for: longer context and models above 14B that fit in 16 GB. Skip if: budget is tight and 14B is enough.',
          },
          {
            type: 'verdict',
            text: 'RX 7800 XT 16GB — Best for: AMD fans, ROCm on Linux or Windows. Skip if: you prefer the CUDA ecosystem.',
          },
          {
            type: 'verdict',
            text: 'RTX 5060 Ti 16GB — Best for: buyers who want a new card with a warranty and more than 12 GB, without the used-market risk of a mining-era RTX 3090. Skip if: the RTX 3060 12GB already covers your model sizes and you want to save money.',
          },
          {
            type: 'warning',
            text: 'RTX 3090 24GB — used ~¥130,000–180,000 in August 2026, but the 30 series (3080/3090) was on sale during the 2021–22 mining boom, so a used card may have been used for mining. It also draws 350W (~¥2,604/month at ¥31/kWh). Buy only if you can inspect the card and have a dedicated, ventilated room — otherwise a new RTX 5060 Ti 16GB (~¥100,000) is the safer value.',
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
            priceRange: '¥27,000-40,000',
            label: 'Check RTX 3060 12GB price on Amazon.co.jp',
          },
          {
            url: 'https://www.tsukumo.co.jp/search/?keyword=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12GB',
            productCategory: 'gpu',
            priceRange: '¥45,000',
            label: 'Check RTX 3060 12GB price at Tsukumo (ツクモ)',
          },
          {
            url: 'https://www.dospara.co.jp/search/?keywords=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12GB',
            productCategory: 'gpu',
            priceRange: '¥45,000',
            label: 'Check RTX 3060 12GB price at Dospara (ドスパラ)',
          },
          {
            url: 'https://www.yodobashi.com/category/11010/11012/?searchWord=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12GB',
            productCategory: 'gpu',
            priceRange: '¥45,000',
            label: 'Check RTX 3060 12GB price at Yodobashi (ヨドバシ)',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=RTX+4060+Ti+16GB',
            productName: 'NVIDIA RTX 4060 Ti 16GB',
            productCategory: 'gpu',
            priceRange: '¥55,000-65,000',
            label: 'Check RTX 4060 Ti 16GB price on Amazon.co.jp',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=RX+7800+XT',
            productName: 'AMD RX 7800 XT 16GB',
            productCategory: 'gpu',
            priceRange: '¥55,000-70,000',
            label: 'Check RX 7800 XT price on Amazon.co.jp',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=RTX+5060+Ti+16GB',
            productName: 'NVIDIA RTX 5060 Ti 16 GB',
            productCategory: 'gpu',
            priceRange: '¥100,000',
            label: 'Check RTX 5060 Ti 16GB price on Amazon.co.jp',
          },
        ],
      },
      body2: {
        id: 'buying-guide',
        title: 'Japan Buying Guide',
        content: [
          '<strong>Japan offers two reliable buying channels for GPUs: new from authorized retailers (Amazon.co.jp, Tsukumo, Dospara, Yodobashi Camera) and used from Mercari, Yahoo Auctions, or Janpara in Akihabara.</strong> For first-time buyers, Akihabara has a decisive advantage: you can inspect the card in person, ask staff about compatibility, and walk out same day.',
          'New GPU retailers in Japan (August 2026 prices): Amazon.co.jp ships nationwide with next-day Prime delivery. Tsukumo (ツクモ) at 1-chome, Akihabara has the broadest stock and knowledgeable staff for LLM builds. Dospara (ドスパラ) Akihabara is strong on NVIDIA cards. Yodobashi Camera (ヨドバシカメラ) Multi Akiba carries all major brands with Yodobashi points.',
          'Used GPU sources: Mercari (メルカリ) and Yahoo! Auctions (Yahoo!オークション) offer the widest selection and lowest prices. Janpara (じゃんぱら) in Akihabara is a trusted used specialist with 30-day returns. When buying used on Mercari: check the listing for 保証 (warranty) status, ask the seller if the GPU was used for マイニング (mining), and avoid listings without multiple clear photos of the actual card. A card used for mining may have run under load around the clock, so ask about its history and check fans and temperatures.',
          'Budget decision matrix: Under ¥30,000 → used RTX 3060 12GB on Mercari. ¥30,000–50,000 → new RTX 3060 12GB at Tsukumo or Dospara. ¥55,000–70,000 → RTX 4060 Ti 16GB (used) or RX 7800 XT (new). About ¥100,000 → new RTX 5060 Ti 16GB. From ¥130,000 → used RTX 3090 (only if you can inspect it and have a separate, ventilated room).',
          'Japan electricity cost note: Japan averages ¥31/kWh (as of 2026). At 8 hours of daily inference use: RTX 3060 12GB (170W) costs ~¥1,265/month. RTX 4060 Ti 16GB (165W) costs ~¥1,229/month. RTX 3090 24GB (350W) costs ~¥2,604/month. That is about ¥1,340/month more than the 3060 at the same usage; over a year of daily use the gap alone adds up to roughly ¥16,000, which is worth weighing against the RTX 3090\'s higher upfront price and used-market risk.',
          'For the broader context on GPU choices across all budgets, see our [best budget GPUs for local LLM guide](/local-llms/best-budget-gpus-local-llm). For AMD-specific GPU picks, see [best AMD GPUs for local LLM](/local-llms/best-amd-gpus-local-llm).',
        ],
        affiliateLinks: [
          {
            url: 'https://jp.mercari.com/search?keyword=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12GB (used)',
            productCategory: 'gpu',
            priceRange: '¥22,000-25,000',
            label: 'Search used RTX 3060 12GB on Mercari (メルカリ)',
          },
          {
            url: 'https://auctions.yahoo.co.jp/search/search?p=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12GB (used)',
            productCategory: 'gpu',
            priceRange: '¥22,000-27,000',
            label: 'Search used RTX 3060 12GB on Yahoo Auctions (Yahoo!オークション)',
          },
          {
            url: 'https://www.janpara.co.jp/sale/search/?KEYWORDS=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12GB (used)',
            productCategory: 'gpu',
            priceRange: '¥27,000-30,000',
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
            a: 'For most people the RTX 3060 12GB (~¥45,000 new, ~¥27,000 used) is the best コスパ pick — 12 GB of VRAM holds 7B models and dense 12B–14B models at Q4, and CUDA works without extra setup. Step up to the RTX 4060 Ti 16GB (~¥72,000) for longer context or models that need up to 16 GB. A used RTX 3090 24GB (~¥130,000–180,000) gives you 24 GB for 30B-class models, but a used one may have a mining history from 2021–22, and it draws 350W — so unless you can inspect the card, a new RTX 5060 Ti 16GB (~¥100,000) or a used RX 7800 XT (~¥55,000) is the safer value.',
          },
          {
            q: 'What is the difference between the RTX 3060 12GB and 8GB versions?',
            a: 'The 8GB version can run most 7B models at Q4_K_M comfortably — a 7B model at that quantization needs roughly 4-5 GB of VRAM, which fits within 8GB even with typical context overhead. The real gap shows up higher: the 12GB version has enough headroom for 12B-14B models, longer context windows, and higher-quality Q5_K_M or Q8 quantization at 7B that the 8GB card handles less comfortably. For local LLMs the 12GB version is the more future-proof buy if your budget allows it, but the 8GB version is not unusable — it just runs out of headroom sooner as you move to bigger models or longer contexts.',
          },
          {
            q: 'Does Ollama work with AMD GPUs like the RX 7800 XT?',
            a: 'Yes. [Ollama\'s GPU documentation](https://docs.ollama.com/gpu) lists the RX 7800 XT for AMD ROCm on both Linux and Windows; on Windows it needs a current ROCm-capable AMD driver. Support in other local-AI tools varies, and NVIDIA CUDA is the more widely supported path, so for the simplest setup the RTX 3060 12GB or RTX 4060 Ti 16GB are easier choices.',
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
      'RTX 3060 12 GB ist die Preis-Leistungs-Königin für lokale LLMs in Japan (~245 €). Gebrauchte RTX 3090 ~700–970 €, eventuell mit Mining-Vorgeschichte; eine neue RTX 5060 Ti 16 GB ist risikoärmer.',
    publishDate: '2026-05-27',
    dateModified: '2026-11-30',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-02-27',
    current_models_mentioned: [],
    current_hardware_mentioned: ['RTX 3060 12GB', 'RTX 4060 Ti 16GB', 'RX 7800 XT 16GB', 'RTX 3090 24GB'],
    educationalLevel: 'Intermediate',
    audience: 'In Japan lebende Käufer, die eine GPU für lokale LLM-Inferenz suchen',
    affiliateDisclosure: true,
    parentArticle: '/local-llms/best-budget-gpus-local-llm',
    siblingBites: ['best-ollama-models-rtx-3060-12gb', 'best-egpu-ollama-macbook'],
    is_living_page: false,
    readTime: '5 Min. Lesezeit',
    leadAnswerBlock:
      'In Japan bietet die RTX 3060 12 GB das beste Preis-Leistungs-Verhältnis (neu ~245 €, gebraucht ~145 €; japanische Straßenpreise). 12 GB VRAM fassen 7B-Modelle und dichte 12B- bis 14B-Modelle in Q4; das [CUDA-Scoreboard von llama.cpp](https://github.com/ggml-org/llama.cpp/discussions/15013) mit Community-Einsendungen nennt für diese Karte 75,6 tok/s bei Llama 2 7B Q4_0. Erhältlich ist sie bei Tsukumo und Dospara in Akihabara. Eine gebrauchte RTX 3090 24 GB kostet mittlerweile ~700–970 € — die 30er-Serie war jedoch im Mining-Boom 2021–22 im Handel, eine gebrauchte Karte kann also zum Mining genutzt worden sein; daher sind eine neue RTX 5060 Ti 16 GB (~540 €) oder eine gebrauchte RX 7800 XT (~295 €) die sicherere Preis-Leistungs-Wahl.',
    toc: [
      { label: 'GPUs nach Preisklasse in Japan', anchor: '#gpus-by-price' },
      { label: 'Einkaufsführer für Japan', anchor: '#buying-guide' },
      { label: 'FAQ', anchor: '#faq' },
    ],
    intro:
      'GPU-Preise in Japan enthalten 10 % Verbrauchsteuer und ändern sich oft. Gebrauchte Karten von Mercari, Yahoo Auctions oder Janpara sind meist günstiger als neue. Dieser Leitfaden ordnet die vier kaufenswerten GPUs in Japan ihren realen Straßenpreisen vom August 2026 zu — neu bei Tsukumo, Dospara und Yodobashi sowie gebraucht online.',
    quickAnswerTop: {
      de: {
        question: 'Welche GPU bietet in Japan das beste Preis-Leistungs-Verhältnis für lokale LLMs?',
        answer:
          'Zu Preisen vom August 2026 ist die RTX 3060 12 GB für ~245 € neu (~145 € gebraucht) unsere beste Wahl in Japan. 12 GB VRAM fassen 7B-Modelle und dichte 12B- bis 14B-Modelle in Q4, und CUDA läuft ohne zusätzlichen Konfigurationsaufwand.',
        bullets: [
          'RTX 3060 12 GB: ~245 € neu / ~145 € gebraucht — bestes Preis-Leistungs-Verhältnis für 7B-Modelle.',
          'RTX 4060 Ti 16 GB: ~390 € neu / ~295 € gebraucht — 16 GB für mehr Kontext und größere Modelle.',
          'RTX 3090 24 GB gebraucht ~700–970 € — Mining-Vorgeschichte möglich, für japanische Apartments meiden (350 W).',
          'Sicherere Preis-Leistungs-Wahl: neue RTX 5060 Ti 16 GB (~540 €) oder gebrauchte RX 7800 XT (~295 €) — geringeres Risiko durch Mining-Vorgeschichte.',
        ],
        updatedDate: '2026-07',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Beste Wahl: RTX 3060 12 GB für ~245 € neu / ~145 € gebraucht (August 2026) — 7B-Modelle und dichte 12B- bis 14B-Modelle in Q4',
          'Mittelklasse: RTX 4060 Ti 16 GB für ~390 € neu — 16 GB für längeren Kontext und größere Modelle, als in 12 GB passen',
          'AMD-Alternative: RX 7800 XT 16 GB für ~375 € — 16 GB VRAM, AMD ROCm unter Linux und Windows',
          'Vorsicht: gebrauchte RTX 3090 24 GB (~700–970 €) Mining-Vorgeschichte möglich; neue RTX 5060 Ti 16 GB (~540 €) ist die sicherere Wahl',
          'Gebrauchtmarkt: Mercari (メルカリ), Yahoo Auctions (Yahoo!オークション), Janpara (じゃんぱら) in Akihabara',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Die RTX 3060 12 GB für ~245 € neu ist die Preis-Leistungs-Königin für lokale LLMs in Japan (August 2026).',
          },
          {
            type: 'plain-terms',
            text: 'Die RTX 3060 12 GB fasst 7B-Modelle und dichte 12B- bis 14B-Modelle in Q4 und ist bei Tsukumo und Dospara in Akihabara erhältlich oder gebraucht für rund 145 € auf Mercari (August 2026).',
          },
        ],
      },
      body1: {
        id: 'gpus-by-price',
        title: 'GPUs nach Preisklasse in Japan',
        content: [
          '<strong>GPU-Preise in Japan enthalten 10 % Verbrauchsteuer und ändern sich oft. Die nachfolgenden Karten decken jedes realistische Budget für lokale LLM-Inferenz ab — von ~145 € gebraucht (RTX 3060 12 GB) bis ~700–970 € gebraucht (RTX 3090 24 GB). Die Preise sind EUR-Äquivalente japanischer Straßenpreise.</strong>',
          'Die folgende Tabelle verwendet Straßenpreise vom August 2026 von Tsukumo, Dospara und Yodobashi für neue Karten sowie Mittelwerte von Mercari/Yahoo Auctions für gebrauchte, jeweils als EUR-Äquivalent. Preise schwanken — vor dem Kauf nochmals prüfen. Seit August haben sich die Preise bewegt: Am 26. Dezember 2026 führte [gpuprix](https://gpuprix.com/ja/japan/gpus/geforce-rtx-3060-12gb) die günstigste neue RTX 3060 12 GB in Japan mit 69.800 ¥ (rund 375 €).',
        ],
        columns: ['GPU + VRAM', 'Neu / Gebraucht (€)', 'Geeignet für'],
        rows: [
          {
            'GPU + VRAM': 'RTX 3060 12 GB',
            'Neu / Gebraucht (€)': '~245 € / ~145 €',
            'Geeignet für': '7B- bis 14B-Modelle, bestes Preis-Leistungs-Verhältnis',
          },
          {
            'GPU + VRAM': 'RTX 4060 Ti 16 GB',
            'Neu / Gebraucht (€)': '~390 € / ~295 €',
            'Geeignet für': '16 GB: mehr Kontext, größere Modelle',
          },
          {
            'GPU + VRAM': 'RX 7800 XT 16 GB',
            'Neu / Gebraucht (€)': '~375 € / ~295 €',
            'Geeignet für': 'AMD ROCm unter Linux und Windows',
          },
          {
            'GPU + VRAM': 'RTX 5060 Ti 16 GB',
            'Neu / Gebraucht (€)': '~540 € / —',
            'Geeignet für': 'Neuere 16 GB, Garantie, kein Mining-Risiko',
          },
          {
            'GPU + VRAM': 'RTX 3090 24 GB',
            'Neu / Gebraucht (€)': '— / ~700–970 €',
            'Geeignet für': '30B+-Modelle (VORSICHT: Mining-Vorgeschichte prüfen; 350 W, zu heiß für Apartments)',
          },
        ],
        callouts: [
          {
            type: 'verdict',
            text: 'RTX 3060 12 GB — Geeignet für: Erstbuild, 7B- bis 14B-Modelle, Budget-Käufer. Meiden, wenn: Sie Modelle über 14B benötigen.',
          },
          {
            type: 'verdict',
            text: 'RTX 4060 Ti 16 GB — Geeignet für: längeren Kontext und Modelle über 14B, die in 16 GB passen. Meiden, wenn: das Budget knapp ist und 14B ausreicht.',
          },
          {
            type: 'verdict',
            text: 'RX 7800 XT 16 GB — Geeignet für: AMD-Fans, ROCm unter Linux oder Windows. Meiden, wenn: Sie das CUDA-Ökosystem bevorzugen.',
          },
          {
            type: 'verdict',
            text: 'RTX 5060 Ti 16 GB — Geeignet für: Käufer, die eine neue Karte mit Garantie und mehr als 12 GB wollen, ohne das Gebrauchtrisiko einer Mining-Ära-RTX-3090. Meiden, wenn: die RTX 3060 12 GB Ihre Modellgrößen bereits abdeckt und Sie sparen möchten.',
          },
          {
            type: 'warning',
            text: 'RTX 3090 24 GB — gebraucht ~700–970 € (August 2026), aber die 30er-Serie (3080/3090) war im Mining-Boom 2021–22 im Handel; eine gebrauchte Karte kann also zum Mining genutzt worden sein. Zudem 350 W (~2.604 ¥/Monat bei ¥31/kWh in Japan). Nur kaufen, wenn Sie die Karte prüfen können und ein separates, belüftetes Zimmer haben — sonst ist eine neue RTX 5060 Ti 16 GB (~540 €) die sicherere Wahl.',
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
            priceRange: '~145–245 €',
            label: 'RTX 3060 12 GB Preis auf Amazon.co.jp prüfen',
          },
          {
            url: 'https://www.tsukumo.co.jp/search/?keyword=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB',
            productCategory: 'gpu',
            priceRange: '~245 €',
            label: 'RTX 3060 12 GB Preis bei Tsukumo (ツクモ) prüfen',
          },
          {
            url: 'https://www.dospara.co.jp/search/?keywords=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB',
            productCategory: 'gpu',
            priceRange: '~245 €',
            label: 'RTX 3060 12 GB Preis bei Dospara (ドスパラ) prüfen',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=RTX+4060+Ti+16GB',
            productName: 'NVIDIA RTX 4060 Ti 16 GB',
            productCategory: 'gpu',
            priceRange: '~295–390 €',
            label: 'RTX 4060 Ti 16 GB Preis auf Amazon.co.jp prüfen',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=RTX+5060+Ti+16GB',
            productName: 'NVIDIA RTX 5060 Ti 16 GB',
            productCategory: 'gpu',
            priceRange: '~540 €',
            label: 'RTX 5060 Ti 16 GB Preis auf Amazon.co.jp prüfen',
          },
        ],
      },
      body2: {
        id: 'buying-guide',
        title: 'Einkaufsführer für Japan',
        content: [
          '<strong>Japan bietet zwei zuverlässige Kaufkanäle für GPUs: neu bei autorisierten Händlern (Amazon.co.jp, Tsukumo, Dospara, Yodobashi Camera) und gebraucht bei Mercari, Yahoo Auctions oder Janpara in Akihabara.</strong> Für Erstkäufer hat Akihabara einen entscheidenden Vorteil: Sie können die Karte persönlich begutachten, das Personal zu Kompatibilität befragen und noch am selben Tag ausliefern lassen.',
          'Neue GPU-Händler in Japan (August 2026): Amazon.co.jp liefert bundesweit per Prime am nächsten Tag. Tsukumo (ツクモ) in der 1-chome Akihabara hat das breiteste Sortiment und kenntnisreiches Personal für LLM-Builds. Dospara (ドスパラ) Akihabara ist stark bei NVIDIA-Karten. Yodobashi Camera (ヨドバシカメラ) Multi Akiba führt alle großen Marken mit Yodobashi-Punkten.',
          'Gebraucht-Quellen: Mercari (メルカリ) und Yahoo! Auctions (Yahoo!オークション) bieten die größte Auswahl und niedrigsten Preise. Janpara (じゃんぱら) in Akihabara ist ein bewährter Gebrauchtspezialist mit 30 Tagen Rückgaberecht. Beim Kauf auf Mercari: Listing auf 保証 (Garantie)-Status prüfen, Verkäufer fragen, ob die GPU für マイニング (Mining) verwendet wurde, und Listings ohne mehrere klare Fotos der tatsächlichen Karte meiden. Eine Mining-Karte kann rund um die Uhr unter Last gelaufen sein; fragen Sie nach der Vorgeschichte und prüfen Sie Lüfter und Temperaturen.',
          'Budget-Entscheidungsmatrix (EUR-Äquivalente): Unter ~160 € → gebrauchte RTX 3060 12 GB auf Mercari. ~160–295 € → neue RTX 3060 12 GB bei Tsukumo oder Dospara. ~295–375 € → RTX 4060 Ti 16 GB (gebraucht) oder RX 7800 XT (neu). Rund 540 € → neue RTX 5060 Ti 16 GB. Ab ~700 € → gebrauchte RTX 3090 (nur wenn Sie die Karte prüfen können und ein separates, belüftetes Zimmer haben).',
          'Stromkosten in Japan: Japan durchschnittlich ¥31/kWh (2026). Bei 8 Stunden täglicher Inferenz: RTX 3060 12 GB (170 W) ~¥1.265/Monat. RTX 4060 Ti 16 GB (165 W) ~¥1.229/Monat. RTX 3090 24 GB (350 W) ~¥2.604/Monat. Das sind rund ¥1.340 pro Monat mehr als bei der 3060, bei täglicher Nutzung etwa ¥16.000 im Jahr.',
          'Für die Übersicht aller GPU-Klassen: [Beste Budget-GPUs für lokale LLMs](/local-llms/best-budget-gpus-local-llm). Für AMD-spezifische Auswahl: [Beste AMD-GPUs für lokale LLMs](/local-llms/best-amd-gpus-local-llm).',
        ],
        affiliateLinks: [
          {
            url: 'https://jp.mercari.com/search?keyword=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB (gebraucht)',
            productCategory: 'gpu',
            priceRange: '~120–145 €',
            label: 'Gebrauchte RTX 3060 12 GB auf Mercari (メルカリ) suchen',
          },
          {
            url: 'https://auctions.yahoo.co.jp/search/search?p=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB (gebraucht)',
            productCategory: 'gpu',
            priceRange: '~120–160 €',
            label: 'Gebrauchte RTX 3060 12 GB auf Yahoo Auctions (Yahoo!オークション) suchen',
          },
          {
            url: 'https://www.janpara.co.jp/sale/search/?KEYWORDS=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB (gebraucht)',
            productCategory: 'gpu',
            priceRange: '~145–175 €',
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
            a: 'Für die meisten ist die RTX 3060 12 GB (~245 € neu, ~145 € gebraucht) die Karte mit dem besten Preis-Leistungs-Verhältnis — 12 GB VRAM fassen 7B-Modelle und dichte 12B- bis 14B-Modelle in Q4, und CUDA läuft ohne zusätzliche Einrichtung. Für längeren Kontext oder Modelle, die bis zu 16 GB brauchen, lohnt der Umstieg auf die RTX 4060 Ti 16 GB (~390 €). Eine gebrauchte RTX 3090 24 GB (~700–970 €) bietet 24 GB für Modelle der 30B-Klasse, aber eine gebrauchte Karte kann eine Mining-Vorgeschichte aus 2021–22 haben, und sie zieht 350 W — können Sie die Karte nicht prüfen, sind eine neue RTX 5060 Ti 16 GB (~540 €) oder eine gebrauchte RX 7800 XT (~295 €) die sicherere Wahl. (Preise als EUR-Äquivalent japanischer Straßenpreise.)',
          },
          {
            q: 'Was ist der Unterschied zwischen RTX 3060 12 GB und 8 GB?',
            a: 'Die 8-GB-Version kann die meisten 7B-Modelle bei Q4_K_M-Quantisierung problemlos ausführen — ein 7B-Modell benötigt bei dieser Quantisierung nur etwa 4-5 GB VRAM, was selbst mit typischem Kontext-Overhead in 8 GB passt. Der eigentliche Unterschied zeigt sich weiter oben: Die 12-GB-Version hat genug Spielraum für 12B-14B-Modelle, längere Kontextfenster und höherwertige Q5_K_M- oder Q8-Quantisierung bei 7B, womit die 8-GB-Karte weniger komfortabel zurechtkommt. Für lokale LLMs ist die 12-GB-Version die zukunftssicherere Wahl, wenn das Budget es zulässt — die 8-GB-Version ist aber keineswegs unbrauchbar, sie stößt nur früher an ihre Grenzen bei größeren Modellen oder längeren Kontexten.',
          },
          {
            q: 'Funktioniert Ollama mit AMD-GPUs wie der RX 7800 XT?',
            a: 'Ja. Die [GPU-Dokumentation von Ollama](https://docs.ollama.com/gpu) führt die RX 7800 XT für AMD ROCm unter Linux und Windows auf; unter Windows ist ein aktueller ROCm-fähiger AMD-Treiber nötig. In anderen lokalen KI-Tools ist die Unterstützung unterschiedlich, und NVIDIA CUDA ist der breiter unterstützte Weg. Für die einfachste Einrichtung sind RTX 3060 12 GB oder RTX 4060 Ti 16 GB die bessere Wahl.',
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
      'RTX 3060 12 Go, le meilleur rapport qualité-prix pour LLM local au Japon (~245 €). RTX 3090 d\'occasion ~700–970 €, au passé de minage possible ; la RTX 5060 Ti 16 Go neuve est moins risquée.',
    publishDate: '2026-05-27',
    dateModified: '2026-11-30',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-02-27',
    current_models_mentioned: [],
    current_hardware_mentioned: ['RTX 3060 12GB', 'RTX 4060 Ti 16GB', 'RX 7800 XT 16GB', 'RTX 3090 24GB'],
    educationalLevel: 'Intermediate',
    audience: 'Utilisateurs résidant au Japon qui achètent un GPU pour l\'inférence LLM locale',
    affiliateDisclosure: true,
    parentArticle: '/local-llms/best-budget-gpus-local-llm',
    siblingBites: ['best-ollama-models-rtx-3060-12gb', 'best-egpu-ollama-macbook'],
    is_living_page: false,
    readTime: '5 min de lecture',
    leadAnswerBlock:
      'Au Japon, la RTX 3060 12 Go offre le meilleur rapport qualité-prix (neuve ~245 €, occasion ~145 € ; prix de rue japonais). 12 Go de VRAM contiennent des modèles 7B et des modèles denses de 12B à 14B en Q4 ; le [tableau CUDA de llama.cpp](https://github.com/ggml-org/llama.cpp/discussions/15013), alimenté par la communauté, indique 75,6 tok/s pour Llama 2 7B Q4_0 sur cette carte. Elle est disponible chez Tsukumo et Dospara à Akihabara. Une RTX 3090 24 Go d\'occasion coûte désormais ~700–970 € — mais la série 30 était en vente pendant le boom du minage 2021–22 et une carte d\'occasion peut avoir servi au minage ; donc pour le rapport qualité-prix une RTX 5060 Ti 16 Go neuve (~540 €) ou une RX 7800 XT d\'occasion (~295 €) est le choix le plus sûr.',
    toc: [
      { label: 'GPU par gamme de prix au Japon', anchor: '#gpus-by-price' },
      { label: 'Guide d\'achat au Japon', anchor: '#buying-guide' },
      { label: 'FAQ', anchor: '#faq' },
    ],
    intro:
      'Les prix des GPU au Japon incluent une taxe à la consommation de 10 % et changent souvent. Les cartes d\'occasion de Mercari, Yahoo Auctions ou Janpara coûtent généralement moins cher que les neuves. Ce guide associe les quatre GPU intéressants au Japon à leurs prix réels d\'août 2026 — neufs chez Tsukumo, Dospara et Yodobashi, et d\'occasion en ligne.',
    quickAnswerTop: {
      fr: {
        question: 'Quel est le GPU au meilleur rapport qualité-prix pour LLM locaux au Japon ?',
        answer:
          'Aux prix d\'août 2026, la RTX 3060 12 Go à ~245 € neuve (~145 € d\'occasion) est notre meilleur choix au Japon. Ses 12 Go de VRAM contiennent des modèles 7B et des modèles denses de 12B à 14B en Q4, et CUDA fonctionne sans configuration supplémentaire.',
        bullets: [
          'RTX 3060 12 Go : ~245 € neuve / ~145 € occasion — meilleur rapport qualité-prix pour 7B.',
          'RTX 4060 Ti 16 Go : ~390 € neuve / ~295 € occasion — 16 Go pour plus de contexte et des modèles plus grands.',
          'RTX 3090 24 Go d\'occasion ~700–970 € — passé de minage possible, à éviter en appartement (350 W).',
          'Choix qualité-prix plus sûr : RTX 5060 Ti 16 Go neuve (~540 €) ou RX 7800 XT d\'occasion (~295 €) — moins de risque lié au minage.',
        ],
        updatedDate: '2026-07',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Meilleur choix : RTX 3060 12 Go à ~245 € neuve / ~145 € occasion (août 2026) — modèles 7B et modèles denses de 12B à 14B en Q4',
          'Gamme intermédiaire : RTX 4060 Ti 16 Go à ~390 € neuve — 16 Go pour un contexte plus long et des modèles trop grands pour 12 Go',
          'Alternative AMD : RX 7800 XT 16 Go à ~375 € — 16 Go de VRAM, AMD ROCm sous Linux et Windows',
          'Attention : RTX 3090 24 Go d\'occasion (~700–970 €) au passé de minage possible ; la RTX 5060 Ti 16 Go neuve (~540 €) est plus sûre',
          'Occasion : Mercari (メルカリ), Yahoo Auctions (Yahoo!オークション), Janpara (じゃんぱら) à Akihabara',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'La RTX 3060 12 Go à ~245 € neuve est le GPU au meilleur rapport qualité-prix pour LLM locaux au Japon en août 2026.',
          },
          {
            type: 'plain-terms',
            text: 'La RTX 3060 12 Go contient des modèles 7B et des modèles denses de 12B à 14B en Q4 ; elle est disponible chez Tsukumo et Dospara à Akihabara, ou d\'occasion sur Mercari à environ 145 € (août 2026).',
          },
        ],
      },
      body1: {
        id: 'gpus-by-price',
        title: 'GPU par gamme de prix au Japon',
        content: [
          '<strong>Les prix des GPU au Japon incluent une taxe à la consommation de 10 % et changent souvent. Les cartes ci-dessous couvrent tous les budgets réalistes pour l\'inférence LLM locale, de ~145 € d\'occasion (RTX 3060 12 Go) à ~700–970 € d\'occasion (RTX 3090 24 Go). Les prix sont des équivalents EUR des prix de rue japonais.</strong>',
          'Le tableau ci-dessous utilise les prix d\'août 2026 relevés chez Tsukumo, Dospara et Yodobashi pour les cartes neuves, et les médianes Mercari/Yahoo Auctions pour les cartes d\'occasion, en équivalent EUR. Les prix fluctuent — vérifiez avant d\'acheter. Les prix ont évolué depuis août : le 26 décembre 2026, [gpuprix](https://gpuprix.com/ja/japan/gpus/geforce-rtx-3060-12gb) affichait la RTX 3060 12 Go neuve la moins chère au Japon à 69 800 ¥ (environ 375 €).',
        ],
        columns: ['GPU + VRAM', 'Neuve / Occasion (€)', 'Idéal pour'],
        rows: [
          {
            'GPU + VRAM': 'RTX 3060 12 Go',
            'Neuve / Occasion (€)': '~245 € / ~145 €',
            'Idéal pour': 'Modèles 7B à 14B, meilleur rapport qualité-prix',
          },
          {
            'GPU + VRAM': 'RTX 4060 Ti 16 Go',
            'Neuve / Occasion (€)': '~390 € / ~295 €',
            'Idéal pour': '16 Go : plus de contexte, modèles plus grands',
          },
          {
            'GPU + VRAM': 'RX 7800 XT 16 Go',
            'Neuve / Occasion (€)': '~375 € / ~295 €',
            'Idéal pour': 'AMD ROCm sous Linux et Windows',
          },
          {
            'GPU + VRAM': 'RTX 5060 Ti 16 Go',
            'Neuve / Occasion (€)': '~540 € / —',
            'Idéal pour': '16 Go récente, garantie, sans risque minage',
          },
          {
            'GPU + VRAM': 'RTX 3090 24 Go',
            'Neuve / Occasion (€)': '— / ~700–970 €',
            'Idéal pour': 'Modèles 30B+ (ATTENTION : vérifiez le passé de minage ; 350 W, trop chaude pour les appartements)',
          },
        ],
        callouts: [
          {
            type: 'verdict',
            text: 'RTX 3060 12 Go — Idéal pour : premier build GPU, modèles 7B à 14B, petits budgets. À éviter si : vous avez besoin de modèles de plus de 14B.',
          },
          {
            type: 'verdict',
            text: 'RTX 4060 Ti 16 Go — Idéal pour : un contexte plus long et des modèles de plus de 14B qui tiennent dans 16 Go. À éviter si : le budget est serré et 14B suffit.',
          },
          {
            type: 'verdict',
            text: 'RX 7800 XT 16 Go — Idéal pour : fans AMD, ROCm sous Linux ou Windows. À éviter si : vous préférez l\'écosystème CUDA.',
          },
          {
            type: 'verdict',
            text: 'RTX 5060 Ti 16 Go — Idéal pour : acheteurs voulant une carte neuve sous garantie avec plus de 12 Go, sans le risque d\'occasion d\'une RTX 3090 de l\'ère minage. À éviter si : la RTX 3060 12 Go couvre déjà vos tailles de modèles et vous voulez économiser.',
          },
          {
            type: 'warning',
            text: 'RTX 3090 24 Go — d\'occasion ~700–970 € (août 2026), mais la série 30 (3080/3090) était en vente pendant le boom du minage 2021–22 ; une carte d\'occasion peut donc avoir servi au minage. Elle consomme aussi 350 W (~2 604 ¥/mois à ¥31/kWh au Japon). N\'achetez que si vous pouvez inspecter la carte et disposez d\'une pièce dédiée et ventilée — sinon une RTX 5060 Ti 16 Go neuve (~540 €) est plus sûre.',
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
            priceRange: '~145–245 €',
            label: 'Vérifier le prix RTX 3060 12 Go sur Amazon.co.jp',
          },
          {
            url: 'https://www.tsukumo.co.jp/search/?keyword=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 Go',
            productCategory: 'gpu',
            priceRange: '~245 €',
            label: 'Vérifier le prix RTX 3060 12 Go chez Tsukumo (ツクモ)',
          },
          {
            url: 'https://www.dospara.co.jp/search/?keywords=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 Go',
            productCategory: 'gpu',
            priceRange: '~245 €',
            label: 'Vérifier le prix RTX 3060 12 Go chez Dospara (ドスパラ)',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=RTX+4060+Ti+16GB',
            productName: 'NVIDIA RTX 4060 Ti 16 Go',
            productCategory: 'gpu',
            priceRange: '~295–390 €',
            label: 'Vérifier le prix RTX 4060 Ti 16 Go sur Amazon.co.jp',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=RTX+5060+Ti+16GB',
            productName: 'NVIDIA RTX 5060 Ti 16 GB',
            productCategory: 'gpu',
            priceRange: '~540 €',
            label: 'Vérifier le prix RTX 5060 Ti 16 Go sur Amazon.co.jp',
          },
        ],
      },
      body2: {
        id: 'buying-guide',
        title: 'Guide d\'achat au Japon',
        content: [
          '<strong>Le Japon offre deux canaux d\'achat fiables pour les GPU : neufs chez des revendeurs agréés (Amazon.co.jp, Tsukumo, Dospara, Yodobashi Camera) et d\'occasion sur Mercari, Yahoo Auctions ou chez Janpara à Akihabara.</strong> Pour les primo-acheteurs, Akihabara présente un avantage décisif : vous pouvez inspecter la carte en personne, interroger le personnel sur la compatibilité et repartir le jour même.',
          'Revendeurs de GPU neufs au Japon (août 2026) : Amazon.co.jp livre partout au Japon en Prime J+1. Tsukumo (ツクモ) au 1-chome d\'Akihabara propose le plus grand stock et un personnel expert pour les builds LLM. Dospara (ドスパラ) Akihabara est fort sur les cartes NVIDIA. Yodobashi Camera (ヨドバシカメラ) Multi Akiba couvre toutes les grandes marques avec des points Yodobashi.',
          'Sources d\'occasion : Mercari (メルカリ) et Yahoo! Auctions (Yahoo!オークション) offrent le plus grand choix aux prix les plus bas. Janpara (じゃんぱら) à Akihabara est un spécialiste de l\'occasion fiable avec 30 jours de retour. Lors d\'un achat sur Mercari : vérifiez le statut 保証 (garantie) dans l\'annonce, demandez au vendeur si le GPU a été utilisé pour le マイニング (minage), et évitez les annonces sans photos claires et multiples de la carte réelle. Une carte ayant servi au minage peut avoir tourné en charge en continu : demandez son historique et vérifiez ventilateurs et températures.',
          'Matrice de décision budgétaire (équivalents EUR) : Moins de ~160 € → RTX 3060 12 Go d\'occasion sur Mercari. ~160–295 € → RTX 3060 12 Go neuve chez Tsukumo ou Dospara. ~295–375 € → RTX 4060 Ti 16 Go (d\'occasion) ou RX 7800 XT (neuve). Environ 540 € → RTX 5060 Ti 16 Go neuve. À partir de ~700 € → RTX 3090 d\'occasion (uniquement si vous pouvez inspecter la carte et disposez d\'une pièce dédiée et ventilée).',
          'Coût de l\'électricité au Japon : moyenne ¥31/kWh (2026). À 8 heures d\'inférence quotidienne : RTX 3060 12 Go (170 W) ~¥1 265/mois. RTX 4060 Ti 16 Go (165 W) ~¥1 229/mois. RTX 3090 24 Go (350 W) ~¥2 604/mois. Soit environ ¥1 340 de plus par mois que la 3060, autour de ¥16 000 par an en usage quotidien.',
          'Pour la vue d\'ensemble de toutes les gammes de GPU : [meilleurs GPU budget pour LLM local](/local-llms/best-budget-gpus-local-llm). Pour les GPU AMD : [meilleurs GPU AMD pour LLM local](/local-llms/best-amd-gpus-local-llm).',
        ],
        affiliateLinks: [
          {
            url: 'https://jp.mercari.com/search?keyword=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 Go (d\'occasion)',
            productCategory: 'gpu',
            priceRange: '¥20 000–25 000',
            label: 'Chercher RTX 3060 12 Go d\'occasion sur Mercari (メルカリ)',
          },
          {
            url: 'https://auctions.yahoo.co.jp/search/search?p=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 Go (d\'occasion)',
            productCategory: 'gpu',
            priceRange: '¥20 000–27 000',
            label: 'Chercher RTX 3060 12 Go d\'occasion sur Yahoo Auctions (Yahoo!オークション)',
          },
          {
            url: 'https://www.janpara.co.jp/sale/search/?KEYWORDS=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 Go (d\'occasion)',
            productCategory: 'gpu',
            priceRange: '¥25 000–30 000',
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
            a: 'Oui. La [documentation GPU d\'Ollama](https://docs.ollama.com/gpu) liste la RX 7800 XT pour AMD ROCm sous Linux et Windows ; sous Windows, il faut un pilote AMD récent compatible ROCm. La prise en charge varie dans les autres outils d\'IA locale, et NVIDIA CUDA reste la voie la plus largement prise en charge : pour l\'installation la plus simple, la RTX 3060 12 Go ou la RTX 4060 Ti 16 Go sont préférables.',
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
      'RTX 3060 12GBが日本のローカルLLMでコスパ最強（新品~¥45,000）。中古RTX 3090は~¥130,000–180,000だがマイニング使用歴の可能性があり、新品RTX 5060 Ti 16GBのほうが低リスク。',
    publishDate: '2026-05-27',
    dateModified: '2026-11-30',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-02-27',
    current_models_mentioned: [],
    current_hardware_mentioned: ['RTX 3060 12GB', 'RTX 4060 Ti 16GB', 'RX 7800 XT 16GB', 'RTX 3090 24GB'],
    educationalLevel: 'Intermediate',
    audience: '日本在住でローカルLLM推論用GPUを購入するユーザー',
    affiliateDisclosure: true,
    parentArticle: '/local-llms/best-budget-gpus-local-llm',
    siblingBites: ['best-ollama-models-rtx-3060-12gb', 'best-egpu-ollama-macbook'],
    is_living_page: false,
    readTime: '5分で読める',
    leadAnswerBlock:
      '日本ではRTX 3060 12 GBがコスパ最強（新品~¥45,000、中古~¥27,000）。12 GB VRAMには7Bモデルと、Q4の密な12B〜14Bモデルが収まります。コミュニティ投稿による[llama.cppのCUDAスコアボード](https://github.com/ggml-org/llama.cpp/discussions/15013)では、このカードのLlama 2 7B Q4_0は75.6 tok/sです。秋葉原のツクモ・ドスパラで購入できます。中古のRTX 3090 24 GBは現在~¥130,000–180,000ですが、30系は2021〜22年のマイニングブーム期に販売されていたため、中古品はマイニングに使われた可能性があります。そのため、コスパを重視するなら新品のRTX 5060 Ti 16 GB（~¥100,000）か中古のRX 7800 XT（~¥55,000）のほうが安全な選択です。',
    toc: [
      { label: '価格帯別GPU一覧（日本）', anchor: '#gpus-by-price' },
      { label: '日本での購入ガイド', anchor: '#buying-guide' },
      { label: 'FAQ', anchor: '#faq' },
    ],
    intro:
      '日本のGPU価格は消費税10%を含み、変動が頻繁です。メルカリ、Yahoo!オークション、じゃんぱらの中古品は、通常は新品より安く購入できます。このガイドでは2026年8月時点の実際の店頭価格——ツクモ、ドスパラ、ヨドバシカメラでの新品価格とオンラインの中古相場——をもとに、日本で買う価値のある4枚のGPUを解説します。',
    quickAnswerTop: {
      ja: {
        question: '日本でコスパ最強のローカルLLM用GPUは？',
        answer:
          '2026年8月時点の価格では、RTX 3060 12 GB（新品~¥45,000、中古~¥27,000）が日本でコスパ最強です。12 GB VRAMには7BモデルとQ4の密な12B〜14Bモデルが収まり、CUDAの追加設定も不要です。',
        bullets: [
          'RTX 3060 12 GB：新品¥45,000/中古¥27,000 — 7B〜14Bモデルに最高のコスパ。',
          'RTX 4060 Ti 16 GB：新品¥72,000/中古¥55,000 — 16 GBでより長いコンテキストや大きいモデルに対応。',
          'RTX 3090 24 GB 中古~¥130,000–180,000 — マイニング使用歴の可能性があり見送り推奨。350Wで日本のアパートでは非推奨（電気代約¥2,604/月）。',
          '安全なコスパ枠：新品RTX 5060 Ti 16 GB（~¥100,000）または中古RX 7800 XT（~¥55,000）— マイニング使用歴のリスクを抑えます。',
        ],
        updatedDate: '2026-07',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'コスパ最強：RTX 3060 12 GB 新品~¥45,000/中古~¥27,000（2026年8月）— 7BモデルとQ4の密な12B〜14Bモデルに対応',
          'ミドルレンジ：RTX 4060 Ti 16 GB 新品¥72,000 — 12 GBより長いコンテキストと大きいモデルに対応する16 GB',
          'AMD代替：RX 7800 XT 16 GB 新品¥70,000 — 16 GB VRAM、LinuxとWindowsでAMD ROCmに対応',
          '要注意：RTX 3090 24 GBは日本のアパートでは非推奨 — 350W TDP、¥31/kWhで月約¥2,604の電気代',
          '中古購入先：メルカリ、Yahoo!オークション、秋葉原のじゃんぱら',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '2026年8月時点で、日本でローカルLLMにコスパ最強のGPUはRTX 3060 12 GB（新品~¥45,000）です。',
          },
          {
            type: 'plain-terms',
            text: 'RTX 3060 12 GBには7BモデルとQ4の密な12B〜14Bモデルが収まります。秋葉原のツクモ・ドスパラで購入でき、メルカリでは中古が約¥27,000です（2026年8月時点）。',
          },
        ],
      },
      body1: {
        id: 'gpus-by-price',
        title: '価格帯別GPU一覧（日本）',
        content: [
          '<strong>日本のGPU価格は消費税10%を含み、変動が頻繁です。以下のカードは中古¥27,000（RTX 3060 12GB）から中古~¥130,000–180,000（RTX 3090 24GB）まで、ローカルLLM推論のあらゆる現実的な予算をカバーします。</strong>',
          '以下の表は、ツクモ・ドスパラ・ヨドバシカメラの2026年8月時点の新品店頭価格と、メルカリ/Yahoo!オークションの中古相場中央値を使用しています。価格は変動しますので、購入前に必ず確認してください。 8月以降、価格は変動しています。2026年12月26日時点で[gpuprix](https://gpuprix.com/ja/japan/gpus/geforce-rtx-3060-12gb)に掲載された日本国内の新品RTX 3060 12GBの最安値は¥69,800でした。',
        ],
        columns: ['GPU + VRAM', '新品 / 中古価格（¥）', '最適な用途'],
        rows: [
          {
            'GPU + VRAM': 'RTX 3060 12 GB',
            '新品 / 中古価格（¥）': '¥45,000 / ¥27,000',
            '最適な用途': '7B〜14Bモデル、コスパ最強',
          },
          {
            'GPU + VRAM': 'RTX 4060 Ti 16 GB',
            '新品 / 中古価格（¥）': '¥72,000 / ¥55,000',
            '最適な用途': '16 GB：長いコンテキストと大きいモデル',
          },
          {
            'GPU + VRAM': 'RX 7800 XT 16 GB',
            '新品 / 中古価格（¥）': '¥70,000 / ¥55,000',
            '最適な用途': 'AMD ROCm（Linux・Windows）',
          },
          {
            'GPU + VRAM': 'RTX 5060 Ti 16 GB',
            '新品 / 中古価格（¥）': '~¥100,000 / —',
            '最適な用途': '新しい16GB、保証付き、マイニング履歴リスクなし',
          },
          {
            'GPU + VRAM': 'RTX 3090 24 GB',
            '新品 / 中古価格（¥）': '— / ~¥130,000–180,000',
            '最適な用途': '30B+モデル（要注意：マイニング使用歴を確認。350W、アパートには不向き）',
          },
        ],
        callouts: [
          {
            type: 'verdict',
            text: 'RTX 3060 12 GB — 最適：初めてのGPUビルド、7B〜14Bモデル、予算重視の方。見送り条件：14Bを超えるモデルが必要な場合。',
          },
          {
            type: 'verdict',
            text: 'RTX 4060 Ti 16 GB — 最適：より長いコンテキストや、16 GBに収まる14B超のモデル。見送り条件：予算が厳しく14Bで十分な場合。',
          },
          {
            type: 'verdict',
            text: 'RX 7800 XT 16 GB — 最適：AMDファン、LinuxまたはWindowsでのROCm。見送り条件：CUDAエコシステムを好む場合。',
          },
          {
            type: 'verdict',
            text: 'RTX 5060 Ti 16 GB — 最適：マイニング時代のRTX 3090の中古リスクを避けつつ、保証付きの新品で12 GB超を求める方。見送り条件：RTX 3060 12 GBで扱うモデルサイズが足りており、費用を抑えたい場合。',
          },
          {
            type: 'warning',
            text: 'RTX 3090 24 GB — 中古で2026年8月時点~¥130,000–180,000。ただし30系（3080/3090）は2021〜22年のマイニングブーム期に販売されていたため、中古品はマイニングに使われた可能性があります。350W（¥31/kWhで月約¥2,604）も消費します。実機を確認でき、専用の換気された部屋がある場合のみ購入してください。それ以外は新品のRTX 5060 Ti 16 GB（~¥100,000）のほうが安全なコスパです。',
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
            priceRange: '¥27,000~40,000',
            label: 'Amazon.co.jpでRTX 3060 12GBの価格を確認',
          },
          {
            url: 'https://www.tsukumo.co.jp/search/?keyword=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB',
            productCategory: 'gpu',
            priceRange: '¥45,000',
            label: 'ツクモでRTX 3060 12GBの価格を確認',
          },
          {
            url: 'https://www.dospara.co.jp/search/?keywords=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB',
            productCategory: 'gpu',
            priceRange: '¥45,000',
            label: 'ドスパラでRTX 3060 12GBの価格を確認',
          },
          {
            url: 'https://www.yodobashi.com/category/11010/11012/?searchWord=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB',
            productCategory: 'gpu',
            priceRange: '¥45,000',
            label: 'ヨドバシカメラでRTX 3060 12GBの価格を確認',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=RTX+4060+Ti+16GB',
            productName: 'NVIDIA RTX 4060 Ti 16 GB',
            productCategory: 'gpu',
            priceRange: '¥55,000~65,000',
            label: 'Amazon.co.jpでRTX 4060 Ti 16GBの価格を確認',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=RX+7800+XT',
            productName: 'AMD RX 7800 XT 16 GB',
            productCategory: 'gpu',
            priceRange: '¥55,000~70,000',
            label: 'Amazon.co.jpでRX 7800 XTの価格を確認',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=RTX+5060+Ti+16GB',
            productName: 'NVIDIA RTX 5060 Ti 16 GB',
            productCategory: 'gpu',
            priceRange: '¥100,000',
            label: 'Amazon.co.jpでRTX 5060 Ti 16GBの価格を確認',
          },
        ],
      },
      body2: {
        id: 'buying-guide',
        title: '日本での購入ガイド',
        content: [
          '<strong>日本のGPU購入には2つの信頼できるチャネルがあります：正規販売店での新品（Amazon.co.jp、ツクモ、ドスパラ、ヨドバシカメラ）と、メルカリ・Yahoo!オークション・秋葉原のじゃんぱらでの中古購入です。</strong>初めて買う方には秋葉原に大きなメリットがあります：実機を手に取って確認でき、スタッフに互換性を相談でき、当日持ち帰れます。',
          '新品GPUの販売店（2026年8月時点の価格）：Amazon.co.jpは全国にPrime翌日配送。秋葉原の1丁目にあるツクモ（ツクモ）はLLMビルドに詳しいスタッフが揃い、最も豊富な在庫を誇ります。ドスパラ（ドスパラ）秋葉原店はNVIDIAカードが充実。ヨドバシカメラ マルチメディアAkibaは全主要ブランドを扱い、ヨドバシポイントも貯まります。',
          '中古GPUの購入先：メルカリ（メルカリ）とYahoo!オークション（Yahoo!オークション）は最大の品揃えと最低価格が魅力です。秋葉原のじゃんぱら（じゃんぱら）は30日返品保証付きの信頼できる中古専門店です。メルカリで購入する際のチェックポイント：出品ページの保証ステータスを確認し、マイニング（マイニング）使用歴を必ず確認、販売者評価は95%以上のもの、実際のカードが複数枚鮮明に写った写真があるものを選んでください。マイニングに使われたカードは長時間の高負荷で稼働した可能性があるため、使用歴を確認し、ファンと温度をチェックしてください。',
          '予算別購入フローチャート：¥30,000以下 → メルカリで中古RTX 3060 12 GB。¥30,000〜50,000 → ツクモまたはドスパラで新品RTX 3060 12 GB。¥55,000〜70,000 → RTX 4060 Ti 16 GB（中古）またはRX 7800 XT（新品）。約¥100,000 → 新品RTX 5060 Ti 16 GB。¥130,000以上 → 中古RTX 3090（実機を確認でき、換気の良い専用部屋がある場合のみ）。',
          '日本の電気代：日本の平均電気代は¥31/kWh（2026年）。1日8時間の推論使用で：RTX 3060 12 GB（170W）は月約¥1,265。RTX 4060 Ti 16 GB（165W）は月約¥1,229。RTX 3090 24 GB（350W）は月約¥2,604。これは同じ使用時間で3060より月約¥1,340高い計算です。毎日使用した場合、この差だけで年間約¥16,000に達するため、RTX 3090の高い初期費用や中古市場のリスクと合わせて検討する価値があります。',
          '全予算帯のGPU選び概要：[ローカルLLM向けベストバジェットGPUガイド](/local-llms/best-budget-gpus-local-llm)。AMD GPU特化の選び方：[ローカルLLM向けベストAMD GPUガイド](/local-llms/best-amd-gpus-local-llm)。',
        ],
        affiliateLinks: [
          {
            url: 'https://jp.mercari.com/search?keyword=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB（中古）',
            productCategory: 'gpu',
            priceRange: '¥22,000~25,000',
            label: 'メルカリで中古RTX 3060 12GBを検索',
          },
          {
            url: 'https://auctions.yahoo.co.jp/search/search?p=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB（中古）',
            productCategory: 'gpu',
            priceRange: '¥22,000~27,000',
            label: 'Yahoo!オークションで中古RTX 3060 12GBを検索',
          },
          {
            url: 'https://www.janpara.co.jp/sale/search/?KEYWORDS=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB（中古）',
            productCategory: 'gpu',
            priceRange: '¥27,000~30,000',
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
            a: 'ほとんどの方にはRTX 3060 12 GB（新品~¥45,000、中古~¥27,000）がコスパ最強です。12 GBのVRAMには7BモデルとQ4の密な12B〜14Bモデルが収まり、CUDAの追加設定も不要です。より長いコンテキストや16 GBまで必要なモデルには、RTX 4060 Ti 16 GB（~¥72,000）へステップアップしてください。中古のRTX 3090 24 GB（~¥130,000–180,000）は30B級モデル向けに24 GBを確保できますが、中古品には2021〜22年のマイニング使用歴がある可能性があり、350Wを消費します。実機を確認できないなら、新品のRTX 5060 Ti 16 GB（~¥100,000）か中古のRX 7800 XT（~¥55,000）のほうが安全なコスパです。',
          },
          {
            q: 'RTX 3060の12 GB版と8 GB版の違いは何ですか？',
            a: '8 GB版でもQ4_K_M量子化なら、ほとんどの7Bモデルを問題なく実行できます。この量子化では7Bモデルに必要なVRAMは約4〜5 GBで、通常のコンテキストオーバーヘッドを加えても8 GBに収まります。実際の差はもっと上のクラスで生じます。12 GB版なら12B〜14Bモデル、より長いコンテキストウィンドウ、7Bでの高品質なQ5_K_MやQ8量子化にも余裕を持って対応でき、8 GBカードではそこまで快適にはいきません。予算が許すならローカルLLM用には12 GB版のほうが将来性がありますが、8 GB版が使い物にならないわけではなく、大きなモデルや長いコンテキストに移るタイミングが早く来るだけです。',
          },
          {
            q: 'OllamaはRX 7800 XTなどのAMD GPUで動作しますか？',
            a: 'はい。[OllamaのGPUドキュメント](https://docs.ollama.com/gpu)では、RX 7800 XTがLinuxとWindowsの両方でAMD ROCmの対応GPUに挙げられています。Windowsでは最新のROCm対応AMDドライバーが必要です。他のローカルAIツールの対応状況はさまざまで、NVIDIA CUDAのほうが広く対応されています。セットアップを最も簡単にしたいなら、RTX 3060 12 GBまたはRTX 4060 Ti 16 GBが無難です。',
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
      'RTX 3060 12 GB是日本本地LLM性价比最高的显卡（新品约$285）。二手RTX 3090约$820–1,130，但可能有挖矿使用史，新品RTX 5060 Ti 16 GB风险更低。',
    publishDate: '2026-05-27',
    dateModified: '2026-11-30',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-02-27',
    current_models_mentioned: [],
    current_hardware_mentioned: ['RTX 3060 12GB', 'RTX 4060 Ti 16GB', 'RX 7800 XT 16GB', 'RTX 3090 24GB'],
    educationalLevel: 'Intermediate',
    audience: '居住在日本、为本地LLM推断购买显卡的用户',
    affiliateDisclosure: true,
    parentArticle: '/local-llms/best-budget-gpus-local-llm',
    siblingBites: ['best-ollama-models-rtx-3060-12gb', 'best-egpu-ollama-macbook'],
    is_living_page: false,
    readTime: '阅读约5分钟',
    leadAnswerBlock:
      '在日本，RTX 3060 12 GB性价比最高（新品约$285，二手约$170）。12 GB显存可装下7B模型以及Q4量化的12B–14B稠密模型；社区提交的[llama.cpp CUDA记分板](https://github.com/ggml-org/llama.cpp/discussions/15013)显示该卡运行Llama 2 7B Q4_0为75.6 tok/s。可在秋叶原的Tsukumo（ツクモ）和Dospara（ドスパラ）购买。二手RTX 3090 24 GB现在约$820–1,130——但30系在2021–22年挖矿热潮期间在售，二手卡可能被用于挖矿，因此从性价比考虑，新品RTX 5060 Ti 16 GB（约$630）或二手RX 7800 XT（约$345）是更稳妥的选择。',
    toc: [
      { label: '日本各价位显卡一览', anchor: '#gpus-by-price' },
      { label: '日本购买指南', anchor: '#buying-guide' },
      { label: '常见问题', anchor: '#faq' },
    ],
    intro:
      '日本显卡价格含10%消费税，且变动频繁。Mercari、Yahoo拍卖、Janpara上的二手卡通常比新品便宜。本指南基于2026年8月实际街头价格——包括Tsukumo、Dospara、Yodobashi的新品价和网上二手价——为您梳理在日本值得购买的四款显卡。美元参考价：RTX 3060 12 GB约$285新品/$170二手；RTX 4060 Ti 16 GB约$450新品。',
    quickAnswerTop: {
      zh: {
        question: '在日本性价比最高的本地LLM显卡是什么？',
        answer:
          '按2026年8月的价格，RTX 3060 12 GB（新品约$285，二手约$170）在日本性价比最高。12 GB显存可装下7B模型以及Q4量化的12B–14B稠密模型，CUDA无需额外配置。',
        bullets: [
          'RTX 3060 12 GB：新品约$285/二手约$170 — 7B至14B模型最佳性价比。',
          'RTX 4060 Ti 16 GB：新品约$450/二手约$345 — 16 GB可容纳更长上下文和更大模型。',
          'RTX 3090 24 GB二手约$820–1,130 — 可能有挖矿使用史；350W在日本公寓不推荐（每月电费约¥2,604）——除非可当面验卡。',
          '更稳妥的性价比之选：新品RTX 5060 Ti 16 GB（约$630）或二手RX 7800 XT（约$345）——挖矿使用史风险更低。',
        ],
        updatedDate: '2026-07',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '性价比最优：RTX 3060 12 GB新品约$285/二手约$170（2026年8月）— 可运行7B模型及Q4量化的12B–14B稠密模型',
          '中端选择：RTX 4060 Ti 16 GB新品约$450 — 16 GB，可容纳12 GB装不下的更长上下文和更大模型',
          'AMD替代：RX 7800 XT 16 GB约$440 — 16 GB显存，Linux和Windows均支持AMD ROCm',
          '需注意：二手RTX 3090 24 GB（约$820–1,130）可能有挖矿使用史；新品RTX 5060 Ti 16 GB（约$630）更稳妥',
          '二手渠道：Mercari（メルカリ）、Yahoo拍卖（Yahoo!オークション）、秋叶原Janpara（じゃんぱら）',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '截至2026年8月，RTX 3060 12 GB（新品约$285）是日本本地LLM性价比最高的显卡。',
          },
          {
            type: 'plain-terms',
            text: 'RTX 3060 12 GB可装下7B模型以及Q4量化的12B–14B稠密模型，在秋叶原的Tsukumo和Dospara有售，或在Mercari以约$170购得二手卡（2026年8月价格）。',
          },
        ],
      },
      body1: {
        id: 'gpus-by-price',
        title: '日本各价位显卡一览',
        content: [
          '<strong>日本显卡价格含10%消费税，且变动频繁。以下显卡涵盖从二手约$170（RTX 3060 12 GB）到二手约$820–1,130（RTX 3090 24 GB）的所有本地LLM推理实际预算范围。价格以美元参考，购自日本Tsukumo、Dospara等门店。</strong>',
          '下表使用Tsukumo、Dospara、Yodobashi的2026年8月新品价格及Mercari/Yahoo拍卖二手中位数（美元参考价）。价格有波动——购买前请重新核对。 8月之后价格已有变化：2026年12月26日，[gpuprix](https://gpuprix.com/ja/japan/gpus/geforce-rtx-3060-12gb)列出的日本市场最便宜的全新RTX 3060 12GB为¥69,800（约$440）。',
        ],
        columns: ['显卡 + 显存', '新品 / 二手价格（USD）', '最适用途'],
        rows: [
          {
            '显卡 + 显存': 'RTX 3060 12 GB',
            '新品 / 二手价格（USD）': '约$285 / 约$170',
            '最适用途': '7B至14B模型，最佳性价比',
          },
          {
            '显卡 + 显存': 'RTX 4060 Ti 16 GB',
            '新品 / 二手价格（USD）': '约$450 / 约$345',
            '最适用途': '16 GB：更长上下文和更大模型',
          },
          {
            '显卡 + 显存': 'RX 7800 XT 16 GB',
            '新品 / 二手价格（USD）': '约$440 / 约$345',
            '最适用途': 'AMD ROCm（Linux和Windows）',
          },
          {
            '显卡 + 显存': 'RTX 5060 Ti 16 GB',
            '新品 / 二手价格（USD）': '约$630 / —',
            '最适用途': '较新16GB、有保修、无挖矿风险',
          },
          {
            '显卡 + 显存': 'RTX 3090 24 GB',
            '新品 / 二手价格（USD）': '— / 约$820–1,130',
            '最适用途': '30B+模型（注意：请核实挖矿使用史；350W，公寓不适合）',
          },
        ],
        callouts: [
          {
            type: 'verdict',
            text: 'RTX 3060 12 GB — 适合：首次GPU构建、7B至14B模型、预算有限的用户。不推荐：需要运行大于14B的模型时。',
          },
          {
            type: 'verdict',
            text: 'RTX 4060 Ti 16 GB — 适合：需要更长上下文，或运行能装进16 GB的14B以上模型。不推荐：预算紧且14B已够用时。',
          },
          {
            type: 'verdict',
            text: 'RX 7800 XT 16 GB — 适合：AMD爱好者、在Linux或Windows上使用ROCm。不推荐：偏好CUDA生态时。',
          },
          {
            type: 'verdict',
            text: 'RTX 5060 Ti 16 GB — 适合：想要有保修的全新显卡且需要超过12 GB显存，同时规避挖矿时代RTX 3090二手风险的买家。不推荐：RTX 3060 12 GB已能满足你的模型规模且想省钱时。',
          },
          {
            type: 'warning',
            text: 'RTX 3090 24 GB — 二手2026年8月约$820–1,130，但30系（3080/3090）在2021–22年挖矿热潮期间在售，二手卡可能被用于挖矿。功耗350W（以¥31/kWh计每月约¥2,604电费）。仅在可当面验卡且有专用通风房间时购买——否则新品RTX 5060 Ti 16 GB（约$630）是更稳妥的性价比之选。',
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
            priceRange: '$170-285',
            label: '在Amazon.co.jp查看RTX 3060 12GB价格',
          },
          {
            url: 'https://www.tsukumo.co.jp/search/?keyword=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB',
            productCategory: 'gpu',
            priceRange: '$285',
            label: '在Tsukumo（ツクモ）查看RTX 3060 12GB价格',
          },
          {
            url: 'https://www.dospara.co.jp/search/?keywords=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB',
            productCategory: 'gpu',
            priceRange: '$285',
            label: '在Dospara（ドスパラ）查看RTX 3060 12GB价格',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=RTX+4060+Ti+16GB',
            productName: 'NVIDIA RTX 4060 Ti 16 GB',
            productCategory: 'gpu',
            priceRange: '$345-630',
            label: '在Amazon.co.jp查看RTX 4060 Ti 16GB价格',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=RX+7800+XT',
            productName: 'AMD RX 7800 XT 16 GB',
            productCategory: 'gpu',
            priceRange: '$345-440',
            label: '在Amazon.co.jp查看RX 7800 XT价格',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=RTX+5060+Ti+16GB',
            productName: 'NVIDIA RTX 5060 Ti 16 GB',
            productCategory: 'gpu',
            priceRange: '$630',
            label: '在Amazon.co.jp查看RTX 5060 Ti 16GB价格',
          },
        ],
      },
      body2: {
        id: 'buying-guide',
        title: '日本购买指南',
        content: [
          '<strong>在日本购买显卡有两条可靠渠道：从正规授权零售商购买新品（Amazon.co.jp、Tsukumo、Dospara、Yodobashi Camera），或从Mercari、Yahoo拍卖或秋叶原Janpara购买二手。</strong>对于首次购买者，秋叶原有决定性优势：可以亲手检查显卡、向店员咨询兼容性，并当天带走。',
          '日本新品显卡零售商（2026年8月价格）：Amazon.co.jp全国Prime次日达。秋叶原1丁目的Tsukumo（ツクモ）库存最丰富，员工具备LLM构建专业知识。Dospara（ドスパラ）秋叶原店NVIDIA显卡品类强大。Yodobashi Camera（ヨドバシカメラ）Multi Akiba覆盖所有主要品牌并可积累Yodobashi积分。',
          '二手显卡渠道：Mercari（メルカリ）和Yahoo! Auctions（Yahoo!オークション）提供最广泛的选择和最低价格。秋叶原的Janpara（じゃんぱら）是信誉良好的二手专卖店，提供30天退货保障。在Mercari购买时：检查清单中的保证（保証）状态，直接询问卖家显卡是否用于マイニング（挖矿），卖家评级需高于95%，并且只购买有多张真实显卡清晰照片的清单。用于挖矿的显卡可能长时间高负载运行，请询问使用经历并检查风扇和温度。',
          '预算决策矩阵：不足约$170 → Mercari购买二手RTX 3060 12 GB。约$170-285 → Tsukumo或Dospara购买新品RTX 3060 12 GB。约$345-440 → RTX 4060 Ti 16 GB（二手）或RX 7800 XT（新品）。约$630 → 新品RTX 5060 Ti 16 GB。约$820以上 → RTX 3090二手（仅在可当面验卡、有专用房间且通风良好时）。',
          '日本电费说明：日本2026年平均约¥31/kWh。每日8小时推理使用：RTX 3060 12 GB（170W）约¥1,265/月。RTX 4060 Ti 16 GB（165W）约¥1,229/月。RTX 3090 24 GB（350W）约¥2,604/月。RTX 3090每月电费比3060多约¥1,340，每天使用一年约多¥16,000。',
          '全预算显卡选购概览：[本地LLM最佳预算显卡指南](/local-llms/best-budget-gpus-local-llm)。AMD显卡专项指南：[本地LLM最佳AMD显卡](/local-llms/best-amd-gpus-local-llm)。',
        ],
        affiliateLinks: [
          {
            url: 'https://jp.mercari.com/search?keyword=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB（二手）',
            productCategory: 'gpu',
            priceRange: '$140-170',
            label: '在Mercari（メルカリ）搜索二手RTX 3060 12 GB',
          },
          {
            url: 'https://auctions.yahoo.co.jp/search/search?p=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB（二手）',
            productCategory: 'gpu',
            priceRange: '$140-180',
            label: '在Yahoo拍卖（Yahoo!オークション）搜索二手RTX 3060 12 GB',
          },
          {
            url: 'https://www.janpara.co.jp/sale/search/?KEYWORDS=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB（二手）',
            productCategory: 'gpu',
            priceRange: '$170-205',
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
            a: '对大多数人来说，RTX 3060 12 GB（新品约$285，二手约$170）性价比最高——12 GB显存可装下7B模型以及Q4量化的12B–14B稠密模型，CUDA无需额外配置。如需更长上下文或运行需要接近16 GB的模型，可升级到RTX 4060 Ti 16 GB（约$450）。二手RTX 3090 24 GB（约$820–1,130）可提供24 GB以运行30B级模型，但二手卡可能有2021–22年的挖矿使用史，且功耗达350W——除非可当面验卡，否则新品RTX 5060 Ti 16 GB（约$630）或二手RX 7800 XT（约$345）是更稳妥的性价比之选。',
          },
          {
            q: 'RTX 3060 12 GB和8 GB版本有什么区别？',
            a: '8 GB版本在Q4_K_M量化下可以顺畅运行大多数7B模型——该量化下7B模型只需约4-5 GB显存，即使算上典型的上下文开销也能装入8 GB。真正的差距出现在更高的层级：12 GB版本有足够余量运行12B-14B模型、更长的上下文窗口，以及在7B规模下使用质量更高的Q5_K_M或Q8量化，而这些是8 GB显卡运行起来不太宽裕的场景。如果预算允许，12 GB版本是本地LLM更具前瞻性的选择，但8 GB版本并非不能用——只是在转向更大模型或更长上下文时会更早遇到瓶颈。',
          },
          {
            q: 'Ollama是否支持RX 7800 XT等AMD显卡？',
            a: '是的。[Ollama的GPU文档](https://docs.ollama.com/gpu)将RX 7800 XT列为Linux和Windows上均支持AMD ROCm的显卡；在Windows上需要支持ROCm的新版AMD驱动。其他本地AI工具的支持情况各不相同，NVIDIA CUDA的支持范围更广，因此若想配置最省事，RTX 3060 12 GB或RTX 4060 Ti 16 GB是更方便的选择。',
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
      'RTX 3060 12 GB es la mejor GPU por precio para LLM local en Japón (~245 €). La RTX 3090 usada (~700–970 €) puede haberse usado para minería; la RTX 5060 Ti 16 GB nueva tiene menos riesgo.',
    publishDate: '2026-05-27',
    dateModified: '2026-11-30',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-02-27',
    current_models_mentioned: [],
    current_hardware_mentioned: ['RTX 3060 12GB', 'RTX 4060 Ti 16GB', 'RX 7800 XT 16GB', 'RTX 3090 24GB'],
    educationalLevel: 'Intermediate',
    audience: 'Usuarios en Japón que compran una GPU para inferencia local con LLMs',
    affiliateDisclosure: true,
    parentArticle: '/local-llms/best-budget-gpus-local-llm',
    siblingBites: ['best-ollama-models-rtx-3060-12gb', 'best-egpu-ollama-macbook'],
    is_living_page: false,
    readTime: '5 min de lectura',
    leadAnswerBlock:
      'En Japón, la RTX 3060 12 GB ofrece el mejor precio/rendimiento (nueva ~245 €, de segunda mano ~145 €). 12 GB de VRAM alojan modelos 7B y modelos densos de 12B a 14B en Q4; el [marcador CUDA de llama.cpp](https://github.com/ggml-org/llama.cpp/discussions/15013), con envíos de la comunidad, indica 75,6 tok/s en Llama 2 7B Q4_0 para esta tarjeta. Se vende en Tsukumo y Dospara en Akihabara. Una RTX 3090 24 GB de segunda mano cuesta ahora ~700–970 €, pero la serie 30 estaba a la venta durante el boom de minería de 2021–22 y una tarjeta usada puede haberse dedicado a minar, así que por relación calidad-precio una RTX 5060 Ti 16 GB nueva (~540 €) o una RX 7800 XT usada (~295 €) es la opción más segura. (En Latinoamérica suma aranceles e IVA locales; los precios importados suelen ser más altos.)',
    toc: [
      { label: 'GPUs por rango de precio en Japón', anchor: '#gpus-by-price' },
      { label: 'Guía de compra en Japón', anchor: '#buying-guide' },
      { label: 'FAQ', anchor: '#faq' },
    ],
    intro:
      'Los precios de GPUs en Japón incluyen un 10% de impuesto al consumo y cambian a menudo. Las tarjetas de segunda mano de Mercari, Yahoo Auctions o Janpara suelen costar menos que las nuevas. Esta guía mapea las cuatro GPUs que vale la pena comprar en Japón con sus precios de calle de agosto de 2026.',
    quickAnswerTop: {
      en: {
        question: 'What is the best value GPU for local LLMs in Japan?',
        answer: 'RTX 3060 12GB at ~¥45,000 new (August 2026).',
        bullets: ['RTX 3060 12GB: ¥45,000 new / ¥27,000 used', 'RTX 4060 Ti 16GB: ¥72,000 new'],
        updatedDate: '2026-05',
      },
      de: {
        question: 'Beste GPU für LLMs Japan?',
        answer: 'RTX 3060 12 GB — bestes Preis-Leistungs-Verhältnis.',
        bullets: ['RTX 3060: ¥45.000 neu / ¥27.000 gebraucht'],
        updatedDate: '2026-05',
      },
      fr: {
        question: 'Meilleure GPU LLM Japon ?',
        answer: 'RTX 3060 12 Go — meilleur rapport qualité-prix.',
        bullets: ['RTX 3060: ¥45 000 neuve / ¥27 000 occasion'],
        updatedDate: '2026-05',
      },
      ja: {
        question: '日本でコスパ最強のLLM用GPUは？',
        answer: 'RTX 3060 12 GB（新品~¥45,000）がコスパ最強。',
        bullets: ['RTX 3060: 新品¥45,000/中古¥27,000'],
        updatedDate: '2026-05',
      },
      zh: {
        question: '日本LLM最佳性价比显卡？',
        answer: 'RTX 3060 12 GB（新品约¥45,000）性价比最高。',
        bullets: ['RTX 3060: 新品¥45,000/二手¥27,000'],
        updatedDate: '2026-05',
      },
      es: {
        question: '¿Cuál es la mejor GPU por precio para LLMs locales en Japón?',
        answer:
          'A precios de agosto de 2026, la RTX 3060 12 GB a ~245 € nueva (~145 € de segunda mano) es la mejor GPU por precio en Japón. 12 GB de VRAM alojan modelos 7B y modelos densos de 12B a 14B en Q4, y CUDA funciona sin configuración adicional.',
        bullets: [
          'RTX 3060 12 GB: ~245 € nueva / ~145 € segunda mano — mejor valor para modelos de 7B a 14B.',
          'RTX 4060 Ti 16 GB: ~390 € nueva / ~295 € segunda mano — 16 GB para más contexto y modelos más grandes.',
          'RTX 3090 24 GB segunda mano ~700–970 € — posible historial de minería; 350W, evitar en apartamentos japoneses (~¥2,604/mes) salvo que puedas inspeccionarla.',
          'Opción más segura por relación calidad-precio: RTX 5060 Ti 16 GB nueva (~540 €) o RX 7800 XT usada (~295 €) — menor riesgo por uso en minería.',
        ],
        updatedDate: '2026-07',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Mejor valor: RTX 3060 12 GB a ~245 € nueva / ~145 € de segunda mano (agosto de 2026) — modelos 7B y modelos densos de 12B a 14B en Q4',
          'Gama media: RTX 4060 Ti 16 GB a ~390 € nueva — 16 GB para más contexto y modelos que no caben en 12 GB',
          'Alternativa AMD: RX 7800 XT 16 GB a ~375 € — 16 GB de VRAM, AMD ROCm en Linux y Windows',
          'Precaución: RTX 3090 24 GB usada (~700–970 €) con posible historial de minería; la RTX 5060 Ti 16 GB nueva (~540 €) es más segura',
          'Segunda mano: Mercari (メルカリ), Yahoo Auctions (Yahoo!オークション), Janpara (じゃんぱら) en Akihabara',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'La RTX 3060 12 GB a ~245 € nueva es la GPU con mejor relación precio/rendimiento para LLMs locales en Japón a agosto de 2026.',
          },
          {
            type: 'plain-terms',
            text: 'La RTX 3060 12 GB aloja modelos 7B y modelos densos de 12B a 14B en Q4 y se encuentra en Tsukumo y Dospara en Akihabara, o de segunda mano en Mercari por unos 145 € (agosto de 2026).',
          },
        ],
      },
      body1: {
        id: 'gpus-by-price',
        title: 'GPUs por rango de precio en Japón',
        content: [
          '<strong>Los precios de GPUs en Japón incluyen un 10% de impuesto al consumo y cambian a menudo. Las tarjetas siguientes cubren cualquier presupuesto realista para inferencia local con LLMs, de ~145 € de segunda mano (RTX 3060 12 GB) a ~700–970 € de segunda mano (RTX 3090 24 GB). Precios en euros de tarjetas compradas en tiendas japonesas (Tsukumo, Dospara).</strong>',
          'La siguiente tabla usa precios de calle de agosto de 2026 de Tsukumo, Dospara y Yodobashi para tarjetas nuevas, y puntos medios de Mercari/Yahoo Auctions para las de segunda mano, en equivalente en euros. Los precios fluctúan — verifica antes de comprar. Los precios han cambiado desde agosto: el 26 de diciembre de 2026, [gpuprix](https://gpuprix.com/ja/japan/gpus/geforce-rtx-3060-12gb) listaba la RTX 3060 12 GB nueva más barata de Japón a 69.800 ¥ (unos 375 €).',
        ],
        columns: ['GPU + VRAM', 'Precio nueva / segunda mano (€)', 'Mejor para'],
        rows: [
          {
            'GPU + VRAM': 'RTX 3060 12 GB',
            'Precio nueva / segunda mano (€)': '~245 € / ~145 €',
            'Mejor para': 'Modelos 7B a 14B, mejor valor de entrada',
          },
          {
            'GPU + VRAM': 'RTX 4060 Ti 16 GB',
            'Precio nueva / segunda mano (€)': '~390 € / ~295 €',
            'Mejor para': '16 GB: más contexto y modelos más grandes',
          },
          {
            'GPU + VRAM': 'RX 7800 XT 16 GB',
            'Precio nueva / segunda mano (€)': '~375 € / ~295 €',
            'Mejor para': 'AMD ROCm en Linux y Windows',
          },
          {
            'GPU + VRAM': 'RTX 5060 Ti 16 GB',
            'Precio nueva / segunda mano (€)': '~540 € / —',
            'Mejor para': '16 GB reciente, garantía, sin riesgo de minería',
          },
          {
            'GPU + VRAM': 'RTX 3090 24 GB',
            'Precio nueva / segunda mano (€)': '— / ~700–970 €',
            'Mejor para': 'Modelos 30B+ (PRECAUCIÓN: revisa el historial de minería; 350W, demasiado caliente para apartamentos)',
          },
        ],
        callouts: [
          {
            type: 'verdict',
            text: 'RTX 3060 12 GB — Ideal para: primera build con GPU, modelos de 7B a 14B, presupuesto ajustado. Evita si: necesitas modelos de más de 14B.',
          },
          {
            type: 'verdict',
            text: 'RTX 4060 Ti 16 GB — Ideal para: más contexto y modelos de más de 14B que quepan en 16 GB. Evita si: el presupuesto es ajustado y 14B es suficiente.',
          },
          {
            type: 'verdict',
            text: 'RX 7800 XT 16 GB — Ideal para: fans de AMD, ROCm en Linux o Windows. Evita si: prefieres el ecosistema CUDA.',
          },
          {
            type: 'verdict',
            text: 'RTX 5060 Ti 16 GB — Ideal para: quien quiere una tarjeta nueva con garantía y más de 12 GB, sin el riesgo del mercado de segunda mano de una RTX 3090 de la era minera. Evita si: la RTX 3060 12 GB ya cubre tus tamaños de modelo y quieres ahorrar.',
          },
          {
            type: 'warning',
            text: 'RTX 3090 24 GB — usada ~700–970 € en agosto de 2026, pero la serie 30 (3080/3090) estaba a la venta durante el boom de minería de 2021–22, así que una tarjeta usada puede haberse dedicado a minar. Además consume 350W (~¥2,604/mes a ¥31/kWh en Japón). Cómprala solo si puedes inspeccionar la tarjeta y tienes una habitación dedicada con buena ventilación — de lo contrario, una RTX 5060 Ti 16 GB nueva (~540 €) es la opción más segura.',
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
            priceRange: '~145-245 €',
            label: 'Ver precio RTX 3060 12 GB en Amazon.co.jp',
          },
          {
            url: 'https://www.tsukumo.co.jp/search/?keyword=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB',
            productCategory: 'gpu',
            priceRange: '~245 €',
            label: 'Ver precio RTX 3060 12 GB en Tsukumo (ツクモ)',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=RTX+4060+Ti+16GB',
            productName: 'NVIDIA RTX 4060 Ti 16 GB',
            productCategory: 'gpu',
            priceRange: '~295-390 €',
            label: 'Ver precio RTX 4060 Ti 16 GB en Amazon.co.jp',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=RX+7800+XT',
            productName: 'AMD RX 7800 XT 16 GB',
            productCategory: 'gpu',
            priceRange: '~295-375 €',
            label: 'Ver precio RX 7800 XT en Amazon.co.jp',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=RTX+5060+Ti+16GB',
            productName: 'NVIDIA RTX 5060 Ti 16 GB',
            productCategory: 'gpu',
            priceRange: '~540 €',
            label: 'Ver precio RTX 5060 Ti 16 GB en Amazon.co.jp',
          },
        ],
      },
      body2: {
        id: 'buying-guide',
        title: 'Guía de compra en Japón',
        content: [
          '<strong>Japón ofrece dos canales de compra fiables para GPUs: nuevo en tiendas autorizadas (Amazon.co.jp, Tsukumo, Dospara, Yodobashi Camera) y de segunda mano en Mercari, Yahoo Auctions o Janpara en Akihabara.</strong> Para compradores por primera vez, Akihabara tiene una ventaja decisiva: puedes inspeccionar la tarjeta en persona y llevártela el mismo día.',
          'Vendedores de GPUs nuevas en Japón (precios de agosto de 2026): Amazon.co.jp envía a todo el país con entrega Prime al día siguiente. Tsukumo (ツクモ) en el 1-chome de Akihabara tiene el stock más amplio. Dospara (ドスパラ) Akihabara es fuerte en tarjetas NVIDIA. Yodobashi Camera (ヨドバシカメラ) Multi Akiba tiene todas las marcas principales.',
          'Fuentes de segunda mano: Mercari (メルカリ) y Yahoo! Auctions (Yahoo!オークション) ofrecen la mayor selección y los precios más bajos. Janpara (じゃんぱら) en Akihabara es un especialista de segunda mano con devoluciones de 30 días. Al comprar en Mercari: comprueba el estado de garantía (保証), pregunta si la GPU se usó para minería (マイニング), y evita listings sin varias fotos claras de la tarjeta real.',
          'Matriz de decisión (equivalente en euros): Menos de ~160 € → RTX 3060 12 GB de segunda mano en Mercari. ~160–245 € → RTX 3060 12 GB nueva en Tsukumo o Dospara. ~295–375 € → RTX 4060 Ti 16 GB (segunda mano) o RX 7800 XT (nueva). Unos 540 € → RTX 5060 Ti 16 GB nueva. Desde ~700 € → RTX 3090 de segunda mano (solo si puedes inspeccionarla y tienes una habitación dedicada con buena ventilación).',
          'Nota sobre electricidad en Japón: Japón promedia ¥31/kWh (2026). A 8 horas de uso diario: RTX 3060 12 GB (170W) cuesta ~¥1,265/mes. RTX 4060 Ti 16 GB (165W) cuesta ~¥1,229/mes. RTX 3090 24 GB (350W) cuesta ~¥2,604/mes.',
        ],
        affiliateLinks: [
          {
            url: 'https://jp.mercari.com/search?keyword=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB (segunda mano)',
            productCategory: 'gpu',
            priceRange: '~120-145 €',
            label: 'Buscar RTX 3060 12 GB de segunda mano en Mercari (メルカリ)',
          },
          {
            url: 'https://auctions.yahoo.co.jp/search/search?p=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB (segunda mano)',
            productCategory: 'gpu',
            priceRange: '~120-160 €',
            label: 'Buscar RTX 3060 12 GB en Yahoo Auctions (Yahoo!オークション)',
          },
          {
            url: 'https://www.janpara.co.jp/sale/search/?KEYWORDS=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB (segunda mano)',
            productCategory: 'gpu',
            priceRange: '~145-175 €',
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
            a: 'Para la mayoría, la RTX 3060 12 GB (~245 € nueva, ~145 € de segunda mano) es la mejor opción por precio: 12 GB de VRAM alojan modelos 7B y modelos densos de 12B a 14B en Q4, y CUDA funciona sin configuración adicional. Para más contexto o modelos que necesiten hasta 16 GB, sube a la RTX 4060 Ti 16 GB (~390 €). Una RTX 3090 24 GB de segunda mano (~700–970 €) da 24 GB para modelos de clase 30B, pero una usada puede tener historial de minería de 2021–22 y consume 350W — así que, salvo que puedas inspeccionar la tarjeta, una RTX 5060 Ti 16 GB nueva (~540 €) o una RX 7800 XT usada (~295 €) es la opción más segura. (En Latinoamérica, suma aranceles e IVA locales al importar.)',
          },
          {
            q: '¿Cuál es la diferencia entre la RTX 3060 12 GB y la versión de 8 GB?',
            a: 'La versión de 8 GB puede ejecutar la mayoría de modelos 7B en cuantización Q4_K_M sin problema — un modelo 7B a esa cuantización necesita solo unos 4-5 GB de VRAM, lo que cabe en 8 GB incluso con el overhead de contexto habitual. La diferencia real aparece más arriba: la versión de 12 GB tiene margen suficiente para modelos 13B-14B, ventanas de contexto más largas y cuantización Q5_K_M o Q8 de mayor calidad en 7B, algo que la tarjeta de 8 GB maneja con menos holgura. Para LLMs locales, la versión de 12 GB es la compra más duradera si el presupuesto lo permite, pero la de 8 GB no es inutilizable — simplemente se queda sin margen antes al pasar a modelos más grandes o contextos más largos.',
          },
          {
            q: '¿Ollama funciona con GPUs AMD como la RX 7800 XT?',
            a: 'Sí. La [documentación de GPU de Ollama](https://docs.ollama.com/gpu) incluye la RX 7800 XT para AMD ROCm en Linux y Windows; en Windows necesita un controlador AMD reciente compatible con ROCm. El soporte en otras herramientas de IA local varía, y NVIDIA CUDA es la vía con soporte más amplio.',
          },
          {
            q: '¿Qué debo comprobar al comprar en Mercari (メルカリ)?',
            a: 'Comprueba el estado de garantía (保証) — idealmente con al menos un mes restante. Pregunta al vendedor si la GPU se usó para minería (マイニング). Verifica que la valoración del vendedor sea superior al 95% y compra solo listings con varias fotos claras de la tarjeta real.',
          },
          {
            q: '¿Se puede usar una eGPU con un MacBook para inferencia local en Japón?',
            a: 'Con Ollama en un MacBook con Apple Silicon, no. [Apple solo admite GPUs externas en Macs con Intel](https://support.apple.com/en-us/102363) y únicamente tarjetas AMD Radeon, así que una RTX 3060 o 4060 Ti en una carcasa eGPU no acelerará allí Ollama ni llama.cpp. El controlador TinyGPU de Tiny Corp permite cálculo en eGPU mediante tinygrad, no mediante Ollama. En Apple Silicon, la mejora útil es más memoria unificada.',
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
      'RTX 3060 12 GB (~$285) أفضل GPU قيمةً في اليابان لـ LLMs. RTX 3090 مستعمل ~$820–1,130 قد يكون استُخدم في التعدين؛ RTX 5060 Ti 16 GB الجديد أقل مخاطرة.',
    publishDate: '2026-05-27',
    dateModified: '2026-11-30',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-02-27',
    current_models_mentioned: [],
    current_hardware_mentioned: ['RTX 3060 12GB', 'RTX 4060 Ti 16GB', 'RX 7800 XT 16GB', 'RTX 3090 24GB'],
    educationalLevel: 'Intermediate',
    audience: 'المستخدمون في اليابان الذين يشترون معالج رسومات للاستدلال المحلي بالنماذج اللغوية الكبيرة',
    affiliateDisclosure: true,
    parentArticle: '/ar/local-llms/best-budget-gpus-local-llm',
    siblingBites: ['best-ollama-models-rtx-3060-12gb', 'best-egpu-ollama-macbook'],
    is_living_page: false,
    readTime: 'قراءة 5 دقائق',
    leadAnswerBlock:
      'في اليابان، يقدم RTX 3060 12 GB أفضل أداء مقابل السعر (جديد ~$285، مستعمل ~$170). تتسع ذاكرتها البالغة 12 جيجابايت لنماذج 7B ونماذج 12B–14B الكثيفة بتكميم Q4؛ وتذكر [لوحة نتائج CUDA في llama.cpp](https://github.com/ggml-org/llama.cpp/discussions/15013) المعتمدة على مساهمات المجتمع 75.6 رمز/ثانية لهذه البطاقة مع Llama 2 7B Q4_0. وهي متاحة في Tsukumo وDospara في أكيهابارا. أصبح RTX 3090 24 GB المستعمل الآن ~$820–1,130 — لكن سلسلة 30 كانت معروضة للبيع خلال طفرة التعدين 2021–22، وقد تكون البطاقة المستعملة استُخدمت في التعدين، لذا من حيث القيمة يُعدّ RTX 5060 Ti 16 GB الجديد (~$630) أو RX 7800 XT المستعمل (~$345) الخيار الأأمن.',
    toc: [
      { label: 'معالجات الرسومات حسب الفئة السعرية في اليابان', anchor: '#gpus-by-price' },
      { label: 'دليل الشراء في اليابان', anchor: '#buying-guide' },
      { label: 'أسئلة شائعة', anchor: '#faq' },
    ],
    intro:
      'تشمل أسعار معالجات الرسومات في اليابان ضريبة استهلاك بنسبة 10% وتتغير كثيرًا. وعادةً ما تكون البطاقات المستعملة على Mercari وYahoo Auctions وJanpara أرخص من الجديدة. يُعيّن هذا الدليل معالجات الرسومات الأربعة الجديرة بالشراء في اليابان بأسعارها الحقيقية في الشوارع في أغسطس 2026.',
    quickAnswerTop: {
      ar: {
        question: 'ما أفضل معالج رسومات من حيث السعر لتشغيل النماذج اللغوية الكبيرة محلياً في اليابان؟',
        answer:
          'وفق أسعار أغسطس 2026، تُعدّ RTX 3060 12 GB بـ~$285 جديدة (~$170 مستعملة) أفضل معالج رسومات من حيث السعر في اليابان. وتتسع ذاكرتها البالغة 12 جيجابايت لنماذج 7B ونماذج 12B–14B الكثيفة بتكميم Q4، وتعمل CUDA دون إعداد إضافي.',
        bullets: [
          'RTX 3060 12 GB: ~$285 جديد / ~$170 مستعمل — أفضل قيمة لنماذج من 7B إلى 14B.',
          'RTX 4060 Ti 16 GB: ~$450 جديد / ~$345 مستعمل — 16 جيجابايت لسياق أطول ونماذج أكبر.',
          'RTX 3090 24 GB مستعمل ~$820–1,130 — ربما استُخدم في التعدين؛ 350 واط، تجنّب في الشقق اليابانية (~¥2,604/شهر) إلا إذا أمكن فحصها.',
          'الخيار الأأمن قيمةً: RTX 5060 Ti 16 GB الجديد (~$630) أو RX 7800 XT المستعمل (~$345) — مخاطر أقل مرتبطة بالتعدين.',
        ],
        updatedDate: '2026-07',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'الأفضل قيمةً: RTX 3060 12 GB بـ~$285 جديد / ~$170 مستعمل (أغسطس 2026) — نماذج 7B ونماذج 12B–14B الكثيفة بتكميم Q4',
          'الفئة المتوسطة: RTX 4060 Ti 16 GB بـ~$450 جديد — 16 جيجابايت لسياق أطول ونماذج لا تتسع لها 12 جيجابايت',
          'بديل AMD: RX 7800 XT 16 GB بـ~$440 — 16 جيجابايت VRAM، ودعم AMD ROCm على Linux وWindows',
          'انتبه: RTX 3090 24 GB المستعمل (~$820–1,130) ربما استُخدم في التعدين؛ RTX 5060 Ti 16 GB الجديد (~$630) أأمن',
          'مستعملة: Mercari (メルカリ)، Yahoo Auctions (Yahoo!オークション)، Janpara (じゃんぱら) في أكيهابارا',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'RTX 3060 12 GB بـ~$285 جديداً هو معالج الرسومات الأفضل أداءً مقابل السعر للنماذج اللغوية الكبيرة المحلية في اليابان اعتباراً من أغسطس 2026.',
          },
          {
            type: 'plain-terms',
            text: 'تتسع RTX 3060 12 GB لنماذج 7B ونماذج 12B–14B الكثيفة بتكميم Q4، وهي متاحة في Tsukumo وDospara في أكيهابارا، أو مستعملة على Mercari بنحو $170 (أسعار أغسطس 2026).',
          },
        ],
      },
      body1: {
        id: 'gpus-by-price',
        title: 'معالجات الرسومات حسب الفئة السعرية في اليابان',
        content: [
          '<strong>تشمل أسعار معالجات الرسومات في اليابان ضريبة استهلاك بنسبة 10% وتتغير كثيرًا. تغطي البطاقات التالية أي ميزانية واقعية للاستدلال المحلي بالنماذج اللغوية الكبيرة، من ~$170 مستعملاً (RTX 3060 12 GB) إلى ~$820–1,130 مستعملاً (RTX 3090 24 GB). الأسعار بالدولار لبطاقات تُشترى من متاجر يابانية (Tsukumo وDospara).</strong>',
          'يستخدم الجدول التالي أسعار الشوارع في أغسطس 2026 من Tsukumo وDospara وYodobashi للبطاقات الجديدة، والنقاط الوسطى من Mercari/Yahoo Auctions للمستعملة (بمعادل الدولار). الأسعار تتقلب — تحقق قبل الشراء. وقد تغيرت الأسعار منذ أغسطس: ففي 26 ديسمبر 2026 أدرج موقع [gpuprix](https://gpuprix.com/ja/japan/gpus/geforce-rtx-3060-12gb) أرخص بطاقة RTX 3060 12GB جديدة في اليابان بسعر ¥69,800 (نحو $440).',
        ],
        columns: ['معالج الرسومات + VRAM', 'السعر جديد / مستعمل (USD)', 'الأفضل لـ'],
        rows: [
          {
            'معالج الرسومات + VRAM': 'RTX 3060 12 GB',
            'السعر جديد / مستعمل (USD)': '~$285 / ~$170',
            'الأفضل لـ': 'نماذج 7B إلى 14B، أفضل قيمة للمبتدئين',
          },
          {
            'معالج الرسومات + VRAM': 'RTX 4060 Ti 16 GB',
            'السعر جديد / مستعمل (USD)': '~$450 / ~$345',
            'الأفضل لـ': '16 جيجابايت: سياق أطول ونماذج أكبر',
          },
          {
            'معالج الرسومات + VRAM': 'RX 7800 XT 16 GB',
            'السعر جديد / مستعمل (USD)': '~$440 / ~$345',
            'الأفضل لـ': 'AMD ROCm على Linux وWindows',
          },
          {
            'معالج الرسومات + VRAM': 'RTX 5060 Ti 16 GB',
            'السعر جديد / مستعمل (USD)': '~$630 / —',
            'الأفضل لـ': '16 جيجابايت أحدث، بضمان، دون مخاطر التعدين',
          },
          {
            'معالج الرسومات + VRAM': 'RTX 3090 24 GB',
            'السعر جديد / مستعمل (USD)': '— / ~$820–1,130',
            'الأفضل لـ': 'نماذج 30B+ (انتبه: تحقق من سجل التعدين؛ 350 واط، حرارة زائدة للشقق)',
          },
        ],
        callouts: [
          {
            type: 'verdict',
            text: 'RTX 3060 12 GB — مثالي لـ: أول بناء بمعالج رسومات، نماذج من 7B إلى 14B، الميزانية المحدودة. تجنّب إذا: احتجت نماذج أكبر من 14B.',
          },
          {
            type: 'verdict',
            text: 'RTX 4060 Ti 16 GB — مثالي لـ: سياق أطول ونماذج أكبر من 14B تتسع في 16 جيجابايت. تجنّب إذا: الميزانية ضيقة و14B يكفي.',
          },
          {
            type: 'verdict',
            text: 'RX 7800 XT 16 GB — مثالي لـ: محبو AMD، ROCm على Linux أو Windows. تجنّب إذا: تفضل نظام CUDA البيئي.',
          },
          {
            type: 'verdict',
            text: 'RTX 5060 Ti 16 GB — مثالي لـ: من يريد بطاقة جديدة بضمان وأكثر من 12 جيجابايت، دون مخاطر السوق المستعملة لبطاقة RTX 3090 من حقبة التعدين. تجنّب إذا: كانت RTX 3060 12 GB تغطي أحجام نماذجك بالفعل وتريد توفير المال.',
          },
          {
            type: 'warning',
            text: 'RTX 3090 24 GB — مستعمل ~$820–1,130 في أغسطس 2026، لكن سلسلة 30 (3080/3090) كانت معروضة للبيع خلال طفرة التعدين 2021–22، لذا قد تكون البطاقة المستعملة استُخدمت في التعدين. كما يستهلك 350 واط (~¥2,604/شهر بـ¥31/كيلوواط ساعة في اليابان). اشترِه فقط إذا أمكنك فحص البطاقة ولديك غرفة مخصصة بتهوية جيدة — وإلا فإن RTX 5060 Ti 16 GB الجديد (~$630) هو الخيار الأأمن.',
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
            priceRange: '$170-285',
            label: 'عرض سعر RTX 3060 12 GB على Amazon.co.jp',
          },
          {
            url: 'https://www.tsukumo.co.jp/search/?keyword=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB',
            productCategory: 'gpu',
            priceRange: '$285',
            label: 'عرض سعر RTX 3060 12 GB في Tsukumo (ツクモ)',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=RTX+4060+Ti+16GB',
            productName: 'NVIDIA RTX 4060 Ti 16 GB',
            productCategory: 'gpu',
            priceRange: '$345-630',
            label: 'عرض سعر RTX 4060 Ti 16 GB على Amazon.co.jp',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=RX+7800+XT',
            productName: 'AMD RX 7800 XT 16 GB',
            productCategory: 'gpu',
            priceRange: '$345-440',
            label: 'عرض سعر RX 7800 XT على Amazon.co.jp',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=RTX+5060+Ti+16GB',
            productName: 'NVIDIA RTX 5060 Ti 16 GB',
            productCategory: 'gpu',
            priceRange: '$630',
            label: 'عرض سعر RTX 5060 Ti 16 GB على Amazon.co.jp',
          },
        ],
      },
      body2: {
        id: 'buying-guide',
        title: 'دليل الشراء في اليابان',
        content: [
          '<strong>تتوفر في اليابان قناتا شراء موثوقتان لمعالجات الرسومات: جديد لدى تجار معتمدين (Amazon.co.jp وTsukumo وDospara وYodobashi Camera) ومستعمل على Mercari وYahoo Auctions أو Janpara في أكيهابارا.</strong> لمن يشتري لأول مرة، تتميز أكيهابارا بميزة حاسمة: يمكنك فحص البطاقة شخصياً والمغادرة بها في نفس اليوم.',
          'بائعو معالجات الرسومات الجديدة في اليابان (أسعار أغسطس 2026): Amazon.co.jp توصّل في جميع أنحاء البلاد مع توصيل Prime في اليوم التالي. Tsukumo (ツクモ) في أكيهابارا رقم 1-chome لديها أوسع مخزون وموظفون متمرسون في بناء أجهزة النماذج اللغوية الكبيرة. Dospara (ドスパラ) أكيهابارا قوية في بطاقات NVIDIA. Yodobashi Camera (ヨドバシカメラ) Multi Akiba تغطي جميع الماركات الرئيسية.',
          'مصادر المستعمل: تقدم Mercari (メルカリ) وYahoo! Auctions (Yahoo!オークション) أوسع اختيار وأدنى أسعار. Janpara (じゃんぱら) في أكيهابارا متخصص موثوق في المستعمل مع إمكانية إرجاع خلال 30 يوماً. عند الشراء من Mercari: تحقق من حالة الضمان (保証) في القائمة، اسأل البائع مباشرةً إذا كانت بطاقة الرسومات استُخدمت للتعدين (マイニング)، وتجنّب القوائم بدون صور واضحة متعددة للبطاقة الفعلية.',
          'مصفوفة قرار الميزانية (بمعادل الدولار): أقل من ~$170 → RTX 3060 12 GB مستعملة على Mercari. ~$170–285 → RTX 3060 12 GB جديدة في Tsukumo أو Dospara. ~$345–440 → RTX 4060 Ti 16 GB (مستعملة) أو RX 7800 XT (جديدة). نحو $630 → RTX 5060 Ti 16 GB جديدة. من $820 فأكثر → RTX 3090 مستعملة (بشرط إمكانية فحصها وتوفر غرفة مخصصة وتهوية جيدة).',
          'ملاحظة حول الكهرباء في اليابان: معدل ¥31/كيلوواط ساعة (2026). بـ8 ساعات استدلال يومياً: RTX 3060 12 GB (170 واط) تكلف ~¥1,265/شهر. RTX 4060 Ti 16 GB (165 واط) تكلف ~¥1,229/شهر. RTX 3090 24 GB (350 واط) تكلف ~¥2,604/شهر.',
        ],
        affiliateLinks: [
          {
            url: 'https://jp.mercari.com/search?keyword=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB (مستعمل)',
            productCategory: 'gpu',
            priceRange: '$140-170',
            label: 'البحث عن RTX 3060 12 GB مستعمل في Mercari (メルカリ)',
          },
          {
            url: 'https://auctions.yahoo.co.jp/search/search?p=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB (مستعمل)',
            productCategory: 'gpu',
            priceRange: '$140-180',
            label: 'البحث عن RTX 3060 12 GB في Yahoo Auctions (Yahoo!オークション)',
          },
          {
            url: 'https://www.janpara.co.jp/sale/search/?KEYWORDS=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB (مستعمل)',
            productCategory: 'gpu',
            priceRange: '$170-205',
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
            a: 'بالنسبة لمعظم الناس، يُعدّ RTX 3060 12 GB (~$285 جديداً، ~$170 مستعملاً) أفضل خيار من حيث القيمة — تتسع ذاكرتها البالغة 12 جيجابايت لنماذج 7B ونماذج 12B–14B الكثيفة بتكميم Q4، وتعمل CUDA دون إعداد إضافي. ولسياق أطول أو لنماذج تحتاج إلى ما يصل إلى 16 جيجابايت، ارتقِ إلى RTX 4060 Ti 16 GB (~$450). يوفّر RTX 3090 24 GB المستعمل (~$820–1,130) سعة 24 جيجابايت لنماذج فئة 30B، لكن البطاقة المستعملة قد يكون لها سجل تعدين من 2021–22، وهي تستهلك 350 واط — لذا ما لم تتمكن من فحص البطاقة، فإن RTX 5060 Ti 16 GB الجديد (~$630) أو RX 7800 XT المستعمل (~$345) هو الخيار الأأمن.',
          },
          {
            q: 'ما الفرق بين RTX 3060 12 GB وإصدار 8 جيجابايت؟',
            a: 'يمكن لإصدار 8 جيجابايت تشغيل معظم نماذج 7B بتكميم Q4_K_M دون مشكلة — يحتاج نموذج 7B بهذا التكميم إلى نحو 4-5 جيجابايت VRAM فقط، وهو ما يتسع ضمن 8 جيجابايت حتى مع عبء السياق المعتاد. يظهر الفرق الحقيقي في الفئات الأعلى: يوفر إصدار 12 جيجابايت هامشاً كافياً لنماذج 12B-14B، ونوافذ سياق أطول، وتكميم Q5_K_M أو Q8 الأعلى جودة عند 7B، وهي أمور تتعامل معها بطاقة 8 جيجابايت بأريحية أقل. للنماذج اللغوية الكبيرة المحلية، يُعد إصدار 12 جيجابايت الخيار الأكثر ثباتاً على المدى الطويل إذا سمحت الميزانية، لكن إصدار 8 جيجابايت ليس عديم الفائدة — فقط ينفد هامشه أبكر عند الانتقال إلى نماذج أكبر أو سياقات أطول.',
          },
          {
            q: 'هل يعمل Ollama مع معالجات رسومات AMD مثل RX 7800 XT؟',
            a: 'نعم. تُدرج [وثائق GPU الخاصة بـOllama](https://docs.ollama.com/gpu) بطاقة RX 7800 XT ضمن البطاقات المدعومة بـAMD ROCm على Linux وWindows؛ ويتطلب Windows تعريف AMD حديثًا يدعم ROCm. ويتفاوت الدعم في أدوات الذكاء الاصطناعي المحلي الأخرى، ومسار NVIDIA CUDA هو الأوسع دعمًا.',
          },
          {
            q: 'ما الذي يجب التحقق منه عند الشراء من Mercari (メルカリ)؟',
            a: 'تحقق من حالة الضمان (保証) في القائمة — يفضل أن يتبقى شهر على الأقل من ضمان الشركة المصنعة. اسأل البائع مباشرةً إذا كانت بطاقة الرسومات استُخدمت للتعدين (マイニング). تحقق من أن تقييم البائع أعلى من 95% واشترِ فقط من قوائم بصور واضحة متعددة للبطاقة الفعلية.',
          },
          {
            q: 'هل يمكن استخدام eGPU مع MacBook للاستدلال المحلي في اليابان؟',
            a: 'لا مع Ollama على MacBook بمعالج Apple Silicon. [تدعم Apple معالجات الرسومات الخارجية على أجهزة Mac بمعالج Intel فقط](https://support.apple.com/en-us/102363) ولا تذكر سوى بطاقات AMD Radeon، لذا لن تسرّع بطاقة RTX 3060 أو 4060 Ti داخل حاوية eGPU تشغيل Ollama أو llama.cpp على هذه الأجهزة. ويتيح تعريف TinyGPU من Tiny Corp الحوسبة على eGPU عبر tinygrad لا عبر Ollama. والترقية المفيدة على Apple Silicon هي زيادة الذاكرة الموحدة.',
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
      'RTX 3060 12 GB é a melhor GPU por custo-benefício no Japão (~R$1.450). A RTX 3090 usada (~R$4.180–5.790) pode ter sido usada em mineração; a RTX 5060 Ti 16 GB nova tem menos risco.',
    publishDate: '2026-05-27',
    dateModified: '2026-11-30',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-02-27',
    current_models_mentioned: [],
    current_hardware_mentioned: ['RTX 3060 12GB', 'RTX 4060 Ti 16GB', 'RX 7800 XT 16GB', 'RTX 3090 24GB'],
    educationalLevel: 'Intermediate',
    audience: 'Usuários no Japão comprando uma GPU para inferência local com LLMs',
    affiliateDisclosure: true,
    parentArticle: '/local-llms/best-budget-gpus-local-llm',
    siblingBites: ['best-ollama-models-rtx-3060-12gb', 'best-egpu-ollama-macbook'],
    is_living_page: false,
    readTime: '5 min de leitura',
    leadAnswerBlock:
      'No Japão, a RTX 3060 12 GB oferece o melhor custo-benefício (nova ~R$1.450, usada ~R$870). 12 GB de VRAM comportam modelos 7B e modelos densos de 12B a 14B em Q4; o [placar CUDA do llama.cpp](https://github.com/ggml-org/llama.cpp/discussions/15013), com envios da comunidade, registra 75,6 tok/s no Llama 2 7B Q4_0 para esta placa. Ela é vendida na Tsukumo e Dospara em Akihabara. Uma RTX 3090 24 GB usada custa agora ~R$4.180–5.790 — mas a série 30 estava à venda no boom de mineração de 2021–22 e uma placa usada pode ter sido usada para minerar; então, por custo-benefício, uma RTX 5060 Ti 16 GB nova (~R$3.220) ou uma RX 7800 XT usada (~R$1.740) é a escolha mais segura. (Preços em reais convertidos; importar ao Brasil ainda soma frete e impostos.)',
    toc: [
      { label: 'GPUs por faixa de preço no Japão', anchor: '#gpus-by-price' },
      { label: 'Guia de compra no Japão', anchor: '#buying-guide' },
      { label: 'FAQ', anchor: '#faq' },
    ],
    intro:
      'Os preços de GPUs no Japão incluem 10% de imposto de consumo e mudam com frequência. As placas usadas do Mercari, Yahoo Auctions ou Janpara costumam custar menos que as novas. Este guia mapeia as quatro GPUs que valem a pena comprar no Japão com seus preços reais de rua de agosto de 2026 — novas na Tsukumo, Dospara e Yodobashi, e usadas online.',
    quickAnswerTop: {
      en: {
        question: 'What is the best value GPU for local LLMs in Japan?',
        answer: 'RTX 3060 12GB at ~¥45,000 new (August 2026).',
        bullets: ['RTX 3060 12GB: ¥45,000 new / ¥27,000 used', 'RTX 4060 Ti 16GB: ¥72,000 new'],
        updatedDate: '2026-05',
      },
      de: {
        question: 'Beste GPU für LLMs Japan?',
        answer: 'RTX 3060 12 GB — bestes Preis-Leistungs-Verhältnis.',
        bullets: ['RTX 3060: ¥45.000 neu / ¥27.000 gebraucht'],
        updatedDate: '2026-05',
      },
      fr: {
        question: 'Meilleure GPU LLM Japon ?',
        answer: 'RTX 3060 12 Go — meilleur rapport qualité-prix.',
        bullets: ['RTX 3060: ¥45 000 neuve / ¥27 000 occasion'],
        updatedDate: '2026-05',
      },
      ja: {
        question: '日本でコスパ最強のLLM用GPUは？',
        answer: 'RTX 3060 12 GB（新品~¥45,000）がコスパ最強。',
        bullets: ['RTX 3060: 新品¥45,000/中古¥27,000'],
        updatedDate: '2026-05',
      },
      zh: {
        question: '日本LLM最佳性价比显卡？',
        answer: 'RTX 3060 12 GB（新品约¥45,000）性价比最高。',
        bullets: ['RTX 3060: 新品¥45,000/二手¥27,000'],
        updatedDate: '2026-05',
      },
      es: {
        question: '¿Cuál es la mejor GPU por precio para LLMs locales en Japón?',
        answer:
          'La RTX 3060 12 GB (~R$1.450 nueva) es la mejor GPU por custo-benefício no Japón.',
        bullets: [
          'RTX 3060 12 GB: ~R$1.450 nueva / ~R$870 usada — melhor valor para modelos 7B.',
          'RTX 3090 24 GB usada ~R$4.180–5.790 — possível histórico de mineração; RTX 5060 Ti 16 GB nova é mais segura.',
        ],
        updatedDate: '2026-07',
      },
      pt: {
        question: 'Qual é a melhor GPU por custo-benefício para LLMs locais no Japão?',
        answer:
          'A preços de agosto de 2026, a RTX 3060 12 GB a ~R$1.450 nova (~R$870 usada) é a melhor GPU por custo-benefício no Japão. 12 GB de VRAM comportam modelos 7B e modelos densos de 12B a 14B em Q4, e o CUDA funciona sem configuração adicional.',
        bullets: [
          'RTX 3060 12 GB: ~R$1.450 nova / ~R$870 usada — melhor valor para modelos de 7B a 14B.',
          'RTX 4060 Ti 16 GB: ~R$2.320 nova / ~R$1.770 usada — 16 GB para mais contexto e modelos maiores.',
          'RTX 3090 24 GB usada ~R$4.180–5.790 — possível histórico de mineração; 350W, evitar em apartamentos japoneses (~¥2.604/mês) a menos que possa inspecioná-la.',
          'Escolha mais segura por custo-benefício: RTX 5060 Ti 16 GB nova (~R$3.220) ou RX 7800 XT usada (~R$1.740) — menor risco de uso em mineração.',
        ],
        updatedDate: '2026-07',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Melhor valor: RTX 3060 12 GB a ~R$1.450 nova / ~R$870 usada (agosto de 2026) — modelos 7B e modelos densos de 12B a 14B em Q4',
          'Médio alcance: RTX 4060 Ti 16 GB a ~R$2.320 nova — 16 GB para mais contexto e modelos que não cabem em 12 GB',
          'Alternativa AMD: RX 7800 XT 16 GB a ~R$2.250 — 16 GB de VRAM, AMD ROCm no Linux e no Windows',
          'Cuidado: RTX 3090 24 GB usada (~R$4.180–5.790) com possível histórico de mineração; a RTX 5060 Ti 16 GB nova (~R$3.220) é mais segura',
          'Usados: Mercari (メルカリ), Yahoo Auctions (Yahoo!オークション), Janpara (じゃんぱら) em Akihabara',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'A RTX 3060 12 GB a ~R$1.450 nova é a GPU com melhor custo-benefício para LLMs locais no Japão em agosto de 2026.',
          },
          {
            type: 'plain-terms',
            text: 'A RTX 3060 12 GB comporta modelos 7B e modelos densos de 12B a 14B em Q4 e está disponível na Tsukumo e Dospara em Akihabara, ou usada no Mercari por cerca de R$870 (agosto de 2026).',
          },
        ],
      },
      body1: {
        id: 'gpus-by-price',
        title: 'GPUs por faixa de preço no Japão',
        content: [
          '<strong>Os preços de GPUs no Japão incluem 10% de imposto de consumo e mudam com frequência. As placas abaixo cobrem qualquer orçamento realista para inferência LLM local, de ~R$870 usada (RTX 3060 12 GB) a ~R$4.180–5.790 usada (RTX 3090 24 GB). Preços em reais de placas compradas em lojas japonesas (Tsukumo, Dospara).</strong>',
          'A tabela abaixo usa preços de rua de agosto de 2026 da Tsukumo, Dospara e Yodobashi para placas novas, e pontos médios do Mercari/Yahoo Auctions para usadas, em equivalente em reais. Os preços flutuam — verifique antes de comprar. Os preços mudaram desde agosto: em 26 de dezembro de 2026, o [gpuprix](https://gpuprix.com/ja/japan/gpus/geforce-rtx-3060-12gb) listava a RTX 3060 12 GB nova mais barata do Japão por ¥69.800 (cerca de R$2.250).',
        ],
        columns: ['GPU + VRAM', 'Preço nova / usada (R$)', 'Melhor para'],
        rows: [
          {
            'GPU + VRAM': 'RTX 3060 12 GB',
            'Preço nova / usada (R$)': '~R$1.450 / ~R$870',
            'Melhor para': 'Modelos 7B a 14B, melhor valor de entrada',
          },
          {
            'GPU + VRAM': 'RTX 4060 Ti 16 GB',
            'Preço nova / usada (R$)': '~R$2.320 / ~R$1.770',
            'Melhor para': '16 GB: mais contexto e modelos maiores',
          },
          {
            'GPU + VRAM': 'RX 7800 XT 16 GB',
            'Preço nova / usada (R$)': '~R$2.250 / ~R$1.770',
            'Melhor para': 'AMD ROCm no Linux e no Windows',
          },
          {
            'GPU + VRAM': 'RTX 5060 Ti 16 GB',
            'Preço nova / usada (R$)': '~R$3.220 / —',
            'Melhor para': '16 GB mais nova, garantia, sem risco de mineração',
          },
          {
            'GPU + VRAM': 'RTX 3090 24 GB',
            'Preço nova / usada (R$)': '— / ~R$4.180–5.790',
            'Melhor para': 'Modelos 30B+ (CUIDADO: verifique o histórico de mineração; 350W, quente demais para apartamentos)',
          },
        ],
        callouts: [
          {
            type: 'verdict',
            text: 'RTX 3060 12 GB — Ideal para: primeira build com GPU, modelos de 7B a 14B, compradores com orçamento reduzido. Evite se: precisar de modelos acima de 14B.',
          },
          {
            type: 'verdict',
            text: 'RTX 4060 Ti 16 GB — Ideal para: mais contexto e modelos acima de 14B que caibam em 16 GB. Evite se: o orçamento for apertado e 14B for suficiente.',
          },
          {
            type: 'verdict',
            text: 'RX 7800 XT 16 GB — Ideal para: fãs de AMD, ROCm no Linux ou no Windows. Evite se: preferir o ecossistema CUDA.',
          },
          {
            type: 'verdict',
            text: 'RTX 5060 Ti 16 GB — Ideal para: quem quer uma placa nova com garantia e mais de 12 GB, sem o risco do mercado usado de uma RTX 3090 da era da mineração. Evite se: a RTX 3060 12 GB já cobre seus tamanhos de modelo e você quer economizar.',
          },
          {
            type: 'warning',
            text: 'RTX 3090 24 GB — usada ~R$4.180–5.790 em agosto de 2026, mas a série 30 (3080/3090) estava à venda durante o boom de mineração de 2021–22, então uma placa usada pode ter sido usada para minerar. Também consome 350W (~¥2.604/mês a ¥31/kWh no Japão). Compre somente se puder inspecionar a placa e tiver um quarto dedicado e bem ventilado — caso contrário, uma RTX 5060 Ti 16 GB nova (~R$3.220) é a opção mais segura.',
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
            priceRange: '~R$870-1.450',
            label: 'Ver preço da RTX 3060 12 GB na Amazon.co.jp',
          },
          {
            url: 'https://www.tsukumo.co.jp/search/?keyword=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB',
            productCategory: 'gpu',
            priceRange: '~R$1.450',
            label: 'Ver preço da RTX 3060 12 GB na Tsukumo (ツクモ)',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=RTX+4060+Ti+16GB',
            productName: 'NVIDIA RTX 4060 Ti 16 GB',
            productCategory: 'gpu',
            priceRange: '~R$1.770-2.320',
            label: 'Ver preço da RTX 4060 Ti 16 GB na Amazon.co.jp',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=RX+7800+XT',
            productName: 'AMD RX 7800 XT 16 GB',
            productCategory: 'gpu',
            priceRange: '~R$1.770-2.250',
            label: 'Ver preço da RX 7800 XT na Amazon.co.jp',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=RTX+5060+Ti+16GB',
            productName: 'NVIDIA RTX 5060 Ti 16 GB',
            productCategory: 'gpu',
            priceRange: '~R$3.220',
            label: 'Ver preço da RTX 5060 Ti 16 GB na Amazon.co.jp',
          },
        ],
      },
      body2: {
        id: 'buying-guide',
        title: 'Guia de compra no Japão',
        content: [
          '<strong>O Japão oferece dois canais de compra confiáveis para GPUs: novo em varejistas autorizados (Amazon.co.jp, Tsukumo, Dospara, Yodobashi Camera) e usado no Mercari, Yahoo Auctions ou Janpara em Akihabara.</strong> Para compradores de primeira vez, Akihabara tem uma vantagem decisiva: você pode inspecionar a placa pessoalmente e sair no mesmo dia.',
          'Varejistas de GPUs novas no Japão (preços de agosto de 2026): Amazon.co.jp entrega em todo o país com Prime no dia seguinte. Tsukumo (ツクモ) em 1-chome, Akihabara tem o estoque mais amplo e equipe experiente para builds LLM. Dospara (ドスパラ) Akihabara é forte em placas NVIDIA. Yodobashi Camera (ヨドバシカメラ) Multi Akiba cobre todas as marcas principais com pontos Yodobashi.',
          'Fontes de usados: Mercari (メルカリ) e Yahoo! Auctions (Yahoo!オークション) oferecem a maior seleção e os menores preços. Janpara (じゃんぱら) em Akihabara é um especialista em usados de confiança com devoluções de 30 dias. Ao comprar no Mercari: verifique o status de garantia (保証) na listagem, pergunte ao vendedor se a GPU foi usada para mineração (マイニング) e evite listagens sem várias fotos claras da placa real.',
          'Matriz de decisão de orçamento (equivalente em reais): Abaixo de ~R$900 → RTX 3060 12 GB usada no Mercari. ~R$900–1.450 → RTX 3060 12 GB nova na Tsukumo ou Dospara. ~R$1.770–2.250 → RTX 4060 Ti 16 GB (usada) ou RX 7800 XT (nova). Cerca de R$3.220 → RTX 5060 Ti 16 GB nova. A partir de ~R$4.180 → RTX 3090 usada (somente se puder inspecioná-la e tiver um quarto dedicado e bem ventilado).',
          'Nota sobre eletricidade no Japão: média de ¥31/kWh (2026). A 8 horas de inferência diária: RTX 3060 12 GB (170W) custa ~¥1.265/mês. RTX 4060 Ti 16 GB (165W) custa ~¥1.229/mês. RTX 3090 24 GB (350W) custa ~¥2.604/mês.',
        ],
        affiliateLinks: [
          {
            url: 'https://jp.mercari.com/search?keyword=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB (usada)',
            productCategory: 'gpu',
            priceRange: '~R$710-870',
            label: 'Buscar RTX 3060 12 GB usada no Mercari (メルカリ)',
          },
          {
            url: 'https://auctions.yahoo.co.jp/search/search?p=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB (usada)',
            productCategory: 'gpu',
            priceRange: '~R$710-965',
            label: 'Buscar RTX 3060 12 GB usada no Yahoo Auctions (Yahoo!オークション)',
          },
          {
            url: 'https://www.janpara.co.jp/sale/search/?KEYWORDS=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB (usada)',
            productCategory: 'gpu',
            priceRange: '~R$870-965',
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
            a: 'Para a maioria das pessoas, a RTX 3060 12 GB (~R$1.450 nova, ~R$870 usada) é a melhor escolha por custo-benefício — 12 GB de VRAM comportam modelos 7B e modelos densos de 12B a 14B em Q4, e o CUDA funciona sem configuração adicional. Para mais contexto ou modelos que precisem de até 16 GB, suba para a RTX 4060 Ti 16 GB (~R$2.320). Uma RTX 3090 24 GB usada (~R$4.180–5.790) oferece 24 GB para modelos da classe 30B, mas uma usada pode ter histórico de mineração de 2021–22 e consome 350W — então, a menos que você possa inspecionar a placa, uma RTX 5060 Ti 16 GB nova (~R$3.220) ou uma RX 7800 XT usada (~R$1.740) é a opção mais segura. (Preços em reais convertidos; importar ao Brasil ainda soma frete e impostos.)',
          },
          {
            q: 'Qual é a diferença entre a RTX 3060 12 GB e a versão de 8 GB?',
            a: 'A versão de 8 GB consegue executar a maioria dos modelos 7B em quantização Q4_K_M sem problemas — um modelo 7B nessa quantização precisa de apenas cerca de 4-5 GB de VRAM, o que cabe em 8 GB mesmo com o overhead de contexto típico. A diferença real aparece mais acima: a versão de 12 GB tem margem suficiente para modelos 13B-14B, janelas de contexto mais longas e quantização Q5_K_M ou Q8 de maior qualidade em 7B, algo que a placa de 8 GB suporta com menos folga. Para LLMs locais, a versão de 12 GB é a compra mais duradoura se o orçamento permitir, mas a versão de 8 GB não é inutilizável — apenas fica sem margem mais cedo ao migrar para modelos maiores ou contextos mais longos.',
          },
          {
            q: 'O Ollama funciona com GPUs AMD como a RX 7800 XT?',
            a: 'Sim. A [documentação de GPU do Ollama](https://docs.ollama.com/gpu) lista a RX 7800 XT para AMD ROCm no Linux e no Windows; no Windows é preciso um driver AMD recente compatível com ROCm. O suporte em outras ferramentas de IA local varia, e o NVIDIA CUDA é o caminho com suporte mais amplo, então para a configuração mais simples a RTX 3060 12 GB ou a RTX 4060 Ti 16 GB são escolhas mais fáceis.',
          },
          {
            q: 'O que devo verificar ao comprar no Mercari (メルカリ)?',
            a: 'Verifique o status de garantia (保証) na listagem — idealmente com pelo menos um mês de garantia do fabricante restante. Pergunte diretamente ao vendedor se a GPU foi usada para mineração (マイニング). Verifique se a avaliação do vendedor está acima de 95% e compre apenas de listagens com várias fotos claras da placa real.',
          },
          {
            q: 'Dá para usar uma eGPU com um MacBook para inferência local no Japão?',
            a: 'Com o Ollama em um MacBook com Apple Silicon, não. [A Apple só oferece suporte a GPUs externas em Macs com Intel](https://support.apple.com/en-us/102363) e lista apenas placas AMD Radeon, então uma RTX 3060 ou 4060 Ti em um gabinete eGPU não acelera o Ollama nem o llama.cpp nesses Macs. O driver TinyGPU da Tiny Corp permite computação em eGPU via tinygrad, não via Ollama. No Apple Silicon, a melhoria útil é mais memória unificada.',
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
      'RTX 3060 12 GB는 일본 로컬 LLM 가성비 최고 GPU(~$285)입니다. 중고 RTX 3090은 ~$820–1,130이지만 채굴 이력이 있을 수 있으며, 신품 RTX 5060 Ti 16 GB가 위험이 더 낮습니다.',
    publishDate: '2026-05-27',
    dateModified: '2026-11-30',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-02-27',
    current_models_mentioned: [],
    current_hardware_mentioned: ['RTX 3060 12GB', 'RTX 4060 Ti 16GB', 'RX 7800 XT 16GB', 'RTX 3090 24GB'],
    educationalLevel: 'Intermediate',
    audience: '로컬 LLM 추론을 위해 GPU를 구매하는 일본 거주 사용자',
    affiliateDisclosure: true,
    parentArticle: '/local-llms/best-budget-gpus-local-llm',
    siblingBites: ['best-ollama-models-rtx-3060-12gb', 'best-egpu-ollama-macbook'],
    is_living_page: false,
    readTime: '5분 분량',
    leadAnswerBlock:
      '일본에서 RTX 3060 12 GB는 최고의 가격 대비 성능을 제공합니다 (신품 ~$285, 중고 ~$170). 12 GB VRAM에는 7B 모델과 Q4의 조밀한 12B–14B 모델이 들어갑니다. 커뮤니티가 제출한 [llama.cpp CUDA 스코어보드](https://github.com/ggml-org/llama.cpp/discussions/15013)에는 이 카드의 Llama 2 7B Q4_0 속도가 75.6 tok/s로 나와 있습니다. 아키하바라의 Tsukumo 및 Dospara에서 구입할 수 있습니다. 중고 RTX 3090 24 GB는 현재 ~$820–1,130이지만, 30 시리즈는 2021–22년 채굴 붐 당시 판매 중이었으므로 중고 카드는 채굴에 사용되었을 수 있습니다. 따라서 가성비 측면에서는 신품 RTX 5060 Ti 16 GB(~$630) 또는 중고 RX 7800 XT(~$345)가 더 안전한 선택입니다.',
    toc: [
      { label: '일본의 가격대별 GPU', anchor: '#gpus-by-price' },
      { label: '일본 구매 가이드', anchor: '#buying-guide' },
      { label: '자주 묻는 질문', anchor: '#faq' },
    ],
    intro:
      '일본의 GPU 가격에는 10% 소비세가 포함되며 자주 바뀝니다. Mercari, Yahoo Auctions, Janpara의 중고 카드는 대체로 신품보다 저렴합니다. 이 가이드는 2026년 8월 기준 실제 일본 거리 가격으로 구매할 가치 있는 GPU 4종을 정리합니다.',
    quickAnswerTop: {
      ko: {
        question: '일본에서 로컬 LLM용 가성비 최고의 GPU는 무엇입니까?',
        answer:
          '2026년 8월 가격 기준으로 RTX 3060 12 GB(신품 ~$285, 중고 ~$170)는 일본에서 가성비 최고의 GPU입니다. 12 GB VRAM에는 7B 모델과 Q4의 조밀한 12B–14B 모델이 들어가며, CUDA는 추가 설정 없이 작동합니다.',
        bullets: [
          'RTX 3060 12 GB: 신품 ~$285 / 중고 ~$170 — 7B~14B 모델 최고 가성비',
          'RTX 4060 Ti 16 GB: 신품 ~$450 / 중고 ~$345 — 더 긴 컨텍스트와 더 큰 모델을 위한 16 GB',
          'RTX 3090 24 GB 중고 ~$820–1,130 — 채굴 이력 가능성; 350W로 일본 원룸에서는 비추천(전기료 ~¥2,604/월), 직접 검수 가능한 경우에만',
          '더 안전한 가성비 선택: 신품 RTX 5060 Ti 16 GB(~$630) 또는 중고 RX 7800 XT(~$345) — 채굴 이력 위험 감소',
        ],
        updatedDate: '2026-07',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '최고 가성비: RTX 3060 12 GB 신품 ~$285 / 중고 ~$170 (2026년 8월) — 7B 모델과 Q4의 조밀한 12B–14B 모델 실행',
          '중급형: RTX 4060 Ti 16 GB 신품 ~$450 — 12 GB에 안 들어가는 긴 컨텍스트와 큰 모델을 위한 16 GB',
          'AMD 대안: RX 7800 XT 16 GB ~$440 — 16 GB VRAM, Linux와 Windows에서 AMD ROCm 지원',
          '주의: 중고 RTX 3090 24 GB(~$820–1,130)는 채굴 이력이 있을 수 있음; 신품 RTX 5060 Ti 16 GB(~$630)가 더 안전',
          '중고 구입처: Mercari (メルカリ), Yahoo Auctions (Yahoo!オークション), Janpara (じゃんぱら) — 아키하바라',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'RTX 3060 12 GB (신품 ~$285)는 2026년 8월 기준 일본에서 로컬 LLM용 가격 대비 성능이 가장 뛰어난 GPU입니다.',
          },
          {
            type: 'plain-terms',
            text: 'RTX 3060 12 GB에는 7B 모델과 Q4의 조밀한 12B–14B 모델이 들어갑니다. 아키하바라의 Tsukumo·Dospara에서 판매하며, Mercari에서는 중고를 약 $170에 구입할 수 있습니다(2026년 8월 가격).',
          },
        ],
      },
      body1: {
        id: 'gpus-by-price',
        title: '일본의 가격대별 GPU',
        content: [
          '<strong>일본의 GPU 가격에는 10% 소비세가 포함되며 자주 바뀝니다. 다음 카드들은 중고 ~$170(RTX 3060 12 GB)부터 중고 ~$820–1,130(RTX 3090 24 GB)까지 로컬 LLM 추론을 위한 현실적인 모든 예산을 커버합니다. 가격은 일본 매장(Tsukumo, Dospara)에서 구입 시 기준의 달러 환산가입니다.</strong>',
          '다음 표는 신품 기준으로 Tsukumo, Dospara, Yodobashi의 2026년 8월 거리 가격을, 중고 기준으로 Mercari/Yahoo Auctions 중간값을 달러 환산으로 사용합니다. 가격은 변동될 수 있으니 구매 전 반드시 확인하십시오. 8월 이후 가격이 바뀌었습니다. 2026년 12월 26일 [gpuprix](https://gpuprix.com/ja/japan/gpus/geforce-rtx-3060-12gb)에 게시된 일본 내 최저가 신품 RTX 3060 12GB는 ¥69,800(약 $440)였습니다.',
        ],
        columns: ['GPU + VRAM', '신품 / 중고 가격 (USD)', '추천 용도'],
        rows: [
          {
            'GPU + VRAM': 'RTX 3060 12 GB',
            '신품 / 중고 가격 (USD)': '~$285 / ~$170',
            '추천 용도': '7B~14B 모델, 입문용 최고 가성비',
          },
          {
            'GPU + VRAM': 'RTX 4060 Ti 16 GB',
            '신품 / 중고 가격 (USD)': '~$450 / ~$345',
            '추천 용도': '16 GB: 더 긴 컨텍스트와 큰 모델',
          },
          {
            'GPU + VRAM': 'RX 7800 XT 16 GB',
            '신품 / 중고 가격 (USD)': '~$440 / ~$345',
            '추천 용도': 'AMD ROCm — Linux와 Windows',
          },
          {
            'GPU + VRAM': 'RTX 5060 Ti 16 GB',
            '신품 / 중고 가격 (USD)': '~$630 / —',
            '추천 용도': '최신 16GB, 보증, 채굴 이력 위험 없음',
          },
          {
            'GPU + VRAM': 'RTX 3090 24 GB',
            '신품 / 중고 가격 (USD)': '— / ~$820–1,130',
            '추천 용도': '30B+ 모델 (주의: 채굴 이력 확인; 350W, 원룸에서 발열 과다)',
          },
        ],
        callouts: [
          {
            type: 'verdict',
            text: 'RTX 3060 12 GB — 추천 대상: 첫 GPU 빌드, 7B~14B 모델, 예산이 빠듯한 경우. 비추천: 14B보다 큰 모델이 필요한 경우.',
          },
          {
            type: 'verdict',
            text: 'RTX 4060 Ti 16 GB — 추천 대상: 더 긴 컨텍스트와 16 GB에 들어가는 14B 초과 모델. 비추천: 예산이 부족하고 14B로 충분한 경우.',
          },
          {
            type: 'verdict',
            text: 'RX 7800 XT 16 GB — 추천 대상: AMD 선호, Linux 또는 Windows에서 ROCm 사용자. 비추천: CUDA 생태계를 선호하는 경우.',
          },
          {
            type: 'verdict',
            text: 'RTX 5060 Ti 16 GB — 추천 대상: 채굴 시대 RTX 3090의 중고 리스크 없이, 보증이 있는 신품으로 12 GB 이상을 원하는 구매자. 비추천: RTX 3060 12 GB로 필요한 모델 크기가 충분하고 비용을 아끼고 싶은 경우.',
          },
          {
            type: 'warning',
            text: 'RTX 3090 24 GB — 2026년 8월 기준 중고 ~$820–1,130이지만, 30 시리즈(3080/3090)는 2021–22년 채굴 붐 당시 판매 중이었으므로 중고 카드는 채굴에 사용되었을 수 있습니다. 또한 350W(¥31/kWh 기준 월 ~¥2,604 전기료)를 소비합니다. 카드를 직접 검수할 수 있고 전용 환기 공간이 있는 경우에만 구입하십시오 — 그렇지 않다면 신품 RTX 5060 Ti 16 GB(~$630)가 더 안전한 가성비 선택입니다.',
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
            priceRange: '$170-285',
            label: 'Amazon.co.jp에서 RTX 3060 12 GB 가격 확인',
          },
          {
            url: 'https://www.tsukumo.co.jp/search/?keyword=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB',
            productCategory: 'gpu',
            priceRange: '$285',
            label: 'Tsukumo (ツクモ)에서 RTX 3060 12 GB 가격 확인',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=RTX+4060+Ti+16GB',
            productName: 'NVIDIA RTX 4060 Ti 16 GB',
            productCategory: 'gpu',
            priceRange: '$345-630',
            label: 'Amazon.co.jp에서 RTX 4060 Ti 16 GB 가격 확인',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=RX+7800+XT',
            productName: 'AMD RX 7800 XT 16 GB',
            productCategory: 'gpu',
            priceRange: '$345-440',
            label: 'Amazon.co.jp에서 RX 7800 XT 가격 확인',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=RTX+5060+Ti+16GB',
            productName: 'NVIDIA RTX 5060 Ti 16 GB',
            productCategory: 'gpu',
            priceRange: '$630',
            label: 'Amazon.co.jp에서 RTX 5060 Ti 16 GB 가격 확인',
          },
        ],
      },
      body2: {
        id: 'buying-guide',
        title: '일본 구매 가이드',
        content: [
          '<strong>일본에서는 GPU를 구입할 수 있는 두 가지 신뢰할 수 있는 채널이 있습니다: 공인 판매점(Amazon.co.jp, Tsukumo, Dospara, Yodobashi Camera)에서 신품 구입, 그리고 Mercari·Yahoo Auctions 또는 아키하바라의 Janpara에서 중고 구입입니다.</strong> 처음 구매하는 분께는 아키하바라가 결정적인 장점이 있습니다. 직접 카드를 확인하고 당일 가져갈 수 있습니다.',
          '일본의 신품 GPU 판매점 (2026년 8월 가격 기준): Amazon.co.jp는 전국 당일 배송이 가능합니다. Tsukumo (ツクモ) 아키하바라 1초메는 가장 넓은 재고를 보유합니다. Dospara (ドスパラ) 아키하바라는 NVIDIA 카드를 강점으로 합니다. Yodobashi Camera (ヨドバシカメラ) Multi Akiba는 모든 주요 브랜드를 취급합니다.',
          '중고 구입처: Mercari (メルカリ)와 Yahoo! Auctions (Yahoo!オークション)에서 가장 다양한 선택지와 최저가를 찾을 수 있습니다. 아키하바라의 Janpara (じゃんぱら)는 30일 반품이 가능한 신뢰할 수 있는 중고 전문점입니다. Mercari 구입 시: 보증 상태(保証)를 확인하고, 판매자에게 GPU가 채굴(マイニング)에 사용된 적 있는지 직접 문의하며, 실제 카드의 선명한 사진이 여러 장 있는 매물만 구입하십시오.',
          '예산별 의사결정 매트릭스(달러 환산): ~$170 미만 → Mercari의 RTX 3060 12 GB 중고. ~$170-285 → Tsukumo 또는 Dospara의 RTX 3060 12 GB 신품. ~$345-440 → RTX 4060 Ti 16 GB (중고) 또는 RX 7800 XT (신품). 약 $630 → RTX 5060 Ti 16 GB 신품. $820 이상 → RTX 3090 중고(직접 검수 가능하며 전용 공간과 충분한 환기가 있는 경우에만).',
          '일본 전기 요금 참고: 2026년 기준 평균 ¥31/kWh입니다. 하루 8시간 사용 시: RTX 3060 12 GB (170W)는 월 ~¥1,265. RTX 4060 Ti 16 GB (165W)는 월 ~¥1,229. RTX 3090 24 GB (350W)는 월 ~¥2,604입니다.',
        ],
        affiliateLinks: [
          {
            url: 'https://jp.mercari.com/search?keyword=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB (중고)',
            productCategory: 'gpu',
            priceRange: '$140-170',
            label: 'Mercari (メルカリ)에서 RTX 3060 12 GB 중고 검색',
          },
          {
            url: 'https://auctions.yahoo.co.jp/search/search?p=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB (중고)',
            productCategory: 'gpu',
            priceRange: '$140-180',
            label: 'Yahoo Auctions (Yahoo!オークション)에서 RTX 3060 12 GB 검색',
          },
          {
            url: 'https://www.janpara.co.jp/sale/search/?KEYWORDS=RTX+3060+12GB',
            productName: 'NVIDIA RTX 3060 12 GB (중고)',
            productCategory: 'gpu',
            priceRange: '$170-205',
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
            a: '대부분의 사용자에게는 RTX 3060 12 GB(신품 ~$285, 중고 ~$170)가 가성비 최고입니다 — 12 GB VRAM에는 7B 모델과 Q4의 조밀한 12B–14B 모델이 들어가며, CUDA는 추가 설정 없이 작동합니다. 더 긴 컨텍스트나 16 GB까지 필요한 모델에는 RTX 4060 Ti 16 GB(~$450)로 업그레이드하십시오. 중고 RTX 3090 24 GB(~$820–1,130)는 30B급 모델용 24 GB를 제공하지만, 중고 카드는 2021–22년 채굴 이력이 있을 수 있으며 350W를 소비합니다 — 따라서 카드를 직접 검수할 수 없다면 신품 RTX 5060 Ti 16 GB(~$630) 또는 중고 RX 7800 XT(~$345)가 더 안전한 선택입니다.',
          },
          {
            q: 'RTX 3060 12 GB와 8 GB 버전의 차이점은 무엇입니까?',
            a: '8 GB 버전도 Q4_K_M 양자화에서 대부분의 7B 모델을 문제없이 실행할 수 있습니다. 이 양자화에서 7B 모델에 필요한 VRAM은 약 4-5 GB로, 일반적인 컨텍스트 오버헤드를 더해도 8 GB 안에 들어갑니다. 실제 차이는 그보다 위에서 나타납니다. 12 GB 버전은 12B-14B 모델, 더 긴 컨텍스트 윈도, 7B에서의 고품질 Q5_K_M 또는 Q8 양자화까지 여유롭게 처리할 수 있는 반면, 8 GB 카드는 이 부분에서 여유가 덜합니다. 예산이 허락한다면 로컬 LLM용으로는 12 GB 버전이 더 미래 지향적인 선택이지만, 8 GB 버전이 쓸모없는 것은 아닙니다 — 더 큰 모델이나 더 긴 컨텍스트로 넘어갈 때 여유가 조금 더 일찍 바닥날 뿐입니다.',
          },
          {
            q: 'Ollama는 RX 7800 XT와 같은 AMD GPU에서 작동합니까?',
            a: '예. [Ollama GPU 문서](https://docs.ollama.com/gpu)에는 RX 7800 XT가 Linux와 Windows 모두에서 AMD ROCm 지원 GPU로 올라 있습니다. Windows에서는 ROCm을 지원하는 최신 AMD 드라이버가 필요합니다. 다른 로컬 AI 도구의 지원 수준은 제각각이며, NVIDIA CUDA가 더 폭넓게 지원됩니다.',
          },
          {
            q: 'Mercari (メルカリ)에서 구입할 때 무엇을 확인해야 합니까?',
            a: '매물에서 보증 상태(保証)를 확인하십시오. 이상적으로는 제조사 보증이 최소 1개월 이상 남아 있어야 합니다. 판매자에게 GPU가 채굴(マイニング)에 사용된 적 있는지 직접 문의하십시오. 판매자 평점이 95% 이상인지 확인하고, 실제 카드의 선명한 사진이 여러 장 있는 매물에서만 구입하십시오.',
          },
          {
            q: '일본에서 MacBook에 eGPU를 연결하여 로컬 추론을 사용할 수 있습니까?',
            a: 'Apple Silicon MacBook의 Ollama에서는 사용할 수 없습니다. [Apple은 Intel Mac에서만 외장 GPU를 지원하며](https://support.apple.com/en-us/102363) AMD Radeon 카드만 안내하므로, eGPU 인클로저의 RTX 3060이나 4060 Ti로는 해당 Mac에서 Ollama나 llama.cpp가 빨라지지 않습니다. Tiny Corp의 TinyGPU 드라이버는 tinygrad를 통한 eGPU 연산을 지원하지만 Ollama에는 적용되지 않습니다. Apple Silicon에서는 통합 메모리를 늘리는 것이 유효한 업그레이드입니다.',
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
