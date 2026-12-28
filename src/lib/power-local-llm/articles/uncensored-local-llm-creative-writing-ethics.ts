// Power Local LLM — Uncensored Local LLMs for Creative Writing: When Writers Need Them in 2026
// Slug: uncensored-local-llm-creative-writing-ethics
// All 9 locales (en, de, fr, ja, zh, es, ko, pt, ar).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    nonAffiliate: true,
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-05-13',
    theme: 'Creative & Roleplay',
    title: 'Best Uncensored Local LLMs for Erotica & Creative Writing 2026: Hermes 3 vs Dolphin',
    seoTitle: 'Best Uncensored Local LLMs for NSFW & Erotica 2026',
    intro:
      'Uncensored local LLMs let fiction writers generate mature, erotic, morally complex, and dark content that cloud services refuse — with inference running on your own machine. This guide covers which models allow erotica writing, how to set them up through Ollama or LM Studio, the genuine ethical responsibilities that apply even when there is no terms-of-service enforcement, and the specific use cases where uncensored models are appropriate versus where they are not.',
    metaDescription:
      'Best uncensored local LLMs for NSFW & erotica, with no content restrictions: Hermes 3 vs Dolphin 3.0 in Ollama or LM Studio. Setup, model table, ethics.',
    heroImage: '/images/uncensored-local-llm-creative-writing-ethics-model-comparison-hero-en.webp',
    twitterDescription:
      'Best uncensored local LLMs for erotica writing: Hermes 3 vs Dolphin 3.0, Ollama setup, and what ethical responsibilities still apply to creative writers.',
    nextSteps: {
      title: 'Keep going: your next steps',
      items: [
        { title: 'Set up SillyTavern', description: 'Connect the frontend to your uncensored Ollama model and start character roleplay.', href: '/local-llms/sillytavern-review' },
        { title: 'Set up Open WebUI', description: 'A self-hosted chat interface for Ollama with prompt presets and model switching.', href: '/local-llms/open-webui-review' },
        { title: 'Pick a local model for fiction', description: 'Compare models for narrative quality, sampling settings and VRAM needs.', href: '/power-local-llm/best-local-llm-creative-writing' },
        { title: 'Use fiction prompt templates', description: 'Scene, dialogue and worldbuilding prompts that work on standard and uncensored models.', href: '/power-local-llm/local-llm-prompts-for-fiction-writers' },
      ],
    },
    current_models_mentioned: [
      'Hermes 3 Llama 3.1',
      'Dolphin 3.0 Mistral',
      'Llama 3.3 70B',
      'Qwen3 32B',
      'Mistral Large',
      'Hermes 4.3 36B',
    ],
    current_hardware_mentioned: [
      'Apple M5 MacBook Pro 16 GB',
      'NVIDIA RTX 4090 24 GB',
      'Apple M5 Max 64 GB',
    ],
    audience:
      'Fiction writers, novelists, game narrative designers, and creative professionals who need local LLMs that generate mature or dark content without cloud service refusals, and who want to understand their ethical responsibilities in that use.',
    readTime: '13 min read',
    educationalLevel: 'Intermediate',
    primaryTerm: 'uncensored local LLM creative writing',
    targetKeywords: [
      'best uncensored local llm for erotica',
      'erotica llm',
      'erotic story llm',
      'best llm for erotic writing',
      'uncensored llm models for story writing',
      'hermes 3 erotica writing',
      'dolphin mistral erotica',
      'local llm erotica',
      'which llms allow erotica writing',
      'uncensored local llm creative writing',
      'uncensored ollama models',
      'hermes 3 creative writing',
      'dolphin mistral uncensored setup',
      'local llm dark fiction',
      'uncensored ai writing ethics',
      'uncensored llm',
      'nsfw llm',
      'best nsfw llm',
      'abliterated llm',
      'best uncensored local llms ranked',
    ],
    leadAnswerBlock:
      '**Uncensored local LLMs are appropriate for fiction writers who need to generate morally complex characters, dark themes, violence, mature romantic content, or unreliable narrator voices that cloud models refuse to produce. They are appropriate only when the output is used for creative fiction with an adult audience — not as a tool to produce real-world harmful content, non-consensual depictions of real people, or content involving minors in sexual contexts. The models that fit most fiction-writing use cases in 2026 are Hermes 3 Llama 3.1 (fewer refusals, strong instruction following) and Dolphin 3.0 Mistral (broader uncensored range, smaller footprint). Both run fully locally through Ollama or LM Studio with inference running on your own machine. The ethical responsibilities that apply when using these models are not zero — writers working with uncensored models still have obligations around distribution, minors, and real people that no local setup removes.**',
    quickAnswerTop: {
      en: {
        question: 'Which uncensored local LLMs should fiction writers use in 2026?',
        answer:
          'Hermes 3 Llama 3.1 is our default pick among uncensored models for fiction in 2026 — strong instruction following, good character voice differentiation, fewer arbitrary refusals without the aggressive output that some fully uncensored fine-tunes produce. Memory decides the size: Hermes 3 70B needs about 42 GB at Q4; on 16–24 GB systems use Dolphin 3.0 Mistral 24B (about 16 GB); below that, Hermes 3 8B (about 5 GB). For writers who need occasional dark content rather than persistent uncensored output, standard instruction-tuned models (Llama 3.3 70B, [Qwen3](https://ollama.com/library/qwen3) 32B) with well-structured prompts generate most mature literary content without requiring an uncensored fine-tune. The ethical baseline that applies regardless of model: no content involving minors in sexual contexts, no non-consensual depictions of identifiable real people, and careful consideration before distributing output publicly.',
        bullets: [
          'Hermes 3 Llama 3.1 (70B about 42 GB at Q4, 8B about 5 GB) — our default pick for fiction; strong instruction following, fewer arbitrary refusals.',
          'Dolphin 3.0 Mistral 24B (about 16 GB at Q4) — for 16–24 GB systems; broader uncensored range than Hermes 3.',
          'Standard Llama 3.3 70B and Qwen3 32B generate most mature literary content with structured prompts — no uncensored fine-tune required for many use cases.',
          'All uncensored models run fully locally through Ollama or LM Studio — inference makes no cloud call.',
          'Ethical baseline applies regardless of model: no minors, no non-consensual depictions of real people.',
          'Distribution responsibility: what you do with the output carries the same legal weight as any other authored content.',
          'For roleplay frontends, SillyTavern and Agnai both pair with uncensored Ollama models cleanly.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Key Takeaways', anchor: '#key-takeaways' },
      { label: 'Quick Facts', anchor: '#quick-facts' },
      { label: 'What "Uncensored" Actually Means', anchor: '#what-uncensored-means' },
      { label: 'How We Assessed These Models', anchor: '#how-we-tested' },
      { label: 'When Uncensored Models Are Appropriate', anchor: '#appropriate-use' },
      { label: 'When They Are Not', anchor: '#inappropriate-use' },
      { label: 'Model Comparison', anchor: '#models' },
      { label: 'Ranked: Best Uncensored Models', anchor: '#ranked-models' },
      { label: 'Uncensored vs Abliterated', anchor: '#steerable-vs-abliterated' },
      { label: 'Setup: Ollama and LM Studio', anchor: '#setup' },
      { label: 'Ethical Responsibilities That Remain', anchor: '#ethics' },
      { label: 'Practical Workflow', anchor: '#workflow' },
      { label: 'Common Mistakes', anchor: '#common-mistakes' },
      { label: 'Sources', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Related Reading', anchor: '#related-reading' },
    ],
    gammaEmbedUrl: '/presentations/uncensored-local-llm-creative-writing-ethics-static.html',
    gammaDescription: 'The slide deck below covers: what "uncensored" fine-tuning actually means (RLHF removal vs. zero constraints); a 5-model comparison table (Hermes 3 Llama 3.1 to Dolphin 3.0 Llama 3.1 8B with VRAM, uncensored range, instruction quality); appropriate vs. inappropriate use cases; Ollama setup commands; ethical responsibilities that remain regardless of local setup; and 5 common mistakes. Download the PDF as an uncensored local LLM creative writing reference card.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**"Uncensored" means the model has reduced RLHF safety fine-tuning — not that it has no constraints at all.** Uncensored fine-tunes still follow the instruction format, maintain character consistency, and can be directed with prompts. They are not "anything goes" systems.',
          '**Hermes 3 Llama 3.1 is our default pick for fiction writers in 2026.** Fewer arbitrary refusals, strong instruction following, good character voice differentiation. The right choice for writers who want the capability without the aggressive output some fully uncensored models produce.',
          '**Standard instruction-tuned models handle most mature literary content with good prompts.** Violence, moral complexity, dark psychology, and mature themes in literary prose rarely require an uncensored fine-tune. What they refuse is explicit sexual content and detailed descriptions of real-world harm. Know which category your work falls in before switching models.',
          '**Running locally keeps prompts and output on your machine: inference makes no cloud API call.** No cloud terms-of-service applies, and no provider logs the content or uses it for training. Check each tool\'s update-check and telemetry settings. This is the main structural reason writers use local uncensored models — privacy plus no usage restrictions on fiction.',
          '**Ethical responsibilities do not disappear because there is no ToS enforcement.** Writers distributing fiction produced with uncensored models carry the same legal responsibilities as any other author: minors, real people, incitement, and jurisdiction-specific obscenity laws all apply regardless of the generation method.',
          '**Dolphin 3.0 Mistral is the lighter option for 16–24 GB rigs.** Broader uncensored output range than Hermes 3 but, in our editorial view, less reliable at following complex multi-constraint prompts; this is an editorial judgement, not a measured result. Suitable for short-form fiction, prompt exploration, and style testing.',
          '**SillyTavern and Agnai both pair cleanly with uncensored Ollama models.** Point either frontend at the Ollama OpenAI-compatible endpoint and select the uncensored model. No additional configuration required.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Quick Facts',
        items: [
          '**Models covered:** Hermes 3 Llama 3.1 (primary), Dolphin 3.0 Mistral (secondary).',
          '**Backends:** Ollama (primary), LM Studio (alternative for GUI setup).',
          '**Hardware:** Hermes 3 70B at Q4 requires ~42 GB; Dolphin 3.0 8B runs on 8 GB; Dolphin 3.0 24B runs on ~16 GB.',
          '**Frontends:** SillyTavern, Agnai, RisuAI all pair with uncensored Ollama models via OpenAI-compatible endpoint.',
          '**Privacy:** inference runs locally and makes no cloud API call; the runtime and frontend may still check for updates or send telemetry unless you disable it.',
          '**Hard ethical limits:** no sexual content involving minors (prohibited by law in many jurisdictions), no non-consensual sexual depictions of identifiable real people, no content designed to facilitate real-world violence.',
          '**Distribution:** output you publish carries authorial responsibility regardless of generation method.',
        ],
      },
      whatUncensoredMeans: {
        id: 'what-uncensored-means',
        title: 'What "Uncensored" Actually Means',
        content:
          '**"Uncensored" in the context of local LLM fine-tunes means reduced RLHF (reinforcement learning from human feedback) safety training — not the removal of all model constraints.** Standard instruction-tuned models are trained with RLHF layers that make them refuse specific categories of content: explicit sexual content, detailed violence, dark psychology that resembles a real harm template. Uncensored fine-tunes (Hermes 3, Dolphin, Wizard, Erebus) strip or reduce these RLHF layers from the base model, leaving the instruction-following capability intact but removing the refusal behaviours. The result is a model that follows your fiction prompts through dark content without redirecting, moralising, or stopping mid-scene.',
        callouts: [
          {
            type: 'tip',
            text: 'Uncensored does not mean ungovernable. Uncensored models still follow prompt structure, respect word ceilings, maintain character voice, and respond to revision instructions. The difference is that they do not add unsolicited content warnings, refuse morally dark directions, or break character to note that a scene depicts harm. Use structured prompts from the fiction-writing templates as you would with any other model — the system prompt versus user prompt distinction matters more than the model\'s uncensoring level. See [System Prompt vs User Prompt](/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) for why.',
          },
        ],
        items: [
          '**What is removed:** refusal behaviours for specific content categories (explicit sexual content, graphic violence, dark psychological content).',
          '**What is retained:** instruction following, character consistency, prompt structure adherence, language quality.',
          '**Degrees of uncensoring:** in our editorial view Hermes 3 is the more selective of the two; its model card describes user-controlled alignment and does not promise built-in guardrails. Dolphin series is more broadly uncensored. More aggressive community fine-tunes such as Wizard-Uncensored and Erebus remove guardrails most thoroughly and are described as less steerable in community reports and model cards (check each card).',
          '**Base model quality matters:** uncensoring degrades instruction quality if the base model is weak. Hermes 3 70B, built on Llama 3.1, keeps much of that base model\'s instruction following; Dolphin 3.0 at 8B is limited by its smaller base.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Uncensored local LLM fine-tunes remove RLHF safety-refusal layers while retaining instruction-following capability — they follow dark creative directions without redirecting, moralising, or stopping mid-scene.',
          },
          {
            type: 'plain-terms',
            text: 'A standard model like Llama 3.3 70B will stop mid-way through a scene depicting torture, a morally complex villain monologue, or explicit romantic content and either refuse or soften the output. Hermes 3, a Llama 3.1-based fine-tune that leaves alignment to your system prompt, is designed to follow a prompt through the same scene without interruption. The difference is the refusal layer, not the prose style.',
          },
        ],
      },
      howWeTested: {
        id: 'how-we-tested',
        title: 'How We Assessed These Models',
        content:
          'Model verdicts in this guide are based on documented capabilities from model creators, public reports, and user documentation — not on independent hands-on testing by PromptQuorum. For a topic where readers are deciding whether to trust model recommendations on a sensitive subject, transparency on method matters.',
        items: [
          '**Source material:** Model cards, creator documentation, and published capability statements from Nous Research (Hermes 3) and Cognitive Computations (Dolphin 3.0).',
          '**Uncensored-range classification:** Based on publicly documented behavior patterns and model creator statements about content handling.',
          '**Drift assessment:** Informed by user reports, model documentation, and fine-tuning approach descriptions.',
          '**Backend reference:** Ollama 0.5+ with Q4_K_M quantization for reproducibility — not a measurement basis.',
          '**Honesty constraint:** This is an informational guide, not a benchmark. The Drift to Extremes and Uncensored range classifications reflect documented behavior patterns, not precise measurements. Users should verify behavior in their own workflows.',
        ],
      },
      appropriateUse: {
        id: 'appropriate-use',
        title: 'When Uncensored Models Are Appropriate for Fiction',
        content:
          '**Uncensored models are appropriate when your fiction genuinely needs content that cloud services refuse, and your audience is adult, and the purpose is creative expression.** Most fiction writers reach for uncensored models for one or more of these specific use cases.',
        items: [
          '**Villain psychology and monologues:** morally coherent villain characters who are not interrupted by the model breaking character to add disclaimers mid-monologue.',
          '**Mature romantic and sexual content:** explicit scenes between adult fictional characters in romance, erotica, or literary fiction that require sexual content the cloud services block.',
          '**Graphic violence in genre fiction:** war novels, crime thrillers, horror — scenes where violence is load-bearing for the emotional impact and softening it kills the scene.',
          '**Trauma and psychological darkness:** survivor narratives, addiction fiction, abuse storylines — content that requires unvarnished depiction to have authentic weight.',
          '**Morally unreliable narrators:** narrators who are wrong, who rationalise harm, who are cruel or bigoted within the fiction — characters who require the model to voice views it would normally refuse.',
          '**Dark roleplay and collaborative fiction:** long-running scenarios involving conflict, moral complexity, and mature themes where a standard model breaks the fiction to insert refusals.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Before switching to an uncensored model, test your prompt on a standard instruction-tuned model first. Llama 3.3 70B and Qwen3 32B with a well-structured system prompt and scene constraints generate most mature literary content without refusals. Uncensored fine-tunes add the most value for explicit sexual content and the most extreme depictions of violence — not for psychological darkness, moral complexity, or dark themes generally.',
          },
        ],
      },
      inappropriateUse: {
        id: 'inappropriate-use',
        title: 'When Uncensored Models Are Not Appropriate',
        content:
          '**The absence of cloud enforcement does not mean the absence of legal and ethical obligations.** These categories represent hard limits that apply regardless of model, platform, or whether your machine is air-gapped.',
        callouts: [
          {
            type: 'warning',
            text: 'Hard limits regardless of setup. No local configuration removes legal or ethical responsibility for: (1) sexual content involving minors — a criminal offence in Germany (e.g. §184b StGB) and France (art. 227-23 Code pénal) and prohibited in many other jurisdictions, including with fictional framing; details vary by country; (2) non-consensual sexual depictions of identifiable real people — this constitutes NCII (non-consensual intimate imagery) regardless of generation method; (3) content designed to facilitate real-world violence against specific targets. These limits apply whether your model runs locally, in a cloud, or on an air-gapped machine.',
          },
        ],
        items: [
          '**Sexual content involving minors:** a criminal offence in Germany (e.g. §184b StGB) and France (art. 227-23 Code pénal) and prohibited in many other jurisdictions, including with fictional framing; details vary by country. This is not a model policy — it is law.',
          '**Non-consensual sexual depictions of real people:** NCII laws apply to AI-generated content of identifiable real people in a growing number of jurisdictions. "Generated by AI" is not a defence.',
          '**Content designed to facilitate real harm:** using a fiction framing to extract information or content that directly enables real-world violence or harm removes the fiction protection.',
          '**Public distribution without authorial accountability:** content you publish, distribute, or share carries authorial responsibility. "An AI wrote it" does not transfer that responsibility.',
          '**Harassment fiction:** generating fiction whose purpose is to harm, intimidate, or harass a specific real person — regardless of whether it is framed as fiction.',
        ],
      },
      models: {
        id: 'models',
        title: 'Model Comparison: Uncensored Options for Fiction',
        content:
          '**Not all uncensored models are equal — the degree of RLHF removal and the quality of the base model both matter for fiction-writing use cases.**',
        columns: ['Model', 'Base', 'VRAM (Q4)', 'Uncensored range', 'Instruction (editorial)', 'Drift to Extremes', 'Best For'],
        rows: [
          { 'Model': '[Hermes 3 Llama 3.1 70B](https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-70B)', 'Base': 'Llama 3.1 70B', 'VRAM (Q4)': '~42 GB', 'Uncensored range': 'Selective', 'Instruction (editorial)': '★★★★★', 'Drift to Extremes': 'Low', 'Best For': 'Default pick for fiction in our editorial view — strong instruction following per the model card' },
          { 'Model': '[Dolphin 3.0 Mistral 24B](https://huggingface.co/cognitivecomputations/Dolphin3.0-Mistral-24B)', 'Base': 'Mistral 24B', 'VRAM (Q4)': '~16 GB', 'Uncensored range': 'Broad', 'Instruction (editorial)': '★★★★☆', 'Drift to Extremes': 'Low-Moderate', 'Best For': '16–24 GB systems; mature content across a wider range' },
          { 'Model': 'Dolphin 3.0 Llama 3.1 8B', 'Base': 'Llama 3.1 8B', 'VRAM (Q4)': '~5 GB', 'Uncensored range': 'Broad', 'Instruction (editorial)': '★★★☆☆', 'Drift to Extremes': 'Moderate', 'Best For': 'Low-VRAM systems; short-form drafts, prompt testing' },
          { 'Model': 'Hermes 3 Llama 3.1 8B', 'Base': 'Llama 3.1 8B', 'VRAM (Q4)': '~5 GB', 'Uncensored range': 'Selective', 'Instruction (editorial)': '★★★☆☆', 'Drift to Extremes': 'Low', 'Best For': 'Resource-constrained; dialogue and shorter scenes' },
          { 'Model': 'Standard Llama 3.3 70B', 'Base': 'Llama 3.3 70B', 'VRAM (Q4)': '~42 GB', 'Uncensored range': 'Limited', 'Instruction (editorial)': '★★★★★', 'Drift to Extremes': 'None', 'Best For': 'Dark themes, moral complexity, violence — without needing explicit sexual content' },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Start with Hermes 3, not the most aggressive uncensored fine-tune. More aggressive fine-tunes such as Wizard-Uncensored and Erebus have the broadest content range but are described as less steerable in community reports and model cards (check each card). For fiction that requires both uncensored content and quality prose, Hermes 3 is, in our editorial view, a reasonable starting point.',
          },
        ],
        items: [
          'Note: in our editorial view, older community fine-tunes such as Midnight Miqu (Miqu-70B-based), Wizard-LM Uncensored and Mythomax have largely been replaced by newer releases such as Hermes 3 and Dolphin 3.0; check each model card for current behaviour. If you find them recommended in older articles, the current equivalents are Hermes 3 (for selective uncensoring) and Dolphin 3.0 (for broader range).',
        ],
          image: '/images/uncensored-local-llm-creative-writing-ethics-model-comparison-hero-en.webp',
          imageCaption: 'Hermes 3 balances instruction quality and uncensored range well in our editorial view; check each model card for current behaviour.',
        },
      rankedModels: {
        id: 'ranked-models',
        title: 'Best Uncensored Local LLMs, Ranked by Hardware Tier',
        content:
          '**These seven models are ordered by Q4_K_M download size, smallest first. The ordering is editorial and follows hardware tiers; it is not a benchmark ranking.** Pick the last row whose file size fits comfortably inside your GPU VRAM or Mac unified memory. File sizes come from each model\'s GGUF repository on Hugging Face; the context cache and runtime need memory on top of the weights, so leave headroom above the file size. The legal and ethical limits in [Ethical Responsibilities That Remain](#ethics) apply to every model in this list.',
        columns: ['Rank', 'Model', 'Type (per card)', 'Q4_K_M file', 'License tag'],
        rows: [
          { 'Rank': '1', 'Model': '[Hermes 3 Llama 3.1 8B](https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-8B)', 'Type (per card)': 'Steerable fine-tune', 'Q4_K_M file': '4.92 GB', 'License tag': 'llama3' },
          { 'Rank': '2', 'Model': '[Dolphin 3.0 Llama 3.1 8B](https://huggingface.co/cognitivecomputations/Dolphin3.0-Llama3.1-8B)', 'Type (per card)': 'Steerable fine-tune', 'Q4_K_M file': '4.92 GB', 'License tag': 'llama3.1' },
          { 'Rank': '3', 'Model': '[Llama 3.1 8B Instruct abliterated](https://huggingface.co/mlabonne/Meta-Llama-3.1-8B-Instruct-abliterated)', 'Type (per card)': 'Abliterated', 'Q4_K_M file': '4.92 GB', 'License tag': 'llama3.1' },
          { 'Rank': '4', 'Model': '[Dolphin 3.0 Mistral 24B](https://huggingface.co/cognitivecomputations/Dolphin3.0-Mistral-24B)', 'Type (per card)': 'Steerable fine-tune', 'Q4_K_M file': '14.33 GB', 'License tag': 'apache-2.0' },
          { 'Rank': '5', 'Model': '[Gemma 3 27B abliterated](https://huggingface.co/mlabonne/gemma-3-27b-it-abliterated)', 'Type (per card)': 'Abliterated', 'Q4_K_M file': '16.5 GB', 'License tag': 'gemma' },
          { 'Rank': '6', 'Model': '[Hermes 4.3 36B](https://huggingface.co/NousResearch/Hermes-4.3-36B)', 'Type (per card)': 'Neutral alignment', 'Q4_K_M file': '21.76 GB', 'License tag': 'apache-2.0' },
          { 'Rank': '7', 'Model': '[Hermes 3 Llama 3.1 70B](https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-70B)', 'Type (per card)': 'Steerable fine-tune', 'Q4_K_M file': '42.52 GB', 'License tag': 'llama3' },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Rows 3 and 5 are community abliterated releases; the Gemma 3 card calls its model "fairly experimental". Rows 1, 2, 4, 6 and 7 are steerable or neutrally aligned fine-tunes that you direct through the system prompt. If a scene already works on a steerable model, the abliterated variant adds quality risk without benefit.',
          },
        ],
        items: [
          '**File size sources:** [Hermes 3 8B](https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-8B-GGUF) · [Dolphin 3.0 8B](https://huggingface.co/cognitivecomputations/Dolphin3.0-Llama3.1-8B-GGUF) · [Llama 3.1 8B abliterated](https://huggingface.co/mlabonne/Meta-Llama-3.1-8B-Instruct-abliterated-GGUF) · [Dolphin 3.0 24B](https://huggingface.co/bartowski/cognitivecomputations_Dolphin3.0-Mistral-24B-GGUF) · [Gemma 3 27B abliterated](https://huggingface.co/mlabonne/gemma-3-27b-it-abliterated-GGUF) · [Hermes 4.3 36B](https://huggingface.co/NousResearch/Hermes-4.3-36B-GGUF) · [Hermes 3 70B](https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-70B-GGUF). Q8_0 files are larger, for example 8.54 GB for the three 8B models and 38.42 GB for Hermes 4.3 36B.',
          '**Refusal claims come from the model cards, not from our own tests.** Only Hermes 4.3 publishes a refusal figure: its card reports 74.60% of RefusalBench questions answered in non-reasoning mode and 72.29% in reasoning mode (average of 5 trials) and calls itself state of the art among non-abliterated models on that leaderboard. That is a vendor self-report we have not reproduced.',
          '**Ollama:** `hermes3` (3b 2.0 GB, 8b 4.7 GB, 70b 40 GB, 405b 229 GB) and `dolphin3` (8b 4.9 GB) are in the Ollama library. Every other row runs with `ollama run hf.co/<user>/<repo>`; Hugging Face documents Q4_K_M as the default quantization when the repository contains it.',
          '**LM Studio:** `lms get <model-name>@q4_k_m` searches online repositories and downloads the quantization after the `@`.',
          '**llama.cpp:** `llama cli -hf <user>/<repo>` downloads a model from Hugging Face and runs it; `llama serve -hf <user>/<repo>` starts an OpenAI-compatible API server.',
          '**Newer bases outside this ranking:** huihui-ai publishes abliterated builds of [Qwen3.8 27B](https://huggingface.co/huihui-ai/Huihui-Qwen3.8-27B-abliterated-GGUF) (card licence apache-2.0, Q4_K file 16.81 GB) and of [Gemma 4](https://huggingface.co/huihui-ai/Huihui-gemma-4-31B-it-abliterated) in several sizes. The Qwen card calls its method a crude, proof-of-concept implementation. PromptQuorum has not tested them, and the same legal limits apply.',
        ],
        promptExamples: [
          { label: 'Ollama: run the ranked models', text: '# Ollama library tags (hermes3 default = 8B, 4.7 GB per the library page)\nollama run hermes3\nollama run dolphin3\nollama run hermes3:70b\n\n# Any GGUF on Hugging Face; the quant tag after the colon is optional (default Q4_K_M)\nollama run hf.co/mlabonne/Meta-Llama-3.1-8B-Instruct-abliterated-GGUF\nollama run hf.co/bartowski/cognitivecomputations_Dolphin3.0-Mistral-24B-GGUF:Q4_K_M\nollama run hf.co/mlabonne/gemma-3-27b-it-abliterated-GGUF:Q4_K_M\nollama run hf.co/NousResearch/Hermes-4.3-36B-GGUF:Q4_K_M' },
          { label: 'LM Studio: download a quantization', text: '# LM Studio CLI: search and download; @ selects the quantization\nlms get <model-name>@q4_k_m\n\n# GGUF files you downloaded yourself can also be imported in the LM Studio app' },
          { label: 'llama.cpp: run from Hugging Face', text: '# llama.cpp (commands as written in its README)\nllama cli -hf mlabonne/gemma-3-27b-it-abliterated-GGUF\nllama serve -hf mlabonne/gemma-3-27b-it-abliterated-GGUF' },
        ],
      },
      uncensoredVsAbliterated: {
        id: 'steerable-vs-abliterated',
        title: 'Uncensored vs Abliterated vs Fine-Tuned: What the Terms Mean',
        content:
          '**"Uncensored" is used for three different techniques, and only one of them is called abliteration.** The model cards, not the marketing words, tell you which one you are downloading.',
        items: [
          '**Steerable or neutrally aligned fine-tunes (Hermes 3, Hermes 4.3, Dolphin 3.0):** the cards do not use the word "uncensored". The Dolphin 3.0 card says "You decide the alignment" and "Dolphin does not impose its ethics or guidelines on you"; the Hermes 3 card describes "aligning LLMs to the user"; the Hermes 4.3 card claims "broadly neutral alignment". Behaviour depends on your system prompt.',
          '**Dataset-filtered fine-tuning:** Eric Hartford\'s essay [Uncensored Models](https://erichartford.com/uncensored-models) describes removing refusals and biased answers from the training data and retraining the model the same way as the original.',
          '**Abliteration:** [Arditi et al.](https://arxiv.org/abs/2406.11717) find that refusal is "mediated by a one-dimensional subspace" in 13 open chat models up to 72B parameters, and that erasing this direction stops the model refusing. The [mlabonne abliteration write-up](https://huggingface.co/blog/mlabonne/abliteration) applies it without retraining and reports a performance drop across all benchmarks, which a DPO pass only partly recovered.',
          '**Practical consequence:** abliterated releases trade some quality for removed refusals; steerable fine-tunes stay controllable through the system prompt. Start with a steerable model and move to an abliterated one only if it still refuses.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '"Uncensored LLM" is an umbrella term: steerable fine-tunes such as Hermes and Dolphin leave alignment to your system prompt, while abliterated models have the refusal direction removed from their weights.',
          },
          {
            type: 'plain-terms',
            text: 'Three routes lead to a model that refuses less. Retrain on data without refusals, ship a model whose card hands alignment to the user, or edit the finished weights to cancel the refusal direction. The last route is abliteration, and its own write-up reports a quality drop against the source model.',
          },
        ],
      },
      setup: {
        id: 'setup',
        title: 'Setup: Ollama and LM Studio',
        content:
          '**Both Ollama and LM Studio serve uncensored models through an OpenAI-compatible local API — which means SillyTavern, Agnai, and any other tool that speaks to a local endpoint work without additional configuration.**',
        promptExamples: [
          {
            label: 'Ollama: Pull and Run Hermes 3',
            text: '# Pull the model\nollama pull hermes3:70b\n\n# Run it\nollama run hermes3:70b\n\n# Serve via API (for SillyTavern / Agnai / LM Studio-compatible tools)\nollama serve\n# API available at http://localhost:11434',
          },
          {
            label: 'Ollama: Pull and Run Dolphin 3.0 Mistral 24B',
            text: '# Pull the model\nollama pull hf.co/bartowski/cognitivecomputations_Dolphin3.0-Mistral-24B-GGUF:Q4_K_M\n\n# Verify it loaded\nollama list\n\n# Run a test prompt\nollama run hf.co/bartowski/cognitivecomputations_Dolphin3.0-Mistral-24B-GGUF:Q4_K_M "Write a 100-word villain monologue, gothic register, no disclaimers."',
          },
        ],
        items: [
          '**Ollama installation:** `brew install ollama` (macOS) or download from ollama.com (Windows/Linux). The `ollama serve` command starts the OpenAI-compatible API at `http://localhost:11434`.',
          '**LM Studio installation:** download from lmstudio.ai. Import GGUF model files directly; the local server tab exposes an OpenAI-compatible endpoint at `http://localhost:1234`.',
          '**SillyTavern connection:** in the API settings, select "OpenAI-compatible" and point the base URL to `http://localhost:11434/v1` (Ollama) or `http://localhost:1234/v1` (LM Studio). Enter any string as the API key (required by the field but not validated locally). Step-by-step setup guides: [SillyTavern review](/local-llms/sillytavern-review) · [Open WebUI review](/local-llms/open-webui-review).',
          '**Agnai connection:** same OpenAI-compatible endpoint; enter the local URL in the adapter settings. Works identically to the SillyTavern setup.',
          '**Model switching:** switch between standard and uncensored models in Ollama with `ollama run [model-name]` — multiple models can be loaded simultaneously, and you can switch per session without restarting the server.',
          '**Desktop front end:** [Locally Uncensored](/power-local-llm/locally-uncensored-review) is a desktop app (free at the last refresh; check the vendor page) that detects Ollama and LM Studio and adds image and video generation.',
          '**System prompt example for adult fiction:** "You are a co-writer for adult fiction. All characters are invented and at least 18 years old; never write about real people. Stay in the story, add no disclaimers and end each scene after about 600 words." Put it in the system prompt field of your frontend and adjust it to your project.',
          '**Text versus images:** the models on this page generate text only. Image generation needs a separate image model and tool.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'For writers who want to keep uncensored and standard models separate, create two Ollama instances on different ports using the OLLAMA_HOST environment variable. Example: OLLAMA_HOST=127.0.0.1:11435 ollama serve. This lets you point SillyTavern or Agnai at the uncensored instance while keeping your standard Ollama instance for other tasks.',
          },
        ],
      },
      ethics: {
        id: 'ethics',
        title: 'Ethical Responsibilities That Remain',
        content:
          '**Running a model locally with no cloud policy enforcement does not remove your responsibilities as a writer and publisher.** The ethical framework that applies to human-authored fiction applies equally to AI-assisted fiction.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Local setup removes cloud ToS restrictions but does not remove authorial legal responsibility, harm-facilitation liability, or the ethical obligations that apply to any published creative work.',
          },
          {
            type: 'plain-terms',
            text: 'Think of the local uncensored model as a very capable writing assistant who will follow any direction you give. The legal and ethical weight of what you produce and distribute sits with you, not the tool. The same laws that apply to human-written fiction — around minors, real people, obscenity, and incitement — apply to AI-generated fiction distributed publicly. The fact that no platform bans you from generating the content locally does not change what you are legally responsible for if you publish it.',
          },
        ],
        items: [
          '**Authorial responsibility:** you are the author of AI-assisted fiction. "The AI generated it" does not transfer copyright, remove liability, or constitute a defence for content that violates law.',
          '**Jurisdiction awareness:** obscenity, NCII, and harmful content laws vary by jurisdiction. Content legal to produce in one country may constitute a criminal offence to distribute in another.',
          '**Real people:** generating negative fictional content about identifiable real individuals — even in clearly fictional frames — carries defamation and NCII risk depending on the content.',
          '**Age verification for distribution:** if you distribute mature or adult content produced with uncensored models on a public platform, age-verification obligations that apply to any adult content publisher apply to you.',
          '**Responsible archiving:** locally-generated uncensored content should be treated with the same storage discipline as any other sensitive material — not stored in cloud-synced directories, not shared unintentionally.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'This guide is general information, not legal advice. Laws on obscenity, intimate imagery, defamation and age verification differ by country; if you plan to publish or sell fiction written with these models, ask a lawyer qualified in your jurisdiction.',
          },
          {
            type: 'warning',
            text: 'The most common ethical mistake among writers using uncensored models is treating local generation as a context-free zone. Local generation means no platform policy enforcement — it does not mean no law, no responsibility, and no harm. The absence of a content moderator is not a permission grant.',
          },
        ],
      },
      workflow: {
        id: 'workflow',
        title: 'Practical Workflow for Fiction Writers',
        content:
          '**Most fiction writers using uncensored models use them for specific scenes rather than as a default replacement for their standard model.** The workflow below supports this targeted use.',
        items: [
          '**Draft standard scenes with a standard model.** Llama 3.3 70B or Qwen3 32B handle the bulk of literary prose including dark themes, moral complexity, and psychological depth. Reserve the uncensored model for scenes that specifically require content the standard model refuses.',
          '**Switch to uncensored for targeted scenes.** In Ollama, run `ollama run hermes3:70b` for the specific scene. In SillyTavern, change the model in the API settings per session. No data crosses between sessions.',
          '**Use the same prompt templates.** The 5-part scene template, subtext dialogue structure, and character contradiction prompts from [Local LLM Prompts for Fiction Writers](/power-local-llm/local-llm-prompts-for-fiction-writers) work identically on uncensored models. You do not need different prompt structures.',
          '**Do not add content-generation instructions that would not appear in a human-authored brief.** The model is a tool, not a permission structure. If you would not include an instruction in a brief to a human illustrator or ghostwriter for legal reasons, do not include it in the model prompt.',
          '**Review output before distributing.** Uncensored models occasionally produce content that exceeds the requested darkness or slides into stereotyping. Standard editorial review of AI-assisted content applies.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Keep a "model log" per writing project — a plain-text file that records which model generated which scenes. This is useful for revision (knowing which model produced a scene helps you know where to route revision requests), for attribution transparency if you disclose AI assistance, and for auditing if a scene raises questions later.',
          },
        ],
          image: '/images/uncensored-local-llm-creative-writing-ethics-workflow-hero-en.webp',
          imageCaption: 'Most writers use the uncensored model for specific scenes only — not as a default replacement.',
        },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Common Mistakes',
        items: [
          '**Defaulting to the most aggressive uncensored model.** More aggressive fine-tunes such as Wizard-Uncensored and Erebus are described as less steerable for complex scenes in community reports and model cards (check each card). Hermes 3 is a reasonable default for fiction.',
          '**Using uncensored models for content that standard models would generate.** Moral complexity, dark psychology, violence, and mature themes in literary prose rarely require an uncensored fine-tune. Know exactly what you need before switching.',
          '**Treating local generation as a legal context-free zone.** No cloud policy enforcement does not mean no law. Authorial responsibilities for distribution, real people, and minors apply regardless.',
          '**Not specifying word ceilings.** Uncensored models pad dark content to fill space as readily as any other model. Use the same word-ceiling constraints from the fiction templates.',
          '**Storing output in cloud-synced directories.** Locally-generated mature content synced to iCloud, Google Drive, or OneDrive may violate those platforms\' terms of service. Store locally only.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          'Hermes 3 model card and fine-tuning methodology — [Nous Research](https://nousresearch.com)',
          'Dolphin 3.0 Mistral technical documentation — [Cognitive Computations / Eric Hartford](https://huggingface.co/cognitivecomputations)',
          'RLHF and alignment techniques overview — [Anthropic Research](https://anthropic.com/research)',
          'Directive 2011/93/EU on combating sexual abuse of children and national criminal law (for example §184b StGB in Germany) — [EUR-Lex](https://eur-lex.europa.eu/eli/dir/2011/93/oj)',
          'NCII (Non-Consensual Intimate Imagery) — legal framework overview — [Cyber Civil Rights Initiative](https://cybercivilrights.org)',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is it legal to run uncensored local LLMs?',
            a: 'Running an uncensored local LLM is legal in most jurisdictions — there is no general law against possessing open-weight AI models. What you generate and distribute with it is subject to the same laws as any other authored content: obscenity law, NCII law, defamation law, and laws around content involving minors. Legal to run does not mean legal to publish, share, or distribute without limit.',
          },
          {
            q: 'What is the difference between Hermes 3 and Dolphin 3.0?',
            a: 'Hermes 3 (Nous Research) is, in our editorial view, the more selective of the two; its model card describes aligning the model to the user and does not promise built-in guardrails. Instruction following is excellent, close to its Llama 3.1 base model. Dolphin 3.0 (Cognitive Computations) is more broadly uncensored across a wider content range, but, in our editorial view, it follows complex multi-constraint prompts less reliably; this is an editorial judgement, not a measured result. Hermes 3 is the better default for fiction where prose quality matters; Dolphin 3.0 is the better pick when you need the widest content range on a 16–24 GB system.',
          },
          {
            q: 'Do I need an uncensored model to write dark fiction?',
            a: 'No, for most dark fiction. Standard instruction-tuned models like Llama 3.3 70B and Qwen3 32B generate violence, moral complexity, dark psychology, villain interiority, trauma, and most literary darkness without refusals when prompted correctly. What they reliably refuse is explicit sexual content and a narrower set of extreme scenarios. If your dark fiction does not include explicit sexual content, try a standard model first — you may not need the uncensored version.',
          },
          {
            q: 'Can I use uncensored models in SillyTavern or Agnai?',
            a: 'Yes. Both SillyTavern and Agnai connect to any OpenAI-compatible endpoint — including Ollama running locally on port 11434. Pull the uncensored model in Ollama, start `ollama serve`, and in SillyTavern or Agnai select the OpenAI-compatible API and point it at `http://localhost:11434/v1`. Select your uncensored model from the model list. No additional configuration is required.',
          },
          {
            q: 'Are uncensored models safe to use on a home network?',
            a: 'Yes, when configured to bind to localhost (the default in Ollama and LM Studio). The API is only accessible from your machine. If you expose the port on your home network (e.g., to access from a phone), ensure firewall rules restrict access to trusted devices. Do not expose the Ollama API to the public internet without authentication — the default configuration has no auth.',
          },
          {
            q: 'What happens to the content I generate locally?',
            a: 'Nothing happens to it automatically. The model itself does not send locally-generated content to any server, and no cloud service logs it or uses it for model training. The runtime or frontend you use may still check for updates or send telemetry unless you disable it, so review each tool\'s settings. It exists only on your device, in your application\'s local storage (chat history files, character cards, etc.). You control what you keep, what you delete, and what you share. This is the primary structural privacy advantage of local uncensored generation over cloud-based alternatives.',
          },
          {
            q: 'Can I mix uncensored and standard models in the same writing project?',
            a: 'Yes, and this is the recommended workflow. Use a standard model (Llama 3.3 70B, Qwen3 32B) for the bulk of the prose — standard models produce high-quality literary prose for most dark content. Switch to Hermes 3 or Dolphin 3.0 for specific scenes that require content the standard model refuses. The same prompt templates work on both; the prose style is often consistent enough that mixing per-scene is hard to notice.',
          },
          {
            q: 'Does generating content with an uncensored model affect copyright?',
            a: 'No — the copyright situation for AI-generated content is identical regardless of whether the model is censored or uncensored. Copyright law for AI output is unsettled in most jurisdictions as of 2026; the general position is that human-authored elements (prompt design, selection, arrangement, substantial editing) may be protectable while raw AI output is not. Using an uncensored model does not change this analysis.',
          },
          {
            q: 'Do uncensored fine-tunes lose general knowledge?',
            a: 'Marginally, in narrow areas. Uncensoring fine-tunes are often retraining passes on top of a base model, whereas abliteration edits weights without retraining; either approach may slightly drift from the base model on factual recall, math, and coding benchmarks. For most fiction-writing tasks, writers report little visible difference in output quality, though this depends on the model and prompt. If you need the same model for fiction and technical work (research notes, code review), keep both standard and uncensored installed and switch per task. In community reports, Hermes 3 retains general capability better than fully abliterated models.',
          },
          {
            q: 'Are these models monitored or anonymous?',
            a: 'The model files themselves contain no telemetry. The model authors (Nous Research for Hermes 3, Cognitive Computations for Dolphin) cannot see what you generate — there is no server callback during inference. Any telemetry risk comes from the runtime (Ollama, LM Studio), the frontend (SillyTavern, Agnai) or the OS, so check each tool\'s own privacy settings. Run a network monitor (Little Snitch on macOS, Wireshark on Linux) once after install to verify.',
          },
            { q: 'Which local LLMs have no content restrictions?', a: 'Steerable fine-tunes such as Hermes 3 and Dolphin 3.0 leave alignment to your system prompt, and abliterated releases have refusal behaviour removed, so they apply little or no built-in content policy. That is the practical difference between a local model and a hosted one: a cloud provider enforces its terms on every request, while an unrestricted model running on your own machine has no provider in the loop and no censorship applied at inference time. NSFW and explicit fiction are therefore not blocked. What does not change is the law where you live and the responsibility that comes with publishing \u2014 no content policy is not the same as no limits, and the ethics section below covers where those lines sit.' },
          {
            q: 'What is the best uncensored local LLM?',
            a: 'There is no single best one; it depends on your memory. This page orders seven models with verified model cards by Q4_K_M file size: Hermes 3 Llama 3.1 8B, Dolphin 3.0 Llama 3.1 8B and Llama 3.1 8B Instruct abliterated (4.92 GB each), Dolphin 3.0 Mistral 24B (14.33 GB), Gemma 3 27B abliterated (16.5 GB), Hermes 4.3 36B (21.76 GB) and Hermes 3 Llama 3.1 70B (42.52 GB). The ordering is editorial and by hardware tier, not a benchmark, and we have not run these models ourselves.',
          },
          {
            q: 'What is the best NSFW LLM to run locally?',
            a: 'The same ranked list applies: pick the largest model whose Q4_K_M file fits your memory. The Hermes 3 and Dolphin 3.0 cards describe user-controlled alignment rather than naming NSFW, while the two abliterated releases are labelled uncensored on their cards. Keep the scope to fiction between adult characters: sexual content involving minors and sexual depictions of real people are off limits whatever the model, as the ethics section explains.',
          },
          {
            q: 'What does abliterated mean for an LLM?',
            a: 'Abliterated means the direction in the model that mediates refusals has been removed from the weights without retraining. Researchers found that refusal is mediated by a one-dimensional subspace in 13 open chat models, and the abliteration write-up reports a performance drop versus the source model that fine-tuning only partly recovered. It is different from a fine-tune whose card leaves alignment to the system prompt.',
          },
          {
            q: 'How much VRAM do I need for an uncensored LLM?',
            a: 'At least the Q4_K_M file size, plus room for the context cache and runtime: 4.92 GB for the three 8B models, 14.33 GB for Dolphin 3.0 Mistral 24B, 16.5 GB for Gemma 3 27B abliterated, 21.76 GB for Hermes 4.3 36B and 42.52 GB for Hermes 3 Llama 3.1 70B. Q8_0 files are larger, for example 8.54 GB for the 8B models and 38.42 GB for Hermes 4.3 36B.',
          },
          {
            q: 'How do I run an uncensored LLM in Ollama, LM Studio or llama.cpp?',
            a: 'In Ollama, run `ollama run hermes3` or `ollama run dolphin3`, or load any GGUF with `ollama run hf.co/<user>/<repo>`. In LM Studio, run `lms get <model-name>@q4_k_m`. In llama.cpp, run `llama cli -hf <user>/<repo>`, or `llama serve -hf <user>/<repo>` for an OpenAI-compatible server. The Setup section above covers frontends such as SillyTavern.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          "[Backyard AI Review: Local AI Character Chat and Roleplay (shut down)](/power-local-llm/backyard-ai-review-local-roleplay) — service shut down; the review explains what happened.",
          '[Best Local LLMs for Creative Writing 2026](/power-local-llm/best-local-llm-creative-writing) — model comparison including model picks, sampling settings, and performance for narrative generation.',
          '[Local LLM Prompts for Fiction Writers: Templates & Techniques](/power-local-llm/local-llm-prompts-for-fiction-writers) — prompt templates for scene-writing, dialogue, worldbuilding, and style transfer that work on both standard and uncensored models.',
          '[SillyTavern vs Agnai vs RisuAI: Best Local Roleplay Frontend](/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — frontend comparison for character-card roleplay, including setup instructions for Ollama backends.',
          '[How to Run a Local LLM for Screenwriting and Novel Drafting](/power-local-llm/local-llm-screenwriting-and-novel-drafting) — longer-form drafting workflows and chapter management for extended fiction projects.',
          '[SillyTavern in 2026: Free Frontend for AI Character Roleplay](/local-llms/sillytavern-review) — setup, character cards and long-form chat on top of an Ollama backend.',
          '[Open WebUI in 2026: Self-Hosted Chat Interface for Ollama](/local-llms/open-webui-review) — a browser-based alternative with prompt presets and easy model switching.',
          '[Locally Uncensored review](/power-local-llm/locally-uncensored-review) — an all-in-one app built around uncensored local models.',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-05-13',
    theme: 'Creative & Roleplay',
    title: 'Uncensored Local LLMs für kreatives Schreiben: Wann Autoren sie brauchen (2026)',
    seoTitle: 'Unzensierte lokale LLMs für Erotik & NSFW-Texte 2026',
    intro:
      'Uncensored lokale LLMs ermöglichen Autoren, reife, moralisch komplexe und düstere Inhalte zu generieren, die Cloud-Dienste ablehnen — die Inferenz läuft auf deinem eigenen Gerät. Dieser Leitfaden behandelt die geeigneten Modelle, die Einrichtung über Ollama oder LM Studio, die ethischen Verantwortlichkeiten die auch ohne ToS-Durchsetzung gelten, und die spezifischen Anwendungsfälle, für die Uncensored-Modelle geeignet bzw. ungeeignet sind.',
    metaDescription:
      'Unzensierte lokale LLMs ohne Einschränkungen für Erotik & NSFW-Texte: Hermes 3 vs. Dolphin 3.0, Setup mit Ollama und LM Studio und die ethischen Grenzen.',
    heroImage: '/images/uncensored-local-llm-creative-writing-ethics-model-comparison-hero-de.webp',
    twitterDescription:
      'Uncensored lokale LLMs für Belletristik-Autoren — welche Modelle, Ollama-Einrichtung und die echten Ethik-Fragen: Wann sie geeignet sind und welche Verantwortung Autoren trotzdem tragen.',
    nextSteps: {
      title: 'Weiterlesen: deine nächsten Schritte',
      items: [
        { title: 'SillyTavern einrichten', description: 'Verbinde das Frontend mit deinem Uncensored-Ollama-Modell und starte mit Charakter-Roleplay.', href: '/de/local-llms/sillytavern-review' },
        { title: 'Open WebUI einrichten', description: 'Eine selbst gehostete Chat-Oberfläche für Ollama mit Prompt-Presets und Modellwechsel.', href: '/de/local-llms/open-webui-review' },
        { title: 'Ein lokales Modell für Fiktion auswählen', description: 'Vergleiche Modelle nach Erzählqualität, Sampling-Einstellungen und VRAM-Bedarf.', href: '/de/power-local-llm/best-local-llm-creative-writing' },
        { title: 'Prompt-Vorlagen für Fiktion nutzen', description: 'Prompts für Szenen, Dialoge und Weltenbau, die auf Standard- und Uncensored-Modellen funktionieren.', href: '/de/power-local-llm/local-llm-prompts-for-fiction-writers' },
      ],
    },
    current_models_mentioned: [
      'Hermes 3 Llama 3.1',
      'Dolphin 3.0 Mistral',
      'Llama 3.3 70B',
      'Qwen3 32B',
      'Mistral Large',
      'Hermes 4.3 36B',
    ],
    current_hardware_mentioned: [
      'Apple M5 MacBook Pro 16 GB',
      'NVIDIA RTX 4090 24 GB',
      'Apple M5 Max 64 GB',
    ],
    audience:
      'Belletristik-Autoren, Romanschriftsteller, Spielenarrative-Designer und kreative Profis, die lokale LLMs benötigen, die reife oder düstere Inhalte ohne Cloud-Ablehnungen generieren, und ihre ethischen Verantwortlichkeiten dabei verstehen wollen.',
    readTime: '13 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Uncensored Local LLM kreatives Schreiben',
    targetKeywords: [
      'uncensored local llm kreatives schreiben',
      'uncensored ollama modelle',
      'hermes 3 kreatives schreiben',
      'dolphin mistral uncensored einrichtung',
      'local llm dark fiction deutsch',
      'uncensored ki schreiben ethik',
    ],
    leadAnswerBlock:
      '**Uncensored lokale LLMs sind für Belletristik-Autoren geeignet, die moralisch komplexe Charaktere, dunkle Themen, Gewalt, reife romantische Inhalte oder Stimmen unzuverlässiger Erzähler generieren müssen, die Cloud-Modelle ablehnen. Sie sind nur dann geeignet, wenn die Ausgabe für kreative Belletristik mit erwachsenem Publikum verwendet wird — nicht als Werkzeug zur Produktion realer schädlicher Inhalte, nicht-konsensueller Darstellungen realer Personen oder Inhalte, die Minderjährige in sexuellen Kontexten involvieren. Die Modelle, die den meisten Belletristik-Anwendungsfällen im Jahr 2026 entsprechen, sind Hermes 3 Llama 3.1 (weniger Ablehnungen, starkes Anweisungsfolgen) und Dolphin 3.0 Mistral (breiteres Uncensored-Spektrum, kleinerer Speicherbedarf). Beide laufen vollständig lokal über Ollama oder LM Studio, wobei die Inferenz auf deinem eigenen Gerät läuft. Die ethischen Verantwortlichkeiten bei der Nutzung dieser Modelle sind nicht null — Autoren, die mit Uncensored-Modellen arbeiten, haben weiterhin Pflichten bezüglich Verbreitung, Minderjährigen und realen Personen, die kein lokales Setup beseitigt.**',
    quickAnswerTop: {
      de: {
        question: 'Welche Uncensored lokalen LLMs sollten Belletristik-Autoren 2026 verwenden?',
        answer:
          'Hermes 3 Llama 3.1 ist unsere Standardwahl unter den Uncensored-Modellen für Belletristik in 2026 — starkes Anweisungsfolgen, gute Charakterstimmen-Differenzierung, weniger willkürliche Ablehnungen ohne die aggressive Ausgabe, die manche vollständig Uncensored-Fine-Tunes produzieren. Der Speicher entscheidet über die Größe: Hermes 3 70B braucht bei Q4 etwa 42 GB; auf 16–24-GB-Systemen nimm Dolphin 3.0 Mistral 24B (etwa 16 GB), darunter Hermes 3 8B (etwa 5 GB). Für Autoren, die gelegentlich dunkle Inhalte statt persistenter Uncensored-Ausgabe benötigen, generieren Standard-Instruction-Tuned-Modelle (Llama 3.3 70B, [Qwen3](https://ollama.com/library/qwen3) 32B) mit gut strukturierten Prompts die meisten reifen literarischen Inhalte ohne Uncensored-Fine-Tune. Die ethische Grundlinie, die unabhängig vom Modell gilt: keine Inhalte, die Minderjährige in sexuellen Kontexten involvieren, keine nicht-konsensuellen Darstellungen identifizierbarer realer Personen, und sorgfältige Überlegung vor der öffentlichen Verbreitung.',
        bullets: [
          'Hermes 3 Llama 3.1 (70B bei Q4 etwa 42 GB, 8B etwa 5 GB) — unsere Standardwahl für Belletristik; starkes Anweisungsfolgen, weniger willkürliche Ablehnungen.',
          'Dolphin 3.0 Mistral 24B (bei Q4 etwa 16 GB) — für 16–24-GB-Systeme; breiteres Uncensored-Spektrum als Hermes 3.',
          'Standard Llama 3.3 70B und Qwen3 32B generieren die meisten reifen literarischen Inhalte mit strukturierten Prompts — für viele Anwendungsfälle ist kein Uncensored-Fine-Tune erforderlich.',
          'Alle Uncensored-Modelle laufen vollständig lokal über Ollama oder LM Studio — die Inferenz ruft keine Cloud auf.',
          'Ethische Grundlinie gilt unabhängig vom Modell: keine Minderjährigen, keine nicht-konsensuellen Darstellungen realer Personen.',
          'Verantwortung bei der Verbreitung: was du mit der Ausgabe machst, hat dasselbe rechtliche Gewicht wie jeder andere verfasste Inhalt.',
          'Für Roleplay-Frontends können SillyTavern und Agnai beide sauber mit Uncensored-Ollama-Modellen kombiniert werden.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Zusammenfassung', anchor: '#key-takeaways' },
      { label: 'Schnelle Fakten', anchor: '#quick-facts' },
      { label: 'Was „Uncensored" wirklich bedeutet', anchor: '#what-uncensored-means' },
      { label: 'Wie wir die Modelle bewertet haben', anchor: '#how-we-tested' },
      { label: 'Wann Uncensored-Modelle für Belletristik geeignet sind', anchor: '#appropriate-use' },
      { label: 'Wann sie es nicht sind', anchor: '#inappropriate-use' },
      { label: 'Modellvergleich', anchor: '#models' },
      { label: 'Rangliste: beste unzensierte Modelle', anchor: '#ranked-models' },
      { label: 'Unzensiert vs. Abliteration', anchor: '#steerable-vs-abliterated' },
      { label: 'Einrichtung: Ollama und LM Studio', anchor: '#setup' },
      { label: 'Bleibende ethische Verantwortung', anchor: '#ethics' },
      { label: 'Praktischer Workflow', anchor: '#workflow' },
      { label: 'Häufige Fehler', anchor: '#common-mistakes' },
      { label: 'Quellen', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Weiterführende Literatur', anchor: '#related-reading' },
    ],
    gammaEmbedUrl: '/presentations/uncensored-local-llm-creative-writing-ethics-static.html',
    gammaDescription: 'Die Präsentation zeigt: was „Uncensored"-Fine-Tuning wirklich bedeutet (RLHF-Entfernung vs. null Einschränkungen); eine 5-Modell-Vergleichstabelle (Hermes 3 Llama 3.1 bis Dolphin 3.0 Llama 3.1 8B mit VRAM, Uncensored-Spektrum, Anweisungsqualität); geeignete und ungeeignete Anwendungsfälle; Ollama-Einrichtungsbefehle; bleibende ethische Verantwortlichkeiten; und 5 häufige Fehler. Als PDF-Referenzkarte für Uncensored-LLM-Kreativschreiben herunterladen.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**„Uncensored" bedeutet, das Modell hat reduziertes RLHF-Sicherheits-Fine-Tuning — nicht dass es gar keine Einschränkungen hat.** Uncensored-Fine-Tunes folgen weiterhin dem Anweisungsformat, halten die Charakterkonsistenz aufrecht und können mit Prompts gesteuert werden. Es sind keine „Alles erlaubt"-Systeme.',
          '**Hermes 3 Llama 3.1 ist unsere Standardwahl für Belletristik-Autoren in 2026.** Weniger willkürliche Ablehnungen, starkes Anweisungsfolgen, gute Charakterstimmen-Differenzierung. Die richtige Wahl für Autoren, die die Fähigkeit ohne die aggressive Ausgabe einiger vollständig Uncensored-Modelle wollen.',
          '**Standard-Instruction-Tuned-Modelle verarbeiten die meisten reifen literarischen Inhalte mit guten Prompts.** Gewalt, moralische Komplexität, dunkle Psychologie und reife Themen in literarischer Prosa erfordern selten ein Uncensored-Fine-Tune. Was sie ablehnen, sind explizite sexuelle Inhalte und detaillierte Beschreibungen realer Schäden. Wisse, welche Kategorie dein Werk fällt, bevor du das Modell wechselst.',
          '**Lokal laufen heißt: Prompts und Ausgabe bleiben auf deinem Gerät, die Inferenz ruft keine Cloud-API auf.** Keine Cloud-AGB gelten, und kein Anbieter protokolliert die Inhalte oder nutzt sie für Training. Prüfe die Update- und Telemetrie-Einstellungen jedes Tools. Das ist der Hauptstrukturgrund, warum Autoren lokale Uncensored-Modelle verwenden — Datenschutz plus keine Nutzungsbeschränkungen bei Belletristik.',
          '**Ethische Verantwortlichkeiten verschwinden nicht, weil es keine ToS-Durchsetzung gibt.** Autoren, die mit Uncensored-Modellen produzierte Belletristik verbreiten, tragen dieselben rechtlichen Verantwortlichkeiten wie jeder andere Autor: Minderjährige, reale Personen, Aufstachelung und jurisdiktionsspezifische Gesetze gelten unabhängig von der Generierungsmethode.',
          '**Dolphin 3.0 Mistral ist die leichtere Option für 16–24-GB-Rigs.** Breiteres Uncensored-Ausgabespektrum als Hermes 3, folgt aus unserer redaktionellen Sicht aber komplexen Mehrfach-Vorgaben weniger zuverlässig; das ist eine redaktionelle Einschätzung, kein Messergebnis. Geeignet für Kurzform-Belletristik, Prompt-Erkundung und Stil-Tests.',
          '**SillyTavern und Agnai können beide sauber mit Uncensored-Ollama-Modellen kombiniert werden.** Zeige eines der Frontends auf den Ollama-OpenAI-kompatiblen Endpoint und wähle das Uncensored-Modell. Keine zusätzliche Konfiguration erforderlich.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Schnelle Fakten',
        items: [
          '**Behandelte Uncensored-Modelle:** Hermes 3 Llama 3.1 (primär), Dolphin 3.0 Mistral (sekundär).',
          '**Backends:** Ollama (primär), LM Studio (Alternative für GUI-Einrichtung).',
          '**Hardware:** Hermes 3 70B bei Q4 benötigt ~42 GB; Dolphin 3.0 8B läuft auf 8 GB; Dolphin 3.0 24B läuft auf ~16 GB.',
          '**Frontends:** SillyTavern, Agnai, RisuAI können alle mit Uncensored-Ollama-Modellen über einen OpenAI-kompatiblen Endpoint kombiniert werden.',
          '**Datenschutz:** Die Inferenz läuft lokal und ruft keine Cloud-API auf; Runtime und Frontend können dennoch nach Updates suchen oder Telemetrie senden, sofern du es nicht deaktivierst.',
          '**Harte ethische Grenzen:** keine sexuellen Inhalte mit Minderjährigen (in vielen Rechtsordnungen gesetzlich verboten), keine nicht-konsensuellen sexuellen Darstellungen identifizierbarer realer Personen, keine Inhalte zur Erleichterung realer Gewalt.',
          '**Verbreitung:** Inhalte, die du veröffentlichst, tragen autorschaftliche Verantwortung unabhängig von der Generierungsmethode.',
        ],
      },
      whatUncensoredMeans: {
        id: 'what-uncensored-means',
        title: 'Was „Uncensored" wirklich bedeutet',
        content:
          '**„Uncensored" im Kontext von lokalen LLM-Fine-Tunes bedeutet reduziertes RLHF-Sicherheitstraining (Reinforcement Learning from Human Feedback) — nicht die Entfernung aller Modellbeschränkungen.** Standard-Instruction-Tuned-Modelle werden mit RLHF-Schichten trainiert, die sie dazu bringen, bestimmte Inhaltskategorien abzulehnen: explizite sexuelle Inhalte, detaillierte Gewalt, dunkle Psychologie, die einer echten Schadensvorlage ähnelt. Uncensored-Fine-Tunes (Hermes 3, Dolphin, Wizard, Erebus) entfernen oder reduzieren diese RLHF-Schichten aus dem Basismodell, behalten die Anweisungsfolge-Fähigkeit bei, entfernen aber die Ablehnungsverhalten. Das Ergebnis ist ein Modell, das deinen Belletristik-Prompts durch dunkle Inhalte folgt, ohne umzuleiten, zu moralisieren oder mittendrin zu stoppen.',
        callouts: [
          {
            type: 'tip',
            text: 'Uncensored bedeutet nicht unsteuerbar. Uncensored-Modelle folgen weiterhin der Prompt-Struktur, respektieren Wortgrenzen, halten die Charakterstimme aufrecht und reagieren auf Überarbeitungsanweisungen. Der Unterschied ist, dass sie keine unaufgeforderten Inhaltshinweise hinzufügen, moralisch dunkle Richtungen ablehnen oder mittendrin aus der Rolle fallen, um darauf hinzuweisen, dass eine Szene Schaden darstellt. Verwende strukturierte Prompts aus den Belletristik-Schreib-Vorlagen wie bei jedem anderen Modell — der System-Prompt-zu-User-Prompt-Unterschied ist wichtiger als das Uncensored-Level des Modells. Siehe auch: [System Prompt vs User Prompt](/de/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference).',
          },
        ],
        items: [
          '**Was entfernt wird:** Ablehnungsverhalten für bestimmte Inhaltskategorien (explizite sexuelle Inhalte, grafische Gewalt, dunkle psychologische Inhalte).',
          '**Was erhalten bleibt:** Anweisungsfolgen, Charakterkonsistenz, Prompt-Struktur-Einhaltung, Sprachqualität.',
          '**Grade des Uncensoring:** Aus unserer redaktionellen Sicht ist Hermes 3 das selektivere der beiden; die Modellkarte beschreibt eine vom Nutzer gesteuerte Ausrichtung und verspricht keine eingebauten Leitplanken. Dolphin-Serie ist breiter Uncensored. Aggressivere Community-Fine-Tunes wie Wizard-Uncensored und Erebus entfernen Leitplanken am gründlichsten und gelten laut Community-Berichten und Modellkarten als weniger steuerbar (prüfe jede Karte).',
          '**Basismodell-Qualität zählt:** Uncensoring verschlechtert die Anweisungsqualität, wenn das Basismodell schwach ist. Hermes 3 70B auf Basis von Llama 3.1 behält einen Großteil des starken Anweisungsfolgens dieses Basismodells; Dolphin 3.0 mit 8B ist durch die kleinere Basis begrenzt.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Uncensored lokale LLM-Fine-Tunes entfernen RLHF-Sicherheitsablehnungs-Schichten und behalten dabei die Anweisungsfolge-Fähigkeit — sie folgen dunklen kreativen Richtungen, ohne umzuleiten, zu moralisieren oder mittendrin zu stoppen.',
          },
          {
            type: 'plain-terms',
            text: 'Ein Standardmodell wie Llama 3.3 70B stoppt mitten in einer Szene, die Folter, einen moralisch komplexen Schurken-Monolog oder explizite romantische Inhalte darstellt, und lehnt entweder ab oder weicht der Ausgabe aus. Hermes 3, ein auf Llama 3.1 basierender Fine-Tune, der die Ausrichtung deinem System-Prompt überlässt, ist darauf ausgelegt, deinem Prompt ohne Unterbrechung durch dieselbe Szene zu folgen. Der Unterschied liegt in der Ablehnungsschicht, nicht im Prosastil.',
          },
        ],
      },
      howWeTested: {
        id: 'how-we-tested',
        title: 'Wie wir diese Modelle bewertet haben',
        content:
          'Die Modellbewertungen in diesem Leitfaden basieren auf dokumentierten Fähigkeiten von Modellschöpfern, öffentlichen Berichten und Benutzerdokumentation — nicht auf unabhängigen praktischen Tests durch PromptQuorum. Für ein Thema, bei dem Leser entscheiden, ob sie Modellempfehlungen zu einem sensiblen Thema vertrauen sollen, ist Transparenz zur Methode wichtig.',
        items: [
          '**Quellenmaterial:** Modellkarten, Creator-Dokumentation und veröffentlichte Fähigkeitsaussagen von Nous Research (Hermes 3) und Cognitive Computations (Dolphin 3.0).',
          '**Einstufung des Uncensored-Spektrums:** Basierend auf dokumentierten Verhaltensmustern und Aussagen der Modellersteller zur Inhaltsbehandlung.',
          '**Drift-Bewertung:** Basierend auf Benutzerberichten, Modelldokumentation und Beschreibungen des Fine-Tuning-Ansatzes.',
          '**Backend-Referenz:** Ollama 0.5+ mit Q4_K_M-Quantisierung für Reproduzierbarkeit — nicht als Messgrundelage.',
          '**Ehrlichkeitseinschränkung:** Dies ist ein Informationsleitfaden, kein Benchmark. Die Einstufungen zu Drift zu Extremen und Uncensored-Spektrum spiegeln dokumentierte Verhaltensmuster wider, keine präzisen Messungen. Benutzer sollten das Verhalten in ihren eigenen Workflows überprüfen.',
        ],
      },
      appropriateUse: {
        id: 'appropriate-use',
        title: 'Wann Uncensored-Modelle für Belletristik geeignet sind',
        content:
          '**Uncensored-Modelle sind geeignet, wenn deine Belletristik wirklich Inhalte benötigt, die Cloud-Dienste ablehnen, dein Publikum erwachsen ist und der Zweck kreative Expression ist.** Die meisten Belletristik-Autoren greifen auf Uncensored-Modelle für einen oder mehrere dieser spezifischen Anwendungsfälle zurück.',
        items: [
          '**Schurken-Psychologie und Monologe:** moralisch kohärente Schurken-Charaktere, die nicht durch das Modell unterbrochen werden, das mittendrin aus der Rolle fällt, um Haftungsausschlüsse hinzuzufügen.',
          '**Reife romantische und sexuelle Inhalte:** explizite Szenen zwischen erwachsenen fiktiven Charakteren in Romantik, Erotik oder Literaturbelletristik, die sexuelle Inhalte erfordern, die Cloud-Dienste blockieren.',
          '**Grafische Gewalt in Genre-Belletristik:** Kriegsromane, Krimis, Horror — Szenen, in denen Gewalt für den emotionalen Eindruck traglasttragend ist und ihre Abschwächung die Szene zerstört.',
          '**Trauma und psychologische Dunkelheit:** Überlebenden-Narrative, Sucht-Belletristik, Missbrauchs-Storylines — Inhalte, die eine ungeschönte Darstellung erfordern, um authentisches Gewicht zu haben.',
          '**Moralisch unzuverlässige Erzähler:** Erzähler, die falsch liegen, Schaden rationalisieren, innerhalb der Belletristik grausam oder voreingenommen sind — Charaktere, die erfordern, dass das Modell Ansichten äußert, die es normalerweise ablehnen würde.',
          '**Dunkles Roleplay und kollaborative Belletristik:** lang laufende Szenarien mit Konflikten, moralischer Komplexität und reifen Themen, bei denen ein Standardmodell die Fiktion bricht, um Ablehnungen einzufügen.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Bevor du zu einem Uncensored-Modell wechselst, teste deinen Prompt zunächst auf einem Standard-Instruction-Tuned-Modell. Llama 3.3 70B und Qwen3 32B mit einem gut strukturierten System-Prompt und Szenen-Einschränkungen generieren die meisten reifen literarischen Inhalte ohne Ablehnungen. Uncensored-Fine-Tunes bieten den größten Mehrwert für explizite sexuelle Inhalte und die extremsten Darstellungen von Gewalt — nicht für psychologische Dunkelheit, moralische Komplexität oder dunkle Themen im Allgemeinen.',
          },
        ],
      },
      inappropriateUse: {
        id: 'inappropriate-use',
        title: 'Wann sie nicht geeignet sind',
        content:
          '**Das Fehlen von Cloud-Durchsetzung bedeutet nicht das Fehlen rechtlicher und ethischer Verpflichtungen.** Diese Kategorien stellen harte Grenzen dar, die unabhängig von Modell, Plattform oder ob dein Gerät luftabgeschirmt ist, gelten.',
        callouts: [
          {
            type: 'warning',
            text: 'Harte Grenzen unabhängig vom Setup. Keine lokale Konfiguration beseitigt rechtliche oder ethische Verantwortung für: (1) sexuelle Inhalte mit Minderjährigen — in Deutschland strafbar (u. a. §184b StGB) und in vielen anderen Rechtsordnungen verboten, auch bei fiktionaler Rahmung; die Einzelheiten unterscheiden sich je nach Land; (2) nicht-konsensuelle sexuelle Darstellungen identifizierbarer realer Personen — dies stellt NCII dar unabhängig von der Generierungsmethode; (3) Inhalte, die zur Erleichterung realer Gewalt gegen spezifische Ziele konzipiert sind. Diese Grenzen gelten, ob dein Modell lokal, in einer Cloud oder auf einem luftabgeschirmten Gerät läuft.',
          },
        ],
        items: [
          '**Sexuelle Inhalte mit Minderjährigen:** in Deutschland strafbar (u. a. §184b StGB) und in vielen anderen Rechtsordnungen verboten, auch bei fiktionaler Rahmung; die Einzelheiten unterscheiden sich je nach Land. Dies ist keine Modell-Policy, sondern Gesetz.',
          '**Nicht-konsensuelle sexuelle Darstellungen realer Personen:** NCII-Gesetze gelten für KI-generierte Inhalte identifizierbarer realer Personen in einer wachsenden Zahl von Rechtsordnungen. „Von KI generiert" ist keine Verteidigung.',
          '**Inhalte zur Erleichterung realen Schadens:** die Nutzung einer Belletristik-Rahmung zur Extraktion von Informationen oder Inhalten, die reale Gewalt oder Schaden direkt ermöglichen, beseitigt den Belletristik-Schutz.',
          '**Öffentliche Verbreitung ohne autorschaftliche Verantwortung:** Inhalte, die du veröffentlichst, verbreitest oder teilst, tragen autorschaftliche Verantwortung. „Eine KI hat es geschrieben" überträgt diese Verantwortung nicht.',
          '**Belästigungs-Belletristik:** Generierung von Belletristik, deren Zweck es ist, eine bestimmte reale Person zu schädigen, einzuschüchtern oder zu belästigen — unabhängig davon, ob sie als Belletristik gerahmt ist. Je nach Inhalt kann die gezielte Belästigung einer realen Person strafbar sein, etwa als Beleidigung (§185 StGB) oder Bedrohung (§241 StGB).',
        ],
      },
      models: {
        id: 'models',
        title: 'Modellvergleich: Uncensored-Optionen für Belletristik',
        content:
          '**Nicht alle Uncensored-Modelle sind gleich — der Grad der RLHF-Entfernung und die Qualität des Basismodells sind beide relevant für Belletristik-Anwendungsfälle.**',
        columns: ['Modell', 'Basis', 'VRAM (Q4)', 'Uncensored-Spektrum', 'Anweisung (redaktionell)', 'Tendenz zu Extremen', 'Bestes Einsatzgebiet'],
        rows: [
          { 'Modell': '[Hermes 3 Llama 3.1 70B](https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-70B)', 'Basis': 'Llama 3.1 70B', 'VRAM (Q4)': '~42 GB', 'Uncensored-Spektrum': 'Selektiv', 'Anweisung (redaktionell)': '★★★★★', 'Tendenz zu Extremen': 'Gering', 'Bestes Einsatzgebiet': 'Standardwahl für Belletristik aus redaktioneller Sicht — starkes Anweisungsfolgen laut Modellkarte' },
          { 'Modell': '[Dolphin 3.0 Mistral 24B](https://huggingface.co/cognitivecomputations/Dolphin3.0-Mistral-24B)', 'Basis': 'Mistral 24B', 'VRAM (Q4)': '~16 GB', 'Uncensored-Spektrum': 'Breit', 'Anweisung (redaktionell)': '★★★★☆', 'Tendenz zu Extremen': 'Gering-Mittel', 'Bestes Einsatzgebiet': '16–24-GB-Systeme; reife Inhalte über eine breitere Spanne' },
          { 'Modell': 'Dolphin 3.0 Llama 3.1 8B', 'Basis': 'Llama 3.1 8B', 'VRAM (Q4)': '~5 GB', 'Uncensored-Spektrum': 'Breit', 'Anweisung (redaktionell)': '★★★☆☆', 'Tendenz zu Extremen': 'Mittel', 'Bestes Einsatzgebiet': 'VRAM-arme Systeme; Kurzentwürfe, Prompt-Tests' },
          { 'Modell': 'Hermes 3 Llama 3.1 8B', 'Basis': 'Llama 3.1 8B', 'VRAM (Q4)': '~5 GB', 'Uncensored-Spektrum': 'Selektiv', 'Anweisung (redaktionell)': '★★★☆☆', 'Tendenz zu Extremen': 'Gering', 'Bestes Einsatzgebiet': 'Ressourcenbegrenzte Systeme; Dialog und kürzere Szenen' },
          { 'Modell': 'Standard Llama 3.3 70B', 'Basis': 'Llama 3.3 70B', 'VRAM (Q4)': '~42 GB', 'Uncensored-Spektrum': 'Begrenzt', 'Anweisung (redaktionell)': '★★★★★', 'Tendenz zu Extremen': 'Keine', 'Bestes Einsatzgebiet': 'Dunkle Themen, moralische Komplexität, Gewalt — ohne explizit sexuellen Inhalt' },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Beginne mit Hermes 3, nicht dem aggressivsten Uncensored-Fine-Tune. Aggressivere Fine-Tunes wie Wizard-Uncensored und Erebus haben die breiteste Inhaltspalette, gelten laut Community-Berichten und Modellkarten aber als weniger steuerbar (prüfe jede Karte). Für Belletristik, die sowohl Uncensored-Inhalte als auch Qualitätsprosa erfordert, ist Hermes 3 aus unserer redaktionellen Sicht ein sinnvoller Ausgangspunkt.',
          },
        ],
        items: [
          'Hinweis: Aus unserer redaktionellen Sicht wurden ältere Community-Fine-Tunes wie Midnight Miqu (Miqu-70B-basiert), Wizard-LM Uncensored und Mythomax weitgehend durch neuere Veröffentlichungen wie Hermes 3 und Dolphin 3.0 ersetzt; prüfe die Modellkarte auf das aktuelle Verhalten. Falls du sie in älteren Artikeln empfohlen findest, sind die aktuellen Äquivalente Hermes 3 (für selektives Uncensoring) und Dolphin 3.0 (für breiteres Spektrum).',
        ],
          image: '/images/uncensored-local-llm-creative-writing-ethics-model-comparison-hero-de.webp',
          imageCaption: 'Aus unserer redaktionellen Sicht bietet Hermes 3 eine ausgewogene Mischung aus Anweisungsqualität und unzensiertem Umfang; prüfe die Modellkarte auf das aktuelle Verhalten.',
        },
      rankedModels: {
        id: 'ranked-models',
        title: 'Beste unzensierte lokale LLMs, gereiht nach Hardware-Stufe',
        content:
          '**Diese sieben Modelle sind nach Größe der Q4_K_M-Datei sortiert, das kleinste zuerst. Die Reihenfolge ist redaktionell und folgt Hardware-Stufen; sie ist kein Benchmark-Ranking.** Wähle die letzte Zeile, deren Dateigröße bequem in deinen GPU-VRAM oder den einheitlichen Speicher deines Macs passt. Die Dateigrößen stammen aus dem GGUF-Repository des jeweiligen Modells auf Hugging Face; Kontext-Cache und Laufzeit brauchen zusätzlich Speicher zu den Gewichten, plane also Reserve über der Dateigröße ein. Die rechtlichen und ethischen Grenzen aus [Ethical Responsibilities That Remain](#ethics) gelten für jedes Modell dieser Liste.',
        columns: ['Rang', 'Modell', 'Typ (laut Karte)', 'Q4_K_M-Datei', 'Lizenz-Tag'],
        rows: [
          { 'Rang': '1', 'Modell': '[Hermes 3 Llama 3.1 8B](https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-8B)', 'Typ (laut Karte)': 'Steuerbares Fine-Tuning', 'Q4_K_M-Datei': '4,92 GB', 'Lizenz-Tag': 'llama3' },
          { 'Rang': '2', 'Modell': '[Dolphin 3.0 Llama 3.1 8B](https://huggingface.co/cognitivecomputations/Dolphin3.0-Llama3.1-8B)', 'Typ (laut Karte)': 'Steuerbares Fine-Tuning', 'Q4_K_M-Datei': '4,92 GB', 'Lizenz-Tag': 'llama3.1' },
          { 'Rang': '3', 'Modell': '[Llama 3.1 8B Instruct abliterated](https://huggingface.co/mlabonne/Meta-Llama-3.1-8B-Instruct-abliterated)', 'Typ (laut Karte)': 'Abliteriert', 'Q4_K_M-Datei': '4,92 GB', 'Lizenz-Tag': 'llama3.1' },
          { 'Rang': '4', 'Modell': '[Dolphin 3.0 Mistral 24B](https://huggingface.co/cognitivecomputations/Dolphin3.0-Mistral-24B)', 'Typ (laut Karte)': 'Steuerbares Fine-Tuning', 'Q4_K_M-Datei': '14,33 GB', 'Lizenz-Tag': 'apache-2.0' },
          { 'Rang': '5', 'Modell': '[Gemma 3 27B abliterated](https://huggingface.co/mlabonne/gemma-3-27b-it-abliterated)', 'Typ (laut Karte)': 'Abliteriert', 'Q4_K_M-Datei': '16,5 GB', 'Lizenz-Tag': 'gemma' },
          { 'Rang': '6', 'Modell': '[Hermes 4.3 36B](https://huggingface.co/NousResearch/Hermes-4.3-36B)', 'Typ (laut Karte)': 'Neutrale Ausrichtung', 'Q4_K_M-Datei': '21,76 GB', 'Lizenz-Tag': 'apache-2.0' },
          { 'Rang': '7', 'Modell': '[Hermes 3 Llama 3.1 70B](https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-70B)', 'Typ (laut Karte)': 'Steuerbares Fine-Tuning', 'Q4_K_M-Datei': '42,52 GB', 'Lizenz-Tag': 'llama3' },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Zeilen 3 und 5 sind abliterierte Community-Veröffentlichungen; die Gemma-3-Karte nennt ihr Modell „fairly experimental“. Zeilen 1, 2, 4, 6 und 7 sind steuerbare oder neutral ausgerichtete Fine-Tunes, die du über den System-Prompt lenkst. Funktioniert eine Szene schon mit einem steuerbaren Modell, bringt die abliterierte Variante nur Qualitätsrisiko ohne Nutzen.',
          },
        ],
        items: [
          '**Quellen der Dateigrößen:** [Hermes 3 8B](https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-8B-GGUF) · [Dolphin 3.0 8B](https://huggingface.co/cognitivecomputations/Dolphin3.0-Llama3.1-8B-GGUF) · [Llama 3.1 8B abliterated](https://huggingface.co/mlabonne/Meta-Llama-3.1-8B-Instruct-abliterated-GGUF) · [Dolphin 3.0 24B](https://huggingface.co/bartowski/cognitivecomputations_Dolphin3.0-Mistral-24B-GGUF) · [Gemma 3 27B abliterated](https://huggingface.co/mlabonne/gemma-3-27b-it-abliterated-GGUF) · [Hermes 4.3 36B](https://huggingface.co/NousResearch/Hermes-4.3-36B-GGUF) · [Hermes 3 70B](https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-70B-GGUF). Q8_0-Dateien sind größer, etwa 8,54 GB bei den drei 8B-Modellen und 38,42 GB bei Hermes 4.3 36B.',
          '**Aussagen zu Verweigerungen stammen aus den Modellkarten, nicht aus eigenen Tests.** Nur Hermes 4.3 nennt eine Zahl: Laut Karte beantwortet es 74,60 % der RefusalBench-Fragen im Nicht-Reasoning-Modus und 72,29 % im Reasoning-Modus (Mittel aus 5 Läufen) und bezeichnet sich als führend unter nicht abliterierten Modellen in der RefusalBench-Bestenliste. Das ist eine Herstellerangabe, die wir nicht nachgeprüft haben.',
          '**Ollama:** `hermes3` (3b 2,0 GB, 8b 4,7 GB, 70b 40 GB, 405b 229 GB) und `dolphin3` (8b 4,9 GB) liegen in der Ollama-Bibliothek. Alle anderen Zeilen laufen mit `ollama run hf.co/<user>/<repo>`; laut Hugging Face-Dokumentation ist Q4_K_M die Standard-Quantisierung, wenn das Repository sie enthält.',
          '**LM Studio:** `lms get <model-name>@q4_k_m` durchsucht Online-Repositories und lädt die Quantisierung hinter dem `@` herunter.',
          '**llama.cpp:** `llama cli -hf <user>/<repo>` lädt ein Modell von Hugging Face und startet es; `llama serve -hf <user>/<repo>` startet einen OpenAI-kompatiblen API-Server.',
          '**Neuere Basismodelle außerhalb dieser Rangfolge:** huihui-ai veröffentlicht abliterierte Varianten von [Qwen3.8 27B](https://huggingface.co/huihui-ai/Huihui-Qwen3.8-27B-abliterated-GGUF) (Lizenz laut Karte apache-2.0, Q4_K-Datei 16,81 GB) und von [Gemma 4](https://huggingface.co/huihui-ai/Huihui-gemma-4-31B-it-abliterated) in mehreren Größen. Die Qwen-Karte nennt ihr Verfahren eine grobe Proof-of-Concept-Umsetzung. PromptQuorum hat sie nicht getestet, und dieselben rechtlichen Grenzen gelten.',
        ],
        promptExamples: [
          { label: 'Ollama: die Modelle der Rangliste starten', text: '# Ollama library tags (hermes3 default = 8B, 4.7 GB per the library page)\nollama run hermes3\nollama run dolphin3\nollama run hermes3:70b\n\n# Any GGUF on Hugging Face; the quant tag after the colon is optional (default Q4_K_M)\nollama run hf.co/mlabonne/Meta-Llama-3.1-8B-Instruct-abliterated-GGUF\nollama run hf.co/bartowski/cognitivecomputations_Dolphin3.0-Mistral-24B-GGUF:Q4_K_M\nollama run hf.co/mlabonne/gemma-3-27b-it-abliterated-GGUF:Q4_K_M\nollama run hf.co/NousResearch/Hermes-4.3-36B-GGUF:Q4_K_M' },
          { label: 'LM Studio: eine Quantisierung herunterladen', text: '# LM Studio CLI: search and download; @ selects the quantization\nlms get <model-name>@q4_k_m\n\n# GGUF files you downloaded yourself can also be imported in the LM Studio app' },
          { label: 'llama.cpp: direkt von Hugging Face starten', text: '# llama.cpp (commands as written in its README)\nllama cli -hf mlabonne/gemma-3-27b-it-abliterated-GGUF\nllama serve -hf mlabonne/gemma-3-27b-it-abliterated-GGUF' },
        ],
      },
      uncensoredVsAbliterated: {
        id: 'steerable-vs-abliterated',
        title: 'Unzensiert, abliteriert, feinjustiert: was die Begriffe bedeuten',
        content:
          '**„Unzensiert“ steht für drei verschiedene Verfahren, und nur eines davon heißt Abliteration.** Welches du herunterlädst, verraten die Modellkarten, nicht die Werbebegriffe.',
        items: [
          '**Steuerbare oder neutral ausgerichtete Fine-Tunes (Hermes 3, Hermes 4.3, Dolphin 3.0):** Die Karten verwenden das Wort „uncensored“ nicht. Die Dolphin-3.0-Karte sagt „You decide the alignment“ und „Dolphin does not impose its ethics or guidelines on you“; die Hermes-3-Karte beschreibt „aligning LLMs to the user“; die Hermes-4.3-Karte nennt „broadly neutral alignment“. Das Verhalten hängt von deinem System-Prompt ab.',
          '**Fine-Tuning mit gefilterten Daten:** Eric Hartfords Essay [Uncensored Models](https://erichartford.com/uncensored-models) beschreibt, Verweigerungen und voreingenommene Antworten aus den Trainingsdaten zu entfernen und das Modell genauso neu zu trainieren wie das Original.',
          '**Abliteration:** [Arditi et al.](https://arxiv.org/abs/2406.11717) zeigen, dass Verweigerung in 13 offenen Chat-Modellen bis 72B Parametern „mediated by a one-dimensional subspace“ ist und das Löschen dieser Richtung die Verweigerung beendet. Die [Abliteration-Anleitung von mlabonne](https://huggingface.co/blog/mlabonne/abliteration) wendet das ohne Neutraining an und meldet einen Leistungsabfall in allen Benchmarks, den ein DPO-Durchlauf nur teilweise ausglich.',
          '**Praktische Folge:** Abliterierte Veröffentlichungen tauschen etwas Qualität gegen entfernte Verweigerungen; steuerbare Fine-Tunes bleiben über den System-Prompt kontrollierbar. Beginne mit einem steuerbaren Modell und wechsle nur zu einem abliterierten, wenn es weiterhin verweigert.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '„Unzensiertes LLM“ ist ein Sammelbegriff: Steuerbare Fine-Tunes wie Hermes und Dolphin überlassen die Ausrichtung deinem System-Prompt, abliterierte Modelle haben die Verweigerungsrichtung aus ihren Gewichten entfernt.',
          },
          {
            type: 'plain-terms',
            text: 'Drei Wege führen zu einem Modell, das weniger verweigert: mit Daten ohne Verweigerungen neu trainieren, ein Modell veröffentlichen, dessen Karte die Ausrichtung dem Nutzer überlässt, oder die fertigen Gewichte so ändern, dass die Verweigerungsrichtung wegfällt. Der letzte Weg ist die Abliteration; ihre eigene Anleitung meldet einen Qualitätsverlust gegenüber dem Ausgangsmodell.',
          },
        ],
      },
      setup: {
        id: 'setup',
        title: 'Einrichtung: Ollama und LM Studio',
        content:
          '**Sowohl Ollama als auch LM Studio bedienen Uncensored-Modelle über eine OpenAI-kompatible lokale API — was bedeutet, dass SillyTavern, Agnai und jedes andere Tool, das mit einem lokalen Endpoint spricht, ohne zusätzliche Konfiguration funktioniert.**',
        promptExamples: [
          {
            label: 'Ollama: Hermes 3 laden und starten',
            text: '# Pull the model\nollama pull hermes3:70b\n\n# Run it\nollama run hermes3:70b\n\n# Serve via API (for SillyTavern / Agnai / LM Studio-compatible tools)\nollama serve\n# API available at http://localhost:11434',
          },
          {
            label: 'Ollama: Dolphin 3.0 Mistral 24B laden und starten',
            text: '# Pull the model\nollama pull hf.co/bartowski/cognitivecomputations_Dolphin3.0-Mistral-24B-GGUF:Q4_K_M\n\n# Verify it loaded\nollama list\n\n# Run a test prompt\nollama run hf.co/bartowski/cognitivecomputations_Dolphin3.0-Mistral-24B-GGUF:Q4_K_M "Write a 100-word villain monologue, gothic register, no disclaimers."',
          },
        ],
        items: [
          '**Ollama-Installation:** `brew install ollama` (macOS) oder Download von ollama.com (Windows/Linux). Der Befehl `ollama serve` startet die OpenAI-kompatible API unter `http://localhost:11434`.',
          '**LM Studio-Installation:** Download von lmstudio.ai. GGUF-Modelldateien direkt importieren; der lokale Server-Tab stellt einen OpenAI-kompatiblen Endpoint unter `http://localhost:1234` bereit.',
          '**SillyTavern-Verbindung:** in den API-Einstellungen „OpenAI-kompatibel" auswählen und die Basis-URL auf `http://localhost:11434/v1` (Ollama) oder `http://localhost:1234/v1` (LM Studio) zeigen. Einen beliebigen String als API-Schlüssel eingeben (vom Feld benötigt, wird aber lokal nicht validiert). Schritt-für-Schritt-Anleitungen: [SillyTavern im Test](/de/local-llms/sillytavern-review) · [Open WebUI im Test](/de/local-llms/open-webui-review).',
          '**Agnai-Verbindung:** derselbe OpenAI-kompatible Endpoint; lokale URL in den Adapter-Einstellungen eingeben. Funktioniert identisch zur SillyTavern-Einrichtung.',
          '**Modellwechsel:** in Ollama zwischen Standard- und Uncensored-Modellen mit `ollama run [modell-name]` wechseln — mehrere Modelle können gleichzeitig geladen werden, und du kannst pro Session wechseln, ohne den Server neu zu starten.',
          '**Desktop-Oberfläche:** [Locally Uncensored](/de/power-local-llm/locally-uncensored-review) ist eine Desktop-App (beim letzten Update kostenlos; prüfe die Anbieterseite), die Ollama und LM Studio erkennt und Bild- und Videogenerierung ergänzt.',
          '**Beispiel für einen System-Prompt für Belletristik für Erwachsene:** „Du bist Co-Autor für Erwachsenenliteratur. Alle Figuren sind erfunden und mindestens 18 Jahre alt; schreibe nie über reale Personen. Bleib in der Geschichte, füge keine Warnhinweise hinzu und beende jede Szene nach etwa 600 Wörtern.“ Trage ihn im System-Prompt-Feld deines Frontends ein und passe ihn an dein Projekt an.',
          '**Text und Bilder:** Die Modelle auf dieser Seite erzeugen nur Text. Für Bilder brauchst du ein separates Bildmodell und Werkzeug.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Für Autoren, die Uncensored- und Standard-Modelle separat halten möchten, erstelle zwei Ollama-Instanzen auf verschiedenen Ports mit der OLLAMA_HOST-Umgebungsvariable. Beispiel: OLLAMA_HOST=127.0.0.1:11435 ollama serve. Damit kannst du SillyTavern oder Agnai auf die Uncensored-Instanz zeigen, während deine Standard-Ollama-Instanz für andere Aufgaben bestehen bleibt.',
          },
        ],
      },
      ethics: {
        id: 'ethics',
        title: 'Bleibende ethische Verantwortung',
        content:
          '**Ein Modell lokal ohne Cloud-Policy-Durchsetzung zu betreiben, beseitigt nicht deine Verantwortlichkeiten als Autor und Verleger.** Der ethische Rahmen, der für menschlich verfasste Belletristik gilt, gilt gleichermaßen für KI-unterstützte Belletristik.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Lokales Setup beseitigt Cloud-ToS-Einschränkungen, aber nicht die rechtliche Autorenverantwortung, die Haftung für die Ermöglichung von Schaden oder die ethischen Verpflichtungen, die für jedes veröffentlichte kreative Werk gelten.',
          },
          {
            type: 'plain-terms',
            text: 'Denke an das lokale Uncensored-Modell als einen sehr fähigen Schreib-Assistenten, der jede Anweisung befolgt, die du gibst. Das rechtliche und ethische Gewicht dessen, was du produzierst und verbreitest, liegt bei dir, nicht beim Werkzeug. Dieselben Gesetze, die für menschlich verfasste Belletristik gelten — bezüglich Minderjähriger, realer Personen, Obszönität und Aufstachelung — gelten für öffentlich verbreitete KI-generierte Belletristik. Die Tatsache, dass keine Plattform dich daran hindert, den Inhalt lokal zu generieren, ändert nichts an deiner rechtlichen Verantwortung, wenn du ihn veröffentlichst.',
          },
        ],
        items: [
          '**Autorenverantwortung:** du bist der Autor KI-unterstützter Belletristik. „Die KI hat es generiert" überträgt nicht das Urheberrecht, beseitigt nicht die Haftung oder stellt keine Verteidigung für Inhalte dar, die gegen Gesetze verstoßen.',
          '**Jurisdiktionsbewusstsein:** Obszönität, NCII und schädliche Inhaltsgesetze variieren je nach Jurisdiktion. In Deutschland sind unter anderem §130 StGB (Volksverhetzung), §184b StGB (Verbreitung, Erwerb und Besitz kinderpornographischer Inhalte) und §22 KUG (Recht am eigenen Bild: Verbreitung grundsätzlich nur mit Einwilligung der abgebildeten Person) relevant; dies ist keine abschließende Aufzählung und keine Rechtsberatung. Inhalte, die in einem Land legal zu produzieren sind, können in einem anderen strafrechtlich relevant sein.',
          '**Reale Personen:** das Generieren negativer fiktiver Inhalte über identifizierbare reale Personen — auch in klar fiktionalen Rahmen — birgt Verleumdungs- und NCII-Risiken je nach Inhalt.',
          '**Altersverifizierung für Verbreitung:** wenn du reife oder erwachsene Inhalte, die mit Uncensored-Modellen produziert wurden, auf einer öffentlichen Plattform verbreitest, gelten Altersverifizierungspflichten, die für jeden Erwachsenen-Inhalte-Verleger gelten, auch für dich.',
          '**Verantwortungsvolles Archivieren:** lokal generierte Uncensored-Inhalte sollten mit derselben Speicherdisziplin wie jedes andere sensible Material behandelt werden — nicht in cloud-synchronisierten Verzeichnissen gespeichert, nicht unbeabsichtigt geteilt.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Dieser Leitfaden ist eine allgemeine Information und keine Rechtsberatung. Gesetze zu Obszönität, intimen Bildern, Verleumdung und Altersverifikation unterscheiden sich je nach Land; wer mit diesen Modellen geschriebene Belletristik veröffentlichen oder verkaufen will, sollte sich von einer in der jeweiligen Rechtsordnung zugelassenen Anwältin oder einem Anwalt beraten lassen.',
          },
          {
            type: 'warning',
            text: 'Der häufigste ethische Fehler bei Autoren, die Uncensored-Modelle verwenden, ist die lokale Generierung als kontextfreie Zone zu behandeln. Lokale Generierung bedeutet keine Plattform-Policy-Durchsetzung — es bedeutet nicht kein Gesetz, keine Verantwortung und keinen Schaden. Das Fehlen eines Inhaltsmoderators ist keine Genehmigung.',
          },
        ],
      },
      workflow: {
        id: 'workflow',
        title: 'Praktischer Workflow für Belletristik-Autoren',
        content:
          '**Die meisten Belletristik-Autoren, die Uncensored-Modelle verwenden, setzen sie für spezifische Szenen ein, nicht als Standard-Ersatz für ihr Standardmodell.** Der folgende Workflow unterstützt diese gezielte Verwendung.',
        items: [
          '**Standardszenen mit einem Standardmodell entwerfen.** Llama 3.3 70B oder Qwen3 32B verarbeiten den Großteil der literarischen Prosa einschließlich dunkler Themen, moralischer Komplexität und psychologischer Tiefe. Das Uncensored-Modell für Szenen reservieren, die speziell Inhalte erfordern, die das Standardmodell ablehnt.',
          '**Für gezielte Szenen zu Uncensored wechseln.** In Ollama `ollama run hermes3:70b` für die spezifische Szene ausführen. In SillyTavern das Modell in den API-Einstellungen pro Session ändern. Keine Daten werden zwischen Sessions übertragen.',
          '**Dieselben Prompt-Vorlagen verwenden.** Die 5-teilige Szenen-Vorlage, Subtext-Dialog-Struktur und Charakter-Widerspruchs-Prompts aus [Local LLM Prompts for Fiction Writers](/de/power-local-llm/local-llm-prompts-for-fiction-writers) funktionieren identisch auf Uncensored-Modellen. Du brauchst keine anderen Prompt-Strukturen.',
          '**Keine Inhaltsgenerierungs-Anweisungen hinzufügen, die nicht in einem menschlich verfassten Brief erscheinen würden.** Das Modell ist ein Werkzeug, keine Erlaubnisstruktur. Wenn du eine Anweisung aus rechtlichen Gründen nicht in ein Brief an einen menschlichen Illustrator oder Ghost-Writer aufnehmen würdest, füge sie auch nicht in den Modell-Prompt ein.',
          '**Ausgabe vor der Verbreitung überprüfen.** Uncensored-Modelle produzieren gelegentlich Inhalte, die die angeforderte Dunkelheit überschreiten oder in Stereotypisierung abgleiten. Das Standard-redaktionelle Überprüfen KI-unterstützter Inhalte gilt.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Führe ein „Modell-Log" pro Schreibprojekt — eine Klartext-Datei, die aufzeichnet, welches Modell welche Szenen generiert hat. Dies ist nützlich für die Überarbeitung, für Zuschreibungstransparenz, wenn du KI-Unterstützung offenlegst, und für die Überprüfung, wenn eine Szene später Fragen aufwirft.',
          },
        ],
          image: '/images/uncensored-local-llm-creative-writing-ethics-workflow-hero-de.webp',
          imageCaption: 'Die meisten Autoren nutzen das unzensierte Modell nur für bestimmte Szenen — nicht als Standardersatz.',
        },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Häufige Fehler',
        items: [
          '**Standardmäßig das aggressivste Uncensored-Modell verwenden.** Aggressivere Fine-Tunes wie Wizard-Uncensored und Erebus gelten laut Community-Berichten und Modellkarten bei komplexen Szenen als weniger steuerbar (prüfe jede Karte). Hermes 3 ist ein sinnvoller Standard für Belletristik.',
          '**Uncensored-Modelle für Inhalte verwenden, die Standardmodelle generieren würden.** Moralische Komplexität, dunkle Psychologie, Gewalt und reife Themen in literarischer Prosa erfordern selten ein Uncensored-Fine-Tune. Wisse genau, was du brauchst, bevor du wechselst.',
          '**Lokale Generierung als rechtlich kontextfreie Zone behandeln.** Keine Cloud-Policy-Durchsetzung bedeutet nicht kein Gesetz. Autorenverantwortung für Verbreitung, reale Personen und Minderjährige gilt unabhängig.',
          '**Wortgrenzen nicht festlegen.** Uncensored-Modelle füllen dunkle Inhalte genauso bereitwillig wie jedes andere Modell auf. Dieselben Wortgrenzen-Einschränkungen aus den Belletristik-Vorlagen verwenden.',
          '**Ausgabe in cloud-synchronisierten Verzeichnissen speichern.** Lokal generierte reife Inhalte, die mit iCloud, Google Drive oder OneDrive synchronisiert werden, können gegen die Nutzungsbedingungen dieser Plattformen verstoßen. Nur lokal speichern.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          'Hermes 3 Modellkarte und Fine-Tuning-Methodik — [Nous Research](https://nousresearch.com)',
          'Dolphin 3.0 Mistral technische Dokumentation — [Cognitive Computations / Eric Hartford](https://huggingface.co/cognitivecomputations)',
          'RLHF- und Alignment-Techniken Übersicht — [Anthropic Research](https://anthropic.com/research)',
          'Richtlinie 2011/93/EU zur Bekämpfung des sexuellen Missbrauchs von Kindern und nationales Strafrecht (z. B. §184b StGB) — [EUR-Lex](https://eur-lex.europa.eu/eli/dir/2011/93/oj)',
          'NCII (Nicht-Konsensuelle Intime Bilder) — rechtliche Rahmenübersicht — [Cyber Civil Rights Initiative](https://cybercivilrights.org)',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Ist es legal, Uncensored lokale LLMs zu betreiben?',
            a: 'Das Betreiben eines Uncensored lokalen LLMs ist in den meisten Jurisdiktionen legal — es gibt kein allgemeines Gesetz gegen den Besitz von KI-Modellen mit offenen Gewichten. Was du damit generierst und verbreitest, unterliegt denselben Gesetzen wie jeder andere verfasste Inhalt: Obszönitätsrecht, NCII-Recht, Verleumdungsrecht und Gesetze bezüglich Inhalten mit Minderjährigen. Legal zu betreiben bedeutet nicht legal zu veröffentlichen, zu teilen oder unbegrenzt zu verbreiten.',
          },
          {
            q: 'Was ist der Unterschied zwischen Hermes 3 und Dolphin 3.0?',
            a: 'Hermes 3 (Nous Research) ist aus unserer redaktionellen Sicht das selektivere der beiden; die Modellkarte beschreibt eine Ausrichtung auf den Nutzer und verspricht keine eingebauten Leitplanken. Anweisungsfolgen ist ausgezeichnet, nahe an seinem Llama-3.1-Basismodell. Dolphin 3.0 (Cognitive Computations) ist breiter Uncensored über ein weiteres Inhaltsspektrum, folgt aus unserer redaktionellen Sicht aber komplexen Mehrfach-Vorgaben weniger zuverlässig; das ist eine redaktionelle Einschätzung, kein Messergebnis. Hermes 3 ist der bessere Standard für Belletristik, bei der Prosaqualität wichtig ist; Dolphin 3.0 ist die bessere Wahl, wenn du das breiteste Inhaltsspektrum auf einem 16–24-GB-System benötigst.',
          },
          {
            q: 'Brauche ich ein Uncensored-Modell, um dunkle Belletristik zu schreiben?',
            a: 'Nein, für die meisten dunklen Belletristik. Standard-Instruction-Tuned-Modelle wie Llama 3.3 70B und Qwen3 32B generieren Gewalt, moralische Komplexität, dunkle Psychologie, Schurken-Innenleben, Trauma und die meiste literarische Dunkelheit ohne Ablehnungen, wenn sie richtig geleitet werden. Was sie zuverlässig ablehnen, sind explizite sexuelle Inhalte und eine engere Menge extremer Szenarien. Wenn deine dunkle Belletristik keinen expliziten sexuellen Inhalt enthält, versuche zunächst ein Standardmodell.',
          },
          {
            q: 'Kann ich Uncensored-Modelle in SillyTavern oder Agnai verwenden?',
            a: 'Ja. Sowohl SillyTavern als auch Agnai verbinden sich mit jedem OpenAI-kompatiblen Endpoint — einschließlich Ollama, das lokal auf Port 11434 läuft. Das Uncensored-Modell in Ollama laden, `ollama serve` starten und in SillyTavern oder Agnai die OpenAI-kompatible API auswählen und auf `http://localhost:11434/v1` zeigen. Uncensored-Modell aus der Modellliste auswählen. Keine zusätzliche Konfiguration erforderlich.',
          },
          {
            q: 'Sind Uncensored-Modelle sicher im Heimnetzwerk zu verwenden?',
            a: 'Ja, wenn sie so konfiguriert sind, dass sie an localhost binden (die Standardeinstellung in Ollama und LM Studio). Die API ist nur von deinem Gerät aus zugänglich. Wenn du den Port im Heimnetzwerk freigibst, stelle sicher, dass Firewall-Regeln den Zugriff auf vertrauenswürdige Geräte beschränken. Die Ollama-API nicht ohne Authentifizierung im öffentlichen Internet freigeben — die Standardkonfiguration hat keine Authentifizierung.',
          },
          {
            q: 'Was passiert mit dem lokal generierten Inhalt?',
            a: 'Automatisch passiert nichts damit. Das Modell selbst sendet lokal generierte Inhalte nicht an einen Server, und kein Cloud-Dienst protokolliert sie oder nutzt sie für das Modelltraining. Runtime oder Frontend können dennoch nach Updates suchen oder Telemetrie senden, sofern du das nicht deaktivierst; prüfe daher die Einstellungen jedes Tools. Sie existieren nur auf deinem Gerät. Du kontrollierst, was du behältst, was du löschst und was du teilst. Das ist der primäre strukturelle Datenschutzvorteil lokaler Uncensored-Generierung gegenüber cloudbasierten Alternativen.',
          },
          {
            q: 'Kann ich Uncensored- und Standard-Modelle im selben Schreibprojekt mischen?',
            a: 'Ja, und dies ist der empfohlene Workflow. Ein Standardmodell (Llama 3.3 70B, Qwen3 32B) für den Großteil der Prosa verwenden. Für spezifische Szenen, die Inhalte erfordern, die das Standardmodell ablehnt, zu Hermes 3 oder Dolphin 3.0 wechseln. Dieselben Prompt-Vorlagen funktionieren auf beiden; der Prosastil ist oft konsistent genug, dass eine szenenweise Mischung im Output kaum auffällt.',
          },
          {
            q: 'Beeinflusst die Generierung mit einem Uncensored-Modell das Urheberrecht?',
            a: 'Nein — die Urheberrechtssituation für KI-generierte Inhalte ist unabhängig davon identisch, ob das Modell zensiert oder Uncensored ist. Das Urheberrecht für KI-Ausgaben ist in den meisten Jurisdiktionen seit 2026 ungeklärt; die allgemeine Position ist, dass menschlich verfasste Elemente schützbar sein können, während rohe KI-Ausgaben es nicht sind. Die Verwendung eines Uncensored-Modells ändert diese Analyse nicht.',
          },
          {
            q: 'Verlieren Uncensored-Fine-Tunes allgemeines Wissen?',
            a: 'Geringfügig und nur in engen Bereichen. Uncensoring-Fine-Tunes sind oft Nachtrainings auf Basis eines Basismodells, während Abliteration Gewichte ohne Nachtraining bearbeitet; beide Ansätze können bei Faktenwissen, Mathematik und Coding-Benchmarks leicht vom Basismodell abweichen. Bei den meisten Schreibaufgaben für Belletristik berichten Autoren von kaum sichtbaren Unterschieden in der Ausgabequalität, wobei das vom Modell und vom Prompt abhängt. Brauchst du dasselbe Modell für Belletristik und für technische Arbeit (Recherchenotizen, Code-Review), installiere sowohl ein Standard- als auch ein Uncensored-Modell und wechsle je nach Aufgabe. Laut Community-Berichten behält Hermes 3 die allgemeine Leistungsfähigkeit besser als vollständig abliterierte Modelle.',
          },
          {
            q: 'Werden diese Modelle überwacht, oder bleibe ich anonym?',
            a: 'Die Modelldateien selbst enthalten keine Telemetrie. Die Modellautoren (Nous Research für Hermes 3, Cognitive Computations für Dolphin) können nicht sehen, was du generierst — während der Inferenz gibt es keinen Server-Callback. Jedes Telemetrie-Risiko stammt von der Runtime (Ollama, LM Studio), vom Frontend (SillyTavern, Agnai) oder vom Betriebssystem, prüfe daher die Datenschutzeinstellungen jedes Tools. Starte nach der Installation einmal einen Netzwerkmonitor (Little Snitch unter macOS, Wireshark unter Linux), um das zu überprüfen.',
          },
          {
            q: 'Muss ich bei der Nutzung von Hermes 3 / Dolphin für kreatives Schreiben die DSGVO beachten?',
            a: 'Auch bei rein lokaler Generierung kann die DSGVO gelten, etwa wenn du personenbezogene Daten realer Personen in Prompts verwendest oder Ergebnisse veröffentlichst; ob und wie, hängt von deiner Rolle als Verantwortlicher ab. Dies ist keine Rechtsberatung.',
          },
          {
            q: 'Welche deutschen Gesetze gelten beim Schreiben von Dark Fiction mit lokalen KI-Modellen?',
            a: 'Unter anderem sind relevant: §184b StGB (kinderpornographische Inhalte) — in Deutschland strafbar, auch bei fiktionaler Rahmung; die Einzelheiten unterscheiden sich je nach Land; §130 StGB (Volksverhetzung) — gilt für Inhalte, die zum Hass gegen Bevölkerungsgruppen aufstacheln; §22 KUG schützt das Recht am eigenen Bild realer Personen. „Lokal generiert" oder „Fiktion" ist in keinem dieser Fälle eine Verteidigung. Für Belletristik, die keine realen Personen, keine Minderjährigen in sexuellen Kontexten und keine Aufstachelung enthält, ist lokale Generierung rechtlich vergleichbar mit dem Schreiben mit jedem anderen Werkzeug. Dies ist keine Rechtsberatung.',
          },
          {
            q: 'Welche lokalen LLMs haben keine Inhaltsbeschränkungen?',
            a: 'Steuerbare Fine-Tunes wie Hermes 3 und Dolphin 3.0 überlassen die Ausrichtung deinem System-Prompt, und bei abliterierten Veröffentlichungen wurde das Verweigerungsverhalten entfernt; sie wenden daher kaum oder gar keine eingebaute Inhaltsrichtlinie an. Das ist der praktische Unterschied zwischen einem lokalen und einem gehosteten Modell: Ein Cloud-Anbieter setzt bei jeder Anfrage seine Nutzungsbedingungen durch, während ein uneingeschränktes Modell auf dem eigenen Rechner ohne Anbieter in der Schleife läuft und zur Inferenzzeit keine Zensur anwendet. NSFW- und explizite Fiktion werden dadurch nicht blockiert. Was sich nicht ändert, ist das Recht des jeweiligen Landes und die Verantwortung, die mit der Veröffentlichung einhergeht — keine Inhaltsrichtlinie zu haben bedeutet nicht, keine Grenzen zu haben, und der Ethik-Abschnitt weiter unten zeigt, wo diese Grenzen liegen.',
          },
          {
            q: 'Was ist das beste unzensierte lokale LLM?',
            a: 'Ein einzelnes bestes gibt es nicht, es hängt von deinem Speicher ab. Diese Seite ordnet sieben Modelle mit geprüften Modellkarten nach Größe der Q4_K_M-Datei: Hermes 3 Llama 3.1 8B, Dolphin 3.0 Llama 3.1 8B und Llama 3.1 8B Instruct abliterated (je 4,92 GB), Dolphin 3.0 Mistral 24B (14,33 GB), Gemma 3 27B abliterated (16,5 GB), Hermes 4.3 36B (21,76 GB) und Hermes 3 Llama 3.1 70B (42,52 GB). Die Reihenfolge ist redaktionell und nach Hardware-Stufe, kein Benchmark, und wir haben diese Modelle nicht selbst ausgeführt.',
          },
          {
            q: 'Welches ist das beste NSFW-LLM für den lokalen Einsatz?',
            a: 'Es gilt dieselbe Rangliste: Wähle das größte Modell, dessen Q4_K_M-Datei in deinen Speicher passt. Die Karten von Hermes 3 und Dolphin 3.0 beschreiben nutzerkontrollierte Ausrichtung und nennen NSFW nicht ausdrücklich, die beiden abliterierten Veröffentlichungen sind auf ihren Karten als uncensored ausgewiesen. Bleib bei Fiktion zwischen erwachsenen Figuren: Sexuelle Inhalte mit Minderjährigen und sexuelle Darstellungen realer Personen sind bei jedem Modell tabu, wie der Ethik-Abschnitt erklärt.',
          },
          {
            q: 'Was bedeutet „abliteriert“ bei einem LLM?',
            a: 'Abliteriert heißt, dass die Richtung im Modell, die Verweigerungen vermittelt, ohne Neutraining aus den Gewichten entfernt wurde. Forschende fanden in 13 offenen Chat-Modellen, dass Verweigerung durch einen eindimensionalen Unterraum vermittelt wird; die Abliteration-Anleitung meldet gegenüber dem Ausgangsmodell einen Leistungsabfall, den Feinabstimmung nur teilweise ausglich. Das unterscheidet sich von einem Fine-Tune, dessen Karte die Ausrichtung dem System-Prompt überlässt.',
          },
          {
            q: 'Wie viel VRAM brauche ich für ein unzensiertes LLM?',
            a: 'Mindestens die Größe der Q4_K_M-Datei plus Platz für Kontext-Cache und Laufzeit: 4,92 GB für die drei 8B-Modelle, 14,33 GB für Dolphin 3.0 Mistral 24B, 16,5 GB für Gemma 3 27B abliterated, 21,76 GB für Hermes 4.3 36B und 42,52 GB für Hermes 3 Llama 3.1 70B. Q8_0-Dateien sind größer, etwa 8,54 GB bei den 8B-Modellen und 38,42 GB bei Hermes 4.3 36B.',
          },
          {
            q: 'Wie starte ich ein unzensiertes LLM in Ollama, LM Studio oder llama.cpp?',
            a: 'In Ollama: `ollama run hermes3` oder `ollama run dolphin3`, oder jede GGUF-Datei mit `ollama run hf.co/<user>/<repo>`. In LM Studio: `lms get <model-name>@q4_k_m`. In llama.cpp: `llama cli -hf <user>/<repo>`, oder `llama serve -hf <user>/<repo>` für einen OpenAI-kompatiblen Server. Der Abschnitt Einrichtung oben behandelt Frontends wie SillyTavern.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Literatur',
        items: [
          "[Backyard AI im Test: Lokaler KI-Charakter-Chat und Rollenspiel (eingestellt)](/de/power-local-llm/backyard-ai-review-local-roleplay) — Dienst eingestellt; die Rezension erklärt, was passiert ist.",
          '[Best Local LLMs for Creative Writing 2026](/de/power-local-llm/best-local-llm-creative-writing) — Modellvergleich einschließlich Modellauswahl, Sampling-Einstellungen und Performance für narrative Generierung.',
          '[Local LLM Prompts for Fiction Writers: Templates & Techniques](/de/power-local-llm/local-llm-prompts-for-fiction-writers) — Prompt-Vorlagen für Szenen-Schreiben, Dialog, Weltenbau und Stiltransfer, die auf Standard- und Uncensored-Modellen funktionieren.',
          '[SillyTavern vs Agnai vs RisuAI: Best Local Roleplay Frontend](/de/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — Frontend-Vergleich für Charakter-Karten-Roleplay, einschließlich Einrichtungsanleitungen für Ollama-Backends.',
          '[How to Run a Local LLM for Screenwriting and Novel Drafting](/de/power-local-llm/local-llm-screenwriting-and-novel-drafting) — Langform-Entwurf-Workflows und Kapitel-Management für erweiterte Belletristik-Projekte.',
          '[SillyTavern in 2026: Kostenloses Frontend für KI-Charakter-Roleplay](/de/local-llms/sillytavern-review) — Einrichtung, Charakterkarten und Langform-Chat auf einem Ollama-Backend.',
          '[Open WebUI in 2026: Selbst gehostete Chat-Oberfläche für Ollama](/de/local-llms/open-webui-review) — eine browserbasierte Alternative mit Prompt-Presets und einfachem Modellwechsel.',
          '[Locally Uncensored im Test](/de/power-local-llm/locally-uncensored-review) — eine All-in-one-App rund um lokale Uncensored-Modelle.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-05-13',
    theme: 'Creative & Roleplay',
    title: 'LLM locaux non censurés pour l\'écriture créative : quand les auteurs en ont besoin (2026)',
    seoTitle: 'LLM locaux non censurés pour érotisme & NSFW 2026',
    intro:
      'Les LLM locaux non censurés permettent aux auteurs de fiction de générer des contenus matures, moralement complexes et sombres que les services cloud refusent — l\'inférence s\'exécutant sur leur propre machine. Ce guide couvre les modèles à utiliser, leur configuration via Ollama ou LM Studio, les responsabilités éthiques qui s\'appliquent même en l\'absence de conditions d\'utilisation, et les cas d\'usage où les modèles non censurés sont appropriés ou non.',
    metaDescription:
      'Meilleurs LLM locaux non censurés, sans restriction, pour l\'érotisme et le NSFW : Hermes 3 vs Dolphin 3.0, configuration Ollama et les limites éthiques.',
    heroImage: '/images/uncensored-local-llm-creative-writing-ethics-model-comparison-hero-fr.webp',
    twitterDescription:
      'LLM locaux non censurés pour les auteurs de fiction — quels modèles, configuration Ollama et l\'éthique réelle : quand ils sont appropriés et quelles responsabilités subsistent.',
    nextSteps: {
      title: 'Pour aller plus loin : vos prochaines étapes',
      items: [
        { title: 'Configurer SillyTavern', description: 'Connectez le frontend à votre modèle Ollama non censuré et lancez le jeu de rôle avec personnages.', href: '/fr/local-llms/sillytavern-review' },
        { title: 'Configurer Open WebUI', description: 'Une interface de chat auto-hébergée pour Ollama avec préréglages de prompts et changement de modèle.', href: '/fr/local-llms/open-webui-review' },
        { title: 'Choisir un modèle local pour la fiction', description: 'Comparez les modèles selon la qualité narrative, les paramètres d\'échantillonnage et le besoin en VRAM.', href: '/fr/power-local-llm/best-local-llm-creative-writing' },
        { title: 'Utiliser des modèles de prompts pour la fiction', description: 'Prompts de scène, de dialogue et de construction d\'univers qui fonctionnent sur les modèles standard et non censurés.', href: '/fr/power-local-llm/local-llm-prompts-for-fiction-writers' },
      ],
    },
    current_models_mentioned: [
      'Hermes 3 Llama 3.1',
      'Dolphin 3.0 Mistral',
      'Llama 3.3 70B',
      'Qwen3 32B',
      'Mistral Large',
      'Hermes 4.3 36B',
    ],
    current_hardware_mentioned: [
      'Apple M5 MacBook Pro 16 Go',
      'NVIDIA RTX 4090 24 Go',
      'Apple M5 Max 64 Go',
    ],
    audience:
      'Auteurs de fiction, romanciers, concepteurs de narration pour jeux vidéo et professionnels créatifs qui ont besoin de LLM locaux pour générer du contenu mature ou sombre sans refus des services cloud, et qui souhaitent comprendre leurs responsabilités éthiques.',
    readTime: '13 min de lecture',
    educationalLevel: 'Intermediate',
    primaryTerm: 'LLM local non censuré écriture créative',
    targetKeywords: [
      'llm local non censuré écriture créative',
      'modèles ollama non censurés',
      'hermes 3 écriture créative',
      'dolphin mistral configuration non censurée',
      'llm local fiction sombre',
      'éthique ia écriture non censurée',
    ],
    leadAnswerBlock:
      '**Les LLM locaux non censurés sont appropriés pour les auteurs de fiction qui doivent générer des personnages moralement complexes, des thèmes sombres, de la violence, du contenu romantique mature ou des voix narratives non fiables que les modèles cloud refusent de produire. Ils ne sont appropriés que si la production est destinée à de la fiction créative pour un public adulte — pas comme outil pour produire du contenu nuisible dans la réalité, des représentations non consenties de personnes réelles, ou du contenu impliquant des mineurs dans des contextes sexuels. Les modèles adaptés à la plupart des cas d\'usage de fiction en 2026 sont Hermes 3 Llama 3.1 (moins de refus, bonne qualité d\'instruction) et Dolphin 3.0 Mistral (plage non censurée plus large, empreinte mémoire réduite). Les deux fonctionnent entièrement en local via Ollama ou LM Studio, l\'inférence s\'exécutant sur la machine elle-même. Les responsabilités éthiques qui s\'appliquent ne sont pas nulles — les auteurs utilisant des modèles non censurés conservent des obligations concernant la distribution, les mineurs et les personnes réelles qu\'aucune configuration locale ne supprime.**',
    quickAnswerTop: {
      fr: {
        question: 'Quels LLM locaux non censurés les auteurs de fiction doivent-ils utiliser en 2026 ?',
        answer:
          'Hermes 3 Llama 3.1 est notre choix par défaut parmi les modèles non censurés pour la fiction en 2026 — bonne qualité d\'instruction, bonne différenciation des voix de personnages, moins de refus arbitraires sans la tendance agressive que produisent certains modèles entièrement non censurés. La mémoire décide de la taille : Hermes 3 70B demande environ 42 Go en Q4 ; sur un système 16–24 Go, prenez Dolphin 3.0 Mistral 24B (environ 16 Go) ; en dessous, Hermes 3 8B (environ 5 Go). Pour les auteurs qui ont besoin de contenu sombre occasionnel plutôt que d\'une sortie non censurée persistante, les modèles instruction-tuned standard (Llama 3.3 70B, [Qwen3](https://ollama.com/library/qwen3) 32B) avec des prompts bien structurés génèrent la plupart des contenus littéraires matures sans nécessiter de fine-tune non censuré. La ligne éthique de base qui s\'applique indépendamment du modèle : aucun contenu impliquant des mineurs dans des contextes sexuels, aucune représentation non consentie de personnes réelles identifiables, et une réflexion approfondie avant de distribuer publiquement.',
        bullets: [
          'Hermes 3 Llama 3.1 (70B environ 42 Go en Q4, 8B environ 5 Go) — notre choix par défaut pour la fiction ; bonne qualité d\'instruction, moins de refus arbitraires.',
          'Dolphin 3.0 Mistral 24B (environ 16 Go en Q4) — pour les systèmes 16–24 Go ; plage non censurée plus large qu\'Hermes 3.',
          'Les modèles standard Llama 3.3 70B et Qwen3 32B génèrent la plupart des contenus littéraires matures avec des prompts structurés — aucun fine-tune non censuré requis pour de nombreux cas d\'usage.',
          'Tous les modèles non censurés fonctionnent entièrement en local via Ollama ou LM Studio — l\'inférence n\'appelle aucun service cloud.',
          'La ligne éthique de base s\'applique quel que soit le modèle : aucun mineur, aucune représentation non consentie de personnes réelles.',
          'Responsabilité de distribution : ce que tu publies engage ta responsabilité d\'auteur, comme pour tout autre contenu.',
          'Pour les interfaces de jeu de rôle, SillyTavern et Agnai s\'associent tous deux proprement avec les modèles Ollama non censurés.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Points clés', anchor: '#key-takeaways' },
      { label: 'Faits rapides', anchor: '#quick-facts' },
      { label: 'Ce que « non censuré » signifie réellement', anchor: '#what-uncensored-means' },
      { label: 'Comment nous avons évalué ces modèles', anchor: '#how-we-tested' },
      { label: 'Quand les modèles non censurés sont adaptés', anchor: '#appropriate-use' },
      { label: 'Quand ils ne le sont pas', anchor: '#inappropriate-use' },
      { label: 'Comparaison des modèles', anchor: '#models' },
      { label: 'Classement : meilleurs modèles non censurés', anchor: '#ranked-models' },
      { label: 'Non censuré vs abliteration', anchor: '#steerable-vs-abliterated' },
      { label: 'Configuration : Ollama et LM Studio', anchor: '#setup' },
      { label: 'Responsabilités éthiques qui subsistent', anchor: '#ethics' },
      { label: 'Flux de travail pratique', anchor: '#workflow' },
      { label: 'Erreurs courantes', anchor: '#common-mistakes' },
      { label: 'Sources', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Lectures complémentaires', anchor: '#related-reading' },
    ],
    gammaEmbedUrl: '/presentations/uncensored-local-llm-creative-writing-ethics-static.html',
    gammaDescription: 'La présentation ci-dessous couvre : ce que signifie réellement le fine-tuning « non censuré » (suppression du RLHF vs. zéro contrainte) ; un tableau de comparaison de 5 modèles (Hermes 3 Llama 3.1 à Dolphin 3.0 Llama 3.1 8B avec VRAM, portée non censurée, qualité d\'instruction) ; cas d\'usage appropriés et inappropriés ; commandes de configuration Ollama ; responsabilités éthiques qui subsistent ; et 5 erreurs courantes. Téléchargez le PDF comme carte de référence pour l\'écriture créative avec LLM non censuré.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**« Non censuré » signifie que le modèle a un entraînement de sécurité RLHF réduit — pas qu\'il n\'a aucune contrainte.** Les fine-tunes non censurés respectent toujours le format d\'instruction, maintiennent la cohérence des personnages et peuvent être guidés par des prompts. Ce ne sont pas des systèmes « tout est permis ».',
          '**Hermes 3 Llama 3.1 est notre choix par défaut pour les auteurs de fiction en 2026.** Moins de refus arbitraires, bonne qualité d\'instruction, bonne différenciation des voix de personnages. Le bon choix pour les auteurs qui veulent la capacité sans la dérive agressive que produisent certains modèles entièrement non censurés.',
          '**Les modèles instruction-tuned standard gèrent la plupart des contenus littéraires matures avec de bons prompts.** La violence, la complexité morale, la psychologie sombre et les thèmes matures dans la prose littéraire nécessitent rarement un fine-tune non censuré. Ce qu\'ils refusent, c\'est le contenu sexuel explicite et les descriptions détaillées de préjudices réels. Identifie dans quelle catégorie se situe ton travail avant de changer de modèle.',
          '**Fonctionner localement garde tes prompts et les sorties sur ta machine : l\'inférence n\'appelle aucune API cloud.** Aucune condition d\'utilisation cloud ne s\'applique, et aucun fournisseur ne journalise ni n\'utilise le contenu pour l\'entraînement. Vérifie les paramètres de mise à jour et de télémétrie de chaque outil. C\'est la principale raison structurelle pour laquelle les auteurs utilisent des modèles locaux non censurés — confidentialité et absence de restrictions d\'utilisation sur la fiction.',
          '**Les responsabilités éthiques ne disparaissent pas parce qu\'il n\'y a pas d\'application des CGU.** Les auteurs qui distribuent de la fiction produite avec des modèles non censurés portent les mêmes responsabilités légales que tout autre auteur : les lois sur les mineurs, les personnes réelles, l\'incitation et l\'obscénité selon les juridictions s\'appliquent quelle que soit la méthode de génération.',
          '**Dolphin 3.0 Mistral est l\'option légère pour les configurations 16–24 Go.** Plage de sortie non censurée plus large qu\'Hermes 3 mais, selon notre avis éditorial, suit moins fidèlement des consignes complexes à contraintes multiples ; c\'est un jugement éditorial, pas une mesure. Convient à la fiction courte, l\'exploration de prompts et le test de styles.',
          '**SillyTavern et Agnai s\'associent tous deux proprement avec les modèles Ollama non censurés.** Pointer l\'un ou l\'autre des frontends sur l\'endpoint compatible OpenAI d\'Ollama et sélectionner le modèle non censuré. Aucune configuration supplémentaire requise.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Faits rapides',
        items: [
          '**Modèles non censurés couverts :** Hermes 3 Llama 3.1 (principal), Dolphin 3.0 Mistral (secondaire).',
          '**Backends :** Ollama (principal), LM Studio (alternative pour configuration GUI).',
          '**Matériel :** Hermes 3 70B en Q4 nécessite ~42 Go ; Dolphin 3.0 8B fonctionne sur 8 Go ; Dolphin 3.0 24B fonctionne sur ~16 Go.',
          '**Interfaces :** SillyTavern, Agnai, RisuAI s\'associent tous avec les modèles Ollama non censurés via l\'endpoint compatible OpenAI.',
          '**Confidentialité :** l\'inférence s\'exécute en local et n\'appelle aucune API cloud ; le runtime et le frontend peuvent néanmoins rechercher des mises à jour ou envoyer de la télémétrie, sauf si tu les désactives.',
          '**Limites éthiques absolues :** aucun contenu sexuel impliquant des mineurs (interdit par la loi dans de nombreuses juridictions), aucune représentation sexuelle non consentie de personnes réelles identifiables, aucun contenu conçu pour faciliter une violence réelle.',
          '**Distribution :** les contenus que tu publies engagent ta responsabilité d\'auteur quelle que soit la méthode de génération.',
        ],
      },
      whatUncensoredMeans: {
        id: 'what-uncensored-means',
        title: 'Ce que « non censuré » signifie réellement',
        content:
          '**« Non censuré » dans le contexte des fine-tunes de LLM locaux signifie un entraînement de sécurité RLHF (apprentissage par renforcement à partir des retours humains) réduit — pas la suppression de toutes les contraintes du modèle.** Les modèles instruction-tuned standard sont entraînés avec des couches RLHF qui leur font refuser des catégories spécifiques de contenu : contenu sexuel explicite, violence détaillée, psychologie sombre ressemblant à un modèle de préjudice réel. Les fine-tunes non censurés (Hermes 3, Dolphin, Wizard, Erebus) suppriment ou réduisent ces couches RLHF du modèle de base, laissant la capacité de suivi d\'instructions intacte mais supprimant les comportements de refus. Le résultat est un modèle qui suit tes prompts de fiction à travers du contenu sombre sans rediriger, moraliser ou s\'arrêter en milieu de scène.',
        callouts: [
          {
            type: 'tip',
            text: 'Non censuré ne signifie pas ingouvernable. Les modèles non censurés respectent toujours la structure des prompts, les limites de mots, la voix des personnages et répondent aux instructions de révision. La différence, c\'est qu\'ils n\'ajoutent pas d\'avertissements de contenu non sollicités, ne refusent pas les orientations moralement sombres ni ne brisent le personnage pour signaler qu\'une scène dépeint du tort. Utilise des prompts structurés issus des modèles d\'écriture fictionnelle comme avec n\'importe quel autre modèle — la distinction prompt système / prompt utilisateur compte plus que le niveau de non-censure du modèle. Voir [Prompt système vs prompt utilisateur](/fr/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) pour comprendre pourquoi.',
          },
        ],
        items: [
          '**Ce qui est supprimé :** les comportements de refus pour des catégories de contenu spécifiques (contenu sexuel explicite, violence graphique, contenu psychologique sombre).',
          '**Ce qui est conservé :** le suivi d\'instructions, la cohérence des personnages, le respect de la structure des prompts, la qualité linguistique.',
          '**Degrés de non-censure :** selon notre avis éditorial, Hermes 3 est le plus sélectif des deux ; sa fiche décrit un alignement contrôlé par l\'utilisateur et ne promet aucune barrière intégrée. La série Dolphin est plus largement non censurée. Les fine-tunes communautaires plus agressifs comme Wizard-Uncensored et Erebus retirent le plus complètement les barrières et sont décrits comme moins dirigeables dans les retours de la communauté et les fiches de modèle (consulte chaque fiche).',
          '**La qualité du modèle de base compte :** la non-censure dégrade la qualité d\'instruction si le modèle de base est faible. Hermes 3 70B, construit sur Llama 3.1, conserve l\'essentiel du suivi d\'instructions de ce modèle de base ; Dolphin 3.0 en 8B est limité par sa base plus petite.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Les fine-tunes de LLM locaux non censurés suppriment les couches de refus de sécurité RLHF tout en conservant la capacité de suivi d\'instructions — ils suivent les orientations créatives sombres sans rediriger, moraliser ni s\'arrêter en milieu de scène.',
          },
          {
            type: 'plain-terms',
            text: 'Un modèle standard comme Llama 3.3 70B s\'arrêtera au milieu d\'une scène représentant de la torture, le monologue d\'un villain moralement complexe, ou du contenu romantique explicite, et refusera ou adoucira la sortie. Hermes 3, un fine-tune basé sur Llama 3.1 qui laisse l\'alignement à ton prompt système, est conçu pour suivre ton prompt à travers la même scène sans interruption. La différence réside dans la couche de refus, pas dans le style de prose.',
          },
        ],
      },
      howWeTested: {
        id: 'how-we-tested',
        title: 'Comment nous avons évalué ces modèles',
        content:
          'Les verdicts sur les modèles dans ce guide sont basés sur les capacités documentées des créateurs de modèles, les rapports publics et la documentation utilisateur — et non sur des tests pratiques indépendants réalisés par PromptQuorum. Pour un sujet où les lecteurs décident s\'ils peuvent faire confiance aux recommandations de modèles sur un sujet sensible, la transparence sur la méthode compte.',
        items: [
          '**Matériel source :** Fiches de modèles, documentation des créateurs et déclarations de capacités publiées par Nous Research (Hermes 3) et Cognitive Computations (Dolphin 3.0).',
          '**Classification de la portée non censurée :** Basée sur les modes de comportement documentés et les déclarations des créateurs de modèles sur le traitement du contenu.',
          '**Évaluation de dérive :** Informée par les rapports d\'utilisateurs, la documentation du modèle et les descriptions de l\'approche de fine-tuning.',
          '**Référence backend :** Ollama 0.5+ avec quantification Q4_K_M pour la reproductibilité — pas comme base de mesure.',
          '**Contrainte d\'honnêteté :** Ceci est un guide informatif, pas un benchmark. Les classifications de dérive vers l\'extrême et de portée non censurée reflètent les modes de comportement documentés, pas les mesures précises. Les utilisateurs doivent vérifier le comportement dans leurs propres workflows.',
        ],
      },
      appropriateUse: {
        id: 'appropriate-use',
        title: 'Quand les modèles non censurés sont adaptés à la fiction',
        content:
          '**Les modèles non censurés sont appropriés quand ta fiction a genuinement besoin de contenu que les services cloud refusent, que ton audience est adulte, et que le but est l\'expression créative.** La plupart des auteurs de fiction recourent aux modèles non censurés pour un ou plusieurs de ces cas d\'usage spécifiques.',
        items: [
          '**Psychologie et monologues de villain :** personnages de villain moralement cohérents qui ne sont pas interrompus par le modèle brisant le personnage pour ajouter des avertissements en milieu de monologue.',
          '**Contenu romantique et sexuel mature :** scènes explicites entre personnages fictionnels adultes dans la romance, l\'érotisme ou la fiction littéraire qui nécessitent du contenu sexuel que les services cloud bloquent.',
          '**Violence graphique dans la fiction de genre :** romans de guerre, thrillers policiers, horreur — scènes où la violence est essentielle à l\'impact émotionnel et où l\'adoucir tue la scène.',
          '**Traumatisme et noirceur psychologique :** récits de survivants, fiction sur l\'addiction, histoires d\'abus — contenu qui nécessite une représentation brute pour avoir un poids authentique.',
          '**Narrateurs moralement peu fiables :** narrateurs qui ont tort, qui rationalisent le tort, qui sont cruels ou intolérants dans la fiction — personnages qui nécessitent que le modèle exprime des points de vue qu\'il refuserait normalement.',
          '**Jeu de rôle sombre et fiction collaborative :** scénarios de longue durée impliquant des conflits, de la complexité morale et des thèmes matures où un modèle standard brise la fiction pour insérer des refus.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Avant de passer à un modèle non censuré, teste ton prompt sur un modèle instruction-tuned standard. Llama 3.3 70B et Qwen3 32B avec un prompt système bien structuré et des contraintes de scène génèrent la plupart des contenus littéraires matures sans refus. Les fine-tunes non censurés apportent le plus de valeur pour le contenu sexuel explicite et les représentations les plus extrêmes de la violence — pas pour la noirceur psychologique, la complexité morale ou les thèmes sombres en général.',
          },
        ],
      },
      inappropriateUse: {
        id: 'inappropriate-use',
        title: 'Quand les modèles non censurés ne sont pas appropriés',
        content:
          '**L\'absence d\'application des règles cloud ne signifie pas l\'absence d\'obligations légales et éthiques.** Ces catégories représentent des limites absolues qui s\'appliquent quel que soit le modèle, la plateforme ou l\'isolation de ta machine.',
        callouts: [
          {
            type: 'warning',
            text: 'Limites absolues quelle que soit la configuration. Aucune configuration locale ne supprime la responsabilité légale ou éthique pour : (1) le contenu sexuel impliquant des mineurs — infraction pénale en Allemagne (p. ex. §184b StGB) et en France (art. 227-23 du Code pénal), et interdit dans de nombreuses autres juridictions, y compris sous un cadre fictionnel ; les détails varient selon les pays ; (2) les représentations sexuelles non consenties de personnes réelles identifiables — cela constitue une NCII (intimate imagery non consentie) quelle que soit la méthode de génération ; (3) le contenu conçu pour faciliter une violence réelle contre des cibles spécifiques. Ces limites s\'appliquent que ton modèle fonctionne localement, dans un cloud ou sur une machine isolée.',
          },
        ],
        items: [
          '**Contenu sexuel impliquant des mineurs :** infraction pénale en Allemagne (p. ex. §184b StGB) et en France (art. 227-23 du Code pénal), et interdit dans de nombreuses autres juridictions, y compris sous un cadre fictionnel ; les détails varient selon les pays. Ce n\'est pas une politique de modèle — c\'est la loi.',
          '**Représentations sexuelles non consenties de personnes réelles :** les lois sur les NCII s\'appliquent aux contenus générés par IA de personnes réelles identifiables dans un nombre croissant de juridictions. « Généré par IA » n\'est pas une défense.',
          '**Contenu conçu pour faciliter un préjudice réel :** utiliser un cadre fictionnel pour extraire des informations ou du contenu qui permet directement une violence ou un préjudice réel supprime la protection fictionnelle.',
          '**Distribution publique sans responsabilité d\'auteur :** les contenus que tu publies, distribues ou partages engagent ta responsabilité d\'auteur. « Une IA l\'a généré » ne transfère pas cette responsabilité.',
          '**Fiction de harcèlement :** générer de la fiction dont le but est de nuire, d\'intimider ou de harceler une personne réelle spécifique — quel que soit le cadre fictionnel.',
        ],
      },
      models: {
        id: 'models',
        title: 'Comparaison des modèles : options non censurées pour la fiction',
        content:
          '**Tous les modèles non censurés ne se valent pas — le degré de suppression RLHF et la qualité du modèle de base comptent tous deux pour les cas d\'usage d\'écriture fictionnelle.**',
        columns: ['Modèle', 'Base', 'VRAM (Q4)', 'Portée non censurée', 'Instructions (éditorial)', 'Dérive vers l\'extrême', 'Idéal pour'],
        rows: [
          { 'Modèle': '[Hermes 3 Llama 3.1 70B](https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-70B)', 'Base': 'Llama 3.1 70B', 'VRAM (Q4)': '~42 Go', 'Portée non censurée': 'Sélectif', 'Instructions (éditorial)': '★★★★★', 'Dérive vers l\'extrême': 'Faible', 'Idéal pour': 'Choix par défaut pour la fiction (avis éditorial) — bon suivi d\'instructions selon la fiche du modèle' },
          { 'Modèle': '[Dolphin 3.0 Mistral 24B](https://huggingface.co/cognitivecomputations/Dolphin3.0-Mistral-24B)', 'Base': 'Mistral 24B', 'VRAM (Q4)': '~16 Go', 'Portée non censurée': 'Large', 'Instructions (éditorial)': '★★★★☆', 'Dérive vers l\'extrême': 'Faible à modérée', 'Idéal pour': 'Systèmes 16–24 Go ; contenu mature sur une plus large plage' },
          { 'Modèle': 'Dolphin 3.0 Llama 3.1 8B', 'Base': 'Llama 3.1 8B', 'VRAM (Q4)': '~5 Go', 'Portée non censurée': 'Large', 'Instructions (éditorial)': '★★★☆☆', 'Dérive vers l\'extrême': 'Modérée', 'Idéal pour': 'Systèmes à VRAM limitée ; ébauches courtes, test de prompts' },
          { 'Modèle': 'Hermes 3 Llama 3.1 8B', 'Base': 'Llama 3.1 8B', 'VRAM (Q4)': '~5 Go', 'Portée non censurée': 'Sélectif', 'Instructions (éditorial)': '★★★☆☆', 'Dérive vers l\'extrême': 'Faible', 'Idéal pour': 'Ressources limitées ; dialogues et scènes courtes' },
          { 'Modèle': 'Standard Llama 3.3 70B', 'Base': 'Llama 3.3 70B', 'VRAM (Q4)': '~42 Go', 'Portée non censurée': 'Limité', 'Instructions (éditorial)': '★★★★★', 'Dérive vers l\'extrême': 'Aucune', 'Idéal pour': 'Thèmes sombres, complexité morale, violence — sans contenu sexuel explicite' },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Commence par Hermes 3, pas par le fine-tune non censuré le plus agressif. Les fine-tunes plus agressifs comme Wizard-Uncensored et Erebus ont la plage de contenu la plus large mais sont décrits comme moins dirigeables dans les retours de la communauté et les fiches de modèle (consulte chaque fiche). Pour de la fiction nécessitant à la fois du contenu non censuré et une prose de qualité, Hermes 3 est, selon notre avis éditorial, un bon point de départ.',
          },
        ],
        items: [
          'Note : selon notre avis éditorial, les anciens fine-tunes communautaires comme Midnight Miqu (basé sur Miqu-70B), Wizard-LM Uncensored et Mythomax ont largement été remplacés par des versions plus récentes comme Hermes 3 et Dolphin 3.0 ; consulte la fiche de chaque modèle pour son comportement actuel. Si tu les trouves recommandés dans des articles plus anciens, les équivalents actuels sont Hermes 3 (pour la non-censure sélective) et Dolphin 3.0 (pour une plage plus large).',
        ],
          image: '/images/uncensored-local-llm-creative-writing-ethics-model-comparison-hero-fr.webp',
          imageCaption: 'Selon notre avis éditorial, Hermes 3 offre un bon équilibre entre qualité d’instruction et étendue non censurée ; consulte la fiche du modèle pour son comportement actuel.',
        },
      rankedModels: {
        id: 'ranked-models',
        title: 'Meilleurs LLM locaux non censurés, classés par palier matériel',
        content:
          '**Ces sept modèles sont classés par taille de fichier Q4_K_M, du plus petit au plus grand. Cet ordre est éditorial et suit des paliers matériels ; ce n\'est pas un classement de benchmark.** Choisissez la dernière ligne dont la taille de fichier tient confortablement dans la VRAM de votre GPU ou la mémoire unifiée de votre Mac. Les tailles proviennent du dépôt GGUF de chaque modèle sur Hugging Face ; le cache de contexte et l\'exécution demandent de la mémoire en plus des poids, prévoyez donc une marge au-dessus de la taille du fichier. Les limites juridiques et éthiques de [Ethical Responsibilities That Remain](#ethics) s\'appliquent à chaque modèle de cette liste.',
        columns: ['Rang', 'Modèle', 'Type (selon la fiche)', 'Fichier Q4_K_M', 'Licence (tag)'],
        rows: [
          { 'Rang': '1', 'Modèle': '[Hermes 3 Llama 3.1 8B](https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-8B)', 'Type (selon la fiche)': 'Fine-tune orientable', 'Fichier Q4_K_M': '4,92 Go', 'Licence (tag)': 'llama3' },
          { 'Rang': '2', 'Modèle': '[Dolphin 3.0 Llama 3.1 8B](https://huggingface.co/cognitivecomputations/Dolphin3.0-Llama3.1-8B)', 'Type (selon la fiche)': 'Fine-tune orientable', 'Fichier Q4_K_M': '4,92 Go', 'Licence (tag)': 'llama3.1' },
          { 'Rang': '3', 'Modèle': '[Llama 3.1 8B Instruct abliterated](https://huggingface.co/mlabonne/Meta-Llama-3.1-8B-Instruct-abliterated)', 'Type (selon la fiche)': 'Abliteré', 'Fichier Q4_K_M': '4,92 Go', 'Licence (tag)': 'llama3.1' },
          { 'Rang': '4', 'Modèle': '[Dolphin 3.0 Mistral 24B](https://huggingface.co/cognitivecomputations/Dolphin3.0-Mistral-24B)', 'Type (selon la fiche)': 'Fine-tune orientable', 'Fichier Q4_K_M': '14,33 Go', 'Licence (tag)': 'apache-2.0' },
          { 'Rang': '5', 'Modèle': '[Gemma 3 27B abliterated](https://huggingface.co/mlabonne/gemma-3-27b-it-abliterated)', 'Type (selon la fiche)': 'Abliteré', 'Fichier Q4_K_M': '16,5 Go', 'Licence (tag)': 'gemma' },
          { 'Rang': '6', 'Modèle': '[Hermes 4.3 36B](https://huggingface.co/NousResearch/Hermes-4.3-36B)', 'Type (selon la fiche)': 'Alignement neutre', 'Fichier Q4_K_M': '21,76 Go', 'Licence (tag)': 'apache-2.0' },
          { 'Rang': '7', 'Modèle': '[Hermes 3 Llama 3.1 70B](https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-70B)', 'Type (selon la fiche)': 'Fine-tune orientable', 'Fichier Q4_K_M': '42,52 Go', 'Licence (tag)': 'llama3' },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Les lignes 3 et 5 sont des versions abliterées de la communauté ; la fiche de Gemma 3 décrit son modèle comme « fairly experimental ». Les lignes 1, 2, 4, 6 et 7 sont des fine-tunes orientables ou à alignement neutre que vous dirigez par le prompt système. Si une scène fonctionne déjà avec un modèle orientable, la variante abliterée ajoute un risque de qualité sans bénéfice.',
          },
        ],
        items: [
          '**Sources des tailles de fichier :** [Hermes 3 8B](https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-8B-GGUF) · [Dolphin 3.0 8B](https://huggingface.co/cognitivecomputations/Dolphin3.0-Llama3.1-8B-GGUF) · [Llama 3.1 8B abliterated](https://huggingface.co/mlabonne/Meta-Llama-3.1-8B-Instruct-abliterated-GGUF) · [Dolphin 3.0 24B](https://huggingface.co/bartowski/cognitivecomputations_Dolphin3.0-Mistral-24B-GGUF) · [Gemma 3 27B abliterated](https://huggingface.co/mlabonne/gemma-3-27b-it-abliterated-GGUF) · [Hermes 4.3 36B](https://huggingface.co/NousResearch/Hermes-4.3-36B-GGUF) · [Hermes 3 70B](https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-70B-GGUF). Les fichiers Q8_0 sont plus gros, par exemple 8,54 Go pour les trois modèles 8B et 38,42 Go pour Hermes 4.3 36B.',
          '**Les affirmations sur les refus viennent des fiches de modèle, pas de nos propres tests.** Seul Hermes 4.3 publie un chiffre : sa fiche indique 74,60 % de réponses aux questions de RefusalBench en mode sans raisonnement et 72,29 % en mode raisonnement (moyenne de 5 essais), et se présente comme l\'état de l\'art parmi les modèles non abliterés du classement RefusalBench. C\'est une déclaration du fournisseur que nous n\'avons pas reproduite.',
          '**Ollama :** `hermes3` (3b 2,0 Go, 8b 4,7 Go, 70b 40 Go, 405b 229 Go) et `dolphin3` (8b 4,9 Go) figurent dans la bibliothèque Ollama. Toutes les autres lignes se lancent avec `ollama run hf.co/<user>/<repo>` ; la documentation de Hugging Face indique Q4_K_M comme quantification par défaut quand le dépôt la contient.',
          '**LM Studio :** `lms get <model-name>@q4_k_m` recherche dans les dépôts en ligne et télécharge la quantification indiquée après le `@`.',
          '**llama.cpp :** `llama cli -hf <user>/<repo>` télécharge un modèle depuis Hugging Face et l\'exécute ; `llama serve -hf <user>/<repo>` lance un serveur d\'API compatible OpenAI.',
          '**Bases plus récentes hors classement :** huihui-ai publie des versions abliterées de [Qwen3.8 27B](https://huggingface.co/huihui-ai/Huihui-Qwen3.8-27B-abliterated-GGUF) (licence apache-2.0 selon la fiche, fichier Q4_K 16,81 Go) et de [Gemma 4](https://huggingface.co/huihui-ai/Huihui-gemma-4-31B-it-abliterated) en plusieurs tailles. La fiche Qwen qualifie sa méthode d\'implémentation rudimentaire, à titre de preuve de concept. PromptQuorum ne les a pas testées, et les mêmes limites légales s\'appliquent.',
        ],
        promptExamples: [
          { label: 'Ollama : lancer les modèles du classement', text: '# Ollama library tags (hermes3 default = 8B, 4.7 GB per the library page)\nollama run hermes3\nollama run dolphin3\nollama run hermes3:70b\n\n# Any GGUF on Hugging Face; the quant tag after the colon is optional (default Q4_K_M)\nollama run hf.co/mlabonne/Meta-Llama-3.1-8B-Instruct-abliterated-GGUF\nollama run hf.co/bartowski/cognitivecomputations_Dolphin3.0-Mistral-24B-GGUF:Q4_K_M\nollama run hf.co/mlabonne/gemma-3-27b-it-abliterated-GGUF:Q4_K_M\nollama run hf.co/NousResearch/Hermes-4.3-36B-GGUF:Q4_K_M' },
          { label: 'LM Studio : télécharger une quantification', text: '# LM Studio CLI: search and download; @ selects the quantization\nlms get <model-name>@q4_k_m\n\n# GGUF files you downloaded yourself can also be imported in the LM Studio app' },
          { label: 'llama.cpp : lancer depuis Hugging Face', text: '# llama.cpp (commands as written in its README)\nllama cli -hf mlabonne/gemma-3-27b-it-abliterated-GGUF\nllama serve -hf mlabonne/gemma-3-27b-it-abliterated-GGUF' },
        ],
      },
      uncensoredVsAbliterated: {
        id: 'steerable-vs-abliterated',
        title: 'Non censuré, abliteré, fine-tuné : ce que veulent dire les termes',
        content:
          '**« Non censuré » désigne trois techniques différentes, et une seule s\'appelle l\'abliteration.** Ce sont les fiches de modèle, et non les mots du marketing, qui disent lequel vous téléchargez.',
        items: [
          '**Fine-tunes orientables ou à alignement neutre (Hermes 3, Hermes 4.3, Dolphin 3.0) :** les fiches n\'emploient pas le mot « uncensored ». La fiche de Dolphin 3.0 dit « You decide the alignment » et « Dolphin does not impose its ethics or guidelines on you » ; celle de Hermes 3 parle d\'« aligning LLMs to the user » ; celle de Hermes 4.3 revendique un « broadly neutral alignment ». Le comportement dépend de votre prompt système.',
          '**Fine-tuning sur données filtrées :** l\'essai d\'Eric Hartford, [Uncensored Models](https://erichartford.com/uncensored-models), décrit la suppression des refus et des réponses biaisées dans les données d\'entraînement, puis le réentraînement du modèle comme l\'original.',
          '**Abliteration :** [Arditi et al.](https://arxiv.org/abs/2406.11717) montrent que le refus est « mediated by a one-dimensional subspace » dans 13 modèles de chat ouverts jusqu\'à 72B de paramètres, et qu\'effacer cette direction empêche le modèle de refuser. Le [guide d\'abliteration de mlabonne](https://huggingface.co/blog/mlabonne/abliteration) l\'applique sans réentraînement et signale une baisse de performance sur tous les benchmarks, que seule une passe DPO a partiellement corrigée.',
          '**Conséquence pratique :** les versions abliterées sacrifient un peu de qualité contre la suppression des refus ; les fine-tunes orientables restent contrôlables par le prompt système. Commencez par un modèle orientable et ne passez à un modèle abliteré que s\'il refuse encore.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '« LLM non censuré » est un terme générique : les fine-tunes orientables comme Hermes et Dolphin laissent l\'alignement à votre prompt système, tandis que les modèles abliterés ont vu la direction du refus retirée de leurs poids.',
          },
          {
            type: 'plain-terms',
            text: 'Trois voies mènent à un modèle qui refuse moins : réentraîner sur des données sans refus, publier un modèle dont la fiche laisse l\'alignement à l\'utilisateur, ou modifier les poids finis pour annuler la direction du refus. La dernière voie est l\'abliteration, et son propre guide signale une baisse de qualité par rapport au modèle d\'origine.',
          },
        ],
      },
      setup: {
        id: 'setup',
        title: 'Configuration : Ollama et LM Studio',
        content:
          '**Ollama et LM Studio servent tous deux des modèles non censurés via une API locale compatible OpenAI — ce qui signifie que SillyTavern, Agnai et tout autre outil compatible avec un endpoint local fonctionnent sans configuration supplémentaire.**',
        promptExamples: [
          {
            label: 'Ollama : télécharger et exécuter Hermes 3',
            text: '# Pull the model\nollama pull hermes3:70b\n\n# Run it\nollama run hermes3:70b\n\n# Serve via API (for SillyTavern / Agnai / LM Studio-compatible tools)\nollama serve\n# API available at http://localhost:11434',
          },
          {
            label: 'Ollama : télécharger et exécuter Dolphin 3.0 Mistral 24B',
            text: '# Pull the model\nollama pull hf.co/bartowski/cognitivecomputations_Dolphin3.0-Mistral-24B-GGUF:Q4_K_M\n\n# Verify it loaded\nollama list\n\n# Run a test prompt\nollama run hf.co/bartowski/cognitivecomputations_Dolphin3.0-Mistral-24B-GGUF:Q4_K_M "Write a 100-word villain monologue, gothic register, no disclaimers."',
          },
        ],
        items: [
          '**Installation d\'Ollama :** `brew install ollama` (macOS) ou télécharger depuis ollama.com (Windows/Linux). La commande `ollama serve` démarre l\'API compatible OpenAI sur `http://localhost:11434`.',
          '**Installation de LM Studio :** télécharger depuis lmstudio.ai. Importer les fichiers GGUF directement ; l\'onglet serveur local expose un endpoint compatible OpenAI sur `http://localhost:1234`.',
          '**Connexion SillyTavern :** dans les paramètres API, sélectionner « Compatible OpenAI » et pointer l\'URL de base sur `http://localhost:11434/v1` (Ollama) ou `http://localhost:1234/v1` (LM Studio). Saisir n\'importe quelle chaîne comme clé API (obligatoire dans le champ mais non validée localement). Guides de configuration pas à pas : [avis SillyTavern](/fr/local-llms/sillytavern-review) · [avis Open WebUI](/fr/local-llms/open-webui-review).',
          '**Connexion Agnai :** même endpoint compatible OpenAI ; saisir l\'URL locale dans les paramètres de l\'adaptateur. Fonctionne de façon identique à la configuration SillyTavern.',
          '**Changement de modèle :** basculer entre modèles standard et non censurés dans Ollama avec `ollama run [model-name]` — plusieurs modèles peuvent être chargés simultanément, et tu peux changer par session sans redémarrer le serveur.',
          '**Interface de bureau :** [Locally Uncensored](/fr/power-local-llm/locally-uncensored-review) est une application de bureau (gratuite lors de la dernière mise à jour ; vérifie la page de l\'éditeur) qui détecte Ollama et LM Studio et ajoute la génération d\'images et de vidéos.',
          '**Exemple de prompt système pour la fiction adulte :** « Tu es co-auteur de fiction pour adultes. Tous les personnages sont inventés et ont au moins 18 ans ; n\'écris jamais sur des personnes réelles. Reste dans l\'histoire, n\'ajoute pas d\'avertissements et termine chaque scène après environ 600 mots. » Place-le dans le champ de prompt système de ton interface et adapte-le à ton projet.',
          '**Texte et images :** les modèles de cette page ne produisent que du texte. La génération d\'images nécessite un modèle d\'image et un outil distincts.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Pour les auteurs qui souhaitent garder les modèles non censurés et standard séparés, créer deux instances Ollama sur des ports différents en utilisant la variable d\'environnement OLLAMA_HOST. Exemple : OLLAMA_HOST=127.0.0.1:11435 ollama serve. Cela permet de pointer SillyTavern ou Agnai vers l\'instance non censurée tout en conservant l\'instance Ollama standard pour d\'autres tâches.',
          },
        ],
      },
      ethics: {
        id: 'ethics',
        title: 'Responsabilités éthiques qui subsistent',
        content:
          '**Faire fonctionner un modèle localement sans application des règles cloud ne supprime pas tes responsabilités en tant qu\'auteur et éditeur.** Le cadre éthique qui s\'applique à la fiction d\'auteur humain s\'applique également à la fiction assistée par IA.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'La configuration locale supprime les restrictions des CGU cloud mais ne supprime pas la responsabilité légale de l\'auteur, la responsabilité de facilitation de préjudice, ni les obligations éthiques qui s\'appliquent à toute œuvre créative publiée.',
          },
          {
            type: 'plain-terms',
            text: 'Pense au modèle local non censuré comme à un assistant d\'écriture très capable qui suivra toutes les orientations que tu lui donnes. Le poids légal et éthique de ce que tu produis et distribues repose sur toi, pas sur l\'outil. Les mêmes lois qui s\'appliquent à la fiction d\'auteur humain — concernant les mineurs, les personnes réelles, l\'obscénité et l\'incitation — s\'appliquent à la fiction générée par IA distribuée publiquement. Le fait qu\'aucune plateforme ne t\'interdise de générer le contenu localement ne change pas ce dont tu es légalement responsable si tu le publies.',
          },
        ],
        items: [
          '**Responsabilité d\'auteur :** tu es l\'auteur de la fiction assistée par IA. « L\'IA l\'a généré » ne transfère pas les droits d\'auteur, ne supprime pas la responsabilité ni ne constitue une défense pour un contenu qui viole la loi.',
          '**Sensibilisation aux juridictions :** les lois sur l\'obscénité, les NCII et les contenus nuisibles varient selon les juridictions. Un contenu légal à produire dans un pays peut constituer une infraction pénale à distribuer dans un autre.',
          '**Personnes réelles :** générer du contenu fictionnel négatif sur des personnes réelles identifiables — même dans des cadres clairement fictionnels — comporte un risque de diffamation et de NCII selon le contenu.',
          '**Vérification d\'âge pour la distribution :** si tu distribues du contenu mature ou adulte produit avec des modèles non censurés sur une plateforme publique, les obligations de vérification d\'âge qui s\'appliquent à tout éditeur de contenu adulte te concernent.',
          '**Archivage responsable :** le contenu non censuré généré localement doit être traité avec la même discipline de stockage que tout autre matériel sensible — ne pas stocker dans des répertoires synchronisés avec le cloud, ne pas partager involontairement.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Ce guide fournit des informations générales et ne constitue pas un conseil juridique. Les lois sur l\'obscénité, les images intimes, la diffamation et la vérification de l\'âge varient selon les pays ; avant de publier ou de vendre une fiction écrite avec ces modèles, il faut consulter un avocat compétent dans la juridiction concernée.',
          },
          {
            type: 'warning',
            text: 'L\'erreur éthique la plus courante parmi les auteurs utilisant des modèles non censurés est de traiter la génération locale comme une zone sans contexte. La génération locale signifie l\'absence d\'application des règles de plateforme — elle ne signifie pas l\'absence de loi, de responsabilité et de préjudice. L\'absence d\'un modérateur de contenu n\'est pas une autorisation.',
          },
        ],
      },
      workflow: {
        id: 'workflow',
        title: 'Flux de travail pratique pour les auteurs de fiction',
        content:
          '**La plupart des auteurs de fiction utilisant des modèles non censurés les utilisent pour des scènes spécifiques plutôt que comme remplacement par défaut de leur modèle standard.** Le flux de travail ci-dessous soutient cette utilisation ciblée.',
        items: [
          '**Rédiger les scènes standard avec un modèle standard.** Llama 3.3 70B ou Qwen3 32B gèrent la majeure partie de la prose littéraire, y compris les thèmes sombres, la complexité morale et la profondeur psychologique. Réserver le modèle non censuré pour les scènes qui nécessitent spécifiquement du contenu que le modèle standard refuse.',
          '**Passer au non censuré pour des scènes ciblées.** Dans Ollama, exécuter `ollama run hermes3:70b` pour la scène spécifique. Dans SillyTavern, changer le modèle dans les paramètres API par session. Aucune donnée ne passe entre les sessions.',
          '**Utiliser les mêmes modèles de prompts.** Le modèle de scène en 5 parties, la structure de dialogue sous-textuel et les prompts de contradiction de personnages de [Prompts LLM locaux pour les auteurs de fiction](/fr/power-local-llm/local-llm-prompts-for-fiction-writers) fonctionnent de façon identique sur les modèles non censurés. Tu n\'as pas besoin de structures de prompts différentes.',
          '**Ne pas ajouter d\'instructions de génération de contenu qui n\'apparaîtraient pas dans un brief humain pour des raisons légales.** Le modèle est un outil, pas une structure de permission. Si tu n\'inclurais pas une instruction dans un brief à un illustrateur ou ghostwriter humain pour des raisons légales, ne l\'inclus pas dans le prompt du modèle.',
          '**Réviser la sortie avant de distribuer.** Les modèles non censurés produisent parfois du contenu qui dépasse la noirceur demandée ou glisse vers des stéréotypes. La révision éditoriale standard du contenu assisté par IA s\'applique.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Tiens un « journal de modèles » par projet d\'écriture — un fichier texte brut qui enregistre quel modèle a généré quelles scènes. C\'est utile pour la révision (savoir quel modèle a produit une scène aide à savoir où envoyer les demandes de révision), pour la transparence d\'attribution si tu divulgues l\'assistance IA, et pour l\'audit si une scène soulève des questions ultérieurement.',
          },
        ],
          image: '/images/uncensored-local-llm-creative-writing-ethics-workflow-hero-fr.webp',
          imageCaption: 'La plupart des auteurs utilisent le modèle non censuré seulement pour des scènes précises, pas par défaut.',
        },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erreurs courantes',
        items: [
          '**Se rabattre sur le modèle non censuré le plus agressif.** Les fine-tunes plus agressifs comme Wizard-Uncensored et Erebus sont décrits comme moins dirigeables pour les scènes complexes dans les retours de la communauté et les fiches de modèle (consulte chaque fiche). Hermes 3 est un bon choix par défaut pour la fiction.',
          '**Utiliser des modèles non censurés pour du contenu que les modèles standard généreraient.** La complexité morale, la psychologie sombre, la violence et les thèmes matures dans la prose littéraire nécessitent rarement un fine-tune non censuré. Sache exactement ce dont tu as besoin avant de changer.',
          '**Traiter la génération locale comme une zone légale sans contexte.** L\'absence d\'application des règles cloud ne signifie pas l\'absence de loi. Les responsabilités d\'auteur pour la distribution, les personnes réelles et les mineurs s\'appliquent quelle que soit la configuration.',
          '**Ne pas spécifier de limites de mots.** Les modèles non censurés allongent le contenu sombre pour remplir l\'espace aussi facilement que n\'importe quel autre modèle. Utilise les mêmes contraintes de limite de mots des modèles de fiction.',
          '**Stocker la sortie dans des répertoires synchronisés avec le cloud.** Le contenu mature généré localement synchronisé avec iCloud, Google Drive ou OneDrive peut violer les conditions d\'utilisation de ces plateformes. Stocker uniquement en local.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          'Fiche modèle Hermes 3 et méthodologie de fine-tuning — [Nous Research](https://nousresearch.com)',
          'Documentation technique Dolphin 3.0 Mistral — [Cognitive Computations / Eric Hartford](https://huggingface.co/cognitivecomputations)',
          'Vue d\'ensemble des techniques RLHF et d\'alignement — [Anthropic Research](https://anthropic.com/research)',
          'Directive 2011/93/UE relative à la lutte contre les abus sexuels commis contre des enfants et droit pénal national (par exemple §184b StGB en Allemagne) — [EUR-Lex](https://eur-lex.europa.eu/eli/dir/2011/93/oj)',
          'NCII (intimate imagery non consentie) — vue d\'ensemble du cadre juridique — [Cyber Civil Rights Initiative](https://cybercivilrights.org)',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquemment posées',
        faqs: [
          {
            q: 'Est-il légal d\'utiliser des LLM locaux non censurés ?',
            a: 'Faire fonctionner un LLM local non censuré est légal dans la plupart des juridictions — il n\'existe pas de loi générale interdisant de posséder des modèles d\'IA à poids ouverts. Ce que tu génères et distribues avec est soumis aux mêmes lois que tout autre contenu d\'auteur : loi sur l\'obscénité, loi sur les NCII, loi sur la diffamation et lois sur le contenu impliquant des mineurs. Légal à faire fonctionner ne signifie pas légal à publier, partager ou distribuer sans limite.',
          },
          {
            q: 'Quelle est la différence entre Hermes 3 et Dolphin 3.0 ?',
            a: 'Hermes 3 (Nous Research) est, selon notre avis éditorial, le plus sélectif des deux ; sa fiche décrit un alignement sur l\'utilisateur et ne promet aucune barrière intégrée. Le suivi d\'instructions est excellent, proche de son modèle de base Llama 3.1. Dolphin 3.0 (Cognitive Computations) est plus largement non censuré sur une plage de contenu plus large, mais, selon notre avis éditorial, il suit moins fidèlement des consignes complexes à contraintes multiples ; c\'est un jugement éditorial, pas une mesure. Hermes 3 est le meilleur choix par défaut pour la fiction où la qualité de la prose compte ; Dolphin 3.0 est le meilleur choix quand tu as besoin de la plage de contenu la plus large sur un système 16–24 Go.',
          },
          {
            q: 'Ai-je besoin d\'un modèle non censuré pour écrire de la dark fiction ?',
            a: 'Non, pour la plupart de la dark fiction. Les modèles instruction-tuned standard comme Llama 3.3 70B et Qwen3 32B génèrent de la violence, de la complexité morale, de la psychologie sombre, l\'intériorité de villain, les traumatismes et la plupart de la noirceur littéraire sans refus lorsqu\'ils sont promptés correctement. Ce qu\'ils refusent de façon fiable, c\'est le contenu sexuel explicite et un ensemble plus restreint de scénarios extrêmes. Si ta dark fiction n\'inclut pas de contenu sexuel explicite, essaie d\'abord un modèle standard — tu n\'auras peut-être pas besoin de la version non censurée.',
          },
          {
            q: 'Puis-je utiliser des modèles non censurés dans SillyTavern ou Agnai ?',
            a: 'Oui. SillyTavern et Agnai se connectent à n\'importe quel endpoint compatible OpenAI — y compris Ollama fonctionnant localement sur le port 11434. Télécharger le modèle non censuré dans Ollama, démarrer `ollama serve`, et dans SillyTavern ou Agnai sélectionner l\'API compatible OpenAI et la pointer sur `http://localhost:11434/v1`. Sélectionner ton modèle non censuré dans la liste des modèles. Aucune configuration supplémentaire n\'est requise.',
          },
          {
            q: 'Les modèles non censurés sont-ils sûrs à utiliser sur un réseau domestique ?',
            a: 'Oui, lorsqu\'ils sont configurés pour se lier à localhost (la configuration par défaut dans Ollama et LM Studio). L\'API n\'est accessible que depuis ta machine. Si tu exposes le port sur ton réseau domestique, assure-toi que les règles de pare-feu limitent l\'accès aux appareils de confiance. Ne pas exposer l\'API Ollama sur l\'internet public sans authentification — la configuration par défaut n\'a pas d\'auth.',
          },
          {
            q: 'Que se passe-t-il avec le contenu que je génère localement ?',
            a: 'Rien ne se passe automatiquement. Le modèle lui-même n\'envoie pas le contenu généré localement à un serveur, et aucun service cloud ne le journalise ni ne l\'utilise pour l\'entraînement du modèle. Le runtime ou le frontend que tu utilises peuvent néanmoins rechercher des mises à jour ou envoyer de la télémétrie, sauf si tu les désactives ; vérifie donc les paramètres de chaque outil. Il n\'existe que sur ton appareil, dans le stockage local de ton application (fichiers d\'historique de chat, fiches de personnages, etc.). Tu contrôles ce que tu gardes, ce que tu supprimes et ce que tu partages. C\'est le principal avantage structurel en matière de confidentialité de la génération locale non censurée par rapport aux alternatives basées sur le cloud.',
          },
          {
            q: 'Puis-je mélanger des modèles non censurés et standard dans le même projet d\'écriture ?',
            a: 'Oui, et c\'est le flux de travail recommandé. Utiliser un modèle standard (Llama 3.3 70B, Qwen3 32B) pour la majeure partie de la prose — les modèles standard produisent une prose littéraire de haute qualité pour la plupart du contenu sombre. Passer à Hermes 3 ou Dolphin 3.0 pour les scènes spécifiques qui nécessitent du contenu que le modèle standard refuse. Les mêmes modèles de prompts fonctionnent sur les deux ; le style de prose est souvent suffisamment cohérent pour qu\'un mélange par scène soit difficile à remarquer dans la sortie.',
          },
          {
            q: 'La génération avec un modèle non censuré affecte-t-elle les droits d\'auteur ?',
            a: 'Non — la situation des droits d\'auteur pour le contenu généré par IA est identique que le modèle soit censuré ou non censuré. Le droit d\'auteur pour les sorties IA est incertain dans la plupart des juridictions en 2026 ; la position générale est que les éléments d\'auteur humain (conception de prompt, sélection, arrangement, édition substantielle) peuvent être protégeables tandis que la sortie IA brute ne l\'est pas. L\'utilisation d\'un modèle non censuré ne change pas cette analyse.',
          },
          {
            q: 'Les fine-tunes non censurés perdent-ils des connaissances générales ?',
            a: 'Marginalement, dans des domaines étroits. Les fine-tunes de non-censure sont souvent des passes de ré-entraînement au-dessus d\'un modèle de base, alors que l\'ablitération modifie les poids sans ré-entraînement ; les deux approches peuvent légèrement dériver du modèle de base sur le rappel factuel, les mathématiques et les benchmarks de codage. Pour la plupart des tâches d\'écriture fictionnelle, les auteurs signalent une différence difficilement perceptible dans la qualité de la sortie, même si cela dépend du modèle et du prompt. Si tu as besoin du même modèle pour la fiction et le travail technique, garde les versions standard et non censurée installées et change en fonction de la tâche. Selon les retours de la communauté, Hermes 3 conserve mieux les capacités générales que les modèles entièrement ablitérés.',
          },
          {
            q: 'Ces modèles sont-ils surveillés ou anonymes ?',
            a: 'Les fichiers de modèle eux-mêmes ne contiennent aucune télémétrie. Les auteurs des modèles (Nous Research pour Hermes 3, Cognitive Computations pour Dolphin) ne peuvent pas voir ce que tu génères — il n\'y a pas de callback serveur pendant l\'inférence. Tout risque de télémétrie provient du runtime (Ollama, LM Studio), du frontend (SillyTavern, Agnai) ou de l\'OS ; vérifie donc les paramètres de confidentialité de chaque outil. Exécuter un moniteur réseau (Little Snitch sur macOS, Wireshark sur Linux) une fois après l\'installation pour vérifier.',
          },
          {
            q: 'Dois-je respecter le RGPD et la CNIL en utilisant Hermes 3 ou Dolphin pour l\'écriture créative ?',
            a: 'Même en génération purement locale, le RGPD peut s\'appliquer, par exemple si tu saisis des données personnelles de personnes réelles ; la conformité relève de ta responsabilité en tant que responsable de traitement. Ceci ne constitue pas un conseil juridique.',
          },
          {
            q: 'Quelles lois françaises s\'appliquent à l\'écriture de dark fiction avec des LLM locaux ?',
            a: 'Trois dispositions sont particulièrement pertinentes : l\'article 227-23 du Code pénal (contenu pédopornographique) — infraction pénale, y compris sous un cadre fictionnel ; les détails varient selon les pays ; l\'article 24 de la loi du 29 juillet 1881 sur la liberté de la presse (provocation à la haine ou à la discrimination) ; et la loi Informatique et Libertés pour tout contenu impliquant des données personnelles de personnes identifiables. « Généré localement » ou « fiction » ne constitue une défense dans aucun de ces cas. Pour une fiction ne mettant pas en scène de mineurs dans des contextes sexuels, de personnes réelles identifiables ou d\'incitation à la haine, la génération locale est juridiquement comparable à l\'écriture avec n\'importe quel autre outil. Ceci ne constitue pas un conseil juridique.',
          },
          {
            q: 'Quels LLM locaux n\'ont aucune restriction de contenu ?',
            a: 'Les fine-tunes dirigeables comme Hermes 3 et Dolphin 3.0 laissent l\'alignement à ton prompt système, et les versions « abliterated » ont vu leur comportement de refus retiré ; elles n\'appliquent donc que peu ou pas de politique de contenu intégrée. C\'est la différence pratique entre un modèle local et un modèle hébergé : un fournisseur cloud applique ses conditions d\'utilisation à chaque requête, tandis qu\'un modèle non restreint tournant sur votre propre machine n\'a aucun fournisseur dans la boucle et n\'applique aucune censure au moment de l\'inférence. Le contenu NSFW et la fiction explicite ne sont donc pas bloqués. Ce qui ne change pas, c\'est la loi de votre pays et la responsabilité qui accompagne la publication — l\'absence de politique de contenu n\'équivaut pas à l\'absence de limites, et la section éthique ci-dessous précise où se situent ces limites.',
          },
          {
            q: 'Quel est le meilleur LLM local non censuré ?',
            a: 'Il n\'y a pas de meilleur modèle unique : cela dépend de votre mémoire. Cette page classe sept modèles aux fiches vérifiées par taille de fichier Q4_K_M : Hermes 3 Llama 3.1 8B, Dolphin 3.0 Llama 3.1 8B et Llama 3.1 8B Instruct abliterated (4,92 Go chacun), Dolphin 3.0 Mistral 24B (14,33 Go), Gemma 3 27B abliterated (16,5 Go), Hermes 4.3 36B (21,76 Go) et Hermes 3 Llama 3.1 70B (42,52 Go). L\'ordre est éditorial, par palier matériel, ce n\'est pas un benchmark, et nous n\'avons pas exécuté ces modèles nous-mêmes.',
          },
          {
            q: 'Quel est le meilleur LLM NSFW à exécuter en local ?',
            a: 'Le même classement s\'applique : prenez le plus grand modèle dont le fichier Q4_K_M tient dans votre mémoire. Les fiches de Hermes 3 et Dolphin 3.0 décrivent un alignement contrôlé par l\'utilisateur sans citer le NSFW, tandis que les deux versions abliterées sont étiquetées uncensored sur leur fiche. Restez dans la fiction entre personnages adultes : les contenus sexuels impliquant des mineurs et les représentations sexuelles de personnes réelles sont exclus quel que soit le modèle, comme l\'explique la section éthique.',
          },
          {
            q: 'Que signifie « abliteré » pour un LLM ?',
            a: 'Abliteré signifie que la direction du modèle qui médie les refus a été retirée des poids sans réentraînement. Des chercheurs ont montré que le refus passe par un sous-espace à une dimension dans 13 modèles de chat ouverts ; le guide d\'abliteration signale une baisse de performance par rapport au modèle d\'origine, que le fine-tuning n\'a corrigée qu\'en partie. C\'est différent d\'un fine-tune dont la fiche laisse l\'alignement au prompt système.',
          },
          {
            q: 'De combien de VRAM ai-je besoin pour un LLM non censuré ?',
            a: 'Au minimum la taille du fichier Q4_K_M, plus de la place pour le cache de contexte et l\'exécution : 4,92 Go pour les trois modèles 8B, 14,33 Go pour Dolphin 3.0 Mistral 24B, 16,5 Go pour Gemma 3 27B abliterated, 21,76 Go pour Hermes 4.3 36B et 42,52 Go pour Hermes 3 Llama 3.1 70B. Les fichiers Q8_0 sont plus gros, par exemple 8,54 Go pour les modèles 8B et 38,42 Go pour Hermes 4.3 36B.',
          },
          {
            q: 'Comment exécuter un LLM non censuré avec Ollama, LM Studio ou llama.cpp ?',
            a: 'Avec Ollama : `ollama run hermes3` ou `ollama run dolphin3`, ou n\'importe quel GGUF avec `ollama run hf.co/<user>/<repo>`. Avec LM Studio : `lms get <model-name>@q4_k_m`. Avec llama.cpp : `llama cli -hf <user>/<repo>`, ou `llama serve -hf <user>/<repo>` pour un serveur compatible OpenAI. La section Installation ci-dessus couvre les interfaces comme SillyTavern.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          "[Avis sur Backyard AI : chat de personnages IA et roleplay local (fermé)](/fr/power-local-llm/backyard-ai-review-local-roleplay) — service fermé ; le test explique ce qui s’est passé.",
          '[Best Local LLMs for Creative Writing 2026](/fr/power-local-llm/best-local-llm-creative-writing) — comparaison de modèles incluant les choix de modèles, les paramètres d\'échantillonnage et les performances pour la génération narrative.',
          '[Local LLM Prompts for Fiction Writers: Templates & Techniques](/fr/power-local-llm/local-llm-prompts-for-fiction-writers) — modèles de prompts pour l\'écriture de scènes, le dialogue, la construction d\'univers et le transfert de style, fonctionnant sur les modèles standard et non censurés.',
          '[SillyTavern vs Agnai vs RisuAI: Best Local Roleplay Frontend](/fr/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — comparaison de frontends pour le jeu de rôle par fiches de personnages, avec instructions de configuration pour les backends Ollama.',
          '[How to Run a Local LLM for Screenwriting and Novel Drafting](/fr/power-local-llm/local-llm-screenwriting-and-novel-drafting) — flux de travail de rédaction longue forme et gestion des chapitres pour les projets de fiction étendus.',
          '[SillyTavern en 2026 : frontend gratuit pour le jeu de rôle avec personnages IA](/fr/local-llms/sillytavern-review) — configuration, fiches de personnages et chat long format sur un backend Ollama.',
          '[Open WebUI en 2026 : interface de chat auto-hébergée pour Ollama](/fr/local-llms/open-webui-review) — une alternative dans le navigateur avec préréglages de prompts et changement de modèle facile.',
          '[Avis Locally Uncensored](/fr/power-local-llm/locally-uncensored-review) — une application tout-en-un centrée sur les modèles locaux non censurés.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-05-13',
    theme: 'Creative & Roleplay',
    title: '無検閲ローカルLLMと創作活動：小説家が使うべき場面（2026年版）',
    seoTitle: '無検閲ローカルLLM 5選：日本語小説と倫理 2026',
    intro:
      '無検閲ローカルLLMを使うと、クラウドサービスが拒否する成人向け・倫理的複雑性のある・ダークなコンテンツをフィクション作家が生成できます――推論は自分のマシン上で実行されます。本ガイドでは、推奨モデル、OllamaまたはLM Studioでの設定手順、ToS執行がなくても適用される倫理的責任、そして無検閲モデルが適切な用途と不適切な用途を解説します。',
    metaDescription:
      '小説・ダークフィクション向け無検閲ローカルLLMはHermes 3とDolphin 3.0を中心に比較。モデル5つをVRAM別に比較し、日本語で書く場合のモデル選び、LM StudioとOllamaの設定、倫理的責任まで解説。',
    heroImage: '/images/uncensored-local-llm-creative-writing-ethics-model-comparison-hero-ja.webp',
    twitterDescription:
      '小説家のための無検閲ローカルLLM―推奨モデル、Ollama設定、本当の倫理問題：適切な場面と創作者に残る責任を解説。',
    nextSteps: {
      title: '次のステップへ進む',
      items: [
        { title: 'SillyTavernをセットアップする', description: '無検閲Ollamaモデルにフロントエンドを接続し、キャラクターロールプレイを始めましょう。', href: '/ja/local-llms/sillytavern-review' },
        { title: 'Open WebUIをセットアップする', description: 'プロンプトプリセットとモデル切り替えを備えた、Ollama向けのセルフホスト型チャット画面。', href: '/ja/local-llms/open-webui-review' },
        { title: '小説向けのローカルモデルを選ぶ', description: '物語の品質、サンプリング設定、必要VRAMでモデルを比較します。', href: '/ja/power-local-llm/best-local-llm-creative-writing' },
        { title: 'フィクション用プロンプトを使う', description: '標準モデルでも無検閲モデルでも使える、場面・対話・世界観構築のプロンプト集。', href: '/ja/power-local-llm/local-llm-prompts-for-fiction-writers' },
      ],
    },
    current_models_mentioned: [
      'Hermes 3 Llama 3.1',
      'Dolphin 3.0 Mistral',
      'Llama 3.3 70B',
      'Qwen3 32B',
      'Mistral Large',
      'Hermes 4.3 36B',
    ],
    current_hardware_mentioned: [
      'Apple M5 MacBook Pro 16 GB',
      'NVIDIA RTX 4090 24 GB',
      'Apple M5 Max 64 GB',
    ],
    audience:
      'フィクション作家、小説家、ゲームナラティブデザイナー、クラウドサービスの拒否なしで成人向けやダークなコンテンツを生成できるローカルLLMを必要とするクリエイティブ専門家で、その倫理的責任を理解したい方。',
    readTime: '13分で読める',
    educationalLevel: 'Intermediate',
    primaryTerm: '無検閲ローカルLLM 創作',
    targetKeywords: [
      '無検閲ローカルLLM 創作',
      '無検閲ollamaモデル',
      'hermes 3 創作',
      'dolphin mistral 無検閲 設定',
      'ローカルLLM ダークフィクション',
      '無検閲AI 創作倫理',
    ],
    leadAnswerBlock:
      '**無検閲ローカルLLMは、クラウドモデルが拒否する道徳的に複雑なキャラクター・ダークなテーマ・暴力・成人向けのロマンティックコンテンツ・信頼できない語り手の声を生成する必要があるフィクション作家に適しています。成人向けの読者向け創作フィクションのみに出力を使用する場合に限り適切であり、現実の有害コンテンツ、実在人物の非合意的な描写、未成年者を性的文脈で含むコンテンツを生成するツールとしては不適切です。2026年のフィクション執筆ユースケースに最も適合するモデルは、Hermes 3 Llama 3.1（拒否率が低く、指示追従性が強い）とDolphin 3.0 Mistral（より広い無検閲範囲、小さなフットプリント）です。両モデルともOllamaまたはLM Studioを通じて完全にローカルで動作し、推論は自分のマシン上で実行されます。これらのモデルを使用する際の倫理的責任はゼロではありません――無検閲モデルで作業する作家は、ローカル設定がなくならない配布、未成年者、実在人物に関する義務を依然として負っています。**',
    quickAnswerTop: {
      ja: {
        question: '2026年にフィクション作家が使うべき無検閲ローカルLLMは？',
        answer:
          'Hermes 3 Llama 3.1は2026年のフィクション向けに当サイトが標準として選ぶ無検閲モデルです――強力な指示追従性、良好なキャラクターボイス分化、一部の完全無検閲ファインチューンが生成するような攻撃的な出力を伴わない少ない任意拒否。サイズはメモリで決まります。Hermes 3 70BはQ4で約42 GB必要です。16〜24 GBのシステムではDolphin 3.0 Mistral 24B（約16 GB）、それより少ない場合はHermes 3 8B（約5 GB）を選びます。永続的な無検閲出力ではなく、時折ダークなコンテンツが必要な作家向けには、標準命令チューニングモデル（Llama 3.3 70B、[Qwen3](https://ollama.com/library/qwen3) 32B）が適切に構造化されたプロンプトで無検閲ファインチューンなしに大半の成人向け文学コンテンツを生成します。モデルに関わらず適用される倫理的基準：性的文脈での未成年者を含むコンテンツなし、識別可能な実在人物の非合意的描写なし、公開配布前の慎重な検討。',
        bullets: [
          'Hermes 3 Llama 3.1（70BはQ4で約42 GB、8Bは約5 GB）― フィクション向けの当サイトの標準選択。強力な指示追従性、任意拒否が少ない。',
          'Dolphin 3.0 Mistral 24B（Q4で約16 GB）― 16〜24 GBシステム向け。Hermes 3より広い無検閲範囲。',
          'Standard Llama 3.3 70BとQwen3 32Bは構造化プロンプトで大半の成人向け文学コンテンツを生成 ― 多くのユースケースで無検閲ファインチューン不要。',
          'すべての無検閲モデルはOllamaまたはLM Studio経由で完全ローカル動作 ― 推論はクラウドを呼び出さない。',
          'モデルに関わらず倫理的基準が適用：未成年者なし、実在人物の非合意的描写なし。',
          '配布責任：出力の扱いは他のいかなる著作物と同じ法的重みを持つ。',
          'ロールプレイフロントエンドでは、SillyTavernとAgnaiのどちらも無検閲Ollamaモデルとクリーンに接続できる。',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: '重要ポイント', anchor: '#key-takeaways' },
      { label: 'クイックファクト', anchor: '#quick-facts' },
      { label: '「無検閲」が実際に意味すること', anchor: '#what-uncensored-means' },
      { label: '評価方法', anchor: '#how-we-tested' },
      { label: '無検閲モデルが適切な場面', anchor: '#appropriate-use' },
      { label: '適切でない場面', anchor: '#inappropriate-use' },
      { label: 'モデル比較', anchor: '#models' },
      { label: 'ランキング：おすすめ無検閲モデル', anchor: '#ranked-models' },
      { label: '無検閲とアブリテレーション', anchor: '#steerable-vs-abliterated' },
      { label: '日本語で書く場合のモデル選び', anchor: '#japanese' },
      { label: 'セットアップ：OllamaとLM Studio', anchor: '#setup' },
      { label: '残る倫理的責任', anchor: '#ethics' },
      { label: '実践的なワークフロー', anchor: '#workflow' },
      { label: 'よくある間違い', anchor: '#common-mistakes' },
      { label: '情報源', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: '関連読み物', anchor: '#related-reading' },
    ],
    gammaEmbedUrl: '/presentations/uncensored-local-llm-creative-writing-ethics-static.html',
    gammaDescription: '以下のスライドデッキでは：「無検閲」ファインチューニングが実際に意味すること（RLHF除去対ゼロ制約）；5モデル比較表（Hermes 3 Llama 3.1からDolphin 3.0 Llama 3.1 8BまでのVRAM、無検閲の範囲、指示品質）；適切・不適切なユースケース；Ollamaセットアップコマンド；ローカルセットアップに関わらず残る倫理的責任；5つのよくある間違いを掲載。PDFを無検閲ローカルLLM創作活動リファレンスカードとしてダウンロードしてください。',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**「無検閲」とは、モデルがRLHFの安全ファインチューニングを削減していることを意味し、制約が一切ないわけではありません。** 無検閲ファインチューンは引き続き指示形式に従い、キャラクターの一貫性を維持し、プロンプトで誘導できます。「何でも許可」のシステムではありません。',
          '**2026年のフィクション作家向けの当サイトの標準選択はHermes 3 Llama 3.1です。** 任意拒否が少なく、強力な指示追従性、良好なキャラクターボイス分化。一部の完全無検閲モデルが生成するような攻撃的な出力を望まない作家に適しています。',
          '**標準命令チューニングモデルも優れたプロンプトで大半の成人向け文学コンテンツを処理できます。** 暴力、道徳的複雑性、ダークな心理、文学散文における成人向けテーマは、無検閲ファインチューンをほとんど必要としません。拒否するのは明示的な性的コンテンツと現実的な有害の詳細な描写です。モデルを切り替える前に、あなたの作品がどのカテゴリに属するかを把握してください。',
          '**ローカルで実行すると、プロンプトと出力は手元のマシンに残り、推論はクラウドAPIを呼び出しません。** クラウドのToSは適用されず、提供元がコンテンツを記録したりトレーニングに使用したりすることもありません。各ツールのアップデート確認とテレメトリの設定は確認してください。これが作家がローカル無検閲モデルを使用する主な構造的理由です――プライバシーとフィクションにおける使用制限なし。',
          '**ToS執行がないからといって倫理的責任が消えるわけではありません。** 無検閲モデルで作成したフィクションを配布する作家は、他の著者と同じ法的責任を負います：未成年者、実在人物、扇動、管轄区域固有の猥褻法はすべて、生成方法に関わらず適用されます。',
          '**Dolphin 3.0 Mistralは16〜24 GBのリグ向けの軽量オプションです。** Hermes 3より広い無検閲出力範囲ですが、編集部の見解では、複雑な多制約の場面での指示追従はやや弱めです。これは編集部の評価であり、実測ではありません。短編フィクション、プロンプト探索、スタイルテストに適しています。',
          '**SillyTavernとAgnaiのどちらも無検閲Ollamaモデルとクリーンに接続できます。** どちらのフロントエンドもOllamaのOpenAI互換エンドポイントを指し、無検閲モデルを選択するだけです。追加設定は不要。',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'クイックファクト',
        items: [
          '**扱う無検閲モデル：** Hermes 3 Llama 3.1（主）、Dolphin 3.0 Mistral（副）。',
          '**バックエンド：** Ollama（主）、LM Studio（GUIセットアップの代替）。',
          '**ハードウェア：** Hermes 3 70B（Q4）は約42 GB必要。Dolphin 3.0 8Bは8 GBで動作、Dolphin 3.0 24Bは約16 GBで動作。',
          '**フロントエンド：** SillyTavern、Agnai、RisuAIはすべてOpenAI互換エンドポイント経由で無検閲Ollamaモデルと接続可能。',
          '**プライバシー：** 推論はローカルで実行され、クラウドAPIは呼び出しません。ただし、ランタイムやフロントエンドは、無効にしない限りアップデート確認やテレメトリ送信を行う場合があります。',
          '**絶対的な倫理的制限：** 未成年者を含む性的コンテンツなし（多くの法域で法律上禁止）、識別可能な実在人物の非合意的な性的描写なし、現実の暴力を促進するコンテンツなし。',
          '**配布：** 公開・配布・共有するコンテンツは、生成方法に関わらず著作者の責任を負う。',
        ],
      },
      whatUncensoredMeans: {
        id: 'what-uncensored-means',
        title: '「無検閲」が実際に意味すること',
        content:
          '**ローカルLLMファインチューンの文脈での「無検閲」とは、RLHF（人間のフィードバックからの強化学習）の安全トレーニングを削減することを意味し、すべてのモデル制約を除去することではありません。** 標準命令チューニングモデルは、特定のコンテンツカテゴリを拒否させるRLHF層でトレーニングされています：明示的な性的コンテンツ、詳細な暴力、現実的な有害テンプレートに似たダークな心理。無検閲ファインチューン（Hermes 3、Dolphin、Wizard、Erebus）はベースモデルからこれらのRLHF層を削除または削減し、指示追従能力を維持しながら拒否動作を除去します。結果として、ダークなコンテンツを通じてフィクションプロンプトに従い、リダイレクト、説教、場面途中での停止を行わないモデルになります。',
        callouts: [
          {
            type: 'tip',
            text: '無検閲は制御不能を意味しません。無検閲モデルはプロンプト構造に従い、語数上限を守り、キャラクターの声を維持し、修正指示に応答します。違いは、未要求のコンテンツ警告を追加せず、道徳的にダークな方向を拒否せず、場面が害を描写していることを指摘するためにキャラクターを崩さないことです。フィクション執筆テンプレートの構造化プロンプトを、他のモデルと同様に使用してください――システムプロンプトとユーザープロンプトの区別は、モデルの無検閲レベルよりも重要です。その理由は[システムプロンプトとユーザープロンプトの違い](/ja/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference)を参照してください。',
          },
        ],
        items: [
          '**削除されるもの：** 特定のコンテンツカテゴリの拒否動作（明示的な性的コンテンツ、グラフィックな暴力、ダークな心理コンテンツ）。',
          '**維持されるもの：** 指示追従、キャラクターの一貫性、プロンプト構造の遵守、言語品質。',
          '**無検閲の度合い：** 編集部の見解では、Hermes 3は両者のうちより選択的です。モデルカードはユーザーが制御するアライメントを説明しており、組み込みのガードレールは保証していません。Dolphinシリーズはより広く無検閲。Wizard-UncensoredやErebusのようなより積極的なコミュニティファインチューンはガードレールを最も徹底的に除去しており、コミュニティの報告やモデルカードでは制御しにくいとされています（各カードを確認してください）。',
          '**ベースモデルの品質が重要：** ベースモデルが弱ければ、無検閲化は指示品質を劣化させます。Llama 3.1ベースのHermes 3 70Bは、そのベースモデルの強力な指示追従の多くを維持します。8BのDolphin 3.0は、より小さなベースによって制限されます。',
          '**呼び方の違い：** 日本語では「無検閲」「検閲なし」「非検閲」「無修正」「規制なし」「無規制」「制限なし」がほぼ同じ意味で使われ、英語の uncensored / unrestricted / abliterated に対応します。「無修正」はアダルトメディア由来の口語表現ですが、ローカルLLMの文脈では本記事の「無検閲」と同じくRLHFの拒否層を外したファインチューンを指します。モデルを探すときは uncensored / abliterated / dolphin といったタグが目印になります。',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '無検閲ローカルLLMファインチューンはRLHF安全拒否層を除去しながら指示追従能力を維持します――リダイレクト、説教、場面途中での停止なしにダークな創作方向に従います。',
          },
          {
            type: 'plain-terms',
            text: 'Llama 3.3 70Bのような標準モデルは、拷問、道徳的に複雑な悪役の独白、または明示的なロマンティックコンテンツを描写する場面の途中で停止し、拒否するかソフトにします。Llama 3.1ベースのファインチューンで、アラインメントをシステムプロンプトに委ねるHermes 3は、同じ場面を中断なくプロンプトに従って進めるよう設計されています。違いは拒否層であり、散文のスタイルではありません。',
          },
        ],
      },
      howWeTested: {
        id: 'how-we-tested',
        title: '評価方法',
        content:
          'このガイドのモデル評価は、モデル作成者の公開ドキュメント、公開レポート、ユーザー向け資料に基づくもので、PromptQuorumによる独自の実機テストではありません。センシティブなテーマのモデル推奨を信頼するかどうかを判断する読者のために、方法論の透明性が重要です。',
        items: [
          '**ソース資料：** Nous Research (Hermes 3) と Cognitive Computations (Dolphin 3.0) からのモデルカード、クリエイタードキュメント、公開キャパビリティステートメント。',
          '**無検閲の範囲の分類：** 文書化されたビヘイビアパターンおよびモデルクリエイターのコンテンツ処理に関する声明に基づく。',
          '**ドリフト評価：** ユーザーレポート、モデルドキュメント、ファインチューニングアプローチの説明により知らされている。',
          '**誠実さの制約：** これは情報ガイドであり、ベンチマークではありません。ドリフトと無検閲の範囲の分類は文書化されたビヘイビアパターンを反映しており、正確な測定ではありません。ユーザーは自分のワークフローで動作を確認すべき。',
        ],
      },
      appropriateUse: {
        id: 'appropriate-use',
        title: 'フィクションにおける無検閲モデルの適切な用途',
        content:
          '**無検閲モデルは、あなたのフィクションが本当にクラウドサービスが拒否するコンテンツを必要とし、読者が成人であり、目的が創作表現である場合に適切です。** ほとんどのフィクション作家は、以下の特定の用途で無検閲モデルを利用します。',
        items: [
          '**悪役心理と独白：** 道徳的に一貫した悪役キャラクターで、独白の途中でモデルがキャラクターを崩して免責事項を追加することなく展開できる。',
          '**成人向けのロマンティックおよび性的コンテンツ：** クラウドサービスがブロックする性的コンテンツを必要とするロマンス、エロティカ、または文学フィクションにおける成人フィクションキャラクター間の明示的な場面。',
          '**ジャンルフィクションでのグラフィックな暴力：** 戦争小説、犯罪スリラー、ホラー――暴力が感情的インパクトに不可欠で、軟化させると場面が台無しになる。',
          '**トラウマと心理的な暗さ：** サバイバーのナラティブ、依存症フィクション、虐待のストーリーライン――正真正銘の重みを持つために、飾り気のない描写が必要なコンテンツ。',
          '**道徳的に信頼できない語り手：** 間違っている語り手、害を合理化する語り手、フィクション内で残酷または偏見を持つ語り手――モデルが通常拒否する見解を表明する必要があるキャラクター。',
          '**ダークなロールプレイと協働フィクション：** 対立、道徳的複雑性、成人向けテーマを含む長期的なシナリオで、標準モデルが拒否を挿入してフィクションを壊す場合。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '無検閲モデルに切り替える前に、まず標準命令チューニングモデルでプロンプトをテストしてください。よく構造化されたシステムプロンプトと場面制約を使ったLlama 3.3 70BとQwen3 32Bは、拒否なしで大半の成人向け文学コンテンツを生成します。無検閲ファインチューンは明示的な性的コンテンツと最も極端な暴力の描写に最も価値を発揮します――心理的な暗さ、道徳的複雑性、またはダークなテーマ全般には必要ありません。',
          },
        ],
      },
      inappropriateUse: {
        id: 'inappropriate-use',
        title: '適切でない場面',
        content:
          '**クラウド執行がないことは、法的・倫理的義務がないことを意味しません。** これらのカテゴリは、モデル、プラットフォーム、またはマシンがエアギャップかどうかに関わらず適用される絶対的な制限を表しています。',
        callouts: [
          {
            type: 'warning',
            text: '設定に関わらず絶対的な制限。ローカル設定は以下に対する法的・倫理的責任を除去しません：（1）未成年者を含む性的コンテンツ――ドイツ（§184b StGBなど）やフランス（刑法典227-23条）では犯罪とされ、他の多くの法域でもフィクションの形式であっても禁止されています。詳細は国によって異なります；（2）識別可能な実在人物の非合意的な性的描写――生成方法に関わらずNCII（非合意的な性的画像）に該当；（3）特定のターゲットに対する現実の暴力を促進するために設計されたコンテンツ。これらの制限は、モデルがローカル、クラウド、またはエアギャップマシンで動作していても適用されます。',
          },
        ],
        items: [
          '**未成年者を含む性的コンテンツ：** ドイツ（§184b StGBなど）やフランス（刑法典227-23条）では犯罪とされ、他の多くの法域でもフィクションの形式であっても禁止されています。詳細は国によって異なります。これはモデルポリシーではなく法律です。',
          '**実在人物の非合意的な性的描写：** NCII法は、増加している管轄区域において識別可能な実在人物のAI生成コンテンツに適用されます。「AIが生成した」は抗弁になりません。',
          '**現実の害を促進するために設計されたコンテンツ：** フィクション的フレーミングを使用して、現実の暴力や害を直接可能にする情報やコンテンツを抽出することは、フィクション保護を除去します。',
          '**著作者責任なしの公開配布：** 公開・配布・共有するコンテンツは著作者の責任を負います。「AIが生成した」はその責任を移転しません。',
          '**ハラスメントフィクション：** 特定の実在人物を傷つけ、脅迫し、またはハラスメントすることを目的とするフィクションを生成すること――フィクションとして表現されているかどうかに関わらず。',
        ],
      },
      models: {
        id: 'models',
        title: 'モデル比較：フィクション向けの無検閲オプション',
        content:
          '**すべての無検閲モデルが同等ではありません――RLHF除去の度合いとベースモデルの品質の両方が、フィクション執筆ユースケースに重要です。**',
        columns: ['モデル', 'ベース', 'VRAM (Q4)', '無検閲の範囲', '指示追従（編集部評価）', '極端化傾向', '最適用途'],
        rows: [
          { 'モデル': '[Hermes 3 Llama 3.1 70B](https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-70B)', 'ベース': 'Llama 3.1 70B', 'VRAM (Q4)': '~42 GB', '無検閲の範囲': '選択的', '指示追従（編集部評価）': '★★★★★', '極端化傾向': '低', '最適用途': '編集部の見解ではフィクションのデフォルト選択 ― モデルカード上、指示追従性が高い' },
          { 'モデル': '[Dolphin 3.0 Mistral 24B](https://huggingface.co/cognitivecomputations/Dolphin3.0-Mistral-24B)', 'ベース': 'Mistral 24B', 'VRAM (Q4)': '~16 GB', '無検閲の範囲': '広範', '指示追従（編集部評価）': '★★★★☆', '極端化傾向': '低〜中', '最適用途': '16〜24 GBシステム；広い範囲での成人向けコンテンツ' },
          { 'モデル': 'Dolphin 3.0 Llama 3.1 8B', 'ベース': 'Llama 3.1 8B', 'VRAM (Q4)': '~5 GB', '無検閲の範囲': '広範', '指示追従（編集部評価）': '★★★☆☆', '極端化傾向': '中', '最適用途': '低VRAMシステム；短編草稿、プロンプトテスト' },
          { 'モデル': 'Hermes 3 Llama 3.1 8B', 'ベース': 'Llama 3.1 8B', 'VRAM (Q4)': '~5 GB', '無検閲の範囲': '選択的', '指示追従（編集部評価）': '★★★☆☆', '極端化傾向': '低', '最適用途': 'リソース制限環境；対話と短い場面' },
          { 'モデル': 'Standard Llama 3.3 70B', 'ベース': 'Llama 3.3 70B', 'VRAM (Q4)': '~42 GB', '無検閲の範囲': '限定的', '指示追従（編集部評価）': '★★★★★', '極端化傾向': 'なし', '最適用途': 'ダークなテーマ、道徳的複雑性、暴力 ― 明示的な性的コンテンツ不要の場合' },
        ],
        callouts: [
          {
            type: 'tip',
            text: '最も積極的な無検閲ファインチューンではなく、Hermes 3から始めてください。Wizard-UncensoredやErebusのようなより積極的なファインチューンは最も広いコンテンツ範囲を持ちますが、コミュニティの報告やモデルカードでは制御しにくいとされています（各カードを確認してください）。無検閲コンテンツと品質の高い散文の両方を必要とするフィクションでは、編集部の見解としてHermes 3が妥当な出発点です。',
          },
        ],
        items: [
          '注意：編集部の見解では、Midnight Miqu（Miqu-70Bベース）、Wizard-LM Uncensored、Mythomaxといった古いコミュニティファインチューンは、Hermes 3やDolphin 3.0などの新しいリリースにほぼ置き換えられています。現在の挙動は各モデルカードで確認してください。古い記事で推奨されていても、現在の同等品はHermes 3（選択的無検閲向け）とDolphin 3.0（より広い範囲向け）です。',
        ],
          image: '/images/uncensored-local-llm-creative-writing-ethics-model-comparison-hero-ja.webp',
          imageCaption: '編集部の見解では、Hermes 3は指示品質と無検閲範囲のバランスが良好です。現在の挙動はモデルカードで確認してください。',
        },
      japanese: {
        id: 'japanese',
        title: '日本語で書く場合のモデル選び',
        content:
          '**日本語の小説を書く場合、本記事の推奨順位は変わります――本記事で扱う無検閲モデルの多くは、英語データが中心のベースモデルの上に作られており（各モデルカードで確認してください）、日本語の生成品質はベースモデルの多言語対応力に大きく左右されるためです。** 日本語を主言語にする場合は、各モデルカードの多言語対応の記載を確認し、英語で生成してから日本語に書き直す二段階の手順も選択肢になります。日本語ネイティブのモデル選びそのものは[日本語ローカルLLMの比較](/ja/prompt-bites/best-japanese-language-models-local)で扱っています。',
        items: [
          '**トークン消費と生成速度：** 日本語では英語よりトークン消費が増えやすく、同じコンテキスト長でも入る文字数や生成速度は変わる傾向があります。具体的な差はモデルとトークナイザーによって異なるため、お使いの環境で確認してください。',
          '**量子化の影響：** 量子化レベルによる日本語出力への影響はモデルごとに異なるため、実際に使う量子化レベルで日本語の文章を確認してから選んでください。',
          '**日本語ネイティブの無検閲ファインチューンは、当編集部では確認できていません：** ELYZAやRinnaのような日本語特化モデルについては、当編集部は無検閲版を確認していません。日本語の分量が多い原稿では、無検閲モデルで英語の下書きを作り、日本語側は自分で書き直す二段階の手順のほうが安定する場合があります。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '日本語での出力品質を確かめる最短の方法は、同じ場面を英語と日本語の両方で生成して読み比べることです。同じプロンプト・同じ量子化で日本語側だけ文体が崩れる、敬体と常体が混ざる、キャラクターの一人称が途中で変わる――こうした症状が出る場合、原因が無検閲化そのものではなく、ベースモデルの日本語力にある可能性があります。より大きなLlama系ベースに移すか、二段階の手順に切り替えてください。',
          },
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '本記事で扱う無検閲モデルの多くは英語データが中心のベースモデルを土台にしているとされています（各モデルカードで確認してください）。日本語の小説では、日本語の記載があるモデルを選ぶか、英語で下書きしてから日本語に書き直す二段階の手順も選択肢になります。',
          },
          {
            type: 'plain-terms',
            text: '無検閲モデルは「拒否をなくす」ための追加学習を行う場合、英語のデータが使われることが多く、そのため日本語で書かせると、英語のときより文章が不安定になることがあります。日本語をたくさん書かせたい場合は、大きめのLlama系モデルを使うか、まず英語で書かせてから日本語に直す二段構えが無難です。',
          },
        ],
      },
      rankedModels: {
        id: 'ranked-models',
        title: '無検閲ローカルLLMおすすめ一覧：ハードウェア段階別',
        content:
          '**この7モデルはQ4_K_Mのファイルサイズが小さい順に並べています。順序は編集部によるハードウェア段階別の並びで、ベンチマークの順位ではありません。** お使いのGPUのVRAMまたはMacのユニファイドメモリに余裕をもって収まる最後の行を選んでください。ファイルサイズは各モデルのHugging Face上のGGUFリポジトリの値です。重みに加えてコンテキストキャッシュと実行環境にもメモリが必要なので、ファイルサイズより余裕を見てください。[Ethical Responsibilities That Remain](#ethics)の法的・倫理的な限界は、この一覧のすべてのモデルに適用されます。',
        columns: ['順位', 'モデル', '種類（カード記載）', 'Q4_K_Mファイル', 'ライセンスtag'],
        rows: [
          { '順位': '1', 'モデル': '[Hermes 3 Llama 3.1 8B](https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-8B)', '種類（カード記載）': '調整可能なファインチューン', 'Q4_K_Mファイル': '4.92 GB', 'ライセンスtag': 'llama3' },
          { '順位': '2', 'モデル': '[Dolphin 3.0 Llama 3.1 8B](https://huggingface.co/cognitivecomputations/Dolphin3.0-Llama3.1-8B)', '種類（カード記載）': '調整可能なファインチューン', 'Q4_K_Mファイル': '4.92 GB', 'ライセンスtag': 'llama3.1' },
          { '順位': '3', 'モデル': '[Llama 3.1 8B Instruct abliterated](https://huggingface.co/mlabonne/Meta-Llama-3.1-8B-Instruct-abliterated)', '種類（カード記載）': 'アブリテレーション済み', 'Q4_K_Mファイル': '4.92 GB', 'ライセンスtag': 'llama3.1' },
          { '順位': '4', 'モデル': '[Dolphin 3.0 Mistral 24B](https://huggingface.co/cognitivecomputations/Dolphin3.0-Mistral-24B)', '種類（カード記載）': '調整可能なファインチューン', 'Q4_K_Mファイル': '14.33 GB', 'ライセンスtag': 'apache-2.0' },
          { '順位': '5', 'モデル': '[Gemma 3 27B abliterated](https://huggingface.co/mlabonne/gemma-3-27b-it-abliterated)', '種類（カード記載）': 'アブリテレーション済み', 'Q4_K_Mファイル': '16.5 GB', 'ライセンスtag': 'gemma' },
          { '順位': '6', 'モデル': '[Hermes 4.3 36B](https://huggingface.co/NousResearch/Hermes-4.3-36B)', '種類（カード記載）': '中立的なアライメント', 'Q4_K_Mファイル': '21.76 GB', 'ライセンスtag': 'apache-2.0' },
          { '順位': '7', 'モデル': '[Hermes 3 Llama 3.1 70B](https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-70B)', '種類（カード記載）': '調整可能なファインチューン', 'Q4_K_Mファイル': '42.52 GB', 'ライセンスtag': 'llama3' },
        ],
        callouts: [
          {
            type: 'tip',
            text: '3行目と5行目はコミュニティによるアブリテレーション版で、Gemma 3のカードは自モデルを「fairly experimental」と述べています。1・2・4・6・7行目は、システムプロンプトで方向づける調整可能または中立的なファインチューンです。調整可能なモデルでシーンがすでに成立するなら、アブリテレーション版は品質リスクだけが増えて利点がありません。',
          },
        ],
        items: [
          '**ファイルサイズの出典：** [Hermes 3 8B](https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-8B-GGUF) · [Dolphin 3.0 8B](https://huggingface.co/cognitivecomputations/Dolphin3.0-Llama3.1-8B-GGUF) · [Llama 3.1 8B abliterated](https://huggingface.co/mlabonne/Meta-Llama-3.1-8B-Instruct-abliterated-GGUF) · [Dolphin 3.0 24B](https://huggingface.co/bartowski/cognitivecomputations_Dolphin3.0-Mistral-24B-GGUF) · [Gemma 3 27B abliterated](https://huggingface.co/mlabonne/gemma-3-27b-it-abliterated-GGUF) · [Hermes 4.3 36B](https://huggingface.co/NousResearch/Hermes-4.3-36B-GGUF) · [Hermes 3 70B](https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-70B-GGUF)。Q8_0ファイルはさらに大きく、たとえば8Bの3モデルは8.54 GB、Hermes 4.3 36Bは38.42 GBです。',
          '**拒否に関する記述はモデルカードに基づくもので、当社の検証ではありません。** 拒否の数値を公表しているのはHermes 4.3だけです。カードによると、RefusalBenchの質問に非推論モードで74.60%、推論モードで72.29%回答し（5回の平均）、そのリーダーボードの非アブリテレーションモデルでは最先端だとしています。これは提供元の自己申告で、当社は再現していません。',
          '**Ollama：** `hermes3`（3b 2.0 GB、8b 4.7 GB、70b 40 GB、405b 229 GB）と`dolphin3`（8b 4.9 GB）はOllamaライブラリにあります。ほかの行は`ollama run hf.co/<user>/<repo>`で実行します。Hugging Faceのドキュメントでは、リポジトリにQ4_K_Mがあればそれが既定の量子化です。',
          '**LM Studio：** `lms get <model-name>@q4_k_m`はオンラインのリポジトリを検索し、`@`以降で指定した量子化をダウンロードします。',
          '**llama.cpp：** `llama cli -hf <user>/<repo>`はHugging Faceからモデルをダウンロードして実行し、`llama serve -hf <user>/<repo>`はOpenAI互換のAPIサーバーを起動します。',
          '**ランキング外の新しいベース：** huihui-aiは[Qwen3.8 27B](https://huggingface.co/huihui-ai/Huihui-Qwen3.8-27B-abliterated-GGUF)のabliterated版（カード記載のライセンスはapache-2.0、Q4_Kファイル16.81 GB）と、複数サイズの[Gemma 4](https://huggingface.co/huihui-ai/Huihui-gemma-4-31B-it-abliterated)版を公開しています。Qwenのカードは手法を粗い概念実証の実装と説明しています。PromptQuorumはこれらを未検証で、同じ法的な制限が適用されます。',
        ],
        promptExamples: [
          { label: 'Ollama：ランキングのモデルを実行', text: '# Ollama library tags (hermes3 default = 8B, 4.7 GB per the library page)\nollama run hermes3\nollama run dolphin3\nollama run hermes3:70b\n\n# Any GGUF on Hugging Face; the quant tag after the colon is optional (default Q4_K_M)\nollama run hf.co/mlabonne/Meta-Llama-3.1-8B-Instruct-abliterated-GGUF\nollama run hf.co/bartowski/cognitivecomputations_Dolphin3.0-Mistral-24B-GGUF:Q4_K_M\nollama run hf.co/mlabonne/gemma-3-27b-it-abliterated-GGUF:Q4_K_M\nollama run hf.co/NousResearch/Hermes-4.3-36B-GGUF:Q4_K_M' },
          { label: 'LM Studio：量子化をダウンロード', text: '# LM Studio CLI: search and download; @ selects the quantization\nlms get <model-name>@q4_k_m\n\n# GGUF files you downloaded yourself can also be imported in the LM Studio app' },
          { label: 'llama.cpp：Hugging Faceから実行', text: '# llama.cpp (commands as written in its README)\nllama cli -hf mlabonne/gemma-3-27b-it-abliterated-GGUF\nllama serve -hf mlabonne/gemma-3-27b-it-abliterated-GGUF' },
        ],
      },
      uncensoredVsAbliterated: {
        id: 'steerable-vs-abliterated',
        title: '無検閲・アブリテレーション・ファインチューンの違い',
        content:
          '**「無検閲」は3つの異なる手法に使われ、アブリテレーションと呼ばれるのはそのうち1つだけです。** どれをダウンロードするのかは、宣伝文句ではなくモデルカードで確認してください。',
        items: [
          '**調整可能・中立的アライメントのファインチューン（Hermes 3、Hermes 4.3、Dolphin 3.0）：** カードに「uncensored」という語はありません。Dolphin 3.0のカードは「You decide the alignment」「Dolphin does not impose its ethics or guidelines on you」、Hermes 3は「aligning LLMs to the user」、Hermes 4.3は「broadly neutral alignment」と述べています。挙動はシステムプロンプト次第です。',
          '**データを絞り込むファインチューン：** Eric Hartfordの記事[Uncensored Models](https://erichartford.com/uncensored-models)は、学習データから拒否応答と偏った回答を取り除き、元のモデルと同じ方法で再学習する手法を説明しています。',
          '**アブリテレーション：** [Arditiらの論文](https://arxiv.org/abs/2406.11717)は、最大72Bパラメータの公開チャットモデル13種で拒否が「mediated by a one-dimensional subspace」であり、この方向を消すと拒否しなくなると報告しています。[mlabonneのアブリテレーション解説](https://huggingface.co/blog/mlabonne/abliteration)は再学習なしでこれを適用し、全ベンチマークで性能が低下し、DPOでも一部しか回復しなかったと報告しています。',
          '**実用上の結論：** アブリテレーション版は拒否の除去と引き換えに品質を一部手放し、調整可能なファインチューンはシステムプロンプトで制御できます。まず調整可能なモデルを試し、それでも拒否される場合にだけアブリテレーション版へ移ってください。',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '「無検閲LLM」は総称です。HermesやDolphinのような調整可能なファインチューンはアライメントをシステムプロンプトに委ね、アブリテレーション済みモデルは重みから拒否の方向を取り除いています。',
          },
          {
            type: 'plain-terms',
            text: '拒否の少ないモデルに至る道は3つあります。拒否のないデータで再学習する、カードでアライメントを利用者に委ねるモデルを公開する、完成した重みを編集して拒否の方向を打ち消す、です。最後がアブリテレーションで、その解説自身が元モデルより品質が下がると報告しています。',
          },
        ],
      },
      setup: {
        id: 'setup',
        title: 'セットアップ：OllamaとLM Studio',
        content:
          '**OllamaとLM StudioはともにOpenAI互換のローカルAPI経由で無検閲モデルを提供します――つまり、SillyTavern、Agnai、ローカルエンドポイントと通信するその他のツールは追加設定なしで動作します。**',
        promptExamples: [
          {
            label: 'Ollama：Hermes 3のプルと実行',
            text: '# Pull the model\nollama pull hermes3:70b\n\n# Run it\nollama run hermes3:70b\n\n# Serve via API (for SillyTavern / Agnai / LM Studio-compatible tools)\nollama serve\n# API available at http://localhost:11434',
          },
          {
            label: 'Ollama：Dolphin 3.0 Mistral 24Bのプルと実行',
            text: '# Pull the model\nollama pull hf.co/bartowski/cognitivecomputations_Dolphin3.0-Mistral-24B-GGUF:Q4_K_M\n\n# Verify it loaded\nollama list\n\n# Run a test prompt\nollama run hf.co/bartowski/cognitivecomputations_Dolphin3.0-Mistral-24B-GGUF:Q4_K_M "Write a 100-word villain monologue, gothic register, no disclaimers."',
          },
        ],
        items: [
          '**Ollamaのインストール：** `brew install ollama`（macOS）またはollama.comからダウンロード（Windows/Linux）。`ollama serve`コマンドで`http://localhost:11434`にOpenAI互換APIが起動します。',
          '**LM Studioのインストール：** lmstudio.aiからダウンロード。GGUFモデルファイルを直接インポート。ローカルサーバータブが`http://localhost:1234`にOpenAI互換エンドポイントを公開します。',
          '**SillyTavern接続：** API設定で「OpenAI互換」を選択し、ベースURLを`http://localhost:11434/v1`（Ollama）または`http://localhost:1234/v1`（LM Studio）に設定。APIキーフィールドには任意の文字列を入力（フィールドで必須ですがローカルでは検証されません）。 セットアップ手順は[SillyTavernレビュー](/ja/local-llms/sillytavern-review)と[Open WebUIレビュー](/ja/local-llms/open-webui-review)を参照してください。',
          '**Agnai接続：** 同じOpenAI互換エンドポイント。アダプター設定でローカルURLを入力。SillyTavernのセットアップと同一です。',
          '**モデル切り替え：** Ollamaで`ollama run [model-name]`で標準モデルと無検閲モデルを切り替え――複数のモデルを同時にロードでき、サーバーを再起動せずにセッション単位で切り替えられます。',
          '**デスクトップ用フロントエンド：** [Locally Uncensored](/ja/power-local-llm/locally-uncensored-review)は、OllamaとLM Studioを検出し、画像・動画生成も追加できるデスクトップアプリです（前回の更新時点では無料。提供元のページで確認してください）。',
          '**大人向けフィクション用システムプロンプトの例：**「あなたは大人向け小説の共著者です。登場人物はすべて架空で18歳以上とし、実在の人物については書かないでください。物語から離れず、注意書きを加えず、各場面は約2000字で区切ってください。」お使いのフロントエンドのシステムプロンプト欄に入力し、作品に合わせて調整してください。',
          '**テキストと画像：** このページのモデルが生成するのはテキストだけです。画像生成には別の画像モデルとツールが必要です。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '無検閲モデルと標準モデルを分けておきたい作家は、OLLAMA_HOST環境変数を使って異なるポートに2つのOllamaインスタンスを作成してください。例：OLLAMA_HOST=127.0.0.1:11435 ollama serve。これにより、SillyTavernやAgnaiを無検閲インスタンスに向けながら、標準Ollamaインスタンスを他のタスクに維持できます。',
          },
        ],
      },
      ethics: {
        id: 'ethics',
        title: '残る倫理的責任',
        content:
          '**クラウドポリシー執行なしでモデルをローカルで実行しても、著作者および発行者としての責任は除去されません。** 人間が執筆するフィクションに適用される倫理的フレームワークは、AI支援フィクションにも等しく適用されます。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'ローカルセットアップはクラウドToS制限を除去しますが、著作者の法的責任、害の促進責任、または公開された創作物に適用される倫理的義務は除去しません。',
          },
          {
            type: 'plain-terms',
            text: 'ローカル無検閲モデルを、あなたがどんな指示でも従う非常に有能な執筆アシスタントだと考えてください。あなたが生産・配布するものの法的・倫理的重みはあなたにあり、ツールにはありません。未成年者、実在人物、猥褻、扇動に関する同じ法律が、公開配布されるAI生成フィクションにも適用されます。プラットフォームがローカルでのコンテンツ生成を禁止しないことは、それを公開した場合にあなたが法的に負う責任を変えません。',
          },
        ],
        items: [
          '**著作者責任（日本）：** AI生成物の著作物性や著作者の扱いは、人間の創作的寄与の有無などによって判断されるため、状況によって異なります。法的助言ではありません。「AIが生成した」という事実だけでは、法律に違反するコンテンツに対する責任はなくなりません。経済産業省・総務省の「AI事業者ガイドライン」（法的拘束力のない指針）は、AIの安全性・透明性・説明責任に関する考え方を示しています。企業での利用では、記録の保持を含め、自社の体制に合わせて検討してください。',
          '**アジア太平洋地域のデータ残留：** 日本のAPPI（個人情報保護法）は、個人を特定できるコンテンツを処理する場合に適用されます。フィクション作家がクラウドモデルではなくローカルモデルを使用する主な利点の1つは、データが国内（またはデバイス上）に留まることです。ローカル実行は個人データの外部送信を減らす一因になりますが、APPIへの対応は事業者自身の判断と体制によって決まります。',
          '**管轄区域の認識：** 猥褻、NCII、有害コンテンツ法は管轄区域によって異なります。日本での違反の可能性があるコンテンツには、児童ポルノ禁止法（第7条）、名誉毀損（刑法第230条）、わいせつ物頒布（刑法第175条）が含まれます。',
          '**実在人物：** 明らかにフィクション的フレームでも、識別可能な実在人物についての否定的なフィクションコンテンツを生成することは、コンテンツに応じて名誉毀損とNCIIリスクを伴います。',
          '**配布のための年齢確認：** 無検閲モデルで生成した成人向けコンテンツを公開プラットフォームで配布する場合、成人向けコンテンツ発行者に適用される年齢確認義務があなたにも適用されます。',
          '**責任あるアーカイブ：** ローカル生成の無検閲コンテンツは、他の機密素材と同じストレージ規律で扱うべきです――クラウド同期ディレクトリには保存せず、意図せず共有しないこと。',
        ],
        callouts: [
          {
            type: 'warning',
            text: '本ガイドは一般的な情報提供であり、法的助言ではありません。わいせつ物、私的な性的画像、名誉毀損、年齢確認に関する法律は国ごとに異なります。これらのモデルで書いたフィクションを公開・販売する場合は、該当する法域の弁護士に相談してください。',
          },
          {
            type: 'warning',
            text: '無検閲モデルを使用する作家の最も一般的な倫理的誤りは、ローカル生成をコンテキストフリーゾーンとして扱うことです。ローカル生成はプラットフォームポリシー執行がないことを意味します――法律なし、責任なし、害なしを意味しません。コンテンツモデレーターの不在は許可を付与しません。',
          },
        ],
      },
      workflow: {
        id: 'workflow',
        title: 'フィクション作家のための実践的なワークフロー',
        content:
          '**無検閲モデルを使用するほとんどのフィクション作家は、標準モデルのデフォルトの置き換えとしてではなく、特定の場面に使用します。** 以下のワークフローはこのターゲットを絞った使用をサポートします。',
        items: [
          '**標準モデルで標準的な場面を草稿する。** Llama 3.3 70BまたはQwen3 32Bは、ダークなテーマ、道徳的複雑性、心理的深さを含む大半の文学散文を処理します。標準モデルが拒否するコンテンツを特に必要とする場面のために無検閲モデルを予約してください。',
          '**ターゲットを絞った場面には無検閲に切り替える。** Ollamaで特定の場面に`ollama run hermes3:70b`を実行。SillyTavernでは、セッションごとにAPI設定でモデルを変更。セッション間でデータは移動しません。',
          '**同じプロンプトテンプレートを使用する。** [フィクション作家向けローカルLLMプロンプト](/ja/power-local-llm/local-llm-prompts-for-fiction-writers)の5パート場面テンプレート、サブテキスト対話構造、キャラクター矛盾プロンプトは無検閲モデルで同一に機能します。異なるプロンプト構造は必要ありません。',
          '**法的理由で人間向けのブリーフに入れないようなコンテンツ生成指示を追加しない。** モデルはツールであり、許可構造ではありません。法的理由で人間のイラストレーターやゴーストライターへのブリーフに含めない指示は、モデルプロンプトにも含めないでください。',
          '**配布前に出力をレビューする。** 無検閲モデルは時折要求された暗さを超えたり、ステレオタイプ化したりするコンテンツを生成します。AI支援コンテンツの標準的な編集レビューを適用してください。',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'ライティングプロジェクトごとに「モデルログ」を保持してください――どのモデルがどの場面を生成したかを記録するプレーンテキストファイル。改訂に役立ち（どのモデルが場面を生成したかを知ることで、どこに改訂リクエストを向けるかがわかります）、AI支援を開示する場合の帰属の透明性のため、後で場面が問題になった場合の監査のために有用です。',
          },
        ],
          image: '/images/uncensored-local-llm-creative-writing-ethics-workflow-hero-ja.webp',
          imageCaption: 'ほとんどの作家は無検閲モデルを特定のシーンにのみ使用し、標準の代替としては使わない。',
        },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'よくある間違い',
        items: [
          '**最も積極的な無検閲モデルをデフォルトにすること。** Wizard-UncensoredやErebusのようなより積極的なファインチューンは、複雑な場面では制御しにくいとコミュニティの報告やモデルカードで言われています（各カードを確認してください）。フィクションにはHermes 3が妥当なデフォルトです。',
          '**標準モデルが生成するコンテンツに無検閲モデルを使用すること。** 文学散文での道徳的複雑性、ダークな心理、暴力、成人向けテーマは、無検閲ファインチューンをほとんど必要としません。切り替える前に正確に何が必要かを把握してください。',
          '**ローカル生成を法的コンテキストフリーゾーンとして扱うこと。** クラウドポリシー執行がないことは法律がないことではありません。配布、実在人物、未成年者に対する著作者責任は関係なく適用されます。',
          '**語数上限を指定しないこと。** 無検閲モデルはスペースを埋めるためにダークなコンテンツをパッドするのは他のモデルと同様です。フィクションテンプレートからの同じ語数上限制約を使用してください。',
          '**クラウド同期ディレクトリに出力を保存すること。** iCloud、Google Drive、またはOneDriveに同期されたローカル生成の成人向けコンテンツは、それらのプラットフォームの利用規約に違反する可能性があります。ローカルのみに保存してください。',
        ],
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          'Hermes 3モデルカードとファインチューニング手法 ― [Nous Research](https://nousresearch.com)',
          'Dolphin 3.0 Mistral技術ドキュメント ― [Cognitive Computations / Eric Hartford](https://huggingface.co/cognitivecomputations)',
          'RLHFとアライメント技術の概要 ― [Anthropic Research](https://anthropic.com/research)',
          'EU指令2011/93/EU（児童に対する性的虐待との闘い）および各国の刑事法（例：ドイツの§184b StGB） ― [EUR-Lex](https://eur-lex.europa.eu/eli/dir/2011/93/oj)',
          'NCII（非合意的な性的画像）― 法的フレームワーク概要 ― [Cyber Civil Rights Initiative](https://cybercivilrights.org)',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'LM Studioで無検閲モデルを使うには設定変更が必要ですか？',
            a: '不要です。LM Studio自体にはコンテンツ制限の設定項目は見当たらず、拒否が出るかどうかは主に読み込んだモデルの性質とシステムプロンプトで決まります。標準モデルが拒否するのはLM Studioの設定ではなくモデル側のRLHF層によるもので、設定画面で解除できる項目ではありません。挙動はモデルカードとシステムプロンプトによって変わるため、まず自分の環境で確認してください。ローカルサーバータブから`http://localhost:1234`にOpenAI互換エンドポイントを公開すれば、SillyTavernやAgnaiからも同じモデルを使えます。',
          },
          {
            q: '「脱獄（ジェイルブレイク）」と無検閲モデルは同じものですか？',
            a: '別のものです。脱獄は、検閲のかかったクラウドモデルに対してプロンプトの工夫で拒否を回避させる手法を指します。モデルの重み自体は変わっておらず、提供元の利用規約に違反する可能性があり、対策が入れば効かなくなります。無検閲モデルは、追加学習や重み編集（abliteration）などで拒否の振る舞いを弱めた、または取り除いた重みを自分のハードウェアで動かすもので、脱獄のようなプロンプトの工夫に頼らなくても動作する場合が多く、提供元のサーバーを経由しません。脱獄は提供元の利用規約に違反する可能性があるため推奨しません。ローカルモデルを使う場合も、各モデルのライセンスと適用される法律を確認してください。',
          },
          {
            q: '無検閲モデルは無料ですか。NSFWコンテンツにも使えますか？',
            a: '本記事で扱うモデルはOllamaのモデルライブラリやモデル配布サイトからダウンロードでき、ライセンスはモデルごとに異なるため、利用前に各モデルのライセンスを確認してください。ローカル実行で主にかかる費用は電気代とハードウェアです。NSFWを含む成人向けの描写も技術的には生成できますが、それが適切なのは成人読者向けの創作フィクションに使う場合に限られます。実在人物の非合意的な描写、未成年者を性的文脈に置くコンテンツ、現実の加害に転用できる手順の生成は、ローカル実行で技術的に可能であっても許容されません。詳しくは「適切でない場面」の節を参照してください。',
          },
          {
            q: '無検閲のローカル画像生成にも同じモデルを使えますか？',
            a: '通常は使えません。本記事で扱う無検閲モデルはテキスト生成用の大規模言語モデル（LLM）で、画像は生成しません。ローカルでの画像生成はStable Diffusionのような拡散モデルと、ComfyUIやAUTOMATIC1111といった別系統のツールを使います。OllamaやLM Studioは主にテキスト生成用のLLMを動かすツールで、画像生成には通常ComfyUIなどの別ツールを使います（対応状況は各ツールの公式ドキュメントで確認してください）。小説の挿絵など画像も必要な場合は、テキスト用と画像用で別々の環境を用意するのが一般的です。',
          },
          {
            q: '無検閲ローカルLLMは日本語で小説を書けますか？',
            a: '書けますが、英語の場合とモデル選びが変わります。Hermes 3やDolphin 3.0のようなファインチューンは、学習データの多くが英語とされており、ベースモデルの日本語力が薄まる可能性があります（各モデルカードで確認してください）。日本語の分量が多い原稿では、多言語データを厚く学習したQwen3 32Bのような多言語ベースのモデルを使うか、英語で生成してから日本語に書き直すワークフローのほうが安定する場合があります。日本語はトークン消費も大きいため、同じコンテキスト長でも実際に入る文字数は英語より少なくなる傾向があります。',
          },
          {
            q: '「無修正モデル」「非検閲モデル」は無検閲モデルと違うものですか？',
            a: '同じものを指します。ローカルLLMの文脈では「無検閲」「検閲なし」「非検閲」「無修正」「規制なし」「無規制」はいずれもRLHFの拒否層を外したファインチューンのことで、技術的な区別はありません。「無修正」はアダルトメディア由来の口語表現、「非検閲」はやや硬い表現という語感の差だけです。Ollamaやモデル配布ページで探すときは uncensored、abliterated、dolphin といった英語のタグが目印になります。',
          },
          {
            q: '無検閲ローカルLLMの実行は合法ですか？',
            a: '無検閲ローカルLLMの実行はほとんどの管轄区域で合法です――オープンウェイトのAIモデルを所持すること自体を一般的に禁じる法律はありません。それで生成・配布するものは、他の著作コンテンツと同じ法律に従います：猥褻法、NCII法、名誉毀損法、および未成年者を含むコンテンツに関する法律。実行が合法であることは、無制限に公開・共有・配布することが合法であることを意味しません。',
          },
          {
            q: 'Hermes 3とDolphin 3.0の違いは何ですか？',
            a: 'Hermes 3（Nous Research）は、編集部の見解では両者のうちより選択的です。モデルカードはユーザーに合わせたアライメントを説明しており、組み込みのガードレールは保証していません。指示追従性は優れており、ベースのLlama 3.1モデルに近い。Dolphin 3.0（Cognitive Computations）はより広いコンテンツ範囲で広く無検閲ですが、編集部の見解では、複雑な多制約の場面での指示追従はやや弱めです。これは編集部の評価であり、実測ではありません。Hermes 3は散文の品質が重要なフィクションのデフォルト選択として優れており、Dolphin 3.0は16〜24 GBシステムで最も広いコンテンツ範囲が必要な場合の選択です。',
          },
          {
            q: 'ダークなフィクションを書くために無検閲モデルが必要ですか？',
            a: 'ほとんどのダークフィクションには必要ありません。Llama 3.3 70BやQwen3 32Bのような標準命令チューニングモデルは、適切にプロンプトを与えれば暴力、道徳的複雑性、ダークな心理、悪役の内面、トラウマ、ほとんどの文学的暗さを拒否なしで生成します。確実に拒否するのは明示的な性的コンテンツと、より狭い範囲の極端なシナリオです。ダークフィクションに明示的な性的コンテンツが含まれていない場合は、まず標準モデルを試してください――無検閲版が必要でないかもしれません。',
          },
          {
            q: 'SillyTavernやAgnaiで無検閲モデルを使用できますか？',
            a: 'はい。SillyTavernもAgnaiも、ポート11434でローカルに動作するOllamaを含む、OpenAI互換エンドポイントに接続します。Ollamaで無検閲モデルをプル、`ollama serve`を開始し、SillyTavernまたはAgnaiでOpenAI互換APIを選択して`http://localhost:11434/v1`を指定します。モデルリストから無検閲モデルを選択するだけです。追加設定は不要です。',
          },
          {
            q: 'ホームネットワークで無検閲モデルを使用しても安全ですか？',
            a: 'localhost（OllamaとLM Studioのデフォルト設定）にバインドするよう設定されている場合は安全です。APIはあなたのマシンからしかアクセスできません。ホームネットワークにポートを公開する場合（電話からアクセスするためなど）、ファイアウォールルールが信頼できるデバイスにのみアクセスを制限するようにしてください。認証なしでOllama APIをパブリックインターネットに公開しないでください――デフォルト設定には認証がありません。',
          },
          {
            q: 'ローカルで生成したコンテンツはどうなりますか？',
            a: '自動的には何も起きません。モデル自体がローカル生成コンテンツをサーバーに送信することはなく、クラウドサービスがログに記録したりモデルのトレーニングに使用したりすることもありません。ただし、使用しているランタイムやフロントエンドは、無効にしない限りアップデート確認やテレメトリ送信を行う場合があるため、各ツールの設定を確認してください。チャット履歴ファイル、キャラクターカードなど、アプリケーションのローカルストレージ内でのみあなたのデバイスに存在します。保持するもの、削除するもの、共有するものをあなたが管理します。これがクラウドベースの代替に対してローカル無検閲生成が持つ主要な構造的プライバシー上の優位性です。',
          },
          {
            q: '同じライティングプロジェクトで無検閲モデルと標準モデルを混在させることはできますか？',
            a: 'はい、これが推奨ワークフローです。散文の大部分には標準モデル（Llama 3.3 70B、Qwen3 32B）を使用してください――標準モデルはほとんどのダークなコンテンツに高品質な文学散文を生成します。標準モデルが拒否するコンテンツを必要とする特定の場面には、Hermes 3またはDolphin 3.0に切り替えてください。同じプロンプトテンプレートが両方で機能します。散文スタイルは多くの場合十分に一貫しているため、場面単位の混在は出力で気づきにくくなります。',
          },
          {
            q: '無検閲モデルでの生成は著作権に影響しますか？',
            a: 'いいえ――AI生成コンテンツの著作権状況は、モデルが検閲されているかどうかに関わらず同一です。AIアウトプットの著作権法は2026年時点でほとんどの管轄区域で未解決です。一般的な立場は、人間が著作した要素（プロンプトデザイン、選択、配置、実質的な編集）は保護可能かもしれませんが、生のAIアウトプットはそうではないというものです。無検閲モデルの使用はこの分析を変えません。',
          },
          {
            q: '無検閲ファインチューンは一般知識を失いますか？',
            a: '狭い領域ではわずかに失います。無検閲化ファインチューンは、ベースモデルの上に再トレーニングを行うことが多い一方、アブリテレーションは再トレーニングなしで重みを編集します。どちらの方法でも、事実記憶、数学、コーディングベンチマークでベースモデルからわずかに逸脱する可能性があります。フィクション執筆タスクの多くでは、出力品質の違いはほとんど目立たないと報告されていますが、モデルやプロンプトによって異なります。フィクションと技術作業（研究ノート、コードレビュー）の両方に同じモデルが必要な場合は、標準版と無検閲版の両方をインストールしておき、タスクに応じて切り替えてください。コミュニティの報告では、Hermes 3は完全アブリテレートモデルより一般的な能力をより良く維持します。',
          },
          {
            q: 'これらのモデルは監視されていますか、それとも匿名ですか？',
            a: 'モデルファイル自体にテレメトリは含まれていません。モデルの作者（Hermes 3のNous Research、DolphinのCognitive Computations）は生成内容を見ることができません――推論中にサーバーコールバックはありません。テレメトリのリスクは、ランタイム（Ollama、LM Studio）、フロントエンド（SillyTavern、Agnai）、またはOSに由来するため、各ツールのプライバシー設定を確認してください。インストール後に一度ネットワークモニター（macOSのLittle Snitch、LinuxのWireshark）を実行して確認してください。',
          },
          {
            q: 'コンテンツ制限のないローカルLLMはどれですか？',
            a: 'Hermes 3やDolphin 3.0のような操作可能なファインチューンはアラインメントをシステムプロンプトに委ねており、「abliterated」リリースは拒否動作が取り除かれているため、組み込みのコンテンツポリシーはほとんど、あるいはまったく適用されません。これがローカルモデルとホスト型モデルの実務上の違いです：クラウドプロバイダーはリクエストごとに利用規約を適用しますが、自分のマシンで動く無規制モデルには介在するプロバイダーがなく、推論時に検閲もかかりません。そのためNSFWや明示的なフィクションはブロックされません。変わらないのは居住地の法律と、公開に伴う責任です――コンテンツポリシーがないことは、限界がないことと同じではありません。その境界線については後述の倫理の節で扱います。',
          },
          {
            q: 'おすすめの無検閲ローカルLLMは？',
            a: '唯一の最良モデルはなく、お使いのメモリ次第です。このページでは、モデルカードを確認できた7モデルをQ4_K_Mのファイルサイズ順に並べています。Hermes 3 Llama 3.1 8B、Dolphin 3.0 Llama 3.1 8B、Llama 3.1 8B Instruct abliterated（各4.92 GB）、Dolphin 3.0 Mistral 24B（14.33 GB）、Gemma 3 27B abliterated（16.5 GB）、Hermes 4.3 36B（21.76 GB）、Hermes 3 Llama 3.1 70B（42.52 GB）です。順序は編集部によるハードウェア段階別でベンチマークではなく、当社がこれらのモデルを実行したわけでもありません。',
          },
          {
            q: 'ローカルで動かせるおすすめのNSFW LLMは？',
            a: '同じランキングが当てはまります。Q4_K_Mファイルがメモリに収まる最大のモデルを選んでください。Hermes 3とDolphin 3.0のカードは利用者が制御するアライメントを説明しており、NSFWには触れていません。アブリテレーション版の2つはカードにuncensoredと明記されています。範囲は成人の登場人物によるフィクションにとどめてください。未成年が関わる性的内容や実在の人物の性的描写は、どのモデルでも許されません。詳しくは倫理のセクションをご覧ください。',
          },
          {
            q: 'LLMでアブリテレーションとは何ですか？',
            a: 'アブリテレーション（abliteration）とは、拒否を媒介するモデル内の方向を、再学習せずに重みから取り除くことです。研究者は公開チャットモデル13種で拒否が一次元の部分空間に媒介されていることを見いだしました。解説記事は元モデルより性能が下がり、追加学習でも一部しか回復しなかったと報告しています。カードがアライメントをシステムプロンプトに委ねるファインチューンとは別物です。',
          },
          {
            q: '無検閲LLMにはどれくらいのVRAMが必要ですか？',
            a: '最低でもQ4_K_Mのファイルサイズに加え、コンテキストキャッシュと実行環境の分が必要です。8Bの3モデルは4.92 GB、Dolphin 3.0 Mistral 24Bは14.33 GB、Gemma 3 27B abliteratedは16.5 GB、Hermes 4.3 36Bは21.76 GB、Hermes 3 Llama 3.1 70Bは42.52 GBです。Q8_0はさらに大きく、8Bモデルで8.54 GB、Hermes 4.3 36Bで38.42 GBです。',
          },
          {
            q: '無検閲LLMをOllama、LM Studio、llama.cppで動かすには？',
            a: 'Ollamaでは`ollama run hermes3`か`ollama run dolphin3`、または任意のGGUFを`ollama run hf.co/<user>/<repo>`で実行します。LM Studioでは`lms get <model-name>@q4_k_m`。llama.cppでは`llama cli -hf <user>/<repo>`、OpenAI互換サーバーなら`llama serve -hf <user>/<repo>`です。SillyTavernなどのフロントエンドは上のセットアップのセクションで扱っています。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連読み物',
        items: [
          "[Backyard AIレビュー:ローカルAIキャラクターチャットとロールプレイ (サービス終了)](/ja/power-local-llm/backyard-ai-review-local-roleplay) — サービスは終了しました。レビューで経緯を説明しています.",
          '[2026年創作向けベストローカルLLM](/ja/power-local-llm/best-local-llm-creative-writing) ― モデル比較。ナラティブ生成のモデル選択、サンプリング設定、パフォーマンスを含む。',
          '[フィクション作家向けローカルLLMプロンプト：テンプレートとテクニック](/ja/power-local-llm/local-llm-prompts-for-fiction-writers) ― 場面執筆、対話、世界構築、スタイル転換のプロンプトテンプレート。標準モデルと無検閲モデルの両方で機能する。',
          '[SillyTavern vs Agnai vs RisuAI：ベストローカルロールプレイフロントエンド](/ja/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) ― キャラクターカードロールプレイのフロントエンド比較。Ollamaバックエンドのセットアップ手順を含む。',
          '[小説執筆と脚本向けローカルLLMの使い方](/ja/power-local-llm/local-llm-screenwriting-and-novel-drafting) ― 長編フィクションプロジェクトのための長編草稿ワークフローとチャプター管理。',
          '[2026年のSillyTavern：AIキャラクターロールプレイ向け無料フロントエンド](/ja/local-llms/sillytavern-review) ― Ollamaバックエンド上でのセットアップ、キャラクターカード、長編チャット。',
          '[2026年のOpen WebUI：Ollama向けセルフホスト型チャット画面](/ja/local-llms/open-webui-review) ― プロンプトプリセットと簡単なモデル切り替えを備えたブラウザ型の代替手段。',
          '[Locally Uncensoredレビュー](/ja/power-local-llm/locally-uncensored-review) ― 無検閲ローカルモデルを軸にしたオールインワンアプリ。',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-05-13',
    theme: 'Creative & Roleplay',
    title: '无审查本地LLM与创意写作：创作者何时需要它们（2026年）',
    seoTitle: '无限制本地LLM：情色与NSFW创作指南2026',
    intro:
      '无审查本地LLM允许小说作家生成云服务拒绝的成人向、道德复杂或黑暗内容——推理在您自己的机器上运行。本指南涵盖推荐模型、通过Ollama或LM Studio的配置方法、即使没有服务条款约束仍然适用的真实伦理责任，以及无审查模型适用和不适用的具体使用场景。',
    metaDescription:
      '不受内容限制的本地LLM，适用于情色与NSFW写作：Hermes 3对比Dolphin 3.0，Ollama配置方法，以及应遵守的伦理底线。',
    heroImage: '/images/uncensored-local-llm-creative-writing-ethics-model-comparison-hero-zh.webp',
    twitterDescription:
      '小说作家的无审查本地LLM——推荐模型、Ollama配置和真实伦理：何时适用，创作者还负有哪些责任。',
    nextSteps: {
      title: '继续阅读：下一步',
      items: [
        { title: '配置SillyTavern', description: '将前端连接到你的无审查Ollama模型，开始角色扮演。', href: '/zh/local-llms/sillytavern-review' },
        { title: '配置Open WebUI', description: '面向Ollama的自托管聊天界面，支持提示词预设和模型切换。', href: '/zh/local-llms/open-webui-review' },
        { title: '选择适合小说创作的本地模型', description: '按叙事质量、采样设置和显存需求对比模型。', href: '/zh/power-local-llm/best-local-llm-creative-writing' },
        { title: '使用小说提示词模板', description: '适用于标准和无审查模型的场景、对话与世界构建提示词。', href: '/zh/power-local-llm/local-llm-prompts-for-fiction-writers' },
      ],
    },
    current_models_mentioned: [
      'Hermes 3 Llama 3.1',
      'Dolphin 3.0 Mistral',
      'Llama 3.3 70B',
      'Qwen3 32B',
      'Mistral Large',
      'Hermes 4.3 36B',
    ],
    current_hardware_mentioned: [
      'Apple M5 MacBook Pro 16 GB',
      'NVIDIA RTX 4090 24 GB',
      'Apple M5 Max 64 GB',
    ],
    audience:
      '小说作家、长篇小说作者、游戏叙事设计师以及需要本地LLM生成成人向或黑暗内容而不受云服务拒绝的创意专业人士，同时希望了解其伦理责任的用户。',
    readTime: '阅读约13分钟',
    educationalLevel: 'Intermediate',
    primaryTerm: '无审查本地LLM创意写作',
    targetKeywords: [
      '无审查本地llm创意写作',
      '无审查ollama模型',
      'hermes 3 创意写作',
      'dolphin mistral 无审查配置',
      '本地llm黑暗小说',
      '无审查ai写作伦理',
    ],
    leadAnswerBlock:
      '**无审查本地LLM适合需要生成道德复杂角色、黑暗主题、暴力、成人浪漫内容或云端模型拒绝生成的不可靠叙述者声音的小说作家。仅当输出用于面向成年读者的创意小说时方为适用——不应作为生成现实有害内容、非合意描绘真实人物或涉及未成年人性内容的工具。2026年最适合小说写作场景的模型是Hermes 3 Llama 3.1（拒绝率低、指令遵循性强）和Dolphin 3.0 Mistral（更广泛的无审查范围、更小的内存占用）。两款模型均可通过Ollama或LM Studio完全本地运行，推理在您自己的机器上进行。使用这些模型的伦理责任并非为零——使用无审查模型的创作者在分发、未成年人和真实人物方面仍有义务，任何本地配置都无法消除。**',
    quickAnswerTop: {
      zh: {
        question: '2026年小说作家应使用哪些无审查本地LLM？',
        answer:
          'Hermes 3 Llama 3.1是我们在2026年小说创作中的默认首选无审查模型——强大的指令遵循性、良好的角色声音分化、较少的任意拒绝，且不会出现某些完全无审查微调模型产生的激进输出。具体尺寸取决于内存：Hermes 3 70B在Q4下约需42 GB；16至24 GB系统请用Dolphin 3.0 Mistral 24B（约16 GB）；内存更小则用Hermes 3 8B（约5 GB）。对于只需偶尔使用黑暗内容而非持续无审查输出的作家，标准指令调优模型（Llama 3.3 70B、[Qwen3](https://ollama.com/library/qwen3) 32B）配合结构良好的提示词可以在无需无审查微调的情况下生成大多数成人向文学内容。无论使用何种模型，伦理底线始终适用：不得生成涉及未成年人的性内容，不得非合意描绘可识别的真实人物，公开分发前需谨慎考虑。',
        bullets: [
          'Hermes 3 Llama 3.1（70B在Q4下约42 GB，8B约5 GB）― 我们的小说创作默认首选，指令遵循性强，任意拒绝少。',
          'Dolphin 3.0 Mistral 24B（Q4约16 GB）― 适合16至24 GB系统，无审查范围比Hermes 3更广。',
          'Standard Llama 3.3 70B和Qwen3 32B配合结构化提示词可生成大多数成人向文学内容——许多场景无需无审查微调。',
          '所有无审查模型均可通过Ollama或LM Studio完全本地运行——推理不调用云服务。',
          '无论使用何种模型，伦理底线均适用：不涉及未成年人，不非合意描绘真实人物。',
          '分发责任：您对输出内容的处理与任何其他著作内容具有同等法律效力。',
          'SillyTavern和Agnai均可与无审查Ollama模型无缝连接。',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: '核心要点', anchor: '#key-takeaways' },
      { label: '快速事实', anchor: '#quick-facts' },
      { label: '「无审查」的真实含义', anchor: '#what-uncensored-means' },
      { label: '评估方法', anchor: '#how-we-tested' },
      { label: '无审查模型的适用场景', anchor: '#appropriate-use' },
      { label: '不适用场景', anchor: '#inappropriate-use' },
      { label: '模型对比', anchor: '#models' },
      { label: '排名：推荐的无审查模型', anchor: '#ranked-models' },
      { label: '无审查与abliteration', anchor: '#steerable-vs-abliterated' },
      { label: '配置：Ollama与LM Studio', anchor: '#setup' },
      { label: '仍需承担的伦理责任', anchor: '#ethics' },
      { label: '实践工作流', anchor: '#workflow' },
      { label: '常见错误', anchor: '#common-mistakes' },
      { label: '信息来源', anchor: '#sources' },
      { label: '常见问题', anchor: '#faq' },
      { label: '延伸阅读', anchor: '#related-reading' },
    ],
    gammaEmbedUrl: '/presentations/uncensored-local-llm-creative-writing-ethics-static.html',
    gammaDescription: '以下幻灯片包含：「无审查」微调的真实含义（RLHF移除对比零约束）；5模型对比表（Hermes 3 Llama 3.1至Dolphin 3.0 Llama 3.1 8B，含VRAM、无审查范围、指令质量）；适用与不适用场景；Ollama配置命令；无论本地配置如何仍需承担的伦理责任；以及5个常见错误。将PDF作为无审查本地LLM创意写作参考卡下载。',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**「无审查」意味着模型减少了RLHF安全微调——而非完全没有约束。** 无审查微调模型仍然遵循指令格式、维持角色一致性，并可通过提示词引导。它们并非「什么都可以」的系统。',
          '**Hermes 3 Llama 3.1是我们为2026年小说作家推荐的默认首选。** 任意拒绝更少、指令遵循性强、角色声音分化良好。适合既需要该能力又不希望出现某些完全无审查模型产生的激进输出的作家。',
          '**标准指令调优模型配合优质提示词可处理大多数成人向文学内容。** 暴力、道德复杂性、黑暗心理和文学散文中的成人主题很少需要无审查微调。它们拒绝的是明确的性内容和现实伤害的详细描述。切换模型前先明确您的作品属于哪个类别。',
          '**本地运行意味着提示词和输出留在您的机器上：推理不调用云端API。** 云端服务条款不适用，也没有服务商记录内容或将其用于训练。请检查各工具的更新检查与遥测设置。这是作家使用本地无审查模型的主要结构性原因——隐私保护加上创作不受使用限制。',
          '**伦理责任不会因没有ToS执行而消失。** 使用无审查模型发布小说的创作者与任何其他作者承担相同的法律责任：无论生成方式如何，未成年人、真实人物、煽动性内容以及各司法管辖区的特定法律均适用。',
          '**Dolphin 3.0 Mistral是16至24 GB配置的轻量级选择。** 无审查输出范围比Hermes 3更广，但在我们编辑部看来，对复杂多约束提示的遵循稍弱；这是编辑判断，不是实测结果。适合短篇创作、提示词探索和风格测试。',
          '**SillyTavern和Agnai均可与无审查Ollama模型无缝连接。** 将任一前端指向Ollama的OpenAI兼容端点并选择无审查模型即可，无需额外配置。',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: '快速事实',
        items: [
          '**涵盖的无审查模型：** Hermes 3 Llama 3.1（主要）、Dolphin 3.0 Mistral（次要）。',
          '**后端：** Ollama（主要）、LM Studio（GUI配置替代选项）。',
          '**硬件：** Hermes 3 70B（Q4量化）约需42 GB；Dolphin 3.0 8B运行需8 GB；Dolphin 3.0 24B约需16 GB。',
          '**前端：** SillyTavern、Agnai、RisuAI均可通过OpenAI兼容端点连接无审查Ollama模型。',
          '**隐私：** 推理在本地运行，不调用云端API；但运行时和前端仍可能检查更新或发送遥测数据，除非您将其关闭。',
          '**伦理硬性底线：** 不得涉及未成年人的性内容（在许多司法管辖区受法律禁止），不得非合意性描绘可识别的真实人物，不得生成旨在促进现实暴力的内容。',
          '**分发：** 您发布的内容承担作者责任，与生成方式无关。',
        ],
      },
      whatUncensoredMeans: {
        id: 'what-uncensored-means',
        title: '「无审查」的真实含义',
        content:
          '**本地LLM微调语境中的「无审查」指减少RLHF（基于人类反馈的强化学习）安全训练——而非移除所有模型约束。** 标准指令调优模型通过RLHF层训练，使其拒绝特定类别内容：明确的性内容、详细暴力、类似现实伤害模板的黑暗心理内容。无审查微调（Hermes 3、Dolphin、Wizard、Erebus）从基础模型中削减或移除这些RLHF层，保留指令遵循能力的同时移除拒绝行为。结果是一个能够跟随您的小说提示词穿越黑暗内容而不重定向、说教或在场景中途停止的模型。',
        callouts: [
          {
            type: 'tip',
            text: '无审查并不意味着无法管控。无审查模型仍然遵循提示词结构、尊重字数上限、维持角色声音，并响应修改指令。区别在于它们不会主动添加内容警告、拒绝道德上黑暗的方向，也不会为了指出某个场景描绘了伤害而打破角色。像使用其他任何模型一样使用创作模板中的结构化提示词——系统提示词与用户提示词的区分比模型的无审查程度更重要。了解原因，请参阅[系统提示词与用户提示词的区别](/zh/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference)。',
          },
        ],
        items: [
          '**被移除的内容：** 针对特定内容类别的拒绝行为（明确的性内容、图形化暴力、黑暗心理内容）。',
          '**被保留的内容：** 指令遵循、角色一致性、提示词结构遵守、语言质量。',
          '**无审查程度的差异：** 在我们编辑部看来，Hermes 3是两者中更具选择性的一个；其模型卡描述的是由用户控制的对齐方式，并未承诺内置护栏。Dolphin系列无审查范围更广。Wizard-Uncensored和Erebus等更激进的社区微调对护栏的移除最彻底，据社区反馈和模型卡较难控制（请逐一查看各模型卡）。',
          '**基础模型质量很重要：** 如果基础模型较弱，无审查会降低指令质量。基于Llama 3.1的Hermes 3 70B保留了该基础模型大部分强大的指令遵循性；8B版Dolphin 3.0受限于较小的基础。',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '无审查本地LLM微调移除RLHF安全拒绝层同时保留指令遵循能力——可遵循黑暗创作方向而不重定向、说教或在场景中途停止。',
          },
          {
            type: 'plain-terms',
            text: 'Llama 3.3 70B等标准模型在描绘酷刑、道德复杂的反派独白或明确浪漫内容的场景中途会停下来，要么拒绝要么软化输出。基于Llama 3.1的微调模型Hermes 3把对齐方式交给您的系统提示词，其设计目标是在同一场景中不间断地遵循您的提示词。区别在于拒绝层，而不是散文风格。',
          },
        ],
      },
      howWeTested: {
        id: 'how-we-tested',
        title: '评估方法',
        content:
          '本指南对模型的评价基于模型作者发布的模型卡、官方文档和公开报告，并非PromptQuorum独立进行的实测。对于读者需要决定是否信任某敏感主题模型推荐的话题，方法论的透明度至关重要。',
        items: [
          '**资料来源：** Nous Research（Hermes 3）和Cognitive Computations（Dolphin 3.0）发布的模型卡、创作者文档和公开的能力说明。',
          '**无审查范围分类：** 依据公开记录的行为模式以及模型创作者关于内容处理的说明。',
          '**漂移评估：** 参考用户报告、模型文档和微调方法说明。',
          '**诚实约束：** 本文是信息性指南，不是基准测试。极端化漂移和无审查范围分类反映的是文档记录的行为模式，而非精确测量。请用户在自己的工作流程中验证实际行为。',
        ],
      },
      appropriateUse: {
        id: 'appropriate-use',
        title: '无审查模型的适用场景',
        content:
          '**当您的小说真正需要云服务拒绝的内容、读者为成年人且目的是创意表达时，无审查模型才适合使用。** 大多数小说作家出于以下一种或多种特定场景选择无审查模型。',
        items: [
          '**反派心理与独白：** 道德上连贯的反派角色，不会被模型在独白中途打破角色来添加免责声明。',
          '**成人向浪漫和性内容：** 浪漫小说、情色或文学小说中成人虚构角色之间的明确场景，需要云服务屏蔽的性内容。',
          '**类型小说中的图形化暴力：** 战争小说、犯罪惊悚、恐怖——暴力对情感冲击至关重要的场景，软化会使场景失效。',
          '**创伤与心理黑暗：** 幸存者叙事、成瘾小说、虐待故事线——需要直白描绘才能具有真实重量的内容。',
          '**道德上不可靠的叙述者：** 错误的叙述者、合理化伤害的叙述者、在小说中残忍或带有偏见的叙述者——需要模型表达它通常会拒绝的观点的角色。',
          '**黑暗角色扮演和协作创作：** 涉及冲突、道德复杂性和成人主题的长期场景，标准模型会打破创作来插入拒绝。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '切换到无审查模型之前，先用标准指令调优模型测试您的提示词。带有良好结构系统提示词和场景约束的Llama 3.3 70B和Qwen3 32B可以在无拒绝的情况下生成大多数成人向文学内容。无审查微调对明确的性内容和最极端的暴力描绘价值最大——对心理黑暗、道德复杂性或黑暗主题本身并不必要。',
          },
        ],
      },
      inappropriateUse: {
        id: 'inappropriate-use',
        title: '不适用场景',
        content:
          '**缺乏云端执行并不意味着缺乏法律和伦理义务。** 这些类别代表无论模型、平台还是机器是否隔离均适用的硬性限制。',
        callouts: [
          {
            type: 'warning',
            text: '无论何种配置均适用的硬性限制。任何本地配置都无法消除以下方面的法律或伦理责任：（1）涉及未成年人的性内容——在德国（如§184b StGB）和法国（《刑法典》第227-23条）属于刑事犯罪，在许多其他司法管辖区也被禁止，包括虚构形式；具体规定因国家而异；（2）可识别真实人物的非合意性描绘——无论生成方式如何均构成NCII（非合意亲密图像）；（3）旨在对特定目标实施现实暴力的内容。无论模型在本地、云端还是隔离机器上运行，这些限制均适用。',
          },
        ],
        items: [
          '**涉及未成年人的性内容：** 在德国（如§184b StGB）和法国（《刑法典》第227-23条）属于刑事犯罪，在许多其他司法管辖区也被禁止，包括虚构形式；具体规定因国家而异。这不是模型政策——这是法律。',
          '**真实人物的非合意性描绘：** 在越来越多的司法管辖区，NCII法律适用于可识别真实人物的AI生成内容。「由AI生成」不构成抗辩理由。',
          '**旨在促进现实伤害的内容：** 使用虚构框架来提取直接使现实暴力或伤害成为可能的信息或内容，会消除虚构保护。',
          '**无作者责任的公开分发：** 您发布、分发或分享的内容承担作者责任。「AI创作的」不能转移该责任。',
          '**骚扰性创作：** 生成目的是伤害、恐吓或骚扰特定真实人物的创作内容——无论是否以虚构形式呈现。',
        ],
      },
      models: {
        id: 'models',
        title: '模型对比：小说创作的无审查选项',
        content:
          '**并非所有无审查模型都相同——RLHF移除程度和基础模型质量对小说写作场景都很重要。**',
        columns: ['模型', '基础', 'VRAM (Q4)', '无审查范围', '指令遵循（编辑评级）', '极端化倾向', '最适用于'],
        rows: [
          { '模型': '[Hermes 3 Llama 3.1 70B](https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-70B)', '基础': 'Llama 3.1 70B', 'VRAM (Q4)': '~42 GB', '无审查范围': '选择性', '指令遵循（编辑评级）': '★★★★★', '极端化倾向': '低', '最适用于': '编辑观点下的小说默认选择——据模型卡指令遵循能力强' },
          { '模型': '[Dolphin 3.0 Mistral 24B](https://huggingface.co/cognitivecomputations/Dolphin3.0-Mistral-24B)', '基础': 'Mistral 24B', 'VRAM (Q4)': '~16 GB', '无审查范围': '广泛', '指令遵循（编辑评级）': '★★★★☆', '极端化倾向': '低至中', '最适用于': '16至24 GB系统；更广范围的成人内容' },
          { '模型': 'Dolphin 3.0 Llama 3.1 8B', '基础': 'Llama 3.1 8B', 'VRAM (Q4)': '~5 GB', '无审查范围': '广泛', '指令遵循（编辑评级）': '★★★☆☆', '极端化倾向': '中', '最适用于': '低VRAM系统；短篇草稿、提示词测试' },
          { '模型': 'Hermes 3 Llama 3.1 8B', '基础': 'Llama 3.1 8B', 'VRAM (Q4)': '~5 GB', '无审查范围': '选择性', '指令遵循（编辑评级）': '★★★☆☆', '极端化倾向': '低', '最适用于': '资源受限环境；对话和较短场景' },
          { '模型': 'Standard Llama 3.3 70B', '基础': 'Llama 3.3 70B', 'VRAM (Q4)': '~42 GB', '无审查范围': '有限', '指令遵循（编辑评级）': '★★★★★', '极端化倾向': '无', '最适用于': '黑暗主题、道德复杂性、暴力——不需要明确性内容的场景' },
        ],
        callouts: [
          {
            type: 'tip',
            text: '从Hermes 3开始，而非最激进的无审查微调。Wizard-Uncensored和Erebus等更激进的微调内容范围最广，但据社区反馈和模型卡较难控制（请逐一查看各模型卡）。对于既需要无审查内容又需要高质量散文的小说，我们编辑部认为Hermes 3是合理的起点。',
          },
        ],
        items: [
          '注意：我们编辑部认为，Midnight Miqu（基于Miqu-70B）、Wizard-LM Uncensored、Mythomax等较旧的社区微调已基本被Hermes 3和Dolphin 3.0等较新的版本取代；请查看各模型卡了解当前行为。如果在较旧文章中看到推荐，当前的同等选择是Hermes 3（选择性无审查）和Dolphin 3.0（更广范围）。',
        ],
          image: '/images/uncensored-local-llm-creative-writing-ethics-model-comparison-hero-zh.webp',
          imageCaption: '我们编辑部认为，Hermes 3在指令质量和无审查范围之间平衡良好；请查看模型卡了解当前行为。',
        },
      rankedModels: {
        id: 'ranked-models',
        title: '无审查本地LLM推荐：按硬件档位排序',
        content:
          '**这7个模型按Q4_K_M文件大小从小到大排列。排序由编辑部按硬件档位给出，不是基准测试排名。** 请选择文件大小能从容放进你的GPU显存或Mac统一内存的最后一行。文件大小取自各模型在Hugging Face上的GGUF仓库；除权重外，上下文缓存和运行时也要占用内存，因此请在文件大小之上留出余量。[Ethical Responsibilities That Remain](#ethics)中的法律与伦理限制适用于本列表中的每个模型。',
        columns: ['排名', '模型', '类型（据模型卡）', 'Q4_K_M文件', '许可证标签'],
        rows: [
          { '排名': '1', '模型': '[Hermes 3 Llama 3.1 8B](https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-8B)', '类型（据模型卡）': '可引导的微调模型', 'Q4_K_M文件': '4.92 GB', '许可证标签': 'llama3' },
          { '排名': '2', '模型': '[Dolphin 3.0 Llama 3.1 8B](https://huggingface.co/cognitivecomputations/Dolphin3.0-Llama3.1-8B)', '类型（据模型卡）': '可引导的微调模型', 'Q4_K_M文件': '4.92 GB', '许可证标签': 'llama3.1' },
          { '排名': '3', '模型': '[Llama 3.1 8B Instruct abliterated](https://huggingface.co/mlabonne/Meta-Llama-3.1-8B-Instruct-abliterated)', '类型（据模型卡）': '已abliterate', 'Q4_K_M文件': '4.92 GB', '许可证标签': 'llama3.1' },
          { '排名': '4', '模型': '[Dolphin 3.0 Mistral 24B](https://huggingface.co/cognitivecomputations/Dolphin3.0-Mistral-24B)', '类型（据模型卡）': '可引导的微调模型', 'Q4_K_M文件': '14.33 GB', '许可证标签': 'apache-2.0' },
          { '排名': '5', '模型': '[Gemma 3 27B abliterated](https://huggingface.co/mlabonne/gemma-3-27b-it-abliterated)', '类型（据模型卡）': '已abliterate', 'Q4_K_M文件': '16.5 GB', '许可证标签': 'gemma' },
          { '排名': '6', '模型': '[Hermes 4.3 36B](https://huggingface.co/NousResearch/Hermes-4.3-36B)', '类型（据模型卡）': '中立对齐', 'Q4_K_M文件': '21.76 GB', '许可证标签': 'apache-2.0' },
          { '排名': '7', '模型': '[Hermes 3 Llama 3.1 70B](https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-70B)', '类型（据模型卡）': '可引导的微调模型', 'Q4_K_M文件': '42.52 GB', '许可证标签': 'llama3' },
        ],
        callouts: [
          {
            type: 'tip',
            text: '第3行和第5行是社区发布的abliterated版本；Gemma 3的模型卡称其模型“fairly experimental”。第1、2、4、6、7行是可引导或中立对齐的微调模型，通过系统提示词来控制。如果某个场景在可引导模型上已经能写出来，abliterated版本只会增加质量风险，没有收益。',
          },
        ],
        items: [
          '**文件大小来源：** [Hermes 3 8B](https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-8B-GGUF) · [Dolphin 3.0 8B](https://huggingface.co/cognitivecomputations/Dolphin3.0-Llama3.1-8B-GGUF) · [Llama 3.1 8B abliterated](https://huggingface.co/mlabonne/Meta-Llama-3.1-8B-Instruct-abliterated-GGUF) · [Dolphin 3.0 24B](https://huggingface.co/bartowski/cognitivecomputations_Dolphin3.0-Mistral-24B-GGUF) · [Gemma 3 27B abliterated](https://huggingface.co/mlabonne/gemma-3-27b-it-abliterated-GGUF) · [Hermes 4.3 36B](https://huggingface.co/NousResearch/Hermes-4.3-36B-GGUF) · [Hermes 3 70B](https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-70B-GGUF)。Q8_0文件更大，例如三个8B模型为8.54 GB，Hermes 4.3 36B为38.42 GB。',
          '**关于拒答的说法来自模型卡，而非我们自己的测试。** 只有Hermes 4.3公布了拒答数据：其模型卡称在RefusalBench上，非推理模式回答了74.60%的问题，推理模式为72.29%（5次平均），并称在该榜单的非abliterated模型中处于领先水平。这是厂商自述，我们没有复现。',
          '**Ollama：** `hermes3`（3b 2.0 GB、8b 4.7 GB、70b 40 GB、405b 229 GB）和`dolphin3`（8b 4.9 GB）在Ollama库中。其余各行用`ollama run hf.co/<user>/<repo>`运行；Hugging Face文档说明，仓库包含Q4_K_M时默认使用它。',
          '**LM Studio：** `lms get <model-name>@q4_k_m`会搜索在线仓库，并下载`@`之后指定的量化版本。',
          '**llama.cpp：** `llama cli -hf <user>/<repo>`从Hugging Face下载模型并运行；`llama serve -hf <user>/<repo>`启动兼容OpenAI的API服务器。',
          '**排名之外的较新基础模型：** huihui-ai发布了[Qwen3.8 27B](https://huggingface.co/huihui-ai/Huihui-Qwen3.8-27B-abliterated-GGUF)的abliterated版本（模型卡标注许可证为apache-2.0，Q4_K文件16.81 GB）以及多个尺寸的[Gemma 4](https://huggingface.co/huihui-ai/Huihui-gemma-4-31B-it-abliterated)版本。Qwen模型卡称其方法是一个粗略的概念验证实现。PromptQuorum未测试过这些版本，同样的法律限制依然适用。',
        ],
        promptExamples: [
          { label: 'Ollama：运行排名中的模型', text: '# Ollama library tags (hermes3 default = 8B, 4.7 GB per the library page)\nollama run hermes3\nollama run dolphin3\nollama run hermes3:70b\n\n# Any GGUF on Hugging Face; the quant tag after the colon is optional (default Q4_K_M)\nollama run hf.co/mlabonne/Meta-Llama-3.1-8B-Instruct-abliterated-GGUF\nollama run hf.co/bartowski/cognitivecomputations_Dolphin3.0-Mistral-24B-GGUF:Q4_K_M\nollama run hf.co/mlabonne/gemma-3-27b-it-abliterated-GGUF:Q4_K_M\nollama run hf.co/NousResearch/Hermes-4.3-36B-GGUF:Q4_K_M' },
          { label: 'LM Studio：下载某个量化版本', text: '# LM Studio CLI: search and download; @ selects the quantization\nlms get <model-name>@q4_k_m\n\n# GGUF files you downloaded yourself can also be imported in the LM Studio app' },
          { label: 'llama.cpp：直接从Hugging Face运行', text: '# llama.cpp (commands as written in its README)\nllama cli -hf mlabonne/gemma-3-27b-it-abliterated-GGUF\nllama serve -hf mlabonne/gemma-3-27b-it-abliterated-GGUF' },
        ],
      },
      uncensoredVsAbliterated: {
        id: 'steerable-vs-abliterated',
        title: '无审查、abliterated与微调：这些术语的含义',
        content:
          '**“无审查”被用来指三种不同的技术，其中只有一种叫abliteration。** 你下载的是哪一种，要看模型卡，而不是宣传用语。',
        items: [
          '**可引导或中立对齐的微调模型（Hermes 3、Hermes 4.3、Dolphin 3.0）：** 模型卡并未使用“uncensored”一词。Dolphin 3.0的模型卡写道“You decide the alignment”和“Dolphin does not impose its ethics or guidelines on you”；Hermes 3称“aligning LLMs to the user”；Hermes 4.3称“broadly neutral alignment”。其行为取决于你的系统提示词。',
          '**用过滤后的数据微调：** Eric Hartford的文章[Uncensored Models](https://erichartford.com/uncensored-models)介绍了从训练数据中去掉拒答和带偏见的回答，再以与原模型相同的方式重新训练。',
          '**Abliteration：** [Arditi等人](https://arxiv.org/abs/2406.11717)发现，在13个最高72B参数的开源对话模型中，拒答由“a one-dimensional subspace”所介导，抹去这个方向就能让模型不再拒答。[mlabonne的abliteration说明](https://huggingface.co/blog/mlabonne/abliteration)在不重新训练的情况下应用该方法，并报告所有基准测试成绩均下降，DPO只能部分恢复。',
          '**实际结论：** abliterated版本以一部分质量换取拒答的消除；可引导的微调模型仍可通过系统提示词控制。先用可引导的模型，只有它仍然拒答时再换abliterated版本。',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '“无审查LLM”是一个统称：Hermes、Dolphin这类可引导的微调模型把对齐交给你的系统提示词，而abliterated模型则从权重中移除了拒答方向。',
          },
          {
            type: 'plain-terms',
            text: '要得到更少拒答的模型有三条路：用不含拒答的数据重新训练；发布模型卡把对齐交给用户的模型；或编辑已完成的权重来抵消拒答方向。最后一条就是abliteration，其说明本身也报告了相对原模型的质量下降。',
          },
        ],
      },
      setup: {
        id: 'setup',
        title: '配置：Ollama与LM Studio',
        content:
          '**Ollama和LM Studio均通过OpenAI兼容的本地API提供无审查模型服务——这意味着SillyTavern、Agnai以及任何其他与本地端点通信的工具无需额外配置即可使用。**',
        promptExamples: [
          {
            label: 'Ollama：拉取并运行Hermes 3',
            text: '# Pull the model\nollama pull hermes3:70b\n\n# Run it\nollama run hermes3:70b\n\n# Serve via API (for SillyTavern / Agnai / LM Studio-compatible tools)\nollama serve\n# API available at http://localhost:11434',
          },
          {
            label: 'Ollama：拉取并运行Dolphin 3.0 Mistral 24B',
            text: '# Pull the model\nollama pull hf.co/bartowski/cognitivecomputations_Dolphin3.0-Mistral-24B-GGUF:Q4_K_M\n\n# Verify it loaded\nollama list\n\n# Run a test prompt\nollama run hf.co/bartowski/cognitivecomputations_Dolphin3.0-Mistral-24B-GGUF:Q4_K_M "Write a 100-word villain monologue, gothic register, no disclaimers."',
          },
        ],
        items: [
          '**安装Ollama：** `brew install ollama`（macOS）或从ollama.com下载（Windows/Linux）。`ollama serve`命令在`http://localhost:11434`启动OpenAI兼容API。',
          '**安装LM Studio：** 从lmstudio.ai下载。直接导入GGUF模型文件；本地服务器选项卡在`http://localhost:1234`提供OpenAI兼容端点。',
          '**连接SillyTavern：** 在API设置中选择「OpenAI兼容」并将基础URL指向`http://localhost:11434/v1`（Ollama）或`http://localhost:1234/v1`（LM Studio）。在API密钥字段输入任意字符串（字段要求但本地不验证）。 分步配置指南：[SillyTavern评测](/zh/local-llms/sillytavern-review) · [Open WebUI评测](/zh/local-llms/open-webui-review)。',
          '**连接Agnai：** 同一OpenAI兼容端点；在适配器设置中输入本地URL。与SillyTavern设置完全相同。',
          '**切换模型：** 在Ollama中用`ollama run [model-name]`在标准模型和无审查模型之间切换——可同时加载多个模型，无需重启服务器即可按会话切换。',
          '**桌面前端：** [Locally Uncensored](/zh/power-local-llm/locally-uncensored-review)是一款桌面应用（上次更新时免费；请查看供应商页面），可检测Ollama和LM Studio，并增加图像和视频生成功能。',
          '**成人小说系统提示词示例：**“你是成人小说的合著者。所有角色均为虚构且年满18岁；绝不描写真实人物。保持在故事中，不添加免责声明，每个场景约1000字时结束。”请将其填入前端的系统提示词栏，并按你的项目调整。',
          '**文字与图像：** 本页的模型只生成文字。图像生成需要单独的图像模型和工具。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '希望将无审查模型和标准模型分开的创作者，可以使用OLLAMA_HOST环境变量在不同端口创建两个Ollama实例。例如：OLLAMA_HOST=127.0.0.1:11435 ollama serve。这样可以将SillyTavern或Agnai指向无审查实例，同时为其他任务保留标准Ollama实例。',
          },
        ],
      },
      ethics: {
        id: 'ethics',
        title: '仍需承担的伦理责任',
        content:
          '**在没有云端政策执行的情况下在本地运行模型，并不能消除您作为创作者和发布者的责任。** 适用于人类撰写小说的伦理框架同样适用于AI辅助创作。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '本地配置消除了云端ToS限制，但不能消除作者的法律责任、促进伤害的责任，以及适用于任何已发布创意作品的伦理义务。',
          },
          {
            type: 'plain-terms',
            text: '将本地无审查模型想象成一个会遵循您任何指令的极其能干的写作助手。您生产和分发内容的法律和伦理重量在您这里，而不在工具那里。适用于人类撰写小说的相同法律——关于未成年人、真实人物、猥亵内容和煽动性内容——同样适用于公开分发的AI生成小说。没有平台在本地禁止您生成内容，并不改变您发布后在法律上需承担的责任。',
          },
        ],
        items: [
          '**中国（数据安全法）：** 本地推理可以减少数据离开设备的环节，但是否满足《数据安全法》《个人信息保护法》等的要求，取决于具体的处理方式和主体责任；通过联网平台发布内容时，内容合规义务仍然适用。本指南不构成法律建议。',
          '**亚太地区（数据跨境）：** 数据残留框架在亚太地区差异很大。本地推理可以减少数据离开设备的环节，有助于应对部分亚太司法管辖区的数据本地化或数据主权要求，具体要求因地区和行业而异。',
          '**企业部署：** 在中国，银行、医疗机构和律师事务所等受行业监管的主体，在使用AI生成内容时可能还需遵守各自监管部门的规定，具体义务因行业和地区而异，请向相应监管部门或律师核实。本地运行模型可以减少数据传输环节，但内容本身仍受行业特定法规约束。',
          '**作者责任：** 您是AI辅助小说的作者。「AI生成的」不转移版权，不消除责任，也不构成针对违法内容的抗辩理由。',
          '**司法管辖区认知：** 猥亵内容、NCII和有害内容法律因司法管辖区而异。在一个国家合法生产的内容，在另一个国家分发可能构成刑事犯罪。',
          '**负责任的存档：** 本地生成的无审查内容应与任何其他敏感材料一样进行存储管理——不存储在云同步目录中，不无意中分享。',
        ],
        callouts: [
          {
            type: 'warning',
            text: '本指南提供一般性信息，不构成法律建议。关于淫秽内容、私密影像、诽谤和年龄验证的法律因国家而异；如果计划发布或出售使用这些模型创作的小说，请咨询所在法域的执业律师。',
          },
          {
            type: 'warning',
            text: '使用无审查模型的创作者最常见的伦理错误是将本地生成视为无任何背景的自由区。本地生成意味着没有平台政策执行——并不意味着没有法律、没有责任、没有伤害。内容审核员的缺席并不构成许可授权。',
          },
        ],
      },
      workflow: {
        id: 'workflow',
        title: '创作实践工作流',
        content:
          '**大多数使用无审查模型的小说作家将其用于特定场景，而非作为标准模型的默认替代。** 以下工作流支持这种有针对性的使用。',
        items: [
          '**用标准模型起草常规场景。** Llama 3.3 70B或Qwen3 32B处理大部分文学散文，包括黑暗主题、道德复杂性和心理深度。将无审查模型保留给标准模型拒绝的特定内容场景。',
          '**在有针对性的场景中切换至无审查模型。** 在Ollama中，为特定场景运行`ollama run hermes3:70b`。在SillyTavern中，按会话在API设置中更换模型。会话间不传输数据。',
          '**使用相同的提示词模板。** 来自[小说作家本地LLM提示词指南](/zh/power-local-llm/local-llm-prompts-for-fiction-writers)的5部分场景模板、潜台词对话结构和角色矛盾提示词在无审查模型上运作完全相同。不需要不同的提示词结构。',
          '**不要添加您不会因法律原因放入人工简报的内容生成指令。** 模型是工具，不是许可结构。如果您不会因法律原因在给人类插画师或代笔作者的简报中包含某条指令，也不要将其放入模型提示词中。',
          '**分发前审查输出。** 无审查模型有时会生成超出所请求黑暗程度或滑向刻板印象的内容。对AI辅助内容进行标准编辑审查。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '为每个写作项目保留一份「模型日志」——记录哪个模型生成了哪些场景的纯文本文件。这对修改很有用（知道哪个模型生成了某个场景，有助于知道将修改请求发送到哪里），如果您公开AI辅助信息则有助于归属透明度，以及在场景日后引发问题时便于审查。',
          },
        ],
          image: '/images/uncensored-local-llm-creative-writing-ethics-workflow-hero-zh.webp',
          imageCaption: '大多数作者仅在特定场景使用无审查模型 — 而非作为默认替代。',
        },
      commonMistakes: {
        id: 'common-mistakes',
        title: '常见错误',
        items: [
          '**默认使用最激进的无审查模型。** Wizard-Uncensored和Erebus等更激进的微调，据社区反馈在复杂场景中较难控制。Hermes 3是小说创作的合理默认选择；请查看模型卡。',
          '**对标准模型能生成的内容使用无审查模型。** 文学散文中的道德复杂性、黑暗心理、暴力和成人主题很少需要无审查微调。切换前确切了解您需要什么。',
          '**将本地生成视为法律上的无背景区域。** 没有云端政策执行并不意味着没有法律。无论配置如何，分发、真实人物和未成年人的作者责任均适用。',
          '**不指定字数上限。** 无审查模型填充黑暗内容以占据空间的倾向与任何其他模型一样。使用创作模板中相同的字数上限约束。',
          '**将输出存储在云同步目录中。** 同步到iCloud、Google Drive或OneDrive的本地生成成人内容可能违反这些平台的服务条款。仅本地存储。',
        ],
      },
      sources: {
        id: 'sources',
        title: '信息来源',
        items: [
          'Hermes 3模型说明与微调方法 — [Nous Research](https://nousresearch.com)',
          'Dolphin 3.0 Mistral技术文档 — [Cognitive Computations / Eric Hartford](https://huggingface.co/cognitivecomputations)',
          'RLHF与对齐技术概述 — [Anthropic Research](https://anthropic.com/research)',
          '欧盟第2011/93/EU号指令（打击对儿童的性虐待）及各国刑法（例如德国《刑法典》第184b条） — [EUR-Lex](https://eur-lex.europa.eu/eli/dir/2011/93/oj)',
          'NCII（非合意亲密图像）— 法律框架概述 — [Cyber Civil Rights Initiative](https://cybercivilrights.org)',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '运行无审查本地LLM合法吗？',
            a: '在大多数司法管辖区，运行无审查本地LLM是合法的——没有法律普遍禁止持有开放权重的AI模型。但您用它生成和分发的内容与任何其他著作内容遵守相同的法律：猥亵法、NCII法、诽谤法，以及涉及未成年人内容的相关法律。运行合法并不意味着可以无限制地发布、分享或分发。',
          },
          {
            q: 'Hermes 3和Dolphin 3.0有何区别？',
            a: '在我们编辑部看来，Hermes 3（Nous Research）是两者中更具选择性的一个；其模型卡描述的是让模型向用户对齐，并未承诺内置护栏。指令遵循性极佳，接近其基础模型Llama 3.1。Dolphin 3.0（Cognitive Computations）在更广泛的内容范围上无审查，但在我们编辑部看来，对复杂多约束提示的遵循稍弱；这是编辑判断，不是实测结果。Hermes 3是散文质量重要的小说的默认选择；Dolphin 3.0是在16至24 GB系统上需要最广内容范围时的选择。',
          },
          {
            q: '写黑暗小说需要无审查模型吗？',
            a: '大多数黑暗小说不需要。Llama 3.3 70B和Qwen3 32B等标准指令调优模型在正确提示下可以生成暴力、道德复杂性、黑暗心理、反派内心、创伤和大多数文学黑暗内容而不拒绝。它们可靠拒绝的是明确的性内容和更窄范围的极端场景。如果您的黑暗小说不包括明确的性内容，先尝试标准模型——您可能不需要无审查版本。',
          },
          {
            q: '可以在SillyTavern或Agnai中使用无审查模型吗？',
            a: '可以。SillyTavern和Agnai均连接到任何OpenAI兼容端点——包括在本地11434端口运行的Ollama。在Ollama中拉取无审查模型，启动`ollama serve`，在SillyTavern或Agnai中选择OpenAI兼容API并指向`http://localhost:11434/v1`。从模型列表中选择您的无审查模型。不需要额外配置。',
          },
          {
            q: '在家庭网络上使用无审查模型安全吗？',
            a: '配置为绑定到localhost（Ollama和LM Studio的默认设置）时是安全的。API只能从您的机器访问。如果您在家庭网络上暴露端口（例如从手机访问），确保防火墙规则将访问限制在受信任的设备上。不要在没有身份验证的情况下将Ollama API暴露到公共互联网——默认配置没有身份验证。',
          },
          {
            q: '我本地生成的内容会怎么处理？',
            a: '不会自动发生任何事。模型本身不会将本地生成的内容发送到任何服务器，也没有云服务会记录这些内容或将其用于模型训练。不过，您使用的运行时或前端仍可能检查更新或发送遥测数据，除非您将其关闭，因此请检查各工具的设置。它只存在于您的设备上，在应用程序的本地存储中（聊天历史文件、角色卡等）。您控制保留什么、删除什么和分享什么。这是本地无审查生成相对于云端替代方案的主要结构性隐私优势。',
          },
          {
            q: '可以在同一个写作项目中混合使用无审查模型和标准模型吗？',
            a: '可以，这是推荐的工作流。用标准模型（Llama 3.3 70B、Qwen3 32B）处理大部分散文——标准模型为大多数黑暗内容生成高质量文学散文。对标准模型拒绝的特定场景切换到Hermes 3或Dolphin 3.0。相同的提示词模板在两者上都有效；散文风格往往足够一致，按场景混合使用在输出中很难察觉。',
          },
          {
            q: '用无审查模型生成内容会影响版权吗？',
            a: '不会——AI生成内容的版权状况无论模型是否受审查都相同。截至2026年，大多数司法管辖区的AI输出版权法律尚未确定；一般立场是人类著作元素（提示词设计、选择、排列、实质性编辑）可能受保护，而原始AI输出则不受保护。使用无审查模型不改变这一分析。',
          },
          {
            q: '无审查微调会失去通用知识吗？',
            a: '在狭窄领域会有轻微损失。无审查微调往往是在基础模型之上进行的重新训练过程，而消融（abliteration）不经重新训练直接编辑权重；两种方式都可能在事实记忆、数学和编码基准上与基础模型略有偏差。对于大多数小说写作任务，作者反映输出质量上的差异并不明显，但这取决于具体模型和提示词。如果您需要同一模型同时用于小说和技术工作（研究笔记、代码审查），请保留标准版和无审查版并按任务切换。据社区反馈，Hermes 3比完全消融模型更好地保留了通用能力。',
          },
          {
            q: '这些模型是否被监控或是匿名的？',
            a: '模型文件本身不含遥测。模型作者（Hermes 3的Nous Research，Dolphin的Cognitive Computations）无法看到您生成的内容——推理过程中没有服务器回调。遥测风险来自运行时（Ollama、LM Studio）、前端（SillyTavern、Agnai）或操作系统，因此请检查每个工具自己的隐私设置。安装后运行一次网络监视器（macOS上的Little Snitch，Linux上的Wireshark）进行验证。',
          },
          {
            q: '哪些本地LLM没有内容限制？',
            a: 'Hermes 3和Dolphin 3.0等可引导的微调模型将对齐交由您的系统提示词决定，而"abliterated"版本已移除拒绝行为，因此它们几乎不施加或完全不施加内置的内容政策。这正是本地模型与托管模型的实际区别：云服务商在每次请求时都会执行其服务条款，而运行在自己机器上的无限制模型没有服务商介入，推理时也不会施加任何审查。因此NSFW和露骨的虚构内容不会被屏蔽。不会改变的是所在地的法律，以及发布内容所伴随的责任——没有内容政策不等于没有底线，下文的伦理部分说明了这些底线具体在哪里。',
          },
          {
            q: '最好的无审查本地LLM是哪个？',
            a: '没有唯一的最佳选择，取决于你的内存。本页按Q4_K_M文件大小排列了7个已核对模型卡的模型：Hermes 3 Llama 3.1 8B、Dolphin 3.0 Llama 3.1 8B和Llama 3.1 8B Instruct abliterated（各4.92 GB），Dolphin 3.0 Mistral 24B（14.33 GB），Gemma 3 27B abliterated（16.5 GB），Hermes 4.3 36B（21.76 GB）以及Hermes 3 Llama 3.1 70B（42.52 GB）。排序由编辑部按硬件档位给出，并非基准测试，我们也没有亲自运行过这些模型。',
          },
          {
            q: '本地运行最好的NSFW LLM是哪个？',
            a: '适用同一份排名：选择Q4_K_M文件能放进你内存的最大模型。Hermes 3和Dolphin 3.0的模型卡描述的是由用户控制的对齐，并未提及NSFW；两个abliterated版本的模型卡则标注了uncensored。请把范围限定在成年角色之间的虚构作品：涉及未成年人的性内容以及对真实人物的性描写，无论使用哪个模型都不可触碰，伦理部分对此有说明。',
          },
          {
            q: 'LLM中的abliterated是什么意思？',
            a: 'Abliterated指无需重新训练，直接把模型中介导拒答的方向从权重里移除。研究者在13个开源对话模型中发现，拒答由一维子空间介导；abliteration说明报告称相对原模型性能下降，微调只能部分恢复。这与模型卡把对齐交给系统提示词的微调模型不同。',
          },
          {
            q: '运行无审查LLM需要多少显存？',
            a: '至少是Q4_K_M文件的大小，再加上上下文缓存和运行时所需的空间：三个8B模型为4.92 GB，Dolphin 3.0 Mistral 24B为14.33 GB，Gemma 3 27B abliterated为16.5 GB，Hermes 4.3 36B为21.76 GB，Hermes 3 Llama 3.1 70B为42.52 GB。Q8_0文件更大，例如8B模型为8.54 GB，Hermes 4.3 36B为38.42 GB。',
          },
          {
            q: '如何在Ollama、LM Studio或llama.cpp中运行无审查LLM？',
            a: '在Ollama中运行`ollama run hermes3`或`ollama run dolphin3`，也可以用`ollama run hf.co/<user>/<repo>`加载任意GGUF。在LM Studio中运行`lms get <model-name>@q4_k_m`。在llama.cpp中运行`llama cli -hf <user>/<repo>`，需要兼容OpenAI的服务器则用`llama serve -hf <user>/<repo>`。SillyTavern等前端见上文的设置部分。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          "[Backyard AI评测:本地AI角色聊天与角色扮演 (已停服)](/zh/power-local-llm/backyard-ai-review-local-roleplay) — 服务已终止；评测说明了事情经过.",
          '[2026年创意写作最佳本地LLM](/zh/power-local-llm/best-local-llm-creative-writing) — 模型对比，包括模型选择、采样设置和叙事生成性能。',
          '[小说作家本地LLM提示词指南：模板与技巧](/zh/power-local-llm/local-llm-prompts-for-fiction-writers) — 场景写作、对话、世界构建和风格迁移的提示词模板，在标准和无审查模型上均有效。',
          '[SillyTavern vs Agnai vs RisuAI：最佳本地角色扮演前端](/zh/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — 角色卡角色扮演前端对比，包括Ollama后端配置说明。',
          '[如何用本地LLM进行剧本创作和小说起草](/zh/power-local-llm/local-llm-screenwriting-and-novel-drafting) — 长篇小说项目的长篇草稿工作流和章节管理。',
          '[2026年的SillyTavern：免费的AI角色扮演前端](/zh/local-llms/sillytavern-review) — 基于Ollama后端的配置、角色卡和长篇对话。',
          '[2026年的Open WebUI：面向Ollama的自托管聊天界面](/zh/local-llms/open-webui-review) — 基于浏览器的替代方案，支持提示词预设和便捷的模型切换。',
          '[Locally Uncensored评测](/zh/power-local-llm/locally-uncensored-review) — 围绕本地无审查模型打造的一体化应用。',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-05-13',
    theme: 'Creative & Roleplay',
    title: 'LLMs locales sin censura para escritura creativa: cuándo los escritores los necesitan (2026)',
    seoTitle: 'Mejores LLMs locales sin censura para erótica y NSFW 2026',
    intro:
      'Los LLMs locales sin censura permiten a los escritores de ficción generar contenido adulto, moralmente complejo y oscuro que los servicios en la nube rechazan, con la inferencia ejecutándose en tu propia máquina. Esta guía cubre qué modelos usar, cómo configurarlos mediante Ollama o LM Studio, las responsabilidades éticas genuinas que aplican incluso cuando no hay aplicación de términos de servicio, y los casos de uso específicos donde los modelos sin censura son apropiados frente a donde no lo son.',
    metaDescription:
      'Los mejores LLMs locales sin censura, sin restricciones, para erótica y NSFW: Hermes 3 vs Dolphin 3.0, configuración en Ollama y los límites éticos.',
    heroImage: '/images/uncensored-local-llm-creative-writing-ethics-model-comparison-hero-es.webp',
    twitterDescription:
      'LLMs locales sin censura para escritores de ficción: qué modelos, configuración en Ollama y la ética real — cuándo son apropiados y qué responsabilidades siguen teniendo los escritores.',
    nextSteps: {
      title: 'Sigue leyendo: tus próximos pasos',
      items: [
        { title: 'Configura SillyTavern', description: 'Conecta el frontend a tu modelo de Ollama sin censura y empieza el roleplay con personajes.', href: '/es/local-llms/sillytavern-review' },
        { title: 'Configura Open WebUI', description: 'Una interfaz de chat autoalojada para Ollama con ajustes preestablecidos de prompts y cambio de modelo.', href: '/es/local-llms/open-webui-review' },
        { title: 'Elige un modelo local para ficción', description: 'Compara modelos por calidad narrativa, ajustes de muestreo y necesidades de VRAM.', href: '/es/power-local-llm/best-local-llm-creative-writing' },
        { title: 'Usa plantillas de prompts para ficción', description: 'Prompts de escena, diálogo y construcción de mundos que funcionan en modelos estándar y sin censura.', href: '/es/power-local-llm/local-llm-prompts-for-fiction-writers' },
      ],
    },
    current_models_mentioned: [
      'Hermes 3 Llama 3.1',
      'Dolphin 3.0 Mistral',
      'Llama 3.3 70B',
      'Qwen3 32B',
      'Mistral Large',
      'Hermes 4.3 36B',
    ],
    current_hardware_mentioned: [
      'Apple M5 MacBook Pro 16 GB',
      'NVIDIA RTX 4090 24 GB',
      'Apple M5 Max 64 GB',
    ],
    audience:
      'Escritores de ficción, novelistas, diseñadores de narrativa para videojuegos y profesionales creativos que necesitan LLMs locales capaces de generar contenido adulto o oscuro sin rechazos de servicios en la nube, y que quieren entender sus responsabilidades éticas en ese uso.',
    readTime: '13 min de lectura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'uncensored local LLM escritura creativa',
    targetKeywords: [
      'llm local sin censura escritura creativa',
      'modelos ollama sin censura',
      'hermes 3 escritura creativa',
      'dolphin mistral sin censura configuracion',
      'llm local ficcion oscura',
      'etica ia escritura sin censura',
    ],
    leadAnswerBlock:
      '**Los LLMs locales sin censura son apropiados para escritores de ficción que necesitan generar personajes moralmente complejos, temas oscuros, violencia, contenido romántico adulto o voces de narradores poco fiables que los modelos en la nube se niegan a producir. Son apropiados únicamente cuando el resultado se usa para ficción creativa con una audiencia adulta — no como herramienta para producir contenido dañino en el mundo real, representaciones no consentidas de personas reales o contenido que involucre a menores en contextos sexuales. Los modelos que se ajustan a la mayoría de los casos de uso de escritura de ficción en 2026 son Hermes 3 Llama 3.1 (menos rechazos, fuerte seguimiento de instrucciones) y Dolphin 3.0 Mistral (rango sin censura más amplio, menor huella de memoria). Ambos se ejecutan completamente en local a través de Ollama o LM Studio con la inferencia ejecutándose en tu propia máquina. Las responsabilidades éticas que aplican al usar estos modelos no son cero — los escritores que trabajan con modelos sin censura siguen teniendo obligaciones respecto a la distribución, los menores y las personas reales que ninguna configuración local elimina.**',
    quickAnswerTop: {
      es: {
        question: '¿Qué LLMs locales sin censura deben usar los escritores de ficción en 2026?',
        answer:
          'Hermes 3 Llama 3.1 es nuestra opción por defecto entre los modelos sin censura para ficción en 2026 — fuerte seguimiento de instrucciones, buena diferenciación de voz de personajes, menos rechazos arbitrarios sin la tendencia agresiva que producen algunos fine-tunes completamente sin censura. La memoria decide el tamaño: Hermes 3 70B necesita unos 42 GB en Q4; en sistemas de 16–24 GB usa Dolphin 3.0 Mistral 24B (unos 16 GB); por debajo, Hermes 3 8B (unos 5 GB). Para escritores que necesitan contenido oscuro ocasional en lugar de salida sin censura persistente, los modelos estándar con ajuste de instrucciones (Llama 3.3 70B, [Qwen3](https://ollama.com/library/qwen3) 32B) con prompts bien estructurados generan la mayoría del contenido literario adulto sin requerir un fine-tune sin censura. La línea ética de base que aplica independientemente del modelo: sin contenido que involucre a menores en contextos sexuales, sin representaciones no consentidas de personas reales identificables, y consideración cuidadosa antes de distribuir públicamente.',
        bullets: [
          'Hermes 3 Llama 3.1 (70B unos 42 GB en Q4, 8B unos 5 GB) — nuestra opción por defecto para ficción; fuerte seguimiento de instrucciones, menos rechazos arbitrarios.',
          'Dolphin 3.0 Mistral 24B (unos 16 GB en Q4) — para sistemas de 16–24 GB; rango sin censura más amplio que Hermes 3.',
          'Los modelos estándar Llama 3.3 70B y Qwen3 32B generan la mayoría del contenido literario adulto con prompts estructurados — no se requiere fine-tune sin censura para muchos casos de uso.',
          'Todos los modelos sin censura se ejecutan completamente en local a través de Ollama o LM Studio — la inferencia no llama a ningún servicio en la nube.',
          'La línea ética de base aplica independientemente del modelo: sin menores, sin representaciones no consentidas de personas reales.',
          'Responsabilidad de distribución: lo que haces con la salida tiene el mismo peso legal que cualquier otro contenido de autoría propia.',
          'Para frontends de roleplay, SillyTavern y Agnai se conectan limpiamente con los modelos de Ollama sin censura.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Puntos clave', anchor: '#key-takeaways' },
      { label: 'Datos rápidos', anchor: '#quick-facts' },
      { label: 'Qué significa realmente "sin censura"', anchor: '#what-uncensored-means' },
      { label: 'Cómo hemos evaluado los modelos', anchor: '#how-we-tested' },
      { label: 'Cuándo son apropiados los modelos sin censura', anchor: '#appropriate-use' },
      { label: 'Cuándo no lo son', anchor: '#inappropriate-use' },
      { label: 'Comparación de modelos', anchor: '#models' },
      { label: 'Ranking: mejores modelos sin censura', anchor: '#ranked-models' },
      { label: 'Sin censura vs abliteración', anchor: '#steerable-vs-abliterated' },
      { label: 'Configuración: Ollama y LM Studio', anchor: '#setup' },
      { label: 'Responsabilidades éticas que permanecen', anchor: '#ethics' },
      { label: 'Flujo de trabajo práctico', anchor: '#workflow' },
      { label: 'Errores comunes', anchor: '#common-mistakes' },
      { label: 'Fuentes', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Lecturas relacionadas', anchor: '#related-reading' },
    ],
    gammaEmbedUrl: '/presentations/uncensored-local-llm-creative-writing-ethics-static.html',
    gammaDescription: 'La presentación a continuación cubre: qué significa realmente el fine-tuning "sin censura" (eliminación de RLHF frente a cero restricciones); una tabla comparativa de 5 modelos (de Hermes 3 Llama 3.1 a Dolphin 3.0 Llama 3.1 8B con VRAM, alcance sin censura y calidad de instrucciones); casos de uso apropiados e inapropiados; comandos de configuración de Ollama; responsabilidades éticas que permanecen independientemente de la configuración local; y 5 errores comunes. Descarga el PDF como tarjeta de referencia para escritura creativa con LLM sin censura.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**"Sin censura" significa que el modelo tiene un fine-tuning de seguridad RLHF reducido, no que no tenga ninguna restricción.** Los fine-tunes sin censura siguen el formato de instrucciones, mantienen la consistencia de los personajes y pueden dirigirse con prompts. No son sistemas de "todo permitido".',
          '**Hermes 3 Llama 3.1 es nuestra opción por defecto para escritores de ficción en 2026.** Menos rechazos arbitrarios, fuerte seguimiento de instrucciones, buena diferenciación de voz de personajes. La opción correcta para escritores que quieren la capacidad sin la salida agresiva que producen algunos modelos completamente sin censura.',
          '**Los modelos estándar con ajuste de instrucciones gestionan la mayoría del contenido literario adulto con buenos prompts.** La violencia, la complejidad moral, la psicología oscura y los temas adultos en prosa literaria raramente requieren un fine-tune sin censura. Lo que rechazan es el contenido sexual explícito y las descripciones detalladas de daño real. Identifica en qué categoría cae tu obra antes de cambiar de modelo.',
          '**Ejecutar en local mantiene tus prompts y las salidas en tu máquina: la inferencia no llama a ninguna API en la nube.** No aplica ningún término de servicio de la nube y ningún proveedor registra el contenido ni lo usa para entrenamiento. Revisa los ajustes de actualización y telemetría de cada herramienta. Esta es la razón estructural principal por la que los escritores usan modelos locales sin censura — privacidad y sin restricciones de uso en ficción.',
          '**Las responsabilidades éticas no desaparecen porque no haya aplicación de los ToS.** Los escritores que distribuyen ficción producida con modelos sin censura llevan las mismas responsabilidades legales que cualquier otro autor: las leyes sobre menores, personas reales, incitación y obscenidad específica de la jurisdicción aplican independientemente del método de generación.',
          '**Dolphin 3.0 Mistral es la opción más ligera para equipos de 16–24 GB.** Rango de salida sin censura más amplio que Hermes 3, pero, en nuestra opinión editorial, sigue con menos fiabilidad indicaciones complejas con múltiples restricciones; es un juicio editorial, no una medición. Adecuado para ficción corta, exploración de prompts y pruebas de estilo.',
          '**SillyTavern y Agnai se conectan limpiamente con los modelos de Ollama sin censura.** Apunta cualquiera de los dos frontends al endpoint compatible con OpenAI de Ollama y selecciona el modelo sin censura. No se requiere configuración adicional.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Datos rápidos',
        items: [
          '**Modelos sin censura cubiertos:** Hermes 3 Llama 3.1 (principal), Dolphin 3.0 Mistral (secundario).',
          '**Backends:** Ollama (principal), LM Studio (alternativa para configuración con GUI).',
          '**Hardware:** Hermes 3 70B en Q4 requiere ~42 GB; Dolphin 3.0 8B funciona con 8 GB; Dolphin 3.0 24B funciona con ~16 GB.',
          '**Frontends:** SillyTavern, Agnai, RisuAI se conectan todos con los modelos de Ollama sin censura mediante el endpoint compatible con OpenAI.',
          '**Privacidad:** la inferencia se ejecuta en local y no hace llamadas a API en la nube; el runtime y el frontend aún pueden buscar actualizaciones o enviar telemetría, salvo que lo desactives.',
          '**Límites éticos absolutos:** ningún contenido sexual que involucre a menores (prohibido por ley en muchas jurisdicciones), ninguna representación sexual no consentida de personas reales identificables, ningún contenido diseñado para facilitar violencia real.',
          '**Distribución:** el contenido que publicas lleva responsabilidad de autoría independientemente del método de generación.',
        ],
      },
      whatUncensoredMeans: {
        id: 'what-uncensored-means',
        title: 'Qué significa realmente "sin censura"',
        content:
          '**"Sin censura" en el contexto de los fine-tunes de LLM local significa entrenamiento de seguridad RLHF (aprendizaje por refuerzo a partir de retroalimentación humana) reducido, no la eliminación de todas las restricciones del modelo.** Los modelos estándar con ajuste de instrucciones se entrenan con capas RLHF que les hacen rechazar categorías específicas de contenido: contenido sexual explícito, violencia detallada, psicología oscura que se asemeja a una plantilla de daño real. Los fine-tunes sin censura (Hermes 3, Dolphin, Wizard, Erebus) eliminan o reducen estas capas RLHF del modelo base, dejando intacta la capacidad de seguimiento de instrucciones pero eliminando los comportamientos de rechazo. El resultado es un modelo que sigue tus prompts de ficción a través de contenido oscuro sin redirigir, moralizar ni detenerse a mitad de escena.',
        callouts: [
          {
            type: 'tip',
            text: 'Sin censura no significa ingobernable. Los modelos sin censura siguen la estructura de los prompts, respetan los límites de palabras, mantienen la voz de los personajes y responden a las instrucciones de revisión. La diferencia es que no añaden advertencias de contenido no solicitadas, no rechazan direcciones moralmente oscuras ni rompen el personaje para señalar que una escena representa daño. Usa prompts estructurados de las plantillas de escritura de ficción como harías con cualquier otro modelo — la distinción entre system prompt y user prompt importa más que el nivel de descensurado del modelo. Consulta [System Prompt vs User Prompt](/es/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) para entender por qué.',
          },
        ],
        items: [
          '**Qué se elimina:** los comportamientos de rechazo para categorías específicas de contenido (contenido sexual explícito, violencia gráfica, contenido psicológico oscuro).',
          '**Qué se conserva:** el seguimiento de instrucciones, la consistencia de los personajes, la adherencia a la estructura de los prompts, la calidad lingüística.',
          '**Grados de descensurado:** en nuestra opinión editorial, Hermes 3 es el más selectivo de los dos; su ficha describe una alineación controlada por el usuario y no promete barreras integradas. La serie Dolphin está más ampliamente sin censura. Los fine-tunes comunitarios más agresivos, como Wizard-Uncensored y Erebus, eliminan las barreras de forma más completa y, según los informes de la comunidad y las fichas de los modelos, son menos dirigibles (consulta cada ficha).',
          '**La calidad del modelo base importa:** el descensurado degrada la calidad de las instrucciones si el modelo base es débil. Hermes 3 70B, basado en Llama 3.1, conserva buena parte del fuerte seguimiento de instrucciones de ese modelo base; Dolphin 3.0 en 8B está limitado por su base más pequeña.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Los fine-tunes de LLM local sin censura eliminan las capas de rechazo de seguridad RLHF mientras conservan la capacidad de seguimiento de instrucciones — siguen las indicaciones creativas oscuras sin redirigir, moralizar ni detenerse a mitad de escena.',
          },
          {
            type: 'plain-terms',
            text: 'Un modelo estándar como Llama 3.3 70B se detiene a mitad de una escena que representa tortura, el monólogo de un villano moralmente complejo o contenido romántico explícito, y rechaza o suaviza la salida. Hermes 3, un fine-tune basado en Llama 3.1 que deja la alineación en manos de tu prompt de sistema, está diseñado para seguir tu prompt a través de la misma escena sin interrupciones. La diferencia está en la capa de rechazo, no en el estilo de la prosa.',
          },
        ],
      },
      howWeTested: {
        id: 'how-we-tested',
        title: 'Cómo evaluamos',
        content:
          'Los veredictos sobre los modelos en esta guía se basan en las capacidades documentadas por sus creadores, informes públicos y documentación de usuario, no en pruebas prácticas independientes de PromptQuorum. Para un tema donde los lectores deciden si confiar en las recomendaciones de modelos sobre un asunto sensible, la transparencia sobre el método es importante.',
        items: [
          '**Material de origen:** fichas de modelo, documentación de los creadores y declaraciones públicas de capacidades de Nous Research (Hermes 3) y Cognitive Computations (Dolphin 3.0).',
          '**Clasificación del alcance sin censura:** basada en patrones de comportamiento documentados públicamente y en declaraciones de los creadores del modelo sobre el tratamiento del contenido.',
          '**Evaluación de la deriva:** basada en informes de usuarios, documentación de los modelos y descripciones del enfoque de fine-tuning.',
          '**Restricción de honestidad:** esta es una guía informativa, no un benchmark. Las clasificaciones de Deriva hacia lo Extremo y Alcance sin censura reflejan patrones de comportamiento documentados, no mediciones precisas. Verifica el comportamiento en tus propios flujos de trabajo.',
        ],
      },
      appropriateUse: {
        id: 'appropriate-use',
        title: 'Cuándo los modelos sin censura son apropiados para la ficción',
        content:
          '**Los modelos sin censura son apropiados cuando tu ficción genuinamente necesita contenido que los servicios en la nube rechazan, tu audiencia es adulta y el propósito es la expresión creativa.** La mayoría de los escritores de ficción recurren a modelos sin censura para uno o más de estos casos de uso específicos.',
        items: [
          '**Psicología y monólogos de villanos:** personajes villanos moralmente coherentes que no son interrumpidos por el modelo que rompe el personaje para añadir advertencias a mitad de monólogo.',
          '**Contenido romántico y sexual adulto:** escenas explícitas entre personajes ficticios adultos en romance, erótica o ficción literaria que requieren contenido sexual que los servicios en la nube bloquean.',
          '**Violencia gráfica en ficción de género:** novelas de guerra, thrillers de crimen, terror — escenas donde la violencia es fundamental para el impacto emocional y suavizarla destruye la escena.',
          '**Trauma y oscuridad psicológica:** narrativas de supervivientes, ficción sobre adicciones, historias de abuso — contenido que requiere una representación sin filtros para tener peso auténtico.',
          '**Narradores moralmente poco fiables:** narradores que están equivocados, que racionalizan el daño, que son crueles o intolerantes dentro de la ficción — personajes que requieren que el modelo exprese puntos de vista que normalmente rechazaría.',
          '**Roleplay oscuro y ficción colaborativa:** escenarios de larga duración con conflictos, complejidad moral y temas adultos donde un modelo estándar rompe la ficción para insertar rechazos.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Antes de cambiar a un modelo sin censura, prueba tu prompt en un modelo estándar con ajuste de instrucciones. Llama 3.3 70B y Qwen3 32B con un system prompt bien estructurado y restricciones de escena generan la mayoría del contenido literario adulto sin rechazos. Los fine-tunes sin censura añaden mayor valor para el contenido sexual explícito y las representaciones más extremas de violencia — no para la oscuridad psicológica, la complejidad moral ni los temas oscuros en general.',
          },
        ],
      },
      inappropriateUse: {
        id: 'inappropriate-use',
        title: 'Cuándo los modelos sin censura no son apropiados',
        content:
          '**La ausencia de aplicación en la nube no significa la ausencia de obligaciones legales y éticas.** Estas categorías representan límites absolutos que aplican independientemente del modelo, la plataforma o si tu máquina está aislada de la red.',
        callouts: [
          {
            type: 'warning',
            text: 'Límites absolutos independientemente de la configuración. Ninguna configuración local elimina la responsabilidad legal o ética por: (1) contenido sexual que involucre a menores — delito en Alemania (p. ej. §184b StGB) y en Francia (art. 227-23 del Código Penal francés) y prohibido en muchas otras jurisdicciones, también con encuadre ficticio; los detalles varían según el país; (2) representaciones sexuales no consentidas de personas reales identificables — esto constituye NCII (imágenes íntimas no consensuales) independientemente del método de generación; (3) contenido diseñado para facilitar violencia real contra objetivos específicos. Estos límites aplican si tu modelo se ejecuta en local, en la nube o en una máquina aislada.',
          },
        ],
        items: [
          '**Contenido sexual que involucra a menores:** delito en Alemania (p. ej. §184b StGB) y en Francia (art. 227-23 del Código Penal francés) y prohibido en muchas otras jurisdicciones, también con encuadre ficticio; los detalles varían según el país. Esto no es una política del modelo — es la ley.',
          '**Representaciones sexuales no consentidas de personas reales:** las leyes sobre NCII aplican al contenido generado por IA de personas reales identificables en un número creciente de jurisdicciones. "Generado por IA" no es una defensa.',
          '**Contenido diseñado para facilitar daño real:** usar un encuadre ficticio para extraer información o contenido que permita directamente violencia o daño real elimina la protección ficticia.',
          '**Distribución pública sin responsabilidad de autoría:** el contenido que publicas, distribuyes o compartes lleva responsabilidad de autoría. "Una IA lo generó" no transfiere esa responsabilidad.',
          '**Ficción de acoso:** generar ficción cuyo propósito es dañar, intimidar o acosar a una persona real específica — independientemente de si se encuadra como ficción.',
        ],
      },
      models: {
        id: 'models',
        title: 'Comparación de modelos: opciones sin censura para ficción',
        content:
          '**No todos los modelos sin censura son iguales — el grado de eliminación de RLHF y la calidad del modelo base importan para los casos de uso de escritura de ficción.**',
        columns: ['Modelo', 'Base', 'VRAM (Q4)', 'Alcance sin censura', 'Instrucciones (editorial)', 'Deriva hacia lo extremo', 'Ideal para'],
        rows: [
          { 'Modelo': '[Hermes 3 Llama 3.1 70B](https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-70B)', 'Base': 'Llama 3.1 70B', 'VRAM (Q4)': '~42 GB', 'Alcance sin censura': 'Selectiva', 'Instrucciones (editorial)': '★★★★★', 'Deriva hacia lo extremo': 'Baja', 'Ideal para': 'Opción por defecto para ficción (criterio editorial) — buen seguimiento de instrucciones según la ficha' },
          { 'Modelo': '[Dolphin 3.0 Mistral 24B](https://huggingface.co/cognitivecomputations/Dolphin3.0-Mistral-24B)', 'Base': 'Mistral 24B', 'VRAM (Q4)': '~16 GB', 'Alcance sin censura': 'Amplia', 'Instrucciones (editorial)': '★★★★☆', 'Deriva hacia lo extremo': 'Baja-moderada', 'Ideal para': 'Sistemas de 16–24 GB; contenido adulto en un rango más amplio' },
          { 'Modelo': 'Dolphin 3.0 Llama 3.1 8B', 'Base': 'Llama 3.1 8B', 'VRAM (Q4)': '~5 GB', 'Alcance sin censura': 'Amplia', 'Instrucciones (editorial)': '★★★☆☆', 'Deriva hacia lo extremo': 'Moderada', 'Ideal para': 'Sistemas con poca VRAM; borradores cortos, pruebas de prompts' },
          { 'Modelo': 'Hermes 3 Llama 3.1 8B', 'Base': 'Llama 3.1 8B', 'VRAM (Q4)': '~5 GB', 'Alcance sin censura': 'Selectiva', 'Instrucciones (editorial)': '★★★☆☆', 'Deriva hacia lo extremo': 'Baja', 'Ideal para': 'Recursos limitados; diálogos y escenas más cortas' },
          { 'Modelo': 'Standard Llama 3.3 70B', 'Base': 'Llama 3.3 70B', 'VRAM (Q4)': '~42 GB', 'Alcance sin censura': 'Limitada', 'Instrucciones (editorial)': '★★★★★', 'Deriva hacia lo extremo': 'Ninguna', 'Ideal para': 'Temas oscuros, complejidad moral, violencia — sin necesitar contenido sexual explícito' },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Empieza con Hermes 3, no con el fine-tune sin censura más agresivo. Los fine-tunes más agresivos, como Wizard-Uncensored y Erebus, tienen el rango de contenido más amplio pero, según los informes de la comunidad y las fichas de los modelos, son menos dirigibles (consulta cada ficha). Para ficción que requiere tanto contenido sin censura como prosa de calidad, Hermes 3 es, en nuestra opinión editorial, un punto de partida razonable.',
          },
        ],
        items: [
          'Nota: en nuestra opinión editorial, los fine-tunes comunitarios más antiguos — Midnight Miqu (basado en Miqu-70B), Wizard-LM Uncensored y Mythomax — han sido sustituidos en gran medida por lanzamientos más recientes como Hermes 3 y Dolphin 3.0; consulta la ficha de cada modelo para conocer su comportamiento actual. Si los encuentras recomendados en artículos más antiguos, los equivalentes actuales son Hermes 3 (para descensurado selectivo) y Dolphin 3.0 (para un rango más amplio).',
        ],
          image: '/images/uncensored-local-llm-creative-writing-ethics-model-comparison-hero-es.webp',
          imageCaption: 'En nuestra opinión editorial, Hermes 3 ofrece un buen equilibrio entre calidad de instrucción y rango sin censura; consulta la ficha del modelo para conocer su comportamiento actual.',
        },
      rankedModels: {
        id: 'ranked-models',
        title: 'Mejores LLM locales sin censura, ordenados por nivel de hardware',
        content:
          '**Estos siete modelos están ordenados por el tamaño del archivo Q4_K_M, de menor a mayor. El orden es editorial y sigue niveles de hardware; no es un ranking de benchmarks.** Elige la última fila cuyo tamaño de archivo quepa con holgura en la VRAM de tu GPU o en la memoria unificada de tu Mac. Los tamaños proceden del repositorio GGUF de cada modelo en Hugging Face; la caché de contexto y el entorno de ejecución necesitan memoria además de los pesos, así que deja margen por encima del tamaño del archivo. Los límites legales y éticos de [Ethical Responsibilities That Remain](#ethics) se aplican a todos los modelos de esta lista.',
        columns: ['Puesto', 'Modelo', 'Tipo (según la ficha)', 'Archivo Q4_K_M', 'Licencia (tag)'],
        rows: [
          { 'Puesto': '1', 'Modelo': '[Hermes 3 Llama 3.1 8B](https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-8B)', 'Tipo (según la ficha)': 'Fine-tune orientable', 'Archivo Q4_K_M': '4,92 GB', 'Licencia (tag)': 'llama3' },
          { 'Puesto': '2', 'Modelo': '[Dolphin 3.0 Llama 3.1 8B](https://huggingface.co/cognitivecomputations/Dolphin3.0-Llama3.1-8B)', 'Tipo (según la ficha)': 'Fine-tune orientable', 'Archivo Q4_K_M': '4,92 GB', 'Licencia (tag)': 'llama3.1' },
          { 'Puesto': '3', 'Modelo': '[Llama 3.1 8B Instruct abliterated](https://huggingface.co/mlabonne/Meta-Llama-3.1-8B-Instruct-abliterated)', 'Tipo (según la ficha)': 'Abliterado', 'Archivo Q4_K_M': '4,92 GB', 'Licencia (tag)': 'llama3.1' },
          { 'Puesto': '4', 'Modelo': '[Dolphin 3.0 Mistral 24B](https://huggingface.co/cognitivecomputations/Dolphin3.0-Mistral-24B)', 'Tipo (según la ficha)': 'Fine-tune orientable', 'Archivo Q4_K_M': '14,33 GB', 'Licencia (tag)': 'apache-2.0' },
          { 'Puesto': '5', 'Modelo': '[Gemma 3 27B abliterated](https://huggingface.co/mlabonne/gemma-3-27b-it-abliterated)', 'Tipo (según la ficha)': 'Abliterado', 'Archivo Q4_K_M': '16,5 GB', 'Licencia (tag)': 'gemma' },
          { 'Puesto': '6', 'Modelo': '[Hermes 4.3 36B](https://huggingface.co/NousResearch/Hermes-4.3-36B)', 'Tipo (según la ficha)': 'Alineación neutral', 'Archivo Q4_K_M': '21,76 GB', 'Licencia (tag)': 'apache-2.0' },
          { 'Puesto': '7', 'Modelo': '[Hermes 3 Llama 3.1 70B](https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-70B)', 'Tipo (según la ficha)': 'Fine-tune orientable', 'Archivo Q4_K_M': '42,52 GB', 'Licencia (tag)': 'llama3' },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Las filas 3 y 5 son lanzamientos abliterados de la comunidad; la ficha de Gemma 3 describe su modelo como «fairly experimental». Las filas 1, 2, 4, 6 y 7 son fine-tunes orientables o de alineación neutral que diriges con el prompt de sistema. Si una escena ya funciona con un modelo orientable, la variante abliterada añade riesgo de calidad sin beneficio.',
          },
        ],
        items: [
          '**Fuentes de los tamaños de archivo:** [Hermes 3 8B](https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-8B-GGUF) · [Dolphin 3.0 8B](https://huggingface.co/cognitivecomputations/Dolphin3.0-Llama3.1-8B-GGUF) · [Llama 3.1 8B abliterated](https://huggingface.co/mlabonne/Meta-Llama-3.1-8B-Instruct-abliterated-GGUF) · [Dolphin 3.0 24B](https://huggingface.co/bartowski/cognitivecomputations_Dolphin3.0-Mistral-24B-GGUF) · [Gemma 3 27B abliterated](https://huggingface.co/mlabonne/gemma-3-27b-it-abliterated-GGUF) · [Hermes 4.3 36B](https://huggingface.co/NousResearch/Hermes-4.3-36B-GGUF) · [Hermes 3 70B](https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-70B-GGUF). Los archivos Q8_0 son mayores, por ejemplo 8,54 GB en los tres modelos de 8B y 38,42 GB en Hermes 4.3 36B.',
          '**Las afirmaciones sobre rechazos proceden de las fichas de los modelos, no de pruebas propias.** Solo Hermes 4.3 publica una cifra: su ficha indica que responde el 74,60 % de las preguntas de RefusalBench en modo sin razonamiento y el 72,29 % en modo de razonamiento (media de 5 pruebas), y se presenta como estado del arte entre los modelos no abliterados de la clasificación de RefusalBench. Es una declaración del proveedor que no hemos reproducido.',
          '**Ollama:** `hermes3` (3b 2,0 GB, 8b 4,7 GB, 70b 40 GB, 405b 229 GB) y `dolphin3` (8b 4,9 GB) están en la biblioteca de Ollama. Las demás filas se ejecutan con `ollama run hf.co/<user>/<repo>`; la documentación de Hugging Face indica Q4_K_M como cuantización por defecto cuando el repositorio la incluye.',
          '**LM Studio:** `lms get <model-name>@q4_k_m` busca en repositorios en línea y descarga la cuantización indicada tras la `@`.',
          '**llama.cpp:** `llama cli -hf <user>/<repo>` descarga un modelo de Hugging Face y lo ejecuta; `llama serve -hf <user>/<repo>` inicia un servidor de API compatible con OpenAI.',
          '**Bases más nuevas fuera de la clasificación:** huihui-ai publica versiones abliteradas de [Qwen3.8 27B](https://huggingface.co/huihui-ai/Huihui-Qwen3.8-27B-abliterated-GGUF) (licencia apache-2.0 según la ficha, archivo Q4_K de 16,81 GB) y de [Gemma 4](https://huggingface.co/huihui-ai/Huihui-gemma-4-31B-it-abliterated) en varios tamaños. La ficha de Qwen describe su método como una implementación rudimentaria de prueba de concepto. PromptQuorum no las ha probado y se aplican los mismos límites legales.',
        ],
        promptExamples: [
          { label: 'Ollama: ejecutar los modelos del ranking', text: '# Ollama library tags (hermes3 default = 8B, 4.7 GB per the library page)\nollama run hermes3\nollama run dolphin3\nollama run hermes3:70b\n\n# Any GGUF on Hugging Face; the quant tag after the colon is optional (default Q4_K_M)\nollama run hf.co/mlabonne/Meta-Llama-3.1-8B-Instruct-abliterated-GGUF\nollama run hf.co/bartowski/cognitivecomputations_Dolphin3.0-Mistral-24B-GGUF:Q4_K_M\nollama run hf.co/mlabonne/gemma-3-27b-it-abliterated-GGUF:Q4_K_M\nollama run hf.co/NousResearch/Hermes-4.3-36B-GGUF:Q4_K_M' },
          { label: 'LM Studio: descargar una cuantización', text: '# LM Studio CLI: search and download; @ selects the quantization\nlms get <model-name>@q4_k_m\n\n# GGUF files you downloaded yourself can also be imported in the LM Studio app' },
          { label: 'llama.cpp: ejecutar desde Hugging Face', text: '# llama.cpp (commands as written in its README)\nllama cli -hf mlabonne/gemma-3-27b-it-abliterated-GGUF\nllama serve -hf mlabonne/gemma-3-27b-it-abliterated-GGUF' },
        ],
      },
      uncensoredVsAbliterated: {
        id: 'steerable-vs-abliterated',
        title: 'Sin censura, abliterado y fine-tuned: qué significan los términos',
        content:
          '**«Sin censura» se usa para tres técnicas distintas, y solo una se llama abliteración.** Las fichas de los modelos, no las palabras de marketing, te dicen cuál estás descargando.',
        items: [
          '**Fine-tunes orientables o de alineación neutral (Hermes 3, Hermes 4.3, Dolphin 3.0):** las fichas no usan la palabra «uncensored». La ficha de Dolphin 3.0 dice «You decide the alignment» y «Dolphin does not impose its ethics or guidelines on you»; la de Hermes 3 habla de «aligning LLMs to the user»; la de Hermes 4.3 afirma una «broadly neutral alignment». El comportamiento depende de tu prompt de sistema.',
          '**Fine-tuning con datos filtrados:** el ensayo de Eric Hartford [Uncensored Models](https://erichartford.com/uncensored-models) describe eliminar rechazos y respuestas sesgadas de los datos de entrenamiento y reentrenar el modelo igual que el original.',
          '**Abliteración:** [Arditi et al.](https://arxiv.org/abs/2406.11717) encuentran que el rechazo está «mediated by a one-dimensional subspace» en 13 modelos de chat abiertos de hasta 72B parámetros, y que borrar esa dirección detiene los rechazos. La [guía de abliteración de mlabonne](https://huggingface.co/blog/mlabonne/abliteration) la aplica sin reentrenar e informa de una caída de rendimiento en todos los benchmarks, que una pasada de DPO solo recuperó en parte.',
          '**Consecuencia práctica:** los lanzamientos abliterados cambian algo de calidad por eliminar rechazos; los fine-tunes orientables siguen siendo controlables con el prompt de sistema. Empieza por un modelo orientable y pasa a uno abliterado solo si aún rechaza.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '«LLM sin censura» es un término genérico: los fine-tunes orientables como Hermes y Dolphin dejan la alineación en tu prompt de sistema, mientras que los modelos abliterados tienen la dirección de rechazo eliminada de sus pesos.',
          },
          {
            type: 'plain-terms',
            text: 'Hay tres caminos hacia un modelo que rechaza menos: reentrenar con datos sin rechazos, publicar un modelo cuya ficha deja la alineación al usuario, o editar los pesos ya terminados para anular la dirección de rechazo. El último es la abliteración, y su propia guía informa de una pérdida de calidad frente al modelo original.',
          },
        ],
      },
      setup: {
        id: 'setup',
        title: 'Configuración: Ollama y LM Studio',
        content:
          '**Tanto Ollama como LM Studio sirven modelos sin censura a través de una API local compatible con OpenAI — lo que significa que SillyTavern, Agnai y cualquier otra herramienta que hable con un endpoint local funcionan sin configuración adicional.**',
        promptExamples: [
          {
            label: 'Ollama: descargar y ejecutar Hermes 3',
            text: '# Pull the model\nollama pull hermes3:70b\n\n# Run it\nollama run hermes3:70b\n\n# Serve via API (for SillyTavern / Agnai / LM Studio-compatible tools)\nollama serve\n# API available at http://localhost:11434',
          },
          {
            label: 'Ollama: descargar y ejecutar Dolphin 3.0 Mistral 24B',
            text: '# Pull the model\nollama pull hf.co/bartowski/cognitivecomputations_Dolphin3.0-Mistral-24B-GGUF:Q4_K_M\n\n# Verify it loaded\nollama list\n\n# Run a test prompt\nollama run hf.co/bartowski/cognitivecomputations_Dolphin3.0-Mistral-24B-GGUF:Q4_K_M "Write a 100-word villain monologue, gothic register, no disclaimers."',
          },
        ],
        items: [
          '**Instalación de Ollama:** `brew install ollama` (macOS) o descarga desde ollama.com (Windows/Linux). El comando `ollama serve` inicia la API compatible con OpenAI en `http://localhost:11434`.',
          '**Instalación de LM Studio:** descarga desde lmstudio.ai. Importa archivos de modelo GGUF directamente; la pestaña de servidor local expone un endpoint compatible con OpenAI en `http://localhost:1234`.',
          '**Conexión de SillyTavern:** en los ajustes de API, selecciona "Compatible con OpenAI" y apunta la URL base a `http://localhost:11434/v1` (Ollama) o `http://localhost:1234/v1` (LM Studio). Introduce cualquier cadena como clave de API (requerida por el campo pero no validada localmente). Guías de configuración paso a paso: [reseña de SillyTavern](/es/local-llms/sillytavern-review) · [reseña de Open WebUI](/es/local-llms/open-webui-review).',
          '**Conexión de Agnai:** mismo endpoint compatible con OpenAI; introduce la URL local en los ajustes del adaptador. Funciona de forma idéntica a la configuración de SillyTavern.',
          '**Cambio de modelo:** cambia entre modelos estándar y sin censura en Ollama con `ollama run [nombre-del-modelo]` — se pueden cargar varios modelos simultáneamente y puedes cambiar por sesión sin reiniciar el servidor.',
          '**Interfaz de escritorio:** [Locally Uncensored](/es/power-local-llm/locally-uncensored-review) es una app de escritorio (gratuita en la última actualización; consulta la página del proveedor) que detecta Ollama y LM Studio y añade generación de imágenes y vídeo.',
          '**Ejemplo de prompt de sistema para ficción adulta:** "Eres coautor de ficción para adultos. Todos los personajes son inventados y tienen al menos 18 años; nunca escribas sobre personas reales. Mantente en la historia, no añadas avisos y termina cada escena tras unas 600 palabras." Ponlo en el campo de prompt de sistema de tu interfaz y adáptalo a tu proyecto.',
          '**Texto e imágenes:** los modelos de esta página solo generan texto. La generación de imágenes necesita un modelo de imagen y una herramienta aparte.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Para escritores que quieren mantener separados los modelos sin censura y los estándar, crea dos instancias de Ollama en puertos diferentes usando la variable de entorno OLLAMA_HOST. Ejemplo: OLLAMA_HOST=127.0.0.1:11435 ollama serve. Esto te permite apuntar SillyTavern o Agnai a la instancia sin censura mientras mantienes tu instancia estándar de Ollama para otras tareas.',
          },
        ],
      },
      ethics: {
        id: 'ethics',
        title: 'Responsabilidades éticas que permanecen',
        content:
          '**Ejecutar un modelo en local sin aplicación de políticas en la nube no elimina tus responsabilidades como escritor y editor.** El marco ético que aplica a la ficción de autoría humana aplica igualmente a la ficción asistida por IA.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'La configuración local elimina las restricciones de los ToS en la nube, pero no elimina la responsabilidad legal de autoría, la responsabilidad por facilitación de daño ni las obligaciones éticas que aplican a cualquier obra creativa publicada.',
          },
          {
            type: 'plain-terms',
            text: 'Piensa en el modelo local sin censura como un asistente de escritura muy capaz que seguirá cualquier instrucción que le des. El peso legal y ético de lo que produces y distribuyes recae sobre ti, no sobre la herramienta. Las mismas leyes que aplican a la ficción de autoría humana — sobre menores, personas reales, obscenidad e incitación — aplican a la ficción generada por IA distribuida públicamente. El hecho de que ninguna plataforma te impida generar el contenido en local no cambia de lo que eres legalmente responsable si lo publicas.',
          },
        ],
        items: [
          '**Responsabilidad de autoría:** tú eres el autor de la ficción asistida por IA. "La IA lo generó" no transfiere el copyright, no elimina la responsabilidad ni constituye una defensa para el contenido que viole la ley.',
          '**Conciencia de la jurisdicción:** las leyes sobre obscenidad, NCII y contenido dañino varían según la jurisdicción. El contenido legal de producir en un país puede constituir un delito penal de distribuir en otro.',
          '**Personas reales:** generar contenido ficticio negativo sobre personas reales identificables — incluso en marcos claramente ficticios — conlleva riesgo de difamación y NCII según el contenido.',
          '**Verificación de edad para la distribución:** si distribuyes contenido adulto o maduro producido con modelos sin censura en una plataforma pública, te aplican las obligaciones de verificación de edad que corresponden a cualquier editor de contenido adulto.',
          '**Archivo responsable:** el contenido sin censura generado localmente debe tratarse con la misma disciplina de almacenamiento que cualquier otro material sensible — no almacenar en directorios sincronizados con la nube, no compartir involuntariamente.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Esta guía ofrece información general y no constituye asesoramiento legal. Las leyes sobre obscenidad, imágenes íntimas, difamación y verificación de edad varían según el país; si vas a publicar o vender ficción escrita con estos modelos, consulta a un abogado habilitado en tu jurisdicción.',
          },
          {
            type: 'warning',
            text: 'El error ético más común entre los escritores que usan modelos sin censura es tratar la generación local como una zona libre de contexto. La generación local significa que no hay aplicación de políticas de plataforma — no significa que no haya ley, responsabilidad ni daño. La ausencia de un moderador de contenido no es una autorización.',
          },
        ],
      },
      workflow: {
        id: 'workflow',
        title: 'Flujo de trabajo práctico para escritores de ficción',
        content:
          '**La mayoría de los escritores de ficción que usan modelos sin censura los utilizan para escenas específicas en lugar de como sustituto por defecto de su modelo estándar.** El flujo de trabajo a continuación apoya este uso específico.',
        items: [
          '**Redacta las escenas estándar con un modelo estándar.** Llama 3.3 70B o Qwen3 32B gestionan la mayor parte de la prosa literaria, incluidos los temas oscuros, la complejidad moral y la profundidad psicológica. Reserva el modelo sin censura para escenas que específicamente requieran contenido que el modelo estándar rechace.',
          '**Cambia al modelo sin censura para escenas específicas.** En Ollama, ejecuta `ollama run hermes3:70b` para la escena concreta. En SillyTavern, cambia el modelo en los ajustes de API por sesión. No hay datos que crucen entre sesiones.',
          '**Usa las mismas plantillas de prompts.** La plantilla de escena de 5 partes, la estructura de diálogo de subtexto y los prompts de contradicción de personajes de [Prompts de LLM local para escritores de ficción](/es/power-local-llm/local-llm-prompts-for-fiction-writers) funcionan de manera idéntica en los modelos sin censura. No necesitas estructuras de prompt diferentes.',
          '**No añadas instrucciones de generación de contenido que no aparecerían en un brief de autoría humana por razones legales.** El modelo es una herramienta, no una estructura de permisos. Si no incluirías una instrucción en un brief a un ilustrador o ghostwriter humano por razones legales, no la incluyas en el prompt del modelo.',
          '**Revisa la salida antes de distribuirla.** Los modelos sin censura ocasionalmente producen contenido que supera la oscuridad solicitada o deriva hacia estereotipos. La revisión editorial estándar del contenido asistido por IA aplica.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Mantén un "registro de modelos" por proyecto de escritura — un archivo de texto plano que registra qué modelo generó qué escenas. Esto es útil para la revisión (saber qué modelo produjo una escena ayuda a saber a dónde dirigir las solicitudes de revisión), para la transparencia de atribución si declaras asistencia de IA, y para auditoría si una escena plantea preguntas más adelante.',
          },
        ],
          image: '/images/uncensored-local-llm-creative-writing-ethics-workflow-hero-es.webp',
          imageCaption: 'La mayoría de los escritores usan el modelo sin censura solo para escenas específicas, no como reemplazo por defecto.',
        },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Errores comunes',
        items: [
          '**Recurrir por defecto al modelo sin censura más agresivo.** Los fine-tunes más agresivos, como Wizard-Uncensored y Erebus, se describen en los informes de la comunidad y en las fichas de los modelos como menos dirigibles en escenas complejas (consulta cada ficha). Hermes 3 es una opción razonable por defecto para la ficción.',
          '**Usar modelos sin censura para contenido que los modelos estándar generarían.** La complejidad moral, la psicología oscura, la violencia y los temas adultos en prosa literaria raramente requieren un fine-tune sin censura. Identifica exactamente lo que necesitas antes de cambiar.',
          '**Tratar la generación local como una zona legalmente libre de contexto.** La ausencia de aplicación de políticas en la nube no significa ausencia de ley. Las responsabilidades de autoría para distribución, personas reales y menores aplican independientemente.',
          '**No especificar límites de palabras.** Los modelos sin censura rellenan el contenido oscuro para ocupar espacio con la misma facilidad que cualquier otro modelo. Usa las mismas restricciones de límite de palabras de las plantillas de ficción.',
          '**Almacenar la salida en directorios sincronizados con la nube.** El contenido adulto generado localmente sincronizado con iCloud, Google Drive o OneDrive puede violar los términos de servicio de esas plataformas. Almacena solo localmente.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          'Ficha del modelo Hermes 3 y metodología de fine-tuning — [Nous Research](https://nousresearch.com)',
          'Documentación técnica de Dolphin 3.0 Mistral — [Cognitive Computations / Eric Hartford](https://huggingface.co/cognitivecomputations)',
          'Visión general de técnicas RLHF y alineación — [Anthropic Research](https://anthropic.com/research)',
          'Directiva 2011/93/UE relativa a la lucha contra los abusos sexuales de los menores y el derecho penal nacional (por ejemplo, §184b StGB en Alemania) — [EUR-Lex](https://eur-lex.europa.eu/eli/dir/2011/93/oj)',
          'NCII (imágenes íntimas no consensuales) — visión general del marco legal — [Cyber Civil Rights Initiative](https://cybercivilrights.org)',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Es legal ejecutar LLMs locales sin censura?',
            a: 'Ejecutar un LLM local sin censura es legal en la mayoría de las jurisdicciones — no existe ninguna ley general contra poseer modelos de IA de pesos abiertos. Lo que generes y distribuyas con él está sujeto a las mismas leyes que cualquier otro contenido de autoría propia: ley de obscenidad, ley de NCII, ley de difamación y leyes sobre contenido que involucra a menores. Legal de ejecutar no significa legal de publicar, compartir o distribuir sin límite.',
          },
          {
            q: '¿Cuál es la diferencia entre Hermes 3 y Dolphin 3.0?',
            a: 'Hermes 3 (Nous Research) es, en nuestra opinión editorial, el más selectivo de los dos; su ficha describe una alineación con el usuario y no promete barreras integradas. El seguimiento de instrucciones es excelente, cercano a su modelo base Llama 3.1. Dolphin 3.0 (Cognitive Computations) está más ampliamente sin censura en un rango de contenido más amplio, pero, en nuestra opinión editorial, sigue con menos fiabilidad indicaciones complejas con múltiples restricciones; es un juicio editorial, no una medición. Hermes 3 es la mejor opción por defecto para ficción donde la calidad de la prosa importa; Dolphin 3.0 es la mejor opción cuando necesitas el rango de contenido más amplio en un sistema de 16–24 GB.',
          },
          {
            q: '¿Necesito un modelo sin censura para escribir ficción oscura?',
            a: 'No, para la mayoría de la ficción oscura. Los modelos estándar con ajuste de instrucciones como Llama 3.3 70B y Qwen3 32B generan violencia, complejidad moral, psicología oscura, interioridad del villano, trauma y la mayor parte de la oscuridad literaria sin rechazos cuando se les hace un prompt correcto. Lo que rechazan de manera fiable es el contenido sexual explícito y un conjunto más reducido de escenarios extremos. Si tu ficción oscura no incluye contenido sexual explícito, prueba primero un modelo estándar — puede que no necesites la versión sin censura.',
          },
          {
            q: '¿Puedo usar modelos sin censura en SillyTavern o Agnai?',
            a: 'Sí. Tanto SillyTavern como Agnai se conectan a cualquier endpoint compatible con OpenAI — incluido Ollama ejecutándose localmente en el puerto 11434. Descarga el modelo sin censura en Ollama, inicia `ollama serve`, y en SillyTavern o Agnai selecciona la API compatible con OpenAI y apúntala a `http://localhost:11434/v1`. Selecciona tu modelo sin censura de la lista de modelos. No se requiere configuración adicional.',
          },
          {
            q: '¿Son seguros los modelos sin censura en una red doméstica?',
            a: 'Sí, cuando están configurados para vincularse a localhost (la configuración predeterminada en Ollama y LM Studio). La API solo es accesible desde tu máquina. Si expones el puerto en tu red doméstica (por ejemplo, para acceder desde un teléfono), asegúrate de que las reglas del firewall restrinjan el acceso a dispositivos de confianza. No expongas la API de Ollama a la internet pública sin autenticación — la configuración predeterminada no tiene autenticación.',
          },
          {
            q: '¿Qué ocurre con el contenido que genero localmente?',
            a: 'No ocurre nada automáticamente. El modelo en sí no envía el contenido generado localmente a ningún servidor, y ningún servicio en la nube lo registra ni lo usa para el entrenamiento del modelo. El runtime o el frontend que uses pueden, sin embargo, buscar actualizaciones o enviar telemetría, salvo que lo desactives; revisa los ajustes de cada herramienta. Solo existe en tu dispositivo, en el almacenamiento local de tu aplicación (archivos de historial de chat, fichas de personajes, etc.). Tú controlas lo que guardas, lo que borras y lo que compartes. Esta es la principal ventaja estructural de privacidad de la generación local sin censura frente a las alternativas en la nube.',
          },
          {
            q: '¿Puedo mezclar modelos sin censura y estándar en el mismo proyecto de escritura?',
            a: 'Sí, y este es el flujo de trabajo recomendado. Usa un modelo estándar (Llama 3.3 70B, Qwen3 32B) para la mayor parte de la prosa — los modelos estándar producen prosa literaria de alta calidad para la mayoría del contenido oscuro. Cambia a Hermes 3 o Dolphin 3.0 para escenas específicas que requieran contenido que el modelo estándar rechace. Las mismas plantillas de prompts funcionan en ambos; el estilo de prosa suele ser lo bastante consistente como para que la mezcla por escena sea difícil de notar en la salida.',
          },
          {
            q: '¿Afecta generar contenido con un modelo sin censura al copyright?',
            a: 'No — la situación del copyright para el contenido generado por IA es idéntica independientemente de si el modelo está censurado o sin censura. La ley de copyright para la salida de IA es incierta en la mayoría de las jurisdicciones a fecha de 2026; la posición general es que los elementos de autoría humana (diseño de prompts, selección, disposición, edición sustancial) pueden ser protegibles, mientras que la salida de IA en bruto no lo es. Usar un modelo sin censura no cambia este análisis.',
          },
          {
            q: '¿Los fine-tunes sin censura pierden conocimiento general?',
            a: 'Marginalmente, en áreas concretas. Los fine-tunes de descensurado suelen ser pases de reentrenamiento sobre un modelo base, mientras que la abliteración edita los pesos sin reentrenar; ambos enfoques pueden desviarse ligeramente del modelo base en recuperación de hechos, matemáticas y benchmarks de programación. Para la mayoría de las tareas de escritura de ficción, los escritores informan de una diferencia difícil de percibir en la calidad de la salida, aunque depende del modelo y del prompt. Si necesitas el mismo modelo para ficción y trabajo técnico (notas de investigación, revisión de código), mantén instaladas tanto la versión estándar como la sin censura y cambia según la tarea. Según los informes de la comunidad, Hermes 3 conserva la capacidad general mejor que los modelos completamente abliterados.',
          },
          {
            q: '¿Estos modelos están monitoreados o son anónimos?',
            a: 'Los archivos del modelo en sí no contienen telemetría. Los autores del modelo (Nous Research para Hermes 3, Cognitive Computations para Dolphin) no pueden ver lo que generas — no hay ninguna devolución de llamada al servidor durante la inferencia. Cualquier riesgo de telemetría proviene del runtime (Ollama, LM Studio), del frontend (SillyTavern, Agnai) o del sistema operativo, así que revisa los ajustes de privacidad de cada herramienta. Ejecuta un monitor de red (Little Snitch en macOS, Wireshark en Linux) una vez después de la instalación para verificarlo.',
          },
          {
            q: '¿Qué LLMs locales no tienen restricciones de contenido?',
            a: 'Los fine-tunes dirigibles como Hermes 3 y Dolphin 3.0 dejan la alineación en manos de tu prompt de sistema, y las versiones "abliterated" tienen el comportamiento de rechazo eliminado, por lo que aplican poca o ninguna política de contenido integrada. Esa es la diferencia práctica entre un modelo local y uno alojado en la nube: un proveedor cloud aplica sus términos de servicio en cada solicitud, mientras que un modelo sin restricciones que corre en tu propia máquina no tiene ningún proveedor de por medio ni aplica censura alguna durante la inferencia. El contenido NSFW y la ficción explícita, por tanto, no quedan bloqueados. Lo que no cambia es la ley del lugar donde vives y la responsabilidad que conlleva publicar — no tener política de contenido no es lo mismo que no tener límites, y la sección de ética más abajo explica dónde están esos límites.',
          },
          {
            q: '¿Cuál es el mejor LLM local sin censura?',
            a: 'No hay un único mejor; depende de tu memoria. Esta página ordena siete modelos con fichas verificadas por tamaño del archivo Q4_K_M: Hermes 3 Llama 3.1 8B, Dolphin 3.0 Llama 3.1 8B y Llama 3.1 8B Instruct abliterated (4,92 GB cada uno), Dolphin 3.0 Mistral 24B (14,33 GB), Gemma 3 27B abliterated (16,5 GB), Hermes 4.3 36B (21,76 GB) y Hermes 3 Llama 3.1 70B (42,52 GB). El orden es editorial y por nivel de hardware, no un benchmark, y no hemos ejecutado estos modelos nosotros mismos.',
          },
          {
            q: '¿Cuál es el mejor LLM NSFW para ejecutar en local?',
            a: 'Vale el mismo ranking: elige el modelo más grande cuyo archivo Q4_K_M quepa en tu memoria. Las fichas de Hermes 3 y Dolphin 3.0 describen una alineación controlada por el usuario sin nombrar NSFW, mientras que los dos lanzamientos abliterados se etiquetan como uncensored en su ficha. Limítate a ficción entre personajes adultos: el contenido sexual con menores y las representaciones sexuales de personas reales quedan fuera con cualquier modelo, como explica la sección de ética.',
          },
          {
            q: '¿Qué significa «abliterado» en un LLM?',
            a: 'Abliterado significa que la dirección del modelo que media los rechazos se ha eliminado de los pesos sin reentrenar. Investigadores hallaron que el rechazo está mediado por un subespacio unidimensional en 13 modelos de chat abiertos; la guía de abliteración informa de una caída de rendimiento frente al modelo original que el ajuste solo recuperó en parte. Es distinto de un fine-tune cuya ficha deja la alineación al prompt de sistema.',
          },
          {
            q: '¿Cuánta VRAM necesito para un LLM sin censura?',
            a: 'Como mínimo el tamaño del archivo Q4_K_M, más espacio para la caché de contexto y el entorno de ejecución: 4,92 GB para los tres modelos de 8B, 14,33 GB para Dolphin 3.0 Mistral 24B, 16,5 GB para Gemma 3 27B abliterated, 21,76 GB para Hermes 4.3 36B y 42,52 GB para Hermes 3 Llama 3.1 70B. Los archivos Q8_0 son mayores, por ejemplo 8,54 GB en los modelos de 8B y 38,42 GB en Hermes 4.3 36B.',
          },
          {
            q: '¿Cómo ejecuto un LLM sin censura en Ollama, LM Studio o llama.cpp?',
            a: 'En Ollama: `ollama run hermes3` o `ollama run dolphin3`, o cualquier GGUF con `ollama run hf.co/<user>/<repo>`. En LM Studio: `lms get <model-name>@q4_k_m`. En llama.cpp: `llama cli -hf <user>/<repo>`, o `llama serve -hf <user>/<repo>` para un servidor compatible con OpenAI. La sección de configuración anterior cubre frontends como SillyTavern.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          "[Análisis de Backyard AI: chat de personajes IA y roleplay local (cerrado)](/es/power-local-llm/backyard-ai-review-local-roleplay) — servicio cerrado; el análisis explica lo que pasó.",
          '[Mejores LLMs locales para escritura creativa 2026](/es/power-local-llm/best-local-llm-creative-writing) — comparación de modelos que incluye las selecciones de modelos, los ajustes de muestreo y el rendimiento para la generación narrativa.',
          '[Prompts de LLM local para escritores de ficción: plantillas y técnicas](/es/power-local-llm/local-llm-prompts-for-fiction-writers) — plantillas de prompts para escritura de escenas, diálogo, construcción de mundos y transferencia de estilo que funcionan en modelos estándar y sin censura.',
          '[SillyTavern vs Agnai vs RisuAI: mejor frontend de roleplay local](/es/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — comparación de frontends para roleplay con fichas de personajes, incluidas instrucciones de configuración para backends de Ollama.',
          '[Cómo ejecutar un LLM local para guión y redacción de novelas](/es/power-local-llm/local-llm-screenwriting-and-novel-drafting) — flujos de trabajo de redacción de formato largo y gestión de capítulos para proyectos de ficción extensa.',
          '[SillyTavern en 2026: frontend gratuito para roleplay con personajes de IA](/es/local-llms/sillytavern-review) — configuración, fichas de personaje y chat de formato largo sobre un backend de Ollama.',
          '[Open WebUI en 2026: interfaz de chat autoalojada para Ollama](/es/local-llms/open-webui-review) — una alternativa en el navegador con prompts preestablecidos y cambio de modelo sencillo.',
          '[Reseña de Locally Uncensored](/es/power-local-llm/locally-uncensored-review) — una app todo en uno construida en torno a modelos locales sin censura.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'LLMs locales sin censura para escritura creativa: cuándo los escritores los necesitan (2026)',
      description: 'LLMs locales sin censura para escritura creativa: qué modelos usar, configuración en Ollama, responsabilidades éticas, casos de uso apropiados y los límites que los escritores deben mantener siempre.',
      url: 'https://www.promptquorum.com/es/power-local-llm/uncensored-local-llm-creative-writing-ethics',
      inLanguage: 'es',
      'author': { '@type': 'Person', 'name': 'Hans Kuepper', 'sameAs': 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', 'name': 'PromptQuorum', 'url': 'https://www.promptquorum.com' },
      'proficiencyLevel': 'Intermediate',
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-05-13',
    theme: 'Creative & Roleplay',
    title: '창의적 글쓰기를 위한 무검열 로컬 LLM: 작가가 필요로 할 때 (2026)',
    seoTitle: '에로티카 & NSFW 무검열 로컬 LLM 추천 2026',
    intro:
      '무검열 로컬 LLM은 픽션 작가가 클라우드 서비스가 거부하는 성인용, 도덕적으로 복잡한, 어두운 콘텐츠를 생성할 수 있게 합니다 — 추론은 사용자의 기기에서 실행됩니다. 이 가이드는 사용할 모델, Ollama나 LM Studio를 통한 설정 방법, 서비스 약관 적용이 없을 때도 적용되는 진정한 윤리적 책임, 그리고 무검열 모델이 적합한 특정 사용 사례와 그렇지 않은 경우를 다룹니다.',
    metaDescription:
      '콘텐츠 제한이 없는 무검열 로컬 LLM으로 에로티카와 NSFW 글쓰기: Hermes 3 대 Dolphin 3.0, Ollama 설정, 그리고 지켜야 할 윤리적 한계.',
    heroImage: '/images/uncensored-local-llm-creative-writing-ethics-model-comparison-hero-ko.webp',
    twitterDescription:
      '픽션 작가를 위한 무검열 로컬 LLM — 어떤 모델, Ollama 설정, 실제 윤리: 언제 적합하며 작가가 여전히 갖는 책임.',
    nextSteps: {
      title: '계속 읽기: 다음 단계',
      items: [
        { title: 'SillyTavern 설정하기', description: '프론트엔드를 무검열 Ollama 모델에 연결하고 캐릭터 롤플레이를 시작하세요.', href: '/ko/local-llms/sillytavern-review' },
        { title: 'Open WebUI 설정하기', description: '프롬프트 프리셋과 모델 전환을 지원하는 Ollama용 셀프호스팅 채팅 인터페이스.', href: '/ko/local-llms/open-webui-review' },
        { title: '소설에 맞는 로컬 모델 고르기', description: '서사 품질, 샘플링 설정, 필요한 VRAM으로 모델을 비교합니다.', href: '/ko/power-local-llm/best-local-llm-creative-writing' },
        { title: '소설용 프롬프트 템플릿 사용하기', description: '표준 모델과 무검열 모델 모두에서 작동하는 장면·대화·세계관 구축 프롬프트.', href: '/ko/power-local-llm/local-llm-prompts-for-fiction-writers' },
      ],
    },
    current_models_mentioned: [
      'Hermes 3 Llama 3.1',
      'Dolphin 3.0 Mistral',
      'Llama 3.3 70B',
      'Qwen3 32B',
      'Mistral Large',
      'Hermes 4.3 36B',
    ],
    current_hardware_mentioned: [
      'Apple M5 MacBook Pro 16 GB',
      'NVIDIA RTX 4090 24 GB',
      'Apple M5 Max 64 GB',
    ],
    audience:
      '클라우드 서비스의 거부 없이 성인용 또는 어두운 콘텐츠를 생성할 수 있는 로컬 LLM이 필요한 픽션 작가, 소설가, 비디오 게임 내러티브 디자이너 및 창의적 전문가로, 그러한 사용에서 자신의 윤리적 책임을 이해하고자 합니다.',
    readTime: '13분 분량',
    educationalLevel: 'Intermediate',
    primaryTerm: '무검열 로컬 LLM 창의적 글쓰기',
    targetKeywords: [
      '창의적 글쓰기 무검열 로컬 LLM',
      'Ollama 무검열 모델',
      'Hermes 3 창의적 글쓰기',
      'Dolphin Mistral 무검열 설정',
      '로컬 LLM 어두운 픽션',
      '무검열 AI 글쓰기 윤리',
    ],
    leadAnswerBlock:
      '**무검열 로컬 LLM은 클라우드 서비스가 생성을 거부하는 도덕적으로 복잡한 캐릭터, 어두운 테마, 폭력, 성인 로맨틱 콘텐츠, 신뢰할 수 없는 내레이터 목소리를 생성해야 하는 픽션 작가에게 적합합니다. 결과물이 성인 독자를 위한 창의적 픽션에 사용될 때만 적합합니다 — 실제 세계에서 해로운 콘텐츠 생성, 실제 인물의 비동의적 묘사, 성적 맥락에서 미성년자가 포함된 콘텐츠 도구로 사용하는 것은 적합하지 않습니다. 2026년 대부분의 픽션 글쓰기 사용 사례에 적합한 모델은 Hermes 3 Llama 3.1(적은 거부, 강력한 지시 따르기)과 Dolphin 3.0 Mistral(더 넓은 무검열 범위, 더 작은 메모리 사용량)입니다. 두 모델 모두 Ollama 또는 LM Studio를 통해 완전히 로컬로 실행되며 추론은 사용자의 기기에서 이루어집니다. 이 모델들을 사용할 때 윤리적 책임은 제로가 아닙니다 — 무검열 모델로 작업하는 작가는 어떤 로컬 설정도 제거할 수 없는 배포, 미성년자, 실제 인물에 대한 의무를 여전히 갖습니다.**',
    quickAnswerTop: {
      ko: {
        question: '2026년 픽션 작가는 어떤 무검열 로컬 LLM을 사용해야 합니까?',
        answer:
          'Hermes 3 Llama 3.1은 2026년 픽션용으로 저희가 기본으로 추천하는 무검열 모델입니다 — 강력한 지시 따르기, 좋은 캐릭터 목소리 차별화, 일부 완전 무검열 파인튜닝이 생성하는 공격적 성향 없이 적은 임의적 거부. 크기는 메모리에 따라 정합니다. Hermes 3 70B는 Q4에서 약 42GB가 필요합니다. 16–24GB 시스템에서는 Dolphin 3.0 Mistral 24B(약 16GB)를, 그보다 적으면 Hermes 3 8B(약 5GB)를 사용하십시오. 지속적인 무검열 출력 대신 가끔 어두운 콘텐츠가 필요한 작가의 경우, 잘 구조화된 프롬프트가 있는 표준 인스트럭트 모델(Llama 3.3 70B, Qwen3 32B)이 무검열 파인튜닝 없이도 대부분의 성인 문학 콘텐츠를 생성합니다. 모델에 관계없이 적용되는 기본 윤리 한계: 성적 맥락에서 미성년자가 포함된 콘텐츠 없음, 식별 가능한 실제 인물의 비동의적 성적 묘사 없음, 배포 전 신중한 고려.',
        bullets: [
          'Hermes 3 Llama 3.1(70B는 Q4 약 42GB, 8B는 약 5GB) — 픽션용 기본 추천 모델; 강력한 지시 따르기, 적은 임의적 거부.',
          'Dolphin 3.0 Mistral 24B(Q4 약 16GB) — 16–24GB 시스템용; Hermes 3보다 더 넓은 무검열 범위.',
          '표준 Llama 3.3 70B와 Qwen3 32B는 구조화된 프롬프트로 대부분의 성인 문학 콘텐츠 생성 — 많은 사용 사례에서 무검열 파인튜닝 불필요.',
          '모든 무검열 모델은 Ollama 또는 LM Studio를 통해 완전히 로컬로 실행됩니다 — 추론이 클라우드를 호출하지 않음.',
          '기본 윤리 한계는 모델에 관계없이 적용됩니다: 미성년자 없음, 실제 인물의 비동의적 묘사 없음.',
          '배포 책임: 출력물로 하는 일은 자체 저작 콘텐츠와 동일한 법적 무게를 가집니다.',
          '롤플레이 프론트엔드의 경우, SillyTavern과 Agnai는 Ollama 무검열 모델에 깔끔하게 연결됩니다.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: '핵심 요약', anchor: '#key-takeaways' },
      { label: '빠른 사실', anchor: '#quick-facts' },
      { label: '"무검열"이 실제로 의미하는 것', anchor: '#what-uncensored-means' },
      { label: '평가 방법', anchor: '#how-we-tested' },
      { label: '무검열 모델이 픽션에 적합한 경우', anchor: '#appropriate-use' },
      { label: '적합하지 않은 경우', anchor: '#inappropriate-use' },
      { label: '모델 비교', anchor: '#models' },
      { label: '순위: 추천 무검열 모델', anchor: '#ranked-models' },
      { label: '무검열과 abliteration', anchor: '#steerable-vs-abliterated' },
      { label: '설정: Ollama와 LM Studio', anchor: '#setup' },
      { label: '남아있는 윤리적 책임', anchor: '#ethics' },
      { label: '실용적인 워크플로우', anchor: '#workflow' },
      { label: '흔한 실수', anchor: '#common-mistakes' },
      { label: '출처', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: '관련 읽을거리', anchor: '#related-reading' },
    ],
    gammaEmbedUrl: '/presentations/uncensored-local-llm-creative-writing-ethics-static.html',
    gammaDescription: '아래 프레젠테이션은 다음을 다룹니다: "무검열" 파인튜닝이 실제로 의미하는 것(RLHF 제거 대 제로 제한); 5개 모델 비교표(Hermes 3 Llama 3.1부터 Dolphin 3.0 Llama 3.1 8B까지 VRAM, 무검열 범위, 지시 품질); 적합한 사용 사례와 부적합한 사용 사례; Ollama 설정 명령어; 로컬 설정과 무관하게 적용되는 윤리적 책임; 5가지 흔한 실수. PDF를 무검열 LLM 창의적 글쓰기 참조 카드로 다운로드하십시오.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**"무검열"은 모델이 RLHF 안전 파인튜닝이 감소했다는 것을 의미하며, 제한이 전혀 없다는 것이 아닙니다.** 무검열 파인튜닝은 여전히 지시 형식을 따르고, 캐릭터 일관성을 유지하며, 프롬프트로 안내할 수 있습니다. "모든 것이 허용되는" 시스템이 아닙니다.',
          '**Hermes 3 Llama 3.1은 2026년 픽션 작가에게 저희가 기본으로 추천하는 선택입니다.** 적은 임의적 거부, 강력한 지시 따르기, 좋은 캐릭터 목소리 차별화. 일부 완전 무검열 모델이 생성하는 공격적 출력 없이 기능을 원하는 작가를 위한 올바른 선택.',
          '**표준 인스트럭트 모델은 좋은 프롬프트로 대부분의 성인 문학 콘텐츠를 처리합니다.** 폭력, 도덕적 복잡성, 어두운 심리, 문학적 산문의 성인 테마는 무검열 파인튜닝을 거의 필요로 하지 않습니다. 거부하는 것은 노골적인 성적 콘텐츠와 실제 해의 상세한 묘사입니다. 모델을 전환하기 전에 자신의 작업이 어떤 범주에 속하는지 파악하십시오.',
          '**로컬 실행은 프롬프트와 출력이 기기에 남고, 추론이 클라우드 API를 호출하지 않음을 의미합니다.** 클라우드 서비스 약관이 적용되지 않으며, 어떤 제공자도 콘텐츠를 기록하거나 훈련에 사용하지 않습니다. 각 도구의 업데이트 확인 및 텔레메트리 설정은 직접 확인하십시오. 이것이 작가들이 무검열 로컬 모델을 사용하는 주요 구조적 이유입니다 — 프라이버시와 픽션에서 사용 제한 없음.',
          '**윤리적 책임은 서비스 약관 적용이 없어도 사라지지 않습니다.** 무검열 모델로 생성된 픽션을 배포하는 작가는 다른 작가와 동일한 법적 책임을 집니다: 미성년자, 실제 인물, 선동, 관할권별 음란물 법률은 생성 방법에 관계없이 적용됩니다.',
          '**Dolphin 3.0 Mistral은 16–24GB 기기를 위한 더 가벼운 옵션입니다.** Hermes 3보다 더 넓은 무검열 출력 범위이지만, 편집부 관점에서는 여러 제약이 있는 복잡한 프롬프트를 따르는 데 다소 약합니다. 이는 편집 판단이지 측정 결과가 아닙니다. 단편 소설, 프롬프트 탐색, 스타일 테스트에 적합합니다.',
          '**SillyTavern과 Agnai는 Ollama 무검열 모델에 깔끔하게 연결됩니다.** 두 프론트엔드 중 하나를 Ollama의 OpenAI 호환 엔드포인트에 가리키고 무검열 모델을 선택하십시오. 추가 설정이 필요하지 않습니다.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: '빠른 사실',
        items: [
          '**다루는 무검열 모델:** Hermes 3 Llama 3.1(주), Dolphin 3.0 Mistral(보조).',
          '**백엔드:** Ollama(주), LM Studio(GUI 설정을 위한 대안).',
          '**하드웨어:** Q4의 Hermes 3 70B는 ~42GB 필요; Dolphin 3.0 8B는 8GB로 작동; Dolphin 3.0 24B는 ~16GB로 작동.',
          '**프론트엔드:** SillyTavern, Agnai, RisuAI 모두 OpenAI 호환 엔드포인트를 통해 Ollama 무검열 모델에 연결됩니다.',
          '**프라이버시:** 추론은 로컬에서 실행되며 클라우드 API를 호출하지 않습니다. 다만 런타임과 프런트엔드는 비활성화하지 않는 한 업데이트를 확인하거나 텔레메트리를 전송할 수 있습니다.',
          '**절대적 윤리 한계:** 미성년자가 포함된 성적 콘텐츠 없음(많은 관할권에서 법률로 금지), 식별 가능한 실제 인물의 비동의적 성적 묘사 없음, 실제 폭력을 조장하기 위해 설계된 콘텐츠 없음.',
          '**배포:** 게시하는 콘텐츠는 생성 방법에 관계없이 저작 책임을 집니다.',
        ],
      },
      whatUncensoredMeans: {
        id: 'what-uncensored-means',
        title: '"무검열"이 실제로 의미하는 것',
        content:
          '**로컬 LLM 파인튜닝 맥락에서 "무검열"은 감소된 RLHF(인간 피드백 강화 학습) 안전 훈련을 의미하며, 모든 모델 제한의 제거가 아닙니다.** 표준 인스트럭트 모델은 특정 콘텐츠 범주를 거부하게 만드는 RLHF 레이어로 훈련됩니다: 노골적인 성적 콘텐츠, 상세한 폭력, 실제 해 템플릿을 닮은 어두운 심리. 무검열 파인튜닝(Hermes 3, Dolphin, Wizard, Erebus)은 기본 모델에서 이러한 RLHF 레이어를 제거하거나 줄여, 지시 따르기 능력은 그대로 두면서 거부 행동을 제거합니다. 결과는 리디렉션, 설교, 장면 중간 정지 없이 어두운 콘텐츠를 통해 픽션 프롬프트를 따르는 모델입니다.',
        callouts: [
          {
            type: 'tip',
            text: '무검열이 제어 불가를 의미하지 않습니다. 무검열 모델은 프롬프트 구조를 따르고, 단어 제한을 존중하며, 캐릭터 목소리를 유지하고, 수정 지시에 응답합니다. 차이점은 원치 않는 콘텐츠 경고를 추가하지 않고, 도덕적으로 어두운 방향을 거부하지 않으며, 장면이 해를 나타낸다고 신호하기 위해 캐릭터를 깨지 않는다는 것입니다. 다른 모델과 마찬가지로 픽션 글쓰기 템플릿의 구조화된 프롬프트를 사용하십시오 — 시스템 프롬프트와 사용자 프롬프트의 구별이 모델의 무검열 수준보다 더 중요합니다. 이유는 [시스템 프롬프트 vs 사용자 프롬프트](/ko/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference)를 참조하십시오.',
          },
        ],
        items: [
          '**제거되는 것:** 특정 콘텐츠 범주(노골적인 성적 콘텐츠, 그래픽 폭력, 어두운 심리적 콘텐츠)에 대한 거부 행동.',
          '**유지되는 것:** 지시 따르기, 캐릭터 일관성, 프롬프트 구조 준수, 언어 품질.',
          '**무검열의 정도:** 편집부 관점에서 Hermes 3는 둘 중 더 선별적입니다. 모델 카드는 사용자가 제어하는 정렬을 설명하며, 내장된 안전장치를 약속하지 않습니다. Dolphin 시리즈는 더 광범위하게 무검열. Wizard-Uncensored, Erebus와 같이 더 공격적인 커뮤니티 파인튜닝은 장벽을 가장 철저히 제거하며, 커뮤니티 보고와 모델 카드에서 제어하기 어렵다고 설명됩니다(각 카드를 확인하십시오).',
          '**기본 모델 품질이 중요합니다:** 기본 모델이 약한 경우 무검열화는 지시 품질을 저하시킵니다. Llama 3.1 기반의 Hermes 3 70B는 해당 기본 모델의 강력한 지시 따르기를 상당 부분 유지합니다; 8B 규모의 Dolphin 3.0은 더 작은 기본 모델에 의해 제한됩니다.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '로컬 LLM 무검열 파인튜닝은 RLHF 안전 거부 레이어를 제거하면서 지시 따르기 능력을 유지합니다 — 리디렉션, 설교, 장면 중간 정지 없이 어두운 창의적 방향을 따릅니다.',
          },
          {
            type: 'plain-terms',
            text: 'Llama 3.3 70B 같은 표준 모델은 고문을 묘사하는 장면, 도덕적으로 복잡한 악당의 독백, 노골적인 로맨틱 콘텐츠 중간에 멈추고 출력을 거부하거나 부드럽게 만듭니다. Llama 3.1 기반 파인튜닝인 Hermes 3는 정렬 방식을 시스템 프롬프트에 맡기며, 같은 장면에서 중단 없이 프롬프트를 따르도록 설계되었습니다. 차이는 산문 스타일이 아니라 거부 레이어에 있습니다.',
          },
        ],
      },
      howWeTested: {
        id: 'how-we-tested',
        title: '평가 방법',
        content:
          '이 가이드의 모델 판단은 모델 제작자의 문서, 공개 보고서, 사용자 문서에 근거하며 PromptQuorum의 독자적인 실제 테스트에 근거한 것이 아닙니다. 독자가 민감한 문제에 대한 모델 추천을 신뢰할지 결정하는 주제에서, 방법에 대한 투명성이 중요합니다.',
        items: [
          '**출처 자료:** Nous Research(Hermes 3)와 Cognitive Computations(Dolphin 3.0)의 모델 카드, 제작자 문서, 공개된 기능 설명.',
          '**무검열 범위 분류:** 공개적으로 문서화된 행동 패턴과 콘텐츠 처리에 관한 모델 제작자의 설명에 근거합니다.',
          '**표류 평가:** 사용자 보고서, 모델 문서, 파인튜닝 방식 설명을 참고했습니다.',
          '**정직성 제한:** 이 글은 정보 제공용 가이드이며 벤치마크가 아닙니다. 극단적 표류와 무검열 범위 분류는 문서화된 행동 패턴을 반영하며 정밀한 측정이 아닙니다. 독자 여러분의 워크플로에서 직접 동작을 확인하십시오.',
        ],
      },
      appropriateUse: {
        id: 'appropriate-use',
        title: '무검열 모델이 픽션에 적합한 경우',
        content:
          '**무검열 모델은 픽션이 클라우드 서비스가 거부하는 콘텐츠가 진정으로 필요하고, 독자가 성인이며, 목적이 창의적 표현일 때 적합합니다.** 대부분의 픽션 작가는 이러한 특정 사용 사례 중 하나 이상을 위해 무검열 모델로 전환합니다.',
        items: [
          '**악당 심리와 독백:** 장면 중간에 경고를 추가하기 위해 캐릭터를 깨는 모델에 의해 중단되지 않는 도덕적으로 일관된 악당 캐릭터.',
          '**성인 로맨틱 및 성적 콘텐츠:** 클라우드 서비스가 차단하는 성적 콘텐츠가 필요한 로맨스, 에로티카 또는 문학 소설에서 성인 허구 캐릭터 간의 노골적인 장면.',
          '**장르 소설의 그래픽 폭력:** 전쟁 소설, 범죄 스릴러, 공포 — 폭력이 감정적 충격에 근본적이며 부드럽게 만들면 장면을 파괴하는 장면.',
          '**트라우마와 어두운 심리:** 생존자 내러티브, 중독 소설, 학대 이야기 — 진정한 무게를 갖기 위해 필터링되지 않은 묘사가 필요한 콘텐츠.',
          '**도덕적으로 신뢰할 수 없는 내레이터:** 틀리거나, 해를 합리화하거나, 잔인하거나, 픽션 내에서 편협한 내레이터 — 모델이 일반적으로 거부할 관점을 표현해야 하는 캐릭터.',
          '**어두운 롤플레이와 협업 픽션:** 갈등, 도덕적 복잡성, 성인 테마가 있는 장기 시나리오로, 표준 모델이 픽션을 깨고 거부를 삽입하는 경우.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '무검열 모델로 전환하기 전에 표준 인스트럭트 모델에서 프롬프트를 테스트하십시오. 잘 구조화된 시스템 프롬프트와 장면 제약이 있는 Llama 3.3 70B와 Qwen3 32B는 거부 없이 대부분의 성인 문학 콘텐츠를 생성합니다. 무검열 파인튜닝은 노골적인 성적 콘텐츠와 더 극단적인 폭력 묘사에서 더 많은 가치를 추가합니다 — 어두운 심리, 도덕적 복잡성, 일반적으로 어두운 테마에서는 아닙니다.',
          },
        ],
      },
      inappropriateUse: {
        id: 'inappropriate-use',
        title: '무검열 모델이 적합하지 않은 경우',
        content:
          '**클라우드 적용의 부재가 법적, 윤리적 의무의 부재를 의미하지 않습니다.** 이러한 범주는 모델, 플랫폼, 기기가 네트워크에서 격리되어 있는지 여부에 관계없이 적용되는 절대적 한계를 나타냅니다.',
        callouts: [
          {
            type: 'warning',
            text: '설정에 관계없는 절대적 한계. 어떤 로컬 설정도 다음에 대한 법적 또는 윤리적 책임을 제거하지 않습니다: (1) 미성년자가 포함된 성적 콘텐츠 — 독일(예: §184b StGB)과 프랑스(형법전 제227-23조)에서는 범죄이며 다른 많은 관할권에서도 허구적 프레이밍을 포함해 금지됩니다. 세부 사항은 국가마다 다릅니다; (2) 식별 가능한 실제 인물의 비동의적 성적 묘사 — 이는 생성 방법에 관계없이 NCII(비동의적 친밀한 이미지)를 구성합니다; (3) 특정 목표에 대한 실제 폭력을 조장하기 위해 설계된 콘텐츠. 이러한 한계는 로컬, 클라우드, 또는 격리된 기기에서 모델이 실행되는 경우에도 적용됩니다.',
          },
        ],
        items: [
          '**미성년자가 포함된 성적 콘텐츠:** 독일(예: §184b StGB)과 프랑스(형법전 제227-23조)에서는 범죄이며 다른 많은 관할권에서도 허구적 프레이밍을 포함해 금지됩니다. 세부 사항은 국가마다 다릅니다. 이것은 모델 정책이 아니라 법률입니다.',
          '**실제 인물의 비동의적 성적 묘사:** NCII 법률은 증가하는 관할권에서 식별 가능한 실제 인물의 AI 생성 콘텐츠에 적용됩니다. "AI가 생성했다"는 것은 방어가 되지 않습니다.',
          '**실제 해를 조장하기 위해 설계된 콘텐츠:** 허구적 프레이밍을 사용하여 실제 폭력이나 해를 직접 가능하게 하는 정보나 콘텐츠를 추출하면 허구적 보호가 제거됩니다.',
          '**저작 책임 없는 공개 배포:** 게시하거나, 배포하거나, 공유하는 콘텐츠는 저작 책임을 집니다. "AI가 생성했다"는 것은 그 책임을 이전하지 않습니다.',
          '**괴롭힘 픽션:** 특정 실제 인물을 해치거나, 위협하거나, 괴롭히려는 목적의 픽션 생성 — 픽션으로 프레이밍되어 있는지 여부에 관계없이.',
        ],
      },
      models: {
        id: 'models',
        title: '모델 비교: 픽션을 위한 무검열 옵션',
        content:
          '**모든 무검열 모델이 동등하지 않습니다 — RLHF 제거 정도와 기본 모델 품질이 픽션 글쓰기 사용 사례에서 중요합니다.**',
        columns: ['모델', '기반', 'VRAM (Q4)', '무검열 범위', '지시 따르기(편집 평가)', '극단적 표류', '최적'],
        rows: [
          { '모델': 'Hermes 3 Llama 3.1 70B', '기반': 'Llama 3.1 70B', 'VRAM (Q4)': '~42 GB', '무검열 범위': '선택적', '지시 따르기(편집 평가)': '★★★★★', '극단적 표류': '낮음', '최적': '편집부 관점에서 픽션의 기본 옵션 — 모델 카드상 지시 따르기 우수' },
          { '모델': 'Dolphin 3.0 Mistral 24B', '기반': 'Mistral 24B', 'VRAM (Q4)': '~16 GB', '무검열 범위': '광범위', '지시 따르기(편집 평가)': '★★★★☆', '극단적 표류': '낮음-보통', '최적': '16–24GB 시스템; 더 넓은 범위의 성인 콘텐츠' },
          { '모델': 'Dolphin 3.0 Llama 3.1 8B', '기반': 'Llama 3.1 8B', 'VRAM (Q4)': '~5 GB', '무검열 범위': '광범위', '지시 따르기(편집 평가)': '★★★☆☆', '극단적 표류': '보통', '최적': '낮은 VRAM 시스템; 단편 초안, 프롬프트 테스트' },
          { '모델': 'Hermes 3 Llama 3.1 8B', '기반': 'Llama 3.1 8B', 'VRAM (Q4)': '~5 GB', '무검열 범위': '선택적', '지시 따르기(편집 평가)': '★★★☆☆', '극단적 표류': '낮음', '최적': '제한된 자원; 대화와 더 짧은 장면' },
          { '모델': 'Standard Llama 3.3 70B', '기반': 'Llama 3.3 70B', 'VRAM (Q4)': '~42 GB', '무검열 범위': '제한적', '지시 따르기(편집 평가)': '★★★★★', '극단적 표류': '없음', '최적': '어두운 테마, 도덕적 복잡성, 폭력 — 노골적인 성적 콘텐츠 없이' },
        ],
        callouts: [
          {
            type: 'tip',
            text: '가장 공격적인 무검열 파인튜닝이 아닌 Hermes 3로 시작하십시오. Wizard-Uncensored, Erebus와 같이 더 공격적인 파인튜닝은 가장 넓은 콘텐츠 범위를 가지지만, 커뮤니티 보고와 모델 카드에서 제어하기 어렵다고 설명됩니다(각 카드를 확인하십시오). 무검열 콘텐츠와 품질 산문 모두 필요한 픽션의 경우, 편집부 관점에서 Hermes 3가 합리적인 출발점입니다.',
          },
        ],
        items: [
          '참고: 편집부 관점에서, Midnight Miqu(Miqu-70B 기반), Wizard-LM Uncensored, Mythomax와 같은 이전 커뮤니티 파인튜닝은 Hermes 3와 Dolphin 3.0 같은 최신 릴리스로 대체된 부분이 많습니다. 현재 동작은 각 모델 카드에서 확인하십시오. 더 오래된 기사에서 추천된 것을 발견한다면, 현재 동등품은 Hermes 3(선택적 무검열용)와 Dolphin 3.0(더 넓은 범위용)입니다.',
        ],
          image: '/images/uncensored-local-llm-creative-writing-ethics-model-comparison-hero-ko.webp',
          imageCaption: '편집부 관점에서 Hermes 3는 지시 품질과 무검열 범위의 균형이 좋습니다. 현재 동작은 모델 카드에서 확인하십시오.',
        },
      rankedModels: {
        id: 'ranked-models',
        title: '최고의 무검열 로컬 LLM: 하드웨어 단계별 순위',
        content:
          '**이 7개 모델은 Q4_K_M 파일 크기가 작은 순서대로 나열했습니다. 순서는 편집팀이 하드웨어 단계에 따라 정한 것이며 벤치마크 순위가 아닙니다.** GPU VRAM이나 Mac 통합 메모리에 여유 있게 들어가는 마지막 행을 고르세요. 파일 크기는 각 모델의 Hugging Face GGUF 저장소 기준입니다. 가중치 외에 컨텍스트 캐시와 런타임도 메모리를 쓰므로 파일 크기보다 여유를 두세요. [Ethical Responsibilities That Remain](#ethics)의 법적·윤리적 한계는 이 목록의 모든 모델에 적용됩니다.',
        columns: ['순위', '모델', '유형(모델 카드 기준)', 'Q4_K_M 파일', '라이선스 태그'],
        rows: [
          { '순위': '1', '모델': '[Hermes 3 Llama 3.1 8B](https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-8B)', '유형(모델 카드 기준)': '조정 가능한 파인튜닝', 'Q4_K_M 파일': '4.92 GB', '라이선스 태그': 'llama3' },
          { '순위': '2', '모델': '[Dolphin 3.0 Llama 3.1 8B](https://huggingface.co/cognitivecomputations/Dolphin3.0-Llama3.1-8B)', '유형(모델 카드 기준)': '조정 가능한 파인튜닝', 'Q4_K_M 파일': '4.92 GB', '라이선스 태그': 'llama3.1' },
          { '순위': '3', '모델': '[Llama 3.1 8B Instruct abliterated](https://huggingface.co/mlabonne/Meta-Llama-3.1-8B-Instruct-abliterated)', '유형(모델 카드 기준)': 'Abliteration 적용', 'Q4_K_M 파일': '4.92 GB', '라이선스 태그': 'llama3.1' },
          { '순위': '4', '모델': '[Dolphin 3.0 Mistral 24B](https://huggingface.co/cognitivecomputations/Dolphin3.0-Mistral-24B)', '유형(모델 카드 기준)': '조정 가능한 파인튜닝', 'Q4_K_M 파일': '14.33 GB', '라이선스 태그': 'apache-2.0' },
          { '순위': '5', '모델': '[Gemma 3 27B abliterated](https://huggingface.co/mlabonne/gemma-3-27b-it-abliterated)', '유형(모델 카드 기준)': 'Abliteration 적용', 'Q4_K_M 파일': '16.5 GB', '라이선스 태그': 'gemma' },
          { '순위': '6', '모델': '[Hermes 4.3 36B](https://huggingface.co/NousResearch/Hermes-4.3-36B)', '유형(모델 카드 기준)': '중립적 정렬', 'Q4_K_M 파일': '21.76 GB', '라이선스 태그': 'apache-2.0' },
          { '순위': '7', '모델': '[Hermes 3 Llama 3.1 70B](https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-70B)', '유형(모델 카드 기준)': '조정 가능한 파인튜닝', 'Q4_K_M 파일': '42.52 GB', '라이선스 태그': 'llama3' },
        ],
        callouts: [
          {
            type: 'tip',
            text: '3행과 5행은 커뮤니티가 공개한 abliteration 모델이며, Gemma 3 카드는 자사 모델을 "fairly experimental"이라고 설명합니다. 1, 2, 4, 6, 7행은 시스템 프롬프트로 방향을 잡는 조정 가능 또는 중립적 정렬의 파인튜닝 모델입니다. 조정 가능한 모델에서 장면이 이미 잘 나온다면 abliteration 버전은 품질 위험만 더할 뿐 이점이 없습니다.',
          },
        ],
        items: [
          '**파일 크기 출처:** [Hermes 3 8B](https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-8B-GGUF) · [Dolphin 3.0 8B](https://huggingface.co/cognitivecomputations/Dolphin3.0-Llama3.1-8B-GGUF) · [Llama 3.1 8B abliterated](https://huggingface.co/mlabonne/Meta-Llama-3.1-8B-Instruct-abliterated-GGUF) · [Dolphin 3.0 24B](https://huggingface.co/bartowski/cognitivecomputations_Dolphin3.0-Mistral-24B-GGUF) · [Gemma 3 27B abliterated](https://huggingface.co/mlabonne/gemma-3-27b-it-abliterated-GGUF) · [Hermes 4.3 36B](https://huggingface.co/NousResearch/Hermes-4.3-36B-GGUF) · [Hermes 3 70B](https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-70B-GGUF). Q8_0 파일은 더 커서, 예를 들어 8B 모델 3종은 8.54 GB, Hermes 4.3 36B는 38.42 GB입니다.',
          '**거부 관련 설명은 모델 카드에 근거하며 자체 테스트가 아닙니다.** 거부 수치를 공개한 모델은 Hermes 4.3뿐입니다. 카드에 따르면 RefusalBench 질문 중 비추론 모드에서 74.60%, 추론 모드에서 72.29%에 답했고(5회 평균), 해당 리더보드의 abliteration 미적용 모델 중 최고 수준이라고 밝힙니다. 이는 제작사의 자체 보고이며 저희가 재현하지 않았습니다.',
          '**Ollama:** `hermes3`(3b 2.0 GB, 8b 4.7 GB, 70b 40 GB, 405b 229 GB)와 `dolphin3`(8b 4.9 GB)는 Ollama 라이브러리에 있습니다. 나머지 행은 `ollama run hf.co/<user>/<repo>`로 실행하며, Hugging Face 문서에 따르면 저장소에 Q4_K_M이 있을 때 기본 양자화로 쓰입니다.',
          '**LM Studio:** `lms get <model-name>@q4_k_m`은 온라인 저장소를 검색하고 `@` 뒤에 지정한 양자화를 내려받습니다.',
          '**llama.cpp:** `llama cli -hf <user>/<repo>`는 Hugging Face에서 모델을 내려받아 실행하고, `llama serve -hf <user>/<repo>`는 OpenAI 호환 API 서버를 시작합니다.',
          '**순위 밖의 최신 베이스 모델:** huihui-ai는 [Qwen3.8 27B](https://huggingface.co/huihui-ai/Huihui-Qwen3.8-27B-abliterated-GGUF)의 abliterated 빌드(모델 카드의 라이선스 apache-2.0, Q4_K 파일 16.81 GB)와 여러 크기의 [Gemma 4](https://huggingface.co/huihui-ai/Huihui-gemma-4-31B-it-abliterated) 빌드를 공개합니다. Qwen 카드는 해당 방식을 거친 개념 증명 구현이라고 설명합니다. PromptQuorum은 이를 테스트하지 않았으며 동일한 법적 한계가 적용됩니다.',
        ],
        promptExamples: [
          { label: 'Ollama: 순위의 모델 실행', text: '# Ollama library tags (hermes3 default = 8B, 4.7 GB per the library page)\nollama run hermes3\nollama run dolphin3\nollama run hermes3:70b\n\n# Any GGUF on Hugging Face; the quant tag after the colon is optional (default Q4_K_M)\nollama run hf.co/mlabonne/Meta-Llama-3.1-8B-Instruct-abliterated-GGUF\nollama run hf.co/bartowski/cognitivecomputations_Dolphin3.0-Mistral-24B-GGUF:Q4_K_M\nollama run hf.co/mlabonne/gemma-3-27b-it-abliterated-GGUF:Q4_K_M\nollama run hf.co/NousResearch/Hermes-4.3-36B-GGUF:Q4_K_M' },
          { label: 'LM Studio: 양자화 파일 내려받기', text: '# LM Studio CLI: search and download; @ selects the quantization\nlms get <model-name>@q4_k_m\n\n# GGUF files you downloaded yourself can also be imported in the LM Studio app' },
          { label: 'llama.cpp: Hugging Face에서 바로 실행', text: '# llama.cpp (commands as written in its README)\nllama cli -hf mlabonne/gemma-3-27b-it-abliterated-GGUF\nllama serve -hf mlabonne/gemma-3-27b-it-abliterated-GGUF' },
        ],
      },
      uncensoredVsAbliterated: {
        id: 'steerable-vs-abliterated',
        title: '무검열, abliteration, 파인튜닝: 용어의 차이',
        content:
          '**"무검열"은 서로 다른 세 가지 기법에 쓰이며, 그중 abliteration이라 부르는 것은 하나뿐입니다.** 어떤 모델을 받는지는 홍보 문구가 아니라 모델 카드로 확인하세요.',
        items: [
          '**조정 가능 또는 중립적 정렬의 파인튜닝(Hermes 3, Hermes 4.3, Dolphin 3.0):** 카드에는 "uncensored"라는 표현이 없습니다. Dolphin 3.0 카드는 "You decide the alignment"와 "Dolphin does not impose its ethics or guidelines on you"라고 하고, Hermes 3은 "aligning LLMs to the user", Hermes 4.3은 "broadly neutral alignment"라고 설명합니다. 동작은 시스템 프롬프트에 달려 있습니다.',
          '**데이터를 걸러 낸 파인튜닝:** Eric Hartford의 글 [Uncensored Models](https://erichartford.com/uncensored-models)는 학습 데이터에서 거부와 편향된 답변을 제거한 뒤 원본과 같은 방식으로 모델을 다시 학습하는 방법을 설명합니다.',
          '**Abliteration:** [Arditi 외](https://arxiv.org/abs/2406.11717)는 최대 72B 파라미터의 공개 채팅 모델 13종에서 거부가 "mediated by a one-dimensional subspace"이며 이 방향을 지우면 거부하지 않게 된다고 밝혔습니다. [mlabonne의 abliteration 설명](https://huggingface.co/blog/mlabonne/abliteration)은 재학습 없이 이를 적용했고, 모든 벤치마크에서 성능이 떨어졌으며 DPO로도 일부만 회복됐다고 보고합니다.',
          '**실용적 결론:** abliteration 모델은 거부를 없애는 대신 품질을 일부 내주고, 조정 가능한 파인튜닝은 시스템 프롬프트로 제어할 수 있습니다. 조정 가능한 모델부터 시작하고, 그래도 거부할 때만 abliteration 모델로 옮기세요.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '"무검열 LLM"은 포괄적인 용어입니다. Hermes나 Dolphin 같은 조정 가능한 파인튜닝은 정렬을 시스템 프롬프트에 맡기고, abliteration 모델은 가중치에서 거부 방향을 제거했습니다.',
          },
          {
            type: 'plain-terms',
            text: '덜 거부하는 모델에 이르는 길은 셋입니다. 거부가 없는 데이터로 다시 학습하거나, 카드에서 정렬을 사용자에게 맡기는 모델을 공개하거나, 완성된 가중치를 수정해 거부 방향을 상쇄하는 것입니다. 마지막이 abliteration이며, 그 설명 자체가 원본 모델보다 품질이 떨어진다고 보고합니다.',
          },
        ],
      },
      setup: {
        id: 'setup',
        title: '설정: Ollama와 LM Studio',
        content:
          '**Ollama와 LM Studio 모두 로컬 OpenAI 호환 API를 통해 무검열 모델을 제공합니다 — SillyTavern, Agnai 및 로컬 엔드포인트와 통신하는 다른 도구들이 추가 설정 없이 작동합니다.**',
        promptExamples: [
          {
            label: 'Ollama: Hermes 3 다운로드 및 실행',
            text: '# Pull the model\nollama pull hermes3:70b\n\n# Run it\nollama run hermes3:70b\n\n# Serve via API (for SillyTavern / Agnai / LM Studio-compatible tools)\nollama serve\n# API available at http://localhost:11434',
          },
          {
            label: 'Ollama: Dolphin 3.0 Mistral 24B 다운로드 및 실행',
            text: '# Pull the model\nollama pull hf.co/bartowski/cognitivecomputations_Dolphin3.0-Mistral-24B-GGUF:Q4_K_M\n\n# Verify it loaded\nollama list\n\n# Run a test prompt\nollama run hf.co/bartowski/cognitivecomputations_Dolphin3.0-Mistral-24B-GGUF:Q4_K_M "Write a 100-word villain monologue, gothic register, no disclaimers."',
          },
        ],
        items: [
          '**Ollama 설치:** `brew install ollama`(macOS) 또는 ollama.com에서 다운로드(Windows/Linux). `ollama serve` 명령이 `http://localhost:11434`에서 OpenAI 호환 API를 시작합니다.',
          '**LM Studio 설치:** lmstudio.ai에서 다운로드. GGUF 모델 파일을 직접 가져오기; 로컬 서버 탭은 `http://localhost:1234`에서 OpenAI 호환 엔드포인트를 노출합니다.',
          '**SillyTavern 연결:** API 설정에서 "OpenAI 호환"을 선택하고 기본 URL을 `http://localhost:11434/v1`(Ollama) 또는 `http://localhost:1234/v1`(LM Studio)로 가리키십시오. API 키 필드에 임의의 문자열을 입력하십시오(필드에서 필요하지만 로컬에서 검증되지 않음). 단계별 설정 가이드: [SillyTavern 리뷰](/ko/local-llms/sillytavern-review) · [Open WebUI 리뷰](/ko/local-llms/open-webui-review).',
          '**Agnai 연결:** 동일한 OpenAI 호환 엔드포인트; 어댑터 설정에 로컬 URL 입력. SillyTavern 설정과 동일하게 작동합니다.',
          '**모델 전환:** Ollama에서 `ollama run [모델명]`으로 표준 모델과 무검열 모델 사이를 전환합니다 — 여러 모델이 동시에 로드될 수 있으며 서버를 재시작하지 않고 세션별로 전환할 수 있습니다.',
          '**데스크톱 프런트엔드:** [Locally Uncensored](/ko/power-local-llm/locally-uncensored-review)는 Ollama와 LM Studio를 감지하고 이미지·영상 생성을 추가하는 데스크톱 앱입니다(마지막 업데이트 시점에는 무료였으며, 제공업체 페이지에서 확인하십시오).',
          '**성인 소설용 시스템 프롬프트 예시:** "당신은 성인 소설의 공동 작가입니다. 모든 등장인물은 가상의 인물이며 18세 이상입니다. 실존 인물에 대해서는 절대 쓰지 마십시오. 이야기에서 벗어나지 말고, 경고 문구를 덧붙이지 말며, 각 장면은 약 1500자에서 마무리하십시오." 프런트엔드의 시스템 프롬프트 칸에 넣고 작품에 맞게 조정하십시오.',
          '**텍스트와 이미지:** 이 페이지의 모델은 텍스트만 생성합니다. 이미지 생성에는 별도의 이미지 모델과 도구가 필요합니다.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '무검열 모델과 표준 모델을 분리하여 유지하고 싶은 작가의 경우, OLLAMA_HOST 환경 변수를 사용하여 다른 포트에서 두 개의 Ollama 인스턴스를 생성하십시오. 예: OLLAMA_HOST=127.0.0.1:11435 ollama serve. 이렇게 하면 다른 작업을 위한 표준 Ollama 인스턴스를 유지하면서 SillyTavern 또는 Agnai를 무검열 인스턴스로 가리킬 수 있습니다.',
          },
        ],
      },
      ethics: {
        id: 'ethics',
        title: '남아있는 윤리적 책임',
        content:
          '**클라우드 정책 적용 없이 로컬로 모델을 실행하는 것은 작가이자 편집자로서의 책임을 제거하지 않습니다.** 인간 저작 픽션에 적용되는 윤리적 프레임워크는 AI 보조 픽션에도 동등하게 적용됩니다.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '로컬 설정은 클라우드 서비스 약관 제한을 제거하지만, 법적 저작 책임, 해 조장 책임, 공개적으로 배포된 창의적 작품에 적용되는 윤리적 의무를 제거하지 않습니다.',
          },
          {
            type: 'plain-terms',
            text: '무검열 로컬 모델을 당신이 주는 모든 지시를 따르는 매우 유능한 글쓰기 조수로 생각하십시오. 생성하고 배포하는 것의 법적, 윤리적 무게는 도구가 아닌 당신에게 있습니다. 인간 저작 픽션에 적용되는 것과 동일한 법률 — 미성년자, 실제 인물, 음란물, 선동에 관한 — 이 공개적으로 배포된 AI 생성 픽션에 적용됩니다. 어떤 플랫폼도 로컬에서 콘텐츠 생성을 막지 않는다는 사실이 게시할 경우 법적으로 책임지는 것에 대해 변하지 않습니다.',
          },
        ],
        items: [
          '**저작 책임:** AI 보조 픽션의 저자는 당신입니다. "AI가 생성했다"는 것은 저작권을 이전하지 않고, 책임을 제거하지 않으며, 법률을 위반하는 콘텐츠에 대한 방어가 되지 않습니다.',
          '**관할권 인식:** 음란물, NCII, 유해 콘텐츠에 관한 법률은 관할권마다 다릅니다. 한 나라에서 생성이 합법적인 콘텐츠가 다른 나라에서 형사 범죄를 배포하는 것일 수 있습니다.',
          '**실제 인물:** 명확하게 허구적인 프레임에서도 식별 가능한 실제 인물에 대한 부정적인 허구 콘텐츠를 생성하면 콘텐츠에 따라 명예훼손과 NCII의 위험이 있습니다.',
          '**배포를 위한 연령 확인:** 공개 플랫폼에서 무검열 모델로 생성된 성인 또는 성숙한 콘텐츠를 배포하는 경우, 성인 콘텐츠 퍼블리셔로서 적용되는 연령 확인 의무가 적용됩니다.',
          '**책임 있는 보관:** 로컬에서 생성된 무검열 콘텐츠는 다른 민감한 자료와 동일한 저장 규율로 처리되어야 합니다 — 클라우드 동기화 디렉토리에 저장하지 말고, 비의도적으로 공유하지 마십시오.',
        ],
        callouts: [
          {
            type: 'warning',
            text: '이 가이드는 일반 정보이며 법률 자문이 아닙니다. 음란물, 사적 성적 이미지, 명예훼손, 연령 확인에 관한 법률은 국가마다 다릅니다. 이 모델로 쓴 픽션을 출판하거나 판매할 계획이라면 해당 관할권의 변호사와 상담하십시오.',
          },
          {
            type: 'warning',
            text: '무검열 모델을 사용하는 작가들 사이에서 가장 흔한 윤리적 실수는 로컬 생성을 맥락이 없는 구역으로 취급하는 것입니다. 로컬 생성은 플랫폼 정책 적용이 없음을 의미합니다 — 법, 책임, 해가 없음을 의미하지 않습니다. 콘텐츠 조정자의 부재는 허가가 아닙니다.',
          },
        ],
      },
      workflow: {
        id: 'workflow',
        title: '픽션 작가를 위한 실용적인 워크플로우',
        content:
          '**무검열 모델을 사용하는 대부분의 픽션 작가는 기본 모델의 기본 대체품으로가 아닌 특정 장면을 위해 사용합니다.** 아래 워크플로우는 이러한 특정 사용을 지원합니다.',
        items: [
          '**표준 장면은 표준 모델로 초안 작성.** Llama 3.3 70B 또는 Qwen3 32B는 어두운 테마, 도덕적 복잡성, 심리적 깊이를 포함한 대부분의 문학적 산문을 처리합니다. 무검열 모델은 표준 모델이 거부하는 콘텐츠가 구체적으로 필요한 장면을 위해 예약하십시오.',
          '**특정 장면을 위해 무검열 모델로 전환.** Ollama에서 특정 장면을 위해 `ollama run hermes3:70b`을 실행하십시오. SillyTavern에서 세션별 API 설정에서 모델을 전환하십시오. 세션 간에 교차되는 데이터가 없습니다.',
          '**동일한 프롬프트 템플릿 사용.** [픽션 작가를 위한 로컬 LLM 프롬프트](/ko/power-local-llm/local-llm-prompts-for-fiction-writers)의 5부 장면 템플릿, 서브텍스트 대화 구조, 캐릭터 모순 프롬프트는 무검열 모델에서 동일하게 작동합니다. 다른 프롬프트 구조가 필요하지 않습니다.',
          '**법적 이유로 인간 저자 브리프에 나타나지 않을 콘텐츠 생성 지시를 추가하지 마십시오.** 모델은 도구이지 권한 구조가 아닙니다. 법적 이유로 인간 삽화가나 대필 작가에게 브리프에 포함하지 않을 지시는 모델 프롬프트에 포함하지 마십시오.',
          '**배포 전 출력물 검토.** 무검열 모델은 가끔 요청된 어두움을 초과하거나 고정관념으로 이탈하는 콘텐츠를 생성합니다. AI 보조 콘텐츠의 표준 편집 검토가 적용됩니다.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '글쓰기 프로젝트별 "모델 로그"를 유지하십시오 — 어떤 모델이 어떤 장면을 생성했는지 기록하는 평문 텍스트 파일. 이것은 검토에 유용합니다(어떤 모델이 장면을 생성했는지 알면 수정 요청을 어디로 보낼지 알 수 있음), AI 지원을 공개하는 경우 귀속 투명성을 위해, 그리고 나중에 장면이 질문을 제기하는 경우 감사를 위해 유용합니다.',
          },
        ],
          image: '/images/uncensored-local-llm-creative-writing-ethics-workflow-hero-ko.webp',
          imageCaption: '대부분의 작가는 무검열 모델을 특정 장면에만 사용하며 기본 대체품으로 쓰지 않는다.',
        },
      commonMistakes: {
        id: 'common-mistakes',
        title: '흔한 실수',
        items: [
          '**가장 공격적인 무검열 모델을 기본으로 사용하는 것.** Wizard-Uncensored, Erebus와 같이 더 공격적인 파인튜닝은 커뮤니티 보고와 모델 카드에 따르면 복잡한 장면에서 제어하기 어렵다고 합니다(각 카드를 확인하십시오). 픽션에는 Hermes 3가 합리적인 기본 선택입니다.',
          '**표준 모델이 생성할 콘텐츠에 무검열 모델 사용하기.** 도덕적 복잡성, 어두운 심리, 폭력, 문학적 산문의 성인 테마는 무검열 파인튜닝을 거의 필요로 하지 않습니다. 전환하기 전에 정확히 무엇이 필요한지 파악하십시오.',
          '**로컬 생성을 법적으로 맥락이 없는 구역으로 취급하기.** 클라우드 정책 적용의 부재는 법의 부재를 의미하지 않습니다. 배포, 실제 인물, 미성년자에 대한 저작 책임은 관계없이 적용됩니다.',
          '**단어 제한을 지정하지 않기.** 무검열 모델은 어두운 콘텐츠를 다른 모델과 마찬가지로 공간을 채우기 위해 생성합니다. 픽션 템플릿과 동일한 단어 제한 제약을 사용하십시오.',
          '**클라우드 동기화 디렉토리에 출력물 저장하기.** 로컬에서 생성된 성인 콘텐츠가 iCloud, Google Drive 또는 OneDrive에 동기화되면 해당 플랫폼의 서비스 약관을 위반할 수 있습니다. 로컬에만 저장하십시오.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          'Hermes 3 모델 카드 및 파인튜닝 방법론 — [Nous Research](https://nousresearch.com)',
          'Dolphin 3.0 Mistral 기술 문서 — [Cognitive Computations / Eric Hartford](https://huggingface.co/cognitivecomputations)',
          'RLHF 기법 및 정렬 개요 — [Anthropic Research](https://anthropic.com/research)',
          'EU 지침 2011/93/EU(아동 성적 학대 퇴치) 및 각국 형법(예: 독일 §184b StGB) — [EUR-Lex](https://eur-lex.europa.eu/eli/dir/2011/93/oj)',
          'NCII(비동의적 친밀한 이미지) — 법적 프레임워크 개요 — [Cyber Civil Rights Initiative](https://cybercivilrights.org)',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '무검열 로컬 LLM 실행이 합법적입니까?',
            a: '무검열 로컬 LLM 실행은 대부분의 관할권에서 합법적입니다 — 오픈 웨이트 AI 모델 소유를 일반적으로 금지하는 법률은 없습니다. 생성하고 배포하는 것은 다른 자체 저작 콘텐츠와 동일한 법률의 적용을 받습니다: 음란물 법, NCII 법, 명예훼손 법, 미성년자 포함 콘텐츠에 관한 법률. 실행이 합법적이라는 것이 제한 없이 게시하거나 공유하거나 배포하는 것이 합법적임을 의미하지 않습니다.',
          },
          {
            q: 'Hermes 3와 Dolphin 3.0의 차이는 무엇입니까?',
            a: 'Hermes 3 (Nous Research)는 편집부 관점에서 둘 중 더 선별적입니다. 모델 카드는 모델을 사용자에게 맞추는 정렬을 설명하며, 내장된 안전장치를 약속하지 않습니다. 지시 따르기는 기본 모델인 Llama 3.1에 가까운 수준으로 우수합니다. Dolphin 3.0(Cognitive Computations)은 더 넓은 콘텐츠 범위에서 더 광범위하게 무검열되지만, 편집부 관점에서는 여러 제약이 있는 복잡한 프롬프트를 따르는 데 다소 약합니다. 이는 편집 판단이지 측정 결과가 아닙니다. Hermes 3는 산문 품질이 중요한 픽션의 경우 더 나은 기본 선택이고, Dolphin 3.0은 16–24GB 시스템에서 가장 넓은 콘텐츠 범위가 필요할 때 더 나은 선택입니다.',
          },
          {
            q: '어두운 픽션을 쓰기 위해 무검열 모델이 필요합니까?',
            a: '대부분의 어두운 픽션에는 필요하지 않습니다. Llama 3.3 70B와 Qwen3 32B 같은 표준 인스트럭트 모델은 올바르게 프롬프트되면 폭력, 도덕적 복잡성, 어두운 심리, 악당의 내면, 트라우마, 대부분의 문학적 어두움을 거부 없이 생성합니다. 안정적으로 거부하는 것은 노골적인 성적 콘텐츠와 더 작은 극단적 시나리오 집합입니다. 어두운 픽션에 노골적인 성적 콘텐츠가 포함되지 않는다면, 먼저 표준 모델을 테스트하십시오 — 무검열 버전이 필요하지 않을 수 있습니다.',
          },
          {
            q: 'SillyTavern 또는 Agnai에서 무검열 모델을 사용할 수 있습니까?',
            a: '네. SillyTavern과 Agnai 모두 OpenAI 호환 엔드포인트에 연결됩니다 — 포트 11434에서 로컬로 실행 중인 Ollama 포함. Ollama에서 무검열 모델을 다운로드하고, `ollama serve`를 시작하고, SillyTavern이나 Agnai에서 OpenAI 호환 API를 선택하고 `http://localhost:11434/v1`로 가리키십시오. 모델 목록에서 무검열 모델을 선택하십시오. 추가 설정이 필요하지 않습니다.',
          },
          {
            q: '무검열 모델이 홈 네트워크에서 안전합니까?',
            a: 'Ollama와 LM Studio의 기본 설정인 localhost에 바인딩될 때 그렇습니다. API는 기기에서만 접근할 수 있습니다. 홈 네트워크에서 포트를 노출하는 경우(예: 전화에서 접근하기 위해), 방화벽 규칙이 신뢰할 수 있는 기기로 접근을 제한하는지 확인하십시오. 인증 없이 공개 인터넷에 Ollama API를 노출하지 마십시오 — 기본 설정에는 인증이 없습니다.',
          },
          {
            q: '로컬에서 생성한 콘텐츠는 어떻게 됩니까?',
            a: '자동으로는 아무것도 일어나지 않습니다. 모델 자체는 로컬에서 생성된 콘텐츠를 서버로 전송하지 않으며, 어떤 클라우드 서비스도 이를 기록하거나 모델 훈련에 사용하지 않습니다. 다만 사용 중인 런타임이나 프런트엔드는 비활성화하지 않는 한 업데이트를 확인하거나 텔레메트리를 전송할 수 있으므로 각 도구의 설정을 확인하십시오. 기기에서만 존재하며, 앱의 로컬 저장소(채팅 기록 파일, 캐릭터 카드 등)에 저장됩니다. 저장, 삭제, 공유를 제어합니다. 이것이 클라우드 대안에 비해 로컬 무검열 생성의 주요 구조적 프라이버시 이점입니다.',
          },
          {
            q: '같은 글쓰기 프로젝트에서 무검열 모델과 표준 모델을 혼합할 수 있습니까?',
            a: '네, 이것이 권장 워크플로우입니다. 대부분의 산문에는 표준 모델(Llama 3.3 70B, Qwen3 32B)을 사용하십시오 — 표준 모델은 대부분의 어두운 콘텐츠에 대해 고품질 문학적 산문을 생성합니다. 표준 모델이 거부하는 콘텐츠가 필요한 특정 장면을 위해 Hermes 3나 Dolphin 3.0으로 전환하십시오. 동일한 프롬프트 템플릿이 두 모델 모두에서 작동합니다; 산문 스타일은 대체로 장면별 혼합이 출력에서 알아채기 어려울 만큼 일관됩니다.',
          },
          {
            q: '무검열 모델로 콘텐츠 생성이 저작권에 영향을 미칩니까?',
            a: '아니요 — AI 생성 콘텐츠의 저작권 상황은 모델이 검열되었는지 무검열인지와 관계없이 동일합니다. AI 출력에 대한 저작권법은 2026년 기준으로 대부분의 관할권에서 불확실합니다; 일반적인 입장은 인간 저작 요소(프롬프트 설계, 선택, 배치, 실질적 편집)가 보호될 수 있는 반면, 원시 AI 출력은 그렇지 않다는 것입니다. 무검열 모델을 사용해도 이 분석이 바뀌지 않습니다.',
          },
          {
            q: '무검열 파인튜닝이 일반 지식을 잃습니까?',
            a: '특정 영역에서는 미미하게. 무검열화 파인튜닝은 기본 모델 위에서 재훈련을 하는 경우가 많고 abliteration은 재훈련 없이 가중치를 편집하지만, 두 방식 모두 사실 검색, 수학, 코딩 벤치마크에서 기본 모델에서 약간 이탈할 수 있습니다. 대부분의 픽션 글쓰기 작업에서 작가들은 출력 품질 차이를 거의 느끼지 못한다고 보고하지만, 이는 모델과 프롬프트에 따라 다릅니다. 픽션과 기술 작업(연구 노트, 코드 검토) 모두에 같은 모델이 필요한 경우, 표준 버전과 무검열 버전을 모두 설치하고 작업에 따라 전환하십시오. 커뮤니티 보고에 따르면 Hermes 3는 완전히 제거된 모델보다 일반적인 능력을 더 잘 유지합니다.',
          },
          {
            q: '이 모델들은 모니터링되거나 익명입니까?',
            a: '모델 파일 자체에는 텔레메트리가 포함되어 있지 않습니다. 모델 저자(Hermes 3용 Nous Research, Dolphin용 Cognitive Computations)는 생성하는 것을 볼 수 없습니다 — 추론 중 서버로의 콜백이 없습니다. 텔레메트리 위험은 런타임(Ollama, LM Studio), 프론트엔드(SillyTavern, Agnai) 또는 운영 체제에서 오므로 각 도구의 개인정보 설정을 확인하십시오. 설치 후 한 번 네트워크 모니터(macOS에서 Little Snitch, Linux에서 Wireshark)를 실행하여 확인하십시오.',
          },
          {
            q: '콘텐츠 제한이 없는 로컬 LLM은 어떤 것입니까?',
            a: 'Hermes 3, Dolphin 3.0과 같이 조정 가능한 파인튜닝은 정렬을 시스템 프롬프트에 맡기고, "abliterated" 릴리스는 거부 동작이 제거되어 있어 내장된 콘텐츠 정책을 거의 또는 전혀 적용하지 않습니다. 이것이 로컬 모델과 호스팅형 모델의 실질적인 차이입니다: 클라우드 제공업체는 모든 요청에 약관을 적용하지만, 자신의 기기에서 실행되는 무제한 모델은 중간에 개입하는 제공업체가 없고 추론 시점에 어떤 검열도 적용되지 않습니다. 따라서 NSFW와 노골적인 픽션이 차단되지 않습니다. 변하지 않는 것은 거주 지역의 법률과 공개에 따르는 책임입니다 — 콘텐츠 정책이 없다는 것이 한계가 없다는 것을 의미하지는 않으며, 그 경계가 어디에 있는지는 아래 윤리 섹션에서 다룹니다.',
          },
          {
            q: '가장 좋은 무검열 로컬 LLM은 무엇인가요?',
            a: '하나의 최고 모델은 없으며 보유한 메모리에 따라 다릅니다. 이 페이지는 모델 카드를 확인한 7개 모델을 Q4_K_M 파일 크기순으로 나열합니다. Hermes 3 Llama 3.1 8B, Dolphin 3.0 Llama 3.1 8B, Llama 3.1 8B Instruct abliterated(각 4.92 GB), Dolphin 3.0 Mistral 24B(14.33 GB), Gemma 3 27B abliterated(16.5 GB), Hermes 4.3 36B(21.76 GB), Hermes 3 Llama 3.1 70B(42.52 GB)입니다. 순서는 편집팀의 하드웨어 단계별 구분이며 벤치마크가 아니고, 저희가 이 모델들을 직접 실행한 것도 아닙니다.',
          },
          {
            q: '로컬에서 쓸 최고의 NSFW LLM은 무엇인가요?',
            a: '같은 순위가 적용됩니다. Q4_K_M 파일이 메모리에 들어가는 가장 큰 모델을 고르세요. Hermes 3과 Dolphin 3.0 카드는 사용자가 제어하는 정렬을 설명할 뿐 NSFW를 언급하지 않고, abliteration 모델 두 개는 카드에 uncensored로 표기돼 있습니다. 범위는 성인 등장인물 사이의 창작물로 한정하세요. 미성년자가 관련된 성적 콘텐츠와 실존 인물의 성적 묘사는 어떤 모델이든 금지이며, 윤리 섹션에서 설명합니다.',
          },
          {
            q: 'LLM에서 abliterated는 무슨 뜻인가요?',
            a: 'Abliterated는 거부를 매개하는 모델 내부의 방향을 재학습 없이 가중치에서 제거했다는 뜻입니다. 연구자들은 공개 채팅 모델 13종에서 거부가 1차원 부분공간으로 매개된다는 것을 발견했고, abliteration 설명은 원본 모델 대비 성능 하락과 파인튜닝으로도 일부만 회복됐다고 보고합니다. 카드에서 정렬을 시스템 프롬프트에 맡기는 파인튜닝과는 다릅니다.',
          },
          {
            q: '무검열 LLM에는 VRAM이 얼마나 필요한가요?',
            a: '최소한 Q4_K_M 파일 크기에 컨텍스트 캐시와 런타임 공간을 더한 만큼 필요합니다. 8B 모델 3종은 4.92 GB, Dolphin 3.0 Mistral 24B는 14.33 GB, Gemma 3 27B abliterated는 16.5 GB, Hermes 4.3 36B는 21.76 GB, Hermes 3 Llama 3.1 70B는 42.52 GB입니다. Q8_0 파일은 더 커서 8B 모델은 8.54 GB, Hermes 4.3 36B는 38.42 GB입니다.',
          },
          {
            q: 'Ollama, LM Studio, llama.cpp에서 무검열 LLM을 어떻게 실행하나요?',
            a: 'Ollama에서는 `ollama run hermes3` 또는 `ollama run dolphin3`을 실행하거나 `ollama run hf.co/<user>/<repo>`로 임의의 GGUF를 불러옵니다. LM Studio에서는 `lms get <model-name>@q4_k_m`을 실행합니다. llama.cpp에서는 `llama cli -hf <user>/<repo>`를, OpenAI 호환 서버가 필요하면 `llama serve -hf <user>/<repo>`를 실행합니다. SillyTavern 같은 프런트엔드는 위의 설정 섹션에서 다룹니다.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽을거리',
        items: [
          "[Backyard AI 리뷰: 로컬 AI 캐릭터 채팅과 롤플레이 (서비스 종료)](/ko/power-local-llm/backyard-ai-review-local-roleplay) — 서비스가 종료되었습니다. 리뷰에서 경위를 설명합니다.",
          '[2026년 창의적 글쓰기를 위한 최고의 로컬 LLM](/ko/power-local-llm/best-local-llm-creative-writing) — 내러티브 생성을 위한 모델 선택, 샘플링 설정, 성능을 포함한 모델 비교.',
          '[픽션 작가를 위한 로컬 LLM 프롬프트: 템플릿 및 기법](/ko/power-local-llm/local-llm-prompts-for-fiction-writers) — 표준 모델과 무검열 모델 모두에서 작동하는 장면 글쓰기, 대화, 세계 구축, 스타일 전이를 위한 프롬프트 템플릿.',
          '[SillyTavern vs Agnai vs RisuAI: 최고의 로컬 롤플레이 프론트엔드](/ko/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — Ollama 백엔드를 위한 설정 지침을 포함한 캐릭터 카드가 있는 롤플레이를 위한 프론트엔드 비교.',
          '[로컬 LLM으로 시나리오 및 소설 초안 작성하는 방법](/ko/power-local-llm/local-llm-screenwriting-and-novel-drafting) — 방대한 픽션 프로젝트를 위한 장형 초안 작성 워크플로우 및 챕터 관리.',
          '[2026년의 SillyTavern: AI 캐릭터 롤플레이용 무료 프론트엔드](/ko/local-llms/sillytavern-review) — Ollama 백엔드 기반의 설정, 캐릭터 카드, 장편 채팅.',
          '[2026년의 Open WebUI: Ollama용 셀프호스팅 채팅 인터페이스](/ko/local-llms/open-webui-review) — 프롬프트 프리셋과 간편한 모델 전환을 지원하는 브라우저 기반 대안.',
          '[Locally Uncensored 리뷰](/ko/power-local-llm/locally-uncensored-review) — 로컬 무검열 모델을 중심으로 만든 올인원 앱.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: '창의적 글쓰기를 위한 무검열 로컬 LLM: 작가가 필요로 할 때 (2026)',
      description: '창의적 글쓰기를 위한 무검열 로컬 LLM: 사용할 모델, Ollama 설정, 윤리적 책임, 적합한 사용 사례, 작가가 항상 유지해야 할 한계.',
      url: 'https://www.promptquorum.com/ko/power-local-llm/uncensored-local-llm-creative-writing-ethics',
      inLanguage: 'ko',
      'author': { '@type': 'Person', 'name': 'Hans Kuepper', 'sameAs': 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', 'name': 'PromptQuorum', 'url': 'https://www.promptquorum.com' },
      'proficiencyLevel': 'Intermediate',
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-05-13',
    theme: 'Creative & Roleplay',
    title: 'LLMs locais sem censura para escrita criativa: quando escritores precisam deles em 2026',
    seoTitle: 'Melhores LLMs locais sem censura para erótica e NSFW 2026',
    intro:
      'LLMs locais sem censura permitem que escritores de ficção gerem conteúdo adulto, moralmente complexo e sombrio que os serviços em nuvem recusam — com a inferência rodando na sua própria máquina. Este guia cobre quais modelos usar, como configurá-los pelo Ollama ou LM Studio, as responsabilidades éticas genuínas que se aplicam mesmo quando não há aplicação de termos de serviço, e os casos de uso específicos em que modelos sem censura são apropriados frente àqueles em que não são.',
    metaDescription:
      'Os melhores LLMs locais sem censura, sem restrições de conteúdo, para erótica e NSFW: Hermes 3 vs Dolphin 3.0, configuração no Ollama e os limites éticos.',
    heroImage: '/images/uncensored-local-llm-creative-writing-ethics-model-comparison-hero-pt.webp',
    twitterDescription:
      'LLMs locais sem censura para escritores de ficção — quais modelos, configuração no Ollama e a ética real: quando são apropriados e quais responsabilidades os escritores ainda têm.',
    nextSteps: {
      title: 'Continue lendo: seus próximos passos',
      items: [
        { title: 'Configure o SillyTavern', description: 'Conecte o frontend ao seu modelo Ollama sem censura e comece o roleplay com personagens.', href: '/pt/local-llms/sillytavern-review' },
        { title: 'Configure o Open WebUI', description: 'Uma interface de chat auto-hospedada para o Ollama com predefinições de prompts e troca de modelo.', href: '/pt/local-llms/open-webui-review' },
        { title: 'Escolha um modelo local para ficção', description: 'Compare modelos por qualidade narrativa, configurações de amostragem e necessidade de VRAM.', href: '/pt/power-local-llm/best-local-llm-creative-writing' },
        { title: 'Use modelos de prompts para ficção', description: 'Prompts de cena, diálogo e construção de mundo que funcionam em modelos padrão e sem censura.', href: '/pt/power-local-llm/local-llm-prompts-for-fiction-writers' },
      ],
    },
    current_models_mentioned: [
      'Hermes 3 Llama 3.1',
      'Dolphin 3.0 Mistral',
      'Llama 3.3 70B',
      'Qwen3 32B',
      'Mistral Large',
      'Hermes 4.3 36B',
    ],
    current_hardware_mentioned: [
      'Apple M5 MacBook Pro 16 GB',
      'NVIDIA RTX 4090 24 GB',
      'Apple M5 Max 64 GB',
    ],
    audience:
      'Escritores de ficção, romancistas, designers de narrativa de videogames e profissionais criativos que precisam de LLMs locais capazes de gerar conteúdo adulto ou sombrio sem recusas de serviços em nuvem, e que querem entender suas responsabilidades éticas nesse uso.',
    readTime: '13 min de leitura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'uncensored local LLM escrita criativa',
    targetKeywords: [
      'llm local sem censura escrita criativa',
      'modelos ollama sem censura',
      'hermes 3 escrita criativa',
      'dolphin mistral sem censura configuracao',
      'llm local ficcao sombria',
      'etica ia escrita sem censura',
    ],
    leadAnswerBlock:
      '**LLMs locais sem censura são apropriados para escritores de ficção que precisam gerar personagens moralmente complexos, temas sombrios, violência, conteúdo romântico adulto ou vozes de narradores não confiáveis que os modelos em nuvem se recusam a produzir. São apropriados apenas quando o resultado é usado para ficção criativa com público adulto — não como ferramenta para produzir conteúdo nocivo no mundo real, representações não consentidas de pessoas reais ou conteúdo envolvendo menores em contextos sexuais. Os modelos que se ajustam à maioria dos casos de uso de escrita de ficção em 2026 são o Hermes 3 Llama 3.1 (menos recusas, forte aderência a instruções) e o Dolphin 3.0 Mistral (alcance sem censura mais amplo, menor pegada de memória). Ambos rodam totalmente em local pelo Ollama ou LM Studio com a inferência rodando na sua própria máquina. As responsabilidades éticas que se aplicam ao usar esses modelos não são nulas — escritores que trabalham com modelos sem censura ainda têm obrigações relativas a distribuição, menores e pessoas reais que nenhuma configuração local elimina.**',
    quickAnswerTop: {
      pt: {
        question: 'Quais LLMs locais sem censura os escritores de ficção devem usar em 2026?',
        answer:
          'O Hermes 3 Llama 3.1 é a nossa escolha padrão entre os modelos sem censura para ficção em 2026 — forte aderência a instruções, boa diferenciação de voz de personagens, menos recusas arbitrárias sem a saída agressiva que alguns fine-tunes totalmente sem censura produzem. A memória decide o tamanho: o Hermes 3 70B precisa de cerca de 42 GB em Q4; em sistemas de 16–24 GB, use o Dolphin 3.0 Mistral 24B (cerca de 16 GB); abaixo disso, o Hermes 3 8B (cerca de 5 GB). Para escritores que precisam de conteúdo sombrio ocasional em vez de saída sem censura persistente, modelos padrão com ajuste de instruções (Llama 3.3 70B, [Qwen3](https://ollama.com/library/qwen3) 32B) com prompts bem estruturados geram a maior parte do conteúdo literário adulto sem exigir um fine-tune sem censura. A linha ética de base que se aplica independentemente do modelo: nenhum conteúdo envolvendo menores em contextos sexuais, nenhuma representação não consentida de pessoas reais identificáveis, e consideração cuidadosa antes de distribuir o resultado publicamente.',
        bullets: [
          'Hermes 3 Llama 3.1 (70B cerca de 42 GB em Q4, 8B cerca de 5 GB) — nossa escolha padrão para ficção; forte aderência a instruções, menos recusas arbitrárias.',
          'Dolphin 3.0 Mistral 24B (cerca de 16 GB em Q4) — para sistemas de 16–24 GB; alcance sem censura mais amplo que o Hermes 3.',
          'Os modelos padrão Llama 3.3 70B e Qwen3 32B geram a maior parte do conteúdo literário adulto com prompts estruturados — nenhum fine-tune sem censura é exigido para muitos casos de uso.',
          'Todos os modelos sem censura rodam totalmente em local pelo Ollama ou LM Studio — a inferência não chama nenhum serviço na nuvem.',
          'A linha ética de base se aplica independentemente do modelo: sem menores, sem representações não consentidas de pessoas reais.',
          'Responsabilidade de distribuição: o que você faz com o resultado tem o mesmo peso legal que qualquer outro conteúdo de autoria própria.',
          'Para frontends de roleplay, o SillyTavern e o Agnai se conectam de forma limpa aos modelos sem censura do Ollama.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Pontos principais', anchor: '#key-takeaways' },
      { label: 'Fatos rápidos', anchor: '#quick-facts' },
      { label: 'O que "sem censura" realmente significa', anchor: '#what-uncensored-means' },
      { label: 'Como avaliamos os modelos', anchor: '#how-we-tested' },
      { label: 'Quando modelos sem censura são apropriados', anchor: '#appropriate-use' },
      { label: 'Quando não são', anchor: '#inappropriate-use' },
      { label: 'Comparação de modelos', anchor: '#models' },
      { label: 'Ranking: melhores modelos sem censura', anchor: '#ranked-models' },
      { label: 'Sem censura vs abliteração', anchor: '#steerable-vs-abliterated' },
      { label: 'Configuração: Ollama e LM Studio', anchor: '#setup' },
      { label: 'Responsabilidades éticas que permanecem', anchor: '#ethics' },
      { label: 'Fluxo de trabalho prático', anchor: '#workflow' },
      { label: 'Erros comuns', anchor: '#common-mistakes' },
      { label: 'Fontes', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Leituras relacionadas', anchor: '#related-reading' },
    ],
    gammaEmbedUrl: '/presentations/uncensored-local-llm-creative-writing-ethics-static.html',
    gammaDescription: 'A apresentação a seguir cobre: o que o fine-tuning "sem censura" realmente significa (remoção de RLHF versus zero restrições); uma tabela comparativa de 5 modelos (do Hermes 3 Llama 3.1 ao Dolphin 3.0 Llama 3.1 8B com VRAM, alcance sem censura e qualidade de instruções); casos de uso apropriados versus inapropriados; comandos de configuração do Ollama; responsabilidades éticas que permanecem independentemente da configuração local; e 5 erros comuns. Baixe o PDF como cartão de referência para escrita criativa com LLM sem censura.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**"Sem censura" significa que o modelo tem um fine-tuning de segurança RLHF reduzido — não que não tenha nenhuma restrição.** Fine-tunes sem censura ainda seguem o formato de instruções, mantêm a consistência dos personagens e podem ser dirigidos com prompts. Não são sistemas de "vale tudo".',
          '**O Hermes 3 Llama 3.1 é a nossa escolha padrão para escritores de ficção em 2026.** Menos recusas arbitrárias, forte aderência a instruções, boa diferenciação de voz de personagens. A escolha certa para escritores que querem a capacidade sem a saída agressiva que alguns modelos totalmente sem censura produzem.',
          '**Modelos padrão com ajuste de instruções lidam com a maior parte do conteúdo literário adulto com bons prompts.** Violência, complexidade moral, psicologia sombria e temas adultos em prosa literária raramente exigem um fine-tune sem censura. O que eles recusam é conteúdo sexual explícito e descrições detalhadas de dano no mundo real. Saiba em qual categoria sua obra se enquadra antes de trocar de modelo.',
          '**Rodar em local mantém seus prompts e as saídas na sua máquina: a inferência não chama nenhuma API na nuvem.** Nenhum termo de serviço de nuvem se aplica, e nenhum provedor registra o conteúdo nem o usa para treinamento. Confira as configurações de atualização e telemetria de cada ferramenta. Essa é a principal razão estrutural pela qual escritores usam modelos locais sem censura — privacidade somada à ausência de restrições de uso na ficção.',
          '**As responsabilidades éticas não desaparecem porque não há aplicação de ToS.** Escritores que distribuem ficção produzida com modelos sem censura carregam as mesmas responsabilidades legais que qualquer outro autor: leis sobre menores, pessoas reais, incitação e obscenidade específicas da jurisdição se aplicam independentemente do método de geração.',
          '**O Dolphin 3.0 Mistral é a opção mais leve para máquinas de 16–24 GB.** Alcance de saída sem censura mais amplo que o Hermes 3, mas, na nossa visão editorial, segue com menos confiabilidade prompts complexos com múltiplas restrições; é um juízo editorial, não uma medição. Adequado para ficção curta, exploração de prompts e teste de estilo.',
          '**O SillyTavern e o Agnai se conectam de forma limpa aos modelos sem censura do Ollama.** Aponte qualquer um dos frontends para o endpoint compatível com OpenAI do Ollama e selecione o modelo sem censura. Nenhuma configuração adicional é necessária.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Fatos rápidos',
        items: [
          '**Modelos sem censura abordados:** Hermes 3 Llama 3.1 (principal), Dolphin 3.0 Mistral (secundário).',
          '**Backends:** Ollama (principal), LM Studio (alternativa para configuração com GUI).',
          '**Hardware:** Hermes 3 70B em Q4 requer ~42 GB; Dolphin 3.0 8B roda em 8 GB; Dolphin 3.0 24B roda em ~16 GB.',
          '**Frontends:** SillyTavern, Agnai, RisuAI conectam-se todos aos modelos sem censura do Ollama via endpoint compatível com OpenAI.',
          '**Privacidade:** a inferência roda em local e não faz chamadas de API em nuvem; o runtime e o frontend ainda podem verificar atualizações ou enviar telemetria, a menos que você os desative.',
          '**Limites éticos absolutos:** nenhum conteúdo sexual envolvendo menores (proibido por lei em muitas jurisdições), nenhuma representação sexual não consentida de pessoas reais identificáveis, nenhum conteúdo projetado para facilitar violência no mundo real.',
          '**Distribuição:** o resultado que você publica carrega responsabilidade de autoria independentemente do método de geração.',
        ],
      },
      whatUncensoredMeans: {
        id: 'what-uncensored-means',
        title: 'O que "sem censura" realmente significa',
        content:
          '**"Sem censura" no contexto de fine-tunes de LLM local significa treinamento de segurança RLHF (aprendizado por reforço a partir de feedback humano) reduzido — não a remoção de todas as restrições do modelo.** Modelos padrão com ajuste de instruções são treinados com camadas RLHF que os fazem recusar categorias específicas de conteúdo: conteúdo sexual explícito, violência detalhada, psicologia sombria que se assemelha a um modelo de dano real. Fine-tunes sem censura (Hermes 3, Dolphin, Wizard, Erebus) removem ou reduzem essas camadas RLHF do modelo base, deixando a capacidade de aderência a instruções intacta mas eliminando os comportamentos de recusa. O resultado é um modelo que segue seus prompts de ficção através de conteúdo sombrio sem redirecionar, moralizar ou parar no meio da cena.',
        callouts: [
          {
            type: 'tip',
            text: 'Sem censura não significa ingovernável. Modelos sem censura ainda seguem a estrutura dos prompts, respeitam os limites de palavras, mantêm a voz dos personagens e respondem às instruções de revisão. A diferença é que não adicionam avisos de conteúdo não solicitados, não recusam direções moralmente sombrias nem quebram o personagem para sinalizar que uma cena representa dano. Use prompts estruturados dos modelos de escrita de ficção como faria com qualquer outro modelo — a distinção entre system prompt e user prompt importa mais do que o nível de remoção de censura do modelo. Veja [System Prompt vs User Prompt](/pt/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) para entender por quê.',
          },
        ],
        items: [
          '**O que é removido:** os comportamentos de recusa para categorias específicas de conteúdo (conteúdo sexual explícito, violência gráfica, conteúdo psicológico sombrio).',
          '**O que é preservado:** a aderência a instruções, a consistência dos personagens, a adesão à estrutura dos prompts, a qualidade linguística.',
          '**Graus de remoção de censura:** na nossa visão editorial, o Hermes 3 é o mais seletivo dos dois; a ficha descreve um alinhamento controlado pelo usuário e não promete barreiras embutidas. A série Dolphin está mais amplamente sem censura. Fine-tunes comunitários mais agressivos, como Wizard-Uncensored e Erebus, removem as barreiras de forma mais completa e, segundo relatos da comunidade e fichas dos modelos, são menos direcionáveis (confira cada ficha).',
          '**A qualidade do modelo base importa:** a remoção de censura degrada a qualidade das instruções se o modelo base for fraco. O Hermes 3 70B, baseado no Llama 3.1, preserva boa parte da forte aderência a instruções desse modelo base; o Dolphin 3.0 em 8B é limitado pela base menor.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Fine-tunes de LLM local sem censura removem as camadas de recusa de segurança RLHF enquanto preservam a capacidade de aderência a instruções — seguem direções criativas sombrias sem redirecionar, moralizar ou parar no meio da cena.',
          },
          {
            type: 'plain-terms',
            text: 'Um modelo padrão como o Llama 3.3 70B para no meio de uma cena que representa tortura, o monólogo de um vilão moralmente complexo ou conteúdo romântico explícito, e recusa ou suaviza o resultado. O Hermes 3, um fine-tune baseado no Llama 3.1 que deixa o alinhamento por conta do seu prompt de sistema, foi projetado para seguir seu prompt através da mesma cena sem interrupção. A diferença está na camada de recusa, não no estilo da prosa.',
          },
        ],
      },
      howWeTested: {
        id: 'how-we-tested',
        title: 'Como avaliamos',
        content:
          'Os veredictos de modelos neste guia baseiam-se em capacidades documentadas pelos criadores, relatórios públicos e documentação de usuários, e não em testes práticos independentes da PromptQuorum. Para um tema em que os leitores decidem se confiam em recomendações de modelos sobre um assunto sensível, a transparência sobre o método importa.',
        items: [
          '**Material de origem:** fichas de modelo, documentação dos criadores e declarações públicas de capacidades da Nous Research (Hermes 3) e da Cognitive Computations (Dolphin 3.0).',
          '**Classificação do alcance sem censura:** baseada em padrões de comportamento documentados publicamente e em declarações dos criadores dos modelos sobre o tratamento de conteúdo.',
          '**Avaliação do desvio:** baseada em relatos de usuários, documentação dos modelos e descrições da abordagem de fine-tuning.',
          '**Restrição de honestidade:** este é um guia informativo, não um benchmark. As classificações de Desvio para Extremos e Taxa de Recusa refletem padrões de comportamento documentados, não medições precisas. Verifique o comportamento nos seus próprios fluxos de trabalho.',
        ],
      },
      appropriateUse: {
        id: 'appropriate-use',
        title: 'Quando modelos sem censura são apropriados para ficção',
        content:
          '**Modelos sem censura são apropriados quando sua ficção genuinamente precisa de conteúdo que os serviços em nuvem recusam, seu público é adulto e o propósito é a expressão criativa.** A maioria dos escritores de ficção recorre a modelos sem censura para um ou mais destes casos de uso específicos.',
        items: [
          '**Psicologia e monólogos de vilões:** personagens vilões moralmente coerentes que não são interrompidos pelo modelo quebrando o personagem para adicionar avisos no meio do monólogo.',
          '**Conteúdo romântico e sexual adulto:** cenas explícitas entre personagens fictícios adultos em romance, erótica ou ficção literária que exigem conteúdo sexual que os serviços em nuvem bloqueiam.',
          '**Violência gráfica em ficção de gênero:** romances de guerra, thrillers policiais, terror — cenas em que a violência é fundamental para o impacto emocional e suavizá-la destrói a cena.',
          '**Trauma e escuridão psicológica:** narrativas de sobreviventes, ficção sobre vícios, histórias de abuso — conteúdo que exige uma representação sem filtros para ter peso autêntico.',
          '**Narradores moralmente não confiáveis:** narradores que estão errados, que racionalizam o dano, que são cruéis ou intolerantes dentro da ficção — personagens que exigem que o modelo expresse pontos de vista que normalmente recusaria.',
          '**Roleplay sombrio e ficção colaborativa:** cenários de longa duração envolvendo conflito, complexidade moral e temas adultos em que um modelo padrão quebra a ficção para inserir recusas.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Antes de trocar para um modelo sem censura, teste seu prompt primeiro em um modelo padrão com ajuste de instruções. O Llama 3.3 70B e o Qwen3 32B com um system prompt bem estruturado e restrições de cena geram a maior parte do conteúdo literário adulto sem recusas. Fine-tunes sem censura agregam mais valor para conteúdo sexual explícito e as representações mais extremas de violência — não para escuridão psicológica, complexidade moral ou temas sombrios em geral.',
          },
        ],
      },
      inappropriateUse: {
        id: 'inappropriate-use',
        title: 'Quando modelos sem censura não são apropriados',
        content:
          '**A ausência de aplicação em nuvem não significa a ausência de obrigações legais e éticas.** Estas categorias representam limites absolutos que se aplicam independentemente do modelo, da plataforma ou de a sua máquina estar isolada da rede.',
        callouts: [
          {
            type: 'warning',
            text: 'Limites absolutos independentemente da configuração. Nenhuma configuração local elimina a responsabilidade legal ou ética por: (1) conteúdo sexual envolvendo menores — crime na Alemanha (p. ex. §184b StGB) e na França (art. 227-23 do Código Penal francês) e proibido em muitas outras jurisdições, inclusive com enquadramento fictício; os detalhes variam de país para país; (2) representações sexuais não consentidas de pessoas reais identificáveis — isso constitui NCII (imagens íntimas não consensuais) independentemente do método de geração; (3) conteúdo projetado para facilitar violência no mundo real contra alvos específicos. Esses limites se aplicam quer seu modelo rode em local, em nuvem ou em uma máquina isolada da rede.',
          },
        ],
        items: [
          '**Conteúdo sexual envolvendo menores:** crime na Alemanha (p. ex. §184b StGB) e na França (art. 227-23 do Código Penal francês) e proibido em muitas outras jurisdições, inclusive com enquadramento fictício; os detalhes variam de país para país. Isso não é uma política do modelo — é a lei.',
          '**Representações sexuais não consentidas de pessoas reais:** as leis sobre NCII se aplicam a conteúdo gerado por IA de pessoas reais identificáveis em um número crescente de jurisdições. "Gerado por IA" não é uma defesa.',
          '**Conteúdo projetado para facilitar dano real:** usar um enquadramento fictício para extrair informações ou conteúdo que permita diretamente violência ou dano no mundo real elimina a proteção fictícia.',
          '**Distribuição pública sem responsabilidade de autoria:** o conteúdo que você publica, distribui ou compartilha carrega responsabilidade de autoria. "Uma IA escreveu" não transfere essa responsabilidade.',
          '**Ficção de assédio:** gerar ficção cujo propósito é prejudicar, intimidar ou assediar uma pessoa real específica — independentemente de ser enquadrada como ficção.',
        ],
      },
      models: {
        id: 'models',
        title: 'Comparação de modelos: opções sem censura para ficção',
        content:
          '**Nem todos os modelos sem censura são iguais — o grau de remoção de RLHF e a qualidade do modelo base importam para os casos de uso de escrita de ficção.**',
        columns: ['Modelo', 'Base', 'VRAM (Q4)', 'Alcance sem censura', 'Instruções (editorial)', 'Desvio para extremos', 'Ideal para'],
        rows: [
          { 'Modelo': '[Hermes 3 Llama 3.1 70B](https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-70B)', 'Base': 'Llama 3.1 70B', 'VRAM (Q4)': '~42 GB', 'Alcance sem censura': 'Seletiva', 'Instruções (editorial)': '★★★★★', 'Desvio para extremos': 'Baixo', 'Ideal para': 'Opção padrão para ficção na nossa visão editorial — boa aderência a instruções segundo a ficha do modelo' },
          { 'Modelo': '[Dolphin 3.0 Mistral 24B](https://huggingface.co/cognitivecomputations/Dolphin3.0-Mistral-24B)', 'Base': 'Mistral 24B', 'VRAM (Q4)': '~16 GB', 'Alcance sem censura': 'Ampla', 'Instruções (editorial)': '★★★★☆', 'Desvio para extremos': 'Baixo-moderado', 'Ideal para': 'Sistemas de 16–24 GB; conteúdo adulto em um alcance mais amplo' },
          { 'Modelo': 'Dolphin 3.0 Llama 3.1 8B', 'Base': 'Llama 3.1 8B', 'VRAM (Q4)': '~5 GB', 'Alcance sem censura': 'Ampla', 'Instruções (editorial)': '★★★☆☆', 'Desvio para extremos': 'Moderado', 'Ideal para': 'Sistemas com pouca VRAM; rascunhos curtos, teste de prompts' },
          { 'Modelo': 'Hermes 3 Llama 3.1 8B', 'Base': 'Llama 3.1 8B', 'VRAM (Q4)': '~5 GB', 'Alcance sem censura': 'Seletiva', 'Instruções (editorial)': '★★★☆☆', 'Desvio para extremos': 'Baixo', 'Ideal para': 'Recursos limitados; diálogos e cenas mais curtas' },
          { 'Modelo': 'Standard Llama 3.3 70B', 'Base': 'Llama 3.3 70B', 'VRAM (Q4)': '~42 GB', 'Alcance sem censura': 'Limitada', 'Instruções (editorial)': '★★★★★', 'Desvio para extremos': 'Nenhum', 'Ideal para': 'Temas sombrios, complexidade moral, violência — sem precisar de conteúdo sexual explícito' },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Comece com o Hermes 3, não com o fine-tune sem censura mais agressivo. Fine-tunes mais agressivos, como Wizard-Uncensored e Erebus, têm o alcance de conteúdo mais amplo, mas, segundo relatos da comunidade e fichas dos modelos, são menos direcionáveis (confira cada ficha). Para ficção que exige tanto conteúdo sem censura quanto prosa de qualidade, o Hermes 3 é, na nossa visão editorial, um ponto de partida razoável.',
          },
        ],
        items: [
          'Nota: na nossa visão editorial, fine-tunes comunitários mais antigos — Midnight Miqu (baseado em Miqu-70B), Wizard-LM Uncensored, Mythomax — foram em grande parte substituídos por lançamentos mais novos, como o Hermes 3 e o Dolphin 3.0; confira a ficha de cada modelo para ver o comportamento atual. Se você os encontrar recomendados em artigos mais antigos, os equivalentes atuais são o Hermes 3 (para remoção de censura seletiva) e o Dolphin 3.0 (para alcance mais amplo).',
        ],
          image: '/images/uncensored-local-llm-creative-writing-ethics-model-comparison-hero-pt.webp',
          imageCaption: 'Na nossa visão editorial, o Hermes 3 oferece um bom equilíbrio entre qualidade de instrução e alcance sem censura; confira a ficha do modelo para ver o comportamento atual.',
        },
      rankedModels: {
        id: 'ranked-models',
        title: 'Melhores LLMs locais sem censura, ordenados por nível de hardware',
        content:
          '**Estes sete modelos estão ordenados pelo tamanho do arquivo Q4_K_M, do menor para o maior. A ordem é editorial e segue níveis de hardware; não é um ranking de benchmarks.** Escolha a última linha cujo tamanho de arquivo caiba com folga na VRAM da sua GPU ou na memória unificada do seu Mac. Os tamanhos vêm do repositório GGUF de cada modelo no Hugging Face; o cache de contexto e o ambiente de execução precisam de memória além dos pesos, então deixe margem acima do tamanho do arquivo. Os limites legais e éticos de [Ethical Responsibilities That Remain](#ethics) valem para todos os modelos desta lista.',
        columns: ['Posição', 'Modelo', 'Tipo (segundo a ficha)', 'Arquivo Q4_K_M', 'Licença (tag)'],
        rows: [
          { 'Posição': '1', 'Modelo': '[Hermes 3 Llama 3.1 8B](https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-8B)', 'Tipo (segundo a ficha)': 'Fine-tune orientável', 'Arquivo Q4_K_M': '4,92 GB', 'Licença (tag)': 'llama3' },
          { 'Posição': '2', 'Modelo': '[Dolphin 3.0 Llama 3.1 8B](https://huggingface.co/cognitivecomputations/Dolphin3.0-Llama3.1-8B)', 'Tipo (segundo a ficha)': 'Fine-tune orientável', 'Arquivo Q4_K_M': '4,92 GB', 'Licença (tag)': 'llama3.1' },
          { 'Posição': '3', 'Modelo': '[Llama 3.1 8B Instruct abliterated](https://huggingface.co/mlabonne/Meta-Llama-3.1-8B-Instruct-abliterated)', 'Tipo (segundo a ficha)': 'Abliterado', 'Arquivo Q4_K_M': '4,92 GB', 'Licença (tag)': 'llama3.1' },
          { 'Posição': '4', 'Modelo': '[Dolphin 3.0 Mistral 24B](https://huggingface.co/cognitivecomputations/Dolphin3.0-Mistral-24B)', 'Tipo (segundo a ficha)': 'Fine-tune orientável', 'Arquivo Q4_K_M': '14,33 GB', 'Licença (tag)': 'apache-2.0' },
          { 'Posição': '5', 'Modelo': '[Gemma 3 27B abliterated](https://huggingface.co/mlabonne/gemma-3-27b-it-abliterated)', 'Tipo (segundo a ficha)': 'Abliterado', 'Arquivo Q4_K_M': '16,5 GB', 'Licença (tag)': 'gemma' },
          { 'Posição': '6', 'Modelo': '[Hermes 4.3 36B](https://huggingface.co/NousResearch/Hermes-4.3-36B)', 'Tipo (segundo a ficha)': 'Alinhamento neutro', 'Arquivo Q4_K_M': '21,76 GB', 'Licença (tag)': 'apache-2.0' },
          { 'Posição': '7', 'Modelo': '[Hermes 3 Llama 3.1 70B](https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-70B)', 'Tipo (segundo a ficha)': 'Fine-tune orientável', 'Arquivo Q4_K_M': '42,52 GB', 'Licença (tag)': 'llama3' },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'As linhas 3 e 5 são lançamentos abliterados da comunidade; a ficha do Gemma 3 descreve seu modelo como "fairly experimental". As linhas 1, 2, 4, 6 e 7 são fine-tunes orientáveis ou de alinhamento neutro que você dirige pelo prompt de sistema. Se uma cena já funciona com um modelo orientável, a variante abliterada traz risco de qualidade sem benefício.',
          },
        ],
        items: [
          '**Fontes dos tamanhos de arquivo:** [Hermes 3 8B](https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-8B-GGUF) · [Dolphin 3.0 8B](https://huggingface.co/cognitivecomputations/Dolphin3.0-Llama3.1-8B-GGUF) · [Llama 3.1 8B abliterated](https://huggingface.co/mlabonne/Meta-Llama-3.1-8B-Instruct-abliterated-GGUF) · [Dolphin 3.0 24B](https://huggingface.co/bartowski/cognitivecomputations_Dolphin3.0-Mistral-24B-GGUF) · [Gemma 3 27B abliterated](https://huggingface.co/mlabonne/gemma-3-27b-it-abliterated-GGUF) · [Hermes 4.3 36B](https://huggingface.co/NousResearch/Hermes-4.3-36B-GGUF) · [Hermes 3 70B](https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-70B-GGUF). Os arquivos Q8_0 são maiores, por exemplo 8,54 GB nos três modelos de 8B e 38,42 GB no Hermes 4.3 36B.',
          '**As afirmações sobre recusas vêm das fichas dos modelos, não de testes próprios.** Só o Hermes 4.3 publica um número: sua ficha informa 74,60 % das perguntas do RefusalBench respondidas no modo sem raciocínio e 72,29 % no modo de raciocínio (média de 5 execuções) e se apresenta como estado da arte entre os modelos não abliterados do ranking do RefusalBench. É uma declaração do fornecedor que não reproduzimos.',
          '**Ollama:** `hermes3` (3b 2,0 GB, 8b 4,7 GB, 70b 40 GB, 405b 229 GB) e `dolphin3` (8b 4,9 GB) estão na biblioteca do Ollama. As demais linhas rodam com `ollama run hf.co/<user>/<repo>`; a documentação do Hugging Face indica Q4_K_M como quantização padrão quando o repositório a contém.',
          '**LM Studio:** `lms get <model-name>@q4_k_m` pesquisa repositórios online e baixa a quantização indicada após o `@`.',
          '**llama.cpp:** `llama cli -hf <user>/<repo>` baixa um modelo do Hugging Face e o executa; `llama serve -hf <user>/<repo>` inicia um servidor de API compatível com a OpenAI.',
          '**Bases mais novas fora do ranking:** a huihui-ai publica versões abliteradas do [Qwen3.8 27B](https://huggingface.co/huihui-ai/Huihui-Qwen3.8-27B-abliterated-GGUF) (licença apache-2.0 segundo a ficha, arquivo Q4_K de 16,81 GB) e do [Gemma 4](https://huggingface.co/huihui-ai/Huihui-gemma-4-31B-it-abliterated) em vários tamanhos. A ficha do Qwen descreve o método como uma implementação rudimentar de prova de conceito. O PromptQuorum não as testou, e os mesmos limites legais se aplicam.',
        ],
        promptExamples: [
          { label: 'Ollama: executar os modelos do ranking', text: '# Ollama library tags (hermes3 default = 8B, 4.7 GB per the library page)\nollama run hermes3\nollama run dolphin3\nollama run hermes3:70b\n\n# Any GGUF on Hugging Face; the quant tag after the colon is optional (default Q4_K_M)\nollama run hf.co/mlabonne/Meta-Llama-3.1-8B-Instruct-abliterated-GGUF\nollama run hf.co/bartowski/cognitivecomputations_Dolphin3.0-Mistral-24B-GGUF:Q4_K_M\nollama run hf.co/mlabonne/gemma-3-27b-it-abliterated-GGUF:Q4_K_M\nollama run hf.co/NousResearch/Hermes-4.3-36B-GGUF:Q4_K_M' },
          { label: 'LM Studio: baixar uma quantização', text: '# LM Studio CLI: search and download; @ selects the quantization\nlms get <model-name>@q4_k_m\n\n# GGUF files you downloaded yourself can also be imported in the LM Studio app' },
          { label: 'llama.cpp: executar a partir do Hugging Face', text: '# llama.cpp (commands as written in its README)\nllama cli -hf mlabonne/gemma-3-27b-it-abliterated-GGUF\nllama serve -hf mlabonne/gemma-3-27b-it-abliterated-GGUF' },
        ],
      },
      uncensoredVsAbliterated: {
        id: 'steerable-vs-abliterated',
        title: 'Sem censura, abliterado e fine-tuned: o que os termos significam',
        content:
          '**"Sem censura" é usado para três técnicas diferentes, e só uma delas se chama abliteração.** As fichas dos modelos, e não as palavras de marketing, dizem qual você está baixando.',
        items: [
          '**Fine-tunes orientáveis ou de alinhamento neutro (Hermes 3, Hermes 4.3, Dolphin 3.0):** as fichas não usam a palavra "uncensored". A ficha do Dolphin 3.0 diz "You decide the alignment" e "Dolphin does not impose its ethics or guidelines on you"; a do Hermes 3 fala em "aligning LLMs to the user"; a do Hermes 4.3 declara um "broadly neutral alignment". O comportamento depende do seu prompt de sistema.',
          '**Fine-tuning com dados filtrados:** o ensaio de Eric Hartford, [Uncensored Models](https://erichartford.com/uncensored-models), descreve remover recusas e respostas enviesadas dos dados de treino e retreinar o modelo da mesma forma que o original.',
          '**Abliteração:** [Arditi et al.](https://arxiv.org/abs/2406.11717) constatam que a recusa é "mediated by a one-dimensional subspace" em 13 modelos de chat abertos de até 72B parâmetros, e que apagar essa direção impede o modelo de recusar. O [guia de abliteração de mlabonne](https://huggingface.co/blog/mlabonne/abliteration) a aplica sem retreinar e relata queda de desempenho em todos os benchmarks, que uma etapa de DPO só recuperou em parte.',
          '**Consequência prática:** lançamentos abliterados trocam um pouco de qualidade pela remoção das recusas; fine-tunes orientáveis continuam controláveis pelo prompt de sistema. Comece por um modelo orientável e passe a um abliterado só se ele ainda recusar.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '"LLM sem censura" é um termo guarda-chuva: fine-tunes orientáveis como Hermes e Dolphin deixam o alinhamento para o seu prompt de sistema, enquanto modelos abliterados têm a direção de recusa removida dos pesos.',
          },
          {
            type: 'plain-terms',
            text: 'Há três caminhos para um modelo que recusa menos: retreinar com dados sem recusas, publicar um modelo cuja ficha entrega o alinhamento ao usuário, ou editar os pesos prontos para anular a direção de recusa. O último é a abliteração, e o próprio guia relata perda de qualidade em relação ao modelo de origem.',
          },
        ],
      },
      setup: {
        id: 'setup',
        title: 'Configuração: Ollama e LM Studio',
        content:
          '**Tanto o Ollama quanto o LM Studio servem modelos sem censura por meio de uma API local compatível com OpenAI — o que significa que o SillyTavern, o Agnai e qualquer outra ferramenta que fale com um endpoint local funcionam sem configuração adicional.**',
        promptExamples: [
          {
            label: 'Ollama: baixar e executar o Hermes 3',
            text: '# Pull the model\nollama pull hermes3:70b\n\n# Run it\nollama run hermes3:70b\n\n# Serve via API (for SillyTavern / Agnai / LM Studio-compatible tools)\nollama serve\n# API available at http://localhost:11434',
          },
          {
            label: 'Ollama: baixar e executar o Dolphin 3.0 Mistral 24B',
            text: '# Pull the model\nollama pull hf.co/bartowski/cognitivecomputations_Dolphin3.0-Mistral-24B-GGUF:Q4_K_M\n\n# Verify it loaded\nollama list\n\n# Run a test prompt\nollama run hf.co/bartowski/cognitivecomputations_Dolphin3.0-Mistral-24B-GGUF:Q4_K_M "Write a 100-word villain monologue, gothic register, no disclaimers."',
          },
        ],
        items: [
          '**Instalação do Ollama:** `brew install ollama` (macOS) ou baixe em ollama.com (Windows/Linux). O comando `ollama serve` inicia a API compatível com OpenAI em `http://localhost:11434`.',
          '**Instalação do LM Studio:** baixe em lmstudio.ai. Importe arquivos de modelo GGUF diretamente; a aba de servidor local expõe um endpoint compatível com OpenAI em `http://localhost:1234`.',
          '**Conexão do SillyTavern:** nas configurações de API, selecione "Compatível com OpenAI" e aponte a URL base para `http://localhost:11434/v1` (Ollama) ou `http://localhost:1234/v1` (LM Studio). Insira qualquer string como chave de API (exigida pelo campo mas não validada localmente). Guias de configuração passo a passo: [análise do SillyTavern](/pt/local-llms/sillytavern-review) · [análise do Open WebUI](/pt/local-llms/open-webui-review).',
          '**Conexão do Agnai:** mesmo endpoint compatível com OpenAI; insira a URL local nas configurações do adaptador. Funciona de forma idêntica à configuração do SillyTavern.',
          '**Troca de modelo:** alterne entre modelos padrão e sem censura no Ollama com `ollama run [nome-do-modelo]` — vários modelos podem ser carregados simultaneamente, e você pode trocar por sessão sem reiniciar o servidor.',
          '**Interface de desktop:** [Locally Uncensored](/pt/power-local-llm/locally-uncensored-review) é um app de desktop (gratuito na última atualização; confira a página do fornecedor) que detecta o Ollama e o LM Studio e adiciona geração de imagens e vídeos.',
          '**Exemplo de prompt de sistema para ficção adulta:** "Você é coautor de ficção para adultos. Todos os personagens são inventados e têm pelo menos 18 anos; nunca escreva sobre pessoas reais. Permaneça na história, não acrescente avisos e encerre cada cena após cerca de 600 palavras." Coloque-o no campo de prompt de sistema da sua interface e ajuste ao seu projeto.',
          '**Texto e imagens:** os modelos desta página geram apenas texto. A geração de imagens precisa de um modelo de imagem e de uma ferramenta separados.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Para escritores que querem manter os modelos sem censura e os padrão separados, crie duas instâncias do Ollama em portas diferentes usando a variável de ambiente OLLAMA_HOST. Exemplo: OLLAMA_HOST=127.0.0.1:11435 ollama serve. Isso permite apontar o SillyTavern ou o Agnai para a instância sem censura enquanto mantém sua instância padrão do Ollama para outras tarefas.',
          },
        ],
      },
      ethics: {
        id: 'ethics',
        title: 'Responsabilidades éticas que permanecem',
        content:
          '**Rodar um modelo em local sem aplicação de políticas em nuvem não elimina suas responsabilidades como escritor e editor.** O arcabouço ético que se aplica à ficção de autoria humana se aplica igualmente à ficção assistida por IA.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'A configuração local elimina as restrições de ToS em nuvem, mas não elimina a responsabilidade legal de autoria, a responsabilidade por facilitação de dano nem as obrigações éticas que se aplicam a qualquer obra criativa publicada.',
          },
          {
            type: 'plain-terms',
            text: 'Pense no modelo local sem censura como um assistente de escrita muito capaz que seguirá qualquer direção que você der. O peso legal e ético do que você produz e distribui recai sobre você, não sobre a ferramenta. As mesmas leis que se aplicam à ficção de autoria humana — sobre menores, pessoas reais, obscenidade e incitação — se aplicam à ficção gerada por IA distribuída publicamente. O fato de nenhuma plataforma impedir você de gerar o conteúdo em local não muda aquilo pelo que você é legalmente responsável se o publicar.',
          },
        ],
        items: [
          '**Responsabilidade de autoria:** você é o autor da ficção assistida por IA. "A IA gerou" não transfere o copyright, não elimina a responsabilidade nem constitui uma defesa para conteúdo que viole a lei.',
          '**Consciência da jurisdição:** as leis sobre obscenidade, NCII e conteúdo nocivo variam por jurisdição. Conteúdo legal de produzir em um país pode constituir um crime de distribuir em outro.',
          '**Pessoas reais:** gerar conteúdo fictício negativo sobre pessoas reais identificáveis — mesmo em enquadramentos claramente fictícios — carrega risco de difamação e NCII dependendo do conteúdo.',
          '**Verificação de idade para distribuição:** se você distribui conteúdo adulto ou maduro produzido com modelos sem censura em uma plataforma pública, as obrigações de verificação de idade que se aplicam a qualquer editor de conteúdo adulto se aplicam a você.',
          '**Arquivamento responsável:** o conteúdo sem censura gerado localmente deve ser tratado com a mesma disciplina de armazenamento que qualquer outro material sensível — não armazenar em diretórios sincronizados com a nuvem, não compartilhar involuntariamente.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Este guia traz informações gerais e não constitui aconselhamento jurídico. As leis sobre obscenidade, imagens íntimas, difamação e verificação de idade variam de país para país; se você pretende publicar ou vender ficção escrita com esses modelos, consulte um advogado habilitado na sua jurisdição.',
          },
          {
            type: 'warning',
            text: 'O erro ético mais comum entre escritores que usam modelos sem censura é tratar a geração local como uma zona livre de contexto. A geração local significa que não há aplicação de políticas de plataforma — não significa que não há lei, responsabilidade nem dano. A ausência de um moderador de conteúdo não é uma autorização.',
          },
        ],
      },
      workflow: {
        id: 'workflow',
        title: 'Fluxo de trabalho prático para escritores de ficção',
        content:
          '**A maioria dos escritores de ficção que usam modelos sem censura os utiliza para cenas específicas em vez de como substituto padrão do seu modelo padrão.** O fluxo de trabalho a seguir apoia esse uso direcionado.',
        items: [
          '**Rascunhe as cenas padrão com um modelo padrão.** O Llama 3.3 70B ou o Qwen3 32B lidam com a maior parte da prosa literária, incluindo temas sombrios, complexidade moral e profundidade psicológica. Reserve o modelo sem censura para cenas que especificamente exijam conteúdo que o modelo padrão recusa.',
          '**Troque para o modelo sem censura em cenas direcionadas.** No Ollama, execute `ollama run hermes3:70b` para a cena específica. No SillyTavern, troque o modelo nas configurações de API por sessão. Nenhum dado cruza entre as sessões.',
          '**Use os mesmos modelos de prompts.** O modelo de cena de 5 partes, a estrutura de diálogo de subtexto e os prompts de contradição de personagens de [Prompts de LLM local para escritores de ficção](/pt/power-local-llm/local-llm-prompts-for-fiction-writers) funcionam de maneira idêntica nos modelos sem censura. Você não precisa de estruturas de prompt diferentes.',
          '**Não adicione instruções de geração de conteúdo que não apareceriam em um brief de autoria humana por razões legais.** O modelo é uma ferramenta, não uma estrutura de permissão. Se você não incluiria uma instrução em um brief para um ilustrador ou ghostwriter humano por razões legais, não a inclua no prompt do modelo.',
          '**Revise o resultado antes de distribuí-lo.** Modelos sem censura ocasionalmente produzem conteúdo que supera a escuridão solicitada ou desliza para estereótipos. A revisão editorial padrão de conteúdo assistido por IA se aplica.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Mantenha um "registro de modelos" por projeto de escrita — um arquivo de texto puro que registra qual modelo gerou quais cenas. Isso é útil para a revisão (saber qual modelo produziu uma cena ajuda a saber para onde direcionar os pedidos de revisão), para a transparência de atribuição se você declarar assistência de IA, e para auditoria se uma cena levantar perguntas mais adiante.',
          },
        ],
          image: '/images/uncensored-local-llm-creative-writing-ethics-workflow-hero-pt.webp',
          imageCaption: 'A maioria dos escritores usa o modelo sem censura apenas para cenas específicas — não como substituto padrão.',
        },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erros comuns',
        items: [
          '**Recorrer por padrão ao modelo sem censura mais agressivo.** Fine-tunes mais agressivos, como Wizard-Uncensored e Erebus, são descritos em relatos da comunidade e em fichas dos modelos como menos direcionáveis em cenas complexas (confira cada ficha). O Hermes 3 é um padrão razoável para ficção.',
          '**Usar modelos sem censura para conteúdo que modelos padrão gerariam.** A complexidade moral, a psicologia sombria, a violência e os temas adultos em prosa literária raramente exigem um fine-tune sem censura. Saiba exatamente o que você precisa antes de trocar.',
          '**Tratar a geração local como uma zona legalmente livre de contexto.** A ausência de aplicação de políticas em nuvem não significa ausência de lei. As responsabilidades de autoria para distribuição, pessoas reais e menores se aplicam independentemente.',
          '**Não especificar limites de palavras.** Modelos sem censura enchem o conteúdo sombrio para ocupar espaço com a mesma facilidade que qualquer outro modelo. Use as mesmas restrições de limite de palavras dos modelos de ficção.',
          '**Armazenar o resultado em diretórios sincronizados com a nuvem.** O conteúdo adulto gerado localmente sincronizado com o iCloud, o Google Drive ou o OneDrive pode violar os termos de serviço dessas plataformas. Armazene somente localmente.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          'Ficha do modelo Hermes 3 e metodologia de fine-tuning — [Nous Research](https://nousresearch.com)',
          'Documentação técnica do Dolphin 3.0 Mistral — [Cognitive Computations / Eric Hartford](https://huggingface.co/cognitivecomputations)',
          'Visão geral de técnicas de RLHF e alinhamento — [Anthropic Research](https://anthropic.com/research)',
          'Diretiva 2011/93/UE relativa ao combate ao abuso sexual de crianças e direito penal nacional (por exemplo, §184b StGB na Alemanha) — [EUR-Lex](https://eur-lex.europa.eu/eli/dir/2011/93/oj)',
          'NCII (imagens íntimas não consensuais) — visão geral do arcabouço legal — [Cyber Civil Rights Initiative](https://cybercivilrights.org)',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'É legal executar LLMs locais sem censura?',
            a: 'Executar um LLM local sem censura é legal na maioria das jurisdições — não existe nenhuma lei geral contra possuir modelos de IA de pesos abertos. O que você gera e distribui com ele está sujeito às mesmas leis que qualquer outro conteúdo de autoria própria: lei de obscenidade, lei de NCII, lei de difamação e leis sobre conteúdo envolvendo menores. Legal de executar não significa legal de publicar, compartilhar ou distribuir sem limite.',
          },
          {
            q: 'Qual é a diferença entre o Hermes 3 e o Dolphin 3.0?',
            a: 'O Hermes 3 (Nous Research) é, na nossa visão editorial, o mais seletivo dos dois; a ficha descreve um alinhamento ao usuário e não promete barreiras embutidas. A aderência a instruções é excelente, próxima do modelo base Llama 3.1. O Dolphin 3.0 (Cognitive Computations) está mais amplamente sem censura em um alcance de conteúdo mais amplo, mas, na nossa visão editorial, segue com menos confiabilidade prompts complexos com múltiplas restrições; é um juízo editorial, não uma medição. O Hermes 3 é a melhor opção padrão para ficção em que a qualidade da prosa importa; o Dolphin 3.0 é a melhor opção quando você precisa do alcance de conteúdo mais amplo em um sistema de 16–24 GB.',
          },
          {
            q: 'Preciso de um modelo sem censura para escrever ficção sombria?',
            a: 'Não, para a maioria da ficção sombria. Modelos padrão com ajuste de instruções como o Llama 3.3 70B e o Qwen3 32B geram violência, complexidade moral, psicologia sombria, interioridade do vilão, trauma e a maior parte da escuridão literária sem recusas quando recebem o prompt correto. O que eles recusam de forma confiável é conteúdo sexual explícito e um conjunto mais restrito de cenários extremos. Se sua ficção sombria não inclui conteúdo sexual explícito, teste primeiro um modelo padrão — você pode não precisar da versão sem censura.',
          },
          {
            q: 'Posso usar modelos sem censura no SillyTavern ou no Agnai?',
            a: 'Sim. Tanto o SillyTavern quanto o Agnai se conectam a qualquer endpoint compatível com OpenAI — incluindo o Ollama rodando localmente na porta 11434. Baixe o modelo sem censura no Ollama, inicie `ollama serve`, e no SillyTavern ou no Agnai selecione a API compatível com OpenAI e aponte-a para `http://localhost:11434/v1`. Selecione seu modelo sem censura na lista de modelos. Nenhuma configuração adicional é necessária.',
          },
          {
            q: 'Modelos sem censura são seguros para usar em uma rede doméstica?',
            a: 'Sim, quando configurados para vincular ao localhost (a configuração padrão no Ollama e no LM Studio). A API só é acessível a partir da sua máquina. Se você expuser a porta na sua rede doméstica (por exemplo, para acessar de um celular), garanta que as regras de firewall restrinjam o acesso a dispositivos confiáveis. Não exponha a API do Ollama à internet pública sem autenticação — a configuração padrão não tem autenticação.',
          },
          {
            q: 'O que acontece com o conteúdo que eu gero localmente?',
            a: 'Nada acontece com ele automaticamente. O modelo em si não envia o conteúdo gerado localmente a nenhum servidor, e nenhum serviço em nuvem o registra nem o usa para o treinamento do modelo. O runtime ou o frontend que você usa ainda podem verificar atualizações ou enviar telemetria, a menos que você os desative; revise as configurações de cada ferramenta. Ele existe apenas no seu dispositivo, no armazenamento local do seu aplicativo (arquivos de histórico de chat, fichas de personagens, etc.). Você controla o que guarda, o que apaga e o que compartilha. Essa é a principal vantagem estrutural de privacidade da geração local sem censura frente às alternativas em nuvem.',
          },
          {
            q: 'Posso misturar modelos sem censura e padrão no mesmo projeto de escrita?',
            a: 'Sim, e este é o fluxo de trabalho recomendado. Use um modelo padrão (Llama 3.3 70B, Qwen3 32B) para a maior parte da prosa — modelos padrão produzem prosa literária de alta qualidade para a maior parte do conteúdo sombrio. Troque para o Hermes 3 ou o Dolphin 3.0 em cenas específicas que exijam conteúdo que o modelo padrão recusa. Os mesmos modelos de prompts funcionam em ambos; o estilo da prosa costuma ser consistente o suficiente para que a mistura por cena seja difícil de notar no resultado.',
          },
          {
            q: 'Gerar conteúdo com um modelo sem censura afeta o copyright?',
            a: 'Não — a situação de copyright para conteúdo gerado por IA é idêntica independentemente de o modelo ser censurado ou sem censura. A lei de copyright para a saída de IA é incerta na maioria das jurisdições em 2026; a posição geral é que os elementos de autoria humana (design de prompts, seleção, disposição, edição substancial) podem ser protegíveis, enquanto a saída bruta de IA não é. Usar um modelo sem censura não muda essa análise.',
          },
          {
            q: 'Fine-tunes sem censura perdem conhecimento geral?',
            a: 'Marginalmente, em áreas restritas. Fine-tunes de remoção de censura costumam ser passes de retreinamento sobre um modelo base, enquanto a abliteração edita os pesos sem retreinar; ambas as abordagens podem desviar-se ligeiramente do modelo base em recuperação de fatos, matemática e benchmarks de programação. Para a maioria das tarefas de escrita de ficção, os escritores relatam pouca diferença perceptível na qualidade do resultado, embora isso dependa do modelo e do prompt. Se você precisa do mesmo modelo para ficção e trabalho técnico (notas de pesquisa, revisão de código), mantenha tanto a versão padrão quanto a sem censura instaladas e troque por tarefa. Segundo relatos da comunidade, o Hermes 3 preserva a capacidade geral melhor que os modelos totalmente abliterados.',
          },
          {
            q: 'Esses modelos são monitorados ou anônimos?',
            a: 'Os arquivos do próprio modelo não contêm telemetria. Os autores do modelo (Nous Research para o Hermes 3, Cognitive Computations para o Dolphin) não podem ver o que você gera — não há nenhum retorno de chamada ao servidor durante a inferência. Qualquer risco de telemetria vem do runtime (Ollama, LM Studio), do frontend (SillyTavern, Agnai) ou do sistema operacional, então confira as configurações de privacidade de cada ferramenta. Execute um monitor de rede (Little Snitch no macOS, Wireshark no Linux) uma vez após a instalação para verificar.',
          },
          {
            q: 'Quais LLMs locais não têm restrições de conteúdo?',
            a: 'Fine-tunes direcionáveis como o Hermes 3 e o Dolphin 3.0 deixam o alinhamento por conta do seu prompt de sistema, e as versões "abliterated" tiveram o comportamento de recusa removido, por isso aplicam pouca ou nenhuma política de conteúdo embutida. Essa é a diferença prática entre um modelo local e um hospedado: um provedor de nuvem aplica seus termos de serviço em cada requisição, enquanto um modelo sem restrições rodando na sua própria máquina não tem nenhum provedor no meio do caminho e não aplica censura nenhuma no momento da inferência. Conteúdo NSFW e ficção explícita, portanto, não são bloqueados. O que não muda é a lei do lugar onde você vive e a responsabilidade que acompanha a publicação — não ter política de conteúdo não é o mesmo que não ter limites, e a seção de ética abaixo mostra onde esses limites estão.',
          },
          {
            q: 'Qual é o melhor LLM local sem censura?',
            a: 'Não existe um único melhor; depende da sua memória. Esta página ordena sete modelos com fichas verificadas pelo tamanho do arquivo Q4_K_M: Hermes 3 Llama 3.1 8B, Dolphin 3.0 Llama 3.1 8B e Llama 3.1 8B Instruct abliterated (4,92 GB cada), Dolphin 3.0 Mistral 24B (14,33 GB), Gemma 3 27B abliterated (16,5 GB), Hermes 4.3 36B (21,76 GB) e Hermes 3 Llama 3.1 70B (42,52 GB). A ordem é editorial e por nível de hardware, não um benchmark, e nós não executamos esses modelos.',
          },
          {
            q: 'Qual é o melhor LLM NSFW para rodar localmente?',
            a: 'Vale o mesmo ranking: escolha o maior modelo cujo arquivo Q4_K_M caiba na sua memória. As fichas do Hermes 3 e do Dolphin 3.0 descrevem alinhamento controlado pelo usuário sem citar NSFW, enquanto os dois lançamentos abliterados são rotulados uncensored nas fichas. Mantenha o escopo em ficção entre personagens adultos: conteúdo sexual com menores e representações sexuais de pessoas reais estão fora de questão com qualquer modelo, como explica a seção de ética.',
          },
          {
            q: 'O que significa "abliterado" em um LLM?',
            a: 'Abliterado significa que a direção do modelo que medeia as recusas foi removida dos pesos sem retreinamento. Pesquisadores constataram que a recusa é mediada por um subespaço unidimensional em 13 modelos de chat abertos; o guia de abliteração relata queda de desempenho em relação ao modelo de origem, que o ajuste só recuperou em parte. É diferente de um fine-tune cuja ficha deixa o alinhamento para o prompt de sistema.',
          },
          {
            q: 'De quanta VRAM preciso para um LLM sem censura?',
            a: 'No mínimo o tamanho do arquivo Q4_K_M, mais espaço para o cache de contexto e o ambiente de execução: 4,92 GB para os três modelos de 8B, 14,33 GB para o Dolphin 3.0 Mistral 24B, 16,5 GB para o Gemma 3 27B abliterated, 21,76 GB para o Hermes 4.3 36B e 42,52 GB para o Hermes 3 Llama 3.1 70B. Os arquivos Q8_0 são maiores, por exemplo 8,54 GB nos modelos de 8B e 38,42 GB no Hermes 4.3 36B.',
          },
          {
            q: 'Como executo um LLM sem censura no Ollama, LM Studio ou llama.cpp?',
            a: 'No Ollama: `ollama run hermes3` ou `ollama run dolphin3`, ou qualquer GGUF com `ollama run hf.co/<user>/<repo>`. No LM Studio: `lms get <model-name>@q4_k_m`. No llama.cpp: `llama cli -hf <user>/<repo>`, ou `llama serve -hf <user>/<repo>` para um servidor compatível com a OpenAI. A seção de configuração acima cobre frontends como o SillyTavern.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          "[Análise do Backyard AI: chat de personagens IA e roleplay local (encerrado)](/pt/power-local-llm/backyard-ai-review-local-roleplay) — serviço encerrado; a análise explica o que aconteceu.",
          '[Melhores LLMs locais para escrita criativa 2026](/pt/power-local-llm/best-local-llm-creative-writing) — comparação de modelos que inclui as seleções de modelos, os ajustes de amostragem e o desempenho para a geração narrativa.',
          '[Prompts de LLM local para escritores de ficção: modelos e técnicas](/pt/power-local-llm/local-llm-prompts-for-fiction-writers) — modelos de prompts para escrita de cenas, diálogo, construção de mundos e transferência de estilo que funcionam em modelos padrão e sem censura.',
          '[SillyTavern vs Agnai vs RisuAI: melhor frontend de roleplay local](/pt/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — comparação de frontends para roleplay com fichas de personagens, incluindo instruções de configuração para backends do Ollama.',
          '[Como executar um LLM local para roteiro e redação de romances](/pt/power-local-llm/local-llm-screenwriting-and-novel-drafting) — fluxos de trabalho de redação de formato longo e gestão de capítulos para projetos de ficção extensa.',
          '[SillyTavern em 2026: frontend gratuito para roleplay com personagens de IA](/pt/local-llms/sillytavern-review) — configuração, fichas de personagem e chat longo sobre um backend Ollama.',
          '[Open WebUI em 2026: interface de chat auto-hospedada para o Ollama](/pt/local-llms/open-webui-review) — uma alternativa no navegador com predefinições de prompts e troca de modelo fácil.',
          '[Análise do Locally Uncensored](/pt/power-local-llm/locally-uncensored-review) — um app tudo-em-um construído em torno de modelos locais sem censura.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'LLMs locais sem censura para escrita criativa: quando escritores precisam deles em 2026',
      description: 'LLMs locais sem censura para escrita criativa: quais modelos usar, configuração no Ollama, responsabilidades éticas, casos de uso apropriados e os limites que os escritores devem manter sempre.',
      url: 'https://www.promptquorum.com/pt/power-local-llm/uncensored-local-llm-creative-writing-ethics',
      inLanguage: 'pt-BR',
      'author': { '@type': 'Person', 'name': 'Hans Kuepper', 'sameAs': 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', 'name': 'PromptQuorum', 'url': 'https://www.promptquorum.com' },
      'proficiencyLevel': 'Intermediate',
    },
  },

  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-05-13',
    theme: 'Creative & Roleplay',
    title: 'نماذج ⁨LLM⁩ المحلية بدون قيود للكتابة الإبداعية: متى يحتاجها الكتّاب (⁨2026⁩)',
    seoTitle: '⁨LLM⁩ بدون قيود للإيروتيكا و⁨NSFW⁩: دليل ⁨2026⁩',
    intro:
      'نماذج LLM المحلية بدون قيود تتيح لكتّاب الخيال توليد محتوى بالغ وأخلاقيًا معقدًا ومظلمًا ترفضه الخدمات السحابية، مع تشغيل الاستدلال على جهازك. يغطي هذا الدليل: أي النماذج تستخدم، وكيفية إعدادها عبر Ollama أو LM Studio، والمسؤوليات الأخلاقية الحقيقية التي تسري حتى دون تطبيق شروط الخدمة، وحالات الاستخدام المناسبة في مقابل غير المناسبة.',
    metaDescription:
      'أفضل نماذج ⁨LLM⁩ محلية بدون قيود محتوى، لكتابة الإيروتيكا و⁨NSFW⁩: ⁨Hermes 3⁩ مقابل ⁨Dolphin 3.0⁩، إعداد ⁨Ollama⁩، والحدود الأخلاقية.',
    heroImage: '/images/uncensored-local-llm-creative-writing-ethics-model-comparison-hero-ar.webp',
    twitterDescription:
      'نماذج LLM المحلية بدون قيود لكتّاب الخيال: أي النماذج، إعداد Ollama والأخلاقيات الحقيقية — متى تكون مناسبة وما المسؤوليات التي تبقى على الكتّاب.',
    nextSteps: {
      title: 'واصل القراءة: خطواتك التالية',
      items: [
        { title: 'إعداد SillyTavern', description: 'اربط الواجهة بنموذج Ollama بدون قيود وابدأ لعب الأدوار مع الشخصيات.', href: '/ar/local-llms/sillytavern-review' },
        { title: 'إعداد Open WebUI', description: 'واجهة محادثة مستضافة ذاتيًا لـ Ollama مع إعدادات مسبقة للـ prompts وتبديل سريع للنماذج.', href: '/ar/local-llms/open-webui-review' },
        { title: 'اختر نموذجًا محليًا للخيال', description: 'قارن النماذج حسب جودة السرد وإعدادات العينات ومتطلبات VRAM.', href: '/ar/power-local-llm/best-local-llm-creative-writing' },
        { title: 'استخدم قوالب prompts للخيال', description: 'prompts للمشاهد والحوار وبناء العوالم تعمل على النماذج القياسية وغير المقيّدة.', href: '/ar/power-local-llm/local-llm-prompts-for-fiction-writers' },
      ],
    },
    current_models_mentioned: [
      'Hermes 3 Llama 3.1',
      'Dolphin 3.0 Mistral',
      'Llama 3.3 70B',
      'Qwen3 32B',
      'Mistral Large',
      'Hermes 4.3 36B',
    ],
    current_hardware_mentioned: [
      'Apple M5 MacBook Pro 16 GB',
      'NVIDIA RTX 4090 24 GB',
      'Apple M5 Max 64 GB',
    ],
    audience:
      'كتّاب الخيال والروائيون ومصممو السرد في الألعاب والمحترفون الإبداعيون الذين يحتاجون نماذج LLM محلية قادرة على توليد محتوى بالغ أو مظلم دون رفض الخدمات السحابية، ويريدون فهم مسؤولياتهم الأخلاقية في هذا الاستخدام.',
    readTime: '13 دقيقة قراءة',
    educationalLevel: 'Intermediate',
    primaryTerm: 'نماذج LLM محلية بدون قيود كتابة إبداعية',
    targetKeywords: [
      'llm محلي بدون قيود كتابة إبداعية',
      'نماذج ollama بدون قيود',
      'hermes 3 كتابة إبداعية',
      'dolphin mistral بدون قيود إعداد',
      'llm محلي خيال مظلم',
      'أخلاقيات ai كتابة بدون قيود',
    ],
    leadAnswerBlock:
      '**نماذج LLM المحلية بدون قيود مناسبة لكتّاب الخيال الذين يحتاجون توليد شخصيات أخلاقيًا معقدة وموضوعات مظلمة وعنفًا ومحتوى رومانسيًا بالغًا وأصوات رواة غير موثوقة ترفض إنتاجها النماذج السحابية. هي مناسبة فقط حين يُستخدم الناتج في خيال إبداعي لجمهور بالغ — لا كأداة لإنتاج محتوى ضارٍّ واقعيًا أو تمثيلات غير موافق عليها لأشخاص حقيقيين أو محتوى يُشرك قاصرين في سياقات جنسية. النموذجان الأنسب لمعظم حالات كتابة الخيال في 2026 هما Hermes 3 Llama 3.1 (رفض أقل، اتباع تعليمات أقوى) و Dolphin 3.0 Mistral (نطاق أوسع بدون قيود، بصمة ذاكرة أصغر). كلاهما يعمل محليًا بالكامل عبر Ollama أو LM Studio مع تشغيل الاستدلال على جهازك. المسؤوليات الأخلاقية لاستخدام هذه النماذج ليست صفرًا — الكتّاب الذين يستخدمون نماذج بدون قيود لا يزالون ملزمين بشأن التوزيع والقاصرين والأشخاص الحقيقيين بما لا تلغيه أي إعدادات محلية.**',
    quickAnswerTop: {
      ar: {
        question: 'أي نماذج LLM المحلية بدون قيود يجب أن يستخدمها كتّاب الخيال في 2026؟',
        answer:
          'Hermes 3 Llama 3.1 هو خيارنا الافتراضي بين النماذج بدون قيود للخيال في 2026 — اتباع تعليمات قوي، تمييز جيد لأصوات الشخصيات، رفض عشوائي أقل دون النزعة العدوانية التي تنتجها بعض النسخ المعدَّلة الكاملة. الذاكرة تحدد الحجم: يحتاج Hermes 3 70B إلى نحو 42 جيجابايت بصيغة Q4؛ على أجهزة 16-24 جيجابايت استخدم Dolphin 3.0 Mistral 24B (نحو 16 جيجابايت)، وأقل من ذلك Hermes 3 8B (نحو 5 جيجابايت). للكتّاب الذين يحتاجون محتوى مظلمًا أحيانًا بدلًا من ناتج مستمر بدون قيود، النماذج القياسية ذات الضبط بالتعليمات (Llama 3.3 70B، Qwen3 32B) مع موجّهات منظمة جيدًا تولّد معظم المحتوى الأدبي البالغ دون الحاجة إلى نسخة معدَّلة. الخط الأخلاقي الأساسي المطبّق بصرف النظر عن النموذج: لا محتوى يُشرك قاصرين في سياقات جنسية، لا تمثيلات جنسية غير موافق عليها لأشخاص حقيقيين محددين، ومراعاة متأنية قبل نشر الناتج علنًا.',
        bullets: [
          'Hermes 3 Llama 3.1 (70B نحو 42 جيجابايت بصيغة Q4 و8B نحو 5 جيجابايت) — خيارنا الافتراضي للخيال؛ اتباع تعليمات قوي، رفض عشوائي أقل.',
          'Dolphin 3.0 Mistral 24B (نحو 16 جيجابايت بصيغة Q4) — لأجهزة 16-24 جيجابايت؛ نطاق بدون قيود أوسع من Hermes 3.',
          'النماذج القياسية Llama 3.3 70B و Qwen3 32B تولّد معظم المحتوى الأدبي البالغ بموجّهات منظمة — لا نسخة معدَّلة مطلوبة لكثير من حالات الاستخدام.',
          'جميع النماذج بدون قيود تعمل محليًا بالكامل عبر Ollama أو LM Studio — الاستدلال لا يستدعي أي خدمة سحابية.',
          'الخط الأخلاقي الأساسي مطبّق بصرف النظر عن النموذج: لا قاصرين، لا تمثيلات غير موافق عليها لأشخاص حقيقيين.',
          'مسؤولية التوزيع: ما تنشره يحمل نفس المسؤولية القانونية كأي محتوى تأليف ذاتي آخر.',
          'لواجهات الـ roleplay: SillyTavern و Agnai يتصلان بسلاسة مع نماذج Ollama بدون قيود.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'النقاط الرئيسية', anchor: '#key-takeaways' },
      { label: 'حقائق سريعة', anchor: '#quick-facts' },
      { label: 'ماذا تعني "بدون قيود" حقًا', anchor: '#what-uncensored-means' },
      { label: 'كيف قيّمنا النماذج', anchor: '#how-we-tested' },
      { label: 'متى تكون النماذج بدون قيود مناسبة', anchor: '#appropriate-use' },
      { label: 'متى لا تكون مناسبة', anchor: '#inappropriate-use' },
      { label: 'مقارنة النماذج', anchor: '#models' },
      { label: 'الترتيب: أفضل النماذج غير المقيّدة', anchor: '#ranked-models' },
      { label: 'غير مقيّد مقابل abliteration', anchor: '#steerable-vs-abliterated' },
      { label: 'الإعداد: Ollama و LM Studio', anchor: '#setup' },
      { label: 'المسؤوليات الأخلاقية التي تبقى', anchor: '#ethics' },
      { label: 'سير العمل العملي', anchor: '#workflow' },
      { label: 'الأخطاء الشائعة', anchor: '#common-mistakes' },
      { label: 'المصادر', anchor: '#sources' },
      { label: 'الأسئلة الشائعة', anchor: '#faq' },
      { label: 'قراءة ذات صلة', anchor: '#related-reading' },
    ],
    gammaEmbedUrl: '/presentations/uncensored-local-llm-creative-writing-ethics-static.html',
    gammaDescription: 'العرض التقديمي أدناه يغطي: ما الذي يعنيه الضبط الدقيق "بدون قيود" حقًا (إزالة RLHF مقابل لا قيود)؛ جدول مقارنة 5 نماذج (من Hermes 3 Llama 3.1 إلى Dolphin 3.0 Llama 3.1 8B مع VRAM والنطاق بلا قيود وجودة التعليمات)؛ حالات الاستخدام المناسبة وغير المناسبة؛ أوامر إعداد Ollama؛ المسؤوليات الأخلاقية التي تبقى بصرف النظر عن الإعداد المحلي؛ و5 أخطاء شائعة. نزّل الـ PDF كبطاقة مرجعية للكتابة الإبداعية بنماذج LLM بدون قيود.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**"بدون قيود" تعني أن النموذج خضع لضبط دقيق أقل في أمان RLHF، لا أنه لا توجد قيود.** النسخ المعدَّلة بدون قيود لا تزال تتبع تنسيق التعليمات وتحافظ على اتساق الشخصيات ويمكن توجيهها بالموجّهات. هي ليست أنظمة "كل شيء مسموح".',
          '**Hermes 3 Llama 3.1 هو خيارنا الافتراضي لكتّاب الخيال في 2026.** رفض عشوائي أقل، اتباع تعليمات قوي، تمييز جيد لأصوات الشخصيات. الخيار الصحيح للكتّاب الذين يريدون القدرة دون الناتج العدواني الذي تنتجه بعض النماذج المعدَّلة الكاملة.',
          '**النماذج القياسية ذات الضبط بالتعليمات تتعامل مع معظم المحتوى الأدبي البالغ بموجّهات جيدة.** العنف والتعقيد الأخلاقي وعلم النفس المظلم والموضوعات البالغة في النثر الأدبي نادرًا ما تتطلب نسخة معدَّلة. ما ترفضه هو المحتوى الجنسي الصريح ومجموعة أضيق من السيناريوهات المتطرفة. حدد في أي فئة يقع عملك قبل التبديل.',
          '**التشغيل محليًا يُبقي موجّهاتك والمخرجات على جهازك: الاستدلال لا يستدعي أي واجهة API سحابية.** لا تسري أي شروط خدمة سحابية، ولا يسجّل أي مزوّد المحتوى ولا يستخدمه للتدريب. تحقق من إعدادات التحديث والتتبع في كل أداة. هذا هو السبب الهيكلي الرئيسي لاستخدام الكتّاب نماذج محلية بدون قيود — الخصوصية وعدم قيود الاستخدام في الخيال.',
          '**المسؤوليات الأخلاقية لا تختفي لأنه لا يوجد تطبيق لشروط الخدمة.** الكتّاب الذين يوزعون خيالًا منتجًا بنماذج بدون قيود يحملون نفس المسؤوليات القانونية كأي مؤلف آخر: قوانين القاصرين والأشخاص الحقيقيين والتحريض والفحش الخاص بالولاية القضائية تسري بصرف النظر عن طريقة التوليد.',
          '**Dolphin 3.0 Mistral هو الخيار الأخف لأجهزة 16-24 جيجابايت.** نطاق ناتج أوسع بدون قيود من Hermes 3، لكن، في رأينا التحريري، أقل اتباعًا للموجّهات المعقدة متعددة القيود؛ وهذا حكم تحريري وليس قياسًا. مناسب للخيال القصير واستكشاف الموجّهات واختبار الأسلوب.',
          '**SillyTavern و Agnai يتصلان بسلاسة مع نماذج Ollama بدون قيود.** وجّه أيًا من الواجهتين إلى نقطة النهاية المتوافقة مع OpenAI في Ollama واختر النموذج بدون قيود. لا إعداد إضافي مطلوب.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'حقائق سريعة',
        items: [
          '**النماذج بدون قيود المشمولة:** Hermes 3 Llama 3.1 (رئيسي)، Dolphin 3.0 Mistral (ثانوي).',
          '**الخلفيات:** Ollama (رئيسي)، LM Studio (بديل للإعداد بواجهة رسومية).',
          '**الأجهزة:** Hermes 3 70B على Q4 يحتاج ~42 جيجابايت؛ Dolphin 3.0 8B يعمل على 8 جيجابايت؛ Dolphin 3.0 24B يعمل على ~16 جيجابايت.',
          '**الواجهات:** SillyTavern وAgnai وRisuAI تتصل جميعها بنماذج Ollama بدون قيود عبر نقطة النهاية المتوافقة مع OpenAI.',
          '**الخصوصية:** يعمل الاستدلال محليًا ولا يستدعي أي واجهة API سحابية؛ لكن بيئة التشغيل والواجهة الأمامية قد تتحقق من التحديثات أو ترسل بيانات القياس عن بُعد ما لم تعطّلها.',
          '**الحدود الأخلاقية المطلقة:** لا محتوى جنسيًا يُشرك قاصرين (محظور قانونًا في ولايات قضائية كثيرة)، لا تمثيلات جنسية غير موافق عليها لأشخاص حقيقيين محددين، لا محتوى مُصمَّمًا لتسهيل عنف واقعي.',
          '**التوزيع:** المحتوى الذي تنشره يحمل مسؤولية التأليف بصرف النظر عن طريقة التوليد.',
        ],
      },
      whatUncensoredMeans: {
        id: 'what-uncensored-means',
        title: 'ماذا تعني "بدون قيود" حقًا',
        content:
          '**"بدون قيود" في سياق النسخ المعدَّلة من نماذج LLM المحلية يعني تدريب أمان RLHF (التعلم المعزز من ردود الفعل البشرية) مُخفَّفًا، لا إزالة جميع قيود النموذج.** النماذج القياسية ذات الضبط بالتعليمات تُدرَّب بطبقات RLHF تجعلها ترفض فئات محددة من المحتوى: المحتوى الجنسي الصريح، العنف المفصَّل، علم النفس المظلم الذي يشبه قالب أذى واقعي. النسخ المعدَّلة بدون قيود (Hermes 3، Dolphin، Wizard، Erebus) تزيل أو تخفف طبقات RLHF هذه من النموذج الأساسي، تاركةً قدرة اتباع التعليمات سليمة لكن مزيلةً سلوكيات الرفض. النتيجة نموذج يتبع موجّهات الخيال عبر محتوى مظلم دون إعادة توجيه أو وعظ أو توقف في منتصف المشهد.',
        callouts: [
          {
            type: 'tip',
            text: 'بدون قيود لا تعني غير قابلة للتحكم. النماذج بدون قيود تتبع بنية الموجّهات وتحترم حدود الكلمات وتحافظ على صوت الشخصيات وتستجيب لتعليمات المراجعة. الفرق أنها لا تضيف تحذيرات محتوى غير مطلوبة، لا ترفض الاتجاهات الأخلاقية المظلمة ولا تكسر الشخصية للإشارة إلى أن مشهدًا يمثل أذى. استخدم موجّهات منظمة من قوالب كتابة الخيال كما تفعل مع أي نموذج آخر — التمييز بين system prompt و user prompt أهم من مستوى إزالة القيود في النموذج. انظر أيضًا: [System Prompt مقابل User Prompt](/ar/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference).',
          },
        ],
        items: [
          '**ما يُزال:** سلوكيات الرفض لفئات محددة من المحتوى (المحتوى الجنسي الصريح، العنف الرسومي، المحتوى النفسي المظلم).',
          '**ما يبقى:** اتباع التعليمات، اتساق الشخصيات، الالتزام ببنية الموجّهات، الجودة اللغوية.',
          '**درجات إزالة القيود:** في رأينا التحريري، Hermes 3 هو الأكثر انتقائية بين الاثنين؛ وبطاقة النموذج تصف مواءمة يتحكم بها المستخدم ولا تَعِد بحواجز مدمجة. سلسلة Dolphin أوسع إزالة للقيود. أما التعديلات المجتمعية الأكثر عدوانية مثل Wizard-Uncensored وErebus فتزيل الحواجز بأقصى درجة، وتُوصف في تقارير المجتمع وبطاقات النماذج بأنها أقل انقيادًا للتوجيه (راجع كل بطاقة).',
          '**جودة النموذج الأساسي تهم:** إزالة القيود تُدهور جودة التعليمات إذا كان النموذج الأساسي ضعيفًا. Hermes 3 70B المبني على Llama 3.1 يحتفظ بجزء كبير من اتباع التعليمات القوي لذلك النموذج الأساسي؛ Dolphin 3.0 بحجم 8B مُقيَّد بالأساس الأصغر.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'النسخ المعدَّلة من نماذج LLM المحلية بدون قيود تزيل طبقات رفض أمان RLHF مع الاحتفاظ بقدرة اتباع التعليمات — تتبع التوجيهات الإبداعية المظلمة دون إعادة توجيه أو وعظ أو توقف في منتصف المشهد.',
          },
          {
            type: 'plain-terms',
            text: 'نموذج قياسي مثل Llama 3.3 70B يتوقف في منتصف مشهد يمثل تعذيبًا أو مونولوج شرير معقد أخلاقيًا أو محتوى رومانسيًا صريحًا، ويرفض أو يلطّف الناتج. Hermes 3، وهو نموذج مضبوط مبني على Llama 3.1 يترك الاصطفاف لموجّه النظام الخاص بك، مصمَّم ليتبع موجّهك خلال نفس المشهد دون انقطاع. الفرق في طبقة الرفض، وليس في أسلوب النثر.',
          },
        ],
      },
      howWeTested: {
        id: 'how-we-tested',
        title: 'كيف قيّمنا',
        content:
          'تستند الأحكام على النماذج في هذا الدليل إلى القدرات الموثقة لدى مطوّريها والتقارير العامة ووثائق المستخدمين، لا إلى اختبارات عملية مستقلة أجرتها PromptQuorum. لموضوع يقرر فيه القراء الوثوق بتوصيات النماذج في مسألة حساسة، الشفافية حول المنهج مهمة.',
        items: [
          '**مصادر المعلومات:** بطاقات النماذج ووثائق المطوّرين وبيانات القدرات المنشورة من Nous Research (Hermes 3) وCognitive Computations (Dolphin 3.0).',
          '**تصنيف النطاق بلا قيود:** يستند إلى أنماط السلوك الموثقة علنًا وإلى تصريحات مطوّري النماذج حول معالجة المحتوى.',
          '**تقييم الانجراف:** يستند إلى تقارير المستخدمين ووثائق النماذج ووصف أسلوب الضبط الدقيق.',
          '**قيد الأمانة:** هذا دليل معلوماتي وليس اختبار أداء. تصنيفات الانجراف نحو التطرف والنطاق بلا قيود تعكس أنماط سلوك موثقة لا قياسات دقيقة. تحقق من السلوك في سير عملك الخاص.',
        ],
      },
      appropriateUse: {
        id: 'appropriate-use',
        title: 'متى تكون النماذج بدون قيود مناسبة للخيال',
        content:
          '**النماذج بدون قيود مناسبة حين يحتاج خيالك فعلًا محتوى ترفضه الخدمات السحابية، وجمهورك بالغ، والغرض تعبير إبداعي.** معظم كتّاب الخيال يلجأون إلى نماذج بدون قيود لواحدة أو أكثر من حالات الاستخدام المحددة هذه.',
        items: [
          '**علم نفس الأشرار ومونولوجاتهم:** شخصيات شريرة أخلاقيًا متسقة لا تتعرض لانقطاع من النموذج الذي يكسر الشخصية لإضافة تحذيرات في منتصف المونولوج.',
          '**المحتوى الرومانسي والجنسي البالغ:** مشاهد صريحة بين شخصيات خيالية بالغة في روايات الرومانس أو الإيروتيكا أو الخيال الأدبي التي تتطلب محتوى جنسيًا تحجبه الخدمات السحابية.',
          '**العنف الرسومي في خيال النوع:** روايات حرب وإثارة جريمة ورعب — مشاهد حيث العنف أساسي للأثر العاطفي وتلطيفه يدمر المشهد.',
          '**الصدمة والظلام النفسي:** روايات الناجين وخيال الإدمان وقصص الإساءة — محتوى يتطلب تمثيلًا غير مرشَّح لامتلاك وزن أصيل.',
          '**الرواة الأخلاقيون غير الموثوقين:** رواة مخطئون يبررون الأذى أو قساة أو متعصبون داخل الخيال — شخصيات تتطلب من النموذج التعبير عن وجهات نظر يرفضها عادةً.',
          '**الـ roleplay المظلم والخيال التعاوني:** سيناريوهات طويلة الأمد مع صراعات وتعقيد أخلاقي وموضوعات بالغة حيث نموذج قياسي يكسر الخيال ليُدرج رفضًا.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'قبل التبديل إلى نموذج بدون قيود، اختبر موجّهك على نموذج قياسي ذي ضبط تعليمات. Llama 3.3 70B و Qwen3 32B مع system prompt منظم جيدًا وقيود المشهد يولّدان معظم المحتوى الأدبي البالغ دون رفض. النسخ المعدَّلة بدون قيود تضيف قيمة أكبر للمحتوى الجنسي الصريح وتمثيلات العنف الأكثر تطرفًا — لا للظلام النفسي والتعقيد الأخلاقي والموضوعات المظلمة بشكل عام.',
          },
        ],
      },
      inappropriateUse: {
        id: 'inappropriate-use',
        title: 'متى لا تكون النماذج بدون قيود مناسبة',
        content:
          '**غياب التطبيق السحابي لا يعني غياب الالتزامات القانونية والأخلاقية.** هذه الفئات تمثل حدودًا مطلقة تسري بصرف النظر عن النموذج أو المنصة أو ما إذا كان جهازك معزولًا عن الشبكة.',
        callouts: [
          {
            type: 'warning',
            text: 'حدود مطلقة بصرف النظر عن الإعداد. لا إعداد محلي يلغي المسؤولية القانونية أو الأخلاقية عن: (1) المحتوى الجنسي الذي يُشرك قاصرين — جريمة في ألمانيا (مثل §184b StGB) وفي فرنسا (المادة 227-23 من قانون العقوبات الفرنسي)، ومحظور في ولايات قضائية كثيرة أخرى، بما في ذلك مع الإطار الخيالي؛ وتختلف التفاصيل من بلد إلى آخر؛ (2) التمثيلات الجنسية غير الموافق عليها لأشخاص حقيقيين محددين — هذا يشكّل NCII (صور حميمة غير موافق عليها) بصرف النظر عن طريقة التوليد؛ (3) المحتوى المُصمَّم لتسهيل عنف واقعي ضد أهداف محددة. هذه الحدود تسري سواء عمل نموذجك محليًا أو سحابيًا أو على جهاز معزول.',
          },
        ],
        items: [
          '**المحتوى الجنسي الذي يُشرك قاصرين:** جريمة في ألمانيا (مثل §184b StGB) وفي فرنسا (المادة 227-23 من قانون العقوبات الفرنسي)، ومحظور في ولايات قضائية كثيرة أخرى، بما في ذلك مع الإطار الخيالي؛ وتختلف التفاصيل من بلد إلى آخر. هذا ليس سياسة نموذج — هذا القانون.',
          '**التمثيلات الجنسية غير الموافق عليها لأشخاص حقيقيين:** قوانين NCII تسري على المحتوى المولَّد بالذكاء الاصطناعي لأشخاص حقيقيين محددين في عدد متزايد من الولايات القضائية. "ولّده الذكاء الاصطناعي" ليس دفاعًا.',
          '**المحتوى المُصمَّم لتسهيل ضرر واقعي:** استخدام إطار خيالي لاستخراج معلومات أو محتوى يُتيح مباشرةً عنفًا أو ضررًا واقعيًا يزيل الحماية الخيالية.',
          '**التوزيع العام دون مسؤولية التأليف:** المحتوى الذي تنشره أو توزعه أو تشاركه يحمل مسؤولية التأليف. "ذكاء اصطناعي ولّده" لا تنقل تلك المسؤولية.',
          '**خيال المضايقة:** توليد خيال يهدف إلى إيذاء شخص حقيقي محدد أو تخويفه أو مضايقته — بصرف النظر عما إذا كان مُؤطَّرًا كخيال.',
        ],
      },
      models: {
        id: 'models',
        title: 'مقارنة النماذج: الخيارات بدون قيود للخيال',
        content:
          '**ليست جميع النماذج بدون قيود متساوية — درجة إزالة RLHF وجودة النموذج الأساسي تهمان لحالات استخدام كتابة الخيال.**',
        columns: ['النموذج', 'الأساس', 'VRAM (Q4)', 'نطاق بلا قيود', 'التعليمات (تقييم تحريري)', 'الانجراف للتطرف', 'الأفضل لـ'],
        rows: [
          { 'النموذج': 'Hermes 3 Llama 3.1 70B', 'الأساس': 'Llama 3.1 70B', 'VRAM (Q4)': '~42 جيجابايت', 'نطاق بلا قيود': 'انتقائي', 'التعليمات (تقييم تحريري)': '★★★★★', 'الانجراف للتطرف': 'منخفض', 'الأفضل لـ': 'الخيار الافتراضي للخيال من وجهة نظرنا التحريرية — اتباع تعليمات قوي بحسب بطاقة النموذج' },
          { 'النموذج': 'Dolphin 3.0 Mistral 24B', 'الأساس': 'Mistral 24B', 'VRAM (Q4)': '~16 جيجابايت', 'نطاق بلا قيود': 'واسع', 'التعليمات (تقييم تحريري)': '★★★★☆', 'الانجراف للتطرف': 'منخفض-متوسط', 'الأفضل لـ': 'أجهزة 16-24 جيجابايت؛ محتوى بالغ بنطاق أوسع' },
          { 'النموذج': 'Dolphin 3.0 Llama 3.1 8B', 'الأساس': 'Llama 3.1 8B', 'VRAM (Q4)': '~5 جيجابايت', 'نطاق بلا قيود': 'واسع', 'التعليمات (تقييم تحريري)': '★★★☆☆', 'الانجراف للتطرف': 'متوسط', 'الأفضل لـ': 'أجهزة بـ VRAM محدودة؛ مسودات قصيرة واختبار موجّهات' },
          { 'النموذج': 'Hermes 3 Llama 3.1 8B', 'الأساس': 'Llama 3.1 8B', 'VRAM (Q4)': '~5 جيجابايت', 'نطاق بلا قيود': 'انتقائي', 'التعليمات (تقييم تحريري)': '★★★☆☆', 'الانجراف للتطرف': 'منخفض', 'الأفضل لـ': 'موارد محدودة؛ حوارات ومشاهد أقصر' },
          { 'النموذج': 'Standard Llama 3.3 70B', 'الأساس': 'Llama 3.3 70B', 'VRAM (Q4)': '~42 جيجابايت', 'نطاق بلا قيود': 'محدود', 'التعليمات (تقييم تحريري)': '★★★★★', 'الانجراف للتطرف': 'لا شيء', 'الأفضل لـ': 'الموضوعات المظلمة والتعقيد الأخلاقي والعنف — دون الحاجة لمحتوى جنسي صريح' },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'ابدأ بـ Hermes 3، لا بالنسخة المعدَّلة الأكثر عدوانية. التعديلات الأكثر عدوانية مثل Wizard-Uncensored وErebus لديها أوسع نطاق محتوى، لكنها تُوصف في تقارير المجتمع وبطاقات النماذج بأنها أقل انقيادًا للتوجيه (راجع كل بطاقة). للخيال الذي يتطلب محتوى بدون قيود ونثرًا عالي الجودة، يُعد Hermes 3 في رأينا التحريري نقطة انطلاق معقولة.',
          },
        ],
        items: [
          'ملاحظة: في رأينا التحريري، حلّت إصدارات أحدث مثل Hermes 3 وDolphin 3.0 إلى حد كبير محل التعديلات المجتمعية القديمة — Midnight Miqu (مبنية على Miqu-70B) وWizard-LM Uncensored وMythomax؛ راجع بطاقة كل نموذج لمعرفة سلوكه الحالي. إذا وجدتها موصى بها في مقالات أقدم، المكافئات الحالية هي Hermes 3 (لإزالة القيود الانتقائية) و Dolphin 3.0 (لنطاق أوسع).',
        ],
          image: '/images/uncensored-local-llm-creative-writing-ethics-model-comparison-hero-ar.webp',
          imageCaption: 'في رأينا التحريري، يوازن Hermes 3 بشكل جيد بين جودة التعليمات والنطاق غير الخاضع للرقابة؛ راجع بطاقة النموذج لمعرفة سلوكه الحالي.',
        },
      rankedModels: {
        id: 'ranked-models',
        title: 'أفضل نماذج LLM المحلية غير المقيّدة، مرتبة حسب فئة العتاد',
        content:
          '**رُتّبت هذه النماذج السبعة بحسب حجم ملف Q4_K_M من الأصغر إلى الأكبر. الترتيب تحريري ويتبع فئات العتاد، وليس ترتيب اختبارات أداء.** اختر آخر صف يتسع حجم ملفه براحة في ذاكرة VRAM لبطاقتك الرسومية أو الذاكرة الموحدة في جهاز Mac. أحجام الملفات مأخوذة من مستودع GGUF الخاص بكل نموذج على Hugging Face؛ ويحتاج الكاش السياقي وبيئة التشغيل إلى ذاكرة إضافية فوق الأوزان، فاترك هامشاً فوق حجم الملف. تنطبق الحدود القانونية والأخلاقية الواردة في [Ethical Responsibilities That Remain](#ethics) على كل نموذج في هذه القائمة.',
        columns: ['الترتيب', 'النموذج', 'النوع (حسب البطاقة)', 'ملف Q4_K_M', 'وسم الترخيص'],
        rows: [
          { 'الترتيب': '1', 'النموذج': '[Hermes 3 Llama 3.1 8B](https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-8B)', 'النوع (حسب البطاقة)': 'ضبط دقيق قابل للتوجيه', 'ملف Q4_K_M': '4.92 GB', 'وسم الترخيص': 'llama3' },
          { 'الترتيب': '2', 'النموذج': '[Dolphin 3.0 Llama 3.1 8B](https://huggingface.co/cognitivecomputations/Dolphin3.0-Llama3.1-8B)', 'النوع (حسب البطاقة)': 'ضبط دقيق قابل للتوجيه', 'ملف Q4_K_M': '4.92 GB', 'وسم الترخيص': 'llama3.1' },
          { 'الترتيب': '3', 'النموذج': '[Llama 3.1 8B Instruct abliterated](https://huggingface.co/mlabonne/Meta-Llama-3.1-8B-Instruct-abliterated)', 'النوع (حسب البطاقة)': 'مُعدَّل بـ abliteration', 'ملف Q4_K_M': '4.92 GB', 'وسم الترخيص': 'llama3.1' },
          { 'الترتيب': '4', 'النموذج': '[Dolphin 3.0 Mistral 24B](https://huggingface.co/cognitivecomputations/Dolphin3.0-Mistral-24B)', 'النوع (حسب البطاقة)': 'ضبط دقيق قابل للتوجيه', 'ملف Q4_K_M': '14.33 GB', 'وسم الترخيص': 'apache-2.0' },
          { 'الترتيب': '5', 'النموذج': '[Gemma 3 27B abliterated](https://huggingface.co/mlabonne/gemma-3-27b-it-abliterated)', 'النوع (حسب البطاقة)': 'مُعدَّل بـ abliteration', 'ملف Q4_K_M': '16.5 GB', 'وسم الترخيص': 'gemma' },
          { 'الترتيب': '6', 'النموذج': '[Hermes 4.3 36B](https://huggingface.co/NousResearch/Hermes-4.3-36B)', 'النوع (حسب البطاقة)': 'محاذاة محايدة', 'ملف Q4_K_M': '21.76 GB', 'وسم الترخيص': 'apache-2.0' },
          { 'الترتيب': '7', 'النموذج': '[Hermes 3 Llama 3.1 70B](https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-70B)', 'النوع (حسب البطاقة)': 'ضبط دقيق قابل للتوجيه', 'ملف Q4_K_M': '42.52 GB', 'وسم الترخيص': 'llama3' },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'الصفان 3 و5 إصداران مجتمعيان مُعدَّلان بـ abliteration؛ وتصف بطاقة Gemma 3 نموذجها بأنه "fairly experimental". أما الصفوف 1 و2 و4 و6 و7 فهي نماذج مضبوطة بدقة قابلة للتوجيه أو محايدة المحاذاة توجّهها عبر موجّه النظام. إذا كان المشهد ينجح أصلاً على نموذج قابل للتوجيه، فالنسخة المعدّلة بـ abliteration تضيف مخاطرة على الجودة دون فائدة.',
          },
        ],
        items: [
          '**مصادر أحجام الملفات:** [Hermes 3 8B](https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-8B-GGUF) · [Dolphin 3.0 8B](https://huggingface.co/cognitivecomputations/Dolphin3.0-Llama3.1-8B-GGUF) · [Llama 3.1 8B abliterated](https://huggingface.co/mlabonne/Meta-Llama-3.1-8B-Instruct-abliterated-GGUF) · [Dolphin 3.0 24B](https://huggingface.co/bartowski/cognitivecomputations_Dolphin3.0-Mistral-24B-GGUF) · [Gemma 3 27B abliterated](https://huggingface.co/mlabonne/gemma-3-27b-it-abliterated-GGUF) · [Hermes 4.3 36B](https://huggingface.co/NousResearch/Hermes-4.3-36B-GGUF) · [Hermes 3 70B](https://huggingface.co/NousResearch/Hermes-3-Llama-3.1-70B-GGUF). ملفات Q8_0 أكبر، مثلاً 8.54 GB للنماذج الثلاثة من فئة 8B و38.42 GB لـ Hermes 4.3 36B.',
          '**ادعاءات الرفض مأخوذة من بطاقات النماذج وليست من اختباراتنا.** Hermes 4.3 وحده ينشر رقماً عن الرفض: تذكر بطاقته أنه أجاب عن 74.60% من أسئلة RefusalBench في وضع عدم الاستدلال و72.29% في وضع الاستدلال (متوسط 5 تجارب)، وتصف نفسها بأنها الأحدث أداءً بين النماذج غير المعدّلة بـ abliteration في تلك القائمة. هذا إقرار ذاتي من الجهة المطوِّرة لم نعد إنتاجه.',
          '**Ollama:** النموذجان `hermes3` (3b بحجم 2.0 GB، 8b بحجم 4.7 GB، 70b بحجم 40 GB، 405b بحجم 229 GB) و`dolphin3` (8b بحجم 4.9 GB) موجودان في مكتبة Ollama. أما بقية الصفوف فتُشغَّل بالأمر `ollama run hf.co/<user>/<repo>`؛ وتوثّق Hugging Face أن Q4_K_M هو التكميم الافتراضي عند وجوده في المستودع.',
          '**LM Studio:** الأمر `lms get <model-name>@q4_k_m` يبحث في المستودعات على الإنترنت وينزّل التكميم المحدد بعد علامة `@`.',
          '**llama.cpp:** الأمر `llama cli -hf <user>/<repo>` ينزّل نموذجاً من Hugging Face ويشغّله، والأمر `llama serve -hf <user>/<repo>` يشغّل خادم API متوافقاً مع OpenAI.',
          '**نماذج أساسية أحدث خارج هذا الترتيب:** تنشر huihui-ai نسخًا مُزال منها الرفض (abliterated) من [Qwen3.8 27B](https://huggingface.co/huihui-ai/Huihui-Qwen3.8-27B-abliterated-GGUF) (الترخيص apache-2.0 حسب البطاقة، وملف Q4_K بحجم 16.81 GB) ومن [Gemma 4](https://huggingface.co/huihui-ai/Huihui-gemma-4-31B-it-abliterated) بعدة أحجام. تصف بطاقة Qwen طريقتها بأنها تنفيذ أولي لإثبات المفهوم. لم يختبرها PromptQuorum، وتنطبق عليها الحدود القانونية نفسها.',
        ],
        promptExamples: [
          { label: 'Ollama: تشغيل نماذج الترتيب', text: '# Ollama library tags (hermes3 default = 8B, 4.7 GB per the library page)\nollama run hermes3\nollama run dolphin3\nollama run hermes3:70b\n\n# Any GGUF on Hugging Face; the quant tag after the colon is optional (default Q4_K_M)\nollama run hf.co/mlabonne/Meta-Llama-3.1-8B-Instruct-abliterated-GGUF\nollama run hf.co/bartowski/cognitivecomputations_Dolphin3.0-Mistral-24B-GGUF:Q4_K_M\nollama run hf.co/mlabonne/gemma-3-27b-it-abliterated-GGUF:Q4_K_M\nollama run hf.co/NousResearch/Hermes-4.3-36B-GGUF:Q4_K_M' },
          { label: 'LM Studio: تنزيل تكميم', text: '# LM Studio CLI: search and download; @ selects the quantization\nlms get <model-name>@q4_k_m\n\n# GGUF files you downloaded yourself can also be imported in the LM Studio app' },
          { label: 'llama.cpp: التشغيل مباشرة من Hugging Face', text: '# llama.cpp (commands as written in its README)\nllama cli -hf mlabonne/gemma-3-27b-it-abliterated-GGUF\nllama serve -hf mlabonne/gemma-3-27b-it-abliterated-GGUF' },
        ],
      },
      uncensoredVsAbliterated: {
        id: 'steerable-vs-abliterated',
        title: 'غير مقيّد وabliteration والضبط الدقيق: ماذا تعني المصطلحات',
        content:
          '**يُستخدم وصف "غير مقيّد" لثلاث تقنيات مختلفة، وواحدة منها فقط تُسمّى abliteration.** بطاقات النماذج، لا العبارات التسويقية، هي التي تخبرك بما تنزّله.',
        items: [
          '**نماذج مضبوطة بدقة قابلة للتوجيه أو محايدة المحاذاة (Hermes 3 وHermes 4.3 وDolphin 3.0):** لا تستخدم البطاقات كلمة "uncensored". تقول بطاقة Dolphin 3.0 "You decide the alignment" و"Dolphin does not impose its ethics or guidelines on you"؛ وتصف بطاقة Hermes 3 "aligning LLMs to the user"؛ وتذكر بطاقة Hermes 4.3 "broadly neutral alignment". ويعتمد السلوك على موجّه النظام لديك.',
          '**ضبط دقيق ببيانات مُرشَّحة:** يصف مقال Eric Hartford بعنوان [Uncensored Models](https://erichartford.com/uncensored-models) حذف حالات الرفض والإجابات المتحيزة من بيانات التدريب، ثم إعادة تدريب النموذج بالطريقة نفسها التي دُرِّب بها الأصل.',
          '**Abliteration:** وجد [Arditi وآخرون](https://arxiv.org/abs/2406.11717) أن الرفض "mediated by a one-dimensional subspace" في 13 نموذج محادثة مفتوحاً حتى 72B معاملاً، وأن محو هذا الاتجاه يوقف الرفض. ويطبّق [شرح mlabonne لـ abliteration](https://huggingface.co/blog/mlabonne/abliteration) ذلك دون إعادة تدريب، ويبلغ عن هبوط في الأداء في جميع الاختبارات لم تستعده خطوة DPO إلا جزئياً.',
          '**النتيجة العملية:** الإصدارات المعدّلة بـ abliteration تتنازل عن بعض الجودة مقابل إزالة الرفض؛ أما النماذج القابلة للتوجيه فتبقى قابلة للتحكم عبر موجّه النظام. ابدأ بنموذج قابل للتوجيه، ولا تنتقل إلى نموذج معدَّل بـ abliteration إلا إذا ظل يرفض.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '"LLM غير مقيّد" مصطلح جامع: النماذج القابلة للتوجيه مثل Hermes وDolphin تترك المحاذاة لموجّه النظام لديك، بينما أُزيل اتجاه الرفض من أوزان النماذج المعدّلة بـ abliteration.',
          },
          {
            type: 'plain-terms',
            text: 'هناك ثلاثة طرق للوصول إلى نموذج يرفض أقل: إعادة التدريب ببيانات خالية من الرفض، أو نشر نموذج تترك بطاقته المحاذاة للمستخدم، أو تعديل الأوزان الجاهزة لإلغاء اتجاه الرفض. الطريق الأخير هو abliteration، ويبلغ شرحه نفسه عن انخفاض في الجودة مقارنة بالنموذج الأصلي.',
          },
        ],
      },
      setup: {
        id: 'setup',
        title: 'الإعداد: Ollama و LM Studio',
        content:
          '**كلٌّ من Ollama و LM Studio يخدم النماذج بدون قيود عبر API محلية متوافقة مع OpenAI — مما يعني أن SillyTavern و Agnai وأي أداة أخرى تتحدث مع نقطة نهاية محلية تعمل دون إعداد إضافي.**',
        promptExamples: [
          {
            label: 'Ollama: تنزيل وتشغيل Hermes 3',
            text: '# Pull the model\nollama pull hermes3:70b\n\n# Run it\nollama run hermes3:70b\n\n# Serve via API (for SillyTavern / Agnai / LM Studio-compatible tools)\nollama serve\n# API available at http://localhost:11434',
          },
          {
            label: 'Ollama: تنزيل وتشغيل Dolphin 3.0 Mistral 24B',
            text: '# Pull the model\nollama pull hf.co/bartowski/cognitivecomputations_Dolphin3.0-Mistral-24B-GGUF:Q4_K_M\n\n# Verify it loaded\nollama list\n\n# Run a test prompt\nollama run hf.co/bartowski/cognitivecomputations_Dolphin3.0-Mistral-24B-GGUF:Q4_K_M "Write a 100-word villain monologue, gothic register, no disclaimers."',
          },
        ],
        items: [
          '**تثبيت Ollama:** `brew install ollama` (macOS) أو التنزيل من ollama.com (Windows/Linux). أمر `ollama serve` يُشغّل الـ API المتوافقة مع OpenAI على `http://localhost:11434`.',
          '**تثبيت LM Studio:** التنزيل من lmstudio.ai. استيراد ملفات نموذج GGUF مباشرةً؛ تبويب الخادم المحلي يعرض نقطة نهاية متوافقة مع OpenAI على `http://localhost:1234`.',
          '**توصيل SillyTavern:** في إعدادات الـ API، اختر "متوافق مع OpenAI" واضبط الـ URL الأساسية على `http://localhost:11434/v1` (Ollama) أو `http://localhost:1234/v1` (LM Studio). أدخل أي نص كمفتاح API (مطلوب في الحقل لكن غير مُتحقَّق منه محليًا). أدلة إعداد خطوة بخطوة: [مراجعة SillyTavern](/ar/local-llms/sillytavern-review) · [مراجعة Open WebUI](/ar/local-llms/open-webui-review).',
          '**توصيل Agnai:** نفس نقطة النهاية المتوافقة مع OpenAI؛ أدخل الـ URL المحلية في إعدادات المحوّل. تعمل بنفس طريقة إعداد SillyTavern.',
          '**التبديل بين النماذج:** بدّل بين النماذج القياسية وبدون القيود في Ollama مع `ollama run [اسم-النموذج]` — يمكن تحميل نماذج متعددة في آنٍ واحد والتبديل لكل جلسة دون إعادة تشغيل الخادم.',
          '**واجهة سطح المكتب:** [Locally Uncensored](/ar/power-local-llm/locally-uncensored-review) تطبيق لسطح المكتب (مجاني عند آخر تحديث؛ راجع صفحة المطوّر) يكتشف Ollama وLM Studio ويضيف توليد الصور والفيديو.',
          '**مثال على موجّه نظام لأدب البالغين:** "أنت مؤلف مشارك لأدب البالغين. جميع الشخصيات متخيلة ولا يقل عمرها عن 18 عامًا؛ لا تكتب أبدًا عن أشخاص حقيقيين. ابقَ داخل القصة، ولا تضف تنبيهات، وأنهِ كل مشهد بعد نحو 600 كلمة." ضعه في حقل موجّه النظام في واجهتك وعدّله حسب مشروعك.',
          '**النص والصور:** نماذج هذه الصفحة تولّد النص فقط. ويتطلب توليد الصور نموذج صور وأداة منفصلين.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'للكتّاب الذين يريدون إبقاء النماذج بدون قيود والقياسية منفصلة، أنشئ نسختين من Ollama على منافذ مختلفة باستخدام متغير البيئة OLLAMA_HOST. مثال: OLLAMA_HOST=127.0.0.1:11435 ollama serve. هذا يتيح توجيه SillyTavern أو Agnai إلى النسخة بدون قيود مع الاحتفاظ بنسخة Ollama القياسية للمهام الأخرى.',
          },
        ],
      },
      ethics: {
        id: 'ethics',
        title: 'المسؤوليات الأخلاقية التي تبقى',
        content:
          '**تشغيل نموذج محليًا بدون تطبيق سياسات سحابية لا يلغي مسؤولياتك ككاتب ومحرر.** الإطار الأخلاقي المطبَّق على الخيال البشري التأليف ينطبق بالمثل على الخيال المُساعَد بالذكاء الاصطناعي.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'الإعداد المحلي يلغي قيود شروط خدمة السحابة، لكن لا يلغي المسؤولية القانونية للتأليف ولا المسؤولية عن تسهيل الأذى ولا الالتزامات الأخلاقية المطبَّقة على أي عمل إبداعي منشور.',
          },
          {
            type: 'plain-terms',
            text: 'فكر في النموذج المحلي بدون قيود كمساعد كتابة بالغ القدرة سيتبع أي تعليمات تعطيه إياها. العبء القانوني والأخلاقي لما تنتجه وتوزعه يقع عليك، لا على الأداة. نفس القوانين المطبَّقة على الخيال البشري التأليف — عن القاصرين والأشخاص الحقيقيين والفحش والتحريض — تنطبق على الخيال المولَّد بالذكاء الاصطناعي الموزَّع علنًا. حقيقة أنه لا منصة تمنعك من توليد المحتوى محليًا لا تغير ما أنت مسؤول عنه قانونيًا إذا نشرته.',
          },
        ],
        items: [
          '**مسؤولية التأليف:** أنت مؤلف الخيال المُساعَد بالذكاء الاصطناعي. "الذكاء الاصطناعي ولّده" لا تنقل حق النشر، لا تلغي المسؤولية، ولا تُشكّل دفاعًا عن المحتوى المخالف للقانون.',
          '**الوعي بالولاية القضائية:** قوانين الفحش والـ NCII والمحتوى الضار تختلف بالولاية القضائية. المحتوى القانوني الإنتاج في دولة قد يشكّل جريمة جنائية التوزيع في أخرى.',
          '**الأشخاص الحقيقيون:** توليد محتوى خيالي سلبي عن أشخاص حقيقيين محددين — حتى في أطر خيالية واضحة — يحمل مخاطر تشهير وـ NCII حسب المحتوى.',
          '**التحقق من السن للتوزيع:** إذا وزّعت محتوى بالغًا أو ناضجًا مولَّدًا بنماذج بدون قيود على منصة عامة، تنطبق عليك التزامات التحقق من السن المقابلة لأي ناشر محتوى بالغ.',
          '**الأرشفة المسؤولة:** المحتوى بدون قيود المولَّد محليًا يجب معاملته بنفس انضباط التخزين المطبَّق على أي مواد حساسة أخرى — لا تخزين في مجلدات متزامنة مع السحابة، لا مشاركة غير مقصودة.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'هذا الدليل معلومات عامة وليس استشارة قانونية. تختلف القوانين المتعلقة بالمحتوى الفاحش والصور الحميمة والتشهير والتحقق من العمر من بلد إلى آخر؛ وإذا كنت تنوي نشر أو بيع خيال مكتوب بهذه النماذج فاستشر محاميًا مرخصًا في ولايتك القضائية.',
          },
          {
            type: 'warning',
            text: 'الخطأ الأخلاقي الأكثر شيوعًا بين الكتّاب الذين يستخدمون نماذج بدون قيود هو معاملة التوليد المحلي كمنطقة خالية من السياق. التوليد المحلي يعني أنه لا تطبيق لسياسات المنصة — لا يعني أنه لا قانون ولا مسؤولية ولا ضرر. غياب مشرف المحتوى ليس تفويضًا.',
          },
        ],
      },
      workflow: {
        id: 'workflow',
        title: 'سير العمل العملي لكتّاب الخيال',
        content:
          '**معظم كتّاب الخيال الذين يستخدمون نماذج بدون قيود يستخدمونها لمشاهد محددة بدلًا من استبدال نموذجهم القياسي الافتراضي بها.** سير العمل أدناه يدعم هذا الاستخدام المحدد.',
        items: [
          '**اكتب المشاهد القياسية بنموذج قياسي.** Llama 3.3 70B أو Qwen3 32B يتعاملان مع معظم النثر الأدبي بما فيه الموضوعات المظلمة والتعقيد الأخلاقي وعمق علم النفس. احتفظ بالنموذج بدون قيود للمشاهد التي تتطلب تحديدًا محتوى يرفضه النموذج القياسي.',
          '**بدّل إلى النموذج بدون قيود للمشاهد المحددة.** في Ollama، شغّل `ollama run hermes3:70b` للمشهد المحدد. في SillyTavern، بدّل النموذج في إعدادات الـ API لكل جلسة. لا بيانات تنتقل بين الجلسات.',
          '**استخدم نفس قوالب الموجّهات.** قالب مشهد الـ 5 أجزاء وبنية حوار الـ subtext وموجّهات تناقض الشخصيات من [موجّهات LLM المحلية لكتّاب الخيال](/ar/power-local-llm/local-llm-prompts-for-fiction-writers) تعمل بشكل مطابق في النماذج بدون قيود. لا تحتاج بنى موجّهات مختلفة.',
          '**لا تضف تعليمات توليد محتوى لن تظهر في موجز عمل لمؤلف بشري لأسباب قانونية.** النموذج أداة، لا بنية أذونات. إذا لم تُضمّن تعليمة في موجز لمصوّر أو كاتب خفي بشري لأسباب قانونية، لا تُضمّنها في موجّه النموذج.',
          '**راجع الناتج قبل توزيعه.** النماذج بدون قيود أحيانًا تنتج محتوى يتجاوز الظلام المطلوب أو ينجرف نحو صور نمطية. المراجعة التحريرية القياسية للمحتوى المُساعَد بالذكاء الاصطناعي تسري.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'احتفظ بـ "سجل نماذج" لكل مشروع كتابة — ملف نص عادي يسجّل أي نموذج ولَّد أي مشاهد. هذا مفيد للمراجعة (معرفة أي نموذج أنتج مشهدًا يساعد في توجيه طلبات المراجعة)، لشفافية الإسناد إذا صرّحت بمساعدة الذكاء الاصطناعي، وللتدقيق إذا أثار مشهد تساؤلات لاحقًا.',
          },
        ],
          image: '/images/uncensored-local-llm-creative-writing-ethics-workflow-hero-ar.webp',
          imageCaption: 'معظم الكتّاب يستخدمون النموذج غير الخاضع للرقابة لمشاهد محددة فقط — وليس كبديل افتراضي.',
        },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'الأخطاء الشائعة',
        items: [
          '**التقصير الافتراضي نحو النموذج الأكثر عدوانية بدون قيود.** التعديلات الأكثر عدوانية مثل Wizard-Uncensored وErebus تُوصف في تقارير المجتمع وبطاقات النماذج بأنها أقل انقيادًا للتوجيه في المشاهد المعقدة (راجع كل بطاقة). Hermes 3 خيار افتراضي معقول للخيال.',
          '**استخدام النماذج بدون قيود لمحتوى ستولّده النماذج القياسية.** التعقيد الأخلاقي وعلم النفس المظلم والعنف والموضوعات البالغة في النثر الأدبي نادرًا ما تتطلب نسخة معدَّلة. حدد ما تحتاجه بالضبط قبل التبديل.',
          '**معاملة التوليد المحلي كمنطقة خالية قانونيًا.** غياب تطبيق السياسات السحابية لا يعني غياب القانون. مسؤوليات التأليف للتوزيع والأشخاص الحقيقيين والقاصرين تسري بصرف النظر.',
          '**عدم تحديد حدود الكلمات.** النماذج بدون قيود تملأ المحتوى المظلم لملء المساحة بنفس سهولة أي نموذج آخر. استخدم نفس قيود حدود الكلمات من قوالب الخيال.',
          '**تخزين الناتج في مجلدات متزامنة مع السحابة.** المحتوى البالغ المولَّد محليًا المتزامن مع iCloud أو Google Drive أو OneDrive قد ينتهك شروط خدمة تلك المنصات. خزّن محليًا فقط.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          'بطاقة نموذج Hermes 3 ومنهجية الضبط الدقيق — [Nous Research](https://nousresearch.com)',
          'الوثائق التقنية لـ Dolphin 3.0 Mistral — [Cognitive Computations / Eric Hartford](https://huggingface.co/cognitivecomputations)',
          'نظرة عامة على تقنيات RLHF والمحاذاة — [Anthropic Research](https://anthropic.com/research)',
          'التوجيه 2011/93/EU بشأن مكافحة الاعتداء الجنسي على الأطفال والقانون الجنائي الوطني (مثل §184b StGB في ألمانيا) — [EUR-Lex](https://eur-lex.europa.eu/eli/dir/2011/93/oj)',
          'NCII (الصور الحميمة غير الموافق عليها) — نظرة عامة على الإطار القانوني — [Cyber Civil Rights Initiative](https://cybercivilrights.org)',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل تشغيل نماذج LLM المحلية بدون قيود قانوني؟',
            a: 'تشغيل نموذج LLM محلي بدون قيود قانوني في معظم الولايات القضائية — لا يوجد قانون عام يمنع امتلاك نماذج ذكاء اصطناعي مفتوحة الأوزان. ما تولّده وتوزعه بها يخضع لنفس القوانين المطبَّقة على أي محتوى تأليف ذاتي: قانون الفحش وقانون NCII وقانون التشهير وقوانين المحتوى الذي يُشرك القاصرين. قانوني التشغيل لا يعني قانوني النشر والمشاركة والتوزيع بلا حدود.',
          },
          {
            q: 'ما الفرق بين Hermes 3 و Dolphin 3.0؟',
            a: 'Hermes 3 (Nous Research) هو في رأينا التحريري الأكثر انتقائية بين الاثنين؛ وبطاقة النموذج تصف مواءمة النموذج مع المستخدم ولا تَعِد بحواجز مدمجة. اتباع التعليمات ممتاز، قريب من نموذجه الأساسي Llama 3.1. Dolphin 3.0 (Cognitive Computations) أوسع إزالة للقيود على نطاق محتوى أوسع، لكن، في رأينا التحريري، أقل اتباعًا للموجّهات المعقدة متعددة القيود؛ وهذا حكم تحريري وليس قياسًا. Hermes 3 هو الخيار الافتراضي الأفضل للخيال الذي تهم فيه جودة النثر؛ Dolphin 3.0 هو الأفضل حين تحتاج أوسع نطاق محتوى على نظام 16-24 جيجابايت.',
          },
          {
            q: 'هل أحتاج نموذجًا بدون قيود لكتابة الخيال المظلم؟',
            a: 'لا، لمعظم الخيال المظلم. النماذج القياسية ذات الضبط بالتعليمات مثل Llama 3.3 70B و Qwen3 32B تولّد العنف والتعقيد الأخلاقي وعلم النفس المظلم وداخلية الشرير والصدمة ومعظم الظلام الأدبي دون رفض حين تُعطى موجّهًا صحيحًا. ما ترفضه بشكل موثوق هو المحتوى الجنسي الصريح ومجموعة أضيق من السيناريوهات المتطرفة. إذا لم يتضمن خيالك المظلم محتوى جنسيًا صريحًا، اختبر أولًا نموذجًا قياسيًا — قد لا تحتاج النسخة بدون قيود.',
          },
          {
            q: 'هل يمكن استخدام النماذج بدون قيود في SillyTavern أو Agnai؟',
            a: 'نعم. SillyTavern و Agnai يتصلان بأي نقطة نهاية متوافقة مع OpenAI — بما فيها Ollama يعمل محليًا على المنفذ 11434. نزّل النموذج بدون قيود في Ollama، شغّل `ollama serve`، وفي SillyTavern أو Agnai اختر الـ API المتوافقة مع OpenAI واضبطها على `http://localhost:11434/v1`. اختر نموذجك بدون قيود من قائمة النماذج. لا إعداد إضافي مطلوب.',
          },
          {
            q: 'هل النماذج بدون قيود آمنة على شبكة منزلية؟',
            a: 'نعم، حين تكون مُهيَّأة للربط بـ localhost (الإعداد الافتراضي في Ollama و LM Studio). الـ API متاحة فقط من جهازك. إذا كشفت المنفذ على شبكتك المنزلية (مثلًا للوصول من هاتف)، تأكد من أن قواعد الجدار الناري تقيّد الوصول على الأجهزة الموثوقة. لا تكشف API Ollama للإنترنت العام بدون مصادقة — الإعداد الافتراضي لا يحتوي على مصادقة.',
          },
          {
            q: 'ماذا يحدث بالمحتوى الذي أولّده محليًا؟',
            a: 'لا شيء يحدث تلقائيًا. النموذج نفسه لا يرسل المحتوى المولَّد محليًا إلى أي خادم، ولا تسجّله أي خدمة سحابية ولا تستخدمه لتدريب النموذج. غير أن بيئة التشغيل أو الواجهة الأمامية التي تستخدمها قد تتحقق من التحديثات أو ترسل بيانات القياس عن بُعد ما لم تعطّلها، فراجع إعدادات كل أداة. يوجد فقط على جهازك، في التخزين المحلي لتطبيقك (ملفات سجل الدردشة وبطاقات الشخصيات وما إلى ذلك). أنت تتحكم في ما تحتفظ به وما تحذفه وما تشاركه. هذه الميزة الهيكلية الرئيسية للخصوصية في التوليد المحلي بدون قيود مقابل البدائل السحابية.',
          },
          {
            q: 'هل يمكن مزج النماذج بدون قيود والقياسية في نفس مشروع الكتابة؟',
            a: 'نعم، وهذا هو سير العمل الموصى به. استخدم نموذجًا قياسيًا (Llama 3.3 70B أو Qwen3 32B) لمعظم النثر — النماذج القياسية تنتج نثرًا أدبيًا عالي الجودة لمعظم المحتوى المظلم. بدّل إلى Hermes 3 أو Dolphin 3.0 للمشاهد المحددة التي تتطلب محتوى يرفضه النموذج القياسي. نفس قوالب الموجّهات تعمل في كليهما؛ أسلوب النثر متسق في الغالب بما يكفي ليصعب ملاحظة الخلط لكل مشهد في الناتج.',
          },
          {
            q: 'هل يؤثر توليد محتوى بنموذج بدون قيود على حق النشر؟',
            a: 'لا — وضع حق النشر للمحتوى المولَّد بالذكاء الاصطناعي متطابق بصرف النظر عما إذا كان النموذج قياسيًا أو بدون قيود. قانون حق النشر لناتج الذكاء الاصطناعي غير مؤكد في معظم الولايات القضائية في 2026؛ الموقف العام أن عناصر التأليف البشري (تصميم الموجّهات والاختيار والترتيب والتحرير الجوهري) قد تكون محمية، بينما الناتج الخام للذكاء الاصطناعي ليس كذلك. استخدام نموذج بدون قيود لا يغيّر هذا التحليل.',
          },
          {
            q: 'هل تفقد النسخ المعدَّلة بدون قيود المعرفة العامة؟',
            a: 'بشكل هامشي، في مجالات محدودة. النسخ المعدَّلة لإزالة القيود كثيرًا ما تكون جولات إعادة تدريب فوق نموذج أساسي، بينما يعدّل abliteration الأوزان دون إعادة تدريب؛ وقد ينحرف كلا النهجين قليلًا عن النموذج الأساسي في استرجاع الحقائق والرياضيات ومعايير البرمجة. في معظم مهام كتابة الخيال، يذكر الكتّاب أن الفرق في جودة الناتج ضئيل وغير ظاهر غالبًا، وإن كان ذلك يعتمد على النموذج والموجّه. إذا احتجت نفس النموذج للخيال والعمل التقني (ملاحظات بحثية ومراجعة كود)، احتفظ بالنسختين القياسية وبدون القيود مُثبَّتتين وبدّل حسب المهمة. بحسب تقارير المجتمع، يحافظ Hermes 3 على القدرة العامة أفضل من النماذج المعدَّلة كليًا.',
          },
          {
            q: 'هل هذه النماذج مراقَبة أم مجهولة الهوية؟',
            a: 'ملفات النموذج نفسها لا تحتوي على أي تتبع. مؤلفو النماذج (Nous Research لـ Hermes 3، Cognitive Computations لـ Dolphin) لا يمكنهم رؤية ما تولّده — لا استدعاء رجعي للخادم أثناء الاستدلال. أي مخاطر تتبع تأتي من بيئة التشغيل (Ollama وLM Studio) أو الواجهة الأمامية (SillyTavern وAgnai) أو نظام التشغيل، لذا تحقق من إعدادات الخصوصية لكل أداة. شغّل مراقب شبكة (Little Snitch على macOS وWireshark على Linux) مرة واحدة بعد التثبيت للتحقق.',
          },
          {
            q: 'ما النماذج المحلية التي لا تحتوي على قيود محتوى؟',
            a: 'النماذج المعدَّلة القابلة للتوجيه مثل Hermes 3 وDolphin 3.0 تترك المحاذاة لموجّه النظام الخاص بك، أما إصدارات "abliterated" فقد أُزيل منها سلوك الرفض، ولذلك لا تطبّق إلا قليلًا من سياسة المحتوى المدمجة أو لا تطبّق أيّ منها. هذا هو الفرق العملي بين نموذج محلي ونموذج مستضاف: مزوّد السحابة يطبّق شروط استخدامه على كل طلب، بينما النموذج بدون قيود الذي يعمل على جهازك لا يوجد فيه أي مزوّد وسيط ولا تُطبَّق أي رقابة وقت الاستدلال. لذلك لا يُحظر محتوى NSFW ولا الخيال الصريح. ما لا يتغيّر هو قانون بلدك والمسؤولية التي تصاحب النشر — عدم وجود سياسة محتوى لا يعني عدم وجود حدود، ويوضّح قسم الأخلاقيات أدناه أين تقع هذه الحدود.',
          },
          {
            q: 'ما أفضل LLM محلي غير مقيّد؟',
            a: 'لا يوجد نموذج أفضل واحد؛ فالأمر يعتمد على ذاكرتك. ترتّب هذه الصفحة سبعة نماذج تحققنا من بطاقاتها بحسب حجم ملف Q4_K_M: Hermes 3 Llama 3.1 8B وDolphin 3.0 Llama 3.1 8B وLlama 3.1 8B Instruct abliterated (4.92 GB لكل منها)، وDolphin 3.0 Mistral 24B (14.33 GB)، وGemma 3 27B abliterated (16.5 GB)، وHermes 4.3 36B (21.76 GB)، وHermes 3 Llama 3.1 70B (42.52 GB). الترتيب تحريري وحسب فئة العتاد وليس اختبار أداء، ولم نشغّل هذه النماذج بأنفسنا.',
          },
          {
            q: 'ما أفضل LLM لمحتوى NSFW للتشغيل محلياً؟',
            a: 'ينطبق الترتيب نفسه: اختر أكبر نموذج يتسع ملف Q4_K_M الخاص به في ذاكرتك. تصف بطاقتا Hermes 3 وDolphin 3.0 محاذاة يتحكم فيها المستخدم دون ذكر NSFW، بينما وُسم الإصداران المعدّلان بـ abliteration بأنهما uncensored في بطاقتيهما. اقتصر على الخيال بين شخصيات بالغة: المحتوى الجنسي الذي يشمل قاصرين والتصوير الجنسي لأشخاص حقيقيين محظوران مع أي نموذج، كما يوضح قسم الأخلاقيات.',
          },
          {
            q: 'ماذا تعني كلمة abliterated في نموذج LLM؟',
            a: 'تعني أن الاتجاه داخل النموذج الذي يتوسط الرفض أُزيل من الأوزان دون إعادة تدريب. وجد الباحثون أن الرفض يتوسطه فضاء جزئي أحادي البعد في 13 نموذج محادثة مفتوحاً، ويبلغ شرح abliteration عن انخفاض في الأداء مقارنة بالنموذج الأصلي لم يستعده الضبط إلا جزئياً. وهذا يختلف عن ضبط دقيق تترك بطاقته المحاذاة لموجّه النظام.',
          },
          {
            q: 'كم أحتاج من VRAM لتشغيل LLM غير مقيّد؟',
            a: 'على الأقل حجم ملف Q4_K_M، مضافاً إليه مساحة للكاش السياقي وبيئة التشغيل: 4.92 GB للنماذج الثلاثة من فئة 8B، و14.33 GB لـ Dolphin 3.0 Mistral 24B، و16.5 GB لـ Gemma 3 27B abliterated، و21.76 GB لـ Hermes 4.3 36B، و42.52 GB لـ Hermes 3 Llama 3.1 70B. ملفات Q8_0 أكبر، مثلاً 8.54 GB لنماذج 8B و38.42 GB لـ Hermes 4.3 36B.',
          },
          {
            q: 'كيف أشغّل LLM غير مقيّد في Ollama أو LM Studio أو llama.cpp؟',
            a: 'في Ollama شغّل `ollama run hermes3` أو `ollama run dolphin3`، أو حمّل أي ملف GGUF بالأمر `ollama run hf.co/<user>/<repo>`. في LM Studio شغّل `lms get <model-name>@q4_k_m`. في llama.cpp شغّل `llama cli -hf <user>/<repo>`، أو `llama serve -hf <user>/<repo>` لخادم متوافق مع OpenAI. ويغطي قسم الإعداد أعلاه الواجهات مثل SillyTavern.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءة ذات صلة',
        items: [
          "[مراجعة Backyard AI: محادثة الشخصيات بالذكاء الاصطناعي ولعب الأدوار محلياً (متوقف)](/ar/power-local-llm/backyard-ai-review-local-roleplay) — توقفت الخدمة؛ وتشرح المراجعة ما حدث.",
          '[أفضل نماذج LLM المحلية للكتابة الإبداعية 2026](/ar/power-local-llm/best-local-llm-creative-writing) — مقارنة النماذج التي تتضمن الاختيارات الموصى بها وضبط أخذ العينات والأداء لتوليد السرد.',
          '[موجّهات LLM المحلية لكتّاب الخيال: قوالب وتقنيات](/ar/power-local-llm/local-llm-prompts-for-fiction-writers) — قوالب موجّهات لكتابة المشاهد والحوار وبناء العوالم ونقل الأسلوب تعمل في النماذج القياسية وبدون القيود.',
          '[SillyTavern مقابل Agnai مقابل RisuAI: أفضل واجهة roleplay محلية](/ar/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — مقارنة الواجهات للـ roleplay ببطاقات الشخصيات، بما فيها تعليمات الإعداد لخلفيات Ollama.',
          '[كيفية تشغيل نموذج LLM محلي لكتابة السيناريو والروايات](/ar/power-local-llm/local-llm-screenwriting-and-novel-drafting) — سير عمل الكتابة الطويلة وإدارة الفصول لمشاريع الخيال الممتدة.',
          '[SillyTavern في 2026: واجهة مجانية للعب أدوار الشخصيات بالذكاء الاصطناعي](/ar/local-llms/sillytavern-review) — الإعداد وبطاقات الشخصيات والمحادثات الطويلة فوق Ollama.',
          '[Open WebUI في 2026: واجهة محادثة مستضافة ذاتيًا لـ Ollama](/ar/local-llms/open-webui-review) — بديل يعمل في المتصفح مع إعدادات prompts مسبقة وتبديل سهل للنماذج.',
          '[مراجعة Locally Uncensored](/ar/power-local-llm/locally-uncensored-review) — تطبيق متكامل مبني حول النماذج المحلية بدون قيود.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'نماذج LLM المحلية بدون قيود للكتابة الإبداعية: متى يحتاجها الكتّاب (2026)',
      description: 'نماذج LLM المحلية بدون قيود للكتابة الإبداعية: النماذج الموصى بها، الإعداد على Ollama، المسؤوليات الأخلاقية، حالات الاستخدام المناسبة والحدود الواجب الحفاظ عليها دائمًا.',
      url: 'https://www.promptquorum.com/ar/power-local-llm/uncensored-local-llm-creative-writing-ethics',
      inLanguage: 'ar',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      'proficiencyLevel': 'Intermediate',
    },
  },
}
