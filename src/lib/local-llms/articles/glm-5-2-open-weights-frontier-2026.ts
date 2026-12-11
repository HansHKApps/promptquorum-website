// Slug: glm-5-2-open-weights-frontier-2026
// Cluster: local-llms
// Freshness: semi_annual — refreshed 2026-12-11 (GLM-5.3 weights + licence, GLM-5.3-Flash, GLM-5.4 proprietary, Artificial Analysis index v5.0.2); next_refresh_due 2027-06-11

import type { Language } from "@/lib/blog/blogContent";
import type { LLMArticle } from "@/lib/local-llms/types";

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    last_full_refresh: '2026-12-11',
    designSkin: 'hub',
    theme: 'Best Models',
    heroImage: '/images/glm-5-2-open-weights-frontier-2026-overview-hero-en.webp',
    title: 'GLM-5.2, GLM-5.3 and GLM-5.4 in 2026: Which Z.ai Models Have Open Weights, and What They Need to Run',
    seoTitle: 'GLM-5.2 to 5.4: Z.ai Open Weights, Licences, Hardware',
    intro: 'Z.ai (formerly Zhipu AI) has shipped four GLM-5 models since June 2026, and their openness differs: GLM-5.2 (MIT licence) and GLM-5.3-Flash (MIT) have public weights, GLM-5.3 has public weights under a custom licence, and the newest flagship, GLM-5.4 (November 23, 2026), has none as of this refresh. This page lists each model with its release date, licence, size and what the weights need to run, separates independent benchmark results from Z.ai-reported ones, and explains why even the downloadable flagship models do not run on a normal home PC.',
    metaDescription: 'GLM-5.2 and 5.3 weights are public (MIT vs a custom licence), GLM-5.4 is not. Sizes, licences, independent scores and the hardware each model needs.',
    twitterDescription: 'GLM-5.2: MIT. GLM-5.3: public weights, custom licence. GLM-5.4: no public weights yet. Sizes, benchmarks and hardware needs for each Z.ai model.',
    publishDate: '2026-06-28',
    dateModified: '2026-12-11',
    readTime: '8 min read',
    educationalLevel: 'Intermediate',
    audience: 'Developers and teams evaluating open-weights LLMs for self-hosting',
    primaryTerm: 'GLM-5.2',
    targetKeywords: [
      'GLM-5.2',
      'GLM-5.3',
      'GLM-5.4',
      'GLM open weights',
      'GLM-5.3 license',
      'GLM-5.3-Flash',
      'self-host GLM',
    ],
    leadAnswerBlock: '**GLM-5.2 (June 13, 2026, MIT licence) and GLM-5.3-Flash (MIT) have public weights; GLM-5.3 has public weights under a custom "GLM-5.3 License" that adds a security-review condition for very large model-as-a-service providers; GLM-5.4 (November 23, 2026) has no public weights, and Artificial Analysis lists it as proprietary. The full GLM-5.2 and GLM-5.3 models have 753B parameters, which is a multi-GPU server workload, not a home-PC one.**',
    snippetBlocks: [
      {
        type: 'one-sentence',
        text: 'Z.ai released GLM-5.2 under the MIT licence, GLM-5.3 weights under a custom licence and GLM-5.3-Flash under MIT, while GLM-5.4 (November 23, 2026) had no public weights as of this refresh; the 753B-parameter models need multi-GPU server hardware.',
      },
      {
        type: 'plain-terms',
        text: 'GLM is a family of AI models from the Chinese lab Z.ai. Some versions can be downloaded and run on your own servers; the newest one (GLM-5.4) can only be used through Z.ai. The big downloadable versions are far too large for a normal PC.',
      },
    ],
    quickAnswerTop: {
      question: 'Which GLM models can I download, and can I run them at home?',
      answer: 'GLM-5.2 (MIT), GLM-5.3 (GLM-5.3 License) and GLM-5.3-Flash (MIT) have weights on Hugging Face; GLM-5.4 does not. GLM-5.2 and GLM-5.3 have 753B total parameters (about 40B active per token, as listed by Artificial Analysis), so even a 4-bit build needs roughly 380 GB for the weights alone. GLM-5.3-Flash (320B total, 18B active) is smaller but still beyond a single consumer GPU.',
      bullets: [
        'GLM-5.2: MIT licence, public weights, 753B parameters',
        'GLM-5.3: public weights, custom GLM-5.3 License',
        'GLM-5.3-Flash: MIT licence, 320B total / 18B active',
        'GLM-5.4: released November 23, 2026, no public weights',
        '1M-token context on GLM-5.2, GLM-5.3 and GLM-5.4',
      ],
      updatedDate: '2026-12-11',
    },
    toc: [
      {
        label: 'Key Takeaways',
        anchor: '#key-takeaways',
      },
      {
        label: 'Which GLM Models Have Open Weights?',
        anchor: '#what-is-glm-5-2',
      },
      {
        label: 'Independent Benchmarks',
        anchor: '#independent-benchmarks',
      },
      {
        label: 'Z.ai\'s Own Numbers',
        anchor: '#claimed-numbers',
      },
      {
        label: 'Can You Run It at Home?',
        anchor: '#run-at-home',
      },
      {
        label: 'Self-Hosted vs the Z.ai API',
        anchor: '#data-path',
      },
      {
        label: 'Pricing',
        anchor: '#pricing',
      },
      {
        label: 'Should You Use GLM?',
        anchor: '#decision',
      },
      {
        label: 'Regional Context',
        anchor: '#regional-context',
      },
      {
        label: 'Common Mistakes',
        anchor: '#common-mistakes',
      },
      {
        label: 'Related Reading',
        anchor: '#related-reading',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: 'Sources',
        anchor: '#sources',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Openness differs by version.** GLM-5.2 is MIT-licensed, GLM-5.3 ships under the custom GLM-5.3 License, GLM-5.3-Flash is MIT, and GLM-5.4 has no public weights ([Hugging Face model cards](https://huggingface.co/zai-org/GLM-5.2); [Artificial Analysis](https://artificialanalysis.ai/models/glm-5-4)).',
          '**GLM-5.4 is the newest, and it is not downloadable.** Z.ai announced it on November 23, 2026 as its first Loop Transformer flagship and has said it plans to open-source the weights after safety hardening, with no date given (reported by LetsDataScience).',
          '**On the current Artificial Analysis index (v5.0.2), GLM-5.3 (Max) scores 32 and the proprietary GLM-5.4 (Max) scores 42.** Kimi K3.1 Pro scores 47 on the open-weights list. Scores from the earlier v4.1 index are not comparable.',
          '**The 753B models are server-class.** Weights alone are about 1.5 TB in 16-bit, 753 GB in 8-bit and roughly 380 GB at 4-bit (our arithmetic, KV cache not included).',
          '**Z.ai\'s benchmark tables are company-reported.** Use independent results first and re-test on your own tasks.',
          '**Self-hosting and the hosted API are different data paths.** Self-hosted weights run on your infrastructure; the Z.ai API is a third-party service you should assess like any other.',
        ],
      },
      whatIsGlm52: {
        id: 'what-is-glm-5-2',
        title: 'Which GLM Models Have Open Weights?',
        content: [
          '**Three of the four GLM-5.x releases since June 2026 have public weights, and each has different terms.** The table summarises the model cards and Artificial Analysis listings.',
        ],
        columns: [
          'Model',
          'Weights',
          'Licence',
          'Size',
        ],
        rows: [
          {
            Model: 'GLM-5.2 (2026-06-13)',
            Weights: 'Public, Hugging Face',
            Licence: 'MIT',
            Size: '753B total',
          },
          {
            Model: 'GLM-5.3 (API 2026-08-14)',
            Weights: 'Public (2026-08-29)',
            Licence: 'GLM-5.3 License',
            Size: '753B / 40B active',
          },
          {
            Model: 'GLM-5.3-Flash (2026-08-26)',
            Weights: 'Public, Hugging Face',
            Licence: 'MIT',
            Size: '320B / 18B active',
          },
          {
            Model: 'GLM-5.4 (2026-11-23)',
            Weights: 'Not released',
            Licence: 'Proprietary (AA)',
            Size: 'Not disclosed',
          },
        ],
        note: 'Sources: Hugging Face model cards for GLM-5.2, GLM-5.3 and GLM-5.3-Flash; Artificial Analysis model pages for GLM-5.3 and GLM-5.4; Gigazine for the GLM-5.3 weights date; MarkTechPost for the Flash release date. "AA" = Artificial Analysis. Gigazine\'s report of the GLM-5.3 release gives 744B total parameters; the Hugging Face model card metadata lists 753B, which this page uses.',
        items: [
          '**GLM-5.2:** MIT licence ("no regional limits" per its model card), 1M-token context. The model card asks for vLLM 0.23.0 or later or SGLang 0.5.13.post1 or later.',
          '**GLM-5.3:** same 753B size as GLM-5.2 per the model card; Z.ai\'s card reports large post-training gains on coding and agent benchmarks. Its licence file is a custom "GLM-5.3 License".',
          '**GLM-5.3-Flash:** 320B total and 18B active parameters under MIT, per its model card.',
          '**GLM-5.4:** 1M-token context and 128K maximum output per Z.ai\'s docs; available to GLM Coding Plan subscribers. Size not disclosed.',
        ],
      },
      independentBenchmarks: {
        id: 'independent-benchmarks',
        title: 'How Good Are They? Independent Benchmarks First',
        content: [
          '**On Artificial Analysis Intelligence Index v5.0.2, the best open-weights model listed is Kimi K3.1 Pro (47); GLM-5.3 (Max) scores 32 and the proprietary GLM-5.4 (Max) scores 42.** GLM-5.2 launched in June 2026 as the top open-weights model on the earlier index version, per Artificial Analysis; its current page lists no v5 score and marks it deprecated in favour of newer GLM releases.',
        ],
        columns: [
          'Model',
          'Index v5.0.2',
          'Weights',
        ],
        rows: [
          {
            Model: 'Kimi K3.1 Pro',
            'Index v5.0.2': '47',
            Weights: 'Public',
          },
          {
            Model: 'GLM-5.4 (Max)',
            'Index v5.0.2': '42',
            Weights: 'Not released',
          },
          {
            Model: 'Amazon Ergo',
            'Index v5.0.2': '38',
            Weights: 'Public',
          },
          {
            Model: 'Tencent Hy4',
            'Index v5.0.2': '35',
            Weights: 'Public',
          },
          {
            Model: 'Ling 3.2 Flash',
            'Index v5.0.2': '33',
            Weights: 'Public',
          },
          {
            Model: 'GLM-5.3 (Max)',
            'Index v5.0.2': '32',
            Weights: 'Public',
          },
          {
            Model: 'DeepSeek V4.1 Flash 1017 (Max)',
            'Index v5.0.2': '32',
            Weights: 'Public',
          },
        ],
        note: 'Source: Artificial Analysis open-weights list and GLM-5.3 / GLM-5.4 model pages (index v5.0.2). Sources disagree on details: a report on the v5 launch gave Kimi K3.1 Pro as 46 with weights not yet released, while the current Artificial Analysis list shows 47 with weights on Hugging Face. v5 uses largely private test sets, so v4.1 scores (for example GLM-5.2 at launch) are not comparable.',
      },
      claimedNumbers: {
        id: 'claimed-numbers',
        title: 'Z.ai\'s Own Numbers: Read Them as Company-Reported',
        content: [
          '**The GLM-5.3 model card reports Z.ai\'s own comparison against GLM-5.2; these figures have not been replicated by us.**',
        ],
        items: [
          '**Z.ai-reported, GLM-5.3 vs GLM-5.2:** Terminal Bench 2.1 88.2 vs 81.0; Terminal Bench 3.0 28.3 vs 4.6; DeepSWE 66.9 vs 46.2; HLE with tools 62.5 vs 54.7 (GLM-5.3 model card).',
          '**Self-run benchmarks favour the publisher.** Independent index scores (table above) are the better first filter; for your own use case, run your own prompts.',
          '**We did not benchmark any GLM model ourselves.** Every number on this page is attributed to its source.',
        ],
      },
      runAtHome: {
        id: 'run-at-home',
        title: 'Can You Run GLM at Home? The Hardware Reality',
        content: [
          '**Not the full models. "Open weights" means you can download them, not that a desktop can load them.** Weights-only memory is parameters times bytes per parameter; KV cache and runtime overhead come on top.',
        ],
        columns: [
          'Model',
          'FP16/BF16',
          '8-bit',
          '4-bit',
        ],
        rows: [
          {
            Model: 'GLM-5.2 / 5.3 (753B)',
            'FP16/BF16': '~1.5 TB',
            '8-bit': '~753 GB',
            '4-bit': '~380 GB',
          },
          {
            Model: 'GLM-5.3-Flash (320B)',
            'FP16/BF16': '~640 GB',
            '8-bit': '~320 GB',
            '4-bit': '~160 GB',
          },
        ],
        note: 'Our arithmetic from the parameter counts on the Hugging Face cards (parameters x bytes per parameter, weights only). Real builds differ by quantisation format. Mixture-of-experts models still have to hold all experts in memory even though only about 40B (or 18B) parameters are active per token (figures as listed by Artificial Analysis and MarkTechPost).',
        items: [
          '**Serving:** the model cards document vLLM, SGLang, Transformers, KTransformers and Unsloth paths, with multi-GPU or multi-node setups for the full models. If you start a server for testing, bind it to localhost or set an API key; a model server without authentication on an open port can be used by anyone who reaches it.',
          '**Community quantisations exist** (the GLM-5.3 card counts 137 quantised variants), but quality loss depends on the build and we have not tested any.',
          '**Realistic options:** rent a multi-GPU cloud server, use a smaller open model, or call a hosted API. See [Running 70B Models on Consumer Hardware](/local-llms/70b-models-consumer-hardware), [Used GPUs for Local LLMs](/local-llms/used-gpus-for-local-llms), the [Local LLM Hardware Guide](/local-llms/local-llm-hardware-guide) and [Apple Silicon M5 for Local LLMs](/local-llms/apple-silicon-m5-local-llm).',
        ],
      },
      dataPath: {
        id: 'data-path',
        title: 'Self-Hosted Weights vs the Z.ai API: Where Your Data Goes',
        content: [
          '**Self-hosting and the hosted API are different data paths.** With downloaded weights, prompts are processed on the machines you operate; with the Z.ai API, prompts are sent to Z.ai.',
        ],
        items: [
          '**Self-hosted:** inference runs on your infrastructure, so your own security, logging and access controls apply.',
          '**Z.ai API:** a third-party service. Read Z.ai\'s terms and privacy documentation for where data is processed and how long it is kept; TechTimes (June 17, 2026) flagged data-residency considerations on this path.',
          '**GLM-5.4:** available only through Z.ai\'s services at the time of this refresh, so self-hosting is not an option for it.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'GLM Pricing',
        content: [
          '**Artificial Analysis lists Z.ai\'s API at $1.40 per 1M input tokens and $4.40 per 1M output tokens for GLM-5.2, and the same rates for GLM-5.4** (USD, as listed; not converted). It also lists a blended rate of $0.90 per 1M tokens at a 7:2:1 cache-hit/input/output ratio. Check Z.ai\'s pricing page before budgeting, and estimate cost on your own workload.',
        ],
      },
      decision: {
        id: 'decision',
        title: 'Should You Use GLM?',
        decisionBlock: {
          title: 'GLM decision guide',
          localIf: [
            'You need weights you can inspect and run inside your own infrastructure, and have multi-GPU capacity',
            'You are fine with MIT terms (GLM-5.2, GLM-5.3-Flash), or have read the GLM-5.3 License and it fits your situation',
            'You want a smaller GLM to self-host (GLM-5.3-Flash, 320B total / 18B active)',
          ],
          cloudIf: [
            'You want GLM-5.4: it has no public weights, so it means using Z.ai\'s hosted service',
            'You cannot provision multi-GPU hardware',
            'You need the highest open-weights index score: Kimi K3.1 Pro leads the Artificial Analysis open list',
          ],
          quick: [
            'Pick by terms first (MIT, custom licence, or no weights), then by hardware, then test on your own tasks.',
          ],
        },
      },
      regionalContext: {
        id: 'regional-context',
        title: 'Regional Context',
        content: [
          '**EU / GDPR:** self-hosted inference keeps processing on infrastructure you control; using the Z.ai API makes Z.ai a processor or recipient you must assess. This page is not legal advice.',
          '**Japan (METI):** record the model version, the licence (MIT or GLM-5.3 License) and whether inference runs on self-hosted weights or the Z.ai API in your AI governance documentation.',
          '**China-origin model:** the compliance question depends on the deployment path and your own obligations, not on the model name. Check the licence text and Z.ai\'s API terms.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Common Mistakes',
        items: [
          '**Treating all GLM-5.x as MIT.** Only GLM-5.2 and GLM-5.3-Flash are MIT; GLM-5.3 uses its own licence.',
          '**Assuming GLM-5.4 is downloadable.** Z.ai has not published its weights.',
          '**Comparing scores across index versions.** v4.1 and v5.0.2 numbers are not comparable.',
          '**Sizing hardware by active parameters.** All experts must fit in memory, not just the ~40B active ones.',
          '**Exposing a test server.** An inference server without authentication on a public port is open to anyone who finds it.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Running 70B Models on Consumer Hardware](/local-llms/70b-models-consumer-hardware) — what large local models demand from your hardware.',
          '[Used GPUs for Local LLMs](/local-llms/used-gpus-for-local-llms) — GPU options when you need real inference capacity.',
          '[Local LLM Hardware Guide](/local-llms/local-llm-hardware-guide) — match your hardware to the model class you want to run.',
          '[Apple Silicon M5 for Local LLMs](/local-llms/apple-silicon-m5-local-llm) — unified-memory options for larger models.',
          '[Local LLM Model Updates 2026](/local-llms/local-llm-model-updates-2026) — open-weight releases tracked this year.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does GLM-5.4 have open weights?',
            a: 'Not as of this refresh. Z.ai released GLM-5.4 on November 23, 2026 through its Coding Plan, Artificial Analysis lists it as proprietary with no public weights, and LetsDataScience reports that Z.ai plans to open-source it after safety hardening without giving a date.',
          },
          {
            q: 'What is the licence of GLM-5.2, GLM-5.3 and GLM-5.3-Flash?',
            a: 'GLM-5.2 and GLM-5.3-Flash list MIT on Hugging Face. GLM-5.3 uses the custom "GLM-5.3 License", which grants rights to distribute, sublicense and sell copies and adds a condition: model-as-a-service providers whose aggregate revenue exceeds 10 billion US dollars over any 12 consecutive months must pass Z.ai\'s security review. Read the licence file yourself before commercial use.',
          },
          {
            q: 'Can I run GLM-5.2 or GLM-5.3 on a normal PC or Mac?',
            a: 'No. Both have 753B parameters; weights alone are about 380 GB at 4-bit by our arithmetic, before KV cache. GLM-5.3-Flash (320B) needs roughly 160 GB at 4-bit. These are multi-GPU or large-memory server workloads.',
          },
          {
            q: 'Which open-weights model scores highest right now?',
            a: 'On Artificial Analysis Intelligence Index v5.0.2, Kimi K3.1 Pro (47) leads its open-weights list; GLM-5.3 (Max) scores 32. A report on the v5 launch put Kimi K3.1 Pro at 46 with weights unreleased, so check the live page.',
          },
          {
            q: 'Are Z.ai\'s benchmark claims reliable?',
            a: 'They are company-reported. The GLM-5.3 card compares it with GLM-5.2 (for example Terminal Bench 3.0, 28.3 vs 4.6), but we did not reproduce any figure. Prefer independent indexes and test on your own tasks.',
          },
          {
            q: 'Is it safe to send data to the Z.ai API?',
            a: 'It is a third-party service, so assess it like any cloud API: read Z.ai\'s terms and privacy documentation, check where data is processed and decide what you may send. Self-hosted weights avoid that path but need your own security controls.',
          },
          {
            q: 'How much does the GLM API cost?',
            a: 'Artificial Analysis lists $1.40 per 1M input tokens and $4.40 per 1M output tokens for GLM-5.2 and GLM-5.4 (USD, as listed). Verify on Z.ai\'s pricing page before budgeting.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          'Z.ai. GLM-5.2 model card (Hugging Face). [huggingface.co/zai-org/GLM-5.2](https://huggingface.co/zai-org/GLM-5.2) — GLM-5.2 model card: MIT licence, 753B parameters, 1M context, serving requirements.',
          'Z.ai. GLM-5.3 model card (Hugging Face). [huggingface.co/zai-org/GLM-5.3](https://huggingface.co/zai-org/GLM-5.3) — GLM-5.3 model card: model size, Z.ai-reported comparison with GLM-5.2, serving paths.',
          'Z.ai. GLM-5.3 License (Hugging Face). [huggingface.co/zai-org/GLM-5.3/blob/main/LICENSE](https://huggingface.co/zai-org/GLM-5.3/blob/main/LICENSE) — GLM-5.3 licence file: "GLM-5.3 License" terms.',
          'Z.ai. GLM-5.3-Flash model card (Hugging Face). [huggingface.co/zai-org/GLM-5.3-Flash](https://huggingface.co/zai-org/GLM-5.3-Flash) — GLM-5.3-Flash model card: MIT licence, 320B total / 18B active.',
          'Artificial Analysis. Open-weights models comparison. [artificialanalysis.ai/models/open-source](https://artificialanalysis.ai/models/open-source) — Open-weights list on index v5.0.2.',
          'Artificial Analysis. GLM-5.3. [artificialanalysis.ai/models/glm-5-3](https://artificialanalysis.ai/models/glm-5-3) — GLM-5.3 model page: index v5.0.2 score, 753B/40B active, licence, pricing.',
          'Artificial Analysis. GLM-5.4. [artificialanalysis.ai/models/glm-5-4](https://artificialanalysis.ai/models/glm-5-4) — GLM-5.4 model page: index v5.0.2 scores, proprietary status, pricing.',
          'Z.ai. GLM-5.4 documentation. [docs.z.ai/guides/llm/glm-5.4](https://docs.z.ai/guides/llm/glm-5.4) — GLM-5.4 documentation: Coding Plan availability, 1M context, 128K output.',
          'LetsDataScience. Z.ai Launches GLM-5.4, Its First Loop Transformer Flagship. [letsdatascience.com/news/zai-launches-glm-54-its-first-loop-transformer-flagship-7b50e4c7](https://letsdatascience.com/news/zai-launches-glm-54-its-first-loop-transformer-flagship-7b50e4c7) — GLM-5.4 launch coverage: November 23, 2026 release, weights plan.',
          'Gigazine. GLM-5.3 open-weights release. [gigazine.net/gsc_news/en/20260829-glm-5-3-open/](https://gigazine.net/gsc_news/en/20260829-glm-5-3-open/) — GLM-5.3 open-weights release date (August 29, 2026).',
          'MarkTechPost. (2026, August 26). Z.ai Releases GLM-5.3-Flash. [www.marktechpost.com/2026/08/26/z-ai-releases-glm-5-3-flash-a-320b-a18b-natively-multimodal-moe-with-a-1m-token-context/](https://www.marktechpost.com/2026/08/26/z-ai-releases-glm-5-3-flash-a-320b-a18b-natively-multimodal-moe-with-a-1m-token-context/) — GLM-5.3-Flash release (August 26, 2026).',
          'Trending Topics. Artificial Analysis Index v5 and open-weight models. [www.trendingtopics.eu/artificial-analysis-index-v5-open-weight-models/](https://www.trendingtopics.eu/artificial-analysis-index-v5-open-weight-models/) — Index v5 launch coverage: private test sets, score changes.',
          'TechTimes. (2026, June 17). GLM-5.2 open weights live. [www.techtimes.com/articles/318543/20260617/glm-52-open-weights-live-top-coding-benchmark-api-use-carries-china-data-risk.htm](https://www.techtimes.com/articles/318543/20260617/glm-52-open-weights-live-top-coding-benchmark-api-use-carries-china-data-risk.htm) — GLM-5.2 launch coverage: data-residency considerations on the API path.',
        ],
      },
    },
  },
  ar: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    last_full_refresh: '2026-12-11',
    designSkin: 'hub',
    theme: 'Best Models',
    heroImage: '/images/glm-5-2-open-weights-frontier-2026-overview-hero-ar.webp',
    title: 'GLM-5.2 وGLM-5.3 وGLM-5.4 في 2026: أي نماذج Z.ai لها أوزان مفتوحة وما الذي تحتاجه للتشغيل',
    seoTitle: 'GLM-5.2 إلى 5.4: أوزان Z.ai المفتوحة والتراخيص',
    intro: 'أصدرت Z.ai (المعروفة سابقًا باسم Zhipu AI) أربعة نماذج من GLM-5 منذ يونيو 2026، وتختلف درجة انفتاحها: GLM-5.2 (ترخيص MIT) وGLM-5.3-Flash (MIT) أوزانهما عامة، وGLM-5.3 أوزانه عامة بترخيص خاص، أما أحدث نموذج رئيسي GLM-5.4 (23 نوفمبر 2026) فلا أوزان عامة له وقت هذا التحديث. تسرد الصفحة كل نموذج مع تاريخ إصداره وترخيصه وحجمه وما تحتاجه أوزانه للتشغيل، وتفصل النتائج المستقلة عن أرقام Z.ai نفسها، وتوضح لماذا لا تعمل حتى النماذج القابلة للتنزيل على حاسوب منزلي عادي.',
    metaDescription: 'أوزان GLM-5.2 و5.3 عامة (MIT وترخيص خاص) وأوزان GLM-5.4 ليست كذلك. الأحجام والتراخيص والدرجات المستقلة والعتاد المطلوب.',
    twitterDescription: 'GLM-5.2: MIT. GLM-5.3: أوزان عامة بترخيص خاص. GLM-5.4: بلا أوزان عامة بعد. الأحجام والاختبارات ومتطلبات العتاد.',
    publishDate: '2026-06-28',
    dateModified: '2026-12-11',
    readTime: '8 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    audience: 'Developers and teams evaluating open-weights LLMs for self-hosting',
    primaryTerm: 'GLM-5.2',
    targetKeywords: [
      'GLM-5.2',
      'GLM-5.3',
      'GLM-5.4',
      'أوزان GLM المفتوحة',
      'ترخيص GLM-5.3',
      'GLM-5.3-Flash',
      'استضافة GLM ذاتيًا',
    ],
    leadAnswerBlock: '**أوزان GLM-5.2 (13 يونيو 2026، ترخيص MIT) وGLM-5.3-Flash (MIT) عامة؛ وأوزان GLM-5.3 عامة بموجب «GLM-5.3 License» الخاصة التي تضيف شرط مراجعة أمنية من Z.ai لمزوّدي النماذج كخدمة الكبار جدًا؛ أما GLM-5.4 (23 نوفمبر 2026) فلا أوزان عامة له وتصنفه Artificial Analysis نموذجًا مملوكًا. يبلغ حجم النموذجين الكاملين GLM-5.2 وGLM-5.3 نحو 753B معامل، وهذا حمل لخوادم متعددة وحدات GPU لا لحاسوب منزلي.**',
    snippetBlocks: [
      {
        type: 'one-sentence',
        text: 'أصدرت Z.ai النموذج GLM-5.2 بترخيص MIT وأوزان GLM-5.3 بترخيص خاص وGLM-5.3-Flash بترخيص MIT، بينما لم تكن لـ GLM-5.4 (23 نوفمبر 2026) أوزان عامة وقت هذا التحديث؛ وتحتاج النماذج ذات 753B معامل إلى خوادم متعددة وحدات GPU.',
      },
      {
        type: 'plain-terms',
        text: 'GLM عائلة من نماذج الذكاء الاصطناعي من المختبر الصيني Z.ai. يمكن تنزيل بعض الإصدارات وتشغيلها على خوادمك، أما الأحدث (GLM-5.4) فلا يُستخدم إلا عبر Z.ai. والإصدارات الكبيرة القابلة للتنزيل أكبر بكثير من أن يحملها حاسوب عادي.',
      },
    ],
    quickAnswerTop: {
      question: 'أي نماذج GLM يمكنني تنزيلها، وهل أستطيع تشغيلها في المنزل؟',
      answer: 'أوزان GLM-5.2 (MIT) وGLM-5.3 (GLM-5.3 License) وGLM-5.3-Flash (MIT) متاحة على Hugging Face، أما GLM-5.4 فلا. يبلغ إجمالي معاملات GLM-5.2 وGLM-5.3 نحو 753B (نحو 40B نشطة لكل رمز بحسب Artificial Analysis)، وحتى إصدار 4 بت يحتاج نحو 380 GB للأوزان وحدها. أما GLM-5.3-Flash (320B إجمالًا، 18B نشطة) فأصغر لكنه يتجاوز وحدة GPU استهلاكية واحدة.',
      bullets: [
        'GLM-5.2: ترخيص MIT، أوزان عامة، 753B معامل',
        'GLM-5.3: أوزان عامة، ترخيص خاص GLM-5.3 License',
        'GLM-5.3-Flash: ترخيص MIT، 320B إجمالًا / 18B نشطة',
        'GLM-5.4: صدر في 23 نوفمبر 2026، بلا أوزان عامة',
        'سياق بحجم مليون رمز في GLM-5.2 وGLM-5.3 وGLM-5.4',
      ],
      updatedDate: '2026-12-11',
    },
    toc: [
      {
        label: 'أهم النقاط',
        anchor: '#key-takeaways',
      },
      {
        label: 'أي نماذج GLM لها أوزان مفتوحة؟',
        anchor: '#what-is-glm-5-2',
      },
      {
        label: 'الاختبارات المستقلة',
        anchor: '#independent-benchmarks',
      },
      {
        label: 'أرقام Z.ai نفسها',
        anchor: '#claimed-numbers',
      },
      {
        label: 'هل يمكن تشغيله في المنزل؟',
        anchor: '#run-at-home',
      },
      {
        label: 'الاستضافة الذاتية مقابل واجهة Z.ai',
        anchor: '#data-path',
      },
      {
        label: 'الأسعار',
        anchor: '#pricing',
      },
      {
        label: 'هل تستخدم GLM؟',
        anchor: '#decision',
      },
      {
        label: 'السياق الإقليمي',
        anchor: '#regional-context',
      },
      {
        label: 'أخطاء شائعة',
        anchor: '#common-mistakes',
      },
      {
        label: 'قراءات ذات صلة',
        anchor: '#related-reading',
      },
      {
        label: 'الأسئلة الشائعة',
        anchor: '#faq',
      },
      {
        label: 'المصادر',
        anchor: '#sources',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**درجة الانفتاح تختلف بحسب الإصدار.** GLM-5.2 بترخيص MIT، وGLM-5.3 بترخيص GLM-5.3 License الخاص، وGLM-5.3-Flash بترخيص MIT، وGLM-5.4 بلا أوزان عامة ([بطاقات نماذج Hugging Face](https://huggingface.co/zai-org/GLM-5.2)؛ [Artificial Analysis](https://artificialanalysis.ai/models/glm-5-4)).',
          '**GLM-5.4 هو الأحدث وليس قابلًا للتنزيل.** أعلنت Z.ai عنه في 23 نوفمبر 2026 كأول نموذج رئيسي بمعمارية Loop Transformer، وذكرت أنها تخطط لفتح الأوزان بعد تعزيز السلامة دون تحديد موعد (بحسب LetsDataScience).',
          '**على مؤشر Artificial Analysis الحالي (v5.0.2) يحصل GLM-5.3 (Max) على 32، ويحصل GLM-5.4 (Max) المملوك على 42.** ويحصل Kimi K3.1 Pro على 47 في قائمة الأوزان المفتوحة. درجات المؤشر الأقدم v4.1 غير قابلة للمقارنة.',
          '**نماذج 753B من فئة الخوادم.** الأوزان وحدها نحو 1.5 TB بدقة 16 بت، و753 GB بدقة 8 بت، ونحو 380 GB بدقة 4 بت (حساب من عندنا، دون ذاكرة KV المؤقتة).',
          '**جداول الاختبارات من Z.ai أرقام صادرة عن الشركة.** ابدأ بالنتائج المستقلة ثم اختبر على مهامك.',
          '**الاستضافة الذاتية والواجهة المستضافة مساران مختلفان للبيانات.** تعمل الأوزان المستضافة ذاتيًا على بنيتك التحتية، وواجهة Z.ai خدمة طرف ثالث ينبغي تقييمها كأي خدمة أخرى.',
        ],
      },
      whatIsGlm52: {
        id: 'what-is-glm-5-2',
        title: 'أي نماذج GLM لها أوزان مفتوحة؟',
        content: [
          '**ثلاثة من إصدارات GLM-5.x الأربعة منذ يونيو 2026 لها أوزان عامة، ولكل منها شروطه.** يلخص الجدول بطاقات النماذج وإدراجات Artificial Analysis.',
        ],
        columns: [
          'النموذج',
          'الأوزان',
          'الترخيص',
          'الحجم',
        ],
        rows: [
          {
            'النموذج': 'GLM-5.2 (2026-06-13)',
            'الأوزان': 'عامة، Hugging Face',
            'الترخيص': 'MIT',
            'الحجم': '753B إجمالًا',
          },
          {
            'النموذج': 'GLM-5.3 (API 2026-08-14)',
            'الأوزان': 'عامة (2026-08-29)',
            'الترخيص': 'GLM-5.3 License',
            'الحجم': '753B / 40B نشطة',
          },
          {
            'النموذج': 'GLM-5.3-Flash (2026-08-26)',
            'الأوزان': 'عامة، Hugging Face',
            'الترخيص': 'MIT',
            'الحجم': '320B / 18B نشطة',
          },
          {
            'النموذج': 'GLM-5.4 (2026-11-23)',
            'الأوزان': 'غير منشورة',
            'الترخيص': 'مملوك (AA)',
            'الحجم': 'غير معلن',
          },
        ],
        note: 'المصادر: بطاقات Hugging Face لـ GLM-5.2 وGLM-5.3 وGLM-5.3-Flash؛ صفحات Artificial Analysis لـ GLM-5.3 وGLM-5.4؛ Gigazine لتاريخ أوزان GLM-5.3؛ MarkTechPost لتاريخ إصدار Flash. «AA» تعني Artificial Analysis. يذكر تقرير Gigazine عن إصدار GLM-5.3 إجمالي 744B معاملًا؛ بينما تذكر بيانات بطاقة نموذج Hugging Face القيمة 753B، وهي التي تستخدمها هذه الصفحة.',
        items: [
          '**GLM-5.2:** ترخيص MIT (عبارة «no regional limits» في بطاقته)، وسياق بحجم مليون رمز. تشترط البطاقة vLLM 0.23.0 أو أحدث أو SGLang 0.5.13.post1 أو أحدث.',
          '**GLM-5.3:** بحجم 753B مثل GLM-5.2 بحسب البطاقة؛ وتفيد بطاقة Z.ai بمكاسب كبيرة من التدريب اللاحق في اختبارات البرمجة والوكلاء. ملف ترخيصه هو «GLM-5.3 License» الخاصة.',
          '**GLM-5.3-Flash:** 320B إجمالًا و18B معامل نشط بترخيص MIT بحسب بطاقته.',
          '**GLM-5.4:** سياق مليون رمز وإخراج أقصى 128K بحسب وثائق Z.ai؛ متاح لمشتركي GLM Coding Plan. الحجم غير معلن.',
        ],
      },
      independentBenchmarks: {
        id: 'independent-benchmarks',
        title: 'ما مستواها؟ الاختبارات المستقلة أولًا',
        content: [
          '**على Artificial Analysis Intelligence Index v5.0.2، أعلى نموذج مفتوح الأوزان مدرج هو Kimi K3.1 Pro (47)؛ ويحصل GLM-5.3 (Max) على 32 وGLM-5.4 (Max) المملوك على 42.** بحسب Artificial Analysis كان GLM-5.2 أفضل نموذج مفتوح الأوزان عند إطلاقه في يونيو 2026 على النسخة الأقدم من المؤشر؛ ولا تعرض صفحته الحالية درجة v5 وتصنفه نموذجًا متقادمًا لصالح إصدارات GLM الأحدث.',
        ],
        columns: [
          'النموذج',
          'المؤشر v5.0.2',
          'الأوزان',
        ],
        rows: [
          {
            'النموذج': 'Kimi K3.1 Pro',
            'المؤشر v5.0.2': '47',
            'الأوزان': 'عامة',
          },
          {
            'النموذج': 'GLM-5.4 (Max)',
            'المؤشر v5.0.2': '42',
            'الأوزان': 'غير منشورة',
          },
          {
            'النموذج': 'Amazon Ergo',
            'المؤشر v5.0.2': '38',
            'الأوزان': 'عامة',
          },
          {
            'النموذج': 'Tencent Hy4',
            'المؤشر v5.0.2': '35',
            'الأوزان': 'عامة',
          },
          {
            'النموذج': 'Ling 3.2 Flash',
            'المؤشر v5.0.2': '33',
            'الأوزان': 'عامة',
          },
          {
            'النموذج': 'GLM-5.3 (Max)',
            'المؤشر v5.0.2': '32',
            'الأوزان': 'عامة',
          },
          {
            'النموذج': 'DeepSeek V4.1 Flash 1017 (Max)',
            'المؤشر v5.0.2': '32',
            'الأوزان': 'عامة',
          },
        ],
        note: 'المصدر: قائمة الأوزان المفتوحة وصفحتا GLM-5.3 / GLM-5.4 في Artificial Analysis (المؤشر v5.0.2). تختلف المصادر في بعض التفاصيل: ذكر تقرير عن إطلاق v5 أن Kimi K3.1 Pro حصل على 46 مع أوزان غير منشورة، بينما تعرض القائمة الحالية 47 مع أوزان على Hugging Face. يعتمد v5 في معظمه على مجموعات اختبار خاصة، لذا لا تُقارن درجات v4.1 (مثل GLM-5.2 عند إطلاقه).',
      },
      claimedNumbers: {
        id: 'claimed-numbers',
        title: 'أرقام Z.ai نفسها: اقرأها كأرقام صادرة عن الشركة',
        content: [
          '**تتضمن بطاقة GLM-5.3 مقارنة أجرتها Z.ai بنفسها مع GLM-5.2؛ ولم نعد إنتاج هذه الأرقام.**',
        ],
        items: [
          '**أرقام Z.ai، GLM-5.3 مقابل GLM-5.2:** Terminal Bench 2.1 بواقع 88.2 مقابل 81.0؛ وTerminal Bench 3.0 بواقع 28.3 مقابل 4.6؛ وDeepSWE بواقع 66.9 مقابل 46.2؛ وHLE مع الأدوات بواقع 62.5 مقابل 54.7 (بطاقة GLM-5.3).',
          '**الاختبارات التي ينفذها الناشر بنفسه تميل لصالحه.** درجات المؤشرات المستقلة (الجدول أعلاه) أفضل كمرشح أول؛ ولحالتك اختبر مطالباتك الخاصة.',
          '**لم نُجرِ اختبارًا لأي نموذج GLM بأنفسنا.** كل رقم في هذه الصفحة منسوب إلى مصدره.',
        ],
      },
      runAtHome: {
        id: 'run-at-home',
        title: 'هل يمكن تشغيل GLM في المنزل؟ واقع العتاد',
        content: [
          '**النماذج الكاملة لا. «الأوزان المفتوحة» تعني أنه يمكنك تنزيلها، لا أن حاسوب مكتبي يستطيع تحميلها.** ذاكرة الأوزان تساوي عدد المعاملات مضروبًا في البايتات لكل معامل، وتُضاف إليها ذاكرة KV المؤقتة وكلفة التشغيل.',
        ],
        columns: [
          'النموذج',
          'FP16/BF16',
          '8 بت',
          '4 بت',
        ],
        rows: [
          {
            'النموذج': 'GLM-5.2 / 5.3 (753B)',
            'FP16/BF16': '~1.5 TB',
            '8 بت': '~753 GB',
            '4 بت': '~380 GB',
          },
          {
            'النموذج': 'GLM-5.3-Flash (320B)',
            'FP16/BF16': '~640 GB',
            '8 بت': '~320 GB',
            '4 بت': '~160 GB',
          },
        ],
        note: 'حساب من عندنا اعتمادًا على أعداد المعاملات في بطاقات Hugging Face (المعاملات × البايتات لكل معامل، للأوزان فقط). تختلف الإصدارات الفعلية بحسب صيغة التكميم. على نماذج خليط الخبراء أن تُبقي كل الخبراء في الذاكرة حتى لو كان النشط لكل رمز نحو 40B (أو 18B) فقط (أرقام مذكورة لدى Artificial Analysis وMarkTechPost).',
        items: [
          '**التشغيل:** توثق البطاقات مسارات vLLM وSGLang وTransformers وKTransformers وUnsloth، مع إعدادات متعددة وحدات GPU أو متعددة العقد للنماذج الكاملة. إذا شغّلت خادم اختبار فاربطه بـ localhost أو اضبط مفتاح API؛ فخادم النموذج دون مصادقة على منفذ مفتوح يستطيع أي شخص يصل إليه استخدامه.',
          '**توجد تكميمات من المجتمع** (تحصي بطاقة GLM-5.3 ‏137 نسخة مكمّاة)، لكن فقدان الجودة يختلف بحسب النسخة ولم نختبر أيًّا منها.',
          '**خيارات واقعية:** استئجار خادم سحابي متعدد وحدات GPU، أو استخدام نموذج مفتوح أصغر، أو استدعاء واجهة مستضافة. راجع [تشغيل نماذج 70B على عتاد استهلاكي](/ar/local-llms/70b-models-consumer-hardware) و[وحدات GPU المستعملة للنماذج المحلية](/ar/local-llms/used-gpus-for-local-llms) و[دليل عتاد النماذج المحلية](/ar/local-llms/local-llm-hardware-guide) و[Apple Silicon M5 للنماذج المحلية](/ar/local-llms/apple-silicon-m5-local-llm).',
        ],
      },
      dataPath: {
        id: 'data-path',
        title: 'الأوزان المستضافة ذاتيًا مقابل واجهة Z.ai: أين تذهب بياناتك',
        content: [
          '**الاستضافة الذاتية والواجهة المستضافة مساران مختلفان للبيانات.** مع الأوزان المنزّلة تُعالَج المطالبات على أجهزة تشغّلها أنت، ومع واجهة Z.ai تُرسل المطالبات إلى Z.ai.',
        ],
        items: [
          '**الاستضافة الذاتية:** يعمل الاستدلال على بنيتك التحتية، فتنطبق ضوابط الأمن والتسجيل والوصول الخاصة بك.',
          '**واجهة Z.ai:** خدمة طرف ثالث. اقرأ شروط Z.ai ووثائق الخصوصية لمعرفة أين تُعالَج البيانات ومدة الاحتفاظ بها؛ وقد أشارت TechTimes (17 يونيو 2026) إلى اعتبارات إقامة البيانات في هذا المسار.',
          '**GLM-5.4:** متاح وقت هذا التحديث عبر خدمات Z.ai فقط، لذا فالاستضافة الذاتية ليست خيارًا له.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'أسعار GLM',
        content: [
          '**تدرج Artificial Analysis سعر واجهة Z.ai لـ GLM-5.2 عند 1.40 دولار لكل مليون رمز إدخال و4.40 دولار لكل مليون رمز إخراج، وبالأسعار نفسها لـ GLM-5.4** (بالدولار الأمريكي كما هو مدرج، دون تحويل). كما تدرج سعرًا مختلطًا قدره 0.90 دولار لكل مليون رمز بنسبة 7:2:1 (إصابات الذاكرة المؤقتة/إدخال/إخراج). راجع صفحة أسعار Z.ai قبل إعداد الميزانية وقدّر التكلفة على حمل عملك.',
        ],
      },
      decision: {
        id: 'decision',
        title: 'هل تستخدم GLM؟',
        decisionBlock: {
          title: 'دليل قرار GLM',
          localIf: [
            'تحتاج أوزانًا يمكنك فحصها وتشغيلها داخل بنيتك التحتية ولديك سعة متعددة وحدات GPU',
            'شروط MIT (GLM-5.2 وGLM-5.3-Flash) مناسبة لك، أو قرأت GLM-5.3 License ووجدتها مناسبة لحالتك',
            'تريد استضافة نموذج GLM أصغر ذاتيًا (GLM-5.3-Flash، 320B إجمالًا / 18B نشطة)',
          ],
          cloudIf: [
            'تريد GLM-5.4: لا أوزان عامة له، أي أنك ستستخدم خدمة Z.ai المستضافة',
            'لا تستطيع توفير عتاد متعدد وحدات GPU',
            'تحتاج أعلى درجة مؤشر بين النماذج المفتوحة: يتصدر Kimi K3.1 Pro قائمة Artificial Analysis المفتوحة',
          ],
          quick: [
            'اختر أولًا بحسب الشروط (MIT أو ترخيص خاص أو بلا أوزان)، ثم بحسب العتاد، ثم اختبر على مهامك.',
          ],
        },
      },
      regionalContext: {
        id: 'regional-context',
        title: 'السياق الإقليمي',
        content: [
          '**الخليج (PDPL والسيادة على البيانات):** مع الاستضافة الذاتية تبقى المعالجة على بنية تتحكم بها، أما واجهة Z.ai فتعني إرسال البيانات إلى طرف ثالث، فقيّم مكان المعالجة وشروط نقل البيانات خارج الحدود وفق الأنظمة المطبقة عليك مثل نظام حماية البيانات الشخصية في السعودية. هذه الصفحة ليست استشارة قانونية.',
          '**اليابان (METI):** سجّل إصدار النموذج والترخيص (MIT أو GLM-5.3 License) ومسار الاستدلال (أوزان مستضافة ذاتيًا أو واجهة Z.ai) في وثائق حوكمة الذكاء الاصطناعي.',
          '**نموذج صيني المنشأ:** تعتمد مسألة الامتثال على مسار النشر والتزاماتك أنت، لا على اسم النموذج. راجع نص الترخيص وشروط واجهة Z.ai.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'أخطاء شائعة',
        items: [
          '**اعتبار كل إصدارات GLM-5.x بترخيص MIT.** ترخيص MIT خاص بـ GLM-5.2 وGLM-5.3-Flash فقط، وGLM-5.3 له ترخيصه.',
          '**افتراض أن GLM-5.4 قابل للتنزيل.** لم تنشر Z.ai أوزانه.',
          '**مقارنة درجات من نسخ مختلفة للمؤشر.** أرقام v4.1 وv5.0.2 غير قابلة للمقارنة.',
          '**تقدير العتاد بحسب المعاملات النشطة.** يجب أن يتسع كل الخبراء في الذاكرة، لا نحو 40B النشطة فقط.',
          '**ترك خادم اختبار مكشوفًا.** خادم استدلال دون مصادقة على منفذ عام مفتوح لكل من يعثر عليه.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[تشغيل نماذج 70B على عتاد استهلاكي](/ar/local-llms/70b-models-consumer-hardware) — ما تطلبه النماذج المحلية الكبيرة من عتادك.',
          '[وحدات GPU المستعملة للنماذج المحلية](/ar/local-llms/used-gpus-for-local-llms) — خيارات GPU عند الحاجة إلى سعة استدلال حقيقية.',
          '[دليل عتاد النماذج المحلية](/ar/local-llms/local-llm-hardware-guide) — طابق عتادك مع فئة النموذج التي تريد تشغيلها.',
          '[Apple Silicon M5 للنماذج المحلية](/ar/local-llms/apple-silicon-m5-local-llm) — خيارات الذاكرة الموحدة للنماذج الأكبر.',
          '[تحديثات نماذج LLM المحلية 2026](/ar/local-llms/local-llm-model-updates-2026) — إصدارات الأوزان المفتوحة التي تابعناها هذا العام.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل لدى GLM-5.4 أوزان مفتوحة؟',
            a: 'ليس وقت هذا التحديث. أطلقت Z.ai النموذج GLM-5.4 في 23 نوفمبر 2026 عبر Coding Plan، وتدرجه Artificial Analysis نموذجًا مملوكًا بلا أوزان عامة، وتفيد LetsDataScience بأن Z.ai تخطط لفتحه بعد تعزيز السلامة دون موعد.',
          },
          {
            q: 'ما ترخيص GLM-5.2 وGLM-5.3 وGLM-5.3-Flash؟',
            a: 'يظهر GLM-5.2 وGLM-5.3-Flash بترخيص MIT على Hugging Face. يستخدم GLM-5.3 «GLM-5.3 License» الخاصة التي تمنح حقوق توزيع النسخ وترخيصها من الباطن وبيعها وتضيف شرطًا: على مزوّدي النماذج كخدمة الذين تتجاوز إيراداتهم الإجمالية 10 مليارات دولار أمريكي في أي 12 شهرًا متتاليًا اجتياز المراجعة الأمنية لدى Z.ai. اقرأ ملف الترخيص بنفسك قبل الاستخدام التجاري.',
          },
          {
            q: 'هل أستطيع تشغيل GLM-5.2 أو GLM-5.3 على حاسوب Windows أو Mac عادي؟',
            a: 'لا. كلاهما 753B معامل؛ والأوزان وحدها نحو 380 GB بدقة 4 بت بحسابنا، قبل ذاكرة KV المؤقتة. ويحتاج GLM-5.3-Flash (320B) نحو 160 GB بدقة 4 بت. هذه أحمال خوادم متعددة وحدات GPU أو كبيرة الذاكرة.',
          },
          {
            q: 'أي نموذج مفتوح الأوزان يحصل على أعلى درجة الآن؟',
            a: 'على Artificial Analysis Intelligence Index v5.0.2 يتصدر Kimi K3.1 Pro (47) قائمة الأوزان المفتوحة، ويحصل GLM-5.3 (Max) على 32. ذكر تقرير عن إطلاق v5 أن Kimi K3.1 Pro حصل على 46 مع أوزان غير منشورة، فراجع الصفحة الحالية.',
          },
          {
            q: 'هل أرقام الاختبارات التي تنشرها Z.ai موثوقة؟',
            a: 'هي أرقام صادرة عن الشركة. تقارن بطاقة GLM-5.3 بينه وبين GLM-5.2 (مثل Terminal Bench 3.0 بواقع 28.3 مقابل 4.6) لكننا لم نعد إنتاج أي رقم. فضّل المؤشرات المستقلة واختبر على مهامك.',
          },
          {
            q: 'هل إرسال البيانات إلى واجهة Z.ai آمن؟',
            a: 'هي خدمة طرف ثالث، لذا قيّمها كأي واجهة سحابية: اقرأ شروط Z.ai ووثائق الخصوصية، وتحقق من مكان معالجة البيانات، وحدد ما يجوز لك إرساله. تتجنب الأوزان المستضافة ذاتيًا هذا المسار لكنها تتطلب ضوابط أمنية من جانبك.',
          },
          {
            q: 'كم تبلغ تكلفة واجهة GLM؟',
            a: 'تدرج Artificial Analysis 1.40 دولار لكل مليون رمز إدخال و4.40 دولار لكل مليون رمز إخراج لـ GLM-5.2 وGLM-5.4 (بالدولار الأمريكي كما هو مدرج). تحقق من صفحة أسعار Z.ai قبل إعداد الميزانية.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          'Z.ai. GLM-5.2 model card (Hugging Face). [huggingface.co/zai-org/GLM-5.2](https://huggingface.co/zai-org/GLM-5.2) — بطاقة GLM-5.2: ترخيص MIT، 753B معامل، سياق مليون رمز، متطلبات التشغيل.',
          'Z.ai. GLM-5.3 model card (Hugging Face). [huggingface.co/zai-org/GLM-5.3](https://huggingface.co/zai-org/GLM-5.3) — بطاقة GLM-5.3: حجم النموذج، مقارنة Z.ai مع GLM-5.2، مسارات التشغيل.',
          'Z.ai. GLM-5.3 License (Hugging Face). [huggingface.co/zai-org/GLM-5.3/blob/main/LICENSE](https://huggingface.co/zai-org/GLM-5.3/blob/main/LICENSE) — ملف ترخيص GLM-5.3: شروط «GLM-5.3 License».',
          'Z.ai. GLM-5.3-Flash model card (Hugging Face). [huggingface.co/zai-org/GLM-5.3-Flash](https://huggingface.co/zai-org/GLM-5.3-Flash) — بطاقة GLM-5.3-Flash: ترخيص MIT، 320B إجمالًا / 18B نشطة.',
          'Artificial Analysis. Open-weights models comparison. [artificialanalysis.ai/models/open-source](https://artificialanalysis.ai/models/open-source) — قائمة الأوزان المفتوحة على المؤشر v5.0.2.',
          'Artificial Analysis. GLM-5.3. [artificialanalysis.ai/models/glm-5-3](https://artificialanalysis.ai/models/glm-5-3) — صفحة GLM-5.3: درجة المؤشر v5.0.2، 753B/40B نشطة، الترخيص، الأسعار.',
          'Artificial Analysis. GLM-5.4. [artificialanalysis.ai/models/glm-5-4](https://artificialanalysis.ai/models/glm-5-4) — صفحة GLM-5.4: درجات المؤشر v5.0.2، الوضع المملوك، الأسعار.',
          'Z.ai. GLM-5.4 documentation. [docs.z.ai/guides/llm/glm-5.4](https://docs.z.ai/guides/llm/glm-5.4) — وثائق GLM-5.4: التوفر في Coding Plan، سياق مليون رمز، إخراج 128K.',
          'LetsDataScience. Z.ai Launches GLM-5.4, Its First Loop Transformer Flagship. [letsdatascience.com/news/zai-launches-glm-54-its-first-loop-transformer-flagship-7b50e4c7](https://letsdatascience.com/news/zai-launches-glm-54-its-first-loop-transformer-flagship-7b50e4c7) — تغطية إطلاق GLM-5.4: الإصدار في 23 نوفمبر 2026، خطة الأوزان.',
          'Gigazine. GLM-5.3 open-weights release. [gigazine.net/gsc_news/en/20260829-glm-5-3-open/](https://gigazine.net/gsc_news/en/20260829-glm-5-3-open/) — تاريخ نشر أوزان GLM-5.3 (29 أغسطس 2026).',
          'MarkTechPost. (2026, August 26). Z.ai Releases GLM-5.3-Flash. [www.marktechpost.com/2026/08/26/z-ai-releases-glm-5-3-flash-a-320b-a18b-natively-multimodal-moe-with-a-1m-token-context/](https://www.marktechpost.com/2026/08/26/z-ai-releases-glm-5-3-flash-a-320b-a18b-natively-multimodal-moe-with-a-1m-token-context/) — إصدار GLM-5.3-Flash (26 أغسطس 2026).',
          'Trending Topics. Artificial Analysis Index v5 and open-weight models. [www.trendingtopics.eu/artificial-analysis-index-v5-open-weight-models/](https://www.trendingtopics.eu/artificial-analysis-index-v5-open-weight-models/) — تغطية إطلاق المؤشر v5: مجموعات اختبار خاصة، تغيّر الدرجات.',
          'TechTimes. (2026, June 17). GLM-5.2 open weights live. [www.techtimes.com/articles/318543/20260617/glm-52-open-weights-live-top-coding-benchmark-api-use-carries-china-data-risk.htm](https://www.techtimes.com/articles/318543/20260617/glm-52-open-weights-live-top-coding-benchmark-api-use-carries-china-data-risk.htm) — تغطية إطلاق GLM-5.2: إقامة البيانات في مسار الواجهة.',
        ],
      },
    },
  },
  de: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    last_full_refresh: '2026-12-11',
    designSkin: 'hub',
    theme: 'Best Models',
    heroImage: '/images/glm-5-2-open-weights-frontier-2026-overview-hero-de.webp',
    title: 'GLM-5.2, GLM-5.3 und GLM-5.4 in 2026: Welche Z.ai-Modelle offene Gewichte haben und was sie zum Betrieb brauchen',
    seoTitle: 'GLM-5.2 bis 5.4: Z.ai Open Weights und Lizenzen 2026',
    intro: 'Z.ai (ehemals Zhipu AI) hat seit Juni 2026 vier GLM-5-Modelle veröffentlicht, die sich in ihrer Offenheit unterscheiden: GLM-5.2 (MIT-Lizenz) und GLM-5.3-Flash (MIT) haben öffentliche Gewichte, GLM-5.3 hat öffentliche Gewichte unter einer eigenen Lizenz, und das neueste Flaggschiff GLM-5.4 (23. November 2026) hat zum Stand dieser Aktualisierung keine. Die Seite listet jedes Modell mit Veröffentlichungsdatum, Lizenz, Größe und dem Bedarf der Gewichte, trennt unabhängige Benchmark-Ergebnisse von Angaben von Z.ai und erklärt, warum selbst die herunterladbaren Flaggschiff-Modelle nicht auf einem normalen Heim-PC laufen.',
    metaDescription: 'Die Gewichte von GLM-5.2 und 5.3 sind öffentlich (MIT bzw. eigene Lizenz), GLM-5.4 nicht. Größen, Lizenzen, unabhängige Scores, Hardwarebedarf.',
    twitterDescription: 'GLM-5.2: MIT. GLM-5.3: öffentliche Gewichte, eigene Lizenz. GLM-5.4: noch keine öffentlichen Gewichte. Größen, Benchmarks und Hardwarebedarf.',
    publishDate: '2026-06-28',
    dateModified: '2026-12-11',
    readTime: '8 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    audience: 'Developers and teams evaluating open-weights LLMs for self-hosting',
    primaryTerm: 'GLM-5.2',
    targetKeywords: [
      'GLM-5.2',
      'GLM-5.3',
      'GLM-5.4',
      'GLM Open Weights',
      'GLM-5.3 Lizenz',
      'GLM-5.3-Flash',
      'GLM selbst hosten',
    ],
    leadAnswerBlock: '**GLM-5.2 (13. Juni 2026, MIT-Lizenz) und GLM-5.3-Flash (MIT) haben öffentliche Gewichte; GLM-5.3 hat öffentliche Gewichte unter der eigenen „GLM-5.3 License“, die für sehr große Model-as-a-Service-Anbieter eine Sicherheitsprüfung durch Z.ai vorsieht; GLM-5.4 (23. November 2026) hat keine öffentlichen Gewichte und wird von Artificial Analysis als proprietär geführt. Die vollen Modelle GLM-5.2 und GLM-5.3 haben 753B Parameter – das ist eine Multi-GPU-Server-Aufgabe, keine für einen Heim-PC.**',
    snippetBlocks: [
      {
        type: 'one-sentence',
        text: 'Z.ai veröffentlichte GLM-5.2 unter MIT-Lizenz, die Gewichte von GLM-5.3 unter einer eigenen Lizenz und GLM-5.3-Flash unter MIT, während GLM-5.4 (23. November 2026) zum Stand dieser Aktualisierung keine öffentlichen Gewichte hatte; die Modelle mit 753B Parametern benötigen Multi-GPU-Serverhardware.',
      },
      {
        type: 'plain-terms',
        text: 'GLM ist eine Familie von KI-Modellen des chinesischen Labors Z.ai. Einige Versionen lassen sich herunterladen und auf eigenen Servern betreiben; die neueste (GLM-5.4) ist nur über Z.ai nutzbar. Die großen herunterladbaren Versionen sind für einen normalen PC viel zu groß.',
      },
    ],
    quickAnswerTop: {
      question: 'Welche GLM-Modelle kann ich herunterladen, und laufen sie zu Hause?',
      answer: 'GLM-5.2 (MIT), GLM-5.3 (GLM-5.3 License) und GLM-5.3-Flash (MIT) haben Gewichte auf Hugging Face; GLM-5.4 nicht. GLM-5.2 und GLM-5.3 haben 753B Gesamtparameter (rund 40B aktiv pro Token, laut Artificial Analysis); selbst ein 4-Bit-Build braucht allein für die Gewichte etwa 380 GB. GLM-5.3-Flash (320B gesamt, 18B aktiv) ist kleiner, übersteigt aber weiterhin eine einzelne Consumer-GPU.',
      bullets: [
        'GLM-5.2: MIT-Lizenz, öffentliche Gewichte, 753B Parameter',
        'GLM-5.3: öffentliche Gewichte, eigene GLM-5.3 License',
        'GLM-5.3-Flash: MIT-Lizenz, 320B gesamt / 18B aktiv',
        'GLM-5.4: am 23. November 2026 veröffentlicht, keine öffentlichen Gewichte',
        '1M-Token-Kontext bei GLM-5.2, GLM-5.3 und GLM-5.4',
      ],
      updatedDate: '2026-12-11',
    },
    toc: [
      {
        label: 'Wichtigste Erkenntnisse',
        anchor: '#key-takeaways',
      },
      {
        label: 'Welche GLM-Modelle haben offene Gewichte?',
        anchor: '#what-is-glm-5-2',
      },
      {
        label: 'Unabhängige Benchmarks',
        anchor: '#independent-benchmarks',
      },
      {
        label: 'Angaben von Z.ai',
        anchor: '#claimed-numbers',
      },
      {
        label: 'Zu Hause betreiben?',
        anchor: '#run-at-home',
      },
      {
        label: 'Selbst gehostet vs. Z.ai-API',
        anchor: '#data-path',
      },
      {
        label: 'Preise',
        anchor: '#pricing',
      },
      {
        label: 'Sollten Sie GLM nutzen?',
        anchor: '#decision',
      },
      {
        label: 'Regionaler Kontext',
        anchor: '#regional-context',
      },
      {
        label: 'Häufige Fehler',
        anchor: '#common-mistakes',
      },
      {
        label: 'Weiterführende Artikel',
        anchor: '#related-reading',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: 'Quellen',
        anchor: '#sources',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Die Offenheit unterscheidet sich je Version.** GLM-5.2 steht unter MIT, GLM-5.3 unter der eigenen GLM-5.3 License, GLM-5.3-Flash unter MIT, und GLM-5.4 hat keine öffentlichen Gewichte ([Hugging-Face-Modellkarten](https://huggingface.co/zai-org/GLM-5.2); [Artificial Analysis](https://artificialanalysis.ai/models/glm-5-4)).',
          '**GLM-5.4 ist das neueste Modell und nicht herunterladbar.** Z.ai kündigte es am 23. November 2026 als erstes Loop-Transformer-Flaggschiff an und will die Gewichte nach Sicherheitsprüfung veröffentlichen, ohne Termin (laut LetsDataScience).',
          '**Im aktuellen Artificial-Analysis-Index (v5.0.2) erreicht GLM-5.3 (Max) 32 Punkte, das proprietäre GLM-5.4 (Max) 42.** Kimi K3.1 Pro erreicht in der Open-Weights-Liste 47. Werte des früheren Index v4.1 sind nicht vergleichbar.',
          '**Die 753B-Modelle sind Server-Klasse.** Allein die Gewichte belegen etwa 1,5 TB in 16 Bit, 753 GB in 8 Bit und rund 380 GB bei 4 Bit (eigene Rechnung, ohne KV-Cache).',
          '**Die Benchmark-Tabellen von Z.ai sind Herstellerangaben.** Nutzen Sie zuerst unabhängige Ergebnisse und testen Sie mit eigenen Aufgaben nach.',
          '**Selbst hosten und gehostete API sind verschiedene Datenpfade.** Selbst gehostete Gewichte laufen auf Ihrer Infrastruktur; die Z.ai-API ist ein Drittanbieterdienst, den Sie wie jeden anderen prüfen sollten.',
        ],
      },
      whatIsGlm52: {
        id: 'what-is-glm-5-2',
        title: 'Welche GLM-Modelle haben offene Gewichte?',
        content: [
          '**Drei der vier GLM-5.x-Veröffentlichungen seit Juni 2026 haben öffentliche Gewichte, jeweils mit eigenen Bedingungen.** Die Tabelle fasst Modellkarten und Artificial-Analysis-Einträge zusammen.',
        ],
        columns: [
          'Modell',
          'Gewichte',
          'Lizenz',
          'Größe',
        ],
        rows: [
          {
            Modell: 'GLM-5.2 (2026-06-13)',
            Gewichte: 'Öffentlich, Hugging Face',
            Lizenz: 'MIT',
            'Größe': '753B gesamt',
          },
          {
            Modell: 'GLM-5.3 (API 2026-08-14)',
            Gewichte: 'Öffentlich (2026-08-29)',
            Lizenz: 'GLM-5.3 License',
            'Größe': '753B / 40B aktiv',
          },
          {
            Modell: 'GLM-5.3-Flash (2026-08-26)',
            Gewichte: 'Öffentlich, Hugging Face',
            Lizenz: 'MIT',
            'Größe': '320B / 18B aktiv',
          },
          {
            Modell: 'GLM-5.4 (2026-11-23)',
            Gewichte: 'Nicht veröffentlicht',
            Lizenz: 'Proprietär (AA)',
            'Größe': 'Nicht angegeben',
          },
        ],
        note: 'Quellen: Hugging-Face-Modellkarten für GLM-5.2, GLM-5.3 und GLM-5.3-Flash; Artificial-Analysis-Modellseiten für GLM-5.3 und GLM-5.4; Gigazine für das Datum der GLM-5.3-Gewichte; MarkTechPost für das Flash-Veröffentlichungsdatum. „AA“ = Artificial Analysis. Gigazine nennt in seinem Bericht zur Veröffentlichung von GLM-5.3 744B Gesamtparameter; die Metadaten der Hugging-Face-Modellkarte nennen 753B, die diese Seite verwendet.',
        items: [
          '**GLM-5.2:** MIT-Lizenz („no regional limits“ laut Modellkarte), 1M-Token-Kontext. Die Modellkarte verlangt vLLM 0.23.0 oder neuer bzw. SGLang 0.5.13.post1 oder neuer.',
          '**GLM-5.3:** laut Modellkarte dieselbe Größe von 753B wie GLM-5.2; Z.ais Karte nennt große Zuwächse durch Post-Training bei Coding- und Agenten-Benchmarks. Die Lizenzdatei ist die eigene „GLM-5.3 License“.',
          '**GLM-5.3-Flash:** 320B gesamt und 18B aktive Parameter unter MIT, laut Modellkarte.',
          '**GLM-5.4:** laut Z.ai-Dokumentation 1M-Token-Kontext und 128K maximale Ausgabe; für Abonnenten des GLM Coding Plan verfügbar. Größe nicht angegeben.',
        ],
      },
      independentBenchmarks: {
        id: 'independent-benchmarks',
        title: 'Wie gut sind sie? Zuerst unabhängige Benchmarks',
        content: [
          '**Im Artificial Analysis Intelligence Index v5.0.2 ist Kimi K3.1 Pro (47) das beste gelistete Open-Weights-Modell; GLM-5.3 (Max) erreicht 32, das proprietäre GLM-5.4 (Max) 42.** GLM-5.2 war laut Artificial Analysis bei seinem Start im Juni 2026 das beste Open-Weights-Modell in der früheren Indexversion; die aktuelle Seite zeigt keinen v5-Wert und markiert es als veraltet zugunsten neuerer GLM-Versionen.',
        ],
        columns: [
          'Modell',
          'Index v5.0.2',
          'Gewichte',
        ],
        rows: [
          {
            Modell: 'Kimi K3.1 Pro',
            'Index v5.0.2': '47',
            Gewichte: 'Öffentlich',
          },
          {
            Modell: 'GLM-5.4 (Max)',
            'Index v5.0.2': '42',
            Gewichte: 'Nicht veröffentlicht',
          },
          {
            Modell: 'Amazon Ergo',
            'Index v5.0.2': '38',
            Gewichte: 'Öffentlich',
          },
          {
            Modell: 'Tencent Hy4',
            'Index v5.0.2': '35',
            Gewichte: 'Öffentlich',
          },
          {
            Modell: 'Ling 3.2 Flash',
            'Index v5.0.2': '33',
            Gewichte: 'Öffentlich',
          },
          {
            Modell: 'GLM-5.3 (Max)',
            'Index v5.0.2': '32',
            Gewichte: 'Öffentlich',
          },
          {
            Modell: 'DeepSeek V4.1 Flash 1017 (Max)',
            'Index v5.0.2': '32',
            Gewichte: 'Öffentlich',
          },
        ],
        note: 'Quelle: Artificial-Analysis-Open-Weights-Liste und Modellseiten zu GLM-5.3 / GLM-5.4 (Index v5.0.2). Die Quellen widersprechen sich in Details: Ein Bericht zum v5-Start nannte Kimi K3.1 Pro mit 46 und noch nicht veröffentlichten Gewichten, die aktuelle Artificial-Analysis-Liste zeigt 47 mit Gewichten auf Hugging Face. v5 nutzt überwiegend private Testsätze, daher sind v4.1-Werte (z. B. GLM-5.2 zum Start) nicht vergleichbar.',
      },
      claimedNumbers: {
        id: 'claimed-numbers',
        title: 'Angaben von Z.ai: als Herstellerangaben lesen',
        content: [
          '**Die Modellkarte von GLM-5.3 enthält Z.ais eigenen Vergleich mit GLM-5.2; wir haben diese Werte nicht nachgemessen.**',
        ],
        items: [
          '**Von Z.ai angegeben, GLM-5.3 vs. GLM-5.2:** Terminal Bench 2.1 88,2 vs. 81,0; Terminal Bench 3.0 28,3 vs. 4,6; DeepSWE 66,9 vs. 46,2; HLE mit Tools 62,5 vs. 54,7 (Modellkarte GLM-5.3).',
          '**Selbst durchgeführte Benchmarks begünstigen den Herausgeber.** Unabhängige Index-Werte (Tabelle oben) sind der bessere erste Filter; testen Sie für Ihren Anwendungsfall mit eigenen Prompts.',
          '**Wir haben kein GLM-Modell selbst gebenchmarkt.** Jede Zahl auf dieser Seite ist ihrer Quelle zugeordnet.',
        ],
      },
      runAtHome: {
        id: 'run-at-home',
        title: 'Läuft GLM zu Hause? Die Hardware-Realität',
        content: [
          '**Die vollen Modelle nicht. „Offene Gewichte“ heißt, dass Sie sie herunterladen können, nicht, dass ein Desktop sie laden kann.** Der Speicherbedarf der Gewichte ist Parameterzahl mal Bytes pro Parameter; KV-Cache und Laufzeit-Overhead kommen hinzu.',
        ],
        columns: [
          'Modell',
          'FP16/BF16',
          '8 Bit',
          '4 Bit',
        ],
        rows: [
          {
            Modell: 'GLM-5.2 / 5.3 (753B)',
            'FP16/BF16': '~1,5 TB',
            '8 Bit': '~753 GB',
            '4 Bit': '~380 GB',
          },
          {
            Modell: 'GLM-5.3-Flash (320B)',
            'FP16/BF16': '~640 GB',
            '8 Bit': '~320 GB',
            '4 Bit': '~160 GB',
          },
        ],
        note: 'Eigene Rechnung aus den Parameterzahlen der Hugging-Face-Karten (Parameter mal Bytes pro Parameter, nur Gewichte). Reale Builds weichen je nach Quantisierungsformat ab. Mixture-of-Experts-Modelle müssen alle Experten im Speicher halten, obwohl pro Token nur etwa 40B (bzw. 18B) Parameter aktiv sind (Angaben laut Artificial Analysis und MarkTechPost).',
        items: [
          '**Betrieb:** Die Modellkarten dokumentieren Wege über vLLM, SGLang, Transformers, KTransformers und Unsloth, für die vollen Modelle mit Multi-GPU- oder Multi-Node-Setups. Wenn Sie zum Testen einen Server starten, binden Sie ihn an localhost oder setzen Sie einen API-Schlüssel; ein Modellserver ohne Authentifizierung an einem offenen Port ist für jeden nutzbar, der ihn erreicht.',
          '**Community-Quantisierungen existieren** (die Karte von GLM-5.3 zählt 137 quantisierte Varianten), der Qualitätsverlust hängt aber vom Build ab, und wir haben keine getestet.',
          '**Realistische Optionen:** einen Multi-GPU-Cloudserver mieten, ein kleineres offenes Modell nehmen oder eine gehostete API nutzen. Siehe [70B-Modelle auf Consumer-Hardware](/de/local-llms/70b-models-consumer-hardware), [Gebrauchte GPUs für lokale LLMs](/de/local-llms/used-gpus-for-local-llms), den [Hardware-Leitfaden für lokale LLMs](/de/local-llms/local-llm-hardware-guide) und [Apple Silicon M5 für lokale LLMs](/de/local-llms/apple-silicon-m5-local-llm).',
        ],
      },
      dataPath: {
        id: 'data-path',
        title: 'Selbst gehostete Gewichte vs. Z.ai-API: Wohin Ihre Daten gehen',
        content: [
          '**Selbst hosten und gehostete API sind verschiedene Datenpfade.** Mit heruntergeladenen Gewichten werden Prompts auf Rechnern verarbeitet, die Sie betreiben; bei der Z.ai-API werden Prompts an Z.ai gesendet.',
        ],
        items: [
          '**Selbst gehostet:** Die Inferenz läuft auf Ihrer Infrastruktur, es gelten Ihre eigenen Sicherheits-, Logging- und Zugriffskontrollen.',
          '**Z.ai-API:** ein Drittanbieterdienst. Lesen Sie Z.ais Bedingungen und Datenschutzdokumentation dazu, wo Daten verarbeitet und wie lange sie gespeichert werden; TechTimes (17. Juni 2026) wies auf Fragen der Datenresidenz bei diesem Pfad hin.',
          '**GLM-5.4:** zum Stand dieser Aktualisierung nur über Z.ais Dienste verfügbar, Selbst-Hosting ist hier daher keine Option.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'GLM-Preise',
        content: [
          '**Artificial Analysis nennt für Z.ais API 1,40 US-Dollar pro 1M Eingabe-Token und 4,40 US-Dollar pro 1M Ausgabe-Token für GLM-5.2 sowie dieselben Sätze für GLM-5.4** (USD wie gelistet, nicht umgerechnet). Dazu wird ein Mischpreis von 0,90 US-Dollar pro 1M Token bei einem Verhältnis von 7:2:1 (Cache-Treffer/Eingabe/Ausgabe) genannt. Prüfen Sie vor der Budgetierung Z.ais Preisseite und schätzen Sie die Kosten anhand Ihrer eigenen Last.',
        ],
      },
      decision: {
        id: 'decision',
        title: 'Sollten Sie GLM nutzen?',
        decisionBlock: {
          title: 'GLM-Entscheidungshilfe',
          localIf: [
            'Sie brauchen Gewichte, die Sie prüfen und in Ihrer eigenen Infrastruktur betreiben können, und haben Multi-GPU-Kapazität',
            'MIT-Bedingungen (GLM-5.2, GLM-5.3-Flash) passen für Sie, oder Sie haben die GLM-5.3 License gelesen und sie passt zu Ihrem Fall',
            'Sie möchten ein kleineres GLM selbst hosten (GLM-5.3-Flash, 320B gesamt / 18B aktiv)',
          ],
          cloudIf: [
            'Sie wollen GLM-5.4: Es hat keine öffentlichen Gewichte, also bedeutet es Z.ais gehosteten Dienst',
            'Sie können keine Multi-GPU-Hardware bereitstellen',
            'Sie brauchen den höchsten Open-Weights-Indexwert: Kimi K3.1 Pro führt die offene Liste von Artificial Analysis an',
          ],
          quick: [
            'Wählen Sie zuerst nach den Bedingungen (MIT, eigene Lizenz oder keine Gewichte), dann nach Hardware, und testen Sie dann mit eigenen Aufgaben.',
          ],
        },
      },
      regionalContext: {
        id: 'regional-context',
        title: 'Regionaler Kontext',
        content: [
          '**EU / DSGVO:** Selbst gehostete Inferenz hält die Verarbeitung auf Infrastruktur unter Ihrer Kontrolle; bei der Z.ai-API wird Z.ai zu einem Auftragsverarbeiter oder Empfänger, den Sie prüfen müssen. Auch in DACH-Unternehmen mit BSI-Grundschutz-Vorgaben sollte die Wahl des Pfads dokumentiert werden. Diese Seite ist keine Rechtsberatung.',
          '**Japan (METI):** Halten Sie Modellversion, Lizenz (MIT oder GLM-5.3 License) und den Inferenzpfad (selbst gehostete Gewichte oder Z.ai-API) in Ihrer KI-Governance-Dokumentation fest.',
          '**Modell chinesischer Herkunft:** Die Compliance-Frage hängt vom Bereitstellungspfad und Ihren eigenen Pflichten ab, nicht vom Modellnamen. Prüfen Sie den Lizenztext und Z.ais API-Bedingungen.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Häufige Fehler',
        items: [
          '**Alle GLM-5.x für MIT halten.** Nur GLM-5.2 und GLM-5.3-Flash stehen unter MIT; GLM-5.3 hat eine eigene Lizenz.',
          '**Annehmen, GLM-5.4 sei herunterladbar.** Z.ai hat die Gewichte nicht veröffentlicht.',
          '**Werte verschiedener Indexversionen vergleichen.** Werte von v4.1 und v5.0.2 sind nicht vergleichbar.',
          '**Hardware nach aktiven Parametern dimensionieren.** Alle Experten müssen in den Speicher passen, nicht nur die ~40B aktiven.',
          '**Einen Testserver offen lassen.** Ein Inferenzserver ohne Authentifizierung an einem öffentlichen Port steht jedem offen, der ihn findet.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[70B-Modelle auf Consumer-Hardware](/de/local-llms/70b-models-consumer-hardware) — was große lokale Modelle von Ihrer Hardware verlangen.',
          '[Gebrauchte GPUs für lokale LLMs](/de/local-llms/used-gpus-for-local-llms) — GPU-Optionen, wenn Sie echte Inferenzkapazität brauchen.',
          '[Hardware-Leitfaden für lokale LLMs](/de/local-llms/local-llm-hardware-guide) — Hardware zur gewünschten Modellklasse passend wählen.',
          '[Apple Silicon M5 für lokale LLMs](/de/local-llms/apple-silicon-m5-local-llm) — Unified-Memory-Optionen für größere Modelle.',
          '[Updates lokaler LLM-Modelle 2026](/de/local-llms/local-llm-model-updates-2026) — in diesem Jahr verfolgte Open-Weight-Releases.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Hat GLM-5.4 offene Gewichte?',
            a: 'Zum Stand dieser Aktualisierung nicht. Z.ai hat GLM-5.4 am 23. November 2026 über den Coding Plan veröffentlicht, Artificial Analysis führt es als proprietär ohne öffentliche Gewichte, und LetsDataScience berichtet, Z.ai plane eine Open-Source-Veröffentlichung nach Sicherheitsprüfung, ohne Termin.',
          },
          {
            q: 'Welche Lizenz haben GLM-5.2, GLM-5.3 und GLM-5.3-Flash?',
            a: 'GLM-5.2 und GLM-5.3-Flash nennen auf Hugging Face MIT. GLM-5.3 nutzt die eigene „GLM-5.3 License“, die Rechte zum Verbreiten, Unterlizenzieren und Verkaufen von Kopien gewährt und eine Bedingung enthält: Model-as-a-Service-Anbieter, deren Gesamtumsatz in 12 aufeinanderfolgenden Monaten 10 Milliarden US-Dollar übersteigt, müssen Z.ais Sicherheitsprüfung bestehen. Lesen Sie die Lizenzdatei selbst, bevor Sie kommerziell nutzen.',
          },
          {
            q: 'Kann ich GLM-5.2 oder GLM-5.3 auf einem normalen PC oder Mac betreiben?',
            a: 'Nein. Beide haben 753B Parameter; die Gewichte allein belegen nach eigener Rechnung bei 4 Bit etwa 380 GB, noch ohne KV-Cache. GLM-5.3-Flash (320B) braucht bei 4 Bit etwa 160 GB. Das sind Multi-GPU- oder Großspeicher-Serveraufgaben.',
          },
          {
            q: 'Welches Open-Weights-Modell erreicht aktuell den höchsten Wert?',
            a: 'Im Artificial Analysis Intelligence Index v5.0.2 führt Kimi K3.1 Pro (47) die Open-Weights-Liste an; GLM-5.3 (Max) erreicht 32. Ein Bericht zum v5-Start nannte Kimi K3.1 Pro mit 46 und noch nicht veröffentlichten Gewichten, prüfen Sie daher die aktuelle Seite.',
          },
          {
            q: 'Sind die Benchmark-Angaben von Z.ai verlässlich?',
            a: 'Es sind Herstellerangaben. Die Karte von GLM-5.3 vergleicht es mit GLM-5.2 (z. B. Terminal Bench 3.0, 28,3 vs. 4,6), wir haben jedoch keinen Wert reproduziert. Bevorzugen Sie unabhängige Indizes und testen Sie mit eigenen Aufgaben.',
          },
          {
            q: 'Ist es sicher, Daten an die Z.ai-API zu senden?',
            a: 'Es ist ein Drittanbieterdienst, also prüfen Sie ihn wie jede Cloud-API: Lesen Sie Z.ais Bedingungen und Datenschutzdokumentation, klären Sie, wo Daten verarbeitet werden, und entscheiden Sie, was Sie senden dürfen. Selbst gehostete Gewichte umgehen diesen Pfad, erfordern aber eigene Sicherheitskontrollen.',
          },
          {
            q: 'Was kostet die GLM-API?',
            a: 'Artificial Analysis nennt 1,40 US-Dollar pro 1M Eingabe-Token und 4,40 US-Dollar pro 1M Ausgabe-Token für GLM-5.2 und GLM-5.4 (USD wie gelistet). Prüfen Sie Z.ais Preisseite vor der Budgetierung.',
          },
          {
            q: 'Muss ich bei der Verwendung von GLM die DSGVO beachten?',
            a: 'Wenn Sie personenbezogene Daten verarbeiten, ja. Bei selbst gehosteten Gewichten sind Sie Verantwortlicher und betreiben die Verarbeitung selbst; bei der Z.ai-API ist Z.ai ein weiterer Beteiligter, für den Sie Rolle, Vertrag (Art. 28 DSGVO) und Übermittlung in Drittländer prüfen müssen. Das ist keine Rechtsberatung.',
          },
          {
            q: 'Ist GLM für den deutschen Mittelstand geeignet?',
            a: 'Für Mittelständler ist vor allem die Hardware die Hürde: Die 753B-Modelle brauchen Multi-GPU-Server, GLM-5.3-Flash (320B) weniger. Viele werden stattdessen gemietete GPU-Server oder kleinere offene Modelle prüfen. Orientieren Sie sich an Ihren IT-Sicherheitsvorgaben (z. B. BSI) und testen Sie mit eigenen Aufgaben.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          'Z.ai. GLM-5.2 model card (Hugging Face). [huggingface.co/zai-org/GLM-5.2](https://huggingface.co/zai-org/GLM-5.2) — Modellkarte GLM-5.2: MIT-Lizenz, 753B Parameter, 1M Kontext, Anforderungen an den Betrieb.',
          'Z.ai. GLM-5.3 model card (Hugging Face). [huggingface.co/zai-org/GLM-5.3](https://huggingface.co/zai-org/GLM-5.3) — Modellkarte GLM-5.3: Modellgröße, von Z.ai angegebener Vergleich mit GLM-5.2, Betriebswege.',
          'Z.ai. GLM-5.3 License (Hugging Face). [huggingface.co/zai-org/GLM-5.3/blob/main/LICENSE](https://huggingface.co/zai-org/GLM-5.3/blob/main/LICENSE) — Lizenzdatei GLM-5.3: Bedingungen der „GLM-5.3 License“.',
          'Z.ai. GLM-5.3-Flash model card (Hugging Face). [huggingface.co/zai-org/GLM-5.3-Flash](https://huggingface.co/zai-org/GLM-5.3-Flash) — Modellkarte GLM-5.3-Flash: MIT-Lizenz, 320B gesamt / 18B aktiv.',
          'Artificial Analysis. Open-weights models comparison. [artificialanalysis.ai/models/open-source](https://artificialanalysis.ai/models/open-source) — Open-Weights-Liste im Index v5.0.2.',
          'Artificial Analysis. GLM-5.3. [artificialanalysis.ai/models/glm-5-3](https://artificialanalysis.ai/models/glm-5-3) — Modellseite GLM-5.3: Indexwert v5.0.2, 753B/40B aktiv, Lizenz, Preise.',
          'Artificial Analysis. GLM-5.4. [artificialanalysis.ai/models/glm-5-4](https://artificialanalysis.ai/models/glm-5-4) — Modellseite GLM-5.4: Indexwerte v5.0.2, proprietärer Status, Preise.',
          'Z.ai. GLM-5.4 documentation. [docs.z.ai/guides/llm/glm-5.4](https://docs.z.ai/guides/llm/glm-5.4) — Dokumentation GLM-5.4: Verfügbarkeit im Coding Plan, 1M Kontext, 128K Ausgabe.',
          'LetsDataScience. Z.ai Launches GLM-5.4, Its First Loop Transformer Flagship. [letsdatascience.com/news/zai-launches-glm-54-its-first-loop-transformer-flagship-7b50e4c7](https://letsdatascience.com/news/zai-launches-glm-54-its-first-loop-transformer-flagship-7b50e4c7) — Berichterstattung zum Start von GLM-5.4: Veröffentlichung am 23. November 2026, Pläne zu den Gewichten.',
          'Gigazine. GLM-5.3 open-weights release. [gigazine.net/gsc_news/en/20260829-glm-5-3-open/](https://gigazine.net/gsc_news/en/20260829-glm-5-3-open/) — Veröffentlichungsdatum der GLM-5.3-Gewichte (29. August 2026).',
          'MarkTechPost. (2026, August 26). Z.ai Releases GLM-5.3-Flash. [www.marktechpost.com/2026/08/26/z-ai-releases-glm-5-3-flash-a-320b-a18b-natively-multimodal-moe-with-a-1m-token-context/](https://www.marktechpost.com/2026/08/26/z-ai-releases-glm-5-3-flash-a-320b-a18b-natively-multimodal-moe-with-a-1m-token-context/) — Veröffentlichung von GLM-5.3-Flash (26. August 2026).',
          'Trending Topics. Artificial Analysis Index v5 and open-weight models. [www.trendingtopics.eu/artificial-analysis-index-v5-open-weight-models/](https://www.trendingtopics.eu/artificial-analysis-index-v5-open-weight-models/) — Berichterstattung zum Start von Index v5: private Testsätze, Wertänderungen.',
          'TechTimes. (2026, June 17). GLM-5.2 open weights live. [www.techtimes.com/articles/318543/20260617/glm-52-open-weights-live-top-coding-benchmark-api-use-carries-china-data-risk.htm](https://www.techtimes.com/articles/318543/20260617/glm-52-open-weights-live-top-coding-benchmark-api-use-carries-china-data-risk.htm) — Berichterstattung zum Start von GLM-5.2: Datenresidenz beim API-Pfad.',
        ],
      },
    },
  },
  es: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    last_full_refresh: '2026-12-11',
    designSkin: 'hub',
    theme: 'Best Models',
    heroImage: '/images/glm-5-2-open-weights-frontier-2026-overview-hero-es.webp',
    title: 'GLM-5.2, GLM-5.3 y GLM-5.4 en 2026: qué modelos de Z.ai tienen pesos abiertos y qué necesitan para ejecutarse',
    seoTitle: 'GLM-5.2 a 5.4: pesos abiertos y licencias de Z.ai',
    intro: 'Z.ai (antes Zhipu AI) ha lanzado cuatro modelos GLM-5 desde junio de 2026 y su apertura difiere: GLM-5.2 (licencia MIT) y GLM-5.3-Flash (MIT) tienen pesos públicos, GLM-5.3 tiene pesos públicos con una licencia propia, y el buque insignia más reciente, GLM-5.4 (23 de noviembre de 2026), no los tiene en esta actualización. Esta página lista cada modelo con su fecha, licencia, tamaño y lo que exigen los pesos, separa los resultados independientes de los que publica Z.ai y explica por qué ni los modelos descargables caben en un PC doméstico.',
    metaDescription: 'Los pesos de GLM-5.2 y 5.3 son públicos (MIT y licencia propia); los de GLM-5.4, no. Tamaños, licencias, puntuaciones independientes y hardware necesario.',
    twitterDescription: 'GLM-5.2: MIT. GLM-5.3: pesos públicos, licencia propia. GLM-5.4: sin pesos públicos aún. Tamaños, benchmarks y hardware de cada modelo de Z.ai.',
    publishDate: '2026-06-28',
    dateModified: '2026-12-11',
    readTime: '8 min de lectura',
    educationalLevel: 'Intermediate',
    audience: 'Developers and teams evaluating open-weights LLMs for self-hosting',
    primaryTerm: 'GLM-5.2',
    targetKeywords: [
      'GLM-5.2',
      'GLM-5.3',
      'GLM-5.4',
      'GLM pesos abiertos',
      'licencia GLM-5.3',
      'GLM-5.3-Flash',
      'autoalojar GLM',
    ],
    leadAnswerBlock: '**GLM-5.2 (13 de junio de 2026, licencia MIT) y GLM-5.3-Flash (MIT) tienen pesos públicos; GLM-5.3 tiene pesos públicos con la «GLM-5.3 License», una licencia propia que añade una revisión de seguridad para proveedores de modelo como servicio muy grandes; GLM-5.4 (23 de noviembre de 2026) no tiene pesos públicos y Artificial Analysis lo clasifica como propietario. Los modelos completos GLM-5.2 y GLM-5.3 tienen 753B parámetros: es una carga para servidores multi-GPU, no para un PC doméstico.**',
    snippetBlocks: [
      {
        type: 'one-sentence',
        text: 'Z.ai publicó GLM-5.2 con licencia MIT, los pesos de GLM-5.3 con una licencia propia y GLM-5.3-Flash con MIT, mientras que GLM-5.4 (23 de noviembre de 2026) no tenía pesos públicos en esta actualización; los modelos de 753B parámetros requieren servidores multi-GPU.',
      },
      {
        type: 'plain-terms',
        text: 'GLM es una familia de modelos de IA del laboratorio chino Z.ai. Algunas versiones se pueden descargar y ejecutar en tus propios servidores; la más nueva (GLM-5.4) solo se usa a través de Z.ai. Las versiones grandes descargables son demasiado grandes para un PC normal.',
      },
    ],
    quickAnswerTop: {
      question: '¿Qué modelos GLM puedo descargar y puedo ejecutarlos en casa?',
      answer: 'GLM-5.2 (MIT), GLM-5.3 (GLM-5.3 License) y GLM-5.3-Flash (MIT) tienen pesos en Hugging Face; GLM-5.4 no. GLM-5.2 y GLM-5.3 tienen 753B parámetros totales (unos 40B activos por token, según Artificial Analysis), así que incluso una versión de 4 bits necesita unos 380 GB solo para los pesos. GLM-5.3-Flash (320B totales, 18B activos) es menor, pero sigue superando una sola GPU de consumo.',
      bullets: [
        'GLM-5.2: licencia MIT, pesos públicos, 753B parámetros',
        'GLM-5.3: pesos públicos, licencia propia GLM-5.3 License',
        'GLM-5.3-Flash: licencia MIT, 320B totales / 18B activos',
        'GLM-5.4: publicado el 23 de noviembre de 2026, sin pesos públicos',
        'Contexto de 1M de tokens en GLM-5.2, GLM-5.3 y GLM-5.4',
      ],
      updatedDate: '2026-12-11',
    },
    toc: [
      {
        label: 'Puntos clave',
        anchor: '#key-takeaways',
      },
      {
        label: '¿Qué modelos GLM tienen pesos abiertos?',
        anchor: '#what-is-glm-5-2',
      },
      {
        label: 'Benchmarks independientes',
        anchor: '#independent-benchmarks',
      },
      {
        label: 'Cifras de Z.ai',
        anchor: '#claimed-numbers',
      },
      {
        label: '¿Se puede ejecutar en casa?',
        anchor: '#run-at-home',
      },
      {
        label: 'Autoalojado vs. API de Z.ai',
        anchor: '#data-path',
      },
      {
        label: 'Precios',
        anchor: '#pricing',
      },
      {
        label: '¿Conviene usar GLM?',
        anchor: '#decision',
      },
      {
        label: 'Contexto regional',
        anchor: '#regional-context',
      },
      {
        label: 'Errores comunes',
        anchor: '#common-mistakes',
      },
      {
        label: 'Lecturas relacionadas',
        anchor: '#related-reading',
      },
      {
        label: 'Preguntas frecuentes',
        anchor: '#faq',
      },
      {
        label: 'Fuentes',
        anchor: '#sources',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**La apertura depende de la versión.** GLM-5.2 es MIT, GLM-5.3 usa la licencia propia GLM-5.3 License, GLM-5.3-Flash es MIT y GLM-5.4 no tiene pesos públicos ([fichas de Hugging Face](https://huggingface.co/zai-org/GLM-5.2); [Artificial Analysis](https://artificialanalysis.ai/models/glm-5-4)).',
          '**GLM-5.4 es el más nuevo y no se puede descargar.** Z.ai lo anunció el 23 de noviembre de 2026 como su primer buque insignia Loop Transformer y dice que planea abrir los pesos tras reforzar la seguridad, sin fecha (según LetsDataScience).',
          '**En el índice actual de Artificial Analysis (v5.0.2), GLM-5.3 (Max) obtiene 32 y el GLM-5.4 (Max), propietario, 42.** Kimi K3.1 Pro obtiene 47 en la lista de pesos abiertos. Las cifras del índice anterior v4.1 no son comparables.',
          '**Los modelos de 753B son de clase servidor.** Solo los pesos ocupan unos 1.5 TB en 16 bits, 753 GB en 8 bits y unos 380 GB en 4 bits (cálculo propio, sin caché KV).',
          '**Las tablas de benchmarks de Z.ai son datos de la propia empresa.** Usa primero resultados independientes y prueba con tus tareas.',
          '**Autoalojar y usar la API alojada son rutas de datos distintas.** Los pesos propios se ejecutan en tu infraestructura; la API de Z.ai es un servicio de terceros que debes evaluar como cualquier otro.',
        ],
      },
      whatIsGlm52: {
        id: 'what-is-glm-5-2',
        title: '¿Qué modelos GLM tienen pesos abiertos?',
        content: [
          '**Tres de los cuatro lanzamientos GLM-5.x desde junio de 2026 tienen pesos públicos, cada uno con condiciones distintas.** La tabla resume las fichas de los modelos y los listados de Artificial Analysis.',
        ],
        columns: [
          'Modelo',
          'Pesos',
          'Licencia',
          'Tamaño',
        ],
        rows: [
          {
            Modelo: 'GLM-5.2 (2026-06-13)',
            Pesos: 'Públicos, Hugging Face',
            Licencia: 'MIT',
            'Tamaño': '753B totales',
          },
          {
            Modelo: 'GLM-5.3 (API 2026-08-14)',
            Pesos: 'Públicos (2026-08-29)',
            Licencia: 'GLM-5.3 License',
            'Tamaño': '753B / 40B activos',
          },
          {
            Modelo: 'GLM-5.3-Flash (2026-08-26)',
            Pesos: 'Públicos, Hugging Face',
            Licencia: 'MIT',
            'Tamaño': '320B / 18B activos',
          },
          {
            Modelo: 'GLM-5.4 (2026-11-23)',
            Pesos: 'No publicados',
            Licencia: 'Propietario (AA)',
            'Tamaño': 'No divulgado',
          },
        ],
        note: 'Fuentes: fichas de Hugging Face de GLM-5.2, GLM-5.3 y GLM-5.3-Flash; páginas de modelo de Artificial Analysis para GLM-5.3 y GLM-5.4; Gigazine para la fecha de los pesos de GLM-5.3; MarkTechPost para la fecha de Flash. «AA» = Artificial Analysis. El informe de Gigazine sobre el lanzamiento de GLM-5.3 indica 744B parámetros totales; los metadatos de la ficha de Hugging Face indican 753B, que es la cifra que usa esta página.',
        items: [
          '**GLM-5.2:** licencia MIT («no regional limits» según su ficha), contexto de 1M de tokens. La ficha pide vLLM 0.23.0 o posterior, o SGLang 0.5.13.post1 o posterior.',
          '**GLM-5.3:** mismo tamaño de 753B que GLM-5.2 según la ficha; la ficha de Z.ai informa de grandes mejoras por post-entrenamiento en benchmarks de código y agentes. Su archivo de licencia es la «GLM-5.3 License» propia.',
          '**GLM-5.3-Flash:** 320B totales y 18B parámetros activos con licencia MIT, según su ficha.',
          '**GLM-5.4:** contexto de 1M de tokens y salida máxima de 128K según la documentación de Z.ai; disponible para suscriptores de GLM Coding Plan. Tamaño no divulgado.',
        ],
      },
      independentBenchmarks: {
        id: 'independent-benchmarks',
        title: '¿Qué tan buenos son? Primero los benchmarks independientes',
        content: [
          '**En el Artificial Analysis Intelligence Index v5.0.2, el mejor modelo de pesos abiertos listado es Kimi K3.1 Pro (47); GLM-5.3 (Max) obtiene 32 y el GLM-5.4 (Max), propietario, 42.** Según Artificial Analysis, GLM-5.2 fue el mejor modelo de pesos abiertos en su lanzamiento de junio de 2026 en la versión anterior del índice; su página actual no muestra puntuación v5 y lo marca como obsoleto frente a versiones GLM más nuevas.',
        ],
        columns: [
          'Modelo',
          'Índice v5.0.2',
          'Pesos',
        ],
        rows: [
          {
            Modelo: 'Kimi K3.1 Pro',
            'Índice v5.0.2': '47',
            Pesos: 'Públicos',
          },
          {
            Modelo: 'GLM-5.4 (Max)',
            'Índice v5.0.2': '42',
            Pesos: 'No publicados',
          },
          {
            Modelo: 'Amazon Ergo',
            'Índice v5.0.2': '38',
            Pesos: 'Públicos',
          },
          {
            Modelo: 'Tencent Hy4',
            'Índice v5.0.2': '35',
            Pesos: 'Públicos',
          },
          {
            Modelo: 'Ling 3.2 Flash',
            'Índice v5.0.2': '33',
            Pesos: 'Públicos',
          },
          {
            Modelo: 'GLM-5.3 (Max)',
            'Índice v5.0.2': '32',
            Pesos: 'Públicos',
          },
          {
            Modelo: 'DeepSeek V4.1 Flash 1017 (Max)',
            'Índice v5.0.2': '32',
            Pesos: 'Públicos',
          },
        ],
        note: 'Fuente: lista de pesos abiertos y páginas de modelo GLM-5.3 / GLM-5.4 de Artificial Analysis (índice v5.0.2). Las fuentes discrepan en detalles: un informe sobre el lanzamiento de v5 daba a Kimi K3.1 Pro 46 puntos y pesos aún sin publicar, mientras que la lista actual muestra 47 con pesos en Hugging Face. v5 usa en gran parte conjuntos de prueba privados, así que las cifras de v4.1 (por ejemplo, GLM-5.2 en su lanzamiento) no son comparables.',
      },
      claimedNumbers: {
        id: 'claimed-numbers',
        title: 'Cifras de Z.ai: léelas como datos de la propia empresa',
        content: [
          '**La ficha de GLM-5.3 incluye la comparación de Z.ai con GLM-5.2; no hemos replicado estas cifras.**',
        ],
        items: [
          '**Datos de Z.ai, GLM-5.3 vs. GLM-5.2:** Terminal Bench 2.1 88.2 vs. 81.0; Terminal Bench 3.0 28.3 vs. 4.6; DeepSWE 66.9 vs. 46.2; HLE con herramientas 62.5 vs. 54.7 (ficha de GLM-5.3).',
          '**Los benchmarks propios favorecen a quien los publica.** Las puntuaciones de índices independientes (tabla anterior) son un mejor primer filtro; para tu caso de uso, prueba tus propios prompts.',
          '**No hemos medido ningún modelo GLM nosotros.** Cada cifra de esta página se atribuye a su fuente.',
        ],
      },
      runAtHome: {
        id: 'run-at-home',
        title: '¿Se puede ejecutar GLM en casa? La realidad del hardware',
        content: [
          '**Los modelos completos, no. «Pesos abiertos» significa que puedes descargarlos, no que un equipo de escritorio pueda cargarlos.** La memoria de los pesos es parámetros por bytes por parámetro; la caché KV y la sobrecarga del entorno se suman.',
        ],
        columns: [
          'Modelo',
          'FP16/BF16',
          '8 bits',
          '4 bits',
        ],
        rows: [
          {
            Modelo: 'GLM-5.2 / 5.3 (753B)',
            'FP16/BF16': '~1.5 TB',
            '8 bits': '~753 GB',
            '4 bits': '~380 GB',
          },
          {
            Modelo: 'GLM-5.3-Flash (320B)',
            'FP16/BF16': '~640 GB',
            '8 bits': '~320 GB',
            '4 bits': '~160 GB',
          },
        ],
        note: 'Cálculo propio a partir de los parámetros de las fichas de Hugging Face (parámetros por bytes por parámetro, solo pesos). Las versiones reales varían según el formato de cuantización. Los modelos de mezcla de expertos deben mantener todos los expertos en memoria aunque solo unos 40B (o 18B) parámetros estén activos por token (cifras según Artificial Analysis y MarkTechPost).',
        items: [
          '**Servicio:** las fichas documentan rutas con vLLM, SGLang, Transformers, KTransformers y Unsloth, con configuraciones multi-GPU o multinodo para los modelos completos. Si inicias un servidor de prueba, enlázalo a localhost o define una clave de API; un servidor de modelos sin autenticación en un puerto abierto puede usarlo cualquiera que lo alcance.',
          '**Existen cuantizaciones de la comunidad** (la ficha de GLM-5.3 cuenta 137 variantes cuantizadas), pero la pérdida de calidad depende de cada versión y no hemos probado ninguna.',
          '**Opciones realistas:** alquilar un servidor en la nube con varias GPU, usar un modelo abierto más pequeño o llamar a una API alojada. Consulta [Ejecutar modelos de 70B en hardware de consumo](/es/local-llms/70b-models-consumer-hardware), [GPU usadas para LLM locales](/es/local-llms/used-gpus-for-local-llms), la [Guía de hardware para LLM locales](/es/local-llms/local-llm-hardware-guide) y [Apple Silicon M5 para LLM locales](/es/local-llms/apple-silicon-m5-local-llm).',
        ],
      },
      dataPath: {
        id: 'data-path',
        title: 'Pesos autoalojados vs. API de Z.ai: a dónde van tus datos',
        content: [
          '**Autoalojar y usar la API alojada son rutas de datos distintas.** Con pesos descargados, los prompts se procesan en máquinas que tú operas; con la API de Z.ai, los prompts se envían a Z.ai.',
        ],
        items: [
          '**Autoalojado:** la inferencia se ejecuta en tu infraestructura, por lo que aplican tus propios controles de seguridad, registro y acceso.',
          '**API de Z.ai:** un servicio de terceros. Lee los términos y la documentación de privacidad de Z.ai sobre dónde se procesan los datos y cuánto tiempo se conservan; TechTimes (17 de junio de 2026) señaló consideraciones de residencia de datos en esta ruta.',
          '**GLM-5.4:** en esta actualización solo está disponible a través de los servicios de Z.ai, así que autoalojarlo no es una opción.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Precios de GLM',
        content: [
          '**Artificial Analysis lista la API de Z.ai a 1.40 USD por 1M de tokens de entrada y 4.40 USD por 1M de tokens de salida para GLM-5.2, y las mismas tarifas para GLM-5.4** (USD según el listado, sin convertir). También lista una tarifa combinada de 0.90 USD por 1M de tokens con una proporción 7:2:1 de acierto de caché/entrada/salida. Consulta la página de precios de Z.ai antes de presupuestar y estima el coste con tu propia carga.',
        ],
      },
      decision: {
        id: 'decision',
        title: '¿Conviene usar GLM?',
        decisionBlock: {
          title: 'Guía de decisión de GLM',
          localIf: [
            'Necesitas pesos que puedas inspeccionar y ejecutar en tu propia infraestructura, y tienes capacidad multi-GPU',
            'Te sirven los términos MIT (GLM-5.2, GLM-5.3-Flash), o has leído la GLM-5.3 License y encaja con tu situación',
            'Quieres autoalojar un GLM más pequeño (GLM-5.3-Flash, 320B totales / 18B activos)',
          ],
          cloudIf: [
            'Quieres GLM-5.4: no tiene pesos públicos, así que implica usar el servicio alojado de Z.ai',
            'No puedes disponer de hardware multi-GPU',
            'Necesitas la mayor puntuación de pesos abiertos: Kimi K3.1 Pro encabeza la lista abierta de Artificial Analysis',
          ],
          quick: [
            'Elige primero por los términos (MIT, licencia propia o sin pesos), luego por hardware, y prueba con tus propias tareas.',
          ],
        },
      },
      regionalContext: {
        id: 'regional-context',
        title: 'Contexto regional',
        content: [
          '**UE / RGPD:** la inferencia autoalojada mantiene el procesamiento en infraestructura que controlas; usar la API de Z.ai convierte a Z.ai en un encargado o destinatario que debes evaluar. Esta página no es asesoramiento jurídico.',
          '**Japón (METI):** registra la versión del modelo, la licencia (MIT o GLM-5.3 License) y si la inferencia usa pesos autoalojados o la API de Z.ai en tu documentación de gobernanza de IA.',
          '**Modelo de origen chino:** la cuestión de cumplimiento depende de la ruta de despliegue y de tus propias obligaciones, no del nombre del modelo. Revisa el texto de la licencia y los términos de la API de Z.ai.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Errores comunes',
        items: [
          '**Tratar todos los GLM-5.x como MIT.** Solo GLM-5.2 y GLM-5.3-Flash son MIT; GLM-5.3 usa su propia licencia.',
          '**Suponer que GLM-5.4 se puede descargar.** Z.ai no ha publicado sus pesos.',
          '**Comparar puntuaciones de versiones distintas del índice.** Las cifras de v4.1 y v5.0.2 no son comparables.',
          '**Dimensionar el hardware por parámetros activos.** Todos los expertos deben caber en memoria, no solo los ~40B activos.',
          '**Dejar expuesto un servidor de prueba.** Un servidor de inferencia sin autenticación en un puerto público está abierto a quien lo encuentre.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Ejecutar modelos de 70B en hardware de consumo](/es/local-llms/70b-models-consumer-hardware) — lo que los modelos locales grandes exigen a tu hardware.',
          '[GPU usadas para LLM locales](/es/local-llms/used-gpus-for-local-llms) — opciones de GPU cuando necesitas capacidad real de inferencia.',
          '[Guía de hardware para LLM locales](/es/local-llms/local-llm-hardware-guide) — ajusta tu hardware a la clase de modelo que quieres ejecutar.',
          '[Apple Silicon M5 para LLM locales](/es/local-llms/apple-silicon-m5-local-llm) — opciones de memoria unificada para modelos más grandes.',
          '[Novedades de modelos LLM locales 2026](/es/local-llms/local-llm-model-updates-2026) — lanzamientos de pesos abiertos de este año.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿GLM-5.4 tiene pesos abiertos?',
            a: 'No en esta actualización. Z.ai lanzó GLM-5.4 el 23 de noviembre de 2026 a través de su Coding Plan, Artificial Analysis lo lista como propietario sin pesos públicos, y LetsDataScience informa de que Z.ai planea abrirlo tras reforzar la seguridad, sin fecha.',
          },
          {
            q: '¿Qué licencia tienen GLM-5.2, GLM-5.3 y GLM-5.3-Flash?',
            a: 'GLM-5.2 y GLM-5.3-Flash figuran con MIT en Hugging Face. GLM-5.3 usa la «GLM-5.3 License», que concede derechos para distribuir, sublicenciar y vender copias y añade una condición: los proveedores de modelo como servicio cuyos ingresos agregados superen los 10 000 millones de dólares en cualquier periodo de 12 meses consecutivos deben superar la revisión de seguridad de Z.ai. Lee tú mismo el archivo de licencia antes de un uso comercial.',
          },
          {
            q: '¿Puedo ejecutar GLM-5.2 o GLM-5.3 en un PC o Mac normal?',
            a: 'No. Ambos tienen 753B parámetros; solo los pesos ocupan unos 380 GB en 4 bits según nuestro cálculo, antes de la caché KV. GLM-5.3-Flash (320B) necesita unos 160 GB en 4 bits. Son cargas de servidor multi-GPU o de gran memoria.',
          },
          {
            q: '¿Qué modelo de pesos abiertos puntúa más alto ahora?',
            a: 'En el Artificial Analysis Intelligence Index v5.0.2, Kimi K3.1 Pro (47) encabeza su lista de pesos abiertos; GLM-5.3 (Max) obtiene 32. Un informe del lanzamiento de v5 daba a Kimi K3.1 Pro 46 puntos con pesos sin publicar, así que consulta la página actual.',
          },
          {
            q: '¿Son fiables los benchmarks de Z.ai?',
            a: 'Son datos de la propia empresa. La ficha de GLM-5.3 lo compara con GLM-5.2 (por ejemplo, Terminal Bench 3.0, 28.3 vs. 4.6), pero no hemos reproducido ninguna cifra. Prefiere índices independientes y prueba con tus tareas.',
          },
          {
            q: '¿Es seguro enviar datos a la API de Z.ai?',
            a: 'Es un servicio de terceros, así que evalúalo como cualquier API en la nube: lee los términos y la documentación de privacidad de Z.ai, comprueba dónde se procesan los datos y decide qué puedes enviar. Los pesos autoalojados evitan esa ruta, pero requieren tus propios controles de seguridad.',
          },
          {
            q: '¿Cuánto cuesta la API de GLM?',
            a: 'Artificial Analysis lista 1.40 USD por 1M de tokens de entrada y 4.40 USD por 1M de tokens de salida para GLM-5.2 y GLM-5.4 (USD según el listado). Verifícalo en la página de precios de Z.ai antes de presupuestar.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          'Z.ai. GLM-5.2 model card (Hugging Face). [huggingface.co/zai-org/GLM-5.2](https://huggingface.co/zai-org/GLM-5.2) — Ficha de GLM-5.2: licencia MIT, 753B parámetros, contexto de 1M, requisitos de servicio.',
          'Z.ai. GLM-5.3 model card (Hugging Face). [huggingface.co/zai-org/GLM-5.3](https://huggingface.co/zai-org/GLM-5.3) — Ficha de GLM-5.3: tamaño, comparación con GLM-5.2 informada por Z.ai, rutas de servicio.',
          'Z.ai. GLM-5.3 License (Hugging Face). [huggingface.co/zai-org/GLM-5.3/blob/main/LICENSE](https://huggingface.co/zai-org/GLM-5.3/blob/main/LICENSE) — Archivo de licencia de GLM-5.3: términos de la «GLM-5.3 License».',
          'Z.ai. GLM-5.3-Flash model card (Hugging Face). [huggingface.co/zai-org/GLM-5.3-Flash](https://huggingface.co/zai-org/GLM-5.3-Flash) — Ficha de GLM-5.3-Flash: licencia MIT, 320B totales / 18B activos.',
          'Artificial Analysis. Open-weights models comparison. [artificialanalysis.ai/models/open-source](https://artificialanalysis.ai/models/open-source) — Lista de pesos abiertos en el índice v5.0.2.',
          'Artificial Analysis. GLM-5.3. [artificialanalysis.ai/models/glm-5-3](https://artificialanalysis.ai/models/glm-5-3) — Página de GLM-5.3: puntuación del índice v5.0.2, 753B/40B activos, licencia, precios.',
          'Artificial Analysis. GLM-5.4. [artificialanalysis.ai/models/glm-5-4](https://artificialanalysis.ai/models/glm-5-4) — Página de GLM-5.4: puntuaciones del índice v5.0.2, estado propietario, precios.',
          'Z.ai. GLM-5.4 documentation. [docs.z.ai/guides/llm/glm-5.4](https://docs.z.ai/guides/llm/glm-5.4) — Documentación de GLM-5.4: disponibilidad en Coding Plan, contexto de 1M, salida de 128K.',
          'LetsDataScience. Z.ai Launches GLM-5.4, Its First Loop Transformer Flagship. [letsdatascience.com/news/zai-launches-glm-54-its-first-loop-transformer-flagship-7b50e4c7](https://letsdatascience.com/news/zai-launches-glm-54-its-first-loop-transformer-flagship-7b50e4c7) — Cobertura del lanzamiento de GLM-5.4: publicación el 23 de noviembre de 2026, plan sobre los pesos.',
          'Gigazine. GLM-5.3 open-weights release. [gigazine.net/gsc_news/en/20260829-glm-5-3-open/](https://gigazine.net/gsc_news/en/20260829-glm-5-3-open/) — Fecha de publicación de los pesos de GLM-5.3 (29 de agosto de 2026).',
          'MarkTechPost. (2026, August 26). Z.ai Releases GLM-5.3-Flash. [www.marktechpost.com/2026/08/26/z-ai-releases-glm-5-3-flash-a-320b-a18b-natively-multimodal-moe-with-a-1m-token-context/](https://www.marktechpost.com/2026/08/26/z-ai-releases-glm-5-3-flash-a-320b-a18b-natively-multimodal-moe-with-a-1m-token-context/) — Lanzamiento de GLM-5.3-Flash (26 de agosto de 2026).',
          'Trending Topics. Artificial Analysis Index v5 and open-weight models. [www.trendingtopics.eu/artificial-analysis-index-v5-open-weight-models/](https://www.trendingtopics.eu/artificial-analysis-index-v5-open-weight-models/) — Cobertura del lanzamiento del índice v5: conjuntos de prueba privados, cambios de puntuación.',
          'TechTimes. (2026, June 17). GLM-5.2 open weights live. [www.techtimes.com/articles/318543/20260617/glm-52-open-weights-live-top-coding-benchmark-api-use-carries-china-data-risk.htm](https://www.techtimes.com/articles/318543/20260617/glm-52-open-weights-live-top-coding-benchmark-api-use-carries-china-data-risk.htm) — Cobertura del lanzamiento de GLM-5.2: residencia de datos en la ruta de la API.',
        ],
      },
    },
  },
  fr: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    last_full_refresh: '2026-12-11',
    designSkin: 'hub',
    theme: 'Best Models',
    heroImage: '/images/glm-5-2-open-weights-frontier-2026-overview-hero-fr.webp',
    title: 'GLM-5.2, GLM-5.3 et GLM-5.4 en 2026 : quels modèles de Z.ai ont des poids ouverts et ce qu\'il faut pour les exécuter',
    seoTitle: 'GLM-5.2 à 5.4 : poids ouverts et licences de Z.ai',
    intro: 'Z.ai (anciennement Zhipu AI) a publié quatre modèles GLM-5 depuis juin 2026, et leur ouverture diffère : GLM-5.2 (licence MIT) et GLM-5.3-Flash (MIT) ont des poids publics, GLM-5.3 a des poids publics sous une licence propre, et le dernier modèle phare, GLM-5.4 (23 novembre 2026), n\'en a pas à cette mise à jour. Cette page liste chaque modèle avec sa date, sa licence, sa taille et les besoins des poids, sépare les résultats indépendants de ceux annoncés par Z.ai et explique pourquoi même les modèles téléchargeables ne tiennent pas sur un PC domestique.',
    metaDescription: 'Les poids de GLM-5.2 et 5.3 sont publics (MIT et licence propre), pas ceux de GLM-5.4. Tailles, licences, scores indépendants et matériel nécessaire.',
    twitterDescription: 'GLM-5.2 : MIT. GLM-5.3 : poids publics, licence propre. GLM-5.4 : pas encore de poids publics. Tailles, benchmarks et matériel requis.',
    publishDate: '2026-06-28',
    dateModified: '2026-12-11',
    readTime: '8 min de lecture',
    educationalLevel: 'Intermediate',
    audience: 'Developers and teams evaluating open-weights LLMs for self-hosting',
    primaryTerm: 'GLM-5.2',
    targetKeywords: [
      'GLM-5.2',
      'GLM-5.3',
      'GLM-5.4',
      'GLM poids ouverts',
      'licence GLM-5.3',
      'GLM-5.3-Flash',
      'auto-héberger GLM',
    ],
    leadAnswerBlock: '**GLM-5.2 (13 juin 2026, licence MIT) et GLM-5.3-Flash (MIT) ont des poids publics ; GLM-5.3 a des poids publics sous la « GLM-5.3 License », une licence propre qui ajoute une revue de sécurité pour les très grands fournisseurs de modèle en tant que service ; GLM-5.4 (23 novembre 2026) n\'a pas de poids publics et Artificial Analysis le classe comme propriétaire. Les modèles complets GLM-5.2 et GLM-5.3 comptent 753B paramètres : c\'est une charge de serveur multi-GPU, pas de PC domestique.**',
    snippetBlocks: [
      {
        type: 'one-sentence',
        text: 'Z.ai a publié GLM-5.2 sous licence MIT, les poids de GLM-5.3 sous une licence propre et GLM-5.3-Flash sous MIT, tandis que GLM-5.4 (23 novembre 2026) n\'avait pas de poids publics à cette mise à jour ; les modèles de 753B paramètres exigent des serveurs multi-GPU.',
      },
      {
        type: 'plain-terms',
        text: 'GLM est une famille de modèles d\'IA du laboratoire chinois Z.ai. Certaines versions se téléchargent et s\'exécutent sur vos propres serveurs ; la plus récente (GLM-5.4) ne s\'utilise que via Z.ai. Les grandes versions téléchargeables sont bien trop volumineuses pour un PC ordinaire.',
      },
    ],
    quickAnswerTop: {
      question: 'Quels modèles GLM puis-je télécharger, et tournent-ils à la maison ?',
      answer: 'GLM-5.2 (MIT), GLM-5.3 (GLM-5.3 License) et GLM-5.3-Flash (MIT) ont des poids sur Hugging Face ; GLM-5.4 non. GLM-5.2 et GLM-5.3 comptent 753B paramètres au total (environ 40B actifs par jeton, selon Artificial Analysis), donc même une version 4 bits demande environ 380 Go pour les seuls poids. GLM-5.3-Flash (320B au total, 18B actifs) est plus petit mais dépasse toujours une seule carte graphique grand public.',
      bullets: [
        'GLM-5.2 : licence MIT, poids publics, 753B paramètres',
        'GLM-5.3 : poids publics, licence propre GLM-5.3 License',
        'GLM-5.3-Flash : licence MIT, 320B au total / 18B actifs',
        'GLM-5.4 : publié le 23 novembre 2026, sans poids publics',
        'Contexte de 1M de jetons pour GLM-5.2, GLM-5.3 et GLM-5.4',
      ],
      updatedDate: '2026-12-11',
    },
    toc: [
      {
        label: 'Points clés',
        anchor: '#key-takeaways',
      },
      {
        label: 'Quels modèles GLM ont des poids ouverts ?',
        anchor: '#what-is-glm-5-2',
      },
      {
        label: 'Benchmarks indépendants',
        anchor: '#independent-benchmarks',
      },
      {
        label: 'Chiffres de Z.ai',
        anchor: '#claimed-numbers',
      },
      {
        label: 'Peut-on l\'exécuter à la maison ?',
        anchor: '#run-at-home',
      },
      {
        label: 'Auto-hébergé ou API Z.ai',
        anchor: '#data-path',
      },
      {
        label: 'Tarifs',
        anchor: '#pricing',
      },
      {
        label: 'Faut-il utiliser GLM ?',
        anchor: '#decision',
      },
      {
        label: 'Contexte régional',
        anchor: '#regional-context',
      },
      {
        label: 'Erreurs courantes',
        anchor: '#common-mistakes',
      },
      {
        label: 'Lectures associées',
        anchor: '#related-reading',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: 'Sources',
        anchor: '#sources',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**L\'ouverture dépend de la version.** GLM-5.2 est sous MIT, GLM-5.3 sous la licence propre GLM-5.3 License, GLM-5.3-Flash sous MIT, et GLM-5.4 n\'a pas de poids publics ([fiches Hugging Face](https://huggingface.co/zai-org/GLM-5.2) ; [Artificial Analysis](https://artificialanalysis.ai/models/glm-5-4)).',
          '**GLM-5.4 est le plus récent, et il n\'est pas téléchargeable.** Z.ai l\'a annoncé le 23 novembre 2026 comme son premier modèle phare Loop Transformer et dit prévoir l\'ouverture des poids après renforcement de la sécurité, sans date (selon LetsDataScience).',
          '**Sur l\'indice actuel d\'Artificial Analysis (v5.0.2), GLM-5.3 (Max) obtient 32 et le GLM-5.4 (Max), propriétaire, 42.** Kimi K3.1 Pro obtient 47 dans la liste des poids ouverts. Les scores de l\'ancien indice v4.1 ne sont pas comparables.',
          '**Les modèles de 753B relèvent des serveurs.** Les seuls poids pèsent environ 1,5 To en 16 bits, 753 Go en 8 bits et environ 380 Go en 4 bits (calcul maison, cache KV exclu).',
          '**Les tableaux de benchmarks de Z.ai sont déclaratifs.** Commencez par les résultats indépendants et testez sur vos propres tâches.',
          '**Auto-hébergement et API hébergée sont deux chemins de données distincts.** Des poids auto-hébergés tournent sur votre infrastructure ; l\'API de Z.ai est un service tiers à évaluer comme n\'importe quel autre.',
        ],
      },
      whatIsGlm52: {
        id: 'what-is-glm-5-2',
        title: 'Quels modèles GLM ont des poids ouverts ?',
        content: [
          '**Trois des quatre versions GLM-5.x depuis juin 2026 ont des poids publics, chacune avec ses propres conditions.** Le tableau résume les fiches de modèles et les pages d\'Artificial Analysis.',
        ],
        columns: [
          'Modèle',
          'Poids',
          'Licence',
          'Taille',
        ],
        rows: [
          {
            'Modèle': 'GLM-5.2 (2026-06-13)',
            Poids: 'Publics, Hugging Face',
            Licence: 'MIT',
            Taille: '753B au total',
          },
          {
            'Modèle': 'GLM-5.3 (API 2026-08-14)',
            Poids: 'Publics (2026-08-29)',
            Licence: 'GLM-5.3 License',
            Taille: '753B / 40B actifs',
          },
          {
            'Modèle': 'GLM-5.3-Flash (2026-08-26)',
            Poids: 'Publics, Hugging Face',
            Licence: 'MIT',
            Taille: '320B / 18B actifs',
          },
          {
            'Modèle': 'GLM-5.4 (2026-11-23)',
            Poids: 'Non publiés',
            Licence: 'Propriétaire (AA)',
            Taille: 'Non communiquée',
          },
        ],
        note: 'Sources : fiches Hugging Face de GLM-5.2, GLM-5.3 et GLM-5.3-Flash ; pages de modèle d\'Artificial Analysis pour GLM-5.3 et GLM-5.4 ; Gigazine pour la date des poids de GLM-5.3 ; MarkTechPost pour la date de Flash. « AA » = Artificial Analysis. Le compte rendu de Gigazine sur la sortie de GLM-5.3 indique 744B paramètres au total ; les métadonnées de la fiche Hugging Face indiquent 753B, chiffre que cette page utilise.',
        items: [
          '**GLM-5.2 :** licence MIT (« no regional limits » selon sa fiche), contexte de 1M de jetons. La fiche demande vLLM 0.23.0 ou plus récent, ou SGLang 0.5.13.post1 ou plus récent.',
          '**GLM-5.3 :** même taille de 753B que GLM-5.2 selon la fiche ; la fiche de Z.ai annonce de forts gains de post-entraînement sur les benchmarks de code et d\'agents. Son fichier de licence est la « GLM-5.3 License » propre.',
          '**GLM-5.3-Flash :** 320B au total et 18B de paramètres actifs sous MIT, selon sa fiche.',
          '**GLM-5.4 :** contexte de 1M de jetons et sortie maximale de 128K selon la documentation de Z.ai ; accessible aux abonnés du GLM Coding Plan. Taille non communiquée.',
        ],
      },
      independentBenchmarks: {
        id: 'independent-benchmarks',
        title: 'Quel niveau ? D\'abord les benchmarks indépendants',
        content: [
          '**Sur l\'Artificial Analysis Intelligence Index v5.0.2, le meilleur modèle à poids ouverts listé est Kimi K3.1 Pro (47) ; GLM-5.3 (Max) obtient 32 et le GLM-5.4 (Max), propriétaire, 42.** Selon Artificial Analysis, GLM-5.2 était le meilleur modèle à poids ouverts à son lancement en juin 2026 sur l\'ancienne version de l\'indice ; sa page actuelle n\'affiche pas de score v5 et le marque comme obsolète au profit de versions GLM plus récentes.',
        ],
        columns: [
          'Modèle',
          'Indice v5.0.2',
          'Poids',
        ],
        rows: [
          {
            'Modèle': 'Kimi K3.1 Pro',
            'Indice v5.0.2': '47',
            Poids: 'Publics',
          },
          {
            'Modèle': 'GLM-5.4 (Max)',
            'Indice v5.0.2': '42',
            Poids: 'Non publiés',
          },
          {
            'Modèle': 'Amazon Ergo',
            'Indice v5.0.2': '38',
            Poids: 'Publics',
          },
          {
            'Modèle': 'Tencent Hy4',
            'Indice v5.0.2': '35',
            Poids: 'Publics',
          },
          {
            'Modèle': 'Ling 3.2 Flash',
            'Indice v5.0.2': '33',
            Poids: 'Publics',
          },
          {
            'Modèle': 'GLM-5.3 (Max)',
            'Indice v5.0.2': '32',
            Poids: 'Publics',
          },
          {
            'Modèle': 'DeepSeek V4.1 Flash 1017 (Max)',
            'Indice v5.0.2': '32',
            Poids: 'Publics',
          },
        ],
        note: 'Source : liste des poids ouverts et pages de modèle GLM-5.3 / GLM-5.4 d\'Artificial Analysis (indice v5.0.2). Les sources divergent sur des détails : un article sur le lancement de v5 donnait 46 à Kimi K3.1 Pro avec des poids non publiés, tandis que la liste actuelle affiche 47 avec des poids sur Hugging Face. v5 repose largement sur des jeux de test privés ; les scores v4.1 (par exemple GLM-5.2 à son lancement) ne sont donc pas comparables.',
      },
      claimedNumbers: {
        id: 'claimed-numbers',
        title: 'Les chiffres de Z.ai : à lire comme des données déclaratives',
        content: [
          '**La fiche de GLM-5.3 contient la comparaison de Z.ai avec GLM-5.2 ; nous n\'avons pas reproduit ces chiffres.**',
        ],
        items: [
          '**Annoncé par Z.ai, GLM-5.3 vs GLM-5.2 :** Terminal Bench 2.1 88.2 vs 81.0 ; Terminal Bench 3.0 28.3 vs 4.6 ; DeepSWE 66.9 vs 46.2 ; HLE avec outils 62.5 vs 54.7 (fiche de GLM-5.3).',
          '**Les benchmarks réalisés par l\'éditeur le favorisent.** Les scores d\'indices indépendants (tableau ci-dessus) sont un meilleur premier filtre ; pour votre cas d\'usage, testez vos propres prompts.',
          '**Nous n\'avons évalué aucun modèle GLM nous-mêmes.** Chaque chiffre de cette page est attribué à sa source.',
        ],
      },
      runAtHome: {
        id: 'run-at-home',
        title: 'Peut-on exécuter GLM à la maison ? La réalité matérielle',
        content: [
          '**Pas les modèles complets. « Poids ouverts » signifie que vous pouvez les télécharger, pas qu\'un ordinateur de bureau peut les charger.** La mémoire des poids est le nombre de paramètres multiplié par les octets par paramètre ; le cache KV et la surcharge du moteur s\'y ajoutent.',
        ],
        columns: [
          'Modèle',
          'FP16/BF16',
          '8 bits',
          '4 bits',
        ],
        rows: [
          {
            'Modèle': 'GLM-5.2 / 5.3 (753B)',
            'FP16/BF16': '~1,5 To',
            '8 bits': '~753 Go',
            '4 bits': '~380 Go',
          },
          {
            'Modèle': 'GLM-5.3-Flash (320B)',
            'FP16/BF16': '~640 Go',
            '8 bits': '~320 Go',
            '4 bits': '~160 Go',
          },
        ],
        note: 'Calcul maison à partir des nombres de paramètres des fiches Hugging Face (paramètres x octets par paramètre, poids seuls). Les versions réelles varient selon le format de quantification. Les modèles à mélange d\'experts doivent garder tous les experts en mémoire, même si seuls environ 40B (ou 18B) paramètres sont actifs par jeton (chiffres d\'après Artificial Analysis et MarkTechPost).',
        items: [
          '**Service :** les fiches documentent des voies via vLLM, SGLang, Transformers, KTransformers et Unsloth, avec des configurations multi-GPU ou multi-nœuds pour les modèles complets. Si vous lancez un serveur de test, liez-le à localhost ou définissez une clé d\'API ; un serveur de modèle sans authentification sur un port ouvert est utilisable par quiconque l\'atteint.',
          '**Des quantifications communautaires existent** (la fiche de GLM-5.3 compte 137 variantes quantifiées), mais la perte de qualité dépend de la version et nous n\'en avons testé aucune.',
          '**Options réalistes :** louer un serveur cloud multi-GPU, utiliser un modèle ouvert plus petit ou appeler une API hébergée. Voir [Exécuter des modèles 70B sur du matériel grand public](/fr/local-llms/70b-models-consumer-hardware), [GPU d\'occasion pour LLM locaux](/fr/local-llms/used-gpus-for-local-llms), le [guide matériel des LLM locaux](/fr/local-llms/local-llm-hardware-guide) et [Apple Silicon M5 pour LLM locaux](/fr/local-llms/apple-silicon-m5-local-llm).',
        ],
      },
      dataPath: {
        id: 'data-path',
        title: 'Poids auto-hébergés ou API Z.ai : où vont vos données',
        content: [
          '**Auto-hébergement et API hébergée sont deux chemins de données distincts.** Avec des poids téléchargés, les prompts sont traités sur des machines que vous exploitez ; avec l\'API de Z.ai, les prompts sont envoyés à Z.ai.',
        ],
        items: [
          '**Auto-hébergé :** l\'inférence tourne sur votre infrastructure, vos propres contrôles de sécurité, de journalisation et d\'accès s\'appliquent.',
          '**API Z.ai :** un service tiers. Lisez les conditions et la documentation de confidentialité de Z.ai sur le lieu de traitement et la durée de conservation des données ; TechTimes (17 juin 2026) a signalé des questions de résidence des données sur cette voie.',
          '**GLM-5.4 :** à cette mise à jour, disponible uniquement via les services de Z.ai ; l\'auto-hébergement n\'est donc pas possible.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Tarifs GLM',
        content: [
          '**Artificial Analysis liste l\'API de Z.ai à 1,40 USD par 1M de jetons d\'entrée et 4,40 USD par 1M de jetons de sortie pour GLM-5.2, et les mêmes tarifs pour GLM-5.4** (USD tel que listé, non converti). Il indique aussi un tarif mixte de 0,90 USD par 1M de jetons pour un ratio 7:2:1 (succès de cache/entrée/sortie). Consultez la page tarifaire de Z.ai avant de budgéter et estimez le coût sur votre propre charge.',
        ],
      },
      decision: {
        id: 'decision',
        title: 'Faut-il utiliser GLM ?',
        decisionBlock: {
          title: 'Guide de décision GLM',
          localIf: [
            'Vous voulez des poids que vous pouvez inspecter et exécuter dans votre propre infrastructure, et disposez de capacité multi-GPU',
            'Les conditions MIT (GLM-5.2, GLM-5.3-Flash) vous conviennent, ou vous avez lu la GLM-5.3 License et elle correspond à votre situation',
            'Vous voulez auto-héberger un GLM plus petit (GLM-5.3-Flash, 320B au total / 18B actifs)',
          ],
          cloudIf: [
            'Vous voulez GLM-5.4 : il n\'a pas de poids publics, donc cela implique le service hébergé de Z.ai',
            'Vous ne pouvez pas mettre en place du matériel multi-GPU',
            'Vous voulez le meilleur score à poids ouverts : Kimi K3.1 Pro mène la liste ouverte d\'Artificial Analysis',
          ],
          quick: [
            'Choisissez d\'abord selon les conditions (MIT, licence propre ou aucun poids), puis selon le matériel, puis testez sur vos propres tâches.',
          ],
        },
      },
      regionalContext: {
        id: 'regional-context',
        title: 'Contexte régional',
        content: [
          '**UE / RGPD :** l\'inférence auto-hébergée garde le traitement sur une infrastructure que vous contrôlez ; utiliser l\'API de Z.ai fait de Z.ai un sous-traitant ou destinataire à évaluer. Cette page ne constitue pas un conseil juridique.',
          '**Japon (METI) :** consignez la version du modèle, la licence (MIT ou GLM-5.3 License) et le chemin d\'inférence (poids auto-hébergés ou API Z.ai) dans votre documentation de gouvernance de l\'IA.',
          '**Modèle d\'origine chinoise :** la question de conformité dépend du chemin de déploiement et de vos propres obligations, pas du nom du modèle. Vérifiez le texte de la licence et les conditions de l\'API de Z.ai.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erreurs courantes',
        items: [
          '**Traiter tous les GLM-5.x comme MIT.** Seuls GLM-5.2 et GLM-5.3-Flash sont sous MIT ; GLM-5.3 a sa propre licence.',
          '**Supposer que GLM-5.4 est téléchargeable.** Z.ai n\'a pas publié ses poids.',
          '**Comparer des scores de versions d\'indice différentes.** Les chiffres v4.1 et v5.0.2 ne sont pas comparables.',
          '**Dimensionner le matériel d\'après les paramètres actifs.** Tous les experts doivent tenir en mémoire, pas seulement les ~40B actifs.',
          '**Laisser un serveur de test exposé.** Un serveur d\'inférence sans authentification sur un port public est ouvert à quiconque le trouve.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Exécuter des modèles 70B sur du matériel grand public](/fr/local-llms/70b-models-consumer-hardware) — ce que les grands modèles locaux exigent de votre matériel.',
          '[GPU d\'occasion pour LLM locaux](/fr/local-llms/used-gpus-for-local-llms) — options de GPU quand il faut une vraie capacité d\'inférence.',
          '[Guide matériel des LLM locaux](/fr/local-llms/local-llm-hardware-guide) — adapter son matériel à la classe de modèle visée.',
          '[Apple Silicon M5 pour LLM locaux](/fr/local-llms/apple-silicon-m5-local-llm) — options de mémoire unifiée pour les grands modèles.',
          '[Mises à jour des modèles LLM locaux 2026](/fr/local-llms/local-llm-model-updates-2026) — publications de poids ouverts suivies cette année.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'GLM-5.4 a-t-il des poids ouverts ?',
            a: 'Pas à cette mise à jour. Z.ai a lancé GLM-5.4 le 23 novembre 2026 via son Coding Plan, Artificial Analysis le liste comme propriétaire sans poids publics, et LetsDataScience rapporte que Z.ai prévoit de l\'ouvrir après renforcement de la sécurité, sans date.',
          },
          {
            q: 'Quelle est la licence de GLM-5.2, GLM-5.3 et GLM-5.3-Flash ?',
            a: 'GLM-5.2 et GLM-5.3-Flash affichent MIT sur Hugging Face. GLM-5.3 utilise la « GLM-5.3 License », qui accorde des droits de distribution, de sous-licence et de vente de copies et ajoute une condition : les fournisseurs de modèle en tant que service dont le chiffre d\'affaires cumulé dépasse 10 milliards de dollars sur 12 mois consécutifs doivent passer la revue de sécurité de Z.ai. Lisez vous-même le fichier de licence avant tout usage commercial.',
          },
          {
            q: 'Puis-je exécuter GLM-5.2 ou GLM-5.3 sur un PC ou un Mac ordinaire ?',
            a: 'Non. Les deux comptent 753B paramètres ; les seuls poids pèsent environ 380 Go en 4 bits selon notre calcul, avant le cache KV. GLM-5.3-Flash (320B) demande environ 160 Go en 4 bits. Ce sont des charges de serveur multi-GPU ou à grande mémoire.',
          },
          {
            q: 'Quel modèle à poids ouverts a le meilleur score actuellement ?',
            a: 'Sur l\'Artificial Analysis Intelligence Index v5.0.2, Kimi K3.1 Pro (47) mène sa liste à poids ouverts ; GLM-5.3 (Max) obtient 32. Un article sur le lancement de v5 donnait 46 à Kimi K3.1 Pro avec des poids non publiés ; consultez donc la page à jour.',
          },
          {
            q: 'Les benchmarks de Z.ai sont-ils fiables ?',
            a: 'Ce sont des données déclaratives. La fiche de GLM-5.3 le compare à GLM-5.2 (par exemple Terminal Bench 3.0, 28.3 vs 4.6), mais nous n\'avons reproduit aucun chiffre. Privilégiez les indices indépendants et testez sur vos tâches.',
          },
          {
            q: 'Est-il sûr d\'envoyer des données à l\'API de Z.ai ?',
            a: 'C\'est un service tiers : évaluez-le comme toute API cloud, lisez les conditions et la documentation de confidentialité de Z.ai, vérifiez où les données sont traitées et décidez de ce que vous pouvez envoyer. Des poids auto-hébergés évitent cette voie mais demandent vos propres contrôles de sécurité.',
          },
          {
            q: 'Combien coûte l\'API GLM ?',
            a: 'Artificial Analysis liste 1,40 USD par 1M de jetons d\'entrée et 4,40 USD par 1M de jetons de sortie pour GLM-5.2 et GLM-5.4 (USD tel que listé). Vérifiez sur la page tarifaire de Z.ai avant de budgéter.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          'Z.ai. GLM-5.2 model card (Hugging Face). [huggingface.co/zai-org/GLM-5.2](https://huggingface.co/zai-org/GLM-5.2) — Fiche de GLM-5.2 : licence MIT, 753B paramètres, contexte de 1M, prérequis de service.',
          'Z.ai. GLM-5.3 model card (Hugging Face). [huggingface.co/zai-org/GLM-5.3](https://huggingface.co/zai-org/GLM-5.3) — Fiche de GLM-5.3 : taille, comparaison avec GLM-5.2 annoncée par Z.ai, voies de service.',
          'Z.ai. GLM-5.3 License (Hugging Face). [huggingface.co/zai-org/GLM-5.3/blob/main/LICENSE](https://huggingface.co/zai-org/GLM-5.3/blob/main/LICENSE) — Fichier de licence de GLM-5.3 : conditions de la « GLM-5.3 License ».',
          'Z.ai. GLM-5.3-Flash model card (Hugging Face). [huggingface.co/zai-org/GLM-5.3-Flash](https://huggingface.co/zai-org/GLM-5.3-Flash) — Fiche de GLM-5.3-Flash : licence MIT, 320B au total / 18B actifs.',
          'Artificial Analysis. Open-weights models comparison. [artificialanalysis.ai/models/open-source](https://artificialanalysis.ai/models/open-source) — Liste des poids ouverts sur l\'indice v5.0.2.',
          'Artificial Analysis. GLM-5.3. [artificialanalysis.ai/models/glm-5-3](https://artificialanalysis.ai/models/glm-5-3) — Page de GLM-5.3 : score de l\'indice v5.0.2, 753B/40B actifs, licence, tarifs.',
          'Artificial Analysis. GLM-5.4. [artificialanalysis.ai/models/glm-5-4](https://artificialanalysis.ai/models/glm-5-4) — Page de GLM-5.4 : scores de l\'indice v5.0.2, statut propriétaire, tarifs.',
          'Z.ai. GLM-5.4 documentation. [docs.z.ai/guides/llm/glm-5.4](https://docs.z.ai/guides/llm/glm-5.4) — Documentation de GLM-5.4 : disponibilité via Coding Plan, contexte de 1M, sortie de 128K.',
          'LetsDataScience. Z.ai Launches GLM-5.4, Its First Loop Transformer Flagship. [letsdatascience.com/news/zai-launches-glm-54-its-first-loop-transformer-flagship-7b50e4c7](https://letsdatascience.com/news/zai-launches-glm-54-its-first-loop-transformer-flagship-7b50e4c7) — Couverture du lancement de GLM-5.4 : sortie le 23 novembre 2026, projet pour les poids.',
          'Gigazine. GLM-5.3 open-weights release. [gigazine.net/gsc_news/en/20260829-glm-5-3-open/](https://gigazine.net/gsc_news/en/20260829-glm-5-3-open/) — Date de publication des poids de GLM-5.3 (29 août 2026).',
          'MarkTechPost. (2026, August 26). Z.ai Releases GLM-5.3-Flash. [www.marktechpost.com/2026/08/26/z-ai-releases-glm-5-3-flash-a-320b-a18b-natively-multimodal-moe-with-a-1m-token-context/](https://www.marktechpost.com/2026/08/26/z-ai-releases-glm-5-3-flash-a-320b-a18b-natively-multimodal-moe-with-a-1m-token-context/) — Publication de GLM-5.3-Flash (26 août 2026).',
          'Trending Topics. Artificial Analysis Index v5 and open-weight models. [www.trendingtopics.eu/artificial-analysis-index-v5-open-weight-models/](https://www.trendingtopics.eu/artificial-analysis-index-v5-open-weight-models/) — Couverture du lancement de l\'indice v5 : jeux de test privés, variations de scores.',
          'TechTimes. (2026, June 17). GLM-5.2 open weights live. [www.techtimes.com/articles/318543/20260617/glm-52-open-weights-live-top-coding-benchmark-api-use-carries-china-data-risk.htm](https://www.techtimes.com/articles/318543/20260617/glm-52-open-weights-live-top-coding-benchmark-api-use-carries-china-data-risk.htm) — Couverture du lancement de GLM-5.2 : résidence des données sur la voie API.',
        ],
      },
    },
  },
  ja: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    last_full_refresh: '2026-12-11',
    designSkin: 'hub',
    theme: 'Best Models',
    heroImage: '/images/glm-5-2-open-weights-frontier-2026-overview-hero-ja.webp',
    title: '2026年のGLM-5.2・GLM-5.3・GLM-5.4：Z.aiのどのモデルがオープンウェイトか、実行に何が必要か',
    seoTitle: 'GLM-5.2〜5.4：Z.aiのオープンウェイトとライセンス',
    intro: 'Z.ai（旧Zhipu AI）は2026年6月以降、GLM-5系モデルを4つ公開しましたが、公開の度合いは異なります。GLM-5.2（MITライセンス）とGLM-5.3-Flash（MIT）は重みが公開され、GLM-5.3は独自ライセンスで重みが公開され、最新のフラッグシップGLM-5.4（2026年11月23日）は今回の更新時点で重みが公開されていません。このページは各モデルの公開日、ライセンス、サイズ、重みの実行条件を整理し、第三者のベンチマーク結果とZ.ai自身の発表値を分け、ダウンロード可能な大型モデルでも一般的な自宅PCでは動かない理由を説明します。',
    metaDescription: 'GLM-5.2と5.3の重みは公開（MITと独自ライセンス）、GLM-5.4は非公開。サイズ、ライセンス、第三者スコア、必要なハードウェアを比較します。',
    twitterDescription: 'GLM-5.2はMIT、GLM-5.3は重み公開で独自ライセンス、GLM-5.4は重み未公開。各モデルのサイズ、ベンチマーク、必要ハードウェア。',
    publishDate: '2026-06-28',
    dateModified: '2026-12-11',
    readTime: '8分で読める',
    educationalLevel: 'Intermediate',
    audience: 'Developers and teams evaluating open-weights LLMs for self-hosting',
    primaryTerm: 'GLM-5.2',
    targetKeywords: [
      'GLM-5.2',
      'GLM-5.3',
      'GLM-5.4',
      'GLM オープンウェイト',
      'GLM-5.3 ライセンス',
      'GLM-5.3-Flash',
      'GLM セルフホスト',
    ],
    leadAnswerBlock: '**GLM-5.2（2026年6月13日、MITライセンス）とGLM-5.3-Flash（MIT）は重みが公開されています。GLM-5.3は独自の「GLM-5.3 License」で重みが公開され、非常に大規模なモデル・アズ・ア・サービス事業者にはZ.aiのセキュリティ審査が条件として加わります。GLM-5.4（2026年11月23日）は重みが公開されておらず、Artificial Analysisはプロプライエタリとして掲載しています。GLM-5.2とGLM-5.3の完全版は753Bパラメータで、自宅PCではなくマルチGPUサーバー向けの規模です。**',
    snippetBlocks: [
      {
        type: 'one-sentence',
        text: 'Z.aiはGLM-5.2をMIT、GLM-5.3の重みを独自ライセンス、GLM-5.3-FlashをMITで公開し、GLM-5.4（2026年11月23日）は今回の更新時点で重みが公開されていません。753BパラメータのモデルはマルチGPUサーバーが必要です。',
      },
      {
        type: 'plain-terms',
        text: 'GLMは中国のZ.aiが開発したAIモデルのシリーズです。自分のサーバーにダウンロードして動かせる版もありますが、最新のGLM-5.4はZ.ai経由でしか使えません。ダウンロードできる大型版も、一般的なPCには大きすぎます。',
      },
    ],
    quickAnswerTop: {
      question: 'どのGLMモデルをダウンロードでき、自宅で動かせますか？',
      answer: 'GLM-5.2（MIT）、GLM-5.3（GLM-5.3 License）、GLM-5.3-Flash（MIT）はHugging Faceで重みが公開されており、GLM-5.4は公開されていません。GLM-5.2とGLM-5.3は総パラメータ753B（トークンあたり約40Bがアクティブ、Artificial Analysis掲載値）で、4ビット版でも重みだけで約380 GBが必要です。GLM-5.3-Flash（総320B、アクティブ18B）は小さいものの、1枚のコンシューマーGPUには収まりません。',
      bullets: [
        'GLM-5.2：MITライセンス、重み公開、753Bパラメータ',
        'GLM-5.3：重み公開、独自のGLM-5.3 License',
        'GLM-5.3-Flash：MITライセンス、総320B / アクティブ18B',
        'GLM-5.4：2026年11月23日公開、重みは未公開',
        'GLM-5.2、GLM-5.3、GLM-5.4は100万トークンのコンテキスト',
      ],
      updatedDate: '2026-12-11',
    },
    toc: [
      {
        label: '重要ポイント',
        anchor: '#key-takeaways',
      },
      {
        label: 'オープンウェイトのGLMモデルはどれか',
        anchor: '#what-is-glm-5-2',
      },
      {
        label: '第三者ベンチマーク',
        anchor: '#independent-benchmarks',
      },
      {
        label: 'Z.ai自身の数値',
        anchor: '#claimed-numbers',
      },
      {
        label: '自宅で動かせるか',
        anchor: '#run-at-home',
      },
      {
        label: 'セルフホストとZ.ai API',
        anchor: '#data-path',
      },
      {
        label: '料金',
        anchor: '#pricing',
      },
      {
        label: 'GLMを使うべきか',
        anchor: '#decision',
      },
      {
        label: '地域別の留意点',
        anchor: '#regional-context',
      },
      {
        label: 'よくある間違い',
        anchor: '#common-mistakes',
      },
      {
        label: '関連記事',
        anchor: '#related-reading',
      },
      {
        label: 'よくある質問',
        anchor: '#faq',
      },
      {
        label: '出典',
        anchor: '#sources',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**公開の度合いはバージョンごとに異なります。** GLM-5.2はMIT、GLM-5.3は独自のGLM-5.3 License、GLM-5.3-FlashはMIT、GLM-5.4は重みが非公開です（[Hugging Faceモデルカード](https://huggingface.co/zai-org/GLM-5.2)、[Artificial Analysis](https://artificialanalysis.ai/models/glm-5-4)）。',
          '**GLM-5.4は最新ですが、ダウンロードできません。** Z.aiは2026年11月23日に初のLoop Transformer採用フラッグシップとして発表し、安全性の強化後に重みを公開する計画としていますが、日付は示していません（LetsDataScience報道）。',
          '**現行のArtificial Analysisインデックス（v5.0.2）では、GLM-5.3（Max）が32、プロプライエタリのGLM-5.4（Max）が42です。** オープンウェイト一覧ではKimi K3.1 Proが47です。旧v4.1のスコアとは比較できません。',
          '**753Bモデルはサーバー級です。** 重みだけで16ビットなら約1.5 TB、8ビットなら753 GB、4ビットなら約380 GBです（当社の計算、KVキャッシュは含みません）。',
          '**Z.aiのベンチマーク表は自社発表の値です。** まず第三者の結果を見て、自分のタスクで確認してください。',
          '**セルフホストとホスト型APIはデータの経路が異なります。** セルフホストの重みは自社の基盤で動き、Z.ai APIは他のサービスと同様に評価すべき第三者サービスです。',
        ],
      },
      whatIsGlm52: {
        id: 'what-is-glm-5-2',
        title: 'オープンウェイトのGLMモデルはどれか',
        content: [
          '**2026年6月以降のGLM-5.x 4モデルのうち3つは重みが公開されていますが、条件はそれぞれ異なります。** 表はモデルカードとArtificial Analysisの掲載内容をまとめたものです。',
        ],
        columns: [
          'モデル',
          '重み',
          'ライセンス',
          'サイズ',
        ],
        rows: [
          {
            'モデル': 'GLM-5.2（2026-06-13）',
            '重み': '公開（Hugging Face）',
            'ライセンス': 'MIT',
            'サイズ': '総753B',
          },
          {
            'モデル': 'GLM-5.3（API 2026-08-14）',
            '重み': '公開（2026-08-29）',
            'ライセンス': 'GLM-5.3 License',
            'サイズ': '753B / アクティブ40B',
          },
          {
            'モデル': 'GLM-5.3-Flash（2026-08-26）',
            '重み': '公開（Hugging Face）',
            'ライセンス': 'MIT',
            'サイズ': '320B / アクティブ18B',
          },
          {
            'モデル': 'GLM-5.4（2026-11-23）',
            '重み': '未公開',
            'ライセンス': 'プロプライエタリ（AA）',
            'サイズ': '非公表',
          },
        ],
        note: '出典：GLM-5.2、GLM-5.3、GLM-5.3-FlashのHugging Faceモデルカード、GLM-5.3とGLM-5.4のArtificial Analysisモデルページ、GLM-5.3の重み公開日はGigazine、Flashの公開日はMarkTechPost。「AA」はArtificial Analysisの略。 GigazineのGLM-5.3公開に関する記事は総パラメータを744Bとしていますが、Hugging Faceモデルカードのメタデータは753Bで、このページはこちらを使用しています。',
        items: [
          '**GLM-5.2：** MITライセンス（モデルカードでは「no regional limits」）、100万トークンのコンテキスト。モデルカードはvLLM 0.23.0以降またはSGLang 0.5.13.post1以降を求めています。',
          '**GLM-5.3：** モデルカードによればGLM-5.2と同じ753B。Z.aiのカードはポストトレーニングによるコーディング・エージェント系ベンチマークの大幅な向上を報告しています。ライセンスは独自の「GLM-5.3 License」です。',
          '**GLM-5.3-Flash：** モデルカードによれば総320B、アクティブ18BパラメータでMIT。',
          '**GLM-5.4：** Z.aiのドキュメントでは100万トークンのコンテキスト、最大出力128K。GLM Coding Planの契約者が利用でき、サイズは非公表です。',
        ],
      },
      independentBenchmarks: {
        id: 'independent-benchmarks',
        title: '性能は？まず第三者ベンチマーク',
        content: [
          '**Artificial Analysis Intelligence Index v5.0.2で、掲載されているオープンウェイトの最上位はKimi K3.1 Pro（47）で、GLM-5.3（Max）は32、プロプライエタリのGLM-5.4（Max）は42です。** Artificial Analysisによれば、GLM-5.2は2026年6月の公開時に旧バージョンの指標でオープンウェイト首位でしたが、現在のページにはv5スコアがなく、新しいGLMに置き換えられた非推奨モデルとされています。',
        ],
        columns: [
          'モデル',
          'Index v5.0.2',
          '重み',
        ],
        rows: [
          {
            'モデル': 'Kimi K3.1 Pro',
            'Index v5.0.2': '47',
            '重み': '公開',
          },
          {
            'モデル': 'GLM-5.4（Max）',
            'Index v5.0.2': '42',
            '重み': '未公開',
          },
          {
            'モデル': 'Amazon Ergo',
            'Index v5.0.2': '38',
            '重み': '公開',
          },
          {
            'モデル': 'Tencent Hy4',
            'Index v5.0.2': '35',
            '重み': '公開',
          },
          {
            'モデル': 'Ling 3.2 Flash',
            'Index v5.0.2': '33',
            '重み': '公開',
          },
          {
            'モデル': 'GLM-5.3（Max）',
            'Index v5.0.2': '32',
            '重み': '公開',
          },
          {
            'モデル': 'DeepSeek V4.1 Flash 1017（Max）',
            'Index v5.0.2': '32',
            '重み': '公開',
          },
        ],
        note: '出典：Artificial Analysisのオープンウェイト一覧およびGLM-5.3 / GLM-5.4のモデルページ（Index v5.0.2）。詳細は情報源間で食い違いがあります。v5公開時の報道ではKimi K3.1 Proは46で重み未公開とされていましたが、現在のArtificial Analysisの一覧では47でHugging Faceに重みがあります。v5は主に非公開のテストセットを使うため、v4.1のスコア（公開時のGLM-5.2など）とは比較できません。',
      },
      claimedNumbers: {
        id: 'claimed-numbers',
        title: 'Z.ai自身の数値：自社発表として読む',
        content: [
          '**GLM-5.3のモデルカードにはZ.ai自身によるGLM-5.2との比較が載っていますが、当社はこれらの数値を再現していません。**',
        ],
        items: [
          '**Z.ai発表、GLM-5.3対GLM-5.2：** Terminal Bench 2.1は88.2対81.0、Terminal Bench 3.0は28.3対4.6、DeepSWEは66.9対46.2、ツール使用時のHLEは62.5対54.7（GLM-5.3モデルカード）。',
          '**提供元が自ら実行したベンチマークは提供元に有利になりがちです。** 第三者の指標スコア（上の表）をまず参照し、ご自身の用途では自分のプロンプトで確認してください。',
          '**当社はGLMモデルのベンチマークを自ら実施していません。** このページの数値はすべて出典に帰属します。',
        ],
      },
      runAtHome: {
        id: 'run-at-home',
        title: 'GLMを自宅で動かせるか：ハードウェアの現実',
        content: [
          '**完全版は動かせません。「オープンウェイト」はダウンロードできるという意味で、デスクトップに読み込めるという意味ではありません。** 重みのメモリ量は、パラメータ数×1パラメータあたりのバイト数で、これにKVキャッシュと実行時のオーバーヘッドが加わります。',
        ],
        columns: [
          'モデル',
          'FP16/BF16',
          '8ビット',
          '4ビット',
        ],
        rows: [
          {
            'モデル': 'GLM-5.2 / 5.3（753B）',
            'FP16/BF16': '約1.5 TB',
            '8ビット': '約753 GB',
            '4ビット': '約380 GB',
          },
          {
            'モデル': 'GLM-5.3-Flash（320B）',
            'FP16/BF16': '約640 GB',
            '8ビット': '約320 GB',
            '4ビット': '約160 GB',
          },
        ],
        note: 'Hugging Faceカードのパラメータ数からの当社計算（パラメータ数×1パラメータあたりのバイト数、重みのみ）。実際のビルドは量子化形式により異なります。Mixture-of-Expertsモデルは、トークンあたりのアクティブが約40B（または18B）でも（数値はArtificial AnalysisとMarkTechPostの掲載値）、すべてのエキスパートをメモリに保持する必要があります。',
        items: [
          '**実行方法：** モデルカードにはvLLM、SGLang、Transformers、KTransformers、Unslothの経路が記載され、完全版はマルチGPUまたはマルチノード構成が前提です。テスト用サーバーを立てる場合はlocalhostにバインドするかAPIキーを設定してください。認証のないモデルサーバーを開いたポートで動かすと、到達できる誰でも使えます。',
          '**コミュニティの量子化版があります**（GLM-5.3のカードでは137種）。ただし品質低下はビルドによって異なり、当社はどれも検証していません。',
          '**現実的な選択肢：** マルチGPUのクラウドサーバーを借りる、より小さなオープンモデルを使う、ホスト型APIを呼ぶ、のいずれかです。[70Bモデルをコンシューマーハードウェアで動かす](/ja/local-llms/70b-models-consumer-hardware)、[ローカルLLM向け中古GPU](/ja/local-llms/used-gpus-for-local-llms)、[ローカルLLMハードウェアガイド](/ja/local-llms/local-llm-hardware-guide)、[ローカルLLM向けApple Silicon M5](/ja/local-llms/apple-silicon-m5-local-llm)も参照してください。',
        ],
      },
      dataPath: {
        id: 'data-path',
        title: 'セルフホストの重みとZ.ai API：データの行き先',
        content: [
          '**セルフホストとホスト型APIはデータの経路が異なります。** ダウンロードした重みでは、プロンプトは自分が運用するマシンで処理され、Z.ai APIではプロンプトがZ.aiに送信されます。',
        ],
        items: [
          '**セルフホスト：** 推論は自社の基盤で実行され、自社のセキュリティ、ログ、アクセス制御が適用されます。',
          '**Z.ai API：** 第三者サービスです。データの処理場所と保存期間についてZ.aiの利用規約とプライバシー文書を確認してください。TechTimes（2026年6月17日）はこの経路でデータ所在地に関する留意点を指摘しています。',
          '**GLM-5.4：** 今回の更新時点ではZ.aiのサービス経由でのみ利用でき、セルフホストはできません。',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'GLMの料金',
        content: [
          '**Artificial Analysisは、Z.ai APIの料金をGLM-5.2で入力100万トークンあたり1.40ドル、出力100万トークンあたり4.40ドルと掲載し、GLM-5.4も同額としています**（掲載どおりの米ドル、換算なし）。キャッシュヒット/入力/出力が7:2:1の場合の混合レートは100万トークンあたり0.90ドルとされています。予算を立てる前にZ.aiの料金ページを確認し、自分のワークロードで費用を見積もってください。',
        ],
      },
      decision: {
        id: 'decision',
        title: 'GLMを使うべきか',
        decisionBlock: {
          title: 'GLM判断ガイド',
          localIf: [
            '中身を確認でき、自社基盤で動かせる重みが必要で、マルチGPUの容量がある',
            'MITの条件（GLM-5.2、GLM-5.3-Flash）で問題ない、またはGLM-5.3 Licenseを読んで自分の状況に合うと確認した',
            'より小さなGLMをセルフホストしたい（GLM-5.3-Flash、総320B / アクティブ18B）',
          ],
          cloudIf: [
            'GLM-5.4を使いたい：重みが公開されていないため、Z.aiのホスト型サービスを使うことになります',
            'マルチGPUハードウェアを用意できない',
            'オープンウェイトで最高のインデックススコアが必要：Artificial AnalysisのオープンウェイトではKimi K3.1 Proが首位です',
          ],
          quick: [
            'まず条件（MIT、独自ライセンス、重みなし）で選び、次にハードウェア、最後に自分のタスクで検証してください。',
          ],
        },
      },
      regionalContext: {
        id: 'regional-context',
        title: '地域別の留意点',
        content: [
          '**日本（METI）：** AIガバナンス文書に、モデルのバージョン、ライセンス（MITまたはGLM-5.3 License）、推論経路（セルフホストの重みかZ.ai APIか）を記録してください。経済産業省のAI事業者ガイドラインに沿った文書化に役立ちます。',
          '**アジア太平洋・その他：** 自社基盤で処理するか、Z.ai APIにデータを送るかで、データ越境や委託先管理の検討事項が変わります。本ページは法的助言ではありません。',
          '**中国発のモデル：** コンプライアンス上の論点は、モデル名ではなく導入経路と自社の義務で決まります。ライセンス本文とZ.ai APIの規約を確認してください。',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'よくある間違い',
        items: [
          '**GLM-5.xをすべてMITと思い込む。** MITはGLM-5.2とGLM-5.3-Flashのみで、GLM-5.3は独自ライセンスです。',
          '**GLM-5.4をダウンロードできると思い込む。** Z.aiは重みを公開していません。',
          '**異なるインデックス版のスコアを比較する。** v4.1とv5.0.2の数値は比較できません。',
          '**アクティブパラメータでハードウェアを見積もる。** 約40Bのアクティブ分だけでなく、すべてのエキスパートがメモリに載る必要があります。',
          '**テスト用サーバーを公開したままにする。** 認証のない推論サーバーを公開ポートで動かすと、見つけた誰にでも使われます。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[70Bモデルをコンシューマーハードウェアで動かす](/ja/local-llms/70b-models-consumer-hardware) — 大型ローカルモデルがハードウェアに求める条件。',
          '[ローカルLLM向け中古GPU](/ja/local-llms/used-gpus-for-local-llms) — 実用的な推論容量が必要なときのGPUの選択肢。',
          '[ローカルLLMハードウェアガイド](/ja/local-llms/local-llm-hardware-guide) — 動かしたいモデル規模に合わせたハードウェア選び。',
          '[ローカルLLM向けApple Silicon M5](/ja/local-llms/apple-silicon-m5-local-llm) — 大型モデル向けのユニファイドメモリの選択肢。',
          '[ローカルLLMモデル更新情報 2026](/ja/local-llms/local-llm-model-updates-2026) — 今年追跡したオープンウェイトの公開一覧。',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'GLM-5.4の重みは公開されていますか？',
            a: '今回の更新時点では公開されていません。Z.aiはGLM-5.4を2026年11月23日にCoding Plan経由で公開し、Artificial Analysisは重みなしのプロプライエタリとして掲載しています。LetsDataScienceは、Z.aiが安全性の強化後にオープンソース化する計画で、日付は示されていないと報じています。',
          },
          {
            q: 'GLM-5.2、GLM-5.3、GLM-5.3-Flashのライセンスは？',
            a: 'GLM-5.2とGLM-5.3-FlashはHugging FaceでMITと表示されています。GLM-5.3は独自の「GLM-5.3 License」で、複製物の配布、サブライセンス、販売の権利を与える一方、任意の連続12か月で総収益が100億米ドルを超えるモデル・アズ・ア・サービス事業者にはZ.aiのセキュリティ審査を通過する条件があります。商用利用の前にライセンスファイルをご自身で確認してください。',
          },
          {
            q: 'GLM-5.2やGLM-5.3は一般的なPCやMacで動きますか？',
            a: '動きません。どちらも753Bパラメータで、当社の計算では4ビットでも重みだけで約380 GBです（KVキャッシュは別）。GLM-5.3-Flash（320B）は4ビットで約160 GBが必要です。いずれもマルチGPUまたは大容量メモリのサーバー向けです。',
          },
          {
            q: '現在、オープンウェイトで最高スコアのモデルは？',
            a: 'Artificial Analysis Intelligence Index v5.0.2では、Kimi K3.1 Pro（47）がオープンウェイト一覧の首位で、GLM-5.3（Max）は32です。v5公開時の報道ではKimi K3.1 Proは46で重み未公開とされていたため、最新のページを確認してください。',
          },
          {
            q: 'Z.aiのベンチマーク値は信頼できますか？',
            a: '自社発表の値です。GLM-5.3のカードはGLM-5.2との比較（例：Terminal Bench 3.0で28.3対4.6）を載せていますが、当社はどの数値も再現していません。第三者の指標を優先し、自分のタスクで確認してください。',
          },
          {
            q: 'Z.ai APIにデータを送っても安全ですか？',
            a: '第三者サービスですので、他のクラウドAPIと同様に評価してください。Z.aiの利用規約とプライバシー文書を読み、データの処理場所を確認し、送ってよい情報を判断します。セルフホストの重みならこの経路を避けられますが、自社でのセキュリティ対策が必要です。',
          },
          {
            q: 'GLM APIの料金は？',
            a: 'Artificial Analysisは、GLM-5.2とGLM-5.4について入力100万トークンあたり1.40ドル、出力100万トークンあたり4.40ドル（掲載どおりの米ドル）としています。予算を立てる前にZ.aiの料金ページで確認してください。',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          'Z.ai. GLM-5.2 model card (Hugging Face). [huggingface.co/zai-org/GLM-5.2](https://huggingface.co/zai-org/GLM-5.2) — GLM-5.2モデルカード：MITライセンス、753Bパラメータ、100万コンテキスト、実行要件。',
          'Z.ai. GLM-5.3 model card (Hugging Face). [huggingface.co/zai-org/GLM-5.3](https://huggingface.co/zai-org/GLM-5.3) — GLM-5.3モデルカード：モデルサイズ、Z.ai発表のGLM-5.2との比較、実行経路。',
          'Z.ai. GLM-5.3 License (Hugging Face). [huggingface.co/zai-org/GLM-5.3/blob/main/LICENSE](https://huggingface.co/zai-org/GLM-5.3/blob/main/LICENSE) — GLM-5.3ライセンスファイル：「GLM-5.3 License」の条件。',
          'Z.ai. GLM-5.3-Flash model card (Hugging Face). [huggingface.co/zai-org/GLM-5.3-Flash](https://huggingface.co/zai-org/GLM-5.3-Flash) — GLM-5.3-Flashモデルカード：MITライセンス、総320B / アクティブ18B。',
          'Artificial Analysis. Open-weights models comparison. [artificialanalysis.ai/models/open-source](https://artificialanalysis.ai/models/open-source) — Index v5.0.2のオープンウェイト一覧。',
          'Artificial Analysis. GLM-5.3. [artificialanalysis.ai/models/glm-5-3](https://artificialanalysis.ai/models/glm-5-3) — GLM-5.3モデルページ：Index v5.0.2のスコア、753B/アクティブ40B、ライセンス、料金。',
          'Artificial Analysis. GLM-5.4. [artificialanalysis.ai/models/glm-5-4](https://artificialanalysis.ai/models/glm-5-4) — GLM-5.4モデルページ：Index v5.0.2のスコア、プロプライエタリの扱い、料金。',
          'Z.ai. GLM-5.4 documentation. [docs.z.ai/guides/llm/glm-5.4](https://docs.z.ai/guides/llm/glm-5.4) — GLM-5.4ドキュメント：Coding Planでの提供、100万コンテキスト、128K出力。',
          'LetsDataScience. Z.ai Launches GLM-5.4, Its First Loop Transformer Flagship. [letsdatascience.com/news/zai-launches-glm-54-its-first-loop-transformer-flagship-7b50e4c7](https://letsdatascience.com/news/zai-launches-glm-54-its-first-loop-transformer-flagship-7b50e4c7) — GLM-5.4公開報道：2026年11月23日の公開、重みに関する計画。',
          'Gigazine. GLM-5.3 open-weights release. [gigazine.net/gsc_news/en/20260829-glm-5-3-open/](https://gigazine.net/gsc_news/en/20260829-glm-5-3-open/) — GLM-5.3の重みの公開日（2026年8月29日）。',
          'MarkTechPost. (2026, August 26). Z.ai Releases GLM-5.3-Flash. [www.marktechpost.com/2026/08/26/z-ai-releases-glm-5-3-flash-a-320b-a18b-natively-multimodal-moe-with-a-1m-token-context/](https://www.marktechpost.com/2026/08/26/z-ai-releases-glm-5-3-flash-a-320b-a18b-natively-multimodal-moe-with-a-1m-token-context/) — GLM-5.3-Flashの公開（2026年8月26日）。',
          'Trending Topics. Artificial Analysis Index v5 and open-weight models. [www.trendingtopics.eu/artificial-analysis-index-v5-open-weight-models/](https://www.trendingtopics.eu/artificial-analysis-index-v5-open-weight-models/) — Index v5公開報道：非公開テストセット、スコアの変動。',
          'TechTimes. (2026, June 17). GLM-5.2 open weights live. [www.techtimes.com/articles/318543/20260617/glm-52-open-weights-live-top-coding-benchmark-api-use-carries-china-data-risk.htm](https://www.techtimes.com/articles/318543/20260617/glm-52-open-weights-live-top-coding-benchmark-api-use-carries-china-data-risk.htm) — GLM-5.2公開報道：API経路でのデータ所在地に関する留意点。',
        ],
      },
    },
  },
  ko: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    last_full_refresh: '2026-12-11',
    designSkin: 'hub',
    theme: 'Best Models',
    heroImage: '/images/glm-5-2-open-weights-frontier-2026-overview-hero-ko.webp',
    title: '2026년 GLM-5.2·GLM-5.3·GLM-5.4: Z.ai 모델 중 가중치가 공개된 것과 실행 조건',
    seoTitle: 'GLM-5.2~5.4: Z.ai 오픈 가중치와 라이선스',
    intro: 'Z.ai(구 Zhipu AI)는 2026년 6월 이후 GLM-5 모델 네 가지를 내놓았고 공개 정도는 서로 다릅니다. GLM-5.2(MIT 라이선스)와 GLM-5.3-Flash(MIT)는 가중치가 공개되어 있고, GLM-5.3은 자체 라이선스로 가중치가 공개되어 있으며, 최신 플래그십 GLM-5.4(2026년 11월 23일)는 이번 업데이트 시점에 가중치가 공개되지 않았습니다. 이 페이지는 모델별 출시일, 라이선스, 크기, 가중치 실행 조건을 정리하고, 독립 벤치마크 결과와 Z.ai 자체 발표를 구분하며, 내려받을 수 있는 대형 모델도 일반 가정용 PC에서 돌아가지 않는 이유를 설명합니다.',
    metaDescription: 'GLM-5.2와 5.3 가중치는 공개(MIT·자체 라이선스), GLM-5.4는 비공개. 크기, 라이선스, 독립 점수, 필요한 하드웨어를 비교합니다.',
    twitterDescription: 'GLM-5.2는 MIT, GLM-5.3은 가중치 공개·자체 라이선스, GLM-5.4는 가중치 미공개. 모델별 크기, 벤치마크, 하드웨어 요구.',
    publishDate: '2026-06-28',
    dateModified: '2026-12-11',
    readTime: '8분 읽기',
    educationalLevel: 'Intermediate',
    audience: 'Developers and teams evaluating open-weights LLMs for self-hosting',
    primaryTerm: 'GLM-5.2',
    targetKeywords: [
      'GLM-5.2',
      'GLM-5.3',
      'GLM-5.4',
      'GLM 오픈 가중치',
      'GLM-5.3 라이선스',
      'GLM-5.3-Flash',
      'GLM 셀프 호스팅',
    ],
    leadAnswerBlock: '**GLM-5.2(2026년 6월 13일, MIT 라이선스)와 GLM-5.3-Flash(MIT)는 가중치가 공개되어 있습니다. GLM-5.3은 자체 "GLM-5.3 License"로 가중치가 공개되며, 매우 큰 모델 서비스 제공업체에는 Z.ai의 보안 심사 조건이 붙습니다. GLM-5.4(2026년 11월 23일)는 가중치가 공개되지 않았고 Artificial Analysis는 이를 독점(proprietary) 모델로 분류합니다. GLM-5.2와 GLM-5.3의 전체 모델은 753B 파라미터로, 가정용 PC가 아니라 멀티 GPU 서버 규모입니다.**',
    snippetBlocks: [
      {
        type: 'one-sentence',
        text: 'Z.ai는 GLM-5.2를 MIT, GLM-5.3 가중치를 자체 라이선스, GLM-5.3-Flash를 MIT로 공개했고, GLM-5.4(2026년 11월 23일)는 이번 업데이트 시점에 가중치가 공개되지 않았습니다. 753B 파라미터 모델은 멀티 GPU 서버 하드웨어가 필요합니다.',
      },
      {
        type: 'plain-terms',
        text: 'GLM은 중국 연구소 Z.ai의 AI 모델 시리즈입니다. 일부 버전은 내려받아 자체 서버에서 실행할 수 있지만, 최신 GLM-5.4는 Z.ai를 통해서만 사용할 수 있습니다. 내려받을 수 있는 대형 버전도 일반 PC에는 너무 큽니다.',
      },
    ],
    quickAnswerTop: {
      question: '어떤 GLM 모델을 내려받을 수 있고, 집에서 실행할 수 있나요?',
      answer: 'GLM-5.2(MIT), GLM-5.3(GLM-5.3 License), GLM-5.3-Flash(MIT)는 Hugging Face에 가중치가 있고 GLM-5.4는 없습니다. GLM-5.2와 GLM-5.3은 총 753B 파라미터(토큰당 약 40B 활성, Artificial Analysis 기재)이며, 4비트 빌드도 가중치만 약 380 GB가 필요합니다. GLM-5.3-Flash(총 320B, 활성 18B)는 더 작지만 소비자용 GPU 한 장으로는 여전히 부족합니다.',
      bullets: [
        'GLM-5.2: MIT 라이선스, 가중치 공개, 753B 파라미터',
        'GLM-5.3: 가중치 공개, 자체 GLM-5.3 License',
        'GLM-5.3-Flash: MIT 라이선스, 총 320B / 활성 18B',
        'GLM-5.4: 2026년 11월 23일 출시, 가중치 미공개',
        'GLM-5.2, GLM-5.3, GLM-5.4는 100만 토큰 컨텍스트',
      ],
      updatedDate: '2026-12-11',
    },
    toc: [
      {
        label: '핵심 내용',
        anchor: '#key-takeaways',
      },
      {
        label: '어떤 GLM 모델이 오픈 가중치인가?',
        anchor: '#what-is-glm-5-2',
      },
      {
        label: '독립 벤치마크',
        anchor: '#independent-benchmarks',
      },
      {
        label: 'Z.ai 자체 수치',
        anchor: '#claimed-numbers',
      },
      {
        label: '집에서 실행할 수 있나?',
        anchor: '#run-at-home',
      },
      {
        label: '셀프 호스팅 vs Z.ai API',
        anchor: '#data-path',
      },
      {
        label: '가격',
        anchor: '#pricing',
      },
      {
        label: 'GLM을 써야 할까?',
        anchor: '#decision',
      },
      {
        label: '지역별 맥락',
        anchor: '#regional-context',
      },
      {
        label: '흔한 실수',
        anchor: '#common-mistakes',
      },
      {
        label: '관련 글',
        anchor: '#related-reading',
      },
      {
        label: '자주 묻는 질문',
        anchor: '#faq',
      },
      {
        label: '출처',
        anchor: '#sources',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**공개 정도는 버전마다 다릅니다.** GLM-5.2는 MIT, GLM-5.3은 자체 GLM-5.3 License, GLM-5.3-Flash는 MIT이며 GLM-5.4는 가중치가 공개되지 않았습니다([Hugging Face 모델 카드](https://huggingface.co/zai-org/GLM-5.2), [Artificial Analysis](https://artificialanalysis.ai/models/glm-5-4)).',
          '**GLM-5.4는 가장 최신이지만 내려받을 수 없습니다.** Z.ai는 2026년 11월 23일 첫 Loop Transformer 플래그십으로 발표했고, 안전성 강화 후 가중치를 공개할 계획이라고 밝혔으나 날짜는 없습니다(LetsDataScience 보도).',
          '**현재 Artificial Analysis 지수(v5.0.2)에서 GLM-5.3(Max)은 32점, 독점 모델 GLM-5.4(Max)는 42점입니다.** 오픈 가중치 목록에서는 Kimi K3.1 Pro가 47점입니다. 이전 v4.1 점수와는 비교할 수 없습니다.',
          '**753B 모델은 서버급입니다.** 가중치만 16비트로 약 1.5 TB, 8비트로 753 GB, 4비트로 약 380 GB입니다(자체 계산, KV 캐시 제외).',
          '**Z.ai의 벤치마크 표는 회사 발표 수치입니다.** 독립 결과를 먼저 보고 자신의 작업으로 다시 확인하십시오.',
          '**셀프 호스팅과 호스팅 API는 데이터 경로가 다릅니다.** 셀프 호스팅 가중치는 자체 인프라에서 실행되고, Z.ai API는 다른 서비스처럼 평가해야 하는 외부 서비스입니다.',
        ],
      },
      whatIsGlm52: {
        id: 'what-is-glm-5-2',
        title: '어떤 GLM 모델이 오픈 가중치인가?',
        content: [
          '**2026년 6월 이후 GLM-5.x 네 모델 중 세 개는 가중치가 공개되어 있으며 조건은 각각 다릅니다.** 표는 모델 카드와 Artificial Analysis 목록을 정리한 것입니다.',
        ],
        columns: [
          '모델',
          '가중치',
          '라이선스',
          '크기',
        ],
        rows: [
          {
            '모델': 'GLM-5.2 (2026-06-13)',
            '가중치': '공개, Hugging Face',
            '라이선스': 'MIT',
            '크기': '총 753B',
          },
          {
            '모델': 'GLM-5.3 (API 2026-08-14)',
            '가중치': '공개 (2026-08-29)',
            '라이선스': 'GLM-5.3 License',
            '크기': '753B / 활성 40B',
          },
          {
            '모델': 'GLM-5.3-Flash (2026-08-26)',
            '가중치': '공개, Hugging Face',
            '라이선스': 'MIT',
            '크기': '320B / 활성 18B',
          },
          {
            '모델': 'GLM-5.4 (2026-11-23)',
            '가중치': '미공개',
            '라이선스': '독점 (AA)',
            '크기': '비공개',
          },
        ],
        note: '출처: GLM-5.2, GLM-5.3, GLM-5.3-Flash의 Hugging Face 모델 카드, GLM-5.3과 GLM-5.4의 Artificial Analysis 모델 페이지, GLM-5.3 가중치 날짜는 Gigazine, Flash 출시일은 MarkTechPost. "AA"는 Artificial Analysis입니다. Gigazine의 GLM-5.3 공개 보도는 총 파라미터를 744B로 제시하지만, Hugging Face 모델 카드 메타데이터는 753B로 표기하며 이 페이지는 후자를 사용합니다.',
        items: [
          '**GLM-5.2:** MIT 라이선스(모델 카드에는 "no regional limits"), 100만 토큰 컨텍스트. 모델 카드는 vLLM 0.23.0 이상 또는 SGLang 0.5.13.post1 이상을 요구합니다.',
          '**GLM-5.3:** 모델 카드에 따르면 GLM-5.2와 같은 753B이며, Z.ai의 카드는 포스트 트레이닝으로 코딩·에이전트 벤치마크가 크게 향상되었다고 보고합니다. 라이선스 파일은 자체 "GLM-5.3 License"입니다.',
          '**GLM-5.3-Flash:** 모델 카드에 따르면 총 320B, 활성 18B 파라미터이며 MIT입니다.',
          '**GLM-5.4:** Z.ai 문서에 따르면 100만 토큰 컨텍스트와 최대 출력 128K이며 GLM Coding Plan 구독자가 사용할 수 있습니다. 크기는 비공개입니다.',
        ],
      },
      independentBenchmarks: {
        id: 'independent-benchmarks',
        title: '성능은? 독립 벤치마크 먼저',
        content: [
          '**Artificial Analysis Intelligence Index v5.0.2에서 목록의 최상위 오픈 가중치 모델은 Kimi K3.1 Pro(47)이며, GLM-5.3(Max)은 32, 독점 모델 GLM-5.4(Max)는 42입니다.** Artificial Analysis에 따르면 GLM-5.2는 2026년 6월 출시 때 이전 지수 버전에서 오픈 가중치 1위였으나, 현재 페이지에는 v5 점수가 없고 더 새로운 GLM 버전으로 대체된 지원 중단 모델로 표시됩니다.',
        ],
        columns: [
          '모델',
          '지수 v5.0.2',
          '가중치',
        ],
        rows: [
          {
            '모델': 'Kimi K3.1 Pro',
            '지수 v5.0.2': '47',
            '가중치': '공개',
          },
          {
            '모델': 'GLM-5.4 (Max)',
            '지수 v5.0.2': '42',
            '가중치': '미공개',
          },
          {
            '모델': 'Amazon Ergo',
            '지수 v5.0.2': '38',
            '가중치': '공개',
          },
          {
            '모델': 'Tencent Hy4',
            '지수 v5.0.2': '35',
            '가중치': '공개',
          },
          {
            '모델': 'Ling 3.2 Flash',
            '지수 v5.0.2': '33',
            '가중치': '공개',
          },
          {
            '모델': 'GLM-5.3 (Max)',
            '지수 v5.0.2': '32',
            '가중치': '공개',
          },
          {
            '모델': 'DeepSeek V4.1 Flash 1017 (Max)',
            '지수 v5.0.2': '32',
            '가중치': '공개',
          },
        ],
        note: '출처: Artificial Analysis 오픈 가중치 목록 및 GLM-5.3 / GLM-5.4 모델 페이지(지수 v5.0.2). 세부 사항은 출처마다 다릅니다. v5 출시 당시 보도는 Kimi K3.1 Pro를 46점, 가중치 미공개로 전했지만, 현재 Artificial Analysis 목록은 47점이며 Hugging Face에 가중치가 있습니다. v5는 대부분 비공개 테스트 세트를 사용하므로 v4.1 점수(예: 출시 당시 GLM-5.2)와 비교할 수 없습니다.',
      },
      claimedNumbers: {
        id: 'claimed-numbers',
        title: 'Z.ai 자체 수치: 회사 발표로 읽으십시오',
        content: [
          '**GLM-5.3 모델 카드에는 Z.ai가 직접 GLM-5.2와 비교한 결과가 있으며, 저희는 이 수치를 재현하지 않았습니다.**',
        ],
        items: [
          '**Z.ai 발표, GLM-5.3 대 GLM-5.2:** Terminal Bench 2.1은 88.2 대 81.0, Terminal Bench 3.0은 28.3 대 4.6, DeepSWE는 66.9 대 46.2, 도구 사용 HLE는 62.5 대 54.7(GLM-5.3 모델 카드).',
          '**제공자가 직접 실행한 벤치마크는 제공자에게 유리하기 쉽습니다.** 독립 지수 점수(위 표)가 더 나은 첫 필터이며, 자신의 용도에서는 직접 프롬프트로 시험하십시오.',
          '**저희는 어떤 GLM 모델도 직접 벤치마크하지 않았습니다.** 이 페이지의 모든 수치는 출처에 귀속됩니다.',
        ],
      },
      runAtHome: {
        id: 'run-at-home',
        title: 'GLM을 집에서 실행할 수 있나? 하드웨어 현실',
        content: [
          '**전체 모델은 불가능합니다. "오픈 가중치"는 내려받을 수 있다는 뜻이지 데스크톱에 올릴 수 있다는 뜻이 아닙니다.** 가중치 메모리는 파라미터 수에 파라미터당 바이트 수를 곱한 값이며, KV 캐시와 런타임 오버헤드가 추가됩니다.',
        ],
        columns: [
          '모델',
          'FP16/BF16',
          '8비트',
          '4비트',
        ],
        rows: [
          {
            '모델': 'GLM-5.2 / 5.3 (753B)',
            'FP16/BF16': '약 1.5 TB',
            '8비트': '약 753 GB',
            '4비트': '약 380 GB',
          },
          {
            '모델': 'GLM-5.3-Flash (320B)',
            'FP16/BF16': '약 640 GB',
            '8비트': '약 320 GB',
            '4비트': '약 160 GB',
          },
        ],
        note: 'Hugging Face 카드의 파라미터 수로 계산한 자체 수치입니다(파라미터 수 x 파라미터당 바이트, 가중치만). 실제 빌드는 양자화 형식에 따라 다릅니다. Mixture-of-Experts 모델은 토큰당 활성 파라미터가 약 40B(또는 18B, Artificial Analysis와 MarkTechPost 기재 수치)여도 모든 전문가를 메모리에 올려야 합니다.',
        items: [
          '**서빙:** 모델 카드에는 vLLM, SGLang, Transformers, KTransformers, Unsloth 경로가 문서화되어 있으며 전체 모델은 멀티 GPU 또는 멀티 노드 구성이 필요합니다. 테스트용 서버를 띄운다면 localhost에 바인딩하거나 API 키를 설정하십시오. 열린 포트의 인증 없는 모델 서버는 접근할 수 있는 누구나 사용할 수 있습니다.',
          '**커뮤니티 양자화 빌드가 있습니다**(GLM-5.3 카드에는 137개의 양자화 변형이 집계됨). 다만 품질 손실은 빌드마다 다르며 저희는 어느 것도 시험하지 않았습니다.',
          '**현실적인 선택지:** 멀티 GPU 클라우드 서버 임대, 더 작은 오픈 모델 사용, 호스팅 API 호출입니다. [소비자 하드웨어에서 70B 모델 실행](/ko/local-llms/70b-models-consumer-hardware), [로컬 LLM용 중고 GPU](/ko/local-llms/used-gpus-for-local-llms), [로컬 LLM 하드웨어 가이드](/ko/local-llms/local-llm-hardware-guide), [로컬 LLM용 Apple Silicon M5](/ko/local-llms/apple-silicon-m5-local-llm)를 참고하십시오.',
        ],
      },
      dataPath: {
        id: 'data-path',
        title: '셀프 호스팅 가중치 vs Z.ai API: 데이터가 가는 곳',
        content: [
          '**셀프 호스팅과 호스팅 API는 데이터 경로가 다릅니다.** 내려받은 가중치는 직접 운영하는 장비에서 프롬프트를 처리하고, Z.ai API는 프롬프트를 Z.ai로 보냅니다.',
        ],
        items: [
          '**셀프 호스팅:** 추론이 자체 인프라에서 실행되므로 자체 보안, 로깅, 접근 통제가 적용됩니다.',
          '**Z.ai API:** 외부 서비스입니다. 데이터 처리 위치와 보관 기간은 Z.ai의 약관과 개인정보 문서를 확인하십시오. TechTimes(2026년 6월 17일)는 이 경로의 데이터 상주 관련 고려 사항을 지적했습니다.',
          '**GLM-5.4:** 이번 업데이트 시점에는 Z.ai 서비스를 통해서만 사용할 수 있어 셀프 호스팅은 선택지가 아닙니다.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'GLM 가격',
        content: [
          '**Artificial Analysis는 Z.ai API를 GLM-5.2 기준 입력 100만 토큰당 1.40달러, 출력 100만 토큰당 4.40달러로 게시하며 GLM-5.4도 같은 요율입니다**(게시된 미국 달러 그대로, 환산하지 않음). 캐시 적중/입력/출력 비율 7:2:1일 때 혼합 요율은 100만 토큰당 0.90달러로 게시되어 있습니다. 예산을 세우기 전에 Z.ai 가격 페이지를 확인하고 자신의 작업량으로 비용을 추정하십시오.',
        ],
      },
      decision: {
        id: 'decision',
        title: 'GLM을 써야 할까?',
        decisionBlock: {
          title: 'GLM 선택 가이드',
          localIf: [
            '직접 살펴보고 자체 인프라에서 실행할 수 있는 가중치가 필요하며 멀티 GPU 용량이 있다',
            'MIT 조건(GLM-5.2, GLM-5.3-Flash)이 괜찮거나, GLM-5.3 License를 읽고 자신의 상황에 맞는다고 확인했다',
            '더 작은 GLM을 셀프 호스팅하고 싶다(GLM-5.3-Flash, 총 320B / 활성 18B)',
          ],
          cloudIf: [
            'GLM-5.4를 원한다: 가중치가 없으므로 Z.ai의 호스팅 서비스를 쓰게 됩니다',
            '멀티 GPU 하드웨어를 마련할 수 없다',
            '오픈 가중치 중 가장 높은 지수 점수가 필요하다: Artificial Analysis 오픈 목록에서는 Kimi K3.1 Pro가 앞섭니다',
          ],
          quick: [
            '먼저 조건(MIT, 자체 라이선스, 가중치 없음)으로 고르고, 다음에 하드웨어를 본 뒤, 자신의 작업으로 시험하십시오.',
          ],
        },
      },
      regionalContext: {
        id: 'regional-context',
        title: '지역별 맥락',
        content: [
          '**한국(PIPA / PIPC):** 개인정보를 처리한다면 셀프 호스팅은 직접 통제하는 인프라에서 처리하고, Z.ai API는 외부 서비스로 데이터를 보내므로 위탁·국외 이전 여부를 검토해야 합니다. 이 페이지는 법률 자문이 아닙니다.',
          '**일본(METI):** AI 거버넌스 문서에 모델 버전, 라이선스(MIT 또는 GLM-5.3 License), 추론 경로(셀프 호스팅 가중치 또는 Z.ai API)를 기록하십시오.',
          '**중국 출처 모델:** 컴플라이언스 쟁점은 모델 이름이 아니라 배포 경로와 자신의 의무에 달려 있습니다. 라이선스 본문과 Z.ai API 약관을 확인하십시오.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '흔한 실수',
        items: [
          '**모든 GLM-5.x를 MIT로 착각한다.** MIT는 GLM-5.2와 GLM-5.3-Flash뿐이며 GLM-5.3은 자체 라이선스입니다.',
          '**GLM-5.4를 내려받을 수 있다고 가정한다.** Z.ai는 가중치를 공개하지 않았습니다.',
          '**서로 다른 지수 버전의 점수를 비교한다.** v4.1과 v5.0.2 수치는 비교할 수 없습니다.',
          '**활성 파라미터로 하드웨어를 산정한다.** 약 40B 활성분만이 아니라 모든 전문가가 메모리에 들어가야 합니다.',
          '**테스트 서버를 노출해 둔다.** 공개 포트의 인증 없는 추론 서버는 찾아낸 누구에게나 열려 있습니다.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[소비자 하드웨어에서 70B 모델 실행](/ko/local-llms/70b-models-consumer-hardware) — 대형 로컬 모델이 하드웨어에 요구하는 것.',
          '[로컬 LLM용 중고 GPU](/ko/local-llms/used-gpus-for-local-llms) — 실제 추론 용량이 필요할 때의 GPU 선택지.',
          '[로컬 LLM 하드웨어 가이드](/ko/local-llms/local-llm-hardware-guide) — 실행하려는 모델 등급에 맞는 하드웨어 선택.',
          '[로컬 LLM용 Apple Silicon M5](/ko/local-llms/apple-silicon-m5-local-llm) — 더 큰 모델을 위한 통합 메모리 옵션.',
          '[로컬 LLM 모델 업데이트 2026](/ko/local-llms/local-llm-model-updates-2026) — 올해 추적한 오픈 가중치 출시.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'GLM-5.4는 오픈 가중치인가요?',
            a: '이번 업데이트 시점에는 아닙니다. Z.ai는 2026년 11월 23일 Coding Plan을 통해 GLM-5.4를 출시했고, Artificial Analysis는 가중치가 없는 독점 모델로 분류하며, LetsDataScience는 Z.ai가 안전성 강화 후 오픈소스로 공개할 계획이나 날짜는 밝히지 않았다고 전합니다.',
          },
          {
            q: 'GLM-5.2, GLM-5.3, GLM-5.3-Flash의 라이선스는 무엇인가요?',
            a: 'GLM-5.2와 GLM-5.3-Flash는 Hugging Face에 MIT로 표시되어 있습니다. GLM-5.3은 자체 "GLM-5.3 License"를 사용하며, 사본의 배포·서브라이선스·판매 권리를 부여하는 한편, 임의의 연속 12개월 동안 총수익이 100억 미국 달러를 넘는 모델 서비스 제공업체는 Z.ai의 보안 심사를 통과해야 한다는 조건이 있습니다. 상업적으로 사용하기 전에 라이선스 파일을 직접 읽어 보십시오.',
          },
          {
            q: '일반 PC나 Mac에서 GLM-5.2 또는 GLM-5.3을 실행할 수 있나요?',
            a: '아니요. 둘 다 753B 파라미터이며, 저희 계산으로는 4비트에서도 가중치만 약 380 GB입니다(KV 캐시 제외). GLM-5.3-Flash(320B)는 4비트에서 약 160 GB가 필요합니다. 모두 멀티 GPU 또는 대용량 메모리 서버급입니다.',
          },
          {
            q: '현재 점수가 가장 높은 오픈 가중치 모델은 무엇인가요?',
            a: 'Artificial Analysis Intelligence Index v5.0.2에서는 Kimi K3.1 Pro(47)가 오픈 가중치 목록 1위이며 GLM-5.3(Max)은 32입니다. v5 출시 당시 보도는 Kimi K3.1 Pro를 46점, 가중치 미공개로 전했으므로 최신 페이지를 확인하십시오.',
          },
          {
            q: 'Z.ai의 벤치마크 주장은 믿을 만한가요?',
            a: '회사 발표 수치입니다. GLM-5.3 카드는 GLM-5.2와의 비교(예: Terminal Bench 3.0에서 28.3 대 4.6)를 싣고 있지만, 저희는 어떤 수치도 재현하지 않았습니다. 독립 지수를 우선하고 자신의 작업으로 시험하십시오.',
          },
          {
            q: 'Z.ai API에 데이터를 보내도 안전한가요?',
            a: '외부 서비스이므로 다른 클라우드 API처럼 평가하십시오. Z.ai의 약관과 개인정보 문서를 읽고, 데이터가 어디서 처리되는지 확인하며, 보낼 수 있는 정보를 정하십시오. 셀프 호스팅 가중치는 이 경로를 피하지만 자체 보안 통제가 필요합니다.',
          },
          {
            q: 'GLM API 비용은 얼마인가요?',
            a: 'Artificial Analysis는 GLM-5.2와 GLM-5.4에 대해 입력 100만 토큰당 1.40달러, 출력 100만 토큰당 4.40달러(게시된 미국 달러)로 게시합니다. 예산을 세우기 전에 Z.ai 가격 페이지에서 확인하십시오.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          'Z.ai. GLM-5.2 model card (Hugging Face). [huggingface.co/zai-org/GLM-5.2](https://huggingface.co/zai-org/GLM-5.2) — GLM-5.2 모델 카드: MIT 라이선스, 753B 파라미터, 100만 컨텍스트, 서빙 요구 사항.',
          'Z.ai. GLM-5.3 model card (Hugging Face). [huggingface.co/zai-org/GLM-5.3](https://huggingface.co/zai-org/GLM-5.3) — GLM-5.3 모델 카드: 모델 크기, Z.ai가 보고한 GLM-5.2와의 비교, 서빙 경로.',
          'Z.ai. GLM-5.3 License (Hugging Face). [huggingface.co/zai-org/GLM-5.3/blob/main/LICENSE](https://huggingface.co/zai-org/GLM-5.3/blob/main/LICENSE) — GLM-5.3 라이선스 파일: "GLM-5.3 License" 조건.',
          'Z.ai. GLM-5.3-Flash model card (Hugging Face). [huggingface.co/zai-org/GLM-5.3-Flash](https://huggingface.co/zai-org/GLM-5.3-Flash) — GLM-5.3-Flash 모델 카드: MIT 라이선스, 총 320B / 활성 18B.',
          'Artificial Analysis. Open-weights models comparison. [artificialanalysis.ai/models/open-source](https://artificialanalysis.ai/models/open-source) — 지수 v5.0.2의 오픈 가중치 목록.',
          'Artificial Analysis. GLM-5.3. [artificialanalysis.ai/models/glm-5-3](https://artificialanalysis.ai/models/glm-5-3) — GLM-5.3 모델 페이지: 지수 v5.0.2 점수, 753B/활성 40B, 라이선스, 가격.',
          'Artificial Analysis. GLM-5.4. [artificialanalysis.ai/models/glm-5-4](https://artificialanalysis.ai/models/glm-5-4) — GLM-5.4 모델 페이지: 지수 v5.0.2 점수, 독점 상태, 가격.',
          'Z.ai. GLM-5.4 documentation. [docs.z.ai/guides/llm/glm-5.4](https://docs.z.ai/guides/llm/glm-5.4) — GLM-5.4 문서: Coding Plan 제공, 100만 컨텍스트, 128K 출력.',
          'LetsDataScience. Z.ai Launches GLM-5.4, Its First Loop Transformer Flagship. [letsdatascience.com/news/zai-launches-glm-54-its-first-loop-transformer-flagship-7b50e4c7](https://letsdatascience.com/news/zai-launches-glm-54-its-first-loop-transformer-flagship-7b50e4c7) — GLM-5.4 출시 보도: 2026년 11월 23일 출시, 가중치 계획.',
          'Gigazine. GLM-5.3 open-weights release. [gigazine.net/gsc_news/en/20260829-glm-5-3-open/](https://gigazine.net/gsc_news/en/20260829-glm-5-3-open/) — GLM-5.3 가중치 공개 날짜(2026년 8월 29일).',
          'MarkTechPost. (2026, August 26). Z.ai Releases GLM-5.3-Flash. [www.marktechpost.com/2026/08/26/z-ai-releases-glm-5-3-flash-a-320b-a18b-natively-multimodal-moe-with-a-1m-token-context/](https://www.marktechpost.com/2026/08/26/z-ai-releases-glm-5-3-flash-a-320b-a18b-natively-multimodal-moe-with-a-1m-token-context/) — GLM-5.3-Flash 출시(2026년 8월 26일).',
          'Trending Topics. Artificial Analysis Index v5 and open-weight models. [www.trendingtopics.eu/artificial-analysis-index-v5-open-weight-models/](https://www.trendingtopics.eu/artificial-analysis-index-v5-open-weight-models/) — 지수 v5 출시 보도: 비공개 테스트 세트, 점수 변화.',
          'TechTimes. (2026, June 17). GLM-5.2 open weights live. [www.techtimes.com/articles/318543/20260617/glm-52-open-weights-live-top-coding-benchmark-api-use-carries-china-data-risk.htm](https://www.techtimes.com/articles/318543/20260617/glm-52-open-weights-live-top-coding-benchmark-api-use-carries-china-data-risk.htm) — GLM-5.2 출시 보도: API 경로의 데이터 상주 관련 고려 사항.',
        ],
      },
    },
  },
  pt: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    last_full_refresh: '2026-12-11',
    designSkin: 'hub',
    theme: 'Best Models',
    heroImage: '/images/glm-5-2-open-weights-frontier-2026-overview-hero-pt.webp',
    title: 'GLM-5.2, GLM-5.3 e GLM-5.4 em 2026: quais modelos da Z.ai têm pesos abertos e o que eles exigem para rodar',
    seoTitle: 'GLM-5.2 a 5.4: pesos abertos e licenças da Z.ai em 2026',
    intro: 'A Z.ai (antes Zhipu AI) lançou quatro modelos GLM-5 desde junho de 2026, e a abertura deles varia: GLM-5.2 (licença MIT) e GLM-5.3-Flash (MIT) têm pesos públicos, o GLM-5.3 tem pesos públicos com licença própria, e o modelo principal mais recente, GLM-5.4 (23 de novembro de 2026), não tem nesta atualização. Esta página lista cada modelo com data, licença, tamanho e o que os pesos exigem, separa os resultados independentes dos divulgados pela Z.ai e explica por que nem os modelos baixáveis rodam em um PC doméstico.',
    metaDescription: 'Os pesos do GLM-5.2 e do 5.3 são públicos (MIT e licença própria); os do GLM-5.4, não. Tamanhos, licenças, pontuações independentes e hardware necessário.',
    twitterDescription: 'GLM-5.2: MIT. GLM-5.3: pesos públicos, licença própria. GLM-5.4: sem pesos públicos ainda. Tamanhos, benchmarks e hardware de cada modelo da Z.ai.',
    publishDate: '2026-06-28',
    dateModified: '2026-12-11',
    readTime: '8 min de leitura',
    educationalLevel: 'Intermediate',
    audience: 'Developers and teams evaluating open-weights LLMs for self-hosting',
    primaryTerm: 'GLM-5.2',
    targetKeywords: [
      'GLM-5.2',
      'GLM-5.3',
      'GLM-5.4',
      'GLM pesos abertos',
      'licença GLM-5.3',
      'GLM-5.3-Flash',
      'hospedar GLM localmente',
    ],
    leadAnswerBlock: '**GLM-5.2 (13 de junho de 2026, licença MIT) e GLM-5.3-Flash (MIT) têm pesos públicos; o GLM-5.3 tem pesos públicos sob a "GLM-5.3 License", licença própria que acrescenta uma revisão de segurança para provedores de modelo como serviço muito grandes; o GLM-5.4 (23 de novembro de 2026) não tem pesos públicos e a Artificial Analysis o classifica como proprietário. Os modelos completos GLM-5.2 e GLM-5.3 têm 753B parâmetros: é carga de servidor multi-GPU, não de PC doméstico.**',
    snippetBlocks: [
      {
        type: 'one-sentence',
        text: 'A Z.ai lançou o GLM-5.2 sob licença MIT, os pesos do GLM-5.3 sob licença própria e o GLM-5.3-Flash sob MIT, enquanto o GLM-5.4 (23 de novembro de 2026) não tinha pesos públicos nesta atualização; os modelos de 753B parâmetros exigem servidores multi-GPU.',
      },
      {
        type: 'plain-terms',
        text: 'GLM é uma família de modelos de IA do laboratório chinês Z.ai. Algumas versões podem ser baixadas e executadas nos seus próprios servidores; a mais nova (GLM-5.4) só pode ser usada pela Z.ai. As versões grandes baixáveis são grandes demais para um PC comum.',
      },
    ],
    quickAnswerTop: {
      question: 'Quais modelos GLM posso baixar e dá para rodá-los em casa?',
      answer: 'GLM-5.2 (MIT), GLM-5.3 (GLM-5.3 License) e GLM-5.3-Flash (MIT) têm pesos no Hugging Face; o GLM-5.4 não. GLM-5.2 e GLM-5.3 têm 753B parâmetros no total (cerca de 40B ativos por token, segundo a Artificial Analysis), então até uma versão de 4 bits precisa de cerca de 380 GB só para os pesos. O GLM-5.3-Flash (320B no total, 18B ativos) é menor, mas ainda excede uma única GPU de consumo.',
      bullets: [
        'GLM-5.2: licença MIT, pesos públicos, 753B parâmetros',
        'GLM-5.3: pesos públicos, licença própria GLM-5.3 License',
        'GLM-5.3-Flash: licença MIT, 320B no total / 18B ativos',
        'GLM-5.4: lançado em 23 de novembro de 2026, sem pesos públicos',
        'Contexto de 1M de tokens no GLM-5.2, GLM-5.3 e GLM-5.4',
      ],
      updatedDate: '2026-12-11',
    },
    toc: [
      {
        label: 'Pontos principais',
        anchor: '#key-takeaways',
      },
      {
        label: 'Quais modelos GLM têm pesos abertos?',
        anchor: '#what-is-glm-5-2',
      },
      {
        label: 'Benchmarks independentes',
        anchor: '#independent-benchmarks',
      },
      {
        label: 'Números da Z.ai',
        anchor: '#claimed-numbers',
      },
      {
        label: 'Dá para rodar em casa?',
        anchor: '#run-at-home',
      },
      {
        label: 'Hospedagem própria vs. API da Z.ai',
        anchor: '#data-path',
      },
      {
        label: 'Preços',
        anchor: '#pricing',
      },
      {
        label: 'Vale usar o GLM?',
        anchor: '#decision',
      },
      {
        label: 'Contexto regional',
        anchor: '#regional-context',
      },
      {
        label: 'Erros comuns',
        anchor: '#common-mistakes',
      },
      {
        label: 'Leituras relacionadas',
        anchor: '#related-reading',
      },
      {
        label: 'Perguntas frequentes',
        anchor: '#faq',
      },
      {
        label: 'Fontes',
        anchor: '#sources',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**A abertura varia por versão.** O GLM-5.2 é MIT, o GLM-5.3 usa a licença própria GLM-5.3 License, o GLM-5.3-Flash é MIT e o GLM-5.4 não tem pesos públicos ([fichas do Hugging Face](https://huggingface.co/zai-org/GLM-5.2); [Artificial Analysis](https://artificialanalysis.ai/models/glm-5-4)).',
          '**O GLM-5.4 é o mais novo e não pode ser baixado.** A Z.ai o anunciou em 23 de novembro de 2026 como seu primeiro modelo principal Loop Transformer e diz planejar abrir os pesos após reforço de segurança, sem data (segundo a LetsDataScience).',
          '**No índice atual da Artificial Analysis (v5.0.2), o GLM-5.3 (Max) marca 32 e o GLM-5.4 (Max), proprietário, 42.** O Kimi K3.1 Pro marca 47 na lista de pesos abertos. Pontuações do índice anterior v4.1 não são comparáveis.',
          '**Os modelos de 753B são de classe servidor.** Só os pesos ocupam cerca de 1,5 TB em 16 bits, 753 GB em 8 bits e cerca de 380 GB em 4 bits (cálculo nosso, sem cache KV).',
          '**As tabelas de benchmark da Z.ai são dados da própria empresa.** Use primeiro resultados independentes e teste com suas tarefas.',
          '**Hospedagem própria e API hospedada são caminhos de dados diferentes.** Pesos hospedados por você rodam na sua infraestrutura; a API da Z.ai é um serviço de terceiros que você deve avaliar como qualquer outro.',
        ],
      },
      whatIsGlm52: {
        id: 'what-is-glm-5-2',
        title: 'Quais modelos GLM têm pesos abertos?',
        content: [
          '**Três dos quatro lançamentos GLM-5.x desde junho de 2026 têm pesos públicos, cada um com termos diferentes.** A tabela resume as fichas dos modelos e as listagens da Artificial Analysis.',
        ],
        columns: [
          'Modelo',
          'Pesos',
          'Licença',
          'Tamanho',
        ],
        rows: [
          {
            Modelo: 'GLM-5.2 (2026-06-13)',
            Pesos: 'Públicos, Hugging Face',
            'Licença': 'MIT',
            Tamanho: '753B no total',
          },
          {
            Modelo: 'GLM-5.3 (API 2026-08-14)',
            Pesos: 'Públicos (2026-08-29)',
            'Licença': 'GLM-5.3 License',
            Tamanho: '753B / 40B ativos',
          },
          {
            Modelo: 'GLM-5.3-Flash (2026-08-26)',
            Pesos: 'Públicos, Hugging Face',
            'Licença': 'MIT',
            Tamanho: '320B / 18B ativos',
          },
          {
            Modelo: 'GLM-5.4 (2026-11-23)',
            Pesos: 'Não publicados',
            'Licença': 'Proprietário (AA)',
            Tamanho: 'Não divulgado',
          },
        ],
        note: 'Fontes: fichas do Hugging Face de GLM-5.2, GLM-5.3 e GLM-5.3-Flash; páginas de modelo da Artificial Analysis para GLM-5.3 e GLM-5.4; Gigazine para a data dos pesos do GLM-5.3; MarkTechPost para a data do Flash. "AA" = Artificial Analysis. A reportagem da Gigazine sobre o lançamento do GLM-5.3 informa 744B de parâmetros totais; os metadados da ficha do Hugging Face informam 753B, valor que esta página usa.',
        items: [
          '**GLM-5.2:** licença MIT ("no regional limits" segundo a ficha), contexto de 1M de tokens. A ficha pede vLLM 0.23.0 ou posterior, ou SGLang 0.5.13.post1 ou posterior.',
          '**GLM-5.3:** mesmo tamanho de 753B do GLM-5.2 segundo a ficha; a ficha da Z.ai relata grandes ganhos de pós-treinamento em benchmarks de código e agentes. O arquivo de licença é a "GLM-5.3 License" própria.',
          '**GLM-5.3-Flash:** 320B no total e 18B de parâmetros ativos sob MIT, segundo a ficha.',
          '**GLM-5.4:** contexto de 1M de tokens e saída máxima de 128K segundo a documentação da Z.ai; disponível para assinantes do GLM Coding Plan. Tamanho não divulgado.',
        ],
      },
      independentBenchmarks: {
        id: 'independent-benchmarks',
        title: 'Qual o nível? Primeiro os benchmarks independentes',
        content: [
          '**No Artificial Analysis Intelligence Index v5.0.2, o melhor modelo de pesos abertos listado é o Kimi K3.1 Pro (47); o GLM-5.3 (Max) marca 32 e o GLM-5.4 (Max), proprietário, 42.** Segundo a Artificial Analysis, o GLM-5.2 foi o melhor modelo de pesos abertos no lançamento, em junho de 2026, na versão anterior do índice; a página atual não mostra pontuação v5 e o marca como obsoleto em favor de versões GLM mais novas.',
        ],
        columns: [
          'Modelo',
          'Índice v5.0.2',
          'Pesos',
        ],
        rows: [
          {
            Modelo: 'Kimi K3.1 Pro',
            'Índice v5.0.2': '47',
            Pesos: 'Públicos',
          },
          {
            Modelo: 'GLM-5.4 (Max)',
            'Índice v5.0.2': '42',
            Pesos: 'Não publicados',
          },
          {
            Modelo: 'Amazon Ergo',
            'Índice v5.0.2': '38',
            Pesos: 'Públicos',
          },
          {
            Modelo: 'Tencent Hy4',
            'Índice v5.0.2': '35',
            Pesos: 'Públicos',
          },
          {
            Modelo: 'Ling 3.2 Flash',
            'Índice v5.0.2': '33',
            Pesos: 'Públicos',
          },
          {
            Modelo: 'GLM-5.3 (Max)',
            'Índice v5.0.2': '32',
            Pesos: 'Públicos',
          },
          {
            Modelo: 'DeepSeek V4.1 Flash 1017 (Max)',
            'Índice v5.0.2': '32',
            Pesos: 'Públicos',
          },
        ],
        note: 'Fonte: lista de pesos abertos e páginas de modelo GLM-5.3 / GLM-5.4 da Artificial Analysis (índice v5.0.2). As fontes divergem em detalhes: um relato do lançamento do v5 deu ao Kimi K3.1 Pro 46 pontos com pesos ainda não publicados, enquanto a lista atual mostra 47 com pesos no Hugging Face. O v5 usa em grande parte conjuntos de teste privados, então as pontuações do v4.1 (por exemplo, o GLM-5.2 no lançamento) não são comparáveis.',
      },
      claimedNumbers: {
        id: 'claimed-numbers',
        title: 'Números da Z.ai: leia como dados da própria empresa',
        content: [
          '**A ficha do GLM-5.3 traz a comparação da própria Z.ai com o GLM-5.2; não replicamos esses números.**',
        ],
        items: [
          '**Dados da Z.ai, GLM-5.3 vs. GLM-5.2:** Terminal Bench 2.1 88.2 vs. 81.0; Terminal Bench 3.0 28.3 vs. 4.6; DeepSWE 66.9 vs. 46.2; HLE com ferramentas 62.5 vs. 54.7 (ficha do GLM-5.3).',
          '**Benchmarks feitos pelo próprio editor tendem a favorecê-lo.** Pontuações de índices independentes (tabela acima) são um filtro inicial melhor; para o seu caso de uso, teste seus próprios prompts.',
          '**Não fizemos benchmark de nenhum modelo GLM.** Todo número desta página é atribuído à sua fonte.',
        ],
      },
      runAtHome: {
        id: 'run-at-home',
        title: 'Dá para rodar o GLM em casa? A realidade do hardware',
        content: [
          '**Os modelos completos, não. "Pesos abertos" significa que você pode baixá-los, não que um computador de mesa consiga carregá-los.** A memória dos pesos é parâmetros vezes bytes por parâmetro; cache KV e sobrecarga do runtime vêm além disso.',
        ],
        columns: [
          'Modelo',
          'FP16/BF16',
          '8 bits',
          '4 bits',
        ],
        rows: [
          {
            Modelo: 'GLM-5.2 / 5.3 (753B)',
            'FP16/BF16': '~1,5 TB',
            '8 bits': '~753 GB',
            '4 bits': '~380 GB',
          },
          {
            Modelo: 'GLM-5.3-Flash (320B)',
            'FP16/BF16': '~640 GB',
            '8 bits': '~320 GB',
            '4 bits': '~160 GB',
          },
        ],
        note: 'Cálculo nosso a partir dos parâmetros das fichas do Hugging Face (parâmetros vezes bytes por parâmetro, só pesos). Versões reais variam conforme o formato de quantização. Modelos de mistura de especialistas precisam manter todos os especialistas na memória, mesmo que só cerca de 40B (ou 18B) parâmetros estejam ativos por token (números segundo a Artificial Analysis e o MarkTechPost).',
        items: [
          '**Servir o modelo:** as fichas documentam caminhos com vLLM, SGLang, Transformers, KTransformers e Unsloth, com configurações multi-GPU ou multinó para os modelos completos. Se você iniciar um servidor de teste, associe-o ao localhost ou defina uma chave de API; um servidor de modelo sem autenticação em uma porta aberta pode ser usado por qualquer pessoa que o alcance.',
          '**Existem quantizações da comunidade** (a ficha do GLM-5.3 conta 137 variantes quantizadas), mas a perda de qualidade depende de cada versão e não testamos nenhuma.',
          '**Opções realistas:** alugar um servidor em nuvem com várias GPUs, usar um modelo aberto menor ou chamar uma API hospedada. Veja [Rodando modelos de 70B em hardware de consumo](/pt/local-llms/70b-models-consumer-hardware), [GPUs usadas para LLMs locais](/pt/local-llms/used-gpus-for-local-llms), o [guia de hardware para LLMs locais](/pt/local-llms/local-llm-hardware-guide) e [Apple Silicon M5 para LLMs locais](/pt/local-llms/apple-silicon-m5-local-llm).',
        ],
      },
      dataPath: {
        id: 'data-path',
        title: 'Pesos hospedados por você vs. API da Z.ai: para onde vão seus dados',
        content: [
          '**Hospedagem própria e API hospedada são caminhos de dados diferentes.** Com pesos baixados, os prompts são processados em máquinas que você opera; com a API da Z.ai, os prompts são enviados à Z.ai.',
        ],
        items: [
          '**Hospedagem própria:** a inferência roda na sua infraestrutura, e valem seus próprios controles de segurança, registro e acesso.',
          '**API da Z.ai:** um serviço de terceiros. Leia os termos e a documentação de privacidade da Z.ai sobre onde os dados são processados e por quanto tempo são mantidos; a TechTimes (17 de junho de 2026) apontou questões de residência de dados nesse caminho.',
          '**GLM-5.4:** nesta atualização, disponível apenas pelos serviços da Z.ai, então hospedá-lo por conta própria não é uma opção.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Preços do GLM',
        content: [
          '**A Artificial Analysis lista a API da Z.ai a 1,40 USD por 1M de tokens de entrada e 4,40 USD por 1M de tokens de saída para o GLM-5.2, e as mesmas tarifas para o GLM-5.4** (USD conforme listado, sem conversão). Também lista uma tarifa combinada de 0,90 USD por 1M de tokens na proporção 7:2:1 de acerto de cache/entrada/saída. Consulte a página de preços da Z.ai antes de orçar e estime o custo com a sua própria carga.',
        ],
      },
      decision: {
        id: 'decision',
        title: 'Vale usar o GLM?',
        decisionBlock: {
          title: 'Guia de decisão do GLM',
          localIf: [
            'Você precisa de pesos que possa inspecionar e rodar na sua própria infraestrutura, e tem capacidade multi-GPU',
            'Os termos MIT (GLM-5.2, GLM-5.3-Flash) servem, ou você leu a GLM-5.3 License e ela se encaixa no seu caso',
            'Você quer hospedar um GLM menor (GLM-5.3-Flash, 320B no total / 18B ativos)',
          ],
          cloudIf: [
            'Você quer o GLM-5.4: ele não tem pesos públicos, então significa usar o serviço hospedado da Z.ai',
            'Você não consegue provisionar hardware multi-GPU',
            'Você precisa da maior pontuação de pesos abertos: o Kimi K3.1 Pro lidera a lista aberta da Artificial Analysis',
          ],
          quick: [
            'Escolha primeiro pelos termos (MIT, licença própria ou sem pesos), depois pelo hardware, e então teste com suas próprias tarefas.',
          ],
        },
      },
      regionalContext: {
        id: 'regional-context',
        title: 'Contexto regional',
        content: [
          '**Brasil (LGPD / ANPD):** com pesos hospedados por você, o tratamento de dados pessoais ocorre na infraestrutura que você controla; usar a API da Z.ai faz da Z.ai um operador ou destinatário que você precisa avaliar, inclusive quanto à transferência internacional. Esta página não é aconselhamento jurídico.',
          '**Japão (METI):** registre a versão do modelo, a licença (MIT ou GLM-5.3 License) e o caminho de inferência (pesos próprios ou API da Z.ai) na documentação de governança de IA.',
          '**Modelo de origem chinesa:** a questão de conformidade depende do caminho de implantação e das suas próprias obrigações, não do nome do modelo. Verifique o texto da licença e os termos da API da Z.ai.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erros comuns',
        items: [
          '**Tratar todos os GLM-5.x como MIT.** Só o GLM-5.2 e o GLM-5.3-Flash são MIT; o GLM-5.3 usa licença própria.',
          '**Supor que o GLM-5.4 pode ser baixado.** A Z.ai não publicou seus pesos.',
          '**Comparar pontuações de versões diferentes do índice.** Números do v4.1 e do v5.0.2 não são comparáveis.',
          '**Dimensionar o hardware pelos parâmetros ativos.** Todos os especialistas precisam caber na memória, não só os ~40B ativos.',
          '**Deixar um servidor de teste exposto.** Um servidor de inferência sem autenticação em porta pública fica aberto a quem o encontrar.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Rodando modelos de 70B em hardware de consumo](/pt/local-llms/70b-models-consumer-hardware) — o que modelos locais grandes exigem do seu hardware.',
          '[GPUs usadas para LLMs locais](/pt/local-llms/used-gpus-for-local-llms) — opções de GPU quando você precisa de capacidade real de inferência.',
          '[Guia de hardware para LLMs locais](/pt/local-llms/local-llm-hardware-guide) — combine seu hardware com a classe de modelo desejada.',
          '[Apple Silicon M5 para LLMs locais](/pt/local-llms/apple-silicon-m5-local-llm) — opções de memória unificada para modelos maiores.',
          '[Atualizações de modelos LLM locais 2026](/pt/local-llms/local-llm-model-updates-2026) — lançamentos de pesos abertos acompanhados neste ano.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O GLM-5.4 tem pesos abertos?',
            a: 'Não nesta atualização. A Z.ai lançou o GLM-5.4 em 23 de novembro de 2026 pelo Coding Plan, a Artificial Analysis o lista como proprietário sem pesos públicos, e a LetsDataScience relata que a Z.ai planeja abri-lo após reforço de segurança, sem data.',
          },
          {
            q: 'Qual a licença do GLM-5.2, do GLM-5.3 e do GLM-5.3-Flash?',
            a: 'GLM-5.2 e GLM-5.3-Flash constam como MIT no Hugging Face. O GLM-5.3 usa a "GLM-5.3 License", que concede direitos de distribuir, sublicenciar e vender cópias e acrescenta uma condição: provedores de modelo como serviço cuja receita agregada ultrapasse 10 bilhões de dólares em qualquer período de 12 meses consecutivos precisam passar pela revisão de segurança da Z.ai. Leia você mesmo o arquivo de licença antes do uso comercial.',
          },
          {
            q: 'Posso rodar o GLM-5.2 ou o GLM-5.3 em um PC ou Mac comum?',
            a: 'Não. Ambos têm 753B parâmetros; só os pesos ocupam cerca de 380 GB em 4 bits pelo nosso cálculo, antes do cache KV. O GLM-5.3-Flash (320B) precisa de cerca de 160 GB em 4 bits. São cargas de servidor multi-GPU ou de grande memória.',
          },
          {
            q: 'Qual modelo de pesos abertos pontua mais alto agora?',
            a: 'No Artificial Analysis Intelligence Index v5.0.2, o Kimi K3.1 Pro (47) lidera a lista de pesos abertos; o GLM-5.3 (Max) marca 32. Um relato do lançamento do v5 deu ao Kimi K3.1 Pro 46 pontos com pesos não publicados, então confira a página atual.',
          },
          {
            q: 'Os benchmarks da Z.ai são confiáveis?',
            a: 'São dados da própria empresa. A ficha do GLM-5.3 o compara com o GLM-5.2 (por exemplo, Terminal Bench 3.0, 28.3 vs. 4.6), mas não reproduzimos nenhum número. Prefira índices independentes e teste com suas tarefas.',
          },
          {
            q: 'É seguro enviar dados para a API da Z.ai?',
            a: 'É um serviço de terceiros, então avalie-o como qualquer API em nuvem: leia os termos e a documentação de privacidade da Z.ai, verifique onde os dados são processados e decida o que pode enviar. Pesos hospedados por você evitam esse caminho, mas exigem seus próprios controles de segurança.',
          },
          {
            q: 'Quanto custa a API do GLM?',
            a: 'A Artificial Analysis lista 1,40 USD por 1M de tokens de entrada e 4,40 USD por 1M de tokens de saída para o GLM-5.2 e o GLM-5.4 (USD conforme listado). Confirme na página de preços da Z.ai antes de orçar.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          'Z.ai. GLM-5.2 model card (Hugging Face). [huggingface.co/zai-org/GLM-5.2](https://huggingface.co/zai-org/GLM-5.2) — Ficha do GLM-5.2: licença MIT, 753B parâmetros, contexto de 1M, requisitos de execução.',
          'Z.ai. GLM-5.3 model card (Hugging Face). [huggingface.co/zai-org/GLM-5.3](https://huggingface.co/zai-org/GLM-5.3) — Ficha do GLM-5.3: tamanho, comparação com o GLM-5.2 informada pela Z.ai, caminhos de execução.',
          'Z.ai. GLM-5.3 License (Hugging Face). [huggingface.co/zai-org/GLM-5.3/blob/main/LICENSE](https://huggingface.co/zai-org/GLM-5.3/blob/main/LICENSE) — Arquivo de licença do GLM-5.3: termos da "GLM-5.3 License".',
          'Z.ai. GLM-5.3-Flash model card (Hugging Face). [huggingface.co/zai-org/GLM-5.3-Flash](https://huggingface.co/zai-org/GLM-5.3-Flash) — Ficha do GLM-5.3-Flash: licença MIT, 320B no total / 18B ativos.',
          'Artificial Analysis. Open-weights models comparison. [artificialanalysis.ai/models/open-source](https://artificialanalysis.ai/models/open-source) — Lista de pesos abertos no índice v5.0.2.',
          'Artificial Analysis. GLM-5.3. [artificialanalysis.ai/models/glm-5-3](https://artificialanalysis.ai/models/glm-5-3) — Página do GLM-5.3: pontuação do índice v5.0.2, 753B/40B ativos, licença, preços.',
          'Artificial Analysis. GLM-5.4. [artificialanalysis.ai/models/glm-5-4](https://artificialanalysis.ai/models/glm-5-4) — Página do GLM-5.4: pontuações do índice v5.0.2, status proprietário, preços.',
          'Z.ai. GLM-5.4 documentation. [docs.z.ai/guides/llm/glm-5.4](https://docs.z.ai/guides/llm/glm-5.4) — Documentação do GLM-5.4: disponibilidade no Coding Plan, contexto de 1M, saída de 128K.',
          'LetsDataScience. Z.ai Launches GLM-5.4, Its First Loop Transformer Flagship. [letsdatascience.com/news/zai-launches-glm-54-its-first-loop-transformer-flagship-7b50e4c7](https://letsdatascience.com/news/zai-launches-glm-54-its-first-loop-transformer-flagship-7b50e4c7) — Cobertura do lançamento do GLM-5.4: lançamento em 23 de novembro de 2026, plano para os pesos.',
          'Gigazine. GLM-5.3 open-weights release. [gigazine.net/gsc_news/en/20260829-glm-5-3-open/](https://gigazine.net/gsc_news/en/20260829-glm-5-3-open/) — Data de lançamento dos pesos do GLM-5.3 (29 de agosto de 2026).',
          'MarkTechPost. (2026, August 26). Z.ai Releases GLM-5.3-Flash. [www.marktechpost.com/2026/08/26/z-ai-releases-glm-5-3-flash-a-320b-a18b-natively-multimodal-moe-with-a-1m-token-context/](https://www.marktechpost.com/2026/08/26/z-ai-releases-glm-5-3-flash-a-320b-a18b-natively-multimodal-moe-with-a-1m-token-context/) — Lançamento do GLM-5.3-Flash (26 de agosto de 2026).',
          'Trending Topics. Artificial Analysis Index v5 and open-weight models. [www.trendingtopics.eu/artificial-analysis-index-v5-open-weight-models/](https://www.trendingtopics.eu/artificial-analysis-index-v5-open-weight-models/) — Cobertura do lançamento do índice v5: conjuntos de teste privados, mudanças de pontuação.',
          'TechTimes. (2026, June 17). GLM-5.2 open weights live. [www.techtimes.com/articles/318543/20260617/glm-52-open-weights-live-top-coding-benchmark-api-use-carries-china-data-risk.htm](https://www.techtimes.com/articles/318543/20260617/glm-52-open-weights-live-top-coding-benchmark-api-use-carries-china-data-risk.htm) — Cobertura do lançamento do GLM-5.2: residência de dados no caminho da API.',
        ],
      },
    },
  },
  zh: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    last_full_refresh: '2026-12-11',
    designSkin: 'hub',
    theme: 'Best Models',
    heroImage: '/images/glm-5-2-open-weights-frontier-2026-overview-hero-zh.webp',
    title: '2026年的GLM-5.2、GLM-5.3与GLM-5.4：Z.ai哪些模型有开放权重，运行需要什么条件',
    seoTitle: 'GLM-5.2至5.4：Z.ai开放权重与许可证',
    intro: 'Z.ai（原智谱AI）自2026年6月以来发布了四个GLM-5系列模型，开放程度各不相同：GLM-5.2（MIT许可证）和GLM-5.3-Flash（MIT）权重公开，GLM-5.3权重公开但采用自定义许可证，最新旗舰GLM-5.4（2026年11月23日）在本次更新时没有公开权重。本页列出各模型的发布日期、许可证、规模和权重运行条件，区分第三方基准测试结果与Z.ai自行公布的数据，并说明为什么即使可下载的旗舰模型也无法在普通家用电脑上运行。',
    metaDescription: 'GLM-5.2和5.3权重公开（MIT与自定义许可证），GLM-5.4未公开。对比各模型的参数规模、许可证条款、第三方评分以及运行所需的硬件配置。',
    twitterDescription: 'GLM-5.2为MIT；GLM-5.3权重公开、自定义许可证；GLM-5.4暂无公开权重。各模型的规模、基准与硬件需求。',
    publishDate: '2026-06-28',
    dateModified: '2026-12-11',
    readTime: '阅读约8分钟',
    educationalLevel: 'Intermediate',
    audience: 'Developers and teams evaluating open-weights LLMs for self-hosting',
    primaryTerm: 'GLM-5.2',
    targetKeywords: [
      'GLM-5.2',
      'GLM-5.3',
      'GLM-5.4',
      'GLM 开放权重',
      'GLM-5.3 许可证',
      'GLM-5.3-Flash',
      'GLM 本地部署',
    ],
    leadAnswerBlock: '**GLM-5.2（2026年6月13日，MIT许可证）和GLM-5.3-Flash（MIT）权重公开；GLM-5.3权重公开，采用自定义的“GLM-5.3 License”，对规模非常大的模型即服务提供商附加了Z.ai安全审查条件；GLM-5.4（2026年11月23日）没有公开权重，Artificial Analysis将其列为专有模型。GLM-5.2和GLM-5.3完整版为753B参数，属于多GPU服务器级负载，而非家用电脑。**',
    snippetBlocks: [
      {
        type: 'one-sentence',
        text: 'Z.ai以MIT许可证发布GLM-5.2，以自定义许可证发布GLM-5.3权重，以MIT发布GLM-5.3-Flash；GLM-5.4（2026年11月23日）在本次更新时没有公开权重；753B参数的模型需要多GPU服务器硬件。',
      },
      {
        type: 'plain-terms',
        text: 'GLM是中国实验室Z.ai的AI模型系列。部分版本可以下载并在自己的服务器上运行，最新的GLM-5.4只能通过Z.ai使用。可下载的大型版本对普通电脑来说太大了。',
      },
    ],
    quickAnswerTop: {
      question: '哪些GLM模型可以下载，能在家里运行吗？',
      answer: 'GLM-5.2（MIT）、GLM-5.3（GLM-5.3 License）和GLM-5.3-Flash（MIT）的权重在Hugging Face上公开，GLM-5.4没有。GLM-5.2和GLM-5.3总参数为753B（每个token约40B激活，数据来自Artificial Analysis），即使4比特版本，仅权重就约需380 GB。GLM-5.3-Flash（总320B、激活18B）更小，但仍超出单块消费级GPU。',
      bullets: [
        'GLM-5.2：MIT许可证，权重公开，753B参数',
        'GLM-5.3：权重公开，自定义GLM-5.3 License',
        'GLM-5.3-Flash：MIT许可证，总320B / 激活18B',
        'GLM-5.4：2026年11月23日发布，无公开权重',
        'GLM-5.2、GLM-5.3和GLM-5.4均为100万token上下文',
      ],
      updatedDate: '2026-12-11',
    },
    toc: [
      {
        label: '核心要点',
        anchor: '#key-takeaways',
      },
      {
        label: '哪些GLM模型有开放权重？',
        anchor: '#what-is-glm-5-2',
      },
      {
        label: '第三方基准测试',
        anchor: '#independent-benchmarks',
      },
      {
        label: 'Z.ai自行公布的数据',
        anchor: '#claimed-numbers',
      },
      {
        label: '能在家里运行吗？',
        anchor: '#run-at-home',
      },
      {
        label: '自托管与Z.ai API',
        anchor: '#data-path',
      },
      {
        label: '价格',
        anchor: '#pricing',
      },
      {
        label: '该用GLM吗？',
        anchor: '#decision',
      },
      {
        label: '地区背景',
        anchor: '#regional-context',
      },
      {
        label: '常见误区',
        anchor: '#common-mistakes',
      },
      {
        label: '相关阅读',
        anchor: '#related-reading',
      },
      {
        label: '常见问题',
        anchor: '#faq',
      },
      {
        label: '来源',
        anchor: '#sources',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**开放程度因版本而异。** GLM-5.2为MIT，GLM-5.3采用自定义GLM-5.3 License，GLM-5.3-Flash为MIT，GLM-5.4没有公开权重（[Hugging Face模型卡](https://huggingface.co/zai-org/GLM-5.2)；[Artificial Analysis](https://artificialanalysis.ai/models/glm-5-4)）。',
          '**GLM-5.4最新，但不可下载。** Z.ai于2026年11月23日将其作为首个Loop Transformer旗舰发布，并表示计划在安全加固后开源权重，未给出日期（LetsDataScience报道）。',
          '**在当前Artificial Analysis指数（v5.0.2）上，GLM-5.3（Max）为32分，专有的GLM-5.4（Max）为42分。** 开放权重榜单中Kimi K3.1 Pro为47分。旧版v4.1的分数不可比较。',
          '**753B模型属于服务器级。** 仅权重在16比特下约1.5 TB，8比特约753 GB，4比特约380 GB（我们的计算，不含KV缓存）。',
          '**Z.ai的基准表是公司自行公布的数据。** 请先看第三方结果，再用自己的任务验证。',
          '**自托管与托管API是不同的数据路径。** 自托管权重在你的基础设施上运行；Z.ai API是第三方服务，应像评估其他服务一样评估。',
        ],
      },
      whatIsGlm52: {
        id: 'what-is-glm-5-2',
        title: '哪些GLM模型有开放权重？',
        content: [
          '**2026年6月以来的四个GLM-5.x发布中，有三个权重公开，各自条件不同。** 下表汇总了模型卡和Artificial Analysis的列示信息。',
        ],
        columns: [
          '模型',
          '权重',
          '许可证',
          '规模',
        ],
        rows: [
          {
            '模型': 'GLM-5.2（2026-06-13）',
            '权重': '公开，Hugging Face',
            '许可证': 'MIT',
            '规模': '总753B',
          },
          {
            '模型': 'GLM-5.3（API 2026-08-14）',
            '权重': '公开（2026-08-29）',
            '许可证': 'GLM-5.3 License',
            '规模': '753B / 激活40B',
          },
          {
            '模型': 'GLM-5.3-Flash（2026-08-26）',
            '权重': '公开，Hugging Face',
            '许可证': 'MIT',
            '规模': '320B / 激活18B',
          },
          {
            '模型': 'GLM-5.4（2026-11-23）',
            '权重': '未发布',
            '许可证': '专有（AA）',
            '规模': '未披露',
          },
        ],
        note: '来源：GLM-5.2、GLM-5.3、GLM-5.3-Flash的Hugging Face模型卡；Artificial Analysis的GLM-5.3与GLM-5.4模型页；GLM-5.3权重日期来自Gigazine；Flash发布日期来自MarkTechPost。“AA”指Artificial Analysis。 Gigazine关于GLM-5.3发布的报道给出的总参数为744B；Hugging Face模型卡元数据列出的是753B，本页采用后者。',
        items: [
          '**GLM-5.2：** MIT许可证（模型卡称“no regional limits”），100万token上下文。模型卡要求vLLM 0.23.0或更高版本，或SGLang 0.5.13.post1或更高版本。',
          '**GLM-5.3：** 模型卡显示与GLM-5.2同为753B；Z.ai的模型卡报告其后训练在代码与智能体基准上有大幅提升。许可证文件为自定义的“GLM-5.3 License”。',
          '**GLM-5.3-Flash：** 据模型卡，总320B、激活18B参数，MIT许可证。',
          '**GLM-5.4：** 据Z.ai文档，上下文100万token，最大输出128K；GLM Coding Plan订阅用户可用。规模未披露。',
        ],
      },
      independentBenchmarks: {
        id: 'independent-benchmarks',
        title: '表现如何？先看第三方基准',
        content: [
          '**在Artificial Analysis Intelligence Index v5.0.2上，列示的最高开放权重模型是Kimi K3.1 Pro（47分）；GLM-5.3（Max）为32分，专有的GLM-5.4（Max）为42分。** 据Artificial Analysis，GLM-5.2在2026年6月发布时是旧版指数上的开放权重第一；其当前页面没有v5分数，并标注为已被更新的GLM版本取代的弃用模型。',
        ],
        columns: [
          '模型',
          '指数v5.0.2',
          '权重',
        ],
        rows: [
          {
            '模型': 'Kimi K3.1 Pro',
            '指数v5.0.2': '47',
            '权重': '公开',
          },
          {
            '模型': 'GLM-5.4（Max）',
            '指数v5.0.2': '42',
            '权重': '未发布',
          },
          {
            '模型': 'Amazon Ergo',
            '指数v5.0.2': '38',
            '权重': '公开',
          },
          {
            '模型': 'Tencent Hy4',
            '指数v5.0.2': '35',
            '权重': '公开',
          },
          {
            '模型': 'Ling 3.2 Flash',
            '指数v5.0.2': '33',
            '权重': '公开',
          },
          {
            '模型': 'GLM-5.3（Max）',
            '指数v5.0.2': '32',
            '权重': '公开',
          },
          {
            '模型': 'DeepSeek V4.1 Flash 1017（Max）',
            '指数v5.0.2': '32',
            '权重': '公开',
          },
        ],
        note: '来源：Artificial Analysis开放权重榜单及GLM-5.3 / GLM-5.4模型页（指数v5.0.2）。各来源在细节上不一致：一篇v5发布时的报道称Kimi K3.1 Pro为46分且权重未发布，而当前Artificial Analysis榜单显示为47分且权重已在Hugging Face。v5主要使用私有测试集，因此v4.1的分数（如GLM-5.2发布时）不可比较。',
      },
      claimedNumbers: {
        id: 'claimed-numbers',
        title: 'Z.ai自行公布的数据：按公司自报来看待',
        content: [
          '**GLM-5.3模型卡中包含Z.ai自己对比GLM-5.2的结果；我们没有复现这些数字。**',
        ],
        items: [
          '**Z.ai自报，GLM-5.3对比GLM-5.2：** Terminal Bench 2.1为88.2对81.0；Terminal Bench 3.0为28.3对4.6；DeepSWE为66.9对46.2；带工具的HLE为62.5对54.7（GLM-5.3模型卡）。',
          '**发布方自行运行的基准往往对其有利。** 第三方指数分数（见上表）是更好的初筛依据；针对你的场景，请用自己的提示词测试。',
          '**我们没有自己对任何GLM模型做过基准测试。** 本页每个数字都标明了来源。',
        ],
      },
      runAtHome: {
        id: 'run-at-home',
        title: '能在家里运行GLM吗？硬件现实',
        content: [
          '**完整模型不行。“开放权重”意味着可以下载，并不意味着台式机能加载。** 权重内存等于参数量乘以每个参数的字节数，KV缓存和运行时开销另算。',
        ],
        columns: [
          '模型',
          'FP16/BF16',
          '8比特',
          '4比特',
        ],
        rows: [
          {
            '模型': 'GLM-5.2 / 5.3（753B）',
            'FP16/BF16': '约1.5 TB',
            '8比特': '约753 GB',
            '4比特': '约380 GB',
          },
          {
            '模型': 'GLM-5.3-Flash（320B）',
            'FP16/BF16': '约640 GB',
            '8比特': '约320 GB',
            '4比特': '约160 GB',
          },
        ],
        note: '根据Hugging Face模型卡的参数量计算（参数量乘以每参数字节数，仅权重）。实际构建因量化格式而异。混合专家模型即使每个token仅激活约40B（或18B）参数（数字来自Artificial Analysis和MarkTechPost），也必须把全部专家放入内存。',
        items: [
          '**部署：** 模型卡记录了vLLM、SGLang、Transformers、KTransformers和Unsloth等路径，完整模型需要多GPU或多节点配置。如果启动测试服务器，请绑定到localhost或设置API密钥；开放端口上没有认证的模型服务器，任何能访问到它的人都可以使用。',
          '**社区量化版本存在**（GLM-5.3模型卡统计有137个量化变体），但质量损失因版本而异，我们没有测试过任何一个。',
          '**现实的选择：** 租用多GPU云服务器、使用更小的开放模型，或调用托管API。参见[在消费级硬件上运行70B模型](/zh/local-llms/70b-models-consumer-hardware)、[本地LLM二手GPU](/zh/local-llms/used-gpus-for-local-llms)、[本地LLM硬件指南](/zh/local-llms/local-llm-hardware-guide)和[面向本地LLM的Apple Silicon M5](/zh/local-llms/apple-silicon-m5-local-llm)。',
        ],
      },
      dataPath: {
        id: 'data-path',
        title: '自托管权重与Z.ai API：数据去向',
        content: [
          '**自托管与托管API是不同的数据路径。** 使用下载的权重时，提示词在你运营的机器上处理；使用Z.ai API时，提示词会发送给Z.ai。',
        ],
        items: [
          '**自托管：** 推理在你的基础设施上运行，适用你自己的安全、日志与访问控制。',
          '**Z.ai API：** 第三方服务。请阅读Z.ai的条款和隐私文档，了解数据在何处处理、保存多久；TechTimes（2026年6月17日）指出该路径存在数据驻留方面的考量。',
          '**GLM-5.4：** 本次更新时仅能通过Z.ai服务使用，因此无法自托管。',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'GLM价格',
        content: [
          '**Artificial Analysis列示Z.ai API对GLM-5.2的价格为每100万输入token 1.40美元、每100万输出token 4.40美元，GLM-5.4费率相同**（按列示的美元价格，未换算）。它还列出缓存命中/输入/输出为7:2:1时每100万token 0.90美元的混合费率。预算前请查看Z.ai价格页，并用自己的工作负载估算成本。',
        ],
      },
      decision: {
        id: 'decision',
        title: '该用GLM吗？',
        decisionBlock: {
          title: 'GLM选择指南',
          localIf: [
            '你需要可检查、可在自己基础设施中运行的权重，并具备多GPU容量',
            'MIT条款（GLM-5.2、GLM-5.3-Flash）适合你，或你已阅读GLM-5.3 License并确认适合你的情况',
            '你想自托管更小的GLM（GLM-5.3-Flash，总320B / 激活18B）',
          ],
          cloudIf: [
            '你想用GLM-5.4：它没有公开权重，意味着要使用Z.ai的托管服务',
            '你无法配置多GPU硬件',
            '你需要开放权重中的最高指数分：Kimi K3.1 Pro位居Artificial Analysis开放榜单之首',
          ],
          quick: [
            '先按条款选择（MIT、自定义许可证或无权重），再看硬件，最后用自己的任务测试。',
          ],
        },
      },
      regionalContext: {
        id: 'regional-context',
        title: '地区背景',
        content: [
          '**数据合规（中国）：** 请结合自身业务，对照《数据安全法》《个人信息保护法》等规定评估数据处理方式：自托管推理在你控制的基础设施上处理数据，使用Z.ai API则涉及向第三方服务发送数据。本页不构成法律意见。',
          '**亚太与企业部署：** 金融、医疗、法律等行业的企业应先确认内部合规要求，再决定采用自托管权重还是托管API，并记录模型版本和许可证（MIT或GLM-5.3 License）。',
          '**模型来源：** 合规问题取决于部署路径和你自身的义务，而不取决于模型名称。请核对许可证文本和Z.ai API条款。',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '常见误区',
        items: [
          '**把所有GLM-5.x都当作MIT。** 只有GLM-5.2和GLM-5.3-Flash是MIT；GLM-5.3使用自定义许可证。',
          '**以为GLM-5.4可以下载。** Z.ai尚未发布其权重。',
          '**比较不同指数版本的分数。** v4.1与v5.0.2的数字不可比较。',
          '**按激活参数估算硬件。** 所有专家都必须放进内存，而不只是约40B的激活部分。',
          '**让测试服务器暴露在外。** 公网端口上没有认证的推理服务器，任何发现它的人都能使用。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[在消费级硬件上运行70B模型](/zh/local-llms/70b-models-consumer-hardware) — 大型本地模型对硬件的要求。',
          '[本地LLM二手GPU](/zh/local-llms/used-gpus-for-local-llms) — 需要真实推理能力时的GPU选择。',
          '[本地LLM硬件指南](/zh/local-llms/local-llm-hardware-guide) — 按想运行的模型规模匹配硬件。',
          '[面向本地LLM的Apple Silicon M5](/zh/local-llms/apple-silicon-m5-local-llm) — 运行更大模型的统一内存方案。',
          '[本地LLM模型更新 2026](/zh/local-llms/local-llm-model-updates-2026) — 今年跟踪的开放权重发布。',
        ],
      },
      faqSection: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'GLM-5.4有开放权重吗？',
            a: '本次更新时没有。Z.ai于2026年11月23日通过Coding Plan发布GLM-5.4，Artificial Analysis将其列为没有公开权重的专有模型，LetsDataScience报道称Z.ai计划在安全加固后开源，未给出日期。',
          },
          {
            q: 'GLM-5.2、GLM-5.3和GLM-5.3-Flash的许可证是什么？',
            a: 'GLM-5.2和GLM-5.3-Flash在Hugging Face上标注为MIT。GLM-5.3使用自定义的“GLM-5.3 License”，授予分发、再许可和销售副本的权利，并附加条件：在任意连续12个月内总收入超过100亿美元的模型即服务提供商，必须通过Z.ai的安全审查。商业使用前请自行阅读许可证文件。',
          },
          {
            q: '我能在普通电脑或Mac上运行GLM-5.2或GLM-5.3吗？',
            a: '不能。两者都是753B参数；按我们的计算，4比特下仅权重就约380 GB，还不含KV缓存。GLM-5.3-Flash（320B）在4比特下约需160 GB。这些都是多GPU或大内存服务器级负载。',
          },
          {
            q: '目前哪个开放权重模型得分最高？',
            a: '在Artificial Analysis Intelligence Index v5.0.2上，Kimi K3.1 Pro（47）位居开放权重榜单第一；GLM-5.3（Max）为32。一篇v5发布时的报道称Kimi K3.1 Pro为46分且权重未发布，请查看最新页面。',
          },
          {
            q: 'Z.ai公布的基准数据可靠吗？',
            a: '这些是公司自行公布的数据。GLM-5.3模型卡将其与GLM-5.2对比（例如Terminal Bench 3.0为28.3对4.6），但我们没有复现任何数字。请优先参考第三方指数，并用自己的任务测试。',
          },
          {
            q: '向Z.ai API发送数据安全吗？',
            a: '它是第三方服务，请像评估其他云API一样评估：阅读Z.ai的条款和隐私文档，确认数据在何处处理，并决定可以发送哪些内容。自托管权重可避开这条路径，但需要你自己的安全控制。',
          },
          {
            q: 'GLM API的价格是多少？',
            a: 'Artificial Analysis列示GLM-5.2和GLM-5.4每100万输入token 1.40美元、每100万输出token 4.40美元（按列示的美元价格）。预算前请在Z.ai价格页核实。',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          'Z.ai. GLM-5.2 model card (Hugging Face). [huggingface.co/zai-org/GLM-5.2](https://huggingface.co/zai-org/GLM-5.2) — GLM-5.2模型卡：MIT许可证、753B参数、100万上下文、部署要求。',
          'Z.ai. GLM-5.3 model card (Hugging Face). [huggingface.co/zai-org/GLM-5.3](https://huggingface.co/zai-org/GLM-5.3) — GLM-5.3模型卡：模型规模、Z.ai自报的与GLM-5.2的对比、部署路径。',
          'Z.ai. GLM-5.3 License (Hugging Face). [huggingface.co/zai-org/GLM-5.3/blob/main/LICENSE](https://huggingface.co/zai-org/GLM-5.3/blob/main/LICENSE) — GLM-5.3许可证文件：“GLM-5.3 License”条款。',
          'Z.ai. GLM-5.3-Flash model card (Hugging Face). [huggingface.co/zai-org/GLM-5.3-Flash](https://huggingface.co/zai-org/GLM-5.3-Flash) — GLM-5.3-Flash模型卡：MIT许可证、总320B / 激活18B。',
          'Artificial Analysis. Open-weights models comparison. [artificialanalysis.ai/models/open-source](https://artificialanalysis.ai/models/open-source) — 指数v5.0.2上的开放权重榜单。',
          'Artificial Analysis. GLM-5.3. [artificialanalysis.ai/models/glm-5-3](https://artificialanalysis.ai/models/glm-5-3) — GLM-5.3模型页：指数v5.0.2分数、753B/激活40B、许可证、价格。',
          'Artificial Analysis. GLM-5.4. [artificialanalysis.ai/models/glm-5-4](https://artificialanalysis.ai/models/glm-5-4) — GLM-5.4模型页：指数v5.0.2分数、专有状态、价格。',
          'Z.ai. GLM-5.4 documentation. [docs.z.ai/guides/llm/glm-5.4](https://docs.z.ai/guides/llm/glm-5.4) — GLM-5.4文档：Coding Plan可用性、100万上下文、128K输出。',
          'LetsDataScience. Z.ai Launches GLM-5.4, Its First Loop Transformer Flagship. [letsdatascience.com/news/zai-launches-glm-54-its-first-loop-transformer-flagship-7b50e4c7](https://letsdatascience.com/news/zai-launches-glm-54-its-first-loop-transformer-flagship-7b50e4c7) — GLM-5.4发布报道：2026年11月23日发布、权重计划。',
          'Gigazine. GLM-5.3 open-weights release. [gigazine.net/gsc_news/en/20260829-glm-5-3-open/](https://gigazine.net/gsc_news/en/20260829-glm-5-3-open/) — GLM-5.3权重发布日期（2026年8月29日）。',
          'MarkTechPost. (2026, August 26). Z.ai Releases GLM-5.3-Flash. [www.marktechpost.com/2026/08/26/z-ai-releases-glm-5-3-flash-a-320b-a18b-natively-multimodal-moe-with-a-1m-token-context/](https://www.marktechpost.com/2026/08/26/z-ai-releases-glm-5-3-flash-a-320b-a18b-natively-multimodal-moe-with-a-1m-token-context/) — GLM-5.3-Flash发布（2026年8月26日）。',
          'Trending Topics. Artificial Analysis Index v5 and open-weight models. [www.trendingtopics.eu/artificial-analysis-index-v5-open-weight-models/](https://www.trendingtopics.eu/artificial-analysis-index-v5-open-weight-models/) — 指数v5发布报道：私有测试集、分数变化。',
          'TechTimes. (2026, June 17). GLM-5.2 open weights live. [www.techtimes.com/articles/318543/20260617/glm-52-open-weights-live-top-coding-benchmark-api-use-carries-china-data-risk.htm](https://www.techtimes.com/articles/318543/20260617/glm-52-open-weights-live-top-coding-benchmark-api-use-carries-china-data-risk.htm) — GLM-5.2发布报道：API路径上的数据驻留考量。',
        ],
      },
    },
  },
};
