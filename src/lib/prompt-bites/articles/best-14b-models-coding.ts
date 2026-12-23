import type { Language } from '@/lib/blog/blogContent'
import type { PromptBiteArticle } from '../types'

export const article: Partial<Record<Language, PromptBiteArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'Model Comparisons',
    title: 'Best 14B Model for Coding?',
    dateModified: '2026-12-23',
    seoTitle: 'Best 14B LLM Models 2026: Coding and General Use',
    metaDescription: 'Best 14B LLM for coding? Qwen2.5-Coder 14B has the highest HumanEval of 3 models (89.6%, Qwen-reported), ~10 GB VRAM. Newer 9–12B models compared.',
    heroImage: '/images/best-14b-models-coding-humaneval-comparison-hero-en.webp',
    publishDate: '2026-05-18',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    current_models_mentioned: [
      'Qwen2.5-Coder 14B',
      'DeepSeek-Coder-V2-Lite',
      'Qwen3 14B',
      'Phi-4',
      'Gemma 4 12B',
      'Qwen3.5 9B',
      'Ministral 3 14B',
    ],
    current_hardware_mentioned: [],
    educationalLevel: 'Intermediate',
    audience: 'Developers choosing a 14B coding model for local use',
    parentArticle: '/local-llms/best-local-llms-for-coding',
    siblingBites: [
      'qwen-14b-vs-llama-8b',
      'best-moe-models-local-coding',
    ],
    is_living_page: false,
    leadAnswerBlock:
      'Qwen2.5-Coder 14B has the highest HumanEval of three 14B-class coding models compared here (89.6%, Qwen-reported) and needs about 10 GB VRAM at short context, but it dates from 2024; newer models such as Gemma 4 12B publish LiveCodeBench v6 results (72.0%, Google, read on 23 December 2026).',
    quickAnswerTop: {
      en: {
        question: 'Best 14B model for coding?',
        answer: 'Qwen2.5-Coder 14B has the highest HumanEval score of the three 14B-class coding models compared here: 89.6% in Qwen\'s own report, against 81.1% for DeepSeek-Coder-V2-Lite and 67.7% for StarCoder2 15B. The qwen2.5-coder:14b download is 9.0 GB; plan for about 10 GB VRAM at short context. The model dates from 2024, and newer 9–12B models publish LiveCodeBench v6 scores instead (read on 23 December 2026).',
        bullets: [
          'Qwen2.5-Coder 14B Instruct: 89.6% HumanEval, 9.0 GB download (ollama run qwen2.5-coder:14b)',
          'DeepSeek-Coder-V2-Lite (16B MoE, 2.4B active): 81.1% HumanEval, 8.9 GB download',
          'StarCoder2 15B Instruct: 67.7% HumanEval — all scores vendor-reported, not PromptQuorum measurements',
          'Newer models: Gemma 4 12B (72.0% LiveCodeBench v6, Google) and Qwen3.5 9B (65.6%, Qwen) — a different benchmark, so no direct comparison',
        ],
      },
      de: {
        question: 'Bestes 14B-Modell für Coding?',
        answer: 'Qwen2.5-Coder 14B hat unter den drei hier verglichenen 14B-Coding-Modellen den höchsten HumanEval-Wert: 89,6 % in Qwens eigenem Bericht, gegenüber 81,1 % für DeepSeek-Coder-V2-Lite und 67,7 % für StarCoder2 15B. Der Download von qwen2.5-coder:14b ist 9,0 GB groß; planen Sie etwa 10 GB VRAM ein. Das Modell stammt aus 2024; neuere 9–12B-Modelle nennen stattdessen LiveCodeBench-v6-Werte (gelesen am 23. Dezember 2026).',
        bullets: [
          'Qwen2.5-Coder 14B Instruct: 89,6 % HumanEval, 9,0 GB Download (ollama run qwen2.5-coder:14b)',
          'DeepSeek-Coder-V2-Lite (16B MoE, 2,4B aktiv): 81,1 % HumanEval, 8,9 GB Download',
          'StarCoder2 15B Instruct: 67,7 % HumanEval — alle Werte vom Hersteller berichtet, keine PromptQuorum-Messungen',
          'Neuere Modelle: Gemma 4 12B (72,0 % LiveCodeBench v6, Google) und Qwen3.5 9B (65,6 %, Qwen) — ein anderer Benchmark, daher kein direkter Vergleich',
        ],
      },
      fr: {
        question: 'Meilleur modèle 14B pour le coding ?',
        answer: 'Qwen2.5-Coder 14B obtient le meilleur score HumanEval des trois modèles de code 14B comparés ici : 89,6 % dans le rapport de Qwen, contre 81,1 % pour DeepSeek-Coder-V2-Lite et 67,7 % pour StarCoder2 15B. Le téléchargement de qwen2.5-coder:14b pèse 9,0 Go ; prévoyez environ 10 Go de VRAM. Le modèle date de 2024 ; des modèles récents de 9 à 12B publient plutôt des scores LiveCodeBench v6 (lu le 23 décembre 2026).',
        bullets: [
          'Qwen2.5-Coder 14B Instruct : 89,6 % HumanEval, 9,0 Go à télécharger (ollama run qwen2.5-coder:14b)',
          'DeepSeek-Coder-V2-Lite (16B MoE, 2,4B actifs) : 81,1 % HumanEval, 8,9 Go à télécharger',
          'StarCoder2 15B Instruct : 67,7 % HumanEval — scores publiés par les éditeurs, pas des mesures PromptQuorum',
          'Plus récents : Gemma 4 12B (72,0 % LiveCodeBench v6, Google) et Qwen3.5 9B (65,6 %, Qwen) — autre benchmark, donc pas de comparaison directe',
        ],
      },
      ja: {
        question: 'コーディングに最適な14Bモデルは？',
        answer: 'Qwen2.5-Coder 14Bは、ここで比較する14B級コーディングモデル3つの中でHumanEvalが最も高く、Qwen自身のレポートで89.6%です（DeepSeek-Coder-V2-Liteは81.1%、StarCoder2 15Bは67.7%）。qwen2.5-coder:14bのダウンロードは9.0 GBなので、約10 GBのVRAMを見込んでください。2024年のモデルで、新しい9〜12BモデルはLiveCodeBench v6のスコアを公表しています（2026年12月23日に読み取り）。',
        bullets: [
          'Qwen2.5-Coder 14B Instruct：HumanEval 89.6%、ダウンロード9.0 GB（ollama run qwen2.5-coder:14b）',
          'DeepSeek-Coder-V2-Lite（16B MoE、アクティブ2.4B）：HumanEval 81.1%、ダウンロード8.9 GB',
          'StarCoder2 15B Instruct：HumanEval 67.7% — いずれも各社の公表値であり、PromptQuorumの実測ではありません',
          '新しいモデル：Gemma 4 12B（LiveCodeBench v6 72.0%、Google）とQwen3.5 9B（65.6%、Qwen）— ベンチマークが異なるため直接比較はできません',
        ],
      },
      zh: {
        question: '编程最佳14B模型是哪款？',
        answer: '在这里比较的三款14B级编程模型中，Qwen2.5-Coder 14B 的 HumanEval 得分最高：Qwen 自己的报告给出 89.6%，DeepSeek-Coder-V2-Lite 为 81.1%，StarCoder2 15B 为 67.7%。qwen2.5-coder:14b 的下载大小为 9.0 GB，请预留约 10 GB 显存。该模型发布于2024年，较新的9–12B模型改为公布 LiveCodeBench v6 成绩（2026年12月23日阅读）。',
        bullets: [
          'Qwen2.5-Coder 14B Instruct：HumanEval 89.6%，下载 9.0 GB（ollama run qwen2.5-coder:14b）',
          'DeepSeek-Coder-V2-Lite（16B MoE，激活 2.4B）：HumanEval 81.1%，下载 8.9 GB',
          'StarCoder2 15B Instruct：HumanEval 67.7%——均为厂商公布数据，并非 PromptQuorum 实测',
          '较新的模型：Gemma 4 12B（LiveCodeBench v6 为 72.0%，Google）和 Qwen3.5 9B（65.6%，Qwen）——基准不同，不能直接比较',
        ],
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Qwen2.5-Coder 14B Instruct scores 89.6% on HumanEval in Qwen\'s own report, the highest of the three models compared here, and needs about 10 GB VRAM at short context (9.0 GB download)',
          'DeepSeek-Coder-V2-Lite is a 16B mixture-of-experts model (2.4B active parameters) that scores 81.1% on HumanEval from an 8.9 GB download',
          'StarCoder2 15B Instruct scores 67.7% on HumanEval and trails both models on this benchmark',
          'Qwen2.5-Coder 14B dates from 2024: Google reports 72.0% on LiveCodeBench v6 for Gemma 4 12B and Qwen reports 65.6% for Qwen3.5 9B, both smaller downloads (read on 23 December 2026)',
          'Context length, not the weights, decides whether a 14B model fits 12 GB: by PromptQuorum\'s arithmetic the KV cache adds about 1.6 GB at 8K tokens and 6.4 GB at 32K on top of the 9.0 GB download. All benchmark figures are vendor-reported, not PromptQuorum measurements',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Qwen2.5-Coder 14B Instruct scores 89.6% on HumanEval in Qwen\'s own report, the highest of the three 14B-class coding models compared here, and needs about 10 GB VRAM at short context; Qwen3-Coder has no 14B dense variant.',
          },
          {
            type: 'plain-terms',
            text: 'To run a 14B coding model locally, pick Qwen2.5-Coder 14B for the best HumanEval score or DeepSeek-Coder-V2-Lite as a MoE alternative; both need about 10 GB VRAM at short context. Newer models such as Gemma 4 12B and Qwen3.5 9B publish LiveCodeBench v6 scores, which cannot be compared directly.',
          },
        ],
      },
      body1: {
        title: 'Qwen2.5-Coder 14B Leads on HumanEval',
        content: [
          '<strong>Qwen2.5-Coder-14B-Instruct scores 89.6% on HumanEval in the <a href="https://arxiv.org/abs/2409.12186" class="text-primary hover:underline">Qwen2.5-Coder technical report</a>, the highest of the three models compared here.</strong> These are vendor-reported instruct-model results, not PromptQuorum measurements and not Q4_K_M results; quantized local builds can score slightly differently.',
          'DeepSeek-Coder-V2-Lite-Instruct scores 81.1% in the same table. It is a mixture-of-experts model with 16B total and 2.4B active parameters, so it is not a dense 14B model, but its 8.9 GB Ollama download puts it in the same VRAM class. The 8.5-point HumanEval gap favours Qwen; DeepSeek is a reasonable alternative if you already use it.',
          'StarCoder2-15B-Instruct-v0.1 scores 67.7% in the same table. It was trained on The Stack v2, but on HumanEval it trails both models above.',
          'The same table lists LiveCodeBench scores (questions from July 2024): 23.4% for Qwen2.5-Coder 14B, 16.3% for DeepSeek-Coder-V2-Lite and 12.1% for StarCoder2 15B. The ranking matches HumanEval.',
        ],
        columns: [
          'Model',
          'HumanEval (instruct)',
          'LiveCodeBench',
          'Architecture',
        ],
        rows: [
          { 'Model': 'Qwen2.5-Coder 14B', 'HumanEval (instruct)': '89.6%', 'LiveCodeBench': '23.4%', 'Architecture': '14.7B dense' },
          { 'Model': 'DeepSeek-Coder-V2-Lite', 'HumanEval (instruct)': '81.1%', 'LiveCodeBench': '16.3%', 'Architecture': '16B MoE (2.4B active)' },
          { 'Model': 'StarCoder2 15B', 'HumanEval (instruct)': '67.7%', 'LiveCodeBench': '12.1%', 'Architecture': '15B dense' },
        ],
        image: '/images/best-14b-models-coding-humaneval-comparison-hero-en.webp',
        imageCaption: '14B Models for Coding -- HumanEval (instruct, vendor-reported)',
      },
      newer: {
        title: 'Newer Models Near 14B Publish LiveCodeBench v6 Scores',
        content: [
          '<strong>Qwen2.5-Coder 14B dates from 2024, and newer models in the same VRAM class publish LiveCodeBench v6 scores instead of HumanEval.</strong> Google\'s <a href="https://huggingface.co/google/gemma-4-12B-it" class="text-primary hover:underline">Gemma 4 12B model card</a> lists 72.0% on LiveCodeBench v6 and the <a href="https://huggingface.co/Qwen/Qwen3.5-9B" class="text-primary hover:underline">Qwen3.5-9B model card</a> lists 65.6% (both read on 23 December 2026). Both Ollama downloads are smaller than the 9.0 GB of Qwen2.5-Coder 14B.',
          '<a href="https://ollama.com/library/ministral-3" class="text-primary hover:underline">Ministral 3 14B</a> (ministral-3:14b, 9.1 GB, 256K context) is a recent 14B model in the Ollama library. Mistral\'s <a href="https://huggingface.co/mistralai/Ministral-3-14B-Instruct-2512" class="text-primary hover:underline">model card</a> lists 64.6% on LiveCodeBench for the reasoning variant but no coding benchmark for the instruct variant, so the table shows none. Qwen3-Coder has no 14B, and the Qwen3.5 library on Ollama lists 9B and 27B but no 14B.',
          'LiveCodeBench v6 and HumanEval are different benchmarks, run by different vendors with their own settings, and PromptQuorum has not run any of these models, so the scores are each vendor\'s claim and not a ranking. According to its model card, Qwen3.5 9B operates in thinking mode by default, which adds output tokens before the answer.',
        ],
        columns: ['Model', 'Ollama tag', 'Download', 'Context', 'LiveCodeBench v6'],
        rows: [
          { 'Model': 'Gemma 4 12B', 'Ollama tag': 'gemma4:12b', 'Download': '7.7–8.0 GB', 'Context': '256K', 'LiveCodeBench v6': '72.0% (Google)' },
          { 'Model': 'Qwen3.5 9B', 'Ollama tag': 'qwen3.5:9b', 'Download': '6.6–7.6 GB', 'Context': '256K', 'LiveCodeBench v6': '65.6% (Qwen)' },
          { 'Model': 'Ministral 3 14B', 'Ollama tag': 'ministral-3:14b', 'Download': '9.1 GB', 'Context': '256K', 'LiveCodeBench v6': 'none listed (instruct)' },
        ],
      },
      body2: {
        title: 'Context Length Decides Whether a 14B Model Fits 12 GB',
        content: [
          '<strong>The 9.0 GB qwen2.5-coder:14b download holds only the weights; the KV cache for the context window comes on top.</strong> From the model\'s <a href="https://huggingface.co/Qwen/Qwen2.5-Coder-14B-Instruct/blob/main/config.json" class="text-primary hover:underline">published config</a> (48 layers, 8 key-value heads, head size 128), PromptQuorum calculates 196,608 bytes per token with the default f16 cache: about 1.6 GB at 8K tokens and 6.4 GB at 32K tokens. Weights plus cache then come to roughly 10.6 GB at 8K and 15.4 GB at 32K, before runtime buffers, so 32K does not fit a 12 GB card.',
          'Ollama\'s <a href="https://docs.ollama.com/context-length" class="text-primary hover:underline">context-length documentation</a> sets the default to 4k tokens below 24 GiB of VRAM and says coding tools should use at least 64,000 tokens. At 64,000 tokens the f16 cache alone would be about 12.6 GB, and the Ollama page for this model lists a 32K context limit. The <a href="https://docs.ollama.com/faq" class="text-primary hover:underline">Ollama FAQ</a> says the q8_0 cache type uses about half the memory of f16; the 32K cache (about 3.2 GB) would still exceed the 3.0 GB a 12 GB card has free after the weights.',
          'These cache figures are PromptQuorum arithmetic from the published config, not measured VRAM readings, and PromptQuorum has not measured tokens per second for these models, so no speed figure is given (read on 23 December 2026).',
          'For a broader comparison of coding models at other sizes and VRAM tiers, see the <a href="/prompt-bites/best-local-llm-coding-12gb-vram" class="text-primary hover:underline">best coding LLM for 12 GB VRAM</a> guide.',
        ],
        image: '/images/best-14b-models-coding-vram-headroom-hero-en.webp',
        imageCaption: 'Memory for Qwen2.5-Coder 14B -- 9.0 GB weights plus KV cache by context length',
      },
      general14b: {
        title: 'Best General-Purpose 14B Models: Qwen3 14B and Phi-4',
        content: [
          '<strong>For non-coding work, the two main general-purpose 14B models on Ollama are Qwen3 14B (qwen3:14b, 9.3 GB download, 40K context) and Phi-4 (phi4:14b, 9.1 GB download, 16K context).</strong> Both fit on a 12 GB card at the default Q4 quantization, in the same VRAM class as the coding models above.',
          'In the <a href="https://arxiv.org/abs/2505.09388" class="text-primary hover:underline">Qwen3 technical report</a>, Qwen3-14B scores 29.0 on LiveCodeBench v5 in non-thinking mode against 25.2 for Phi-4; Qwen reports 63.5 with thinking enabled. The <a href="https://huggingface.co/Qwen/Qwen3-14B" class="text-primary hover:underline">Qwen3-14B model card</a> lists support for 100+ languages and dialects, while the <a href="https://huggingface.co/microsoft/phi-4" class="text-primary hover:underline">Phi-4 model card</a> says the model was trained primarily on English text and that other languages perform worse (both read on 23 December 2026). PromptQuorum has not run a head-to-head benchmark of the general models.',
        ],
        columns: ['Model', 'Ollama tag', 'Download', 'Context'],
        rows: [
          { 'Model': 'Qwen3 14B', 'Ollama tag': 'qwen3:14b', 'Download': '9.3 GB', 'Context': '40K' },
          { 'Model': 'Phi-4', 'Ollama tag': 'phi4:14b', 'Download': '9.1 GB', 'Context': '16K' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Quick Answers About 14B Coding Models',
        faqs: [
          {
            q: 'What is the best 14B model overall?',
            a: 'There is no single winner. Among the three 14B-class coding models compared here, Qwen2.5-Coder 14B has the highest HumanEval score; for general chat and reasoning, Qwen3 14B and Phi-4 are the main choices on Ollama, at about 9 GB each. Newer 9–12B models are covered above.',
          },
          {
            q: 'How much VRAM does a 14B model need?',
            a: 'The 14B downloads on Ollama are 9.0–9.3 GB at the default Q4 quantization, plus the KV cache. By PromptQuorum\'s arithmetic for Qwen2.5-Coder 14B that cache is about 1.6 GB at 8K tokens: a 12 GB card works for short context, while at 32K the total is about 15.4 GB, so plan for 16 GB or more.',
          },
          {
            q: 'Can Qwen2.5-Coder 14B run on 8 GB VRAM?',
            a: 'Not reliably. At Q4_K_M the model needs about 10 GB VRAM at short context. The Q3_K_M file is 7.3 GB in the Ollama library (read on 23 December 2026), so it could fit 8 GB only at very short context. Smaller quantizations generally give up some quality for size; PromptQuorum has not measured how much for this model. A better option for 8 GB VRAM is Qwen2.5-Coder 7B or DeepSeek Coder 7B.',
          },
          {
            q: 'How does Qwen2.5-Coder 14B compare to DeepSeek-Coder-V2-Lite on real tasks?',
            a: 'PromptQuorum has no like-for-like measurement on real tasks. On the HumanEval figures in Qwen\'s report, Qwen2.5-Coder 14B leads DeepSeek-Coder-V2-Lite by 8.5 points (89.6 vs 81.1). HumanEval is a Python benchmark, so it says little about languages such as Rust or Go.',
          },
          {
            q: 'Is a 14B coding model better than a 34B general model for code?',
            a: 'Not necessarily. Code-tuned models can close much of the gap to larger general models on code tasks, but PromptQuorum has no like-for-like measurement here. See the <a href="/prompt-bites/qwen-coder-vs-deepseek-coder" class="text-primary hover:underline">Qwen Coder vs DeepSeek Coder comparison</a> for benchmark detail.',
          },
          {
            q: 'What quantization should I use for a 14B coding model?',
            a: 'Q4_K_M is the common default: it keeps most of the FP16 quality at well under half the memory, though the loss varies by model and task. Q5_K_M is listed at 11 GB on the Ollama tags page for qwen2.5-coder:14b (read on 23 December 2026), about 2 GB more than the 9.0 GB of Q4_K_M, so on a 12 GB card there is little room for context; it only makes sense with 16 GB or more.',
          },
          {
            q: 'Is there a Qwen3-Coder 14B model?',
            a: 'No. Qwen\'s Qwen3-Coder line ships as a 30B-A3B mixture-of-experts model (30.5B total, 3.3B active) and a 480B-A35B flagship, and the Ollama library lists only 30B and 480B tags, so there is no 14B dense Qwen3-Coder. Qwen2.5-Coder 14B, compared above, is Qwen\'s dense 14B coding model (read on 23 December 2026).',
          },
          {
            q: 'Is there a newer model than Qwen2.5-Coder 14B for a 12 GB card?',
            a: 'Yes. Gemma 4 12B (gemma4:12b, download 7.7–8.0 GB) and Qwen3.5 9B (qwen3.5:9b, download 6.6–7.6 GB) fit a 12 GB card with a smaller weights download, and Ministral 3 14B (ministral-3:14b, download 9.1 GB) is a recent 14B model on Ollama. Their vendors publish LiveCodeBench v6 scores (72.0% for Gemma 4 12B, 65.6% for Qwen3.5 9B), not HumanEval, so PromptQuorum cannot rank them against Qwen2.5-Coder 14B (read on 23 December 2026).',
          },
        ],
      },
      relatedReading: {
        title: 'Related Guides',
        items: [
          '[Best Coding LLM for 12 GB VRAM](/prompt-bites/best-local-llm-coding-12gb-vram) -- Gemma 4 12B and alternatives',
          '[Best MoE Models for Local Coding](/prompt-bites/best-moe-models-local-coding) -- MoE coding models',
          '[Qwen Coder vs DeepSeek Coder](/prompt-bites/qwen-coder-vs-deepseek-coder) -- benchmark comparison',
          '[Best Local LLMs for Coding](/local-llms/best-local-llms-for-coding) -- overview',
          '[Continue.dev Acquired by Cursor: Shutdown and Alternatives](/prompt-bites/cursor-pro-vs-continue-dev) -- coding tool comparison',
        ],
      },
    },
    last_full_refresh: '2026-12-23',
  },
  de: {
    designSkin: 'hub',
    theme: 'Model Comparisons',
    title: 'Bestes 14B-Modell für Coding?',
    seoTitle: 'Beste 14B-LLM-Modelle 2026: Coding und Allgemeinnutzung',
    metaDescription: 'Bestes 14B-LLM fürs Coding? Qwen2.5-Coder 14B: höchster HumanEval von 3 Modellen (89,6 %, Qwen-Angabe), ~10 GB VRAM. Neuere 9–12B-Modelle im Vergleich.',
    heroImage: '/images/best-14b-models-coding-humaneval-comparison-hero-de.webp',
    publishDate: '2026-05-18',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    leadAnswerBlock:
      'Qwen2.5-Coder 14B hat unter den drei hier verglichenen 14B-Coding-Modellen den höchsten HumanEval-Wert (89,6 %, Qwen-Angabe) und braucht bei kurzem Kontext etwa 10 GB VRAM, stammt aber aus 2024; neuere Modelle wie Gemma 4 12B nennen stattdessen LiveCodeBench-v6-Werte (72,0 %, Google, gelesen am 23. Dezember 2026).',
    quickAnswerTop: {
      de: {
        question: 'Bestes 14B-Modell für Coding?',
        answer: 'Qwen2.5-Coder 14B hat unter den drei hier verglichenen 14B-Coding-Modellen den höchsten HumanEval-Wert: 89,6 % in Qwens eigenem Bericht, gegenüber 81,1 % für DeepSeek-Coder-V2-Lite und 67,7 % für StarCoder2 15B. Der Download von qwen2.5-coder:14b ist 9,0 GB groß; planen Sie bei kurzem Kontext etwa 10 GB VRAM ein. Das Modell stammt aus 2024; neuere 9–12B-Modelle nennen stattdessen LiveCodeBench-v6-Werte (gelesen am 23. Dezember 2026).',
        bullets: [
          'Qwen2.5-Coder 14B Instruct: 89,6 % HumanEval, 9,0 GB Download (ollama run qwen2.5-coder:14b)',
          'DeepSeek-Coder-V2-Lite (16B MoE, 2,4B aktiv): 81,1 % HumanEval, 8,9 GB Download',
          'StarCoder2 15B Instruct: 67,7 % HumanEval — alle Werte vom Hersteller berichtet, keine PromptQuorum-Messungen',
          'Neuere Modelle: Gemma 4 12B (72,0 % LiveCodeBench v6, Google) und Qwen3.5 9B (65,6 %, Qwen) — ein anderer Benchmark, daher kein direkter Vergleich',
        ],
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Qwen2.5-Coder 14B Instruct erzielt in Qwens eigenem Bericht 89,6 % auf HumanEval, den höchsten Wert der drei hier verglichenen Modelle, und braucht bei kurzem Kontext etwa 10 GB VRAM (9,0 GB Download)',
          'DeepSeek-Coder-V2-Lite ist ein 16B-Mixture-of-Experts-Modell (2,4B aktive Parameter) und erzielt 81,1 % auf HumanEval bei 8,9 GB Download',
          'StarCoder2 15B Instruct erzielt 67,7 % auf HumanEval und liegt bei diesem Benchmark hinter beiden Modellen',
          'Qwen2.5-Coder 14B stammt aus 2024: Google nennt 72,0 % auf LiveCodeBench v6 für Gemma 4 12B, Qwen nennt 65,6 % für Qwen3.5 9B; beide Downloads sind kleiner (gelesen am 23. Dezember 2026)',
          'Die Kontextlänge, nicht die Gewichte, entscheidet, ob ein 14B-Modell auf 12 GB passt: Nach PromptQuorums Rechnung kommen zu den 9,0 GB Download etwa 1,6 GB KV-Cache bei 8K und 6,4 GB bei 32K Tokens hinzu. Alle Benchmark-Werte sind Herstellerangaben, keine PromptQuorum-Messungen',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Qwen2.5-Coder 14B Instruct erzielt in Qwens eigenem Bericht 89,6 % auf HumanEval, den höchsten Wert der drei hier verglichenen 14B-Coding-Modelle, und braucht bei kurzem Kontext etwa 10 GB VRAM; Qwen3-Coder gibt es nicht als dichtes 14B-Modell.',
          },
          {
            type: 'plain-terms',
            text: 'Für ein lokales 14B-Coding-Modell wählen Sie Qwen2.5-Coder 14B für den besten HumanEval-Wert oder DeepSeek-Coder-V2-Lite als MoE-Alternative; beide brauchen bei kurzem Kontext etwa 10 GB VRAM. Neuere Modelle wie Gemma 4 12B und Qwen3.5 9B nennen LiveCodeBench-v6-Werte, die sich nicht direkt vergleichen lassen.',
          },
        ],
      },
      body1: {
        title: 'Qwen2.5-Coder 14B führt beim HumanEval',
        content: [
          '<strong>Qwen2.5-Coder-14B-Instruct erzielt im <a href="https://arxiv.org/abs/2409.12186" class="text-primary hover:underline">Qwen2.5-Coder-Technical-Report</a> 89,6 % auf HumanEval, den höchsten Wert der drei hier verglichenen Modelle.</strong> Es sind vom Hersteller berichtete Instruct-Ergebnisse, keine PromptQuorum-Messungen und keine Q4_K_M-Ergebnisse; quantisierte lokale Builds können leicht abweichen.',
          'DeepSeek-Coder-V2-Lite-Instruct erzielt in derselben Tabelle 81,1 %. Es ist ein Mixture-of-Experts-Modell mit 16B Gesamt- und 2,4B aktiven Parametern, also kein dichtes 14B-Modell, doch der 8,9-GB-Ollama-Download ordnet es in dieselbe VRAM-Klasse ein. Der Abstand von 8,5 Punkten auf HumanEval spricht für Qwen; DeepSeek bleibt eine vernünftige Alternative, wenn Sie es bereits nutzen.',
          'StarCoder2-15B-Instruct-v0.1 erzielt in derselben Tabelle 67,7 %. Es wurde auf The Stack v2 trainiert, liegt auf HumanEval aber hinter beiden oben genannten Modellen.',
          'Dieselbe Tabelle nennt auch LiveCodeBench-Werte (Aufgaben ab Juli 2024): 23,4 % für Qwen2.5-Coder 14B, 16,3 % für DeepSeek-Coder-V2-Lite und 12,1 % für StarCoder2 15B. Die Reihenfolge entspricht der von HumanEval.',
        ],
        columns: [
          'Modell',
          'HumanEval (Instruct)',
          'LiveCodeBench',
          'Architektur',
        ],
        rows: [
          { 'Modell': 'Qwen2.5-Coder 14B', 'HumanEval (Instruct)': '89,6 %', 'LiveCodeBench': '23,4 %', 'Architektur': '14,7B dicht' },
          { 'Modell': 'DeepSeek-Coder-V2-Lite', 'HumanEval (Instruct)': '81,1 %', 'LiveCodeBench': '16,3 %', 'Architektur': '16B MoE (2,4B aktiv)' },
          { 'Modell': 'StarCoder2 15B', 'HumanEval (Instruct)': '67,7 %', 'LiveCodeBench': '12,1 %', 'Architektur': '15B dicht' },
        ],
        image: '/images/best-14b-models-coding-humaneval-comparison-hero-de.webp',
        imageCaption: '14B-Modelle für Coding -- HumanEval (Instruct, Herstellerangaben)',
      },
      newer: {
        title: 'Neuere Modelle um 14B nennen LiveCodeBench-v6-Werte',
        content: [
          '<strong>Qwen2.5-Coder 14B stammt aus 2024, und neuere Modelle derselben VRAM-Klasse nennen LiveCodeBench-v6-Werte statt HumanEval.</strong> Googles <a href="https://huggingface.co/google/gemma-4-12B-it" class="text-primary hover:underline">Modellkarte von Gemma 4 12B</a> nennt 72,0 % auf LiveCodeBench v6, die <a href="https://huggingface.co/Qwen/Qwen3.5-9B" class="text-primary hover:underline">Modellkarte von Qwen3.5-9B</a> 65,6 % (beide gelesen am 23. Dezember 2026). Beide Ollama-Downloads sind kleiner als die 9,0 GB von Qwen2.5-Coder 14B.',
          '<a href="https://ollama.com/library/ministral-3" class="text-primary hover:underline">Ministral 3 14B</a> (ministral-3:14b, 9,1 GB, 256K Kontext) ist ein aktuelles 14B-Modell in der Ollama-Bibliothek. Mistrals <a href="https://huggingface.co/mistralai/Ministral-3-14B-Instruct-2512" class="text-primary hover:underline">Modellkarte</a> nennt 64,6 % auf LiveCodeBench für die Reasoning-Variante, aber keinen Coding-Benchmark für die Instruct-Variante, daher zeigt die Tabelle keinen Wert. Qwen3-Coder gibt es nicht als 14B, und die Qwen3.5-Bibliothek auf Ollama führt 9B und 27B, aber kein 14B.',
          'LiveCodeBench v6 und HumanEval sind verschiedene Benchmarks, von verschiedenen Herstellern mit eigenen Einstellungen durchgeführt, und PromptQuorum hat keines dieser Modelle selbst ausgeführt; die Werte sind daher Herstellerangaben und keine Rangliste. Laut Modellkarte arbeitet Qwen3.5 9B standardmäßig im Thinking-Modus, was vor der Antwort zusätzliche Ausgabe-Tokens erzeugt.',
        ],
        columns: ['Modell', 'Ollama-Tag', 'Download', 'Kontext', 'LiveCodeBench v6'],
        rows: [
          { 'Modell': 'Gemma 4 12B', 'Ollama-Tag': 'gemma4:12b', 'Download': '7,7–8,0 GB', 'Kontext': '256K', 'LiveCodeBench v6': '72,0 % (Google)' },
          { 'Modell': 'Qwen3.5 9B', 'Ollama-Tag': 'qwen3.5:9b', 'Download': '6,6–7,6 GB', 'Kontext': '256K', 'LiveCodeBench v6': '65,6 % (Qwen)' },
          { 'Modell': 'Ministral 3 14B', 'Ollama-Tag': 'ministral-3:14b', 'Download': '9,1 GB', 'Kontext': '256K', 'LiveCodeBench v6': 'keiner (Instruct)' },
        ],
      },
      body2: {
        title: 'Die Kontextlänge entscheidet, ob ein 14B-Modell auf 12 GB passt',
        content: [
          '<strong>Der Download von qwen2.5-coder:14b (9,0 GB) enthält nur die Gewichte; der KV-Cache für das Kontextfenster kommt hinzu.</strong> Aus der <a href="https://huggingface.co/Qwen/Qwen2.5-Coder-14B-Instruct/blob/main/config.json" class="text-primary hover:underline">veröffentlichten Konfiguration</a> des Modells (48 Schichten, 8 Key-Value-Köpfe, Kopfgröße 128) errechnet PromptQuorum 196.608 Byte pro Token beim Standard-Cache f16: etwa 1,6 GB bei 8K Tokens und 6,4 GB bei 32K Tokens. Gewichte plus Cache ergeben damit grob 10,6 GB bei 8K und 15,4 GB bei 32K, noch ohne Laufzeitpuffer; 32K passt also nicht auf eine 12-GB-Karte.',
          'Die <a href="https://docs.ollama.com/context-length" class="text-primary hover:underline">Kontextlängen-Dokumentation</a> von Ollama setzt den Standard bei weniger als 24 GiB VRAM auf 4k Tokens und nennt für Coding-Tools mindestens 64.000 Tokens. Bei 64.000 Tokens läge allein der f16-Cache bei etwa 12,6 GB, und die Ollama-Seite dieses Modells nennt ein Kontextlimit von 32K. Die <a href="https://docs.ollama.com/faq" class="text-primary hover:underline">Ollama-FAQ</a> sagt, der Cache-Typ q8_0 brauche etwa die Hälfte des Speichers von f16; der 32K-Cache (etwa 3,2 GB) läge dann immer noch über den 3,0 GB, die eine 12-GB-Karte nach den Gewichten frei hat.',
          'Diese Cache-Werte sind PromptQuorum-Rechnungen aus der veröffentlichten Konfiguration, keine gemessenen VRAM-Werte, und PromptQuorum hat die Tokens pro Sekunde dieser Modelle nicht gemessen; daher nennt die Seite keine Geschwindigkeit (gelesen am 23. Dezember 2026).',
          'Einen umfassenderen Vergleich von Coding-Modellen bei anderen Größen und VRAM-Tiers finden Sie im <a href="/de/prompt-bites/best-local-llm-coding-12gb-vram" class="text-primary hover:underline">Leitfaden für das beste Coding-LLM mit 12 GB VRAM</a>.',
        ],
        image: '/images/best-14b-models-coding-vram-headroom-hero-de.webp',
        imageCaption: 'Speicherbedarf von Qwen2.5-Coder 14B -- 9,0 GB Gewichte plus KV-Cache je Kontextlänge',
      },
      general14b: {
        title: 'Beste allgemeine 14B-Modelle: Qwen3 14B und Phi-4',
        content: [
          '<strong>Für Aufgaben außerhalb des Codings sind Qwen3 14B (qwen3:14b, 9,3 GB Download, 40K Kontext) und Phi-4 (phi4:14b, 9,1 GB Download, 16K Kontext) die beiden wichtigsten allgemeinen 14B-Modelle auf Ollama.</strong> Beide passen in der Standard-Quantisierung Q4 auf eine 12-GB-Karte und liegen in derselben VRAM-Klasse wie die Coding-Modelle oben.',
          'Im <a href="https://arxiv.org/abs/2505.09388" class="text-primary hover:underline">Qwen3-Technical-Report</a> erzielt Qwen3-14B im Nicht-Denkmodus 29,0 auf LiveCodeBench v5, Phi-4 25,2; mit aktiviertem Denkmodus nennt Qwen 63,5. Die <a href="https://huggingface.co/Qwen/Qwen3-14B" class="text-primary hover:underline">Modellkarte von Qwen3-14B</a> nennt Unterstützung für über 100 Sprachen und Dialekte, während die <a href="https://huggingface.co/microsoft/phi-4" class="text-primary hover:underline">Modellkarte von Phi-4</a> angibt, das Modell sei überwiegend mit englischem Text trainiert und andere Sprachen schnitten schlechter ab (beide gelesen am 23. Dezember 2026). Einen direkten Benchmark-Vergleich der allgemeinen Modelle hat PromptQuorum nicht durchgeführt.',
        ],
        columns: ['Modell', 'Ollama-Tag', 'Download', 'Kontext'],
        rows: [
          { 'Modell': 'Qwen3 14B', 'Ollama-Tag': 'qwen3:14b', 'Download': '9,3 GB', 'Kontext': '40K' },
          { 'Modell': 'Phi-4', 'Ollama-Tag': 'phi4:14b', 'Download': '9,1 GB', 'Kontext': '16K' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Schnelle Antworten zu 14B-Coding-Modellen',
        faqs: [
          {
            q: 'Was ist das beste 14B-Modell insgesamt?',
            a: 'Einen einzelnen Sieger gibt es nicht. Unter den drei hier verglichenen 14B-Coding-Modellen hat Qwen2.5-Coder 14B den höchsten HumanEval-Wert; für allgemeinen Chat und Reasoning sind Qwen3 14B und Phi-4 auf Ollama die wichtigsten Optionen, jeweils etwa 9 GB groß. Neuere 9–12B-Modelle behandelt der Abschnitt oben.',
          },
          {
            q: 'Wie viel VRAM braucht ein 14B-Modell?',
            a: 'Die 14B-Downloads auf Ollama sind bei der Standard-Quantisierung Q4 9,0–9,3 GB groß, dazu kommt der KV-Cache. Nach PromptQuorums Rechnung für Qwen2.5-Coder 14B sind das etwa 1,6 GB bei 8K Tokens: Eine 12-GB-Karte reicht für kurzen Kontext, bei 32K liegt der Gesamtbedarf bei etwa 15,4 GB, planen Sie dafür 16 GB oder mehr ein.',
          },
          {
            q: 'Kann Qwen2.5-Coder 14B mit 8 GB VRAM betrieben werden?',
            a: 'Nicht zuverlässig. Bei Q4_K_M braucht das Modell bei kurzem Kontext etwa 10 GB VRAM. Die Q3_K_M-Datei ist in der Ollama-Bibliothek 7,3 GB groß (gelesen am 23. Dezember 2026) und könnte daher nur bei sehr kurzem Kontext in 8 GB passen. Kleinere Quantisierungen opfern in der Regel etwas Qualität für weniger Größe; wie viel es bei diesem Modell ist, hat PromptQuorum nicht gemessen. Eine bessere Option für 8 GB VRAM ist Qwen2.5-Coder 7B oder DeepSeek Coder 7B.',
          },
          {
            q: 'Wie verhalten sich Qwen2.5-Coder 14B und DeepSeek-Coder-V2-Lite bei realen Aufgaben?',
            a: 'PromptQuorum hat keine direkte Messung an realen Aufgaben. Nach den HumanEval-Werten in Qwens Bericht liegt Qwen2.5-Coder 14B 8,5 Punkte vor DeepSeek-Coder-V2-Lite (89,6 vs. 81,1). HumanEval ist ein Python-Benchmark und sagt über Sprachen wie Rust oder Go wenig aus.',
          },
          {
            q: 'Ist ein 14B-Coding-Modell besser als ein generisches 34B-Modell für Code?',
            a: 'Nicht unbedingt. Code-optimierte Modelle können bei Code-Aufgaben einen Großteil des Abstands zu größeren Allzweckmodellen schließen, doch PromptQuorum hat hier keine direkte Vergleichsmessung. Siehe den <a href="/de/prompt-bites/qwen-coder-vs-deepseek-coder" class="text-primary hover:underline">Vergleich Qwen Coder vs. DeepSeek Coder</a> für Benchmark-Details.',
          },
          {
            q: 'Welche Quantisierung sollte ich für ein 14B-Coding-Modell verwenden?',
            a: 'Q4_K_M ist der übliche Standard: Es behält den Großteil der FP16-Qualität bei deutlich weniger als der Hälfte des Speichers, wobei der Verlust je nach Modell und Aufgabe variiert. Q5_K_M wird auf der Ollama-Tags-Seite von qwen2.5-coder:14b mit 11 GB geführt (gelesen am 23. Dezember 2026), etwa 2 GB mehr als die 9,0 GB von Q4_K_M; auf einer 12-GB-Karte bleibt damit wenig Platz für Kontext, sinnvoll ist es erst ab 16 GB oder mehr.',
          },
          {
            q: 'Gibt es ein Qwen3-Coder-14B-Modell?',
            a: 'Nein. Qwens Qwen3-Coder-Reihe erscheint als Mixture-of-Experts-Modell mit 30B-A3B (30,5B gesamt, 3,3B aktiv) und als 480B-A35B-Flaggschiff, und die Ollama-Bibliothek führt nur die Tags 30B und 480B; ein dichtes 14B-Qwen3-Coder-Modell gibt es also nicht. Qwen2.5-Coder 14B, oben verglichen, ist Qwens dichtes 14B-Coding-Modell (gelesen am 23. Dezember 2026).',
          },
          {
            q: 'Gibt es ein neueres Modell als Qwen2.5-Coder 14B für eine 12-GB-Karte?',
            a: 'Ja. Gemma 4 12B (gemma4:12b, Download 7,7–8,0 GB) und Qwen3.5 9B (qwen3.5:9b, Download 6,6–7,6 GB) passen auf eine 12-GB-Karte und haben einen kleineren Gewichte-Download; Ministral 3 14B (ministral-3:14b, Download 9,1 GB) ist ein aktuelles 14B-Modell auf Ollama. Ihre Hersteller nennen LiveCodeBench-v6-Werte (72,0 % für Gemma 4 12B, 65,6 % für Qwen3.5 9B), keinen HumanEval-Wert; PromptQuorum kann sie daher nicht gegen Qwen2.5-Coder 14B einordnen (gelesen am 23. Dezember 2026).',
          },
        ],
      },
      relatedReading: {
        title: 'Verwandte Leitfäden',
        items: [
          '[Bestes Coding-LLM für 12 GB VRAM](/de/prompt-bites/best-local-llm-coding-12gb-vram) -- Gemma 4 12B und Alternativen',
          '[Beste MoE-Modelle für lokales Coding](/de/prompt-bites/best-moe-models-local-coding) -- MoE-Coding-Modelle',
          '[Qwen Coder vs. DeepSeek Coder](/de/prompt-bites/qwen-coder-vs-deepseek-coder) -- Benchmark-Vergleich',
          '[Beste lokale LLMs fürs Coding](/de/local-llms/best-local-llms-for-coding) -- Übersicht',
          '[Continue.dev von Cursor übernommen: Einstellung und Alternativen](/de/prompt-bites/cursor-pro-vs-continue-dev) -- Vergleich von Coding-Tools',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    theme: 'Model Comparisons',
    title: 'Meilleur modèle 14B pour le coding ?',
    seoTitle: 'Meilleurs LLM 14B en 2026 : coding et usage général',
    metaDescription: 'Meilleur LLM 14B pour coder ? Qwen2.5-Coder 14B a le HumanEval le plus élevé de 3 modèles (89,6 %, chiffre Qwen), ~10 Go de VRAM. Modèles 9–12B comparés.',
    heroImage: '/images/best-14b-models-coding-humaneval-comparison-hero-fr.webp',
    publishDate: '2026-05-18',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    leadAnswerBlock:
      'Qwen2.5-Coder 14B a le meilleur score HumanEval de trois modèles de code 14B comparés (89,6 %, chiffre Qwen) pour environ 10 Go de VRAM (contexte court), mais date de 2024 ; Gemma 4 12B, plus récent, publie LiveCodeBench v6 (72,0 %, Google, lu le 23 décembre 2026).',
    quickAnswerTop: {
      fr: {
        question: 'Meilleur modèle 14B pour le coding ?',
        answer: 'Qwen2.5-Coder 14B obtient le meilleur score HumanEval des trois modèles de code 14B comparés ici : 89,6 % dans le rapport de Qwen, contre 81,1 % pour DeepSeek-Coder-V2-Lite et 67,7 % pour StarCoder2 15B. Le téléchargement de qwen2.5-coder:14b pèse 9,0 Go ; prévoyez environ 10 Go de VRAM avec un contexte court. Le modèle date de 2024 ; des modèles récents de 9 à 12B publient plutôt des scores LiveCodeBench v6 (lu le 23 décembre 2026).',
        bullets: [
          'Qwen2.5-Coder 14B Instruct : 89,6 % HumanEval, 9,0 Go à télécharger (ollama run qwen2.5-coder:14b)',
          'DeepSeek-Coder-V2-Lite (16B MoE, 2,4B actifs) : 81,1 % HumanEval, 8,9 Go à télécharger',
          'StarCoder2 15B Instruct : 67,7 % HumanEval — scores publiés par les éditeurs, pas des mesures PromptQuorum',
          'Plus récents : Gemma 4 12B (72,0 % LiveCodeBench v6, Google) et Qwen3.5 9B (65,6 %, Qwen) — autre benchmark, donc pas de comparaison directe',
        ],
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Qwen2.5-Coder 14B Instruct obtient 89,6 % sur HumanEval dans le rapport de Qwen, le meilleur score des trois modèles comparés ici, et demande environ 10 Go de VRAM avec un contexte court (9,0 Go à télécharger)',
          'DeepSeek-Coder-V2-Lite est un modèle 16B à mélange d\'experts (2,4B de paramètres actifs) qui obtient 81,1 % sur HumanEval pour 8,9 Go à télécharger',
          'StarCoder2 15B Instruct obtient 67,7 % sur HumanEval et reste derrière les deux autres sur ce benchmark',
          'Qwen2.5-Coder 14B date de 2024 : Google annonce 72,0 % sur LiveCodeBench v6 pour Gemma 4 12B et Qwen 65,6 % pour Qwen3.5 9B, deux téléchargements plus petits (lu le 23 décembre 2026)',
          'La longueur de contexte, et non les poids, décide si un modèle 14B tient dans 12 Go : d\'après le calcul de PromptQuorum, le cache KV ajoute environ 1,6 Go à 8K tokens et 6,4 Go à 32K, en plus des 9,0 Go téléchargés. Tous les chiffres de benchmark viennent des éditeurs, pas de mesures PromptQuorum',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Qwen2.5-Coder 14B Instruct obtient 89,6 % sur HumanEval dans le rapport de Qwen, le meilleur score des trois modèles de coding 14B comparés ici, et nécessite environ 10 Go de VRAM avec un contexte court ; Qwen3-Coder n\'existe pas en version dense 14B.',
          },
          {
            type: 'plain-terms',
            text: 'Pour un modèle de code 14B en local, choisissez Qwen2.5-Coder 14B pour le meilleur score HumanEval ou DeepSeek-Coder-V2-Lite comme alternative MoE ; les deux demandent environ 10 Go de VRAM avec un contexte court. Des modèles récents comme Gemma 4 12B et Qwen3.5 9B publient des scores LiveCodeBench v6, qui ne se comparent pas directement.',
          },
        ],
      },
      body1: {
        title: 'Qwen2.5-Coder 14B en tête sur HumanEval',
        content: [
          '<strong>Qwen2.5-Coder-14B-Instruct obtient 89,6 % sur HumanEval dans le <a href="https://arxiv.org/abs/2409.12186" class="text-primary hover:underline">rapport technique Qwen2.5-Coder</a>, le meilleur score des trois modèles comparés ici.</strong> Ce sont des résultats instruct publiés par l\'éditeur, pas des mesures PromptQuorum ni des résultats en Q4_K_M ; les versions locales quantifiées peuvent donner des scores légèrement différents.',
          'DeepSeek-Coder-V2-Lite-Instruct obtient 81,1 % dans le même tableau. C\'est un modèle à mélange d\'experts de 16B au total et 2,4B actifs, donc pas un modèle dense de 14B, mais son téléchargement Ollama de 8,9 Go le place dans la même classe de VRAM. L\'écart de 8,5 points sur HumanEval favorise Qwen ; DeepSeek reste une alternative raisonnable si vous l\'utilisez déjà.',
          'StarCoder2-15B-Instruct-v0.1 obtient 67,7 % dans le même tableau. Entraîné sur The Stack v2, il reste sur HumanEval derrière les deux modèles ci-dessus.',
          'Le même tableau donne aussi des scores LiveCodeBench (questions à partir de juillet 2024) : 23,4 % pour Qwen2.5-Coder 14B, 16,3 % pour DeepSeek-Coder-V2-Lite et 12,1 % pour StarCoder2 15B. L\'ordre est le même qu\'avec HumanEval.',
        ],
        columns: [
          'Modèle',
          'HumanEval (instruct)',
          'LiveCodeBench',
          'Architecture',
        ],
        rows: [
          { 'Modèle': 'Qwen2.5-Coder 14B', 'HumanEval (instruct)': '89,6 %', 'LiveCodeBench': '23,4 %', 'Architecture': '14,7B dense' },
          { 'Modèle': 'DeepSeek-Coder-V2-Lite', 'HumanEval (instruct)': '81,1 %', 'LiveCodeBench': '16,3 %', 'Architecture': '16B MoE (2,4B actifs)' },
          { 'Modèle': 'StarCoder2 15B', 'HumanEval (instruct)': '67,7 %', 'LiveCodeBench': '12,1 %', 'Architecture': '15B dense' },
        ],
        image: '/images/best-14b-models-coding-humaneval-comparison-hero-fr.webp',
        imageCaption: 'Modèles 14B pour le code -- HumanEval (instruct, chiffres éditeurs)',
      },
      newer: {
        title: 'Les modèles récents autour de 14B publient des scores LiveCodeBench v6',
        content: [
          '<strong>Qwen2.5-Coder 14B date de 2024, et les modèles plus récents de la même classe de VRAM publient des scores LiveCodeBench v6 au lieu de HumanEval.</strong> La <a href="https://huggingface.co/google/gemma-4-12B-it" class="text-primary hover:underline">fiche de Gemma 4 12B</a> de Google indique 72,0 % sur LiveCodeBench v6 et la <a href="https://huggingface.co/Qwen/Qwen3.5-9B" class="text-primary hover:underline">fiche de Qwen3.5-9B</a> 65,6 % (toutes deux lues le 23 décembre 2026). Les deux téléchargements Ollama sont plus petits que les 9,0 Go de Qwen2.5-Coder 14B.',
          '<a href="https://ollama.com/library/ministral-3" class="text-primary hover:underline">Ministral 3 14B</a> (ministral-3:14b, 9,1 Go, contexte 256K) est un modèle 14B récent de la bibliothèque Ollama. La <a href="https://huggingface.co/mistralai/Ministral-3-14B-Instruct-2512" class="text-primary hover:underline">fiche</a> de Mistral indique 64,6 % sur LiveCodeBench pour la variante raisonnement, mais aucun benchmark de code pour la variante instruct ; le tableau n\'en affiche donc pas. Qwen3-Coder n\'existe pas en 14B, et la bibliothèque Qwen3.5 d\'Ollama propose 9B et 27B mais pas de 14B.',
          'LiveCodeBench v6 et HumanEval sont des benchmarks différents, exécutés par des éditeurs différents avec leurs propres réglages, et PromptQuorum n\'a exécuté aucun de ces modèles ; les scores sont donc des annonces d\'éditeur, pas un classement. Selon sa fiche, Qwen3.5 9B fonctionne par défaut en mode réflexion, ce qui ajoute des tokens de sortie avant la réponse.',
        ],
        columns: ['Modèle', 'Tag Ollama', 'Téléchargement', 'Contexte', 'LiveCodeBench v6'],
        rows: [
          { 'Modèle': 'Gemma 4 12B', 'Tag Ollama': 'gemma4:12b', 'Téléchargement': '7,7–8,0 Go', 'Contexte': '256K', 'LiveCodeBench v6': '72,0 % (Google)' },
          { 'Modèle': 'Qwen3.5 9B', 'Tag Ollama': 'qwen3.5:9b', 'Téléchargement': '6,6–7,6 Go', 'Contexte': '256K', 'LiveCodeBench v6': '65,6 % (Qwen)' },
          { 'Modèle': 'Ministral 3 14B', 'Tag Ollama': 'ministral-3:14b', 'Téléchargement': '9,1 Go', 'Contexte': '256K', 'LiveCodeBench v6': 'aucun (instruct)' },
        ],
      },
      body2: {
        title: 'La longueur de contexte décide si un modèle 14B tient dans 12 Go',
        content: [
          '<strong>Les 9,0 Go de qwen2.5-coder:14b ne contiennent que les poids ; le cache KV de la fenêtre de contexte s\'y ajoute.</strong> D\'après la <a href="https://huggingface.co/Qwen/Qwen2.5-Coder-14B-Instruct/blob/main/config.json" class="text-primary hover:underline">configuration publiée</a> du modèle (48 couches, 8 têtes clé-valeur, taille de tête 128), PromptQuorum calcule 196 608 octets par token avec le cache f16 par défaut : environ 1,6 Go à 8K tokens et 6,4 Go à 32K tokens. Poids et cache totalisent alors environ 10,6 Go à 8K et 15,4 Go à 32K, hors tampons d\'exécution ; 32K ne tient donc pas sur une carte de 12 Go.',
          'La <a href="https://docs.ollama.com/context-length" class="text-primary hover:underline">documentation d\'Ollama sur la longueur de contexte</a> fixe la valeur par défaut à 4k tokens sous 24 GiB de VRAM et recommande au moins 64 000 tokens pour les outils de code. À 64 000 tokens, le cache f16 seul atteindrait environ 12,6 Go, et la page Ollama de ce modèle indique une limite de contexte de 32K. La <a href="https://docs.ollama.com/faq" class="text-primary hover:underline">FAQ d\'Ollama</a> précise que le type de cache q8_0 utilise environ la moitié de la mémoire de f16 ; le cache à 32K (environ 3,2 Go) resterait alors au-dessus des 3,0 Go qu\'une carte de 12 Go a de libres après les poids.',
          'Ces chiffres de cache sont un calcul de PromptQuorum à partir de la configuration publiée, pas des mesures de VRAM, et PromptQuorum n\'a pas mesuré les tokens par seconde de ces modèles ; aucune vitesse n\'est donc indiquée (lu le 23 décembre 2026).',
          'Pour une comparaison plus complète des modèles de coding à différentes tailles et niveaux de VRAM, consultez le <a href="/fr/prompt-bites/best-local-llm-coding-12gb-vram" class="text-primary hover:underline">guide du meilleur LLM de coding pour 12 Go de VRAM</a>.',
        ],
        image: '/images/best-14b-models-coding-vram-headroom-hero-fr.webp',
        imageCaption: 'Mémoire de Qwen2.5-Coder 14B -- poids de 9,0 Go plus cache KV selon la longueur de contexte',
      },
      general14b: {
        title: 'Meilleurs modèles 14B généralistes : Qwen3 14B et Phi-4',
        content: [
          '<strong>Hors coding, les deux principaux modèles 14B généralistes sur Ollama sont Qwen3 14B (qwen3:14b, 9,3 Go à télécharger, contexte 40K) et Phi-4 (phi4:14b, 9,1 Go, contexte 16K).</strong> Tous deux tiennent sur une carte de 12 Go en quantification Q4 par défaut, dans la même classe de VRAM que les modèles de coding ci-dessus.',
          'Dans le <a href="https://arxiv.org/abs/2505.09388" class="text-primary hover:underline">rapport technique de Qwen3</a>, Qwen3-14B obtient 29,0 sur LiveCodeBench v5 en mode sans réflexion contre 25,2 pour Phi-4 ; Qwen annonce 63,5 avec la réflexion activée. La <a href="https://huggingface.co/Qwen/Qwen3-14B" class="text-primary hover:underline">fiche de Qwen3-14B</a> indique la prise en charge de plus de 100 langues et dialectes, tandis que la <a href="https://huggingface.co/microsoft/phi-4" class="text-primary hover:underline">fiche de Phi-4</a> précise que le modèle a été entraîné surtout sur du texte anglais et que les autres langues donnent de moins bons résultats (lues le 23 décembre 2026). PromptQuorum n\'a pas réalisé de benchmark direct des modèles généralistes.',
        ],
        columns: ['Modèle', 'Tag Ollama', 'Téléchargement', 'Contexte'],
        rows: [
          { 'Modèle': 'Qwen3 14B', 'Tag Ollama': 'qwen3:14b', 'Téléchargement': '9,3 Go', 'Contexte': '40K' },
          { 'Modèle': 'Phi-4', 'Tag Ollama': 'phi4:14b', 'Téléchargement': '9,1 Go', 'Contexte': '16K' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Réponses rapides sur les modèles de coding 14B',
        faqs: [
          {
            q: 'Quel est le meilleur modèle 14B dans l\'ensemble ?',
            a: 'Il n\'y a pas de gagnant unique. Parmi les trois modèles de code 14B comparés ici, Qwen2.5-Coder 14B a le meilleur score HumanEval ; pour le chat généraliste et le raisonnement, Qwen3 14B et Phi-4 sont les principaux choix sur Ollama, d\'environ 9 Go chacun. Les modèles récents de 9 à 12B sont traités plus haut.',
          },
          {
            q: 'De combien de VRAM un modèle 14B a-t-il besoin ?',
            a: 'Les téléchargements 14B sur Ollama pèsent 9,0 à 9,3 Go en quantification Q4 par défaut, plus le cache KV. D\'après le calcul de PromptQuorum pour Qwen2.5-Coder 14B, ce cache est d\'environ 1,6 Go à 8K tokens : une carte de 12 Go suffit pour un contexte court, tandis qu\'à 32K le total atteint environ 15,4 Go ; prévoyez 16 Go ou plus.',
          },
          {
            q: 'Qwen2.5-Coder 14B peut-il fonctionner avec 8 Go de VRAM ?',
            a: 'Pas de manière fiable. En Q4_K_M, le modèle demande environ 10 Go de VRAM avec un contexte court. Le fichier Q3_K_M pèse 7,3 Go dans la bibliothèque Ollama (lu le 23 décembre 2026) ; il ne pourrait donc tenir en 8 Go qu\'avec un contexte très court. Les quantifications plus petites sacrifient en général un peu de qualité au profit de la taille ; PromptQuorum n\'a pas mesuré l\'ampleur de cette perte pour ce modèle. Une meilleure option pour 8 Go de VRAM est Qwen2.5-Coder 7B ou DeepSeek Coder 7B.',
          },
          {
            q: 'Comment se comparent Qwen2.5-Coder 14B et DeepSeek-Coder-V2-Lite sur des tâches réelles ?',
            a: 'PromptQuorum n\'a pas de mesure comparable sur des tâches réelles. D\'après les scores HumanEval du rapport de Qwen, Qwen2.5-Coder 14B devance DeepSeek-Coder-V2-Lite de 8,5 points (89,6 contre 81,1). HumanEval est un benchmark Python : il dit peu de choses sur des langages comme Rust ou Go.',
          },
          {
            q: 'Un modèle de coding 14B est-il meilleur qu\'un modèle générique 34B pour le code ?',
            a: 'Pas forcément. Les modèles spécialisés en code peuvent combler une bonne part de l\'écart avec de plus grands modèles généralistes sur les tâches de code, mais PromptQuorum n\'a pas de mesure comparable ici. Voir la <a href="/fr/prompt-bites/qwen-coder-vs-deepseek-coder" class="text-primary hover:underline">comparaison Qwen Coder et DeepSeek Coder</a> pour le détail des benchmarks.',
          },
          {
            q: 'Quelle quantification utiliser pour un modèle de coding 14B ?',
            a: 'Q4_K_M est le choix courant : il conserve l\'essentiel de la qualité FP16 pour bien moins de la moitié de la mémoire, la perte variant selon le modèle et la tâche. Q5_K_M est indiqué à 11 Go sur la page des tags Ollama de qwen2.5-coder:14b (lue le 23 décembre 2026), soit environ 2 Go de plus que les 9,0 Go de Q4_K_M ; sur une carte de 12 Go, il reste donc peu de place pour le contexte, et il n\'a de sens qu\'à partir de 16 Go.',
          },
          {
            q: 'Existe-t-il un modèle Qwen3-Coder 14B ?',
            a: 'Non. La gamme Qwen3-Coder de Qwen existe en modèle à mélange d\'experts 30B-A3B (30,5B au total, 3,3B actifs) et en modèle phare 480B-A35B, et la bibliothèque Ollama ne propose que les tags 30B et 480B ; il n\'existe donc pas de Qwen3-Coder dense en 14B. Qwen2.5-Coder 14B, comparé plus haut, est le modèle de code dense 14B de Qwen (lu le 23 décembre 2026).',
          },
          {
            q: 'Existe-t-il un modèle plus récent que Qwen2.5-Coder 14B pour une carte de 12 Go ?',
            a: 'Oui. Gemma 4 12B (gemma4:12b, téléchargement 7,7–8,0 Go) et Qwen3.5 9B (qwen3.5:9b, téléchargement 6,6–7,6 Go) tiennent sur une carte de 12 Go avec un téléchargement de poids plus petit, et Ministral 3 14B (ministral-3:14b, téléchargement 9,1 Go) est un 14B récent sur Ollama. Leurs éditeurs publient des scores LiveCodeBench v6 (72,0 % pour Gemma 4 12B, 65,6 % pour Qwen3.5 9B) et non HumanEval ; PromptQuorum ne peut donc pas les classer face à Qwen2.5-Coder 14B (lu le 23 décembre 2026).',
          },
        ],
      },
      relatedReading: {
        title: 'Guides associés',
        items: [
          '[Meilleur LLM de code pour 12 Go de VRAM](/fr/prompt-bites/best-local-llm-coding-12gb-vram) -- Gemma 4 12B et alternatives',
          '[Meilleurs modèles MoE pour le code en local](/fr/prompt-bites/best-moe-models-local-coding) -- modèles de code MoE',
          '[Qwen Coder et DeepSeek Coder](/fr/prompt-bites/qwen-coder-vs-deepseek-coder) -- comparaison des benchmarks',
          '[Meilleurs LLM locaux pour le code](/fr/local-llms/best-local-llms-for-coding) -- vue d\'ensemble',
          '[Continue.dev racheté par Cursor : arrêt et alternatives](/fr/prompt-bites/cursor-pro-vs-continue-dev) -- comparaison d\'outils de code',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    theme: 'Model Comparisons',
    title: 'コーディングに最適な14Bモデルは？',
    seoTitle: '最適な14B LLM 2026：コーディングと汎用向け',
    metaDescription: 'Qwen2.5-Coder 14Bは比較した3モデル中HumanEvalが最高（89.6%・Qwen公表値）、約10 GB VRAM。新しい9〜12Bモデル、Qwen3 14B、Phi-4もOllamaで比較。',
    heroImage: '/images/best-14b-models-coding-humaneval-comparison-hero-ja.webp',
    publishDate: '2026-05-18',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    leadAnswerBlock:
      'Qwen2.5-Coder 14Bは、ここで比較する14B級コーディングモデル3つの中でHumanEvalが最も高く（89.6%、Qwen公表値）、短いコンテキストで約10 GBのVRAMが必要ですが、2024年のモデルです。Gemma 4 12Bなど新しいモデルはHumanEvalではなくLiveCodeBench v6の結果を公表しています（72.0%、Google、2026年12月23日に読み取り）。',
    quickAnswerTop: {
      ja: {
        question: 'コーディングに最適な14Bモデルは？',
        answer: 'Qwen2.5-Coder 14Bは、ここで比較する14B級コーディングモデル3つの中でHumanEvalが最も高く、Qwen自身のレポートで89.6%です（DeepSeek-Coder-V2-Liteは81.1%、StarCoder2 15Bは67.7%）。qwen2.5-coder:14bのダウンロードは9.0 GBなので、短いコンテキストで約10 GBのVRAMを見込んでください。2024年のモデルで、新しい9〜12BモデルはLiveCodeBench v6のスコアを公表しています（2026年12月23日に読み取り）。',
        bullets: [
          'Qwen2.5-Coder 14B Instruct：HumanEval 89.6%、ダウンロード9.0 GB（ollama run qwen2.5-coder:14b）',
          'DeepSeek-Coder-V2-Lite（16B MoE、アクティブ2.4B）：HumanEval 81.1%、ダウンロード8.9 GB',
          'StarCoder2 15B Instruct：HumanEval 67.7% — いずれも各社の公表値であり、PromptQuorumの実測ではありません',
          '新しいモデル：Gemma 4 12B（LiveCodeBench v6 72.0%、Google）とQwen3.5 9B（65.6%、Qwen）— ベンチマークが異なるため直接比較はできません',
        ],
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Qwen2.5-Coder 14B InstructはQwen自身のレポートでHumanEval 89.6%と、比較した3モデルで最高で、短いコンテキストで約10 GBのVRAM（ダウンロード9.0 GB）が必要です',
          'DeepSeek-Coder-V2-Liteは16BのMixture-of-Expertsモデル（アクティブパラメータ2.4B）で、8.9 GBのダウンロードでHumanEval 81.1%です',
          'StarCoder2 15B InstructはHumanEval 67.7%で、このベンチマークでは両モデルに及びません',
          'Qwen2.5-Coder 14Bは2024年のモデルです。GoogleはGemma 4 12BのLiveCodeBench v6を72.0%、QwenはQwen3.5 9Bを65.6%と公表しており、どちらもダウンロードは小さめです（2026年12月23日に読み取り）',
          '14Bが12 GBに収まるかを決めるのは重みではなくコンテキスト長です。PromptQuorumの計算では、9.0 GBのダウンロードに加えてKVキャッシュが8Kトークンで約1.6 GB、32Kで約6.4 GB必要です。ベンチマークの数値はすべて各社の公表値で、PromptQuorumの実測ではありません',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Qwen2.5-Coder 14B Instructは、Qwen自身のレポートでHumanEval 89.6%を記録し、ここで比較した3つの14Bコーディングモデルの中で最高で、短いコンテキストで約10 GBのVRAMが必要です。Qwen3-Coderには密な14Bモデルはありません。',
          },
          {
            type: 'plain-terms',
            text: '14Bのコーディングモデルをローカルで動かすなら、HumanEvalが最も高いQwen2.5-Coder 14B、またはMoEの代替としてDeepSeek-Coder-V2-Liteを選びます。どちらも短いコンテキストで約10 GBのVRAMが必要です。Gemma 4 12BやQwen3.5 9BなどはLiveCodeBench v6のスコアを公表しており、直接は比較できません。',
          },
        ],
      },
      body1: {
        title: 'Qwen2.5-Coder 14BがHumanEvalで首位',
        content: [
          '<strong>Qwen2.5-Coder-14B-Instructは、<a href="https://arxiv.org/abs/2409.12186" class="text-primary hover:underline">Qwen2.5-Coder技術レポート</a>でHumanEval 89.6%を記録し、比較した3モデルで最高です。</strong>これは各社公表のinstruct結果であり、PromptQuorumの実測でもQ4_K_Mの結果でもありません。量子化したローカル版では多少異なる場合があります。',
          'DeepSeek-Coder-V2-Lite-Instructは同じ表で81.1%です。総パラメータ16B・アクティブ2.4BのMixture-of-Expertsモデルで、密な14Bモデルではありませんが、Ollamaのダウンロードが8.9 GBのため同じVRAMクラスに入ります。HumanEvalの8.5ポイント差はQwenに有利で、すでに使っているならDeepSeekも妥当な代替です。',
          'StarCoder2-15B-Instruct-v0.1は同じ表で67.7%です。The Stack v2で学習されていますが、HumanEvalでは上の2モデルに及びません。',
          '同じ表にはLiveCodeBenchのスコア（2024年7月以降の問題）もあります。Qwen2.5-Coder 14Bは23.4%、DeepSeek-Coder-V2-Liteは16.3%、StarCoder2 15Bは12.1%で、順位はHumanEvalと同じです。',
        ],
        columns: [
          'モデル',
          'HumanEval（instruct）',
          'LiveCodeBench',
          'アーキテクチャ',
        ],
        rows: [
          { 'モデル': 'Qwen2.5-Coder 14B', 'HumanEval（instruct）': '89.6%', 'LiveCodeBench': '23.4%', 'アーキテクチャ': '14.7B（密）' },
          { 'モデル': 'DeepSeek-Coder-V2-Lite', 'HumanEval（instruct）': '81.1%', 'LiveCodeBench': '16.3%', 'アーキテクチャ': '16B MoE（アクティブ2.4B）' },
          { 'モデル': 'StarCoder2 15B', 'HumanEval（instruct）': '67.7%', 'LiveCodeBench': '12.1%', 'アーキテクチャ': '15B（密）' },
        ],
        image: '/images/best-14b-models-coding-humaneval-comparison-hero-ja.webp',
        imageCaption: 'コーディング向け14Bモデル -- HumanEval（instruct、各社公表値）',
      },
      newer: {
        title: '14B前後の新しいモデルはLiveCodeBench v6のスコアを公表',
        content: [
          '<strong>Qwen2.5-Coder 14Bは2024年のモデルで、同じVRAMクラスの新しいモデルはHumanEvalではなくLiveCodeBench v6のスコアを公表しています。</strong>Googleの<a href="https://huggingface.co/google/gemma-4-12B-it" class="text-primary hover:underline">Gemma 4 12Bのモデルカード</a>は72.0%、<a href="https://huggingface.co/Qwen/Qwen3.5-9B" class="text-primary hover:underline">Qwen3.5-9Bのモデルカード</a>は65.6%とLiveCodeBench v6の値を載せています（いずれも2026年12月23日に読み取り）。どちらのOllamaダウンロードもQwen2.5-Coder 14Bの9.0 GBより小さくなっています。',
          '<a href="https://ollama.com/library/ministral-3" class="text-primary hover:underline">Ministral 3 14B</a>（ministral-3:14b、9.1 GB、コンテキスト256K）は、Ollamaライブラリにある比較的新しい14Bモデルです。Mistralの<a href="https://huggingface.co/mistralai/Ministral-3-14B-Instruct-2512" class="text-primary hover:underline">モデルカード</a>はreasoning版のLiveCodeBenchを64.6%と載せていますが、instruct版にはコーディングのベンチマークがないため、表には値を入れていません。Qwen3-Coderに14Bはなく、OllamaのQwen3.5ライブラリには9Bと27Bはあるものの14Bはありません。',
          'LiveCodeBench v6とHumanEvalは別のベンチマークで、各社が独自の設定で実行した値です。PromptQuorumはこれらのモデルを実行していないため、数値は各社の主張であり順位表ではありません。モデルカードによると、Qwen3.5 9Bは標準でthinkingモードで動作し、回答の前に出力トークンが増えます。',
        ],
        columns: ['モデル', 'Ollamaタグ', 'ダウンロード', 'コンテキスト', 'LiveCodeBench v6'],
        rows: [
          { 'モデル': 'Gemma 4 12B', 'Ollamaタグ': 'gemma4:12b', 'ダウンロード': '7.7〜8.0 GB', 'コンテキスト': '256K', 'LiveCodeBench v6': '72.0%（Google）' },
          { 'モデル': 'Qwen3.5 9B', 'Ollamaタグ': 'qwen3.5:9b', 'ダウンロード': '6.6〜7.6 GB', 'コンテキスト': '256K', 'LiveCodeBench v6': '65.6%（Qwen）' },
          { 'モデル': 'Ministral 3 14B', 'Ollamaタグ': 'ministral-3:14b', 'ダウンロード': '9.1 GB', 'コンテキスト': '256K', 'LiveCodeBench v6': '記載なし（instruct）' },
        ],
      },
      body2: {
        title: '14Bが12 GBに収まるかはコンテキスト長で決まる',
        content: [
          '<strong>qwen2.5-coder:14bの9.0 GBのダウンロードは重みだけで、コンテキストウィンドウ分のKVキャッシュが別に必要です。</strong>モデルの<a href="https://huggingface.co/Qwen/Qwen2.5-Coder-14B-Instruct/blob/main/config.json" class="text-primary hover:underline">公開設定</a>（48層、KVヘッド8、ヘッドサイズ128）から、PromptQuorumは標準のf16キャッシュで1トークンあたり196,608バイトと計算しました。8Kトークンで約1.6 GB、32Kトークンで約6.4 GBです。重みとキャッシュの合計は8Kで約10.6 GB、32Kで約15.4 GB（実行時バッファは含まず）なので、32Kは12 GBのカードに収まりません。',
          'Ollamaの<a href="https://docs.ollama.com/context-length" class="text-primary hover:underline">コンテキスト長のドキュメント</a>では、VRAMが24 GiB未満の場合の既定値は4kトークンで、コーディングツールには64,000トークン以上が推奨されています。64,000トークンではf16キャッシュだけで約12.6 GBになり、このモデルのOllamaページにはコンテキスト上限32Kと記載されています。<a href="https://docs.ollama.com/faq" class="text-primary hover:underline">OllamaのFAQ</a>によると、q8_0のキャッシュタイプはf16の約半分のメモリを使います。それでも32Kのキャッシュ（約3.2 GB）は、12 GBカードで重みを引いた残り3.0 GBを上回ります。',
          'これらのキャッシュの値は、公開されている設定からのPromptQuorumの計算であり、VRAMの実測値ではありません。またPromptQuorumはこれらのモデルの毎秒トークン数を測っていないため、速度の数値は載せていません（2026年12月23日に読み取り）。',
          '他のサイズとVRAMティアにおけるコーディングモデルの包括的な比較については、<a href="/ja/prompt-bites/best-local-llm-coding-12gb-vram" class="text-primary hover:underline">12 GB VRAM向け最適コーディングLLMガイド</a>をご覧ください。',
        ],
        image: '/images/best-14b-models-coding-vram-headroom-hero-ja.webp',
        imageCaption: 'Qwen2.5-Coder 14Bのメモリ -- 9.0 GBの重みとコンテキスト長ごとのKVキャッシュ',
      },
      general14b: {
        title: '汎用14Bモデルのおすすめ：Qwen3 14BとPhi-4',
        content: [
          '<strong>コーディング以外の用途では、Ollamaの主な汎用14BモデルはQwen3 14B（qwen3:14b、ダウンロード9.3 GB、コンテキスト40K）とPhi-4（phi4:14b、9.1 GB、コンテキスト16K）です。</strong>どちらも標準のQ4量子化で12 GBカードに収まり、上記のコーディング向けモデルと同じVRAMクラスです。',
          '<a href="https://arxiv.org/abs/2505.09388" class="text-primary hover:underline">Qwen3の技術レポート</a>では、Qwen3-14Bの非thinkingモードのLiveCodeBench v5は29.0、Phi-4は25.2で、Qwenはthinking有効時を63.5と公表しています。<a href="https://huggingface.co/Qwen/Qwen3-14B" class="text-primary hover:underline">Qwen3-14Bのモデルカード</a>は100以上の言語と方言への対応を挙げており、<a href="https://huggingface.co/microsoft/phi-4" class="text-primary hover:underline">Phi-4のモデルカード</a>はPhi-4が主に英語のテキストで学習され、英語以外では性能が下がると述べています（いずれも2026年12月23日に読み取り）。PromptQuorumは汎用モデル同士の直接のベンチマークは行っていません。',
        ],
        columns: ['モデル', 'Ollamaタグ', 'ダウンロード', 'コンテキスト'],
        rows: [
          { 'モデル': 'Qwen3 14B', 'Ollamaタグ': 'qwen3:14b', 'ダウンロード': '9.3 GB', 'コンテキスト': '40K' },
          { 'モデル': 'Phi-4', 'Ollamaタグ': 'phi4:14b', 'ダウンロード': '9.1 GB', 'コンテキスト': '16K' },
        ],
      },
      faq: {
        id: 'faq',
        title: '14Bコーディングモデルに関するよくある質問',
        faqs: [
          {
            q: '総合で最適な14Bモデルは？',
            a: '単独の勝者はいません。ここで比較した14B級コーディングモデル3つの中では、Qwen2.5-Coder 14BのHumanEvalが最も高く、汎用チャットや推論ではOllamaのQwen3 14BとPhi-4が主な選択肢で、どちらも約9 GBです。新しい9〜12Bモデルは上のセクションで扱っています。',
          },
          {
            q: '14Bモデルに必要なVRAMは？',
            a: 'Ollamaの14Bモデルは既定のQ4量子化でダウンロードが9.0〜9.3 GBで、これにKVキャッシュが加わります。Qwen2.5-Coder 14Bに対するPromptQuorumの計算では、キャッシュは8Kトークンで約1.6 GBです。12 GBカードは短いコンテキストなら動きますが、32Kでは合計約15.4 GBになるため、16 GB以上を見込んでください。',
          },
          {
            q: 'Qwen2.5-Coder 14Bは8 GB VRAMで動作しますか？',
            a: '確実には動作しません。Q4_K_Mでは、短いコンテキストで約10 GBのVRAMが必要です。Q3_K_MのファイルはOllamaライブラリで7.3 GBのため（2026年12月23日に読み取り）、非常に短いコンテキストに限って8 GBに収められる可能性があります。量子化を小さくすると一般にサイズと引き換えに品質が下がりますが、このモデルでどの程度かはPromptQuorumでは測定していません。8 GB VRAMにはQwen2.5-Coder 7BまたはDeepSeek Coder 7Bがより良い選択肢です。',
          },
          {
            q: 'Qwen2.5-Coder 14BとDeepSeek-Coder-V2-Liteは実際のタスクでどう違いますか？',
            a: 'PromptQuorumには実際のタスクでの同条件の測定がありません。Qwenのレポートに載るHumanEvalの値では、Qwen2.5-Coder 14BがDeepSeek-Coder-V2-Liteを8.5ポイント上回っています（89.6対81.1）。HumanEvalはPythonのベンチマークなので、RustやGoなどの言語についてはほとんど分かりません。',
          },
          {
            q: '14Bコーディングモデルはコードにおいて汎用34Bモデルより優れていますか？',
            a: '必ずしもそうではありません。コード向けに調整したモデルは、コードのタスクでより大きな汎用モデルとの差をかなり縮められますが、PromptQuorumにはここでの同条件の測定がありません。ベンチマークの詳細は<a href="/ja/prompt-bites/qwen-coder-vs-deepseek-coder" class="text-primary hover:underline">Qwen CoderとDeepSeek Coderの比較</a>をご覧ください。',
          },
          {
            q: '14Bコーディングモデルにはどの量子化を使うべきですか？',
            a: 'Q4_K_Mが一般的な標準です。FP16の品質の大部分を保ちつつメモリは半分をかなり下回りますが、損失はモデルやタスクによって異なります。Q5_K_MはOllamaライブラリ（qwen2.5-coder:14bのタグページ、2026年12月23日に読み取り）で11 GBと表記され、Q4_K_M（9.0 GB）より約2 GB大きいため、12 GBカードでは余裕がほとんどありません。16 GB以上の場合に限り検討する価値があります。',
          },
          {
            q: 'Qwen3-Coder 14Bモデルは存在しますか？',
            a: 'いいえ。QwenのQwen3-Coderは30B-A3Bのエキスパート混合モデル（合計30.5B、アクティブ3.3B）と480B-A35Bのフラッグシップとして提供されており、Ollamaライブラリにも30Bと480Bのタグしかないため、14Bの密なQwen3-Coderは存在しません。上で比較したQwen2.5-Coder 14Bが、Qwenの密な14Bコーディングモデルです（2026年12月23日に読み取り）。',
          },
          {
            q: '12 GBカード向けに、Qwen2.5-Coder 14Bより新しいモデルはありますか？',
            a: 'はい。Gemma 4 12B（gemma4:12b、ダウンロード7.7〜8.0 GB）とQwen3.5 9B（qwen3.5:9b、ダウンロード6.6〜7.6 GB）は12 GBカードに収まり、重みのダウンロードも小さくなっています。Ministral 3 14B（ministral-3:14b、ダウンロード9.1 GB）はOllamaにある比較的新しい14Bです。各社が公表しているのはHumanEvalではなくLiveCodeBench v6のスコア（Gemma 4 12Bは72.0%、Qwen3.5 9Bは65.6%）なので、PromptQuorumはQwen2.5-Coder 14Bとの順位付けはできません（2026年12月23日に読み取り）。',
          },
        ],
      },
      relatedReading: {
        title: '関連ガイド',
        items: [
          '[12 GB VRAMに最適なコーディングLLM](/ja/prompt-bites/best-local-llm-coding-12gb-vram) -- Gemma 4 12Bと代替モデル',
          '[ローカルコーディング向けMoEモデルのおすすめ](/ja/prompt-bites/best-moe-models-local-coding) -- MoEコーディングモデル',
          '[Qwen CoderとDeepSeek Coderの比較](/ja/prompt-bites/qwen-coder-vs-deepseek-coder) -- ベンチマーク比較',
          '[コーディング向けローカルLLMのおすすめ](/ja/local-llms/best-local-llms-for-coding) -- 概要',
          '[CursorによるContinue.dev買収：終了と代替](/ja/prompt-bites/cursor-pro-vs-continue-dev) -- コーディングツールの比較',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    theme: 'Model Comparisons',
    title: '编程最佳14B模型是哪款？',
    seoTitle: '2026年最佳14B模型（LLM）：编程与通用场景对比',
    metaDescription: '编程用14B模型：Qwen2.5-Coder 14B 在三款对比模型中 HumanEval 最高（89.6%，Qwen公布），约10 GB显存。另比较较新的9–12B模型、Qwen3 14B与Phi-4（Ollama）。',
    heroImage: '/images/best-14b-models-coding-humaneval-comparison-hero-zh.webp',
    publishDate: '2026-05-18',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    leadAnswerBlock:
      '在这里比较的三款14B级编程模型中，Qwen2.5-Coder 14B 的 HumanEval 得分最高（89.6%，Qwen公布），在较短上下文下约需10 GB显存，但它发布于2024年；Gemma 4 12B 等较新的模型改为公布 LiveCodeBench v6 成绩（72.0%，Google，2026年12月23日阅读）。',
    quickAnswerTop: {
      zh: {
        question: '编程最佳14B模型是哪款？',
        answer: '在这里比较的三款14B级编程模型中，Qwen2.5-Coder 14B 的 HumanEval 得分最高：Qwen 自己的报告给出 89.6%，DeepSeek-Coder-V2-Lite 为 81.1%，StarCoder2 15B 为 67.7%。qwen2.5-coder:14b 的下载大小为 9.0 GB，较短上下文下请预留约 10 GB 显存。该模型发布于2024年，较新的9–12B模型改为公布 LiveCodeBench v6 成绩（2026年12月23日阅读）。',
        bullets: [
          'Qwen2.5-Coder 14B Instruct：HumanEval 89.6%，下载 9.0 GB（ollama run qwen2.5-coder:14b）',
          'DeepSeek-Coder-V2-Lite（16B MoE，激活 2.4B）：HumanEval 81.1%，下载 8.9 GB',
          'StarCoder2 15B Instruct：HumanEval 67.7%——均为厂商公布数据，并非 PromptQuorum 实测',
          '较新的模型：Gemma 4 12B（LiveCodeBench v6 为 72.0%，Google）和 Qwen3.5 9B（65.6%，Qwen）——基准不同，不能直接比较',
        ],
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '在 Qwen 自己的报告中，Qwen2.5-Coder 14B Instruct 的 HumanEval 为 89.6%，是本文对比的三款模型中最高的，在较短上下文下需要约 10 GB 显存（下载 9.0 GB）',
          'DeepSeek-Coder-V2-Lite 是 16B 混合专家模型（2.4B 激活参数），下载 8.9 GB，HumanEval 为 81.1%',
          'StarCoder2 15B Instruct 的 HumanEval 为 67.7%，在该基准上落后于另外两款',
          'Qwen2.5-Coder 14B 发布于2024年：Google 公布 Gemma 4 12B 的 LiveCodeBench v6 为 72.0%，Qwen 公布 Qwen3.5 9B 为 65.6%，两者下载体积都更小（2026年12月23日阅读）',
          '决定14B模型能否装进12 GB的是上下文长度，而不是权重：按 PromptQuorum 的计算，在 9.0 GB 下载之外，KV 缓存在 8K 令牌时约增加 1.6 GB，32K 时约增加 6.4 GB。所有基准数据均为厂商公布，并非 PromptQuorum 实测',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '在 Qwen 自己的报告中，Qwen2.5-Coder 14B Instruct 的 HumanEval 为 89.6%，是本文对比的三款 14B 编程模型中最高的，在较短上下文下需要约 10 GB 显存；Qwen3-Coder 没有 14B 稠密版本。',
          },
          {
            type: 'plain-terms',
            text: '想在本地运行14B编程模型，可选 HumanEval 得分最高的 Qwen2.5-Coder 14B，或作为 MoE 替代的 DeepSeek-Coder-V2-Lite；两者在较短上下文下都需要约 10 GB 显存。Gemma 4 12B 和 Qwen3.5 9B 等较新模型公布的是 LiveCodeBench v6 成绩，无法直接比较。',
          },
        ],
      },
      body1: {
        title: 'Qwen2.5-Coder 14B 在 HumanEval 上领先',
        content: [
          '<strong>在<a href="https://arxiv.org/abs/2409.12186" class="text-primary hover:underline">Qwen2.5-Coder 技术报告</a>中，Qwen2.5-Coder-14B-Instruct 的 HumanEval 为 89.6%，是本文对比的三款模型中最高的。</strong>这些是厂商公布的 instruct 结果，并非 PromptQuorum 实测，也不是 Q4_K_M 的结果；量化后的本地版本得分可能略有不同。',
          'DeepSeek-Coder-V2-Lite-Instruct 在同一张表中为 81.1%。它是总参数 16B、激活 2.4B 的混合专家模型，不是稠密 14B 模型，但 8.9 GB 的 Ollama 下载使其属于同一显存档次。HumanEval 上 8.5 分的差距对 Qwen 有利；如果你已经在用 DeepSeek，它仍是合理的替代。',
          'StarCoder2-15B-Instruct-v0.1 在同一张表中为 67.7%。它基于 The Stack v2 训练，但在 HumanEval 上落后于上述两款模型。',
          '同一张表还列出了 LiveCodeBench 成绩（2024年7月起的题目）：Qwen2.5-Coder 14B 为 23.4%，DeepSeek-Coder-V2-Lite 为 16.3%，StarCoder2 15B 为 12.1%。排名与 HumanEval 一致。',
        ],
        columns: [
          '模型',
          'HumanEval（instruct）',
          'LiveCodeBench',
          '架构',
        ],
        rows: [
          { '模型': 'Qwen2.5-Coder 14B', 'HumanEval（instruct）': '89.6%', 'LiveCodeBench': '23.4%', '架构': '14.7B 稠密' },
          { '模型': 'DeepSeek-Coder-V2-Lite', 'HumanEval（instruct）': '81.1%', 'LiveCodeBench': '16.3%', '架构': '16B MoE（激活 2.4B）' },
          { '模型': 'StarCoder2 15B', 'HumanEval（instruct）': '67.7%', 'LiveCodeBench': '12.1%', '架构': '15B 稠密' },
        ],
        image: '/images/best-14b-models-coding-humaneval-comparison-hero-zh.webp',
        imageCaption: '编程用14B模型 -- HumanEval（instruct，厂商公布）',
      },
      newer: {
        title: '14B附近的较新模型公布的是 LiveCodeBench v6 成绩',
        content: [
          '<strong>Qwen2.5-Coder 14B 发布于2024年，同一显存档位的较新模型公布的是 LiveCodeBench v6 成绩，而不是 HumanEval。</strong>Google 的<a href="https://huggingface.co/google/gemma-4-12B-it" class="text-primary hover:underline">Gemma 4 12B 模型卡</a>列出 LiveCodeBench v6 为 72.0%，<a href="https://huggingface.co/Qwen/Qwen3.5-9B" class="text-primary hover:underline">Qwen3.5-9B 模型卡</a>列出 65.6%（均于2026年12月23日阅读）。两者的 Ollama 下载体积都小于 Qwen2.5-Coder 14B 的 9.0 GB。',
          '<a href="https://ollama.com/library/ministral-3" class="text-primary hover:underline">Ministral 3 14B</a>（ministral-3:14b，9.1 GB，256K 上下文）是 Ollama 库中较新的14B模型。Mistral 的<a href="https://huggingface.co/mistralai/Ministral-3-14B-Instruct-2512" class="text-primary hover:underline">模型卡</a>给出推理版本的 LiveCodeBench 为 64.6%，但 instruct 版本没有编程基准，因此表中未列数值。Qwen3-Coder 没有14B版本，Ollama 上的 Qwen3.5 库有 9B 和 27B，但没有 14B。',
          'LiveCodeBench v6 与 HumanEval 是不同的基准，由不同厂商按各自设置运行，PromptQuorum 没有运行过这些模型，因此这些数值只是各厂商的说法，不是排名。根据其模型卡，Qwen3.5 9B 默认运行在思考模式，会在回答前多产生输出令牌。',
        ],
        columns: ['模型', 'Ollama标签', '下载大小', '上下文', 'LiveCodeBench v6'],
        rows: [
          { '模型': 'Gemma 4 12B', 'Ollama标签': 'gemma4:12b', '下载大小': '7.7–8.0 GB', '上下文': '256K', 'LiveCodeBench v6': '72.0%（Google）' },
          { '模型': 'Qwen3.5 9B', 'Ollama标签': 'qwen3.5:9b', '下载大小': '6.6–7.6 GB', '上下文': '256K', 'LiveCodeBench v6': '65.6%（Qwen）' },
          { '模型': 'Ministral 3 14B', 'Ollama标签': 'ministral-3:14b', '下载大小': '9.1 GB', '上下文': '256K', 'LiveCodeBench v6': '未列出（instruct）' },
        ],
      },
      body2: {
        title: '上下文长度决定14B模型能否装进12 GB',
        content: [
          '<strong>qwen2.5-coder:14b 的 9.0 GB 下载只包含权重，上下文窗口所需的 KV 缓存要另外计算。</strong>根据该模型的<a href="https://huggingface.co/Qwen/Qwen2.5-Coder-14B-Instruct/blob/main/config.json" class="text-primary hover:underline">公开配置</a>（48 层、8 个键值头、头大小 128），PromptQuorum 算出默认 f16 缓存下每个令牌占 196,608 字节：8K 令牌约 1.6 GB，32K 令牌约 6.4 GB。权重加缓存在 8K 时约 10.6 GB，32K 时约 15.4 GB（尚未计入运行时缓冲区），因此 32K 无法装进 12 GB 显卡。',
          'Ollama 的<a href="https://docs.ollama.com/context-length" class="text-primary hover:underline">上下文长度文档</a>将显存低于 24 GiB 时的默认值设为 4k 令牌，并建议编程工具至少使用 64,000 令牌。在 64,000 令牌时，仅 f16 缓存就约 12.6 GB，而该模型的 Ollama 页面标明上下文上限为 32K。<a href="https://docs.ollama.com/faq" class="text-primary hover:underline">Ollama 常见问题</a>指出，q8_0 缓存类型约占 f16 一半的内存；即便如此，32K 缓存（约 3.2 GB）仍超过 12 GB 显卡在放下权重后剩余的 3.0 GB。',
          '这些缓存数据是 PromptQuorum 根据公开配置做的计算，并非显存实测值；PromptQuorum 也没有测量这些模型的每秒令牌数，因此不给出速度数据（2026年12月23日阅读）。',
          '有关不同尺寸和VRAM层级编程模型的全面对比，请参阅<a href="/zh/prompt-bites/best-local-llm-coding-12gb-vram" class="text-primary hover:underline">12 GB VRAM 最佳编程 LLM 指南</a>。',
        ],
        image: '/images/best-14b-models-coding-vram-headroom-hero-zh.webp',
        imageCaption: 'Qwen2.5-Coder 14B 的内存 -- 9.0 GB 权重加按上下文长度变化的 KV 缓存',
      },
      general14b: {
        title: '通用14B模型推荐：Qwen3 14B与Phi-4',
        content: [
          '<strong>在编程之外的场景，Ollama上主要的通用14B模型是Qwen3 14B（qwen3:14b，下载9.3 GB，40K上下文）和Phi-4（phi4:14b，9.1 GB，16K上下文）。</strong>两者在默认Q4量化下都能放进12 GB显卡，与上文编程模型属于同一显存档位。',
          '在<a href="https://arxiv.org/abs/2505.09388" class="text-primary hover:underline">Qwen3 技术报告</a>中，Qwen3-14B 非思考模式的 LiveCodeBench v5 为 29.0，Phi-4 为 25.2；Qwen 公布开启思考后为 63.5。<a href="https://huggingface.co/Qwen/Qwen3-14B" class="text-primary hover:underline">Qwen3-14B 模型卡</a>列出支持 100 多种语言和方言，而<a href="https://huggingface.co/microsoft/phi-4" class="text-primary hover:underline">Phi-4 模型卡</a>称该模型主要用英文文本训练，其他语言表现较差（均于2026年12月23日阅读）。PromptQuorum 没有对这些通用模型做过直接的基准对比。',
        ],
        columns: ['模型', 'Ollama标签', '下载大小', '上下文'],
        rows: [
          { '模型': 'Qwen3 14B', 'Ollama标签': 'qwen3:14b', '下载大小': '9.3 GB', '上下文': '40K' },
          { '模型': 'Phi-4', 'Ollama标签': 'phi4:14b', '下载大小': '9.1 GB', '上下文': '16K' },
        ],
      },
      faq: {
        id: 'faq',
        title: '关于14B编程模型的快速解答',
        faqs: [
          {
            q: '综合来看最好的14B模型是哪个？',
            a: '没有唯一的赢家。在这里比较的三款14B级编程模型中，Qwen2.5-Coder 14B 的 HumanEval 得分最高；做通用对话和推理时，Ollama 上的主要选择是 Qwen3 14B 和 Phi-4，各约 9 GB。较新的 9–12B 模型见上文。',
          },
          {
            q: '14B模型需要多少显存？',
            a: 'Ollama 上14B模型在默认 Q4 量化下的下载大小为 9.0–9.3 GB，再加上 KV 缓存。按 PromptQuorum 对 Qwen2.5-Coder 14B 的计算，缓存在 8K 令牌时约 1.6 GB：12 GB 显卡可用于较短上下文，而 32K 时总量约 15.4 GB，请预留 16 GB 或更多。',
          },
          {
            q: 'Qwen2.5-Coder 14B 能在8 GB VRAM 上运行吗？',
            a: '不能可靠运行。Q4_K_M 下模型在较短上下文时需要约 10 GB VRAM。Q3_K_M 文件在 Ollama 库中为 7.3 GB（2026年12月23日阅读），因此只有在上下文非常短时才有可能装进 8 GB。更小的量化通常会以质量换体积；对该模型损失多少，PromptQuorum 没有测量。8 GB VRAM 的更好选择是 Qwen2.5-Coder 7B 或 DeepSeek Coder 7B。',
          },
          {
            q: 'Qwen2.5-Coder 14B 和 DeepSeek-Coder-V2-Lite 在实际任务上有何差异？',
            a: 'PromptQuorum 没有在真实任务上做过同条件的测量。按 Qwen 报告中的 HumanEval 数据，Qwen2.5-Coder 14B 领先 DeepSeek-Coder-V2-Lite 8.5 分（89.6 对 81.1）。HumanEval 是 Python 基准，对 Rust 或 Go 等语言参考价值有限。',
          },
          {
            q: '14B编程模型在代码任务上比通用34B模型更好吗？',
            a: '不一定。针对代码调优的模型在代码任务上可以缩小与更大通用模型的大部分差距，但 PromptQuorum 在这里没有同条件的测量。基准细节请参阅<a href="/zh/prompt-bites/qwen-coder-vs-deepseek-coder" class="text-primary hover:underline">Qwen Coder 与 DeepSeek Coder 对比</a>。',
          },
          {
            q: '14B编程模型应使用哪种量化？',
            a: 'Q4_K_M 是常用的默认选择：它以远不到一半的内存保留 FP16 的大部分质量，但损失因模型和任务而异。Q5_K_M 在 Ollama 库中标注为 11 GB（qwen2.5-coder:14b 标签页，2026年12月23日阅读），比 Q4_K_M 的 9.0 GB 大约多 2 GB，因此在 12 GB 显卡上几乎没有留给上下文的空间；只有 16 GB 或更多显存时才有意义。',
          },
          {
            q: '有Qwen3-Coder 14B模型吗？',
            a: '没有。Qwen 的 Qwen3-Coder 系列以 30B-A3B 混合专家模型（总计 30.5B，激活 3.3B）和 480B-A35B 旗舰模型发布，Ollama 库也只列出 30B 和 480B 标签，因此不存在14B稠密版 Qwen3-Coder。上文比较的 Qwen2.5-Coder 14B 就是 Qwen 的14B稠密编程模型（2026年12月23日阅读）。',
          },
          {
            q: '针对12 GB显卡，有比 Qwen2.5-Coder 14B 更新的模型吗？',
            a: '有。Gemma 4 12B（gemma4:12b，下载 7.7–8.0 GB）和 Qwen3.5 9B（qwen3.5:9b，下载 6.6–7.6 GB）都能装进 12 GB 显卡，权重下载体积也更小；Ministral 3 14B（ministral-3:14b，下载 9.1 GB）是 Ollama 上较新的14B模型。它们的厂商公布的是 LiveCodeBench v6 成绩（Gemma 4 12B 为 72.0%，Qwen3.5 9B 为 65.6%），而不是 HumanEval，因此 PromptQuorum 无法将它们与 Qwen2.5-Coder 14B 排名比较（2026年12月23日阅读）。',
          },
        ],
      },
      relatedReading: {
        title: '相关指南',
        items: [
          '[12 GB 显存最佳编程大模型](/zh/prompt-bites/best-local-llm-coding-12gb-vram) -- Gemma 4 12B 及替代方案',
          '[本地编程最佳 MoE 模型](/zh/prompt-bites/best-moe-models-local-coding) -- MoE 编程模型',
          '[Qwen Coder 与 DeepSeek Coder 对比](/zh/prompt-bites/qwen-coder-vs-deepseek-coder) -- 基准对比',
          '[最佳本地编程大模型](/zh/local-llms/best-local-llms-for-coding) -- 概览',
          '[Continue.dev 被 Cursor 收购：停服与替代方案](/zh/prompt-bites/cursor-pro-vs-continue-dev) -- 编程工具对比',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    theme: 'Model Comparisons',
    title: '¿El mejor modelo 14B para coding?',
    seoTitle: 'Mejores LLM de 14B en 2026: coding y uso general',
    metaDescription: '¿Mejor LLM de 14B para coding? Qwen2.5-Coder 14B tiene el HumanEval más alto de 3 modelos (89,6 %, según Qwen), ~10 GB de VRAM. Modelos 9–12B comparados.',
    heroImage: '/images/best-14b-models-coding-humaneval-comparison-hero-es.webp',
    publishDate: '2026-05-18',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    leadAnswerBlock:
      'Qwen2.5-Coder 14B obtiene la mejor puntuación HumanEval de tres modelos de código 14B (89,6 %, cifra de Qwen) con unos 10 GB de VRAM (contexto corto), pero de 2024; Gemma 4 12B, más nuevo, publica LiveCodeBench v6 (72,0 %, Google, leído el 23 de diciembre de 2026).',
    quickAnswerTop: {
      es: {
        question: '¿Cuál es el mejor modelo 14B para coding?',
        answer: 'Qwen2.5-Coder 14B tiene la puntuación más alta en HumanEval de los tres modelos de código de 14B comparados aquí: 89,6 % en el informe de Qwen, frente a 81,1 % de DeepSeek-Coder-V2-Lite y 67,7 % de StarCoder2 15B. La descarga de qwen2.5-coder:14b ocupa 9,0 GB; con contexto corto, cuenta con unos 10 GB de VRAM. El modelo es de 2024, y los modelos más nuevos de 9–12B publican en cambio resultados de LiveCodeBench v6 (leído el 23 de diciembre de 2026).',
        bullets: [
          'Qwen2.5-Coder 14B Instruct: 89,6 % HumanEval, descarga de 9,0 GB (ollama run qwen2.5-coder:14b)',
          'DeepSeek-Coder-V2-Lite (16B MoE, 2,4B activos): 81,1 % HumanEval, descarga de 8,9 GB',
          'StarCoder2 15B Instruct: 67,7 % HumanEval — puntuaciones publicadas por los fabricantes, no mediciones de PromptQuorum',
          'Más nuevos: Gemma 4 12B (72,0 % en LiveCodeBench v6, Google) y Qwen3.5 9B (65,6 %, Qwen) — otro benchmark, por lo que no hay comparación directa',
        ],
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Qwen2.5-Coder 14B Instruct obtiene 89,6 % en HumanEval en el informe de Qwen, la cifra más alta de los tres modelos comparados aquí, y necesita unos 10 GB de VRAM con contexto corto (descarga de 9,0 GB)',
          'DeepSeek-Coder-V2-Lite es un modelo de mezcla de expertos de 16B (2,4B de parámetros activos) que obtiene 81,1 % en HumanEval con una descarga de 8,9 GB',
          'StarCoder2 15B Instruct obtiene 67,7 % en HumanEval y queda por detrás de ambos en este benchmark',
          'Qwen2.5-Coder 14B es de 2024: Google indica 72,0 % en LiveCodeBench v6 para Gemma 4 12B y Qwen 65,6 % para Qwen3.5 9B, ambas descargas más pequeñas (leído el 23 de diciembre de 2026)',
          'La longitud de contexto, y no los pesos, decide si un modelo de 14B cabe en 12 GB: según el cálculo de PromptQuorum, la caché KV suma unos 1,6 GB con 8K tokens y 6,4 GB con 32K, además de los 9,0 GB de descarga. Todas las cifras de benchmark son de los fabricantes, no mediciones de PromptQuorum',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Qwen2.5-Coder 14B Instruct obtiene 89,6 % en HumanEval en el propio informe de Qwen, la cifra más alta de los tres modelos de coding 14B comparados aquí, y necesita unos 10 GB de VRAM con contexto corto; Qwen3-Coder no tiene versión densa de 14B.',
          },
          {
            type: 'plain-terms',
            text: 'Para ejecutar un modelo de código de 14B en local, elige Qwen2.5-Coder 14B por la mejor puntuación en HumanEval o DeepSeek-Coder-V2-Lite como alternativa MoE; ambos necesitan unos 10 GB de VRAM con contexto corto. Modelos más nuevos como Gemma 4 12B y Qwen3.5 9B publican resultados de LiveCodeBench v6, que no se pueden comparar directamente.',
          },
        ],
      },
      body1: {
        title: 'Qwen2.5-Coder 14B lidera en HumanEval',
        content: [
          '<strong>Qwen2.5-Coder-14B-Instruct obtiene 89,6 % en HumanEval en el <a href="https://arxiv.org/abs/2409.12186" class="text-primary hover:underline">informe técnico de Qwen2.5-Coder</a>, la cifra más alta de los tres modelos comparados aquí.</strong> Son resultados instruct publicados por el fabricante, no mediciones de PromptQuorum ni resultados en Q4_K_M; las versiones locales cuantizadas pueden puntuar algo distinto.',
          'DeepSeek-Coder-V2-Lite-Instruct obtiene 81,1 % en la misma tabla. Es un modelo de mezcla de expertos con 16B en total y 2,4B activos, por lo que no es un modelo denso de 14B, pero su descarga de 8,9 GB en Ollama lo sitúa en la misma clase de VRAM. La diferencia de 8,5 puntos en HumanEval favorece a Qwen; DeepSeek sigue siendo una alternativa razonable si ya lo usas.',
          'StarCoder2-15B-Instruct-v0.1 obtiene 67,7 % en la misma tabla. Se entrenó con The Stack v2, pero en HumanEval queda por detrás de los dos anteriores.',
          'La misma tabla incluye resultados de LiveCodeBench (preguntas a partir de julio de 2024): 23,4 % para Qwen2.5-Coder 14B, 16,3 % para DeepSeek-Coder-V2-Lite y 12,1 % para StarCoder2 15B. El orden coincide con el de HumanEval.',
        ],
        columns: [
          'Modelo',
          'HumanEval (instruct)',
          'LiveCodeBench',
          'Arquitectura',
        ],
        rows: [
          { 'Modelo': 'Qwen2.5-Coder 14B', 'HumanEval (instruct)': '89,6 %', 'LiveCodeBench': '23,4 %', 'Arquitectura': '14,7B denso' },
          { 'Modelo': 'DeepSeek-Coder-V2-Lite', 'HumanEval (instruct)': '81,1 %', 'LiveCodeBench': '16,3 %', 'Arquitectura': '16B MoE (2,4B activos)' },
          { 'Modelo': 'StarCoder2 15B', 'HumanEval (instruct)': '67,7 %', 'LiveCodeBench': '12,1 %', 'Arquitectura': '15B denso' },
        ],
        image: '/images/best-14b-models-coding-humaneval-comparison-hero-es.webp',
        imageCaption: 'Modelos 14B para programar -- HumanEval (instruct, cifras del fabricante)',
      },
      newer: {
        title: 'Los modelos nuevos cercanos a 14B publican resultados de LiveCodeBench v6',
        content: [
          '<strong>Qwen2.5-Coder 14B es de 2024, y los modelos más nuevos de la misma clase de VRAM publican resultados de LiveCodeBench v6 en lugar de HumanEval.</strong> La <a href="https://huggingface.co/google/gemma-4-12B-it" class="text-primary hover:underline">ficha de Gemma 4 12B</a> de Google indica 72,0 % en LiveCodeBench v6 y la <a href="https://huggingface.co/Qwen/Qwen3.5-9B" class="text-primary hover:underline">ficha de Qwen3.5-9B</a> 65,6 % (ambas leídas el 23 de diciembre de 2026). Las dos descargas de Ollama son más pequeñas que los 9,0 GB de Qwen2.5-Coder 14B.',
          '<a href="https://ollama.com/library/ministral-3" class="text-primary hover:underline">Ministral 3 14B</a> (ministral-3:14b, 9,1 GB, contexto de 256K) es un modelo de 14B reciente de la biblioteca de Ollama. La <a href="https://huggingface.co/mistralai/Ministral-3-14B-Instruct-2512" class="text-primary hover:underline">ficha</a> de Mistral indica 64,6 % en LiveCodeBench para la variante de razonamiento, pero ningún benchmark de código para la variante instruct, por lo que la tabla no muestra ninguno. Qwen3-Coder no existe en 14B, y la biblioteca Qwen3.5 de Ollama lista 9B y 27B, pero no 14B.',
          'LiveCodeBench v6 y HumanEval son benchmarks distintos, ejecutados por fabricantes distintos con sus propios ajustes, y PromptQuorum no ha ejecutado ninguno de estos modelos; por eso las cifras son afirmaciones de cada fabricante y no una clasificación. Según su ficha, Qwen3.5 9B funciona por defecto en modo de razonamiento, lo que añade tokens de salida antes de la respuesta.',
        ],
        columns: ['Modelo', 'Etiqueta de Ollama', 'Descarga', 'Contexto', 'LiveCodeBench v6'],
        rows: [
          { 'Modelo': 'Gemma 4 12B', 'Etiqueta de Ollama': 'gemma4:12b', 'Descarga': '7,7–8,0 GB', 'Contexto': '256K', 'LiveCodeBench v6': '72,0 % (Google)' },
          { 'Modelo': 'Qwen3.5 9B', 'Etiqueta de Ollama': 'qwen3.5:9b', 'Descarga': '6,6–7,6 GB', 'Contexto': '256K', 'LiveCodeBench v6': '65,6 % (Qwen)' },
          { 'Modelo': 'Ministral 3 14B', 'Etiqueta de Ollama': 'ministral-3:14b', 'Descarga': '9,1 GB', 'Contexto': '256K', 'LiveCodeBench v6': 'ninguno (instruct)' },
        ],
      },
      body2: {
        title: 'La longitud de contexto decide si un modelo de 14B cabe en 12 GB',
        content: [
          '<strong>Los 9,0 GB de qwen2.5-coder:14b contienen solo los pesos; la caché KV de la ventana de contexto se suma a ellos.</strong> A partir de la <a href="https://huggingface.co/Qwen/Qwen2.5-Coder-14B-Instruct/blob/main/config.json" class="text-primary hover:underline">configuración publicada</a> del modelo (48 capas, 8 cabezas clave-valor, tamaño de cabeza 128), PromptQuorum calcula 196.608 bytes por token con la caché f16 por defecto: unos 1,6 GB con 8K tokens y 6,4 GB con 32K tokens. Pesos y caché suman entonces unos 10,6 GB con 8K y 15,4 GB con 32K, sin contar los búferes de ejecución, así que 32K no cabe en una tarjeta de 12 GB.',
          'La <a href="https://docs.ollama.com/context-length" class="text-primary hover:underline">documentación de Ollama sobre la longitud de contexto</a> fija el valor por defecto en 4k tokens por debajo de 24 GiB de VRAM e indica que las herramientas de código deberían usar al menos 64.000 tokens. Con 64.000 tokens, solo la caché f16 ocuparía unos 12,6 GB, y la página de Ollama de este modelo indica un límite de contexto de 32K. La <a href="https://docs.ollama.com/faq" class="text-primary hover:underline">FAQ de Ollama</a> dice que el tipo de caché q8_0 usa aproximadamente la mitad de memoria que f16; la caché de 32K (unos 3,2 GB) seguiría superando los 3,0 GB que una tarjeta de 12 GB tiene libres tras los pesos.',
          'Estas cifras de caché son un cálculo de PromptQuorum a partir de la configuración publicada, no lecturas de VRAM medidas, y PromptQuorum no ha medido los tokens por segundo de estos modelos, por lo que no se indica ninguna velocidad (leído el 23 de diciembre de 2026).',
          'Para una comparativa más amplia de modelos de coding en otros tamaños y niveles de VRAM, consulta la guía del <a href="/es/prompt-bites/best-local-llm-coding-12gb-vram" class="text-primary hover:underline">mejor LLM de coding para 12 GB de VRAM</a>.',
        ],
        image: '/images/best-14b-models-coding-vram-headroom-hero-es.webp',
        imageCaption: 'Memoria de Qwen2.5-Coder 14B -- 9,0 GB de pesos más caché KV según la longitud de contexto',
      },
      general14b: {
        title: 'Mejores modelos 14B de uso general: Qwen3 14B y Phi-4',
        content: [
          '<strong>Fuera del coding, los dos principales modelos 14B de uso general en Ollama son Qwen3 14B (qwen3:14b, descarga de 9,3 GB, contexto de 40K) y Phi-4 (phi4:14b, 9,1 GB, contexto de 16K).</strong> Ambos caben en una tarjeta de 12 GB con la cuantización Q4 por defecto, en la misma clase de VRAM que los modelos de coding anteriores.',
          'En el <a href="https://arxiv.org/abs/2505.09388" class="text-primary hover:underline">informe técnico de Qwen3</a>, Qwen3-14B obtiene 29,0 en LiveCodeBench v5 en modo sin razonamiento frente a 25,2 de Phi-4; Qwen indica 63,5 con el razonamiento activado. La <a href="https://huggingface.co/Qwen/Qwen3-14B" class="text-primary hover:underline">ficha de Qwen3-14B</a> menciona compatibilidad con más de 100 idiomas y dialectos, mientras que la <a href="https://huggingface.co/microsoft/phi-4" class="text-primary hover:underline">ficha de Phi-4</a> dice que el modelo se entrenó sobre todo con texto en inglés y que en otros idiomas rinde peor (ambas leídas el 23 de diciembre de 2026). PromptQuorum no ha realizado un benchmark directo de los modelos generales.',
        ],
        columns: ['Modelo', 'Etiqueta de Ollama', 'Descarga', 'Contexto'],
        rows: [
          { 'Modelo': 'Qwen3 14B', 'Etiqueta de Ollama': 'qwen3:14b', 'Descarga': '9,3 GB', 'Contexto': '40K' },
          { 'Modelo': 'Phi-4', 'Etiqueta de Ollama': 'phi4:14b', 'Descarga': '9,1 GB', 'Contexto': '16K' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respuestas rápidas sobre modelos de coding 14B',
        faqs: [
          {
            q: '¿Cuál es el mejor modelo 14B en general?',
            a: 'No hay un único ganador. Entre los tres modelos de código de 14B comparados aquí, Qwen2.5-Coder 14B tiene la puntuación más alta en HumanEval; para chat general y razonamiento, Qwen3 14B y Phi-4 son las opciones principales en Ollama, de unos 9 GB cada uno. Los modelos nuevos de 9–12B se tratan más arriba.',
          },
          {
            q: '¿Cuánta VRAM necesita un modelo 14B?',
            a: 'Las descargas de 14B en Ollama ocupan 9,0–9,3 GB con la cuantización Q4 por defecto, más la caché KV. Según el cálculo de PromptQuorum para Qwen2.5-Coder 14B, esa caché es de unos 1,6 GB con 8K tokens: una tarjeta de 12 GB sirve para contexto corto, mientras que con 32K el total ronda los 15,4 GB, así que cuenta con 16 GB o más.',
          },
          {
            q: '¿Puede Qwen2.5-Coder 14B correr con 8 GB de VRAM?',
            a: 'No de forma fiable. En Q4_K_M el modelo necesita unos 10 GB de VRAM con contexto corto. El archivo Q3_K_M ocupa 7,3 GB en la biblioteca de Ollama (leído el 23 de diciembre de 2026), por lo que solo podría caber en 8 GB con un contexto muy corto. Las cuantizaciones más pequeñas suelen sacrificar algo de calidad por tamaño; PromptQuorum no ha medido cuánta con este modelo. Una mejor opción para 8 GB de VRAM es Qwen2.5-Coder 7B o DeepSeek Coder 7B.',
          },
          {
            q: '¿Cómo se compara Qwen2.5-Coder 14B con DeepSeek-Coder-V2-Lite en tareas reales?',
            a: 'PromptQuorum no tiene una medición comparable en tareas reales. Según las cifras de HumanEval del informe de Qwen, Qwen2.5-Coder 14B supera a DeepSeek-Coder-V2-Lite por 8,5 puntos (89,6 frente a 81,1). HumanEval es un benchmark de Python, así que dice poco sobre lenguajes como Rust o Go.',
          },
          {
            q: '¿Es mejor un modelo de coding 14B que un modelo general de 34B para código?',
            a: 'No necesariamente. Los modelos ajustados para código pueden cerrar buena parte de la distancia con modelos generales más grandes en tareas de código, pero PromptQuorum no tiene una medición comparable aquí. Consulta la <a href="/es/prompt-bites/qwen-coder-vs-deepseek-coder" class="text-primary hover:underline">comparación Qwen Coder frente a DeepSeek Coder</a> para ver el detalle de los benchmarks.',
          },
          {
            q: '¿Qué cuantización debo usar para un modelo de coding 14B?',
            a: 'Q4_K_M es el valor habitual: conserva la mayor parte de la calidad FP16 con bastante menos de la mitad de la memoria, aunque la pérdida varía según el modelo y la tarea. Q5_K_M figura con 11 GB en la página de etiquetas de Ollama de qwen2.5-coder:14b (leída el 23 de diciembre de 2026), unos 2 GB más que los 9,0 GB de Q4_K_M; en una tarjeta de 12 GB queda poco espacio para el contexto, así que solo tiene sentido con 16 GB o más.',
          },
          {
            q: '¿Existe un modelo Qwen3-Coder 14B?',
            a: 'No. La serie Qwen3-Coder de Qwen se publica como modelo de mezcla de expertos de 30B-A3B (30,5B en total, 3,3B activos) y como buque insignia de 480B-A35B, y la biblioteca de Ollama solo lista las etiquetas 30B y 480B, así que no existe un Qwen3-Coder denso de 14B. Qwen2.5-Coder 14B, comparado arriba, es el modelo de código denso de 14B de Qwen (leído el 23 de diciembre de 2026).',
          },
          {
            q: '¿Hay un modelo más nuevo que Qwen2.5-Coder 14B para una tarjeta de 12 GB?',
            a: 'Sí. Gemma 4 12B (gemma4:12b, descarga 7,7–8,0 GB) y Qwen3.5 9B (qwen3.5:9b, descarga 6,6–7,6 GB) caben en una tarjeta de 12 GB con una descarga de pesos más pequeña, y Ministral 3 14B (ministral-3:14b, descarga 9,1 GB) es un 14B reciente en Ollama. Sus fabricantes publican resultados de LiveCodeBench v6 (72,0 % para Gemma 4 12B, 65,6 % para Qwen3.5 9B), no de HumanEval, así que PromptQuorum no puede clasificarlos frente a Qwen2.5-Coder 14B (leído el 23 de diciembre de 2026).',
          },
        ],
      },
      relatedReading: {
        title: 'Guías relacionadas',
        items: [
          '[Mejor LLM de código para 12 GB de VRAM](/es/prompt-bites/best-local-llm-coding-12gb-vram) -- Gemma 4 12B y alternativas',
          '[Mejores modelos MoE para código en local](/es/prompt-bites/best-moe-models-local-coding) -- modelos de código MoE',
          '[Qwen Coder frente a DeepSeek Coder](/es/prompt-bites/qwen-coder-vs-deepseek-coder) -- comparación de benchmarks',
          '[Mejores LLM locales para código](/es/local-llms/best-local-llms-for-coding) -- visión general',
          '[Continue.dev adquirido por Cursor: cierre y alternativas](/es/prompt-bites/cursor-pro-vs-continue-dev) -- comparación de herramientas de código',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    theme: 'Model Comparisons',
    title: 'Qual é o melhor modelo 14B para programação?',
    seoTitle: 'Melhores LLMs de 14B em 2026: programação e uso geral',
    metaDescription: 'Melhor LLM de 14B para programar? O Qwen2.5-Coder 14B tem o maior HumanEval de 3 modelos (89,6%, dado da Qwen), ~10 GB de VRAM. Modelos 9–12B comparados.',
    heroImage: '/images/best-14b-models-coding-humaneval-comparison-hero-pt.webp',
    publishDate: '2026-05-18',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    leadAnswerBlock:
      'O Qwen2.5-Coder 14B tem o maior HumanEval entre três modelos de código 14B (89,6%, número da Qwen) e usa uns 10 GB de VRAM em contexto curto, mas de 2024; Gemma 4 12B, mais novo, publica LiveCodeBench v6 (72,0%, Google, lido em 23 de dezembro de 2026).',
    quickAnswerTop: {
      pt: {
        question: 'Qual é o melhor modelo 14B para programação?',
        answer: 'O Qwen2.5-Coder 14B tem a maior pontuação no HumanEval entre os três modelos de código de 14B comparados aqui: 89,6% no relatório da própria Qwen, contra 81,1% do DeepSeek-Coder-V2-Lite e 67,7% do StarCoder2 15B. O download do qwen2.5-coder:14b tem 9,0 GB; com contexto curto, conte com cerca de 10 GB de VRAM. O modelo é de 2024, e modelos mais novos de 9–12B publicam resultados do LiveCodeBench v6 (lido em 23 de dezembro de 2026).',
        bullets: [
          'Qwen2.5-Coder 14B Instruct: 89,6% HumanEval, download de 9,0 GB (ollama run qwen2.5-coder:14b)',
          'DeepSeek-Coder-V2-Lite (16B MoE, 2,4B ativos): 81,1% HumanEval, download de 8,9 GB',
          'StarCoder2 15B Instruct: 67,7% HumanEval — pontuações divulgadas pelos fabricantes, não medições da PromptQuorum',
          'Mais novos: Gemma 4 12B (72,0% no LiveCodeBench v6, Google) e Qwen3.5 9B (65,6%, Qwen) — outro benchmark, sem comparação direta',
        ],
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'O Qwen2.5-Coder 14B Instruct marca 89,6% no HumanEval no relatório da Qwen, a maior pontuação entre os três modelos comparados aqui, e precisa de cerca de 10 GB de VRAM com contexto curto (download de 9,0 GB)',
          'O DeepSeek-Coder-V2-Lite é um modelo de mistura de especialistas de 16B (2,4B de parâmetros ativos) que marca 81,1% no HumanEval com um download de 8,9 GB',
          'O StarCoder2 15B Instruct marca 67,7% no HumanEval e fica atrás dos dois outros nesse benchmark',
          'O Qwen2.5-Coder 14B é de 2024: o Google informa 72,0% no LiveCodeBench v6 para o Gemma 4 12B e a Qwen informa 65,6% para o Qwen3.5 9B, ambos com downloads menores (lido em 23 de dezembro de 2026)',
          'O tamanho do contexto, e não os pesos, decide se um modelo de 14B cabe em 12 GB: pelo cálculo da PromptQuorum, o cache KV soma cerca de 1,6 GB com 8K tokens e 6,4 GB com 32K, além dos 9,0 GB de download. Todos os números de benchmark são dos fabricantes, não medições da PromptQuorum',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O Qwen2.5-Coder 14B Instruct marca 89,6% no HumanEval no relatório da própria Qwen, a maior pontuação entre os três modelos de programação 14B comparados aqui, e precisa de cerca de 10 GB de VRAM com contexto curto; o Qwen3-Coder não tem versão densa de 14B.',
          },
          {
            type: 'plain-terms',
            text: 'Para rodar um modelo de código de 14B localmente, escolha o Qwen2.5-Coder 14B pela melhor pontuação no HumanEval ou o DeepSeek-Coder-V2-Lite como alternativa MoE; ambos precisam de cerca de 10 GB de VRAM com contexto curto. Modelos mais novos, como o Gemma 4 12B e o Qwen3.5 9B, publicam resultados do LiveCodeBench v6, que não podem ser comparados diretamente.',
          },
        ],
      },
      body1: {
        title: 'O Qwen2.5-Coder 14B lidera no HumanEval',
        content: [
          '<strong>O Qwen2.5-Coder-14B-Instruct marca 89,6% no HumanEval no <a href="https://arxiv.org/abs/2409.12186" class="text-primary hover:underline">relatório técnico do Qwen2.5-Coder</a>, a maior pontuação entre os três modelos comparados aqui.</strong> São resultados instruct divulgados pelo fabricante, não medições da PromptQuorum nem resultados em Q4_K_M; builds locais quantizados podem pontuar um pouco diferente.',
          'O DeepSeek-Coder-V2-Lite-Instruct marca 81,1% na mesma tabela. É um modelo de mistura de especialistas com 16B no total e 2,4B ativos, portanto não é um modelo denso de 14B, mas seu download de 8,9 GB no Ollama o coloca na mesma classe de VRAM. A diferença de 8,5 pontos no HumanEval favorece a Qwen; o DeepSeek continua sendo uma alternativa razoável se você já o usa.',
          'O StarCoder2-15B-Instruct-v0.1 marca 67,7% na mesma tabela. Foi treinado no The Stack v2, mas no HumanEval fica atrás dos dois modelos acima.',
          'A mesma tabela traz também resultados do LiveCodeBench (questões a partir de julho de 2024): 23,4% para o Qwen2.5-Coder 14B, 16,3% para o DeepSeek-Coder-V2-Lite e 12,1% para o StarCoder2 15B. A ordem é a mesma do HumanEval.',
        ],
        columns: [
          'Modelo',
          'HumanEval (instruct)',
          'LiveCodeBench',
          'Arquitetura',
        ],
        rows: [
          { 'Modelo': 'Qwen2.5-Coder 14B', 'HumanEval (instruct)': '89,6%', 'LiveCodeBench': '23,4%', 'Arquitetura': '14,7B denso' },
          { 'Modelo': 'DeepSeek-Coder-V2-Lite', 'HumanEval (instruct)': '81,1%', 'LiveCodeBench': '16,3%', 'Arquitetura': '16B MoE (2,4B ativos)' },
          { 'Modelo': 'StarCoder2 15B', 'HumanEval (instruct)': '67,7%', 'LiveCodeBench': '12,1%', 'Arquitetura': '15B denso' },
        ],
        image: '/images/best-14b-models-coding-humaneval-comparison-hero-pt.webp',
        imageCaption: 'Modelos 14B para programação -- HumanEval (instruct, números do fabricante)',
      },
      newer: {
        title: 'Modelos novos perto de 14B publicam resultados do LiveCodeBench v6',
        content: [
          '<strong>O Qwen2.5-Coder 14B é de 2024, e modelos mais novos da mesma classe de VRAM publicam resultados do LiveCodeBench v6 em vez do HumanEval.</strong> A <a href="https://huggingface.co/google/gemma-4-12B-it" class="text-primary hover:underline">ficha do Gemma 4 12B</a> do Google indica 72,0% no LiveCodeBench v6 e a <a href="https://huggingface.co/Qwen/Qwen3.5-9B" class="text-primary hover:underline">ficha do Qwen3.5-9B</a> 65,6% (ambas lidas em 23 de dezembro de 2026). Os dois downloads do Ollama são menores que os 9,0 GB do Qwen2.5-Coder 14B.',
          'O <a href="https://ollama.com/library/ministral-3" class="text-primary hover:underline">Ministral 3 14B</a> (ministral-3:14b, 9,1 GB, contexto de 256K) é um modelo de 14B recente da biblioteca do Ollama. A <a href="https://huggingface.co/mistralai/Ministral-3-14B-Instruct-2512" class="text-primary hover:underline">ficha</a> da Mistral indica 64,6% no LiveCodeBench para a variante de raciocínio, mas nenhum benchmark de código para a variante instruct, por isso a tabela não mostra nenhum. O Qwen3-Coder não existe em 14B, e a biblioteca Qwen3.5 no Ollama lista 9B e 27B, mas não 14B.',
          'LiveCodeBench v6 e HumanEval são benchmarks diferentes, executados por fabricantes diferentes com configurações próprias, e a PromptQuorum não executou nenhum desses modelos; por isso os números são afirmações de cada fabricante e não um ranking. Segundo a ficha, o Qwen3.5 9B opera por padrão em modo de raciocínio, o que adiciona tokens de saída antes da resposta.',
        ],
        columns: ['Modelo', 'Tag do Ollama', 'Download', 'Contexto', 'LiveCodeBench v6'],
        rows: [
          { 'Modelo': 'Gemma 4 12B', 'Tag do Ollama': 'gemma4:12b', 'Download': '7,7–8,0 GB', 'Contexto': '256K', 'LiveCodeBench v6': '72,0% (Google)' },
          { 'Modelo': 'Qwen3.5 9B', 'Tag do Ollama': 'qwen3.5:9b', 'Download': '6,6–7,6 GB', 'Contexto': '256K', 'LiveCodeBench v6': '65,6% (Qwen)' },
          { 'Modelo': 'Ministral 3 14B', 'Tag do Ollama': 'ministral-3:14b', 'Download': '9,1 GB', 'Contexto': '256K', 'LiveCodeBench v6': 'nenhum (instruct)' },
        ],
      },
      body2: {
        title: 'O tamanho do contexto decide se um modelo de 14B cabe em 12 GB',
        content: [
          '<strong>Os 9,0 GB do qwen2.5-coder:14b contêm apenas os pesos; o cache KV da janela de contexto vem por cima.</strong> A partir da <a href="https://huggingface.co/Qwen/Qwen2.5-Coder-14B-Instruct/blob/main/config.json" class="text-primary hover:underline">configuração publicada</a> do modelo (48 camadas, 8 cabeças chave-valor, tamanho de cabeça 128), a PromptQuorum calcula 196.608 bytes por token com o cache f16 padrão: cerca de 1,6 GB com 8K tokens e 6,4 GB com 32K tokens. Pesos mais cache somam então cerca de 10,6 GB com 8K e 15,4 GB com 32K, sem contar os buffers de execução, então 32K não cabe em uma placa de 12 GB.',
          'A <a href="https://docs.ollama.com/context-length" class="text-primary hover:underline">documentação do Ollama sobre tamanho de contexto</a> define o padrão em 4k tokens abaixo de 24 GiB de VRAM e diz que ferramentas de código devem usar pelo menos 64.000 tokens. Com 64.000 tokens, só o cache f16 ocuparia cerca de 12,6 GB, e a página do Ollama para este modelo indica um limite de contexto de 32K. A <a href="https://docs.ollama.com/faq" class="text-primary hover:underline">FAQ do Ollama</a> diz que o tipo de cache q8_0 usa cerca de metade da memória do f16; o cache de 32K (cerca de 3,2 GB) ainda passaria dos 3,0 GB que uma placa de 12 GB tem livres depois dos pesos.',
          'Esses números de cache são cálculos da PromptQuorum a partir da configuração publicada, não leituras de VRAM medidas, e a PromptQuorum não mediu os tokens por segundo desses modelos, por isso nenhuma velocidade é informada (lido em 23 de dezembro de 2026).',
          'Para uma comparação mais ampla de modelos de programação em outros tamanhos e níveis de VRAM, consulte o guia do <a href="/pt/prompt-bites/best-local-llm-coding-12gb-vram" class="text-primary hover:underline">melhor LLM de programação para 12 GB de VRAM</a>.',
        ],
        image: '/images/best-14b-models-coding-vram-headroom-hero-pt.webp',
        imageCaption: 'Memória do Qwen2.5-Coder 14B -- 9,0 GB de pesos mais cache KV por tamanho de contexto',
      },
      general14b: {
        title: 'Melhores modelos 14B de uso geral: Qwen3 14B e Phi-4',
        content: [
          '<strong>Fora da programação, os dois principais modelos 14B de uso geral no Ollama são o Qwen3 14B (qwen3:14b, download de 9,3 GB, contexto de 40K) e o Phi-4 (phi4:14b, 9,1 GB, contexto de 16K).</strong> Ambos cabem numa placa de 12 GB com a quantização Q4 padrão, na mesma classe de VRAM dos modelos de programação acima.',
          'No <a href="https://arxiv.org/abs/2505.09388" class="text-primary hover:underline">relatório técnico do Qwen3</a>, o Qwen3-14B obtém 29,0 no LiveCodeBench v5 em modo sem raciocínio contra 25,2 do Phi-4; a Qwen informa 63,5 com o raciocínio ativado. A <a href="https://huggingface.co/Qwen/Qwen3-14B" class="text-primary hover:underline">ficha do Qwen3-14B</a> menciona suporte a mais de 100 idiomas e dialetos, enquanto a <a href="https://huggingface.co/microsoft/phi-4" class="text-primary hover:underline">ficha do Phi-4</a> diz que o modelo foi treinado principalmente com texto em inglês e que outros idiomas têm desempenho pior (ambas lidas em 23 de dezembro de 2026). A PromptQuorum não executou um benchmark direto dos modelos gerais.',
        ],
        columns: ['Modelo', 'Tag do Ollama', 'Download', 'Contexto'],
        rows: [
          { 'Modelo': 'Qwen3 14B', 'Tag do Ollama': 'qwen3:14b', 'Download': '9,3 GB', 'Contexto': '40K' },
          { 'Modelo': 'Phi-4', 'Tag do Ollama': 'phi4:14b', 'Download': '9,1 GB', 'Contexto': '16K' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Respostas rápidas sobre modelos de programação 14B',
        faqs: [
          {
            q: 'Qual é o melhor modelo 14B no geral?',
            a: 'Não há um único vencedor. Entre os três modelos de código de 14B comparados aqui, o Qwen2.5-Coder 14B tem a maior pontuação no HumanEval; para chat geral e raciocínio, Qwen3 14B e Phi-4 são as principais opções no Ollama, com cerca de 9 GB cada. Os modelos novos de 9–12B estão cobertos acima.',
          },
          {
            q: 'Quanta VRAM um modelo 14B precisa?',
            a: 'Os downloads de 14B no Ollama têm 9,0–9,3 GB na quantização Q4 padrão, mais o cache KV. Pelo cálculo da PromptQuorum para o Qwen2.5-Coder 14B, esse cache é de cerca de 1,6 GB com 8K tokens: uma placa de 12 GB serve para contexto curto, enquanto com 32K o total chega a cerca de 15,4 GB, então conte com 16 GB ou mais.',
          },
          {
            q: 'O Qwen2.5-Coder 14B pode rodar com 8 GB de VRAM?',
            a: 'Não de forma confiável. Em Q4_K_M o modelo precisa de cerca de 10 GB de VRAM com contexto curto. O arquivo Q3_K_M tem 7,3 GB na biblioteca do Ollama (lido em 23 de dezembro de 2026), então só poderia caber em 8 GB com contexto bem curto. Quantizações menores costumam trocar um pouco de qualidade por tamanho; a PromptQuorum não mediu quanto isso pesa neste modelo. Uma opção melhor para 8 GB de VRAM é Qwen2.5-Coder 7B ou DeepSeek Coder 7B.',
          },
          {
            q: 'Como Qwen2.5-Coder 14B se compara ao DeepSeek-Coder-V2-Lite em tarefas reais?',
            a: 'A PromptQuorum não tem medição comparável em tarefas reais. Pelos números de HumanEval do relatório da Qwen, o Qwen2.5-Coder 14B supera o DeepSeek-Coder-V2-Lite em 8,5 pontos (89,6 contra 81,1). O HumanEval é um benchmark de Python, então diz pouco sobre linguagens como Rust ou Go.',
          },
          {
            q: 'Um modelo de programação 14B é melhor do que um modelo genérico de 34B para código?',
            a: 'Não necessariamente. Modelos ajustados para código podem fechar boa parte da distância para modelos gerais maiores em tarefas de código, mas a PromptQuorum não tem medição comparável aqui. Veja a <a href="/pt/prompt-bites/qwen-coder-vs-deepseek-coder" class="text-primary hover:underline">comparação Qwen Coder contra DeepSeek Coder</a> para detalhes dos benchmarks.',
          },
          {
            q: 'Qual quantização devo usar para um modelo de programação 14B?',
            a: 'O Q4_K_M é o padrão comum: mantém a maior parte da qualidade FP16 com bem menos da metade da memória, embora a perda varie conforme o modelo e a tarefa. O Q5_K_M aparece com 11 GB na página de tags do Ollama do qwen2.5-coder:14b (lida em 23 de dezembro de 2026), cerca de 2 GB a mais que os 9,0 GB do Q4_K_M; em uma placa de 12 GB sobra pouco espaço para contexto, então só faz sentido com 16 GB ou mais.',
          },
          {
            q: 'Existe um modelo Qwen3-Coder 14B?',
            a: 'Não. A linha Qwen3-Coder da Qwen é publicada como modelo de mistura de especialistas de 30B-A3B (30,5B no total, 3,3B ativos) e como carro-chefe de 480B-A35B, e a biblioteca do Ollama lista apenas as tags 30B e 480B, então não existe um Qwen3-Coder denso de 14B. O Qwen2.5-Coder 14B, comparado acima, é o modelo de código denso de 14B da Qwen (lido em 23 de dezembro de 2026).',
          },
          {
            q: 'Existe um modelo mais novo que o Qwen2.5-Coder 14B para uma placa de 12 GB?',
            a: 'Sim. O Gemma 4 12B (gemma4:12b, download 7,7–8,0 GB) e o Qwen3.5 9B (qwen3.5:9b, download 6,6–7,6 GB) cabem em uma placa de 12 GB com um download de pesos menor, e o Ministral 3 14B (ministral-3:14b, download 9,1 GB) é um 14B recente no Ollama. Seus fabricantes publicam resultados do LiveCodeBench v6 (72,0% para o Gemma 4 12B, 65,6% para o Qwen3.5 9B), não do HumanEval, então a PromptQuorum não pode classificá-los frente ao Qwen2.5-Coder 14B (lido em 23 de dezembro de 2026).',
          },
        ],
      },
      relatedReading: {
        title: 'Guias relacionados',
        items: [
          '[Melhor LLM de código para 12 GB de VRAM](/pt/prompt-bites/best-local-llm-coding-12gb-vram) -- Gemma 4 12B e alternativas',
          '[Melhores modelos MoE para código local](/pt/prompt-bites/best-moe-models-local-coding) -- modelos de código MoE',
          '[Qwen Coder contra DeepSeek Coder](/pt/prompt-bites/qwen-coder-vs-deepseek-coder) -- comparação de benchmarks',
          '[Melhores LLMs locais para código](/pt/local-llms/best-local-llms-for-coding) -- visão geral',
          '[Continue.dev adquirido pela Cursor: encerramento e alternativas](/pt/prompt-bites/cursor-pro-vs-continue-dev) -- comparação de ferramentas de código',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    theme: 'Model Comparisons',
    title: 'أفضل نموذج ⁨14B⁩ للبرمجة؟',
    seoTitle: 'أفضل نماذج ⁨14B⁩ لعام ⁨2026⁩: للبرمجة والاستخدام العام',
    metaDescription: 'نموذج ⁨14B⁩ للبرمجة؟ ⁨Qwen2.5-Coder 14B⁩ الأعلى في ⁨HumanEval⁩ بين 3 نماذج (‏⁨89.6%⁩ حسب Qwen) ونحو ⁨10 GB VRAM⁩. مقارنة مع نماذج أحدث على ⁨Ollama⁩.',
    heroImage: '/images/best-14b-models-coding-humaneval-comparison-hero-ar.webp',
    publishDate: '2026-05-18',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    leadAnswerBlock:
      'يملك Qwen2.5-Coder 14B أعلى نتيجة HumanEval بين ثلاثة نماذج برمجة بحجم 14B (89.6% بحسب Qwen) ويحتاج نحو 10 GB VRAM مع سياق قصير، لكنه يعود إلى 2024؛ وتنشر نماذج أحدث مثل Gemma 4 12B نتائج LiveCodeBench v6 (72.0% بحسب Google، قُرئ في 23 ديسمبر 2026).',
    quickAnswerTop: {
      ar: {
        question: 'ما أفضل نموذج 14B للبرمجة؟',
        answer: 'يملك Qwen2.5-Coder 14B أعلى نتيجة HumanEval بين نماذج البرمجة الثلاثة بحجم 14B المقارنة هنا: 89.6% في تقرير Qwen نفسه، مقابل 81.1% لـ DeepSeek-Coder-V2-Lite و67.7% لـ StarCoder2 15B. حجم تنزيل qwen2.5-coder:14b هو 9.0 GB، لذا خطّط لنحو 10 GB VRAM مع سياق قصير. النموذج يعود إلى عام 2024، وتنشر النماذج الأحدث بحجم 9–12B نتائج LiveCodeBench v6 بدلًا من ذلك (قُرئ في 23 ديسمبر 2026).',
        bullets: [
          'Qwen2.5-Coder 14B Instruct: ‏89.6% HumanEval، تنزيل 9.0 GB (ollama run qwen2.5-coder:14b)',
          'DeepSeek-Coder-V2-Lite (‏16B MoE، منها 2.4B نشطة): ‏81.1% HumanEval، تنزيل 8.9 GB',
          'StarCoder2 15B Instruct: ‏67.7% HumanEval — كل الأرقام أعلنتها الشركات المطورة وليست قياسات من PromptQuorum',
          'نماذج أحدث: Gemma 4 12B (‏72.0% في LiveCodeBench v6، بحسب Google) وQwen3.5 9B (‏65.6%، بحسب Qwen) — مقياس مختلف، فلا مقارنة مباشرة',
        ],
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'يسجّل Qwen2.5-Coder 14B Instruct نسبة 89.6% في HumanEval في تقرير Qwen نفسه، وهي الأعلى بين النماذج الثلاثة المقارنة هنا، ويحتاج نحو 10 GB VRAM مع سياق قصير (تنزيل 9.0 GB)',
          'DeepSeek-Coder-V2-Lite نموذج مزيج خبراء بحجم 16B (‏2.4B معاملات نشطة) يسجّل 81.1% في HumanEval بتنزيل 8.9 GB',
          'يسجّل StarCoder2 15B Instruct نسبة 67.7% في HumanEval ويتأخر عن النموذجين الآخرين في هذا المقياس',
          'يعود Qwen2.5-Coder 14B إلى عام 2024: تنشر Google نسبة 72.0% في LiveCodeBench v6 لـ Gemma 4 12B، وتنشر Qwen نسبة 65.6% لـ Qwen3.5 9B، وتنزيل كل منهما أصغر (قُرئ في 23 ديسمبر 2026)',
          'طول السياق، لا الأوزان، هو ما يحدد ما إذا كان نموذج 14B يتسع في 12 GB: بحسب حساب PromptQuorum تضيف ذاكرة KV المؤقتة نحو 1.6 GB عند 8K رمز ونحو 6.4 GB عند 32K فوق تنزيل 9.0 GB. كل أرقام المقاييس أعلنتها الشركات وليست قياسات من PromptQuorum',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'يسجّل Qwen2.5-Coder 14B Instruct نسبة 89.6% في HumanEval في تقرير Qwen نفسه، وهي الأعلى بين نماذج البرمجة الثلاثة بحجم 14B المقارنة هنا، ويحتاج نحو 10 GB VRAM مع سياق قصير؛ ولا توجد نسخة كثيفة بحجم 14B من Qwen3-Coder.',
          },
          {
            type: 'plain-terms',
            text: 'لتشغيل نموذج برمجة بحجم 14B محليًا، اختر Qwen2.5-Coder 14B لأعلى نتيجة HumanEval أو DeepSeek-Coder-V2-Lite كبديل بمزيج الخبراء؛ يحتاج كلاهما نحو 10 GB VRAM مع سياق قصير. تنشر نماذج أحدث مثل Gemma 4 12B وQwen3.5 9B نتائج LiveCodeBench v6 التي لا يمكن مقارنتها مباشرة.',
          },
        ],
      },
      body1: {
        title: 'Qwen2.5-Coder 14B يتصدر HumanEval',
        content: [
          '<strong>يسجّل Qwen2.5-Coder-14B-Instruct نسبة 89.6% في HumanEval في <a href="https://arxiv.org/abs/2409.12186" class="text-primary hover:underline">التقرير التقني لـ Qwen2.5-Coder</a>، وهي الأعلى بين النماذج الثلاثة المقارنة هنا.</strong> هذه نتائج instruct أعلنتها الشركة المطورة، وليست قياسات من PromptQuorum ولا نتائج Q4_K_M؛ وقد تختلف الدرجات قليلًا في النسخ المحلية المكمّمة.',
          'يسجّل DeepSeek-Coder-V2-Lite-Instruct نسبة 81.1% في الجدول نفسه. وهو نموذج مزيج خبراء بإجمالي 16B و2.4B نشطة، فليس نموذجًا كثيفًا بحجم 14B، لكن تنزيله في Ollama (‏8.9 GB) يضعه في فئة VRAM نفسها. فارق 8.5 نقطة في HumanEval لصالح Qwen؛ ويبقى DeepSeek بديلًا معقولًا إن كنت تستخدمه بالفعل.',
          'يسجّل StarCoder2-15B-Instruct-v0.1 نسبة 67.7% في الجدول نفسه. تم تدريبه على The Stack v2، لكنه يتأخر في HumanEval عن النموذجين السابقين.',
          'يعرض الجدول نفسه أيضًا نتائج LiveCodeBench (أسئلة من يوليو 2024): ‏23.4% لـ Qwen2.5-Coder 14B و16.3% لـ DeepSeek-Coder-V2-Lite و12.1% لـ StarCoder2 15B. الترتيب نفسه كما في HumanEval.',
        ],
        columns: [
          'النموذج',
          'HumanEval (instruct)',
          'LiveCodeBench',
          'البنية',
        ],
        rows: [
          { 'النموذج': 'Qwen2.5-Coder 14B', 'HumanEval (instruct)': '89.6%', 'LiveCodeBench': '‏23.4%', 'البنية': '14.7B كثيف' },
          { 'النموذج': 'DeepSeek-Coder-V2-Lite', 'HumanEval (instruct)': '81.1%', 'LiveCodeBench': '‏16.3%', 'البنية': '16B MoE (2.4B نشطة)' },
          { 'النموذج': 'StarCoder2 15B', 'HumanEval (instruct)': '67.7%', 'LiveCodeBench': '‏12.1%', 'البنية': '15B كثيف' },
        ],
        image: '/images/best-14b-models-coding-humaneval-comparison-hero-ar.webp',
        imageCaption: 'نماذج 14B للبرمجة -- HumanEval (instruct، أرقام الشركات)',
      },
      newer: {
        title: 'النماذج الأحدث قرب 14B تنشر نتائج LiveCodeBench v6',
        content: [
          '<strong>يعود Qwen2.5-Coder 14B إلى عام 2024، وتنشر النماذج الأحدث في فئة VRAM نفسها نتائج LiveCodeBench v6 بدلًا من HumanEval.</strong> تذكر <a href="https://huggingface.co/google/gemma-4-12B-it" class="text-primary hover:underline">بطاقة نموذج Gemma 4 12B</a> من Google نسبة 72.0% في LiveCodeBench v6، وتذكر <a href="https://huggingface.co/Qwen/Qwen3.5-9B" class="text-primary hover:underline">بطاقة نموذج Qwen3.5-9B</a> نسبة 65.6% (قُرئتا في 23 ديسمبر 2026). تنزيلا Ollama كلاهما أصغر من 9.0 GB لـ Qwen2.5-Coder 14B.',
          '<a href="https://ollama.com/library/ministral-3" class="text-primary hover:underline">Ministral 3 14B</a> (‏ministral-3:14b، ‏9.1 GB، سياق 256K) نموذج 14B حديث في مكتبة Ollama. تذكر <a href="https://huggingface.co/mistralai/Ministral-3-14B-Instruct-2512" class="text-primary hover:underline">بطاقة النموذج</a> من Mistral نسبة 64.6% في LiveCodeBench للنسخة الاستدلالية، لكن لا مقياس برمجة للنسخة instruct، لذا لا يعرض الجدول قيمة لها. لا يوجد Qwen3-Coder بحجم 14B، وتضم مكتبة Qwen3.5 على Ollama الحجمين 9B و27B دون 14B.',
          'LiveCodeBench v6 وHumanEval مقياسان مختلفان، تشغّلهما شركات مختلفة بإعداداتها الخاصة، ولم تشغّل PromptQuorum أيًّا من هذه النماذج، لذا فالأرقام ادعاءات كل شركة وليست ترتيبًا. بحسب بطاقة النموذج، يعمل Qwen3.5 9B افتراضيًا في وضع التفكير، مما يضيف رموز إخراج قبل الإجابة.',
        ],
        columns: ['النموذج', 'وسم Ollama', 'حجم التنزيل', 'السياق', 'LiveCodeBench v6'],
        rows: [
          { 'النموذج': 'Gemma 4 12B', 'وسم Ollama': 'gemma4:12b', 'حجم التنزيل': '7.7–8.0 GB', 'السياق': '256K', 'LiveCodeBench v6': '‏72.0% (Google)' },
          { 'النموذج': 'Qwen3.5 9B', 'وسم Ollama': 'qwen3.5:9b', 'حجم التنزيل': '6.6–7.6 GB', 'السياق': '256K', 'LiveCodeBench v6': '‏65.6% (Qwen)' },
          { 'النموذج': 'Ministral 3 14B', 'وسم Ollama': 'ministral-3:14b', 'حجم التنزيل': '9.1 GB', 'السياق': '256K', 'LiveCodeBench v6': 'غير مذكور (instruct)' },
        ],
      },
      body2: {
        title: 'طول السياق يحدد ما إذا كان نموذج 14B يتسع في 12 GB',
        content: [
          '<strong>تنزيل qwen2.5-coder:14b البالغ 9.0 GB يضم الأوزان فقط؛ أما ذاكرة KV المؤقتة لنافذة السياق فتُضاف فوقه.</strong> من <a href="https://huggingface.co/Qwen/Qwen2.5-Coder-14B-Instruct/blob/main/config.json" class="text-primary hover:underline">الإعدادات المنشورة</a> للنموذج (48 طبقة، 8 رؤوس مفتاح-قيمة، حجم الرأس 128) تحسب PromptQuorum أن كل رمز يشغل 196,608 بايت مع الذاكرة المؤقتة الافتراضية f16: نحو 1.6 GB عند 8K رمز ونحو 6.4 GB عند 32K رمز. يبلغ مجموع الأوزان والذاكرة المؤقتة نحو 10.6 GB عند 8K ونحو 15.4 GB عند 32K، قبل احتساب مخازن التشغيل، لذا لا يتسع 32K في بطاقة 12 GB.',
          'تحدد <a href="https://docs.ollama.com/context-length" class="text-primary hover:underline">وثائق طول السياق</a> في Ollama القيمة الافتراضية بـ 4k رمز عند أقل من 24 GiB من VRAM، وتذكر أن أدوات البرمجة ينبغي أن تستخدم 64,000 رمز على الأقل. عند 64,000 رمز ستبلغ الذاكرة المؤقتة f16 وحدها نحو 12.6 GB، وتذكر صفحة Ollama لهذا النموذج حدًّا للسياق قدره 32K. وتذكر <a href="https://docs.ollama.com/faq" class="text-primary hover:underline">الأسئلة الشائعة في Ollama</a> أن نوع الذاكرة المؤقتة q8_0 يستخدم نحو نصف ذاكرة f16؛ ومع ذلك تبقى ذاكرة 32K (نحو 3.2 GB) أكبر من 3.0 GB التي تتبقى في بطاقة 12 GB بعد الأوزان.',
          'أرقام الذاكرة المؤقتة هذه حساب من PromptQuorum استنادًا إلى الإعدادات المنشورة، وليست قراءات VRAM مقيسة، ولم تقس PromptQuorum عدد الرموز في الثانية لهذه النماذج، لذا لا يُذكر رقم للسرعة (قُرئ في 23 ديسمبر 2026).',
          'للاطلاع على مقارنة أشمل لنماذج البرمجة بأحجام وفئات VRAM مختلفة، راجع دليل <a href="/ar/prompt-bites/best-local-llm-coding-12gb-vram" class="text-primary hover:underline">أفضل LLM للبرمجة بـ 12 GB من VRAM</a>.',
        ],
        image: '/images/best-14b-models-coding-vram-headroom-hero-ar.webp',
        imageCaption: 'ذاكرة Qwen2.5-Coder 14B -- أوزان 9.0 GB مع ذاكرة KV بحسب طول السياق',
      },
      general14b: {
        title: 'أفضل نماذج ⁨14B⁩ للاستخدام العام: ⁨Qwen3 14B⁩ و⁨Phi-4⁩',
        content: [
          '<strong>خارج البرمجة، أهم نموذجين عامين بحجم ⁨14B⁩ على ⁨Ollama⁩ هما ⁨Qwen3 14B⁩ (‏⁨qwen3:14b⁩، تنزيل ⁨9.3 GB⁩، سياق ⁨40K⁩) و⁨Phi-4⁩ (‏⁨phi4:14b⁩، ‏⁨9.1 GB⁩، سياق ⁨16K⁩).</strong> يتسع كلاهما في بطاقة ⁨12 GB⁩ بتكميم ⁨Q4⁩ الافتراضي، وفي فئة ⁨VRAM⁩ نفسها التي تنتمي إليها نماذج البرمجة أعلاه.',
          'في <a href="https://arxiv.org/abs/2505.09388" class="text-primary hover:underline">التقرير التقني لـ Qwen3</a> يسجّل Qwen3-14B نتيجة 29.0 في LiveCodeBench v5 في وضع عدم التفكير مقابل 25.2 لـ Phi-4، وتذكر Qwen نتيجة 63.5 مع تفعيل التفكير. تذكر <a href="https://huggingface.co/Qwen/Qwen3-14B" class="text-primary hover:underline">بطاقة نموذج Qwen3-14B</a> دعم أكثر من 100 لغة ولهجة، بينما تذكر <a href="https://huggingface.co/microsoft/phi-4" class="text-primary hover:underline">بطاقة نموذج Phi-4</a> أن النموذج دُرّب أساسًا على نصوص إنجليزية وأن أداءه في اللغات الأخرى أضعف (قُرئتا في 23 ديسمبر 2026). لم تجرِ PromptQuorum مقارنة مباشرة بالمقاييس بين النماذج العامة.',
        ],
        columns: ['النموذج', 'وسم Ollama', 'حجم التنزيل', 'السياق'],
        rows: [
          { 'النموذج': '⁨Qwen3 14B⁩', 'وسم Ollama': 'qwen3:14b', 'حجم التنزيل': '9.3 GB', 'السياق': '40K' },
          { 'النموذج': '⁨Phi-4⁩', 'وسم Ollama': 'phi4:14b', 'حجم التنزيل': '9.1 GB', 'السياق': '16K' },
        ],
      },
      faq: {
        id: 'faq',
        title: 'إجابات سريعة حول نماذج البرمجة 14B',
        faqs: [
          {
            q: 'ما أفضل نموذج 14B بشكل عام؟',
            a: 'لا يوجد فائز واحد. بين نماذج البرمجة الثلاثة بحجم 14B المقارنة هنا، يملك Qwen2.5-Coder 14B أعلى نتيجة HumanEval؛ وللمحادثة العامة والاستدلال، الخياران الرئيسيان على Ollama هما Qwen3 14B وPhi-4، نحو 9 GB لكل منهما. النماذج الأحدث بحجم 9–12B مذكورة أعلاه.',
          },
          {
            q: 'كم تحتاج نماذج 14B من VRAM؟',
            a: 'تبلغ تنزيلات نماذج 14B على Ollama بين 9.0 و9.3 GB مع التكميم Q4 الافتراضي، يضاف إليها ذاكرة KV المؤقتة. بحسب حساب PromptQuorum لـ Qwen2.5-Coder 14B تبلغ هذه الذاكرة نحو 1.6 GB عند 8K رمز: تكفي بطاقة 12 GB للسياق القصير، أما عند 32K فيبلغ المجموع نحو 15.4 GB، لذا خطّط لـ 16 GB أو أكثر.',
          },
          {
            q: 'هل يمكن تشغيل Qwen2.5-Coder 14B بـ 8 GB من VRAM؟',
            a: 'ليس باستمرار. يحتاج النموذج عند Q4_K_M إلى نحو 10 GB من VRAM مع سياق قصير. يبلغ حجم ملف Q3_K_M ‏7.3 GB في مكتبة Ollama (قُرئ في 23 ديسمبر 2026)، لذا قد يتسع في 8 GB مع سياق قصير جدًا فقط. عادةً ما تتنازل التكميمات الأصغر عن بعض الجودة مقابل الحجم؛ ولم تقس PromptQuorum مقدار ذلك في هذا النموذج. الخيار الأفضل لـ 8 GB من VRAM هو Qwen2.5-Coder 7B أو DeepSeek Coder 7B.',
          },
          {
            q: 'كيف يقارن Qwen2.5-Coder 14B بـ DeepSeek-Coder-V2-Lite في المهام الفعلية؟',
            a: 'ليس لدى PromptQuorum قياس متكافئ على مهام حقيقية. بحسب أرقام HumanEval في تقرير Qwen، يتفوق Qwen2.5-Coder 14B على DeepSeek-Coder-V2-Lite بـ 8.5 نقطة (89.6 مقابل 81.1). HumanEval مقياس لبايثون، لذا يخبرنا القليل عن لغات مثل Rust أو Go.',
          },
          {
            q: 'هل نموذج البرمجة 14B أفضل من نموذج عام بحجم 34B للكود؟',
            a: 'ليس بالضرورة. يمكن للنماذج المضبوطة للبرمجة أن تسدّ جزءًا كبيرًا من الفجوة مع النماذج العامة الأكبر في مهام الكود، لكن ليس لدى PromptQuorum قياس متكافئ هنا. راجع <a href="/ar/prompt-bites/qwen-coder-vs-deepseek-coder" class="text-primary hover:underline">مقارنة Qwen Coder مع DeepSeek Coder</a> لتفاصيل المقاييس.',
          },
          {
            q: 'ما التكميم الذي يجب استخدامه لنموذج برمجة 14B؟',
            a: 'يُعد Q4_K_M الخيار الشائع: يحتفظ بمعظم جودة FP16 بأقل بكثير من نصف الذاكرة، مع اختلاف الفقد بحسب النموذج والمهمة. ويُدرَج Q5_K_M في مكتبة Ollama بحجم 11 GB (صفحة وسوم qwen2.5-coder:14b، قُرئت في 23 ديسمبر 2026)، أي أكبر بنحو 2 GB من Q4_K_M (9.0 GB)، لذا لا تترك بطاقة 12 GB مساحة تُذكر للسياق؛ ولا يكون منطقيًا إلا مع 16 GB أو أكثر.',
          },
          {
            q: 'هل يوجد نموذج Qwen3-Coder 14B؟',
            a: 'لا. تصدر سلسلة Qwen3-Coder من Qwen كنموذج مزيج خبراء بحجم 30B-A3B (إجمالي 30.5B، نشط 3.3B) وكنموذج رائد بحجم 480B-A35B، ولا تضم مكتبة Ollama سوى وسمَي 30B و480B، فلا يوجد Qwen3-Coder كثيف بحجم 14B. أما Qwen2.5-Coder 14B المقارَن أعلاه فهو نموذج البرمجة الكثيف بحجم 14B من Qwen (قُرئ في 23 ديسمبر 2026).',
          },
          {
            q: 'هل يوجد نموذج أحدث من Qwen2.5-Coder 14B لبطاقة 12 GB؟',
            a: 'نعم. يتسع Gemma 4 12B (‏gemma4:12b، تنزيل ‏7.7–8.0 GB) وQwen3.5 9B (‏qwen3.5:9b، تنزيل ‏6.6–7.6 GB) في بطاقة 12 GB بتنزيل أوزان أصغر، وMinistral 3 14B (‏ministral-3:14b، تنزيل ‏9.1 GB) نموذج 14B حديث على Ollama. تنشر الشركات المطورة نتائج LiveCodeBench v6 (‏72.0% لـ Gemma 4 12B و65.6% لـ Qwen3.5 9B) لا HumanEval، لذا لا تستطيع PromptQuorum ترتيبها مقابل Qwen2.5-Coder 14B (قُرئ في 23 ديسمبر 2026).',
          },
        ],
      },
      relatedReading: {
        title: 'أدلة ذات صلة',
        items: [
          '[أفضل نموذج برمجة لبطاقة 12 GB VRAM](/ar/prompt-bites/best-local-llm-coding-12gb-vram) -- Gemma 4 12B وبدائله',
          '[أفضل نماذج MoE للبرمجة المحلية](/ar/prompt-bites/best-moe-models-local-coding) -- نماذج برمجة MoE',
          '[Qwen Coder مقابل DeepSeek Coder](/ar/prompt-bites/qwen-coder-vs-deepseek-coder) -- مقارنة المقاييس',
          '[أفضل نماذج LLM المحلية للبرمجة](/ar/local-llms/best-local-llms-for-coding) -- نظرة عامة',
          '[استحواذ Cursor على Continue.dev: الإغلاق والبدائل](/ar/prompt-bites/cursor-pro-vs-continue-dev) -- مقارنة أدوات البرمجة',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    theme: 'Model Comparisons',
    title: '코딩에 최적인 14B 모델은 무엇입니까?',
    seoTitle: '2026 코딩·범용 14B LLM 모델 비교: 최신 9~12B 포함',
    metaDescription: '비교한 3개 코딩 모델 중 Qwen2.5-Coder 14B의 HumanEval이 최고(89.6%, Qwen 발표), VRAM 약 10 GB. 최신 9~12B 모델도 Ollama 기준 비교.',
    heroImage: '/images/best-14b-models-coding-humaneval-comparison-hero-ko.webp',
    publishDate: '2026-05-18',
    dateModified: '2026-12-23',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-23',
    leadAnswerBlock:
      'Qwen2.5-Coder 14B는 여기서 비교한 14B급 코딩 모델 3종 중 HumanEval 점수가 가장 높고(89.6%, Qwen 발표) 짧은 컨텍스트에서 VRAM 약 10 GB가 필요하지만, 2024년 모델입니다. Gemma 4 12B 같은 최신 모델은 HumanEval 대신 LiveCodeBench v6 결과를 공개합니다(72.0%, Google, 2026년 12월 23일에 읽음).',
    quickAnswerTop: {
      ko: {
        question: '코딩에 최적인 14B 모델은 무엇입니까?',
        answer: 'Qwen2.5-Coder 14B는 여기서 비교한 14B급 코딩 모델 3종 중 HumanEval 점수가 가장 높습니다. Qwen 자체 보고서에서 89.6%이고, DeepSeek-Coder-V2-Lite는 81.1%, StarCoder2 15B는 67.7%입니다. qwen2.5-coder:14b 다운로드는 9.0 GB이므로 짧은 컨텍스트 기준 VRAM 약 10 GB를 확보하십시오. 2024년 모델이며, 최신 9~12B 모델은 LiveCodeBench v6 점수를 공개합니다(2026년 12월 23일에 읽음).',
        bullets: [
          'Qwen2.5-Coder 14B Instruct: HumanEval 89.6%, 다운로드 9.0 GB(ollama run qwen2.5-coder:14b)',
          'DeepSeek-Coder-V2-Lite(16B MoE, 활성 2.4B): HumanEval 81.1%, 다운로드 8.9 GB',
          'StarCoder2 15B Instruct: HumanEval 67.7% — 모두 제조사 발표 수치이며 PromptQuorum 실측이 아닙니다',
          '최신 모델: Gemma 4 12B(LiveCodeBench v6 72.0%, Google)와 Qwen3.5 9B(65.6%, Qwen) — 벤치마크가 달라 직접 비교할 수 없습니다',
        ],
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Qwen2.5-Coder 14B Instruct는 Qwen 자체 보고서에서 HumanEval 89.6%로 비교한 세 모델 중 가장 높으며, 짧은 컨텍스트에서 약 10 GB VRAM(다운로드 9.0 GB)이 필요합니다',
          'DeepSeek-Coder-V2-Lite는 16B 전문가 혼합 모델(활성 파라미터 2.4B)로 8.9 GB 다운로드에 HumanEval 81.1%를 기록합니다',
          'StarCoder2 15B Instruct는 HumanEval 67.7%로 이 벤치마크에서 나머지 두 모델에 뒤처집니다',
          'Qwen2.5-Coder 14B는 2024년 모델입니다. Google은 Gemma 4 12B의 LiveCodeBench v6를 72.0%, Qwen은 Qwen3.5 9B를 65.6%로 발표했으며, 둘 다 다운로드 크기가 더 작습니다(2026년 12월 23일에 읽음)',
          '14B 모델이 12 GB에 들어가는지는 가중치가 아니라 컨텍스트 길이가 좌우합니다. PromptQuorum의 계산으로는 9.0 GB 다운로드에 더해 KV 캐시가 8K 토큰에서 약 1.6 GB, 32K에서 약 6.4 GB 추가됩니다. 모든 벤치마크 수치는 각 제조사 발표값이며 PromptQuorum의 측정이 아닙니다',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Qwen2.5-Coder 14B Instruct는 Qwen 자체 보고서에서 HumanEval 89.6%로 비교한 14B급 코딩 모델 세 개 중 가장 높으며, 짧은 컨텍스트에서 약 10 GB VRAM이 필요합니다.',
          },
          {
            type: 'plain-terms',
            text: '14B 코딩 모델을 로컬에서 실행하려면 HumanEval 점수가 가장 높은 Qwen2.5-Coder 14B 또는 MoE 대안인 DeepSeek-Coder-V2-Lite를 고르십시오. 둘 다 짧은 컨텍스트에서 VRAM 약 10 GB가 필요합니다. Gemma 4 12B와 Qwen3.5 9B 같은 최신 모델은 LiveCodeBench v6 점수를 공개하며 직접 비교할 수 없습니다.',
          },
        ],
      },
      body1: {
        title: 'Qwen2.5-Coder 14B가 HumanEval에서 선두입니다',
        content: [
          '<strong>Qwen2.5-Coder-14B-Instruct는 <a href="https://arxiv.org/abs/2409.12186" class="text-primary hover:underline">Qwen2.5-Coder 기술 보고서</a>에서 HumanEval 89.6%를 기록하여 비교한 세 모델 중 가장 높습니다.</strong> 이는 제조사가 발표한 instruct 결과이며 PromptQuorum 실측도, Q4_K_M 결과도 아닙니다. 양자화된 로컬 빌드는 점수가 다소 다를 수 있습니다.',
          'DeepSeek-Coder-V2-Lite-Instruct는 같은 표에서 81.1%입니다. 총 16B, 활성 2.4B 파라미터의 전문가 혼합 모델이라 밀집 14B 모델은 아니지만, 8.9 GB Ollama 다운로드로 같은 VRAM 등급에 속합니다. HumanEval 8.5점 차이는 Qwen에 유리하며, 이미 사용 중이라면 DeepSeek도 합리적인 대안입니다.',
          'StarCoder2-15B-Instruct-v0.1은 같은 표에서 67.7%입니다. The Stack v2로 학습되었지만 HumanEval에서는 위 두 모델에 뒤처집니다.',
          '같은 표에는 LiveCodeBench 점수(2024년 7월 이후 문제)도 있습니다. Qwen2.5-Coder 14B는 23.4%, DeepSeek-Coder-V2-Lite는 16.3%, StarCoder2 15B는 12.1%이며 순위는 HumanEval과 같습니다.',
        ],
        columns: [
          '모델',
          'HumanEval(instruct)',
          'LiveCodeBench',
          '아키텍처',
        ],
        rows: [
          { '모델': 'Qwen2.5-Coder 14B', 'HumanEval(instruct)': '89.6%', 'LiveCodeBench': '23.4%', '아키텍처': '14.7B 밀집' },
          { '모델': 'DeepSeek-Coder-V2-Lite', 'HumanEval(instruct)': '81.1%', 'LiveCodeBench': '16.3%', '아키텍처': '16B MoE(활성 2.4B)' },
          { '모델': 'StarCoder2 15B', 'HumanEval(instruct)': '67.7%', 'LiveCodeBench': '12.1%', '아키텍처': '15B 밀집' },
        ],
        image: '/images/best-14b-models-coding-humaneval-comparison-hero-ko.webp',
        imageCaption: '코딩을 위한 14B 모델 -- HumanEval(instruct, 제조사 발표)',
      },
      newer: {
        title: '14B 안팎의 최신 모델은 LiveCodeBench v6 점수를 공개합니다',
        content: [
          '<strong>Qwen2.5-Coder 14B는 2024년 모델이며, 같은 VRAM 구간의 최신 모델은 HumanEval 대신 LiveCodeBench v6 점수를 공개합니다.</strong> Google의 <a href="https://huggingface.co/google/gemma-4-12B-it" class="text-primary hover:underline">Gemma 4 12B 모델 카드</a>에는 LiveCodeBench v6 72.0%, <a href="https://huggingface.co/Qwen/Qwen3.5-9B" class="text-primary hover:underline">Qwen3.5-9B 모델 카드</a>에는 65.6%가 적혀 있습니다(모두 2026년 12월 23일에 읽음). 두 모델의 Ollama 다운로드는 Qwen2.5-Coder 14B의 9.0 GB보다 작습니다.',
          '<a href="https://ollama.com/library/ministral-3" class="text-primary hover:underline">Ministral 3 14B</a>(ministral-3:14b, 9.1 GB, 컨텍스트 256K)는 Ollama 라이브러리에 있는 비교적 최신 14B 모델입니다. Mistral의 <a href="https://huggingface.co/mistralai/Ministral-3-14B-Instruct-2512" class="text-primary hover:underline">모델 카드</a>에는 추론 버전의 LiveCodeBench가 64.6%로 적혀 있지만 instruct 버전에는 코딩 벤치마크가 없어 표에는 값을 넣지 않았습니다. Qwen3-Coder에는 14B가 없고, Ollama의 Qwen3.5 라이브러리에는 9B와 27B는 있지만 14B는 없습니다.',
          'LiveCodeBench v6와 HumanEval은 서로 다른 벤치마크이며 각 제조사가 자체 설정으로 실행한 값입니다. PromptQuorum은 이 모델들을 실행하지 않았으므로 수치는 각 제조사의 주장일 뿐 순위가 아닙니다. 모델 카드에 따르면 Qwen3.5 9B는 기본적으로 thinking 모드로 동작하여 답변 전에 출력 토큰이 늘어납니다.',
        ],
        columns: ['모델', 'Ollama 태그', '다운로드', '컨텍스트', 'LiveCodeBench v6'],
        rows: [
          { '모델': 'Gemma 4 12B', 'Ollama 태그': 'gemma4:12b', '다운로드': '7.7~8.0 GB', '컨텍스트': '256K', 'LiveCodeBench v6': '72.0%(Google)' },
          { '모델': 'Qwen3.5 9B', 'Ollama 태그': 'qwen3.5:9b', '다운로드': '6.6~7.6 GB', '컨텍스트': '256K', 'LiveCodeBench v6': '65.6%(Qwen)' },
          { '모델': 'Ministral 3 14B', 'Ollama 태그': 'ministral-3:14b', '다운로드': '9.1 GB', '컨텍스트': '256K', 'LiveCodeBench v6': '없음(instruct)' },
        ],
      },
      body2: {
        title: '14B 모델이 12 GB에 들어가는지는 컨텍스트 길이가 정합니다',
        content: [
          '<strong>qwen2.5-coder:14b의 9.0 GB 다운로드는 가중치뿐이며, 컨텍스트 창을 위한 KV 캐시가 추가로 필요합니다.</strong> 모델의 <a href="https://huggingface.co/Qwen/Qwen2.5-Coder-14B-Instruct/blob/main/config.json" class="text-primary hover:underline">공개 설정</a>(48층, 키-값 헤드 8개, 헤드 크기 128)으로 PromptQuorum이 계산한 기본 f16 캐시 기준 토큰당 용량은 196,608바이트이며, 8K 토큰에서 약 1.6 GB, 32K 토큰에서 약 6.4 GB입니다. 가중치와 캐시의 합은 8K에서 약 10.6 GB, 32K에서 약 15.4 GB(실행 버퍼 제외)이므로 32K는 12 GB 카드에 들어가지 않습니다.',
          'Ollama의 <a href="https://docs.ollama.com/context-length" class="text-primary hover:underline">컨텍스트 길이 문서</a>에 따르면 VRAM 24 GiB 미만의 기본값은 4k 토큰이고, 코딩 도구에는 64,000토큰 이상을 권장합니다. 64,000토큰에서는 f16 캐시만 약 12.6 GB이며, 이 모델의 Ollama 페이지에는 컨텍스트 한도 32K가 적혀 있습니다. <a href="https://docs.ollama.com/faq" class="text-primary hover:underline">Ollama FAQ</a>에 따르면 q8_0 캐시 유형은 f16의 약 절반 메모리를 사용합니다. 그래도 32K 캐시(약 3.2 GB)는 12 GB 카드에서 가중치를 뺀 여유 3.0 GB보다 큽니다.',
          '이 캐시 수치는 공개된 설정으로 PromptQuorum이 계산한 값이며 VRAM 실측값이 아닙니다. PromptQuorum은 이 모델들의 초당 토큰 수도 측정하지 않았으므로 속도 수치는 제시하지 않습니다(2026년 12월 23일에 읽음).',
          '다른 크기와 VRAM 계층의 코딩 모델에 대한 더 넓은 비교는 <a href="/ko/prompt-bites/best-local-llm-coding-12gb-vram" class="text-primary hover:underline">12 GB VRAM 최적 코딩 LLM 가이드</a>를 참조하십시오.',
        ],
        image: '/images/best-14b-models-coding-vram-headroom-hero-ko.webp',
        imageCaption: 'Qwen2.5-Coder 14B 메모리 -- 9.0 GB 가중치와 컨텍스트 길이별 KV 캐시',
      },
      general14b: {
        title: '범용 14B 모델 추천: Qwen3 14B와 Phi-4',
        content: [
          '<strong>코딩 외 용도에서 Ollama의 주요 범용 14B 모델은 Qwen3 14B(qwen3:14b, 다운로드 9.3 GB, 컨텍스트 40K)와 Phi-4(phi4:14b, 9.1 GB, 컨텍스트 16K)입니다.</strong> 두 모델 모두 기본 Q4 양자화에서 12 GB 카드에 들어가며, 위의 코딩 모델과 같은 VRAM 구간입니다.',
          '<a href="https://arxiv.org/abs/2505.09388" class="text-primary hover:underline">Qwen3 기술 보고서</a>에서 Qwen3-14B의 비thinking 모드 LiveCodeBench v5는 29.0, Phi-4는 25.2이며, Qwen은 thinking 활성화 시 63.5를 발표했습니다. <a href="https://huggingface.co/Qwen/Qwen3-14B" class="text-primary hover:underline">Qwen3-14B 모델 카드</a>에는 100개 이상의 언어와 방언 지원이 적혀 있고, <a href="https://huggingface.co/microsoft/phi-4" class="text-primary hover:underline">Phi-4 모델 카드</a>에는 Phi-4가 주로 영어 텍스트로 학습되어 다른 언어에서는 성능이 떨어진다고 적혀 있습니다(모두 2026년 12월 23일에 읽음). PromptQuorum은 범용 모델 간 직접 벤치마크를 실행하지 않았습니다.',
        ],
        columns: ['모델', 'Ollama 태그', '다운로드', '컨텍스트'],
        rows: [
          { '모델': 'Qwen3 14B', 'Ollama 태그': 'qwen3:14b', '다운로드': '9.3 GB', '컨텍스트': '40K' },
          { '모델': 'Phi-4', 'Ollama 태그': 'phi4:14b', '다운로드': '9.1 GB', '컨텍스트': '16K' },
        ],
      },
      faq: {
        id: 'faq',
        title: '14B 코딩 모델에 관한 빠른 답변',
        faqs: [
          {
            q: '전반적으로 가장 좋은 14B 모델은?',
            a: '단일 승자는 없습니다. 여기서 비교한 14B급 코딩 모델 3종 중에서는 Qwen2.5-Coder 14B의 HumanEval 점수가 가장 높고, 일반 대화와 추론에는 Ollama의 Qwen3 14B와 Phi-4가 주요 선택지이며 각각 약 9 GB입니다. 최신 9~12B 모델은 위에서 다뤘습니다.',
          },
          {
            q: '14B 모델에는 VRAM이 얼마나 필요한가요?',
            a: 'Ollama의 14B 다운로드는 기본 Q4 양자화에서 9.0~9.3 GB이며 여기에 KV 캐시가 추가됩니다. Qwen2.5-Coder 14B에 대한 PromptQuorum의 계산으로 캐시는 8K 토큰에서 약 1.6 GB입니다. 12 GB 카드는 짧은 컨텍스트에는 충분하지만 32K에서는 합계가 약 15.4 GB이므로 16 GB 이상을 확보하십시오.',
          },
          {
            q: 'Qwen2.5-Coder 14B를 8 GB VRAM에서 실행할 수 있습니까?',
            a: '안정적으로는 불가능합니다. Q4_K_M에서 모델은 짧은 컨텍스트 기준 VRAM 약 10 GB가 필요합니다. Q3_K_M 파일은 Ollama 라이브러리에서 7.3 GB이므로(2026년 12월 23일에 읽음) 매우 짧은 컨텍스트에서만 8 GB에 들어갈 가능성이 있습니다. 더 작은 양자화는 일반적으로 크기를 위해 품질 일부를 희생하며, 이 모델에서 그 정도는 PromptQuorum이 측정하지 않았습니다. 8 GB VRAM에는 Qwen2.5-Coder 7B 또는 DeepSeek Coder 7B가 더 나은 선택입니다.',
          },
          {
            q: 'Qwen2.5-Coder 14B와 DeepSeek-Coder-V2-Lite는 실제 작업에서 어떻게 다릅니까?',
            a: 'PromptQuorum에는 실제 작업에서의 동일 조건 측정이 없습니다. Qwen 보고서의 HumanEval 수치로는 Qwen2.5-Coder 14B가 DeepSeek-Coder-V2-Lite를 8.5점 앞섭니다(89.6 대 81.1). HumanEval은 Python 벤치마크이므로 Rust나 Go 같은 언어에 대해서는 알려주는 바가 적습니다.',
          },
          {
            q: '코드 작업에서 14B 코딩 모델이 범용 34B 모델보다 낫습니까?',
            a: '반드시 그렇지는 않습니다. 코드에 맞춰 튜닝한 모델은 코드 작업에서 더 큰 범용 모델과의 격차를 상당히 줄일 수 있지만, PromptQuorum에는 여기서의 동일 조건 측정이 없습니다. 벤치마크 세부 내용은 <a href="/ko/prompt-bites/qwen-coder-vs-deepseek-coder" class="text-primary hover:underline">Qwen Coder 대 DeepSeek Coder 비교</a>를 참고하십시오.',
          },
          {
            q: '14B 코딩 모델에는 어떤 양자화를 사용해야 합니까?',
            a: 'Q4_K_M이 일반적인 기본값입니다. FP16 품질 대부분을 절반에 훨씬 못 미치는 메모리로 유지하지만, 손실은 모델과 작업에 따라 다릅니다. Q5_K_M은 Ollama 라이브러리에서 11 GB로 표기되며(qwen2.5-coder:14b 태그 페이지, 2026년 12월 23일에 읽음), Q4_K_M(9.0 GB)보다 약 2 GB 큽니다. 따라서 12 GB 카드에서는 컨텍스트에 쓸 여유가 거의 없고, 16 GB 이상일 때만 의미가 있습니다.',
          },
          {
            q: 'Qwen3-Coder 14B 모델이 존재합니까?',
            a: '아니요. Qwen의 Qwen3-Coder 라인업은 30B-A3B 전문가 혼합 모델(총 30.5B, 활성 3.3B)과 480B-A35B 플래그십 모델로 출시되며 Ollama 라이브러리에도 30B와 480B 태그만 있으므로, 밀집 14B 버전의 Qwen3-Coder는 존재하지 않습니다. 위에서 비교한 Qwen2.5-Coder 14B가 Qwen의 밀집 14B 코딩 모델입니다(2026년 12월 23일에 읽음).',
          },
          {
            q: '12 GB 카드용으로 Qwen2.5-Coder 14B보다 최신인 모델이 있습니까?',
            a: '예. Gemma 4 12B(gemma4:12b, 다운로드 7.7~8.0 GB)와 Qwen3.5 9B(qwen3.5:9b, 다운로드 6.6~7.6 GB)는 12 GB 카드에 들어가며 가중치 다운로드도 더 작습니다. Ministral 3 14B(ministral-3:14b, 다운로드 9.1 GB)는 Ollama에 있는 비교적 최신 14B입니다. 각 제조사가 공개한 것은 HumanEval이 아니라 LiveCodeBench v6 점수(Gemma 4 12B는 72.0%, Qwen3.5 9B는 65.6%)이므로 PromptQuorum은 Qwen2.5-Coder 14B와 순위를 매길 수 없습니다(2026년 12월 23일에 읽음).',
          },
        ],
      },
      relatedReading: {
        title: '관련 읽을거리',
        items: [
          '[12 GB VRAM 최적 코딩 LLM](/ko/prompt-bites/best-local-llm-coding-12gb-vram) -- Gemma 4 12B와 대안',
          '[로컬 코딩용 최적 MoE 모델](/ko/prompt-bites/best-moe-models-local-coding) -- MoE 코딩 모델',
          '[Qwen Coder 대 DeepSeek Coder 비교](/ko/prompt-bites/qwen-coder-vs-deepseek-coder) -- 벤치마크 비교',
          '[코딩을 위한 최적 로컬 LLM](/ko/local-llms/best-local-llms-for-coding) -- 개요',
          '[Continue.dev, Cursor에 인수: 서비스 종료와 대안](/ko/prompt-bites/cursor-pro-vs-continue-dev) -- 코딩 도구 비교',
        ],
      },
    },
  },
}
