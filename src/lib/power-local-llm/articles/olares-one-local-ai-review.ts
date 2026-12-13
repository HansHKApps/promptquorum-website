// Slug: olares-one-local-ai-review
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "freshness_tier": "semi_annual",
    "publishDate": "2026-10-31",
    "dateModified": "2026-12-13",
    "next_refresh_due": "2027-04-30",
    "current_hardware_mentioned": [
      "Olares One",
      "Intel Core Ultra 9 275HX",
      "NVIDIA GeForce RTX 5090 Mobile"
    ],
    designSkin: 'hub',
    "theme": "Decision & Comparison",
    "heroImage": "/images/olares-one-local-ai-review-hero-en.webp",
    affiliateDisclosure: true,
    affiliatePage: true,
    "title": "Olares One Review: Compact RTX 5090 Mobile AI Desktop for Local LLMs",
    "seoTitle": "Olares One Review: RTX 5090 Mobile AI Box, $4,999",
    "intro": "Its regular price is $4,999; Olares set a holiday price of $4,699 until 2027-01-04. This page collects the manufacturer-published specifications, the figures Olares sent us by email — labelled as vendor claims and checked against Olares' own product page — and a PromptQuorum reading of what the box can and cannot do. PromptQuorum has not tested a unit, has no affiliate agreement with Olares and earns nothing from this page.",
    "metaDescription": "Olares One review: RTX 5090 Mobile 24 GB, 96 GB DDR5, $4,999 ($4,699 until 2027-01-04). Specs, vendor claims, benchmarks and no affiliate links.",
    "twitterDescription": "Olares One: RTX 5090 Mobile (24 GB), Core Ultra 9 275HX, 96 GB DDR5, $4,999 ($4,699 until 2027-01-04). Specs, vendor benchmarks and an independent, non-affiliate verdict.",
    "readTime": "8 min read",
    "educationalLevel": "Intermediate",
    "audience": "Buyers weighing a compact, ready-made local-AI desktop for 30B-class and partially offloaded 70B models",
    "primaryTerm": "Olares One review",
    "targetKeywords": [
      "olares one review",
      "olares one price",
      "olares one rtx 5090 mobile",
      "olares one llama 70b",
      "olares os local ai"
    ],
    "leadAnswerBlock": "**The Olares One is a compact AI desktop with an RTX 5090 Mobile (24 GB GDDR7), 96 GB DDR5 and a 2 TB SSD; the official Olares page gives a regular price of $4,999, with a holiday price of $4,699 until 2027-01-04.** PromptQuorum's reading of the published specs: mid-size models (about 30B-class at 4-bit) fit in VRAM, while 70B models run only with partial offload to system RAM. Olares emailed us faster 70B figures and a lower noise number; neither appears on its product page, so we show them as unverified vendor claims. This is not an affiliate page — PromptQuorum has no agreement with Olares and earns no commission. → [Olares One product page](https://www.olares.com/one)",
    "quickAnswerTop": {
      "en": {
        "question": "Is the Olares One a good local-AI desktop?",
        "answer": "It is a strong, ready-made box if you want 24 GB of fast GDDR7 VRAM in a small quiet chassis and prefer a packaged OS over assembling a PC. For 70B models, the 24 GB of VRAM is the limit: part of the model sits in system RAM, so speed drops sharply. Olares publishes benchmarks for several models, but none for a 70B model.",
        "bullets": [
          "GPU: NVIDIA RTX 5090 Mobile, 24 GB GDDR7, 175 W maximum TGP (Olares)",
          "CPU and RAM: Intel Core Ultra 9 275HX, 96 GB (2×48 GB) DDR5-5600, upgradable to 128 GB (Olares)",
          "Storage and ports: 2 TB NVMe, second SSD slot, Thunderbolt 5, 2.5 GbE, Wi-Fi 7, HDMI 2.1",
          "Price on olares.com/one: regular price $4,999; holiday price $4,699 until 2027-01-04",
          "PromptQuorum has no affiliate agreement with Olares and earns nothing from this page"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Buy If / Skip If",
        "anchor": "buy-skip-if"
      },
      {
        "label": "TL;DR",
        "anchor": "tldr"
      },
      {
        "label": "Verdict",
        "anchor": "verdict"
      },
      {
        "label": "No Affiliate, No Commission",
        "anchor": "no-affiliate"
      },
      {
        "label": "Specifications",
        "anchor": "specs"
      },
      {
        "label": "Vendor Claims Checked",
        "anchor": "vendor-claims"
      },
      {
        "label": "Olares Benchmarks",
        "anchor": "benchmarks"
      },
      {
        "label": "Third-Party Reports",
        "anchor": "reports"
      },
      {
        "label": "Where to Buy & Current Price",
        "anchor": "where-to-buy"
      },
      {
        "label": "Alternatives",
        "anchor": "alternatives"
      },
      {
        "label": "How We Evaluate",
        "anchor": "methodology"
      },
      {
        "label": "FAQ",
        "anchor": "faq"
      }
    ],
    "snippetBlocks": [
      {
        "type": "one-sentence",
        "content": "The Olares One is a compact desktop AI computer with an RTX 5090 Mobile (24 GB GDDR7), 96 GB DDR5 and Olares OS, with a regular price of $4,999 ($4,699 in the holiday sale until 2027-01-04)."
      },
      {
        "type": "plain-terms",
        "content": "It is a small, quiet PC sold ready to run local AI models. Its graphics card has 24 GB of fast memory; models bigger than that spill into the slower main memory and run much slower. We have not tested it, and we earn nothing if you buy it."
      }
    ],
    "sections": {
      "buyIfSkipIf": {
        "id": "buy-skip-if",
        "title": "Buy If / Skip If",
        "highlight": true,
        "content": "Quick decision guide — does the Olares One fit your needs? PromptQuorum's reading of the published specifications, not a hands-on test.",
        "items": [
          "**Buy the Olares One if:**",
          "You want 24 GB of GDDR7 VRAM in a small desktop (320 × 197 × 55 mm, 2.15 kg) instead of building a tower",
          "You want a packaged local-AI operating system (Olares OS) rather than assembling drivers and runtimes yourself",
          "You mainly run models up to roughly 30B at 4-bit, where everything fits in VRAM",
          "You value low idle noise (Olares publishes 19 dB at idle)",
          "**Skip the Olares One if:**",
          "Your main goal is fast 70B inference — 24 GB of VRAM forces partial offload to system RAM",
          "You want the lowest price per GB of VRAM — a used desktop GPU usually costs far less, at the price of size and noise",
          "You need independently measured benchmarks before buying — Olares' figures are its own tests, and we have not tested a unit"
        ],
        "affiliateLinks": [
          {
            "label": "Olares One product page →",
            "url": "https://www.olares.com/one",
            "productName": "Olares One",
            "productCategory": "AI Desktop",
            "priceRange": "$4,999 regular ($4,699 holiday price until 2027-01-04)"
          }
        ]
      },
      "tldr": {
        "id": "tldr",
        "title": "TL;DR",
        "isTldr": true,
        "items": [
          "Olares One: Intel Core Ultra 9 275HX, RTX 5090 Mobile with 24 GB GDDR7, 96 GB DDR5-5600 (upgradable to 128 GB), 2 TB NVMe — specifications from olares.com/one",
          "Olares publishes its own benchmarks, for example 93 tokens/s for Qwen3.8-27B on a single request; see the benchmarks section",
          "Price on olares.com/one: regular price $4,999; holiday price $4,699 (save $300) until 2027-01-04",
          "Olares also emailed 18–22 tokens/s for Llama 3 70B (Q4_K_M) and under 32 dB at full load — neither figure is on its product page, and we could not verify either",
          "PromptQuorum estimate: 70B Q4_K_M needs partial offload on 24 GB of VRAM, so a few tokens per second is more realistic than 18–22 (see the 70B guide)",
          "This is not an affiliate page: PromptQuorum has no agreement with Olares, adds no affiliate tags and earns no commission"
        ]
      },
      "verdict": {
        "id": "verdict",
        "image": "/images/olares-one-desk.webp",
        "imageAlt": "Olares One compact desktop computer on a desk",
        "imageCaption": "Olares One on a desk (320 × 197 × 55 mm). Photo: Olares.",
        "title": "Verdict",
        "content": "**The Olares One is a well-specified, compact box for people who want a ready-made local-AI desktop and accept the regular price of $4,999 ($4,699 until 2027-01-04).** Its 24 GB of GDDR7 VRAM suits mid-size models and fast prompt processing; its 96 GB of DDR5 adds capacity for 70B models, but capacity is not speed — layers held in system RAM run at DDR5 bandwidth. The strongest case for it is convenience and size, not price per GB of VRAM. We have not tested a unit, so treat this as a reading of published specifications, and treat any benchmark figure — Olares' or ours — as unverified until an independent test confirms it."
      },
      "independence": {
        "id": "no-affiliate",
        "title": "No Affiliate, No Commission",
        "highlight": true,
        "content": "**This is not an affiliate page.** PromptQuorum has no affiliate agreement with Olares, receives no commission, fee or payment for this page, and adds no affiliate parameters to any link. The Olares One page was written after Olares contacted us with product information; Olares itself called its email price offer a \"partner quote\", but that is Olares' wording and does not describe a partnership with PromptQuorum.",
        "items": [
          "Links to olares.com and shop.olares.com are plain reference links that earn PromptQuorum nothing, whether or not you buy",
          "Figures sent to us by Olares are labelled as vendor claims wherever they appear",
          "Where a vendor claim conflicts with Olares' own product page, we show both and say which one is published"
        ]
      },
      "specs": {
        "id": "specs",
        "image": "/images/olares-one-cooling.webp",
        "imageAlt": "Exploded view of the Olares One internal cooling layout",
        "imageCaption": "Internal cooling layout of the Olares One, a manufacturer illustration. Image: Olares.",
        "title": "Olares One Specifications",
        "content": "**Manufacturer-published specifications, taken from olares.com/one.** The price on that page is listed under Where to Buy.",
        "columns": [
          "Component",
          "Specification (Olares)"
        ],
        "rows": [
          {
            "Component": "CPU",
            "Specification (Olares)": "Intel Core Ultra 9 275HX, 24 cores, up to 5.4 GHz, 36 MB cache"
          },
          {
            "Component": "GPU",
            "Specification (Olares)": "NVIDIA GeForce RTX 5090 Mobile, 24 GB GDDR7, 175 W max TGP"
          },
          {
            "Component": "Memory",
            "Specification (Olares)": "96 GB (2×48 GB) DDR5-5600, upgradable to 128 GB"
          },
          {
            "Component": "Storage",
            "Specification (Olares)": "2 TB NVMe SSD (PCIe 4.0), second PCIe SSD slot"
          },
          {
            "Component": "Ports",
            "Specification (Olares)": "1× Thunderbolt 5, 1× 2.5 GbE RJ45, 1× USB-A 3.2 Gen2, 1× HDMI 2.1"
          },
          {
            "Component": "Wireless",
            "Specification (Olares)": "Wi-Fi 7, Bluetooth 5.4"
          },
          {
            "Component": "Size and weight",
            "Specification (Olares)": "320 × 197 × 55 mm (about 3.5 L), 2.15 kg (3.1 kg with power supply)"
          },
          {
            "Component": "Noise (Olares lab figure)",
            "Specification (Olares)": "19 dB idle; 38.8 dB at full power (GPU 175 W + CPU 55 W), measured at 25 °C and 0.5 m"
          },
          {
            "Component": "Power",
            "Specification (Olares)": "330 W power supply; 30 W standby; GPU 95 W in Silent Mode, 175 W in Performance Mode"
          },
          {
            "Component": "Software",
            "Specification (Olares)": "Olares OS (described by Olares as open source), free system updates"
          }
        ]
      },
      "vendorClaims": {
        "id": "vendor-claims",
        "title": "Vendor Claims Checked",
        "content": "**Olares sent us these figures by email on 2026-10-31. PromptQuorum has not reproduced any of them.** The table sets each claim against what Olares publishes on its own product page and against PromptQuorum's estimate.",
        "columns": [
          "Vendor claim (email)",
          "Olares product page",
          "PromptQuorum status"
        ],
        "rows": [
          {
            "Vendor claim (email)": "Llama 3 70B (Q4_K_M): about 18–22 tokens/s sustained",
            "Olares product page": "No Llama 3 70B figure; the published benchmarks cover other models",
            "PromptQuorum status": "Unverified. Our estimate is lower: a Q4_K_M 70B model is larger than 24 GB of VRAM, so part runs from DDR5 system RAM (about 2–4 tokens/s in the 70B guide)"
          },
          {
            "Vendor claim (email)": "\"96 GB unified memory\" with the RTX 5090M",
            "Olares product page": "96 GB DDR5 system RAM plus separate 24 GB GDDR7 VRAM",
            "PromptQuorum status": "The product page describes separate memory pools, not unified memory"
          },
          {
            "Vendor claim (email)": "Under 32 dB at full continuous load",
            "Olares product page": "19 dB idle, 38.8 dB at full power, under 39 dB at maximum load (25 °C, 0.5 m)",
            "PromptQuorum status": "Conflicts with the published figure; we use the product page number"
          },
          {
            "Vendor claim (email)": "deepseek-v4.1-flash-10.17 multi-unit deployment at sub-millisecond local latency",
            "Olares product page": "No such model or latency figure published",
            "PromptQuorum status": "Unverified: we could not identify the model name, and sub-millisecond latency is not a meaningful figure for text generation"
          }
        ]
      },
      "benchmarks": {
        "id": "benchmarks",
        "title": "Benchmarks Olares Publishes",
        "content": "**Olares has published its own test results on its [benchmark site](https://www.olares.com/benchmarks/hardware/olares-one).** These are vendor measurements from November 2026, single request, using speculative decoding; PromptQuorum has not reproduced them.",
        "columns": [
          "Model",
          "Engine and format",
          "Tokens/s"
        ],
        "rows": [
          {
            "Model": "Qwen3.8-27B",
            "Engine and format": "llama.cpp, NVFP4 LOW",
            "Tokens/s": "93"
          },
          {
            "Model": "Qwen3.8-27B",
            "Engine and format": "llama.cpp, UD-Q4_K_XL",
            "Tokens/s": "71"
          },
          {
            "Model": "Qwen3.8-Flash-Next",
            "Engine and format": "Strata, Q2_0",
            "Tokens/s": "166"
          },
          {
            "Model": "Qwen3.8-Flash-Next",
            "Engine and format": "Strata, UD-IQ4_XS",
            "Tokens/s": "92"
          }
        ],
        "items": [
          "Speed depends on the model and the engine; these results do not show how fast a dense 70B model runs."
        ]
      },
      "reports": {
        "id": "reports",
        "title": "What Others Report",
        "content": "**Published hands-on reports exist, but they are few and at least two used hardware supplied by Olares.** PromptQuorum has not tested a unit and has not verified these observations.",
        "items": [
          "[DB Tech](https://dbtechreviews.com/2025/11/14/olares-one-review-this-3k-personal-ai-server-with-rtx-5090-mobile-changes-everything/) (sponsored with a unit from Olares, no cash payment) reports about 125–130 tokens/s with GPT-OSS:20B",
          "[Mickhat](https://mickhat.xyz/blog/olares-one-daily-use/) (unit provided free and kept) used it for a week with Windows: audible under full load, a brief peak near 105 °C, then 82–84 °C",
          "[Caschy's Blog](https://stadt-bremerhaven.de/olares-one-ein-erster-eindruck-vom-lokalen-ki-rechner/) (first impression, in German) found the hardware well thought out but the software and its administration still rough in places"
        ]
      },
      "whereToBuy": {
        "id": "where-to-buy",
        "title": "Where to Buy & Current Price",
        "content": "**Prices and promotions change — [check the live shop page](https://shop.olares.com/products/olares-one).** Price as of 2026-12-13, from olares.com/one (single configuration).",
        "columns": [
          "Signal",
          "Guidance"
        ],
        "rows": [
          {
            "Signal": "Holiday sale price",
            "Guidance": "$4,699 USD, $300 off, no code needed, ends 2027-01-04"
          },
          {
            "Signal": "Regular price",
            "Guidance": "$4,999 USD"
          },
          {
            "Signal": "Shipping",
            "Guidance": "In-stock orders: generally within 2 business days ([policy](https://shop.olares.com/policies/shipping-policy))"
          },
          {
            "Signal": "Warranty",
            "Guidance": "2-year limited hardware warranty from delivery ([policy](https://shop.olares.com/pages/warranty-policy))"
          },
          {
            "Signal": "Returns",
            "Guidance": "Sales final; 7-day DOA exchange; 14-day EU withdrawal ([policy](https://shop.olares.com/policies/refund-policy))"
          }
        ],
        "items": [
          "PromptQuorum earns nothing from any purchase: the links on this page are plain reference links and carry no affiliate tag.",
          "Confirm the final price, shipping, taxes and import duties at checkout before ordering."
        ],
        "affiliateLinks": [
          {
            "label": "Olares shop page →",
            "url": "https://shop.olares.com/products/olares-one",
            "productName": "Olares One",
            "productCategory": "AI Desktop",
            "priceRange": "$4,999 regular ($4,699 holiday price until 2027-01-04)"
          }
        ]
      },
      "alternatives": {
        "id": "alternatives",
        "title": "Alternatives to Consider",
        "content": "**The right alternative depends on whether you value size, VRAM per dollar or memory capacity.**",
        "items": [
          "**Want the most VRAM per dollar and accept a tower →** a desktop GPU build; see the [GPU buying guide](/power-local-llm/best-gpu-buying-guide-local-llm-2026) and the [workstation build guide](/power-local-llm/local-ai-workstation-build-guide).",
          "**Want large models in one memory pool →** an Apple Silicon Mac with large unified memory; see [best Mac for local AI](/power-local-llm/best-mac-for-local-ai-2026).",
          "**Want a smaller, cheaper box for light models →** a Ryzen or Intel mini PC; see [ASUS mini PCs for local AI](/power-local-llm/asus-mini-pc-local-ai) and the [mini PC roundup for Home Assistant](/smart-home/best-mini-pc-home-assistant-local-ai).",
          "**Wondering what fits on 24 GB →** the [70B models on consumer hardware guide](/local-llms/70b-models-consumer-hardware), which includes the Olares One."
        ]
      },
      "methodology": {
        "id": "methodology",
        "title": "How We Evaluate",
        "content": "**PromptQuorum has not tested an Olares One.** This page separates three kinds of information so you can see what is confirmed.",
        "items": [
          "**Manufacturer-published:** specifications, noise figures, prices and benchmarks from olares.com, and the shop's shipping, warranty and refund policies.",
          "**Vendor claims:** figures Olares sent us by email — shown as claims, never as results.",
          "**PromptQuorum estimate:** model-fit and speed reasoning from VRAM size and memory bandwidth, not a measurement.",
          "**Third-party reports:** hands-on impressions published by others, with the source named and any free hardware noted."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "What is the Olares One?",
            "a": "A compact desktop AI computer from Olares with an Intel Core Ultra 9 275HX, an RTX 5090 Mobile with 24 GB GDDR7, 96 GB DDR5-5600 and a 2 TB NVMe SSD, running Olares OS."
          },
          {
            "q": "How much does the Olares One cost?",
            "a": "The regular price is $4,999. olares.com/one set a holiday price of $4,699 USD until 2027-01-04. There is one configuration."
          },
          {
            "q": "Can the Olares One run 70B models?",
            "a": "Yes, with partial offload. A Q4_K_M 70B model is larger than the 24 GB of VRAM, so part of it runs from DDR5 system RAM. PromptQuorum's estimate is about 2–4 tokens/s; Olares emailed 18–22 tokens/s, which is not published on its product page and which we could not verify."
          },
          {
            "q": "How loud is the Olares One?",
            "a": "Olares publishes 19 dB at idle and 38.8 dB at full power, measured at 25 °C and 0.5 m. An email from Olares quoted under 32 dB at full load, which conflicts with the product page."
          },
          {
            "q": "Is this an affiliate page?",
            "a": "No. PromptQuorum has no affiliate agreement with Olares, adds no affiliate parameters to links and earns no commission or fee from this page."
          },
          {
            "q": "Did PromptQuorum test the Olares One?",
            "a": "No. This page uses manufacturer-published specifications, clearly labelled vendor claims and PromptQuorum estimates."
          },
          {
            "q": "Why do some reviews say the Olares One costs $2,999?",
            "a": "$2,999 was the Kickstarter campaign price announced in late 2025. The regular retail price is $4,999, with a holiday price of $4,699 until 2027-01-04."
          },
          {
            "q": "Can the Olares One run Windows?",
            "a": "Yes. Olares documents a Windows virtual machine, which uses the Intel integrated graphics, and a native install on a second SSD or in place of Olares OS, which can use the RTX 5090 Mobile."
          },
          {
            "q": "Can two Olares One units be clustered?",
            "a": "Yes, according to Olares, using command-line steps. A cluster adds memory and throughput for larger or parallel workloads; it does not double the speed of a single task."
          },
          {
            "q": "What warranty and return terms apply?",
            "a": "Olares states a 2-year limited hardware warranty, final sales with a 7-day exchange for units defective on arrival, and a 14-day withdrawal right for EU orders."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[70B Models on Consumer Hardware](/local-llms/70b-models-consumer-hardware) — where the Olares One appears in the VRAM comparison",
          "[ASUS Mini PC for Local AI](/power-local-llm/asus-mini-pc-local-ai) — smaller mini PC alternatives",
          "[Best GPU Buying Guide for Local LLMs](/power-local-llm/best-gpu-buying-guide-local-llm-2026) — VRAM per dollar",
          "[Best Mini PCs for Home Assistant + Local AI](/smart-home/best-mini-pc-home-assistant-local-ai) — the budget end of mini PCs"
        ]
      }
    }
  },
  "ar": {
    "freshness_tier": "semi_annual",
    "publishDate": "2026-10-31",
    "dateModified": "2026-12-13",
    "next_refresh_due": "2027-04-30",
    "current_hardware_mentioned": [
      "Olares One",
      "Intel Core Ultra 9 275HX",
      "NVIDIA GeForce RTX 5090 Mobile"
    ],
    designSkin: 'hub',
    "theme": "Decision & Comparison",
    "heroImage": "/images/olares-one-local-ai-review-hero-ar.webp",
    affiliateDisclosure: true,
    "title": "مراجعة Olares One: حاسوب مكتبي مدمج للذكاء الاصطناعي ببطاقة RTX 5090 Mobile لتشغيل النماذج اللغوية محليًا",
    "seoTitle": "مراجعة Olares One: جهاز ذكاء اصطناعي ببطاقة RTX 5090 Mobile، $4,999",
    "intro": "سعره العادي $4,999، وحددت Olares سعر عطلات قدره $4,699 حتى 2027-01-04. تجمع هذه الصفحة المواصفات التي نشرتها الشركة المصنّعة، والأرقام التي أرسلتها لنا Olares عبر البريد الإلكتروني — وهي موسومة بأنها ادعاءات من الشركة المصنّعة (vendor claims) ومقارنة بصفحة المنتج الرسمية لدى Olares — إضافةً إلى قراءة من PromptQuorum لما يستطيع الجهاز فعله وما لا يستطيعه. لم تختبر PromptQuorum أي وحدة من الجهاز، ولا تربطها اتفاقية تسويق بالعمولة مع Olares، ولا تكسب شيئًا من هذه الصفحة.",
    "metaDescription": "مراجعة Olares One: ‏RTX 5090 Mobile ‏24 GB وذاكرة 96 GB DDR5 بسعر $4,999 ($4,699 حتى 2027-01-04). المواصفات والادعاءات والاختبارات، بلا عمولة.",
    "twitterDescription": "Olares One: بطاقة RTX 5090 Mobile (24 GB)، ومعالج Core Ultra 9 275HX، وذاكرة 96 GB DDR5، بسعر $4,999 ($4,699 حتى 2027-01-04). المواصفات واختبارات الشركة وحكم مستقل بلا عمولات.",
    "readTime": "8 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "audience": "المشترون الذين يقارنون بين حاسوب مكتبي مدمج وجاهز للذكاء الاصطناعي المحلي لتشغيل نماذج من فئة 30B ونماذج 70B بتفريغ جزئي إلى الذاكرة",
    "primaryTerm": "Olares One review",
    "targetKeywords": [
      "olares one review",
      "olares one price",
      "olares one rtx 5090 mobile",
      "olares one llama 70b",
      "olares os local ai"
    ],
    "leadAnswerBlock": "**Olares One حاسوب مكتبي مدمج للذكاء الاصطناعي ببطاقة RTX 5090 Mobile (بذاكرة 24 GB GDDR7) وذاكرة 96 GB DDR5 ووحدة تخزين SSD سعتها 2 TB؛ وتذكر صفحة Olares الرسمية سعرًا عاديًا قدره $4,999، مع سعر عطلات $4,699 حتى 2027-01-04.** قراءة PromptQuorum للمواصفات المنشورة: النماذج متوسطة الحجم (نحو فئة 30B بدقة 4 بت) تتسع في ذاكرة VRAM، أما نماذج 70B فلا تعمل إلا بتفريغ جزئي إلى ذاكرة النظام RAM. أرسلت لنا Olares بالبريد أرقامًا أسرع لنماذج 70B ورقم ضجيج أقل؛ ولا يظهر أيٌّ منهما في صفحة المنتج، لذلك نعرضهما بوصفهما ادعاءات غير مُتحقَّق منها من الشركة المصنّعة. هذه ليست صفحة تسويق بالعمولة — لا تربط PromptQuorum أي اتفاقية بـ Olares ولا تتقاضى أي عمولة. ← [صفحة منتج Olares One](https://www.olares.com/one)",
    "quickAnswerTop": {
      "ar": {
        "question": "هل Olares One حاسوب مكتبي جيد للذكاء الاصطناعي المحلي؟",
        "answer": "إنه جهاز جاهز قوي إذا كنت تريد 24 GB من ذاكرة VRAM السريعة من نوع GDDR7 في هيكل صغير وهادئ وتفضّل نظام تشغيل مُعدًّا مسبقًا على تجميع حاسوب بنفسك. أما مع نماذج 70B فتشكّل سعة 24 GB من VRAM الحدّ الفاصل: يبقى جزء من النموذج في ذاكرة النظام فتنخفض السرعة بشدة. تنشر Olares نتائج اختبارات أداء لعدة نماذج، لكنها لا تنشر أي رقم لنموذج 70B.",
        "bullets": [
          "وحدة المعالجة الرسومية: NVIDIA RTX 5090 Mobile، بذاكرة 24 GB GDDR7، وحد أقصى لقدرة TGP يبلغ 175 W (بحسب Olares)",
          "المعالج والذاكرة: Intel Core Ultra 9 275HX، وذاكرة 96 GB (2×48 GB) من نوع DDR5-5600، قابلة للترقية إلى 128 GB (بحسب Olares)",
          "التخزين والمنافذ: 2 TB NVMe، وفتحة SSD ثانية، وThunderbolt 5، وشبكة 2.5 GbE، وWi-Fi 7، وHDMI 2.1",
          "السعر على olares.com/one: ‏السعر العادي $4,999، وسعر العطلات $4,699 حتى 2027-01-04",
          "لا تربط PromptQuorum أي اتفاقية تسويق بالعمولة مع Olares ولا تكسب شيئًا من هذه الصفحة"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "اشترِه إذا / تجاوزه إذا",
        "anchor": "buy-skip-if"
      },
      {
        "label": "الخلاصة السريعة",
        "anchor": "tldr"
      },
      {
        "label": "الحكم",
        "anchor": "verdict"
      },
      {
        "label": "بلا تسويق بالعمولة وبلا عمولات",
        "anchor": "no-affiliate"
      },
      {
        "label": "المواصفات",
        "anchor": "specs"
      },
      {
        "label": "التحقق من ادعاءات الشركة المصنّعة",
        "anchor": "vendor-claims"
      },
      {
        "label": "اختبارات Olares",
        "anchor": "benchmarks"
      },
      {
        "label": "تقارير أطراف أخرى",
        "anchor": "reports"
      },
      {
        "label": "أين تشتري والسعر الحالي",
        "anchor": "where-to-buy"
      },
      {
        "label": "البدائل",
        "anchor": "alternatives"
      },
      {
        "label": "كيف نقيّم",
        "anchor": "methodology"
      },
      {
        "label": "الأسئلة الشائعة",
        "anchor": "faq"
      }
    ],
    "snippetBlocks": [
      {
        "type": "one-sentence",
        "content": "Olares One حاسوب مكتبي مدمج للذكاء الاصطناعي ببطاقة RTX 5090 Mobile (بذاكرة 24 GB GDDR7) وذاكرة 96 GB DDR5 ونظام Olares OS، وسعره العادي $4,999 ($4,699 ضمن تخفيضات العطلات حتى 2027-01-04)."
      },
      {
        "type": "plain-terms",
        "content": "إنه حاسوب صغير وهادئ يُباع جاهزًا لتشغيل نماذج الذكاء الاصطناعي محليًا. تحتوي بطاقته الرسومية على 24 GB من الذاكرة السريعة؛ أما النماذج الأكبر من ذلك فتنتقل إلى الذاكرة الرئيسية الأبطأ وتعمل بسرعة أقل بكثير. لم نختبر الجهاز، ولا نكسب شيئًا إذا اشتريته."
      }
    ],
    "sections": {
      "buyIfSkipIf": {
        "id": "buy-skip-if",
        "title": "اشترِه إذا / تجاوزه إذا",
        "highlight": true,
        "content": "دليل قرار سريع — هل يناسب Olares One احتياجاتك؟ هذه قراءة PromptQuorum للمواصفات المنشورة، وليست اختبارًا عمليًا.",
        "items": [
          "**اشترِ Olares One إذا:**",
          "كنت تريد 24 GB من ذاكرة VRAM من نوع GDDR7 في حاسوب مكتبي صغير (320 × 197 × 55 mm، 2.15 kg) بدلًا من تجميع برج كامل",
          "كنت تريد نظام تشغيل مُعدًّا للذكاء الاصطناعي المحلي (Olares OS) بدلًا من تجميع برامج التشغيل وبيئات التشغيل بنفسك",
          "كنت تشغّل غالبًا نماذج حتى نحو 30B بدقة 4 بت، حيث يتسع كل شيء في ذاكرة VRAM",
          "كنت تقدّر انخفاض الضجيج في وضع الخمول (تنشر Olares رقم 19 dB في الخمول)",
          "**تجاوز Olares One إذا:**",
          "كان هدفك الرئيسي استدلالًا سريعًا لنماذج 70B — فسعة 24 GB من VRAM تفرض تفريغًا جزئيًا إلى ذاكرة النظام",
          "كنت تريد أقل سعر لكل GB من VRAM — فبطاقة رسومية مكتبية مستعملة تكلّف عادةً أقل بكثير، مقابل الحجم والضجيج",
          "كنت تحتاج إلى اختبارات أداء مقيسة بشكل مستقل قبل الشراء — أرقام Olares اختباراتها الخاصة، ولم نختبر أي وحدة"
        ],
        "affiliateLinks": [
          {
            "label": "صفحة منتج Olares One ←",
            "url": "https://www.olares.com/one",
            "productName": "Olares One",
            "productCategory": "AI Desktop",
            "priceRange": "$4,999 regular ($4,699 holiday price until 2027-01-04)"
          }
        ]
      },
      "tldr": {
        "id": "tldr",
        "title": "الخلاصة (TL;DR)",
        "isTldr": true,
        "items": [
          "Olares One: معالج Intel Core Ultra 9 275HX، وبطاقة RTX 5090 Mobile بذاكرة 24 GB GDDR7، وذاكرة 96 GB DDR5-5600 (قابلة للترقية إلى 128 GB)، وتخزين 2 TB NVMe — المواصفات من olares.com/one",
          "تنشر Olares اختباراتها الخاصة، مثل 93 tokens/s لنموذج Qwen3.8-27B في طلب واحد؛ راجع قسم اختبارات الأداء",
          "السعر على olares.com/one: ‏السعر العادي $4,999، وسعر العطلات $4,699 (توفير $300) حتى 2027-01-04",
          "أرسلت لنا Olares أيضًا 18–22 tokens/s لنموذج Llama 3 70B (Q4_K_M) وأقل من 32 dB عند الحمل الكامل — ولا يظهر أي من الرقمين في صفحة منتجها، ولم نتمكن من التحقق من أيٍّ منهما",
          "تقدير PromptQuorum: نموذج 70B بصيغة Q4_K_M يحتاج إلى تفريغ جزئي على 24 GB من VRAM، لذا فإن بضعة رموز في الثانية أقرب إلى الواقع من 18–22 (راجع دليل 70B)",
          "هذه ليست صفحة تسويق بالعمولة: لا تربط PromptQuorum أي اتفاقية بـ Olares، ولا تضيف أي وسوم تسويق بالعمولة، ولا تتقاضى أي عمولة"
        ]
      },
      "verdict": {
        "id": "verdict",
        "image": "/images/olares-one-desk.webp",
        "imageAlt": "كمبيوتر Olares One المكتبي المدمج موضوعًا على مكتب",
        "imageCaption": "Olares One على مكتب (320 × 197 × 55 mm). الصورة: Olares.",
        "title": "الحكم",
        "content": "**Olares One جهاز مدمج جيد المواصفات لمن يريد حاسوبًا مكتبيًا جاهزًا للذكاء الاصطناعي المحلي ويقبل السعر العادي $4,999 ($4,699 حتى 2027-01-04).** تناسب ذاكرته البالغة 24 GB من VRAM نوع GDDR7 النماذج متوسطة الحجم والمعالجة السريعة للمطالبات؛ وتضيف ذاكرة DDR5 البالغة 96 GB سعةً لنماذج 70B، لكن السعة ليست سرعة — فالطبقات المحفوظة في ذاكرة النظام تعمل بنطاق ترددي يعادل DDR5. أقوى حجة لصالحه هي سهولة الاستخدام وصغر الحجم، لا السعر لكل GB من VRAM. لم نختبر أي وحدة، لذا تعامل مع هذه الصفحة بوصفها قراءة للمواصفات المنشورة، وتعامل مع أي رقم أداء — سواء من Olares أو منا — على أنه غير مُتحقَّق منه حتى يؤكده اختبار مستقل."
      },
      "independence": {
        "id": "no-affiliate",
        "title": "بلا تسويق بالعمولة وبلا عمولات",
        "highlight": true,
        "content": "**هذه ليست صفحة تسويق بالعمولة.** لا تربط PromptQuorum أي اتفاقية تسويق بالعمولة مع Olares، ولا تتلقى أي عمولة أو رسوم أو مدفوعات مقابل هذه الصفحة، ولا تضيف أي معاملات تسويق بالعمولة إلى أي رابط. كُتبت صفحة Olares One بعد أن تواصلت معنا Olares بمعلومات عن المنتج؛ وتصف Olares نفسها عرض السعر بأنه «partner quote»، لكن هذه صياغة Olares ولا تصف شراكة مع PromptQuorum.",
        "items": [
          "الروابط إلى olares.com وshop.olares.com روابط مرجعية عادية لا تكسب PromptQuorum منها شيئًا، سواء اشتريت أم لا",
          "الأرقام التي أرسلتها لنا Olares موسومة بأنها ادعاءات من الشركة المصنّعة في كل موضع تظهر فيه",
          "حين يتعارض ادعاء من الشركة المصنّعة مع صفحة منتج Olares نفسها، نعرض الاثنين ونوضح أيهما المنشور"
        ]
      },
      "specs": {
        "id": "specs",
        "image": "/images/olares-one-cooling.webp",
        "imageAlt": "منظر مفكَّك لتصميم التبريد الداخلي في Olares One",
        "imageCaption": "تصميم التبريد الداخلي في Olares One، رسم توضيحي من الشركة المصنّعة. الصورة: Olares.",
        "title": "مواصفات Olares One",
        "content": "**مواصفات نشرتها الشركة المصنّعة على olares.com/one.** السعر الوارد في تلك الصفحة مذكور في قسم «أين تشتري».",
        "columns": [
          "المكوّن",
          "المواصفة (Olares)"
        ],
        "rows": [
          {
            "المكوّن": "المعالج",
            "المواصفة (Olares)": "Intel Core Ultra 9 275HX، 24 نواة، حتى 5.4 GHz، ذاكرة تخزين مؤقت 36 MB"
          },
          {
            "المكوّن": "وحدة المعالجة الرسومية",
            "المواصفة (Olares)": "NVIDIA GeForce RTX 5090 Mobile، ذاكرة 24 GB GDDR7، حد أقصى لقدرة TGP يبلغ 175 W"
          },
          {
            "المكوّن": "الذاكرة",
            "المواصفة (Olares)": "96 GB (2×48 GB) DDR5-5600، قابلة للترقية إلى 128 GB"
          },
          {
            "المكوّن": "التخزين",
            "المواصفة (Olares)": "2 TB NVMe SSD (PCIe 4.0)، وفتحة PCIe SSD ثانية"
          },
          {
            "المكوّن": "المنافذ",
            "المواصفة (Olares)": "1× Thunderbolt 5، 1× 2.5 GbE RJ45، 1× USB-A 3.2 Gen2، 1× HDMI 2.1"
          },
          {
            "المكوّن": "الاتصال اللاسلكي",
            "المواصفة (Olares)": "Wi-Fi 7، Bluetooth 5.4"
          },
          {
            "المكوّن": "الحجم والوزن",
            "المواصفة (Olares)": "320 × 197 × 55 mm (نحو 3.5 L)، 2.15 kg (3.1 kg مع مزوّد الطاقة)"
          },
          {
            "المكوّن": "الضجيج (رقم مختبر Olares)",
            "المواصفة (Olares)": "19 dB في الخمول؛ 38.8 dB عند القدرة الكاملة (GPU 175 W + CPU 55 W)، مقيسة عند 25 °C وعلى بُعد 0.5 m"
          },
          {
            "المكوّن": "الطاقة",
            "المواصفة (Olares)": "مزوّد طاقة 330 W؛ 30 W في وضع الاستعداد؛ GPU 95 W في الوضع الصامت (Silent Mode)، 175 W في وضع الأداء (Performance Mode)"
          },
          {
            "المكوّن": "البرمجيات",
            "المواصفة (Olares)": "Olares OS (تصفه Olares بأنه مفتوح المصدر)، مع تحديثات نظام مجانية"
          }
        ]
      },
      "vendorClaims": {
        "id": "vendor-claims",
        "title": "التحقق من ادعاءات الشركة المصنّعة",
        "content": "**أرسلت لنا Olares هذه الأرقام بالبريد الإلكتروني في 2026-10-31. ولم تعِد PromptQuorum إنتاج أيٍّ منها.** يقابل الجدول كل ادعاء بما تنشره Olares في صفحة منتجها وبتقدير PromptQuorum.",
        "columns": [
          "ادعاء الشركة المصنّعة (بالبريد)",
          "صفحة منتج Olares",
          "حالة PromptQuorum"
        ],
        "rows": [
          {
            "ادعاء الشركة المصنّعة (بالبريد)": "Llama 3 70B (Q4_K_M): نحو 18–22 tokens/s بشكل مستدام",
            "صفحة منتج Olares": "لا رقم لنموذج Llama 3 70B؛ الاختبارات المنشورة تخص نماذج أخرى",
            "حالة PromptQuorum": "غير مُتحقَّق منه. تقديرنا أقل: نموذج 70B بصيغة Q4_K_M أكبر من 24 GB من VRAM، لذا يعمل جزء منه من ذاكرة النظام DDR5 (نحو 2–4 tokens/s في دليل 70B)"
          },
          {
            "ادعاء الشركة المصنّعة (بالبريد)": "«96 GB unified memory» مع RTX 5090M",
            "صفحة منتج Olares": "ذاكرة نظام 96 GB DDR5 بالإضافة إلى 24 GB GDDR7 VRAM منفصلة",
            "حالة PromptQuorum": "تصف صفحة المنتج مجمّعَي ذاكرة منفصلين، لا ذاكرة موحّدة"
          },
          {
            "ادعاء الشركة المصنّعة (بالبريد)": "أقل من 32 dB عند الحمل المستمر الكامل",
            "صفحة منتج Olares": "19 dB في الخمول، 38.8 dB عند القدرة الكاملة، أقل من 39 dB عند الحمل الأقصى (25 °C، 0.5 m)",
            "حالة PromptQuorum": "يتعارض مع الرقم المنشور؛ نعتمد رقم صفحة المنتج"
          },
          {
            "ادعاء الشركة المصنّعة (بالبريد)": "نشر متعدد الوحدات لـ deepseek-v4.1-flash-10.17 بزمن استجابة محلي أقل من ميلي ثانية",
            "صفحة منتج Olares": "لا يوجد نموذج كهذا ولا رقم لزمن الاستجابة منشور",
            "حالة PromptQuorum": "غير مُتحقَّق منه: لم نتمكن من تحديد اسم النموذج، كما أن زمن استجابة أقل من ميلي ثانية ليس رقمًا ذا معنى لتوليد النصوص"
          }
        ]
      },
      "benchmarks": {
        "id": "benchmarks",
        "title": "اختبارات الأداء التي تنشرها Olares",
        "content": "**نشرت Olares نتائج اختباراتها على [موقع اختبارات الأداء](https://www.olares.com/benchmarks/hardware/olares-one).** هذه قياسات الشركة المصنّعة في نوفمبر 2026، بطلب واحد ومع فك الترميز التخميني؛ ولم تُعِد PromptQuorum إنتاجها.",
        "columns": [
          "النموذج",
          "المحرك والصيغة",
          "Tokens/s"
        ],
        "rows": [
          {
            "النموذج": "Qwen3.8-27B",
            "المحرك والصيغة": "llama.cpp, NVFP4 LOW",
            "Tokens/s": "93"
          },
          {
            "النموذج": "Qwen3.8-27B",
            "المحرك والصيغة": "llama.cpp, UD-Q4_K_XL",
            "Tokens/s": "71"
          },
          {
            "النموذج": "Qwen3.8-Flash-Next",
            "المحرك والصيغة": "Strata, Q2_0",
            "Tokens/s": "166"
          },
          {
            "النموذج": "Qwen3.8-Flash-Next",
            "المحرك والصيغة": "Strata, UD-IQ4_XS",
            "Tokens/s": "92"
          }
        ],
        "items": [
          "تعتمد السرعة على النموذج والمحرك؛ ولا توضح هذه النتائج سرعة نموذج 70B كثيف."
        ]
      },
      "reports": {
        "id": "reports",
        "title": "ما يذكره آخرون",
        "content": "**توجد تقارير استخدام منشورة، لكنها قليلة، واثنان منها على الأقل استخدما جهازًا قدّمته Olares.** لم تختبر PromptQuorum أي وحدة ولم تتحقق من هذه الملاحظات.",
        "items": [
          "[DB Tech](https://dbtechreviews.com/2025/11/14/olares-one-review-this-3k-personal-ai-server-with-rtx-5090-mobile-changes-everything/) (برعاية من Olares بتقديم جهاز، دون مقابل نقدي) يذكر نحو 125–130 tokens/s مع GPT-OSS:20B",
          "[Mickhat](https://mickhat.xyz/blog/olares-one-daily-use/) (جهاز قُدّم مجانًا واحتفظ به) استخدمه أسبوعًا مع Windows: صوت مسموع تحت الحمل الكامل، وذروة قصيرة قرب 105 °C ثم 82–84 °C",
          "[Caschy's Blog](https://stadt-bremerhaven.de/olares-one-ein-erster-eindruck-vom-lokalen-ki-rechner/) (انطباع أول بالألمانية) يرى العتاد مدروسًا، لكن البرمجيات وإدارتها ما زالت خشنة في عدة مواضع"
        ]
      },
      "whereToBuy": {
        "id": "where-to-buy",
        "title": "أين تشتري والسعر الحالي",
        "content": "**الأسعار والعروض تتغير — [راجع صفحة المتجر](https://shop.olares.com/products/olares-one).** السعر بتاريخ 2026-12-13 من olares.com/one (تكوين واحد).",
        "columns": [
          "المؤشر",
          "الإرشاد"
        ],
        "rows": [
          {
            "المؤشر": "سعر التخفيضات",
            "الإرشاد": "$4,699 USD، خصم $300، بلا رمز، حتى 2027-01-04"
          },
          {
            "المؤشر": "السعر العادي",
            "الإرشاد": "$4,999 USD"
          },
          {
            "المؤشر": "الشحن",
            "الإرشاد": "الطلبات المتوفرة: عادةً خلال يومي عمل ([السياسة](https://shop.olares.com/policies/shipping-policy))"
          },
          {
            "المؤشر": "الضمان",
            "الإرشاد": "ضمان محدود على العتاد لمدة سنتين من التسليم ([السياسة](https://shop.olares.com/pages/warranty-policy))"
          },
          {
            "المؤشر": "الإرجاع",
            "الإرشاد": "البيع نهائي؛ استبدال العيب عند الوصول خلال 7 أيام؛ 14 يومًا للعدول في الاتحاد الأوروبي ([السياسة](https://shop.olares.com/policies/refund-policy))"
          }
        ],
        "items": [
          "لا تكسب PromptQuorum شيئًا من أي عملية شراء: الروابط في هذه الصفحة روابط مرجعية عادية ولا تحمل أي وسم تسويق بالعمولة.",
          "تأكد من السعر النهائي والشحن والضرائب ورسوم الاستيراد عند الدفع قبل الطلب."
        ],
        "affiliateLinks": [
          {
            "label": "صفحة متجر Olares ←",
            "url": "https://shop.olares.com/products/olares-one",
            "productName": "Olares One",
            "productCategory": "AI Desktop",
            "priceRange": "$4,999 regular ($4,699 holiday price until 2027-01-04)"
          }
        ]
      },
      "alternatives": {
        "id": "alternatives",
        "title": "بدائل تستحق النظر",
        "content": "**يعتمد البديل المناسب على ما إذا كنت تقدّر الحجم أم VRAM لكل دولار أم سعة الذاكرة.**",
        "items": [
          "**تريد أكبر قدر من VRAM لكل دولار وتقبل برجًا كبيرًا ←** تجميعة ببطاقة رسومية مكتبية؛ راجع [دليل شراء بطاقات GPU](/ar/power-local-llm/best-gpu-buying-guide-local-llm-2026) و[دليل تجميع محطة عمل](/ar/power-local-llm/local-ai-workstation-build-guide).",
          "**تريد نماذج كبيرة في مجمّع ذاكرة واحد ←** حاسوب Mac بمعالج Apple Silicon وذاكرة موحّدة كبيرة؛ راجع [أفضل Mac للذكاء الاصطناعي المحلي](/ar/power-local-llm/best-mac-for-local-ai-2026).",
          "**تريد جهازًا أصغر وأرخص للنماذج الخفيفة ←** حاسوب مصغّر (Mini PC) بمعالج Ryzen أو Intel؛ راجع [حواسيب ASUS المصغّرة للذكاء الاصطناعي المحلي](/ar/power-local-llm/asus-mini-pc-local-ai) و[ملخص الحواسيب المصغّرة لـ Home Assistant](/ar/smart-home/best-mini-pc-home-assistant-local-ai).",
          "**تتساءل عمّا يتسع في 24 GB ←** [دليل نماذج 70B على عتاد المستهلك](/ar/local-llms/70b-models-consumer-hardware)، الذي يتضمن Olares One."
        ]
      },
      "methodology": {
        "id": "methodology",
        "title": "كيف نقيّم",
        "content": "**لم تختبر PromptQuorum أي جهاز Olares One.** تفصل هذه الصفحة بين ثلاثة أنواع من المعلومات لتتبيّن ما هو مؤكَّد.",
        "items": [
          "**ما تنشره الشركة المصنّعة:** المواصفات وأرقام الضجيج والأسعار واختبارات الأداء من olares.com، وسياسات الشحن والضمان والاسترداد في المتجر.",
          "**ادعاءات الشركة المصنّعة:** أرقام أرسلتها لنا Olares بالبريد — تُعرض بوصفها ادعاءات، لا نتائج أبدًا.",
          "**تقدير PromptQuorum:** استنتاج لملاءمة النماذج والسرعة انطلاقًا من حجم VRAM والنطاق الترددي للذاكرة، وليس قياسًا.",
          "**تقارير أطراف أخرى:** انطباعات استخدام نشرها آخرون، مع ذكر المصدر وما إذا كان الجهاز مُقدَّمًا مجانًا."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "ما هو Olares One؟",
            "a": "حاسوب مكتبي مدمج للذكاء الاصطناعي من Olares بمعالج Intel Core Ultra 9 275HX وبطاقة RTX 5090 Mobile بذاكرة 24 GB GDDR7 وذاكرة 96 GB DDR5-5600 ووحدة تخزين 2 TB NVMe SSD، ويعمل بنظام Olares OS."
          },
          {
            "q": "كم يبلغ سعر Olares One؟",
            "a": "تعرض olares.com/one سعرًا عاديًا قدره $4,999، مع سعر عطلات $4,699 USD حتى 2027-01-04. يوجد تكوين واحد."
          },
          {
            "q": "هل يستطيع Olares One تشغيل نماذج 70B؟",
            "a": "نعم، مع تفريغ جزئي. نموذج 70B بصيغة Q4_K_M أكبر من 24 GB من VRAM، لذا يعمل جزء منه من ذاكرة النظام DDR5. تقدير PromptQuorum نحو 2–4 tokens/s؛ أما Olares فأرسلت بالبريد 18–22 tokens/s، وهو رقم غير منشور في صفحة منتجها ولم نتمكن من التحقق منه."
          },
          {
            "q": "ما مدى ضجيج Olares One؟",
            "a": "تنشر Olares رقم 19 dB في الخمول و38.8 dB عند القدرة الكاملة، مقيسة عند 25 °C وعلى بُعد 0.5 m. وذكرت رسالة بريد من Olares أقل من 32 dB عند الحمل الكامل، وهو ما يتعارض مع صفحة المنتج."
          },
          {
            "q": "هل هذه صفحة تسويق بالعمولة؟",
            "a": "لا. لا تربط PromptQuorum أي اتفاقية تسويق بالعمولة مع Olares، ولا تضيف أي معاملات تسويق بالعمولة إلى الروابط، ولا تتقاضى أي عمولة أو رسوم من هذه الصفحة."
          },
          {
            "q": "هل اختبرت PromptQuorum جهاز Olares One؟",
            "a": "لا. تعتمد هذه الصفحة على مواصفات نشرتها الشركة المصنّعة، وعلى ادعاءات من الشركة المصنّعة موسومة بوضوح، وعلى تقديرات PromptQuorum."
          },
          {
            "q": "لماذا تذكر بعض المراجعات أن سعر Olares One هو $2,999؟",
            "a": "كان $2,999 سعر حملة Kickstarter المعلن في أواخر 2025. سعر البيع العادي $4,999، مع سعر عطلات $4,699 حتى 2027-01-04."
          },
          {
            "q": "هل يمكن تشغيل Windows على Olares One؟",
            "a": "نعم. توثّق Olares آلة Windows افتراضية تستخدم رسوميات Intel المدمجة، وتثبيتًا أصليًا على SSD ثانٍ أو بدلًا من Olares OS يمكنه استخدام RTX 5090 Mobile."
          },
          {
            "q": "هل يمكن ربط جهازين من Olares One في عنقود؟",
            "a": "نعم بحسب Olares، عبر سطر الأوامر. يزيد العنقود الذاكرة والإنتاجية الإجمالية للأحمال الأكبر أو المتوازية، ولا يضاعف سرعة المهمة الواحدة."
          },
          {
            "q": "ما شروط الضمان والإرجاع؟",
            "a": "تذكر Olares ضمانًا محدودًا على العتاد لمدة سنتين، وبيعًا نهائيًا مع استبدال خلال 7 أيام للأجهزة المعيبة عند الوصول، وحق العدول خلال 14 يومًا لطلبات الاتحاد الأوروبي."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[نماذج 70B على عتاد المستهلك](/ar/local-llms/70b-models-consumer-hardware) — حيث يظهر Olares One في مقارنة VRAM",
          "[حاسوب ASUS مصغّر للذكاء الاصطناعي المحلي](/ar/power-local-llm/asus-mini-pc-local-ai) — بدائل أصغر من الحواسيب المصغّرة",
          "[أفضل دليل شراء بطاقات GPU للنماذج اللغوية المحلية](/ar/power-local-llm/best-gpu-buying-guide-local-llm-2026) — VRAM لكل دولار",
          "[أفضل الحواسيب المصغّرة لـ Home Assistant والذكاء الاصطناعي المحلي](/ar/smart-home/best-mini-pc-home-assistant-local-ai) — الطرف الاقتصادي من الحواسيب المصغّرة"
        ]
      }
    }
  },
  "de": {
    "freshness_tier": "semi_annual",
    "publishDate": "2026-10-31",
    "dateModified": "2026-12-13",
    "next_refresh_due": "2027-04-30",
    "current_hardware_mentioned": [
      "Olares One",
      "Intel Core Ultra 9 275HX",
      "NVIDIA GeForce RTX 5090 Mobile"
    ],
    designSkin: 'hub',
    "theme": "Decision & Comparison",
    "heroImage": "/images/olares-one-local-ai-review-hero-de.webp",
    affiliateDisclosure: true,
    "title": "Olares One im Test: Kompakter KI-Desktop mit RTX 5090 Mobile für lokale LLMs",
    "seoTitle": "Olares One im Test: RTX-5090-Mobile-KI-Box, $4,999",
    "intro": "Der reguläre Preis ist $4,999; für die Feiertage hat Olares bis 2027-01-04 einen Preis von $4,699 angesetzt. Diese Seite trägt die vom Hersteller veröffentlichten Spezifikationen zusammen, die Zahlen, die Olares uns per E-Mail geschickt hat – als Herstellerangaben gekennzeichnet und mit der eigenen Produktseite von Olares abgeglichen – sowie eine Einschätzung von PromptQuorum dazu, was das Gerät kann und was nicht. PromptQuorum hat kein Gerät getestet, hat keine Affiliate-Vereinbarung mit Olares und verdient mit dieser Seite nichts.",
    "metaDescription": "Olares One im Test: RTX 5090 Mobile 24 GB, 96 GB DDR5, $4,999 ($4,699 bis 2027-01-04). Daten, Herstellerangaben, Benchmarks, ohne Affiliate-Links.",
    "twitterDescription": "Olares One: RTX 5090 Mobile (24 GB), Core Ultra 9 275HX, 96 GB DDR5, $4,999 ($4,699 bis 2027-01-04). Spezifikationen, Hersteller-Benchmarks und ein unabhängiges Fazit ohne Affiliate-Links.",
    "readTime": "8 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "audience": "Käufer, die einen kompakten, fertig konfigurierten Desktop für lokale KI erwägen – für Modelle der 30B-Klasse und teilweise ausgelagerte 70B-Modelle",
    "primaryTerm": "Olares One review",
    "targetKeywords": [
      "olares one review",
      "olares one price",
      "olares one rtx 5090 mobile",
      "olares one llama 70b",
      "olares os local ai"
    ],
    "leadAnswerBlock": "**Der Olares One ist ein kompakter KI-Desktop mit RTX 5090 Mobile (24 GB GDDR7), 96 GB DDR5 und 2-TB-SSD; die offizielle Olares-Seite nennt regulär $4,999 und einen Feiertagspreis von $4,699 bis 2027-01-04.** Die Einschätzung von PromptQuorum anhand der veröffentlichten Spezifikationen: Mittelgroße Modelle (etwa 30B-Klasse bei 4 Bit) passen in den VRAM, 70B-Modelle laufen nur mit teilweiser Auslagerung in den Arbeitsspeicher. Olares hat uns per E-Mail schnellere 70B-Werte und einen niedrigeren Lärmwert genannt; keiner von beiden steht auf der Produktseite, deshalb zeigen wir sie als nicht verifizierte Herstellerangaben. Dies ist keine Affiliate-Seite – PromptQuorum hat keine Vereinbarung mit Olares und erhält keine Provision. → [Olares-One-Produktseite](https://www.olares.com/one)",
    "quickAnswerTop": {
      "de": {
        "question": "Ist der Olares One ein guter Desktop für lokale KI?",
        "answer": "Er ist eine starke, fertig konfigurierte Box, wenn Sie 24 GB schnellen GDDR7-VRAM in einem kleinen, leisen Gehäuse wollen und ein fertiges Betriebssystem dem Selbstbau eines PCs vorziehen. Bei 70B-Modellen ist der 24-GB-VRAM die Grenze: Ein Teil des Modells liegt im Arbeitsspeicher, dadurch sinkt die Geschwindigkeit stark. Olares veröffentlicht Benchmarks für mehrere Modelle, aber keinen für ein 70B-Modell.",
        "bullets": [
          "GPU: NVIDIA RTX 5090 Mobile, 24 GB GDDR7, maximal 175 W TGP (Olares)",
          "CPU und RAM: Intel Core Ultra 9 275HX, 96 GB (2×48 GB) DDR5-5600, auf 128 GB erweiterbar (Olares)",
          "Speicher und Anschlüsse: 2 TB NVMe, zweiter SSD-Steckplatz, Thunderbolt 5, 2.5 GbE, Wi-Fi 7, HDMI 2.1",
          "Preis auf olares.com/one: regulär $4,999; Feiertagspreis $4,699 bis 2027-01-04",
          "PromptQuorum hat keine Affiliate-Vereinbarung mit Olares und verdient mit dieser Seite nichts"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Kaufen, wenn / Verzichten, wenn",
        "anchor": "buy-skip-if"
      },
      {
        "label": "Zusammenfassung",
        "anchor": "tldr"
      },
      {
        "label": "Fazit",
        "anchor": "verdict"
      },
      {
        "label": "Kein Affiliate, keine Provision",
        "anchor": "no-affiliate"
      },
      {
        "label": "Spezifikationen",
        "anchor": "specs"
      },
      {
        "label": "Geprüfte Herstellerangaben",
        "anchor": "vendor-claims"
      },
      {
        "label": "Benchmarks von Olares",
        "anchor": "benchmarks"
      },
      {
        "label": "Berichte Dritter",
        "anchor": "reports"
      },
      {
        "label": "Bezugsquellen & aktueller Preis",
        "anchor": "where-to-buy"
      },
      {
        "label": "Alternativen",
        "anchor": "alternatives"
      },
      {
        "label": "So bewerten wir",
        "anchor": "methodology"
      },
      {
        "label": "FAQ",
        "anchor": "faq"
      }
    ],
    "snippetBlocks": [
      {
        "type": "one-sentence",
        "content": "Der Olares One ist ein kompakter KI-Desktop mit RTX 5090 Mobile (24 GB GDDR7), 96 GB DDR5 und Olares OS; der reguläre Preis ist $4,999 ($4,699 im Holiday Sale bis 2027-01-04)."
      },
      {
        "type": "plain-terms",
        "content": "Es ist ein kleiner, leiser PC, der fertig für lokale KI-Modelle verkauft wird. Seine Grafikkarte hat 24 GB schnellen Speicher; größere Modelle laufen teilweise im langsameren Arbeitsspeicher und sind dadurch deutlich langsamer. Wir haben ihn nicht getestet und verdienen nichts, wenn Sie ihn kaufen."
      }
    ],
    "sections": {
      "buyIfSkipIf": {
        "id": "buy-skip-if",
        "title": "Kaufen, wenn / Verzichten, wenn",
        "highlight": true,
        "content": "Kurze Entscheidungshilfe: Passt der Olares One zu Ihren Anforderungen? Einschätzung von PromptQuorum anhand der veröffentlichten Spezifikationen, kein Praxistest.",
        "items": [
          "**Kaufen Sie den Olares One, wenn:**",
          "Sie 24 GB GDDR7-VRAM in einem kleinen Desktop (320 × 197 × 55 mm, 2,15 kg) wollen, statt einen Tower zu bauen",
          "Sie ein fertiges Betriebssystem für lokale KI (Olares OS) bevorzugen, statt Treiber und Laufzeitumgebungen selbst zusammenzustellen",
          "Sie hauptsächlich Modelle bis etwa 30B bei 4 Bit nutzen, die vollständig in den VRAM passen",
          "Ihnen ein geringer Lärmpegel im Leerlauf wichtig ist (Olares gibt 19 dB im Leerlauf an)",
          "**Verzichten Sie auf den Olares One, wenn:**",
          "Ihr Hauptziel schnelle 70B-Inferenz ist – 24 GB VRAM erzwingen eine teilweise Auslagerung in den Arbeitsspeicher",
          "Sie den niedrigsten Preis pro GB VRAM suchen – eine gebrauchte Desktop-Grafikkarte kostet meist deutlich weniger, dafür bei mehr Platzbedarf und Lärm",
          "Sie vor dem Kauf unabhängig gemessene Benchmarks brauchen – die Werte von Olares sind eigene Tests, und wir haben kein Gerät getestet"
        ],
        "affiliateLinks": [
          {
            "label": "Olares-One-Produktseite →",
            "url": "https://www.olares.com/one",
            "productName": "Olares One",
            "productCategory": "AI Desktop",
            "priceRange": "$4,999 regular ($4,699 holiday price until 2027-01-04)"
          }
        ]
      },
      "tldr": {
        "id": "tldr",
        "title": "Kurzfassung (TL;DR)",
        "isTldr": true,
        "items": [
          "Olares One: Intel Core Ultra 9 275HX, RTX 5090 Mobile mit 24 GB GDDR7, 96 GB DDR5-5600 (auf 128 GB erweiterbar), 2 TB NVMe – Spezifikationen von olares.com/one",
          "Olares veröffentlicht eigene Benchmarks, etwa 93 Tokens/s für Qwen3.8-27B bei einer einzelnen Anfrage; siehe Abschnitt Benchmarks",
          "Preis auf olares.com/one: regulär $4,999; Feiertagspreis $4,699 ($300 Ersparnis) bis 2027-01-04",
          "Olares nannte uns per E-Mail außerdem 18–22 Tokens/s für Llama 3 70B (Q4_K_M) und unter 32 dB unter Volllast – keiner der beiden Werte steht auf der Produktseite, und wir konnten keinen überprüfen",
          "Einschätzung von PromptQuorum: 70B Q4_K_M erfordert bei 24 GB VRAM eine teilweise Auslagerung, daher sind einige wenige Tokens pro Sekunde realistischer als 18–22 (siehe den 70B-Ratgeber)",
          "Dies ist keine Affiliate-Seite: PromptQuorum hat keine Vereinbarung mit Olares, setzt keine Affiliate-Tags und erhält keine Provision"
        ]
      },
      "verdict": {
        "id": "verdict",
        "image": "/images/olares-one-desk.webp",
        "imageAlt": "Kompakter Olares-One-Desktop-Computer auf einem Schreibtisch",
        "imageCaption": "Olares One auf dem Schreibtisch (320 × 197 × 55 mm). Foto: Olares.",
        "title": "Fazit",
        "content": "**Der Olares One ist eine gut ausgestattete, kompakte Box für Menschen, die einen fertigen Desktop für lokale KI wollen und den regulären Preis von $4,999 akzeptieren ($4,699 bis 2027-01-04).** Seine 24 GB GDDR7-VRAM eignen sich für mittelgroße Modelle und schnelle Prompt-Verarbeitung; die 96 GB DDR5 schaffen zusätzliche Kapazität für 70B-Modelle, aber Kapazität ist nicht Geschwindigkeit – Schichten im Arbeitsspeicher laufen mit der DDR5-Bandbreite. Das stärkste Argument für das Gerät sind Komfort und Größe, nicht der Preis pro GB VRAM. Wir haben kein Gerät getestet; verstehen Sie dies daher als Einschätzung veröffentlichter Spezifikationen und behandeln Sie jeden Benchmark-Wert – von Olares oder von uns – als nicht verifiziert, bis ein unabhängiger Test ihn bestätigt."
      },
      "independence": {
        "id": "no-affiliate",
        "title": "Kein Affiliate, keine Provision",
        "highlight": true,
        "content": "**Dies ist keine Affiliate-Seite.** PromptQuorum hat keine Affiliate-Vereinbarung mit Olares, erhält für diese Seite weder Provision noch Honorar noch Zahlung und fügt keinem Link Affiliate-Parameter hinzu. Die Seite zum Olares One entstand, nachdem Olares uns mit Produktinformationen kontaktiert hatte; Olares selbst bezeichnet sein Preisangebot als „Partner-Angebot“ („partner quote“), doch das ist die Wortwahl von Olares und beschreibt keine Partnerschaft mit PromptQuorum.",
        "items": [
          "Links zu olares.com und shop.olares.com sind einfache Referenzlinks, mit denen PromptQuorum nichts verdient – ob Sie kaufen oder nicht",
          "Zahlen, die Olares uns geschickt hat, sind überall, wo sie vorkommen, als Herstellerangaben gekennzeichnet",
          "Widerspricht eine Herstellerangabe der eigenen Produktseite von Olares, zeigen wir beide und nennen, welche veröffentlicht ist"
        ]
      },
      "specs": {
        "id": "specs",
        "image": "/images/olares-one-cooling.webp",
        "imageAlt": "Explosionsdarstellung der internen Kühlung des Olares One",
        "imageCaption": "Interne Kühlung des Olares One, Illustration des Herstellers. Bild: Olares.",
        "title": "Spezifikationen des Olares One",
        "content": "**Vom Hersteller veröffentlichte Spezifikationen von olares.com/one.** Den dort genannten Preis finden Sie unter den Bezugsquellen.",
        "columns": [
          "Komponente",
          "Spezifikation (Olares)"
        ],
        "rows": [
          {
            "Komponente": "CPU",
            "Spezifikation (Olares)": "Intel Core Ultra 9 275HX, 24 Kerne, bis zu 5,4 GHz, 36 MB Cache"
          },
          {
            "Komponente": "GPU",
            "Spezifikation (Olares)": "NVIDIA GeForce RTX 5090 Mobile, 24 GB GDDR7, 175 W max. TGP"
          },
          {
            "Komponente": "Arbeitsspeicher",
            "Spezifikation (Olares)": "96 GB (2×48 GB) DDR5-5600, auf 128 GB erweiterbar"
          },
          {
            "Komponente": "Speicher",
            "Spezifikation (Olares)": "2 TB NVMe-SSD (PCIe 4.0), zweiter PCIe-SSD-Steckplatz"
          },
          {
            "Komponente": "Anschlüsse",
            "Spezifikation (Olares)": "1× Thunderbolt 5, 1× 2.5 GbE RJ45, 1× USB-A 3.2 Gen2, 1× HDMI 2.1"
          },
          {
            "Komponente": "Drahtlos",
            "Spezifikation (Olares)": "Wi-Fi 7, Bluetooth 5.4"
          },
          {
            "Komponente": "Größe und Gewicht",
            "Spezifikation (Olares)": "320 × 197 × 55 mm (etwa 3,5 L), 2,15 kg (3,1 kg mit Netzteil)"
          },
          {
            "Komponente": "Lärm (Labormesswert von Olares)",
            "Spezifikation (Olares)": "19 dB im Leerlauf; 38,8 dB bei voller Leistung (GPU 175 W + CPU 55 W), gemessen bei 25 °C und 0,5 m"
          },
          {
            "Komponente": "Leistung",
            "Spezifikation (Olares)": "330-W-Netzteil; 30 W Standby; GPU 95 W im Silent-Modus, 175 W im Performance-Modus"
          },
          {
            "Komponente": "Software",
            "Spezifikation (Olares)": "Olares OS (von Olares als Open Source beschrieben), kostenlose System-Updates"
          }
        ]
      },
      "vendorClaims": {
        "id": "vendor-claims",
        "title": "Geprüfte Herstellerangaben",
        "content": "**Olares hat uns diese Zahlen am 2026-10-31 per E-Mail geschickt. PromptQuorum hat keine davon nachvollzogen.** Die Tabelle stellt jede Angabe dem gegenüber, was Olares auf der eigenen Produktseite veröffentlicht, und der Einschätzung von PromptQuorum.",
        "columns": [
          "Herstellerangabe (E-Mail)",
          "Olares-Produktseite",
          "Status laut PromptQuorum"
        ],
        "rows": [
          {
            "Herstellerangabe (E-Mail)": "Llama 3 70B (Q4_K_M): etwa 18–22 Tokens/s dauerhaft",
            "Olares-Produktseite": "Kein Wert für Llama 3 70B; die veröffentlichten Benchmarks betreffen andere Modelle",
            "Status laut PromptQuorum": "Nicht verifiziert. Unsere Schätzung liegt niedriger: Ein 70B-Modell in Q4_K_M ist größer als 24 GB VRAM, daher läuft ein Teil aus dem DDR5-Arbeitsspeicher (etwa 2–4 Tokens/s im 70B-Ratgeber)"
          },
          {
            "Herstellerangabe (E-Mail)": "„96 GB Unified Memory“ mit der RTX 5090M",
            "Olares-Produktseite": "96 GB DDR5-Arbeitsspeicher plus separater 24 GB GDDR7-VRAM",
            "Status laut PromptQuorum": "Die Produktseite beschreibt getrennte Speicherbereiche, keinen Unified Memory"
          },
          {
            "Herstellerangabe (E-Mail)": "Unter 32 dB bei voller Dauerlast",
            "Olares-Produktseite": "19 dB im Leerlauf, 38,8 dB bei voller Leistung, unter 39 dB bei Maximallast (25 °C, 0,5 m)",
            "Status laut PromptQuorum": "Widerspricht dem veröffentlichten Wert; wir verwenden den Wert der Produktseite"
          },
          {
            "Herstellerangabe (E-Mail)": "deepseek-v4.1-flash-10.17 im Multi-Geräte-Einsatz mit lokaler Latenz unter einer Millisekunde",
            "Olares-Produktseite": "Weder ein solches Modell noch ein Latenzwert veröffentlicht",
            "Status laut PromptQuorum": "Nicht verifiziert: Wir konnten den Modellnamen nicht zuordnen, und eine Latenz unter einer Millisekunde ist für die Textgenerierung keine aussagekräftige Größe"
          }
        ]
      },
      "benchmarks": {
        "id": "benchmarks",
        "title": "Von Olares veröffentlichte Benchmarks",
        "content": "**Olares hat eigene Testergebnisse auf seiner [Benchmark-Seite](https://www.olares.com/benchmarks/hardware/olares-one) veröffentlicht.** Es sind Herstellermessungen vom November 2026, einzelne Anfrage, mit Speculative Decoding; PromptQuorum hat sie nicht nachgestellt.",
        "columns": [
          "Modell",
          "Engine und Format",
          "Tokens/s"
        ],
        "rows": [
          {
            "Modell": "Qwen3.8-27B",
            "Engine und Format": "llama.cpp, NVFP4 LOW",
            "Tokens/s": "93"
          },
          {
            "Modell": "Qwen3.8-27B",
            "Engine und Format": "llama.cpp, UD-Q4_K_XL",
            "Tokens/s": "71"
          },
          {
            "Modell": "Qwen3.8-Flash-Next",
            "Engine und Format": "Strata, Q2_0",
            "Tokens/s": "166"
          },
          {
            "Modell": "Qwen3.8-Flash-Next",
            "Engine und Format": "Strata, UD-IQ4_XS",
            "Tokens/s": "92"
          }
        ],
        "items": [
          "Das Tempo hängt von Modell und Engine ab; diese Werte zeigen nicht, wie schnell ein dichtes 70B-Modell läuft."
        ]
      },
      "reports": {
        "id": "reports",
        "title": "Was andere berichten",
        "content": "**Es gibt veröffentlichte Praxisberichte, aber nur wenige, und mindestens zwei nutzten von Olares gestellte Hardware.** PromptQuorum hat kein Gerät getestet und diese Beobachtungen nicht überprüft.",
        "items": [
          "[DB Tech](https://dbtechreviews.com/2025/11/14/olares-one-review-this-3k-personal-ai-server-with-rtx-5090-mobile-changes-everything/) (von Olares mit einem Gerät gesponsert, keine Barzahlung) berichtet etwa 125–130 Tokens/s mit GPT-OSS:20B",
          "[Mickhat](https://mickhat.xyz/blog/olares-one-daily-use/) (Gerät kostenlos erhalten und behalten) nutzte es eine Woche mit Windows: unter Volllast hörbar, kurze Spitze nahe 105 °C, danach 82–84 °C",
          "[Caschys Blog](https://stadt-bremerhaven.de/olares-one-ein-erster-eindruck-vom-lokalen-ki-rechner/) (erster Eindruck) findet die Hardware durchdacht, Software und Verwaltung aber an mehreren Stellen noch holprig"
        ]
      },
      "whereToBuy": {
        "id": "where-to-buy",
        "title": "Bezugsquellen & aktueller Preis",
        "content": "**Preise und Aktionen ändern sich – [prüfen Sie die aktuelle Shop-Seite](https://shop.olares.com/products/olares-one).** Preisstand 2026-12-13 laut olares.com/one (einzige Konfiguration).",
        "columns": [
          "Hinweis",
          "Angabe"
        ],
        "rows": [
          {
            "Hinweis": "Preis im Holiday Sale",
            "Angabe": "$4,699 USD, $300 Nachlass, ohne Code, endet 2027-01-04"
          },
          {
            "Hinweis": "Regulärer Preis",
            "Angabe": "$4,999 USD"
          },
          {
            "Hinweis": "Versand",
            "Angabe": "Lagerware: in der Regel innerhalb von 2 Werktagen ([Richtlinie](https://shop.olares.com/policies/shipping-policy))"
          },
          {
            "Hinweis": "Garantie",
            "Angabe": "2 Jahre beschränkte Hardware-Garantie ab Lieferung ([Richtlinie](https://shop.olares.com/pages/warranty-policy))"
          },
          {
            "Hinweis": "Rückgabe",
            "Angabe": "Verkauf endgültig; 7 Tage DOA-Tausch; 14 Tage EU-Widerruf ([Richtlinie](https://shop.olares.com/policies/refund-policy))"
          }
        ],
        "items": [
          "PromptQuorum verdient an keinem Kauf etwas: Die Links auf dieser Seite sind einfache Referenzlinks und tragen kein Affiliate-Tag.",
          "Prüfen Sie vor der Bestellung an der Kasse Endpreis, Versand, Steuern und Einfuhrabgaben."
        ],
        "affiliateLinks": [
          {
            "label": "Olares-Shop-Seite →",
            "url": "https://shop.olares.com/products/olares-one",
            "productName": "Olares One",
            "productCategory": "AI Desktop",
            "priceRange": "$4,999 regular ($4,699 holiday price until 2027-01-04)"
          }
        ]
      },
      "alternatives": {
        "id": "alternatives",
        "title": "Alternativen im Überblick",
        "content": "**Die passende Alternative hängt davon ab, ob Ihnen Größe, VRAM pro Dollar oder Speicherkapazität wichtiger ist.**",
        "items": [
          "**Sie wollen den meisten VRAM pro Dollar und akzeptieren einen Tower →** ein Desktop-GPU-Build; siehe den [Ratgeber zum GPU-Kauf](/de/power-local-llm/best-gpu-buying-guide-local-llm-2026) und den [Ratgeber zum Workstation-Aufbau](/de/power-local-llm/local-ai-workstation-build-guide).",
          "**Sie wollen große Modelle in einem einzigen Speicherpool →** ein Apple-Silicon-Mac mit viel Unified Memory; siehe [bester Mac für lokale KI](/de/power-local-llm/best-mac-for-local-ai-2026).",
          "**Sie wollen eine kleinere, günstigere Box für leichte Modelle →** ein Ryzen- oder Intel-Mini-PC; siehe [ASUS-Mini-PCs für lokale KI](/de/power-local-llm/asus-mini-pc-local-ai) und die [Mini-PC-Übersicht für Home Assistant](/de/smart-home/best-mini-pc-home-assistant-local-ai).",
          "**Sie fragen sich, was auf 24 GB passt →** der [Ratgeber zu 70B-Modellen auf Consumer-Hardware](/de/local-llms/70b-models-consumer-hardware), in dem auch der Olares One vorkommt."
        ]
      },
      "methodology": {
        "id": "methodology",
        "title": "So bewerten wir",
        "content": "**PromptQuorum hat keinen Olares One getestet.** Diese Seite trennt drei Arten von Informationen, damit Sie erkennen, was bestätigt ist.",
        "items": [
          "**Vom Hersteller veröffentlicht:** Spezifikationen, Lärmwerte, Preise und Benchmarks von olares.com sowie die Versand-, Garantie- und Erstattungsrichtlinien des Shops.",
          "**Herstellerangaben:** Zahlen, die Olares uns per E-Mail geschickt hat – als Angaben gezeigt, nie als Ergebnisse.",
          "**Einschätzung von PromptQuorum:** Überlegungen zu Modellgröße und Geschwindigkeit anhand von VRAM-Größe und Speicherbandbreite, keine Messung.",
          "**Berichte Dritter:** veröffentlichte Praxiseindrücke anderer, mit genannter Quelle und Hinweis auf kostenlos gestellte Hardware."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Was ist der Olares One?",
            "a": "Ein kompakter KI-Desktop-Rechner von Olares mit Intel Core Ultra 9 275HX, einer RTX 5090 Mobile mit 24 GB GDDR7, 96 GB DDR5-5600 und einer 2-TB-NVMe-SSD, auf dem Olares OS läuft."
          },
          {
            "q": "Was kostet der Olares One?",
            "a": "olares.com/one nennt einen regulären Preis von $4,999 und einen Feiertagspreis von $4,699 USD bis 2027-01-04. Es gibt eine Konfiguration."
          },
          {
            "q": "Kann der Olares One 70B-Modelle ausführen?",
            "a": "Ja, mit teilweiser Auslagerung. Ein 70B-Modell in Q4_K_M ist größer als die 24 GB VRAM, daher läuft ein Teil aus dem DDR5-Arbeitsspeicher. Die Schätzung von PromptQuorum liegt bei etwa 2–4 Tokens/s; Olares nannte per E-Mail 18–22 Tokens/s, was auf der Produktseite nicht veröffentlicht ist und was wir nicht verifizieren konnten."
          },
          {
            "q": "Wie laut ist der Olares One?",
            "a": "Olares veröffentlicht 19 dB im Leerlauf und 38,8 dB bei voller Leistung, gemessen bei 25 °C und 0,5 m. Eine E-Mail von Olares nannte unter 32 dB bei Volllast, was der Produktseite widerspricht."
          },
          {
            "q": "Ist dies eine Affiliate-Seite?",
            "a": "Nein. PromptQuorum hat keine Affiliate-Vereinbarung mit Olares, fügt Links keine Affiliate-Parameter hinzu und erhält für diese Seite weder Provision noch Honorar."
          },
          {
            "q": "Hat PromptQuorum den Olares One getestet?",
            "a": "Nein. Diese Seite nutzt vom Hersteller veröffentlichte Spezifikationen, eindeutig gekennzeichnete Herstellerangaben und Einschätzungen von PromptQuorum."
          },
          {
            "q": "Warum nennen manche Tests $2,999 als Preis für den Olares One?",
            "a": "$2,999 war der Preis der Kickstarter-Kampagne, angekündigt Ende 2025. Der reguläre Verkaufspreis liegt bei $4,999, der Feiertagspreis bis 2027-01-04 bei $4,699."
          },
          {
            "q": "Läuft Windows auf dem Olares One?",
            "a": "Ja. Olares dokumentiert eine Windows-VM, die die integrierte Intel-Grafik nutzt, sowie eine native Installation auf einer zweiten SSD oder anstelle von Olares OS, die die RTX 5090 Mobile nutzen kann."
          },
          {
            "q": "Lassen sich zwei Olares One zu einem Cluster verbinden?",
            "a": "Laut Olares ja, über Befehle in der Kommandozeile. Ein Cluster erhöht Speicher und Durchsatz für größere oder parallele Aufgaben; eine einzelne Aufgabe wird nicht doppelt so schnell."
          },
          {
            "q": "Welche Garantie- und Rückgabebedingungen gelten?",
            "a": "Olares nennt 2 Jahre beschränkte Hardware-Garantie, endgültigen Verkauf mit 7-tägigem Tausch bei Defekt ab Lieferung und 14 Tage Widerrufsrecht für EU-Bestellungen."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[70B-Modelle auf Consumer-Hardware](/de/local-llms/70b-models-consumer-hardware) — wo der Olares One im VRAM-Vergleich auftaucht",
          "[ASUS-Mini-PC für lokale KI](/de/power-local-llm/asus-mini-pc-local-ai) — kleinere Mini-PC-Alternativen",
          "[Bester GPU-Kaufratgeber für lokale LLMs](/de/power-local-llm/best-gpu-buying-guide-local-llm-2026) — VRAM pro Dollar",
          "[Beste Mini-PCs für Home Assistant + lokale KI](/de/smart-home/best-mini-pc-home-assistant-local-ai) — das Budget-Ende der Mini-PCs"
        ]
      }
    }
  },
  "es": {
    "freshness_tier": "semi_annual",
    "publishDate": "2026-10-31",
    "dateModified": "2026-12-13",
    "next_refresh_due": "2027-04-30",
    "current_hardware_mentioned": [
      "Olares One",
      "Intel Core Ultra 9 275HX",
      "NVIDIA GeForce RTX 5090 Mobile"
    ],
    designSkin: 'hub',
    "theme": "Decision & Comparison",
    "heroImage": "/images/olares-one-local-ai-review-hero-es.webp",
    affiliateDisclosure: true,
    "title": "Análisis del Olares One: sobremesa de IA compacto con RTX 5090 Mobile para LLM locales",
    "seoTitle": "Olares One: análisis del mini PC de IA con RTX 5090 Mobile, $4,999",
    "intro": "Su precio normal es $4,999; Olares fijó un precio navideño de $4,699 hasta el 2027-01-04. Esta página reúne las especificaciones publicadas por el fabricante, las cifras que Olares nos envió por correo electrónico —señaladas como afirmaciones del fabricante y contrastadas con la propia página de producto de Olares— y la lectura de PromptQuorum sobre lo que el equipo puede y no puede hacer. PromptQuorum no ha probado ninguna unidad, no tiene ningún acuerdo de afiliación con Olares y no gana nada con esta página.",
    "metaDescription": "Olares One: RTX 5090 Mobile 24 GB, 96 GB DDR5, $4,999 ($4,699 hasta el 2027-01-04). Specs, afirmaciones del fabricante, benchmarks y sin afiliación.",
    "twitterDescription": "Olares One: RTX 5090 Mobile (24 GB), Core Ultra 9 275HX, 96 GB DDR5, $4,999 ($4,699 hasta el 2027-01-04). Especificaciones, benchmarks del fabricante y un veredicto independiente, sin afiliación.",
    "readTime": "8 min de lectura",
    "educationalLevel": "Intermediate",
    "audience": "Compradores que valoran un sobremesa de IA local compacto y listo para usar para modelos de clase 30B y modelos de 70B con descarga parcial",
    "primaryTerm": "Olares One review",
    "targetKeywords": [
      "olares one review",
      "olares one price",
      "olares one rtx 5090 mobile",
      "olares one llama 70b",
      "olares os local ai"
    ],
    "leadAnswerBlock": "**El Olares One es un sobremesa de IA compacto con una RTX 5090 Mobile (24 GB GDDR7), 96 GB DDR5 y un SSD de 2 TB; la página oficial de Olares indica un precio normal de $4,999, con un precio navideño de $4,699 hasta el 2027-01-04.** Lectura de PromptQuorum de las especificaciones publicadas: los modelos de tamaño medio (de clase 30B a 4 bits) caben en la VRAM, mientras que los modelos de 70B solo funcionan con descarga parcial a la RAM del sistema. Olares nos envió por correo cifras más rápidas para 70B y un valor de ruido más bajo; ninguno aparece en su página de producto, por lo que los mostramos como afirmaciones del fabricante no verificadas. Esta no es una página de afiliación: PromptQuorum no tiene ningún acuerdo con Olares y no recibe comisión alguna. → [Página de producto del Olares One](https://www.olares.com/one)",
    "quickAnswerTop": {
      "es": {
        "question": "¿Es el Olares One un buen sobremesa de IA local?",
        "answer": "Es un equipo sólido y listo para usar si quieres 24 GB de VRAM GDDR7 rápida en un chasis pequeño y silencioso, y prefieres un sistema operativo ya preparado a montar un PC por piezas. Con modelos de 70B, los 24 GB de VRAM son el límite: parte del modelo se aloja en la RAM del sistema y la velocidad cae en picado. Olares publica benchmarks de varios modelos, pero ninguno de un modelo 70B.",
        "bullets": [
          "GPU: NVIDIA RTX 5090 Mobile, 24 GB GDDR7, TGP máximo de 175 W (Olares)",
          "CPU y RAM: Intel Core Ultra 9 275HX, 96 GB (2×48 GB) DDR5-5600, ampliables a 128 GB (Olares)",
          "Almacenamiento y puertos: 2 TB NVMe, segunda ranura para SSD, Thunderbolt 5, 2.5 GbE, Wi-Fi 7, HDMI 2.1",
          "Precio en olares.com/one: precio normal $4,999; precio navideño $4,699 hasta el 2027-01-04",
          "PromptQuorum no tiene ningún acuerdo de afiliación con Olares y no gana nada con esta página"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Comprar si / Descartar si",
        "anchor": "buy-skip-if"
      },
      {
        "label": "Resumen",
        "anchor": "tldr"
      },
      {
        "label": "Veredicto",
        "anchor": "verdict"
      },
      {
        "label": "Sin afiliación, sin comisión",
        "anchor": "no-affiliate"
      },
      {
        "label": "Especificaciones",
        "anchor": "specs"
      },
      {
        "label": "Afirmaciones del fabricante contrastadas",
        "anchor": "vendor-claims"
      },
      {
        "label": "Benchmarks de Olares",
        "anchor": "benchmarks"
      },
      {
        "label": "Informes de terceros",
        "anchor": "reports"
      },
      {
        "label": "Dónde comprar y precio actual",
        "anchor": "where-to-buy"
      },
      {
        "label": "Alternativas",
        "anchor": "alternatives"
      },
      {
        "label": "Cómo evaluamos",
        "anchor": "methodology"
      },
      {
        "label": "Preguntas frecuentes",
        "anchor": "faq"
      }
    ],
    "snippetBlocks": [
      {
        "type": "one-sentence",
        "content": "El Olares One es un sobremesa compacto para IA con RTX 5090 Mobile (24 GB GDDR7), 96 GB DDR5 y Olares OS; su precio normal es $4,999 ($4,699 en la oferta navideña hasta el 2027-01-04)."
      },
      {
        "type": "plain-terms",
        "content": "Es un PC pequeño y silencioso que se vende listo para ejecutar modelos de IA locales. Su tarjeta gráfica tiene 24 GB de memoria rápida; los modelos más grandes que eso pasan a la memoria principal, más lenta, y funcionan mucho más despacio. No lo hemos probado y no ganamos nada si lo compras."
      }
    ],
    "sections": {
      "buyIfSkipIf": {
        "id": "buy-skip-if",
        "title": "Comprar si / Descartar si",
        "highlight": true,
        "content": "Guía rápida de decisión: ¿encaja el Olares One con lo que necesitas? Es la lectura de PromptQuorum de las especificaciones publicadas, no una prueba práctica.",
        "items": [
          "**Compra el Olares One si:**",
          "Quieres 24 GB de VRAM GDDR7 en un sobremesa pequeño (320 × 197 × 55 mm, 2.15 kg) en lugar de montar una torre",
          "Quieres un sistema operativo de IA local ya preparado (Olares OS) en vez de montar tú mismo los controladores y los entornos de ejecución",
          "Ejecutas sobre todo modelos de hasta unos 30B a 4 bits, que caben enteros en la VRAM",
          "Valoras un ruido bajo en reposo (Olares publica 19 dB en reposo)",
          "**Descarta el Olares One si:**",
          "Tu objetivo principal es la inferencia rápida con 70B: 24 GB de VRAM obligan a una descarga parcial a la RAM del sistema",
          "Buscas el menor precio por GB de VRAM: una GPU de sobremesa de segunda mano suele costar mucho menos, a cambio de tamaño y ruido",
          "Necesitas benchmarks medidos de forma independiente antes de comprar: las cifras de Olares son pruebas propias y no hemos probado ninguna unidad"
        ],
        "affiliateLinks": [
          {
            "label": "Página de producto del Olares One →",
            "url": "https://www.olares.com/one",
            "productName": "Olares One",
            "productCategory": "AI Desktop",
            "priceRange": "$4,999 regular ($4,699 holiday price until 2027-01-04)"
          }
        ]
      },
      "tldr": {
        "id": "tldr",
        "title": "Resumen (TL;DR)",
        "isTldr": true,
        "items": [
          "Olares One: Intel Core Ultra 9 275HX, RTX 5090 Mobile con 24 GB GDDR7, 96 GB DDR5-5600 (ampliables a 128 GB), 2 TB NVMe — especificaciones de olares.com/one",
          "Olares publica benchmarks propios, por ejemplo 93 tokens/s con Qwen3.8-27B en una sola petición; consulta la sección de benchmarks",
          "Precio en olares.com/one: precio normal $4,999; precio navideño $4,699 (ahorro de $300) hasta el 2027-01-04",
          "Olares también envió por correo 18–22 tokens/s para Llama 3 70B (Q4_K_M) y menos de 32 dB a plena carga: ninguna de las dos cifras figura en su página de producto y no pudimos verificar ninguna",
          "Estimación de PromptQuorum: 70B Q4_K_M necesita descarga parcial con 24 GB de VRAM, por lo que unos pocos tokens por segundo es más realista que 18–22 (véase la guía de 70B)",
          "Esta no es una página de afiliación: PromptQuorum no tiene ningún acuerdo con Olares, no añade etiquetas de afiliado y no recibe comisión alguna"
        ]
      },
      "verdict": {
        "id": "verdict",
        "image": "/images/olares-one-desk.webp",
        "imageAlt": "Ordenador de sobremesa compacto Olares One sobre un escritorio",
        "imageCaption": "Olares One sobre un escritorio (320 × 197 × 55 mm). Foto: Olares.",
        "title": "Veredicto",
        "content": "**El Olares One es un equipo compacto y bien equipado para quien quiere un sobremesa de IA local listo para usar y acepta el precio normal de $4,999 ($4,699 hasta el 2027-01-04).** Sus 24 GB de VRAM GDDR7 sirven para modelos de tamaño medio y un procesamiento rápido de prompts; sus 96 GB de DDR5 añaden capacidad para modelos de 70B, pero capacidad no es velocidad: las capas alojadas en la RAM del sistema se ejecutan al ancho de banda de la DDR5. Su mejor argumento es la comodidad y el tamaño, no el precio por GB de VRAM. No hemos probado ninguna unidad, así que trata esto como una lectura de las especificaciones publicadas, y considera cualquier cifra de benchmark —de Olares o nuestra— como no verificada hasta que una prueba independiente la confirme."
      },
      "independence": {
        "id": "no-affiliate",
        "title": "Sin afiliación, sin comisión",
        "highlight": true,
        "content": "**Esta no es una página de afiliación.** PromptQuorum no tiene ningún acuerdo de afiliación con Olares, no recibe comisión, tarifa ni pago alguno por esta página y no añade parámetros de afiliado a ningún enlace. La página del Olares One se redactó después de que Olares se pusiera en contacto con nosotros con información del producto; el propio Olares llama a su oferta de precio «partner quote», pero esa es una expresión de Olares y no describe ninguna colaboración con PromptQuorum.",
        "items": [
          "Los enlaces a olares.com y shop.olares.com son enlaces de referencia simples que no reportan nada a PromptQuorum, compres o no",
          "Las cifras que nos envió Olares se señalan como afirmaciones del fabricante dondequiera que aparecen",
          "Cuando una afirmación del fabricante contradice la propia página de producto de Olares, mostramos ambas e indicamos cuál está publicada"
        ]
      },
      "specs": {
        "id": "specs",
        "image": "/images/olares-one-cooling.webp",
        "imageAlt": "Vista despiezada de la refrigeración interna del Olares One",
        "imageCaption": "Refrigeración interna del Olares One, ilustración del fabricante. Imagen: Olares.",
        "title": "Especificaciones del Olares One",
        "content": "**Especificaciones publicadas por el fabricante en olares.com/one.** El precio de esa página figura en Dónde comprar.",
        "columns": [
          "Componente",
          "Especificación (Olares)"
        ],
        "rows": [
          {
            "Componente": "CPU",
            "Especificación (Olares)": "Intel Core Ultra 9 275HX, 24 núcleos, hasta 5.4 GHz, 36 MB de caché"
          },
          {
            "Componente": "GPU",
            "Especificación (Olares)": "NVIDIA GeForce RTX 5090 Mobile, 24 GB GDDR7, TGP máx. de 175 W"
          },
          {
            "Componente": "Memoria",
            "Especificación (Olares)": "96 GB (2×48 GB) DDR5-5600, ampliables a 128 GB"
          },
          {
            "Componente": "Almacenamiento",
            "Especificación (Olares)": "SSD NVMe de 2 TB (PCIe 4.0), segunda ranura para SSD PCIe"
          },
          {
            "Componente": "Puertos",
            "Especificación (Olares)": "1× Thunderbolt 5, 1× 2.5 GbE RJ45, 1× USB-A 3.2 Gen2, 1× HDMI 2.1"
          },
          {
            "Componente": "Conectividad inalámbrica",
            "Especificación (Olares)": "Wi-Fi 7, Bluetooth 5.4"
          },
          {
            "Componente": "Tamaño y peso",
            "Especificación (Olares)": "320 × 197 × 55 mm (unos 3.5 L), 2.15 kg (3.1 kg con la fuente de alimentación)"
          },
          {
            "Componente": "Ruido (cifra del laboratorio de Olares)",
            "Especificación (Olares)": "19 dB en reposo; 38.8 dB a plena potencia (GPU 175 W + CPU 55 W), medido a 25 °C y 0.5 m"
          },
          {
            "Componente": "Alimentación",
            "Especificación (Olares)": "Fuente de alimentación de 330 W; 30 W en espera; GPU a 95 W en modo silencioso, 175 W en modo rendimiento"
          },
          {
            "Componente": "Software",
            "Especificación (Olares)": "Olares OS (descrito por Olares como de código abierto), actualizaciones del sistema gratuitas"
          }
        ]
      },
      "vendorClaims": {
        "id": "vendor-claims",
        "title": "Afirmaciones del fabricante contrastadas",
        "content": "**Olares nos envió estas cifras por correo electrónico el 2026-10-31. PromptQuorum no ha reproducido ninguna.** La tabla compara cada afirmación con lo que Olares publica en su propia página de producto y con la estimación de PromptQuorum.",
        "columns": [
          "Afirmación del fabricante (correo)",
          "Página de producto de Olares",
          "Estado según PromptQuorum"
        ],
        "rows": [
          {
            "Afirmación del fabricante (correo)": "Llama 3 70B (Q4_K_M): unos 18–22 tokens/s sostenidos",
            "Página de producto de Olares": "Sin cifra para Llama 3 70B; los benchmarks publicados son de otros modelos",
            "Estado según PromptQuorum": "No verificado. Nuestra estimación es menor: un modelo 70B en Q4_K_M es más grande que los 24 GB de VRAM, por lo que parte se ejecuta desde la RAM del sistema DDR5 (unos 2–4 tokens/s en la guía de 70B)"
          },
          {
            "Afirmación del fabricante (correo)": "«96 GB de memoria unificada» con la RTX 5090M",
            "Página de producto de Olares": "96 GB de RAM del sistema DDR5 más 24 GB de VRAM GDDR7 independientes",
            "Estado según PromptQuorum": "La página de producto describe reservas de memoria separadas, no memoria unificada"
          },
          {
            "Afirmación del fabricante (correo)": "Menos de 32 dB a plena carga continua",
            "Página de producto de Olares": "19 dB en reposo, 38.8 dB a plena potencia, menos de 39 dB a carga máxima (25 °C, 0.5 m)",
            "Estado según PromptQuorum": "Contradice la cifra publicada; usamos el valor de la página de producto"
          },
          {
            "Afirmación del fabricante (correo)": "Despliegue multiunidad de deepseek-v4.1-flash-10.17 con latencia local inferior al milisegundo",
            "Página de producto de Olares": "No se publica ningún modelo ni cifra de latencia de ese tipo",
            "Estado según PromptQuorum": "No verificado: no pudimos identificar el nombre del modelo, y una latencia inferior al milisegundo no es una cifra con sentido para la generación de texto"
          }
        ]
      },
      "benchmarks": {
        "id": "benchmarks",
        "title": "Benchmarks publicados por Olares",
        "content": "**Olares ha publicado sus propios resultados en su [web de benchmarks](https://www.olares.com/benchmarks/hardware/olares-one).** Son mediciones del fabricante de noviembre de 2026, una sola petición, con decodificación especulativa; PromptQuorum no las ha reproducido.",
        "columns": [
          "Modelo",
          "Motor y formato",
          "Tokens/s"
        ],
        "rows": [
          {
            "Modelo": "Qwen3.8-27B",
            "Motor y formato": "llama.cpp, NVFP4 LOW",
            "Tokens/s": "93"
          },
          {
            "Modelo": "Qwen3.8-27B",
            "Motor y formato": "llama.cpp, UD-Q4_K_XL",
            "Tokens/s": "71"
          },
          {
            "Modelo": "Qwen3.8-Flash-Next",
            "Motor y formato": "Strata, Q2_0",
            "Tokens/s": "166"
          },
          {
            "Modelo": "Qwen3.8-Flash-Next",
            "Motor y formato": "Strata, UD-IQ4_XS",
            "Tokens/s": "92"
          }
        ],
        "items": [
          "La velocidad depende del modelo y del motor; estas cifras no indican lo rápido que va un modelo 70B denso."
        ]
      },
      "reports": {
        "id": "reports",
        "title": "Lo que cuentan otros",
        "content": "**Hay informes de uso publicados, pero son pocos y al menos dos usaron hardware cedido por Olares.** PromptQuorum no ha probado ninguna unidad ni ha verificado estas observaciones.",
        "items": [
          "[DB Tech](https://dbtechreviews.com/2025/11/14/olares-one-review-this-3k-personal-ai-server-with-rtx-5090-mobile-changes-everything/) (patrocinado con una unidad de Olares, sin pago en efectivo) informa de unos 125–130 tokens/s con GPT-OSS:20B",
          "[Mickhat](https://mickhat.xyz/blog/olares-one-daily-use/) (unidad gratuita que conservó) lo usó una semana con Windows: audible a plena carga, un pico breve cercano a 105 °C y después 82–84 °C",
          "[Caschy's Blog](https://stadt-bremerhaven.de/olares-one-ein-erster-eindruck-vom-lokalen-ki-rechner/) (primera impresión, en alemán) ve el hardware bien pensado, pero el software y su administración aún ásperos en varios puntos"
        ]
      },
      "whereToBuy": {
        "id": "where-to-buy",
        "title": "Dónde comprar y precio actual",
        "content": "**Los precios y promociones cambian: [consulta la página de la tienda](https://shop.olares.com/products/olares-one).** Precio a fecha 2026-12-13 según olares.com/one (una sola configuración).",
        "columns": [
          "Indicador",
          "Orientación"
        ],
        "rows": [
          {
            "Indicador": "Precio en oferta",
            "Orientación": "$4,699 USD, $300 de rebaja, sin código, termina el 2027-01-04"
          },
          {
            "Indicador": "Precio normal",
            "Orientación": "$4,999 USD"
          },
          {
            "Indicador": "Envío",
            "Orientación": "Pedidos en stock: normalmente en 2 días hábiles ([política](https://shop.olares.com/policies/shipping-policy))"
          },
          {
            "Indicador": "Garantía",
            "Orientación": "Garantía limitada de hardware de 2 años desde la entrega ([política](https://shop.olares.com/pages/warranty-policy))"
          },
          {
            "Indicador": "Devoluciones",
            "Orientación": "Venta final; cambio DOA en 7 días; desistimiento UE de 14 días ([política](https://shop.olares.com/policies/refund-policy))"
          }
        ],
        "items": [
          "PromptQuorum no gana nada con ninguna compra: los enlaces de esta página son enlaces de referencia simples y no llevan etiqueta de afiliado.",
          "Confirma el precio final, el envío, los impuestos y los aranceles al pagar, antes de pedir."
        ],
        "affiliateLinks": [
          {
            "label": "Página de la tienda de Olares →",
            "url": "https://shop.olares.com/products/olares-one",
            "productName": "Olares One",
            "productCategory": "AI Desktop",
            "priceRange": "$4,999 regular ($4,699 holiday price until 2027-01-04)"
          }
        ]
      },
      "alternatives": {
        "id": "alternatives",
        "title": "Alternativas a considerar",
        "content": "**La mejor alternativa depende de si priorizas el tamaño, la VRAM por dólar o la capacidad de memoria.**",
        "items": [
          "**Quieres la mayor VRAM por dólar y aceptas una torre →** un equipo con GPU de sobremesa; consulta la [guía de compra de GPU](/es/power-local-llm/best-gpu-buying-guide-local-llm-2026) y la [guía para montar una estación de trabajo](/es/power-local-llm/local-ai-workstation-build-guide).",
          "**Quieres modelos grandes en una sola reserva de memoria →** un Mac con Apple Silicon y mucha memoria unificada; consulta [el mejor Mac para IA local](/es/power-local-llm/best-mac-for-local-ai-2026).",
          "**Quieres una caja más pequeña y barata para modelos ligeros →** un mini PC Ryzen o Intel; consulta [mini PC de ASUS para IA local](/es/power-local-llm/asus-mini-pc-local-ai) y la [comparativa de mini PC para Home Assistant](/es/smart-home/best-mini-pc-home-assistant-local-ai).",
          "**Te preguntas qué cabe en 24 GB →** la [guía de modelos de 70B en hardware de consumo](/es/local-llms/70b-models-consumer-hardware), que incluye el Olares One."
        ]
      },
      "methodology": {
        "id": "methodology",
        "title": "Cómo evaluamos",
        "content": "**PromptQuorum no ha probado ningún Olares One.** Esta página separa tres tipos de información para que puedas ver qué está confirmado.",
        "items": [
          "**Publicado por el fabricante:** especificaciones, cifras de ruido, precios y benchmarks de olares.com, y las políticas de envío, garantía y reembolso de la tienda.",
          "**Afirmaciones del fabricante:** cifras que Olares nos envió por correo, mostradas como afirmaciones y nunca como resultados.",
          "**Estimación de PromptQuorum:** razonamiento sobre qué modelos caben y a qué velocidad, a partir del tamaño de la VRAM y del ancho de banda de memoria; no es una medición.",
          "**Informes de terceros:** impresiones de uso publicadas por otros, con la fuente y el aviso de hardware gratuito."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Qué es el Olares One?",
            "a": "Un ordenador de sobremesa compacto para IA de Olares con un Intel Core Ultra 9 275HX, una RTX 5090 Mobile con 24 GB GDDR7, 96 GB DDR5-5600 y un SSD NVMe de 2 TB, que funciona con Olares OS."
          },
          {
            "q": "¿Cuánto cuesta el Olares One?",
            "a": "olares.com/one indica un precio normal de $4,999, con un precio navideño de $4,699 USD hasta el 2027-01-04. Hay una sola configuración."
          },
          {
            "q": "¿Puede el Olares One ejecutar modelos de 70B?",
            "a": "Sí, con descarga parcial. Un modelo 70B en Q4_K_M es más grande que los 24 GB de VRAM, por lo que parte se ejecuta desde la RAM del sistema DDR5. La estimación de PromptQuorum es de unos 2–4 tokens/s; Olares envió por correo 18–22 tokens/s, cifra que no figura en su página de producto y que no pudimos verificar."
          },
          {
            "q": "¿Cuánto ruido hace el Olares One?",
            "a": "Olares publica 19 dB en reposo y 38.8 dB a plena potencia, medidos a 25 °C y 0.5 m. Un correo de Olares indicó menos de 32 dB a plena carga, lo cual contradice la página de producto."
          },
          {
            "q": "¿Es esta una página de afiliación?",
            "a": "No. PromptQuorum no tiene ningún acuerdo de afiliación con Olares, no añade parámetros de afiliado a los enlaces y no recibe comisión ni tarifa alguna por esta página."
          },
          {
            "q": "¿Probó PromptQuorum el Olares One?",
            "a": "No. Esta página se basa en especificaciones publicadas por el fabricante, afirmaciones del fabricante claramente señaladas y estimaciones de PromptQuorum."
          },
          {
            "q": "¿Por qué algunas reseñas dicen que el Olares One cuesta $2,999?",
            "a": "$2,999 fue el precio de la campaña de Kickstarter anunciada a finales de 2025. El precio de venta normal es $4,999, con un precio navideño de $4,699 hasta el 2027-01-04."
          },
          {
            "q": "¿Puede el Olares One ejecutar Windows?",
            "a": "Sí. Olares documenta una máquina virtual con Windows, que usa los gráficos integrados de Intel, y una instalación nativa en un segundo SSD o en lugar de Olares OS, que puede usar la RTX 5090 Mobile."
          },
          {
            "q": "¿Se pueden unir dos Olares One en un clúster?",
            "a": "Según Olares, sí, mediante la línea de comandos. El clúster suma memoria y rendimiento total para cargas mayores o paralelas; no duplica la velocidad de una sola tarea."
          },
          {
            "q": "¿Qué garantía y devoluciones se aplican?",
            "a": "Olares indica garantía limitada de hardware de 2 años, venta final con cambio en 7 días si llega defectuoso y derecho de desistimiento de 14 días para pedidos en la UE."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Modelos de 70B en hardware de consumo](/es/local-llms/70b-models-consumer-hardware) — dónde aparece el Olares One en la comparativa de VRAM",
          "[Mini PC de ASUS para IA local](/es/power-local-llm/asus-mini-pc-local-ai) — alternativas más pequeñas en formato mini PC",
          "[Guía de compra de GPU para LLM locales](/es/power-local-llm/best-gpu-buying-guide-local-llm-2026) — VRAM por dólar",
          "[Mejores mini PC para Home Assistant + IA local](/es/smart-home/best-mini-pc-home-assistant-local-ai) — el extremo económico de los mini PC"
        ]
      }
    }
  },
  "fr": {
    "freshness_tier": "semi_annual",
    "publishDate": "2026-10-31",
    "dateModified": "2026-12-13",
    "next_refresh_due": "2027-04-30",
    "current_hardware_mentioned": [
      "Olares One",
      "Intel Core Ultra 9 275HX",
      "NVIDIA GeForce RTX 5090 Mobile"
    ],
    designSkin: 'hub',
    "theme": "Decision & Comparison",
    "heroImage": "/images/olares-one-local-ai-review-hero-fr.webp",
    affiliateDisclosure: true,
    "title": "Test de l'Olares One : mini-PC IA compact avec RTX 5090 Mobile pour LLM locaux",
    "seoTitle": "Olares One : mini-PC IA RTX 5090 Mobile, $4,999",
    "intro": "Le prix normal est de $4,999 ; Olares a fixé un prix des fêtes de $4,699 jusqu'au 2027-01-04. Cette page rassemble les spécifications publiées par le fabricant, les chiffres qu'Olares nous a envoyés par e-mail — présentés comme des affirmations du fabricant et confrontés à la page produit d'Olares — ainsi qu'une lecture PromptQuorum de ce que la machine peut et ne peut pas faire. PromptQuorum n'a pas testé d'exemplaire, n'a aucun accord d'affiliation avec Olares et ne gagne rien avec cette page.",
    "metaDescription": "Test Olares One : RTX 5090 Mobile 24 GB, 96 GB DDR5, $4,999 ($4,699 jusqu'au 2027-01-04). Fiche, affirmations du fabricant, benchmarks, sans affiliation.",
    "twitterDescription": "Olares One : RTX 5090 Mobile (24 GB), Core Ultra 9 275HX, 96 GB DDR5, $4,999 ($4,699 jusqu'au 2027-01-04). Spécifications, benchmarks du fabricant et avis indépendant, sans affiliation.",
    "readTime": "8 min de lecture",
    "educationalLevel": "Intermediate",
    "audience": "Acheteurs qui comparent un PC de bureau IA compact et prêt à l'emploi pour des modèles de classe 30B et des modèles 70B partiellement déportés",
    "primaryTerm": "Olares One review",
    "targetKeywords": [
      "olares one review",
      "olares one price",
      "olares one rtx 5090 mobile",
      "olares one llama 70b",
      "olares os local ai"
    ],
    "leadAnswerBlock": "**L'Olares One est un PC de bureau IA compact avec une RTX 5090 Mobile (24 GB GDDR7), 96 GB de DDR5 et un SSD de 2 TB ; la page officielle d'Olares indique un prix normal de $4,999, avec un prix des fêtes de $4,699 jusqu'au 2027-01-04.** Lecture de PromptQuorum des spécifications publiées : les modèles de taille moyenne (environ classe 30B en 4 bits) tiennent dans la VRAM, tandis que les modèles 70B ne fonctionnent qu'avec un déport partiel vers la RAM système. Olares nous a envoyé par e-mail des chiffres plus rapides pour le 70B et un niveau sonore plus bas ; aucun des deux ne figure sur sa page produit, nous les présentons donc comme des affirmations du fabricant non vérifiées. Ceci n'est pas une page d'affiliation — PromptQuorum n'a aucun accord avec Olares et ne perçoit aucune commission. → [Page produit Olares One](https://www.olares.com/one)",
    "quickAnswerTop": {
      "fr": {
        "question": "L'Olares One est-il un bon PC IA local ?",
        "answer": "C'est une machine solide et prête à l'emploi si vous voulez 24 GB de VRAM GDDR7 rapide dans un petit boîtier silencieux et préférez un système packagé à l'assemblage d'un PC. Pour les modèles 70B, les 24 GB de VRAM sont la limite : une partie du modèle reste dans la RAM système, et la vitesse chute fortement. Olares publie des benchmarks pour plusieurs modèles, mais aucun pour un modèle 70B.",
        "bullets": [
          "GPU : NVIDIA RTX 5090 Mobile, 24 GB GDDR7, TGP maximal de 175 W (Olares)",
          "CPU et RAM : Intel Core Ultra 9 275HX, 96 GB (2×48 GB) DDR5-5600, extensibles à 128 GB (Olares)",
          "Stockage et ports : NVMe de 2 TB, second emplacement SSD, Thunderbolt 5, 2.5 GbE, Wi-Fi 7, HDMI 2.1",
          "Prix sur olares.com/one : prix normal $4,999 ; prix des fêtes $4,699 jusqu'au 2027-01-04",
          "PromptQuorum n'a aucun accord d'affiliation avec Olares et ne gagne rien avec cette page"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "À acheter si / À éviter si",
        "anchor": "buy-skip-if"
      },
      {
        "label": "L'essentiel en bref",
        "anchor": "tldr"
      },
      {
        "label": "Verdict",
        "anchor": "verdict"
      },
      {
        "label": "Sans affiliation, sans commission",
        "anchor": "no-affiliate"
      },
      {
        "label": "Spécifications",
        "anchor": "specs"
      },
      {
        "label": "Affirmations du fabricant vérifiées",
        "anchor": "vendor-claims"
      },
      {
        "label": "Benchmarks d'Olares",
        "anchor": "benchmarks"
      },
      {
        "label": "Retours de tiers",
        "anchor": "reports"
      },
      {
        "label": "Où acheter et prix actuel",
        "anchor": "where-to-buy"
      },
      {
        "label": "Alternatives",
        "anchor": "alternatives"
      },
      {
        "label": "Notre méthode d'évaluation",
        "anchor": "methodology"
      },
      {
        "label": "FAQ",
        "anchor": "faq"
      }
    ],
    "snippetBlocks": [
      {
        "type": "one-sentence",
        "content": "L'Olares One est un ordinateur IA de bureau compact avec RTX 5090 Mobile (24 GB GDDR7), 96 GB de DDR5 et Olares OS ; prix normal $4,999 ($4,699 pendant la vente des fêtes jusqu'au 2027-01-04)."
      },
      {
        "type": "plain-terms",
        "content": "C'est un petit PC silencieux vendu prêt à faire tourner des modèles d'IA en local. Sa carte graphique dispose de 24 GB de mémoire rapide ; les modèles plus volumineux débordent dans la mémoire principale, plus lente, et tournent bien moins vite. Nous ne l'avons pas testé et nous ne gagnons rien si vous l'achetez."
      }
    ],
    "sections": {
      "buyIfSkipIf": {
        "id": "buy-skip-if",
        "title": "À acheter si / À éviter si",
        "highlight": true,
        "content": "Guide de décision rapide — l'Olares One correspond-il à vos besoins ? Lecture de PromptQuorum des spécifications publiées, et non un test pratique.",
        "items": [
          "**Achetez l'Olares One si :**",
          "Vous voulez 24 GB de VRAM GDDR7 dans un petit PC de bureau (320 × 197 × 55 mm, 2.15 kg) plutôt que de monter une tour",
          "Vous voulez un système d'exploitation IA local clé en main (Olares OS) plutôt que d'assembler vous-même pilotes et environnements d'exécution",
          "Vous utilisez surtout des modèles jusqu'à environ 30B en 4 bits, qui tiennent entièrement dans la VRAM",
          "Vous tenez à un faible bruit au repos (Olares indique 19 dB au repos)",
          "**Évitez l'Olares One si :**",
          "Votre objectif principal est l'inférence rapide en 70B — 24 GB de VRAM imposent un déport partiel vers la RAM système",
          "Vous voulez le prix par GB de VRAM le plus bas — un GPU de bureau d'occasion coûte généralement bien moins cher, au prix de l'encombrement et du bruit",
          "Vous voulez des benchmarks mesurés de façon indépendante avant d'acheter — les chiffres d'Olares sont ses propres tests et nous n'avons testé aucun exemplaire"
        ],
        "affiliateLinks": [
          {
            "label": "Page produit Olares One →",
            "url": "https://www.olares.com/one",
            "productName": "Olares One",
            "productCategory": "AI Desktop",
            "priceRange": "$4,999 regular ($4,699 holiday price until 2027-01-04)"
          }
        ]
      },
      "tldr": {
        "id": "tldr",
        "title": "En bref (TL;DR)",
        "isTldr": true,
        "items": [
          "Olares One : Intel Core Ultra 9 275HX, RTX 5090 Mobile avec 24 GB GDDR7, 96 GB DDR5-5600 (extensibles à 128 GB), NVMe de 2 TB — spécifications tirées de olares.com/one",
          "Olares publie ses propres benchmarks, par exemple 93 tokens/s avec Qwen3.8-27B sur une seule requête ; voir la section benchmarks",
          "Prix sur olares.com/one : prix normal $4,999 ; prix des fêtes $4,699 ($300 d'économie) jusqu'au 2027-01-04",
          "Olares a également indiqué par e-mail 18–22 tokens/s pour Llama 3 70B (Q4_K_M) et moins de 32 dB à pleine charge — aucun de ces chiffres ne figure sur sa page produit, et nous n'avons pu vérifier ni l'un ni l'autre",
          "Estimation PromptQuorum : le 70B Q4_K_M nécessite un déport partiel avec 24 GB de VRAM, donc quelques tokens par seconde sont plus réalistes que 18–22 (voir le guide du 70B)",
          "Ceci n'est pas une page d'affiliation : PromptQuorum n'a aucun accord avec Olares, n'ajoute aucune balise d'affiliation et ne perçoit aucune commission"
        ]
      },
      "verdict": {
        "id": "verdict",
        "image": "/images/olares-one-desk.webp",
        "imageAlt": "Ordinateur de bureau compact Olares One posé sur un bureau",
        "imageCaption": "Olares One sur un bureau (320 × 197 × 55 mm). Photo : Olares.",
        "title": "Verdict",
        "content": "**L'Olares One est une machine compacte bien dotée, pour ceux qui veulent un PC IA local prêt à l'emploi et acceptent le tarif normal de $4,999 ($4,699 jusqu'au 2027-01-04).** Ses 24 GB de VRAM GDDR7 conviennent aux modèles de taille moyenne et au traitement rapide des prompts ; ses 96 GB de DDR5 ajoutent de la capacité pour les modèles 70B, mais capacité ne signifie pas vitesse — les couches conservées dans la RAM système tournent à la bande passante de la DDR5. Son principal atout est la praticité et le format, pas le prix par GB de VRAM. Nous n'avons pas testé d'exemplaire : considérez ceci comme une lecture de spécifications publiées, et tenez tout chiffre de benchmark — celui d'Olares comme le nôtre — pour non vérifié tant qu'un test indépendant ne l'a pas confirmé."
      },
      "independence": {
        "id": "no-affiliate",
        "title": "Sans affiliation, sans commission",
        "highlight": true,
        "content": "**Ceci n'est pas une page d'affiliation.** PromptQuorum n'a aucun accord d'affiliation avec Olares, ne reçoit ni commission, ni rémunération, ni paiement pour cette page et n'ajoute aucun paramètre d'affiliation aux liens. La page sur l'Olares One a été rédigée après qu'Olares nous a contactés avec des informations produit ; Olares qualifie lui-même son offre tarifaire de « partner quote », mais c'est la formulation d'Olares et elle ne décrit aucun partenariat avec PromptQuorum.",
        "items": [
          "Les liens vers olares.com et shop.olares.com sont de simples liens de référence qui ne rapportent rien à PromptQuorum, que vous achetiez ou non",
          "Les chiffres que nous a envoyés Olares sont signalés comme affirmations du fabricant partout où ils apparaissent",
          "Lorsqu'une affirmation du fabricant contredit la page produit d'Olares, nous montrons les deux et indiquons laquelle est publiée"
        ]
      },
      "specs": {
        "id": "specs",
        "image": "/images/olares-one-cooling.webp",
        "imageAlt": "Vue éclatée du refroidissement interne de l'Olares One",
        "imageCaption": "Refroidissement interne de l'Olares One, illustration du fabricant. Image : Olares.",
        "title": "Spécifications de l'Olares One",
        "content": "**Spécifications publiées par le fabricant sur olares.com/one.** Le prix affiché sur cette page figure dans Où acheter.",
        "columns": [
          "Composant",
          "Spécification (Olares)"
        ],
        "rows": [
          {
            "Composant": "CPU",
            "Spécification (Olares)": "Intel Core Ultra 9 275HX, 24 cœurs, jusqu'à 5.4 GHz, 36 MB de cache"
          },
          {
            "Composant": "GPU",
            "Spécification (Olares)": "NVIDIA GeForce RTX 5090 Mobile, 24 GB GDDR7, 175 W TGP max"
          },
          {
            "Composant": "Mémoire",
            "Spécification (Olares)": "96 GB (2×48 GB) DDR5-5600, extensibles à 128 GB"
          },
          {
            "Composant": "Stockage",
            "Spécification (Olares)": "SSD NVMe de 2 TB (PCIe 4.0), second emplacement SSD PCIe"
          },
          {
            "Composant": "Ports",
            "Spécification (Olares)": "1× Thunderbolt 5, 1× 2.5 GbE RJ45, 1× USB-A 3.2 Gen2, 1× HDMI 2.1"
          },
          {
            "Composant": "Sans fil",
            "Spécification (Olares)": "Wi-Fi 7, Bluetooth 5.4"
          },
          {
            "Composant": "Dimensions et poids",
            "Spécification (Olares)": "320 × 197 × 55 mm (environ 3.5 L), 2.15 kg (3.1 kg avec l'alimentation)"
          },
          {
            "Composant": "Bruit (mesure en laboratoire d'Olares)",
            "Spécification (Olares)": "19 dB au repos ; 38.8 dB à pleine puissance (GPU 175 W + CPU 55 W), mesuré à 25 °C et 0.5 m"
          },
          {
            "Composant": "Alimentation",
            "Spécification (Olares)": "Alimentation de 330 W ; 30 W en veille ; GPU 95 W en mode silencieux, 175 W en mode performance"
          },
          {
            "Composant": "Logiciel",
            "Spécification (Olares)": "Olares OS (décrit par Olares comme open source), mises à jour système gratuites"
          }
        ]
      },
      "vendorClaims": {
        "id": "vendor-claims",
        "title": "Affirmations du fabricant vérifiées",
        "content": "**Olares nous a envoyé ces chiffres par e-mail le 2026-10-31. PromptQuorum n'en a reproduit aucun.** Le tableau confronte chaque affirmation à ce qu'Olares publie sur sa propre page produit et à l'estimation de PromptQuorum.",
        "columns": [
          "Affirmation du fabricant (e-mail)",
          "Page produit d'Olares",
          "Statut PromptQuorum"
        ],
        "rows": [
          {
            "Affirmation du fabricant (e-mail)": "Llama 3 70B (Q4_K_M) : environ 18–22 tokens/s en continu",
            "Page produit d'Olares": "Aucun chiffre pour Llama 3 70B ; les benchmarks publiés portent sur d'autres modèles",
            "Statut PromptQuorum": "Non vérifié. Notre estimation est plus basse : un modèle 70B en Q4_K_M dépasse les 24 GB de VRAM, une partie tourne donc depuis la RAM système DDR5 (environ 2–4 tokens/s dans le guide du 70B)"
          },
          {
            "Affirmation du fabricant (e-mail)": "« 96 GB de mémoire unifiée » avec la RTX 5090M",
            "Page produit d'Olares": "96 GB de RAM système DDR5 plus 24 GB de VRAM GDDR7 distincts",
            "Statut PromptQuorum": "La page produit décrit des pools de mémoire séparés, pas une mémoire unifiée"
          },
          {
            "Affirmation du fabricant (e-mail)": "Moins de 32 dB à pleine charge continue",
            "Page produit d'Olares": "19 dB au repos, 38.8 dB à pleine puissance, moins de 39 dB à charge maximale (25 °C, 0.5 m)",
            "Statut PromptQuorum": "Contredit le chiffre publié ; nous retenons celui de la page produit"
          },
          {
            "Affirmation du fabricant (e-mail)": "Déploiement multi-unités deepseek-v4.1-flash-10.17 avec une latence locale inférieure à la milliseconde",
            "Page produit d'Olares": "Aucun modèle ni chiffre de latence de ce type publié",
            "Statut PromptQuorum": "Non vérifié : nous n'avons pas pu identifier le nom du modèle, et une latence inférieure à la milliseconde n'est pas un chiffre pertinent pour la génération de texte"
          }
        ]
      },
      "benchmarks": {
        "id": "benchmarks",
        "title": "Benchmarks publiés par Olares",
        "content": "**Olares a publié ses propres résultats sur son [site de benchmarks](https://www.olares.com/benchmarks/hardware/olares-one).** Il s'agit de mesures du fabricant de novembre 2026, une seule requête, avec décodage spéculatif ; PromptQuorum ne les a pas reproduites.",
        "columns": [
          "Modèle",
          "Moteur et format",
          "Tokens/s"
        ],
        "rows": [
          {
            "Modèle": "Qwen3.8-27B",
            "Moteur et format": "llama.cpp, NVFP4 LOW",
            "Tokens/s": "93"
          },
          {
            "Modèle": "Qwen3.8-27B",
            "Moteur et format": "llama.cpp, UD-Q4_K_XL",
            "Tokens/s": "71"
          },
          {
            "Modèle": "Qwen3.8-Flash-Next",
            "Moteur et format": "Strata, Q2_0",
            "Tokens/s": "166"
          },
          {
            "Modèle": "Qwen3.8-Flash-Next",
            "Moteur et format": "Strata, UD-IQ4_XS",
            "Tokens/s": "92"
          }
        ],
        "items": [
          "La vitesse dépend du modèle et du moteur ; ces chiffres n'indiquent pas la vitesse d'un modèle 70B dense."
        ]
      },
      "reports": {
        "id": "reports",
        "title": "Ce que d'autres rapportent",
        "content": "**Des retours d'usage sont publiés, mais ils sont rares et au moins deux utilisaient un matériel fourni par Olares.** PromptQuorum n'a testé aucun exemplaire et n'a pas vérifié ces observations.",
        "items": [
          "[DB Tech](https://dbtechreviews.com/2025/11/14/olares-one-review-this-3k-personal-ai-server-with-rtx-5090-mobile-changes-everything/) (sponsorisé par Olares avec un exemplaire, sans paiement en argent) rapporte environ 125–130 tokens/s avec GPT-OSS:20B",
          "[Mickhat](https://mickhat.xyz/blog/olares-one-daily-use/) (exemplaire offert et conservé) l'a utilisé une semaine sous Windows : audible à pleine charge, pic bref proche de 105 °C, puis 82–84 °C",
          "[Caschy's Blog](https://stadt-bremerhaven.de/olares-one-ein-erster-eindruck-vom-lokalen-ki-rechner/) (première impression, en allemand) juge le matériel bien conçu, mais le logiciel et son administration encore rugueux par endroits"
        ]
      },
      "whereToBuy": {
        "id": "where-to-buy",
        "title": "Où acheter et prix actuel",
        "content": "**Les prix et promotions changent — [consultez la page de la boutique](https://shop.olares.com/products/olares-one).** Prix au 2026-12-13 d'après olares.com/one (configuration unique).",
        "columns": [
          "Indicateur",
          "Précisions"
        ],
        "rows": [
          {
            "Indicateur": "Prix en promo",
            "Précisions": "$4,699 USD, $300 de remise, sans code, jusqu'au 2027-01-04"
          },
          {
            "Indicateur": "Prix normal",
            "Précisions": "$4,999 USD"
          },
          {
            "Indicateur": "Livraison",
            "Précisions": "Articles en stock : en général sous 2 jours ouvrés ([politique](https://shop.olares.com/policies/shipping-policy))"
          },
          {
            "Indicateur": "Garantie",
            "Précisions": "Garantie matérielle limitée de 2 ans à compter de la livraison ([politique](https://shop.olares.com/pages/warranty-policy))"
          },
          {
            "Indicateur": "Retours",
            "Précisions": "Vente définitive ; échange DOA 7 jours ; rétractation UE 14 jours ([politique](https://shop.olares.com/policies/refund-policy))"
          }
        ],
        "items": [
          "PromptQuorum ne gagne rien sur aucun achat : les liens de cette page sont de simples liens de référence et ne comportent aucune balise d'affiliation.",
          "Vérifiez au paiement le prix final, la livraison, les taxes et les droits d'importation avant de commander."
        ],
        "affiliateLinks": [
          {
            "label": "Page de la boutique Olares →",
            "url": "https://shop.olares.com/products/olares-one",
            "productName": "Olares One",
            "productCategory": "AI Desktop",
            "priceRange": "$4,999 regular ($4,699 holiday price until 2027-01-04)"
          }
        ]
      },
      "alternatives": {
        "id": "alternatives",
        "title": "Alternatives à envisager",
        "content": "**La bonne alternative dépend de ce que vous privilégiez : le format, la VRAM par dollar ou la capacité mémoire.**",
        "items": [
          "**Vous voulez le plus de VRAM par dollar et acceptez une tour →** un PC monté avec un GPU de bureau ; voir le [guide d'achat des GPU](/fr/power-local-llm/best-gpu-buying-guide-local-llm-2026) et le [guide de montage d'une station de travail](/fr/power-local-llm/local-ai-workstation-build-guide).",
          "**Vous voulez de grands modèles dans un seul pool de mémoire →** un Mac Apple Silicon avec beaucoup de mémoire unifiée ; voir [le meilleur Mac pour l'IA locale](/fr/power-local-llm/best-mac-for-local-ai-2026).",
          "**Vous voulez une machine plus petite et moins chère pour des modèles légers →** un mini-PC Ryzen ou Intel ; voir [les mini-PC ASUS pour l'IA locale](/fr/power-local-llm/asus-mini-pc-local-ai) et le [comparatif de mini-PC pour Home Assistant](/fr/smart-home/best-mini-pc-home-assistant-local-ai).",
          "**Vous vous demandez ce qui tient dans 24 GB →** le [guide des modèles 70B sur matériel grand public](/fr/local-llms/70b-models-consumer-hardware), qui inclut l'Olares One."
        ]
      },
      "methodology": {
        "id": "methodology",
        "title": "Notre méthode d'évaluation",
        "content": "**PromptQuorum n'a pas testé d'Olares One.** Cette page distingue trois types d'informations afin que vous voyiez ce qui est confirmé.",
        "items": [
          "**Publié par le fabricant :** spécifications, niveaux sonores, prix et benchmarks d'olares.com, ainsi que les politiques de livraison, de garantie et de remboursement de la boutique.",
          "**Affirmations du fabricant :** chiffres qu'Olares nous a envoyés par e-mail — présentés comme des affirmations, jamais comme des résultats.",
          "**Estimation PromptQuorum :** raisonnement sur la capacité à charger un modèle et sur la vitesse, à partir de la taille de la VRAM et de la bande passante mémoire, et non une mesure.",
          "**Retours de tiers :** impressions d'usage publiées par d'autres, avec la source et la mention du matériel offert."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Qu'est-ce que l'Olares One ?",
            "a": "Un ordinateur IA de bureau compact d'Olares, avec un Intel Core Ultra 9 275HX, une RTX 5090 Mobile avec 24 GB GDDR7, 96 GB de DDR5-5600 et un SSD NVMe de 2 TB, sous Olares OS."
          },
          {
            "q": "Combien coûte l'Olares One ?",
            "a": "olares.com/one indique un prix normal de $4,999, avec un prix des fêtes de $4,699 USD jusqu'au 2027-01-04. Il existe une seule configuration."
          },
          {
            "q": "L'Olares One peut-il faire tourner des modèles 70B ?",
            "a": "Oui, avec un déport partiel. Un modèle 70B en Q4_K_M dépasse les 24 GB de VRAM, une partie tourne donc depuis la RAM système DDR5. L'estimation de PromptQuorum est d'environ 2–4 tokens/s ; Olares a indiqué par e-mail 18–22 tokens/s, un chiffre absent de sa page produit et que nous n'avons pas pu vérifier."
          },
          {
            "q": "Quel est le niveau sonore de l'Olares One ?",
            "a": "Olares publie 19 dB au repos et 38.8 dB à pleine puissance, mesurés à 25 °C et 0.5 m. Un e-mail d'Olares indiquait moins de 32 dB à pleine charge, ce qui contredit la page produit."
          },
          {
            "q": "S'agit-il d'une page d'affiliation ?",
            "a": "Non. PromptQuorum n'a aucun accord d'affiliation avec Olares, n'ajoute aucun paramètre d'affiliation aux liens et ne perçoit ni commission ni rémunération pour cette page."
          },
          {
            "q": "PromptQuorum a-t-il testé l'Olares One ?",
            "a": "Non. Cette page s'appuie sur les spécifications publiées par le fabricant, sur des affirmations du fabricant clairement signalées et sur des estimations de PromptQuorum."
          },
          {
            "q": "Pourquoi certains tests annoncent-ils $2,999 pour l'Olares One ?",
            "a": "$2,999 était le prix de la campagne Kickstarter annoncée fin 2025. Le prix de vente normal est de $4,999, avec un prix des fêtes de $4,699 jusqu'au 2027-01-04."
          },
          {
            "q": "L'Olares One peut-il faire tourner Windows ?",
            "a": "Oui. Olares documente une machine virtuelle Windows, qui utilise le circuit graphique Intel intégré, et une installation native sur un second SSD ou à la place d'Olares OS, qui peut utiliser la RTX 5090 Mobile."
          },
          {
            "q": "Peut-on mettre deux Olares One en cluster ?",
            "a": "Oui selon Olares, en ligne de commande. Le cluster ajoute de la mémoire et du débit pour des charges plus grandes ou parallèles ; il ne double pas la vitesse d'une seule tâche."
          },
          {
            "q": "Quelles conditions de garantie et de retour ?",
            "a": "Olares indique une garantie matérielle limitée de 2 ans, une vente définitive avec échange sous 7 jours en cas de défaut à la livraison et un droit de rétractation de 14 jours pour l'UE."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Modèles 70B sur matériel grand public](/fr/local-llms/70b-models-consumer-hardware) — où l'Olares One apparaît dans la comparaison de VRAM",
          "[Mini-PC ASUS pour l'IA locale](/fr/power-local-llm/asus-mini-pc-local-ai) — alternatives en mini-PC plus compacts",
          "[Guide d'achat des meilleurs GPU pour LLM locaux](/fr/power-local-llm/best-gpu-buying-guide-local-llm-2026) — la VRAM par dollar",
          "[Les meilleurs mini-PC pour Home Assistant + IA locale](/fr/smart-home/best-mini-pc-home-assistant-local-ai) — l'entrée de gamme des mini-PC"
        ]
      }
    }
  },
  "ja": {
    "freshness_tier": "semi_annual",
    "publishDate": "2026-10-31",
    "dateModified": "2026-12-13",
    "next_refresh_due": "2027-04-30",
    "current_hardware_mentioned": [
      "Olares One",
      "Intel Core Ultra 9 275HX",
      "NVIDIA GeForce RTX 5090 Mobile"
    ],
    designSkin: 'hub',
    "theme": "Decision & Comparison",
    "heroImage": "/images/olares-one-local-ai-review-hero-ja.webp",
    affiliateDisclosure: true,
    "title": "Olares One レビュー：ローカルLLM向けのコンパクトなRTX 5090 Mobile搭載AIデスクトップ",
    "seoTitle": "Olares One レビュー：RTX 5090 Mobile搭載AIボックス、$4,999",
    "intro": "Olares Oneは、コンパクトなデスクトップ型AIコンピューターです（容積はOlares自身の公表値で3.5 L）。ノートPC向けのNVIDIA RTX 5090 Mobile（24 GB GDDR7）、Intel Core Ultra 9 275HX、96 GB DDR5-5600（Olaresによると128 GBまで増設可能）、2 TB NVMe SSDを搭載し、Olares OSで動作します。通常価格は$4,999で、Olaresは2027-01-04までのホリデー価格を$4,699に設定しています。本ページでは、メーカーが公開している仕様、Olaresがメールで送ってきた数値（ベンダー主張と明記し、Olares自身の製品ページと照合）、そしてこのボックスにできること・できないことについてのPromptQuorumの見解をまとめています。PromptQuorumは実機をテストしておらず、Olaresとのアフィリエイト契約もなく、本ページから収益を得ていません。",
    "metaDescription": "Olares Oneレビュー：RTX 5090 Mobile 24 GB、DDR5 96 GB、$4,999（2027-01-04までは$4,699）。仕様、ベンダー主張、ベンチマーク。アフィリエイトなし。",
    "twitterDescription": "Olares One：RTX 5090 Mobile（24 GB）、Core Ultra 9 275HX、96 GB DDR5、$4,999（2027-01-04までは$4,699）。仕様、メーカーのベンチマーク、アフィリエイトに依存しない評価。",
    "readTime": "読了目安 8分",
    "educationalLevel": "Intermediate",
    "audience": "30Bクラスのモデルや、一部をオフロードして動かす70Bモデル向けに、コンパクトで完成品のローカルAIデスクトップを検討している購入者",
    "primaryTerm": "Olares One review",
    "targetKeywords": [
      "olares one review",
      "olares one price",
      "olares one rtx 5090 mobile",
      "olares one llama 70b",
      "olares os local ai"
    ],
    "leadAnswerBlock": "**Olares Oneは、RTX 5090 Mobile（24 GB GDDR7）、96 GB DDR5、2 TB SSDを搭載したコンパクトなAIデスクトップで、公式のOlaresページの通常価格は$4,999で、2027-01-04まではホリデー価格$4,699です。** 公開仕様に基づくPromptQuorumの見立てでは、中規模モデル（4ビットで約30Bクラス）はVRAMに収まり、70Bモデルはシステムメモリへの部分オフロードを伴う場合にのみ動作します。Olaresはより高速な70Bの数値と、より低い騒音値をメールで送ってきましたが、どちらも製品ページには記載がないため、未検証のベンダー主張として掲載しています。本ページはアフィリエイトページではありません。PromptQuorumはOlaresと契約を結んでおらず、手数料も受け取っていません。→ [Olares One 製品ページ](https://www.olares.com/one)",
    "quickAnswerTop": {
      "ja": {
        "question": "Olares OneはローカルAI向けデスクトップとして優れているか？",
        "answer": "小型で静かな筐体に高速なGDDR7のVRAMを24 GB載せたい人、PCを自作するよりパッケージ化されたOSを選びたい人にとっては、完成度の高いボックスです。70Bモデルでは24 GBのVRAMが限界となり、モデルの一部がシステムメモリに置かれるため、速度は大きく落ちます。Olaresは複数モデルのベンチマークを公開していますが、70Bモデルのものはありません。",
        "bullets": [
          "GPU：NVIDIA RTX 5090 Mobile、24 GB GDDR7、最大TGP 175 W（Olares）",
          "CPUとメモリ：Intel Core Ultra 9 275HX、96 GB（2×48 GB）DDR5-5600、128 GBまで増設可能（Olares）",
          "ストレージとポート：2 TB NVMe、2基目のSSDスロット、Thunderbolt 5、2.5 GbE、Wi-Fi 7、HDMI 2.1",
          "olares.com/oneの価格：通常$4,999、ホリデー価格$4,699（2027-01-04まで）",
          "PromptQuorumはOlaresとアフィリエイト契約を結んでおらず、本ページから収益を得ていません"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "こんな人は買い／見送り",
        "anchor": "buy-skip-if"
      },
      {
        "label": "TL;DR",
        "anchor": "tldr"
      },
      {
        "label": "総評",
        "anchor": "verdict"
      },
      {
        "label": "アフィリエイトなし、手数料なし",
        "anchor": "no-affiliate"
      },
      {
        "label": "仕様",
        "anchor": "specs"
      },
      {
        "label": "検証したベンダー主張",
        "anchor": "vendor-claims"
      },
      {
        "label": "Olaresのベンチマーク",
        "anchor": "benchmarks"
      },
      {
        "label": "第三者の報告",
        "anchor": "reports"
      },
      {
        "label": "購入先と現在の価格",
        "anchor": "where-to-buy"
      },
      {
        "label": "代替製品",
        "anchor": "alternatives"
      },
      {
        "label": "評価方法",
        "anchor": "methodology"
      },
      {
        "label": "FAQ",
        "anchor": "faq"
      }
    ],
    "snippetBlocks": [
      {
        "type": "one-sentence",
        "content": "Olares OneはRTX 5090 Mobile（24 GB GDDR7）、96 GB DDR5、Olares OSを備えた小型デスクトップAIコンピューターで、通常価格は$4,999です（2027-01-04までのホリデーセールは$4,699）。"
      },
      {
        "type": "plain-terms",
        "content": "ローカルAIモデルをすぐに動かせる状態で販売されている、小型で静かなPCです。グラフィックスカードには高速なメモリが24 GB載っており、それを超える大きさのモデルは低速なメインメモリにあふれ、動作がずっと遅くなります。私たちは実機をテストしておらず、購入されても収益は得ません。"
      }
    ],
    "sections": {
      "buyIfSkipIf": {
        "id": "buy-skip-if",
        "title": "こんな人は買い／見送り",
        "highlight": true,
        "content": "Olares Oneはあなたのニーズに合うか、簡単な判断ガイドです。公開仕様に基づくPromptQuorumの見解であり、実機テストの結果ではありません。",
        "items": [
          "**次のような人はOlares Oneを買う：**",
          "タワー型PCを組む代わりに、小型のデスクトップ（320 × 197 × 55 mm、2.15 kg）で24 GBのGDDR7 VRAMを使いたい",
          "ドライバーやランタイムを自分で組み合わせるのではなく、パッケージ化されたローカルAI向けOS（Olares OS）を使いたい",
          "主に4ビットでおよそ30Bまでのモデルを動かし、すべてがVRAMに収まる使い方をする",
          "アイドル時の静音性を重視する（Olaresはアイドル時19 dBと公表）",
          "**次のような人はOlares Oneを見送る：**",
          "70Bの高速推論が最大の目的 — 24 GBのVRAMではシステムメモリへの部分オフロードが避けられない",
          "VRAM 1 GBあたりの価格を最小にしたい — 中古のデスクトップ用GPUのほうが通常ははるかに安い（その代わりサイズと騒音は大きくなる）",
          "購入前に独立して測定されたベンチマークが必要な場合（Olaresの数値は自社テストで、私たちは実機をテストしていません）"
        ],
        "affiliateLinks": [
          {
            "label": "Olares One 製品ページ →",
            "url": "https://www.olares.com/one",
            "productName": "Olares One",
            "productCategory": "AI Desktop",
            "priceRange": "$4,999 regular ($4,699 holiday price until 2027-01-04)"
          }
        ]
      },
      "tldr": {
        "id": "tldr",
        "title": "要点(TL;DR)",
        "isTldr": true,
        "items": [
          "Olares One：Intel Core Ultra 9 275HX、24 GB GDDR7のRTX 5090 Mobile、96 GB DDR5-5600（128 GBまで増設可能）、2 TB NVMe — 仕様はolares.com/oneより",
          "Olaresは自社ベンチマークを公開しています。例：Qwen3.8-27Bの単一リクエストで93 tokens/s。ベンチマークの節を参照してください",
          "olares.com/oneの価格：通常$4,999、ホリデー価格$4,699（$300引き、2027-01-04まで）",
          "Olaresはまた、Llama 3 70B（Q4_K_M）で18〜22 tokens/s、フルロード時に32 dB未満とメールで伝えてきた — どちらの数値も製品ページには記載がなく、私たちはどちらも検証できなかった",
          "PromptQuorumの推定：24 GBのVRAMでは70B Q4_K_Mに部分オフロードが必要で、18〜22よりも毎秒数トークンのほうが現実的（70Bガイドを参照）",
          "本ページはアフィリエイトページではありません。PromptQuorumはOlaresと契約を結んでおらず、アフィリエイトタグも付けず、手数料も受け取っていません"
        ]
      },
      "verdict": {
        "id": "verdict",
        "image": "/images/olares-one-desk.webp",
        "imageAlt": "机の上に置かれたコンパクトなデスクトップPC、Olares One",
        "imageCaption": "机の上のOlares One（320 × 197 × 55 mm）。写真：Olares",
        "title": "総評",
        "content": "**Olares Oneは、完成品のローカルAIデスクトップを求め、通常価格$4,999（2027-01-04までは$4,699）を受け入れられる人に向けた、仕様の充実したコンパクトなボックスです。** 24 GBのGDDR7 VRAMは中規模モデルと高速なプロンプト処理に向いています。96 GBのDDR5は70Bモデルのための容量を加えますが、容量は速度ではありません — システムメモリに置かれたレイヤーはDDR5の帯域幅で動作します。最大の魅力は利便性とサイズであり、VRAM 1 GBあたりの価格ではありません。私たちは実機をテストしていないため、本ページは公開仕様の読み解きとして扱ってください。また、Olaresのものでも私たちのものでも、ベンチマークの数値は第三者のテストで確認されるまで未検証として扱ってください。"
      },
      "independence": {
        "id": "no-affiliate",
        "title": "アフィリエイトなし、手数料なし",
        "highlight": true,
        "content": "**本ページはアフィリエイトページではありません。** PromptQuorumはOlaresとアフィリエイト契約を結んでおらず、本ページについて手数料・報酬・支払いを一切受け取らず、どのリンクにもアフィリエイト用パラメーターを付けていません。Olares Oneのページは、Olaresから製品情報の連絡を受けて作成しました。Olares自身は価格提示を「partner quote」と呼んでいますが、これはOlaresの用語であり、PromptQuorumとの提携関係を示すものではありません。",
        "items": [
          "olares.comおよびshop.olares.comへのリンクは単なる参照用リンクであり、購入の有無にかかわらずPromptQuorumには何の収益ももたらしません",
          "Olaresから送られてきた数値は、掲載箇所のすべてでベンダー主張と明記しています",
          "ベンダー主張がOlares自身の製品ページと食い違う場合は、両方を示し、どちらが公開されているかを明記します"
        ]
      },
      "specs": {
        "id": "specs",
        "image": "/images/olares-one-cooling.webp",
        "imageAlt": "Olares Oneの内部冷却構造の分解図",
        "imageCaption": "Olares Oneの内部冷却構造（メーカー提供のイラスト）。画像：Olares",
        "title": "Olares One の仕様",
        "content": "**olares.com/oneでメーカーが公開している仕様です。** 同ページの価格は「購入先と現在の価格」に記載しています。",
        "columns": [
          "コンポーネント",
          "仕様（Olares）"
        ],
        "rows": [
          {
            "コンポーネント": "CPU",
            "仕様（Olares）": "Intel Core Ultra 9 275HX、24コア、最大5.4 GHz、36 MBキャッシュ"
          },
          {
            "コンポーネント": "GPU",
            "仕様（Olares）": "NVIDIA GeForce RTX 5090 Mobile、24 GB GDDR7、最大TGP 175 W"
          },
          {
            "コンポーネント": "メモリ",
            "仕様（Olares）": "96 GB（2×48 GB）DDR5-5600、128 GBまで増設可能"
          },
          {
            "コンポーネント": "ストレージ",
            "仕様（Olares）": "2 TB NVMe SSD（PCIe 4.0）、2基目のPCIe SSDスロット"
          },
          {
            "コンポーネント": "ポート",
            "仕様（Olares）": "Thunderbolt 5 ×1、2.5 GbE RJ45 ×1、USB-A 3.2 Gen2 ×1、HDMI 2.1 ×1"
          },
          {
            "コンポーネント": "ワイヤレス",
            "仕様（Olares）": "Wi-Fi 7、Bluetooth 5.4"
          },
          {
            "コンポーネント": "サイズと重量",
            "仕様（Olares）": "320 × 197 × 55 mm（約3.5 L）、2.15 kg（電源アダプター込みで3.1 kg）"
          },
          {
            "コンポーネント": "騒音（Olaresのラボ測定値）",
            "仕様（Olares）": "アイドル時19 dB、フルパワー時38.8 dB（GPU 175 W + CPU 55 W）、25 °C・0.5 mで測定"
          },
          {
            "コンポーネント": "電源",
            "仕様（Olares）": "330 W電源アダプター、待機時30 W、GPUはサイレントモードで95 W、パフォーマンスモードで175 W"
          },
          {
            "コンポーネント": "ソフトウェア",
            "仕様（Olares）": "Olares OS（Olaresはオープンソースと説明）、システムアップデートは無料"
          }
        ]
      },
      "vendorClaims": {
        "id": "vendor-claims",
        "title": "検証したベンダー主張",
        "content": "**Olaresは2026-10-31に、以下の数値をメールで送ってきました。PromptQuorumはそのいずれも再現していません。** この表では、各主張をOlaresが自社の製品ページで公開している内容、およびPromptQuorumの推定と並べて示しています。",
        "columns": [
          "ベンダー主張（メール）",
          "Olares製品ページ",
          "PromptQuorumの判定"
        ],
        "rows": [
          {
            "ベンダー主張（メール）": "Llama 3 70B（Q4_K_M）：継続して約18〜22 tokens/s",
            "Olares製品ページ": "Llama 3 70Bの数値なし。公開ベンチマークは別のモデルが対象",
            "PromptQuorumの判定": "未検証。私たちの推定はこれより低い：Q4_K_Mの70Bモデルは24 GBのVRAMより大きく、一部はDDR5のシステムメモリから動作する（70Bガイドでは約2〜4 tokens/s）"
          },
          {
            "ベンダー主張（メール）": "RTX 5090Mと「96 GBのユニファイドメモリ」",
            "Olares製品ページ": "96 GBのDDR5システムメモリと、別に24 GBのGDDR7 VRAM",
            "PromptQuorumの判定": "製品ページはユニファイドメモリではなく、別々のメモリプールと説明している"
          },
          {
            "ベンダー主張（メール）": "継続的なフルロード時に32 dB未満",
            "Olares製品ページ": "アイドル時19 dB、フルパワー時38.8 dB、最大負荷時39 dB未満（25 °C、0.5 m）",
            "PromptQuorumの判定": "公開されている数値と矛盾する。私たちは製品ページの数値を採用する"
          },
          {
            "ベンダー主張（メール）": "deepseek-v4.1-flash-10.17のマルチユニット展開、ミリ秒未満のローカルレイテンシ",
            "Olares製品ページ": "そのようなモデルやレイテンシの数値は公開されていない",
            "PromptQuorumの判定": "未検証：モデル名を特定できず、ミリ秒未満のレイテンシはテキスト生成において意味のある数値ではない"
          }
        ]
      },
      "benchmarks": {
        "id": "benchmarks",
        "title": "Olaresが公開しているベンチマーク",
        "content": "**Olaresは自社の[ベンチマークサイト](https://www.olares.com/benchmarks/hardware/olares-one)でテスト結果を公開しています。** 2026年11月のメーカー測定で、単一リクエスト、投機的デコーディング使用です。PromptQuorumは再現していません。",
        "columns": [
          "モデル",
          "エンジンと形式",
          "Tokens/s"
        ],
        "rows": [
          {
            "モデル": "Qwen3.8-27B",
            "エンジンと形式": "llama.cpp, NVFP4 LOW",
            "Tokens/s": "93"
          },
          {
            "モデル": "Qwen3.8-27B",
            "エンジンと形式": "llama.cpp, UD-Q4_K_XL",
            "Tokens/s": "71"
          },
          {
            "モデル": "Qwen3.8-Flash-Next",
            "エンジンと形式": "Strata, Q2_0",
            "Tokens/s": "166"
          },
          {
            "モデル": "Qwen3.8-Flash-Next",
            "エンジンと形式": "Strata, UD-IQ4_XS",
            "Tokens/s": "92"
          }
        ],
        "items": [
          "速度はモデルとエンジンによって変わります。この結果は、密な70Bモデルの速度を示すものではありません。"
        ]
      },
      "reports": {
        "id": "reports",
        "title": "第三者の報告",
        "content": "**公開されている使用レポートは少数で、少なくとも2件はOlaresが提供した機器を使っています。** PromptQuorumは実機をテストしておらず、これらの内容を検証していません。",
        "items": [
          "[DB Tech](https://dbtechreviews.com/2025/11/14/olares-one-review-this-3k-personal-ai-server-with-rtx-5090-mobile-changes-everything/)（Olaresが機器を提供するスポンサー形式、金銭の支払いなし）はGPT-OSS:20Bで約125〜130 tokens/sと報告",
          "[Mickhat](https://mickhat.xyz/blog/olares-one-daily-use/)（無償提供で返却不要）はWindowsで1週間使用：フルロードで動作音が聞こえ、一時的に105 °C近く、その後82〜84 °C",
          "[Caschy's Blog](https://stadt-bremerhaven.de/olares-one-ein-erster-eindruck-vom-lokalen-ki-rechner/)（ドイツ語の第一印象）は、ハードウェアはよく考えられているが、ソフトウェアと管理操作は粗い部分があると指摘"
        ]
      },
      "whereToBuy": {
        "id": "where-to-buy",
        "title": "購入先と現在の価格",
        "content": "**価格やキャンペーンは変わります。[ショップページを確認してください](https://shop.olares.com/products/olares-one)。** 2026-12-13時点のolares.com/oneの価格です（構成は1種類）。",
        "columns": [
          "項目",
          "ガイダンス"
        ],
        "rows": [
          {
            "項目": "ホリデーセール価格",
            "ガイダンス": "$4,699 USD（$300引き、コード不要、2027-01-04まで）"
          },
          {
            "項目": "通常価格",
            "ガイダンス": "$4,999 USD"
          },
          {
            "項目": "配送",
            "ガイダンス": "在庫品は通常2営業日以内に発送（[配送ポリシー](https://shop.olares.com/policies/shipping-policy)）"
          },
          {
            "項目": "保証",
            "ガイダンス": "配達日から2年間の限定ハードウェア保証（[保証ポリシー](https://shop.olares.com/pages/warranty-policy)）"
          },
          {
            "項目": "返品",
            "ガイダンス": "原則返品不可。初期不良は7日以内に交換。EUは14日の撤回権（[返金ポリシー](https://shop.olares.com/policies/refund-policy)）"
          }
        ],
        "items": [
          "PromptQuorumは、どの購入からも収益を得ません。本ページのリンクは単なる参照用リンクで、アフィリエイトタグは付いていません。",
          "注文前に、決済画面で最終価格、送料、税金、輸入関税を確認してください。"
        ],
        "affiliateLinks": [
          {
            "label": "Olares ショップページ →",
            "url": "https://shop.olares.com/products/olares-one",
            "productName": "Olares One",
            "productCategory": "AI Desktop",
            "priceRange": "$4,999 regular ($4,699 holiday price until 2027-01-04)"
          }
        ]
      },
      "alternatives": {
        "id": "alternatives",
        "title": "検討したい代替製品",
        "content": "**どの代替製品が適しているかは、サイズ、ドルあたりのVRAM、メモリ容量のどれを重視するかによって決まります。**",
        "items": [
          "**ドルあたりのVRAMを最大にしたい、タワー型でも構わない →** デスクトップ用GPUで組むPC。[GPU購入ガイド](/ja/power-local-llm/best-gpu-buying-guide-local-llm-2026)と[ワークステーション構築ガイド](/ja/power-local-llm/local-ai-workstation-build-guide)を参照。",
          "**大きなモデルを単一のメモリプールで動かしたい →** 大容量のユニファイドメモリを備えたApple Silicon搭載Mac。[ローカルAI向けのおすすめMac](/ja/power-local-llm/best-mac-for-local-ai-2026)を参照。",
          "**軽量なモデル向けに、より小さく安価なボックスが欲しい →** RyzenまたはIntel搭載のミニPC。[ローカルAI向けASUSミニPC](/ja/power-local-llm/asus-mini-pc-local-ai)と[Home Assistant向けミニPCまとめ](/ja/smart-home/best-mini-pc-home-assistant-local-ai)を参照。",
          "**24 GBに何が収まるのか知りたい →** [コンシューマー向けハードウェアで動かす70Bモデルのガイド](/ja/local-llms/70b-models-consumer-hardware)。Olares Oneも掲載しています。"
        ]
      },
      "methodology": {
        "id": "methodology",
        "title": "評価方法",
        "content": "**PromptQuorumはOlares Oneをテストしていません。** 本ページでは、何が確認済みなのかが分かるよう、3種類の情報を区別しています。",
        "items": [
          "**メーカー公開情報：** olares.comの仕様、騒音値、価格、ベンチマーク、およびショップの配送・保証・返金ポリシー。",
          "**ベンダー主張：** Olaresがメールで送ってきた数値 — 主張として示し、結果としては決して扱いません。",
          "**PromptQuorumの推定：** VRAM容量とメモリ帯域幅に基づく、モデルの収まり具合と速度の考察であり、実測ではありません。",
          "**第三者の報告：** 他者が公開した使用感。出典と、無償提供機の有無を明記します。"
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Olares Oneとは？",
            "a": "OlaresによるコンパクトなデスクトップAIコンピューターで、Intel Core Ultra 9 275HX、24 GB GDDR7のRTX 5090 Mobile、96 GB DDR5-5600、2 TB NVMe SSDを搭載し、Olares OSで動作します。"
          },
          {
            "q": "Olares Oneの価格は？",
            "a": "olares.com/oneの通常価格は$4,999で、2027-01-04まではホリデー価格$4,699 USDです。構成は1種類です。"
          },
          {
            "q": "Olares Oneで70Bモデルは動かせる？",
            "a": "部分オフロードを使えば動かせます。Q4_K_Mの70Bモデルは24 GBのVRAMより大きいため、一部はDDR5のシステムメモリから動作します。PromptQuorumの推定は約2〜4 tokens/sです。Olaresは18〜22 tokens/sとメールで伝えてきましたが、これは製品ページに掲載されておらず、私たちは検証できませんでした。"
          },
          {
            "q": "Olares Oneの騒音はどのくらい？",
            "a": "Olaresは、25 °C・0.5 mでの測定値として、アイドル時19 dB、フルパワー時38.8 dBと公表しています。Olaresからのメールではフルロード時に32 dB未満とされていましたが、これは製品ページと矛盾しています。"
          },
          {
            "q": "これはアフィリエイトページ？",
            "a": "いいえ。PromptQuorumはOlaresとアフィリエイト契約を結んでおらず、リンクにアフィリエイト用パラメーターを付けず、本ページから手数料や報酬も受け取っていません。"
          },
          {
            "q": "PromptQuorumはOlares Oneをテストした？",
            "a": "いいえ。本ページは、メーカーが公開している仕様、ベンダー主張と明記した情報、そしてPromptQuorumの推定に基づいています。"
          },
          {
            "q": "Olares Oneが$2,999と書いているレビューがあるのはなぜですか？",
            "a": "$2,999は2025年末に発表されたKickstarterキャンペーンの価格です。通常の販売価格は$4,999で、2027-01-04まではホリデー価格$4,699です。"
          },
          {
            "q": "Olares OneでWindowsは動きますか？",
            "a": "はい。Olaresは、Intel内蔵グラフィックスを使うWindows仮想マシンと、2台目のSSDまたはOlares OSを置き換えてのネイティブインストール（RTX 5090 Mobileを利用可能）を案内しています。"
          },
          {
            "q": "Olares Oneを2台でクラスタにできますか？",
            "a": "Olaresによるとコマンドライン操作で可能です。大きなモデルや並列処理向けにメモリと総スループットが増えますが、1つの作業の速度が2倍になるわけではありません。"
          },
          {
            "q": "保証と返品の条件は？",
            "a": "Olaresは2年間の限定ハードウェア保証、原則返品不可（初期不良は7日以内に交換）、EUの注文は14日間の撤回権があるとしています。"
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[コンシューマー向けハードウェアで動かす70Bモデル](/ja/local-llms/70b-models-consumer-hardware) — VRAM比較にOlares Oneが登場",
          "[ローカルAI向けASUSミニPC](/ja/power-local-llm/asus-mini-pc-local-ai) — より小型のミニPCという代替案",
          "[ローカルLLM向けGPU購入ガイド](/ja/power-local-llm/best-gpu-buying-guide-local-llm-2026) — ドルあたりのVRAM",
          "[Home Assistant＋ローカルAI向けおすすめミニPC](/ja/smart-home/best-mini-pc-home-assistant-local-ai) — ミニPCの低価格帯"
        ]
      }
    }
  },
  "ko": {
    "freshness_tier": "semi_annual",
    "publishDate": "2026-10-31",
    "dateModified": "2026-12-13",
    "next_refresh_due": "2027-04-30",
    "current_hardware_mentioned": [
      "Olares One",
      "Intel Core Ultra 9 275HX",
      "NVIDIA GeForce RTX 5090 Mobile"
    ],
    designSkin: 'hub',
    "theme": "Decision & Comparison",
    "heroImage": "/images/olares-one-local-ai-review-hero-ko.webp",
    affiliateDisclosure: true,
    "title": "Olares One 리뷰: 로컬 LLM용 소형 RTX 5090 Mobile AI 데스크톱",
    "seoTitle": "Olares One 리뷰: RTX 5090 Mobile AI 박스, $4,999",
    "intro": "Olares One은 노트북급 NVIDIA RTX 5090 Mobile(24 GB GDDR7), Intel Core Ultra 9 275HX, 96 GB DDR5-5600(Olares에 따르면 128 GB까지 업그레이드 가능), 2 TB NVMe SSD를 탑재하고 Olares OS로 구동되는 소형 데스크톱 AI 컴퓨터입니다(Olares 자체 수치 기준 3.5 L). 정상가는 $4,999이며, Olares는 2027-01-04까지의 홀리데이 가격을 $4,699로 정했습니다. 이 페이지는 제조사가 공개한 사양, Olares가 이메일로 보내온 수치(공급사 주장으로 표시하고 Olares 자체 제품 페이지와 대조해 확인), 그리고 이 제품으로 무엇을 할 수 있고 무엇을 할 수 없는지에 대한 PromptQuorum의 해석을 정리한 것입니다. PromptQuorum은 실제 제품을 테스트하지 않았고, Olares와 제휴 계약이 없으며, 이 페이지로 어떤 수익도 얻지 않습니다.",
    "metaDescription": "Olares One(올라레스 원) 리뷰: RTX 5090 Mobile 24 GB, DDR5 96 GB, $4,999(2027-01-04까지 $4,699). 사양, 공급사 주장, 벤치마크, 비제휴.",
    "twitterDescription": "Olares One: RTX 5090 Mobile(24 GB), Core Ultra 9 275HX, 96 GB DDR5, $4,999(2027-01-04까지 $4,699). 사양, 제조사 벤치마크, 독립적인 비제휴 평가.",
    "readTime": "읽는 데 8분",
    "educationalLevel": "Intermediate",
    "audience": "30B급 모델과 일부 오프로드를 거치는 70B 모델을 위해 완제품 소형 로컬 AI 데스크톱을 고려하는 구매자",
    "primaryTerm": "Olares One review",
    "targetKeywords": [
      "올라레스 원",
      "olares one review",
      "olares one price",
      "olares one rtx 5090 mobile",
      "olares one llama 70b",
      "olares os local ai"
    ],
    "leadAnswerBlock": "**Olares One은 RTX 5090 Mobile(24 GB GDDR7), 96 GB DDR5, 2 TB SSD를 갖춘 소형 AI 데스크톱이며, 공식 Olares 페이지의 정상가는 $4,999이며, 2027-01-04까지 홀리데이 가격은 $4,699입니다.** 공개된 사양에 대한 PromptQuorum의 해석: 중간 규모 모델(4비트 기준 약 30B급)은 VRAM에 들어가지만, 70B 모델은 시스템 RAM으로 일부를 오프로드해야만 실행됩니다. Olares는 더 빠른 70B 수치와 더 낮은 소음 수치를 이메일로 보내왔지만, 두 수치 모두 제품 페이지에는 나와 있지 않으므로 검증되지 않은 공급사 주장으로 표시합니다. 이 페이지는 제휴 페이지가 아닙니다. PromptQuorum은 Olares와 어떤 계약도 없으며 수수료를 받지 않습니다. → [Olares One 제품 페이지](https://www.olares.com/one)",
    "quickAnswerTop": {
      "ko": {
        "question": "Olares One은 쓸 만한 로컬 AI 데스크톱인가요?",
        "answer": "작고 조용한 본체에 빠른 GDDR7 VRAM 24 GB를 원하고, PC를 직접 조립하기보다 패키지된 OS를 선호한다면 완성도 높은 완제품입니다. 70B 모델의 경우 24 GB VRAM이 한계입니다. 모델 일부가 시스템 RAM에 올라가므로 속도가 크게 떨어집니다. Olares는 여러 모델의 벤치마크를 공개하지만 70B 모델의 수치는 없습니다.",
        "bullets": [
          "GPU: NVIDIA RTX 5090 Mobile, 24 GB GDDR7, 최대 TGP 175 W (Olares)",
          "CPU 및 RAM: Intel Core Ultra 9 275HX, 96 GB(2×48 GB) DDR5-5600, 128 GB까지 업그레이드 가능 (Olares)",
          "저장장치 및 포트: 2 TB NVMe, 두 번째 SSD 슬롯, Thunderbolt 5, 2.5 GbE, Wi-Fi 7, HDMI 2.1",
          "olares.com/one 가격: 정상가 $4,999, 홀리데이 가격 $4,699(2027-01-04까지)",
          "PromptQuorum은 Olares와 제휴 계약이 없으며 이 페이지로 어떤 수익도 얻지 않습니다"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "구매 vs 비추천",
        "anchor": "buy-skip-if"
      },
      {
        "label": "요약",
        "anchor": "tldr"
      },
      {
        "label": "평가",
        "anchor": "verdict"
      },
      {
        "label": "제휴 없음, 수수료 없음",
        "anchor": "no-affiliate"
      },
      {
        "label": "사양",
        "anchor": "specs"
      },
      {
        "label": "확인한 공급사 주장",
        "anchor": "vendor-claims"
      },
      {
        "label": "Olares 벤치마크",
        "anchor": "benchmarks"
      },
      {
        "label": "제3자 보고",
        "anchor": "reports"
      },
      {
        "label": "구매처 및 현재 가격",
        "anchor": "where-to-buy"
      },
      {
        "label": "대안",
        "anchor": "alternatives"
      },
      {
        "label": "평가 방법",
        "anchor": "methodology"
      },
      {
        "label": "자주 묻는 질문",
        "anchor": "faq"
      }
    ],
    "snippetBlocks": [
      {
        "type": "one-sentence",
        "content": "Olares One(올라레스 원)은 RTX 5090 Mobile(24 GB GDDR7), 96 GB DDR5, Olares OS를 갖춘 소형 데스크톱 AI 컴퓨터이며, 정상가는 $4,999입니다(2027-01-04까지 홀리데이 세일 $4,699)."
      },
      {
        "type": "plain-terms",
        "content": "로컬 AI 모델을 바로 실행할 수 있도록 판매되는 작고 조용한 PC입니다. 그래픽 카드에는 빠른 메모리가 24 GB 있으며, 이보다 큰 모델은 더 느린 메인 메모리로 넘어가 훨씬 느리게 실행됩니다. 저희는 테스트하지 않았고, 구매하셔도 저희는 아무 수익도 얻지 않습니다."
      }
    ],
    "sections": {
      "buyIfSkipIf": {
        "id": "buy-skip-if",
        "title": "구매 vs 비추천",
        "highlight": true,
        "content": "빠른 판단 가이드: Olares One이 내게 맞을까요? 직접 사용해 본 테스트가 아니라 공개된 사양에 대한 PromptQuorum의 해석입니다.",
        "items": [
          "**다음에 해당하면 Olares One을 구매하세요:**",
          "타워형 PC를 조립하는 대신 작은 데스크톱(320 × 197 × 55 mm, 2.15 kg)에 GDDR7 VRAM 24 GB를 원하는 경우",
          "드라이버와 런타임을 직접 구성하기보다 패키지된 로컬 AI 운영체제(Olares OS)를 원하는 경우",
          "4비트 기준 약 30B까지의 모델, 즉 전부 VRAM에 들어가는 모델을 주로 실행하는 경우",
          "낮은 유휴 소음을 중시하는 경우(Olares는 유휴 시 19 dB를 공개)",
          "**다음에 해당하면 Olares One을 건너뛰세요:**",
          "빠른 70B 추론이 주된 목표인 경우. 24 GB VRAM으로는 시스템 RAM으로의 부분 오프로드가 불가피합니다",
          "VRAM GB당 최저 가격을 원하는 경우. 중고 데스크톱 GPU가 대체로 훨씬 저렴하지만, 크기와 소음을 감수해야 합니다",
          "구매 전에 독립적으로 측정한 벤치마크가 필요한 경우 — Olares 수치는 자체 테스트이며 저희는 실제 제품을 테스트하지 않았습니다"
        ],
        "affiliateLinks": [
          {
            "label": "Olares One 제품 페이지 →",
            "url": "https://www.olares.com/one",
            "productName": "Olares One",
            "productCategory": "AI Desktop",
            "priceRange": "$4,999 regular ($4,699 holiday price until 2027-01-04)"
          }
        ]
      },
      "tldr": {
        "id": "tldr",
        "title": "요약(TL;DR)",
        "isTldr": true,
        "items": [
          "Olares One: Intel Core Ultra 9 275HX, 24 GB GDDR7의 RTX 5090 Mobile, 96 GB DDR5-5600(128 GB까지 업그레이드 가능), 2 TB NVMe. 사양은 olares.com/one 기준",
          "Olares는 자체 벤치마크를 공개합니다. 예: Qwen3.8-27B 단일 요청 93 tokens/s. 벤치마크 항목을 참조하십시오",
          "olares.com/one 가격: 정상가 $4,999, 홀리데이 가격 $4,699($300 할인, 2027-01-04까지)",
          "Olares는 또한 Llama 3 70B(Q4_K_M)에서 18–22 tokens/s, 최대 부하에서 32 dB 미만이라는 수치를 이메일로 보냈습니다. 두 수치 모두 제품 페이지에 없으며, 저희도 어느 쪽도 검증하지 못했습니다",
          "PromptQuorum 추정: 70B Q4_K_M은 24 GB VRAM에서 부분 오프로드가 필요하므로, 18–22보다 초당 몇 토큰 수준이 더 현실적입니다(70B 가이드 참조)",
          "이 페이지는 제휴 페이지가 아닙니다. PromptQuorum은 Olares와 계약이 없고, 제휴 태그를 붙이지 않으며, 수수료를 받지 않습니다"
        ]
      },
      "verdict": {
        "id": "verdict",
        "image": "/images/olares-one-desk.webp",
        "imageAlt": "책상 위에 놓인 소형 데스크톱 컴퓨터 Olares One",
        "imageCaption": "책상 위의 Olares One(320 × 197 × 55 mm). 사진: Olares",
        "title": "평가",
        "content": "**Olares One은 완제품 로컬 AI 데스크톱을 원하고 정상가 $4,999(2027-01-04까지 $4,699)를 받아들일 수 있는 사람에게 잘 갖춰진 소형 박스입니다.** 24 GB GDDR7 VRAM은 중간 규모 모델과 빠른 프롬프트 처리에 적합하고, 96 GB DDR5는 70B 모델을 위한 용량을 더해 주지만, 용량이 곧 속도는 아닙니다. 시스템 RAM에 놓인 레이어는 DDR5 대역폭으로 실행됩니다. 이 제품의 가장 강력한 근거는 편의성과 크기이지, VRAM GB당 가격이 아닙니다. 저희는 제품을 테스트하지 않았으므로 이 글은 공개된 사양에 대한 해석으로 받아들이시고, Olares의 수치든 저희의 수치든 독립적인 테스트로 확인되기 전까지는 모든 벤치마크 수치를 검증되지 않은 것으로 간주하세요."
      },
      "independence": {
        "id": "no-affiliate",
        "title": "제휴 없음, 수수료 없음",
        "highlight": true,
        "content": "**이 페이지는 제휴 페이지가 아닙니다.** PromptQuorum은 Olares와 제휴 계약이 없으며, 이 페이지에 대해 수수료, 요금, 대가를 일체 받지 않고, 어떤 링크에도 제휴 파라미터를 붙이지 않습니다. Olares One 페이지는 Olares가 제품 정보를 가지고 저희에게 연락해 온 뒤에 작성되었습니다. Olares는 자사의 가격 제안을 \"partner quote\"라고 부르지만, 이는 Olares의 표현일 뿐 PromptQuorum과의 파트너십을 의미하지 않습니다.",
        "items": [
          "olares.com과 shop.olares.com으로 연결되는 링크는 단순 참조 링크이며, 구매 여부와 관계없이 PromptQuorum에는 아무 수익도 발생하지 않습니다",
          "Olares가 저희에게 보내온 수치는 어디에 나오든 공급사 주장으로 표시합니다",
          "공급사 주장이 Olares 자체 제품 페이지와 상충하는 경우, 양쪽을 모두 보여 주고 어느 쪽이 공개된 수치인지 밝힙니다"
        ]
      },
      "specs": {
        "id": "specs",
        "image": "/images/olares-one-cooling.webp",
        "imageAlt": "Olares One 내부 냉각 구조 분해도",
        "imageCaption": "Olares One의 내부 냉각 구조(제조사 제공 일러스트). 이미지: Olares",
        "title": "Olares One 사양",
        "content": "**olares.com/one에 제조사가 공개한 사양입니다.** 해당 페이지의 가격은 구매처 및 현재 가격 항목에 있습니다.",
        "columns": [
          "구성 요소",
          "사양 (Olares)"
        ],
        "rows": [
          {
            "구성 요소": "CPU",
            "사양 (Olares)": "Intel Core Ultra 9 275HX, 24코어, 최대 5.4 GHz, 36 MB 캐시"
          },
          {
            "구성 요소": "GPU",
            "사양 (Olares)": "NVIDIA GeForce RTX 5090 Mobile, 24 GB GDDR7, 최대 TGP 175 W"
          },
          {
            "구성 요소": "메모리",
            "사양 (Olares)": "96 GB(2×48 GB) DDR5-5600, 128 GB까지 업그레이드 가능"
          },
          {
            "구성 요소": "저장장치",
            "사양 (Olares)": "2 TB NVMe SSD(PCIe 4.0), 두 번째 PCIe SSD 슬롯"
          },
          {
            "구성 요소": "포트",
            "사양 (Olares)": "Thunderbolt 5 1개, 2.5 GbE RJ45 1개, USB-A 3.2 Gen2 1개, HDMI 2.1 1개"
          },
          {
            "구성 요소": "무선",
            "사양 (Olares)": "Wi-Fi 7, Bluetooth 5.4"
          },
          {
            "구성 요소": "크기 및 무게",
            "사양 (Olares)": "320 × 197 × 55 mm(약 3.5 L), 2.15 kg(전원 어댑터 포함 3.1 kg)"
          },
          {
            "구성 요소": "소음 (Olares 실험실 수치)",
            "사양 (Olares)": "유휴 시 19 dB, 최대 출력(GPU 175 W + CPU 55 W) 시 38.8 dB, 25 °C, 0.5 m에서 측정"
          },
          {
            "구성 요소": "전원",
            "사양 (Olares)": "330 W 전원 공급 장치, 대기 전력 30 W, GPU는 무음 모드에서 95 W, 성능 모드에서 175 W"
          },
          {
            "구성 요소": "소프트웨어",
            "사양 (Olares)": "Olares OS(Olares는 오픈 소스라고 설명), 무료 시스템 업데이트"
          }
        ]
      },
      "vendorClaims": {
        "id": "vendor-claims",
        "title": "확인한 공급사 주장",
        "content": "**Olares는 2026-10-31에 이메일로 다음 수치를 보내왔습니다. PromptQuorum은 이 중 어느 것도 재현하지 않았습니다.** 표는 각 주장을 Olares가 자체 제품 페이지에 공개한 내용 및 PromptQuorum의 추정과 비교합니다.",
        "columns": [
          "공급사 주장 (이메일)",
          "Olares 제품 페이지",
          "PromptQuorum 판단"
        ],
        "rows": [
          {
            "공급사 주장 (이메일)": "Llama 3 70B(Q4_K_M): 지속적으로 약 18–22 tokens/s",
            "Olares 제품 페이지": "Llama 3 70B 수치 없음. 공개 벤치마크는 다른 모델 대상",
            "PromptQuorum 판단": "검증되지 않음. 저희 추정치는 더 낮습니다. Q4_K_M 70B 모델은 24 GB VRAM보다 크기 때문에 일부가 DDR5 시스템 RAM에서 실행됩니다(70B 가이드에서 약 2–4 tokens/s)"
          },
          {
            "공급사 주장 (이메일)": "RTX 5090M과 함께 \"96 GB 통합 메모리\"",
            "Olares 제품 페이지": "96 GB DDR5 시스템 RAM과 별도의 24 GB GDDR7 VRAM",
            "PromptQuorum 판단": "제품 페이지는 통합 메모리가 아니라 분리된 메모리 풀로 설명합니다"
          },
          {
            "공급사 주장 (이메일)": "최대 지속 부하에서 32 dB 미만",
            "Olares 제품 페이지": "유휴 19 dB, 최대 출력 38.8 dB, 최대 부하에서 39 dB 미만(25 °C, 0.5 m)",
            "PromptQuorum 판단": "공개된 수치와 상충하며, 저희는 제품 페이지의 수치를 사용합니다"
          },
          {
            "공급사 주장 (이메일)": "deepseek-v4.1-flash-10.17 다중 유닛 배포, 서브밀리초 로컬 지연 시간",
            "Olares 제품 페이지": "해당 모델이나 지연 시간 수치는 공개되지 않음",
            "PromptQuorum 판단": "검증되지 않음: 모델 이름을 확인할 수 없었고, 서브밀리초 지연 시간은 텍스트 생성에서 의미 있는 수치가 아닙니다"
          }
        ]
      },
      "benchmarks": {
        "id": "benchmarks",
        "title": "Olares가 공개한 벤치마크",
        "content": "**Olares는 자체 [벤치마크 사이트](https://www.olares.com/benchmarks/hardware/olares-one)에 테스트 결과를 공개했습니다.** 2026년 11월 제조사 측정치로, 단일 요청에 speculative decoding을 사용했으며 PromptQuorum은 재현하지 않았습니다.",
        "columns": [
          "모델",
          "엔진 및 형식",
          "Tokens/s"
        ],
        "rows": [
          {
            "모델": "Qwen3.8-27B",
            "엔진 및 형식": "llama.cpp, NVFP4 LOW",
            "Tokens/s": "93"
          },
          {
            "모델": "Qwen3.8-27B",
            "엔진 및 형식": "llama.cpp, UD-Q4_K_XL",
            "Tokens/s": "71"
          },
          {
            "모델": "Qwen3.8-Flash-Next",
            "엔진 및 형식": "Strata, Q2_0",
            "Tokens/s": "166"
          },
          {
            "모델": "Qwen3.8-Flash-Next",
            "엔진 및 형식": "Strata, UD-IQ4_XS",
            "Tokens/s": "92"
          }
        ],
        "items": [
          "속도는 모델과 엔진에 따라 다릅니다. 이 결과는 dense 70B 모델의 속도를 보여주지 않습니다."
        ]
      },
      "reports": {
        "id": "reports",
        "title": "다른 사용자의 보고",
        "content": "**공개된 실사용 보고는 있지만 적으며, 그중 최소 두 건은 Olares가 제공한 기기를 사용했습니다.** PromptQuorum은 실제 제품을 테스트하지 않았고 이 내용을 검증하지 않았습니다.",
        "items": [
          "[DB Tech](https://dbtechreviews.com/2025/11/14/olares-one-review-this-3k-personal-ai-server-with-rtx-5090-mobile-changes-everything/)(Olares가 기기를 제공한 협찬, 현금 지급 없음)는 GPT-OSS:20B에서 약 125–130 tokens/s를 보고",
          "[Mickhat](https://mickhat.xyz/blog/olares-one-daily-use/)(무상 제공 후 보유)는 Windows로 일주일 사용: 최대 부하에서 소음이 들리고, 잠시 105 °C 부근까지 오른 뒤 82–84 °C",
          "[Caschy's Blog](https://stadt-bremerhaven.de/olares-one-ein-erster-eindruck-vom-lokalen-ki-rechner/)(독일어 첫인상)는 하드웨어는 잘 설계되었으나 소프트웨어와 관리 방식은 곳곳이 아직 거칠다고 평가"
        ]
      },
      "whereToBuy": {
        "id": "where-to-buy",
        "title": "구매처 및 현재 가격",
        "content": "**가격과 행사는 바뀝니다. [쇼핑몰 페이지를 확인하십시오](https://shop.olares.com/products/olares-one).** 2026-12-13 기준 olares.com/one 가격입니다(단일 구성).",
        "columns": [
          "항목",
          "안내"
        ],
        "rows": [
          {
            "항목": "홀리데이 세일가",
            "안내": "$4,699 USD, $300 할인, 코드 불필요, 2027-01-04까지"
          },
          {
            "항목": "정상가",
            "안내": "$4,999 USD"
          },
          {
            "항목": "배송",
            "안내": "재고 상품은 보통 영업일 2일 이내 발송([배송 정책](https://shop.olares.com/policies/shipping-policy))"
          },
          {
            "항목": "보증",
            "안내": "수령일부터 2년 제한 하드웨어 보증([보증 정책](https://shop.olares.com/pages/warranty-policy))"
          },
          {
            "항목": "반품",
            "안내": "원칙적 반품 불가, 초기 불량 7일 교환, EU 14일 철회([환불 정책](https://shop.olares.com/policies/refund-policy))"
          }
        ],
        "items": [
          "PromptQuorum은 어떤 구매로부터도 수익을 얻지 않습니다. 이 페이지의 링크는 단순 참조 링크이며 제휴 태그가 없습니다.",
          "주문 전에 결제 단계에서 최종 가격, 배송비, 세금, 수입 관세를 확인하십시오."
        ],
        "affiliateLinks": [
          {
            "label": "Olares 쇼핑몰 페이지 →",
            "url": "https://shop.olares.com/products/olares-one",
            "productName": "Olares One",
            "productCategory": "AI Desktop",
            "priceRange": "$4,999 regular ($4,699 holiday price until 2027-01-04)"
          }
        ]
      },
      "alternatives": {
        "id": "alternatives",
        "title": "고려할 만한 대안",
        "content": "**적절한 대안은 크기, 달러당 VRAM, 메모리 용량 중 무엇을 중시하느냐에 따라 달라집니다.**",
        "items": [
          "**달러당 VRAM이 가장 많은 쪽을 원하고 타워형을 감수할 수 있다면 →** 데스크톱 GPU 빌드. [GPU 구매 가이드](/ko/power-local-llm/best-gpu-buying-guide-local-llm-2026)와 [워크스테이션 구성 가이드](/ko/power-local-llm/local-ai-workstation-build-guide)를 참조하세요.",
          "**대형 모델을 하나의 메모리 풀에서 실행하고 싶다면 →** 대용량 통합 메모리를 갖춘 Apple Silicon Mac. [로컬 AI에 가장 적합한 Mac](/ko/power-local-llm/best-mac-for-local-ai-2026)을 참조하세요.",
          "**가벼운 모델용으로 더 작고 저렴한 박스를 원한다면 →** Ryzen 또는 Intel 미니 PC. [로컬 AI용 ASUS 미니 PC](/ko/power-local-llm/asus-mini-pc-local-ai)와 [Home Assistant용 미니 PC 모음](/ko/smart-home/best-mini-pc-home-assistant-local-ai)을 참조하세요.",
          "**24 GB에 무엇이 들어가는지 궁금하다면 →** Olares One을 포함하는 [일반 소비자 하드웨어에서의 70B 모델 가이드](/ko/local-llms/70b-models-consumer-hardware)."
        ]
      },
      "methodology": {
        "id": "methodology",
        "title": "평가 방법",
        "content": "**PromptQuorum은 Olares One을 테스트하지 않았습니다.** 이 페이지는 무엇이 확인된 정보인지 알 수 있도록 세 가지 종류의 정보를 구분합니다.",
        "items": [
          "**제조사 공개 정보:** olares.com의 사양, 소음 수치, 가격, 벤치마크와 쇼핑몰의 배송·보증·환불 정책.",
          "**공급사 주장:** Olares가 이메일로 보내온 수치로, 주장으로만 표시하며 결과로 취급하지 않습니다.",
          "**PromptQuorum 추정:** VRAM 크기와 메모리 대역폭에 근거한 모델 적합성 및 속도 추론이며, 측정값이 아닙니다.",
          "**제3자 보고:** 다른 사람이 공개한 사용 소감으로, 출처와 무상 제공 여부를 밝힙니다."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Olares One이란 무엇인가요?",
            "a": "Olares가 만든 소형 데스크톱 AI 컴퓨터로, Intel Core Ultra 9 275HX, 24 GB GDDR7의 RTX 5090 Mobile, 96 GB DDR5-5600, 2 TB NVMe SSD를 탑재하고 Olares OS로 구동됩니다."
          },
          {
            "q": "Olares One의 가격은 얼마인가요?",
            "a": "olares.com/one의 정상가는 $4,999이며, 2027-01-04까지 홀리데이 가격은 $4,699 USD입니다. 구성은 한 가지입니다."
          },
          {
            "q": "Olares One으로 70B 모델을 실행할 수 있나요?",
            "a": "예, 부분 오프로드를 사용하면 가능합니다. Q4_K_M 70B 모델은 24 GB VRAM보다 크기 때문에 일부가 DDR5 시스템 RAM에서 실행됩니다. PromptQuorum의 추정치는 약 2–4 tokens/s이며, Olares는 18–22 tokens/s를 이메일로 보냈지만 이는 제품 페이지에 공개되어 있지 않고 저희도 검증하지 못했습니다."
          },
          {
            "q": "Olares One은 얼마나 시끄러운가요?",
            "a": "Olares는 유휴 시 19 dB, 최대 출력 시 38.8 dB를 25 °C, 0.5 m에서 측정한 값으로 공개합니다. Olares의 이메일은 최대 부하에서 32 dB 미만이라고 밝혔으나, 이는 제품 페이지와 상충합니다."
          },
          {
            "q": "이 페이지는 제휴 페이지인가요?",
            "a": "아니요. PromptQuorum은 Olares와 제휴 계약이 없고, 링크에 제휴 파라미터를 붙이지 않으며, 이 페이지로부터 수수료나 요금을 받지 않습니다."
          },
          {
            "q": "PromptQuorum은 Olares One을 테스트했나요?",
            "a": "아니요. 이 페이지는 제조사가 공개한 사양, 공급사 주장임을 명확히 표시한 수치, 그리고 PromptQuorum의 추정을 사용합니다."
          },
          {
            "q": "일부 리뷰에서 Olares One이 $2,999라고 하는 이유는 무엇입니까?",
            "a": "$2,999는 2025년 말에 발표된 Kickstarter 캠페인 가격입니다. 정상 판매가는 $4,999이며, 2027-01-04까지 홀리데이 가격은 $4,699입니다."
          },
          {
            "q": "Olares One에서 Windows를 실행할 수 있습니까?",
            "a": "예. Olares는 Intel 내장 그래픽을 쓰는 Windows 가상 머신과, 두 번째 SSD 또는 Olares OS를 대체하는 네이티브 설치(RTX 5090 Mobile 사용 가능)를 안내합니다."
          },
          {
            "q": "Olares One 두 대를 클러스터로 구성할 수 있습니까?",
            "a": "Olares에 따르면 명령줄 작업으로 가능합니다. 더 큰 모델이나 병렬 작업을 위해 메모리와 총 처리량이 늘지만, 단일 작업의 속도가 두 배가 되지는 않습니다."
          },
          {
            "q": "보증과 반품 조건은 어떻게 됩니까?",
            "a": "Olares는 2년 제한 하드웨어 보증, 원칙적 반품 불가(초기 불량은 7일 내 교환), EU 주문의 14일 철회권을 안내합니다."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[일반 소비자 하드웨어에서의 70B 모델](/ko/local-llms/70b-models-consumer-hardware) — VRAM 비교에서 Olares One이 등장하는 곳",
          "[로컬 AI용 ASUS 미니 PC](/ko/power-local-llm/asus-mini-pc-local-ai) — 더 작은 미니 PC 대안",
          "[로컬 LLM용 GPU 구매 가이드](/ko/power-local-llm/best-gpu-buying-guide-local-llm-2026) — 달러당 VRAM",
          "[Home Assistant + 로컬 AI용 최고의 미니 PC](/ko/smart-home/best-mini-pc-home-assistant-local-ai) — 미니 PC의 보급형 라인업"
        ]
      }
    }
  },
  "pt": {
    "freshness_tier": "semi_annual",
    "publishDate": "2026-10-31",
    "dateModified": "2026-12-13",
    "next_refresh_due": "2027-04-30",
    "current_hardware_mentioned": [
      "Olares One",
      "Intel Core Ultra 9 275HX",
      "NVIDIA GeForce RTX 5090 Mobile"
    ],
    designSkin: 'hub',
    "theme": "Decision & Comparison",
    "heroImage": "/images/olares-one-local-ai-review-hero-pt.webp",
    affiliateDisclosure: true,
    "title": "Review do Olares One: desktop de IA compacto com RTX 5090 Mobile para LLMs locais",
    "seoTitle": "Review do Olares One: mini PC de IA com RTX 5090 Mobile, $4,999",
    "intro": "O preço normal é $4,999; a Olares definiu um preço de fim de ano de $4,699 até 2027-01-04. Esta página reúne as especificações publicadas pelo fabricante, os números que a Olares nos enviou por e-mail — identificados como declarações do fabricante e conferidos com a própria página do produto da Olares — e uma leitura do PromptQuorum sobre o que a máquina consegue e não consegue fazer. O PromptQuorum não testou nenhuma unidade, não tem acordo de afiliado com a Olares e não ganha nada com esta página.",
    "metaDescription": "Review do Olares One: RTX 5090 Mobile 24 GB, 96 GB DDR5, $4,999 ($4,699 até 2027-01-04). Specs, declarações do fabricante, benchmarks, sem afiliação.",
    "twitterDescription": "Olares One: RTX 5090 Mobile (24 GB), Core Ultra 9 275HX, 96 GB de DDR5, $4,999 ($4,699 até 2027-01-04). Especificações, benchmarks do fabricante e veredito independente, sem afiliação.",
    "readTime": "8 min de leitura",
    "educationalLevel": "Intermediate",
    "audience": "Compradores que avaliam um desktop de IA local compacto e pronto para uso, para modelos da classe de 30B e modelos de 70B com offload parcial",
    "primaryTerm": "Olares One review",
    "targetKeywords": [
      "olares one review",
      "olares one price",
      "olares one rtx 5090 mobile",
      "olares one llama 70b",
      "olares os local ai"
    ],
    "leadAnswerBlock": "**O Olares One é um desktop de IA compacto com RTX 5090 Mobile (24 GB de GDDR7), 96 GB de DDR5 e SSD de 2 TB; a página oficial da Olares informa preço normal de $4,999, com preço de fim de ano de $4,699 até 2027-01-04.** Leitura do PromptQuorum das especificações publicadas: modelos de porte médio (cerca de 30B com quantização de 4 bits) cabem na VRAM, enquanto modelos de 70B só rodam com offload parcial para a RAM do sistema. A Olares nos enviou por e-mail números mais rápidos para 70B e um valor de ruído mais baixo; nenhum dos dois aparece na página do produto, por isso os mostramos como declarações do fabricante não verificadas. Esta não é uma página de afiliados — o PromptQuorum não tem acordo com a Olares e não recebe nenhuma comissão. → [Página do produto Olares One](https://www.olares.com/one)",
    "quickAnswerTop": {
      "pt": {
        "question": "O Olares One é um bom desktop de IA local?",
        "answer": "É uma máquina forte e pronta para uso se você quer 24 GB de VRAM GDDR7 rápida em um gabinete pequeno e silencioso e prefere um sistema operacional já empacotado a montar um PC. Para modelos de 70B, os 24 GB de VRAM são o limite: parte do modelo fica na RAM do sistema, e a velocidade cai bastante. A Olares publica benchmarks de vários modelos, mas nenhum de um modelo 70B.",
        "bullets": [
          "GPU: NVIDIA RTX 5090 Mobile, 24 GB de GDDR7, TGP máximo de 175 W (Olares)",
          "CPU e RAM: Intel Core Ultra 9 275HX, 96 GB (2×48 GB) de DDR5-5600, expansível para 128 GB (Olares)",
          "Armazenamento e portas: NVMe de 2 TB, segundo slot de SSD, Thunderbolt 5, 2.5 GbE, Wi-Fi 7, HDMI 2.1",
          "Preço em olares.com/one: preço normal $4,999; preço de fim de ano $4,699 até 2027-01-04",
          "O PromptQuorum não tem acordo de afiliado com a Olares e não ganha nada com esta página"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Comprar se / Evitar se",
        "anchor": "buy-skip-if"
      },
      {
        "label": "Resumo",
        "anchor": "tldr"
      },
      {
        "label": "Veredito",
        "anchor": "verdict"
      },
      {
        "label": "Sem afiliação, sem comissão",
        "anchor": "no-affiliate"
      },
      {
        "label": "Especificações",
        "anchor": "specs"
      },
      {
        "label": "Declarações do fabricante conferidas",
        "anchor": "vendor-claims"
      },
      {
        "label": "Benchmarks da Olares",
        "anchor": "benchmarks"
      },
      {
        "label": "Relatos de terceiros",
        "anchor": "reports"
      },
      {
        "label": "Onde comprar e preço atual",
        "anchor": "where-to-buy"
      },
      {
        "label": "Alternativas",
        "anchor": "alternatives"
      },
      {
        "label": "Como avaliamos",
        "anchor": "methodology"
      },
      {
        "label": "Perguntas frequentes",
        "anchor": "faq"
      }
    ],
    "snippetBlocks": [
      {
        "type": "one-sentence",
        "content": "O Olares One é um desktop de IA compacto com RTX 5090 Mobile (24 GB GDDR7), 96 GB de DDR5 e Olares OS; o preço normal é $4,999 ($4,699 na promoção de fim de ano até 2027-01-04)."
      },
      {
        "type": "plain-terms",
        "content": "É um PC pequeno e silencioso, vendido pronto para rodar modelos de IA locais. A placa de vídeo tem 24 GB de memória rápida; modelos maiores que isso passam para a memória principal, mais lenta, e rodam bem mais devagar. Não o testamos e não ganhamos nada se você comprar."
      }
    ],
    "sections": {
      "buyIfSkipIf": {
        "id": "buy-skip-if",
        "title": "Comprar se / Evitar se",
        "highlight": true,
        "content": "Guia rápido de decisão — o Olares One atende às suas necessidades? Leitura do PromptQuorum das especificações publicadas, não um teste prático.",
        "items": [
          "**Compre o Olares One se:**",
          "Você quer 24 GB de VRAM GDDR7 em um desktop pequeno (320 × 197 × 55 mm, 2.15 kg) em vez de montar uma torre",
          "Você quer um sistema operacional de IA local já empacotado (Olares OS) em vez de montar drivers e runtimes por conta própria",
          "Você roda principalmente modelos de até cerca de 30B com 4 bits, que cabem inteiros na VRAM",
          "Você valoriza baixo ruído em repouso (a Olares publica 19 dB em idle)",
          "**Evite o Olares One se:**",
          "Seu objetivo principal é inferência rápida com modelos de 70B — 24 GB de VRAM obrigam a um offload parcial para a RAM do sistema",
          "Você quer o menor preço por GB de VRAM — uma GPU de desktop usada costuma custar muito menos, ao custo de tamanho e ruído",
          "Você precisa de benchmarks medidos de forma independente antes de comprar — os números da Olares são testes próprios e não testamos nenhuma unidade"
        ],
        "affiliateLinks": [
          {
            "label": "Página do produto Olares One →",
            "url": "https://www.olares.com/one",
            "productName": "Olares One",
            "productCategory": "AI Desktop",
            "priceRange": "$4,999 regular ($4,699 holiday price until 2027-01-04)"
          }
        ]
      },
      "tldr": {
        "id": "tldr",
        "title": "Resumo (TL;DR)",
        "isTldr": true,
        "items": [
          "Olares One: Intel Core Ultra 9 275HX, RTX 5090 Mobile com 24 GB de GDDR7, 96 GB de DDR5-5600 (expansível para 128 GB), NVMe de 2 TB — especificações de olares.com/one",
          "A Olares publica benchmarks próprios, por exemplo 93 tokens/s com o Qwen3.8-27B em uma única requisição; veja a seção de benchmarks",
          "Preço em olares.com/one: preço normal $4,999; preço de fim de ano $4,699 (economia de $300) até 2027-01-04",
          "A Olares também enviou por e-mail 18–22 tokens/s para o Llama 3 70B (Q4_K_M) e menos de 32 dB em carga máxima — nenhum dos dois números está na página do produto, e não conseguimos verificar nenhum deles",
          "Estimativa do PromptQuorum: o 70B em Q4_K_M exige offload parcial com 24 GB de VRAM, então alguns poucos tokens por segundo são mais realistas do que 18–22 (veja o guia de 70B)",
          "Esta não é uma página de afiliados: o PromptQuorum não tem acordo com a Olares, não adiciona tags de afiliado e não recebe nenhuma comissão"
        ]
      },
      "verdict": {
        "id": "verdict",
        "image": "/images/olares-one-desk.webp",
        "imageAlt": "Computador de mesa compacto Olares One sobre uma mesa",
        "imageCaption": "Olares One sobre uma mesa (320 × 197 × 55 mm). Foto: Olares.",
        "title": "Veredito",
        "content": "**O Olares One é uma máquina compacta e bem especificada para quem quer um desktop de IA local pronto para uso e aceita o preço normal de $4,999 ($4,699 até 2027-01-04).** Seus 24 GB de VRAM GDDR7 atendem bem a modelos de porte médio e ao processamento rápido de prompts; seus 96 GB de DDR5 acrescentam capacidade para modelos de 70B, mas capacidade não é velocidade — as camadas mantidas na RAM do sistema rodam na largura de banda da DDR5. O ponto mais forte da máquina é a conveniência e o tamanho, não o preço por GB de VRAM. Não testamos uma unidade; portanto, trate isto como uma leitura de especificações publicadas e trate qualquer número de benchmark — da Olares ou nosso — como não verificado até que um teste independente o confirme."
      },
      "independence": {
        "id": "no-affiliate",
        "title": "Sem afiliação, sem comissão",
        "highlight": true,
        "content": "**Esta não é uma página de afiliados.** O PromptQuorum não tem acordo de afiliado com a Olares, não recebe comissão, taxa ou pagamento por esta página e não adiciona parâmetros de afiliado a nenhum link. A página do Olares One foi escrita depois que a Olares entrou em contato conosco com informações do produto; a própria Olares chama sua oferta de preço de \"cotação de parceiro\" (\"partner quote\"), mas essa é a terminologia da Olares e não descreve uma parceria com o PromptQuorum.",
        "items": [
          "Os links para olares.com e shop.olares.com são links de referência simples, que não rendem nada ao PromptQuorum, quer você compre ou não",
          "Os números enviados a nós pela Olares são identificados como declarações do fabricante em todos os lugares em que aparecem",
          "Quando uma declaração do fabricante conflita com a própria página do produto da Olares, mostramos as duas e indicamos qual delas é a publicada"
        ]
      },
      "specs": {
        "id": "specs",
        "image": "/images/olares-one-cooling.webp",
        "imageAlt": "Vista explodida do sistema de refrigeração interno do Olares One",
        "imageCaption": "Refrigeração interna do Olares One, ilustração do fabricante. Imagem: Olares.",
        "title": "Especificações do Olares One",
        "content": "**Especificações publicadas pelo fabricante em olares.com/one.** O preço dessa página está em Onde comprar.",
        "columns": [
          "Componente",
          "Especificação (Olares)"
        ],
        "rows": [
          {
            "Componente": "CPU",
            "Especificação (Olares)": "Intel Core Ultra 9 275HX, 24 núcleos, até 5.4 GHz, 36 MB de cache"
          },
          {
            "Componente": "GPU",
            "Especificação (Olares)": "NVIDIA GeForce RTX 5090 Mobile, 24 GB de GDDR7, TGP máx. de 175 W"
          },
          {
            "Componente": "Memória",
            "Especificação (Olares)": "96 GB (2×48 GB) de DDR5-5600, expansível para 128 GB"
          },
          {
            "Componente": "Armazenamento",
            "Especificação (Olares)": "SSD NVMe de 2 TB (PCIe 4.0), segundo slot de SSD PCIe"
          },
          {
            "Componente": "Portas",
            "Especificação (Olares)": "1× Thunderbolt 5, 1× 2.5 GbE RJ45, 1× USB-A 3.2 Gen2, 1× HDMI 2.1"
          },
          {
            "Componente": "Conexão sem fio",
            "Especificação (Olares)": "Wi-Fi 7, Bluetooth 5.4"
          },
          {
            "Componente": "Tamanho e peso",
            "Especificação (Olares)": "320 × 197 × 55 mm (cerca de 3.5 L), 2.15 kg (3.1 kg com a fonte de alimentação)"
          },
          {
            "Componente": "Ruído (medição de laboratório da Olares)",
            "Especificação (Olares)": "19 dB em idle; 38.8 dB em potência máxima (GPU 175 W + CPU 55 W), medido a 25 °C e 0.5 m"
          },
          {
            "Componente": "Energia",
            "Especificação (Olares)": "Fonte de alimentação de 330 W; 30 W em standby; GPU a 95 W no Modo Silencioso, 175 W no Modo de Desempenho"
          },
          {
            "Componente": "Software",
            "Especificação (Olares)": "Olares OS (descrito pela Olares como código aberto), atualizações do sistema gratuitas"
          }
        ]
      },
      "vendorClaims": {
        "id": "vendor-claims",
        "title": "Declarações do fabricante conferidas",
        "content": "**A Olares nos enviou estes números por e-mail em 2026-10-31. O PromptQuorum não reproduziu nenhum deles.** A tabela confronta cada declaração com o que a Olares publica na própria página do produto e com a estimativa do PromptQuorum.",
        "columns": [
          "Declaração do fabricante (e-mail)",
          "Página do produto Olares",
          "Status no PromptQuorum"
        ],
        "rows": [
          {
            "Declaração do fabricante (e-mail)": "Llama 3 70B (Q4_K_M): cerca de 18–22 tokens/s sustentados",
            "Página do produto Olares": "Sem número para o Llama 3 70B; os benchmarks publicados são de outros modelos",
            "Status no PromptQuorum": "Não verificado. Nossa estimativa é menor: um modelo 70B em Q4_K_M é maior que os 24 GB de VRAM, então parte roda a partir da RAM do sistema DDR5 (cerca de 2–4 tokens/s no guia de 70B)"
          },
          {
            "Declaração do fabricante (e-mail)": "\"96 GB de memória unificada\" com a RTX 5090M",
            "Página do produto Olares": "96 GB de RAM de sistema DDR5 mais 24 GB de VRAM GDDR7 separados",
            "Status no PromptQuorum": "A página do produto descreve pools de memória separados, não memória unificada"
          },
          {
            "Declaração do fabricante (e-mail)": "Menos de 32 dB em carga contínua máxima",
            "Página do produto Olares": "19 dB em idle, 38.8 dB em potência máxima, menos de 39 dB em carga máxima (25 °C, 0.5 m)",
            "Status no PromptQuorum": "Conflita com o valor publicado; usamos o número da página do produto"
          },
          {
            "Declaração do fabricante (e-mail)": "Implantação com várias unidades de deepseek-v4.1-flash-10.17 com latência local abaixo de um milissegundo",
            "Página do produto Olares": "Nenhum modelo nem valor de latência desse tipo publicado",
            "Status no PromptQuorum": "Não verificado: não conseguimos identificar o nome do modelo, e latência abaixo de um milissegundo não é um valor significativo para geração de texto"
          }
        ]
      },
      "benchmarks": {
        "id": "benchmarks",
        "title": "Benchmarks publicados pela Olares",
        "content": "**A Olares publicou resultados próprios em seu [site de benchmarks](https://www.olares.com/benchmarks/hardware/olares-one).** São medições do fabricante de novembro de 2026, uma única requisição, com decodificação especulativa; o PromptQuorum não as reproduziu.",
        "columns": [
          "Modelo",
          "Motor e formato",
          "Tokens/s"
        ],
        "rows": [
          {
            "Modelo": "Qwen3.8-27B",
            "Motor e formato": "llama.cpp, NVFP4 LOW",
            "Tokens/s": "93"
          },
          {
            "Modelo": "Qwen3.8-27B",
            "Motor e formato": "llama.cpp, UD-Q4_K_XL",
            "Tokens/s": "71"
          },
          {
            "Modelo": "Qwen3.8-Flash-Next",
            "Motor e formato": "Strata, Q2_0",
            "Tokens/s": "166"
          },
          {
            "Modelo": "Qwen3.8-Flash-Next",
            "Motor e formato": "Strata, UD-IQ4_XS",
            "Tokens/s": "92"
          }
        ],
        "items": [
          "A velocidade depende do modelo e do motor; esses números não mostram a rapidez de um modelo 70B denso."
        ]
      },
      "reports": {
        "id": "reports",
        "title": "O que outros relatam",
        "content": "**Há relatos de uso publicados, mas são poucos e pelo menos dois usaram hardware cedido pela Olares.** O PromptQuorum não testou nenhuma unidade nem verificou essas observações.",
        "items": [
          "[DB Tech](https://dbtechreviews.com/2025/11/14/olares-one-review-this-3k-personal-ai-server-with-rtx-5090-mobile-changes-everything/) (patrocinado com uma unidade da Olares, sem pagamento em dinheiro) relata cerca de 125–130 tokens/s com o GPT-OSS:20B",
          "[Mickhat](https://mickhat.xyz/blog/olares-one-daily-use/) (unidade gratuita que ficou com ele) usou por uma semana com Windows: audível em carga máxima, pico breve perto de 105 °C e depois 82–84 °C",
          "[Caschy's Blog](https://stadt-bremerhaven.de/olares-one-ein-erster-eindruck-vom-lokalen-ki-rechner/) (primeira impressão, em alemão) considera o hardware bem pensado, mas o software e a administração ainda ásperos em alguns pontos"
        ]
      },
      "whereToBuy": {
        "id": "where-to-buy",
        "title": "Onde comprar e preço atual",
        "content": "**Preços e promoções mudam — [confira a página da loja](https://shop.olares.com/products/olares-one).** Preço em 2026-12-13 segundo olares.com/one (configuração única).",
        "columns": [
          "Sinal",
          "Orientação"
        ],
        "rows": [
          {
            "Sinal": "Preço promocional",
            "Orientação": "$4,699 USD, $300 de desconto, sem cupom, até 2027-01-04"
          },
          {
            "Sinal": "Preço normal",
            "Orientação": "$4,999 USD"
          },
          {
            "Sinal": "Envio",
            "Orientação": "Pedidos em estoque: geralmente em 2 dias úteis ([política](https://shop.olares.com/policies/shipping-policy))"
          },
          {
            "Sinal": "Garantia",
            "Orientação": "Garantia limitada de hardware de 2 anos a partir da entrega ([política](https://shop.olares.com/pages/warranty-policy))"
          },
          {
            "Sinal": "Devoluções",
            "Orientação": "Venda final; troca DOA em 7 dias; arrependimento na UE em 14 dias ([política](https://shop.olares.com/policies/refund-policy))"
          }
        ],
        "items": [
          "O PromptQuorum não ganha nada com nenhuma compra: os links desta página são links de referência simples e não carregam nenhuma tag de afiliado.",
          "Confirme no checkout o preço final, o frete, os impostos e as taxas de importação antes de pedir."
        ],
        "affiliateLinks": [
          {
            "label": "Página da loja Olares →",
            "url": "https://shop.olares.com/products/olares-one",
            "productName": "Olares One",
            "productCategory": "AI Desktop",
            "priceRange": "$4,999 regular ($4,699 holiday price until 2027-01-04)"
          }
        ]
      },
      "alternatives": {
        "id": "alternatives",
        "title": "Alternativas a considerar",
        "content": "**A melhor alternativa depende de você valorizar tamanho, VRAM por dólar ou capacidade de memória.**",
        "items": [
          "**Quer o máximo de VRAM por dólar e aceita uma torre →** uma montagem com GPU de desktop; veja o [guia de compra de GPU](/pt/power-local-llm/best-gpu-buying-guide-local-llm-2026) e o [guia de montagem de workstation](/pt/power-local-llm/local-ai-workstation-build-guide).",
          "**Quer modelos grandes em um único pool de memória →** um Mac com Apple Silicon e grande memória unificada; veja [o melhor Mac para IA local](/pt/power-local-llm/best-mac-for-local-ai-2026).",
          "**Quer uma máquina menor e mais barata para modelos leves →** um mini PC Ryzen ou Intel; veja [mini PCs ASUS para IA local](/pt/power-local-llm/asus-mini-pc-local-ai) e o [comparativo de mini PCs para Home Assistant](/pt/smart-home/best-mini-pc-home-assistant-local-ai).",
          "**Quer saber o que cabe em 24 GB →** o [guia de modelos de 70B em hardware de consumo](/pt/local-llms/70b-models-consumer-hardware), que inclui o Olares One."
        ]
      },
      "methodology": {
        "id": "methodology",
        "title": "Como avaliamos",
        "content": "**O PromptQuorum não testou um Olares One.** Esta página separa três tipos de informação para que você veja o que está confirmado.",
        "items": [
          "**Publicado pelo fabricante:** especificações, níveis de ruído, preços e benchmarks do olares.com e as políticas de envio, garantia e reembolso da loja.",
          "**Declarações do fabricante:** números que a Olares nos enviou por e-mail — mostrados como declarações, nunca como resultados.",
          "**Estimativa do PromptQuorum:** raciocínio sobre o que cabe no modelo e sobre a velocidade, a partir do tamanho da VRAM e da largura de banda da memória, não uma medição.",
          "**Relatos de terceiros:** impressões de uso publicadas por outros, com a fonte e o aviso de hardware gratuito."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O que é o Olares One?",
            "a": "Um computador desktop de IA compacto da Olares, com Intel Core Ultra 9 275HX, uma RTX 5090 Mobile com 24 GB de GDDR7, 96 GB de DDR5-5600 e um SSD NVMe de 2 TB, rodando o Olares OS."
          },
          {
            "q": "Quanto custa o Olares One?",
            "a": "O olares.com/one informa preço normal de $4,999, com preço de fim de ano de $4,699 USD até 2027-01-04. Há uma única configuração."
          },
          {
            "q": "O Olares One consegue rodar modelos de 70B?",
            "a": "Sim, com offload parcial. Um modelo 70B em Q4_K_M é maior que os 24 GB de VRAM, então parte dele roda a partir da RAM do sistema DDR5. A estimativa do PromptQuorum é de cerca de 2–4 tokens/s; a Olares enviou por e-mail 18–22 tokens/s, valor que não está publicado na página do produto e que não conseguimos verificar."
          },
          {
            "q": "O Olares One é barulhento?",
            "a": "A Olares publica 19 dB em idle e 38.8 dB em potência máxima, medidos a 25 °C e 0.5 m. Um e-mail da Olares citou menos de 32 dB em carga máxima, o que conflita com a página do produto."
          },
          {
            "q": "Esta é uma página de afiliados?",
            "a": "Não. O PromptQuorum não tem acordo de afiliado com a Olares, não adiciona parâmetros de afiliado aos links e não recebe nenhuma comissão ou taxa por esta página."
          },
          {
            "q": "O PromptQuorum testou o Olares One?",
            "a": "Não. Esta página usa especificações publicadas pelo fabricante, declarações do fabricante claramente identificadas e estimativas do PromptQuorum."
          },
          {
            "q": "Por que alguns reviews dizem que o Olares One custa $2,999?",
            "a": "$2,999 era o preço da campanha no Kickstarter anunciada no fim de 2025. O preço de venda normal é $4,999, com preço de fim de ano de $4,699 até 2027-01-04."
          },
          {
            "q": "O Olares One roda Windows?",
            "a": "Sim. A Olares documenta uma máquina virtual Windows, que usa os gráficos integrados da Intel, e uma instalação nativa em um segundo SSD ou no lugar do Olares OS, que pode usar a RTX 5090 Mobile."
          },
          {
            "q": "Dá para montar um cluster com dois Olares One?",
            "a": "Segundo a Olares, sim, pela linha de comando. O cluster soma memória e capacidade total para cargas maiores ou paralelas; não dobra a velocidade de uma única tarefa."
          },
          {
            "q": "Quais são a garantia e as regras de devolução?",
            "a": "A Olares informa garantia limitada de hardware de 2 anos, venda final com troca em 7 dias se chegar com defeito e 14 dias de arrependimento para pedidos na UE."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Modelos de 70B em hardware de consumo](/pt/local-llms/70b-models-consumer-hardware) — onde o Olares One aparece na comparação de VRAM",
          "[Mini PC ASUS para IA local](/pt/power-local-llm/asus-mini-pc-local-ai) — alternativas menores em mini PC",
          "[Guia de compra de GPU para LLMs locais](/pt/power-local-llm/best-gpu-buying-guide-local-llm-2026) — VRAM por dólar",
          "[Melhores mini PCs para Home Assistant + IA local](/pt/smart-home/best-mini-pc-home-assistant-local-ai) — a faixa econômica dos mini PCs"
        ]
      }
    }
  },
  "zh": {
    "freshness_tier": "semi_annual",
    "publishDate": "2026-10-31",
    "dateModified": "2026-12-13",
    "next_refresh_due": "2027-04-30",
    "current_hardware_mentioned": [
      "Olares One",
      "Intel Core Ultra 9 275HX",
      "NVIDIA GeForce RTX 5090 Mobile"
    ],
    designSkin: 'hub',
    "theme": "Decision & Comparison",
    "heroImage": "/images/olares-one-local-ai-review-hero-zh.webp",
    affiliateDisclosure: true,
    "title": "Olares One 评测：搭载 RTX 5090 Mobile 的紧凑型 AI 桌面主机，适合本地大模型",
    "seoTitle": "Olares One 评测：RTX 5090 Mobile AI 主机，$4,999",
    "intro": "Olares One 是一台紧凑型桌面 AI 计算机（体积 3.5 L，为 Olares 自己公布的数据），搭载笔记本级 NVIDIA RTX 5090 Mobile（24 GB GDDR7）、Intel Core Ultra 9 275HX、96 GB DDR5-5600（据 Olares 称可升级至 128 GB）和 2 TB NVMe SSD，运行 Olares OS。原价为 $4,999；Olares 设定的节日价为 $4,699，至 2027-01-04。本页汇总了厂商公布的规格、Olares 通过电子邮件发给我们的数据（标注为“厂商声明”，并已对照 Olares 自己的产品页核对），以及 PromptQuorum 对这台主机能做什么、不能做什么的判断。PromptQuorum 没有测试过实机，与 Olares 没有任何联盟（affiliate）协议，也不会从本页获得任何收益。",
    "metaDescription": "Olares One 评测：RTX 5090 Mobile 24 GB、96 GB DDR5、$4,999（2027-01-04 前 $4,699）。规格、厂商声明、基准测试，无联盟链接。",
    "twitterDescription": "Olares One：RTX 5090 Mobile（24 GB）、Core Ultra 9 275HX、96 GB DDR5，$4,999（2027-01-04 前 $4,699）。规格、厂商基准测试，以及独立、非联盟的结论。",
    "readTime": "阅读约 8 分钟",
    "educationalLevel": "Intermediate",
    "audience": "正在考虑购买紧凑型、开箱即用的本地 AI 桌面主机，用于运行 30B 级模型以及部分卸载的 70B 模型的买家",
    "primaryTerm": "Olares One review",
    "targetKeywords": [
      "olares one review",
      "olares one price",
      "olares one rtx 5090 mobile",
      "olares one llama 70b",
      "olares os local ai"
    ],
    "leadAnswerBlock": "**Olares One 是一台紧凑型 AI 桌面主机，配备 RTX 5090 Mobile（24 GB GDDR7）、96 GB DDR5 和 2 TB SSD；Olares 官方页面标明原价 $4,999，节日价 $4,699 至 2027-01-04。** PromptQuorum 对已公布规格的判断：中等规模模型（约 30B 级、4 bit）可以放进显存，而 70B 模型只能通过部分卸载到系统内存来运行。Olares 通过邮件发给我们更快的 70B 数据和更低的噪音数值，但二者都没有出现在其产品页上，因此我们将其作为未经验证的厂商声明展示。本页不是联盟页面——PromptQuorum 与 Olares 没有任何协议，也不会获得任何佣金。→ [Olares One 产品页](https://www.olares.com/one)",
    "quickAnswerTop": {
      "zh": {
        "question": "Olares One 是一台好的本地 AI 桌面主机吗？",
        "answer": "如果你想要在小巧安静的机箱里获得 24 GB 高速 GDDR7 显存，并且更愿意用一体化系统而不是自己组装电脑，它是一台实力不错的开箱即用主机。对于 70B 模型，24 GB 显存是瓶颈：模型的一部分会放在系统内存中，速度会大幅下降。Olares 公布了多个模型的基准测试，但没有 70B 模型的数据。",
        "bullets": [
          "GPU：NVIDIA RTX 5090 Mobile，24 GB GDDR7，最大 TGP 175 W（Olares）",
          "CPU 与内存：Intel Core Ultra 9 275HX，96 GB（2×48 GB）DDR5-5600，可升级至 128 GB（Olares）",
          "存储与接口：2 TB NVMe，另有第二个 SSD 插槽，Thunderbolt 5，2.5 GbE，Wi-Fi 7，HDMI 2.1",
          "olares.com/one 价格：原价 $4,999，节日价 $4,699（至 2027-01-04）",
          "PromptQuorum 与 Olares 没有联盟协议，也不会从本页获得任何收益"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "适合买 / 不适合买",
        "anchor": "buy-skip-if"
      },
      {
        "label": "TL;DR",
        "anchor": "tldr"
      },
      {
        "label": "结论",
        "anchor": "verdict"
      },
      {
        "label": "无联盟、无佣金",
        "anchor": "no-affiliate"
      },
      {
        "label": "规格",
        "anchor": "specs"
      },
      {
        "label": "已核对的厂商声明",
        "anchor": "vendor-claims"
      },
      {
        "label": "Olares 基准测试",
        "anchor": "benchmarks"
      },
      {
        "label": "第三方报告",
        "anchor": "reports"
      },
      {
        "label": "购买渠道与当前价格",
        "anchor": "where-to-buy"
      },
      {
        "label": "替代方案",
        "anchor": "alternatives"
      },
      {
        "label": "我们的评估方法",
        "anchor": "methodology"
      },
      {
        "label": "常见问题",
        "anchor": "faq"
      }
    ],
    "snippetBlocks": [
      {
        "type": "one-sentence",
        "content": "Olares One 是一台紧凑型桌面 AI 计算机，配备 RTX 5090 Mobile（24 GB GDDR7）、96 GB DDR5 和 Olares OS，原价 $4,999（节日促销价 $4,699，至 2027-01-04）。"
      },
      {
        "type": "plain-terms",
        "content": "这是一台小巧安静、可直接运行本地 AI 模型的电脑。它的显卡有 24 GB 高速显存；比这更大的模型会溢出到较慢的主内存，运行速度会慢得多。我们没有测试过它，你购买它我们也不会获得任何收益。"
      }
    ],
    "sections": {
      "buyIfSkipIf": {
        "id": "buy-skip-if",
        "title": "适合买 / 不适合买",
        "highlight": true,
        "content": "快速决策指南——Olares One 适合你吗？这是 PromptQuorum 对已公布规格的判断，不是实机测试。",
        "items": [
          "**在以下情况下适合购买 Olares One：**",
          "你想在小型桌面主机（320 × 197 × 55 mm，2.15 kg）里获得 24 GB GDDR7 显存，而不是自己组装一台塔式机箱",
          "你想要一套打包好的本地 AI 操作系统（Olares OS），而不是自己配置驱动和运行环境",
          "你主要运行约 30B 以内、4 bit 的模型，这类模型可以完全放进显存",
          "你看重低待机噪音（Olares 公布待机为 19 dB）",
          "**在以下情况下不适合购买 Olares One：**",
          "你的主要目标是快速的 70B 推理——24 GB 显存会迫使部分模型卸载到系统内存",
          "你想要每 GB 显存的最低价格——二手桌面显卡通常便宜得多，代价是体积和噪音",
          "你在购买前需要独立测得的基准数据——Olares 的数字是其自测结果，我们没有测试过实机"
        ],
        "affiliateLinks": [
          {
            "label": "Olares One 产品页 →",
            "url": "https://www.olares.com/one",
            "productName": "Olares One",
            "productCategory": "AI Desktop",
            "priceRange": "$4,999 regular ($4,699 holiday price until 2027-01-04)"
          }
        ]
      },
      "tldr": {
        "id": "tldr",
        "title": "要点(TL;DR)",
        "isTldr": true,
        "items": [
          "Olares One：Intel Core Ultra 9 275HX、24 GB GDDR7 的 RTX 5090 Mobile、96 GB DDR5-5600（可升级至 128 GB）、2 TB NVMe——规格来自 olares.com/one",
          "Olares 公布了自测基准，例如 Qwen3.8-27B 单请求 93 tokens/s；详见基准测试一节",
          "olares.com/one 价格：原价 $4,999，节日价 $4,699（立省 $300，至 2027-01-04）",
          "Olares 还通过邮件提供了 Llama 3 70B（Q4_K_M）18–22 tokens/s，以及满载低于 32 dB——这两个数据都不在其产品页上，我们也无法验证",
          "PromptQuorum 估算：在 24 GB 显存上运行 70B Q4_K_M 需要部分卸载，因此每秒几个 token 比 18–22 更符合实际（参见 70B 指南）",
          "本页不是联盟页面：PromptQuorum 与 Olares 没有协议，不添加联盟标记，也不获得任何佣金"
        ]
      },
      "verdict": {
        "id": "verdict",
        "image": "/images/olares-one-desk.webp",
        "imageAlt": "放在桌面上的紧凑型台式机 Olares One",
        "imageCaption": "桌面上的 Olares One（320 × 197 × 55 mm）。照片：Olares",
        "title": "结论",
        "content": "**Olares One 是一台规格扎实的紧凑型主机，适合想要开箱即用的本地 AI 桌面主机、并能接受原价 $4,999（2027-01-04 前 $4,699）的人。** 它的 24 GB GDDR7 显存适合中等规模模型和快速的提示词处理；96 GB DDR5 为 70B 模型提供了容量，但容量不等于速度——放在系统内存里的层只能按 DDR5 的带宽运行。它最有力的理由是便利性和体积，而不是每 GB 显存的价格。我们没有测试过实机，因此请将本文视为对已公布规格的解读；任何基准测试数据——无论来自 Olares 还是我们——在独立测试确认之前，都应视为未经验证。"
      },
      "independence": {
        "id": "no-affiliate",
        "title": "无联盟、无佣金",
        "highlight": true,
        "content": "**本页不是联盟页面。** PromptQuorum 与 Olares 没有联盟协议，不会因本页获得任何佣金、费用或报酬，也不会在任何链接中添加联盟参数。Olares One 这一页是在 Olares 主动联系我们并提供产品信息之后撰写的；Olares 自己把价格优惠称为“partner quote”，但这是 Olares 的用语，并不代表它与 PromptQuorum 存在合作伙伴关系。",
        "items": [
          "指向 olares.com 和 shop.olares.com 的链接只是普通参考链接，无论你是否购买，PromptQuorum 都不会因此获得任何收益",
          "Olares 发给我们的数据，凡出现之处均标注为厂商声明",
          "当厂商声明与 Olares 自己的产品页冲突时，我们会同时展示两者，并说明哪一个是公开发布的"
        ]
      },
      "specs": {
        "id": "specs",
        "image": "/images/olares-one-cooling.webp",
        "imageAlt": "Olares One 内部散热结构分解图",
        "imageCaption": "Olares One 的内部散热结构（厂商提供的示意图）。图片：Olares",
        "title": "Olares One 规格",
        "content": "**以下为厂商在 olares.com/one 公布的规格。** 该页面的价格见“购买渠道与当前价格”。",
        "columns": [
          "组件",
          "规格（Olares）"
        ],
        "rows": [
          {
            "组件": "CPU",
            "规格（Olares）": "Intel Core Ultra 9 275HX，24 核，最高 5.4 GHz，36 MB 缓存"
          },
          {
            "组件": "GPU",
            "规格（Olares）": "NVIDIA GeForce RTX 5090 Mobile，24 GB GDDR7，最大 TGP 175 W"
          },
          {
            "组件": "内存",
            "规格（Olares）": "96 GB（2×48 GB）DDR5-5600，可升级至 128 GB"
          },
          {
            "组件": "存储",
            "规格（Olares）": "2 TB NVMe SSD（PCIe 4.0），另有第二个 PCIe SSD 插槽"
          },
          {
            "组件": "接口",
            "规格（Olares）": "1× Thunderbolt 5、1× 2.5 GbE RJ45、1× USB-A 3.2 Gen2、1× HDMI 2.1"
          },
          {
            "组件": "无线",
            "规格（Olares）": "Wi-Fi 7，Bluetooth 5.4"
          },
          {
            "组件": "尺寸与重量",
            "规格（Olares）": "320 × 197 × 55 mm（约 3.5 L），2.15 kg（含电源 3.1 kg）"
          },
          {
            "组件": "噪音（Olares 实验室数据）",
            "规格（Olares）": "待机 19 dB；全功率 38.8 dB（GPU 175 W + CPU 55 W），在 25 °C、0.5 m 处测得"
          },
          {
            "组件": "功耗",
            "规格（Olares）": "330 W 电源；待机 30 W；静音模式下 GPU 95 W，性能模式下 175 W"
          },
          {
            "组件": "软件",
            "规格（Olares）": "Olares OS（Olares 称其为开源），免费系统更新"
          }
        ]
      },
      "vendorClaims": {
        "id": "vendor-claims",
        "title": "已核对的厂商声明",
        "content": "**Olares 于 2026-10-31 通过电子邮件向我们发送了这些数据。PromptQuorum 没有复现其中任何一项。** 下表将每项声明与 Olares 自己产品页上公布的内容以及 PromptQuorum 的估算进行对照。",
        "columns": [
          "厂商声明（邮件）",
          "Olares 产品页",
          "PromptQuorum 状态"
        ],
        "rows": [
          {
            "厂商声明（邮件）": "Llama 3 70B（Q4_K_M）：持续约 18–22 tokens/s",
            "Olares 产品页": "没有 Llama 3 70B 数据；已公布的基准测试针对其他模型",
            "PromptQuorum 状态": "未经验证。我们的估算更低：Q4_K_M 的 70B 模型大于 24 GB 显存，因此一部分要从 DDR5 系统内存运行（70B 指南中约为 2–4 tokens/s）"
          },
          {
            "厂商声明（邮件）": "RTX 5090M 搭配“96 GB 统一内存”",
            "Olares 产品页": "96 GB DDR5 系统内存，外加独立的 24 GB GDDR7 显存",
            "PromptQuorum 状态": "产品页描述的是相互独立的内存池，而不是统一内存"
          },
          {
            "厂商声明（邮件）": "持续满载低于 32 dB",
            "Olares 产品页": "待机 19 dB，全功率 38.8 dB，最大负载下低于 39 dB（25 °C，0.5 m）",
            "PromptQuorum 状态": "与已公布数据冲突；我们采用产品页上的数值"
          },
          {
            "厂商声明（邮件）": "deepseek-v4.1-flash-10.17 多机部署，本地延迟低于毫秒级",
            "Olares 产品页": "未公布此类模型或延迟数据",
            "PromptQuorum 状态": "未经验证：我们无法确认该模型名称，而且亚毫秒延迟对文本生成来说不是有意义的指标"
          }
        ]
      },
      "benchmarks": {
        "id": "benchmarks",
        "title": "Olares 公布的基准测试",
        "content": "**Olares 在其[基准测试网站](https://www.olares.com/benchmarks/hardware/olares-one)上公布了自测结果。** 这些是厂商于 2026 年 11 月测得的数据，单请求并使用推测解码；PromptQuorum 未复现。",
        "columns": [
          "模型",
          "推理引擎与格式",
          "Tokens/s"
        ],
        "rows": [
          {
            "模型": "Qwen3.8-27B",
            "推理引擎与格式": "llama.cpp, NVFP4 LOW",
            "Tokens/s": "93"
          },
          {
            "模型": "Qwen3.8-27B",
            "推理引擎与格式": "llama.cpp, UD-Q4_K_XL",
            "Tokens/s": "71"
          },
          {
            "模型": "Qwen3.8-Flash-Next",
            "推理引擎与格式": "Strata, Q2_0",
            "Tokens/s": "166"
          },
          {
            "模型": "Qwen3.8-Flash-Next",
            "推理引擎与格式": "Strata, UD-IQ4_XS",
            "Tokens/s": "92"
          }
        ],
        "items": [
          "速度取决于模型和推理引擎；这些结果并不能说明稠密 70B 模型的运行速度。"
        ]
      },
      "reports": {
        "id": "reports",
        "title": "第三方报告",
        "content": "**公开的实际使用报告数量很少，其中至少两份使用了 Olares 提供的设备。** PromptQuorum 没有测试过实机，也未核实这些观察。",
        "items": [
          "[DB Tech](https://dbtechreviews.com/2025/11/14/olares-one-review-this-3k-personal-ai-server-with-rtx-5090-mobile-changes-everything/)（Olares 以赠送设备方式赞助，未支付现金）称运行 GPT-OSS:20B 约 125–130 tokens/s",
          "[Mickhat](https://mickhat.xyz/blog/olares-one-daily-use/)（免费获得并保留设备）在 Windows 下使用一周：满载时可听到风扇声，短暂接近 105 °C，随后为 82–84 °C",
          "[Caschy's Blog](https://stadt-bremerhaven.de/olares-one-ein-erster-eindruck-vom-lokalen-ki-rechner/)（德文初步印象）认为硬件设计周到，但软件及管理操作在多处仍较粗糙"
        ]
      },
      "whereToBuy": {
        "id": "where-to-buy",
        "title": "购买渠道与当前价格",
        "content": "**价格和促销会变动——[请查看商店页面](https://shop.olares.com/products/olares-one)。** 价格截至 2026-12-13，来自 olares.com/one（单一配置）。",
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "节日促销价",
            "说明": "$4,699 USD，立减 $300，无需优惠码，至 2027-01-04"
          },
          {
            "项目": "原价",
            "说明": "$4,999 USD"
          },
          {
            "项目": "发货",
            "说明": "现货订单一般在 2 个工作日内发货（[配送政策](https://shop.olares.com/policies/shipping-policy)）"
          },
          {
            "项目": "保修",
            "说明": "自收货日起 2 年有限硬件保修（[保修政策](https://shop.olares.com/pages/warranty-policy)）"
          },
          {
            "项目": "退货",
            "说明": "售出不退；到货故障 7 天内换货；欧盟订单 14 天撤回权（[退款政策](https://shop.olares.com/policies/refund-policy)）"
          }
        ],
        "items": [
          "PromptQuorum 不会从任何购买中获得收益：本页上的链接只是普通参考链接，不带任何联盟标记。",
          "下单前请在结账页确认最终价格、运费、税费和进口关税。"
        ],
        "affiliateLinks": [
          {
            "label": "Olares 商店页面 →",
            "url": "https://shop.olares.com/products/olares-one",
            "productName": "Olares One",
            "productCategory": "AI Desktop",
            "priceRange": "$4,999 regular ($4,699 holiday price until 2027-01-04)"
          }
        ]
      },
      "alternatives": {
        "id": "alternatives",
        "title": "可考虑的替代方案",
        "content": "**合适的替代方案取决于你更看重体积、每美元显存，还是内存容量。**",
        "items": [
          "**想要每美元最多的显存，并且能接受塔式机箱 →** 台式显卡装机；参见[显卡选购指南](/zh/power-local-llm/best-gpu-buying-guide-local-llm-2026)和[工作站装机指南](/zh/power-local-llm/local-ai-workstation-build-guide)。",
          "**想在同一个内存池中运行大模型 →** 配备大容量统一内存的 Apple Silicon Mac；参见[最适合本地 AI 的 Mac](/zh/power-local-llm/best-mac-for-local-ai-2026)。",
          "**想要更小、更便宜的主机来运行轻量模型 →** Ryzen 或 Intel 迷你主机；参见[适用于本地 AI 的华硕迷你主机](/zh/power-local-llm/asus-mini-pc-local-ai)和[Home Assistant 迷你主机横评](/zh/smart-home/best-mini-pc-home-assistant-local-ai)。",
          "**想知道 24 GB 能跑什么 →** 参见[消费级硬件上的 70B 模型指南](/zh/local-llms/70b-models-consumer-hardware)，其中包含 Olares One。"
        ]
      },
      "methodology": {
        "id": "methodology",
        "title": "我们的评估方法",
        "content": "**PromptQuorum 没有测试过 Olares One。** 本页将信息分为三类，方便你看清哪些是已确认的。",
        "items": [
          "**厂商公布：** olares.com 的规格、噪音数据、价格和基准测试，以及商店的配送、保修和退款政策。",
          "**厂商声明：** Olares 通过邮件发给我们的数据——仅作为声明展示，绝不当作测试结果。",
          "**PromptQuorum 估算：** 根据显存大小和内存带宽对模型适配度与速度做出的推断，不是实测。",
          "**第三方报告：** 他人发布的实际使用感受，注明来源以及是否为免费提供的设备。"
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Olares One 是什么？",
            "a": "Olares 推出的一款紧凑型桌面 AI 计算机，配备 Intel Core Ultra 9 275HX、24 GB GDDR7 的 RTX 5090 Mobile、96 GB DDR5-5600 和 2 TB NVMe SSD，运行 Olares OS。"
          },
          {
            "q": "Olares One 多少钱？",
            "a": "olares.com/one 标明原价 $4,999，节日价 $4,699 USD 至 2027-01-04。只有一种配置。"
          },
          {
            "q": "Olares One 能运行 70B 模型吗？",
            "a": "可以，但需要部分卸载。Q4_K_M 的 70B 模型大于 24 GB 显存，因此一部分要从 DDR5 系统内存运行。PromptQuorum 的估算约为 2–4 tokens/s；Olares 通过邮件给出 18–22 tokens/s，该数据并未在其产品页上公布，我们也无法验证。"
          },
          {
            "q": "Olares One 噪音大吗？",
            "a": "Olares 公布待机 19 dB、全功率 38.8 dB，测量条件为 25 °C、0.5 m。Olares 的一封邮件称满载低于 32 dB，这与产品页相冲突。"
          },
          {
            "q": "这是联盟页面吗？",
            "a": "不是。PromptQuorum 与 Olares 没有联盟协议，不在链接中添加联盟参数，也不会从本页获得任何佣金或费用。"
          },
          {
            "q": "PromptQuorum 测试过 Olares One 吗？",
            "a": "没有。本页使用的是厂商公布的规格、明确标注的厂商声明以及 PromptQuorum 的估算。"
          },
          {
            "q": "为什么有些评测说 Olares One 售价 $2,999？",
            "a": "$2,999 是 2025 年底公布的 Kickstarter 众筹价格。常规零售价为 $4,999，节日价 $4,699 至 2027-01-04。"
          },
          {
            "q": "Olares One 能运行 Windows 吗？",
            "a": "可以。Olares 文档介绍了两种方式：Windows 虚拟机（使用 Intel 核显），以及在第二块 SSD 上或替换 Olares OS 进行原生安装（可使用 RTX 5090 Mobile）。"
          },
          {
            "q": "两台 Olares One 能组成集群吗？",
            "a": "Olares 称可以，需用命令行操作。集群可为更大或并行的任务增加内存和总吞吐量，但单个任务的速度不会翻倍。"
          },
          {
            "q": "保修和退货条款是什么？",
            "a": "Olares 标明 2 年有限硬件保修；售出不退，到货故障可在 7 天内换货；欧盟订单有 14 天撤回权。"
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[消费级硬件上的 70B 模型](/zh/local-llms/70b-models-consumer-hardware) — Olares One 在显存对比中的位置",
          "[适用于本地 AI 的华硕迷你主机](/zh/power-local-llm/asus-mini-pc-local-ai) — 更小的迷你主机替代方案",
          "[本地大模型显卡选购指南](/zh/power-local-llm/best-gpu-buying-guide-local-llm-2026) — 每美元显存",
          "[适用于 Home Assistant + 本地 AI 的最佳迷你主机](/zh/smart-home/best-mini-pc-home-assistant-local-ai) — 迷你主机的预算端"
        ]
      }
    }
  }
}
