import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-26',
    dateModified: '2026-12-11',
    next_refresh_due: '2026-11-26',
    designSkin: 'hub',
    theme: 'Overview & Reference',
    title: 'DeepSeek vs Qwen: Local LLM Comparison 2026',
    seoTitle: 'DeepSeek vs Qwen Local LLM 2026: Benchmarks & VRAM',
    intro:
      "Both families report strong math scores: Qwen3 32B reaches 97.2% on MATH-500 with thinking mode on, DeepSeek-R1-Distill-Qwen-32B 94.3%. With thinking off, Qwen3 32B reports 88.6%. For code, our pick is a code-specific model such as Qwen3-Coder 30B or Qwen2.5-Coder 32B. VRAM needs are the same at the same parameter count. This guide gives you a direct benchmark table, a hardware-tier breakdown, and a one-sentence verdict for each common use case.",
    metaDescription:
      "DeepSeek-R1 distilled vs Qwen3 local LLMs: VRAM, vendor-reported MMLU-Redux and MATH-500 scores, and a pick for each hardware tier.",
    twitterDescription:
      "DeepSeek-R1 distilled vs Qwen3: same VRAM, different defaults. Vendor-reported benchmarks and picks inside.",
    readTime: '11 min read',
    educationalLevel: 'Intermediate',
    primaryTerm: 'DeepSeek vs Qwen local LLM',
    targetKeywords: [
      'deepseek vs qwen local llm 2026',
      'deepseek r1 distilled vs qwen2.5',
      'best local llm for math',
      'qwen2.5 vs deepseek benchmark',
      'deepseek local hardware requirements',
    ],
    leadAnswerBlock:
      "**Both families report strong math scores: Qwen3 32B reaches 97.2% on MATH-500 with thinking mode on, DeepSeek-R1-Distill-Qwen-32B 94.3%. With thinking off, Qwen3 32B reports 88.6%. For code, our pick is a code-specific model such as Qwen3-Coder 30B or Qwen2.5-Coder 32B. VRAM needs are the same at the same parameter count.**",
    quickAnswerTop: {
      en: {
        question: 'Which is better locally: DeepSeek or Qwen?',
        answer:
          "Both work well locally. Qwen3 reports higher MATH-500 scores with thinking mode on (97.2% vs 94.3% at 32B); the DeepSeek-R1 distills score higher than Qwen3 with thinking off. For code, pick a code-specific Qwen Coder model.",
        bullets: ["Math: Qwen3 32B 97.2% (thinking) / 88.6% (no thinking), DeepSeek distill 32B 94.3% on MATH-500","Code: our pick is Qwen3-Coder 30B or Qwen2.5-Coder 32B","Chinese text: our pick is Qwen3 8B–32B","Same VRAM: 7B/8B models need about 5.5 GB at Q4_K_M","Apple Silicon: both run on M-series unified memory"],
        updatedDate: "2026-12",
      },
      de: {
        question: 'Was ist besser lokal: DeepSeek oder Qwen?',
        answer:
          "Beide laufen lokal gut. Qwen3 meldet mit Thinking-Modus höhere MATH-500-Werte (97,2 % vs. 94,3 % bei 32B); ohne Thinking liegen die DeepSeek-R1-Destillate vorn. Für Code wählen Sie ein Qwen-Coder-Modell.",
        bullets: ["Mathematik: Qwen3 32B 97,2 % (Thinking) / 88,6 % (ohne), DeepSeek-Destillat 32B 94,3 % (MATH-500)","Code: unsere Wahl ist Qwen3-Coder 30B oder Qwen2.5-Coder 32B","Chinesischer Text: unsere Wahl ist Qwen3 8B–32B","Gleicher VRAM: 7B/8B-Modelle brauchen ca. 5,5 GB bei Q4_K_M"],
        updatedDate: "2026-12",
      },
      fr: {
        question: 'Lequel est le meilleur localement : DeepSeek ou Qwen ?',
        answer:
          "Les deux fonctionnent bien en local. Qwen3 annonce plus sur MATH-500 avec réflexion (97,2 % contre 94,3 % en 32B) ; sans réflexion, les distillats DeepSeek-R1 sont devant. Pour le code, choisissez un modèle Qwen Coder.",
        bullets: ["Maths : Qwen3 32B 97,2 % (réflexion) / 88,6 % (sans), distillat DeepSeek 32B 94,3 % (MATH-500)","Code : notre choix est Qwen3-Coder 30B ou Qwen2.5-Coder 32B","Texte chinois : notre choix est Qwen3 8B–32B","Même VRAM : les modèles 7B/8B demandent environ 5,5 Go en Q4_K_M"],
        updatedDate: "2026-12",
      },
      ja: {
        question: 'ローカルで優れているのはDeepSeekとQwenのどちら？',
        answer:
          "どちらもローカルで十分使えます。MATH-500は思考モードのQwen3が高く（32Bで97.2%対94.3%）、思考なしではDeepSeek-R1蒸留版が上です。コードにはQwen Coderを選びます。",
        bullets: ["数学：Qwen3 32Bは97.2%（思考あり）/ 88.6%（なし）、DeepSeek蒸留32Bは94.3%（MATH-500）","コード：おすすめはQwen3-Coder 30BかQwen2.5-Coder 32B","中国語テキスト：おすすめはQwen3 8B〜32B","VRAMは同じ：7B/8BモデルはQ4_K_Mで約5.5 GB"],
        updatedDate: "2026-12",
      },
      zh: {
        question: 'DeepSeek 和 Qwen 哪个本地运行更好？',
        answer:
          "两者本地运行都很好用。开启思考时Qwen3的MATH-500更高（32B为97.2%对94.3%）；关闭思考时DeepSeek-R1蒸馏版更高。写代码请选Qwen Coder模型。",
        bullets: ["数学：Qwen3 32B为97.2%（思考）/ 88.6%（不思考），DeepSeek蒸馏32B为94.3%（MATH-500）","代码：我们选Qwen3-Coder 30B或Qwen2.5-Coder 32B","中文文本：我们选Qwen3 8B–32B","显存相同：7B/8B模型Q4_K_M约需5.5 GB"],
        updatedDate: "2026-12",
      },
    },
    toc: [
      { label: 'TL;DR', anchor: 'tldr' },
      { label: 'Benchmark Table', anchor: 'benchmark-table' },
      { label: 'Hardware Tiers', anchor: 'hardware-tiers' },
      { label: 'DeepSeek Models Explained', anchor: 'deepseek-models' },
      { label: 'Qwen3 Models Explained', anchor: 'qwen-models' },
      { label: 'Mac vs NVIDIA', anchor: 'mac-vs-nvidia' },
      { label: 'Use Case Verdicts', anchor: 'use-case-verdicts' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    snippetBlocks: [{"type":"one-sentence","content":"At the same size DeepSeek-R1 distills and Qwen3 need the same VRAM; Qwen3 with thinking mode reports higher math scores, and the distills write out their reasoning by default."},{"type":"plain-terms","content":"DeepSeek released a large reasoning model (R1) and smaller distilled versions that run at home. Qwen3 is Alibaba’s general-purpose family. The 7B distill and Qwen3 8B each fit in about 5.5 GB of VRAM. Published scores come from each maker’s own tests."}],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        items: ["Same VRAM: 7B/8B models need about 5.5 GB at Q4_K_M; both 32B need 20.5 GB","Math (MATH-500, vendor-reported): Qwen3 32B 97.2% thinking / 88.6% non-thinking; DeepSeek distill 32B 94.3%","Code: our pick is a code-specific model, Qwen3-Coder 30B or Qwen2.5-Coder 32B","Chinese: our pick is Qwen3","Reasoning chains: DeepSeek-R1 distills produce long chain-of-thought by default; Qwen3 has a switchable thinking mode","Distills are built on Qwen2.5 (7B, 14B, 32B); Qwen3 is a newer base family"],
      },
      benchmarkTable: {
        id: 'benchmark-table',
        title: 'Side-by-Side Benchmark Table',
        content:
          "Scores are vendor-reported (Qwen3 technical report and DeepSeek model card), measured in different setups; Qwen3 values use thinking mode (non-thinking: 87.4 / 90.0 / 88.6 on MATH-500). Speed measured on NVIDIA RTX 4090 (24 GB VRAM) for GPU rows and Apple M3 Max 48 GB for Mac rows. The speed column refers to Q4_K_M quantization.",
        columns: ["Model","VRAM","MMLU-Redux (%)","MATH-500 (%)","Speed (tok/s)"],
        rows: [{"Model":"Qwen3 8B","VRAM":"5.5 GB","MMLU-Redux (%)":"87.5","MATH-500 (%)":"97.4","Speed (tok/s)":"50–80"},{"Model":"DS-R1-Distill-Qwen 7B","VRAM":"5.5 GB","MMLU-Redux (%)":"—","MATH-500 (%)":"92.8","Speed (tok/s)":"50–80"},{"Model":"Qwen3 14B","VRAM":"9.5 GB","MMLU-Redux (%)":"88.6","MATH-500 (%)":"96.8","Speed (tok/s)":"30–50"},{"Model":"DS-R1-Distill-Qwen 14B","VRAM":"9.5 GB","MMLU-Redux (%)":"84.1","MATH-500 (%)":"93.9","Speed (tok/s)":"30–50"},{"Model":"Qwen3 32B","VRAM":"20.5 GB","MMLU-Redux (%)":"90.9","MATH-500 (%)":"97.2","Speed (tok/s)":"15–30"},{"Model":"DS-R1-Distill-Qwen 32B","VRAM":"20.5 GB","MMLU-Redux (%)":"88.2","MATH-500 (%)":"94.3","Speed (tok/s)":"15–30"}],
      },
      hardwareTiers: {
        id: 'hardware-tiers',
        title: 'Which Model to Run at Each Hardware Tier',
        content:
          'VRAM requirements are identical between the two families at each parameter size. The choice between DeepSeek and Qwen is a task preference, not a hardware constraint.',
        items: ["**8 GB VRAM (RTX 4060 / M2 16 GB):** Qwen3 8B for coding/chat; DS-R1-Distill-Qwen-7B for math tutoring","**12 GB VRAM (RTX 4070 / M2 Pro 24 GB):** Qwen3 14B for general use; DS-R1-Distill-Qwen-14B for reasoning chains","**24 GB VRAM (RTX 4090 / M3 Max 48 GB):** Qwen2.5-Coder 32B or Qwen3 32B — best all-round local model in this tier","**48 GB+ (M2/M3 Ultra / dual RTX 4090):** Qwen3 32B at Q8_0 (~35 GB) for higher quality than Q4_K_M","**CPU-only (32+ GB RAM):** Qwen3 8B or DS-R1-Distill 7B — both run at 3–8 tok/s on modern laptop CPUs"],
      },
      deepseekModels: {
        id: 'deepseek-models',
        title: 'DeepSeek Local Models Explained',
        content:
          'DeepSeek released its R1 reasoning model as a full 671B MoE (mixture-of-experts) architecture that requires server-grade hardware. For consumer local use, the practical option is the distilled versions — smaller dense models trained to replicate R1\'s chain-of-thought reasoning.',
        items: ["**DeepSeek-R1-Distill-Qwen-7B:** 5.5 GB VRAM at Q4_K_M. Built on Qwen2.5-Math-7B. 92.8% on MATH-500 (DeepSeek model card). Produces long reasoning chains by default.","**DeepSeek-R1-Distill-Qwen-14B:** 9.5 GB VRAM. Built on Qwen2.5-14B. 93.9% on MATH-500. Suited to math tutoring, logic puzzles and structured analysis.","**DeepSeek-R1-Distill-Qwen-32B:** 20.5 GB VRAM. Built on Qwen2.5-32B. 94.3% on MATH-500.","**DeepSeek-V3 (full):** 671B MoE, 400+ GB RAM at Q4: impractical on consumer hardware. Use the distilled versions instead.","Ollama command: `ollama run deepseek-r1:7b` (uses the Q4_K_M distill by default)"],
      },
      qwenModels: {
        id: 'qwen-models',
        title: 'Qwen3 Local Models Explained',
        content:
          "Alibaba released Qwen3 in April 2025 under the Apache 2.0 license. Newer generations have followed, including Qwen3.6 and the open-weight Qwen4-35B-A3B (4 December 2026). This guide compares Qwen3, which you can still run locally.",
        items: ["**Qwen3 8B:** 5.5 GB VRAM. Our general-purpose pick in this size. 97.4% on MATH-500 with thinking on, 87.4% with it off.","**Qwen3 14B:** 9.5 GB VRAM. A balance of quality and speed for 12 GB cards. 88.6% MMLU-Redux (thinking).","**Qwen3 32B:** 20.5 GB VRAM. 90.9% MMLU-Redux and 97.2% MATH-500 with thinking on.","**Qwen Coder (Qwen3-Coder 30B or Qwen2.5-Coder 32B):** tuned for code generation and review. Use instead of a base model when coding is the main task.","Ollama command: `ollama run qwen3:14b`"],
      },
      macVsNvidia: {
        id: 'mac-vs-nvidia',
        title: 'Apple Silicon vs NVIDIA: Running Both Families',
        content:
          'Both DeepSeek distills and Qwen3 run well on Apple Silicon via Ollama or llama.cpp with Metal acceleration. The key difference is memory bandwidth.',
        columns: ['Hardware', 'Best Model Tier', 'Speed (7B)', 'Speed (32B)', 'Notes'],
        rows: [{"Hardware":"M2/M3 16 GB","Best Model Tier":"7B only","Speed (7B)":"30–50 tok/s","Speed (32B)":"N/A","Notes":"Both 7B/8B models fit; 14B uses swap"},{"Hardware":"M3 Pro 36 GB","Best Model Tier":"32B fits","Speed (7B)":"60–90 tok/s","Speed (32B)":"about 4–7 tok/s (est.)","Notes":"32B (20.5 GB) fits in 36 GB"},{"Hardware":"M3 Max 48 GB","Best Model Tier":"32B comfortably","Speed (7B)":"80–120 tok/s","Speed (32B)":"15–25 tok/s","Notes":"Best consumer Apple for 32B"},{"Hardware":"RTX 4060 8 GB","Best Model Tier":"7B only","Speed (7B)":"50–80 tok/s","Speed (32B)":"N/A (partial offload)","Notes":"7B fits fully; 14B requires CPU offload"},{"Hardware":"RTX 4090 24 GB","Best Model Tier":"32B","Speed (7B)":"100–150 tok/s","Speed (32B)":"18–28 tok/s","Notes":"Best single-GPU for 32B"}],
      },
      useCaseVerdicts: {
        id: 'use-case-verdicts', image: '/images/deepseek-vs-qwen-local-comparison-2026-use-case-decision-en.svg', imageCaption: "Use-case guide for DeepSeek vs Qwen: DeepSeek-R1 distills for math tutoring and visible reasoning, Qwen3-Coder for code, Qwen3 for Chinese-language chat.",
        title: 'Use Case Verdicts',
        content: 'One-sentence answer for each common local-LLM use case:',
        items: ["**Math homework / tutoring:** DS-R1-Distill-Qwen-7B, which shows its reasoning steps by default (92.8% MATH-500). Qwen3 8B with thinking on reports a higher 97.4% and is also a good choice.","**Code generation / review:** Qwen3-Coder 30B or Qwen2.5-Coder 32B, models tuned for code.","**Chinese-language chat:** Qwen3 8B.","**Step-by-step analysis / reasoning chains:** DS-R1-Distill-Qwen-14B, which produces explicit chain-of-thought by default.","**General daily assistant (8 GB VRAM):** Qwen3 8B, with thinking off for short answers.","**Private company deployment:** both can run offline; Qwen3 is Apache 2.0 and the DeepSeek distills are MIT (their Qwen base models are Apache 2.0). Legal review is still needed."],
      },
      faqSection: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [{"q":"Is DeepSeek-R1 the same as the distilled models?","a":"No. DeepSeek-R1 is the 671B mixture-of-experts model requiring server hardware. The distilled versions (7B, 14B, 32B) are separate dense models trained to replicate its reasoning style — these are the practical local-use options."},{"q":"Do DeepSeek and Qwen use the same VRAM at each parameter size?","a":"Yes, at the same quantisation level. Both 7B/8B models need approximately 5.5 GB at Q4_K_M; both 32B models need 20.5 GB. The hardware choice is about task preference, not VRAM difference."},{"q":"Can I run DeepSeek-R1 distilled models with Ollama?","a":"Yes. Run `ollama run deepseek-r1:7b` for the 7B distill or `ollama run deepseek-r1:32b` for the 32B. Ollama downloads Q4_K_M by default."},{"q":"Which is better for Chinese text: DeepSeek or Qwen?","a":"Our pick is Qwen3, which its maker describes as supporting more than 100 languages and dialects. The DeepSeek-R1 distills are built on Qwen2.5 (the 8B and 70B distills on Llama), so test both on your own Chinese texts."},{"q":"Which model should I use for math on 8 GB VRAM?","a":"Both work. Qwen3 8B reports 97.4% on MATH-500 with thinking on and 87.4% with it off; DeepSeek-R1-Distill-Qwen-7B reports 92.8% and writes out its reasoning by default. The figures come from different vendor tests."},{"q":"Does DeepSeek-R1 comply with China data law if run locally?","a":"Running a model locally keeps your prompts on your own hardware, which can help with data-residency duties. It does not by itself make a use compliant; that depends on the data, the purpose and your whole setup. Ask a qualified lawyer."},{"q":"Is there a newer Qwen model than the ones compared here?","a":"Yes. According to the [official Qwen4 repository](https://github.com/QwenLM/Qwen4), Qwen released the open weights of Qwen4-35B-A3B on 4 December 2026. The model card lists it as a mixture-of-experts model under Apache 2.0; PromptQuorum has not tested it."}],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Qwen Local Deployment Guide 2026](/local-llms/qwen-local-deployment-guide) — Full hardware tier table for all Qwen3 variants',
          '[Best GPU Buying Guide for Local LLMs 2026](/power-local-llm/best-gpu-buying-guide-local-llm) — RTX 4060 vs 4070 vs 4090 for local inference',
          '[Qwen vs Llama vs Mistral 2026](/local-llms/qwen-vs-llama-vs-mistral) — Three-way comparison including Llama 3.3 70B',
          '[Qwen Local Deployment: Complete Production Guide 2026](/power-local-llm/qwen-local-deployment-complete-guide) -- complete production setup for Qwen models — Docker, API server, multi-GPU',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'DeepSeek vs Qwen: Local LLM Comparison 2026',
      description:
        "DeepSeek-R1 distilled vs Qwen3 local LLMs: VRAM, vendor-reported MMLU-Redux and MATH-500 scores, and picks by hardware tier.",
      url: 'https://www.promptquorum.com/power-local-llm/deepseek-vs-qwen-local-comparison-2026',
      inLanguage: 'en',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-05-26',
      dateModified: '2026-12-11',
      about: [
        { '@type': 'Thing', name: 'DeepSeek-R1' },
        { '@type': 'Thing', name: 'Qwen3' },
        { '@type': 'Thing', name: 'Local LLM' },
      ],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'en',
      mainEntity: [{"@type":"Question","name":"Is DeepSeek-R1 the same as the distilled models?","acceptedAnswer":{"@type":"Answer","text":"No. DeepSeek-R1 is the 671B mixture-of-experts model requiring server hardware. The distilled versions (7B, 14B, 32B) are separate dense models trained to replicate its reasoning style — these are the practical local-use options."}},{"@type":"Question","name":"Do DeepSeek and Qwen use the same VRAM at each parameter size?","acceptedAnswer":{"@type":"Answer","text":"Yes, at the same quantisation level. Both 7B/8B models need approximately 5.5 GB at Q4_K_M; both 32B models need 20.5 GB. The hardware choice is about task preference, not VRAM difference."}},{"@type":"Question","name":"Can I run DeepSeek-R1 distilled models with Ollama?","acceptedAnswer":{"@type":"Answer","text":"Yes. Run ollama run deepseek-r1:7b for the 7B distill or ollama run deepseek-r1:32b for the 32B. Ollama downloads Q4_K_M by default."}},{"@type":"Question","name":"Which is better for Chinese text: DeepSeek or Qwen?","acceptedAnswer":{"@type":"Answer","text":"Our pick is Qwen3, which its maker describes as supporting more than 100 languages and dialects. The DeepSeek-R1 distills are built on Qwen2.5 (the 8B and 70B distills on Llama), so test both on your own Chinese texts."}},{"@type":"Question","name":"Which model should I use for math on 8 GB VRAM?","acceptedAnswer":{"@type":"Answer","text":"Both work. Qwen3 8B reports 97.4% on MATH-500 with thinking on and 87.4% with it off; DeepSeek-R1-Distill-Qwen-7B reports 92.8% and writes out its reasoning by default. The figures come from different vendor tests."}},{"@type":"Question","name":"Does DeepSeek-R1 comply with China data law if run locally?","acceptedAnswer":{"@type":"Answer","text":"Running a model locally keeps your prompts on your own hardware, which can help with data-residency duties. It does not by itself make a use compliant; that depends on the data, the purpose and your whole setup. Ask a qualified lawyer."}},{"@type":"Question","name":"Is there a newer Qwen model than the ones compared here?","acceptedAnswer":{"@type":"Answer","text":"Yes. According to the official Qwen4 repository, Qwen released the open weights of Qwen4-35B-A3B on 4 December 2026. The model card lists it as a mixture-of-experts model under Apache 2.0; PromptQuorum has not tested it."}}],
    },
  },

  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-26',
    dateModified: '2026-12-11',
    next_refresh_due: '2026-11-26',
    designSkin: 'hub',
    theme: 'Overview & Reference',
    title: 'DeepSeek vs Qwen: Comparativa de LLM local 2026',
    seoTitle: 'DeepSeek vs Qwen LLM local 2026: Benchmarks y VRAM',
    intro:
      "Ambas familias declaran buenas puntuaciones en matemáticas: Qwen3 32B alcanza el 97,2% en MATH-500 con el modo de razonamiento, DeepSeek-R1-Distill-Qwen-32B el 94,3%. Sin razonamiento, Qwen3 32B declara el 88,6%. Para código elegimos un modelo específico como Qwen3-Coder 30B o Qwen2.5-Coder 32B. Con el mismo número de parámetros, la VRAM es la misma. Esta guía ofrece una tabla de benchmarks directa, un desglose por nivel de hardware y un veredicto en una frase para cada caso de uso habitual.",
    metaDescription:
      "DeepSeek-R1 destilado frente a Qwen3 en local: VRAM, puntuaciones MMLU-Redux y MATH-500 declaradas por los fabricantes y una elección por nivel de hardware.",
    twitterDescription:
      "DeepSeek-R1 destilado frente a Qwen3: misma VRAM, distintos ajustes por defecto. Cifras de los fabricantes y recomendaciones.",
    readTime: '11 min de lectura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'DeepSeek vs Qwen LLM local',
    targetKeywords: [
      'deepseek vs qwen llm local 2026',
      'deepseek r1 destilado vs qwen2.5',
      'mejor llm local para matemáticas',
      'qwen2.5 vs deepseek benchmark',
      'deepseek requisitos hardware local',
    ],
    leadAnswerBlock:
      "**Ambas familias declaran buenas puntuaciones en matemáticas: Qwen3 32B alcanza el 97,2% en MATH-500 con el modo de razonamiento, DeepSeek-R1-Distill-Qwen-32B el 94,3%. Sin razonamiento, Qwen3 32B declara el 88,6%. Para código elegimos un modelo específico como Qwen3-Coder 30B o Qwen2.5-Coder 32B. Con el mismo número de parámetros, la VRAM es la misma.**",
    quickAnswerTop: {
      en: {
        question: 'Which is better locally: DeepSeek or Qwen?',
        answer:
          "Both work well locally. Qwen3 reports higher MATH-500 scores with thinking mode on (97.2% vs 94.3% at 32B); the DeepSeek-R1 distills score higher than Qwen3 with thinking off. For code, pick a code-specific Qwen Coder model.",
        bullets: ["Math: Qwen3 32B 97.2% (thinking) / 88.6% (no thinking), DeepSeek distill 32B 94.3% on MATH-500","Code: our pick is Qwen3-Coder 30B or Qwen2.5-Coder 32B","Chinese text: our pick is Qwen3 8B–32B","Same VRAM: 7B/8B models need about 5.5 GB at Q4_K_M","Apple Silicon: both run on M-series unified memory"],
        updatedDate: "2026-12",
      },
      de: {
        question: 'Was ist besser lokal: DeepSeek oder Qwen?',
        answer:
          "Beide laufen lokal gut. Qwen3 meldet mit Thinking-Modus höhere MATH-500-Werte (97,2 % vs. 94,3 % bei 32B); ohne Thinking liegen die DeepSeek-R1-Destillate vorn. Für Code wählen Sie ein Qwen-Coder-Modell.",
        bullets: ["Mathematik: Qwen3 32B 97,2 % (Thinking) / 88,6 % (ohne), DeepSeek-Destillat 32B 94,3 % (MATH-500)","Code: unsere Wahl ist Qwen3-Coder 30B oder Qwen2.5-Coder 32B","Chinesischer Text: unsere Wahl ist Qwen3 8B–32B","Gleicher VRAM: 7B/8B-Modelle brauchen ca. 5,5 GB bei Q4_K_M"],
        updatedDate: "2026-12",
      },
      fr: {
        question: 'Lequel est le meilleur localement : DeepSeek ou Qwen ?',
        answer:
          "Les deux fonctionnent bien en local. Qwen3 annonce plus sur MATH-500 avec réflexion (97,2 % contre 94,3 % en 32B) ; sans réflexion, les distillats DeepSeek-R1 sont devant. Pour le code, choisissez un modèle Qwen Coder.",
        bullets: ["Maths : Qwen3 32B 97,2 % (réflexion) / 88,6 % (sans), distillat DeepSeek 32B 94,3 % (MATH-500)","Code : notre choix est Qwen3-Coder 30B ou Qwen2.5-Coder 32B","Texte chinois : notre choix est Qwen3 8B–32B","Même VRAM : les modèles 7B/8B demandent environ 5,5 Go en Q4_K_M"],
        updatedDate: "2026-12",
      },
      ja: {
        question: 'ローカルで優れているのはDeepSeekとQwenのどちら？',
        answer:
          "どちらもローカルで十分使えます。MATH-500は思考モードのQwen3が高く（32Bで97.2%対94.3%）、思考なしではDeepSeek-R1蒸留版が上です。コードにはQwen Coderを選びます。",
        bullets: ["数学：Qwen3 32Bは97.2%（思考あり）/ 88.6%（なし）、DeepSeek蒸留32Bは94.3%（MATH-500）","コード：おすすめはQwen3-Coder 30BかQwen2.5-Coder 32B","中国語テキスト：おすすめはQwen3 8B〜32B","VRAMは同じ：7B/8BモデルはQ4_K_Mで約5.5 GB"],
        updatedDate: "2026-12",
      },
      zh: {
        question: 'DeepSeek 和 Qwen 哪个本地运行更好？',
        answer:
          "两者本地运行都很好用。开启思考时Qwen3的MATH-500更高（32B为97.2%对94.3%）；关闭思考时DeepSeek-R1蒸馏版更高。写代码请选Qwen Coder模型。",
        bullets: ["数学：Qwen3 32B为97.2%（思考）/ 88.6%（不思考），DeepSeek蒸馏32B为94.3%（MATH-500）","代码：我们选Qwen3-Coder 30B或Qwen2.5-Coder 32B","中文文本：我们选Qwen3 8B–32B","显存相同：7B/8B模型Q4_K_M约需5.5 GB"],
        updatedDate: "2026-12",
      },
      es: {
        question: '¿Cuál es mejor para uso local: DeepSeek o Qwen?',
        answer:
          "Ambos funcionan bien en local. Qwen3 declara más en MATH-500 con razonamiento (97,2% frente a 94,3% en 32B); sin razonamiento, los destilados de DeepSeek-R1 puntúan más. Para código, elija un modelo Qwen Coder.",
        bullets: ["Matemáticas: Qwen3 32B 97,2% (razonando) / 88,6% (sin), destilado DeepSeek 32B 94,3% (MATH-500)","Código: nuestra elección es Qwen3-Coder 30B o Qwen2.5-Coder 32B","Texto en chino: nuestra elección es Qwen3 8B–32B","Misma VRAM: los modelos 7B/8B necesitan unos 5,5 GB en Q4_K_M"],
        updatedDate: "2026-12",
      },
    },
    toc: [
      { label: 'Puntos clave', anchor: 'tldr' },
      { label: 'Tabla de benchmarks', anchor: 'benchmark-table' },
      { label: 'Niveles de hardware', anchor: 'hardware-tiers' },
      { label: 'Modelos DeepSeek explicados', anchor: 'deepseek-models' },
      { label: 'Modelos Qwen3 explicados', anchor: 'qwen-models' },
      { label: 'Mac vs NVIDIA', anchor: 'mac-vs-nvidia' },
      { label: 'Veredictos por caso de uso', anchor: 'use-case-verdicts' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    snippetBlocks: [{"type":"one-sentence","content":"Con el mismo tamaño, los destilados de DeepSeek-R1 y Qwen3 necesitan la misma VRAM; Qwen3 con razonamiento declara más en matemáticas y los destilados escriben su razonamiento por defecto."},{"type":"plain-terms","content":"DeepSeek publicó un gran modelo de razonamiento (R1) y versiones destiladas más pequeñas para casa. Qwen3 es la familia generalista de Alibaba. El destilado 7B y Qwen3 8B caben cada uno en unos 5,5 GB de VRAM. Las puntuaciones proceden de las pruebas de cada fabricante."}],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Puntos clave',
        isTldr: true,
        items: ["Misma VRAM: 7B/8B necesitan unos 5,5 GB en Q4_K_M; ambos 32B necesitan 20,5 GB","Matemáticas (MATH-500, según fabricantes): Qwen3 32B 97,2% razonando / 88,6% sin; destilado DeepSeek 32B 94,3%","Código: nuestra elección es un modelo específico, Qwen3-Coder 30B o Qwen2.5-Coder 32B","Chino: nuestra elección es Qwen3","Cadenas de razonamiento: los destilados DeepSeek-R1 las producen por defecto; en Qwen3 el modo se puede activar o desactivar","Los destilados 7B, 14B y 32B se basan en Qwen2.5; Qwen3 es una familia base más reciente"],
      },
      benchmarkTable: {
        id: 'benchmark-table',
        title: 'Tabla de benchmarks comparativa',
        content:
          "Puntuaciones declaradas por los fabricantes (informe técnico de Qwen3 y ficha del modelo de DeepSeek), obtenidas con montajes distintos; Qwen3 con razonamiento (sin él: 87,4 / 90,0 / 88,6 en MATH-500). Velocidad medida en NVIDIA RTX 4090 (24 GB VRAM) para filas GPU y Apple M3 Max 48 GB para filas Mac. La columna de velocidad corresponde a la cuantización Q4_K_M.",
        columns: ["Modelo","VRAM","MMLU-Redux (%)","MATH-500 (%)","Velocidad (tok/s)"],
        rows: [{"Modelo":"Qwen3 8B","VRAM":"5,5 GB","MMLU-Redux (%)":"87,5","MATH-500 (%)":"97,4","Velocidad (tok/s)":"50–80"},{"Modelo":"DS-R1-Distill-Qwen 7B","VRAM":"5,5 GB","MMLU-Redux (%)":"—","MATH-500 (%)":"92,8","Velocidad (tok/s)":"50–80"},{"Modelo":"Qwen3 14B","VRAM":"9,5 GB","MMLU-Redux (%)":"88,6","MATH-500 (%)":"96,8","Velocidad (tok/s)":"30–50"},{"Modelo":"DS-R1-Distill-Qwen 14B","VRAM":"9,5 GB","MMLU-Redux (%)":"84,1","MATH-500 (%)":"93,9","Velocidad (tok/s)":"30–50"},{"Modelo":"Qwen3 32B","VRAM":"20,5 GB","MMLU-Redux (%)":"90,9","MATH-500 (%)":"97,2","Velocidad (tok/s)":"15–30"},{"Modelo":"DS-R1-Distill-Qwen 32B","VRAM":"20,5 GB","MMLU-Redux (%)":"88,2","MATH-500 (%)":"94,3","Velocidad (tok/s)":"15–30"}],
      },
      hardwareTiers: {
        id: 'hardware-tiers',
        title: 'Qué modelo ejecutar en cada nivel de hardware',
        content:
          'Los requisitos de VRAM son idénticos entre ambas familias para cada tamaño de parámetros. La elección entre DeepSeek y Qwen es una preferencia de tarea, no una restricción de hardware.',
        items: ["**8 GB VRAM (RTX 4060 / M2 16 GB):** Qwen3 8B para programación/chat; DS-R1-Distill-Qwen-7B para tutoría matemática","**12 GB VRAM (RTX 4070 / M2 Pro 24 GB):** Qwen3 14B para uso general; DS-R1-Distill-Qwen-14B para cadenas de razonamiento","**24 GB VRAM (RTX 4090 / M3 Max 48 GB):** Qwen2.5-Coder 32B o Qwen3 32B — el mejor modelo local de propósito general en este nivel","**48 GB+ (M2/M3 Ultra / RTX 4090 dual):** Qwen3 32B en Q8_0 (~35 GB) para mayor calidad que Q4_K_M","**Solo CPU (32+ GB RAM):** Qwen3 8B o DS-R1-Distill 7B — ambos funcionan a 3–8 tok/s en CPUs de portátiles modernos"],
      },
      deepseekModels: {
        id: 'deepseek-models',
        title: 'Modelos locales de DeepSeek explicados',
        content:
          'DeepSeek publicó su modelo de razonamiento R1 como una arquitectura MoE (mezcla de expertos) de 671B que requiere hardware de nivel servidor. Para uso local en hardware de consumo, la opción práctica son las versiones destiladas — modelos densos más pequeños entrenados para replicar el razonamiento en cadena de R1.',
        items: ["**DeepSeek-R1-Distill-Qwen-7B:** 5,5 GB de VRAM en Q4_K_M. Basado en Qwen2.5-Math-7B. 92,8% en MATH-500 (ficha de DeepSeek). Produce cadenas de razonamiento largas por defecto.","**DeepSeek-R1-Distill-Qwen-14B:** 9,5 GB de VRAM. Basado en Qwen2.5-14B. 93,9% en MATH-500.","**DeepSeek-R1-Distill-Qwen-32B:** 20,5 GB de VRAM. Basado en Qwen2.5-32B. 94,3% en MATH-500.","**DeepSeek-V3 (completo):** MoE de 671B, más de 400 GB de RAM en Q4: impracticable en hardware de consumo.","Comando Ollama: `ollama run deepseek-r1:7b` (usa el destilado Q4_K_M por defecto)"],
      },
      qwenModels: {
        id: 'qwen-models',
        title: 'Modelos locales de Qwen3 explicados',
        content:
          "Alibaba lanzó Qwen3 en abril de 2025 con licencia Apache 2.0. Desde entonces hay generaciones más nuevas, como Qwen3.6 y el modelo de pesos abiertos Qwen4-35B-A3B (4 de diciembre de 2026). Esta guía compara Qwen3, que sigue pudiéndose ejecutar en local.",
        items: ["**Qwen3 8B:** 5,5 GB de VRAM. Nuestra elección generalista en este tamaño. 97,4% en MATH-500 razonando, 87,4% sin.","**Qwen3 14B:** 9,5 GB de VRAM. Equilibrio para tarjetas de 12 GB. 88,6% en MMLU-Redux (razonando).","**Qwen3 32B:** 20,5 GB de VRAM. 90,9% en MMLU-Redux y 97,2% en MATH-500 razonando.","**Qwen Coder (Qwen3-Coder 30B o Qwen2.5-Coder 32B):** ajustados para generar y revisar código.","Comando Ollama: `ollama run qwen3:14b`"],
      },
      macVsNvidia: {
        id: 'mac-vs-nvidia',
        title: 'Apple Silicon vs NVIDIA: ejecutar ambas familias',
        content:
          'Tanto los destilados de DeepSeek como Qwen3 funcionan bien en Apple Silicon mediante Ollama o llama.cpp con aceleración Metal. La diferencia clave es el ancho de banda de memoria.',
        columns: ['Hardware', 'Mejor nivel de modelo', 'Velocidad (7B)', 'Velocidad (32B)', 'Notas'],
        rows: [{"Hardware":"M2/M3 16 GB","Mejor nivel de modelo":"Solo 7B","Velocidad (7B)":"30–50 tok/s","Velocidad (32B)":"N/A","Notas":"Ambos modelos 7B/8B caben; 14B usa swap"},{"Hardware":"M3 Pro 36 GB","Mejor nivel de modelo":"32B cabe","Velocidad (7B)":"60–90 tok/s","Velocidad (32B)":"unos 4–7 tok/s (est.)","Notas":"32B (20,5 GB) cabe en 36 GB"},{"Hardware":"M3 Max 48 GB","Mejor nivel de modelo":"32B cómodamente","Velocidad (7B)":"80–120 tok/s","Velocidad (32B)":"15–25 tok/s","Notas":"El mejor Apple de consumo para 32B"},{"Hardware":"RTX 4060 8 GB","Mejor nivel de modelo":"Solo 7B","Velocidad (7B)":"50–80 tok/s","Velocidad (32B)":"N/A (offload parcial)","Notas":"7B cabe completo; 14B requiere offload a CPU"},{"Hardware":"RTX 4090 24 GB","Mejor nivel de modelo":"32B","Velocidad (7B)":"100–150 tok/s","Velocidad (32B)":"18–28 tok/s","Notas":"La mejor GPU individual para 32B"}],
      },
      useCaseVerdicts: {
        id: 'use-case-verdicts', image: '/images/deepseek-vs-qwen-local-comparison-2026-use-case-decision-es.svg', imageCaption: "Guía de uso DeepSeek frente a Qwen: destilados DeepSeek-R1 para tutoría matemática y razonamiento visible, Qwen3-Coder para código, Qwen3 para chat en chino.",
        title: 'Veredictos por caso de uso',
        content: 'Respuesta en una frase para cada caso de uso habitual de LLM local:',
        items: ["**Tutoría de matemáticas:** DS-R1-Distill-Qwen-7B, que muestra los pasos por defecto (92,8% MATH-500). Qwen3 8B declara 97,4% razonando y también es buena opción.","**Generación / revisión de código:** Qwen3-Coder 30B o Qwen2.5-Coder 32B.","**Chat en chino:** Qwen3 8B.","**Análisis paso a paso:** DS-R1-Distill-Qwen-14B, con cadena de razonamiento explícita por defecto.","**Asistente general (8 GB de VRAM):** Qwen3 8B, sin razonamiento para respuestas cortas.","**Uso empresarial privado:** ambos funcionan sin conexión; Qwen3 es Apache 2.0 y los destilados son MIT (sus modelos base Qwen son Apache 2.0). Sigue haciendo falta revisión legal."],
      },
      faqSection: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [{"q":"¿DeepSeek-R1 es lo mismo que los modelos destilados?","a":"No. DeepSeek-R1 es el modelo de mezcla de expertos de 671B que requiere hardware de servidor. Las versiones destiladas (7B, 14B, 32B) son modelos densos independientes entrenados para replicar su estilo de razonamiento — estas son las opciones prácticas para uso local."},{"q":"¿DeepSeek y Qwen usan el mismo VRAM en cada tamaño de parámetros?","a":"Sí, al mismo nivel de cuantización. Ambos modelos 7B/8B necesitan aproximadamente 5,5 GB en Q4_K_M; ambos modelos 32B necesitan 20,5 GB. La elección de hardware es sobre preferencia de tarea, no diferencia de VRAM."},{"q":"¿Puedo ejecutar modelos destilados de DeepSeek-R1 con Ollama?","a":"Sí. Ejecuta `ollama run deepseek-r1:7b` para el destilado 7B o `ollama run deepseek-r1:32b` para el 32B. Ollama descarga Q4_K_M por defecto."},{"q":"¿Cuál es mejor para texto en chino: DeepSeek o Qwen?","a":"Nuestra elección es Qwen3, que según su fabricante admite más de 100 idiomas y dialectos. Los destilados R1 se basan en Qwen2.5 (8B y 70B en Llama); pruebe ambos con sus propios textos."},{"q":"¿Qué modelo debo usar para matemáticas con 8 GB VRAM?","a":"Ambos sirven. Qwen3 8B declara 97,4% en MATH-500 razonando y 87,4% sin; DeepSeek-R1-Distill-Qwen-7B declara 92,8% y escribe los pasos por defecto. Las cifras vienen de pruebas distintas de cada fabricante."},{"q":"¿Ejecutar DeepSeek-R1 localmente cumple con las leyes de datos?","a":"Ejecutar un modelo en local mantiene sus datos en su hardware, lo que puede ayudar con las obligaciones de protección de datos. No garantiza por sí solo el cumplimiento: depende de los datos, la finalidad y todo el sistema. Consulte a un abogado."},{"q":"¿Hay un modelo Qwen más reciente que los comparados aquí?","a":"Sí. Según el [repositorio oficial de Qwen4](https://github.com/QwenLM/Qwen4), Qwen publicó los pesos abiertos de Qwen4-35B-A3B el 4 de diciembre de 2026. La ficha del modelo lo describe como un modelo mixture-of-experts con licencia Apache 2.0; PromptQuorum no lo ha probado."}],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Guía de despliegue local de Qwen 2026](/es/local-llms/qwen-local-deployment-guide) — Tabla completa de niveles de hardware para todas las variantes de Qwen3',
          '[Guía de compra de GPU para LLMs locales 2026](/es/power-local-llm/best-gpu-buying-guide-local-llm) — RTX 4060 vs 4070 vs 4090 para inference local',
          '[Qwen vs Llama vs Mistral 2026](/es/local-llms/qwen-vs-llama-vs-mistral) — Comparativa tripartita incluyendo Llama 3.3 70B',
          '[Despliegue Local de Qwen: Guía Completa de Producción 2026](/es/power-local-llm/qwen-local-deployment-complete-guide) -- configuración de producción completa para modelos Qwen — Docker, servidor API, multi-GPU',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'DeepSeek vs Qwen: Comparativa de LLM local 2026',
      description:
        "DeepSeek-R1 destilado frente a Qwen3 en local: VRAM, puntuaciones MMLU-Redux y MATH-500 de los fabricantes y elección por hardware.",
      url: 'https://www.promptquorum.com/es/power-local-llm/deepseek-vs-qwen-local-comparison-2026',
      inLanguage: 'es',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-05-26',
      dateModified: '2026-12-11',
      about: [
        { '@type': 'Thing', name: 'DeepSeek-R1' },
        { '@type': 'Thing', name: 'Qwen3' },
        { '@type': 'Thing', name: 'Local LLM' },
      ],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'es',
      mainEntity: [{"@type":"Question","name":"¿DeepSeek-R1 es lo mismo que los modelos destilados?","acceptedAnswer":{"@type":"Answer","text":"No. DeepSeek-R1 es el modelo de mezcla de expertos de 671B que requiere hardware de servidor. Las versiones destiladas (7B, 14B, 32B) son modelos densos independientes entrenados para replicar su estilo de razonamiento — estas son las opciones prácticas para uso local."}},{"@type":"Question","name":"¿DeepSeek y Qwen usan el mismo VRAM en cada tamaño de parámetros?","acceptedAnswer":{"@type":"Answer","text":"Sí, al mismo nivel de cuantización. Ambos modelos 7B/8B necesitan aproximadamente 5,5 GB en Q4_K_M; ambos modelos 32B necesitan 20,5 GB. La elección de hardware es sobre preferencia de tarea, no diferencia de VRAM."}},{"@type":"Question","name":"¿Puedo ejecutar modelos destilados de DeepSeek-R1 con Ollama?","acceptedAnswer":{"@type":"Answer","text":"Sí. Ejecuta ollama run deepseek-r1:7b para el destilado 7B o ollama run deepseek-r1:32b para el 32B. Ollama descarga Q4_K_M por defecto."}},{"@type":"Question","name":"¿Cuál es mejor para texto en chino: DeepSeek o Qwen?","acceptedAnswer":{"@type":"Answer","text":"Nuestra elección es Qwen3, que según su fabricante admite más de 100 idiomas y dialectos. Los destilados R1 se basan en Qwen2.5 (8B y 70B en Llama); pruebe ambos con sus propios textos."}},{"@type":"Question","name":"¿Qué modelo debo usar para matemáticas con 8 GB VRAM?","acceptedAnswer":{"@type":"Answer","text":"Ambos sirven. Qwen3 8B declara 97,4% en MATH-500 razonando y 87,4% sin; DeepSeek-R1-Distill-Qwen-7B declara 92,8% y escribe los pasos por defecto. Las cifras vienen de pruebas distintas de cada fabricante."}},{"@type":"Question","name":"¿Ejecutar DeepSeek-R1 localmente cumple con las leyes de datos?","acceptedAnswer":{"@type":"Answer","text":"Ejecutar un modelo en local mantiene sus datos en su hardware, lo que puede ayudar con las obligaciones de protección de datos. No garantiza por sí solo el cumplimiento: depende de los datos, la finalidad y todo el sistema. Consulte a un abogado."}},{"@type":"Question","name":"¿Hay un modelo Qwen más reciente que los comparados aquí?","acceptedAnswer":{"@type":"Answer","text":"Sí. Según el repositorio oficial de Qwen4, Qwen publicó los pesos abiertos de Qwen4-35B-A3B el 4 de diciembre de 2026. La ficha del modelo lo describe como un modelo mixture-of-experts con licencia Apache 2.0; PromptQuorum no lo ha probado."}}],
    },
  },
  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-26',
    dateModified: '2026-12-11',
    next_refresh_due: '2026-11-26',
    designSkin: 'hub',
    theme: 'Overview & Reference',
    title: 'DeepSeek vs Qwen: Comparativo de LLM local 2026',
    seoTitle: 'DeepSeek vs Qwen LLM local 2026: Benchmarks e VRAM',
    intro:
      "As duas famílias divulgam boas notas em matemática: o Qwen3 32B chega a 97,2% no MATH-500 com o modo de raciocínio, o DeepSeek-R1-Distill-Qwen-32B a 94,3%. Sem raciocínio, o Qwen3 32B divulga 88,6%. Para código, escolhemos um modelo específico como Qwen3-Coder 30B ou Qwen2.5-Coder 32B. Com o mesmo número de parâmetros, a VRAM é a mesma. Este guia oferece uma tabela de benchmarks direta, um detalhamento por nível de hardware e um veredicto em uma frase para cada caso de uso comum.",
    metaDescription:
      "DeepSeek-R1 destilado vs Qwen3 local: VRAM, notas MMLU-Redux e MATH-500 divulgadas pelos fabricantes e uma escolha por nível de hardware.",
    twitterDescription:
      "DeepSeek-R1 destilado vs Qwen3: mesma VRAM, padrões diferentes. Números dos fabricantes e recomendações.",
    readTime: '11 min de leitura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'DeepSeek vs Qwen LLM local',
    targetKeywords: [
      'deepseek vs qwen llm local 2026',
      'deepseek r1 destilado vs qwen2.5',
      'melhor llm local para matemática',
      'qwen2.5 vs deepseek benchmark',
      'deepseek requisitos hardware local',
    ],
    leadAnswerBlock:
      "**As duas famílias divulgam boas notas em matemática: o Qwen3 32B chega a 97,2% no MATH-500 com o modo de raciocínio, o DeepSeek-R1-Distill-Qwen-32B a 94,3%. Sem raciocínio, o Qwen3 32B divulga 88,6%. Para código, escolhemos um modelo específico como Qwen3-Coder 30B ou Qwen2.5-Coder 32B. Com o mesmo número de parâmetros, a VRAM é a mesma.**",
    quickAnswerTop: {
      en: {
        question: 'Which is better locally: DeepSeek or Qwen?',
        answer:
          "Both work well locally. Qwen3 reports higher MATH-500 scores with thinking mode on (97.2% vs 94.3% at 32B); the DeepSeek-R1 distills score higher than Qwen3 with thinking off. For code, pick a code-specific Qwen Coder model.",
        bullets: ["Math: Qwen3 32B 97.2% (thinking) / 88.6% (no thinking), DeepSeek distill 32B 94.3% on MATH-500","Code: our pick is Qwen3-Coder 30B or Qwen2.5-Coder 32B","Chinese text: our pick is Qwen3 8B–32B","Same VRAM: 7B/8B models need about 5.5 GB at Q4_K_M","Apple Silicon: both run on M-series unified memory"],
        updatedDate: "2026-12",
      },
      de: {
        question: 'Was ist besser lokal: DeepSeek oder Qwen?',
        answer:
          "Beide laufen lokal gut. Qwen3 meldet mit Thinking-Modus höhere MATH-500-Werte (97,2 % vs. 94,3 % bei 32B); ohne Thinking liegen die DeepSeek-R1-Destillate vorn. Für Code wählen Sie ein Qwen-Coder-Modell.",
        bullets: ["Mathematik: Qwen3 32B 97,2 % (Thinking) / 88,6 % (ohne), DeepSeek-Destillat 32B 94,3 % (MATH-500)","Code: unsere Wahl ist Qwen3-Coder 30B oder Qwen2.5-Coder 32B","Chinesischer Text: unsere Wahl ist Qwen3 8B–32B","Gleicher VRAM: 7B/8B-Modelle brauchen ca. 5,5 GB bei Q4_K_M"],
        updatedDate: "2026-12",
      },
      fr: {
        question: 'Lequel est le meilleur localement : DeepSeek ou Qwen ?',
        answer:
          "Les deux fonctionnent bien en local. Qwen3 annonce plus sur MATH-500 avec réflexion (97,2 % contre 94,3 % en 32B) ; sans réflexion, les distillats DeepSeek-R1 sont devant. Pour le code, choisissez un modèle Qwen Coder.",
        bullets: ["Maths : Qwen3 32B 97,2 % (réflexion) / 88,6 % (sans), distillat DeepSeek 32B 94,3 % (MATH-500)","Code : notre choix est Qwen3-Coder 30B ou Qwen2.5-Coder 32B","Texte chinois : notre choix est Qwen3 8B–32B","Même VRAM : les modèles 7B/8B demandent environ 5,5 Go en Q4_K_M"],
        updatedDate: "2026-12",
      },
      ja: {
        question: 'ローカルで優れているのはDeepSeekとQwenのどちら？',
        answer:
          "どちらもローカルで十分使えます。MATH-500は思考モードのQwen3が高く（32Bで97.2%対94.3%）、思考なしではDeepSeek-R1蒸留版が上です。コードにはQwen Coderを選びます。",
        bullets: ["数学：Qwen3 32Bは97.2%（思考あり）/ 88.6%（なし）、DeepSeek蒸留32Bは94.3%（MATH-500）","コード：おすすめはQwen3-Coder 30BかQwen2.5-Coder 32B","中国語テキスト：おすすめはQwen3 8B〜32B","VRAMは同じ：7B/8BモデルはQ4_K_Mで約5.5 GB"],
        updatedDate: "2026-12",
      },
      zh: {
        question: 'DeepSeek 和 Qwen 哪个本地运行更好？',
        answer:
          "两者本地运行都很好用。开启思考时Qwen3的MATH-500更高（32B为97.2%对94.3%）；关闭思考时DeepSeek-R1蒸馏版更高。写代码请选Qwen Coder模型。",
        bullets: ["数学：Qwen3 32B为97.2%（思考）/ 88.6%（不思考），DeepSeek蒸馏32B为94.3%（MATH-500）","代码：我们选Qwen3-Coder 30B或Qwen2.5-Coder 32B","中文文本：我们选Qwen3 8B–32B","显存相同：7B/8B模型Q4_K_M约需5.5 GB"],
        updatedDate: "2026-12",
      },
      pt: {
        question: 'Qual é melhor localmente: DeepSeek ou Qwen?',
        answer:
          "Os dois funcionam bem localmente. O Qwen3 divulga mais no MATH-500 com raciocínio (97,2% contra 94,3% em 32B); sem raciocínio, os destilados do DeepSeek-R1 ficam à frente. Para código, escolha um modelo Qwen Coder.",
        bullets: ["Matemática: Qwen3 32B 97,2% (raciocinando) / 88,6% (sem), destilado DeepSeek 32B 94,3% (MATH-500)","Código: nossa escolha é Qwen3-Coder 30B ou Qwen2.5-Coder 32B","Texto em chinês: nossa escolha é Qwen3 8B–32B","Mesma VRAM: modelos 7B/8B precisam de cerca de 5,5 GB em Q4_K_M"],
        updatedDate: "2026-12",
      },
    },
    toc: [
      { label: 'Pontos principais', anchor: 'tldr' },
      { label: 'Tabela de benchmarks', anchor: 'benchmark-table' },
      { label: 'Níveis de hardware', anchor: 'hardware-tiers' },
      { label: 'Modelos DeepSeek explicados', anchor: 'deepseek-models' },
      { label: 'Modelos Qwen3 explicados', anchor: 'qwen-models' },
      { label: 'Mac vs NVIDIA', anchor: 'mac-vs-nvidia' },
      { label: 'Veredictos por caso de uso', anchor: 'use-case-verdicts' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    snippetBlocks: [{"type":"one-sentence","content":"No mesmo tamanho, os destilados do DeepSeek-R1 e o Qwen3 precisam da mesma VRAM; o Qwen3 com raciocínio divulga notas maiores em matemática e os destilados escrevem o raciocínio por padrão."},{"type":"plain-terms","content":"A DeepSeek lançou um grande modelo de raciocínio (R1) e versões destiladas menores para uso em casa. O Qwen3 é a família de uso geral da Alibaba. O destilado 7B e o Qwen3 8B cabem cada um em cerca de 5,5 GB de VRAM. As notas vêm dos testes de cada fabricante."}],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Pontos principais',
        isTldr: true,
        items: ["Mesma VRAM: 7B/8B precisam de cerca de 5,5 GB em Q4_K_M; ambos os 32B de 20,5 GB","Matemática (MATH-500, segundo os fabricantes): Qwen3 32B 97,2% raciocinando / 88,6% sem; destilado DeepSeek 32B 94,3%","Código: nossa escolha é um modelo específico, Qwen3-Coder 30B ou Qwen2.5-Coder 32B","Chinês: nossa escolha é Qwen3","Cadeias de raciocínio: os destilados DeepSeek-R1 as produzem por padrão; no Qwen3 o modo pode ser ligado ou desligado","Os destilados 7B, 14B e 32B são baseados no Qwen2.5; o Qwen3 é uma família base mais nova"],
      },
      benchmarkTable: {
        id: 'benchmark-table',
        title: 'Tabela de benchmarks comparativa',
        content:
          "Notas divulgadas pelos fabricantes (relatório técnico do Qwen3 e ficha do modelo da DeepSeek), obtidas em condições diferentes; Qwen3 com raciocínio (sem: 87,4 / 90,0 / 88,6 no MATH-500). Velocidade medida em NVIDIA RTX 4090 (24 GB VRAM) para linhas de GPU e Apple M3 Max 48 GB para linhas de Mac. A coluna de velocidade se refere à quantização Q4_K_M.",
        columns: ["Modelo","VRAM","MMLU-Redux (%)","MATH-500 (%)","Velocidade (tok/s)"],
        rows: [{"Modelo":"Qwen3 8B","VRAM":"5,5 GB","MMLU-Redux (%)":"87,5","MATH-500 (%)":"97,4","Velocidade (tok/s)":"50–80"},{"Modelo":"DS-R1-Distill-Qwen 7B","VRAM":"5,5 GB","MMLU-Redux (%)":"—","MATH-500 (%)":"92,8","Velocidade (tok/s)":"50–80"},{"Modelo":"Qwen3 14B","VRAM":"9,5 GB","MMLU-Redux (%)":"88,6","MATH-500 (%)":"96,8","Velocidade (tok/s)":"30–50"},{"Modelo":"DS-R1-Distill-Qwen 14B","VRAM":"9,5 GB","MMLU-Redux (%)":"84,1","MATH-500 (%)":"93,9","Velocidade (tok/s)":"30–50"},{"Modelo":"Qwen3 32B","VRAM":"20,5 GB","MMLU-Redux (%)":"90,9","MATH-500 (%)":"97,2","Velocidade (tok/s)":"15–30"},{"Modelo":"DS-R1-Distill-Qwen 32B","VRAM":"20,5 GB","MMLU-Redux (%)":"88,2","MATH-500 (%)":"94,3","Velocidade (tok/s)":"15–30"}],
      },
      hardwareTiers: {
        id: 'hardware-tiers',
        title: 'Qual modelo rodar em cada nível de hardware',
        content:
          'Os requisitos de VRAM são idênticos entre as duas famílias para cada tamanho de parâmetros. A escolha entre DeepSeek e Qwen é uma preferência de tarefa, não uma restrição de hardware.',
        items: ["**8 GB VRAM (RTX 4060 / M2 16 GB):** Qwen3 8B para programação/chat; DS-R1-Distill-Qwen-7B para tutoria de matemática","**12 GB VRAM (RTX 4070 / M2 Pro 24 GB):** Qwen3 14B para uso geral; DS-R1-Distill-Qwen-14B para cadeias de raciocínio","**24 GB VRAM (RTX 4090 / M3 Max 48 GB):** Qwen2.5-Coder 32B ou Qwen3 32B — o melhor modelo local de propósito geral neste nível","**48 GB+ (M2/M3 Ultra / RTX 4090 dupla):** Qwen3 32B em Q8_0 (~35 GB) para qualidade superior ao Q4_K_M","**Só CPU (32+ GB RAM):** Qwen3 8B ou DS-R1-Distill 7B — ambos rodam a 3–8 tok/s em CPUs de notebooks modernos"],
      },
      deepseekModels: {
        id: 'deepseek-models',
        title: 'Modelos locais do DeepSeek explicados',
        content:
          'A DeepSeek publicou seu modelo de raciocínio R1 como uma arquitetura MoE (mistura de especialistas) de 671B que exige hardware de nível servidor. Para uso local em hardware de consumo, a opção prática são as versões destiladas — modelos densos menores treinados para replicar o raciocínio em cadeia do R1.',
        items: ["**DeepSeek-R1-Distill-Qwen-7B:** 5,5 GB de VRAM em Q4_K_M. Baseado no Qwen2.5-Math-7B. 92,8% no MATH-500 (ficha da DeepSeek). Produz longas cadeias de raciocínio por padrão.","**DeepSeek-R1-Distill-Qwen-14B:** 9,5 GB de VRAM. Baseado no Qwen2.5-14B. 93,9% no MATH-500.","**DeepSeek-R1-Distill-Qwen-32B:** 20,5 GB de VRAM. Baseado no Qwen2.5-32B. 94,3% no MATH-500.","**DeepSeek-V3 (completo):** MoE de 671B, mais de 400 GB de RAM em Q4: inviável em hardware de consumo.","Comando Ollama: `ollama run deepseek-r1:7b` (usa o destilado Q4_K_M por padrão)"],
      },
      qwenModels: {
        id: 'qwen-models',
        title: 'Modelos locais do Qwen3 explicados',
        content:
          "A Alibaba lançou o Qwen3 em abril de 2025 sob a licença Apache 2.0. Desde então há gerações mais novas, como o Qwen3.6 e o Qwen4-35B-A3B de pesos abertos (4 de dezembro de 2026). Este guia compara o Qwen3, que continua podendo rodar localmente.",
        items: ["**Qwen3 8B:** 5,5 GB de VRAM. Nossa escolha de uso geral nesse tamanho. 97,4% no MATH-500 raciocinando, 87,4% sem.","**Qwen3 14B:** 9,5 GB de VRAM. Equilíbrio para placas de 12 GB. 88,6% no MMLU-Redux (raciocinando).","**Qwen3 32B:** 20,5 GB de VRAM. 90,9% no MMLU-Redux e 97,2% no MATH-500 raciocinando.","**Qwen Coder (Qwen3-Coder 30B ou Qwen2.5-Coder 32B):** ajustados para gerar e revisar código.","Comando Ollama: `ollama run qwen3:14b`"],
      },
      macVsNvidia: {
        id: 'mac-vs-nvidia',
        title: 'Apple Silicon vs NVIDIA: rodar ambas as famílias',
        content:
          'Tanto os destilados do DeepSeek quanto o Qwen3 rodam bem em Apple Silicon via Ollama ou llama.cpp com aceleração Metal. A diferença principal é a largura de banda de memória.',
        columns: ['Hardware', 'Melhor nível de modelo', 'Velocidade (7B)', 'Velocidade (32B)', 'Notas'],
        rows: [{"Hardware":"M2/M3 16 GB","Melhor nível de modelo":"Só 7B","Velocidade (7B)":"30–50 tok/s","Velocidade (32B)":"N/A","Notas":"Ambos os modelos 7B/8B cabem; o 14B usa swap"},{"Hardware":"M3 Pro 36 GB","Melhor nível de modelo":"32B cabe","Velocidade (7B)":"60–90 tok/s","Velocidade (32B)":"cerca de 4–7 tok/s (est.)","Notas":"32B (20,5 GB) cabe em 36 GB"},{"Hardware":"M3 Max 48 GB","Melhor nível de modelo":"32B confortavelmente","Velocidade (7B)":"80–120 tok/s","Velocidade (32B)":"15–25 tok/s","Notas":"O melhor Apple de consumo para 32B"},{"Hardware":"RTX 4060 8 GB","Melhor nível de modelo":"Só 7B","Velocidade (7B)":"50–80 tok/s","Velocidade (32B)":"N/A (offload parcial)","Notas":"7B cabe completo; o 14B exige offload para CPU"},{"Hardware":"RTX 4090 24 GB","Melhor nível de modelo":"32B","Velocidade (7B)":"100–150 tok/s","Velocidade (32B)":"18–28 tok/s","Notas":"A melhor GPU individual para 32B"}],
      },
      useCaseVerdicts: {
        id: 'use-case-verdicts', image: '/images/deepseek-vs-qwen-local-comparison-2026-use-case-decision-pt.svg', imageCaption: "Guia de uso DeepSeek vs Qwen: destilados DeepSeek-R1 para reforço de matemática e raciocínio visível, Qwen3-Coder para código, Qwen3 para chat em chinês.",
        title: 'Veredictos por caso de uso',
        content: 'Resposta em uma frase para cada caso de uso comum de LLM local:',
        items: ["**Reforço de matemática:** DS-R1-Distill-Qwen-7B, que mostra os passos por padrão (92,8% MATH-500). O Qwen3 8B divulga 97,4% raciocinando e também é uma boa opção.","**Geração / revisão de código:** Qwen3-Coder 30B ou Qwen2.5-Coder 32B.","**Chat em chinês:** Qwen3 8B.","**Análise passo a passo:** DS-R1-Distill-Qwen-14B, com cadeia de raciocínio explícita por padrão.","**Assistente geral (8 GB de VRAM):** Qwen3 8B, sem raciocínio para respostas curtas.","**Uso corporativo privado:** ambos funcionam offline; o Qwen3 é Apache 2.0 e os destilados são MIT (os modelos base Qwen são Apache 2.0). Revisão jurídica continua necessária."],
      },
      faqSection: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [{"q":"O DeepSeek-R1 é o mesmo que os modelos destilados?","a":"Não. O DeepSeek-R1 é o modelo de mistura de especialistas de 671B que exige hardware de servidor. As versões destiladas (7B, 14B, 32B) são modelos densos independentes treinados para replicar seu estilo de raciocínio — estas são as opções práticas para uso local."},{"q":"DeepSeek e Qwen usam a mesma VRAM em cada tamanho de parâmetros?","a":"Sim, no mesmo nível de quantização. Ambos os modelos 7B/8B precisam de aproximadamente 5,5 GB em Q4_K_M; ambos os modelos 32B precisam de 20,5 GB. A escolha de hardware é sobre preferência de tarefa, não diferença de VRAM."},{"q":"Posso rodar os modelos destilados do DeepSeek-R1 com o Ollama?","a":"Sim. Rode `ollama run deepseek-r1:7b` para o destilado 7B ou `ollama run deepseek-r1:32b` para o 32B. O Ollama baixa o Q4_K_M por padrão."},{"q":"Qual é melhor para texto em chinês: DeepSeek ou Qwen?","a":"Nossa escolha é o Qwen3, que segundo o fabricante suporta mais de 100 idiomas e dialetos. Os destilados R1 são baseados no Qwen2.5 (8B e 70B no Llama); teste os dois com seus próprios textos."},{"q":"Qual modelo devo usar para matemática com 8 GB VRAM?","a":"Os dois servem. O Qwen3 8B divulga 97,4% no MATH-500 raciocinando e 87,4% sem; o DeepSeek-R1-Distill-Qwen-7B divulga 92,8% e escreve os passos por padrão. Os números vêm de testes diferentes dos fabricantes."},{"q":"Rodar o DeepSeek-R1 localmente cumpre as leis de dados?","a":"Rodar o modelo localmente mantém os dados no seu hardware, o que pode ajudar nas obrigações de proteção de dados como a LGPD. Isso não garante conformidade por si só: depende dos dados, da finalidade e de todo o sistema. Consulte um advogado."},{"q":"DeepSeek e Qwen usam a mesma VRAM?","a":"Sim, no mesmo nível de quantização. Ambos os modelos 7B/8B precisam de 5,5 GB em Q4_K_M; ambos os 32B precisam de 20,5 GB. A escolha é por força de tarefa, não por VRAM."},{"q":"Existe um modelo Qwen mais novo do que os comparados aqui?","a":"Sim. Segundo o [repositório oficial do Qwen4](https://github.com/QwenLM/Qwen4), a Qwen publicou os pesos abertos do Qwen4-35B-A3B em 4 de dezembro de 2026. O cartão do modelo o descreve como um modelo mixture-of-experts sob a licença Apache 2.0; a PromptQuorum não o testou."}],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Guia de implantação local do Qwen 2026](/pt/local-llms/qwen-local-deployment-guide) — Tabela completa de níveis de hardware para todas as variantes do Qwen3',
          '[Guia de compra de GPU para LLMs locais 2026](/pt/power-local-llm/best-gpu-buying-guide-local-llm) — RTX 4060 vs 4070 vs 4090 para inference local',
          '[Qwen vs Llama vs Mistral 2026](/pt/local-llms/qwen-vs-llama-vs-mistral) — Comparativo de três incluindo Llama 3.3 70B',
          '[Implantação Local do Qwen: Guia Completo de Produção 2026](/pt/power-local-llm/qwen-local-deployment-complete-guide) -- configuração de produção completa para modelos Qwen — Docker, servidor de API, multi-GPU',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'DeepSeek vs Qwen: Comparativo de LLM local 2026',
      description:
        "DeepSeek-R1 destilado vs Qwen3 local: VRAM, notas MMLU-Redux e MATH-500 dos fabricantes e escolha por hardware.",
      url: 'https://www.promptquorum.com/pt/power-local-llm/deepseek-vs-qwen-local-comparison-2026',
      inLanguage: 'pt-BR',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-05-26',
      dateModified: '2026-12-11',
      about: [
        { '@type': 'Thing', name: 'DeepSeek-R1' },
        { '@type': 'Thing', name: 'Qwen3' },
        { '@type': 'Thing', name: 'Local LLM' },
      ],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'pt-BR',
      mainEntity: [{"@type":"Question","name":"O DeepSeek-R1 é o mesmo que os modelos destilados?","acceptedAnswer":{"@type":"Answer","text":"Não. O DeepSeek-R1 é o modelo de mistura de especialistas de 671B que exige hardware de servidor. As versões destiladas (7B, 14B, 32B) são modelos densos independentes treinados para replicar seu estilo de raciocínio — estas são as opções práticas para uso local."}},{"@type":"Question","name":"DeepSeek e Qwen usam a mesma VRAM em cada tamanho de parâmetros?","acceptedAnswer":{"@type":"Answer","text":"Sim, no mesmo nível de quantização. Ambos os modelos 7B/8B precisam de aproximadamente 5,5 GB em Q4_K_M; ambos os modelos 32B precisam de 20,5 GB. A escolha de hardware é sobre preferência de tarefa, não diferença de VRAM."}},{"@type":"Question","name":"Posso rodar os modelos destilados do DeepSeek-R1 com o Ollama?","acceptedAnswer":{"@type":"Answer","text":"Sim. Rode ollama run deepseek-r1:7b para o destilado 7B ou ollama run deepseek-r1:32b para o 32B. O Ollama baixa o Q4_K_M por padrão."}},{"@type":"Question","name":"Qual é melhor para texto em chinês: DeepSeek ou Qwen?","acceptedAnswer":{"@type":"Answer","text":"Nossa escolha é o Qwen3, que segundo o fabricante suporta mais de 100 idiomas e dialetos. Os destilados R1 são baseados no Qwen2.5 (8B e 70B no Llama); teste os dois com seus próprios textos."}},{"@type":"Question","name":"Qual modelo devo usar para matemática com 8 GB VRAM?","acceptedAnswer":{"@type":"Answer","text":"Os dois servem. O Qwen3 8B divulga 97,4% no MATH-500 raciocinando e 87,4% sem; o DeepSeek-R1-Distill-Qwen-7B divulga 92,8% e escreve os passos por padrão. Os números vêm de testes diferentes dos fabricantes."}},{"@type":"Question","name":"Rodar o DeepSeek-R1 localmente cumpre as leis de dados?","acceptedAnswer":{"@type":"Answer","text":"Rodar o modelo localmente mantém os dados no seu hardware, o que pode ajudar nas obrigações de proteção de dados como a LGPD. Isso não garante conformidade por si só: depende dos dados, da finalidade e de todo o sistema. Consulte um advogado."}},{"@type":"Question","name":"DeepSeek e Qwen usam a mesma VRAM?","acceptedAnswer":{"@type":"Answer","text":"Sim, no mesmo nível de quantização. Ambos os modelos 7B/8B precisam de 5,5 GB em Q4_K_M; ambos os 32B precisam de 20,5 GB. A escolha é por força de tarefa, não por VRAM."}},{"@type":"Question","name":"Existe um modelo Qwen mais novo do que os comparados aqui?","acceptedAnswer":{"@type":"Answer","text":"Sim. Segundo o repositório oficial do Qwen4, a Qwen publicou os pesos abertos do Qwen4-35B-A3B em 4 de dezembro de 2026. O cartão do modelo o descreve como um modelo mixture-of-experts sob a licença Apache 2.0; a PromptQuorum não o testou."}}],
    },
  },
  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-26',
    dateModified: '2026-12-11',
    next_refresh_due: '2026-11-26',
    designSkin: 'hub',
    theme: 'Overview & Reference',
    title: '⁨DeepSeek⁩ مقابل ⁨Qwen⁩: مقارنة النماذج اللغوية المحلية ⁨2026⁩',
    seoTitle: '⁨DeepSeek⁩ مقابل ⁨Qwen⁩ محلياً ⁨2026⁩: ⁨VRAM⁩ والمعايير',
    intro:
      "تعلن العائلتان نتائج قوية في الرياضيات: يصل Qwen3 32B إلى 97.2% في MATH-500 مع وضع التفكير، وDeepSeek-R1-Distill-Qwen-32B إلى 94.3%. ودون تفكير يعلن Qwen3 32B نسبة 88.6%. وللبرمجة نختار نموذجاً متخصصاً مثل Qwen3-Coder 30B أو Qwen2.5-Coder 32B. وعند العدد نفسه من المعاملات يتساوى استهلاك VRAM. يوفر هذا الدليل جدول معايير قياسية مباشراً وتفصيلاً حسب مستوى الأجهزة وحكماً في جملة واحدة لكل حالة استخدام شائعة.",
    metaDescription:
      "DeepSeek-R1 المقطّر مقابل Qwen3 محلياً: VRAM ونتائج MMLU-Redux وMATH-500 المعلنة من المطورين مع خيار لكل فئة عتاد.",
    twitterDescription:
      "DeepSeek-R1 المقطّر مقابل Qwen3: ذاكرة متساوية وإعدادات افتراضية مختلفة. أرقام المطورين وتوصيات.",
    readTime: '11 دقائق قراءة',
    educationalLevel: 'Intermediate',
    primaryTerm: 'DeepSeek مقابل Qwen نموذج لغوي محلي',
    targetKeywords: [
      'deepseek مقابل qwen نموذج لغوي محلي 2026',
      'deepseek r1 مقطّر مقابل qwen2.5',
      'أفضل نموذج لغوي محلي للرياضيات',
      'qwen2.5 مقابل deepseek معايير قياسية',
      'deepseek متطلبات الأجهزة المحلية',
    ],
    leadAnswerBlock:
      "**تعلن العائلتان نتائج قوية في الرياضيات: يصل Qwen3 32B إلى 97.2% في MATH-500 مع وضع التفكير، وDeepSeek-R1-Distill-Qwen-32B إلى 94.3%. ودون تفكير يعلن Qwen3 32B نسبة 88.6%. وللبرمجة نختار نموذجاً متخصصاً مثل Qwen3-Coder 30B أو Qwen2.5-Coder 32B. وعند العدد نفسه من المعاملات يتساوى استهلاك VRAM.**",
    quickAnswerTop: {
      ar: {
        question: 'أيّهما أفضل محلياً: DeepSeek أم Qwen؟',
        answer:
          "كلاهما يعمل جيداً محلياً. يعلن Qwen3 نتيجة أعلى في MATH-500 مع التفكير (97.2% مقابل 94.3% في 32B)، ودونه تتقدم مقطّرات DeepSeek-R1. وللبرمجة اختر نموذج Qwen Coder.",
        bullets: ["الرياضيات: Qwen3 32B بنسبة 97.2% (مع التفكير) / 88.6% (دونه)، ومقطّر DeepSeek 32B بنسبة 94.3% في MATH-500","البرمجة: خيارنا Qwen3-Coder 30B أو Qwen2.5-Coder 32B","النصوص الصينية: خيارنا Qwen3 8B–32B","ذاكرة متساوية: تحتاج نماذج 7B/8B نحو 5.5 جيجابايت في Q4_K_M","Apple Silicon: كلاهما يعمل على الذاكرة الموحدة"],
        updatedDate: "2026-12",
      },
    },
    toc: [
      { label: 'النقاط الرئيسية', anchor: 'tldr' },
      { label: 'جدول المعايير القياسية', anchor: 'benchmark-table' },
      { label: 'مستويات الأجهزة', anchor: 'hardware-tiers' },
      { label: 'نماذج DeepSeek موضّحة', anchor: 'deepseek-models' },
      { label: 'نماذج Qwen3 موضّحة', anchor: 'qwen-models' },
      { label: 'Mac مقابل NVIDIA', anchor: 'mac-vs-nvidia' },
      { label: 'الأحكام حسب حالة الاستخدام', anchor: 'use-case-verdicts' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
    ],
    snippetBlocks: [{"type":"one-sentence","content":"عند الحجم نفسه تحتاج مقطّرات DeepSeek-R1 وQwen3 القدر نفسه من VRAM؛ ويعلن Qwen3 مع التفكير نتائج رياضيات أعلى، بينما تكتب المقطّرات استدلالها افتراضياً."},{"type":"plain-terms","content":"أطلقت DeepSeek نموذج استدلال كبيراً (R1) ونسخاً مقطّرة أصغر تعمل في المنزل. وQwen3 عائلة Alibaba العامة. يتسع كل من مقطّر 7B وQwen3 8B في نحو 5.5 جيجابايت VRAM. والنتائج من اختبارات كل مطور."}],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'النقاط الرئيسية',
        isTldr: true,
        items: ["ذاكرة متساوية: تحتاج 7B/8B نحو 5.5 جيجابايت في Q4_K_M، وكلا 32B نحو 20.5 جيجابايت","الرياضيات (MATH-500 بحسب المطورين): Qwen3 32B بنسبة 97.2% مع التفكير / 88.6% دونه؛ ومقطّر DeepSeek 32B بنسبة 94.3%","البرمجة: خيارنا نموذج متخصص، Qwen3-Coder 30B أو Qwen2.5-Coder 32B","الصينية: خيارنا Qwen3","سلاسل الاستدلال: تنتجها مقطّرات DeepSeek-R1 افتراضياً، ويمكن تشغيل وضع التفكير في Qwen3 أو إيقافه","المقطّرات 7B و14B و32B مبنية على Qwen2.5، وQwen3 عائلة أساسية أحدث"],
      },
      benchmarkTable: {
        id: 'benchmark-table',
        title: 'جدول معايير مقارنة',
        content:
          "النتائج معلنة من المطورين (التقرير التقني لـQwen3 وبطاقة نموذج DeepSeek) ومقيسة في ظروف مختلفة؛ قيم Qwen3 مع التفكير (دونه: 87.4 / 90.0 / 88.6 في MATH-500). قيست السرعة على NVIDIA RTX 4090 (24 جيجابايت VRAM) لصفوف GPU وعلى Apple M3 Max 48 جيجابايت لصفوف Mac. يخص عمود السرعة التكميم Q4_K_M.",
        columns: ["النموذج","VRAM","MMLU-Redux (%)","MATH-500 (%)","السرعة (tok/s)"],
        rows: [{"النموذج":"Qwen3 8B","VRAM":"5.5 جيجابايت","MMLU-Redux (%)":"87.5","MATH-500 (%)":"97.4","السرعة (tok/s)":"50–80"},{"النموذج":"DS-R1-Distill-Qwen 7B","VRAM":"5.5 جيجابايت","MMLU-Redux (%)":"—","MATH-500 (%)":"92.8","السرعة (tok/s)":"50–80"},{"النموذج":"Qwen3 14B","VRAM":"9.5 جيجابايت","MMLU-Redux (%)":"88.6","MATH-500 (%)":"96.8","السرعة (tok/s)":"30–50"},{"النموذج":"DS-R1-Distill-Qwen 14B","VRAM":"9.5 جيجابايت","MMLU-Redux (%)":"84.1","MATH-500 (%)":"93.9","السرعة (tok/s)":"30–50"},{"النموذج":"Qwen3 32B","VRAM":"20.5 جيجابايت","MMLU-Redux (%)":"90.9","MATH-500 (%)":"97.2","السرعة (tok/s)":"15–30"},{"النموذج":"DS-R1-Distill-Qwen 32B","VRAM":"20.5 جيجابايت","MMLU-Redux (%)":"88.2","MATH-500 (%)":"94.3","السرعة (tok/s)":"15–30"}],
      },
      hardwareTiers: {
        id: 'hardware-tiers',
        title: 'أيّ نموذج تشغّل في كل مستوى من مستويات الأجهزة',
        content:
          'متطلبات VRAM متطابقة بين العائلتين لكل حجم معاملات. الاختيار بين DeepSeek وQwen تفضيل للمهمة لا قيد على الأجهزة.',
        items: ["**8 جيجابايت VRAM (RTX 4060 / M2 16 جيجابايت):** Qwen3 8B للبرمجة والدردشة؛ DS-R1-Distill-Qwen-7B لتدريس الرياضيات","**12 جيجابايت VRAM (RTX 4070 / M2 Pro 24 جيجابايت):** Qwen3 14B للاستخدام العام؛ DS-R1-Distill-Qwen-14B لسلاسل الاستدلال","**24 جيجابايت VRAM (RTX 4090 / M3 Max 48 جيجابايت):** Qwen2.5-Coder 32B أو Qwen3 32B — أفضل نموذج محلي للأغراض العامة في هذا المستوى","**48 جيجابايت+ (M2/M3 Ultra / RTX 4090 مزدوج):** Qwen3 32B بتكميم Q8_0 (~35 جيجابايت) لجودة أعلى من Q4_K_M","**CPU فقط (32+ جيجابايت RAM):** Qwen3 8B أو DS-R1-Distill 7B — كلاهما يعمل بـ3–8 tok/s على معالجات الحواسيب المحمولة الحديثة"],
      },
      deepseekModels: {
        id: 'deepseek-models',
        title: 'نماذج DeepSeek المحلية موضّحة',
        content:
          'نشرت DeepSeek نموذج الاستدلال R1 كبنية MoE (خليط من الخبراء) بـ671B يتطلب أجهزة من مستوى الخوادم. للاستخدام المحلي على أجهزة المستهلك، الخيار العملي هو النسخ المقطّرة — نماذج كثيفة أصغر مدرّبة لتكرار استدلال R1 السلسلي.',
        items: ["**DeepSeek-R1-Distill-Qwen-7B:** ‏5.5 جيجابايت VRAM في Q4_K_M. مبني على Qwen2.5-Math-7B. ‏92.8% في MATH-500 (بطاقة DeepSeek). ينتج سلاسل استدلال طويلة افتراضياً.","**DeepSeek-R1-Distill-Qwen-14B:** ‏9.5 جيجابايت VRAM. مبني على Qwen2.5-14B. ‏93.9% في MATH-500.","**DeepSeek-R1-Distill-Qwen-32B:** ‏20.5 جيجابايت VRAM. مبني على Qwen2.5-32B. ‏94.3% في MATH-500.","**DeepSeek-V3 (الكامل):** نموذج MoE بحجم 671B يحتاج أكثر من 400 جيجابايت RAM في Q4، وهو غير عملي على عتاد المستهلك.","أمر Ollama: `ollama run deepseek-r1:7b` (يستخدم مقطّر Q4_K_M افتراضياً)"],
      },
      qwenModels: {
        id: 'qwen-models',
        title: 'نماذج Qwen3 المحلية موضّحة',
        content:
          "أصدرت Alibaba عائلة Qwen3 في أبريل 2025 برخصة Apache 2.0. وتلتها أجيال أحدث، منها Qwen3.6 والنموذج مفتوح الأوزان Qwen4-35B-A3B (‏4 ديسمبر 2026). يقارن هذا الدليل Qwen3 الذي لا يزال بالإمكان تشغيله محلياً.",
        items: ["**Qwen3 8B:** ‏5.5 جيجابايت VRAM. خيارنا العام بهذا الحجم. ‏97.4% في MATH-500 مع التفكير و87.4% دونه.","**Qwen3 14B:** ‏9.5 جيجابايت VRAM. توازن مناسب لبطاقات 12 جيجابايت. ‏88.6% في MMLU-Redux (مع التفكير).","**Qwen3 32B:** ‏20.5 جيجابايت VRAM. ‏90.9% في MMLU-Redux و97.2% في MATH-500 مع التفكير.","**Qwen Coder ‏(Qwen3-Coder 30B أو Qwen2.5-Coder 32B):** مضبوطة لتوليد الكود ومراجعته.","أمر Ollama: `ollama run qwen3:14b`"],
      },
      macVsNvidia: {
        id: 'mac-vs-nvidia',
        title: 'Apple Silicon مقابل NVIDIA: تشغيل كلتا العائلتين',
        content:
          'تعمل مقطّرات DeepSeek وQwen3 بشكل جيد على Apple Silicon عبر Ollama أو llama.cpp مع تسريع Metal. الفارق الرئيسي هو عرض نطاق الذاكرة.',
        columns: ['الأجهزة', 'أفضل مستوى نموذج', 'السرعة (7B)', 'السرعة (32B)', 'ملاحظات'],
        rows: [{"الأجهزة":"M2/M3 16 جيجابايت","أفضل مستوى نموذج":"7B فقط","السرعة (7B)":"30–50 tok/s","السرعة (32B)":"N/A","ملاحظات":"كلا النموذجين 7B/8B يتسعان؛ 14B يستخدم swap"},{"الأجهزة":"M3 Pro 36 جيجابايت","أفضل مستوى نموذج":"يتسع 32B","السرعة (7B)":"60–90 tok/s","السرعة (32B)":"نحو 4–7 tok/s (تقدير)","ملاحظات":"يتسع 32B ‏(20.5 جيجابايت) في 36 جيجابايت"},{"الأجهزة":"M3 Max 48 جيجابايت","أفضل مستوى نموذج":"32B بشكل مريح","السرعة (7B)":"80–120 tok/s","السرعة (32B)":"15–25 tok/s","ملاحظات":"أفضل جهاز Apple استهلاكي لـ32B"},{"الأجهزة":"RTX 4060 8 جيجابايت","أفضل مستوى نموذج":"7B فقط","السرعة (7B)":"50–80 tok/s","السرعة (32B)":"N/A (تفريغ جزئي)","ملاحظات":"7B يتسع كاملاً؛ 14B يتطلب تفريغاً للـCPU"},{"الأجهزة":"RTX 4090 24 جيجابايت","أفضل مستوى نموذج":"32B","السرعة (7B)":"100–150 tok/s","السرعة (32B)":"18–28 tok/s","ملاحظات":"أفضل GPU منفردة لـ32B"}],
      },
      useCaseVerdicts: {
        id: 'use-case-verdicts', image: '/images/deepseek-vs-qwen-local-comparison-2026-use-case-decision-ar.svg', imageCaption: "دليل الاستخدام بين DeepSeek وQwen: مقطّرات DeepSeek-R1 لدروس الرياضيات والاستدلال الظاهر، وQwen3-Coder للبرمجة، وQwen3 للدردشة بالصينية.",
        title: 'الأحكام حسب حالة الاستخدام',
        content: 'إجابة في جملة واحدة لكل حالة استخدام شائعة للنماذج اللغوية المحلية:',
        items: ["**دروس الرياضيات:** DS-R1-Distill-Qwen-7B لأنه يعرض الخطوات افتراضياً (92.8% في MATH-500). ويعلن Qwen3 8B نسبة 97.4% مع التفكير وهو خيار جيد أيضاً.","**توليد الكود / مراجعته:** Qwen3-Coder 30B أو Qwen2.5-Coder 32B.","**الدردشة بالصينية:** Qwen3 8B.","**التحليل خطوة بخطوة:** DS-R1-Distill-Qwen-14B بسلسلة تفكير صريحة افتراضياً.","**المساعد العام (8 جيجابايت VRAM):** Qwen3 8B دون تفكير للإجابات القصيرة.","**النشر المؤسسي الخاص:** كلاهما يعمل دون اتصال؛ Qwen3 برخصة Apache 2.0 والمقطّرات برخصة MIT (ونماذج Qwen الأساسية برخصة Apache 2.0). وتبقى المراجعة القانونية لازمة."],
      },
      faqSection: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [{"q":"هل DeepSeek-R1 هو نفسه النماذج المقطّرة؟","a":"لا. DeepSeek-R1 هو نموذج خليط من الخبراء بـ671B يتطلب أجهزة من مستوى الخوادم. النسخ المقطّرة (7B و14B و32B) نماذج كثيفة مستقلة مدرّبة لتكرار أسلوب استدلاله — هذه هي الخيارات العملية للاستخدام المحلي."},{"q":"هل يستخدم DeepSeek وQwen نفس VRAM بكل حجم معاملات؟","a":"نعم، بنفس مستوى الكمية. كلا النموذجين 7B/8B يحتاجان ~5.5 جيجابايت في Q4_K_M؛ وكلا النموذجين 32B يحتاجان 20.5 جيجابايت. اختيار الأجهزة يتعلق بتفضيل المهمة لا بالفارق في VRAM."},{"q":"هل يمكنني تشغيل النماذج المقطّرة من DeepSeek-R1 مع Ollama؟","a":"نعم. شغّل `ollama run deepseek-r1:7b` للمقطّر 7B أو `ollama run deepseek-r1:32b` للـ32B. يُنزّل Ollama Q4_K_M افتراضياً."},{"q":"أيّهما أفضل للنصوص الصينية: DeepSeek أم Qwen؟","a":"خيارنا Qwen3 الذي يذكر مطوّره أنه يدعم أكثر من 100 لغة ولهجة. ومقطّرات R1 مبنية على Qwen2.5 (و8B و70B على Llama)، فاختبر كليهما على نصوصك."},{"q":"أيّ نموذج أستخدم للرياضيات مع 8 جيجابايت VRAM؟","a":"كلاهما مناسب. يعلن Qwen3 8B نسبة 97.4% في MATH-500 مع التفكير و87.4% دونه؛ ويعلن DeepSeek-R1-Distill-Qwen-7B نسبة 92.8% ويكتب الخطوات افتراضياً. والأرقام من اختبارات مختلفة للمطورين."},{"q":"هل تشغيل DeepSeek-R1 محلياً يتوافق مع قوانين البيانات؟","a":"يُبقي التشغيل المحلي بياناتك على عتادك، ما قد يساعد في التزامات حماية البيانات. لكنه لا يضمن الامتثال بحد ذاته؛ فالأمر يتوقف على البيانات والغرض والنظام كله. استشر محامياً."},{"q":"هل يوجد نموذج Qwen أحدث من النماذج المقارَنة هنا؟","a":"نعم. وفق [المستودع الرسمي لـ Qwen4](https://github.com/QwenLM/Qwen4)، نشرت Qwen الأوزان المفتوحة لنموذج Qwen4-35B-A3B في 4 ديسمبر 2026. وتصفه بطاقة النموذج بأنه نموذج mixture-of-experts برخصة Apache 2.0، ولم تختبره PromptQuorum."}],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءة ذات صلة',
        items: [
          '[دليل النشر المحلي لـQwen 2026](/ar/local-llms/qwen-local-deployment-guide) — جدول كامل لمستويات الأجهزة لجميع متغيرات Qwen3',
          '[دليل شراء GPU للنماذج اللغوية المحلية 2026](/ar/power-local-llm/best-gpu-buying-guide-local-llm) — RTX 4060 مقابل 4070 مقابل 4090 للاستدلال المحلي',
          '[Qwen مقابل Llama مقابل Mistral 2026](/ar/local-llms/qwen-vs-llama-vs-mistral) — مقارنة ثلاثية تشمل Llama 3.3 70B',
          '[نشر Qwen محليًا: الدليل الكامل للإنتاج 2026](/ar/power-local-llm/qwen-local-deployment-complete-guide) -- إعداد إنتاج كامل لنماذج Qwen — Docker وخادم API ومتعدد GPU',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'DeepSeek مقابل Qwen: مقارنة النماذج اللغوية المحلية 2026',
      description:
        "DeepSeek-R1 المقطّر مقابل Qwen3 محلياً: VRAM ونتائج MMLU-Redux وMATH-500 المعلنة وخيارات حسب العتاد.",
      url: 'https://www.promptquorum.com/ar/power-local-llm/deepseek-vs-qwen-local-comparison-2026',
      inLanguage: 'ar',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-05-26',
      dateModified: '2026-12-11',
      about: [
        { '@type': 'Thing', name: 'DeepSeek-R1' },
        { '@type': 'Thing', name: 'Qwen3' },
        { '@type': 'Thing', name: 'Local LLM' },
      ],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'ar',
      mainEntity: [{"@type":"Question","name":"هل DeepSeek-R1 هو نفسه النماذج المقطّرة؟","acceptedAnswer":{"@type":"Answer","text":"لا. DeepSeek-R1 هو نموذج خليط من الخبراء بـ671B يتطلب أجهزة من مستوى الخوادم. النسخ المقطّرة (7B و14B و32B) نماذج كثيفة مستقلة مدرّبة لتكرار أسلوب استدلاله — هذه هي الخيارات العملية للاستخدام المحلي."}},{"@type":"Question","name":"هل يستخدم DeepSeek وQwen نفس VRAM بكل حجم معاملات؟","acceptedAnswer":{"@type":"Answer","text":"نعم، بنفس مستوى الكمية. كلا النموذجين 7B/8B يحتاجان ~5.5 جيجابايت في Q4_K_M؛ وكلا النموذجين 32B يحتاجان 20.5 جيجابايت. اختيار الأجهزة يتعلق بتفضيل المهمة لا بالفارق في VRAM."}},{"@type":"Question","name":"هل يمكنني تشغيل النماذج المقطّرة من DeepSeek-R1 مع Ollama؟","acceptedAnswer":{"@type":"Answer","text":"نعم. شغّل ollama run deepseek-r1:7b للمقطّر 7B أو ollama run deepseek-r1:32b للـ32B. يُنزّل Ollama Q4_K_M افتراضياً."}},{"@type":"Question","name":"أيّهما أفضل للنصوص الصينية: DeepSeek أم Qwen؟","acceptedAnswer":{"@type":"Answer","text":"خيارنا Qwen3 الذي يذكر مطوّره أنه يدعم أكثر من 100 لغة ولهجة. ومقطّرات R1 مبنية على Qwen2.5 (و8B و70B على Llama)، فاختبر كليهما على نصوصك."}},{"@type":"Question","name":"أيّ نموذج أستخدم للرياضيات مع 8 جيجابايت VRAM؟","acceptedAnswer":{"@type":"Answer","text":"كلاهما مناسب. يعلن Qwen3 8B نسبة 97.4% في MATH-500 مع التفكير و87.4% دونه؛ ويعلن DeepSeek-R1-Distill-Qwen-7B نسبة 92.8% ويكتب الخطوات افتراضياً. والأرقام من اختبارات مختلفة للمطورين."}},{"@type":"Question","name":"هل تشغيل DeepSeek-R1 محلياً يتوافق مع قوانين البيانات؟","acceptedAnswer":{"@type":"Answer","text":"يُبقي التشغيل المحلي بياناتك على عتادك، ما قد يساعد في التزامات حماية البيانات. لكنه لا يضمن الامتثال بحد ذاته؛ فالأمر يتوقف على البيانات والغرض والنظام كله. استشر محامياً."}},{"@type":"Question","name":"هل يوجد نموذج Qwen أحدث من النماذج المقارَنة هنا؟","acceptedAnswer":{"@type":"Answer","text":"نعم. وفق المستودع الرسمي لـ Qwen4، نشرت Qwen الأوزان المفتوحة لنموذج Qwen4-35B-A3B في 4 ديسمبر 2026. وتصفه بطاقة النموذج بأنه نموذج mixture-of-experts برخصة Apache 2.0، ولم تختبره PromptQuorum."}}],
    },
  },

  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-26',
    dateModified: '2026-12-11',
    next_refresh_due: '2026-11-26',
    designSkin: 'hub',
    theme: 'Overview & Reference',
    title: 'DeepSeek vs Qwen: Lokaler LLM-Vergleich 2026',
    seoTitle: 'DeepSeek vs Qwen lokal 2026: Benchmarks & VRAM-Vergleich',
    intro:
      "Beide Familien melden starke Mathe-Werte: Qwen3 32B erreicht mit Thinking-Modus 97,2 % bei MATH-500, DeepSeek-R1-Distill-Qwen-32B 94,3 %. Ohne Thinking meldet Qwen3 32B 88,6 %. Für Code wählen wir ein Code-Modell wie Qwen3-Coder 30B oder Qwen2.5-Coder 32B. Bei gleicher Parameterzahl ist der VRAM-Bedarf gleich.",
    metaDescription:
      "DeepSeek-R1-Destillate vs. Qwen3 lokal: VRAM, von den Herstellern gemeldete MMLU-Redux- und MATH-500-Werte und eine Wahl je Hardwareklasse.",
    twitterDescription:
      "DeepSeek-R1-Destillate vs. Qwen3: gleicher VRAM, unterschiedliche Voreinstellungen. Mit Herstellerwerten und Empfehlungen.",
    readTime: '11 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    primaryTerm: 'DeepSeek vs Qwen lokaler LLM',
    targetKeywords: [
      'deepseek vs qwen lokal 2026',
      'deepseek r1 destilliert vs qwen2.5',
      'bester lokaler llm für mathematik',
      'qwen2.5 vs deepseek benchmark',
    ],
    leadAnswerBlock:
      "**Beide Familien melden starke Mathe-Werte: Qwen3 32B erreicht mit Thinking-Modus 97,2 % bei MATH-500, DeepSeek-R1-Distill-Qwen-32B 94,3 %. Ohne Thinking meldet Qwen3 32B 88,6 %. Für Code wählen wir ein Code-Modell wie Qwen3-Coder 30B oder Qwen2.5-Coder 32B. Bei gleicher Parameterzahl ist der VRAM-Bedarf gleich.**",
    quickAnswerTop: {
      en: {
        question: 'Which is better locally: DeepSeek or Qwen?',
        answer: "Both work well locally. Qwen3 reports higher MATH-500 scores with thinking mode on (97.2% vs 94.3% at 32B); the DeepSeek-R1 distills score higher than Qwen3 with thinking off. For code, pick a code-specific Qwen Coder model.",
        bullets: ["Math: Qwen3 32B 97.2% (thinking) / 88.6% (no thinking), DeepSeek distill 32B 94.3% on MATH-500","Code: our pick is Qwen3-Coder 30B or Qwen2.5-Coder 32B","Chinese text: our pick is Qwen3 8B–32B","Same VRAM: 7B/8B models need about 5.5 GB at Q4_K_M","Apple Silicon: both run on M-series unified memory"],
        updatedDate: "2026-12",
      },
      de: {
        question: 'Was ist besser lokal: DeepSeek oder Qwen?',
        answer: "Beide laufen lokal gut. Qwen3 meldet mit Thinking-Modus höhere MATH-500-Werte (97,2 % vs. 94,3 % bei 32B); ohne Thinking liegen die DeepSeek-R1-Destillate vorn. Für Code wählen Sie ein Qwen-Coder-Modell.",
        bullets: ["Mathematik: Qwen3 32B 97,2 % (Thinking) / 88,6 % (ohne), DeepSeek-Destillat 32B 94,3 % (MATH-500)","Code: unsere Wahl ist Qwen3-Coder 30B oder Qwen2.5-Coder 32B","Chinesischer Text: unsere Wahl ist Qwen3 8B–32B","Gleicher VRAM: 7B/8B-Modelle brauchen ca. 5,5 GB bei Q4_K_M"],
        updatedDate: "2026-12",
      },
      fr: { question: 'Lequel est le meilleur localement : DeepSeek ou Qwen ?', answer: "Les deux fonctionnent bien en local. Qwen3 annonce plus sur MATH-500 avec réflexion (97,2 % contre 94,3 % en 32B) ; sans réflexion, les distillats DeepSeek-R1 sont devant. Pour le code, choisissez un modèle Qwen Coder.", bullets: ["Maths : Qwen3 32B 97,2 % (réflexion) / 88,6 % (sans), distillat DeepSeek 32B 94,3 % (MATH-500)","Code : notre choix est Qwen3-Coder 30B ou Qwen2.5-Coder 32B","Texte chinois : notre choix est Qwen3 8B–32B","Même VRAM : les modèles 7B/8B demandent environ 5,5 Go en Q4_K_M"], updatedDate: "2026-12" },
      ja: { question: 'DeepSeekとQwenどちらが優れている？', answer: "どちらもローカルで十分使えます。MATH-500は思考モードのQwen3が高く（32Bで97.2%対94.3%）、思考なしではDeepSeek-R1蒸留版が上です。コードにはQwen Coderを選びます。", bullets: ["数学：Qwen3 32Bは97.2%（思考あり）/ 88.6%（なし）、DeepSeek蒸留32Bは94.3%（MATH-500）","コード：おすすめはQwen3-Coder 30BかQwen2.5-Coder 32B","中国語テキスト：おすすめはQwen3 8B〜32B","VRAMは同じ：7B/8BモデルはQ4_K_Mで約5.5 GB"], updatedDate: "2026-12" },
      zh: { question: 'DeepSeek 和 Qwen 哪个本地运行更好？', answer: "两者本地运行都很好用。开启思考时Qwen3的MATH-500更高（32B为97.2%对94.3%）；关闭思考时DeepSeek-R1蒸馏版更高。写代码请选Qwen Coder模型。", bullets: ["数学：Qwen3 32B为97.2%（思考）/ 88.6%（不思考），DeepSeek蒸馏32B为94.3%（MATH-500）","代码：我们选Qwen3-Coder 30B或Qwen2.5-Coder 32B","中文文本：我们选Qwen3 8B–32B","显存相同：7B/8B模型Q4_K_M约需5.5 GB"], updatedDate: "2026-12" },
    },
    toc: [
      { label: 'Zusammenfassung', anchor: 'tldr' },
      { label: 'Benchmark-Tabelle', anchor: 'benchmark-table' },
      { label: 'Hardware-Stufen', anchor: 'hardware-tiers' },
      { label: 'DeepSeek-Modelle erklärt', anchor: 'deepseek-models' },
      { label: 'Qwen3-Modelle erklärt', anchor: 'qwen-models' },
      { label: 'Mac vs NVIDIA', anchor: 'mac-vs-nvidia' },
      { label: 'Anwendungsfälle', anchor: 'use-case-verdicts' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    snippetBlocks: [{"type":"one-sentence","content":"Bei gleicher Größe brauchen DeepSeek-R1-Destillate und Qwen3 denselben VRAM; Qwen3 meldet mit Thinking höhere Mathe-Werte, die Destillate schreiben ihre Gedankengänge standardmäßig aus."},{"type":"plain-terms","content":"DeepSeek hat ein großes Reasoning-Modell (R1) und kleinere destillierte Versionen für den Heimrechner veröffentlicht. Qwen3 ist Alibabas Allzweck-Familie. Das 7B-Destillat und Qwen3 8B passen je in ca. 5,5 GB VRAM. Die Werte stammen aus den eigenen Tests der Hersteller."}],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Zusammenfassung',
        isTldr: true,
        items: ["Gleicher VRAM: 7B/8B brauchen ca. 5,5 GB bei Q4_K_M; beide 32B brauchen 20,5 GB","Mathematik (MATH-500, Herstellerangaben): Qwen3 32B 97,2 % mit / 88,6 % ohne Thinking; DeepSeek-Destillat 32B 94,3 %","Code: unsere Wahl ist ein Code-Modell, Qwen3-Coder 30B oder Qwen2.5-Coder 32B","Chinesisch: unsere Wahl ist Qwen3","Gedankenketten: DeepSeek-R1-Destillate erzeugen sie standardmäßig; bei Qwen3 ist der Thinking-Modus umschaltbar","DSGVO: beide können vollständig lokal laufen; die Konformität hängt dennoch vom Gesamtsystem ab"],
      },
      benchmarkTable: {
        id: 'benchmark-table',
        title: 'Direkte Benchmark-Tabelle',
        content: "Die Werte sind Herstellerangaben (Qwen3 Technical Report und DeepSeek-Modellkarte) aus unterschiedlichen Testaufbauten; Qwen3 mit Thinking (ohne: 87,4 / 90,0 / 88,6 bei MATH-500). Geschwindigkeit gemessen auf NVIDIA RTX 4090 (24 GB VRAM). Die Geschwindigkeitsspalte bezieht sich auf Q4_K_M-Quantisierung.",
        columns: ["Modell","VRAM","MMLU-Redux (%)","MATH-500 (%)","Geschwindigkeit"],
        rows: [{"Modell":"Qwen3 8B","VRAM":"5,5 GB","MMLU-Redux (%)":"87,5","MATH-500 (%)":"97,4","Geschwindigkeit":"50–80 Tok/s"},{"Modell":"DS-R1-Distill-Qwen 7B","VRAM":"5,5 GB","MMLU-Redux (%)":"—","MATH-500 (%)":"92,8","Geschwindigkeit":"50–80 Tok/s"},{"Modell":"Qwen3 14B","VRAM":"9,5 GB","MMLU-Redux (%)":"88,6","MATH-500 (%)":"96,8","Geschwindigkeit":"30–50 Tok/s"},{"Modell":"DS-R1-Distill-Qwen 14B","VRAM":"9,5 GB","MMLU-Redux (%)":"84,1","MATH-500 (%)":"93,9","Geschwindigkeit":"30–50 Tok/s"},{"Modell":"Qwen3 32B","VRAM":"20,5 GB","MMLU-Redux (%)":"90,9","MATH-500 (%)":"97,2","Geschwindigkeit":"15–30 Tok/s"},{"Modell":"DS-R1-Distill-Qwen 32B","VRAM":"20,5 GB","MMLU-Redux (%)":"88,2","MATH-500 (%)":"94,3","Geschwindigkeit":"15–30 Tok/s"}],
      },
      hardwareTiers: {
        id: 'hardware-tiers',
        title: 'Welches Modell bei welcher Hardware-Stufe',
        content: 'VRAM-Anforderungen sind bei beiden Familien identisch. Die Wahl zwischen DeepSeek und Qwen ist eine Aufgaben-Präferenz, keine Hardware-Einschränkung.',
        items: ["**8 GB VRAM (RTX 4060 / M2 16 GB):** Qwen3 8B für Programmierung/Chat; DS-R1-Distill-Qwen-7B für Mathe-Nachhilfe","**12 GB VRAM (RTX 4070 / M2 Pro 24 GB):** Qwen3 14B für allgemeine Nutzung; DS-R1-Distill-Qwen-14B für Argumentationsketten","**24 GB VRAM (RTX 4090 / M3 Max 48 GB):** Qwen2.5-Coder 32B — bestes Allround-Modell in diesem Tier","**48 GB+ (M2/M3 Ultra / RTX 4090 Dual):** Qwen3 32B in Q8_0 (~35 GB) für höhere Qualität als Q4_K_M","**Nur CPU (32+ GB RAM):** Qwen3 8B oder DS-R1-Distill 7B — beide laufen bei 3–8 Tok/s auf modernen Laptop-CPUs"],
      },
      deepseekModels: {
        id: 'deepseek-models',
        title: 'DeepSeek-Lokalmodelle erklärt',
        content: 'DeepSeek-R1 ist ein 671B MoE-Modell, das Server-Hardware erfordert. Für lokale Nutzung sind die destillierten Versionen die praktische Option.',
        items: ["**DeepSeek-R1-Distill-Qwen-7B:** 5,5 GB VRAM bei Q4_K_M. Basiert auf Qwen2.5-Math-7B. 92,8 % bei MATH-500 (DeepSeek-Modellkarte). Standardmäßig lange Gedankenketten.","**DeepSeek-R1-Distill-Qwen-14B:** 9,5 GB VRAM. Basiert auf Qwen2.5-14B. 93,9 % bei MATH-500.","**DeepSeek-R1-Distill-Qwen-32B:** 20,5 GB VRAM. Basiert auf Qwen2.5-32B. 94,3 % bei MATH-500.","**DeepSeek-V3 (vollständig):** 671B MoE, 400+ GB RAM bei Q4: für Consumer-Hardware unpraktisch.","Ollama-Befehl: `ollama run deepseek-r1:7b`"],
      },
      qwenModels: {
        id: 'qwen-models',
        title: 'Qwen3-Lokalmodelle erklärt',
        content: "Alibaba hat Qwen3 im April 2025 unter der Apache-2.0-Lizenz veröffentlicht. Inzwischen gibt es neuere Generationen, darunter Qwen3.6 und das offene Qwen4-35B-A3B (4. Dezember 2026). Dieser Leitfaden vergleicht Qwen3, das sich weiterhin lokal nutzen lässt.",
        items: ["**Qwen3 8B:** 5,5 GB VRAM. Unsere Allzweck-Wahl in dieser Größe. 97,4 % MATH-500 mit Thinking, 87,4 % ohne.","**Qwen3 14B:** 9,5 GB VRAM. Ausgewogen für 12-GB-Karten. 88,6 % MMLU-Redux (Thinking).","**Qwen3 32B:** 20,5 GB VRAM. 90,9 % MMLU-Redux und 97,2 % MATH-500 mit Thinking.","**Qwen Coder (Qwen3-Coder 30B oder Qwen2.5-Coder 32B):** auf Code-Erzeugung und -Review abgestimmt.","Ollama-Befehl: `ollama run qwen3:14b`"],
      },
      macVsNvidia: {
        id: 'mac-vs-nvidia',
        title: 'Apple Silicon vs NVIDIA: Beide Familien betreiben',
        content: 'Beide Modell-Familien laufen gut auf Apple Silicon via Ollama oder llama.cpp mit Metal-Beschleunigung.',
        columns: ['Hardware', 'Beste Modell-Stufe', 'Geschw. (7B)', 'Geschw. (32B)', 'Hinweise'],
        rows: [{"Hardware":"M2/M3 16 GB","Beste Modell-Stufe":"Nur 7B","Geschw. (7B)":"30–50 Tok/s","Geschw. (32B)":"N/A","Hinweise":"Beide 7B/8B-Modelle passen"},{"Hardware":"M3 Max 48 GB","Beste Modell-Stufe":"32B komfortabel","Geschw. (7B)":"80–120 Tok/s","Geschw. (32B)":"15–25 Tok/s","Hinweise":"Bestes Consumer-Apple für 32B"},{"Hardware":"RTX 4090 24 GB","Beste Modell-Stufe":"32B","Geschw. (7B)":"100–150 Tok/s","Geschw. (32B)":"18–28 Tok/s","Hinweise":"Beste Einzel-GPU für 32B"}],
      },
      useCaseVerdicts: {
        id: 'use-case-verdicts', image: '/images/deepseek-vs-qwen-local-comparison-2026-use-case-decision-de.svg', imageCaption: "Entscheidungshilfe DeepSeek vs. Qwen: DeepSeek-R1-Destillate für Mathe-Nachhilfe und sichtbares Schlussfolgern, Qwen3-Coder für Code, Qwen3 für chinesischen Chat.",
        title: 'Anwendungsfall-Urteile',
        content: 'Ein-Satz-Antwort für jeden häufigen lokalen LLM-Anwendungsfall:',
        items: ["**Mathe-Nachhilfe:** DS-R1-Distill-Qwen-7B, zeigt standardmäßig die Rechenschritte (92,8 % MATH-500). Qwen3 8B meldet mit Thinking 97,4 % und ist ebenfalls eine gute Wahl.","**Code-Erzeugung/-Review:** Qwen3-Coder 30B oder Qwen2.5-Coder 32B.","**Chinesischsprachiger Chat:** Qwen3 8B.","**Schritt-für-Schritt-Analyse:** DS-R1-Distill-Qwen-14B, mit standardmäßig expliziten Gedankenketten.","**Allgemeiner Assistent (8 GB VRAM):** Qwen3 8B, für kurze Antworten ohne Thinking."],
      },
      faqSection: {
        id: 'faq',
        title: '常见问题',
        faqs: [{"q":"Ist DeepSeek-R1 dasselbe wie die destillierten Modelle?","a":"Nein. DeepSeek-R1 ist das 671B-MoE-Modell. Die destillierten Versionen (7B, 14B, 32B) sind separate dichte Modelle — praktisch für lokale Nutzung."},{"q":"Benötigen DeepSeek und Qwen denselben VRAM?","a":"Ja, bei gleicher Quantisierung. Beide 7B/8B-Modelle benötigen ca. 5,5 GB bei Q4_K_M; beide 32B-Modelle benötigen 20,5 GB."},{"q":"Was ist besser für chinesischen Text: DeepSeek oder Qwen?","a":"Unsere Wahl ist Qwen3, das laut Hersteller über 100 Sprachen und Dialekte unterstützt. Die R1-Destillate basieren auf Qwen2.5 (8B und 70B auf Llama); testen Sie beide mit Ihren eigenen Texten."},{"q":"Muss ich bei der Verwendung dieser Modelle die DSGVO beachten?","a":"Bei lokaler Ausführung bleiben Ihre Eingaben auf Ihrer Hardware, was die DSGVO-Arbeit erleichtern kann. Konformität entsteht dadurch nicht automatisch; sie hängt von Daten, Zweck und Gesamtsystem ab. Klären Sie das mit Ihrem Datenschutzbeauftragten."},{"q":"Welches Modell für Mathe bei 8 GB VRAM?","a":"Beide eignen sich. Qwen3 8B meldet 97,4 % bei MATH-500 mit Thinking und 87,4 % ohne; DeepSeek-R1-Distill-Qwen-7B meldet 92,8 % und schreibt die Schritte standardmäßig aus. Die Werte stammen aus unterschiedlichen Herstellertests."},{"q":"Welche Lizenz haben diese Modelle?","a":"Qwen3 verwendet Apache 2.0 — kommerzielle Nutzung ist erlaubt. DeepSeek-R1-Destillate verwenden die MIT-Lizenz. Beide sind für kommerzielle Deployments geeignet."},{"q":"Gibt es ein neueres Qwen-Modell als die hier verglichenen?","a":"Ja. Laut dem [offiziellen Qwen4-Repository](https://github.com/QwenLM/Qwen4) hat Qwen am 4. Dezember 2026 die offenen Gewichte von Qwen4-35B-A3B veröffentlicht. Laut Modellkarte ist es ein Mixture-of-Experts-Modell unter Apache 2.0; PromptQuorum hat es nicht getestet."}],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Verwandte Artikel',
        items: [
          '[Qwen Lokal-Deployment-Guide 2026](/de/local-llms/qwen-local-deployment-guide) — Vollständige Hardware-Tabelle für alle Qwen3-Varianten',
          '[GPU-Kaufratgeber für lokale LLMs 2026](/de/power-local-llm/best-gpu-buying-guide-local-llm) — RTX 4060 vs 4070 vs 4090',
          '[Qwen vs Llama vs Mistral 2026](/de/local-llms/qwen-vs-llama-vs-mistral) — Drei-Wege-Vergleich',
          '[Qwen Lokales Deployment: Vollständiger Produktionsleitfaden 2026](/de/power-local-llm/qwen-local-deployment-complete-guide) -- vollständiges Produktions-Setup für Qwen-Modelle — Docker, API-Server, Multi-GPU',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'DeepSeek vs Qwen: Lokaler LLM-Vergleich 2026',
      description: "DeepSeek-R1-Destillate vs. Qwen3 lokal: VRAM, MMLU-Redux- und MATH-500-Werte laut Hersteller und Empfehlungen je Hardwareklasse.",
      url: 'https://www.promptquorum.com/de/power-local-llm/deepseek-vs-qwen-local-comparison-2026',
      inLanguage: 'de',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-05-26',
      dateModified: '2026-12-11',
      about: [{ '@type': 'Thing', name: 'DeepSeek-R1' }, { '@type': 'Thing', name: 'Qwen3' }],
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'de',
      mainEntity: [{"@type":"Question","name":"Ist DeepSeek-R1 dasselbe wie die destillierten Modelle?","acceptedAnswer":{"@type":"Answer","text":"Nein. DeepSeek-R1 ist das 671B-MoE-Modell. Die destillierten Versionen (7B, 14B, 32B) sind separate dichte Modelle — praktisch für lokale Nutzung."}},{"@type":"Question","name":"Benötigen DeepSeek und Qwen denselben VRAM?","acceptedAnswer":{"@type":"Answer","text":"Ja, bei gleicher Quantisierung. Beide 7B/8B-Modelle benötigen ca. 5,5 GB bei Q4_K_M; beide 32B-Modelle benötigen 20,5 GB."}},{"@type":"Question","name":"Was ist besser für chinesischen Text: DeepSeek oder Qwen?","acceptedAnswer":{"@type":"Answer","text":"Unsere Wahl ist Qwen3, das laut Hersteller über 100 Sprachen und Dialekte unterstützt. Die R1-Destillate basieren auf Qwen2.5 (8B und 70B auf Llama); testen Sie beide mit Ihren eigenen Texten."}},{"@type":"Question","name":"Muss ich bei der Verwendung dieser Modelle die DSGVO beachten?","acceptedAnswer":{"@type":"Answer","text":"Bei lokaler Ausführung bleiben Ihre Eingaben auf Ihrer Hardware, was die DSGVO-Arbeit erleichtern kann. Konformität entsteht dadurch nicht automatisch; sie hängt von Daten, Zweck und Gesamtsystem ab. Klären Sie das mit Ihrem Datenschutzbeauftragten."}},{"@type":"Question","name":"Welches Modell für Mathe bei 8 GB VRAM?","acceptedAnswer":{"@type":"Answer","text":"Beide eignen sich. Qwen3 8B meldet 97,4 % bei MATH-500 mit Thinking und 87,4 % ohne; DeepSeek-R1-Distill-Qwen-7B meldet 92,8 % und schreibt die Schritte standardmäßig aus. Die Werte stammen aus unterschiedlichen Herstellertests."}},{"@type":"Question","name":"Welche Lizenz haben diese Modelle?","acceptedAnswer":{"@type":"Answer","text":"Qwen3 verwendet Apache 2.0 — kommerzielle Nutzung ist erlaubt. DeepSeek-R1-Destillate verwenden die MIT-Lizenz. Beide sind für kommerzielle Deployments geeignet."}},{"@type":"Question","name":"Gibt es ein neueres Qwen-Modell als die hier verglichenen?","acceptedAnswer":{"@type":"Answer","text":"Ja. Laut dem offiziellen Qwen4-Repository hat Qwen am 4. Dezember 2026 die offenen Gewichte von Qwen4-35B-A3B veröffentlicht. Laut Modellkarte ist es ein Mixture-of-Experts-Modell unter Apache 2.0; PromptQuorum hat es nicht getestet."}}],
    },
  },

  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-26',
    dateModified: '2026-12-11',
    next_refresh_due: '2026-11-26',
    designSkin: 'hub',
    theme: 'Overview & Reference',
    title: 'DeepSeek vs Qwen : Comparaison LLM local 2026',
    seoTitle: 'DeepSeek vs Qwen local 2026 : Benchmarks & comparatif VRAM',
    intro:
      "Les deux familles annoncent de bons scores en maths : Qwen3 32B atteint 97,2 % sur MATH-500 avec le mode réflexion, DeepSeek-R1-Distill-Qwen-32B 94,3 %. Sans réflexion, Qwen3 32B annonce 88,6 %. Pour le code, nous choisissons un modèle dédié comme Qwen3-Coder 30B ou Qwen2.5-Coder 32B. À nombre de paramètres égal, la VRAM est la même.",
    metaDescription:
      "DeepSeek-R1 distillé ou Qwen3 en local : VRAM, scores MMLU-Redux et MATH-500 publiés par les éditeurs et un choix par niveau de matériel.",
    twitterDescription:
      "DeepSeek-R1 distillé ou Qwen3 : même VRAM, réglages par défaut différents. Chiffres des éditeurs et recommandations.",
    readTime: '11 min de lecture',
    educationalLevel: 'Intermediate',
    primaryTerm: 'DeepSeek vs Qwen LLM local',
    targetKeywords: ['deepseek vs qwen llm local 2026', 'deepseek r1 distillé vs qwen2.5', 'meilleur llm local maths'],
    leadAnswerBlock:
      "**Les deux familles annoncent de bons scores en maths : Qwen3 32B atteint 97,2 % sur MATH-500 avec le mode réflexion, DeepSeek-R1-Distill-Qwen-32B 94,3 %. Sans réflexion, Qwen3 32B annonce 88,6 %. Pour le code, nous choisissons un modèle dédié comme Qwen3-Coder 30B ou Qwen2.5-Coder 32B. À nombre de paramètres égal, la VRAM est la même.**",
    quickAnswerTop: {
      en: { question: 'Which is better locally: DeepSeek or Qwen?', answer: "Both work well locally. Qwen3 reports higher MATH-500 scores with thinking mode on (97.2% vs 94.3% at 32B); the DeepSeek-R1 distills score higher than Qwen3 with thinking off. For code, pick a code-specific Qwen Coder model.", bullets: ["Math: Qwen3 32B 97.2% (thinking) / 88.6% (no thinking), DeepSeek distill 32B 94.3% on MATH-500","Code: our pick is Qwen3-Coder 30B or Qwen2.5-Coder 32B","Chinese text: our pick is Qwen3 8B–32B","Same VRAM: 7B/8B models need about 5.5 GB at Q4_K_M","Apple Silicon: both run on M-series unified memory"], updatedDate: "2026-12" },
      de: { question: 'Was ist besser lokal: DeepSeek oder Qwen?', answer: "Beide laufen lokal gut. Qwen3 meldet mit Thinking-Modus höhere MATH-500-Werte (97,2 % vs. 94,3 % bei 32B); ohne Thinking liegen die DeepSeek-R1-Destillate vorn. Für Code wählen Sie ein Qwen-Coder-Modell.", bullets: ["Mathematik: Qwen3 32B 97,2 % (Thinking) / 88,6 % (ohne), DeepSeek-Destillat 32B 94,3 % (MATH-500)","Code: unsere Wahl ist Qwen3-Coder 30B oder Qwen2.5-Coder 32B","Chinesischer Text: unsere Wahl ist Qwen3 8B–32B","Gleicher VRAM: 7B/8B-Modelle brauchen ca. 5,5 GB bei Q4_K_M"], updatedDate: "2026-12" },
      fr: { question: 'Lequel est le meilleur localement : DeepSeek ou Qwen ?', answer: "Les deux fonctionnent bien en local. Qwen3 annonce plus sur MATH-500 avec réflexion (97,2 % contre 94,3 % en 32B) ; sans réflexion, les distillats DeepSeek-R1 sont devant. Pour le code, choisissez un modèle Qwen Coder.", bullets: ["Maths : Qwen3 32B 97,2 % (réflexion) / 88,6 % (sans), distillat DeepSeek 32B 94,3 % (MATH-500)","Code : notre choix est Qwen3-Coder 30B ou Qwen2.5-Coder 32B","Texte chinois : notre choix est Qwen3 8B–32B","Même VRAM : les modèles 7B/8B demandent environ 5,5 Go en Q4_K_M"], updatedDate: "2026-12" },
      ja: { question: 'DeepSeekとQwenどちらが優れている？', answer: "どちらもローカルで十分使えます。MATH-500は思考モードのQwen3が高く（32Bで97.2%対94.3%）、思考なしではDeepSeek-R1蒸留版が上です。コードにはQwen Coderを選びます。", bullets: ["数学：Qwen3 32Bは97.2%（思考あり）/ 88.6%（なし）、DeepSeek蒸留32Bは94.3%（MATH-500）","コード：おすすめはQwen3-Coder 30BかQwen2.5-Coder 32B","中国語テキスト：おすすめはQwen3 8B〜32B","VRAMは同じ：7B/8BモデルはQ4_K_Mで約5.5 GB"], updatedDate: "2026-12" },
      zh: { question: 'DeepSeek 和 Qwen 哪个本地运行更好？', answer: "两者本地运行都很好用。开启思考时Qwen3的MATH-500更高（32B为97.2%对94.3%）；关闭思考时DeepSeek-R1蒸馏版更高。写代码请选Qwen Coder模型。", bullets: ["数学：Qwen3 32B为97.2%（思考）/ 88.6%（不思考），DeepSeek蒸馏32B为94.3%（MATH-500）","代码：我们选Qwen3-Coder 30B或Qwen2.5-Coder 32B","中文文本：我们选Qwen3 8B–32B","显存相同：7B/8B模型Q4_K_M约需5.5 GB"], updatedDate: "2026-12" },
    },
    toc: [
      { label: 'Résumé', anchor: 'tldr' },
      { label: 'Tableau de benchmarks', anchor: 'benchmark-table' },
      { label: 'Niveaux matériels', anchor: 'hardware-tiers' },
      { label: 'Modèles DeepSeek', anchor: 'deepseek-models' },
      { label: 'Modèles Qwen3', anchor: 'qwen-models' },
      { label: 'Mac vs NVIDIA', anchor: 'mac-vs-nvidia' },
      { label: 'Verdicts par usage', anchor: 'use-case-verdicts' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    snippetBlocks: [{"type":"one-sentence","content":"À taille égale, les distillats DeepSeek-R1 et Qwen3 demandent la même VRAM ; Qwen3 avec réflexion annonce de meilleurs scores en maths et les distillats écrivent leur raisonnement par défaut."},{"type":"plain-terms","content":"DeepSeek a publié un grand modèle de raisonnement (R1) et des versions distillées plus petites pour un PC personnel. Qwen3 est la famille polyvalente d’Alibaba. Le distillat 7B et Qwen3 8B tiennent chacun dans environ 5,5 Go de VRAM. Les scores viennent des tests de chaque éditeur."}],
    sections: {
      tldr: { id: 'tldr', title: 'Résumé', isTldr: true, items: ["Même VRAM : 7B/8B demandent environ 5,5 Go en Q4_K_M ; les deux 32B 20,5 Go","Maths (MATH-500, chiffres éditeurs) : Qwen3 32B 97,2 % avec / 88,6 % sans réflexion ; distillat DeepSeek 32B 94,3 %","Code : notre choix est un modèle dédié, Qwen3-Coder 30B ou Qwen2.5-Coder 32B","Texte chinois : notre choix est Qwen3","Raisonnement : les distillats DeepSeek-R1 produisent des chaînes de pensée par défaut","RGPD : les deux peuvent tourner entièrement en local ; la conformité dépend toutefois de tout le système"] },
      benchmarkTable: { id: 'benchmark-table', title: 'Tableau de benchmarks direct', content: "Scores publiés par les éditeurs (rapport technique Qwen3 et fiche du modèle DeepSeek), obtenus avec des protocoles différents ; Qwen3 avec réflexion (sans : 87,4 / 90,0 / 88,6 sur MATH-500). La colonne vitesse correspond à la quantification Q4_K_M.", columns: ["Modèle","VRAM","MMLU-Redux (%)","MATH-500 (%)","Vitesse"], rows: [{"Modèle":"Qwen3 8B","VRAM":"5,5 Go","MMLU-Redux (%)":"87,5","MATH-500 (%)":"97,4","Vitesse":"50–80 t/s"},{"Modèle":"DS-R1-Distill-Qwen 7B","VRAM":"5,5 Go","MMLU-Redux (%)":"—","MATH-500 (%)":"92,8","Vitesse":"50–80 t/s"},{"Modèle":"Qwen3 32B","VRAM":"20,5 Go","MMLU-Redux (%)":"90,9","MATH-500 (%)":"97,2","Vitesse":"15–30 t/s"},{"Modèle":"DS-R1-Distill-Qwen 32B","VRAM":"20,5 Go","MMLU-Redux (%)":"88,2","MATH-500 (%)":"94,3","Vitesse":"15–30 t/s"}], },
      hardwareTiers: { id: 'hardware-tiers', title: 'Quel modèle à quel niveau matériel', content: 'Les besoins VRAM sont identiques entre les deux familles. Le choix est une préférence de tâche.', items: ["**8 Go VRAM (RTX 4060 / M2 16 Go) :** Qwen3 8B pour le code ; DS-R1-Distill-Qwen-7B pour les maths","**24 Go VRAM (RTX 4090 / M3 Max 48 Go) :** Qwen2.5-Coder 32B — meilleur modèle polyvalent","**CPU uniquement (32+ Go RAM) :** Qwen3 8B ou DS-R1-Distill 7B — 3–8 t/s sur CPU moderne"] },
      deepseekModels: { id: 'deepseek-models', title: 'Modèles locaux DeepSeek expliqués', content: 'DeepSeek-R1 est un modèle MoE 671B nécessitant du matériel serveur. Pour usage local, les versions distillées sont l\'option pratique.', items: ["**DS-R1-Distill-Qwen-7B :** 5,5 Go de VRAM. Basé sur Qwen2.5-Math-7B. 92,8 % sur MATH-500 (fiche DeepSeek).","**DS-R1-Distill-Qwen-32B :** 20,5 Go de VRAM. Basé sur Qwen2.5-32B. 94,3 % sur MATH-500.","Commande Ollama : `ollama run deepseek-r1:7b`"] },
      qwenModels: { id: 'qwen-models', title: 'Modèles locaux Qwen3 expliqués', content: "Alibaba a publié Qwen3 en avril 2025 sous licence Apache 2.0. Des générations plus récentes ont suivi, dont Qwen3.6 et le modèle à poids ouverts Qwen4-35B-A3B (4 décembre 2026). Ce guide compare Qwen3, toujours utilisable en local.", items: ["**Qwen3 8B :** 5,5 Go de VRAM. Notre choix polyvalent dans cette taille. 97,4 % sur MATH-500 avec réflexion, 87,4 % sans.","**Qwen Coder (Qwen3-Coder 30B ou Qwen2.5-Coder 32B) :** conçus pour générer et relire du code.","Commande Ollama : `ollama run qwen3:14b`"] },
      macVsNvidia: { id: 'mac-vs-nvidia', title: 'Apple Silicon vs NVIDIA', content: 'Les deux familles fonctionnent bien sur Apple Silicon via Ollama avec accélération Metal.', columns: ['Matériel', 'Meilleur tier', 'Vitesse (7B)', 'Vitesse (32B)'], rows: [{"Matériel":"M2/M3 16 Go","Meilleur tier":"7B uniquement","Vitesse (7B)":"30–50 t/s","Vitesse (32B)":"N/A"},{"Matériel":"M3 Max 48 Go","Meilleur tier":"32B confortablement","Vitesse (7B)":"80–120 t/s","Vitesse (32B)":"15–25 t/s"},{"Matériel":"RTX 4090 24 Go","Meilleur tier":"32B","Vitesse (7B)":"100–150 t/s","Vitesse (32B)":"18–28 t/s"}], },
      useCaseVerdicts: { id: 'use-case-verdicts', image: '/images/deepseek-vs-qwen-local-comparison-2026-use-case-decision-fr.svg', imageCaption: "Guide d’usage DeepSeek ou Qwen : distillats DeepSeek-R1 pour le soutien en maths et le raisonnement visible, Qwen3-Coder pour le code, Qwen3 pour le chat en chinois.", title: 'Verdicts par cas d\'usage', content: 'Réponse en une phrase pour chaque usage courant :', items: ["**Maths / cours particuliers :** DS-R1-Distill-Qwen-7B, qui montre les étapes par défaut (92,8 % MATH-500). Qwen3 8B annonce 97,4 % avec réflexion et convient aussi.","**Génération / relecture de code :** Qwen3-Coder 30B ou Qwen2.5-Coder 32B.","**Chat en chinois :** Qwen3 8B.","**RGPD :** les deux peuvent tourner en local ; la conformité dépend des données, de la finalité et de tout le système."] },
      faqSection: { id: 'faq', title: '常见问题', faqs: [{"q":"DeepSeek-R1 est-il identique aux modèles distillés ?","a":"Non. DeepSeek-R1 est le modèle MoE 671B. Les versions distillées (7B, 14B, 32B) sont des modèles denses séparés, pratiques pour usage local."},{"q":"DeepSeek et Qwen nécessitent-ils la même VRAM ?","a":"Oui, à quantisation équivalente. Les deux modèles 7B/8B nécessitent environ 5,5 Go en Q4_K_M ; les 32B nécessitent 20,5 Go."},{"q":"Lequel est le mieux pour le texte chinois ?","a":"Notre choix est Qwen3, qui selon son éditeur prend en charge plus de 100 langues et dialectes. Les distillats R1 reposent sur Qwen2.5 (8B et 70B sur Llama) : testez les deux sur vos textes."},{"q":"Ces modèles sont-ils conformes au RGPD ?","a":"En local, vos données restent sur votre matériel, ce qui peut faciliter le travail RGPD. Cela ne suffit pas à rendre un usage conforme : tout dépend des données, de la finalité et du système complet. Consultez un juriste."},{"q":"Existe-t-il un modèle Qwen plus récent que ceux comparés ici ?","a":"Oui. Selon le [dépôt officiel Qwen4](https://github.com/QwenLM/Qwen4), Qwen a publié les poids ouverts de Qwen4-35B-A3B le 4 décembre 2026. La fiche du modèle le présente comme un modèle mixture-of-experts sous licence Apache 2.0 ; PromptQuorum ne l’a pas testé."}] },
      relatedReading: { id: 'related-reading', title: 'Lectures connexes', items: ['[Guide de déploiement local Qwen 2026](/fr/local-llms/qwen-local-deployment-guide) — Tableau matériel complet', '[Guide d\'achat GPU pour LLM locaux 2026](/fr/power-local-llm/best-gpu-buying-guide-local-llm)', '[Qwen vs Llama vs Mistral 2026](/fr/local-llms/qwen-vs-llama-vs-mistral)', '[Déploiement Local de Qwen : Guide Complet de Production 2026](/fr/power-local-llm/qwen-local-deployment-complete-guide)'] },
    },
    schema: { '@context': 'https://schema.org', '@type': 'TechArticle', headline: 'DeepSeek vs Qwen : Comparaison LLM local 2026', description: "DeepSeek-R1 distillé ou Qwen3 en local : VRAM, scores MMLU-Redux et MATH-500 des éditeurs et choix par matériel.", url: 'https://www.promptquorum.com/fr/power-local-llm/deepseek-vs-qwen-local-comparison-2026', inLanguage: 'fr', author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' }, publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' }, datePublished: '2026-05-26', dateModified: '2026-12-11', about: [{ '@type': 'Thing', name: 'DeepSeek-R1' }, { '@type': 'Thing', name: 'Qwen3' }], speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] } },
    faqSchema: { '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage: 'fr', mainEntity: [{"@type":"Question","name":"DeepSeek-R1 est-il identique aux modèles distillés ?","acceptedAnswer":{"@type":"Answer","text":"Non. DeepSeek-R1 est le modèle MoE 671B. Les versions distillées (7B, 14B, 32B) sont des modèles denses séparés, pratiques pour usage local."}},{"@type":"Question","name":"DeepSeek et Qwen nécessitent-ils la même VRAM ?","acceptedAnswer":{"@type":"Answer","text":"Oui, à quantisation équivalente. Les deux modèles 7B/8B nécessitent environ 5,5 Go en Q4_K_M ; les 32B nécessitent 20,5 Go."}},{"@type":"Question","name":"Lequel est le mieux pour le texte chinois ?","acceptedAnswer":{"@type":"Answer","text":"Notre choix est Qwen3, qui selon son éditeur prend en charge plus de 100 langues et dialectes. Les distillats R1 reposent sur Qwen2.5 (8B et 70B sur Llama) : testez les deux sur vos textes."}},{"@type":"Question","name":"Ces modèles sont-ils conformes au RGPD ?","acceptedAnswer":{"@type":"Answer","text":"En local, vos données restent sur votre matériel, ce qui peut faciliter le travail RGPD. Cela ne suffit pas à rendre un usage conforme : tout dépend des données, de la finalité et du système complet. Consultez un juriste."}},{"@type":"Question","name":"Existe-t-il un modèle Qwen plus récent que ceux comparés ici ?","acceptedAnswer":{"@type":"Answer","text":"Oui. Selon le dépôt officiel Qwen4, Qwen a publié les poids ouverts de Qwen4-35B-A3B le 4 décembre 2026. La fiche du modèle le présente comme un modèle mixture-of-experts sous licence Apache 2.0 ; PromptQuorum ne l’a pas testé."}}] },
  },

  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-26',
    dateModified: '2026-12-11',
    next_refresh_due: '2026-11-26',
    designSkin: 'hub',
    theme: 'Overview & Reference',
    title: 'DeepSeek vs Qwen：ローカルLLM比較 2026',
    seoTitle: 'DeepSeek vs Qwen ローカルLLM 2026：ベンチマーク & VRAM比較ガイド',
    intro:
      "どちらの系列も数学で高いスコアを公表しています。MATH-500は、思考モードのQwen3 32Bが97.2%、DeepSeek-R1-Distill-Qwen-32Bが94.3%です。思考なしのQwen3 32Bは88.6%です。コードにはQwen3-Coder 30BやQwen2.5-Coder 32Bなどの専用モデルを選びます。同じパラメータ数なら必要なVRAMは同じです。",
    metaDescription:
      "DeepSeek-R1蒸留版とQwen3のローカル比較：VRAM、開発元公表のMMLU-ReduxとMATH-500、ハードウェア別の選び方。",
    twitterDescription:
      "DeepSeek-R1蒸留版とQwen3：VRAMは同じ、初期設定が異なります。開発元の数値とおすすめ。",
    readTime: '11分で読める',
    educationalLevel: 'Intermediate',
    primaryTerm: 'DeepSeek vs Qwen ローカルLLM',
    targetKeywords: ['deepseek vs qwen ローカル 2026', 'deepseek r1蒸留 vs qwen2.5', 'ローカルllm 数学'],
    leadAnswerBlock:
      "**どちらの系列も数学で高いスコアを公表しています。MATH-500は、思考モードのQwen3 32Bが97.2%、DeepSeek-R1-Distill-Qwen-32Bが94.3%です。思考なしのQwen3 32Bは88.6%です。コードにはQwen3-Coder 30BやQwen2.5-Coder 32Bなどの専用モデルを選びます。同じパラメータ数なら必要なVRAMは同じです。**",
    quickAnswerTop: {
      en: { question: 'Which is better locally: DeepSeek or Qwen?', answer: "Both work well locally. Qwen3 reports higher MATH-500 scores with thinking mode on (97.2% vs 94.3% at 32B); the DeepSeek-R1 distills score higher than Qwen3 with thinking off. For code, pick a code-specific Qwen Coder model.", bullets: ["Math: Qwen3 32B 97.2% (thinking) / 88.6% (no thinking), DeepSeek distill 32B 94.3% on MATH-500","Code: our pick is Qwen3-Coder 30B or Qwen2.5-Coder 32B","Chinese text: our pick is Qwen3 8B–32B","Same VRAM: 7B/8B models need about 5.5 GB at Q4_K_M","Apple Silicon: both run on M-series unified memory"], updatedDate: "2026-12" },
      de: { question: 'Was ist besser lokal: DeepSeek oder Qwen?', answer: "Beide laufen lokal gut. Qwen3 meldet mit Thinking-Modus höhere MATH-500-Werte (97,2 % vs. 94,3 % bei 32B); ohne Thinking liegen die DeepSeek-R1-Destillate vorn. Für Code wählen Sie ein Qwen-Coder-Modell.", bullets: ["Mathematik: Qwen3 32B 97,2 % (Thinking) / 88,6 % (ohne), DeepSeek-Destillat 32B 94,3 % (MATH-500)","Code: unsere Wahl ist Qwen3-Coder 30B oder Qwen2.5-Coder 32B","Chinesischer Text: unsere Wahl ist Qwen3 8B–32B","Gleicher VRAM: 7B/8B-Modelle brauchen ca. 5,5 GB bei Q4_K_M"], updatedDate: "2026-12" },
      fr: { question: 'Lequel est le meilleur localement ?', answer: "Les deux fonctionnent bien en local. Qwen3 annonce plus sur MATH-500 avec réflexion (97,2 % contre 94,3 % en 32B) ; sans réflexion, les distillats DeepSeek-R1 sont devant. Pour le code, choisissez un modèle Qwen Coder.", bullets: ["Maths : Qwen3 32B 97,2 % (réflexion) / 88,6 % (sans), distillat DeepSeek 32B 94,3 % (MATH-500)","Code : notre choix est Qwen3-Coder 30B ou Qwen2.5-Coder 32B","Texte chinois : notre choix est Qwen3 8B–32B","Même VRAM : les modèles 7B/8B demandent environ 5,5 Go en Q4_K_M"], updatedDate: "2026-12" },
      ja: { question: 'ローカルで優れているのはDeepSeekとQwenのどちら？', answer: "どちらもローカルで十分使えます。MATH-500は思考モードのQwen3が高く（32Bで97.2%対94.3%）、思考なしではDeepSeek-R1蒸留版が上です。コードにはQwen Coderを選びます。", bullets: ["数学：Qwen3 32Bは97.2%（思考あり）/ 88.6%（なし）、DeepSeek蒸留32Bは94.3%（MATH-500）","コード：おすすめはQwen3-Coder 30BかQwen2.5-Coder 32B","中国語テキスト：おすすめはQwen3 8B〜32B","VRAMは同じ：7B/8BモデルはQ4_K_Mで約5.5 GB"], updatedDate: "2026-12" },
      zh: { question: 'DeepSeek 和 Qwen 哪个本地运行更好？', answer: "两者本地运行都很好用。开启思考时Qwen3的MATH-500更高（32B为97.2%对94.3%）；关闭思考时DeepSeek-R1蒸馏版更高。写代码请选Qwen Coder模型。", bullets: ["数学：Qwen3 32B为97.2%（思考）/ 88.6%（不思考），DeepSeek蒸馏32B为94.3%（MATH-500）","代码：我们选Qwen3-Coder 30B或Qwen2.5-Coder 32B","中文文本：我们选Qwen3 8B–32B","显存相同：7B/8B模型Q4_K_M约需5.5 GB"], updatedDate: "2026-12" },
    },
    toc: [
      { label: 'まとめ', anchor: 'tldr' },
      { label: 'ベンチマーク表', anchor: 'benchmark-table' },
      { label: 'ハードウェア層別ガイド', anchor: 'hardware-tiers' },
      { label: 'DeepSeekモデル解説', anchor: 'deepseek-models' },
      { label: 'Qwen3モデル解説', anchor: 'qwen-models' },
      { label: 'Mac vs NVIDIA', anchor: 'mac-vs-nvidia' },
      { label: 'ユースケース別判定', anchor: 'use-case-verdicts' },
      { label: 'よくある質問', anchor: 'faq' },
    ],
    snippetBlocks: [{"type":"one-sentence","content":"同じサイズならDeepSeek-R1蒸留版とQwen3の必要VRAMは同じで、数学の公表スコアは思考モードのQwen3が高く、蒸留版は推論過程を標準で書き出します。"},{"type":"plain-terms","content":"DeepSeekは大型の推論モデル（R1）と、家庭で動く小型の蒸留版を公開しました。Qwen3はアリババの汎用系列です。7B蒸留版とQwen3 8BはそれぞれVRAM約5.5 GBに収まります。スコアは各開発元自身の試験結果です。"}],
    sections: {
      tldr: { id: 'tldr', title: 'まとめ', isTldr: true, items: ["VRAMは同じ：7B/8BはQ4_K_Mで約5.5 GB、32Bはどちらも20.5 GB","数学（MATH-500、開発元公表）：Qwen3 32Bは思考あり97.2%・なし88.6%、DeepSeek蒸留32Bは94.3%","コード：おすすめは専用モデルのQwen3-Coder 30BかQwen2.5-Coder 32B","中国語：おすすめはQwen3","推論チェーン：DeepSeek-R1蒸留版は標準で長い思考過程を出力"] },
      benchmarkTable: { id: 'benchmark-table', title: '直接ベンチマーク比較', content: "スコアは開発元の公表値（Qwen3技術報告書とDeepSeekのモデルカード）で、試験条件は異なります。Qwen3は思考モードの値です（思考なしのMATH-500：87.4 / 90.0 / 88.6）。速度の列はQ4_K_M量子化の値です。", columns: ["モデル","VRAM","MMLU-Redux (%)","MATH-500 (%)","速度（tok/s）"], rows: [{"モデル":"Qwen3 8B","VRAM":"5.5 GB","MMLU-Redux (%)":"87.5","MATH-500 (%)":"97.4","速度（tok/s）":"50–80"},{"モデル":"DS-R1-Distill-Qwen 7B","VRAM":"5.5 GB","MMLU-Redux (%)":"—","MATH-500 (%)":"92.8","速度（tok/s）":"50–80"},{"モデル":"Qwen3 32B","VRAM":"20.5 GB","MMLU-Redux (%)":"90.9","MATH-500 (%)":"97.2","速度（tok/s）":"15–30"},{"モデル":"DS-R1-Distill-Qwen 32B","VRAM":"20.5 GB","MMLU-Redux (%)":"88.2","MATH-500 (%)":"94.3","速度（tok/s）":"15–30"}], },
      hardwareTiers: { id: 'hardware-tiers', title: 'ハードウェア層別おすすめモデル', content: 'VRAM要件は両ファミリーで同一です。DeepSeekとQwenの選択はタスクの好みであり、ハードウェアの制約ではありません。', items: ["**8 GB VRAM（RTX 4060 / M2 16 GB）：** コーディング・チャットはQwen3 8B；数学tutoring はDS-R1-Distill-Qwen-7B","**24 GB VRAM（RTX 4090 / M3 Max 48 GB）：** Qwen2.5-Coder 32B——このティアで最高の汎用モデル","**CPUのみ（32+ GB RAM）：** Qwen3 8BまたはDS-R1-Distill 7B——3〜8 tok/sで動作"] },
      deepseekModels: { id: 'deepseek-models', title: 'DeepSeekローカルモデル解説', content: 'DeepSeek-R1は671B MoEモデルでサーバー用ハードウェアが必要です。ローカル利用には蒸留版が実用的な選択肢です。', items: ["**DS-R1-Distill-Qwen-7B：** VRAM 5.5 GB。Qwen2.5-Math-7Bがベース。MATH-500は92.8%（DeepSeekのモデルカード）。","**DS-R1-Distill-Qwen-32B：** VRAM 20.5 GB。Qwen2.5-32Bがベース。MATH-500は94.3%。","Ollamaコマンド：`ollama run deepseek-r1:7b`"] },
      qwenModels: { id: 'qwen-models', title: 'Qwen3ローカルモデル解説', content: "アリババは2025年4月にQwen3をApache 2.0ライセンスで公開しました。その後、Qwen3.6やオープンウェイトのQwen4-35B-A3B（2026年12月4日）など新しい世代が出ています。本ガイドは、今もローカルで実行できるQwen3を比較します。", items: ["**Qwen3 8B：** VRAM 5.5 GB。このサイズの汎用モデルとしておすすめ。MATH-500は思考あり97.4%、なし87.4%。","**Qwen Coder（Qwen3-Coder 30BまたはQwen2.5-Coder 32B）：** コード生成とレビュー向けに調整されています。","Ollamaコマンド：`ollama run qwen3:14b`"] },
      macVsNvidia: { id: 'mac-vs-nvidia', title: 'Apple Silicon vs NVIDIA', content: '両ファミリーともOllamaとMetal加速でApple Siliconで良好に動作します。', columns: ['ハードウェア', '最適モデル層', '速度（7B）', '速度（32B）'], rows: [{"ハードウェア":"M2/M3 16 GB","最適モデル層":"7Bのみ","速度（7B）":"30–50 tok/s","速度（32B）":"N/A"},{"ハードウェア":"M3 Max 48 GB","最適モデル層":"32B (快適)","速度（7B）":"80–120 tok/s","速度（32B）":"15–25 tok/s"},{"ハードウェア":"RTX 4090 24 GB","最適モデル層":"32B","速度（7B）":"100–150 tok/s","速度（32B）":"18–28 tok/s"}], },
      useCaseVerdicts: { id: 'use-case-verdicts', image: '/images/deepseek-vs-qwen-local-comparison-2026-use-case-decision-ja.svg', imageCaption: "DeepSeekとQwenの使い分け：数学の学習と推論の可視化にはDeepSeek-R1蒸留版、コードにはQwen3-Coder、中国語チャットにはQwen3。", title: 'ユースケース別判定', content: '各ユースケースに対する一文の回答：', items: ["**数学の学習支援：** DS-R1-Distill-Qwen-7B。解く過程を標準で示します（MATH-500 92.8%）。Qwen3 8Bも思考ありで97.4%を公表しており、良い選択肢です。","**コード生成・レビュー：** Qwen3-Coder 30BまたはQwen2.5-Coder 32B。","**中国語チャット：** Qwen3 8B。","**ステップごとの分析：** DS-R1-Distill-Qwen-14B。標準で明示的な思考過程を出力します。"] },
      faqSection: { id: 'faq', title: 'よくある質問', faqs: [{"q":"DeepSeek-R1と蒸留モデルは同じですか？","a":"いいえ。DeepSeek-R1は671B MoEモデルです。蒸留版（7B、14B、32B）はローカル利用のために訓練された別の高密度モデルです。"},{"q":"DeepSeekとQwenは同じVRAMを使いますか？","a":"はい、同じ量子化レベルで。7B/8Bモデルはどちらも約5.5 GB（Q4_K_M）が必要；両方の32Bは20.5 GBが必要です。"},{"q":"中国語テキストにはどちらが良いですか？","a":"おすすめはQwen3です。開発元は100以上の言語と方言に対応すると説明しています。R1蒸留版はQwen2.5（8Bと70BはLlama）がベースなので、ご自身の文章で両方を試してください。"},{"q":"8 GB VRAMで数学に最適なモデルは？","a":"どちらも使えます。Qwen3 8BはMATH-500で思考あり97.4%、なし87.4%、DeepSeek-R1-Distill-Qwen-7Bは92.8%を公表し、過程を標準で書き出します。数値は開発元ごとの別々の試験によるものです。"},{"q":"METI AIガイドラインへの対応は？","a":"ローカル実行ではデータが手元の機器にとどまるため、データ管理の対応に役立ちます。ただし、それだけで指針や法令への適合が保証されるわけではなく、データの種類、目的、システム全体によります。専門家にご確認ください。"},{"q":"ここで比較しているモデルより新しいQwenモデルはありますか？","a":"はい。[Qwen4の公式リポジトリ](https://github.com/QwenLM/Qwen4)によると、Qwenは2026年12月4日にQwen4-35B-A3Bのオープンウェイトを公開しました。モデルカードでは、Apache 2.0ライセンスのmixture-of-experts（MoE）モデルとされています。PromptQuorumはこのモデルをテストしていません。"}] },
      relatedReading: { id: 'related-reading', title: '関連記事', items: ['[Qwenローカル展開ガイド 2026](/ja/local-llms/qwen-local-deployment-guide) — 全Qwen3バリアントのハードウェア表', '[ローカルLLM向けGPU購入ガイド 2026](/ja/power-local-llm/best-gpu-buying-guide-local-llm)', '[Qwen vs Llama vs Mistral 2026](/ja/local-llms/qwen-vs-llama-vs-mistral)', '[Qwenローカルデプロイ完全ガイド2026：Docker・APIサーバー・マルチGPU](/ja/power-local-llm/qwen-local-deployment-complete-guide)'] },
    },
    schema: { '@context': 'https://schema.org', '@type': 'TechArticle', headline: 'DeepSeek vs Qwen：ローカルLLM比較 2026', description: "DeepSeek-R1蒸留版とQwen3のローカル比較：VRAM、開発元公表のMMLU-ReduxとMATH-500、ハードウェア別のおすすめ。", url: 'https://www.promptquorum.com/ja/power-local-llm/deepseek-vs-qwen-local-comparison-2026', inLanguage: 'ja', author: { '@type': 'Organization', name: 'PromptQuorum' }, publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' }, datePublished: '2026-05-26', dateModified: '2026-12-11', about: [{ '@type': 'Thing', name: 'DeepSeek-R1' }, { '@type': 'Thing', name: 'Qwen3' }], speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] } },
    faqSchema: { '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage: 'ja', mainEntity: [{"@type":"Question","name":"DeepSeek-R1と蒸留モデルは同じですか？","acceptedAnswer":{"@type":"Answer","text":"いいえ。DeepSeek-R1は671B MoEモデルです。蒸留版（7B、14B、32B）はローカル利用のために訓練された別の高密度モデルです。"}},{"@type":"Question","name":"DeepSeekとQwenは同じVRAMを使いますか？","acceptedAnswer":{"@type":"Answer","text":"はい、同じ量子化レベルで。7B/8Bモデルはどちらも約5.5 GB（Q4_K_M）が必要；両方の32Bは20.5 GBが必要です。"}},{"@type":"Question","name":"中国語テキストにはどちらが良いですか？","acceptedAnswer":{"@type":"Answer","text":"おすすめはQwen3です。開発元は100以上の言語と方言に対応すると説明しています。R1蒸留版はQwen2.5（8Bと70BはLlama）がベースなので、ご自身の文章で両方を試してください。"}},{"@type":"Question","name":"8 GB VRAMで数学に最適なモデルは？","acceptedAnswer":{"@type":"Answer","text":"どちらも使えます。Qwen3 8BはMATH-500で思考あり97.4%、なし87.4%、DeepSeek-R1-Distill-Qwen-7Bは92.8%を公表し、過程を標準で書き出します。数値は開発元ごとの別々の試験によるものです。"}},{"@type":"Question","name":"METI AIガイドラインへの対応は？","acceptedAnswer":{"@type":"Answer","text":"ローカル実行ではデータが手元の機器にとどまるため、データ管理の対応に役立ちます。ただし、それだけで指針や法令への適合が保証されるわけではなく、データの種類、目的、システム全体によります。専門家にご確認ください。"}},{"@type":"Question","name":"ここで比較しているモデルより新しいQwenモデルはありますか？","acceptedAnswer":{"@type":"Answer","text":"はい。Qwen4の公式リポジトリによると、Qwenは2026年12月4日にQwen4-35B-A3Bのオープンウェイトを公開しました。モデルカードでは、Apache 2.0ライセンスのmixture-of-experts（MoE）モデルとされています。PromptQuorumはこのモデルをテストしていません。"}}] },
  },

  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-26',
    dateModified: '2026-12-11',
    next_refresh_due: '2026-11-26',
    designSkin: 'hub',
    theme: 'Overview & Reference',
    title: 'DeepSeek vs Qwen：本地LLM对比 2026',
    seoTitle: 'DeepSeek vs Qwen 本地LLM 2026：VRAM、MMLU基准测试与模型推荐对比',
    intro:
      "两个系列公布的数学成绩都很高：开启思考模式的Qwen3 32B在MATH-500上为97.2%，DeepSeek-R1-Distill-Qwen-32B为94.3%。关闭思考时Qwen3 32B为88.6%。写代码我们选择Qwen3-Coder 30B或Qwen2.5-Coder 32B等专用模型。参数量相同时显存需求相同。本文提供直接基准对比表、硬件配置建议和每种常见使用场景的一句话结论。",
    metaDescription:
      "DeepSeek-R1蒸馏版与Qwen3本地对比：显存、厂商公布的MMLU-Redux和MATH-500成绩，以及按硬件档位的选择。",
    twitterDescription:
      "DeepSeek-R1蒸馏版与Qwen3：显存相同，默认行为不同。附厂商数据与建议。",
    readTime: '11分钟阅读',
    educationalLevel: 'Intermediate',
    primaryTerm: 'DeepSeek vs Qwen 本地LLM',
    targetKeywords: ['deepseek vs qwen 本地 2026', 'deepseek r1蒸馏 vs qwen2.5', '本地llm数学', 'qwen本地部署'],
    leadAnswerBlock:
      "**两个系列公布的数学成绩都很高：开启思考模式的Qwen3 32B在MATH-500上为97.2%，DeepSeek-R1-Distill-Qwen-32B为94.3%。关闭思考时Qwen3 32B为88.6%。写代码我们选择Qwen3-Coder 30B或Qwen2.5-Coder 32B等专用模型。参数量相同时显存需求相同。**",
    quickAnswerTop: {
      en: { question: 'Which is better locally: DeepSeek or Qwen?', answer: "Both work well locally. Qwen3 reports higher MATH-500 scores with thinking mode on (97.2% vs 94.3% at 32B); the DeepSeek-R1 distills score higher than Qwen3 with thinking off. For code, pick a code-specific Qwen Coder model.", bullets: ["Math: Qwen3 32B 97.2% (thinking) / 88.6% (no thinking), DeepSeek distill 32B 94.3% on MATH-500","Code: our pick is Qwen3-Coder 30B or Qwen2.5-Coder 32B","Chinese text: our pick is Qwen3 8B–32B","Same VRAM: 7B/8B models need about 5.5 GB at Q4_K_M","Apple Silicon: both run on M-series unified memory"], updatedDate: "2026-12" },
      de: { question: 'Was ist besser lokal: DeepSeek oder Qwen?', answer: "Beide laufen lokal gut. Qwen3 meldet mit Thinking-Modus höhere MATH-500-Werte (97,2 % vs. 94,3 % bei 32B); ohne Thinking liegen die DeepSeek-R1-Destillate vorn. Für Code wählen Sie ein Qwen-Coder-Modell.", bullets: ["Mathematik: Qwen3 32B 97,2 % (Thinking) / 88,6 % (ohne), DeepSeek-Destillat 32B 94,3 % (MATH-500)","Code: unsere Wahl ist Qwen3-Coder 30B oder Qwen2.5-Coder 32B","Chinesischer Text: unsere Wahl ist Qwen3 8B–32B","Gleicher VRAM: 7B/8B-Modelle brauchen ca. 5,5 GB bei Q4_K_M"], updatedDate: "2026-12" },
      fr: { question: 'Lequel est le meilleur localement ?', answer: "Les deux fonctionnent bien en local. Qwen3 annonce plus sur MATH-500 avec réflexion (97,2 % contre 94,3 % en 32B) ; sans réflexion, les distillats DeepSeek-R1 sont devant. Pour le code, choisissez un modèle Qwen Coder.", bullets: ["Maths : Qwen3 32B 97,2 % (réflexion) / 88,6 % (sans), distillat DeepSeek 32B 94,3 % (MATH-500)","Code : notre choix est Qwen3-Coder 30B ou Qwen2.5-Coder 32B","Texte chinois : notre choix est Qwen3 8B–32B","Même VRAM : les modèles 7B/8B demandent environ 5,5 Go en Q4_K_M"], updatedDate: "2026-12" },
      ja: { question: 'DeepSeekとQwenどちらが優れている？', answer: "どちらもローカルで十分使えます。MATH-500は思考モードのQwen3が高く（32Bで97.2%対94.3%）、思考なしではDeepSeek-R1蒸留版が上です。コードにはQwen Coderを選びます。", bullets: ["数学：Qwen3 32Bは97.2%（思考あり）/ 88.6%（なし）、DeepSeek蒸留32Bは94.3%（MATH-500）","コード：おすすめはQwen3-Coder 30BかQwen2.5-Coder 32B","中国語テキスト：おすすめはQwen3 8B〜32B","VRAMは同じ：7B/8BモデルはQ4_K_Mで約5.5 GB"], updatedDate: "2026-12" },
      zh: { question: 'DeepSeek 和 Qwen 哪个本地运行更好？', answer: "两者本地运行都很好用。开启思考时Qwen3的MATH-500更高（32B为97.2%对94.3%）；关闭思考时DeepSeek-R1蒸馏版更高。写代码请选Qwen Coder模型。", bullets: ["数学：Qwen3 32B为97.2%（思考）/ 88.6%（不思考），DeepSeek蒸馏32B为94.3%（MATH-500）","代码：我们选Qwen3-Coder 30B或Qwen2.5-Coder 32B","中文文本：我们选Qwen3 8B–32B","显存相同：7B/8B模型Q4_K_M约需5.5 GB"], updatedDate: "2026-12" },
    },
    toc: [
      { label: '摘要', anchor: 'tldr' },
      { label: '基准对比表', anchor: 'benchmark-table' },
      { label: '硬件配置建议', anchor: 'hardware-tiers' },
      { label: 'DeepSeek模型解析', anchor: 'deepseek-models' },
      { label: 'Qwen3模型解析', anchor: 'qwen-models' },
      { label: 'Mac vs NVIDIA', anchor: 'mac-vs-nvidia' },
      { label: '使用场景结论', anchor: 'use-case-verdicts' },
      { label: '常见问题', anchor: 'faq' },
    ],
    snippetBlocks: [{"type":"one-sentence","content":"同等规模下DeepSeek-R1蒸馏版与Qwen3显存需求相同；开启思考的Qwen3公布的数学成绩更高，而蒸馏版默认写出推理过程。"},{"type":"plain-terms","content":"DeepSeek发布了大型推理模型（R1）以及可在家用电脑运行的小型蒸馏版。Qwen3是阿里巴巴的通用模型系列。7B蒸馏版和Qwen3 8B各需约5.5 GB显存。成绩来自各厂商自己的测试。"}],
    sections: {
      tldr: { id: 'tldr', title: '摘要', isTldr: true, items: ["显存相同：7B/8B模型Q4_K_M约需5.5 GB；两款32B均需20.5 GB","数学（MATH-500，厂商数据）：Qwen3 32B思考97.2% / 不思考88.6%；DeepSeek蒸馏32B为94.3%","代码：我们选专用模型Qwen3-Coder 30B或Qwen2.5-Coder 32B","中文：我们选Qwen3","推理链：DeepSeek-R1蒸馏版默认生成长思维链；Qwen3的思考模式可开关","合规：两者都可完全本地运行，但合规性取决于整个系统"] },
      benchmarkTable: { id: 'benchmark-table', title: '基准测试直接对比', content: "成绩为厂商公布数据（Qwen3技术报告和DeepSeek模型卡），测试条件不同；Qwen3为思考模式数值（不思考时MATH-500：87.4 / 90.0 / 88.6）。速度在NVIDIA RTX 4090（24 GB显存）上测试。速度列对应Q4_K_M量化。", columns: ["模型","显存","MMLU-Redux (%)","MATH-500 (%)","速度（词元/秒）"], rows: [{"模型":"Qwen3 8B","显存":"5.5 GB","MMLU-Redux (%)":"87.5","MATH-500 (%)":"97.4","速度（词元/秒）":"50–80"},{"模型":"DS-R1蒸馏-Qwen 7B","显存":"5.5 GB","MMLU-Redux (%)":"—","MATH-500 (%)":"92.8","速度（词元/秒）":"50–80"},{"模型":"Qwen3 14B","显存":"9.5 GB","MMLU-Redux (%)":"88.6","MATH-500 (%)":"96.8","速度（词元/秒）":"30–50"},{"模型":"DS-R1蒸馏-Qwen 14B","显存":"9.5 GB","MMLU-Redux (%)":"84.1","MATH-500 (%)":"93.9","速度（词元/秒）":"30–50"},{"模型":"Qwen3 32B","显存":"20.5 GB","MMLU-Redux (%)":"90.9","MATH-500 (%)":"97.2","速度（词元/秒）":"15–30"},{"模型":"DS-R1蒸馏-Qwen 32B","显存":"20.5 GB","MMLU-Redux (%)":"88.2","MATH-500 (%)":"94.3","速度（词元/秒）":"15–30"}], },
      hardwareTiers: { id: 'hardware-tiers', title: '各硬件配置推荐模型', content: '两个系列在相同参数量下显存需求相同。选择DeepSeek还是Qwen取决于任务需求，而非硬件限制。', items: ["**8 GB显存（RTX 4060 / M2 16 GB统一内存）：** 编程/聊天选Qwen3 8B；数学辅导选DS-R1蒸馏-Qwen-7B","**12 GB显存（RTX 4070 / M2 Pro 24 GB）：** 通用任务选Qwen3 14B；推理链选DS-R1蒸馏-Qwen-14B","**24 GB显存（RTX 4090 / M3 Max 48 GB）：** Qwen2.5-Coder 32B——此配置下最佳全能模型","**48 GB+（M2/M3 Ultra / 双RTX 4090）：** Qwen3 32B 的 Q8_0 量化（约35 GB），质量高于 Q4_K_M","**仅CPU（32+ GB内存）：** Qwen3 8B或DS-R1蒸馏 7B——现代笔记本CPU上速度3–8词元/秒"] },
      deepseekModels: { id: 'deepseek-models', title: 'DeepSeek本地模型解析', content: 'DeepSeek-R1是671B MoE模型，需要服务器级硬件。本地使用的实用选择是蒸馏版本。', items: ["**DeepSeek-R1-Distill-Qwen-7B：** Q4_K_M约需5.5 GB显存。基于Qwen2.5-Math-7B。MATH-500为92.8%（DeepSeek模型卡）。默认生成长推理链。","**DeepSeek-R1-Distill-Qwen-14B：** 9.5 GB显存。基于Qwen2.5-14B。MATH-500为93.9%。","**DeepSeek-R1-Distill-Qwen-32B：** 20.5 GB显存。基于Qwen2.5-32B。MATH-500为94.3%。","**DeepSeek-V3（完整版）：** 671B MoE，Q4需400 GB以上内存，消费级硬件不现实。","Ollama命令：`ollama run deepseek-r1:7b`"] },
      qwenModels: { id: 'qwen-models', title: 'Qwen3本地模型解析', content: "阿里巴巴于2025年4月以Apache 2.0许可发布Qwen3。此后又推出了更新的版本，包括Qwen3.6和开放权重的Qwen4-35B-A3B（2026年12月4日）。本指南比较的是仍可本地运行的Qwen3。", items: ["**Qwen3 8B：** 5.5 GB显存。该规模下我们的通用之选。MATH-500思考97.4%，不思考87.4%。","**Qwen3 14B：** 9.5 GB显存。适合12 GB显卡的均衡之选。MMLU-Redux 88.6%（思考）。","**Qwen3 32B：** 20.5 GB显存。思考模式下MMLU-Redux 90.9%，MATH-500 97.2%。","**Qwen Coder（Qwen3-Coder 30B或Qwen2.5-Coder 32B）：** 针对代码生成与审查调优。","Ollama命令：`ollama run qwen3:14b`"] },
      macVsNvidia: { id: 'mac-vs-nvidia', title: 'Apple Silicon vs NVIDIA：运行两个系列', content: '两个模型系列均可通过Ollama和Metal加速在Apple Silicon上良好运行。', columns: ['硬件', '最佳模型层级', '速度（7B）', '速度（32B）', '备注'], rows: [{"硬件":"M2/M3 16 GB统一内存","最佳模型层级":"仅7B","速度（7B）":"30–50词元/秒","速度（32B）":"N/A","备注":"两款7B/8B模型均可运行"},{"硬件":"M3 Max 48 GB","最佳模型层级":"32B（流畅）","速度（7B）":"80–120词元/秒","速度（32B）":"15–25词元/秒","备注":"最佳消费级Apple Silicon运行32B"},{"硬件":"RTX 4090 24 GB","最佳模型层级":"32B","速度（7B）":"100–150词元/秒","速度（32B）":"18–28词元/秒","备注":"最佳单GPU运行32B"}], },
      useCaseVerdicts: { id: 'use-case-verdicts', image: '/images/deepseek-vs-qwen-local-comparison-2026-use-case-decision-zh.svg', imageCaption: "DeepSeek与Qwen使用场景指南：数学辅导和可见推理用DeepSeek-R1蒸馏版，代码用Qwen3-Coder，中文对话用Qwen3。", title: '使用场景结论', content: '针对每种常见本地LLM使用场景的一句话结论：', items: ["**数学辅导：** DS-R1-Distill-Qwen-7B，默认展示解题步骤（MATH-500 92.8%）。Qwen3 8B思考模式公布97.4%，同样是好选择。","**代码生成/审查：** Qwen3-Coder 30B或Qwen2.5-Coder 32B。","**中文对话：** Qwen3 8B。","**逐步分析：** DS-R1-Distill-Qwen-14B，默认给出明确的思维链。","**通用日常助手（8 GB显存）：** Qwen3 8B，简短回答时关闭思考。","**企业私有部署：** 两者都可离线运行；Qwen3为Apache 2.0许可，蒸馏版为MIT许可（其Qwen基础模型为Apache 2.0）。仍需法务审查。"] },
      faqSection: { id: 'faq', title: '常见问题', faqs: [{"q":"DeepSeek-R1和蒸馏模型是同一个吗？","a":"不是。DeepSeek-R1是671B MoE模型，需要服务器级硬件。蒸馏版本（7B、14B、32B）是独立的密集型模型，专为本地使用设计。"},{"q":"DeepSeek和Qwen显存需求相同吗？","a":"是的，在相同量化级别下。两款7B/8B模型Q4_K_M格式约需5.5 GB；两款32B模型均需20.5 GB。"},{"q":"中文文本哪个更好：DeepSeek还是Qwen？","a":"我们选Qwen3，厂商称其支持100多种语言和方言。R1蒸馏版基于Qwen2.5（8B和70B基于Llama），请用自己的中文文本分别测试。"},{"q":"8 GB显存下哪个模型最适合数学？","a":"两者都可以。Qwen3 8B公布的MATH-500为思考97.4%、不思考87.4%；DeepSeek-R1-Distill-Qwen-7B为92.8%，并默认写出步骤。数据来自不同厂商的测试。"},{"q":"本地运行是否符合中国《数据安全法》？","a":"本地运行使数据留在自己的硬件上，有助于履行数据本地化等义务。但这本身并不意味着合规，还取决于数据类型、用途和整个系统。请咨询专业律师。"},{"q":"DeepSeek-V3可以在本地运行吗？","a":"实际上不行，因为完整的DeepSeek-V3是671B MoE模型，Q4格式需要约400 GB内存，仅服务器级硬件可用。请改用蒸馏版本（7B/14B/32B）。"},{"q":"有没有比这里对比的更新的 Qwen 模型？","a":"有。据 [Qwen4 官方仓库](https://github.com/QwenLM/Qwen4)，Qwen 于 2026年12月4日发布了 Qwen4-35B-A3B 的开放权重。模型卡将其列为采用 Apache 2.0 许可的混合专家（MoE）模型；PromptQuorum 未测试该模型。"}] },
      relatedReading: { id: 'related-reading', title: '相关阅读', items: ['[Qwen本地部署指南 2026](/zh/local-llms/qwen-local-deployment-guide) — 所有Qwen3变体的完整硬件表', '[本地LLM显卡选购指南 2026](/zh/power-local-llm/best-gpu-buying-guide-local-llm) — RTX 4060 vs 4070 vs 4090对比', '[Qwen vs Llama vs Mistral 2026](/zh/local-llms/qwen-vs-llama-vs-mistral) — 三方对比', '[Qwen本地部署指南2026](/zh/local-llms/qwen-local-deployment-guide) — 通过Ollama逐步设置Qwen3 8B到32B。', '[DeepSeek v3本地硬件要求](/zh/prompt-bites/deepseek-v3-local-hardware-requirements) — 运行DeepSeek v3完整版和量化版的最低VRAM要求。', '[Qwen本地部署完整指南2026：Docker、API服务器、多GPU配置](/zh/power-local-llm/qwen-local-deployment-complete-guide)'] },
    },
    schema: { '@context': 'https://schema.org', '@type': 'TechArticle', headline: 'DeepSeek vs Qwen：本地LLM对比 2026', description: "DeepSeek-R1蒸馏版与Qwen3本地对比：显存、厂商公布的MMLU-Redux和MATH-500成绩及硬件选择。", url: 'https://www.promptquorum.com/zh/power-local-llm/deepseek-vs-qwen-local-comparison-2026', inLanguage: 'zh', author: { '@type': 'Organization', name: 'PromptQuorum' }, publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' }, datePublished: '2026-05-26', dateModified: '2026-12-11', about: [{ '@type': 'Thing', name: 'DeepSeek-R1' }, { '@type': 'Thing', name: 'Qwen3' }, { '@type': 'Thing', name: '本地LLM' }], speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] } },
    faqSchema: { '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage: 'zh', mainEntity: [{"@type":"Question","name":"DeepSeek-R1和蒸馏模型是同一个吗？","acceptedAnswer":{"@type":"Answer","text":"不是。DeepSeek-R1是671B MoE模型，需要服务器级硬件。蒸馏版本（7B、14B、32B）是独立的密集型模型，专为本地使用设计。"}},{"@type":"Question","name":"DeepSeek和Qwen显存需求相同吗？","acceptedAnswer":{"@type":"Answer","text":"是的，在相同量化级别下。两款7B/8B模型Q4_K_M格式约需5.5 GB；两款32B模型均需20.5 GB。"}},{"@type":"Question","name":"中文文本哪个更好：DeepSeek还是Qwen？","acceptedAnswer":{"@type":"Answer","text":"我们选Qwen3，厂商称其支持100多种语言和方言。R1蒸馏版基于Qwen2.5（8B和70B基于Llama），请用自己的中文文本分别测试。"}},{"@type":"Question","name":"8 GB显存下哪个模型最适合数学？","acceptedAnswer":{"@type":"Answer","text":"两者都可以。Qwen3 8B公布的MATH-500为思考97.4%、不思考87.4%；DeepSeek-R1-Distill-Qwen-7B为92.8%，并默认写出步骤。数据来自不同厂商的测试。"}},{"@type":"Question","name":"本地运行是否符合中国《数据安全法》？","acceptedAnswer":{"@type":"Answer","text":"本地运行使数据留在自己的硬件上，有助于履行数据本地化等义务。但这本身并不意味着合规，还取决于数据类型、用途和整个系统。请咨询专业律师。"}},{"@type":"Question","name":"DeepSeek-V3可以在本地运行吗？","acceptedAnswer":{"@type":"Answer","text":"实际上不行，因为完整的DeepSeek-V3是671B MoE模型，Q4格式需要约400 GB内存，仅服务器级硬件可用。请改用蒸馏版本（7B/14B/32B）。"}},{"@type":"Question","name":"有没有比这里对比的更新的 Qwen 模型？","acceptedAnswer":{"@type":"Answer","text":"有。据 Qwen4 官方仓库，Qwen 于 2026年12月4日发布了 Qwen4-35B-A3B 的开放权重。模型卡将其列为采用 Apache 2.0 许可的混合专家（MoE）模型；PromptQuorum 未测试该模型。"}}] },
  },
  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-26',
    dateModified: '2026-12-11',
    next_refresh_due: '2026-11-26',
    designSkin: 'hub',
    theme: 'Overview & Reference',
    slug: 'deepseek-vs-qwen-local-comparison-2026',
    title: 'DeepSeek vs Qwen: 로컬 LLM 비교 2026',
    seoTitle: 'DeepSeek vs Qwen 로컬 LLM 2026: 벤치마크 및 VRAM 비교',
    intro:
      "두 계열 모두 높은 수학 점수를 공개했습니다. MATH-500에서 사고 모드의 Qwen3 32B는 97.2%, DeepSeek-R1-Distill-Qwen-32B는 94.3%입니다. 사고 모드를 끄면 Qwen3 32B는 88.6%입니다. 코드에는 Qwen3-Coder 30B나 Qwen2.5-Coder 32B 같은 전용 모델을 선택합니다. 파라미터 수가 같으면 필요한 VRAM도 같습니다. 이 가이드는 직접적인 벤치마크 비교 표, 하드웨어 등급별 세부 분석, 그리고 일반적인 사용 사례별 한 문장 판정을 제공합니다.",
    metaDescription:
      "DeepSeek-R1 증류 모델과 Qwen3 로컬 비교: VRAM, 개발사 공개 MMLU-Redux·MATH-500 점수, 하드웨어별 선택.",
    twitterDescription:
      "DeepSeek-R1 증류 모델 vs Qwen3: VRAM은 같고 기본 동작은 다릅니다. 개발사 수치와 추천.",
    readTime: '11분 분량',
    educationalLevel: 'Intermediate',
    primaryTerm: 'DeepSeek vs Qwen 로컬 LLM',
    targetKeywords: [
      '로컬 llm 비교 2026',
      'deepseek r1 증류 vs qwen 비교',
      '로컬 llm 수학 추론 모델',
      'qwen 로컬 설치 방법',
      'deepseek 로컬 하드웨어 요구사항',
    ],
    leadAnswerBlock:
      "**두 계열 모두 높은 수학 점수를 공개했습니다. MATH-500에서 사고 모드의 Qwen3 32B는 97.2%, DeepSeek-R1-Distill-Qwen-32B는 94.3%입니다. 사고 모드를 끄면 Qwen3 32B는 88.6%입니다. 코드에는 Qwen3-Coder 30B나 Qwen2.5-Coder 32B 같은 전용 모델을 선택합니다. 파라미터 수가 같으면 필요한 VRAM도 같습니다.**",
    quickAnswerTop: {
      ko: {
        question: '로컬에서 더 나은 모델은 DeepSeek인가요, Qwen인가요?',
        answer:
          "둘 다 로컬에서 잘 동작합니다. MATH-500은 사고 모드의 Qwen3가 더 높고(32B 97.2% 대 94.3%), 사고 모드를 끄면 DeepSeek-R1 증류 모델이 더 높습니다. 코드에는 Qwen Coder 모델을 고르세요.",
        bullets: ["수학: Qwen3 32B 97.2%(사고) / 88.6%(비사고), DeepSeek 증류 32B 94.3%(MATH-500)","코드: 추천은 Qwen3-Coder 30B 또는 Qwen2.5-Coder 32B","중국어 텍스트: 추천은 Qwen3 8B–32B","동일 VRAM: 7B/8B 모델은 Q4_K_M 기준 약 5.5 GB","Apple Silicon: 둘 다 통합 메모리에서 실행"],
        updatedDate: "2026-12",
      },
    },
    toc: [
      { label: '핵심 요약', anchor: 'tldr' },
      { label: '벤치마크 비교 표', anchor: 'benchmark-table' },
      { label: '하드웨어 등급별 가이드', anchor: 'hardware-tiers' },
      { label: 'DeepSeek 모델 설명', anchor: 'deepseek-models' },
      { label: 'Qwen3 모델 설명', anchor: 'qwen-models' },
      { label: 'Mac vs NVIDIA', anchor: 'mac-vs-nvidia' },
      { label: '사용 사례별 판정', anchor: 'use-case-verdicts' },
      { label: '자주 묻는 질문', anchor: 'faq' },
    ],
    snippetBlocks: [{"type":"one-sentence","text":"DeepSeek-R1 증류 모델은 수학 및 추론에서 우수하고, Qwen3는 코딩과 중국어 텍스트에서 우수합니다 — 동일한 파라미터 수에서 동일한 VRAM이 필요합니다.","content":"같은 크기라면 DeepSeek-R1 증류 모델과 Qwen3의 VRAM은 같고, 사고 모드 Qwen3의 공개 수학 점수가 더 높으며 증류 모델은 추론 과정을 기본으로 출력합니다."},{"type":"plain-terms","text":"DeepSeek는 추론 특화 모델(R1)을 출시하고 로컬 사용을 위한 소형 증류 버전을 제공합니다. Qwen3는 알리바바의 범용 계열입니다. 7B 파라미터 기준으로 두 모델 모두 5.5 GB VRAM에 맞습니다. 차이는 강점에 있습니다: DeepSeek는 수학이 강하고, Qwen은 코딩과 중국어가 강합니다.","content":"DeepSeek은 대형 추론 모델(R1)과 가정용 PC에서 돌아가는 소형 증류 모델을 공개했습니다. Qwen3는 알리바바의 범용 계열입니다. 7B 증류 모델과 Qwen3 8B는 각각 약 5.5 GB VRAM에 들어갑니다. 점수는 각 개발사의 자체 시험 결과입니다."}],
    sections: {
      tldr: {
        id: 'tldr',
        title: '핵심 요약',
        isTldr: true,
        items: ["동일 VRAM: 7B/8B는 Q4_K_M 기준 약 5.5 GB, 32B는 둘 다 20.5 GB","수학(MATH-500, 개발사 공개): Qwen3 32B 사고 97.2% / 비사고 88.6%, DeepSeek 증류 32B 94.3%","코드: 추천은 전용 모델 Qwen3-Coder 30B 또는 Qwen2.5-Coder 32B","중국어: 추천은 Qwen3","추론 체인: DeepSeek-R1 증류 모델은 기본으로 긴 사고 과정을 생성하며, Qwen3는 사고 모드를 켜고 끌 수 있음","7B·14B·32B 증류 모델은 Qwen2.5 기반이며 Qwen3는 더 새로운 베이스 계열"],
      },
      benchmarkTable: {
        id: 'benchmark-table',
        title: '벤치마크 직접 비교표',
        content:
          "점수는 개발사 공개치(Qwen3 기술 보고서와 DeepSeek 모델 카드)이며 시험 조건이 서로 다릅니다. Qwen3는 사고 모드 값입니다(비사고 MATH-500: 87.4 / 90.0 / 88.6). GPU 행의 속도는 NVIDIA RTX 4090 (24 GB VRAM), Mac 행은 Apple M3 Max 48 GB에서 측정했습니다. 속도 열은 Q4_K_M 양자화 기준입니다.",
        columns: ["모델","VRAM","MMLU-Redux (%)","MATH-500 (%)","속도 (토큰/초)"],
        rows: [{"모델":"Qwen3 8B","VRAM":"5.5 GB","MMLU-Redux (%)":"87.5","MATH-500 (%)":"97.4","속도 (토큰/초)":"50–80"},{"모델":"DS-R1-Distill-Qwen 7B","VRAM":"5.5 GB","MMLU-Redux (%)":"—","MATH-500 (%)":"92.8","속도 (토큰/초)":"50–80"},{"모델":"Qwen3 14B","VRAM":"9.5 GB","MMLU-Redux (%)":"88.6","MATH-500 (%)":"96.8","속도 (토큰/초)":"30–50"},{"모델":"DS-R1-Distill-Qwen 14B","VRAM":"9.5 GB","MMLU-Redux (%)":"84.1","MATH-500 (%)":"93.9","속도 (토큰/초)":"30–50"},{"모델":"Qwen3 32B","VRAM":"20.5 GB","MMLU-Redux (%)":"90.9","MATH-500 (%)":"97.2","속도 (토큰/초)":"15–30"},{"모델":"DS-R1-Distill-Qwen 32B","VRAM":"20.5 GB","MMLU-Redux (%)":"88.2","MATH-500 (%)":"94.3","속도 (토큰/초)":"15–30"}],
      },
      hardwareTiers: {
        id: 'hardware-tiers',
        title: '하드웨어 등급별 권장 모델',
        content:
          'VRAM 요구사항은 동일한 파라미터 크기에서 두 계열 모두 동일합니다. DeepSeek와 Qwen 중 선택은 하드웨어 제약이 아닌 작업 선호도에 따릅니다.',
        items: ["**8 GB VRAM (RTX 4060 / M2 16 GB):** 코딩/채팅에는 Qwen3 8B; 수학 튜터링에는 DS-R1-Distill-Qwen-7B","**12 GB VRAM (RTX 4070 / M2 Pro 24 GB):** 범용 사용에는 Qwen3 14B; 추론 체인에는 DS-R1-Distill-Qwen-14B","**24 GB VRAM (RTX 4090 / M3 Max 48 GB):** Qwen2.5-Coder 32B 또는 Qwen3 32B — 이 등급에서 최고의 범용 로컬 모델","**48 GB+ (M2/M3 Ultra / RTX 4090 듀얼):** Qwen3 32B Q8_0 (~35 GB) — Q4_K_M보다 높은 품질","**CPU 전용 (32+ GB RAM):** Qwen3 8B 또는 DS-R1-Distill 7B — 최신 노트북 CPU에서 분당 3–8 토큰으로 동작"],
      },
      deepseekModels: {
        id: 'deepseek-models',
        title: 'DeepSeek 로컬 모델 설명',
        content:
          'DeepSeek는 추론 모델 R1을 서버 수준 하드웨어가 필요한 671B MoE(전문가 혼합) 아키텍처로 출시했습니다. 소비자 하드웨어에서 로컬로 사용하기 위한 실용적인 선택은 증류 버전입니다 — R1의 체인 추론 방식을 복제하도록 훈련된 소형 밀집 모델입니다.',
        items: ["**DeepSeek-R1-Distill-Qwen-7B:** Q4_K_M 기준 VRAM 5.5 GB. Qwen2.5-Math-7B 기반. MATH-500 92.8%(DeepSeek 모델 카드). 기본으로 긴 추론 과정을 생성합니다.","**DeepSeek-R1-Distill-Qwen-14B:** VRAM 9.5 GB. Qwen2.5-14B 기반. MATH-500 93.9%.","**DeepSeek-R1-Distill-Qwen-32B:** VRAM 20.5 GB. Qwen2.5-32B 기반. MATH-500 94.3%.","**DeepSeek-V3(전체):** 671B MoE로 Q4에서 RAM 400 GB 이상이 필요해 소비자용 하드웨어에는 비현실적입니다.","Ollama 명령어: `ollama run deepseek-r1:7b` (기본적으로 Q4_K_M 증류 버전을 다운로드)"],
      },
      qwenModels: {
        id: 'qwen-models',
        title: 'Qwen3 로컬 모델 설명',
        content:
          "알리바바는 2025년 4월 Qwen3를 Apache 2.0 라이선스로 공개했습니다. 이후 Qwen3.6과 오픈 웨이트 모델 Qwen4-35B-A3B(2026년 12월 4일) 등 새 세대가 나왔습니다. 이 가이드는 지금도 로컬에서 실행할 수 있는 Qwen3를 비교합니다.",
        items: ["**Qwen3 8B:** VRAM 5.5 GB. 이 크기의 범용 추천 모델. MATH-500 사고 97.4%, 비사고 87.4%.","**Qwen3 14B:** VRAM 9.5 GB. 12 GB 카드에 균형 잡힌 선택. MMLU-Redux 88.6%(사고).","**Qwen3 32B:** VRAM 20.5 GB. 사고 모드에서 MMLU-Redux 90.9%, MATH-500 97.2%.","**Qwen Coder(Qwen3-Coder 30B 또는 Qwen2.5-Coder 32B):** 코드 생성과 검토에 맞춰 조정된 모델.","Ollama 명령어: `ollama run qwen3:14b`"],
      },
      macVsNvidia: {
        id: 'mac-vs-nvidia',
        title: 'Apple Silicon vs NVIDIA: 두 계열 실행',
        content:
          'DeepSeek 증류 모델과 Qwen3 모두 Ollama 또는 llama.cpp를 통해 Metal 가속으로 Apple Silicon에서 잘 동작합니다. 핵심 차이는 메모리 대역폭입니다.',
        columns: ['하드웨어', '최적 모델 등급', '속도 (7B)', '속도 (32B)', '비고'],
        rows: [{"하드웨어":"M2/M3 16 GB","최적 모델 등급":"7B 전용","속도 (7B)":"30–50 토큰/초","속도 (32B)":"N/A","비고":"두 7B/8B 모델 모두 적합; 14B는 스왑 사용"},{"하드웨어":"M3 Pro 36 GB","최적 모델 등급":"32B 적재 가능","속도 (7B)":"60–90 토큰/초","속도 (32B)":"약 4–7 토큰/초(추정)","비고":"32B(20.5 GB)는 36 GB에 적재 가능"},{"하드웨어":"M3 Max 48 GB","최적 모델 등급":"32B 쾌적","속도 (7B)":"80–120 토큰/초","속도 (32B)":"15–25 토큰/초","비고":"32B 실행 최고의 소비자급 Apple Silicon"},{"하드웨어":"RTX 4060 8 GB","최적 모델 등급":"7B 전용","속도 (7B)":"50–80 토큰/초","속도 (32B)":"N/A (부분 오프로드)","비고":"7B 완전 적합; 14B는 CPU 오프로드 필요"},{"하드웨어":"RTX 4090 24 GB","최적 모델 등급":"32B","속도 (7B)":"100–150 토큰/초","속도 (32B)":"18–28 토큰/초","비고":"32B 실행 최고의 단일 GPU"}],
      },
      useCaseVerdicts: {
        id: 'use-case-verdicts', image: '/images/deepseek-vs-qwen-local-comparison-2026-use-case-decision-ko.svg', imageCaption: "DeepSeek vs Qwen 용도별 안내: 수학 학습과 추론 과정 확인에는 DeepSeek-R1 증류 모델, 코드에는 Qwen3-Coder, 중국어 채팅에는 Qwen3.",
        title: '사용 사례별 판정',
        content: '일반적인 로컬 LLM 사용 사례별 한 문장 답변:',
        items: ["**수학 과외:** DS-R1-Distill-Qwen-7B. 풀이 단계를 기본으로 보여 줍니다(MATH-500 92.8%). Qwen3 8B도 사고 모드에서 97.4%를 공개해 좋은 선택입니다.","**코드 생성/검토:** Qwen3-Coder 30B 또는 Qwen2.5-Coder 32B.","**중국어 채팅:** Qwen3 8B.","**단계별 분석:** DS-R1-Distill-Qwen-14B. 기본으로 명시적인 사고 과정을 생성합니다.","**일상 범용 어시스턴트(8 GB VRAM):** Qwen3 8B, 짧은 답변에는 사고 모드 끄기.","**기업 내부 배포:** 둘 다 오프라인 실행이 가능합니다. Qwen3는 Apache 2.0, 증류 모델은 MIT(Qwen 베이스 모델은 Apache 2.0)입니다. 법률 검토는 여전히 필요합니다."],
      },
      faqSection: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [{"q":"DeepSeek-R1과 증류 모델은 같은 것인가요?","a":"아닙니다. DeepSeek-R1은 서버 수준 하드웨어가 필요한 671B MoE 모델입니다. 증류 버전(7B, 14B, 32B)은 R1의 추론 스타일을 복제하도록 훈련된 독립적인 밀집 모델로, 로컬 사용에 실용적인 선택입니다."},{"q":"DeepSeek와 Qwen은 각 파라미터 크기에서 동일한 VRAM을 사용하나요?","a":"예, 동일한 양자화 수준에서 그렇습니다. 두 7B/8B 모델 모두 Q4_K_M 기준 약 5.5 GB가 필요하고, 두 32B 모델 모두 20.5 GB가 필요합니다. 하드웨어 선택은 VRAM 차이가 아닌 작업 선호도에 따릅니다."},{"q":"Ollama로 DeepSeek-R1 증류 모델을 실행할 수 있나요?","a":"예. 7B 증류 버전은 `ollama run deepseek-r1:7b`, 32B는 `ollama run deepseek-r1:32b`를 실행하십시오. Ollama는 기본적으로 Q4_K_M을 다운로드합니다."},{"q":"중국어 텍스트에는 DeepSeek와 Qwen 중 어느 것이 더 나은가요?","a":"추천은 Qwen3입니다. 개발사는 100개 이상의 언어와 방언을 지원한다고 설명합니다. R1 증류 모델은 Qwen2.5(8B·70B는 Llama) 기반이므로 본인의 텍스트로 둘 다 시험해 보세요."},{"q":"8 GB VRAM에서 수학에 어떤 모델을 사용해야 하나요?","a":"둘 다 적합합니다. Qwen3 8B는 MATH-500에서 사고 97.4%, 비사고 87.4%를, DeepSeek-R1-Distill-Qwen-7B는 92.8%를 공개했으며 풀이 과정을 기본으로 출력합니다. 수치는 개발사별로 다른 시험 결과입니다."},{"q":"DeepSeek-R1을 로컬로 실행하면 개인정보보호법을 준수하나요?","a":"로컬 실행은 데이터를 자신의 하드웨어에 남겨 개인정보보호 의무 대응에 도움이 될 수 있습니다. 그러나 그 자체로 법 준수가 보장되지는 않으며 데이터 종류, 목적, 전체 시스템에 따라 다릅니다. 전문 변호사와 상담하세요."},{"q":"중국어 텍스트에는 어느 모델이 더 나은가요?","a":"추천은 Qwen3입니다. 개발사는 100개 이상의 언어와 방언을 지원한다고 설명합니다. R1 증류 모델은 Qwen2.5(8B·70B는 Llama) 기반이므로 본인의 텍스트로 둘 다 시험해 보세요."},{"q":"여기서 비교한 모델보다 더 새로운 Qwen 모델이 있나요?","a":"네. [Qwen4 공식 저장소](https://github.com/QwenLM/Qwen4)에 따르면 Qwen은 2026년 12월 4일 Qwen4-35B-A3B의 오픈 웨이트를 공개했습니다. 모델 카드에는 Apache 2.0 라이선스의 mixture-of-experts(MoE) 모델로 소개되어 있으며, PromptQuorum은 이 모델을 테스트하지 않았습니다."}],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽기',
        items: [
          '[Qwen 로컬 배포 가이드 2026](/ko/local-llms/qwen-local-deployment-guide) — 모든 Qwen3 변형의 전체 하드웨어 등급 표',
          '[로컬 LLM GPU 구매 가이드 2026](/ko/power-local-llm/best-gpu-buying-guide-local-llm) — 로컬 추론을 위한 RTX 4060 vs 4070 vs 4090 비교',
          '[Qwen vs Llama vs Mistral 2026](/ko/local-llms/qwen-vs-llama-vs-mistral) — Llama 3.3 70B를 포함한 3자 비교',
          '[Qwen 로컬 배포 완전 가이드 2026: 프로덕션 서버 구축](/ko/power-local-llm/qwen-local-deployment-complete-guide) -- Qwen 모델의 완전한 프로덕션 설정 — Docker, API 서버, 멀티 GPU',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'DeepSeek vs Qwen: 로컬 LLM 비교 2026',
      description:
        "DeepSeek-R1 증류 모델과 Qwen3 로컬 비교: VRAM, 개발사 공개 MMLU-Redux·MATH-500 점수, 하드웨어별 선택.",
      url: 'https://www.promptquorum.com/ko/power-local-llm/deepseek-vs-qwen-local-comparison-2026',
      inLanguage: 'ko',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-05-26',
      dateModified: '2026-12-11',
      about: [
        { '@type': 'Thing', name: 'DeepSeek-R1' },
        { '@type': 'Thing', name: 'Qwen3' },
        { '@type': 'Thing', name: '로컬 LLM' },
      ],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'ko',
      mainEntity: [{"@type":"Question","name":"DeepSeek-R1과 증류 모델은 같은 것인가요?","acceptedAnswer":{"@type":"Answer","text":"아닙니다. DeepSeek-R1은 서버 수준 하드웨어가 필요한 671B MoE 모델입니다. 증류 버전(7B, 14B, 32B)은 R1의 추론 스타일을 복제하도록 훈련된 독립적인 밀집 모델로, 로컬 사용에 실용적인 선택입니다."}},{"@type":"Question","name":"DeepSeek와 Qwen은 각 파라미터 크기에서 동일한 VRAM을 사용하나요?","acceptedAnswer":{"@type":"Answer","text":"예, 동일한 양자화 수준에서 그렇습니다. 두 7B/8B 모델 모두 Q4_K_M 기준 약 5.5 GB가 필요하고, 두 32B 모델 모두 20.5 GB가 필요합니다. 하드웨어 선택은 VRAM 차이가 아닌 작업 선호도에 따릅니다."}},{"@type":"Question","name":"Ollama로 DeepSeek-R1 증류 모델을 실행할 수 있나요?","acceptedAnswer":{"@type":"Answer","text":"예. 7B 증류 버전은 ollama run deepseek-r1:7b, 32B는 ollama run deepseek-r1:32b를 실행하십시오. Ollama는 기본적으로 Q4_K_M을 다운로드합니다."}},{"@type":"Question","name":"중국어 텍스트에는 DeepSeek와 Qwen 중 어느 것이 더 나은가요?","acceptedAnswer":{"@type":"Answer","text":"추천은 Qwen3입니다. 개발사는 100개 이상의 언어와 방언을 지원한다고 설명합니다. R1 증류 모델은 Qwen2.5(8B·70B는 Llama) 기반이므로 본인의 텍스트로 둘 다 시험해 보세요."}},{"@type":"Question","name":"8 GB VRAM에서 수학에 어떤 모델을 사용해야 하나요?","acceptedAnswer":{"@type":"Answer","text":"둘 다 적합합니다. Qwen3 8B는 MATH-500에서 사고 97.4%, 비사고 87.4%를, DeepSeek-R1-Distill-Qwen-7B는 92.8%를 공개했으며 풀이 과정을 기본으로 출력합니다. 수치는 개발사별로 다른 시험 결과입니다."}},{"@type":"Question","name":"DeepSeek-R1을 로컬로 실행하면 개인정보보호법을 준수하나요?","acceptedAnswer":{"@type":"Answer","text":"로컬 실행은 데이터를 자신의 하드웨어에 남겨 개인정보보호 의무 대응에 도움이 될 수 있습니다. 그러나 그 자체로 법 준수가 보장되지는 않으며 데이터 종류, 목적, 전체 시스템에 따라 다릅니다. 전문 변호사와 상담하세요."}},{"@type":"Question","name":"중국어 텍스트에는 어느 모델이 더 나은가요?","acceptedAnswer":{"@type":"Answer","text":"추천은 Qwen3입니다. 개발사는 100개 이상의 언어와 방언을 지원한다고 설명합니다. R1 증류 모델은 Qwen2.5(8B·70B는 Llama) 기반이므로 본인의 텍스트로 둘 다 시험해 보세요."}},{"@type":"Question","name":"여기서 비교한 모델보다 더 새로운 Qwen 모델이 있나요?","acceptedAnswer":{"@type":"Answer","text":"네. Qwen4 공식 저장소에 따르면 Qwen은 2026년 12월 4일 Qwen4-35B-A3B의 오픈 웨이트를 공개했습니다. 모델 카드에는 Apache 2.0 라이선스의 mixture-of-experts(MoE) 모델로 소개되어 있으며, PromptQuorum은 이 모델을 테스트하지 않았습니다."}}],
    },
  },
}
