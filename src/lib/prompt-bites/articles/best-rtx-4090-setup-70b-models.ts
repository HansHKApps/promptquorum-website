import type { Language } from '@/lib/blog/blogContent'
import type { PromptBiteArticle } from '../types'

export const article: Partial<Record<Language, PromptBiteArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/best-rtx-4090-setup-70b-models-overview-hero-en.webp',
    title: 'Best RTX 4090 Setup for Running 70B Models?',
    seoTitle: 'RTX 4090: Best Model & 70B Setup 2026 | Prompt Bites',
    metaDescription: 'A single RTX 4090 (24 GB) cannot fit a 70B model at Q4 (~43 GB). Strong single-4090 models: Qwen3.8-27B or Gemma 4 26B-A4B. For 70B, use two 4090s.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    current_models_mentioned: ['Qwen3.8-27B', 'Gemma 4 26B-A4B', 'Gemma 4 31B', 'Qwen3.6-35B-A3B', 'Qwen4-35B-A3B', 'Llama 3.3 70B'],
    current_hardware_mentioned: ['RTX 4090 24 GB', 'dual RTX 4090', 'RTX 3090 24 GB', 'RTX 5090 32 GB'],
    educationalLevel: 'Advanced',
    audience: 'Enthusiasts planning a 70B-capable local LLM build around RTX 4090s',
    affiliateDisclosure: true,
    affiliatePage: true,
    parentArticle: '/power-local-llm/best-gpu-buying-guide-local-llm-2026',
    siblingBites: ['best-gpu-under-1000-local-llm', 'vram-for-70b-model'],
    is_living_page: false,
    leadAnswerBlock: '<strong>A single RTX 4090 (24 GB) cannot hold a 70B model at Q4_K_M: Llama 3.3 70B\'s file is 42.5 GB.</strong> Realistic setups: two RTX 4090s (48 GB combined), one 4090 with a 2-bit IQ2_XS file (about 21 GB, lower quality), or one 4090 with CPU/RAM offload (slower).',
    toc: [
      { label: 'Recommended Setup: Two RTX 4090s (48 GB Combined)', anchor: '#best-pick' },
      { label: 'Dual RTX 4090 vs Single RTX 4090 + Quantization', anchor: '#comparison' },
      { label: 'Recommended Model for a Single RTX 4090', anchor: '#best-model' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Related Reading', anchor: '#related' },
    ],
    quickAnswerTop: {
      en: {
        question: 'What GPU setup do you need to run a 70B model with an RTX 4090?',
        answer: 'A single RTX 4090 cannot hold a 70B model at Q4_K_M: Llama 3.3 70B\'s file is 42.5 GB against 24 GB on the card. Two RTX 4090s (48 GB combined), one 4090 with a 2-bit IQ2_XS file (about 21 GB), or CPU offload are the three realistic options.',
        bullets: [
          'A 70B model needs about 43 GB at Q4_K_M (Llama 3.3 70B: 42.5 GB file, bartowski GGUF on Hugging Face, read on 23 December 2026), well above one RTX 4090\'s 24 GB.',
          'Two RTX 4090s (48 GB combined) with llama.cpp (layer split by default) or vLLM (tensor parallel) is a straightforward Q4_K_M path.',
          'One RTX 4090 fits 70B only as a 2-bit file such as IQ2_XS (about 21 GB); the Q2_K file (26.4 GB) does not fit, and quality drops visibly versus Q4.',
          'For a single RTX 4090, run Qwen3.8-27B or Gemma 4 26B-A4B at Q4 instead of a 70B model squeezed to 2 bits.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'A 70B model needs about 43 GB at Q4 (Llama 3.3 70B Q4_K_M: 42.5 GB) — a single RTX 4090\'s 24 GB is not enough',
          'Strong Q4_K_M setup: two RTX 4090s (48 GB combined) via llama.cpp (layer split) or vLLM (tensor parallel)',
          'Single-4090 workaround: only a 2-bit file such as IQ2_XS (about 21 GB) fits; Q2_K (26.4 GB) does not, and quality drops visibly',
          'CPU/RAM offload (llama.cpp `--n-gpu-layers`) works on one 4090 but drops throughput significantly',
          'A good pick for one RTX 4090: a 27B–35B-class model at Q4 (Qwen3.8-27B, Gemma 4 26B-A4B) — not a 70B squeezed to 2 bits',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Recommended Setup: Two RTX 4090s (48 GB Combined)',
        content: [
          '<strong>A strong RTX 4090 setup for running a 70B model at Q4_K_M quality is two RTX 4090s combined for 48 GB of VRAM, run via llama.cpp or vLLM.</strong> Llama 3.3 70B at Q4_K_M is a 42.52 GB file in the bartowski GGUF release on Hugging Face (read on 23 December 2026), so 48 GB clears it with about 5.5 GB left for context and runtime overhead.',
          'This needs a motherboard and case with two PCIe x16 slots (ideally both at x8 or better) and room for two large cards. NVIDIA lists 450 W total graphics power and an 850 W minimum system power for one RTX 4090 ([nvidia.com](https://www.nvidia.com/en-us/geforce/graphics-cards/40-series/rtx-4090/), read on 23 December 2026); dual-4090 guides read on the same date suggest power supplies of roughly 1,000 to 1,600 W ([dev.to](https://dev.to/thurmon_demich/best-gpu-for-llama-70b-in-2026-48gb-vram-required-3jal), [InsiderLLM](https://insiderllm.com/guides/running-70b-models-locally-vram-guide/), [tilnote](https://tilnote.io/pages/69fac79761d4abc7e5be03f8)). In software, llama.cpp splits layers across GPUs by default (`--split-mode layer`), and `--tensor-split` only sets how much of the model each GPU holds; its true tensor-parallel mode (`--split-mode tensor`) is marked experimental in the llama.cpp multi-GPU docs (read on 23 December 2026). vLLM offers tensor parallelism with `--tensor-parallel-size 2` ([vLLM docs](https://docs.vllm.ai/en/stable/serving/parallelism_scaling.html), read on 23 December 2026).',
          'If a second RTX 4090 is not in budget, the single-GPU fallback is a 2-bit file. For Llama 3.3 70B, IQ2_XS is about 21.1 GB and leaves little room for context, while the Q2_K file is 26.4 GB and does not fit 24 GB (bartowski GGUF sizes, read on 23 December 2026). Output quality drops clearly versus Q4. CPU/RAM offload (splitting layers between GPU and system RAM) is the other single-GPU option; it works, but throughput drops sharply, to single-digit tokens per second ([InsiderLLM](https://insiderllm.com/guides/running-70b-models-locally-vram-guide/) reports 1-5 tokens per second).',
          'Context also needs VRAM. From the Llama 3.3 70B configuration ([config.json, Unsloth mirror](https://huggingface.co/unsloth/Llama-3.3-70B-Instruct/blob/main/config.json); 80 layers, 8 KV heads, head dimension 128), PromptQuorum calculates about 0.33 MB per token for an FP16 KV cache, or about 2.6 GB for 8,000 tokens. The roughly 5.5 GB left on two RTX 4090s after the 42.5 GB model therefore covers no more than about 16,000 tokens before runtime overhead.',
          'Prices: [InsiderLLM\'s tracker](https://insiderllm.com/guides/nvidia-gpu-prices-rising/) (page dated 27 November 2026, read on 23 December 2026) lists used RTX 4090s sold on eBay US at $2,575-3,010 per card (October 2026), so two cards cost about $5,150-6,020; [aliteq.com](https://aliteq.com/rtx-4090-price) (published 23 December 2026) gives an average used listing price of $3,387 on 18 December 2026, about $6,770 for two. Two used RTX 3090s, the cheaper route to 48 GB, are $1,500-1,725 each in InsiderLLM\'s November 2026 data, about $3,000-3,450 for two. These figures come from third-party trackers and were not measured by PromptQuorum; prices in your country can differ.',
        ],
        callouts: [
          { type: 'note', text: 'PSU sizing and power limits depend on the whole system. Check the card and PSU manufacturers\' specifications; this page is not electrical advice.' },
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=RTX%204090%2024GB',
            productName: 'NVIDIA RTX 4090 24GB',
            productCategory: 'gpu',
            priceRange: '2575-3010',
            label: 'Search RTX 4090 on Amazon',
          },
          {
            url: 'https://www.amazon.com/s?k=ATX%203.0%20power%20supply',
            productName: 'ATX 3.0 power supply',
            productCategory: 'psu',
            label: 'Check ATX 3.0 PSU prices on Amazon',
          },
        ],
      },
      bestModels: {
        id: 'best-model',
        title: 'Recommended Model for a Single RTX 4090',
        content: [
          '<strong>A good pick for a single RTX 4090 is a current 27B–35B-class model at Q4, not a 70B model squeezed to 2 bits.</strong> A 27B–32B model at Q4 stays within 24 GB without the quality loss of 2-bit quantization, which may affect code and math tasks more; results vary. Picks follow [Best Local LLMs 2026](/local-llms/best-local-llms-2026).',
        ],
        items: [
          'Qwen3.8-27B (`ollama pull qwen3.8:27b`) — listed as best overall in [Best Local LLMs 2026](/local-llms/best-local-llms-2026); 18-19 GB download on Ollama (read on 23 December 2026). [Atomic Chat](https://atomic.chat/blog/guides/best-local-llms-for-rtx-4090) measured 48.5 tokens/s generation speed (4K-token prompt) and 18,222 MiB of VRAM at 32K context on a desktop RTX 4090 with an AD-Q4_K_M GGUF (llama.cpp b10988, 21 September 2026; vendor measurement, Atomic Chat also makes an app), so long contexts get tight on 24 GB',
          'Gemma 4 26B-A4B — mixture-of-experts, about 17 GB at Q4_K_M (Unsloth GGUF: 16.95 GB on Hugging Face, read on 23 December 2026); [Atomic Chat](https://atomic.chat/blog/guides/best-local-llms-for-rtx-4090) measured 194.1 tokens/s generation speed (4K-token prompt) on the same RTX 4090 with a Q4_K_M GGUF, and it leaves more room for context than Qwen3.8-27B (17,572 MiB versus 18,222 MiB at 32K context)',
          'Gemma 4 31B — 19-20 GB on Ollama (read on 23 December 2026); [Atomic Chat](https://atomic.chat/blog/guides/best-local-llms-for-rtx-4090) measured 48.7 tokens/s generation speed (4K-token prompt) and 20,380 MiB at 32K context with an IQ4_XS file, so context headroom is smaller',
          'Qwen3.6-35B-A3B — mixture-of-experts alternative with about 3B active parameters per token; the Ollama build is 23 GB (Ollama library, read on 23 December 2026), so little room is left for context on 24 GB',
          'Qwen4-35B-A3B — 37 GB on Ollama (read on 23 December 2026), so it does not fit one RTX 4090 and needs offload or two cards',
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Dual RTX 4090 vs Single RTX 4090 + Quantization',
        content: [
          'Dual RTX 4090 gives Q4 quality at real cost (a second card plus a beefier PSU and case). Single RTX 4090 + a 2-bit file keeps the build to one card but can lose output quality on tasks that need precision, like code generation or math.',
          'A middle path: run a 32B model instead of 70B on a single RTX 4090 at Q4 (fits in 24 GB) — in some tasks a well-chosen 32B model can come close to a quality-degraded 70B; test your own prompts.',
          'For coding specifically, a current 27B–32B model at Q4 is the practical choice on one RTX 4090: it fits entirely on the GPU, while a 70B only fits as a 2-bit file, where code and math results may degrade more. Two RTX 4090s running a 70B at Q4 add capacity, but for some coding tasks the gap to a current 27B model may be small; results vary, so test your own prompts before buying a second card.',
          'If a second RTX 4090 is not in the budget, you can <a href="/power-local-llm/best-cloud-gpu-providers" class="text-primary hover:underline">rent a GPU for 70B models</a> instead; the <a href="/power-local-llm/runpod-review" class="text-primary hover:underline">Runpod review</a> covers one provider in detail.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can NVLink combine two RTX 4090s\' VRAM?',
            a: 'No. NVIDIA lists NVLink as not supported on the RTX 4090 ([nvidia.com](https://www.nvidia.com/en-us/geforce/graphics-cards/40-series/rtx-4090/), read on 23 December 2026). Multi-GPU VRAM pooling for LLM inference works through software splitting in tools like llama.cpp (layer split) and vLLM (tensor parallel), not a hardware bridge, and runs over PCIe.',
          },
          {
            q: 'Can a 70B model run on one RTX 4090 at 2-bit?',
            a: 'Only the smallest files fit. For Llama 3.3 70B, IQ2_XS is about 21.1 GB and fits with little room for context, IQ2_M is 24.1 GB and does not, and Q2_K is 26.4 GB and does not (bartowski GGUF sizes, read on 23 December 2026). Casual chat can work, but precision tasks such as math, code and multi-step reasoning may degrade more; for those, a 32B model at Q4 on one card can do better, so test your own prompts.',
          },
          {
            q: 'What motherboard do I need for two RTX 4090s?',
            a: 'A board with two PCIe x16 slots, ideally both wired for at least x8 electrical lanes (check the manual — many consumer boards drop the second slot to x4). A workstation or HEDT-class board avoids this bottleneck entirely.',
          },
          {
            q: 'Does dual-GPU inference double the tokens per second?',
            a: 'No. Splitting a model across GPUs lets it fit, but adds communication overhead, and llama.cpp\'s default layer split passes the work from one GPU to the next instead of running both at once. Competitor guides read on 23 December 2026 give planning estimates of about 12-30 tokens per second for a 70B Q4_K_M on two RTX 4090s ([dev.to](https://dev.to/thurmon_demich/best-gpu-for-llama-70b-in-2026-48gb-vram-required-3jal) 12-18, [InsiderLLM](https://insiderllm.com/guides/running-70b-models-locally-vram-guide/) 20-25, [willitrunai](https://willitrunai.com/blog/2x-rtx-4090-llm-guide) 25-30); these are estimates, not PromptQuorum measurements.',
          },
          {
            q: 'What is the best model for a single RTX 4090?',
            a: 'A 27B–35B-class model at Q4. Qwen3.8-27B is listed as best overall (18-19 GB on Ollama; [Atomic Chat](https://atomic.chat/blog/guides/best-local-llms-for-rtx-4090) measured 18,222 MiB at 32K context with an AD-Q4_K_M GGUF, so long contexts get tight on 24 GB; vendor measurement, Atomic Chat also makes an app), and Gemma 4 26B-A4B (about 17 GB at Q4_K_M) leaves more room for context. Both avoid the quality loss of a 70B model squeezed to 2 bits.',
          },
          {
            q: 'Is a 32B model good enough for coding compared with a 70B model?',
            a: 'Yes for many coding tasks, but results vary: a current 27B–32B model at Q4 fits entirely on the GPU, while a 70B only fits as a 2-bit file, where code quality may suffer more. A 70B at Q4 on two RTX 4090s offers more capacity, but for some tasks the gap may be small; test your own prompts before buying a second card.',
          },
          {
            q: 'Does a 70B model fit on an RTX 5090 (32 GB)?',
            a: 'Not at Q4. A 70B model needs about 43 GB at Q4 (Llama 3.3 70B Q4_K_M: 42.5 GB), above the RTX 5090\'s 32 GB, so a single 5090 still needs lower-bit quantization or CPU offload for 70B.',
          },
          {
            q: 'What power supply do two RTX 4090s need?',
            a: 'NVIDIA lists 450 W total graphics power and an 850 W minimum system power for one RTX 4090, and notes that a higher rating may be needed depending on the system ([nvidia.com](https://www.nvidia.com/en-us/geforce/graphics-cards/40-series/rtx-4090/), read on 23 December 2026). For two cards, guides read on the same date suggest roughly 1,000-1,600 W ([dev.to](https://dev.to/thurmon_demich/best-gpu-for-llama-70b-in-2026-48gb-vram-required-3jal), [InsiderLLM](https://insiderllm.com/guides/running-70b-models-locally-vram-guide/), [tilnote](https://tilnote.io/pages/69fac79761d4abc7e5be03f8)). [tilnote](https://tilnote.io/pages/69fac79761d4abc7e5be03f8) also suggests limiting each card to about 350-380 W, which lowers peak draw. PSU sizing and power limits depend on the whole system. Check the card and PSU manufacturers\' specifications; this page is not electrical advice.',
          },
          {
            q: 'How much context fits with a 70B model on two RTX 4090s?',
            a: 'About 5.5 GB of VRAM remains after the 42.5 GB Q4_K_M file on 48 GB. From the Llama 3.3 70B configuration (80 layers, 8 KV heads, head dimension 128), PromptQuorum calculates about 0.33 MB per token for an FP16 KV cache, so 8,000 tokens take about 2.6 GB and the remainder allows no more than about 16,000 tokens before runtime overhead. A shorter context or a quantized KV cache stretches this.',
          },
          {
            q: 'How much do two RTX 4090s cost compared with two RTX 3090s?',
            a: '[InsiderLLM\'s tracker](https://insiderllm.com/guides/nvidia-gpu-prices-rising/) (page dated 27 November 2026) lists used RTX 4090s sold on eBay US at $2,575-3,010 per card in October 2026, about $5,150-6,020 for two; [aliteq.com](https://aliteq.com/rtx-4090-price) puts the average used listing at $3,387 on 18 December 2026, about $6,770 for two. Two used RTX 3090s at $1,500-1,725 each (InsiderLLM, November 2026) cost about $3,000-3,450 and also give 48 GB. These are third-party figures read on 23 December 2026, not PromptQuorum measurements.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Related Reading',
        items: [
          '[How Much VRAM for a 70B Model?](/prompt-bites/vram-for-70b-model) — the underlying VRAM math',
          '[Best GPU Under $1,000 for Local LLM Inference](/prompt-bites/best-gpu-under-1000-local-llm) — the single-4090 tier',
          '[Best GPU Buying Guide for Local LLMs 2026](/power-local-llm/best-gpu-buying-guide-local-llm-2026) — full budget-tier comparison',
          '[Rent a GPU for 70B models](/power-local-llm/best-cloud-gpu-providers) — [Runpod review](/power-local-llm/runpod-review)',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/best-rtx-4090-setup-70b-models-overview-hero-ar.webp',
    title: 'أفضل إعداد RTX 4090 لتشغيل نماذج 70B؟',
    seoTitle: 'RTX 4090: أفضل نموذج وإعداد 70B 2026 | Prompt Bites',
    metaDescription: 'بطاقة RTX 4090 واحدة (24 GB) لا تستوعب نموذج 70B بدقة Q4 (~43 GB). نموذجان قويان لبطاقة واحدة: Qwen3.8-27B أو Gemma 4 26B-A4B. وللنموذج 70B بطاقتان.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    current_models_mentioned: ['Qwen3.8-27B', 'Gemma 4 26B-A4B', 'Gemma 4 31B', 'Qwen3.6-35B-A3B', 'Qwen4-35B-A3B', 'Llama 3.3 70B'],
    current_hardware_mentioned: ['RTX 4090 24 GB', 'dual RTX 4090', 'RTX 3090 24 GB', 'RTX 5090 32 GB'],
    educationalLevel: 'Advanced',
    audience: 'الهواة المخططون لبناء قادر على تشغيل نماذج 70B حول بطاقات RTX 4090',
    affiliateDisclosure: true,
    parentArticle: '/power-local-llm/best-gpu-buying-guide-local-llm-2026',
    siblingBites: ['best-gpu-under-1000-local-llm', 'vram-for-70b-model'],
    is_living_page: false,
    leadAnswerBlock: '<strong>بطاقة RTX 4090 واحدة (24 GB) لا تستوعب نموذج 70B بدقة Q4_K_M: ملف Llama 3.3 70B حجمه 42.5 GB.</strong> الإعدادات الواقعية: بطاقتا RTX 4090 (48 GB)، أو بطاقة 4090 بملف 2 بت مثل IQ2_XS (حوالي 21 GB، جودة أقل)، أو بطاقة 4090 مع تفريغ إلى CPU/RAM (أبطأ).',
    toc: [
      { label: 'الإعداد الموصى به: بطاقتا RTX 4090 (48 GB مجتمعة)', anchor: '#best-pick' },
      { label: 'بطاقتا RTX 4090 مقابل بطاقة RTX 4090 واحدة + تكميم', anchor: '#comparison' },
      { label: 'النموذج الموصى به لبطاقة RTX 4090 واحدة', anchor: '#best-model' },
      { label: 'الأسئلة الشائعة', anchor: '#faq' },
      { label: 'قراءات ذات صلة', anchor: '#related' },
    ],
    quickAnswerTop: {
      ar: {
        question: 'ما إعداد GPU المطلوب لتشغيل نموذج 70B مع RTX 4090؟',
        answer: 'بطاقة RTX 4090 واحدة لا تستوعب نموذج 70B بدقة Q4_K_M: ملف Llama 3.3 70B حجمه 42.5 GB مقابل 24 GB على البطاقة. بطاقتا RTX 4090 (48 GB مجتمعة)، أو بطاقة 4090 واحدة بملف 2 بت مثل IQ2_XS (حوالي 21 GB)، أو تفريغ CPU هي الخيارات الثلاثة الواقعية.',
        bullets: [
          'نموذج 70B يحتاج حوالي 43 GB بدقة Q4_K_M (Llama 3.3 70B: ملف 42.5 GB، نسخة bartowski GGUF على Hugging Face، قُرئ في 23 ديسمبر 2026) — أعلى بكثير من 24 GB لبطاقة RTX 4090 الواحدة.',
          'بطاقتا RTX 4090 (48 GB مجتمعة) مع llama.cpp (تقسيم الطبقات افتراضيًا) أو vLLM (توازي الموتّرات) هو طريق مباشر بجودة Q4_K_M.',
          'بطاقة RTX 4090 واحدة تستوعب 70B فقط كملف 2 بت مثل IQ2_XS (حوالي 21 GB)؛ ملف Q2_K (26.4 GB) لا يتسع، وتنخفض الجودة بشكل ملحوظ مقارنة بـ Q4.',
          'على بطاقة RTX 4090 واحدة، شغّل Qwen3.8-27B أو Gemma 4 26B-A4B بدقة Q4 بدلًا من نموذج 70B مضغوط إلى 2 بت.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'نموذج 70B يحتاج حوالي 43 GB بدقة Q4 (Llama 3.3 70B Q4_K_M: 42.5 GB) — 24 GB لبطاقة RTX 4090 الواحدة غير كافية',
          'إعداد قوي بجودة Q4_K_M: بطاقتا RTX 4090 (48 GB مجتمعة) عبر llama.cpp (تقسيم الطبقات) أو vLLM (توازي الموتّرات)',
          'حل بديل ببطاقة واحدة: لا يتسع إلا ملف 2 بت مثل IQ2_XS (حوالي 21 GB)؛ أما Q2_K (26.4 GB) فلا يتسع، وتنخفض الجودة بشكل ملحوظ',
          'تفريغ CPU/RAM (خيار `--n-gpu-layers` في llama.cpp) يعمل على بطاقة 4090 واحدة لكنه يقلل الإنتاجية بشكل كبير',
          'اختيار جيد لبطاقة RTX 4090 واحدة: نموذج من فئة 27B–35B بدقة Q4 (Qwen3.8-27B وGemma 4 26B-A4B) — وليس نموذج 70B مضغوطًا إلى 2 بت',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'الإعداد الموصى به: بطاقتا RTX 4090 (48 GB مجتمعة)',
        content: [
          '<strong>إعداد RTX 4090 قوي لتشغيل نموذج 70B بجودة Q4_K_M هو بطاقتا RTX 4090 مجتمعتان لتوفير 48 GB من VRAM، تُشغَّلان عبر llama.cpp أو vLLM.</strong> ملف Llama 3.3 70B بدقة Q4_K_M حجمه 42.52 GB في إصدار bartowski GGUF على Hugging Face (قُرئ في 23 ديسمبر 2026)، وتغطي 48 GB ذلك مع نحو 5.5 GB متبقية للسياق وحمل وقت التشغيل.',
          'يتطلب هذا لوحة أم وهيكلًا بفتحتي PCIe x16 (يفضل أن تكونا بعرض x8 على الأقل) ومساحة لبطاقتين كبيرتين. تذكر NVIDIA قدرة 450 W للطاقة الإجمالية للبطاقة و850 W كحد أدنى لقدرة النظام لبطاقة RTX 4090 واحدة ([nvidia.com](https://www.nvidia.com/en-us/geforce/graphics-cards/40-series/rtx-4090/)، قُرئ في 23 ديسمبر 2026)؛ وتقترح أدلة بطاقتي 4090 المقروءة في اليوم نفسه مزودات طاقة بنحو 1,000 إلى 1,600 W ([dev.to](https://dev.to/thurmon_demich/best-gpu-for-llama-70b-in-2026-48gb-vram-required-3jal) و[InsiderLLM](https://insiderllm.com/guides/running-70b-models-locally-vram-guide/) و[tilnote](https://tilnote.io/pages/69fac79761d4abc7e5be03f8)). على مستوى البرمجيات، يقسّم llama.cpp الطبقات بين البطاقات افتراضيًا (`--split-mode layer`)، ولا يحدد `--tensor-split` سوى حصة كل بطاقة من النموذج؛ أما وضع توازي الموتّرات الحقيقي (`--split-mode tensor`) فهو مُعلَّم كتجريبي في وثائق llama.cpp للبطاقات المتعددة (قُرئ في 23 ديسمبر 2026). ويوفر vLLM توازي الموتّرات عبر `--tensor-parallel-size 2` ([وثائق vLLM](https://docs.vllm.ai/en/stable/serving/parallelism_scaling.html)، قُرئت في 23 ديسمبر 2026).',
          'إذا لم تكن بطاقة RTX 4090 ثانية ضمن الميزانية، فإن الحل البديل ببطاقة واحدة هو ملف 2 بت. في Llama 3.3 70B يبلغ حجم IQ2_XS نحو 21.1 GB ويترك مساحة ضئيلة للسياق، بينما ملف Q2_K حجمه 26.4 GB ولا يتسع في 24 GB (أحجام bartowski GGUF، قُرئت في 23 ديسمبر 2026). تنخفض جودة المخرجات بوضوح مقارنة بـ Q4. أما تفريغ CPU/RAM (تقسيم الطبقات بين GPU وذاكرة النظام) فهو الخيار الآخر ببطاقة واحدة؛ يعمل لكن الإنتاجية تنخفض بشكل حاد إلى أرقام أحادية من الرموز في الثانية (تذكر [InsiderLLM](https://insiderllm.com/guides/running-70b-models-locally-vram-guide/) من 1 إلى 5 رموز في الثانية).',
          'يحتاج السياق أيضًا إلى VRAM. من إعدادات Llama 3.3 70B ([config.json، نسخة Unsloth](https://huggingface.co/unsloth/Llama-3.3-70B-Instruct/blob/main/config.json)؛ 80 طبقة، 8 رؤوس KV، بعد الرأس 128) تحسب PromptQuorum نحو 0.33 MB لكل رمز لذاكرة KV بدقة FP16، أي نحو 2.6 GB لـ 8,000 رمز. لذلك فإن نحو 5.5 GB المتبقية على بطاقتي RTX 4090 بعد النموذج البالغ 42.5 GB تكفي لنحو 16,000 رمز على الأكثر، قبل حمل وقت التشغيل.',
          'الأسعار: يذكر [متتبّع InsiderLLM](https://insiderllm.com/guides/nvidia-gpu-prices-rising/) (صفحة محدّثة في 27 نوفمبر 2026، قُرئت في 23 ديسمبر 2026) أن بطاقات RTX 4090 المستعملة المباعة على eBay الأمريكي بلغت $2,575-3,010 للبطاقة (أكتوبر 2026)، أي نحو $5,150-6,020 للبطاقتين؛ وتعطي [aliteq.com](https://aliteq.com/rtx-4090-price) (نُشرت في 23 ديسمبر 2026) متوسط سعر إعلانات مستعملة قدره $3,387 في 18 ديسمبر 2026، أي نحو $6,770 للبطاقتين. أما بطاقتا RTX 3090 المستعملتان، وهما الطريق الأرخص إلى 48 GB، فسعر كل منهما $1,500-1,725 في بيانات InsiderLLM لنوفمبر 2026، أي نحو $3,000-3,450 للبطاقتين. هذه الأرقام من متتبّعات طرف ثالث ولم تقِسها PromptQuorum؛ وقد تختلف الأسعار في بلدك.',
        ],
        callouts: [
          { type: 'note', text: 'يعتمد تحديد قدرة مزود الطاقة وحدود الطاقة على النظام بأكمله. راجع مواصفات الشركتين المصنّعتين للبطاقة ولمزود الطاقة؛ هذه الصفحة ليست نصيحة كهربائية.' },
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=RTX%204090%2024GB',
            productName: 'NVIDIA RTX 4090 24GB',
            productCategory: 'gpu',
            priceRange: '2575-3010',
            label: 'ابحث عن RTX 4090 على أمازون',
          },
          {
            url: 'https://www.amazon.com/s?k=ATX%203.0%20power%20supply',
            productName: 'ATX 3.0 power supply',
            productCategory: 'psu',
            label: 'تحقق من أسعار مزودات الطاقة ATX 3.0 على أمازون',
          },
        ],
      },
      bestModels: {
        id: 'best-model',
        title: 'النموذج الموصى به لبطاقة RTX 4090 واحدة',
        content: [
          '<strong>اختيار جيد لبطاقة RTX 4090 واحدة هو نموذج حديث من فئة 27B–35B بدقة Q4، وليس نموذج 70B مضغوطًا إلى 2 بت.</strong> يتسع نموذج 27B–32B بدقة Q4 داخل 24 GB دون خسارة الجودة الناتجة عن التكميم بـ2 بت، التي قد تؤثر في مهام الأكواد والرياضيات بدرجة أكبر؛ وتختلف النتائج. تتبع الاختيارات [أفضل نماذج LLM المحلية 2026](/ar/local-llms/best-local-llms-2026).',
        ],
        items: [
          'Qwen3.8-27B (`ollama pull qwen3.8:27b`) — مُدرج كأفضل نموذج شامل في [أفضل نماذج LLM المحلية 2026](/ar/local-llms/best-local-llms-2026)؛ حجم التنزيل 18-19 GB على Ollama (قُرئ في 23 ديسمبر 2026). قاست [Atomic Chat](https://atomic.chat/blog/guides/best-local-llms-for-rtx-4090) سرعة توليد 48.5 رمزًا في الثانية (موجّه بطول 4K رمز) واستهلاك 18,222 MiB من VRAM عند سياق 32K على بطاقة RTX 4090 مكتبية بملف AD-Q4_K_M GGUF (llama.cpp b10988، 21 سبتمبر 2026؛ قياس من الجهة المطوّرة، وتصدر Atomic Chat تطبيقًا أيضًا)، لذا تضيق السياقات الطويلة على 24 GB',
          'Gemma 4 26B-A4B — مزيج خبراء، حوالي 17 GB بدقة Q4_K_M (Unsloth GGUF: 16.95 GB على Hugging Face، قُرئ في 23 ديسمبر 2026)؛ قاست [Atomic Chat](https://atomic.chat/blog/guides/best-local-llms-for-rtx-4090) سرعة توليد 194.1 رمزًا في الثانية (موجّه بطول 4K رمز) على البطاقة نفسها بملف Q4_K_M GGUF، ويترك مساحة للسياق أكبر من Qwen3.8-27B (17,572 MiB مقابل 18,222 MiB عند سياق 32K)',
          'Gemma 4 31B — 19-20 GB على Ollama (قُرئ في 23 ديسمبر 2026)؛ قاست [Atomic Chat](https://atomic.chat/blog/guides/best-local-llms-for-rtx-4090) سرعة توليد 48.7 رمزًا في الثانية (موجّه بطول 4K رمز) و20,380 MiB عند سياق 32K مع ملف IQ4_XS، لذا فهامش السياق أصغر',
          'Qwen3.6-35B-A3B — بديل مزيج خبراء بنحو 3B معامل نشط لكل رمز؛ نسخة Ollama حجمها 23 GB (مكتبة Ollama، قُرئت في 23 ديسمبر 2026)، فتبقى مساحة قليلة للسياق على 24 GB',
          'Qwen4-35B-A3B — 37 GB على Ollama (قُرئ في 23 ديسمبر 2026)، فلا يتسع في بطاقة RTX 4090 واحدة ويحتاج إلى تفريغ أو بطاقتين',
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'بطاقتا RTX 4090 مقابل بطاقة RTX 4090 واحدة + تكميم',
        content: [
          'توفّر البطاقتان RTX 4090 جودة Q4 بتكلفة حقيقية (بطاقة ثانية بالإضافة إلى مزود طاقة وهيكل أقوى). بينما تحافظ بطاقة RTX 4090 واحدة + ملف 2 بت على البناء ببطاقة واحدة لكنها قد تفقد بعض جودة المخرجات في المهام التي تحتاج دقة، مثل توليد الأكواد أو الرياضيات.',
          'طريق وسط: تشغيل نموذج 32B بدلًا من 70B على بطاقة RTX 4090 واحدة بدقة Q4 (يتسع في 24 GB) — في بعض المهام قد يقترب نموذج 32B مختار جيدًا من نموذج 70B منخفض الجودة؛ جرّب مطالباتك الخاصة.',
          'للبرمجة تحديدًا، يمثّل نموذج حديث من فئة 27B–32B بدقة Q4 الخيار العملي على بطاقة RTX 4090 واحدة: فهو يتسع بالكامل في الـGPU، بينما لا يتسع نموذج 70B إلا كملف 2 بت حيث قد تتراجع جودة الأكواد والرياضيات أكثر. تضيف بطاقتا RTX 4090 مع نموذج 70B بدقة Q4 سعة أكبر، لكن في بعض مهام البرمجة قد يكون الفارق عن نموذج 27B حديث صغيرًا؛ وتختلف النتائج، لذا جرّب مطالباتك الخاصة قبل شراء بطاقة ثانية.',
          'إذا لم تكن ميزانيتك تسمح بشراء بطاقة RTX 4090 ثانية، فيمكنك بدلًا من ذلك <a href="/ar/power-local-llm/best-cloud-gpu-providers" class="text-primary hover:underline">استئجار GPU لنماذج 70B</a>؛ وتتناول <a href="/ar/power-local-llm/runpod-review" class="text-primary hover:underline">مراجعة Runpod</a> أحد المزوّدين بالتفصيل.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يمكن لتقنية NVLink دمج ذاكرة VRAM لبطاقتي RTX 4090؟',
            a: 'لا. تدرج NVIDIA تقنية NVLink كغير مدعومة في RTX 4090 ([nvidia.com](https://www.nvidia.com/en-us/geforce/graphics-cards/40-series/rtx-4090/)، قُرئ في 23 ديسمبر 2026). يعمل تجميع VRAM متعدد GPU لاستدلال LLM عبر تقسيم برمجي في أدوات مثل llama.cpp (تقسيم الطبقات) وvLLM (توازي الموتّرات)، وليس عبر جسر عتادي، ويمر عبر PCIe.',
          },
          {
            q: 'هل يمكن تشغيل نموذج 70B على بطاقة RTX 4090 واحدة بدقة 2 بت؟',
            a: 'تتسع فقط أصغر الملفات. في Llama 3.3 70B يبلغ حجم IQ2_XS نحو 21.1 GB ويتسع مع مساحة ضئيلة للسياق، أما IQ2_M فحجمه 24.1 GB ولا يتسع، وQ2_K حجمه 26.4 GB ولا يتسع (أحجام bartowski GGUF، قُرئت في 23 ديسمبر 2026). قد تصلح الدردشة العادية، لكن المهام التي تتطلب دقة مثل الرياضيات والأكواد والاستدلال متعدد الخطوات قد تتدهور أكثر؛ ولهذه المهام قد يؤدي نموذج 32B بدقة Q4 على بطاقة واحدة أداءً أفضل، لذا جرّب مطالباتك الخاصة.',
          },
          {
            q: 'ما لوحة الأم التي أحتاجها لبطاقتي RTX 4090؟',
            a: 'لوحة بفتحتي PCIe x16، يُفضّل أن تكونا موصولتين بحدٍ أدنى x8 من المسارات الكهربائية (تحقق من الدليل — تُنزّل كثير من اللوحات الاستهلاكية الفتحة الثانية إلى x4). تتجنب لوحة من فئة محطات العمل أو HEDT هذا الاختناق تمامًا.',
          },
          {
            q: 'هل يضاعف الاستدلال ثنائي GPU عدد الرموز في الثانية؟',
            a: 'لا. تقسيم النموذج عبر بطاقات GPU يتيح استيعابه لكنه يضيف عبء اتصال، كما أن تقسيم الطبقات الافتراضي في llama.cpp يمرّر العمل من بطاقة إلى التالية بدلًا من تشغيل البطاقتين معًا. تعطي أدلة منافسة قُرئت في 23 ديسمبر 2026 تقديرات تخطيطية بنحو 12-30 رمزًا في الثانية لنموذج 70B بدقة Q4_K_M على بطاقتي RTX 4090 ([dev.to](https://dev.to/thurmon_demich/best-gpu-for-llama-70b-in-2026-48gb-vram-required-3jal) من 12 إلى 18، و[InsiderLLM](https://insiderllm.com/guides/running-70b-models-locally-vram-guide/) من 20 إلى 25، و[willitrunai](https://willitrunai.com/blog/2x-rtx-4090-llm-guide) من 25 إلى 30)؛ وهذه تقديرات وليست قياسات من PromptQuorum. الأسعار بالدولار الأمريكي؛ وقد تختلف الأسعار في بلدك.',
          },
          {
            q: 'ما النموذج الموصى به لبطاقة RTX 4090 واحدة؟',
            a: 'نموذج من فئة 27B–35B بدقة Q4. يُدرج Qwen3.8-27B كأفضل نموذج شامل (18-19 GB على Ollama؛ وقاست [Atomic Chat](https://atomic.chat/blog/guides/best-local-llms-for-rtx-4090) استهلاك 18,222 MiB عند سياق 32K بملف AD-Q4_K_M GGUF، لذا تضيق السياقات الطويلة على 24 GB؛ قياس من الجهة المطوّرة، وتصدر Atomic Chat تطبيقًا أيضًا)، بينما يترك Gemma 4 26B-A4B (حوالي 17 GB بدقة Q4_K_M) مساحة أكبر للسياق. كلاهما يتجنب خسارة الجودة في نموذج 70B مضغوط إلى 2 بت.',
          },
          {
            q: 'هل يكفي نموذج 32B للبرمجة مقارنة بنموذج 70B؟',
            a: 'نعم في كثير من مهام البرمجة، لكن النتائج تختلف: يتسع نموذج حديث من فئة 27B–32B بدقة Q4 بالكامل في الـGPU، بينما لا يتسع نموذج 70B إلا كملف 2 بت حيث قد تتضرر جودة الأكواد أكثر. يوفر 70B بدقة Q4 على بطاقتي RTX 4090 سعة أكبر، لكن في بعض المهام قد يكون الفارق صغيرًا؛ جرّب مطالباتك الخاصة قبل شراء بطاقة ثانية.',
          },
          {
            q: 'هل يتسع نموذج 70B في بطاقة RTX 5090 (32 GB)؟',
            a: 'ليس بدقة Q4. يحتاج نموذج 70B إلى نحو 43 GB بدقة Q4 (Llama 3.3 70B Q4_K_M: 42.5 GB)، أي أكثر من 32 GB في RTX 5090، لذا تظل بطاقة 5090 الواحدة بحاجة إلى تكميم أدنى أو تفريغ إلى CPU لتشغيل 70B.',
          },
          {
            q: 'ما مزود الطاقة الذي تحتاجه بطاقتا RTX 4090؟',
            a: 'تذكر NVIDIA قدرة 450 W للطاقة الإجمالية للبطاقة و850 W كحد أدنى لقدرة النظام لبطاقة RTX 4090 واحدة، وتشير إلى أنه قد تلزم قدرة أعلى بحسب النظام ([nvidia.com](https://www.nvidia.com/en-us/geforce/graphics-cards/40-series/rtx-4090/)، قُرئ في 23 ديسمبر 2026). وبالنسبة لبطاقتين، تقترح أدلة قُرئت في اليوم نفسه نحو 1,000-1,600 W ([dev.to](https://dev.to/thurmon_demich/best-gpu-for-llama-70b-in-2026-48gb-vram-required-3jal) و[InsiderLLM](https://insiderllm.com/guides/running-70b-models-locally-vram-guide/) و[tilnote](https://tilnote.io/pages/69fac79761d4abc7e5be03f8)). كما يقترح [tilnote](https://tilnote.io/pages/69fac79761d4abc7e5be03f8) تحديد كل بطاقة بنحو 350-380 W، ما يخفض ذروة الاستهلاك. يعتمد تحديد قدرة مزود الطاقة وحدود الطاقة على النظام بأكمله. راجع مواصفات الشركتين المصنّعتين للبطاقة ولمزود الطاقة؛ هذه الصفحة ليست نصيحة كهربائية.',
          },
          {
            q: 'كم من السياق يتسع مع نموذج 70B على بطاقتي RTX 4090؟',
            a: 'يتبقى نحو 5.5 GB من VRAM بعد ملف Q4_K_M البالغ 42.5 GB من أصل 48 GB. من إعدادات Llama 3.3 70B (80 طبقة، 8 رؤوس KV، بعد الرأس 128) تحسب PromptQuorum نحو 0.33 MB لكل رمز لذاكرة KV بدقة FP16، فتشغل 8,000 رمز نحو 2.6 GB، ويسمح الباقي بنحو 16,000 رمز على الأكثر قبل حمل وقت التشغيل. ويمكن لسياق أقصر أو ذاكرة KV مكمَّمة أن توسّع هذا الهامش.',
          },
          {
            q: 'كم تكلف بطاقتا RTX 4090 مقارنة ببطاقتي RTX 3090؟',
            a: 'يذكر [متتبّع InsiderLLM](https://insiderllm.com/guides/nvidia-gpu-prices-rising/) (صفحة محدّثة في 27 نوفمبر 2026) أن بطاقات RTX 4090 المستعملة المباعة على eBay الأمريكي بلغت $2,575-3,010 للبطاقة في أكتوبر 2026، أي نحو $5,150-6,020 للبطاقتين؛ وتضع [aliteq.com](https://aliteq.com/rtx-4090-price) متوسط الإعلانات المستعملة عند $3,387 في 18 ديسمبر 2026، أي نحو $6,770 للبطاقتين. أما بطاقتا RTX 3090 مستعملتان بسعر $1,500-1,725 للبطاقة (InsiderLLM، نوفمبر 2026) فتكلفان نحو $3,000-3,450 وتوفران 48 GB أيضًا. هذه أرقام طرف ثالث قُرئت في 23 ديسمبر 2026 وليست قياسات من PromptQuorum. الأسعار بالدولار الأمريكي؛ وقد تختلف الأسعار في بلدك.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'قراءات ذات صلة',
        items: [
          '[كم VRAM يلزم لنموذج 70B؟](/ar/prompt-bites/vram-for-70b-model) — حساب VRAM الأساسي',
          '[أفضل GPU بأقل من 1,000 دولار لتشغيل LLM محليًا](/ar/prompt-bites/best-gpu-under-1000-local-llm) — فئة بطاقة 4090 الواحدة',
          '[دليل شراء GPU لتشغيل LLM محليًا 2026](/ar/power-local-llm/best-gpu-buying-guide-local-llm-2026) — المقارنة الكاملة لفئات الميزانية',
          '[استئجار GPU لنماذج 70B](/ar/power-local-llm/best-cloud-gpu-providers) — [مراجعة Runpod](/ar/power-local-llm/runpod-review)',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/best-rtx-4090-setup-70b-models-overview-hero-de.webp',
    title: 'Das beste RTX-4090-Setup für den Betrieb von 70B-Modellen?',
    seoTitle: 'RTX 4090: Bestes Modell & 70B-Setup 2026 | Prompt Bites',
    metaDescription: 'Eine RTX 4090 (24 GB) fasst ein 70B-Modell in Q4 (~43 GB) nicht. Starke Modelle für eine 4090: Qwen3.8-27B oder Gemma 4 26B-A4B. Für 70B: zwei 4090.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    current_models_mentioned: ['Qwen3.8-27B', 'Gemma 4 26B-A4B', 'Gemma 4 31B', 'Qwen3.6-35B-A3B', 'Qwen4-35B-A3B', 'Llama 3.3 70B'],
    current_hardware_mentioned: ['RTX 4090 24 GB', 'dual RTX 4090', 'RTX 3090 24 GB', 'RTX 5090 32 GB'],
    educationalLevel: 'Advanced',
    audience: 'Enthusiasten, die einen 70B-fähigen lokalen LLM-Build rund um RTX-4090-Karten planen',
    affiliateDisclosure: true,
    parentArticle: '/power-local-llm/best-gpu-buying-guide-local-llm-2026',
    siblingBites: ['best-gpu-under-1000-local-llm', 'vram-for-70b-model'],
    is_living_page: false,
    leadAnswerBlock: '<strong>Eine einzelne RTX 4090 (24 GB) fasst ein 70B-Modell in Q4_K_M nicht: Die Llama-3.3-70B-Datei ist 42,5 GB groß.</strong> Realistische Setups: zwei RTX 4090 (48 GB kombiniert), eine 4090 mit einer 2-Bit-Datei wie IQ2_XS (rund 21 GB, geringere Qualität) oder eine 4090 mit CPU/RAM-Offload (langsamer).',
    toc: [
      { label: 'Empfohlenes Setup: Zwei RTX 4090 (48 GB kombiniert)', anchor: '#best-pick' },
      { label: 'Dual-RTX-4090 vs. einzelne RTX 4090 + Quantisierung', anchor: '#comparison' },
      { label: 'Empfohlenes Modell für eine einzelne RTX 4090', anchor: '#best-model' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Weiterführende Artikel', anchor: '#related' },
    ],
    quickAnswerTop: {
      de: {
        question: 'Welches GPU-Setup braucht man, um mit einer RTX 4090 ein 70B-Modell zu betreiben?',
        answer: 'Eine einzelne RTX 4090 fasst ein 70B-Modell in Q4_K_M nicht: Die Llama-3.3-70B-Datei ist 42,5 GB groß, die Karte hat 24 GB. Zwei RTX 4090 (48 GB kombiniert), eine 4090 mit einer 2-Bit-Datei wie IQ2_XS (rund 21 GB) oder CPU-Offload sind die drei realistischen Optionen.',
        bullets: [
          'Ein 70B-Modell benötigt etwa 43 GB in Q4_K_M (Llama 3.3 70B: 42,5-GB-Datei, bartowski-GGUF auf Hugging Face, gelesen am 23. Dezember 2026) — deutlich über den 24 GB einer RTX 4090.',
          'Zwei RTX 4090 (48 GB kombiniert) mit llama.cpp (standardmäßig Layer-Split) oder vLLM (tensor-parallel) ist ein unkomplizierter Weg in Q4_K_M-Qualität.',
          'Eine einzelne RTX 4090 fasst 70B nur als 2-Bit-Datei wie IQ2_XS (rund 21 GB); die Q2_K-Datei (26,4 GB) passt nicht, und die Qualität sinkt sichtbar gegenüber Q4.',
          'Auf einer einzelnen RTX 4090 laufen Qwen3.8-27B oder Gemma 4 26B-A4B in Q4 besser als ein auf 2 Bit gequetschtes 70B-Modell.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Ein 70B-Modell benötigt etwa 43 GB in Q4 (Llama 3.3 70B Q4_K_M: 42,5 GB) — die 24 GB einer einzelnen RTX 4090 reichen nicht',
          'Starkes Setup in Q4_K_M-Qualität: zwei RTX 4090 (48 GB kombiniert) über llama.cpp (Layer-Split) oder vLLM (tensor-parallel)',
          'Workaround mit einer 4090: Nur eine 2-Bit-Datei wie IQ2_XS (rund 21 GB) passt; Q2_K (26,4 GB) passt nicht, und die Qualität sinkt sichtbar',
          'CPU/RAM-Offload (llama.cpp `--n-gpu-layers`) funktioniert auf einer 4090, senkt den Durchsatz aber deutlich',
          'Eine gute Wahl für eine RTX 4090: ein Modell der 27B–35B-Klasse in Q4 (Qwen3.8-27B, Gemma 4 26B-A4B) – kein auf 2 Bit gequetschtes 70B-Modell',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Empfohlenes Setup: Zwei RTX 4090 (48 GB kombiniert)',
        content: [
          '<strong>Ein starkes RTX-4090-Setup, um ein 70B-Modell in Q4_K_M-Qualität zu betreiben, sind zwei kombinierte RTX 4090 mit 48 GB VRAM, betrieben über llama.cpp oder vLLM.</strong> Llama 3.3 70B in Q4_K_M ist in der bartowski-GGUF-Veröffentlichung auf Hugging Face eine 42,52-GB-Datei (gelesen am 23. Dezember 2026); 48 GB decken das ab, mit rund 5,5 GB Reserve für Kontext und Laufzeit-Overhead.',
          'Dafür braucht es ein Mainboard und Gehäuse mit zwei PCIe-x16-Slots (idealerweise beide mit mindestens x8) und Platz für zwei große Karten. NVIDIA nennt für eine RTX 4090 450 W Gesamtleistungsaufnahme der Grafikkarte und mindestens 850 W Systemleistung ([nvidia.com](https://www.nvidia.com/de-de/geforce/graphics-cards/40-series/rtx-4090/), gelesen am 23. Dezember 2026); Dual-4090-Ratgeber, am selben Tag gelesen, empfehlen Netzteile von etwa 1.000 bis 1.600 W ([dev.to](https://dev.to/thurmon_demich/best-gpu-for-llama-70b-in-2026-48gb-vram-required-3jal), [InsiderLLM](https://insiderllm.com/guides/running-70b-models-locally-vram-guide/), [tilnote](https://tilnote.io/pages/69fac79761d4abc7e5be03f8)). Softwareseitig verteilt llama.cpp die Layer standardmäßig auf die GPUs (`--split-mode layer`), und `--tensor-split` legt nur fest, wie viel vom Modell jede GPU hält; der echte Tensor-parallel-Modus (`--split-mode tensor`) ist in den Multi-GPU-Dokumenten von llama.cpp als experimentell markiert (gelesen am 23. Dezember 2026). vLLM bietet Tensor-Parallelität mit `--tensor-parallel-size 2` ([vLLM-Dokumentation](https://docs.vllm.ai/en/stable/serving/parallelism_scaling.html), gelesen am 23. Dezember 2026).',
          'Ist eine zweite RTX 4090 nicht im Budget, ist eine 2-Bit-Datei der Single-GPU-Ausweg. Bei Llama 3.3 70B ist IQ2_XS rund 21,1 GB groß und lässt wenig Platz für Kontext, während die Q2_K-Datei 26,4 GB groß ist und nicht in 24 GB passt (bartowski-GGUF-Größen, gelesen am 23. Dezember 2026). Die Ausgabequalität sinkt gegenüber Q4 deutlich. CPU/RAM-Offload (Aufteilung der Layer zwischen GPU und System-RAM) ist die andere Single-GPU-Option; sie funktioniert, aber der Durchsatz sinkt stark auf einstellige Tokens pro Sekunde ([InsiderLLM](https://insiderllm.com/guides/running-70b-models-locally-vram-guide/) nennt 1-5 Tokens pro Sekunde).',
          'Auch der Kontext braucht VRAM. Aus der Konfiguration von Llama 3.3 70B ([config.json, Unsloth-Spiegel](https://huggingface.co/unsloth/Llama-3.3-70B-Instruct/blob/main/config.json); 80 Layer, 8 KV-Heads, Head-Dimension 128) berechnet PromptQuorum rund 0,33 MB pro Token für einen FP16-KV-Cache, etwa 2,6 GB für 8.000 Token. Die rund 5,5 GB, die auf zwei RTX 4090 nach dem 42,5-GB-Modell übrig bleiben, reichen daher für höchstens etwa 16.000 Token, noch vor dem Laufzeit-Overhead.',
          'Preise: [Der Tracker von InsiderLLM](https://insiderllm.com/guides/nvidia-gpu-prices-rising/) (Seite vom 27. November 2026, gelesen am 23. Dezember 2026) nennt für gebrauchte RTX 4090, bei eBay US verkauft, 2.575–3.010 US-Dollar pro Karte (Oktober 2026); zwei Karten kosten damit etwa 5.150–6.020 US-Dollar. [aliteq.com](https://aliteq.com/rtx-4090-price) (veröffentlicht am 23. Dezember 2026) gibt für gebrauchte Angebote am 18. Dezember 2026 einen Durchschnitt von 3.387 US-Dollar an, für zwei Karten etwa 6.770 US-Dollar. Zwei gebrauchte RTX 3090, der günstigere Weg zu 48 GB, liegen in den InsiderLLM-Daten vom November 2026 bei 1.500–1.725 US-Dollar pro Karte, zusammen etwa 3.000–3.450 US-Dollar. Die Werte stammen von Drittanbietern und wurden von PromptQuorum nicht gemessen. Preise in US-Dollar; die Preise in Deutschland können abweichen.',
        ],
        callouts: [
          { type: 'note', text: 'Netzteil-Dimensionierung und Leistungsbegrenzung hängen vom Gesamtsystem ab. Prüfen Sie die Herstellerangaben von Grafikkarte und Netzteil; dies ist keine Elektro-Beratung.' },
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.de/s?k=RTX%204090%2024GB',
            productName: 'NVIDIA RTX 4090 24GB',
            productCategory: 'gpu',
            priceRange: '2575-3010',
            label: 'RTX 4090 bei Amazon suchen',
          },
          {
            url: 'https://www.amazon.de/s?k=ATX%203.0%20power%20supply',
            productName: 'ATX 3.0 power supply',
            productCategory: 'psu',
            label: 'ATX-3.0-Netzteilpreise bei Amazon prüfen',
          },
        ],
      },
      bestModels: {
        id: 'best-model',
        title: 'Empfohlenes Modell für eine einzelne RTX 4090',
        content: [
          '<strong>Eine gute Wahl für eine einzelne RTX 4090 ist ein aktuelles Modell der 27B–35B-Klasse in Q4, kein auf 2 Bit gequetschtes 70B-Modell.</strong> Ein 27B–32B-Modell in Q4 bleibt innerhalb von 24 GB, ohne den Qualitätsverlust der 2-Bit-Quantisierung, der bei Code- und Mathematikaufgaben stärker ausfallen kann; die Ergebnisse variieren. Die Auswahl folgt [Beste lokale LLMs 2026](/de/local-llms/best-local-llms-2026).',
        ],
        items: [
          'Qwen3.8-27B (`ollama pull qwen3.8:27b`) – in [Beste lokale LLMs 2026](/de/local-llms/best-local-llms-2026) als bestes Gesamtmodell geführt; 18-19 GB Download bei Ollama (gelesen am 23. Dezember 2026). [Atomic Chat](https://atomic.chat/blog/guides/best-local-llms-for-rtx-4090) maß 48,5 Tokens/s Generierungsgeschwindigkeit (4K-Token-Prompt) und 18.222 MiB VRAM bei 32K Kontext auf einer Desktop-RTX-4090 mit einer AD-Q4_K_M-GGUF (llama.cpp b10988, 21. September 2026; Herstellermessung, Atomic Chat bietet auch eine App an); bei langem Kontext wird es auf 24 GB eng',
          'Gemma 4 26B-A4B – Mixture-of-Experts, rund 17 GB in Q4_K_M (Unsloth-GGUF: 16,95 GB auf Hugging Face, gelesen am 23. Dezember 2026); [Atomic Chat](https://atomic.chat/blog/guides/best-local-llms-for-rtx-4090) maß 194,1 Tokens/s Generierungsgeschwindigkeit (4K-Token-Prompt) auf derselben RTX 4090 mit einer Q4_K_M-GGUF, und es lässt mehr Platz für Kontext als Qwen3.8-27B (17.572 MiB gegenüber 18.222 MiB bei 32K Kontext)',
          'Gemma 4 31B – 19-20 GB bei Ollama (gelesen am 23. Dezember 2026); [Atomic Chat](https://atomic.chat/blog/guides/best-local-llms-for-rtx-4090) maß 48,7 Tokens/s Generierungsgeschwindigkeit (4K-Token-Prompt) und 20.380 MiB bei 32K Kontext mit einer IQ4_XS-Datei, der Kontextspielraum ist also kleiner',
          'Qwen3.6-35B-A3B – Mixture-of-Experts-Alternative mit rund 3B aktiven Parametern pro Token; der Ollama-Build ist 23 GB groß (Ollama-Bibliothek, gelesen am 23. Dezember 2026), auf 24 GB bleibt wenig Platz für Kontext',
          'Qwen4-35B-A3B – 37 GB bei Ollama (gelesen am 23. Dezember 2026), passt also nicht auf eine RTX 4090 und braucht Offload oder zwei Karten',
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Dual-RTX-4090 vs. einzelne RTX 4090 + Quantisierung',
        content: [
          'Dual-RTX-4090 liefert Q4-Qualität zu echten Kosten (eine zweite Karte plus stärkeres Netzteil und Gehäuse). Eine einzelne RTX 4090 mit einer 2-Bit-Datei hält den Build auf eine Karte beschränkt, kann aber bei Aufgaben, die Präzision erfordern, etwa Codegenerierung oder Mathematik, Ausgabequalität einbüßen.',
          'Ein Mittelweg: Statt 70B ein 32B-Modell auf einer einzelnen RTX 4090 in Q4 betreiben (passt in 24 GB) — bei manchen Aufgaben kann ein gut gewähltes 32B-Modell nahe an ein qualitätsgemindertes 70B herankommen; testen Sie eigene Prompts.',
          'Speziell fürs Programmieren ist ein aktuelles 27B–32B-Modell in Q4 die praktische Wahl auf einer RTX 4090: Es passt vollständig auf die GPU, während ein 70B-Modell nur als 2-Bit-Datei passt, wo Code und Mathematik stärker leiden können. Zwei RTX 4090 mit einem 70B-Modell in Q4 bieten mehr Kapazität, doch bei manchen Coding-Aufgaben kann der Abstand zu einem aktuellen 27B-Modell gering sein; die Ergebnisse variieren, testen Sie daher eigene Prompts, bevor Sie eine zweite Karte kaufen.',
          'Wenn eine zweite RTX 4090 nicht ins Budget passt, können Sie stattdessen <a href="/de/power-local-llm/best-cloud-gpu-providers" class="text-primary hover:underline">eine GPU für 70B-Modelle mieten</a>; das <a href="/de/power-local-llm/runpod-review" class="text-primary hover:underline">Runpod-Review</a> behandelt einen Anbieter im Detail.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Kann NVLink den VRAM zweier RTX 4090 kombinieren?',
            a: 'Nein. NVIDIA führt NVLink bei der RTX 4090 als nicht unterstützt ([nvidia.com](https://www.nvidia.com/de-de/geforce/graphics-cards/40-series/rtx-4090/), gelesen am 23. Dezember 2026). Das VRAM-Pooling mehrerer GPUs für LLM-Inferenz funktioniert über softwareseitige Aufteilung in Tools wie llama.cpp (Layer-Split) und vLLM (tensor-parallel), nicht über eine Hardware-Brücke, und läuft über PCIe.',
          },
          {
            q: 'Läuft ein 70B-Modell auf einer RTX 4090 in 2 Bit?',
            a: 'Nur die kleinsten Dateien passen. Bei Llama 3.3 70B ist IQ2_XS rund 21,1 GB groß und passt mit wenig Kontextreserve, IQ2_M ist 24,1 GB groß und passt nicht, Q2_K ist 26,4 GB groß und passt nicht (bartowski-GGUF-Größen, gelesen am 23. Dezember 2026). Lockerer Chat kann funktionieren, doch bei Präzisionsaufgaben wie Mathematik, Code und mehrstufigem Schlussfolgern können die Einbußen größer ausfallen; dafür kann ein 32B-Modell in Q4 auf einer Karte besser abschneiden, testen Sie eigene Prompts.',
          },
          {
            q: 'Welches Mainboard brauche ich für zwei RTX 4090?',
            a: 'Ein Board mit zwei PCIe-x16-Slots, idealerweise beide mit mindestens x8 elektrischen Lanes verdrahtet (prüfen Sie das Handbuch — viele Consumer-Boards reduzieren den zweiten Slot auf x4). Ein Workstation- oder HEDT-Board umgeht diesen Flaschenhals komplett.',
          },
          {
            q: 'Verdoppelt Dual-GPU-Inferenz die Tokens pro Sekunde?',
            a: 'Nein. Die Aufteilung eines Modells auf mehrere GPUs lässt es passen, fügt aber Kommunikations-Overhead hinzu, und der Standard-Layer-Split von llama.cpp reicht die Arbeit von einer GPU zur nächsten weiter, statt beide gleichzeitig zu nutzen. Konkurrenz-Ratgeber, gelesen am 23. Dezember 2026, nennen Planungsschätzungen von etwa 12–30 Tokens pro Sekunde für ein 70B in Q4_K_M auf zwei RTX 4090 ([dev.to](https://dev.to/thurmon_demich/best-gpu-for-llama-70b-in-2026-48gb-vram-required-3jal) 12–18, [InsiderLLM](https://insiderllm.com/guides/running-70b-models-locally-vram-guide/) 20–25, [willitrunai](https://willitrunai.com/blog/2x-rtx-4090-llm-guide) 25–30); das sind Schätzungen, keine Messungen von PromptQuorum.',
          },
          {
            q: 'Was ist das beste Modell für eine einzelne RTX 4090?',
            a: 'Ein Modell der 27B–35B-Klasse in Q4. Qwen3.8-27B ist als bestes Gesamtmodell geführt (18-19 GB bei Ollama; [Atomic Chat](https://atomic.chat/blog/guides/best-local-llms-for-rtx-4090) maß 18.222 MiB bei 32K Kontext mit einer AD-Q4_K_M-GGUF, bei langem Kontext wird es auf 24 GB also eng; Herstellermessung, Atomic Chat bietet auch eine App an), Gemma 4 26B-A4B (rund 17 GB in Q4_K_M) lässt mehr Platz für Kontext. Beide vermeiden den Qualitätsverlust eines auf 2 Bit gequetschten 70B-Modells.',
          },
          {
            q: 'Reicht ein 32B-Modell fürs Programmieren im Vergleich zu einem 70B-Modell?',
            a: 'Bei vielen Coding-Aufgaben ja, die Ergebnisse variieren aber: Ein aktuelles 27B–32B-Modell in Q4 passt komplett auf die GPU, ein 70B-Modell nur als 2-Bit-Datei, wo die Code-Qualität stärker leiden kann. Ein 70B in Q4 auf zwei RTX 4090 bietet mehr Kapazität, bei manchen Aufgaben kann der Abstand aber gering sein; testen Sie eigene Prompts, bevor Sie eine zweite Karte kaufen.',
          },
          {
            q: 'Passt ein 70B-Modell auf eine RTX 5090 (32 GB)?',
            a: 'Nicht in Q4. Ein 70B-Modell braucht in Q4 etwa 43 GB (Llama 3.3 70B Q4_K_M: 42,5 GB) und damit mehr als die 32 GB der RTX 5090; eine einzelne 5090 benötigt für 70B weiterhin eine stärkere Quantisierung oder CPU-Offload.',
          },
          {
            q: 'Welches Netzteil brauchen zwei RTX 4090?',
            a: 'NVIDIA nennt für eine RTX 4090 450 W Gesamtleistungsaufnahme der Grafikkarte und mindestens 850 W Systemleistung und weist darauf hin, dass je nach System eine höhere Leistung nötig sein kann ([nvidia.com](https://www.nvidia.com/de-de/geforce/graphics-cards/40-series/rtx-4090/), gelesen am 23. Dezember 2026). Für zwei Karten empfehlen Ratgeber, am selben Tag gelesen, etwa 1.000–1.600 W ([dev.to](https://dev.to/thurmon_demich/best-gpu-for-llama-70b-in-2026-48gb-vram-required-3jal), [InsiderLLM](https://insiderllm.com/guides/running-70b-models-locally-vram-guide/), [tilnote](https://tilnote.io/pages/69fac79761d4abc7e5be03f8)). [tilnote](https://tilnote.io/pages/69fac79761d4abc7e5be03f8) rät zudem, jede Karte auf etwa 350–380 W zu begrenzen, was die Spitzenlast senkt. Netzteil-Dimensionierung und Leistungsbegrenzung hängen vom Gesamtsystem ab. Prüfen Sie die Herstellerangaben von Grafikkarte und Netzteil; dies ist keine Elektro-Beratung.',
          },
          {
            q: 'Wie viel Kontext passt bei einem 70B-Modell auf zwei RTX 4090?',
            a: 'Nach der 42,5-GB-Datei in Q4_K_M bleiben von 48 GB rund 5,5 GB VRAM übrig. Aus der Konfiguration von Llama 3.3 70B (80 Layer, 8 KV-Heads, Head-Dimension 128) berechnet PromptQuorum rund 0,33 MB pro Token für einen FP16-KV-Cache; 8.000 Token belegen so etwa 2,6 GB, und der Rest reicht für höchstens etwa 16.000 Token vor dem Laufzeit-Overhead. Ein kürzerer Kontext oder ein quantisierter KV-Cache dehnt das aus.',
          },
          {
            q: 'Was kosten zwei RTX 4090 im Vergleich zu zwei RTX 3090?',
            a: '[Der Tracker von InsiderLLM](https://insiderllm.com/guides/nvidia-gpu-prices-rising/) (Seite vom 27. November 2026) nennt für gebrauchte RTX 4090, bei eBay US verkauft, 2.575–3.010 US-Dollar pro Karte im Oktober 2026, für zwei etwa 5.150–6.020 US-Dollar; [aliteq.com](https://aliteq.com/rtx-4090-price) gibt den Durchschnitt gebrauchter Angebote am 18. Dezember 2026 mit 3.387 US-Dollar an, für zwei etwa 6.770 US-Dollar. Zwei gebrauchte RTX 3090 zu je 1.500–1.725 US-Dollar (InsiderLLM, November 2026) kosten etwa 3.000–3.450 US-Dollar und bieten ebenfalls 48 GB. Das sind Werte von Drittanbietern, gelesen am 23. Dezember 2026, keine Messungen von PromptQuorum. Preise in US-Dollar; die Preise in Deutschland können abweichen.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Weiterführende Artikel',
        items: [
          '[Wie viel VRAM braucht ein 70B-Modell?](/de/prompt-bites/vram-for-70b-model) — die zugrunde liegende VRAM-Rechnung',
          '[Beste GPU unter 1.000 $ für lokale LLM-Inferenz](/de/prompt-bites/best-gpu-under-1000-local-llm) — die Single-4090-Stufe',
          '[Kompletter GPU-Kaufratgeber für lokale LLMs 2026](/de/power-local-llm/best-gpu-buying-guide-local-llm-2026) — vollständiger Preisklassenvergleich',
          '[eine GPU für 70B-Modelle mieten](/de/power-local-llm/best-cloud-gpu-providers) — [Runpod-Review](/de/power-local-llm/runpod-review)',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/best-rtx-4090-setup-70b-models-overview-hero-es.webp',
    title: '¿Cuál es la Mejor Configuración RTX 4090 para Ejecutar Modelos de 70B?',
    seoTitle: 'RTX 4090: mejor modelo y setup 70B 2026 | Prompt Bites',
    metaDescription: 'Una sola RTX 4090 (24 GB) no aloja un modelo de 70B en Q4 (~43 GB). Modelos sólidos para una 4090: Qwen3.8-27B o Gemma 4 26B-A4B. Para 70B, dos 4090.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    current_models_mentioned: ['Qwen3.8-27B', 'Gemma 4 26B-A4B', 'Gemma 4 31B', 'Qwen3.6-35B-A3B', 'Qwen4-35B-A3B', 'Llama 3.3 70B'],
    current_hardware_mentioned: ['RTX 4090 24 GB', 'dual RTX 4090', 'RTX 3090 24 GB', 'RTX 5090 32 GB'],
    educationalLevel: 'Advanced',
    audience: 'Entusiastas que planean una configuración local de LLM capaz de 70B con RTX 4090',
    affiliateDisclosure: true,
    parentArticle: '/power-local-llm/best-gpu-buying-guide-local-llm-2026',
    siblingBites: ['best-gpu-under-1000-local-llm', 'vram-for-70b-model'],
    is_living_page: false,
    leadAnswerBlock: '<strong>Una sola RTX 4090 (24 GB) no aloja un 70B en Q4_K_M: Llama 3.3 70B pesa 42,5 GB.</strong> Opciones realistas: dos RTX 4090 (48 GB), una 4090 con un archivo IQ2_XS de 2 bits (~21 GB, menor calidad) o una 4090 con descarga a CPU/RAM (más lento).',
    toc: [
      { label: 'Configuración recomendada: Dos RTX 4090 (48 GB combinados)', anchor: '#best-pick' },
      { label: 'RTX 4090 Dual vs RTX 4090 Individual + Cuantización', anchor: '#comparison' },
      { label: 'Modelo recomendado para una sola RTX 4090', anchor: '#best-model' },
      { label: 'Preguntas Frecuentes', anchor: '#faq' },
      { label: 'Lecturas Relacionadas', anchor: '#related' },
    ],
    quickAnswerTop: {
      es: {
        question: '¿Qué configuración de GPU necesitas para ejecutar un modelo de 70B con una RTX 4090?',
        answer: 'Una sola RTX 4090 no puede alojar un modelo de 70B en Q4_K_M: Llama 3.3 70B pesa 42,5 GB frente a los 24 GB de la tarjeta. Dos RTX 4090 (48 GB combinados), una 4090 con un archivo de 2 bits como IQ2_XS (unos 21 GB) o descarga a CPU son las tres opciones realistas.',
        bullets: [
          'Un modelo de 70B necesita unos 43 GB en Q4_K_M (Llama 3.3 70B: archivo de 42,5 GB, GGUF de bartowski en Hugging Face, leído el 23 de diciembre de 2026), muy por encima de los 24 GB de una RTX 4090.',
          'Dos RTX 4090 (48 GB combinados) con llama.cpp (división por capas por defecto) o vLLM (tensor-paralelo) es un camino directo con calidad Q4_K_M.',
          'Una sola RTX 4090 solo aloja un 70B como archivo de 2 bits, como IQ2_XS (unos 21 GB); el archivo Q2_K (26,4 GB) no cabe, y la calidad baja visiblemente frente a Q4.',
          'En una sola RTX 4090, ejecuta Qwen3.8-27B o Gemma 4 26B-A4B en Q4 en lugar de un modelo de 70B comprimido a 2 bits.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Un modelo de 70B necesita unos 43 GB en Q4 (Llama 3.3 70B Q4_K_M: 42,5 GB) — los 24 GB de una sola RTX 4090 no son suficientes',
          'Configuración sólida con calidad Q4_K_M: dos RTX 4090 (48 GB combinados) con llama.cpp (división por capas) o vLLM (tensor-paralelo)',
          'Solución con una sola 4090: solo cabe un archivo de 2 bits como IQ2_XS (unos 21 GB); Q2_K (26,4 GB) no cabe, y la calidad baja visiblemente',
          'La descarga a CPU/RAM (`--n-gpu-layers` de llama.cpp) funciona en una 4090 pero reduce significativamente el rendimiento',
          'Una buena opción para una RTX 4090: uno de la clase 27B–35B en Q4 (Qwen3.8-27B, Gemma 4 26B-A4B), no un 70B comprimido a 2 bits',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Configuración recomendada: Dos RTX 4090 (48 GB combinados)',
        content: [
          '<strong>Una configuración RTX 4090 sólida para ejecutar un modelo de 70B con calidad Q4_K_M son dos RTX 4090 combinadas para 48 GB de VRAM, ejecutadas con llama.cpp o vLLM.</strong> Llama 3.3 70B en Q4_K_M es un archivo de 42,52 GB en la publicación GGUF de bartowski en Hugging Face (leído el 23 de diciembre de 2026); 48 GB lo cubren, con unos 5,5 GB de margen para el contexto y la sobrecarga del entorno de ejecución.',
          'Esto requiere una placa base y una caja con dos ranuras PCIe x16 (idealmente ambas con al menos x8) y espacio para dos tarjetas grandes. NVIDIA indica 450 W de potencia gráfica total y 850 W de potencia mínima del sistema para una RTX 4090 ([nvidia.com](https://www.nvidia.com/es-es/geforce/graphics-cards/40-series/rtx-4090/), leído el 23 de diciembre de 2026); guías de doble 4090 leídas el mismo día sugieren fuentes de unos 1.000 a 1.600 W ([dev.to](https://dev.to/thurmon_demich/best-gpu-for-llama-70b-in-2026-48gb-vram-required-3jal), [InsiderLLM](https://insiderllm.com/guides/running-70b-models-locally-vram-guide/), [tilnote](https://tilnote.io/pages/69fac79761d4abc7e5be03f8)). En software, llama.cpp reparte las capas entre las GPU por defecto (`--split-mode layer`), y `--tensor-split` solo fija qué parte del modelo aloja cada GPU; su modo tensor-paralelo real (`--split-mode tensor`) figura como experimental en la documentación multi-GPU de llama.cpp (leído el 23 de diciembre de 2026). vLLM ofrece paralelismo tensorial con `--tensor-parallel-size 2` ([documentación de vLLM](https://docs.vllm.ai/en/stable/serving/parallelism_scaling.html), leído el 23 de diciembre de 2026).',
          'Si una segunda RTX 4090 no está en el presupuesto, la alternativa de una sola GPU es un archivo de 2 bits. En Llama 3.3 70B, IQ2_XS pesa unos 21,1 GB y deja poco margen para el contexto, mientras que el archivo Q2_K pesa 26,4 GB y no cabe en 24 GB (tamaños GGUF de bartowski, leído el 23 de diciembre de 2026). La calidad de salida baja claramente frente a Q4. La descarga a CPU/RAM (dividiendo las capas entre GPU y RAM del sistema) es la otra opción con una sola GPU; funciona, pero el rendimiento cae drásticamente, a un solo dígito de tokens por segundo ([InsiderLLM](https://insiderllm.com/guides/running-70b-models-locally-vram-guide/) indica 1-5 tokens por segundo).',
          'El contexto también necesita VRAM. A partir de la configuración de Llama 3.3 70B ([config.json, réplica de Unsloth](https://huggingface.co/unsloth/Llama-3.3-70B-Instruct/blob/main/config.json); 80 capas, 8 cabezas KV, dimensión de cabeza 128), PromptQuorum calcula unos 0,33 MB por token para una caché KV en FP16, es decir, unos 2,6 GB para 8.000 tokens. Los 5,5 GB aproximados que quedan en dos RTX 4090 tras el modelo de 42,5 GB cubren, por tanto, como mucho unos 16.000 tokens, antes de la sobrecarga del entorno de ejecución.',
          'Precios: [el seguimiento de InsiderLLM](https://insiderllm.com/guides/nvidia-gpu-prices-rising/) (página actualizada el 27 de noviembre de 2026, leída el 23 de diciembre de 2026) indica para RTX 4090 de segunda mano vendidas en eBay EE. UU. entre 2.575 y 3.010 USD por tarjeta (octubre de 2026), unos 5.150-6.020 USD por dos; [aliteq.com](https://aliteq.com/rtx-4090-price) (publicado el 23 de diciembre de 2026) da un precio medio de 3.387 USD en anuncios de segunda mano del 18 de diciembre de 2026, unos 6.770 USD por dos. Dos RTX 3090 de segunda mano, la vía más barata a 48 GB, cuestan 1.500-1.725 USD cada una en los datos de InsiderLLM de noviembre de 2026, unos 3.000-3.450 USD por dos. Estas cifras proceden de seguimientos de terceros y PromptQuorum no las ha medido. Precios en dólares estadounidenses (USD). Los precios en tu país pueden variar.',
        ],
        callouts: [
          { type: 'note', text: 'El dimensionamiento de la fuente y los límites de potencia dependen de todo el sistema. Consulta las especificaciones de los fabricantes de la tarjeta y de la fuente; esta página no es asesoramiento eléctrico.' },
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.es/s?k=RTX%204090%2024GB',
            productName: 'NVIDIA RTX 4090 24GB',
            productCategory: 'gpu',
            priceRange: '2575-3010',
            label: 'Busca la RTX 4090 en Amazon',
          },
          {
            url: 'https://www.amazon.es/s?k=ATX%203.0%20power%20supply',
            productName: 'ATX 3.0 power supply',
            productCategory: 'psu',
            label: 'Consulta los precios de fuentes ATX 3.0 en Amazon',
          },
        ],
      },
      bestModels: {
        id: 'best-model',
        title: 'Modelo recomendado para una sola RTX 4090',
        content: [
          '<strong>Una buena opción para una sola RTX 4090 es un modelo actual de la clase 27B–35B en Q4, no un modelo de 70B comprimido a 2 bits.</strong> Un modelo de 27B–32B en Q4 cabe en 24 GB sin la pérdida de calidad de la cuantización de 2 bits, que puede afectar más al código y a las matemáticas; los resultados varían. Las elecciones siguen [Mejores LLM locales 2026](/es/local-llms/best-local-llms-2026).',
        ],
        items: [
          'Qwen3.8-27B (`ollama pull qwen3.8:27b`) — figura como mejor modelo general en [Mejores LLM locales 2026](/es/local-llms/best-local-llms-2026); descarga de 18-19 GB en Ollama (leído el 23 de diciembre de 2026). [Atomic Chat](https://atomic.chat/blog/guides/best-local-llms-for-rtx-4090) midió 48,5 tokens/s de generación (prompt de 4K tokens) y 18.222 MiB de VRAM con 32K de contexto en una RTX 4090 de escritorio con un GGUF AD-Q4_K_M (llama.cpp b10988, 21 de septiembre de 2026; medición del fabricante, Atomic Chat también ofrece una app), así que con contextos largos va justo en 24 GB',
          'Gemma 4 26B-A4B — mezcla de expertos, unos 17 GB en Q4_K_M (GGUF de Unsloth: 16,95 GB en Hugging Face, leído el 23 de diciembre de 2026); [Atomic Chat](https://atomic.chat/blog/guides/best-local-llms-for-rtx-4090) midió 194,1 tokens/s de generación (prompt de 4K tokens) en la misma RTX 4090 con un GGUF Q4_K_M, y deja más margen para el contexto que Qwen3.8-27B (17.572 MiB frente a 18.222 MiB con 32K de contexto)',
          'Gemma 4 31B — 19-20 GB en Ollama (leído el 23 de diciembre de 2026); [Atomic Chat](https://atomic.chat/blog/guides/best-local-llms-for-rtx-4090) midió 48,7 tokens/s de generación (prompt de 4K tokens) y 20.380 MiB con 32K de contexto y un archivo IQ4_XS, por lo que el margen de contexto es menor',
          'Qwen3.6-35B-A3B — alternativa de mezcla de expertos con unos 3B parámetros activos por token; la versión de Ollama pesa 23 GB (biblioteca de Ollama, leído el 23 de diciembre de 2026), así que queda poco margen para el contexto en 24 GB',
          'Qwen4-35B-A3B — 37 GB en Ollama (leído el 23 de diciembre de 2026): no cabe en una RTX 4090 y requiere descarga a CPU o dos tarjetas',
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'RTX 4090 Dual vs RTX 4090 Individual + Cuantización',
        content: [
          'Dos RTX 4090 dan calidad Q4 a un costo real (una segunda tarjeta más una fuente de poder y una caja más robustas). Una sola RTX 4090 con un archivo de 2 bits mantiene la construcción en una sola tarjeta, pero puede perder calidad de salida en tareas que requieren precisión, como generación de código o matemáticas.',
          'Un camino intermedio: ejecutar un modelo de 32B en lugar de 70B en una sola RTX 4090 en Q4 (cabe en 24 GB) — en algunas tareas, un modelo de 32B bien elegido puede acercarse a un 70B degradado en calidad; prueba tus propios prompts.',
          'Para programar en concreto, un modelo actual de 27B–32B en Q4 es la opción práctica en una RTX 4090: cabe por completo en la GPU, mientras que un 70B solo cabe como archivo de 2 bits, donde el código y las matemáticas pueden degradarse más. Dos RTX 4090 con un 70B en Q4 aportan más capacidad, pero en algunas tareas de programación la diferencia con un modelo actual de 27B puede ser pequeña; los resultados varían, así que prueba tus propios prompts antes de comprar una segunda tarjeta.',
          'Si una segunda RTX 4090 no entra en el presupuesto, puedes <a href="/es/power-local-llm/best-cloud-gpu-providers" class="text-primary hover:underline">alquilar una GPU para modelos 70B</a> en su lugar; la <a href="/es/power-local-llm/runpod-review" class="text-primary hover:underline">reseña de Runpod</a> analiza un proveedor en detalle.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas Frecuentes',
        faqs: [
          {
            q: '¿Puede NVLink combinar la VRAM de dos RTX 4090?',
            a: 'No. NVIDIA indica que NVLink no está disponible en la RTX 4090 ([nvidia.com](https://www.nvidia.com/es-es/geforce/graphics-cards/40-series/rtx-4090/), leído el 23 de diciembre de 2026). La puesta en común de VRAM multi-GPU para inferencia de LLM funciona mediante división por software en herramientas como llama.cpp (división por capas) y vLLM (tensor-paralelo), no con un puente de hardware, y se comunica por PCIe.',
          },
          {
            q: '¿Puede un modelo de 70B ejecutarse en una RTX 4090 con 2 bits?',
            a: 'Solo caben los archivos más pequeños. En Llama 3.3 70B, IQ2_XS pesa unos 21,1 GB y cabe con poco margen para el contexto, IQ2_M pesa 24,1 GB y no cabe, y Q2_K pesa 26,4 GB y no cabe (tamaños GGUF de bartowski, leído el 23 de diciembre de 2026). El chat casual puede funcionar, pero las tareas de precisión como matemáticas, código y razonamiento de varios pasos pueden degradarse más; para esas, un modelo de 32B en Q4 en una sola tarjeta puede rendir mejor, así que prueba tus propios prompts.',
          },
          {
            q: '¿Qué placa base necesito para dos RTX 4090?',
            a: 'Una placa con dos ranuras PCIe x16, idealmente ambas cableadas con al menos x8 de líneas eléctricas (revisa el manual — muchas placas de consumo reducen la segunda ranura a x4). Una placa de clase workstation o HEDT evita por completo este cuello de botella.',
          },
          {
            q: '¿La inferencia dual-GPU duplica los tokens por segundo?',
            a: 'No. Dividir un modelo entre GPU permite que quepa, pero añade sobrecarga de comunicación, y la división por capas por defecto de llama.cpp pasa el trabajo de una GPU a la siguiente en lugar de usar ambas a la vez. Guías de la competencia leídas el 23 de diciembre de 2026 dan estimaciones de planificación de unos 12-30 tokens por segundo para un 70B en Q4_K_M con dos RTX 4090 ([dev.to](https://dev.to/thurmon_demich/best-gpu-for-llama-70b-in-2026-48gb-vram-required-3jal) 12-18, [InsiderLLM](https://insiderllm.com/guides/running-70b-models-locally-vram-guide/) 20-25, [willitrunai](https://willitrunai.com/blog/2x-rtx-4090-llm-guide) 25-30); son estimaciones, no mediciones de PromptQuorum.',
          },
          {
            q: '¿Cuál es el mejor modelo para una sola RTX 4090?',
            a: 'Un modelo de la clase 27B–35B en Q4. Qwen3.8-27B figura como mejor modelo general (18-19 GB en Ollama; [Atomic Chat](https://atomic.chat/blog/guides/best-local-llms-for-rtx-4090) midió 18.222 MiB con 32K de contexto con un GGUF AD-Q4_K_M, así que con contextos largos va justo en 24 GB; medición del fabricante, Atomic Chat también ofrece una app) y Gemma 4 26B-A4B (unos 17 GB en Q4_K_M) deja más margen para el contexto. Ambos evitan la pérdida de calidad de un 70B comprimido a 2 bits.',
          },
          {
            q: '¿Un modelo de 32B basta para programar frente a uno de 70B?',
            a: 'Sí en muchas tareas de programación, aunque los resultados varían: un modelo actual de 27B–32B en Q4 cabe entero en la GPU, mientras que un 70B solo cabe como archivo de 2 bits, donde la calidad del código puede resentirse más. Un 70B en Q4 con dos RTX 4090 ofrece más capacidad, pero en algunas tareas la diferencia puede ser pequeña; prueba tus propios prompts antes de comprar una segunda tarjeta.',
          },
          {
            q: '¿Cabe un modelo de 70B en una RTX 5090 (32 GB)?',
            a: 'No en Q4. Un modelo de 70B necesita unos 43 GB en Q4 (Llama 3.3 70B Q4_K_M: 42,5 GB), por encima de los 32 GB de la RTX 5090, así que una sola 5090 sigue necesitando una cuantización más baja o descarga a CPU para 70B.',
          },
          {
            q: '¿Qué fuente de alimentación necesitan dos RTX 4090?',
            a: 'NVIDIA indica 450 W de potencia gráfica total y 850 W de potencia mínima del sistema para una RTX 4090, y señala que puede hacer falta una potencia mayor según el sistema ([nvidia.com](https://www.nvidia.com/es-es/geforce/graphics-cards/40-series/rtx-4090/), leído el 23 de diciembre de 2026). Para dos tarjetas, guías leídas el mismo día sugieren unos 1.000-1.600 W ([dev.to](https://dev.to/thurmon_demich/best-gpu-for-llama-70b-in-2026-48gb-vram-required-3jal), [InsiderLLM](https://insiderllm.com/guides/running-70b-models-locally-vram-guide/), [tilnote](https://tilnote.io/pages/69fac79761d4abc7e5be03f8)). [tilnote](https://tilnote.io/pages/69fac79761d4abc7e5be03f8) también propone limitar cada tarjeta a unos 350-380 W, lo que reduce el consumo máximo. El dimensionamiento de la fuente y los límites de potencia dependen de todo el sistema. Consulta las especificaciones de los fabricantes de la tarjeta y de la fuente; esta página no es asesoramiento eléctrico.',
          },
          {
            q: '¿Cuánto contexto cabe con un modelo de 70B en dos RTX 4090?',
            a: 'Tras el archivo Q4_K_M de 42,5 GB quedan unos 5,5 GB de VRAM de los 48 GB. A partir de la configuración de Llama 3.3 70B (80 capas, 8 cabezas KV, dimensión de cabeza 128), PromptQuorum calcula unos 0,33 MB por token para una caché KV en FP16: 8.000 tokens ocupan unos 2,6 GB, y el resto permite como mucho unos 16.000 tokens antes de la sobrecarga del entorno de ejecución. Un contexto más corto o una caché KV cuantizada amplía ese margen.',
          },
          {
            q: '¿Cuánto cuestan dos RTX 4090 frente a dos RTX 3090?',
            a: '[El seguimiento de InsiderLLM](https://insiderllm.com/guides/nvidia-gpu-prices-rising/) (página actualizada el 27 de noviembre de 2026) indica para RTX 4090 de segunda mano vendidas en eBay EE. UU. entre 2.575 y 3.010 USD por tarjeta en octubre de 2026, unos 5.150-6.020 USD por dos; [aliteq.com](https://aliteq.com/rtx-4090-price) sitúa la media de anuncios de segunda mano en 3.387 USD el 18 de diciembre de 2026, unos 6.770 USD por dos. Dos RTX 3090 de segunda mano a 1.500-1.725 USD cada una (InsiderLLM, noviembre de 2026) cuestan unos 3.000-3.450 USD y también dan 48 GB. Son cifras de terceros leídas el 23 de diciembre de 2026, no mediciones de PromptQuorum. Precios en dólares estadounidenses (USD). Los precios en tu país pueden variar.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Lecturas Relacionadas',
        items: [
          '[¿Cuánta VRAM Necesitas para un Modelo de 70B?](/es/prompt-bites/vram-for-70b-model) — la matemática de VRAM subyacente',
          '[Mejor GPU por Menos de $1,000 para Inferencia de LLM Local](/es/prompt-bites/best-gpu-under-1000-local-llm) — el nivel de una sola 4090',
          '[Guía de Compra de GPU para LLMs Locales 2026](/es/power-local-llm/best-gpu-buying-guide-local-llm-2026) — comparación completa por niveles de presupuesto',
          '[alquilar una GPU para modelos 70B](/es/power-local-llm/best-cloud-gpu-providers) — [reseña de Runpod](/es/power-local-llm/runpod-review)',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/best-rtx-4090-setup-70b-models-overview-hero-fr.webp',
    title: 'Meilleure configuration RTX 4090 pour faire tourner des modèles 70B ?',
    seoTitle: 'RTX 4090 : meilleur modèle, setup 70B 2026 | Prompt Bites',
    metaDescription: 'Une seule RTX 4090 (24 Go) ne contient pas un 70B en Q4 (~43 Go). Modèles solides pour une 4090 : Qwen3.8-27B ou Gemma 4 26B-A4B. Pour 70B : deux 4090.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    current_models_mentioned: ['Qwen3.8-27B', 'Gemma 4 26B-A4B', 'Gemma 4 31B', 'Qwen3.6-35B-A3B', 'Qwen4-35B-A3B', 'Llama 3.3 70B'],
    current_hardware_mentioned: ['RTX 4090 24 GB', 'dual RTX 4090', 'RTX 3090 24 GB', 'RTX 5090 32 GB'],
    educationalLevel: 'Advanced',
    audience: 'Passionnés planifiant une configuration LLM locale compatible 70B autour de RTX 4090',
    affiliateDisclosure: true,
    parentArticle: '/power-local-llm/best-gpu-buying-guide-local-llm-2026',
    siblingBites: ['best-gpu-under-1000-local-llm', 'vram-for-70b-model'],
    is_living_page: false,
    leadAnswerBlock: '<strong>Une seule RTX 4090 (24 Go) ne contient pas un 70B en Q4_K_M : Llama 3.3 70B pèse 42,5 Go.</strong> Options réalistes : deux RTX 4090 (48 Go), une 4090 avec un fichier IQ2_XS 2 bits (~21 Go, qualité moindre) ou avec déchargement CPU/RAM (plus lent).',
    toc: [
      { label: 'Configuration recommandée : deux RTX 4090 (48 Go combinés)', anchor: '#best-pick' },
      { label: 'Deux RTX 4090 vs une RTX 4090 + quantification', anchor: '#comparison' },
      { label: 'Modèle recommandé pour une seule RTX 4090', anchor: '#best-model' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Lectures complémentaires', anchor: '#related' },
    ],
    quickAnswerTop: {
      fr: {
        question: 'Quelle configuration GPU faut-il pour faire tourner un modèle 70B avec une RTX 4090 ?',
        answer: 'Une seule RTX 4090 ne peut pas contenir un modèle 70B en Q4_K_M : Llama 3.3 70B pèse 42,5 Go, contre 24 Go sur la carte. Deux RTX 4090 (48 Go combinés), une 4090 avec un fichier 2 bits IQ2_XS (environ 21 Go) ou un déchargement CPU sont les trois options réalistes.',
        bullets: [
          'Un modèle 70B nécessite environ 43 Go en Q4_K_M (Llama 3.3 70B : fichier de 42,5 Go, GGUF de bartowski sur Hugging Face, lu le 23 décembre 2026), bien au-dessus des 24 Go d\'une RTX 4090.',
          'Deux RTX 4090 (48 Go combinés) avec llama.cpp (répartition par couches par défaut) ou vLLM (parallélisme tensoriel) est une voie directe en qualité Q4_K_M.',
          'Une seule RTX 4090 ne contient un 70B que sous forme de fichier 2 bits comme IQ2_XS (environ 21 Go) ; le fichier Q2_K (26,4 Go) ne tient pas, et la qualité baisse visiblement par rapport à Q4.',
          'Sur une seule RTX 4090, exécutez Qwen3.8-27B ou Gemma 4 26B-A4B en Q4 plutôt qu\'un modèle 70B comprimé à 2 bits.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Un modèle 70B nécessite environ 43 Go en Q4 (Llama 3.3 70B Q4_K_M : 42,5 Go) — les 24 Go d\'une seule RTX 4090 ne suffisent pas',
          'Configuration solide en qualité Q4_K_M : deux RTX 4090 (48 Go combinés) via llama.cpp (répartition par couches) ou vLLM (parallélisme tensoriel)',
          'Solution de contournement mono-4090 : seul un fichier 2 bits comme IQ2_XS (environ 21 Go) tient ; Q2_K (26,4 Go) ne tient pas, et la qualité baisse visiblement',
          'Le déchargement CPU/RAM (`--n-gpu-layers` de llama.cpp) fonctionne sur une seule 4090 mais réduit fortement le débit',
          'Un bon choix pour une RTX 4090 : un modèle de classe 27B–35B en Q4 (Qwen3.8-27B, Gemma 4 26B-A4B), pas un 70B comprimé à 2 bits',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Configuration recommandée : deux RTX 4090 (48 Go combinés)',
        content: [
          '<strong>Une configuration RTX 4090 solide pour faire tourner un modèle 70B en qualité Q4_K_M consiste en deux RTX 4090 combinées pour 48 Go de VRAM, exécutées via llama.cpp ou vLLM.</strong> Llama 3.3 70B en Q4_K_M est un fichier de 42,52 Go dans la publication GGUF de bartowski sur Hugging Face (lu le 23 décembre 2026) ; 48 Go couvrent cela, avec environ 5,5 Go de marge pour le contexte et la surcharge d\'exécution.',
          'Cela nécessite une carte mère et un boîtier avec deux emplacements PCIe x16 (idéalement tous deux à x8 ou mieux) et de la place pour deux grosses cartes. NVIDIA indique 450 W de puissance graphique totale et 850 W de puissance système minimale pour une RTX 4090 ([nvidia.com](https://www.nvidia.com/fr-fr/geforce/graphics-cards/40-series/rtx-4090/), lu le 23 décembre 2026) ; des guides double-4090 lus le même jour suggèrent des alimentations d\'environ 1 000 à 1 600 W ([dev.to](https://dev.to/thurmon_demich/best-gpu-for-llama-70b-in-2026-48gb-vram-required-3jal), [InsiderLLM](https://insiderllm.com/guides/running-70b-models-locally-vram-guide/), [tilnote](https://tilnote.io/pages/69fac79761d4abc7e5be03f8)). Côté logiciel, llama.cpp répartit les couches entre les GPU par défaut (`--split-mode layer`), et `--tensor-split` ne fixe que la part du modèle portée par chaque GPU ; son vrai mode en parallélisme tensoriel (`--split-mode tensor`) est marqué expérimental dans la documentation multi-GPU de llama.cpp (lu le 23 décembre 2026). vLLM propose le parallélisme tensoriel avec `--tensor-parallel-size 2` ([documentation vLLM](https://docs.vllm.ai/en/stable/serving/parallelism_scaling.html), lu le 23 décembre 2026).',
          'Si une seconde RTX 4090 ne rentre pas dans le budget, la solution de repli mono-GPU est un fichier 2 bits. Pour Llama 3.3 70B, IQ2_XS pèse environ 21,1 Go et laisse peu de place au contexte, tandis que le fichier Q2_K pèse 26,4 Go et ne tient pas dans 24 Go (tailles GGUF de bartowski, lu le 23 décembre 2026). La qualité de sortie baisse nettement par rapport à Q4. Le déchargement CPU/RAM (répartir les couches entre GPU et RAM système) est l\'autre option mono-GPU ; ça fonctionne, mais le débit chute fortement, à un chiffre de tokens par seconde ([InsiderLLM](https://insiderllm.com/guides/running-70b-models-locally-vram-guide/) indique 1 à 5 tokens par seconde).',
          'Le contexte consomme aussi de la VRAM. À partir de la configuration de Llama 3.3 70B ([config.json, miroir Unsloth](https://huggingface.co/unsloth/Llama-3.3-70B-Instruct/blob/main/config.json) ; 80 couches, 8 têtes KV, dimension de tête 128), PromptQuorum calcule environ 0,33 Mo par token pour un cache KV en FP16, soit environ 2,6 Go pour 8 000 tokens. Les quelque 5,5 Go restant sur deux RTX 4090 après le modèle de 42,5 Go couvrent donc au plus environ 16 000 tokens, avant la surcharge d\'exécution.',
          'Prix : [le suivi d\'InsiderLLM](https://insiderllm.com/guides/nvidia-gpu-prices-rising/) (page mise à jour le 27 novembre 2026, lue le 23 décembre 2026) indique pour des RTX 4090 d\'occasion vendues sur eBay US 2 575 à 3 010 dollars US par carte (octobre 2026), soit environ 5 150 à 6 020 dollars US pour deux ; [aliteq.com](https://aliteq.com/rtx-4090-price) (publié le 23 décembre 2026) donne un prix moyen de 3 387 dollars US pour les annonces d\'occasion du 18 décembre 2026, environ 6 770 dollars US pour deux. Deux RTX 3090 d\'occasion, la voie la moins chère vers 48 Go, valent 1 500 à 1 725 dollars US chacune dans les données d\'InsiderLLM de novembre 2026, soit environ 3 000 à 3 450 dollars US pour deux. Ces chiffres viennent de suivis tiers et n\'ont pas été mesurés par PromptQuorum. Prix en dollars US ; les prix en France peuvent varier.',
        ],
        callouts: [
          { type: 'note', text: 'Le dimensionnement de l\'alimentation et les limites de puissance dépendent de l\'ensemble du système. Consultez les spécifications des fabricants de la carte graphique et de l\'alimentation ; cette page ne constitue pas un conseil électrique.' },
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.fr/s?k=RTX%204090%2024GB',
            productName: 'NVIDIA RTX 4090 24GB',
            productCategory: 'gpu',
            priceRange: '2575-3010',
            label: 'Rechercher la RTX 4090 sur Amazon',
          },
          {
            url: 'https://www.amazon.fr/s?k=ATX%203.0%20power%20supply',
            productName: 'ATX 3.0 power supply',
            productCategory: 'psu',
            label: 'Vérifier les prix des alimentations ATX 3.0 sur Amazon',
          },
        ],
      },
      bestModels: {
        id: 'best-model',
        title: 'Modèle recommandé pour une seule RTX 4090',
        content: [
          '<strong>Un bon choix pour une seule RTX 4090 est un modèle actuel de classe 27B–35B en Q4, et non un modèle 70B comprimé à 2 bits.</strong> Un modèle 27B–32B en Q4 tient dans 24 Go sans la perte de qualité de la quantification 2 bits, qui peut toucher davantage le code et les mathématiques ; les résultats varient. Ces choix suivent [Meilleurs LLM locaux 2026](/fr/local-llms/best-local-llms-2026).',
        ],
        items: [
          'Qwen3.8-27B (`ollama pull qwen3.8:27b`) — classé meilleur modèle global dans [Meilleurs LLM locaux 2026](/fr/local-llms/best-local-llms-2026) ; téléchargement de 18 à 19 Go sur Ollama (lu le 23 décembre 2026). [Atomic Chat](https://atomic.chat/blog/guides/best-local-llms-for-rtx-4090) a mesuré 48,5 tokens/s en génération (prompt de 4K tokens) et 18 222 Mio de VRAM avec 32K de contexte sur une RTX 4090 de bureau avec un GGUF AD-Q4_K_M (llama.cpp b10988, 21 septembre 2026 ; mesure du fournisseur, Atomic Chat édite aussi une application) ; les longs contextes deviennent donc serrés sur 24 Go',
          'Gemma 4 26B-A4B — mélange d\'experts, environ 17 Go en Q4_K_M (GGUF Unsloth : 16,95 Go sur Hugging Face, lu le 23 décembre 2026) ; [Atomic Chat](https://atomic.chat/blog/guides/best-local-llms-for-rtx-4090) a mesuré 194,1 tokens/s en génération (prompt de 4K tokens) sur la même RTX 4090 avec un GGUF Q4_K_M, et il laisse plus de place au contexte que Qwen3.8-27B (17 572 Mio contre 18 222 Mio avec 32K de contexte)',
          'Gemma 4 31B — 19 à 20 Go sur Ollama (lu le 23 décembre 2026) ; [Atomic Chat](https://atomic.chat/blog/guides/best-local-llms-for-rtx-4090) a mesuré 48,7 tokens/s en génération (prompt de 4K tokens) et 20 380 Mio avec 32K de contexte et un fichier IQ4_XS, la marge de contexte est donc plus faible',
          'Qwen3.6-35B-A3B — alternative en mélange d\'experts avec environ 3B de paramètres actifs par token ; la version Ollama pèse 23 Go (bibliothèque Ollama, lu le 23 décembre 2026), il reste donc peu de place pour le contexte sur 24 Go',
          'Qwen4-35B-A3B — 37 Go sur Ollama (lu le 23 décembre 2026) : il ne tient pas sur une RTX 4090 et exige un déchargement ou deux cartes',
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Deux RTX 4090 vs une RTX 4090 + quantification',
        content: [
          'Deux RTX 4090 offrent la qualité Q4 à un coût réel (une seconde carte plus une alimentation et un boîtier plus robustes). Une RTX 4090 avec un fichier 2 bits permet de rester sur une seule carte mais peut perdre en qualité de sortie sur les tâches nécessitant de la précision, comme la génération de code ou les mathématiques.',
          'Une voie intermédiaire : faire tourner un modèle 32B plutôt que 70B sur une seule RTX 4090 en Q4 (tient dans 24 Go) — pour certaines tâches, un modèle 32B bien choisi peut s\'approcher d\'un 70B à qualité dégradée ; testez vos propres prompts.',
          'Pour le code en particulier, un modèle actuel 27B–32B en Q4 est le choix pratique sur une RTX 4090 : il tient entièrement sur le GPU, alors qu\'un 70B ne tient que sous forme de fichier 2 bits, où le code et les mathématiques peuvent se dégrader davantage. Deux RTX 4090 avec un 70B en Q4 apportent plus de capacité, mais sur certaines tâches de code l\'écart avec un modèle 27B actuel peut être faible ; les résultats varient, testez donc vos propres prompts avant d\'acheter une seconde carte.',
          'Si une seconde RTX 4090 n\'entre pas dans votre budget, vous pouvez plutôt <a href="/fr/power-local-llm/best-cloud-gpu-providers" class="text-primary hover:underline">louer un GPU pour les modèles 70B</a> ; l\'<a href="/fr/power-local-llm/runpod-review" class="text-primary hover:underline">avis sur Runpod</a> détaille un fournisseur.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Le NVLink peut-il combiner la VRAM de deux RTX 4090 ?',
            a: 'Non. NVIDIA indique que NVLink n\'est pas pris en charge sur la RTX 4090 ([nvidia.com](https://www.nvidia.com/fr-fr/geforce/graphics-cards/40-series/rtx-4090/), lu le 23 décembre 2026). La mise en commun de la VRAM multi-GPU pour l\'inférence de LLM passe par un découpage logiciel dans des outils comme llama.cpp (répartition par couches) et vLLM (parallélisme tensoriel), pas par un pont matériel, et transite par le PCIe.',
          },
          {
            q: 'Un modèle 70B peut-il tourner sur une RTX 4090 en 2 bits ?',
            a: 'Seuls les plus petits fichiers tiennent. Pour Llama 3.3 70B, IQ2_XS pèse environ 21,1 Go et tient avec peu de place pour le contexte, IQ2_M pèse 24,1 Go et ne tient pas, Q2_K pèse 26,4 Go et ne tient pas (tailles GGUF de bartowski, lu le 23 décembre 2026). Un chat occasionnel peut fonctionner, mais les tâches de précision comme les mathématiques, le code et le raisonnement multi-étapes peuvent se dégrader davantage ; pour celles-ci, un modèle 32B en Q4 sur une seule carte peut faire mieux, testez donc vos propres prompts.',
          },
          {
            q: 'Quelle carte mère faut-il pour deux RTX 4090 ?',
            a: 'Une carte avec deux emplacements PCIe x16, idéalement tous deux câblés pour au moins x8 voies électriques (vérifiez le manuel — de nombreuses cartes grand public réduisent le second emplacement à x4). Une carte de classe station de travail ou HEDT évite entièrement ce goulot d\'étranglement.',
          },
          {
            q: 'L\'inférence double-GPU double-t-elle les tokens par seconde ?',
            a: 'Non. Répartir un modèle entre les GPU permet de le faire tenir, mais ajoute une surcharge de communication, et la répartition par couches par défaut de llama.cpp passe le travail d\'un GPU au suivant au lieu de faire travailler les deux à la fois. Des guides concurrents lus le 23 décembre 2026 donnent des estimations de planification d\'environ 12 à 30 tokens par seconde pour un 70B en Q4_K_M sur deux RTX 4090 ([dev.to](https://dev.to/thurmon_demich/best-gpu-for-llama-70b-in-2026-48gb-vram-required-3jal) 12 à 18, [InsiderLLM](https://insiderllm.com/guides/running-70b-models-locally-vram-guide/) 20 à 25, [willitrunai](https://willitrunai.com/blog/2x-rtx-4090-llm-guide) 25 à 30) ; ce sont des estimations, pas des mesures de PromptQuorum.',
          },
          {
            q: 'Quel est le meilleur modèle pour une seule RTX 4090 ?',
            a: 'Un modèle de classe 27B–35B en Q4. Qwen3.8-27B est classé meilleur modèle global (18 à 19 Go sur Ollama ; [Atomic Chat](https://atomic.chat/blog/guides/best-local-llms-for-rtx-4090) a mesuré 18 222 Mio avec 32K de contexte et un GGUF AD-Q4_K_M, les longs contextes deviennent donc serrés sur 24 Go ; mesure du fournisseur, Atomic Chat édite aussi une application), et Gemma 4 26B-A4B (environ 17 Go en Q4_K_M) laisse plus de place au contexte. Les deux évitent la perte de qualité d\'un 70B comprimé à 2 bits.',
          },
          {
            q: 'Un modèle 32B suffit-il pour coder face à un 70B ?',
            a: 'Oui pour de nombreuses tâches de code, mais les résultats varient : un modèle actuel 27B–32B en Q4 tient entièrement sur le GPU, alors qu\'un 70B ne tient que sous forme de fichier 2 bits, où la qualité du code peut souffrir davantage. Un 70B en Q4 sur deux RTX 4090 offre plus de capacité, mais sur certaines tâches l\'écart peut être faible : testez vos propres prompts avant d\'acheter une seconde carte.',
          },
          {
            q: 'Un modèle 70B tient-il sur une RTX 5090 (32 Go) ?',
            a: 'Pas en Q4. Un modèle 70B demande environ 43 Go en Q4 (Llama 3.3 70B Q4_K_M : 42,5 Go), soit plus que les 32 Go de la RTX 5090 ; une seule 5090 nécessite donc encore une quantification plus basse ou un déchargement CPU pour du 70B.',
          },
          {
            q: 'Quelle alimentation faut-il pour deux RTX 4090 ?',
            a: 'NVIDIA indique 450 W de puissance graphique totale et 850 W de puissance système minimale pour une RTX 4090, et précise qu\'une puissance supérieure peut être nécessaire selon le système ([nvidia.com](https://www.nvidia.com/fr-fr/geforce/graphics-cards/40-series/rtx-4090/), lu le 23 décembre 2026). Pour deux cartes, des guides lus le même jour suggèrent environ 1 000 à 1 600 W ([dev.to](https://dev.to/thurmon_demich/best-gpu-for-llama-70b-in-2026-48gb-vram-required-3jal), [InsiderLLM](https://insiderllm.com/guides/running-70b-models-locally-vram-guide/), [tilnote](https://tilnote.io/pages/69fac79761d4abc7e5be03f8)). [tilnote](https://tilnote.io/pages/69fac79761d4abc7e5be03f8) conseille aussi de limiter chaque carte à environ 350 à 380 W, ce qui réduit la consommation de pointe. Le dimensionnement de l\'alimentation et les limites de puissance dépendent de l\'ensemble du système. Consultez les spécifications des fabricants de la carte graphique et de l\'alimentation ; cette page ne constitue pas un conseil électrique.',
          },
          {
            q: 'Quel contexte tient avec un modèle 70B sur deux RTX 4090 ?',
            a: 'Après le fichier Q4_K_M de 42,5 Go, il reste environ 5,5 Go de VRAM sur 48 Go. À partir de la configuration de Llama 3.3 70B (80 couches, 8 têtes KV, dimension de tête 128), PromptQuorum calcule environ 0,33 Mo par token pour un cache KV en FP16 : 8 000 tokens occupent donc environ 2,6 Go, et le reste permet au plus environ 16 000 tokens avant la surcharge d\'exécution. Un contexte plus court ou un cache KV quantifié prolonge cette marge.',
          },
          {
            q: 'Combien coûtent deux RTX 4090 par rapport à deux RTX 3090 ?',
            a: '[Le suivi d\'InsiderLLM](https://insiderllm.com/guides/nvidia-gpu-prices-rising/) (page mise à jour le 27 novembre 2026) indique pour des RTX 4090 d\'occasion vendues sur eBay US 2 575 à 3 010 dollars US par carte en octobre 2026, soit environ 5 150 à 6 020 dollars US pour deux ; [aliteq.com](https://aliteq.com/rtx-4090-price) donne une moyenne de 3 387 dollars US pour les annonces d\'occasion du 18 décembre 2026, environ 6 770 dollars US pour deux. Deux RTX 3090 d\'occasion à 1 500 à 1 725 dollars US chacune (InsiderLLM, novembre 2026) coûtent environ 3 000 à 3 450 dollars US et offrent aussi 48 Go. Ce sont des chiffres de tiers lus le 23 décembre 2026, pas des mesures de PromptQuorum. Prix en dollars US ; les prix en France peuvent varier.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Lectures complémentaires',
        items: [
          '[Combien de VRAM pour un modèle 70B ?](/fr/prompt-bites/vram-for-70b-model) — le calcul de VRAM sous-jacent',
          '[Meilleur GPU à moins de 1 000 $ pour l\'inférence LLM locale](/fr/prompt-bites/best-gpu-under-1000-local-llm) — le palier mono-4090',
          '[Guide d\'achat GPU pour les LLM locaux 2026](/fr/power-local-llm/best-gpu-buying-guide-local-llm-2026) — comparatif complet par palier de budget',
          '[louer un GPU pour les modèles 70B](/fr/power-local-llm/best-cloud-gpu-providers) — [avis sur Runpod](/fr/power-local-llm/runpod-review)',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/best-rtx-4090-setup-70b-models-overview-hero-ja.webp',
    title: '70Bモデルを動かすための最適なRTX 4090セットアップは?',
    seoTitle: 'RTX 4090：最適モデルと70B構成ガイド2026',
    metaDescription: 'RTX 4090 1枚（24GB）ではQ4の70Bモデル（約43GB）は収まりません。4090 1枚向けの有力モデルはQwen3.8-27BかGemma 4 26B-A4B。70Bなら4090を2枚使います。',
    publishDate: '2026-07-14',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    current_models_mentioned: ['Qwen3.8-27B', 'Gemma 4 26B-A4B', 'Gemma 4 31B', 'Qwen3.6-35B-A3B', 'Qwen4-35B-A3B', 'Llama 3.3 70B'],
    current_hardware_mentioned: ['RTX 4090 24 GB', 'dual RTX 4090', 'RTX 3090 24 GB', 'RTX 5090 32 GB'],
    educationalLevel: 'Advanced',
    audience: 'RTX 4090を中心に70B対応のローカルLLM構成を計画するエンスージアスト',
    affiliateDisclosure: true,
    parentArticle: '/power-local-llm/best-gpu-buying-guide-local-llm-2026',
    siblingBites: ['best-gpu-under-1000-local-llm', 'vram-for-70b-model'],
    is_living_page: false,
    leadAnswerBlock: '<strong>単一のRTX 4090(24GB)ではQ4_K_Mの70Bモデルを収められません。Llama 3.3 70Bのファイルは42.5GBです。</strong>現実的な構成は、RTX 4090を2枚(合計48GB)、4090 1枚でIQ2_XSなどの2ビットファイル(約21GB、品質は低下)、または4090 1枚でCPU/RAMオフロード(低速)の3つです。',
    toc: [
      { label: 'おすすめの構成: 2枚のRTX 4090(合計48GB)', anchor: '#best-pick' },
      { label: 'デュアルRTX 4090 vs 単一RTX 4090+量子化', anchor: '#comparison' },
      { label: 'RTX 4090 1枚におすすめのモデル', anchor: '#best-model' },
      { label: 'よくある質問', anchor: '#faq' },
      { label: '関連記事', anchor: '#related' },
    ],
    quickAnswerTop: {
      ja: {
        question: 'RTX 4090で70Bモデルを動かすにはどんなGPUセットアップが必要ですか?',
        answer: '単一のRTX 4090ではQ4_K_Mの70Bモデルを収められません。Llama 3.3 70Bのファイルは42.5GBで、カードは24GBです。2枚のRTX 4090(合計48GB)、4090 1枚でIQ2_XSなどの2ビットファイル(約21GB)、またはCPUオフロードが現実的な3つの選択肢です。',
        bullets: [
          '70Bモデルは Q4_K_Mで約43GBが必要です(Llama 3.3 70B: 42.5GBのファイル、Hugging FaceのbartowskiのGGUF、2026年12月23日に読み取り)。RTX 4090単体の24GBを大きく上回ります。',
          '2枚のRTX 4090(合計48GB)をllama.cpp(既定はレイヤー分割)かvLLM(テンソル並列)で使うのが、Q4_K_M品質を得るための分かりやすい経路です。',
          'RTX 4090単体で70Bを収められるのはIQ2_XSなどの2ビットファイル(約21GB)のみです。Q2_Kファイル(26.4GB)は収まらず、Q4に比べ品質が目に見えて低下します。',
          'RTX 4090 1枚なら、2ビットに押し込んだ70BモデルよりQ4のQwen3.8-27BまたはGemma 4 26B-A4Bを動かしてください。',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '70Bモデルは Q4で約43GBが必要(Llama 3.3 70B Q4_K_M: 42.5GB) — 単一RTX 4090の24GBでは不足',
          'Q4_K_M品質の有力なセットアップ: llama.cpp(レイヤー分割)かvLLM(テンソル並列)による2枚のRTX 4090(合計48GB)',
          '単一4090での回避策: 収まるのはIQ2_XSなどの2ビットファイル(約21GB)のみ。Q2_K(26.4GB)は収まらず、品質も目に見えて低下',
          'CPU/RAMオフロード(llama.cppの`--n-gpu-layers`)は単一4090で動作するがスループットが大幅に低下',
          'RTX 4090 1枚に適した選択肢：Q4の27B〜35Bクラス（Qwen3.8-27B、Gemma 4 26B-A4B）。2ビットに押し込んだ70Bではない',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'おすすめの構成: 2枚のRTX 4090(合計48GB)',
        content: [
          '<strong>70BモデルをQ4_K_M品質で動かす有力なRTX 4090セットアップは、2枚のRTX 4090を組み合わせて48GBのVRAMとし、llama.cppかvLLMで実行することです。</strong>Llama 3.3 70BのQ4_K_Mは、Hugging FaceのbartowskiのGGUFで42.52GBのファイルです(2026年12月23日に読み取り)。48GBならこれを収められ、コンテキストと実行時オーバーヘッド用に約5.5GBの余裕が残ります。',
          'これには2つのPCIe x16スロット(理想的には両方ともx8以上)を備えたマザーボードとケース、そして大型カード2枚分のスペースが必要です。NVIDIAはRTX 4090 1枚について、グラフィックス総消費電力450W、システム最小電源850Wと記載しています([nvidia.com](https://www.nvidia.com/ja-jp/geforce/graphics-cards/40-series/rtx-4090/)、2026年12月23日に読み取り)。同日に読み取った4090 2枚構成のガイドは、約1,000〜1,600Wの電源を挙げています([dev.to](https://dev.to/thurmon_demich/best-gpu-for-llama-70b-in-2026-48gb-vram-required-3jal)、[InsiderLLM](https://insiderllm.com/guides/running-70b-models-locally-vram-guide/)、[tilnote](https://tilnote.io/pages/69fac79761d4abc7e5be03f8))。ソフトウェア面では、llama.cppは既定でレイヤーをGPUに分割し(`--split-mode layer`)、`--tensor-split`は各GPUが持つモデルの割合を決めるだけです。本来のテンソル並列モード(`--split-mode tensor`)は、llama.cppのマルチGPUドキュメントで実験的と記されています(2026年12月23日に読み取り)。vLLMは`--tensor-parallel-size 2`でテンソル並列を提供します([vLLMドキュメント](https://docs.vllm.ai/en/stable/serving/parallelism_scaling.html)、2026年12月23日に読み取り)。',
          '2枚目のRTX 4090が予算に収まらない場合、シングルGPUの代替策は2ビットファイルです。Llama 3.3 70Bでは、IQ2_XSが約21.1GBでコンテキスト用の余裕は小さく、Q2_Kファイルは26.4GBで24GBには収まりません(bartowskiのGGUFサイズ、2026年12月23日に読み取り)。出力品質はQ4に比べて明らかに低下します。CPU/RAMオフロード(GPUとシステムRAM間でレイヤーを分割する)がもう一つのシングルGPU選択肢です。動作はしますがスループットが急激に低下し、1桁のトークン毎秒になります([InsiderLLM](https://insiderllm.com/guides/running-70b-models-locally-vram-guide/)は毎秒1〜5トークンと報告)。',
          'コンテキストにもVRAMが必要です。Llama 3.3 70Bの設定([config.json、Unslothミラー](https://huggingface.co/unsloth/Llama-3.3-70B-Instruct/blob/main/config.json);80レイヤー、KVヘッド8、ヘッド次元128)から、PromptQuorumはFP16のKVキャッシュを1トークンあたり約0.33MB、8,000トークンで約2.6GBと計算しています。したがって、RTX 4090 2枚で42.5GBのモデルを載せた後に残る約5.5GBは、実行時オーバーヘッドを除いて、最大でも約16,000トークン分です。',
          '価格: [InsiderLLMのトラッカー](https://insiderllm.com/guides/nvidia-gpu-prices-rising/)(ページ更新2026年11月27日、2026年12月23日に読み取り)は、eBay米国で売れた中古RTX 4090を1枚2,575〜3,010ドル(2026年10月)、2枚で約5,150〜6,020ドルとしています。[aliteq.com](https://aliteq.com/rtx-4090-price)(2026年12月23日公開)は、2026年12月18日の中古出品の平均を3,387ドル、2枚で約6,770ドルとしています。48GBを確保する方法としてより安い中古RTX 3090 2枚は、InsiderLLMの2026年11月のデータで1枚1,500〜1,725ドル、2枚で約3,000〜3,450ドルです。これらはサードパーティのトラッカーの数値で、PromptQuorumは測定していません。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。',
        ],
        callouts: [
          { type: 'note', text: '電源ユニットの容量選定や電力制限は、システム全体によって変わります。グラフィックスカードと電源ユニットのメーカーが公表する仕様を確認してください。このページは電気に関する専門的な助言ではありません。' },
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.co.jp/s?k=RTX%204090%2024GB',
            productName: 'NVIDIA RTX 4090 24GB',
            productCategory: 'gpu',
            priceRange: '2575-3010',
            label: 'AmazonでRTX 4090を検索',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=ATX%203.0%20power%20supply',
            productName: 'ATX 3.0 power supply',
            productCategory: 'psu',
            label: 'AmazonでATX 3.0電源の価格を確認',
          },
        ],
      },
      bestModels: {
        id: 'best-model',
        title: 'RTX 4090 1枚におすすめのモデル',
        content: [
          '<strong>RTX 4090 1枚に適した選択肢は、2ビットに押し込んだ70Bモデルではなく、Q4の最新27B〜35Bクラスのモデルです。</strong>Q4の27B〜32Bモデルは24GBに収まり、コードや数学のタスクでより影響が出る可能性のある2ビット量子化の品質低下も避けられます。結果は状況によって異なります。選定は[2026年版ローカルLLMベスト](/ja/local-llms/best-local-llms-2026)に準拠しています。',
        ],
        items: [
          'Qwen3.8-27B（`ollama pull qwen3.8:27b`）— [2026年版ローカルLLMベスト](/ja/local-llms/best-local-llms-2026)で総合ベストに挙げられています。Ollamaでのダウンロードは18〜19GB(2026年12月23日に読み取り)。[Atomic Chat](https://atomic.chat/ja/blog/guides/best-local-llms-for-rtx-4090)はデスクトップ版RTX 4090で、AD-Q4_K_MのGGUFを使い、生成速度48.5トークン/秒(4Kトークンのプロンプト)、32Kコンテキスト時のVRAM使用18,222MiBを計測(llama.cpp b10988、2026年9月21日。ベンダーによる計測で、Atomic Chatはアプリも提供)しており、長いコンテキストでは24GBだと余裕が少なくなります',
          'Gemma 4 26B-A4B — Mixture-of-Experts、Q4_K_Mで約17GB(UnslothのGGUF: Hugging Faceで16.95GB、2026年12月23日に読み取り)。[Atomic Chat](https://atomic.chat/ja/blog/guides/best-local-llms-for-rtx-4090)は同じRTX 4090で、Q4_K_MのGGUFを使い、生成速度194.1トークン/秒(4Kトークンのプロンプト)を計測しており、Qwen3.8-27Bよりコンテキストの余裕があります(32Kコンテキスト時17,572MiB対18,222MiB)',
          'Gemma 4 31B — Ollamaで19〜20GB(2026年12月23日に読み取り)。[Atomic Chat](https://atomic.chat/ja/blog/guides/best-local-llms-for-rtx-4090)はIQ4_XSファイルで生成速度48.7トークン/秒(4Kトークンのプロンプト)、32Kコンテキスト時20,380MiBを計測しており、コンテキストの余裕は小さくなります',
          'Qwen3.6-35B-A3B — 1トークンあたり約3Bのアクティブパラメータを持つMixture-of-Experts代替。Ollama版は23GB(Ollamaライブラリ、2026年12月23日に読み取り)で、24GBではコンテキスト用の余裕がほとんど残りません',
          'Qwen4-35B-A3B — Ollamaで37GB(2026年12月23日に読み取り)。RTX 4090 1枚には収まらず、オフロードか2枚構成が必要です',
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'デュアルRTX 4090 vs 単一RTX 4090+量子化',
        content: [
          'デュアルRTX 4090は実質的なコスト(2枚目のカードに加え、より強力なPSUとケース)でQ4品質を実現します。単一RTX 4090+2ビットファイルはビルドを1枚のカードに抑えられますが、コード生成や数学のような精度が必要なタスクで出力品質が下がる可能性があります。',
          '中間的な道: 70Bの代わりに32Bモデルを単一のRTX 4090でQ4で動かす(24GBに収まる) — 一部のタスクでは、よく選ばれた32Bモデルが品質の劣化した70Bに近づくことがあります。自分のプロンプトで試してください。',
          '特にコーディング用途では、Q4の最新27B〜32Bモデルが RTX 4090 1枚の現実的な選択です。GPUに完全に収まる一方、70Bは2ビットファイルでしか収まらず、コードと数学の品質がより落ちやすくなります。RTX 4090 2枚でQ4の70Bを動かせば容量は増えますが、一部のコーディング作業では最新の27Bモデルとの差が小さい場合があります。結果は状況によって異なるため、2枚目を買う前に自分のプロンプトで試してください。',
          '2枚目のRTX 4090が予算に合わない場合は、代わりに<a href="/ja/power-local-llm/best-cloud-gpu-providers" class="text-primary hover:underline">70Bモデル向けにGPUをレンタル</a>できます。<a href="/ja/power-local-llm/runpod-review" class="text-primary hover:underline">Runpodレビュー</a>では1つのプロバイダーを詳しく取り上げています。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'NVLinkで2枚のRTX 4090のVRAMを結合できますか?',
            a: 'いいえ。NVIDIAはRTX 4090のNVLinkを非対応としています([nvidia.com](https://www.nvidia.com/ja-jp/geforce/graphics-cards/40-series/rtx-4090/)、2026年12月23日に読み取り)。LLM推論でのマルチGPUのVRAM統合は、llama.cpp(レイヤー分割)やvLLM(テンソル並列)などのソフトウェアによる分割で実現し、ハードウェアブリッジではなくPCIe経由で動作します。',
          },
          {
            q: '70Bモデルは2ビットならRTX 4090 1枚で動きますか?',
            a: '収まるのは最小のファイルだけです。Llama 3.3 70Bでは、IQ2_XSが約21.1GBでコンテキストの余裕は小さいものの収まります。IQ2_Mは24.1GBで収まらず、Q2_Kは26.4GBで収まりません(bartowskiのGGUFサイズ、2026年12月23日に読み取り)。カジュアルなチャットには使えますが、数学、コード、多段階の推論など精度を要するタスクでは劣化が大きくなる可能性があり、これらのタスクでは単一カードでのQ4の32Bモデルの方が良い結果になる場合があります。自分のプロンプトで試してください。',
          },
          {
            q: '2枚のRTX 4090にはどんなマザーボードが必要ですか?',
            a: '2つのPCIe x16スロットを備え、理想的には両方とも最低x8の電気的レーンで配線されたボードです(マニュアルを確認してください — 多くのコンシューマーボードは2番目のスロットをx4に落とします)。ワークステーションやHEDTクラスのボードはこのボトルネックを完全に回避します。',
          },
          {
            q: 'デュアルGPU推論はトークン毎秒を2倍にしますか?',
            a: 'いいえ。モデルを複数のGPUに分割すると収まりますが、通信のオーバーヘッドが加わります。llama.cppの既定のレイヤー分割は、2枚を同時に動かすのではなく、処理を1枚目から次のGPUへ受け渡します。2026年12月23日に読み取った他社ガイドは、RTX 4090 2枚での70B Q4_K_Mについて、毎秒約12〜30トークンという計画用の見積もりを挙げています([dev.to](https://dev.to/thurmon_demich/best-gpu-for-llama-70b-in-2026-48gb-vram-required-3jal) 12〜18、[InsiderLLM](https://insiderllm.com/guides/running-70b-models-locally-vram-guide/) 20〜25、[willitrunai](https://willitrunai.com/blog/2x-rtx-4090-llm-guide) 25〜30)。これらは見積もりであり、PromptQuorumの測定値ではありません。',
          },
          {
            q: 'RTX 4090 1枚におすすめのモデルは？',
            a: 'Q4の27B〜35Bクラスのモデルです。Qwen3.8-27Bが総合ベストに挙げられています（Ollamaで18〜19GB。[Atomic Chat](https://atomic.chat/ja/blog/guides/best-local-llms-for-rtx-4090)はAD-Q4_K_MのGGUFで32Kコンテキスト時18,222MiBを計測しており、長いコンテキストでは24GBだと余裕が少ない。ベンダーによる計測で、Atomic Chatはアプリも提供）。Gemma 4 26B-A4B（Q4_K_Mで約17GB）はコンテキストの余裕が大きくなります。どちらも2ビットに押し込んだ70Bモデルのような品質低下を避けられます。',
          },
          {
            q: 'コーディングでは32Bモデルで70Bモデルの代わりになりますか？',
            a: '多くのコーディング作業ではそう言えますが、結果は状況によって異なります。Q4の最新27B〜32BモデルはGPUに完全に収まりますが、70Bは2ビットファイルでしか収まらず、コード品質がより落ちやすくなります。RTX 4090 2枚でのQ4の70Bは容量が増えますが、一部のタスクでは差が小さい場合があるので、2枚目を買う前に自分のプロンプトで試してください。',
          },
          {
            q: '70BモデルはRTX 5090（32GB）に収まりますか？',
            a: 'Q4では収まりません。70BモデルはQ4で約43GB(Llama 3.3 70B Q4_K_M: 42.5GB)が必要で、RTX 5090の32GBを上回ります。5090 1枚で70Bを動かすには、より低ビットの量子化またはCPUオフロードが必要です。',
          },
          {
            q: 'RTX 4090 2枚にはどのくらいの電源が必要ですか?',
            a: 'NVIDIAはRTX 4090 1枚について、グラフィックス総消費電力450W、システム最小電源850Wと記載し、システム構成によってはより大きな電源が必要になる場合があると注記しています([nvidia.com](https://www.nvidia.com/ja-jp/geforce/graphics-cards/40-series/rtx-4090/)、2026年12月23日に読み取り)。2枚構成では、同日に読み取ったガイドが約1,000〜1,600Wを挙げています([dev.to](https://dev.to/thurmon_demich/best-gpu-for-llama-70b-in-2026-48gb-vram-required-3jal)、[InsiderLLM](https://insiderllm.com/guides/running-70b-models-locally-vram-guide/)、[tilnote](https://tilnote.io/pages/69fac79761d4abc7e5be03f8))。[tilnote](https://tilnote.io/pages/69fac79761d4abc7e5be03f8)は、各カードを約350〜380Wに制限してピーク消費電力を下げることも提案しています。電源ユニットの容量選定や電力制限は、システム全体によって変わります。グラフィックスカードと電源ユニットのメーカーが公表する仕様を確認してください。このページは電気に関する専門的な助言ではありません。',
          },
          {
            q: 'RTX 4090 2枚で70Bモデルを動かすと、どれくらいのコンテキストが入りますか?',
            a: '48GBのうち、42.5GBのQ4_K_Mファイルを載せた後に約5.5GBのVRAMが残ります。Llama 3.3 70Bの設定(80レイヤー、KVヘッド8、ヘッド次元128)から、PromptQuorumはFP16のKVキャッシュを1トークンあたり約0.33MBと計算しており、8,000トークンで約2.6GB、残りは実行時オーバーヘッドを除いて最大でも約16,000トークン分です。コンテキストを短くするか、量子化したKVキャッシュを使うと、この上限を伸ばせます。',
          },
          {
            q: 'RTX 4090 2枚とRTX 3090 2枚では、価格はどう違いますか?',
            a: '[InsiderLLMのトラッカー](https://insiderllm.com/guides/nvidia-gpu-prices-rising/)(ページ更新2026年11月27日)は、eBay米国で売れた中古RTX 4090を2026年10月に1枚2,575〜3,010ドル、2枚で約5,150〜6,020ドルとしており、[aliteq.com](https://aliteq.com/rtx-4090-price)は2026年12月18日の中古出品の平均を3,387ドル、2枚で約6,770ドルとしています。中古RTX 3090を1枚1,500〜1,725ドル(InsiderLLM、2026年11月)で2枚そろえると約3,000〜3,450ドルで、こちらも48GBになります。これらは2026年12月23日に読み取ったサードパーティの数値で、PromptQuorumの測定値ではありません。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。',
          },
        ],
      },
      related: {
        id: 'related',
        title: '関連記事',
        items: [
          '[70BモデルにどれだけのVRAMが必要?](/ja/prompt-bites/vram-for-70b-model) — VRAM計算の基礎',
          '[ローカルLLM推論に最適な1,000ドル以下のGPU](/ja/prompt-bites/best-gpu-under-1000-local-llm) — 単一4090の層',
          '[2026年版 ローカルLLM向けGPU購入ガイド](/ja/power-local-llm/best-gpu-buying-guide-local-llm-2026) — 予算別の全体比較',
          '[70Bモデル向けにGPUをレンタル](/ja/power-local-llm/best-cloud-gpu-providers) — [Runpodレビュー](/ja/power-local-llm/runpod-review)',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/best-rtx-4090-setup-70b-models-overview-hero-ko.webp',
    title: '70B 모델 구동을 위한 최적의 RTX 4090 설정은?',
    seoTitle: 'RTX 4090: 최적 모델과 70B 구성 가이드 2026',
    metaDescription: 'RTX 4090 한 장(24GB)에는 Q4 70B(약 43GB)가 들어가지 않습니다. 유력한 모델은 Qwen3.8-27B 또는 Gemma 4 26B-A4B, 70B는 4090 두 장이 필요합니다.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    current_models_mentioned: ['Qwen3.8-27B', 'Gemma 4 26B-A4B', 'Gemma 4 31B', 'Qwen3.6-35B-A3B', 'Qwen4-35B-A3B', 'Llama 3.3 70B'],
    current_hardware_mentioned: ['RTX 4090 24 GB', 'dual RTX 4090', 'RTX 3090 24 GB', 'RTX 5090 32 GB'],
    educationalLevel: 'Advanced',
    audience: 'RTX 4090을 중심으로 70B급 로컬 LLM 구성을 계획하는 애호가',
    affiliateDisclosure: true,
    parentArticle: '/power-local-llm/best-gpu-buying-guide-local-llm-2026',
    siblingBites: ['best-gpu-under-1000-local-llm', 'vram-for-70b-model'],
    is_living_page: false,
    leadAnswerBlock: '<strong>단일 RTX 4090(24GB)에는 Q4_K_M의 70B 모델이 들어가지 않습니다. Llama 3.3 70B 파일은 42.5GB입니다.</strong> 현실적인 구성은 RTX 4090 두 장(합산 48GB), 4090 한 장에 IQ2_XS 같은 2비트 파일(약 21GB, 품질 저하), 또는 4090 한 장에 CPU/RAM 오프로드(더 느림)입니다.',
    toc: [
      { label: '추천 구성: 두 대의 RTX 4090(합산 48GB)', anchor: '#best-pick' },
      { label: '듀얼 RTX 4090 대 단일 RTX 4090 + 양자화', anchor: '#comparison' },
      { label: 'RTX 4090 한 장을 위한 추천 모델', anchor: '#best-model' },
      { label: '자주 묻는 질문', anchor: '#faq' },
      { label: '관련 읽을거리', anchor: '#related' },
    ],
    quickAnswerTop: {
      ko: {
        question: 'RTX 4090으로 70B 모델을 구동하려면 어떤 GPU 설정이 필요합니까?',
        answer: '단일 RTX 4090에는 Q4_K_M의 70B 모델이 들어가지 않습니다. Llama 3.3 70B 파일은 42.5GB인데 카드는 24GB입니다. RTX 4090 두 장(합산 48GB), 4090 한 장에 IQ2_XS 같은 2비트 파일(약 21GB), CPU 오프로드가 세 가지 현실적인 옵션입니다.',
        bullets: [
          '70B 모델은 Q4_K_M에서 약 43GB가 필요합니다(Llama 3.3 70B: 42.5GB 파일, Hugging Face의 bartowski GGUF, 2026년 12월 23일에 읽음). 단일 RTX 4090의 24GB를 훨씬 웃돕니다.',
          'RTX 4090 두 장(합산 48GB)을 llama.cpp(기본값은 레이어 분할) 또는 vLLM(텐서 병렬)으로 쓰는 것이 Q4_K_M 품질로 가는 비교적 간단한 경로입니다.',
          'RTX 4090 한 장에는 IQ2_XS 같은 2비트 파일(약 21GB)로만 70B가 들어갑니다. Q2_K 파일(26.4GB)은 들어가지 않으며, Q4 대비 품질이 눈에 띄게 떨어집니다.',
          'RTX 4090 한 장이라면 2비트로 줄인 70B 모델 대신 Q4의 Qwen3.8-27B 또는 Gemma 4 26B-A4B를 실행하세요.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '70B 모델은 Q4에서 약 43GB가 필요합니다(Llama 3.3 70B Q4_K_M: 42.5GB) — 단일 RTX 4090의 24GB로는 부족합니다',
          'Q4_K_M 품질의 유력한 설정: llama.cpp(레이어 분할) 또는 vLLM(텐서 병렬)을 통한 RTX 4090 두 장(합산 48GB)',
          '단일 4090 대안: IQ2_XS 같은 2비트 파일(약 21GB)만 들어가며, Q2_K(26.4GB)는 들어가지 않고 품질도 눈에 띄게 떨어집니다',
          'CPU/RAM 오프로드(llama.cpp의 `--n-gpu-layers`)는 단일 4090에서 작동하지만 처리량이 크게 떨어집니다',
          'RTX 4090 한 장에 좋은 선택: Q4의 27B–35B급 모델(Qwen3.8-27B, Gemma 4 26B-A4B) — 2비트로 줄인 70B가 아닙니다',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: '추천 구성: 두 대의 RTX 4090(합산 48GB)',
        content: [
          '<strong>70B 모델을 Q4_K_M 품질로 구동하는 유력한 RTX 4090 설정은 합산 48GB의 VRAM을 제공하는 RTX 4090 두 장을 llama.cpp 또는 vLLM으로 실행하는 것입니다.</strong> Llama 3.3 70B의 Q4_K_M은 Hugging Face의 bartowski GGUF 배포본에서 42.52GB 파일입니다(2026년 12월 23일에 읽음). 48GB면 이를 수용하고, 컨텍스트와 런타임 오버헤드용으로 약 5.5GB의 여유가 남습니다.',
          '이를 위해서는 두 개의 PCIe x16 슬롯(이상적으로는 둘 다 최소 x8 이상)을 갖춘 마더보드와 케이스, 그리고 큰 카드 두 장이 들어갈 공간이 필요합니다. NVIDIA는 RTX 4090 한 장에 대해 총 그래픽 전력 450W, 시스템 최소 전원 850W를 명시합니다([nvidia.com](https://www.nvidia.com/ko-kr/geforce/graphics-cards/40-series/rtx-4090/), 2026년 12월 23일에 읽음). 같은 날 읽은 듀얼 4090 가이드는 약 1,000~1,600W 전원 공급 장치를 제안합니다([dev.to](https://dev.to/thurmon_demich/best-gpu-for-llama-70b-in-2026-48gb-vram-required-3jal), [InsiderLLM](https://insiderllm.com/guides/running-70b-models-locally-vram-guide/), [tilnote](https://tilnote.io/pages/69fac79761d4abc7e5be03f8)). 소프트웨어 측면에서 llama.cpp는 기본적으로 레이어를 GPU에 나누어 배치하며(`--split-mode layer`), `--tensor-split`은 각 GPU가 담당하는 모델 비율만 정합니다. 진정한 텐서 병렬 모드(`--split-mode tensor`)는 llama.cpp 멀티 GPU 문서에서 실험적으로 표시되어 있습니다(2026년 12월 23일에 읽음). vLLM은 `--tensor-parallel-size 2`로 텐서 병렬을 제공합니다([vLLM 문서](https://docs.vllm.ai/en/stable/serving/parallelism_scaling.html), 2026년 12월 23일에 읽음).',
          '두 번째 RTX 4090이 예산에 없다면 단일 GPU 대안은 2비트 파일입니다. Llama 3.3 70B에서 IQ2_XS는 약 21.1GB로 컨텍스트 여유가 적고, Q2_K 파일은 26.4GB로 24GB에 들어가지 않습니다(bartowski GGUF 크기, 2026년 12월 23일에 읽음). 출력 품질은 Q4 대비 분명히 떨어집니다. CPU/RAM 오프로드(레이어를 GPU와 시스템 RAM 사이에 분할)는 또 다른 단일 GPU 옵션입니다. 작동은 하지만 처리량이 급격히 떨어져 초당 한 자릿수 토큰 수준이 됩니다([InsiderLLM](https://insiderllm.com/guides/running-70b-models-locally-vram-guide/)은 초당 1~5토큰으로 보고).',
          '컨텍스트에도 VRAM이 필요합니다. Llama 3.3 70B 구성([config.json, Unsloth 미러](https://huggingface.co/unsloth/Llama-3.3-70B-Instruct/blob/main/config.json); 80개 레이어, KV 헤드 8개, 헤드 차원 128)에서 PromptQuorum은 FP16 KV 캐시를 토큰당 약 0.33MB, 8,000토큰에 약 2.6GB로 계산합니다. 따라서 RTX 4090 두 장에서 42.5GB 모델을 올린 뒤 남는 약 5.5GB는 런타임 오버헤드를 제외하고 최대 약 16,000토큰까지만 감당합니다.',
          '가격: [InsiderLLM의 트래커](https://insiderllm.com/guides/nvidia-gpu-prices-rising/)(페이지 갱신 2026년 11월 27일, 2026년 12월 23일에 읽음)는 eBay 미국에서 팔린 중고 RTX 4090을 장당 2,575~3,010달러(2026년 10월), 두 장에 약 5,150~6,020달러로 기재합니다. [aliteq.com](https://aliteq.com/rtx-4090-price)(2026년 12월 23일 게시)은 2026년 12월 18일 중고 매물 평균을 3,387달러, 두 장에 약 6,770달러로 제시합니다. 48GB를 확보하는 더 저렴한 방법인 중고 RTX 3090 두 장은 InsiderLLM의 2026년 11월 데이터에서 장당 1,500~1,725달러, 두 장에 약 3,000~3,450달러입니다. 이 수치는 제3자 트래커의 것이며 PromptQuorum이 측정한 값이 아닙니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다.',
        ],
        callouts: [
          { type: 'note', text: '전원 공급 장치 용량 선정과 전력 제한은 시스템 전체에 따라 달라집니다. 그래픽카드와 전원 공급 장치 제조사의 사양을 확인하세요. 이 페이지는 전기 관련 전문 조언이 아닙니다.' },
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=RTX%204090%2024GB',
            productName: 'NVIDIA RTX 4090 24GB',
            productCategory: 'gpu',
            priceRange: '2575-3010',
            label: 'Amazon에서 RTX 4090 검색하기',
          },
          {
            url: 'https://www.amazon.com/s?k=ATX%203.0%20power%20supply',
            productName: 'ATX 3.0 power supply',
            productCategory: 'psu',
            label: 'Amazon에서 ATX 3.0 전원 공급 장치 가격 확인하기',
          },
        ],
      },
      bestModels: {
        id: 'best-model',
        title: 'RTX 4090 한 장을 위한 추천 모델',
        content: [
          '<strong>RTX 4090 한 장에 좋은 선택은 2비트로 줄인 70B 모델이 아니라 Q4의 최신 27B–35B급 모델입니다.</strong> Q4의 27B–32B 모델은 24GB 안에 들어가며, 코드와 수학 작업에 더 큰 영향을 줄 수 있는 2비트 양자화의 품질 저하를 피할 수 있습니다. 결과는 상황에 따라 다릅니다. 추천은 [2026년 최고의 로컬 LLM](/ko/local-llms/best-local-llms-2026)을 따릅니다.',
        ],
        items: [
          'Qwen3.8-27B(`ollama pull qwen3.8:27b`) — [2026년 최고의 로컬 LLM](/ko/local-llms/best-local-llms-2026)에서 종합 최고로 꼽힘; Ollama 다운로드 18~19GB(2026년 12월 23일에 읽음). [Atomic Chat](https://atomic.chat/blog/guides/best-local-llms-for-rtx-4090)은 데스크톱 RTX 4090에서 AD-Q4_K_M GGUF로 생성 속도 48.5토큰/초(4K 토큰 프롬프트), 32K 컨텍스트에서 VRAM 18,222MiB를 측정했으며(llama.cpp b10988, 2026년 9월 21일, 공급업체 측정이며 Atomic Chat은 앱도 만듭니다), 긴 컨텍스트에서는 24GB가 빠듯합니다',
          'Gemma 4 26B-A4B — 전문가 혼합(MoE), Q4_K_M 기준 약 17GB(Unsloth GGUF: Hugging Face에서 16.95GB, 2026년 12월 23일에 읽음). [Atomic Chat](https://atomic.chat/blog/guides/best-local-llms-for-rtx-4090)이 같은 RTX 4090에서 Q4_K_M GGUF로 생성 속도 194.1토큰/초(4K 토큰 프롬프트)를 측정했으며, Qwen3.8-27B보다 컨텍스트 여유가 더 있습니다(32K 컨텍스트에서 17,572MiB 대 18,222MiB)',
          'Gemma 4 31B — Ollama에서 19~20GB(2026년 12월 23일에 읽음). [Atomic Chat](https://atomic.chat/blog/guides/best-local-llms-for-rtx-4090)이 IQ4_XS 파일로 생성 속도 48.7토큰/초(4K 토큰 프롬프트), 32K 컨텍스트에서 20,380MiB를 측정해 컨텍스트 여유는 더 작습니다',
          'Qwen3.6-35B-A3B — 토큰당 활성 파라미터가 약 3B인 전문가 혼합 대안. Ollama 빌드는 23GB(Ollama 라이브러리, 2026년 12월 23일에 읽음)라 24GB에서는 컨텍스트 여유가 거의 남지 않습니다',
          'Qwen4-35B-A3B — Ollama에서 37GB(2026년 12월 23일에 읽음)로 RTX 4090 한 장에는 들어가지 않으며, 오프로드나 두 장이 필요합니다',
        ],
      },
      comparison: {
        id: 'comparison',
        title: '듀얼 RTX 4090 대 단일 RTX 4090 + 양자화',
        content: [
          '듀얼 RTX 4090은 Q4 품질을 제공하지만 실질적인 비용(두 번째 카드에 더 강력한 PSU와 케이스)이 듭니다. 단일 RTX 4090 + 2비트 파일은 하나의 카드로 구성을 유지하지만 코드 생성이나 수학처럼 정밀도가 필요한 작업에서 출력 품질이 떨어질 수 있습니다.',
          '중간 경로: 단일 RTX 4090에서 70B 대신 32B 모델을 Q4로 구동하십시오(24GB에 들어갑니다) — 일부 작업에서는 잘 선택된 32B 모델이 품질이 저하된 70B에 가까워질 수 있으니 직접 프롬프트로 테스트해 보세요.',
          '특히 코딩에서는 Q4의 최신 27B–32B 모델이 RTX 4090 한 장의 현실적인 선택입니다. GPU에 완전히 들어가는 반면 70B는 2비트 파일로만 들어가고, 이때 코드와 수학 품질이 더 크게 떨어질 수 있습니다. RTX 4090 두 장으로 Q4의 70B를 돌리면 용량은 늘지만, 일부 코딩 작업에서는 최신 27B 모델과의 차이가 작을 수 있습니다. 결과는 상황에 따라 다르니 두 번째 카드를 사기 전에 직접 프롬프트로 테스트해 보세요.',
          '두 번째 RTX 4090이 예산에 맞지 않는다면 대신 <a href="/ko/power-local-llm/best-cloud-gpu-providers" class="text-primary hover:underline">70B 모델용 GPU 대여</a>할 수 있으며, <a href="/ko/power-local-llm/runpod-review" class="text-primary hover:underline">Runpod 리뷰</a>에서 한 제공업체를 자세히 다룹니다.',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'NVLink로 두 RTX 4090의 VRAM을 결합할 수 있습니까?',
            a: '아니요. NVIDIA는 RTX 4090에서 NVLink를 지원하지 않는 것으로 표기합니다([nvidia.com](https://www.nvidia.com/ko-kr/geforce/graphics-cards/40-series/rtx-4090/), 2026년 12월 23일에 읽음). LLM 추론의 멀티 GPU VRAM 풀링은 llama.cpp(레이어 분할), vLLM(텐서 병렬) 같은 도구의 소프트웨어 분할로 이루어지며 하드웨어 브리지가 아니라 PCIe를 통해 동작합니다.',
          },
          {
            q: '70B 모델을 2비트로 RTX 4090 한 장에서 돌릴 수 있습니까?',
            a: '가장 작은 파일만 들어갑니다. Llama 3.3 70B에서 IQ2_XS는 약 21.1GB로 컨텍스트 여유가 적지만 들어가고, IQ2_M은 24.1GB로 들어가지 않으며, Q2_K는 26.4GB로 들어가지 않습니다(bartowski GGUF 크기, 2026년 12월 23일에 읽음). 일상적인 채팅은 가능할 수 있지만, 수학, 코드, 다단계 추론처럼 정밀도가 필요한 작업에서는 성능 저하가 더 크게 나타날 수 있습니다. 이런 작업에는 단일 카드의 Q4 32B 모델이 더 나을 수 있으니 직접 프롬프트로 테스트해 보세요.',
          },
          {
            q: '두 대의 RTX 4090을 위해서는 어떤 마더보드가 필요합니까?',
            a: '두 개의 PCIe x16 슬롯을 갖추고, 이상적으로는 둘 다 최소 x8 전기적 레인으로 배선된 보드가 필요합니다(설명서를 확인하십시오 — 많은 소비자용 보드는 두 번째 슬롯을 x4로 낮춥니다). 워크스테이션이나 HEDT급 보드는 이 병목을 완전히 피합니다.',
          },
          {
            q: '듀얼 GPU 추론은 초당 토큰 수를 두 배로 만듭니까?',
            a: '아닙니다. 모델을 여러 GPU에 나누면 들어가게 할 수 있지만 통신 오버헤드가 추가되며, llama.cpp의 기본 레이어 분할은 두 GPU를 동시에 쓰는 대신 작업을 한 GPU에서 다음 GPU로 넘깁니다. 2026년 12월 23일에 읽은 다른 가이드들은 RTX 4090 두 장에서 70B Q4_K_M의 계획용 추정치로 초당 약 12~30토큰을 제시합니다([dev.to](https://dev.to/thurmon_demich/best-gpu-for-llama-70b-in-2026-48gb-vram-required-3jal) 12~18, [InsiderLLM](https://insiderllm.com/guides/running-70b-models-locally-vram-guide/) 20~25, [willitrunai](https://willitrunai.com/blog/2x-rtx-4090-llm-guide) 25~30). 이는 추정치이며 PromptQuorum의 측정값이 아닙니다.',
          },
          {
            q: 'RTX 4090 한 장에 가장 좋은 모델은 무엇인가요?',
            a: 'Q4의 27B–35B급 모델입니다. Qwen3.8-27B가 종합 최고로 꼽힙니다(Ollama 18~19GB, [Atomic Chat](https://atomic.chat/blog/guides/best-local-llms-for-rtx-4090)이 32K 컨텍스트에서 AD-Q4_K_M GGUF로 18,222MiB를 측정해 긴 컨텍스트에서는 24GB가 빠듯함, 공급업체 측정이며 Atomic Chat은 앱도 만듭니다). Gemma 4 26B-A4B(Q4_K_M 약 17GB)는 컨텍스트 여유가 더 큽니다. 둘 다 2비트로 줄인 70B 모델이 겪는 품질 저하를 피합니다.',
          },
          {
            q: '코딩에서 32B 모델이 70B 모델을 대신할 수 있나요?',
            a: '많은 코딩 작업에서는 그렇지만 결과는 상황에 따라 다릅니다. Q4의 최신 27B–32B 모델은 GPU에 완전히 들어가지만 70B는 2비트 파일로만 들어가며 코드 품질이 더 크게 떨어질 수 있습니다. RTX 4090 두 장의 Q4 70B는 용량이 더 크지만 일부 작업에서는 차이가 작을 수 있으니, 두 번째 카드를 사기 전에 직접 프롬프트로 테스트해 보세요.',
          },
          {
            q: '70B 모델이 RTX 5090(32GB)에 들어가나요?',
            a: 'Q4에서는 들어가지 않습니다. 70B 모델은 Q4에서 약 43GB(Llama 3.3 70B Q4_K_M: 42.5GB)가 필요해 RTX 5090의 32GB를 넘으므로, 5090 한 장으로 70B를 돌리려면 더 낮은 비트 양자화나 CPU 오프로드가 여전히 필요합니다.',
          },
          {
            q: 'RTX 4090 두 장에는 어떤 전원 공급 장치가 필요합니까?',
            a: 'NVIDIA는 RTX 4090 한 장에 대해 총 그래픽 전력 450W, 시스템 최소 전원 850W를 명시하며, 시스템에 따라 더 높은 용량이 필요할 수 있다고 안내합니다([nvidia.com](https://www.nvidia.com/ko-kr/geforce/graphics-cards/40-series/rtx-4090/), 2026년 12월 23일에 읽음). 두 장의 경우 같은 날 읽은 가이드가 약 1,000~1,600W를 제안합니다([dev.to](https://dev.to/thurmon_demich/best-gpu-for-llama-70b-in-2026-48gb-vram-required-3jal), [InsiderLLM](https://insiderllm.com/guides/running-70b-models-locally-vram-guide/), [tilnote](https://tilnote.io/pages/69fac79761d4abc7e5be03f8)). [tilnote](https://tilnote.io/pages/69fac79761d4abc7e5be03f8)는 또한 각 카드를 약 350~380W로 제한해 피크 전력을 낮추는 방법을 제안합니다. 전원 공급 장치 용량 선정과 전력 제한은 시스템 전체에 따라 달라집니다. 그래픽카드와 전원 공급 장치 제조사의 사양을 확인하세요. 이 페이지는 전기 관련 전문 조언이 아닙니다.',
          },
          {
            q: 'RTX 4090 두 장에서 70B 모델은 컨텍스트를 얼마나 담을 수 있습니까?',
            a: '48GB에서 42.5GB Q4_K_M 파일을 올린 뒤 약 5.5GB의 VRAM이 남습니다. Llama 3.3 70B 구성(80개 레이어, KV 헤드 8개, 헤드 차원 128)에서 PromptQuorum은 FP16 KV 캐시를 토큰당 약 0.33MB로 계산하므로, 8,000토큰이 약 2.6GB를 차지하고 나머지는 런타임 오버헤드를 제외하고 최대 약 16,000토큰까지 허용합니다. 컨텍스트를 줄이거나 양자화된 KV 캐시를 쓰면 이 한도를 늘릴 수 있습니다.',
          },
          {
            q: 'RTX 4090 두 장과 RTX 3090 두 장의 비용은 어떻게 다릅니까?',
            a: '[InsiderLLM의 트래커](https://insiderllm.com/guides/nvidia-gpu-prices-rising/)(페이지 갱신 2026년 11월 27일)는 eBay 미국에서 팔린 중고 RTX 4090을 2026년 10월 장당 2,575~3,010달러, 두 장에 약 5,150~6,020달러로 기재하고, [aliteq.com](https://aliteq.com/rtx-4090-price)은 2026년 12월 18일 중고 매물 평균을 3,387달러, 두 장에 약 6,770달러로 제시합니다. 중고 RTX 3090 두 장은 장당 1,500~1,725달러(InsiderLLM, 2026년 11월)로 약 3,000~3,450달러이며 마찬가지로 48GB를 제공합니다. 이는 2026년 12월 23일에 읽은 제3자 수치이며 PromptQuorum의 측정값이 아닙니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다.',
          },
        ],
      },
      related: {
        id: 'related',
        title: '관련 읽을거리',
        items: [
          '[70B 모델에는 얼마나 많은 VRAM이 필요한가?](/ko/prompt-bites/vram-for-70b-model) — 근본적인 VRAM 계산',
          '[로컬 LLM 추론을 위한 1,000달러 이하 최적의 GPU](/ko/prompt-bites/best-gpu-under-1000-local-llm) — 단일 4090 등급',
          '[2026년 로컬 LLM GPU 구매 가이드](/ko/power-local-llm/best-gpu-buying-guide-local-llm-2026) — 전체 예산 등급 비교',
          '[70B 모델용 GPU 대여](/ko/power-local-llm/best-cloud-gpu-providers) — [Runpod 리뷰](/ko/power-local-llm/runpod-review)',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/best-rtx-4090-setup-70b-models-overview-hero-pt.webp',
    title: 'Qual a Melhor Configuração RTX 4090 para Rodar Modelos de 70B?',
    seoTitle: 'RTX 4090: melhor modelo e setup 70B 2026 | Prompt Bites',
    metaDescription: 'Uma única RTX 4090 (24 GB) não comporta um modelo 70B em Q4 (~43 GB). Modelos sólidos para uma 4090: Qwen3.8-27B ou Gemma 4 26B-A4B. Para 70B, duas 4090.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    current_models_mentioned: ['Qwen3.8-27B', 'Gemma 4 26B-A4B', 'Gemma 4 31B', 'Qwen3.6-35B-A3B', 'Qwen4-35B-A3B', 'Llama 3.3 70B'],
    current_hardware_mentioned: ['RTX 4090 24 GB', 'dual RTX 4090', 'RTX 3090 24 GB', 'RTX 5090 32 GB'],
    educationalLevel: 'Advanced',
    audience: 'Entusiastas planejando uma montagem local para LLM capaz de rodar modelos de 70B com RTX 4090',
    affiliateDisclosure: true,
    parentArticle: '/power-local-llm/best-gpu-buying-guide-local-llm-2026',
    siblingBites: ['best-gpu-under-1000-local-llm', 'vram-for-70b-model'],
    is_living_page: false,
    leadAnswerBlock: '<strong>Uma única RTX 4090 (24 GB) não comporta um 70B em Q4_K_M: o arquivo do Llama 3.3 70B tem 42,5 GB.</strong> Opções reais: duas RTX 4090 (48 GB), uma 4090 com arquivo de 2 bits IQ2_XS (~21 GB, qualidade menor) ou com offload de CPU/RAM (mais lento).',
    toc: [
      { label: 'Configuração recomendada: Duas RTX 4090 (48 GB combinados)', anchor: '#best-pick' },
      { label: 'RTX 4090 Dupla vs RTX 4090 Única + Quantização', anchor: '#comparison' },
      { label: 'Modelo recomendado para uma única RTX 4090', anchor: '#best-model' },
      { label: 'Perguntas Frequentes', anchor: '#faq' },
      { label: 'Leitura Relacionada', anchor: '#related' },
    ],
    quickAnswerTop: {
      pt: {
        question: 'Que configuração de GPU você precisa para rodar um modelo de 70B com uma RTX 4090?',
        answer: 'Uma única RTX 4090 não comporta um modelo de 70B em Q4_K_M: o arquivo do Llama 3.3 70B tem 42,5 GB, contra 24 GB da placa. Duas RTX 4090 (48 GB combinados), uma 4090 com um arquivo de 2 bits como IQ2_XS (cerca de 21 GB) ou offload de CPU são as três opções reais.',
        bullets: [
          'Um modelo de 70B precisa de cerca de 43 GB em Q4_K_M (Llama 3.3 70B: arquivo de 42,5 GB, GGUF do bartowski no Hugging Face, lido em 23 de dezembro de 2026), bem acima dos 24 GB de uma RTX 4090.',
          'Duas RTX 4090 (48 GB combinados) com llama.cpp (divisão por camadas por padrão) ou vLLM (tensor-parallel) é um caminho direto com qualidade Q4_K_M.',
          'Uma única RTX 4090 só comporta um 70B como arquivo de 2 bits, como o IQ2_XS (cerca de 21 GB); o arquivo Q2_K (26,4 GB) não cabe, e a qualidade cai visivelmente em relação ao Q4.',
          'Em uma única RTX 4090, rode Qwen3.8-27B ou Gemma 4 26B-A4B em Q4 em vez de um modelo 70B espremido a 2 bits.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Um modelo de 70B precisa de cerca de 43 GB em Q4 (Llama 3.3 70B Q4_K_M: 42,5 GB) — os 24 GB de uma única RTX 4090 não são suficientes',
          'Configuração sólida com qualidade Q4_K_M: duas RTX 4090 (48 GB combinados) com llama.cpp (divisão por camadas) ou vLLM (tensor-parallel)',
          'Alternativa com uma única 4090: só cabe um arquivo de 2 bits como o IQ2_XS (cerca de 21 GB); o Q2_K (26,4 GB) não cabe, e a qualidade cai visivelmente',
          'O offload de CPU/RAM (`--n-gpu-layers` do llama.cpp) funciona em uma 4090, mas reduz significativamente a taxa de transferência',
          'Uma boa escolha para uma RTX 4090: um modelo da classe 27B–35B em Q4 (Qwen3.8-27B, Gemma 4 26B-A4B), não um 70B espremido a 2 bits',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Configuração recomendada: Duas RTX 4090 (48 GB combinados)',
        content: [
          '<strong>Uma configuração RTX 4090 sólida para rodar um modelo de 70B com qualidade Q4_K_M são duas RTX 4090 combinadas para 48 GB de VRAM, rodadas com llama.cpp ou vLLM.</strong> O Llama 3.3 70B em Q4_K_M é um arquivo de 42,52 GB na publicação GGUF do bartowski no Hugging Face (lido em 23 de dezembro de 2026); 48 GB cobrem isso, com cerca de 5,5 GB de folga para contexto e sobrecarga de execução.',
          'Isso exige uma placa-mãe e um gabinete com dois slots PCIe x16 (idealmente ambos com pelo menos x8) e espaço para duas placas grandes. A NVIDIA informa 450 W de potência gráfica total e 850 W de potência mínima do sistema para uma RTX 4090 ([nvidia.com](https://www.nvidia.com/pt-br/geforce/graphics-cards/40-series/rtx-4090/), lido em 23 de dezembro de 2026); guias de duas 4090 lidos no mesmo dia sugerem fontes de cerca de 1.000 a 1.600 W ([dev.to](https://dev.to/thurmon_demich/best-gpu-for-llama-70b-in-2026-48gb-vram-required-3jal), [InsiderLLM](https://insiderllm.com/guides/running-70b-models-locally-vram-guide/), [tilnote](https://tilnote.io/pages/69fac79761d4abc7e5be03f8)). No software, o llama.cpp divide as camadas entre as GPUs por padrão (`--split-mode layer`), e `--tensor-split` só define quanto do modelo cada GPU guarda; o modo tensor-parallel de verdade (`--split-mode tensor`) é marcado como experimental na documentação multi-GPU do llama.cpp (lido em 23 de dezembro de 2026). O vLLM oferece paralelismo de tensor com `--tensor-parallel-size 2` ([documentação do vLLM](https://docs.vllm.ai/en/stable/serving/parallelism_scaling.html), lida em 23 de dezembro de 2026).',
          'Se uma segunda RTX 4090 não estiver no orçamento, a alternativa de GPU única é um arquivo de 2 bits. No Llama 3.3 70B, o IQ2_XS tem cerca de 21,1 GB e deixa pouco espaço para contexto, enquanto o arquivo Q2_K tem 26,4 GB e não cabe em 24 GB (tamanhos GGUF do bartowski, lido em 23 de dezembro de 2026). A qualidade da saída cai claramente em relação ao Q4. O offload de CPU/RAM (dividindo camadas entre GPU e RAM do sistema) é a outra opção de GPU única; funciona, mas a taxa de transferência cai bruscamente, para tokens por segundo de um dígito (a [InsiderLLM](https://insiderllm.com/guides/running-70b-models-locally-vram-guide/) relata 1 a 5 tokens por segundo).',
          'O contexto também precisa de VRAM. A partir da configuração do Llama 3.3 70B ([config.json, espelho da Unsloth](https://huggingface.co/unsloth/Llama-3.3-70B-Instruct/blob/main/config.json); 80 camadas, 8 cabeças KV, dimensão de cabeça 128), a PromptQuorum calcula cerca de 0,33 MB por token para um cache KV em FP16, ou seja, cerca de 2,6 GB para 8.000 tokens. Os cerca de 5,5 GB que sobram em duas RTX 4090 depois do modelo de 42,5 GB cobrem, portanto, no máximo uns 16.000 tokens, antes da sobrecarga de execução.',
          'Preços: [o rastreador da InsiderLLM](https://insiderllm.com/guides/nvidia-gpu-prices-rising/) (página atualizada em 27 de novembro de 2026, lida em 23 de dezembro de 2026) lista RTX 4090 usadas vendidas no eBay EUA a 2.575 a 3.010 dólares por placa (outubro de 2026), cerca de 5.150 a 6.020 dólares por duas; a [aliteq.com](https://aliteq.com/rtx-4090-price) (publicada em 23 de dezembro de 2026) informa um preço médio de 3.387 dólares em anúncios de usadas de 18 de dezembro de 2026, cerca de 6.770 dólares por duas. Duas RTX 3090 usadas, o caminho mais barato até 48 GB, custam 1.500 a 1.725 dólares cada nos dados da InsiderLLM de novembro de 2026, cerca de 3.000 a 3.450 dólares por duas. Esses números vêm de rastreadores de terceiros e não foram medidos pela PromptQuorum. Preços em dólares americanos (US$). Os preços no Brasil podem variar.',
        ],
        callouts: [
          { type: 'note', text: 'O dimensionamento da fonte e os limites de potência dependem do sistema como um todo. Consulte as especificações dos fabricantes da placa e da fonte; esta página não é aconselhamento elétrico.' },
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=RTX%204090%2024GB',
            productName: 'NVIDIA RTX 4090 24GB',
            productCategory: 'gpu',
            priceRange: '2575-3010',
            label: 'Busque a RTX 4090 na Amazon',
          },
          {
            url: 'https://www.amazon.com/s?k=ATX%203.0%20power%20supply',
            productName: 'ATX 3.0 power supply',
            productCategory: 'psu',
            label: 'Confira os preços de fontes ATX 3.0 na Amazon',
          },
        ],
      },
      bestModels: {
        id: 'best-model',
        title: 'Modelo recomendado para uma única RTX 4090',
        content: [
          '<strong>Uma boa escolha para uma única RTX 4090 é um modelo atual da classe 27B–35B em Q4, e não um modelo 70B espremido a 2 bits.</strong> Um modelo 27B–32B em Q4 cabe em 24 GB sem a perda de qualidade da quantização de 2 bits, que pode afetar mais o código e a matemática; os resultados variam. As escolhas seguem [Melhores LLMs locais 2026](/pt/local-llms/best-local-llms-2026).',
        ],
        items: [
          'Qwen3.8-27B (`ollama pull qwen3.8:27b`) — listado como melhor modelo geral em [Melhores LLMs locais 2026](/pt/local-llms/best-local-llms-2026); download de 18 a 19 GB no Ollama (lido em 23 de dezembro de 2026). A [Atomic Chat](https://atomic.chat/blog/guides/best-local-llms-for-rtx-4090) mediu 48,5 tokens/s de geração (prompt de 4K tokens) e 18.222 MiB de VRAM com 32K de contexto em uma RTX 4090 de mesa com um GGUF AD-Q4_K_M (llama.cpp b10988, 21 de setembro de 2026; medição do fabricante, a Atomic Chat também faz um aplicativo), então contextos longos ficam apertados em 24 GB',
          'Gemma 4 26B-A4B — mistura de especialistas, cerca de 17 GB em Q4_K_M (GGUF da Unsloth: 16,95 GB no Hugging Face, lido em 23 de dezembro de 2026); a [Atomic Chat](https://atomic.chat/blog/guides/best-local-llms-for-rtx-4090) mediu 194,1 tokens/s de geração (prompt de 4K tokens) na mesma RTX 4090 com um GGUF Q4_K_M, e ele deixa mais espaço para contexto do que o Qwen3.8-27B (17.572 MiB contra 18.222 MiB com 32K de contexto)',
          'Gemma 4 31B — 19 a 20 GB no Ollama (lido em 23 de dezembro de 2026); a [Atomic Chat](https://atomic.chat/blog/guides/best-local-llms-for-rtx-4090) mediu 48,7 tokens/s de geração (prompt de 4K tokens) e 20.380 MiB com 32K de contexto e um arquivo IQ4_XS, então a folga de contexto é menor',
          'Qwen3.6-35B-A3B — alternativa de mistura de especialistas com cerca de 3B de parâmetros ativos por token; a versão do Ollama tem 23 GB (biblioteca do Ollama, lida em 23 de dezembro de 2026), então sobra pouco espaço para contexto em 24 GB',
          'Qwen4-35B-A3B — 37 GB no Ollama (lido em 23 de dezembro de 2026): não cabe em uma RTX 4090 e exige offload ou duas placas',
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'RTX 4090 Dupla vs RTX 4090 Única + Quantização',
        content: [
          'Duas RTX 4090 oferecem qualidade Q4 a um custo real (uma segunda placa mais uma fonte e um gabinete mais robustos). Uma única RTX 4090 com um arquivo de 2 bits mantém a montagem em uma placa só, mas pode perder qualidade de saída em tarefas que exigem precisão, como geração de código ou matemática.',
          'Um caminho intermediário: rode um modelo de 32B em vez de 70B em uma única RTX 4090 em Q4 (cabe em 24 GB) — em algumas tarefas, um modelo de 32B bem escolhido pode chegar perto de um 70B com qualidade degradada; teste seus próprios prompts.',
          'Para programação em particular, um modelo atual de 27B–32B em Q4 é a escolha prática em uma RTX 4090: cabe inteiro na GPU, enquanto um 70B só cabe como arquivo de 2 bits, onde código e matemática podem se degradar mais. Duas RTX 4090 com um 70B em Q4 dão mais capacidade, mas em algumas tarefas de código a diferença para um modelo atual de 27B pode ser pequena; os resultados variam, então teste seus próprios prompts antes de comprar uma segunda placa.',
          'Se uma segunda RTX 4090 não cabe no orçamento, você pode <a href="/pt/power-local-llm/best-cloud-gpu-providers" class="text-primary hover:underline">alugar uma GPU para modelos 70B</a> em vez disso; a <a href="/pt/power-local-llm/runpod-review" class="text-primary hover:underline">análise de Runpod</a> detalha um provedor.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas Frequentes',
        faqs: [
          {
            q: 'O NVLink consegue combinar a VRAM de duas RTX 4090?',
            a: 'Não. A NVIDIA lista o NVLink como não compatível com a RTX 4090 ([nvidia.com](https://www.nvidia.com/pt-br/geforce/graphics-cards/40-series/rtx-4090/), lido em 23 de dezembro de 2026). O agrupamento de VRAM multi-GPU para inferência de LLM funciona por divisão em software em ferramentas como llama.cpp (divisão por camadas) e vLLM (tensor-parallel), não por uma ponte de hardware, e trafega via PCIe.',
          },
          {
            q: 'Um modelo de 70B roda em uma RTX 4090 com 2 bits?',
            a: 'Só cabem os menores arquivos. No Llama 3.3 70B, o IQ2_XS tem cerca de 21,1 GB e cabe com pouca folga para contexto, o IQ2_M tem 24,1 GB e não cabe, e o Q2_K tem 26,4 GB e não cabe (tamanhos GGUF do bartowski, lido em 23 de dezembro de 2026). Conversas casuais podem funcionar, mas tarefas de precisão como matemática, código e raciocínio em múltiplas etapas podem se degradar mais; para elas, um modelo de 32B em Q4 em uma única placa pode se sair melhor, então teste seus próprios prompts.',
          },
          {
            q: 'Que placa-mãe eu preciso para duas RTX 4090?',
            a: 'Uma placa com dois slots PCIe x16, idealmente ambos ligados com pelo menos x8 vias elétricas (verifique o manual — muitas placas de consumo reduzem o segundo slot para x4). Uma placa classe workstation ou HEDT evita esse gargalo completamente.',
          },
          {
            q: 'A inferência com duas GPUs dobra os tokens por segundo?',
            a: 'Não. Dividir um modelo entre GPUs permite que ele caiba, mas adiciona sobrecarga de comunicação, e a divisão por camadas padrão do llama.cpp passa o trabalho de uma GPU para a seguinte em vez de usar as duas ao mesmo tempo. Guias concorrentes lidos em 23 de dezembro de 2026 dão estimativas de planejamento de cerca de 12 a 30 tokens por segundo para um 70B em Q4_K_M em duas RTX 4090 ([dev.to](https://dev.to/thurmon_demich/best-gpu-for-llama-70b-in-2026-48gb-vram-required-3jal) 12 a 18, [InsiderLLM](https://insiderllm.com/guides/running-70b-models-locally-vram-guide/) 20 a 25, [willitrunai](https://willitrunai.com/blog/2x-rtx-4090-llm-guide) 25 a 30); são estimativas, não medições da PromptQuorum.',
          },
          {
            q: 'Qual é o melhor modelo para uma única RTX 4090?',
            a: 'Um modelo da classe 27B–35B em Q4. O Qwen3.8-27B é listado como melhor modelo geral (18 a 19 GB no Ollama; a [Atomic Chat](https://atomic.chat/blog/guides/best-local-llms-for-rtx-4090) mediu 18.222 MiB com 32K de contexto com um GGUF AD-Q4_K_M, então contextos longos ficam apertados em 24 GB; medição do fabricante, a Atomic Chat também faz um aplicativo) e o Gemma 4 26B-A4B (cerca de 17 GB em Q4_K_M) deixa mais espaço para o contexto. Ambos evitam a perda de qualidade de um 70B espremido a 2 bits.',
          },
          {
            q: 'Um modelo de 32B basta para programar, comparado a um de 70B?',
            a: 'Sim para muitas tarefas de código, mas os resultados variam: um modelo atual de 27B–32B em Q4 cabe inteiro na GPU, enquanto um 70B só cabe como arquivo de 2 bits, onde a qualidade do código pode sofrer mais. Um 70B em Q4 em duas RTX 4090 oferece mais capacidade, mas em algumas tarefas a diferença pode ser pequena; teste seus próprios prompts antes de comprar uma segunda placa.',
          },
          {
            q: 'Um modelo 70B cabe em uma RTX 5090 (32 GB)?',
            a: 'Não em Q4. Um modelo 70B precisa de cerca de 43 GB em Q4 (Llama 3.3 70B Q4_K_M: 42,5 GB), acima dos 32 GB da RTX 5090; uma única 5090 ainda exige quantização mais baixa ou offload para CPU em 70B.',
          },
          {
            q: 'Que fonte de alimentação duas RTX 4090 exigem?',
            a: 'A NVIDIA informa 450 W de potência gráfica total e 850 W de potência mínima do sistema para uma RTX 4090, e observa que pode ser necessária uma potência maior conforme o sistema ([nvidia.com](https://www.nvidia.com/pt-br/geforce/graphics-cards/40-series/rtx-4090/), lido em 23 de dezembro de 2026). Para duas placas, guias lidos no mesmo dia sugerem cerca de 1.000 a 1.600 W ([dev.to](https://dev.to/thurmon_demich/best-gpu-for-llama-70b-in-2026-48gb-vram-required-3jal), [InsiderLLM](https://insiderllm.com/guides/running-70b-models-locally-vram-guide/), [tilnote](https://tilnote.io/pages/69fac79761d4abc7e5be03f8)). O [tilnote](https://tilnote.io/pages/69fac79761d4abc7e5be03f8) também sugere limitar cada placa a cerca de 350 a 380 W, o que reduz o consumo de pico. O dimensionamento da fonte e os limites de potência dependem do sistema como um todo. Consulte as especificações dos fabricantes da placa e da fonte; esta página não é aconselhamento elétrico.',
          },
          {
            q: 'Quanto contexto cabe com um modelo de 70B em duas RTX 4090?',
            a: 'Depois do arquivo Q4_K_M de 42,5 GB, sobram cerca de 5,5 GB de VRAM dos 48 GB. A partir da configuração do Llama 3.3 70B (80 camadas, 8 cabeças KV, dimensão de cabeça 128), a PromptQuorum calcula cerca de 0,33 MB por token para um cache KV em FP16: 8.000 tokens ocupam cerca de 2,6 GB, e o restante permite no máximo uns 16.000 tokens antes da sobrecarga de execução. Um contexto menor ou um cache KV quantizado amplia essa folga.',
          },
          {
            q: 'Quanto custam duas RTX 4090 em comparação com duas RTX 3090?',
            a: '[O rastreador da InsiderLLM](https://insiderllm.com/guides/nvidia-gpu-prices-rising/) (página atualizada em 27 de novembro de 2026) lista RTX 4090 usadas vendidas no eBay EUA a 2.575 a 3.010 dólares por placa em outubro de 2026, cerca de 5.150 a 6.020 dólares por duas; a [aliteq.com](https://aliteq.com/rtx-4090-price) indica a média de anúncios de usadas em 3.387 dólares em 18 de dezembro de 2026, cerca de 6.770 dólares por duas. Duas RTX 3090 usadas a 1.500 a 1.725 dólares cada (InsiderLLM, novembro de 2026) custam cerca de 3.000 a 3.450 dólares e também dão 48 GB. São números de terceiros lidos em 23 de dezembro de 2026, não medições da PromptQuorum. Preços em dólares americanos (US$). Os preços no Brasil podem variar.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Leitura Relacionada',
        items: [
          '[Quanta VRAM Você Precisa para um Modelo de 70B?](/pt/prompt-bites/vram-for-70b-model) — a matemática de VRAM por trás disso',
          '[Melhor GPU Abaixo de US$ 1.000 para Inferência de LLM Local](/pt/prompt-bites/best-gpu-under-1000-local-llm) — a faixa de uma única 4090',
          '[Guia de Compra de GPU para LLMs Locais 2026](/pt/power-local-llm/best-gpu-buying-guide-local-llm-2026) — comparação completa por faixa de orçamento',
          '[alugar uma GPU para modelos 70B](/pt/power-local-llm/best-cloud-gpu-providers) — [análise de Runpod](/pt/power-local-llm/runpod-review)',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/best-rtx-4090-setup-70b-models-overview-hero-zh.webp',
    title: '运行 70B 模型的最佳 RTX 4090 配置是什么？',
    seoTitle: 'RTX 4090：最佳模型与70B配置指南2026',
    metaDescription: '单张 RTX 4090（24GB）装不下 Q4 的 70B 模型（约 43GB）。单卡 4090 的有力模型是 Qwen3.8-27B 或 Gemma 4 26B-A4B；要跑 70B 需两张 4090。',
    publishDate: '2026-07-14',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    current_models_mentioned: ['Qwen3.8-27B', 'Gemma 4 26B-A4B', 'Gemma 4 31B', 'Qwen3.6-35B-A3B', 'Qwen4-35B-A3B', 'Llama 3.3 70B'],
    current_hardware_mentioned: ['RTX 4090 24 GB', 'dual RTX 4090', 'RTX 3090 24 GB', 'RTX 5090 32 GB'],
    educationalLevel: 'Advanced',
    audience: '计划围绕 RTX 4090 打造可运行 70B 模型的本地 LLM 配置的爱好者',
    affiliateDisclosure: true,
    parentArticle: '/power-local-llm/best-gpu-buying-guide-local-llm-2026',
    siblingBites: ['best-gpu-under-1000-local-llm', 'vram-for-70b-model'],
    is_living_page: false,
    leadAnswerBlock: '<strong>单张 RTX 4090（24 GB）装不下 Q4_K_M 的 70B 模型：Llama 3.3 70B 的文件为 42.5 GB。</strong>现实可行的配置有：两张 RTX 4090（合计 48 GB）、单张 4090 搭配 IQ2_XS 等 2 比特文件（约 21 GB，质量下降），或单张 4090 搭配 CPU/内存卸载（更慢）。',
    toc: [
      { label: '推荐配置：两张 RTX 4090（合计 48 GB）', anchor: '#best-pick' },
      { label: '双 RTX 4090 对比 单张 RTX 4090 + 量化', anchor: '#comparison' },
      { label: '单张 RTX 4090 的推荐模型', anchor: '#best-model' },
      { label: '常见问题', anchor: '#faq' },
      { label: '相关阅读', anchor: '#related' },
    ],
    quickAnswerTop: {
      zh: {
        question: '用 RTX 4090 运行 70B 模型需要什么样的 GPU 配置？',
        answer: '单张 RTX 4090 装不下 Q4_K_M 的 70B 模型：Llama 3.3 70B 的文件为 42.5 GB，而显卡只有 24 GB。两张 RTX 4090（合计 48 GB）、单张 4090 搭配 IQ2_XS 等 2 比特文件（约 21 GB），或 CPU 卸载，是三种现实可行的方案。',
        bullets: [
          '70B 模型在 Q4_K_M 下约需 43 GB（Llama 3.3 70B：42.5 GB 文件，Hugging Face 上 bartowski 的 GGUF，2026年12月23日读取），远超单张 RTX 4090 的 24 GB。',
          '两张 RTX 4090（合计 48 GB）配合 llama.cpp（默认按层拆分）或 vLLM（张量并行），是获得 Q4_K_M 质量的一条直接路径。',
          '单张 RTX 4090 只能以 IQ2_XS 等 2 比特文件（约 21 GB）装下 70B；Q2_K 文件（26.4 GB）装不下，且质量相比 Q4 明显下降。',
          '单张 RTX 4090 请运行 Q4 的 Qwen3.8-27B 或 Gemma 4 26B-A4B，而不是压到 2 比特的 70B 模型。',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '70B 模型在 Q4 下约需 43 GB（Llama 3.3 70B Q4_K_M：42.5 GB）——单张 RTX 4090 的 24 GB 不够',
          'Q4_K_M 质量的有力方案：两张 RTX 4090（合计 48 GB），配合 llama.cpp（按层拆分）或 vLLM（张量并行）',
          '单卡 4090 的折衷方案：只有 IQ2_XS 等 2 比特文件（约 21 GB）装得下；Q2_K（26.4 GB）装不下，且质量明显下降',
          'CPU/内存卸载（llama.cpp 的 `--n-gpu-layers`）在单张 4090 上可行，但吞吐量会大幅下降',
          '单张 RTX 4090 的不错选择：Q4 的 27B–35B 级模型（Qwen3.8-27B、Gemma 4 26B-A4B），而不是压到 2 比特的 70B',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: '推荐配置：两张 RTX 4090（合计 48 GB）',
        content: [
          '<strong>以 Q4_K_M 质量运行 70B 模型的有力 RTX 4090 配置是两张 RTX 4090 合计提供 48 GB 显存，并通过 llama.cpp 或 vLLM 运行。</strong>Llama 3.3 70B 的 Q4_K_M 在 Hugging Face 上 bartowski 的 GGUF 发布中是 42.52 GB 的文件（2026年12月23日读取）；48 GB 可以容纳，并留出约 5.5 GB 给上下文和运行时开销。',
          '这需要一块具备两个 PCIe x16 插槽的主板和机箱（理想情况下两个插槽都至少是 x8），并有足够空间容纳两张大型显卡。NVIDIA 给出单张 RTX 4090 的总显卡功耗为 450 W，系统最低功率为 850 W（[nvidia.com](https://www.nvidia.com/zh-cn/geforce/graphics-cards/40-series/rtx-4090/)，2026年12月23日读取）；同日读取的双 4090 指南建议使用大约 1,000 至 1,600 W 的电源（[dev.to](https://dev.to/thurmon_demich/best-gpu-for-llama-70b-in-2026-48gb-vram-required-3jal)、[InsiderLLM](https://insiderllm.com/guides/running-70b-models-locally-vram-guide/)、[tilnote](https://tilnote.io/pages/69fac79761d4abc7e5be03f8)）。软件方面，llama.cpp 默认按层把模型分到各 GPU（`--split-mode layer`），`--tensor-split` 只设置每张 GPU 承载模型的比例；它真正的张量并行模式（`--split-mode tensor`）在 llama.cpp 多 GPU 文档中标为实验性（2026年12月23日读取）。vLLM 通过 `--tensor-parallel-size 2` 提供张量并行（[vLLM 文档](https://docs.vllm.ai/en/stable/serving/parallelism_scaling.html)，2026年12月23日读取）。',
          '如果预算不够买第二张 RTX 4090，单 GPU 的备选方案是 2 比特文件。以 Llama 3.3 70B 为例，IQ2_XS 约 21.1 GB，给上下文留下的空间很小，而 Q2_K 文件为 26.4 GB，装不进 24 GB（bartowski GGUF 文件大小，2026年12月23日读取）。输出质量相比 Q4 明显下降。CPU/内存卸载（将部分层分配到 GPU 和系统内存之间）是另一个单 GPU 选项；可行，但吞吐量会急剧下降，只有个位数的每秒 token 数（[InsiderLLM](https://insiderllm.com/guides/running-70b-models-locally-vram-guide/) 报告为每秒 1-5 个 token）。',
          '上下文同样需要显存。根据 Llama 3.3 70B 的配置（[config.json，Unsloth 镜像](https://huggingface.co/unsloth/Llama-3.3-70B-Instruct/blob/main/config.json)；80 层、8 个 KV 头、头维度 128），PromptQuorum 计算出 FP16 KV 缓存约为每个 token 0.33 MB，即 8,000 个 token 约 2.6 GB。因此，两张 RTX 4090 在装入 42.5 GB 模型后剩余的约 5.5 GB，在计入运行时开销之前，最多只够约 16,000 个 token。',
          '价格：[InsiderLLM 的价格追踪](https://insiderllm.com/guides/nvidia-gpu-prices-rising/)（页面更新于 2026年11月27日，2026年12月23日读取）列出在 eBay 美国售出的二手 RTX 4090 为每张 $2,575-3,010（2026年10月），两张约 $5,150-6,020；[aliteq.com](https://aliteq.com/rtx-4090-price)（2026年12月23日发布）给出 2026年12月18日二手在售价格的平均值为 $3,387，两张约 $6,770。两张二手 RTX 3090 是通往 48 GB 的更便宜路线，在 InsiderLLM 2026年11月的数据中每张 $1,500-1,725，两张约 $3,000-3,450。这些数字来自第三方追踪，PromptQuorum 并未实测；各国价格可能不同。',
        ],
        callouts: [
          { type: 'note', text: '电源功率选择和功耗限制取决于整个系统。请查阅显卡和电源制造商的规格；本页不构成电气方面的建议。' },
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=RTX%204090%2024GB',
            productName: 'NVIDIA RTX 4090 24GB',
            productCategory: 'gpu',
            priceRange: '2575-3010',
            label: '在 Amazon 搜索 RTX 4090',
          },
          {
            url: 'https://www.amazon.com/s?k=ATX%203.0%20power%20supply',
            productName: 'ATX 3.0 电源',
            productCategory: 'psu',
            label: '在 Amazon 查看 ATX 3.0 电源价格',
          },
        ],
      },
      bestModels: {
        id: 'best-model',
        title: '单张 RTX 4090 的推荐模型',
        content: [
          '<strong>单张 RTX 4090 的不错选择是 Q4 的新一代 27B–35B 级模型，而不是压到 2 比特的 70B 模型。</strong>Q4 的 27B–32B 模型可放进 24 GB，且避免了 2 比特量化带来的质量下降（可能对代码和数学任务影响更大）；结果因情况而异。推荐依据[2026 年最佳本地 LLM](/zh/local-llms/best-local-llms-2026)。',
        ],
        items: [
          'Qwen3.8-27B（`ollama pull qwen3.8:27b`）— 在[2026 年最佳本地 LLM](/zh/local-llms/best-local-llms-2026)中列为综合最佳；Ollama 下载 18-19 GB（2026年12月23日读取）。[Atomic Chat](https://atomic.chat/blog/guides/best-local-llms-for-rtx-4090) 在台式 RTX 4090 上使用 AD-Q4_K_M GGUF 实测生成速度 48.5 tokens/s（4K token 提示），32K 上下文占用 18,222 MiB 显存（llama.cpp b10988，2026年9月21日；厂商自测，Atomic Chat 也提供应用），因此长上下文时 24 GB 会比较紧张',
          'Gemma 4 26B-A4B — 混合专家（MoE）模型，Q4_K_M 约 17 GB（Unsloth GGUF：Hugging Face 上 16.95 GB，2026年12月23日读取）；[Atomic Chat](https://atomic.chat/blog/guides/best-local-llms-for-rtx-4090) 在同一张 RTX 4090 上使用 Q4_K_M GGUF 实测生成速度 194.1 tokens/s（4K token 提示），上下文余量比 Qwen3.8-27B 更大（32K 上下文占用 17,572 MiB 对 18,222 MiB）',
          'Gemma 4 31B — Ollama 上 19-20 GB（2026年12月23日读取）；[Atomic Chat](https://atomic.chat/blog/guides/best-local-llms-for-rtx-4090) 使用 IQ4_XS 文件实测生成速度 48.7 tokens/s（4K token 提示），32K 上下文占用 20,380 MiB，因此上下文余量更小',
          'Qwen3.6-35B-A3B — 混合专家替代方案，每个 token 约 3B 激活参数；Ollama 版本为 23 GB（Ollama 库，2026年12月23日读取），在 24 GB 上留给上下文的空间很少',
          'Qwen4-35B-A3B — Ollama 上 37 GB（2026年12月23日读取），装不进单张 RTX 4090，需要卸载或两张显卡',
        ],
      },
      comparison: {
        id: 'comparison',
        title: '双 RTX 4090 对比 单张 RTX 4090 + 量化',
        content: [
          '双 RTX 4090 能以 Q4 质量运行，但需要真实成本（第二张显卡加上更强的电源和机箱）。单张 RTX 4090 搭配 2 比特文件将配置控制在一张卡内，但在需要精度的任务（如代码生成或数学）上输出质量可能下降。',
          '折衷方案：在单张 RTX 4090 上以 Q4 运行 32B 模型而非 70B（可放进 24 GB）——在某些任务中，精心挑选的 32B 模型可能接近质量下降的 70B；请用自己的提示词测试。',
          '就编程而言，Q4 的新一代 27B–32B 模型是单张 RTX 4090 的务实选择：它能完整放进 GPU，而 70B 只能以 2 比特文件放入，代码和数学质量可能下降更明显。两张 RTX 4090 运行 Q4 的 70B 容量更大，但在某些编程任务中，它与新一代 27B 模型的差距可能不大；结果因情况而异，购买第二张显卡前，请先用自己的提示词测试。',
          '如果预算不够购买第二块RTX 4090，也可以改为<a href="/zh/power-local-llm/best-cloud-gpu-providers" class="text-primary hover:underline">为70B模型租用GPU</a>；<a href="/zh/power-local-llm/runpod-review" class="text-primary hover:underline">Runpod评测</a>详细介绍了一家服务商。',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'NVLink 能合并两张 RTX 4090 的显存吗？',
            a: '不能。NVIDIA 将 RTX 4090 列为不支持 NVLink（[nvidia.com](https://www.nvidia.com/zh-cn/geforce/graphics-cards/40-series/rtx-4090/)，2026年12月23日读取）。LLM 推理的多 GPU 显存汇聚依靠 llama.cpp（按层拆分）、vLLM（张量并行）等工具的软件级拆分，而非硬件桥接，数据经由 PCIe 传输。',
          },
          {
            q: '单张 RTX 4090 能以 2 比特运行 70B 模型吗？',
            a: '只有最小的文件装得下。以 Llama 3.3 70B 为例，IQ2_XS 约 21.1 GB，装得下但上下文空间很小；IQ2_M 为 24.1 GB，装不下；Q2_K 为 26.4 GB，也装不下（bartowski GGUF 文件大小，2026年12月23日读取）。休闲聊天可以使用，但在数学、代码和多步推理等需要精度的任务上，退化可能更明显；对这些任务而言，单卡 Q4 的 32B 模型可能表现更好，请用自己的提示词测试。',
          },
          {
            q: '两张 RTX 4090 需要什么样的主板？',
            a: '需要具备两个 PCIe x16 插槽的主板，理想情况下两个插槽至少都有 x8 电气通道（查看说明书——许多消费级主板会把第二个插槽降到 x4）。工作站或 HEDT 级主板可以完全避免这一瓶颈。',
          },
          {
            q: '双 GPU 推理会让每秒 token 数翻倍吗？',
            a: '不会。把模型拆分到多张 GPU 能让它装得下，但会增加通信开销，而且 llama.cpp 默认的按层拆分是把工作从一张 GPU 传给下一张，而不是两张同时运行。2026年12月23日读取的同类指南给出的规划估算是：两张 RTX 4090 运行 70B Q4_K_M 约 12-30 tokens/s（[dev.to](https://dev.to/thurmon_demich/best-gpu-for-llama-70b-in-2026-48gb-vram-required-3jal) 12-18，[InsiderLLM](https://insiderllm.com/guides/running-70b-models-locally-vram-guide/) 20-25，[willitrunai](https://willitrunai.com/blog/2x-rtx-4090-llm-guide) 25-30）；这些是估算，不是 PromptQuorum 的实测。价格以美元计；各国价格可能不同。',
          },
          {
            q: '单张 RTX 4090 的推荐模型是什么？',
            a: 'Q4 的 27B–35B 级模型。Qwen3.8-27B 被列为综合最佳（Ollama 上 18-19 GB；[Atomic Chat](https://atomic.chat/blog/guides/best-local-llms-for-rtx-4090) 使用 AD-Q4_K_M GGUF 实测 32K 上下文占用 18,222 MiB，因此长上下文时 24 GB 较紧张；厂商自测，Atomic Chat 也提供应用），Gemma 4 26B-A4B（Q4_K_M 约 17 GB）为上下文留出更多空间。两者都避免了压到 2 比特的 70B 模型带来的质量损失。',
          },
          {
            q: '编程方面，32B 模型比得上 70B 模型吗？',
            a: '在许多编程任务中可以，但结果因情况而异：Q4 的新一代 27B–32B 模型能完整放进 GPU，而 70B 只能以 2 比特文件放入，代码质量可能受损更大。两张 RTX 4090 运行 Q4 的 70B 容量更大，但在某些任务中差距可能不大——购买第二张显卡前请先用自己的提示词测试。',
          },
          {
            q: '70B 模型能放进 RTX 5090（32GB）吗？',
            a: 'Q4 放不下。70B 模型在 Q4 约需 43 GB（Llama 3.3 70B Q4_K_M：42.5 GB），超过 RTX 5090 的 32 GB；单张 5090 跑 70B 仍需更低比特的量化或 CPU 卸载。',
          },
          {
            q: '两张 RTX 4090 需要多大功率的电源？',
            a: 'NVIDIA 给出单张 RTX 4090 的总显卡功耗为 450 W，系统最低功率为 850 W，并说明视系统配置可能需要更高功率（[nvidia.com](https://www.nvidia.com/zh-cn/geforce/graphics-cards/40-series/rtx-4090/)，2026年12月23日读取）。对于两张显卡，同日读取的指南建议约 1,000-1,600 W（[dev.to](https://dev.to/thurmon_demich/best-gpu-for-llama-70b-in-2026-48gb-vram-required-3jal)、[InsiderLLM](https://insiderllm.com/guides/running-70b-models-locally-vram-guide/)、[tilnote](https://tilnote.io/pages/69fac79761d4abc7e5be03f8)）。[tilnote](https://tilnote.io/pages/69fac79761d4abc7e5be03f8) 还建议把每张显卡限制在约 350-380 W，以降低峰值功耗。电源功率选择和功耗限制取决于整个系统。请查阅显卡和电源制造商的规格；本页不构成电气方面的建议。',
          },
          {
            q: '两张 RTX 4090 运行 70B 模型时能放下多长的上下文？',
            a: '在 48 GB 中装入 42.5 GB 的 Q4_K_M 文件后，还剩约 5.5 GB 显存。根据 Llama 3.3 70B 的配置（80 层、8 个 KV 头、头维度 128），PromptQuorum 计算出 FP16 KV 缓存约为每个 token 0.33 MB，因此 8,000 个 token 约占 2.6 GB，在计入运行时开销之前，剩余空间最多只够约 16,000 个 token。缩短上下文或使用量化 KV 缓存可以延长这一上限。',
          },
          {
            q: '两张 RTX 4090 与两张 RTX 3090 的价格相比如何？',
            a: '[InsiderLLM 的价格追踪](https://insiderllm.com/guides/nvidia-gpu-prices-rising/)（页面更新于 2026年11月27日）列出在 eBay 美国售出的二手 RTX 4090 为 2026年10月每张 $2,575-3,010，两张约 $5,150-6,020；[aliteq.com](https://aliteq.com/rtx-4090-price) 给出 2026年12月18日二手在售价格的平均值为 $3,387，两张约 $6,770。两张二手 RTX 3090 每张 $1,500-1,725（InsiderLLM，2026年11月），合计约 $3,000-3,450，同样提供 48 GB。这些是 2026年12月23日读取的第三方数字，不是 PromptQuorum 的实测。价格以美元计；各国价格可能不同。',
          },
        ],
      },
      related: {
        id: 'related',
        title: '相关阅读',
        items: [
          '[70B 模型需要多少显存？](/zh/prompt-bites/vram-for-70b-model) — 底层显存计算方法',
          '[1000 美元以下本地 LLM 推理最佳 GPU](/zh/prompt-bites/best-gpu-under-1000-local-llm) — 单卡 4090 档位',
          '[2026 年本地 LLM GPU 购买指南](/zh/power-local-llm/best-gpu-buying-guide-local-llm-2026) — 完整预算档位对比',
          '[为70B模型租用GPU](/zh/power-local-llm/best-cloud-gpu-providers) — [Runpod评测](/zh/power-local-llm/runpod-review)',
        ],
      },
    },
  },
}
