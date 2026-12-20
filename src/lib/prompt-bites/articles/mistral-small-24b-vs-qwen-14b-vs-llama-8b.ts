import type { Language } from '@/lib/blog/blogContent'
import type { PromptBiteArticle } from '../types'

export const article: Partial<Record<Language, PromptBiteArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'Model Comparisons',
    heroImage: '/images/mistral-small-24b-vs-qwen-14b-vs-llama-8b-overview-hero-en.webp',
    title: 'Mistral Small 24B vs Qwen3 14B vs Llama 3.1 8B: Which to Run Locally?',
    dateModified: '2026-12-20',
    seoTitle: 'Mistral 24B vs Qwen 14B vs Llama 8B: 2026 Benchmarks',
    metaDescription: 'Benchmarks, tool calling and reasoning compared: Llama 3.1 8B (4.9 GB), Qwen3 14B (9.3 GB), Mistral Small 24B (14 GB). Pick by your GPU\'s VRAM.',
    leadAnswerBlock: 'On 12 GB of VRAM run Qwen3 14B; on 6–8 GB, Llama 3.1 8B; on 16 GB or more, Mistral Small 24B is the larger-model option.',
    publishDate: '2026-05-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-20',
    current_models_mentioned: [
      'Mistral Small 3 24B',
      'Mistral Small 3.2 24B',
      'Mistral Small 4',
      'Qwen3 14B',
      'Llama 3.1 8B',
      'Ministral 3 14B',
      'Qwen3.5 9B',
    ],
    current_hardware_mentioned: [
      'RTX 4090',
      'RTX 3060 12 GB',
      'RTX 4080 16 GB',
      'RTX 2060 6 GB',
    ],
    educationalLevel: 'Intermediate',
    parentArticle: '/local-llms/qwen-vs-llama-vs-mistral',
    siblingBites: [
      'qwen-14b-vs-llama-8b',
      'best-14b-models-coding',
    ],
    is_living_page: false,
    quickAnswerTop: {
      en: {
        question: 'Mistral Small 24B vs Qwen3 14B vs Llama 3.1 8B: which should I run locally?',
        answer: 'Pick by VRAM: Llama 3.1 8B (4.9 GB) for 6–8 GB cards, Qwen3 14B (9.3 GB) for 12 GB, Mistral Small 24B (14 GB) for 16 GB or more. Qwen3 14B and Mistral Small 3 are effectively tied on base-model MMLU (81.1 vs 80.7).',
        bullets: [
          'Llama 3.1 8B Q4_K_M: 4.9 GB, ~96 tok/s on RTX 4090 (Database Mart test), MMLU 66.7% — for 6–8 GB cards',
          'Qwen3 14B Q4_K_M: 9.3 GB, ~62 tok/s on RTX 4080 16 GB (Glukhov test), MMLU 81.1% — for 12 GB cards',
          'Mistral Small 3 24B Q4_K_M: 14 GB, MMLU 80.7% — for 16 GB cards and up, with limited context at 16 GB',
        ],
        updatedDate: '2026-12',
      },
      de: {
        question: 'Mistral Small 24B vs. Qwen3 14B vs. Llama 3.1 8B: Welches sollte ich lokal ausführen?',
        answer: 'Wählen Sie nach VRAM: Llama 3.1 8B (4,9 GB) für 6–8 GB, Qwen3 14B (9,3 GB) für 12 GB, Mistral Small 24B (14 GB) ab 16 GB. Qwen3 14B und Mistral Small 3 liegen beim MMLU der Basismodelle praktisch gleichauf (81,1 vs. 80,7).',
        bullets: [
          'Llama 3.1 8B Q4_K_M: 4,9 GB, ~96 tok/s auf RTX 4090 (Test von Database Mart), MMLU 66,7 % — für 6–8-GB-Karten',
          'Qwen3 14B Q4_K_M: 9,3 GB, ~62 tok/s auf RTX 4080 16 GB (Test von Glukhov), MMLU 81,1 % — für 12-GB-Karten',
          'Mistral Small 3 24B Q4_K_M: 14 GB, MMLU 80,7 % — ab 16 GB, bei 16 GB mit begrenztem Kontext',
        ],
        updatedDate: '2026-12',
      },
      fr: {
        question: 'Mistral Small 24B vs Qwen3 14B vs Llama 3.1 8B : lequel lancer en local ?',
        answer: 'Choisissez selon la VRAM : Llama 3.1 8B (4,9 Go) pour 6–8 Go, Qwen3 14B (9,3 Go) pour 12 Go, Mistral Small 24B (14 Go) à partir de 16 Go. Qwen3 14B et Mistral Small 3 sont à égalité au MMLU des modèles de base (81,1 contre 80,7).',
        bullets: [
          'Llama 3.1 8B Q4_K_M : 4,9 Go, ~96 tok/s sur RTX 4090 (test Database Mart), MMLU 66,7 % — pour cartes 6–8 Go',
          'Qwen3 14B Q4_K_M : 9,3 Go, ~62 tok/s sur RTX 4080 16 Go (test Glukhov), MMLU 81,1 % — pour cartes 12 Go',
          'Mistral Small 3 24B Q4_K_M : 14 Go, MMLU 80,7 % — à partir de 16 Go, avec un contexte limité à 16 Go',
        ],
        updatedDate: '2026-12',
      },
      ja: {
        question: 'Mistral Small 24B・Qwen3 14B・Llama 3.1 8B：ローカルでどれを動かすべきか？',
        answer: 'VRAMで選びます。6〜8 GBならLlama 3.1 8B（4.9 GB）、12 GBならQwen3 14B（9.3 GB）、16 GB以上ならMistral Small 24B（14 GB）です。ベースモデルのMMLUはQwen3 14BとMistral Small 3がほぼ同等です（81.1対80.7）。',
        bullets: [
          'Llama 3.1 8B Q4_K_M：4.9 GB、RTX 4090で約96 tok/s（Database Martの測定）、MMLU 66.7% — 6〜8 GBカード向け',
          'Qwen3 14B Q4_K_M：9.3 GB、RTX 4080 16 GBで約62 tok/s（Glukhov氏の測定）、MMLU 81.1% — 12 GBカード向け',
          'Mistral Small 3 24B Q4_K_M：14 GB、MMLU 80.7% — 16 GB以上向け。16 GBではコンテキストに制約があります',
        ],
        updatedDate: '2026-12',
      },
      zh: {
        question: 'Mistral Small 24B 对比 Qwen3 14B 对比 Llama 3.1 8B：本地运行选哪个？',
        answer: '按显存选择：6–8 GB 用 Llama 3.1 8B（4.9 GB），12 GB 用 Qwen3 14B（9.3 GB），16 GB 以上用 Mistral Small 24B（14 GB）。基础模型的 MMLU 上，Qwen3 14B 与 Mistral Small 3 基本持平（81.1 对 80.7）。',
        bullets: [
          'Llama 3.1 8B Q4_K_M：4.9 GB，RTX 4090 上约 96 tok/s（Database Mart 测试），MMLU 66.7%——适合 6–8 GB 显卡',
          'Qwen3 14B Q4_K_M：9.3 GB，RTX 4080 16 GB 上约 62 tok/s（Glukhov 测试），MMLU 81.1%——适合 12 GB 显卡',
          'Mistral Small 3 24B Q4_K_M：14 GB，MMLU 80.7%——需要 16 GB 以上，16 GB 时上下文受限',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Llama 3.1 8B at Q4_K_M is a 4.9 GB download and reached ~96 tok/s on an RTX 4090 in a Database Mart test — the only model in this group for 6 GB cards',
          'Qwen3 14B at Q4_K_M is 9.3 GB and scores 81.1% MMLU (base model) — the fit for 12 GB cards such as the RTX 3060 12 GB or RTX 4070',
          'Mistral Small 3 24B at Q4_K_M is 14 GB and reaches 80.7% MMLU (base model) — it needs 16 GB or more; Mistral Small 3.1 and 3.2 are 15 GB',
          'On 12 GB, run Qwen3 14B; for coding, a code-tuned 14B such as Qwen2.5-Coder 14B. With 16 GB+, Mistral Small 24B is the larger-model option. Below 10 GB: Llama 3.1 8B.',
          'All three models list tool calling on Ollama. Qwen3 14B adds a switchable thinking mode, Mistral Small 3.2 revised its function-calling template, and Llama 3.1 8B is the lightest option for simple single-tool calls.',
        ],
      },
      body1: {
        title: 'VRAM Requirements: Which Card Runs Which Model',
        content: [
          'The choice between these three models is primarily a VRAM decision. At Q4_K_M, the Ollama downloads are 4.9 GB for Llama 3.1 8B, 9.3 GB for Qwen3 14B and 14 GB for Mistral Small 3 24B (the mistral-small:24b tag; 3.1 and 3.2 are 15 GB). Context memory comes on top, so the tiers are 6–8 GB cards (Llama 3.1 8B), 10–12 GB cards (Qwen3 14B) and 16 GB or more (Mistral Small).',
          'Published speeds are not like-for-like. Database Mart measured 95.51 tok/s for llama3.1:8b on an RTX 4090. Rost Glukhov measured 61.85 tok/s for qwen3:14b and 18.51 tok/s for mistral-small3.2:24b on an RTX 4080 16 GB with 19,000 tokens of context, where the Mistral model ran 18% on the CPU. PromptQuorum did not run these tests. On an RTX 3060 12 GB, only Llama 3.1 8B and Qwen3 14B fit; Mistral Small needs a 16 GB card to avoid spilling to CPU RAM.',
          'The MMLU spread is narrower than the VRAM spread. In vendor-reported base-model numbers, Qwen3 14B scores 81.1 and Mistral Small 3 24B 80.7, both about 14 points above Llama 3.1 8B at 66.7. The figures come from different reports and evaluation setups, so treat the 0.4-point difference as a tie.',
          'Context length can change which card is enough. Ollama defaults to 4k tokens below 24 GiB of VRAM and recommends at least 64,000 for agents and coding tools. At 19,000 tokens, qwen3:14b used 12 GB in Glukhov\'s test, so run ollama ps and check that the PROCESSOR column reads 100% GPU.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'At Q4_K_M, the Ollama downloads are 4.9 GB for Llama 3.1 8B, 9.3 GB for Qwen3 14B and 14 GB for Mistral Small 3 24B.',
          },
          {
            type: 'plain-terms',
            text: 'On 6–8 GB of VRAM use Llama 3.1 8B, on 12 GB use Qwen3 14B, and from 16 GB Mistral Small 24B is the larger-model option.',
          },
        ],
        columns: [
          'Model',
          'Download (Q4_K_M)',
          'Published speed',
          'MMLU (base)',
          'Minimum GPU',
        ],
        rows: [
          { 'Model': 'Llama 3.1 8B', 'Download (Q4_K_M)': '4.9 GB', 'Published speed': '~96 tok/s (RTX 4090)', 'MMLU (base)': '66.7%', 'Minimum GPU': 'RTX 2060 6 GB' },
          { 'Model': 'Qwen3 14B', 'Download (Q4_K_M)': '9.3 GB', 'Published speed': '~62 tok/s (RTX 4080)', 'MMLU (base)': '81.1%', 'Minimum GPU': 'RTX 3060 12 GB' },
          { 'Model': 'Mistral Small 3 24B', 'Download (Q4_K_M)': '14 GB', 'Published speed': '3.2: ~19 tok/s (4080, part CPU)', 'MMLU (base)': '80.7%', 'Minimum GPU': 'RTX 4080 16 GB' },
        ],
      },
      body2: {
        title: 'Quality vs VRAM: When Each Model Wins',
        content: [
          '<strong>Llama 3.1 8B wins on VRAM efficiency.</strong> At 4.9 GB Q4_K_M it is the only model in this group that fits a 6 GB card with headroom for a 4k token context window. It scores 66.7% on MMLU and ran at about 96 tok/s on an RTX 4090 in Database Mart\'s test. For chat, quick coding queries and daily use on constrained hardware, it is the correct pick.',
          '<strong>Qwen3 14B wins at 12 GB VRAM.</strong> Its base model scores 81.1 on MMLU against 66.7 for Llama 3.1 8B, and it fits within a common consumer GPU tier. For coding on a 12 GB card, a code-tuned 14B such as Qwen2.5-Coder 14B is the practical choice; see the 14B coding comparison under Related Reading.',
          '<strong>Mistral Small 24B is the larger-model option for 16 GB cards.</strong> The Mistral Small 3 base model scores 80.7 on MMLU, level with Qwen3 14B on that benchmark, from a 14 GB download instead of 9.3 GB. The extra size is the reason to consider it, not a measured MMLU lead, so test both on your own prompts before committing a 16 GB card. On an RTX 4090 24 GB, a Q5 or Q6 GGUF can also fit; Ollama\'s q8_0 tag (25 GB) does not.',
          'For a direct 14B-class comparison see the <a href="/prompt-bites/qwen-14b-vs-llama-8b" class="text-primary hover:underline">Qwen 14B vs Llama 8B</a> comparison, which includes coding benchmark detail.',
        ],
      },
      body3: {
        title: 'Tool Calling and Reasoning: How the Three Models Compare',
        content: [
          'All three models support tool (function) calling when served through Ollama: the library pages for llama3.1 (8b), qwen3 (including 14b) and mistral-small each carry the "tools" tag. The practical differences are how reliably each model picks the right tool and arguments, and whether it can reason before it answers.',
          '<strong>Reasoning.</strong> Qwen3 14B is the only one of the three with a built-in thinking mode: it is on by default, writes a reasoning block before the answer, and can be switched off with /no_think or enable_thinking=False. That helps on multi-step problems but adds tokens and latency to every tool call, so agent loops often run it with thinking off. Mistral Small 3.x and Llama 3.1 8B answer directly, without a separate reasoning mode.',
          '<strong>Tool calling.</strong> Mistral Small 3.2 ships a more robust function-calling template and, per its model card, scores 69.06% on MMLU Pro and 92.90% on HumanEval Plus (Pass@5). Ollama\'s mistral-small:24b tag is Mistral Small 3 (14 GB); 3.2 is the separate mistral-small3.2 tag (15 GB). In the Berkeley Function Calling Leaderboard data file (V4, accessed 20 December 2026), Qwen3-14B scores 41.03 and Mistral-Small-2506 37.15 in FC mode, and Llama-3.1-8B-Instruct 25.83 in prompt mode. These are overall-accuracy percentages across all BFCL categories; the Mistral-Small-2506 entry links to Mistral\'s API documentation, not to a local Ollama build. Llama 3.1 8B has the largest context window of the three on Ollama (128K, against 32K for Mistral Small 3 and 40K for Qwen3 14B), but at 8B parameters it is likely to be less reliable on multi-step tool chains.',
          '<strong>A separate test.</strong> Docker published a tool-selection evaluation in June 2025, run on a MacBook Pro M4 Max: qwen3:14b Q4_K_M reached an F1 score of 0.971 and llama3.1:8b Q4_K_M 0.793, with no Mistral Small result reported. Qwen3 14B averaged about 142 seconds per interaction there, so accuracy came with latency. Leaderboard versions and scoring change, and PromptQuorum did not run either test.',
          '<strong>Newer releases.</strong> Mistral Small 4 (2026) is a 119B mixture-of-experts model with 6.5B parameters activated per token and weights of about 121 GB, so it is not a successor for a single consumer GPU. In the 12 GB class, Ollama now lists Ministral 3 14B (9.1 GB, Apache 2.0, tools, 256K context), Qwen3.5 9B (6.6 GB, tools and thinking) and Gemma 4 12B (8.0 GB). Qwen3.5 has no 14B size, and Qwen3.6 starts at 27B (18 GB).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Quick Answers: Mistral Small 24B vs Qwen 14B vs Llama 8B',
        faqs: [
          {
            q: 'Can Mistral Small 24B run on an RTX 3060 12 GB?',
            a: 'Not fully on the GPU. Mistral Small 24B at Q4_K_M is a 14 GB download, exceeding the RTX 3060 12 GB. Ollama can offload part of it to the CPU, which is much slower. For that card, Qwen3 14B Q4_K_M (9.3 GB) is the correct choice — it leaves about 2.7 GB for context.',
          },
          {
            q: 'Is Mistral Small 24B better than Qwen3 14B for coding?',
            a: 'We have no like-for-like coding benchmark for both models, so do not assume the larger one is better. Qwen2.5-Coder-14B-Instruct scores 89.6% on HumanEval in Qwen\'s report (vendor-reported), fits in 12 GB VRAM and is the practical coding choice there. With a 16 GB card, try Mistral Small 24B on your own code before switching.',
          },
          {
            q: 'Which model should I use on a 16 GB GPU like the RTX 4080?',
            a: 'Mistral Small 3 at Q4_K_M (14 GB) loads on a 16 GB card, but only about 2 GB remain for context. In Glukhov\'s test, the 15 GB Mistral Small 3.2 at 19,000 tokens of context needed 19 GB and ran 18% on the CPU. On MMLU the base models are level (80.7 vs 81.1), so keep the context short or use Qwen3 14B.',
          },
          {
            q: 'How does Llama 3.1 8B compare to Llama 3.2?',
            a: 'Llama 3.2 8B was not released — the 3.2 series introduced 1B, 3B, and multimodal 11B/90B variants only. Llama 3.1 8B remains the standard 8B Llama reference model. For text-only use at 6–8 GB VRAM, Llama 3.1 8B is our pick among the three models compared here.',
          },
          {
            q: 'Which of Mistral Small 24B, Qwen 14B and Llama 8B is best for tool calling?',
            a: 'For tool calling on 12 GB of VRAM, use Qwen3 14B: it scores highest of the three in the Berkeley BFCL data (41.03 FC mode, against 37.15 for Mistral-Small-2506 and 25.83 for Llama 3.1 8B in prompt mode) and reached 0.971 F1 in Docker\'s test. These are overall-accuracy percentages across all BFCL categories; the Mistral-Small-2506 entry links to Mistral\'s API documentation, not to a local Ollama build. With 16 GB or more, Mistral Small 3.2 is the larger option. Test your own tool schemas before relying on any score.',
          },
          {
            q: 'Should I use Qwen 2.5 14B or Qwen3 14B?',
            a: 'Qwen3 14B, unless you specifically need Qwen2.5-Coder. Qwen3 14B is the newer model, adds a switchable thinking mode, and its model card states it outperforms Qwen2.5-Instruct in non-thinking mode on math, code and commonsense reasoning. It runs at 9.3 GB in Q4_K_M, so the 12 GB VRAM guidance on this page applies. Qwen2.5 14B remains on Ollama as a 9.0 GB download with a 32K context window.',
          },
          {
            q: 'Is there a newer Mistral Small than 3.1?',
            a: 'Yes. Mistral Small 3.2 (mid-2025) improves instruction following and function calling over 3.1 at the same 24B size, with Apache-2.0 weights. Mistral Small 4 (2026) is a 119B mixture-of-experts model with about 121 GB of weights, so it does not fit a 16 GB card.',
          },
          {
            q: 'Is there a Qwen 24B model?',
            a: 'No Qwen library on Ollama offered one on 20 December 2026. Qwen3 comes in 0.6B, 1.7B, 4B, 8B, 14B, 30B and 32B (plus 235B), and Qwen3.6 starts at 27B. The 24B model in this comparison is Mistral Small; the nearest Qwen choices are 14B for 12 GB cards and 30B (19 GB) for 24 GB cards.',
          },
          {
            q: 'Which of these models handle languages other than English?',
            a: 'Llama 3.1 officially supports eight languages: English, German, French, Italian, Portuguese, Hindi, Spanish and Thai. Qwen3 states support for 100+ languages. The Mistral Small 3 base model card reports MMLU of 78.86 for Spanish, 78.03 for French, 77.69 for German, 74.46 for Japanese, 70.35 for Chinese and 56.42 for Korean.',
          },
        ],
      },
      relatedReading: {
        title: 'Related Reading',
        items: [
          '[Best 14B Models for Coding](/prompt-bites/best-14b-models-coding)',
          '[Qwen 14B vs Llama 3 8B: Which Runs Better Locally?](/prompt-bites/qwen-14b-vs-llama-8b)',
          '[Qwen vs Llama vs Mistral: Full Comparison](/local-llms/qwen-vs-llama-vs-mistral)',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Qwen3 Technical Report, Table 5 (arXiv 2505.09388)](https://arxiv.org/abs/2505.09388)',
          '[The Llama 3 Herd of Models (arXiv 2407.21783)](https://arxiv.org/abs/2407.21783)',
          '[Mistral-Small-24B-Base-2501 model card](https://huggingface.co/mistralai/Mistral-Small-24B-Base-2501)',
          '[Mistral-Small-3.2-24B-Instruct-2506 model card](https://huggingface.co/mistralai/Mistral-Small-3.2-24B-Instruct-2506)',
          '[Mistral-Small-4-119B-2603 model card](https://huggingface.co/mistralai/Mistral-Small-4-119B-2603)',
          '[Llama-3.1-8B model card](https://huggingface.co/meta-llama/Llama-3.1-8B)',
          '[Berkeley Function Calling Leaderboard data](https://gorilla.cs.berkeley.edu/data_overall.csv)',
          '[Docker blog: local LLM tool-calling evaluation](https://www.docker.com/blog/local-llm-tool-calling-a-practical-evaluation/)',
          '[Database Mart: Ollama benchmark on RTX 4090](https://www.databasemart.com/blog/ollama-gpu-benchmark-rtx4090)',
          '[Rost Glukhov: LLMs on a 16 GB GPU with Ollama](https://www.glukhov.org/llm-performance/benchmarks/choosing-best-llm-for-ollama-on-16gb-vram-gpu/)',
          '[Ollama docs: context length](https://docs.ollama.com/context-length)',
          '[Ollama: mistral-small](https://ollama.com/library/mistral-small)',
          '[Ollama: llama3.1](https://ollama.com/library/llama3.1)',
          '[Ollama: qwen3](https://ollama.com/library/qwen3)',
          '[Ollama: ministral-3](https://ollama.com/library/ministral-3)',
          '[Ollama: qwen3.5](https://ollama.com/library/qwen3.5)',
          '[Ollama: gemma4](https://ollama.com/library/gemma4)',
        ],
      },
    },
    last_full_refresh: '2026-12-20',
  },
  de: {
    designSkin: 'hub',
    theme: 'Model Comparisons',
    heroImage: '/images/mistral-small-24b-vs-qwen-14b-vs-llama-8b-overview-hero-de.webp',
    title: 'Mistral Small 24B vs. Qwen3 14B vs. Llama 3.1 8B: Welches lokal ausführen?',
    seoTitle: 'Mistral 24B vs Qwen 14B vs Llama 8B: Benchmarks 2026',
    metaDescription: 'Benchmarks, Tool Calling und Reasoning im Vergleich: Llama 3.1 8B (4,9 GB), Qwen3 14B (9,3 GB), Mistral Small 24B (14 GB). Wählen Sie nach VRAM.',
    leadAnswerBlock: 'Mit 12 GB VRAM nehmen Sie Qwen3 14B, mit 6–8 GB Llama 3.1 8B; ab 16 GB ist Mistral Small 24B die Option mit dem größeren Modell.',
    publishDate: '2026-05-23',
    dateModified: '2026-12-20',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-20',
    quickAnswerTop: {
      de: {
        question: 'Mistral Small 24B vs. Qwen3 14B vs. Llama 3.1 8B: Welches sollte ich lokal ausführen?',
        answer: 'Wählen Sie nach VRAM: Llama 3.1 8B (4,9 GB) für 6–8 GB, Qwen3 14B (9,3 GB) für 12 GB, Mistral Small 24B (14 GB) ab 16 GB. Qwen3 14B und Mistral Small 3 liegen beim MMLU der Basismodelle praktisch gleichauf (81,1 vs. 80,7).',
        bullets: [
          'Llama 3.1 8B Q4_K_M: 4,9 GB, ~96 tok/s auf RTX 4090 (Test von Database Mart), MMLU 66,7 % — für 6–8-GB-Karten',
          'Qwen3 14B Q4_K_M: 9,3 GB, ~62 tok/s auf RTX 4080 16 GB (Test von Glukhov), MMLU 81,1 % — für 12-GB-Karten',
          'Mistral Small 3 24B Q4_K_M: 14 GB, MMLU 80,7 % — ab 16 GB, bei 16 GB mit begrenztem Kontext',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Llama 3.1 8B in Q4_K_M ist ein 4,9-GB-Download und erreichte im Test von Database Mart ~96 tok/s auf einer RTX 4090 — das einzige Modell der Gruppe für 6-GB-Karten',
          'Qwen3 14B in Q4_K_M hat 9,3 GB und erzielt 81,1 % MMLU (Basismodell) — passend für 12-GB-Karten wie RTX 3060 12 GB oder RTX 4070',
          'Mistral Small 3 24B in Q4_K_M hat 14 GB und erreicht 80,7 % MMLU (Basismodell) — braucht 16 GB oder mehr; Mistral Small 3.1 und 3.2 haben 15 GB',
          'Mit 12 GB nehmen Sie Qwen3 14B; für Coding ein code-optimiertes 14B wie Qwen2.5-Coder 14B. Ab 16 GB ist Mistral Small 24B die Option mit dem größeren Modell. Unter 10 GB: Llama 3.1 8B.',
          'Alle drei Modelle listen Tool Calling auf Ollama. Qwen3 14B bietet einen schaltbaren Denkmodus, Mistral Small 3.2 überarbeitete sein Function-Calling-Template, und Llama 3.1 8B ist die leichteste Option für einfache Einzel-Tool-Aufrufe.',
        ],
      },
      body1: {
        title: 'VRAM-Anforderungen: Welche Karte führt welches Modell aus',
        content: [
          'Die Wahl zwischen diesen drei Modellen ist vor allem eine VRAM-Entscheidung. In Q4_K_M sind die Ollama-Downloads 4,9 GB für Llama 3.1 8B, 9,3 GB für Qwen3 14B und 14 GB für Mistral Small 3 24B (Tag mistral-small:24b; 3.1 und 3.2 haben 15 GB). Der Kontextspeicher kommt hinzu; daraus ergeben sich 6–8-GB-Karten (Llama 3.1 8B), 10–12 GB (Qwen3 14B) und ab 16 GB (Mistral Small).',
          'Die veröffentlichten Geschwindigkeiten sind nicht direkt vergleichbar. Database Mart maß für llama3.1:8b 95,51 tok/s auf einer RTX 4090. Rost Glukhov maß auf einer RTX 4080 16 GB bei 19.000 Tokens Kontext 61,85 tok/s für qwen3:14b und 18,51 tok/s für mistral-small3.2:24b, wobei das Mistral-Modell zu 18 % auf der CPU lief. PromptQuorum hat diese Tests nicht selbst durchgeführt. Auf einer RTX 3060 12 GB passen nur Llama 3.1 8B und Qwen3 14B; Mistral Small braucht eine 16-GB-Karte, um nicht ins CPU-RAM auszulagern.',
          'Der MMLU-Abstand ist kleiner als der VRAM-Abstand. Nach den vom Hersteller berichteten Basismodell-Werten erzielt Qwen3 14B 81,1 und Mistral Small 3 24B 80,7, beide rund 14 Punkte über Llama 3.1 8B mit 66,7. Die Werte stammen aus verschiedenen Berichten und Auswertungen; die Differenz von 0,4 Punkten ist als Gleichstand zu werten.',
          'Die Kontextlänge kann entscheiden, welche Karte reicht. Ollama nutzt unter 24 GiB VRAM standardmäßig 4k Tokens und empfiehlt für Agenten und Coding-Tools mindestens 64.000. Bei 19.000 Tokens belegte qwen3:14b im Test von Glukhov 12 GB; prüfen Sie daher mit ollama ps, ob in der Spalte PROCESSOR 100% GPU steht.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'In Q4_K_M sind die Ollama-Downloads 4,9 GB für Llama 3.1 8B, 9,3 GB für Qwen3 14B und 14 GB für Mistral Small 3 24B.',
          },
          {
            type: 'plain-terms',
            text: 'Mit 6–8 GB VRAM nehmen Sie Llama 3.1 8B, mit 12 GB Qwen3 14B; ab 16 GB ist Mistral Small 24B die Option mit dem größeren Modell.',
          },
        ],
        columns: [
          'Modell',
          'Download (Q4_K_M)',
          'Veröffentlichtes Tempo',
          'MMLU (Basis)',
          'Mindest-GPU',
        ],
        rows: [
          { 'Modell': 'Llama 3.1 8B', 'Download (Q4_K_M)': '4,9 GB', 'Veröffentlichtes Tempo': '~96 tok/s (RTX 4090)', 'MMLU (Basis)': '66,7 %', 'Mindest-GPU': 'RTX 2060 6 GB' },
          { 'Modell': 'Qwen3 14B', 'Download (Q4_K_M)': '9,3 GB', 'Veröffentlichtes Tempo': '~62 tok/s (RTX 4080)', 'MMLU (Basis)': '81,1 %', 'Mindest-GPU': 'RTX 3060 12 GB' },
          { 'Modell': 'Mistral Small 3 24B', 'Download (Q4_K_M)': '14 GB', 'Veröffentlichtes Tempo': '3.2: ~19 tok/s (4080, teils CPU)', 'MMLU (Basis)': '80,7 %', 'Mindest-GPU': 'RTX 4080 16 GB' },
        ],
      },
      body2: {
        title: 'Qualität vs. VRAM: Wann jedes Modell gewinnt',
        content: [
          '<strong>Llama 3.1 8B gewinnt bei der VRAM-Effizienz.</strong> Mit 4,9 GB in Q4_K_M ist es das einzige Modell dieser Gruppe, das auf eine 6-GB-Karte passt und Platz für ein 4k-Token-Kontextfenster lässt. Es erzielt 66,7 % auf MMLU und lief im Test von Database Mart mit rund 96 tok/s auf einer RTX 4090. Für Chat, schnelle Coding-Anfragen und den Alltag auf knapper Hardware ist es die richtige Wahl.',
          '<strong>Qwen3 14B gewinnt bei 12 GB VRAM.</strong> Das Basismodell erzielt 81,1 auf MMLU gegenüber 66,7 für Llama 3.1 8B und passt in eine verbreitete Consumer-GPU-Klasse. Für Coding auf einer 12-GB-Karte ist ein code-optimiertes 14B wie Qwen2.5-Coder 14B die praktische Wahl; siehe den 14B-Coding-Vergleich unter Weiterführende Literatur.',
          '<strong>Mistral Small 24B ist die Option mit dem größeren Modell für 16-GB-Karten.</strong> Das Basismodell von Mistral Small 3 erzielt 80,7 auf MMLU, gleichauf mit Qwen3 14B, bei 14 GB Download statt 9,3 GB. Die zusätzliche Größe ist der Grund, es in Betracht zu ziehen, kein gemessener MMLU-Vorsprung; testen Sie beide mit eigenen Prompts, bevor Sie eine 16-GB-Karte dafür einplanen. Auf einer RTX 4090 24 GB kann auch ein Q5- oder Q6-GGUF passen; das q8_0-Tag von Ollama (25 GB) passt nicht.',
          'Für einen direkten 14B-Klasse-Vergleich siehe den <a href="/de/prompt-bites/qwen-14b-vs-llama-8b" class="text-primary hover:underline">Qwen 14B vs. Llama 8B</a>-Vergleich, der Coding-Benchmark-Details enthält.',
        ],
      },
      body3: {
        title: 'Tool Calling und Reasoning: So schneiden die drei Modelle ab',
        content: [
          'Alle drei Modelle unterstützen Tool Calling (Function Calling) über Ollama: Die Bibliotheksseiten von llama3.1 (8b), qwen3 (inklusive 14b) und mistral-small tragen jeweils das Tag „tools“. Die praktischen Unterschiede liegen darin, wie zuverlässig ein Modell das richtige Tool samt Argumenten wählt und ob es vor der Antwort nachdenken kann.',
          '<strong>Reasoning.</strong> Qwen3 14B ist das einzige der drei Modelle mit eingebautem Denkmodus: Er ist standardmäßig aktiv, schreibt vor der Antwort einen Reasoning-Block und lässt sich mit /no_think oder enable_thinking=False abschalten. Das hilft bei mehrstufigen Problemen, kostet aber bei jedem Tool-Aufruf zusätzliche Tokens und Latenz; Agenten-Schleifen laufen daher oft ohne Denkmodus. Mistral Small 3.x und Llama 3.1 8B antworten direkt, ohne separaten Reasoning-Modus.',
          '<strong>Tool Calling.</strong> Mistral Small 3.2 bringt ein robusteres Function-Calling-Template und erzielt laut Model Card 69,06 % auf MMLU Pro sowie 92,90 % auf HumanEval Plus (Pass@5). Das Ollama-Tag mistral-small:24b ist Mistral Small 3 (14 GB); 3.2 hat das eigene Tag mistral-small3.2 (15 GB). In der Datendatei des Berkeley Function Calling Leaderboard (V4, abgerufen am 20. Dezember 2026) erreichen Qwen3-14B 41,03 und Mistral-Small-2506 37,15 im FC-Modus und Llama-3.1-8B-Instruct 25,83 im Prompt-Modus. Das sind Gesamtgenauigkeits-Prozentwerte über alle BFCL-Kategorien; der Eintrag Mistral-Small-2506 verlinkt auf die API-Dokumentation von Mistral, nicht auf einen lokalen Ollama-Build. Llama 3.1 8B hat auf Ollama das größte Kontextfenster der drei (128K gegenüber 32K bei Mistral Small 3 und 40K bei Qwen3 14B), dürfte mit 8B Parametern aber bei mehrstufigen Tool-Ketten weniger zuverlässig sein.',
          '<strong>Ein weiterer Test.</strong> Docker veröffentlichte im Juni 2025 eine Auswertung zur Tool-Auswahl auf einem MacBook Pro M4 Max: qwen3:14b Q4_K_M erreichte einen F1-Wert von 0,971 und llama3.1:8b Q4_K_M 0,793; für Mistral Small wird kein Ergebnis genannt. Qwen3 14B brauchte dort im Schnitt rund 142 Sekunden pro Interaktion, die Genauigkeit kostete also Latenz. Leaderboard-Versionen und Bewertungen ändern sich, und PromptQuorum hat keinen der beiden Tests selbst durchgeführt.',
          '<strong>Neuere Releases.</strong> Mistral Small 4 (2026) ist ein Mixture-of-Experts-Modell mit 119B Parametern, von denen 6,5B je Token aktiv sind, und rund 121 GB Gewichten – kein Nachfolger für eine einzelne Consumer-GPU. In der 12-GB-Klasse listet Ollama inzwischen Ministral 3 14B (9,1 GB, Apache 2.0, Tools, 256K Kontext), Qwen3.5 9B (6,6 GB, Tools und Thinking) und Gemma 4 12B (8,0 GB). Qwen3.5 hat keine 14B-Größe, und Qwen3.6 beginnt bei 27B (18 GB).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Schnelle Antworten: Mistral Small 24B vs. Qwen 14B vs. Llama 8B',
        faqs: [
          {
            q: 'Kann Mistral Small 24B auf einer RTX 3060 12 GB laufen?',
            a: 'Nicht vollständig auf der GPU. Mistral Small 24B in Q4_K_M ist ein 14-GB-Download und übersteigt die RTX 3060 12 GB. Ollama kann einen Teil auf die CPU auslagern, was deutlich langsamer ist. Für diese Karte ist Qwen3 14B Q4_K_M (9,3 GB) die richtige Wahl — es lässt etwa 2,7 GB für den Kontext.',
          },
          {
            q: 'Ist Mistral Small 24B besser als Qwen3 14B für Coding?',
            a: 'Wir haben keinen direkten Coding-Benchmark für beide Modelle, nehmen Sie also nicht an, dass das größere besser ist. Qwen2.5-Coder-14B-Instruct erzielt in Qwens Bericht 89,6 % auf HumanEval (Herstellerangabe), passt in 12 GB VRAM und ist dort die praktische Coding-Wahl. Mit einer 16-GB-Karte probieren Sie Mistral Small 24B an Ihrem eigenen Code aus, bevor Sie wechseln.',
          },
          {
            q: 'Welches Modell sollte ich auf einer 16 GB GPU wie der RTX 4080 verwenden?',
            a: 'Mistral Small 3 in Q4_K_M (14 GB) lädt auf einer 16-GB-Karte, für den Kontext bleiben aber nur etwa 2 GB. Im Test von Glukhov brauchte das 15 GB große Mistral Small 3.2 bei 19.000 Tokens Kontext 19 GB und lief zu 18 % auf der CPU. Beim MMLU liegen die Basismodelle gleichauf (80,7 vs. 81,1); halten Sie den Kontext also kurz oder nehmen Sie Qwen3 14B.',
          },
          {
            q: 'Wie unterscheidet sich Llama 3.1 8B von Llama 3.2?',
            a: 'Llama 3.2 8B wurde nicht veröffentlicht — die 3.2-Serie führte nur 1B, 3B und multimodale 11B/90B-Varianten ein. Llama 3.1 8B bleibt das Standard-8B-Llama-Referenzmodell. Für rein textbasierten Einsatz bei 6–8 GB VRAM ist Llama 3.1 8B unsere Wahl unter den drei hier verglichenen Modellen.',
          },
          {
            q: 'Welches Modell ist für Tool Calling am besten: Mistral Small 24B, Qwen 14B oder Llama 8B?',
            a: 'Für Tool Calling mit 12 GB VRAM nehmen Sie Qwen3 14B: Es hat in den Berkeley-BFCL-Daten den höchsten Wert der drei (41,03 im FC-Modus gegenüber 37,15 für Mistral-Small-2506 und 25,83 für Llama 3.1 8B im Prompt-Modus) und erreichte im Docker-Test einen F1-Wert von 0,971. Das sind Gesamtgenauigkeits-Prozentwerte über alle BFCL-Kategorien; der Eintrag Mistral-Small-2506 verlinkt auf die API-Dokumentation von Mistral, nicht auf einen lokalen Ollama-Build. Ab 16 GB ist Mistral Small 3.2 die größere Option. Testen Sie Ihre eigenen Tool-Schemas, bevor Sie sich auf einen Score verlassen.',
          },
          {
            q: 'Sollte ich Qwen 2.5 14B oder Qwen3 14B verwenden?',
            a: 'Qwen3 14B, sofern Sie nicht gezielt Qwen2.5-Coder benötigen. Qwen3 14B ist das neuere Modell, bietet einen schaltbaren Denkmodus, und laut Model Card übertrifft es Qwen2.5-Instruct im Nicht-Denkmodus bei Mathematik, Code und Alltagslogik. Es läuft mit 9,3 GB in Q4_K_M, sodass die 12-GB-VRAM-Empfehlung dieser Seite gilt. Qwen2.5 14B gibt es auf Ollama weiterhin als 9,0-GB-Download mit 32K Kontextfenster.',
          },
          {
            q: 'Gibt es ein neueres Mistral Small als 3.1?',
            a: 'Ja. Mistral Small 3.2 (Mitte 2025) verbessert gegenüber 3.1 Instruktionsbefolgung und Function Calling bei gleicher Größe von 24B, mit Apache-2.0-Gewichten. Mistral Small 4 (2026) ist ein Mixture-of-Experts-Modell mit 119B Parametern und etwa 121 GB Gewichten und passt daher nicht auf eine 16-GB-Karte.',
          },
          {
            q: 'Gibt es ein Qwen-Modell mit 24B?',
            a: 'In den am 20. Dezember 2026 geprüften Qwen-Bibliotheken auf Ollama nicht. Qwen3 gibt es in 0,6B, 1,7B, 4B, 8B, 14B, 30B und 32B (dazu 235B), und Qwen3.6 beginnt bei 27B. Das 24B-Modell in diesem Vergleich ist Mistral Small; die nächstliegenden Qwen-Optionen sind 14B für 12-GB-Karten und 30B (19 GB) für 24-GB-Karten.',
          },
          {
            q: 'Welches der Modelle eignet sich für Deutsch?',
            a: 'Llama 3.1 unterstützt offiziell acht Sprachen, darunter Deutsch. Qwen3 gibt Unterstützung für über 100 Sprachen an. Die Model Card des Mistral-Small-3-Basismodells nennt für deutsches MMLU 77,69 Punkte; testen Sie alle drei mit Ihren eigenen deutschen Texten.',
          },
        ],
      },
      relatedReading: {
        title: 'Weiterführende Literatur',
        items: [
          '[Beste 14B-Modelle für Coding](/de/prompt-bites/best-14b-models-coding)',
          '[Qwen 14B vs. Llama 3 8B: Welches läuft lokal besser?](/de/prompt-bites/qwen-14b-vs-llama-8b)',
          '[Qwen vs. Llama vs. Mistral: Der große Vergleich](/de/local-llms/qwen-vs-llama-vs-mistral)',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Qwen3 Technical Report, Table 5 (arXiv 2505.09388)](https://arxiv.org/abs/2505.09388)',
          '[The Llama 3 Herd of Models (arXiv 2407.21783)](https://arxiv.org/abs/2407.21783)',
          '[Mistral-Small-24B-Base-2501 model card](https://huggingface.co/mistralai/Mistral-Small-24B-Base-2501)',
          '[Mistral-Small-3.2-24B-Instruct-2506 model card](https://huggingface.co/mistralai/Mistral-Small-3.2-24B-Instruct-2506)',
          '[Mistral-Small-4-119B-2603 model card](https://huggingface.co/mistralai/Mistral-Small-4-119B-2603)',
          '[Llama-3.1-8B model card](https://huggingface.co/meta-llama/Llama-3.1-8B)',
          '[Berkeley Function Calling Leaderboard data](https://gorilla.cs.berkeley.edu/data_overall.csv)',
          '[Docker blog: local LLM tool-calling evaluation](https://www.docker.com/blog/local-llm-tool-calling-a-practical-evaluation/)',
          '[Database Mart: Ollama benchmark on RTX 4090](https://www.databasemart.com/blog/ollama-gpu-benchmark-rtx4090)',
          '[Rost Glukhov: LLMs on a 16 GB GPU with Ollama](https://www.glukhov.org/llm-performance/benchmarks/choosing-best-llm-for-ollama-on-16gb-vram-gpu/)',
          '[Ollama docs: context length](https://docs.ollama.com/context-length)',
          '[Ollama: mistral-small](https://ollama.com/library/mistral-small)',
          '[Ollama: llama3.1](https://ollama.com/library/llama3.1)',
          '[Ollama: qwen3](https://ollama.com/library/qwen3)',
          '[Ollama: ministral-3](https://ollama.com/library/ministral-3)',
          '[Ollama: qwen3.5](https://ollama.com/library/qwen3.5)',
          '[Ollama: gemma4](https://ollama.com/library/gemma4)',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    theme: 'Model Comparisons',
    heroImage: '/images/mistral-small-24b-vs-qwen-14b-vs-llama-8b-overview-hero-fr.webp',
    title: 'Mistral Small 24B vs Qwen3 14B vs Llama 3.1 8B : lequel lancer en local ?',
    seoTitle: 'Mistral 24B vs Qwen 14B vs Llama 8B : benchmarks 2026',
    metaDescription: 'Benchmarks, appel d\'outils et raisonnement comparés : Llama 3.1 8B (4,9 Go), Qwen3 14B (9,3 Go), Mistral Small 24B (14 Go). Choisissez selon la VRAM.',
    leadAnswerBlock: 'Avec 12 Go de VRAM, prenez Qwen3 14B ; avec 6–8 Go, Llama 3.1 8B ; à partir de 16 Go, Mistral Small 24B est l\'option plus grande.',
    publishDate: '2026-05-23',
    dateModified: '2026-12-20',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-20',
    quickAnswerTop: {
      fr: {
        question: 'Mistral Small 24B vs Qwen3 14B vs Llama 3.1 8B : lequel lancer en local ?',
        answer: 'Choisissez selon la VRAM : Llama 3.1 8B (4,9 Go) pour 6–8 Go, Qwen3 14B (9,3 Go) pour 12 Go, Mistral Small 24B (14 Go) à partir de 16 Go. Qwen3 14B et Mistral Small 3 sont à égalité au MMLU des modèles de base (81,1 contre 80,7).',
        bullets: [
          'Llama 3.1 8B Q4_K_M : 4,9 Go, ~96 tok/s sur RTX 4090 (test Database Mart), MMLU 66,7 % — pour cartes 6–8 Go',
          'Qwen3 14B Q4_K_M : 9,3 Go, ~62 tok/s sur RTX 4080 16 Go (test Glukhov), MMLU 81,1 % — pour cartes 12 Go',
          'Mistral Small 3 24B Q4_K_M : 14 Go, MMLU 80,7 % — à partir de 16 Go, avec un contexte limité à 16 Go',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Llama 3.1 8B en Q4_K_M pèse 4,9 Go et a atteint ~96 tok/s sur RTX 4090 dans un test de Database Mart — le seul modèle du groupe pour les cartes 6 Go',
          'Qwen3 14B en Q4_K_M pèse 9,3 Go et obtient 81,1 % au MMLU (modèle de base) — adapté aux cartes 12 Go comme la RTX 3060 12 Go ou la RTX 4070',
          'Mistral Small 3 24B en Q4_K_M pèse 14 Go et atteint 80,7 % au MMLU (modèle de base) — il faut 16 Go ou plus ; Mistral Small 3.1 et 3.2 pèsent 15 Go',
          'Avec 12 Go, utilisez Qwen3 14B ; pour le code, un 14B spécialisé comme Qwen2.5-Coder 14B. À partir de 16 Go, Mistral Small 24B est l\'option du plus grand modèle. Sous 10 Go : Llama 3.1 8B.',
          'Les trois modèles affichent l\'appel d\'outils sur Ollama. Qwen3 14B ajoute un mode de réflexion activable, Mistral Small 3.2 a révisé son modèle d\'appel de fonctions, et Llama 3.1 8B est l\'option la plus légère pour des appels simples à un seul outil.',
        ],
      },
      body1: {
        title: 'Besoins en VRAM : quelle carte fait tourner quel modèle',
        content: [
          'Le choix entre ces trois modèles est avant tout une question de VRAM. En Q4_K_M, les téléchargements Ollama font 4,9 Go pour Llama 3.1 8B, 9,3 Go pour Qwen3 14B et 14 Go pour Mistral Small 3 24B (tag mistral-small:24b ; les 3.1 et 3.2 font 15 Go). La mémoire du contexte s\'ajoute : cartes 6–8 Go (Llama 3.1 8B), 10–12 Go (Qwen3 14B) et 16 Go ou plus (Mistral Small).',
          'Les vitesses publiées ne sont pas directement comparables. Database Mart a mesuré 95,51 tok/s pour llama3.1:8b sur une RTX 4090. Rost Glukhov a mesuré, sur une RTX 4080 16 Go avec 19 000 tokens de contexte, 61,85 tok/s pour qwen3:14b et 18,51 tok/s pour mistral-small3.2:24b, ce dernier tournant à 18 % sur le processeur. PromptQuorum n\'a pas réalisé ces tests. Sur une RTX 3060 12 Go, seuls Llama 3.1 8B et Qwen3 14B rentrent ; Mistral Small exige une carte 16 Go pour ne pas déborder sur la RAM.',
          'L\'écart de MMLU est plus étroit que l\'écart de VRAM. Selon les chiffres de modèles de base publiés par les éditeurs, Qwen3 14B obtient 81,1 et Mistral Small 3 24B 80,7, soit environ 14 points au-dessus de Llama 3.1 8B (66,7). Ces chiffres viennent de rapports et de protocoles différents : l\'écart de 0,4 point est à considérer comme une égalité.',
          'La longueur du contexte peut décider de la carte nécessaire. Sous 24 GiB de VRAM, Ollama utilise par défaut 4k tokens et recommande au moins 64 000 pour les agents et les outils de code. À 19 000 tokens, qwen3:14b occupait 12 Go dans le test de Glukhov ; vérifiez avec ollama ps que la colonne PROCESSOR affiche 100% GPU.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'En Q4_K_M, les téléchargements Ollama font 4,9 Go pour Llama 3.1 8B, 9,3 Go pour Qwen3 14B et 14 Go pour Mistral Small 3 24B.',
          },
          {
            type: 'plain-terms',
            text: 'Avec 6–8 Go de VRAM, prenez Llama 3.1 8B ; avec 12 Go, Qwen3 14B ; à partir de 16 Go, Mistral Small 24B est l\'option plus grande.',
          },
        ],
        columns: [
          'Modèle',
          'Fichier (Q4_K_M)',
          'Vitesse publiée',
          'MMLU (base)',
          'GPU minimum',
        ],
        rows: [
          { 'Modèle': 'Llama 3.1 8B', 'Fichier (Q4_K_M)': '4,9 Go', 'Vitesse publiée': '~96 tok/s (RTX 4090)', 'MMLU (base)': '66,7 %', 'GPU minimum': 'RTX 2060 6 Go' },
          { 'Modèle': 'Qwen3 14B', 'Fichier (Q4_K_M)': '9,3 Go', 'Vitesse publiée': '~62 tok/s (RTX 4080)', 'MMLU (base)': '81,1 %', 'GPU minimum': 'RTX 3060 12 Go' },
          { 'Modèle': 'Mistral Small 3 24B', 'Fichier (Q4_K_M)': '14 Go', 'Vitesse publiée': '3.2 : ~19 tok/s (4080, part CPU)', 'MMLU (base)': '80,7 %', 'GPU minimum': 'RTX 4080 16 Go' },
        ],
      },
      body2: {
        title: 'Qualité vs VRAM : quand chaque modèle gagne',
        content: [
          '<strong>Llama 3.1 8B gagne en efficacité VRAM.</strong> Avec 4,9 Go en Q4_K_M, c\'est le seul modèle de ce groupe qui tient sur une carte 6 Go avec de la marge pour une fenêtre de 4k tokens. Il obtient 66,7 % au MMLU et a tourné à environ 96 tok/s sur RTX 4090 dans le test de Database Mart. Pour le chat, les petites demandes de code et l\'usage quotidien sur un matériel limité, c\'est le bon choix.',
          '<strong>Qwen3 14B l\'emporte à 12 Go de VRAM.</strong> Son modèle de base obtient 81,1 sur MMLU contre 66,7 pour Llama 3.1 8B, et il tient dans une classe courante de GPU grand public. Pour coder sur une carte de 12 Go, un 14B spécialisé comme Qwen2.5-Coder 14B est le choix pratique ; voir le comparatif 14B pour le code dans Lectures associées.',
          '<strong>Mistral Small 24B est l\'option du plus grand modèle pour les cartes 16 Go.</strong> Le modèle de base Mistral Small 3 obtient 80,7 au MMLU, au niveau de Qwen3 14B, pour 14 Go à télécharger au lieu de 9,3 Go. La taille supplémentaire est la raison de l\'envisager, pas une avance mesurée au MMLU : testez les deux sur vos propres prompts avant de dédier une carte 16 Go. Sur une RTX 4090 24 Go, un GGUF Q5 ou Q6 peut aussi tenir ; le tag q8_0 d\'Ollama (25 Go) ne tient pas.',
          'Pour une comparaison directe de la classe 14B, consultez la <a href="/fr/prompt-bites/qwen-14b-vs-llama-8b" class="text-primary hover:underline">comparaison Qwen 14B vs Llama 8B</a>, qui inclut le détail des benchmarks de coding.',
        ],
      },
      body3: {
        title: 'Appel d\'outils et raisonnement : comparaison des trois modèles',
        content: [
          'Les trois modèles prennent en charge l\'appel d\'outils (function calling) via Ollama : les pages de la bibliothèque pour llama3.1 (8b), qwen3 (dont 14b) et mistral-small portent chacune le tag « tools ». Les différences pratiques tiennent à la fiabilité avec laquelle chaque modèle choisit le bon outil et les bons arguments, et à sa capacité de raisonner avant de répondre.',
          '<strong>Raisonnement.</strong> Qwen3 14B est le seul des trois à disposer d\'un mode de réflexion intégré : activé par défaut, il rédige un bloc de raisonnement avant la réponse et peut être désactivé avec /no_think ou enable_thinking=False. C\'est utile sur les problèmes à plusieurs étapes, mais cela ajoute des tokens et de la latence à chaque appel d\'outil ; les boucles d\'agents tournent donc souvent sans réflexion. Mistral Small 3.x et Llama 3.1 8B répondent directement, sans mode de raisonnement distinct.',
          '<strong>Appel d\'outils.</strong> Mistral Small 3.2 fournit un modèle d\'appel de fonctions plus robuste et, selon sa fiche, obtient 69,06 % au MMLU Pro et 92,90 % sur HumanEval Plus (Pass@5). Le tag mistral-small:24b d\'Ollama correspond à Mistral Small 3 (14 Go) ; la 3.2 a son propre tag mistral-small3.2 (15 Go). Dans le fichier de données du Berkeley Function Calling Leaderboard (V4, consulté le 20 décembre 2026), Qwen3-14B obtient 41,03 et Mistral-Small-2506 37,15 en mode FC, et Llama-3.1-8B-Instruct 25,83 en mode prompt. Il s\'agit de pourcentages de précision globale sur l\'ensemble des catégories BFCL ; l\'entrée Mistral-Small-2506 renvoie à la documentation de l\'API de Mistral, et non à une version locale pour Ollama. Llama 3.1 8B offre la plus grande fenêtre de contexte des trois sur Ollama (128K contre 32K pour Mistral Small 3 et 40K pour Qwen3 14B), mais avec 8B de paramètres il est probablement moins fiable sur les chaînes d\'outils à plusieurs étapes.',
          '<strong>Un autre test.</strong> Docker a publié en juin 2025 une évaluation du choix d\'outils sur un MacBook Pro M4 Max : qwen3:14b Q4_K_M atteint un score F1 de 0,971 et llama3.1:8b Q4_K_M 0,793, sans résultat indiqué pour Mistral Small. Qwen3 14B y mettait en moyenne environ 142 secondes par interaction : la précision se paie en latence. Les versions et barèmes des classements évoluent, et PromptQuorum n\'a réalisé aucun de ces deux tests.',
          '<strong>Versions plus récentes.</strong> Mistral Small 4 (2026) est un modèle à mélange d\'experts de 119B de paramètres, dont 6,5B activés par token, avec environ 121 Go de poids : ce n\'est pas un successeur pour une seule carte grand public. Dans la classe 12 Go, Ollama propose désormais Ministral 3 14B (9,1 Go, Apache 2.0, outils, contexte 256K), Qwen3.5 9B (6,6 Go, outils et réflexion) et Gemma 4 12B (8,0 Go). Qwen3.5 n\'a pas de taille 14B, et Qwen3.6 commence à 27B (18 Go).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Réponses rapides : Mistral Small 24B vs Qwen 14B vs Llama 8B',
        faqs: [
          {
            q: 'Mistral Small 24B peut-il fonctionner sur une RTX 3060 12 Go ?',
            a: 'Pas entièrement sur le GPU. Mistral Small 24B en Q4_K_M pèse 14 Go à télécharger, ce qui dépasse la RTX 3060 12 Go. Ollama peut en décharger une partie sur le processeur, ce qui est bien plus lent. Pour cette carte, Qwen3 14B Q4_K_M (9,3 Go) est le bon choix — il laisse environ 2,7 Go pour le contexte.',
          },
          {
            q: 'Mistral Small 24B est-il meilleur que Qwen3 14B pour le coding ?',
            a: 'Nous n\'avons pas de benchmark de code comparable pour les deux modèles ; ne supposez donc pas que le plus grand est meilleur. Qwen2.5-Coder-14B-Instruct obtient 89,6 % sur HumanEval dans le rapport de Qwen (chiffre éditeur), tient dans 12 Go de VRAM et reste le choix pratique pour coder. Avec une carte de 16 Go, essayez Mistral Small 24B sur votre propre code avant de changer.',
          },
          {
            q: 'Quel modèle utiliser sur un GPU 16 Go comme la RTX 4080 ?',
            a: 'Mistral Small 3 en Q4_K_M (14 Go) se charge sur une carte 16 Go, mais il ne reste qu\'environ 2 Go pour le contexte. Dans le test de Glukhov, Mistral Small 3.2 (15 Go) avec 19 000 tokens de contexte demandait 19 Go et tournait à 18 % sur le processeur. Au MMLU, les modèles de base sont à égalité (80,7 contre 81,1) : gardez un contexte court ou prenez Qwen3 14B.',
          },
          {
            q: 'Comment Llama 3.1 8B se compare-t-il à Llama 3.2 ?',
            a: 'Llama 3.2 8B n\'a pas été publié — la série 3.2 a introduit uniquement les variantes 1B, 3B et multimodales 11B/90B. Llama 3.1 8B reste le modèle de référence 8B Llama standard. Pour un usage texte uniquement à 6–8 Go de VRAM, Llama 3.1 8B est notre choix parmi les trois modèles comparés ici.',
          },
          {
            q: 'Lequel de Mistral Small 24B, Qwen 14B et Llama 8B est le meilleur pour l\'appel d\'outils ?',
            a: 'Pour l\'appel d\'outils avec 12 Go de VRAM, prenez Qwen3 14B : c\'est le mieux classé des trois dans les données BFCL de Berkeley (41,03 en mode FC, contre 37,15 pour Mistral-Small-2506 et 25,83 pour Llama 3.1 8B en mode prompt) et il a atteint 0,971 en F1 dans le test de Docker. Il s\'agit de pourcentages de précision globale sur l\'ensemble des catégories BFCL ; l\'entrée Mistral-Small-2506 renvoie à la documentation de l\'API de Mistral, et non à une version locale pour Ollama. À partir de 16 Go, Mistral Small 3.2 est l\'option plus grande. Testez vos propres schémas d\'outils avant de vous fier à un score.',
          },
          {
            q: 'Faut-il utiliser Qwen 2.5 14B ou Qwen3 14B ?',
            a: 'Qwen3 14B, sauf si vous avez précisément besoin de Qwen2.5-Coder. Qwen3 14B est le modèle plus récent, ajoute un mode de réflexion activable, et sa fiche indique qu\'il surpasse Qwen2.5-Instruct en mode sans réflexion en mathématiques, code et raisonnement de bon sens. Il tient en 9,3 Go en Q4_K_M : les recommandations de cette page pour 12 Go de VRAM s\'appliquent. Qwen2.5 14B reste disponible sur Ollama : 9,0 Go à télécharger, fenêtre de contexte de 32K.',
          },
          {
            q: 'Existe-t-il un Mistral Small plus récent que la 3.1 ?',
            a: 'Oui. Mistral Small 3.2 (mi-2025) améliore le suivi des instructions et l\'appel de fonctions par rapport à la 3.1, à taille identique de 24B, avec des poids sous licence Apache 2.0. Mistral Small 4 (2026) est un modèle à mélange d\'experts de 119B de paramètres, avec environ 121 Go de poids : il ne tient pas sur une carte de 16 Go.',
          },
          {
            q: 'Existe-t-il un modèle Qwen 24B ?',
            a: 'Pas dans les bibliothèques Qwen d\'Ollama consultées le 20 décembre 2026. Qwen3 existe en 0,6B, 1,7B, 4B, 8B, 14B, 30B et 32B (plus 235B), et Qwen3.6 commence à 27B. Le modèle 24B de ce comparatif est Mistral Small ; les choix Qwen les plus proches sont le 14B pour les cartes 12 Go et le 30B (19 Go) pour les cartes 24 Go.',
          },
          {
            q: 'Lequel de ces modèles gère bien le français ?',
            a: 'Llama 3.1 prend officiellement en charge huit langues, dont le français. Qwen3 annonce plus de 100 langues. La fiche du modèle de base Mistral Small 3 indique 78,03 au MMLU en français ; testez les trois sur vos propres textes.',
          },
        ],
      },
      relatedReading: {
        title: 'Lectures associées',
        items: [
          '[Meilleurs modèles 14B pour le code](/fr/prompt-bites/best-14b-models-coding)',
          '[Qwen 14B vs Llama 3 8B : lequel tourne mieux en local ?](/fr/prompt-bites/qwen-14b-vs-llama-8b)',
          '[Qwen vs Llama vs Mistral : comparatif complet](/fr/local-llms/qwen-vs-llama-vs-mistral)',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Qwen3 Technical Report, Table 5 (arXiv 2505.09388)](https://arxiv.org/abs/2505.09388)',
          '[The Llama 3 Herd of Models (arXiv 2407.21783)](https://arxiv.org/abs/2407.21783)',
          '[Mistral-Small-24B-Base-2501 model card](https://huggingface.co/mistralai/Mistral-Small-24B-Base-2501)',
          '[Mistral-Small-3.2-24B-Instruct-2506 model card](https://huggingface.co/mistralai/Mistral-Small-3.2-24B-Instruct-2506)',
          '[Mistral-Small-4-119B-2603 model card](https://huggingface.co/mistralai/Mistral-Small-4-119B-2603)',
          '[Llama-3.1-8B model card](https://huggingface.co/meta-llama/Llama-3.1-8B)',
          '[Berkeley Function Calling Leaderboard data](https://gorilla.cs.berkeley.edu/data_overall.csv)',
          '[Docker blog: local LLM tool-calling evaluation](https://www.docker.com/blog/local-llm-tool-calling-a-practical-evaluation/)',
          '[Database Mart: Ollama benchmark on RTX 4090](https://www.databasemart.com/blog/ollama-gpu-benchmark-rtx4090)',
          '[Rost Glukhov: LLMs on a 16 GB GPU with Ollama](https://www.glukhov.org/llm-performance/benchmarks/choosing-best-llm-for-ollama-on-16gb-vram-gpu/)',
          '[Ollama docs: context length](https://docs.ollama.com/context-length)',
          '[Ollama: mistral-small](https://ollama.com/library/mistral-small)',
          '[Ollama: llama3.1](https://ollama.com/library/llama3.1)',
          '[Ollama: qwen3](https://ollama.com/library/qwen3)',
          '[Ollama: ministral-3](https://ollama.com/library/ministral-3)',
          '[Ollama: qwen3.5](https://ollama.com/library/qwen3.5)',
          '[Ollama: gemma4](https://ollama.com/library/gemma4)',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    theme: 'Model Comparisons',
    heroImage: '/images/mistral-small-24b-vs-qwen-14b-vs-llama-8b-overview-hero-ja.webp',
    title: 'Mistral Small 24B・Qwen3 14B・Llama 3.1 8B：ローカルでどれを動かすべきか？',
    seoTitle: 'Mistral・Qwen 14B・Llama 8B比較2026',
    metaDescription: 'ベンチマーク・ツール呼び出し・推論を比較。Llama 3.1 8Bは4.9 GB、Qwen3 14Bは9.3 GB、Mistral Small 24Bは14 GB。VRAMで選びます。',
    leadAnswerBlock: 'VRAM 12 GBならQwen3 14B、6〜8 GBならLlama 3.1 8Bです。16 GB以上では、より大きなMistral Small 24Bが選択肢になります。',
    publishDate: '2026-05-23',
    dateModified: '2026-12-20',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-20',
    quickAnswerTop: {
      ja: {
        question: 'Mistral Small 24B・Qwen3 14B・Llama 3.1 8B：ローカルでどれを動かすべきか？',
        answer: 'VRAMで選びます。6〜8 GBならLlama 3.1 8B（4.9 GB）、12 GBならQwen3 14B（9.3 GB）、16 GB以上ならMistral Small 24B（14 GB）です。ベースモデルのMMLUはQwen3 14BとMistral Small 3がほぼ同等です（81.1対80.7）。',
        bullets: [
          'Llama 3.1 8B Q4_K_M：4.9 GB、RTX 4090で約96 tok/s（Database Martの測定）、MMLU 66.7% — 6〜8 GBカード向け',
          'Qwen3 14B Q4_K_M：9.3 GB、RTX 4080 16 GBで約62 tok/s（Glukhov氏の測定）、MMLU 81.1% — 12 GBカード向け',
          'Mistral Small 3 24B Q4_K_M：14 GB、MMLU 80.7% — 16 GB以上向け。16 GBではコンテキストに制約があります',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Llama 3.1 8B（Q4_K_M）はダウンロード4.9 GBで、Database Martの測定ではRTX 4090で約96 tok/sでした。このグループで6 GBカードに使える唯一のモデルです',
          'Qwen3 14B（Q4_K_M）は9.3 GBで、MMLUは81.1%（ベースモデル）です。RTX 3060 12 GBやRTX 4070などの12 GBカードに合います',
          'Mistral Small 3 24B（Q4_K_M）は14 GBで、MMLUは80.7%（ベースモデル）です。16 GB以上が必要で、Mistral Small 3.1と3.2は15 GBです',
          '12 GBならQwen3 14B、コーディングならQwen2.5-Coder 14Bのようなコード特化14Bを。16 GB以上なら、より大きなモデルの選択肢としてMistral Small 24B。10 GB未満はLlama 3.1 8B。',
          '3モデルともOllamaでツール呼び出し対応と表示されています。Qwen3 14Bは切り替え可能な思考モードを備え、Mistral Small 3.2は関数呼び出しテンプレートを改訂し、Llama 3.1 8Bは単純な単一ツール呼び出しに最も軽量な選択肢です。',
        ],
      },
      body1: {
        title: 'VRAM要件：どのカードがどのモデルを動かせるか',
        content: [
          'この3モデルの選択は、主にVRAMで決まります。Q4_K_MのOllamaダウンロードは、Llama 3.1 8Bが4.9 GB、Qwen3 14Bが9.3 GB、Mistral Small 3 24B（mistral-small:24bタグ）が14 GBで、3.1と3.2は15 GBです。コンテキスト用のメモリが別に必要なため、目安は6〜8 GB（Llama 3.1 8B）、10〜12 GB（Qwen3 14B）、16 GB以上（Mistral Small）です。',
          '公開されている速度は条件がそろっていません。Database MartはRTX 4090でllama3.1:8bを95.51 tok/sと測定しています。Rost Glukhov氏はRTX 4080 16 GB、コンテキスト19,000トークンで、qwen3:14bが61.85 tok/s、mistral-small3.2:24bが18.51 tok/s（18%がCPU処理）と報告しています。PromptQuorumはこれらのテストを実施していません。RTX 3060 12 GBに収まるのはLlama 3.1 8BとQwen3 14Bのみで、Mistral SmallはCPU RAMへのあふれを避けるため16 GBカードが必要です。',
          'MMLUの差はVRAMの差より小さくなります。各社公表のベースモデル値では、Qwen3 14Bが81.1、Mistral Small 3 24Bが80.7で、どちらもLlama 3.1 8Bの66.7を約14ポイント上回ります。数値は異なるレポートと評価条件によるため、0.4ポイントの差は同等とみなしてください。',
          'コンテキスト長によって必要なカードが変わります。OllamaはVRAM 24 GiB未満では既定で4kトークンを使い、エージェントやコーディングツールには64,000以上を推奨しています。Glukhov氏の測定では19,000トークンでqwen3:14bが12 GBを使用したため、ollama psのPROCESSOR列が100% GPUになっているか確認してください。',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Q4_K_MのOllamaダウンロードは、Llama 3.1 8Bが4.9 GB、Qwen3 14Bが9.3 GB、Mistral Small 3 24Bが14 GBです。',
          },
          {
            type: 'plain-terms',
            text: 'VRAM 6〜8 GBならLlama 3.1 8B、12 GBならQwen3 14Bです。16 GB以上では、より大きなMistral Small 24Bが選択肢になります。',
          },
        ],
        columns: [
          'モデル',
          'ダウンロード (Q4_K_M)',
          '公開されている速度',
          'MMLU（ベース）',
          '最低GPU',
        ],
        rows: [
          { 'モデル': 'Llama 3.1 8B', 'ダウンロード (Q4_K_M)': '4.9 GB', '公開されている速度': '約96 tok/s（RTX 4090）', 'MMLU（ベース）': '66.7%', '最低GPU': 'RTX 2060 6 GB' },
          { 'モデル': 'Qwen3 14B', 'ダウンロード (Q4_K_M)': '9.3 GB', '公開されている速度': '約62 tok/s（RTX 4080）', 'MMLU（ベース）': '81.1%', '最低GPU': 'RTX 3060 12 GB' },
          { 'モデル': 'Mistral Small 3 24B', 'ダウンロード (Q4_K_M)': '14 GB', '公開されている速度': '3.2：約19 tok/s（4080、一部CPU）', 'MMLU（ベース）': '80.7%', '最低GPU': 'RTX 4080 16 GB' },
        ],
      },
      body2: {
        title: '品質対VRAM：各モデルが勝つ場面',
        content: [
          '<strong>VRAM効率ではLlama 3.1 8Bが有利です。</strong>Q4_K_Mで4.9 GBと、4kトークンのコンテキストウィンドウの余裕を残して6 GBカードに収まる唯一のモデルです。MMLUは66.7%で、Database Martの測定ではRTX 4090で約96 tok/sでした。限られたハードウェアでのチャット、簡単なコーディング質問、日常利用に適しています。',
          '<strong>Qwen3 14Bは12 GB VRAMで優位です。</strong>ベースモデルのMMLUは81.1で、Llama 3.1 8Bの66.7を上回り、一般的なコンシューマーGPUのクラスに収まります。12 GBカードでのコーディングには、Qwen2.5-Coder 14Bのようなコード特化14Bが実用的な選択です。関連記事の14Bコーディング比較をご覧ください。',
          '<strong>Mistral Small 24Bは、16 GBカード向けの大きなモデルの選択肢です。</strong>Mistral Small 3のベースモデルはMMLU 80.7でQwen3 14Bと同水準ですが、ダウンロードは9.3 GBではなく14 GBです。検討する理由はサイズの大きさであり、測定されたMMLUの優位ではないため、16 GBカードを割り当てる前に自分のプロンプトで両方を試してください。RTX 4090 24 GBではQ5やQ6のGGUFも収まる可能性がありますが、Ollamaのq8_0タグ（25 GB）は収まりません。',
          '14Bクラスの直接比較については、コーディングベンチマーク詳細を含む<a href="/ja/prompt-bites/qwen-14b-vs-llama-8b" class="text-primary hover:underline">Qwen 14B対Llama 8B</a>の比較をご覧ください。',
        ],
      },
      body3: {
        title: 'ツール呼び出しと推論：3モデルの比較',
        content: [
          '3モデルとも、Ollama経由でツール（関数）呼び出しに対応しています。llama3.1（8b）、qwen3（14bを含む）、mistral-smallのライブラリページにはいずれも「tools」タグが付いています。実用上の違いは、各モデルが正しいツールと引数をどれだけ確実に選べるか、そして回答前に推論できるかどうかです。',
          '<strong>推論。</strong>3モデルのうち思考モードを内蔵しているのはQwen3 14Bだけです。デフォルトで有効で、回答の前に推論ブロックを出力し、/no_thinkまたはenable_thinking=Falseで無効にできます。複数ステップの問題には有効ですが、ツール呼び出しのたびにトークン数とレイテンシが増えるため、エージェントのループでは思考をオフにして使うことが多くなります。Mistral Small 3.xとLlama 3.1 8Bは、別個の推論モードを持たず直接回答します。',
          '<strong>ツール呼び出し。</strong>Mistral Small 3.2はより堅牢な関数呼び出しテンプレートを備え、モデルカードによればMMLU Proで69.06%、HumanEval Plus（Pass@5）で92.90%です。Ollamaのmistral-small:24bタグはMistral Small 3（14 GB）で、3.2はmistral-small3.2という別タグ（15 GB）です。Berkeley Function Calling Leaderboardのデータファイル（V4、2026年12月20日確認）では、FCモードでQwen3-14Bが41.03、Mistral-Small-2506が37.15、プロンプトモードでLlama-3.1-8B-Instructが25.83です。これらはBFCLの全カテゴリを通した総合正解率（％）です。Mistral-Small-2506の項目のリンク先はMistralのAPIドキュメントであり、ローカルのOllamaビルドではありません。Llama 3.1 8BはOllama上で3モデル中最大のコンテキストウィンドウ（128K。Mistral Small 3は32K、Qwen3 14Bは40K）を持ちますが、8Bパラメータでは複数ステップのツール連鎖で信頼性が低い可能性があります。',
          '<strong>別のテスト。</strong>Dockerは2025年6月に、MacBook Pro M4 Maxでのツール選択評価を公開しました。F1スコアはqwen3:14b Q4_K_Mが0.971、llama3.1:8b Q4_K_Mが0.793で、Mistral Smallの結果は示されていません。同テストでQwen3 14Bは1回のやり取りに平均約142秒かかり、精度の代わりに待ち時間が増えています。リーダーボードの版や採点は変わります。PromptQuorumはどちらのテストも実施していません。',
          '<strong>新しいリリース。</strong>Mistral Small 4（2026年）は119Bパラメータ（1トークンあたりの有効分は6.5B）のMixture-of-Expertsモデルで、重みは約121 GBあり、一般向けGPU1枚の後継にはなりません。12 GBクラスでは、OllamaにMinistral 3 14B（9.1 GB、Apache 2.0、ツール対応、256Kコンテキスト）、Qwen3.5 9B（6.6 GB、ツールと思考に対応）、Gemma 4 12B（8.0 GB）が掲載されています。Qwen3.5に14Bサイズはなく、Qwen3.6は27B（18 GB）からです。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問：Mistral Small 24B vs Qwen 14B vs Llama 8B',
        faqs: [
          {
            q: 'Mistral Small 24BはRTX 3060 12 GBで動作しますか？',
            a: 'GPUだけには収まりません。Mistral Small 24BのQ4_K_Mは14 GBのダウンロードで、RTX 3060 12 GBを超えます。Ollamaは一部をCPUに割り当てられますが、速度は大きく低下します。そのカードにはQwen3 14B Q4_K_M（9.3 GB）が適切で、コンテキスト用に約2.7 GBの余裕が残ります。',
          },
          {
            q: 'Mistral Small 24BはコーディングでQwen3 14Bより優れていますか？',
            a: '両モデルを同条件で比較したコーディングのベンチマークはないため、大きいほうが優れていると決めつけないでください。Qwen2.5-Coder-14B-InstructはQwenのレポートでHumanEval 89.6%（各社公表値）で、12 GB VRAMに収まり、実用的なコーディングの選択肢です。16 GBカードなら、切り替える前にMistral Small 24Bを自分のコードで試してください。',
          },
          {
            q: 'RTX 4080のような16 GB GPUではどのモデルを使うべきですか？',
            a: 'Mistral Small 3のQ4_K_M（14 GB）は16 GBカードに読み込めますが、コンテキスト用は約2 GBしか残りません。Glukhov氏の測定では、15 GBのMistral Small 3.2は19,000トークンで19 GBを必要とし、18%がCPU処理になりました。MMLUはベースモデルで同等（80.7対81.1）なので、コンテキストを短く保つかQwen3 14Bを使ってください。',
          },
          {
            q: 'Llama 3.1 8BとLlama 3.2の違いは何ですか？',
            a: 'Llama 3.2 8Bはリリースされていません — 3.2シリーズは1B、3B、マルチモーダル11B/90Bバリアントのみを導入しました。Llama 3.1 8Bは標準的な8B Llamaリファレンスモデルのままです。6〜8 GB VRAMでのテキストのみの使用には、ここで比較した3モデルの中ではLlama 3.1 8Bを選びます。',
          },
          {
            q: 'ツール呼び出しにはMistral Small 24B、Qwen 14B、Llama 8Bのどれが最適ですか？',
            a: 'VRAM 12 GBでのツール呼び出しはQwen3 14Bを選びます。BerkeleyのBFCLデータで3モデル中最も高く（FCモードで41.03。Mistral-Small-2506は37.15、Llama 3.1 8Bはプロンプトモードで25.83）、DockerのテストではF1 0.971でした。これらはBFCLの全カテゴリを通した総合正解率（％）です。Mistral-Small-2506の項目のリンク先はMistralのAPIドキュメントであり、ローカルのOllamaビルドではありません。16 GB以上ならMistral Small 3.2がより大きな選択肢です。スコアに頼る前に、自分のツールスキーマで試してください。',
          },
          {
            q: 'Qwen 2.5 14BとQwen3 14Bのどちらを使うべきですか？',
            a: 'Qwen2.5-Coderが特に必要な場合を除き、Qwen3 14Bです。Qwen3 14Bはより新しいモデルで、切り替え可能な思考モードを備え、モデルカードでは非思考モードでも数学・コード・常識推論でQwen2.5-Instructを上回るとされています。Q4_K_Mで9.3 GBなので、このページの12 GB VRAMの目安がそのまま当てはまります。Qwen2.5 14BもOllamaで引き続き配布されており、ダウンロードは9.0 GB、コンテキストウィンドウは32Kです。',
          },
          {
            q: '3.1より新しいMistral Smallはありますか？',
            a: 'はい。Mistral Small 3.2（2025年中頃）は、同じ24Bサイズで3.1より指示追従と関数呼び出しが改善され、重みはApache 2.0です。Mistral Small 4（2026年）は119BのMixture-of-Expertsモデルで重みは約121 GBあり、16 GBカードには収まりません。',
          },
          {
            q: 'Qwenに24Bモデルはありますか？',
            a: '2026年12月20日に確認したOllamaのQwenライブラリにはありません。Qwen3は0.6B、1.7B、4B、8B、14B、30B、32B（ほかに235B）で、Qwen3.6は27Bからです。この比較の24BはMistral Smallです。近いQwenは、12 GBカードなら14B、24 GBカードなら30B（19 GB）です。',
          },
          {
            q: '日本語で使うならどのモデルですか？',
            a: 'Llama 3.1の公式対応言語は8つ（英語、ドイツ語、フランス語、イタリア語、ポルトガル語、ヒンディー語、スペイン語、タイ語）で、日本語は含まれません。Qwen3は100以上の言語への対応を掲げています。Mistral Small 3のベースモデルカードでは日本語MMLUが74.46です。自分の日本語の文章で試して選んでください。',
          },
        ],
      },
      relatedReading: {
        title: '関連記事',
        items: [
          '[コーディング向け最適14Bモデル](/ja/prompt-bites/best-14b-models-coding)',
          '[Qwen 14B対Llama 3 8B：ローカルでどちらが優れているか？](/ja/prompt-bites/qwen-14b-vs-llama-8b)',
          '[Qwen対Llama対Mistral：完全比較](/ja/local-llms/qwen-vs-llama-vs-mistral)',
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Qwen3 Technical Report, Table 5 (arXiv 2505.09388)](https://arxiv.org/abs/2505.09388)',
          '[The Llama 3 Herd of Models (arXiv 2407.21783)](https://arxiv.org/abs/2407.21783)',
          '[Mistral-Small-24B-Base-2501 model card](https://huggingface.co/mistralai/Mistral-Small-24B-Base-2501)',
          '[Mistral-Small-3.2-24B-Instruct-2506 model card](https://huggingface.co/mistralai/Mistral-Small-3.2-24B-Instruct-2506)',
          '[Mistral-Small-4-119B-2603 model card](https://huggingface.co/mistralai/Mistral-Small-4-119B-2603)',
          '[Llama-3.1-8B model card](https://huggingface.co/meta-llama/Llama-3.1-8B)',
          '[Berkeley Function Calling Leaderboard data](https://gorilla.cs.berkeley.edu/data_overall.csv)',
          '[Docker blog: local LLM tool-calling evaluation](https://www.docker.com/blog/local-llm-tool-calling-a-practical-evaluation/)',
          '[Database Mart: Ollama benchmark on RTX 4090](https://www.databasemart.com/blog/ollama-gpu-benchmark-rtx4090)',
          '[Rost Glukhov: LLMs on a 16 GB GPU with Ollama](https://www.glukhov.org/llm-performance/benchmarks/choosing-best-llm-for-ollama-on-16gb-vram-gpu/)',
          '[Ollama docs: context length](https://docs.ollama.com/context-length)',
          '[Ollama: mistral-small](https://ollama.com/library/mistral-small)',
          '[Ollama: llama3.1](https://ollama.com/library/llama3.1)',
          '[Ollama: qwen3](https://ollama.com/library/qwen3)',
          '[Ollama: ministral-3](https://ollama.com/library/ministral-3)',
          '[Ollama: qwen3.5](https://ollama.com/library/qwen3.5)',
          '[Ollama: gemma4](https://ollama.com/library/gemma4)',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    theme: 'Model Comparisons',
    heroImage: '/images/mistral-small-24b-vs-qwen-14b-vs-llama-8b-overview-hero-zh.webp',
    title: 'Mistral Small 24B 对比 Qwen3 14B 对比 Llama 3.1 8B：本地运行选哪个？',
    seoTitle: 'Mistral、Qwen 14B、Llama 8B对比2026',
    metaDescription: '对比基准测试、工具调用与推理：Llama 3.1 8B 为 4.9 GB，Qwen3 14B 为 9.3 GB，Mistral Small 24B 为 14 GB。按显存选择适合你的模型。',
    leadAnswerBlock: '12 GB 显存选 Qwen3 14B，6–8 GB 选 Llama 3.1 8B；16 GB 及以上可选体量更大的 Mistral Small 24B。',
    publishDate: '2026-05-23',
    dateModified: '2026-12-20',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-20',
    quickAnswerTop: {
      zh: {
        question: 'Mistral Small 24B 对比 Qwen3 14B 对比 Llama 3.1 8B：本地运行选哪个？',
        answer: '按显存选择：6–8 GB 用 Llama 3.1 8B（4.9 GB），12 GB 用 Qwen3 14B（9.3 GB），16 GB 以上用 Mistral Small 24B（14 GB）。基础模型的 MMLU 上，Qwen3 14B 与 Mistral Small 3 基本持平（81.1 对 80.7）。',
        bullets: [
          'Llama 3.1 8B Q4_K_M：4.9 GB，RTX 4090 上约 96 tok/s（Database Mart 测试），MMLU 66.7%——适合 6–8 GB 显卡',
          'Qwen3 14B Q4_K_M：9.3 GB，RTX 4080 16 GB 上约 62 tok/s（Glukhov 测试），MMLU 81.1%——适合 12 GB 显卡',
          'Mistral Small 3 24B Q4_K_M：14 GB，MMLU 80.7%——需要 16 GB 以上，16 GB 时上下文受限',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Llama 3.1 8B（Q4_K_M）下载为 4.9 GB，在 Database Mart 的测试中于 RTX 4090 上约 96 tok/s——该组中唯一适合 6 GB 显卡的模型',
          'Qwen3 14B（Q4_K_M）为 9.3 GB，MMLU 81.1%（基础模型）——适合 RTX 3060 12 GB、RTX 4070 等 12 GB 显卡',
          'Mistral Small 3 24B（Q4_K_M）为 14 GB，MMLU 80.7%（基础模型）——需要 16 GB 或以上；Mistral Small 3.1 和 3.2 为 15 GB',
          '12 GB 用 Qwen3 14B；编程可选 Qwen2.5-Coder 14B 这类代码专用 14B。16 GB 以上，Mistral Small 24B 是更大模型的选择。低于 10 GB：Llama 3.1 8B。',
          '三款模型在 Ollama 上均标注支持工具调用。Qwen3 14B 带有可切换的思考模式，Mistral Small 3.2 修订了函数调用模板，Llama 3.1 8B 是简单单工具调用中最轻量的选择。',
        ],
      },
      body1: {
        title: '显存要求：哪款显卡运行哪个模型',
        content: [
          '这三个模型之间的选择主要取决于显存。Q4_K_M 下的 Ollama 下载大小为：Llama 3.1 8B 4.9 GB，Qwen3 14B 9.3 GB，Mistral Small 3 24B（mistral-small:24b 标签）14 GB，3.1 和 3.2 为 15 GB。上下文还需额外显存，因此大致对应 6–8 GB（Llama 3.1 8B）、10–12 GB（Qwen3 14B）和 16 GB 以上（Mistral Small）。',
          '公开的速度数据测试条件并不一致。Database Mart 在 RTX 4090 上测得 llama3.1:8b 为 95.51 tok/s。Rost Glukhov 在 RTX 4080 16 GB、19,000 token 上下文下测得 qwen3:14b 为 61.85 tok/s，mistral-small3.2:24b 为 18.51 tok/s，且后者有 18% 在 CPU 上运行。PromptQuorum 并未运行这些测试。RTX 3060 12 GB 上只能放下 Llama 3.1 8B 和 Qwen3 14B；Mistral Small 需要 16 GB 显卡以避免溢出到 CPU 内存。',
          'MMLU 的差距小于显存的差距。按厂商公布的基础模型数据，Qwen3 14B 为 81.1，Mistral Small 3 24B 为 80.7，都比 Llama 3.1 8B 的 66.7 高约 14 分。这些数字来自不同的报告和评测设置，因此 0.4 分的差异应视为持平。',
          '上下文长度会影响需要哪张显卡。显存低于 24 GiB 时，Ollama 默认使用 4k token，并建议智能体和编程工具至少设为 64,000。在 Glukhov 的测试中，19,000 token 时 qwen3:14b 占用 12 GB，请用 ollama ps 确认 PROCESSOR 列显示 100% GPU。',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Q4_K_M 下的 Ollama 下载大小为：Llama 3.1 8B 4.9 GB，Qwen3 14B 9.3 GB，Mistral Small 3 24B 14 GB。',
          },
          {
            type: 'plain-terms',
            text: '6–8 GB 显存用 Llama 3.1 8B，12 GB 用 Qwen3 14B；16 GB 起可选体量更大的 Mistral Small 24B。',
          },
        ],
        columns: [
          '模型',
          '下载大小 (Q4_K_M)',
          '公开发布速度',
          'MMLU（基础）',
          '最低 GPU',
        ],
        rows: [
          { '模型': 'Llama 3.1 8B', '下载大小 (Q4_K_M)': '4.9 GB', '公开发布速度': '约 96 tok/s（RTX 4090）', 'MMLU（基础）': '66.7%', '最低 GPU': 'RTX 2060 6 GB' },
          { '模型': 'Qwen3 14B', '下载大小 (Q4_K_M)': '9.3 GB', '公开发布速度': '约 62 tok/s（RTX 4080）', 'MMLU（基础）': '81.1%', '最低 GPU': 'RTX 3060 12 GB' },
          { '模型': 'Mistral Small 3 24B', '下载大小 (Q4_K_M)': '14 GB', '公开发布速度': '3.2：约 19 tok/s（4080，部分 CPU）', 'MMLU（基础）': '80.7%', '最低 GPU': 'RTX 4080 16 GB' },
        ],
      },
      body2: {
        title: '质量对比显存：各模型的优势场景',
        content: [
          '<strong>Llama 3.1 8B 在显存效率上胜出。</strong>Q4_K_M 下仅 4.9 GB，是该组中唯一能装入 6 GB 显卡并为 4k token 上下文窗口留出余量的模型。MMLU 为 66.7%，在 Database Mart 的测试中于 RTX 4090 上约 96 tok/s。适合在受限硬件上聊天、处理简单编程问题和日常使用。',
          '<strong>Qwen3 14B 在 12 GB 显存下胜出。</strong>其基础模型 MMLU 为 81.1，高于 Llama 3.1 8B 的 66.7，并适合常见的消费级 GPU 档次。在 12 GB 显卡上编程，Qwen2.5-Coder 14B 这类代码专用 14B 是务实之选；请参阅相关阅读中的 14B 编程对比。',
          '<strong>Mistral Small 24B 是 16 GB 显卡上更大模型的选择。</strong>Mistral Small 3 基础模型的 MMLU 为 80.7，与 Qwen3 14B 持平，但下载为 14 GB 而非 9.3 GB。考虑它的理由是体量更大，而不是实测的 MMLU 领先，因此在投入 16 GB 显卡之前，请用你自己的提示词测试两者。在 RTX 4090 24 GB 上，Q5 或 Q6 的 GGUF 也可能放得下；Ollama 的 q8_0 标签（25 GB）则放不下。',
          '关于 14B 级直接比较，请参阅<a href="/zh/prompt-bites/qwen-14b-vs-llama-8b" class="text-primary hover:underline">Qwen 14B 对比 Llama 8B</a>比较，其中包含编程基准测试详情。',
        ],
      },
      body3: {
        title: '工具调用与推理：三款模型如何对比',
        content: [
          '三款模型通过 Ollama 运行时都支持工具（函数）调用：llama3.1（8b）、qwen3（含 14b）和 mistral-small 的模型库页面均带有“tools”标签。实际差异在于各模型选对工具和参数的可靠程度，以及能否在回答前先推理。',
          '<strong>推理。</strong>三款模型中只有 Qwen3 14B 内置思考模式：默认开启，在回答前输出推理块，可用 /no_think 或 enable_thinking=False 关闭。这有助于多步问题，但每次工具调用都会增加 token 与延迟，因此智能体循环通常关闭思考运行。Mistral Small 3.x 与 Llama 3.1 8B 直接作答，没有单独的推理模式。',
          '<strong>工具调用。</strong>Mistral Small 3.2 带来更稳健的函数调用模板，据其模型卡，MMLU Pro 为 69.06%，HumanEval Plus（Pass@5）为 92.90%。Ollama 的 mistral-small:24b 标签是 Mistral Small 3（14 GB），3.2 使用单独的 mistral-small3.2 标签（15 GB）。在 Berkeley Function Calling Leaderboard 的数据文件中（V4，2026 年 12 月 20 日查阅），FC 模式下 Qwen3-14B 为 41.03、Mistral-Small-2506 为 37.15，提示模式下 Llama-3.1-8B-Instruct 为 25.83。这些是覆盖 BFCL 全部类别的总体准确率百分比；Mistral-Small-2506 条目链接到 Mistral 的 API 文档，而非本地 Ollama 版本。Llama 3.1 8B 在 Ollama 上拥有三者中最大的上下文窗口（128K，Mistral Small 3 为 32K，Qwen3 14B 为 40K），但 8B 参数在多步工具链上可能不够可靠。',
          '<strong>另一项测试。</strong>Docker 于 2025 年 6 月发布了在 MacBook Pro M4 Max 上进行的工具选择评测：qwen3:14b Q4_K_M 的 F1 为 0.971，llama3.1:8b Q4_K_M 为 0.793，未给出 Mistral Small 的结果。该测试中 Qwen3 14B 平均每次交互约需 142 秒，准确度是以延迟换来的。榜单版本和评分会变化，且 PromptQuorum 并未运行这两项测试。',
          '<strong>较新的发布。</strong>Mistral Small 4（2026 年）是 119B 参数的混合专家模型，每个 token 激活 6.5B，权重约 121 GB，因此不是单张消费级显卡的后继。12 GB 档方面，Ollama 现已列出 Ministral 3 14B（9.1 GB，Apache 2.0，支持工具，256K 上下文）、Qwen3.5 9B（6.6 GB，支持工具和思考）和 Gemma 4 12B（8.0 GB）。Qwen3.5 没有 14B 规格，Qwen3.6 从 27B（18 GB）起步。',
        ],
      },
      faq: {
        id: 'faq',
        title: '快速解答：Mistral Small 24B vs Qwen 14B vs Llama 8B',
        faqs: [
          {
            q: 'Mistral Small 24B 能在 RTX 3060 12 GB 上运行吗？',
            a: '无法完全放在 GPU 上。Mistral Small 24B 的 Q4_K_M 下载为 14 GB，超过 RTX 3060 12 GB。Ollama 可以将一部分卸载到 CPU，但速度会慢很多。对这张显卡，Qwen3 14B Q4_K_M（9.3 GB）是正确选择，可为上下文留出约 2.7 GB。',
          },
          {
            q: 'Mistral Small 24B 在编程方面比 Qwen3 14B 更好吗？',
            a: '我们没有两款模型同条件的编程基准，所以不要认为更大的就更好。Qwen2.5-Coder-14B-Instruct 在 Qwen 的报告中 HumanEval 为 89.6%（厂商公布），可放入 12 GB 显存，是实用的编程选择。若有 16 GB 显卡，换用前请先用自己的代码试试 Mistral Small 24B。',
          },
          {
            q: '在 RTX 4080 等 16 GB GPU 上应该使用哪个模型？',
            a: 'Mistral Small 3 的 Q4_K_M（14 GB）能在 16 GB 显卡上加载，但留给上下文的只有约 2 GB。在 Glukhov 的测试中，15 GB 的 Mistral Small 3.2 在 19,000 token 上下文下需要 19 GB，有 18% 在 CPU 上运行。基础模型的 MMLU 持平（80.7 对 81.1），因此请缩短上下文或改用 Qwen3 14B。',
          },
          {
            q: 'Llama 3.1 8B 与 Llama 3.2 有何区别？',
            a: 'Llama 3.2 8B 并未发布——3.2 系列仅引入了 1B、3B 以及多模态 11B/90B 变体。Llama 3.1 8B 仍是标准的 8B Llama 参考模型。对于 6–8 GB 显存的纯文本使用，在本文比较的三款模型中，我们选择 Llama 3.1 8B。',
          },
          {
            q: 'Mistral Small 24B、Qwen 14B 和 Llama 8B 中，哪个工具调用最好？',
            a: '12 GB 显存做工具调用请用 Qwen3 14B：在 Berkeley BFCL 数据中它是三者最高（FC 模式 41.03；Mistral-Small-2506 为 37.15，Llama 3.1 8B 提示模式为 25.83），在 Docker 的测试中 F1 达 0.971。这些是覆盖 BFCL 全部类别的总体准确率百分比；Mistral-Small-2506 条目链接到 Mistral 的 API 文档，而非本地 Ollama 版本。16 GB 以上，Mistral Small 3.2 是更大的选择。依赖任何分数之前，请先用自己的工具模式测试。',
          },
          {
            q: '应该用 Qwen 2.5 14B 还是 Qwen3 14B？',
            a: '选 Qwen3 14B，除非你明确需要 Qwen2.5-Coder。Qwen3 14B 是较新的模型，带有可切换的思考模式，其模型卡称在非思考模式下于数学、代码和常识推理上优于 Qwen2.5-Instruct。它在 Q4_K_M 下占 9.3 GB，因此本页针对 12 GB 显存的建议同样适用。Qwen2.5 14B 仍在 Ollama 上提供，下载 9.0 GB，上下文窗口 32K。',
          },
          {
            q: '有比 3.1 更新的 Mistral Small 吗？',
            a: '有。Mistral Small 3.2（2025 年中）在同为 24B 的规模下，指令遵循和函数调用优于 3.1，权重采用 Apache 2.0 许可。Mistral Small 4（2026 年）是 119B 混合专家模型，权重约 121 GB，无法放入 16 GB 显卡。',
          },
          {
            q: 'Qwen 有 24B 的模型吗？',
            a: '2026 年 12 月 20 日查阅的 Ollama Qwen 模型库中没有。Qwen3 提供 0.6B、1.7B、4B、8B、14B、30B 和 32B（另有 235B），Qwen3.6 从 27B 起步。本对比中的 24B 模型是 Mistral Small；最接近的 Qwen 选择是 12 GB 显卡用 14B，24 GB 显卡用 30B（19 GB）。',
          },
          {
            q: '用中文时哪个模型更合适？',
            a: 'Llama 3.1 官方支持八种语言（英语、德语、法语、意大利语、葡萄牙语、印地语、西班牙语、泰语），不包括中文。Qwen3 称支持 100 多种语言。Mistral Small 3 基础模型卡给出的中文 MMLU 为 70.35。请用自己的中文内容测试后再选。',
          },
        ],
      },
      relatedReading: {
        title: '相关阅读',
        items: [
          '[编程最佳14B模型](/zh/prompt-bites/best-14b-models-coding)',
          '[Qwen 14B 对比 Llama 3 8B：哪款本地运行更好？](/zh/prompt-bites/qwen-14b-vs-llama-8b)',
          '[Qwen 对比 Llama 对比 Mistral：完整对比](/zh/local-llms/qwen-vs-llama-vs-mistral)',
        ],
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[Qwen3 Technical Report, Table 5 (arXiv 2505.09388)](https://arxiv.org/abs/2505.09388)',
          '[The Llama 3 Herd of Models (arXiv 2407.21783)](https://arxiv.org/abs/2407.21783)',
          '[Mistral-Small-24B-Base-2501 model card](https://huggingface.co/mistralai/Mistral-Small-24B-Base-2501)',
          '[Mistral-Small-3.2-24B-Instruct-2506 model card](https://huggingface.co/mistralai/Mistral-Small-3.2-24B-Instruct-2506)',
          '[Mistral-Small-4-119B-2603 model card](https://huggingface.co/mistralai/Mistral-Small-4-119B-2603)',
          '[Llama-3.1-8B model card](https://huggingface.co/meta-llama/Llama-3.1-8B)',
          '[Berkeley Function Calling Leaderboard data](https://gorilla.cs.berkeley.edu/data_overall.csv)',
          '[Docker blog: local LLM tool-calling evaluation](https://www.docker.com/blog/local-llm-tool-calling-a-practical-evaluation/)',
          '[Database Mart: Ollama benchmark on RTX 4090](https://www.databasemart.com/blog/ollama-gpu-benchmark-rtx4090)',
          '[Rost Glukhov: LLMs on a 16 GB GPU with Ollama](https://www.glukhov.org/llm-performance/benchmarks/choosing-best-llm-for-ollama-on-16gb-vram-gpu/)',
          '[Ollama docs: context length](https://docs.ollama.com/context-length)',
          '[Ollama: mistral-small](https://ollama.com/library/mistral-small)',
          '[Ollama: llama3.1](https://ollama.com/library/llama3.1)',
          '[Ollama: qwen3](https://ollama.com/library/qwen3)',
          '[Ollama: ministral-3](https://ollama.com/library/ministral-3)',
          '[Ollama: qwen3.5](https://ollama.com/library/qwen3.5)',
          '[Ollama: gemma4](https://ollama.com/library/gemma4)',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    theme: 'Model Comparisons',
    heroImage: '/images/mistral-small-24b-vs-qwen-14b-vs-llama-8b-overview-hero-pt.webp',
    title: 'Mistral Small 24B vs Qwen3 14B vs Llama 3.1 8B: qual rodar localmente?',
    seoTitle: 'Mistral 24B vs Qwen 14B vs Llama 8B: benchmarks 2026',
    metaDescription: 'Benchmarks, tool calling e raciocínio comparados: Llama 3.1 8B (4,9 GB), Qwen3 14B (9,3 GB), Mistral Small 24B (14 GB). Escolha pela sua VRAM.',
    leadAnswerBlock: 'Com 12 GB de VRAM, use o Qwen3 14B; com 6–8 GB, o Llama 3.1 8B; a partir de 16 GB, o Mistral Small 24B é a opção maior.',
    publishDate: '2026-05-23',
    dateModified: '2026-12-20',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-20',
    quickAnswerTop: {
      pt: {
        question: 'Mistral Small 24B vs Qwen3 14B vs Llama 3.1 8B: qual devo rodar localmente?',
        answer: 'Escolha pela VRAM: Llama 3.1 8B (4,9 GB) para 6–8 GB, Qwen3 14B (9,3 GB) para 12 GB e Mistral Small 24B (14 GB) a partir de 16 GB. Qwen3 14B e Mistral Small 3 empatam na prática no MMLU de modelo base (81,1 contra 80,7).',
        bullets: [
          'Llama 3.1 8B Q4_K_M: 4,9 GB, ~96 tok/s na RTX 4090 (teste da Database Mart), MMLU 66,7% — para placas de 6–8 GB',
          'Qwen3 14B Q4_K_M: 9,3 GB, ~62 tok/s na RTX 4080 16 GB (teste de Glukhov), MMLU 81,1% — para placas de 12 GB',
          'Mistral Small 3 24B Q4_K_M: 14 GB, MMLU 80,7% — a partir de 16 GB, com contexto limitado em 16 GB',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Llama 3.1 8B em Q4_K_M é um download de 4,9 GB e chegou a ~96 tok/s em uma RTX 4090 em um teste da Database Mart — o único modelo do grupo para placas de 6 GB',
          'Qwen3 14B em Q4_K_M ocupa 9,3 GB e marca 81,1% no MMLU (modelo base) — adequado a placas de 12 GB como RTX 3060 12 GB ou RTX 4070',
          'Mistral Small 3 24B em Q4_K_M ocupa 14 GB e alcança 80,7% no MMLU (modelo base) — exige 16 GB ou mais; Mistral Small 3.1 e 3.2 ocupam 15 GB',
          'Com 12 GB, use o Qwen3 14B; para programar, um 14B especializado como o Qwen2.5-Coder 14B. Com 16 GB ou mais, o Mistral Small 24B é a opção do modelo maior. Abaixo de 10 GB: Llama 3.1 8B.',
          'Os três modelos listam chamadas de ferramentas no Ollama. O Qwen3 14B traz um modo de raciocínio alternável, o Mistral Small 3.2 revisou seu template de function calling e o Llama 3.1 8B é a opção mais leve para chamadas simples a uma única ferramenta.',
        ],
      },
      body1: {
        title: 'Requisitos de VRAM: qual placa roda qual modelo',
        content: [
          'A escolha entre esses três modelos é principalmente uma questão de VRAM. Em Q4_K_M, os downloads do Ollama são 4,9 GB para o Llama 3.1 8B, 9,3 GB para o Qwen3 14B e 14 GB para o Mistral Small 3 24B (tag mistral-small:24b; 3.1 e 3.2 ocupam 15 GB). A memória do contexto vem por cima: placas de 6–8 GB (Llama 3.1 8B), 10–12 GB (Qwen3 14B) e 16 GB ou mais (Mistral Small).',
          'As velocidades publicadas não são diretamente comparáveis. A Database Mart mediu 95,51 tok/s para llama3.1:8b em uma RTX 4090. Rost Glukhov mediu, em uma RTX 4080 de 16 GB com 19.000 tokens de contexto, 61,85 tok/s para qwen3:14b e 18,51 tok/s para mistral-small3.2:24b, que rodou 18% na CPU. A PromptQuorum não executou esses testes. Em uma RTX 3060 de 12 GB, só Llama 3.1 8B e Qwen3 14B cabem; o Mistral Small exige uma placa de 16 GB para não transbordar para a RAM da CPU.',
          'A diferença no MMLU é menor que a diferença de VRAM. Nos números de modelos base divulgados pelos fabricantes, o Qwen3 14B marca 81,1 e o Mistral Small 3 24B 80,7, ambos cerca de 14 pontos acima do Llama 3.1 8B (66,7). Os números vêm de relatórios e protocolos diferentes, então a diferença de 0,4 ponto deve ser tratada como empate.',
          'O tamanho do contexto pode decidir qual placa basta. Abaixo de 24 GiB de VRAM, o Ollama usa 4k tokens por padrão e recomenda pelo menos 64.000 para agentes e ferramentas de programação. Com 19.000 tokens, o qwen3:14b usou 12 GB no teste de Glukhov; confira com ollama ps se a coluna PROCESSOR mostra 100% GPU.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Em Q4_K_M, os downloads do Ollama são 4,9 GB para o Llama 3.1 8B, 9,3 GB para o Qwen3 14B e 14 GB para o Mistral Small 3 24B.',
          },
          {
            type: 'plain-terms',
            text: 'Com 6–8 GB de VRAM, use o Llama 3.1 8B; com 12 GB, o Qwen3 14B; a partir de 16 GB, o Mistral Small 24B é a opção maior.',
          },
        ],
        columns: [
          'Modelo',
          'Download (Q4_K_M)',
          'Velocidade publicada',
          'MMLU (base)',
          'GPU mínima',
        ],
        rows: [
          { 'Modelo': 'Llama 3.1 8B', 'Download (Q4_K_M)': '4,9 GB', 'Velocidade publicada': '~96 tok/s (RTX 4090)', 'MMLU (base)': '66,7%', 'GPU mínima': 'RTX 2060 6 GB' },
          { 'Modelo': 'Qwen3 14B', 'Download (Q4_K_M)': '9,3 GB', 'Velocidade publicada': '~62 tok/s (RTX 4080)', 'MMLU (base)': '81,1%', 'GPU mínima': 'RTX 3060 12 GB' },
          { 'Modelo': 'Mistral Small 3 24B', 'Download (Q4_K_M)': '14 GB', 'Velocidade publicada': '3.2: ~19 tok/s (4080, parte CPU)', 'MMLU (base)': '80,7%', 'GPU mínima': 'RTX 4080 16 GB' },
        ],
      },
      body2: {
        title: 'Qualidade vs VRAM: quando cada modelo ganha',
        content: [
          '<strong>O Llama 3.1 8B vence em eficiência de VRAM.</strong> Com 4,9 GB em Q4_K_M, é o único modelo deste grupo que cabe em uma placa de 6 GB com margem para uma janela de contexto de 4k tokens. Marca 66,7% no MMLU e rodou a cerca de 96 tok/s em uma RTX 4090 no teste da Database Mart. Para chat, pedidos rápidos de código e uso diário em hardware limitado, é a escolha certa.',
          '<strong>O Qwen3 14B vence com 12 GB de VRAM.</strong> Seu modelo base marca 81,1 no MMLU contra 66,7 do Llama 3.1 8B e cabe em uma faixa comum de GPU de consumo. Para programar com uma placa de 12 GB, um 14B especializado como o Qwen2.5-Coder 14B é a escolha prática; veja a comparação de 14B para código em Leituras relacionadas.',
          '<strong>O Mistral Small 24B é a opção do modelo maior para placas de 16 GB.</strong> O modelo base Mistral Small 3 marca 80,7 no MMLU, no mesmo nível do Qwen3 14B, com download de 14 GB em vez de 9,3 GB. O tamanho extra é o motivo para considerá-lo, não uma vantagem medida no MMLU; teste os dois com seus próprios prompts antes de reservar uma placa de 16 GB. Em uma RTX 4090 de 24 GB, um GGUF Q5 ou Q6 também pode caber; a tag q8_0 do Ollama (25 GB) não cabe.',
          'Para uma comparação direta da classe 14B, consulte a comparação <a href="/pt/prompt-bites/qwen-14b-vs-llama-8b" class="text-primary hover:underline">Qwen 14B vs Llama 8B</a>, que inclui detalhes de benchmarks de codificação.',
        ],
      },
      body3: {
        title: 'Tool calling e raciocínio: como os três modelos se comparam',
        content: [
          'Os três modelos oferecem suporte a tool calling (chamada de funções) quando servidos pelo Ollama: as páginas da biblioteca de llama3.1 (8b), qwen3 (incluindo 14b) e mistral-small trazem a tag "tools". As diferenças práticas estão na confiabilidade com que cada modelo escolhe a ferramenta e os argumentos certos e em poder ou não raciocinar antes de responder.',
          '<strong>Raciocínio.</strong> O Qwen3 14B é o único dos três com modo de pensamento embutido: vem ativado por padrão, escreve um bloco de raciocínio antes da resposta e pode ser desligado com /no_think ou enable_thinking=False. Isso ajuda em problemas de vários passos, mas acrescenta tokens e latência a cada chamada de ferramenta, por isso laços de agentes costumam rodá-lo sem pensamento. Mistral Small 3.x e Llama 3.1 8B respondem diretamente, sem modo de raciocínio separado.',
          '<strong>Tool calling.</strong> O Mistral Small 3.2 traz um template de function calling mais robusto e, segundo seu model card, marca 69,06% no MMLU Pro e 92,90% no HumanEval Plus (Pass@5). A tag mistral-small:24b do Ollama é o Mistral Small 3 (14 GB); a 3.2 tem tag própria, mistral-small3.2 (15 GB). No arquivo de dados do Berkeley Function Calling Leaderboard (V4, consultado em 20 de dezembro de 2026), o Qwen3-14B marca 41,03 e o Mistral-Small-2506 37,15 no modo FC, e o Llama-3.1-8B-Instruct 25,83 no modo prompt. São percentuais de acurácia geral em todas as categorias do BFCL; a entrada Mistral-Small-2506 aponta para a documentação da API da Mistral, não para uma versão local no Ollama. O Llama 3.1 8B tem a maior janela de contexto dos três no Ollama (128K contra 32K do Mistral Small 3 e 40K do Qwen3 14B), mas com 8B parâmetros tende a ser menos confiável em cadeias de ferramentas de vários passos.',
          '<strong>Outro teste.</strong> A Docker publicou em junho de 2025 uma avaliação de escolha de ferramentas em um MacBook Pro M4 Max: o qwen3:14b Q4_K_M chegou a F1 de 0,971 e o llama3.1:8b Q4_K_M a 0,793, sem resultado informado para o Mistral Small. Ali o Qwen3 14B levou em média cerca de 142 segundos por interação, ou seja, a precisão custou latência. Versões e pontuações de rankings mudam, e a PromptQuorum não executou nenhum dos dois testes.',
          '<strong>Lançamentos mais recentes.</strong> O Mistral Small 4 (2026) é um modelo de mistura de especialistas com 119B parâmetros, 6,5B ativados por token e cerca de 121 GB de pesos, portanto não é um sucessor para uma única GPU de consumo. Na classe de 12 GB, o Ollama agora lista o Ministral 3 14B (9,1 GB, Apache 2.0, ferramentas, contexto de 256K), o Qwen3.5 9B (6,6 GB, ferramentas e raciocínio) e o Gemma 4 12B (8,0 GB). O Qwen3.5 não tem tamanho de 14B, e o Qwen3.6 começa em 27B (18 GB).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respostas rápidas: Mistral Small 24B vs Qwen 14B vs Llama 8B',
        faqs: [
          {
            q: 'Mistral Small 24B consegue rodar em uma RTX 3060 12 GB?',
            a: 'Não por inteiro na GPU. O Mistral Small 24B em Q4_K_M é um download de 14 GB e excede a RTX 3060 de 12 GB. O Ollama pode descarregar parte dele para a CPU, o que é muito mais lento. Para essa placa, o Qwen3 14B Q4_K_M (9,3 GB) é a escolha correta — deixa cerca de 2,7 GB para o contexto.',
          },
          {
            q: 'Mistral Small 24B é melhor que Qwen3 14B para codificação?',
            a: 'Não temos um benchmark de código comparável para os dois modelos, então não presuma que o maior é melhor. O Qwen2.5-Coder-14B-Instruct marca 89,6% no HumanEval no relatório da Qwen (número do fabricante), cabe em 12 GB de VRAM e é a escolha prática para programar. Com uma placa de 16 GB, teste o Mistral Small 24B no seu próprio código antes de trocar.',
          },
          {
            q: 'Qual modelo devo usar em uma GPU de 16 GB como a RTX 4080?',
            a: 'O Mistral Small 3 em Q4_K_M (14 GB) carrega em uma placa de 16 GB, mas sobram apenas cerca de 2 GB para o contexto. No teste de Glukhov, o Mistral Small 3.2 (15 GB) com 19.000 tokens de contexto precisou de 19 GB e rodou 18% na CPU. No MMLU os modelos base empatam (80,7 contra 81,1); mantenha o contexto curto ou use o Qwen3 14B.',
          },
          {
            q: 'Como o Llama 3.1 8B se compara ao Llama 3.2?',
            a: 'Llama 3.2 8B não foi lançado — a série 3.2 introduziu apenas as variantes 1B, 3B e multimodais 11B/90B. Llama 3.1 8B continua sendo o modelo de referência 8B padrão do Llama. Para uso apenas de texto com 6–8 GB de VRAM, Llama 3.1 8B é a nossa escolha entre os três modelos comparados aqui.',
          },
          {
            q: 'Qual é o melhor para tool calling: Mistral Small 24B, Qwen 14B ou Llama 8B?',
            a: 'Para tool calling com 12 GB de VRAM, use o Qwen3 14B: é o mais bem pontuado dos três nos dados BFCL de Berkeley (41,03 no modo FC, contra 37,15 do Mistral-Small-2506 e 25,83 do Llama 3.1 8B no modo prompt) e chegou a F1 de 0,971 no teste da Docker. São percentuais de acurácia geral em todas as categorias do BFCL; a entrada Mistral-Small-2506 aponta para a documentação da API da Mistral, não para uma versão local no Ollama. A partir de 16 GB, o Mistral Small 3.2 é a opção maior. Teste seus próprios esquemas de ferramentas antes de confiar em qualquer pontuação.',
          },
          {
            q: 'Devo usar o Qwen 2.5 14B ou o Qwen3 14B?',
            a: 'O Qwen3 14B, a menos que você precise especificamente do Qwen2.5-Coder. O Qwen3 14B é o modelo mais novo, traz um modo de pensamento alternável e seu model card afirma que supera o Qwen2.5-Instruct no modo sem pensamento em matemática, código e raciocínio de senso comum. Ele usa 9,3 GB em Q4_K_M, então vale a orientação de 12 GB de VRAM desta página. O Qwen2.5 14B continua no Ollama como download de 9,0 GB com janela de contexto de 32K.',
          },
          {
            q: 'Existe um Mistral Small mais novo que o 3.1?',
            a: 'Sim. O Mistral Small 3.2 (meados de 2025) melhora o seguimento de instruções e o function calling em relação ao 3.1, no mesmo tamanho de 24B e com pesos Apache 2.0. O Mistral Small 4 (2026) é um modelo de mistura de especialistas com 119B parâmetros e cerca de 121 GB de pesos, portanto não cabe em uma placa de 16 GB.',
          },
          {
            q: 'Existe um modelo Qwen de 24B?',
            a: 'Não nas bibliotecas Qwen do Ollama consultadas em 20 de dezembro de 2026. O Qwen3 vem em 0,6B, 1,7B, 4B, 8B, 14B, 30B e 32B (além de 235B), e o Qwen3.6 começa em 27B. O modelo de 24B desta comparação é o Mistral Small; as opções Qwen mais próximas são 14B para placas de 12 GB e 30B (19 GB) para placas de 24 GB.',
          },
          {
            q: 'Qual desses modelos serve para português?',
            a: 'O Llama 3.1 oferece suporte oficial a oito idiomas, entre eles o português. O Qwen3 declara mais de 100 idiomas. O model card do Mistral Small 3 cita o português entre os idiomas suportados, mas não traz um MMLU em português; teste os três com seus próprios textos.',
          },
        ],
      },
      relatedReading: {
        title: 'Leituras relacionadas',
        items: [
          '[Melhores modelos 14B para programação](/pt/prompt-bites/best-14b-models-coding)',
          '[Qwen 14B vs Llama 3 8B: qual funciona melhor localmente?](/pt/prompt-bites/qwen-14b-vs-llama-8b)',
          '[Qwen vs Llama vs Mistral: comparação completa](/pt/local-llms/qwen-vs-llama-vs-mistral)',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Qwen3 Technical Report, Table 5 (arXiv 2505.09388)](https://arxiv.org/abs/2505.09388)',
          '[The Llama 3 Herd of Models (arXiv 2407.21783)](https://arxiv.org/abs/2407.21783)',
          '[Mistral-Small-24B-Base-2501 model card](https://huggingface.co/mistralai/Mistral-Small-24B-Base-2501)',
          '[Mistral-Small-3.2-24B-Instruct-2506 model card](https://huggingface.co/mistralai/Mistral-Small-3.2-24B-Instruct-2506)',
          '[Mistral-Small-4-119B-2603 model card](https://huggingface.co/mistralai/Mistral-Small-4-119B-2603)',
          '[Llama-3.1-8B model card](https://huggingface.co/meta-llama/Llama-3.1-8B)',
          '[Berkeley Function Calling Leaderboard data](https://gorilla.cs.berkeley.edu/data_overall.csv)',
          '[Docker blog: local LLM tool-calling evaluation](https://www.docker.com/blog/local-llm-tool-calling-a-practical-evaluation/)',
          '[Database Mart: Ollama benchmark on RTX 4090](https://www.databasemart.com/blog/ollama-gpu-benchmark-rtx4090)',
          '[Rost Glukhov: LLMs on a 16 GB GPU with Ollama](https://www.glukhov.org/llm-performance/benchmarks/choosing-best-llm-for-ollama-on-16gb-vram-gpu/)',
          '[Ollama docs: context length](https://docs.ollama.com/context-length)',
          '[Ollama: mistral-small](https://ollama.com/library/mistral-small)',
          '[Ollama: llama3.1](https://ollama.com/library/llama3.1)',
          '[Ollama: qwen3](https://ollama.com/library/qwen3)',
          '[Ollama: ministral-3](https://ollama.com/library/ministral-3)',
          '[Ollama: qwen3.5](https://ollama.com/library/qwen3.5)',
          '[Ollama: gemma4](https://ollama.com/library/gemma4)',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    theme: 'Model Comparisons',
    heroImage: '/images/mistral-small-24b-vs-qwen-14b-vs-llama-8b-overview-hero-es.webp',
    title: 'Mistral Small 24B vs Qwen3 14B vs Llama 3.1 8B: ¿cuál ejecutar en local?',
    seoTitle: 'Mistral 24B vs Qwen 14B vs Llama 8B: benchmarks 2026',
    metaDescription: 'Benchmarks, tool calling y razonamiento comparados: Llama 3.1 8B (4,9 GB), Qwen3 14B (9,3 GB), Mistral Small 24B (14 GB). Elige según tu VRAM.',
    leadAnswerBlock: 'Con 12 GB de VRAM usa Qwen3 14B; con 6–8 GB, Llama 3.1 8B; desde 16 GB, Mistral Small 24B es la opción del modelo más grande.',
    publishDate: '2026-05-23',
    dateModified: '2026-12-20',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-20',
    quickAnswerTop: {
      es: {
        question: 'Mistral Small 24B vs Qwen3 14B vs Llama 3.1 8B: ¿cuál debo ejecutar en local?',
        answer: 'Elige por VRAM: Llama 3.1 8B (4,9 GB) para 6–8 GB, Qwen3 14B (9,3 GB) para 12 GB y Mistral Small 24B (14 GB) desde 16 GB. Qwen3 14B y Mistral Small 3 empatan en la práctica en MMLU de modelo base (81,1 frente a 80,7).',
        bullets: [
          'Llama 3.1 8B Q4_K_M: 4,9 GB, ~96 tok/s en RTX 4090 (prueba de Database Mart), MMLU 66,7% — para tarjetas de 6–8 GB',
          'Qwen3 14B Q4_K_M: 9,3 GB, ~62 tok/s en RTX 4080 16 GB (prueba de Glukhov), MMLU 81,1% — para tarjetas de 12 GB',
          'Mistral Small 3 24B Q4_K_M: 14 GB, MMLU 80,7% — desde 16 GB, con contexto limitado en 16 GB',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Llama 3.1 8B en Q4_K_M es una descarga de 4,9 GB y alcanzó ~96 tok/s en una RTX 4090 en una prueba de Database Mart — el único modelo del grupo para tarjetas de 6 GB',
          'Qwen3 14B en Q4_K_M ocupa 9,3 GB y obtiene 81,1% en MMLU (modelo base) — encaja en tarjetas de 12 GB como la RTX 3060 12 GB o la RTX 4070',
          'Mistral Small 3 24B en Q4_K_M ocupa 14 GB y alcanza 80,7% en MMLU (modelo base) — necesita 16 GB o más; Mistral Small 3.1 y 3.2 ocupan 15 GB',
          'Con 12 GB, usa Qwen3 14B; para programar, un 14B especializado como Qwen2.5-Coder 14B. Con 16 GB o más, Mistral Small 24B es la opción del modelo más grande. Por debajo de 10 GB: Llama 3.1 8B.',
          'Los tres modelos indican compatibilidad con llamadas a herramientas en Ollama. Qwen3 14B añade un modo de razonamiento activable, Mistral Small 3.2 revisó su plantilla de function calling y Llama 3.1 8B es la opción más ligera para llamadas simples a una sola herramienta.',
        ],
      },
      body1: {
        title: 'Requisitos de VRAM: qué tarjeta ejecuta qué modelo',
        content: [
          'La elección entre estos tres modelos es sobre todo una cuestión de VRAM. En Q4_K_M, las descargas de Ollama son 4,9 GB para Llama 3.1 8B, 9,3 GB para Qwen3 14B y 14 GB para Mistral Small 3 24B (etiqueta mistral-small:24b; 3.1 y 3.2 ocupan 15 GB). La memoria del contexto va aparte: tarjetas de 6–8 GB (Llama 3.1 8B), 10–12 GB (Qwen3 14B) y 16 GB o más (Mistral Small).',
          'Las velocidades publicadas no son directamente comparables. Database Mart midió 95,51 tok/s para llama3.1:8b en una RTX 4090. Rost Glukhov midió en una RTX 4080 de 16 GB con 19.000 tokens de contexto 61,85 tok/s para qwen3:14b y 18,51 tok/s para mistral-small3.2:24b, que se ejecutó en un 18% en la CPU. PromptQuorum no realizó estas pruebas. En una RTX 3060 de 12 GB solo caben Llama 3.1 8B y Qwen3 14B; Mistral Small necesita una tarjeta de 16 GB para no volcar a la RAM de la CPU.',
          'La diferencia en MMLU es menor que la diferencia en VRAM. Según las cifras de modelos base publicadas por los fabricantes, Qwen3 14B obtiene 81,1 y Mistral Small 3 24B 80,7, ambos unos 14 puntos por encima de Llama 3.1 8B (66,7). Las cifras proceden de informes y protocolos distintos, así que la diferencia de 0,4 puntos debe considerarse un empate.',
          'La longitud del contexto puede decidir qué tarjeta basta. Con menos de 24 GiB de VRAM, Ollama usa por defecto 4k tokens y recomienda al menos 64.000 para agentes y herramientas de programación. Con 19.000 tokens, qwen3:14b ocupó 12 GB en la prueba de Glukhov; comprueba con ollama ps que la columna PROCESSOR muestre 100% GPU.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'En Q4_K_M, las descargas de Ollama son 4,9 GB para Llama 3.1 8B, 9,3 GB para Qwen3 14B y 14 GB para Mistral Small 3 24B.',
          },
          {
            type: 'plain-terms',
            text: 'Con 6–8 GB de VRAM usa Llama 3.1 8B; con 12 GB, Qwen3 14B; desde 16 GB, Mistral Small 24B es la opción del modelo más grande.',
          },
        ],
        columns: [
          'Modelo',
          'Descarga (Q4_K_M)',
          'Velocidad publicada',
          'MMLU (base)',
          'GPU mínima',
        ],
        rows: [
          { 'Modelo': 'Llama 3.1 8B', 'Descarga (Q4_K_M)': '4,9 GB', 'Velocidad publicada': '~96 tok/s (RTX 4090)', 'MMLU (base)': '66,7%', 'GPU mínima': 'RTX 2060 6 GB' },
          { 'Modelo': 'Qwen3 14B', 'Descarga (Q4_K_M)': '9,3 GB', 'Velocidad publicada': '~62 tok/s (RTX 4080)', 'MMLU (base)': '81,1%', 'GPU mínima': 'RTX 3060 12 GB' },
          { 'Modelo': 'Mistral Small 3 24B', 'Descarga (Q4_K_M)': '14 GB', 'Velocidad publicada': '3.2: ~19 tok/s (4080, parte CPU)', 'MMLU (base)': '80,7%', 'GPU mínima': 'RTX 4080 16 GB' },
        ],
      },
      body2: {
        title: 'Calidad vs VRAM: cuándo gana cada modelo',
        content: [
          '<strong>Llama 3.1 8B gana en eficiencia de VRAM.</strong> Con 4,9 GB en Q4_K_M es el único modelo de este grupo que cabe en una tarjeta de 6 GB con margen para una ventana de contexto de 4k tokens. Obtiene 66,7% en MMLU y funcionó a unos 96 tok/s en una RTX 4090 en la prueba de Database Mart. Para chat, consultas rápidas de código y uso diario en hardware limitado, es la elección correcta.',
          '<strong>Qwen3 14B gana con 12 GB de VRAM.</strong> Su modelo base obtiene 81,1 en MMLU frente a 66,7 de Llama 3.1 8B y cabe en un nivel común de GPU de consumo. Para programar con una tarjeta de 12 GB, un 14B especializado como Qwen2.5-Coder 14B es la opción práctica; consulta la comparativa de 14B para código en Lecturas relacionadas.',
          '<strong>Mistral Small 24B es la opción del modelo más grande para tarjetas de 16 GB.</strong> El modelo base Mistral Small 3 obtiene 80,7 en MMLU, al nivel de Qwen3 14B, con una descarga de 14 GB en lugar de 9,3 GB. El tamaño extra es la razón para considerarlo, no una ventaja medida en MMLU; prueba ambos con tus propios prompts antes de dedicar una tarjeta de 16 GB. En una RTX 4090 de 24 GB también puede caber un GGUF Q5 o Q6; la etiqueta q8_0 de Ollama (25 GB) no cabe.',
          'Para una comparativa directa de clase 14B consulta la comparativa <a href="/es/prompt-bites/qwen-14b-vs-llama-8b" class="text-primary hover:underline">Qwen 14B vs Llama 8B</a>, que incluye detalles de benchmarks de coding.',
        ],
      },
      body3: {
        title: 'Tool calling y razonamiento: cómo se comparan los tres modelos',
        content: [
          'Los tres modelos admiten tool calling (llamadas a funciones) servidos con Ollama: las páginas de la biblioteca de llama3.1 (8b), qwen3 (incluido 14b) y mistral-small llevan la etiqueta «tools». Las diferencias prácticas están en la fiabilidad con que cada modelo elige la herramienta y los argumentos correctos, y en si puede razonar antes de responder.',
          '<strong>Razonamiento.</strong> Qwen3 14B es el único de los tres con un modo de pensamiento integrado: viene activado por defecto, escribe un bloque de razonamiento antes de la respuesta y se desactiva con /no_think o enable_thinking=False. Ayuda en problemas de varios pasos, pero añade tokens y latencia a cada llamada a una herramienta, por lo que los bucles de agentes suelen ejecutarlo sin pensamiento. Mistral Small 3.x y Llama 3.1 8B responden directamente, sin un modo de razonamiento aparte.',
          '<strong>Tool calling.</strong> Mistral Small 3.2 incluye una plantilla de function calling más robusta y, según su ficha de modelo, obtiene 69,06% en MMLU Pro y 92,90% en HumanEval Plus (Pass@5). La etiqueta mistral-small:24b de Ollama es Mistral Small 3 (14 GB); la 3.2 tiene su propia etiqueta mistral-small3.2 (15 GB). En el archivo de datos del Berkeley Function Calling Leaderboard (V4, consultado el 20 de diciembre de 2026), Qwen3-14B obtiene 41,03 y Mistral-Small-2506 37,15 en modo FC, y Llama-3.1-8B-Instruct 25,83 en modo prompt. Son porcentajes de precisión global en todas las categorías de BFCL; la entrada Mistral-Small-2506 enlaza a la documentación de la API de Mistral, no a una versión local para Ollama. Llama 3.1 8B tiene la mayor ventana de contexto de los tres en Ollama (128K frente a 32K de Mistral Small 3 y 40K de Qwen3 14B), pero con 8B parámetros probablemente sea menos fiable en cadenas de herramientas de varios pasos.',
          '<strong>Otra prueba.</strong> Docker publicó en junio de 2025 una evaluación de selección de herramientas en un MacBook Pro M4 Max: qwen3:14b Q4_K_M alcanzó un F1 de 0,971 y llama3.1:8b Q4_K_M 0,793, sin resultado para Mistral Small. Allí Qwen3 14B tardó de media unos 142 segundos por interacción, así que la precisión costó latencia. Las versiones y puntuaciones de los rankings cambian, y PromptQuorum no realizó ninguna de las dos pruebas.',
          '<strong>Lanzamientos más recientes.</strong> Mistral Small 4 (2026) es un modelo de mezcla de expertos de 119B parámetros, con 6,5B activados por token y unos 121 GB de pesos, así que no es un sucesor para una sola GPU de consumo. En la clase de 12 GB, Ollama ofrece ahora Ministral 3 14B (9,1 GB, Apache 2.0, herramientas, contexto de 256K), Qwen3.5 9B (6,6 GB, herramientas y razonamiento) y Gemma 4 12B (8,0 GB). Qwen3.5 no tiene tamaño de 14B y Qwen3.6 empieza en 27B (18 GB).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respuestas rápidas: Mistral Small 24B vs Qwen 14B vs Llama 8B',
        faqs: [
          {
            q: '¿Puede Mistral Small 24B ejecutarse en una RTX 3060 12 GB?',
            a: 'No por completo en la GPU. Mistral Small 24B en Q4_K_M es una descarga de 14 GB y supera la RTX 3060 de 12 GB. Ollama puede descargar parte del modelo en la CPU, lo que es mucho más lento. Para esa tarjeta, Qwen3 14B Q4_K_M (9,3 GB) es la elección correcta: deja unos 2,7 GB para el contexto.',
          },
          {
            q: '¿Mistral Small 24B es mejor que Qwen3 14B para coding?',
            a: 'No tenemos un benchmark de código comparable para ambos modelos, así que no des por hecho que el más grande es mejor. Qwen2.5-Coder-14B-Instruct obtiene 89,6 % en HumanEval en el informe de Qwen (cifra del fabricante), cabe en 12 GB de VRAM y es la opción práctica para programar. Con una tarjeta de 16 GB, prueba Mistral Small 24B con tu propio código antes de cambiar.',
          },
          {
            q: '¿Qué modelo debo usar en una GPU de 16 GB como la RTX 4080?',
            a: 'Mistral Small 3 en Q4_K_M (14 GB) se carga en una tarjeta de 16 GB, pero solo quedan unos 2 GB para el contexto. En la prueba de Glukhov, Mistral Small 3.2 (15 GB) con 19.000 tokens de contexto necesitó 19 GB y se ejecutó en un 18% en la CPU. En MMLU los modelos base empatan (80,7 frente a 81,1), así que mantén el contexto corto o usa Qwen3 14B.',
          },
          {
            q: '¿Cómo se compara Llama 3.1 8B con Llama 3.2?',
            a: 'Llama 3.2 8B no fue lanzado — la serie 3.2 introdujo variantes de 1B, 3B y multimodales de 11B/90B únicamente. Llama 3.1 8B sigue siendo el modelo de referencia 8B de Llama. Para uso de solo texto con 6–8 GB de VRAM, Llama 3.1 8B es nuestra elección entre los tres modelos comparados aquí.',
          },
          {
            q: '¿Cuál es mejor para tool calling: Mistral Small 24B, Qwen 14B o Llama 8B?',
            a: 'Para tool calling con 12 GB de VRAM usa Qwen3 14B: es el mejor puntuado de los tres en los datos BFCL de Berkeley (41,03 en modo FC, frente a 37,15 de Mistral-Small-2506 y 25,83 de Llama 3.1 8B en modo prompt) y alcanzó un F1 de 0,971 en la prueba de Docker. Son porcentajes de precisión global en todas las categorías de BFCL; la entrada Mistral-Small-2506 enlaza a la documentación de la API de Mistral, no a una versión local para Ollama. Desde 16 GB, Mistral Small 3.2 es la opción mayor. Prueba tus propios esquemas de herramientas antes de fiarte de una puntuación.',
          },
          {
            q: '¿Debo usar Qwen 2.5 14B o Qwen3 14B?',
            a: 'Qwen3 14B, salvo que necesites específicamente Qwen2.5-Coder. Qwen3 14B es el modelo más reciente, añade un modo de pensamiento activable y su ficha indica que supera a Qwen2.5-Instruct en modo sin pensamiento en matemáticas, código y razonamiento de sentido común. Ocupa 9,3 GB en Q4_K_M, por lo que se aplica la guía de 12 GB de VRAM de esta página. Qwen2.5 14B sigue en Ollama como descarga de 9,0 GB con una ventana de contexto de 32K.',
          },
          {
            q: '¿Existe un Mistral Small más reciente que el 3.1?',
            a: 'Sí. Mistral Small 3.2 (mediados de 2025) mejora el seguimiento de instrucciones y el function calling respecto a la 3.1 con el mismo tamaño de 24B y pesos Apache 2.0. Mistral Small 4 (2026) es un modelo de mezcla de expertos de 119B parámetros con unos 121 GB de pesos, así que no cabe en una tarjeta de 16 GB.',
          },
          {
            q: '¿Existe un modelo Qwen de 24B?',
            a: 'No en las bibliotecas Qwen de Ollama consultadas el 20 de diciembre de 2026. Qwen3 viene en 0,6B, 1,7B, 4B, 8B, 14B, 30B y 32B (además de 235B), y Qwen3.6 empieza en 27B. El modelo de 24B de esta comparativa es Mistral Small; las opciones Qwen más cercanas son 14B para tarjetas de 12 GB y 30B (19 GB) para tarjetas de 24 GB.',
          },
          {
            q: '¿Cuál de estos modelos sirve para español?',
            a: 'Llama 3.1 admite oficialmente ocho idiomas, entre ellos el español. Qwen3 declara más de 100 idiomas. La ficha del modelo base Mistral Small 3 indica 78,86 en MMLU en español; prueba los tres con tus propios textos.',
          },
        ],
      },
      relatedReading: {
        title: 'Lecturas relacionadas',
        items: [
          '[Mejores modelos 14B para programar](/es/prompt-bites/best-14b-models-coding)',
          '[Qwen 14B vs Llama 3 8B: ¿cuál funciona mejor en local?](/es/prompt-bites/qwen-14b-vs-llama-8b)',
          '[Qwen vs Llama vs Mistral: comparativa completa](/es/local-llms/qwen-vs-llama-vs-mistral)',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Qwen3 Technical Report, Table 5 (arXiv 2505.09388)](https://arxiv.org/abs/2505.09388)',
          '[The Llama 3 Herd of Models (arXiv 2407.21783)](https://arxiv.org/abs/2407.21783)',
          '[Mistral-Small-24B-Base-2501 model card](https://huggingface.co/mistralai/Mistral-Small-24B-Base-2501)',
          '[Mistral-Small-3.2-24B-Instruct-2506 model card](https://huggingface.co/mistralai/Mistral-Small-3.2-24B-Instruct-2506)',
          '[Mistral-Small-4-119B-2603 model card](https://huggingface.co/mistralai/Mistral-Small-4-119B-2603)',
          '[Llama-3.1-8B model card](https://huggingface.co/meta-llama/Llama-3.1-8B)',
          '[Berkeley Function Calling Leaderboard data](https://gorilla.cs.berkeley.edu/data_overall.csv)',
          '[Docker blog: local LLM tool-calling evaluation](https://www.docker.com/blog/local-llm-tool-calling-a-practical-evaluation/)',
          '[Database Mart: Ollama benchmark on RTX 4090](https://www.databasemart.com/blog/ollama-gpu-benchmark-rtx4090)',
          '[Rost Glukhov: LLMs on a 16 GB GPU with Ollama](https://www.glukhov.org/llm-performance/benchmarks/choosing-best-llm-for-ollama-on-16gb-vram-gpu/)',
          '[Ollama docs: context length](https://docs.ollama.com/context-length)',
          '[Ollama: mistral-small](https://ollama.com/library/mistral-small)',
          '[Ollama: llama3.1](https://ollama.com/library/llama3.1)',
          '[Ollama: qwen3](https://ollama.com/library/qwen3)',
          '[Ollama: ministral-3](https://ollama.com/library/ministral-3)',
          '[Ollama: qwen3.5](https://ollama.com/library/qwen3.5)',
          '[Ollama: gemma4](https://ollama.com/library/gemma4)',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    theme: 'Model Comparisons',
    heroImage: '/images/mistral-small-24b-vs-qwen-14b-vs-llama-8b-overview-hero-ar.webp',
    title: '⁨Mistral Small 24B⁩ مقابل ⁨Qwen3 14B⁩ مقابل ⁨Llama 3.1 8B⁩: أيهما تشغّل محلياً؟',
    seoTitle: 'Mistral 24B وQwen 14B وLlama 8B: مقارنة 2026',
    metaDescription: 'مقارنة المقاييس واستدعاء الأدوات والاستدلال: ⁨Llama 3.1 8B⁩ بحجم ⁨4.9 GB⁩، و⁨Qwen3 14B⁩ بحجم ⁨9.3 GB⁩، و⁨Mistral Small 24B⁩ بحجم ⁨14 GB⁩. اختر بـVRAM.',
    leadAnswerBlock: 'مع 12 GB من VRAM شغّل Qwen3 14B، ومع 6–8 GB شغّل Llama 3.1 8B، ومن 16 GB فأكثر يكون Mistral Small 24B خيار النموذج الأكبر.',
    publishDate: '2026-05-23',
    dateModified: '2026-12-20',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-20',
    quickAnswerTop: {
      ar: {
        question: 'Mistral Small 24B مقابل Qwen3 14B مقابل Llama 3.1 8B: أيهما يجب تشغيله محلياً؟',
        answer: 'اختر بحسب VRAM: ‏Llama 3.1 8B (‏4.9 GB) لبطاقات 6–8 GB، وQwen3 14B (‏9.3 GB) لبطاقات 12 GB، وMistral Small 24B (‏14 GB) من 16 GB فأكثر. ويتعادل Qwen3 14B وMistral Small 3 عمليًا في MMLU للنماذج الأساسية (81.1 مقابل 80.7).',
        bullets: [
          'Llama 3.1 8B Q4_K_M: ‏4.9 GB، نحو 96 توكن/ث على RTX 4090 (اختبار Database Mart)، ‏MMLU 66.7% — لبطاقات 6–8 GB',
          'Qwen3 14B Q4_K_M: ‏9.3 GB، نحو 62 توكن/ث على RTX 4080 16 GB (اختبار Glukhov)، ‏MMLU 81.1% — لبطاقات 12 GB',
          'Mistral Small 3 24B Q4_K_M: ‏14 GB، ‏MMLU 80.7% — من 16 GB فأكثر، مع سياق محدود عند 16 GB',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Llama 3.1 8B بتكميم Q4_K_M تنزيله 4.9 GB وبلغ نحو 96 توكن/ث على RTX 4090 في اختبار Database Mart — النموذج الوحيد من المجموعة لبطاقات 6 GB',
          'Qwen3 14B بتكميم Q4_K_M حجمه 9.3 GB ويحقق 81.1% في MMLU (النموذج الأساسي) — يناسب بطاقات 12 GB مثل RTX 3060 12 GB أو RTX 4070',
          'Mistral Small 3 24B بتكميم Q4_K_M حجمه 14 GB ويحقق 80.7% في MMLU (النموذج الأساسي) — يحتاج 16 GB أو أكثر؛ أما Mistral Small 3.1 و3.2 فحجمهما 15 GB',
          'مع 12 GB شغّل Qwen3 14B؛ وللبرمجة نموذج 14B مخصص للكود مثل Qwen2.5-Coder 14B. ومع 16 GB فأكثر يكون Mistral Small 24B خيار النموذج الأكبر. وأقل من 10 GB: ‏Llama 3.1 8B.',
          'تُدرج النماذج الثلاثة دعم استدعاء الأدوات على Ollama. يضيف Qwen3 14B وضع تفكير قابلاً للتبديل، وراجع Mistral Small 3.2 قالب استدعاء الدوال، ويبقى Llama 3.1 8B الخيار الأخف لاستدعاءات الأداة الواحدة البسيطة.',
        ],
      },
      body1: {
        title: 'متطلبات VRAM: أي بطاقة تشغّل أي نموذج',
        content: [
          'الاختيار بين هذه النماذج الثلاثة هو في الأساس قرار VRAM. عند Q4_K_M تبلغ تنزيلات Ollama ‏4.9 GB لـ Llama 3.1 8B و9.3 GB لـ Qwen3 14B و14 GB لـ Mistral Small 3 24B (وسم mistral-small:24b؛ أما 3.1 و3.2 فحجمهما 15 GB). وتُضاف إليها ذاكرة السياق: بطاقات 6–8 GB (Llama 3.1 8B) و10–12 GB (Qwen3 14B) و16 GB فأكثر (Mistral Small).',
          'السرعات المنشورة غير متماثلة الظروف. قاست Database Mart ‏95.51 توكن/ث لـ llama3.1:8b على RTX 4090. وقاس Rost Glukhov على RTX 4080 16 GB بسياق 19,000 توكن ‏61.85 توكن/ث لـ qwen3:14b و18.51 توكن/ث لـ mistral-small3.2:24b الذي عمل 18% منه على المعالج. لم تُجرِ PromptQuorum هذه الاختبارات. على RTX 3060 بسعة 12 GB لا يتسع إلا Llama 3.1 8B وQwen3 14B؛ أما Mistral Small فيحتاج بطاقة 16 GB لتجنب الانتقال إلى ذاكرة المعالج.',
          'فارق MMLU أضيق من فارق VRAM. وفق أرقام النماذج الأساسية التي أعلنتها الشركات، يسجّل Qwen3 14B نسبة 81.1 وMistral Small 3 24B نسبة 80.7، وكلاهما أعلى بنحو 14 نقطة من Llama 3.1 8B (‏66.7). الأرقام من تقارير وإعدادات تقييم مختلفة، لذا يُعدّ فارق 0.4 نقطة تعادلًا.',
          'قد يحدد طول السياق البطاقة الكافية. عند أقل من 24 GiB من VRAM يستخدم Ollama افتراضيًا 4k توكن، ويوصي بما لا يقل عن 64,000 للوكلاء وأدوات البرمجة. وعند 19,000 توكن استهلك qwen3:14b نحو 12 GB في اختبار Glukhov، فتحقق عبر ollama ps من أن عمود PROCESSOR يعرض 100% GPU.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'عند Q4_K_M تبلغ تنزيلات Ollama ‏4.9 GB لـ Llama 3.1 8B و9.3 GB لـ Qwen3 14B و14 GB لـ Mistral Small 3 24B.',
          },
          {
            type: 'plain-terms',
            text: 'مع 6–8 GB من VRAM استخدم Llama 3.1 8B، ومع 12 GB استخدم Qwen3 14B، ومن 16 GB يكون Mistral Small 24B خيار النموذج الأكبر.',
          },
        ],
        columns: [
          'النموذج',
          'التنزيل (Q4_K_M)',
          'السرعة المنشورة',
          'MMLU (أساسي)',
          'الحد الأدنى للـ GPU',
        ],
        rows: [
          { 'النموذج': 'Llama 3.1 8B', 'التنزيل (Q4_K_M)': '4.9 GB', 'السرعة المنشورة': '~96 توكن/ث (RTX 4090)', 'MMLU (أساسي)': '66.7%', 'الحد الأدنى للـ GPU': 'RTX 2060 6 GB' },
          { 'النموذج': 'Qwen3 14B', 'التنزيل (Q4_K_M)': '9.3 GB', 'السرعة المنشورة': '~62 توكن/ث (RTX 4080)', 'MMLU (أساسي)': '81.1%', 'الحد الأدنى للـ GPU': 'RTX 3060 12 GB' },
          { 'النموذج': 'Mistral Small 3 24B', 'التنزيل (Q4_K_M)': '14 GB', 'السرعة المنشورة': '3.2: ~19 توكن/ث (4080، جزئيًا CPU)', 'MMLU (أساسي)': '80.7%', 'الحد الأدنى للـ GPU': 'RTX 4080 16 GB' },
        ],
      },
      body2: {
        title: 'الجودة مقابل VRAM: متى يتفوق كل نموذج',
        content: [
          '<strong>Llama 3.1 8B يتفوق في كفاءة VRAM.</strong> بحجم 4.9 GB بتكميم Q4_K_M هو النموذج الوحيد من هذه المجموعة الذي يتسع في بطاقة 6 GB مع هامش لنافذة سياق 4k توكن. يحقق 66.7% في MMLU وعمل بنحو 96 توكن/ث على RTX 4090 في اختبار Database Mart. للمحادثة وأسئلة البرمجة السريعة والاستخدام اليومي على أجهزة محدودة، هو الاختيار المناسب.',
          '<strong>يتفوق Qwen3 14B عند 12 GB VRAM.</strong> يسجّل نموذجه الأساسي 81.1 في MMLU مقابل 66.7 لـ Llama 3.1 8B، ويتسع في فئة شائعة من بطاقات GPU الاستهلاكية. وللبرمجة على بطاقة 12 GB فإن نموذج 14B مخصصًا للكود مثل Qwen2.5-Coder 14B هو الخيار العملي؛ راجع مقارنة 14B للبرمجة ضمن القراءات ذات الصلة.',
          '<strong>Mistral Small 24B هو خيار النموذج الأكبر لبطاقات 16 GB.</strong> يسجّل النموذج الأساسي Mistral Small 3 ‏80.7 في MMLU بمستوى Qwen3 14B، بتنزيل 14 GB بدلًا من 9.3 GB. الحجم الإضافي هو سبب النظر فيه وليس تفوقًا مقيسًا في MMLU، فاختبر الاثنين بموجّهاتك قبل تخصيص بطاقة 16 GB. وعلى RTX 4090 بسعة 24 GB قد يتسع أيضًا ملف GGUF بتكميم Q5 أو Q6، أما وسم q8_0 في Ollama (‏25 GB) فلا يتسع.',
          'للمقارنة المباشرة لفئة 14B راجع مقارنة <a href="/ar/prompt-bites/qwen-14b-vs-llama-8b" class="text-primary hover:underline">Qwen 14B مقابل Llama 8B</a>، التي تتضمن تفاصيل معايير البرمجة.',
        ],
      },
      body3: {
        title: 'استدعاء الأدوات والاستدلال: كيف تقارن النماذج الثلاثة',
        content: [
          'تدعم النماذج الثلاثة استدعاء الأدوات (الدوال) عند تشغيلها عبر Ollama: صفحات المكتبة لـ llama3.1 (8b) وqwen3 (بما فيها 14b) وmistral-small تحمل جميعها وسم "tools". الفروق العملية هي مدى موثوقية اختيار كل نموذج للأداة والوسائط الصحيحة، وهل يستطيع الاستدلال قبل أن يجيب.',
          '<strong>الاستدلال.</strong> Qwen3 14B هو الوحيد بين الثلاثة الذي يملك وضع تفكير مدمجاً: يكون مفعّلاً افتراضياً، ويكتب كتلة استدلال قبل الإجابة، ويمكن إيقافه عبر /no_think أو enable_thinking=False. يفيد ذلك في المسائل متعددة الخطوات لكنه يضيف توكنات وزمن استجابة لكل استدعاء أداة، ولذلك تُشغَّل حلقات الوكلاء غالباً بدون تفكير. أما Mistral Small 3.x وLlama 3.1 8B فيجيبان مباشرة دون وضع استدلال منفصل.',
          '<strong>استدعاء الأدوات.</strong> يأتي Mistral Small 3.2 بقالب استدعاء دوال أكثر متانة، وبحسب بطاقة نموذجه يحقق 69.06% في MMLU Pro و92.90% في HumanEval Plus (Pass@5). وسم mistral-small:24b في Ollama هو Mistral Small 3 (14 GB)، أما 3.2 فله وسم مستقل mistral-small3.2 (15 GB). وفي ملف بيانات Berkeley Function Calling Leaderboard (V4، اطّلعنا عليه في 20 ديسمبر 2026) يحقق Qwen3-14B نتيجة 41.03 وMistral-Small-2506 نتيجة 37.15 في وضع FC، وLlama-3.1-8B-Instruct نتيجة 25.83 في وضع الموجّه. وهذه نسب مئوية للدقة الإجمالية عبر جميع فئات BFCL؛ ويشير رابط مُدخل Mistral-Small-2506 إلى توثيق واجهة API لدى Mistral، لا إلى إصدار محلي على Ollama. ويملك Llama 3.1 8B أكبر نافذة سياق بين الثلاثة على Ollama (‏128K مقابل 32K لـ Mistral Small 3 و40K لـ Qwen3 14B)، لكنه بمعاملات 8B قد يكون أقل موثوقية في سلاسل الأدوات متعددة الخطوات.',
          '<strong>اختبار آخر.</strong> نشرت Docker في يونيو 2025 تقييمًا لاختيار الأدوات على MacBook Pro M4 Max: حقق qwen3:14b Q4_K_M قيمة F1 قدرها 0.971 وllama3.1:8b Q4_K_M قيمة 0.793، دون نتيجة مذكورة لـ Mistral Small. واستغرق Qwen3 14B هناك نحو 142 ثانية للتفاعل الواحد في المتوسط، أي أن الدقة جاءت مقابل زمن استجابة أطول. تتغير إصدارات لوحات الترتيب وتقييمها، ولم تُجرِ PromptQuorum أيًّا من الاختبارين.',
          '<strong>إصدارات أحدث.</strong> Mistral Small 4 (2026) نموذج مزيج خبراء بـ 119B معاملًا يُفعَّل منها 6.5B لكل توكن، وأوزانه نحو 121 GB، فليس خليفة لبطاقة رسومية استهلاكية واحدة. وفي فئة 12 GB يدرج Ollama الآن Ministral 3 14B (‏9.1 GB، ‏Apache 2.0، أدوات، سياق 256K) وQwen3.5 9B (‏6.6 GB، أدوات وتفكير) وGemma 4 12B (‏8.0 GB). ولا يوجد حجم 14B في Qwen3.5، ويبدأ Qwen3.6 من 27B (‏18 GB).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'أسئلة شائعة: Mistral Small 24B مقابل Qwen 14B مقابل Llama 8B',
        faqs: [
          {
            q: 'هل يمكن تشغيل Mistral Small 24B على RTX 3060 12 GB؟',
            a: 'ليس بالكامل على وحدة الرسوميات. تنزيل Mistral Small 24B بتكميم Q4_K_M هو 14 GB ويتجاوز RTX 3060 بسعة 12 GB. يستطيع Ollama نقل جزء منه إلى المعالج، وهذا أبطأ بكثير. لهذه البطاقة يكون Qwen3 14B بتكميم Q4_K_M (‏9.3 GB) الخيار الصحيح، إذ يترك نحو 2.7 GB للسياق.',
          },
          {
            q: 'هل Mistral Small 24B أفضل من Qwen3 14B للبرمجة؟',
            a: 'ليس لدينا مقياس برمجة متكافئ للنموذجين، فلا تفترض أن الأكبر هو الأفضل. يسجّل Qwen2.5-Coder-14B-Instruct نسبة 89.6% في HumanEval في تقرير Qwen (رقم الشركة)، ويتسع في 12 GB VRAM، وهو الخيار العملي للبرمجة. ومع بطاقة 16 GB جرّب Mistral Small 24B على شيفرتك قبل التبديل.',
          },
          {
            q: 'أي نموذج يجب أن أستخدم مع GPU بسعة 16 GB مثل RTX 4080؟',
            a: 'يُحمَّل Mistral Small 3 بتكميم Q4_K_M (‏14 GB) على بطاقة 16 GB، لكن لا يبقى للسياق سوى نحو 2 GB. وفي اختبار Glukhov احتاج Mistral Small 3.2 (‏15 GB) عند سياق 19,000 توكن إلى 19 GB وعمل 18% منه على المعالج. والنماذج الأساسية متعادلة في MMLU (‏80.7 مقابل 81.1)، فأبقِ السياق قصيرًا أو استخدم Qwen3 14B.',
          },
          {
            q: 'كيف يقارن Llama 3.1 8B بـ Llama 3.2؟',
            a: 'Llama 3.2 8B لم يُطرح — سلسلة 3.2 أدخلت نسخ 1B و3B ومتعددة الوسائط 11B/90B فقط. Llama 3.1 8B لا يزال النموذج المرجعي 8B لـ Llama. للاستخدام النصي فقط بـ 6–8 GB VRAM، Llama 3.1 8B هو خيارنا بين النماذج الثلاثة المقارنة هنا.',
          },
          {
            q: 'أيّ نموذج هو الأفضل لاستدعاء الأدوات: Mistral Small 24B أم Qwen 14B أم Llama 8B؟',
            a: 'لاستدعاء الأدوات مع 12 GB من VRAM استخدم Qwen3 14B: فهو الأعلى بين الثلاثة في بيانات BFCL من Berkeley (‏41.03 في وضع FC، مقابل 37.15 لـ Mistral-Small-2506 و25.83 لـ Llama 3.1 8B في وضع الموجّه) وحقق F1 قدره 0.971 في اختبار Docker. وهذه نسب مئوية للدقة الإجمالية عبر جميع فئات BFCL؛ ويشير رابط مُدخل Mistral-Small-2506 إلى توثيق واجهة API لدى Mistral، لا إلى إصدار محلي على Ollama. ومن 16 GB فأكثر يكون Mistral Small 3.2 الخيار الأكبر. اختبر مخططات أدواتك قبل الاعتماد على أي درجة.',
          },
          {
            q: 'هل أستخدم Qwen 2.5 14B أم Qwen3 14B؟',
            a: 'استخدم Qwen3 14B ما لم تكن بحاجة تحديداً إلى Qwen2.5-Coder. Qwen3 14B هو الأحدث، ويضيف وضع تفكير قابلاً للتبديل، وتذكر بطاقة نموذجه أنه يتفوق على Qwen2.5-Instruct في وضع عدم التفكير في الرياضيات والبرمجة والاستدلال العام. يستهلك 9.3 GB بتكميم Q4_K_M، لذا تنطبق إرشادات VRAM بسعة 12 GB في هذه الصفحة. ولا يزال Qwen2.5 14B متاحًا على Ollama بتنزيل 9.0 GB ونافذة سياق 32K.',
          },
          {
            q: 'هل يوجد Mistral Small أحدث من 3.1؟',
            a: 'نعم. يحسّن Mistral Small 3.2 (منتصف 2025) اتباع التعليمات واستدعاء الدوال مقارنة بـ 3.1 بالحجم نفسه 24B، مع أوزان Apache 2.0. أما Mistral Small 4 (2026) فهو نموذج مزيج خبراء بـ 119B معاملًا وأوزان بنحو 121 GB، فلا يتسع في بطاقة 16 GB.',
          },
          {
            q: 'هل يوجد نموذج Qwen بحجم 24B؟',
            a: 'ليس في مكتبات Qwen على Ollama التي اطّلعنا عليها في 20 ديسمبر 2026. يأتي Qwen3 بأحجام 0.6B و1.7B و4B و8B و14B و30B و32B (إضافة إلى 235B)، ويبدأ Qwen3.6 من 27B. نموذج 24B في هذه المقارنة هو Mistral Small؛ وأقرب خيارات Qwen هي 14B لبطاقات 12 GB و30B (‏19 GB) لبطاقات 24 GB.',
          },
          {
            q: 'أي هذه النماذج يناسب العربية؟',
            a: 'يدعم Llama 3.1 رسميًا ثماني لغات (الإنجليزية والألمانية والفرنسية والإيطالية والبرتغالية والهندية والإسبانية والتايلاندية) وليست العربية بينها. ويذكر Qwen3 دعم أكثر من 100 لغة. ولا تورد بطاقة النموذج الأساسي Mistral Small 3 نتيجة MMLU للعربية. اختبر النماذج بنصوصك العربية قبل الاختيار.',
          },
        ],
      },
      relatedReading: {
        title: 'قراءات ذات صلة',
        items: [
          '[أفضل نماذج 14B للبرمجة](/ar/prompt-bites/best-14b-models-coding)',
          '[⁨Qwen 14B⁩ مقابل ⁨Llama 3 8B⁩: أيهما يعمل بشكل أفضل محليًا؟](/ar/prompt-bites/qwen-14b-vs-llama-8b)',
          '[Qwen مقابل Llama مقابل Mistral: مقارنة شاملة](/ar/local-llms/qwen-vs-llama-vs-mistral)',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Qwen3 Technical Report, Table 5 (arXiv 2505.09388)](https://arxiv.org/abs/2505.09388)',
          '[The Llama 3 Herd of Models (arXiv 2407.21783)](https://arxiv.org/abs/2407.21783)',
          '[Mistral-Small-24B-Base-2501 model card](https://huggingface.co/mistralai/Mistral-Small-24B-Base-2501)',
          '[Mistral-Small-3.2-24B-Instruct-2506 model card](https://huggingface.co/mistralai/Mistral-Small-3.2-24B-Instruct-2506)',
          '[Mistral-Small-4-119B-2603 model card](https://huggingface.co/mistralai/Mistral-Small-4-119B-2603)',
          '[Llama-3.1-8B model card](https://huggingface.co/meta-llama/Llama-3.1-8B)',
          '[Berkeley Function Calling Leaderboard data](https://gorilla.cs.berkeley.edu/data_overall.csv)',
          '[Docker blog: local LLM tool-calling evaluation](https://www.docker.com/blog/local-llm-tool-calling-a-practical-evaluation/)',
          '[Database Mart: Ollama benchmark on RTX 4090](https://www.databasemart.com/blog/ollama-gpu-benchmark-rtx4090)',
          '[Rost Glukhov: LLMs on a 16 GB GPU with Ollama](https://www.glukhov.org/llm-performance/benchmarks/choosing-best-llm-for-ollama-on-16gb-vram-gpu/)',
          '[Ollama docs: context length](https://docs.ollama.com/context-length)',
          '[Ollama: mistral-small](https://ollama.com/library/mistral-small)',
          '[Ollama: llama3.1](https://ollama.com/library/llama3.1)',
          '[Ollama: qwen3](https://ollama.com/library/qwen3)',
          '[Ollama: ministral-3](https://ollama.com/library/ministral-3)',
          '[Ollama: qwen3.5](https://ollama.com/library/qwen3.5)',
          '[Ollama: gemma4](https://ollama.com/library/gemma4)',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    theme: 'Model Comparisons',
    heroImage: '/images/mistral-small-24b-vs-qwen-14b-vs-llama-8b-overview-hero-ko.webp',
    title: 'Mistral Small 24B vs Qwen3 14B vs Llama 3.1 8B: 로컬에서 무엇을 실행할까?',
    seoTitle: 'Mistral·Qwen 14B·Llama 8B 비교 2026',
    metaDescription: '벤치마크·도구 호출·추론 비교: Llama 3.1 8B는 4.9 GB, Qwen3 14B는 9.3 GB, Mistral Small 24B는 14 GB입니다. VRAM에 맞춰 고르세요.',
    leadAnswerBlock: 'VRAM 12 GB라면 Qwen3 14B, 6~8 GB라면 Llama 3.1 8B를 쓰세요. 16 GB 이상에서는 더 큰 Mistral Small 24B가 선택지입니다.',
    publishDate: '2026-05-23',
    dateModified: '2026-12-20',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-20',
    targetKeywords: [
      'Mistral Small 24B vs Qwen 14B vs Llama 8B',
      '로컬 LLM VRAM 비교 2026',
      'Qwen3 14B 로컬 실행',
      'Llama 3.1 8B VRAM 요구 사항',
      'Mistral Small 24B 성능',
    ],
    readTime: '4분 분량',
    quickAnswerTop: {
      ko: {
        question: 'Mistral Small 24B vs Qwen3 14B vs Llama 3.1 8B: 로컬에서 무엇을 실행해야 합니까?',
        answer: 'VRAM으로 고르세요. 6~8 GB는 Llama 3.1 8B(4.9 GB), 12 GB는 Qwen3 14B(9.3 GB), 16 GB 이상은 Mistral Small 24B(14 GB)입니다. 베이스 모델 MMLU에서 Qwen3 14B와 Mistral Small 3는 사실상 동률입니다(81.1 대 80.7).',
        bullets: [
          'Llama 3.1 8B Q4_K_M: 4.9 GB, RTX 4090에서 약 96 tok/s(Database Mart 측정), MMLU 66.7% — 6~8 GB 카드용',
          'Qwen3 14B Q4_K_M: 9.3 GB, RTX 4080 16 GB에서 약 62 tok/s(Glukhov 측정), MMLU 81.1% — 12 GB 카드용',
          'Mistral Small 3 24B Q4_K_M: 14 GB, MMLU 80.7% — 16 GB 이상용, 16 GB에서는 컨텍스트가 제한됩니다',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Llama 3.1 8B(Q4_K_M)는 4.9 GB 다운로드이며 Database Mart 측정에서 RTX 4090 기준 약 96 tok/s였습니다. 이 그룹에서 6 GB 카드에 쓸 수 있는 유일한 모델입니다.',
          'Qwen3 14B(Q4_K_M)는 9.3 GB이고 MMLU 81.1%(베이스 모델)입니다. RTX 3060 12 GB나 RTX 4070 같은 12 GB 카드에 맞습니다.',
          'Mistral Small 3 24B(Q4_K_M)는 14 GB이고 MMLU 80.7%(베이스 모델)입니다. 16 GB 이상이 필요하며, Mistral Small 3.1과 3.2는 15 GB입니다.',
          '12 GB라면 Qwen3 14B를, 코딩에는 Qwen2.5-Coder 14B 같은 코드 특화 14B를 사용하십시오. 16 GB 이상이라면 더 큰 모델 선택지로 Mistral Small 24B가 있습니다. 10 GB 미만: Llama 3.1 8B.',
          '세 모델 모두 Ollama에서 도구 호출 지원이 표시됩니다. Qwen3 14B는 전환 가능한 사고 모드를 갖추었고, Mistral Small 3.2는 함수 호출 템플릿을 개선했으며, Llama 3.1 8B는 단순한 단일 도구 호출에 가장 가벼운 선택입니다.',
        ],
      },
      body1: {
        title: 'VRAM 요구 사항: 어느 카드가 어느 모델을 실행하는가',
        content: [
          '세 모델의 선택은 주로 VRAM 문제입니다. Q4_K_M 기준 Ollama 다운로드 크기는 Llama 3.1 8B 4.9 GB, Qwen3 14B 9.3 GB, Mistral Small 3 24B(mistral-small:24b 태그) 14 GB이며, 3.1과 3.2는 15 GB입니다. 컨텍스트 메모리가 추가로 필요하므로 6~8 GB(Llama 3.1 8B), 10~12 GB(Qwen3 14B), 16 GB 이상(Mistral Small)으로 나뉩니다.',
          '공개된 속도는 측정 조건이 서로 다릅니다. Database Mart는 RTX 4090에서 llama3.1:8b를 95.51 tok/s로 측정했습니다. Rost Glukhov는 RTX 4080 16 GB, 컨텍스트 19,000 토큰에서 qwen3:14b 61.85 tok/s, mistral-small3.2:24b 18.51 tok/s(18%는 CPU 처리)를 보고했습니다. PromptQuorum이 직접 수행한 테스트는 아닙니다. RTX 3060 12 GB에는 Llama 3.1 8B와 Qwen3 14B만 올라갑니다. Mistral Small은 CPU RAM으로 넘치지 않으려면 16 GB 카드가 필요합니다.',
          'MMLU 격차는 VRAM 격차보다 작습니다. 제조사 발표 베이스 모델 수치에서 Qwen3 14B는 81.1, Mistral Small 3 24B는 80.7로, 둘 다 Llama 3.1 8B의 66.7보다 약 14점 높습니다. 서로 다른 보고서와 평가 설정에서 나온 수치이므로 0.4점 차이는 동률로 봐야 합니다.',
          '컨텍스트 길이에 따라 필요한 카드가 달라집니다. Ollama는 VRAM 24 GiB 미만에서 기본 4k 토큰을 사용하며, 에이전트와 코딩 도구에는 최소 64,000을 권장합니다. Glukhov 측정에서 19,000 토큰일 때 qwen3:14b는 12 GB를 사용했으므로 ollama ps의 PROCESSOR 열이 100% GPU인지 확인하세요.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Q4_K_M 기준 Ollama 다운로드 크기는 Llama 3.1 8B 4.9 GB, Qwen3 14B 9.3 GB, Mistral Small 3 24B 14 GB입니다.',
          },
          {
            type: 'plain-terms',
            text: 'VRAM 6~8 GB는 Llama 3.1 8B, 12 GB는 Qwen3 14B, 16 GB 이상은 더 큰 Mistral Small 24B가 선택지입니다.',
          },
        ],
        columns: [
          '모델',
          '다운로드 (Q4_K_M)',
          '공개된 속도',
          'MMLU(베이스)',
          '최소 GPU',
        ],
        rows: [
          { '모델': 'Llama 3.1 8B', '다운로드 (Q4_K_M)': '4.9 GB', '공개된 속도': '약 96 tok/s (RTX 4090)', 'MMLU(베이스)': '66.7%', '최소 GPU': 'RTX 2060 6 GB' },
          { '모델': 'Qwen3 14B', '다운로드 (Q4_K_M)': '9.3 GB', '공개된 속도': '약 62 tok/s (RTX 4080)', 'MMLU(베이스)': '81.1%', '최소 GPU': 'RTX 3060 12 GB' },
          { '모델': 'Mistral Small 3 24B', '다운로드 (Q4_K_M)': '14 GB', '공개된 속도': '3.2: 약 19 tok/s (4080, 일부 CPU)', 'MMLU(베이스)': '80.7%', '최소 GPU': 'RTX 4080 16 GB' },
        ],
      },
      body2: {
        title: '품질 대 VRAM: 각 모델이 유리한 상황',
        content: [
          '<strong>VRAM 효율에서는 Llama 3.1 8B가 유리합니다.</strong> Q4_K_M 기준 4.9 GB로, 4k 토큰 컨텍스트 창의 여유를 두고 6 GB 카드에 올라가는 이 그룹의 유일한 모델입니다. MMLU는 66.7%이고 Database Mart 측정에서는 RTX 4090 기준 약 96 tok/s였습니다. 제한된 하드웨어에서의 채팅, 간단한 코딩 질문, 일상 사용에 적합합니다.',
          '<strong>Qwen3 14B는 12 GB VRAM에서 우위입니다.</strong> 베이스 모델의 MMLU는 81.1로 Llama 3.1 8B의 66.7을 앞서며, 흔한 소비자용 GPU 등급에 탑재됩니다. 12 GB 카드에서의 코딩에는 Qwen2.5-Coder 14B 같은 코드 특화 14B가 실용적인 선택입니다. 관련 자료의 14B 코딩 비교를 참조하십시오.',
          '<strong>Mistral Small 24B는 16 GB 카드를 위한 더 큰 모델 선택지입니다.</strong> Mistral Small 3 베이스 모델의 MMLU는 80.7로 Qwen3 14B와 동급이지만 다운로드는 9.3 GB가 아닌 14 GB입니다. 고려할 이유는 더 큰 크기이지 측정된 MMLU 우위가 아니므로, 16 GB 카드를 배정하기 전에 직접 만든 프롬프트로 두 모델을 시험하세요. RTX 4090 24 GB에서는 Q5 또는 Q6 GGUF도 올라갈 수 있지만, Ollama의 q8_0 태그(25 GB)는 올라가지 않습니다.',
          '14B급 직접 비교는 코딩 벤치마크 세부 내용이 포함된 <a href="/ko/prompt-bites/qwen-14b-vs-llama-8b" class="text-primary hover:underline">Qwen 14B vs Llama 8B 비교</a>를 참조하십시오.',
        ],
      },
      body3: {
        title: '도구 호출과 추론: 세 모델 비교',
        content: [
          '세 모델 모두 Ollama로 구동할 때 도구(함수) 호출을 지원합니다. llama3.1(8b), qwen3(14b 포함), mistral-small의 라이브러리 페이지에 각각 "tools" 태그가 있습니다. 실질적인 차이는 각 모델이 올바른 도구와 인자를 얼마나 안정적으로 고르는지, 그리고 답하기 전에 추론할 수 있는지입니다.',
          '<strong>추론.</strong> 세 모델 중 사고 모드를 내장한 것은 Qwen3 14B뿐입니다. 기본으로 켜져 있고 답변 전에 추론 블록을 작성하며, /no_think 또는 enable_thinking=False로 끌 수 있습니다. 다단계 문제에는 도움이 되지만 도구 호출마다 토큰과 지연이 늘어나므로 에이전트 루프에서는 사고를 끄고 실행하는 경우가 많습니다. Mistral Small 3.x와 Llama 3.1 8B는 별도의 추론 모드 없이 바로 답합니다.',
          '<strong>도구 호출.</strong> Mistral Small 3.2는 더 견고한 함수 호출 템플릿을 제공하며, 모델 카드에 따르면 MMLU Pro 69.06%, HumanEval Plus(Pass@5) 92.90%입니다. Ollama의 mistral-small:24b 태그는 Mistral Small 3(14 GB)이고 3.2는 별도의 mistral-small3.2 태그(15 GB)입니다. Berkeley Function Calling Leaderboard 데이터 파일(V4, 2026년 12월 20일 확인)에서는 FC 모드로 Qwen3-14B 41.03, Mistral-Small-2506 37.15, 프롬프트 모드로 Llama-3.1-8B-Instruct 25.83입니다. 이 수치는 BFCL 전체 카테고리에 대한 종합 정확도(%)이며, Mistral-Small-2506 항목의 링크는 로컬 Ollama 빌드가 아니라 Mistral의 API 문서로 연결됩니다. Llama 3.1 8B는 Ollama에서 세 모델 중 가장 큰 컨텍스트 창(128K, Mistral Small 3는 32K, Qwen3 14B는 40K)을 갖지만, 8B 파라미터라 다단계 도구 체인에서는 신뢰도가 낮을 가능성이 큽니다.',
          '<strong>또 다른 테스트.</strong> Docker는 2025년 6월 MacBook Pro M4 Max에서 실행한 도구 선택 평가를 공개했습니다. F1 점수는 qwen3:14b Q4_K_M 0.971, llama3.1:8b Q4_K_M 0.793이며 Mistral Small 결과는 제시되지 않았습니다. 이 테스트에서 Qwen3 14B는 상호작용당 평균 약 142초가 걸려, 정확도만큼 지연이 컸습니다. 리더보드 버전과 채점은 바뀌며 PromptQuorum은 두 테스트 모두 수행하지 않았습니다.',
          '<strong>최신 릴리스.</strong> Mistral Small 4(2026)는 119B 파라미터(토큰당 6.5B 활성)의 전문가 혼합 모델이고 가중치가 약 121 GB여서 소비자용 GPU 한 장의 후속 모델은 아닙니다. 12 GB급에서는 Ollama에 Ministral 3 14B(9.1 GB, Apache 2.0, 도구 지원, 256K 컨텍스트), Qwen3.5 9B(6.6 GB, 도구와 사고 지원), Gemma 4 12B(8.0 GB)가 올라와 있습니다. Qwen3.5에는 14B 크기가 없고 Qwen3.6은 27B(18 GB)부터입니다.',
        ],
      },
      faq: {
        id: 'faq',
        title: '빠른 답변: Mistral Small 24B vs Qwen 14B vs Llama 8B',
        faqs: [
          {
            q: 'Mistral Small 24B를 RTX 3060 12 GB에서 실행할 수 있습니까?',
            a: 'GPU에 전부 올라가지는 않습니다. Mistral Small 24B의 Q4_K_M은 14 GB 다운로드로 RTX 3060 12 GB를 초과합니다. Ollama가 일부를 CPU로 넘길 수 있지만 훨씬 느립니다. 그 카드에는 Qwen3 14B Q4_K_M(9.3 GB)이 올바른 선택이며 컨텍스트용으로 약 2.7 GB가 남습니다.',
          },
          {
            q: 'Mistral Small 24B는 코딩에서 Qwen3 14B보다 우수합니까?',
            a: '두 모델을 동일 조건으로 비교한 코딩 벤치마크는 없으므로 더 큰 모델이 더 낫다고 단정하지 마십시오. Qwen2.5-Coder-14B-Instruct는 Qwen 보고서에서 HumanEval 89.6%(제조사 발표)이며 12 GB VRAM에 탑재되어 실용적인 코딩 선택입니다. 16 GB 카드라면 전환하기 전에 Mistral Small 24B를 직접 작성한 코드로 시험해 보십시오.',
          },
          {
            q: 'RTX 4080과 같은 16 GB GPU에서는 어느 모델을 사용해야 합니까?',
            a: 'Mistral Small 3의 Q4_K_M(14 GB)은 16 GB 카드에 올라가지만 컨텍스트에는 약 2 GB만 남습니다. Glukhov 측정에서 15 GB인 Mistral Small 3.2는 19,000 토큰에서 19 GB가 필요해 18%가 CPU에서 처리됐습니다. 베이스 모델 MMLU는 동급(80.7 대 81.1)이므로 컨텍스트를 짧게 유지하거나 Qwen3 14B를 쓰세요.',
          },
          {
            q: 'Llama 3.1 8B와 Llama 3.2는 어떻게 비교됩니까?',
            a: 'Llama 3.2 8B는 출시되지 않았습니다 — 3.2 시리즈는 1B, 3B, 멀티모달 11B/90B 변형만 도입했습니다. Llama 3.1 8B는 여전히 표준 8B Llama 참조 모델입니다. 6~8 GB VRAM에서 텍스트 전용 사용을 위해 여기서 비교한 세 모델 중에서는 Llama 3.1 8B를 고릅니다.',
          },
          {
            q: '도구 호출에는 Mistral Small 24B, Qwen 14B, Llama 8B 중 무엇이 가장 좋나요?',
            a: 'VRAM 12 GB에서 도구 호출에는 Qwen3 14B를 쓰세요. Berkeley BFCL 데이터에서 세 모델 중 가장 높고(FC 모드 41.03, Mistral-Small-2506 37.15, Llama 3.1 8B는 프롬프트 모드 25.83), Docker 테스트에서는 F1 0.971이었습니다. 이 수치는 BFCL 전체 카테고리에 대한 종합 정확도(%)이며, Mistral-Small-2506 항목의 링크는 로컬 Ollama 빌드가 아니라 Mistral의 API 문서로 연결됩니다. 16 GB 이상이면 Mistral Small 3.2가 더 큰 선택지입니다. 점수를 믿기 전에 직접 만든 도구 스키마로 시험하세요.',
          },
          {
            q: 'Qwen 2.5 14B와 Qwen3 14B 중 무엇을 써야 하나요?',
            a: 'Qwen2.5-Coder가 꼭 필요한 경우가 아니라면 Qwen3 14B입니다. Qwen3 14B는 더 최신 모델이고 전환 가능한 사고 모드가 있으며, 모델 카드는 비사고 모드에서도 수학·코드·상식 추론에서 Qwen2.5-Instruct를 능가한다고 밝힙니다. Q4_K_M에서 9.3 GB이므로 이 페이지의 12 GB VRAM 가이드가 그대로 적용됩니다. Qwen2.5 14B도 Ollama에서 계속 제공되며 다운로드는 9.0 GB, 컨텍스트 창은 32K입니다.',
          },
          {
            q: '3.1보다 새로운 Mistral Small이 있나요?',
            a: '네. Mistral Small 3.2(2025년 중반)는 같은 24B 크기에서 3.1보다 지시 따르기와 함수 호출이 개선되었고 가중치는 Apache 2.0입니다. Mistral Small 4(2026)는 119B 전문가 혼합 모델로 가중치가 약 121 GB여서 16 GB 카드에는 들어가지 않습니다.',
          },
          {
            q: 'Qwen에 24B 모델이 있나요?',
            a: '2026년 12월 20일에 확인한 Ollama의 Qwen 라이브러리에는 없습니다. Qwen3는 0.6B, 1.7B, 4B, 8B, 14B, 30B, 32B(및 235B)이고 Qwen3.6은 27B부터입니다. 이 비교의 24B 모델은 Mistral Small입니다. 가장 가까운 Qwen은 12 GB 카드라면 14B, 24 GB 카드라면 30B(19 GB)입니다.',
          },
          {
            q: '한국어로 쓰려면 어느 모델이 좋나요?',
            a: 'Llama 3.1의 공식 지원 언어는 8개(영어, 독일어, 스페인어, 프랑스어, 이탈리아어, 포르투갈어, 힌디어, 태국어)이며 한국어는 없습니다. Qwen3는 100개 이상의 언어 지원을 밝히고 있습니다. Mistral Small 3 베이스 모델 카드의 한국어 MMLU는 56.42로 일본어(74.46)나 중국어(70.35)보다 낮습니다. 직접 쓰는 한국어 문장으로 시험해 고르세요.',
          },
        ],
      },
      relatedReading: {
        title: '관련 자료',
        items: [
          '[코딩을 위한 최고의 14B 모델 비교](/ko/prompt-bites/best-14b-models-coding)',
          '[Qwen 14B vs Llama 3 8B: 로컬에서 어느 쪽이 더 잘 실행됩니까?](/ko/prompt-bites/qwen-14b-vs-llama-8b)',
          '[Qwen vs Llama vs Mistral: 완전 비교](/ko/local-llms/qwen-vs-llama-vs-mistral)',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Qwen3 Technical Report, Table 5 (arXiv 2505.09388)](https://arxiv.org/abs/2505.09388)',
          '[The Llama 3 Herd of Models (arXiv 2407.21783)](https://arxiv.org/abs/2407.21783)',
          '[Mistral-Small-24B-Base-2501 model card](https://huggingface.co/mistralai/Mistral-Small-24B-Base-2501)',
          '[Mistral-Small-3.2-24B-Instruct-2506 model card](https://huggingface.co/mistralai/Mistral-Small-3.2-24B-Instruct-2506)',
          '[Mistral-Small-4-119B-2603 model card](https://huggingface.co/mistralai/Mistral-Small-4-119B-2603)',
          '[Llama-3.1-8B model card](https://huggingface.co/meta-llama/Llama-3.1-8B)',
          '[Berkeley Function Calling Leaderboard data](https://gorilla.cs.berkeley.edu/data_overall.csv)',
          '[Docker blog: local LLM tool-calling evaluation](https://www.docker.com/blog/local-llm-tool-calling-a-practical-evaluation/)',
          '[Database Mart: Ollama benchmark on RTX 4090](https://www.databasemart.com/blog/ollama-gpu-benchmark-rtx4090)',
          '[Rost Glukhov: LLMs on a 16 GB GPU with Ollama](https://www.glukhov.org/llm-performance/benchmarks/choosing-best-llm-for-ollama-on-16gb-vram-gpu/)',
          '[Ollama docs: context length](https://docs.ollama.com/context-length)',
          '[Ollama: mistral-small](https://ollama.com/library/mistral-small)',
          '[Ollama: llama3.1](https://ollama.com/library/llama3.1)',
          '[Ollama: qwen3](https://ollama.com/library/qwen3)',
          '[Ollama: ministral-3](https://ollama.com/library/ministral-3)',
          '[Ollama: qwen3.5](https://ollama.com/library/qwen3.5)',
          '[Ollama: gemma4](https://ollama.com/library/gemma4)',
        ],
      },
    },
  },
}
