// Auto-generated from src/lib/local-llms/content.ts
// Slug: small-local-llm-models
// Generated: 2026-05-03T11:33:08.370Z

import type { Language } from "@/lib/blog/blogContent";

import type { LLMArticle } from "@/lib/local-llms/types";

export const article: Partial<Record<Language, LLMArticle>> = {
    en: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      theme: 'Best Models',
      title: 'Best Small Local LLMs 2026: Top 4B Models and the Smallest to Run Locally',
      last_full_refresh: '2026-12-12',
      dateModified: '2026-12-12',
      next_refresh_due: '2027-06-12',
      current_models_mentioned: ['Qwen3.5 4B', 'Gemma 4 E4B', 'Phi-4 Mini 3.8B', 'Qwen3.5 2B', 'Gemma 4 E2B', 'Qwen3.5 0.8B'],
      seoTitle: 'Best Small LLM 2026: Top 4B Models & Smallest to Run Locally',
      intro: 'The best small local LLM in 2026 is Qwen3.5 4B for machines with 8 GB of RAM or more, followed by Gemma 4 E4B (multimodal, Google) and Microsoft Phi-4 Mini 3.8B (lightest at 2.5 GB). For 4 GB machines, Qwen3.5 2B is the best fit, and Qwen3.5 0.8B (about 1.2 GB) is the smallest model worth running locally. Scores are vendor-reported and use different evaluation setups, so treat comparisons as directional; this page replaces the older Qwen2.5 3B and Llama 3.2 picks, which newer 2B-4B models have overtaken.',
      metaDescription: 'Best small local LLMs 2026: Qwen3.5 4B, Gemma 4 E4B and Phi-4 Mini ranked, plus the smallest models (0.8B-2B) you can run on 4-8 GB of RAM.',
      heroImage: '/images/small-local-llm-models-performance-tier-hero-en.webp',
      publishDate: '2026-04-04',
      leadAnswerBlock: '**The best small local LLM in 2026 is Qwen3.5 4B for 8 GB machines; Qwen3.5 2B fits 4 GB machines, and Qwen3.5 0.8B is the smallest model worth running.**',
      audience: 'Beginners running their first local LLM on consumer hardware',
      readTime: '8 min read',
      educationalLevel: 'Beginner',
      primaryTerm: 'small local LLM',
      toc: [
        { label: 'Key Takeaways', anchor: '#key-takeaways' },
        { label: 'What Is a "Small" Local LLM?', anchor: '#what-is-small-llm' },
        { label: 'Which Model Should You Use?', anchor: '#model-selection-guide' },
        { label: '#1 Qwen3.5 4B -- Best Small LLM Overall', anchor: '#qwen3-5-4b' },
        { label: '#2 Gemma 4 E4B -- Best Multimodal 4B', anchor: '#gemma-4-e4b' },
        { label: '#3 Phi-4 Mini 3.8B -- Lightest 4B-Class', anchor: '#phi-4-mini' },
        { label: '#4 Qwen3.5 2B -- Best for 4 GB Machines', anchor: '#qwen3-5-2b' },
        { label: '#5 Gemma 4 E2B -- Edge Option', anchor: '#gemma-4-e2b' },
        { label: '#6 Qwen3.5 0.8B -- Smallest Usable', anchor: '#qwen3-5-0-8b' },
        { label: 'Full Comparison Table', anchor: '#comparison-table' },
        { label: 'Quantization Guide', anchor: '#quantization-guide' },
        { label: 'Regional Context', anchor: '#regional-context' },
        { label: 'Common Mistakes', anchor: '#common-mistakes' },
        { label: 'Related Reading', anchor: '#related-reading' },
        { label: 'FAQ', anchor: '#faq' },
        { label: 'Sources', anchor: '#sources' },
      ],
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'Best Small Local LLMs 2026: Top 4B Models and the Smallest to Run Locally',
        description: 'The best small local LLM in 2026 is Qwen3.5 4B for 8 GB machines; Qwen3.5 2B fits 4 GB machines, and Qwen3.5 0.8B is the smallest model worth running.',
        datePublished: '2026-04-04',
        dateModified: '2026-12-12',
        url: 'https://www.promptquorum.com/local-llms/small-local-llm-models',
        author: {
          '@type': 'Person',
          name: 'Hans Kuepper',
          sameAs: 'https://www.linkedin.com/in/hanskuepper/',
        },
        publisher: {
          '@type': 'Organization',
          name: 'PromptQuorum',
          url: 'https://www.promptquorum.com',
        },
        proficiencyLevel: 'Beginner',
        about: [
          { '@type': 'Thing', name: 'Small local LLM' },
          { '@type': 'Thing', name: 'Qwen3.5 4B' },
          { '@type': 'Thing', name: 'Gemma 4 E4B' },
          { '@type': 'Thing', name: 'Phi-4 Mini' },
          { '@type': 'Thing', name: 'Low RAM inference' },
        ],
      },
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'Best Small Local LLM Models 2026',
        numberOfItems: 6,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Qwen3.5 4B',
            description: 'MMLU-Pro 79.1, GPQA Diamond 76.2 (vendor-reported). 3.3-4.0 GB on Ollama. 256K context. Apache 2.0. Best overall small LLM. ollama run qwen3.5:4b',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Gemma 4 E4B',
            description: 'MMLU Pro 69.4%, LiveCodeBench v6 52.0%, GPQA Diamond 58.6%. 6.6-9.5 GB on Ollama. 128K context. Apache 2.0. ollama pull gemma4:e4b',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Phi-4 Mini 3.8B',
            description: 'MMLU 67.3%, MMLU-Pro 52.8%. 2.5 GB on Ollama. 128K context. MIT. Lightest 4B-class model. ollama run phi4-mini',
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: 'Qwen3.5 2B',
            description: 'MMLU-Pro 55.3 (non-thinking) / 66.5 (thinking). 2.7-3.1 GB on Ollama. 256K context. Best for 4 GB machines. ollama run qwen3.5:2b',
          },
          {
            '@type': 'ListItem',
            position: 5,
            name: 'Gemma 4 E2B',
            description: 'MMLU Pro 60.0%, LiveCodeBench v6 44.0%, GPQA Diamond 43.4%. 4.6-7.5 GB on Ollama. 128K context. ollama pull gemma4:e2b',
          },
          {
            '@type': 'ListItem',
            position: 6,
            name: 'Qwen3.5 0.8B',
            description: 'MMLU-Pro 29.7 (non-thinking). 1.2-1.3 GB on Ollama. 256K context. Smallest model worth running. ollama run qwen3.5:0.8b',
          },
        ],
      },
      faqSchema: {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What is the best small LLM to run locally?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'For most people with 8 GB of RAM or more, the best small local LLM in 2026 is Qwen3.5 4B (Apache 2.0, `ollama run qwen3.5:4b`): on Qwen\'s own model card it reports MMLU-Pro 79.1 and GPQA Diamond 76.2, ahead of Gemma 4 E4B (69.4 / 58.6) and Phi-4 Mini (52.8 / 25.2). On a 4 GB machine, step down to Qwen3.5 2B. These are vendor-reported figures with different evaluation setups, so treat the gaps as directional rather than exact.',
            },
          },
          {
            '@type': 'Question',
            name: 'What is the best 4B model?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Qwen3.5 4B is the strongest 4B-class model in this comparison on vendor-reported reasoning benchmarks, and it also has a 256K context window and a download of about 3.3-4.0 GB on Ollama. Gemma 4 E4B (4.5B effective parameters, about 8B including embeddings) is the closest rival and the better pick if you want Google\'s ecosystem, but its Ollama download is 6.6-9.5 GB. Phi-4 Mini 3.8B is the lightest at 2.5 GB and MIT-licensed, but trails both on reasoning benchmarks.',
            },
          },
          {
            '@type': 'Question',
            name: 'What is the smallest LLM you can run locally?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Among models worth running, Qwen3.5 0.8B is the smallest in this comparison -- a 1.2-1.3 GB download on Ollama with a 256K context window. It is fine for classification, keyword extraction, and short rewrites, but its vendor-reported MMLU-Pro of 29.7 (non-thinking) shows it will fail on anything multi-step. Even smaller models exist, but below roughly 1B parameters the text stops holding together across a few sentences, so they work better as autocomplete than as an assistant.',
            },
          },
          {
            '@type': 'Question',
            name: 'What is the smallest local LLM that produces useful output?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Around 2B parameters is where output becomes dependable for summarization, simple Q&A, and rewriting. Qwen3.5 2B (2.7-3.1 GB download) is the smallest model here we would use for real work; Qwen3.5 0.8B is the floor for hardware, not for quality. If you can spare 4 GB or more, a 4B model is a large step up in coherence for little extra memory.',
            },
          },
          {
            '@type': 'Question',
            name: 'Can a small model run on a phone?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Qwen describes the 0.8B and 2B Qwen3.5 models as built for edge devices, and Google positions Gemma 4 E2B and E4B for phones and laptops. Ollama and LM Studio do not run on iOS or Android, so mobile needs a separate app or framework, and real-world speed depends heavily on the phone\'s chip and the runtime. Check the app\'s own model list before downloading.',
            },
          },
          {
            '@type': 'Question',
            name: 'Are small models good for summarization?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes -- summarization is one of their strongest use cases. All six models here have a context window of 128K tokens or more, so document length is rarely the limit; the limit is how well the model follows instructions across a long input. Qwen3.5 4B and Gemma 4 E4B are the most reliable; with 0.8B models, keep inputs short and outputs simple.',
            },
          },
          {
            '@type': 'Question',
            name: 'How much faster is a 2B model than a 7B model on the same hardware?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'By arithmetic, a 2B model at Q4_K_M has about 1.2 GB of weights against about 4.3 GB for a 7B, so where memory bandwidth is the limit it can be up to roughly 3.5 times faster (estimate, not measured). On CPU it is meaningfully faster, though the multiple depends heavily on hardware and quantization -- Google\'s own figures for Gemma 4 E2B show ~7.6 tok/sec decode on a Raspberry Pi 5, while independent x86 CPU reports range 8-48 tok/sec depending on quantization level. On a GPU, the speed advantage narrows because GPU throughput is less constrained by model size. Check current benchmarks for your specific hardware rather than assuming a fixed multiplier.',
            },
          },
          {
            '@type': 'Question',
            name: 'Do small models support function calling?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Some do. Qwen\'s model card for Qwen3.5 says the family excels at tool calling, and Gemma 4 E4B reports a 42.2% Tau2 agentic score on Google\'s card (E2B: 24.5%), so E4B is the safer choice of the two for tool use. Check each model\'s documentation before building a pipeline that depends on structured output, since support varies by version and runtime.',
            },
          },
          {
            '@type': 'Question',
            name: 'Which small model is best for languages other than English?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Qwen3.5 4B and Gemma 4 E4B are effectively tied on the multilingual MMMLU benchmark (76.1 vs 76.6 on their model cards), and both are a clear step above the 2B-class models. For Chinese, Japanese, Korean, or Arabic on a 4 GB machine, Qwen3.5 2B is the practical choice. See [Qwen vs Llama vs Mistral multilingual comparison](/local-llms/qwen-vs-llama-vs-mistral) for a broader language comparison.',
            },
          },
          {
            '@type': 'Question',
            name: 'Should I use thinking mode on a small model?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Usually not for simple tasks. Qwen3.5 models think by default, which spends many extra tokens before answering and feels slow on CPU. For chat, rewriting, and extraction, turn thinking off (in Ollama: `ollama run qwen3.5:4b --think=false`); switch it on only for math, logic, or multi-step problems where accuracy matters more than speed.',
            },
          },
          {
            '@type': 'Question',
            name: 'Is Llama 3.2 still worth using?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'It is no longer ranked here. Llama 3.2 1B and 3B (2024) are older than every model on this page, and the newer 2B-4B models above are more capable at similar size. Llama 3.2 remains useful if a tool or fine-tune you depend on is built around it.',
            },
          },
          {
            '@type': 'Question',
            name: 'How much RAM does a 4B model need?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Plan on about 4-5 GB free for a 4B model at 4-bit quantization -- Ollama lists Qwen3.5 4B at 3.3-4.0 GB and Phi-4 Mini at 2.5 GB -- plus room for the context window and your operating system. An 8 GB machine is comfortable; 4 GB is not. Gemma 4 E4B is the exception: its listed download is 6.6-9.5 GB, so it needs a 12-16 GB machine for comfortable use.',
            },
          },
          {
            '@type': 'Question',
            name: 'Can I run two small models simultaneously?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes, if total RAM permits. Two 2B-class models at Q4_K_M use roughly 6 GB combined -- feasible on an 8 GB machine with a lean OS. Ollama can keep multiple models loaded depending on your settings and available memory, or you can run two Ollama instances on different ports (OLLAMA_HOST=:11434 and OLLAMA_HOST=:11435). This is useful for A/B testing outputs.',
            },
          },
          {
            '@type': 'Question',
            name: 'Do small models work for RAG (retrieval-augmented generation)?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes for simple RAG. Qwen3.5 4B and Phi-4 Mini can answer questions over retrieved document chunks reliably. For RAG over large knowledge bases requiring multi-hop reasoning, 7B+ models perform more consistently. GPT4All\'s LocalDocs feature runs a small model for document Q&A and works well for personal document collections.',
            },
          },
          {
            '@type': 'Question',
            name: 'What is the best small LLM for coding?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'For 6 GB RAM, the pick on this page for English reasoning and coding help is Phi-4 Mini 3.8B (`ollama run phi4-mini`). Models around 4B handle basic coding and code explanations; large-scale or nuanced code generation is noticeably weaker than with 7-9B models. For bigger tasks see [Best Local LLMs for Coding](/local-llms/best-local-llms-for-coding).',
            },
          },
          {
            '@type': 'Question',
            name: 'Is there a Qwen4 small model for 8 GB machines yet?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Not as of this update. The official [Qwen4 repository](https://github.com/QwenLM/Qwen4) lists Qwen4-35B-A3B (added 4 December 2026) as the only open Qwen4 model, and it is far too large for an 8 GB machine. Until Qwen publishes smaller Qwen4 weights, the picks on this page stay the practical choice. PromptQuorum has not tested Qwen4.',
            },
          },
          {
            '@type': 'Question',
            name: 'Is Qwen4-35B-A3B a small model because it only activates 3B parameters?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'No. A mixture-of-experts model computes with about 3B active parameters per token, but all 35B parameters must still be held in memory. By arithmetic, 35 billion weights at roughly 4.9 bits each come to about 21 GB before context cache, so it targets 24 GB-class machines rather than 8 GB ones. See [LLM quantization explained](/local-llms/llm-quantization-explained) for the formula.',
            },
          },
          {
            '@type': 'Question',
            name: 'How can I estimate whether a small model fits my RAM before downloading?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Multiply the parameter count by the bits per weight and divide by 8. A 4B model at about 4.9 bits per weight (Q4_K_M) needs roughly 2.4 GB for weights alone. Add the context cache and runtime overhead, and expect the real download in the Ollama library to be larger, because some files also include embeddings or vision parts. Details are in [LLM quantization explained](/local-llms/llm-quantization-explained).',
            },
          },
        ],
      },
      sections: {
        tldr: {
          id: 'key-takeaways',
          isTldr: true,
          snippetBlocks: [
            {
              type: 'one-sentence',
              text: 'The best small local LLM in 2026 is Qwen3.5 4B for machines with 8 GB of RAM, Gemma 4 E4B if you want Google\'s multimodal 4B-class model, Phi-4 Mini 3.8B for the lightest footprint (2.5 GB), and Qwen3.5 2B or 0.8B when RAM is the binding limit.',
            },
            {
              type: 'plain-terms',
              text: 'If your computer has 4-8 GB of RAM, you can still run a capable AI model locally -- you just need to pick a small one. Models around 4 billion parameters now handle summarizing, Q&A, rewriting, and basic coding well. Models under 2 billion are the smallest you can run usefully, but they only manage simple, short tasks.',
            },
          ],
          items: [
            '**Best small LLM overall (4B class):** Qwen3.5 4B -- MMLU-Pro 79.1, GPQA Diamond 76.2, 256K context, 3.3-4.0 GB on Ollama, Apache 2.0.',
            '**Best 4B alternative:** Gemma 4 E4B -- MMLU-Pro 69.4, multimodal, 128K context; heavier on disk and RAM (6.6-9.5 GB on Ollama).',
            '**Lightest 4B-class model:** Phi-4 Mini 3.8B -- 2.5 GB, 128K context, MIT license, MMLU 67.3.',
            '**Best for 4 GB machines:** Qwen3.5 2B -- 2.7-3.1 GB, 256K context, runs where 4B models will not.',
            '**Smallest model worth running:** Qwen3.5 0.8B -- 1.2-1.3 GB, for classification and short rewrites only.',
          ],
        },
        whatIsSmall: {
          id: 'what-is-small-llm',
          title: 'What Is a "Small" Local LLM and When Should You Use One?',
          content: [
            '**A small local LLM is typically a model of about 4 billion parameters or fewer.** At 4-bit quantization these models download at roughly 1-4 GB (Gemma 4\'s effective-parameter design is the exception, see below) -- well within the limits of entry-level laptops with 4-8 GB of total memory.',
            'Small models are appropriate for summarization, simple Q&A, code snippet explanation, short translations, rewriting, and classification. They are not suited to long multi-step reasoning chains, large-scale code generation, or long-form coherent writing.',
            'The quality gap between a 4B and a 7-9B model is still real. If your machine has 8 GB or more and headroom, a 7-9B model such as Qwen3.5 9B (6.6-7.6 GB on Ollama) is usually the better choice. See [Best Beginner Local LLM Models](/local-llms/best-beginner-local-llm-models) for 7B recommendations.',
          ],
        },
        modelSelectionGuide: {
          id: 'model-selection-guide',
          title: 'Which Small Model Should You Use? Quick Decision Guide',
          items: [
            '**8 GB RAM or more, want the best quality:** Qwen3.5 4B (`ollama run qwen3.5:4b`).',
            '**Want images and text in one model, and have 12 GB+:** Gemma 4 E4B (`ollama pull gemma4:e4b`).',
            '**6 GB RAM, English reasoning or coding help:** Phi-4 Mini 3.8B (`ollama run phi4-mini`).',
            '**4 GB RAM, or non-English text:** Qwen3.5 2B (`ollama run qwen3.5:2b`).',
            '**Under 3 GB RAM free, or a Raspberry Pi-class device:** Qwen3.5 0.8B (`ollama run qwen3.5:0.8b`), accepting its limits.',
          ],
        },
        qwen35_4b: {
          id: 'qwen3-5-4b',
          title: 'Qwen3.5 4B -- Best Small LLM Overall (Best 4B Model)',
          content: [
            '**Qwen3.5 4B is the strongest 4B-class model in this comparison, with MMLU-Pro 79.1, GPQA Diamond 76.2, and LiveCodeBench v6 55.8 on Qwen\'s own model card.** It was released as part of the Qwen3.5 Small series in early 2026 under Apache 2.0, accepts text and images, supports tool calling, and has a native context window of 262,144 tokens.',
            'Two things to know. First, Qwen3.5 models think by default, which improves reasoning but is slow on CPU -- disable thinking for simple tasks. Second, the model card does not state which mode the headline benchmarks use, and Qwen\'s evaluation setup differs from Google\'s and Microsoft\'s, so compare the numbers directionally rather than point-for-point.',
          ],
          rows: [
            { Spec: 'MMLU-Pro', Value: '79.1 (vendor-reported)' },
            { Spec: 'GPQA Diamond', Value: '76.2 (vendor-reported)' },
            { Spec: 'LiveCodeBench v6', Value: '55.8 (vendor-reported)' },
            { Spec: 'Download (Ollama)', Value: '3.3-4.0 GB' },
            { Spec: 'Context', Value: '256K tokens' },
            { Spec: 'License', Value: 'Apache 2.0' },
            { Spec: 'Ollama command', Value: 'ollama run qwen3.5:4b' },
          ],
          columns: ['Spec', 'Value'],
        },
        gemma4_e4b: {
          id: 'gemma-4-e4b',
          title: 'Gemma 4 E4B -- Best Multimodal 4B-Class Model',
          content: [
            '**Google Gemma 4 E4B scores 69.4% on MMLU-Pro, 52.0% on LiveCodeBench v6, and 58.6% on GPQA Diamond, per Google\'s model card.** "E4B" means 4.5B effective parameters; including the per-layer embeddings the model is about 8B parameters, which is why the Ollama download is 6.6-9.5 GB despite the "4B" label. It accepts text and images, has a 128K context window, and is released under Apache 2.0.',
            'Choose E4B over Qwen3.5 4B if you want Google\'s ecosystem, strong multilingual results (MMMLU 76.6%), or a Tau2 agentic score of 42.2%. Choose Qwen3.5 4B if you want the same class of quality in roughly half the disk and memory.',
          ],
          rows: [
            { Spec: 'MMLU Pro', Value: '69.4%' },
            { Spec: 'LiveCodeBench v6', Value: '52.0%' },
            { Spec: 'GPQA Diamond', Value: '58.6%' },
            { Spec: 'Download (Ollama)', Value: '6.6-9.5 GB' },
            { Spec: 'Context', Value: '128K tokens' },
            { Spec: 'License', Value: 'Apache 2.0' },
            { Spec: 'Ollama command', Value: 'ollama pull gemma4:e4b' },
          ],
          columns: ['Spec', 'Value'],
        },
        phi4mini: {
          id: 'phi-4-mini',
          title: 'Phi-4 Mini 3.8B -- Lightest 4B-Class Model (2.5 GB)',
          content: [
            '**Microsoft Phi-4 Mini scores 67.3% on MMLU and 52.8% on MMLU-Pro per its model card, in a 2.5 GB download -- the smallest footprint of any 4B-class model here.** It is MIT-licensed, has a 128K context window, and was trained on curated synthetic data focused on reasoning.',
            'It trails Qwen3.5 4B and Gemma 4 E4B on reasoning benchmarks (GPQA 25.2 vs 76.2 and 58.6), so choose it when memory is the constraint -- 6 GB machines -- or when you want the permissive MIT license.',
          ],
          rows: [
            { Spec: 'MMLU (5-shot)', Value: '67.3%' },
            { Spec: 'MMLU-Pro', Value: '52.8%' },
            { Spec: 'GPQA Diamond', Value: '25.2%' },
            { Spec: 'Download (Ollama)', Value: '2.5 GB' },
            { Spec: 'Context', Value: '128K tokens' },
            { Spec: 'License', Value: 'MIT' },
            { Spec: 'Ollama command', Value: 'ollama run phi4-mini' },
          ],
          columns: ['Spec', 'Value'],
        },
        qwen35_2b: {
          id: 'qwen3-5-2b',
          title: 'Qwen3.5 2B -- Best for 4 GB Machines',
          content: [
            '**Qwen3.5 2B is the best choice when a 4B model will not fit.** Qwen\'s model card reports MMLU-Pro 55.3 in non-thinking mode and 66.5 in thinking mode, and GPQA 51.6 in thinking mode. It downloads at 2.7-3.1 GB on Ollama, accepts images, has a 256K context window, and is Apache 2.0.',
            'Compared with the 0.8B model it is far more dependable on instruction-following (IFEval 61.2 vs 52.1 non-thinking), and it is the smallest model here we would use for real summarization and Q&A work.',
          ],
          rows: [
            { Spec: 'MMLU-Pro', Value: '55.3% non-thinking / 66.5% thinking' },
            { Spec: 'GPQA', Value: '51.6% (thinking)' },
            { Spec: 'Download (Ollama)', Value: '2.7-3.1 GB' },
            { Spec: 'Context', Value: '256K tokens' },
            { Spec: 'License', Value: 'Apache 2.0' },
            { Spec: 'Ollama command', Value: 'ollama run qwen3.5:2b' },
          ],
          columns: ['Spec', 'Value'],
        },
        gemma4_e2b: {
          id: 'gemma-4-e2b',
          title: 'Gemma 4 E2B -- Edge and Multimodal Option',
          content: [
            '**Google Gemma 4 E2B scores 60.0% on MMLU Pro, 44.0% on LiveCodeBench v6, and 43.4% on GPQA Diamond, per Google\'s model card.** Effective parameters are 2.3B (5.1B including per-layer embeddings). The effective-parameter figure does not mean a 2 GB file: Ollama lists the download at 4.6-7.5 GB, so it needs more memory than Qwen3.5 2B for similar-class results.',
            'It has a 128K context window, accepts images, and is Apache 2.0. CPU throughput varies by hardware and quantization (Google reports ~7.6 tok/sec decode on a Raspberry Pi 5; independent x86 reports range 8-48 tok/sec). Choose it for edge devices where you want Google\'s tooling; otherwise Qwen3.5 2B is lighter.',
          ],
          rows: [
            { Spec: 'MMLU Pro', Value: '60.0%' },
            { Spec: 'LiveCodeBench v6', Value: '44.0%' },
            { Spec: 'GPQA Diamond', Value: '43.4%' },
            { Spec: 'Download (Ollama)', Value: '4.6-7.5 GB' },
            { Spec: 'Context', Value: '128K tokens' },
            { Spec: 'License', Value: 'Apache 2.0' },
            { Spec: 'Ollama command', Value: 'ollama pull gemma4:e2b' },
          ],
          columns: ['Spec', 'Value'],
        },
        qwen35_08b: {
          id: 'qwen3-5-0-8b',
          title: 'Qwen3.5 0.8B -- Smallest Model Worth Running',
          content: 'Qwen3.5 0.8B is the smallest model in this comparison: a 1.2-1.3 GB download on Ollama with a 256K context window and Apache 2.0 license. Its vendor-reported MMLU-Pro is 29.7 (non-thinking) and 42.3 (thinking), and GPQA 11.9 -- enough for classification, keyword extraction, and short rewrites, not for multi-step reasoning or long answers. Use it only when RAM is genuinely the binding constraint (under 3 GB available), on single-board computers, or as a fast pre-filter in a pipeline.',
          rows: [
            { Spec: 'MMLU-Pro', Value: '29.7% non-thinking / 42.3% thinking' },
            { Spec: 'GPQA', Value: '11.9% (thinking)' },
            { Spec: 'Download (Ollama)', Value: '1.2-1.3 GB' },
            { Spec: 'Context', Value: '256K tokens' },
            { Spec: 'Ollama command', Value: 'ollama run qwen3.5:0.8b' },
          ],
          columns: ['Spec', 'Value'],
        },
        comparisonTable: {
          id: 'comparison-table',
          title: 'Full Comparison: Best Small Local LLMs (0.8B-4B Class)',
          rows: [
            {
              Model: 'Qwen3.5 4B',
              'MMLU-Pro': '79.1',
              'GPQA Diamond': '76.2',
              'Download (Ollama)': '3.3-4.0 GB',
              Context: '256K',
              'Best For': 'Best overall 4B',
            },
            {
              Model: 'Gemma 4 E4B',
              'MMLU-Pro': '69.4',
              'GPQA Diamond': '58.6',
              'Download (Ollama)': '6.6-9.5 GB',
              Context: '128K',
              'Best For': 'Multimodal, Google ecosystem',
            },
            {
              Model: 'Phi-4 Mini 3.8B',
              'MMLU-Pro': '52.8',
              'GPQA Diamond': '25.2',
              'Download (Ollama)': '2.5 GB',
              Context: '128K',
              'Best For': 'Lightest 4B-class, MIT',
            },
            {
              Model: 'Qwen3.5 2B',
              'MMLU-Pro': '55.3 / 66.5',
              'GPQA Diamond': '51.6',
              'Download (Ollama)': '2.7-3.1 GB',
              Context: '256K',
              'Best For': '4 GB machines',
            },
            {
              Model: 'Gemma 4 E2B',
              'MMLU-Pro': '60.0',
              'GPQA Diamond': '43.4',
              'Download (Ollama)': '4.6-7.5 GB',
              Context: '128K',
              'Best For': 'Edge devices',
            },
            {
              Model: 'Qwen3.5 0.8B',
              'MMLU-Pro': '29.7 / 42.3',
              'GPQA Diamond': '11.9',
              'Download (Ollama)': '1.2-1.3 GB',
              Context: '256K',
              'Best For': 'Smallest usable',
            },
          ],
          columns: ['Model', 'MMLU-Pro', 'GPQA Diamond', 'Download (Ollama)', 'Context', 'Best For'],
          note: 'Scores are vendor-reported on each model\'s own card or Ollama page and use different evaluation setups; "a / b" means non-thinking / thinking mode. Treat them as directional. Download sizes are Ollama\'s listed ranges and include the vision encoder where the model has one.',
        },
        regionalContext: {
          id: 'regional-context',
          title: 'Small Local LLMs by Region',
          content: [
            '**EU / GDPR:** For EU professionals running AI on constrained hardware -- field work, air-gapped environments, older enterprise laptops -- small local models can run inference entirely on-device, with no cloud API calls, as long as your runtime and apps have telemetry and sync switched off. Running Qwen3.5 4B or Phi-4 Mini on a standard corporate laptop keeps all processed text on-device, which supports GDPR Article 5 data-minimization goals; whether a given deployment is compliant still depends on your whole setup. Licenses are permissive: Phi-4 Mini is MIT, Gemma 4 and Qwen3.5 are Apache 2.0. EU-origin options at this size are limited; check Mistral\'s current lineup if EU provenance is a requirement.',
            '**Japan (METI):** For Japanese-language tasks at the small tier, Qwen3.5 and Gemma 4 E4B both post MMMLU scores around 76 on their model cards. On a constrained machine, try `ollama run qwen3.5:2b` or `ollama run qwen3.5:4b` for Japanese summarization or translation. The speed advantage of small models matters for enterprise use on standard-issue office hardware, though real speed depends on your CPU and quantization.',
            '**China:** Qwen3.5 (Alibaba, Apache 2.0) is the natural choice for Chinese-language small model deployment. For IoT and edge deployments under China\'s Data Security Law (数据安全法), `ollama run qwen3.5:2b` runs on a Linux device with about 4 GB of RAM and processes text on-device with no external API calls; confirm your own compliance obligations separately.',
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: 'What Are the Common Mistakes When Running Small Local LLMs?',
          items: [
            '**Leaving thinking mode on for simple tasks:** Qwen3.5 models think by default, spending many extra tokens before answering. For chat and extraction on CPU, disable it (`--think=false` in Ollama) and keep it for math and logic.',
            '**Using Q8_0 quantization instead of Q4_K_M:** Q8_0 requires roughly 1.7 times the RAM of Q4_K_M for minimal quality improvement at small scale. On a 4 GB machine, Q8_0 can trigger swap and make inference several times slower. Use Q4_K_M as the default for small models.',
            '**Running a base model instead of the instruct variant:** Base models are pre-fine-tuning checkpoints that predict the next token and do not follow instructions. Ask one "What is 2+2?" and it may continue the sentence as a quiz instead of answering "4". Use the default tags shown on this page, which are instruction-tuned.',
            '**Judging Gemma 4 by its "E2B/E4B" name:** The effective-parameter label understates the download. Gemma 4 E4B is 6.6-9.5 GB on Ollama; check the listed size before pulling it onto an 8 GB machine.',
            '**Expecting 7B-and-up quality from a small model:** Small models handle short, well-defined tasks. Long reasoning chains, long-form writing, and nuanced code generation are noticeably weaker than 7-9B models. If output quality is insufficient, move up to Qwen3.5 9B (6.6-7.6 GB on Ollama).',
          ],
        },
        quantizationGuide: {
          id: 'quantization-guide',
          title: 'Understanding Quantization: RAM vs Quality Trade-off',
          content: 'At about 4.9 bits per weight (Q4_K_M), a 3B model needs about 1.8 GB for its weights; Q8_0 (about 8.5 bits) needs about 3.2 GB and Q3_K_M (about 3.9 bits) about 1.5 GB. These are estimates from the formula, not measurements; context cache and runtime come on top. Q4_K_M is the recommended default.',
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Related Reading',
          items: [
            '[Edge AI Silicon for Local LLMs 2026](/power-local-llm/edge-ai-hardware-for-local-llms) -- What actually fits in a shipping product: power budget, thermal design, joules per token, not desktop tokens/sec.',
            '[Best Beginner Local LLM Models](/local-llms/best-beginner-local-llm-models) -- 7B model recommendations when 8 GB RAM is available and quality needs to step up from 4B',
            '[Run Your First Local LLM](/local-llms/run-first-local-llm) -- step-by-step guide to pulling and running any model from this page with Ollama in under 10 minutes',
            '[Local LLM on a Laptop](/local-llms/local-llm-on-laptop) -- thermal and battery management for sustained inference on constrained hardware',
            '[LLM Quantization Explained](/local-llms/llm-quantization-explained) -- why Q4_K_M is the default and when to consider Q3_K_M for extreme RAM constraints',
            '[Best Local LLMs for Coding](/local-llms/best-local-llms-for-coding) -- coding-specific models at 7B+ scale when a 4B model is not enough for complex tasks',
            '[Troubleshooting Local LLM Setup](/local-llms/troubleshooting-local-llm-setup) -- fix OOM errors, slow inference, and model loading failures common on low-RAM machines',
            '[Best 7B Models for Consumer Hardware](/local-llms/best-7b-models-consumer-hardware) -- best 7B models for consumer hardware',
          ],
        },
        faqSection: {
          id: 'faq',
          title: 'Common Questions About Small Local LLM Models',
          faqs: [
            {
              q: 'What is the best small LLM to run locally?',
              a: 'For most people with 8 GB of RAM or more, the best small local LLM in 2026 is Qwen3.5 4B (Apache 2.0, `ollama run qwen3.5:4b`): on Qwen\'s own model card it reports MMLU-Pro 79.1 and GPQA Diamond 76.2, ahead of Gemma 4 E4B (69.4 / 58.6) and Phi-4 Mini (52.8 / 25.2). On a 4 GB machine, step down to Qwen3.5 2B. These are vendor-reported figures with different evaluation setups, so treat the gaps as directional rather than exact.',
            },
            {
              q: 'What is the best 4B model?',
              a: 'Qwen3.5 4B is the strongest 4B-class model in this comparison on vendor-reported reasoning benchmarks, and it also has a 256K context window and a download of about 3.3-4.0 GB on Ollama. Gemma 4 E4B (4.5B effective parameters, about 8B including embeddings) is the closest rival and the better pick if you want Google\'s ecosystem, but its Ollama download is 6.6-9.5 GB. Phi-4 Mini 3.8B is the lightest at 2.5 GB and MIT-licensed, but trails both on reasoning benchmarks.',
            },
            {
              q: 'What is the smallest LLM you can run locally?',
              a: 'Among models worth running, Qwen3.5 0.8B is the smallest in this comparison -- a 1.2-1.3 GB download on Ollama with a 256K context window. It is fine for classification, keyword extraction, and short rewrites, but its vendor-reported MMLU-Pro of 29.7 (non-thinking) shows it will fail on anything multi-step. Even smaller models exist, but below roughly 1B parameters the text stops holding together across a few sentences, so they work better as autocomplete than as an assistant.',
            },
            {
              q: 'What is the smallest local LLM that produces useful output?',
              a: 'Around 2B parameters is where output becomes dependable for summarization, simple Q&A, and rewriting. Qwen3.5 2B (2.7-3.1 GB download) is the smallest model here we would use for real work; Qwen3.5 0.8B is the floor for hardware, not for quality. If you can spare 4 GB or more, a 4B model is a large step up in coherence for little extra memory.',
            },
            {
              q: 'Can a small model run on a phone?',
              a: 'Yes. Qwen describes the 0.8B and 2B Qwen3.5 models as built for edge devices, and Google positions Gemma 4 E2B and E4B for phones and laptops. Ollama and LM Studio do not run on iOS or Android, so mobile needs a separate app or framework, and real-world speed depends heavily on the phone\'s chip and the runtime. Check the app\'s own model list before downloading.',
            },
            {
              q: 'Are small models good for summarization?',
              a: 'Yes -- summarization is one of their strongest use cases. All six models here have a context window of 128K tokens or more, so document length is rarely the limit; the limit is how well the model follows instructions across a long input. Qwen3.5 4B and Gemma 4 E4B are the most reliable; with 0.8B models, keep inputs short and outputs simple.',
            },
            {
              q: 'How much faster is a 2B model than a 7B model on the same hardware?',
              a: 'By arithmetic, a 2B model at Q4_K_M has about 1.2 GB of weights against about 4.3 GB for a 7B, so where memory bandwidth is the limit it can be up to roughly 3.5 times faster (estimate, not measured). On CPU it is meaningfully faster, though the multiple depends heavily on hardware and quantization -- Google\'s own figures for Gemma 4 E2B show ~7.6 tok/sec decode on a Raspberry Pi 5, while independent x86 CPU reports range 8-48 tok/sec depending on quantization level. On a GPU, the speed advantage narrows because GPU throughput is less constrained by model size. Check current benchmarks for your specific hardware rather than assuming a fixed multiplier.',
            },
            {
              q: 'Do small models support function calling?',
              a: 'Some do. Qwen\'s model card for Qwen3.5 says the family excels at tool calling, and Gemma 4 E4B reports a 42.2% Tau2 agentic score on Google\'s card (E2B: 24.5%), so E4B is the safer choice of the two for tool use. Check each model\'s documentation before building a pipeline that depends on structured output, since support varies by version and runtime.',
            },
            {
              q: 'Which small model is best for languages other than English?',
              a: 'Qwen3.5 4B and Gemma 4 E4B are effectively tied on the multilingual MMMLU benchmark (76.1 vs 76.6 on their model cards), and both are a clear step above the 2B-class models. For Chinese, Japanese, Korean, or Arabic on a 4 GB machine, Qwen3.5 2B is the practical choice. See [Qwen vs Llama vs Mistral multilingual comparison](/local-llms/qwen-vs-llama-vs-mistral) for a broader language comparison.',
            },
            {
              q: 'Should I use thinking mode on a small model?',
              a: 'Usually not for simple tasks. Qwen3.5 models think by default, which spends many extra tokens before answering and feels slow on CPU. For chat, rewriting, and extraction, turn thinking off (in Ollama: `ollama run qwen3.5:4b --think=false`); switch it on only for math, logic, or multi-step problems where accuracy matters more than speed.',
            },
            {
              q: 'Is Llama 3.2 still worth using?',
              a: 'It is no longer ranked here. Llama 3.2 1B and 3B (2024) are older than every model on this page, and the newer 2B-4B models above are more capable at similar size. Llama 3.2 remains useful if a tool or fine-tune you depend on is built around it.',
            },
            {
              q: 'How much RAM does a 4B model need?',
              a: 'Plan on about 4-5 GB free for a 4B model at 4-bit quantization -- Ollama lists Qwen3.5 4B at 3.3-4.0 GB and Phi-4 Mini at 2.5 GB -- plus room for the context window and your operating system. An 8 GB machine is comfortable; 4 GB is not. Gemma 4 E4B is the exception: its listed download is 6.6-9.5 GB, so it needs a 12-16 GB machine for comfortable use.',
            },
            {
              q: 'Can I run two small models simultaneously?',
              a: 'Yes, if total RAM permits. Two 2B-class models at Q4_K_M use roughly 6 GB combined -- feasible on an 8 GB machine with a lean OS. Ollama can keep multiple models loaded depending on your settings and available memory, or you can run two Ollama instances on different ports (OLLAMA_HOST=:11434 and OLLAMA_HOST=:11435). This is useful for A/B testing outputs.',
            },
            {
              q: 'Do small models work for RAG (retrieval-augmented generation)?',
              a: 'Yes for simple RAG. Qwen3.5 4B and Phi-4 Mini can answer questions over retrieved document chunks reliably. For RAG over large knowledge bases requiring multi-hop reasoning, 7B+ models perform more consistently. GPT4All\'s LocalDocs feature runs a small model for document Q&A and works well for personal document collections.',
            },
            {
              q: 'What is the best small LLM for coding?',
              a: 'For 6 GB RAM, the pick on this page for English reasoning and coding help is Phi-4 Mini 3.8B (`ollama run phi4-mini`). Models around 4B handle basic coding and code explanations; large-scale or nuanced code generation is noticeably weaker than with 7-9B models. For bigger tasks see [Best Local LLMs for Coding](/local-llms/best-local-llms-for-coding).',
            },
            {
              q: 'Is there a Qwen4 small model for 8 GB machines yet?',
              a: 'Not as of this update. The official [Qwen4 repository](https://github.com/QwenLM/Qwen4) lists Qwen4-35B-A3B (added 4 December 2026) as the only open Qwen4 model, and it is far too large for an 8 GB machine. Until Qwen publishes smaller Qwen4 weights, the picks on this page stay the practical choice. PromptQuorum has not tested Qwen4.',
            },
            {
              q: 'Is Qwen4-35B-A3B a small model because it only activates 3B parameters?',
              a: 'No. A mixture-of-experts model computes with about 3B active parameters per token, but all 35B parameters must still be held in memory. By arithmetic, 35 billion weights at roughly 4.9 bits each come to about 21 GB before context cache, so it targets 24 GB-class machines rather than 8 GB ones. See [LLM quantization explained](/local-llms/llm-quantization-explained) for the formula.',
            },
            {
              q: 'How can I estimate whether a small model fits my RAM before downloading?',
              a: 'Multiply the parameter count by the bits per weight and divide by 8. A 4B model at about 4.9 bits per weight (Q4_K_M) needs roughly 2.4 GB for weights alone. Add the context cache and runtime overhead, and expect the real download in the Ollama library to be larger, because some files also include embeddings or vision parts. Details are in [LLM quantization explained](/local-llms/llm-quantization-explained).',
            },
          ],
        },
        sources: {
          id: 'sources',
          title: 'Sources',
          items: [
            'Qwen3.5-4B, -2B and -0.8B Model Cards -- huggingface.co/Qwen/Qwen3.5-4B (benchmarks, license, context length)',
            'Ollama Library: qwen3.5 -- ollama.com/library/qwen3.5 (tags, download sizes, context)',
            'Google Gemma 4 Model Card -- huggingface.co/google/gemma-4-E4B-it (E2B and E4B benchmarks, license)',
            'Ollama Library: gemma4 -- ollama.com/library/gemma4 (tags, download sizes, benchmark table)',
            'Microsoft Phi-4-mini-instruct Model Card -- huggingface.co/microsoft/Phi-4-mini-instruct (MMLU, MMLU-Pro, GPQA, license)',
            'Ollama Library: phi4-mini -- ollama.com/library/phi4-mini (download size, context)',
            'Qwen4 official repository -- github.com/QwenLM/Qwen4 (open model list and release news)',
          ],
        },
      },
    },
    es: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      theme: 'Best Models',
      title: 'Mejores LLM locales pequeños 2026: top modelos de 4B y el más pequeño para ejecutar en local',
      last_full_refresh: '2026-12-12',
      dateModified: '2026-12-12',
      next_refresh_due: '2027-06-12',
      current_models_mentioned: ['Qwen3.5 4B', 'Gemma 4 E4B', 'Phi-4 Mini 3.8B', 'Qwen3.5 2B', 'Gemma 4 E2B', 'Qwen3.5 0.8B'],
      seoTitle: 'Mejor LLM local pequeño 2026: top 4B y el más pequeño',
      intro: 'El mejor LLM local pequeño en 2026 es Qwen3.5 4B para equipos con 8 GB de RAM o más, seguido de Gemma 4 E4B (multimodal, de Google) y Microsoft Phi-4 Mini 3.8B (el más ligero, con 2.5 GB). Para equipos de 4 GB, Qwen3.5 2B es la mejor opción, y Qwen3.5 0.8B (unos 1.2 GB) es el modelo más pequeño que vale la pena ejecutar en local. Las puntuaciones son reportadas por los propios proveedores y usan configuraciones de evaluación distintas, así que toma las comparaciones como orientativas; esta página sustituye a las recomendaciones anteriores de Qwen2.5 3B y Llama 3.2, que los modelos más nuevos de 2B-4B ya han superado.',
      metaDescription: 'Mejores LLM locales pequeños 2026: Qwen3.5 4B, Gemma 4 E4B y Phi-4 Mini, más los modelos más pequeños (0.8B-2B) para 4-8 GB de RAM.',
      heroImage: '/images/small-local-llm-models-performance-tier-hero-es.webp',
      publishDate: '2026-04-04',
      leadAnswerBlock: '**El mejor LLM local pequeño en 2026 es Qwen3.5 4B para equipos de 8 GB; Qwen3.5 2B encaja en equipos de 4 GB, y Qwen3.5 0.8B es el modelo más pequeño que vale la pena ejecutar.**',
      audience: 'Principiantes que ejecutan su primer LLM local en hardware de consumo',
      readTime: '8 min de lectura',
      educationalLevel: 'Beginner',
      primaryTerm: 'LLM local pequeño',
      toc: [
        { label: 'Puntos clave', anchor: '#key-takeaways' },
        { label: '¿Qué es un LLM local "pequeño"?', anchor: '#what-is-small-llm' },
        { label: '¿Qué modelo deberías usar?', anchor: '#model-selection-guide' },
        { label: '#1 Qwen3.5 4B -- El mejor LLM pequeño en general', anchor: '#qwen3-5-4b' },
        { label: '#2 Gemma 4 E4B -- El mejor 4B multimodal', anchor: '#gemma-4-e4b' },
        { label: '#3 Phi-4 Mini 3.8B -- El más ligero de la clase 4B', anchor: '#phi-4-mini' },
        { label: '#4 Qwen3.5 2B -- El mejor para equipos de 4 GB', anchor: '#qwen3-5-2b' },
        { label: '#5 Gemma 4 E2B -- Opción para edge', anchor: '#gemma-4-e2b' },
        { label: '#6 Qwen3.5 0.8B -- El más pequeño utilizable', anchor: '#qwen3-5-0-8b' },
        { label: 'Tabla comparativa completa', anchor: '#comparison-table' },
        { label: 'Guía de cuantización', anchor: '#quantization-guide' },
        { label: 'Contexto regional', anchor: '#regional-context' },
        { label: 'Errores comunes', anchor: '#common-mistakes' },
        { label: 'Lecturas relacionadas', anchor: '#related-reading' },
        { label: 'Preguntas frecuentes', anchor: '#faq' },
        { label: 'Fuentes', anchor: '#sources' },
      ],
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'Mejores LLM locales pequeños 2026: top modelos de 4B y el más pequeño para ejecutar en local',
        description: 'El mejor LLM local pequeño en 2026 es Qwen3.5 4B para equipos de 8 GB; Qwen3.5 2B encaja en equipos de 4 GB, y Qwen3.5 0.8B es el modelo más pequeño que vale la pena ejecutar.',
        datePublished: '2026-04-04',
        dateModified: '2026-12-12',
        'url': 'https://www.promptquorum.com/es/local-llms/small-local-llm-models',
        'author': { '@type': 'Person', 'name': 'Hans Kuepper', 'sameAs': 'https://www.linkedin.com/in/hanskuepper/' },
        publisher: { '@type': 'Organization', 'name': 'PromptQuorum', 'url': 'https://www.promptquorum.com' },
        proficiencyLevel: 'Beginner',
        about: [
          { '@type': 'Thing', name: 'LLM local pequeño' },
          { '@type': 'Thing', name: 'Qwen3.5 4B' },
          { '@type': 'Thing', name: 'Gemma 4 E4B' },
          { '@type': 'Thing', name: 'Phi-4 Mini' },
          { '@type': 'Thing', name: 'Inferencia con poca RAM' },
        ],
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
      },
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'Mejores modelos LLM locales pequeños 2026',
        numberOfItems: 6,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Qwen3.5 4B', description: 'MMLU-Pro 79.1, GPQA Diamond 76.2 (reportado por el proveedor). 3.3-4.0 GB en Ollama. Contexto de 256K. Apache 2.0. El mejor LLM pequeño en general. ollama run qwen3.5:4b' },
          { '@type': 'ListItem', position: 2, name: 'Gemma 4 E4B', description: 'MMLU Pro 69.4%, LiveCodeBench v6 52.0%, GPQA Diamond 58.6%. 6.6-9.5 GB en Ollama. Contexto de 128K. Apache 2.0. ollama pull gemma4:e4b' },
          { '@type': 'ListItem', position: 3, name: 'Phi-4 Mini 3.8B', description: 'MMLU 67.3%, MMLU-Pro 52.8%. 2.5 GB en Ollama. Contexto de 128K. MIT. El modelo más ligero de la clase 4B. ollama run phi4-mini' },
          { '@type': 'ListItem', position: 4, name: 'Qwen3.5 2B', description: 'MMLU-Pro 55.3 (sin razonamiento) / 66.5 (con razonamiento). 2.7-3.1 GB en Ollama. Contexto de 256K. El mejor para equipos de 4 GB. ollama run qwen3.5:2b' },
          { '@type': 'ListItem', position: 5, name: 'Gemma 4 E2B', description: 'MMLU Pro 60.0%, LiveCodeBench v6 44.0%, GPQA Diamond 43.4%. 4.6-7.5 GB en Ollama. Contexto de 128K. ollama pull gemma4:e2b' },
          { '@type': 'ListItem', position: 6, name: 'Qwen3.5 0.8B', description: 'MMLU-Pro 29.7 (sin razonamiento). 1.2-1.3 GB en Ollama. Contexto de 256K. El modelo más pequeño que vale la pena ejecutar. ollama run qwen3.5:0.8b' },
        ],
      },
      faqSchema: {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            'name': '¿Cuál es el mejor LLM pequeño para ejecutar en local?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Para la mayoría de las personas con 8 GB de RAM o más, el mejor LLM local pequeño en 2026 es Qwen3.5 4B (Apache 2.0, `ollama run qwen3.5:4b`): en la ficha oficial de Qwen reporta MMLU-Pro 79.1 y GPQA Diamond 76.2, por delante de Gemma 4 E4B (69.4 / 58.6) y Phi-4 Mini (52.8 / 25.2). En un equipo de 4 GB, baja a Qwen3.5 2B. Son cifras reportadas por los propios proveedores con configuraciones de evaluación distintas, así que toma las diferencias como orientativas y no como exactas.',
            },
          },
          {
            '@type': 'Question',
            'name': '¿Cuál es el mejor modelo de 4B?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Qwen3.5 4B es el modelo de la clase 4B más fuerte de esta comparación según los benchmarks de razonamiento reportados por el proveedor, y además tiene una ventana de contexto de 256K y una descarga de unos 3.3-4.0 GB en Ollama. Gemma 4 E4B (4.5B de parámetros efectivos, unos 8B contando los embeddings) es el rival más cercano y la mejor opción si prefieres el ecosistema de Google, pero su descarga en Ollama es de 6.6-9.5 GB. Phi-4 Mini 3.8B es el más ligero, con 2.5 GB y licencia MIT, pero queda por detrás de ambos en los benchmarks de razonamiento.',
            },
          },
          {
            '@type': 'Question',
            'name': '¿Cuál es el LLM más pequeño que puedes ejecutar en local?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Entre los modelos que vale la pena ejecutar, Qwen3.5 0.8B es el más pequeño de esta comparación: una descarga de 1.2-1.3 GB en Ollama con una ventana de contexto de 256K. Sirve para clasificación, extracción de palabras clave y reescrituras cortas, pero su MMLU-Pro de 29.7 (sin razonamiento), reportado por el proveedor, indica que fallará en cualquier tarea de varios pasos. Existen modelos aún más pequeños, pero por debajo de aproximadamente 1B de parámetros el texto deja de mantenerse coherente a lo largo de unas pocas frases, así que funcionan mejor como autocompletado que como asistente.',
            },
          },
          {
            '@type': 'Question',
            'name': '¿Cuál es el LLM local más pequeño que da resultados útiles?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Alrededor de los 2B de parámetros es donde la salida se vuelve fiable para resumir, responder preguntas sencillas y reescribir. Qwen3.5 2B (descarga de 2.7-3.1 GB) es el modelo más pequeño de esta lista que usaríamos para trabajo real; Qwen3.5 0.8B es el mínimo en cuanto a hardware, no en cuanto a calidad. Si puedes dedicar 4 GB o más, un modelo de 4B supone un gran salto en coherencia con muy poca memoria adicional.',
            },
          },
          {
            '@type': 'Question',
            'name': '¿Puede un modelo pequeño ejecutarse en un teléfono?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Sí. Qwen describe los modelos Qwen3.5 de 0.8B y 2B como diseñados para dispositivos edge, y Google posiciona Gemma 4 E2B y E4B para teléfonos y portátiles. Ollama y LM Studio no funcionan en iOS ni en Android, así que en el móvil necesitas otra aplicación o framework, y la velocidad real depende mucho del chip del teléfono y del runtime. Consulta la lista de modelos de la propia aplicación antes de descargar.',
            },
          },
          {
            '@type': 'Question',
            'name': '¿Son buenos los modelos pequeños para resumir?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Sí: resumir es uno de sus casos de uso más sólidos. Los seis modelos de esta lista tienen una ventana de contexto de 128K tokens o más, así que la longitud del documento rara vez es el límite; el límite es lo bien que el modelo sigue las instrucciones a lo largo de una entrada extensa. Qwen3.5 4B y Gemma 4 E4B son los más fiables; con los modelos de 0.8B, mantén las entradas cortas y las salidas simples.',
            },
          },
          {
            '@type': 'Question',
            'name': '¿Cuánto más rápido es un modelo de 2B que uno de 7B con el mismo hardware?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Por cálculo, un modelo 2B en Q4_K_M tiene unos 1.2 GB de pesos frente a unos 4.3 GB de uno de 7B, así que cuando el límite es el ancho de banda de memoria puede ser hasta unas 3,5 veces más rápido (estimación, no medición). En CPU es notablemente más rápido, aunque la proporción depende mucho del hardware y de la cuantización: las cifras de Google para Gemma 4 E2B muestran ~7.6 tok/seg de decodificación en una Raspberry Pi 5, mientras que los informes independientes en CPU x86 van de 8 a 48 tok/seg según el nivel de cuantización. En una GPU, la ventaja de velocidad se reduce porque el rendimiento de la GPU depende menos del tamaño del modelo. Consulta benchmarks actuales para tu hardware concreto en lugar de asumir un multiplicador fijo.',
            },
          },
          {
            '@type': 'Question',
            'name': '¿Los modelos pequeños admiten llamadas a funciones?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Algunos sí. La ficha de Qwen3.5 indica que la familia destaca en el uso de herramientas (tool calling), y Gemma 4 E4B reporta una puntuación agéntica Tau2 de 42.2% en la ficha de Google (E2B: 24.5%), así que E4B es la opción más segura de las dos para usar herramientas. Revisa la documentación de cada modelo antes de montar un pipeline que dependa de salida estructurada, ya que el soporte varía según la versión y el runtime.',
            },
          },
          {
            '@type': 'Question',
            'name': '¿Qué modelo pequeño es mejor para idiomas distintos del inglés?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Qwen3.5 4B y Gemma 4 E4B están prácticamente empatados en el benchmark multilingüe MMMLU (76.1 frente a 76.6 en sus fichas), y ambos están claramente por encima de los modelos de la clase 2B. Para chino, japonés, coreano o árabe en un equipo de 4 GB, Qwen3.5 2B es la opción práctica. Consulta la [comparación multilingüe Qwen vs Llama vs Mistral](/es/local-llms/qwen-vs-llama-vs-mistral) para una comparación de idiomas más amplia.',
            },
          },
          {
            '@type': 'Question',
            'name': '¿Debo usar el modo de razonamiento en un modelo pequeño?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Normalmente no, en tareas sencillas. Los modelos Qwen3.5 razonan por defecto, lo que gasta muchos tokens extra antes de responder y resulta lento en CPU. Para chat, reescritura y extracción, desactiva el razonamiento (en Ollama: `ollama run qwen3.5:4b --think=false`); actívalo solo para matemáticas, lógica o problemas de varios pasos donde la precisión importa más que la velocidad.',
            },
          },
          {
            '@type': 'Question',
            'name': '¿Sigue valiendo la pena usar Llama 3.2?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Ya no figura en esta clasificación. Llama 3.2 1B y 3B (2024) son más antiguos que todos los modelos de esta página, y los modelos más nuevos de 2B-4B que aparecen arriba son más capaces con un tamaño similar. Llama 3.2 sigue siendo útil si una herramienta o un fine-tune del que dependes está construido a su alrededor.',
            },
          },
          {
            '@type': 'Question',
            'name': '¿Cuánta RAM necesita un modelo de 4B?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Calcula unos 4-5 GB libres para un modelo de 4B con cuantización de 4 bits (Ollama lista Qwen3.5 4B en 3.3-4.0 GB y Phi-4 Mini en 2.5 GB), más espacio para la ventana de contexto y tu sistema operativo. Un equipo de 8 GB va cómodo; uno de 4 GB, no. Gemma 4 E4B es la excepción: su descarga listada es de 6.6-9.5 GB, así que necesita un equipo de 12-16 GB para usarse con comodidad.',
            },
          },
          {
            '@type': 'Question',
            'name': '¿Puedo ejecutar dos modelos pequeños al mismo tiempo?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Sí, si la RAM total lo permite. Dos modelos de la clase 2B con Q4_K_M usan en conjunto unos 6 GB, algo factible en un equipo de 8 GB con un sistema operativo ligero. Ollama puede mantener varios modelos cargados según tu configuración y la memoria disponible, o puedes ejecutar dos instancias de Ollama en puertos distintos (OLLAMA_HOST=:11434 y OLLAMA_HOST=:11435). Esto resulta útil para probar salidas en paralelo (A/B).',
            },
          },
          {
            '@type': 'Question',
            'name': '¿Funcionan los modelos pequeños para RAG (generación aumentada por recuperación)?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Sí, para RAG sencillo. Qwen3.5 4B y Phi-4 Mini pueden responder preguntas sobre fragmentos de documentos recuperados de forma fiable. Para RAG sobre bases de conocimiento grandes que requieren razonamiento de varios saltos, los modelos de 7B o más rinden con más consistencia. La función LocalDocs de GPT4All ejecuta un modelo pequeño para preguntas y respuestas sobre documentos y funciona bien con colecciones personales de documentos.',
            },
          },
          {
            '@type': 'Question',
            name: '¿Cuál es el mejor LLM pequeño para programar?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Para 6 GB de RAM, la elección de esta página para razonamiento en inglés y ayuda con código es Phi-4 Mini 3.8B (`ollama run phi4-mini`). Los modelos de unos 4B sirven para código básico y para explicar fragmentos; la generación de código extensa o matizada es claramente más débil que con modelos de 7-9B. Para tareas mayores, consulta [los mejores LLM locales para programar](/es/local-llms/best-local-llms-for-coding).',
            },
          },
          {
            '@type': 'Question',
            name: '¿Existe ya un modelo pequeño de Qwen4 para equipos de 8 GB?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'No a fecha de esta actualización. El [repositorio oficial de Qwen4](https://github.com/QwenLM/Qwen4) enumera Qwen4-35B-A3B (añadido el 4 de diciembre de 2026) como único modelo Qwen4 abierto, y es demasiado grande para un equipo de 8 GB. Hasta que Qwen publique pesos de Qwen4 más pequeños, las opciones de esta página siguen siendo la elección práctica. PromptQuorum no ha probado Qwen4.',
            },
          },
          {
            '@type': 'Question',
            name: '¿Es Qwen4-35B-A3B un modelo pequeño porque solo activa 3B de parámetros?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'No. Un modelo de mezcla de expertos calcula con unos 3B de parámetros activos por token, pero los 35B de parámetros deben seguir cargados en memoria. Por cálculo, 35 mil millones de pesos a unos 4.9 bits cada uno suman unos 21 GB antes de la caché de contexto, así que apunta a equipos de la clase de 24 GB y no a los de 8 GB. La fórmula está en [cuantización de LLM explicada](/es/local-llms/llm-quantization-explained).',
            },
          },
          {
            '@type': 'Question',
            name: '¿Cómo estimo antes de descargar si un modelo pequeño cabe en mi RAM?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Multiplica el número de parámetros por los bits por peso y divide entre 8. Un modelo de 4B a unos 4.9 bits por peso (Q4_K_M) necesita unos 2.4 GB solo para los pesos. Suma la caché de contexto y la sobrecarga de ejecución; la descarga real en la biblioteca de Ollama es mayor porque algunos archivos incluyen también embeddings o partes de visión. Los detalles están en [cuantización de LLM explicada](/es/local-llms/llm-quantization-explained).',
            },
          },
        ],
      },
      sections: {
        tldr: {
          id: 'key-takeaways',
          isTldr: true,
          snippetBlocks: [
            {
              type: 'one-sentence',
              text: 'El mejor LLM local pequeño en 2026 es Qwen3.5 4B para equipos con 8 GB de RAM, Gemma 4 E4B si quieres el modelo multimodal de la clase 4B de Google, Phi-4 Mini 3.8B para la huella más ligera (2.5 GB), y Qwen3.5 2B o 0.8B cuando la RAM es el límite principal.',
            },
            {
              type: 'plain-terms',
              text: 'Si tu equipo tiene 4-8 GB de RAM, aún puedes ejecutar un modelo de IA capaz en local: solo tienes que elegir uno pequeño. Los modelos de unos 4 mil millones de parámetros ya manejan bien resúmenes, preguntas y respuestas, reescritura y programación básica. Los modelos de menos de 2 mil millones son lo más pequeño que puedes usar con sentido, pero solo dan para tareas simples y cortas.',
            },
          ],
          items: [
            '**El mejor LLM pequeño en general (clase 4B):** Qwen3.5 4B -- MMLU-Pro 79.1, GPQA Diamond 76.2, contexto de 256K, 3.3-4.0 GB en Ollama, Apache 2.0.',
            '**La mejor alternativa de 4B:** Gemma 4 E4B -- MMLU-Pro 69.4, multimodal, contexto de 128K; más pesado en disco y RAM (6.6-9.5 GB en Ollama).',
            '**El modelo más ligero de la clase 4B:** Phi-4 Mini 3.8B -- 2.5 GB, contexto de 128K, licencia MIT, MMLU 67.3.',
            '**El mejor para equipos de 4 GB:** Qwen3.5 2B -- 2.7-3.1 GB, contexto de 256K, funciona donde los modelos de 4B no caben.',
            '**El modelo más pequeño que vale la pena ejecutar:** Qwen3.5 0.8B -- 1.2-1.3 GB, solo para clasificación y reescrituras cortas.',
          ],
        },
        whatIsSmall: {
          id: 'what-is-small-llm',
          title: '¿Qué es un LLM local "pequeño" y cuándo deberías usar uno?',
          content: [
            '**Un LLM local pequeño suele ser un modelo de unos 4 mil millones de parámetros o menos.** Con cuantización de 4 bits, estos modelos se descargan con un tamaño de aproximadamente 1-4 GB (el diseño de parámetros efectivos de Gemma 4 es la excepción, ver más abajo), muy dentro de los límites de los portátiles de gama de entrada con 4-8 GB de memoria total.',
            'Los modelos pequeños son adecuados para resumir, responder preguntas sencillas, explicar fragmentos de código, hacer traducciones cortas, reescribir y clasificar. No son adecuados para cadenas largas de razonamiento de varios pasos, generación de código a gran escala ni redacción extensa y coherente.',
            'La diferencia de calidad entre un modelo de 4B y uno de 7-9B sigue siendo real. Si tu equipo tiene 8 GB o más y margen libre, un modelo de 7-9B como Qwen3.5 9B (6.6-7.6 GB en Ollama) suele ser la mejor elección. Consulta [Mejores modelos LLM locales para principiantes](/es/local-llms/best-beginner-local-llm-models) para recomendaciones de 7B.',
          ],
        },
        modelSelectionGuide: {
          id: 'model-selection-guide',
          title: '¿Qué modelo pequeño deberías usar? Guía de decisión rápida',
          items: [
            '**8 GB de RAM o más y quieres la mejor calidad:** Qwen3.5 4B (`ollama run qwen3.5:4b`).',
            '**Quieres imágenes y texto en un solo modelo y tienes 12 GB o más:** Gemma 4 E4B (`ollama pull gemma4:e4b`).',
            '**6 GB de RAM, ayuda con razonamiento o código en inglés:** Phi-4 Mini 3.8B (`ollama run phi4-mini`).',
            '**4 GB de RAM, o texto en otros idiomas:** Qwen3.5 2B (`ollama run qwen3.5:2b`).',
            '**Menos de 3 GB de RAM libres, o un dispositivo del tipo Raspberry Pi:** Qwen3.5 0.8B (`ollama run qwen3.5:0.8b`), asumiendo sus límites.',
          ],
        },
        qwen35_4b: {
          id: 'qwen3-5-4b',
          title: 'Qwen3.5 4B -- El mejor LLM pequeño en general (el mejor modelo de 4B)',
          content: [
            '**Qwen3.5 4B es el modelo de la clase 4B más fuerte de esta comparación, con MMLU-Pro 79.1, GPQA Diamond 76.2 y LiveCodeBench v6 55.8 en la ficha oficial de Qwen.** Se lanzó como parte de la serie Qwen3.5 Small a principios de 2026 bajo Apache 2.0, acepta texto e imágenes, admite llamadas a herramientas y tiene una ventana de contexto nativa de 262,144 tokens.',
            'Dos cosas que debes saber. Primero, los modelos Qwen3.5 razonan por defecto, lo que mejora el razonamiento pero es lento en CPU: desactiva el razonamiento en tareas simples. Segundo, la ficha del modelo no indica qué modo usan los benchmarks principales, y la configuración de evaluación de Qwen difiere de la de Google y Microsoft, así que compara las cifras de forma orientativa y no punto por punto.',
          ],
          rows: [
            { 'Especificación': 'MMLU-Pro', 'Valor': '79.1 (reportado por el proveedor)' },
            { 'Especificación': 'GPQA Diamond', 'Valor': '76.2 (reportado por el proveedor)' },
            { 'Especificación': 'LiveCodeBench v6', 'Valor': '55.8 (reportado por el proveedor)' },
            { 'Especificación': 'Descarga (Ollama)', 'Valor': '3.3-4.0 GB' },
            { 'Especificación': 'Contexto', 'Valor': '256K tokens' },
            { 'Especificación': 'Licencia', 'Valor': 'Apache 2.0' },
            { 'Especificación': 'Comando de Ollama', 'Valor': 'ollama run qwen3.5:4b' },
          ],
          columns: ['Especificación', 'Valor'],
        },
        gemma4_e4b: {
          id: 'gemma-4-e4b',
          title: 'Gemma 4 E4B -- El mejor modelo multimodal de la clase 4B',
          content: [
            '**Google Gemma 4 E4B obtiene 69.4% en MMLU-Pro, 52.0% en LiveCodeBench v6 y 58.6% en GPQA Diamond, según la ficha del modelo de Google.** "E4B" significa 4.5B de parámetros efectivos; contando los embeddings por capa, el modelo ronda los 8B de parámetros, y por eso la descarga en Ollama es de 6.6-9.5 GB a pesar de la etiqueta "4B". Acepta texto e imágenes, tiene una ventana de contexto de 128K y se publica bajo Apache 2.0.',
            'Elige E4B en lugar de Qwen3.5 4B si prefieres el ecosistema de Google, buenos resultados multilingües (MMMLU 76.6%) o una puntuación agéntica Tau2 de 42.2%. Elige Qwen3.5 4B si quieres una calidad de la misma clase con aproximadamente la mitad de disco y memoria.',
          ],
          rows: [
            { 'Especificación': 'MMLU Pro', 'Valor': '69.4%' },
            { 'Especificación': 'LiveCodeBench v6', 'Valor': '52.0%' },
            { 'Especificación': 'GPQA Diamond', 'Valor': '58.6%' },
            { 'Especificación': 'Descarga (Ollama)', 'Valor': '6.6-9.5 GB' },
            { 'Especificación': 'Contexto', 'Valor': '128K tokens' },
            { 'Especificación': 'Licencia', 'Valor': 'Apache 2.0' },
            { 'Especificación': 'Comando de Ollama', 'Valor': 'ollama pull gemma4:e4b' },
          ],
          columns: ['Especificación', 'Valor'],
        },
        phi4mini: {
          id: 'phi-4-mini',
          title: 'Phi-4 Mini 3.8B -- El modelo más ligero de la clase 4B (2.5 GB)',
          content: [
            '**Microsoft Phi-4 Mini obtiene 67.3% en MMLU y 52.8% en MMLU-Pro según su ficha del modelo, en una descarga de 2.5 GB: la huella más pequeña de todos los modelos de la clase 4B de esta lista.** Tiene licencia MIT, una ventana de contexto de 128K y fue entrenado con datos sintéticos seleccionados y centrados en el razonamiento.',
            'Queda por detrás de Qwen3.5 4B y Gemma 4 E4B en los benchmarks de razonamiento (GPQA 25.2 frente a 76.2 y 58.6), así que elígelo cuando la memoria sea la limitación (equipos de 6 GB) o cuando quieras la licencia permisiva MIT.',
          ],
          rows: [
            { 'Especificación': 'MMLU (5-shot)', 'Valor': '67.3%' },
            { 'Especificación': 'MMLU-Pro', 'Valor': '52.8%' },
            { 'Especificación': 'GPQA Diamond', 'Valor': '25.2%' },
            { 'Especificación': 'Descarga (Ollama)', 'Valor': '2.5 GB' },
            { 'Especificación': 'Contexto', 'Valor': '128K tokens' },
            { 'Especificación': 'Licencia', 'Valor': 'MIT' },
            { 'Especificación': 'Comando de Ollama', 'Valor': 'ollama run phi4-mini' },
          ],
          columns: ['Especificación', 'Valor'],
        },
        qwen35_2b: {
          id: 'qwen3-5-2b',
          title: 'Qwen3.5 2B -- El mejor para equipos de 4 GB',
          content: [
            '**Qwen3.5 2B es la mejor opción cuando un modelo de 4B no cabe.** La ficha de Qwen reporta MMLU-Pro 55.3 en modo sin razonamiento y 66.5 en modo con razonamiento, y GPQA 51.6 con razonamiento. Se descarga con 2.7-3.1 GB en Ollama, acepta imágenes, tiene una ventana de contexto de 256K y es Apache 2.0.',
            'Comparado con el modelo de 0.8B, es mucho más fiable al seguir instrucciones (IFEval 61.2 frente a 52.1 sin razonamiento), y es el modelo más pequeño de esta lista que usaríamos para trabajo real de resumen y preguntas y respuestas.',
          ],
          rows: [
            { 'Especificación': 'MMLU-Pro', 'Valor': '55.3% sin razonamiento / 66.5% con razonamiento' },
            { 'Especificación': 'GPQA', 'Valor': '51.6% (con razonamiento)' },
            { 'Especificación': 'Descarga (Ollama)', 'Valor': '2.7-3.1 GB' },
            { 'Especificación': 'Contexto', 'Valor': '256K tokens' },
            { 'Especificación': 'Licencia', 'Valor': 'Apache 2.0' },
            { 'Especificación': 'Comando de Ollama', 'Valor': 'ollama run qwen3.5:2b' },
          ],
          columns: ['Especificación', 'Valor'],
        },
        gemma4_e2b: {
          id: 'gemma-4-e2b',
          title: 'Gemma 4 E2B -- Opción edge y multimodal',
          content: [
            '**Google Gemma 4 E2B obtiene 60.0% en MMLU Pro, 44.0% en LiveCodeBench v6 y 43.4% en GPQA Diamond, según la ficha del modelo de Google.** Los parámetros efectivos son 2.3B (5.1B contando los embeddings por capa). La cifra de parámetros efectivos no significa un archivo de 2 GB: Ollama lista la descarga en 4.6-7.5 GB, así que necesita más memoria que Qwen3.5 2B para resultados de una clase similar.',
            'Tiene una ventana de contexto de 128K, acepta imágenes y es Apache 2.0. El rendimiento en CPU varía según el hardware y la cuantización (Google reporta ~7.6 tok/seg de decodificación en una Raspberry Pi 5; los informes independientes en x86 van de 8 a 48 tok/seg). Elígelo para dispositivos edge donde quieras las herramientas de Google; en los demás casos, Qwen3.5 2B es más ligero.',
          ],
          rows: [
            { 'Especificación': 'MMLU Pro', 'Valor': '60.0%' },
            { 'Especificación': 'LiveCodeBench v6', 'Valor': '44.0%' },
            { 'Especificación': 'GPQA Diamond', 'Valor': '43.4%' },
            { 'Especificación': 'Descarga (Ollama)', 'Valor': '4.6-7.5 GB' },
            { 'Especificación': 'Contexto', 'Valor': '128K tokens' },
            { 'Especificación': 'Licencia', 'Valor': 'Apache 2.0' },
            { 'Especificación': 'Comando de Ollama', 'Valor': 'ollama pull gemma4:e2b' },
          ],
          columns: ['Especificación', 'Valor'],
        },
        qwen35_08b: {
          id: 'qwen3-5-0-8b',
          title: 'Qwen3.5 0.8B -- El modelo más pequeño que vale la pena ejecutar',
          content: 'Qwen3.5 0.8B es el modelo más pequeño de esta comparación: una descarga de 1.2-1.3 GB en Ollama con una ventana de contexto de 256K y licencia Apache 2.0. Su MMLU-Pro reportado por el proveedor es 29.7 (sin razonamiento) y 42.3 (con razonamiento), y su GPQA es 11.9: suficiente para clasificación, extracción de palabras clave y reescrituras cortas, no para razonamiento de varios pasos ni respuestas largas. Úsalo solo cuando la RAM sea realmente la limitación principal (menos de 3 GB disponibles), en ordenadores de placa única o como prefiltro rápido dentro de un pipeline.',
          rows: [
            { 'Especificación': 'MMLU-Pro', 'Valor': '29.7% sin razonamiento / 42.3% con razonamiento' },
            { 'Especificación': 'GPQA', 'Valor': '11.9% (con razonamiento)' },
            { 'Especificación': 'Descarga (Ollama)', 'Valor': '1.2-1.3 GB' },
            { 'Especificación': 'Contexto', 'Valor': '256K tokens' },
            { 'Especificación': 'Comando de Ollama', 'Valor': 'ollama run qwen3.5:0.8b' },
          ],
          columns: ['Especificación', 'Valor'],
        },
        comparisonTable: {
          id: 'comparison-table',
          title: 'Comparativa completa: los mejores LLM locales pequeños (clase 0.8B-4B)',
          rows: [
            { 'Modelo': 'Qwen3.5 4B', 'MMLU-Pro': '79.1', 'GPQA Diamond': '76.2', 'Descarga (Ollama)': '3.3-4.0 GB', 'Contexto': '256K', 'Mejor para': 'El mejor 4B en general' },
            { 'Modelo': 'Gemma 4 E4B', 'MMLU-Pro': '69.4', 'GPQA Diamond': '58.6', 'Descarga (Ollama)': '6.6-9.5 GB', 'Contexto': '128K', 'Mejor para': 'Multimodal, ecosistema Google' },
            { 'Modelo': 'Phi-4 Mini 3.8B', 'MMLU-Pro': '52.8', 'GPQA Diamond': '25.2', 'Descarga (Ollama)': '2.5 GB', 'Contexto': '128K', 'Mejor para': 'El más ligero de la clase 4B, MIT' },
            { 'Modelo': 'Qwen3.5 2B', 'MMLU-Pro': '55.3 / 66.5', 'GPQA Diamond': '51.6', 'Descarga (Ollama)': '2.7-3.1 GB', 'Contexto': '256K', 'Mejor para': 'Equipos de 4 GB' },
            { 'Modelo': 'Gemma 4 E2B', 'MMLU-Pro': '60.0', 'GPQA Diamond': '43.4', 'Descarga (Ollama)': '4.6-7.5 GB', 'Contexto': '128K', 'Mejor para': 'Dispositivos edge' },
            { 'Modelo': 'Qwen3.5 0.8B', 'MMLU-Pro': '29.7 / 42.3', 'GPQA Diamond': '11.9', 'Descarga (Ollama)': '1.2-1.3 GB', 'Contexto': '256K', 'Mejor para': 'El más pequeño utilizable' },
          ],
          columns: ['Modelo', 'MMLU-Pro', 'GPQA Diamond', 'Descarga (Ollama)', 'Contexto', 'Mejor para'],
          note: 'Las puntuaciones son reportadas por los proveedores en la ficha de cada modelo o en su página de Ollama y usan configuraciones de evaluación distintas; "a / b" significa modo sin razonamiento / modo con razonamiento. Tómalas como orientativas. Los tamaños de descarga son los rangos que lista Ollama e incluyen el codificador de visión cuando el modelo lo tiene.',
        },
        regionalContext: {
          id: 'regional-context',
          title: 'LLM locales pequeños por región',
          content: [
            '**UE / RGPD:** Para profesionales de la UE que ejecutan IA en hardware limitado (trabajo de campo, entornos aislados de la red, portátiles corporativos antiguos), los modelos locales pequeños pueden ejecutar la inferencia por completo en el dispositivo, sin llamadas a APIs en la nube, siempre que tu entorno de ejecución y tus aplicaciones tengan la telemetría y la sincronización desactivadas. Ejecutar Qwen3.5 4B o Phi-4 Mini en un portátil corporativo estándar mantiene todo el texto procesado en el propio equipo, lo que apoya los objetivos de minimización de datos del artículo 5 del RGPD; que un despliegue concreto cumpla la normativa sigue dependiendo de toda tu configuración. Las licencias son permisivas: Phi-4 Mini es MIT; Gemma 4 y Qwen3.5 son Apache 2.0. Las opciones de origen europeo con este tamaño son limitadas; revisa la gama actual de Mistral si el origen UE es un requisito.',
            '**Japón (METI):** Para tareas en japonés en el nivel pequeño, Qwen3.5 y Gemma 4 E4B obtienen puntuaciones MMMLU en torno a 76 en sus fichas. En un equipo limitado, prueba `ollama run qwen3.5:2b` o `ollama run qwen3.5:4b` para resumir o traducir japonés. La ventaja de velocidad de los modelos pequeños importa en el uso empresarial con hardware de oficina estándar, aunque la velocidad real depende de tu CPU y de la cuantización.',
            '**China:** Qwen3.5 (Alibaba, Apache 2.0) es la elección natural para desplegar modelos pequeños en chino. Para despliegues de IoT y edge bajo la Ley de Seguridad de Datos de China (数据安全法), `ollama run qwen3.5:2b` funciona en un dispositivo Linux con unos 4 GB de RAM y procesa el texto en el propio dispositivo sin llamadas a APIs externas; confirma por separado tus propias obligaciones de cumplimiento.',
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: '¿Cuáles son los errores comunes al ejecutar LLM locales pequeños?',
          items: [
            '**Dejar el modo de razonamiento activado en tareas simples:** los modelos Qwen3.5 razonan por defecto y gastan muchos tokens extra antes de responder. Para chat y extracción en CPU, desactívalo (`--think=false` en Ollama) y resérvalo para matemáticas y lógica.',
            '**Usar la cuantización Q8_0 en lugar de Q4_K_M:** Q8_0 requiere unas 1,7 veces la RAM de Q4_K_M para una mejora de calidad mínima a escala pequeña. En un equipo de 4 GB, Q8_0 puede provocar swap y hacer la inferencia varias veces más lenta. Usa Q4_K_M como valor predeterminado para los modelos pequeños.',
            '**Ejecutar un modelo base en lugar de la variante instruct:** los modelos base son checkpoints previos al fine-tuning que predicen el siguiente token y no siguen instrucciones. Si le preguntas "¿Cuánto es 2+2?", puede continuar la frase como un cuestionario en lugar de responder "4". Usa las etiquetas predeterminadas que se muestran en esta página, que están ajustadas para instrucciones.',
            '**Juzgar Gemma 4 por su nombre "E2B/E4B":** la etiqueta de parámetros efectivos subestima la descarga. Gemma 4 E4B ocupa 6.6-9.5 GB en Ollama; revisa el tamaño listado antes de descargarlo en un equipo de 8 GB.',
            '**Esperar la calidad de un modelo de 7B o más de uno pequeño:** los modelos pequeños manejan tareas cortas y bien definidas. Las cadenas largas de razonamiento, la redacción extensa y la generación de código matizada son notablemente más débiles que en los modelos de 7-9B. Si la calidad de la salida no es suficiente, sube a Qwen3.5 9B (6.6-7.6 GB en Ollama).',
          ],
        },
        quantizationGuide: {
          id: 'quantization-guide',
          title: 'Entendiendo la cuantización: equilibrio entre RAM y calidad',
          content: 'Con unos 4.9 bits por peso (Q4_K_M), un modelo de 3B necesita unos 1.8 GB para sus pesos; Q8_0 (unos 8.5 bits) necesita unos 3.2 GB y Q3_K_M (unos 3.9 bits) unos 1.5 GB. Son estimaciones calculadas con la fórmula, no mediciones; la caché de contexto y el entorno de ejecución se suman aparte. Q4_K_M es la opción recomendada por defecto.',
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Lecturas relacionadas',
          items: [
            '[Silicio de IA edge para LLM locales 2026](/es/power-local-llm/edge-ai-hardware-for-local-llms) -- Qué cabe realmente en un producto comercial: presupuesto de potencia, diseño térmico, julios por token, no tokens/seg de escritorio.',
            '[Mejores modelos LLM locales para principiantes](/es/local-llms/best-beginner-local-llm-models) -- recomendaciones de modelos de 7B cuando hay 8 GB de RAM disponibles y la calidad necesita subir respecto a los 4B',
            '[Ejecuta tu primer LLM local](/es/local-llms/run-first-local-llm) -- guía paso a paso para descargar y ejecutar con Ollama cualquier modelo de esta página en menos de 10 minutos',
            '[LLM local en un portátil](/es/local-llms/local-llm-on-laptop) -- gestión térmica y de batería para inferencia sostenida en hardware limitado',
            '[Cuantización de LLM explicada](/es/local-llms/llm-quantization-explained) -- por qué Q4_K_M es el valor predeterminado y cuándo considerar Q3_K_M ante restricciones extremas de RAM',
            '[Mejores LLM locales para programar](/es/local-llms/best-local-llms-for-coding) -- modelos específicos para código a escala de 7B o más cuando un modelo de 4B no basta para tareas complejas',
            '[Solución de problemas de una instalación de LLM local](/es/local-llms/troubleshooting-local-llm-setup) -- soluciona errores de memoria (OOM), inferencia lenta y fallos al cargar modelos, frecuentes en equipos con poca RAM',
            '[Mejores modelos de 7B para hardware de consumo](/es/local-llms/best-7b-models-consumer-hardware) -- los mejores modelos de 7B para hardware de consumo',
          ],
        },
        faqSection: {
          id: 'faq',
          title: 'Preguntas comunes sobre los modelos LLM locales pequeños',
          faqs: [
            {
              q: '¿Cuál es el mejor LLM pequeño para ejecutar en local?',
              a: 'Para la mayoría de las personas con 8 GB de RAM o más, el mejor LLM local pequeño en 2026 es Qwen3.5 4B (Apache 2.0, `ollama run qwen3.5:4b`): en la ficha oficial de Qwen reporta MMLU-Pro 79.1 y GPQA Diamond 76.2, por delante de Gemma 4 E4B (69.4 / 58.6) y Phi-4 Mini (52.8 / 25.2). En un equipo de 4 GB, baja a Qwen3.5 2B. Son cifras reportadas por los propios proveedores con configuraciones de evaluación distintas, así que toma las diferencias como orientativas y no como exactas.',
            },
            {
              q: '¿Cuál es el mejor modelo de 4B?',
              a: 'Qwen3.5 4B es el modelo de la clase 4B más fuerte de esta comparación según los benchmarks de razonamiento reportados por el proveedor, y además tiene una ventana de contexto de 256K y una descarga de unos 3.3-4.0 GB en Ollama. Gemma 4 E4B (4.5B de parámetros efectivos, unos 8B contando los embeddings) es el rival más cercano y la mejor opción si prefieres el ecosistema de Google, pero su descarga en Ollama es de 6.6-9.5 GB. Phi-4 Mini 3.8B es el más ligero, con 2.5 GB y licencia MIT, pero queda por detrás de ambos en los benchmarks de razonamiento.',
            },
            {
              q: '¿Cuál es el LLM más pequeño que puedes ejecutar en local?',
              a: 'Entre los modelos que vale la pena ejecutar, Qwen3.5 0.8B es el más pequeño de esta comparación: una descarga de 1.2-1.3 GB en Ollama con una ventana de contexto de 256K. Sirve para clasificación, extracción de palabras clave y reescrituras cortas, pero su MMLU-Pro de 29.7 (sin razonamiento), reportado por el proveedor, indica que fallará en cualquier tarea de varios pasos. Existen modelos aún más pequeños, pero por debajo de aproximadamente 1B de parámetros el texto deja de mantenerse coherente a lo largo de unas pocas frases, así que funcionan mejor como autocompletado que como asistente.',
            },
            {
              q: '¿Cuál es el LLM local más pequeño que da resultados útiles?',
              a: 'Alrededor de los 2B de parámetros es donde la salida se vuelve fiable para resumir, responder preguntas sencillas y reescribir. Qwen3.5 2B (descarga de 2.7-3.1 GB) es el modelo más pequeño de esta lista que usaríamos para trabajo real; Qwen3.5 0.8B es el mínimo en cuanto a hardware, no en cuanto a calidad. Si puedes dedicar 4 GB o más, un modelo de 4B supone un gran salto en coherencia con muy poca memoria adicional.',
            },
            {
              q: '¿Puede un modelo pequeño ejecutarse en un teléfono?',
              a: 'Sí. Qwen describe los modelos Qwen3.5 de 0.8B y 2B como diseñados para dispositivos edge, y Google posiciona Gemma 4 E2B y E4B para teléfonos y portátiles. Ollama y LM Studio no funcionan en iOS ni en Android, así que en el móvil necesitas otra aplicación o framework, y la velocidad real depende mucho del chip del teléfono y del runtime. Consulta la lista de modelos de la propia aplicación antes de descargar.',
            },
            {
              q: '¿Son buenos los modelos pequeños para resumir?',
              a: 'Sí: resumir es uno de sus casos de uso más sólidos. Los seis modelos de esta lista tienen una ventana de contexto de 128K tokens o más, así que la longitud del documento rara vez es el límite; el límite es lo bien que el modelo sigue las instrucciones a lo largo de una entrada extensa. Qwen3.5 4B y Gemma 4 E4B son los más fiables; con los modelos de 0.8B, mantén las entradas cortas y las salidas simples.',
            },
            {
              q: '¿Cuánto más rápido es un modelo de 2B que uno de 7B con el mismo hardware?',
              a: 'Por cálculo, un modelo 2B en Q4_K_M tiene unos 1.2 GB de pesos frente a unos 4.3 GB de uno de 7B, así que cuando el límite es el ancho de banda de memoria puede ser hasta unas 3,5 veces más rápido (estimación, no medición). En CPU es notablemente más rápido, aunque la proporción depende mucho del hardware y de la cuantización: las cifras de Google para Gemma 4 E2B muestran ~7.6 tok/seg de decodificación en una Raspberry Pi 5, mientras que los informes independientes en CPU x86 van de 8 a 48 tok/seg según el nivel de cuantización. En una GPU, la ventaja de velocidad se reduce porque el rendimiento de la GPU depende menos del tamaño del modelo. Consulta benchmarks actuales para tu hardware concreto en lugar de asumir un multiplicador fijo.',
            },
            {
              q: '¿Los modelos pequeños admiten llamadas a funciones?',
              a: 'Algunos sí. La ficha de Qwen3.5 indica que la familia destaca en el uso de herramientas (tool calling), y Gemma 4 E4B reporta una puntuación agéntica Tau2 de 42.2% en la ficha de Google (E2B: 24.5%), así que E4B es la opción más segura de las dos para usar herramientas. Revisa la documentación de cada modelo antes de montar un pipeline que dependa de salida estructurada, ya que el soporte varía según la versión y el runtime.',
            },
            {
              q: '¿Qué modelo pequeño es mejor para idiomas distintos del inglés?',
              a: 'Qwen3.5 4B y Gemma 4 E4B están prácticamente empatados en el benchmark multilingüe MMMLU (76.1 frente a 76.6 en sus fichas), y ambos están claramente por encima de los modelos de la clase 2B. Para chino, japonés, coreano o árabe en un equipo de 4 GB, Qwen3.5 2B es la opción práctica. Consulta la [comparación multilingüe Qwen vs Llama vs Mistral](/es/local-llms/qwen-vs-llama-vs-mistral) para una comparación de idiomas más amplia.',
            },
            {
              q: '¿Debo usar el modo de razonamiento en un modelo pequeño?',
              a: 'Normalmente no, en tareas sencillas. Los modelos Qwen3.5 razonan por defecto, lo que gasta muchos tokens extra antes de responder y resulta lento en CPU. Para chat, reescritura y extracción, desactiva el razonamiento (en Ollama: `ollama run qwen3.5:4b --think=false`); actívalo solo para matemáticas, lógica o problemas de varios pasos donde la precisión importa más que la velocidad.',
            },
            {
              q: '¿Sigue valiendo la pena usar Llama 3.2?',
              a: 'Ya no figura en esta clasificación. Llama 3.2 1B y 3B (2024) son más antiguos que todos los modelos de esta página, y los modelos más nuevos de 2B-4B que aparecen arriba son más capaces con un tamaño similar. Llama 3.2 sigue siendo útil si una herramienta o un fine-tune del que dependes está construido a su alrededor.',
            },
            {
              q: '¿Cuánta RAM necesita un modelo de 4B?',
              a: 'Calcula unos 4-5 GB libres para un modelo de 4B con cuantización de 4 bits (Ollama lista Qwen3.5 4B en 3.3-4.0 GB y Phi-4 Mini en 2.5 GB), más espacio para la ventana de contexto y tu sistema operativo. Un equipo de 8 GB va cómodo; uno de 4 GB, no. Gemma 4 E4B es la excepción: su descarga listada es de 6.6-9.5 GB, así que necesita un equipo de 12-16 GB para usarse con comodidad.',
            },
            {
              q: '¿Puedo ejecutar dos modelos pequeños al mismo tiempo?',
              a: 'Sí, si la RAM total lo permite. Dos modelos de la clase 2B con Q4_K_M usan en conjunto unos 6 GB, algo factible en un equipo de 8 GB con un sistema operativo ligero. Ollama puede mantener varios modelos cargados según tu configuración y la memoria disponible, o puedes ejecutar dos instancias de Ollama en puertos distintos (OLLAMA_HOST=:11434 y OLLAMA_HOST=:11435). Esto resulta útil para probar salidas en paralelo (A/B).',
            },
            {
              q: '¿Funcionan los modelos pequeños para RAG (generación aumentada por recuperación)?',
              a: 'Sí, para RAG sencillo. Qwen3.5 4B y Phi-4 Mini pueden responder preguntas sobre fragmentos de documentos recuperados de forma fiable. Para RAG sobre bases de conocimiento grandes que requieren razonamiento de varios saltos, los modelos de 7B o más rinden con más consistencia. La función LocalDocs de GPT4All ejecuta un modelo pequeño para preguntas y respuestas sobre documentos y funciona bien con colecciones personales de documentos.',
            },
            {
              q: '¿Cuál es el mejor LLM pequeño para programar?',
              a: 'Para 6 GB de RAM, la elección de esta página para razonamiento en inglés y ayuda con código es Phi-4 Mini 3.8B (`ollama run phi4-mini`). Los modelos de unos 4B sirven para código básico y para explicar fragmentos; la generación de código extensa o matizada es claramente más débil que con modelos de 7-9B. Para tareas mayores, consulta [los mejores LLM locales para programar](/es/local-llms/best-local-llms-for-coding).',
            },
            {
              q: '¿Existe ya un modelo pequeño de Qwen4 para equipos de 8 GB?',
              a: 'No a fecha de esta actualización. El [repositorio oficial de Qwen4](https://github.com/QwenLM/Qwen4) enumera Qwen4-35B-A3B (añadido el 4 de diciembre de 2026) como único modelo Qwen4 abierto, y es demasiado grande para un equipo de 8 GB. Hasta que Qwen publique pesos de Qwen4 más pequeños, las opciones de esta página siguen siendo la elección práctica. PromptQuorum no ha probado Qwen4.',
            },
            {
              q: '¿Es Qwen4-35B-A3B un modelo pequeño porque solo activa 3B de parámetros?',
              a: 'No. Un modelo de mezcla de expertos calcula con unos 3B de parámetros activos por token, pero los 35B de parámetros deben seguir cargados en memoria. Por cálculo, 35 mil millones de pesos a unos 4.9 bits cada uno suman unos 21 GB antes de la caché de contexto, así que apunta a equipos de la clase de 24 GB y no a los de 8 GB. La fórmula está en [cuantización de LLM explicada](/es/local-llms/llm-quantization-explained).',
            },
            {
              q: '¿Cómo estimo antes de descargar si un modelo pequeño cabe en mi RAM?',
              a: 'Multiplica el número de parámetros por los bits por peso y divide entre 8. Un modelo de 4B a unos 4.9 bits por peso (Q4_K_M) necesita unos 2.4 GB solo para los pesos. Suma la caché de contexto y la sobrecarga de ejecución; la descarga real en la biblioteca de Ollama es mayor porque algunos archivos incluyen también embeddings o partes de visión. Los detalles están en [cuantización de LLM explicada](/es/local-llms/llm-quantization-explained).',
            },
          ],
        },
        sources: {
          id: 'sources',
          title: 'Fuentes',
          items: [
            'Fichas de modelo de Qwen3.5-4B, -2B y -0.8B -- huggingface.co/Qwen/Qwen3.5-4B (benchmarks, licencia, longitud de contexto)',
            'Biblioteca de Ollama: qwen3.5 -- ollama.com/library/qwen3.5 (etiquetas, tamaños de descarga, contexto)',
            'Ficha del modelo Google Gemma 4 -- huggingface.co/google/gemma-4-E4B-it (benchmarks de E2B y E4B, licencia)',
            'Biblioteca de Ollama: gemma4 -- ollama.com/library/gemma4 (etiquetas, tamaños de descarga, tabla de benchmarks)',
            'Ficha del modelo Microsoft Phi-4-mini-instruct -- huggingface.co/microsoft/Phi-4-mini-instruct (MMLU, MMLU-Pro, GPQA, licencia)',
            'Biblioteca de Ollama: phi4-mini -- ollama.com/library/phi4-mini (tamaño de descarga, contexto)',
            'Repositorio oficial de Qwen4 -- github.com/QwenLM/Qwen4 (lista de modelos abiertos y novedades)',
          ],
        },
      },
    },
    ar: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      theme: 'Best Models',
      title: 'أفضل نماذج ⁨LLM⁩ المحلية الصغيرة ⁨2026⁩: أفضل نماذج ⁨4B⁩ وأصغر نموذج للتشغيل محليًا',
      last_full_refresh: '2026-12-12',
      dateModified: '2026-12-12',
      next_refresh_due: '2027-06-12',
      current_models_mentioned: ['Qwen3.5 4B', 'Gemma 4 E4B', 'Phi-4 Mini 3.8B', 'Qwen3.5 2B', 'Gemma 4 E2B', 'Qwen3.5 0.8B'],
      seoTitle: 'أفضل ⁨LLM⁩ محلي صغير ⁨2026⁩: نماذج ⁨4B⁩ وأصغر نموذج',
      intro: 'أفضل نموذج LLM محلي صغير في 2026 هو Qwen3.5 4B للأجهزة التي تبلغ ذاكرتها RAM سعة 8 GB أو أكثر، يليه Gemma 4 E4B (متعدد الوسائط من Google) وMicrosoft Phi-4 Mini 3.8B (الأخف بحجم 2.5 GB). وللأجهزة ذات 4 GB فإن Qwen3.5 2B هو الأنسب، أما Qwen3.5 0.8B (نحو 1.2 GB) فهو أصغر نموذج يستحق التشغيل محليًا. الدرجات مُبلَّغ عنها من الجهات المطوّرة وتعتمد إعدادات تقييم مختلفة، فاعتبر المقارنات استرشادية؛ وتحلّ هذه الصفحة محل الترشيحات الأقدم لـ Qwen2.5 3B وLlama 3.2 التي تجاوزتها نماذج 2B-4B الأحدث.',
      metaDescription: 'أفضل نماذج ⁨LLM⁩ المحلية الصغيرة ⁨2026⁩: ترتيب ⁨Qwen3.5 4B⁩ و⁨Gemma 4 E4B⁩ و⁨Phi-4 Mini⁩، وأصغر النماذج (⁨0.8B-2B⁩) لذاكرة ⁨4-8 GB⁩.',
      heroImage: '/images/small-local-llm-models-performance-tier-hero-ar.webp',
      publishDate: '2026-04-04',
      leadAnswerBlock: '**أفضل نموذج LLM محلي صغير في 2026 هو Qwen3.5 4B للأجهزة ذات 8 GB؛ ويناسب Qwen3.5 2B أجهزة 4 GB، أما Qwen3.5 0.8B فهو أصغر نموذج يستحق التشغيل.**',
      audience: 'المبتدئون الذين يشغّلون أول نموذج LLM محلي على عتاد استهلاكي',
      readTime: '8 دقائق قراءة',
      educationalLevel: 'Beginner',
      primaryTerm: 'نموذج LLM محلي صغير',
      toc: [
        { label: 'النقاط الرئيسية', anchor: '#key-takeaways' },
        { label: 'ما هو نموذج LLM المحلي "الصغير"؟', anchor: '#what-is-small-llm' },
        { label: 'أي نموذج يجب أن تستخدم؟', anchor: '#model-selection-guide' },
        { label: '#1 Qwen3.5 4B -- أفضل نموذج صغير بشكل عام', anchor: '#qwen3-5-4b' },
        { label: '#2 Gemma 4 E4B -- أفضل نموذج 4B متعدد الوسائط', anchor: '#gemma-4-e4b' },
        { label: '#3 Phi-4 Mini 3.8B -- الأخف في فئة 4B', anchor: '#phi-4-mini' },
        { label: '#4 Qwen3.5 2B -- الأفضل لأجهزة 4 GB', anchor: '#qwen3-5-2b' },
        { label: '#5 Gemma 4 E2B -- خيار الأجهزة الطرفية', anchor: '#gemma-4-e2b' },
        { label: '#6 Qwen3.5 0.8B -- أصغر نموذج قابل للاستخدام', anchor: '#qwen3-5-0-8b' },
        { label: 'جدول مقارنة كامل', anchor: '#comparison-table' },
        { label: 'دليل التكميم', anchor: '#quantization-guide' },
        { label: 'السياق الإقليمي', anchor: '#regional-context' },
        { label: 'أخطاء شائعة', anchor: '#common-mistakes' },
        { label: 'قراءات ذات صلة', anchor: '#related-reading' },
        { label: 'الأسئلة الشائعة', anchor: '#faq' },
        { label: 'المصادر', anchor: '#sources' },
      ],
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'أفضل نماذج LLM المحلية الصغيرة 2026: أفضل نماذج 4B وأصغر نموذج للتشغيل محليًا',
        description: 'أفضل نموذج LLM محلي صغير في 2026 هو Qwen3.5 4B للأجهزة ذات 8 GB؛ ويناسب Qwen3.5 2B أجهزة 4 GB، أما Qwen3.5 0.8B فهو أصغر نموذج يستحق التشغيل.',
        datePublished: '2026-04-04',
        dateModified: '2026-12-12',
        'url': 'https://www.promptquorum.com/ar/local-llms/small-local-llm-models',
        'author': { '@type': 'Person', 'name': 'Hans Kuepper', 'sameAs': 'https://www.linkedin.com/in/hanskuepper/' },
        publisher: { '@type': 'Organization', 'name': 'PromptQuorum', 'url': 'https://www.promptquorum.com' },
        inLanguage: 'ar',
        proficiencyLevel: 'Beginner',
        about: [
          { '@type': 'Thing', name: 'نموذج LLM محلي صغير' },
          { '@type': 'Thing', name: 'Qwen3.5 4B' },
          { '@type': 'Thing', name: 'Gemma 4 E4B' },
          { '@type': 'Thing', name: 'Phi-4 Mini' },
          { '@type': 'Thing', name: 'الاستدلال بذاكرة RAM منخفضة' },
        ],
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
      },
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'أفضل نماذج LLM المحلية الصغيرة 2026',
        numberOfItems: 6,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Qwen3.5 4B', description: 'MMLU-Pro 79.1 وGPQA Diamond 76.2 (مُبلَّغ عنها من الجهة المطوّرة). 3.3-4.0 GB على Ollama. سياق 256K. Apache 2.0. أفضل نموذج صغير بشكل عام. ollama run qwen3.5:4b' },
          { '@type': 'ListItem', position: 2, name: 'Gemma 4 E4B', description: 'MMLU Pro 69.4% وLiveCodeBench v6 52.0% وGPQA Diamond 58.6%. 6.6-9.5 GB على Ollama. سياق 128K. Apache 2.0. ollama pull gemma4:e4b' },
          { '@type': 'ListItem', position: 3, name: 'Phi-4 Mini 3.8B', description: 'MMLU 67.3% وMMLU-Pro 52.8%. 2.5 GB على Ollama. سياق 128K. MIT. أخف نموذج في فئة 4B. ollama run phi4-mini' },
          { '@type': 'ListItem', position: 4, name: 'Qwen3.5 2B', description: 'MMLU-Pro 55.3 (بدون تفكير) / 66.5 (مع التفكير). 2.7-3.1 GB على Ollama. سياق 256K. الأفضل لأجهزة 4 GB. ollama run qwen3.5:2b' },
          { '@type': 'ListItem', position: 5, name: 'Gemma 4 E2B', description: 'MMLU Pro 60.0% وLiveCodeBench v6 44.0% وGPQA Diamond 43.4%. 4.6-7.5 GB على Ollama. سياق 128K. ollama pull gemma4:e2b' },
          { '@type': 'ListItem', position: 6, name: 'Qwen3.5 0.8B', description: 'MMLU-Pro 29.7 (بدون تفكير). 1.2-1.3 GB على Ollama. سياق 256K. أصغر نموذج يستحق التشغيل. ollama run qwen3.5:0.8b' },
        ],
      },
      faqSchema: {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        inLanguage: 'ar',
        mainEntity: [
          {
            '@type': 'Question',
            'name': 'ما أفضل نموذج LLM صغير للتشغيل محليًا؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'لمعظم المستخدمين الذين تبلغ ذاكرتهم RAM سعة 8 GB أو أكثر، أفضل نموذج LLM محلي صغير في 2026 هو Qwen3.5 4B (Apache 2.0، `ollama run qwen3.5:4b`): فبحسب بطاقة النموذج الرسمية من Qwen يسجّل MMLU-Pro 79.1 وGPQA Diamond 76.2، متقدمًا على Gemma 4 E4B (69.4 / 58.6) وPhi-4 Mini (52.8 / 25.2). وعلى جهاز بذاكرة 4 GB انتقل إلى Qwen3.5 2B. هذه أرقام مُبلَّغ عنها من الجهات المطوّرة وبإعدادات تقييم مختلفة، لذا اعتبر الفروق استرشادية لا دقيقة.',
            },
          },
          {
            '@type': 'Question',
            'name': 'ما أفضل نموذج 4B؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'يُعد Qwen3.5 4B أقوى نموذج في فئة 4B ضمن هذه المقارنة بحسب معايير الاستدلال المُبلَّغ عنها من الجهة المطوّرة، كما يوفّر نافذة سياق 256K وحجم تنزيل نحو 3.3-4.0 GB على Ollama. أما Gemma 4 E4B (4.5B معامل فعّال، ونحو 8B مع التضمينات) فهو المنافس الأقرب والخيار الأفضل إن أردت منظومة Google، لكن تنزيله على Ollama يبلغ 6.6-9.5 GB. وPhi-4 Mini 3.8B هو الأخف بحجم 2.5 GB وبترخيص MIT، لكنه يتأخر عن النموذجين في معايير الاستدلال.',
            },
          },
          {
            '@type': 'Question',
            'name': 'ما أصغر نموذج LLM يمكنك تشغيله محليًا؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'من بين النماذج التي تستحق التشغيل، يُعد Qwen3.5 0.8B الأصغر في هذه المقارنة -- تنزيل بحجم 1.2-1.3 GB على Ollama مع نافذة سياق 256K. وهو مناسب للتصنيف واستخراج الكلمات المفتاحية وإعادة الصياغة القصيرة، لكن MMLU-Pro المُبلَّغ عنه من الجهة المطوّرة (29.7 بدون تفكير) يدل على أنه سيخفق في أي مهمة متعددة الخطوات. توجد نماذج أصغر، لكن دون نحو 1B معامل يفقد النص تماسكه بعد بضع جمل، لذا تصلح للإكمال التلقائي أكثر من كونها مساعدًا.',
            },
          },
          {
            '@type': 'Question',
            'name': 'ما أصغر نموذج LLM محلي ينتج مخرجات مفيدة؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'عند نحو 2B معامل تصبح المخرجات موثوقة للتلخيص والأسئلة والأجوبة البسيطة وإعادة الصياغة. يُعد Qwen3.5 2B (تنزيل 2.7-3.1 GB) أصغر نموذج هنا نستخدمه في العمل الفعلي؛ أما Qwen3.5 0.8B فهو الحد الأدنى للعتاد لا للجودة. وإن استطعت تخصيص 4 GB أو أكثر، فإن نموذج 4B يمثل قفزة كبيرة في التماسك مقابل زيادة طفيفة في الذاكرة.',
            },
          },
          {
            '@type': 'Question',
            'name': 'هل يمكن لنموذج صغير العمل على هاتف؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'نعم. تصف Qwen نموذجي Qwen3.5 0.8B و2B بأنهما مصمَّمان للأجهزة الطرفية، وتضع Google نموذجي Gemma 4 E2B وE4B للهواتف والحواسيب المحمولة. لا يعمل Ollama وLM Studio على iOS أو Android، لذا يتطلب المحمول تطبيقًا أو إطار عمل منفصلًا، وتعتمد السرعة الفعلية بشدة على شريحة الهاتف وبيئة التشغيل. راجع قائمة النماذج في التطبيق نفسه قبل التنزيل.',
            },
          },
          {
            '@type': 'Question',
            'name': 'هل النماذج الصغيرة جيدة للتلخيص؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'نعم -- التلخيص أحد أقوى حالات استخدامها. تملك النماذج الستة هنا نافذة سياق بحجم 128K token أو أكثر، فنادرًا ما يكون طول المستند هو القيد؛ القيد هو مدى اتباع النموذج للتعليمات عبر مُدخل طويل. يُعد Qwen3.5 4B وGemma 4 E4B الأكثر موثوقية؛ ومع نماذج 0.8B أبقِ المدخلات قصيرة والمخرجات بسيطة.',
            },
          },
          {
            '@type': 'Question',
            'name': 'كم أسرع نموذج 2B من نموذج 7B على العتاد نفسه؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'حسابيًا، تبلغ أوزان نموذج 2B بصيغة Q4_K_M نحو 1.2 GB مقابل نحو 4.3 GB لنموذج 7B، لذا حين يكون عرض نطاق الذاكرة هو القيد قد يكون أسرع بما يصل إلى نحو 3.5 مرات (تقدير وليس قياسًا). أسرع بشكل ملحوظ على CPU، لكن النسبة تعتمد بشدة على العتاد والتكميم -- فأرقام Google نفسها لـ Gemma 4 E2B تُظهر نحو 7.6 tok/ثانية (فك الترميز) على Raspberry Pi 5، بينما تتراوح تقارير مستقلة على معالجات x86 بين 8 و48 tok/ثانية بحسب مستوى التكميم. وعلى GPU يتقلّص فارق السرعة لأن أداء GPU أقل تقييدًا بحجم النموذج. راجع اختبارات الأداء الحالية لعتادك تحديدًا بدلًا من افتراض مضاعف ثابت.',
            },
          },
          {
            '@type': 'Question',
            'name': 'هل تدعم النماذج الصغيرة استدعاء الدوال؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'بعضها نعم. تذكر بطاقة نموذج Qwen3.5 من Qwen أن العائلة تتفوق في استدعاء الأدوات، ويسجّل Gemma 4 E4B درجة وكيلية Tau2 قدرها 42.2% على بطاقة Google (و24.5% لـ E2B)، لذا فإن E4B هو الخيار الأكثر أمانًا بين الاثنين لاستخدام الأدوات. راجع وثائق كل نموذج قبل بناء مسار يعتمد على مخرجات منظّمة، لأن الدعم يختلف بحسب الإصدار وبيئة التشغيل.',
            },
          },
          {
            '@type': 'Question',
            'name': 'أي نموذج صغير أفضل للغات غير الإنجليزية؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'يتعادل Qwen3.5 4B وGemma 4 E4B عمليًا في معيار MMMLU متعدد اللغات (76.1 مقابل 76.6 على بطاقتيهما)، وكلاهما متقدم بوضوح على نماذج فئة 2B. وللصينية واليابانية والكورية والعربية على جهاز بذاكرة 4 GB، يُعد Qwen3.5 2B الخيار العملي. راجع [مقارنة Qwen vs Llama vs Mistral متعددة اللغات](/ar/local-llms/qwen-vs-llama-vs-mistral) لمقارنة أوسع للغات.',
            },
          },
          {
            '@type': 'Question',
            'name': 'هل أستخدم وضع التفكير مع نموذج صغير؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'عادةً لا في المهام البسيطة. تفكّر نماذج Qwen3.5 افتراضيًا، فتستهلك token إضافية كثيرة قبل الإجابة وتبدو بطيئة على CPU. للدردشة وإعادة الصياغة والاستخراج، أوقف التفكير (في Ollama: `ollama run qwen3.5:4b --think=false`)؛ ولا تفعّله إلا للرياضيات والمنطق والمسائل متعددة الخطوات حيث تهم الدقة أكثر من السرعة.',
            },
          },
          {
            '@type': 'Question',
            'name': 'هل ما زال Llama 3.2 يستحق الاستخدام؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'لم يعد مُرتَّبًا هنا. فنموذجا Llama 3.2 1B و3B (2024) أقدم من كل نموذج في هذه الصفحة، والنماذج الأحدث بحجم 2B-4B أعلاه أكثر قدرة بحجم مماثل. يبقى Llama 3.2 مفيدًا إن كانت أداة أو نسخة مضبوطة تعتمد عليها مبنية حوله.',
            },
          },
          {
            '@type': 'Question',
            'name': 'كم RAM يحتاج نموذج 4B؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'خطّط لنحو 4-5 GB متاحة لنموذج 4B بتكميم 4 بت -- يُدرج Ollama نموذج Qwen3.5 4B بحجم 3.3-4.0 GB وPhi-4 Mini بحجم 2.5 GB -- إضافةً إلى مساحة لنافذة السياق ونظام التشغيل. جهاز 8 GB مريح؛ و4 GB غير كافٍ. أما Gemma 4 E4B فهو الاستثناء: حجم تنزيله المُدرج 6.6-9.5 GB، فيحتاج إلى جهاز بذاكرة 12-16 GB لاستخدام مريح.',
            },
          },
          {
            '@type': 'Question',
            'name': 'هل يمكنني تشغيل نموذجين صغيرين في الوقت نفسه؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'نعم، إذا سمحت RAM الإجمالية. نموذجان من فئة 2B بتكميم Q4_K_M يستخدمان نحو 6 GB مجتمعين -- ممكن على جهاز بذاكرة 8 GB بنظام تشغيل خفيف. يستطيع Ollama إبقاء عدة نماذج محمّلة بحسب إعداداتك والذاكرة المتاحة، أو يمكنك تشغيل نسختين من Ollama على منفذين مختلفين (OLLAMA_HOST=:11434 وOLLAMA_HOST=:11435). هذا مفيد لاختبار A/B للمخرجات.',
            },
          },
          {
            '@type': 'Question',
            'name': 'هل تصلح النماذج الصغيرة لـ RAG (التوليد المعزّز بالاسترجاع)؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'نعم لـ RAG البسيط. يستطيع Qwen3.5 4B وPhi-4 Mini الإجابة عن أسئلة حول مقاطع مستندات مُسترجعة بشكل موثوق. أما RAG على قواعد معرفة كبيرة تتطلب استدلالًا متعدد القفزات، فتؤدي نماذج 7B أو أكبر بثبات أعلى. تشغّل ميزة LocalDocs في GPT4All نموذجًا صغيرًا للأسئلة والأجوبة عن المستندات وتعمل جيدًا لمجموعات المستندات الشخصية.',
            },
          },
          {
            '@type': 'Question',
            name: 'ما أفضل نموذج لغوي صغير للبرمجة؟',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'لذاكرة 6 GB، اختيار هذه الصفحة للاستدلال بالإنجليزية والمساعدة في البرمجة هو Phi-4 Mini 3.8B (`ollama run phi4-mini`). تتولى النماذج بحجم 4B تقريباً البرمجة الأساسية وشرح المقاطع البرمجية، أما توليد الشيفرة الواسع أو الدقيق فأضعف بوضوح من نماذج 7-9B. للمهام الأكبر راجع [أفضل النماذج المحلية للبرمجة](/ar/local-llms/best-local-llms-for-coding).',
            },
          },
          {
            '@type': 'Question',
            name: 'هل يوجد نموذج Qwen4 صغير لأجهزة 8 GB حتى الآن؟',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'ليس حتى وقت هذا التحديث. يسرد [مستودع Qwen4 الرسمي](https://github.com/QwenLM/Qwen4) النموذج Qwen4-35B-A3B (أُضيف في 4 ديسمبر 2026) بوصفه النموذج المفتوح الوحيد من Qwen4، وهو أكبر بكثير من أن يناسب جهازاً بسعة 8 GB. إلى أن تنشر Qwen أوزان Qwen4 أصغر، تبقى اختيارات هذه الصفحة هي الخيار العملي. لم تختبر PromptQuorum نموذج Qwen4.',
            },
          },
          {
            '@type': 'Question',
            name: 'هل Qwen4-35B-A3B نموذج صغير لأنه ينشّط 3B معامل فقط؟',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'لا. يحسب نموذج مزيج الخبراء بنحو 3B معامل نشط لكل رمز، لكن جميع معاملاته البالغة 35B يجب أن تبقى في الذاكرة. حسابياً، 35 مليار وزن بنحو 4.9 بت لكل وزن تعادل نحو 21 GB قبل ذاكرة السياق، لذا فهو موجّه لأجهزة فئة 24 GB لا 8 GB. الصيغة في [شرح تكميم LLM](/ar/local-llms/llm-quantization-explained).',
            },
          },
          {
            '@type': 'Question',
            name: 'كيف أقدّر قبل التنزيل ما إذا كان نموذج صغير سيتسع في ذاكرتي؟',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'اضرب عدد المعاملات في عدد البتات لكل وزن ثم اقسم على 8. نموذج 4B بنحو 4.9 بت لكل وزن (Q4_K_M) يحتاج إلى نحو 2.4 GB للأوزان وحدها. أضف ذاكرة السياق وكلفة التشغيل؛ ويكون التنزيل الفعلي في مكتبة Ollama أكبر لأن بعض الملفات تتضمن أيضاً التضمينات أو أجزاء الرؤية. التفاصيل في [شرح تكميم LLM](/ar/local-llms/llm-quantization-explained).',
            },
          },
        ],
      },
      sections: {
        tldr: {
          id: 'key-takeaways',
          isTldr: true,
          snippetBlocks: [
            { type: 'one-sentence', text: 'أفضل نموذج LLM محلي صغير في 2026 هو Qwen3.5 4B للأجهزة ذات ذاكرة RAM بسعة 8 GB، وGemma 4 E4B إن أردت نموذج Google متعدد الوسائط من فئة 4B، وPhi-4 Mini 3.8B لأخف بصمة (2.5 GB)، وQwen3.5 2B أو 0.8B عندما تكون RAM هي القيد الحاسم.' },
            { type: 'plain-terms', text: 'إذا كان حاسوبك يمتلك 4-8 GB من RAM، فلا يزال بإمكانك تشغيل نموذج ذكاء اصطناعي كفء محليًا -- عليك فقط اختيار نموذج صغير. النماذج بحجم نحو 4 مليارات معامل تتعامل الآن جيدًا مع التلخيص والأسئلة والأجوبة وإعادة الصياغة والبرمجة الأساسية. أما النماذج الأقل من 2 مليار فهي الأصغر التي يمكن تشغيلها بفائدة، لكنها لا تتقن إلا المهام البسيطة والقصيرة.' },
          ],
          items: [
            '**أفضل نموذج صغير بشكل عام (فئة 4B):** Qwen3.5 4B -- MMLU-Pro 79.1 وGPQA Diamond 76.2 وسياق 256K و3.3-4.0 GB على Ollama وترخيص Apache 2.0.',
            '**أفضل بديل في فئة 4B:** Gemma 4 E4B -- MMLU-Pro 69.4 ومتعدد الوسائط وسياق 128K؛ أثقل في التخزين وRAM (6.6-9.5 GB على Ollama).',
            '**الأخف في فئة 4B:** Phi-4 Mini 3.8B -- 2.5 GB وسياق 128K وترخيص MIT وMMLU 67.3.',
            '**الأفضل لأجهزة 4 GB:** Qwen3.5 2B -- 2.7-3.1 GB وسياق 256K، ويعمل حيث لا تعمل نماذج 4B.',
            '**أصغر نموذج يستحق التشغيل:** Qwen3.5 0.8B -- 1.2-1.3 GB، للتصنيف وإعادة الصياغة القصيرة فقط.',
          ],
        },
        whatIsSmall: {
          id: 'what-is-small-llm',
          title: 'ما هو نموذج LLM المحلي "الصغير" ومتى تستخدمه؟',
          content: [
            '**نموذج LLM المحلي الصغير هو عادةً نموذج بنحو 4 مليارات معامل أو أقل.** عند تكميم 4 بت يبلغ حجم تنزيل هذه النماذج نحو 1-4 GB تقريبًا (باستثناء تصميم المعاملات الفعّالة في Gemma 4، انظر أدناه) -- وهو ضمن حدود الحواسيب المحمولة الاقتصادية ذات الذاكرة الإجمالية 4-8 GB.',
            'تناسب النماذج الصغيرة التلخيص والأسئلة والأجوبة البسيطة وشرح مقاطع الشيفرة والترجمات القصيرة وإعادة الصياغة والتصنيف. ولا تناسب سلاسل الاستدلال الطويلة متعددة الخطوات، ولا توليد الشيفرة على نطاق واسع، ولا الكتابة الطويلة المتماسكة.',
            'ما زالت فجوة الجودة بين نموذج 4B ونموذج 7-9B حقيقية. إن كان جهازك يملك 8 GB أو أكثر مع هامش، فإن نموذج 7-9B مثل Qwen3.5 9B (6.6-7.6 GB على Ollama) هو عادةً الخيار الأفضل. راجع [أفضل نماذج LLM المحلية للمبتدئين](/ar/local-llms/best-beginner-local-llm-models) لتوصيات نماذج 7B.',
          ],
        },
        modelSelectionGuide: {
          id: 'model-selection-guide',
          title: 'أي نموذج صغير يجب أن تستخدم؟ دليل قرار سريع',
          items: [
            '**8 GB RAM أو أكثر وتريد أفضل جودة:** Qwen3.5 4B (`ollama run qwen3.5:4b`).',
            '**تريد الصور والنص في نموذج واحد ولديك 12 GB أو أكثر:** Gemma 4 E4B (`ollama pull gemma4:e4b`).',
            '**6 GB RAM ومساعدة في الاستدلال أو البرمجة بالإنجليزية:** Phi-4 Mini 3.8B (`ollama run phi4-mini`).',
            '**4 GB RAM، أو نصوص بغير الإنجليزية:** Qwen3.5 2B (`ollama run qwen3.5:2b`).',
            '**أقل من 3 GB RAM متاحة، أو جهاز من فئة Raspberry Pi:** Qwen3.5 0.8B (`ollama run qwen3.5:0.8b`) مع قبول حدوده.',
          ],
        },
        qwen35_4b: {
          id: 'qwen3-5-4b',
          title: 'Qwen3.5 4B -- أفضل نموذج صغير بشكل عام (أفضل نموذج 4B)',
          content: [
            '**Qwen3.5 4B هو أقوى نموذج في فئة 4B ضمن هذه المقارنة، بدرجات MMLU-Pro 79.1 وGPQA Diamond 76.2 وLiveCodeBench v6 55.8 على بطاقة النموذج الرسمية من Qwen.** صدر ضمن سلسلة Qwen3.5 Small في أوائل 2026 بترخيص Apache 2.0، ويقبل النصوص والصور، ويدعم استدعاء الأدوات، وله نافذة سياق أصلية من 262,144 token.',
            'أمران يجب معرفتهما. أولًا، تفكّر نماذج Qwen3.5 افتراضيًا، ما يحسّن الاستدلال لكنه بطيء على CPU -- أوقف التفكير للمهام البسيطة. ثانيًا، لا تذكر بطاقة النموذج أي وضع تستخدمه المعايير الرئيسية، كما يختلف إعداد التقييم لدى Qwen عن إعداد Google وMicrosoft، لذا قارن الأرقام بشكل استرشادي لا رقمًا برقم.',
          ],
          rows: [
            { 'المواصفة': 'MMLU-Pro', 'القيمة': '79.1 (مُبلَّغ عنه من الجهة المطوّرة)' },
            { 'المواصفة': 'GPQA Diamond', 'القيمة': '76.2 (مُبلَّغ عنه من الجهة المطوّرة)' },
            { 'المواصفة': 'LiveCodeBench v6', 'القيمة': '55.8 (مُبلَّغ عنه من الجهة المطوّرة)' },
            { 'المواصفة': 'حجم التنزيل (Ollama)', 'القيمة': '3.3-4.0 GB' },
            { 'المواصفة': 'السياق', 'القيمة': '256K token' },
            { 'المواصفة': 'الترخيص', 'القيمة': 'Apache 2.0' },
            { 'المواصفة': 'أمر Ollama', 'القيمة': 'ollama run qwen3.5:4b' },
          ],
          columns: ['المواصفة', 'القيمة'],
        },
        gemma4_e4b: {
          id: 'gemma-4-e4b',
          title: 'Gemma 4 E4B -- أفضل نموذج متعدد الوسائط في فئة 4B',
          content: [
            '**يسجّل Google Gemma 4 E4B نسبة 69.4% في MMLU-Pro و52.0% في LiveCodeBench v6 و58.6% في GPQA Diamond، بحسب بطاقة النموذج من Google.** يعني "E4B" وجود 4.5B معامل فعّال؛ ومع التضمينات لكل طبقة يبلغ النموذج نحو 8B معامل، وهذا سبب أن تنزيل Ollama يبلغ 6.6-9.5 GB رغم تسمية "4B". يقبل النصوص والصور، وله نافذة سياق 128K، وصدر بترخيص Apache 2.0.',
            'اختر E4B بدلًا من Qwen3.5 4B إن أردت منظومة Google، أو نتائج قوية متعددة اللغات (MMMLU بنسبة 76.6%)، أو درجة وكيلية Tau2 قدرها 42.2%. واختر Qwen3.5 4B إن أردت فئة الجودة نفسها بنحو نصف مساحة التخزين والذاكرة.',
          ],
          rows: [
            { 'المواصفة': 'MMLU Pro', 'القيمة': '69.4%' },
            { 'المواصفة': 'LiveCodeBench v6', 'القيمة': '52.0%' },
            { 'المواصفة': 'GPQA Diamond', 'القيمة': '58.6%' },
            { 'المواصفة': 'حجم التنزيل (Ollama)', 'القيمة': '6.6-9.5 GB' },
            { 'المواصفة': 'السياق', 'القيمة': '128K token' },
            { 'المواصفة': 'الترخيص', 'القيمة': 'Apache 2.0' },
            { 'المواصفة': 'أمر Ollama', 'القيمة': 'ollama pull gemma4:e4b' },
          ],
          columns: ['المواصفة', 'القيمة'],
        },
        phi4mini: {
          id: 'phi-4-mini',
          title: 'Phi-4 Mini 3.8B -- الأخف في فئة 4B (2.5 GB)',
          content: [
            '**يسجّل Microsoft Phi-4 Mini نسبة 67.3% في MMLU و52.8% في MMLU-Pro بحسب بطاقة نموذجه، في تنزيل بحجم 2.5 GB -- أصغر بصمة بين نماذج فئة 4B هنا.** ترخيصه MIT، وله نافذة سياق 128K، وقد دُرِّب على بيانات اصطناعية منتقاة تركّز على الاستدلال.',
            'يتأخر عن Qwen3.5 4B وGemma 4 E4B في معايير الاستدلال (GPQA 25.2 مقابل 76.2 و58.6)، لذا اخترْه عندما تكون الذاكرة هي القيد -- أجهزة 6 GB -- أو عندما تريد ترخيص MIT المتساهل.',
          ],
          rows: [
            { 'المواصفة': 'MMLU (5-shot)', 'القيمة': '67.3%' },
            { 'المواصفة': 'MMLU-Pro', 'القيمة': '52.8%' },
            { 'المواصفة': 'GPQA Diamond', 'القيمة': '25.2%' },
            { 'المواصفة': 'حجم التنزيل (Ollama)', 'القيمة': '2.5 GB' },
            { 'المواصفة': 'السياق', 'القيمة': '128K token' },
            { 'المواصفة': 'الترخيص', 'القيمة': 'MIT' },
            { 'المواصفة': 'أمر Ollama', 'القيمة': 'ollama run phi4-mini' },
          ],
          columns: ['المواصفة', 'القيمة'],
        },
        qwen35_2b: {
          id: 'qwen3-5-2b',
          title: 'Qwen3.5 2B -- الأفضل لأجهزة 4 GB',
          content: [
            '**Qwen3.5 2B هو الخيار الأفضل عندما لا يتسع نموذج 4B.** تذكر بطاقة نموذج Qwen أن MMLU-Pro يبلغ 55.3 في وضع عدم التفكير و66.5 في وضع التفكير، وGPQA يبلغ 51.6 في وضع التفكير. حجم تنزيله 2.7-3.1 GB على Ollama، ويقبل الصور، وله نافذة سياق 256K، وترخيصه Apache 2.0.',
            'مقارنةً بنموذج 0.8B فهو أكثر موثوقية بكثير في اتباع التعليمات (IFEval بقيمة 61.2 مقابل 52.1 بدون تفكير)، وهو أصغر نموذج هنا نستخدمه في أعمال التلخيص والأسئلة والأجوبة الفعلية.',
          ],
          rows: [
            { 'المواصفة': 'MMLU-Pro', 'القيمة': '55.3% بدون تفكير / 66.5% مع التفكير' },
            { 'المواصفة': 'GPQA', 'القيمة': '51.6% (مع التفكير)' },
            { 'المواصفة': 'حجم التنزيل (Ollama)', 'القيمة': '2.7-3.1 GB' },
            { 'المواصفة': 'السياق', 'القيمة': '256K token' },
            { 'المواصفة': 'الترخيص', 'القيمة': 'Apache 2.0' },
            { 'المواصفة': 'أمر Ollama', 'القيمة': 'ollama run qwen3.5:2b' },
          ],
          columns: ['المواصفة', 'القيمة'],
        },
        gemma4_e2b: {
          id: 'gemma-4-e2b',
          title: 'Gemma 4 E2B -- خيار الأجهزة الطرفية ومتعدد الوسائط',
          content: [
            '**يسجّل Google Gemma 4 E2B نسبة 60.0% في MMLU Pro و44.0% في LiveCodeBench v6 و43.4% في GPQA Diamond، بحسب بطاقة النموذج من Google.** عدد المعاملات الفعّالة 2.3B (و5.1B مع التضمينات لكل طبقة). لا يعني رقم المعاملات الفعّالة ملفًا بحجم 2 GB: فـ Ollama يُدرج حجم التنزيل بـ 4.6-7.5 GB، لذا يحتاج ذاكرة أكبر من Qwen3.5 2B لنتائج من فئة مماثلة.',
            'له نافذة سياق 128K، ويقبل الصور، وترخيصه Apache 2.0. يختلف أداء CPU بحسب العتاد والتكميم (تذكر Google نحو 7.6 tok/ثانية لفك الترميز على Raspberry Pi 5؛ وتتراوح تقارير x86 المستقلة بين 8 و48 tok/ثانية). اخترْه للأجهزة الطرفية حيث تريد أدوات Google؛ وفي غير ذلك فإن Qwen3.5 2B أخف.',
          ],
          rows: [
            { 'المواصفة': 'MMLU Pro', 'القيمة': '60.0%' },
            { 'المواصفة': 'LiveCodeBench v6', 'القيمة': '44.0%' },
            { 'المواصفة': 'GPQA Diamond', 'القيمة': '43.4%' },
            { 'المواصفة': 'حجم التنزيل (Ollama)', 'القيمة': '4.6-7.5 GB' },
            { 'المواصفة': 'السياق', 'القيمة': '128K token' },
            { 'المواصفة': 'الترخيص', 'القيمة': 'Apache 2.0' },
            { 'المواصفة': 'أمر Ollama', 'القيمة': 'ollama pull gemma4:e2b' },
          ],
          columns: ['المواصفة', 'القيمة'],
        },
        qwen35_08b: {
          id: 'qwen3-5-0-8b',
          title: 'Qwen3.5 0.8B -- أصغر نموذج يستحق التشغيل',
          content: 'Qwen3.5 0.8B هو أصغر نموذج في هذه المقارنة: تنزيل بحجم 1.2-1.3 GB على Ollama مع نافذة سياق 256K وترخيص Apache 2.0. تبلغ MMLU-Pro المُبلَّغ عنها من الجهة المطوّرة 29.7 (بدون تفكير) و42.3 (مع التفكير)، وGPQA 11.9 -- وهذا يكفي للتصنيف واستخراج الكلمات المفتاحية وإعادة الصياغة القصيرة، لا للاستدلال متعدد الخطوات ولا للإجابات الطويلة. استخدمه فقط عندما تكون RAM هي القيد الحاسم فعلًا (أقل من 3 GB متاحة)، أو على الحواسيب أحادية اللوحة، أو كمرشِّح أولي سريع داخل مسار معالجة.',
          rows: [
            { 'المواصفة': 'MMLU-Pro', 'القيمة': '29.7% بدون تفكير / 42.3% مع التفكير' },
            { 'المواصفة': 'GPQA', 'القيمة': '11.9% (مع التفكير)' },
            { 'المواصفة': 'حجم التنزيل (Ollama)', 'القيمة': '1.2-1.3 GB' },
            { 'المواصفة': 'السياق', 'القيمة': '256K token' },
            { 'المواصفة': 'أمر Ollama', 'القيمة': 'ollama run qwen3.5:0.8b' },
          ],
          columns: ['المواصفة', 'القيمة'],
        },
        comparisonTable: {
          id: 'comparison-table',
          title: 'مقارنة كاملة: أفضل نماذج LLM المحلية الصغيرة (فئة 0.8B-4B)',
          rows: [
            { 'النموذج': 'Qwen3.5 4B', 'MMLU-Pro': '79.1', 'GPQA Diamond': '76.2', 'حجم التنزيل (Ollama)': '3.3-4.0 GB', 'السياق': '256K', 'الأفضل لـ': 'أفضل نموذج 4B بشكل عام' },
            { 'النموذج': 'Gemma 4 E4B', 'MMLU-Pro': '69.4', 'GPQA Diamond': '58.6', 'حجم التنزيل (Ollama)': '6.6-9.5 GB', 'السياق': '128K', 'الأفضل لـ': 'متعدد الوسائط، منظومة Google' },
            { 'النموذج': 'Phi-4 Mini 3.8B', 'MMLU-Pro': '52.8', 'GPQA Diamond': '25.2', 'حجم التنزيل (Ollama)': '2.5 GB', 'السياق': '128K', 'الأفضل لـ': 'الأخف في فئة 4B، MIT' },
            { 'النموذج': 'Qwen3.5 2B', 'MMLU-Pro': '55.3 / 66.5', 'GPQA Diamond': '51.6', 'حجم التنزيل (Ollama)': '2.7-3.1 GB', 'السياق': '256K', 'الأفضل لـ': 'أجهزة 4 GB' },
            { 'النموذج': 'Gemma 4 E2B', 'MMLU-Pro': '60.0', 'GPQA Diamond': '43.4', 'حجم التنزيل (Ollama)': '4.6-7.5 GB', 'السياق': '128K', 'الأفضل لـ': 'الأجهزة الطرفية' },
            { 'النموذج': 'Qwen3.5 0.8B', 'MMLU-Pro': '29.7 / 42.3', 'GPQA Diamond': '11.9', 'حجم التنزيل (Ollama)': '1.2-1.3 GB', 'السياق': '256K', 'الأفضل لـ': 'أصغر نموذج قابل للاستخدام' },
          ],
          columns: ['النموذج', 'MMLU-Pro', 'GPQA Diamond', 'حجم التنزيل (Ollama)', 'السياق', 'الأفضل لـ'],
          note: 'الدرجات مُبلَّغ عنها من الجهات المطوّرة على بطاقة كل نموذج أو صفحته في Ollama، وتعتمد إعدادات تقييم مختلفة؛ وتعني الصيغة "أ / ب" وضع عدم التفكير / وضع التفكير. اعتبرها استرشادية. أحجام التنزيل هي النطاقات المُدرجة في Ollama وتشمل مشفّر الرؤية حيث يوجد.',
        },
        regionalContext: {
          id: 'regional-context',
          title: 'نماذج LLM المحلية الصغيرة حسب المنطقة',
          content: [
            '**الاتحاد الأوروبي / GDPR:** للمهنيين في الاتحاد الأوروبي الذين يعملون بعتاد محدود -- العمل الميداني، والبيئات المعزولة، والحواسيب المحمولة المؤسسية الأقدم -- يمكن للنماذج المحلية الصغيرة تنفيذ الاستدلال بالكامل على الجهاز دون أي استدعاءات لواجهات سحابية، شريطة تعطيل التتبّع عن بُعد (telemetry) والمزامنة في بيئة التشغيل والتطبيقات. وتشغيل Qwen3.5 4B أو Phi-4 Mini على حاسوب محمول مؤسسي قياسي يُبقي كل النص المعالَج داخل الجهاز، بما يدعم أهداف تقليل البيانات في المادة 5 من GDPR؛ أما كون نشر معيّن متوافقًا فعلًا فيظل مرهونًا بمنظومتك الكاملة. التراخيص متساهلة: Phi-4 Mini بترخيص MIT، وGemma 4 وQwen3.5 بترخيص Apache 2.0. والخيارات الأوروبية المنشأ بهذا الحجم محدودة؛ راجع تشكيلة Mistral الحالية إن كان المنشأ الأوروبي شرطًا.',
            '**اليابان (METI):** للمهام باللغة اليابانية في الفئة الصغيرة، يسجّل Qwen3.5 وGemma 4 E4B درجات MMMLU تقارب 76 على بطاقتيهما. وعلى جهاز محدود جرّب `ollama run qwen3.5:2b` أو `ollama run qwen3.5:4b` لتلخيص النصوص اليابانية أو ترجمتها. وتهم ميزة السرعة في النماذج الصغيرة للاستخدام المؤسسي على أجهزة المكاتب القياسية، وإن كانت السرعة الفعلية تعتمد على CPU والتكميم.',
            '**الصين:** يُعد Qwen3.5 (من Alibaba، بترخيص Apache 2.0) الخيار الطبيعي لنشر النماذج الصغيرة باللغة الصينية. وفي عمليات نشر إنترنت الأشياء والحافة بموجب قانون أمن البيانات الصيني (数据安全法)، يعمل `ollama run qwen3.5:2b` على جهاز Linux بذاكرة نحو 4 GB ويعالج النص على الجهاز دون استدعاءات API خارجية؛ وتأكد من التزاماتك النظامية بشكل مستقل.',
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: 'ما هي الأخطاء الشائعة عند تشغيل نماذج LLM المحلية الصغيرة؟',
          items: [
            '**ترك وضع التفكير مفعّلًا للمهام البسيطة:** تفكّر نماذج Qwen3.5 افتراضيًا، فتستهلك token إضافية كثيرة قبل الإجابة. للدردشة والاستخراج على CPU، أوقفه (`--think=false` في Ollama) واحتفظ به للرياضيات والمنطق.',
            '**استخدام تكميم Q8_0 بدلًا من Q4_K_M:** يتطلب Q8_0 نحو 1.7 ضعف RAM مقارنة بـ Q4_K_M مع تحسّن جودة ضئيل على النطاق الصغير. وعلى جهاز بذاكرة 4 GB قد يُفعّل Q8_0 استخدام swap ويجعل الاستدلال أبطأ بعدة أضعاف. استخدم Q4_K_M كقيمة افتراضية للنماذج الصغيرة.',
            '**تشغيل نموذج أساسي بدلًا من نسخة instruct:** النماذج الأساسية نقاط تحقق قبل الضبط الدقيق، تتنبأ بالـ token التالي ولا تتبع التعليمات. اسأل أحدها "كم 2+2؟" وقد يكمل الجملة كاختبار بدلًا من الإجابة بـ "4". استخدم الوسوم الافتراضية الموضحة في هذه الصفحة، فهي مضبوطة على التعليمات.',
            '**الحكم على Gemma 4 من اسمه "E2B/E4B":** تسمية المعاملات الفعّالة تقلّل من حجم التنزيل الحقيقي. يبلغ Gemma 4 E4B ما بين 6.6 و9.5 GB على Ollama؛ تحقق من الحجم المُدرج قبل سحبه على جهاز بذاكرة 8 GB.',
            '**توقّع جودة نموذج 7B فما فوق من نموذج صغير:** تتعامل النماذج الصغيرة مع المهام القصيرة المحددة جيدًا. أما سلاسل الاستدلال الطويلة والكتابة المطوّلة وتوليد الشيفرة الدقيق فهي أضعف بوضوح من نماذج 7-9B. إذا كانت جودة المخرجات غير كافية، فانتقل إلى Qwen3.5 9B (6.6-7.6 GB على Ollama).',
          ],
        },
        quantizationGuide: {
          id: 'quantization-guide',
          title: 'فهم التكميم: الموازنة بين RAM والجودة',
          content: 'بنحو 4.9 بت لكل وزن (Q4_K_M) يحتاج نموذج 3B إلى نحو 1.8 GB لأوزانه؛ ويحتاج Q8_0 (نحو 8.5 بت) إلى نحو 3.2 GB، وQ3_K_M (نحو 3.9 بت) إلى نحو 1.5 GB. هذه تقديرات محسوبة بالمعادلة وليست قياسات، ويُضاف إليها كاش السياق وبيئة التشغيل. Q4_K_M هو الخيار الافتراضي الموصى به.',
        },
        relatedReading: {
          id: 'related-reading',
          title: 'قراءات ذات صلة',
          items: [
            '[رقائق Edge AI لنماذج LLM المحلية 2026](/ar/power-local-llm/edge-ai-hardware-for-local-llms) -- ما الذي يتسع فعلًا في منتج جاهز للبيع: ميزانية الطاقة والتصميم الحراري وعدد الجول لكل token، لا tokens/ثانية على سطح المكتب.',
            '[أفضل نماذج LLM المحلية للمبتدئين](/ar/local-llms/best-beginner-local-llm-models) -- توصيات نماذج 7B عند توفر 8 GB RAM والحاجة إلى جودة أعلى من 4B',
            '[شغّل أول نموذج LLM محلي](/ar/local-llms/run-first-local-llm) -- دليل خطوة بخطوة لسحب وتشغيل أي نموذج من هذه الصفحة عبر Ollama في أقل من 10 دقائق',
            '[LLM محلي على حاسوب محمول](/ar/local-llms/local-llm-on-laptop) -- إدارة الحرارة والبطارية للاستدلال المستمر على عتاد محدود',
            '[شرح تكميم LLM](/ar/local-llms/llm-quantization-explained) -- لماذا Q4_K_M هو الافتراضي ومتى تفكر في Q3_K_M لقيود RAM القصوى',
            '[أفضل نماذج LLM المحلية للبرمجة](/ar/local-llms/best-local-llms-for-coding) -- نماذج مخصصة للبرمجة بحجم 7B فأكثر عندما لا يكفي نموذج 4B للمهام المعقدة',
            '[استكشاف أخطاء إعداد LLM المحلي وإصلاحها](/ar/local-llms/troubleshooting-local-llm-setup) -- إصلاح أخطاء OOM وبطء الاستدلال وفشل تحميل النماذج الشائعة على الأجهزة منخفضة RAM',
            '[أفضل نماذج 7B للعتاد الاستهلاكي](/ar/local-llms/best-7b-models-consumer-hardware) -- أفضل نماذج 7B للعتاد الاستهلاكي',
          ],
        },
        faqSection: {
          id: 'faq',
          title: 'أسئلة شائعة حول نماذج LLM المحلية الصغيرة',
          faqs: [
            {
              q: 'ما أفضل نموذج LLM صغير للتشغيل محليًا؟',
              a: 'لمعظم المستخدمين الذين تبلغ ذاكرتهم RAM سعة 8 GB أو أكثر، أفضل نموذج LLM محلي صغير في 2026 هو Qwen3.5 4B (Apache 2.0، `ollama run qwen3.5:4b`): فبحسب بطاقة النموذج الرسمية من Qwen يسجّل MMLU-Pro 79.1 وGPQA Diamond 76.2، متقدمًا على Gemma 4 E4B (69.4 / 58.6) وPhi-4 Mini (52.8 / 25.2). وعلى جهاز بذاكرة 4 GB انتقل إلى Qwen3.5 2B. هذه أرقام مُبلَّغ عنها من الجهات المطوّرة وبإعدادات تقييم مختلفة، لذا اعتبر الفروق استرشادية لا دقيقة.',
            },
            {
              q: 'ما أفضل نموذج 4B؟',
              a: 'يُعد Qwen3.5 4B أقوى نموذج في فئة 4B ضمن هذه المقارنة بحسب معايير الاستدلال المُبلَّغ عنها من الجهة المطوّرة، كما يوفّر نافذة سياق 256K وحجم تنزيل نحو 3.3-4.0 GB على Ollama. أما Gemma 4 E4B (4.5B معامل فعّال، ونحو 8B مع التضمينات) فهو المنافس الأقرب والخيار الأفضل إن أردت منظومة Google، لكن تنزيله على Ollama يبلغ 6.6-9.5 GB. وPhi-4 Mini 3.8B هو الأخف بحجم 2.5 GB وبترخيص MIT، لكنه يتأخر عن النموذجين في معايير الاستدلال.',
            },
            {
              q: 'ما أصغر نموذج LLM يمكنك تشغيله محليًا؟',
              a: 'من بين النماذج التي تستحق التشغيل، يُعد Qwen3.5 0.8B الأصغر في هذه المقارنة -- تنزيل بحجم 1.2-1.3 GB على Ollama مع نافذة سياق 256K. وهو مناسب للتصنيف واستخراج الكلمات المفتاحية وإعادة الصياغة القصيرة، لكن MMLU-Pro المُبلَّغ عنه من الجهة المطوّرة (29.7 بدون تفكير) يدل على أنه سيخفق في أي مهمة متعددة الخطوات. توجد نماذج أصغر، لكن دون نحو 1B معامل يفقد النص تماسكه بعد بضع جمل، لذا تصلح للإكمال التلقائي أكثر من كونها مساعدًا.',
            },
            {
              q: 'ما أصغر نموذج LLM محلي ينتج مخرجات مفيدة؟',
              a: 'عند نحو 2B معامل تصبح المخرجات موثوقة للتلخيص والأسئلة والأجوبة البسيطة وإعادة الصياغة. يُعد Qwen3.5 2B (تنزيل 2.7-3.1 GB) أصغر نموذج هنا نستخدمه في العمل الفعلي؛ أما Qwen3.5 0.8B فهو الحد الأدنى للعتاد لا للجودة. وإن استطعت تخصيص 4 GB أو أكثر، فإن نموذج 4B يمثل قفزة كبيرة في التماسك مقابل زيادة طفيفة في الذاكرة.',
            },
            {
              q: 'هل يمكن لنموذج صغير العمل على هاتف؟',
              a: 'نعم. تصف Qwen نموذجي Qwen3.5 0.8B و2B بأنهما مصمَّمان للأجهزة الطرفية، وتضع Google نموذجي Gemma 4 E2B وE4B للهواتف والحواسيب المحمولة. لا يعمل Ollama وLM Studio على iOS أو Android، لذا يتطلب المحمول تطبيقًا أو إطار عمل منفصلًا، وتعتمد السرعة الفعلية بشدة على شريحة الهاتف وبيئة التشغيل. راجع قائمة النماذج في التطبيق نفسه قبل التنزيل.',
            },
            {
              q: 'هل النماذج الصغيرة جيدة للتلخيص؟',
              a: 'نعم -- التلخيص أحد أقوى حالات استخدامها. تملك النماذج الستة هنا نافذة سياق بحجم 128K token أو أكثر، فنادرًا ما يكون طول المستند هو القيد؛ القيد هو مدى اتباع النموذج للتعليمات عبر مُدخل طويل. يُعد Qwen3.5 4B وGemma 4 E4B الأكثر موثوقية؛ ومع نماذج 0.8B أبقِ المدخلات قصيرة والمخرجات بسيطة.',
            },
            {
              q: 'كم أسرع نموذج 2B من نموذج 7B على العتاد نفسه؟',
              a: 'حسابيًا، تبلغ أوزان نموذج 2B بصيغة Q4_K_M نحو 1.2 GB مقابل نحو 4.3 GB لنموذج 7B، لذا حين يكون عرض نطاق الذاكرة هو القيد قد يكون أسرع بما يصل إلى نحو 3.5 مرات (تقدير وليس قياسًا). أسرع بشكل ملحوظ على CPU، لكن النسبة تعتمد بشدة على العتاد والتكميم -- فأرقام Google نفسها لـ Gemma 4 E2B تُظهر نحو 7.6 tok/ثانية (فك الترميز) على Raspberry Pi 5، بينما تتراوح تقارير مستقلة على معالجات x86 بين 8 و48 tok/ثانية بحسب مستوى التكميم. وعلى GPU يتقلّص فارق السرعة لأن أداء GPU أقل تقييدًا بحجم النموذج. راجع اختبارات الأداء الحالية لعتادك تحديدًا بدلًا من افتراض مضاعف ثابت.',
            },
            {
              q: 'هل تدعم النماذج الصغيرة استدعاء الدوال؟',
              a: 'بعضها نعم. تذكر بطاقة نموذج Qwen3.5 من Qwen أن العائلة تتفوق في استدعاء الأدوات، ويسجّل Gemma 4 E4B درجة وكيلية Tau2 قدرها 42.2% على بطاقة Google (و24.5% لـ E2B)، لذا فإن E4B هو الخيار الأكثر أمانًا بين الاثنين لاستخدام الأدوات. راجع وثائق كل نموذج قبل بناء مسار يعتمد على مخرجات منظّمة، لأن الدعم يختلف بحسب الإصدار وبيئة التشغيل.',
            },
            {
              q: 'أي نموذج صغير أفضل للغات غير الإنجليزية؟',
              a: 'يتعادل Qwen3.5 4B وGemma 4 E4B عمليًا في معيار MMMLU متعدد اللغات (76.1 مقابل 76.6 على بطاقتيهما)، وكلاهما متقدم بوضوح على نماذج فئة 2B. وللصينية واليابانية والكورية والعربية على جهاز بذاكرة 4 GB، يُعد Qwen3.5 2B الخيار العملي. راجع [مقارنة Qwen vs Llama vs Mistral متعددة اللغات](/ar/local-llms/qwen-vs-llama-vs-mistral) لمقارنة أوسع للغات.',
            },
            {
              q: 'هل أستخدم وضع التفكير مع نموذج صغير؟',
              a: 'عادةً لا في المهام البسيطة. تفكّر نماذج Qwen3.5 افتراضيًا، فتستهلك token إضافية كثيرة قبل الإجابة وتبدو بطيئة على CPU. للدردشة وإعادة الصياغة والاستخراج، أوقف التفكير (في Ollama: `ollama run qwen3.5:4b --think=false`)؛ ولا تفعّله إلا للرياضيات والمنطق والمسائل متعددة الخطوات حيث تهم الدقة أكثر من السرعة.',
            },
            {
              q: 'هل ما زال Llama 3.2 يستحق الاستخدام؟',
              a: 'لم يعد مُرتَّبًا هنا. فنموذجا Llama 3.2 1B و3B (2024) أقدم من كل نموذج في هذه الصفحة، والنماذج الأحدث بحجم 2B-4B أعلاه أكثر قدرة بحجم مماثل. يبقى Llama 3.2 مفيدًا إن كانت أداة أو نسخة مضبوطة تعتمد عليها مبنية حوله.',
            },
            {
              q: 'كم RAM يحتاج نموذج 4B؟',
              a: 'خطّط لنحو 4-5 GB متاحة لنموذج 4B بتكميم 4 بت -- يُدرج Ollama نموذج Qwen3.5 4B بحجم 3.3-4.0 GB وPhi-4 Mini بحجم 2.5 GB -- إضافةً إلى مساحة لنافذة السياق ونظام التشغيل. جهاز 8 GB مريح؛ و4 GB غير كافٍ. أما Gemma 4 E4B فهو الاستثناء: حجم تنزيله المُدرج 6.6-9.5 GB، فيحتاج إلى جهاز بذاكرة 12-16 GB لاستخدام مريح.',
            },
            {
              q: 'هل يمكنني تشغيل نموذجين صغيرين في الوقت نفسه؟',
              a: 'نعم، إذا سمحت RAM الإجمالية. نموذجان من فئة 2B بتكميم Q4_K_M يستخدمان نحو 6 GB مجتمعين -- ممكن على جهاز بذاكرة 8 GB بنظام تشغيل خفيف. يستطيع Ollama إبقاء عدة نماذج محمّلة بحسب إعداداتك والذاكرة المتاحة، أو يمكنك تشغيل نسختين من Ollama على منفذين مختلفين (OLLAMA_HOST=:11434 وOLLAMA_HOST=:11435). هذا مفيد لاختبار A/B للمخرجات.',
            },
            {
              q: 'هل تصلح النماذج الصغيرة لـ RAG (التوليد المعزّز بالاسترجاع)؟',
              a: 'نعم لـ RAG البسيط. يستطيع Qwen3.5 4B وPhi-4 Mini الإجابة عن أسئلة حول مقاطع مستندات مُسترجعة بشكل موثوق. أما RAG على قواعد معرفة كبيرة تتطلب استدلالًا متعدد القفزات، فتؤدي نماذج 7B أو أكبر بثبات أعلى. تشغّل ميزة LocalDocs في GPT4All نموذجًا صغيرًا للأسئلة والأجوبة عن المستندات وتعمل جيدًا لمجموعات المستندات الشخصية.',
            },
            {
              q: 'ما أفضل نموذج لغوي صغير للبرمجة؟',
              a: 'لذاكرة 6 GB، اختيار هذه الصفحة للاستدلال بالإنجليزية والمساعدة في البرمجة هو Phi-4 Mini 3.8B (`ollama run phi4-mini`). تتولى النماذج بحجم 4B تقريباً البرمجة الأساسية وشرح المقاطع البرمجية، أما توليد الشيفرة الواسع أو الدقيق فأضعف بوضوح من نماذج 7-9B. للمهام الأكبر راجع [أفضل النماذج المحلية للبرمجة](/ar/local-llms/best-local-llms-for-coding).',
            },
            {
              q: 'هل يوجد نموذج Qwen4 صغير لأجهزة 8 GB حتى الآن؟',
              a: 'ليس حتى وقت هذا التحديث. يسرد [مستودع Qwen4 الرسمي](https://github.com/QwenLM/Qwen4) النموذج Qwen4-35B-A3B (أُضيف في 4 ديسمبر 2026) بوصفه النموذج المفتوح الوحيد من Qwen4، وهو أكبر بكثير من أن يناسب جهازاً بسعة 8 GB. إلى أن تنشر Qwen أوزان Qwen4 أصغر، تبقى اختيارات هذه الصفحة هي الخيار العملي. لم تختبر PromptQuorum نموذج Qwen4.',
            },
            {
              q: 'هل Qwen4-35B-A3B نموذج صغير لأنه ينشّط 3B معامل فقط؟',
              a: 'لا. يحسب نموذج مزيج الخبراء بنحو 3B معامل نشط لكل رمز، لكن جميع معاملاته البالغة 35B يجب أن تبقى في الذاكرة. حسابياً، 35 مليار وزن بنحو 4.9 بت لكل وزن تعادل نحو 21 GB قبل ذاكرة السياق، لذا فهو موجّه لأجهزة فئة 24 GB لا 8 GB. الصيغة في [شرح تكميم LLM](/ar/local-llms/llm-quantization-explained).',
            },
            {
              q: 'كيف أقدّر قبل التنزيل ما إذا كان نموذج صغير سيتسع في ذاكرتي؟',
              a: 'اضرب عدد المعاملات في عدد البتات لكل وزن ثم اقسم على 8. نموذج 4B بنحو 4.9 بت لكل وزن (Q4_K_M) يحتاج إلى نحو 2.4 GB للأوزان وحدها. أضف ذاكرة السياق وكلفة التشغيل؛ ويكون التنزيل الفعلي في مكتبة Ollama أكبر لأن بعض الملفات تتضمن أيضاً التضمينات أو أجزاء الرؤية. التفاصيل في [شرح تكميم LLM](/ar/local-llms/llm-quantization-explained).',
            },
          ],
        },
        sources: {
          id: 'sources',
          title: 'المصادر',
          items: [
            'بطاقات نماذج Qwen3.5-4B و-2B و-0.8B -- huggingface.co/Qwen/Qwen3.5-4B (المعايير، الترخيص، طول السياق)',
            'مكتبة Ollama: qwen3.5 -- ollama.com/library/qwen3.5 (الوسوم، أحجام التنزيل، السياق)',
            'بطاقة نموذج Google Gemma 4 -- huggingface.co/google/gemma-4-E4B-it (معايير E2B وE4B، الترخيص)',
            'مكتبة Ollama: gemma4 -- ollama.com/library/gemma4 (الوسوم، أحجام التنزيل، جدول المعايير)',
            'بطاقة نموذج Microsoft Phi-4-mini-instruct -- huggingface.co/microsoft/Phi-4-mini-instruct (MMLU وMMLU-Pro وGPQA، الترخيص)',
            'مكتبة Ollama: phi4-mini -- ollama.com/library/phi4-mini (حجم التنزيل، السياق)',
            'مستودع Qwen4 الرسمي -- github.com/QwenLM/Qwen4 (قائمة النماذج المفتوحة والأخبار)',
          ],
        },
      },
    },
    pt: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      theme: 'Best Models',
      title: 'Melhores LLMs locais pequenos 2026: top modelos 4B e o menor para rodar',
      last_full_refresh: '2026-12-12',
      dateModified: '2026-12-12',
      next_refresh_due: '2027-06-12',
      current_models_mentioned: ['Qwen3.5 4B', 'Gemma 4 E4B', 'Phi-4 Mini 3.8B', 'Qwen3.5 2B', 'Gemma 4 E2B', 'Qwen3.5 0.8B'],
      seoTitle: 'Melhor LLM pequeno 2026: top modelos 4B e o menor local',
      intro: 'O melhor LLM local pequeno em 2026 é o Qwen3.5 4B para máquinas com 8 GB de RAM ou mais, seguido pelo Gemma 4 E4B (multimodal, do Google) e pelo Microsoft Phi-4 Mini 3.8B (o mais leve, com 2,5 GB). Para máquinas de 4 GB, o Qwen3.5 2B é a melhor opção, e o Qwen3.5 0.8B (cerca de 1,2 GB) é o menor modelo que vale a pena rodar localmente. As pontuações são informadas pelos próprios fabricantes e usam configurações de avaliação diferentes, então trate as comparações como indicativas; esta página substitui as indicações antigas do Qwen2.5 3B e do Llama 3.2, que os modelos mais novos de 2B-4B ultrapassaram.',
      metaDescription: 'Melhores LLMs locais pequenos 2026: Qwen3.5 4B, Gemma 4 E4B e Phi-4 Mini no ranking, mais os menores modelos (0.8B-2B) para 4-8 GB de RAM.',
      heroImage: '/images/small-local-llm-models-performance-tier-hero-pt.webp',
      publishDate: '2026-04-04',
      leadAnswerBlock: '**O melhor LLM local pequeno em 2026 é o Qwen3.5 4B para máquinas de 8 GB; o Qwen3.5 2B serve para máquinas de 4 GB, e o Qwen3.5 0.8B é o menor modelo que vale a pena rodar.**',
      audience: 'Iniciantes rodando seu primeiro LLM local em hardware de consumo',
      readTime: '8 min de leitura',
      educationalLevel: 'Beginner',
      primaryTerm: 'LLM local pequeno',
      toc: [
        { label: 'Pontos principais', anchor: '#key-takeaways' },
        { label: 'O que é um LLM local "pequeno"?', anchor: '#what-is-small-llm' },
        { label: 'Qual modelo você deve usar?', anchor: '#model-selection-guide' },
        { label: '#1 Qwen3.5 4B -- Melhor LLM pequeno geral', anchor: '#qwen3-5-4b' },
        { label: '#2 Gemma 4 E4B -- Melhor 4B multimodal', anchor: '#gemma-4-e4b' },
        { label: '#3 Phi-4 Mini 3.8B -- O mais leve da classe 4B', anchor: '#phi-4-mini' },
        { label: '#4 Qwen3.5 2B -- Melhor para máquinas de 4 GB', anchor: '#qwen3-5-2b' },
        { label: '#5 Gemma 4 E2B -- Opção para edge', anchor: '#gemma-4-e2b' },
        { label: '#6 Qwen3.5 0.8B -- O menor utilizável', anchor: '#qwen3-5-0-8b' },
        { label: 'Tabela comparativa completa', anchor: '#comparison-table' },
        { label: 'Guia de quantização', anchor: '#quantization-guide' },
        { label: 'Contexto regional', anchor: '#regional-context' },
        { label: 'Erros comuns', anchor: '#common-mistakes' },
        { label: 'Leituras relacionadas', anchor: '#related-reading' },
        { label: 'Perguntas frequentes', anchor: '#faq' },
        { label: 'Fontes', anchor: '#sources' },
      ],
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'Melhores LLMs locais pequenos 2026: top modelos 4B e o menor para rodar',
        description: 'O melhor LLM local pequeno em 2026 é o Qwen3.5 4B para máquinas de 8 GB; o Qwen3.5 2B serve para máquinas de 4 GB, e o Qwen3.5 0.8B é o menor modelo que vale a pena rodar.',
        datePublished: '2026-04-04',
        dateModified: '2026-12-12',
        'url': 'https://www.promptquorum.com/pt/local-llms/small-local-llm-models',
        'author': { '@type': 'Person', 'name': 'Hans Kuepper', 'sameAs': 'https://www.linkedin.com/in/hanskuepper/' },
        publisher: { '@type': 'Organization', 'name': 'PromptQuorum', 'url': 'https://www.promptquorum.com' },
        proficiencyLevel: 'Beginner',
        about: [
          { '@type': 'Thing', name: 'LLM local pequeno' },
          { '@type': 'Thing', name: 'Qwen3.5 4B' },
          { '@type': 'Thing', name: 'Gemma 4 E4B' },
          { '@type': 'Thing', name: 'Phi-4 Mini' },
          { '@type': 'Thing', name: 'Inferência com pouca RAM' },
        ],
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
      },
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'Melhores modelos LLM locais pequenos 2026',
        numberOfItems: 6,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Qwen3.5 4B', description: 'MMLU-Pro 79,1, GPQA Diamond 76,2 (informados pelo fabricante). 3,3-4,0 GB no Ollama. Contexto de 256K. Apache 2.0. Melhor LLM pequeno geral. ollama run qwen3.5:4b' },
          { '@type': 'ListItem', position: 2, name: 'Gemma 4 E4B', description: 'MMLU Pro 69,4%, LiveCodeBench v6 52,0%, GPQA Diamond 58,6%. 6,6-9,5 GB no Ollama. Contexto de 128K. Apache 2.0. ollama pull gemma4:e4b' },
          { '@type': 'ListItem', position: 3, name: 'Phi-4 Mini 3.8B', description: 'MMLU 67,3%, MMLU-Pro 52,8%. 2,5 GB no Ollama. Contexto de 128K. MIT. O modelo mais leve da classe 4B. ollama run phi4-mini' },
          { '@type': 'ListItem', position: 4, name: 'Qwen3.5 2B', description: 'MMLU-Pro 55,3 (sem raciocínio) / 66,5 (com raciocínio). 2,7-3,1 GB no Ollama. Contexto de 256K. Melhor para máquinas de 4 GB. ollama run qwen3.5:2b' },
          { '@type': 'ListItem', position: 5, name: 'Gemma 4 E2B', description: 'MMLU Pro 60,0%, LiveCodeBench v6 44,0%, GPQA Diamond 43,4%. 4,6-7,5 GB no Ollama. Contexto de 128K. ollama pull gemma4:e2b' },
          { '@type': 'ListItem', position: 6, name: 'Qwen3.5 0.8B', description: 'MMLU-Pro 29,7 (sem raciocínio). 1,2-1,3 GB no Ollama. Contexto de 256K. O menor modelo que vale a pena rodar. ollama run qwen3.5:0.8b' },
        ],
      },
      faqSchema: {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            'name': 'Qual é o melhor LLM pequeno para rodar localmente?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Para a maioria das pessoas com 8 GB de RAM ou mais, o melhor LLM local pequeno em 2026 é o Qwen3.5 4B (Apache 2.0, `ollama run qwen3.5:4b`): na própria ficha do modelo da Qwen, ele informa MMLU-Pro 79,1 e GPQA Diamond 76,2, à frente do Gemma 4 E4B (69,4 / 58,6) e do Phi-4 Mini (52,8 / 25,2). Em uma máquina de 4 GB, desça para o Qwen3.5 2B. São números informados pelos fabricantes, com configurações de avaliação diferentes, então trate as diferenças como indicativas, não exatas.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Qual é o melhor modelo de 4B?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'O Qwen3.5 4B é o modelo mais forte da classe 4B nesta comparação, segundo os benchmarks de raciocínio informados pelo fabricante, e ainda tem janela de contexto de 256K e um download de cerca de 3,3-4,0 GB no Ollama. O Gemma 4 E4B (4,5B de parâmetros efetivos, cerca de 8B contando os embeddings) é o rival mais próximo e a melhor escolha se você quer o ecossistema do Google, mas o download no Ollama é de 6,6-9,5 GB. O Phi-4 Mini 3.8B é o mais leve, com 2,5 GB e licença MIT, mas fica atrás dos dois em benchmarks de raciocínio.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Qual é o menor LLM que você pode rodar localmente?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Entre os modelos que valem a pena rodar, o Qwen3.5 0.8B é o menor desta comparação -- um download de 1,2-1,3 GB no Ollama, com janela de contexto de 256K. Serve para classificação, extração de palavras-chave e reescritas curtas, mas o MMLU-Pro de 29,7 informado pelo fabricante (sem raciocínio) mostra que ele falha em qualquer tarefa de várias etapas. Existem modelos ainda menores, mas abaixo de cerca de 1B de parâmetros o texto deixa de se sustentar depois de poucas frases, então funcionam melhor como autocompletar do que como assistente.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Qual é o menor LLM local que produz resultados úteis?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Em torno de 2B de parâmetros é onde a saída se torna confiável para resumo, perguntas e respostas simples e reescrita. O Qwen3.5 2B (download de 2,7-3,1 GB) é o menor modelo aqui que usaríamos para trabalho de verdade; o Qwen3.5 0.8B é o piso em termos de hardware, não de qualidade. Se você puder dispor de 4 GB ou mais, um modelo de 4B é um grande salto em coerência por pouca memória adicional.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Um modelo pequeno pode rodar em um celular?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Sim. A Qwen descreve os modelos Qwen3.5 de 0.8B e 2B como feitos para dispositivos de borda, e o Google posiciona o Gemma 4 E2B e o E4B para celulares e notebooks. O Ollama e o LM Studio não rodam em iOS nem Android, então o mobile exige um aplicativo ou framework à parte, e a velocidade real depende muito do chip do celular e do runtime. Confira a lista de modelos do próprio aplicativo antes de baixar.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Os modelos pequenos são bons para resumo?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Sim -- o resumo é um dos casos de uso mais fortes deles. Todos os seis modelos aqui têm janela de contexto de 128K tokens ou mais, então o tamanho do documento raramente é o limite; o limite é o quanto o modelo segue instruções ao longo de uma entrada longa. O Qwen3.5 4B e o Gemma 4 E4B são os mais confiáveis; com modelos de 0.8B, mantenha as entradas curtas e as saídas simples.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Quanto mais rápido é um modelo 2B que um modelo 7B no mesmo hardware?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Pela conta, um modelo 2B em Q4_K_M tem cerca de 1,2 GB de pesos contra cerca de 4,3 GB de um 7B; quando o limite é a largura de banda da memória, ele pode ser até cerca de 3,5 vezes mais rápido (estimativa, não medição). Bem mais rápido na CPU, embora o múltiplo dependa muito do hardware e da quantização -- os números do próprio Google para o Gemma 4 E2B mostram ~7,6 tok/seg de decodificação em um Raspberry Pi 5, enquanto relatos independentes em CPUs x86 variam de 8 a 48 tok/seg conforme o nível de quantização. Em uma GPU, a vantagem de velocidade diminui porque a vazão da GPU é menos limitada pelo tamanho do modelo. Consulte benchmarks atuais para o seu hardware em vez de presumir um múltiplo fixo.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Os modelos pequenos suportam chamadas de função?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Alguns sim. A ficha do modelo Qwen3.5 diz que a família se destaca em chamadas de ferramentas, e o Gemma 4 E4B informa 42,2% no Tau2 (avaliação agêntica) na ficha do Google (E2B: 24,5%), então o E4B é a escolha mais segura dos dois para uso de ferramentas. Consulte a documentação de cada modelo antes de criar um pipeline que dependa de saída estruturada, pois o suporte varia conforme a versão e o runtime.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Qual modelo pequeno é melhor para idiomas diferentes do inglês?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'O Qwen3.5 4B e o Gemma 4 E4B estão praticamente empatados no benchmark multilíngue MMMLU (76,1 vs 76,6 nas respectivas fichas), e ambos estão claramente acima dos modelos da classe 2B. Para chinês, japonês, coreano ou árabe em uma máquina de 4 GB, o Qwen3.5 2B é a escolha prática. Consulte a [comparação multilíngue Qwen vs Llama vs Mistral](/pt/local-llms/qwen-vs-llama-vs-mistral) para uma comparação de idiomas mais ampla.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Devo usar o modo de raciocínio em um modelo pequeno?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Em geral, não para tarefas simples. Os modelos Qwen3.5 raciocinam por padrão, o que gasta muitos tokens extras antes de responder e parece lento na CPU. Para chat, reescrita e extração, desative o raciocínio (no Ollama: `ollama run qwen3.5:4b --think=false`); ative apenas para matemática, lógica ou problemas de várias etapas em que a precisão importa mais que a velocidade.',
            },
          },
          {
            '@type': 'Question',
            'name': 'O Llama 3.2 ainda vale a pena?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Ele não está mais no ranking desta página. O Llama 3.2 1B e 3B (2024) são mais antigos que todos os modelos listados aqui, e os modelos mais novos de 2B-4B acima são mais capazes com tamanho semelhante. O Llama 3.2 continua útil se uma ferramenta ou um fine-tune do qual você depende foi construído em torno dele.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Quanta RAM um modelo de 4B precisa?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Conte com cerca de 4-5 GB livres para um modelo de 4B com quantização de 4 bits -- o Ollama lista o Qwen3.5 4B com 3,3-4,0 GB e o Phi-4 Mini com 2,5 GB -- mais espaço para a janela de contexto e o sistema operacional. Uma máquina de 8 GB é confortável; uma de 4 GB não é. O Gemma 4 E4B é a exceção: o download listado é de 6,6-9,5 GB, então ele pede uma máquina de 12-16 GB para uso confortável.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Posso rodar dois modelos pequenos simultaneamente?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Sim, se a RAM total permitir. Dois modelos da classe 2B com Q4_K_M usam cerca de 6 GB combinados -- viável em uma máquina de 8 GB com um sistema operacional leve. O Ollama pode manter vários modelos carregados conforme suas configurações e a memória disponível, ou você pode rodar duas instâncias do Ollama em portas diferentes (OLLAMA_HOST=:11434 e OLLAMA_HOST=:11435). Isso é útil para testes A/B de saídas.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Os modelos pequenos funcionam para RAG (geração aumentada por recuperação)?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Sim, para RAG simples. O Qwen3.5 4B e o Phi-4 Mini conseguem responder de forma confiável a perguntas sobre fragmentos de documentos recuperados. Para RAG sobre grandes bases de conhecimento que exigem raciocínio de múltiplos saltos, os modelos de 7B ou mais rendem de forma mais consistente. O recurso LocalDocs do GPT4All roda um modelo pequeno para perguntas e respostas sobre documentos e funciona bem para coleções pessoais de arquivos.',
            },
          },
          {
            '@type': 'Question',
            name: 'Qual é o melhor LLM pequeno para programação?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Para 6 GB de RAM, a escolha desta página para raciocínio em inglês e ajuda com código é o Phi-4 Mini 3.8B (`ollama run phi4-mini`). Modelos de cerca de 4B dão conta de código básico e de explicar trechos; a geração de código extensa ou sutil é visivelmente mais fraca do que com modelos de 7-9B. Para tarefas maiores, veja [os melhores LLMs locais para programação](/pt/local-llms/best-local-llms-for-coding).',
            },
          },
          {
            '@type': 'Question',
            name: 'Já existe um modelo pequeno do Qwen4 para máquinas de 8 GB?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Não na data desta atualização. O [repositório oficial do Qwen4](https://github.com/QwenLM/Qwen4) lista o Qwen4-35B-A3B (adicionado em 4 de dezembro de 2026) como único modelo Qwen4 aberto, e ele é grande demais para uma máquina de 8 GB. Até a Qwen publicar pesos menores do Qwen4, as escolhas desta página continuam sendo a opção prática. A PromptQuorum não testou o Qwen4.',
            },
          },
          {
            '@type': 'Question',
            name: 'O Qwen4-35B-A3B é um modelo pequeno porque ativa só 3B de parâmetros?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Não. Um modelo de mistura de especialistas calcula com cerca de 3B de parâmetros ativos por token, mas todos os 35B de parâmetros precisam continuar na memória. Pela conta, 35 bilhões de pesos a cerca de 4.9 bits cada somam uns 21 GB antes do cache de contexto, então ele mira máquinas da classe de 24 GB, não de 8 GB. A fórmula está em [quantização de LLM explicada](/pt/local-llms/llm-quantization-explained).',
            },
          },
          {
            '@type': 'Question',
            name: 'Como estimar antes de baixar se um modelo pequeno cabe na minha RAM?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Multiplique o número de parâmetros pelos bits por peso e divida por 8. Um modelo de 4B a cerca de 4.9 bits por peso (Q4_K_M) precisa de uns 2.4 GB só para os pesos. Some o cache de contexto e a sobrecarga de execução; o download real na biblioteca do Ollama é maior, pois alguns arquivos também incluem embeddings ou partes de visão. Detalhes em [quantização de LLM explicada](/pt/local-llms/llm-quantization-explained).',
            },
          },
        ],
      },
      sections: {
        tldr: {
          id: 'key-takeaways',
          isTldr: true,
          snippetBlocks: [
            {
              type: 'one-sentence',
              text: 'O melhor LLM local pequeno em 2026 é o Qwen3.5 4B para máquinas com 8 GB de RAM, o Gemma 4 E4B se você quer o modelo multimodal da classe 4B do Google, o Phi-4 Mini 3.8B para a menor pegada (2,5 GB) e o Qwen3.5 2B ou 0.8B quando a RAM é o limite.',
            },
            {
              type: 'plain-terms',
              text: 'Se o seu computador tem 4-8 GB de RAM, você ainda pode rodar um modelo de IA capaz localmente -- basta escolher um pequeno. Os modelos de cerca de 4 bilhões de parâmetros hoje dão conta bem de resumo, perguntas e respostas, reescrita e código básico. Os modelos abaixo de 2 bilhões são os menores que dá para usar com algum proveito, mas só lidam com tarefas simples e curtas.',
            },
          ],
          items: [
            '**Melhor LLM pequeno geral (classe 4B):** Qwen3.5 4B -- MMLU-Pro 79,1, GPQA Diamond 76,2, contexto de 256K, 3,3-4,0 GB no Ollama, Apache 2.0.',
            '**Melhor alternativa de 4B:** Gemma 4 E4B -- MMLU-Pro 69,4, multimodal, contexto de 128K; mais pesado em disco e RAM (6,6-9,5 GB no Ollama).',
            '**Modelo mais leve da classe 4B:** Phi-4 Mini 3.8B -- 2,5 GB, contexto de 128K, licença MIT, MMLU 67,3.',
            '**Melhor para máquinas de 4 GB:** Qwen3.5 2B -- 2,7-3,1 GB, contexto de 256K, roda onde os modelos de 4B não rodam.',
            '**Menor modelo que vale a pena rodar:** Qwen3.5 0.8B -- 1,2-1,3 GB, só para classificação e reescritas curtas.',
          ],
        },
        whatIsSmall: {
          id: 'what-is-small-llm',
          title: 'O que é um LLM local "pequeno" e quando você deve usar um?',
          content: [
            '**Um LLM local pequeno é tipicamente um modelo com cerca de 4 bilhões de parâmetros ou menos.** Com quantização de 4 bits, esses modelos têm download de aproximadamente 1-4 GB (o design de parâmetros efetivos do Gemma 4 é a exceção, veja abaixo) -- perfeitamente dentro dos limites de notebooks de entrada com 4-8 GB de memória total.',
            'Os modelos pequenos são adequados para resumo, perguntas e respostas simples, explicação de trechos de código, traduções curtas, reescrita e classificação. Eles não são adequados para longas cadeias de raciocínio de várias etapas, geração de código em larga escala nem redação longa e coerente.',
            'A diferença de qualidade entre um modelo de 4B e um de 7-9B ainda é real. Se a sua máquina tem 8 GB ou mais e folga, um modelo de 7-9B como o Qwen3.5 9B (6,6-7,6 GB no Ollama) costuma ser a melhor escolha. Consulte [Melhores modelos LLM locais para iniciantes](/pt/local-llms/best-beginner-local-llm-models) para recomendações de 7B.',
          ],
        },
        modelSelectionGuide: {
          id: 'model-selection-guide',
          title: 'Qual modelo pequeno você deve usar? Guia de decisão rápida',
          items: [
            '**8 GB de RAM ou mais, quer a melhor qualidade:** Qwen3.5 4B (`ollama run qwen3.5:4b`).',
            '**Quer imagens e texto em um só modelo e tem 12 GB ou mais:** Gemma 4 E4B (`ollama pull gemma4:e4b`).',
            '**6 GB de RAM, ajuda com raciocínio em inglês ou código:** Phi-4 Mini 3.8B (`ollama run phi4-mini`).',
            '**4 GB de RAM, ou texto em outros idiomas:** Qwen3.5 2B (`ollama run qwen3.5:2b`).',
            '**Menos de 3 GB de RAM livres, ou um dispositivo da classe Raspberry Pi:** Qwen3.5 0.8B (`ollama run qwen3.5:0.8b`), aceitando as limitações.',
          ],
        },
        qwen35_4b: {
          id: 'qwen3-5-4b',
          title: 'Qwen3.5 4B -- Melhor LLM pequeno geral (melhor modelo de 4B)',
          content: [
            '**O Qwen3.5 4B é o modelo mais forte da classe 4B nesta comparação, com MMLU-Pro 79,1, GPQA Diamond 76,2 e LiveCodeBench v6 55,8 na própria ficha do modelo da Qwen.** Foi lançado como parte da série Qwen3.5 Small no início de 2026 sob Apache 2.0, aceita texto e imagens, suporta chamadas de ferramentas e tem janela de contexto nativa de 262.144 tokens.',
            'Duas coisas a saber. Primeiro, os modelos Qwen3.5 raciocinam por padrão, o que melhora o raciocínio, mas é lento na CPU -- desative o raciocínio em tarefas simples. Segundo, a ficha do modelo não informa qual modo os benchmarks de destaque usam, e a configuração de avaliação da Qwen difere da do Google e da Microsoft, então compare os números de forma indicativa, não ponto a ponto.',
          ],
          rows: [
            { 'Especificação': 'MMLU-Pro', 'Valor': '79,1 (informado pelo fabricante)' },
            { 'Especificação': 'GPQA Diamond', 'Valor': '76,2 (informado pelo fabricante)' },
            { 'Especificação': 'LiveCodeBench v6', 'Valor': '55,8 (informado pelo fabricante)' },
            { 'Especificação': 'Download (Ollama)', 'Valor': '3,3-4,0 GB' },
            { 'Especificação': 'Contexto', 'Valor': '256K tokens' },
            { 'Especificação': 'Licença', 'Valor': 'Apache 2.0' },
            { 'Especificação': 'Comando Ollama', 'Valor': 'ollama run qwen3.5:4b' },
          ],
          columns: ['Especificação', 'Valor'],
        },
        gemma4_e4b: {
          id: 'gemma-4-e4b',
          title: 'Gemma 4 E4B -- Melhor modelo multimodal da classe 4B',
          content: [
            '**O Google Gemma 4 E4B obtém 69,4% no MMLU-Pro, 52,0% no LiveCodeBench v6 e 58,6% no GPQA Diamond, segundo a ficha do modelo do Google.** "E4B" significa 4,5B de parâmetros efetivos; incluindo os embeddings por camada, o modelo tem cerca de 8B de parâmetros, e por isso o download no Ollama é de 6,6-9,5 GB apesar do rótulo "4B". Aceita texto e imagens, tem janela de contexto de 128K e é lançado sob Apache 2.0.',
            'Escolha o E4B em vez do Qwen3.5 4B se você quer o ecossistema do Google, bons resultados multilíngues (MMMLU 76,6%) ou uma pontuação agêntica Tau2 de 42,2%. Escolha o Qwen3.5 4B se quer a mesma classe de qualidade com cerca de metade do disco e da memória.',
          ],
          rows: [
            { 'Especificação': 'MMLU Pro', 'Valor': '69,4%' },
            { 'Especificação': 'LiveCodeBench v6', 'Valor': '52,0%' },
            { 'Especificação': 'GPQA Diamond', 'Valor': '58,6%' },
            { 'Especificação': 'Download (Ollama)', 'Valor': '6,6-9,5 GB' },
            { 'Especificação': 'Contexto', 'Valor': '128K tokens' },
            { 'Especificação': 'Licença', 'Valor': 'Apache 2.0' },
            { 'Especificação': 'Comando Ollama', 'Valor': 'ollama pull gemma4:e4b' },
          ],
          columns: ['Especificação', 'Valor'],
        },
        phi4mini: {
          id: 'phi-4-mini',
          title: 'Phi-4 Mini 3.8B -- Modelo mais leve da classe 4B (2,5 GB)',
          content: [
            '**O Microsoft Phi-4 Mini obtém 67,3% no MMLU e 52,8% no MMLU-Pro segundo a ficha do modelo, em um download de 2,5 GB -- a menor pegada entre os modelos da classe 4B aqui.** Tem licença MIT, janela de contexto de 128K e foi treinado com dados sintéticos curados, com foco em raciocínio.',
            'Ele fica atrás do Qwen3.5 4B e do Gemma 4 E4B nos benchmarks de raciocínio (GPQA 25,2 vs 76,2 e 58,6), então escolha-o quando a memória for a restrição -- máquinas de 6 GB -- ou quando quiser a licença permissiva MIT.',
          ],
          rows: [
            { 'Especificação': 'MMLU (5-shot)', 'Valor': '67,3%' },
            { 'Especificação': 'MMLU-Pro', 'Valor': '52,8%' },
            { 'Especificação': 'GPQA Diamond', 'Valor': '25,2%' },
            { 'Especificação': 'Download (Ollama)', 'Valor': '2,5 GB' },
            { 'Especificação': 'Contexto', 'Valor': '128K tokens' },
            { 'Especificação': 'Licença', 'Valor': 'MIT' },
            { 'Especificação': 'Comando Ollama', 'Valor': 'ollama run phi4-mini' },
          ],
          columns: ['Especificação', 'Valor'],
        },
        qwen35_2b: {
          id: 'qwen3-5-2b',
          title: 'Qwen3.5 2B -- Melhor para máquinas de 4 GB',
          content: [
            '**O Qwen3.5 2B é a melhor escolha quando um modelo de 4B não cabe.** A ficha do modelo da Qwen informa MMLU-Pro 55,3 no modo sem raciocínio e 66,5 no modo com raciocínio, e GPQA 51,6 no modo com raciocínio. O download é de 2,7-3,1 GB no Ollama, aceita imagens, tem janela de contexto de 256K e licença Apache 2.0.',
            'Em comparação com o modelo de 0.8B, é muito mais confiável em seguir instruções (IFEval 61,2 vs 52,1 sem raciocínio) e é o menor modelo aqui que usaríamos para trabalho de verdade com resumo e perguntas e respostas.',
          ],
          rows: [
            { 'Especificação': 'MMLU-Pro', 'Valor': '55,3% sem raciocínio / 66,5% com raciocínio' },
            { 'Especificação': 'GPQA', 'Valor': '51,6% (com raciocínio)' },
            { 'Especificação': 'Download (Ollama)', 'Valor': '2,7-3,1 GB' },
            { 'Especificação': 'Contexto', 'Valor': '256K tokens' },
            { 'Especificação': 'Licença', 'Valor': 'Apache 2.0' },
            { 'Especificação': 'Comando Ollama', 'Valor': 'ollama run qwen3.5:2b' },
          ],
          columns: ['Especificação', 'Valor'],
        },
        gemma4_e2b: {
          id: 'gemma-4-e2b',
          title: 'Gemma 4 E2B -- Opção para edge e multimodal',
          content: [
            '**O Google Gemma 4 E2B obtém 60,0% no MMLU Pro, 44,0% no LiveCodeBench v6 e 43,4% no GPQA Diamond, segundo a ficha do modelo do Google.** Os parâmetros efetivos são 2,3B (5,1B incluindo os embeddings por camada). O número de parâmetros efetivos não significa um arquivo de 2 GB: o Ollama lista o download em 4,6-7,5 GB, então ele precisa de mais memória que o Qwen3.5 2B para resultados de classe semelhante.',
            'Tem janela de contexto de 128K, aceita imagens e é Apache 2.0. A vazão na CPU varia conforme o hardware e a quantização (o Google informa ~7,6 tok/seg de decodificação em um Raspberry Pi 5; relatos independentes em x86 variam de 8 a 48 tok/seg). Escolha-o para dispositivos de borda em que você quer as ferramentas do Google; caso contrário, o Qwen3.5 2B é mais leve.',
          ],
          rows: [
            { 'Especificação': 'MMLU Pro', 'Valor': '60,0%' },
            { 'Especificação': 'LiveCodeBench v6', 'Valor': '44,0%' },
            { 'Especificação': 'GPQA Diamond', 'Valor': '43,4%' },
            { 'Especificação': 'Download (Ollama)', 'Valor': '4,6-7,5 GB' },
            { 'Especificação': 'Contexto', 'Valor': '128K tokens' },
            { 'Especificação': 'Licença', 'Valor': 'Apache 2.0' },
            { 'Especificação': 'Comando Ollama', 'Valor': 'ollama pull gemma4:e2b' },
          ],
          columns: ['Especificação', 'Valor'],
        },
        qwen35_08b: {
          id: 'qwen3-5-0-8b',
          title: 'Qwen3.5 0.8B -- O menor modelo que vale a pena rodar',
          content: 'O Qwen3.5 0.8B é o menor modelo desta comparação: um download de 1,2-1,3 GB no Ollama, com janela de contexto de 256K e licença Apache 2.0. O MMLU-Pro informado pelo fabricante é 29,7 (sem raciocínio) e 42,3 (com raciocínio), e o GPQA é 11,9 -- suficiente para classificação, extração de palavras-chave e reescritas curtas, não para raciocínio de várias etapas nem respostas longas. Use-o apenas quando a RAM for realmente a restrição (menos de 3 GB disponíveis), em computadores de placa única ou como pré-filtro rápido em um pipeline.',
          rows: [
            { 'Especificação': 'MMLU-Pro', 'Valor': '29,7% sem raciocínio / 42,3% com raciocínio' },
            { 'Especificação': 'GPQA', 'Valor': '11,9% (com raciocínio)' },
            { 'Especificação': 'Download (Ollama)', 'Valor': '1,2-1,3 GB' },
            { 'Especificação': 'Contexto', 'Valor': '256K tokens' },
            { 'Especificação': 'Comando Ollama', 'Valor': 'ollama run qwen3.5:0.8b' },
          ],
          columns: ['Especificação', 'Valor'],
        },
        comparisonTable: {
          id: 'comparison-table',
          title: 'Comparativo completo: melhores LLMs locais pequenos (classe 0.8B-4B)',
          rows: [
            {
              'Modelo': 'Qwen3.5 4B',
              'MMLU-Pro': '79,1',
              'GPQA Diamond': '76,2',
              'Download (Ollama)': '3,3-4,0 GB',
              'Contexto': '256K',
              'Melhor para': 'Melhor 4B geral',
            },
            {
              'Modelo': 'Gemma 4 E4B',
              'MMLU-Pro': '69,4',
              'GPQA Diamond': '58,6',
              'Download (Ollama)': '6,6-9,5 GB',
              'Contexto': '128K',
              'Melhor para': 'Multimodal, ecossistema Google',
            },
            {
              'Modelo': 'Phi-4 Mini 3.8B',
              'MMLU-Pro': '52,8',
              'GPQA Diamond': '25,2',
              'Download (Ollama)': '2,5 GB',
              'Contexto': '128K',
              'Melhor para': 'Mais leve da classe 4B, MIT',
            },
            {
              'Modelo': 'Qwen3.5 2B',
              'MMLU-Pro': '55,3 / 66,5',
              'GPQA Diamond': '51,6',
              'Download (Ollama)': '2,7-3,1 GB',
              'Contexto': '256K',
              'Melhor para': 'Máquinas de 4 GB',
            },
            {
              'Modelo': 'Gemma 4 E2B',
              'MMLU-Pro': '60,0',
              'GPQA Diamond': '43,4',
              'Download (Ollama)': '4,6-7,5 GB',
              'Contexto': '128K',
              'Melhor para': 'Dispositivos de borda',
            },
            {
              'Modelo': 'Qwen3.5 0.8B',
              'MMLU-Pro': '29,7 / 42,3',
              'GPQA Diamond': '11,9',
              'Download (Ollama)': '1,2-1,3 GB',
              'Contexto': '256K',
              'Melhor para': 'O menor utilizável',
            },
          ],
          columns: ['Modelo', 'MMLU-Pro', 'GPQA Diamond', 'Download (Ollama)', 'Contexto', 'Melhor para'],
          note: 'As pontuações são informadas pelos próprios fabricantes na ficha de cada modelo ou na página do Ollama e usam configurações de avaliação diferentes; "a / b" significa modo sem raciocínio / com raciocínio. Trate-as como indicativas. Os tamanhos de download são as faixas listadas pelo Ollama e incluem o codificador de visão quando o modelo tem um.',
        },
        regionalContext: {
          id: 'regional-context',
          title: 'LLMs locais pequenos por região',
          content: [
            '**Brasil / LGPD (ANPD) e UE / GDPR:** Para profissionais brasileiros que rodam IA em hardware limitado -- trabalho de campo, ambientes isolados da rede, notebooks corporativos mais antigos -- os modelos locais pequenos podem executar a inferência inteiramente no dispositivo, sem chamadas a APIs na nuvem, desde que o runtime e os aplicativos estejam com telemetria e sincronização desativadas. Rodar o Qwen3.5 4B ou o Phi-4 Mini em um notebook corporativo comum mantém todo o texto processado no próprio aparelho, o que apoia o princípio da necessidade (minimização de dados) da LGPD, fiscalizada pela ANPD, e objetivos semelhantes do artigo 5 do GDPR para quem atende clientes europeus; se uma implantação específica está em conformidade ainda depende de toda a sua configuração. As licenças são permissivas: o Phi-4 Mini é MIT, e o Gemma 4 e o Qwen3.5 são Apache 2.0. As opções de origem europeia nesse tamanho são limitadas; confira a linha atual da Mistral se a origem europeia for um requisito.',
            '**Japão (METI):** Para tarefas em japonês na faixa dos modelos pequenos, o Qwen3.5 e o Gemma 4 E4B registram pontuações MMMLU em torno de 76 nas respectivas fichas. Em uma máquina limitada, experimente `ollama run qwen3.5:2b` ou `ollama run qwen3.5:4b` para resumo ou tradução em japonês. A vantagem de velocidade dos modelos pequenos importa para o uso empresarial em hardware de escritório padrão, embora a velocidade real dependa da sua CPU e da quantização.',
            '**China:** O Qwen3.5 (Alibaba, Apache 2.0) é a escolha natural para implantar modelos pequenos em chinês. Para implantações de IoT e edge sob a Lei de Segurança de Dados da China (数据安全法), `ollama run qwen3.5:2b` roda em um dispositivo Linux com cerca de 4 GB de RAM e processa o texto no próprio dispositivo, sem chamadas a APIs externas; confirme separadamente as suas próprias obrigações de conformidade.',
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: 'Quais são os erros comuns ao rodar LLMs locais pequenos?',
          items: [
            '**Deixar o modo de raciocínio ligado em tarefas simples:** Os modelos Qwen3.5 raciocinam por padrão e gastam muitos tokens extras antes de responder. Para chat e extração na CPU, desative-o (`--think=false` no Ollama) e reserve-o para matemática e lógica.',
            '**Usar quantização Q8_0 em vez de Q4_K_M:** O Q8_0 exige cerca de 1,7 vez a RAM do Q4_K_M para uma melhora mínima de qualidade em pequena escala. Em uma máquina de 4 GB, o Q8_0 pode acionar o uso de swap e deixar a inferência várias vezes mais lenta. Use o Q4_K_M como padrão para modelos pequenos.',
            '**Rodar um modelo base em vez da variante instruct:** Os modelos base são checkpoints anteriores ao fine-tuning, que preveem o próximo token e não seguem instruções. Pergunte "Quanto é 2+2?" a um deles e ele pode continuar a frase como um quiz em vez de responder "4". Use as tags padrão mostradas nesta página, que são ajustadas para instruções.',
            '**Julgar o Gemma 4 pelo nome "E2B/E4B":** O rótulo de parâmetros efetivos subestima o download. O Gemma 4 E4B tem 6,6-9,5 GB no Ollama; confira o tamanho listado antes de baixá-lo em uma máquina de 8 GB.',
            '**Esperar qualidade de modelo 7B ou maior de um modelo pequeno:** Os modelos pequenos dão conta de tarefas curtas e bem definidas. Cadeias longas de raciocínio, redação longa e geração de código sofisticado são nitidamente mais fracas que nos modelos de 7-9B. Se a qualidade da saída for insuficiente, suba para o Qwen3.5 9B (6,6-7,6 GB no Ollama).',
          ],
        },
        quantizationGuide: {
          id: 'quantization-guide',
          title: 'Entendendo a quantização: equilíbrio entre RAM e qualidade',
          content: 'Com cerca de 4,9 bits por peso (Q4_K_M), um modelo 3B precisa de cerca de 1,8 GB para os pesos; o Q8_0 (cerca de 8,5 bits) precisa de cerca de 3,2 GB e o Q3_K_M (cerca de 3,9 bits), de cerca de 1,5 GB. São estimativas calculadas pela fórmula, não medições; o cache de contexto e o ambiente de execução entram por fora. Q4_K_M é o padrão recomendado.',
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Leituras relacionadas',
          items: [
            '[Silício de IA de borda para LLMs locais 2026](/pt/power-local-llm/edge-ai-hardware-for-local-llms) -- O que realmente cabe em um produto de série: orçamento de energia, projeto térmico, joules por token, e não tokens/seg de desktop.',
            '[Melhores modelos LLM locais para iniciantes](/pt/local-llms/best-beginner-local-llm-models) -- recomendações de modelos 7B quando há 8 GB de RAM disponíveis e a qualidade precisa subir em relação ao 4B',
            '[Rode seu primeiro LLM local](/pt/local-llms/run-first-local-llm) -- guia passo a passo para baixar e rodar qualquer modelo desta página com o Ollama em menos de 10 minutos',
            '[LLM local em um notebook](/pt/local-llms/local-llm-on-laptop) -- gerenciamento térmico e de bateria para inferência sustentada em hardware limitado',
            '[Quantização de LLM explicada](/pt/local-llms/llm-quantization-explained) -- por que o Q4_K_M é o padrão e quando considerar o Q3_K_M para restrições extremas de RAM',
            '[Melhores LLMs locais para código](/pt/local-llms/best-local-llms-for-coding) -- modelos específicos para código em escala 7B+ quando um modelo de 4B não basta para tarefas complexas',
            '[Solução de problemas de configuração de LLM local](/pt/local-llms/troubleshooting-local-llm-setup) -- corrija erros de falta de memória (OOM), inferência lenta e falhas de carregamento de modelos comuns em máquinas com pouca RAM',
            '[Melhores modelos 7B para hardware de consumo](/pt/local-llms/best-7b-models-consumer-hardware) -- os melhores modelos 7B para hardware de consumo',
          ],
        },
        faqSection: {
          id: 'faq',
          title: 'Perguntas comuns sobre os modelos LLM locais pequenos',
          faqs: [
            { q: 'Qual é o melhor LLM pequeno para rodar localmente?', a: 'Para a maioria das pessoas com 8 GB de RAM ou mais, o melhor LLM local pequeno em 2026 é o Qwen3.5 4B (Apache 2.0, `ollama run qwen3.5:4b`): na própria ficha do modelo da Qwen, ele informa MMLU-Pro 79,1 e GPQA Diamond 76,2, à frente do Gemma 4 E4B (69,4 / 58,6) e do Phi-4 Mini (52,8 / 25,2). Em uma máquina de 4 GB, desça para o Qwen3.5 2B. São números informados pelos fabricantes, com configurações de avaliação diferentes, então trate as diferenças como indicativas, não exatas.' },
            { q: 'Qual é o melhor modelo de 4B?', a: 'O Qwen3.5 4B é o modelo mais forte da classe 4B nesta comparação, segundo os benchmarks de raciocínio informados pelo fabricante, e ainda tem janela de contexto de 256K e um download de cerca de 3,3-4,0 GB no Ollama. O Gemma 4 E4B (4,5B de parâmetros efetivos, cerca de 8B contando os embeddings) é o rival mais próximo e a melhor escolha se você quer o ecossistema do Google, mas o download no Ollama é de 6,6-9,5 GB. O Phi-4 Mini 3.8B é o mais leve, com 2,5 GB e licença MIT, mas fica atrás dos dois em benchmarks de raciocínio.' },
            { q: 'Qual é o menor LLM que você pode rodar localmente?', a: 'Entre os modelos que valem a pena rodar, o Qwen3.5 0.8B é o menor desta comparação -- um download de 1,2-1,3 GB no Ollama, com janela de contexto de 256K. Serve para classificação, extração de palavras-chave e reescritas curtas, mas o MMLU-Pro de 29,7 informado pelo fabricante (sem raciocínio) mostra que ele falha em qualquer tarefa de várias etapas. Existem modelos ainda menores, mas abaixo de cerca de 1B de parâmetros o texto deixa de se sustentar depois de poucas frases, então funcionam melhor como autocompletar do que como assistente.' },
            { q: 'Qual é o menor LLM local que produz resultados úteis?', a: 'Em torno de 2B de parâmetros é onde a saída se torna confiável para resumo, perguntas e respostas simples e reescrita. O Qwen3.5 2B (download de 2,7-3,1 GB) é o menor modelo aqui que usaríamos para trabalho de verdade; o Qwen3.5 0.8B é o piso em termos de hardware, não de qualidade. Se você puder dispor de 4 GB ou mais, um modelo de 4B é um grande salto em coerência por pouca memória adicional.' },
            { q: 'Um modelo pequeno pode rodar em um celular?', a: 'Sim. A Qwen descreve os modelos Qwen3.5 de 0.8B e 2B como feitos para dispositivos de borda, e o Google posiciona o Gemma 4 E2B e o E4B para celulares e notebooks. O Ollama e o LM Studio não rodam em iOS nem Android, então o mobile exige um aplicativo ou framework à parte, e a velocidade real depende muito do chip do celular e do runtime. Confira a lista de modelos do próprio aplicativo antes de baixar.' },
            { q: 'Os modelos pequenos são bons para resumo?', a: 'Sim -- o resumo é um dos casos de uso mais fortes deles. Todos os seis modelos aqui têm janela de contexto de 128K tokens ou mais, então o tamanho do documento raramente é o limite; o limite é o quanto o modelo segue instruções ao longo de uma entrada longa. O Qwen3.5 4B e o Gemma 4 E4B são os mais confiáveis; com modelos de 0.8B, mantenha as entradas curtas e as saídas simples.' },
            { q: 'Quanto mais rápido é um modelo 2B que um modelo 7B no mesmo hardware?', a: 'Pela conta, um modelo 2B em Q4_K_M tem cerca de 1,2 GB de pesos contra cerca de 4,3 GB de um 7B; quando o limite é a largura de banda da memória, ele pode ser até cerca de 3,5 vezes mais rápido (estimativa, não medição). Bem mais rápido na CPU, embora o múltiplo dependa muito do hardware e da quantização -- os números do próprio Google para o Gemma 4 E2B mostram ~7,6 tok/seg de decodificação em um Raspberry Pi 5, enquanto relatos independentes em CPUs x86 variam de 8 a 48 tok/seg conforme o nível de quantização. Em uma GPU, a vantagem de velocidade diminui porque a vazão da GPU é menos limitada pelo tamanho do modelo. Consulte benchmarks atuais para o seu hardware em vez de presumir um múltiplo fixo.' },
            { q: 'Os modelos pequenos suportam chamadas de função?', a: 'Alguns sim. A ficha do modelo Qwen3.5 diz que a família se destaca em chamadas de ferramentas, e o Gemma 4 E4B informa 42,2% no Tau2 (avaliação agêntica) na ficha do Google (E2B: 24,5%), então o E4B é a escolha mais segura dos dois para uso de ferramentas. Consulte a documentação de cada modelo antes de criar um pipeline que dependa de saída estruturada, pois o suporte varia conforme a versão e o runtime.' },
            { q: 'Qual modelo pequeno é melhor para idiomas diferentes do inglês?', a: 'O Qwen3.5 4B e o Gemma 4 E4B estão praticamente empatados no benchmark multilíngue MMMLU (76,1 vs 76,6 nas respectivas fichas), e ambos estão claramente acima dos modelos da classe 2B. Para chinês, japonês, coreano ou árabe em uma máquina de 4 GB, o Qwen3.5 2B é a escolha prática. Consulte a [comparação multilíngue Qwen vs Llama vs Mistral](/pt/local-llms/qwen-vs-llama-vs-mistral) para uma comparação de idiomas mais ampla.' },
            { q: 'Devo usar o modo de raciocínio em um modelo pequeno?', a: 'Em geral, não para tarefas simples. Os modelos Qwen3.5 raciocinam por padrão, o que gasta muitos tokens extras antes de responder e parece lento na CPU. Para chat, reescrita e extração, desative o raciocínio (no Ollama: `ollama run qwen3.5:4b --think=false`); ative apenas para matemática, lógica ou problemas de várias etapas em que a precisão importa mais que a velocidade.' },
            { q: 'O Llama 3.2 ainda vale a pena?', a: 'Ele não está mais no ranking desta página. O Llama 3.2 1B e 3B (2024) são mais antigos que todos os modelos listados aqui, e os modelos mais novos de 2B-4B acima são mais capazes com tamanho semelhante. O Llama 3.2 continua útil se uma ferramenta ou um fine-tune do qual você depende foi construído em torno dele.' },
            { q: 'Quanta RAM um modelo de 4B precisa?', a: 'Conte com cerca de 4-5 GB livres para um modelo de 4B com quantização de 4 bits -- o Ollama lista o Qwen3.5 4B com 3,3-4,0 GB e o Phi-4 Mini com 2,5 GB -- mais espaço para a janela de contexto e o sistema operacional. Uma máquina de 8 GB é confortável; uma de 4 GB não é. O Gemma 4 E4B é a exceção: o download listado é de 6,6-9,5 GB, então ele pede uma máquina de 12-16 GB para uso confortável.' },
            { q: 'Posso rodar dois modelos pequenos simultaneamente?', a: 'Sim, se a RAM total permitir. Dois modelos da classe 2B com Q4_K_M usam cerca de 6 GB combinados -- viável em uma máquina de 8 GB com um sistema operacional leve. O Ollama pode manter vários modelos carregados conforme suas configurações e a memória disponível, ou você pode rodar duas instâncias do Ollama em portas diferentes (OLLAMA_HOST=:11434 e OLLAMA_HOST=:11435). Isso é útil para testes A/B de saídas.' },
            { q: 'Os modelos pequenos funcionam para RAG (geração aumentada por recuperação)?', a: 'Sim, para RAG simples. O Qwen3.5 4B e o Phi-4 Mini conseguem responder de forma confiável a perguntas sobre fragmentos de documentos recuperados. Para RAG sobre grandes bases de conhecimento que exigem raciocínio de múltiplos saltos, os modelos de 7B ou mais rendem de forma mais consistente. O recurso LocalDocs do GPT4All roda um modelo pequeno para perguntas e respostas sobre documentos e funciona bem para coleções pessoais de arquivos.' },
            {
              q: 'Qual é o melhor LLM pequeno para programação?',
              a: 'Para 6 GB de RAM, a escolha desta página para raciocínio em inglês e ajuda com código é o Phi-4 Mini 3.8B (`ollama run phi4-mini`). Modelos de cerca de 4B dão conta de código básico e de explicar trechos; a geração de código extensa ou sutil é visivelmente mais fraca do que com modelos de 7-9B. Para tarefas maiores, veja [os melhores LLMs locais para programação](/pt/local-llms/best-local-llms-for-coding).',
            },
            {
              q: 'Já existe um modelo pequeno do Qwen4 para máquinas de 8 GB?',
              a: 'Não na data desta atualização. O [repositório oficial do Qwen4](https://github.com/QwenLM/Qwen4) lista o Qwen4-35B-A3B (adicionado em 4 de dezembro de 2026) como único modelo Qwen4 aberto, e ele é grande demais para uma máquina de 8 GB. Até a Qwen publicar pesos menores do Qwen4, as escolhas desta página continuam sendo a opção prática. A PromptQuorum não testou o Qwen4.',
            },
            {
              q: 'O Qwen4-35B-A3B é um modelo pequeno porque ativa só 3B de parâmetros?',
              a: 'Não. Um modelo de mistura de especialistas calcula com cerca de 3B de parâmetros ativos por token, mas todos os 35B de parâmetros precisam continuar na memória. Pela conta, 35 bilhões de pesos a cerca de 4.9 bits cada somam uns 21 GB antes do cache de contexto, então ele mira máquinas da classe de 24 GB, não de 8 GB. A fórmula está em [quantização de LLM explicada](/pt/local-llms/llm-quantization-explained).',
            },
            {
              q: 'Como estimar antes de baixar se um modelo pequeno cabe na minha RAM?',
              a: 'Multiplique o número de parâmetros pelos bits por peso e divida por 8. Um modelo de 4B a cerca de 4.9 bits por peso (Q4_K_M) precisa de uns 2.4 GB só para os pesos. Some o cache de contexto e a sobrecarga de execução; o download real na biblioteca do Ollama é maior, pois alguns arquivos também incluem embeddings ou partes de visão. Detalhes em [quantização de LLM explicada](/pt/local-llms/llm-quantization-explained).',
            },
          ],
        },
        sources: {
          id: 'sources',
          title: 'Fontes',
          items: [
            'Fichas de modelo Qwen3.5-4B, -2B e -0.8B -- huggingface.co/Qwen/Qwen3.5-4B (benchmarks, licença, tamanho do contexto)',
            'Biblioteca Ollama: qwen3.5 -- ollama.com/library/qwen3.5 (tags, tamanhos de download, contexto)',
            'Ficha do modelo Google Gemma 4 -- huggingface.co/google/gemma-4-E4B-it (benchmarks do E2B e do E4B, licença)',
            'Biblioteca Ollama: gemma4 -- ollama.com/library/gemma4 (tags, tamanhos de download, tabela de benchmarks)',
            'Ficha do modelo Microsoft Phi-4-mini-instruct -- huggingface.co/microsoft/Phi-4-mini-instruct (MMLU, MMLU-Pro, GPQA, licença)',
            'Biblioteca Ollama: phi4-mini -- ollama.com/library/phi4-mini (tamanho do download, contexto)',
            'Repositório oficial do Qwen4 -- github.com/QwenLM/Qwen4 (lista de modelos abertos e novidades)',
          ],
        },
      },
    },
    de: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      theme: 'Best Models',
      title: 'Beste kleine lokale LLMs 2026: Top-4B-Modelle und das kleinste lokal lauffähige LLM',
      last_full_refresh: '2026-12-12',
      dateModified: '2026-12-12',
      next_refresh_due: '2027-06-12',
      current_models_mentioned: ['Qwen3.5 4B', 'Gemma 4 E4B', 'Phi-4 Mini 3.8B', 'Qwen3.5 2B', 'Gemma 4 E2B', 'Qwen3.5 0.8B'],
      seoTitle: 'Beste kleine lokale LLMs 2026: Top 4B & kleinstes Modell',
      intro: 'Das beste kleine lokale LLM 2026 ist Qwen3.5 4B für Rechner mit 8 GB RAM oder mehr, gefolgt von Gemma 4 E4B (multimodal, Google) und Microsoft Phi-4 Mini 3.8B (mit 2,5 GB am leichtesten). Für Rechner mit 4 GB passt Qwen3.5 2B am besten, und Qwen3.5 0.8B (rund 1,2 GB) ist das kleinste Modell, das sich lokal zu betreiben lohnt. Die Werte stammen von den Herstellern und beruhen auf unterschiedlichen Testaufbauten; Vergleiche sind daher als Richtwerte zu verstehen. Diese Seite ersetzt die älteren Empfehlungen Qwen2.5 3B und Llama 3.2, die neuere 2B-4B-Modelle inzwischen überholt haben.',
      metaDescription: 'Beste kleine lokale LLMs 2026: Qwen3.5 4B, Gemma 4 E4B und Phi-4 Mini im Vergleich plus die kleinsten Modelle (0,8B-2B) für 4-8 GB RAM.',
      heroImage: '/images/small-local-llm-models-performance-tier-hero-de.webp',
      publishDate: '2026-04-04',
      leadAnswerBlock: '**Das beste kleine lokale LLM 2026 ist Qwen3.5 4B für Rechner mit 8 GB; Qwen3.5 2B passt auf Rechner mit 4 GB, und Qwen3.5 0.8B ist das kleinste Modell, das sich zu betreiben lohnt.**',
      audience: 'Einsteiger, die ihr erstes lokales LLM auf Standard-Hardware betreiben',
      readTime: '8 Min. Lesezeit',
      educationalLevel: 'Beginner',
      primaryTerm: 'kleines lokales LLM',
      toc: [
        { label: 'Das Wichtigste', anchor: '#key-takeaways' },
        { label: 'Was ist ein „kleines" lokales LLM?', anchor: '#what-is-small-llm' },
        { label: 'Welches Modell sollten Sie verwenden?', anchor: '#model-selection-guide' },
        { label: '#1 Qwen3.5 4B -- Bestes kleines LLM insgesamt', anchor: '#qwen3-5-4b' },
        { label: '#2 Gemma 4 E4B -- Bestes multimodales 4B-Modell', anchor: '#gemma-4-e4b' },
        { label: '#3 Phi-4 Mini 3.8B -- Leichtestes Modell der 4B-Klasse', anchor: '#phi-4-mini' },
        { label: '#4 Qwen3.5 2B -- Am besten für Rechner mit 4 GB', anchor: '#qwen3-5-2b' },
        { label: '#5 Gemma 4 E2B -- Option für Edge-Geräte', anchor: '#gemma-4-e2b' },
        { label: '#6 Qwen3.5 0.8B -- Kleinstes brauchbares Modell', anchor: '#qwen3-5-0-8b' },
        { label: 'Vollständige Vergleichstabelle', anchor: '#comparison-table' },
        { label: 'Quantisierungs-Leitfaden', anchor: '#quantization-guide' },
        { label: 'Regionaler Kontext', anchor: '#regional-context' },
        { label: 'Häufige Fehler', anchor: '#common-mistakes' },
        { label: 'Weiterführende Lektüre', anchor: '#related-reading' },
        { label: 'FAQ', anchor: '#faq' },
        { label: 'Quellen', anchor: '#sources' },
      ],
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'Beste kleine lokale LLMs 2026: Top-4B-Modelle und das kleinste lokal lauffähige LLM',
        description: 'Das beste kleine lokale LLM 2026 ist Qwen3.5 4B für Rechner mit 8 GB; Qwen3.5 2B passt auf Rechner mit 4 GB, und Qwen3.5 0.8B ist das kleinste Modell, das sich zu betreiben lohnt.',
        datePublished: '2026-04-04',
        dateModified: '2026-12-12',
        url: 'https://www.promptquorum.com/de/local-llms/small-local-llm-models',
        author: {
          '@type': 'Person',
          name: 'Hans Kuepper',
          sameAs: 'https://www.linkedin.com/in/hanskuepper/',
        },
        publisher: {
          '@type': 'Organization',
          name: 'PromptQuorum',
          url: 'https://www.promptquorum.com',
        },
        proficiencyLevel: 'Beginner',
        about: [
          { '@type': 'Thing', name: 'Kleines lokales LLM' },
          { '@type': 'Thing', name: 'Qwen3.5 4B' },
          { '@type': 'Thing', name: 'Gemma 4 E4B' },
          { '@type': 'Thing', name: 'Phi-4 Mini' },
          { '@type': 'Thing', name: 'Inferenz mit wenig RAM' },
        ],
      },
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'Beste kleine lokale LLM-Modelle 2026',
        numberOfItems: 6,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Qwen3.5 4B',
            description: 'MMLU-Pro 79,1, GPQA Diamond 76,2 (vom Hersteller angegeben). 3,3-4,0 GB bei Ollama. 256K Kontext. Apache 2.0. Bestes kleines LLM insgesamt. ollama run qwen3.5:4b',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Gemma 4 E4B',
            description: 'MMLU Pro 69,4 %, LiveCodeBench v6 52,0 %, GPQA Diamond 58,6 %. 6,6-9,5 GB bei Ollama. 128K Kontext. Apache 2.0. ollama pull gemma4:e4b',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Phi-4 Mini 3.8B',
            description: 'MMLU 67,3 %, MMLU-Pro 52,8 %. 2,5 GB bei Ollama. 128K Kontext. MIT. Leichtestes Modell der 4B-Klasse. ollama run phi4-mini',
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: 'Qwen3.5 2B',
            description: 'MMLU-Pro 55,3 (ohne Thinking) / 66,5 (mit Thinking). 2,7-3,1 GB bei Ollama. 256K Kontext. Am besten für Rechner mit 4 GB. ollama run qwen3.5:2b',
          },
          {
            '@type': 'ListItem',
            position: 5,
            name: 'Gemma 4 E2B',
            description: 'MMLU Pro 60,0 %, LiveCodeBench v6 44,0 %, GPQA Diamond 43,4 %. 4,6-7,5 GB bei Ollama. 128K Kontext. ollama pull gemma4:e2b',
          },
          {
            '@type': 'ListItem',
            position: 6,
            name: 'Qwen3.5 0.8B',
            description: 'MMLU-Pro 29,7 (ohne Thinking). 1,2-1,3 GB bei Ollama. 256K Kontext. Kleinstes Modell, das sich zu betreiben lohnt. ollama run qwen3.5:0.8b',
          },
        ],
      },
      faqSchema: {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Was ist das beste kleine LLM für den lokalen Betrieb?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Für die meisten Nutzer mit 8 GB RAM oder mehr ist das beste kleine lokale LLM 2026 Qwen3.5 4B (Apache 2.0, `ollama run qwen3.5:4b`): Auf der eigenen Modellkarte von Qwen werden MMLU-Pro 79,1 und GPQA Diamond 76,2 angegeben, vor Gemma 4 E4B (69,4 / 58,6) und Phi-4 Mini (52,8 / 25,2). Auf einem Rechner mit 4 GB weichen Sie auf Qwen3.5 2B aus. Es handelt sich um Herstellerangaben mit unterschiedlichen Testaufbauten; die Abstände sind daher als Richtwerte zu verstehen, nicht als exakte Werte.',
            },
          },
          {
            '@type': 'Question',
            name: 'Was ist das beste 4B-Modell?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Qwen3.5 4B ist in diesem Vergleich nach den vom Hersteller angegebenen Reasoning-Benchmarks das stärkste Modell der 4B-Klasse; es bietet zudem ein Kontextfenster von 256K und einen Download von rund 3,3-4,0 GB bei Ollama. Gemma 4 E4B (4,5B effektive Parameter, einschließlich Embeddings etwa 8B) ist der engste Konkurrent und die bessere Wahl, wenn Sie das Google-Ökosystem nutzen möchten, doch der Ollama-Download umfasst 6,6-9,5 GB. Phi-4 Mini 3.8B ist mit 2,5 GB am leichtesten und MIT-lizenziert, liegt bei den Reasoning-Benchmarks aber hinter beiden.',
            },
          },
          {
            '@type': 'Question',
            name: 'Was ist das kleinste LLM, das sich lokal betreiben lässt?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Unter den Modellen, deren Betrieb sich lohnt, ist Qwen3.5 0.8B in diesem Vergleich das kleinste -- ein Download von 1,2-1,3 GB bei Ollama mit einem Kontextfenster von 256K. Es genügt für Klassifikation, Schlagwort-Extraktion und kurze Umformulierungen, doch sein vom Hersteller angegebener MMLU-Pro-Wert von 29,7 (ohne Thinking) zeigt, dass es bei allem Mehrstufigen scheitert. Noch kleinere Modelle gibt es, aber unterhalb von etwa 1B Parametern verliert der Text schon nach wenigen Sätzen den Zusammenhang; sie eignen sich eher als Autovervollständigung denn als Assistent.',
            },
          },
          {
            '@type': 'Question',
            name: 'Was ist das kleinste lokale LLM, das nützliche Ergebnisse liefert?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Ab etwa 2B Parametern werden die Ergebnisse für Zusammenfassungen, einfache Fragen und Antworten sowie Umformulierungen verlässlich. Qwen3.5 2B (Download 2,7-3,1 GB) ist das kleinste Modell hier, das wir für echte Arbeit einsetzen würden; Qwen3.5 0.8B ist die Untergrenze bei der Hardware, nicht bei der Qualität. Wenn Sie 4 GB oder mehr erübrigen können, bringt ein 4B-Modell bei der Kohärenz einen großen Sprung für wenig zusätzlichen Speicher.',
            },
          },
          {
            '@type': 'Question',
            name: 'Läuft ein kleines Modell auf einem Smartphone?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Ja. Qwen beschreibt die Modelle Qwen3.5 0.8B und 2B als für Edge-Geräte gebaut, und Google positioniert Gemma 4 E2B und E4B für Smartphones und Laptops. Ollama und LM Studio laufen weder unter iOS noch unter Android, daher braucht es für Mobilgeräte eine eigene App oder ein eigenes Framework; die tatsächliche Geschwindigkeit hängt stark vom Chip des Telefons und von der Laufzeitumgebung ab. Prüfen Sie vor dem Download die Modellliste der jeweiligen App.',
            },
          },
          {
            '@type': 'Question',
            name: 'Eignen sich kleine Modelle für Zusammenfassungen?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Ja -- Zusammenfassungen gehören zu ihren stärksten Einsatzgebieten. Alle sechs Modelle hier haben ein Kontextfenster von mindestens 128K Token, die Dokumentlänge ist also selten die Grenze; entscheidend ist, wie gut das Modell Anweisungen über eine lange Eingabe hinweg befolgt. Qwen3.5 4B und Gemma 4 E4B sind am zuverlässigsten; bei 0.8B-Modellen sollten Sie die Eingaben kurz und die Ausgaben einfach halten.',
            },
          },
          {
            '@type': 'Question',
            name: 'Wie viel schneller ist ein 2B-Modell als ein 7B-Modell auf derselben Hardware?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Rechnerisch hat ein 2B-Modell in Q4_K_M rund 1,2 GB Gewichte, ein 7B-Modell rund 4,3 GB; wo die Speicherbandbreite begrenzt, kann es damit bis zu etwa 3,5-mal so schnell sein (Schätzung, nicht gemessen). Auf der CPU spürbar schneller, wobei der Faktor stark von Hardware und Quantisierung abhängt -- Googles eigene Angaben für Gemma 4 E2B nennen ~7,6 Token/Sek. beim Decodieren auf einem Raspberry Pi 5, während unabhängige Berichte zu x86-CPUs je nach Quantisierungsstufe 8-48 Token/Sek. nennen. Auf einer GPU schrumpft der Geschwindigkeitsvorteil, weil der GPU-Durchsatz weniger stark von der Modellgröße begrenzt wird. Prüfen Sie aktuelle Benchmarks für Ihre konkrete Hardware, statt von einem festen Faktor auszugehen.',
            },
          },
          {
            '@type': 'Question',
            name: 'Unterstützen kleine Modelle Function Calling?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Manche ja. Laut der Modellkarte von Qwen3.5 zeichnet sich die Familie bei Tool Calling aus, und Gemma 4 E4B gibt auf Googles Karte einen agentischen Tau2-Wert von 42,2 % an (E2B: 24,5 %); E4B ist von beiden daher die sicherere Wahl für Tool-Nutzung. Prüfen Sie die Dokumentation des jeweiligen Modells, bevor Sie eine Pipeline bauen, die auf strukturierte Ausgaben angewiesen ist, denn die Unterstützung variiert je nach Version und Laufzeitumgebung.',
            },
          },
          {
            '@type': 'Question',
            name: 'Welches kleine Modell ist am besten für andere Sprachen als Englisch?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Qwen3.5 4B und Gemma 4 E4B liegen beim mehrsprachigen Benchmark MMMLU praktisch gleichauf (76,1 gegenüber 76,6 laut ihren Modellkarten), und beide sind deutlich besser als die Modelle der 2B-Klasse. Für Chinesisch, Japanisch, Koreanisch oder Arabisch auf einem Rechner mit 4 GB ist Qwen3.5 2B die praktische Wahl. Einen breiteren Sprachvergleich finden Sie im [mehrsprachigen Vergleich Qwen vs. Llama vs. Mistral](/de/local-llms/qwen-vs-llama-vs-mistral).',
            },
          },
          {
            '@type': 'Question',
            name: 'Sollte ich bei einem kleinen Modell den Thinking-Modus verwenden?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Für einfache Aufgaben in der Regel nicht. Qwen3.5-Modelle denken standardmäßig, was vor der Antwort viele zusätzliche Token verbraucht und sich auf der CPU langsam anfühlt. Schalten Sie Thinking für Chat, Umformulierungen und Extraktion aus (in Ollama: `ollama run qwen3.5:4b --think=false`); aktivieren Sie es nur für Mathematik, Logik oder mehrstufige Probleme, bei denen Genauigkeit wichtiger ist als Tempo.',
            },
          },
          {
            '@type': 'Question',
            name: 'Lohnt sich Llama 3.2 noch?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Es wird hier nicht mehr gelistet. Llama 3.2 1B und 3B (2024) sind älter als jedes Modell auf dieser Seite, und die neueren 2B-4B-Modelle oben leisten bei ähnlicher Größe mehr. Llama 3.2 bleibt nützlich, wenn ein Tool oder Fine-Tune, auf das Sie angewiesen sind, darauf aufbaut.',
            },
          },
          {
            '@type': 'Question',
            name: 'Wie viel RAM braucht ein 4B-Modell?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Rechnen Sie bei einem 4B-Modell mit 4-Bit-Quantisierung mit etwa 4-5 GB freiem Speicher -- Ollama listet Qwen3.5 4B mit 3,3-4,0 GB und Phi-4 Mini mit 2,5 GB -- zuzüglich Platz für das Kontextfenster und Ihr Betriebssystem. Ein Rechner mit 8 GB ist komfortabel; 4 GB sind es nicht. Gemma 4 E4B ist die Ausnahme: Sein angegebener Download umfasst 6,6-9,5 GB, daher braucht es für komfortable Nutzung einen Rechner mit 12-16 GB.',
            },
          },
          {
            '@type': 'Question',
            name: 'Kann ich zwei kleine Modelle gleichzeitig betreiben?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Ja, sofern der gesamte RAM ausreicht. Zwei Modelle der 2B-Klasse in Q4_K_M belegen zusammen etwa 6 GB -- machbar auf einem Rechner mit 8 GB und schlankem Betriebssystem. Ollama kann je nach Einstellungen und verfügbarem Speicher mehrere Modelle gleichzeitig geladen halten, oder Sie starten zwei Ollama-Instanzen auf unterschiedlichen Ports (OLLAMA_HOST=:11434 und OLLAMA_HOST=:11435). Das ist nützlich, um Ausgaben im A/B-Test zu vergleichen.',
            },
          },
          {
            '@type': 'Question',
            name: 'Funktionieren kleine Modelle für RAG (Retrieval-Augmented Generation)?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Für einfaches RAG ja. Qwen3.5 4B und Phi-4 Mini können Fragen zu abgerufenen Dokumentausschnitten zuverlässig beantworten. Bei RAG über große Wissensbasen, die mehrstufiges Schlussfolgern erfordern, arbeiten Modelle ab 7B konsistenter. Die LocalDocs-Funktion von GPT4All lässt ein kleines Modell Fragen zu Dokumenten beantworten und funktioniert gut für persönliche Dokumentensammlungen.',
            },
          },
          {
            '@type': 'Question',
            name: 'Welches kleine LLM ist am besten zum Programmieren?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Für 6 GB RAM ist die Wahl dieser Seite für englisches Reasoning und Programmierhilfe Phi-4 Mini 3.8B (`ollama run phi4-mini`). Modelle um 4B bewältigen einfachen Code und Code-Erklärungen; umfangreiche oder anspruchsvolle Codegenerierung ist deutlich schwächer als mit 7-9B-Modellen. Für größere Aufgaben siehe [die besten lokalen LLMs zum Programmieren](/de/local-llms/best-local-llms-for-coding).',
            },
          },
          {
            '@type': 'Question',
            name: 'Gibt es schon ein kleines Qwen4-Modell für Rechner mit 8 GB?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Stand dieser Aktualisierung nicht. Das offizielle [Qwen4-Repository](https://github.com/QwenLM/Qwen4) führt Qwen4-35B-A3B (hinzugefügt am 4. Dezember 2026) als einziges offenes Qwen4-Modell auf, und es ist für einen 8-GB-Rechner viel zu groß. Bis Qwen kleinere Qwen4-Gewichte veröffentlicht, bleiben die Empfehlungen auf dieser Seite die praktische Wahl. PromptQuorum hat Qwen4 nicht getestet.',
            },
          },
          {
            '@type': 'Question',
            name: 'Ist Qwen4-35B-A3B ein kleines Modell, weil nur 3B Parameter aktiv sind?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Nein. Ein Mixture-of-Experts-Modell rechnet pro Token mit etwa 3B aktiven Parametern, aber alle 35B Parameter müssen trotzdem im Speicher liegen. Rechnerisch ergeben 35 Milliarden Gewichte mit rund 4,9 Bit je Gewicht etwa 21 GB, noch ohne Kontext-Cache; das Modell zielt daher auf Rechner der 24-GB-Klasse, nicht auf 8 GB. Die Formel finden Sie in [LLM-Quantisierung erklärt](/de/local-llms/llm-quantization-explained).',
            },
          },
          {
            '@type': 'Question',
            name: 'Wie schätze ich vor dem Download, ob ein kleines Modell in meinen RAM passt?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Multiplizieren Sie die Parameterzahl mit den Bit je Gewicht und teilen Sie durch 8. Ein 4B-Modell mit etwa 4,9 Bit je Gewicht (Q4_K_M) braucht allein für die Gewichte rund 2,4 GB. Hinzu kommen Kontext-Cache und Laufzeit-Overhead; der tatsächliche Download in der Ollama-Bibliothek ist größer, weil manche Dateien auch Embeddings oder Vision-Teile enthalten. Details stehen in [LLM-Quantisierung erklärt](/de/local-llms/llm-quantization-explained).',
            },
          },
        ],
      },
      sections: {
        tldr: {
          id: 'key-takeaways',
          isTldr: true,
          snippetBlocks: [
            {
              type: 'one-sentence',
              text: 'Das beste kleine lokale LLM 2026 ist Qwen3.5 4B für Rechner mit 8 GB RAM, Gemma 4 E4B, wenn Sie Googles multimodales Modell der 4B-Klasse wollen, Phi-4 Mini 3.8B für den kleinsten Speicherbedarf (2,5 GB) sowie Qwen3.5 2B oder 0.8B, wenn der RAM die entscheidende Grenze ist.',
            },
            {
              type: 'plain-terms',
              text: 'Wenn Ihr Computer 4-8 GB RAM hat, können Sie trotzdem ein leistungsfähiges KI-Modell lokal betreiben -- Sie müssen nur ein kleines wählen. Modelle mit etwa 4 Milliarden Parametern bewältigen heute Zusammenfassungen, Fragen und Antworten, Umformulierungen und einfaches Programmieren gut. Modelle unter 2 Milliarden Parametern sind die kleinsten, die sich sinnvoll betreiben lassen, schaffen aber nur einfache, kurze Aufgaben.',
            },
          ],
          items: [
            '**Bestes kleines LLM insgesamt (4B-Klasse):** Qwen3.5 4B -- MMLU-Pro 79,1, GPQA Diamond 76,2, 256K Kontext, 3,3-4,0 GB bei Ollama, Apache 2.0.',
            '**Beste 4B-Alternative:** Gemma 4 E4B -- MMLU-Pro 69,4, multimodal, 128K Kontext; belegt mehr Speicherplatz und RAM (6,6-9,5 GB bei Ollama).',
            '**Leichtestes Modell der 4B-Klasse:** Phi-4 Mini 3.8B -- 2,5 GB, 128K Kontext, MIT-Lizenz, MMLU 67,3.',
            '**Am besten für Rechner mit 4 GB:** Qwen3.5 2B -- 2,7-3,1 GB, 256K Kontext, läuft dort, wo 4B-Modelle nicht mehr passen.',
            '**Kleinstes Modell, das sich zu betreiben lohnt:** Qwen3.5 0.8B -- 1,2-1,3 GB, nur für Klassifikation und kurze Umformulierungen.',
          ],
        },
        whatIsSmall: {
          id: 'what-is-small-llm',
          title: 'Was ist ein „kleines" lokales LLM, und wann sollten Sie eines einsetzen?',
          content: [
            '**Ein kleines lokales LLM ist in der Regel ein Modell mit etwa 4 Milliarden Parametern oder weniger.** Bei 4-Bit-Quantisierung umfassen diese Modelle etwa 1-4 GB Download (Gemma 4 mit seinem Konzept der effektiven Parameter ist die Ausnahme, siehe unten) -- gut machbar für Einsteiger-Laptops mit 4-8 GB Gesamtspeicher.',
            'Kleine Modelle eignen sich für Zusammenfassungen, einfache Fragen und Antworten, die Erklärung von Code-Schnipseln, kurze Übersetzungen, Umformulierungen und Klassifikation. Für lange, mehrstufige Argumentationsketten, umfangreiche Code-Generierung oder zusammenhängende Langtexte sind sie nicht geeignet.',
            'Der Qualitätsabstand zwischen einem 4B- und einem 7-9B-Modell ist weiterhin real. Wenn Ihr Rechner 8 GB oder mehr und etwas Spielraum hat, ist ein 7-9B-Modell wie Qwen3.5 9B (6,6-7,6 GB bei Ollama) meist die bessere Wahl. Empfehlungen für 7B-Modelle finden Sie unter [Beste lokale LLM-Modelle für Einsteiger](/de/local-llms/best-beginner-local-llm-models).',
          ],
        },
        modelSelectionGuide: {
          id: 'model-selection-guide',
          title: 'Welches kleine Modell sollten Sie verwenden? Schnelle Entscheidungshilfe',
          items: [
            '**8 GB RAM oder mehr, beste Qualität gewünscht:** Qwen3.5 4B (`ollama run qwen3.5:4b`).',
            '**Bilder und Text in einem Modell, und Sie haben 12 GB oder mehr:** Gemma 4 E4B (`ollama pull gemma4:e4b`).',
            '**6 GB RAM, Hilfe bei englischem Reasoning oder Programmierung:** Phi-4 Mini 3.8B (`ollama run phi4-mini`).',
            '**4 GB RAM oder nicht-englische Texte:** Qwen3.5 2B (`ollama run qwen3.5:2b`).',
            '**Unter 3 GB freier RAM oder ein Gerät der Raspberry-Pi-Klasse:** Qwen3.5 0.8B (`ollama run qwen3.5:0.8b`), mit Kenntnis seiner Grenzen.',
          ],
        },
        qwen35_4b: {
          id: 'qwen3-5-4b',
          title: 'Qwen3.5 4B -- Bestes kleines LLM insgesamt (bestes 4B-Modell)',
          content: [
            '**Qwen3.5 4B ist in diesem Vergleich das stärkste Modell der 4B-Klasse, mit MMLU-Pro 79,1, GPQA Diamond 76,2 und LiveCodeBench v6 55,8 laut Qwens eigener Modellkarte.** Es erschien Anfang 2026 als Teil der Serie Qwen3.5 Small unter Apache 2.0, verarbeitet Text und Bilder, unterstützt Tool Calling und hat ein natives Kontextfenster von 262.144 Token.',
            'Zwei Dinge sollten Sie wissen. Erstens denken Qwen3.5-Modelle standardmäßig, was das Reasoning verbessert, auf der CPU aber langsam ist -- schalten Sie Thinking bei einfachen Aufgaben aus. Zweitens gibt die Modellkarte nicht an, in welchem Modus die Spitzenwerte gemessen wurden, und Qwens Testaufbau unterscheidet sich von denen von Google und Microsoft; vergleichen Sie die Zahlen daher als Richtwerte und nicht Punkt für Punkt.',
          ],
          rows: [
            { Eigenschaft: 'MMLU-Pro', Wert: '79,1 (vom Hersteller angegeben)' },
            { Eigenschaft: 'GPQA Diamond', Wert: '76,2 (vom Hersteller angegeben)' },
            { Eigenschaft: 'LiveCodeBench v6', Wert: '55,8 (vom Hersteller angegeben)' },
            { Eigenschaft: 'Download (Ollama)', Wert: '3,3-4,0 GB' },
            { Eigenschaft: 'Kontext', Wert: '256K Token' },
            { Eigenschaft: 'Lizenz', Wert: 'Apache 2.0' },
            { Eigenschaft: 'Ollama-Befehl', Wert: 'ollama run qwen3.5:4b' },
          ],
          columns: ['Eigenschaft', 'Wert'],
        },
        gemma4_e4b: {
          id: 'gemma-4-e4b',
          title: 'Gemma 4 E4B -- Bestes multimodales Modell der 4B-Klasse',
          content: [
            '**Google Gemma 4 E4B erreicht laut Googles Modellkarte 69,4 % bei MMLU-Pro, 52,0 % bei LiveCodeBench v6 und 58,6 % bei GPQA Diamond.** „E4B" steht für 4,5B effektive Parameter; einschließlich der schichtweisen Embeddings hat das Modell rund 8B Parameter, weshalb der Ollama-Download trotz der Bezeichnung „4B" 6,6-9,5 GB umfasst. Es verarbeitet Text und Bilder, hat ein Kontextfenster von 128K und steht unter Apache 2.0.',
            'Wählen Sie E4B statt Qwen3.5 4B, wenn Sie Googles Ökosystem, starke mehrsprachige Ergebnisse (MMMLU 76,6 %) oder einen agentischen Tau2-Wert von 42,2 % wünschen. Wählen Sie Qwen3.5 4B, wenn Sie dieselbe Qualitätsklasse mit etwa der Hälfte an Speicherplatz und RAM möchten.',
          ],
          rows: [
            { Eigenschaft: 'MMLU Pro', Wert: '69,4 %' },
            { Eigenschaft: 'LiveCodeBench v6', Wert: '52,0 %' },
            { Eigenschaft: 'GPQA Diamond', Wert: '58,6 %' },
            { Eigenschaft: 'Download (Ollama)', Wert: '6,6-9,5 GB' },
            { Eigenschaft: 'Kontext', Wert: '128K Token' },
            { Eigenschaft: 'Lizenz', Wert: 'Apache 2.0' },
            { Eigenschaft: 'Ollama-Befehl', Wert: 'ollama pull gemma4:e4b' },
          ],
          columns: ['Eigenschaft', 'Wert'],
        },
        phi4mini: {
          id: 'phi-4-mini',
          title: 'Phi-4 Mini 3.8B -- Leichtestes Modell der 4B-Klasse (2,5 GB)',
          content: [
            '**Microsoft Phi-4 Mini erreicht laut Modellkarte 67,3 % bei MMLU und 52,8 % bei MMLU-Pro, bei einem Download von 2,5 GB -- der kleinste Speicherbedarf aller 4B-Modelle hier.** Es steht unter der MIT-Lizenz, hat ein Kontextfenster von 128K und wurde mit kuratierten synthetischen Daten trainiert, die auf Reasoning ausgerichtet sind.',
            'Bei den Reasoning-Benchmarks liegt es hinter Qwen3.5 4B und Gemma 4 E4B (GPQA 25,2 gegenüber 76,2 und 58,6). Wählen Sie es daher, wenn der Speicher die Grenze setzt -- Rechner mit 6 GB -- oder wenn Sie die freizügige MIT-Lizenz wünschen.',
          ],
          rows: [
            { Eigenschaft: 'MMLU (5-shot)', Wert: '67,3 %' },
            { Eigenschaft: 'MMLU-Pro', Wert: '52,8 %' },
            { Eigenschaft: 'GPQA Diamond', Wert: '25,2 %' },
            { Eigenschaft: 'Download (Ollama)', Wert: '2,5 GB' },
            { Eigenschaft: 'Kontext', Wert: '128K Token' },
            { Eigenschaft: 'Lizenz', Wert: 'MIT' },
            { Eigenschaft: 'Ollama-Befehl', Wert: 'ollama run phi4-mini' },
          ],
          columns: ['Eigenschaft', 'Wert'],
        },
        qwen35_2b: {
          id: 'qwen3-5-2b',
          title: 'Qwen3.5 2B -- Am besten für Rechner mit 4 GB',
          content: [
            '**Qwen3.5 2B ist die beste Wahl, wenn ein 4B-Modell nicht mehr passt.** Laut Qwens Modellkarte erreicht es MMLU-Pro 55,3 im Modus ohne Thinking und 66,5 im Thinking-Modus sowie GPQA 51,6 im Thinking-Modus. Der Download umfasst bei Ollama 2,7-3,1 GB; das Modell verarbeitet Bilder, hat ein Kontextfenster von 256K und steht unter Apache 2.0.',
            'Im Vergleich zum 0.8B-Modell ist es beim Befolgen von Anweisungen deutlich verlässlicher (IFEval 61,2 gegenüber 52,1 ohne Thinking) und das kleinste Modell hier, das wir für echte Zusammenfassungen und Frage-Antwort-Aufgaben einsetzen würden.',
          ],
          rows: [
            { Eigenschaft: 'MMLU-Pro', Wert: '55,3 % ohne Thinking / 66,5 % mit Thinking' },
            { Eigenschaft: 'GPQA', Wert: '51,6 % (mit Thinking)' },
            { Eigenschaft: 'Download (Ollama)', Wert: '2,7-3,1 GB' },
            { Eigenschaft: 'Kontext', Wert: '256K Token' },
            { Eigenschaft: 'Lizenz', Wert: 'Apache 2.0' },
            { Eigenschaft: 'Ollama-Befehl', Wert: 'ollama run qwen3.5:2b' },
          ],
          columns: ['Eigenschaft', 'Wert'],
        },
        gemma4_e2b: {
          id: 'gemma-4-e2b',
          title: 'Gemma 4 E2B -- Option für Edge-Geräte und Multimodalität',
          content: [
            '**Google Gemma 4 E2B erreicht laut Googles Modellkarte 60,0 % bei MMLU Pro, 44,0 % bei LiveCodeBench v6 und 43,4 % bei GPQA Diamond.** Die effektive Parameterzahl beträgt 2,3B (5,1B einschließlich der schichtweisen Embeddings). Die Angabe der effektiven Parameter bedeutet nicht, dass die Datei 2 GB groß ist: Ollama gibt den Download mit 4,6-7,5 GB an, es braucht für Ergebnisse einer ähnlichen Klasse also mehr Speicher als Qwen3.5 2B.',
            'Es hat ein Kontextfenster von 128K, verarbeitet Bilder und steht unter Apache 2.0. Der CPU-Durchsatz variiert je nach Hardware und Quantisierung (Google nennt ~7,6 Token/Sek. beim Decodieren auf einem Raspberry Pi 5; unabhängige x86-Berichte nennen 8-48 Token/Sek.). Wählen Sie es für Edge-Geräte, auf denen Sie Googles Tooling nutzen möchten; andernfalls ist Qwen3.5 2B schlanker.',
          ],
          rows: [
            { Eigenschaft: 'MMLU Pro', Wert: '60,0 %' },
            { Eigenschaft: 'LiveCodeBench v6', Wert: '44,0 %' },
            { Eigenschaft: 'GPQA Diamond', Wert: '43,4 %' },
            { Eigenschaft: 'Download (Ollama)', Wert: '4,6-7,5 GB' },
            { Eigenschaft: 'Kontext', Wert: '128K Token' },
            { Eigenschaft: 'Lizenz', Wert: 'Apache 2.0' },
            { Eigenschaft: 'Ollama-Befehl', Wert: 'ollama pull gemma4:e2b' },
          ],
          columns: ['Eigenschaft', 'Wert'],
        },
        qwen35_08b: {
          id: 'qwen3-5-0-8b',
          title: 'Qwen3.5 0.8B -- Kleinstes Modell, das sich zu betreiben lohnt',
          content: 'Qwen3.5 0.8B ist das kleinste Modell in diesem Vergleich: ein Download von 1,2-1,3 GB bei Ollama mit einem Kontextfenster von 256K und Apache-2.0-Lizenz. Sein vom Hersteller angegebenes MMLU-Pro beträgt 29,7 (ohne Thinking) und 42,3 (mit Thinking), GPQA 11,9 -- genug für Klassifikation, Schlagwort-Extraktion und kurze Umformulierungen, aber nicht für mehrstufiges Schlussfolgern oder lange Antworten. Setzen Sie es nur ein, wenn der RAM tatsächlich die entscheidende Grenze ist (weniger als 3 GB verfügbar), auf Einplatinencomputern oder als schneller Vorfilter in einer Pipeline.',
          rows: [
            { Eigenschaft: 'MMLU-Pro', Wert: '29,7 % ohne Thinking / 42,3 % mit Thinking' },
            { Eigenschaft: 'GPQA', Wert: '11,9 % (mit Thinking)' },
            { Eigenschaft: 'Download (Ollama)', Wert: '1,2-1,3 GB' },
            { Eigenschaft: 'Kontext', Wert: '256K Token' },
            { Eigenschaft: 'Ollama-Befehl', Wert: 'ollama run qwen3.5:0.8b' },
          ],
          columns: ['Eigenschaft', 'Wert'],
        },
        comparisonTable: {
          id: 'comparison-table',
          title: 'Vollständiger Vergleich: Beste kleine lokale LLMs (Klasse 0.8B-4B)',
          rows: [
            {
              Modell: 'Qwen3.5 4B',
              'MMLU-Pro': '79,1',
              'GPQA Diamond': '76,2',
              'Download (Ollama)': '3,3-4,0 GB',
              Kontext: '256K',
              'Am besten für': 'Bestes 4B-Modell insgesamt',
            },
            {
              Modell: 'Gemma 4 E4B',
              'MMLU-Pro': '69,4',
              'GPQA Diamond': '58,6',
              'Download (Ollama)': '6,6-9,5 GB',
              Kontext: '128K',
              'Am besten für': 'Multimodal, Google-Ökosystem',
            },
            {
              Modell: 'Phi-4 Mini 3.8B',
              'MMLU-Pro': '52,8',
              'GPQA Diamond': '25,2',
              'Download (Ollama)': '2,5 GB',
              Kontext: '128K',
              'Am besten für': 'Leichtestes Modell der 4B-Klasse, MIT',
            },
            {
              Modell: 'Qwen3.5 2B',
              'MMLU-Pro': '55,3 / 66,5',
              'GPQA Diamond': '51,6',
              'Download (Ollama)': '2,7-3,1 GB',
              Kontext: '256K',
              'Am besten für': 'Rechner mit 4 GB',
            },
            {
              Modell: 'Gemma 4 E2B',
              'MMLU-Pro': '60,0',
              'GPQA Diamond': '43,4',
              'Download (Ollama)': '4,6-7,5 GB',
              Kontext: '128K',
              'Am besten für': 'Edge-Geräte',
            },
            {
              Modell: 'Qwen3.5 0.8B',
              'MMLU-Pro': '29,7 / 42,3',
              'GPQA Diamond': '11,9',
              'Download (Ollama)': '1,2-1,3 GB',
              Kontext: '256K',
              'Am besten für': 'Kleinstes brauchbares Modell',
            },
          ],
          columns: ['Modell', 'MMLU-Pro', 'GPQA Diamond', 'Download (Ollama)', 'Kontext', 'Am besten für'],
          note: 'Die Werte sind Herstellerangaben von der jeweiligen Modellkarte oder Ollama-Seite und beruhen auf unterschiedlichen Testaufbauten; „a / b" bedeutet Modus ohne Thinking / mit Thinking. Verstehen Sie sie als Richtwerte. Die Download-Größen sind die von Ollama angegebenen Spannen und enthalten den Vision-Encoder, sofern das Modell einen besitzt.',
        },
        regionalContext: {
          id: 'regional-context',
          title: 'Kleine lokale LLMs nach Region',
          content: [
            '**DACH / EU (DSGVO):** Für Fachkräfte und Mittelständler in Deutschland, Österreich und der Schweiz, die KI auf begrenzter Hardware betreiben -- Außendienst, abgeschottete Umgebungen (Air-Gap), ältere Firmenlaptops -- können kleine lokale Modelle die Inferenz vollständig auf dem Gerät ausführen, ohne Cloud-API-Aufrufe, sofern Laufzeitumgebung und Apps Telemetrie und Synchronisierung deaktiviert haben. Wer Qwen3.5 4B oder Phi-4 Mini auf einem handelsüblichen Firmenlaptop betreibt, behält den gesamten verarbeiteten Text auf dem Gerät, was die Ziele der Datenminimierung nach Art. 5 DSGVO unterstützt; ob ein konkreter Einsatz tatsächlich DSGVO-konform ist, hängt weiterhin von Ihrem gesamten Aufbau ab. Wer das BSI-Grundschutz-Vorgehen anwendet, kann ein lokal betriebenes Modell als eigenen Baustein im Informationsverbund dokumentieren; die Prüfung bleibt Ihre Aufgabe. Die Lizenzen sind freizügig: Phi-4 Mini steht unter MIT, Gemma 4 und Qwen3.5 unter Apache 2.0. Optionen europäischer Herkunft sind in dieser Größe begrenzt; prüfen Sie das aktuelle Angebot von Mistral, falls die EU-Herkunft eine Anforderung ist.',
            '**Japan (METI):** Bei japanischsprachigen Aufgaben in der kleinen Klasse erreichen Qwen3.5 und Gemma 4 E4B laut ihren Modellkarten beide MMMLU-Werte um 76. Probieren Sie auf einem begrenzten Rechner `ollama run qwen3.5:2b` oder `ollama run qwen3.5:4b` für japanische Zusammenfassungen oder Übersetzungen. Der Geschwindigkeitsvorteil kleiner Modelle zählt im Unternehmenseinsatz auf Standard-Büro-Hardware, wobei die tatsächliche Geschwindigkeit von Ihrer CPU und der Quantisierung abhängt.',
            '**China:** Qwen3.5 (Alibaba, Apache 2.0) ist die naheliegende Wahl für den Einsatz kleiner Modelle auf Chinesisch. Für IoT- und Edge-Einsätze unter Chinas Datensicherheitsgesetz (数据安全法) läuft `ollama run qwen3.5:2b` auf einem Linux-Gerät mit etwa 4 GB RAM und verarbeitet Text auf dem Gerät, ohne externe API-Aufrufe; klären Sie Ihre eigenen Compliance-Pflichten gesondert.',
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: 'Welche typischen Fehler passieren beim Betrieb kleiner lokaler LLMs?',
          items: [
            '**Thinking-Modus bei einfachen Aufgaben angelassen:** Qwen3.5-Modelle denken standardmäßig und verbrauchen vor der Antwort viele zusätzliche Token. Schalten Sie es für Chat und Extraktion auf der CPU aus (`--think=false` in Ollama) und heben Sie es sich für Mathematik und Logik auf.',
            '**Q8_0-Quantisierung statt Q4_K_M:** Q8_0 benötigt etwa 1,7-mal so viel RAM wie Q4_K_M bei minimalem Qualitätsgewinn im kleinen Maßstab. Auf einem Rechner mit 4 GB kann Q8_0 Auslagerung (Swap) auslösen und die Inferenz um ein Mehrfaches verlangsamen. Verwenden Sie Q4_K_M als Standard für kleine Modelle.',
            '**Basismodell statt Instruct-Variante:** Basismodelle sind Checkpoints vor dem Fine-Tuning, die das nächste Token vorhersagen und keine Anweisungen befolgen. Fragen Sie eines „Was ist 2+2?", setzt es den Satz womöglich als Quiz fort, statt „4" zu antworten. Verwenden Sie die auf dieser Seite gezeigten Standard-Tags, die instruktionsoptimiert sind.',
            '**Gemma 4 nach seinem Namenszusatz „E2B/E4B" beurteilen:** Die Angabe der effektiven Parameter untertreibt die Download-Größe. Gemma 4 E4B umfasst bei Ollama 6,6-9,5 GB; prüfen Sie die angegebene Größe, bevor Sie es auf einen Rechner mit 8 GB laden.',
            '**Qualität von 7B und mehr von einem kleinen Modell erwarten:** Kleine Modelle bewältigen kurze, klar umrissene Aufgaben. Lange Argumentationsketten, Langtexte und anspruchsvolle Code-Generierung fallen gegenüber 7-9B-Modellen spürbar ab. Reicht die Ausgabequalität nicht, wechseln Sie zu Qwen3.5 9B (6,6-7,6 GB bei Ollama).',
          ],
        },
        quantizationGuide: {
          id: 'quantization-guide',
          title: 'Quantisierung verstehen: RAM gegen Qualität abwägen',
          content: 'Bei rund 4,9 Bit pro Gewicht (Q4_K_M) braucht ein 3B-Modell etwa 1,8 GB für seine Gewichte; Q8_0 (rund 8,5 Bit) braucht etwa 3,2 GB und Q3_K_M (rund 3,9 Bit) etwa 1,5 GB. Das sind aus der Formel berechnete Schätzwerte, keine Messungen; Kontext-Cache und Laufzeit kommen hinzu. Q4_K_M ist die empfohlene Standardwahl.',
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Weiterführende Lektüre',
          items: [
            '[Edge-KI-Silizium für lokale LLMs 2026](/de/power-local-llm/edge-ai-hardware-for-local-llms) -- Was in ein ausgeliefertes Produkt tatsächlich passt: Leistungsbudget, thermisches Design, Joule pro Token, nicht Desktop-Token pro Sekunde.',
            '[Beste lokale LLM-Modelle für Einsteiger](/de/local-llms/best-beginner-local-llm-models) -- Empfehlungen für 7B-Modelle, wenn 8 GB RAM verfügbar sind und die Qualität über 4B hinaus steigen soll',
            '[Ihr erstes lokales LLM ausführen](/de/local-llms/run-first-local-llm) -- Schritt-für-Schritt-Anleitung, um jedes Modell dieser Seite mit Ollama in unter 10 Minuten zu laden und auszuführen',
            '[Lokales LLM auf dem Laptop](/de/local-llms/local-llm-on-laptop) -- Wärme- und Akkumanagement für anhaltende Inferenz auf begrenzter Hardware',
            '[LLM-Quantisierung erklärt](/de/local-llms/llm-quantization-explained) -- warum Q4_K_M der Standard ist und wann Q3_K_M bei extremer RAM-Knappheit infrage kommt',
            '[Beste lokale LLMs für Programmierung](/de/local-llms/best-local-llms-for-coding) -- auf Programmierung spezialisierte Modelle ab 7B, wenn ein 4B-Modell für komplexe Aufgaben nicht reicht',
            '[Fehlerbehebung beim Einrichten lokaler LLMs](/de/local-llms/troubleshooting-local-llm-setup) -- Speicherfehler (OOM), langsame Inferenz und Ladeprobleme beheben, wie sie auf Rechnern mit wenig RAM häufig vorkommen',
            '[Beste 7B-Modelle für Standard-Hardware](/de/local-llms/best-7b-models-consumer-hardware) -- die besten 7B-Modelle für Standard-Hardware',
          ],
        },
        faqSection: {
          id: 'faq',
          title: 'Häufige Fragen zu kleinen lokalen LLM-Modellen',
          faqs: [
            {
              q: 'Was ist das beste kleine LLM für den lokalen Betrieb?',
              a: 'Für die meisten Nutzer mit 8 GB RAM oder mehr ist das beste kleine lokale LLM 2026 Qwen3.5 4B (Apache 2.0, `ollama run qwen3.5:4b`): Auf der eigenen Modellkarte von Qwen werden MMLU-Pro 79,1 und GPQA Diamond 76,2 angegeben, vor Gemma 4 E4B (69,4 / 58,6) und Phi-4 Mini (52,8 / 25,2). Auf einem Rechner mit 4 GB weichen Sie auf Qwen3.5 2B aus. Es handelt sich um Herstellerangaben mit unterschiedlichen Testaufbauten; die Abstände sind daher als Richtwerte zu verstehen, nicht als exakte Werte.',
            },
            {
              q: 'Was ist das beste 4B-Modell?',
              a: 'Qwen3.5 4B ist in diesem Vergleich nach den vom Hersteller angegebenen Reasoning-Benchmarks das stärkste Modell der 4B-Klasse; es bietet zudem ein Kontextfenster von 256K und einen Download von rund 3,3-4,0 GB bei Ollama. Gemma 4 E4B (4,5B effektive Parameter, einschließlich Embeddings etwa 8B) ist der engste Konkurrent und die bessere Wahl, wenn Sie das Google-Ökosystem nutzen möchten, doch der Ollama-Download umfasst 6,6-9,5 GB. Phi-4 Mini 3.8B ist mit 2,5 GB am leichtesten und MIT-lizenziert, liegt bei den Reasoning-Benchmarks aber hinter beiden.',
            },
            {
              q: 'Was ist das kleinste LLM, das sich lokal betreiben lässt?',
              a: 'Unter den Modellen, deren Betrieb sich lohnt, ist Qwen3.5 0.8B in diesem Vergleich das kleinste -- ein Download von 1,2-1,3 GB bei Ollama mit einem Kontextfenster von 256K. Es genügt für Klassifikation, Schlagwort-Extraktion und kurze Umformulierungen, doch sein vom Hersteller angegebener MMLU-Pro-Wert von 29,7 (ohne Thinking) zeigt, dass es bei allem Mehrstufigen scheitert. Noch kleinere Modelle gibt es, aber unterhalb von etwa 1B Parametern verliert der Text schon nach wenigen Sätzen den Zusammenhang; sie eignen sich eher als Autovervollständigung denn als Assistent.',
            },
            {
              q: 'Was ist das kleinste lokale LLM, das nützliche Ergebnisse liefert?',
              a: 'Ab etwa 2B Parametern werden die Ergebnisse für Zusammenfassungen, einfache Fragen und Antworten sowie Umformulierungen verlässlich. Qwen3.5 2B (Download 2,7-3,1 GB) ist das kleinste Modell hier, das wir für echte Arbeit einsetzen würden; Qwen3.5 0.8B ist die Untergrenze bei der Hardware, nicht bei der Qualität. Wenn Sie 4 GB oder mehr erübrigen können, bringt ein 4B-Modell bei der Kohärenz einen großen Sprung für wenig zusätzlichen Speicher.',
            },
            {
              q: 'Läuft ein kleines Modell auf einem Smartphone?',
              a: 'Ja. Qwen beschreibt die Modelle Qwen3.5 0.8B und 2B als für Edge-Geräte gebaut, und Google positioniert Gemma 4 E2B und E4B für Smartphones und Laptops. Ollama und LM Studio laufen weder unter iOS noch unter Android, daher braucht es für Mobilgeräte eine eigene App oder ein eigenes Framework; die tatsächliche Geschwindigkeit hängt stark vom Chip des Telefons und von der Laufzeitumgebung ab. Prüfen Sie vor dem Download die Modellliste der jeweiligen App.',
            },
            {
              q: 'Eignen sich kleine Modelle für Zusammenfassungen?',
              a: 'Ja -- Zusammenfassungen gehören zu ihren stärksten Einsatzgebieten. Alle sechs Modelle hier haben ein Kontextfenster von mindestens 128K Token, die Dokumentlänge ist also selten die Grenze; entscheidend ist, wie gut das Modell Anweisungen über eine lange Eingabe hinweg befolgt. Qwen3.5 4B und Gemma 4 E4B sind am zuverlässigsten; bei 0.8B-Modellen sollten Sie die Eingaben kurz und die Ausgaben einfach halten.',
            },
            {
              q: 'Wie viel schneller ist ein 2B-Modell als ein 7B-Modell auf derselben Hardware?',
              a: 'Rechnerisch hat ein 2B-Modell in Q4_K_M rund 1,2 GB Gewichte, ein 7B-Modell rund 4,3 GB; wo die Speicherbandbreite begrenzt, kann es damit bis zu etwa 3,5-mal so schnell sein (Schätzung, nicht gemessen). Auf der CPU spürbar schneller, wobei der Faktor stark von Hardware und Quantisierung abhängt -- Googles eigene Angaben für Gemma 4 E2B nennen ~7,6 Token/Sek. beim Decodieren auf einem Raspberry Pi 5, während unabhängige Berichte zu x86-CPUs je nach Quantisierungsstufe 8-48 Token/Sek. nennen. Auf einer GPU schrumpft der Geschwindigkeitsvorteil, weil der GPU-Durchsatz weniger stark von der Modellgröße begrenzt wird. Prüfen Sie aktuelle Benchmarks für Ihre konkrete Hardware, statt von einem festen Faktor auszugehen.',
            },
            {
              q: 'Unterstützen kleine Modelle Function Calling?',
              a: 'Manche ja. Laut der Modellkarte von Qwen3.5 zeichnet sich die Familie bei Tool Calling aus, und Gemma 4 E4B gibt auf Googles Karte einen agentischen Tau2-Wert von 42,2 % an (E2B: 24,5 %); E4B ist von beiden daher die sicherere Wahl für Tool-Nutzung. Prüfen Sie die Dokumentation des jeweiligen Modells, bevor Sie eine Pipeline bauen, die auf strukturierte Ausgaben angewiesen ist, denn die Unterstützung variiert je nach Version und Laufzeitumgebung.',
            },
            {
              q: 'Welches kleine Modell ist am besten für andere Sprachen als Englisch?',
              a: 'Qwen3.5 4B und Gemma 4 E4B liegen beim mehrsprachigen Benchmark MMMLU praktisch gleichauf (76,1 gegenüber 76,6 laut ihren Modellkarten), und beide sind deutlich besser als die Modelle der 2B-Klasse. Für Chinesisch, Japanisch, Koreanisch oder Arabisch auf einem Rechner mit 4 GB ist Qwen3.5 2B die praktische Wahl. Einen breiteren Sprachvergleich finden Sie im [mehrsprachigen Vergleich Qwen vs. Llama vs. Mistral](/de/local-llms/qwen-vs-llama-vs-mistral).',
            },
            {
              q: 'Sollte ich bei einem kleinen Modell den Thinking-Modus verwenden?',
              a: 'Für einfache Aufgaben in der Regel nicht. Qwen3.5-Modelle denken standardmäßig, was vor der Antwort viele zusätzliche Token verbraucht und sich auf der CPU langsam anfühlt. Schalten Sie Thinking für Chat, Umformulierungen und Extraktion aus (in Ollama: `ollama run qwen3.5:4b --think=false`); aktivieren Sie es nur für Mathematik, Logik oder mehrstufige Probleme, bei denen Genauigkeit wichtiger ist als Tempo.',
            },
            {
              q: 'Lohnt sich Llama 3.2 noch?',
              a: 'Es wird hier nicht mehr gelistet. Llama 3.2 1B und 3B (2024) sind älter als jedes Modell auf dieser Seite, und die neueren 2B-4B-Modelle oben leisten bei ähnlicher Größe mehr. Llama 3.2 bleibt nützlich, wenn ein Tool oder Fine-Tune, auf das Sie angewiesen sind, darauf aufbaut.',
            },
            {
              q: 'Wie viel RAM braucht ein 4B-Modell?',
              a: 'Rechnen Sie bei einem 4B-Modell mit 4-Bit-Quantisierung mit etwa 4-5 GB freiem Speicher -- Ollama listet Qwen3.5 4B mit 3,3-4,0 GB und Phi-4 Mini mit 2,5 GB -- zuzüglich Platz für das Kontextfenster und Ihr Betriebssystem. Ein Rechner mit 8 GB ist komfortabel; 4 GB sind es nicht. Gemma 4 E4B ist die Ausnahme: Sein angegebener Download umfasst 6,6-9,5 GB, daher braucht es für komfortable Nutzung einen Rechner mit 12-16 GB.',
            },
            {
              q: 'Kann ich zwei kleine Modelle gleichzeitig betreiben?',
              a: 'Ja, sofern der gesamte RAM ausreicht. Zwei Modelle der 2B-Klasse in Q4_K_M belegen zusammen etwa 6 GB -- machbar auf einem Rechner mit 8 GB und schlankem Betriebssystem. Ollama kann je nach Einstellungen und verfügbarem Speicher mehrere Modelle gleichzeitig geladen halten, oder Sie starten zwei Ollama-Instanzen auf unterschiedlichen Ports (OLLAMA_HOST=:11434 und OLLAMA_HOST=:11435). Das ist nützlich, um Ausgaben im A/B-Test zu vergleichen.',
            },
            {
              q: 'Funktionieren kleine Modelle für RAG (Retrieval-Augmented Generation)?',
              a: 'Für einfaches RAG ja. Qwen3.5 4B und Phi-4 Mini können Fragen zu abgerufenen Dokumentausschnitten zuverlässig beantworten. Bei RAG über große Wissensbasen, die mehrstufiges Schlussfolgern erfordern, arbeiten Modelle ab 7B konsistenter. Die LocalDocs-Funktion von GPT4All lässt ein kleines Modell Fragen zu Dokumenten beantworten und funktioniert gut für persönliche Dokumentensammlungen.',
            },
            {
              q: 'Welches kleine LLM ist am besten zum Programmieren?',
              a: 'Für 6 GB RAM ist die Wahl dieser Seite für englisches Reasoning und Programmierhilfe Phi-4 Mini 3.8B (`ollama run phi4-mini`). Modelle um 4B bewältigen einfachen Code und Code-Erklärungen; umfangreiche oder anspruchsvolle Codegenerierung ist deutlich schwächer als mit 7-9B-Modellen. Für größere Aufgaben siehe [die besten lokalen LLMs zum Programmieren](/de/local-llms/best-local-llms-for-coding).',
            },
            {
              q: 'Gibt es schon ein kleines Qwen4-Modell für Rechner mit 8 GB?',
              a: 'Stand dieser Aktualisierung nicht. Das offizielle [Qwen4-Repository](https://github.com/QwenLM/Qwen4) führt Qwen4-35B-A3B (hinzugefügt am 4. Dezember 2026) als einziges offenes Qwen4-Modell auf, und es ist für einen 8-GB-Rechner viel zu groß. Bis Qwen kleinere Qwen4-Gewichte veröffentlicht, bleiben die Empfehlungen auf dieser Seite die praktische Wahl. PromptQuorum hat Qwen4 nicht getestet.',
            },
            {
              q: 'Ist Qwen4-35B-A3B ein kleines Modell, weil nur 3B Parameter aktiv sind?',
              a: 'Nein. Ein Mixture-of-Experts-Modell rechnet pro Token mit etwa 3B aktiven Parametern, aber alle 35B Parameter müssen trotzdem im Speicher liegen. Rechnerisch ergeben 35 Milliarden Gewichte mit rund 4,9 Bit je Gewicht etwa 21 GB, noch ohne Kontext-Cache; das Modell zielt daher auf Rechner der 24-GB-Klasse, nicht auf 8 GB. Die Formel finden Sie in [LLM-Quantisierung erklärt](/de/local-llms/llm-quantization-explained).',
            },
            {
              q: 'Wie schätze ich vor dem Download, ob ein kleines Modell in meinen RAM passt?',
              a: 'Multiplizieren Sie die Parameterzahl mit den Bit je Gewicht und teilen Sie durch 8. Ein 4B-Modell mit etwa 4,9 Bit je Gewicht (Q4_K_M) braucht allein für die Gewichte rund 2,4 GB. Hinzu kommen Kontext-Cache und Laufzeit-Overhead; der tatsächliche Download in der Ollama-Bibliothek ist größer, weil manche Dateien auch Embeddings oder Vision-Teile enthalten. Details stehen in [LLM-Quantisierung erklärt](/de/local-llms/llm-quantization-explained).',
            },
          ],
        },
        sources: {
          id: 'sources',
          title: 'Quellen',
          items: [
            'Modellkarten Qwen3.5-4B, -2B und -0.8B -- huggingface.co/Qwen/Qwen3.5-4B (Benchmarks, Lizenz, Kontextlänge)',
            'Ollama Library: qwen3.5 -- ollama.com/library/qwen3.5 (Tags, Download-Größen, Kontext)',
            'Google Gemma 4 Modellkarte -- huggingface.co/google/gemma-4-E4B-it (Benchmarks E2B und E4B, Lizenz)',
            'Ollama Library: gemma4 -- ollama.com/library/gemma4 (Tags, Download-Größen, Benchmark-Tabelle)',
            'Microsoft Phi-4-mini-instruct Modellkarte -- huggingface.co/microsoft/Phi-4-mini-instruct (MMLU, MMLU-Pro, GPQA, Lizenz)',
            'Ollama Library: phi4-mini -- ollama.com/library/phi4-mini (Download-Größe, Kontext)',
            'Offizielles Qwen4-Repository -- github.com/QwenLM/Qwen4 (Liste offener Modelle und Neuigkeiten)',
          ],
        },
      },
    },
    fr: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      theme: 'Best Models',
      title: 'Meilleurs petits LLM locaux 2026 : top des modèles 4B et le plus petit à exécuter en local',
      last_full_refresh: '2026-12-12',
      dateModified: '2026-12-12',
      next_refresh_due: '2027-06-12',
      current_models_mentioned: ['Qwen3.5 4B', 'Gemma 4 E4B', 'Phi-4 Mini 3.8B', 'Qwen3.5 2B', 'Gemma 4 E2B', 'Qwen3.5 0.8B'],
      seoTitle: 'Meilleur petit LLM 2026 : top modèles 4B et plus petit local',
      intro: 'Le meilleur petit LLM local en 2026 est Qwen3.5 4B pour les machines avec 8 Go de RAM ou plus, suivi de Gemma 4 E4B (multimodal, Google) et de Microsoft Phi-4 Mini 3.8B (le plus léger, 2.5 Go). Pour les machines de 4 Go, Qwen3.5 2B est le mieux adapté, et Qwen3.5 0.8B (environ 1.2 Go) est le plus petit modèle qui vaille la peine d\'être exécuté en local. Les scores sont communiqués par les éditeurs et reposent sur des protocoles d\'évaluation différents : considérez les comparaisons comme indicatives. Cette page remplace les anciennes recommandations Qwen2.5 3B et Llama 3.2, dépassées par les modèles 2B-4B plus récents.',
      metaDescription: 'Meilleurs petits LLM locaux 2026 : Qwen3.5 4B, Gemma 4 E4B et Phi-4 Mini classés, plus les plus petits modèles (0.8B-2B) pour 4-8 Go de RAM.',
      heroImage: '/images/small-local-llm-models-performance-tier-hero-fr.webp',
      publishDate: '2026-04-04',
      leadAnswerBlock: '**Le meilleur petit LLM local en 2026 est Qwen3.5 4B pour les machines de 8 Go ; Qwen3.5 2B convient aux machines de 4 Go, et Qwen3.5 0.8B est le plus petit modèle qui vaille la peine d\'être exécuté.**',
      audience: 'Débutants qui exécutent leur premier LLM local sur du matériel grand public',
      readTime: '8 min de lecture',
      educationalLevel: 'Beginner',
      primaryTerm: 'petit LLM local',
      toc: [
        { label: 'Points clés', anchor: '#key-takeaways' },
        { label: 'Qu\'est-ce qu\'un « petit » LLM local ?', anchor: '#what-is-small-llm' },
        { label: 'Quel modèle choisir ?', anchor: '#model-selection-guide' },
        { label: '#1 Qwen3.5 4B -- Meilleur petit LLM global', anchor: '#qwen3-5-4b' },
        { label: '#2 Gemma 4 E4B -- Meilleur 4B multimodal', anchor: '#gemma-4-e4b' },
        { label: '#3 Phi-4 Mini 3.8B -- Le plus léger de la classe 4B', anchor: '#phi-4-mini' },
        { label: '#4 Qwen3.5 2B -- Idéal pour les machines de 4 Go', anchor: '#qwen3-5-2b' },
        { label: '#5 Gemma 4 E2B -- Option edge', anchor: '#gemma-4-e2b' },
        { label: '#6 Qwen3.5 0.8B -- Le plus petit modèle utilisable', anchor: '#qwen3-5-0-8b' },
        { label: 'Tableau comparatif complet', anchor: '#comparison-table' },
        { label: 'Guide de quantification', anchor: '#quantization-guide' },
        { label: 'Contexte régional', anchor: '#regional-context' },
        { label: 'Erreurs courantes', anchor: '#common-mistakes' },
        { label: 'Lectures complémentaires', anchor: '#related-reading' },
        { label: 'FAQ', anchor: '#faq' },
        { label: 'Sources', anchor: '#sources' },
      ],
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'Meilleurs petits LLM locaux 2026 : top des modèles 4B et le plus petit à exécuter en local',
        description: 'Le meilleur petit LLM local en 2026 est Qwen3.5 4B pour les machines de 8 Go ; Qwen3.5 2B convient aux machines de 4 Go, et Qwen3.5 0.8B est le plus petit modèle qui vaille la peine d\'être exécuté.',
        datePublished: '2026-04-04',
        dateModified: '2026-12-12',
        url: 'https://www.promptquorum.com/fr/local-llms/small-local-llm-models',
        author: {
          '@type': 'Person',
          name: 'Hans Kuepper',
          sameAs: 'https://www.linkedin.com/in/hanskuepper/',
        },
        publisher: {
          '@type': 'Organization',
          name: 'PromptQuorum',
          url: 'https://www.promptquorum.com',
        },
        proficiencyLevel: 'Beginner',
        about: [
          { '@type': 'Thing', name: 'Petit LLM local' },
          { '@type': 'Thing', name: 'Qwen3.5 4B' },
          { '@type': 'Thing', name: 'Gemma 4 E4B' },
          { '@type': 'Thing', name: 'Phi-4 Mini' },
          { '@type': 'Thing', name: 'Inférence à faible RAM' },
        ],
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
      },
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'Meilleurs petits modèles LLM locaux 2026',
        numberOfItems: 6,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Qwen3.5 4B',
            description: 'MMLU-Pro 79.1, GPQA Diamond 76.2 (annoncés par l\'éditeur). 3.3-4.0 Go sur Ollama. Contexte de 256K. Apache 2.0. Meilleur petit LLM global. ollama run qwen3.5:4b',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Gemma 4 E4B',
            description: 'MMLU Pro 69.4 %, LiveCodeBench v6 52.0 %, GPQA Diamond 58.6 %. 6.6-9.5 Go sur Ollama. Contexte de 128K. Apache 2.0. ollama pull gemma4:e4b',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Phi-4 Mini 3.8B',
            description: 'MMLU 67.3 %, MMLU-Pro 52.8 %. 2.5 Go sur Ollama. Contexte de 128K. MIT. Le modèle le plus léger de la classe 4B. ollama run phi4-mini',
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: 'Qwen3.5 2B',
            description: 'MMLU-Pro 55.3 (sans réflexion) / 66.5 (avec réflexion). 2.7-3.1 Go sur Ollama. Contexte de 256K. Idéal pour les machines de 4 Go. ollama run qwen3.5:2b',
          },
          {
            '@type': 'ListItem',
            position: 5,
            name: 'Gemma 4 E2B',
            description: 'MMLU Pro 60.0 %, LiveCodeBench v6 44.0 %, GPQA Diamond 43.4 %. 4.6-7.5 Go sur Ollama. Contexte de 128K. ollama pull gemma4:e2b',
          },
          {
            '@type': 'ListItem',
            position: 6,
            name: 'Qwen3.5 0.8B',
            description: 'MMLU-Pro 29.7 (sans réflexion). 1.2-1.3 Go sur Ollama. Contexte de 256K. Le plus petit modèle qui vaille la peine d\'être exécuté. ollama run qwen3.5:0.8b',
          },
        ],
      },
      faqSchema: {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Quel est le meilleur petit LLM à exécuter en local ?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Pour la plupart des utilisateurs disposant de 8 Go de RAM ou plus, le meilleur petit LLM local en 2026 est Qwen3.5 4B (Apache 2.0, `ollama run qwen3.5:4b`) : sur sa propre fiche de modèle, Qwen annonce MMLU-Pro 79.1 et GPQA Diamond 76.2, devant Gemma 4 E4B (69.4 / 58.6) et Phi-4 Mini (52.8 / 25.2). Sur une machine de 4 Go, rabattez-vous sur Qwen3.5 2B. Ces chiffres sont annoncés par les éditeurs et reposent sur des protocoles d\'évaluation différents : considérez les écarts comme indicatifs plutôt qu\'exacts.',
            },
          },
          {
            '@type': 'Question',
            name: 'Quel est le meilleur modèle 4B ?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Qwen3.5 4B est le modèle de classe 4B le plus performant de ce comparatif d\'après les benchmarks de raisonnement annoncés par les éditeurs ; il offre aussi une fenêtre de contexte de 256K et un téléchargement d\'environ 3.3-4.0 Go sur Ollama. Gemma 4 E4B (4.5B de paramètres effectifs, environ 8B avec les embeddings) est le rival le plus proche et le meilleur choix si vous souhaitez l\'écosystème de Google, mais son téléchargement Ollama pèse 6.6-9.5 Go. Phi-4 Mini 3.8B est le plus léger avec 2.5 Go et sous licence MIT, mais il est en retrait des deux autres sur les benchmarks de raisonnement.',
            },
          },
          {
            '@type': 'Question',
            name: 'Quel est le plus petit LLM que l\'on puisse exécuter en local ?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Parmi les modèles qui valent la peine d\'être exécutés, Qwen3.5 0.8B est le plus petit de ce comparatif -- un téléchargement de 1.2-1.3 Go sur Ollama avec une fenêtre de contexte de 256K. Il convient à la classification, à l\'extraction de mots-clés et aux courtes reformulations, mais son MMLU-Pro de 29.7 (sans réflexion), annoncé par l\'éditeur, montre qu\'il échouera dès qu\'une tâche comporte plusieurs étapes. Des modèles encore plus petits existent, mais en dessous d\'environ 1B de paramètres le texte perd sa cohérence au bout de quelques phrases ; ils servent mieux d\'autocomplétion que d\'assistant.',
            },
          },
          {
            '@type': 'Question',
            name: 'Quel est le plus petit LLM local qui produit des résultats utiles ?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'C\'est autour de 2B de paramètres que les résultats deviennent fiables pour le résumé, les questions-réponses simples et la reformulation. Qwen3.5 2B (téléchargement de 2.7-3.1 Go) est le plus petit modèle de cette liste que nous utiliserions pour un vrai travail ; Qwen3.5 0.8B est le plancher en matière de matériel, pas de qualité. Si vous pouvez consacrer 4 Go ou plus, un modèle 4B apporte un net gain de cohérence pour très peu de mémoire supplémentaire.',
            },
          },
          {
            '@type': 'Question',
            name: 'Un petit modèle peut-il tourner sur un téléphone ?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Oui. Qwen présente les modèles Qwen3.5 0.8B et 2B comme conçus pour les appareils edge, et Google positionne Gemma 4 E2B et E4B pour les téléphones et les ordinateurs portables. Ollama et LM Studio ne fonctionnent pas sous iOS ni Android : sur mobile, il faut donc une application ou un framework distinct, et la vitesse réelle dépend fortement de la puce du téléphone et du runtime. Consultez la liste de modèles de l\'application avant de télécharger.',
            },
          },
          {
            '@type': 'Question',
            name: 'Les petits modèles sont-ils bons pour le résumé ?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Oui -- le résumé est l\'un de leurs points forts. Les six modèles présentés ici disposent d\'une fenêtre de contexte de 128K tokens ou plus : la longueur du document est donc rarement la limite ; ce qui compte, c\'est la capacité du modèle à suivre les instructions sur une longue entrée. Qwen3.5 4B et Gemma 4 E4B sont les plus fiables ; avec les modèles 0.8B, gardez des entrées courtes et des sorties simples.',
            },
          },
          {
            '@type': 'Question',
            name: 'Un modèle 2B est-il beaucoup plus rapide qu\'un modèle 7B sur le même matériel ?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Par le calcul, un modèle 2B en Q4_K_M a environ 1,2 Go de poids contre environ 4,3 Go pour un 7B ; quand la bande passante mémoire est la limite, il peut être jusqu\'à environ 3,5 fois plus rapide (estimation, non mesurée). Nettement plus rapide sur CPU, même si le rapport dépend beaucoup du matériel et de la quantification -- les chiffres de Google pour Gemma 4 E2B indiquent environ 7.6 tok/s en décodage sur un Raspberry Pi 5, tandis que des mesures indépendantes sur CPU x86 vont de 8 à 48 tok/s selon le niveau de quantification. Sur GPU, l\'avantage de vitesse se réduit, car le débit d\'un GPU dépend moins de la taille du modèle. Consultez des benchmarks récents pour votre matériel précis plutôt que de supposer un facteur fixe.',
            },
          },
          {
            '@type': 'Question',
            name: 'Les petits modèles prennent-ils en charge l\'appel de fonctions ?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Certains, oui. La fiche de modèle de Qwen pour Qwen3.5 indique que la famille excelle dans l\'appel d\'outils, et Gemma 4 E4B annonce un score agentique Tau2 de 42.2 % sur la fiche de Google (E2B : 24.5 %) : E4B est donc le choix le plus sûr des deux pour l\'usage d\'outils. Consultez la documentation de chaque modèle avant de construire un pipeline qui repose sur une sortie structurée, car la prise en charge varie selon la version et le runtime.',
            },
          },
          {
            '@type': 'Question',
            name: 'Quel petit modèle est le meilleur pour les langues autres que l\'anglais ?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Qwen3.5 4B et Gemma 4 E4B sont pratiquement à égalité sur le benchmark multilingue MMMLU (76.1 contre 76.6 sur leurs fiches de modèle), et tous deux dépassent nettement les modèles de classe 2B. Pour le chinois, le japonais, le coréen ou l\'arabe sur une machine de 4 Go, Qwen3.5 2B est le choix pratique. Consultez la [comparaison multilingue Qwen vs Llama vs Mistral](/fr/local-llms/qwen-vs-llama-vs-mistral) pour un panorama plus large des langues.',
            },
          },
          {
            '@type': 'Question',
            name: 'Faut-il utiliser le mode réflexion sur un petit modèle ?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'En général non, pour les tâches simples. Les modèles Qwen3.5 réfléchissent par défaut, ce qui consomme beaucoup de tokens supplémentaires avant de répondre et paraît lent sur CPU. Pour la conversation, la reformulation et l\'extraction, désactivez la réflexion (dans Ollama : `ollama run qwen3.5:4b --think=false`) ; n\'activez-la que pour les mathématiques, la logique ou les problèmes à plusieurs étapes, où la précision compte plus que la vitesse.',
            },
          },
          {
            '@type': 'Question',
            name: 'Llama 3.2 vaut-il encore la peine d\'être utilisé ?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Il n\'est plus classé ici. Llama 3.2 1B et 3B (2024) sont plus anciens que tous les modèles de cette page, et les modèles 2B-4B plus récents ci-dessus sont plus performants à taille comparable. Llama 3.2 reste utile si un outil ou un fine-tuning dont vous dépendez est construit autour de lui.',
            },
          },
          {
            '@type': 'Question',
            name: 'De combien de RAM un modèle 4B a-t-il besoin ?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Prévoyez environ 4-5 Go libres pour un modèle 4B en quantification 4 bits -- Ollama indique Qwen3.5 4B à 3.3-4.0 Go et Phi-4 Mini à 2.5 Go -- plus la place nécessaire à la fenêtre de contexte et à votre système d\'exploitation. Une machine de 8 Go est confortable ; 4 Go ne le sont pas. Gemma 4 E4B fait exception : son téléchargement affiché est de 6.6-9.5 Go, il lui faut donc une machine de 12-16 Go pour un usage confortable.',
            },
          },
          {
            '@type': 'Question',
            name: 'Puis-je exécuter deux petits modèles en même temps ?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Oui, si la RAM totale le permet. Deux modèles de classe 2B en Q4_K_M occupent environ 6 Go au total -- réalisable sur une machine de 8 Go avec un système allégé. Ollama peut garder plusieurs modèles chargés selon vos réglages et la mémoire disponible, ou vous pouvez lancer deux instances d\'Ollama sur des ports différents (OLLAMA_HOST=:11434 et OLLAMA_HOST=:11435). C\'est utile pour comparer des résultats en test A/B.',
            },
          },
          {
            '@type': 'Question',
            name: 'Les petits modèles fonctionnent-ils pour le RAG (génération augmentée par la récupération) ?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Oui pour un RAG simple. Qwen3.5 4B et Phi-4 Mini répondent de façon fiable à des questions portant sur des extraits de documents récupérés. Pour un RAG sur de grandes bases de connaissances exigeant un raisonnement multi-étapes, les modèles de 7B et plus sont plus constants. La fonction LocalDocs de GPT4All exécute un petit modèle pour les questions-réponses sur documents et convient bien aux collections de documents personnelles.',
            },
          },
          {
            '@type': 'Question',
            name: 'Quel est le meilleur petit LLM pour coder ?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Pour 6 GB de RAM, le choix de cette page pour le raisonnement en anglais et l\'aide au code est Phi-4 Mini 3.8B (`ollama run phi4-mini`). Les modèles d\'environ 4B gèrent le code de base et l\'explication d\'extraits ; la génération de code volumineuse ou subtile est nettement plus faible qu\'avec des modèles de 7-9B. Pour des tâches plus lourdes, voyez [les meilleurs LLM locaux pour le code](/fr/local-llms/best-local-llms-for-coding).',
            },
          },
          {
            '@type': 'Question',
            name: 'Existe-t-il déjà un petit modèle Qwen4 pour les machines de 8 GB ?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Pas à la date de cette mise à jour. Le [dépôt officiel Qwen4](https://github.com/QwenLM/Qwen4) ne liste que Qwen4-35B-A3B (ajouté le 4 décembre 2026) comme modèle Qwen4 ouvert, et il est bien trop gros pour une machine de 8 GB. Tant que Qwen n\'a pas publié de poids Qwen4 plus petits, les choix de cette page restent le choix pratique. PromptQuorum n\'a pas testé Qwen4.',
            },
          },
          {
            '@type': 'Question',
            name: 'Qwen4-35B-A3B est-il un petit modèle puisqu\'il n\'active que 3B de paramètres ?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Non. Un modèle à mélange d\'experts calcule avec environ 3B de paramètres actifs par token, mais les 35B de paramètres doivent tous rester en mémoire. Par le calcul, 35 milliards de poids à environ 4.9 bits chacun représentent environ 21 GB avant le cache de contexte ; il vise donc les machines de la classe 24 GB, pas celles de 8 GB. La formule est dans [la quantification des LLM expliquée](/fr/local-llms/llm-quantization-explained).',
            },
          },
          {
            '@type': 'Question',
            name: 'Comment estimer avant le téléchargement si un petit modèle tient dans ma RAM ?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Multipliez le nombre de paramètres par les bits par poids, puis divisez par 8. Un modèle 4B à environ 4.9 bits par poids (Q4_K_M) demande environ 2.4 GB pour les poids seuls. Ajoutez le cache de contexte et la surcharge d\'exécution ; le téléchargement réel dans la bibliothèque Ollama est plus gros, car certains fichiers incluent aussi des embeddings ou des parties vision. Détails dans [la quantification des LLM expliquée](/fr/local-llms/llm-quantization-explained).',
            },
          },
        ],
      },
      sections: {
        tldr: {
          id: 'key-takeaways',
          isTldr: true,
          snippetBlocks: [
            {
              type: 'one-sentence',
              text: 'Le meilleur petit LLM local en 2026 est Qwen3.5 4B pour les machines de 8 Go de RAM, Gemma 4 E4B si vous voulez le modèle 4B multimodal de Google, Phi-4 Mini 3.8B pour l\'empreinte la plus légère (2.5 Go), et Qwen3.5 2B ou 0.8B quand la RAM est la contrainte décisive.',
            },
            {
              type: 'plain-terms',
              text: 'Si votre ordinateur dispose de 4 à 8 Go de RAM, vous pouvez quand même exécuter en local un modèle d\'IA performant -- il suffit d\'en choisir un petit. Les modèles d\'environ 4 milliards de paramètres gèrent désormais bien le résumé, les questions-réponses, la reformulation et le code de base. Les modèles de moins de 2 milliards sont les plus petits que l\'on puisse utiliser de façon utile, mais ils ne réussissent que des tâches simples et courtes.',
            },
          ],
          items: [
            '**Meilleur petit LLM global (classe 4B) :** Qwen3.5 4B -- MMLU-Pro 79.1, GPQA Diamond 76.2, contexte de 256K, 3.3-4.0 Go sur Ollama, Apache 2.0.',
            '**Meilleure alternative 4B :** Gemma 4 E4B -- MMLU-Pro 69.4, multimodal, contexte de 128K ; plus lourd sur disque et en RAM (6.6-9.5 Go sur Ollama).',
            '**Modèle le plus léger de la classe 4B :** Phi-4 Mini 3.8B -- 2.5 Go, contexte de 128K, licence MIT, MMLU 67.3.',
            '**Idéal pour les machines de 4 Go :** Qwen3.5 2B -- 2.7-3.1 Go, contexte de 256K, tourne là où les modèles 4B ne passent pas.',
            '**Plus petit modèle qui vaille la peine d\'être exécuté :** Qwen3.5 0.8B -- 1.2-1.3 Go, pour la classification et les courtes reformulations uniquement.',
          ],
        },
        whatIsSmall: {
          id: 'what-is-small-llm',
          title: 'Qu\'est-ce qu\'un « petit » LLM local et quand l\'utiliser ?',
          content: [
            '**Un petit LLM local est généralement un modèle d\'environ 4 milliards de paramètres ou moins.** En quantification 4 bits, ces modèles se téléchargent à environ 1-4 Go (la conception à paramètres effectifs de Gemma 4 fait exception, voir plus bas) -- bien dans les limites des ordinateurs portables d\'entrée de gamme dotés de 4 à 8 Go de mémoire totale.',
            'Les petits modèles conviennent au résumé, aux questions-réponses simples, à l\'explication d\'extraits de code, aux traductions courtes, à la reformulation et à la classification. Ils ne sont pas adaptés aux longues chaînes de raisonnement à plusieurs étapes, à la génération de code à grande échelle ni à la rédaction longue et cohérente.',
            'L\'écart de qualité entre un modèle 4B et un modèle de 7-9B reste réel. Si votre machine dispose de 8 Go ou plus et d\'une marge confortable, un modèle de 7-9B comme Qwen3.5 9B (6.6-7.6 Go sur Ollama) est généralement le meilleur choix. Consultez [Meilleurs modèles LLM locaux pour débutants](/fr/local-llms/best-beginner-local-llm-models) pour les recommandations 7B.',
          ],
        },
        modelSelectionGuide: {
          id: 'model-selection-guide',
          title: 'Quel petit modèle choisir ? Guide de décision rapide',
          items: [
            '**8 Go de RAM ou plus, meilleure qualité recherchée :** Qwen3.5 4B (`ollama run qwen3.5:4b`).',
            '**Images et texte dans un seul modèle, avec 12 Go ou plus :** Gemma 4 E4B (`ollama pull gemma4:e4b`).',
            '**6 Go de RAM, aide au raisonnement en anglais ou au code :** Phi-4 Mini 3.8B (`ollama run phi4-mini`).',
            '**4 Go de RAM, ou texte non anglophone :** Qwen3.5 2B (`ollama run qwen3.5:2b`).',
            '**Moins de 3 Go de RAM libre, ou appareil de type Raspberry Pi :** Qwen3.5 0.8B (`ollama run qwen3.5:0.8b`), en acceptant ses limites.',
          ],
        },
        qwen35_4b: {
          id: 'qwen3-5-4b',
          title: 'Qwen3.5 4B -- Meilleur petit LLM global (meilleur modèle 4B)',
          content: [
            '**Qwen3.5 4B est le modèle de classe 4B le plus performant de ce comparatif, avec MMLU-Pro 79.1, GPQA Diamond 76.2 et LiveCodeBench v6 55.8 sur la fiche de modèle de Qwen.** Il est sorti début 2026 dans la série Qwen3.5 Small sous licence Apache 2.0, accepte le texte et les images, prend en charge l\'appel d\'outils et dispose d\'une fenêtre de contexte native de 262 144 tokens.',
            'Deux points à connaître. Premièrement, les modèles Qwen3.5 réfléchissent par défaut, ce qui améliore le raisonnement mais ralentit sur CPU -- désactivez la réflexion pour les tâches simples. Deuxièmement, la fiche de modèle ne précise pas quel mode sous-tend les benchmarks phares, et le protocole d\'évaluation de Qwen diffère de celui de Google et de Microsoft : comparez donc les chiffres de façon indicative, pas point par point.',
          ],
          rows: [
            { Spécification: 'MMLU-Pro', Valeur: '79.1 (annoncé par l\'éditeur)' },
            { Spécification: 'GPQA Diamond', Valeur: '76.2 (annoncé par l\'éditeur)' },
            { Spécification: 'LiveCodeBench v6', Valeur: '55.8 (annoncé par l\'éditeur)' },
            { Spécification: 'Téléchargement (Ollama)', Valeur: '3.3-4.0 Go' },
            { Spécification: 'Contexte', Valeur: '256K tokens' },
            { Spécification: 'Licence', Valeur: 'Apache 2.0' },
            { Spécification: 'Commande Ollama', Valeur: 'ollama run qwen3.5:4b' },
          ],
          columns: ['Spécification', 'Valeur'],
        },
        gemma4_e4b: {
          id: 'gemma-4-e4b',
          title: 'Gemma 4 E4B -- Meilleur modèle multimodal de classe 4B',
          content: [
            '**Google Gemma 4 E4B obtient 69.4 % sur MMLU-Pro, 52.0 % sur LiveCodeBench v6 et 58.6 % sur GPQA Diamond, selon la fiche de modèle de Google.** « E4B » désigne 4.5B de paramètres effectifs ; avec les embeddings par couche, le modèle atteint environ 8B de paramètres, ce qui explique que le téléchargement Ollama pèse 6.6-9.5 Go malgré l\'étiquette « 4B ». Il accepte le texte et les images, dispose d\'une fenêtre de contexte de 128K et est publié sous licence Apache 2.0.',
            'Choisissez E4B plutôt que Qwen3.5 4B si vous voulez l\'écosystème de Google, de solides résultats multilingues (MMMLU 76.6 %) ou un score agentique Tau2 de 42.2 %. Choisissez Qwen3.5 4B si vous voulez une qualité de même classe pour environ la moitié de l\'espace disque et de mémoire.',
          ],
          rows: [
            { Spécification: 'MMLU Pro', Valeur: '69.4%' },
            { Spécification: 'LiveCodeBench v6', Valeur: '52.0%' },
            { Spécification: 'GPQA Diamond', Valeur: '58.6%' },
            { Spécification: 'Téléchargement (Ollama)', Valeur: '6.6-9.5 Go' },
            { Spécification: 'Contexte', Valeur: '128K tokens' },
            { Spécification: 'Licence', Valeur: 'Apache 2.0' },
            { Spécification: 'Commande Ollama', Valeur: 'ollama pull gemma4:e4b' },
          ],
          columns: ['Spécification', 'Valeur'],
        },
        phi4mini: {
          id: 'phi-4-mini',
          title: 'Phi-4 Mini 3.8B -- Le plus léger de la classe 4B (2.5 Go)',
          content: [
            '**Microsoft Phi-4 Mini obtient 67.3 % sur MMLU et 52.8 % sur MMLU-Pro selon sa fiche de modèle, pour un téléchargement de 2.5 Go -- l\'empreinte la plus réduite de tous les modèles de classe 4B présentés ici.** Il est sous licence MIT, dispose d\'une fenêtre de contexte de 128K et a été entraîné sur des données synthétiques sélectionnées, axées sur le raisonnement.',
            'Il est en retrait de Qwen3.5 4B et de Gemma 4 E4B sur les benchmarks de raisonnement (GPQA 25.2 contre 76.2 et 58.6) : choisissez-le donc quand la mémoire est la contrainte -- machines de 6 Go -- ou quand vous souhaitez la licence permissive MIT.',
          ],
          rows: [
            { Spécification: 'MMLU (5-shot)', Valeur: '67.3%' },
            { Spécification: 'MMLU-Pro', Valeur: '52.8%' },
            { Spécification: 'GPQA Diamond', Valeur: '25.2%' },
            { Spécification: 'Téléchargement (Ollama)', Valeur: '2.5 Go' },
            { Spécification: 'Contexte', Valeur: '128K tokens' },
            { Spécification: 'Licence', Valeur: 'MIT' },
            { Spécification: 'Commande Ollama', Valeur: 'ollama run phi4-mini' },
          ],
          columns: ['Spécification', 'Valeur'],
        },
        qwen35_2b: {
          id: 'qwen3-5-2b',
          title: 'Qwen3.5 2B -- Idéal pour les machines de 4 Go',
          content: [
            '**Qwen3.5 2B est le meilleur choix quand un modèle 4B ne tient pas.** La fiche de modèle de Qwen indique MMLU-Pro 55.3 en mode sans réflexion et 66.5 en mode réflexion, et GPQA 51.6 en mode réflexion. Il se télécharge à 2.7-3.1 Go sur Ollama, accepte les images, dispose d\'une fenêtre de contexte de 256K et est sous licence Apache 2.0.',
            'Comparé au modèle 0.8B, il est bien plus fiable pour le suivi d\'instructions (IFEval 61.2 contre 52.1 sans réflexion), et c\'est le plus petit modèle de cette liste que nous utiliserions pour un vrai travail de résumé et de questions-réponses.',
          ],
          rows: [
            { Spécification: 'MMLU-Pro', Valeur: '55.3 % sans réflexion / 66.5 % avec réflexion' },
            { Spécification: 'GPQA', Valeur: '51.6 % (avec réflexion)' },
            { Spécification: 'Téléchargement (Ollama)', Valeur: '2.7-3.1 Go' },
            { Spécification: 'Contexte', Valeur: '256K tokens' },
            { Spécification: 'Licence', Valeur: 'Apache 2.0' },
            { Spécification: 'Commande Ollama', Valeur: 'ollama run qwen3.5:2b' },
          ],
          columns: ['Spécification', 'Valeur'],
        },
        gemma4_e2b: {
          id: 'gemma-4-e2b',
          title: 'Gemma 4 E2B -- Option edge et multimodale',
          content: [
            '**Google Gemma 4 E2B obtient 60.0 % sur MMLU Pro, 44.0 % sur LiveCodeBench v6 et 43.4 % sur GPQA Diamond, selon la fiche de modèle de Google.** Les paramètres effectifs sont de 2.3B (5.1B avec les embeddings par couche). Ce chiffre de paramètres effectifs ne signifie pas un fichier de 2 Go : Ollama indique un téléchargement de 4.6-7.5 Go, il demande donc plus de mémoire que Qwen3.5 2B pour des résultats de classe comparable.',
            'Il dispose d\'une fenêtre de contexte de 128K, accepte les images et est sous licence Apache 2.0. Le débit sur CPU varie selon le matériel et la quantification (Google annonce environ 7.6 tok/s en décodage sur un Raspberry Pi 5 ; des mesures indépendantes sur x86 vont de 8 à 48 tok/s). Choisissez-le pour des appareils edge si vous voulez l\'outillage de Google ; sinon, Qwen3.5 2B est plus léger.',
          ],
          rows: [
            { Spécification: 'MMLU Pro', Valeur: '60.0%' },
            { Spécification: 'LiveCodeBench v6', Valeur: '44.0%' },
            { Spécification: 'GPQA Diamond', Valeur: '43.4%' },
            { Spécification: 'Téléchargement (Ollama)', Valeur: '4.6-7.5 Go' },
            { Spécification: 'Contexte', Valeur: '128K tokens' },
            { Spécification: 'Licence', Valeur: 'Apache 2.0' },
            { Spécification: 'Commande Ollama', Valeur: 'ollama pull gemma4:e2b' },
          ],
          columns: ['Spécification', 'Valeur'],
        },
        qwen35_08b: {
          id: 'qwen3-5-0-8b',
          title: 'Qwen3.5 0.8B -- Le plus petit modèle qui vaille la peine d\'être exécuté',
          content: 'Qwen3.5 0.8B est le plus petit modèle de ce comparatif : un téléchargement de 1.2-1.3 Go sur Ollama, avec une fenêtre de contexte de 256K et une licence Apache 2.0. Son MMLU-Pro annoncé par l\'éditeur est de 29.7 (sans réflexion) et 42.3 (avec réflexion), et son GPQA de 11.9 -- suffisant pour la classification, l\'extraction de mots-clés et les courtes reformulations, mais pas pour le raisonnement à plusieurs étapes ni les réponses longues. Ne l\'utilisez que lorsque la RAM est réellement la contrainte décisive (moins de 3 Go disponibles), sur des ordinateurs monocarte, ou comme pré-filtre rapide dans un pipeline.',
          rows: [
            { Spécification: 'MMLU-Pro', Valeur: '29.7 % sans réflexion / 42.3 % avec réflexion' },
            { Spécification: 'GPQA', Valeur: '11.9 % (avec réflexion)' },
            { Spécification: 'Téléchargement (Ollama)', Valeur: '1.2-1.3 Go' },
            { Spécification: 'Contexte', Valeur: '256K tokens' },
            { Spécification: 'Commande Ollama', Valeur: 'ollama run qwen3.5:0.8b' },
          ],
          columns: ['Spécification', 'Valeur'],
        },
        comparisonTable: {
          id: 'comparison-table',
          title: 'Comparaison complète : meilleurs petits LLM locaux (classe 0.8B-4B)',
          rows: [
            {
              Modèle: 'Qwen3.5 4B',
              'MMLU-Pro': '79.1',
              'GPQA Diamond': '76.2',
              'Téléchargement (Ollama)': '3.3-4.0 Go',
              Contexte: '256K',
              'Idéal pour': 'Meilleur 4B global',
            },
            {
              Modèle: 'Gemma 4 E4B',
              'MMLU-Pro': '69.4',
              'GPQA Diamond': '58.6',
              'Téléchargement (Ollama)': '6.6-9.5 Go',
              Contexte: '128K',
              'Idéal pour': 'Multimodal, écosystème Google',
            },
            {
              Modèle: 'Phi-4 Mini 3.8B',
              'MMLU-Pro': '52.8',
              'GPQA Diamond': '25.2',
              'Téléchargement (Ollama)': '2.5 Go',
              Contexte: '128K',
              'Idéal pour': 'Le plus léger de la classe 4B, MIT',
            },
            {
              Modèle: 'Qwen3.5 2B',
              'MMLU-Pro': '55.3 / 66.5',
              'GPQA Diamond': '51.6',
              'Téléchargement (Ollama)': '2.7-3.1 Go',
              Contexte: '256K',
              'Idéal pour': 'Machines de 4 Go',
            },
            {
              Modèle: 'Gemma 4 E2B',
              'MMLU-Pro': '60.0',
              'GPQA Diamond': '43.4',
              'Téléchargement (Ollama)': '4.6-7.5 Go',
              Contexte: '128K',
              'Idéal pour': 'Appareils edge',
            },
            {
              Modèle: 'Qwen3.5 0.8B',
              'MMLU-Pro': '29.7 / 42.3',
              'GPQA Diamond': '11.9',
              'Téléchargement (Ollama)': '1.2-1.3 Go',
              Contexte: '256K',
              'Idéal pour': 'Le plus petit modèle utilisable',
            },
          ],
          columns: ['Modèle', 'MMLU-Pro', 'GPQA Diamond', 'Téléchargement (Ollama)', 'Contexte', 'Idéal pour'],
          note: 'Les scores sont annoncés par les éditeurs sur la fiche de chaque modèle ou sur sa page Ollama et reposent sur des protocoles d\'évaluation différents ; « a / b » signifie mode sans réflexion / mode réflexion. Considérez-les comme indicatifs. Les tailles de téléchargement correspondent aux plages indiquées par Ollama et incluent l\'encodeur de vision lorsque le modèle en possède un.',
        },
        regionalContext: {
          id: 'regional-context',
          title: 'Les petits LLM locaux selon les régions',
          content: [
            '**France / UE (RGPD, CNIL) :** pour les professionnels européens qui exécutent de l\'IA sur du matériel contraint -- travail de terrain, environnements isolés du réseau, ordinateurs portables d\'entreprise anciens --, les petits modèles locaux peuvent exécuter l\'inférence entièrement sur l\'appareil, sans appel d\'API cloud, à condition que le runtime et les applications aient la télémétrie et la synchronisation désactivées. Exécuter Qwen3.5 4B ou Phi-4 Mini sur un portable d\'entreprise standard garde tout le texte traité sur l\'appareil, ce qui va dans le sens de l\'objectif de minimisation des données de l\'article 5 du RGPD ; la conformité d\'un déploiement donné dépend toutefois de l\'ensemble de votre configuration. La CNIL recommande d\'ailleurs d\'envisager une IA exécutée en local lorsque des données professionnelles sensibles (financières, médicales, juridiques) sont traitées. Les licences sont permissives : Phi-4 Mini est sous MIT, Gemma 4 et Qwen3.5 sous Apache 2.0. Les options d\'origine européenne à cette taille sont limitées ; consultez la gamme actuelle de Mistral si l\'origine européenne est une exigence.',
            '**Japon (METI) :** pour les tâches en japonais au niveau des petits modèles, Qwen3.5 et Gemma 4 E4B affichent tous deux des scores MMMLU d\'environ 76 sur leurs fiches de modèle. Sur une machine contrainte, essayez `ollama run qwen3.5:2b` ou `ollama run qwen3.5:4b` pour résumer ou traduire du japonais. L\'avantage de vitesse des petits modèles compte pour un usage en entreprise sur du matériel de bureau standard, même si la vitesse réelle dépend de votre CPU et de la quantification.',
            '**Chine :** Qwen3.5 (Alibaba, Apache 2.0) est le choix naturel pour déployer un petit modèle en langue chinoise. Pour les déploiements IoT et edge soumis à la loi chinoise sur la sécurité des données (数据安全法), `ollama run qwen3.5:2b` tourne sur un appareil Linux avec environ 4 Go de RAM et traite le texte sur l\'appareil, sans aucun appel à une API externe ; vérifiez séparément vos propres obligations de conformité.',
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: 'Quelles sont les erreurs courantes avec les petits LLM locaux ?',
          items: [
            '**Laisser le mode réflexion activé pour des tâches simples :** les modèles Qwen3.5 réfléchissent par défaut et dépensent beaucoup de tokens avant de répondre. Pour la conversation et l\'extraction sur CPU, désactivez-le (`--think=false` dans Ollama) et gardez-le pour les mathématiques et la logique.',
            '**Utiliser la quantification Q8_0 plutôt que Q4_K_M :** Q8_0 exige environ 1,7 fois la RAM de Q4_K_M pour une amélioration de qualité minime à petite échelle. Sur une machine de 4 Go, Q8_0 peut déclencher le swap et rendre l\'inférence plusieurs fois plus lente. Utilisez Q4_K_M par défaut pour les petits modèles.',
            '**Exécuter un modèle de base au lieu de la variante instruct :** les modèles de base sont des checkpoints antérieurs au fine-tuning qui prédisent le token suivant et ne suivent pas les instructions. Demandez-lui « Combien font 2+2 ? » : il peut continuer la phrase comme un quiz au lieu de répondre « 4 ». Utilisez les tags par défaut indiqués sur cette page, qui sont adaptés aux instructions.',
            '**Juger Gemma 4 d\'après son nom « E2B/E4B » :** l\'étiquette de paramètres effectifs sous-estime la taille de téléchargement. Gemma 4 E4B pèse 6.6-9.5 Go sur Ollama ; vérifiez la taille affichée avant de le télécharger sur une machine de 8 Go.',
            '**Attendre d\'un petit modèle la qualité d\'un 7B et plus :** les petits modèles traitent des tâches courtes et bien définies. Les longues chaînes de raisonnement, la rédaction longue et la génération de code nuancée sont nettement plus faibles que sur les modèles de 7-9B. Si la qualité de sortie est insuffisante, passez à Qwen3.5 9B (6.6-7.6 Go sur Ollama).',
          ],
        },
        quantizationGuide: {
          id: 'quantization-guide',
          title: 'Comprendre la quantification : compromis entre RAM et qualité',
          content: 'À environ 4,9 bits par poids (Q4_K_M), un modèle 3B demande environ 1,8 Go pour ses poids ; Q8_0 (environ 8,5 bits) demande environ 3,2 Go et Q3_K_M (environ 3,9 bits) environ 1,5 Go. Ce sont des estimations issues de la formule, pas des mesures ; le cache de contexte et l\'exécution s\'ajoutent. Q4_K_M est le choix par défaut recommandé.',
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Lectures complémentaires',
          items: [
            '[Silicium d\'IA edge pour LLM locaux 2026](/fr/power-local-llm/edge-ai-hardware-for-local-llms) -- Ce qui tient réellement dans un produit commercialisé : budget énergétique, conception thermique, joules par token, et non les tokens/s d\'un poste de bureau.',
            '[Meilleurs modèles LLM locaux pour débutants](/fr/local-llms/best-beginner-local-llm-models) -- recommandations de modèles 7B lorsque 8 Go de RAM sont disponibles et que la qualité doit dépasser celle d\'un 4B',
            '[Exécuter votre premier LLM local](/fr/local-llms/run-first-local-llm) -- guide pas à pas pour télécharger et exécuter n\'importe quel modèle de cette page avec Ollama en moins de 10 minutes',
            '[LLM local sur un ordinateur portable](/fr/local-llms/local-llm-on-laptop) -- gestion thermique et de la batterie pour une inférence soutenue sur du matériel contraint',
            '[La quantification des LLM expliquée](/fr/local-llms/llm-quantization-explained) -- pourquoi Q4_K_M est le choix par défaut et quand envisager Q3_K_M en cas de contraintes de RAM extrêmes',
            '[Meilleurs LLM locaux pour le code](/fr/local-llms/best-local-llms-for-coding) -- modèles spécialisés en code à partir de 7B lorsqu\'un modèle 4B ne suffit pas pour des tâches complexes',
            '[Dépanner l\'installation d\'un LLM local](/fr/local-llms/troubleshooting-local-llm-setup) -- corriger les erreurs de mémoire (OOM), l\'inférence lente et les échecs de chargement de modèle fréquents sur les machines à faible RAM',
            '[Meilleurs modèles 7B pour le matériel grand public](/fr/local-llms/best-7b-models-consumer-hardware) -- les meilleurs modèles 7B pour le matériel grand public',
          ],
        },
        faqSection: {
          id: 'faq',
          title: 'Questions fréquentes sur les petits modèles LLM locaux',
          faqs: [
            {
              q: 'Quel est le meilleur petit LLM à exécuter en local ?',
              a: 'Pour la plupart des utilisateurs disposant de 8 Go de RAM ou plus, le meilleur petit LLM local en 2026 est Qwen3.5 4B (Apache 2.0, `ollama run qwen3.5:4b`) : sur sa propre fiche de modèle, Qwen annonce MMLU-Pro 79.1 et GPQA Diamond 76.2, devant Gemma 4 E4B (69.4 / 58.6) et Phi-4 Mini (52.8 / 25.2). Sur une machine de 4 Go, rabattez-vous sur Qwen3.5 2B. Ces chiffres sont annoncés par les éditeurs et reposent sur des protocoles d\'évaluation différents : considérez les écarts comme indicatifs plutôt qu\'exacts.',
            },
            {
              q: 'Quel est le meilleur modèle 4B ?',
              a: 'Qwen3.5 4B est le modèle de classe 4B le plus performant de ce comparatif d\'après les benchmarks de raisonnement annoncés par les éditeurs ; il offre aussi une fenêtre de contexte de 256K et un téléchargement d\'environ 3.3-4.0 Go sur Ollama. Gemma 4 E4B (4.5B de paramètres effectifs, environ 8B avec les embeddings) est le rival le plus proche et le meilleur choix si vous souhaitez l\'écosystème de Google, mais son téléchargement Ollama pèse 6.6-9.5 Go. Phi-4 Mini 3.8B est le plus léger avec 2.5 Go et sous licence MIT, mais il est en retrait des deux autres sur les benchmarks de raisonnement.',
            },
            {
              q: 'Quel est le plus petit LLM que l\'on puisse exécuter en local ?',
              a: 'Parmi les modèles qui valent la peine d\'être exécutés, Qwen3.5 0.8B est le plus petit de ce comparatif -- un téléchargement de 1.2-1.3 Go sur Ollama avec une fenêtre de contexte de 256K. Il convient à la classification, à l\'extraction de mots-clés et aux courtes reformulations, mais son MMLU-Pro de 29.7 (sans réflexion), annoncé par l\'éditeur, montre qu\'il échouera dès qu\'une tâche comporte plusieurs étapes. Des modèles encore plus petits existent, mais en dessous d\'environ 1B de paramètres le texte perd sa cohérence au bout de quelques phrases ; ils servent mieux d\'autocomplétion que d\'assistant.',
            },
            {
              q: 'Quel est le plus petit LLM local qui produit des résultats utiles ?',
              a: 'C\'est autour de 2B de paramètres que les résultats deviennent fiables pour le résumé, les questions-réponses simples et la reformulation. Qwen3.5 2B (téléchargement de 2.7-3.1 Go) est le plus petit modèle de cette liste que nous utiliserions pour un vrai travail ; Qwen3.5 0.8B est le plancher en matière de matériel, pas de qualité. Si vous pouvez consacrer 4 Go ou plus, un modèle 4B apporte un net gain de cohérence pour très peu de mémoire supplémentaire.',
            },
            {
              q: 'Un petit modèle peut-il tourner sur un téléphone ?',
              a: 'Oui. Qwen présente les modèles Qwen3.5 0.8B et 2B comme conçus pour les appareils edge, et Google positionne Gemma 4 E2B et E4B pour les téléphones et les ordinateurs portables. Ollama et LM Studio ne fonctionnent pas sous iOS ni Android : sur mobile, il faut donc une application ou un framework distinct, et la vitesse réelle dépend fortement de la puce du téléphone et du runtime. Consultez la liste de modèles de l\'application avant de télécharger.',
            },
            {
              q: 'Les petits modèles sont-ils bons pour le résumé ?',
              a: 'Oui -- le résumé est l\'un de leurs points forts. Les six modèles présentés ici disposent d\'une fenêtre de contexte de 128K tokens ou plus : la longueur du document est donc rarement la limite ; ce qui compte, c\'est la capacité du modèle à suivre les instructions sur une longue entrée. Qwen3.5 4B et Gemma 4 E4B sont les plus fiables ; avec les modèles 0.8B, gardez des entrées courtes et des sorties simples.',
            },
            {
              q: 'Un modèle 2B est-il beaucoup plus rapide qu\'un modèle 7B sur le même matériel ?',
              a: 'Par le calcul, un modèle 2B en Q4_K_M a environ 1,2 Go de poids contre environ 4,3 Go pour un 7B ; quand la bande passante mémoire est la limite, il peut être jusqu\'à environ 3,5 fois plus rapide (estimation, non mesurée). Nettement plus rapide sur CPU, même si le rapport dépend beaucoup du matériel et de la quantification -- les chiffres de Google pour Gemma 4 E2B indiquent environ 7.6 tok/s en décodage sur un Raspberry Pi 5, tandis que des mesures indépendantes sur CPU x86 vont de 8 à 48 tok/s selon le niveau de quantification. Sur GPU, l\'avantage de vitesse se réduit, car le débit d\'un GPU dépend moins de la taille du modèle. Consultez des benchmarks récents pour votre matériel précis plutôt que de supposer un facteur fixe.',
            },
            {
              q: 'Les petits modèles prennent-ils en charge l\'appel de fonctions ?',
              a: 'Certains, oui. La fiche de modèle de Qwen pour Qwen3.5 indique que la famille excelle dans l\'appel d\'outils, et Gemma 4 E4B annonce un score agentique Tau2 de 42.2 % sur la fiche de Google (E2B : 24.5 %) : E4B est donc le choix le plus sûr des deux pour l\'usage d\'outils. Consultez la documentation de chaque modèle avant de construire un pipeline qui repose sur une sortie structurée, car la prise en charge varie selon la version et le runtime.',
            },
            {
              q: 'Quel petit modèle est le meilleur pour les langues autres que l\'anglais ?',
              a: 'Qwen3.5 4B et Gemma 4 E4B sont pratiquement à égalité sur le benchmark multilingue MMMLU (76.1 contre 76.6 sur leurs fiches de modèle), et tous deux dépassent nettement les modèles de classe 2B. Pour le chinois, le japonais, le coréen ou l\'arabe sur une machine de 4 Go, Qwen3.5 2B est le choix pratique. Consultez la [comparaison multilingue Qwen vs Llama vs Mistral](/fr/local-llms/qwen-vs-llama-vs-mistral) pour un panorama plus large des langues.',
            },
            {
              q: 'Faut-il utiliser le mode réflexion sur un petit modèle ?',
              a: 'En général non, pour les tâches simples. Les modèles Qwen3.5 réfléchissent par défaut, ce qui consomme beaucoup de tokens supplémentaires avant de répondre et paraît lent sur CPU. Pour la conversation, la reformulation et l\'extraction, désactivez la réflexion (dans Ollama : `ollama run qwen3.5:4b --think=false`) ; n\'activez-la que pour les mathématiques, la logique ou les problèmes à plusieurs étapes, où la précision compte plus que la vitesse.',
            },
            {
              q: 'Llama 3.2 vaut-il encore la peine d\'être utilisé ?',
              a: 'Il n\'est plus classé ici. Llama 3.2 1B et 3B (2024) sont plus anciens que tous les modèles de cette page, et les modèles 2B-4B plus récents ci-dessus sont plus performants à taille comparable. Llama 3.2 reste utile si un outil ou un fine-tuning dont vous dépendez est construit autour de lui.',
            },
            {
              q: 'De combien de RAM un modèle 4B a-t-il besoin ?',
              a: 'Prévoyez environ 4-5 Go libres pour un modèle 4B en quantification 4 bits -- Ollama indique Qwen3.5 4B à 3.3-4.0 Go et Phi-4 Mini à 2.5 Go -- plus la place nécessaire à la fenêtre de contexte et à votre système d\'exploitation. Une machine de 8 Go est confortable ; 4 Go ne le sont pas. Gemma 4 E4B fait exception : son téléchargement affiché est de 6.6-9.5 Go, il lui faut donc une machine de 12-16 Go pour un usage confortable.',
            },
            {
              q: 'Puis-je exécuter deux petits modèles en même temps ?',
              a: 'Oui, si la RAM totale le permet. Deux modèles de classe 2B en Q4_K_M occupent environ 6 Go au total -- réalisable sur une machine de 8 Go avec un système allégé. Ollama peut garder plusieurs modèles chargés selon vos réglages et la mémoire disponible, ou vous pouvez lancer deux instances d\'Ollama sur des ports différents (OLLAMA_HOST=:11434 et OLLAMA_HOST=:11435). C\'est utile pour comparer des résultats en test A/B.',
            },
            {
              q: 'Les petits modèles fonctionnent-ils pour le RAG (génération augmentée par la récupération) ?',
              a: 'Oui pour un RAG simple. Qwen3.5 4B et Phi-4 Mini répondent de façon fiable à des questions portant sur des extraits de documents récupérés. Pour un RAG sur de grandes bases de connaissances exigeant un raisonnement multi-étapes, les modèles de 7B et plus sont plus constants. La fonction LocalDocs de GPT4All exécute un petit modèle pour les questions-réponses sur documents et convient bien aux collections de documents personnelles.',
            },
            {
              q: 'Quel est le meilleur petit LLM pour coder ?',
              a: 'Pour 6 GB de RAM, le choix de cette page pour le raisonnement en anglais et l\'aide au code est Phi-4 Mini 3.8B (`ollama run phi4-mini`). Les modèles d\'environ 4B gèrent le code de base et l\'explication d\'extraits ; la génération de code volumineuse ou subtile est nettement plus faible qu\'avec des modèles de 7-9B. Pour des tâches plus lourdes, voyez [les meilleurs LLM locaux pour le code](/fr/local-llms/best-local-llms-for-coding).',
            },
            {
              q: 'Existe-t-il déjà un petit modèle Qwen4 pour les machines de 8 GB ?',
              a: 'Pas à la date de cette mise à jour. Le [dépôt officiel Qwen4](https://github.com/QwenLM/Qwen4) ne liste que Qwen4-35B-A3B (ajouté le 4 décembre 2026) comme modèle Qwen4 ouvert, et il est bien trop gros pour une machine de 8 GB. Tant que Qwen n\'a pas publié de poids Qwen4 plus petits, les choix de cette page restent le choix pratique. PromptQuorum n\'a pas testé Qwen4.',
            },
            {
              q: 'Qwen4-35B-A3B est-il un petit modèle puisqu\'il n\'active que 3B de paramètres ?',
              a: 'Non. Un modèle à mélange d\'experts calcule avec environ 3B de paramètres actifs par token, mais les 35B de paramètres doivent tous rester en mémoire. Par le calcul, 35 milliards de poids à environ 4.9 bits chacun représentent environ 21 GB avant le cache de contexte ; il vise donc les machines de la classe 24 GB, pas celles de 8 GB. La formule est dans [la quantification des LLM expliquée](/fr/local-llms/llm-quantization-explained).',
            },
            {
              q: 'Comment estimer avant le téléchargement si un petit modèle tient dans ma RAM ?',
              a: 'Multipliez le nombre de paramètres par les bits par poids, puis divisez par 8. Un modèle 4B à environ 4.9 bits par poids (Q4_K_M) demande environ 2.4 GB pour les poids seuls. Ajoutez le cache de contexte et la surcharge d\'exécution ; le téléchargement réel dans la bibliothèque Ollama est plus gros, car certains fichiers incluent aussi des embeddings ou des parties vision. Détails dans [la quantification des LLM expliquée](/fr/local-llms/llm-quantization-explained).',
            },
          ],
        },
        sources: {
          id: 'sources',
          title: 'Sources',
          items: [
            'Fiches de modèle Qwen3.5-4B, -2B et -0.8B -- huggingface.co/Qwen/Qwen3.5-4B (benchmarks, licence, longueur de contexte)',
            'Bibliothèque Ollama : qwen3.5 -- ollama.com/library/qwen3.5 (tags, tailles de téléchargement, contexte)',
            'Fiche de modèle Google Gemma 4 -- huggingface.co/google/gemma-4-E4B-it (benchmarks E2B et E4B, licence)',
            'Bibliothèque Ollama : gemma4 -- ollama.com/library/gemma4 (tags, tailles de téléchargement, tableau de benchmarks)',
            'Fiche de modèle Microsoft Phi-4-mini-instruct -- huggingface.co/microsoft/Phi-4-mini-instruct (MMLU, MMLU-Pro, GPQA, licence)',
            'Bibliothèque Ollama : phi4-mini -- ollama.com/library/phi4-mini (taille de téléchargement, contexte)',
            'Dépôt officiel Qwen4 -- github.com/QwenLM/Qwen4 (liste des modèles ouverts et actualités)',
          ],
        },
      },
    },
    ja: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      theme: 'Best Models',
      title: '2026年版 最高の小型ローカルLLM：4Bモデル比較と最小で動かせるモデル',
      last_full_refresh: '2026-12-12',
      dateModified: '2026-12-12',
      next_refresh_due: '2027-06-12',
      current_models_mentioned: ['Qwen3.5 4B', 'Gemma 4 E4B', 'Phi-4 Mini 3.8B', 'Qwen3.5 2B', 'Gemma 4 E2B', 'Qwen3.5 0.8B'],
      seoTitle: '2026年 最高の小型LLM：4Bモデルと最小ローカルLLM',
      intro: '2026年に最もおすすめできる小型ローカルLLMは、RAM 8 GB以上のマシンならQwen3.5 4Bです。次点はGemma 4 E4B（Google製のマルチモーダル対応）と、Microsoft Phi-4 Mini 3.8B（2.5 GBで最も軽量）です。RAM 4 GBのマシンにはQwen3.5 2Bが最適で、ローカルで動かす価値がある最小のモデルはQwen3.5 0.8B（約1.2 GB）です。スコアはベンダー報告値で、評価条件もそれぞれ異なるため、比較はあくまで目安として参照してください。このページは、新しい2B〜4Bモデルに追い抜かれた旧版のQwen2.5 3BとLlama 3.2の推奨に代わるものです。',
      metaDescription: '2026年の小型ローカルLLMを比較。Qwen3.5 4B、Gemma 4 E4B、Phi-4 Miniをランキングし、RAM 4〜8 GBで動く最小モデル（0.8B〜2B）も紹介します。',
      heroImage: '/images/small-local-llm-models-performance-tier-hero-ja.webp',
      publishDate: '2026-04-04',
      leadAnswerBlock: '**2026年に最高の小型ローカルLLMは、8 GBのマシンならQwen3.5 4Bです。4 GBのマシンにはQwen3.5 2Bが適し、ローカルで動かす価値がある最小のモデルはQwen3.5 0.8Bです。**',
      audience: '一般的なPCで初めてローカルLLMを動かす初心者',
      readTime: '8分で読める',
      educationalLevel: 'Beginner',
      primaryTerm: '小型ローカルLLM',
      toc: [
        { label: '重要ポイント', anchor: '#key-takeaways' },
        { label: '「小型」ローカルLLMとは？', anchor: '#what-is-small-llm' },
        { label: 'どのモデルを選ぶべきか？', anchor: '#model-selection-guide' },
        { label: '#1 Qwen3.5 4B -- 総合で最高の小型LLM', anchor: '#qwen3-5-4b' },
        { label: '#2 Gemma 4 E4B -- 最高のマルチモーダル4B', anchor: '#gemma-4-e4b' },
        { label: '#3 Phi-4 Mini 3.8B -- 最も軽い4Bクラス', anchor: '#phi-4-mini' },
        { label: '#4 Qwen3.5 2B -- 4 GBマシン向けの最適解', anchor: '#qwen3-5-2b' },
        { label: '#5 Gemma 4 E2B -- エッジ向けの選択肢', anchor: '#gemma-4-e2b' },
        { label: '#6 Qwen3.5 0.8B -- 実用になる最小モデル', anchor: '#qwen3-5-0-8b' },
        { label: '完全な比較表', anchor: '#comparison-table' },
        { label: '量子化ガイド', anchor: '#quantization-guide' },
        { label: '地域別の状況', anchor: '#regional-context' },
        { label: 'よくある間違い', anchor: '#common-mistakes' },
        { label: '関連記事', anchor: '#related-reading' },
        { label: 'FAQ', anchor: '#faq' },
        { label: '出典', anchor: '#sources' },
      ],
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: '2026年版 最高の小型ローカルLLM：4Bモデル比較と最小で動かせるモデル',
        description: '2026年に最高の小型ローカルLLMは、8 GBのマシンならQwen3.5 4Bです。4 GBのマシンにはQwen3.5 2Bが適し、ローカルで動かす価値がある最小のモデルはQwen3.5 0.8Bです。',
        datePublished: '2026-04-04',
        dateModified: '2026-12-12',
        url: 'https://www.promptquorum.com/ja/local-llms/small-local-llm-models',
        inLanguage: 'ja',
        author: {
          '@type': 'Person',
          name: 'Hans Kuepper',
          sameAs: 'https://www.linkedin.com/in/hanskuepper/',
        },
        publisher: {
          '@type': 'Organization',
          name: 'PromptQuorum',
          url: 'https://www.promptquorum.com',
        },
        proficiencyLevel: 'Beginner',
        about: [
          { '@type': 'Thing', name: '小型ローカルLLM' },
          { '@type': 'Thing', name: 'Qwen3.5 4B' },
          { '@type': 'Thing', name: 'Gemma 4 E4B' },
          { '@type': 'Thing', name: 'Phi-4 Mini' },
          { '@type': 'Thing', name: '低RAM環境での推論' },
        ],
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
      },
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        inLanguage: 'ja',
        name: '2026年の最高の小型ローカルLLMモデル',
        numberOfItems: 6,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Qwen3.5 4B',
            description: 'MMLU-Pro 79.1、GPQA Diamond 76.2（ベンダー報告値）。Ollamaで3.3〜4.0 GB。256Kコンテキスト。Apache 2.0。総合で最高の小型LLM。ollama run qwen3.5:4b',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Gemma 4 E4B',
            description: 'MMLU Pro 69.4%、LiveCodeBench v6 52.0%、GPQA Diamond 58.6%。Ollamaで6.6〜9.5 GB。128Kコンテキスト。Apache 2.0。ollama pull gemma4:e4b',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Phi-4 Mini 3.8B',
            description: 'MMLU 67.3%、MMLU-Pro 52.8%。Ollamaで2.5 GB。128Kコンテキスト。MIT。最も軽い4Bクラスのモデル。ollama run phi4-mini',
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: 'Qwen3.5 2B',
            description: 'MMLU-Pro 55.3（非思考モード）/ 66.5（思考モード）。Ollamaで2.7〜3.1 GB。256Kコンテキスト。4 GBマシン向けの最適解。ollama run qwen3.5:2b',
          },
          {
            '@type': 'ListItem',
            position: 5,
            name: 'Gemma 4 E2B',
            description: 'MMLU Pro 60.0%、LiveCodeBench v6 44.0%、GPQA Diamond 43.4%。Ollamaで4.6〜7.5 GB。128Kコンテキスト。ollama pull gemma4:e2b',
          },
          {
            '@type': 'ListItem',
            position: 6,
            name: 'Qwen3.5 0.8B',
            description: 'MMLU-Pro 29.7（非思考モード）。Ollamaで1.2〜1.3 GB。256Kコンテキスト。実用になる最小モデル。ollama run qwen3.5:0.8b',
          },
        ],
      },
      faqSchema: {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        inLanguage: 'ja',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'ローカルで動かせる最高の小型LLMは？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'RAM 8 GB以上のほとんどの方にとって、2026年の最高の小型ローカルLLMはQwen3.5 4B（Apache 2.0、`ollama run qwen3.5:4b`）です。Qwen自身のモデルカードではMMLU-Pro 79.1、GPQA Diamond 76.2と報告されており、Gemma 4 E4B（69.4 / 58.6）やPhi-4 Mini（52.8 / 25.2）を上回っています。4 GBのマシンでは、Qwen3.5 2Bに切り替えてください。これらはベンダー報告値で評価条件も異なるため、差は正確な値ではなく目安として捉えてください。',
            },
          },
          {
            '@type': 'Question',
            name: '最高の4Bモデルはどれですか？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'ベンダー報告の推論ベンチマークでは、Qwen3.5 4Bがこの比較で最も強い4Bクラスのモデルです。256Kのコンテキストウィンドウを備え、Ollamaでのダウンロードも約3.3〜4.0 GBです。Gemma 4 E4B（実効パラメータ4.5B、埋め込みを含めると約8B）は最も近い対抗馬で、Googleのエコシステムを使いたい方には向いていますが、Ollamaのダウンロードは6.6〜9.5 GBになります。Phi-4 Mini 3.8Bは2.5 GBと最も軽く、MITライセンスですが、推論ベンチマークでは両モデルに及びません。',
            },
          },
          {
            '@type': 'Question',
            name: 'ローカルで動かせる最小のLLMは？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '動かす価値のあるモデルの中では、Qwen3.5 0.8Bがこの比較で最小です。Ollamaでのダウンロードは1.2〜1.3 GBで、256Kのコンテキストウィンドウを備えています。分類、キーワード抽出、短い書き換えには十分ですが、ベンダー報告のMMLU-Pro 29.7（非思考モード）が示すとおり、複数の手順を要する処理は失敗します。さらに小さいモデルも存在しますが、約1Bパラメータを下回ると数文で文章が破綻し始めるため、アシスタントよりもオートコンプリート向きです。',
            },
          },
          {
            '@type': 'Question',
            name: '実用的な出力が得られる最小のローカルLLMは？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '要約、簡単なQ&A、書き換えで出力が安定してくるのは、2Bパラメータあたりからです。Qwen3.5 2B（ダウンロード2.7〜3.1 GB）は、この比較の中で実際の作業に使える最小のモデルです。Qwen3.5 0.8Bはハードウェア面の下限であり、品質面の下限ではありません。4 GB以上の余裕があるなら、4Bモデルはわずかなメモリ増加で一貫性が大きく向上します。',
            },
          },
          {
            '@type': 'Question',
            name: '小型モデルはスマートフォンで動きますか？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '動きます。QwenはQwen3.5の0.8Bと2Bをエッジデバイス向けに作られたモデルと説明しており、GoogleもGemma 4 E2BとE4BをスマートフォンやノートPC向けと位置づけています。ただしOllamaとLM StudioはiOSやAndroidでは動作しないため、モバイルでは別のアプリやフレームワークが必要で、実際の速度はスマートフォンのチップやランタイムに大きく左右されます。ダウンロードする前に、アプリ自体の対応モデル一覧を確認してください。',
            },
          },
          {
            '@type': 'Question',
            name: '小型モデルは要約に向いていますか？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '向いています。要約は小型モデルが特に得意とする用途の一つです。ここで紹介する6モデルはいずれも128Kトークン以上のコンテキストウィンドウを備えているため、文書の長さが制約になることはほとんどなく、制約になるのは長い入力全体で指示にどこまで従えるかです。最も安定しているのはQwen3.5 4BとGemma 4 E4Bです。0.8Bのモデルでは、入力を短く、出力を単純にしてください。',
            },
          },
          {
            '@type': 'Question',
            name: '同じハードウェアで2Bモデルは7Bモデルよりどのくらい高速ですか？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '計算上、Q4_K_Mの2Bモデルの重みは約1.2 GB、7Bは約4.3 GBです。メモリ帯域が律速になる場合、最大で約3.5倍速くなる可能性があります（推定値であり、測定値ではありません）。CPUでは明確に速くなりますが、倍率はハードウェアと量子化に大きく左右されます。Google自身の数値ではGemma 4 E2Bのデコード速度はRaspberry Pi 5で約7.6トークン/秒、独立したx86 CPUの報告では量子化レベルによって8〜48トークン/秒と幅があります。GPUではスループットがモデルサイズに制約されにくいため、速度面の優位は小さくなります。固定の倍率を当てにせず、お使いのハードウェアの最新ベンチマークを確認してください。',
            },
          },
          {
            '@type': 'Question',
            name: '小型モデルは関数呼び出し（ファンクションコーリング）に対応していますか？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '対応しているモデルもあります。QwenはQwen3.5のモデルカードでこのファミリーがツール呼び出しに優れるとしており、Gemma 4 E4BはGoogleのカードでTau2エージェントスコア42.2%（E2Bは24.5%）と報告されているため、ツール利用ならE4Bのほうが無難です。構造化出力に依存するパイプラインを作る前に、対応状況はバージョンやランタイムによって異なるため、各モデルのドキュメントを確認してください。',
            },
          },
          {
            '@type': 'Question',
            name: '英語以外の言語に最適な小型モデルは？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '多言語ベンチマークのMMMLUでは、Qwen3.5 4BとGemma 4 E4Bは事実上並んでおり（モデルカード上で76.1対76.6）、どちらも2Bクラスのモデルを明確に上回ります。4 GBのマシンで中国語、日本語、韓国語、アラビア語を扱う場合は、Qwen3.5 2Bが現実的な選択です。より幅広い言語の比較については、[Qwen・Llama・Mistralの多言語比較](/ja/local-llms/qwen-vs-llama-vs-mistral)をご覧ください。',
            },
          },
          {
            '@type': 'Question',
            name: '小型モデルで思考モードを使うべきですか？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '単純なタスクでは、基本的に不要です。Qwen3.5モデルは既定で思考するため、回答の前に多くの余分なトークンを消費し、CPUでは遅く感じられます。チャット、書き換え、抽出では思考をオフにし（Ollamaでは `ollama run qwen3.5:4b --think=false`）、速度より精度が重要な数学、論理、複数手順の問題でのみオンにしてください。',
            },
          },
          {
            '@type': 'Question',
            name: 'Llama 3.2は今でも使う価値がありますか？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'このページではもうランク付けしていません。Llama 3.2の1Bと3B（2024年）は、このページのどのモデルよりも古く、上記の新しい2B〜4Bモデルのほうが同程度のサイズで高性能です。ただし、依存しているツールやファインチューニング済みモデルがLlama 3.2を前提にしている場合は、引き続き有用です。',
            },
          },
          {
            '@type': 'Question',
            name: '4BモデルにはどのくらいのRAMが必要ですか？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '4ビット量子化の4Bモデルでは、空きメモリが4〜5 GB程度必要と考えてください（OllamaではQwen3.5 4Bが3.3〜4.0 GB、Phi-4 Miniが2.5 GB）。これに加えて、コンテキストウィンドウとOSの分も必要です。8 GBのマシンなら余裕があり、4 GBでは足りません。例外はGemma 4 E4Bで、掲載されているダウンロードが6.6〜9.5 GBのため、快適に使うには12〜16 GBのマシンが必要です。',
            },
          },
          {
            '@type': 'Question',
            name: '小型モデルを2つ同時に動かせますか？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'RAMの合計に余裕があれば可能です。Q4_K_Mの2Bクラスモデル2つで合計およそ6 GBを使うため、OSを軽く保てば8 GBのマシンでも動かせます。Ollamaは設定や空きメモリに応じて複数のモデルを読み込んだままにできるほか、別々のポート（OLLAMA_HOST=:11434とOLLAMA_HOST=:11435）で2つのOllamaインスタンスを起動する方法もあります。出力のA/Bテストに便利です。',
            },
          },
          {
            '@type': 'Question',
            name: '小型モデルはRAG（検索拡張生成）に使えますか？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '単純なRAGなら使えます。Qwen3.5 4BとPhi-4 Miniは、検索で取得した文書チャンクに対する質問に安定して答えられます。複数段階の推論を要する大規模なナレッジベースのRAGでは、7B以上のモデルのほうが安定した結果を出します。GPT4AllのLocalDocs機能は小型モデルで文書Q&Aを実行し、個人の文書コレクションに適しています。',
            },
          },
          {
            '@type': 'Question',
            name: 'コーディングに最適な小型LLMは何ですか？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'RAMが6 GBの場合、英語での推論とコーディング支援には、このページではPhi-4 Mini 3.8B（`ollama run phi4-mini`）を選んでいます。4B前後のモデルは基本的なコーディングやコード断片の説明には対応できますが、大規模または繊細なコード生成は7〜9Bモデルより明らかに弱くなります。より大きな作業は[コーディング向けのおすすめローカルLLM](/ja/local-llms/best-local-llms-for-coding)をご覧ください。',
            },
          },
          {
            '@type': 'Question',
            name: '8GBのマシン向けの小型Qwen4モデルはもうありますか？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'この更新時点ではありません。公式の[Qwen4リポジトリ](https://github.com/QwenLM/Qwen4)で公開されているQwen4モデルはQwen4-35B-A3B（2026年12月4日追加）のみで、8GBのマシンには大きすぎます。Qwenがより小さなQwen4の重みを公開するまでは、このページの推奨が実用的な選択です。PromptQuorumはQwen4をテストしていません。',
            },
          },
          {
            '@type': 'Question',
            name: 'アクティブなパラメータが3Bだけなら、Qwen4-35B-A3Bは小型モデルですか？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'いいえ。Mixture-of-Expertsモデルはトークンごとに約3Bのアクティブパラメータで計算しますが、35B分のパラメータはすべてメモリに載せる必要があります。計算上、1重みあたり約4.9ビットで350億個の重みは、コンテキストキャッシュを除いて約21GBになるため、8GBではなく24GBクラスのマシン向けです。計算式は[LLM量子化の解説](/ja/local-llms/llm-quantization-explained)にあります。',
            },
          },
          {
            '@type': 'Question',
            name: 'ダウンロード前に、小型モデルが自分のRAMに収まるか見積もるには？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'パラメータ数に1重みあたりのビット数を掛け、8で割ります。1重みあたり約4.9ビット（Q4_K_M）の4Bモデルは、重みだけで約2.4GB必要です。これにコンテキストキャッシュと実行時のオーバーヘッドが加わり、Ollamaライブラリの実際のダウンロードサイズは、埋め込みやビジョン部分を含むファイルもあるため、これより大きくなります。詳細は[LLM量子化の解説](/ja/local-llms/llm-quantization-explained)をご覧ください。',
            },
          },
        ],
      },
      sections: {
        tldr: {
          id: 'key-takeaways',
          isTldr: true,
          snippetBlocks: [
            {
              type: 'one-sentence',
              text: '2026年に最高の小型ローカルLLMは、RAM 8 GBのマシンならQwen3.5 4B、Google製のマルチモーダル対応4BクラスならGemma 4 E4B、最も軽い構成（2.5 GB）ならPhi-4 Mini 3.8B、RAMが最大の制約ならQwen3.5 2Bか0.8Bです。',
            },
            {
              type: 'plain-terms',
              text: 'お使いのパソコンのRAMが4〜8 GBでも、小さなモデルを選べば高性能なAIモデルをローカルで動かせます。40億パラメータ前後のモデルなら、要約、Q&A、書き換え、基本的なコーディングを問題なくこなせます。20億パラメータ未満のモデルは実用になる最小クラスですが、単純で短いタスクしかこなせません。',
            },
          ],
          items: [
            '**総合で最高の小型LLM（4Bクラス）：** Qwen3.5 4B -- MMLU-Pro 79.1、GPQA Diamond 76.2、256Kコンテキスト、Ollamaで3.3〜4.0 GB、Apache 2.0。',
            '**4Bの有力な代替：** Gemma 4 E4B -- MMLU-Pro 69.4、マルチモーダル対応、128Kコンテキスト。ディスクとRAMの負荷は大きめ（Ollamaで6.6〜9.5 GB）。',
            '**最も軽い4Bクラス：** Phi-4 Mini 3.8B -- 2.5 GB、128Kコンテキスト、MITライセンス、MMLU 67.3。',
            '**4 GBマシン向けの最適解：** Qwen3.5 2B -- 2.7〜3.1 GB、256Kコンテキスト。4Bモデルが動かない環境でも動作します。',
            '**実用になる最小モデル：** Qwen3.5 0.8B -- 1.2〜1.3 GB。分類と短い書き換え専用です。',
          ],
        },
        whatIsSmall: {
          id: 'what-is-small-llm',
          title: '「小型」ローカルLLMとは？ どんなときに使うべきか',
          content: [
            '**小型ローカルLLMとは、一般にパラメータ数がおよそ40億以下のモデルを指します。** 4ビット量子化すると、ダウンロードサイズはおよそ1〜4 GBです（Gemma 4の実効パラメータ設計は例外で、後述します）。メモリが合計4〜8 GBのエントリークラスのノートPCでも十分に収まる大きさです。',
            '小型モデルは、要約、簡単なQ&A、コードスニペットの解説、短い翻訳、書き換え、分類に向いています。一方で、長く複数の手順を踏む推論、大規模なコード生成、長文で一貫した文章作成には向きません。',
            '4Bと7〜9Bモデルの品質差は、依然として明確にあります。マシンのメモリが8 GB以上で余裕があるなら、Qwen3.5 9B（Ollamaで6.6〜7.6 GB）のような7〜9Bモデルのほうが通常は良い選択です。7Bの推奨については[最高の初心者向けローカルLLMモデル](/ja/local-llms/best-beginner-local-llm-models)をご覧ください。',
          ],
        },
        modelSelectionGuide: {
          id: 'model-selection-guide',
          title: 'どの小型モデルを選ぶべきか？ クイック選択ガイド',
          items: [
            '**RAM 8 GB以上で最高の品質がほしい場合：** Qwen3.5 4B（`ollama run qwen3.5:4b`）。',
            '**画像とテキストを1つのモデルで扱いたく、12 GB以上ある場合：** Gemma 4 E4B（`ollama pull gemma4:e4b`）。',
            '**RAM 6 GBで、英語の推論やコーディング支援がほしい場合：** Phi-4 Mini 3.8B（`ollama run phi4-mini`）。',
            '**RAM 4 GB、または英語以外のテキストを扱う場合：** Qwen3.5 2B（`ollama run qwen3.5:2b`）。',
            '**空きRAMが3 GB未満、またはRaspberry Piクラスの機器の場合：** Qwen3.5 0.8B（`ollama run qwen3.5:0.8b`）。性能の限界を踏まえてお使いください。',
          ],
        },
        qwen35_4b: {
          id: 'qwen3-5-4b',
          title: 'Qwen3.5 4B -- 総合で最高の小型LLM（最高の4Bモデル）',
          content: [
            '**Qwen3.5 4Bは、この比較で最も強い4Bクラスのモデルです。Qwen自身のモデルカードでは、MMLU-Pro 79.1、GPQA Diamond 76.2、LiveCodeBench v6 55.8と報告されています。** 2026年初頭にQwen3.5 Smallシリーズの一つとしてApache 2.0で公開されました。テキストと画像を扱え、ツール呼び出しに対応し、ネイティブのコンテキストウィンドウは262,144トークンです。',
            '知っておくべき点が2つあります。1つ目は、Qwen3.5モデルが既定で思考することです。推論は向上しますがCPUでは遅いため、単純なタスクでは思考をオフにしてください。2つ目は、モデルカードが代表的なベンチマークをどのモードで測定したかを明記しておらず、Qwenの評価条件はGoogleやMicrosoftのものと異なることです。数値は一点一点を厳密に比べるのではなく、目安として比較してください。',
          ],
          rows: [
            { 'スペック': 'MMLU-Pro', '値': '79.1（ベンダー報告値）' },
            { 'スペック': 'GPQA Diamond', '値': '76.2（ベンダー報告値）' },
            { 'スペック': 'LiveCodeBench v6', '値': '55.8（ベンダー報告値）' },
            { 'スペック': 'ダウンロード（Ollama）', '値': '3.3〜4.0 GB' },
            { 'スペック': 'コンテキスト', '値': '256Kトークン' },
            { 'スペック': 'ライセンス', '値': 'Apache 2.0' },
            { 'スペック': 'Ollamaコマンド', '値': 'ollama run qwen3.5:4b' },
          ],
          columns: ['スペック', '値'],
        },
        gemma4_e4b: {
          id: 'gemma-4-e4b',
          title: 'Gemma 4 E4B -- 最高のマルチモーダル対応4Bクラスモデル',
          content: [
            '**Google Gemma 4 E4Bは、Googleのモデルカードによると、MMLU-Pro 69.4%、LiveCodeBench v6 52.0%、GPQA Diamond 58.6%を記録しています。** 「E4B」は実効パラメータ4.5Bを意味し、レイヤーごとの埋め込みを含めると約8Bパラメータになります。そのため「4B」という名称にもかかわらず、Ollamaのダウンロードは6.6〜9.5 GBです。テキストと画像を扱え、128Kのコンテキストウィンドウを備え、Apache 2.0で公開されています。',
            'Googleのエコシステムを使いたい場合、強力な多言語性能（MMMLU 76.6%）がほしい場合、あるいはTau2エージェントスコア42.2%を重視する場合は、Qwen3.5 4BよりE4Bを選んでください。同クラスの品質をおよそ半分のディスク容量とメモリで得たいなら、Qwen3.5 4Bを選んでください。',
          ],
          rows: [
            { 'スペック': 'MMLU Pro', '値': '69.4%' },
            { 'スペック': 'LiveCodeBench v6', '値': '52.0%' },
            { 'スペック': 'GPQA Diamond', '値': '58.6%' },
            { 'スペック': 'ダウンロード（Ollama）', '値': '6.6〜9.5 GB' },
            { 'スペック': 'コンテキスト', '値': '128Kトークン' },
            { 'スペック': 'ライセンス', '値': 'Apache 2.0' },
            { 'スペック': 'Ollamaコマンド', '値': 'ollama pull gemma4:e4b' },
          ],
          columns: ['スペック', '値'],
        },
        phi4mini: {
          id: 'phi-4-mini',
          title: 'Phi-4 Mini 3.8B -- 最も軽い4Bクラスモデル（2.5 GB）',
          content: [
            '**Microsoft Phi-4 Miniは、モデルカードによるとMMLU 67.3%、MMLU-Pro 52.8%を記録しながら、ダウンロードは2.5 GBです。ここで紹介する4Bクラスのモデルの中で最小の容量です。** MITライセンスで、128Kのコンテキストウィンドウを備え、推論に重点を置いた厳選された合成データで学習されています。',
            '推論ベンチマークではQwen3.5 4BやGemma 4 E4Bに及びません（GPQA 25.2に対して76.2と58.6）。そのため、メモリが制約となる6 GBのマシンや、寛容なMITライセンスを重視する場合に選んでください。',
          ],
          rows: [
            { 'スペック': 'MMLU（5-shot）', '値': '67.3%' },
            { 'スペック': 'MMLU-Pro', '値': '52.8%' },
            { 'スペック': 'GPQA Diamond', '値': '25.2%' },
            { 'スペック': 'ダウンロード（Ollama）', '値': '2.5 GB' },
            { 'スペック': 'コンテキスト', '値': '128Kトークン' },
            { 'スペック': 'ライセンス', '値': 'MIT' },
            { 'スペック': 'Ollamaコマンド', '値': 'ollama run phi4-mini' },
          ],
          columns: ['スペック', '値'],
        },
        qwen35_2b: {
          id: 'qwen3-5-2b',
          title: 'Qwen3.5 2B -- 4 GBマシン向けの最適解',
          content: [
            '**4Bモデルが収まらないときは、Qwen3.5 2Bが最良の選択です。** Qwenのモデルカードでは、MMLU-Proは非思考モードで55.3、思考モードで66.5、GPQAは思考モードで51.6と報告されています。Ollamaでのダウンロードは2.7〜3.1 GBで、画像を扱え、256Kのコンテキストウィンドウを備え、Apache 2.0です。',
            '0.8Bモデルと比べると、指示追従の信頼性がはるかに高く（IFEvalは非思考モードで61.2対52.1）、この比較の中で、実際の要約やQ&Aの作業に使える最小のモデルです。',
          ],
          rows: [
            { 'スペック': 'MMLU-Pro', '値': '非思考モード 55.3% / 思考モード 66.5%' },
            { 'スペック': 'GPQA', '値': '51.6%（思考モード）' },
            { 'スペック': 'ダウンロード（Ollama）', '値': '2.7〜3.1 GB' },
            { 'スペック': 'コンテキスト', '値': '256Kトークン' },
            { 'スペック': 'ライセンス', '値': 'Apache 2.0' },
            { 'スペック': 'Ollamaコマンド', '値': 'ollama run qwen3.5:2b' },
          ],
          columns: ['スペック', '値'],
        },
        gemma4_e2b: {
          id: 'gemma-4-e2b',
          title: 'Gemma 4 E2B -- エッジ向け・マルチモーダル対応の選択肢',
          content: [
            '**Google Gemma 4 E2Bは、Googleのモデルカードによると、MMLU Pro 60.0%、LiveCodeBench v6 44.0%、GPQA Diamond 43.4%を記録しています。** 実効パラメータは2.3B（レイヤーごとの埋め込みを含めると5.1B）です。実効パラメータ数は2 GBのファイルサイズを意味しません。Ollamaのダウンロードは4.6〜7.5 GBと掲載されており、同クラスの結果を得るのにQwen3.5 2Bより多くのメモリが必要です。',
            '128Kのコンテキストウィンドウを備え、画像を扱え、Apache 2.0です。CPUのスループットはハードウェアと量子化によって異なります（Googleの報告ではRaspberry Pi 5のデコード速度は約7.6トークン/秒、独立したx86の報告では8〜48トークン/秒）。Googleのツールを使いたいエッジデバイスにはこちらを選んでください。それ以外では、Qwen3.5 2Bのほうが軽量です。',
          ],
          rows: [
            { 'スペック': 'MMLU Pro', '値': '60.0%' },
            { 'スペック': 'LiveCodeBench v6', '値': '44.0%' },
            { 'スペック': 'GPQA Diamond', '値': '43.4%' },
            { 'スペック': 'ダウンロード（Ollama）', '値': '4.6〜7.5 GB' },
            { 'スペック': 'コンテキスト', '値': '128Kトークン' },
            { 'スペック': 'ライセンス', '値': 'Apache 2.0' },
            { 'スペック': 'Ollamaコマンド', '値': 'ollama pull gemma4:e2b' },
          ],
          columns: ['スペック', '値'],
        },
        qwen35_08b: {
          id: 'qwen3-5-0-8b',
          title: 'Qwen3.5 0.8B -- 実用になる最小モデル',
          content: 'Qwen3.5 0.8Bはこの比較で最小のモデルで、Ollamaでのダウンロードは1.2〜1.3 GB、256Kのコンテキストウィンドウを備え、ライセンスはApache 2.0です。ベンダー報告のMMLU-Proは29.7（非思考モード）、42.3（思考モード）、GPQAは11.9で、分類、キーワード抽出、短い書き換えには十分ですが、複数手順の推論や長い回答には向きません。RAMが本当に最大の制約である場合（利用可能なメモリが3 GB未満）、シングルボードコンピュータ上、またはパイプラインの高速な事前フィルタとしてのみ使ってください。',
          rows: [
            { 'スペック': 'MMLU-Pro', '値': '非思考モード 29.7% / 思考モード 42.3%' },
            { 'スペック': 'GPQA', '値': '11.9%（思考モード）' },
            { 'スペック': 'ダウンロード（Ollama）', '値': '1.2〜1.3 GB' },
            { 'スペック': 'コンテキスト', '値': '256Kトークン' },
            { 'スペック': 'Ollamaコマンド', '値': 'ollama run qwen3.5:0.8b' },
          ],
          columns: ['スペック', '値'],
        },
        comparisonTable: {
          id: 'comparison-table',
          title: '完全比較：最高の小型ローカルLLM（0.8B〜4Bクラス）',
          rows: [
            { 'モデル': 'Qwen3.5 4B', 'MMLU-Pro': '79.1', 'GPQA Diamond': '76.2', 'ダウンロード（Ollama）': '3.3〜4.0 GB', 'コンテキスト': '256K', '最適な用途': '総合で最高の4B' },
            { 'モデル': 'Gemma 4 E4B', 'MMLU-Pro': '69.4', 'GPQA Diamond': '58.6', 'ダウンロード（Ollama）': '6.6〜9.5 GB', 'コンテキスト': '128K', '最適な用途': 'マルチモーダル、Googleエコシステム' },
            { 'モデル': 'Phi-4 Mini 3.8B', 'MMLU-Pro': '52.8', 'GPQA Diamond': '25.2', 'ダウンロード（Ollama）': '2.5 GB', 'コンテキスト': '128K', '最適な用途': '最も軽い4Bクラス、MIT' },
            { 'モデル': 'Qwen3.5 2B', 'MMLU-Pro': '55.3 / 66.5', 'GPQA Diamond': '51.6', 'ダウンロード（Ollama）': '2.7〜3.1 GB', 'コンテキスト': '256K', '最適な用途': '4 GBマシン' },
            { 'モデル': 'Gemma 4 E2B', 'MMLU-Pro': '60.0', 'GPQA Diamond': '43.4', 'ダウンロード（Ollama）': '4.6〜7.5 GB', 'コンテキスト': '128K', '最適な用途': 'エッジデバイス' },
            { 'モデル': 'Qwen3.5 0.8B', 'MMLU-Pro': '29.7 / 42.3', 'GPQA Diamond': '11.9', 'ダウンロード（Ollama）': '1.2〜1.3 GB', 'コンテキスト': '256K', '最適な用途': '実用になる最小モデル' },
          ],
          columns: ['モデル', 'MMLU-Pro', 'GPQA Diamond', 'ダウンロード（Ollama）', 'コンテキスト', '最適な用途'],
          note: 'スコアは各モデルのカードまたはOllamaページに掲載されたベンダー報告値で、評価条件はモデルごとに異なります。「a / b」は非思考モード / 思考モードを表します。あくまで目安としてご覧ください。ダウンロードサイズはOllamaに掲載されている範囲で、ビジョンエンコーダを備えるモデルはそれを含みます。',
        },
        regionalContext: {
          id: 'regional-context',
          title: '地域別の小型ローカルLLM',
          content: [
            '**日本（METI・APPI）：** 小型モデルの日本語タスクでは、Qwen3.5とGemma 4 E4Bのどちらも、モデルカード上でMMMLUスコアが76前後です。制約のあるマシンで日本語の要約や翻訳を行う場合は、`ollama run qwen3.5:2b`または`ollama run qwen3.5:4b`を試してください。標準的なオフィス用PCで企業が使う場合、小型モデルの速度面の利点は大きいものの、実際の速度はCPUと量子化によって決まります。経済産業省（METI）のAI事業者ガイドラインや個人情報保護法（APPI）への対応を検討する企業では、Ollamaによるローカル実行により処理対象のテキストを端末内にとどめられます。ただし、個々の導入が要件を満たすかどうかは、システム全体の構成と社内ルールで別途確認が必要です。',
            '**中国・東アジア：** Qwen3.5（Alibaba、Apache 2.0）は、中国語の小型モデル運用の自然な選択肢です。中国のデータセキュリティ法（数据安全法）の下でのIoTやエッジ展開では、`ollama run qwen3.5:2b`が約4 GBのRAMを備えたLinuxデバイスで動作し、外部APIを呼び出さずにテキストを端末内で処理します。自社の法令遵守義務は別途ご確認ください。韓国語を含む東アジア言語の処理にも、同じく2Bと4Bのモデルが現実的な出発点になります。',
            '**その他の地域（EU・GDPRなど）：** 現場作業、エアギャップ環境、古い業務用ノートPCなど、限られたハードウェアでAIを動かすEUの専門家にとって、小型ローカルモデルは、ランタイムやアプリのテレメトリーと同期を無効にしていれば、クラウドAPIを呼び出さずに端末内だけで推論を実行できます。標準的な社用ノートPCでQwen3.5 4BやPhi-4 Miniを動かせば、処理するテキストはすべて端末内にとどまり、GDPR第5条のデータ最小化の目標に資しますが、個々の導入が適合するかどうかは構成全体によって決まります。ライセンスは寛容で、Phi-4 MiniはMIT、Gemma 4とQwen3.5はApache 2.0です。このサイズでEU発の選択肢は限られるため、EU産であることが要件なら、Mistralの最新ラインナップをご確認ください。',
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: '小型ローカルLLMを動かすときのよくある間違いは？',
          items: [
            '**単純なタスクで思考モードをオンのままにする：** Qwen3.5モデルは既定で思考し、回答の前に多くの余分なトークンを消費します。CPUでのチャットや抽出ではオフにし（Ollamaでは`--think=false`）、数学や論理のためにとっておいてください。',
            '**Q4_K_Mではなく、Q8_0量子化を使う：** Q8_0はQ4_K_Mの約1.7倍のRAMを必要とするのに、小型モデルでは品質の向上はわずかです。4 GBのマシンではQ8_0がスワップを引き起こし、推論が数倍遅くなることがあります。小型モデルでは、Q4_K_Mを既定にしてください。',
            '**instruct版ではなく、ベースモデルを動かす：** ベースモデルはファインチューニング前のチェックポイントで、次のトークンを予測するだけで指示には従いません。「2+2は？」と尋ねると、「4」と答える代わりに、クイズの続きのように文を続けることがあります。このページに示した既定のタグは、いずれもinstruct版（指示チューニング済み）です。',
            '**Gemma 4を「E2B/E4B」という名前だけで判断する：** 実効パラメータという表記は、ダウンロードサイズを過小に見せます。Gemma 4 E4BはOllamaで6.6〜9.5 GBあるため、8 GBのマシンに取得する前に掲載サイズを確認してください。',
            '**小型モデルに7B以上の品質を期待する：** 小型モデルが得意なのは、短く明確に定義されたタスクです。長い推論の連鎖、長文の執筆、繊細なコード生成は、7〜9Bモデルより明らかに弱くなります。出力品質が足りない場合は、Qwen3.5 9B（Ollamaで6.6〜7.6 GB）にステップアップしてください。',
          ],
        },
        quantizationGuide: {
          id: 'quantization-guide',
          title: '量子化を理解する：RAMと品質のトレードオフ',
          content: '重み1つあたり約4.9ビット（Q4_K_M）の場合、3Bモデルの重みには約1.8 GBが必要です。Q8_0（約8.5ビット）では約3.2 GB、Q3_K_M（約3.9ビット）では約1.5 GBです。これらは計算式による推定値で、測定値ではありません。コンテキストキャッシュと実行環境の分が別途必要です。推奨の標準はQ4_K_Mです。',
        },
        relatedReading: {
          id: 'related-reading',
          title: '関連記事',
          items: [
            '[ローカルLLM向けエッジAIシリコン 2026](/ja/power-local-llm/edge-ai-hardware-for-local-llms) -- 出荷製品に実際に収まる構成とは。電力予算、熱設計、トークンあたりのジュールであり、デスクトップでのトークン/秒ではありません。',
            '[最高の初心者向けローカルLLMモデル](/ja/local-llms/best-beginner-local-llm-models) -- 8 GBのRAMが使え、品質を4Bから引き上げたい場合の7Bモデルの推奨',
            '[最初のローカルLLMを実行する](/ja/local-llms/run-first-local-llm) -- Ollamaで、このページのどのモデルでも10分以内に取得して実行できるステップバイステップガイド',
            '[ノートPCでのローカルLLM](/ja/local-llms/local-llm-on-laptop) -- 制約のあるハードウェアで推論を持続的に行うための熱管理とバッテリー管理',
            '[LLM量子化の解説](/ja/local-llms/llm-quantization-explained) -- Q4_K_Mが既定である理由と、極端なRAM制約でQ3_K_Mを検討すべき場合',
            '[コーディングに最適なローカルLLM](/ja/local-llms/best-local-llms-for-coding) -- 複雑なタスクに4Bモデルでは足りない場合の、7B以上のコーディング特化モデル',
            '[ローカルLLMセットアップのトラブルシューティング](/ja/local-llms/troubleshooting-local-llm-setup) -- 低RAMマシンでよく起こるOOMエラー、遅い推論、モデル読み込みの失敗への対処',
            '[コンシューマ向けハードウェアに最適な7Bモデル](/ja/local-llms/best-7b-models-consumer-hardware) -- コンシューマ向けハードウェアで動かすのに最適な7Bモデル',
          ],
        },
        faqSection: {
          id: 'faq',
          title: '小型ローカルLLMモデルに関するよくある質問',
          faqs: [
            {
              q: 'ローカルで動かせる最高の小型LLMは？',
              a: 'RAM 8 GB以上のほとんどの方にとって、2026年の最高の小型ローカルLLMはQwen3.5 4B（Apache 2.0、`ollama run qwen3.5:4b`）です。Qwen自身のモデルカードではMMLU-Pro 79.1、GPQA Diamond 76.2と報告されており、Gemma 4 E4B（69.4 / 58.6）やPhi-4 Mini（52.8 / 25.2）を上回っています。4 GBのマシンでは、Qwen3.5 2Bに切り替えてください。これらはベンダー報告値で評価条件も異なるため、差は正確な値ではなく目安として捉えてください。',
            },
            {
              q: '最高の4Bモデルはどれですか？',
              a: 'ベンダー報告の推論ベンチマークでは、Qwen3.5 4Bがこの比較で最も強い4Bクラスのモデルです。256Kのコンテキストウィンドウを備え、Ollamaでのダウンロードも約3.3〜4.0 GBです。Gemma 4 E4B（実効パラメータ4.5B、埋め込みを含めると約8B）は最も近い対抗馬で、Googleのエコシステムを使いたい方には向いていますが、Ollamaのダウンロードは6.6〜9.5 GBになります。Phi-4 Mini 3.8Bは2.5 GBと最も軽く、MITライセンスですが、推論ベンチマークでは両モデルに及びません。',
            },
            {
              q: 'ローカルで動かせる最小のLLMは？',
              a: '動かす価値のあるモデルの中では、Qwen3.5 0.8Bがこの比較で最小です。Ollamaでのダウンロードは1.2〜1.3 GBで、256Kのコンテキストウィンドウを備えています。分類、キーワード抽出、短い書き換えには十分ですが、ベンダー報告のMMLU-Pro 29.7（非思考モード）が示すとおり、複数の手順を要する処理は失敗します。さらに小さいモデルも存在しますが、約1Bパラメータを下回ると数文で文章が破綻し始めるため、アシスタントよりもオートコンプリート向きです。',
            },
            {
              q: '実用的な出力が得られる最小のローカルLLMは？',
              a: '要約、簡単なQ&A、書き換えで出力が安定してくるのは、2Bパラメータあたりからです。Qwen3.5 2B（ダウンロード2.7〜3.1 GB）は、この比較の中で実際の作業に使える最小のモデルです。Qwen3.5 0.8Bはハードウェア面の下限であり、品質面の下限ではありません。4 GB以上の余裕があるなら、4Bモデルはわずかなメモリ増加で一貫性が大きく向上します。',
            },
            {
              q: '小型モデルはスマートフォンで動きますか？',
              a: '動きます。QwenはQwen3.5の0.8Bと2Bをエッジデバイス向けに作られたモデルと説明しており、GoogleもGemma 4 E2BとE4BをスマートフォンやノートPC向けと位置づけています。ただしOllamaとLM StudioはiOSやAndroidでは動作しないため、モバイルでは別のアプリやフレームワークが必要で、実際の速度はスマートフォンのチップやランタイムに大きく左右されます。ダウンロードする前に、アプリ自体の対応モデル一覧を確認してください。',
            },
            {
              q: '小型モデルは要約に向いていますか？',
              a: '向いています。要約は小型モデルが特に得意とする用途の一つです。ここで紹介する6モデルはいずれも128Kトークン以上のコンテキストウィンドウを備えているため、文書の長さが制約になることはほとんどなく、制約になるのは長い入力全体で指示にどこまで従えるかです。最も安定しているのはQwen3.5 4BとGemma 4 E4Bです。0.8Bのモデルでは、入力を短く、出力を単純にしてください。',
            },
            {
              q: '同じハードウェアで2Bモデルは7Bモデルよりどのくらい高速ですか？',
              a: '計算上、Q4_K_Mの2Bモデルの重みは約1.2 GB、7Bは約4.3 GBです。メモリ帯域が律速になる場合、最大で約3.5倍速くなる可能性があります（推定値であり、測定値ではありません）。CPUでは明確に速くなりますが、倍率はハードウェアと量子化に大きく左右されます。Google自身の数値ではGemma 4 E2Bのデコード速度はRaspberry Pi 5で約7.6トークン/秒、独立したx86 CPUの報告では量子化レベルによって8〜48トークン/秒と幅があります。GPUではスループットがモデルサイズに制約されにくいため、速度面の優位は小さくなります。固定の倍率を当てにせず、お使いのハードウェアの最新ベンチマークを確認してください。',
            },
            {
              q: '小型モデルは関数呼び出し（ファンクションコーリング）に対応していますか？',
              a: '対応しているモデルもあります。QwenはQwen3.5のモデルカードでこのファミリーがツール呼び出しに優れるとしており、Gemma 4 E4BはGoogleのカードでTau2エージェントスコア42.2%（E2Bは24.5%）と報告されているため、ツール利用ならE4Bのほうが無難です。構造化出力に依存するパイプラインを作る前に、対応状況はバージョンやランタイムによって異なるため、各モデルのドキュメントを確認してください。',
            },
            {
              q: '英語以外の言語に最適な小型モデルは？',
              a: '多言語ベンチマークのMMMLUでは、Qwen3.5 4BとGemma 4 E4Bは事実上並んでおり（モデルカード上で76.1対76.6）、どちらも2Bクラスのモデルを明確に上回ります。4 GBのマシンで中国語、日本語、韓国語、アラビア語を扱う場合は、Qwen3.5 2Bが現実的な選択です。より幅広い言語の比較については、[Qwen・Llama・Mistralの多言語比較](/ja/local-llms/qwen-vs-llama-vs-mistral)をご覧ください。',
            },
            {
              q: '小型モデルで思考モードを使うべきですか？',
              a: '単純なタスクでは、基本的に不要です。Qwen3.5モデルは既定で思考するため、回答の前に多くの余分なトークンを消費し、CPUでは遅く感じられます。チャット、書き換え、抽出では思考をオフにし（Ollamaでは `ollama run qwen3.5:4b --think=false`）、速度より精度が重要な数学、論理、複数手順の問題でのみオンにしてください。',
            },
            {
              q: 'Llama 3.2は今でも使う価値がありますか？',
              a: 'このページではもうランク付けしていません。Llama 3.2の1Bと3B（2024年）は、このページのどのモデルよりも古く、上記の新しい2B〜4Bモデルのほうが同程度のサイズで高性能です。ただし、依存しているツールやファインチューニング済みモデルがLlama 3.2を前提にしている場合は、引き続き有用です。',
            },
            {
              q: '4BモデルにはどのくらいのRAMが必要ですか？',
              a: '4ビット量子化の4Bモデルでは、空きメモリが4〜5 GB程度必要と考えてください（OllamaではQwen3.5 4Bが3.3〜4.0 GB、Phi-4 Miniが2.5 GB）。これに加えて、コンテキストウィンドウとOSの分も必要です。8 GBのマシンなら余裕があり、4 GBでは足りません。例外はGemma 4 E4Bで、掲載されているダウンロードが6.6〜9.5 GBのため、快適に使うには12〜16 GBのマシンが必要です。',
            },
            {
              q: '小型モデルを2つ同時に動かせますか？',
              a: 'RAMの合計に余裕があれば可能です。Q4_K_Mの2Bクラスモデル2つで合計およそ6 GBを使うため、OSを軽く保てば8 GBのマシンでも動かせます。Ollamaは設定や空きメモリに応じて複数のモデルを読み込んだままにできるほか、別々のポート（OLLAMA_HOST=:11434とOLLAMA_HOST=:11435）で2つのOllamaインスタンスを起動する方法もあります。出力のA/Bテストに便利です。',
            },
            {
              q: '小型モデルはRAG（検索拡張生成）に使えますか？',
              a: '単純なRAGなら使えます。Qwen3.5 4BとPhi-4 Miniは、検索で取得した文書チャンクに対する質問に安定して答えられます。複数段階の推論を要する大規模なナレッジベースのRAGでは、7B以上のモデルのほうが安定した結果を出します。GPT4AllのLocalDocs機能は小型モデルで文書Q&Aを実行し、個人の文書コレクションに適しています。',
            },
            {
              q: 'コーディングに最適な小型LLMは何ですか？',
              a: 'RAMが6 GBの場合、英語での推論とコーディング支援には、このページではPhi-4 Mini 3.8B（`ollama run phi4-mini`）を選んでいます。4B前後のモデルは基本的なコーディングやコード断片の説明には対応できますが、大規模または繊細なコード生成は7〜9Bモデルより明らかに弱くなります。より大きな作業は[コーディング向けのおすすめローカルLLM](/ja/local-llms/best-local-llms-for-coding)をご覧ください。',
            },
            {
              q: '8GBのマシン向けの小型Qwen4モデルはもうありますか？',
              a: 'この更新時点ではありません。公式の[Qwen4リポジトリ](https://github.com/QwenLM/Qwen4)で公開されているQwen4モデルはQwen4-35B-A3B（2026年12月4日追加）のみで、8GBのマシンには大きすぎます。Qwenがより小さなQwen4の重みを公開するまでは、このページの推奨が実用的な選択です。PromptQuorumはQwen4をテストしていません。',
            },
            {
              q: 'アクティブなパラメータが3Bだけなら、Qwen4-35B-A3Bは小型モデルですか？',
              a: 'いいえ。Mixture-of-Expertsモデルはトークンごとに約3Bのアクティブパラメータで計算しますが、35B分のパラメータはすべてメモリに載せる必要があります。計算上、1重みあたり約4.9ビットで350億個の重みは、コンテキストキャッシュを除いて約21GBになるため、8GBではなく24GBクラスのマシン向けです。計算式は[LLM量子化の解説](/ja/local-llms/llm-quantization-explained)にあります。',
            },
            {
              q: 'ダウンロード前に、小型モデルが自分のRAMに収まるか見積もるには？',
              a: 'パラメータ数に1重みあたりのビット数を掛け、8で割ります。1重みあたり約4.9ビット（Q4_K_M）の4Bモデルは、重みだけで約2.4GB必要です。これにコンテキストキャッシュと実行時のオーバーヘッドが加わり、Ollamaライブラリの実際のダウンロードサイズは、埋め込みやビジョン部分を含むファイルもあるため、これより大きくなります。詳細は[LLM量子化の解説](/ja/local-llms/llm-quantization-explained)をご覧ください。',
            },
          ],
        },
        sources: {
          id: 'sources',
          title: '出典',
          items: [
            'Qwen3.5-4B、-2B、-0.8Bのモデルカード -- huggingface.co/Qwen/Qwen3.5-4B（ベンチマーク、ライセンス、コンテキスト長）',
            'Ollamaライブラリ：qwen3.5 -- ollama.com/library/qwen3.5（タグ、ダウンロードサイズ、コンテキスト）',
            'Google Gemma 4 モデルカード -- huggingface.co/google/gemma-4-E4B-it（E2BとE4Bのベンチマーク、ライセンス）',
            'Ollamaライブラリ：gemma4 -- ollama.com/library/gemma4（タグ、ダウンロードサイズ、ベンチマーク表）',
            'Microsoft Phi-4-mini-instruct モデルカード -- huggingface.co/microsoft/Phi-4-mini-instruct（MMLU、MMLU-Pro、GPQA、ライセンス）',
            'Ollamaライブラリ：phi4-mini -- ollama.com/library/phi4-mini（ダウンロードサイズ、コンテキスト）',
            'Qwen4公式リポジトリ -- github.com/QwenLM/Qwen4（公開モデル一覧とニュース）',
          ],
        },
      },
    },
    zh: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      theme: 'Best Models',
      title: '2026年最佳小型本地LLM：最强4B模型与最小可运行模型',
      last_full_refresh: '2026-12-12',
      dateModified: '2026-12-12',
      next_refresh_due: '2027-06-12',
      current_models_mentioned: ['Qwen3.5 4B', 'Gemma 4 E4B', 'Phi-4 Mini 3.8B', 'Qwen3.5 2B', 'Gemma 4 E2B', 'Qwen3.5 0.8B'],
      seoTitle: '2026本地小模型推荐：最佳4B与最小可用LLM',
      intro: '2026年最佳小型本地LLM是Qwen3.5 4B，适合8 GB及以上内存的机器；其次是Gemma 4 E4B（Google出品，多模态）和Microsoft Phi-4 Mini 3.8B（最轻量，仅2.5 GB）。4 GB内存的机器最适合Qwen3.5 2B，而Qwen3.5 0.8B（约1.2 GB）是值得在本地运行的最小模型。各项分数均为厂商自报，且评测设置各不相同，因此对比结果仅供参考方向；本页取代了旧版的Qwen2.5 3B与Llama 3.2推荐，这两者已被更新的2B-4B模型超越。',
      metaDescription: '2026本地小模型推荐：Qwen3.5 4B、Gemma 4 E4B、Phi-4 Mini排名，以及4-8 GB内存可运行的最小模型（0.8B-2B）。',
      heroImage: '/images/small-local-llm-models-performance-tier-hero-zh.webp',
      publishDate: '2026-04-04',
      leadAnswerBlock: '**2026年最佳小型本地LLM是适合8 GB机器的Qwen3.5 4B；Qwen3.5 2B适合4 GB机器，Qwen3.5 0.8B则是值得运行的最小模型。**',
      audience: '在普通消费级硬件上运行首个本地LLM的初学者',
      readTime: '阅读约8分钟',
      educationalLevel: 'Beginner',
      primaryTerm: '小型本地LLM',
      toc: [
        { label: '核心要点', anchor: '#key-takeaways' },
        { label: '什么是“小型”本地LLM？', anchor: '#what-is-small-llm' },
        { label: '应该选哪个模型？', anchor: '#model-selection-guide' },
        { label: '#1 Qwen3.5 4B -- 综合最佳小型LLM', anchor: '#qwen3-5-4b' },
        { label: '#2 Gemma 4 E4B -- 最佳多模态4B模型', anchor: '#gemma-4-e4b' },
        { label: '#3 Phi-4 Mini 3.8B -- 最轻量的4B级模型', anchor: '#phi-4-mini' },
        { label: '#4 Qwen3.5 2B -- 4 GB机器的最佳选择', anchor: '#qwen3-5-2b' },
        { label: '#5 Gemma 4 E2B -- 边缘设备之选', anchor: '#gemma-4-e2b' },
        { label: '#6 Qwen3.5 0.8B -- 最小可用模型', anchor: '#qwen3-5-0-8b' },
        { label: '完整对比表', anchor: '#comparison-table' },
        { label: '量化指南', anchor: '#quantization-guide' },
        { label: '区域情况', anchor: '#regional-context' },
        { label: '常见错误', anchor: '#common-mistakes' },
        { label: '相关阅读', anchor: '#related-reading' },
        { label: '常见问题', anchor: '#faq' },
        { label: '来源', anchor: '#sources' },
      ],
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: '2026年最佳小型本地LLM：最强4B模型与最小可运行模型',
        description: '2026年最佳小型本地LLM是适合8 GB机器的Qwen3.5 4B；Qwen3.5 2B适合4 GB机器，Qwen3.5 0.8B则是值得运行的最小模型。',
        datePublished: '2026-04-04',
        dateModified: '2026-12-12',
        url: 'https://www.promptquorum.com/zh/local-llms/small-local-llm-models',
        author: {
          '@type': 'Person',
          name: 'Hans Kuepper',
          sameAs: 'https://www.linkedin.com/in/hanskuepper/',
        },
        publisher: {
          '@type': 'Organization',
          name: 'PromptQuorum',
          url: 'https://www.promptquorum.com',
        },
        proficiencyLevel: 'Beginner',
        about: [
          { '@type': 'Thing', name: '小型本地LLM' },
          { '@type': 'Thing', name: 'Qwen3.5 4B' },
          { '@type': 'Thing', name: 'Gemma 4 E4B' },
          { '@type': 'Thing', name: 'Phi-4 Mini' },
          { '@type': 'Thing', name: '低内存推理' },
        ],
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
      },
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: '2026年最佳小型本地LLM模型',
        numberOfItems: 6,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Qwen3.5 4B',
            description: 'MMLU-Pro 79.1，GPQA Diamond 76.2（厂商自报）。Ollama下载3.3-4.0 GB。256K上下文。Apache 2.0。综合最佳小型LLM。ollama run qwen3.5:4b',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Gemma 4 E4B',
            description: 'MMLU Pro 69.4%，LiveCodeBench v6 52.0%，GPQA Diamond 58.6%。Ollama下载6.6-9.5 GB。128K上下文。Apache 2.0。ollama pull gemma4:e4b',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Phi-4 Mini 3.8B',
            description: 'MMLU 67.3%，MMLU-Pro 52.8%。Ollama下载2.5 GB。128K上下文。MIT。最轻量的4B级模型。ollama run phi4-mini',
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: 'Qwen3.5 2B',
            description: 'MMLU-Pro 55.3（非思考模式）/ 66.5（思考模式）。Ollama下载2.7-3.1 GB。256K上下文。4 GB机器的最佳选择。ollama run qwen3.5:2b',
          },
          {
            '@type': 'ListItem',
            position: 5,
            name: 'Gemma 4 E2B',
            description: 'MMLU Pro 60.0%，LiveCodeBench v6 44.0%，GPQA Diamond 43.4%。Ollama下载4.6-7.5 GB。128K上下文。ollama pull gemma4:e2b',
          },
          {
            '@type': 'ListItem',
            position: 6,
            name: 'Qwen3.5 0.8B',
            description: 'MMLU-Pro 29.7（非思考模式）。Ollama下载1.2-1.3 GB。256K上下文。值得运行的最小模型。ollama run qwen3.5:0.8b',
          },
        ],
      },
      faqSchema: {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: '最适合在本地运行的小型LLM是哪个？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '对大多数拥有8 GB及以上内存的人来说，2026年最佳小型本地LLM是Qwen3.5 4B（Apache 2.0，`ollama run qwen3.5:4b`）：据Qwen自己的模型卡，它的MMLU-Pro为79.1、GPQA Diamond为76.2，领先于Gemma 4 E4B（69.4 / 58.6）和Phi-4 Mini（52.8 / 25.2）。如果只有4 GB内存，请降级到Qwen3.5 2B。这些都是厂商自报的数据，评测设置各不相同，因此差距只能当作方向性参考，而非精确数值。',
            },
          },
          {
            '@type': 'Question',
            name: '最好的4B模型是哪个？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '在厂商自报的推理基准上，Qwen3.5 4B是本次对比中最强的4B级模型，同时拥有256K上下文窗口，在Ollama上的下载体积约为3.3-4.0 GB。Gemma 4 E4B（有效参数45亿，含嵌入约80亿）是最接近的对手，如果你想用Google的生态，它是更好的选择，但其Ollama下载体积为6.6-9.5 GB。Phi-4 Mini 3.8B最轻量，仅2.5 GB且采用MIT许可证，但在推理基准上落后于前两者。',
            },
          },
          {
            '@type': 'Question',
            name: '能在本地运行的最小LLM是什么？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '在值得运行的模型中，Qwen3.5 0.8B是本次对比里最小的——在Ollama上下载体积为1.2-1.3 GB，拥有256K上下文窗口。它适合分类、关键词提取和简短改写，但其厂商自报的MMLU-Pro仅为29.7（非思考模式），说明遇到任何多步任务都会失败。更小的模型也存在，但在大约10亿参数以下，文本在几句话之后就无法保持连贯，因此更适合用作自动补全，而不是助手。',
            },
          },
          {
            '@type': 'Question',
            name: '能产出有用结果的最小本地LLM是什么？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '大约20亿参数是输出在摘要、简单问答和改写上变得可靠的门槛。Qwen3.5 2B（下载2.7-3.1 GB）是本文所列模型中我们愿意用于实际工作的最小模型；Qwen3.5 0.8B是硬件意义上的下限，而不是质量意义上的。如果你能腾出4 GB或更多内存，4B模型只需多占一点内存，连贯性就会大幅提升。',
            },
          },
          {
            '@type': 'Question',
            name: '小型模型能在手机上运行吗？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '可以。Qwen将Qwen3.5的0.8B和2B模型描述为面向边缘设备打造，Google也将Gemma 4 E2B和E4B定位于手机和笔记本。Ollama和LM Studio无法在iOS或Android上运行，所以手机端需要单独的应用或框架，而且实际速度在很大程度上取决于手机芯片和运行时。下载之前请先查看该应用自己的模型列表。',
            },
          },
          {
            '@type': 'Question',
            name: '小型模型适合做摘要吗？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '适合——摘要是它们最擅长的用途之一。本文所列的六个模型上下文窗口都在128K token或以上，所以文档长度很少成为限制；真正的限制在于模型在长输入中遵循指令的能力。Qwen3.5 4B和Gemma 4 E4B最可靠；使用0.8B模型时，请保持输入简短、输出简单。',
            },
          },
          {
            '@type': 'Question',
            name: '在同样的硬件上，2B模型比7B模型快多少？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '按计算，Q4_K_M的2B模型权重约1.2 GB，7B约4.3 GB；当内存带宽是瓶颈时，速度最多可快约3.5倍（估算值，非实测）。在CPU上明显更快，不过具体倍数在很大程度上取决于硬件和量化——Google自己公布的Gemma 4 E2B数据显示在树莓派5上解码速度约为7.6 tok/sec，而独立的x86 CPU报告则根据量化等级在8-48 tok/sec之间。在GPU上，速度优势会缩小，因为GPU吞吐量受模型大小的限制较小。请针对你的具体硬件查看最新的基准测试，而不要假定一个固定倍数。',
            },
          },
          {
            '@type': 'Question',
            name: '小型模型支持函数调用吗？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '部分支持。Qwen3.5的模型卡称该系列擅长工具调用，Gemma 4 E4B在Google的模型卡上报告Tau2智能体得分为42.2%（E2B：24.5%），因此在两者之间，工具调用场景选E4B更稳妥。在构建依赖结构化输出的流水线之前，请先查看各模型的文档，因为支持情况会因版本和运行时而异。',
            },
          },
          {
            '@type': 'Question',
            name: '哪个小型模型最适合处理非英语语言？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '在多语言MMMLU基准上，Qwen3.5 4B和Gemma 4 E4B实际上不相上下（模型卡上分别为76.1和76.6），两者都明显高于2B级模型。对于在4 GB机器上处理中文、日语、韩语或阿拉伯语，Qwen3.5 2B是务实的选择。更广泛的语言对比请参阅[Qwen、Llama与Mistral多语言对比](/zh/local-llms/qwen-vs-llama-vs-mistral)。',
            },
          },
          {
            '@type': 'Question',
            name: '小型模型应该开启思考模式吗？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '简单任务通常不需要。Qwen3.5模型默认会思考，会在回答前消耗大量额外token，在CPU上显得很慢。对于聊天、改写和信息提取，请关闭思考（在Ollama中：`ollama run qwen3.5:4b --think=false`）；仅在数学、逻辑或多步问题上开启，因为这类场景下准确性比速度更重要。',
            },
          },
          {
            '@type': 'Question',
            name: 'Llama 3.2还值得使用吗？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '本页不再将其列入排名。Llama 3.2 1B和3B（2024年）比本页每个模型都更早，而上面更新的2B-4B模型在相近体积下能力更强。如果你依赖的工具或微调模型是基于Llama 3.2构建的，它仍然有用。',
            },
          },
          {
            '@type': 'Question',
            name: '4B模型需要多少内存？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '4位量化的4B模型大约需要4-5 GB可用内存——Ollama列出Qwen3.5 4B为3.3-4.0 GB，Phi-4 Mini为2.5 GB——此外还要为上下文窗口和操作系统留出空间。8 GB的机器比较宽裕；4 GB则不够。Gemma 4 E4B是例外：其列出的下载体积为6.6-9.5 GB，所以需要12-16 GB的机器才能舒适使用。',
            },
          },
          {
            '@type': 'Question',
            name: '我能同时运行两个小型模型吗？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '可以，只要总内存允许。两个Q4_K_M的2B级模型合计大约占用6 GB——在系统精简的8 GB机器上是可行的。Ollama可以根据你的设置和可用内存同时保持多个模型加载，你也可以在不同端口上运行两个Ollama实例（OLLAMA_HOST=:11434和OLLAMA_HOST=:11435）。这对A/B测试输出很有用。',
            },
          },
          {
            '@type': 'Question',
            name: '小型模型适用于RAG（检索增强生成）吗？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '简单的RAG可以。Qwen3.5 4B和Phi-4 Mini能够可靠地回答基于检索到的文档片段的问题。对于需要多跳推理的大型知识库RAG，7B以上的模型表现更稳定。GPT4All的LocalDocs功能会运行一个小型模型来做文档问答，对个人文档集合效果不错。',
            },
          },
          {
            '@type': 'Question',
            name: '哪个小型LLM最适合编程？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '对于6 GB内存，本页在英语推理和编程辅助方面的选择是Phi-4 Mini 3.8B（`ollama run phi4-mini`）。4B左右的模型能胜任基础编程和代码片段讲解；大规模或细致的代码生成明显弱于7-9B模型。更大的任务请看[最适合编程的本地LLM](/zh/local-llms/best-local-llms-for-coding)。',
            },
          },
          {
            '@type': 'Question',
            name: '现在有适合8GB机器的Qwen4小模型吗？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '截至本次更新还没有。官方[Qwen4仓库](https://github.com/QwenLM/Qwen4)列出的唯一开放Qwen4模型是Qwen4-35B-A3B（2026年12月4日添加），对8GB机器来说太大。在Qwen发布更小的Qwen4权重之前，本页的推荐仍是实用选择。PromptQuorum尚未测试Qwen4。',
            },
          },
          {
            '@type': 'Question',
            name: 'Qwen4-35B-A3B只激活3B参数，它算小模型吗？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '不算。混合专家模型每个token只用约3B激活参数计算，但全部35B参数仍须放在内存中。按算术，350亿个权重按每个约4.9位计算约为21 GB（不含上下文缓存），因此它面向24 GB级别的机器，而不是8 GB机器。公式见[LLM量化详解](/zh/local-llms/llm-quantization-explained)。',
            },
          },
          {
            '@type': 'Question',
            name: '下载前如何估算小模型能否装进我的内存？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '把参数量乘以每权重位数再除以8。每权重约4.9位（Q4_K_M）的4B模型仅权重就需约2.4 GB。再加上上下文缓存和运行开销；Ollama库中的实际下载体积会更大，因为有些文件还包含嵌入或视觉部分。详情见[LLM量化详解](/zh/local-llms/llm-quantization-explained)。',
            },
          },
        ],
      },
      sections: {
        tldr: {
          id: 'key-takeaways',
          isTldr: true,
          snippetBlocks: [
            {
              type: 'one-sentence',
              text: '2026年最佳小型本地LLM：8 GB内存的机器选Qwen3.5 4B，想要Google的多模态4B级模型选Gemma 4 E4B，追求最小占用（2.5 GB）选Phi-4 Mini 3.8B，内存是硬性瓶颈时选Qwen3.5 2B或0.8B。',
            },
            {
              type: 'plain-terms',
              text: '如果你的电脑只有4-8 GB内存，依然可以在本地运行一个能力不错的AI模型——只需选一个小的。约40亿参数的模型如今已能很好地完成摘要、问答、改写和基础编程。20亿参数以下的模型是能用的最小规模，但只能处理简单、简短的任务。',
            },
          ],
          items: [
            '**综合最佳小型LLM（4B级）：** Qwen3.5 4B -- MMLU-Pro 79.1，GPQA Diamond 76.2，256K上下文，Ollama下载3.3-4.0 GB，Apache 2.0。',
            '**最佳4B替代方案：** Gemma 4 E4B -- MMLU-Pro 69.4，多模态，128K上下文；磁盘与内存占用更高（Ollama下载6.6-9.5 GB）。',
            '**最轻量的4B级模型：** Phi-4 Mini 3.8B -- 2.5 GB，128K上下文，MIT许可证，MMLU 67.3。',
            '**4 GB机器的最佳选择：** Qwen3.5 2B -- 2.7-3.1 GB，256K上下文，可在4B模型无法运行的机器上使用。',
            '**值得运行的最小模型：** Qwen3.5 0.8B -- 1.2-1.3 GB，仅适合分类和简短改写。',
          ],
        },
        whatIsSmall: {
          id: 'what-is-small-llm',
          title: '什么是“小型”本地LLM，何时该用它？',
          content: [
            '**小型本地LLM通常是指参数量约40亿或更少的模型。** 在4位量化下，这类模型的下载体积约为1-4 GB（Gemma 4的有效参数设计是例外，详见下文）——完全可以放进总内存只有4-8 GB的入门级笔记本。',
            '小型模型适合摘要、简单问答、代码片段讲解、短文翻译、改写和分类。它们不适合冗长的多步推理链、大规模代码生成或连贯的长篇写作。',
            '4B与7-9B模型之间的质量差距依然真实存在。如果你的机器有8 GB或以上内存且还有余量，Qwen3.5 9B这样的7-9B模型（Ollama下载6.6-7.6 GB）通常是更好的选择。7B模型推荐请参阅[最佳入门本地LLM模型](/zh/local-llms/best-beginner-local-llm-models)。',
          ],
        },
        modelSelectionGuide: {
          id: 'model-selection-guide',
          title: '该选哪个小型模型？快速决策指南',
          items: [
            '**8 GB及以上内存，追求最佳质量：** Qwen3.5 4B（`ollama run qwen3.5:4b`）。',
            '**想用一个模型同时处理图像和文本，且有12 GB以上内存：** Gemma 4 E4B（`ollama pull gemma4:e4b`）。',
            '**6 GB内存，需要英文推理或编程帮助：** Phi-4 Mini 3.8B（`ollama run phi4-mini`）。',
            '**4 GB内存，或处理非英文文本：** Qwen3.5 2B（`ollama run qwen3.5:2b`）。',
            '**可用内存不足3 GB，或树莓派级别设备：** Qwen3.5 0.8B（`ollama run qwen3.5:0.8b`），并接受其能力上的局限。',
          ],
        },
        qwen35_4b: {
          id: 'qwen3-5-4b',
          title: 'Qwen3.5 4B -- 综合最佳小型LLM（最佳4B模型）',
          content: [
            '**Qwen3.5 4B是本次对比中最强的4B级模型，其Qwen官方模型卡给出的成绩为MMLU-Pro 79.1、GPQA Diamond 76.2、LiveCodeBench v6 55.8。** 它作为Qwen3.5 Small系列的一员于2026年初发布，采用Apache 2.0许可证，支持文本和图像输入、工具调用，原生上下文窗口为262,144个token。',
            '有两点需要注意。第一，Qwen3.5模型默认开启思考模式，这能提升推理能力，但在CPU上较慢——简单任务请关闭思考。第二，模型卡并未说明主要基准分数采用哪种模式，而且Qwen的评测设置与Google、Microsoft不同，因此请把这些数字当作方向性参考，而不要逐点比较。',
          ],
          rows: [
            { '规格': 'MMLU-Pro', '数值': '79.1（厂商自报）' },
            { '规格': 'GPQA Diamond', '数值': '76.2（厂商自报）' },
            { '规格': 'LiveCodeBench v6', '数值': '55.8（厂商自报）' },
            { '规格': '下载体积（Ollama）', '数值': '3.3-4.0 GB' },
            { '规格': '上下文', '数值': '256K token' },
            { '规格': '许可证', '数值': 'Apache 2.0' },
            { '规格': 'Ollama命令', '数值': 'ollama run qwen3.5:4b' },
          ],
          columns: ['规格', '数值'],
        },
        gemma4_e4b: {
          id: 'gemma-4-e4b',
          title: 'Gemma 4 E4B -- 最佳多模态4B级模型',
          content: [
            '**据Google模型卡，Google Gemma 4 E4B在MMLU-Pro上得分69.4%，LiveCodeBench v6为52.0%，GPQA Diamond为58.6%。** “E4B”表示有效参数量为45亿；算上逐层嵌入后，模型约有80亿参数，这就是为什么尽管名为“4B”，Ollama下载体积却达到6.6-9.5 GB。它支持文本和图像输入，上下文窗口为128K，采用Apache 2.0许可证。',
            '如果你想要Google的生态、出色的多语言表现（MMMLU 76.6%）或42.2%的Tau2智能体得分，请选E4B。如果你想以大约一半的磁盘和内存占用获得同级别的质量，请选Qwen3.5 4B。',
          ],
          rows: [
            { '规格': 'MMLU Pro', '数值': '69.4%' },
            { '规格': 'LiveCodeBench v6', '数值': '52.0%' },
            { '规格': 'GPQA Diamond', '数值': '58.6%' },
            { '规格': '下载体积（Ollama）', '数值': '6.6-9.5 GB' },
            { '规格': '上下文', '数值': '128K token' },
            { '规格': '许可证', '数值': 'Apache 2.0' },
            { '规格': 'Ollama命令', '数值': 'ollama pull gemma4:e4b' },
          ],
          columns: ['规格', '数值'],
        },
        phi4mini: {
          id: 'phi-4-mini',
          title: 'Phi-4 Mini 3.8B -- 最轻量的4B级模型（2.5 GB）',
          content: [
            '**据其模型卡，Microsoft Phi-4 Mini在MMLU上得分67.3%，MMLU-Pro为52.8%，下载体积仅2.5 GB——是本文所列4B级模型中占用最小的。** 它采用MIT许可证，上下文窗口为128K，并使用以推理为重点的精选合成数据训练。',
            '在推理基准上它落后于Qwen3.5 4B和Gemma 4 E4B（GPQA 25.2，对比76.2和58.6），因此当内存是限制因素时（6 GB的机器），或者你看重宽松的MIT许可证时，再选择它。',
          ],
          rows: [
            { '规格': 'MMLU（5-shot）', '数值': '67.3%' },
            { '规格': 'MMLU-Pro', '数值': '52.8%' },
            { '规格': 'GPQA Diamond', '数值': '25.2%' },
            { '规格': '下载体积（Ollama）', '数值': '2.5 GB' },
            { '规格': '上下文', '数值': '128K token' },
            { '规格': '许可证', '数值': 'MIT' },
            { '规格': 'Ollama命令', '数值': 'ollama run phi4-mini' },
          ],
          columns: ['规格', '数值'],
        },
        qwen35_2b: {
          id: 'qwen3-5-2b',
          title: 'Qwen3.5 2B -- 4 GB机器的最佳选择',
          content: [
            '**当4B模型放不下时，Qwen3.5 2B是最佳选择。** Qwen模型卡给出的MMLU-Pro成绩在非思考模式下为55.3，思考模式下为66.5，思考模式下的GPQA为51.6。它在Ollama上的下载体积为2.7-3.1 GB，支持图像输入，上下文窗口为256K，采用Apache 2.0许可证。',
            '与0.8B模型相比，它在遵循指令方面可靠得多（非思考模式下IFEval为61.2对52.1），也是本文所列模型中我们愿意用于实际摘要和问答工作的最小模型。',
          ],
          rows: [
            { '规格': 'MMLU-Pro', '数值': '55.3% 非思考 / 66.5% 思考' },
            { '规格': 'GPQA', '数值': '51.6%（思考模式）' },
            { '规格': '下载体积（Ollama）', '数值': '2.7-3.1 GB' },
            { '规格': '上下文', '数值': '256K token' },
            { '规格': '许可证', '数值': 'Apache 2.0' },
            { '规格': 'Ollama命令', '数值': 'ollama run qwen3.5:2b' },
          ],
          columns: ['规格', '数值'],
        },
        gemma4_e2b: {
          id: 'gemma-4-e2b',
          title: 'Gemma 4 E2B -- 边缘设备与多模态之选',
          content: [
            '**据Google模型卡，Google Gemma 4 E2B在MMLU Pro上得分60.0%，LiveCodeBench v6为44.0%，GPQA Diamond为43.4%。** 有效参数量为23亿（含逐层嵌入为51亿）。有效参数量并不意味着文件只有2 GB：Ollama列出的下载体积为4.6-7.5 GB，因此在达到相近水平的结果时，它比Qwen3.5 2B需要更多内存。',
            '它的上下文窗口为128K，支持图像输入，采用Apache 2.0许可证。CPU吞吐量因硬件和量化而异（Google报告在树莓派5上解码速度约为7.6 tok/sec；独立的x86报告则在8-48 tok/sec之间）。如果你想在边缘设备上使用Google的工具链，可以选它；否则Qwen3.5 2B更轻量。',
          ],
          rows: [
            { '规格': 'MMLU Pro', '数值': '60.0%' },
            { '规格': 'LiveCodeBench v6', '数值': '44.0%' },
            { '规格': 'GPQA Diamond', '数值': '43.4%' },
            { '规格': '下载体积（Ollama）', '数值': '4.6-7.5 GB' },
            { '规格': '上下文', '数值': '128K token' },
            { '规格': '许可证', '数值': 'Apache 2.0' },
            { '规格': 'Ollama命令', '数值': 'ollama pull gemma4:e2b' },
          ],
          columns: ['规格', '数值'],
        },
        qwen35_08b: {
          id: 'qwen3-5-0-8b',
          title: 'Qwen3.5 0.8B -- 值得运行的最小模型',
          content: 'Qwen3.5 0.8B是本次对比中最小的模型：在Ollama上下载体积为1.2-1.3 GB，上下文窗口为256K，采用Apache 2.0许可证。其厂商自报的MMLU-Pro为29.7（非思考模式）和42.3（思考模式），GPQA为11.9——足以完成分类、关键词提取和简短改写，但不适合多步推理或长篇回答。仅在内存确实是硬性限制时（可用内存不足3 GB）、在单板计算机上，或在流水线中作为快速预过滤器时使用它。',
          rows: [
            { '规格': 'MMLU-Pro', '数值': '29.7% 非思考 / 42.3% 思考' },
            { '规格': 'GPQA', '数值': '11.9%（思考模式）' },
            { '规格': '下载体积（Ollama）', '数值': '1.2-1.3 GB' },
            { '规格': '上下文', '数值': '256K token' },
            { '规格': 'Ollama命令', '数值': 'ollama run qwen3.5:0.8b' },
          ],
          columns: ['规格', '数值'],
        },
        comparisonTable: {
          id: 'comparison-table',
          title: '完整对比：最佳小型本地LLM（0.8B-4B级）',
          rows: [
            { '模型': 'Qwen3.5 4B', 'MMLU-Pro': '79.1', 'GPQA Diamond': '76.2', '下载体积（Ollama）': '3.3-4.0 GB', '上下文': '256K', '最适合': '综合最佳4B' },
            { '模型': 'Gemma 4 E4B', 'MMLU-Pro': '69.4', 'GPQA Diamond': '58.6', '下载体积（Ollama）': '6.6-9.5 GB', '上下文': '128K', '最适合': '多模态、Google生态' },
            { '模型': 'Phi-4 Mini 3.8B', 'MMLU-Pro': '52.8', 'GPQA Diamond': '25.2', '下载体积（Ollama）': '2.5 GB', '上下文': '128K', '最适合': '最轻量的4B级，MIT' },
            { '模型': 'Qwen3.5 2B', 'MMLU-Pro': '55.3 / 66.5', 'GPQA Diamond': '51.6', '下载体积（Ollama）': '2.7-3.1 GB', '上下文': '256K', '最适合': '4 GB机器' },
            { '模型': 'Gemma 4 E2B', 'MMLU-Pro': '60.0', 'GPQA Diamond': '43.4', '下载体积（Ollama）': '4.6-7.5 GB', '上下文': '128K', '最适合': '边缘设备' },
            { '模型': 'Qwen3.5 0.8B', 'MMLU-Pro': '29.7 / 42.3', 'GPQA Diamond': '11.9', '下载体积（Ollama）': '1.2-1.3 GB', '上下文': '256K', '最适合': '最小可用' },
          ],
          columns: ['模型', 'MMLU-Pro', 'GPQA Diamond', '下载体积（Ollama）', '上下文', '最适合'],
          note: '分数均为厂商在各自模型卡或Ollama页面上自报的数据，且评测设置各不相同；“a / b”表示非思考模式 / 思考模式。请仅作方向性参考。下载体积为Ollama列出的范围，对带视觉编码器的模型已包含该部分。',
        },
        regionalContext: {
          id: 'regional-context',
          title: '各地区的小型本地LLM',
          content: [
            '**欧盟 / GDPR：** 对于在受限硬件上运行AI的欧盟专业人士——外勤工作、物理隔离环境、较旧的企业笔记本——只要运行环境和应用已关闭遥测与同步，小型本地模型就可以完全在设备上完成推理，无需调用云端API。在普通企业笔记本上运行Qwen3.5 4B或Phi-4 Mini，可使所有处理的文本都留在设备上，这有助于实现GDPR第5条的数据最小化目标；但具体部署是否合规，仍取决于你的整体设置。许可证都很宽松：Phi-4 Mini为MIT，Gemma 4和Qwen3.5为Apache 2.0。这个规模上源自欧盟的选项有限；如果要求欧盟来源，请查看Mistral当前的产品线。',
            '**日本（METI）：** 对于小型模型层级的日语任务，Qwen3.5和Gemma 4 E4B在各自模型卡上的MMMLU得分都在76左右。在受限的机器上，可以尝试用`ollama run qwen3.5:2b`或`ollama run qwen3.5:4b`做日语摘要或翻译。小型模型的速度优势对在标配办公硬件上使用的企业很有意义，不过实际速度取决于你的CPU和量化方式。',
            '**中国：** Qwen3.5（阿里巴巴，Apache 2.0）是部署中文小型模型的自然之选。对于适用中国《数据安全法》（数据安全法）的物联网和边缘部署，`ollama run qwen3.5:2b`可在约4 GB内存的Linux设备上运行，在设备本地处理文本，无需调用任何外部API；如涉及个人信息，还需结合《个人信息保护法》（PIPL）等要求，请自行单独确认你的合规义务。',
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: '运行小型本地LLM时有哪些常见错误？',
          items: [
            '**简单任务也开着思考模式：** Qwen3.5模型默认会思考，在回答前消耗大量额外token。在CPU上做聊天和信息提取时，请将其关闭（Ollama中使用`--think=false`），仅在数学和逻辑问题上保留。',
            '**使用Q8_0量化而不是Q4_K_M：** Q8_0所需内存几乎是Q4_K_M的两倍，而在小规模模型上带来的质量提升微乎其微。在4 GB机器上，Q8_0可能触发交换内存，使推理慢上数倍。小型模型请默认使用Q4_K_M。',
            '**运行基础模型而不是指令版本：** 基础模型是微调之前的检查点，只会预测下一个token，不会遵循指令。问它“2+2等于几？”，它可能把这句话当成一道测验题接着往下写，而不是回答“4”。请使用本页给出的默认标签，它们都是经过指令微调的版本。',
            '**仅凭“E2B/E4B”的名字判断Gemma 4：** 有效参数的标注低估了实际下载体积。Gemma 4 E4B在Ollama上为6.6-9.5 GB；在8 GB机器上拉取之前，请先确认列出的体积。',
            '**对小模型期待7B以上的质量：** 小型模型适合处理简短、定义明确的任务。长推理链、长篇写作和复杂的代码生成明显弱于7-9B模型。如果输出质量不够，请升级到Qwen3.5 9B（Ollama下载6.6-7.6 GB）。',
          ],
        },
        quantizationGuide: {
          id: 'quantization-guide',
          title: '理解量化：内存与质量的权衡',
          content: '按每个权重约4.9比特（Q4_K_M）计算，3B模型的权重约需1.8 GB；Q8_0（约8.5比特）约需3.2 GB，Q3_K_M（约3.9比特）约需1.5 GB。这些是按公式估算的数值，并非实测；上下文缓存和运行时还需另外占用内存。推荐默认使用Q4_K_M。',
        },
        relatedReading: {
          id: 'related-reading',
          title: '相关阅读',
          items: [
            '[面向本地LLM的边缘AI芯片 2026](/zh/power-local-llm/edge-ai-hardware-for-local-llms) -- 真正能装进量产产品的方案：功耗预算、热设计、每token焦耳数，而非桌面端的tokens/秒。',
            '[最佳入门本地LLM模型](/zh/local-llms/best-beginner-local-llm-models) -- 有8 GB内存、需要质量高于4B时的7B模型推荐',
            '[运行你的第一个本地LLM](/zh/local-llms/run-first-local-llm) -- 用Ollama在10分钟内拉取并运行本页任一模型的分步指南',
            '[笔记本上的本地LLM](/zh/local-llms/local-llm-on-laptop) -- 在受限硬件上持续推理时的散热与电池管理',
            '[LLM量化详解](/zh/local-llms/llm-quantization-explained) -- 为什么Q4_K_M是默认选项，以及何时在内存极度受限时考虑Q3_K_M',
            '[最佳编程本地LLM](/zh/local-llms/best-local-llms-for-coding) -- 4B模型不足以应对复杂任务时，7B及以上规模的编程专用模型',
            '[本地LLM部署故障排查](/zh/local-llms/troubleshooting-local-llm-setup) -- 解决低内存机器上常见的OOM错误、推理缓慢和模型加载失败',
            '[适合消费级硬件的最佳7B模型](/zh/local-llms/best-7b-models-consumer-hardware) -- 适合消费级硬件的最佳7B模型',
          ],
        },
        faqSection: {
          id: 'faq',
          title: '关于小型本地LLM模型的常见问题',
          faqs: [
            {
              q: '最适合在本地运行的小型LLM是哪个？',
              a: '对大多数拥有8 GB及以上内存的人来说，2026年最佳小型本地LLM是Qwen3.5 4B（Apache 2.0，`ollama run qwen3.5:4b`）：据Qwen自己的模型卡，它的MMLU-Pro为79.1、GPQA Diamond为76.2，领先于Gemma 4 E4B（69.4 / 58.6）和Phi-4 Mini（52.8 / 25.2）。如果只有4 GB内存，请降级到Qwen3.5 2B。这些都是厂商自报的数据，评测设置各不相同，因此差距只能当作方向性参考，而非精确数值。',
            },
            {
              q: '最好的4B模型是哪个？',
              a: '在厂商自报的推理基准上，Qwen3.5 4B是本次对比中最强的4B级模型，同时拥有256K上下文窗口，在Ollama上的下载体积约为3.3-4.0 GB。Gemma 4 E4B（有效参数45亿，含嵌入约80亿）是最接近的对手，如果你想用Google的生态，它是更好的选择，但其Ollama下载体积为6.6-9.5 GB。Phi-4 Mini 3.8B最轻量，仅2.5 GB且采用MIT许可证，但在推理基准上落后于前两者。',
            },
            {
              q: '能在本地运行的最小LLM是什么？',
              a: '在值得运行的模型中，Qwen3.5 0.8B是本次对比里最小的——在Ollama上下载体积为1.2-1.3 GB，拥有256K上下文窗口。它适合分类、关键词提取和简短改写，但其厂商自报的MMLU-Pro仅为29.7（非思考模式），说明遇到任何多步任务都会失败。更小的模型也存在，但在大约10亿参数以下，文本在几句话之后就无法保持连贯，因此更适合用作自动补全，而不是助手。',
            },
            {
              q: '能产出有用结果的最小本地LLM是什么？',
              a: '大约20亿参数是输出在摘要、简单问答和改写上变得可靠的门槛。Qwen3.5 2B（下载2.7-3.1 GB）是本文所列模型中我们愿意用于实际工作的最小模型；Qwen3.5 0.8B是硬件意义上的下限，而不是质量意义上的。如果你能腾出4 GB或更多内存，4B模型只需多占一点内存，连贯性就会大幅提升。',
            },
            {
              q: '小型模型能在手机上运行吗？',
              a: '可以。Qwen将Qwen3.5的0.8B和2B模型描述为面向边缘设备打造，Google也将Gemma 4 E2B和E4B定位于手机和笔记本。Ollama和LM Studio无法在iOS或Android上运行，所以手机端需要单独的应用或框架，而且实际速度在很大程度上取决于手机芯片和运行时。下载之前请先查看该应用自己的模型列表。',
            },
            {
              q: '小型模型适合做摘要吗？',
              a: '适合——摘要是它们最擅长的用途之一。本文所列的六个模型上下文窗口都在128K token或以上，所以文档长度很少成为限制；真正的限制在于模型在长输入中遵循指令的能力。Qwen3.5 4B和Gemma 4 E4B最可靠；使用0.8B模型时，请保持输入简短、输出简单。',
            },
            {
              q: '在同样的硬件上，2B模型比7B模型快多少？',
              a: '按计算，Q4_K_M的2B模型权重约1.2 GB，7B约4.3 GB；当内存带宽是瓶颈时，速度最多可快约3.5倍（估算值，非实测）。在CPU上明显更快，不过具体倍数在很大程度上取决于硬件和量化——Google自己公布的Gemma 4 E2B数据显示在树莓派5上解码速度约为7.6 tok/sec，而独立的x86 CPU报告则根据量化等级在8-48 tok/sec之间。在GPU上，速度优势会缩小，因为GPU吞吐量受模型大小的限制较小。请针对你的具体硬件查看最新的基准测试，而不要假定一个固定倍数。',
            },
            {
              q: '小型模型支持函数调用吗？',
              a: '部分支持。Qwen3.5的模型卡称该系列擅长工具调用，Gemma 4 E4B在Google的模型卡上报告Tau2智能体得分为42.2%（E2B：24.5%），因此在两者之间，工具调用场景选E4B更稳妥。在构建依赖结构化输出的流水线之前，请先查看各模型的文档，因为支持情况会因版本和运行时而异。',
            },
            {
              q: '哪个小型模型最适合处理非英语语言？',
              a: '在多语言MMMLU基准上，Qwen3.5 4B和Gemma 4 E4B实际上不相上下（模型卡上分别为76.1和76.6），两者都明显高于2B级模型。对于在4 GB机器上处理中文、日语、韩语或阿拉伯语，Qwen3.5 2B是务实的选择。更广泛的语言对比请参阅[Qwen、Llama与Mistral多语言对比](/zh/local-llms/qwen-vs-llama-vs-mistral)。',
            },
            {
              q: '小型模型应该开启思考模式吗？',
              a: '简单任务通常不需要。Qwen3.5模型默认会思考，会在回答前消耗大量额外token，在CPU上显得很慢。对于聊天、改写和信息提取，请关闭思考（在Ollama中：`ollama run qwen3.5:4b --think=false`）；仅在数学、逻辑或多步问题上开启，因为这类场景下准确性比速度更重要。',
            },
            {
              q: 'Llama 3.2还值得使用吗？',
              a: '本页不再将其列入排名。Llama 3.2 1B和3B（2024年）比本页每个模型都更早，而上面更新的2B-4B模型在相近体积下能力更强。如果你依赖的工具或微调模型是基于Llama 3.2构建的，它仍然有用。',
            },
            {
              q: '4B模型需要多少内存？',
              a: '4位量化的4B模型大约需要4-5 GB可用内存——Ollama列出Qwen3.5 4B为3.3-4.0 GB，Phi-4 Mini为2.5 GB——此外还要为上下文窗口和操作系统留出空间。8 GB的机器比较宽裕；4 GB则不够。Gemma 4 E4B是例外：其列出的下载体积为6.6-9.5 GB，所以需要12-16 GB的机器才能舒适使用。',
            },
            {
              q: '我能同时运行两个小型模型吗？',
              a: '可以，只要总内存允许。两个Q4_K_M的2B级模型合计大约占用6 GB——在系统精简的8 GB机器上是可行的。Ollama可以根据你的设置和可用内存同时保持多个模型加载，你也可以在不同端口上运行两个Ollama实例（OLLAMA_HOST=:11434和OLLAMA_HOST=:11435）。这对A/B测试输出很有用。',
            },
            {
              q: '小型模型适用于RAG（检索增强生成）吗？',
              a: '简单的RAG可以。Qwen3.5 4B和Phi-4 Mini能够可靠地回答基于检索到的文档片段的问题。对于需要多跳推理的大型知识库RAG，7B以上的模型表现更稳定。GPT4All的LocalDocs功能会运行一个小型模型来做文档问答，对个人文档集合效果不错。',
            },
            {
              q: '哪个小型LLM最适合编程？',
              a: '对于6 GB内存，本页在英语推理和编程辅助方面的选择是Phi-4 Mini 3.8B（`ollama run phi4-mini`）。4B左右的模型能胜任基础编程和代码片段讲解；大规模或细致的代码生成明显弱于7-9B模型。更大的任务请看[最适合编程的本地LLM](/zh/local-llms/best-local-llms-for-coding)。',
            },
            {
              q: '现在有适合8GB机器的Qwen4小模型吗？',
              a: '截至本次更新还没有。官方[Qwen4仓库](https://github.com/QwenLM/Qwen4)列出的唯一开放Qwen4模型是Qwen4-35B-A3B（2026年12月4日添加），对8GB机器来说太大。在Qwen发布更小的Qwen4权重之前，本页的推荐仍是实用选择。PromptQuorum尚未测试Qwen4。',
            },
            {
              q: 'Qwen4-35B-A3B只激活3B参数，它算小模型吗？',
              a: '不算。混合专家模型每个token只用约3B激活参数计算，但全部35B参数仍须放在内存中。按算术，350亿个权重按每个约4.9位计算约为21 GB（不含上下文缓存），因此它面向24 GB级别的机器，而不是8 GB机器。公式见[LLM量化详解](/zh/local-llms/llm-quantization-explained)。',
            },
            {
              q: '下载前如何估算小模型能否装进我的内存？',
              a: '把参数量乘以每权重位数再除以8。每权重约4.9位（Q4_K_M）的4B模型仅权重就需约2.4 GB。再加上上下文缓存和运行开销；Ollama库中的实际下载体积会更大，因为有些文件还包含嵌入或视觉部分。详情见[LLM量化详解](/zh/local-llms/llm-quantization-explained)。',
            },
          ],
        },
        sources: {
          id: 'sources',
          title: '来源',
          items: [
            'Qwen3.5-4B、-2B和-0.8B模型卡 -- huggingface.co/Qwen/Qwen3.5-4B（基准、许可证、上下文长度）',
            'Ollama库：qwen3.5 -- ollama.com/library/qwen3.5（标签、下载体积、上下文）',
            'Google Gemma 4模型卡 -- huggingface.co/google/gemma-4-E4B-it（E2B和E4B基准、许可证）',
            'Ollama库：gemma4 -- ollama.com/library/gemma4（标签、下载体积、基准表）',
            'Microsoft Phi-4-mini-instruct模型卡 -- huggingface.co/microsoft/Phi-4-mini-instruct（MMLU、MMLU-Pro、GPQA、许可证）',
            'Ollama库：phi4-mini -- ollama.com/library/phi4-mini（下载体积、上下文）',
            'Qwen4官方仓库 -- github.com/QwenLM/Qwen4（开放模型列表与发布消息）',
          ],
        },
      },
    },
    ko: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      theme: 'Best Models',
      title: '2026년 최고의 소형 로컬 LLM: 상위 4B 모델과 로컬에서 실행 가능한 최소 모델',
      last_full_refresh: '2026-12-12',
      dateModified: '2026-12-12',
      next_refresh_due: '2027-06-12',
      current_models_mentioned: [
        'Qwen3.5 4B',
        'Gemma 4 E4B',
        'Phi-4 Mini 3.8B',
        'Qwen3.5 2B',
        'Gemma 4 E2B',
        'Qwen3.5 0.8B',
      ],
      seoTitle: '2026 최고의 소형 LLM: 4B 모델·최소 모델',
      intro: '2026년 최고의 소형 로컬 LLM은 RAM 8 GB 이상 기기에서는 Qwen3.5 4B이며, 그 뒤를 Gemma 4 E4B(멀티모달, Google)와 Microsoft Phi-4 Mini 3.8B(2.5 GB로 가장 가벼움)가 잇습니다. RAM 4 GB 기기에는 Qwen3.5 2B가 가장 적합하고, Qwen3.5 0.8B(약 1.2 GB)는 로컬에서 실행할 가치가 있는 가장 작은 모델입니다. 점수는 벤더가 직접 보고한 값이고 평가 방식이 서로 다르므로 비교는 대략적인 방향성으로 해석하십시오. 이 페이지는 이전의 Qwen2.5 3B와 Llama 3.2 추천을 대체하며, 해당 모델들은 더 새로운 2B-4B 모델에 추월당했습니다.',
      metaDescription: '2026 최고의 소형 로컬 LLM: Qwen3.5 4B, Gemma 4 E4B, Phi-4 Mini 순위와 RAM 4-8 GB용 최소 모델(0.8B-2B).',
      heroImage: '/images/small-local-llm-models-performance-tier-hero-ko.webp',
      publishDate: '2026-04-04',
      leadAnswerBlock: '**2026년 최고의 소형 로컬 LLM은 RAM 8 GB 기기에서는 Qwen3.5 4B이며, Qwen3.5 2B는 4 GB 기기에 맞고, Qwen3.5 0.8B는 실행할 가치가 있는 가장 작은 모델입니다.**',
      audience: '일반 소비자 하드웨어에서 처음으로 로컬 LLM을 실행하는 초보자',
      readTime: '8분 읽기',
      educationalLevel: 'Beginner',
      primaryTerm: '소형 로컬 LLM',
      toc: [
        {
          label: '핵심 요약',
          anchor: '#key-takeaways',
        },
        {
          label: '"소형" 로컬 LLM이란?',
          anchor: '#what-is-small-llm',
        },
        {
          label: '어떤 모델을 사용해야 합니까?',
          anchor: '#model-selection-guide',
        },
        {
          label: '#1 Qwen3.5 4B -- 전체 최고의 소형 LLM',
          anchor: '#qwen3-5-4b',
        },
        {
          label: '#2 Gemma 4 E4B -- 최고의 멀티모달 4B',
          anchor: '#gemma-4-e4b',
        },
        {
          label: '#3 Phi-4 Mini 3.8B -- 가장 가벼운 4B급',
          anchor: '#phi-4-mini',
        },
        {
          label: '#4 Qwen3.5 2B -- 4 GB 기기에 최적',
          anchor: '#qwen3-5-2b',
        },
        {
          label: '#5 Gemma 4 E2B -- 엣지용 선택지',
          anchor: '#gemma-4-e2b',
        },
        {
          label: '#6 Qwen3.5 0.8B -- 사용 가능한 최소 모델',
          anchor: '#qwen3-5-0-8b',
        },
        {
          label: '전체 비교 표',
          anchor: '#comparison-table',
        },
        {
          label: '양자화 가이드',
          anchor: '#quantization-guide',
        },
        {
          label: '지역별 현황',
          anchor: '#regional-context',
        },
        {
          label: '흔한 실수',
          anchor: '#common-mistakes',
        },
        {
          label: '관련 읽을거리',
          anchor: '#related-reading',
        },
        {
          label: 'FAQ',
          anchor: '#faq',
        },
        {
          label: '출처',
          anchor: '#sources',
        },
      ],
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: '2026년 최고의 소형 로컬 LLM: 상위 4B 모델과 로컬에서 실행 가능한 최소 모델',
        description: '2026년 최고의 소형 로컬 LLM은 RAM 8 GB 기기에서는 Qwen3.5 4B이며, Qwen3.5 2B는 4 GB 기기에 맞고, Qwen3.5 0.8B는 실행할 가치가 있는 가장 작은 모델입니다.',
        datePublished: '2026-04-04',
        dateModified: '2026-12-12',
        url: 'https://www.promptquorum.com/local-llms/small-local-llm-models',
        author: {
          '@type': 'Person',
          name: 'Hans Kuepper',
          sameAs: 'https://www.linkedin.com/in/hanskuepper/',
        },
        publisher: {
          '@type': 'Organization',
          name: 'PromptQuorum',
          url: 'https://www.promptquorum.com',
        },
        proficiencyLevel: 'Beginner',
        about: [
          {
            '@type': 'Thing',
            name: '소형 로컬 LLM',
          },
          {
            '@type': 'Thing',
            name: 'Qwen3.5 4B',
          },
          {
            '@type': 'Thing',
            name: 'Gemma 4 E4B',
          },
          {
            '@type': 'Thing',
            name: 'Phi-4 Mini',
          },
          {
            '@type': 'Thing',
            name: '저용량 RAM 추론',
          },
        ],
      },
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: '2026년 최고의 소형 로컬 LLM 모델',
        numberOfItems: 6,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Qwen3.5 4B',
            description: 'MMLU-Pro 79.1, GPQA Diamond 76.2(벤더 보고). Ollama 3.3-4.0 GB. 컨텍스트 256K. Apache 2.0. 전체 최고의 소형 LLM. ollama run qwen3.5:4b',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Gemma 4 E4B',
            description: 'MMLU Pro 69.4%, LiveCodeBench v6 52.0%, GPQA Diamond 58.6%. Ollama 6.6-9.5 GB. 컨텍스트 128K. Apache 2.0. ollama pull gemma4:e4b',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Phi-4 Mini 3.8B',
            description: 'MMLU 67.3%, MMLU-Pro 52.8%. Ollama 2.5 GB. 컨텍스트 128K. MIT. 가장 가벼운 4B급 모델. ollama run phi4-mini',
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: 'Qwen3.5 2B',
            description: 'MMLU-Pro 55.3(비사고) / 66.5(사고). Ollama 2.7-3.1 GB. 컨텍스트 256K. 4 GB 기기에 최적. ollama run qwen3.5:2b',
          },
          {
            '@type': 'ListItem',
            position: 5,
            name: 'Gemma 4 E2B',
            description: 'MMLU Pro 60.0%, LiveCodeBench v6 44.0%, GPQA Diamond 43.4%. Ollama 4.6-7.5 GB. 컨텍스트 128K. ollama pull gemma4:e2b',
          },
          {
            '@type': 'ListItem',
            position: 6,
            name: 'Qwen3.5 0.8B',
            description: 'MMLU-Pro 29.7(비사고). Ollama 1.2-1.3 GB. 컨텍스트 256K. 실행할 가치가 있는 가장 작은 모델. ollama run qwen3.5:0.8b',
          },
        ],
      },
      faqSchema: {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: '로컬에서 실행하기 가장 좋은 소형 LLM은 무엇입니까?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'RAM 8 GB 이상인 대부분의 사용자에게 2026년 최고의 소형 로컬 LLM은 Qwen3.5 4B(Apache 2.0, `ollama run qwen3.5:4b`)입니다. Qwen 자체 모델 카드에는 MMLU-Pro 79.1, GPQA Diamond 76.2로 보고되어 있으며, 이는 Gemma 4 E4B(69.4 / 58.6)와 Phi-4 Mini(52.8 / 25.2)보다 높은 수치입니다. RAM 4 GB 기기에서는 Qwen3.5 2B로 낮추십시오. 이 수치는 벤더가 직접 보고한 값이며 평가 방식이 서로 다르므로, 격차는 정확한 값이 아니라 대략적인 방향성으로 해석하십시오.',
            },
          },
          {
            '@type': 'Question',
            name: '가장 좋은 4B 모델은 무엇입니까?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Qwen3.5 4B는 벤더가 보고한 추론 벤치마크 기준으로 이 비교에서 가장 강력한 4B급 모델이며, 256K 컨텍스트 윈도우와 Ollama 기준 약 3.3-4.0 GB의 다운로드 크기를 갖추고 있습니다. Gemma 4 E4B(유효 파라미터 4.5B, 임베딩 포함 시 약 8B)는 가장 가까운 경쟁 모델이며 Google 생태계를 원한다면 더 나은 선택이지만, Ollama 다운로드 크기는 6.6-9.5 GB입니다. Phi-4 Mini 3.8B는 2.5 GB로 가장 가볍고 MIT 라이선스이지만, 추론 벤치마크에서는 두 모델에 뒤처집니다.',
            },
          },
          {
            '@type': 'Question',
            name: '로컬에서 실행할 수 있는 가장 작은 LLM은 무엇입니까?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '실행할 가치가 있는 모델 중에서는 Qwen3.5 0.8B가 이 비교에서 가장 작습니다. Ollama 다운로드 크기는 1.2-1.3 GB이며 256K 컨텍스트 윈도우를 지원합니다. 분류, 키워드 추출, 짧은 문장 다듬기에는 충분하지만, 벤더가 보고한 MMLU-Pro 29.7(비사고 모드)이 보여 주듯 여러 단계가 필요한 작업에는 실패합니다. 더 작은 모델도 있으나 대략 1B 파라미터 미만에서는 몇 문장만 지나도 글의 일관성이 무너지므로, 어시스턴트보다는 자동 완성 용도에 더 적합합니다.',
            },
          },
          {
            '@type': 'Question',
            name: '유용한 출력을 내는 가장 작은 로컬 LLM은 무엇입니까?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '요약, 간단한 Q&A, 문장 다듬기에서 출력이 안정적으로 쓸 만해지는 지점은 대략 2B 파라미터입니다. Qwen3.5 2B(다운로드 2.7-3.1 GB)는 이 목록에서 실제 업무에 사용할 만하다고 판단하는 가장 작은 모델이며, Qwen3.5 0.8B는 품질이 아니라 하드웨어 측면의 최저선입니다. 4 GB 이상의 여유가 있다면 4B 모델은 추가 메모리가 많지 않으면서도 일관성이 크게 향상됩니다.',
            },
          },
          {
            '@type': 'Question',
            name: '소형 모델을 스마트폰에서 실행할 수 있습니까?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '예. Qwen은 Qwen3.5의 0.8B와 2B 모델을 엣지 디바이스용으로 설계했다고 설명하며, Google은 Gemma 4 E2B와 E4B를 스마트폰과 노트북용으로 내세우고 있습니다. 다만 Ollama와 LM Studio는 iOS나 Android에서 실행되지 않으므로 모바일에서는 별도의 앱이나 프레임워크가 필요하며, 실제 속도는 스마트폰 칩과 런타임에 따라 크게 달라집니다. 다운로드하기 전에 해당 앱의 모델 목록을 먼저 확인하십시오.',
            },
          },
          {
            '@type': 'Question',
            name: '소형 모델은 요약에 적합합니까?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '예. 요약은 소형 모델이 가장 잘하는 용도 중 하나입니다. 여기 소개한 6개 모델은 모두 128K 토큰 이상의 컨텍스트 윈도우를 갖추고 있어 문서 길이는 좀처럼 한계가 되지 않으며, 한계가 되는 것은 긴 입력 전반에서 모델이 지시를 얼마나 잘 따르는가입니다. Qwen3.5 4B와 Gemma 4 E4B가 가장 믿을 만하며, 0.8B 모델에서는 입력을 짧게, 출력을 단순하게 유지하십시오.',
            },
          },
          {
            '@type': 'Question',
            name: '동일한 하드웨어에서 2B 모델은 7B 모델보다 얼마나 빠릅니까?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '계산상 Q4_K_M 2B 모델의 가중치는 약 1.2 GB, 7B는 약 4.3 GB입니다. 메모리 대역폭이 병목이면 최대 약 3.5배까지 빨라질 수 있습니다(추정치이며 측정값이 아닙니다). CPU에서는 눈에 띄게 빠르지만, 그 배율은 하드웨어와 양자화에 따라 크게 달라집니다. Google이 직접 밝힌 수치로 Gemma 4 E2B는 Raspberry Pi 5에서 디코딩 약 7.6 tok/sec이며, 독립적인 x86 CPU 측정 결과는 양자화 수준에 따라 8-48 tok/sec 범위입니다. GPU에서는 처리량이 모델 크기의 제약을 덜 받기 때문에 속도 이점이 줄어듭니다. 고정된 배율을 가정하지 말고 사용 중인 하드웨어에 맞는 최신 벤치마크를 확인하십시오.',
            },
          },
          {
            '@type': 'Question',
            name: '소형 모델은 함수 호출(function calling)을 지원합니까?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '일부는 지원합니다. Qwen3.5의 Qwen 모델 카드는 이 계열이 도구 호출에 뛰어나다고 밝히고 있으며, Gemma 4 E4B는 Google 카드에서 Tau2 에이전트 점수 42.2%(E2B: 24.5%)를 보고하므로 두 모델 중 도구 사용에는 E4B가 더 안전한 선택입니다. 지원 여부는 버전과 런타임에 따라 다르므로, 구조화된 출력에 의존하는 파이프라인을 구축하기 전에 각 모델의 문서를 확인하십시오.',
            },
          },
          {
            '@type': 'Question',
            name: '영어 이외의 언어에는 어떤 소형 모델이 가장 좋습니까?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Qwen3.5 4B와 Gemma 4 E4B는 다국어 MMMLU 벤치마크에서 사실상 비슷하며(모델 카드 기준 76.1 대 76.6), 두 모델 모두 2B급 모델보다 한 단계 위입니다. RAM 4 GB 기기에서 중국어, 일본어, 한국어, 아랍어를 다룬다면 Qwen3.5 2B가 현실적인 선택입니다. 더 폭넓은 언어 비교는 [Qwen vs Llama vs Mistral 다국어 비교](/local-llms/qwen-vs-llama-vs-mistral)를 참고하십시오.',
            },
          },
          {
            '@type': 'Question',
            name: '소형 모델에서 사고(thinking) 모드를 사용해야 합니까?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '간단한 작업에서는 대체로 사용하지 않는 편이 좋습니다. Qwen3.5 모델은 기본적으로 사고 모드로 동작하여 답변 전에 많은 추가 토큰을 소모하므로 CPU에서는 느리게 느껴집니다. 대화, 문장 다듬기, 정보 추출에는 사고를 끄고(Ollama에서: `ollama run qwen3.5:4b --think=false`), 속도보다 정확도가 중요한 수학, 논리, 다단계 문제에서만 켜십시오.',
            },
          },
          {
            '@type': 'Question',
            name: 'Llama 3.2는 아직도 사용할 가치가 있습니까?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '이 페이지에서는 더 이상 순위에 포함하지 않습니다. Llama 3.2 1B와 3B(2024년)는 이 페이지의 모든 모델보다 오래되었으며, 위의 최신 2B-4B 모델이 비슷한 크기에서 더 뛰어납니다. 다만 사용 중인 도구나 파인튜닝 모델이 Llama 3.2를 기반으로 만들어졌다면 여전히 유용합니다.',
            },
          },
          {
            '@type': 'Question',
            name: '4B 모델에는 RAM이 얼마나 필요합니까?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '4비트 양자화의 4B 모델에는 여유 RAM 약 4-5 GB를 계획하십시오. Ollama는 Qwen3.5 4B를 3.3-4.0 GB, Phi-4 Mini를 2.5 GB로 표기하며, 여기에 컨텍스트 윈도우와 운영체제가 쓸 공간이 더 필요합니다. RAM 8 GB 기기라면 여유가 있고 4 GB는 부족합니다. Gemma 4 E4B는 예외로, 표기된 다운로드 크기가 6.6-9.5 GB이므로 편하게 쓰려면 12-16 GB 기기가 필요합니다.',
            },
          },
          {
            '@type': 'Question',
            name: '소형 모델 두 개를 동시에 실행할 수 있습니까?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '전체 RAM이 허용한다면 가능합니다. Q4_K_M의 2B급 모델 두 개는 합쳐서 대략 6 GB를 사용하므로, 운영체제 부담이 적은 RAM 8 GB 기기에서 실행할 수 있습니다. Ollama는 설정과 사용 가능한 메모리에 따라 여러 모델을 동시에 로드해 둘 수 있으며, 서로 다른 포트(OLLAMA_HOST=:11434와 OLLAMA_HOST=:11435)로 Ollama 인스턴스를 두 개 실행할 수도 있습니다. 출력을 A/B 테스트할 때 유용합니다.',
            },
          },
          {
            '@type': 'Question',
            name: '소형 모델은 RAG(검색 증강 생성)에 사용할 수 있습니까?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '간단한 RAG라면 가능합니다. Qwen3.5 4B와 Phi-4 Mini는 검색된 문서 조각을 바탕으로 한 질문에 안정적으로 답할 수 있습니다. 다단계 추론이 필요한 대규모 지식 베이스에 대한 RAG에는 7B 이상의 모델이 더 일관되게 동작합니다. GPT4All의 LocalDocs 기능은 소형 모델로 문서 Q&A를 수행하며 개인 문서 모음에 잘 맞습니다.',
            },
          },
          {
            '@type': 'Question',
            name: '코딩에 가장 좋은 소형 LLM은 무엇입니까?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'RAM이 6 GB라면 영어 추론과 코딩 지원용으로 이 페이지가 고른 모델은 Phi-4 Mini 3.8B(`ollama run phi4-mini`)입니다. 4B 안팎의 모델은 기본 코딩과 코드 설명은 처리하지만, 대규모이거나 세밀한 코드 생성은 7-9B 모델보다 눈에 띄게 약합니다. 더 큰 작업은 [코딩용 최고의 로컬 LLM](/ko/local-llms/best-local-llms-for-coding)을 참고하십시오.',
            },
          },
          {
            '@type': 'Question',
            name: '8GB 기기용 Qwen4 소형 모델이 벌써 나왔습니까?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '이번 업데이트 시점에는 없습니다. 공식 [Qwen4 저장소](https://github.com/QwenLM/Qwen4)에 나와 있는 공개 Qwen4 모델은 Qwen4-35B-A3B(2026년 12월 4일 추가) 하나뿐이며, 8GB 기기에는 너무 큽니다. Qwen이 더 작은 Qwen4 가중치를 공개하기 전까지는 이 페이지의 추천이 실용적인 선택입니다. PromptQuorum은 Qwen4를 테스트하지 않았습니다.',
            },
          },
          {
            '@type': 'Question',
            name: '활성 파라미터가 3B뿐이면 Qwen4-35B-A3B도 소형 모델입니까?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '아닙니다. 전문가 혼합 모델은 토큰마다 약 3B의 활성 파라미터로 계산하지만 35B 파라미터 전체를 메모리에 올려야 합니다. 계산상 가중치당 약 4.9비트로 350억 개는 컨텍스트 캐시를 빼고도 약 21GB이므로 8GB가 아니라 24GB급 기기를 대상으로 합니다. 계산식은 [LLM 양자화 설명](/ko/local-llms/llm-quantization-explained)에 있습니다.',
            },
          },
          {
            '@type': 'Question',
            name: '다운로드 전에 소형 모델이 내 RAM에 들어가는지 어떻게 추정합니까?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '파라미터 수에 가중치당 비트 수를 곱한 뒤 8로 나눕니다. 가중치당 약 4.9비트(Q4_K_M)인 4B 모델은 가중치만으로 약 2.4GB가 필요합니다. 여기에 컨텍스트 캐시와 실행 오버헤드가 더해지며, 일부 파일에는 임베딩이나 비전 부분도 포함되므로 Ollama 라이브러리의 실제 다운로드 크기는 더 큽니다. 자세한 내용은 [LLM 양자화 설명](/ko/local-llms/llm-quantization-explained)을 참고하십시오.',
            },
          },
        ],
      },
      sections: {
        tldr: {
          id: 'key-takeaways',
          isTldr: true,
          snippetBlocks: [
            {
              type: 'one-sentence',
              text: '2026년 최고의 소형 로컬 LLM은 RAM 8 GB 기기에서는 Qwen3.5 4B, Google의 멀티모달 4B급 모델을 원한다면 Gemma 4 E4B, 가장 가벼운 용량(2.5 GB)을 원한다면 Phi-4 Mini 3.8B이며, RAM이 결정적 제약일 때는 Qwen3.5 2B 또는 0.8B입니다.',
            },
            {
              type: 'plain-terms',
              text: '컴퓨터의 RAM이 4-8 GB라도 작은 모델을 고르면 성능 좋은 AI 모델을 로컬에서 실행할 수 있습니다. 40억 파라미터 안팎의 모델은 이제 요약, Q&A, 문장 다듬기, 기본적인 코딩을 잘 처리합니다. 20억 미만 모델은 실용적으로 실행할 수 있는 가장 작은 모델이지만, 간단하고 짧은 작업만 소화할 수 있습니다.',
            },
          ],
          items: [
            '**전체 최고의 소형 LLM(4B급):** Qwen3.5 4B -- MMLU-Pro 79.1, GPQA Diamond 76.2, 컨텍스트 256K, Ollama 3.3-4.0 GB, Apache 2.0.',
            '**최고의 4B 대안:** Gemma 4 E4B -- MMLU-Pro 69.4, 멀티모달, 컨텍스트 128K. 디스크와 RAM 사용량이 더 큼(Ollama 6.6-9.5 GB).',
            '**가장 가벼운 4B급 모델:** Phi-4 Mini 3.8B -- 2.5 GB, 컨텍스트 128K, MIT 라이선스, MMLU 67.3.',
            '**4 GB 기기에 최적:** Qwen3.5 2B -- 2.7-3.1 GB, 컨텍스트 256K, 4B 모델이 실행되지 않는 환경에서도 동작.',
            '**실행할 가치가 있는 가장 작은 모델:** Qwen3.5 0.8B -- 1.2-1.3 GB, 분류와 짧은 문장 다듬기 전용.',
          ],
        },
        whatIsSmall: {
          id: 'what-is-small-llm',
          title: '"소형" 로컬 LLM이란 무엇이며 언제 사용해야 합니까?',
          content: [
            '**소형 로컬 LLM은 일반적으로 약 40억 파라미터 이하의 모델입니다.** 4비트 양자화에서 이 모델들의 다운로드 크기는 대략 1-4 GB이며(Gemma 4의 유효 파라미터 설계는 예외이며 아래에서 설명합니다), 전체 메모리가 4-8 GB인 보급형 노트북에서도 충분히 실행할 수 있습니다.',
            '소형 모델은 요약, 간단한 Q&A, 코드 스니펫 설명, 짧은 번역, 문장 다듬기, 분류에 적합합니다. 길고 여러 단계로 이어지는 추론, 대규모 코드 생성, 일관성이 필요한 장문 작성에는 적합하지 않습니다.',
            '4B 모델과 7-9B 모델 사이의 품질 격차는 여전히 존재합니다. 기기의 RAM이 8 GB 이상이고 여유가 있다면 Qwen3.5 9B(Ollama 6.6-7.6 GB) 같은 7-9B 모델이 대체로 더 나은 선택입니다. 7B 추천 모델은 [입문자를 위한 최고의 로컬 LLM 모델](/local-llms/best-beginner-local-llm-models)을 참고하십시오.',
          ],
        },
        modelSelectionGuide: {
          id: 'model-selection-guide',
          title: '어떤 소형 모델을 사용해야 합니까? 빠른 선택 가이드',
          items: [
            '**RAM 8 GB 이상, 최고 품질을 원하는 경우:** Qwen3.5 4B(`ollama run qwen3.5:4b`).',
            '**이미지와 텍스트를 하나의 모델로 다루고 싶고 12 GB 이상인 경우:** Gemma 4 E4B(`ollama pull gemma4:e4b`).',
            '**RAM 6 GB, 영어 추론이나 코딩 지원이 필요한 경우:** Phi-4 Mini 3.8B(`ollama run phi4-mini`).',
            '**RAM 4 GB이거나 영어 이외의 텍스트를 다루는 경우:** Qwen3.5 2B(`ollama run qwen3.5:2b`).',
            '**여유 RAM이 3 GB 미만이거나 Raspberry Pi급 기기인 경우:** Qwen3.5 0.8B(`ollama run qwen3.5:0.8b`), 한계를 감안하고 사용하십시오.',
          ],
        },
        qwen35_4b: {
          id: 'qwen3-5-4b',
          title: 'Qwen3.5 4B -- 전체 최고의 소형 LLM(최고의 4B 모델)',
          content: [
            '**Qwen3.5 4B는 이 비교에서 가장 강력한 4B급 모델로, Qwen 자체 모델 카드 기준 MMLU-Pro 79.1, GPQA Diamond 76.2, LiveCodeBench v6 55.8을 기록했습니다.** 2026년 초 Qwen3.5 Small 시리즈의 일부로 Apache 2.0 라이선스로 공개되었으며, 텍스트와 이미지를 입력받고 도구 호출을 지원하며 기본 컨텍스트 윈도우는 262,144 토큰입니다.',
            '알아 둘 점이 두 가지 있습니다. 첫째, Qwen3.5 모델은 기본적으로 사고 모드로 동작하여 추론은 향상되지만 CPU에서는 느리므로, 간단한 작업에서는 사고를 끄십시오. 둘째, 모델 카드에는 대표 벤치마크가 어떤 모드로 측정되었는지 명시되어 있지 않고 Qwen의 평가 방식도 Google이나 Microsoft와 다르므로, 수치는 항목별 정확한 비교가 아니라 대략적인 방향성으로 비교하십시오.',
          ],
          rows: [
            {
              '항목': 'MMLU-Pro',
              '값': '79.1(벤더 보고)',
            },
            {
              '항목': 'GPQA Diamond',
              '값': '76.2(벤더 보고)',
            },
            {
              '항목': 'LiveCodeBench v6',
              '값': '55.8(벤더 보고)',
            },
            {
              '항목': '다운로드(Ollama)',
              '값': '3.3-4.0 GB',
            },
            {
              '항목': '컨텍스트',
              '값': '256K 토큰',
            },
            {
              '항목': '라이선스',
              '값': 'Apache 2.0',
            },
            {
              '항목': 'Ollama 명령어',
              '값': 'ollama run qwen3.5:4b',
            },
          ],
          columns: [
            '항목',
            '값',
          ],
        },
        gemma4_e4b: {
          id: 'gemma-4-e4b',
          title: 'Gemma 4 E4B -- 최고의 멀티모달 4B급 모델',
          content: [
            '**Google Gemma 4 E4B는 Google 모델 카드 기준 MMLU Pro 69.4%, LiveCodeBench v6 52.0%, GPQA Diamond 58.6%를 기록했습니다.** "E4B"는 유효 파라미터 4.5B를 의미하며, 레이어별 임베딩을 포함하면 모델은 약 8B 파라미터입니다. 이 때문에 "4B"라는 이름과 달리 Ollama 다운로드 크기가 6.6-9.5 GB입니다. 텍스트와 이미지를 입력받고, 128K 컨텍스트 윈도우를 갖추었으며, Apache 2.0 라이선스로 공개되어 있습니다.',
            'Google 생태계, 강력한 다국어 성능(MMMLU 76.6%), 또는 Tau2 에이전트 점수 42.2%를 원한다면 Qwen3.5 4B 대신 E4B를 선택하십시오. 디스크와 메모리를 대략 절반만 쓰면서 같은 수준의 품질을 원한다면 Qwen3.5 4B를 선택하십시오.',
          ],
          rows: [
            {
              '항목': 'MMLU Pro',
              '값': '69.4%',
            },
            {
              '항목': 'LiveCodeBench v6',
              '값': '52.0%',
            },
            {
              '항목': 'GPQA Diamond',
              '값': '58.6%',
            },
            {
              '항목': '다운로드(Ollama)',
              '값': '6.6-9.5 GB',
            },
            {
              '항목': '컨텍스트',
              '값': '128K 토큰',
            },
            {
              '항목': '라이선스',
              '값': 'Apache 2.0',
            },
            {
              '항목': 'Ollama 명령어',
              '값': 'ollama pull gemma4:e4b',
            },
          ],
          columns: [
            '항목',
            '값',
          ],
        },
        phi4mini: {
          id: 'phi-4-mini',
          title: 'Phi-4 Mini 3.8B -- 가장 가벼운 4B급 모델(2.5 GB)',
          content: [
            '**Microsoft Phi-4 Mini는 모델 카드 기준 MMLU 67.3%, MMLU-Pro 52.8%를 기록하며, 다운로드 크기는 2.5 GB로 여기 소개한 4B급 모델 중 가장 작은 용량입니다.** MIT 라이선스이고 128K 컨텍스트 윈도우를 갖추었으며, 추론에 초점을 맞춘 엄선된 합성 데이터로 학습되었습니다.',
            '추론 벤치마크에서는 Qwen3.5 4B와 Gemma 4 E4B에 뒤처지므로(GPQA 25.2 대 76.2 및 58.6), 메모리가 제약인 6 GB 기기이거나 관대한 MIT 라이선스를 원할 때 선택하십시오.',
          ],
          rows: [
            {
              '항목': 'MMLU (5-shot)',
              '값': '67.3%',
            },
            {
              '항목': 'MMLU-Pro',
              '값': '52.8%',
            },
            {
              '항목': 'GPQA Diamond',
              '값': '25.2%',
            },
            {
              '항목': '다운로드(Ollama)',
              '값': '2.5 GB',
            },
            {
              '항목': '컨텍스트',
              '값': '128K 토큰',
            },
            {
              '항목': '라이선스',
              '값': 'MIT',
            },
            {
              '항목': 'Ollama 명령어',
              '값': 'ollama run phi4-mini',
            },
          ],
          columns: [
            '항목',
            '값',
          ],
        },
        qwen35_2b: {
          id: 'qwen3-5-2b',
          title: 'Qwen3.5 2B -- 4 GB 기기에 최적',
          content: [
            '**Qwen3.5 2B는 4B 모델이 들어가지 않을 때 가장 좋은 선택입니다.** Qwen 모델 카드는 비사고 모드에서 MMLU-Pro 55.3, 사고 모드에서 66.5, 사고 모드 GPQA 51.6을 보고합니다. Ollama 다운로드 크기는 2.7-3.1 GB이고 이미지를 입력받으며 256K 컨텍스트 윈도우를 갖추었고 Apache 2.0 라이선스입니다.',
            '0.8B 모델과 비교하면 지시 따르기에서 훨씬 안정적이며(IFEval 비사고 모드 61.2 대 52.1), 실제 요약과 Q&A 작업에 사용할 만하다고 판단하는 이 목록에서 가장 작은 모델입니다.',
          ],
          rows: [
            {
              '항목': 'MMLU-Pro',
              '값': '55.3% 비사고 / 66.5% 사고',
            },
            {
              '항목': 'GPQA',
              '값': '51.6%(사고)',
            },
            {
              '항목': '다운로드(Ollama)',
              '값': '2.7-3.1 GB',
            },
            {
              '항목': '컨텍스트',
              '값': '256K 토큰',
            },
            {
              '항목': '라이선스',
              '값': 'Apache 2.0',
            },
            {
              '항목': 'Ollama 명령어',
              '값': 'ollama run qwen3.5:2b',
            },
          ],
          columns: [
            '항목',
            '값',
          ],
        },
        gemma4_e2b: {
          id: 'gemma-4-e2b',
          title: 'Gemma 4 E2B -- 엣지용 멀티모달 선택지',
          content: [
            '**Google Gemma 4 E2B는 Google 모델 카드 기준 MMLU Pro 60.0%, LiveCodeBench v6 44.0%, GPQA Diamond 43.4%를 기록했습니다.** 유효 파라미터는 2.3B(레이어별 임베딩 포함 시 5.1B)입니다. 유효 파라미터 수치가 2 GB 파일을 의미하는 것은 아닙니다. Ollama는 다운로드 크기를 4.6-7.5 GB로 표기하므로, 비슷한 급의 결과를 내는 Qwen3.5 2B보다 더 많은 메모리가 필요합니다.',
            '128K 컨텍스트 윈도우를 갖추었고 이미지를 입력받으며 Apache 2.0 라이선스입니다. CPU 처리량은 하드웨어와 양자화에 따라 달라집니다(Google은 Raspberry Pi 5에서 디코딩 약 7.6 tok/sec를 보고하며, 독립적인 x86 측정 결과는 8-48 tok/sec 범위입니다). Google의 도구를 활용하고 싶은 엣지 디바이스에서 선택하고, 그렇지 않다면 Qwen3.5 2B가 더 가볍습니다.',
          ],
          rows: [
            {
              '항목': 'MMLU Pro',
              '값': '60.0%',
            },
            {
              '항목': 'LiveCodeBench v6',
              '값': '44.0%',
            },
            {
              '항목': 'GPQA Diamond',
              '값': '43.4%',
            },
            {
              '항목': '다운로드(Ollama)',
              '값': '4.6-7.5 GB',
            },
            {
              '항목': '컨텍스트',
              '값': '128K 토큰',
            },
            {
              '항목': '라이선스',
              '값': 'Apache 2.0',
            },
            {
              '항목': 'Ollama 명령어',
              '값': 'ollama pull gemma4:e2b',
            },
          ],
          columns: [
            '항목',
            '값',
          ],
        },
        qwen35_08b: {
          id: 'qwen3-5-0-8b',
          title: 'Qwen3.5 0.8B -- 실행할 가치가 있는 가장 작은 모델',
          content: 'Qwen3.5 0.8B는 이 비교에서 가장 작은 모델로, Ollama 다운로드 크기 1.2-1.3 GB에 256K 컨텍스트 윈도우와 Apache 2.0 라이선스를 갖추고 있습니다. 벤더가 보고한 MMLU-Pro는 29.7(비사고)과 42.3(사고), GPQA는 11.9로, 분류, 키워드 추출, 짧은 문장 다듬기에는 충분하지만 여러 단계의 추론이나 긴 답변에는 적합하지 않습니다. RAM이 정말로 결정적 제약인 경우(사용 가능한 메모리 3 GB 미만), 싱글 보드 컴퓨터, 또는 파이프라인의 빠른 사전 필터로만 사용하십시오.',
          rows: [
            {
              '항목': 'MMLU-Pro',
              '값': '29.7% 비사고 / 42.3% 사고',
            },
            {
              '항목': 'GPQA',
              '값': '11.9%(사고)',
            },
            {
              '항목': '다운로드(Ollama)',
              '값': '1.2-1.3 GB',
            },
            {
              '항목': '컨텍스트',
              '값': '256K 토큰',
            },
            {
              '항목': 'Ollama 명령어',
              '값': 'ollama run qwen3.5:0.8b',
            },
          ],
          columns: [
            '항목',
            '값',
          ],
        },
        comparisonTable: {
          id: 'comparison-table',
          title: '전체 비교: 최고의 소형 로컬 LLM(0.8B-4B급)',
          rows: [
            {
              '모델': 'Qwen3.5 4B',
              'MMLU-Pro': '79.1',
              'GPQA Diamond': '76.2',
              '다운로드(Ollama)': '3.3-4.0 GB',
              '컨텍스트': '256K',
              '추천 용도': '전체 최고의 4B',
            },
            {
              '모델': 'Gemma 4 E4B',
              'MMLU-Pro': '69.4',
              'GPQA Diamond': '58.6',
              '다운로드(Ollama)': '6.6-9.5 GB',
              '컨텍스트': '128K',
              '추천 용도': '멀티모달, Google 생태계',
            },
            {
              '모델': 'Phi-4 Mini 3.8B',
              'MMLU-Pro': '52.8',
              'GPQA Diamond': '25.2',
              '다운로드(Ollama)': '2.5 GB',
              '컨텍스트': '128K',
              '추천 용도': '가장 가벼운 4B급, MIT',
            },
            {
              '모델': 'Qwen3.5 2B',
              'MMLU-Pro': '55.3 / 66.5',
              'GPQA Diamond': '51.6',
              '다운로드(Ollama)': '2.7-3.1 GB',
              '컨텍스트': '256K',
              '추천 용도': '4 GB 기기',
            },
            {
              '모델': 'Gemma 4 E2B',
              'MMLU-Pro': '60.0',
              'GPQA Diamond': '43.4',
              '다운로드(Ollama)': '4.6-7.5 GB',
              '컨텍스트': '128K',
              '추천 용도': '엣지 디바이스',
            },
            {
              '모델': 'Qwen3.5 0.8B',
              'MMLU-Pro': '29.7 / 42.3',
              'GPQA Diamond': '11.9',
              '다운로드(Ollama)': '1.2-1.3 GB',
              '컨텍스트': '256K',
              '추천 용도': '사용 가능한 최소 모델',
            },
          ],
          columns: [
            '모델',
            'MMLU-Pro',
            'GPQA Diamond',
            '다운로드(Ollama)',
            '컨텍스트',
            '추천 용도',
          ],
          note: '점수는 각 모델의 자체 카드 또는 Ollama 페이지에서 벤더가 직접 보고한 값이며 평가 방식이 서로 다릅니다. "a / b"는 비사고 모드 / 사고 모드를 의미합니다. 대략적인 방향성으로 해석하십시오. 다운로드 크기는 Ollama에 표기된 범위이며, 비전 인코더가 있는 모델은 이를 포함합니다.',
        },
        regionalContext: {
          id: 'regional-context',
          title: '지역별 소형 로컬 LLM',
          content: [
            '**EU / GDPR:** 현장 작업, 에어갭 환경, 구형 기업 노트북처럼 제약된 하드웨어에서 AI를 실행하는 EU 전문가에게 런타임과 앱의 텔레메트리 및 동기화를 꺼 두었다면, 소형 로컬 모델은 클라우드 API 호출 없이 기기 안에서만 추론을 실행할 수 있습니다. 일반적인 업무용 노트북에서 Qwen3.5 4B나 Phi-4 Mini를 실행하면 처리되는 모든 텍스트가 기기 안에 머물러 GDPR 제5조의 데이터 최소화 목표에 부합하는 데 도움이 되지만, 개별 배포가 규정을 준수하는지는 전체 구성에 따라 달라집니다. 라이선스는 관대합니다. Phi-4 Mini는 MIT이고 Gemma 4와 Qwen3.5는 Apache 2.0입니다. 이 크기에서 EU 출신 선택지는 제한적이므로, EU 출신이 필수 요건이라면 Mistral의 현재 라인업을 확인하십시오.',
            '**일본 (METI):** 소형 등급에서 일본어 작업의 경우 Qwen3.5와 Gemma 4 E4B 모두 모델 카드에서 MMMLU 약 76점을 기록합니다. 제약된 기기에서 일본어 요약이나 번역에는 `ollama run qwen3.5:2b` 또는 `ollama run qwen3.5:4b`를 사용해 보십시오. 소형 모델의 속도 이점은 표준 사무용 하드웨어를 쓰는 기업 환경에서 중요하지만, 실제 속도는 CPU와 양자화에 따라 달라집니다.',
            '**중국:** Qwen3.5(Alibaba, Apache 2.0)는 중국어 소형 모델 배포에 자연스러운 선택입니다. 중국 데이터안전법(数据安全法) 하의 IoT 및 엣지 배포에서는 `ollama run qwen3.5:2b`가 RAM 약 4 GB의 Linux 기기에서 실행되며 외부 API 호출 없이 텍스트를 온디바이스로 처리합니다. 준수 의무는 별도로 직접 확인하십시오.',
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: '소형 로컬 LLM을 실행할 때 흔히 하는 실수는 무엇입니까?',
          items: [
            '**간단한 작업에서 사고 모드를 켜 두는 것:** Qwen3.5 모델은 기본적으로 사고 모드로 동작하여 답변 전에 많은 추가 토큰을 소모합니다. CPU에서의 대화와 정보 추출에는 사고를 끄고(Ollama에서 `--think=false`), 수학과 논리 문제에만 사용하십시오.',
            '**Q4_K_M 대신 Q8_0 양자화를 사용하는 것:** 소형 모델에서 Q8_0은 품질 향상이 미미한 데 비해 Q4_K_M의 약 1.7배 RAM이 필요합니다. RAM 4 GB 기기에서는 Q8_0이 스왑을 일으켜 추론 속도가 몇 배 느려질 수 있습니다. 소형 모델에는 Q4_K_M을 기본값으로 사용하십시오.',
            '**instruct 버전 대신 베이스 모델을 실행하는 것:** 베이스 모델은 파인튜닝 이전의 체크포인트로, 다음 토큰을 예측할 뿐 지시를 따르지 않습니다. "2+2는 무엇입니까?"라고 물으면 "4"라고 답하는 대신 퀴즈처럼 문장을 이어 갈 수 있습니다. 이 페이지에 표시된 기본 태그는 지시 튜닝(instruction-tuned)된 버전이므로 그대로 사용하십시오.',
            '**Gemma 4를 "E2B/E4B"라는 이름만 보고 판단하는 것:** 유효 파라미터 표기는 다운로드 크기를 실제보다 작아 보이게 합니다. Gemma 4 E4B는 Ollama 기준 6.6-9.5 GB이므로, RAM 8 GB 기기에 받기 전에 표기된 크기를 확인하십시오.',
            '**소형 모델에 7B 이상의 품질을 기대하는 것:** 소형 모델은 짧고 명확한 작업을 처리합니다. 긴 추론 과정, 장문 작성, 섬세한 코드 생성은 7-9B 모델보다 눈에 띄게 약합니다. 출력 품질이 부족하다면 Qwen3.5 9B(Ollama 6.6-7.6 GB)로 올리십시오.',
          ],
        },
        quantizationGuide: {
          id: 'quantization-guide',
          title: '양자화 이해: RAM과 품질의 트레이드오프',
          content: '가중치당 약 4.9비트(Q4_K_M)라면 3B 모델의 가중치에는 약 1.8 GB가 필요합니다. Q8_0(약 8.5비트)은 약 3.2 GB, Q3_K_M(약 3.9비트)은 약 1.5 GB입니다. 이는 공식으로 계산한 추정치이며 측정값이 아닙니다. 컨텍스트 캐시와 런타임 메모리는 별도입니다. 기본값으로는 Q4_K_M을 권장합니다.',
        },
        relatedReading: {
          id: 'related-reading',
          title: '관련 읽을거리',
          items: [
            '[2026년 로컬 LLM용 엣지 AI 실리콘](/power-local-llm/edge-ai-hardware-for-local-llms) -- 실제 출시 제품에 무엇이 들어가는가: 데스크톱의 tokens/sec가 아니라 전력 예산, 열 설계, 토큰당 줄(joule).',
            '[입문자를 위한 최고의 로컬 LLM 모델](/local-llms/best-beginner-local-llm-models) -- RAM 8 GB가 있고 4B보다 품질을 높여야 할 때의 7B 모델 추천',
            '[첫 로컬 LLM 실행하기](/local-llms/run-first-local-llm) -- Ollama로 이 페이지의 모든 모델을 10분 안에 받아 실행하는 단계별 가이드',
            '[노트북에서 로컬 LLM 실행하기](/local-llms/local-llm-on-laptop) -- 제약된 하드웨어에서 지속적인 추론을 위한 발열 및 배터리 관리',
            '[LLM 양자화 설명](/local-llms/llm-quantization-explained) -- Q4_K_M이 기본값인 이유와 극단적인 RAM 제약에서 Q3_K_M을 고려할 시점',
            '[코딩에 최적인 로컬 LLM](/local-llms/best-local-llms-for-coding) -- 4B 모델로 복잡한 작업이 부족할 때를 위한 7B 이상 규모의 코딩 전용 모델',
            '[로컬 LLM 설정 문제 해결](/local-llms/troubleshooting-local-llm-setup) -- RAM이 적은 기기에서 흔한 OOM 오류, 느린 추론, 모델 로딩 실패 해결',
            '[일반 소비자 하드웨어를 위한 최고의 7B 모델](/local-llms/best-7b-models-consumer-hardware) -- 일반 소비자 하드웨어에 가장 적합한 7B 모델',
          ],
        },
        faqSection: {
          id: 'faq',
          title: '소형 로컬 LLM 모델에 관한 자주 묻는 질문',
          faqs: [
            {
              q: '로컬에서 실행하기 가장 좋은 소형 LLM은 무엇입니까?',
              a: 'RAM 8 GB 이상인 대부분의 사용자에게 2026년 최고의 소형 로컬 LLM은 Qwen3.5 4B(Apache 2.0, `ollama run qwen3.5:4b`)입니다. Qwen 자체 모델 카드에는 MMLU-Pro 79.1, GPQA Diamond 76.2로 보고되어 있으며, 이는 Gemma 4 E4B(69.4 / 58.6)와 Phi-4 Mini(52.8 / 25.2)보다 높은 수치입니다. RAM 4 GB 기기에서는 Qwen3.5 2B로 낮추십시오. 이 수치는 벤더가 직접 보고한 값이며 평가 방식이 서로 다르므로, 격차는 정확한 값이 아니라 대략적인 방향성으로 해석하십시오.',
            },
            {
              q: '가장 좋은 4B 모델은 무엇입니까?',
              a: 'Qwen3.5 4B는 벤더가 보고한 추론 벤치마크 기준으로 이 비교에서 가장 강력한 4B급 모델이며, 256K 컨텍스트 윈도우와 Ollama 기준 약 3.3-4.0 GB의 다운로드 크기를 갖추고 있습니다. Gemma 4 E4B(유효 파라미터 4.5B, 임베딩 포함 시 약 8B)는 가장 가까운 경쟁 모델이며 Google 생태계를 원한다면 더 나은 선택이지만, Ollama 다운로드 크기는 6.6-9.5 GB입니다. Phi-4 Mini 3.8B는 2.5 GB로 가장 가볍고 MIT 라이선스이지만, 추론 벤치마크에서는 두 모델에 뒤처집니다.',
            },
            {
              q: '로컬에서 실행할 수 있는 가장 작은 LLM은 무엇입니까?',
              a: '실행할 가치가 있는 모델 중에서는 Qwen3.5 0.8B가 이 비교에서 가장 작습니다. Ollama 다운로드 크기는 1.2-1.3 GB이며 256K 컨텍스트 윈도우를 지원합니다. 분류, 키워드 추출, 짧은 문장 다듬기에는 충분하지만, 벤더가 보고한 MMLU-Pro 29.7(비사고 모드)이 보여 주듯 여러 단계가 필요한 작업에는 실패합니다. 더 작은 모델도 있으나 대략 1B 파라미터 미만에서는 몇 문장만 지나도 글의 일관성이 무너지므로, 어시스턴트보다는 자동 완성 용도에 더 적합합니다.',
            },
            {
              q: '유용한 출력을 내는 가장 작은 로컬 LLM은 무엇입니까?',
              a: '요약, 간단한 Q&A, 문장 다듬기에서 출력이 안정적으로 쓸 만해지는 지점은 대략 2B 파라미터입니다. Qwen3.5 2B(다운로드 2.7-3.1 GB)는 이 목록에서 실제 업무에 사용할 만하다고 판단하는 가장 작은 모델이며, Qwen3.5 0.8B는 품질이 아니라 하드웨어 측면의 최저선입니다. 4 GB 이상의 여유가 있다면 4B 모델은 추가 메모리가 많지 않으면서도 일관성이 크게 향상됩니다.',
            },
            {
              q: '소형 모델을 스마트폰에서 실행할 수 있습니까?',
              a: '예. Qwen은 Qwen3.5의 0.8B와 2B 모델을 엣지 디바이스용으로 설계했다고 설명하며, Google은 Gemma 4 E2B와 E4B를 스마트폰과 노트북용으로 내세우고 있습니다. 다만 Ollama와 LM Studio는 iOS나 Android에서 실행되지 않으므로 모바일에서는 별도의 앱이나 프레임워크가 필요하며, 실제 속도는 스마트폰 칩과 런타임에 따라 크게 달라집니다. 다운로드하기 전에 해당 앱의 모델 목록을 먼저 확인하십시오.',
            },
            {
              q: '소형 모델은 요약에 적합합니까?',
              a: '예. 요약은 소형 모델이 가장 잘하는 용도 중 하나입니다. 여기 소개한 6개 모델은 모두 128K 토큰 이상의 컨텍스트 윈도우를 갖추고 있어 문서 길이는 좀처럼 한계가 되지 않으며, 한계가 되는 것은 긴 입력 전반에서 모델이 지시를 얼마나 잘 따르는가입니다. Qwen3.5 4B와 Gemma 4 E4B가 가장 믿을 만하며, 0.8B 모델에서는 입력을 짧게, 출력을 단순하게 유지하십시오.',
            },
            {
              q: '동일한 하드웨어에서 2B 모델은 7B 모델보다 얼마나 빠릅니까?',
              a: '계산상 Q4_K_M 2B 모델의 가중치는 약 1.2 GB, 7B는 약 4.3 GB입니다. 메모리 대역폭이 병목이면 최대 약 3.5배까지 빨라질 수 있습니다(추정치이며 측정값이 아닙니다). CPU에서는 눈에 띄게 빠르지만, 그 배율은 하드웨어와 양자화에 따라 크게 달라집니다. Google이 직접 밝힌 수치로 Gemma 4 E2B는 Raspberry Pi 5에서 디코딩 약 7.6 tok/sec이며, 독립적인 x86 CPU 측정 결과는 양자화 수준에 따라 8-48 tok/sec 범위입니다. GPU에서는 처리량이 모델 크기의 제약을 덜 받기 때문에 속도 이점이 줄어듭니다. 고정된 배율을 가정하지 말고 사용 중인 하드웨어에 맞는 최신 벤치마크를 확인하십시오.',
            },
            {
              q: '소형 모델은 함수 호출(function calling)을 지원합니까?',
              a: '일부는 지원합니다. Qwen3.5의 Qwen 모델 카드는 이 계열이 도구 호출에 뛰어나다고 밝히고 있으며, Gemma 4 E4B는 Google 카드에서 Tau2 에이전트 점수 42.2%(E2B: 24.5%)를 보고하므로 두 모델 중 도구 사용에는 E4B가 더 안전한 선택입니다. 지원 여부는 버전과 런타임에 따라 다르므로, 구조화된 출력에 의존하는 파이프라인을 구축하기 전에 각 모델의 문서를 확인하십시오.',
            },
            {
              q: '영어 이외의 언어에는 어떤 소형 모델이 가장 좋습니까?',
              a: 'Qwen3.5 4B와 Gemma 4 E4B는 다국어 MMMLU 벤치마크에서 사실상 비슷하며(모델 카드 기준 76.1 대 76.6), 두 모델 모두 2B급 모델보다 한 단계 위입니다. RAM 4 GB 기기에서 중국어, 일본어, 한국어, 아랍어를 다룬다면 Qwen3.5 2B가 현실적인 선택입니다. 더 폭넓은 언어 비교는 [Qwen vs Llama vs Mistral 다국어 비교](/local-llms/qwen-vs-llama-vs-mistral)를 참고하십시오.',
            },
            {
              q: '소형 모델에서 사고(thinking) 모드를 사용해야 합니까?',
              a: '간단한 작업에서는 대체로 사용하지 않는 편이 좋습니다. Qwen3.5 모델은 기본적으로 사고 모드로 동작하여 답변 전에 많은 추가 토큰을 소모하므로 CPU에서는 느리게 느껴집니다. 대화, 문장 다듬기, 정보 추출에는 사고를 끄고(Ollama에서: `ollama run qwen3.5:4b --think=false`), 속도보다 정확도가 중요한 수학, 논리, 다단계 문제에서만 켜십시오.',
            },
            {
              q: 'Llama 3.2는 아직도 사용할 가치가 있습니까?',
              a: '이 페이지에서는 더 이상 순위에 포함하지 않습니다. Llama 3.2 1B와 3B(2024년)는 이 페이지의 모든 모델보다 오래되었으며, 위의 최신 2B-4B 모델이 비슷한 크기에서 더 뛰어납니다. 다만 사용 중인 도구나 파인튜닝 모델이 Llama 3.2를 기반으로 만들어졌다면 여전히 유용합니다.',
            },
            {
              q: '4B 모델에는 RAM이 얼마나 필요합니까?',
              a: '4비트 양자화의 4B 모델에는 여유 RAM 약 4-5 GB를 계획하십시오. Ollama는 Qwen3.5 4B를 3.3-4.0 GB, Phi-4 Mini를 2.5 GB로 표기하며, 여기에 컨텍스트 윈도우와 운영체제가 쓸 공간이 더 필요합니다. RAM 8 GB 기기라면 여유가 있고 4 GB는 부족합니다. Gemma 4 E4B는 예외로, 표기된 다운로드 크기가 6.6-9.5 GB이므로 편하게 쓰려면 12-16 GB 기기가 필요합니다.',
            },
            {
              q: '소형 모델 두 개를 동시에 실행할 수 있습니까?',
              a: '전체 RAM이 허용한다면 가능합니다. Q4_K_M의 2B급 모델 두 개는 합쳐서 대략 6 GB를 사용하므로, 운영체제 부담이 적은 RAM 8 GB 기기에서 실행할 수 있습니다. Ollama는 설정과 사용 가능한 메모리에 따라 여러 모델을 동시에 로드해 둘 수 있으며, 서로 다른 포트(OLLAMA_HOST=:11434와 OLLAMA_HOST=:11435)로 Ollama 인스턴스를 두 개 실행할 수도 있습니다. 출력을 A/B 테스트할 때 유용합니다.',
            },
            {
              q: '소형 모델은 RAG(검색 증강 생성)에 사용할 수 있습니까?',
              a: '간단한 RAG라면 가능합니다. Qwen3.5 4B와 Phi-4 Mini는 검색된 문서 조각을 바탕으로 한 질문에 안정적으로 답할 수 있습니다. 다단계 추론이 필요한 대규모 지식 베이스에 대한 RAG에는 7B 이상의 모델이 더 일관되게 동작합니다. GPT4All의 LocalDocs 기능은 소형 모델로 문서 Q&A를 수행하며 개인 문서 모음에 잘 맞습니다.',
            },
            {
              q: '코딩에 가장 좋은 소형 LLM은 무엇입니까?',
              a: 'RAM이 6 GB라면 영어 추론과 코딩 지원용으로 이 페이지가 고른 모델은 Phi-4 Mini 3.8B(`ollama run phi4-mini`)입니다. 4B 안팎의 모델은 기본 코딩과 코드 설명은 처리하지만, 대규모이거나 세밀한 코드 생성은 7-9B 모델보다 눈에 띄게 약합니다. 더 큰 작업은 [코딩용 최고의 로컬 LLM](/ko/local-llms/best-local-llms-for-coding)을 참고하십시오.',
            },
            {
              q: '8GB 기기용 Qwen4 소형 모델이 벌써 나왔습니까?',
              a: '이번 업데이트 시점에는 없습니다. 공식 [Qwen4 저장소](https://github.com/QwenLM/Qwen4)에 나와 있는 공개 Qwen4 모델은 Qwen4-35B-A3B(2026년 12월 4일 추가) 하나뿐이며, 8GB 기기에는 너무 큽니다. Qwen이 더 작은 Qwen4 가중치를 공개하기 전까지는 이 페이지의 추천이 실용적인 선택입니다. PromptQuorum은 Qwen4를 테스트하지 않았습니다.',
            },
            {
              q: '활성 파라미터가 3B뿐이면 Qwen4-35B-A3B도 소형 모델입니까?',
              a: '아닙니다. 전문가 혼합 모델은 토큰마다 약 3B의 활성 파라미터로 계산하지만 35B 파라미터 전체를 메모리에 올려야 합니다. 계산상 가중치당 약 4.9비트로 350억 개는 컨텍스트 캐시를 빼고도 약 21GB이므로 8GB가 아니라 24GB급 기기를 대상으로 합니다. 계산식은 [LLM 양자화 설명](/ko/local-llms/llm-quantization-explained)에 있습니다.',
            },
            {
              q: '다운로드 전에 소형 모델이 내 RAM에 들어가는지 어떻게 추정합니까?',
              a: '파라미터 수에 가중치당 비트 수를 곱한 뒤 8로 나눕니다. 가중치당 약 4.9비트(Q4_K_M)인 4B 모델은 가중치만으로 약 2.4GB가 필요합니다. 여기에 컨텍스트 캐시와 실행 오버헤드가 더해지며, 일부 파일에는 임베딩이나 비전 부분도 포함되므로 Ollama 라이브러리의 실제 다운로드 크기는 더 큽니다. 자세한 내용은 [LLM 양자화 설명](/ko/local-llms/llm-quantization-explained)을 참고하십시오.',
            },
          ],
        },
        sources: {
          id: 'sources',
          title: '출처',
          items: [
            'Qwen3.5-4B, -2B, -0.8B 모델 카드 -- huggingface.co/Qwen/Qwen3.5-4B (벤치마크, 라이선스, 컨텍스트 길이)',
            'Ollama 라이브러리: qwen3.5 -- ollama.com/library/qwen3.5 (태그, 다운로드 크기, 컨텍스트)',
            'Google Gemma 4 모델 카드 -- huggingface.co/google/gemma-4-E4B-it (E2B 및 E4B 벤치마크, 라이선스)',
            'Ollama 라이브러리: gemma4 -- ollama.com/library/gemma4 (태그, 다운로드 크기, 벤치마크 표)',
            'Microsoft Phi-4-mini-instruct 모델 카드 -- huggingface.co/microsoft/Phi-4-mini-instruct (MMLU, MMLU-Pro, GPQA, 라이선스)',
            'Ollama 라이브러리: phi4-mini -- ollama.com/library/phi4-mini (다운로드 크기, 컨텍스트)',
            'Qwen4 공식 저장소 -- github.com/QwenLM/Qwen4 (공개 모델 목록과 소식)',
          ],
        },
      },
    },
  };
