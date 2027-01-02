// Slug: best-local-llms-for-creative-writing
// Refreshed 2026-12-18 (page-updater run). Editorial ranking from model cards, the Ollama library and public leaderboards; no PromptQuorum scored test.

import type { Language } from "@/lib/blog/blogContent";

import type { LLMArticle } from "@/lib/local-llms/types";

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-18',
    last_full_refresh: '2026-12-18',
    designSkin: 'hub',
    theme: 'Best Models',
    title: 'Best Local LLMs for Creative Writing in 2026: Fiction, Poetry and Long-Form Picks by VRAM',
    seoTitle: 'Best Local LLMs for Creative Writing 2026: Picks by VRAM',
    intro: 'Gemma 4 31B and Qwen3.8-27B are the two local models to start with for creative writing: both fit one 24 GB GPU. This guide ranks open-weight models for fiction, poetry and long-form writing by memory tier (8, 12, 16, 24 and 48 GB), with Ollama tags, licences and a clear statement of what the ranking is based on.',
    metaDescription: 'Best local AI models for creative writing in 2026: Gemma 4 31B and Qwen3.8-27B on 24 GB, picks for 8 to 48 GB, Ollama tags, editing and non-English tips.',
    twitterDescription: 'Best local LLMs for creative writing in 2026 by VRAM tier: Gemma 4 31B, Qwen3.8-27B, Gemma 4 12B, Llama 3.3 70B. Licences and Ollama tags included.',
    heroImage: '/images/best-local-llms-for-creative-writing-hero-en.webp',
    publishDate: '2026-04-04',
    leadAnswerBlock: '**Gemma 4 31B and Qwen3.8-27B are the two local LLMs to start with for creative writing; both fit one 24 GB GPU.** Gemma 4 31B is the prose pick, Qwen3.8-27B the long-project pick. Smaller tiers are below. Editorial ranking from model cards and public leaderboards, not a PromptQuorum test.',
    audience: 'Beginners running their first local LLM on consumer hardware',
    dateModified: '2026-12-18',
    readTime: '9 min read',
    educationalLevel: 'Beginner',
    primaryTerm: 'local LLM creative writing',
    targetKeywords: [
      'best local llm for creative writing',
      'best local llm for writing',
      'best llm for creative writing',
      'best local llm for story writing',
      'best open source models for poetry',
      'best ollama model for creative writing',
      'best local ai model for creative writing',
      'best local ai model for writing',
      'best local model for writing',
      'local llm for editing and rewriting',
    ],
    current_models_mentioned: [
      'Gemma 4 31B',
      'Qwen3.8-27B',
      'Gemma 4 26B A4B',
      'Gemma 4 12B',
      'Qwen3.5 9B',
      'Mistral Small 3 24B',
      'Llama 3.3 70B',
      'Hermes 4.3 36B',
      'Fimbulvetr-11B-v2',
      'Midnight-Rose-70B',
    ],
    current_benchmarks_used: [
      'EQ-Bench Creative Writing v3',
    ],
    current_hardware_mentioned: [
      '8 GB GPU',
      '12 GB GPU',
      '16 GB GPU',
      '24 GB GPU',
      '32 GB Mac',
      '48 GB GPU',
      '64 GB Mac',
    ],
    toc: [
      {
        label: 'Key Takeaways',
        anchor: '#key-takeaways',
      },
      {
        label: 'How This Ranking Is Made',
        anchor: '#ranking-basis',
      },
      {
        label: 'Best Model by Memory Tier',
        anchor: '#best-by-memory',
      },
      {
        label: '#1 Gemma 4 31B',
        anchor: '#gemma-4-31b',
      },
      {
        label: '#2 Qwen3.8-27B',
        anchor: '#qwen3-8-27b',
      },
      {
        label: '#3 Picks for 8, 12 and 16 GB',
        anchor: '#smaller-tiers',
      },
      {
        label: '#4 Llama 3.3 70B',
        anchor: '#llama-3-3-70b',
      },
      {
        label: '#5 Community and Low-Refusal Models',
        anchor: '#community-models',
      },
      {
        label: 'Local vs Cloud Models',
        anchor: '#cloud-vs-local',
      },
      {
        label: 'Best Models by Writing Job',
        anchor: '#writing-jobs',
      },
      {
        label: 'Writing in Languages Other Than English',
        anchor: '#other-languages',
      },
      {
        label: 'Settings and Prompts',
        anchor: '#prompting-settings',
      },
      {
        label: 'Context Window and Memory',
        anchor: '#context-memory',
      },
      {
        label: 'Save Settings in a Modelfile',
        anchor: '#modelfile-setup',
      },
      {
        label: 'Best Models for Poetry',
        anchor: '#poetry-writing',
      },
      {
        label: 'Bad Prompt vs Good Prompt',
        anchor: '#prompt-examples',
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
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Gemma 4 31B (prose) and Qwen3.8-27B (long projects) are the best local starting points for creative writing on one 24 GB GPU; use Qwen3.5 9B, Gemma 4 12B or Llama 3.3 70B on other memory tiers.',
          },
          {
            type: 'plain-terms',
            text: 'Pick the biggest model that fits your memory with room left for context. On a 24 GB card that is Gemma 4 31B for prose or Qwen3.8-27B for long projects. Creative writing has no single right answer, so test two candidates on your own scenes and keep the voice you prefer.',
          },
        ],
        items: [
          '**Gemma 4 31B is the prose pick for 24 GB.** About 19–20 GB, 256K context, Apache 2.0, and the higher rubric score of the two 24 GB picks on EQ-Bench Creative Writing v3 (13.60 against 12.96); Qwen3.8-27B is ahead on Elo (1670 against 1369).',
          '**Qwen3.8-27B is the long-project pick.** 18–19 GB on Ollama, 256K context, Apache 2.0, and 1670 Elo on EQ-Bench Creative Writing v3. Its model card does not mention creative writing, so test its voice on your own scenes.',
          '**Match the model to your memory first.** 8 GB: Qwen3.5 9B. 12–16 GB: Gemma 4 12B. 24 GB: Gemma 4 31B or Qwen3.8-27B. 48 GB or more: Llama 3.3 70B.',
          '**Older community models are no longer the default.** Fimbulvetr-11B (CC BY-NC 4.0, non-commercial) and Midnight-Rose-70B (a Llama 2 merge) predate the models above; use them only if you prefer their voice.',
          '**Sample for prose, not for code.** Start at temperature 0.9–1.1 (an editorial range; Google lists 1.0 for Gemma 4) and switch thinking mode off.',
          '**Raise Ollama\'s context length for long scenes.** Below 24 GiB of VRAM, Ollama starts with a 4K-token window, so a model can lose the start of a scene; set a larger window, keep a short story summary, and see the settings sections below.',
          '**The top of the leaderboard is out of reach for home hardware.** On EQ-Bench Creative Writing v3, GPT-6 Astra (closed) scores 2175 Elo and the open-weight Kimi K3.1-Pro 2170; both picks for 24 GB score far lower. Local models win on privacy, cost and control.',
        ],
      },
      rankingBasis: {
        id: 'ranking-basis',
        title: 'How This Ranking Is Made (and What It Is Not)',
        content: [
          '**This is an editorial ranking compiled from model cards, the Ollama library and public leaderboards. PromptQuorum did not run a new scored writing test for it.** Creative writing has no single right answer, so benchmarks measure it imperfectly and leaderboards disagree.',
        ],
        items: [
          '**Sizes and context:** read from the Ollama library pages for [Gemma 4](https://ollama.com/library/gemma4), [Qwen3.8](https://ollama.com/library/qwen3.8), [Qwen3.5](https://ollama.com/library/qwen3.5), [Mistral Small](https://ollama.com/library/mistral-small) and [Llama 3.3](https://ollama.com/library/llama3.3). Sizes are the download sizes of the default 4-bit builds; context memory is extra.',
          '**Licences and sampling defaults:** read from the Hugging Face model cards listed under Sources.',
          '**Creative-writing scores:** [EQ-Bench Creative Writing v3](https://eqbench.com/creative_writing.html), an LLM-judged benchmark that reports an Elo ranking and a separate rubric score, which can order two models differently. All scores on this page come from that one list.',
          '**"Best for" labels** are editorial recommendations built on these sources, not measured results.',
          '**Test any pick yourself with four prompts:** continue a scene for 500 words (tone and voice), write a paragraph in a named author\'s style (does the style shift?), write a 1,000-word story with a twist ending (setup and payoff), and write a two-character dialogue (are the voices distinct?).',
          'For frontends, worldbuilding and low-refusal models in more depth, see the [extended creative writing guide](/power-local-llm/best-local-llm-creative-writing).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Treat every pick as a starting hypothesis: run the same three scenes through two candidates and keep the one whose voice you prefer.',
          },
        ],
      },
      bestByMemory: {
        id: 'best-by-memory',
        title: 'Best Local AI Model for Creative Writing by Memory Tier',
        content: [
          '**Pick by memory first: the model has to fit with room left for context.** Sizes are Ollama download sizes at the default 4-bit quantization; context memory (the KV cache) is extra, roughly 2–6 GB for long scenes (estimate).',
        ],
        columns: [
          'Your memory',
          'Model (Ollama tag)',
          'Weights',
          'Context',
        ],
        rows: [
          {
            'Your memory': '8 GB GPU',
            'Model (Ollama tag)': 'Qwen3.5 9B (qwen3.5:9b)',
            Weights: '6.6–7.6 GB',
            Context: '256K',
          },
          {
            'Your memory': '12 GB GPU',
            'Model (Ollama tag)': 'Gemma 4 12B (gemma4:12b)',
            Weights: '7.7–8.0 GB',
            Context: '256K',
          },
          {
            'Your memory': '16 GB GPU',
            'Model (Ollama tag)': 'Gemma 4 12B (gemma4:12b)',
            Weights: '7.7–8.0 GB',
            Context: '256K',
          },
          {
            'Your memory': '24 GB GPU / 32 GB Mac',
            'Model (Ollama tag)': 'Gemma 4 31B (gemma4:31b)',
            Weights: '19–20 GB',
            Context: '256K',
          },
          {
            'Your memory': '24 GB GPU / 32 GB Mac',
            'Model (Ollama tag)': 'Qwen3.8-27B (qwen3.8:27b)',
            Weights: '18–19 GB',
            Context: '256K',
          },
          {
            'Your memory': '24 GB GPU, faster output',
            'Model (Ollama tag)': 'Gemma 4 26B A4B (gemma4:26b)',
            Weights: '16–19 GB',
            Context: '256K',
          },
          {
            'Your memory': '48 GB GPU / 64 GB Mac',
            'Model (Ollama tag)': 'Llama 3.3 70B (llama3.3:70b)',
            Weights: '43 GB',
            Context: '128K',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'On a Mac, unified memory is shared with macOS. On a 32 GB Mac plan for roughly 24 GB usable for model plus context, which fits Gemma 4 31B or Qwen3.8-27B with only a few GB left for context.',
          },
        ],
      },
      gemma31: {
        id: 'gemma-4-31b',
        title: '#1 Gemma 4 31B: Prose Pick for a 24 GB GPU',
        content: [
          '**Gemma 4 31B is our first pick for prose on a 24 GB GPU or a 32 GB Mac.** It is a dense 30.7B model (19–20 GB on Ollama) with 256K context under Apache 2.0. On EQ-Bench Creative Writing v3 it has rubric 13.60 and Elo 1369; Qwen3.8-27B has the higher Elo (1670) and the lower rubric (12.96), so this pick is an editorial choice, not the leaderboard\'s.',
          'Google\'s model card lists text generation such as poems and scripts as an intended use and recommends temperature 1.0, top-p 0.95, top-k 64. At 19–20 GB the model leaves little room for context on a 24 GB card, so keep the context window modest or choose Gemma 4 26B A4B (16–19 GB), a mixture-of-experts model that activates about 4B parameters per token and scored 1305 Elo on the same EQ-Bench list.',
        ],
        columns: [
          'Spec',
          'Value',
        ],
        rows: [
          {
            Spec: 'Best for',
            Value: 'Prose on a 24 GB GPU',
          },
          {
            Spec: 'Weights (Ollama)',
            Value: '19–20 GB',
          },
          {
            Spec: 'Context',
            Value: '256K tokens',
          },
          {
            Spec: 'Licence',
            Value: 'Apache 2.0',
          },
          {
            Spec: 'Ollama command',
            Value: 'ollama run gemma4:31b',
          },
        ],
      },
      qwen27: {
        id: 'qwen3-8-27b',
        title: '#2 Qwen3.8-27B: Long-Project Pick on the Same Hardware',
        content: [
          '**Qwen3.8-27B is the pick for long projects on a 24 GB GPU.** It is a dense 27B model at 18–19 GB on Ollama with 262,144 tokens of native context (extensible to 1,000,000 tokens per the model card) under Apache 2.0.',
          'Alibaba positions it for coding, agents and research, and the model card does not mention creative writing. EQ-Bench Creative Writing v3 lists it at 1670 Elo (rubric 12.96), the highest Elo among this guide\'s models that fit 24 GB. Thinking mode is on by default; switch it off for fiction.',
        ],
        columns: [
          'Spec',
          'Value',
        ],
        rows: [
          {
            Spec: 'Best for',
            Value: 'Novel-length projects, instructions',
          },
          {
            Spec: 'Weights (Ollama)',
            Value: '18–19 GB',
          },
          {
            Spec: 'Context',
            Value: '256K tokens',
          },
          {
            Spec: 'Licence',
            Value: 'Apache 2.0',
          },
          {
            Spec: 'Ollama command',
            Value: 'ollama run qwen3.8:27b',
          },
        ],
      },
      smallerTiers: {
        id: 'smaller-tiers',
        title: '#3 Picks for 8, 12 and 16 GB',
        content: [
          '**Below 24 GB the choice is smaller and less proven, so test before you commit.** Smaller models generally keep long scenes consistent less reliably than larger ones.',
        ],
        items: [
          '**8 GB: Qwen3.5 9B** (`qwen3.5:9b`, 6.6–7.6 GB, 256K context). A recent model in the 8 GB class on Ollama. No creative-writing score is published for it, so run your own scenes.',
          '**12 GB: Gemma 4 12B** (`gemma4:12b`, 7.7–8.0 GB, 256K context, Apache 2.0). EQ-Bench Creative Writing v3 lists rubric 12.38 and 1290 Elo for it.',
          '**16 GB: Gemma 4 12B** (`gemma4:12b`, 7.7–8.0 GB). The same build as on 12 GB; the extra memory goes into a longer context window. Mistral Small 3 24B (`mistral-small:24b`, 14 GB, 32K context, Apache 2.0) also fits, but leaves only about 2 GB for context, and EQ-Bench lists the 2501 version at 705 Elo, well below Gemma 4 12B (1290).',
        ],
      },
      llama70: {
        id: 'llama-3-3-70b',
        title: '#4 Llama 3.3 70B: Reference Model for 48 GB or More',
        content: [
          '**Llama 3.3 70B (`llama3.3:70b`, 43 GB, 128K context) is the largest model in this guide and needs a 48 GB GPU setup or a Mac with 64 GB of unified memory.** It was released by Meta in December 2024 under the Meta Llama 3.3 Community License, a custom licence rather than an OSI open-source licence.',
          'Earlier versions of this page ranked it first for prose. We no longer do: it does not appear on EQ-Bench Creative Writing v3, newer models that fit 24 GB do, and newer Llama releases score low there (Llama 4 Maverick 858 Elo, Llama 4 Scout 781). Keep it if you have the memory and like its voice.',
        ],
      },
      communityModels: {
        id: 'community-models',
        title: '#5 Community and Low-Refusal Models',
        content: [
          '**Community fiction models are now a second layer, not the default.** Check each model\'s licence before commercial use.',
        ],
        items: [
          '**Hermes 4.3 36B** (Nous Research, Apache 2.0): built on ByteDance Seed-OSS-36B-Base, with 4- to 8-bit GGUF files on Hugging Face. Nous reports that it answered 74.60% (non-reasoning) and 72.29% (reasoning) of prompts on its own RefusalBench (developer-reported; higher means fewer refusals). Use it when an instruct model declines a legitimate fiction scene, and raise temperature above the card\'s 0.6 for prose.',
          '**Fimbulvetr-11B-v2** (Sao10K): a Solar-based model under CC BY-NC 4.0, so non-commercial use only. The card recommends SillyTavern presets. We found no creative-writing benchmark score for it.',
          '**Midnight-Rose-70B** (sophosympatheia): a merge built on Llama 2 70B, under the Llama 2 licence plus inherited restrictions; the card advises about 6144 tokens of context. It is not a Llama 3.3 model.',
          'If a GGUF conversion exists for an older model, you can load it in LM Studio or through `ollama run hf.co/<user>/<repo>`; check the licence of that specific repository first.',
          'For refusal behaviour, ethics and limits, see [Uncensored Local LLMs for Creative Writing: Ethics, Legality & Best Practices](/power-local-llm/uncensored-local-llm-creative-writing-ethics). Local hosting does not change the law, and the writer stays responsible for what they publish.',
        ],
      },
      cloudVsLocal: {
        id: 'cloud-vs-local',
        title: 'Local vs Cloud Models for Writing',
        content: [
          '**Closed cloud models score higher on creative-writing leaderboards; local models win on privacy, cost and control.**',
        ],
        items: [
          'On [EQ-Bench Creative Writing v3](https://eqbench.com/creative_writing.html), GPT-6 Astra leads at 2175 Elo, followed by Kimi K3.1-Pro at 2170 and Claude Fable 5.1 at 2151.',
          'Kimi K3.1-Pro, Kimi K3 (2084) and GLM-5.3 (2078) publish their weights, but they are far too large for the 8–48 GB tiers in this guide. Among models that fit 24 GB, Qwen3.8-27B is at 1670 and Gemma 4 31B at 1369.',
          '**When local is the right call:** unpublished manuscripts, client work under NDA, offline work, and projects where per-token cost matters.',
          '**Hybrid workflow:** draft and brainstorm locally; use a cloud model only for non-sensitive polish, after checking the provider\'s data terms.',
          '**Rather not run a model yourself?** See [five cloud writing services for adult fiction compared](/power-local-llm/uncensored-ai-writing-cloud). Your text is then processed on the provider\'s servers, so check its data terms first.',
        ],
      },
      writingJobs: {
        id: 'writing-jobs',
        title: 'Best Local Model by Writing Job: Brainstorming, Drafts, Articles and Editing',
        content: [
          '**Match the model to the job: a small fast model for outlines, a 24 GB model for fiction drafts, and a lower-temperature pass for edits.** These are editorial suggestions based on the model cards above, not test results; we found no creative-writing leaderboard that scores editing or article writing.',
        ],
        items: [
          '**Brainstorming and outlines:** speed matters more than prose, so Qwen3.5 9B (8 GB) or Gemma 4 12B (12 GB) is enough. Ask for ten options, keep two and expand those.',
          '**Fiction first drafts:** Gemma 4 31B for prose or Qwen3.8-27B for long projects on 24 GB, with the prose sampling range from the settings section.',
          '**Articles and structured nonfiction:** give the model an outline and generate section by section. Alibaba lists professional work and research among the gains of Qwen3.8-27B (model card), so it is a reasonable first candidate on 24 GB; compare it with Gemma 4 31B on one of your own articles.',
          '**Editing and rewriting:** instruction-following matters more than flair. Try a lower temperature (0.5–0.7 is an editorial starting range), state what to change and what to keep, for example "fix grammar only, keep my wording", and ask for the changes as a list so you can check each one.',
          '**Draft and edit as two passes:** write the draft at the prose settings, then run a separate edit pass at the lower settings. Keeping the two jobs apart makes each prompt shorter and easier to check.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Test any pick on one page of your own text before you use it for a whole manuscript.',
          },
        ],
      },
      otherLanguages: {
        id: 'other-languages',
        title: 'Writing in Japanese, Chinese, Korean and Other Languages',
        content: [
          '**Model cards state language coverage, not writing quality, and we found no creative-writing score for non-English prose, so test any pick on a scene in your own language.** Coverage as stated by each vendor:',
        ],
        items: [
          '**Gemma 4 31B and 12B:** the model cards state out-of-the-box support for 35+ languages and pre-training on 140+ languages.',
          '**Qwen3.5 9B:** the model card says support was expanded to 201 languages and dialects. The Qwen3.8-27B card gives no language count.',
          '**Mistral Small 3 24B:** the model card lists dozens of languages, including Chinese, Japanese and Korean.',
          '**Llama 3.3 70B:** Meta names eight supported languages (Spanish, Portuguese, Italian, French, German, English, Hindi and Thai) and advises against use in other languages without fine-tuning and safeguards. Japanese, Chinese, Korean and Arabic are not on that list.',
          '**How to test:** write the system prompt and a 300-word scene request in the target language, then check that the phrasing is natural and the politeness or register level is the one you asked for.',
        ],
      },
      promptingSettings: {
        id: 'prompting-settings',
        title: 'Settings and Prompts That Improve Local LLM Creative Writing',
        content: [
          'Five habits can change output as much as switching models.',
        ],
        numberedItems: [
          '**Set sampling for prose, not for code.** Vendor defaults: Gemma 4 temperature 1.0, top-p 0.95, top-k 64; Qwen3.8 1.0 / 0.95 / top-k 20 in thinking mode and 0.7 / 0.8 / top-k 20 in non-thinking mode; Hermes 4.3 0.6 / 0.95 / top-k 20. As an editorial starting range, try temperature 0.9–1.1 for prose and 0.7–0.85 for tight dialogue.',
          '**Turn thinking mode off for fiction.** Reasoning models plan before they write, which can make scenes feel assembled. Qwen3.8 thinks by default; in the Ollama API set `think` to `false`, or use your frontend\'s thinking toggle.',
          '**Name the style concretely.** "Write in second person, present tense, short sentences, no adverbs" works better than "write literary fiction". Naming an author gives a style hint; do not publish text that reproduces a living author\'s wording.',
          '**Use a persistent system prompt** with point of view, tense, genre, a character sheet and voice samples, and re-paste it at the start of each session.',
          '**Work in sections and raise the context window.** Generate about 500 words at a time and re-state a short story summary in each new session, because a model only sees what fits in its context. Ollama\'s default context is limited; in an interactive session type `/set parameter num_ctx 16384`. Larger values use more memory.',
        ],
      },
      contextMemory: {
        id: 'context-memory',
        title: 'Context Window and Memory: Why a Local Model Forgets Your Story',
        content: [
          '**Ollama sets the default context length from your VRAM: 4K tokens below 24 GiB, 32K from 24 to 48 GiB and 256K from 48 GiB ([Ollama docs](https://docs.ollama.com/context-length)).** A 16 GB card therefore starts with a window that a long scene can fill, and text outside the window is invisible to the model.',
        ],
        items: [
          '**Raise it deliberately:** set `OLLAMA_CONTEXT_LENGTH` when you start the server, for example `OLLAMA_CONTEXT_LENGTH=8192 ollama serve`, or use the context slider in the Ollama app settings. A larger context needs more memory, so check that the model still fits.',
          '**Budget the window:** the system prompt, character sheet, story summary, earlier text and the reply all share it. At the common rule of thumb of about 0.75 English words per token (an estimate), 4,096 tokens is roughly 3,000 words in total.',
          '**Shrink the cache, not the model:** Ollama documents enabling Flash Attention with `OLLAMA_FLASH_ATTENTION=1` and quantizing the K/V context cache with `OLLAMA_KV_CACHE_TYPE`. Per the [Ollama FAQ](https://docs.ollama.com/faq), `q8_0` uses about half the memory of the default `f16` with a very small loss in precision, and `q4_0` about a quarter with a small-to-medium loss. The setting is global for all models and its effect depends on the model, so compare one scene before and after.',
          '**Keep a story summary anyway:** even a large window does not hold a whole novel. A 300-word summary and the character sheet at the top of each session cost little context and keep names and facts consistent.',
        ],
      },
      modelfileSetup: {
        id: 'modelfile-setup',
        title: 'Save Your Writing Settings in a Modelfile',
        content: [
          '**A Modelfile stores the model, sampling values, context size and system prompt once, so every session starts with the same setup.** The example uses the sampling values Google lists for Gemma 4; adapt the numbers and the system prompt to your project.',
        ],
        items: [
          'Save the text as `Modelfile`, create the model with `ollama create my-writer -f Modelfile` and start it with `ollama run my-writer` ([Modelfile reference](https://docs.ollama.com/modelfile)).',
          'If a model repeats phrases, raise `repeat_penalty` in small steps: the Modelfile reference lists its default as 1.0 (disabled). Values such as 1.05–1.15 are an editorial starting range; higher values can distort prose, so re-test the same scene each time.',
          'For Qwen3.8 in non-thinking mode the model card also lists presence_penalty 1.5; use the vendor values for that model instead of the Gemma values above.',
        ],
        codeBlock: 'FROM gemma4:31b\nPARAMETER temperature 1.0\nPARAMETER top_p 0.95\nPARAMETER top_k 64\nPARAMETER num_ctx 8192\nSYSTEM """Act as a fiction co-writer. Write in close third person, past tense, short sentences. Keep the character sheet that follows consistent."""',
        codeLanguage: 'text',
      },
      poetryTips: {
        id: 'poetry-writing',
        title: 'Best Open-Weight Models for Poetry',
        content: [
          '**We found no leaderboard that scores poetry separately, so the poetry pick follows the memory-tier ranking above.** For strict forms (sonnets, haiku, villanelles) lower the temperature to 0.7–0.85 (editorial range), because high temperatures tend to break meter and rhyme; for free verse the prose range applies.',
        ],
        items: [
          '**24 GB:** Gemma 4 31B or Qwen3.8-27B. Run the same short poem prompt on both and keep the voice you prefer.',
          '**Smaller tiers:** Gemma 4 12B (12 GB) or Qwen3.5 9B (8 GB).',
          '**Strict forms:** models work on tokens, not syllables, so count syllables and check rhyme by hand.',
          '**State the form explicitly:** "Write a haiku (5-7-5 syllables) about autumn rain" or "Write a Shakespearean sonnet (ABAB CDCD EFEF GG, iambic pentameter) about loss". Vague prompts such as "write a poem about love" produce generic free verse.',
        ],
      },
      promptExamples: {
        id: 'prompt-examples',
        title: 'Bad Prompt vs Good Prompt',
        items: [
          '❌ "Write a fantasy story" → ✅ "Write a 500-word fantasy scene where a smuggler negotiates with a dragon over ancient artifacts. Use sensory details and make the dialogue tense."',
          '❌ "Write something interesting" → ✅ "Write a 300-word opening scene of a heist gone wrong. The protagonist discovers their partner betrayed them mid-mission. Use short, punchy sentences to match the pace."',
          '❌ "Write a mystery" → ✅ "Continue this detective scene: [previous text]. The detective realizes the suspect is lying based on one detail. Show, do not tell, how she catches the inconsistency."',
          '❌ "Make it more interesting" → ✅ "Rewrite the previous paragraph as noir fiction: sparse dialogue, cynical internal monologue, specific sensory details (sounds, smells, textures)."',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'What is the best local LLM for creative writing?',
            a: 'Gemma 4 31B and Qwen3.8-27B are the best local starting points in this ranking, and both fit one 24 GB GPU (19–20 GB and 18–19 GB of weights). Gemma 4 31B is our editorial prose pick: its EQ-Bench Creative Writing v3 rubric score is higher (13.60 against 12.96), although Qwen3.8-27B has the higher Elo (1670 against 1369). Qwen3.8-27B is the long-project pick. On smaller cards use Gemma 4 12B (12 or 16 GB). Test two candidates on your own scenes.',
          },
          {
            q: 'What is the best local LLM for story writing and novels?',
            a: 'Pick the largest model that fits your memory with room for context. Gemma 4 31B suits prose on 24 GB, Qwen3.8-27B suits novel-length projects with its 256K context, and Llama 3.3 70B is the reference on 48 GB or more. The bottleneck is usually structure: an outline, a character sheet and short chapter summaries keep a long project consistent.',
          },
          {
            q: 'Which Ollama model is best for creative writing?',
            a: 'On 24 GB, `ollama run gemma4:31b` for prose or `ollama run qwen3.8:27b` for long projects. On 12 or 16 GB, `gemma4:12b`; on 8 GB, `qwen3.5:9b`; on 48 GB or more, `llama3.3:70b`. Raise `num_ctx` for long scenes and turn thinking off for fiction.',
          },
          {
            q: 'Which local LLMs work best for writing with only 8 GB of VRAM?',
            a: 'Qwen3.5 9B (6.6–7.6 GB, 256K context) is a recent model in the 8 GB class on Ollama. No creative-writing score is published for it, so run your own test scenes, and expect smaller models to hold long scenes together less reliably than the 24 GB models.',
          },
          {
            q: 'What are the best open-source models for poetry?',
            a: 'Most models people call open source are open-weight releases, and we found no leaderboard that scores poetry separately, so use the memory-tier ranking: Gemma 4 31B or Qwen3.8-27B on 24 GB, Gemma 4 12B on 12 GB, Qwen3.5 9B on 8 GB. For strict forms such as sonnets or haiku, lower the temperature to 0.7–0.85 and check syllables and rhyme by hand.',
          },
          {
            q: 'Which model should I load in LM Studio for creative writing?',
            a: 'The same ranking applies. LM Studio and Ollama both run GGUF quantized files, so there is no separate LM Studio model: search for the model name in LM Studio\'s model browser and load the build that fits your memory.',
          },
          {
            q: 'Does the model remember earlier parts of my story?',
            a: 'Only within its context window. The main picks in this guide offer 32K to 256K tokens, but longer context uses more memory, and a model forgets anything outside the window. For long projects, start each session with a short story summary and the character sheet.',
          },
          {
            q: 'Can a local LLM replace Claude or ChatGPT for fiction?',
            a: 'Not at the level of the leaderboard leaders: on EQ-Bench Creative Writing v3, GPT-6 Astra scores 2175 Elo and Qwen3.8-27B, the highest of this guide\'s 24 GB picks, 1670. A 24 GB local model can still be good enough for drafting, and it keeps manuscripts on your machine. Sampling settings and a strong system prompt close part of the practical gap.',
          },
          {
            q: 'Is quantization noticeable in creative writing?',
            a: 'It can be, because lower-bit builds lose some precision. We cite no creative-writing study on this. Ollama\'s default builds are 4-bit; if you have memory headroom, compare a higher-bit build with the 4-bit build on the same scene and keep the one you prefer.',
          },
          {
            q: 'What temperature should I use for creative writing?',
            a: 'As an editorial starting range, 0.9–1.1 for prose and 0.7–0.85 for tight dialogue or strict poetic forms. Vendor defaults are a sound anchor: Google lists 1.0 (top-p 0.95, top-k 64) for Gemma 4, and Alibaba lists 1.0 in thinking mode and 0.7 in non-thinking mode for Qwen3.8. Turn thinking mode off for fiction.',
          },
          {
            q: 'Can I use local LLM output in commercial work?',
            a: 'It depends on the licence. Gemma 4, Qwen3.8, Mistral Small 3 and Hermes 4.3 are listed under Apache 2.0, Llama 3.3 uses the custom Meta Llama 3.3 Community License, and Fimbulvetr-11B is CC BY-NC 4.0 (non-commercial). Read the licence on the model card for the exact build you use. This is not legal advice.',
          },
          {
            q: 'Are Fimbulvetr and Midnight-Rose still worth using?',
            a: 'Only if you prefer their voice. Fimbulvetr-11B-v2 is a Solar-based model under a non-commercial licence, and Midnight-Rose-70B is a Llama 2 70B merge; both predate the 2026 models in this guide, and we found no creative-writing benchmark score for either.',
          },
          {
            q: 'Why does my local model forget the start of my story?',
            a: 'Because Ollama starts with a small context window: per the Ollama docs, 4K tokens below 24 GiB of VRAM, 32K from 24 to 48 GiB and 256K from 48 GiB. The model does not see text outside the window. Raise `OLLAMA_CONTEXT_LENGTH` (this needs more memory) and start each session with a short story summary and the character sheet.',
          },
          {
            q: 'How do I stop a local model from repeating itself?',
            a: 'Check in order: the context window is large enough for your prompt and earlier text, thinking mode is off, and the temperature is not extremely low. If it still loops, raise `repeat_penalty` in small steps; the Ollama Modelfile reference lists its default as 1.0 (disabled). Large values can distort prose, so compare one scene before and after.',
          },
          {
            q: 'Which local LLM is best for editing and rewriting?',
            a: 'We found no creative-writing leaderboard that scores editing, so this is an editorial suggestion: use the largest instruction-following model that fits your memory, such as Qwen3.8-27B or Gemma 4 31B on 24 GB or Gemma 4 12B on 12 GB, at a lower temperature (0.5–0.7 as a starting range). Say what to change and what to keep, and ask for the changes as a list. Test on one page of your own text.',
          },
          {
            q: 'Can local LLMs write good Japanese, Chinese or Korean fiction?',
            a: 'Language coverage differs by model card: Gemma 4 states out-of-the-box support for 35+ languages (pre-trained on 140+), Qwen3.5 9B states 201 languages and dialects, and Mistral Small 3 lists Chinese, Japanese and Korean; Llama 3.3 lists eight languages, none of those three. Model cards describe coverage, not prose quality, and we found no creative-writing score for non-English prose. Test a 300-word scene in your language before you decide.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Ollama library: Gemma 4](https://ollama.com/library/gemma4) -- tags, download sizes and context windows',
          '[Ollama library: Qwen3.8](https://ollama.com/library/qwen3.8) and [Qwen3.5](https://ollama.com/library/qwen3.5) -- tags, sizes and context windows',
          '[Ollama library: Mistral Small](https://ollama.com/library/mistral-small) and [Llama 3.3](https://ollama.com/library/llama3.3) -- tags, sizes, context and licence notes',
          '[Hugging Face: Gemma 4 31B model card](https://huggingface.co/google/gemma-4-31B-it) and [Gemma 4 12B model card](https://huggingface.co/google/gemma-4-12B-it) -- licence, context length, sampling defaults',
          '[Hugging Face: Qwen3.8-27B model card](https://huggingface.co/Qwen/Qwen3.8-27B) -- licence, native context, recommended sampling',
          '[Hugging Face: Hermes 4.3 36B](https://huggingface.co/NousResearch/Hermes-4.3-36B) -- base model, licence, RefusalBench figures, GGUF files',
          '[Hugging Face: Fimbulvetr-11B-v2](https://huggingface.co/Sao10K/Fimbulvetr-11B-v2) and [Midnight-Rose-70B](https://huggingface.co/sophosympatheia/Midnight-Rose-70B-v2.0.3) -- base models and licences',
          '[EQ-Bench Creative Writing v3](https://eqbench.com/creative_writing.html) -- all creative-writing scores on this page',
          '[Ollama documentation: thinking](https://docs.ollama.com/capabilities/thinking) -- the `think` parameter',
          '[Ollama documentation: context length](https://docs.ollama.com/context-length) -- default context by VRAM and how to change it',
          '[Ollama documentation: FAQ](https://docs.ollama.com/faq) -- Flash Attention and K/V cache quantization',
          '[Ollama documentation: Modelfile](https://docs.ollama.com/modelfile) -- PARAMETER defaults, SYSTEM and `ollama create`',
          '[Hugging Face: Qwen3.5 9B](https://huggingface.co/Qwen/Qwen3.5-9B), [Mistral Small 3 24B](https://huggingface.co/mistralai/Mistral-Small-24B-Instruct-2501) and [Llama 3.3 70B](https://huggingface.co/meta-llama/Llama-3.3-70B-Instruct) model cards -- supported languages and licences',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Common Mistakes When Choosing and Using Local Models for Writing',
        items: [
          '**Picking by a general benchmark rank.** Coding and reasoning leaderboards say little about prose. Look at creative-writing lists such as EQ-Bench, then test on your own scenes.',
          '**Using coding-style sampling.** Temperature 0.2–0.4 tends to produce flat prose; creative work wants roughly 0.9–1.1 (editorial range).',
          '**Leaving thinking mode on.** Planning-first output can read as assembled. Turn it off for fiction.',
          '**Ignoring context memory.** A 19–20 GB model leaves little room on a 24 GB card once you raise the context window.',
          '**Thin prompts.** "Write a story" produces generic output; add point of view, tense, length, a character sheet and an explicit constraint.',
          '**Editing inside the chat window.** Generate in the chat, revise in a text editor; revising the prose yourself is what keeps the voice yours.',
          '**Trusting the default context window.** With less than 24 GiB of VRAM, Ollama opens a 4K-token window, so a long scene plus a character sheet can silently fall out of view. Set the context length yourself.',
          '**Using one setting for drafting and editing.** A high-temperature pass suits ideas but fits grammar fixes poorly; use a second, lower-temperature pass for edits.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Best Local LLMs 2026](/local-llms/best-local-llms) -- Overall ranking across all use cases',
          '[How Much VRAM Do Local LLMs Need?](/local-llms/how-much-vram-local-llm) -- Calculate memory requirements for any model and quantization',
          '[Local LLM Fine-Tuning Guide](/local-llms/fine-tuning-local-llms-lora) -- How LoRA fine-tuning works on consumer hardware',
          '[Ollama vs LM Studio Comparison](/local-llms/ollama-vs-lm-studio) -- Which tool suits creative workflows',
          '[Temperature and Top-P Explained](/prompt-engineering/temperature-and-top-p-control-ai-creativity) -- Control creative output',
          '[Best Local LLMs for Creative Writing: Extended Guide](/power-local-llm/best-local-llm-creative-writing) -- Frontends, worldbuilding and low-refusal models by VRAM tier',
          '[Uncensored AI Writing Tools in the Cloud](/power-local-llm/uncensored-ai-writing-cloud) -- Five hosted services for adult fiction compared',
          '[Uncensored Local LLMs for Creative Writing: Ethics, Legality & Best Practices](/power-local-llm/uncensored-local-llm-creative-writing-ethics) -- Refusal behaviour and limits',
          '[How to Install Ollama](/local-llms/how-to-install-ollama) -- Set up the runtime used in this guide',
          '[Ollama Command Guide](/local-llms/ollama-command-guide) -- Everyday commands to run, list and remove models',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    theme: 'Best Models',
    title: 'Mejores LLM locales para escritura creativa en 2026: ficción, poesía y textos largos según tu VRAM',
    seoTitle: 'Mejores LLM locales para escritura creativa 2026 por VRAM',
    intro: 'Gemma 4 31B y Qwen3.8-27B son los dos modelos locales con los que conviene empezar en escritura creativa: ambos caben en una GPU de 24 GB. Esta guía ordena modelos de pesos abiertos para ficción, poesía y textos largos por nivel de memoria (8, 12, 16, 24 y 48 GB), con etiquetas de Ollama, licencias y la base del ranking.',
    metaDescription: 'Mejores LLM locales para escritura creativa, relatos y poesía en 2026: Gemma 4 31B y Qwen3.8-27B con 24 GB, más opciones para 8, 12, 16 y 48 GB.',
    twitterDescription: 'Mejores LLM locales para escritura creativa en 2026 por VRAM: Gemma 4 31B, Qwen3.8-27B, Gemma 4 12B, Llama 3.3 70B. Con licencias y etiquetas de Ollama.',
    heroImage: '/images/best-local-llms-for-creative-writing-hero-es.webp',
    publishDate: '2026-04-04',
    leadAnswerBlock: '**Gemma 4 31B y Qwen3.8-27B son los dos LLM locales para empezar en escritura creativa; ambos caben en una GPU de 24 GB.** Gemma 4 31B para prosa, Qwen3.8-27B para proyectos largos. Ranking editorial, no una prueba de PromptQuorum.',
    audience: 'Principiantes que ejecutan su primer LLM local en hardware de consumo',
    dateModified: '2026-12-18',
    readTime: '9 min de lectura',
    educationalLevel: 'Beginner',
    primaryTerm: 'LLM local escritura creativa',
    toc: [
      {
        label: 'Puntos clave',
        anchor: '#key-takeaways',
      },
      {
        label: 'Base del ranking',
        anchor: '#ranking-basis',
      },
      {
        label: 'Mejor modelo por nivel de memoria',
        anchor: '#best-by-memory',
      },
      {
        label: '#1 Gemma 4 31B',
        anchor: '#gemma-4-31b',
      },
      {
        label: '#2 Qwen3.8-27B',
        anchor: '#qwen3-8-27b',
      },
      {
        label: '#3 Opciones para 8, 12 y 16 GB',
        anchor: '#smaller-tiers',
      },
      {
        label: '#4 Llama 3.3 70B',
        anchor: '#llama-3-3-70b',
      },
      {
        label: '#5 Modelos de la comunidad y de bajo rechazo',
        anchor: '#community-models',
      },
      {
        label: 'Local frente a nube',
        anchor: '#cloud-vs-local',
      },
      {
        label: 'Mejores modelos según la tarea de escritura',
        anchor: '#writing-jobs',
      },
      {
        label: 'Escribir en otros idiomas además del inglés',
        anchor: '#other-languages',
      },
      {
        label: 'Ajustes y prompts',
        anchor: '#prompting-settings',
      },
      {
        label: 'Ventana de contexto y memoria',
        anchor: '#context-memory',
      },
      {
        label: 'Guardar los ajustes en un Modelfile',
        anchor: '#modelfile-setup',
      },
      {
        label: 'Mejores modelos para poesía',
        anchor: '#poetry-writing',
      },
      {
        label: 'Prompt malo frente a prompt bueno',
        anchor: '#prompt-examples',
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
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Gemma 4 31B (prosa) y Qwen3.8-27B (proyectos largos) son los mejores puntos de partida locales para escritura creativa en una GPU de 24 GB; en otros niveles de memoria usa Qwen3.5 9B, Gemma 4 12B o Llama 3.3 70B.',
          },
          {
            type: 'plain-terms',
            text: 'Elige el modelo más grande que quepa en tu memoria con margen para el contexto. En una tarjeta de 24 GB eso es Gemma 4 31B para prosa o Qwen3.8-27B para proyectos largos. La escritura creativa no tiene una única respuesta correcta: prueba dos candidatos con tus propias escenas y quédate con la voz que prefieras.',
          },
        ],
        items: [
          '**Gemma 4 31B es la opción para prosa en una GPU de 24 GB.** Unos 19–20 GB, contexto de 256K, Apache 2.0 y la puntuación de rúbrica más alta de las dos opciones de 24 GB en EQ-Bench Creative Writing v3 (13.60 frente a 12.96); Qwen3.8-27B va por delante en Elo (1670 frente a 1369).',
          '**Qwen3.8-27B es la opción para proyectos largos.** 18–19 GB en Ollama, contexto de 256K, Apache 2.0 y 1670 Elo en EQ-Bench Creative Writing v3. Su ficha de modelo no menciona la escritura creativa, así que prueba su voz con tus propias escenas.',
          '**Elige primero según tu memoria.** 8 GB: Qwen3.5 9B. 12–16 GB: Gemma 4 12B. 24 GB: Gemma 4 31B o Qwen3.8-27B. 48 GB o más: Llama 3.3 70B.',
          '**Los modelos antiguos de la comunidad ya no son la opción por defecto.** Fimbulvetr-11B (CC BY-NC 4.0, no comercial) y Midnight-Rose-70B (una fusión de Llama 2) son anteriores a los modelos de arriba; úsalos solo si prefieres su voz.',
          '**Configura el muestreo para prosa, no para código.** Empieza con temperatura 0.9–1.1 (rango editorial; Google indica 1.0 para Gemma 4) y desactiva el modo de pensamiento.',
          '**Aumenta la longitud de contexto de Ollama para escenas largas.** Por debajo de 24 GiB de VRAM, Ollama empieza con una ventana de 4K tokens, así que un modelo puede perder el inicio de una escena; configura una ventana mayor, mantén un resumen breve de la historia y consulta las secciones de ajustes más abajo.',
          '**La cabeza de la clasificación queda fuera del alcance de un equipo doméstico.** En EQ-Bench Creative Writing v3, GPT-6 Astra (cerrado) obtiene 2175 Elo y Kimi K3.1-Pro, de pesos abiertos, 2170; las dos opciones de 24 GB puntúan mucho menos. Los modelos locales ganan en privacidad, coste y control.',
        ],
      },
      rankingBasis: {
        id: 'ranking-basis',
        title: 'Base del ranking (y lo que no es)',
        content: [
          '**Este es un ranking editorial elaborado a partir de fichas de modelo, la biblioteca de Ollama y clasificaciones públicas. PromptQuorum no realizó una nueva prueba de escritura con puntuación para él.** La escritura creativa no tiene una única respuesta correcta, por lo que los benchmarks la miden de forma imperfecta y las clasificaciones discrepan.',
        ],
        items: [
          '**Tamaños y contexto:** leídos en las páginas de la biblioteca de Ollama de [Gemma 4](https://ollama.com/library/gemma4), [Qwen3.8](https://ollama.com/library/qwen3.8), [Qwen3.5](https://ollama.com/library/qwen3.5), [Mistral Small](https://ollama.com/library/mistral-small) y [Llama 3.3](https://ollama.com/library/llama3.3). Los tamaños son los de descarga de las versiones de 4 bits por defecto; la memoria de contexto es adicional.',
          '**Licencias y valores de muestreo:** leídos en las fichas de modelo de Hugging Face indicadas en Fuentes.',
          '**Puntuaciones de escritura creativa:** [EQ-Bench Creative Writing v3](https://eqbench.com/creative_writing.html), un benchmark evaluado por un LLM que publica un ranking Elo y una puntuación de rúbrica aparte, que pueden ordenar dos modelos de forma distinta. Todas las puntuaciones de esta página salen de esa única lista.',
          '**Las etiquetas «mejor para»** son recomendaciones editoriales basadas en estas fuentes, no resultados medidos.',
          '**Prueba cada opción con cuatro prompts:** continuar una escena durante 500 palabras (tono y voz), escribir un párrafo al estilo de un autor concreto (¿cambia el estilo?), escribir un relato de 1,000 palabras con final sorpresa (planteamiento y desenlace) y escribir un diálogo entre dos personajes (¿suenan distintas las voces?).',
          'Para saber más sobre frontends, construcción de mundos y modelos de bajo rechazo, consulta la [guía ampliada de escritura creativa](/es/power-local-llm/best-local-llm-creative-writing).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Trata cada opción como una hipótesis de partida: pasa las mismas tres escenas por dos candidatos y quédate con el que tenga la voz que prefieras.',
          },
        ],
      },
      bestByMemory: {
        id: 'best-by-memory',
        title: 'Mejor LLM local para escritura creativa por nivel de memoria',
        content: [
          '**Elige primero según la memoria: el modelo debe caber con margen para el contexto.** Los tamaños son de descarga en Ollama con la cuantización de 4 bits por defecto; la memoria de contexto (caché KV) es adicional, aproximadamente 2–6 GB en escenas largas (estimación).',
        ],
        columns: [
          'Tu memoria',
          'Modelo (etiqueta Ollama)',
          'Pesos',
          'Contexto',
        ],
        rows: [
          {
            'Tu memoria': 'GPU de 8 GB',
            'Modelo (etiqueta Ollama)': 'Qwen3.5 9B (qwen3.5:9b)',
            Pesos: '6.6–7.6 GB',
            Contexto: '256K',
          },
          {
            'Tu memoria': 'GPU de 12 GB',
            'Modelo (etiqueta Ollama)': 'Gemma 4 12B (gemma4:12b)',
            Pesos: '7.7–8.0 GB',
            Contexto: '256K',
          },
          {
            'Tu memoria': 'GPU de 16 GB',
            'Modelo (etiqueta Ollama)': 'Gemma 4 12B (gemma4:12b)',
            Pesos: '7.7–8.0 GB',
            Contexto: '256K',
          },
          {
            'Tu memoria': 'GPU de 24 GB / Mac de 32 GB',
            'Modelo (etiqueta Ollama)': 'Gemma 4 31B (gemma4:31b)',
            Pesos: '19–20 GB',
            Contexto: '256K',
          },
          {
            'Tu memoria': 'GPU de 24 GB / Mac de 32 GB',
            'Modelo (etiqueta Ollama)': 'Qwen3.8-27B (qwen3.8:27b)',
            Pesos: '18–19 GB',
            Contexto: '256K',
          },
          {
            'Tu memoria': 'GPU de 24 GB, más rápido',
            'Modelo (etiqueta Ollama)': 'Gemma 4 26B A4B (gemma4:26b)',
            Pesos: '16–19 GB',
            Contexto: '256K',
          },
          {
            'Tu memoria': 'GPU de 48 GB / Mac de 64 GB',
            'Modelo (etiqueta Ollama)': 'Llama 3.3 70B (llama3.3:70b)',
            Pesos: '43 GB',
            Contexto: '128K',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'En un Mac, la memoria unificada se comparte con macOS. En un Mac de 32 GB cuenta con unos 24 GB utilizables para modelo y contexto, lo que alcanza para Gemma 4 31B o Qwen3.8-27B pero deja pocos GB para el contexto.',
          },
        ],
      },
      gemma31: {
        id: 'gemma-4-31b',
        title: '#1 Gemma 4 31B: la opción para prosa en una GPU de 24 GB',
        content: [
          '**Gemma 4 31B es nuestra primera opción para prosa en una GPU de 24 GB o un Mac de 32 GB.** Es un modelo denso de 30.7B (19–20 GB en Ollama) con contexto de 256K y licencia Apache 2.0. En EQ-Bench Creative Writing v3 tiene rúbrica 13.60 y 1369 Elo; Qwen3.8-27B tiene más Elo (1670) y menos rúbrica (12.96), así que esta elección es editorial, no la de la clasificación.',
          'La ficha de modelo de Google menciona la generación de texto, como poemas y guiones, entre sus usos previstos y recomienda temperatura 1.0, top-p 0.95 y top-k 64. Con 19–20 GB queda poco margen para el contexto en una tarjeta de 24 GB, así que mantén la ventana de contexto moderada o elige Gemma 4 26B A4B (16–19 GB), un modelo de mezcla de expertos que activa unos 4B parámetros por token y obtuvo 1305 Elo en la misma lista de EQ-Bench.',
        ],
        columns: [
          'Característica',
          'Valor',
        ],
        rows: [
          {
            'Característica': 'Ideal para',
            Valor: 'Prosa en una GPU de 24 GB',
          },
          {
            'Característica': 'Pesos (Ollama)',
            Valor: '19–20 GB',
          },
          {
            'Característica': 'Contexto',
            Valor: '256K tokens',
          },
          {
            'Característica': 'Licencia',
            Valor: 'Apache 2.0',
          },
          {
            'Característica': 'Comando de Ollama',
            Valor: 'ollama run gemma4:31b',
          },
        ],
      },
      qwen27: {
        id: 'qwen3-8-27b',
        title: '#2 Qwen3.8-27B: la opción para proyectos largos con el mismo hardware',
        content: [
          '**Qwen3.8-27B es la opción para proyectos largos en una GPU de 24 GB.** Es un modelo denso de 27B con 18–19 GB en Ollama y 262,144 tokens de contexto nativo (ampliable a 1,000,000 de tokens según la ficha de modelo) bajo Apache 2.0.',
          'Alibaba lo orienta a programación, agentes e investigación, y la ficha de modelo no menciona la escritura creativa. EQ-Bench Creative Writing v3 le da 1670 Elo (rúbrica 12.96), el Elo más alto entre los modelos de esta guía que caben en 24 GB. El modo de razonamiento viene activado; desactívalo para ficción.',
        ],
        columns: [
          'Característica',
          'Valor',
        ],
        rows: [
          {
            'Característica': 'Ideal para',
            Valor: 'Proyectos de novela, instrucciones',
          },
          {
            'Característica': 'Pesos (Ollama)',
            Valor: '18–19 GB',
          },
          {
            'Característica': 'Contexto',
            Valor: '256K tokens',
          },
          {
            'Característica': 'Licencia',
            Valor: 'Apache 2.0',
          },
          {
            'Característica': 'Comando de Ollama',
            Valor: 'ollama run qwen3.8:27b',
          },
        ],
      },
      smallerTiers: {
        id: 'smaller-tiers',
        title: '#3 Opciones para 8, 12 y 16 GB',
        content: [
          '**Por debajo de 24 GB la oferta es menor y está menos contrastada, así que prueba antes de decidir.** Los modelos pequeños suelen mantener la coherencia de escenas largas peor que los grandes.',
        ],
        items: [
          '**8 GB: Qwen3.5 9B** (`qwen3.5:9b`, 6.6–7.6 GB, contexto de 256K). Un modelo reciente de la clase de 8 GB en Ollama. No hay puntuación creativa publicada, así que prueba tus propias escenas.',
          '**12 GB: Gemma 4 12B** (`gemma4:12b`, 7.7–8.0 GB, contexto de 256K, Apache 2.0). EQ-Bench Creative Writing v3 le da rúbrica 12.38 y 1290 Elo.',
          '**16 GB: Gemma 4 12B** (`gemma4:12b`, 7.7–8.0 GB). La misma versión que con 12 GB; la memoria extra se dedica a una ventana de contexto más larga. Mistral Small 3 24B (`mistral-small:24b`, 14 GB, contexto de 32K, Apache 2.0) también cabe, pero deja solo unos 2 GB para el contexto, y EQ-Bench sitúa la versión 2501 en 705 Elo, muy por debajo de Gemma 4 12B (1290).',
        ],
      },
      llama70: {
        id: 'llama-3-3-70b',
        title: '#4 Llama 3.3 70B: modelo de referencia con 48 GB o más',
        content: [
          '**Llama 3.3 70B (`llama3.3:70b`, 43 GB, contexto de 128K) es el modelo más grande de esta guía y requiere una configuración de GPU de 48 GB o un Mac con 64 GB de memoria unificada.** Meta lo publicó en diciembre de 2024 bajo la Meta Llama 3.3 Community License, una licencia propia y no una licencia de código abierto aprobada por la OSI.',
          'Versiones anteriores de esta página lo situaban primero en prosa. Ya no lo hacemos: no aparece en EQ-Bench Creative Writing v3, mientras que modelos más nuevos que caben en 24 GB sí, y las versiones más recientes de Llama puntúan bajo allí (Llama 4 Maverick 858 Elo, Llama 4 Scout 781). Consérvalo si tienes memoria y te gusta su voz.',
        ],
      },
      communityModels: {
        id: 'community-models',
        title: '#5 Modelos de la comunidad y de bajo rechazo',
        content: [
          '**Los modelos de ficción de la comunidad son ahora una segunda capa, no la opción por defecto.** Comprueba la licencia de cada modelo antes de un uso comercial.',
        ],
        items: [
          '**Hermes 4.3 36B** (Nous Research, Apache 2.0): basado en ByteDance Seed-OSS-36B-Base, con archivos GGUF de 4 a 8 bits en Hugging Face. Nous indica que respondió el 74.60 % (sin razonamiento) y el 72.29 % (con razonamiento) de los prompts en su propio RefusalBench (dato del desarrollador; un valor más alto significa menos rechazos). Úsalo cuando un modelo instruct rechace una escena de ficción legítima, y sube la temperatura por encima del 0.6 de la ficha para prosa.',
          '**Fimbulvetr-11B-v2** (Sao10K): un modelo basado en Solar con licencia CC BY-NC 4.0, por lo que solo permite uso no comercial. La ficha recomienda presets de SillyTavern. No encontramos puntuación de benchmark de escritura creativa para él.',
          '**Midnight-Rose-70B** (sophosympatheia): una fusión basada en Llama 2 70B, con la licencia de Llama 2 más restricciones heredadas; la ficha aconseja unos 6144 tokens de contexto. No es un modelo Llama 3.3.',
          'Si existe una conversión GGUF de un modelo antiguo, puedes cargarla en LM Studio o con `ollama run hf.co/<user>/<repo>`; comprueba antes la licencia de ese repositorio concreto.',
          'Sobre comportamiento de rechazo, ética y límites, consulta [Uncensored Local LLMs for Creative Writing: Ethics, Legality & Best Practices](/es/power-local-llm/uncensored-local-llm-creative-writing-ethics). Alojar el modelo en local no cambia la ley, y quien escribe sigue siendo responsable de lo que publica.',
        ],
      },
      cloudVsLocal: {
        id: 'cloud-vs-local',
        title: 'Modelos locales frente a modelos en la nube para escribir',
        content: [
          '**Los modelos cerrados en la nube puntúan más alto en las clasificaciones de escritura creativa; los modelos locales ganan en privacidad, coste y control.**',
        ],
        items: [
          'En [EQ-Bench Creative Writing v3](https://eqbench.com/creative_writing.html), GPT-6 Astra encabeza con 2175 Elo, seguido de Kimi K3.1-Pro con 2170 y Claude Fable 5.1 con 2151.',
          'Kimi K3.1-Pro, Kimi K3 (2084) y GLM-5.3 (2078) publican sus pesos, pero son demasiado grandes para los niveles de 8–48 GB de esta guía. Entre los modelos que caben en 24 GB, Qwen3.8-27B está en 1670 y Gemma 4 31B en 1369.',
          '**Cuándo conviene lo local:** manuscritos inéditos, trabajo para clientes bajo NDA, trabajo sin conexión y proyectos en los que importa el coste por token.',
          '**Flujo híbrido:** esboza y haz lluvia de ideas en local; usa un modelo en la nube solo para el pulido de textos no sensibles, tras revisar las condiciones de datos del proveedor.',
          '**¿Prefieres no ejecutar un modelo tú mismo?** Consulta la [comparativa de cinco servicios de escritura en la nube para ficción adulta](/es/power-local-llm/uncensored-ai-writing-cloud). En ese caso tu texto se procesa en los servidores del proveedor, así que revisa antes sus condiciones de datos.',
        ],
      },
      writingJobs: {
        id: 'writing-jobs',
        title: 'Mejor modelo local según la tarea de escritura: ideas, borradores, artículos y edición',
        content: [
          '**Adapta el modelo a la tarea: un modelo pequeño y rápido para esquemas, un modelo de 24 GB para borradores de ficción y una pasada con temperatura más baja para las correcciones.** Son sugerencias editoriales basadas en las fichas de modelo de arriba, no resultados de pruebas; no encontramos ninguna clasificación de escritura creativa que puntúe la edición ni la redacción de artículos.',
        ],
        items: [
          '**Lluvia de ideas y esquemas:** importa más la velocidad que la prosa, así que basta con Qwen3.5 9B (8 GB) o Gemma 4 12B (12 GB). Pide diez opciones, quédate con dos y desarróllalas.',
          '**Primeros borradores de ficción:** Gemma 4 31B para prosa o Qwen3.8-27B para proyectos largos en 24 GB, con el rango de muestreo para prosa de la sección de ajustes.',
          '**Artículos y textos informativos estructurados:** dale al modelo un esquema y genera sección por sección. Alibaba cita el trabajo profesional y la investigación entre las mejoras de Qwen3.8-27B (ficha del modelo), así que es un primer candidato razonable en 24 GB; compáralo con Gemma 4 31B en uno de tus propios artículos.',
          '**Edición y reescritura:** importa más seguir instrucciones que el estilo. Prueba una temperatura más baja (0.5–0.7 es un rango editorial de partida), indica qué cambiar y qué conservar, por ejemplo «corrige solo la gramática, conserva mis palabras», y pide los cambios en forma de lista para revisar cada uno.',
          '**Borrador y edición en dos pasadas:** escribe el borrador con los ajustes de prosa y haz después una pasada de edición aparte con los ajustes más bajos. Separar ambas tareas hace cada prompt más corto y fácil de revisar.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Prueba cada recomendación con una página de tu propio texto antes de usarla en un manuscrito completo.',
          },
        ],
      },
      otherLanguages: {
        id: 'other-languages',
        title: 'Escribir en japonés, chino, coreano y otros idiomas',
        content: [
          '**Las fichas de modelo indican la cobertura de idiomas, no la calidad de escritura, y no hemos encontrado una puntuación de escritura creativa para prosa no inglesa, así que prueba cada recomendación con una escena en tu propio idioma.** Cobertura según cada fabricante:',
        ],
        items: [
          '**Gemma 4 31B y 12B:** las fichas indican compatibilidad lista para usar con más de 35 idiomas y preentrenamiento en más de 140 idiomas.',
          '**Qwen3.5 9B:** según su ficha, se amplió la compatibilidad a 201 idiomas y dialectos. La ficha de Qwen3.8-27B no indica un número de idiomas.',
          '**Mistral Small 3 24B:** su ficha enumera decenas de idiomas, entre ellos chino, japonés y coreano.',
          '**Llama 3.3 70B:** Meta enumera ocho idiomas compatibles (inglés, alemán, francés, italiano, portugués, hindi, español y tailandés) y desaconseja su uso en otros idiomas sin ajuste fino ni salvaguardas. El japonés, el chino, el coreano y el árabe no figuran en esa lista.',
          '**Cómo probarlo:** escribe el prompt de sistema y una petición de escena de 300 palabras en el idioma de destino y comprueba que la redacción suene natural y que el nivel de cortesía o de registro sea el que pediste.',
        ],
      },
      promptingSettings: {
        id: 'prompting-settings',
        title: 'Ajustes y prompts que mejoran la escritura creativa con LLM locales',
        content: [
          'Cinco hábitos pueden cambiar el resultado tanto como cambiar de modelo.',
        ],
        numberedItems: [
          '**Configura el muestreo para prosa, no para código.** Valores de los fabricantes: Gemma 4 temperatura 1.0, top-p 0.95, top-k 64; Qwen3.8 1.0 / 0.95 / top-k 20 en modo de pensamiento y 0.7 / 0.8 / top-k 20 sin pensamiento; Hermes 4.3 0.6 / 0.95 / top-k 20. Como rango editorial de partida, prueba temperatura 0.9–1.1 para prosa y 0.7–0.85 para diálogos ajustados.',
          '**Desactiva el modo de pensamiento para ficción.** Los modelos de razonamiento planifican antes de escribir, lo que puede hacer que las escenas parezcan armadas. Qwen3.8 piensa por defecto; en la API de Ollama establece `think` en `false` o usa el interruptor de pensamiento de tu frontend.',
          '**Nombra el estilo de forma concreta.** «Escribe en segunda persona, presente, frases cortas, sin adverbios» funciona mejor que «escribe ficción literaria». Nombrar a un autor da una pista de estilo; no publiques textos que reproduzcan la redacción de un autor vivo.',
          '**Usa un prompt de sistema persistente** con punto de vista, tiempo verbal, género, una ficha de personaje y muestras de voz, y vuelve a pegarlo al inicio de cada sesión.',
          '**Trabaja por secciones y amplía la ventana de contexto.** Genera unas 500 palabras cada vez y repite un breve resumen de la historia en cada sesión nueva, porque un modelo solo ve lo que cabe en su contexto. El contexto por defecto de Ollama es limitado; en una sesión interactiva escribe `/set parameter num_ctx 16384`. Los valores mayores usan más memoria.',
        ],
      },
      contextMemory: {
        id: 'context-memory',
        title: 'Ventana de contexto y memoria: por qué un modelo local olvida tu historia',
        content: [
          '**Ollama fija la longitud de contexto por defecto según tu VRAM: 4K tokens por debajo de 24 GiB, 32K de 24 a 48 GiB y 256K desde 48 GiB ([documentación de Ollama](https://docs.ollama.com/context-length)).** Una tarjeta de 16 GB empieza, por tanto, con una ventana que una escena larga puede llenar, y el texto fuera de la ventana es invisible para el modelo.',
        ],
        items: [
          '**Auméntala a propósito:** define `OLLAMA_CONTEXT_LENGTH` al iniciar el servidor, por ejemplo `OLLAMA_CONTEXT_LENGTH=8192 ollama serve`, o usa el control deslizante de contexto en los ajustes de la app de Ollama. Un contexto mayor necesita más memoria, así que comprueba que el modelo siga cabiendo.',
          '**Presupuesta la ventana:** el prompt de sistema, la ficha de personaje, el resumen, el texto anterior y la respuesta comparten la misma ventana. Con la regla práctica habitual de unas 0.75 palabras inglesas por token (estimación), 4096 tokens son unas 3000 palabras en total.',
          '**Reduce la caché, no el modelo:** Ollama documenta activar Flash Attention con `OLLAMA_FLASH_ATTENTION=1` y cuantizar la caché de contexto K/V con `OLLAMA_KV_CACHE_TYPE`. Según las [preguntas frecuentes de Ollama](https://docs.ollama.com/faq), `q8_0` usa aproximadamente la mitad de memoria que el `f16` por defecto con una pérdida de precisión muy pequeña, y `q4_0` aproximadamente una cuarta parte con una pérdida de pequeña a media. El ajuste es global para todos los modelos y su efecto depende del modelo, así que compara una escena antes y después.',
          '**Mantén igualmente un resumen de la historia:** ni una ventana grande abarca una novela entera. Un resumen de 300 palabras y la ficha de personaje al inicio de cada sesión cuestan poco contexto y mantienen la coherencia de nombres y datos.',
        ],
      },
      modelfileSetup: {
        id: 'modelfile-setup',
        title: 'Guarda tus ajustes de escritura en un Modelfile',
        content: [
          '**Un Modelfile guarda una sola vez el modelo, los valores de muestreo, el tamaño de contexto y el prompt de sistema, de modo que cada sesión empieza con la misma configuración.** El ejemplo usa los valores de muestreo que Google indica para Gemma 4; adapta los números y el prompt de sistema a tu proyecto.',
        ],
        items: [
          'Guarda el texto como `Modelfile`, crea el modelo con `ollama create my-writer -f Modelfile` y ejecútalo con `ollama run my-writer` ([referencia de Modelfile](https://docs.ollama.com/modelfile)).',
          'Si un modelo repite frases, sube `repeat_penalty` en pasos pequeños: la referencia de Modelfile indica 1.0 (desactivado) por defecto. Valores como 1.05–1.15 son un rango editorial de partida; los valores altos pueden deformar la prosa, así que vuelve a probar la misma escena cada vez.',
          'Para Qwen3.8 sin pensamiento, la ficha del modelo indica además presence_penalty 1.5; usa los valores del fabricante para ese modelo en lugar de los de Gemma de arriba.',
        ],
        codeBlock: 'FROM gemma4:31b\nPARAMETER temperature 1.0\nPARAMETER top_p 0.95\nPARAMETER top_k 64\nPARAMETER num_ctx 8192\nSYSTEM """Act as a fiction co-writer. Write in close third person, past tense, short sentences. Keep the character sheet that follows consistent."""',
        codeLanguage: 'text',
      },
      poetryTips: {
        id: 'poetry-writing',
        title: 'Mejores modelos de pesos abiertos para poesía',
        content: [
          '**No encontramos ninguna clasificación que puntúe la poesía por separado, así que la recomendación para poesía sigue el ranking por nivel de memoria.** Para formas estrictas (sonetos, haikus, villanelas) baja la temperatura a 0.7–0.85 (rango editorial), porque las temperaturas altas tienden a romper la métrica y la rima; para verso libre vale el rango de prosa.',
        ],
        items: [
          '**24 GB:** Gemma 4 31B o Qwen3.8-27B. Pide el mismo poema corto a ambos y quédate con la voz que prefieras.',
          '**Niveles menores:** Gemma 4 12B (12 GB) o Qwen3.5 9B (8 GB).',
          '**Formas estrictas:** los modelos trabajan con tokens, no con sílabas, así que cuenta las sílabas y revisa la rima a mano.',
          '**Indica la forma de manera explícita:** «Escribe un haiku (5-7-5 sílabas) sobre la lluvia de otoño» o «Escribe un soneto shakespeariano (ABAB CDCD EFEF GG, pentámetro yámbico) sobre la pérdida». Prompts vagos como «escribe un poema sobre el amor» dan verso libre genérico.',
        ],
      },
      promptExamples: {
        id: 'prompt-examples',
        title: 'Prompt malo frente a prompt bueno',
        items: [
          '❌ «Escribe una historia de fantasía» → ✅ «Escribe una escena de fantasía de 500 palabras en la que un contrabandista negocia con un dragón por artefactos antiguos. Usa detalles sensoriales y mantén el diálogo tenso.»',
          '❌ «Escribe algo interesante» → ✅ «Escribe una escena inicial de 300 palabras sobre un atraco que sale mal. El protagonista descubre en plena misión que su compañero lo traicionó. Usa frases cortas y contundentes que acompañen el ritmo.»',
          '❌ «Escribe un misterio» → ✅ «Continúa esta escena de detectives: [texto anterior]. La detective se da cuenta de que el sospechoso miente por un detalle. Muestra, no cuentes, cómo detecta la incoherencia.»',
          '❌ «Hazlo más interesante» → ✅ «Reescribe el párrafo anterior como ficción noir: diálogo escueto, monólogo interior cínico, detalles sensoriales concretos (sonidos, olores, texturas).»',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Cuál es el mejor LLM local para escritura creativa?',
            a: 'Gemma 4 31B y Qwen3.8-27B son los mejores puntos de partida locales de este ranking, y ambos caben en una GPU de 24 GB (19–20 GB y 18–19 GB de pesos). Gemma 4 31B es nuestra elección editorial para prosa: su puntuación de rúbrica en EQ-Bench Creative Writing v3 es mayor (13.60 frente a 12.96), aunque Qwen3.8-27B tiene más Elo (1670 frente a 1369). Qwen3.8-27B es la opción para proyectos largos. En tarjetas menores usa Gemma 4 12B (12 o 16 GB). Prueba dos candidatos con tus propias escenas.',
          },
          {
            q: '¿Cuál es el mejor LLM local para escribir relatos y novelas?',
            a: 'Elige el modelo más grande que quepa en tu memoria con margen para el contexto. Gemma 4 31B encaja para prosa en 24 GB, Qwen3.8-27B para proyectos de novela con su contexto de 256K, y Llama 3.3 70B es la referencia con 48 GB o más. El cuello de botella suele ser la estructura: un esquema, una ficha de personajes y resúmenes breves de capítulo mantienen la coherencia de un proyecto largo.',
          },
          {
            q: '¿Qué modelo de Ollama es el mejor para escritura creativa?',
            a: 'Con 24 GB, `ollama run gemma4:31b` para prosa o `ollama run qwen3.8:27b` para proyectos largos. Con 12 o 16 GB, `gemma4:12b`; con 8 GB, `qwen3.5:9b`; con 48 GB o más, `llama3.3:70b`. Sube `num_ctx` para escenas largas y desactiva el pensamiento para ficción.',
          },
          {
            q: '¿Qué LLM locales funcionan mejor para escribir con solo 8 GB de VRAM?',
            a: 'Qwen3.5 9B (6.6–7.6 GB, contexto de 256K) es un modelo reciente de la clase de 8 GB en Ollama. No hay puntuación creativa publicada, así que haz tus propias escenas de prueba y espera que los modelos pequeños mantengan las escenas largas con menos fiabilidad que los de 24 GB.',
          },
          {
            q: '¿Qué modelo de pesos abiertos es el mejor para poesía?',
            a: 'No encontramos ninguna clasificación que puntúe la poesía por separado, así que usa el ranking por nivel de memoria: Gemma 4 31B o Qwen3.8-27B con 24 GB, Gemma 4 12B con 12 GB, Qwen3.5 9B con 8 GB. Para formas estrictas como sonetos o haikus, baja la temperatura a 0.7–0.85 y revisa sílabas y rima a mano.',
          },
          {
            q: '¿Qué modelo debo cargar en LM Studio para escritura creativa?',
            a: 'Vale el mismo ranking. LM Studio y Ollama ejecutan archivos GGUF cuantizados, así que no existe un modelo propio de LM Studio: busca el nombre del modelo en el explorador de modelos de LM Studio y carga la versión que quepa en tu memoria.',
          },
          {
            q: '¿El modelo recuerda las partes anteriores de mi historia?',
            a: 'Solo dentro de su ventana de contexto. Las opciones principales de esta guía ofrecen de 32K a 256K tokens, pero un contexto mayor usa más memoria, y el modelo olvida lo que queda fuera de la ventana. En proyectos largos, empieza cada sesión con un breve resumen de la historia y la ficha de personajes.',
          },
          {
            q: '¿Puede un LLM local sustituir a Claude o ChatGPT en ficción?',
            a: 'No al nivel de los primeros de la clasificación: en EQ-Bench Creative Writing v3, GPT-6 Astra obtiene 2175 Elo y Qwen3.8-27B, el más alto de las opciones de 24 GB de esta guía, 1670. Un modelo local de 24 GB puede bastar para borradores y mantiene los manuscritos en tu equipo. Los ajustes de muestreo y un buen prompt de sistema cierran parte de la diferencia práctica.',
          },
          {
            q: '¿Se nota la cuantización en la escritura creativa?',
            a: 'Puede notarse, porque las versiones de menos bits pierden algo de precisión. No citamos ningún estudio sobre escritura creativa. Las versiones por defecto de Ollama son de 4 bits; si tienes margen de memoria, compara una versión de más bits con la de 4 bits en la misma escena y quédate con la que prefieras.',
          },
          {
            q: '¿Qué temperatura debo usar para escritura creativa?',
            a: 'Como rango editorial de partida, 0.9–1.1 para prosa y 0.7–0.85 para diálogos ajustados o formas poéticas estrictas. Los valores de los fabricantes son un buen ancla: Google indica 1.0 (top-p 0.95, top-k 64) para Gemma 4, y Alibaba indica 1.0 en modo de pensamiento y 0.7 sin pensamiento para Qwen3.8. Desactiva el modo de pensamiento para ficción.',
          },
          {
            q: '¿Puedo usar en trabajos comerciales lo que generan los LLM locales?',
            a: 'Depende de la licencia. Gemma 4, Qwen3.8, Mistral Small 3 y Hermes 4.3 figuran bajo Apache 2.0, Llama 3.3 usa la Meta Llama 3.3 Community License propia, y Fimbulvetr-11B es CC BY-NC 4.0 (no comercial). Lee la licencia en la ficha del modelo concreto que uses. Esto no es asesoría legal.',
          },
          {
            q: '¿Siguen valiendo la pena Fimbulvetr y Midnight-Rose?',
            a: 'Solo si prefieres su voz. Fimbulvetr-11B-v2 es un modelo basado en Solar con licencia no comercial, y Midnight-Rose-70B es una fusión basada en Llama 2 70B; ambos son anteriores a los modelos de 2026 de esta guía, y no encontramos puntuación de benchmark de escritura creativa para ninguno.',
          },
          {
            q: '¿Por qué mi modelo local olvida el inicio de mi historia?',
            a: 'Porque Ollama arranca con una ventana de contexto pequeña: según su documentación, 4K tokens por debajo de 24 GiB de VRAM, 32K de 24 a 48 GiB y 256K desde 48 GiB. El modelo no ve el texto fuera de la ventana. Aumenta `OLLAMA_CONTEXT_LENGTH` (requiere más memoria) y empieza cada sesión con un breve resumen de la historia y la ficha de personaje.',
          },
          {
            q: '¿Cómo evito que un modelo local se repita?',
            a: 'Comprueba por orden: que la ventana de contexto sea suficiente para el prompt y el texto anterior, que el modo de pensamiento esté desactivado y que la temperatura no sea extremadamente baja. Si no basta, sube `repeat_penalty` en pasos pequeños; la referencia de Modelfile de Ollama indica 1.0 (desactivado) por defecto. Los valores grandes pueden deformar la prosa, así que compara una escena antes y después.',
          },
          {
            q: '¿Qué LLM local es mejor para editar y reescribir?',
            a: 'No encontramos ninguna clasificación de escritura creativa que puntúe la edición, así que es una sugerencia editorial: usa el modelo más grande que siga bien las instrucciones y quepa en tu memoria, como Qwen3.8-27B o Gemma 4 31B en 24 GB, o Gemma 4 12B en 12 GB, con una temperatura más baja (0.5–0.7 como rango de partida). Indica qué cambiar y qué conservar y pide los cambios como lista. Pruébalo con una página de tu propio texto.',
          },
          {
            q: '¿Pueden los LLM locales escribir buena ficción en japonés, chino o coreano?',
            a: 'La cobertura de idiomas varía según la ficha: Gemma 4 indica compatibilidad lista para usar con más de 35 idiomas (preentrenamiento en más de 140), Qwen3.5 9B 201 idiomas y dialectos, y Mistral Small 3 enumera chino, japonés y coreano; Llama 3.3 lista ocho idiomas, ninguno de esos tres. Las fichas describen la cobertura, no la calidad de la prosa, y no hemos encontrado una puntuación creativa para prosa no inglesa. Antes de decidir, prueba una escena de 300 palabras en tu idioma.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Biblioteca de Ollama: Gemma 4](https://ollama.com/library/gemma4) -- etiquetas, tamaños de descarga y ventanas de contexto',
          '[Biblioteca de Ollama: Qwen3.8](https://ollama.com/library/qwen3.8) y [Qwen3.5](https://ollama.com/library/qwen3.5) -- etiquetas, tamaños y ventanas de contexto',
          '[Biblioteca de Ollama: Mistral Small](https://ollama.com/library/mistral-small) y [Llama 3.3](https://ollama.com/library/llama3.3) -- etiquetas, tamaños, contexto y notas de licencia',
          '[Hugging Face: ficha de Gemma 4 31B](https://huggingface.co/google/gemma-4-31B-it) y [Gemma 4 12B](https://huggingface.co/google/gemma-4-12B-it) -- licencia, longitud de contexto, valores de muestreo',
          '[Hugging Face: ficha de Qwen3.8-27B](https://huggingface.co/Qwen/Qwen3.8-27B) -- licencia, contexto nativo, muestreo recomendado',
          '[Hugging Face: Hermes 4.3 36B](https://huggingface.co/NousResearch/Hermes-4.3-36B) -- modelo base, licencia, cifras de RefusalBench, archivos GGUF',
          '[Hugging Face: Fimbulvetr-11B-v2](https://huggingface.co/Sao10K/Fimbulvetr-11B-v2) y [Midnight-Rose-70B](https://huggingface.co/sophosympatheia/Midnight-Rose-70B-v2.0.3) -- modelos base y licencias',
          '[EQ-Bench Creative Writing v3](https://eqbench.com/creative_writing.html) -- todas las puntuaciones de escritura creativa de esta página',
          '[Documentación de Ollama: thinking](https://docs.ollama.com/capabilities/thinking) -- el parámetro `think`',
          '[Documentación de Ollama: longitud de contexto](https://docs.ollama.com/context-length) -- contexto por defecto según la VRAM y cómo cambiarlo',
          '[Documentación de Ollama: preguntas frecuentes](https://docs.ollama.com/faq) -- Flash Attention y cuantización de la caché K/V',
          '[Documentación de Ollama: Modelfile](https://docs.ollama.com/modelfile) -- valores por defecto de PARAMETER, SYSTEM y `ollama create`',
          '[Hugging Face: fichas de Qwen3.5 9B](https://huggingface.co/Qwen/Qwen3.5-9B), [Mistral Small 3 24B](https://huggingface.co/mistralai/Mistral-Small-24B-Instruct-2501) y [Llama 3.3 70B](https://huggingface.co/meta-llama/Llama-3.3-70B-Instruct) -- idiomas compatibles y licencias',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Errores comunes al elegir y usar modelos locales para escribir',
        items: [
          '**Elegir por una posición general en benchmarks.** Las clasificaciones de programación y razonamiento dicen poco sobre la prosa. Mira listas creativas como EQ-Bench y luego prueba con tus propias escenas.',
          '**Usar un muestreo de programación.** Una temperatura de 0.2–0.4 tiende a producir prosa plana; la escritura creativa pide aproximadamente 0.9–1.1 (rango editorial).',
          '**Dejar activado el modo de pensamiento.** Una salida basada en planificación puede parecer armada. Desactívalo para ficción.',
          '**Ignorar la memoria de contexto.** Un modelo de 19–20 GB deja poco margen en una tarjeta de 24 GB en cuanto amplías la ventana de contexto.',
          '**Prompts escuetos.** «Escribe una historia» da resultados genéricos; añade punto de vista, tiempo verbal, extensión, una ficha de personaje y una restricción explícita.',
          '**Editar dentro de la ventana de chat.** Genera en el chat y revisa en un editor de texto; revisar la prosa tú mismo es lo que mantiene la voz como tuya.',
          '**Fiarse de la ventana de contexto por defecto.** Ollama empieza con 4K tokens por debajo de 24 GiB de VRAM, así que una escena larga junto con la ficha de personaje puede salir de la vista sin avisar. Define tú la longitud de contexto.',
          '**Usar los mismos ajustes para borrador y edición.** Una pasada con temperatura alta sirve para ideas, pero es mala para corregir gramática; usa una segunda pasada con temperatura más baja para las correcciones.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Mejores LLM locales 2026](/es/local-llms/best-local-llms) -- Ranking general para todos los usos',
          '[¿Cuánta VRAM necesitan los LLM locales?](/es/local-llms/how-much-vram-local-llm) -- Calcula los requisitos de memoria de cualquier modelo y cuantización',
          '[Guía de fine-tuning de LLM locales](/es/local-llms/fine-tuning-local-llms-lora) -- Cómo funciona el fine-tuning con LoRA en hardware de consumo',
          '[Ollama frente a LM Studio](/es/local-llms/ollama-vs-lm-studio) -- Qué herramienta encaja con flujos creativos',
          '[Temperatura y Top-P explicados](/es/prompt-engineering/temperature-and-top-p-control-ai-creativity) -- Controla la salida creativa',
          '[Mejores LLM locales para escritura creativa: guía ampliada](/es/power-local-llm/best-local-llm-creative-writing) -- Frontends, construcción de mundos y modelos de bajo rechazo por nivel de VRAM',
          '[Herramientas de escritura con IA sin censura en la nube](/es/power-local-llm/uncensored-ai-writing-cloud) -- Cinco servicios alojados para ficción adulta comparados',
          '[Uncensored Local LLMs for Creative Writing: Ethics, Legality & Best Practices](/es/power-local-llm/uncensored-local-llm-creative-writing-ethics) -- Comportamiento de rechazo y límites',
          '[Cómo instalar Ollama](/es/local-llms/how-to-install-ollama) -- Configura el entorno de ejecución que usa esta guía',
          '[Guía de comandos de Ollama](/es/local-llms/ollama-command-guide) -- Comandos habituales para ejecutar, listar y eliminar modelos',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    theme: 'Best Models',
    title: 'أفضل نماذج LLM المحلية للكتابة الإبداعية في 2026: الخيال والشعر والنصوص الطويلة حسب VRAM',
    seoTitle: 'أفضل LLM محلي للكتابة الإبداعية 2026 حسب VRAM',
    intro: 'نموذجا Gemma 4 31B وQwen3.8-27B هما أفضل نقطة انطلاق محلية للكتابة الإبداعية، ويعمل كلاهما على بطاقة GPU واحدة بذاكرة 24 GB. يرتّب هذا الدليل نماذج الأوزان المفتوحة للخيال والشعر والنصوص الطويلة حسب فئة الذاكرة (8 و12 و16 و24 و48 GB) مع وسوم Ollama والتراخيص وأساس الترتيب.',
    metaDescription: 'أفضل نماذج LLM المحلية للكتابة الإبداعية والقصص والشعر في 2026: Gemma 4 31B وQwen3.8-27B لذاكرة 24 GB، مع اختيارات لـ 8 و12 و16 و48 GB ووسوم Ollama.',
    twitterDescription: 'أفضل نماذج LLM المحلية للكتابة الإبداعية في 2026 حسب VRAM: Gemma 4 31B وQwen3.8-27B وGemma 4 12B وLlama 3.3 70B، مع التراخيص ووسوم Ollama.',
    heroImage: '/images/best-local-llms-for-creative-writing-hero-ar.webp',
    publishDate: '2026-04-04',
    leadAnswerBlock: '**نموذجا Gemma 4 31B وQwen3.8-27B هما أفضل بداية محلية للكتابة الإبداعية، ويعمل كلاهما على GPU بذاكرة 24 GB.** الأول خيار النثر والثاني خيار المشاريع الطويلة. مع 8 GB استخدم Qwen3.5 9B، ومع 12 و16 GB استخدم Gemma 4 12B. ترتيب تحريري وليس اختبارًا من PromptQuorum.',
    audience: 'المبتدئون الذين يشغّلون أول نموذج LLM محلي لهم على عتاد استهلاكي',
    dateModified: '2026-12-18',
    readTime: '9 دقائق للقراءة',
    educationalLevel: 'Beginner',
    primaryTerm: 'LLM محلي للكتابة الإبداعية',
    toc: [
      {
        label: 'النقاط الرئيسية',
        anchor: '#key-takeaways',
      },
      {
        label: 'أساس الترتيب',
        anchor: '#ranking-basis',
      },
      {
        label: 'أفضل نموذج حسب فئة الذاكرة',
        anchor: '#best-by-memory',
      },
      {
        label: '#1 Gemma 4 31B',
        anchor: '#gemma-4-31b',
      },
      {
        label: '#2 Qwen3.8-27B',
        anchor: '#qwen3-8-27b',
      },
      {
        label: '#3 اختيارات لـ 8 و12 و16 GB',
        anchor: '#smaller-tiers',
      },
      {
        label: '#4 Llama 3.3 70B',
        anchor: '#llama-3-3-70b',
      },
      {
        label: '#5 نماذج المجتمع ونماذج الرفض المنخفض',
        anchor: '#community-models',
      },
      {
        label: 'المحلي مقابل السحابي',
        anchor: '#cloud-vs-local',
      },
      {
        label: 'أفضل النماذج حسب مهمة الكتابة',
        anchor: '#writing-jobs',
      },
      {
        label: 'الكتابة بلغات غير الإنجليزية',
        anchor: '#other-languages',
      },
      {
        label: 'الإعدادات والمطالبات',
        anchor: '#prompting-settings',
      },
      {
        label: 'نافذة السياق والذاكرة',
        anchor: '#context-memory',
      },
      {
        label: 'حفظ إعدادات الكتابة في Modelfile',
        anchor: '#modelfile-setup',
      },
      {
        label: 'أفضل النماذج للشعر',
        anchor: '#poetry-writing',
      },
      {
        label: 'مطالبة ضعيفة مقابل مطالبة جيدة',
        anchor: '#prompt-examples',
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
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'نموذجا Gemma 4 31B (للنثر) وQwen3.8-27B (للمشاريع الطويلة) هما أفضل نقطة بداية محلية للكتابة الإبداعية على GPU بذاكرة 24 GB؛ وفي الفئات الأخرى استخدم Qwen3.5 9B أو Gemma 4 12B أو Llama 3.3 70B.',
          },
          {
            type: 'plain-terms',
            text: 'اختر أكبر نموذج يتسع في ذاكرتك مع مساحة كافية للسياق. على بطاقة 24 GB هذا يعني Gemma 4 31B للنثر أو Qwen3.8-27B للمشاريع الطويلة. ليس للكتابة الإبداعية جواب صحيح واحد، لذا جرّب مرشحَين على مشاهدك الخاصة واحتفظ بالصوت الذي تفضله.',
          },
        ],
        items: [
          '**Gemma 4 31B هو خيار النثر على 24 GB.** نحو 19–20 GB وسياق 256K ورخصة Apache 2.0، وله درجة التقييم المعياري (rubric) الأعلى بين خياري 24 GB في EQ-Bench Creative Writing v3 (13.60 مقابل 12.96)، بينما يتقدم Qwen3.8-27B في Elo ‏(1670 مقابل 1369).',
          '**Qwen3.8-27B هو خيار المشاريع الطويلة.** 18–19 GB على Ollama وسياق 256K ورخصة Apache 2.0 و1670 Elo في EQ-Bench Creative Writing v3. بطاقة النموذج لا تذكر الكتابة الإبداعية، فاختبر أسلوبه على مشاهدك.',
          '**اختر حسب ذاكرتك أولًا.** 8 GB: Qwen3.5 9B. 12–16 GB: Gemma 4 12B. 24 GB: Gemma 4 31B أو Qwen3.8-27B. 48 GB فأكثر: Llama 3.3 70B.',
          '**لم تعد نماذج المجتمع القديمة هي الخيار الافتراضي.** Fimbulvetr-11B (رخصة CC BY-NC 4.0، غير تجارية) وMidnight-Rose-70B (دمج مبني على Llama 2) أقدم من النماذج أعلاه؛ استخدمهما فقط إذا فضّلت أسلوبهما.',
          '**اضبط أخذ العينات للنثر لا للبرمجة.** ابدأ بدرجة حرارة 0.9–1.1 (نطاق تحريري؛ تذكر Google القيمة 1.0 لـ Gemma 4) وأوقف وضع التفكير.',
          '**ارفع طول السياق في Ollama عند كتابة المشاهد الطويلة.** عندما تقل VRAM عن 24 GiB يبدأ Ollama بنافذة 4K tokens، فقد يفقد النموذج بداية المشهد؛ اضبط نافذة أكبر واحتفظ بملخص قصير للقصة (راجع أقسام الإعدادات أدناه).',
          '**صدارة قائمة الترتيب بعيدة عن متناول العتاد المنزلي.** في EQ-Bench Creative Writing v3 يسجل GPT-6 Astra (مغلق) 2175 Elo ويسجل Kimi K3.1-Pro مفتوح الأوزان 2170، بينما يسجل خيارا 24 GB أقل بكثير. تتفوق النماذج المحلية في الخصوصية والتكلفة والتحكم.',
        ],
      },
      rankingBasis: {
        id: 'ranking-basis',
        title: 'أساس الترتيب (وما لا يمثّله)',
        content: [
          '**هذا ترتيب تحريري مُعدّ من بطاقات النماذج ومكتبة Ollama ولوحات المتصدرين العامة. لم تُجرِ PromptQuorum اختبار كتابة جديدًا بدرجات لإعداده.** ليس للكتابة الإبداعية جواب صحيح واحد، لذا تقيسها المعايير قياسًا ناقصًا وتتباين لوحات المتصدرين.',
        ],
        items: [
          '**الأحجام والسياق:** مأخوذة من صفحات مكتبة Ollama لـ [Gemma 4](https://ollama.com/library/gemma4) و[Qwen3.8](https://ollama.com/library/qwen3.8) و[Qwen3.5](https://ollama.com/library/qwen3.5) و[Mistral Small](https://ollama.com/library/mistral-small) و[Llama 3.3](https://ollama.com/library/llama3.3). الأحجام هي أحجام التنزيل للنسخ الافتراضية بدقة 4 بت؛ وذاكرة السياق تُضاف عليها.',
          '**التراخيص وقيم أخذ العينات:** مقروءة من بطاقات نماذج Hugging Face المذكورة في المصادر.',
          '**درجات الكتابة الإبداعية:** [EQ-Bench Creative Writing v3](https://eqbench.com/creative_writing.html)، وهو اختبار يحكّمه نموذج لغوي وينشر ترتيب Elo ودرجة تقييم معياري منفصلة قد ترتبان نموذجين بشكل مختلف. كل الدرجات في هذه الصفحة من هذه القائمة وحدها.',
          '**تسميات «الأفضل لـ»** توصيات تحريرية مبنية على هذه المصادر، وليست نتائج مقيسة.',
          '**جرّب أي اختيار بنفسك بأربع مطالبات:** إكمال مشهد بنحو 500 كلمة (النبرة والصوت)، وكتابة فقرة بأسلوب مؤلف مسمّى (هل يتغير الأسلوب؟)، وكتابة قصة من 1,000 كلمة بنهاية مفاجئة (التمهيد والحل)، وكتابة حوار بين شخصيتين (هل الأصوات متمايزة؟).',
          'لمزيد من التفاصيل حول الواجهات وبناء العوالم ونماذج الرفض المنخفض، راجع [الدليل الموسّع للكتابة الإبداعية](/ar/power-local-llm/best-local-llm-creative-writing).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تعامل مع كل اختيار على أنه فرضية أولية: مرّر المشاهد الثلاثة نفسها على مرشحَين واحتفظ بالنموذج الذي يعجبك صوته أكثر.',
          },
        ],
      },
      bestByMemory: {
        id: 'best-by-memory',
        title: 'أفضل LLM محلي للكتابة الإبداعية حسب فئة الذاكرة',
        content: [
          '**اختر حسب الذاكرة أولًا: يجب أن يتسع النموذج مع مساحة متبقية للسياق.** الأحجام هي أحجام تنزيل Ollama بالتكميم الافتراضي 4 بت؛ وذاكرة السياق (KV cache) تُضاف عليها، بنحو 2–6 GB في المشاهد الطويلة (تقدير).',
        ],
        columns: [
          'ذاكرتك',
          'النموذج (وسم Ollama)',
          'الأوزان',
          'السياق',
        ],
        rows: [
          {
            'ذاكرتك': 'GPU بذاكرة 8 GB',
            'النموذج (وسم Ollama)': 'Qwen3.5 9B (qwen3.5:9b)',
            'الأوزان': '6.6–7.6 GB',
            'السياق': '256K',
          },
          {
            'ذاكرتك': 'GPU بذاكرة 12 GB',
            'النموذج (وسم Ollama)': 'Gemma 4 12B (gemma4:12b)',
            'الأوزان': '7.7–8.0 GB',
            'السياق': '256K',
          },
          {
            'ذاكرتك': 'GPU بذاكرة 16 GB',
            'النموذج (وسم Ollama)': 'Gemma 4 12B (gemma4:12b)',
            'الأوزان': '7.7–8.0 GB',
            'السياق': '256K',
          },
          {
            'ذاكرتك': 'GPU 24 GB / Mac 32 GB',
            'النموذج (وسم Ollama)': 'Gemma 4 31B (gemma4:31b)',
            'الأوزان': '19–20 GB',
            'السياق': '256K',
          },
          {
            'ذاكرتك': 'GPU 24 GB / Mac 32 GB',
            'النموذج (وسم Ollama)': 'Qwen3.8-27B (qwen3.8:27b)',
            'الأوزان': '18–19 GB',
            'السياق': '256K',
          },
          {
            'ذاكرتك': 'GPU 24 GB، أسرع',
            'النموذج (وسم Ollama)': 'Gemma 4 26B A4B (gemma4:26b)',
            'الأوزان': '16–19 GB',
            'السياق': '256K',
          },
          {
            'ذاكرتك': 'GPU 48 GB / Mac 64 GB',
            'النموذج (وسم Ollama)': 'Llama 3.3 70B (llama3.3:70b)',
            'الأوزان': '43 GB',
            'السياق': '128K',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'في أجهزة Mac تُشارَك الذاكرة الموحدة مع macOS. في جهاز Mac بذاكرة 32 GB احسب نحو 24 GB صالحة للنموذج والسياق معًا، وهذا يكفي لـ Gemma 4 31B أو Qwen3.8-27B لكنه يترك بضعة GB فقط للسياق.',
          },
        ],
      },
      gemma31: {
        id: 'gemma-4-31b',
        title: '#1 Gemma 4 31B: خيار النثر لبطاقة GPU بذاكرة 24 GB',
        content: [
          '**Gemma 4 31B هو خيارنا الأول للنثر على معالج رسومي بذاكرة 24 GB أو جهاز Mac بذاكرة 32 GB.** نموذج كثيف بحجم 30.7B ‏(19–20 GB على Ollama) بسياق 256K ورخصة Apache 2.0. درجته المعيارية في EQ-Bench Creative Writing v3 هي 13.60 ودرجة Elo ‏1369، أما Qwen3.8-27B فله Elo أعلى (1670) ودرجة معيارية أقل (12.96)، فهذا الاختيار تحريري وليس ترتيب القائمة.',
          'تذكر بطاقة نموذج Google توليد النصوص، مثل القصائد والسيناريوهات، ضمن الاستخدامات المقصودة وتوصي بدرجة حرارة 1.0 وtop-p 0.95 وtop-k 64. مع 19–20 GB تبقى مساحة قليلة للسياق على بطاقة 24 GB، لذا أبقِ نافذة السياق معتدلة أو اختر Gemma 4 26B A4B (16–19 GB)، وهو نموذج مزيج خبراء ينشّط نحو 4B معامل لكل رمز وسجّل 1305 Elo في قائمة EQ-Bench نفسها.',
        ],
        columns: [
          'الخاصية',
          'القيمة',
        ],
        rows: [
          {
            'الخاصية': 'مناسب لـ',
            'القيمة': 'النثر على GPU بذاكرة 24 GB',
          },
          {
            'الخاصية': 'الأوزان (Ollama)',
            'القيمة': '19–20 GB',
          },
          {
            'الخاصية': 'السياق',
            'القيمة': '256K رمز',
          },
          {
            'الخاصية': 'الرخصة',
            'القيمة': 'Apache 2.0',
          },
          {
            'الخاصية': 'أمر Ollama',
            'القيمة': 'ollama run gemma4:31b',
          },
        ],
      },
      qwen27: {
        id: 'qwen3-8-27b',
        title: '#2 Qwen3.8-27B: خيار المشاريع الطويلة على العتاد نفسه',
        content: [
          '**Qwen3.8-27B هو خيار المشاريع الطويلة على GPU بذاكرة 24 GB.** هو نموذج كثيف بحجم 27B بحجم 18–19 GB على Ollama وسياق أصلي قدره 262,144 رمزًا (قابل للتمديد إلى 1,000,000 رمز بحسب بطاقة النموذج) ورخصة Apache 2.0.',
          'توجهه Alibaba للبرمجة والوكلاء والبحث، وبطاقة النموذج لا تذكر الكتابة الإبداعية. تسجل له EQ-Bench Creative Writing v3 ‏1670 Elo (الدرجة المعيارية 12.96)، وهو أعلى Elo بين نماذج هذا الدليل التي تتسع لها 24 GB. وضع التفكير مفعّل افتراضيًا، فأوقفه عند كتابة القصص.',
        ],
        columns: [
          'الخاصية',
          'القيمة',
        ],
        rows: [
          {
            'الخاصية': 'مناسب لـ',
            'القيمة': 'مشاريع الروايات، اتباع التعليمات',
          },
          {
            'الخاصية': 'الأوزان (Ollama)',
            'القيمة': '18–19 GB',
          },
          {
            'الخاصية': 'السياق',
            'القيمة': '256K رمز',
          },
          {
            'الخاصية': 'الرخصة',
            'القيمة': 'Apache 2.0',
          },
          {
            'الخاصية': 'أمر Ollama',
            'القيمة': 'ollama run qwen3.8:27b',
          },
        ],
      },
      smallerTiers: {
        id: 'smaller-tiers',
        title: '#3 اختيارات لـ 8 و12 و16 GB',
        content: [
          '**دون 24 GB تكون الخيارات أقل وأقل اختبارًا، لذا جرّب قبل أن تلتزم.** النماذج الأصغر تحافظ عمومًا على اتساق المشاهد الطويلة بدرجة أقل من الأكبر.',
        ],
        items: [
          '**8 GB: Qwen3.5 9B** (`qwen3.5:9b`، 6.6–7.6 GB، سياق 256K). نموذج حديث في فئة 8 GB على Ollama. لا توجد درجة إبداعية منشورة له، فجرّب مشاهدك الخاصة.',
          '**12 GB: Gemma 4 12B** (`gemma4:12b`، ‏7.7–8.0 GB، سياق 256K، رخصة Apache 2.0). تسجل له EQ-Bench Creative Writing v3 درجة معيارية 12.38 و1290 Elo.',
          '**16 GB: Gemma 4 12B** (`gemma4:12b`، 7.7–8.0 GB). النسخة نفسها المستخدمة على 12 GB، وتذهب الذاكرة الإضافية إلى نافذة سياق أطول. يتسع أيضًا Mistral Small 3 24B (`mistral-small:24b`، 14 GB، سياق 32K، Apache 2.0)، لكنه يترك نحو 2 GB فقط للسياق، وتضع EQ-Bench إصدار 2501 عند 705 Elo، أي أقل بكثير من Gemma 4 12B ‏(1290).',
        ],
      },
      llama70: {
        id: 'llama-3-3-70b',
        title: '#4 Llama 3.3 70B: النموذج المرجعي لذاكرة 48 GB فأكثر',
        content: [
          '**Llama 3.3 70B (`llama3.3:70b`، 43 GB، سياق 128K) هو أكبر نموذج في هذا الدليل ويحتاج إلى إعداد GPU بذاكرة 48 GB أو جهاز Mac بذاكرة موحدة 64 GB.** أصدرته Meta في ديسمبر 2024 برخصة Meta Llama 3.3 Community License، وهي رخصة خاصة وليست رخصة مفتوحة المصدر معتمدة من OSI.',
          'كانت إصدارات سابقة من هذه الصفحة تضعه أولًا في النثر. لم نعد نفعل ذلك: فهو غير مدرج في EQ-Bench Creative Writing v3 بينما تُدرج نماذج أحدث تتسع لها 24 GB، وإصدارات Llama الأحدث تسجل درجات منخفضة هناك (Llama 4 Maverick ‏858 Elo وLlama 4 Scout ‏781). احتفظ به إن كانت لديك الذاكرة وأعجبك أسلوبه.',
        ],
      },
      communityModels: {
        id: 'community-models',
        title: '#5 نماذج المجتمع ونماذج الرفض المنخفض',
        content: [
          '**نماذج الخيال من المجتمع أصبحت الآن طبقة ثانية، لا الخيار الافتراضي.** تحقق من رخصة كل نموذج قبل أي استخدام تجاري.',
        ],
        items: [
          '**Hermes 4.3 36B** (من Nous Research، رخصة Apache 2.0): مبني على ByteDance Seed-OSS-36B-Base، مع ملفات GGUF بدقة 4 إلى 8 بت على Hugging Face. تذكر Nous أنه أجاب على 74.60 % (دون استدلال) و72.29 % (مع استدلال) من مطالبات RefusalBench الخاص بها (رقم من المطوّر؛ القيمة الأعلى تعني رفضًا أقل). استخدمه عندما يرفض نموذج instruct مشهدًا خياليًا مشروعًا، وارفع درجة الحرارة فوق 0.6 المذكورة في البطاقة للنثر.',
          '**Fimbulvetr-11B-v2** (من Sao10K): نموذج مبني على Solar برخصة CC BY-NC 4.0، أي للاستخدام غير التجاري فقط. توصي البطاقة بإعدادات SillyTavern المسبقة. لم نجد له درجة معيار للكتابة الإبداعية.',
          '**Midnight-Rose-70B** (من sophosympatheia): دمج مبني على Llama 2 70B برخصة Llama 2 مع قيود موروثة؛ وتنصح البطاقة بنحو 6144 رمزًا من السياق. وهو ليس نموذج Llama 3.3.',
          'إذا وُجد تحويل GGUF لنموذج قديم فيمكنك تحميله في LM Studio أو عبر `ollama run hf.co/<user>/<repo>`؛ تحقق أولًا من رخصة ذلك المستودع تحديدًا.',
          'للاطلاع على سلوك الرفض والأخلاقيات والحدود راجع [Uncensored Local LLMs for Creative Writing: Ethics, Legality & Best Practices](/ar/power-local-llm/uncensored-local-llm-creative-writing-ethics). الاستضافة المحلية لا تغيّر القانون، ويبقى الكاتب مسؤولًا عمّا ينشره.',
        ],
      },
      cloudVsLocal: {
        id: 'cloud-vs-local',
        title: 'النماذج المحلية مقابل السحابية للكتابة',
        content: [
          '**تحقق النماذج السحابية المغلقة درجات أعلى في لوحات الكتابة الإبداعية؛ وتتفوق النماذج المحلية في الخصوصية والتكلفة والتحكم.**',
        ],
        items: [
          'في [EQ-Bench Creative Writing v3](https://eqbench.com/creative_writing.html) يتصدر GPT-6 Astra بدرجة 2175 Elo، يليه Kimi K3.1-Pro بدرجة 2170 ثم Claude Fable 5.1 بدرجة 2151.',
          'تنشر Kimi K3.1-Pro وKimi K3 ‏(2084) وGLM-5.3 ‏(2078) أوزانها، لكنها أكبر بكثير من فئات 8–48 GB في هذا الدليل. ومن النماذج التي تتسع لها 24 GB يسجل Qwen3.8-27B ‏1670 وGemma 4 31B ‏1369.',
          '**متى يكون المحلي هو الخيار الصحيح:** مخطوطات غير منشورة، وأعمال العملاء الخاضعة لاتفاقية NDA، والعمل دون اتصال، والمشاريع التي تهمّ فيها تكلفة الرمز.',
          '**سير العمل الهجين:** اكتب المسوّدات وولّد الأفكار محليًا؛ واستخدم نموذجًا سحابيًا فقط لصقل النصوص غير الحساسة بعد مراجعة شروط البيانات لدى المزوّد.',
          '**تفضّل ألا تشغّل النموذج بنفسك؟** راجع [مقارنة خمس خدمات كتابة سحابية لأدب البالغين](/ar/power-local-llm/uncensored-ai-writing-cloud). يُعالَج نصك في هذه الحالة على خوادم المزوّد، لذا راجع شروط البيانات لديه أولًا.',
        ],
      },
      writingJobs: {
        id: 'writing-jobs',
        title: 'أفضل نموذج محلي حسب مهمة الكتابة: العصف الذهني والمسودات والمقالات والتحرير',
        content: [
          '**اختر النموذج بحسب المهمة: نموذج صغير وسريع للمخططات، ونموذج بحجم 24 GB لمسودات الخيال، وجولة منفصلة بدرجة حرارة أقل للتصحيحات.** هذه اقتراحات تحريرية مبنية على بطاقات النماذج أعلاه وليست نتائج اختبار؛ ولم نجد لوحة ترتيب للكتابة الإبداعية تقيّم التحرير أو كتابة المقالات.',
        ],
        items: [
          '**العصف الذهني والمخططات:** السرعة أهم من جودة النثر، لذا يكفي Qwen3.5 9B (8 GB) أو Gemma 4 12B (12 GB). اطلب عشرة خيارات، واحتفظ باثنين وطوّرهما.',
          '**مسودات الخيال الأولى:** Gemma 4 31B للنثر أو Qwen3.8-27B للمشاريع الطويلة على 24 GB، مع نطاق أخذ العينات الخاص بالنثر من قسم الإعدادات.',
          '**المقالات والنصوص المعلوماتية المنظمة:** أعطِ النموذج مخططًا وولّد قسمًا بعد قسم. تذكر Alibaba العمل المهني والبحث ضمن تحسينات Qwen3.8-27B (بطاقة النموذج)، لذا فهو مرشح أول معقول على 24 GB؛ قارنه مع Gemma 4 31B على إحدى مقالاتك.',
          '**التحرير وإعادة الصياغة:** اتباع التعليمات أهم من البراعة الأسلوبية. جرّب درجة حرارة أقل (0.5–0.7 نطاق تحريري للبدء)، وحدّد ما يجب تغييره وما يُحتفظ به، مثل «صحّح القواعد فقط واحتفظ بصياغتي»، واطلب التغييرات في قائمة لتتحقق من كل تغيير.',
          '**المسودة والتحرير في جولتين:** اكتب المسودة بإعدادات النثر ثم شغّل جولة تحرير منفصلة بإعدادات أقل. فصل المهمتين يجعل كل مطالبة أقصر وأسهل في المراجعة.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'جرّب أي توصية على صفحة واحدة من نصك قبل استخدامها لمخطوطة كاملة.',
          },
        ],
      },
      otherLanguages: {
        id: 'other-languages',
        title: 'الكتابة باليابانية والصينية والكورية ولغات أخرى',
        content: [
          '**تبيّن بطاقات النماذج نطاق اللغات المدعومة لا جودة الكتابة، ولم نجد درجة كتابة إبداعية للنثر بلغات غير الإنجليزية؛ لذا جرّب كل توصية على مشهد بلغتك.** النطاق كما يذكره كل مطوّر:',
        ],
        items: [
          '**Gemma 4 31B و12B:** تذكر البطاقتان دعمًا جاهزًا لأكثر من 35 لغة وتدريبًا مسبقًا على أكثر من 140 لغة.',
          '**Qwen3.5 9B:** تقول البطاقة إن الدعم توسّع إلى 201 لغة ولهجة. ولا تذكر بطاقة Qwen3.8-27B عدد اللغات.',
          '**Mistral Small 3 24B:** تسرد البطاقة عشرات اللغات، منها الصينية واليابانية والكورية.',
          '**Llama 3.3 70B:** تسرد Meta ثماني لغات مدعومة (الإنجليزية والألمانية والفرنسية والإيطالية والبرتغالية والهندية والإسبانية والتايلاندية) وتنصح بعدم استخدامه بلغات أخرى دون ضبط دقيق وضمانات. اليابانية والصينية والكورية والعربية ليست في هذه القائمة.',
          '**طريقة الاختبار:** اكتب مطالبة النظام وطلب مشهد من نحو 300 كلمة باللغة المستهدفة، ثم تحقق من أن الصياغة طبيعية وأن مستوى التأدب أو الأسلوب هو ما طلبته.',
        ],
      },
      promptingSettings: {
        id: 'prompting-settings',
        title: 'إعدادات ومطالبات تحسّن الكتابة الإبداعية بنماذج LLM المحلية',
        content: [
          'خمس عادات يمكن أن تغيّر الناتج بقدر تبديل النموذج.',
        ],
        numberedItems: [
          '**اضبط أخذ العينات للنثر لا للبرمجة.** القيم الافتراضية لدى المطوّرين: Gemma 4 درجة حرارة 1.0 وtop-p 0.95 وtop-k 64؛ Qwen3.8 القيم 1.0 / 0.95 / top-k 20 في وضع التفكير و0.7 / 0.8 / top-k 20 دون تفكير؛ Hermes 4.3 القيم 0.6 / 0.95 / top-k 20. وكنطاق تحريري للبدء جرّب درجة حرارة 0.9–1.1 للنثر و0.7–0.85 للحوار المحكم.',
          '**أوقف وضع التفكير عند كتابة الخيال.** تخطّط نماذج الاستدلال قبل أن تكتب، مما قد يجعل المشاهد تبدو مصنوعة. يفكر Qwen3.8 افتراضيًا؛ في واجهة Ollama البرمجية اضبط `think` على `false` أو استخدم مفتاح التفكير في واجهتك.',
          '**سمِّ الأسلوب بدقة.** عبارة «اكتب بضمير المخاطب في زمن المضارع بجمل قصيرة ودون ظروف» تعمل أفضل من «اكتب خيالًا أدبيًا». ذكر اسم مؤلف يعطي تلميحًا أسلوبيًا؛ لا تنشر نصوصًا تعيد صياغة كلمات مؤلف حي.',
          '**استخدم مطالبة نظام ثابتة** تتضمن وجهة النظر والزمن النحوي والنوع الأدبي وبطاقة الشخصية وعينات من الصوت، وألصقها من جديد في بداية كل جلسة.',
          '**اعمل على أقسام وكبّر نافذة السياق.** ولّد نحو 500 كلمة في كل مرة وأعد ذكر ملخص قصير للقصة في كل جلسة جديدة، لأن النموذج لا يرى إلا ما يتسع له السياق. سياق Ollama الافتراضي محدود؛ اكتب في جلسة تفاعلية `/set parameter num_ctx 16384`. القيم الأكبر تستهلك ذاكرة أكثر.',
        ],
      },
      contextMemory: {
        id: 'context-memory',
        title: 'نافذة السياق والذاكرة: لماذا ينسى النموذج المحلي قصتك',
        content: [
          '**يحدد Ollama طول السياق الافتراضي بحسب VRAM لديك: 4K tokens عند أقل من 24 GiB، و32K من 24 إلى 48 GiB، و256K من 48 GiB فأكثر ([وثائق Ollama](https://docs.ollama.com/context-length)).** لذلك تبدأ بطاقة 16 GB بنافذة قد يملؤها مشهد طويل، وما يقع خارج النافذة لا يراه النموذج.',
        ],
        items: [
          '**كبّرها عن قصد:** اضبط `OLLAMA_CONTEXT_LENGTH` عند تشغيل الخادم، مثل `OLLAMA_CONTEXT_LENGTH=8192 ollama serve`، أو استخدم منزلق السياق في إعدادات تطبيق Ollama. السياق الأكبر يحتاج ذاكرة أكثر، فتأكد أن النموذج ما زال يتسع.',
          '**خطّط لميزانية النافذة:** تتشارك مطالبة النظام وبطاقة الشخصية والملخص والنص السابق والرد النافذة نفسها. وفق القاعدة التقريبية الشائعة البالغة نحو 0.75 كلمة إنجليزية لكل token (تقدير)، فإن 4096 tokens تعادل نحو 3000 كلمة في المجموع.',
          '**صغّر الذاكرة المؤقتة لا النموذج:** توثّق Ollama تفعيل Flash Attention عبر `OLLAMA_FLASH_ATTENTION=1` وتكميم ذاكرة السياق K/V عبر `OLLAMA_KV_CACHE_TYPE`. وبحسب [الأسئلة الشائعة لـ Ollama](https://docs.ollama.com/faq)، يستخدم `q8_0` نحو نصف ذاكرة `f16` الافتراضي مع فقدان دقة صغير جدًا، ويستخدم `q4_0` نحو الربع مع فقدان صغير إلى متوسط. الإعداد عام لكل النماذج ويتوقف أثره على النموذج، فقارن المشهد نفسه قبل التغيير وبعده.',
          '**احتفظ بملخص للقصة مع ذلك:** حتى النافذة الكبيرة لا تتسع لرواية كاملة. ملخص من 300 كلمة وبطاقة الشخصية في أول كل جلسة يكلفان سياقًا قليلًا ويحافظان على اتساق الأسماء والوقائع.',
        ],
      },
      modelfileSetup: {
        id: 'modelfile-setup',
        title: 'احفظ إعدادات الكتابة في Modelfile',
        content: [
          '**يحفظ Modelfile النموذج وقيم أخذ العينات وحجم السياق ومطالبة النظام مرة واحدة، فتبدأ كل جلسة بالإعداد نفسه.** يستخدم المثال قيم أخذ العينات التي تذكرها Google لـ Gemma 4؛ عدّل الأرقام ومطالبة النظام بما يناسب مشروعك.',
        ],
        items: [
          'احفظ النص باسم `Modelfile`، وأنشئ النموذج بالأمر `ollama create my-writer -f Modelfile` وشغّله بالأمر `ollama run my-writer` ([مرجع Modelfile](https://docs.ollama.com/modelfile)).',
          'إذا كرر النموذج العبارات فارفع `repeat_penalty` بخطوات صغيرة: يذكر مرجع Modelfile أن القيمة الافتراضية 1.0 (معطّل). قيم مثل 1.05–1.15 نطاق تحريري للبدء؛ والقيم العالية قد تشوّه النثر، فأعد اختبار المشهد نفسه في كل مرة.',
          'لـ Qwen3.8 في وضع عدم التفكير تذكر بطاقة النموذج أيضًا presence_penalty 1.5؛ استخدم قيم المطوّر لهذا النموذج بدل قيم Gemma أعلاه.',
        ],
        codeBlock: 'FROM gemma4:31b\nPARAMETER temperature 1.0\nPARAMETER top_p 0.95\nPARAMETER top_k 64\nPARAMETER num_ctx 8192\nSYSTEM """Act as a fiction co-writer. Write in close third person, past tense, short sentences. Keep the character sheet that follows consistent."""',
        codeLanguage: 'text',
      },
      poetryTips: {
        id: 'poetry-writing',
        title: 'أفضل النماذج مفتوحة الأوزان للشعر',
        content: [
          '**لم نجد لوحة متصدرين تقيّم الشعر على حدة، لذا يتبع اختيار الشعر الترتيب حسب فئة الذاكرة أعلاه.** للأشكال الصارمة (السوناتا والهايكو والفيلانيل) اخفض درجة الحرارة إلى 0.7–0.85 (نطاق تحريري) لأن الدرجات العالية تميل إلى كسر الوزن والقافية؛ أما الشعر الحر فينطبق عليه نطاق النثر.',
        ],
        items: [
          '**24 GB:** Gemma 4 31B أو Qwen3.8-27B. اطلب القصيدة القصيرة نفسها من كليهما واحتفظ بالصوت الذي تفضله.',
          '**الفئات الأصغر:** Gemma 4 12B (12 GB) أو Qwen3.5 9B (8 GB).',
          '**الأشكال الصارمة:** تعمل النماذج بالرموز لا بالمقاطع الصوتية، لذا عُدّ المقاطع وتحقق من القافية يدويًا.',
          '**حدّد الشكل صراحةً:** «اكتب هايكو (5-7-5 مقاطع) عن مطر الخريف» أو «اكتب سوناتة شكسبيرية (ABAB CDCD EFEF GG، بحر خماسي أيامبي) عن الفقد». المطالبات الغامضة مثل «اكتب قصيدة عن الحب» تعطي شعرًا حرًا عامًا.',
        ],
      },
      promptExamples: {
        id: 'prompt-examples',
        title: 'مطالبة ضعيفة مقابل مطالبة جيدة',
        items: [
          '❌ «اكتب قصة خيال فانتازي» → ✅ «اكتب مشهدًا فانتازيًا من 500 كلمة يفاوض فيه مهرّب تنينًا على قطع أثرية قديمة. استخدم تفاصيل حسية واجعل الحوار متوترًا.»',
          '❌ «اكتب شيئًا مثيرًا للاهتمام» → ✅ «اكتب مشهد افتتاحي من 300 كلمة عن عملية سطو تسوء. يكتشف البطل في منتصف المهمة أن شريكه خانه. استخدم جملًا قصيرة وحادة تناسب الإيقاع.»',
          '❌ «اكتب لغزًا» → ✅ «أكمل مشهد المحقق هذا: [النص السابق]. تدرك المحققة من تفصيلة واحدة أن المشتبه به يكذب. أظهر ولا تحكِ كيف تكتشف التناقض.»',
          '❌ «اجعله أكثر إثارة» → ✅ «أعد كتابة الفقرة السابقة بأسلوب الخيال النوار: حوار مقتضب، ومناجاة داخلية ساخرة، وتفاصيل حسية محددة (أصوات وروائح وملامس).»',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'ما أفضل LLM محلي للكتابة الإبداعية؟',
            a: 'Gemma 4 31B وQwen3.8-27B هما أفضل نقطتي بداية محليتين في هذا الترتيب، وتتسع لكل منهما بطاقة بذاكرة 24 GB ‏(أوزان 19–20 GB و18–19 GB). Gemma 4 31B خيارنا التحريري للنثر لأن درجته المعيارية في EQ-Bench Creative Writing v3 أعلى (13.60 مقابل 12.96)، مع أن Qwen3.8-27B أعلى في Elo ‏(1670 مقابل 1369). وQwen3.8-27B خيار المشاريع الطويلة. على البطاقات الأصغر استخدم Gemma 4 12B ‏(12 أو 16 GB). اختبر مرشحين على مشاهدك.',
          },
          {
            q: 'ما أفضل LLM محلي لكتابة القصص والروايات؟',
            a: 'اختر أكبر نموذج يتسع في ذاكرتك مع مساحة للسياق. يناسب Gemma 4 31B النثر على 24 GB، ويناسب Qwen3.8-27B مشاريع الروايات بسياقه 256K، ويُعد Llama 3.3 70B المرجع عند 48 GB فأكثر. وغالبًا ما تكون العقبة هي البنية: مخطط للأحداث وبطاقة للشخصيات وملخصات قصيرة للفصول تحافظ على اتساق مشروع طويل.',
          },
          {
            q: 'ما أفضل نموذج Ollama للكتابة الإبداعية؟',
            a: 'على 24 GB استخدم `ollama run gemma4:31b` للنثر أو `ollama run qwen3.8:27b` للمشاريع الطويلة. وعلى 12 أو 16 GB استخدم `gemma4:12b`، وعلى 8 GB `qwen3.5:9b`، وعلى 48 GB فأكثر `llama3.3:70b`. ارفع `num_ctx` للمشاهد الطويلة وأوقف التفكير عند كتابة الخيال.',
          },
          {
            q: 'ما أفضل نماذج LLM المحلية للكتابة بذاكرة VRAM لا تتجاوز 8 GB؟',
            a: 'يُعد Qwen3.5 9B (6.6–7.6 GB، سياق 256K) نموذجًا حديثًا في فئة 8 GB على Ollama. لا توجد له درجة إبداعية منشورة، فجرّب مشاهد اختبار خاصة بك وتوقع أن تحافظ النماذج الأصغر على تماسك المشاهد الطويلة بدرجة أقل من نماذج 24 GB.',
          },
          {
            q: 'ما أفضل نموذج مفتوح الأوزان للشعر؟',
            a: 'لم نجد لوحة متصدرين تقيّم الشعر على حدة، لذا اتبع الترتيب حسب فئة الذاكرة: Gemma 4 31B أو Qwen3.8-27B على 24 GB، وGemma 4 12B على 12 GB، وQwen3.5 9B على 8 GB. وللأشكال الصارمة مثل السوناتا والهايكو اخفض درجة الحرارة إلى 0.7–0.85 وتحقق من المقاطع والقافية يدويًا.',
          },
          {
            q: 'أي نموذج أحمّل في LM Studio للكتابة الإبداعية؟',
            a: 'ينطبق الترتيب نفسه. يشغّل LM Studio وOllama كلاهما ملفات GGUF المكمّمة، فلا يوجد نموذج خاص بـ LM Studio: ابحث عن اسم النموذج في متصفح النماذج في LM Studio وحمّل النسخة التي تتسع في ذاكرتك.',
          },
          {
            q: 'هل يتذكر النموذج الأجزاء السابقة من قصتي؟',
            a: 'فقط داخل نافذة السياق. تقدّم الخيارات الرئيسية في هذا الدليل من 32K إلى 256K رمز، لكن السياق الأطول يستهلك ذاكرة أكثر، وينسى النموذج كل ما هو خارج النافذة. في المشاريع الطويلة ابدأ كل جلسة بملخص قصير للقصة وبطاقة الشخصيات.',
          },
          {
            q: 'هل يمكن أن يحل LLM محلي محل Claude أو ChatGPT في الخيال؟',
            a: 'ليس بمستوى متصدري القائمة: في EQ-Bench Creative Writing v3 يسجل GPT-6 Astra ‏2175 Elo، بينما يسجل Qwen3.8-27B، الأعلى بين خيارات 24 GB في هذا الدليل، 1670. قد يكفي نموذج محلي على 24 GB لكتابة المسودات، وتبقى مخطوطاتك على جهازك. إعدادات التوليد وموجه النظام القوي تسد جزءًا من الفارق العملي.',
          },
          {
            q: 'هل يظهر أثر التكميم في الكتابة الإبداعية؟',
            a: 'قد يظهر، لأن النسخ ذات البتات الأقل تفقد بعض الدقة. لا نستشهد بدراسة عن الكتابة الإبداعية في هذا الشأن. النسخ الافتراضية في Ollama بدقة 4 بت؛ وإذا توفرت لديك مساحة ذاكرة فقارن نسخة بعدد بتات أعلى مع نسخة 4 بت على المشهد نفسه واحتفظ بما تفضله.',
          },
          {
            q: 'ما درجة الحرارة التي أستخدمها للكتابة الإبداعية؟',
            a: 'كنطاق تحريري للبدء: 0.9–1.1 للنثر و0.7–0.85 للحوار المحكم أو الأشكال الشعرية الصارمة. وقيم المطوّرين مرجع جيد: تذكر Google القيمة 1.0 (مع top-p 0.95 وtop-k 64) لـ Gemma 4، وتذكر Alibaba القيمة 1.0 في وضع التفكير و0.7 دون تفكير لـ Qwen3.8. أوقف وضع التفكير عند كتابة الخيال.',
          },
          {
            q: 'هل يمكنني استخدام مخرجات نماذج LLM المحلية في عمل تجاري؟',
            a: 'يعتمد ذلك على الرخصة. تُدرج Gemma 4 وQwen3.8 وMistral Small 3 وHermes 4.3 برخصة Apache 2.0، ويستخدم Llama 3.3 رخصة Meta Llama 3.3 Community License الخاصة، ورخصة Fimbulvetr-11B هي CC BY-NC 4.0 (غير تجارية). اقرأ الرخصة في بطاقة النموذج الذي تستخدمه تحديدًا. هذه ليست استشارة قانونية.',
          },
          {
            q: 'هل ما زال Fimbulvetr وMidnight-Rose يستحقان الاستخدام؟',
            a: 'فقط إذا فضّلت أسلوبهما. Fimbulvetr-11B-v2 نموذج مبني على Solar برخصة غير تجارية، وMidnight-Rose-70B دمج مبني على Llama 2 70B؛ وكلاهما أقدم من نماذج 2026 في هذا الدليل، ولم نجد درجة معيار للكتابة الإبداعية لأي منهما.',
          },
          {
            q: 'لماذا ينسى نموذجي المحلي بداية قصتي؟',
            a: 'لأن Ollama يبدأ بنافذة سياق صغيرة: بحسب وثائقه 4K tokens عند أقل من 24 GiB من VRAM، و32K من 24 إلى 48 GiB، و256K من 48 GiB فأكثر. لا يرى النموذج النص الواقع خارج النافذة. كبّر `OLLAMA_CONTEXT_LENGTH` (يتطلب ذاكرة أكثر) وابدأ كل جلسة بملخص قصير للقصة وبطاقة الشخصية.',
          },
          {
            q: 'كيف أمنع النموذج المحلي من تكرار نفسه؟',
            a: 'تحقق بالترتيب: هل نافذة السياق كبيرة بما يكفي للمطالبة والنص السابق، وهل وضع التفكير متوقف، وهل درجة الحرارة ليست منخفضة جدًا؟ إن لم يكفِ ذلك فارفع `repeat_penalty` بخطوات صغيرة؛ يذكر مرجع Modelfile في Ollama أن القيمة الافتراضية 1.0 (معطّل). القيم الكبيرة قد تشوّه النثر، لذا قارن المشهد نفسه قبل التغيير وبعده.',
          },
          {
            q: 'ما أفضل LLM محلي للتحرير وإعادة الصياغة؟',
            a: 'لم نجد لوحة ترتيب للكتابة الإبداعية تقيّم التحرير، لذا هذا اقتراح تحريري: استخدم أكبر نموذج يتبع التعليمات جيدًا ويتسع له ذاكرتك، مثل Qwen3.8-27B أو Gemma 4 31B على 24 GB أو Gemma 4 12B على 12 GB، بدرجة حرارة أقل (0.5–0.7 نطاق للبدء). حدّد ما يجب تغييره وما يُحتفظ به واطلب التغييرات في قائمة. جرّب على صفحة من نصك.',
          },
          {
            q: 'هل تستطيع نماذج LLM المحلية كتابة خيال جيد باليابانية أو الصينية أو الكورية؟',
            a: 'يختلف نطاق اللغات بحسب البطاقة: تذكر Gemma 4 دعمًا جاهزًا لأكثر من 35 لغة (تدريب مسبق على أكثر من 140)، وQwen3.5 9B 201 لغة ولهجة، وتسرد Mistral Small 3 الصينية واليابانية والكورية؛ أما Llama 3.3 فتسرد ثماني لغات ليس بينها هذه الثلاث. تصف البطاقات نطاق الدعم لا جودة النثر، ولم نجد درجة إبداعية للنثر بغير الإنجليزية. قبل أن تقرر، جرّب مشهدًا من نحو 300 كلمة بلغتك.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[مكتبة Ollama: Gemma 4](https://ollama.com/library/gemma4) -- الوسوم وأحجام التنزيل ونوافذ السياق',
          '[مكتبة Ollama: Qwen3.8](https://ollama.com/library/qwen3.8) و[Qwen3.5](https://ollama.com/library/qwen3.5) -- الوسوم والأحجام ونوافذ السياق',
          '[مكتبة Ollama: Mistral Small](https://ollama.com/library/mistral-small) و[Llama 3.3](https://ollama.com/library/llama3.3) -- الوسوم والأحجام والسياق وملاحظات الترخيص',
          '[Hugging Face: بطاقة Gemma 4 31B](https://huggingface.co/google/gemma-4-31B-it) و[Gemma 4 12B](https://huggingface.co/google/gemma-4-12B-it) -- الرخصة وطول السياق وقيم أخذ العينات',
          '[Hugging Face: بطاقة Qwen3.8-27B](https://huggingface.co/Qwen/Qwen3.8-27B) -- الرخصة والسياق الأصلي وأخذ العينات الموصى به',
          '[Hugging Face: Hermes 4.3 36B](https://huggingface.co/NousResearch/Hermes-4.3-36B) -- النموذج الأساسي والرخصة وأرقام RefusalBench وملفات GGUF',
          '[Hugging Face: Fimbulvetr-11B-v2](https://huggingface.co/Sao10K/Fimbulvetr-11B-v2) و[Midnight-Rose-70B](https://huggingface.co/sophosympatheia/Midnight-Rose-70B-v2.0.3) -- النماذج الأساسية والتراخيص',
          '[EQ-Bench Creative Writing v3](https://eqbench.com/creative_writing.html) -- كل درجات الكتابة الإبداعية في هذه الصفحة',
          '[وثائق Ollama: thinking](https://docs.ollama.com/capabilities/thinking) -- المعامل `think`',
          '[وثائق Ollama: طول السياق](https://docs.ollama.com/context-length) -- السياق الافتراضي بحسب VRAM وطريقة تغييره',
          '[وثائق Ollama: الأسئلة الشائعة](https://docs.ollama.com/faq) -- Flash Attention وتكميم ذاكرة K/V',
          '[وثائق Ollama: Modelfile](https://docs.ollama.com/modelfile) -- القيم الافتراضية لـ PARAMETER وSYSTEM و`ollama create`',
          'بطاقات النماذج على Hugging Face: [Qwen3.5 9B](https://huggingface.co/Qwen/Qwen3.5-9B) و[Mistral Small 3 24B](https://huggingface.co/mistralai/Mistral-Small-24B-Instruct-2501) و[Llama 3.3 70B](https://huggingface.co/meta-llama/Llama-3.3-70B-Instruct) -- اللغات المدعومة والتراخيص',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'أخطاء شائعة عند اختيار النماذج المحلية واستخدامها للكتابة',
        items: [
          '**الاختيار حسب ترتيب معيار عام.** لوحات البرمجة والاستدلال لا تقول الكثير عن النثر. راجع قوائم الإبداع مثل EQ-Bench ثم جرّب على مشاهدك.',
          '**استخدام أخذ عينات خاص بالبرمجة.** درجة الحرارة 0.2–0.4 تميل إلى نثر مسطّح؛ والكتابة الإبداعية تحتاج نحو 0.9–1.1 (نطاق تحريري).',
          '**ترك وضع التفكير مفعّلًا.** المخرجات المبنية على التخطيط قد تبدو مصنوعة. أوقفه عند كتابة الخيال.',
          '**تجاهل ذاكرة السياق.** نموذج بحجم 19–20 GB يترك مساحة قليلة على بطاقة 24 GB بمجرد تكبير نافذة السياق.',
          '**مطالبات هزيلة.** «اكتب قصة» يعطي ناتجًا عامًا؛ أضف وجهة النظر والزمن والطول وبطاقة الشخصية وقيدًا صريحًا.',
          '**التحرير داخل نافذة الدردشة.** ولّد في الدردشة وراجع في محرر نصوص؛ فمراجعتك للنثر بنفسك هي ما يبقي الصوت صوتك.',
          '**الاعتماد على نافذة السياق الافتراضية.** يبدأ Ollama بـ 4K tokens عند أقل من 24 GiB من VRAM، فقد يخرج مشهد طويل مع بطاقة الشخصية من الرؤية دون تنبيه. اضبط طول السياق بنفسك.',
          '**استخدام الإعدادات نفسها للمسودة والتحرير.** جولة بدرجة حرارة عالية مناسبة للأفكار وسيئة لتصحيح القواعد؛ استخدم جولة ثانية بدرجة حرارة أقل للتصحيحات.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[أفضل نماذج LLM المحلية 2026](/ar/local-llms/best-local-llms) -- ترتيب عام لجميع الاستخدامات',
          '[كم VRAM تحتاج نماذج LLM المحلية؟](/ar/local-llms/how-much-vram-local-llm) -- احسب متطلبات الذاكرة لأي نموذج وتكميم',
          '[دليل الضبط الدقيق لنماذج LLM المحلية](/ar/local-llms/fine-tuning-local-llms-lora) -- كيف يعمل الضبط الدقيق بـ LoRA على عتاد استهلاكي',
          '[مقارنة Ollama وLM Studio](/ar/local-llms/ollama-vs-lm-studio) -- أي أداة تناسب مسارات العمل الإبداعية',
          '[شرح درجة الحرارة وTop-P](/ar/prompt-engineering/temperature-and-top-p-control-ai-creativity) -- تحكّم في المخرجات الإبداعية',
          '[أفضل نماذج LLM المحلية للكتابة الإبداعية: الدليل الموسّع](/ar/power-local-llm/best-local-llm-creative-writing) -- الواجهات وبناء العوالم ونماذج الرفض المنخفض حسب فئة VRAM',
          '[أدوات الكتابة بالذكاء الاصطناعي دون رقابة في السحابة](/ar/power-local-llm/uncensored-ai-writing-cloud) -- مقارنة خمس خدمات مستضافة لأدب البالغين',
          '[Uncensored Local LLMs for Creative Writing: Ethics, Legality & Best Practices](/ar/power-local-llm/uncensored-local-llm-creative-writing-ethics) -- سلوك الرفض والحدود',
          '[كيفية تثبيت Ollama](/ar/local-llms/how-to-install-ollama) -- إعداد بيئة التشغيل المستخدمة في هذا الدليل',
          '[دليل أوامر Ollama](/ar/local-llms/ollama-command-guide) -- أوامر شائعة لتشغيل النماذج وعرضها وحذفها',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    theme: 'Best Models',
    title: 'Melhores LLMs locais para escrita criativa em 2026: ficção, poesia e textos longos por VRAM',
    seoTitle: 'Melhores LLMs locais para escrita criativa 2026 por VRAM',
    intro: 'Gemma 4 31B e Qwen3.8-27B são os dois modelos locais para começar na escrita criativa: ambos cabem em uma GPU de 24 GB. Este guia classifica modelos de pesos abertos para ficção, poesia e textos longos por faixa de memória (8, 12, 16, 24 e 48 GB), com tags do Ollama, licenças e a base do ranking.',
    metaDescription: 'Melhores LLMs locais para escrita criativa, contos e poesia em 2026: Gemma 4 31B e Qwen3.8-27B com 24 GB, mais opções para 8, 12, 16 e 48 GB com tags.',
    twitterDescription: 'Melhores LLMs locais para escrita criativa em 2026 por VRAM: Gemma 4 31B, Qwen3.8-27B, Gemma 4 12B, Llama 3.3 70B. Com licenças e tags do Ollama.',
    heroImage: '/images/best-local-llms-for-creative-writing-hero-pt.webp',
    publishDate: '2026-04-04',
    leadAnswerBlock: '**Gemma 4 31B e Qwen3.8-27B são os dois LLMs locais para começar na escrita criativa; ambos cabem em uma GPU de 24 GB.** O Gemma 4 31B é a escolha de prosa e o Qwen3.8-27B a de projetos longos. Ranking editorial, não um teste da PromptQuorum.',
    audience: 'Iniciantes rodando o primeiro LLM local em hardware de consumo',
    dateModified: '2026-12-18',
    readTime: '9 min de leitura',
    educationalLevel: 'Beginner',
    primaryTerm: 'LLM local escrita criativa',
    toc: [
      {
        label: 'Pontos principais',
        anchor: '#key-takeaways',
      },
      {
        label: 'Base do ranking',
        anchor: '#ranking-basis',
      },
      {
        label: 'Melhor modelo por faixa de memória',
        anchor: '#best-by-memory',
      },
      {
        label: '#1 Gemma 4 31B',
        anchor: '#gemma-4-31b',
      },
      {
        label: '#2 Qwen3.8-27B',
        anchor: '#qwen3-8-27b',
      },
      {
        label: '#3 Opções para 8, 12 e 16 GB',
        anchor: '#smaller-tiers',
      },
      {
        label: '#4 Llama 3.3 70B',
        anchor: '#llama-3-3-70b',
      },
      {
        label: '#5 Modelos da comunidade e de baixa recusa',
        anchor: '#community-models',
      },
      {
        label: 'Local versus nuvem',
        anchor: '#cloud-vs-local',
      },
      {
        label: 'Melhores modelos por tipo de escrita',
        anchor: '#writing-jobs',
      },
      {
        label: 'Escrever em outros idiomas além do inglês',
        anchor: '#other-languages',
      },
      {
        label: 'Ajustes e prompts',
        anchor: '#prompting-settings',
      },
      {
        label: 'Janela de contexto e memória',
        anchor: '#context-memory',
      },
      {
        label: 'Salvar suas configurações em um Modelfile',
        anchor: '#modelfile-setup',
      },
      {
        label: 'Melhores modelos para poesia',
        anchor: '#poetry-writing',
      },
      {
        label: 'Prompt ruim versus prompt bom',
        anchor: '#prompt-examples',
      },
      {
        label: 'Erros comuns',
        anchor: '#common-mistakes',
      },
      {
        label: 'Leitura relacionada',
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
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Gemma 4 31B (prosa) e Qwen3.8-27B (projetos longos) são os melhores pontos de partida locais para escrita criativa em uma GPU de 24 GB; em outras faixas de memória use Qwen3.5 9B, Gemma 4 12B ou Llama 3.3 70B.',
          },
          {
            type: 'plain-terms',
            text: 'Escolha o maior modelo que caiba na sua memória com folga para o contexto. Em uma placa de 24 GB, isso significa Gemma 4 31B para prosa ou Qwen3.8-27B para projetos longos. A escrita criativa não tem uma única resposta certa: teste dois candidatos com suas próprias cenas e fique com a voz de que você mais gosta.',
          },
        ],
        items: [
          '**Gemma 4 31B é a escolha para prosa em 24 GB.** Cerca de 19–20 GB, contexto de 256K, Apache 2.0 e a maior nota de rubrica entre as duas escolhas de 24 GB no EQ-Bench Creative Writing v3 (13.60 contra 12.96); o Qwen3.8-27B está à frente em Elo (1670 contra 1369).',
          '**Qwen3.8-27B é a escolha para projetos longos.** 18–19 GB no Ollama, contexto de 256K, Apache 2.0 e 1670 Elo no EQ-Bench Creative Writing v3. O model card não cita escrita criativa, então teste a voz dele com suas próprias cenas.',
          '**Escolha primeiro pela memória.** 8 GB: Qwen3.5 9B. 12–16 GB: Gemma 4 12B. 24 GB: Gemma 4 31B ou Qwen3.8-27B. 48 GB ou mais: Llama 3.3 70B.',
          '**Modelos antigos da comunidade deixaram de ser o padrão.** Fimbulvetr-11B (CC BY-NC 4.0, não comercial) e Midnight-Rose-70B (uma mescla de Llama 2) são anteriores aos modelos acima; use-os só se preferir a voz deles.',
          '**Ajuste a amostragem para prosa, não para código.** Comece com temperatura 0.9–1.1 (faixa editorial; o Google indica 1.0 para o Gemma 4) e desligue o modo de raciocínio.',
          '**Aumente o tamanho do contexto do Ollama para cenas longas.** Abaixo de 24 GiB de VRAM, o Ollama começa com uma janela de 4K tokens, então o modelo pode perder o início de uma cena; defina uma janela maior, mantenha um resumo curto da história e veja as seções de configurações abaixo.',
          '**O topo do ranking está fora do alcance de um hardware doméstico.** No EQ-Bench Creative Writing v3, o GPT-6 Astra (fechado) marca 2175 Elo e o Kimi K3.1-Pro, de pesos abertos, 2170; as duas escolhas de 24 GB marcam bem menos. Modelos locais ganham em privacidade, custo e controle.',
        ],
      },
      rankingBasis: {
        id: 'ranking-basis',
        title: 'Base do ranking (e o que ele não é)',
        content: [
          '**Este é um ranking editorial montado a partir de fichas de modelo, da biblioteca do Ollama e de placares públicos. A PromptQuorum não executou um novo teste de escrita com pontuação para ele.** A escrita criativa não tem uma única resposta certa; por isso os benchmarks a medem de forma imperfeita e os placares divergem.',
        ],
        items: [
          '**Tamanhos e contexto:** lidos nas páginas da biblioteca do Ollama de [Gemma 4](https://ollama.com/library/gemma4), [Qwen3.8](https://ollama.com/library/qwen3.8), [Qwen3.5](https://ollama.com/library/qwen3.5), [Mistral Small](https://ollama.com/library/mistral-small) e [Llama 3.3](https://ollama.com/library/llama3.3). Os tamanhos são os de download das versões de 4 bits padrão; a memória de contexto é adicional.',
          '**Licenças e valores de amostragem:** lidos nas fichas de modelo do Hugging Face listadas em Fontes.',
          '**Notas de escrita criativa:** [EQ-Bench Creative Writing v3](https://eqbench.com/creative_writing.html), um benchmark julgado por um LLM que publica um ranking Elo e uma nota de rubrica separada, que podem ordenar dois modelos de formas diferentes. Todas as notas desta página vêm dessa única lista.',
          '**Os rótulos «melhor para»** são recomendações editoriais baseadas nessas fontes, não resultados medidos.',
          '**Teste cada escolha você mesmo com quatro prompts:** continuar uma cena por 500 palavras (tom e voz), escrever um parágrafo no estilo de um autor citado (o estilo muda?), escrever um conto de 1.000 palavras com final surpreendente (preparação e desfecho) e escrever um diálogo entre dois personagens (as vozes são distintas?).',
          'Para mais detalhes sobre interfaces, construção de mundos e modelos de baixa recusa, veja o [guia ampliado de escrita criativa](/pt/power-local-llm/best-local-llm-creative-writing).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Trate cada escolha como uma hipótese inicial: passe as mesmas três cenas por dois candidatos e fique com aquele cuja voz você prefere.',
          },
        ],
      },
      bestByMemory: {
        id: 'best-by-memory',
        title: 'Melhor LLM local para escrita criativa por faixa de memória',
        content: [
          '**Escolha primeiro pela memória: o modelo precisa caber com folga para o contexto.** Os tamanhos são de download no Ollama com a quantização padrão de 4 bits; a memória de contexto (cache KV) é adicional, cerca de 2–6 GB em cenas longas (estimativa).',
        ],
        columns: [
          'Sua memória',
          'Modelo (tag do Ollama)',
          'Pesos',
          'Contexto',
        ],
        rows: [
          {
            'Sua memória': 'GPU de 8 GB',
            'Modelo (tag do Ollama)': 'Qwen3.5 9B (qwen3.5:9b)',
            Pesos: '6.6–7.6 GB',
            Contexto: '256K',
          },
          {
            'Sua memória': 'GPU de 12 GB',
            'Modelo (tag do Ollama)': 'Gemma 4 12B (gemma4:12b)',
            Pesos: '7.7–8.0 GB',
            Contexto: '256K',
          },
          {
            'Sua memória': 'GPU de 16 GB',
            'Modelo (tag do Ollama)': 'Gemma 4 12B (gemma4:12b)',
            Pesos: '7.7–8.0 GB',
            Contexto: '256K',
          },
          {
            'Sua memória': 'GPU de 24 GB / Mac de 32 GB',
            'Modelo (tag do Ollama)': 'Gemma 4 31B (gemma4:31b)',
            Pesos: '19–20 GB',
            Contexto: '256K',
          },
          {
            'Sua memória': 'GPU de 24 GB / Mac de 32 GB',
            'Modelo (tag do Ollama)': 'Qwen3.8-27B (qwen3.8:27b)',
            Pesos: '18–19 GB',
            Contexto: '256K',
          },
          {
            'Sua memória': 'GPU de 24 GB, mais rápido',
            'Modelo (tag do Ollama)': 'Gemma 4 26B A4B (gemma4:26b)',
            Pesos: '16–19 GB',
            Contexto: '256K',
          },
          {
            'Sua memória': 'GPU de 48 GB / Mac de 64 GB',
            'Modelo (tag do Ollama)': 'Llama 3.3 70B (llama3.3:70b)',
            Pesos: '43 GB',
            Contexto: '128K',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'No Mac, a memória unificada é compartilhada com o macOS. Em um Mac de 32 GB, conte com cerca de 24 GB utilizáveis para modelo e contexto, o que comporta o Gemma 4 31B ou o Qwen3.8-27B, mas deixa poucos GB para o contexto.',
          },
        ],
      },
      gemma31: {
        id: 'gemma-4-31b',
        title: '#1 Gemma 4 31B: escolha de prosa para uma GPU de 24 GB',
        content: [
          '**Gemma 4 31B é a nossa primeira escolha para prosa em uma GPU de 24 GB ou um Mac de 32 GB.** É um modelo denso de 30.7B (19–20 GB no Ollama) com contexto de 256K sob Apache 2.0. No EQ-Bench Creative Writing v3 ele tem rubrica 13.60 e 1369 Elo; o Qwen3.8-27B tem Elo maior (1670) e rubrica menor (12.96), portanto esta é uma escolha editorial, não a do ranking.',
          'A ficha do modelo do Google lista geração de texto, como poemas e roteiros, entre os usos previstos e recomenda temperatura 1.0, top-p 0.95 e top-k 64. Com 19–20 GB sobra pouco espaço para contexto em uma placa de 24 GB; por isso mantenha a janela de contexto moderada ou escolha o Gemma 4 26B A4B (16–19 GB), um modelo de mistura de especialistas que ativa cerca de 4B parâmetros por token e marcou 1305 Elo na mesma lista do EQ-Bench.',
        ],
        columns: [
          'Característica',
          'Valor',
        ],
        rows: [
          {
            'Característica': 'Ideal para',
            Valor: 'Prosa em uma GPU de 24 GB',
          },
          {
            'Característica': 'Pesos (Ollama)',
            Valor: '19–20 GB',
          },
          {
            'Característica': 'Contexto',
            Valor: '256K tokens',
          },
          {
            'Característica': 'Licença',
            Valor: 'Apache 2.0',
          },
          {
            'Característica': 'Comando do Ollama',
            Valor: 'ollama run gemma4:31b',
          },
        ],
      },
      qwen27: {
        id: 'qwen3-8-27b',
        title: '#2 Qwen3.8-27B: escolha para projetos longos no mesmo hardware',
        content: [
          '**O Qwen3.8-27B é a escolha para projetos longos em uma GPU de 24 GB.** É um modelo denso de 27B com 18–19 GB no Ollama e 262,144 tokens de contexto nativo (extensível a 1,000,000 de tokens segundo a ficha do modelo) sob Apache 2.0.',
          'A Alibaba o posiciona para programação, agentes e pesquisa, e o model card não cita escrita criativa. O EQ-Bench Creative Writing v3 lista 1670 Elo (rubrica 12.96), o maior Elo entre os modelos deste guia que cabem em 24 GB. O modo de raciocínio vem ativado; desative para ficção.',
        ],
        columns: [
          'Característica',
          'Valor',
        ],
        rows: [
          {
            'Característica': 'Ideal para',
            Valor: 'Projetos de romance, instruções',
          },
          {
            'Característica': 'Pesos (Ollama)',
            Valor: '18–19 GB',
          },
          {
            'Característica': 'Contexto',
            Valor: '256K tokens',
          },
          {
            'Característica': 'Licença',
            Valor: 'Apache 2.0',
          },
          {
            'Característica': 'Comando do Ollama',
            Valor: 'ollama run qwen3.8:27b',
          },
        ],
      },
      smallerTiers: {
        id: 'smaller-tiers',
        title: '#3 Opções para 8, 12 e 16 GB',
        content: [
          '**Abaixo de 24 GB a escolha é menor e menos comprovada; por isso teste antes de se decidir.** Modelos menores costumam manter cenas longas coerentes com menos confiabilidade do que os maiores.',
        ],
        items: [
          '**8 GB: Qwen3.5 9B** (`qwen3.5:9b`, 6.6–7.6 GB, contexto de 256K). Um modelo recente da classe de 8 GB no Ollama. Não há pontuação criativa publicada; rode suas próprias cenas.',
          '**12 GB: Gemma 4 12B** (`gemma4:12b`, 7.7–8.0 GB, contexto de 256K, Apache 2.0). O EQ-Bench Creative Writing v3 lista rubrica 12.38 e 1290 Elo.',
          '**16 GB: Gemma 4 12B** (`gemma4:12b`, 7.7–8.0 GB). A mesma versão usada com 12 GB; a memória extra vai para uma janela de contexto mais longa. O Mistral Small 3 24B (`mistral-small:24b`, 14 GB, contexto de 32K, Apache 2.0) também cabe, mas sobram só cerca de 2 GB para o contexto, e o EQ-Bench lista a versão 2501 com 705 Elo, bem abaixo do Gemma 4 12B (1290).',
        ],
      },
      llama70: {
        id: 'llama-3-3-70b',
        title: '#4 Llama 3.3 70B: modelo de referência com 48 GB ou mais',
        content: [
          '**O Llama 3.3 70B (`llama3.3:70b`, 43 GB, contexto de 128K) é o maior modelo deste guia e exige uma configuração de GPU de 48 GB ou um Mac com 64 GB de memória unificada.** A Meta o lançou em dezembro de 2024 sob a Meta Llama 3.3 Community License, uma licença própria e não uma licença de código aberto aprovada pela OSI.',
          'Versões anteriores desta página o colocavam em primeiro para prosa. Não fazemos mais isso: ele não aparece no EQ-Bench Creative Writing v3, enquanto modelos mais novos que cabem em 24 GB aparecem, e as versões mais recentes do Llama pontuam baixo ali (Llama 4 Maverick 858 Elo, Llama 4 Scout 781). Mantenha-o se tiver memória e gostar da voz dele.',
        ],
      },
      communityModels: {
        id: 'community-models',
        title: '#5 Modelos da comunidade e de baixa recusa',
        content: [
          '**Os modelos de ficção da comunidade agora são uma segunda camada, não o padrão.** Verifique a licença de cada modelo antes de qualquer uso comercial.',
        ],
        items: [
          '**Hermes 4.3 36B** (Nous Research, Apache 2.0): baseado no ByteDance Seed-OSS-36B-Base, com arquivos GGUF de 4 a 8 bits no Hugging Face. A Nous informa que ele respondeu 74.60 % (sem raciocínio) e 72.29 % (com raciocínio) dos prompts do próprio RefusalBench (dado do desenvolvedor; valor maior significa menos recusas). Use-o quando um modelo instruct recusar uma cena de ficção legítima e aumente a temperatura acima dos 0.6 da ficha para prosa.',
          '**Fimbulvetr-11B-v2** (Sao10K): um modelo baseado em Solar sob CC BY-NC 4.0, ou seja, só para uso não comercial. A ficha recomenda presets do SillyTavern. Não encontramos pontuação de benchmark de escrita criativa para ele.',
          '**Midnight-Rose-70B** (sophosympatheia): uma mescla baseada no Llama 2 70B, sob a licença do Llama 2 mais restrições herdadas; a ficha aconselha cerca de 6144 tokens de contexto. Não é um modelo Llama 3.3.',
          'Se existir uma conversão GGUF de um modelo antigo, você pode carregá-la no LM Studio ou com `ollama run hf.co/<user>/<repo>`; verifique antes a licença desse repositório específico.',
          'Sobre comportamento de recusa, ética e limites, veja [Uncensored Local LLMs for Creative Writing: Ethics, Legality & Best Practices](/pt/power-local-llm/uncensored-local-llm-creative-writing-ethics). Hospedar localmente não muda a lei, e quem escreve continua responsável pelo que publica.',
        ],
      },
      cloudVsLocal: {
        id: 'cloud-vs-local',
        title: 'Modelos locais versus modelos na nuvem para escrever',
        content: [
          '**Modelos fechados na nuvem pontuam mais alto nos placares de escrita criativa; modelos locais ganham em privacidade, custo e controle.**',
        ],
        items: [
          'No [EQ-Bench Creative Writing v3](https://eqbench.com/creative_writing.html), o GPT-6 Astra lidera com 2175 Elo, seguido do Kimi K3.1-Pro com 2170 e do Claude Fable 5.1 com 2151.',
          'Kimi K3.1-Pro, Kimi K3 (2084) e GLM-5.3 (2078) publicam os pesos, mas são grandes demais para as faixas de 8–48 GB deste guia. Entre os modelos que cabem em 24 GB, o Qwen3.8-27B está em 1670 e o Gemma 4 31B em 1369.',
          '**Quando o local é a escolha certa:** manuscritos inéditos, trabalho para clientes sob NDA, trabalho offline e projetos em que o custo por token pesa.',
          '**Fluxo híbrido:** esboce e faça brainstorming localmente; use um modelo na nuvem apenas para o polimento de textos não sensíveis, depois de conferir os termos de dados do provedor.',
          '**Prefere não rodar um modelo por conta própria?** Veja a [comparação de cinco serviços de escrita na nuvem para ficção adulta](/pt/power-local-llm/uncensored-ai-writing-cloud). Nesse caso, seu texto é processado nos servidores do provedor, então confira antes os termos de dados.',
        ],
      },
      writingJobs: {
        id: 'writing-jobs',
        title: 'Melhor modelo local por tipo de escrita: ideias, rascunhos, artigos e revisão',
        content: [
          '**Combine o modelo com a tarefa: um modelo pequeno e rápido para esboços, um modelo de 24 GB para rascunhos de ficção e uma passada com temperatura mais baixa para as correções.** São sugestões editoriais baseadas nas fichas de modelo acima, não resultados de testes; não encontramos ranking de escrita criativa que avalie revisão ou redação de artigos.',
        ],
        items: [
          '**Brainstorming e esboços:** velocidade importa mais que prosa, então Qwen3.5 9B (8 GB) ou Gemma 4 12B (12 GB) bastam. Peça dez opções, fique com duas e desenvolva-as.',
          '**Primeiros rascunhos de ficção:** Gemma 4 31B para prosa ou Qwen3.8-27B para projetos longos em 24 GB, com a faixa de amostragem para prosa da seção de configurações.',
          '**Artigos e textos informativos estruturados:** dê ao modelo um esboço e gere seção por seção. A Alibaba cita trabalho profissional e pesquisa entre os ganhos do Qwen3.8-27B (ficha do modelo), então ele é um primeiro candidato razoável em 24 GB; compare-o com o Gemma 4 31B em um artigo seu.',
          '**Revisão e reescrita:** seguir instruções importa mais que estilo. Experimente uma temperatura mais baixa (0.5–0.7 é uma faixa editorial inicial), diga o que mudar e o que manter, por exemplo «corrija só a gramática, mantenha minhas palavras», e peça as alterações em lista para conferir uma a uma.',
          '**Rascunho e revisão em duas passadas:** escreva o rascunho com as configurações de prosa e depois faça uma passada de revisão separada com as configurações mais baixas. Separar as duas tarefas deixa cada prompt mais curto e fácil de conferir.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Teste cada recomendação em uma página do seu próprio texto antes de usá-la em um manuscrito inteiro.',
          },
        ],
      },
      otherLanguages: {
        id: 'other-languages',
        title: 'Escrever em japonês, chinês, coreano e outros idiomas',
        content: [
          '**As fichas de modelo informam a cobertura de idiomas, não a qualidade da escrita, e não encontramos pontuação de escrita criativa para prosa fora do inglês; por isso, teste cada recomendação com uma cena no seu próprio idioma.** Cobertura conforme cada fabricante:',
        ],
        items: [
          '**Gemma 4 31B e 12B:** as fichas indicam suporte pronto para uso a mais de 35 idiomas e pré-treinamento em mais de 140 idiomas.',
          '**Qwen3.5 9B:** segundo a ficha, o suporte foi ampliado para 201 idiomas e dialetos. A ficha do Qwen3.8-27B não informa um número de idiomas.',
          '**Mistral Small 3 24B:** a ficha lista dezenas de idiomas, incluindo chinês, japonês e coreano.',
          '**Llama 3.3 70B:** a Meta lista oito idiomas suportados (inglês, alemão, francês, italiano, português, hindi, espanhol e tailandês) e desaconselha o uso em outros idiomas sem fine-tuning e salvaguardas. Japonês, chinês, coreano e árabe não constam dessa lista.',
          '**Como testar:** escreva o prompt de sistema e um pedido de cena de 300 palavras no idioma de destino e verifique se a redação soa natural e se o nível de cortesia ou de registro é o que você pediu.',
        ],
      },
      promptingSettings: {
        id: 'prompting-settings',
        title: 'Ajustes e prompts que melhoram a escrita criativa com LLMs locais',
        content: [
          'Cinco hábitos podem mudar o resultado tanto quanto trocar de modelo.',
        ],
        numberedItems: [
          '**Ajuste a amostragem para prosa, não para código.** Valores dos fabricantes: Gemma 4 temperatura 1.0, top-p 0.95, top-k 64; Qwen3.8 1.0 / 0.95 / top-k 20 no modo de raciocínio e 0.7 / 0.8 / top-k 20 sem raciocínio; Hermes 4.3 0.6 / 0.95 / top-k 20. Como faixa editorial inicial, experimente temperatura 0.9–1.1 para prosa e 0.7–0.85 para diálogos enxutos.',
          '**Desligue o modo de raciocínio para ficção.** Modelos de raciocínio planejam antes de escrever, o que pode fazer as cenas parecerem montadas. O Qwen3.8 raciocina por padrão; na API do Ollama defina `think` como `false` ou use o botão de raciocínio da sua interface.',
          '**Nomeie o estilo de forma concreta.** «Escreva em segunda pessoa, no presente, frases curtas, sem advérbios» funciona melhor do que «escreva ficção literária». Citar um autor dá uma pista de estilo; não publique textos que reproduzam a redação de um autor vivo.',
          '**Use um prompt de sistema persistente** com ponto de vista, tempo verbal, gênero, ficha de personagem e amostras de voz, e cole-o de novo no início de cada sessão.',
          '**Trabalhe em seções e aumente a janela de contexto.** Gere cerca de 500 palavras por vez e repita um resumo curto da história em cada nova sessão, pois o modelo só vê o que cabe no contexto. O contexto padrão do Ollama é limitado; em uma sessão interativa digite `/set parameter num_ctx 16384`. Valores maiores usam mais memória.',
        ],
      },
      contextMemory: {
        id: 'context-memory',
        title: 'Janela de contexto e memória: por que um modelo local esquece sua história',
        content: [
          '**O Ollama define o tamanho de contexto padrão pela sua VRAM: 4K tokens abaixo de 24 GiB, 32K de 24 a 48 GiB e 256K a partir de 48 GiB ([documentação do Ollama](https://docs.ollama.com/context-length)).** Uma placa de 16 GB começa, portanto, com uma janela que uma cena longa pode encher, e o texto fora da janela fica invisível para o modelo.',
        ],
        items: [
          '**Aumente de propósito:** defina `OLLAMA_CONTEXT_LENGTH` ao iniciar o servidor, por exemplo `OLLAMA_CONTEXT_LENGTH=8192 ollama serve`, ou use o controle deslizante de contexto nas configurações do app do Ollama. Um contexto maior exige mais memória, então confira se o modelo ainda cabe.',
          '**Planeje a janela:** o prompt de sistema, a ficha de personagem, o resumo, o texto anterior e a resposta dividem a mesma janela. Pela regra prática comum de cerca de 0.75 palavra em inglês por token (estimativa), 4096 tokens equivalem a cerca de 3000 palavras no total.',
          '**Reduza o cache, não o modelo:** o Ollama documenta ativar o Flash Attention com `OLLAMA_FLASH_ATTENTION=1` e quantizar o cache de contexto K/V com `OLLAMA_KV_CACHE_TYPE`. Segundo o [FAQ do Ollama](https://docs.ollama.com/faq), `q8_0` usa cerca de metade da memória do `f16` padrão com perda de precisão muito pequena, e `q4_0` cerca de um quarto com perda de pequena a média. O ajuste é global para todos os modelos e o efeito depende do modelo, então compare uma cena antes e depois.',
          '**Mantenha mesmo assim um resumo da história:** nem uma janela grande comporta um romance inteiro. Um resumo de 300 palavras e a ficha de personagem no início de cada sessão custam pouco contexto e mantêm nomes e fatos consistentes.',
        ],
      },
      modelfileSetup: {
        id: 'modelfile-setup',
        title: 'Salve suas configurações de escrita em um Modelfile',
        content: [
          '**Um Modelfile guarda uma única vez o modelo, os valores de amostragem, o tamanho de contexto e o prompt de sistema, para que toda sessão comece com a mesma configuração.** O exemplo usa os valores de amostragem que o Google indica para o Gemma 4; adapte os números e o prompt de sistema ao seu projeto.',
        ],
        items: [
          'Salve o texto como `Modelfile`, crie o modelo com `ollama create my-writer -f Modelfile` e inicie-o com `ollama run my-writer` ([referência do Modelfile](https://docs.ollama.com/modelfile)).',
          'Se um modelo repete frases, aumente `repeat_penalty` em passos pequenos: a referência do Modelfile informa 1.0 (desativado) como padrão. Valores como 1.05–1.15 são uma faixa editorial inicial; valores altos podem distorcer a prosa, então refaça o teste com a mesma cena a cada vez.',
          'Para o Qwen3.8 sem raciocínio, a ficha do modelo informa também presence_penalty 1.5; use os valores do fabricante para esse modelo em vez dos valores do Gemma acima.',
        ],
        codeBlock: 'FROM gemma4:31b\nPARAMETER temperature 1.0\nPARAMETER top_p 0.95\nPARAMETER top_k 64\nPARAMETER num_ctx 8192\nSYSTEM """Act as a fiction co-writer. Write in close third person, past tense, short sentences. Keep the character sheet that follows consistent."""',
        codeLanguage: 'text',
      },
      poetryTips: {
        id: 'poetry-writing',
        title: 'Melhores modelos de pesos abertos para poesia',
        content: [
          '**Não encontramos placar que pontue poesia separadamente; por isso a escolha para poesia segue o ranking por faixa de memória.** Para formas rígidas (sonetos, haicais, vilanelas), reduza a temperatura para 0.7–0.85 (faixa editorial), porque temperaturas altas tendem a quebrar métrica e rima; para verso livre vale a faixa da prosa.',
        ],
        items: [
          '**24 GB:** Gemma 4 31B ou Qwen3.8-27B. Peça o mesmo poema curto aos dois e fique com a voz de que mais gosta.',
          '**Faixas menores:** Gemma 4 12B (12 GB) ou Qwen3.5 9B (8 GB).',
          '**Formas rígidas:** os modelos trabalham com tokens, não com sílabas; conte as sílabas e confira a rima manualmente.',
          '**Indique a forma explicitamente:** «Escreva um haicai (5-7-5 sílabas) sobre a chuva de outono» ou «Escreva um soneto shakespeariano (ABAB CDCD EFEF GG, pentâmetro iâmbico) sobre a perda». Prompts vagos como «escreva um poema sobre amor» geram verso livre genérico.',
        ],
      },
      promptExamples: {
        id: 'prompt-examples',
        title: 'Prompt ruim versus prompt bom',
        items: [
          '❌ «Escreva uma história de fantasia» → ✅ «Escreva uma cena de fantasia de 500 palavras em que um contrabandista negocia com um dragão por artefatos antigos. Use detalhes sensoriais e mantenha o diálogo tenso.»',
          '❌ «Escreva algo interessante» → ✅ «Escreva uma cena de abertura de 300 palavras sobre um assalto que dá errado. O protagonista descobre, no meio da missão, que o parceiro o traiu. Use frases curtas e incisivas para acompanhar o ritmo.»',
          '❌ «Escreva um mistério» → ✅ «Continue esta cena de detetive: [texto anterior]. A detetive percebe, por um único detalhe, que o suspeito está mentindo. Mostre, não conte, como ela flagra a inconsistência.»',
          '❌ «Deixe mais interessante» → ✅ «Reescreva o parágrafo anterior como ficção noir: diálogo enxuto, monólogo interior cínico, detalhes sensoriais específicos (sons, cheiros, texturas).»',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Qual é o melhor LLM local para escrita criativa?',
            a: 'Gemma 4 31B e Qwen3.8-27B são os melhores pontos de partida locais deste ranking, e ambos cabem em uma GPU de 24 GB (19–20 GB e 18–19 GB de pesos). O Gemma 4 31B é a nossa escolha editorial para prosa: a nota de rubrica no EQ-Bench Creative Writing v3 é maior (13.60 contra 12.96), embora o Qwen3.8-27B tenha Elo maior (1670 contra 1369). O Qwen3.8-27B é a escolha para projetos longos. Em placas menores, use Gemma 4 12B (12 ou 16 GB). Teste dois candidatos com suas próprias cenas.',
          },
          {
            q: 'Qual é o melhor LLM local para escrever contos e romances?',
            a: 'Escolha o maior modelo que caiba na sua memória com folga para o contexto. O Gemma 4 31B serve para prosa em 24 GB, o Qwen3.8-27B para projetos de romance com seu contexto de 256K, e o Llama 3.3 70B é a referência com 48 GB ou mais. O gargalo costuma ser a estrutura: um esboço, uma ficha de personagens e resumos curtos de capítulos mantêm um projeto longo coerente.',
          },
          {
            q: 'Qual modelo do Ollama é o melhor para escrita criativa?',
            a: 'Com 24 GB, `ollama run gemma4:31b` para prosa ou `ollama run qwen3.8:27b` para projetos longos. Com 12 ou 16 GB, `gemma4:12b`; com 8 GB, `qwen3.5:9b`; com 48 GB ou mais, `llama3.3:70b`. Aumente `num_ctx` para cenas longas e desligue o raciocínio para ficção.',
          },
          {
            q: 'Quais LLMs locais funcionam melhor para escrever com apenas 8 GB de VRAM?',
            a: 'O Qwen3.5 9B (6.6–7.6 GB, contexto de 256K) é um modelo recente da classe de 8 GB no Ollama. Não há pontuação criativa publicada; faça suas próprias cenas de teste e espere que modelos menores segurem cenas longas com menos confiabilidade do que os de 24 GB.',
          },
          {
            q: 'Qual modelo de pesos abertos é o melhor para poesia?',
            a: 'Não encontramos placar que pontue poesia separadamente; use o ranking por faixa de memória: Gemma 4 31B ou Qwen3.8-27B com 24 GB, Gemma 4 12B com 12 GB, Qwen3.5 9B com 8 GB. Para formas rígidas como sonetos ou haicais, reduza a temperatura para 0.7–0.85 e confira sílabas e rimas manualmente.',
          },
          {
            q: 'Qual modelo devo carregar no LM Studio para escrita criativa?',
            a: 'Vale o mesmo ranking. O LM Studio e o Ollama executam arquivos GGUF quantizados, então não existe um modelo exclusivo do LM Studio: procure o nome do modelo no navegador de modelos do LM Studio e carregue a versão que caiba na sua memória.',
          },
          {
            q: 'O modelo lembra das partes anteriores da minha história?',
            a: 'Somente dentro da janela de contexto. As principais escolhas deste guia oferecem de 32K a 256K tokens, mas um contexto maior usa mais memória, e o modelo esquece o que fica fora da janela. Em projetos longos, comece cada sessão com um resumo curto da história e a ficha de personagens.',
          },
          {
            q: 'Um LLM local pode substituir o Claude ou o ChatGPT na ficção?',
            a: 'Não no nível dos líderes do ranking: no EQ-Bench Creative Writing v3, o GPT-6 Astra marca 2175 Elo e o Qwen3.8-27B, o maior entre as escolhas de 24 GB deste guia, 1670. Um modelo local de 24 GB ainda pode bastar para rascunhos e mantém os manuscritos na sua máquina. Ajustes de amostragem e um bom prompt de sistema fecham parte da diferença prática.',
          },
          {
            q: 'A quantização é perceptível na escrita criativa?',
            a: 'Pode ser, porque versões com menos bits perdem alguma precisão. Não citamos nenhum estudo sobre escrita criativa a esse respeito. As versões padrão do Ollama são de 4 bits; se você tem folga de memória, compare uma versão com mais bits com a de 4 bits na mesma cena e fique com a que preferir.',
          },
          {
            q: 'Qual temperatura devo usar para escrita criativa?',
            a: 'Como faixa editorial inicial, 0.9–1.1 para prosa e 0.7–0.85 para diálogos enxutos ou formas poéticas rígidas. Os valores dos fabricantes são uma boa âncora: o Google indica 1.0 (top-p 0.95, top-k 64) para o Gemma 4, e a Alibaba indica 1.0 no modo de raciocínio e 0.7 sem raciocínio para o Qwen3.8. Desligue o modo de raciocínio para ficção.',
          },
          {
            q: 'Posso usar o texto de LLMs locais em trabalhos comerciais?',
            a: 'Depende da licença. Gemma 4, Qwen3.8, Mistral Small 3 e Hermes 4.3 constam sob Apache 2.0, o Llama 3.3 usa a Meta Llama 3.3 Community License própria, e o Fimbulvetr-11B é CC BY-NC 4.0 (não comercial). Leia a licença na ficha do modelo exato que você usa. Isto não é aconselhamento jurídico.',
          },
          {
            q: 'Fimbulvetr e Midnight-Rose ainda valem a pena?',
            a: 'Só se você preferir a voz deles. O Fimbulvetr-11B-v2 é um modelo baseado em Solar sob licença não comercial, e o Midnight-Rose-70B é uma mescla baseada no Llama 2 70B; ambos são anteriores aos modelos de 2026 deste guia, e não encontramos pontuação de benchmark de escrita criativa para nenhum dos dois.',
          },
          {
            q: 'Por que meu modelo local esquece o início da minha história?',
            a: 'Porque o Ollama começa com uma janela de contexto pequena: segundo a documentação, 4K tokens abaixo de 24 GiB de VRAM, 32K de 24 a 48 GiB e 256K a partir de 48 GiB. O modelo não vê o texto fora da janela. Aumente `OLLAMA_CONTEXT_LENGTH` (isso exige mais memória) e comece cada sessão com um resumo curto da história e a ficha de personagem.',
          },
          {
            q: 'Como impedir que um modelo local se repita?',
            a: 'Verifique em ordem: a janela de contexto é grande o bastante para o prompt e o texto anterior, o modo de raciocínio está desligado e a temperatura não é extremamente baixa? Se não resolver, aumente `repeat_penalty` em passos pequenos; a referência do Modelfile do Ollama informa 1.0 (desativado) como padrão. Valores grandes podem distorcer a prosa, então compare uma cena antes e depois.',
          },
          {
            q: 'Qual LLM local é o melhor para revisar e reescrever?',
            a: 'Não encontramos ranking de escrita criativa que avalie revisão, então esta é uma sugestão editorial: use o maior modelo que siga bem instruções e caiba na sua memória, como Qwen3.8-27B ou Gemma 4 31B em 24 GB, ou Gemma 4 12B em 12 GB, com temperatura mais baixa (0.5–0.7 como faixa inicial). Diga o que mudar e o que manter e peça as alterações em lista. Teste em uma página do seu próprio texto.',
          },
          {
            q: 'LLMs locais conseguem escrever boa ficção em japonês, chinês ou coreano?',
            a: 'A cobertura de idiomas varia conforme a ficha: o Gemma 4 indica suporte pronto para uso a mais de 35 idiomas (pré-treinamento em mais de 140), o Qwen3.5 9B 201 idiomas e dialetos e o Mistral Small 3 cita chinês, japonês e coreano; o Llama 3.3 lista oito idiomas, nenhum desses três. As fichas descrevem a cobertura, não a qualidade da prosa, e não encontramos pontuação criativa para prosa fora do inglês. Antes de decidir, teste uma cena de 300 palavras no seu idioma.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Biblioteca do Ollama: Gemma 4](https://ollama.com/library/gemma4) -- tags, tamanhos de download e janelas de contexto',
          '[Biblioteca do Ollama: Qwen3.8](https://ollama.com/library/qwen3.8) e [Qwen3.5](https://ollama.com/library/qwen3.5) -- tags, tamanhos e janelas de contexto',
          '[Biblioteca do Ollama: Mistral Small](https://ollama.com/library/mistral-small) e [Llama 3.3](https://ollama.com/library/llama3.3) -- tags, tamanhos, contexto e notas de licença',
          '[Hugging Face: ficha do Gemma 4 31B](https://huggingface.co/google/gemma-4-31B-it) e do [Gemma 4 12B](https://huggingface.co/google/gemma-4-12B-it) -- licença, tamanho de contexto, valores de amostragem',
          '[Hugging Face: ficha do Qwen3.8-27B](https://huggingface.co/Qwen/Qwen3.8-27B) -- licença, contexto nativo, amostragem recomendada',
          '[Hugging Face: Hermes 4.3 36B](https://huggingface.co/NousResearch/Hermes-4.3-36B) -- modelo base, licença, números do RefusalBench, arquivos GGUF',
          '[Hugging Face: Fimbulvetr-11B-v2](https://huggingface.co/Sao10K/Fimbulvetr-11B-v2) e [Midnight-Rose-70B](https://huggingface.co/sophosympatheia/Midnight-Rose-70B-v2.0.3) -- modelos base e licenças',
          '[EQ-Bench Creative Writing v3](https://eqbench.com/creative_writing.html) -- todas as notas de escrita criativa desta página',
          '[Documentação do Ollama: thinking](https://docs.ollama.com/capabilities/thinking) -- o parâmetro `think`',
          '[Documentação do Ollama: tamanho de contexto](https://docs.ollama.com/context-length) -- contexto padrão conforme a VRAM e como alterá-lo',
          '[Documentação do Ollama: FAQ](https://docs.ollama.com/faq) -- Flash Attention e quantização do cache K/V',
          '[Documentação do Ollama: Modelfile](https://docs.ollama.com/modelfile) -- valores padrão de PARAMETER, SYSTEM e `ollama create`',
          '[Hugging Face: fichas do Qwen3.5 9B](https://huggingface.co/Qwen/Qwen3.5-9B), do [Mistral Small 3 24B](https://huggingface.co/mistralai/Mistral-Small-24B-Instruct-2501) e do [Llama 3.3 70B](https://huggingface.co/meta-llama/Llama-3.3-70B-Instruct) -- idiomas suportados e licenças',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erros comuns ao escolher e usar modelos locais para escrever',
        items: [
          '**Escolher por uma posição geral em benchmarks.** Placares de programação e raciocínio dizem pouco sobre prosa. Consulte listas criativas como o EQ-Bench e depois teste com suas próprias cenas.',
          '**Usar amostragem de programação.** Temperatura de 0.2–0.4 tende a produzir prosa chapada; a escrita criativa pede cerca de 0.9–1.1 (faixa editorial).',
          '**Deixar o modo de raciocínio ligado.** Uma saída guiada por planejamento pode parecer montada. Desligue-o para ficção.',
          '**Ignorar a memória de contexto.** Um modelo de 19–20 GB deixa pouca folga em uma placa de 24 GB assim que você aumenta a janela de contexto.',
          '**Prompts magros.** «Escreva uma história» gera resultado genérico; acrescente ponto de vista, tempo verbal, extensão, ficha de personagem e uma restrição explícita.',
          '**Editar dentro da janela do chat.** Gere no chat e revise em um editor de texto; revisar a prosa você mesmo é o que mantém a voz sua.',
          '**Confiar na janela de contexto padrão.** O Ollama começa com 4K tokens abaixo de 24 GiB de VRAM, então uma cena longa junto com a ficha de personagem pode sair de vista sem aviso. Defina você mesmo o tamanho do contexto.',
          '**Usar as mesmas configurações para rascunho e revisão.** Uma passada com temperatura alta serve para ideias, mas é ruim para corrigir gramática; use uma segunda passada com temperatura mais baixa para as correções.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Melhores LLMs locais 2026](/pt/local-llms/best-local-llms) -- Ranking geral para todos os usos',
          '[Quanta VRAM os LLMs locais precisam?](/pt/local-llms/how-much-vram-local-llm) -- Calcule a memória necessária para qualquer modelo e quantização',
          '[Guia de fine-tuning de LLMs locais](/pt/local-llms/fine-tuning-local-llms-lora) -- Como o fine-tuning com LoRA funciona em hardware de consumo',
          '[Ollama versus LM Studio](/pt/local-llms/ollama-vs-lm-studio) -- Qual ferramenta combina com fluxos criativos',
          '[Temperatura e Top-P explicados](/pt/prompt-engineering/temperature-and-top-p-control-ai-creativity) -- Controle a saída criativa',
          '[Melhores LLMs locais para escrita criativa: guia ampliado](/pt/power-local-llm/best-local-llm-creative-writing) -- Interfaces, construção de mundos e modelos de baixa recusa por faixa de VRAM',
          '[Ferramentas de escrita com IA sem censura na nuvem](/pt/power-local-llm/uncensored-ai-writing-cloud) -- Cinco serviços hospedados para ficção adulta comparados',
          '[Uncensored Local LLMs for Creative Writing: Ethics, Legality & Best Practices](/pt/power-local-llm/uncensored-local-llm-creative-writing-ethics) -- Comportamento de recusa e limites',
          '[Como instalar o Ollama](/pt/local-llms/how-to-install-ollama) -- Configure o ambiente de execução usado neste guia',
          '[Guia de comandos do Ollama](/pt/local-llms/ollama-command-guide) -- Comandos comuns para executar, listar e remover modelos',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    theme: 'Best Models',
    title: 'Beste lokale LLMs für kreatives Schreiben 2026: Fiktion, Poesie und Langtexte nach VRAM',
    seoTitle: 'Beste lokale LLMs für kreatives Schreiben 2026 nach VRAM',
    intro: 'Gemma 4 31B und Qwen3.8-27B sind die beiden lokalen Modelle, mit denen Sie beim kreativen Schreiben starten sollten: Beide passen auf eine 24-GB-GPU. Dieser Ratgeber ordnet Open-Weight-Modelle für Fiktion, Poesie und Langtexte nach Speicherstufe (8, 12, 16, 24 und 48 GB) und nennt Ollama-Tags, Lizenzen und die Grundlage der Rangliste.',
    metaDescription: 'Beste lokale LLMs für kreatives Schreiben, Geschichten und Poesie 2026: Gemma 4 31B und Qwen3.8-27B für 24 GB, dazu Empfehlungen für 8, 12, 16 und 48 GB.',
    twitterDescription: 'Beste lokale LLMs für kreatives Schreiben 2026 nach VRAM: Gemma 4 31B, Qwen3.8-27B, Gemma 4 12B, Llama 3.3 70B. Mit Lizenzen und Ollama-Tags.',
    heroImage: '/images/best-local-llms-for-creative-writing-hero-de.webp',
    publishDate: '2026-04-04',
    leadAnswerBlock: '**Gemma 4 31B und Qwen3.8-27B eignen sich als lokale Startmodelle für kreatives Schreiben; beide passen auf eine 24-GB-GPU.** Gemma 4 31B für Prosa, Qwen3.8-27B für lange Projekte. Redaktionelle Rangliste, kein PromptQuorum-Test.',
    audience: 'Einsteiger, die ihr erstes lokales LLM auf Consumer-Hardware betreiben',
    dateModified: '2026-12-18',
    readTime: '9 Min. Lesezeit',
    educationalLevel: 'Anfänger',
    primaryTerm: 'lokales LLM kreatives Schreiben',
    toc: [
      {
        label: 'Zusammenfassung',
        anchor: '#key-takeaways',
      },
      {
        label: 'Grundlage der Rangliste',
        anchor: '#ranking-basis',
      },
      {
        label: 'Bestes Modell nach Speicherstufe',
        anchor: '#best-by-memory',
      },
      {
        label: '#1 Gemma 4 31B',
        anchor: '#gemma-4-31b',
      },
      {
        label: '#2 Qwen3.8-27B',
        anchor: '#qwen3-8-27b',
      },
      {
        label: '#3 Empfehlungen für 8, 12 und 16 GB',
        anchor: '#smaller-tiers',
      },
      {
        label: '#4 Llama 3.3 70B',
        anchor: '#llama-3-3-70b',
      },
      {
        label: '#5 Community- und Low-Refusal-Modelle',
        anchor: '#community-models',
      },
      {
        label: 'Lokal vs. Cloud-Modelle',
        anchor: '#cloud-vs-local',
      },
      {
        label: 'Beste Modelle nach Schreibaufgabe',
        anchor: '#writing-jobs',
      },
      {
        label: 'Schreiben in anderen Sprachen als Englisch',
        anchor: '#other-languages',
      },
      {
        label: 'Einstellungen und Prompts',
        anchor: '#prompting-settings',
      },
      {
        label: 'Kontextfenster und Speicher',
        anchor: '#context-memory',
      },
      {
        label: 'Einstellungen in einem Modelfile speichern',
        anchor: '#modelfile-setup',
      },
      {
        label: 'Beste Modelle für Poesie',
        anchor: '#poetry-writing',
      },
      {
        label: 'Schlechter vs. guter Prompt',
        anchor: '#prompt-examples',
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
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Gemma 4 31B (Prosa) und Qwen3.8-27B (lange Projekte) sind die besten lokalen Startpunkte für kreatives Schreiben auf einer 24-GB-GPU; für andere Speicherstufen eignen sich Qwen3.5 9B, Gemma 4 12B oder Llama 3.3 70B.',
          },
          {
            type: 'plain-terms',
            text: 'Wählen Sie das größte Modell, das mit Reserve für den Kontext in Ihren Speicher passt. Auf einer 24-GB-Karte ist das Gemma 4 31B für Prosa oder Qwen3.8-27B für lange Projekte. Kreatives Schreiben hat keine einzig richtige Antwort: Testen Sie zwei Kandidaten an eigenen Szenen und behalten Sie den Stil, der Ihnen besser gefällt.',
          },
        ],
        items: [
          '**Gemma 4 31B ist die Prosa-Wahl für 24 GB.** Rund 19–20 GB, 256K Kontext, Apache 2.0 und der höhere Rubrik-Wert der beiden 24-GB-Empfehlungen in EQ-Bench Creative Writing v3 (13,60 gegenüber 12,96); beim Elo liegt Qwen3.8-27B vorn (1670 gegenüber 1369).',
          '**Qwen3.8-27B ist die Wahl für lange Projekte.** 18–19 GB bei Ollama, 256K Kontext, Apache 2.0 und 1670 Elo in EQ-Bench Creative Writing v3. Die Model Card erwähnt kreatives Schreiben nicht, testen Sie den Stil daher an eigenen Szenen.',
          '**Wählen Sie zuerst nach Speicher.** 8 GB: Qwen3.5 9B. 12–16 GB: Gemma 4 12B. 24 GB: Gemma 4 31B oder Qwen3.8-27B. Ab 48 GB: Llama 3.3 70B.',
          '**Ältere Community-Modelle sind nicht mehr die Standardwahl.** Fimbulvetr-11B (CC BY-NC 4.0, nicht kommerziell) und Midnight-Rose-70B (ein Llama-2-Merge) sind älter als die obigen Modelle; nutzen Sie sie nur, wenn Ihnen ihr Stil besser gefällt.',
          '**Sampling für Prosa, nicht für Code.** Beginnen Sie bei Temperatur 0,9–1,1 (redaktioneller Bereich; Google nennt 1,0 für Gemma 4) und schalten Sie den Thinking-Modus aus.',
          '**Erhöhen Sie die Kontextlänge von Ollama für lange Szenen.** Unterhalb von 24 GiB VRAM startet Ollama mit einem Fenster von 4K Token, sodass ein Modell den Anfang einer Szene verlieren kann; setzen Sie ein größeres Fenster ein, halten Sie eine kurze Zusammenfassung der Geschichte bereit und lesen Sie die Abschnitte zu den Einstellungen weiter unten.',
          '**Die Spitze der Rangliste ist für Heim-Hardware unerreichbar.** In EQ-Bench Creative Writing v3 erreicht GPT-6 Astra (geschlossen) 2175 Elo und das Open-Weight-Modell Kimi K3.1-Pro 2170; beide 24-GB-Empfehlungen liegen weit darunter. Lokale Modelle punkten bei Datenschutz, Kosten und Kontrolle.',
        ],
      },
      rankingBasis: {
        id: 'ranking-basis',
        title: 'Grundlage der Rangliste (und was sie nicht ist)',
        content: [
          '**Dies ist eine redaktionelle Rangliste aus Modellkarten, der Ollama-Bibliothek und öffentlichen Leaderboards. PromptQuorum hat dafür keinen neuen bewerteten Schreibtest durchgeführt.** Kreatives Schreiben hat keine einzig richtige Antwort; Benchmarks messen es nur unvollkommen, und Leaderboards widersprechen sich.',
        ],
        items: [
          '**Größen und Kontext:** entnommen aus den Ollama-Bibliotheksseiten zu [Gemma 4](https://ollama.com/library/gemma4), [Qwen3.8](https://ollama.com/library/qwen3.8), [Qwen3.5](https://ollama.com/library/qwen3.5), [Mistral Small](https://ollama.com/library/mistral-small) und [Llama 3.3](https://ollama.com/library/llama3.3). Die Größen sind Download-Größen der 4-Bit-Standardbuilds; Kontextspeicher kommt hinzu.',
          '**Lizenzen und Sampling-Vorgaben:** entnommen aus den Hugging-Face-Modellkarten unter Quellen.',
          '**Werte für kreatives Schreiben:** [EQ-Bench Creative Writing v3](https://eqbench.com/creative_writing.html), ein von einem LLM bewerteter Benchmark, der eine Elo-Rangliste und einen separaten Rubrik-Wert ausweist, die zwei Modelle unterschiedlich ordnen können. Alle Werte auf dieser Seite stammen aus dieser einen Liste.',
          '**Die Kennzeichnungen „am besten für“** sind redaktionelle Empfehlungen auf Basis dieser Quellen, keine Messergebnisse.',
          '**Testen Sie jede Empfehlung selbst mit vier Prompts:** eine Szene über 500 Wörter fortsetzen (Ton und Stimme), einen Absatz im Stil eines genannten Autors schreiben (ändert sich der Stil?), eine Geschichte mit 1.000 Wörtern und Wendung am Ende (Aufbau und Auflösung) und einen Dialog zweier Figuren (klingen die Stimmen verschieden?).',
          'Mehr zu Frontends, Worldbuilding und Low-Refusal-Modellen finden Sie im [erweiterten Ratgeber zum kreativen Schreiben](/de/power-local-llm/best-local-llm-creative-writing).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Betrachten Sie jede Empfehlung als Arbeitshypothese: Lassen Sie dieselben drei Szenen von zwei Kandidaten schreiben und behalten Sie das Modell, dessen Stimme Ihnen besser gefällt.',
          },
        ],
      },
      bestByMemory: {
        id: 'best-by-memory',
        title: 'Bestes lokales LLM für kreatives Schreiben nach Speicherstufe',
        content: [
          '**Wählen Sie zuerst nach Speicher: Das Modell muss mit Reserve für den Kontext hineinpassen.** Die Größen sind Ollama-Download-Größen bei der standardmäßigen 4-Bit-Quantisierung; der Kontextspeicher (KV-Cache) kommt hinzu, bei langen Szenen grob 2–6 GB (Schätzung).',
        ],
        columns: [
          'Ihr Speicher',
          'Modell (Ollama-Tag)',
          'Gewichte',
          'Kontext',
        ],
        rows: [
          {
            'Ihr Speicher': '8-GB-GPU',
            'Modell (Ollama-Tag)': 'Qwen3.5 9B (qwen3.5:9b)',
            Gewichte: '6,6–7,6 GB',
            Kontext: '256K',
          },
          {
            'Ihr Speicher': '12-GB-GPU',
            'Modell (Ollama-Tag)': 'Gemma 4 12B (gemma4:12b)',
            Gewichte: '7,7–8,0 GB',
            Kontext: '256K',
          },
          {
            'Ihr Speicher': '16-GB-GPU',
            'Modell (Ollama-Tag)': 'Gemma 4 12B (gemma4:12b)',
            Gewichte: '7.7–8.0 GB',
            Kontext: '256K',
          },
          {
            'Ihr Speicher': '24-GB-GPU / 32-GB-Mac',
            'Modell (Ollama-Tag)': 'Gemma 4 31B (gemma4:31b)',
            Gewichte: '19–20 GB',
            Kontext: '256K',
          },
          {
            'Ihr Speicher': '24-GB-GPU / 32-GB-Mac',
            'Modell (Ollama-Tag)': 'Qwen3.8-27B (qwen3.8:27b)',
            Gewichte: '18–19 GB',
            Kontext: '256K',
          },
          {
            'Ihr Speicher': '24-GB-GPU, schneller',
            'Modell (Ollama-Tag)': 'Gemma 4 26B A4B (gemma4:26b)',
            Gewichte: '16–19 GB',
            Kontext: '256K',
          },
          {
            'Ihr Speicher': '48-GB-GPU / 64-GB-Mac',
            'Modell (Ollama-Tag)': 'Llama 3.3 70B (llama3.3:70b)',
            Gewichte: '43 GB',
            Kontext: '128K',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Beim Mac teilt sich der Unified Memory mit macOS. Bei einem 32-GB-Mac sollten Sie mit rund 24 GB nutzbar für Modell plus Kontext rechnen; das reicht für Gemma 4 31B oder Qwen3.8-27B, lässt aber nur wenige GB für den Kontext.',
          },
        ],
      },
      gemma31: {
        id: 'gemma-4-31b',
        title: '#1 Gemma 4 31B: Prosa-Wahl für eine 24-GB-GPU',
        content: [
          '**Gemma 4 31B ist unsere erste Wahl für Prosa auf einer 24-GB-GPU oder einem Mac mit 32 GB.** Es ist ein dichtes 30,7B-Modell (19–20 GB bei Ollama) mit 256K Kontext unter Apache 2.0. In EQ-Bench Creative Writing v3 hat es Rubrik 13,60 und 1369 Elo; Qwen3.8-27B hat den höheren Elo (1670) und den niedrigeren Rubrik-Wert (12,96). Diese Wahl ist also redaktionell, nicht die der Rangliste.',
          'Die Modellkarte von Google nennt Textgenerierung wie Gedichte und Skripte als vorgesehenen Einsatz und empfiehlt Temperatur 1,0, top-p 0,95, top-k 64. Mit 19–20 GB bleibt auf einer 24-GB-Karte wenig Platz für Kontext; halten Sie das Kontextfenster daher moderat oder wählen Sie Gemma 4 26B A4B (16–19 GB), ein Mixture-of-Experts-Modell, das pro Token etwa 4B Parameter aktiviert und in derselben EQ-Bench-Liste 1305 Elo erreichte.',
        ],
        columns: [
          'Merkmal',
          'Wert',
        ],
        rows: [
          {
            Merkmal: 'Geeignet für',
            Wert: 'Prosa auf einer 24-GB-GPU',
          },
          {
            Merkmal: 'Gewichte (Ollama)',
            Wert: '19–20 GB',
          },
          {
            Merkmal: 'Kontext',
            Wert: '256K Token',
          },
          {
            Merkmal: 'Lizenz',
            Wert: 'Apache 2.0',
          },
          {
            Merkmal: 'Ollama-Befehl',
            Wert: 'ollama run gemma4:31b',
          },
        ],
      },
      qwen27: {
        id: 'qwen3-8-27b',
        title: '#2 Qwen3.8-27B: Wahl für lange Projekte auf gleicher Hardware',
        content: [
          '**Qwen3.8-27B ist die Wahl für lange Projekte auf einer 24-GB-GPU.** Es ist ein dichtes 27B-Modell mit 18–19 GB bei Ollama und 262.144 Token nativem Kontext (laut Modellkarte auf 1.000.000 Token erweiterbar) unter Apache 2.0.',
          'Alibaba positioniert es für Programmierung, Agenten und Recherche, und die Model Card erwähnt kreatives Schreiben nicht. EQ-Bench Creative Writing v3 führt es mit 1670 Elo (Rubrik 12,96), dem höchsten Elo unter den Modellen dieses Leitfadens, die in 24 GB passen. Der Thinking-Modus ist standardmäßig an; schalten Sie ihn für Belletristik ab.',
        ],
        columns: [
          'Merkmal',
          'Wert',
        ],
        rows: [
          {
            Merkmal: 'Geeignet für',
            Wert: 'Romanprojekte, Anweisungstreue',
          },
          {
            Merkmal: 'Gewichte (Ollama)',
            Wert: '18–19 GB',
          },
          {
            Merkmal: 'Kontext',
            Wert: '256K Token',
          },
          {
            Merkmal: 'Lizenz',
            Wert: 'Apache 2.0',
          },
          {
            Merkmal: 'Ollama-Befehl',
            Wert: 'ollama run qwen3.8:27b',
          },
        ],
      },
      smallerTiers: {
        id: 'smaller-tiers',
        title: '#3 Empfehlungen für 8, 12 und 16 GB',
        content: [
          '**Unterhalb von 24 GB ist die Auswahl kleiner und weniger erprobt; testen Sie daher vor der Entscheidung.** Kleinere Modelle halten lange Szenen in der Regel weniger zuverlässig konsistent als größere.',
        ],
        items: [
          '**8 GB: Qwen3.5 9B** (`qwen3.5:9b`, 6,6–7,6 GB, 256K Kontext). Ein aktuelles Modell der 8-GB-Klasse bei Ollama. Für das Modell ist kein Kreativwert veröffentlicht; testen Sie eigene Szenen.',
          '**12 GB: Gemma 4 12B** (`gemma4:12b`, 7,7–8,0 GB, 256K Kontext, Apache 2.0). EQ-Bench Creative Writing v3 führt Rubrik 12,38 und 1290 Elo.',
          '**16 GB: Gemma 4 12B** (`gemma4:12b`, 7,7–8,0 GB). Dieselbe Version wie bei 12 GB; der zusätzliche Speicher geht in ein längeres Kontextfenster. Mistral Small 3 24B (`mistral-small:24b`, 14 GB, 32K Kontext, Apache 2.0) passt ebenfalls, lässt aber nur etwa 2 GB für den Kontext, und EQ-Bench führt die Version 2501 mit 705 Elo, deutlich unter Gemma 4 12B (1290).',
        ],
      },
      llama70: {
        id: 'llama-3-3-70b',
        title: '#4 Llama 3.3 70B: Referenzmodell ab 48 GB',
        content: [
          '**Llama 3.3 70B (`llama3.3:70b`, 43 GB, 128K Kontext) ist das größte Modell in diesem Ratgeber und braucht ein 48-GB-GPU-Setup oder einen Mac mit 64 GB Unified Memory.** Meta hat es im Dezember 2024 unter der Meta Llama 3.3 Community License veröffentlicht, einer eigenen Lizenz und keiner OSI-Open-Source-Lizenz.',
          'Frühere Fassungen dieser Seite setzten es bei Prosa auf Platz eins. Das tun wir nicht mehr: Es steht nicht in EQ-Bench Creative Writing v3, neuere Modelle für 24 GB dagegen schon, und neuere Llama-Versionen schneiden dort schwach ab (Llama 4 Maverick 858 Elo, Llama 4 Scout 781). Behalten Sie es, wenn Sie den Speicher haben und den Stil mögen.',
        ],
      },
      communityModels: {
        id: 'community-models',
        title: '#5 Community- und Low-Refusal-Modelle',
        content: [
          '**Community-Fiktionsmodelle sind jetzt eine zweite Ebene, nicht mehr die Standardwahl.** Prüfen Sie vor kommerzieller Nutzung die Lizenz des jeweiligen Modells.',
        ],
        items: [
          '**Hermes 4.3 36B** (Nous Research, Apache 2.0): basiert auf ByteDance Seed-OSS-36B-Base, mit GGUF-Dateien von 4 bis 8 Bit auf Hugging Face. Nous gibt an, dass es im eigenen RefusalBench 74,60 % (ohne Reasoning) bzw. 72,29 % (mit Reasoning) der Prompts beantwortet hat (Herstellerangabe; höher bedeutet weniger Ablehnungen). Nutzen Sie es, wenn ein Instruct-Modell eine legitime Fiktionsszene ablehnt, und erhöhen Sie die Temperatur über die 0,6 der Modellkarte hinaus.',
          '**Fimbulvetr-11B-v2** (Sao10K): ein Solar-basiertes Modell unter CC BY-NC 4.0, also nur nicht kommerziell nutzbar. Die Modellkarte empfiehlt SillyTavern-Presets. Einen Creative-Writing-Benchmark-Wert haben wir dafür nicht gefunden.',
          '**Midnight-Rose-70B** (sophosympatheia): ein Merge auf Basis von Llama 2 70B, unter der Llama-2-Lizenz plus geerbten Einschränkungen; die Modellkarte rät zu etwa 6144 Token Kontext. Es ist kein Llama-3.3-Modell.',
          'Gibt es für ein älteres Modell eine GGUF-Konvertierung, können Sie sie in LM Studio oder über `ollama run hf.co/<user>/<repo>` laden; prüfen Sie zuvor die Lizenz dieses konkreten Repositorys.',
          'Zu Ablehnungsverhalten, Ethik und Grenzen siehe [Uncensored Local LLMs for Creative Writing: Ethics, Legality & Best Practices](/de/power-local-llm/uncensored-local-llm-creative-writing-ethics). Lokales Hosting ändert nichts an der Rechtslage, und die schreibende Person bleibt für Veröffentlichtes verantwortlich.',
        ],
      },
      cloudVsLocal: {
        id: 'cloud-vs-local',
        title: 'Lokal vs. Cloud-Modelle fürs Schreiben',
        content: [
          '**Geschlossene Cloud-Modelle erzielen in Leaderboards für kreatives Schreiben höhere Werte; lokale Modelle punkten bei Datenschutz, Kosten und Kontrolle.**',
        ],
        items: [
          'In [EQ-Bench Creative Writing v3](https://eqbench.com/creative_writing.html) führt GPT-6 Astra mit 2175 Elo, gefolgt von Kimi K3.1-Pro mit 2170 und Claude Fable 5.1 mit 2151.',
          'Kimi K3.1-Pro, Kimi K3 (2084) und GLM-5.3 (2078) veröffentlichen ihre Gewichte, sind aber viel zu groß für die Stufen von 8–48 GB in diesem Leitfaden. Von den Modellen für 24 GB liegt Qwen3.8-27B bei 1670 und Gemma 4 31B bei 1369.',
          '**Wann lokal die richtige Wahl ist:** unveröffentlichte Manuskripte, Kundenarbeit unter NDA, Offline-Arbeit und Projekte, bei denen Kosten pro Token zählen.',
          '**Hybrid-Workflow:** Entwerfen und Brainstorming lokal; ein Cloud-Modell nur für unkritisches Polishing, nachdem Sie die Datenbedingungen des Anbieters geprüft haben.',
          '**Sie möchten kein Modell selbst betreiben?** Dazu der [Vergleich von fünf Cloud-Schreibdiensten für Erwachsenenliteratur](/de/power-local-llm/uncensored-ai-writing-cloud). Ihr Text wird dann auf den Servern des Anbieters verarbeitet; prüfen Sie vorher dessen Datenschutzbedingungen.',
        ],
      },
      writingJobs: {
        id: 'writing-jobs',
        title: 'Bestes lokales Modell nach Schreibaufgabe: Brainstorming, Entwürfe, Artikel und Lektorat',
        content: [
          '**Passen Sie das Modell an die Aufgabe an: ein kleines, schnelles Modell für Gliederungen, ein 24-GB-Modell für Fiktionsentwürfe und ein Durchgang mit niedrigerer Temperatur für Korrekturen.** Das sind redaktionelle Empfehlungen auf Basis der Modellkarten oben, keine Testergebnisse; wir haben kein Leaderboard für kreatives Schreiben gefunden, das Lektorat oder Artikelschreiben bewertet.',
        ],
        items: [
          '**Brainstorming und Gliederungen:** Tempo zählt mehr als Prosa, daher genügt Qwen3.5 9B (8 GB) oder Gemma 4 12B (12 GB). Bitten Sie um zehn Optionen, behalten Sie zwei und arbeiten Sie diese aus.',
          '**Erste Entwürfe für Fiktion:** Gemma 4 31B für Prosa oder Qwen3.8-27B für lange Projekte auf 24 GB, mit dem Prosa-Samplingbereich aus dem Abschnitt zu den Einstellungen.',
          '**Artikel und strukturierte Sachtexte:** Geben Sie dem Modell eine Gliederung und erzeugen Sie Abschnitt für Abschnitt. Alibaba nennt professionelle Arbeit und Recherche unter den Verbesserungen von Qwen3.8-27B (Modellkarte), daher ist es auf 24 GB ein sinnvoller erster Kandidat; vergleichen Sie es an einem eigenen Artikel mit Gemma 4 31B.',
          '**Lektorat und Umschreiben:** Anweisungstreue zählt mehr als Stilflair. Probieren Sie eine niedrigere Temperatur (0,5–0,7 ist ein redaktioneller Startbereich), nennen Sie, was geändert und was beibehalten werden soll, etwa „Nur Grammatik korrigieren, meine Formulierungen beibehalten“, und lassen Sie sich die Änderungen als Liste ausgeben, damit Sie jede prüfen können.',
          '**Entwurf und Lektorat als zwei Durchgänge:** Schreiben Sie den Entwurf mit den Prosa-Einstellungen und starten Sie danach einen eigenen Lektoratsdurchgang mit den niedrigeren Einstellungen. Wer beide Aufgaben trennt, hält jeden Prompt kürzer und leichter prüfbar.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Testen Sie jede Empfehlung an einer Seite eigenen Textes, bevor Sie sie für ein ganzes Manuskript einsetzen.',
          },
        ],
      },
      otherLanguages: {
        id: 'other-languages',
        title: 'Schreiben auf Japanisch, Chinesisch, Koreanisch und in anderen Sprachen',
        content: [
          '**Modellkarten nennen die Sprachabdeckung, nicht die Schreibqualität, und für nicht englische Prosa haben wir keinen Kreativwert gefunden; testen Sie jede Empfehlung daher an einer Szene in Ihrer eigenen Sprache.** Die Abdeckung laut Angaben der Hersteller:',
        ],
        items: [
          '**Gemma 4 31B und 12B:** Die Modellkarten nennen Unterstützung für mehr als 35 Sprachen ab Werk und ein Vortraining auf mehr als 140 Sprachen.',
          '**Qwen3.5 9B:** Laut Modellkarte wurde die Unterstützung auf 201 Sprachen und Dialekte erweitert. Die Karte von Qwen3.8-27B nennt keine Sprachanzahl.',
          '**Mistral Small 3 24B:** Die Modellkarte führt Dutzende Sprachen auf, darunter Chinesisch, Japanisch und Koreanisch.',
          '**Llama 3.3 70B:** Meta nennt acht unterstützte Sprachen (Englisch, Deutsch, Französisch, Italienisch, Portugiesisch, Hindi, Spanisch und Thai) und rät von der Nutzung in anderen Sprachen ohne Fine-Tuning und Schutzmaßnahmen ab. Japanisch, Chinesisch, Koreanisch und Arabisch stehen nicht auf dieser Liste.',
          '**So testen Sie:** Schreiben Sie den System-Prompt und eine Szenenanfrage über 300 Wörter in der Zielsprache und prüfen Sie, ob die Formulierungen natürlich klingen und die gewünschte Höflichkeits- bzw. Stilebene getroffen wird.',
        ],
      },
      promptingSettings: {
        id: 'prompting-settings',
        title: 'Einstellungen und Prompts, die lokales kreatives Schreiben verbessern',
        content: [
          'Fünf Gewohnheiten können das Ergebnis so stark verändern wie ein Modellwechsel.',
        ],
        numberedItems: [
          '**Stellen Sie das Sampling auf Prosa ein, nicht auf Code.** Herstellervorgaben: Gemma 4 Temperatur 1,0, top-p 0,95, top-k 64; Qwen3.8 1,0 / 0,95 / top-k 20 im Thinking-Modus und 0,7 / 0,8 / top-k 20 im Nicht-Thinking-Modus; Hermes 4.3 0,6 / 0,95 / top-k 20. Als redaktionellen Startbereich probieren Sie Temperatur 0,9–1,1 für Prosa und 0,7–0,85 für knappe Dialoge.',
          '**Schalten Sie den Thinking-Modus für Fiktion aus.** Reasoning-Modelle planen vor dem Schreiben, wodurch Szenen konstruiert wirken können. Qwen3.8 denkt standardmäßig; setzen Sie in der Ollama-API `think` auf `false` oder nutzen Sie den Thinking-Schalter Ihres Frontends.',
          '**Benennen Sie den Stil konkret.** „Schreibe in der zweiten Person, Präsens, kurze Sätze, keine Adverbien“ funktioniert besser als „schreibe literarische Fiktion“. Die Nennung eines Autors liefert einen Stilhinweis; veröffentlichen Sie keine Texte, die Formulierungen lebender Autoren nachbilden.',
          '**Nutzen Sie einen festen System-Prompt** mit Erzählperspektive, Zeitform, Genre, Figurenbogen-Steckbrief und Stilproben, und fügen Sie ihn zu Beginn jeder Sitzung erneut ein.',
          '**Arbeiten Sie abschnittsweise und erhöhen Sie das Kontextfenster.** Erzeugen Sie jeweils etwa 500 Wörter und nennen Sie in jeder neuen Sitzung eine kurze Zusammenfassung der Geschichte, denn ein Modell sieht nur, was in seinen Kontext passt. Der Standardkontext von Ollama ist begrenzt; tippen Sie in einer interaktiven Sitzung `/set parameter num_ctx 16384`. Größere Werte brauchen mehr Speicher.',
        ],
      },
      contextMemory: {
        id: 'context-memory',
        title: 'Kontextfenster und Speicher: Warum ein lokales Modell Ihre Geschichte vergisst',
        content: [
          '**Ollama legt die Standard-Kontextlänge nach Ihrem VRAM fest: 4K Token unter 24 GiB, 32K von 24 bis 48 GiB und 256K ab 48 GiB ([Ollama-Dokumentation](https://docs.ollama.com/context-length)).** Eine 16-GB-Karte startet daher mit einem Fenster, das eine lange Szene füllen kann, und Text außerhalb des Fensters ist für das Modell unsichtbar.',
        ],
        items: [
          '**Erhöhen Sie es bewusst:** Setzen Sie `OLLAMA_CONTEXT_LENGTH` beim Start des Servers, zum Beispiel `OLLAMA_CONTEXT_LENGTH=8192 ollama serve`, oder nutzen Sie den Kontext-Regler in den Einstellungen der Ollama-App. Ein größerer Kontext braucht mehr Speicher; prüfen Sie daher, ob das Modell noch passt.',
          '**Planen Sie das Fenster ein:** System-Prompt, Figurensteckbrief, Zusammenfassung, früherer Text und die Antwort teilen sich dasselbe Fenster. Nach der gängigen Faustregel von etwa 0,75 englischen Wörtern pro Token (Schätzung) sind 4.096 Token insgesamt rund 3.000 Wörter.',
          '**Verkleinern Sie den Cache statt des Modells:** Ollama dokumentiert Flash Attention über `OLLAMA_FLASH_ATTENTION=1` und die Quantisierung des K/V-Kontext-Caches über `OLLAMA_KV_CACHE_TYPE`. Laut [Ollama-FAQ](https://docs.ollama.com/faq) braucht `q8_0` etwa die Hälfte des Speichers des Standards `f16` bei sehr geringem Präzisionsverlust, `q4_0` etwa ein Viertel bei geringem bis mittlerem Verlust. Die Einstellung gilt global für alle Modelle, und ihre Wirkung hängt vom Modell ab; vergleichen Sie daher eine Szene davor und danach.',
          '**Führen Sie trotzdem eine Zusammenfassung der Geschichte:** Auch ein großes Fenster fasst keinen ganzen Roman. Eine Zusammenfassung von 300 Wörtern und der Figurensteckbrief am Anfang jeder Sitzung kosten wenig Kontext und halten Namen und Fakten konsistent.',
        ],
      },
      modelfileSetup: {
        id: 'modelfile-setup',
        title: 'Schreibeinstellungen in einem Modelfile speichern',
        content: [
          '**Ein Modelfile speichert Modell, Sampling-Werte, Kontextgröße und System-Prompt einmalig, sodass jede Sitzung mit demselben Setup beginnt.** Das Beispiel nutzt die Sampling-Werte, die Google für Gemma 4 nennt; passen Sie Zahlen und System-Prompt an Ihr Projekt an.',
        ],
        items: [
          'Speichern Sie den Text als `Modelfile`, erstellen Sie das Modell mit `ollama create my-writer -f Modelfile` und starten Sie es mit `ollama run my-writer` ([Modelfile-Referenz](https://docs.ollama.com/modelfile)).',
          'Wiederholt ein Modell Formulierungen, erhöhen Sie `repeat_penalty` in kleinen Schritten: Die Modelfile-Referenz nennt als Standard 1,0 (deaktiviert). Werte wie 1,05–1,15 sind ein redaktioneller Startbereich; höhere Werte können die Prosa verzerren, testen Sie daher jedes Mal dieselbe Szene erneut.',
          'Für Qwen3.8 im Nicht-Thinking-Modus nennt die Modellkarte zusätzlich presence_penalty 1,5; nutzen Sie für dieses Modell die Herstellerwerte statt der Gemma-Werte oben.',
        ],
        codeBlock: 'FROM gemma4:31b\nPARAMETER temperature 1.0\nPARAMETER top_p 0.95\nPARAMETER top_k 64\nPARAMETER num_ctx 8192\nSYSTEM """Act as a fiction co-writer. Write in close third person, past tense, short sentences. Keep the character sheet that follows consistent."""',
        codeLanguage: 'text',
      },
      poetryTips: {
        id: 'poetry-writing',
        title: 'Beste Open-Weight-Modelle für Poesie',
        content: [
          '**Wir haben kein Leaderboard gefunden, das Poesie getrennt bewertet; die Poesie-Empfehlung folgt daher der Rangliste nach Speicherstufe.** Für strenge Formen (Sonette, Haiku, Villanellen) senken Sie die Temperatur auf 0,7–0,85 (redaktioneller Bereich), weil hohe Temperaturen Metrum und Reim eher brechen; für freie Verse gilt der Prosa-Bereich.',
        ],
        items: [
          '**24 GB:** Gemma 4 31B oder Qwen3.8-27B. Lassen Sie beide denselben kurzen Gedicht-Prompt schreiben und behalten Sie die Stimme, die Ihnen besser gefällt.',
          '**Kleinere Stufen:** Gemma 4 12B (12 GB) oder Qwen3.5 9B (8 GB).',
          '**Strenge Formen:** Modelle arbeiten mit Token, nicht mit Silben; zählen Sie Silben und prüfen Sie Reime daher von Hand.',
          '**Nennen Sie die Form ausdrücklich:** „Schreibe ein Haiku (5-7-5 Silben) über Herbstregen“ oder „Schreibe ein Shakespeare-Sonett (ABAB CDCD EFEF GG, Jambus) über Verlust“. Vage Prompts wie „schreibe ein Gedicht über Liebe“ führen zu generischen freien Versen.',
        ],
      },
      promptExamples: {
        id: 'prompt-examples',
        title: 'Schlechter vs. guter Prompt',
        items: [
          '❌ „Schreibe eine Fantasy-Geschichte“ → ✅ „Schreibe eine Fantasy-Szene mit 500 Wörtern, in der ein Schmuggler mit einem Drachen um antike Artefakte verhandelt. Nutze sinnliche Details und halte den Dialog angespannt.“',
          '❌ „Schreibe etwas Interessantes“ → ✅ „Schreibe eine Eröffnungsszene mit 300 Wörtern über einen schiefgegangenen Raub. Die Hauptfigur merkt mitten im Einsatz, dass ihr Partner sie verraten hat. Nutze kurze, knappe Sätze passend zum Tempo.“',
          '❌ „Schreibe einen Krimi“ → ✅ „Setze diese Detektivszene fort: [vorheriger Text]. Die Detektivin erkennt an einem Detail, dass der Verdächtige lügt. Zeige, erzähle nicht, wie sie den Widerspruch bemerkt.“',
          '❌ „Mach es interessanter“ → ✅ „Schreibe den vorherigen Absatz als Noir-Fiktion um: knappe Dialoge, zynischer innerer Monolog, konkrete sinnliche Details (Geräusche, Gerüche, Texturen).“',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Welches lokale LLM ist das beste für kreatives Schreiben?',
            a: 'Gemma 4 31B und Qwen3.8-27B sind die besten lokalen Ausgangspunkte dieser Rangliste, und beide passen auf eine 24-GB-GPU (19–20 GB bzw. 18–19 GB Gewichte). Gemma 4 31B ist unsere redaktionelle Prosa-Wahl: Der Rubrik-Wert in EQ-Bench Creative Writing v3 ist höher (13,60 gegenüber 12,96), obwohl Qwen3.8-27B den höheren Elo hat (1670 gegenüber 1369). Qwen3.8-27B ist die Wahl für lange Projekte. Auf kleineren Karten nehmen Sie Gemma 4 12B (12 oder 16 GB). Testen Sie zwei Kandidaten an eigenen Szenen.',
          },
          {
            q: 'Welches lokale LLM eignet sich am besten für Geschichten und Romane?',
            a: 'Wählen Sie das größte Modell, das mit Reserve für den Kontext in Ihren Speicher passt. Gemma 4 31B eignet sich für Prosa auf 24 GB, Qwen3.8-27B mit 256K Kontext für Romanprojekte, und Llama 3.3 70B ist die Referenz ab 48 GB. Der Engpass ist meist die Struktur: Gliederung, Figurensteckbrief und kurze Kapitelzusammenfassungen halten ein langes Projekt konsistent.',
          },
          {
            q: 'Welches Ollama-Modell ist das beste für kreatives Schreiben?',
            a: 'Auf 24 GB `ollama run gemma4:31b` für Prosa oder `ollama run qwen3.8:27b` für lange Projekte. Auf 12 oder 16 GB `gemma4:12b`, auf 8 GB `qwen3.5:9b`, ab 48 GB `llama3.3:70b`. Erhöhen Sie `num_ctx` für lange Szenen und schalten Sie Thinking für Fiktion aus.',
          },
          {
            q: 'Welche lokalen LLMs eignen sich zum Schreiben mit nur 8 GB VRAM?',
            a: 'Qwen3.5 9B (6,6–7,6 GB, 256K Kontext) ist ein aktuelles Modell der 8-GB-Klasse bei Ollama. Für das Modell ist kein Kreativwert veröffentlicht; führen Sie daher eigene Testszenen durch und rechnen Sie damit, dass kleinere Modelle lange Szenen weniger zuverlässig zusammenhalten als die 24-GB-Modelle.',
          },
          {
            q: 'Welches Open-Weight-Modell ist am besten für Poesie?',
            a: 'Wir haben kein Leaderboard gefunden, das Poesie getrennt bewertet; nutzen Sie daher die Rangliste nach Speicherstufe: Gemma 4 31B oder Qwen3.8-27B auf 24 GB, Gemma 4 12B auf 12 GB, Qwen3.5 9B auf 8 GB. Senken Sie für strenge Formen wie Sonette oder Haiku die Temperatur auf 0,7–0,85 und prüfen Sie Silben und Reime von Hand.',
          },
          {
            q: 'Welches Modell sollte ich in LM Studio für kreatives Schreiben laden?',
            a: 'Es gilt dieselbe Rangliste. LM Studio und Ollama führen beide quantisierte GGUF-Dateien aus, es gibt also kein eigenes LM-Studio-Modell: Suchen Sie im Modellbrowser von LM Studio nach dem Modellnamen und laden Sie den Build, der in Ihren Speicher passt.',
          },
          {
            q: 'Erinnert sich das Modell an frühere Teile meiner Geschichte?',
            a: 'Nur innerhalb seines Kontextfensters. Die Hauptempfehlungen dieses Ratgebers bieten 32K bis 256K Token, doch längerer Kontext braucht mehr Speicher, und ein Modell vergisst alles außerhalb des Fensters. Beginnen Sie bei langen Projekten jede Sitzung mit einer kurzen Zusammenfassung der Geschichte und dem Figurensteckbrief.',
          },
          {
            q: 'Kann ein lokales LLM Claude oder ChatGPT für Fiktion ersetzen?',
            a: 'Nicht auf dem Niveau der Spitzenreiter: In EQ-Bench Creative Writing v3 erreicht GPT-6 Astra 2175 Elo, Qwen3.8-27B als höchste 24-GB-Empfehlung dieses Leitfadens 1670. Ein lokales 24-GB-Modell kann für Entwürfe trotzdem genügen, und Manuskripte bleiben auf Ihrem Rechner. Sampling-Einstellungen und ein guter Systemprompt schließen einen Teil der praktischen Lücke.',
          },
          {
            q: 'Fällt die Quantisierung beim kreativen Schreiben auf?',
            a: 'Das kann sein, weil Builds mit niedrigerer Bit-Zahl etwas Präzision verlieren. Eine Studie speziell zum kreativen Schreiben zitieren wir nicht. Die Standardbuilds von Ollama sind 4-Bit; wenn Sie Speicherreserve haben, vergleichen Sie einen Build mit höherer Bit-Zahl mit dem 4-Bit-Build an derselben Szene und behalten Sie den, der Ihnen besser gefällt.',
          },
          {
            q: 'Welche Temperatur sollte ich für kreatives Schreiben verwenden?',
            a: 'Als redaktioneller Startbereich: 0,9–1,1 für Prosa und 0,7–0,85 für knappe Dialoge oder strenge Gedichtformen. Herstellervorgaben sind ein solider Anker: Google nennt 1,0 (top-p 0,95, top-k 64) für Gemma 4, Alibaba nennt für Qwen3.8 1,0 im Thinking-Modus und 0,7 im Nicht-Thinking-Modus. Schalten Sie den Thinking-Modus für Fiktion aus.',
          },
          {
            q: 'Darf ich die Ausgaben lokaler LLMs kommerziell nutzen?',
            a: 'Das hängt von der Lizenz ab. Gemma 4, Qwen3.8, Mistral Small 3 und Hermes 4.3 sind unter Apache 2.0 aufgeführt, Llama 3.3 nutzt die eigene Meta Llama 3.3 Community License, und Fimbulvetr-11B steht unter CC BY-NC 4.0 (nicht kommerziell). Lesen Sie die Lizenz auf der Modellkarte des konkret genutzten Builds. Das ist keine Rechtsberatung.',
          },
          {
            q: 'Lohnen sich Fimbulvetr und Midnight-Rose noch?',
            a: 'Nur, wenn Ihnen ihr Stil besser gefällt. Fimbulvetr-11B-v2 ist ein Solar-basiertes Modell unter nicht kommerzieller Lizenz, und Midnight-Rose-70B ist ein Merge auf Basis von Llama 2 70B; beide sind älter als die 2026er Modelle in diesem Ratgeber, und für keines haben wir einen Creative-Writing-Benchmark-Wert gefunden.',
          },
          {
            q: 'Warum vergisst mein lokales Modell den Anfang meiner Geschichte?',
            a: 'Weil Ollama mit einem kleinen Kontextfenster startet: laut Ollama-Dokumentation 4K Token unter 24 GiB VRAM, 32K von 24 bis 48 GiB und 256K ab 48 GiB. Text außerhalb des Fensters sieht das Modell nicht. Erhöhen Sie `OLLAMA_CONTEXT_LENGTH` (dafür ist mehr Speicher nötig) und beginnen Sie jede Sitzung mit einer kurzen Zusammenfassung der Geschichte und dem Figurensteckbrief.',
          },
          {
            q: 'Wie verhindere ich, dass sich ein lokales Modell wiederholt?',
            a: 'Prüfen Sie der Reihe nach: Ist das Kontextfenster groß genug für Prompt und bisherigen Text, ist der Thinking-Modus aus, und ist die Temperatur nicht extrem niedrig? Hilft das nicht, erhöhen Sie `repeat_penalty` in kleinen Schritten; die Modelfile-Referenz von Ollama nennt als Standard 1,0 (deaktiviert). Große Werte können die Prosa verzerren, vergleichen Sie daher eine Szene davor und danach.',
          },
          {
            q: 'Welches lokale LLM eignet sich am besten zum Lektorieren und Umschreiben?',
            a: 'Wir haben kein Leaderboard für kreatives Schreiben gefunden, das Lektorat bewertet; dies ist daher eine redaktionelle Empfehlung: Nutzen Sie das größte anweisungstreue Modell, das in Ihren Speicher passt, etwa Qwen3.8-27B oder Gemma 4 31B auf 24 GB oder Gemma 4 12B auf 12 GB, bei niedrigerer Temperatur (0,5–0,7 als Startbereich). Sagen Sie, was geändert und was beibehalten werden soll, und lassen Sie sich die Änderungen als Liste ausgeben. Testen Sie an einer Seite eigenen Textes.',
          },
          {
            q: 'Können lokale LLMs gute japanische, chinesische oder koreanische Fiktion schreiben?',
            a: 'Die Sprachabdeckung unterscheidet sich je Modellkarte: Gemma 4 nennt Unterstützung für mehr als 35 Sprachen ab Werk (Vortraining auf mehr als 140), Qwen3.5 9B 201 Sprachen und Dialekte, und Mistral Small 3 führt Chinesisch, Japanisch und Koreanisch auf; Llama 3.3 listet acht Sprachen, darunter keine dieser drei. Modellkarten beschreiben die Abdeckung, nicht die Prosaqualität, und einen Kreativwert für nicht englische Prosa haben wir nicht gefunden. Testen Sie vor der Entscheidung eine Szene von 300 Wörtern in Ihrer Sprache.',
          },
          {
            q: 'Muss ich bei Amazon KDP angeben, dass ein lokales Modell mitgeschrieben hat?',
            a: 'Ja, wenn die KI den Text selbst erzeugt hat. Die [KDP-Inhaltsrichtlinien](https://kdp.amazon.com/de_DE/help/topic/G200672390) verlangen die Angabe KI-generierter Texte, Bilder und Übersetzungen beim Veröffentlichen oder erneuten Veröffentlichen eines Buchs, auch wenn Sie den Entwurf danach umfangreich überarbeitet haben. Haben Sie den Text selbst geschrieben und die KI nur zum Brainstorming, Lektorieren oder zur Fehlerkontrolle genutzt, gilt er als KI-assistiert und muss nicht angegeben werden. Ob das Modell lokal oder in der Cloud läuft, ändert daran nichts (Stand der Prüfung: 2026-12-18).',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Ollama-Bibliothek: Gemma 4](https://ollama.com/library/gemma4) -- Tags, Download-Größen und Kontextfenster',
          '[Ollama-Bibliothek: Qwen3.8](https://ollama.com/library/qwen3.8) und [Qwen3.5](https://ollama.com/library/qwen3.5) -- Tags, Größen und Kontextfenster',
          '[Ollama-Bibliothek: Mistral Small](https://ollama.com/library/mistral-small) und [Llama 3.3](https://ollama.com/library/llama3.3) -- Tags, Größen, Kontext und Lizenzhinweise',
          '[Hugging Face: Modellkarte Gemma 4 31B](https://huggingface.co/google/gemma-4-31B-it) und [Gemma 4 12B](https://huggingface.co/google/gemma-4-12B-it) -- Lizenz, Kontextlänge, Sampling-Vorgaben',
          '[Hugging Face: Modellkarte Qwen3.8-27B](https://huggingface.co/Qwen/Qwen3.8-27B) -- Lizenz, nativer Kontext, empfohlenes Sampling',
          '[Hugging Face: Hermes 4.3 36B](https://huggingface.co/NousResearch/Hermes-4.3-36B) -- Basismodell, Lizenz, RefusalBench-Werte, GGUF-Dateien',
          '[Hugging Face: Fimbulvetr-11B-v2](https://huggingface.co/Sao10K/Fimbulvetr-11B-v2) und [Midnight-Rose-70B](https://huggingface.co/sophosympatheia/Midnight-Rose-70B-v2.0.3) -- Basismodelle und Lizenzen',
          '[EQ-Bench Creative Writing v3](https://eqbench.com/creative_writing.html) -- alle Werte für kreatives Schreiben auf dieser Seite',
          '[Ollama-Dokumentation: Thinking](https://docs.ollama.com/capabilities/thinking) -- der Parameter `think`',
          '[Ollama-Dokumentation: Kontextlänge](https://docs.ollama.com/context-length) -- Standard-Kontext nach VRAM und wie man ihn ändert',
          '[Ollama-Dokumentation: FAQ](https://docs.ollama.com/faq) -- Flash Attention und Quantisierung des K/V-Caches',
          '[Ollama-Dokumentation: Modelfile](https://docs.ollama.com/modelfile) -- PARAMETER-Standardwerte, SYSTEM und `ollama create`',
          '[Hugging Face: Modellkarten Qwen3.5 9B](https://huggingface.co/Qwen/Qwen3.5-9B), [Mistral Small 3 24B](https://huggingface.co/mistralai/Mistral-Small-24B-Instruct-2501) und [Llama 3.3 70B](https://huggingface.co/meta-llama/Llama-3.3-70B-Instruct) -- unterstützte Sprachen und Lizenzen',
          '[Amazon KDP: Inhaltsrichtlinien](https://kdp.amazon.com/de_DE/help/topic/G200672390) -- Angabepflicht für KI-generierte Inhalte (geprüft am 2026-12-18)',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Häufige Fehler bei Auswahl und Einsatz lokaler Modelle zum Schreiben',
        items: [
          '**Auswahl nach einem allgemeinen Benchmark-Rang.** Coding- und Reasoning-Leaderboards sagen wenig über Prosa. Nutzen Sie Kreativ-Listen wie EQ-Bench und testen Sie dann an eigenen Szenen.',
          '**Sampling wie beim Coding.** Temperatur 0,2–0,4 führt tendenziell zu flacher Prosa; kreatives Schreiben braucht grob 0,9–1,1 (redaktioneller Bereich).',
          '**Thinking-Modus eingeschaltet lassen.** Planungsgetriebene Ausgabe kann konstruiert wirken. Schalten Sie ihn für Fiktion aus.',
          '**Kontextspeicher ignorieren.** Ein Modell mit 19–20 GB lässt auf einer 24-GB-Karte wenig Platz, sobald Sie das Kontextfenster vergrößern.',
          '**Dünne Prompts.** „Schreibe eine Geschichte“ liefert generische Ergebnisse; ergänzen Sie Erzählperspektive, Zeitform, Länge, Figurensteckbrief und eine ausdrückliche Vorgabe.',
          '**Im Chatfenster überarbeiten.** Erzeugen Sie im Chat und überarbeiten Sie im Texteditor; wer die Prosa selbst überarbeitet, behält seine Stimme.',
          '**Dem Standard-Kontextfenster vertrauen.** Ollama startet unter 24 GiB VRAM mit 4K Token, sodass eine lange Szene samt Figurensteckbrief unbemerkt aus dem Blickfeld fallen kann. Legen Sie die Kontextlänge selbst fest.',
          '**Entwurf und Lektorat mit denselben Einstellungen.** Ein Durchgang mit hoher Temperatur eignet sich für Ideen, aber schlecht zum Korrigieren von Grammatik; nutzen Sie für Korrekturen einen zweiten Durchgang mit niedrigerer Temperatur.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Beste lokale LLMs 2026](/de/local-llms/best-local-llms) -- Gesamtranking über alle Einsatzzwecke',
          '[Wie viel VRAM brauchen lokale LLMs?](/de/local-llms/how-much-vram-local-llm) -- Speicherbedarf für jedes Modell und jede Quantisierung berechnen',
          '[Leitfaden: LLM-Fine-Tuning lokal](/de/local-llms/fine-tuning-local-llms-lora) -- Wie LoRA-Fine-Tuning auf Consumer-Hardware funktioniert',
          '[Ollama vs. LM Studio im Vergleich](/de/local-llms/ollama-vs-lm-studio) -- Welches Tool zu kreativen Workflows passt',
          '[Temperatur und Top-P erklärt](/de/prompt-engineering/temperature-and-top-p-control-ai-creativity) -- Kreative Ausgabe steuern',
          '[Beste lokale LLMs für kreatives Schreiben: erweiterter Ratgeber](/de/power-local-llm/best-local-llm-creative-writing) -- Frontends, Worldbuilding und Low-Refusal-Modelle nach VRAM-Stufe',
          '[Unzensierte KI-Schreibtools in der Cloud](/de/power-local-llm/uncensored-ai-writing-cloud) -- Fünf gehostete Dienste für Erwachsenenliteratur im Vergleich',
          '[Uncensored Local LLMs for Creative Writing: Ethics, Legality & Best Practices](/de/power-local-llm/uncensored-local-llm-creative-writing-ethics) -- Ablehnungsverhalten und Grenzen',
          '[Ollama installieren](/de/local-llms/how-to-install-ollama) -- Die in diesem Ratgeber genutzte Laufzeitumgebung einrichten',
          '[Ollama-Befehle im Überblick](/de/local-llms/ollama-command-guide) -- Alltägliche Befehle zum Starten, Auflisten und Entfernen von Modellen',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    theme: 'Best Models',
    title: 'Meilleurs LLM locaux pour l\'écriture créative en 2026 : fiction, poésie et textes longs selon votre VRAM',
    seoTitle: 'Meilleurs LLM locaux d\'écriture créative 2026 par VRAM',
    intro: 'Gemma 4 31B et Qwen3.8-27B sont les deux modèles locaux par lesquels commencer en écriture créative : tous deux tiennent sur un GPU de 24 Go. Ce guide classe des modèles à poids ouverts pour la fiction, la poésie et les textes longs par palier de mémoire (8, 12, 16, 24 et 48 Go), avec balises Ollama, licences et base du classement.',
    metaDescription: 'Meilleurs LLM locaux pour l\'écriture créative, histoires et poésie en 2026 : Gemma 4 31B et Qwen3.8-27B pour 24 Go, plus des choix pour 8 à 48 Go.',
    twitterDescription: 'Meilleurs LLM locaux pour l\'écriture créative en 2026 par VRAM : Gemma 4 31B, Qwen3.8-27B, Gemma 4 12B, Llama 3.3 70B. Licences et balises Ollama incluses.',
    heroImage: '/images/best-local-llms-for-creative-writing-hero-fr.webp',
    publishDate: '2026-04-04',
    leadAnswerBlock: '**Gemma 4 31B et Qwen3.8-27B sont les deux LLM locaux pour débuter en écriture créative ; tous deux tiennent sur un GPU de 24 Go.** Gemma 4 31B est le choix prose, Qwen3.8-27B le choix projets longs. Les paliers inférieurs suivent. Classement éditorial, pas un test PromptQuorum.',
    audience: 'Débutants qui lancent leur premier LLM local sur du matériel grand public',
    dateModified: '2026-12-18',
    readTime: '9 min de lecture',
    educationalLevel: 'Débutant',
    primaryTerm: 'LLM local écriture créative',
    toc: [
      {
        label: 'Points clés',
        anchor: '#key-takeaways',
      },
      {
        label: 'Base du classement',
        anchor: '#ranking-basis',
      },
      {
        label: 'Meilleur modèle par palier de mémoire',
        anchor: '#best-by-memory',
      },
      {
        label: '#1 Gemma 4 31B',
        anchor: '#gemma-4-31b',
      },
      {
        label: '#2 Qwen3.8-27B',
        anchor: '#qwen3-8-27b',
      },
      {
        label: '#3 Choix pour 8, 12 et 16 Go',
        anchor: '#smaller-tiers',
      },
      {
        label: '#4 Llama 3.3 70B',
        anchor: '#llama-3-3-70b',
      },
      {
        label: '#5 Modèles communautaires et à faible refus',
        anchor: '#community-models',
      },
      {
        label: 'Local ou cloud',
        anchor: '#cloud-vs-local',
      },
      {
        label: 'Meilleurs modèles selon la tâche d\'écriture',
        anchor: '#writing-jobs',
      },
      {
        label: 'Écrire dans d\'autres langues que l\'anglais',
        anchor: '#other-languages',
      },
      {
        label: 'Réglages et prompts',
        anchor: '#prompting-settings',
      },
      {
        label: 'Fenêtre de contexte et mémoire',
        anchor: '#context-memory',
      },
      {
        label: 'Enregistrer ses réglages dans un Modelfile',
        anchor: '#modelfile-setup',
      },
      {
        label: 'Meilleurs modèles pour la poésie',
        anchor: '#poetry-writing',
      },
      {
        label: 'Mauvais prompt et bon prompt',
        anchor: '#prompt-examples',
      },
      {
        label: 'Erreurs courantes',
        anchor: '#common-mistakes',
      },
      {
        label: 'Lectures complémentaires',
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
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Gemma 4 31B (prose) et Qwen3.8-27B (projets longs) sont les meilleurs points de départ locaux pour l\'écriture créative sur un GPU de 24 Go ; pour les autres paliers de mémoire, choisissez Qwen3.5 9B, Gemma 4 12B ou Llama 3.3 70B.',
          },
          {
            type: 'plain-terms',
            text: 'Choisissez le plus grand modèle qui tient dans votre mémoire avec de la marge pour le contexte. Sur une carte de 24 Go, c\'est Gemma 4 31B pour la prose ou Qwen3.8-27B pour les projets longs. L\'écriture créative n\'a pas de réponse unique : testez deux candidats sur vos propres scènes et gardez la voix que vous préférez.',
          },
        ],
        items: [
          '**Gemma 4 31B est le choix pour la prose sur 24 Go.** Environ 19–20 Go, contexte de 256K, Apache 2.0, et la meilleure note de grille des deux choix 24 Go sur EQ-Bench Creative Writing v3 (13,60 contre 12,96) ; Qwen3.8-27B est devant en Elo (1670 contre 1369).',
          '**Qwen3.8-27B est le choix pour les longs projets.** 18–19 Go sur Ollama, contexte de 256K, Apache 2.0 et 1670 Elo sur EQ-Bench Creative Writing v3. Sa fiche de modèle ne mentionne pas l’écriture créative : testez sa voix sur vos propres scènes.',
          '**Choisissez d\'abord selon votre mémoire.** 8 Go : Qwen3.5 9B. 12 à 16 Go : Gemma 4 12B. 24 Go : Gemma 4 31B ou Qwen3.8-27B. 48 Go ou plus : Llama 3.3 70B.',
          '**Les anciens modèles communautaires ne sont plus le choix par défaut.** Fimbulvetr-11B (CC BY-NC 4.0, non commercial) et Midnight-Rose-70B (une fusion de Llama 2) sont antérieurs aux modèles ci-dessus ; ne les utilisez que si vous préférez leur voix.',
          '**Réglez l\'échantillonnage pour la prose, pas pour le code.** Commencez à une température de 0.9–1.1 (plage éditoriale ; Google indique 1.0 pour Gemma 4) et désactivez le mode de réflexion.',
          '**Augmentez la longueur de contexte d\'Ollama pour les longues scènes.** En dessous de 24 GiB de VRAM, Ollama démarre avec une fenêtre de 4K tokens, si bien qu\'un modèle peut perdre le début d\'une scène ; définissez une fenêtre plus grande, gardez un court résumé de l\'histoire et reportez-vous aux sections de réglages plus bas.',
          '**Le haut du classement reste hors de portée d’un matériel domestique.** Sur EQ-Bench Creative Writing v3, GPT-6 Astra (fermé) obtient 2175 Elo et Kimi K3.1-Pro, à poids ouverts, 2170 ; les deux choix 24 Go sont loin derrière. Les modèles locaux l’emportent sur la confidentialité, le coût et le contrôle.',
        ],
      },
      rankingBasis: {
        id: 'ranking-basis',
        title: 'Base du classement (et ce qu\'il n\'est pas)',
        content: [
          '**Il s\'agit d\'un classement éditorial établi à partir de fiches de modèles, de la bibliothèque Ollama et de classements publics. PromptQuorum n\'a pas réalisé de nouveau test d\'écriture noté pour l\'établir.** L\'écriture créative n\'a pas de réponse unique : les benchmarks la mesurent imparfaitement et les classements divergent.',
        ],
        items: [
          '**Tailles et contexte :** relevés sur les pages de la bibliothèque Ollama pour [Gemma 4](https://ollama.com/library/gemma4), [Qwen3.8](https://ollama.com/library/qwen3.8), [Qwen3.5](https://ollama.com/library/qwen3.5), [Mistral Small](https://ollama.com/library/mistral-small) et [Llama 3.3](https://ollama.com/library/llama3.3). Les tailles sont celles de téléchargement des versions 4 bits par défaut ; la mémoire de contexte s\'ajoute.',
          '**Licences et réglages d\'échantillonnage :** relevés sur les fiches de modèles Hugging Face citées dans les Sources.',
          '**Scores d’écriture créative :** [EQ-Bench Creative Writing v3](https://eqbench.com/creative_writing.html), un benchmark jugé par un LLM qui publie un classement Elo et une note de grille distincte, qui peuvent classer deux modèles différemment. Tous les scores de cette page viennent de cette seule liste.',
          '**Les mentions « idéal pour »** sont des recommandations éditoriales fondées sur ces sources, pas des résultats mesurés.',
          '**Testez chaque choix vous-même avec quatre prompts :** poursuivre une scène sur 500 mots (ton et voix), écrire un paragraphe dans le style d\'un auteur nommé (le style change-t-il ?), écrire une histoire de 1,000 mots avec une chute (mise en place et dénouement) et écrire un dialogue à deux personnages (les voix sont-elles distinctes ?).',
          'Pour approfondir les interfaces, la construction de mondes et les modèles à faible refus, voir le [guide complet de l\'écriture créative](/fr/power-local-llm/best-local-llm-creative-writing).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Considérez chaque choix comme une hypothèse de départ : passez les mêmes trois scènes dans deux candidats et gardez celui dont la voix vous convient le mieux.',
          },
        ],
      },
      bestByMemory: {
        id: 'best-by-memory',
        title: 'Meilleur LLM local pour l\'écriture créative par palier de mémoire',
        content: [
          '**Choisissez d\'abord selon la mémoire : le modèle doit tenir avec de la marge pour le contexte.** Les tailles sont celles de téléchargement sur Ollama avec la quantification 4 bits par défaut ; la mémoire de contexte (cache KV) s\'ajoute, environ 2–6 Go pour les scènes longues (estimation).',
        ],
        columns: [
          'Votre mémoire',
          'Modèle (balise Ollama)',
          'Poids',
          'Contexte',
        ],
        rows: [
          {
            'Votre mémoire': 'GPU 8 Go',
            'Modèle (balise Ollama)': 'Qwen3.5 9B (qwen3.5:9b)',
            Poids: '6.6–7.6 Go',
            Contexte: '256K',
          },
          {
            'Votre mémoire': 'GPU 12 Go',
            'Modèle (balise Ollama)': 'Gemma 4 12B (gemma4:12b)',
            Poids: '7.7–8.0 Go',
            Contexte: '256K',
          },
          {
            'Votre mémoire': 'GPU 16 Go',
            'Modèle (balise Ollama)': 'Gemma 4 12B (gemma4:12b)',
            Poids: '7.7–8.0 Go',
            Contexte: '256K',
          },
          {
            'Votre mémoire': 'GPU 24 Go / Mac 32 Go',
            'Modèle (balise Ollama)': 'Gemma 4 31B (gemma4:31b)',
            Poids: '19–20 Go',
            Contexte: '256K',
          },
          {
            'Votre mémoire': 'GPU 24 Go / Mac 32 Go',
            'Modèle (balise Ollama)': 'Qwen3.8-27B (qwen3.8:27b)',
            Poids: '18–19 Go',
            Contexte: '256K',
          },
          {
            'Votre mémoire': 'GPU 24 Go, plus rapide',
            'Modèle (balise Ollama)': 'Gemma 4 26B A4B (gemma4:26b)',
            Poids: '16–19 Go',
            Contexte: '256K',
          },
          {
            'Votre mémoire': 'GPU 48 Go / Mac 64 Go',
            'Modèle (balise Ollama)': 'Llama 3.3 70B (llama3.3:70b)',
            Poids: '43 Go',
            Contexte: '128K',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Sur un Mac, la mémoire unifiée est partagée avec macOS. Sur un Mac de 32 Go, comptez environ 24 Go utilisables pour le modèle et le contexte : c\'est suffisant pour Gemma 4 31B ou Qwen3.8-27B, mais il reste peu de Go pour le contexte.',
          },
        ],
      },
      gemma31: {
        id: 'gemma-4-31b',
        title: '#1 Gemma 4 31B : le choix prose pour un GPU de 24 Go',
        content: [
          '**Gemma 4 31B est notre premier choix pour la prose sur un GPU de 24 Go ou un Mac de 32 Go.** C’est un modèle dense de 30,7B (19–20 Go sur Ollama) avec un contexte de 256K sous Apache 2.0. Sur EQ-Bench Creative Writing v3, il obtient 13,60 à la grille et 1369 Elo ; Qwen3.8-27B a l’Elo le plus élevé (1670) et la note de grille la plus basse (12,96). Ce choix est donc éditorial, pas celui du classement.',
          'La fiche de modèle de Google cite la génération de texte, comme les poèmes et les scénarios, parmi les usages prévus et recommande une température de 1.0, top-p 0.95, top-k 64. Avec 19–20 Go, il reste peu de place pour le contexte sur une carte de 24 Go : gardez une fenêtre de contexte modérée ou choisissez Gemma 4 26B A4B (16–19 Go), un modèle à mélange d\'experts qui active environ 4B paramètres par token et a obtenu 1305 Elo dans la même liste EQ-Bench.',
        ],
        columns: [
          'Caractéristique',
          'Valeur',
        ],
        rows: [
          {
            'Caractéristique': 'Idéal pour',
            Valeur: 'Prose sur un GPU de 24 Go',
          },
          {
            'Caractéristique': 'Poids (Ollama)',
            Valeur: '19–20 Go',
          },
          {
            'Caractéristique': 'Contexte',
            Valeur: '256K tokens',
          },
          {
            'Caractéristique': 'Licence',
            Valeur: 'Apache 2.0',
          },
          {
            'Caractéristique': 'Commande Ollama',
            Valeur: 'ollama run gemma4:31b',
          },
        ],
      },
      qwen27: {
        id: 'qwen3-8-27b',
        title: '#2 Qwen3.8-27B : le choix projets longs sur le même matériel',
        content: [
          '**Qwen3.8-27B est le choix pour les projets longs sur un GPU de 24 Go.** C\'est un modèle dense de 27B à 18–19 Go sur Ollama, avec 262,144 tokens de contexte natif (extensible à 1,000,000 de tokens selon la fiche de modèle) sous Apache 2.0.',
          'Alibaba le destine au code, aux agents et à la recherche, et la fiche de modèle ne mentionne pas l’écriture créative. EQ-Bench Creative Writing v3 lui attribue 1670 Elo (grille 12,96), l’Elo le plus élevé parmi les modèles de ce guide qui tiennent dans 24 Go. Le mode de réflexion est actif par défaut ; désactivez-le pour la fiction.',
        ],
        columns: [
          'Caractéristique',
          'Valeur',
        ],
        rows: [
          {
            'Caractéristique': 'Idéal pour',
            Valeur: 'Projets de roman, consignes',
          },
          {
            'Caractéristique': 'Poids (Ollama)',
            Valeur: '18–19 Go',
          },
          {
            'Caractéristique': 'Contexte',
            Valeur: '256K tokens',
          },
          {
            'Caractéristique': 'Licence',
            Valeur: 'Apache 2.0',
          },
          {
            'Caractéristique': 'Commande Ollama',
            Valeur: 'ollama run qwen3.8:27b',
          },
        ],
      },
      smallerTiers: {
        id: 'smaller-tiers',
        title: '#3 Choix pour 8, 12 et 16 Go',
        content: [
          '**En dessous de 24 Go, le choix est plus restreint et moins éprouvé : testez avant de vous engager.** Les petits modèles gardent généralement moins bien la cohérence des scènes longues que les grands.',
        ],
        items: [
          '**8 Go : Qwen3.5 9B** (`qwen3.5:9b`, 6.6–7.6 Go, contexte de 256K). Un modèle récent de la classe 8 Go sur Ollama. Aucun score créatif n\'est publié : essayez vos propres scènes.',
          '**12 Go : Gemma 4 12B** (`gemma4:12b`, 7,7–8,0 Go, contexte de 256K, Apache 2.0). EQ-Bench Creative Writing v3 indique 12,38 à la grille et 1290 Elo.',
          '**16 Go : Gemma 4 12B** (`gemma4:12b`, 7,7–8,0 Go). La même version que sur 12 Go ; la mémoire en plus sert à une fenêtre de contexte plus longue. Mistral Small 3 24B (`mistral-small:24b`, 14 Go, contexte de 32K, Apache 2.0) tient aussi, mais ne laisse qu\'environ 2 Go pour le contexte, et EQ-Bench place la version 2501 à 705 Elo, bien en dessous de Gemma 4 12B (1290).',
        ],
      },
      llama70: {
        id: 'llama-3-3-70b',
        title: '#4 Llama 3.3 70B : modèle de référence à partir de 48 Go',
        content: [
          '**Llama 3.3 70B (`llama3.3:70b`, 43 Go, contexte de 128K) est le plus grand modèle de ce guide et demande une configuration GPU de 48 Go ou un Mac avec 64 Go de mémoire unifiée.** Meta l\'a publié en décembre 2024 sous la Meta Llama 3.3 Community License, une licence propre et non une licence open source approuvée par l\'OSI.',
          'Les versions précédentes de cette page le plaçaient premier pour la prose. Ce n’est plus le cas : il ne figure pas dans EQ-Bench Creative Writing v3, contrairement à des modèles plus récents tenant dans 24 Go, et les versions plus récentes de Llama y obtiennent des scores faibles (Llama 4 Maverick 858 Elo, Llama 4 Scout 781). Gardez-le si vous avez la mémoire et aimez sa voix.',
        ],
      },
      communityModels: {
        id: 'community-models',
        title: '#5 Modèles communautaires et à faible refus',
        content: [
          '**Les modèles de fiction communautaires sont désormais une deuxième couche, pas le choix par défaut.** Vérifiez la licence de chaque modèle avant un usage commercial.',
        ],
        items: [
          '**Hermes 4.3 36B** (Nous Research, Apache 2.0) : basé sur ByteDance Seed-OSS-36B-Base, avec des fichiers GGUF de 4 à 8 bits sur Hugging Face. Nous indique qu\'il a répondu à 74.60 % (sans raisonnement) et 72.29 % (avec raisonnement) des prompts de son propre RefusalBench (donnée du développeur ; plus c\'est élevé, moins il y a de refus). Utilisez-le lorsqu\'un modèle instruct refuse une scène de fiction légitime, et relevez la température au-dessus des 0.6 de la fiche pour la prose.',
          '**Fimbulvetr-11B-v2** (Sao10K) : un modèle basé sur Solar sous licence CC BY-NC 4.0, donc réservé à un usage non commercial. La fiche recommande des préréglages SillyTavern. Nous n\'avons trouvé aucun score de benchmark d\'écriture créative pour ce modèle.',
          '**Midnight-Rose-70B** (sophosympatheia) : une fusion basée sur Llama 2 70B, sous la licence Llama 2 avec des restrictions héritées ; la fiche conseille environ 6144 tokens de contexte. Ce n\'est pas un modèle Llama 3.3.',
          'Si une conversion GGUF existe pour un ancien modèle, vous pouvez la charger dans LM Studio ou via `ollama run hf.co/<user>/<repo>` ; vérifiez d\'abord la licence de ce dépôt précis.',
          'Sur le comportement de refus, l\'éthique et les limites, voir [Uncensored Local LLMs for Creative Writing: Ethics, Legality & Best Practices](/fr/power-local-llm/uncensored-local-llm-creative-writing-ethics). L\'hébergement local ne change pas la loi, et l\'auteur reste responsable de ce qu\'il publie.',
        ],
      },
      cloudVsLocal: {
        id: 'cloud-vs-local',
        title: 'Modèles locaux ou modèles cloud pour écrire',
        content: [
          '**Les modèles cloud fermés obtiennent de meilleurs scores dans les classements d\'écriture créative ; les modèles locaux l\'emportent sur la confidentialité, le coût et le contrôle.**',
        ],
        items: [
          'Sur [EQ-Bench Creative Writing v3](https://eqbench.com/creative_writing.html), GPT-6 Astra mène avec 2175 Elo, devant Kimi K3.1-Pro à 2170 et Claude Fable 5.1 à 2151.',
          'Kimi K3.1-Pro, Kimi K3 (2084) et GLM-5.3 (2078) publient leurs poids, mais ils sont bien trop grands pour les paliers de 8 à 48 Go de ce guide. Parmi les modèles tenant dans 24 Go, Qwen3.8-27B est à 1670 et Gemma 4 31B à 1369.',
          '**Quand le local s\'impose :** manuscrits inédits, travaux clients sous NDA, travail hors ligne et projets où le coût par token compte.',
          '**Flux hybride :** rédigez et faites du brainstorming en local ; n\'utilisez un modèle cloud que pour le polissage de textes non sensibles, après avoir vérifié les conditions de traitement des données du fournisseur.',
          '**Vous préférez ne pas faire tourner un modèle vous-même ?** Consultez le [comparatif de cinq services d\'écriture dans le cloud pour la fiction adulte](/fr/power-local-llm/uncensored-ai-writing-cloud). Votre texte est alors traité sur les serveurs du fournisseur : vérifiez d\'abord ses conditions sur les données.',
        ],
      },
      writingJobs: {
        id: 'writing-jobs',
        title: 'Meilleur modèle local selon la tâche d\'écriture : idées, brouillons, articles et relecture',
        content: [
          '**Adaptez le modèle à la tâche : un petit modèle rapide pour les plans, un modèle de 24 Go pour les brouillons de fiction et une passe à température plus basse pour les corrections.** Ce sont des suggestions éditoriales fondées sur les fiches de modèles ci-dessus, pas des résultats de test ; nous n\'avons trouvé aucun classement d\'écriture créative qui note la relecture ou la rédaction d\'articles.',
        ],
        items: [
          '**Remue-méninges et plans :** la vitesse compte plus que la prose, donc Qwen3.5 9B (8 Go) ou Gemma 4 12B (12 Go) suffit. Demandez dix options, gardez-en deux et développez-les.',
          '**Premiers jets de fiction :** Gemma 4 31B pour la prose ou Qwen3.8-27B pour les longs projets sur 24 Go, avec la plage d\'échantillonnage pour la prose de la section des réglages.',
          '**Articles et textes informatifs structurés :** donnez un plan au modèle et générez section par section. Alibaba cite le travail professionnel et la recherche parmi les progrès de Qwen3.8-27B (fiche du modèle), c\'est donc un premier candidat raisonnable sur 24 Go ; comparez-le à Gemma 4 31B sur l\'un de vos articles.',
          '**Relecture et réécriture :** le respect des consignes compte plus que le brio. Essayez une température plus basse (0.5–0.7 est une plage éditoriale de départ), indiquez ce qu\'il faut changer et conserver, par exemple « corrige seulement la grammaire, garde mes formulations », et demandez les modifications sous forme de liste pour les vérifier une à une.',
          '**Brouillon et relecture en deux passes :** écrivez le brouillon avec les réglages de prose, puis lancez une passe de relecture distincte avec les réglages plus bas. Séparer les deux tâches rend chaque prompt plus court et plus facile à vérifier.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Testez chaque recommandation sur une page de votre propre texte avant de l\'utiliser pour un manuscrit entier.',
          },
        ],
      },
      otherLanguages: {
        id: 'other-languages',
        title: 'Écrire en japonais, chinois, coréen et dans d\'autres langues',
        content: [
          '**Les fiches de modèles indiquent la couverture linguistique, pas la qualité d\'écriture, et nous n\'avons trouvé aucun score de création littéraire pour la prose non anglaise ; testez donc chaque recommandation sur une scène dans votre langue.** Couverture selon chaque éditeur :',
        ],
        items: [
          '**Gemma 4 31B et 12B :** les fiches annoncent une prise en charge native de plus de 35 langues et un préentraînement sur plus de 140 langues.',
          '**Qwen3.5 9B :** selon sa fiche, la prise en charge a été étendue à 201 langues et dialectes. La fiche de Qwen3.8-27B n\'indique aucun nombre de langues.',
          '**Mistral Small 3 24B :** sa fiche énumère des dizaines de langues, dont le chinois, le japonais et le coréen.',
          '**Llama 3.3 70B :** Meta liste huit langues prises en charge (anglais, allemand, français, italien, portugais, hindi, espagnol et thaï) et déconseille l\'usage dans d\'autres langues sans fine-tuning ni garde-fous. Le japonais, le chinois, le coréen et l\'arabe ne figurent pas dans cette liste.',
          '**Comment tester :** rédigez le prompt système et une demande de scène de 300 mots dans la langue cible, puis vérifiez que la formulation sonne naturel et que le niveau de politesse ou de registre est celui demandé.',
        ],
      },
      promptingSettings: {
        id: 'prompting-settings',
        title: 'Réglages et prompts qui améliorent l\'écriture créative avec un LLM local',
        content: [
          'Cinq habitudes peuvent changer le résultat autant qu\'un changement de modèle.',
        ],
        numberedItems: [
          '**Réglez l\'échantillonnage pour la prose, pas pour le code.** Valeurs des éditeurs : Gemma 4 température 1.0, top-p 0.95, top-k 64 ; Qwen3.8 1.0 / 0.95 / top-k 20 en mode de réflexion et 0.7 / 0.8 / top-k 20 hors réflexion ; Hermes 4.3 0.6 / 0.95 / top-k 20. Comme plage éditoriale de départ, essayez une température de 0.9–1.1 pour la prose et 0.7–0.85 pour les dialogues serrés.',
          '**Désactivez le mode de réflexion pour la fiction.** Les modèles de raisonnement planifient avant d\'écrire, ce qui peut donner des scènes d\'allure construite. Qwen3.8 réfléchit par défaut ; dans l\'API Ollama, mettez `think` à `false`, ou utilisez le commutateur de réflexion de votre interface.',
          '**Nommez le style de façon concrète.** « Écris à la deuxième personne, au présent, phrases courtes, sans adverbes » fonctionne mieux que « écris de la fiction littéraire ». Citer un auteur donne une indication de style ; ne publiez pas de textes qui reproduisent la formulation d\'un auteur vivant.',
          '**Utilisez un prompt système persistant** avec point de vue, temps, genre, fiche de personnage et échantillons de voix, et recollez-le au début de chaque session.',
          '**Travaillez par sections et agrandissez la fenêtre de contexte.** Générez environ 500 mots à la fois et rappelez un court résumé de l\'histoire à chaque nouvelle session, car un modèle ne voit que ce qui tient dans son contexte. Le contexte par défaut d\'Ollama est limité ; dans une session interactive, tapez `/set parameter num_ctx 16384`. Des valeurs plus grandes consomment plus de mémoire.',
        ],
      },
      contextMemory: {
        id: 'context-memory',
        title: 'Fenêtre de contexte et mémoire : pourquoi un modèle local oublie votre histoire',
        content: [
          '**Ollama fixe la longueur de contexte par défaut selon votre VRAM : 4K tokens en dessous de 24 GiB, 32K de 24 à 48 GiB et 256K à partir de 48 GiB ([documentation Ollama](https://docs.ollama.com/context-length)).** Une carte de 16 Go démarre donc avec une fenêtre qu\'une longue scène peut remplir, et le texte hors de la fenêtre est invisible pour le modèle.',
        ],
        items: [
          '**Augmentez-la délibérément :** définissez `OLLAMA_CONTEXT_LENGTH` au démarrage du serveur, par exemple `OLLAMA_CONTEXT_LENGTH=8192 ollama serve`, ou utilisez le curseur de contexte dans les réglages de l\'application Ollama. Un contexte plus grand demande plus de mémoire ; vérifiez donc que le modèle tient toujours.',
          '**Budgétez la fenêtre :** le prompt système, la fiche de personnage, le résumé, le texte précédent et la réponse se partagent la même fenêtre. Avec la règle empirique courante d\'environ 0.75 mot anglais par token (estimation), 4096 tokens représentent environ 3000 mots au total.',
          '**Réduisez le cache plutôt que le modèle :** Ollama documente l\'activation de Flash Attention avec `OLLAMA_FLASH_ATTENTION=1` et la quantification du cache de contexte K/V avec `OLLAMA_KV_CACHE_TYPE`. D\'après la [FAQ d\'Ollama](https://docs.ollama.com/faq), `q8_0` utilise environ la moitié de la mémoire du `f16` par défaut pour une perte de précision très faible, et `q4_0` environ un quart pour une perte faible à moyenne. Le réglage est global pour tous les modèles et son effet dépend du modèle ; comparez donc une scène avant et après.',
          '**Gardez quand même un résumé de l\'histoire :** même une grande fenêtre ne contient pas un roman entier. Un résumé de 300 mots et la fiche de personnage en tête de chaque session coûtent peu de contexte et préservent la cohérence des noms et des faits.',
        ],
      },
      modelfileSetup: {
        id: 'modelfile-setup',
        title: 'Enregistrer ses réglages d\'écriture dans un Modelfile',
        content: [
          '**Un Modelfile enregistre une fois pour toutes le modèle, les valeurs d\'échantillonnage, la taille de contexte et le prompt système, de sorte que chaque session démarre avec la même configuration.** L\'exemple reprend les valeurs d\'échantillonnage indiquées par Google pour Gemma 4 ; adaptez les chiffres et le prompt système à votre projet.',
        ],
        items: [
          'Enregistrez le texte sous le nom `Modelfile`, créez le modèle avec `ollama create my-writer -f Modelfile` et lancez-le avec `ollama run my-writer` ([référence Modelfile](https://docs.ollama.com/modelfile)).',
          'Si un modèle répète des tournures, augmentez `repeat_penalty` par petits pas : la référence Modelfile indique 1.0 (désactivé) par défaut. Des valeurs comme 1.05–1.15 constituent une plage éditoriale de départ ; des valeurs plus élevées peuvent déformer la prose, retestez donc la même scène à chaque fois.',
          'Pour Qwen3.8 hors réflexion, la fiche du modèle indique en plus presence_penalty 1.5 ; utilisez pour ce modèle les valeurs de l\'éditeur plutôt que les valeurs Gemma ci-dessus.',
        ],
        codeBlock: 'FROM gemma4:31b\nPARAMETER temperature 1.0\nPARAMETER top_p 0.95\nPARAMETER top_k 64\nPARAMETER num_ctx 8192\nSYSTEM """Act as a fiction co-writer. Write in close third person, past tense, short sentences. Keep the character sheet that follows consistent."""',
        codeLanguage: 'text',
      },
      poetryTips: {
        id: 'poetry-writing',
        title: 'Meilleurs modèles à poids ouverts pour la poésie',
        content: [
          '**Nous n\'avons trouvé aucun classement qui note la poésie séparément ; le choix pour la poésie suit donc le classement par palier de mémoire.** Pour les formes strictes (sonnets, haïkus, villanelles), abaissez la température à 0.7–0.85 (plage éditoriale), car les températures élevées tendent à casser la métrique et la rime ; pour le vers libre, la plage de la prose s\'applique.',
        ],
        items: [
          '**24 Go :** Gemma 4 31B ou Qwen3.8-27B. Soumettez le même court poème aux deux et gardez la voix que vous préférez.',
          '**Paliers inférieurs :** Gemma 4 12B (12 Go) ou Qwen3.5 9B (8 Go).',
          '**Formes strictes :** les modèles travaillent avec des tokens et non des syllabes ; comptez donc les syllabes et vérifiez les rimes à la main.',
          '**Indiquez la forme explicitement :** « Écris un haïku (5-7-5 syllabes) sur la pluie d\'automne » ou « Écris un sonnet shakespearien (ABAB CDCD EFEF GG, pentamètre iambique) sur la perte ». Des prompts vagues comme « écris un poème sur l\'amour » donnent un vers libre générique.',
        ],
      },
      promptExamples: {
        id: 'prompt-examples',
        title: 'Mauvais prompt et bon prompt',
        items: [
          '❌ « Écris une histoire de fantasy » → ✅ « Écris une scène de fantasy de 500 mots où un contrebandier négocie avec un dragon des artefacts anciens. Utilise des détails sensoriels et garde le dialogue tendu. »',
          '❌ « Écris quelque chose d\'intéressant » → ✅ « Écris une scène d\'ouverture de 300 mots sur un braquage qui tourne mal. Le protagoniste découvre en pleine mission que son partenaire l\'a trahi. Utilise des phrases courtes et percutantes pour suivre le rythme. »',
          '❌ « Écris une enquête » → ✅ « Poursuis cette scène de détective : [texte précédent]. La détective comprend, grâce à un détail, que le suspect ment. Montre, ne dis pas, comment elle repère l\'incohérence. »',
          '❌ « Rends-le plus intéressant » → ✅ « Réécris le paragraphe précédent en fiction noire : dialogue sec, monologue intérieur cynique, détails sensoriels précis (sons, odeurs, textures). »',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Quel est le meilleur LLM local pour l\'écriture créative ?',
            a: 'Gemma 4 31B et Qwen3.8-27B sont les meilleurs points de départ locaux de ce classement, et tous deux tiennent sur un GPU de 24 Go (19–20 Go et 18–19 Go de poids). Gemma 4 31B est notre choix éditorial pour la prose : sa note de grille sur EQ-Bench Creative Writing v3 est plus élevée (13,60 contre 12,96), même si Qwen3.8-27B a l’Elo le plus élevé (1670 contre 1369). Qwen3.8-27B est le choix pour les longs projets. Sur des cartes plus petites, prenez Gemma 4 12B (12 ou 16 Go). Testez deux candidats sur vos propres scènes.',
          },
          {
            q: 'Quel est le meilleur LLM local pour écrire des histoires et des romans ?',
            a: 'Choisissez le plus grand modèle qui tient dans votre mémoire avec de la marge pour le contexte. Gemma 4 31B convient à la prose sur 24 Go, Qwen3.8-27B aux projets de roman grâce à son contexte de 256K, et Llama 3.3 70B est la référence à partir de 48 Go. Le goulot d\'étranglement est souvent la structure : un plan, une fiche de personnages et de courts résumés de chapitres maintiennent la cohérence d\'un long projet.',
          },
          {
            q: 'Quel modèle Ollama est le meilleur pour l\'écriture créative ?',
            a: 'Sur 24 Go, `ollama run gemma4:31b` pour la prose ou `ollama run qwen3.8:27b` pour les projets longs. Sur 12 ou 16 Go, `gemma4:12b` ; sur 8 Go, `qwen3.5:9b` ; à partir de 48 Go, `llama3.3:70b`. Augmentez `num_ctx` pour les scènes longues et désactivez la réflexion pour la fiction.',
          },
          {
            q: 'Quels LLM locaux conviennent le mieux pour écrire avec seulement 8 Go de VRAM ?',
            a: 'Qwen3.5 9B (6.6–7.6 Go, contexte de 256K) est un modèle récent de la classe 8 Go sur Ollama. Aucun score créatif n\'est publié : faites vos propres scènes de test, et attendez-vous à ce que les petits modèles tiennent moins bien les scènes longues que les modèles de 24 Go.',
          },
          {
            q: 'Quel modèle à poids ouverts est le meilleur pour la poésie ?',
            a: 'Nous n\'avons trouvé aucun classement qui note la poésie séparément ; suivez donc le classement par palier de mémoire : Gemma 4 31B ou Qwen3.8-27B sur 24 Go, Gemma 4 12B sur 12 Go, Qwen3.5 9B sur 8 Go. Pour les formes strictes comme les sonnets ou les haïkus, abaissez la température à 0.7–0.85 et vérifiez syllabes et rimes à la main.',
          },
          {
            q: 'Quel modèle charger dans LM Studio pour l\'écriture créative ?',
            a: 'Le même classement s\'applique. LM Studio et Ollama exécutent tous deux des fichiers GGUF quantifiés ; il n\'existe donc pas de modèle propre à LM Studio : cherchez le nom du modèle dans le navigateur de modèles de LM Studio et chargez la version qui tient dans votre mémoire.',
          },
          {
            q: 'Le modèle se souvient-il des parties précédentes de mon histoire ?',
            a: 'Uniquement dans sa fenêtre de contexte. Les principaux choix de ce guide offrent de 32K à 256K tokens, mais un contexte plus long consomme plus de mémoire, et le modèle oublie tout ce qui sort de la fenêtre. Pour les longs projets, commencez chaque session par un court résumé de l\'histoire et la fiche de personnages.',
          },
          {
            q: 'Un LLM local peut-il remplacer Claude ou ChatGPT pour la fiction ?',
            a: 'Pas au niveau des premiers du classement : sur EQ-Bench Creative Writing v3, GPT-6 Astra obtient 2175 Elo et Qwen3.8-27B, le mieux placé des choix 24 Go de ce guide, 1670. Un modèle local de 24 Go peut suffire pour les brouillons et garde vos manuscrits sur votre machine. Les réglages d’échantillonnage et un bon prompt système comblent une partie de l’écart pratique.',
          },
          {
            q: 'La quantification se remarque-t-elle en écriture créative ?',
            a: 'Cela peut arriver, car les versions à moins de bits perdent un peu de précision. Nous ne citons aucune étude sur l\'écriture créative à ce sujet. Les versions par défaut d\'Ollama sont en 4 bits ; si vous avez de la marge de mémoire, comparez une version à plus de bits avec la version 4 bits sur la même scène et gardez celle que vous préférez.',
          },
          {
            q: 'Quelle température utiliser pour l\'écriture créative ?',
            a: 'Comme plage éditoriale de départ, 0.9–1.1 pour la prose et 0.7–0.85 pour les dialogues serrés ou les formes poétiques strictes. Les valeurs des éditeurs sont un bon repère : Google indique 1.0 (top-p 0.95, top-k 64) pour Gemma 4, et Alibaba indique 1.0 en mode de réflexion et 0.7 hors réflexion pour Qwen3.8. Désactivez le mode de réflexion pour la fiction.',
          },
          {
            q: 'Puis-je utiliser les textes d\'un LLM local dans un cadre commercial ?',
            a: 'Cela dépend de la licence. Gemma 4, Qwen3.8, Mistral Small 3 et Hermes 4.3 sont indiqués sous Apache 2.0, Llama 3.3 utilise la Meta Llama 3.3 Community License propre à Meta, et Fimbulvetr-11B est sous CC BY-NC 4.0 (non commercial). Lisez la licence sur la fiche du modèle précis que vous utilisez. Ceci ne constitue pas un conseil juridique.',
          },
          {
            q: 'Fimbulvetr et Midnight-Rose valent-ils encore le coup ?',
            a: 'Seulement si vous préférez leur voix. Fimbulvetr-11B-v2 est un modèle basé sur Solar sous licence non commerciale, et Midnight-Rose-70B est une fusion basée sur Llama 2 70B ; tous deux sont antérieurs aux modèles de 2026 de ce guide, et nous n\'avons trouvé de score de benchmark d\'écriture créative pour aucun des deux.',
          },
          {
            q: 'Pourquoi mon modèle local oublie-t-il le début de mon histoire ?',
            a: 'Parce qu\'Ollama démarre avec une petite fenêtre de contexte : d\'après sa documentation, 4K tokens en dessous de 24 GiB de VRAM, 32K de 24 à 48 GiB et 256K à partir de 48 GiB. Le modèle ne voit pas le texte hors de la fenêtre. Augmentez `OLLAMA_CONTEXT_LENGTH` (cela demande plus de mémoire) et commencez chaque session par un court résumé de l\'histoire et la fiche de personnage.',
          },
          {
            q: 'Comment empêcher un modèle local de se répéter ?',
            a: 'Vérifiez dans l\'ordre : la fenêtre de contexte est-elle assez grande pour le prompt et le texte précédent, le mode de réflexion est-il désactivé, la température n\'est-elle pas extrêmement basse ? Si cela ne suffit pas, augmentez `repeat_penalty` par petits pas ; la référence Modelfile d\'Ollama indique 1.0 (désactivé) par défaut. De grandes valeurs peuvent déformer la prose, comparez donc une scène avant et après.',
          },
          {
            q: 'Quel LLM local est le meilleur pour relire et réécrire ?',
            a: 'Nous n\'avons trouvé aucun classement d\'écriture créative qui note la relecture ; il s\'agit donc d\'une suggestion éditoriale : prenez le plus grand modèle respectant bien les consignes qui tient dans votre mémoire, comme Qwen3.8-27B ou Gemma 4 31B sur 24 Go, ou Gemma 4 12B sur 12 Go, avec une température plus basse (0.5–0.7 comme plage de départ). Indiquez ce qu\'il faut changer et conserver et demandez les modifications sous forme de liste. Testez sur une page de votre propre texte.',
          },
          {
            q: 'Les LLM locaux peuvent-ils écrire de la bonne fiction en japonais, chinois ou coréen ?',
            a: 'La couverture linguistique varie selon la fiche : Gemma 4 annonce une prise en charge native de plus de 35 langues (préentraînement sur plus de 140), Qwen3.5 9B 201 langues et dialectes, et Mistral Small 3 cite le chinois, le japonais et le coréen ; Llama 3.3 liste huit langues, dont aucune de ces trois. Les fiches décrivent la couverture, pas la qualité de la prose, et nous n\'avons trouvé aucun score créatif pour la prose non anglaise. Avant de choisir, testez une scène de 300 mots dans votre langue.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Bibliothèque Ollama : Gemma 4](https://ollama.com/library/gemma4) -- balises, tailles de téléchargement et fenêtres de contexte',
          '[Bibliothèque Ollama : Qwen3.8](https://ollama.com/library/qwen3.8) et [Qwen3.5](https://ollama.com/library/qwen3.5) -- balises, tailles et fenêtres de contexte',
          '[Bibliothèque Ollama : Mistral Small](https://ollama.com/library/mistral-small) et [Llama 3.3](https://ollama.com/library/llama3.3) -- balises, tailles, contexte et notes de licence',
          '[Hugging Face : fiche de Gemma 4 31B](https://huggingface.co/google/gemma-4-31B-it) et [Gemma 4 12B](https://huggingface.co/google/gemma-4-12B-it) -- licence, longueur de contexte, réglages d\'échantillonnage',
          '[Hugging Face : fiche de Qwen3.8-27B](https://huggingface.co/Qwen/Qwen3.8-27B) -- licence, contexte natif, échantillonnage recommandé',
          '[Hugging Face : Hermes 4.3 36B](https://huggingface.co/NousResearch/Hermes-4.3-36B) -- modèle de base, licence, chiffres RefusalBench, fichiers GGUF',
          '[Hugging Face : Fimbulvetr-11B-v2](https://huggingface.co/Sao10K/Fimbulvetr-11B-v2) et [Midnight-Rose-70B](https://huggingface.co/sophosympatheia/Midnight-Rose-70B-v2.0.3) -- modèles de base et licences',
          '[EQ-Bench Creative Writing v3](https://eqbench.com/creative_writing.html) -- tous les scores d’écriture créative de cette page',
          '[Documentation Ollama : thinking](https://docs.ollama.com/capabilities/thinking) -- le paramètre `think`',
          '[Documentation Ollama : longueur de contexte](https://docs.ollama.com/context-length) -- contexte par défaut selon la VRAM et comment le modifier',
          '[Documentation Ollama : FAQ](https://docs.ollama.com/faq) -- Flash Attention et quantification du cache K/V',
          '[Documentation Ollama : Modelfile](https://docs.ollama.com/modelfile) -- valeurs par défaut de PARAMETER, SYSTEM et `ollama create`',
          '[Hugging Face : fiches Qwen3.5 9B](https://huggingface.co/Qwen/Qwen3.5-9B), [Mistral Small 3 24B](https://huggingface.co/mistralai/Mistral-Small-24B-Instruct-2501) et [Llama 3.3 70B](https://huggingface.co/meta-llama/Llama-3.3-70B-Instruct) -- langues prises en charge et licences',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erreurs courantes dans le choix et l\'usage des modèles locaux pour écrire',
        items: [
          '**Choisir selon un rang de benchmark général.** Les classements de code et de raisonnement disent peu de la prose. Consultez des listes créatives comme EQ-Bench, puis testez sur vos propres scènes.',
          '**Utiliser un échantillonnage de code.** Une température de 0.2–0.4 tend à produire une prose plate ; l\'écriture créative demande environ 0.9–1.1 (plage éditoriale).',
          '**Laisser le mode de réflexion actif.** Une sortie axée sur la planification peut sembler construite. Désactivez-le pour la fiction.',
          '**Ignorer la mémoire de contexte.** Un modèle de 19–20 Go laisse peu de marge sur une carte de 24 Go dès que vous agrandissez la fenêtre de contexte.',
          '**Des prompts trop minces.** « Écris une histoire » donne un résultat générique ; ajoutez point de vue, temps, longueur, fiche de personnage et une contrainte explicite.',
          '**Éditer dans la fenêtre de chat.** Générez dans le chat, révisez dans un éditeur de texte ; réviser la prose vous-même garde la voix la vôtre.',
          '**Se fier à la fenêtre de contexte par défaut.** Ollama démarre à 4K tokens en dessous de 24 GiB de VRAM : une longue scène accompagnée de la fiche de personnage peut sortir du champ sans prévenir. Définissez vous-même la longueur de contexte.',
          '**Utiliser les mêmes réglages pour le brouillon et la relecture.** Une passe à température élevée convient aux idées mais mal à la correction grammaticale ; utilisez une seconde passe à température plus basse pour les corrections.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Meilleurs LLM locaux 2026](/fr/local-llms/best-local-llms) -- Classement général tous usages',
          '[De combien de VRAM les LLM locaux ont-ils besoin ?](/fr/local-llms/how-much-vram-local-llm) -- Calculer la mémoire requise pour tout modèle et toute quantification',
          '[Guide du fine-tuning de LLM local](/fr/local-llms/fine-tuning-local-llms-lora) -- Comment fonctionne le fine-tuning LoRA sur du matériel grand public',
          '[Ollama ou LM Studio](/fr/local-llms/ollama-vs-lm-studio) -- Quel outil convient aux usages créatifs',
          '[Température et Top-P expliqués](/fr/prompt-engineering/temperature-and-top-p-control-ai-creativity) -- Contrôler la sortie créative',
          '[Meilleurs LLM locaux pour l\'écriture créative : guide complet](/fr/power-local-llm/best-local-llm-creative-writing) -- Interfaces, construction de mondes et modèles à faible refus par palier de VRAM',
          '[Outils d\'écriture IA non censurés dans le cloud](/fr/power-local-llm/uncensored-ai-writing-cloud) -- Cinq services hébergés pour la fiction adulte comparés',
          '[Uncensored Local LLMs for Creative Writing: Ethics, Legality & Best Practices](/fr/power-local-llm/uncensored-local-llm-creative-writing-ethics) -- Comportement de refus et limites',
          '[Comment installer Ollama](/fr/local-llms/how-to-install-ollama) -- Mettre en place l\'environnement d\'exécution utilisé dans ce guide',
          '[Guide des commandes Ollama](/fr/local-llms/ollama-command-guide) -- Commandes courantes pour lancer, lister et supprimer des modèles',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    theme: 'Best Models',
    title: '2026年版 創作・小説向けローカルLLMのおすすめ: フィクション、詩、長編をVRAM別に紹介',
    seoTitle: '小説・創作向けローカルLLM 2026: VRAM別おすすめ',
    intro: '創作文章でまず試したいローカルモデルは Gemma 4 31B と Qwen3.8-27B です。どちらも24 GBのGPU 1枚に収まります。このガイドでは、フィクション、詩、長編向けのオープンウェイトモデルをメモリ帯（8、12、16、24、48 GB）別に整理し、Ollamaのタグ、ライセンス、順位の根拠を示します。',
    metaDescription: '2026年の小説・創作向けローカルLLMを紹介。24 GBはGemma 4 31BとQwen3.8-27B、8〜48 GBの候補、Ollamaタグ、日本語で書くコツもまとめました。',
    twitterDescription: '2026年の創作向けローカルLLMをVRAM別に紹介: Gemma 4 31B、Qwen3.8-27B、Gemma 4 12B、Llama 3.3 70B。ライセンスとOllamaタグ付き。',
    heroImage: '/images/best-local-llms-for-creative-writing-hero-ja.webp',
    publishDate: '2026-04-04',
    leadAnswerBlock: '**創作で最初に試すローカルLLMは Gemma 4 31B と Qwen3.8-27B で、どちらも24 GBのGPU 1枚に収まります。** 散文は Gemma 4 31B、長編は Qwen3.8-27B です。8 GBでは Qwen3.5 9B、12 GBと16 GBでは Gemma 4 12B を選びます。編集部の順位で、PromptQuorumの検証結果ではありません。',
    audience: '一般向けハードウェアで初めてローカルLLMを動かす初心者',
    dateModified: '2026-12-18',
    readTime: '9分読',
    educationalLevel: '初心者',
    primaryTerm: 'ローカルLLM創作',
    toc: [
      {
        label: '重要ポイント',
        anchor: '#key-takeaways',
      },
      {
        label: '順位の根拠',
        anchor: '#ranking-basis',
      },
      {
        label: 'メモリ帯別のおすすめモデル',
        anchor: '#best-by-memory',
      },
      {
        label: '#1 Gemma 4 31B',
        anchor: '#gemma-4-31b',
      },
      {
        label: '#2 Qwen3.8-27B',
        anchor: '#qwen3-8-27b',
      },
      {
        label: '#3 8・12・16 GB向けの候補',
        anchor: '#smaller-tiers',
      },
      {
        label: '#4 Llama 3.3 70B',
        anchor: '#llama-3-3-70b',
      },
      {
        label: '#5 コミュニティモデルと低拒否モデル',
        anchor: '#community-models',
      },
      {
        label: 'ローカルとクラウドの比較',
        anchor: '#cloud-vs-local',
      },
      {
        label: '執筆タスク別のおすすめモデル',
        anchor: '#writing-jobs',
      },
      {
        label: '英語以外で書く（日本語・中国語・韓国語）',
        anchor: '#other-languages',
      },
      {
        label: '設定とプロンプト',
        anchor: '#prompting-settings',
      },
      {
        label: 'コンテキストウィンドウとメモリ',
        anchor: '#context-memory',
      },
      {
        label: '設定をModelfileに保存する',
        anchor: '#modelfile-setup',
      },
      {
        label: '詩に向くモデル',
        anchor: '#poetry-writing',
      },
      {
        label: '悪いプロンプトと良いプロンプト',
        anchor: '#prompt-examples',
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
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '24 GBのGPUで創作を始めるなら、散文は Gemma 4 31B、長編は Qwen3.8-27B が出発点です。ほかのメモリ帯では Qwen3.5 9B、Gemma 4 12B、Llama 3.3 70B を使います。',
          },
          {
            type: 'plain-terms',
            text: 'コンテキスト用の余裕を残して、メモリに収まる最大のモデルを選びます。24 GBのカードなら、散文は Gemma 4 31B、長編は Qwen3.8-27B です。創作に唯一の正解はないため、2つの候補を自分の場面で試し、声が好みに合う方を残してください。',
          },
        ],
        items: [
          '**24 GBで散文を書くならGemma 4 31Bです。** 約19〜20 GB、256Kコンテキスト、Apache 2.0。EQ-Bench Creative Writing v3のルーブリック点は24 GBの2候補のうち高く（13.60対12.96）、EloはQwen3.8-27Bが上です（1670対1369）。',
          '**長編プロジェクトにはQwen3.8-27Bです。** Ollamaで18〜19 GB、256Kコンテキスト、Apache 2.0、EQ-Bench Creative Writing v3で1670 Elo。モデルカードは創作に触れていないため、自分のシーンで文体を確かめてください。',
          '**まずメモリで選びます。** 8 GB: Qwen3.5 9B。12〜16 GB: Gemma 4 12B。24 GB: Gemma 4 31B または Qwen3.8-27B。48 GB以上: Llama 3.3 70B。',
          '**古いコミュニティモデルは既定の選択ではなくなりました。** Fimbulvetr-11B（CC BY-NC 4.0、非商用）と Midnight-Rose-70B（Llama 2のマージ）は上記モデルより前のものです。文体が好みの場合のみ使います。',
          '**サンプリングはコード用ではなく散文用にします。** 温度は0.9〜1.1から始め（編集部の目安。GoogleはGemma 4で1.0を示しています）、思考モードはオフにします。',
          '**長い場面ではOllamaのコンテキスト長を引き上げます。** VRAMが24 GiB未満だと、Ollamaは4Kトークンのウィンドウで起動するため、モデルが場面の冒頭を見失うことがあります。大きめのウィンドウを設定し、短いあらすじを手元に置いてください（下の設定関連セクション参照）。',
          '**ランキング上位は家庭用ハードウェアでは動かせません。** EQ-Bench Creative Writing v3では、非公開モデルのGPT-6 Astraが2175 Elo、オープンウェイトのKimi K3.1-Proが2170で、24 GBの2候補はこれを大きく下回ります。ローカルモデルの利点はプライバシー、コスト、管理のしやすさです。',
        ],
      },
      rankingBasis: {
        id: 'ranking-basis',
        title: '順位の根拠（と、根拠ではないもの）',
        content: [
          '**この順位は、モデルカード、Ollamaライブラリ、公開リーダーボードをもとにした編集部のまとめです。PromptQuorumが新たに採点付きの執筆テストを実施したわけではありません。** 創作に唯一の正解はなく、ベンチマークでは測りきれず、リーダーボード同士も食い違います。',
        ],
        items: [
          '**サイズとコンテキスト:** Ollamaライブラリの [Gemma 4](https://ollama.com/library/gemma4)、[Qwen3.8](https://ollama.com/library/qwen3.8)、[Qwen3.5](https://ollama.com/library/qwen3.5)、[Mistral Small](https://ollama.com/library/mistral-small)、[Llama 3.3](https://ollama.com/library/llama3.3) のページから読み取りました。サイズは既定の4ビット版のダウンロードサイズで、コンテキスト用メモリは別に必要です。',
          '**ライセンスとサンプリング既定値:** 出典欄に挙げたHugging Faceのモデルカードから読み取りました。',
          '**創作のスコア：** [EQ-Bench Creative Writing v3](https://eqbench.com/creative_writing.html)はLLMが採点するベンチマークで、Eloの順位とは別にルーブリック点を公開しており、2つのモデルの順序が両者で異なることがあります。このページのスコアはすべてこの一覧のものです。',
          '**「向いている用途」** は、これらの出典に基づく編集部の推奨であり、実測結果ではありません。',
          '**4つのプロンプトで自分でも試してください:** 場面を500語続ける（トーンと声）、指定した作家の文体で1段落書く（文体が変わるか）、どんでん返しのある1,000語の短編を書く（伏線と回収）、2人の会話を書く（声が区別できるか）。',
          'フロントエンド、世界観づくり、低拒否モデルについては [創作文章の詳細ガイド](/ja/power-local-llm/best-local-llm-creative-writing) をご覧ください。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'どの推奨も出発点の仮説として扱ってください。同じ3つの場面を2つの候補に書かせ、声が好みに合う方を残します。',
          },
        ],
      },
      bestByMemory: {
        id: 'best-by-memory',
        title: 'メモリ帯別の創作向けローカルLLM',
        content: [
          '**まずメモリで選びます。コンテキスト用の余裕を残してモデルが収まる必要があります。** サイズは既定の4ビット量子化でのOllamaのダウンロードサイズです。コンテキスト用メモリ（KVキャッシュ）は別で、長い場面では約2〜6 GBです（推定）。',
        ],
        columns: [
          'メモリ',
          'モデル（Ollamaタグ）',
          '重み',
          'コンテキスト',
        ],
        rows: [
          {
            'メモリ': '8 GB GPU',
            'モデル（Ollamaタグ）': 'Qwen3.5 9B (qwen3.5:9b)',
            '重み': '6.6〜7.6 GB',
            'コンテキスト': '256K',
          },
          {
            'メモリ': '12 GB GPU',
            'モデル（Ollamaタグ）': 'Gemma 4 12B (gemma4:12b)',
            '重み': '7.7〜8.0 GB',
            'コンテキスト': '256K',
          },
          {
            'メモリ': '16 GB GPU',
            'モデル（Ollamaタグ）': 'Gemma 4 12B (gemma4:12b)',
            '重み': '7.7–8.0 GB',
            'コンテキスト': '256K',
          },
          {
            'メモリ': '24 GB GPU / 32 GB Mac',
            'モデル（Ollamaタグ）': 'Gemma 4 31B (gemma4:31b)',
            '重み': '19〜20 GB',
            'コンテキスト': '256K',
          },
          {
            'メモリ': '24 GB GPU / 32 GB Mac',
            'モデル（Ollamaタグ）': 'Qwen3.8-27B (qwen3.8:27b)',
            '重み': '18–19 GB',
            'コンテキスト': '256K',
          },
          {
            'メモリ': '24 GB GPU、速度重視',
            'モデル（Ollamaタグ）': 'Gemma 4 26B A4B (gemma4:26b)',
            '重み': '16〜19 GB',
            'コンテキスト': '256K',
          },
          {
            'メモリ': '48 GB GPU / 64 GB Mac',
            'モデル（Ollamaタグ）': 'Llama 3.3 70B (llama3.3:70b)',
            '重み': '43 GB',
            'コンテキスト': '128K',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'MacではユニファイドメモリをmacOSと共有します。32 GBのMacでは、モデルとコンテキストに使えるのは約24 GBと見てください。Gemma 4 31B または Qwen3.8-27B は収まりますが、コンテキスト用には数GBしか残りません。',
          },
        ],
      },
      gemma31: {
        id: 'gemma-4-31b',
        title: '#1 Gemma 4 31B: 24 GB GPUの散文向け',
        content: [
          '**24 GBのGPUまたは32 GBのMacで散文を書くなら、第一候補はGemma 4 31Bです。** 30.7Bのdenseモデル（Ollamaで19〜20 GB）で、256Kコンテキスト、Apache 2.0です。EQ-Bench Creative Writing v3ではルーブリック13.60、1369 Elo。Qwen3.8-27BはEloが高く（1670）、ルーブリックは低い（12.96）ため、この選定は順位表ではなく編集判断です。',
          'Googleのモデルカードは、詩や脚本などのテキスト生成を想定用途として挙げ、温度1.0、top-p 0.95、top-k 64を推奨しています。19〜20 GBでは24 GBのカードにコンテキスト用の余裕がほとんど残らないため、コンテキストウィンドウは控えめにするか、Gemma 4 26B A4B（16〜19 GB）を選んでください。これはトークンごとに約4Bパラメータを有効にするMixture-of-Expertsモデルで、同じEQ-Benchの一覧で1305 Eloでした。',
        ],
        columns: [
          '項目',
          '内容',
        ],
        rows: [
          {
            '項目': '向いている用途',
            '内容': '24 GB GPUでの散文',
          },
          {
            '項目': '重み（Ollama）',
            '内容': '19〜20 GB',
          },
          {
            '項目': 'コンテキスト',
            '内容': '256Kトークン',
          },
          {
            '項目': 'ライセンス',
            '内容': 'Apache 2.0',
          },
          {
            '項目': 'Ollamaコマンド',
            '内容': 'ollama run gemma4:31b',
          },
        ],
      },
      qwen27: {
        id: 'qwen3-8-27b',
        title: '#2 Qwen3.8-27B: 同じハードウェアでの長編向け',
        content: [
          '**Qwen3.8-27B は、24 GBのGPUでの長編プロジェクト向けです。** 27Bの密モデルでOllamaでは18–19 GB、ネイティブで262,144トークンのコンテキスト（モデルカードによると1,000,000トークンまで拡張可能）をApache 2.0で使えます。',
          'Alibabaはコーディング、エージェント、研究向けと位置づけており、モデルカードは創作に触れていません。EQ-Bench Creative Writing v3では1670 Elo（ルーブリック12.96）で、本ガイドの24 GBに収まるモデルの中ではEloが最も高い値です。思考モードは初期状態でオンなので、小説ではオフにしてください。',
        ],
        columns: [
          '項目',
          '内容',
        ],
        rows: [
          {
            '項目': '向いている用途',
            '内容': '長編小説、指示への追従',
          },
          {
            '項目': '重み（Ollama）',
            '内容': '18–19 GB',
          },
          {
            '項目': 'コンテキスト',
            '内容': '256Kトークン',
          },
          {
            '項目': 'ライセンス',
            '内容': 'Apache 2.0',
          },
          {
            '項目': 'Ollamaコマンド',
            '内容': 'ollama run qwen3.8:27b',
          },
        ],
      },
      smallerTiers: {
        id: 'smaller-tiers',
        title: '#3 8・12・16 GB向けの候補',
        content: [
          '**24 GB未満では選択肢が少なく、実績も十分ではないため、決める前に試してください。** 小型モデルは一般に、長い場面の一貫性を大型モデルほど保てません。',
        ],
        items: [
          '**8 GB: Qwen3.5 9B**（`qwen3.5:9b`、6.6〜7.6 GB、256Kコンテキスト）。Ollamaで8 GBクラスの比較的新しいモデルです。創作スコアは公開されていないため、自分の場面で試してください。',
          '**12 GB：Gemma 4 12B**（`gemma4:12b`、7.7〜8.0 GB、256Kコンテキスト、Apache 2.0）。EQ-Bench Creative Writing v3ではルーブリック12.38、1290 Eloです。',
          '**16 GB: Gemma 4 12B**（`gemma4:12b`、7.7〜8.0 GB）。12 GBと同じ版で、余ったメモリは長いコンテキストに使えます。Mistral Small 3 24B（`mistral-small:24b`、14 GB、32Kコンテキスト、Apache 2.0）も収まりますが、コンテキスト用の余裕は約2 GBしかなく、EQ-Benchでは2501版が705 Eloで、Gemma 4 12B（1290）を大きく下回ります。',
        ],
      },
      llama70: {
        id: 'llama-3-3-70b',
        title: '#4 Llama 3.3 70B: 48 GB以上の基準モデル',
        content: [
          '**Llama 3.3 70B（`llama3.3:70b`、43 GB、128Kコンテキスト）は、このガイドで最大のモデルで、48 GBのGPU構成または64 GBユニファイドメモリのMacが必要です。** Metaが2024年12月にMeta Llama 3.3 Community Licenseで公開しました。これは独自ライセンスで、OSIのオープンソースライセンスではありません。',
          'このページの以前の版では散文の1位にしていました。現在はそうしていません。EQ-Bench Creative Writing v3に掲載がなく、24 GBに収まる新しいモデルは掲載されていて、新しいLlamaは同一覧で低いスコアです（Llama 4 Maverick 858 Elo、Llama 4 Scout 781）。メモリに余裕があり文体が好みなら使い続けてかまいません。',
        ],
      },
      communityModels: {
        id: 'community-models',
        title: '#5 コミュニティモデルと低拒否モデル',
        content: [
          '**コミュニティのフィクションモデルは、既定の選択ではなく第二の選択肢になりました。** 商用利用の前に、各モデルのライセンスを確認してください。',
        ],
        items: [
          '**Hermes 4.3 36B**（Nous Research、Apache 2.0）: ByteDance Seed-OSS-36B-Baseが土台で、Hugging Faceに4〜8ビットのGGUFがあります。Nousは自社のRefusalBenchで、プロンプトの74.60 %（非推論）と72.29 %（推論）に回答したと報告しています（開発元の報告値で、高いほど拒否が少ない）。instructモデルが正当なフィクション場面を断るときに使い、散文ではモデルカードの0.6より温度を上げてください。',
          '**Fimbulvetr-11B-v2**（Sao10K）: Solarベースで、ライセンスはCC BY-NC 4.0のため非商用に限られます。モデルカードはSillyTavernのプリセットを推奨しています。創作ベンチマークのスコアは見つかりませんでした。',
          '**Midnight-Rose-70B**（sophosympatheia）: Llama 2 70Bをもとにしたマージで、ライセンスはLlama 2ライセンスに継承された制限が加わります。モデルカードは約6144トークンのコンテキストを勧めています。Llama 3.3のモデルではありません。',
          '古いモデルにGGUF変換版がある場合は、LM Studio、または `ollama run hf.co/<user>/<repo>` で読み込めます。その際は、そのリポジトリ固有のライセンスを先に確認してください。',
          '拒否の挙動、倫理、限界については [Uncensored Local LLMs for Creative Writing: Ethics, Legality & Best Practices](/ja/power-local-llm/uncensored-local-llm-creative-writing-ethics) をご覧ください。ローカルで動かしても法律は変わらず、公開する内容の責任は書き手にあります。',
        ],
      },
      cloudVsLocal: {
        id: 'cloud-vs-local',
        title: 'ローカルモデルとクラウドモデルの比較',
        content: [
          '**クローズドなクラウドモデルは創作リーダーボードで高いスコアを出します。ローカルモデルの強みはプライバシー、コスト、制御です。**',
        ],
        items: [
          '[EQ-Bench Creative Writing v3](https://eqbench.com/creative_writing.html)では、GPT-6 Astraが2175 Eloで首位、Kimi K3.1-Proが2170、Claude Fable 5.1が2151と続きます。',
          'Kimi K3.1-Pro、Kimi K3（2084）、GLM-5.3（2078）は重みを公開していますが、本ガイドの8〜48 GBには大きすぎます。24 GBに収まるモデルではQwen3.8-27Bが1670、Gemma 4 31Bが1369です。',
          '**ローカルが適している場面:** 未公開の原稿、NDAのもとでの顧客案件、オフライン作業、トークン単価が問題になるプロジェクト。',
          '**ハイブリッド運用:** 下書きとブレインストーミングはローカルで行い、クラウドモデルは機密でない文章の推敲だけに使います。事前にプロバイダーのデータ取り扱い条件を確認してください。',
          '**自分でモデルを動かしたくない場合は、**[大人向けフィクション向けクラウド執筆サービス5つの比較](/ja/power-local-llm/uncensored-ai-writing-cloud)をご覧ください。その場合、文章は事業者のサーバーで処理されるため、事前にデータの取り扱い条件を確認してください。',
        ],
      },
      writingJobs: {
        id: 'writing-jobs',
        title: '執筆タスク別のローカルモデル: アイデア出し、下書き、記事、推敲',
        content: [
          '**作業に合わせてモデルを選びます。構成案には小さくて速いモデル、フィクションの下書きには24 GBのモデル、修正には温度を下げた別の1回です。** 以下は上のモデルカードに基づく編集部の提案で、テスト結果ではありません。推敲や記事執筆を採点する創作系リーダーボードは見つかっていません。',
        ],
        items: [
          '**アイデア出しと構成案:** 文章の質より速さが大切なので、Qwen3.5 9B（8 GB）かGemma 4 12B（12 GB）で十分です。10案を出させて2つ残し、それを膨らませます。',
          '**フィクションの初稿:** 24 GBでは散文ならGemma 4 31B、長編ならQwen3.8-27B。サンプリングは設定セクションの散文用の範囲にします。',
          '**記事や構成のあるノンフィクション:** 構成案を渡し、セクションごとに生成します。Alibabaはモデルカードで、Qwen3.8-27Bの向上点として業務用途と調査を挙げているため、24 GBでは妥当な最初の候補です。自分の記事1本でGemma 4 31Bと比べてください。',
          '**推敲・リライト:** 文才より指示への忠実さが大切です。温度を下げ（0.5〜0.7は編集部の出発点）、変える点と残す点を伝えます（例:「文法だけ直して、私の言い回しは残して」）。変更点は一覧で出させると、1つずつ確認できます。',
          '**下書きと推敲は2回に分ける:** 下書きは散文用の設定で書き、推敲は温度を下げた設定で別に実行します。2つの作業を分けると、各プロンプトが短くなり確認しやすくなります。',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'どの候補も、原稿全体に使う前に、自分の文章1ページで試してください。',
          },
        ],
      },
      otherLanguages: {
        id: 'other-languages',
        title: '日本語・中国語・韓国語など英語以外で書く場合',
        content: [
          '**モデルカードが示すのは対応言語の範囲で、文章の質ではありません。英語以外の散文について創作の評価スコアも見つかっていないため、どの候補も自分の言語の場面で試してください。** 各開発元の記載は次のとおりです。',
        ],
        items: [
          '**Gemma 4 31Bと12B:** モデルカードには、35以上の言語にそのまま対応し、140以上の言語で事前学習したと記載されています。',
          '**Qwen3.5 9B:** モデルカードによると、対応は201の言語と方言に拡大されています。Qwen3.8-27Bのカードには言語数の記載がありません。',
          '**Mistral Small 3 24B:** モデルカードには、中国語、日本語、韓国語を含む数十の言語が挙げられています。',
          '**Llama 3.3 70B:** Metaは対応言語を8つ（英語、ドイツ語、フランス語、イタリア語、ポルトガル語、ヒンディー語、スペイン語、タイ語）と記載し、ファインチューニングと安全対策なしでの他言語での利用は勧めていません。日本語、中国語、韓国語、アラビア語はこの一覧に含まれません。',
          '**日本語向けモデル Qwen3 Swallow（東京科学大学・産総研）:** Qwen3の日本語能力を強化したモデルで、8B・30B-A3B・32BがApache 2.0で公開されています。[開発チームの公表値](https://swallow-llm.github.io/qwen3-swallow.ja)では、日本語タスクの平均スコアは30B-A3Bが0.591、32Bが0.609です（2026年2月時点）。これは小説の文章力を測る指標ではありません。30B-A3Bは第三者が変換した[GGUF](https://huggingface.co/mmnga-o/Qwen3-Swallow-30B-A3B-RL-v0.2-gguf)のQ4_K_Mが約18.6 GBで、24 GB GPUに収まる大きさです（2026-12-18確認）。',
          '**試し方:** システムプロンプトと300語（英単語換算）ほどの場面の依頼を対象言語で書き、表現が自然か、希望した丁寧さや文体の水準になっているかを確認します。',
        ],
      },
      promptingSettings: {
        id: 'prompting-settings',
        title: 'ローカルLLMの創作を良くする設定とプロンプト',
        content: [
          '次の5つの習慣は、モデルを替えるのと同じくらい出力を変えることがあります。',
        ],
        numberedItems: [
          '**サンプリングはコード用ではなく散文用にします。** 開発元の既定値は、Gemma 4が温度1.0・top-p 0.95・top-k 64、Qwen3.8が思考モードで1.0 / 0.95 / top-k 20、非思考モードで0.7 / 0.8 / top-k 20、Hermes 4.3が0.6 / 0.95 / top-k 20です。編集部の出発点として、散文は温度0.9〜1.1、引き締まった会話は0.7〜0.85を試してください。',
          '**フィクションでは思考モードをオフにします。** 推論モデルは書く前に計画するため、場面が組み立てたように見えることがあります。Qwen3.8は既定で思考します。OllamaのAPIでは `think` を `false` にするか、フロントエンドの思考切り替えを使ってください。',
          '**文体は具体的に指定します。**「二人称、現在形、短い文、副詞なしで書いて」のほうが「文学的なフィクションを書いて」より効果があります。作家名は文体のヒントになりますが、存命の作家の表現をなぞった文章は公開しないでください。',
          '**固定のシステムプロンプトを使います。** 視点、時制、ジャンル、キャラクターシート、文体のサンプルを入れ、セッションの冒頭で貼り直します。',
          '**セクションごとに書き、コンテキストウィンドウを広げます。** 一度に約500語ずつ生成し、新しいセッションでは短いあらすじを改めて伝えます。モデルはコンテキストに収まる範囲しか見えないためです。Ollamaの既定のコンテキストは限られているので、対話セッションで `/set parameter num_ctx 16384` と入力します。値を大きくするほどメモリを使います。',
        ],
      },
      contextMemory: {
        id: 'context-memory',
        title: 'コンテキストウィンドウとメモリ: ローカルモデルが物語を忘れる理由',
        content: [
          '**Ollamaは既定のコンテキスト長をVRAMに応じて決めます。24 GiB未満は4Kトークン、24〜48 GiBは32K、48 GiB以上は256Kです（[Ollamaドキュメント](https://docs.ollama.com/context-length)）。** そのため16 GBのカードでは、長い場面で埋まってしまうウィンドウで始まり、ウィンドウの外の文章はモデルから見えません。',
        ],
        items: [
          '**意図して広げます:** サーバー起動時に `OLLAMA_CONTEXT_LENGTH` を設定するか（例: `OLLAMA_CONTEXT_LENGTH=8192 ollama serve`）、Ollamaアプリの設定にあるコンテキストのスライダーを使います。コンテキストを大きくするとメモリが増えるため、モデルが収まるか確認してください。',
          '**ウィンドウの予算を立てます:** システムプロンプト、キャラクターシート、あらすじ、これまでの本文、返答が同じウィンドウを共有します。1トークンあたり英単語約0.75語という一般的な目安（推定）では、4096トークンは合計で約3000語です。',
          '**モデルではなくキャッシュを小さくします:** OllamaのドキュメントにはFlash Attentionを `OLLAMA_FLASH_ATTENTION=1` で有効にし、K/Vコンテキストキャッシュを `OLLAMA_KV_CACHE_TYPE` で量子化する方法が記載されています。[Ollama FAQ](https://docs.ollama.com/faq)によると、`q8_0` は既定の `f16` の約半分のメモリで精度低下はごくわずか、`q4_0` は約4分の1で小〜中程度の精度低下です。この設定は全モデルに共通で、効果はモデルによって異なるため、同じ場面で前後を比べてください。',
          '**それでもあらすじは持っておきます:** 大きなウィンドウでも長編1冊は収まりません。各セッションの冒頭に300語（英単語換算）のあらすじとキャラクターシートを置けば、コンテキストの消費は小さく、名前や設定の一貫性を保てます。',
        ],
      },
      modelfileSetup: {
        id: 'modelfile-setup',
        title: '執筆用の設定をModelfileに保存する',
        content: [
          '**Modelfileにモデル、サンプリング値、コンテキストサイズ、システムプロンプトを一度保存すれば、毎回同じ設定でセッションを始められます。** 例ではGoogleがGemma 4に示しているサンプリング値を使っています。数値とシステムプロンプトは自分のプロジェクトに合わせて変えてください。',
        ],
        items: [
          'テキストを `Modelfile` として保存し、`ollama create my-writer -f Modelfile` でモデルを作成し、`ollama run my-writer` で起動します（[Modelfileリファレンス](https://docs.ollama.com/modelfile)）。',
          'モデルが言い回しを繰り返すときは `repeat_penalty` を少しずつ上げます。Modelfileリファレンスの既定値は1.0（無効）です。1.05〜1.15は編集部の出発点で、高すぎる値は文章を歪めることがあるため、毎回同じ場面で再テストしてください。',
          'Qwen3.8の非思考モードでは、モデルカードにpresence_penalty 1.5も記載されています。このモデルでは上のGemmaの値ではなく、開発元の値を使ってください。',
        ],
        codeBlock: 'FROM gemma4:31b\nPARAMETER temperature 1.0\nPARAMETER top_p 0.95\nPARAMETER top_k 64\nPARAMETER num_ctx 8192\nSYSTEM """Act as a fiction co-writer. Write in close third person, past tense, short sentences. Keep the character sheet that follows consistent."""',
        codeLanguage: 'text',
      },
      poetryTips: {
        id: 'poetry-writing',
        title: '詩に向くオープンウェイトモデル',
        content: [
          '**詩を別に採点するリーダーボードは見つかっていないため、詩向けの選び方も上のメモリ帯別の順位に従います。** ソネット、俳句、ヴィラネルなど厳格な形式では、温度を0.7〜0.85に下げます（編集部の目安）。高い温度は韻律や脚韻を崩しやすいためです。自由詩には散文の範囲を使います。',
        ],
        items: [
          '**24 GB:** Gemma 4 31B または Qwen3.8-27B。同じ短い詩のプロンプトを両方に出し、声が好みに合う方を残します。',
          '**小さいメモリ帯:** Gemma 4 12B（12 GB）または Qwen3.5 9B（8 GB）。',
          '**厳格な形式:** モデルは音節ではなくトークンで処理するため、音節数と脚韻は手作業で確認してください。',
          '**形式を明示します:**「秋の雨についての俳句（5-7-5）を書いて」や「喪失についてシェイクスピア風ソネット（ABAB CDCD EFEF GG、弱強五歩格）を書いて」。「愛についての詩を書いて」のような曖昧な指示では、ありきたりな自由詩になります。',
        ],
      },
      promptExamples: {
        id: 'prompt-examples',
        title: '悪いプロンプトと良いプロンプト',
        items: [
          '❌「ファンタジーの物語を書いて」→ ✅「密輸業者がドラゴンと古代の遺物をめぐって交渉する500語のファンタジー場面を書いて。五感の描写を使い、会話に緊張感を持たせて。」',
          '❌「何か面白いものを書いて」→ ✅「失敗した強盗の冒頭場面を300語で書いて。主人公は作戦の途中で相棒の裏切りに気づく。テンポに合わせて短く鋭い文を使って。」',
          '❌「ミステリーを書いて」→ ✅「この探偵の場面の続きを書いて: [前の文章]。探偵は一つの手がかりから容疑者の嘘に気づく。矛盾に気づく様子を、説明せず描写で見せて。」',
          '❌「もっと面白くして」→ ✅「直前の段落をノワール小説風に書き直して。会話は切り詰め、内面の独白は皮肉っぽく、音・におい・手触りなど具体的な感覚描写を入れて。」',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: '創作文章に最適なローカルLLMはどれですか？',
            a: 'このランキングでローカルの出発点として最適なのはGemma 4 31BとQwen3.8-27Bで、どちらも24 GBのGPU 1枚に収まります（重みは19〜20 GBと18〜19 GB）。散文は編集判断でGemma 4 31Bを選びます。EQ-Bench Creative Writing v3のルーブリック点が高いためです（13.60対12.96）。ただしEloはQwen3.8-27Bが上です（1670対1369）。長編にはQwen3.8-27Bです。小さいカードではGemma 4 12B（12 GBまたは16 GB）を使い、自分のシーンで2候補を比べてください。',
          },
          {
            q: '物語や小説を書くのに最適なローカルLLMはどれですか？',
            a: 'コンテキスト用の余裕を残してメモリに収まる最大のモデルを選びます。24 GBでは散文なら Gemma 4 31B、256Kコンテキストの Qwen3.8-27B は長編向け、48 GB以上では Llama 3.3 70B が基準です。ボトルネックはたいてい構成です。プロット、キャラクターシート、章ごとの短い要約があると、長いプロジェクトの一貫性が保てます。',
          },
          {
            q: '創作に最適なOllamaのモデルはどれですか？',
            a: '24 GBでは、散文なら `ollama run gemma4:31b`、長編なら `ollama run qwen3.8:27b`。12 GBと16 GBでは `gemma4:12b`、8 GBでは `qwen3.5:9b`、48 GB以上では `llama3.3:70b` です。長い場面では `num_ctx` を上げ、フィクションでは思考をオフにします。',
          },
          {
            q: 'VRAMが8 GBだけの場合、執筆に向くローカルLLMは？',
            a: 'Qwen3.5 9B（6.6〜7.6 GB、256Kコンテキスト）は、Ollamaの8 GBクラスで比較的新しいモデルです。創作スコアは公開されていないため、自分の場面で試してください。小型モデルは、24 GBクラスのモデルより長い場面をまとめる力が弱いと考えておきましょう。',
          },
          {
            q: '詩に最適なオープンウェイトモデルはどれですか？',
            a: '詩を別に採点するリーダーボードは見つかっていないため、メモリ帯別の順位に従います。24 GBなら Gemma 4 31B または Qwen3.8-27B、12 GBなら Gemma 4 12B、8 GBなら Qwen3.5 9B です。ソネットや俳句など厳格な形式では温度を0.7〜0.85に下げ、音節と脚韻は手作業で確認してください。',
          },
          {
            q: 'LM Studioで創作に使うにはどのモデルを読み込めばよいですか？',
            a: '同じ順位が当てはまります。LM StudioもOllamaも量子化されたGGUFファイルを実行するため、LM Studio専用のモデルはありません。LM Studioのモデルブラウザでモデル名を検索し、メモリに収まるビルドを読み込んでください。',
          },
          {
            q: 'モデルは物語の前の部分を覚えていますか？',
            a: 'コンテキストウィンドウの範囲内だけです。このガイドの主な推奨モデルは32K〜256Kトークンですが、コンテキストが長いほどメモリを使い、ウィンドウの外のことは忘れます。長いプロジェクトでは、各セッションの冒頭で短いあらすじとキャラクターシートを渡してください。',
          },
          {
            q: 'ローカルLLMはフィクションでClaudeやChatGPTの代わりになりますか？',
            a: '順位表の首位の水準には届きません。EQ-Bench Creative Writing v3ではGPT-6 Astraが2175 Elo、本ガイドの24 GB候補で最も高いQwen3.8-27Bが1670です。それでも24 GBのローカルモデルは下書きには十分な場合があり、原稿を自分のマシンに置けます。サンプリング設定としっかりしたシステムプロンプトで実用上の差の一部は埋められます。',
          },
          {
            q: '量子化は創作文章で目立ちますか？',
            a: '目立つことはあります。ビット数が低いビルドは精度が少し落ちるためです。創作に特化した研究は引用していません。Ollamaの既定ビルドは4ビットです。メモリに余裕があれば、より高いビット数のビルドと4ビットのビルドを同じ場面で比べ、好みの方を残してください。',
          },
          {
            q: '創作には温度をいくつにすればよいですか？',
            a: '編集部の出発点として、散文は0.9〜1.1、引き締まった会話や厳格な詩の形式は0.7〜0.85です。開発元の既定値が目安になります。GoogleはGemma 4で1.0（top-p 0.95、top-k 64）、AlibabaはQwen3.8で思考モード1.0、非思考モード0.7を示しています。フィクションでは思考モードをオフにします。',
          },
          {
            q: 'ローカルLLMの出力を商用で使えますか？',
            a: 'ライセンス次第です。Gemma 4、Qwen3.8、Mistral Small 3、Hermes 4.3 はApache 2.0と記載されており、Llama 3.3 は独自のMeta Llama 3.3 Community Licenseで、Fimbulvetr-11B はCC BY-NC 4.0（非商用）です。実際に使うビルドのモデルカードでライセンスを確認してください。これは法的助言ではありません。',
          },
          {
            q: 'FimbulvetrとMidnight-Roseは今も使う価値がありますか？',
            a: '文体が好みの場合だけです。Fimbulvetr-11B-v2 は非商用ライセンスのSolarベースのモデル、Midnight-Rose-70B はLlama 2 70Bベースのマージで、どちらもこのガイドの2026年のモデルより前のものです。どちらも創作ベンチマークのスコアは見つかりませんでした。',
          },
          {
            q: 'ローカルモデルが物語の冒頭を忘れるのはなぜですか？',
            a: 'Ollamaが小さなコンテキストウィンドウで始まるためです。ドキュメントによると、VRAM 24 GiB未満は4Kトークン、24〜48 GiBは32K、48 GiB以上は256Kです。ウィンドウの外の文章はモデルに見えません。`OLLAMA_CONTEXT_LENGTH` を引き上げ（メモリが増えます）、各セッションの冒頭に短いあらすじとキャラクターシートを渡してください。',
          },
          {
            q: 'ローカルモデルが同じ表現を繰り返すのを防ぐには？',
            a: '順に確認します。コンテキストウィンドウがプロンプトとこれまでの本文に足りているか、思考モードがオフか、温度が極端に低くないか。それでも直らなければ `repeat_penalty` を少しずつ上げます。OllamaのModelfileリファレンスでは既定値は1.0（無効）です。大きな値は文章を歪めることがあるため、同じ場面で前後を比べてください。',
          },
          {
            q: '推敲やリライトに向いているローカルLLMはどれですか？',
            a: '推敲を採点する創作系リーダーボードは見つかっていないため、編集部の提案です。メモリに収まる範囲で指示に忠実な最大のモデル、たとえば24 GBならQwen3.8-27BかGemma 4 31B、12 GBならGemma 4 12Bを、低めの温度（出発点は0.5〜0.7）で使います。変える点と残す点を伝え、変更点を一覧で出させてください。自分の文章1ページで試してください。',
          },
          {
            q: 'ローカルLLMで日本語・中国語・韓国語の小説は書けますか？',
            a: '対応言語の範囲はモデルカードごとに異なります。Gemma 4は35以上の言語にそのまま対応（事前学習は140以上）、Qwen3.5 9Bは201の言語と方言、Mistral Small 3は中国語・日本語・韓国語を記載しています。Llama 3.3は8言語を挙げていますが、この3言語は含まれません。モデルカードは対応範囲を示すもので文章の質ではなく、英語以外の散文について創作スコアも見つかっていません。決める前に、自分の言語で300語（英単語換算）ほどの場面を試してください。',
          },
          {
            q: 'ローカルLLMで書いた小説を「小説家になろう」やカクヨムに投稿できますか？',
            a: 'ローカル実行でも投稿サイトのAIルールは適用されます。小説家になろうは[AI利用状況](https://syosetu.com/site/ai/)を「AI直接使用」「AI間接利用」「AI補助的利用」「AI不使用」の4区分で設定する必要があり、作者の加筆・修正がなく本文すべてがAI生成の作品は投稿禁止です。カクヨムは使用状況に応じた[タグ](https://kakuyomu.jp/info/entry/geneai_tag)（AI本文利用は本文の目安50%以上、AI本文一部利用は50%未満、AI補助利用）を推奨しています。コンテストは応募要項も確認してください（2026-12-18確認）。',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Ollamaライブラリ: Gemma 4](https://ollama.com/library/gemma4) -- タグ、ダウンロードサイズ、コンテキストウィンドウ',
          '[Ollamaライブラリ: Qwen3.8](https://ollama.com/library/qwen3.8) と [Qwen3.5](https://ollama.com/library/qwen3.5) -- タグ、サイズ、コンテキストウィンドウ',
          '[Ollamaライブラリ: Mistral Small](https://ollama.com/library/mistral-small) と [Llama 3.3](https://ollama.com/library/llama3.3) -- タグ、サイズ、コンテキスト、ライセンスの注記',
          '[Hugging Face: Gemma 4 31Bのモデルカード](https://huggingface.co/google/gemma-4-31B-it) と [Gemma 4 12B](https://huggingface.co/google/gemma-4-12B-it) -- ライセンス、コンテキスト長、サンプリング既定値',
          '[Hugging Face: Qwen3.8-27Bのモデルカード](https://huggingface.co/Qwen/Qwen3.8-27B) -- ライセンス、ネイティブコンテキスト、推奨サンプリング',
          '[Hugging Face: Hermes 4.3 36B](https://huggingface.co/NousResearch/Hermes-4.3-36B) -- ベースモデル、ライセンス、RefusalBenchの数値、GGUFファイル',
          '[Hugging Face: Fimbulvetr-11B-v2](https://huggingface.co/Sao10K/Fimbulvetr-11B-v2) と [Midnight-Rose-70B](https://huggingface.co/sophosympatheia/Midnight-Rose-70B-v2.0.3) -- ベースモデルとライセンス',
          '[EQ-Bench Creative Writing v3](https://eqbench.com/creative_writing.html) -- このページの創作スコアすべて',
          '[Ollamaドキュメント: thinking](https://docs.ollama.com/capabilities/thinking) -- `think` パラメータ',
          '[Ollamaドキュメント: コンテキスト長](https://docs.ollama.com/context-length) -- VRAMに応じた既定のコンテキストと変更方法',
          '[Ollamaドキュメント: FAQ](https://docs.ollama.com/faq) -- Flash AttentionとK/Vキャッシュの量子化',
          '[Ollamaドキュメント: Modelfile](https://docs.ollama.com/modelfile) -- PARAMETERの既定値、SYSTEM、`ollama create`',
          '[Hugging Face: Qwen3.5 9B](https://huggingface.co/Qwen/Qwen3.5-9B)、[Mistral Small 3 24B](https://huggingface.co/mistralai/Mistral-Small-24B-Instruct-2501)、[Llama 3.3 70B](https://huggingface.co/meta-llama/Llama-3.3-70B-Instruct)のモデルカード -- 対応言語とライセンス',
          '[Swallow LLM: Qwen3 Swallow](https://swallow-llm.github.io/qwen3-swallow.ja) -- 日本語タスクの評価値とライセンス（2026-12-18確認）',
          '[小説家になろう: AI利用状況に関して](https://syosetu.com/site/ai/) と [公式ブログのお知らせ](https://blog.syosetu.com/article/view/article_id/5164/) -- 区分と禁止事項（2026-12-18確認）',
          '[カクヨム: 生成AI利用の推奨タグ](https://kakuyomu.jp/info/entry/geneai_tag) -- タグの目安（2026-12-18確認）',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '創作用ローカルモデルの選び方・使い方でよくある間違い',
        items: [
          '**一般的なベンチマーク順位で選ぶ。** コーディングや推論のリーダーボードは散文の質をあまり示しません。EQ-Benchなど創作向けの一覧を見たうえで、自分の場面で試してください。',
          '**コーディング用のサンプリングを使う。** 温度0.2〜0.4は平板な散文になりがちです。創作には約0.9〜1.1が目安です（編集部の目安）。',
          '**思考モードをオンのままにする。** 計画先行の出力は、組み立てたように読めることがあります。フィクションではオフにします。',
          '**コンテキスト用メモリを見落とす。** 19〜20 GBのモデルは、コンテキストウィンドウを広げると24 GBのカードでは余裕がほとんど残りません。',
          '**薄いプロンプト。**「物語を書いて」では平凡な出力になります。視点、時制、長さ、キャラクターシート、明確な制約を加えてください。',
          '**チャット画面の中で推敲する。** 生成はチャットで、推敲はテキストエディタで行います。散文を自分で直すことが、声を自分のものに保ちます。',
          '**既定のコンテキストウィンドウを信用する。** Ollamaは24 GiB未満のVRAMで4Kトークンから始まるため、長い場面とキャラクターシートが気づかないうちに見えなくなることがあります。コンテキスト長は自分で設定してください。',
          '**下書きと推敲で同じ設定を使う。** 温度の高い1回はアイデア出しに向きますが、文法修正には不向きです。修正は温度を下げた2回目で行います。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[2026年のベストローカルLLM](/ja/local-llms/best-local-llms) -- 全用途の総合ランキング',
          '[ローカルLLMに必要なVRAMはどれくらい？](/ja/local-llms/how-much-vram-local-llm) -- モデルと量子化ごとのメモリ要件を計算',
          '[ローカルLLMのファインチューニングガイド](/ja/local-llms/fine-tuning-local-llms-lora) -- 一般向けハードウェアでのLoRAファインチューニングの仕組み',
          '[OllamaとLM Studioの比較](/ja/local-llms/ollama-vs-lm-studio) -- 創作ワークフローに合うツール',
          '[温度とTop-Pの解説](/ja/prompt-engineering/temperature-and-top-p-control-ai-creativity) -- 創作出力の制御',
          '[創作文章向けローカルLLM: 詳細ガイド](/ja/power-local-llm/best-local-llm-creative-writing) -- フロントエンド、世界観づくり、低拒否モデルをVRAM帯別に解説',
          '[検閲なしで使えるクラウドAI執筆ツール](/ja/power-local-llm/uncensored-ai-writing-cloud) -- 大人向けフィクション向けの5サービスを比較',
          '[Uncensored Local LLMs for Creative Writing: Ethics, Legality & Best Practices](/ja/power-local-llm/uncensored-local-llm-creative-writing-ethics) -- 拒否の挙動と限界',
          '[Ollamaのインストール方法](/ja/local-llms/how-to-install-ollama) -- このガイドで使う実行環境の導入',
          '[Ollamaコマンドガイド](/ja/local-llms/ollama-command-guide) -- モデルの実行・一覧表示・削除の基本コマンド',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    theme: 'Best Models',
    title: '2026年创意写作本地LLM推荐：小说、诗歌与长篇内容，按显存选择',
    seoTitle: '2026年创意写作本地LLM推荐：按显存选型指南',
    intro: 'Gemma 4 31B 和 Qwen3.8-27B 是创意写作最值得先试的两款本地模型，两者都能放进一张24 GB显卡。本指南按内存档位（8、12、16、24、48 GB）为小说、诗歌和长篇写作整理开放权重模型，并给出Ollama标签、许可证和排名依据。',
    metaDescription: '2026年创意写作、小说与诗歌本地LLM推荐：24 GB显存选Gemma 4 31B或Qwen3.8-27B，另附8、12、16、48 GB档位推荐与Ollama标签。',
    twitterDescription: '2026年创意写作本地LLM按显存推荐：Gemma 4 31B、Qwen3.8-27B、Gemma 4 12B、Llama 3.3 70B，附许可证与Ollama标签。',
    heroImage: '/images/best-local-llms-for-creative-writing-hero-zh.webp',
    publishDate: '2026-04-04',
    leadAnswerBlock: '**创意写作最值得先试的本地LLM是 Gemma 4 31B 和 Qwen3.8-27B，两者都能放进一张24 GB显卡。** 散文选 Gemma 4 31B，长篇项目选 Qwen3.8-27B。8 GB用 Qwen3.5 9B，12 GB和16 GB用 Gemma 4 12B。这是编辑排名，不是PromptQuorum的测试结果。',
    audience: '在消费级硬件上运行首个本地LLM的初学者',
    dateModified: '2026-12-18',
    readTime: '阅读约9分钟',
    educationalLevel: '初学者',
    primaryTerm: '本地LLM创意写作',
    toc: [
      {
        label: '核心要点',
        anchor: '#key-takeaways',
      },
      {
        label: '排名依据',
        anchor: '#ranking-basis',
      },
      {
        label: '按内存档位选择模型',
        anchor: '#best-by-memory',
      },
      {
        label: '#1 Gemma 4 31B',
        anchor: '#gemma-4-31b',
      },
      {
        label: '#2 Qwen3.8-27B',
        anchor: '#qwen3-8-27b',
      },
      {
        label: '#3 8、12、16 GB档位推荐',
        anchor: '#smaller-tiers',
      },
      {
        label: '#4 Llama 3.3 70B',
        anchor: '#llama-3-3-70b',
      },
      {
        label: '#5 社区模型与低拒答模型',
        anchor: '#community-models',
      },
      {
        label: '本地与云端模型对比',
        anchor: '#cloud-vs-local',
      },
      {
        label: '按写作任务选择模型',
        anchor: '#writing-jobs',
      },
      {
        label: '用英语以外的语言写作',
        anchor: '#other-languages',
      },
      {
        label: '设置与提示词',
        anchor: '#prompting-settings',
      },
      {
        label: '上下文窗口与内存',
        anchor: '#context-memory',
      },
      {
        label: '把设置保存到 Modelfile',
        anchor: '#modelfile-setup',
      },
      {
        label: '适合写诗的模型',
        anchor: '#poetry-writing',
      },
      {
        label: '差提示词与好提示词',
        anchor: '#prompt-examples',
      },
      {
        label: '常见错误',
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
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '在一张24 GB显卡上做创意写作，散文选 Gemma 4 31B，长篇项目选 Qwen3.8-27B；其他内存档位可选 Qwen3.5 9B、Gemma 4 12B 或 Llama 3.3 70B。',
          },
          {
            type: 'plain-terms',
            text: '选能放进你内存、并为上下文留出余量的最大模型。24 GB显卡上，散文选 Gemma 4 31B，长篇项目选 Qwen3.8-27B。创意写作没有唯一正确答案，请用自己的场景测试两个候选，保留文风更合你心意的那个。',
          },
        ],
        items: [
          '**24 GB写散文首选Gemma 4 31B。** 约19–20 GB、256K上下文、Apache 2.0；在EQ-Bench Creative Writing v3上，它的评分细则分在两个24 GB推荐中更高（13.60对12.96），而Qwen3.8-27B的Elo更高（1670对1369）。',
          '**长篇项目选Qwen3.8-27B。** Ollama上18–19 GB、256K上下文、Apache 2.0，EQ-Bench Creative Writing v3为1670 Elo。模型卡没有提到创意写作，请用你自己的场景试它的文风。',
          '**先按内存选型。** 8 GB：Qwen3.5 9B。12–16 GB：Gemma 4 12B。24 GB：Gemma 4 31B 或 Qwen3.8-27B。48 GB及以上：Llama 3.3 70B。',
          '**较早的社区模型已不再是默认选择。** Fimbulvetr-11B（CC BY-NC 4.0，仅限非商业）和 Midnight-Rose-70B（Llama 2合并模型）早于上述模型；只有偏爱它们的文风时才使用。',
          '**采样参数按散文设置，而不是按代码设置。** 温度从0.9–1.1开始（编辑建议范围；Google为Gemma 4给出的是1.0），并关闭思考模式。',
          '**写长场景时请调大Ollama的上下文长度。** VRAM低于24 GiB时，Ollama默认使用4K tokens的窗口，模型可能丢失场景开头；请设置更大的窗口，并保留一份简短的故事摘要（见下方设置相关章节）。',
          '**排行榜顶端的模型家用硬件跑不动。** 在EQ-Bench Creative Writing v3上，闭源的GPT-6 Astra为2175 Elo，开放权重的Kimi K3.1-Pro为2170；两个24 GB推荐都远低于此。本地模型的优势是隐私、成本和可控。',
        ],
      },
      rankingBasis: {
        id: 'ranking-basis',
        title: '排名依据（以及它不是什么）',
        content: [
          '**这是依据模型卡、Ollama模型库和公开排行榜整理的编辑排名。PromptQuorum没有为此运行新的带评分写作测试。** 创意写作没有唯一正确答案，基准测试只能不完美地衡量它，不同排行榜之间也会不一致。',
        ],
        items: [
          '**大小与上下文：** 取自Ollama模型库中 [Gemma 4](https://ollama.com/library/gemma4)、[Qwen3.8](https://ollama.com/library/qwen3.8)、[Qwen3.5](https://ollama.com/library/qwen3.5)、[Mistral Small](https://ollama.com/library/mistral-small) 和 [Llama 3.3](https://ollama.com/library/llama3.3) 的页面。大小是默认4位版本的下载大小；上下文内存另计。',
          '**许可证与采样默认值：** 取自“来源”中列出的Hugging Face模型卡。',
          '**创意写作分数：** [EQ-Bench Creative Writing v3](https://eqbench.com/creative_writing.html)是由LLM评判的基准，同时给出Elo排名和单独的评分细则分，两者对两个模型的排序可能不同。本页所有分数都来自这一个榜单。',
          '**“适合用途”标签** 是基于这些来源的编辑建议，不是实测结果。',
          '**用四个提示词自己测试：** 续写一段500字的场景（语气与声音）、用指定作家的文风写一段（文风是否变化）、写一篇1,000字带反转结局的短篇（铺垫与回收）、写两个角色的对话（声音是否有区分）。',
          '关于前端、世界观构建和低拒答模型的更多内容，请见 [创意写作进阶指南](/zh/power-local-llm/best-local-llm-creative-writing)。',
        ],
        callouts: [
          {
            type: 'note',
            text: '把每个推荐都当作起点假设：用同样的三个场景测试两个候选，保留文风更合你心意的那个。',
          },
        ],
      },
      bestByMemory: {
        id: 'best-by-memory',
        title: '按内存档位选择创意写作本地LLM',
        content: [
          '**先按内存选型：模型必须放得下，并为上下文留出余量。** 大小是默认4位量化下的Ollama下载大小；上下文内存（KV缓存）另计，长场景约2–6 GB（估算）。',
        ],
        columns: [
          '你的内存',
          '模型（Ollama标签）',
          '权重',
          '上下文',
        ],
        rows: [
          {
            '你的内存': '8 GB显卡',
            '模型（Ollama标签）': 'Qwen3.5 9B (qwen3.5:9b)',
            '权重': '6.6–7.6 GB',
            '上下文': '256K',
          },
          {
            '你的内存': '12 GB显卡',
            '模型（Ollama标签）': 'Gemma 4 12B (gemma4:12b)',
            '权重': '7.7–8.0 GB',
            '上下文': '256K',
          },
          {
            '你的内存': '16 GB显卡',
            '模型（Ollama标签）': 'Gemma 4 12B (gemma4:12b)',
            '权重': '7.7–8.0 GB',
            '上下文': '256K',
          },
          {
            '你的内存': '24 GB显卡 / 32 GB Mac',
            '模型（Ollama标签）': 'Gemma 4 31B (gemma4:31b)',
            '权重': '19–20 GB',
            '上下文': '256K',
          },
          {
            '你的内存': '24 GB显卡 / 32 GB Mac',
            '模型（Ollama标签）': 'Qwen3.8-27B (qwen3.8:27b)',
            '权重': '18–19 GB',
            '上下文': '256K',
          },
          {
            '你的内存': '24 GB显卡，更快输出',
            '模型（Ollama标签）': 'Gemma 4 26B A4B (gemma4:26b)',
            '权重': '16–19 GB',
            '上下文': '256K',
          },
          {
            '你的内存': '48 GB显卡 / 64 GB Mac',
            '模型（Ollama标签）': 'Llama 3.3 70B (llama3.3:70b)',
            '权重': '43 GB',
            '上下文': '128K',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Mac的统一内存与macOS共用。32 GB的Mac上，可供模型和上下文使用的大约是24 GB；这能放下 Gemma 4 31B 或 Qwen3.8-27B，但留给上下文的只有几GB。',
          },
        ],
      },
      gemma31: {
        id: 'gemma-4-31b',
        title: '#1 Gemma 4 31B：24 GB显卡上的散文首选',
        content: [
          '**在24 GB显卡或32 GB Mac上写散文，我们首选Gemma 4 31B。** 它是30.7B的稠密模型（Ollama上19–20 GB），256K上下文，Apache 2.0。在EQ-Bench Creative Writing v3上评分细则13.60、1369 Elo；Qwen3.8-27B的Elo更高（1670）、评分细则更低（12.96），因此这是编辑判断，而不是榜单排序。',
          'Google的模型卡将诗歌、剧本等文本生成列为预期用途，并推荐温度1.0、top-p 0.95、top-k 64。19–20 GB在24 GB显卡上几乎不给上下文留空间，因此请把上下文窗口设得适中，或选择 Gemma 4 26B A4B（16–19 GB）：它是每个token约激活4B参数的混合专家模型，在同一份EQ-Bench榜单上得分1305 Elo。',
        ],
        columns: [
          '项目',
          '内容',
        ],
        rows: [
          {
            '项目': '适合用途',
            '内容': '24 GB显卡上的散文',
          },
          {
            '项目': '权重（Ollama）',
            '内容': '19–20 GB',
          },
          {
            '项目': '上下文',
            '内容': '256K tokens',
          },
          {
            '项目': '许可证',
            '内容': 'Apache 2.0',
          },
          {
            '项目': 'Ollama命令',
            '内容': 'ollama run gemma4:31b',
          },
        ],
      },
      qwen27: {
        id: 'qwen3-8-27b',
        title: '#2 Qwen3.8-27B：同一硬件上的长篇项目首选',
        content: [
          '**Qwen3.8-27B 是24 GB显卡上做长篇项目的首选。** 它是27B稠密模型，Ollama上18–19 GB，原生上下文262,144 tokens（据模型卡可扩展到1,000,000 tokens），采用Apache 2.0许可。',
          'Alibaba将其定位于编程、智能体和研究，模型卡没有提到创意写作。EQ-Bench Creative Writing v3给出1670 Elo（评分细则12.96），是本指南中能装进24 GB的模型里最高的Elo。思考模式默认开启，写小说时请关闭。',
        ],
        columns: [
          '项目',
          '内容',
        ],
        rows: [
          {
            '项目': '适合用途',
            '内容': '长篇小说项目、指令遵循',
          },
          {
            '项目': '权重（Ollama）',
            '内容': '18–19 GB',
          },
          {
            '项目': '上下文',
            '内容': '256K tokens',
          },
          {
            '项目': '许可证',
            '内容': 'Apache 2.0',
          },
          {
            '项目': 'Ollama命令',
            '内容': 'ollama run qwen3.8:27b',
          },
        ],
      },
      smallerTiers: {
        id: 'smaller-tiers',
        title: '#3 8、12、16 GB档位推荐',
        content: [
          '**24 GB以下的选择更少，也更缺乏验证，请先测试再决定。** 小模型通常比大模型更难在长场景中保持前后一致。',
        ],
        items: [
          '**8 GB：Qwen3.5 9B**（`qwen3.5:9b`，6.6–7.6 GB，256K上下文）。Ollama上8 GB档位较新的模型。没有公开的创作得分，请用自己的场景测试。',
          '**12 GB：Gemma 4 12B**（`gemma4:12b`，7.7–8.0 GB，256K上下文，Apache 2.0）。EQ-Bench Creative Writing v3列出评分细则12.38、1290 Elo。',
          '**16 GB：Gemma 4 12B**（`gemma4:12b`，7.7–8.0 GB）。与12 GB用同一版本，多出的内存用于更长的上下文窗口。Mistral Small 3 24B（`mistral-small:24b`，14 GB，32K上下文，Apache 2.0）也能放下，但只给上下文留约2 GB，而且EQ-Bench中2501版本为705 Elo，远低于Gemma 4 12B（1290）。',
        ],
      },
      llama70: {
        id: 'llama-3-3-70b',
        title: '#4 Llama 3.3 70B：48 GB及以上的参照模型',
        content: [
          '**Llama 3.3 70B（`llama3.3:70b`，43 GB，128K上下文）是本指南中最大的模型，需要48 GB显卡配置或64 GB统一内存的Mac。** Meta于2024年12月发布，采用Meta Llama 3.3 Community License，这是自定义许可证，而不是OSI认可的开源许可证。',
          '本页早期版本把它排在散文第一位。现在不再如此：它未出现在EQ-Bench Creative Writing v3中，而能装进24 GB的较新模型已上榜，且较新的Llama在该榜得分很低（Llama 4 Maverick 858 Elo，Llama 4 Scout 781）。如果内存够用且喜欢它的文风，可以继续使用。',
        ],
      },
      communityModels: {
        id: 'community-models',
        title: '#5 社区模型与低拒答模型',
        content: [
          '**社区小说模型现在是第二层选择，而不是默认选择。** 商用前请检查每个模型的许可证。',
        ],
        items: [
          '**Hermes 4.3 36B**（Nous Research，Apache 2.0）：基于ByteDance Seed-OSS-36B-Base，Hugging Face上有4至8位GGUF文件。Nous报告称，在其自有的RefusalBench中，它回答了74.60%（非推理）和72.29%（推理）的提示词（开发者报告；数值越高表示拒答越少）。当instruct模型拒绝合理的小说场景时可以使用，写散文时请把温度调到高于模型卡建议的0.6。',
          '**Fimbulvetr-11B-v2**（Sao10K）：基于Solar的模型，许可证为CC BY-NC 4.0，仅限非商业使用。模型卡推荐使用SillyTavern预设。我们没有找到它的创意写作基准得分。',
          '**Midnight-Rose-70B**（sophosympatheia）：基于Llama 2 70B的合并模型，采用Llama 2许可证并继承了额外限制；模型卡建议上下文约6144 tokens。它不是Llama 3.3模型。',
          '如果某个较早的模型有GGUF转换版本，可以在LM Studio中加载，或用 `ollama run hf.co/<user>/<repo>` 加载；请先确认该具体仓库的许可证。',
          '关于拒答行为、伦理与边界，请见 [Uncensored Local LLMs for Creative Writing: Ethics, Legality & Best Practices](/zh/power-local-llm/uncensored-local-llm-creative-writing-ethics)。本地部署不会改变法律，作者仍需对其发布的内容负责。',
        ],
      },
      cloudVsLocal: {
        id: 'cloud-vs-local',
        title: '本地与云端模型对比',
        content: [
          '**闭源云端模型在创意写作排行榜上得分更高；本地模型的优势在隐私、成本和可控性。**',
        ],
        items: [
          '在[EQ-Bench Creative Writing v3](https://eqbench.com/creative_writing.html)上，GPT-6 Astra以2175 Elo居首，其后是Kimi K3.1-Pro（2170）和Claude Fable 5.1（2151）。',
          'Kimi K3.1-Pro、Kimi K3（2084）和GLM-5.3（2078）公开了权重，但对本指南的8–48 GB档位来说太大。能装进24 GB的模型中，Qwen3.8-27B为1670，Gemma 4 31B为1369。',
          '**适合本地的情形：** 未发表的稿件、受NDA约束的客户项目、离线工作，以及按token计费成为负担的项目。',
          '**混合工作流：** 草稿和头脑风暴在本地完成；仅在检查服务商的数据条款之后，用云端模型润色非敏感内容。',
          '**不想自己运行模型？**可查看[面向成人小说的 5 款云端写作服务对比](/zh/power-local-llm/uncensored-ai-writing-cloud)。使用云端服务时，你的文本会在服务商的服务器上处理，请先查看其数据条款。',
        ],
      },
      writingJobs: {
        id: 'writing-jobs',
        title: '按写作任务选择本地模型：头脑风暴、初稿、文章与润色',
        content: [
          '**让模型匹配任务：用小而快的模型列提纲，用24 GB模型写小说初稿，再用较低温度单独做一遍修改。** 以下是依据上文模型卡片给出的编辑建议，不是测试结果；我们没有找到对润色或文章写作打分的创意写作排行榜。',
        ],
        items: [
          '**头脑风暴与提纲：** 速度比文笔更重要，Qwen3.5 9B（8 GB）或Gemma 4 12B（12 GB）就够用。让模型给出十个方案，留下两个再展开。',
          '**小说初稿：** 24 GB下，散文选Gemma 4 31B，长篇项目选Qwen3.8-27B，采样范围按设置章节中的散文区间。',
          '**文章与结构化非虚构文本：** 先给模型一份提纲，再逐节生成。阿里巴巴在模型卡片中把专业工作和研究列为Qwen3.8-27B的提升方向，因此它是24 GB下合理的首选候选；请用你自己的一篇文章与Gemma 4 31B对比。',
          '**润色与改写：** 遵循指令比文采更重要。可尝试较低的温度（0.5–0.7是编辑建议的起点），说明要改什么、保留什么，例如“只改语法，保留我的措辞”，并要求以列表形式给出改动，方便逐条核对。',
          '**初稿与润色分两遍：** 先用散文设置写初稿，再用较低设置单独跑一遍润色。把两件事分开，每条提示词都更短，也更容易检查。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '在把任何推荐用于整部稿件之前，请先用你自己的一页文字试一试。',
          },
        ],
      },
      otherLanguages: {
        id: 'other-languages',
        title: '用日语、中文、韩语等非英语语言写作',
        content: [
          '**模型卡片说明的是语言覆盖范围，而不是写作质量，我们也没有找到针对非英语散文的创意写作评分，因此请用你自己语言的一个场景来测试每个推荐。** 各厂商声明的覆盖范围：',
        ],
        items: [
          '**Gemma 4 31B和12B：** 模型卡片称开箱即用支持35种以上语言，预训练涵盖140种以上语言。',
          '**Qwen3.5 9B：** 模型卡片称支持已扩展到201种语言和方言。Qwen3.8-27B的卡片没有给出语言数量。',
          '**Mistral Small 3 24B：** 模型卡片列出数十种语言，包括中文、日语和韩语。',
          '**Llama 3.3 70B：** Meta列出八种支持语言（英语、德语、法语、意大利语、葡萄牙语、印地语、西班牙语和泰语），并建议在未经微调和防护措施的情况下不要用于其他语言。日语、中文、韩语和阿拉伯语不在该列表中。',
          '**测试方法：** 用目标语言写系统提示词和一个约300个英文单词的场景请求，检查措辞是否自然，以及敬语或语体层级是否符合你的要求。',
        ],
      },
      promptingSettings: {
        id: 'prompting-settings',
        title: '提升本地LLM创意写作效果的设置与提示词',
        content: [
          '这五个习惯对输出的影响可以和换模型一样大。',
        ],
        numberedItems: [
          '**采样参数按散文设置，而不是按代码设置。** 厂商默认值：Gemma 4 温度1.0、top-p 0.95、top-k 64；Qwen3.8 在思考模式下为1.0 / 0.95 / top-k 20，非思考模式下为0.7 / 0.8 / top-k 20；Hermes 4.3 为0.6 / 0.95 / top-k 20。作为编辑建议的起点，散文试温度0.9–1.1，紧凑的对话试0.7–0.85。',
          '**写小说时关闭思考模式。** 推理模型会先规划再写作，场景可能显得像拼装出来的。Qwen3.8默认会思考；在Ollama API中把 `think` 设为 `false`，或使用前端的思考开关。',
          '**把文风说具体。** “用第二人称、现在时、短句、不用副词写”比“写文学小说”更有效。提到作家名字只是文风提示；请勿发布复述在世作家原文措辞的文本。',
          '**使用固定的系统提示词**，写明视角、时态、体裁、角色设定表和文风样例，并在每次会话开头重新粘贴。',
          '**分段写作并扩大上下文窗口。** 每次生成约500字，并在每次新会话中重述简短的故事摘要，因为模型只能看到上下文能容纳的内容。Ollama的默认上下文有限；在交互会话中输入 `/set parameter num_ctx 16384`。数值越大，占用内存越多。',
        ],
      },
      contextMemory: {
        id: 'context-memory',
        title: '上下文窗口与内存：本地模型为什么会忘记你的故事',
        content: [
          '**Ollama根据VRAM设定默认上下文长度：低于24 GiB为4K tokens，24到48 GiB为32K，48 GiB及以上为256K（[Ollama文档](https://docs.ollama.com/context-length)）。** 因此16 GB显卡的初始窗口可能被一个长场景占满，窗口之外的文字模型完全看不到。',
        ],
        items: [
          '**有意识地调大：** 启动服务器时设置 `OLLAMA_CONTEXT_LENGTH`，例如 `OLLAMA_CONTEXT_LENGTH=8192 ollama serve`，或使用Ollama应用设置中的上下文滑块。上下文越大需要的内存越多，请确认模型仍能装下。',
          '**规划窗口预算：** 系统提示词、角色设定表、摘要、之前的文本和回复共用同一个窗口。按每个token约0.75个英文单词的常见经验值（估算），4096 tokens合计约3000个单词。',
          '**压缩缓存，而不是模型：** Ollama文档介绍了用 `OLLAMA_FLASH_ATTENTION=1` 启用Flash Attention，并用 `OLLAMA_KV_CACHE_TYPE` 量化K/V上下文缓存。根据[Ollama常见问题](https://docs.ollama.com/faq)，`q8_0` 占用的内存约为默认 `f16` 的一半，精度损失很小；`q4_0` 约为四分之一，精度损失为小到中等。该设置对所有模型全局生效，效果因模型而异，请对比设置前后的同一场景。',
          '**仍然保留故事摘要：** 即使窗口很大，也装不下整部长篇小说。每次会话开头放一份约300个英文单词的摘要和角色设定表，占用的上下文很少，却能保持人名和事实一致。',
        ],
      },
      modelfileSetup: {
        id: 'modelfile-setup',
        title: '把写作设置保存到 Modelfile',
        content: [
          '**Modelfile一次性保存模型、采样参数、上下文大小和系统提示词，让每次会话都从相同的配置开始。** 示例使用Google为Gemma 4给出的采样值；请按你的项目调整数字和系统提示词。',
        ],
        items: [
          '把文本保存为 `Modelfile`，用 `ollama create my-writer -f Modelfile` 创建模型，再用 `ollama run my-writer` 启动（[Modelfile参考](https://docs.ollama.com/modelfile)）。',
          '如果模型重复用词，请小步调高 `repeat_penalty`：Modelfile参考中的默认值为1.0（关闭）。1.05–1.15这类数值是编辑建议的起点；数值过高会扭曲文字，所以每次都用同一个场景重新测试。',
          '对于非思考模式的Qwen3.8，模型卡片另外给出presence_penalty 1.5；该模型请使用厂商给出的数值，而不是上面的Gemma数值。',
        ],
        codeBlock: 'FROM gemma4:31b\nPARAMETER temperature 1.0\nPARAMETER top_p 0.95\nPARAMETER top_k 64\nPARAMETER num_ctx 8192\nSYSTEM """Act as a fiction co-writer. Write in close third person, past tense, short sentences. Keep the character sheet that follows consistent."""',
        codeLanguage: 'text',
      },
      poetryTips: {
        id: 'poetry-writing',
        title: '适合写诗的开放权重模型',
        content: [
          '**我们没有找到单独评测诗歌的排行榜，因此诗歌推荐沿用上面按内存档位的排名。** 写格律严格的形式（十四行诗、俳句、维拉内拉诗）时，把温度降到0.7–0.85（编辑建议范围），因为高温更容易破坏格律和韵脚；写自由诗则用散文的温度范围。',
        ],
        items: [
          '**24 GB：** Gemma 4 31B 或 Qwen3.8-27B。用同一个短诗提示词分别测试，保留文风更合你心意的那个。',
          '**较小档位：** Gemma 4 12B（12 GB）或 Qwen3.5 9B（8 GB）。',
          '**严格形式：** 模型按token而不是按音节处理文本，请手动数音节并检查韵脚。',
          '**明确写出形式：** “写一首关于秋雨的俳句（5-7-5音节）”或“写一首关于失去的莎士比亚十四行诗（ABAB CDCD EFEF GG，抑扬格五音步）”。像“写一首关于爱的诗”这样含糊的提示词只会得到泛泛的自由诗。',
        ],
      },
      promptExamples: {
        id: 'prompt-examples',
        title: '差提示词与好提示词',
        items: [
          '❌ “写一个奇幻故事” → ✅ “写一个500字的奇幻场景：走私者与巨龙就古代文物讨价还价。使用感官细节，让对话保持紧张。”',
          '❌ “写点有意思的东西” → ✅ “写一个300个英文单词的开场场景：一次出了岔子的劫案。主角在行动中途发现搭档背叛了自己。用简短有力的句子配合节奏。”',
          '❌ “写一个悬疑故事” → ✅ “续写这段侦探场景：[前文]。侦探凭一个细节发现嫌疑人在说谎。请用画面展示而不是直接叙述她如何发现矛盾。”',
          '❌ “让它更有意思” → ✅ “把上一段改写成黑色小说风格：对白简短，内心独白带着愤世嫉俗，加入具体的感官细节（声音、气味、触感）。”',
        ],
      },
      faqSection: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '创意写作最好的本地LLM是哪个？',
            a: 'Gemma 4 31B和Qwen3.8-27B是本排名中最好的本地起点，都能装进一张24 GB显卡（权重19–20 GB和18–19 GB）。散文首选Gemma 4 31B是我们的编辑判断：它在EQ-Bench Creative Writing v3上的评分细则分更高（13.60对12.96），不过Qwen3.8-27B的Elo更高（1670对1369）。长篇项目选Qwen3.8-27B。较小的显卡用Gemma 4 12B（12 GB或16 GB）。请用自己的场景对比两个候选。',
          },
          {
            q: '写故事和小说最好的本地LLM是哪个？',
            a: '选能放进你内存并为上下文留余量的最大模型。24 GB上写散文适合 Gemma 4 31B，长篇小说项目适合256K上下文的 Qwen3.8-27B，48 GB及以上则以 Llama 3.3 70B 为参照。瓶颈通常是结构：大纲、角色设定表和简短的章节摘要能让长篇项目保持一致。',
          },
          {
            q: '创意写作用哪个Ollama模型最好？',
            a: '24 GB上，散文用 `ollama run gemma4:31b`，长篇项目用 `ollama run qwen3.8:27b`。12 GB和16 GB用 `gemma4:12b`，8 GB用 `qwen3.5:9b`，48 GB及以上用 `llama3.3:70b`。写长场景时调高 `num_ctx`，写小说时关闭思考。',
          },
          {
            q: '只有8 GB显存时，哪些本地LLM最适合写作？',
            a: 'Qwen3.5 9B（6.6–7.6 GB，256K上下文）是Ollama上8 GB档位较新的模型。它没有公开的创作得分，请用自己的测试场景验证，并预期小模型在长场景中的连贯性不如24 GB的模型。',
          },
          {
            q: '写诗用哪个开放权重模型最好？',
            a: '我们没有找到单独评测诗歌的排行榜，所以沿用按内存档位的排名：24 GB用 Gemma 4 31B 或 Qwen3.8-27B，12 GB用 Gemma 4 12B，8 GB用 Qwen3.5 9B。写十四行诗或俳句等严格形式时，把温度降到0.7–0.85，并手动检查音节和韵脚。',
          },
          {
            q: '在LM Studio里做创意写作应该加载哪个模型？',
            a: '适用同一份排名。LM Studio和Ollama运行的都是量化后的GGUF文件，所以并不存在LM Studio专用模型：在LM Studio的模型浏览器中搜索模型名称，加载能放进你内存的版本即可。',
          },
          {
            q: '模型会记住故事前面的内容吗？',
            a: '只在其上下文窗口之内。本指南的主要推荐模型提供32K到256K tokens，但上下文越长占用内存越多，窗口之外的内容模型都会忘记。长篇项目请在每次会话开头提供简短的故事摘要和角色设定表。',
          },
          {
            q: '本地LLM能在小说创作上取代Claude或ChatGPT吗？',
            a: '达不到榜首水平：在EQ-Bench Creative Writing v3上，GPT-6 Astra为2175 Elo，本指南24 GB推荐中最高的Qwen3.8-27B为1670。24 GB的本地模型写草稿仍可能够用，而且稿件留在你自己的机器上。采样设置和扎实的系统提示词能弥补一部分实际差距。',
          },
          {
            q: '量化在创意写作中会被察觉吗？',
            a: '可能会，因为位数更低的版本会损失一些精度。我们没有引用关于创意写作的专门研究。Ollama的默认版本是4位；如果内存有余量，可以在同一场景上对比更高位数版本和4位版本，保留你更喜欢的那个。',
          },
          {
            q: '创意写作应该用多高的温度？',
            a: '作为编辑建议的起点，散文用0.9–1.1，紧凑的对话或严格的诗歌形式用0.7–0.85。厂商默认值是可靠的参照：Google为Gemma 4给出1.0（top-p 0.95，top-k 64），阿里巴巴为Qwen3.8给出思考模式1.0、非思考模式0.7。写小说时请关闭思考模式。',
          },
          {
            q: '本地LLM生成的内容可以用于商业用途吗？',
            a: '取决于许可证。Gemma 4、Qwen3.8、Mistral Small 3 和 Hermes 4.3 标注为Apache 2.0，Llama 3.3 使用Meta自定义的Meta Llama 3.3 Community License，Fimbulvetr-11B 为CC BY-NC 4.0（非商业）。请阅读你所用具体版本的模型卡上的许可证。这不构成法律建议。',
          },
          {
            q: 'Fimbulvetr和Midnight-Rose现在还值得用吗？',
            a: '只有当你偏爱它们的文风时。Fimbulvetr-11B-v2 是采用非商业许可证、基于Solar的模型，Midnight-Rose-70B 是基于Llama 2 70B的合并模型；两者都早于本指南中的2026年模型，我们也没有找到它们的创意写作基准得分。',
          },
          {
            q: '为什么我的本地模型会忘记故事的开头？',
            a: '因为Ollama默认使用较小的上下文窗口：根据其文档，VRAM低于24 GiB为4K tokens，24到48 GiB为32K，48 GiB及以上为256K。窗口之外的文字模型看不到。请调大 `OLLAMA_CONTEXT_LENGTH`（需要更多内存），并在每次会话开头提供简短的故事摘要和角色设定表。',
          },
          {
            q: '如何避免本地模型重复自己？',
            a: '请依次检查：上下文窗口是否足以容纳提示词和之前的文本，思考模式是否已关闭，温度是否不是极低。仍然重复时，小步调高 `repeat_penalty`；Ollama的Modelfile参考把默认值列为1.0（关闭）。数值过大会扭曲文字，请对比设置前后的同一场景。',
          },
          {
            q: '哪个本地LLM最适合润色和改写？',
            a: '我们没有找到对润色打分的创意写作排行榜，所以这只是编辑建议：选用你的内存能装下的、遵循指令能力强的最大模型，例如24 GB下的Qwen3.8-27B或Gemma 4 31B，12 GB下的Gemma 4 12B，并使用较低温度（起点0.5–0.7）。说明要改什么、保留什么，并要求以列表给出改动。请用你自己的一页文字测试。',
          },
          {
            q: '本地LLM能写出好的日语、中文或韩语小说吗？',
            a: '各模型卡片的语言覆盖不同：Gemma 4称开箱即用支持35种以上语言（预训练涵盖140种以上），Qwen3.5 9B称201种语言和方言，Mistral Small 3列出中文、日语和韩语；Llama 3.3列出八种语言，其中不含这三种。模型卡片描述的是覆盖范围而非文笔质量，我们也没有找到针对非英语散文的创意评分。在决定之前，请用你的语言测试一个300个英文单词左右的场景。',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Ollama模型库：Gemma 4](https://ollama.com/library/gemma4) -- 标签、下载大小和上下文窗口',
          '[Ollama模型库：Qwen3.8](https://ollama.com/library/qwen3.8) 和 [Qwen3.5](https://ollama.com/library/qwen3.5) -- 标签、大小和上下文窗口',
          '[Ollama模型库：Mistral Small](https://ollama.com/library/mistral-small) 和 [Llama 3.3](https://ollama.com/library/llama3.3) -- 标签、大小、上下文和许可证说明',
          '[Hugging Face：Gemma 4 31B模型卡](https://huggingface.co/google/gemma-4-31B-it) 和 [Gemma 4 12B](https://huggingface.co/google/gemma-4-12B-it) -- 许可证、上下文长度、采样默认值',
          '[Hugging Face：Qwen3.8-27B模型卡](https://huggingface.co/Qwen/Qwen3.8-27B) -- 许可证、原生上下文、推荐采样参数',
          '[Hugging Face：Hermes 4.3 36B](https://huggingface.co/NousResearch/Hermes-4.3-36B) -- 基础模型、许可证、RefusalBench数据、GGUF文件',
          '[Hugging Face：Fimbulvetr-11B-v2](https://huggingface.co/Sao10K/Fimbulvetr-11B-v2) 和 [Midnight-Rose-70B](https://huggingface.co/sophosympatheia/Midnight-Rose-70B-v2.0.3) -- 基础模型和许可证',
          '[EQ-Bench Creative Writing v3](https://eqbench.com/creative_writing.html) -- 本页全部创意写作分数',
          '[Ollama文档：thinking](https://docs.ollama.com/capabilities/thinking) -- `think` 参数',
          '[Ollama文档：上下文长度](https://docs.ollama.com/context-length) -- 按VRAM划分的默认上下文及修改方法',
          '[Ollama文档：常见问题](https://docs.ollama.com/faq) -- Flash Attention与K/V缓存量化',
          '[Ollama文档：Modelfile](https://docs.ollama.com/modelfile) -- PARAMETER默认值、SYSTEM与 `ollama create`',
          '[Hugging Face：Qwen3.5 9B](https://huggingface.co/Qwen/Qwen3.5-9B)、[Mistral Small 3 24B](https://huggingface.co/mistralai/Mistral-Small-24B-Instruct-2501)和[Llama 3.3 70B](https://huggingface.co/meta-llama/Llama-3.3-70B-Instruct)模型卡片 -- 支持的语言与许可证',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '选择和使用本地写作模型时的常见错误',
        items: [
          '**按通用基准排名选型。** 编程和推理排行榜很难说明散文质量。请参考EQ-Bench等创作类榜单，再用自己的场景测试。',
          '**使用编程式采样参数。** 温度0.2–0.4往往使文字平淡；创意写作大约需要0.9–1.1（编辑建议范围）。',
          '**一直开着思考模式。** 先规划式的输出读起来可能像拼装的。写小说时请关闭。',
          '**忽视上下文内存。** 一旦扩大上下文窗口，19–20 GB的模型在24 GB显卡上几乎没有余量。',
          '**提示词太单薄。** “写一个故事”只会得到泛泛的结果；请补充视角、时态、长度、角色设定表和明确的限制条件。',
          '**在聊天窗口里修改文字。** 在聊天中生成，在文本编辑器里修改；自己修改文字才能让文风保持是你的。',
          '**相信默认的上下文窗口。** VRAM低于24 GiB时Ollama默认只有4K tokens，长场景加上角色设定表可能悄悄超出可见范围。请自己设置上下文长度。',
          '**初稿和润色用同一套设置。** 高温度的一遍适合出点子，却不适合改语法；润色请再用较低温度跑一遍。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[2026年最佳本地LLM](/zh/local-llms/best-local-llms) -- 覆盖所有用途的综合排名',
          '[本地LLM需要多少显存？](/zh/local-llms/how-much-vram-local-llm) -- 计算任意模型和量化方式的内存需求',
          '[本地LLM微调指南](/zh/local-llms/fine-tuning-local-llms-lora) -- LoRA微调在消费级硬件上如何运作',
          '[Ollama与LM Studio对比](/zh/local-llms/ollama-vs-lm-studio) -- 哪个工具更适合创作工作流',
          '[温度与Top-P详解](/zh/prompt-engineering/temperature-and-top-p-control-ai-creativity) -- 控制创作输出',
          '[创意写作本地LLM：进阶指南](/zh/power-local-llm/best-local-llm-creative-writing) -- 按显存档位介绍前端、世界观构建和低拒答模型',
          '[无审查云端 AI 写作工具](/zh/power-local-llm/uncensored-ai-writing-cloud) -- 对比 5 款面向成人小说的在线服务',
          '[Uncensored Local LLMs for Creative Writing: Ethics, Legality & Best Practices](/zh/power-local-llm/uncensored-local-llm-creative-writing-ethics) -- 拒答行为与边界',
          '[如何安装Ollama](/zh/local-llms/how-to-install-ollama) -- 搭建本指南使用的运行环境',
          '[Ollama命令指南](/zh/local-llms/ollama-command-guide) -- 运行、列出和删除模型的常用命令',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    theme: 'Best Models',
    title: '2026년 창작 글쓰기용 로컬 LLM 추천: 소설, 시, 장편을 VRAM별로 정리',
    seoTitle: '소설 쓰기 로컬 AI·LLM 추천 2026: VRAM별',
    intro: '창작 글쓰기에서 가장 먼저 써 볼 로컬 모델은 Gemma 4 31B와 Qwen3.8-27B이며, 둘 다 24 GB GPU 한 장에 들어갑니다. 이 가이드는 소설, 시, 장편 글쓰기용 오픈 웨이트 모델을 메모리 구간(8, 12, 16, 24, 48 GB)별로 정리하고 Ollama 태그, 라이선스, 순위의 근거를 밝힙니다.',
    metaDescription: '2026년 소설·창작 글쓰기용 로컬 AI·LLM 추천. 24 GB는 Gemma 4 31B와 Qwen3.8-27B, 8~48 GB 구간, Ollama 태그, 한국어 글쓰기 팁을 정리했습니다.',
    twitterDescription: '2026년 창작 글쓰기용 로컬 LLM을 VRAM별로 추천: Gemma 4 31B, Qwen3.8-27B, Gemma 4 12B, Llama 3.3 70B. 라이선스와 Ollama 태그 포함.',
    heroImage: '/images/best-local-llms-for-creative-writing-hero-ko.webp',
    publishDate: '2026-04-04',
    leadAnswerBlock: '**창작 글쓰기에서 가장 먼저 써 볼 로컬 LLM은 Gemma 4 31B와 Qwen3.8-27B이며, 둘 다 24 GB GPU 한 장에 들어갑니다.** 산문은 Gemma 4 31B, 장편은 Qwen3.8-27B입니다. 8 GB에서는 Qwen3.5 9B, 12 GB와 16 GB에서는 Gemma 4 12B를 사용합니다. 편집 순위이며 PromptQuorum의 테스트 결과가 아닙니다.',
    audience: '일반 소비자용 하드웨어에서 처음으로 로컬 LLM을 실행하는 초보자',
    dateModified: '2026-12-18',
    readTime: '9분 읽기',
    educationalLevel: '초급',
    primaryTerm: '로컬 LLM 창작 글쓰기',
    toc: [
      {
        label: '핵심 내용',
        anchor: '#key-takeaways',
      },
      {
        label: '순위의 근거',
        anchor: '#ranking-basis',
      },
      {
        label: '메모리 구간별 추천 모델',
        anchor: '#best-by-memory',
      },
      {
        label: '#1 Gemma 4 31B',
        anchor: '#gemma-4-31b',
      },
      {
        label: '#2 Qwen3.8-27B',
        anchor: '#qwen3-8-27b',
      },
      {
        label: '#3 8·12·16 GB 구간 추천',
        anchor: '#smaller-tiers',
      },
      {
        label: '#4 Llama 3.3 70B',
        anchor: '#llama-3-3-70b',
      },
      {
        label: '#5 커뮤니티 모델과 저거부 모델',
        anchor: '#community-models',
      },
      {
        label: '로컬 모델과 클라우드 모델 비교',
        anchor: '#cloud-vs-local',
      },
      {
        label: '글쓰기 작업별 추천 모델',
        anchor: '#writing-jobs',
      },
      {
        label: '영어 이외의 언어로 쓰기',
        anchor: '#other-languages',
      },
      {
        label: '설정과 프롬프트',
        anchor: '#prompting-settings',
      },
      {
        label: '컨텍스트 창과 메모리',
        anchor: '#context-memory',
      },
      {
        label: '설정을 Modelfile에 저장하기',
        anchor: '#modelfile-setup',
      },
      {
        label: '시에 적합한 모델',
        anchor: '#poetry-writing',
      },
      {
        label: '나쁜 프롬프트와 좋은 프롬프트',
        anchor: '#prompt-examples',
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
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '24 GB GPU 한 장으로 창작 글쓰기를 시작한다면 산문은 Gemma 4 31B, 장편은 Qwen3.8-27B가 출발점이며, 다른 메모리 구간에서는 Qwen3.5 9B, Gemma 4 12B, Llama 3.3 70B를 사용합니다.',
          },
          {
            type: 'plain-terms',
            text: '컨텍스트용 여유를 남기고 메모리에 들어가는 가장 큰 모델을 고릅니다. 24 GB 카드에서는 산문에 Gemma 4 31B, 장편 프로젝트에 Qwen3.8-27B입니다. 창작 글쓰기에는 유일한 정답이 없으므로 후보 두 개를 본인의 장면으로 테스트하고 문체가 더 마음에 드는 쪽을 남기십시오.',
          },
        ],
        items: [
          '**24 GB에서 산문에는 Gemma 4 31B입니다.** 약 19–20 GB, 256K 컨텍스트, Apache 2.0이며, EQ-Bench Creative Writing v3의 루브릭 점수는 24 GB 추천 두 모델 중 더 높고(13.60 대 12.96), Elo는 Qwen3.8-27B가 앞섭니다(1670 대 1369).',
          '**긴 프로젝트에는 Qwen3.8-27B입니다.** Ollama에서 18–19 GB, 256K 컨텍스트, Apache 2.0이며 EQ-Bench Creative Writing v3에서 1670 Elo입니다. 모델 카드는 창작 글쓰기를 언급하지 않으므로 직접 작성한 장면으로 문체를 확인하십시오.',
          '**먼저 메모리로 고릅니다.** 8 GB: Qwen3.5 9B. 12–16 GB: Gemma 4 12B. 24 GB: Gemma 4 31B 또는 Qwen3.8-27B. 48 GB 이상: Llama 3.3 70B.',
          '**오래된 커뮤니티 모델은 더 이상 기본 선택이 아닙니다.** Fimbulvetr-11B(CC BY-NC 4.0, 비상업용)와 Midnight-Rose-70B(Llama 2 병합 모델)는 위 모델들보다 앞선 모델이므로 문체가 마음에 들 때만 사용하십시오.',
          '**샘플링은 코드용이 아니라 산문용으로 설정합니다.** 온도는 0.9–1.1에서 시작하고(편집 권장 범위이며 Google은 Gemma 4에 1.0을 제시합니다) 사고 모드는 끕니다.',
          '**긴 장면에서는 Ollama의 컨텍스트 길이를 늘리십시오.** VRAM이 24 GiB 미만이면 Ollama는 4K 토큰 창으로 시작하므로 모델이 장면의 앞부분을 놓칠 수 있습니다. 더 큰 창을 설정하고 짧은 줄거리 요약을 준비하십시오(아래 설정 섹션 참조).',
          '**순위표 상위 모델은 가정용 하드웨어로 돌릴 수 없습니다.** EQ-Bench Creative Writing v3에서 비공개 모델 GPT-6 Astra는 2175 Elo, 오픈 웨이트 Kimi K3.1-Pro는 2170이며, 24 GB 추천 두 모델은 이보다 훨씬 낮습니다. 로컬 모델의 장점은 개인정보 보호, 비용, 통제력입니다.',
        ],
      },
      rankingBasis: {
        id: 'ranking-basis',
        title: '순위의 근거(그리고 근거가 아닌 것)',
        content: [
          '**이 순위는 모델 카드, Ollama 라이브러리, 공개 리더보드를 바탕으로 정리한 편집 순위입니다. PromptQuorum이 점수를 매기는 새 글쓰기 테스트를 실행한 것은 아닙니다.** 창작 글쓰기에는 유일한 정답이 없어 벤치마크로는 불완전하게만 측정되고 리더보드끼리도 결과가 엇갈립니다.',
        ],
        items: [
          '**크기와 컨텍스트:** Ollama 라이브러리의 [Gemma 4](https://ollama.com/library/gemma4), [Qwen3.8](https://ollama.com/library/qwen3.8), [Qwen3.5](https://ollama.com/library/qwen3.5), [Mistral Small](https://ollama.com/library/mistral-small), [Llama 3.3](https://ollama.com/library/llama3.3) 페이지에서 확인했습니다. 크기는 기본 4비트 빌드의 다운로드 크기이며 컨텍스트 메모리는 별도입니다.',
          '**라이선스와 샘플링 기본값:** 출처에 나열한 Hugging Face 모델 카드에서 확인했습니다.',
          '**창작 글쓰기 점수:** [EQ-Bench Creative Writing v3](https://eqbench.com/creative_writing.html)는 LLM이 채점하는 벤치마크로, Elo 순위와 별도의 루브릭 점수를 함께 공개하며 두 지표의 순서가 다를 수 있습니다. 이 페이지의 모든 점수는 이 목록 하나에서 가져왔습니다.',
          '**"적합한 용도" 표기**는 이 출처들을 바탕으로 한 편집 권장일 뿐 실측 결과가 아닙니다.',
          '**프롬프트 네 개로 직접 테스트하십시오:** 장면을 500단어 이어 쓰기(어조와 목소리), 지정한 작가의 문체로 한 단락 쓰기(문체가 바뀌는지), 반전 결말이 있는 1,000단어 단편 쓰기(복선과 회수), 두 인물의 대화 쓰기(목소리가 구분되는지).',
          '프런트엔드, 세계관 구축, 저거부 모델에 대한 자세한 내용은 [창작 글쓰기 확장 가이드](/ko/power-local-llm/best-local-llm-creative-writing)를 참고하십시오.',
        ],
        callouts: [
          {
            type: 'note',
            text: '모든 추천을 출발점이 되는 가설로 다루십시오. 같은 장면 세 개를 후보 두 개에 돌려 보고 목소리가 더 마음에 드는 쪽을 남기십시오.',
          },
        ],
      },
      bestByMemory: {
        id: 'best-by-memory',
        title: '메모리 구간별 창작 글쓰기용 로컬 LLM 순위',
        content: [
          '**먼저 메모리로 고릅니다. 모델이 컨텍스트용 여유를 남기고 들어가야 합니다.** 크기는 기본 4비트 양자화 기준 Ollama 다운로드 크기이며, 컨텍스트 메모리(KV 캐시)는 별도로 긴 장면에서 대략 2–6 GB입니다(추정).',
        ],
        columns: [
          '메모리',
          '모델(Ollama 태그)',
          '가중치',
          '컨텍스트',
        ],
        rows: [
          {
            '메모리': '8 GB GPU',
            '모델(Ollama 태그)': 'Qwen3.5 9B (qwen3.5:9b)',
            '가중치': '6.6–7.6 GB',
            '컨텍스트': '256K',
          },
          {
            '메모리': '12 GB GPU',
            '모델(Ollama 태그)': 'Gemma 4 12B (gemma4:12b)',
            '가중치': '7.7–8.0 GB',
            '컨텍스트': '256K',
          },
          {
            '메모리': '16 GB GPU',
            '모델(Ollama 태그)': 'Gemma 4 12B (gemma4:12b)',
            '가중치': '7.7–8.0 GB',
            '컨텍스트': '256K',
          },
          {
            '메모리': '24 GB GPU / 32 GB Mac',
            '모델(Ollama 태그)': 'Gemma 4 31B (gemma4:31b)',
            '가중치': '19–20 GB',
            '컨텍스트': '256K',
          },
          {
            '메모리': '24 GB GPU / 32 GB Mac',
            '모델(Ollama 태그)': 'Qwen3.8-27B (qwen3.8:27b)',
            '가중치': '18–19 GB',
            '컨텍스트': '256K',
          },
          {
            '메모리': '24 GB GPU, 빠른 출력',
            '모델(Ollama 태그)': 'Gemma 4 26B A4B (gemma4:26b)',
            '가중치': '16–19 GB',
            '컨텍스트': '256K',
          },
          {
            '메모리': '48 GB GPU / 64 GB Mac',
            '모델(Ollama 태그)': 'Llama 3.3 70B (llama3.3:70b)',
            '가중치': '43 GB',
            '컨텍스트': '128K',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Mac에서는 통합 메모리를 macOS와 공유합니다. 32 GB Mac에서는 모델과 컨텍스트에 쓸 수 있는 메모리를 약 24 GB로 보십시오. Gemma 4 31B나 Qwen3.8-27B는 들어가지만 컨텍스트용으로는 몇 GB만 남습니다.',
          },
        ],
      },
      gemma31: {
        id: 'gemma-4-31b',
        title: '#1 Gemma 4 31B: 24 GB GPU의 산문용',
        content: [
          '**24 GB GPU 또는 32 GB Mac에서 산문을 쓴다면 첫 번째 선택은 Gemma 4 31B입니다.** 30.7B 밀집 모델(Ollama에서 19–20 GB)이며 256K 컨텍스트, Apache 2.0입니다. EQ-Bench Creative Writing v3에서 루브릭 13.60, 1369 Elo입니다. Qwen3.8-27B는 Elo가 더 높고(1670) 루브릭은 더 낮으므로(12.96), 이 선택은 순위표가 아닌 편집 판단입니다.',
          'Google의 모델 카드는 시와 대본 같은 텍스트 생성을 의도된 용도로 나열하고 온도 1.0, top-p 0.95, top-k 64를 권장합니다. 19–20 GB로는 24 GB 카드에 컨텍스트용 여유가 거의 남지 않으므로 컨텍스트 창을 적당히 유지하거나 Gemma 4 26B A4B(16–19 GB)를 선택하십시오. 이는 토큰당 약 4B 파라미터를 활성화하는 전문가 혼합(MoE) 모델이며 같은 EQ-Bench 목록에서 1305 Elo였습니다.',
        ],
        columns: [
          '항목',
          '내용',
        ],
        rows: [
          {
            '항목': '적합한 용도',
            '내용': '24 GB GPU의 산문',
          },
          {
            '항목': '가중치(Ollama)',
            '내용': '19–20 GB',
          },
          {
            '항목': '컨텍스트',
            '내용': '256K 토큰',
          },
          {
            '항목': '라이선스',
            '내용': 'Apache 2.0',
          },
          {
            '항목': 'Ollama 명령',
            '내용': 'ollama run gemma4:31b',
          },
        ],
      },
      qwen27: {
        id: 'qwen3-8-27b',
        title: '#2 Qwen3.8-27B: 같은 하드웨어의 장편 프로젝트용',
        content: [
          '**Qwen3.8-27B는 24 GB GPU에서 장편 프로젝트를 할 때의 추천입니다.** 27B 밀집 모델로 Ollama에서 18–19 GB이며, 기본 컨텍스트 262,144 토큰(모델 카드에 따르면 1,000,000 토큰까지 확장 가능)을 Apache 2.0으로 제공합니다.',
          'Alibaba는 코딩, 에이전트, 연구용으로 소개하며 모델 카드는 창작 글쓰기를 언급하지 않습니다. EQ-Bench Creative Writing v3에는 1670 Elo(루브릭 12.96)로 올라 있으며, 이 가이드에서 24 GB에 들어가는 모델 중 가장 높은 Elo입니다. 사고 모드가 기본으로 켜져 있으니 소설을 쓸 때는 끄십시오.',
        ],
        columns: [
          '항목',
          '내용',
        ],
        rows: [
          {
            '항목': '적합한 용도',
            '내용': '장편 소설 프로젝트, 지시 이행',
          },
          {
            '항목': '가중치(Ollama)',
            '내용': '18–19 GB',
          },
          {
            '항목': '컨텍스트',
            '내용': '256K 토큰',
          },
          {
            '항목': '라이선스',
            '내용': 'Apache 2.0',
          },
          {
            '항목': 'Ollama 명령',
            '내용': 'ollama run qwen3.8:27b',
          },
        ],
      },
      smallerTiers: {
        id: 'smaller-tiers',
        title: '#3 8·12·16 GB 구간 추천',
        content: [
          '**24 GB 미만에서는 선택지가 적고 검증도 덜 되어 있으므로 결정하기 전에 테스트하십시오.** 작은 모델은 일반적으로 긴 장면의 일관성을 큰 모델만큼 유지하지 못합니다.',
        ],
        items: [
          '**8 GB: Qwen3.5 9B**(`qwen3.5:9b`, 6.6–7.6 GB, 256K 컨텍스트). Ollama의 8 GB급에서 비교적 최근에 나온 모델입니다. 창작 점수는 공개되어 있지 않으므로 본인의 장면으로 시험하십시오.',
          '**12 GB: Gemma 4 12B** (`gemma4:12b`, 7.7–8.0 GB, 256K 컨텍스트, Apache 2.0). EQ-Bench Creative Writing v3에는 루브릭 12.38, 1290 Elo로 올라 있습니다.',
          '**16 GB: Gemma 4 12B**(`gemma4:12b`, 7.7–8.0 GB). 12 GB와 같은 버전이며, 남는 메모리는 더 긴 컨텍스트에 씁니다. Mistral Small 3 24B(`mistral-small:24b`, 14 GB, 32K 컨텍스트, Apache 2.0)도 들어가지만 컨텍스트용으로 약 2 GB만 남고, EQ-Bench에서 2501 버전은 705 Elo로 Gemma 4 12B(1290)보다 크게 낮습니다.',
        ],
      },
      llama70: {
        id: 'llama-3-3-70b',
        title: '#4 Llama 3.3 70B: 48 GB 이상의 기준 모델',
        content: [
          '**Llama 3.3 70B(`llama3.3:70b`, 43 GB, 128K 컨텍스트)는 이 가이드에서 가장 큰 모델이며 48 GB GPU 구성 또는 통합 메모리 64 GB Mac이 필요합니다.** Meta가 2024년 12월에 Meta Llama 3.3 Community License로 공개했습니다. 이는 자체 라이선스이며 OSI 오픈소스 라이선스가 아닙니다.',
          '이 페이지의 이전 버전은 이 모델을 산문 1위로 두었습니다. 이제는 그렇지 않습니다. EQ-Bench Creative Writing v3에 없는 반면 24 GB에 들어가는 최신 모델은 올라 있고, 최신 Llama는 그 목록에서 점수가 낮습니다(Llama 4 Maverick 858 Elo, Llama 4 Scout 781). 메모리가 충분하고 문체가 마음에 들면 계속 사용하십시오.',
        ],
      },
      communityModels: {
        id: 'community-models',
        title: '#5 커뮤니티 모델과 저거부 모델',
        content: [
          '**커뮤니티 소설 모델은 이제 기본 선택이 아니라 두 번째 계층입니다.** 상업적으로 사용하기 전에 각 모델의 라이선스를 확인하십시오.',
        ],
        items: [
          '**Hermes 4.3 36B**(Nous Research, Apache 2.0): ByteDance Seed-OSS-36B-Base를 기반으로 하며 Hugging Face에 4~8비트 GGUF 파일이 있습니다. Nous는 자체 RefusalBench에서 프롬프트의 74.60%(비추론)와 72.29%(추론)에 응답했다고 보고합니다(개발사 보고 수치이며 높을수록 거부가 적음). instruct 모델이 정당한 소설 장면을 거절할 때 사용하고, 산문용으로는 모델 카드의 0.6보다 온도를 높이십시오.',
          '**Fimbulvetr-11B-v2**(Sao10K): Solar 기반 모델이며 라이선스는 CC BY-NC 4.0이므로 비상업적 사용만 가능합니다. 모델 카드는 SillyTavern 프리셋을 권장합니다. 이 모델의 창작 벤치마크 점수는 찾지 못했습니다.',
          '**Midnight-Rose-70B**(sophosympatheia): Llama 2 70B 기반 병합 모델로, Llama 2 라이선스에 상속된 제한이 추가됩니다. 모델 카드는 컨텍스트를 약 6144 토큰으로 권장합니다. Llama 3.3 모델이 아닙니다.',
          '오래된 모델에 GGUF 변환본이 있다면 LM Studio에서 불러오거나 `ollama run hf.co/<user>/<repo>`로 불러올 수 있습니다. 먼저 해당 저장소의 라이선스를 확인하십시오.',
          '거부 동작, 윤리, 한계에 대해서는 [Uncensored Local LLMs for Creative Writing: Ethics, Legality & Best Practices](/ko/power-local-llm/uncensored-local-llm-creative-writing-ethics)를 참고하십시오. 로컬에서 실행해도 법은 달라지지 않으며 게시하는 내용에 대한 책임은 작성자에게 있습니다.',
        ],
      },
      cloudVsLocal: {
        id: 'cloud-vs-local',
        title: '로컬 모델과 클라우드 모델 비교',
        content: [
          '**폐쇄형 클라우드 모델은 창작 글쓰기 리더보드에서 더 높은 점수를 받고, 로컬 모델은 개인정보 보호, 비용, 제어권에서 앞섭니다.**',
        ],
        items: [
          '[EQ-Bench Creative Writing v3](https://eqbench.com/creative_writing.html)에서는 GPT-6 Astra가 2175 Elo로 1위이고, Kimi K3.1-Pro 2170, Claude Fable 5.1 2151이 뒤를 잇습니다.',
          'Kimi K3.1-Pro, Kimi K3(2084), GLM-5.3(2078)은 가중치를 공개하지만 이 가이드의 8–48 GB 구간에는 너무 큽니다. 24 GB에 들어가는 모델 중에서는 Qwen3.8-27B가 1670, Gemma 4 31B가 1369입니다.',
          '**로컬이 맞는 경우:** 미발표 원고, NDA 하의 고객 작업, 오프라인 작업, 토큰당 비용이 중요한 프로젝트.',
          '**하이브리드 워크플로:** 초안과 브레인스토밍은 로컬에서 하고, 클라우드 모델은 민감하지 않은 문장 다듬기에만 사용하십시오. 먼저 제공업체의 데이터 약관을 확인하십시오.',
          '**모델을 직접 실행하고 싶지 않으신가요?** [성인 소설용 클라우드 글쓰기 서비스 5종 비교](/ko/power-local-llm/uncensored-ai-writing-cloud)를 확인하십시오. 이 경우 원고는 제공업체 서버에서 처리되므로 먼저 데이터 약관을 확인하시기 바랍니다.',
        ],
      },
      writingJobs: {
        id: 'writing-jobs',
        title: '글쓰기 작업별 로컬 모델: 아이디어, 초고, 기사, 퇴고',
        content: [
          '**작업에 맞게 모델을 고릅니다. 개요에는 작고 빠른 모델, 소설 초고에는 24 GB 모델, 수정에는 온도를 낮춘 별도의 한 번입니다.** 위의 모델 카드를 바탕으로 한 편집 제안이며 테스트 결과가 아닙니다. 퇴고나 기사 작성을 평가하는 창작 글쓰기 리더보드는 찾지 못했습니다.',
        ],
        items: [
          '**아이디어 정리와 개요:** 산문 품질보다 속도가 중요하므로 Qwen3.5 9B(8 GB)나 Gemma 4 12B(12 GB)로 충분합니다. 열 가지 안을 요청해 두 가지를 남기고 살을 붙이십시오.',
          '**소설 초고:** 24 GB에서는 산문에 Gemma 4 31B, 장편 프로젝트에 Qwen3.8-27B를 쓰고, 샘플링은 설정 섹션의 산문용 범위를 따릅니다.',
          '**기사와 구조가 있는 논픽션:** 모델에 개요를 주고 섹션별로 생성하십시오. Alibaba는 모델 카드에서 Qwen3.8-27B의 향상 분야로 전문 업무와 리서치를 언급하므로 24 GB에서는 합리적인 첫 후보입니다. 본인의 기사 한 편으로 Gemma 4 31B와 비교하십시오.',
          '**퇴고와 다시 쓰기:** 문장력보다 지시 이행이 중요합니다. 온도를 낮추고(0.5–0.7이 편집 권장 출발점), 바꿀 것과 유지할 것을 알려 주십시오. 예: "문법만 고치고 내 표현은 유지해". 변경 사항을 목록으로 받으면 하나씩 확인할 수 있습니다.',
          '**초고와 퇴고는 두 번으로 나눕니다:** 초고는 산문용 설정으로 쓰고, 퇴고는 낮춘 설정으로 따로 실행하십시오. 두 작업을 나누면 각 프롬프트가 짧아지고 확인하기 쉽습니다.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '원고 전체에 쓰기 전에, 어떤 추천이든 본인 글 한 쪽으로 먼저 시험하십시오.',
          },
        ],
      },
      otherLanguages: {
        id: 'other-languages',
        title: '일본어, 중국어, 한국어 등 영어 이외의 언어로 쓰기',
        content: [
          '**모델 카드는 지원 언어 범위를 알려 줄 뿐 글쓰기 품질을 알려 주지 않으며, 영어 이외 산문에 대한 창작 평가 점수도 찾지 못했습니다. 따라서 어떤 추천이든 본인의 언어로 된 장면으로 시험하십시오.** 각 개발사가 밝힌 지원 범위는 다음과 같습니다.',
        ],
        items: [
          '**Gemma 4 31B와 12B:** 모델 카드에는 35개 이상의 언어를 바로 지원하고 140개 이상의 언어로 사전 학습했다고 적혀 있습니다.',
          '**Qwen3.5 9B:** 모델 카드에 따르면 지원이 201개 언어와 방언으로 확대되었습니다. Qwen3.8-27B 카드에는 언어 수가 적혀 있지 않습니다.',
          '**Mistral Small 3 24B:** 모델 카드에는 중국어, 일본어, 한국어를 포함한 수십 개 언어가 나열되어 있습니다.',
          '**Llama 3.3 70B:** Meta는 지원 언어를 여덟 개(영어, 독일어, 프랑스어, 이탈리아어, 포르투갈어, 힌디어, 스페인어, 태국어)로 밝히고, 파인튜닝과 안전장치 없이 다른 언어에 쓰는 것은 권하지 않습니다. 일본어, 중국어, 한국어, 아랍어는 이 목록에 없습니다.',
          '**한국어 모델 EXAONE 4.5 33B(LG AI연구원):** 언어 모델 파라미터는 31.7B이며, LG가 공개한 [공식 GGUF](https://huggingface.co/LGAI-EXAONE/EXAONE-4.5-33B-GGUF)의 Q4_K_M 파일은 약 20 GB이므로 24 GB GPU에서는 컨텍스트 여유가 크지 않습니다. 라이선스가 비상업용(EXAONE AI Model License 1.2 - NC)이며 모델뿐 아니라 출력물의 상업적 이용도 별도 계약 없이는 금지합니다. 유료 연재나 판매할 원고에는 사용하지 마십시오. 모델 카드는 한국어 입력에 온도 0.6을 권장합니다(2026-12-18 확인).',
          '**한국어 모델 Kanana-2 30B-A3B Instruct(카카오):** [모델 카드](https://huggingface.co/kakaocorp/kanana-2-30b-a3b-instruct-2601)는 한국어를 포함한 6개 언어와 32K 컨텍스트를 밝힙니다. 라이선스는 Apache 2.0이 아닌 Kanana License이며, 카카오는 출력물에 대한 권리를 주장하지 않지만 모델 재판매 등에는 별도 허락이 필요합니다. 제3자가 변환한 GGUF의 Q4_K_M 파일은 약 18.6 GB이며, 사용하는 실행 환경에서 불러와지는지 먼저 확인하십시오(2026-12-18 확인).',
          '**시험 방법:** 시스템 프롬프트와 300단어 안팎의 장면 요청을 대상 언어로 작성하고, 표현이 자연스러운지와 원하는 존대나 문체 수준이 맞는지 확인하십시오.',
        ],
      },
      promptingSettings: {
        id: 'prompting-settings',
        title: '로컬 LLM 창작 글쓰기를 개선하는 설정과 프롬프트',
        content: [
          '다음 다섯 가지 습관은 모델을 바꾸는 것만큼 결과를 바꿀 수 있습니다.',
        ],
        numberedItems: [
          '**샘플링은 코드용이 아니라 산문용으로 설정합니다.** 개발사 기본값은 Gemma 4가 온도 1.0, top-p 0.95, top-k 64, Qwen3.8이 사고 모드에서 1.0 / 0.95 / top-k 20, 비사고 모드에서 0.7 / 0.8 / top-k 20, Hermes 4.3이 0.6 / 0.95 / top-k 20입니다. 편집 권장 출발점으로 산문은 온도 0.9–1.1, 간결한 대화는 0.7–0.85를 시도하십시오.',
          '**소설에서는 사고 모드를 끕니다.** 추론 모델은 쓰기 전에 계획을 세우므로 장면이 조립된 것처럼 느껴질 수 있습니다. Qwen3.8은 기본적으로 사고합니다. Ollama API에서는 `think`를 `false`로 설정하거나 프런트엔드의 사고 전환 기능을 사용하십시오.',
          '**문체를 구체적으로 지정합니다.** "2인칭, 현재 시제, 짧은 문장, 부사 없이 써라"가 "문학적인 소설을 써라"보다 효과적입니다. 작가 이름은 문체의 힌트일 뿐이며, 생존 작가의 표현을 그대로 따라 한 글은 게시하지 마십시오.',
          '**고정된 시스템 프롬프트를 사용합니다.** 시점, 시제, 장르, 인물 시트, 문체 샘플을 넣고 세션이 시작될 때마다 다시 붙여 넣으십시오.',
          '**구간별로 쓰고 컨텍스트 창을 늘립니다.** 한 번에 약 500단어씩 생성하고 새 세션마다 짧은 줄거리 요약을 다시 알려 주십시오. 모델은 컨텍스트에 들어가는 내용만 볼 수 있기 때문입니다. Ollama의 기본 컨텍스트는 제한적이므로 대화형 세션에서 `/set parameter num_ctx 16384`를 입력하십시오. 값이 클수록 메모리를 더 사용합니다.',
        ],
      },
      contextMemory: {
        id: 'context-memory',
        title: '컨텍스트 창과 메모리: 로컬 모델이 이야기를 잊는 이유',
        content: [
          '**Ollama는 기본 컨텍스트 길이를 VRAM에 따라 정합니다. 24 GiB 미만은 4K 토큰, 24~48 GiB는 32K, 48 GiB 이상은 256K입니다([Ollama 문서](https://docs.ollama.com/context-length)).** 따라서 16 GB 카드는 긴 장면이 채울 수 있는 창으로 시작하며, 창 밖의 글은 모델에 보이지 않습니다.',
        ],
        items: [
          '**의도적으로 늘립니다:** 서버를 시작할 때 `OLLAMA_CONTEXT_LENGTH`를 설정하거나(예: `OLLAMA_CONTEXT_LENGTH=8192 ollama serve`) Ollama 앱 설정의 컨텍스트 슬라이더를 사용하십시오. 컨텍스트가 커지면 메모리가 더 필요하므로 모델이 여전히 들어가는지 확인하십시오.',
          '**창의 예산을 계획합니다:** 시스템 프롬프트, 인물 시트, 줄거리 요약, 이전 본문, 답변이 같은 창을 나눠 씁니다. 토큰당 영어 단어 약 0.75개라는 일반적인 어림값(추정)으로 4096 토큰은 합계 약 3000단어입니다.',
          '**모델이 아니라 캐시를 줄입니다:** Ollama 문서에는 `OLLAMA_FLASH_ATTENTION=1`로 Flash Attention을 켜고 `OLLAMA_KV_CACHE_TYPE`으로 K/V 컨텍스트 캐시를 양자화하는 방법이 있습니다. [Ollama FAQ](https://docs.ollama.com/faq)에 따르면 `q8_0`은 기본값 `f16`의 약 절반 메모리를 쓰며 정밀도 손실은 매우 작고, `q4_0`은 약 4분의 1을 쓰며 손실은 작거나 중간 정도입니다. 이 설정은 모든 모델에 전역으로 적용되고 효과는 모델에 따라 다르므로 같은 장면으로 전후를 비교하십시오.',
          '**그래도 줄거리 요약은 유지합니다:** 큰 창도 장편 한 권을 담지는 못합니다. 세션 시작 때 300단어 요약과 인물 시트를 넣으면 컨텍스트 소모는 적고 이름과 설정의 일관성은 유지됩니다.',
        ],
      },
      modelfileSetup: {
        id: 'modelfile-setup',
        title: '글쓰기 설정을 Modelfile에 저장하기',
        content: [
          '**Modelfile에 모델, 샘플링 값, 컨텍스트 크기, 시스템 프롬프트를 한 번 저장해 두면 모든 세션이 같은 설정으로 시작됩니다.** 예시는 Google이 Gemma 4에 제시한 샘플링 값을 사용합니다. 숫자와 시스템 프롬프트는 프로젝트에 맞게 바꾸십시오.',
        ],
        items: [
          '텍스트를 `Modelfile`로 저장하고 `ollama create my-writer -f Modelfile`로 모델을 만든 뒤 `ollama run my-writer`로 실행하십시오([Modelfile 참조](https://docs.ollama.com/modelfile)).',
          '모델이 표현을 반복하면 `repeat_penalty`를 조금씩 올리십시오. Modelfile 참조의 기본값은 1.0(비활성)입니다. 1.05–1.15는 편집 권장 출발점이며 값이 너무 높으면 문장이 왜곡될 수 있으므로 매번 같은 장면으로 다시 시험하십시오.',
          '비사고 모드의 Qwen3.8은 모델 카드에 presence_penalty 1.5도 적혀 있습니다. 이 모델에는 위의 Gemma 값 대신 개발사 값을 사용하십시오.',
        ],
        codeBlock: 'FROM gemma4:31b\nPARAMETER temperature 1.0\nPARAMETER top_p 0.95\nPARAMETER top_k 64\nPARAMETER num_ctx 8192\nSYSTEM """Act as a fiction co-writer. Write in close third person, past tense, short sentences. Keep the character sheet that follows consistent."""',
        codeLanguage: 'text',
      },
      poetryTips: {
        id: 'poetry-writing',
        title: '시에 적합한 오픈 웨이트 모델',
        content: [
          '**시를 따로 채점하는 리더보드는 찾지 못했으므로 시 추천도 위의 메모리 구간별 순위를 따릅니다.** 소네트, 하이쿠, 빌라넬 같은 엄격한 형식에서는 온도를 0.7–0.85로 낮추십시오(편집 권장 범위). 높은 온도는 운율과 압운을 깨뜨리기 쉽기 때문입니다. 자유시에는 산문 범위를 적용합니다.',
        ],
        items: [
          '**24 GB:** Gemma 4 31B 또는 Qwen3.8-27B. 같은 짧은 시 프롬프트를 둘 다에 주고 목소리가 더 마음에 드는 쪽을 남기십시오.',
          '**더 작은 구간:** Gemma 4 12B(12 GB) 또는 Qwen3.5 9B(8 GB).',
          '**엄격한 형식:** 모델은 음절이 아니라 토큰 단위로 처리하므로 음절 수와 압운은 직접 확인하십시오.',
          '**형식을 명시하십시오:** "가을비에 대한 하이쿠(5-7-5 음절)를 써라" 또는 "상실에 대한 셰익스피어식 소네트(ABAB CDCD EFEF GG, 약강 5보격)를 써라". "사랑에 대한 시를 써라" 같은 모호한 프롬프트는 평범한 자유시를 만듭니다.',
        ],
      },
      promptExamples: {
        id: 'prompt-examples',
        title: '나쁜 프롬프트와 좋은 프롬프트',
        items: [
          '❌ "판타지 이야기를 써라" → ✅ "밀수업자가 용과 고대 유물을 두고 협상하는 500단어 분량의 판타지 장면을 써라. 감각적 묘사를 쓰고 대화에 긴장감을 유지하라."',
          '❌ "재미있는 걸 써라" → ✅ "실패한 강도 작전의 오프닝 장면을 300단어로 써라. 주인공은 작전 도중 동료의 배신을 알게 된다. 속도에 맞게 짧고 날카로운 문장을 써라."',
          '❌ "미스터리를 써라" → ✅ "이 탐정 장면을 이어 써라: [이전 글]. 탐정은 단서 하나로 용의자가 거짓말을 한다는 것을 깨닫는다. 모순을 알아채는 과정을 설명하지 말고 장면으로 보여 줘라."',
          '❌ "더 재미있게 만들어라" → ✅ "앞 단락을 누아르 소설풍으로 다시 써라: 절제된 대화, 냉소적인 내면 독백, 구체적인 감각 묘사(소리, 냄새, 질감)."',
        ],
      },
      faqSection: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '창작 글쓰기에 가장 좋은 로컬 LLM은 무엇인가요?',
            a: '이 순위에서 로컬 출발점으로 가장 좋은 모델은 Gemma 4 31B와 Qwen3.8-27B이며, 둘 다 24 GB GPU 한 장에 들어갑니다(가중치 19–20 GB, 18–19 GB). 산문에 Gemma 4 31B를 고른 것은 편집 판단입니다. EQ-Bench Creative Writing v3 루브릭 점수가 더 높기 때문입니다(13.60 대 12.96). 다만 Elo는 Qwen3.8-27B가 높습니다(1670 대 1369). 긴 프로젝트에는 Qwen3.8-27B를 권합니다. 더 작은 카드에서는 Gemma 4 12B(12 GB 또는 16 GB)를 사용하고, 두 후보를 직접 작성한 장면으로 비교하십시오.',
          },
          {
            q: '소설과 이야기 쓰기에 가장 좋은 로컬 AI(LLM)는 무엇인가요?',
            a: '컨텍스트용 여유를 남기고 메모리에 들어가는 가장 큰 모델을 고르십시오. 24 GB에서는 산문에 Gemma 4 31B, 256K 컨텍스트의 Qwen3.8-27B는 장편 프로젝트에 적합하며, 48 GB 이상에서는 Llama 3.3 70B가 기준입니다. 병목은 대개 구조입니다. 개요, 인물 시트, 짧은 챕터 요약이 긴 프로젝트의 일관성을 유지해 줍니다.',
          },
          {
            q: '창작 글쓰기에 가장 좋은 Ollama 모델은 무엇인가요?',
            a: '24 GB에서는 산문에 `ollama run gemma4:31b`, 장편에 `ollama run qwen3.8:27b`를 사용하십시오. 12 GB와 16 GB는 `gemma4:12b`, 8 GB는 `qwen3.5:9b`, 48 GB 이상은 `llama3.3:70b`입니다. 긴 장면에는 `num_ctx`를 높이고 소설에서는 사고를 끄십시오.',
          },
          {
            q: 'VRAM이 8 GB뿐일 때 글쓰기에 맞는 로컬 LLM은 무엇인가요?',
            a: 'Qwen3.5 9B(6.6–7.6 GB, 256K 컨텍스트)가 Ollama의 8 GB급에서 비교적 최근에 나온 모델입니다. 창작 점수는 공개되어 있지 않으므로 본인의 테스트 장면으로 확인하고, 작은 모델은 긴 장면을 24 GB급 모델만큼 안정적으로 유지하지 못할 수 있다고 생각하십시오.',
          },
          {
            q: '시에 가장 좋은 오픈 웨이트 모델은 무엇인가요?',
            a: '시를 따로 채점하는 리더보드를 찾지 못했으므로 메모리 구간별 순위를 따르십시오. 24 GB는 Gemma 4 31B 또는 Qwen3.8-27B, 12 GB는 Gemma 4 12B, 8 GB는 Qwen3.5 9B입니다. 소네트나 하이쿠 같은 엄격한 형식에서는 온도를 0.7–0.85로 낮추고 음절과 압운을 직접 확인하십시오.',
          },
          {
            q: '창작 글쓰기를 위해 LM Studio에는 어떤 모델을 불러와야 하나요?',
            a: '같은 순위가 적용됩니다. LM Studio와 Ollama는 모두 양자화된 GGUF 파일을 실행하므로 LM Studio 전용 모델은 따로 없습니다. LM Studio의 모델 브라우저에서 모델 이름을 검색해 메모리에 들어가는 빌드를 불러오십시오.',
          },
          {
            q: '모델이 이야기의 앞부분을 기억하나요?',
            a: '컨텍스트 창 안에서만 기억합니다. 이 가이드의 주요 추천 모델은 32K~256K 토큰을 제공하지만 컨텍스트가 길수록 메모리를 더 쓰고, 창 밖의 내용은 잊어버립니다. 긴 프로젝트에서는 세션마다 짧은 줄거리 요약과 인물 시트로 시작하십시오.',
          },
          {
            q: '로컬 LLM이 소설 쓰기에서 Claude나 ChatGPT를 대체할 수 있나요?',
            a: '순위표 선두 수준에는 미치지 못합니다. EQ-Bench Creative Writing v3에서 GPT-6 Astra는 2175 Elo, 이 가이드의 24 GB 추천 중 가장 높은 Qwen3.8-27B는 1670입니다. 그래도 24 GB 로컬 모델은 초안용으로 충분할 수 있고 원고가 내 컴퓨터에 남습니다. 샘플링 설정과 탄탄한 시스템 프롬프트로 실사용 격차의 일부를 줄일 수 있습니다.',
          },
          {
            q: '양자화가 창작 글쓰기에서 눈에 띄나요?',
            a: '눈에 띌 수 있습니다. 비트 수가 낮은 빌드는 정밀도를 조금 잃기 때문입니다. 창작 글쓰기에 관한 전용 연구는 인용하지 않습니다. Ollama의 기본 빌드는 4비트이며, 메모리 여유가 있다면 같은 장면에서 더 높은 비트 빌드와 4비트 빌드를 비교해 마음에 드는 쪽을 남기십시오.',
          },
          {
            q: '창작 글쓰기에는 어떤 온도를 써야 하나요?',
            a: '편집 권장 출발점은 산문 0.9–1.1, 간결한 대화나 엄격한 시 형식은 0.7–0.85입니다. 개발사 기본값이 좋은 기준이 됩니다. Google은 Gemma 4에 1.0(top-p 0.95, top-k 64)을, Alibaba는 Qwen3.8에 사고 모드 1.0, 비사고 모드 0.7을 제시합니다. 소설에서는 사고 모드를 끄십시오.',
          },
          {
            q: '로컬 LLM의 출력을 상업적으로 사용할 수 있나요?',
            a: '라이선스에 따라 다릅니다. Gemma 4, Qwen3.8, Mistral Small 3, Hermes 4.3은 Apache 2.0으로 표기되어 있고, Llama 3.3은 자체 Meta Llama 3.3 Community License를 사용하며, Fimbulvetr-11B는 CC BY-NC 4.0(비상업용)입니다. 실제로 사용하는 빌드의 모델 카드에서 라이선스를 확인하십시오. 법률 자문이 아닙니다.',
          },
          {
            q: 'Fimbulvetr와 Midnight-Rose는 아직 쓸 만한가요?',
            a: '문체가 마음에 들 때만 그렇습니다. Fimbulvetr-11B-v2는 비상업 라이선스의 Solar 기반 모델이고 Midnight-Rose-70B는 Llama 2 70B 기반 병합 모델입니다. 둘 다 이 가이드의 2026년 모델보다 앞선 모델이며 창작 벤치마크 점수는 찾지 못했습니다.',
          },
          {
            q: '로컬 모델이 이야기의 앞부분을 잊어버리는 이유는 무엇인가요?',
            a: 'Ollama가 작은 컨텍스트 창으로 시작하기 때문입니다. 문서에 따르면 VRAM 24 GiB 미만은 4K 토큰, 24~48 GiB는 32K, 48 GiB 이상은 256K입니다. 창 밖의 글은 모델에 보이지 않습니다. `OLLAMA_CONTEXT_LENGTH`를 늘리고(메모리가 더 필요합니다) 세션마다 짧은 줄거리 요약과 인물 시트로 시작하십시오.',
          },
          {
            q: '로컬 모델이 같은 표현을 반복하지 않게 하려면 어떻게 하나요?',
            a: '순서대로 확인하십시오. 컨텍스트 창이 프롬프트와 이전 본문을 담을 만큼 큰지, 사고 모드가 꺼져 있는지, 온도가 극단적으로 낮지 않은지입니다. 그래도 반복되면 `repeat_penalty`를 조금씩 올리십시오. Ollama의 Modelfile 참조는 기본값을 1.0(비활성)으로 적고 있습니다. 큰 값은 문장을 왜곡할 수 있으므로 같은 장면으로 전후를 비교하십시오.',
          },
          {
            q: '퇴고와 다시 쓰기에는 어떤 로컬 LLM이 가장 좋은가요?',
            a: '퇴고를 평가하는 창작 글쓰기 리더보드는 찾지 못했으므로 편집 제안입니다. 메모리에 들어가는 범위에서 지시를 잘 따르는 가장 큰 모델, 예를 들어 24 GB에서는 Qwen3.8-27B나 Gemma 4 31B, 12 GB에서는 Gemma 4 12B를 낮은 온도(출발점 0.5–0.7)로 사용하십시오. 바꿀 것과 유지할 것을 알려 주고 변경 사항을 목록으로 요청하십시오. 본인 글 한 쪽으로 시험하십시오.',
          },
          {
            q: '로컬 LLM으로 일본어, 중국어, 한국어 소설을 잘 쓸 수 있나요?',
            a: '지원 언어 범위는 모델 카드마다 다릅니다. Gemma 4는 35개 이상의 언어를 바로 지원(사전 학습은 140개 이상), Qwen3.5 9B는 201개 언어와 방언, Mistral Small 3는 중국어·일본어·한국어를 명시합니다. Llama 3.3은 여덟 개 언어를 나열하지만 이 세 언어는 없습니다. 모델 카드는 지원 범위를 설명할 뿐 문장 품질을 설명하지는 않으며, 영어 이외 산문에 대한 창작 점수는 찾지 못했습니다. 결정하기 전에 본인의 언어로 300단어 안팎의 장면을 시험하십시오.',
          },
          {
            q: '소설 쓰기에 쓸 수 있는 한국어 로컬 LLM이 있나요?',
            a: 'LG의 EXAONE 4.5 33B와 카카오의 Kanana-2 30B-A3B를 시험해 볼 수 있으며, 4비트 파일은 각각 약 20 GB와 18.6 GB입니다. EXAONE 4.5는 비상업용 라이선스라 출력물도 상업적으로 쓸 수 없고, Kanana-2는 자체 Kanana License 조건을 확인해야 합니다. 두 모델의 창작 글쓰기 점수는 이 페이지에서 사용하는 EQ-Bench 자료로 비교하지 못했으므로 본인의 장면으로 직접 시험하십시오.',
          },
          {
            q: '로컬 AI로 쓴 웹소설을 공모전에 낼 수 있나요?',
            a: '공모전마다 다르므로 요강을 먼저 확인하십시오. 예를 들어 [문피아 고객센터 FAQ](https://nhelp.munpia.com/faq?page=2)는 해당 공모전에서 웹소설 본문과 표지에 AI 생성물을 직접 사용하는 것을 허용하지 않으며, 위반하면 심사에서 제외되거나 당선 후에도 취소될 수 있다고 안내합니다(2026-12-18 확인). 로컬에서 생성해도 AI 생성물이라는 점은 같습니다. 일반 연재 규정은 플랫폼의 최신 공지를 확인하십시오.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Ollama 라이브러리: Gemma 4](https://ollama.com/library/gemma4) -- 태그, 다운로드 크기, 컨텍스트 창',
          '[Ollama 라이브러리: Qwen3.8](https://ollama.com/library/qwen3.8) 및 [Qwen3.5](https://ollama.com/library/qwen3.5) -- 태그, 크기, 컨텍스트 창',
          '[Ollama 라이브러리: Mistral Small](https://ollama.com/library/mistral-small) 및 [Llama 3.3](https://ollama.com/library/llama3.3) -- 태그, 크기, 컨텍스트, 라이선스 안내',
          '[Hugging Face: Gemma 4 31B 모델 카드](https://huggingface.co/google/gemma-4-31B-it) 및 [Gemma 4 12B](https://huggingface.co/google/gemma-4-12B-it) -- 라이선스, 컨텍스트 길이, 샘플링 기본값',
          '[Hugging Face: Qwen3.8-27B 모델 카드](https://huggingface.co/Qwen/Qwen3.8-27B) -- 라이선스, 기본 컨텍스트, 권장 샘플링',
          '[Hugging Face: Hermes 4.3 36B](https://huggingface.co/NousResearch/Hermes-4.3-36B) -- 기반 모델, 라이선스, RefusalBench 수치, GGUF 파일',
          '[Hugging Face: Fimbulvetr-11B-v2](https://huggingface.co/Sao10K/Fimbulvetr-11B-v2) 및 [Midnight-Rose-70B](https://huggingface.co/sophosympatheia/Midnight-Rose-70B-v2.0.3) -- 기반 모델과 라이선스',
          '[EQ-Bench Creative Writing v3](https://eqbench.com/creative_writing.html) -- 이 페이지의 모든 창작 글쓰기 점수',
          '[Ollama 문서: thinking](https://docs.ollama.com/capabilities/thinking) -- `think` 매개변수',
          '[Ollama 문서: 컨텍스트 길이](https://docs.ollama.com/context-length) -- VRAM별 기본 컨텍스트와 변경 방법',
          '[Ollama 문서: FAQ](https://docs.ollama.com/faq) -- Flash Attention과 K/V 캐시 양자화',
          '[Ollama 문서: Modelfile](https://docs.ollama.com/modelfile) -- PARAMETER 기본값, SYSTEM, `ollama create`',
          '[Hugging Face: Qwen3.5 9B](https://huggingface.co/Qwen/Qwen3.5-9B), [Mistral Small 3 24B](https://huggingface.co/mistralai/Mistral-Small-24B-Instruct-2501), [Llama 3.3 70B](https://huggingface.co/meta-llama/Llama-3.3-70B-Instruct) 모델 카드 -- 지원 언어와 라이선스',
          '[Hugging Face: EXAONE 4.5 33B 라이선스](https://huggingface.co/LGAI-EXAONE/EXAONE-4.5-33B/blob/main/LICENSE) 및 [Kanana-2 30B-A3B 라이선스](https://huggingface.co/kakaocorp/kanana-2-30b-a3b-instruct-2601/blob/main/LICENSE) -- 상업적 이용 조건(2026-12-18 확인)',
          '[문피아 고객센터 FAQ](https://nhelp.munpia.com/faq?page=2) -- 공모전의 AI 생성물 규정(2026-12-18 확인)',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '글쓰기용 로컬 모델을 고르고 사용할 때의 흔한 실수',
        items: [
          '**일반 벤치마크 순위로 고르기.** 코딩이나 추론 리더보드는 산문 품질에 대해 알려 주는 바가 적습니다. EQ-Bench 같은 창작 목록을 보고 본인의 장면으로 테스트하십시오.',
          '**코딩용 샘플링 사용하기.** 온도 0.2–0.4는 밋밋한 산문이 되기 쉽고, 창작 글쓰기에는 대략 0.9–1.1이 필요합니다(편집 권장 범위).',
          '**사고 모드를 켜 둔 채 쓰기.** 계획 중심의 출력은 조립된 것처럼 읽힐 수 있습니다. 소설에서는 끄십시오.',
          '**컨텍스트 메모리 무시하기.** 19–20 GB 모델은 컨텍스트 창을 늘리면 24 GB 카드에서 여유가 거의 없습니다.',
          '**빈약한 프롬프트.** "이야기를 써라"는 평범한 결과를 냅니다. 시점, 시제, 분량, 인물 시트, 명확한 제약을 더하십시오.',
          '**채팅 창 안에서 고치기.** 생성은 채팅에서, 퇴고는 텍스트 편집기에서 하십시오. 산문을 직접 고쳐야 문체가 내 것으로 남습니다.',
          '**기본 컨텍스트 창을 믿기.** Ollama는 24 GiB 미만 VRAM에서 4K 토큰으로 시작하므로 긴 장면과 인물 시트가 모르는 사이 시야에서 벗어날 수 있습니다. 컨텍스트 길이는 직접 설정하십시오.',
          '**초고와 퇴고에 같은 설정 쓰기.** 온도가 높은 한 번은 아이디어에는 좋지만 문법 수정에는 맞지 않습니다. 수정은 온도를 낮춘 두 번째로 하십시오.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[2026년 최고의 로컬 LLM](/ko/local-llms/best-local-llms) -- 모든 용도의 종합 순위',
          '[로컬 LLM에는 VRAM이 얼마나 필요한가요?](/ko/local-llms/how-much-vram-local-llm) -- 모델과 양자화별 메모리 요구량 계산',
          '[로컬 LLM 파인튜닝 가이드](/ko/local-llms/fine-tuning-local-llms-lora) -- 일반 소비자용 하드웨어에서 LoRA 파인튜닝이 작동하는 방식',
          '[Ollama와 LM Studio 비교](/ko/local-llms/ollama-vs-lm-studio) -- 창작 워크플로에 맞는 도구',
          '[온도와 Top-P 설명](/ko/prompt-engineering/temperature-and-top-p-control-ai-creativity) -- 창작 출력 제어',
          '[창작 글쓰기용 로컬 LLM: 확장 가이드](/ko/power-local-llm/best-local-llm-creative-writing) -- 프런트엔드, 세계관 구축, 저거부 모델을 VRAM 구간별로 설명',
          '[검열 없는 클라우드 AI 글쓰기 도구](/ko/power-local-llm/uncensored-ai-writing-cloud) -- 성인 소설용 호스팅 서비스 5종 비교',
          '[Uncensored Local LLMs for Creative Writing: Ethics, Legality & Best Practices](/ko/power-local-llm/uncensored-local-llm-creative-writing-ethics) -- 거부 동작과 한계',
          '[Ollama 설치 방법](/ko/local-llms/how-to-install-ollama) -- 이 가이드에서 쓰는 실행 환경 설정',
          '[Ollama 명령어 가이드](/ko/local-llms/ollama-command-guide) -- 모델 실행, 목록 확인, 삭제를 위한 기본 명령어',
        ],
      },
    },
  },
};
