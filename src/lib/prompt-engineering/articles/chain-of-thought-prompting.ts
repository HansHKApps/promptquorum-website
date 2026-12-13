// Auto-generated from src/lib/prompt-engineering/content.ts
// Slug: chain-of-thought-prompting
// Generated: 2026-04-26T09:45:32.245Z

import type { Language } from "@/lib/blog/blogContent";

import type { PEArticle } from "@/lib/prompt-engineering/types";

export const article: Partial<Record<Language, PEArticle>> = {
    en: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      theme: 'Techniques',
      heroImage: '/images/chain-of-thought-prompting-overview-hero-en.webp',
      title: 'Chain-of-Thought Prompting: Make AI Show Its Reasoning',
      intro: 'Chain-of-thought prompting is a technique where you explicitly ask the model to show its reasoning steps instead of jumping straight to the final answer. This makes complex decisions easier to audit, debug, and improve over time.',
      leadAnswerBlock: '**Chain-of-thought (CoT) prompting asks an AI model to show its reasoning step by step before giving a final answer.** It improves accuracy on math, logic and multi-step tasks, and matters most on models without a built-in reasoning mode.',
      publishDate: '2026-03-26',
      dateModified: '2026-12-13',
      lastFactChecked: '2026-12-13',
      readTime: '13 min read',
      seoTitle: 'Chain-of-Thought Prompting: Examples and When to Use It',
      metaDescription: 'Chain-of-thought prompting makes a model reason step by step. See worked examples, the research behind it and when built-in reasoning makes it unnecessary.',
      educationalLevel: 'Intermediate',
      primaryTerm: 'Chain-of-Thought Prompting',
      audience: 'Developers, data scientists, and teams building with GPT-6, Claude, Gemini, or local LLMs',
      next_refresh_due: '2027-05-02',
      aboutTopics: ['Chain-of-Thought Prompting', 'Structured Reasoning', 'Prompt Engineering', 'Reasoning Models'],
      toc: [
        { label: 'Key Takeaways', anchor: '#key-takeaways' },
        { label: 'Quick Facts', anchor: '#quick-facts' },
        { label: 'What Is Chain-of-Thought Prompting?', anchor: '#what-is-chain-of-thought' },
        { label: 'Why It Matters', anchor: '#why-it-matters' },
        { label: 'When It Helps (and When It Doesn\'t)', anchor: '#when-it-helps' },
        { label: 'Example: Without vs With CoT', anchor: '#example-without-vs-with' },
        { label: 'Math Example: Revenue Calculation', anchor: '#math-example' },
        { label: 'How to Write Effective Prompts', anchor: '#how-to-write' },
        { label: 'Reasoning Example', anchor: '#reasoning-example' },
        { label: 'Chain-of-Thought in PromptQuorum', anchor: '#in-promptquorum' },
        { label: 'How to Use CoT Prompting', anchor: '#how-to-start' },
        { label: 'CoT vs Built-In Reasoning Models', anchor: '#reasoning-models' },
        { label: 'Chain-of-Thought Variants', anchor: '#cot-variants' },
        { label: 'Model Comparison', anchor: '#model-comparison' },
        { label: 'Related Reading', anchor: '#related-reading' },
        { label: 'FAQ', anchor: '#faq' },
        { label: 'Sources', anchor: '#sources' },
      ],
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        url: 'https://www.promptquorum.com/prompt-engineering/chain-of-thought-prompting',
        inLanguage: 'en',
        headline: 'Chain-of-Thought Prompting: Make AI Show Its Reasoning',
        description: 'What chain-of-thought prompting is, when it helps, and how to structure prompts so models show their reasoning clearly.',
        datePublished: '2026-03-26',
        dateModified: '2026-12-13',
        keywords: ['chain-of-thought prompting', 'step-by-step reasoning', 'prompt engineering', 'reasoning models', 'extended thinking'],
        author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
        about: [
          { '@type': 'Thing', name: 'Chain-of-Thought Prompting', 'sameAs': 'https://www.wikidata.org/wiki/Q135305651' },
          { '@type': 'Thing', name: 'Large Language Models', 'sameAs': 'https://www.wikidata.org/wiki/Q115305900' },
          { '@type': 'Thing', name: 'Reasoning' },
          { '@type': 'Thing', name: 'Structured Output' },
        ],
        'proficiencyLevel': 'Intermediate',
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['.article-intro', '.key-takeaways'],
        },
      },
      sections: {
        tldr: {
          isTldr: true,
          title: 'Key Takeaways',
          items: [
            '**Chain-of-thought prompting asks models to show reasoning steps before giving a final answer**, improving accuracy on math, logic, and multi-step tasks.',
            'Zero-shot CoT ("think step by step") is the simplest option and helps mainly on larger models. Few-shot CoT (with worked examples) is more reliable.',
            'In 2026, reasoning-capable models such as Claude Opus 5.5 and OpenAI\'s reasoning models (for example GPT-6.3 Astra) have **built-in reasoning modes** that usually make prompt-level CoT unnecessary — you typically don\'t need to say "think step by step" on these models.',
            'CoT increases output tokens and therefore cost. Built-in reasoning modes also spend thinking tokens, which Anthropic and OpenAI bill as output tokens.',
            'Use prompt-level CoT on models without a built-in reasoning mode, such as many small and locally run models, for low-cost reasoning. On frontier models, the built-in reasoning mode usually gives higher accuracy on hard tasks than a plain prompt; compare both on your own task.',
            'CoT is most valuable for math, logic, planning, and root-cause analysis. Skip it for simple classification, short answers, and quick copywriting.',
          ]
        },
        quickFacts: {
          title: 'Quick Facts',
          snippets: [
            { type: 'in-one-sentence', text: 'Chain-of-thought prompting asks the model to work through intermediate steps before answering, which improves accuracy on multi-step reasoning at the cost of more tokens and slower responses.' },
            { type: 'in-plain-terms', text: 'It is telling the model to show its work. Made to reason out loud, it can catch some of its own mistakes partway through instead of blurting a confident guess — which is why it helps on maths and logic and adds little for looking up a fact.' },
          ],
          numberedItems: [
            '**Introduced by:** Wei et al. (2022), Google Research (Brain Team) — NeurIPS 2022 paper',
            '**Key result:** Zero-shot CoT ("Let\'s think step by step") raised InstructGPT (text-davinci-002) accuracy on MultiArith from 17.7% to 78.7% (Kojima et al., 2022)',
            '**Trigger phrase:** "Let\'s think step by step" (zero-shot) or worked examples (few-shot)',
            '**2026 evolution:** Built-in reasoning modes (OpenAI GPT-6.3 Astra, Claude adaptive thinking) now automate CoT internally',
            '**Cost impact:** Prompt-level CoT = more output tokens; reasoning modes = separate thinking token budget',
            '**Best models for prompt-level CoT:** Models without a built-in reasoning mode, such as the Llama 4 Scout instruct release and many small local models',
          ]
        },
        whatIsChainOfThought: {
          id: 'what-is-chain-of-thought',
          title: 'What Chain-of-Thought Prompting Is',
          content: [
            '**Chain-of-thought prompting asks the model to reason step by step before giving a final conclusion.** Instead of returning only "the answer," the model writes out intermediate calculations, logical steps, or explanations.',
            'You can trigger this behavior by instructions like "think step by step," "show your reasoning," or by providing worked examples where the reasoning is explicit. The result is a written trace you can read and check, although it does not always reflect how the model actually reached its answer ([Turpin et al., 2023](https://arxiv.org/abs/2305.04388)).',
          ],
        },
        whyItMatters: {
          id: 'why-it-matters',
          title: 'Why Chain-of-Thought Prompting Matters',
          content: [
            '**Chain-of-thought prompting matters because it makes model behavior more transparent on tasks that involve multi-step reasoning.** When you see each step, you can spot misinterpretations, missing assumptions, or arithmetic errors.',
            'This is especially valuable in domains like analytics, planning, and troubleshooting. Instead of a single opaque output, you get a narrative that can be checked, corrected, or reused as documentation.',
          ],
          callouts: [
            {
              type: 'info',
              label: 'Works with local models',
              text: 'Chain-of-thought gains depend on model size: Wei et al. (2022) found that it only helped models of around 100B parameters or more, and that smaller models often wrote fluent but illogical steps. Results vary by model and task, so test local models on your own prompts with [Ollama or LM Studio](https://www.promptquorum.com/local-llms).'
            }
          ],
        },
        whenItHelps: {
          id: 'when-it-helps',
          title: 'When Chain-of-Thought Helps (and When It Doesn\'t)',
          content: [
            '**Chain-of-thought prompting helps most on tasks that naturally break into clear steps, but it is not necessary for every prompt.** It shines wherever the path is as important as the destination.',
            'Chain-of-Thought reasoning is what lets a tool-calling agent stay reliable across multi-step tasks. For a local agent stack that gives a CoT-capable model the ability to query databases and edit files, see [Local AI Agents With MCP](/power-local-llm/local-ai-agents-with-mcp).',
            'Good use cases include:',
          ],
          items: [
            'Math and quantitative reasoning problems.',
            'Multi-step logical puzzles or decision analyses.',
            'Root-cause analysis, incident postmortems, and trade-off discussions.',
            'Planning tasks where the sequence of actions must be explicit.',
          ],
        },
        whenItDoesntHelp: {
          content: [
            'For simple classification, quick copywriting, or short factual answers, chain-of-thought often adds verbosity without much extra value. In sensitive domains, you may also want to keep reasoning internal and show only the final answer to end users.',
          ],
        },
        example: {
          id: 'example-without-vs-with',
          title: 'Example: Without vs With Chain of Thought',
          content: [
            '**The difference becomes clear when you compare a direct-answer prompt with one that explicitly asks for reasoning.** Here is a simple decision example.',
            '**[Bad Prompt]**',
            '"Which project should we prioritize next quarter?"',
            '**[Good Prompt]**',
            '"You are a product operations manager. We have three candidate projects for next quarter. Use chain-of-thought reasoning to decide which project to prioritize. 1) List the decision criteria you will use (for example revenue impact, risk, alignment with strategy). 2) Evaluate each project against these criteria step by step. 3) Make a clear recommendation and justify it in 3–5 sentences. At the end, provide a short final answer starting with `Recommendation:` on a separate line."',
            'In the "good" version, the model explains how it chose its criteria, how each project scores, and then states a recommendation you can challenge or accept.',
          ],
        },
    reasoningExample: {
      id: 'reasoning-example',
      title: 'Chain-of-Thought Reasoning Example: Zero-Shot and Few-Shot',
      content: [
        '**A chain-of-thought reasoning example shows the steps between the question and the answer.** The two prompts below can be copied; the answers are illustrative, not the recorded output of a specific model.',
        '**Zero-shot prompt:** "A room is booked from 9:40 for three sessions of 35 minutes, with a 10-minute break between sessions. When does the last session end? Let\'s think step by step."',
        '**Illustrative answer:** "1) Sessions: 3 × 35 = 105 minutes. 2) Breaks: three sessions have two breaks between them, so 2 × 10 = 20 minutes. 3) Total: 125 minutes, or 2 hours 5 minutes. 4) 9:40 + 2:05 = 11:45. Answer: 11:45."',
        '**Few-shot prompt:** "Q: A shop has 4 boxes of 12 pens and sells 17. How many pens are left? A: 4 × 12 = 48 pens. 48 − 17 = 31. The answer is 31. Q: A warehouse has 6 pallets of 24 cans and ships 50. How many cans are left? A:"',
        '**Illustrative answer:** "6 × 24 = 144 cans. 144 − 50 = 94. The answer is 94."',
      ],
    },
        howToWrite: {
          id: 'how-to-write',
          title: 'How to Write Effective Chain-of-Thought Prompts',
          content: [
            '**To write effective chain-of-thought prompts, you should define the structure of the reasoning and the structure of the final answer.** Vague requests like "explain more" are less reliable than concrete instructions.',
            'A practical pattern is:',
          ],
          items: [
            'Tell the model its role (for example "You are a senior data analyst.").',
            'Specify that it should think step by step or use chain-of-thought.',
            'Define the sections of reasoning you expect (for example assumptions, calculations, comparison, conclusion).',
            'Ask for a short, clearly marked final answer at the end so you can use it quickly.',
          ],
        },
        howtWriteNote: {
          content: [
            'This separates the detailed reasoning from the concise output, which is helpful when you integrate the result into other tools or reports.',
          ],
        },
        inPromptQuorum: {
          id: 'in-promptquorum',
          title: 'Chain-of-Thought Prompting in PromptQuorum',
          content: [
            '**PromptQuorum is a multi-model AI dispatch tool where you can apply chain-of-thought prompting consistently across different models.** You write one structured chain-of-thought prompt and send it to several providers in parallel.',
            'In PromptQuorum, you can:',
          ],
          items: [
            'Combine chain-of-thought instructions with reasoning-focused frameworks such as TRACE or APE so that thinking steps are explicitly labeled.',
            'Compare how different models handle the same reasoning task and inspect their step-by-step traces side by side.',
            'Save chain-of-thought prompts as templates for recurring analyses, incident reviews, or strategic decisions.',
          ],
        },
        inPromptQuorumClosing: {
          content: [
            'This turns chain-of-thought prompting from a one-off trick into a repeatable part of your decision-making process.',
          ],
        },

        howToStart: {
          id: 'how-to-start',
          title: 'How to Use Chain-of-Thought (CoT) Prompting',
          numberedItems: [
            '**For logic, reasoning, or debugging tasks, ask the model to \'think step by step\' before answering.** Instead of \'What is the bug?\', ask \'Trace the execution step by step, then identify the bug.\'',
            '**Provide a worked example showing step-by-step reasoning.** Don\'t just describe it—show the model what step-by-step reasoning looks like. Example: \'First, I check the function signature... Then, I trace the first call with input X...\'',
            '**Use explicit prompts like \'Let\'s think step by step\' or \'First, identify... Then...\'** These trigger more deliberate reasoning in the model.',
            '**For complex problems, ask the model to trace intermediate outputs.** Example: \'Trace the execution of this function for input [5]. Show the value of each variable after each line.\'',
            '**Combine CoT with verifiable outputs: ask the model to show its work so you can audit it.** \'Explain your reasoning at each step. If you make a mistake, I should be able to spot it from your shown work.\'',
          ],
        },
        mathExample: {
          id: 'math-example',
          title: 'Math Example: Revenue Calculation',
          content: [
            '**Without CoT, a model might give a single final answer. With CoT, the model shows calculations step by step.**',
            '**Without CoT:**',
            '"A customer buys 50 units at $15 each, but gets a 10% discount. What do they pay?"',
            'Model: "$675"',
            '**With CoT:**',
            '"A customer buys 50 units at $15 each, but gets a 10% discount. Work through this step by step: 1) Calculate the subtotal. 2) Calculate the discount amount. 3) Subtract the discount from the subtotal to get the final price."',
            'Model: "1) Subtotal = 50 × $15 = $750. 2) Discount = 10% of $750 = $75. 3) Final price = $750 − $75 = $675."',
            'Both give the same answer, but the CoT version lets you see the math and catch errors (e.g., if someone miscalculates 10% of $750).',
          ],
        },
        reasoningModels: {
          id: 'reasoning-models',
          title: 'CoT vs Built-In Reasoning Models (2026)',
          content: [
            '**In 2026, reasoning-capable models—Claude Opus 5.5, OpenAI\'s reasoning models (for example GPT-6.3 Astra) and Gemini 4 Carbon—have built-in reasoning modes that internalize chain-of-thought automatically.** You usually do not need to add "think step by step" instructions on these models.',
            '**When to use prompt-level CoT:** Models without a built-in reasoning mode (for example the Llama 4 Scout instruct release), local LLMs, models where thinking is switched off or set to a low effort, or when you want to avoid the extra cost of thinking tokens.',
            '**When to use built-in reasoning modes:** Hard tasks on frontier models, where the built-in mode usually beats a plain prompt (compare both on your own task), math-heavy tasks, complex analysis. Claude and OpenAI bill reasoning (thinking) tokens as output tokens, so cost grows with how long the model thinks. Test your CoT prompts in [Anthropic\'s Console](https://platform.claude.com/) or [OpenAI\'s Playground](https://platform.openai.com/playground) before deploying to production.',
          ],
          columns: ['Approach', 'Best For', 'Cost', 'Transparency', 'Models'],
          rows: [
            { 'Approach': 'Prompt-level CoT ("think step by step")', 'Best For': 'Small models, local LLMs, cost-sensitive tasks', 'Cost': 'Increases output tokens', 'Transparency': 'Full: visible steps in output', 'Models': 'Llama 4 Scout instruct, small local models' },
            { 'Approach': 'Claude adaptive thinking (Opus 5.5, Sonnet 5.5)', 'Best For': 'Complex analysis', 'Cost': 'Thinking tokens billed as output tokens', 'Transparency': 'Summaries on request via API', 'Models': 'Claude Opus 5.5, Claude Sonnet 5.5' },
            { 'Approach': 'OpenAI GPT-6.3 Astra', 'Best For': 'Hardest problems (math, coding, competition)', 'Cost': 'Reasoning tokens billed as output tokens', 'Transparency': 'Raw reasoning hidden; summaries available', 'Models': 'OpenAI GPT-6.3 Astra' },
            { 'Approach': 'Gemini 4 Carbon', 'Best For': 'Google Cloud integration, Gemini ecosystem', 'Cost': 'Thinking tokens billed as output tokens', 'Transparency': 'thinking_level parameter (LOW, MEDIUM, HIGH)', 'Models': 'Gemini 4 Carbon' },
            { 'Approach': 'DeepSeek-V4-Pro', 'Best For': 'Open-weights option, self-hosted reasoning', 'Cost': 'Open weights (MIT); hardware or API costs', 'Transparency': 'Reasoning text returned with the answer', 'Models': 'DeepSeek-V4-Pro' },
          ],
          callouts: [
            {
              type: 'tip',
              label: 'Pro Tip',
              text: 'If you\'re building for cost, use prompt-level CoT on smaller models. If you\'re building for accuracy on hard problems, use GPT-6.3 Astra or Claude adaptive thinking and let the model handle reasoning internally.'
            }
          ],
        },
        cotVariants: {
          id: 'cot-variants',
          title: 'Chain-of-Thought Variants and Extensions',
          content: [
            '**Beyond the basic "think step by step" pattern, researchers have developed several CoT variants, each optimized for different problem types.**',
          ],
          items: [
            '**Zero-shot CoT (Kojima et al., 2022):** Add "Let\'s think step by step" with no examples. Helps mainly on larger models and is the simplest to implement. In the paper it raised InstructGPT (text-davinci-002) accuracy on MultiArith from 17.7% to 78.7% and on GSM8K from 10.4% to 40.7%.',
            '**Few-shot CoT (Wei et al., 2022):** Show a few worked examples where the reasoning is explicit, then ask the model to apply the same pattern to a new problem. More reliable than zero-shot but requires writing examples by hand. With eight exemplars, a 540B-parameter model set a new state of the art on the GSM8K math benchmark, ahead of fine-tuned GPT-3 with a verifier.',
            '**Automatic CoT (Zhang et al., 2022):** Generates the worked examples itself by sampling diverse questions and answering them with the zero-shot cue. On ten reasoning benchmarks with GPT-3 it matched or exceeded hand-written demonstrations.',
            '**[Self-consistency](/prompt-engineering/self-consistency-prompting) (Wang et al., 2023):** Sample several independent CoT reasoning paths, then take a majority vote on the final answer. The paper reports gains over standard CoT of +17.9% on GSM8K, +11.0% on SVAMP, +12.2% on AQuA, +6.4% on StrategyQA and +3.9% on ARC-Challenge.',
            '**[Tree of Thoughts](/prompt-engineering/tree-of-thought-and-react) (Yao et al., 2023):** Instead of one linear chain, explore several reasoning branches and prune poor ones. On the Game of 24 task, GPT-4 with CoT prompting solved 4% of tasks, versus 74% with Tree of Thoughts. Use it for planning, search and puzzle-style problems.',
            '**[ReAct](/prompt-engineering/tree-of-thought-and-react) (Yao et al., 2023):** Interleave reasoning with external actions (call APIs, search databases, run code) and feed the results into the next reasoning step. Best for real-world tasks that need live data or verification.',
          ],
        },
        modelComparison: {
          id: 'model-comparison',
          title: 'Model Comparison: How Models Handle CoT Prompting (2026)',
          columns: ['Model', 'Prompt-Level CoT', 'Built-In Reasoning', 'Best Use Case', 'Cost (approx.)'],
          rows: [
            { 'Model': 'Claude Opus 5.5', 'Prompt-Level CoT': 'Usually not needed', 'Built-In Reasoning': 'Adaptive thinking', 'Best Use Case': 'Deep analysis', 'Cost (approx.)': 'Higher (input + output + thinking tokens)' },
            { 'Model': 'Claude Sonnet 5.5', 'Prompt-Level CoT': 'Usually not needed', 'Built-In Reasoning': 'Adaptive thinking', 'Best Use Case': 'Balanced accuracy/cost', 'Cost (approx.)': 'Medium' },
            { 'Model': 'Claude Haiku 5.5', 'Prompt-Level CoT': 'Usually not needed', 'Built-In Reasoning': 'Adaptive thinking', 'Best Use Case': 'Fast, cost-effective reasoning', 'Cost (approx.)': 'Low' },
            { 'Model': 'OpenAI GPT-6.3 Astra', 'Prompt-Level CoT': 'Usually not needed', 'Built-In Reasoning': 'Effort levels (low, medium, high, xhigh, max)', 'Best Use Case': 'Competition-level problems', 'Cost (approx.)': 'Reasoning tokens billed as output (see pricing)' },
            { 'Model': 'GPT-6 Luna', 'Prompt-Level CoT': 'Optional', 'Built-In Reasoning': 'Adjustable reasoning effort', 'Best Use Case': 'Budget-conscious deployment', 'Cost (approx.)': 'Efficiency-focused (see pricing)' },
            { 'Model': 'Gemini 4 Carbon', 'Prompt-Level CoT': 'Works', 'Built-In Reasoning': 'Thinking levels (thinking_level param)', 'Best Use Case': 'Google Cloud integration', 'Cost (approx.)': '$4 / $20 per 1M tokens (in / out)' },
            { 'Model': 'Gemini Flash', 'Prompt-Level CoT': 'Optional', 'Built-In Reasoning': 'Adjustable thinking levels', 'Best Use Case': 'Fast responses', 'Cost (approx.)': 'Low' },
            { 'Model': 'DeepSeek-V4-Pro', 'Prompt-Level CoT': 'Usually not needed', 'Built-In Reasoning': 'Thinking mode returns reasoning text', 'Best Use Case': 'Open-weights, self-hosted', 'Cost (approx.)': 'MIT-licensed weights; hardware costs apply' },
            { 'Model': 'Llama 4', 'Prompt-Level CoT': 'Recommended', 'Built-In Reasoning': 'None in the base instruct releases', 'Best Use Case': 'Local deployment, privacy', 'Cost (approx.)': 'Self-hosted (compute-dependent)' },
          ],
        },
        relatedReading: {
          title: 'Related Reading',
          items: [
            '[What Is Prompt Engineering? A Complete Guide 2026](/prompt-engineering/what-is-prompt-engineering)',
            '[Structured Output & JSON Schema Prompting](/prompt-engineering/structured-output-and-json-mode)',
            '[AI Hallucinations: Why AI Makes Things Up](/prompt-engineering/ai-hallucinations-why-ai-makes-things-up)',
            '[Constrained Prompting: Limit Model Outputs](/prompt-engineering/constrained-prompting)',
            '[How to Build a Multi-Model Dispatch System](/prompt-engineering/multi-model-prompt-testing-workflows)',
            '[Prompt Testing & Evaluation Framework](/prompt-engineering/best-prompt-testing-evaluation-tools)',
            '[Prompt Chaining: Break Big Tasks Into Steps](/prompt-engineering/prompt-chaining)',
            '[Zero-Shot vs. Few-Shot Prompting](/prompt-engineering/zero-shot-vs-few-shot)',
            '[Self-Consistency Prompting](/prompt-engineering/self-consistency-prompting)',
            '[Tree of Thought & ReAct](/prompt-engineering/tree-of-thought-and-react)',
          ],
        },
        faqSection: {
          id: 'faq',
          title: 'Frequently Asked Questions',
          faqs: [
            {
              q: 'Does chain-of-thought work on all models?',
              a: 'Not equally well. Wei et al. (2022) found that chain-of-thought prompting only gave gains with models of around 100B parameters or more, and that smaller models often wrote fluent but illogical steps. Results vary by model and task, so test small or local models on your own prompts. On frontier models with built-in reasoning (Claude Opus 5.5, GPT-6.3 Astra), the built-in mode often makes prompt-level CoT unnecessary.'
            },
            {
              q: 'Does chain-of-thought increase cost?',
              a: 'Yes. Prompt-level CoT increases output tokens because the model writes out its reasoning before the final answer. Built-in reasoning modes (Claude adaptive thinking, OpenAI GPT-6.3 Astra) also spend thinking tokens, which Anthropic and OpenAI bill as output tokens. Test both on your use case to compare cost against accuracy.'
            },
            {
              q: 'When should I use few-shot CoT instead of zero-shot?',
              a: 'Use zero-shot CoT first—it\'s the simpler option. Move to few-shot (typically 2–5 examples) if zero-shot is unreliable or if your domain requires specific reasoning patterns (e.g., financial analysis with standard line-item structure).'
            },
            {
              q: 'Can I combine chain-of-thought with structured output (JSON)?',
              a: 'Yes. You can ask the model to show its reasoning in plain text first, then output a JSON object with the final answer. Combine instructions: "Think step by step. Then output your result as valid JSON."'
            },
            {
              q: 'What\'s the difference between chain-of-thought and tree-of-thought?',
              a: 'Chain-of-thought is a linear sequence: step 1 → step 2 → ... → conclusion. Tree-of-thought explores multiple branches (alternative reasoning paths) and prunes weaker ones before arriving at the answer. Tree-of-thought can help on harder search-style problems but costs more (requires multiple model calls).'
            },
            {
              q: 'Does OpenAI GPT-6.3 Astra require chain-of-thought prompting?',
              a: 'Usually not. OpenAI\'s reasoning models, such as GPT-6.3 Astra, have built-in reasoning that activates automatically. You typically do not need to add "think step by step" instructions. Just give GPT-6.3 Astra the problem and set the effort level (low/medium/high/xhigh/max) to control how much reasoning budget to spend.'
            },
            {
              q: 'Can I audit the reasoning of built-in reasoning models?',
              a: 'Yes, but it depends on the model. On Claude 5 models, the thinking text is hidden by default; you can request a summary through the API. OpenAI does not expose raw reasoning tokens and offers summaries instead. For reasoning you can read in the output, use prompt-level CoT or an open model that streams its reasoning, such as DeepSeek-V4-Pro. Written reasoning is a useful check, but it is not proof of how the model actually arrived at its answer.'
            },
            {
              q: 'Is chain-of-thought prompting suitable for real-time applications?',
              a: 'Prompt-level CoT adds latency (more output tokens = slower generation). For real-time use cases, either use smaller models with minimal reasoning, or use stream endpoints to show tokens as they arrive. Built-in reasoning modes may add even more latency; benchmark your specific use case.'
            },
            {
              q: 'What is the difference between chain-of-thought and prompt chaining?',
              a: 'Chain-of-thought asks one model to reason step by step inside a single prompt. Prompt chaining splits a task into several separate prompts, where each output feeds the next prompt. You can combine them: use chain-of-thought inside one step of a chain when that step needs multi-step reasoning.'
            },
        {
          q: 'What is chain-of-thought (CoT) prompting?',
          a: 'Chain-of-thought (CoT) prompting asks a language model to write out intermediate reasoning steps before its final answer. Google researchers (Wei et al., 2022) described the method with worked examples in the prompt (few-shot CoT). Kojima et al. (2022) showed that a cue such as "Let\'s think step by step" also works without examples (zero-shot CoT).'
        },
        {
          q: 'Does zero-shot CoT always produce short answers?',
          a: 'No. A cue such as "Let\'s think step by step" makes the model write out its reasoning, so the output usually gets longer. Kojima et al. (2022) used a second prompt to extract the short final answer from that reasoning. If you want the result at a glance, ask for a last line that starts with "Answer:".'
        },
          ],
        },
        sources: {
          id: 'sources',
          title: 'Sources & Further Reading',
          items: [
            'Wei, J., Wang, X., Schuurmans, D., Bosma, M., Ichter, B., Xia, F., Chi, E., Le, Q., & Zhou, D. (2022). "Chain-of-Thought Prompting Elicits Reasoning in Large Language Models." NeurIPS 2022. [arXiv:2201.11903](https://arxiv.org/abs/2201.11903)',
            'Kojima, T., Gu, S. S., Reid, M., Matsuo, Y., & Iwasawa, Y. (2022). "Large Language Models are Zero-Shot Reasoners." NeurIPS 2022. [arXiv:2205.11916](https://arxiv.org/abs/2205.11916)',
            'Wang, X., Wei, J., Schuurmans, D., et al. (2023). "Self-Consistency Improves Chain of Thought Reasoning in Language Models." ICLR 2023. [arXiv:2203.11171](https://arxiv.org/abs/2203.11171)',
            'Zhang, Z., Zhang, A., Li, M., & Smola, A. (2022). "Automatic Chain of Thought Prompting in Large Language Models." arXiv preprint. [arXiv:2210.03493](https://arxiv.org/abs/2210.03493)',
            'Yao, S., Yu, D., Zhao, J., et al. (2023). "Tree of Thoughts: Deliberate Problem Solving with Large Language Models." NeurIPS 2023. [arXiv:2305.10601](https://arxiv.org/abs/2305.10601)',
            'Yao, S., Zhao, J., Yu, D., et al. (2023). "ReAct: Synergizing Reasoning and Acting in Language Models." ICLR 2023. [arXiv:2210.03629](https://arxiv.org/abs/2210.03629)',
            'Turpin, M., Michael, J., Perez, E., & Bowman, S. R. (2023). "Language Models Don\'t Always Say What They Think: Unfaithful Explanations in Chain-of-Thought Prompting." NeurIPS 2023. [arXiv:2305.04388](https://arxiv.org/abs/2305.04388)',
            'Anthropic. Claude API documentation: [Thinking](https://platform.claude.com/docs/en/build-with-claude/thinking) and [Extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking).',
            'OpenAI. API documentation: [Reasoning models](https://developers.openai.com/api/docs/guides/reasoning).',
            'Google. [Gemini API: Thinking](https://aistudio.google.com/docs/thinking).',
            'DeepSeek. [DeepSeek API: Thinking Mode](https://api-docs.deepseek.com/guides/thinking_mode).',
            'OpenAI. [OpenAI API: Models](https://developers.openai.com/api/docs/models).',
          ],
        },
      },
      faqSchema: {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Does chain-of-thought work on all models?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Not equally well. Wei et al. (2022) found that chain-of-thought prompting only gave gains with models of around 100B parameters or more, and that smaller models often wrote fluent but illogical steps. Results vary by model and task, so test small or local models on your own prompts. On frontier models with built-in reasoning (Claude Opus 5.5, GPT-6.3 Astra), the built-in mode often makes prompt-level CoT unnecessary.'
            }
          },
          {
            '@type': 'Question',
            name: 'Does chain-of-thought increase cost?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Prompt-level CoT increases output tokens because the model writes out its reasoning before the final answer. Built-in reasoning modes (Claude adaptive thinking, OpenAI GPT-6.3 Astra) also spend thinking tokens, which Anthropic and OpenAI bill as output tokens. Test both on your use case to compare cost against accuracy.'
            }
          },
          {
            '@type': 'Question',
            name: 'When should I use few-shot CoT instead of zero-shot?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Use zero-shot CoT first—it\'s the simpler option. Move to few-shot (typically 2–5 examples) if zero-shot is unreliable or if your domain requires specific reasoning patterns (e.g., financial analysis with standard line-item structure).'
            }
          },
          {
            '@type': 'Question',
            name: 'Can I combine chain-of-thought with structured output (JSON)?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. You can ask the model to show its reasoning in plain text first, then output a JSON object with the final answer. Combine instructions: "Think step by step. Then output your result as valid JSON."'
            }
          },
          {
            '@type': 'Question',
            name: 'What\'s the difference between chain-of-thought and tree-of-thought?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Chain-of-thought is a linear sequence: step 1 → step 2 → ... → conclusion. Tree-of-thought explores multiple branches (alternative reasoning paths) and prunes weaker ones before arriving at the answer. Tree-of-thought can help on harder search-style problems but costs more (requires multiple model calls).'
            }
          },
          {
            '@type': 'Question',
            name: 'Does OpenAI GPT-6.3 Astra require chain-of-thought prompting?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Usually not. OpenAI\'s reasoning models, such as GPT-6.3 Astra, have built-in reasoning that activates automatically. You typically do not need to add "think step by step" instructions. Just give GPT-6.3 Astra the problem and set the effort level (low/medium/high/xhigh/max) to control how much reasoning budget to spend.'
            }
          },
          {
            '@type': 'Question',
            name: 'Can I audit the reasoning of built-in reasoning models?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes, but it depends on the model. On Claude 5 models, the thinking text is hidden by default; you can request a summary through the API. OpenAI does not expose raw reasoning tokens and offers summaries instead. For reasoning you can read in the output, use prompt-level CoT or an open model that streams its reasoning, such as DeepSeek-V4-Pro. Written reasoning is a useful check, but it is not proof of how the model actually arrived at its answer.'
            }
          },
          {
            '@type': 'Question',
            name: 'Is chain-of-thought prompting suitable for real-time applications?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Prompt-level CoT adds latency (more output tokens = slower generation). For real-time use cases, either use smaller models with minimal reasoning, or use stream endpoints to show tokens as they arrive. Built-in reasoning modes may add even more latency; benchmark your specific use case.'
            }
          },
          {
            '@type': 'Question',
            name: 'What is the difference between chain-of-thought and prompt chaining?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Chain-of-thought asks one model to reason step by step inside a single prompt. Prompt chaining splits a task into several separate prompts, where each output feeds the next prompt. You can combine them: use chain-of-thought inside one step of a chain when that step needs multi-step reasoning.'
            }
          },
      {
        '@type': 'Question',
        name: 'What is chain-of-thought (CoT) prompting?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Chain-of-thought (CoT) prompting asks a language model to write out intermediate reasoning steps before its final answer. Google researchers (Wei et al., 2022) described the method with worked examples in the prompt (few-shot CoT). Kojima et al. (2022) showed that a cue such as "Let\'s think step by step" also works without examples (zero-shot CoT).'
        }
      },
      {
        '@type': 'Question',
        name: 'Does zero-shot CoT always produce short answers?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'No. A cue such as "Let\'s think step by step" makes the model write out its reasoning, so the output usually gets longer. Kojima et al. (2022) used a second prompt to extract the short final answer from that reasoning. If you want the result at a glance, ask for a last line that starts with "Answer:".'
        }
      },
        ]
      },
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'Chain-of-Thought Variants',
        numberOfItems: 6,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Zero-shot CoT',
            description: 'Add "Let\'s think step by step" with no examples. Raised InstructGPT accuracy on MultiArith from 17.7% to 78.7% (Kojima et al., 2022).'
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Few-shot CoT',
            description: 'Show worked examples with explicit reasoning, then apply to a new problem. Set a new state of the art on GSM8K with a 540B model (Wei et al., 2022).'
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Automatic CoT',
            description: 'Generates the worked examples itself from diverse sampled questions. Matched or exceeded hand-written demonstrations on ten benchmarks (Zhang et al., 2022).'
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: 'Self-consistency',
            description: 'Sample several reasoning paths, take a majority vote. Reported gains of +17.9% on GSM8K over standard CoT (Wang et al., 2023).'
          },
          {
            '@type': 'ListItem',
            position: 5,
            name: 'Tree of Thoughts',
            description: 'Explore several reasoning branches and prune poor ones. Solved 74% of Game of 24 tasks versus 4% for GPT-4 with CoT (Yao et al., 2023).'
          },
          {
            '@type': 'ListItem',
            position: 6,
            name: 'ReAct',
            description: 'Interleave reasoning with external actions such as API calls, searches or code execution. Best for tasks needing live data or verification.'
          },
        ]
      },
    },
    de: {
      designSkin: 'hub',
  freshness_tier: 'semi_annual',
  theme: 'Techniques',
      heroImage: '/images/chain-of-thought-prompting-overview-hero-de.webp',
  title: 'Chain-of-Thought Prompting: Lassen Sie die KI ihr Denken zeigen',
  intro: 'Chain-of-Thought Prompting ist eine Technik, bei der Sie die KI explizit auffordern, ihre Denkschritte zu zeigen, statt direkt zur Antwort zu springen. Dies macht komplexe Entscheidungen leichter nachvollziehbar, debugbar und im Laufe der Zeit verbesserbar.',
  leadAnswerBlock: '**Chain-of-Thought (CoT) Prompting fordert ein KI-Modell auf, seine Überlegungen Schritt für Schritt zu zeigen, bevor es die Antwort gibt.** Es verbessert die Genauigkeit bei Mathematik, Logik und mehrstufigen Aufgaben und ist vor allem bei Modellen ohne integrierten Reasoning-Modus nützlich.',
  publishDate: '2026-03-26',
  dateModified: '2026-12-13',
  lastFactChecked: '2026-12-13',
  readTime: '13 Min. Lesezeit',
  seoTitle: 'Chain-of-Thought (Gedankenkette) Prompting: Beispiele',
  metaDescription: 'Chain-of-Thought Prompting lässt ein Modell Schritt für Schritt denken. Mit Beispielen, Studienlage und Hinweisen, wann integriertes Reasoning es ersetzt.',
  educationalLevel: 'Intermediate',
  primaryTerm: 'Chain-of-Thought Prompting',
  audience: 'Entwickler, Datenwissenschaftler und Teams, die mit GPT-6, Claude, Gemini oder lokalen LLMs arbeiten',
  next_refresh_due: '2027-05-02',
  aboutTopics: ['Chain-of-Thought Prompting', 'Strukturiertes Denken', 'Prompt Engineering', 'Reasoning Models'],
  toc: [
    { label: 'Zusammenfassung', anchor: '#zusammenfassung' },
    { label: 'Warum es wichtig ist', anchor: '#warum-wichtig' },
    { label: 'Mathe-Beispiel: Umsatzberechnung', anchor: '#mathe-beispiel' },
    { label: 'Reasoning-Beispiel', anchor: '#reasoning-example' },
    { label: 'Chain-of-Thought in PromptQuorum', anchor: '#in-promptquorum' },
    { label: 'CoT vs. integrierte Reasoning-Modelle', anchor: '#reasoning-modelle' },
    { label: 'Chain-of-Thought Varianten', anchor: '#cot-varianten' },
    { label: 'Modellvergleich', anchor: '#modellvergleich' },
    { label: 'Weiterführende Literatur', anchor: '#literatur' },
    { label: 'FAQ', anchor: '#faq' },
    { label: 'Quellen', anchor: '#quellen' },
  ],
  schema: {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    url: 'https://www.promptquorum.com/de/prompt-engineering/chain-of-thought-prompting',
    inLanguage: 'de',
    headline: 'Chain-of-Thought Prompting: Lassen Sie die KI ihr Denken zeigen',
    description: 'Was Chain-of-Thought Prompting ist, wann es hilft und wie Sie Prompts strukturieren, damit Modelle ihr Denken klar darstellen.',
    datePublished: '2026-03-26',
    dateModified: '2026-12-13',
    keywords: ['Chain-of-Thought Prompting', 'Schrittweise Argumentation', 'Prompt Engineering', 'Reasoning Modelle', 'Extended Thinking'],
    author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
    publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
    about: [
      { '@type': 'Thing', name: 'Chain-of-Thought Prompting' },
      { '@type': 'Thing', name: 'Sprachmodelle' },
      { '@type': 'Thing', name: 'Denken' },
      { '@type': 'Thing', name: 'Strukturierte Ausgabe' },
    ],
    'proficiencyLevel': 'Intermediate',
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['.article-intro', '.key-takeaways'],
    },
  },
  sections: {
    tldr: {
      isTldr: true,
      title: 'Zusammenfassung',
      items: [
        '**Chain-of-Thought Prompting fordert Modelle auf, ihre Denkschritte vor der abschließenden Antwort zu zeigen**, verbessert die Genauigkeit bei Mathe-, Logik- und mehrstufigen Aufgaben.',
        'Zero-shot CoT („denk Schritt für Schritt") ist die einfachste Variante und hilft vor allem bei größeren Modellen. Few-shot CoT (mit Beispielen) ist zuverlässiger.',
        '2026 haben Reasoning-fähige Modelle wie Claude Opus 5.5 und die Reasoning-Modelle von OpenAI (zum Beispiel GPT-6.3 Astra) **integrierte Thinking-Modi**, die Prompt-Level CoT meist überflüssig machen – Sie müssen bei diesen Modellen in der Regel nicht „denk Schritt für Schritt" sagen.',
        'CoT erhöht die Ausgabe-Tokens und damit die Kosten. Integrierte Reasoning-Modi verbrauchen zusätzlich Denk-Tokens, die Anthropic und OpenAI wie Ausgabe-Tokens abrechnen.',
        'Nutzen Sie Prompt-Level CoT bei Modellen ohne integrierten Reasoning-Modus, etwa vielen kleinen und lokal betriebenen Modellen, für günstiges Reasoning. Bei Frontier-Modellen liefert der integrierte Reasoning-Modus bei schwierigen Aufgaben meist höhere Genauigkeit als ein einfacher Prompt; vergleichen Sie beides an Ihrer eigenen Aufgabe.',
        'CoT ist wertvoll für Mathe, Logik, Planung und Ursachenanalyse. Überspringen Sie es bei einfacher Klassifizierung, kurzen Antworten und schneller Werbetexterstellung.',
      ]
    },
    quickFacts: {
      title: 'Schnellübersicht',
      snippets: [
        { type: 'in-one-sentence', text: 'Chain-of-Thought-Prompting fordert das Modell auf, vor der Antwort Zwischenschritte auszuführen, was die Genauigkeit bei mehrstufigem Denken erhöht — auf Kosten von mehr Tokens und langsameren Antworten.' },
        { type: 'in-plain-terms', text: 'Sie fordern das Modell auf, den Rechenweg zu zeigen. Wer laut denkt, bemerkt manche Fehler unterwegs, statt eine selbstbewusste Vermutung herauszuschießen. Deshalb hilft es bei Mathematik und Logik — und bringt wenig, wenn nur ein Fakt nachzuschlagen ist.' },
      ],
      numberedItems: [
        '**Eingeführt von:** Wei et al. (2022), Google Research (Brain Team) — Paper auf der NeurIPS 2022',
        '**Kernergebnis:** Zero-Shot CoT ("Let\'s think step by step") steigerte die Genauigkeit von InstructGPT (text-davinci-002) bei MultiArith von 17,7 % auf 78,7 % (Kojima et al., 2022)',
        '**Auslösephrase:** „Denken wir Schritt für Schritt" (Zero-shot) oder Beispiele (Few-shot)',
        '**Entwicklung 2026:** Integrierte Reasoning-Modi (OpenAI GPT-6.3 Astra, Claude Adaptive Thinking) automatisieren CoT intern',
        '**Kostenfolge:** Prompt-Level CoT = mehr Output-Token; Thinking-Modi = separates Thinking-Token-Budget',
        '**Am besten für Prompt-Level CoT:** Modelle ohne integrierten Reasoning-Modus, etwa die Instruct-Version von Llama 4 Scout und viele kleine lokale Modelle',
      ]
    },
    whatIsChainOfThought: {
      title: 'Was Chain-of-Thought Prompting ist',
      content: [
        '**Chain-of-Thought Prompting fordert das Modell auf, Schritt für Schritt zu argumentieren, bevor es zu einer abschließenden Schlussfolgerung kommt.** Anstatt nur „die Antwort" zu geben, schreibt das Modell Zwischenberechnungen, logische Schritte oder Erklärungen auf.',
        'Sie können dieses Verhalten durch Anweisungen wie „Denk Schritt für Schritt", „Zeig dein Denken" oder durch Beispiele auslösen, in denen die Argumentation explizit ist. Das Ergebnis ist ein schriftlicher Denkweg, den Sie lesen und prüfen können. Er spiegelt allerdings nicht immer wider, wie das Modell tatsächlich zu seiner Antwort gekommen ist ([Turpin et al., 2023](https://arxiv.org/abs/2305.04388)).',
      ],
    },
    whyItMatters: {
      id: 'warum-wichtig',
      title: 'Warum Chain-of-Thought Prompting wichtig ist',
      content: [
        '**Chain-of-Thought Prompting ist wichtig, weil es das Verhalten von Modellen bei mehrstufigen Denkaufgaben transparenter macht.** Wenn Sie jeden Schritt sehen, können Sie Missinterpretationen, fehlende Annahmen oder Rechenfehler erkennen.',
        'Dies ist besonders wertvoll in Bereichen wie Analytik, Planung und Fehlerbehebung. Statt einer einzigen undurchsichtigen Ausgabe erhalten Sie eine Erzählung, die überprüft, korrigiert oder als Dokumentation wiederverwendet werden kann.',
      ],
      callouts: [
        {
          type: 'info',
          label: 'Funktioniert mit lokalen Modellen',
          text: 'Der Nutzen von Chain-of-Thought hängt von der Modellgröße ab: Wei et al. (2022) stellten fest, dass es nur bei Modellen ab etwa 100 Mrd. Parametern half und kleinere Modelle oft flüssige, aber unlogische Schritte schrieben. Die Ergebnisse variieren je nach Modell und Aufgabe. Testen Sie lokale Modelle daher mit eigenen Prompts, zum Beispiel mit [Ollama oder LM Studio](https://www.promptquorum.com/local-llms).'
        }
      ],
    },
    whenItHelps: {
      title: 'Wann Chain-of-Thought hilft (und wann nicht)',
      content: [
        '**Chain-of-Thought Prompting hilft am meisten bei Aufgaben, die sich natürlicherweise in klare Schritte unterteilen lassen, ist aber nicht für jeden Prompt notwendig.** Es glänzt überall dort, wo der Weg genauso wichtig ist wie das Ziel.',
        'Chain-of-Thought-Reasoning ist es, was einen Tool-Calling-Agenten über mehrstufige Aufgaben hinweg zuverlässig macht. Für einen lokalen Agenten-Stack, der einem CoT-fähigen Modell den Zugriff auf Datenbanken und Dateien gibt, siehe [Lokale KI-Agenten mit MCP](/de/power-local-llm/local-ai-agents-with-mcp).',
        'Gute Anwendungsfälle sind:',
      ],
      items: [
        'Mathematische und quantitative Denkaufgaben.',
        'Mehrstufige logische Rätsel oder Entscheidungsanalysen.',
        'Ursachenanalyse, Incident Postmortems und Diskussionen über Kompromisse.',
        'Planungsaufgaben, bei denen die Abfolge der Aktionen explizit sein muss.',
      ],
    },
    whenItDoesntHelp: {
      content: [
        'Bei einfacher Klassifizierung, schneller Werbetexterstellung oder kurzen faktischen Antworten führt Chain-of-Thought oft zu unnötiger Ausführlichkeit ohne großen zusätzlichen Nutzen. In sensiblen Bereichen möchten Sie möglicherweise auch das Denken intern behalten und nur die endgültige Antwort für Endbenutzer zeigen.',
      ],
    },
    example: {
      title: 'Beispiel für Chain-of-Thought-Reasoning: ohne und mit CoT',
      content: [
        '**Der Unterschied wird deutlich, wenn Sie einen direkt-antwortenden Prompt mit einem vergleichen, der explizit Argumentation fordert.** Hier ist ein einfaches Entscheidungsbeispiel.',
        '**[Schlechter Prompt]**',
        '"Welches Projekt sollten wir nächstes Quartal priorisieren?"',
        '**[Guter Prompt]**',
        '"Sie sind ein Produktmanager. Wir haben drei Kandidatenprojekte für nächstes Quartal. Verwenden Sie Chain-of-Thought Argumentation, um zu entscheiden, welches Projekt Priorität hat. 1) Notieren Sie die Entscheidungskriterien, die Sie verwenden werden (z. B. Umsatzauswirkung, Risiko, strategische Ausrichtung). 2) Bewerten Sie jedes Projekt Schritt für Schritt gegen diese Kriterien. 3) Geben Sie eine klare Empfehlung ab und rechtfertigen Sie sie in 3–5 Sätzen. Geben Sie am Ende eine kurze abschließende Antwort mit dem Präfix `Empfehlung:` auf einer separaten Zeile."',
        'In der „guten" Version erklärt das Modell, wie es seine Kriterien ausgewählt hat, wie jedes Projekt bewertet wird, und gibt dann eine Empfehlung ab, die Sie in Frage stellen oder akzeptieren können.',
      ],
    },
    reasoningExample: {
      id: 'reasoning-example',
      title: 'Chain-of-Thought-Reasoning mit Beispiel: Zero-Shot und Few-Shot',
      content: [
        '**Ein Beispiel für Chain-of-Thought-Reasoning zeigt die Schritte zwischen Frage und Antwort.** Die beiden Prompts unten können Sie kopieren; die Antworten dienen der Veranschaulichung und sind keine aufgezeichnete Ausgabe eines bestimmten Modells.',
        '**Zero-Shot-Prompt:** „Ein Raum ist ab 9:40 Uhr für drei Sitzungen zu je 35 Minuten gebucht, mit 10 Minuten Pause zwischen den Sitzungen. Wann endet die letzte Sitzung? Denken wir Schritt für Schritt."',
        '**Beispielantwort:** „1) Sitzungen: 3 × 35 = 105 Minuten. 2) Pausen: Zwischen drei Sitzungen liegen zwei Pausen, also 2 × 10 = 20 Minuten. 3) Gesamt: 125 Minuten, also 2 Stunden 5 Minuten. 4) 9:40 + 2:05 = 11:45. Antwort: 11:45 Uhr."',
        '**Few-Shot-Prompt:** „F: Ein Laden hat 4 Schachteln mit je 12 Stiften und verkauft 17. Wie viele Stifte bleiben? A: 4 × 12 = 48 Stifte. 48 − 17 = 31. Die Antwort ist 31. F: Ein Lager hat 6 Paletten mit je 24 Dosen und verschickt 50. Wie viele Dosen bleiben? A:"',
        '**Beispielantwort:** „6 × 24 = 144 Dosen. 144 − 50 = 94. Die Antwort ist 94."',
      ],
    },
    howToWrite: {
      title: 'Wie man effektive Chain-of-Thought Prompts schreibt',
      content: [
        '**Um effektive Chain-of-Thought Prompts zu schreiben, sollten Sie die Struktur der Argumentation und die Struktur der endgültigen Antwort definieren.** Vage Anfragen wie „Erkläre mehr" sind weniger zuverlässig als konkrete Anweisungen.',
        'Ein praktisches Muster ist:',
      ],
      items: [
        'Sagen Sie dem Modell seine Rolle (z. B. „Sie sind ein leitender Datenanalyst").',
        'Geben Sie an, dass es Schritt für Schritt denken oder Chain-of-Thought verwenden soll.',
        'Definieren Sie die Argumentationsabschnitte, die Sie erwarten (z. B. Annahmen, Berechnungen, Vergleich, Schlussfolgerung).',
        'Fordern Sie am Ende eine kurze, klar gekennzeichnete abschließende Antwort an, damit Sie sie schnell nutzen können.',
      ],
    },
    howtWriteNote: {
      content: [
        'Dies trennt die detaillierte Argumentation von der prägnanten Ausgabe, was hilfreich ist, wenn Sie das Ergebnis in andere Tools oder Berichte integrieren.',
      ],
    },
    inPromptQuorum: {
      id: 'in-promptquorum',
      title: 'Chain-of-Thought Prompting in PromptQuorum',
      content: [
        '**PromptQuorum ist ein Multi-Model-KI-Dispatchingtool, bei dem Sie Chain-of-Thought Prompting konsistent über verschiedene Modelle hinweg anwenden können.** Sie schreiben einen strukturierten Chain-of-Thought Prompt und versenden ihn parallel an mehrere Anbieter.',
        'In PromptQuorum können Sie:',
      ],
      items: [
        'Chain-of-Thought Anweisungen mit denk-fokussierten Frameworks wie TRACE oder APE kombinieren, damit Denkschritte explizit gekennzeichnet sind.',
        'Vergleichen Sie, wie verschiedene Modelle die gleiche Denkaufgabe handhaben, und inspizieren Sie ihre Schritt-für-Schritt-Nachverfolgungen nebeneinander.',
        'Speichern Sie Chain-of-Thought Prompts als Vorlagen für wiederkehrende Analysen, Incident Reviews oder strategische Entscheidungen.',
      ],
    },
    inPromptQuorumClosing: {
      content: [
        'Dies verwandelt Chain-of-Thought Prompting von einem einmaligen Trick in einen wiederholbaren Teil Ihres Entscheidungsprozesses.',
      ],
    },
    howToStart: {
      title: 'Wie Sie Chain-of-Thought (CoT) Prompting verwenden',
      numberedItems: [
        '**Fordern Sie bei Logik-, Denk- oder Debugging-Aufgaben das Modell auf, „Schritt für Schritt zu denken", bevor Sie antworten.** Statt „Was ist der Bug?" fragen Sie „Verfolgen Sie die Ausführung Schritt für Schritt, dann identifizieren Sie den Bug."',
        '**Geben Sie ein durchgearbeitetes Beispiel mit schrittweiser Argumentation.** Beschreiben Sie es nicht nur – zeigen Sie dem Modell, wie schrittweises Denken aussieht. Beispiel: „Zuerst überprüfe ich die Funktionssignatur... Dann verfolge ich den ersten Aufruf mit Eingabe X..."',
        '**Verwenden Sie explizite Prompts wie „Denken wir Schritt für Schritt" oder „Zuerst... Dann..."** Diese lösen bewussteren Denkprozesse im Modell aus.',
        '**Bitten Sie bei komplexen Problemen das Modell, Zwischenausgaben nachzuverfolgen.** Beispiel: „Verfolgen Sie die Ausführung dieser Funktion für Eingabe [5]. Zeigen Sie den Wert jeder Variablen nach jeder Zeile."',
        '**Kombinieren Sie CoT mit überprüfbaren Ausgaben: Bitten Sie das Modell, seine Arbeit zu zeigen, damit Sie sie überprüfen können.** „Erklären Sie Ihr Denken bei jedem Schritt. Wenn Sie einen Fehler machen, sollte ich ihn aus Ihrer gezeigten Arbeit erkennen können."',
      ],
    },
    mathExample: {
      id: 'mathe-beispiel',
      title: 'Mathe-Beispiel: Umsatzberechnung',
      content: [
        '**Ohne CoT gibt das Modell möglicherweise nur eine abschließende Antwort. Mit CoT zeigt das Modell Berechnungen schrittweise.**',
        '**Ohne CoT:**',
        '„Ein Kunde kauft 50 Einheiten zu 15 € je Stück und erhält einen 10 %-Rabatt. Wie viel zahlt der Kunde?"',
        'Modell: „675 €"',
        '**Mit CoT:**',
        '„Ein Kunde kauft 50 Einheiten zu 15 € je Stück und erhält einen 10 %-Rabatt. Arbeite die einzelnen Schritte durch: 1) Berechne die Zwischensumme. 2) Berechne den Rabattbetrag. 3) Ziehe den Rabatt von der Zwischensumme ab, um den Endpreis zu erhalten."',
        'Modell: „1) Zwischensumme = 50 × 15 € = 750 €. 2) Rabatt = 10 % von 750 € = 75 €. 3) Endpreis = 750 € − 75 € = 675 €."',
        'Beide geben die gleiche Antwort, aber die CoT-Version zeigt die Mathematik und ermöglicht es, Fehler zu erkennen (z. B. wenn jemand 10 % von 750 € falsch berechnet).',
      ],
    },
    reasoningModels: {
      id: 'reasoning-modelle',
      title: 'CoT vs. integrierte Reasoning-Modelle (2026)',
      content: [
        '**2026 haben Reasoning-fähige Modelle – Claude Opus 5.5, die Reasoning-Modelle von OpenAI (zum Beispiel GPT-6.3 Astra) und Gemini 4 Carbon – integrierte Denkmodi, die Chain-of-Thought automatisch internalisieren.** Auf diesen Modellen müssen Sie in der Regel keine „denk Schritt für Schritt"-Anweisungen hinzufügen.',
        '**Wann Prompt-Level CoT sinnvoll ist:** Modelle ohne integrierten Reasoning-Modus (zum Beispiel die Instruct-Version von Llama 4 Scout), lokale LLMs, Modelle mit abgeschaltetem oder niedrig eingestelltem Denkaufwand oder wenn Sie die Zusatzkosten für Denk-Tokens vermeiden wollen.',
        '**Wann integrierte Reasoning-Modi sinnvoll sind:** Schwierige Aufgaben bei Frontier-Modellen, bei denen der integrierte Modus meist besser abschneidet als ein einfacher Prompt (vergleichen Sie beides an Ihrer eigenen Aufgabe), mathelastige Aufgaben, komplexe Analysen. Claude und OpenAI rechnen Reasoning-Tokens (Denk-Tokens) wie Ausgabe-Tokens ab, die Kosten wachsen also mit der Denkdauer. Testen Sie Ihre CoT-Prompts in der [Anthropic Console](https://platform.claude.com/) oder im [OpenAI Playground](https://platform.openai.com/playground), bevor Sie live gehen.',
      ],
      columns: ['Ansatz', 'Am besten für', 'Kosten', 'Transparenz', 'Modelle'],
      rows: [
        { 'Ansatz': 'Prompt-Level CoT („denk Schritt für Schritt")', 'Am besten für': 'Kleine Modelle, lokale LLMs, kostensensitive Aufgaben', 'Kosten': 'Erhöht Output-Token', 'Transparenz': 'Vollständig: sichtbare Schritte in der Ausgabe', 'Modelle': 'Llama 4 Scout Instruct, kleine lokale Modelle' },
        { 'Ansatz': 'Claude Adaptive Thinking (Opus 5.5, Sonnet 5.5)', 'Am besten für': 'Komplexe Analysen', 'Kosten': 'Denk-Tokens wie Ausgabe-Tokens abgerechnet', 'Transparenz': 'Zusammenfassung per API auf Wunsch', 'Modelle': 'Claude Opus 5.5, Claude Sonnet 5.5' },
        { 'Ansatz': 'OpenAI GPT-6.3 Astra', 'Am besten für': 'Schwierigste Probleme (Mathe, Coding, Wettbewerbe)', 'Kosten': 'Reasoning-Tokens wie Ausgabe-Tokens abgerechnet', 'Transparenz': 'Rohes Denken verborgen; Zusammenfassungen verfügbar', 'Modelle': 'OpenAI GPT-6.3 Astra' },
        { 'Ansatz': 'Gemini 4 Carbon', 'Am besten für': 'Google Cloud Integration, Gemini-Ökosystem', 'Kosten': 'Denk-Tokens wie Ausgabe-Tokens abgerechnet', 'Transparenz': 'thinking_level Parameter (LOW, MEDIUM, HIGH)', 'Modelle': 'Gemini 4 Carbon' },
        { 'Ansatz': 'DeepSeek-V4-Pro', 'Am besten für': 'Open-Weights-Option, selbst gehostetes Reasoning', 'Kosten': 'Offene Gewichte (MIT); Hardware- oder API-Kosten', 'Transparenz': 'Denktext wird mit der Antwort ausgegeben', 'Modelle': 'DeepSeek-V4-Pro' },
      ],
      callouts: [
        {
          type: 'tip',
          label: 'Tipp',
          text: 'Verwenden Sie für kostenbewusste Systeme Prompt-Level CoT auf kleineren Modellen. Wenn es Ihnen auf Genauigkeit bei schwierigen Problemen ankommt, nutzen Sie GPT-6.3 Astra oder Claude adaptive thinking und lassen das Modell das Denken intern handhaben.'
        }
      ],
    },
    cotVariants: {
      id: 'cot-varianten',
      title: 'Chain-of-Thought Varianten und Erweiterungen',
      content: [
        '**Über das grundlegende „denk Schritt für Schritt"-Muster hinaus haben Forscher mehrere CoT-Varianten entwickelt, die jeweils für verschiedene Problemtypen optimiert sind.**',
      ],
      items: [
        '**Zero-Shot CoT (Kojima et al., 2022):** Fügen Sie "Let\'s think step by step" ohne Beispiele hinzu. Hilft vor allem bei größeren Modellen und ist am einfachsten umzusetzen. In der Studie stieg die Genauigkeit von InstructGPT (text-davinci-002) bei MultiArith von 17,7 % auf 78,7 % und bei GSM8K von 10,4 % auf 40,7 %.',
        '**Few-Shot CoT (Wei et al., 2022):** Zeigen Sie einige ausgearbeitete Beispiele mit explizitem Denkweg und lassen Sie das Modell das Muster auf ein neues Problem anwenden. Zuverlässiger als Zero-Shot, erfordert aber handgeschriebene Beispiele. Mit acht Beispielen erreichte ein Modell mit 540 Mrd. Parametern auf dem Mathe-Benchmark GSM8K einen neuen Bestwert, vor feinabgestimmtem GPT-3 mit Verifizierer.',
        '**Automatic CoT (Zhang et al., 2022):** Erzeugt die Beispiele selbst, indem es vielfältige Fragen auswählt und mit dem Zero-Shot-Hinweis beantwortet. Auf zehn Reasoning-Benchmarks mit GPT-3 erreichte oder übertraf es handgeschriebene Beispiele.',
        '**[Self-Consistency](/de/prompt-engineering/self-consistency-prompting) (Wang et al., 2023):** Erzeugen Sie mehrere unabhängige CoT-Denkwege und bilden Sie eine Mehrheitsentscheidung über die Endantwort. Die Studie berichtet Zugewinne gegenüber Standard-CoT von +17,9 % bei GSM8K, +11,0 % bei SVAMP, +12,2 % bei AQuA, +6,4 % bei StrategyQA und +3,9 % bei ARC-Challenge.',
        '**[Tree of Thoughts](/de/prompt-engineering/tree-of-thought-and-react) (Yao et al., 2023):** Statt einer linearen Kette werden mehrere Denkzweige erkundet und schwache verworfen. Bei der Aufgabe Game of 24 löste GPT-4 mit CoT-Prompting 4 % der Aufgaben, mit Tree of Thoughts 74 %. Geeignet für Planung, Suche und Rätselaufgaben.',
        '**[ReAct](/de/prompt-engineering/tree-of-thought-and-react) (Yao et al., 2023):** Verzahnt Reasoning mit externen Aktionen (APIs aufrufen, Datenbanken durchsuchen, Code ausführen) und gibt die Ergebnisse in den nächsten Denkschritt. Am besten für reale Aufgaben mit Live-Daten oder Prüfbedarf.',
      ],
    },
    modelComparison: {
      id: 'modellvergleich',
      title: 'Modellvergleich: Wie Modelle CoT Prompting handhaben (2026)',
      columns: ['Modell', 'Prompt-Level CoT', 'Integriertes Thinking', 'Bester Anwendungsfall', 'Kosten (ca.)'],
      rows: [
        { 'Modell': 'Claude Opus 5.5', 'Prompt-Level CoT': 'Meist nicht nötig', 'Integriertes Thinking': 'Adaptive Thinking', 'Bester Anwendungsfall': 'Tiefgehende Analysen', 'Kosten (ca.)': 'Höher (Input + Output + Thinking-Token)' },
        { 'Modell': 'Claude Sonnet 5.5', 'Prompt-Level CoT': 'Meist nicht nötig', 'Integriertes Thinking': 'Adaptive Thinking', 'Bester Anwendungsfall': 'Ausgeglichenes Kosten/Genauigkeit-Verhältnis', 'Kosten (ca.)': 'Mittel' },
        { 'Modell': 'Claude Haiku 5.5', 'Prompt-Level CoT': 'Meist nicht nötig', 'Integriertes Thinking': 'Adaptive Thinking', 'Bester Anwendungsfall': 'Schnelle, kostengünstige Argumentation', 'Kosten (ca.)': 'Niedrig' },
        { 'Modell': 'OpenAI GPT-6.3 Astra', 'Prompt-Level CoT': 'Meist nicht nötig', 'Integriertes Thinking': 'Effort-Levels (low, medium, high, xhigh, max)', 'Bester Anwendungsfall': 'Probleme auf Wettbewerbsniveau', 'Kosten (ca.)': 'Reasoning-Tokens als Ausgabe abgerechnet (siehe Preise)' },
        { 'Modell': 'GPT-6 Luna', 'Prompt-Level CoT': 'Optional', 'Integriertes Thinking': 'Einstellbarer Reasoning-Aufwand', 'Bester Anwendungsfall': 'Budgetbewusste Bereitstellung', 'Kosten (ca.)': 'Auf Effizienz ausgelegt (siehe Preise)' },
        { 'Modell': 'Gemini 4 Carbon', 'Prompt-Level CoT': 'Funktioniert', 'Integriertes Thinking': 'Thinking-Level (thinking_level Param)', 'Bester Anwendungsfall': 'Google Cloud Integration', 'Kosten (ca.)': '4 $ / 20 $ je 1 Mio. Tokens (Ein-/Ausgabe)' },
        { 'Modell': 'Gemini Flash', 'Prompt-Level CoT': 'Optional', 'Integriertes Thinking': 'Einstellbare Thinking-Level', 'Bester Anwendungsfall': 'Schnelle Antworten', 'Kosten (ca.)': 'Niedrig' },
        { 'Modell': 'DeepSeek-V4-Pro', 'Prompt-Level CoT': 'Meist nicht nötig', 'Integriertes Thinking': 'Thinking-Modus liefert den Denktext', 'Bester Anwendungsfall': 'Open-Weights, selbst gehostet', 'Kosten (ca.)': 'MIT-Lizenz für Gewichte; Hardwarekosten fallen an' },
        { 'Modell': 'Llama 4', 'Prompt-Level CoT': 'Empfohlen', 'Integriertes Thinking': 'Keines in den Basis-Instruct-Releases', 'Bester Anwendungsfall': 'Lokale Bereitstellung, Datenschutz', 'Kosten (ca.)': 'Self-Hosted (Compute-abhängig)' },
      ],
    },
    relatedReading: {
      id: 'literatur',
      title: 'Weiterführende Literatur',
      items: [
        '[Was ist Prompt Engineering? Ein kompletter Leitfaden 2026](/de/prompt-engineering/what-is-prompt-engineering)',
        '[Strukturierte Ausgaben & JSON Schema Prompting](/de/prompt-engineering/structured-output-and-json-mode)',
        '[KI-Halluzinationen: Warum KI Dinge erfindet](/de/prompt-engineering/ai-hallucinations-why-ai-makes-things-up)',
        '[Constrained Prompting: Modellausgaben begrenzen](/de/prompt-engineering/constrained-prompting)',
        '[Wie Sie ein Multi-Model Dispatch System bauen](/de/prompt-engineering/multi-model-prompt-testing-workflows)',
        '[Prompt Testing & Evaluierungs-Framework](/de/prompt-engineering/best-prompt-testing-evaluation-tools)',
        '[Prompt Chaining: Große Aufgaben in Schritte zerlegen](/de/prompt-engineering/prompt-chaining)',
        '[Zero-Shot vs. Few-Shot Prompting](/de/prompt-engineering/zero-shot-vs-few-shot)',
        '[Self-Consistency Prompting](/de/prompt-engineering/self-consistency-prompting)',
        '[Tree of Thought & ReAct](/de/prompt-engineering/tree-of-thought-and-react)',
      ],
    },
    faqSection: {
      id: 'faq',
      title: 'Häufig gestellte Fragen',
      faqs: [
        {
          q: 'Funktioniert Chain-of-Thought auf allen Modellen?',
          a: 'Nicht gleich gut. Wei et al. (2022) stellten fest, dass Chain-of-Thought Prompting nur bei Modellen ab etwa 100 Mrd. Parametern Zugewinne brachte und kleinere Modelle oft flüssige, aber unlogische Schritte schrieben. Die Ergebnisse variieren je nach Modell und Aufgabe, testen Sie kleine oder lokale Modelle daher mit eigenen Prompts. Bei Frontier-Modellen mit integriertem Reasoning (Claude Opus 5.5, GPT-6.3 Astra) macht der integrierte Modus Prompt-Level CoT oft überflüssig.'
        },
        {
          q: 'Erhöht Chain-of-Thought die Kosten?',
          a: 'Ja. Prompt-Level CoT erhöht die Ausgabe-Tokens, weil das Modell seinen Denkweg vor der Endantwort ausschreibt. Integrierte Reasoning-Modi (Claude Adaptive Thinking, OpenAI GPT-6.3 Astra) verbrauchen zusätzlich Denk-Tokens, die Anthropic und OpenAI wie Ausgabe-Tokens abrechnen. Testen Sie beides an Ihrem Anwendungsfall, um Kosten und Genauigkeit zu vergleichen.'
        },
        {
          q: 'Wann sollte ich Few-shot CoT statt Zero-shot verwenden?',
          a: 'Verwenden Sie zunächst Zero-shot CoT – es ist die einfachere Variante. Wechseln Sie zu Few-shot (in der Regel mit 2–5 Beispielen), wenn Zero-shot unzuverlässig ist oder wenn Ihre Domäne spezifische Argumentationsmuster erfordert (z. B. Finanzanalyse mit standardisierter Zeilenstruktur).'
        },
        {
          q: 'Kann ich Chain-of-Thought mit strukturierter Ausgabe (JSON) kombinieren?',
          a: 'Ja. Sie können das Modell auffordern, sein Denken zunächst in Klartext zu zeigen, dann ein JSON-Objekt mit der abschließenden Antwort auszugeben. Kombinieren Sie die Anweisungen: „Denk Schritt für Schritt. Geben Sie dann Ihr Ergebnis als gültiges JSON aus."'
        },
        {
          q: 'Was ist der Unterschied zwischen Chain-of-Thought und Tree-of-Thought?',
          a: 'Chain-of-Thought ist eine lineare Abfolge: Schritt 1 → Schritt 2 → ... → Conclusion. Tree-of-Thought erkundet mehrere Zweige (alternative Argumentationspfade) und reduziert schwächere aus, bevor die Antwort erreicht wird. Tree-of-Thought kann bei schwierigeren, suchartigen Problemen helfen, kostet aber mehr (benötigt mehrere Modellaufrufe).'
        },
        {
          q: 'Muss ich bei OpenAI GPT-6.3 Astra Chain-of-Thought Prompting verwenden?',
          a: 'In der Regel nicht. Die Reasoning-Modelle von OpenAI, etwa GPT-6.3 Astra, haben integriertes Thinking, das automatisch aktiviert wird. Meist müssen Sie keine „denk Schritt für Schritt"-Anweisungen hinzufügen. Geben Sie GPT-6.3 Astra einfach das Problem und stellen Sie das Effort Level (low/medium/high/xhigh/max) ein, um zu steuern, wie viel Thinking-Budget ausgegeben wird.'
        },
        {
          q: 'Kann ich das Denken integrierter Reasoning-Modelle nachvollziehen?',
          a: 'Ja, aber es hängt vom Modell ab. Bei Claude-5-Modellen ist der Thinking-Text standardmäßig ausgeblendet; über die API können Sie eine Zusammenfassung anfordern. OpenAI legt die rohen Reasoning-Tokens nicht offen und bietet stattdessen Zusammenfassungen. Für Denkschritte, die Sie in der Ausgabe lesen können, nutzen Sie Prompt-Level CoT oder ein offenes Modell, das seinen Denkweg ausgibt, etwa DeepSeek-V4-Pro. Ein ausgeschriebener Denkweg ist eine nützliche Kontrolle, aber kein Beweis dafür, wie das Modell tatsächlich zu seiner Antwort gekommen ist.'
        },
        {
          q: 'Eignet sich Chain-of-Thought für Echtzeitanwendungen?',
          a: 'Prompt-Level CoT erhöht die Latenz (mehr Ausgabe-Tokens = langsamere Generierung). Für Echtzeitanwendungen nutzen Sie entweder kleinere Modelle mit minimalem Reasoning oder Streaming-Endpunkte, um Tokens beim Eintreffen anzuzeigen. Integrierte Reasoning-Modi können noch mehr Latenz verursachen; testen Sie Ihren konkreten Anwendungsfall.'
        },
        {
          q: 'Was ist der Unterschied zwischen Chain-of-Thought und Prompt Chaining?',
          a: 'Chain-of-Thought lässt ein Modell innerhalb eines einzigen Prompts Schritt für Schritt denken. Prompt Chaining zerlegt eine Aufgabe in mehrere getrennte Prompts, wobei jede Ausgabe in den nächsten Prompt einfließt. Beides lässt sich kombinieren: Nutzen Sie Chain-of-Thought innerhalb eines Schritts der Kette, wenn dieser Schritt mehrstufiges Denken braucht.'
        },
        {
          q: 'Was ist Chain-of-Thought (CoT) Prompting?',
          a: 'Chain-of-Thought (CoT) Prompting, auf Deutsch auch Gedankenkette, fordert ein Sprachmodell auf, vor der Endantwort Zwischenschritte auszuschreiben. Forscher von Google (Wei et al., 2022) beschrieben die Methode mit ausgearbeiteten Beispielen im Prompt (Few-Shot CoT). Kojima et al. (2022) zeigten, dass ein Hinweis wie "Let\'s think step by step" auch ohne Beispiele wirkt (Zero-Shot CoT).'
        },
        {
          q: 'Liefert Zero-Shot CoT immer kurze Antworten?',
          a: 'Nein. Ein Hinweis wie "Let\'s think step by step" bringt das Modell dazu, seinen Denkweg auszuschreiben, die Ausgabe wird also meist länger. Kojima et al. (2022) holten die kurze Endantwort mit einem zweiten Prompt aus diesem Denkweg. Wenn Sie das Ergebnis auf einen Blick wollen, verlangen Sie eine letzte Zeile, die mit „Antwort:" beginnt.'
        },
      ],
    },
    sources: {
      id: 'quellen',
      title: 'Quellen und weiterführende Literatur',
      items: [
        'Wei, J., Wang, X., Schuurmans, D., Bosma, M., Ichter, B., Xia, F., Chi, E., Le, Q., & Zhou, D. (2022). "Chain-of-Thought Prompting Elicits Reasoning in Large Language Models." NeurIPS 2022. [arXiv:2201.11903](https://arxiv.org/abs/2201.11903)',
        'Kojima, T., Gu, S. S., Reid, M., Matsuo, Y., & Iwasawa, Y. (2022). "Large Language Models are Zero-Shot Reasoners." NeurIPS 2022. [arXiv:2205.11916](https://arxiv.org/abs/2205.11916)',
        'Wang, X., Wei, J., Schuurmans, D., et al. (2023). "Self-Consistency Improves Chain of Thought Reasoning in Language Models." ICLR 2023. [arXiv:2203.11171](https://arxiv.org/abs/2203.11171)',
        'Zhang, Z., Zhang, A., Li, M., & Smola, A. (2022). "Automatic Chain of Thought Prompting in Large Language Models." arXiv preprint. [arXiv:2210.03493](https://arxiv.org/abs/2210.03493)',
        'Yao, S., Yu, D., Zhao, J., et al. (2023). "Tree of Thoughts: Deliberate Problem Solving with Large Language Models." NeurIPS 2023. [arXiv:2305.10601](https://arxiv.org/abs/2305.10601)',
        'Yao, S., Zhao, J., Yu, D., et al. (2023). "ReAct: Synergizing Reasoning and Acting in Language Models." ICLR 2023. [arXiv:2210.03629](https://arxiv.org/abs/2210.03629)',
        'Turpin, M., Michael, J., Perez, E., & Bowman, S. R. (2023). "Language Models Don\'t Always Say What They Think: Unfaithful Explanations in Chain-of-Thought Prompting." NeurIPS 2023. [arXiv:2305.04388](https://arxiv.org/abs/2305.04388)',
        'Anthropic. Claude API documentation: [Thinking](https://platform.claude.com/docs/en/build-with-claude/thinking) and [Extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking).',
        'OpenAI. API documentation: [Reasoning models](https://developers.openai.com/api/docs/guides/reasoning).',
        'Google. [Gemini API: Thinking](https://aistudio.google.com/docs/thinking).',
        'DeepSeek. [DeepSeek API: Thinking Mode](https://api-docs.deepseek.com/guides/thinking_mode).',
        'OpenAI. [OpenAI API: Models](https://developers.openai.com/api/docs/models).',
      ],
    },
  },
  faqSchema: {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Funktioniert Chain-of-Thought auf allen Modellen?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Nicht gleich gut. Wei et al. (2022) stellten fest, dass Chain-of-Thought Prompting nur bei Modellen ab etwa 100 Mrd. Parametern Zugewinne brachte und kleinere Modelle oft flüssige, aber unlogische Schritte schrieben. Die Ergebnisse variieren je nach Modell und Aufgabe, testen Sie kleine oder lokale Modelle daher mit eigenen Prompts. Bei Frontier-Modellen mit integriertem Reasoning (Claude Opus 5.5, GPT-6.3 Astra) macht der integrierte Modus Prompt-Level CoT oft überflüssig.'
        }
      },
      {
        '@type': 'Question',
        name: 'Erhöht Chain-of-Thought die Kosten?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Ja. Prompt-Level CoT erhöht die Ausgabe-Tokens, weil das Modell seinen Denkweg vor der Endantwort ausschreibt. Integrierte Reasoning-Modi (Claude Adaptive Thinking, OpenAI GPT-6.3 Astra) verbrauchen zusätzlich Denk-Tokens, die Anthropic und OpenAI wie Ausgabe-Tokens abrechnen. Testen Sie beides an Ihrem Anwendungsfall, um Kosten und Genauigkeit zu vergleichen.'
        }
      },
      {
        '@type': 'Question',
        name: 'Wann sollte ich Few-shot CoT statt Zero-shot verwenden?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Verwenden Sie zunächst Zero-shot CoT – es ist die einfachere Variante. Wechseln Sie zu Few-shot (in der Regel mit 2–5 Beispielen), wenn Zero-shot unzuverlässig ist oder wenn Ihre Domäne spezifische Argumentationsmuster erfordert (z. B. Finanzanalyse mit standardisierter Zeilenstruktur).'
        }
      },
      {
        '@type': 'Question',
        name: 'Kann ich Chain-of-Thought mit strukturierter Ausgabe (JSON) kombinieren?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Ja. Sie können das Modell auffordern, sein Denken zunächst in Klartext zu zeigen, dann ein JSON-Objekt mit der abschließenden Antwort auszugeben. Kombinieren Sie die Anweisungen: „Denk Schritt für Schritt. Geben Sie dann Ihr Ergebnis als gültiges JSON aus."'
        }
      },
      {
        '@type': 'Question',
        name: 'Was ist der Unterschied zwischen Chain-of-Thought und Tree-of-Thought?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Chain-of-Thought ist eine lineare Abfolge: Schritt 1 → Schritt 2 → ... → Conclusion. Tree-of-Thought erkundet mehrere Zweige (alternative Argumentationspfade) und reduziert schwächere aus, bevor die Antwort erreicht wird. Tree-of-Thought kann bei schwierigeren, suchartigen Problemen helfen, kostet aber mehr (benötigt mehrere Modellaufrufe).'
        }
      },
      {
        '@type': 'Question',
        name: 'Muss ich bei OpenAI GPT-6.3 Astra Chain-of-Thought Prompting verwenden?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'In der Regel nicht. Die Reasoning-Modelle von OpenAI, etwa GPT-6.3 Astra, haben integriertes Thinking, das automatisch aktiviert wird. Meist müssen Sie keine „denk Schritt für Schritt"-Anweisungen hinzufügen. Geben Sie GPT-6.3 Astra einfach das Problem und stellen Sie das Effort Level (low/medium/high/xhigh/max) ein, um zu steuern, wie viel Thinking-Budget ausgegeben wird.'
        }
      },
      {
        '@type': 'Question',
        name: 'Kann ich das Denken integrierter Reasoning-Modelle nachvollziehen?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Ja, aber es hängt vom Modell ab. Bei Claude-5-Modellen ist der Thinking-Text standardmäßig ausgeblendet; über die API können Sie eine Zusammenfassung anfordern. OpenAI legt die rohen Reasoning-Tokens nicht offen und bietet stattdessen Zusammenfassungen. Für Denkschritte, die Sie in der Ausgabe lesen können, nutzen Sie Prompt-Level CoT oder ein offenes Modell, das seinen Denkweg ausgibt, etwa DeepSeek-V4-Pro. Ein ausgeschriebener Denkweg ist eine nützliche Kontrolle, aber kein Beweis dafür, wie das Modell tatsächlich zu seiner Antwort gekommen ist.'
        }
      },
      {
        '@type': 'Question',
        name: 'Eignet sich Chain-of-Thought für Echtzeitanwendungen?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Prompt-Level CoT erhöht die Latenz (mehr Ausgabe-Tokens = langsamere Generierung). Für Echtzeitanwendungen nutzen Sie entweder kleinere Modelle mit minimalem Reasoning oder Streaming-Endpunkte, um Tokens beim Eintreffen anzuzeigen. Integrierte Reasoning-Modi können noch mehr Latenz verursachen; testen Sie Ihren konkreten Anwendungsfall.'
        }
      },
      {
        '@type': 'Question',
        name: 'Was ist der Unterschied zwischen Chain-of-Thought und Prompt Chaining?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Chain-of-Thought lässt ein Modell innerhalb eines einzigen Prompts Schritt für Schritt denken. Prompt Chaining zerlegt eine Aufgabe in mehrere getrennte Prompts, wobei jede Ausgabe in den nächsten Prompt einfließt. Beides lässt sich kombinieren: Nutzen Sie Chain-of-Thought innerhalb eines Schritts der Kette, wenn dieser Schritt mehrstufiges Denken braucht.'
        }
      },
      {
        '@type': 'Question',
        name: 'Was ist Chain-of-Thought (CoT) Prompting?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Chain-of-Thought (CoT) Prompting, auf Deutsch auch Gedankenkette, fordert ein Sprachmodell auf, vor der Endantwort Zwischenschritte auszuschreiben. Forscher von Google (Wei et al., 2022) beschrieben die Methode mit ausgearbeiteten Beispielen im Prompt (Few-Shot CoT). Kojima et al. (2022) zeigten, dass ein Hinweis wie "Let\'s think step by step" auch ohne Beispiele wirkt (Zero-Shot CoT).'
        }
      },
      {
        '@type': 'Question',
        name: 'Liefert Zero-Shot CoT immer kurze Antworten?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Nein. Ein Hinweis wie "Let\'s think step by step" bringt das Modell dazu, seinen Denkweg auszuschreiben, die Ausgabe wird also meist länger. Kojima et al. (2022) holten die kurze Endantwort mit einem zweiten Prompt aus diesem Denkweg. Wenn Sie das Ergebnis auf einen Blick wollen, verlangen Sie eine letzte Zeile, die mit „Antwort:" beginnt.'
        }
      },
    ]
  },
  itemListSchema: {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Chain-of-Thought-Varianten',
    numberOfItems: 6,
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Zero-Shot CoT',
        description: '"Let\'s think step by step" ohne Beispiele. Steigerte die Genauigkeit von InstructGPT bei MultiArith von 17,7 % auf 78,7 % (Kojima et al., 2022).'
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Few-Shot CoT',
        description: 'Ausgearbeitete Beispiele mit explizitem Denkweg, dann auf ein neues Problem anwenden. Neuer Bestwert auf GSM8K mit einem 540-Mrd.-Modell (Wei et al., 2022).'
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Automatic CoT',
        description: 'Erzeugt die Beispiele selbst aus vielfältig ausgewählten Fragen. Erreichte oder übertraf handgeschriebene Beispiele auf zehn Benchmarks (Zhang et al., 2022).'
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: 'Self-Consistency',
        description: 'Mehrere Denkwege erzeugen, Mehrheitsentscheidung. Berichtet: +17,9 % auf GSM8K gegenüber Standard-CoT (Wang et al., 2023).'
      },
      {
        '@type': 'ListItem',
        position: 5,
        name: 'Tree of Thoughts',
        description: 'Mehrere Denkzweige erkunden, schwache verwerfen. Löste 74 % der Game-of-24-Aufgaben gegenüber 4 % bei GPT-4 mit CoT (Yao et al., 2023).'
      },
      {
        '@type': 'ListItem',
        position: 6,
        name: 'ReAct',
        description: 'Reasoning mit externen Aktionen wie API-Aufrufen, Suchen oder Code-Ausführung verzahnen. Am besten bei Aufgaben mit Live-Daten oder Prüfbedarf.'
      },
    ]
  },
},
    es: {
      designSkin: 'hub',
  freshness_tier: 'semi_annual',
  theme: 'Techniques',
      heroImage: '/images/chain-of-thought-prompting-overview-hero-es.webp',
  title: 'Chain-of-Thought Prompting: Haz que la IA muestre su razonamiento',
  intro: 'El chain-of-thought prompting es una técnica en la que le pides explícitamente al modelo que muestre sus pasos de razonamiento en lugar de saltar directamente a la respuesta final. Esto hace que las decisiones complejas sean más fáciles de auditar, depurar y mejorar con el tiempo.',
  leadAnswerBlock: '**El chain-of-thought (CoT) prompting pide a un modelo de IA que muestre su razonamiento paso a paso antes de dar la respuesta final.** Mejora la precisión en matemáticas, lógica y tareas de varios pasos, y es más útil en modelos sin modo de razonamiento integrado.',
  publishDate: '2026-03-26',
  dateModified: '2026-12-13',
  lastFactChecked: '2026-12-13',
  readTime: '13 min de lectura',
  seoTitle: 'Chain of Thought Prompting: qué es, ejemplos y usos',
  metaDescription: 'Qué es el chain-of-thought prompting (cadena de pensamiento): ejemplos de razonamiento paso a paso, la investigación detrás y cuándo usarlo.',
  educationalLevel: 'Intermediate',
  primaryTerm: 'Chain-of-Thought Prompting',
  audience: 'Desarrolladores, científicos de datos y equipos que trabajan con GPT-6, Claude, Gemini o LLMs locales',
  next_refresh_due: '2027-05-02',
  aboutTopics: ['Chain-of-Thought Prompting', 'Razonamiento Estructurado', 'Prompt Engineering', 'Modelos de Razonamiento'],
  toc: [
    { label: 'Puntos clave', anchor: '#key-takeaways' },
    { label: 'Datos rápidos', anchor: '#quick-facts' },
    { label: '¿Qué es el chain-of-thought prompting?', anchor: '#what-is-chain-of-thought' },
    { label: 'Por qué importa', anchor: '#why-it-matters' },
    { label: 'Cuándo ayuda (y cuándo no)', anchor: '#when-it-helps' },
    { label: 'Ejemplo de razonamiento en cadena de pensamiento: sin y con CoT', anchor: '#example-without-vs-with' },
    { label: 'Ejemplo matemático: cálculo de ingresos', anchor: '#math-example' },
    { label: 'Cómo escribir prompts efectivos', anchor: '#how-to-write' },
    { label: 'Ejemplo de razonamiento', anchor: '#reasoning-example' },
    { label: 'Chain-of-Thought en PromptQuorum', anchor: '#in-promptquorum' },
    { label: 'Cómo usar CoT prompting', anchor: '#how-to-start' },
    { label: 'CoT vs modelos de razonamiento integrados', anchor: '#reasoning-models' },
    { label: 'Variantes de chain-of-thought', anchor: '#cot-variants' },
    { label: 'Comparación de modelos', anchor: '#model-comparison' },
    { label: 'Lecturas relacionadas', anchor: '#related-reading' },
    { label: 'FAQ', anchor: '#faq' },
    { label: 'Fuentes', anchor: '#sources' },
  ],
  schema: {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    url: 'https://www.promptquorum.com/es/prompt-engineering/chain-of-thought-prompting',
    inLanguage: 'es',
    headline: 'Chain-of-Thought Prompting: Haz que la IA muestre su razonamiento',
    description: 'Qué es el chain-of-thought prompting, cuándo ayuda y cómo estructurar prompts para que los modelos muestren su razonamiento con claridad.',
    datePublished: '2026-03-26',
    dateModified: '2026-12-13',
    keywords: ['chain-of-thought prompting', 'razonamiento paso a paso', 'prompt engineering', 'modelos de razonamiento', 'extended thinking'],
    author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
    publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
    about: [
      { '@type': 'Thing', name: 'Chain-of-Thought Prompting', 'sameAs': 'https://www.wikidata.org/wiki/Q135305651' },
      { '@type': 'Thing', name: 'Large Language Models', 'sameAs': 'https://www.wikidata.org/wiki/Q115305900' },
      { '@type': 'Thing', name: 'Razonamiento' },
      { '@type': 'Thing', name: 'Salida Estructurada' },
    ],
    'proficiencyLevel': 'Intermediate',
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['.article-intro', '.key-takeaways'],
    },
  },
  sections: {
    tldr: {
      isTldr: true,
      title: 'Puntos clave',
      items: [
        '**El chain-of-thought prompting pide a los modelos que muestren los pasos de razonamiento antes de dar una respuesta final**, mejorando la precisión en tareas de matemáticas, lógica y múltiples pasos.',
        'El CoT zero-shot ("piensa paso a paso") es la opción más simple y ayuda sobre todo en modelos grandes. El CoT few-shot (con ejemplos resueltos) es más fiable.',
        'En 2026, los modelos con capacidad de razonamiento, como Claude Opus 5.5 y los modelos de razonamiento de OpenAI (por ejemplo, GPT-6.3 Astra), tienen **modos de razonamiento integrados** que suelen hacer innecesario el CoT a nivel de prompt; normalmente no necesitas decir "piensa paso a paso" en estos modelos.',
        'El CoT aumenta los tokens de salida y, por tanto, el costo. Los modos de razonamiento integrados también gastan tokens de pensamiento, que Anthropic y OpenAI facturan como tokens de salida.',
        'Usa CoT a nivel de prompt en modelos sin modo de razonamiento integrado, como muchos modelos pequeños o locales, para razonar a bajo costo. En modelos de frontera, el modo de razonamiento integrado suele dar mayor precisión en tareas difíciles que un prompt simple; compara ambos con tu propia tarea.',
        'CoT es más valioso para matemáticas, lógica, planificación y análisis de causa raíz. Omítelo para clasificación simple, respuestas cortas y redacción rápida.',
      ]
    },
    quickFacts: {
      id: 'quick-facts',
      title: 'Datos rápidos',
      snippets: [
        { type: 'in-one-sentence', text: 'El chain-of-thought pide al modelo que desarrolle pasos intermedios antes de responder, lo que mejora la precisión en razonamientos de varios pasos a cambio de más tokens y respuestas más lentas.' },
        { type: 'in-plain-terms', text: 'Es pedirle al modelo que muestre el desarrollo. Al razonar en voz alta puede detectar algunos errores a mitad de camino en lugar de soltar una conjetura segura; por eso ayuda en matemáticas y lógica y aporta poco para consultar un dato.' },
      ],
      numberedItems: [
        '**Introducido por:** Wei et al. (2022), Google Research (Brain Team) — artículo de NeurIPS 2022',
        '**Resultado clave:** El CoT zero-shot ("Let\'s think step by step") elevó la precisión de InstructGPT (text-davinci-002) en MultiArith del 17,7 % al 78,7 % (Kojima et al., 2022)',
        '**Frase activadora:** "Pensemos paso a paso" (zero-shot) o ejemplos resueltos (few-shot)',
        '**Evolución en 2026:** Los modos de razonamiento integrados (OpenAI GPT-6.3 Astra, Claude adaptive thinking) automatizan el CoT internamente',
        '**Impacto en costo:** CoT a nivel de prompt = más tokens de salida; modos de razonamiento = presupuesto de tokens de pensamiento separado',
        '**Mejores modelos para CoT a nivel de prompt:** Modelos sin modo de razonamiento integrado, como la versión instruct de Llama 4 Scout y muchos modelos locales pequeños',
      ]
    },
    whatIsChainOfThought: {
      id: 'what-is-chain-of-thought',
      title: 'Qué es el chain-of-thought prompting',
      content: [
        '**El chain-of-thought prompting le pide al modelo que razone paso a paso antes de llegar a una conclusión final.** En lugar de devolver solo "la respuesta", el modelo escribe cálculos intermedios, pasos lógicos o explicaciones.',
        'Puedes activar este comportamiento con instrucciones como "piensa paso a paso", "muestra tu razonamiento" o proporcionando ejemplos resueltos donde el razonamiento es explícito. El resultado es un rastro escrito que puedes leer y comprobar, aunque no siempre refleja cómo llegó realmente el modelo a su respuesta ([Turpin et al., 2023](https://arxiv.org/abs/2305.04388)).',
      ],
    },
    whyItMatters: {
      id: 'why-it-matters',
      title: 'Por qué importa el chain-of-thought prompting',
      content: [
        '**El chain-of-thought prompting importa porque hace que el comportamiento del modelo sea más transparente en tareas que implican razonamiento de múltiples pasos.** Cuando ves cada paso, puedes detectar malinterpretaciones, suposiciones faltantes o errores aritméticos.',
        'Esto es especialmente valioso en áreas como análisis, planificación y resolución de problemas. En lugar de una salida opaca, obtienes una narrativa que puedes verificar, corregir o reutilizar como documentación.',
      ],
      callouts: [
        {
          type: 'info',
          label: 'Funciona con modelos locales',
          text: 'El beneficio del chain-of-thought depende del tamaño del modelo: Wei et al. (2022) observaron que solo ayudaba en modelos de unos 100B parámetros o más, y que los modelos pequeños solían escribir pasos fluidos pero ilógicos. Los resultados varían según el modelo y la tarea; prueba los modelos locales con tus propios prompts usando [Ollama o LM Studio](https://www.promptquorum.com/local-llms).'
        }
      ],
    },
    whenItHelps: {
      id: 'when-it-helps',
      title: 'Cuándo ayuda el chain-of-thought (y cuándo no)',
      content: [
        '**El chain-of-thought prompting ayuda más en tareas que se dividen naturalmente en pasos claros, pero no es necesario para cada prompt.** Brilla donde el camino es tan importante como el destino.',
        'El razonamiento chain-of-thought es lo que permite que un agente con llamadas a herramientas sea fiable en tareas de múltiples pasos. Para un stack de agentes locales con MCP, consulta [Agentes de IA locales con MCP](/es/power-local-llm/local-ai-agents-with-mcp).',
        'Los buenos casos de uso incluyen:',
      ],
      items: [
        'Problemas matemáticos y de razonamiento cuantitativo.',
        'Puzzles lógicos de múltiples pasos o análisis de decisiones.',
        'Análisis de causa raíz, postmortems de incidentes y discusiones de compensaciones.',
        'Tareas de planificación donde la secuencia de acciones debe ser explícita.',
      ],
    },
    whenItDoesntHelp: {
      content: [
        'Para clasificación simple, redacción rápida o respuestas factuales cortas, el chain-of-thought a menudo añade verbosidad sin mucho valor adicional. En dominios sensibles, también puede que quieras mantener el razonamiento interno y mostrar solo la respuesta final a los usuarios.',
      ],
    },
    example: {
      id: 'example-without-vs-with',
      title: 'Ejemplo de razonamiento en cadena de pensamiento: sin y con CoT',
      content: [
        '**La diferencia se hace clara cuando comparas un prompt de respuesta directa con uno que pide razonamiento explícitamente.** Aquí hay un ejemplo de decisión simple.',
        '**[Prompt deficiente]**',
        '"¿Qué proyecto deberíamos priorizar el próximo trimestre?"',
        '**[Prompt mejorado]**',
        '"Eres un gerente de operaciones de producto. Tenemos tres proyectos candidatos para el próximo trimestre. Usa razonamiento chain-of-thought para decidir qué proyecto priorizar. 1) Lista los criterios de decisión que usarás (por ejemplo, impacto en ingresos, riesgo, alineación con la estrategia). 2) Evalúa cada proyecto contra estos criterios paso a paso. 3) Haz una recomendación clara y justifícala en 3–5 oraciones. Al final, proporciona una respuesta final corta comenzando con `Recomendación:` en una línea separada."',
        'En la versión "mejorada", el modelo explica cómo eligió sus criterios, cómo puntúa cada proyecto y luego emite una recomendación que puedes cuestionar o aceptar.',
      ],
    },
    reasoningExample: {
      id: 'reasoning-example',
      title: 'Ejemplo de razonamiento de cadena de pensamiento: zero-shot y few-shot',
      content: [
        '**Un ejemplo de razonamiento de cadena de pensamiento muestra los pasos entre la pregunta y la respuesta.** Puedes copiar los dos prompts siguientes; las respuestas son ilustrativas, no la salida registrada de un modelo concreto.',
        '**Prompt zero-shot:** "Una sala está reservada desde las 9:40 para tres sesiones de 35 minutos, con una pausa de 10 minutos entre sesiones. ¿A qué hora termina la última? Pensemos paso a paso."',
        '**Respuesta ilustrativa:** "1) Sesiones: 3 × 35 = 105 minutos. 2) Pausas: entre tres sesiones hay dos pausas, 2 × 10 = 20 minutos. 3) Total: 125 minutos, es decir, 2 horas y 5 minutos. 4) 9:40 + 2:05 = 11:45. Respuesta: 11:45."',
        '**Prompt few-shot:** "P: Una tienda tiene 4 cajas de 12 bolígrafos y vende 17. ¿Cuántos quedan? R: 4 × 12 = 48 bolígrafos. 48 − 17 = 31. La respuesta es 31. P: Un almacén tiene 6 palés de 24 latas y envía 50. ¿Cuántas latas quedan? R:"',
        '**Respuesta ilustrativa:** "6 × 24 = 144 latas. 144 − 50 = 94. La respuesta es 94."',
      ],
    },
    howToWrite: {
      id: 'how-to-write',
      title: 'Cómo escribir prompts chain-of-thought efectivos',
      content: [
        '**Para escribir prompts chain-of-thought efectivos, debes definir la estructura del razonamiento y la estructura de la respuesta final.** Las solicitudes vagas como "explica más" son menos fiables que las instrucciones concretas.',
        'Un patrón práctico es:',
      ],
      items: [
        'Dile al modelo su rol (por ejemplo, "Eres un analista de datos senior.").',
        'Especifica que debe pensar paso a paso o usar chain-of-thought.',
        'Define las secciones de razonamiento que esperas (por ejemplo, supuestos, cálculos, comparación, conclusión).',
        'Pide una respuesta final corta y claramente marcada al final para poder usarla rápidamente.',
      ],
    },
    howtWriteNote: {
      content: [
        'Esto separa el razonamiento detallado de la salida concisa, lo cual es útil cuando integras el resultado en otras herramientas o informes.',
      ],
    },
    inPromptQuorum: {
      id: 'in-promptquorum',
      title: 'Chain-of-thought prompting en PromptQuorum',
      content: [
        '**PromptQuorum es una herramienta de despacho de IA multi-modelo donde puedes aplicar chain-of-thought prompting de forma consistente en diferentes modelos.** Escribes un prompt chain-of-thought estructurado y lo envías a varios proveedores en paralelo.',
        'En PromptQuorum puedes:',
      ],
      items: [
        'Combinar instrucciones chain-of-thought con frameworks orientados al razonamiento como TRACE o APE para que los pasos de pensamiento estén etiquetados explícitamente.',
        'Comparar cómo diferentes modelos manejan la misma tarea de razonamiento e inspeccionar sus rastros paso a paso lado a lado.',
        'Guardar prompts chain-of-thought como plantillas para análisis recurrentes, revisiones de incidentes o decisiones estratégicas.',
      ],
    },
    inPromptQuorumClosing: {
      content: [
        'Esto convierte el chain-of-thought prompting de un truco puntual en una parte repetible de tu proceso de toma de decisiones.',
      ],
    },
    howToStart: {
      id: 'how-to-start',
      title: 'Cómo usar el CoT prompting',
      numberedItems: [
        '**Para tareas de lógica, razonamiento o depuración, pide al modelo que "piense paso a paso" antes de responder.** En lugar de "¿cuál es el bug?", pregunta "Sigue la ejecución paso a paso, luego identifica el bug."',
        '**Proporciona un ejemplo resuelto que muestre el razonamiento paso a paso.** No lo describas solo — muéstrale al modelo cómo se ve el razonamiento paso a paso. Ejemplo: "Primero, reviso la firma de la función... Luego, sigo la primera llamada con la entrada X..."',
        '**Usa prompts explícitos como "Pensemos paso a paso" o "Primero, identifica... Luego..."** Estos activan un razonamiento más deliberado en el modelo.',
        '**Para problemas complejos, pide al modelo que rastree las salidas intermedias.** Ejemplo: "Sigue la ejecución de esta función para la entrada [5]. Muestra el valor de cada variable después de cada línea."',
        '**Combina CoT con salidas verificables: pide al modelo que muestre su trabajo para que puedas auditarlo.** "Explica tu razonamiento en cada paso. Si cometes un error, debería ser visible en el trabajo que muestras."',
      ],
    },
    mathExample: {
      id: 'math-example',
      title: 'Ejemplo matemático: cálculo de ingresos',
      content: [
        '**Sin CoT, un modelo podría dar una sola respuesta final. Con CoT, el modelo muestra los cálculos paso a paso.**',
        '**Sin CoT:**',
        '"Un cliente compra 50 unidades a $15 cada una, pero obtiene un 10 % de descuento. ¿Cuánto paga?"',
        'Modelo: "$675"',
        '**Con CoT:**',
        '"Un cliente compra 50 unidades a $15 cada una, pero obtiene un 10 % de descuento. Trabaja esto paso a paso: 1) Calcula el subtotal. 2) Calcula el monto del descuento. 3) Resta el descuento del subtotal para obtener el precio final."',
        'Modelo: "1) Subtotal = 50 × $15 = $750. 2) Descuento = 10 % de $750 = $75. 3) Precio final = $750 − $75 = $675."',
        'Ambos dan la misma respuesta, pero la versión CoT permite ver la matemática y detectar errores (por ejemplo, si alguien calcula mal el 10 % de $750).',
      ],
    },
    reasoningModels: {
      id: 'reasoning-models',
      title: 'CoT vs modelos de razonamiento integrados (2026)',
      content: [
        '**En 2026, los modelos con capacidad de razonamiento — Claude Opus 5.5, los modelos de razonamiento de OpenAI (por ejemplo, GPT-6.3 Astra) y Gemini 4 Carbon — tienen modos de razonamiento integrados que internalizan chain-of-thought automáticamente.** Normalmente no necesitas añadir instrucciones "piensa paso a paso" en estos modelos.',
        '**Cuándo usar CoT a nivel de prompt:** Modelos sin modo de razonamiento integrado (por ejemplo la versión instruct de Llama 4 Scout), LLMs locales, modelos con el pensamiento desactivado o con esfuerzo bajo, o cuando quieres evitar el costo extra de los tokens de pensamiento.',
        '**Cuándo usar modos de razonamiento integrados:** Tareas difíciles en modelos de frontera, donde el modo integrado suele superar a un prompt simple (compara ambos con tu propia tarea), tareas con mucha matemática, análisis complejo. Claude y OpenAI facturan los tokens de razonamiento (pensamiento) como tokens de salida, así que el costo crece con el tiempo que el modelo piensa. Prueba tus prompts CoT en la [consola de Anthropic](https://platform.claude.com/) o en el [Playground de OpenAI](https://platform.openai.com/playground) antes de desplegarlos en producción.',
      ],
      columns: ['Enfoque', 'Mejor para', 'Costo', 'Transparencia', 'Modelos'],
      rows: [
        { 'Enfoque': 'CoT a nivel de prompt ("piensa paso a paso")', 'Mejor para': 'Modelos pequeños, LLMs locales, tareas sensibles al costo', 'Costo': 'Aumenta los tokens de salida', 'Transparencia': 'Total: pasos visibles en la salida', 'Modelos': 'Llama 4 Scout instruct, modelos locales pequeños' },
        { 'Enfoque': 'Claude adaptive thinking (Opus 5.5, Sonnet 5.5)', 'Mejor para': 'Análisis complejo', 'Costo': 'Tokens de pensamiento facturados como tokens de salida', 'Transparencia': 'Resumen vía API si se solicita', 'Modelos': 'Claude Opus 5.5, Claude Sonnet 5.5' },
        { 'Enfoque': 'OpenAI GPT-6.3 Astra', 'Mejor para': 'Problemas más difíciles (matemáticas, código, competición)', 'Costo': 'Tokens de razonamiento facturados como tokens de salida', 'Transparencia': 'Razonamiento en bruto oculto; resúmenes disponibles', 'Modelos': 'OpenAI GPT-6.3 Astra' },
        { 'Enfoque': 'Gemini 4 Carbon', 'Mejor para': 'Integración con Google Cloud, ecosistema Gemini', 'Costo': 'Tokens de pensamiento facturados como tokens de salida', 'Transparencia': 'Parámetro thinking_level (LOW, MEDIUM, HIGH)', 'Modelos': 'Gemini 4 Carbon' },
        { 'Enfoque': 'DeepSeek-V4-Pro', 'Mejor para': 'Opción open-weights, razonamiento autoalojado', 'Costo': 'Pesos abiertos (MIT); costo de hardware o API', 'Transparencia': 'El texto del razonamiento llega con la respuesta', 'Modelos': 'DeepSeek-V4-Pro' },
      ],
      callouts: [
        {
          type: 'tip',
          label: 'Consejo pro',
          text: 'Si construyes pensando en el costo, usa CoT a nivel de prompt en modelos más pequeños. Si construyes para precisión en problemas difíciles, usa GPT-6.3 Astra o Claude adaptive thinking y deja que el modelo gestione el razonamiento internamente.'
        }
      ],
    },
    cotVariants: {
      id: 'cot-variants',
      title: 'Variantes y extensiones de chain-of-thought',
      content: [
        '**Más allá del patrón básico "piensa paso a paso", los investigadores han desarrollado varias variantes de CoT, cada una optimizada para diferentes tipos de problemas.**',
      ],
      items: [
        '**CoT zero-shot (Kojima et al., 2022):** Añade "Let\'s think step by step" sin ejemplos. Ayuda sobre todo en modelos grandes y es el más simple de implementar. En el artículo elevó la precisión de InstructGPT (text-davinci-002) en MultiArith del 17,7 % al 78,7 % y en GSM8K del 10,4 % al 40,7 %.',
        '**CoT few-shot (Wei et al., 2022):** Muestra unos pocos ejemplos resueltos con el razonamiento explícito y pide al modelo que aplique el mismo patrón a un problema nuevo. Más fiable que zero-shot, pero exige escribir los ejemplos a mano. Con ocho ejemplos, un modelo de 540B parámetros fijó un nuevo estado del arte en el benchmark de matemáticas GSM8K, por delante de GPT-3 ajustado con un verificador.',
        '**CoT automático (Zhang et al., 2022):** Genera él mismo los ejemplos resueltos, muestreando preguntas diversas y respondiéndolas con la frase zero-shot. En diez benchmarks de razonamiento con GPT-3 igualó o superó las demostraciones escritas a mano.',
        '**[Self-consistency](/es/prompt-engineering/self-consistency-prompting) (Wang et al., 2023):** Genera varias rutas de razonamiento CoT independientes y toma una votación mayoritaria sobre la respuesta final. El artículo reporta mejoras frente al CoT estándar de +17,9 % en GSM8K, +11,0 % en SVAMP, +12,2 % en AQuA, +6,4 % en StrategyQA y +3,9 % en ARC-Challenge.',
        '**[Tree of Thoughts](/es/prompt-engineering/tree-of-thought-and-react) (Yao et al., 2023):** En lugar de una cadena lineal, explora varias ramas de razonamiento y poda las débiles. En la tarea Game of 24, GPT-4 con CoT resolvió el 4 % de las tareas, frente al 74 % con Tree of Thoughts. Úsalo en planificación, búsqueda y puzzles.',
        '**[ReAct](/es/prompt-engineering/tree-of-thought-and-react) (Yao et al., 2023):** Intercala el razonamiento con acciones externas (llamar APIs, buscar en bases de datos, ejecutar código) e incorpora los resultados en el siguiente paso. Ideal para tareas del mundo real que necesitan datos en tiempo real o verificación.',
      ],
    },
    modelComparison: {
      id: 'model-comparison',
      title: 'Comparación de modelos: cómo manejan el CoT prompting (2026)',
      columns: ['Modelo', 'CoT a nivel de prompt', 'Razonamiento integrado', 'Mejor caso de uso', 'Costo (aprox.)'],
      rows: [
        { 'Modelo': 'Claude Opus 5.5', 'CoT a nivel de prompt': 'Normalmente no necesario', 'Razonamiento integrado': 'Adaptive thinking', 'Mejor caso de uso': 'Análisis profundo', 'Costo (aprox.)': 'Mayor (input + output + tokens de pensamiento)' },
        { 'Modelo': 'Claude Sonnet 5.5', 'CoT a nivel de prompt': 'Normalmente no necesario', 'Razonamiento integrado': 'Adaptive thinking', 'Mejor caso de uso': 'Equilibrio precisión/costo', 'Costo (aprox.)': 'Medio' },
        { 'Modelo': 'Claude Haiku 5.5', 'CoT a nivel de prompt': 'Normalmente no necesario', 'Razonamiento integrado': 'Adaptive thinking', 'Mejor caso de uso': 'Razonamiento rápido y económico', 'Costo (aprox.)': 'Bajo' },
        { 'Modelo': 'OpenAI GPT-6.3 Astra', 'CoT a nivel de prompt': 'Normalmente no necesario', 'Razonamiento integrado': 'Niveles de esfuerzo (low, medium, high, xhigh, max)', 'Mejor caso de uso': 'Problemas de nivel de competición', 'Costo (aprox.)': 'Tokens de razonamiento facturados como salida (ver precios)' },
        { 'Modelo': 'GPT-6 Luna', 'CoT a nivel de prompt': 'Opcional', 'Razonamiento integrado': 'Esfuerzo de razonamiento ajustable', 'Mejor caso de uso': 'Despliegue económico', 'Costo (aprox.)': 'Orientado a la eficiencia (ver precios)' },
        { 'Modelo': 'Gemini 4 Carbon', 'CoT a nivel de prompt': 'Funciona', 'Razonamiento integrado': 'Niveles de pensamiento (parámetro thinking_level)', 'Mejor caso de uso': 'Integración con Google Cloud', 'Costo (aprox.)': 'US$ 4 / US$ 20 por 1M de tokens (entrada/salida)' },
        { 'Modelo': 'Gemini Flash', 'CoT a nivel de prompt': 'Opcional', 'Razonamiento integrado': 'Niveles de pensamiento ajustables', 'Mejor caso de uso': 'Respuestas rápidas', 'Costo (aprox.)': 'Bajo' },
        { 'Modelo': 'DeepSeek-V4-Pro', 'CoT a nivel de prompt': 'Normalmente no necesario', 'Razonamiento integrado': 'El modo de pensamiento devuelve el razonamiento', 'Mejor caso de uso': 'Open-weights, autoalojado', 'Costo (aprox.)': 'Pesos con licencia MIT; hay costos de hardware' },
        { 'Modelo': 'Llama 4', 'CoT a nivel de prompt': 'Recomendado', 'Razonamiento integrado': 'Ninguno en las versiones instruct base', 'Mejor caso de uso': 'Despliegue local, privacidad', 'Costo (aprox.)': 'Self-hosted (depende del cómputo)' },
      ],
    },
    relatedReading: {
      id: 'related-reading',
      title: 'Lecturas relacionadas',
      items: [
        '[¿Qué es el prompt engineering? Guía completa 2026](/es/prompt-engineering/what-is-prompt-engineering)',
        '[Salida estructurada y JSON Schema prompting](/es/prompt-engineering/structured-output-and-json-mode)',
        '[Alucinaciones de IA: por qué la IA inventa cosas](/es/prompt-engineering/ai-hallucinations-why-ai-makes-things-up)',
        '[Constrained prompting: limita las salidas del modelo](/es/prompt-engineering/constrained-prompting)',
        '[Cómo construir un sistema de despacho multi-modelo](/es/prompt-engineering/multi-model-prompt-testing-workflows)',
        '[Framework de testing y evaluación de prompts](/es/prompt-engineering/best-prompt-testing-evaluation-tools)',
        '[Prompt chaining: cómo dividir tareas grandes en pasos](/es/prompt-engineering/prompt-chaining)',
        '[Zero-shot vs. few-shot prompting](/es/prompt-engineering/zero-shot-vs-few-shot)',
        '[Self-consistency prompting](/es/prompt-engineering/self-consistency-prompting)',
        '[Tree of Thought y ReAct](/es/prompt-engineering/tree-of-thought-and-react)',
      ],
    },
    faqSection: {
      id: 'faq',
      title: 'Preguntas frecuentes',
      faqs: [
        {
          q: '¿Funciona el chain-of-thought en todos los modelos?',
          a: 'No igual de bien. Wei et al. (2022) observaron que el chain-of-thought prompting solo daba mejoras en modelos de unos 100B parámetros o más, y que los modelos pequeños solían escribir pasos fluidos pero ilógicos. Los resultados varían según el modelo y la tarea, así que prueba los modelos pequeños o locales con tus propios prompts. En modelos de frontera con razonamiento integrado (Claude Opus 5.5, GPT-6.3 Astra), el modo integrado suele hacer innecesario el CoT a nivel de prompt.'
        },
        {
          q: '¿El chain-of-thought aumenta el costo?',
          a: 'Sí. El CoT a nivel de prompt aumenta los tokens de salida porque el modelo escribe el razonamiento antes de la respuesta final. Los modos de razonamiento integrados (Claude adaptive thinking, OpenAI GPT-6.3 Astra) también gastan tokens de pensamiento, que Anthropic y OpenAI facturan como tokens de salida. Prueba ambos en tu caso de uso para comparar costo y precisión.'
        },
        {
          q: '¿Cuándo debo usar CoT few-shot en lugar de zero-shot?',
          a: 'Usa CoT zero-shot primero — es la opción más simple. Pasa a few-shot (normalmente con 2–5 ejemplos) si zero-shot no es fiable o si tu dominio requiere patrones de razonamiento específicos (por ejemplo, análisis financiero con estructura de líneas estándar).'
        },
        {
          q: '¿Puedo combinar chain-of-thought con salida estructurada (JSON)?',
          a: 'Sí. Puedes pedir al modelo que muestre su razonamiento en texto plano primero, luego que produzca un objeto JSON con la respuesta final. Combina las instrucciones: "Piensa paso a paso. Luego produce tu resultado como JSON válido."'
        },
        {
          q: '¿Cuál es la diferencia entre chain-of-thought y tree-of-thought?',
          a: 'Chain-of-thought es una secuencia lineal: paso 1 → paso 2 → ... → conclusión. Tree-of-thought explora múltiples ramas (rutas de razonamiento alternativas) y poda las más débiles antes de llegar a la respuesta. Tree-of-thought puede ayudar en problemas más difíciles de tipo búsqueda, pero cuesta más (requiere múltiples llamadas al modelo).'
        },
        {
          q: '¿OpenAI GPT-6.3 Astra requiere chain-of-thought prompting?',
          a: 'Normalmente no. Los modelos de razonamiento de OpenAI, como GPT-6.3 Astra, tienen razonamiento integrado que se activa automáticamente. Normalmente no necesitas añadir instrucciones "piensa paso a paso". Solo dale a GPT-6.3 Astra el problema y establece el nivel de esfuerzo (low/medium/high/xhigh/max) para controlar cuánto presupuesto de razonamiento gastar.'
        },
        {
          q: '¿Puedo auditar el razonamiento de los modelos de razonamiento integrados?',
          a: 'Sí, pero depende del modelo. En los modelos Claude 5, el texto del pensamiento está oculto por defecto; puedes pedir un resumen a través de la API. OpenAI no expone los tokens de razonamiento en bruto y ofrece resúmenes. Para obtener un razonamiento legible en la salida, usa CoT a nivel de prompt o un modelo abierto que emita su razonamiento, como DeepSeek-V4-Pro. El razonamiento escrito es una comprobación útil, pero no prueba cómo llegó realmente el modelo a su respuesta.'
        },
        {
          q: '¿Es el chain-of-thought prompting adecuado para aplicaciones en tiempo real?',
          a: 'El CoT a nivel de prompt añade latencia (más tokens de salida = generación más lenta). Para casos de uso en tiempo real, usa modelos más pequeños con razonamiento mínimo, o usa endpoints de streaming para mostrar los tokens a medida que llegan. Los modos de razonamiento integrados pueden añadir aún más latencia; haz benchmarks de tu caso de uso específico.'
        },
        {
          q: '¿En qué se diferencia el chain-of-thought del prompt chaining?',
          a: 'El chain-of-thought prompting consiste en pedir a un modelo que razone paso a paso dentro de un único prompt. El prompt chaining divide una tarea en varios prompts separados, donde la salida de cada uno alimenta al siguiente. Se pueden combinar: usa chain-of-thought dentro de un paso de la cadena cuando ese paso necesite razonamiento de varios pasos.'
        },
        {
          q: '¿En qué consiste el chain-of-thought prompting?',
          a: 'El chain-of-thought (CoT) prompting, o cadena de pensamiento, consiste en pedir a un modelo de lenguaje que escriba los pasos intermedios de razonamiento antes de la respuesta final. Investigadores de Google (Wei et al., 2022) describieron el método con ejemplos resueltos en el prompt (CoT few-shot). Kojima et al. (2022) mostraron que una indicación como "Let\'s think step by step" también funciona sin ejemplos (CoT zero-shot).'
        },
        {
          q: '¿El CoT zero-shot siempre produce respuestas cortas?',
          a: 'No. Una indicación como "Let\'s think step by step" hace que el modelo escriba su razonamiento, así que la salida suele alargarse. Kojima et al. (2022) usaron un segundo prompt para extraer la respuesta final breve de ese razonamiento. Si quieres ver el resultado de un vistazo, pide una última línea que empiece por "Respuesta:".'
        },
      ],
    },
    sources: {
      id: 'sources',
      title: 'Fuentes y lecturas adicionales',
      items: [
        'Wei, J., Wang, X., Schuurmans, D., Bosma, M., Ichter, B., Xia, F., Chi, E., Le, Q., & Zhou, D. (2022). "Chain-of-Thought Prompting Elicits Reasoning in Large Language Models." NeurIPS 2022. [arXiv:2201.11903](https://arxiv.org/abs/2201.11903)',
        'Kojima, T., Gu, S. S., Reid, M., Matsuo, Y., & Iwasawa, Y. (2022). "Large Language Models are Zero-Shot Reasoners." NeurIPS 2022. [arXiv:2205.11916](https://arxiv.org/abs/2205.11916)',
        'Wang, X., Wei, J., Schuurmans, D., et al. (2023). "Self-Consistency Improves Chain of Thought Reasoning in Language Models." ICLR 2023. [arXiv:2203.11171](https://arxiv.org/abs/2203.11171)',
        'Zhang, Z., Zhang, A., Li, M., & Smola, A. (2022). "Automatic Chain of Thought Prompting in Large Language Models." arXiv preprint. [arXiv:2210.03493](https://arxiv.org/abs/2210.03493)',
        'Yao, S., Yu, D., Zhao, J., et al. (2023). "Tree of Thoughts: Deliberate Problem Solving with Large Language Models." NeurIPS 2023. [arXiv:2305.10601](https://arxiv.org/abs/2305.10601)',
        'Yao, S., Zhao, J., Yu, D., et al. (2023). "ReAct: Synergizing Reasoning and Acting in Language Models." ICLR 2023. [arXiv:2210.03629](https://arxiv.org/abs/2210.03629)',
        'Turpin, M., Michael, J., Perez, E., & Bowman, S. R. (2023). "Language Models Don\'t Always Say What They Think: Unfaithful Explanations in Chain-of-Thought Prompting." NeurIPS 2023. [arXiv:2305.04388](https://arxiv.org/abs/2305.04388)',
        'Anthropic. Claude API documentation: [Thinking](https://platform.claude.com/docs/en/build-with-claude/thinking) and [Extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking).',
        'OpenAI. API documentation: [Reasoning models](https://developers.openai.com/api/docs/guides/reasoning).',
        'Google. [Gemini API: Thinking](https://aistudio.google.com/docs/thinking).',
        'DeepSeek. [DeepSeek API: Thinking Mode](https://api-docs.deepseek.com/guides/thinking_mode).',
        'OpenAI. [OpenAI API: Models](https://developers.openai.com/api/docs/models).',
      ],
    },
  },
  faqSchema: {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: '¿Funciona el chain-of-thought en todos los modelos?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'No igual de bien. Wei et al. (2022) observaron que el chain-of-thought prompting solo daba mejoras en modelos de unos 100B parámetros o más, y que los modelos pequeños solían escribir pasos fluidos pero ilógicos. Los resultados varían según el modelo y la tarea, así que prueba los modelos pequeños o locales con tus propios prompts. En modelos de frontera con razonamiento integrado (Claude Opus 5.5, GPT-6.3 Astra), el modo integrado suele hacer innecesario el CoT a nivel de prompt.'
        }
      },
      {
        '@type': 'Question',
        name: '¿El chain-of-thought aumenta el costo?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Sí. El CoT a nivel de prompt aumenta los tokens de salida porque el modelo escribe el razonamiento antes de la respuesta final. Los modos de razonamiento integrados (Claude adaptive thinking, OpenAI GPT-6.3 Astra) también gastan tokens de pensamiento, que Anthropic y OpenAI facturan como tokens de salida. Prueba ambos en tu caso de uso para comparar costo y precisión.'
        }
      },
      {
        '@type': 'Question',
        name: '¿Cuándo debo usar CoT few-shot en lugar de zero-shot?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Usa CoT zero-shot primero — es la opción más simple. Pasa a few-shot (normalmente con 2–5 ejemplos) si zero-shot no es fiable o si tu dominio requiere patrones de razonamiento específicos (por ejemplo, análisis financiero con estructura de líneas estándar).'
        }
      },
      {
        '@type': 'Question',
        name: '¿Puedo combinar chain-of-thought con salida estructurada (JSON)?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Sí. Puedes pedir al modelo que muestre su razonamiento en texto plano primero, luego que produzca un objeto JSON con la respuesta final. Combina las instrucciones: "Piensa paso a paso. Luego produce tu resultado como JSON válido."'
        }
      },
      {
        '@type': 'Question',
        name: '¿Cuál es la diferencia entre chain-of-thought y tree-of-thought?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Chain-of-thought es una secuencia lineal: paso 1 → paso 2 → ... → conclusión. Tree-of-thought explora múltiples ramas (rutas de razonamiento alternativas) y poda las más débiles antes de llegar a la respuesta. Tree-of-thought puede ayudar en problemas más difíciles de tipo búsqueda, pero cuesta más (requiere múltiples llamadas al modelo).'
        }
      },
      {
        '@type': 'Question',
        name: '¿OpenAI GPT-6.3 Astra requiere chain-of-thought prompting?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Normalmente no. Los modelos de razonamiento de OpenAI, como GPT-6.3 Astra, tienen razonamiento integrado que se activa automáticamente. Normalmente no necesitas añadir instrucciones "piensa paso a paso". Solo dale a GPT-6.3 Astra el problema y establece el nivel de esfuerzo (low/medium/high/xhigh/max) para controlar cuánto presupuesto de razonamiento gastar.'
        }
      },
      {
        '@type': 'Question',
        name: '¿Puedo auditar el razonamiento de los modelos de razonamiento integrados?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Sí, pero depende del modelo. En los modelos Claude 5, el texto del pensamiento está oculto por defecto; puedes pedir un resumen a través de la API. OpenAI no expone los tokens de razonamiento en bruto y ofrece resúmenes. Para obtener un razonamiento legible en la salida, usa CoT a nivel de prompt o un modelo abierto que emita su razonamiento, como DeepSeek-V4-Pro. El razonamiento escrito es una comprobación útil, pero no prueba cómo llegó realmente el modelo a su respuesta.'
        }
      },
      {
        '@type': 'Question',
        name: '¿Es el chain-of-thought prompting adecuado para aplicaciones en tiempo real?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'El CoT a nivel de prompt añade latencia (más tokens de salida = generación más lenta). Para casos de uso en tiempo real, usa modelos más pequeños con razonamiento mínimo, o usa endpoints de streaming para mostrar los tokens a medida que llegan. Los modos de razonamiento integrados pueden añadir aún más latencia; haz benchmarks de tu caso de uso específico.'
        }
      },
      {
        '@type': 'Question',
        name: '¿En qué se diferencia el chain-of-thought del prompt chaining?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'El chain-of-thought prompting consiste en pedir a un modelo que razone paso a paso dentro de un único prompt. El prompt chaining divide una tarea en varios prompts separados, donde la salida de cada uno alimenta al siguiente. Se pueden combinar: usa chain-of-thought dentro de un paso de la cadena cuando ese paso necesite razonamiento de varios pasos.'
        }
      },
      {
        '@type': 'Question',
        name: '¿En qué consiste el chain-of-thought prompting?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'El chain-of-thought (CoT) prompting, o cadena de pensamiento, consiste en pedir a un modelo de lenguaje que escriba los pasos intermedios de razonamiento antes de la respuesta final. Investigadores de Google (Wei et al., 2022) describieron el método con ejemplos resueltos en el prompt (CoT few-shot). Kojima et al. (2022) mostraron que una indicación como "Let\'s think step by step" también funciona sin ejemplos (CoT zero-shot).'
        }
      },
      {
        '@type': 'Question',
        name: '¿El CoT zero-shot siempre produce respuestas cortas?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'No. Una indicación como "Let\'s think step by step" hace que el modelo escriba su razonamiento, así que la salida suele alargarse. Kojima et al. (2022) usaron un segundo prompt para extraer la respuesta final breve de ese razonamiento. Si quieres ver el resultado de un vistazo, pide una última línea que empiece por "Respuesta:".'
        }
      },
    ]
  },
  itemListSchema: {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Variantes de chain-of-thought',
    numberOfItems: 6,
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'CoT zero-shot',
        description: '"Let\'s think step by step" sin ejemplos. Elevó la precisión de InstructGPT en MultiArith del 17,7 % al 78,7 % (Kojima et al., 2022).'
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'CoT few-shot',
        description: 'Ejemplos resueltos con razonamiento explícito, aplicados a un problema nuevo. Nuevo estado del arte en GSM8K con un modelo de 540B (Wei et al., 2022).'
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'CoT automático',
        description: 'Genera él mismo los ejemplos a partir de preguntas diversas. Igualó o superó las demostraciones manuales en diez benchmarks (Zhang et al., 2022).'
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: 'Self-consistency',
        description: 'Varias rutas de razonamiento y votación mayoritaria. Mejora reportada de +17,9 % en GSM8K frente al CoT estándar (Wang et al., 2023).'
      },
      {
        '@type': 'ListItem',
        position: 5,
        name: 'Tree of Thoughts',
        description: 'Explora varias ramas de razonamiento y poda las débiles. Resolvió el 74 % de las tareas de Game of 24 frente al 4 % de GPT-4 con CoT (Yao et al., 2023).'
      },
      {
        '@type': 'ListItem',
        position: 6,
        name: 'ReAct',
        description: 'Intercala razonamiento con acciones externas como llamadas a APIs, búsquedas o ejecución de código. Ideal con datos en tiempo real o verificación.'
      },
    ]
  },
},
    ar: {
      designSkin: 'hub',
  freshness_tier: 'semi_annual',
  theme: 'Techniques',
      heroImage: '/images/chain-of-thought-prompting-overview-hero-ar.webp',
  title: 'توجيه سلسلة الأفكار: اجعل الذكاء الاصطناعي يُظهر استدلاله',
  intro: 'توجيه سلسلة الأفكار تقنية تطلب فيها صراحةً من النموذج إظهار خطوات استدلاله بدلًا من القفز مباشرةً إلى الإجابة النهائية. هذا يجعل القرارات المعقدة أسهل للتدقيق والتصحيح والتحسين بمرور الوقت.',
  leadAnswerBlock: '**يطلب توجيه سلسلة الأفكار (CoT) من نموذج الذكاء الاصطناعي أن يعرض استدلاله خطوةً بخطوة قبل الإجابة النهائية.** وهو يحسّن الدقة في الرياضيات والمنطق والمهام متعددة الخطوات، وتزداد فائدته في النماذج التي لا تملك وضع استدلال مدمجًا.',
  publishDate: '2026-03-26',
  dateModified: '2026-12-13',
  lastFactChecked: '2026-12-13',
  readTime: '١٣ دقيقة للقراءة',
  seoTitle: 'توجيه سلسلة الأفكار (CoT): أمثلة ومتى تستخدمه',
  metaDescription: 'تعرّف على توجيه سلسلة الأفكار (CoT) الذي يجعل النموذج يستدل خطوة بخطوة، مع أمثلة عملية والأبحاث الداعمة ومتى تغني أوضاع الاستدلال المدمجة عنه.',
  educationalLevel: 'متوسط',
  primaryTerm: 'توجيه سلسلة الأفكار',
  audience: 'المطورون وعلماء البيانات والفرق التي تعمل مع GPT-6 وClaude وGemini أو LLMs المحلية',
  next_refresh_due: '2027-05-02',
  aboutTopics: ['توجيه سلسلة الأفكار', 'الاستدلال المنظَّم', 'هندسة التعليمات', 'نماذج الاستدلال'],
  toc: [
    { label: 'النقاط الرئيسية', anchor: '#key-takeaways' },
    { label: 'حقائق سريعة', anchor: '#quick-facts' },
    { label: 'ما هو توجيه سلسلة الأفكار؟', anchor: '#what-is-chain-of-thought' },
    { label: 'لماذا يهم', anchor: '#why-it-matters' },
    { label: 'متى يُساعد (ومتى لا)', anchor: '#when-it-helps' },
    { label: 'مثال: بدون CoT ومعه', anchor: '#example-without-vs-with' },
    { label: 'مثال رياضي: حساب الإيرادات', anchor: '#math-example' },
    { label: 'كيفية كتابة تعليمات فعَّالة', anchor: '#how-to-write' },
    { label: 'مثال على الاستدلال', anchor: '#reasoning-example' },
    { label: 'سلسلة الأفكار في PromptQuorum', anchor: '#in-promptquorum' },
    { label: 'كيفية استخدام CoT', anchor: '#how-to-start' },
    { label: 'CoT مقابل نماذج الاستدلال المُدمَجة', anchor: '#reasoning-models' },
    { label: 'متغيرات سلسلة الأفكار', anchor: '#cot-variants' },
    { label: 'مقارنة النماذج', anchor: '#model-comparison' },
    { label: 'قراءة ذات صلة', anchor: '#related-reading' },
    { label: 'الأسئلة الشائعة', anchor: '#faq' },
    { label: 'المصادر', anchor: '#sources' },
  ],
  schema: {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    url: 'https://www.promptquorum.com/ar/prompt-engineering/chain-of-thought-prompting',
    inLanguage: 'ar',
    headline: 'توجيه سلسلة الأفكار: اجعل الذكاء الاصطناعي يُظهر استدلاله',
    description: 'ما هو توجيه سلسلة الأفكار، ومتى يُساعد، وكيف تُنظِّم التعليمات لجعل النماذج تُظهر استدلالها بوضوح.',
    datePublished: '2026-03-26',
    dateModified: '2026-12-13',
    keywords: ['توجيه سلسلة الأفكار', 'الاستدلال خطوة بخطوة', 'هندسة التعليمات', 'نماذج الاستدلال', 'التفكير الممتد'],
    author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
    publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
    about: [
      { '@type': 'Thing', name: 'توجيه سلسلة الأفكار', 'sameAs': 'https://www.wikidata.org/wiki/Q135305651' },
      { '@type': 'Thing', name: 'النماذج اللغوية الكبيرة', 'sameAs': 'https://www.wikidata.org/wiki/Q115305900' },
      { '@type': 'Thing', name: 'الاستدلال' },
      { '@type': 'Thing', name: 'المخرجات المنظَّمة' },
    ],
    'proficiencyLevel': 'متوسط',
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['.article-intro', '.key-takeaways'],
    },
  },
  sections: {
    tldr: {
      isTldr: true,
      title: 'النقاط الرئيسية',
      items: [
        '**توجيه سلسلة الأفكار يطلب من النماذج إظهار خطوات الاستدلال قبل إعطاء إجابة نهائية**، مما يُحسِّن الدقة في مهام الرياضيات والمنطق والخطوات المتعددة.',
        'CoT بدون أمثلة ("فكِّر خطوةً بخطوة") هو الخيار الأبسط ويفيد خصوصًا في النماذج الأكبر. CoT مع أمثلة محلولة أكثر موثوقية.',
        'في 2026، النماذج القادرة على الاستدلال مثل Claude Opus 5.5 ونماذج الاستدلال من OpenAI (مثل GPT-6.3 Astra) تمتلك **أوضاع استدلال مُدمَجة** تجعل CoT على مستوى التعليمات غير ضروري في الغالب؛ وعادةً لست بحاجة إلى قول "فكِّر خطوةً بخطوة" في هذه النماذج.',
        'يزيد CoT عدد رموز الإخراج وبالتالي التكلفة. كما تستهلك أوضاع الاستدلال المدمجة رموز تفكير تحتسبها Anthropic وOpenAI بسعر رموز الإخراج.',
        'استخدم CoT على مستوى التعليمات في النماذج التي لا تملك وضع استدلال مدمجًا، مثل كثير من النماذج الصغيرة والمحلية، لاستدلال منخفض التكلفة. وفي النماذج المتقدمة يمنح وضع الاستدلال المدمج عادةً دقة أعلى في المهام الصعبة من التعليمة العادية؛ فقارن بين الاثنين على مهمتك الخاصة.',
        'CoT أكثر قيمةً في الرياضيات والمنطق والتخطيط وتحليل السبب الجذري. أغفله في التصنيف البسيط والإجابات القصيرة والكتابة السريعة.',
      ]
    },
    quickFacts: {
      id: 'quick-facts',
      title: 'حقائق سريعة',
      snippets: [
        { type: 'in-one-sentence', text: 'يطلب أسلوب سلسلة التفكير من النموذج أن يمرّ بخطوات وسيطة قبل الإجابة، ما يحسّن الدقة في الاستدلال متعدد الخطوات مقابل استهلاك رموز أكثر واستجابات أبطأ.' },
        { type: 'in-plain-terms', text: 'إنه أن تطلب من النموذج أن يُظهر خطوات حلّه. حين يفكر بصوت مسموع قد يلتقط بعض أخطائه في منتصف الطريق بدل أن يطلق تخميناً واثقاً؛ ولهذا يفيد في الرياضيات والمنطق ولا يضيف الكثير عند البحث عن معلومة.' },
      ],
      numberedItems: [
        '**قدّمه:** Wei وآخرون (2022)، Google Research (Brain Team) — ورقة NeurIPS 2022',
        '**النتيجة الأبرز:** رفع CoT بلا أمثلة ("Let\'s think step by step") دقة InstructGPT (text-davinci-002) على MultiArith من 17.7% إلى 78.7% (Kojima وآخرون، 2022)',
        '**عبارة التفعيل:** "دعنا نفكِّر خطوةً بخطوة" (بدون أمثلة) أو أمثلة محلولة (مع أمثلة)',
        '**التطور في 2026:** أوضاع الاستدلال المدمجة (OpenAI GPT-6.3 Astra وClaude adaptive thinking) تؤتمت CoT داخليًا',
        '**أثر التكلفة:** CoT على مستوى التعليمات = رموز مخرجات أكثر؛ أوضاع الاستدلال = ميزانية رموز تفكير منفصلة',
        '**أفضل النماذج لـ CoT على مستوى التعليمات:** النماذج بلا وضع استدلال مدمج، مثل إصدار instruct من Llama 4 Scout وكثير من النماذج المحلية الصغيرة',
      ]
    },
    whatIsChainOfThought: {
      id: 'what-is-chain-of-thought',
      title: 'ما هو توجيه سلسلة الأفكار',
      content: [
        '**توجيه سلسلة الأفكار يطلب من النموذج الاستدلال خطوةً بخطوة قبل الوصول إلى استنتاج نهائي.** بدلًا من إرجاع "الإجابة" فحسب، يكتب النموذج حسابات وسيطة وخطوات منطقية وشروحات.',
        'يمكنك تفعيل هذا السلوك بتعليمات مثل "فكِّر خطوةً بخطوة" أو "أظهر استدلالك" أو بتقديم أمثلة محلولة يكون فيها الاستدلال صريحًا. النتيجة أثر مكتوب يمكنك قراءته والتحقق منه، وإن كان لا يعكس دائمًا الطريقة التي توصَّل بها النموذج فعليًا إلى إجابته ([Turpin وآخرون، 2023](https://arxiv.org/abs/2305.04388)).',
      ],
    },
    whyItMatters: {
      id: 'why-it-matters',
      title: 'لماذا يهم توجيه سلسلة الأفكار',
      content: [
        '**توجيه سلسلة الأفكار مهم لأنه يجعل سلوك النموذج أكثر شفافيةً في المهام التي تنطوي على استدلال متعدد الخطوات.** حين ترى كل خطوة، يمكنك اكتشاف سوء الفهم والافتراضات المفقودة والأخطاء الحسابية.',
        'هذا قيِّم بشكل خاص في مجالات مثل التحليل والتخطيط وحل المشكلات. بدلًا من مخرجات معتمة، تحصل على رواية يمكنك التحقق منها أو تصحيحها أو إعادة استخدامها كوثائق.',
      ],
      callouts: [
        {
          type: 'info',
          label: 'يعمل مع النماذج المحلية',
          text: 'تعتمد فائدة سلسلة الأفكار على حجم النموذج: وجد Wei وآخرون (2022) أنها لم تفد إلا النماذج التي تبلغ نحو 100B معامل فأكثر، وأن النماذج الأصغر كثيرًا ما كتبت خطوات سلسة لكنها غير منطقية. تتفاوت النتائج بحسب النموذج والمهمة، فاختبر النماذج المحلية بتعليماتك الخاصة عبر [Ollama أو LM Studio](https://www.promptquorum.com/local-llms).'
        }
      ],
    },
    whenItHelps: {
      id: 'when-it-helps',
      title: 'متى يُساعد سلسلة الأفكار (ومتى لا)',
      content: [
        '**توجيه سلسلة الأفكار يُساعد أكثر في المهام التي تنقسم طبيعيًا إلى خطوات واضحة، لكنه ليس ضروريًا لكل تعليمة.** يتألق حين يكون المسار بأهمية الوجهة.',
        'استدلال سلسلة الأفكار هو ما يُجعِل وكيلًا باستدعاءات أدوات موثوقًا في مهام متعددة الخطوات. لمكدس وكلاء محلي مع MCP، راجع [وكلاء الذكاء الاصطناعي المحلية مع MCP](/ar/power-local-llm/local-ai-agents-with-mcp).',
        'حالات الاستخدام الجيدة تشمل:',
      ],
      items: [
        'مسائل الرياضيات والاستدلال الكمي.',
        'الألغاز المنطقية متعددة الخطوات أو تحليل القرارات.',
        'تحليل السبب الجذري ومراجعات ما بعد الحوادث ومناقشات المقايضات.',
        'مهام التخطيط حيث يجب أن تكون تسلسل الإجراءات صريحًا.',
      ],
    },
    whenItDoesntHelp: {
      content: [
        'للتصنيف البسيط والكتابة السريعة والإجابات الواقعية القصيرة، كثيرًا ما تُضيف سلسلة الأفكار إسهابًا بدون قيمة إضافية تُذكر. في المجالات الحساسة، قد ترغب أيضًا في إبقاء الاستدلال داخليًا وإظهار الإجابة النهائية فقط للمستخدمين.',
      ],
    },
    example: {
      id: 'example-without-vs-with',
      title: 'مثال: بدون سلسلة الأفكار ومعها',
      content: [
        '**الفرق يتضح حين تقارن تعليمة إجابة مباشرة بأخرى تطلب الاستدلال صراحةً.** إليك مثال قرار بسيط.',
        '**[تعليمة ضعيفة]**',
        '"ما المشروع الذي يجب أن نُعطيه الأولوية في الربع القادم؟"',
        '**[تعليمة مُحسَّنة]**',
        '"أنت مدير عمليات منتج. لدينا ثلاثة مشاريع مرشَّحة للربع القادم. استخدم استدلال سلسلة الأفكار لتقرير أي مشروع تُعطيه الأولوية. 1) اسرد معايير القرار التي ستستخدمها (مثل تأثير الإيرادات والمخاطر والتوافق مع الاستراتيجية). 2) قيِّم كل مشروع مقابل هذه المعايير خطوةً بخطوة. 3) قدِّم توصية واضحة وبرِّرها في 3-5 جمل. في النهاية، قدِّم إجابةً نهائية قصيرة تبدأ بـ `التوصية:` في سطر منفصل."',
        'في النسخة "المُحسَّنة"، يشرح النموذج كيف اختار معاييره وكيف يُقيِّم كل مشروع ثم يُصدِر توصيةً يمكنك التشكيك فيها أو قبولها.',
      ],
    },
    reasoningExample: {
      id: 'reasoning-example',
      title: 'مثال على الاستدلال بسلسلة الأفكار: بدون أمثلة ومع أمثلة',
      content: [
        '**يُظهر مثال سلسلة الأفكار الخطوات بين السؤال والإجابة.** يمكنك نسخ التعليمتين أدناه؛ الإجابات للتوضيح فقط وليست مخرجات مسجَّلة من نموذج محدد.',
        '**تعليمة Zero-shot:** «قاعة محجوزة من الساعة 9:40 لثلاث جلسات مدة كل منها 35 دقيقة، مع استراحة 10 دقائق بين الجلسات. متى تنتهي الجلسة الأخيرة؟ لنفكر خطوة بخطوة.»',
        '**إجابة توضيحية:** «1) الجلسات: 3 × 35 = 105 دقائق. 2) الاستراحات: بين ثلاث جلسات استراحتان، أي 2 × 10 = 20 دقيقة. 3) المجموع: 125 دقيقة، أي ساعتان و5 دقائق. 4) 9:40 + 2:05 = 11:45. الإجابة: 11:45.»',
        '**تعليمة Few-shot:** «س: لدى متجر 4 علب في كل منها 12 قلمًا وباع 17 قلمًا. كم قلمًا بقي؟ ج: 4 × 12 = 48 قلمًا. 48 − 17 = 31. الإجابة 31. س: لدى مستودع 6 منصات على كل منها 24 عبوة وشحن 50 عبوة. كم عبوة بقيت؟ ج:»',
        '**إجابة توضيحية:** «6 × 24 = 144 عبوة. 144 − 50 = 94. الإجابة 94.»',
      ],
    },
    howToWrite: {
      id: 'how-to-write',
      title: 'كيفية كتابة تعليمات سلسلة الأفكار الفعَّالة',
      content: [
        '**لكتابة تعليمات سلسلة أفكار فعَّالة، يجب تحديد بنية الاستدلال وبنية الإجابة النهائية.** الطلبات المبهمة مثل "اشرح أكثر" أقل موثوقية من التعليمات المحددة.',
        'نمط عملي هو:',
      ],
      items: [
        'أخبر النموذج بدوره (مثلًا "أنت محلل بيانات كبير.").',
        'حدِّد أنه يجب أن يفكر خطوةً بخطوة أو يستخدم سلسلة الأفكار.',
        'عرِّف أقسام الاستدلال التي تتوقعها (مثلًا افتراضات وحسابات ومقارنة واستنتاج).',
        'اطلب إجابةً نهائية قصيرة ومحدَّدة بوضوح في النهاية حتى تتمكن من استخدامها بسرعة.',
      ],
    },
    howtWriteNote: {
      content: [
        'هذا يفصل الاستدلال التفصيلي عن المخرجات الموجزة، وهو مفيد حين تُدمِج النتائج في أدوات أو تقارير أخرى.',
      ],
    },
    inPromptQuorum: {
      id: 'in-promptquorum',
      title: 'توجيه سلسلة الأفكار في PromptQuorum',
      content: [
        '**PromptQuorum أداة إرسال ذكاء اصطناعي متعدد النماذج حيث يمكنك تطبيق توجيه سلسلة الأفكار باتساق عبر نماذج مختلفة.** تكتب تعليمةً منظَّمة لسلسلة الأفكار وترسلها إلى عدة مزودين بالتوازي.',
        'في PromptQuorum يمكنك:',
      ],
      items: [
        'الجمع بين تعليمات سلسلة الأفكار وأُطر موجَّهة نحو الاستدلال مثل TRACE أو APE لضمان تسمية خطوات التفكير صراحةً.',
        'مقارنة كيفية تعامل نماذج مختلفة مع نفس مهمة الاستدلال وفحص آثار خطواتها جنبًا إلى جنب.',
        'حفظ تعليمات سلسلة الأفكار كقوالب للتحليلات المتكررة ومراجعات الحوادث أو القرارات الاستراتيجية.',
      ],
    },
    inPromptQuorumClosing: {
      content: [
        'هذا يُحوِّل توجيه سلسلة الأفكار من حيلة عرضية إلى جزء قابل للتكرار من عملية اتخاذ القرار.',
      ],
    },
    howToStart: {
      id: 'how-to-start',
      title: 'كيفية استخدام CoT',
      numberedItems: [
        '**في مهام المنطق والاستدلال أو التصحيح، اطلب من النموذج "التفكير خطوةً بخطوة" قبل الإجابة.** بدلًا من "ما الخطأ؟" اسأل "تتبَّع التنفيذ خطوةً بخطوة، ثم حدِّد الخطأ."',
        '**قدِّم مثالًا محلولًا يُظهر الاستدلال خطوةً بخطوة.** لا تصفه فحسب — أظهر للنموذج كيف يبدو الاستدلال خطوةً بخطوة. مثال: "أولًا، أراجع توقيع الدالة... ثم أتتبَّع الاستدعاء الأول بالمدخلات X..."',
        '**استخدم تعليمات صريحة مثل "دعنا نفكِّر خطوةً بخطوة" أو "أولًا، حدِّد... ثم..."** هذه تُفعِّل استدلالًا أكثر تأمُّلًا في النموذج.',
        '**للمشكلات المعقدة، اطلب من النموذج تتبُّع المخرجات الوسيطة.** مثال: "تتبَّع تنفيذ هذه الدالة بالمدخل [5]. أظهر قيمة كل متغير بعد كل سطر."',
        '**اجمع CoT مع مخرجات قابلة للتحقق: اطلب من النموذج إظهار عمله حتى تتمكن من مراجعته.** "اشرح استدلالك في كل خطوة. إذا ارتكبت خطأً، يجب أن يكون مرئيًا في العمل الذي تُظهره."',
      ],
    },
    mathExample: {
      id: 'math-example',
      title: 'مثال رياضي: حساب الإيرادات',
      content: [
        '**بدون CoT، قد يُعطي النموذج إجابةً نهائية واحدة. مع CoT، يُظهر النموذج الحسابات خطوةً بخطوة.**',
        '**بدون CoT:**',
        '"عميل يشتري 50 وحدة بسعر $15 لكل منها، لكن يحصل على خصم 10%. كم يدفع؟"',
        'النموذج: "$675"',
        '**مع CoT:**',
        '"عميل يشتري 50 وحدة بسعر $15 لكل منها، لكن يحصل على خصم 10%. اعمل هذا خطوةً بخطوة: 1) احسب المجموع الفرعي. 2) احسب مبلغ الخصم. 3) اطرح الخصم من المجموع الفرعي للحصول على السعر النهائي."',
        'النموذج: "1) المجموع الفرعي = 50 × $15 = $750. 2) الخصم = 10% من $750 = $75. 3) السعر النهائي = $750 − $75 = $675."',
        'كلاهما يُعطيان نفس الإجابة، لكن نسخة CoT تُتيح رؤية الرياضيات واكتشاف الأخطاء (مثلًا إذا حسب أحدهم 10% من $750 بشكل خاطئ).',
      ],
    },
    reasoningModels: {
      id: 'reasoning-models',
      title: 'CoT مقابل نماذج الاستدلال المُدمَجة (2026)',
      content: [
        '**في 2026، النماذج القادرة على الاستدلال — Claude Opus 5.5 ونماذج الاستدلال من OpenAI (مثل GPT-6.3 Astra) وGemini 4 Carbon — تمتلك أوضاع استدلال مُدمَجة تُدخِل سلسلة الأفكار تلقائيًا.** لست بحاجة عادةً إلى إضافة تعليمات "فكِّر خطوةً بخطوة" في هذه النماذج.',
        '**متى تستخدم CoT على مستوى التعليمات:** النماذج بلا وضع استدلال مدمج (مثل إصدار instruct من Llama 4 Scout)، والنماذج المحلية، والنماذج التي أُوقف فيها التفكير أو ضُبط على جهد منخفض، أو عندما تريد تجنب تكلفة رموز التفكير الإضافية.',
        '**متى تستخدم أوضاع الاستدلال المدمجة:** المهام الصعبة في النماذج المتقدمة، حيث يتفوق الوضع المدمج عادةً على التعليمة العادية (قارن بين الاثنين على مهمتك الخاصة)، والمهام الرياضية الثقيلة، والتحليل المعقد. تحتسب Claude وOpenAI رموز الاستدلال (التفكير) بسعر رموز الإخراج، فتنمو التكلفة بقدر مدة تفكير النموذج. اختبر تعليمات CoT في [وحدة تحكم Anthropic](https://platform.claude.com/) أو [OpenAI Playground](https://platform.openai.com/playground) قبل النشر.',
      ],
      columns: ['النهج', 'الأفضل لـ', 'التكلفة', 'الشفافية', 'النماذج'],
      rows: [
        { 'النهج': 'CoT على مستوى التعليمات ("فكِّر خطوةً بخطوة")', 'الأفضل لـ': 'النماذج الصغيرة وLLMs المحلية والمهام الحساسة للتكلفة', 'التكلفة': 'يزيد رموز المخرجات', 'الشفافية': 'كاملة: الخطوات مرئية في المخرجات', 'النماذج': 'Llama 4 Scout instruct والنماذج المحلية الصغيرة' },
        { 'النهج': 'Claude adaptive thinking (Opus 5.5, Sonnet 5.5)', 'الأفضل لـ': 'التحليل المعقد', 'التكلفة': 'رموز التفكير تُحتسب كرموز إخراج', 'الشفافية': 'ملخصات عبر API عند الطلب', 'النماذج': 'Claude Opus 5.5, Claude Sonnet 5.5' },
        { 'النهج': 'OpenAI GPT-6.3 Astra', 'الأفضل لـ': 'المشكلات الأصعب (رياضيات وكود ومسابقات)', 'التكلفة': 'رموز الاستدلال تُحتسب كرموز إخراج', 'الشفافية': 'الاستدلال الخام مخفي والملخصات متاحة', 'النماذج': 'OpenAI GPT-6.3 Astra' },
        { 'النهج': 'Gemini 4 Carbon', 'الأفضل لـ': 'التكامل مع Google Cloud ونظام Gemini البيئي', 'التكلفة': 'رموز التفكير تُحتسب كرموز إخراج', 'الشفافية': 'معامل thinking_level (LOW وMEDIUM وHIGH)', 'النماذج': 'Gemini 4 Carbon' },
        { 'النهج': 'DeepSeek-V4-Pro', 'الأفضل لـ': 'خيار الأوزان المفتوحة والاستدلال المستضاف ذاتيًا', 'التكلفة': 'أوزان مفتوحة (MIT)؛ تكاليف العتاد أو API', 'الشفافية': 'يُعاد نص الاستدلال مع الإجابة', 'النماذج': 'DeepSeek-V4-Pro' },
      ],
      callouts: [
        {
          type: 'tip',
          label: 'نصيحة احترافية',
          text: 'إذا كنت تبني مع مراعاة التكلفة، استخدم CoT على مستوى التعليمات في النماذج الأصغر. إذا كنت تبني للدقة في المشكلات الصعبة، استخدم GPT-6.3 Astra أو Claude adaptive thinking ودع النموذج يُدير الاستدلال داخليًا.'
        }
      ],
    },
    cotVariants: {
      id: 'cot-variants',
      title: 'متغيرات وامتدادات سلسلة الأفكار',
      content: [
        '**إلى جانب النمط الأساسي "فكِّر خطوةً بخطوة"، طوَّر الباحثون عدة متغيرات لـ CoT، كل منها مُحسَّن لأنواع مختلفة من المشكلات.**',
      ],
      items: [
        '**CoT بلا أمثلة (Kojima وآخرون، 2022):** أضف "Let\'s think step by step" دون أمثلة. يفيد خصوصًا في النماذج الأكبر وهو الأبسط تنفيذًا. في الورقة رفع دقة InstructGPT (text-davinci-002) على MultiArith من 17.7% إلى 78.7% وعلى GSM8K من 10.4% إلى 40.7%.',
        '**CoT بأمثلة (Wei وآخرون، 2022):** اعرض بضعة أمثلة محلولة باستدلال صريح ثم اطلب من النموذج تطبيق النمط على مسألة جديدة. أكثر موثوقية من النهج بلا أمثلة لكنه يتطلب كتابة الأمثلة يدويًا. بثمانية أمثلة حقق نموذج بحجم 540B معامل مستوى جديدًا على اختبار الرياضيات GSM8K متفوقًا على GPT-3 المضبوط مع مدقِّق.',
        '**CoT التلقائي (Zhang وآخرون، 2022):** يولّد الأمثلة المحلولة بنفسه بأخذ عينات من أسئلة متنوعة والإجابة عنها بعبارة النهج بلا أمثلة. في عشرة اختبارات استدلال مع GPT-3 طابق الأمثلة المكتوبة يدويًا أو تفوق عليها.',
        '**[Self-consistency](/ar/prompt-engineering/self-consistency-prompting) (Wang وآخرون، 2023):** ولّد عدة مسارات استدلال CoT مستقلة ثم خذ تصويت الأغلبية على الإجابة النهائية. تذكر الورقة مكاسب على CoT القياسي بلغت +17.9% في GSM8K و+11.0% في SVAMP و+12.2% في AQuA و+6.4% في StrategyQA و+3.9% في ARC-Challenge.',
        '**[Tree of Thoughts](/ar/prompt-engineering/tree-of-thought-and-react) (Yao وآخرون، 2023):** بدل سلسلة خطية يستكشف عدة فروع استدلال ويقلّم الضعيف منها. في مهمة Game of 24 حلّ GPT-4 مع CoT نسبة 4% من المهام مقابل 74% مع Tree of Thoughts. مناسب للتخطيط والبحث والألغاز.',
        '**[ReAct](/ar/prompt-engineering/tree-of-thought-and-react) (Yao وآخرون، 2023):** يمزج الاستدلال بإجراءات خارجية (استدعاء واجهات API، البحث في قواعد البيانات، تشغيل الشيفرة) ويعيد النتائج إلى خطوة الاستدلال التالية. الأفضل للمهام الواقعية التي تحتاج بيانات حية أو تحققًا.',
      ],
    },
    modelComparison: {
      id: 'model-comparison',
      title: 'مقارنة النماذج: كيف تتعامل مع CoT (2026)',
      columns: ['النموذج', 'CoT على مستوى التعليمات', 'الاستدلال المُدمَج', 'أفضل حالة استخدام', 'التكلفة (تقريبًا)'],
      rows: [
        { 'النموذج': 'Claude Opus 5.5', 'CoT على مستوى التعليمات': 'غير ضروري غالبًا', 'الاستدلال المُدمَج': 'Adaptive thinking', 'أفضل حالة استخدام': 'تحليل معمّق', 'التكلفة (تقريبًا)': 'أعلى (مدخلات + مخرجات + رموز التفكير)' },
        { 'النموذج': 'Claude Sonnet 5.5', 'CoT على مستوى التعليمات': 'غير ضروري غالبًا', 'الاستدلال المُدمَج': 'Adaptive thinking', 'أفضل حالة استخدام': 'توازن الدقة/التكلفة', 'التكلفة (تقريبًا)': 'متوسط' },
        { 'النموذج': 'Claude Haiku 5.5', 'CoT على مستوى التعليمات': 'غير ضروري غالبًا', 'الاستدلال المُدمَج': 'Adaptive thinking', 'أفضل حالة استخدام': 'استدلال سريع واقتصادي', 'التكلفة (تقريبًا)': 'منخفض' },
        { 'النموذج': 'OpenAI GPT-6.3 Astra', 'CoT على مستوى التعليمات': 'غير ضروري غالبًا', 'الاستدلال المُدمَج': 'مستويات جهد (low وmedium وhigh وxhigh وmax)', 'أفضل حالة استخدام': 'مشكلات مستوى المسابقات', 'التكلفة (تقريبًا)': 'رموز الاستدلال تُحتسب كإخراج (راجع الأسعار)' },
        { 'النموذج': 'GPT-6 Luna', 'CoT على مستوى التعليمات': 'اختياري', 'الاستدلال المُدمَج': 'جهد استدلال قابل للضبط', 'أفضل حالة استخدام': 'نشر اقتصادي', 'التكلفة (تقريبًا)': 'يركّز على الكفاءة (راجع الأسعار)' },
        { 'النموذج': 'Gemini 4 Carbon', 'CoT على مستوى التعليمات': 'يعمل', 'الاستدلال المُدمَج': 'مستويات التفكير (معامل thinking_level)', 'أفضل حالة استخدام': 'التكامل مع Google Cloud', 'التكلفة (تقريبًا)': '4 $ / 20 $ لكل مليون رمز (إدخال/إخراج)' },
        { 'النموذج': 'Gemini Flash', 'CoT على مستوى التعليمات': 'اختياري', 'الاستدلال المُدمَج': 'مستويات تفكير قابلة للضبط', 'أفضل حالة استخدام': 'استجابات سريعة', 'التكلفة (تقريبًا)': 'منخفض' },
        { 'النموذج': 'DeepSeek-V4-Pro', 'CoT على مستوى التعليمات': 'غير ضروري غالبًا', 'الاستدلال المُدمَج': 'وضع التفكير يعيد نص الاستدلال', 'أفضل حالة استخدام': 'أوزان مفتوحة واستضافة ذاتية', 'التكلفة (تقريبًا)': 'أوزان بترخيص MIT؛ تُضاف تكاليف العتاد' },
        { 'النموذج': 'Llama 4', 'CoT على مستوى التعليمات': 'مُوصى به', 'الاستدلال المُدمَج': 'لا يوجد في إصدارات instruct الأساسية', 'أفضل حالة استخدام': 'نشر محلي وخصوصية', 'التكلفة (تقريبًا)': 'استضافة ذاتية (يعتمد على الحوسبة)' },
      ],
    },
    relatedReading: {
      id: 'related-reading',
      title: 'قراءة ذات صلة',
      items: [
        '[ما هي هندسة التعليمات؟ دليل شامل 2026](/ar/prompt-engineering/what-is-prompt-engineering)',
        '[المخرجات المنظَّمة وتوجيه JSON Schema](/ar/prompt-engineering/structured-output-and-json-mode)',
        '[هلوسات الذكاء الاصطناعي: لماذا يخترع الأشياء](/ar/prompt-engineering/ai-hallucinations-why-ai-makes-things-up)',
        '[التوجيه المقيَّد: تحديد مخرجات النموذج](/ar/prompt-engineering/constrained-prompting)',
        '[كيفية بناء نظام إرسال متعدد النماذج](/ar/prompt-engineering/multi-model-prompt-testing-workflows)',
        '[إطار اختبار وتقييم التعليمات](/ar/prompt-engineering/best-prompt-testing-evaluation-tools)',
        '[ربط البرومبتات: تقسيم المهام الكبيرة إلى خطوات](/ar/prompt-engineering/prompt-chaining)',
        '[التوجيه الصفري مقابل التوجيه بأمثلة قليلة](/ar/prompt-engineering/zero-shot-vs-few-shot)',
        '[برومبت الاتساق الذاتي](/ar/prompt-engineering/self-consistency-prompting)',
        '[Tree of Thought وReAct](/ar/prompt-engineering/tree-of-thought-and-react)',
      ],
    },
    faqSection: {
      id: 'faq',
      title: 'الأسئلة الشائعة',
      faqs: [
        {
          q: 'هل تعمل سلسلة الأفكار في جميع النماذج؟',
          a: 'ليس بالقدر نفسه. وجد Wei وآخرون (2022) أن توجيه سلسلة الأفكار لم يحقق مكاسب إلا في النماذج التي تبلغ نحو 100B معامل فأكثر، وأن النماذج الأصغر كثيرًا ما كتبت خطوات سلسة لكنها غير منطقية. تتفاوت النتائج بحسب النموذج والمهمة، فاختبر النماذج الصغيرة أو المحلية بتعليماتك الخاصة. وفي النماذج المتقدمة ذات الاستدلال المدمج (Claude Opus 5.5 وGPT-6.3 Astra) كثيرًا ما يغني الوضع المدمج عن CoT على مستوى التعليمات.'
        },
        {
          q: 'هل تزيد سلسلة الأفكار التكلفة؟',
          a: 'نعم. يزيد CoT على مستوى التعليمات رموز الإخراج لأن النموذج يكتب استدلاله قبل الإجابة النهائية. كما تستهلك أوضاع الاستدلال المدمجة (Claude adaptive thinking وOpenAI GPT-6.3 Astra) رموز تفكير تحتسبها Anthropic وOpenAI بسعر رموز الإخراج. اختبر الخيارين على حالتك لمقارنة التكلفة بالدقة.'
        },
        {
          q: 'متى يجب استخدام CoT مع أمثلة بدلًا من بلا أمثلة؟',
          a: 'ابدأ بـ CoT بلا أمثلة أولًا — فهو الخيار الأبسط. انتقل إلى الأمثلة (عادةً مع 2-5 أمثلة) إذا كان بلا أمثلة غير موثوق أو إذا كان مجالك يتطلب أنماط استدلال محددة (مثلًا التحليل المالي ببنية سطر قياسية).'
        },
        {
          q: 'هل يمكنني الجمع بين سلسلة الأفكار والمخرجات المنظَّمة (JSON)؟',
          a: 'نعم. يمكنك طلب إظهار النموذج استدلاله بنص عادي أولًا، ثم إنتاج كائن JSON بالإجابة النهائية. اجمع التعليمات: "فكِّر خطوةً بخطوة. ثم قدِّم نتيجتك كـ JSON صالح."'
        },
        {
          q: 'ما الفرق بين سلسلة الأفكار وشجرة الأفكار؟',
          a: 'سلسلة الأفكار تسلسل خطي: خطوة 1 → خطوة 2 → ... → استنتاج. شجرة الأفكار تستكشف فروعًا متعددة (مسارات استدلال بديلة) وتُقلِّم الأضعف قبل الوصول إلى الإجابة. قد تفيد شجرة الأفكار في المسائل الأصعب الشبيهة بالبحث، لكنها أكثر تكلفةً (تتطلب استدعاءات نموذج متعددة).'
        },
        {
          q: 'هل يتطلب OpenAI GPT-6.3 Astra توجيه سلسلة الأفكار؟',
          a: 'عادةً لا. نماذج الاستدلال من OpenAI، مثل GPT-6.3 Astra، تمتلك استدلالًا مُدمَجًا يُفعَّل تلقائيًا. عادةً لست بحاجة إلى إضافة تعليمات "فكِّر خطوةً بخطوة". فقط أعطِه المشكلة وحدِّد مستوى الجهد (low/medium/high/xhigh/max) للتحكم في حجم ميزانية الاستدلال المُنفَق.'
        },
        {
          q: 'هل يمكنني تدقيق استدلال نماذج الاستدلال المُدمَجة؟',
          a: 'نعم، لكن ذلك يعتمد على النموذج. في نماذج Claude 5 يكون نص التفكير مخفيًا افتراضيًا، ويمكنك طلب ملخص له عبر API. أما OpenAI فلا تكشف رموز الاستدلال الخام وتقدم ملخصات بدلًا منها. وللحصول على استدلال يمكن قراءته في المخرجات استخدم CoT على مستوى التعليمات أو نموذجًا مفتوحًا يعرض استدلاله مثل DeepSeek-V4-Pro. الاستدلال المكتوب وسيلة تحقق مفيدة، لكنه ليس دليلًا على الطريقة التي وصل بها النموذج فعليًا إلى إجابته.'
        },
        {
          q: 'هل توجيه سلسلة الأفكار مناسب لتطبيقات الوقت الفعلي؟',
          a: 'CoT على مستوى التعليمات يُضيف زمن استجابة (رموز مخرجات أكثر = توليد أبطأ). لحالات الاستخدام في الوقت الفعلي، استخدم نماذج أصغر باستدلال أدنى حدًا، أو استخدم نقاط نهاية البث لإظهار الرموز أثناء وصولها. أوضاع الاستدلال المُدمَجة يمكن أن تُضيف زمن استجابة أكثر؛ قِس أداء حالة استخدامك المحددة.'
        },
        {
          q: 'ما الفرق بين توجيه سلسلة الأفكار وربط البرومبتات (Prompt Chaining)؟',
          a: 'يطلب توجيه سلسلة الأفكار من نموذج واحد أن يستدل خطوةً بخطوة داخل تعليمة واحدة. أما ربط البرومبتات فيقسّم المهمة إلى عدة تعليمات منفصلة يغذّي ناتج كل منها التعليمة التالية. ويمكن الجمع بينهما: استخدم سلسلة الأفكار داخل إحدى حلقات السلسلة عندما تتطلب تلك الحلقة استدلالًا متعدد الخطوات.'
        },
        {
          q: 'ما هو توجيه سلسلة الأفكار (CoT)؟',
          a: 'توجيه سلسلة الأفكار (CoT) يطلب من النموذج اللغوي أن يكتب خطوات الاستدلال الوسيطة قبل إجابته النهائية. وصف باحثون من Google الطريقة (Wei et al., 2022) باستخدام أمثلة محلولة داخل التعليمات (few-shot). وأظهر Kojima et al. (2022) أن عبارة مثل "Let\'s think step by step" تعمل أيضًا دون أمثلة (zero-shot).'
        },
        {
          q: 'هل ينتج CoT بدون أمثلة دائمًا إجابات قصيرة؟',
          a: 'لا. عبارة مثل "Let\'s think step by step" تجعل النموذج يكتب استدلاله، لذا تصبح المخرجات أطول عادةً. وقد استخدم Kojima et al. (2022) تعليمة ثانية لاستخراج الإجابة النهائية القصيرة من ذلك الاستدلال. إذا أردت رؤية النتيجة بسرعة فاطلب سطرًا أخيرًا يبدأ بكلمة «الإجابة:».'
        },
      ],
    },
    sources: {
      id: 'sources',
      title: 'المصادر والقراءات الإضافية',
      items: [
        'Wei, J., Wang, X., Schuurmans, D., Bosma, M., Ichter, B., Xia, F., Chi, E., Le, Q., & Zhou, D. (2022). "Chain-of-Thought Prompting Elicits Reasoning in Large Language Models." NeurIPS 2022. [arXiv:2201.11903](https://arxiv.org/abs/2201.11903)',
        'Kojima, T., Gu, S. S., Reid, M., Matsuo, Y., & Iwasawa, Y. (2022). "Large Language Models are Zero-Shot Reasoners." NeurIPS 2022. [arXiv:2205.11916](https://arxiv.org/abs/2205.11916)',
        'Wang, X., Wei, J., Schuurmans, D., et al. (2023). "Self-Consistency Improves Chain of Thought Reasoning in Language Models." ICLR 2023. [arXiv:2203.11171](https://arxiv.org/abs/2203.11171)',
        'Zhang, Z., Zhang, A., Li, M., & Smola, A. (2022). "Automatic Chain of Thought Prompting in Large Language Models." arXiv preprint. [arXiv:2210.03493](https://arxiv.org/abs/2210.03493)',
        'Yao, S., Yu, D., Zhao, J., et al. (2023). "Tree of Thoughts: Deliberate Problem Solving with Large Language Models." NeurIPS 2023. [arXiv:2305.10601](https://arxiv.org/abs/2305.10601)',
        'Yao, S., Zhao, J., Yu, D., et al. (2023). "ReAct: Synergizing Reasoning and Acting in Language Models." ICLR 2023. [arXiv:2210.03629](https://arxiv.org/abs/2210.03629)',
        'Turpin, M., Michael, J., Perez, E., & Bowman, S. R. (2023). "Language Models Don\'t Always Say What They Think: Unfaithful Explanations in Chain-of-Thought Prompting." NeurIPS 2023. [arXiv:2305.04388](https://arxiv.org/abs/2305.04388)',
        'Anthropic. Claude API documentation: [Thinking](https://platform.claude.com/docs/en/build-with-claude/thinking) and [Extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking).',
        'OpenAI. API documentation: [Reasoning models](https://developers.openai.com/api/docs/guides/reasoning).',
        'Google. [Gemini API: Thinking](https://aistudio.google.com/docs/thinking).',
        'DeepSeek. [DeepSeek API: Thinking Mode](https://api-docs.deepseek.com/guides/thinking_mode).',
        'OpenAI. [OpenAI API: Models](https://developers.openai.com/api/docs/models).',
      ],
    },
  },
  faqSchema: {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: 'ar',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'هل تعمل سلسلة الأفكار في جميع النماذج؟',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'ليس بالقدر نفسه. وجد Wei وآخرون (2022) أن توجيه سلسلة الأفكار لم يحقق مكاسب إلا في النماذج التي تبلغ نحو 100B معامل فأكثر، وأن النماذج الأصغر كثيرًا ما كتبت خطوات سلسة لكنها غير منطقية. تتفاوت النتائج بحسب النموذج والمهمة، فاختبر النماذج الصغيرة أو المحلية بتعليماتك الخاصة. وفي النماذج المتقدمة ذات الاستدلال المدمج (Claude Opus 5.5 وGPT-6.3 Astra) كثيرًا ما يغني الوضع المدمج عن CoT على مستوى التعليمات.'
        }
      },
      {
        '@type': 'Question',
        name: 'هل تزيد سلسلة الأفكار التكلفة؟',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'نعم. يزيد CoT على مستوى التعليمات رموز الإخراج لأن النموذج يكتب استدلاله قبل الإجابة النهائية. كما تستهلك أوضاع الاستدلال المدمجة (Claude adaptive thinking وOpenAI GPT-6.3 Astra) رموز تفكير تحتسبها Anthropic وOpenAI بسعر رموز الإخراج. اختبر الخيارين على حالتك لمقارنة التكلفة بالدقة.'
        }
      },
      {
        '@type': 'Question',
        name: 'متى يجب استخدام CoT مع أمثلة بدلًا من بلا أمثلة؟',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'ابدأ بـ CoT بلا أمثلة أولًا — فهو الخيار الأبسط. انتقل إلى الأمثلة (عادةً مع 2-5 أمثلة) إذا كان بلا أمثلة غير موثوق أو إذا كان مجالك يتطلب أنماط استدلال محددة (مثلًا التحليل المالي ببنية سطر قياسية).'
        }
      },
      {
        '@type': 'Question',
        name: 'هل يمكنني الجمع بين سلسلة الأفكار والمخرجات المنظَّمة (JSON)؟',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'نعم. يمكنك طلب إظهار النموذج استدلاله بنص عادي أولًا، ثم إنتاج كائن JSON بالإجابة النهائية. اجمع التعليمات: "فكِّر خطوةً بخطوة. ثم قدِّم نتيجتك كـ JSON صالح."'
        }
      },
      {
        '@type': 'Question',
        name: 'ما الفرق بين سلسلة الأفكار وشجرة الأفكار؟',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'سلسلة الأفكار تسلسل خطي: خطوة 1 → خطوة 2 → ... → استنتاج. شجرة الأفكار تستكشف فروعًا متعددة (مسارات استدلال بديلة) وتُقلِّم الأضعف قبل الوصول إلى الإجابة. قد تفيد شجرة الأفكار في المسائل الأصعب الشبيهة بالبحث، لكنها أكثر تكلفةً (تتطلب استدعاءات نموذج متعددة).'
        }
      },
      {
        '@type': 'Question',
        name: 'هل يتطلب OpenAI GPT-6.3 Astra توجيه سلسلة الأفكار؟',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'عادةً لا. نماذج الاستدلال من OpenAI، مثل GPT-6.3 Astra، تمتلك استدلالًا مُدمَجًا يُفعَّل تلقائيًا. عادةً لست بحاجة إلى إضافة تعليمات "فكِّر خطوةً بخطوة". فقط أعطِه المشكلة وحدِّد مستوى الجهد (low/medium/high/xhigh/max) للتحكم في حجم ميزانية الاستدلال المُنفَق.'
        }
      },
      {
        '@type': 'Question',
        name: 'هل يمكنني تدقيق استدلال نماذج الاستدلال المُدمَجة؟',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'نعم، لكن ذلك يعتمد على النموذج. في نماذج Claude 5 يكون نص التفكير مخفيًا افتراضيًا، ويمكنك طلب ملخص له عبر API. أما OpenAI فلا تكشف رموز الاستدلال الخام وتقدم ملخصات بدلًا منها. وللحصول على استدلال يمكن قراءته في المخرجات استخدم CoT على مستوى التعليمات أو نموذجًا مفتوحًا يعرض استدلاله مثل DeepSeek-V4-Pro. الاستدلال المكتوب وسيلة تحقق مفيدة، لكنه ليس دليلًا على الطريقة التي وصل بها النموذج فعليًا إلى إجابته.'
        }
      },
      {
        '@type': 'Question',
        name: 'هل توجيه سلسلة الأفكار مناسب لتطبيقات الوقت الفعلي؟',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'CoT على مستوى التعليمات يُضيف زمن استجابة (رموز مخرجات أكثر = توليد أبطأ). لحالات الاستخدام في الوقت الفعلي، استخدم نماذج أصغر باستدلال أدنى حدًا، أو استخدم نقاط نهاية البث لإظهار الرموز أثناء وصولها. أوضاع الاستدلال المُدمَجة يمكن أن تُضيف زمن استجابة أكثر؛ قِس أداء حالة استخدامك المحددة.'
        }
      },
      {
        '@type': 'Question',
        name: 'ما الفرق بين توجيه سلسلة الأفكار وربط البرومبتات (Prompt Chaining)؟',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'يطلب توجيه سلسلة الأفكار من نموذج واحد أن يستدل خطوةً بخطوة داخل تعليمة واحدة. أما ربط البرومبتات فيقسّم المهمة إلى عدة تعليمات منفصلة يغذّي ناتج كل منها التعليمة التالية. ويمكن الجمع بينهما: استخدم سلسلة الأفكار داخل إحدى حلقات السلسلة عندما تتطلب تلك الحلقة استدلالًا متعدد الخطوات.'
        }
      },
      {
        '@type': 'Question',
        name: 'ما هو توجيه سلسلة الأفكار (CoT)؟',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'توجيه سلسلة الأفكار (CoT) يطلب من النموذج اللغوي أن يكتب خطوات الاستدلال الوسيطة قبل إجابته النهائية. وصف باحثون من Google الطريقة (Wei et al., 2022) باستخدام أمثلة محلولة داخل التعليمات (few-shot). وأظهر Kojima et al. (2022) أن عبارة مثل "Let\'s think step by step" تعمل أيضًا دون أمثلة (zero-shot).'
        }
      },
      {
        '@type': 'Question',
        name: 'هل ينتج CoT بدون أمثلة دائمًا إجابات قصيرة؟',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'لا. عبارة مثل "Let\'s think step by step" تجعل النموذج يكتب استدلاله، لذا تصبح المخرجات أطول عادةً. وقد استخدم Kojima et al. (2022) تعليمة ثانية لاستخراج الإجابة النهائية القصيرة من ذلك الاستدلال. إذا أردت رؤية النتيجة بسرعة فاطلب سطرًا أخيرًا يبدأ بكلمة «الإجابة:».'
        }
      },
    ]
  },
  itemListSchema: {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'متغيرات سلسلة الأفكار',
    inLanguage: 'ar',
    numberOfItems: 6,
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'CoT بلا أمثلة',
        description: '"Let\'s think step by step" دون أمثلة. رفع دقة InstructGPT على MultiArith من 17.7% إلى 78.7% (Kojima وآخرون، 2022).'
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'CoT بأمثلة',
        description: 'أمثلة محلولة باستدلال صريح تُطبَّق على مسألة جديدة. مستوى جديد على GSM8K مع نموذج 540B (Wei وآخرون، 2022).'
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'CoT التلقائي',
        description: 'يولّد الأمثلة بنفسه من أسئلة متنوعة. طابق الأمثلة اليدوية أو تفوق عليها في عشرة اختبارات (Zhang وآخرون، 2022).'
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: 'Self-consistency',
        description: 'عدة مسارات استدلال وتصويت بالأغلبية. مكسب مُبلَّغ +17.9% في GSM8K على CoT القياسي (Wang وآخرون، 2023).'
      },
      {
        '@type': 'ListItem',
        position: 5,
        name: 'Tree of Thoughts',
        description: 'استكشاف عدة فروع استدلال وتقليم الضعيف. حلّ 74% من مهام Game of 24 مقابل 4% لـ GPT-4 مع CoT (Yao وآخرون، 2023).'
      },
      {
        '@type': 'ListItem',
        position: 6,
        name: 'ReAct',
        description: 'مزج الاستدلال بإجراءات خارجية مثل استدعاء API أو البحث أو تشغيل الشيفرة. الأفضل مع البيانات الحية أو التحقق.'
      },
    ]
  },
},
    pt: {
      designSkin: 'hub',
  freshness_tier: 'semi_annual',
  theme: 'Techniques',
      heroImage: '/images/chain-of-thought-prompting-overview-hero-pt.webp',
  title: 'Chain-of-Thought Prompting: Faça a IA mostrar seu raciocínio',
  intro: 'O chain-of-thought prompting é uma técnica em que você pede explicitamente ao modelo que mostre suas etapas de raciocínio em vez de pular diretamente para a resposta final. Isso torna decisões complexas mais fáceis de auditar, depurar e melhorar ao longo do tempo.',
  leadAnswerBlock: '**O chain-of-thought (CoT) prompting pede a um modelo de IA que mostre seu raciocínio passo a passo antes de dar a resposta final.** Ele melhora a precisão em matemática, lógica e tarefas de várias etapas, e é mais útil em modelos sem modo de raciocínio integrado.',
  publishDate: '2026-03-26',
  dateModified: '2026-12-13',
  lastFactChecked: '2026-12-13',
  next_refresh_due: '2027-05-02',
  readTime: '13 min de leitura',
  seoTitle: 'Chain-of-Thought Prompting: o que é, exemplos e usos',
  metaDescription: 'O que é chain-of-thought prompting, como funciona e exemplos passo a passo. Veja a pesquisa por trás e quando o raciocínio integrado dispensa a técnica.',
  educationalLevel: 'Intermediate',
  primaryTerm: 'Chain-of-Thought Prompting',
  audience: 'Desenvolvedores, cientistas de dados e equipes trabalhando com GPT-6, Claude, Gemini ou LLMs locais',
  aboutTopics: ['Chain-of-Thought Prompting', 'Raciocínio Estruturado', 'Prompt Engineering', 'Modelos de Raciocínio'],
  toc: [
    { label: 'Pontos-chave', anchor: '#key-takeaways' },
    { label: 'Dados rápidos', anchor: '#quick-facts' },
    { label: 'O que é o chain-of-thought prompting?', anchor: '#what-is-chain-of-thought' },
    { label: 'Por que importa', anchor: '#why-it-matters' },
    { label: 'Quando ajuda (e quando não)', anchor: '#when-it-helps' },
    { label: 'Exemplo de raciocínio em cadeia de pensamento: sem e com CoT', anchor: '#example-without-vs-with' },
    { label: 'Exemplo matemático: cálculo de receita', anchor: '#math-example' },
    { label: 'Como escrever prompts eficazes', anchor: '#how-to-write' },
    { label: 'Exemplo de raciocínio', anchor: '#reasoning-example' },
    { label: 'Chain-of-Thought no PromptQuorum', anchor: '#in-promptquorum' },
    { label: 'Como usar o CoT prompting', anchor: '#how-to-start' },
    { label: 'CoT vs modelos de raciocínio integrados', anchor: '#reasoning-models' },
    { label: 'Variantes de chain-of-thought', anchor: '#cot-variants' },
    { label: 'Comparação de modelos', anchor: '#model-comparison' },
    { label: 'Leituras relacionadas', anchor: '#related-reading' },
    { label: 'FAQ', anchor: '#faq' },
    { label: 'Fontes', anchor: '#sources' },
  ],
  schema: {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    url: 'https://www.promptquorum.com/pt/prompt-engineering/chain-of-thought-prompting',
    inLanguage: 'pt-BR',
    headline: 'Chain-of-Thought Prompting: Faça a IA mostrar seu raciocínio',
    description: 'O que é o chain-of-thought prompting, quando ajuda e como estruturar prompts para que os modelos mostrem seu raciocínio com clareza.',
    datePublished: '2026-03-26',
    dateModified: '2026-12-13',
    keywords: ['chain-of-thought prompting', 'raciocínio passo a passo', 'prompt engineering', 'modelos de raciocínio', 'extended thinking'],
    author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
    publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
    about: [
      { '@type': 'Thing', name: 'Chain-of-Thought Prompting', 'sameAs': 'https://www.wikidata.org/wiki/Q135305651' },
      { '@type': 'Thing', name: 'Large Language Models', 'sameAs': 'https://www.wikidata.org/wiki/Q115305900' },
      { '@type': 'Thing', name: 'Raciocínio' },
      { '@type': 'Thing', name: 'Saída Estruturada' },
    ],
    'proficiencyLevel': 'Intermediate',
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['.article-intro', '.key-takeaways'],
    },
  },
  sections: {
    tldr: {
      isTldr: true,
      title: 'Pontos-chave',
      items: [
        '**O chain-of-thought prompting pede aos modelos que mostrem as etapas de raciocínio antes de dar uma resposta final**, melhorando a precisão em tarefas de matemática, lógica e múltiplas etapas.',
        'O CoT zero-shot ("pense passo a passo") é a opção mais simples e ajuda principalmente em modelos maiores. O CoT few-shot (com exemplos resolvidos) é mais confiável.',
        'Em 2026, modelos com capacidade de raciocínio, como o Claude Opus 5.5 e os modelos de raciocínio da OpenAI (por exemplo, GPT-6.3 Astra), têm **modos de raciocínio integrados** que costumam tornar o CoT no nível do prompt desnecessário; em geral, você não precisa dizer "pense passo a passo" nesses modelos.',
        'O CoT aumenta os tokens de saída e, portanto, o custo. Os modos de raciocínio integrados também gastam tokens de pensamento, que Anthropic e OpenAI cobram como tokens de saída.',
        'Use CoT no nível do prompt em modelos sem modo de raciocínio integrado, como muitos modelos pequenos ou locais, para raciocinar a baixo custo. Em modelos de fronteira, o modo de raciocínio integrado costuma dar mais precisão em tarefas difíceis do que um prompt simples; compare os dois na sua própria tarefa.',
        'O CoT é mais valioso para matemática, lógica, planejamento e análise de causa raiz. Omita-o para classificação simples, respostas curtas e redação rápida.',
      ]
    },
    quickFacts: {
      id: 'quick-facts',
      title: 'Dados rápidos',
      snippets: [
        { type: 'in-one-sentence', text: 'O chain-of-thought pede que o modelo percorra etapas intermediárias antes de responder, o que melhora a precisão em raciocínios de várias etapas ao custo de mais tokens e respostas mais lentas.' },
        { type: 'in-plain-terms', text: 'É pedir que o modelo mostre a conta. Raciocinando em voz alta, ele pode pegar alguns dos próprios erros no meio do caminho em vez de soltar um palpite confiante — por isso ajuda em matemática e lógica e acrescenta pouco para consultar um fato.' },
      ],
      numberedItems: [
        '**Introduzido por:** Wei et al. (2022), Google Research (Brain Team) — artigo da NeurIPS 2022',
        '**Resultado principal:** O CoT zero-shot ("Let\'s think step by step") elevou a precisão do InstructGPT (text-davinci-002) no MultiArith de 17,7% para 78,7% (Kojima et al., 2022)',
        '**Frase ativadora:** "Vamos pensar passo a passo" (zero-shot) ou exemplos resolvidos (few-shot)',
        '**Evolução em 2026:** Os modos de raciocínio integrados (OpenAI GPT-6.3 Astra, Claude adaptive thinking) automatizam o CoT internamente',
        '**Impacto no custo:** CoT no nível do prompt = mais tokens de saída; modos de raciocínio = orçamento de tokens de pensamento separado',
        '**Melhores modelos para CoT no nível do prompt:** Modelos sem modo de raciocínio integrado, como a versão instruct do Llama 4 Scout e muitos modelos locais pequenos',
      ]
    },
    whatIsChainOfThought: {
      id: 'what-is-chain-of-thought',
      title: 'O que é o chain-of-thought prompting',
      content: [
        '**O chain-of-thought prompting pede ao modelo que raciocine passo a passo antes de chegar a uma conclusão final.** Em vez de retornar apenas "a resposta", o modelo escreve cálculos intermediários, etapas lógicas ou explicações.',
        'Você pode ativar esse comportamento com instruções como "pense passo a passo", "mostre seu raciocínio" ou fornecendo exemplos resolvidos onde o raciocínio é explícito. O resultado é um rastro escrito que você pode ler e conferir, embora nem sempre reflita como o modelo realmente chegou à resposta ([Turpin et al., 2023](https://arxiv.org/abs/2305.04388)).',
      ],
    },
    whyItMatters: {
      id: 'why-it-matters',
      title: 'Por que o chain-of-thought prompting importa',
      content: [
        '**O chain-of-thought prompting importa porque torna o comportamento do modelo mais transparente em tarefas que envolvem raciocínio de múltiplas etapas.** Quando você vê cada etapa, pode detectar interpretações equivocadas, suposições ausentes ou erros aritméticos.',
        'Isso é especialmente valioso em áreas como análise, planejamento e resolução de problemas. Em vez de uma saída opaca, você obtém uma narrativa que pode verificar, corrigir ou reutilizar como documentação.',
      ],
      callouts: [
        {
          type: 'info',
          label: 'Funciona com modelos locais',
          text: 'O ganho do chain-of-thought depende do tamanho do modelo: Wei et al. (2022) observaram que ele só ajudava modelos com cerca de 100B de parâmetros ou mais, e que modelos menores muitas vezes escreviam passos fluentes, mas ilógicos. Os resultados variam conforme o modelo e a tarefa; teste modelos locais com seus próprios prompts usando [Ollama ou LM Studio](https://www.promptquorum.com/local-llms).'
        }
      ],
    },
    whenItHelps: {
      id: 'when-it-helps',
      title: 'Quando o chain-of-thought ajuda (e quando não)',
      content: [
        '**O chain-of-thought prompting ajuda mais em tarefas que se dividem naturalmente em etapas claras, mas não é necessário para cada prompt.** Brilha onde o caminho é tão importante quanto o destino.',
        'O raciocínio chain-of-thought ajuda um agente que chama ferramentas a se manter confiável em tarefas de várias etapas. Para um conjunto local de agentes em que um modelo com CoT consulta bancos de dados e edita arquivos, veja [Agentes de IA local com MCP](/pt/power-local-llm/local-ai-agents-with-mcp).',
        'Os bons casos de uso incluem:',
      ],
      items: [
        'Problemas matemáticos e de raciocínio quantitativo.',
        'Puzzles lógicos de múltiplas etapas ou análise de decisões.',
        'Análise de causa raiz, post-mortems de incidentes e discussões de compensações.',
        'Tarefas de planejamento onde a sequência de ações deve ser explícita.',
      ],
    },
    whenItDoesntHelp: {
      content: [
        'Para classificação simples, redação rápida ou respostas factuais curtas, o chain-of-thought frequentemente adiciona verbosidade sem muito valor adicional.',
      ],
    },
    example: {
      id: 'example-without-vs-with',
      title: 'Exemplo de raciocínio em cadeia de pensamento: sem e com CoT',
      content: [
        '**A diferença fica clara quando você compara um prompt de resposta direta com um que pede raciocínio explicitamente.**',
        '**[Prompt deficiente]**',
        '"Qual projeto devemos priorizar no próximo trimestre?"',
        '**[Prompt melhorado]**',
        '"Você é um gerente de operações de produto. Temos três projetos candidatos para o próximo trimestre. Use raciocínio chain-of-thought para decidir qual projeto priorizar. 1) Liste os critérios de decisão que você usará (por exemplo, impacto na receita, risco, alinhamento com a estratégia). 2) Avalie cada projeto em relação a esses critérios passo a passo. 3) Faça uma recomendação clara e justifique-a em 3–5 frases. No final, forneça uma resposta final curta começando com `Recomendação:` em uma linha separada."',
      ],
    },
    reasoningExample: {
      id: 'reasoning-example',
      title: 'Exemplo de raciocínio em cadeia de pensamento: zero-shot e few-shot',
      content: [
        '**Um exemplo de raciocínio em cadeia de pensamento mostra os passos entre a pergunta e a resposta.** Você pode copiar os dois prompts abaixo; as respostas são ilustrativas, não a saída registrada de um modelo específico.',
        '**Prompt zero-shot:** "Uma sala está reservada a partir das 9h40 para três sessões de 35 minutos, com intervalo de 10 minutos entre as sessões. A que horas termina a última? Vamos pensar passo a passo."',
        '**Resposta ilustrativa:** "1) Sessões: 3 × 35 = 105 minutos. 2) Intervalos: três sessões têm dois intervalos entre elas, 2 × 10 = 20 minutos. 3) Total: 125 minutos, ou 2 horas e 5 minutos. 4) 9h40 + 2h05 = 11h45. Resposta: 11h45."',
        '**Prompt few-shot:** "P: Uma loja tem 4 caixas com 12 canetas e vende 17. Quantas sobram? R: 4 × 12 = 48 canetas. 48 − 17 = 31. A resposta é 31. P: Um depósito tem 6 paletes com 24 latas e envia 50. Quantas latas sobram? R:"',
        '**Resposta ilustrativa:** "6 × 24 = 144 latas. 144 − 50 = 94. A resposta é 94."',
      ],
    },
    howToWrite: {
      id: 'how-to-write',
      title: 'Como escrever prompts chain-of-thought eficazes',
      content: [
        '**Para escrever prompts chain-of-thought eficazes, você deve definir a estrutura do raciocínio e a estrutura da resposta final.** Solicitações vagas como "explique mais" são menos confiáveis do que instruções concretas.',
        'Um padrão prático é:',
      ],
      items: [
        'Diga ao modelo seu papel (por exemplo, "Você é um analista de dados sênior.").',
        'Especifique que deve pensar passo a passo ou usar chain-of-thought.',
        'Defina as seções de raciocínio que você espera (por exemplo, suposições, cálculos, comparação, conclusão).',
        'Peça uma resposta final curta e claramente marcada no final para que você possa usá-la rapidamente.',
      ],
    },
    howtWriteNote: {
      content: [
        'Isso separa o raciocínio detalhado da saída concisa, o que é útil quando você integra o resultado em outras ferramentas ou relatórios.',
      ],
    },
    inPromptQuorum: {
      id: 'in-promptquorum',
      title: 'Chain-of-thought prompting no PromptQuorum',
      content: [
        '**O PromptQuorum é uma ferramenta de despacho de IA multi-modelo onde você pode aplicar chain-of-thought prompting de forma consistente em diferentes modelos.** Você escreve um prompt chain-of-thought estruturado e o envia para vários provedores em paralelo.',
        'No PromptQuorum você pode:',
      ],
      items: [
        'Combinar instruções chain-of-thought com frameworks orientados ao raciocínio como TRACE ou APE para que as etapas de pensamento sejam explicitamente rotuladas.',
        'Comparar como diferentes modelos lidam com a mesma tarefa de raciocínio e inspecionar seus rastros passo a passo lado a lado.',
        'Salvar prompts chain-of-thought como modelos para análises recorrentes, revisões de incidentes ou decisões estratégicas.',
      ],
    },
    inPromptQuorumClosing: {
      content: [
        'Isso transforma o chain-of-thought prompting de um truque pontual em uma parte repetível do seu processo de tomada de decisões.',
      ],
    },
    howToStart: {
      id: 'how-to-start',
      title: 'Como usar o CoT prompting',
      numberedItems: [
        '**Para tarefas de lógica, raciocínio ou depuração, peça ao modelo que "pense passo a passo" antes de responder.** Em vez de "qual é o bug?", pergunte "Siga a execução passo a passo, depois identifique o bug."',
        '**Forneça um exemplo resolvido que mostre o raciocínio passo a passo.** Não apenas descreva — mostre ao modelo como o raciocínio passo a passo se parece. Exemplo: "Primeiro, reviso a assinatura da função... Depois, sigo a primeira chamada com a entrada X..."',
        '**Use prompts explícitos como "Vamos pensar passo a passo" ou "Primeiro, identifique... Depois..."** Esses ativam um raciocínio mais deliberado no modelo.',
        '**Para problemas complexos, peça ao modelo que rastreie as saídas intermediárias.** Exemplo: "Siga a execução desta função para a entrada [5]. Mostre o valor de cada variável após cada linha."',
        '**Combine CoT com saídas verificáveis: peça ao modelo que mostre seu trabalho para que você possa auditá-lo.** "Explique seu raciocínio em cada etapa. Se cometer um erro, ele deve ser visível no trabalho que você mostra."',
      ],
    },
    mathExample: {
      id: 'math-example',
      title: 'Exemplo matemático: cálculo de receita',
      content: [
        '**Sem CoT, um modelo pode dar uma única resposta final. Com CoT, o modelo mostra os cálculos passo a passo.**',
        '**Sem CoT:**',
        '"Um cliente compra 50 unidades a R$15 cada, mas obtém 10% de desconto. Quanto paga?"',
        'Modelo: "R$675"',
        '**Com CoT:**',
        '"Um cliente compra 50 unidades a R$15 cada, mas obtém 10% de desconto. Trabalhe isso passo a passo: 1) Calcule o subtotal. 2) Calcule o valor do desconto. 3) Subtraia o desconto do subtotal para obter o preço final."',
        'Modelo: "1) Subtotal = 50 × R$15 = R$750. 2) Desconto = 10% de R$750 = R$75. 3) Preço final = R$750 − R$75 = R$675."',
      ],
    },
    reasoningModels: {
      id: 'reasoning-models',
      title: 'CoT vs modelos de raciocínio integrados (2026)',
      content: [
        '**Em 2026, modelos com capacidade de raciocínio — Claude Opus 5.5, os modelos de raciocínio da OpenAI (por exemplo, GPT-6.3 Astra) e Gemini 4 Carbon — têm modos de raciocínio integrados que internalizam chain-of-thought automaticamente.** Em geral, você não precisa adicionar instruções "pense passo a passo" nesses modelos.',
        '**Quando usar CoT no nível do prompt:** Modelos sem modo de raciocínio integrado (por exemplo a versão instruct do Llama 4 Scout), LLMs locais, modelos com o pensamento desativado ou em esforço baixo, ou quando você quer evitar o custo extra dos tokens de pensamento.',
        '**Quando usar modos de raciocínio integrados:** Tarefas difíceis em modelos de fronteira, em que o modo integrado costuma superar um prompt simples (compare os dois na sua própria tarefa), tarefas com muita matemática, análise complexa. Claude e OpenAI cobram os tokens de raciocínio (pensamento) como tokens de saída, então o custo cresce com o tempo que o modelo pensa. Teste seus prompts CoT no [console da Anthropic](https://platform.claude.com/) ou no [Playground da OpenAI](https://platform.openai.com/playground) antes de ir para produção.',
      ],
      columns: ['Abordagem', 'Melhor para', 'Custo', 'Transparência', 'Modelos'],
      rows: [
        { 'Abordagem': 'CoT no nível do prompt ("pense passo a passo")', 'Melhor para': 'Modelos pequenos, LLMs locais, tarefas sensíveis ao custo', 'Custo': 'Aumenta os tokens de saída', 'Transparência': 'Total: etapas visíveis na saída', 'Modelos': 'Llama 4 Scout instruct, modelos locais pequenos' },
        { 'Abordagem': 'Claude adaptive thinking (Opus 5.5, Sonnet 5.5)', 'Melhor para': 'Análise complexa', 'Custo': 'Tokens de pensamento cobrados como tokens de saída', 'Transparência': 'Resumo via API quando solicitado', 'Modelos': 'Claude Opus 5.5, Claude Sonnet 5.5' },
        { 'Abordagem': 'OpenAI GPT-6.3 Astra', 'Melhor para': 'Problemas mais difíceis (matemática, código, competição)', 'Custo': 'Tokens de raciocínio cobrados como tokens de saída', 'Transparência': 'Raciocínio bruto oculto; resumos disponíveis', 'Modelos': 'OpenAI GPT-6.3 Astra' },
        { 'Abordagem': 'Gemini 4 Carbon', 'Melhor para': 'Integração com Google Cloud, ecossistema Gemini', 'Custo': 'Tokens de pensamento cobrados como tokens de saída', 'Transparência': 'Parâmetro thinking_level (LOW, MEDIUM, HIGH)', 'Modelos': 'Gemini 4 Carbon' },
        { 'Abordagem': 'DeepSeek-V4-Pro', 'Melhor para': 'Opção open-weights, raciocínio auto-hospedado', 'Custo': 'Pesos abertos (MIT); custo de hardware ou API', 'Transparência': 'O texto do raciocínio vem com a resposta', 'Modelos': 'DeepSeek-V4-Pro' },
      ],
      callouts: [
        {
          type: 'tip',
          label: 'Dica profissional',
          text: 'Se você está construindo pensando no custo, use CoT no nível do prompt em modelos menores. Se está construindo para precisão em problemas difíceis, use GPT-6.3 Astra ou Claude adaptive thinking e deixe o modelo gerenciar o raciocínio internamente.'
        }
      ],
    },
    cotVariants: {
      id: 'cot-variants',
      title: 'Variantes e extensões de chain-of-thought',
      content: [
        '**Além do padrão básico "pense passo a passo", os pesquisadores desenvolveram várias variantes de CoT, cada uma otimizada para diferentes tipos de problemas.**',
      ],
      items: [
        '**CoT zero-shot (Kojima et al., 2022):** Adicione "Let\'s think step by step" sem exemplos. Ajuda principalmente em modelos maiores e é o mais simples de implementar. No artigo, elevou a precisão do InstructGPT (text-davinci-002) no MultiArith de 17,7% para 78,7% e no GSM8K de 10,4% para 40,7%.',
        '**CoT few-shot (Wei et al., 2022):** Mostre alguns exemplos resolvidos com o raciocínio explícito e peça ao modelo que aplique o mesmo padrão a um problema novo. Mais confiável que o zero-shot, mas exige escrever os exemplos à mão. Com oito exemplos, um modelo de 540B de parâmetros estabeleceu um novo estado da arte no benchmark de matemática GSM8K, à frente do GPT-3 ajustado com um verificador.',
        '**CoT automático (Zhang et al., 2022):** Gera ele mesmo os exemplos resolvidos, amostrando perguntas diversas e respondendo com a frase zero-shot. Em dez benchmarks de raciocínio com GPT-3, igualou ou superou as demonstrações escritas à mão.',
        '**[Self-consistency](/pt/prompt-engineering/self-consistency-prompting) (Wang et al., 2023):** Gere vários caminhos de raciocínio CoT independentes e faça uma votação majoritária sobre a resposta final. O artigo relata ganhos sobre o CoT padrão de +17,9% no GSM8K, +11,0% no SVAMP, +12,2% no AQuA, +6,4% no StrategyQA e +3,9% no ARC-Challenge.',
        '**[Tree of Thoughts](/pt/prompt-engineering/tree-of-thought-and-react) (Yao et al., 2023):** Em vez de uma cadeia linear, explora vários ramos de raciocínio e poda os fracos. Na tarefa Game of 24, o GPT-4 com CoT resolveu 4% das tarefas, contra 74% com Tree of Thoughts. Use em planejamento, busca e quebra-cabeças.',
        '**[ReAct](/pt/prompt-engineering/tree-of-thought-and-react) (Yao et al., 2023):** Intercala o raciocínio com ações externas (chamar APIs, consultar bancos de dados, executar código) e incorpora os resultados no passo seguinte. Ideal para tarefas do mundo real que exigem dados em tempo real ou verificação.',
      ],
    },
    modelComparison: {
      id: 'model-comparison',
      title: 'Comparação de modelos: como lidam com CoT prompting (2026)',
      columns: ['Modelo', 'CoT no nível do prompt', 'Raciocínio integrado', 'Melhor caso de uso', 'Custo (aprox.)'],
      rows: [
        { 'Modelo': 'Claude Opus 5.5', 'CoT no nível do prompt': 'Em geral não necessário', 'Raciocínio integrado': 'Adaptive thinking', 'Melhor caso de uso': 'Análise profunda', 'Custo (aprox.)': 'Maior (input + output + tokens de pensamento)' },
        { 'Modelo': 'Claude Sonnet 5.5', 'CoT no nível do prompt': 'Em geral não necessário', 'Raciocínio integrado': 'Adaptive thinking', 'Melhor caso de uso': 'Equilíbrio precisão/custo', 'Custo (aprox.)': 'Médio' },
        { 'Modelo': 'Claude Haiku 5.5', 'CoT no nível do prompt': 'Em geral não necessário', 'Raciocínio integrado': 'Adaptive thinking', 'Melhor caso de uso': 'Raciocínio rápido e econômico', 'Custo (aprox.)': 'Baixo' },
        { 'Modelo': 'OpenAI GPT-6.3 Astra', 'CoT no nível do prompt': 'Em geral não necessário', 'Raciocínio integrado': 'Níveis de esforço (low, medium, high, xhigh, max)', 'Melhor caso de uso': 'Problemas de nível de competição', 'Custo (aprox.)': 'Tokens de raciocínio cobrados como saída (veja preços)' },
        { 'Modelo': 'GPT-6 Luna', 'CoT no nível do prompt': 'Opcional', 'Raciocínio integrado': 'Esforço de raciocínio ajustável', 'Melhor caso de uso': 'Implantação econômica', 'Custo (aprox.)': 'Focado em eficiência (veja os preços)' },
        { 'Modelo': 'Gemini 4 Carbon', 'CoT no nível do prompt': 'Funciona', 'Raciocínio integrado': 'Níveis de pensamento (parâmetro thinking_level)', 'Melhor caso de uso': 'Integração com Google Cloud', 'Custo (aprox.)': 'US$ 4 / US$ 20 por 1M de tokens (entrada/saída)' },
        { 'Modelo': 'Gemini Flash', 'CoT no nível do prompt': 'Opcional', 'Raciocínio integrado': 'Níveis de pensamento ajustáveis', 'Melhor caso de uso': 'Respostas rápidas', 'Custo (aprox.)': 'Baixo' },
        { 'Modelo': 'DeepSeek-V4-Pro', 'CoT no nível do prompt': 'Em geral não necessário', 'Raciocínio integrado': 'O modo de pensamento devolve o raciocínio', 'Melhor caso de uso': 'Open-weights, auto-hospedado', 'Custo (aprox.)': 'Pesos com licença MIT; há custos de hardware' },
        { 'Modelo': 'Llama 4', 'CoT no nível do prompt': 'Recomendado', 'Raciocínio integrado': 'Nenhum nas versões instruct base', 'Melhor caso de uso': 'Implantação local, privacidade', 'Custo (aprox.)': 'Self-hosted (depende da computação)' },
      ],
    },
    relatedReading: {
      id: 'related-reading',
      title: 'Leituras relacionadas',
      items: [
        '[O que é prompt engineering? Guia completo 2026](/pt/prompt-engineering/what-is-prompt-engineering)',
        '[Saída estruturada e JSON Schema prompting](/pt/prompt-engineering/structured-output-and-json-mode)',
        '[Alucinações de IA: por que a IA inventa coisas](/pt/prompt-engineering/ai-hallucinations-why-ai-makes-things-up)',
        '[Constrained prompting: limite as saídas do modelo](/pt/prompt-engineering/constrained-prompting)',
        '[Como construir um sistema de despacho multi-modelo](/pt/prompt-engineering/multi-model-prompt-testing-workflows)',
        '[Framework de testes e avaliação de prompts](/pt/prompt-engineering/best-prompt-testing-evaluation-tools)',
        '[Prompt chaining: como dividir tarefas grandes em etapas](/pt/prompt-engineering/prompt-chaining)',
        '[Zero-shot vs. few-shot prompting](/pt/prompt-engineering/zero-shot-vs-few-shot)',
        '[Self-consistency prompting](/pt/prompt-engineering/self-consistency-prompting)',
        '[Tree of Thought e ReAct](/pt/prompt-engineering/tree-of-thought-and-react)',
      ],
    },
    faqSection: {
      id: 'faq',
      title: 'Perguntas frequentes',
      faqs: [
        {
          q: 'O chain-of-thought funciona em todos os modelos?',
          a: 'Não igualmente bem. Wei et al. (2022) observaram que o chain-of-thought prompting só trazia ganhos em modelos com cerca de 100B de parâmetros ou mais, e que modelos menores muitas vezes escreviam passos fluentes, mas ilógicos. Os resultados variam conforme o modelo e a tarefa, então teste modelos pequenos ou locais com seus próprios prompts. Em modelos de fronteira com raciocínio integrado (Claude Opus 5.5, GPT-6.3 Astra), o modo integrado costuma tornar o CoT no nível do prompt desnecessário.'
        },
        {
          q: 'O chain-of-thought aumenta o custo?',
          a: 'Sim. O CoT no nível do prompt aumenta os tokens de saída porque o modelo escreve o raciocínio antes da resposta final. Os modos de raciocínio integrados (Claude adaptive thinking, OpenAI GPT-6.3 Astra) também gastam tokens de pensamento, que Anthropic e OpenAI cobram como tokens de saída. Teste os dois no seu caso de uso para comparar custo e precisão.'
        },
        {
          q: 'Quando devo usar CoT few-shot em vez de zero-shot?',
          a: 'Use CoT zero-shot primeiro — é a opção mais simples. Passe para few-shot (geralmente com 2–5 exemplos) se zero-shot não for confiável ou se seu domínio exigir padrões de raciocínio específicos.'
        },
        {
          q: 'Posso combinar chain-of-thought com saída estruturada (JSON)?',
          a: 'Sim. Você pode pedir ao modelo que mostre seu raciocínio em texto simples primeiro, depois que produza um objeto JSON com a resposta final. Combine as instruções: "Pense passo a passo. Depois produza seu resultado como JSON válido."'
        },
        {
          q: 'Qual é a diferença entre chain-of-thought e tree-of-thought?',
          a: 'Chain-of-thought é uma sequência linear: etapa 1 → etapa 2 → ... → conclusão. Tree-of-thought explora múltiplos ramos (caminhos de raciocínio alternativos) e poda os mais fracos antes de chegar à resposta. Tree-of-thought pode ajudar em problemas mais difíceis, do tipo busca, mas custa mais (requer múltiplas chamadas ao modelo).'
        },
        {
          q: 'O OpenAI GPT-6.3 Astra requer chain-of-thought prompting?',
          a: 'Em geral, não. Os modelos de raciocínio da OpenAI, como GPT-6.3 Astra, têm raciocínio integrado que se ativa automaticamente. Em geral, você não precisa adicionar instruções "pense passo a passo". Basta dar a GPT-6.3 Astra o problema e definir o nível de esforço (low/medium/high/xhigh/max).'
        },
        {
          q: 'Posso auditar o raciocínio dos modelos de raciocínio integrados?',
          a: 'Sim, mas depende do modelo. Nos modelos Claude 5, o texto do pensamento fica oculto por padrão; você pode pedir um resumo pela API. A OpenAI não expõe os tokens de raciocínio brutos e oferece resumos. Para ter um raciocínio legível na saída, use CoT no nível do prompt ou um modelo aberto que emita seu raciocínio, como o DeepSeek-V4-Pro. O raciocínio escrito é uma verificação útil, mas não prova como o modelo realmente chegou à resposta.'
        },
        {
          q: 'O chain-of-thought prompting é adequado para aplicações em tempo real?',
          a: 'O CoT no nível do prompt adiciona latência (mais tokens de saída = geração mais lenta). Para casos de uso em tempo real, use modelos menores com raciocínio mínimo, ou use endpoints de streaming para mostrar os tokens à medida que chegam.'
        },
        {
          q: 'Qual é a diferença entre chain-of-thought e prompt chaining?',
          a: 'O chain-of-thought pede a um modelo que raciocine passo a passo dentro de um único prompt. O prompt chaining divide uma tarefa em vários prompts separados, em que a saída de cada um alimenta o seguinte. Dá para combinar: use chain-of-thought dentro de uma etapa da cadeia quando ela exigir raciocínio de vários passos.'
        },
        {
          q: 'O que é chain-of-thought (CoT) prompting?',
          a: 'Chain-of-thought (CoT) prompting, ou cadeia de pensamento, pede que um modelo de linguagem escreva os passos intermediários do raciocínio antes da resposta final. Pesquisadores do Google (Wei et al., 2022) descreveram o método com exemplos resolvidos no prompt (CoT few-shot). Kojima et al. (2022) mostraram que uma instrução como "Let\'s think step by step" também funciona sem exemplos (CoT zero-shot).'
        },
        {
          q: 'O CoT zero-shot sempre produz respostas curtas?',
          a: 'Não. Uma instrução como "Let\'s think step by step" faz o modelo escrever o raciocínio, então a saída costuma ficar mais longa. Kojima et al. (2022) usaram um segundo prompt para extrair a resposta final curta desse raciocínio. Se você quer ver o resultado de relance, peça uma última linha que comece com "Resposta:".'
        },
      ],
    },
    sources: {
      id: 'sources',
      title: 'Fontes e leituras adicionais',
      items: [
        'Wei, J., Wang, X., Schuurmans, D., Bosma, M., Ichter, B., Xia, F., Chi, E., Le, Q., & Zhou, D. (2022). "Chain-of-Thought Prompting Elicits Reasoning in Large Language Models." NeurIPS 2022. [arXiv:2201.11903](https://arxiv.org/abs/2201.11903)',
        'Kojima, T., Gu, S. S., Reid, M., Matsuo, Y., & Iwasawa, Y. (2022). "Large Language Models are Zero-Shot Reasoners." NeurIPS 2022. [arXiv:2205.11916](https://arxiv.org/abs/2205.11916)',
        'Wang, X., Wei, J., Schuurmans, D., et al. (2023). "Self-Consistency Improves Chain of Thought Reasoning in Language Models." ICLR 2023. [arXiv:2203.11171](https://arxiv.org/abs/2203.11171)',
        'Zhang, Z., Zhang, A., Li, M., & Smola, A. (2022). "Automatic Chain of Thought Prompting in Large Language Models." arXiv preprint. [arXiv:2210.03493](https://arxiv.org/abs/2210.03493)',
        'Yao, S., Yu, D., Zhao, J., et al. (2023). "Tree of Thoughts: Deliberate Problem Solving with Large Language Models." NeurIPS 2023. [arXiv:2305.10601](https://arxiv.org/abs/2305.10601)',
        'Yao, S., Zhao, J., Yu, D., et al. (2023). "ReAct: Synergizing Reasoning and Acting in Language Models." ICLR 2023. [arXiv:2210.03629](https://arxiv.org/abs/2210.03629)',
        'Turpin, M., Michael, J., Perez, E., & Bowman, S. R. (2023). "Language Models Don\'t Always Say What They Think: Unfaithful Explanations in Chain-of-Thought Prompting." NeurIPS 2023. [arXiv:2305.04388](https://arxiv.org/abs/2305.04388)',
        'Anthropic. Claude API documentation: [Thinking](https://platform.claude.com/docs/en/build-with-claude/thinking) and [Extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking).',
        'OpenAI. API documentation: [Reasoning models](https://developers.openai.com/api/docs/guides/reasoning).',
        'Google. [Gemini API: Thinking](https://aistudio.google.com/docs/thinking).',
        'DeepSeek. [DeepSeek API: Thinking Mode](https://api-docs.deepseek.com/guides/thinking_mode).',
        'OpenAI. [OpenAI API: Models](https://developers.openai.com/api/docs/models).',
      ],
    },
  },
  faqSchema: {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'O chain-of-thought funciona em todos os modelos?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Não igualmente bem. Wei et al. (2022) observaram que o chain-of-thought prompting só trazia ganhos em modelos com cerca de 100B de parâmetros ou mais, e que modelos menores muitas vezes escreviam passos fluentes, mas ilógicos. Os resultados variam conforme o modelo e a tarefa, então teste modelos pequenos ou locais com seus próprios prompts. Em modelos de fronteira com raciocínio integrado (Claude Opus 5.5, GPT-6.3 Astra), o modo integrado costuma tornar o CoT no nível do prompt desnecessário.'
        }
      },
      {
        '@type': 'Question',
        name: 'O chain-of-thought aumenta o custo?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Sim. O CoT no nível do prompt aumenta os tokens de saída porque o modelo escreve o raciocínio antes da resposta final. Os modos de raciocínio integrados (Claude adaptive thinking, OpenAI GPT-6.3 Astra) também gastam tokens de pensamento, que Anthropic e OpenAI cobram como tokens de saída. Teste os dois no seu caso de uso para comparar custo e precisão.'
        }
      },
      {
        '@type': 'Question',
        name: 'Quando devo usar CoT few-shot em vez de zero-shot?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Use CoT zero-shot primeiro — é a opção mais simples. Passe para few-shot (geralmente com 2–5 exemplos) se zero-shot não for confiável ou se seu domínio exigir padrões de raciocínio específicos.'
        }
      },
      {
        '@type': 'Question',
        name: 'Posso combinar chain-of-thought com saída estruturada (JSON)?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Sim. Você pode pedir ao modelo que mostre seu raciocínio em texto simples primeiro, depois que produza um objeto JSON com a resposta final. Combine as instruções: "Pense passo a passo. Depois produza seu resultado como JSON válido."'
        }
      },
      {
        '@type': 'Question',
        name: 'Qual é a diferença entre chain-of-thought e tree-of-thought?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Chain-of-thought é uma sequência linear: etapa 1 → etapa 2 → ... → conclusão. Tree-of-thought explora múltiplos ramos (caminhos de raciocínio alternativos) e poda os mais fracos antes de chegar à resposta. Tree-of-thought pode ajudar em problemas mais difíceis, do tipo busca, mas custa mais (requer múltiplas chamadas ao modelo).'
        }
      },
      {
        '@type': 'Question',
        name: 'O OpenAI GPT-6.3 Astra requer chain-of-thought prompting?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Em geral, não. Os modelos de raciocínio da OpenAI, como GPT-6.3 Astra, têm raciocínio integrado que se ativa automaticamente. Em geral, você não precisa adicionar instruções "pense passo a passo". Basta dar a GPT-6.3 Astra o problema e definir o nível de esforço (low/medium/high/xhigh/max).'
        }
      },
      {
        '@type': 'Question',
        name: 'Posso auditar o raciocínio dos modelos de raciocínio integrados?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Sim, mas depende do modelo. Nos modelos Claude 5, o texto do pensamento fica oculto por padrão; você pode pedir um resumo pela API. A OpenAI não expõe os tokens de raciocínio brutos e oferece resumos. Para ter um raciocínio legível na saída, use CoT no nível do prompt ou um modelo aberto que emita seu raciocínio, como o DeepSeek-V4-Pro. O raciocínio escrito é uma verificação útil, mas não prova como o modelo realmente chegou à resposta.'
        }
      },
      {
        '@type': 'Question',
        name: 'O chain-of-thought prompting é adequado para aplicações em tempo real?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'O CoT no nível do prompt adiciona latência (mais tokens de saída = geração mais lenta). Para casos de uso em tempo real, use modelos menores com raciocínio mínimo, ou use endpoints de streaming para mostrar os tokens à medida que chegam.'
        }
      },
      {
        '@type': 'Question',
        name: 'Qual é a diferença entre chain-of-thought e prompt chaining?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'O chain-of-thought pede a um modelo que raciocine passo a passo dentro de um único prompt. O prompt chaining divide uma tarefa em vários prompts separados, em que a saída de cada um alimenta o seguinte. Dá para combinar: use chain-of-thought dentro de uma etapa da cadeia quando ela exigir raciocínio de vários passos.'
        }
      },
      {
        '@type': 'Question',
        name: 'O que é chain-of-thought (CoT) prompting?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Chain-of-thought (CoT) prompting, ou cadeia de pensamento, pede que um modelo de linguagem escreva os passos intermediários do raciocínio antes da resposta final. Pesquisadores do Google (Wei et al., 2022) descreveram o método com exemplos resolvidos no prompt (CoT few-shot). Kojima et al. (2022) mostraram que uma instrução como "Let\'s think step by step" também funciona sem exemplos (CoT zero-shot).'
        }
      },
      {
        '@type': 'Question',
        name: 'O CoT zero-shot sempre produz respostas curtas?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Não. Uma instrução como "Let\'s think step by step" faz o modelo escrever o raciocínio, então a saída costuma ficar mais longa. Kojima et al. (2022) usaram um segundo prompt para extrair a resposta final curta desse raciocínio. Se você quer ver o resultado de relance, peça uma última linha que comece com "Resposta:".'
        }
      },
    ]
  },
  itemListSchema: {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Variantes de chain-of-thought',
    numberOfItems: 6,
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'CoT zero-shot',
        description: '"Let\'s think step by step" sem exemplos. Elevou a precisão do InstructGPT no MultiArith de 17,7% para 78,7% (Kojima et al., 2022).'
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'CoT few-shot',
        description: 'Exemplos resolvidos com raciocínio explícito, aplicados a um problema novo. Novo estado da arte no GSM8K com um modelo de 540B (Wei et al., 2022).'
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'CoT automático',
        description: 'Gera ele mesmo os exemplos a partir de perguntas diversas. Igualou ou superou demonstrações manuais em dez benchmarks (Zhang et al., 2022).'
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: 'Self-consistency',
        description: 'Vários caminhos de raciocínio e votação majoritária. Ganho relatado de +17,9% no GSM8K sobre o CoT padrão (Wang et al., 2023).'
      },
      {
        '@type': 'ListItem',
        position: 5,
        name: 'Tree of Thoughts',
        description: 'Explora vários ramos de raciocínio e poda os fracos. Resolveu 74% das tarefas do Game of 24 contra 4% do GPT-4 com CoT (Yao et al., 2023).'
      },
      {
        '@type': 'ListItem',
        position: 6,
        name: 'ReAct',
        description: 'Intercala raciocínio com ações externas, como chamadas de API, buscas ou execução de código. Ideal com dados em tempo real ou verificação.'
      },
    ]
  },
},
    fr: {
      designSkin: 'hub',
  freshness_tier: 'semi_annual',
  theme: 'Techniques',
      heroImage: '/images/chain-of-thought-prompting-overview-hero-fr.webp',
  title: 'Chain-of-Thought Prompting : Faites penser l\'IA à haute voix',
  intro: 'Le Chain-of-Thought Prompting demande explicitement au modèle de montrer ses étapes de raisonnement au lieu de sauter directement à la réponse finale. Cela rend les décisions complexes plus faciles à auditer, déboguer et améliorer au fil du temps.',
  leadAnswerBlock: '**Le chain-of-thought (CoT) prompting demande à un modèle d\'IA de montrer son raisonnement étape par étape avant de donner sa réponse finale.** Il améliore la précision en mathématiques, en logique et sur les tâches à plusieurs étapes, surtout sur les modèles sans mode de raisonnement intégré.',
  publishDate: '2026-03-26',
  dateModified: '2026-12-13',
  lastFactChecked: '2026-12-13',
  readTime: '13 min de lecture',
  seoTitle: 'Chain-of-Thought Prompting : exemples et cas d\'usage',
  metaDescription: 'Le chain-of-thought prompting fait raisonner un modèle étape par étape. Exemples concrets, recherches à l\'appui et quand le raisonnement intégré suffit.',
  educationalLevel: 'Intermediate',
  primaryTerm: 'Chain-of-Thought Prompting',
  audience: 'Développeurs, data scientists et équipes travaillant avec GPT-6, Claude, Gemini ou des LLMs locaux',
  next_refresh_due: '2027-05-02',
  aboutTopics: ['Chain-of-Thought Prompting', 'Raisonnement Structuré', 'Ingénierie des Prompts', 'Modèles de Raisonnement'],
  toc: [
    { label: 'Points clés', anchor: '#points-cles' },
    { label: 'Faits rapides', anchor: '#faits-rapides' },
    { label: 'Qu\'est-ce que le Chain-of-Thought Prompting ?', anchor: '#quest-ce-que' },
    { label: 'Pourquoi cela importe', anchor: '#pourquoi-importe' },
    { label: 'Quand cela aide (et quand ce n\'est pas nécessaire)', anchor: '#quand-aide' },
    { label: 'Comment écrire des prompts efficaces', anchor: '#prompts-efficaces' },
    { label: 'Exemple de raisonnement', anchor: '#reasoning-example' },
    { label: 'Chain-of-Thought dans PromptQuorum', anchor: '#in-promptquorum' },
    { label: 'Comment utiliser CoT', anchor: '#comment-utiliser' },
    { label: 'CoT vs modèles de raisonnement intégrés', anchor: '#cot-vs-raisonnement' },
    { label: 'Variantes Chain-of-Thought', anchor: '#variantes' },
    { label: 'FAQ', anchor: '#faq' },
    { label: 'Sources', anchor: '#sources' },
  ],
  schema: {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    url: 'https://www.promptquorum.com/fr/prompt-engineering/chain-of-thought-prompting',
    inLanguage: 'fr',
    headline: 'Chain-of-Thought Prompting : Faites penser l\'IA à haute voix',
    description: 'Ce qu\'est le Chain-of-Thought Prompting, pourquoi cela importe, et comment structurer les prompts pour que les modèles affichent leur raisonnement clairement.',
    datePublished: '2026-03-26',
    dateModified: '2026-12-13',
    keywords: ['Chain-of-Thought Prompting', 'raisonnement étape par étape', 'ingénierie des prompts', 'modèles de raisonnement', 'extended thinking'],
    author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
    publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
    about: [
      { '@type': 'Thing', name: 'Chain-of-Thought Prompting' },
      { '@type': 'Thing', name: 'Modèles de langage' },
      { '@type': 'Thing', name: 'Raisonnement' },
      { '@type': 'Thing', name: 'Sortie structurée' },
    ],
    'proficiencyLevel': 'Intermediate',
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['.article-intro', '.key-takeaways'],
    },
  },
  sections: {
    tldr: {
      id: 'points-cles',
      isTldr: true,
      title: 'Points clés',
      items: [
        '**Le Chain-of-Thought Prompting demande aux modèles d\'afficher leurs étapes de raisonnement avant la réponse finale**, améliore la précision sur les tâches mathématiques, logiques et multi-étapes.',
        'Le Zero-shot CoT (« réfléchis pas à pas ») est l\'option la plus simple et aide surtout les grands modèles. Le Few-shot CoT (avec exemples) est plus fiable.',
        'En 2026, les modèles dotés de capacités de raisonnement, comme Claude Opus 5.5 et les modèles de raisonnement d\'OpenAI (par exemple GPT-6.3 Astra), disposent de **modes de raisonnement intégrés** qui rendent le CoT au niveau du prompt le plus souvent inutile – en général, vous n\'avez pas besoin de dire « réfléchis pas à pas ».',
        'Le CoT augmente les tokens de sortie, donc le coût. Les modes de raisonnement intégrés consomment aussi des tokens de réflexion, qu\'Anthropic et OpenAI facturent comme des tokens de sortie.',
        'Utilisez le CoT au niveau du prompt sur les modèles sans mode de raisonnement intégré, comme de nombreux petits modèles ou modèles locaux, pour raisonner à moindre coût. Sur les modèles frontière, le mode de raisonnement intégré donne généralement une meilleure précision sur les tâches difficiles qu\'un prompt simple ; comparez les deux sur votre propre tâche.',
        'CoT est précieux pour les mathématiques, la logique, la planification et l\'analyse des causes. Omettez-le pour la classification simple, les réponses courtes et la rédaction rapide.',
      ]
    },
    quickFacts: {
      title: 'Faits rapides',
      snippets: [
        { type: 'in-one-sentence', text: 'Le chain-of-thought demande au modèle de dérouler des étapes intermédiaires avant de répondre, ce qui améliore la justesse sur les raisonnements en plusieurs étapes au prix de plus de tokens et de réponses plus lentes.' },
        { type: 'in-plain-terms', text: 'C\'est demander au modèle de montrer son raisonnement. En réfléchissant à voix haute, il peut repérer certaines de ses erreurs en cours de route au lieu de lâcher une supposition assurée : d\'où son utilité en maths et en logique, et son faible apport pour retrouver un fait.' },
      ],
      numberedItems: [
        '**Introduit par :** Wei et al. (2022), Google Research (Brain Team) — article de NeurIPS 2022',
        '**Résultat clé :** Le CoT zero-shot ("Let\'s think step by step") a fait passer la précision d\'InstructGPT (text-davinci-002) sur MultiArith de 17,7 % à 78,7 % (Kojima et al., 2022)',
        '**Phrase déclencheur:** « Réfléchissons pas à pas » (Zero-shot) ou exemples (Few-shot)',
        '**Évolution en 2026 :** Les modes de raisonnement intégrés (OpenAI GPT-6.3 Astra, Claude adaptive thinking) automatisent le CoT en interne',
        '**Impact sur les coûts:** CoT au niveau du prompt = plus de tokens; modes de raisonnement = budget séparé de tokens de raisonnement',
        '**Meilleurs modèles pour le CoT au niveau du prompt :** Modèles sans mode de raisonnement intégré, comme la version instruct de Llama 4 Scout et de nombreux petits modèles locaux',
      ]
    },
    whatIsChainOfThought: {
      id: 'quest-ce-que',
      title: 'Ce qu\'est le Chain-of-Thought Prompting',
      content: [
        '**Le Chain-of-Thought Prompting incite le modèle à argumenter pas à pas avant de conclure.** Au lieu de retourner simplement « la réponse », le modèle écrit les calculs intermédiaires, les étapes logiques ou les explications.',
        'Vous déclenchez ce comportement par des instructions comme « réfléchis pas à pas » ou en fournissant des exemples où le raisonnement est explicite. Le résultat : une trace écrite que vous pouvez lire et vérifier, même si elle ne reflète pas toujours la façon dont le modèle est réellement parvenu à sa réponse ([Turpin et al., 2023](https://arxiv.org/abs/2305.04388)).',
      ],
    },
    whyItMatters: {
      id: 'pourquoi-importe',
      title: 'Pourquoi le Chain-of-Thought Prompting importe',
      content: [
        '**Le Chain-of-Thought Prompting importe car il rend le comportement des modèles plus transparent sur les tâches multi-étapes.** En voyant chaque étape, vous pouvez repérer les malinterprétations, les hypothèses manquantes ou les erreurs de calcul.',
        'Cet avantage est particulièrement précieux en analyse, planification et dépannage. Au lieu d\'une sortie unique et opaque, vous obtenez un récit vérifiable et documentable.',
      ],
      callouts: [
        {
          type: 'info',
          label: 'Fonctionne avec les modèles locaux',
          text: 'Le gain du chain-of-thought dépend de la taille du modèle : Wei et al. (2022) ont constaté qu\'il n\'aidait que les modèles d\'environ 100 Md de paramètres ou plus, et que les petits modèles écrivaient souvent des étapes fluides mais illogiques. Les résultats varient selon le modèle et la tâche ; testez les modèles locaux avec vos propres prompts via [Ollama ou LM Studio](https://www.promptquorum.com/local-llms).'
        }
      ],
    },
    whenItHelps: {
      id: 'quand-aide',
      title: 'Quand le Chain-of-Thought aide',
      content: [
        '**Le Chain-of-Thought Prompting brille sur les tâches qui se divisent naturellement en étapes claires, mais n\'est pas nécessaire pour chaque prompt.** Il excelle quand le chemin est aussi important que la destination.',
        'Le raisonnement en chaîne de pensée est ce qui permet à un agent à appel d\'outils de rester fiable sur des tâches multi-étapes. Pour une stack d\'agent local qui donne à un modèle compatible CoT la possibilité d\'interroger des bases de données et d\'éditer des fichiers, voir [Agents IA locaux avec MCP](/fr/power-local-llm/local-ai-agents-with-mcp).',
        'Les bons cas d\'usage incluent:',
      ],
      items: [
        'Problèmes de raisonnement mathématique et quantitatif.',
        'Énigmes logiques multi-étapes ou analyses décisionnelles.',
        'Analyses de causes profondes, examens post-mortem d\'incidents et discussions de compromis.',
        'Tâches de planification où la séquence d\'actions doit être explicite.',
      ],
    },
    whenItDoesntHelp: {
      content: [
        'Pour la classification simple, la rédaction rapide ou les réponses factuelles brèves, le Chain-of-Thought ajoute souvent de la verbosité sans grande valeur ajoutée. Dans les domaines sensibles, vous préférerez parfois garder le raisonnement interne et afficher uniquement la réponse finale aux utilisateurs.',
      ],
    },
    example: {
      title: 'Exemple de raisonnement en chaîne de pensée : sans et avec CoT',
      content: [
        '**La différence devient claire en comparant un prompt direct avec un autre qui demande explicitement du raisonnement.** Voici un exemple simple de décision.',
        '**[Mauvais prompt]**',
        '"Quel projet devrions-nous prioriser au prochain trimestre?"',
        '**[Bon prompt]**',
        '"Vous êtes responsable des opérations produit. Nous avons trois projets candidats pour le prochain trimestre. Utilisez le raisonnement en chaîne de pensée pour décider quel projet prioriser. 1) Listez les critères de décision que vous utiliserez (par exemple, impact sur le chiffre d\'affaires, risque, alignement stratégique). 2) Évaluez chaque projet par rapport à ces critères étape par étape. 3) Faites une recommandation claire et justifiez-la en 3–5 phrases. À la fin, fournissez une courte réponse finale commençant par `Recommandation:` sur une ligne séparée."',
        'Dans la version « bonne », le modèle explique comment il a choisi ses critères, comment chaque projet se classe, puis propose une recommandation que vous pouvez contester ou accepter.',
      ],
    },
    reasoningExample: {
      id: 'reasoning-example',
      title: 'Exemple de raisonnement en chaîne de pensée : zero-shot et few-shot',
      content: [
        '**Un exemple de raisonnement en chaîne de pensée montre les étapes entre la question et la réponse.** Vous pouvez copier les deux prompts ci-dessous ; les réponses sont illustratives et ne sont pas la sortie enregistrée d\'un modèle précis.',
        '**Prompt zero-shot :** « Une salle est réservée à partir de 9 h 40 pour trois sessions de 35 minutes, avec 10 minutes de pause entre les sessions. À quelle heure finit la dernière ? Raisonnons étape par étape. »',
        '**Réponse illustrative :** « 1) Sessions : 3 × 35 = 105 minutes. 2) Pauses : trois sessions sont séparées par deux pauses, soit 2 × 10 = 20 minutes. 3) Total : 125 minutes, soit 2 h 05. 4) 9 h 40 + 2 h 05 = 11 h 45. Réponse : 11 h 45. »',
        '**Prompt few-shot :** « Q : Une boutique a 4 boîtes de 12 stylos et en vend 17. Combien en reste-t-il ? R : 4 × 12 = 48 stylos. 48 − 17 = 31. La réponse est 31. Q : Un entrepôt a 6 palettes de 24 canettes et en expédie 50. Combien en reste-t-il ? R : »',
        '**Réponse illustrative :** « 6 × 24 = 144 canettes. 144 − 50 = 94. La réponse est 94. »',
      ],
    },
    howToWrite: {
      id: 'prompts-efficaces',
      title: 'Comment écrire des prompts Chain-of-Thought efficaces',
      content: [
        '**Pour écrire des prompts Chain-of-Thought efficaces, vous devez définir la structure du raisonnement et celle de la réponse finale.** Les demandes vagues comme « explique plus » sont moins fiables que des instructions concrètes.',
        'Un modèle pratique est:',
      ],
      items: [
        'Assignez un rôle au modèle (par exemple « Vous êtes un analyste de données senior »).',
        'Spécifiez qu\'il doit penser étape par étape ou utiliser le Chain-of-Thought.',
        'Définissez les sections de raisonnement attendues (par exemple hypothèses, calculs, comparaison, conclusion).',
        'Demandez une réponse finale courte et clairement marquée à la fin pour une utilisation rapide.',
      ],
    },
    howtWriteNote: {
      content: [
        'Cela sépare le raisonnement détaillé de la sortie concise, ce qui est utile quand vous intégrez le résultat dans d\'autres outils ou rapports.',
      ],
    },
    inPromptQuorum: {
      id: 'in-promptquorum',
      title: 'Chain-of-Thought Prompting dans PromptQuorum',
      content: [
        '**PromptQuorum est un outil de dispatch multi-modèles où vous pouvez appliquer le Chain-of-Thought Prompting de manière cohérente sur différents modèles.** Vous écrivez un prompt Chain-of-Thought structuré et l\'envoyez à plusieurs fournisseurs en parallèle.',
        'Dans PromptQuorum, vous pouvez:',
      ],
      items: [
        'Combiner les instructions Chain-of-Thought avec des frameworks centrés sur le raisonnement comme TRACE ou APE pour que les étapes de raisonnement soient explicitement étiquetées.',
        'Comparer comment différents modèles traitent la même tâche de raisonnement et inspecter leurs traces pas à pas côte à côte.',
        'Enregistrer les prompts Chain-of-Thought comme modèles pour les analyses récurrentes, les revues d\'incidents ou les décisions stratégiques.',
      ],
    },
    inPromptQuorumClosing: {
      content: [
        'Cela transforme le Chain-of-Thought Prompting d\'une astuce ponctuelle en partie intégrante et reproductible de votre processus décisionnel.',
      ],
    },
    howToStart: {
      id: 'comment-utiliser',
      title: 'Comment utiliser le Chain-of-Thought (CoT) Prompting',
      numberedItems: [
        '**Pour les tâches logiques, de raisonnement ou de dépannage, demandez au modèle de « réfléchir pas à pas » avant de répondre.** Au lieu de « Quel est le bug? », demandez « Retracez l\'exécution pas à pas, puis identifiez le bug."',
        '**Fournissez un exemple travaillé montrant le raisonnement étape par étape.** Ne le décrivez pas seulement—montrez au modèle ce que cela ressemble. Exemple: « Tout d\'abord, je vérifie la signature de la fonction... Puis, je retrace le premier appel avec l\'entrée X..."',
        '**Utilisez des prompts explicites comme « Réfléchissons pas à pas » ou « D\'abord... Ensuite...»** Ceux-ci déclenchent un raisonnement plus réfléchi dans le modèle.',
        '**Pour les problèmes complexes, demandez au modèle de retracer les résultats intermédiaires.** Exemple: « Retracez l\'exécution de cette fonction pour l\'entrée [5]. Montrez la valeur de chaque variable après chaque ligne."',
        '**Combinez CoT avec des résultats vérifiables: demandez au modèle de montrer son travail pour que vous puissiez l\'auditer.** « Expliquez votre raisonnement à chaque étape. Si vous faites une erreur, je devrais pouvoir la voir dans votre travail présenté."',
      ],
    },
    mathExample: {
      title: 'Exemple mathématique : calcul de chiffre d\'affaires',
      content: [
        '**Sans CoT, le modèle peut donner une seule réponse finale. Avec CoT, le modèle affiche les calculs étape par étape.**',
        '**Sans CoT:**',
        '« Un client achète 50 unités à 15 € l\'unité, mais bénéficie d\'une réduction de 10 %. Combien paie le client ? »',
        'Modèle: « 675 € »',
        '**Avec CoT:**',
        '« Un client achète 50 unités à 15 € l\'unité, mais bénéficie d\'une réduction de 10 %. Travaillez pas à pas: 1) Calculez le sous-total. 2) Calculez le montant de la réduction. 3) Soustrayez la réduction du sous-total pour obtenir le prix final. »',
        'Modèle: « 1) Sous-total = 50 × 15 € = 750 €. 2) Réduction = 10 % de 750 € = 75 €. 3) Prix final = 750 € − 75 € = 675 €. »',
        'Les deux donnent la même réponse, mais la version CoT montre les calculs et permet de détecter les erreurs (par exemple, si quelqu\'un calcule mal 10 % de 750 €).',
      ],
    },
    reasoningModels: {
      id: 'cot-vs-raisonnement',
      title: 'CoT vs modèles de raisonnement intégrés (2026)',
      content: [
        '**En 2026, les modèles dotés de capacités de raisonnement – Claude Opus 5.5, les modèles de raisonnement d\'OpenAI (par exemple GPT-6.3 Astra) et Gemini 4 Carbon – disposent de modes de raisonnement intégrés qui internalisent automatiquement le Chain-of-Thought.** En général, vous n\'avez pas besoin d\'ajouter des instructions « réfléchis pas à pas » sur ces modèles.',
        '**Quand utiliser le CoT au niveau du prompt :** Modèles sans mode de raisonnement intégré (par exemple la version instruct de Llama 4 Scout), LLM locaux, modèles dont la réflexion est désactivée ou réglée sur un effort faible, ou lorsque vous voulez éviter le surcoût des tokens de réflexion.',
        '**Quand utiliser les modes de raisonnement intégrés :** Tâches difficiles sur les modèles frontière, où le mode intégré fait généralement mieux qu\'un prompt simple (comparez les deux sur votre propre tâche), tâches très mathématiques, analyses complexes. Claude et OpenAI facturent les tokens de raisonnement (réflexion) comme des tokens de sortie : le coût augmente avec la durée de réflexion du modèle. Testez vos prompts CoT dans la [console Anthropic](https://platform.claude.com/) ou le [Playground OpenAI](https://platform.openai.com/playground) avant la mise en production.',
      ],
      columns: ['Approche', 'Meilleure pour', 'Coûts', 'Transparence', 'Modèles'],
      rows: [
        { 'Approche': 'CoT au niveau du prompt (« réfléchis pas à pas »)', 'Meilleure pour': 'Petits modèles, LLMs locaux, tâches sensibles aux coûts', 'Coûts': 'Augmente les tokens de sortie', 'Transparence': 'Complet: étapes visibles dans la sortie', 'Modèles': 'Llama 4 Scout instruct, petits modèles locaux' },
        { 'Approche': 'Claude adaptive thinking (Opus 5.5, Sonnet 5.5)', 'Meilleure pour': 'Analyse complexe', 'Coûts': 'Tokens de réflexion facturés comme tokens de sortie', 'Transparence': 'Résumés via API sur demande', 'Modèles': 'Claude Opus 5.5, Claude Sonnet 5.5' },
        { 'Approche': 'OpenAI GPT-6.3 Astra', 'Meilleure pour': 'Problèmes les plus difficiles (maths, codage, compétitions)', 'Coûts': 'Tokens de raisonnement facturés comme tokens de sortie', 'Transparence': 'Raisonnement brut caché ; résumés disponibles', 'Modèles': 'OpenAI GPT-6.3 Astra' },
        { 'Approche': 'Gemini 4 Carbon', 'Meilleure pour': 'Intégration Google Cloud, écosystème Gemini', 'Coûts': 'Tokens de réflexion facturés comme tokens de sortie', 'Transparence': 'Paramètre thinking_level (LOW, MEDIUM, HIGH)', 'Modèles': 'Gemini 4 Carbon' },
        { 'Approche': 'DeepSeek-V4-Pro', 'Meilleure pour': 'Option open-weights, raisonnement auto-hébergé', 'Coûts': 'Poids ouverts (MIT) ; coûts matériel ou API', 'Transparence': 'Le texte du raisonnement accompagne la réponse', 'Modèles': 'DeepSeek-V4-Pro' },
      ],
      callouts: [
        {
          type: 'tip',
          label: 'Conseil',
          text: 'Pour les coûts, utilisez le CoT au niveau du prompt sur les modèles plus petits. Si la précision sur les problèmes difficiles est votre priorité, utilisez GPT-6.3 Astra ou Claude adaptive thinking et laissez le modèle gérer le raisonnement en interne.'
        }
      ],
    },
    cotVariants: {
      id: 'variantes',
      title: 'Variantes et extensions Chain-of-Thought',
      content: [
        '**Au-delà du modèle de base « réfléchis pas à pas », les chercheurs ont développé plusieurs variantes CoT, chacune optimisée pour différents types de problèmes.**',
      ],
      items: [
        '**CoT zero-shot (Kojima et al., 2022) :** Ajoutez "Let\'s think step by step" sans exemple. Aide surtout les grands modèles et reste le plus simple à mettre en œuvre. Dans l\'article, il a fait passer la précision d\'InstructGPT (text-davinci-002) de 17,7 % à 78,7 % sur MultiArith et de 10,4 % à 40,7 % sur GSM8K.',
        '**CoT few-shot (Wei et al., 2022) :** Montrez quelques exemples résolus au raisonnement explicite, puis demandez au modèle d\'appliquer le même schéma à un nouveau problème. Plus fiable que le zero-shot, mais il faut rédiger les exemples à la main. Avec huit exemples, un modèle de 540 Md de paramètres a établi un nouvel état de l\'art sur le benchmark de maths GSM8K, devant GPT-3 affiné avec un vérificateur.',
        '**CoT automatique (Zhang et al., 2022) :** Génère lui-même les exemples résolus en échantillonnant des questions variées et en y répondant avec l\'amorce zero-shot. Sur dix benchmarks de raisonnement avec GPT-3, il a égalé ou dépassé les démonstrations écrites à la main.',
        '**[Self-consistency](/fr/prompt-engineering/self-consistency-prompting) (Wang et al., 2023) :** Générez plusieurs chemins de raisonnement CoT indépendants, puis retenez la réponse finale par vote majoritaire. L\'article rapporte des gains par rapport au CoT standard de +17,9 % sur GSM8K, +11,0 % sur SVAMP, +12,2 % sur AQuA, +6,4 % sur StrategyQA et +3,9 % sur ARC-Challenge.',
        '**[Tree of Thoughts](/fr/prompt-engineering/tree-of-thought-and-react) (Yao et al., 2023) :** Au lieu d\'une chaîne linéaire, explore plusieurs branches de raisonnement et élague les plus faibles. Sur la tâche Game of 24, GPT-4 avec CoT a résolu 4 % des tâches, contre 74 % avec Tree of Thoughts. Utile pour la planification, la recherche et les énigmes.',
        '**[ReAct](/fr/prompt-engineering/tree-of-thought-and-react) (Yao et al., 2023) :** Entrelace le raisonnement avec des actions externes (appeler des API, interroger des bases de données, exécuter du code) et réinjecte les résultats dans l\'étape suivante. Idéal pour les tâches réelles nécessitant des données en direct ou une vérification.',
      ],
    },
    modelComparison: {
      title: 'Comparaison de modèles : comment les modèles gèrent le CoT Prompting (2026)',
      columns: ['Modèle', 'CoT au niveau du prompt', 'Raisonnement intégré', 'Meilleur cas d\'usage', 'Coût (approx.)'],
      rows: [
        { 'Modèle': 'Claude Opus 5.5', 'CoT au niveau du prompt': 'Généralement non nécessaire', 'Raisonnement intégré': 'Adaptive thinking', 'Meilleur cas d\'usage': 'Analyses approfondies', 'Coût (approx.)': 'Plus élevé (entrée + sortie + tokens de raisonnement)' },
        { 'Modèle': 'Claude Sonnet 5.5', 'CoT au niveau du prompt': 'Généralement non nécessaire', 'Raisonnement intégré': 'Adaptive thinking', 'Meilleur cas d\'usage': 'Équilibre coûts/précision', 'Coût (approx.)': 'Moyen' },
        { 'Modèle': 'Claude Haiku 5.5', 'CoT au niveau du prompt': 'Généralement non nécessaire', 'Raisonnement intégré': 'Adaptive thinking', 'Meilleur cas d\'usage': 'Raisonnement rapide et économique', 'Coût (approx.)': 'Bas' },
        { 'Modèle': 'OpenAI GPT-6.3 Astra', 'CoT au niveau du prompt': 'Généralement non nécessaire', 'Raisonnement intégré': 'Niveaux d\'effort (low, medium, high, xhigh, max)', 'Meilleur cas d\'usage': 'Problèmes au niveau des compétitions', 'Coût (approx.)': 'Tokens de raisonnement facturés en sortie (voir tarifs)' },
        { 'Modèle': 'GPT-6 Luna', 'CoT au niveau du prompt': 'Facultatif', 'Raisonnement intégré': 'Effort de raisonnement réglable', 'Meilleur cas d\'usage': 'Déploiement sensible aux budgets', 'Coût (approx.)': 'Axé sur l\'efficacité (voir tarifs)' },
        { 'Modèle': 'Gemini 4 Carbon', 'CoT au niveau du prompt': 'Fonctionne', 'Raisonnement intégré': 'Niveaux de réflexion (param thinking_level)', 'Meilleur cas d\'usage': 'Intégration Google Cloud', 'Coût (approx.)': '4 $ / 20 $ par million de tokens (entrée/sortie)' },
        { 'Modèle': 'Gemini Flash', 'CoT au niveau du prompt': 'Facultatif', 'Raisonnement intégré': 'Niveaux de réflexion réglables', 'Meilleur cas d\'usage': 'Réponses rapides', 'Coût (approx.)': 'Bas' },
        { 'Modèle': 'DeepSeek-V4-Pro', 'CoT au niveau du prompt': 'Généralement non nécessaire', 'Raisonnement intégré': 'Le mode réflexion renvoie le raisonnement', 'Meilleur cas d\'usage': 'Open-weights, auto-hébergé', 'Coût (approx.)': 'Poids sous licence MIT ; coûts matériels à prévoir' },
        { 'Modèle': 'Llama 4', 'CoT au niveau du prompt': 'Recommandé', 'Raisonnement intégré': 'Aucun dans les versions instruct de base', 'Meilleur cas d\'usage': 'Déploiement local, confidentialité', 'Coût (approx.)': 'Auto-hébergé (dépend du calcul)' },
      ],
    },
    relatedReading: {
      title: 'Ressources connexes',
      items: [
        '[Qu\'est-ce que l\'ingénierie des prompts ? Un guide complet 2026](/fr/prompt-engineering/what-is-prompt-engineering)',
        '[Sorties structurées et prompting avec schéma JSON](/fr/prompt-engineering/structured-output-and-json-mode)',
        '[Hallucinations de l\'IA : pourquoi l\'IA invente des choses](/fr/prompt-engineering/ai-hallucinations-why-ai-makes-things-up)',
        '[Constrained Prompting : limiter les sorties des modèles](/fr/prompt-engineering/constrained-prompting)',
        '[Comment construire un système de dispatch multi-modèles](/fr/prompt-engineering/multi-model-prompt-testing-workflows)',
        '[Tests et cadre d\'évaluation de prompts](/fr/prompt-engineering/best-prompt-testing-evaluation-tools)',
        '[Chaînage de prompts : décomposer les tâches complexes](/fr/prompt-engineering/prompt-chaining)',
        '[Zero-shot vs few-shot prompting](/fr/prompt-engineering/zero-shot-vs-few-shot)',
        '[Self-consistency prompting](/fr/prompt-engineering/self-consistency-prompting)',
        '[Tree of Thought et ReAct](/fr/prompt-engineering/tree-of-thought-and-react)',
      ],
    },
    faqSection: {
      id: 'faq',
      title: 'Foire aux questions',
      faqs: [
        {
          q: 'Le Chain-of-Thought fonctionne-t-il sur tous les modèles ?',
          a: 'Pas aussi bien partout. Wei et al. (2022) ont constaté que le chain-of-thought prompting n\'apportait des gains qu\'aux modèles d\'environ 100 Md de paramètres ou plus, et que les petits modèles écrivaient souvent des étapes fluides mais illogiques. Les résultats varient selon le modèle et la tâche : testez les modèles petits ou locaux avec vos propres prompts. Sur les modèles frontière dotés d\'un raisonnement intégré (Claude Opus 5.5, GPT-6.3 Astra), le mode intégré rend souvent le CoT au niveau du prompt inutile.'
        },
        {
          q: 'Le Chain-of-Thought augmente-t-il les coûts ?',
          a: 'Oui. Le CoT au niveau du prompt augmente les tokens de sortie, car le modèle écrit son raisonnement avant la réponse finale. Les modes de raisonnement intégrés (Claude adaptive thinking, OpenAI GPT-6.3 Astra) consomment aussi des tokens de réflexion, qu\'Anthropic et OpenAI facturent comme des tokens de sortie. Testez les deux sur votre cas d\'usage pour comparer coût et précision.'
        },
        {
          q: 'Quand devrais-je utiliser le Few-shot CoT au lieu du Zero-shot ?',
          a: 'Utilisez d\'abord le Zero-shot CoT – c\'est l\'option la plus simple. Passez au Few-shot (généralement avec 2–5 exemples) si le Zero-shot est peu fiable ou si votre domaine nécessite des modèles de raisonnement spécifiques (par exemple, analyse financière avec structure de postes standardisée).'
        },
        {
          q: 'Puis-je combiner le Chain-of-Thought avec la sortie structurée (JSON) ?',
          a: 'Oui. Vous pouvez demander au modèle d\'afficher d\'abord son raisonnement en texte clair, puis de produire un objet JSON avec la réponse finale. Combinez les instructions : « Réfléchis pas à pas. Puis produis ton résultat en JSON valide. »'
        },
        {
          q: 'Quelle est la différence entre Chain-of-Thought et Tree-of-Thought ?',
          a: 'Chain-of-Thought est une séquence linéaire : étape 1 → étape 2 → ... → conclusion. Tree-of-Thought explore plusieurs branches (chemins de raisonnement alternatifs) et élague les plus faibles avant d\'arriver à la réponse. Tree-of-Thought peut aider sur des problèmes plus difficiles de type recherche, mais il coûte plus cher (nécessite plusieurs appels de modèle).'
        },
        {
          q: 'OpenAI GPT-6.3 Astra nécessite-t-il du Chain-of-Thought Prompting ?',
          a: 'Généralement non. Les modèles de raisonnement d\'OpenAI, comme GPT-6.3 Astra, disposent d\'un raisonnement intégré qui s\'active automatiquement. En général, vous n\'avez pas besoin d\'ajouter des instructions « réfléchis pas à pas ». Donnez simplement à GPT-6.3 Astra le problème et réglez le niveau d\'effort (low/medium/high/xhigh/max) pour contrôler le budget de raisonnement à dépenser.'
        },
        {
          q: 'Puis-je auditer le raisonnement des modèles avec raisonnement intégré ?',
          a: 'Oui, mais cela dépend du modèle. Sur les modèles Claude 5, le texte de réflexion est masqué par défaut ; vous pouvez demander un résumé via l\'API. OpenAI n\'expose pas les tokens de raisonnement bruts et propose des résumés. Pour obtenir un raisonnement lisible dans la sortie, utilisez le CoT au niveau du prompt ou un modèle ouvert qui affiche son raisonnement, comme DeepSeek-V4-Pro. Le raisonnement écrit est un contrôle utile, mais il ne prouve pas comment le modèle est réellement parvenu à sa réponse.'
        },
        {
          q: 'Le Chain-of-Thought Prompting convient-il aux applications en temps réel ?',
          a: 'Le CoT au niveau du prompt ajoute de la latence (plus de tokens de sortie = génération plus lente). Pour les cas d\'usage en temps réel, soit utilisez des modèles plus petits avec un raisonnement minimal, soit utilisez des points d\'extrémité en continu pour afficher les tokens au fur et à mesure. Les modes de raisonnement intégrés peuvent ajouter encore plus de latence ; mesurez votre cas d\'usage spécifique.'
        },
        {
          q: 'Quelle est la différence entre le chain-of-thought et le chaînage de prompts (prompt chaining) ?',
          a: 'Le chain-of-thought demande à un modèle de raisonner étape par étape dans un seul prompt. Le chaînage de prompts découpe une tâche en plusieurs prompts distincts, la sortie de chacun alimentant le suivant. On peut les combiner : utilisez le chain-of-thought dans une étape de la chaîne lorsque cette étape exige un raisonnement à plusieurs pas.'
        },
        {
          q: 'Qu\'est-ce que le chain-of-thought (CoT) prompting ?',
          a: 'Le chain-of-thought (CoT) prompting, ou chaîne de pensée, demande à un modèle de langage d\'écrire les étapes intermédiaires de son raisonnement avant la réponse finale. Des chercheurs de Google (Wei et al., 2022) ont décrit la méthode avec des exemples résolus dans le prompt (CoT few-shot). Kojima et al. (2022) ont montré qu\'une consigne comme « Let\'s think step by step » fonctionne aussi sans exemple (CoT zero-shot).'
        },
        {
          q: 'Le CoT zero-shot produit-il toujours des réponses courtes ?',
          a: 'Non. Une consigne comme « Let\'s think step by step » amène le modèle à écrire son raisonnement, la sortie est donc généralement plus longue. Kojima et al. (2022) utilisaient un second prompt pour extraire la réponse finale courte de ce raisonnement. Pour voir le résultat d\'un coup d\'œil, demandez une dernière ligne commençant par « Réponse : ».'
        },
      ],
    },
    sources: {
      id: 'sources',
      title: 'Sources et ressources supplémentaires',
      items: [
        'Wei, J., Wang, X., Schuurmans, D., Bosma, M., Ichter, B., Xia, F., Chi, E., Le, Q., & Zhou, D. (2022). "Chain-of-Thought Prompting Elicits Reasoning in Large Language Models." NeurIPS 2022. [arXiv:2201.11903](https://arxiv.org/abs/2201.11903)',
        'Kojima, T., Gu, S. S., Reid, M., Matsuo, Y., & Iwasawa, Y. (2022). "Large Language Models are Zero-Shot Reasoners." NeurIPS 2022. [arXiv:2205.11916](https://arxiv.org/abs/2205.11916)',
        'Wang, X., Wei, J., Schuurmans, D., et al. (2023). "Self-Consistency Improves Chain of Thought Reasoning in Language Models." ICLR 2023. [arXiv:2203.11171](https://arxiv.org/abs/2203.11171)',
        'Zhang, Z., Zhang, A., Li, M., & Smola, A. (2022). "Automatic Chain of Thought Prompting in Large Language Models." arXiv preprint. [arXiv:2210.03493](https://arxiv.org/abs/2210.03493)',
        'Yao, S., Yu, D., Zhao, J., et al. (2023). "Tree of Thoughts: Deliberate Problem Solving with Large Language Models." NeurIPS 2023. [arXiv:2305.10601](https://arxiv.org/abs/2305.10601)',
        'Yao, S., Zhao, J., Yu, D., et al. (2023). "ReAct: Synergizing Reasoning and Acting in Language Models." ICLR 2023. [arXiv:2210.03629](https://arxiv.org/abs/2210.03629)',
        'Turpin, M., Michael, J., Perez, E., & Bowman, S. R. (2023). "Language Models Don\'t Always Say What They Think: Unfaithful Explanations in Chain-of-Thought Prompting." NeurIPS 2023. [arXiv:2305.04388](https://arxiv.org/abs/2305.04388)',
        'Anthropic. Claude API documentation: [Thinking](https://platform.claude.com/docs/en/build-with-claude/thinking) and [Extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking).',
        'OpenAI. API documentation: [Reasoning models](https://developers.openai.com/api/docs/guides/reasoning).',
        'Google. [Gemini API: Thinking](https://aistudio.google.com/docs/thinking).',
        'DeepSeek. [DeepSeek API: Thinking Mode](https://api-docs.deepseek.com/guides/thinking_mode).',
        'OpenAI. [OpenAI API: Models](https://developers.openai.com/api/docs/models).',
      ],
    },
  },
  faqSchema: {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Le Chain-of-Thought fonctionne-t-il sur tous les modèles ?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Pas aussi bien partout. Wei et al. (2022) ont constaté que le chain-of-thought prompting n\'apportait des gains qu\'aux modèles d\'environ 100 Md de paramètres ou plus, et que les petits modèles écrivaient souvent des étapes fluides mais illogiques. Les résultats varient selon le modèle et la tâche : testez les modèles petits ou locaux avec vos propres prompts. Sur les modèles frontière dotés d\'un raisonnement intégré (Claude Opus 5.5, GPT-6.3 Astra), le mode intégré rend souvent le CoT au niveau du prompt inutile.'
        }
      },
      {
        '@type': 'Question',
        name: 'Le Chain-of-Thought augmente-t-il les coûts ?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Oui. Le CoT au niveau du prompt augmente les tokens de sortie, car le modèle écrit son raisonnement avant la réponse finale. Les modes de raisonnement intégrés (Claude adaptive thinking, OpenAI GPT-6.3 Astra) consomment aussi des tokens de réflexion, qu\'Anthropic et OpenAI facturent comme des tokens de sortie. Testez les deux sur votre cas d\'usage pour comparer coût et précision.'
        }
      },
      {
        '@type': 'Question',
        name: 'Quand devrais-je utiliser le Few-shot CoT au lieu du Zero-shot ?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Utilisez d\'abord le Zero-shot CoT – c\'est l\'option la plus simple. Passez au Few-shot (généralement avec 2–5 exemples) si le Zero-shot est peu fiable ou si votre domaine nécessite des modèles de raisonnement spécifiques (par exemple, analyse financière avec structure de postes standardisée).'
        }
      },
      {
        '@type': 'Question',
        name: 'Puis-je combiner le Chain-of-Thought avec la sortie structurée (JSON) ?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Oui. Vous pouvez demander au modèle d\'afficher d\'abord son raisonnement en texte clair, puis de produire un objet JSON avec la réponse finale. Combinez les instructions : « Réfléchis pas à pas. Puis produis ton résultat en JSON valide. »'
        }
      },
      {
        '@type': 'Question',
        name: 'Quelle est la différence entre Chain-of-Thought et Tree-of-Thought ?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Chain-of-Thought est une séquence linéaire : étape 1 → étape 2 → ... → conclusion. Tree-of-Thought explore plusieurs branches (chemins de raisonnement alternatifs) et élague les plus faibles avant d\'arriver à la réponse. Tree-of-Thought peut aider sur des problèmes plus difficiles de type recherche, mais il coûte plus cher (nécessite plusieurs appels de modèle).'
        }
      },
      {
        '@type': 'Question',
        name: 'OpenAI GPT-6.3 Astra nécessite-t-il du Chain-of-Thought Prompting ?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Généralement non. Les modèles de raisonnement d\'OpenAI, comme GPT-6.3 Astra, disposent d\'un raisonnement intégré qui s\'active automatiquement. En général, vous n\'avez pas besoin d\'ajouter des instructions « réfléchis pas à pas ». Donnez simplement à GPT-6.3 Astra le problème et réglez le niveau d\'effort (low/medium/high/xhigh/max) pour contrôler le budget de raisonnement à dépenser.'
        }
      },
      {
        '@type': 'Question',
        name: 'Puis-je auditer le raisonnement des modèles avec raisonnement intégré ?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Oui, mais cela dépend du modèle. Sur les modèles Claude 5, le texte de réflexion est masqué par défaut ; vous pouvez demander un résumé via l\'API. OpenAI n\'expose pas les tokens de raisonnement bruts et propose des résumés. Pour obtenir un raisonnement lisible dans la sortie, utilisez le CoT au niveau du prompt ou un modèle ouvert qui affiche son raisonnement, comme DeepSeek-V4-Pro. Le raisonnement écrit est un contrôle utile, mais il ne prouve pas comment le modèle est réellement parvenu à sa réponse.'
        }
      },
      {
        '@type': 'Question',
        name: 'Le Chain-of-Thought Prompting convient-il aux applications en temps réel ?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Le CoT au niveau du prompt ajoute de la latence (plus de tokens de sortie = génération plus lente). Pour les cas d\'usage en temps réel, soit utilisez des modèles plus petits avec un raisonnement minimal, soit utilisez des points d\'extrémité en continu pour afficher les tokens au fur et à mesure. Les modes de raisonnement intégrés peuvent ajouter encore plus de latence ; mesurez votre cas d\'usage spécifique.'
        }
      },
      {
        '@type': 'Question',
        name: 'Quelle est la différence entre le chain-of-thought et le chaînage de prompts (prompt chaining) ?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Le chain-of-thought demande à un modèle de raisonner étape par étape dans un seul prompt. Le chaînage de prompts découpe une tâche en plusieurs prompts distincts, la sortie de chacun alimentant le suivant. On peut les combiner : utilisez le chain-of-thought dans une étape de la chaîne lorsque cette étape exige un raisonnement à plusieurs pas.'
        }
      },
      {
        '@type': 'Question',
        name: 'Qu\'est-ce que le chain-of-thought (CoT) prompting ?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Le chain-of-thought (CoT) prompting, ou chaîne de pensée, demande à un modèle de langage d\'écrire les étapes intermédiaires de son raisonnement avant la réponse finale. Des chercheurs de Google (Wei et al., 2022) ont décrit la méthode avec des exemples résolus dans le prompt (CoT few-shot). Kojima et al. (2022) ont montré qu\'une consigne comme « Let\'s think step by step » fonctionne aussi sans exemple (CoT zero-shot).'
        }
      },
      {
        '@type': 'Question',
        name: 'Le CoT zero-shot produit-il toujours des réponses courtes ?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Non. Une consigne comme « Let\'s think step by step » amène le modèle à écrire son raisonnement, la sortie est donc généralement plus longue. Kojima et al. (2022) utilisaient un second prompt pour extraire la réponse finale courte de ce raisonnement. Pour voir le résultat d\'un coup d\'œil, demandez une dernière ligne commençant par « Réponse : ».'
        }
      },
    ]
  },
  itemListSchema: {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Variantes du chain-of-thought',
    numberOfItems: 6,
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'CoT zero-shot',
        description: '"Let\'s think step by step" sans exemple. A fait passer la précision d\'InstructGPT sur MultiArith de 17,7 % à 78,7 % (Kojima et al., 2022).'
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'CoT few-shot',
        description: 'Exemples résolus au raisonnement explicite, appliqués à un nouveau problème. Nouvel état de l\'art sur GSM8K avec un modèle de 540 Md (Wei et al., 2022).'
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'CoT automatique',
        description: 'Génère lui-même les exemples à partir de questions variées. A égalé ou dépassé les démonstrations manuelles sur dix benchmarks (Zhang et al., 2022).'
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: 'Self-consistency',
        description: 'Plusieurs chemins de raisonnement, vote majoritaire. Gain rapporté de +17,9 % sur GSM8K par rapport au CoT standard (Wang et al., 2023).'
      },
      {
        '@type': 'ListItem',
        position: 5,
        name: 'Tree of Thoughts',
        description: 'Explore plusieurs branches de raisonnement et élague les plus faibles. A résolu 74 % des tâches Game of 24 contre 4 % pour GPT-4 avec CoT (Yao et al., 2023).'
      },
      {
        '@type': 'ListItem',
        position: 6,
        name: 'ReAct',
        description: 'Entrelace raisonnement et actions externes (appels d\'API, recherches, exécution de code). Idéal avec des données en direct ou une vérification.'
      },
    ]
  },
},
    ja: {
      designSkin: 'hub',
  freshness_tier: 'semi_annual',
  theme: 'Techniques',
      heroImage: '/images/chain-of-thought-prompting-overview-hero-ja.webp',
  title: 'Chain-of-Thoughtプロンプティング: AIに推論プロセスを見せさせる',
  intro: 'Chain-of-Thoughtプロンプティングは、最終的な答えに直接飛び込むのではなく、モデルに推論ステップを明示的に示すように要求する技術です。複雑な判断をより監査しやすく、デバッグしやすく、時間とともに改善しやすくします。',
  leadAnswerBlock: '**Chain-of-Thought（CoT）プロンプティングは、最終回答の前にAIモデルへ推論を段階的に示させる手法です。** 数学・論理・多段階タスクの精度を高め、組み込み推論モードのないモデルで特に役立ちます。',
  publishDate: '2026-03-26',
  dateModified: '2026-12-13',
  lastFactChecked: '2026-12-13',
  readTime: '13分で読める',
  seoTitle: 'Chain-of-Thoughtプロンプティングとは？例と使い方',
  metaDescription: 'Chain-of-Thoughtプロンプティングは、モデルに段階的に推論させる手法です。具体例、元になった研究、組み込み推論モードとの使い分けを解説します。',
  educationalLevel: 'Intermediate',
  primaryTerm: 'Chain-of-Thoughtプロンプティング',
  audience: '開発者、データサイエンティスト、GPT-6、Claude、Gemini、ローカルLLMで構築するチーム',
  next_refresh_due: '2027-05-02',
  aboutTopics: ['Chain-of-Thought Prompting', '構造化推論', 'プロンプトエンジニアリング', '推論モデル'],
  toc: [
    { label: '重要ポイント', anchor: '#juuyou-pointo' },
    { label: 'クイックファクト', anchor: '#quick-facts' },
    { label: '例: CoTなし/あり', anchor: '#example' },
    { label: '数学の例: 収益計算', anchor: '#math-example' },
    { label: '推論の例', anchor: '#reasoning-example' },
    { label: 'PromptQuorumでのChain-of-Thought', anchor: '#in-promptquorum' },
    { label: 'モデル比較', anchor: '#model-comparison' },
    { label: '関連リソース', anchor: '#related' },
    { label: 'FAQ', anchor: '#faq' },
    { label: 'ソース', anchor: '#sources' },
  ],
  schema: {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    url: 'https://www.promptquorum.com/ja/prompt-engineering/chain-of-thought-prompting',
    inLanguage: 'ja',
    headline: 'Chain-of-Thoughtプロンプティング: AIに推論プロセスを見せさせる',
    description: 'Chain-of-Thoughtプロンプティングとは何か、いつ役立つのか、モデルに推論を明確に示させるプロンプトをどのように構成するか。',
    datePublished: '2026-03-26',
    dateModified: '2026-12-13',
    keywords: ['Chain-of-Thoughtプロンプティング', 'ステップバイステップの推論', 'プロンプトエンジニアリング', '推論モデル', 'Extended Thinking'],
    author: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
    publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
    about: [
      { '@type': 'Thing', name: 'Chain-of-Thought Prompting' },
      { '@type': 'Thing', name: '大規模言語モデル' },
      { '@type': 'Thing', name: '推論' },
      { '@type': 'Thing', name: '構造化出力' },
    ],
    'proficiencyLevel': 'Intermediate',
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['.article-intro', '.key-takeaways'],
    },
  },
  sections: {
    tldr: {
      id: 'juuyou-pointo',
      isTldr: true,
      title: '重要ポイント',
      items: [
        '**Chain-of-Thoughtプロンプティングはモデルに推論ステップを最終回答前に表示させ、** 数学、論理、複数ステップのタスクで精度を向上させます。',
        'Zero-shot CoT(「ステップバイステップで考えて」)は最も簡単な方法で、主に大きなモデルで効果があります。Few-shot CoT(例付き)はより信頼性が高い。',
        '2026年、Claude Opus 5.5やOpenAIの推論モデル（たとえばGPT-6.3 Astra）のように推論機能を備えたモデルは **組み込み推論モード** を備えており、プロンプトレベルのCoTは多くの場合不要です—通常は「ステップバイステップで考えて」と言う必要はありません。',
        'CoTは出力トークンを増やすため、コストも増えます。組み込み推論モードも思考トークンを消費し、AnthropicとOpenAIはこれを出力トークンとして課金します。',
        '組み込み推論モードのないモデル（小型モデルやローカル実行モデルの多く）では、低コストで推論させるためにプロンプトレベルのCoTを使います。フロンティアモデルでは、難しいタスクでは通常のプロンプトより組み込み推論モードのほうが精度が高くなる傾向があるため、ご自身のタスクで両方を比較してください。',
        'CoTは数学、論理、計画、根本原因分析に最も価値があります。シンプルな分類、短い回答、素早いコピーライティングではスキップしてください。',
      ]
    },
    quickFacts: {
      id: 'quick-facts',
      title: 'クイックファクト',
      snippets: [
        { type: 'in-one-sentence', text: '思考の連鎖プロンプティングは、回答前に中間ステップを踏ませる手法であり、多段階の推論における正確性を高める一方、トークン消費が増え応答は遅くなります。' },
        { type: 'in-plain-terms', text: 'モデルに途中式を書かせるということです。声に出して考えさせると、自信満々の当てずっぽうを口にする前に、自分の誤りに途中で気づくことがあります。数学や論理で効く一方、事実を調べるだけの用途ではあまり役に立ちません。' },
      ],
      numberedItems: [
        '**提唱:** Wei et al.（2022）、Google Research（Brain Team）— NeurIPS 2022の論文',
        '**重要な結果:** Zero-shot CoT（"Let\'s think step by step"）により、InstructGPT（text-davinci-002）のMultiArith精度が17.7%から78.7%に上昇（Kojima et al., 2022）',
        '**トリガーフレーズ:** 「ステップバイステップで考えましょう」(Zero-shot)または実例(Few-shot)',
        '**2026年の進化:** 組み込み推論モード（OpenAI GPT-6.3 Astra、Claude adaptive thinking）がCoTを内部で自動化',
        '**コスト影響:** プロンプトレベルCoT = より多くの出力トークン; 推論モード = 独立した思考トークン予算',
        '**プロンプトレベルCoTに最適:** 組み込み推論モードのないモデル（Llama 4 Scoutのinstruct版や多くの小型ローカルモデルなど）',
      ]
    },
    whatIsChainOfThought: {
      title: 'Chain-of-Thoughtプロンプティングとは',
      content: [
        '**Chain-of-Thoughtプロンプティングは、モデルに最終結論を与える前にステップバイステップで推論するよう要求する手法です。** 単に「答え」を返すのではなく、モデルは中間の計算、論理的なステップ、または説明を書き出します。',
        '「ステップバイステップで考えて」「あなたの推論を示して」といった指示や、推論が明示的に示された実例を提供することで、この動作を引き出すことができます。その結果、読んで確認できる推論の記録が得られますが、モデルが実際にどのように答えに至ったかを常に反映しているとは限りません（[Turpin et al., 2023](https://arxiv.org/abs/2305.04388)）。',
      ],
    },
    whyItMatters: {
      title: 'Chain-of-Thoughtプロンプティングが重要な理由',
      content: [
        '**Chain-of-Thoughtプロンプティングが重要なのは、複数ステップの推論を伴うタスクで、モデルの動作をより透明にするためです。** 各ステップを見ることで、誤った解釈、欠落した仮定、または計算エラーを特定できます。',
        'これは分析、計画、トラブルシューティングなどの領域で特に価値があります。単一の不透明な出力ではなく、チェック、修正、またはドキュメントとして再利用できるナラティブが得られます。',
      ],
      callouts: [
        {
          type: 'info',
          label: 'ローカルモデルで動作',
          text: 'Chain-of-Thoughtの効果はモデルの規模に左右されます。Wei et al.（2022）は、約100Bパラメータ以上のモデルでのみ効果があり、小さいモデルは流暢でも非論理的なステップを書くことが多いと報告しています。結果はモデルとタスクで異なるため、[OllamaやLM Studio](https://www.promptquorum.com/local-llms)でローカルモデルを自分のプロンプトで試してください。'
        }
      ],
    },
    whenItHelps: {
      title: 'Chain-of-Thoughtが役立つ場面',
      content: [
        '**Chain-of-Thoughtプロンプティングは、自然に明確なステップに分割されるタスクで最も役立ちますが、すべてのプロンプトに必要なわけではありません。** 目的地と同じくらいパスが重要な場所で輝きます。',
        'Chain-of-Thought 推論こそが、ツール呼び出し型エージェントを複数ステップのタスクで安定させる仕組みです。CoT 対応モデルにデータベース照会やファイル編集の能力を与えるローカルエージェント構成については、[MCP を使ったローカル AI エージェント](/ja/power-local-llm/local-ai-agents-with-mcp)を参照してください。',
        '適切なユースケースには次のようなものがあります:',
      ],
      items: [
        '数学と量的推論の問題。',
        '複数ステップの論理的パズルや意思決定分析。',
        '根本原因分析、インシデント事後分析、トレードオフの議論。',
        '一連のアクションが明示的である必要がある計画タスク。',
      ],
    },
    whenItDoesntHelp: {
      title: 'Chain-of-Thoughtが役に立たない場面',
      content: [
        '単純な分類、素早いコピーライティング、または短い事実上の回答に対しては、Chain-of-Thoughtはしばしば余分な冗長性を追加するだけで、余り追加の価値をもたらしません。機密性の高い領域では、推論を内部に保持し、最終的な答えだけをエンドユーザーに示したい場合もあります。',
      ],
    },
    example: {
      id: 'example',
      title: '例: Chain-of-Thoughtなしとありの比較',
      content: [
        '**直接的な回答プロンプトと推論を明示的に要求するプロンプトを比較すると、違いが明確になります。** 以下は簡単な意思決定の例です。',
        '**[悪いプロンプト]**',
        '"次の四半期にどのプロジェクトを優先すべきか?"',
        '**[良いプロンプト]**',
        '"あなたは製品オペレーションマネージャーです。次の四半期に向けた3つの候補プロジェクトがあります。Chain-of-Thoughtの推論を使用して、どのプロジェクトを優先するかを決定してください。1) 使用する意思決定基準をリストアップしてください(例えば、収益への影響、リスク、戦略との整合性)。2) これらの基準に対して各プロジェクトを段階的に評価してください。3) 明確な推奨事項を提供し、3〜5文で正当化してください。最後に、別の行の「推奨事項:」で始まる短い最終回答を提供してください。"',
        '「良い」バージョンでは、モデルはどのように基準を選択したか、各プロジェクトがどのようにスコアリングされたか、そして提示する推奨事項を説明します。異議を唱えたり、受け入れたりできます。',
      ],
    },
    reasoningExample: {
      id: 'reasoning-example',
      title: '思考の連鎖（Chain-of-Thought）推論の例：Zero-ShotとFew-Shot',
      content: [
        '**Chain-of-Thought推論の例は、質問から答えまでの途中のステップを示します。** 以下の2つのプロンプトはコピーして使えます。回答は説明用の例で、特定のモデルの実際の出力を記録したものではありません。',
        '**Zero-Shotプロンプト：** 「会議室は9:40から、35分のセッション3回分が予約されています。セッションの間には10分の休憩があります。最後のセッションは何時に終わりますか。ステップバイステップで考えましょう。」',
        '**回答例：** 「1) セッション：3 × 35 = 105分。2) 休憩：3回のセッションの間の休憩は2回なので、2 × 10 = 20分。3) 合計：125分、つまり2時間5分。4) 9:40 + 2:05 = 11:45。答え：11:45。」',
        '**Few-Shotプロンプト：** 「問：店に12本入りのペンが4箱あり、17本売れました。残りは何本ですか。答：4 × 12 = 48本。48 − 17 = 31。答えは31です。問：倉庫に24缶を積んだパレットが6枚あり、50缶を出荷しました。残りは何缶ですか。答：」',
        '**回答例：** 「6 × 24 = 144缶。144 − 50 = 94。答えは94です。」',
      ],
    },
    howToWrite: {
      title: '効果的なChain-of-Thoughtプロンプトの書き方',
      content: [
        '**効果的なChain-of-Thoughtプロンプトを書くには、推論の構造と最終的な答えの構造を定義する必要があります。** 「もっと説明して」のようなあいまいなリクエストは、具体的な指示ほど信頼できません。',
        '実用的なパターンは次のとおりです:',
      ],
      items: [
        'モデルにそのロール(例えば「あなたはシニアデータアナリストです」)を伝えてください。',
        'ステップバイステップで考える、またはChain-of-Thoughtを使用すべきことを指定してください。',
        '期待される推論のセクション(例えば仮定、計算、比較、結論)を定義してください。',
        'すばやく使用できるように、短く、明確にマークされた最終的な答えを最後に要求してください。',
      ],
    },
    howtWriteNote: {
      title: '注意点',
      content: [
        'これは詳細な推論から簡潔な出力を分離し、結果を他のツールやレポートに統合する場合に有用です。',
      ],
    },
    inPromptQuorum: {
      id: 'in-promptquorum',
      title: 'PromptQuorumでのChain-of-Thoughtプロンプティング',
      content: [
        '**PromptQuorumは、異なるモデル全体でChain-of-Thoughtプロンプティングを一貫して適用できるマルチモデルAIディスパッチツールです。** 1つの構造化されたChain-of-Thoughtプロンプトを書き、複数のプロバイダーに並行して送信します。',
        'PromptQuorumでは、以下が可能です:',
      ],
      items: [
        'Chain-of-Thoughtの指示と、TRACE、APEなどの推論に焦点を当たったフレームワークを組み合わせることで、思考ステップが明示的にラベル付けされます。',
        '異なるモデルが同じ推論タスクをどのように処理し、ステップバイステップのトレースを並べて検査するかを比較します。',
        'Chain-of-Thoughtプロンプトをテンプレートとして保存し、繰り返し分析、インシデント復習、戦略的判断で使用します。',
      ],
    },
    inPromptQuorumClosing: {
      title: '実用的な活用',
      content: [
        'これにより、Chain-of-Thoughtプロンプティングは一度限りのトリックから、意思決定プロセスの反復可能な部分へと変わります。',
      ],
    },
    howToStart: {
      title: 'Chain-of-Thought (CoT)プロンプティングの始め方',
      numberedItems: [
        '**論理、推論、またはデバッグタスクの場合、答える前にモデルに「ステップバイステップで考えて」と要求してください。** 「バグは何か?」ではなく、「実行をステップバイステップで追跡してから、バグを特定してください」と尋ねてください。',
        '**ステップバイステップの推論を示す実例を提供してください。** 説明するだけでなく、ステップバイステップの推論がどのように見えるかをモデルに示してください。例: 「まず、関数シグネチャをチェックします... 次に、最初の呼び出しを入力Xでトレースします...」',
        '**「ステップバイステップで考えましょう」または「まず...を特定してから...」などの明示的なプロンプトを使用してください。** これらはモデルでより慎重な推論を引き出します。',
        '**複雑な問題については、モデルに中間出力をトレースするよう要求してください。** 例: 「この関数を入力[5]で実行をトレースしてください。各行の後に各変数の値を表示してください。」',
        '**CoTを検証可能な出力と組み合わせてください: 監査できるようにモデルに作業を示すよう要求してください。** 「各ステップであなたの推論を説明してください。もしあなたが誤りを犯した場合、私はあなたの示した作業からそれを見つけることができるはずです。」',
      ],
    },
    mathExample: {
      id: 'math-example',
      title: '数学の例: 収益計算',
      content: [
        '**CoTなしではモデルは単一の最終回答を与えるかもしれません。CoTではモデルは計算をステップバイステップで表示します。**',
        '**CoTなし:**',
        '「顧客が1単位15ドルで50単位を購入し、10%割引を受け取ります。顧客はいくら支払いますか?」',
        'モデル: 「675ドル」',
        '**CoTあり:**',
        '「顧客が1単位15ドルで50単位を購入し、10%割引を受け取ります。ステップバイステップで作業してください: 1)小計を計算します。 2)割引額を計算します。 3)小計から割引を引いて最終価格を取得します。」',
        'モデル: 「1)小計 = 50 × 15ドル = 750ドル。 2)割引 = 750ドルの10% = 75ドル。 3)最終価格 = 750ドル − 75ドル = 675ドル。」',
        'どちらも同じ答えを与えますが、CoT版は数学を見せ、エラーを発見できます(例えば、誰かが750ドルの10%を誤って計算した場合)。',
      ],
    },
    reasoningModels: {
      title: 'CoT対組み込み推論モデル (2026)',
      content: [
        '**2026年、推論機能を備えたモデル – Claude Opus 5.5、OpenAIの推論モデル（たとえばGPT-6.3 Astra）、Gemini 4 Carbon – は、Chain-of-Thoughtを自動的に内部化する組み込み推論モードを備えています。** これらのモデルに「ステップバイステップで考えて」という指示を追加する必要は通常ありません。',
        '**プロンプトレベルCoTを使う場合:** 組み込み推論モードのないモデル（例: Llama 4 Scoutのinstruct版）、ローカルLLM、思考をオフまたは低い負荷に設定したモデル、または思考トークンの追加コストを避けたい場合。',
        '**組み込み推論モードを使う場合:** フロンティアモデルでの難しいタスク（通常のプロンプトより組み込みモードのほうが精度が高くなる傾向があるため、ご自身のタスクで両方を比較してください）、数学の重いタスク、複雑な分析。ClaudeとOpenAIは推論（思考）トークンを出力トークンとして課金するため、モデルが長く考えるほどコストが増えます。本番導入の前に、[Anthropic Console](https://platform.claude.com/)または[OpenAI Playground](https://platform.openai.com/playground)でCoTプロンプトをテストしてください。',
      ],
      columns: ['アプローチ', '最適な用途', 'コスト', '透明性', 'モデル'],
      rows: [
        { 'アプローチ': 'プロンプトレベルCoT(「ステップバイステップで考えて」)', '最適な用途': '小さいモデル、ローカルLLM、コスト感応的なタスク', 'コスト': '出力トークンを増やす', '透明性': '完全: 出力に表示されるステップ', 'モデル': 'Llama 4 Scout instruct、小型ローカルモデル' },
        { 'アプローチ': 'Claude adaptive thinking（Opus 5.5、Sonnet 5.5）', '最適な用途': '複雑な分析', 'コスト': '思考トークンは出力トークンとして課金', '透明性': 'リクエスト時にAPIで要約を取得', 'モデル': 'Claude Opus 5.5、Claude Sonnet 5.5' },
        { 'アプローチ': 'OpenAI GPT-6.3 Astra', '最適な用途': '最難関問題(数学、コーディング、競技)', 'コスト': '推論トークンは出力トークンとして課金', '透明性': '生の推論は非公開、要約は利用可能', 'モデル': 'OpenAI GPT-6.3 Astra' },
        { 'アプローチ': 'Gemini 4 Carbon', '最適な用途': 'Google Cloud統合、Geminiエコシステム', 'コスト': '思考トークンは出力トークンとして課金', '透明性': 'thinking_levelパラメータ(LOW、MEDIUM、HIGH)', 'モデル': 'Gemini 4 Carbon' },
        { 'アプローチ': 'DeepSeek-V4-Pro', '最適な用途': 'オープンウェイトオプション、セルフホスト推論', 'コスト': 'オープンウェイト(MIT)、ハードウェア費用またはAPI料金', '透明性': '回答とともに推論テキストを返す', 'モデル': 'DeepSeek-V4-Pro' },
      ],
      callouts: [
        {
          type: 'tip',
          label: 'ヒント',
          text: 'コスト効率のためには、小さいモデルでプロンプトレベルのCoTを使用してください。難しい問題で精度を重視する場合は、GPT-6.3 AstraまたはClaude adaptive thinkingを使用し、モデルに推論を内部で処理させてください。'
        }
      ],
    },
    cotVariants: {
      title: 'Chain-of-Thoughtバリエーションと拡張',
      content: [
        '**基本的な「ステップバイステップで考えて」パターンの先へ、研究者は複数のCoTバリアントを開発し、それぞれが異なる問題タイプに最適化されています。**',
      ],
      items: [
        '**Zero-shot CoT（Kojima et al., 2022）:** 例なしで "Let\'s think step by step" を加えます。主に大きなモデルで効果があり、実装が最も簡単です。論文では、InstructGPT（text-davinci-002）の精度がMultiArithで17.7%から78.7%、GSM8Kで10.4%から40.7%に上昇しました。',
        '**Few-shot CoT（Wei et al., 2022）:** 推論を明示した実例を数件示し、新しい問題に同じパターンを適用させます。Zero-shotより信頼性が高い一方、実例を手作業で書く必要があります。8件の実例で、540Bパラメータのモデルが数学ベンチマークGSM8Kで当時の最高精度を記録し、検証器付きのファインチューニング済みGPT-3を上回りました。',
        '**Automatic CoT（Zhang et al., 2022）:** 多様な質問をサンプリングし、Zero-shotの合図で回答させることで、実例を自動生成します。GPT-3を用いた10件の推論ベンチマークで、手書きの実例と同等かそれ以上でした。',
        '**[Self-Consistency](/ja/prompt-engineering/self-consistency-prompting)（Wang et al., 2023）:** 独立したCoT推論パスを複数生成し、最終回答を多数決で決めます。論文は標準CoT比でGSM8K +17.9%、SVAMP +11.0%、AQuA +12.2%、StrategyQA +6.4%、ARC-Challenge +3.9%の向上を報告しています。',
        '**[Tree of Thoughts](/ja/prompt-engineering/tree-of-thought-and-react)（Yao et al., 2023）:** 一本の連鎖の代わりに複数の推論ブランチを探索し、弱いものを剪定します。Game of 24では、CoTプロンプティングのGPT-4が4%のタスクを解いたのに対し、Tree of Thoughtsは74%でした。計画、探索、パズル型の問題に向きます。',
        '**[ReAct](/ja/prompt-engineering/tree-of-thought-and-react)（Yao et al., 2023）:** 推論と外部アクション（API呼び出し、データベース検索、コード実行）を交互に行い、結果を次の推論に取り込みます。ライブデータや検証が必要な実世界のタスクに最適です。',
      ],
    },
    modelComparison: {
      id: 'model-comparison',
      title: 'モデル比較: 2026年のCoTプロンプティング対応状況',
      columns: ['モデル', 'プロンプトレベルCoT', '組み込み推論', 'ベストユースケース', 'コスト(約)'],
      rows: [
        { 'モデル': 'Claude Opus 5.5', 'プロンプトレベルCoT': '多くの場合不要', '組み込み推論': 'Adaptive thinking', 'ベストユースケース': '高度な分析', 'コスト(約)': 'より高い(入力+出力+思考トークン)' },
        { 'モデル': 'Claude Sonnet 5.5', 'プロンプトレベルCoT': '多くの場合不要', '組み込み推論': 'Adaptive thinking', 'ベストユースケース': 'バランスの取れたコスト/精度', 'コスト(約)': '中程度' },
        { 'モデル': 'Claude Haiku 5.5', 'プロンプトレベルCoT': '多くの場合不要', '組み込み推論': 'Adaptive thinking', 'ベストユースケース': '高速でコスト効率的な推論', 'コスト(約)': '低い' },
        { 'モデル': 'OpenAI GPT-6.3 Astra', 'プロンプトレベルCoT': '多くの場合不要', '組み込み推論': 'エフォートレベル(low、medium、high、xhigh、max)', 'ベストユースケース': '競技レベルの問題', 'コスト(約)': '推論トークンは出力として課金(料金表参照)' },
        { 'モデル': 'GPT-6 Luna', 'プロンプトレベルCoT': '任意', '組み込み推論': '推論エフォートを調整可能', 'ベストユースケース': '予算意識の高いデプロイメント', 'コスト(約)': '効率重視(料金表参照)' },
        { 'モデル': 'Gemini 4 Carbon', 'プロンプトレベルCoT': '機能する', '組み込み推論': '思考レベル (thinking_levelパラメータ)', 'ベストユースケース': 'Google Cloud統合', 'コスト(約)': '100万トークンあたり$4／$20（入力／出力）' },
        { 'モデル': 'Gemini Flash', 'プロンプトレベルCoT': '任意', '組み込み推論': '思考レベルを調整可能', 'ベストユースケース': '高速応答', 'コスト(約)': '低い' },
        { 'モデル': 'DeepSeek-V4-Pro', 'プロンプトレベルCoT': '多くの場合不要', '組み込み推論': '思考モードが推論テキストを返す', 'ベストユースケース': 'オープンウェイト、セルフホスト', 'コスト(約)': 'MITライセンスの重み、ハードウェア費用は別' },
        { 'モデル': 'Llama 4', 'プロンプトレベルCoT': '推奨', '組み込み推論': 'ベースのinstructリリースにはなし', 'ベストユースケース': 'ローカルデプロイメント、プライバシー', 'コスト(約)': 'セルフホスト(コンピュート依存)' },
      ],
    },
    relatedReading: {
      id: 'related',
      title: '関連リソース',
      items: [
        '[プロンプトエンジニアリングとは? 完全ガイド2026](/ja/prompt-engineering/what-is-prompt-engineering)',
        '[構造化出力とJSONスキーマプロンプティング](/ja/prompt-engineering/structured-output-and-json-mode)',
        '[AIハルシネーション：AIがなぜ物を作り出すのか](/ja/prompt-engineering/ai-hallucinations-why-ai-makes-things-up)',
        '[制約付きプロンプティング: モデル出力を制限](/ja/prompt-engineering/constrained-prompting)',
        '[マルチモデルディスパッチシステムの構築方法](/ja/prompt-engineering/multi-model-prompt-testing-workflows)',
        '[プロンプトテスト&評価フレームワーク](/ja/prompt-engineering/best-prompt-testing-evaluation-tools)',
        '[プロンプトチェーニング：大きなタスクを段階に分ける方法](/ja/prompt-engineering/prompt-chaining)',
        '[ゼロショット vs. フューショットプロンプティング](/ja/prompt-engineering/zero-shot-vs-few-shot)',
        '[セルフコンシステンシープロンプティング](/ja/prompt-engineering/self-consistency-prompting)',
        '[Tree of Thought & ReAct](/ja/prompt-engineering/tree-of-thought-and-react)',
      ],
    },
    faqSection: {
      id: 'faq',
      title: 'よくある質問',
      faqs: [
        {
          q: 'Chain-of-Thoughtはすべてのモデルで機能しますか?',
          a: '同じようには機能しません。Wei et al.（2022）は、Chain-of-Thoughtプロンプティングが効果を示したのは約100Bパラメータ以上のモデルだけで、小さいモデルは流暢でも非論理的なステップを書くことが多いと報告しています。結果はモデルとタスクで異なるため、小型モデルやローカルモデルは自分のプロンプトで試してください。組み込み推論を持つフロンティアモデル（Claude Opus 5.5、GPT-6.3 Astra）では、組み込みモードによってプロンプトレベルのCoTが不要になることが多いです。'
        },
        {
          q: 'Chain-of-Thoughtはコストを増やしますか?',
          a: 'はい。プロンプトレベルのCoTは、モデルが最終回答の前に推論を書き出すため、出力トークンが増えます。組み込み推論モード（Claude adaptive thinking、OpenAI GPT-6.3 Astra）も思考トークンを消費し、AnthropicとOpenAIはこれを出力トークンとして課金します。ユースケースで両方を試し、コストと精度を比較してください。'
        },
        {
          q: 'Zero-shotの代わりにFew-shot CoTを使用する場合は?',
          a: 'まずZero-shot CoTを使用します – 最もシンプルな方法です。Zero-shotが信頼できない場合、または領域が特定の推論パターンを必要とする場合は、Few-shot（通常は2–5例）に移動します(例: 標準化された行項目構造で財務分析)。'
        },
        {
          q: 'Chain-of-Thoughtを構造化出力 (JSON) と組み合わせることができますか?',
          a: 'はい。モデルに最初にテキストで推論を表示させ、次にJSONオブジェクトで最終回答を生成させるよう要求できます。指示を組み合わせます: 「ステップバイステップで考えてください。次に、有効なJSONとして結果を出力してください。」'
        },
        {
          q: 'Chain-of-ThoughtとTree-of-Thoughtの違いは何ですか?',
          a: 'Chain-of-Thoughtは線形シーケンス: ステップ1 → ステップ2 → ... → 結論。Tree-of-Thoughtは複数のブランチ(代替推論パス)を探索し、答えに到達する前に弱いものを剪定します。Tree-of-Thoughtは、探索的な難しい問題で役立つことがありますが、コストが高くなります(複数のモデル呼び出しが必要)。'
        },
        {
          q: 'OpenAI GPT-6.3 AstraはChain-of-Thoughtプロンプティングが必要ですか?',
          a: '通常は不要です。OpenAIの推論モデル（GPT-6.3 Astraなど）は、自動的にアクティブになる組み込み推論を備えています。「ステップバイステップで考えて」という指示を追加する必要は通常ありません。GPT-6.3 Astraに問題を与え、エフォートレベル(low/medium/high/xhigh/max)を設定して、支出する思考予算を制御します。'
        },
        {
          q: '組み込み推論モデルの推論を監査できますか?',
          a: 'はい。ただしモデルによります。Claude 5系のモデルでは思考テキストは既定で非表示で、API経由で要約をリクエストできます。OpenAIは生の推論トークンを公開せず、要約を提供します。出力で読める推論が必要な場合は、プロンプトレベルのCoTか、DeepSeek-V4-Proのように推論を出力するオープンモデルを使います。書き出された推論は有用な確認手段ですが、モデルが実際にどのように答えに至ったかを証明するものではありません。'
        },
        {
          q: 'Chain-of-Thoughtプロンプティングはリアルタイムアプリケーションに適していますか?',
          a: 'プロンプトレベルのCoTは遅延を追加します(より多くの出力トークン = より遅い生成)。リアルタイムユースケースの場合、最小限の推論で小さいモデルを使用するか、ストリーミングエンドポイントを使用してトークンが到着すると表示します。組み込み推論モードはさらに多くの遅延を追加する可能性があります; 特定のユースケースをベンチマークします。'
        },
        {
          q: 'Chain-of-Thoughtとプロンプトチェーンの違いは何ですか？',
          a: 'Chain-of-Thoughtは、1つのプロンプトの中でモデルに段階的に推論させる手法です。プロンプトチェーンは、タスクを複数の別々のプロンプトに分け、各出力を次のプロンプトに渡します。両者は組み合わせられ、チェーンの1つのステップが多段階の推論を必要とするときに、そのステップ内でChain-of-Thoughtを使います。'
        },
        {
          q: 'CoT（Chain-of-Thought）プロンプティングとは何ですか？',
          a: 'CoTプロンプティング（思考の連鎖）は、最終的な答えの前に途中の推論ステップを言語モデルに書き出させる手法です。Googleの研究者（Wei et al., 2022）は、解き方を示した例をプロンプトに含める方法（Few-shot CoT）を報告しました。Kojima et al.（2022）は、"Let\'s think step by step"のような一言だけで例がなくても機能すること（Zero-shot CoT）を示しました。'
        },
        {
          q: 'Zero-shot CoTの回答は必ず短くなりますか？',
          a: 'いいえ。"Let\'s think step by step"のような指示を加えるとモデルは推論を書き出すため、出力は通常長くなります。Kojima et al.（2022）は、2つ目のプロンプトでその推論から短い最終回答を取り出しました。結果をすぐ確認したい場合は、最後の行を「答え：」で始めるように指定してください。'
        },
      ],
    },
    sources: {
      id: 'sources',
      title: 'ソースと追加参考文献',
      items: [
        'Wei, J., Wang, X., Schuurmans, D., Bosma, M., Ichter, B., Xia, F., Chi, E., Le, Q., & Zhou, D. (2022). "Chain-of-Thought Prompting Elicits Reasoning in Large Language Models." NeurIPS 2022. [arXiv:2201.11903](https://arxiv.org/abs/2201.11903)',
        'Kojima, T., Gu, S. S., Reid, M., Matsuo, Y., & Iwasawa, Y. (2022). "Large Language Models are Zero-Shot Reasoners." NeurIPS 2022. [arXiv:2205.11916](https://arxiv.org/abs/2205.11916)',
        'Wang, X., Wei, J., Schuurmans, D., et al. (2023). "Self-Consistency Improves Chain of Thought Reasoning in Language Models." ICLR 2023. [arXiv:2203.11171](https://arxiv.org/abs/2203.11171)',
        'Zhang, Z., Zhang, A., Li, M., & Smola, A. (2022). "Automatic Chain of Thought Prompting in Large Language Models." arXiv preprint. [arXiv:2210.03493](https://arxiv.org/abs/2210.03493)',
        'Yao, S., Yu, D., Zhao, J., et al. (2023). "Tree of Thoughts: Deliberate Problem Solving with Large Language Models." NeurIPS 2023. [arXiv:2305.10601](https://arxiv.org/abs/2305.10601)',
        'Yao, S., Zhao, J., Yu, D., et al. (2023). "ReAct: Synergizing Reasoning and Acting in Language Models." ICLR 2023. [arXiv:2210.03629](https://arxiv.org/abs/2210.03629)',
        'Turpin, M., Michael, J., Perez, E., & Bowman, S. R. (2023). "Language Models Don\'t Always Say What They Think: Unfaithful Explanations in Chain-of-Thought Prompting." NeurIPS 2023. [arXiv:2305.04388](https://arxiv.org/abs/2305.04388)',
        'Anthropic. Claude API documentation: [Thinking](https://platform.claude.com/docs/en/build-with-claude/thinking) and [Extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking).',
        'OpenAI. API documentation: [Reasoning models](https://developers.openai.com/api/docs/guides/reasoning).',
        'Google. [Gemini API: Thinking](https://aistudio.google.com/docs/thinking).',
        'DeepSeek. [DeepSeek API: Thinking Mode](https://api-docs.deepseek.com/guides/thinking_mode).',
        'OpenAI. [OpenAI API: Models](https://developers.openai.com/api/docs/models).',
      ],
    },
  },
  faqSchema: {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Chain-of-Thoughtはすべてのモデルで機能しますか?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: '同じようには機能しません。Wei et al.（2022）は、Chain-of-Thoughtプロンプティングが効果を示したのは約100Bパラメータ以上のモデルだけで、小さいモデルは流暢でも非論理的なステップを書くことが多いと報告しています。結果はモデルとタスクで異なるため、小型モデルやローカルモデルは自分のプロンプトで試してください。組み込み推論を持つフロンティアモデル（Claude Opus 5.5、GPT-6.3 Astra）では、組み込みモードによってプロンプトレベルのCoTが不要になることが多いです。'
        }
      },
      {
        '@type': 'Question',
        name: 'Chain-of-Thoughtはコストを増やしますか?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'はい。プロンプトレベルのCoTは、モデルが最終回答の前に推論を書き出すため、出力トークンが増えます。組み込み推論モード（Claude adaptive thinking、OpenAI GPT-6.3 Astra）も思考トークンを消費し、AnthropicとOpenAIはこれを出力トークンとして課金します。ユースケースで両方を試し、コストと精度を比較してください。'
        }
      },
      {
        '@type': 'Question',
        name: 'Zero-shotの代わりにFew-shot CoTを使用する場合は?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'まずZero-shot CoTを使用します – 最もシンプルな方法です。Zero-shotが信頼できない場合、または領域が特定の推論パターンを必要とする場合は、Few-shot（通常は2–5例）に移動します(例: 標準化された行項目構造で財務分析)。'
        }
      },
      {
        '@type': 'Question',
        name: 'Chain-of-Thoughtを構造化出力 (JSON) と組み合わせることができますか?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'はい。モデルに最初にテキストで推論を表示させ、次にJSONオブジェクトで最終回答を生成させるよう要求できます。指示を組み合わせます: 「ステップバイステップで考えてください。次に、有効なJSONとして結果を出力してください。」'
        }
      },
      {
        '@type': 'Question',
        name: 'Chain-of-ThoughtとTree-of-Thoughtの違いは何ですか?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Chain-of-Thoughtは線形シーケンス: ステップ1 → ステップ2 → ... → 結論。Tree-of-Thoughtは複数のブランチ(代替推論パス)を探索し、答えに到達する前に弱いものを剪定します。Tree-of-Thoughtは、探索的な難しい問題で役立つことがありますが、コストが高くなります(複数のモデル呼び出しが必要)。'
        }
      },
      {
        '@type': 'Question',
        name: 'OpenAI GPT-6.3 AstraはChain-of-Thoughtプロンプティングが必要ですか?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: '通常は不要です。OpenAIの推論モデル（GPT-6.3 Astraなど）は、自動的にアクティブになる組み込み推論を備えています。「ステップバイステップで考えて」という指示を追加する必要は通常ありません。GPT-6.3 Astraに問題を与え、エフォートレベル(low/medium/high/xhigh/max)を設定して、支出する思考予算を制御します。'
        }
      },
      {
        '@type': 'Question',
        name: '組み込み推論モデルの推論を監査できますか?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'はい。ただしモデルによります。Claude 5系のモデルでは思考テキストは既定で非表示で、API経由で要約をリクエストできます。OpenAIは生の推論トークンを公開せず、要約を提供します。出力で読める推論が必要な場合は、プロンプトレベルのCoTか、DeepSeek-V4-Proのように推論を出力するオープンモデルを使います。書き出された推論は有用な確認手段ですが、モデルが実際にどのように答えに至ったかを証明するものではありません。'
        }
      },
      {
        '@type': 'Question',
        name: 'Chain-of-Thoughtプロンプティングはリアルタイムアプリケーションに適していますか?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'プロンプトレベルのCoTは遅延を追加します(より多くの出力トークン = より遅い生成)。リアルタイムユースケースの場合、最小限の推論で小さいモデルを使用するか、ストリーミングエンドポイントを使用してトークンが到着すると表示します。組み込み推論モードはさらに多くの遅延を追加する可能性があります; 特定のユースケースをベンチマークします。'
        }
      },
      {
        '@type': 'Question',
        name: 'Chain-of-Thoughtとプロンプトチェーンの違いは何ですか？',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Chain-of-Thoughtは、1つのプロンプトの中でモデルに段階的に推論させる手法です。プロンプトチェーンは、タスクを複数の別々のプロンプトに分け、各出力を次のプロンプトに渡します。両者は組み合わせられ、チェーンの1つのステップが多段階の推論を必要とするときに、そのステップ内でChain-of-Thoughtを使います。'
        }
      },
      {
        '@type': 'Question',
        name: 'CoT（Chain-of-Thought）プロンプティングとは何ですか？',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'CoTプロンプティング（思考の連鎖）は、最終的な答えの前に途中の推論ステップを言語モデルに書き出させる手法です。Googleの研究者（Wei et al., 2022）は、解き方を示した例をプロンプトに含める方法（Few-shot CoT）を報告しました。Kojima et al.（2022）は、"Let\'s think step by step"のような一言だけで例がなくても機能すること（Zero-shot CoT）を示しました。'
        }
      },
      {
        '@type': 'Question',
        name: 'Zero-shot CoTの回答は必ず短くなりますか？',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'いいえ。"Let\'s think step by step"のような指示を加えるとモデルは推論を書き出すため、出力は通常長くなります。Kojima et al.（2022）は、2つ目のプロンプトでその推論から短い最終回答を取り出しました。結果をすぐ確認したい場合は、最後の行を「答え：」で始めるように指定してください。'
        }
      },
    ]
  },
  itemListSchema: {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Chain-of-Thoughtバリエーション',
    numberOfItems: 6,
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Zero-shot CoT',
        description: '例なしで "Let\'s think step by step" を加える手法。InstructGPTのMultiArith精度を17.7%から78.7%に上昇（Kojima et al., 2022）。'
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Few-shot CoT',
        description: '推論を明示した実例を示し、新しい問題に適用。540BモデルでGSM8Kの最高精度を記録（Wei et al., 2022）。'
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Automatic CoT',
        description: '多様な質問から実例を自動生成。10件のベンチマークで手書きの実例と同等以上（Zhang et al., 2022）。'
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: 'Self-Consistency',
        description: '複数の推論パスを生成し多数決。標準CoT比でGSM8K +17.9%を報告（Wang et al., 2023）。'
      },
      {
        '@type': 'ListItem',
        position: 5,
        name: 'Tree of Thoughts',
        description: '複数の推論ブランチを探索し弱いものを剪定。Game of 24でGPT-4のCoT 4%に対し74%を解決（Yao et al., 2023）。'
      },
      {
        '@type': 'ListItem',
        position: 6,
        name: 'ReAct',
        description: '推論と外部アクション（API呼び出し、検索、コード実行）を交互に実行。ライブデータや検証が必要なタスクに最適。'
      },
    ]
  },
},
    zh: {
      designSkin: 'hub',
  freshness_tier: 'semi_annual',
  theme: 'Techniques',
      heroImage: '/images/chain-of-thought-prompting-overview-hero-zh.webp',
  title: '链式思维提示词: 让AI展示其推理过程',
  intro: '链式思维提示词是一种技术，你明确要求模型展示其推理步骤，而不是直接跳到最终答案。这使复杂的决策更容易审计、调试和随时间改进。',
  leadAnswerBlock: '**链式思维（CoT）提示词要求AI模型在给出最终答案前逐步展示推理过程。** 它能提高数学、逻辑和多步骤任务的准确率，对没有内置推理模式的模型尤其有用。',
  publishDate: '2026-03-26',
  dateModified: '2026-12-13',
  lastFactChecked: '2026-12-13',
  readTime: '阅读约13分钟',
  seoTitle: '链式思维（CoT）提示词：原理、示例与适用场景详解',
  metaDescription: '链式思维提示词让模型逐步推理后再作答，可提高数学、逻辑和多步骤任务的准确率。本文介绍原理、示例、相关研究，以及何时可改用模型内置的推理模式。',
  educationalLevel: 'Intermediate',
  primaryTerm: '链式思维提示词',
  audience: '开发者、数据科学家和在GPT-6、Claude、Gemini或本地LLM上构建的团队',
  next_refresh_due: '2027-05-02',
  aboutTopics: ['链式思维提示词', '结构化推理', '提示词工程', '推理模型'],
  toc: [
    { label: '示例: 有无链式思维对比', anchor: '#example' },
    { label: '数学示例: 收益计算', anchor: '#math-example' },
    { label: '推理示例', anchor: '#reasoning-example' },
    { label: 'PromptQuorum中的链式思维', anchor: '#in-promptquorum' },
    { label: '模型对比', anchor: '#model-comparison' },
    { label: '相关资源', anchor: '#related' },
    { label: 'FAQ', anchor: '#faq' },
    { label: '来源', anchor: '#sources' },
  ],
  schema: {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    url: 'https://www.promptquorum.com/zh/prompt-engineering/chain-of-thought-prompting',
    inLanguage: 'zh',
    headline: '链式思维提示词: 让AI展示其推理过程',
    description: '链式思维提示词的定义、使用场景，以及如何构建提示词使模型明确展示推理过程。',
    datePublished: '2026-03-26',
    dateModified: '2026-12-13',
    keywords: ['链式思维提示词', '逐步推理', '提示词工程', '推理模型', 'Extended Thinking'],
    author: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
    publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
    about: [
      { '@type': 'Thing', name: '链式思维提示词' },
      { '@type': 'Thing', name: '大型语言模型' },
      { '@type': 'Thing', name: '推理' },
      { '@type': 'Thing', name: '结构化输出' },
    ],
    'proficiencyLevel': 'Intermediate',
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['.article-intro', '.key-takeaways'],
    },
  },
  sections: {
    tldr: {
      isTldr: true,
      title: '核心要点',
      items: [
        '**链式思维提示词指示模型在最终答案前展示推理步骤**, 改善数学、逻辑和多步骤任务的精度。',
        'Zero-shot CoT(「逐步思考」)是最简单的做法，主要对较大的模型有帮助。Few-shot CoT(带示例)更可靠。',
        '2026年，具备推理能力的模型（如Claude Opus 5.5和OpenAI的推理模型，例如GPT-6.3 Astra）具有**内置推理模式**，通常可使提示词级CoT变得不必要——你一般不需要在这些模型上说「逐步思考」。',
        'CoT会增加输出token，因此也会增加成本。内置推理模式同样消耗思考token，Anthropic和OpenAI按输出token计费。',
        '对没有内置推理模式的模型（许多小型和本地运行的模型），使用提示词级CoT以低成本获得推理能力。对前沿模型，内置推理模式在困难任务上通常比普通提示词准确率更高；请在自己的任务上比较两者。',
        'CoT对数学、逻辑、规划和根本原因分析最有价值。对于简单分类、简短回答和快速文案,跳过它。',
      ]
    },
    quickFacts: {
      title: '快速事实',
      snippets: [
        { type: 'in-one-sentence', text: '思维链提示要求模型在作答前先走完中间推理步骤，能提升多步推理的准确率，代价是消耗更多 token、响应更慢。' },
        { type: 'in-plain-terms', text: '就是让模型把演算过程写出来。被要求出声思考时，它有时能在半路发现自己的错误，而不是脱口给出一个笃定的猜测；这也是它对数学和逻辑有效、对查一个事实帮助不大的原因。' },
      ],
      numberedItems: [
        '**提出者:** Wei et al.（2022），Google Research（Brain Team）— NeurIPS 2022论文',
        '**关键结果:** 零样本CoT（"Let\'s think step by step"）将InstructGPT（text-davinci-002）在MultiArith上的准确率从17.7%提升到78.7%（Kojima et al., 2022）',
        '**触发短语:** 「让我们逐步思考」(Zero-shot)或工作示例(Few-shot)',
        '**2026年的演进:** 内置推理模式（OpenAI GPT-6.3 Astra、Claude adaptive thinking）在内部自动完成CoT',
        '**成本影响:** 提示词级CoT = 更多输出token; 推理模式 = 独立思维token预算',
        '**最适合提示词级CoT的模型:** 没有内置推理模式的模型（如Llama 4 Scout的instruct版本和许多小型本地模型）',
      ]
    },
    whatIsChainOfThought: {
      title: '什么是链式思维提示词',
      content: [
        '**链式思维提示词要求模型在给出最终结论前逐步推理。** 模型不是直接返回"答案"，而是写出中间计算、逻辑步骤或解释。',
        '你可以通过"逐步思考"、"展示你的推理"这样的指令，或提供显式推理的具体例子来触发这种行为。结果是一份可以阅读和核对的书面推理记录，但它并不总能反映模型实际是如何得出答案的（[Turpin et al., 2023](https://arxiv.org/abs/2305.04388)）。',
      ],
    },
    whyItMatters: {
      title: '为什么链式思维提示词很重要',
      content: [
        '**链式思维提示词很重要，因为它在涉及多步推理的任务上提高了模型行为的透明度。** 看到每个步骤，你能发现误解、缺失的假设或算术错误。',
        '这在分析、规划和故障排查等领域特别有价值。你获得的不是单一的不透明输出，而是可以检查、纠正或重复使用为文档的推理过程。',
      ],
      callouts: [
        {
          type: 'info',
          label: '适用于本地模型',
          text: '链式思维的收益取决于模型规模：Wei et al.（2022）发现，它只对约100B参数及以上的模型有帮助，较小的模型往往写出流畅但不合逻辑的步骤。结果因模型和任务而异，请用[Ollama或LM Studio](https://www.promptquorum.com/local-llms)在本地模型上用自己的提示词测试。'
        }
      ],
    },
    whenItHelps: {
      title: '链式思维何时有效',
      content: [
        '**链式思维提示词在能自然分解为清晰步骤的任务上最有效，但并非所有提示词都需要它。** 当过程本身和结果一样重要时，它表现最佳。',
        'Chain-of-Thought 推理是工具调用型代理在多步骤任务中保持可靠性的关键。要搭建一套让具备 CoT 能力的模型可以查询数据库、编辑文件的本地代理，请参阅[使用 MCP 的本地 AI 代理](/zh/power-local-llm/local-ai-agents-with-mcp)。',
        '适用场景包括:',
      ],
      items: [
        '数学和定量推理问题。',
        '多步逻辑谜题或决策分析。',
        '根本原因分析、事故事后分析和权衡讨论。',
        '操作顺序必须明确的计划任务。',
      ],
    },
    whenItDoesntHelp: {
      title: '链式思维何时不必要',
      content: [
        '对于简单分类、快速文案或简短事实性答案，链式思维往往只增加冗余而不增加价值。在敏感领域，你可能希望保持推理内部，仅向最终用户展示最终答案。',
      ],
    },
    example: {
      id: 'example',
      title: '案例: 有无链式思维的对比',
      content: [
        '**对比直接答案提示词和明确要求推理的提示词时，差异变得清晰。** 以下是一个简单的决策例子。',
        '**[差的提示词]**',
        '"我们应该在下个季度优先考虑哪个项目?"',
        '**[好的提示词]**',
        '"你是产品运营经理。我们有三个下个季度的候选项目。使用链式思维推理来决定优先考虑哪个项目。1) 列出你将使用的决策标准(例如收入影响、风险、战略一致性)。2) 按步骤根据这些标准评估每个项目。3) 做出明确的建议并用3-5个句子说明理由。最后，在单独一行提供一个以"建议:"开头的简短最终答案。"',
        '在"好的"版本中，模型解释了它如何选择标准、每个项目如何评分，然后陈述你可以质疑或接受的建议。',
      ],
    },
    reasoningExample: {
      id: 'reasoning-example',
      title: '链式思维推理示例：零样本与少样本',
      content: [
        '**链式思维推理示例展示的是问题与答案之间的中间步骤。** 下面两个提示词可以直接复制；其中的回答仅作说明，并非某个模型的实际输出记录。',
        '**零样本提示词：**「会议室从9:40起预订了三场会议，每场35分钟，场次之间休息10分钟。最后一场几点结束？让我们一步一步思考。」',
        '**示例回答：**「1) 会议：3 × 35 = 105分钟。2) 休息：三场会议之间有两次休息，即2 × 10 = 20分钟。3) 合计：125分钟，即2小时5分钟。4) 9:40 + 2:05 = 11:45。答案：11:45。」',
        '**少样本提示词：**「问：商店有4盒笔，每盒12支，卖出17支，还剩几支？答：4 × 12 = 48支。48 − 17 = 31。答案是31。问：仓库有6个托盘，每个托盘24罐，发出50罐，还剩几罐？答：」',
        '**示例回答：**「6 × 24 = 144罐。144 − 50 = 94。答案是94。」',
      ],
    },
    howToWrite: {
      title: '如何编写有效的链式思维提示词',
      content: [
        '**要编写有效的链式思维提示词，你需要定义推理的结构和最终答案的结构。** 模糊的要求如"多解释一些"远不如具体指令有效。',
        '一个实用的模式是:',
      ],
      items: [
        '告诉模型它的角色(例如"你是高级数据分析师")。',
        '指定它应该逐步思考或使用链式思维。',
        '定义你期望的推理部分(例如假设、计算、比较、结论)。',
        '要求在最后有一个简短的、清楚标记的最终答案，以便你能快速使用它。',
      ],
    },
    howtWriteNote: {
      title: '实用建议',
      content: [
        '这将详细的推理与简洁的输出分离，当你将结果集成到其他工具或报告中时很有帮助。',
      ],
    },
    inPromptQuorum: {
      id: 'in-promptquorum',
      title: 'PromptQuorum中的链式思维提示词',
      content: [
        '**PromptQuorum是一个多模型AI调度工具，你可以在不同模型上一致地应用链式思维提示词。** 你写一个结构化的链式思维提示词并将其并行发送到多个提供商。',
        '在PromptQuorum中，你可以:',
      ],
      items: [
        '结合链式思维指令与TRACE、APE等推理聚焦框架，使思维步骤明确标记。',
        '比较不同模型如何处理相同推理任务，并肩并肩检查其逐步推理过程。',
        '将链式思维提示词保存为模板，用于重复分析、事故回顾或战略决策。',
      ],
    },
    inPromptQuorumClosing: {
      title: '持续应用',
      content: [
        '这将链式思维提示词从一次性技巧转变为你决策过程中可重复的部分。',
      ],
    },
    howToStart: {
      title: '开始使用链式思维(CoT)提示词',
      numberedItems: [
        '**对于逻辑、推理或调试任务，要求模型在回答前"逐步思考"。** 与其问"bug是什么?"，不如问"逐步追踪执行，然后识别bug"。',
        '**提供一个显示逐步推理的具体例子。** 不仅要描述它——向模型展示逐步推理是什么样子。例如："首先，我检查函数签名...然后，我用输入X追踪第一个调用..."',
        '**使用明确的提示词如"让我们逐步思考"或"首先...然后..."** 这些会在模型中触发更深思熟虑的推理。',
        '**对于复杂问题，要求模型追踪中间输出。** 例如:"用输入[5]追踪此函数的执行。在每行后显示每个变量的值。"',
        '**将CoT与可验证的输出结合:要求模型展示其工作以便你能审计它。** "在每个步骤解释你的推理。如果你犯了错误，我应该能从你展示的工作中发现它。"',
      ],
    },
    mathExample: {
      id: 'math-example',
      title: '数学示例: 收益计算',
      content: [
        '**无CoT时，模型可能给出单一最终答案。有CoT时，模型逐步展示计算。**',
        '**无CoT:**',
        '「一个客户以每单位15美元的价格购买50个单位，但获得10%折扣。客户支付多少?」',
        '模型: 「675美元」',
        '**有CoT:**',
        '「一个客户以每单位15美元的价格购买50个单位，但获得10%折扣。逐步进行: 1)计算小计。 2)计算折扣金额。 3)从小计中减去折扣得到最终价格。」',
        '模型: 「1)小计 = 50 × 15美元 = 750美元。 2)折扣 = 750美元的10% = 75美元。 3)最终价格 = 750美元 − 75美元 = 675美元。」',
        '两者给出相同答案，但CoT版本展示了数学，你可以发现错误(例如，如果有人计算错了750美元的10%)。',
      ],
    },
    reasoningModels: {
      title: 'CoT对内置推理模型 (2026)',
      content: [
        '**2026年，具备推理能力的模型 – Claude Opus 5.5、OpenAI的推理模型（例如GPT-6.3 Astra）、Gemini 4 Carbon – 具有内置推理模式，可自动内部化链式思维。** 你通常不需要在这些模型上添加「逐步思考」指令。',
        '**何时使用提示词级CoT:** 没有内置推理模式的模型（例如Llama 4 Scout的instruct版本）、本地LLM、思考被关闭或设为低强度的模型，或想避免思考token额外成本时。',
        '**何时使用内置推理模式:** 前沿模型上的困难任务（内置模式通常优于普通提示词，请在自己的任务上比较两者）、数学密集型任务、复杂分析。Claude和OpenAI把推理（思考）token按输出token计费，因此模型思考越久成本越高。上线前请在[Anthropic控制台](https://platform.claude.com/)或[OpenAI Playground](https://platform.openai.com/playground)中测试你的CoT提示词。',
      ],
      columns: ['方法', '最适用于', '成本', '透明度', '模型'],
      rows: [
        { '方法': '提示词级CoT(「逐步思考」)', '最适用于': '小型模型、本地LLM、成本敏感任务', '成本': '增加输出token', '透明度': '完全: 输出中可见步骤', '模型': 'Llama 4 Scout instruct、小型本地模型' },
        { '方法': 'Claude adaptive thinking（Opus 5.5、Sonnet 5.5）', '最适用于': '复杂分析', '成本': '思考token按输出token计费', '透明度': '可通过API请求摘要', '模型': 'Claude Opus 5.5、Claude Sonnet 5.5' },
        { '方法': 'OpenAI GPT-6.3 Astra', '最适用于': '最难问题(数学、编码、竞赛)', '成本': '推理token按输出token计费', '透明度': '原始推理隐藏；可提供摘要', '模型': 'OpenAI GPT-6.3 Astra' },
        { '方法': 'Gemini 4 Carbon', '最适用于': 'Google Cloud集成、Gemini生态', '成本': '思考token按输出token计费', '透明度': 'thinking_level参数(LOW、MEDIUM、HIGH)', '模型': 'Gemini 4 Carbon' },
        { '方法': 'DeepSeek-V4-Pro', '最适用于': '开源权重选项、自托管推理', '成本': '开放权重(MIT)；硬件或API成本', '透明度': '推理文本随答案一起返回', '模型': 'DeepSeek-V4-Pro' },
      ],
      callouts: [
        {
          type: 'tip',
          label: '提示',
          text: '为降低成本,在较小的模型上使用提示词级CoT。若在难题上更看重准确率,可使用GPT-6.3 Astra或Claude adaptive thinking并让模型内部处理推理。'
        }
      ],
    },
    cotVariants: {
      title: '链式思维变体和扩展',
      content: [
        '**除了基本的「逐步思考」模式，研究人员开发了几种CoT变体，每种都针对不同的问题类型优化。**',
      ],
      items: [
        '**零样本CoT（Kojima et al., 2022）:** 不给示例，直接加上"Let\'s think step by step"。主要对较大的模型有帮助，实现最简单。论文中它把InstructGPT（text-davinci-002）在MultiArith上的准确率从17.7%提升到78.7%，在GSM8K上从10.4%提升到40.7%。',
        '**少样本CoT（Wei et al., 2022）:** 给出几个推理过程明确的示例，再让模型把同样的模式用于新问题。比零样本更可靠，但需要手写示例。使用八个示例，540B参数的模型在数学基准GSM8K上创下当时的最佳成绩，超过带验证器的微调GPT-3。',
        '**自动CoT（Zhang et al., 2022）:** 通过采样多样化的问题并用零样本提示作答，自动生成示例。在使用GPT-3的十个推理基准上，其表现与手写示例相当或更好。',
        '**[自洽性](/zh/prompt-engineering/self-consistency-prompting)（Wang et al., 2023）:** 独立生成多条CoT推理路径，再对最终答案多数投票。论文报告相比标准CoT，GSM8K提升+17.9%，SVAMP +11.0%，AQuA +12.2%，StrategyQA +6.4%，ARC-Challenge +3.9%。',
        '**[思维树](/zh/prompt-engineering/tree-of-thought-and-react)（Yao et al., 2023）:** 不再是单一线性链，而是探索多条推理分支并剪掉较差的分支。在24点游戏任务中，使用CoT提示的GPT-4解决了4%的任务，而思维树达到74%。适用于规划、搜索和谜题类问题。',
        '**[ReAct](/zh/prompt-engineering/tree-of-thought-and-react)（Yao et al., 2023）:** 将推理与外部操作（调用API、查询数据库、运行代码）交替进行，并把结果带入下一步推理。最适合需要实时数据或验证的真实任务。',
      ],
    },
    modelComparison: {
      id: 'model-comparison',
      title: '模型对比: 2026年模型如何处理CoT提示词',
      columns: ['模型', '提示词级CoT', '内置推理', '最佳用途', '成本(约)'],
      rows: [
        { '模型': 'Claude Opus 5.5', '提示词级CoT': '通常不需要', '内置推理': 'Adaptive thinking', '最佳用途': '深度分析', '成本(约)': '更高(输入+输出+思维token)' },
        { '模型': 'Claude Sonnet 5.5', '提示词级CoT': '通常不需要', '内置推理': 'Adaptive thinking', '最佳用途': '平衡成本/精度', '成本(约)': '中等' },
        { '模型': 'Claude Haiku 5.5', '提示词级CoT': '通常不需要', '内置推理': 'Adaptive thinking', '最佳用途': '快速、经济推理', '成本(约)': '低' },
        { '模型': 'OpenAI GPT-6.3 Astra', '提示词级CoT': '通常不需要', '内置推理': '努力级别(low、medium、high、xhigh、max)', '最佳用途': '竞赛级问题', '成本(约)': '推理token按输出计费(见价目表)' },
        { '模型': 'GPT-6 Luna', '提示词级CoT': '可选', '内置推理': '可调推理强度', '最佳用途': '预算意识部署', '成本(约)': '主打高效(见价目表)' },
        { '模型': 'Gemini 4 Carbon', '提示词级CoT': '有效', '内置推理': '思考级别(thinking_level参数)', '最佳用途': 'Google Cloud集成', '成本(约)': '每百万token $4 / $20（输入/输出）' },
        { '模型': 'Gemini Flash', '提示词级CoT': '可选', '内置推理': '可调思考级别', '最佳用途': '快速响应', '成本(约)': '低' },
        { '模型': 'DeepSeek-V4-Pro', '提示词级CoT': '通常不需要', '内置推理': '思考模式返回推理文本', '最佳用途': '开源权重、自托管', '成本(约)': 'MIT许可权重，需承担硬件成本' },
        { '模型': 'Llama 4', '提示词级CoT': '推荐', '内置推理': '基础instruct版本中无', '最佳用途': '本地部署、隐私', '成本(约)': '自托管(计算依赖)' },
      ],
    },
    relatedReading: {
      id: 'related',
      title: '相关资源',
      items: [
        '[什么是提示词工程? 完整指南2026](/zh/prompt-engineering/what-is-prompt-engineering)',
        '[结构化输出和JSON模式提示词](/zh/prompt-engineering/structured-output-and-json-mode)',
        '[AI幻觉：为什么AI会编造东西](/zh/prompt-engineering/ai-hallucinations-why-ai-makes-things-up)',
        '[约束提示词: 限制模型输出](/zh/prompt-engineering/constrained-prompting)',
        '[如何构建多模型分发系统](/zh/prompt-engineering/multi-model-prompt-testing-workflows)',
        '[提示词测试和评估框架](/zh/prompt-engineering/best-prompt-testing-evaluation-tools)',
        '[提示链：把大任务拆成步骤](/zh/prompt-engineering/prompt-chaining)',
        '[零样本与少样本提示对比](/zh/prompt-engineering/zero-shot-vs-few-shot)',
        '[自洽一致性提示](/zh/prompt-engineering/self-consistency-prompting)',
        '[思维树与ReAct](/zh/prompt-engineering/tree-of-thought-and-react)',
      ],
    },
    faqSection: {
      id: 'faq',
      title: '常见问题',
      faqs: [
        {
          q: '链式思维在所有模型上都有效吗?',
          a: '效果并不相同。Wei et al.（2022）发现，链式思维提示只对约100B参数及以上的模型带来提升，较小的模型往往写出流畅但不合逻辑的步骤。结果因模型和任务而异，请用自己的提示词测试小型或本地模型。对于带内置推理的前沿模型（Claude Opus 5.5、GPT-6.3 Astra），内置模式通常使提示词级CoT变得不必要。'
        },
        {
          q: '链式思维会增加成本吗?',
          a: '会。提示词级CoT会增加输出token，因为模型要在最终答案前写出推理过程。内置推理模式（Claude adaptive thinking、OpenAI GPT-6.3 Astra）同样消耗思考token，Anthropic和OpenAI按输出token计费。请在你的场景中测试两者，比较成本与准确率。'
        },
        {
          q: '何时使用Few-shot CoT而不是Zero-shot?',
          a: '首先使用Zero-shot CoT——它是更简单的方法。如果Zero-shot不可靠，或你的领域需要特定推理模式(例如财务分析具有标准化行项目结构)，则转为Few-shot(通常为2-5个示例)。'
        },
        {
          q: '我可以将链式思维与结构化输出(JSON)结合吗?',
          a: '是的。你可以要求模型首先以纯文本显示推理，然后以JSON对象输出最终答案。组合指令: 「逐步思考。然后以有效JSON输出你的结果。」'
        },
        {
          q: '链式思维与树思维有什么区别?',
          a: '链式思维是线性序列: 步骤1 → 步骤2 → ... → 结论。树思维探索多个分支(替代推理路径)并在得出答案前修剪较弱的。树思维在更难的搜索类问题上可能有帮助，但成本更高(需要多个模型调用)。'
        },
        {
          q: 'OpenAI GPT-6.3 Astra需要链式思维提示词吗?',
          a: '通常不需要。OpenAI的推理模型（如GPT-6.3 Astra）具有自动激活的内置推理。你一般不需要添加「逐步思考」指令。只需给GPT-6.3 Astra问题并设置努力级别(low/medium/high/xhigh/max)以控制要花费多少思维预算。'
        },
        {
          q: '我可以审计内置推理模型的推理吗?',
          a: '可以，但取决于模型。在Claude 5系列模型上，思考文本默认隐藏；你可以通过API请求摘要。OpenAI不公开原始推理token，而是提供摘要。如需在输出中看到推理过程，请使用提示词级CoT，或像DeepSeek-V4-Pro这样输出推理过程的开源模型。书面推理是有用的核对手段，但并不能证明模型实际是如何得出答案的。'
        },
        {
          q: '链式思维提示词适合实时应用吗?',
          a: '提示词级CoT增加延迟(更多输出token = 更慢生成)。对于实时用途，使用最少推理的小型模型，或使用流端点在token到达时显示。内置推理模式可能增加更多延迟；基准你的具体使用情况。'
        },
        {
          q: '链式思维与提示链（Prompt Chaining）有什么区别？',
          a: '链式思维是在单个提示中让模型逐步推理。提示链则把任务拆成多个独立的提示，每个输出作为下一个提示的输入。两者可以结合：当链中某一步需要多步推理时，在该步骤内使用链式思维。'
        },
        {
          q: '什么是链式思维（CoT）提示词？',
          a: '链式思维（CoT）提示词要求语言模型在给出最终答案前写出中间推理步骤。Google的研究者（Wei et al., 2022）描述了在提示词中加入解题示例的方法（少样本CoT）。Kojima et al.（2022）则表明，"Let\'s think step by step"这样的提示语在没有示例时也有效（零样本CoT）。'
        },
        {
          q: '零样本CoT的回答一定很短吗？',
          a: '不是。加入"Let\'s think step by step"这类提示后，模型会写出推理过程，因此输出通常更长。Kojima et al.（2022）用第二个提示词从推理过程中提取简短的最终答案。如果想一眼看到结果，可以要求最后一行以「答案：」开头。'
        },
      ],
    },
    sources: {
      id: 'sources',
      title: '来源和进一步阅读',
      items: [
        'Wei, J., Wang, X., Schuurmans, D., Bosma, M., Ichter, B., Xia, F., Chi, E., Le, Q., & Zhou, D. (2022). "Chain-of-Thought Prompting Elicits Reasoning in Large Language Models." NeurIPS 2022. [arXiv:2201.11903](https://arxiv.org/abs/2201.11903)',
        'Kojima, T., Gu, S. S., Reid, M., Matsuo, Y., & Iwasawa, Y. (2022). "Large Language Models are Zero-Shot Reasoners." NeurIPS 2022. [arXiv:2205.11916](https://arxiv.org/abs/2205.11916)',
        'Wang, X., Wei, J., Schuurmans, D., et al. (2023). "Self-Consistency Improves Chain of Thought Reasoning in Language Models." ICLR 2023. [arXiv:2203.11171](https://arxiv.org/abs/2203.11171)',
        'Zhang, Z., Zhang, A., Li, M., & Smola, A. (2022). "Automatic Chain of Thought Prompting in Large Language Models." arXiv preprint. [arXiv:2210.03493](https://arxiv.org/abs/2210.03493)',
        'Yao, S., Yu, D., Zhao, J., et al. (2023). "Tree of Thoughts: Deliberate Problem Solving with Large Language Models." NeurIPS 2023. [arXiv:2305.10601](https://arxiv.org/abs/2305.10601)',
        'Yao, S., Zhao, J., Yu, D., et al. (2023). "ReAct: Synergizing Reasoning and Acting in Language Models." ICLR 2023. [arXiv:2210.03629](https://arxiv.org/abs/2210.03629)',
        'Turpin, M., Michael, J., Perez, E., & Bowman, S. R. (2023). "Language Models Don\'t Always Say What They Think: Unfaithful Explanations in Chain-of-Thought Prompting." NeurIPS 2023. [arXiv:2305.04388](https://arxiv.org/abs/2305.04388)',
        'Anthropic. Claude API documentation: [Thinking](https://platform.claude.com/docs/en/build-with-claude/thinking) and [Extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking).',
        'OpenAI. API documentation: [Reasoning models](https://developers.openai.com/api/docs/guides/reasoning).',
        'Google. [Gemini API: Thinking](https://aistudio.google.com/docs/thinking).',
        'DeepSeek. [DeepSeek API: Thinking Mode](https://api-docs.deepseek.com/guides/thinking_mode).',
        'OpenAI. [OpenAI API: Models](https://developers.openai.com/api/docs/models).',
      ],
    },
  },
  faqSchema: {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: '链式思维在所有模型上都有效吗?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: '效果并不相同。Wei et al.（2022）发现，链式思维提示只对约100B参数及以上的模型带来提升，较小的模型往往写出流畅但不合逻辑的步骤。结果因模型和任务而异，请用自己的提示词测试小型或本地模型。对于带内置推理的前沿模型（Claude Opus 5.5、GPT-6.3 Astra），内置模式通常使提示词级CoT变得不必要。'
        }
      },
      {
        '@type': 'Question',
        name: '链式思维会增加成本吗?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: '会。提示词级CoT会增加输出token，因为模型要在最终答案前写出推理过程。内置推理模式（Claude adaptive thinking、OpenAI GPT-6.3 Astra）同样消耗思考token，Anthropic和OpenAI按输出token计费。请在你的场景中测试两者，比较成本与准确率。'
        }
      },
      {
        '@type': 'Question',
        name: '何时使用Few-shot CoT而不是Zero-shot?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: '首先使用Zero-shot CoT——它是更简单的方法。如果Zero-shot不可靠，或你的领域需要特定推理模式(例如财务分析具有标准化行项目结构)，则转为Few-shot(通常为2-5个示例)。'
        }
      },
      {
        '@type': 'Question',
        name: '我可以将链式思维与结构化输出(JSON)结合吗?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: '是的。你可以要求模型首先以纯文本显示推理，然后以JSON对象输出最终答案。组合指令: 「逐步思考。然后以有效JSON输出你的结果。」'
        }
      },
      {
        '@type': 'Question',
        name: '链式思维与树思维有什么区别?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: '链式思维是线性序列: 步骤1 → 步骤2 → ... → 结论。树思维探索多个分支(替代推理路径)并在得出答案前修剪较弱的。树思维在更难的搜索类问题上可能有帮助，但成本更高(需要多个模型调用)。'
        }
      },
      {
        '@type': 'Question',
        name: 'OpenAI GPT-6.3 Astra需要链式思维提示词吗?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: '通常不需要。OpenAI的推理模型（如GPT-6.3 Astra）具有自动激活的内置推理。你一般不需要添加「逐步思考」指令。只需给GPT-6.3 Astra问题并设置努力级别(low/medium/high/xhigh/max)以控制要花费多少思维预算。'
        }
      },
      {
        '@type': 'Question',
        name: '我可以审计内置推理模型的推理吗?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: '可以，但取决于模型。在Claude 5系列模型上，思考文本默认隐藏；你可以通过API请求摘要。OpenAI不公开原始推理token，而是提供摘要。如需在输出中看到推理过程，请使用提示词级CoT，或像DeepSeek-V4-Pro这样输出推理过程的开源模型。书面推理是有用的核对手段，但并不能证明模型实际是如何得出答案的。'
        }
      },
      {
        '@type': 'Question',
        name: '链式思维提示词适合实时应用吗?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: '提示词级CoT增加延迟(更多输出token = 更慢生成)。对于实时用途，使用最少推理的小型模型，或使用流端点在token到达时显示。内置推理模式可能增加更多延迟；基准你的具体使用情况。'
        }
      },
      {
        '@type': 'Question',
        name: '链式思维与提示链（Prompt Chaining）有什么区别？',
        acceptedAnswer: {
          '@type': 'Answer',
          text: '链式思维是在单个提示中让模型逐步推理。提示链则把任务拆成多个独立的提示，每个输出作为下一个提示的输入。两者可以结合：当链中某一步需要多步推理时，在该步骤内使用链式思维。'
        }
      },
      {
        '@type': 'Question',
        name: '什么是链式思维（CoT）提示词？',
        acceptedAnswer: {
          '@type': 'Answer',
          text: '链式思维（CoT）提示词要求语言模型在给出最终答案前写出中间推理步骤。Google的研究者（Wei et al., 2022）描述了在提示词中加入解题示例的方法（少样本CoT）。Kojima et al.（2022）则表明，"Let\'s think step by step"这样的提示语在没有示例时也有效（零样本CoT）。'
        }
      },
      {
        '@type': 'Question',
        name: '零样本CoT的回答一定很短吗？',
        acceptedAnswer: {
          '@type': 'Answer',
          text: '不是。加入"Let\'s think step by step"这类提示后，模型会写出推理过程，因此输出通常更长。Kojima et al.（2022）用第二个提示词从推理过程中提取简短的最终答案。如果想一眼看到结果，可以要求最后一行以「答案：」开头。'
        }
      },
    ]
  },
  itemListSchema: {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: '链式思维变体',
    numberOfItems: 6,
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: '零样本CoT',
        description: '不给示例，加上"Let\'s think step by step"。将InstructGPT在MultiArith上的准确率从17.7%提升到78.7%（Kojima et al., 2022）。'
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: '少样本CoT',
        description: '给出推理明确的示例，再用于新问题。540B模型在GSM8K上创下当时最佳成绩（Wei et al., 2022）。'
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: '自动CoT',
        description: '从多样化问题中自动生成示例。在十个基准上与手写示例相当或更好（Zhang et al., 2022）。'
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: '自洽性',
        description: '生成多条推理路径并多数投票。报告相比标准CoT在GSM8K上提升+17.9%（Wang et al., 2023）。'
      },
      {
        '@type': 'ListItem',
        position: 5,
        name: '思维树',
        description: '探索多条推理分支并剪枝。24点游戏中解决74%，而GPT-4加CoT为4%（Yao et al., 2023）。'
      },
      {
        '@type': 'ListItem',
        position: 6,
        name: 'ReAct',
        description: '将推理与外部操作（API调用、搜索、代码执行）交替进行。适合需要实时数据或验证的任务。'
      },
    ]
  },
},
  ko: {
    designSkin: 'hub',
  freshness_tier: 'semi_annual',
  theme: 'Techniques',
    heroImage: '/images/chain-of-thought-prompting-overview-hero-ko.webp',
  title: 'Chain-of-Thought 프롬프팅: AI가 추론 과정을 보여주게 하는 방법',
  intro: 'Chain-of-thought 프롬프팅은 모델에게 최종 답변으로 바로 넘어가지 말고 추론 단계를 명시적으로 보여달라고 요청하는 기법입니다. 이를 통해 복잡한 결정을 감사하고, 디버깅하고, 시간이 지나면서 개선하기가 훨씬 쉬워집니다.',
  leadAnswerBlock: '**Chain-of-thought(CoT) 프롬프팅은 AI 모델이 최종 답변을 내기 전에 추론 과정을 단계별로 보여주도록 요청하는 기법입니다.** 수학, 논리, 다단계 작업의 정확도를 높이며, 내장 추론 모드가 없는 모델에서 특히 유용합니다.',
  publishDate: '2026-03-26',
  dateModified: '2026-12-13',
  lastFactChecked: '2026-12-13',
  readTime: '13분 분량',
  seoTitle: 'Chain-of-Thought 프롬프팅: 예시와 활용법',
  metaDescription: 'Chain-of-Thought 프롬프팅은 모델이 단계별로 추론하게 하는 기법입니다. 예시, 관련 연구, 내장 추론 모드와의 선택 기준을 설명합니다.',
  educationalLevel: 'Intermediate',
  primaryTerm: 'Chain-of-Thought 프롬프팅',
  audience: 'GPT-6, Claude, Gemini 또는 로컬 LLM으로 개발하는 개발자, 데이터 과학자, 팀',
  next_refresh_due: '2027-05-02',
  aboutTopics: ['Chain-of-Thought 프롬프팅', '구조화된 추론', '프롬프트 엔지니어링', '추론 모델'],
  toc: [
    { label: '핵심 요점', anchor: '#key-takeaways' },
    { label: '빠른 사실', anchor: '#quick-facts' },
    { label: 'Chain-of-thought 프롬프팅이란?', anchor: '#what-is-chain-of-thought' },
    { label: '중요한 이유', anchor: '#why-it-matters' },
    { label: '언제 도움이 되는가 (그리고 언제 아닌가)', anchor: '#when-it-helps' },
    { label: '예시: CoT 없음 vs. CoT 있음', anchor: '#example-without-vs-with' },
    { label: '수학 예시: 매출 계산', anchor: '#math-example' },
    { label: '효과적인 프롬프트 작성법', anchor: '#how-to-write' },
    { label: '추론 예시', anchor: '#reasoning-example' },
    { label: 'PromptQuorum에서의 Chain-of-Thought', anchor: '#in-promptquorum' },
    { label: 'CoT 프롬프팅 사용 방법', anchor: '#how-to-start' },
    { label: 'CoT vs. 내장 추론 모델', anchor: '#reasoning-models' },
    { label: 'Chain-of-thought 변형', anchor: '#cot-variants' },
    { label: '모델 비교', anchor: '#model-comparison' },
    { label: '관련 자료', anchor: '#related-reading' },
    { label: 'FAQ', anchor: '#faq' },
    { label: '출처', anchor: '#sources' },
  ],
  schema: {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    url: 'https://www.promptquorum.com/ko/prompt-engineering/chain-of-thought-prompting',
    inLanguage: 'ko',
    headline: 'Chain-of-Thought 프롬프팅: AI가 추론 과정을 보여주게 하는 방법',
    description: 'Chain-of-thought 프롬프팅이란 무엇인지, 언제 도움이 되는지, 모델이 추론 과정을 명확하게 보여주도록 프롬프트를 구성하는 방법.',
    datePublished: '2026-03-26',
    dateModified: '2026-12-13',
    keywords: ['chain-of-thought 프롬프팅', '단계별 추론', '프롬프트 엔지니어링', '추론 모델', 'extended thinking'],
    author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
    publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
    about: [
      { '@type': 'Thing', name: 'Chain-of-Thought 프롬프팅', 'sameAs': 'https://www.wikidata.org/wiki/Q135305651' },
      { '@type': 'Thing', name: '대규모 언어 모델', 'sameAs': 'https://www.wikidata.org/wiki/Q115305900' },
      { '@type': 'Thing', name: '추론' },
      { '@type': 'Thing', name: '구조화된 출력' },
    ],
    'proficiencyLevel': 'Intermediate',
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['.article-intro', '.key-takeaways'],
    },
  },
  sections: {
    tldr: {
      isTldr: true,
      title: '핵심 요점',
      items: [
        '**Chain-of-thought 프롬프팅은 모델에게 최종 답변을 내놓기 전에 추론 단계를 보여달라고 요청합니다.** 이를 통해 수학, 논리, 다단계 작업에서 정확도가 향상됩니다.',
        'Zero-shot CoT("단계별로 생각해 보자")는 가장 간단한 방법이며 주로 더 큰 모델에서 효과가 있습니다. Few-shot CoT(풀이된 예시 제공)는 더 안정적입니다.',
        '2026년에 Claude Opus 5.5와 OpenAI의 추론 모델(예: GPT-6.3 Astra)처럼 추론 기능을 갖춘 모델들은 **내장 추론 모드**를 갖추고 있어 프롬프트 수준의 CoT가 대체로 필요 없습니다.',
        'CoT는 출력 토큰을 늘리므로 비용도 늘어납니다. 내장 추론 모드도 사고 토큰을 소비하며, Anthropic과 OpenAI는 이를 출력 토큰으로 과금합니다.',
        '내장 추론 모드가 없는 모델(많은 소형 모델과 로컬 모델)에서는 저비용 추론을 위해 프롬프트 수준 CoT를 사용합니다. 최전선 모델에서는 어려운 작업에서 내장 추론 모드가 일반 프롬프트보다 대체로 더 높은 정확도를 보이므로, 직접 하시는 작업에서 둘을 비교해 보십시오.',
        'CoT는 수학, 논리, 계획 수립, 근본 원인 분석에 가장 유용합니다. 단순 분류, 짧은 답변, 빠른 작성에는 생략해도 됩니다.',
      ]
    },
    quickFacts: {
      id: 'quick-facts',
      title: '빠른 사실',
      snippets: [
        { type: 'in-one-sentence', text: '생각의 사슬 프롬프팅은 답하기 전에 중간 단계를 거치도록 요구하는 방식으로, 다단계 추론의 정확도를 높이는 대신 토큰을 더 쓰고 응답이 느려집니다.' },
        { type: 'in-plain-terms', text: '모델에게 풀이 과정을 적으라고 하는 것입니다. 소리 내어 생각하게 하면 확신에 찬 추측을 내뱉기 전에 중간에서 스스로 일부 오류를 잡아낼 수 있습니다. 수학과 논리에는 효과가 있지만 사실을 찾아보는 일에는 큰 도움이 되지 않는 이유입니다.' },
      ],
      numberedItems: [
        '**제안:** Wei et al.(2022), Google Research(Brain Team) — NeurIPS 2022 논문',
        '**핵심 결과:** Zero-shot CoT("Let\'s think step by step")로 InstructGPT(text-davinci-002)의 MultiArith 정확도가 17.7%에서 78.7%로 상승(Kojima et al., 2022)',
        '**활성화 문구:** "단계별로 생각해 보자" (zero-shot) 또는 풀이된 예시 (few-shot)',
        '**2026년의 변화:** 내장 추론 모드(OpenAI GPT-6.3 Astra, Claude adaptive thinking)가 CoT를 내부적으로 자동화',
        '**비용 영향:** 프롬프트 수준 CoT = 출력 토큰 증가; 추론 모드 = 별도 사고 토큰 예산',
        '**프롬프트 수준 CoT에 적합한 모델:** 내장 추론 모드가 없는 모델(예: Llama 4 Scout instruct 릴리스, 다수의 소형 로컬 모델)',
      ]
    },
    whatIsChainOfThought: {
      id: 'what-is-chain-of-thought',
      title: 'Chain-of-thought 프롬프팅이란 무엇인가',
      content: [
        '**Chain-of-thought 프롬프팅은 모델이 최종 결론에 도달하기 전에 단계별로 추론하도록 요청합니다.** 답변만 반환하는 대신, 모델이 중간 계산, 논리적 단계, 설명을 작성합니다.',
        '단계별로 생각해 보자, 추론 과정을 보여줘 같은 지시 또는 추론이 명시된 풀이된 예시를 제공함으로써 이 동작을 활성화할 수 있습니다. 결과는 읽고 확인할 수 있는 서면 추론 기록이지만, 모델이 실제로 어떻게 답에 도달했는지를 항상 반영하는 것은 아닙니다([Turpin et al., 2023](https://arxiv.org/abs/2305.04388)).',
      ],
    },
    whyItMatters: {
      id: 'why-it-matters',
      title: 'Chain-of-thought 프롬프팅이 중요한 이유',
      content: [
        '**Chain-of-thought 프롬프팅은 다단계 추론이 필요한 작업에서 모델의 동작을 더 투명하게 만들기 때문에 중요합니다.** 각 단계를 볼 수 있으면 오해, 누락된 가정, 산술 오류를 발견할 수 있습니다.',
        '이는 분석, 계획 수립, 문제 해결 분야에서 특히 가치 있습니다. 불투명한 출력 대신 검증하거나, 수정하거나, 문서로 재사용할 수 있는 서술을 얻게 됩니다.',
      ],
      callouts: [
        {
          type: 'info',
          label: '로컬 모델에서도 작동합니다',
          text: 'Chain-of-thought의 효과는 모델 크기에 좌우됩니다. Wei et al.(2022)은 약 100B 파라미터 이상의 모델에서만 효과가 있었고, 작은 모델은 유창하지만 비논리적인 단계를 쓰는 경우가 많았다고 보고했습니다. 결과는 모델과 작업에 따라 다르므로 [Ollama 또는 LM Studio](https://www.promptquorum.com/local-llms)로 로컬 모델을 직접 만든 프롬프트로 테스트하십시오.'
        }
      ],
    },
    whenItHelps: {
      id: 'when-it-helps',
      title: '언제 Chain-of-thought가 도움이 되는가 (그리고 언제 아닌가)',
      content: [
        '**Chain-of-thought 프롬프팅은 명확한 단계로 자연스럽게 나뉘는 작업에서 가장 도움이 되지만, 모든 프롬프트에 필요한 것은 아닙니다.** 목적지만큼 경로가 중요할 때 빛을 발합니다.',
        'Chain-of-thought 추론은 도구 호출이 있는 에이전트가 다단계 작업에서 신뢰성을 갖추게 하는 핵심입니다. MCP를 활용한 로컬 에이전트 스택에 대해서는 [MCP를 활용한 로컬 AI 에이전트](/ko/power-local-llm/local-ai-agents-with-mcp)를 참조하세요.',
        '좋은 사용 사례는 다음과 같습니다:',
      ],
      items: [
        '수학 및 정량적 추론 문제.',
        '다단계 논리 퍼즐 또는 의사결정 분석.',
        '근본 원인 분석, 사고 후 검토, 트레이드오프 논의.',
        '작업 순서가 명시적이어야 하는 계획 수립 작업.',
      ],
    },
    whenItDoesntHelp: {
      content: [
        '단순 분류, 빠른 작성, 짧은 사실 기반 답변의 경우 chain-of-thought는 추가 가치 없이 장황함만 더하는 경우가 많습니다. 민감한 분야에서는 추론을 내부적으로 유지하고 사용자에게는 최종 답변만 표시하고 싶을 수도 있습니다.',
      ],
    },
    example: {
      id: 'example-without-vs-with',
      title: '예시: Chain-of-thought 없음 vs. 있음',
      content: [
        '**직접 답변 프롬프트와 명시적으로 추론을 요청하는 프롬프트를 비교하면 차이가 분명해집니다.** 간단한 의사결정 예시입니다.',
        '**[미흡한 프롬프트]**',
        '"다음 분기에 어떤 프로젝트를 우선시해야 합니까?"',
        '**[개선된 프롬프트]**',
        '"당신은 제품 운영 관리자입니다. 다음 분기 후보 프로젝트가 세 가지 있습니다. Chain-of-thought 추론을 사용하여 우선시할 프로젝트를 결정하세요. 1) 사용할 의사결정 기준을 나열하세요 (예: 매출 영향, 위험도, 전략적 정렬). 2) 각 기준에 대해 각 프로젝트를 단계별로 평가하세요. 3) 명확한 추천을 제시하고 3~5문장으로 정당화하세요. 마지막에 별도 줄에 추천: 으로 시작하는 짧은 최종 답변을 제공하세요."',
        '개선된 버전에서 모델은 기준을 어떻게 선택했는지, 각 프로젝트를 어떻게 점수화했는지 설명한 다음 반박하거나 수용할 수 있는 추천을 제시합니다.',
      ],
    },
    reasoningExample: {
      id: 'reasoning-example',
      title: 'Chain-of-Thought 추론 예시: 제로샷과 퓨샷',
      content: [
        '**Chain-of-Thought 추론 예시는 질문과 답 사이의 중간 단계를 보여줍니다.** 아래 두 프롬프트는 복사해서 사용할 수 있습니다. 답변은 설명용 예시이며 특정 모델의 실제 출력 기록이 아닙니다.',
        '**제로샷 프롬프트:** "회의실이 9:40부터 35분짜리 세션 3개로 예약되어 있고 세션 사이에는 10분 휴식이 있습니다. 마지막 세션은 몇 시에 끝납니까? 단계별로 생각해 봅시다."',
        '**답변 예시:** "1) 세션: 3 × 35 = 105분. 2) 휴식: 세션 3개 사이의 휴식은 2번이므로 2 × 10 = 20분. 3) 합계: 125분, 즉 2시간 5분. 4) 9:40 + 2:05 = 11:45. 답: 11:45."',
        '**퓨샷 프롬프트:** "문: 가게에 12자루씩 든 펜 상자가 4개 있고 17자루를 팔았습니다. 몇 자루가 남습니까? 답: 4 × 12 = 48자루. 48 − 17 = 31. 답은 31입니다. 문: 창고에 캔 24개를 실은 팔레트가 6개 있고 50개를 출고했습니다. 캔은 몇 개 남습니까? 답:"',
        '**답변 예시:** "6 × 24 = 144개. 144 − 50 = 94. 답은 94입니다."',
      ],
    },
    howToWrite: {
      id: 'how-to-write',
      title: '효과적인 Chain-of-thought 프롬프트 작성법',
      content: [
        '**효과적인 chain-of-thought 프롬프트를 작성하려면 추론 구조와 최종 답변 구조를 모두 정의해야 합니다.** 더 설명해줘 같은 막연한 요청은 구체적인 지시보다 신뢰성이 떨어집니다.',
        '실용적인 패턴은 다음과 같습니다:',
      ],
      items: [
        '모델에게 역할을 알려주세요 (예: "당신은 시니어 데이터 분석가입니다.").',
        '단계별로 생각하거나 chain-of-thought를 사용해야 한다고 명시하세요.',
        '기대하는 추론 섹션을 정의하세요 (예: 가정, 계산, 비교, 결론).',
        '빠르게 사용할 수 있도록 마지막에 짧고 명확하게 표시된 최종 답변을 요청하세요.',
      ],
    },
    howtWriteNote: {
      content: [
        '이렇게 하면 상세한 추론과 간결한 출력이 분리되어, 결과를 다른 도구나 보고서에 통합할 때 유용합니다.',
      ],
    },
    inPromptQuorum: {
      id: 'in-promptquorum',
      title: 'PromptQuorum에서의 Chain-of-thought 프롬프팅',
      content: [
        '**PromptQuorum은 여러 모델에서 chain-of-thought 프롬프팅을 일관성 있게 적용할 수 있는 멀티모델 AI 디스패치 도구입니다.** 구조화된 chain-of-thought 프롬프트를 작성하고 여러 공급자에게 병렬로 전송합니다.',
        'PromptQuorum에서 다음을 수행할 수 있습니다:',
      ],
      items: [
        'Chain-of-thought 지시와 TRACE 또는 APE 같은 추론 중심 프레임워크를 결합하여 사고 단계가 명시적으로 레이블링되도록 합니다.',
        '서로 다른 모델이 동일한 추론 작업을 처리하는 방식을 비교하고 단계별 추적 과정을 나란히 검사합니다.',
        '반복적인 분석, 사고 검토, 전략적 의사결정을 위해 chain-of-thought 프롬프트를 템플릿으로 저장합니다.',
      ],
    },
    inPromptQuorumClosing: {
      content: [
        '이를 통해 chain-of-thought 프롬프팅이 일회성 요령에서 반복 가능한 의사결정 프로세스의 일부로 전환됩니다.',
      ],
    },
    howToStart: {
      id: 'how-to-start',
      title: 'CoT 프롬프팅 사용 방법',
      numberedItems: [
        '**논리, 추론, 디버깅 작업에서는 모델에게 답변 전에 단계별로 생각해라고 요청하세요.** 버그가 뭐야? 대신 실행 과정을 단계별로 추적한 다음 버그를 찾아줘라고 질문하세요.',
        '**단계별 추론을 보여주는 풀이된 예시를 제공하세요.** 설명만 하지 말고, 모델에게 단계별 추론이 어떻게 보이는지 보여주세요. 예시: "먼저 함수 시그니처를 검토합니다... 그다음 입력 X로 첫 번째 호출을 추적합니다..."',
        '**단계별로 생각해 봅시다 또는 먼저, 파악하세요... 그다음... 같은 명시적 프롬프트를 사용하세요.** 이렇게 하면 모델에서 더 신중한 추론이 활성화됩니다.',
        '**복잡한 문제의 경우 모델에게 중간 출력을 추적하도록 요청하세요.** 예시: "입력 [5]에 대해 이 함수의 실행을 추적하세요. 각 줄 후의 각 변수 값을 보여주세요."',
        '**CoT를 검증 가능한 출력과 결합하세요: 모델에게 작업을 감사할 수 있도록 과정을 보여달라고 요청하세요.** 각 단계에서 추론을 설명하세요. 실수를 하면, 보여주는 과정에서 눈에 띄어야 합니다.',
      ],
    },
    mathExample: {
      id: 'math-example',
      title: '수학 예시: 매출 계산',
      content: [
        '**CoT 없이는 모델이 단일 최종 답변을 줄 수 있습니다. CoT를 사용하면 모델은 단계별로 계산을 보여줍니다.**',
        '**CoT 없음:**',
        '고객이 개당 $15에 50개를 구매하지만 10% 할인을 받습니다. 얼마를 지불합니까?',
        '모델: "$675"',
        '**CoT 있음:**',
        '고객이 개당 $15에 50개를 구매하지만 10% 할인을 받습니다. 단계별로 계산하세요: 1) 소계를 계산하세요. 2) 할인 금액을 계산하세요. 3) 소계에서 할인을 빼서 최종 가격을 구하세요.',
        '모델: "1) 소계 = 50 × $15 = $750. 2) 할인 = $750의 10% = $75. 3) 최종 가격 = $750 − $75 = $675."',
        '두 경우 모두 같은 답변을 제시하지만, CoT 버전은 수학을 볼 수 있고 오류를 발견할 수 있습니다 (예: 누군가 $750의 10%를 잘못 계산했을 경우).',
      ],
    },
    reasoningModels: {
      id: 'reasoning-models',
      title: 'CoT vs. 내장 추론 모델 (2026)',
      content: [
        '**2026년에는 Claude Opus 5.5, OpenAI의 추론 모델(예: GPT-6.3 Astra), Gemini 4 Carbon 같은 추론 기능을 갖춘 모델들이 chain-of-thought를 자동으로 내부화하는 내장 추론 모드를 갖추고 있습니다.** 이러한 모델에는 단계별로 생각해라는 지시를 추가할 필요가 대체로 없습니다.',
        '**프롬프트 수준 CoT를 사용할 때:** 내장 추론 모드가 없는 모델(예: Llama 4 Scout instruct 릴리스), 로컬 LLM, 사고를 끄거나 낮은 강도로 설정한 모델, 또는 사고 토큰의 추가 비용을 피하고 싶을 때.',
        '**내장 추론 모드를 사용할 때:** 최전선 모델의 어려운 작업(내장 모드가 일반 프롬프트보다 대체로 더 나으므로 직접 하시는 작업에서 둘을 비교해 보십시오), 수학 중심 작업, 복잡한 분석. Claude와 OpenAI는 추론(사고) 토큰을 출력 토큰으로 과금하므로, 모델이 오래 생각할수록 비용이 늘어납니다. 운영 배포 전에 [Anthropic Console](https://platform.claude.com/) 또는 [OpenAI Playground](https://platform.openai.com/playground)에서 CoT 프롬프트를 테스트하십시오.',
      ],
      columns: ['방식', '최적 사용 사례', '비용', '투명성', '모델'],
      rows: [
        { '방식': '프롬프트 수준 CoT ("단계별로 생각해")', '최적 사용 사례': '소형 모델, 로컬 LLM, 비용에 민감한 작업', '비용': '출력 토큰 증가', '투명성': '완전: 출력에 단계가 보임', '모델': 'Llama 4 Scout instruct, 소형 로컬 모델' },
        { '방식': 'Claude adaptive thinking(Opus 5.5, Sonnet 5.5)', '최적 사용 사례': '복잡한 분석', '비용': '사고 토큰은 출력 토큰으로 과금', '투명성': '요청 시 API로 요약 제공', '모델': 'Claude Opus 5.5, Claude Sonnet 5.5' },
        { '방식': 'OpenAI GPT-6.3 Astra', '최적 사용 사례': '가장 어려운 문제 (수학, 코드, 경쟁)', '비용': '추론 토큰은 출력 토큰으로 과금', '투명성': '원시 추론은 숨김, 요약 제공', '모델': 'OpenAI GPT-6.3 Astra' },
        { '방식': 'Gemini 4 Carbon', '최적 사용 사례': 'Google Cloud 통합, Gemini 생태계', '비용': '사고 토큰은 출력 토큰으로 과금', '투명성': 'thinking_level 파라미터 (LOW, MEDIUM, HIGH)', '모델': 'Gemini 4 Carbon' },
        { '방식': 'DeepSeek-V4-Pro', '최적 사용 사례': '오픈 가중치 옵션, 셀프호스팅 추론', '비용': '오픈 가중치(MIT), 하드웨어 또는 API 비용', '투명성': '추론 텍스트가 답변과 함께 반환', '모델': 'DeepSeek-V4-Pro' },
      ],
      callouts: [
        {
          type: 'tip',
          label: '전문가 팁',
          text: '비용을 고려하여 개발한다면 더 작은 모델에서 프롬프트 수준 CoT를 사용하세요. 어려운 문제에서 정확도를 위해 개발한다면 GPT-6.3 Astra 또는 Claude adaptive thinking을 사용하고 추론은 모델에게 맡기세요.'
        }
      ],
    },
    cotVariants: {
      id: 'cot-variants',
      title: 'Chain-of-thought의 변형 및 확장',
      content: [
        '**기본 단계별로 생각해 패턴을 넘어, 연구자들은 서로 다른 유형의 문제에 최적화된 여러 CoT 변형을 개발했습니다.**',
      ],
      items: [
        '**Zero-shot CoT(Kojima et al., 2022):** 예시 없이 "Let\'s think step by step"을 덧붙입니다. 주로 더 큰 모델에서 효과가 있으며 구현이 가장 간단합니다. 논문에서 InstructGPT(text-davinci-002)의 정확도가 MultiArith에서 17.7%에서 78.7%로, GSM8K에서 10.4%에서 40.7%로 상승했습니다.',
        '**Few-shot CoT(Wei et al., 2022):** 추론이 명시된 풀이 예시를 몇 개 보여 주고 새 문제에 같은 패턴을 적용하게 합니다. Zero-shot보다 신뢰할 수 있지만 예시를 직접 작성해야 합니다. 예시 8개로 540B 파라미터 모델이 수학 벤치마크 GSM8K에서 당시 최고 성적을 냈으며, 검증기를 갖춘 파인튜닝 GPT-3를 앞섰습니다.',
        '**Automatic CoT(Zhang et al., 2022):** 다양한 질문을 샘플링하고 zero-shot 문구로 답하게 하여 예시를 스스로 생성합니다. GPT-3를 사용한 10개 추론 벤치마크에서 직접 작성한 예시와 같거나 더 나은 성능을 보였습니다.',
        '**[Self-consistency](/ko/prompt-engineering/self-consistency-prompting)(Wang et al., 2023):** 독립적인 CoT 추론 경로를 여러 개 생성한 뒤 최종 답변을 다수결로 정합니다. 논문은 표준 CoT 대비 GSM8K +17.9%, SVAMP +11.0%, AQuA +12.2%, StrategyQA +6.4%, ARC-Challenge +3.9%의 향상을 보고합니다.',
        '**[Tree of Thoughts](/ko/prompt-engineering/tree-of-thought-and-react)(Yao et al., 2023):** 하나의 선형 사슬 대신 여러 추론 가지를 탐색하고 약한 가지를 쳐냅니다. Game of 24에서 CoT 프롬프팅을 쓴 GPT-4는 4%를 풀었고, Tree of Thoughts는 74%를 풀었습니다. 계획, 탐색, 퍼즐형 문제에 적합합니다.',
        '**[ReAct](/ko/prompt-engineering/tree-of-thought-and-react)(Yao et al., 2023):** 추론과 외부 행동(API 호출, 데이터베이스 검색, 코드 실행)을 번갈아 수행하고 결과를 다음 추론에 반영합니다. 실시간 데이터나 검증이 필요한 실제 작업에 가장 적합합니다.',
      ],
    },
    modelComparison: {
      id: 'model-comparison',
      title: '모델 비교: 2026년 CoT 프롬프팅 처리 방식',
      columns: ['모델', '프롬프트 수준 CoT', '내장 추론', '최적 사용 사례', '비용 (약)'],
      rows: [
        { '모델': 'Claude Opus 5.5', '프롬프트 수준 CoT': '대체로 불필요', '내장 추론': 'Adaptive thinking', '최적 사용 사례': '심층 분석', '비용 (약)': '높음 (입력 + 출력 + 사고 토큰)' },
        { '모델': 'Claude Sonnet 5.5', '프롬프트 수준 CoT': '대체로 불필요', '내장 추론': 'Adaptive thinking', '최적 사용 사례': '정확도/비용 균형', '비용 (약)': '중간' },
        { '모델': 'Claude Haiku 5.5', '프롬프트 수준 CoT': '대체로 불필요', '내장 추론': 'Adaptive thinking', '최적 사용 사례': '빠르고 경제적인 추론', '비용 (약)': '낮음' },
        { '모델': 'OpenAI GPT-6.3 Astra', '프롬프트 수준 CoT': '대체로 불필요', '내장 추론': '노력 수준 (low, medium, high, xhigh, max)', '최적 사용 사례': '경쟁 수준 문제', '비용 (약)': '추론 토큰은 출력으로 과금 (요금표 참조)' },
        { '모델': 'GPT-6 Luna', '프롬프트 수준 CoT': '선택', '내장 추론': '조정 가능한 추론 강도', '최적 사용 사례': '경제적 배포', '비용 (약)': '효율 중심 (요금표 참조)' },
        { '모델': 'Gemini 4 Carbon', '프롬프트 수준 CoT': '작동', '내장 추론': '사고 수준 (thinking_level 파라미터)', '최적 사용 사례': 'Google Cloud 통합', '비용 (약)': '100만 토큰당 $4 / $20(입력/출력)' },
        { '모델': 'Gemini Flash', '프롬프트 수준 CoT': '선택', '내장 추론': '조정 가능한 사고 수준', '최적 사용 사례': '빠른 응답', '비용 (약)': '낮음' },
        { '모델': 'DeepSeek-V4-Pro', '프롬프트 수준 CoT': '대체로 불필요', '내장 추론': '사고 모드가 추론 텍스트를 반환', '최적 사용 사례': '오픈 가중치, 셀프호스팅', '비용 (약)': 'MIT 라이선스 가중치, 하드웨어 비용 별도' },
        { '모델': 'Llama 4', '프롬프트 수준 CoT': '권장', '내장 추론': '기본 instruct 릴리스에는 없음', '최적 사용 사례': '로컬 배포, 개인정보 보호', '비용 (약)': '셀프호스팅 (컴퓨팅에 따라 다름)' },
      ],
    },
    relatedReading: {
      id: 'related-reading',
      title: '관련 자료',
      items: [
        '[프롬프트 엔지니어링이란? 2026 완벽 가이드](/ko/prompt-engineering/what-is-prompt-engineering)',
        '[구조화된 출력 및 JSON Schema 프롬프팅](/ko/prompt-engineering/structured-output-and-json-mode)',
        '[AI 환각: AI가 사실을 꾸며내는 이유](/ko/prompt-engineering/ai-hallucinations-why-ai-makes-things-up)',
        '[Constrained 프롬프팅: 모델 출력 제한하기](/ko/prompt-engineering/constrained-prompting)',
        '[멀티모델 디스패치 시스템 구축 방법](/ko/prompt-engineering/multi-model-prompt-testing-workflows)',
        '[프롬프트 테스팅 및 평가 프레임워크](/ko/prompt-engineering/best-prompt-testing-evaluation-tools)',
        '[프롬프트 체이닝: 복잡한 작업을 단계로 분해하는 방법](/ko/prompt-engineering/prompt-chaining)',
        '[제로샷 vs. 퓨샷 프롬프팅](/ko/prompt-engineering/zero-shot-vs-few-shot)',
        '[자기 일관성 프롬프팅](/ko/prompt-engineering/self-consistency-prompting)',
        '[Tree of Thought와 ReAct](/ko/prompt-engineering/tree-of-thought-and-react)',
      ],
    },
    faqSection: {
      id: 'faq',
      title: '자주 묻는 질문',
      faqs: [
        {
          q: 'Chain-of-thought는 모든 모델에서 작동합니까?',
          a: '똑같이 잘 작동하지는 않습니다. Wei et al.(2022)은 chain-of-thought 프롬프팅이 약 100B 파라미터 이상의 모델에서만 효과를 냈고, 작은 모델은 유창하지만 비논리적인 단계를 쓰는 경우가 많았다고 보고했습니다. 결과는 모델과 작업에 따라 다르므로 소형 또는 로컬 모델은 직접 만든 프롬프트로 테스트하십시오. 내장 추론을 갖춘 최전선 모델(Claude Opus 5.5, GPT-6.3 Astra)에서는 내장 모드가 프롬프트 수준 CoT를 불필요하게 만드는 경우가 많습니다.'
        },
        {
          q: 'Chain-of-thought는 비용을 증가시킵니까?',
          a: '예. 프롬프트 수준 CoT는 모델이 최종 답변 전에 추론을 적기 때문에 출력 토큰이 늘어납니다. 내장 추론 모드(Claude adaptive thinking, OpenAI GPT-6.3 Astra)도 사고 토큰을 소비하며, Anthropic과 OpenAI는 이를 출력 토큰으로 과금합니다. 사용 사례에서 둘을 모두 시험해 비용과 정확도를 비교하십시오.'
        },
        {
          q: '언제 zero-shot 대신 few-shot CoT를 사용해야 합니까?',
          a: '먼저 zero-shot CoT를 사용하세요 — 더 간단한 방법입니다. zero-shot이 신뢰할 수 없거나 도메인에 특정 추론 패턴이 필요한 경우 (예: 표준 라인 구조의 재무 분석) few-shot (보통 예시 2~5개)으로 전환하세요.'
        },
        {
          q: 'Chain-of-thought를 구조화된 출력(JSON)과 결합할 수 있습니까?',
          a: '예. 모델에게 먼저 일반 텍스트로 추론을 보여준 다음 최종 답변이 있는 JSON 객체를 생성하도록 요청할 수 있습니다. 지시를 결합하세요: 단계별로 생각하세요. 그런 다음 결과를 유효한 JSON으로 생성하세요.'
        },
        {
          q: 'Chain-of-thought와 tree-of-thought의 차이는 무엇입니까?',
          a: 'Chain-of-thought는 선형 순서입니다: 1단계 → 2단계 → ... → 결론. Tree-of-thought는 여러 분기 (대안적 추론 경로)를 탐색하고 답변에 도달하기 전에 더 약한 것을 제거합니다. Tree-of-thought는 더 어려운 탐색형 문제에서 도움이 될 수 있지만 비용이 더 많이 듭니다 (여러 모델 호출 필요).'
        },
        {
          q: 'OpenAI GPT-6.3 Astra는 chain-of-thought 프롬프팅이 필요합니까?',
          a: '대체로 필요하지 않습니다. OpenAI의 추론 모델(예: GPT-6.3 Astra)은 자동으로 활성화되는 내장 추론 기능을 갖추고 있습니다. 단계별로 생각해 지시를 추가할 필요가 대체로 없습니다. GPT-6.3 Astra에 문제를 제시하고 지출할 추론 예산을 제어하기 위해 노력 수준 (low/medium/high/xhigh/max)을 설정하기만 하면 됩니다.'
        },
        {
          q: '내장 추론 모델의 추론을 감사할 수 있습니까?',
          a: '예. 다만 모델에 따라 다릅니다. Claude 5 모델에서는 사고 텍스트가 기본적으로 숨겨져 있으며, API를 통해 요약을 요청할 수 있습니다. OpenAI는 원시 추론 토큰을 공개하지 않고 요약을 제공합니다. 출력에서 읽을 수 있는 추론이 필요하면 프롬프트 수준 CoT나 DeepSeek-V4-Pro처럼 추론을 출력하는 오픈 모델을 사용하십시오. 서면 추론은 유용한 확인 수단이지만, 모델이 실제로 어떻게 답에 도달했는지를 증명하지는 않습니다.'
        },
        {
          q: 'Chain-of-thought 프롬프팅은 실시간 애플리케이션에 적합합니까?',
          a: '프롬프트 수준 CoT는 지연 시간을 증가시킵니다 (출력 토큰이 더 많으면 생성이 느려짐). 실시간 사용 사례의 경우 최소 추론이 있는 소형 모델을 사용하거나 토큰이 들어올 때 보여주기 위해 스트리밍 엔드포인트를 사용하세요. 내장 추론 모드는 더 많은 지연 시간을 추가할 수 있습니다; 특정 사용 사례를 벤치마크하세요.'
        },
        {
          q: 'Chain-of-thought와 프롬프트 체이닝은 어떻게 다릅니까?',
          a: 'Chain-of-thought는 하나의 프롬프트 안에서 모델이 단계별로 추론하게 합니다. 프롬프트 체이닝은 작업을 여러 개의 별도 프롬프트로 나누고, 각 출력이 다음 프롬프트로 전달됩니다. 둘은 함께 쓸 수 있으며, 체인의 한 단계가 다단계 추론을 필요로 할 때 그 단계 안에서 chain-of-thought를 사용합니다.'
        },
        {
          q: 'CoT(Chain-of-Thought) 프롬프팅이란 무엇입니까?',
          a: 'CoT 프롬프팅은 언어 모델이 최종 답을 내기 전에 중간 추론 단계를 작성하도록 요청하는 기법입니다. Google 연구진(Wei et al., 2022)은 풀이 예시를 프롬프트에 넣는 방법(퓨샷 CoT)을 제시했습니다. Kojima et al.(2022)은 "Let\'s think step by step" 같은 문구만으로 예시 없이도 작동함(제로샷 CoT)을 보였습니다.'
        },
        {
          q: '제로샷 CoT는 항상 짧은 답변을 생성합니까?',
          a: '아닙니다. "Let\'s think step by step" 같은 문구를 넣으면 모델이 추론 과정을 작성하므로 출력은 대체로 길어집니다. Kojima et al.(2022)은 두 번째 프롬프트로 그 추론에서 짧은 최종 답을 추출했습니다. 결과를 한눈에 보려면 마지막 줄을 "답:"으로 시작하도록 요청하십시오.'
        },
      ],
    },
    sources: {
      id: 'sources',
      title: '출처 및 추가 자료',
      items: [
        'Wei, J., Wang, X., Schuurmans, D., Bosma, M., Ichter, B., Xia, F., Chi, E., Le, Q., & Zhou, D. (2022). "Chain-of-Thought Prompting Elicits Reasoning in Large Language Models." NeurIPS 2022. [arXiv:2201.11903](https://arxiv.org/abs/2201.11903)',
        'Kojima, T., Gu, S. S., Reid, M., Matsuo, Y., & Iwasawa, Y. (2022). "Large Language Models are Zero-Shot Reasoners." NeurIPS 2022. [arXiv:2205.11916](https://arxiv.org/abs/2205.11916)',
        'Wang, X., Wei, J., Schuurmans, D., et al. (2023). "Self-Consistency Improves Chain of Thought Reasoning in Language Models." ICLR 2023. [arXiv:2203.11171](https://arxiv.org/abs/2203.11171)',
        'Zhang, Z., Zhang, A., Li, M., & Smola, A. (2022). "Automatic Chain of Thought Prompting in Large Language Models." arXiv preprint. [arXiv:2210.03493](https://arxiv.org/abs/2210.03493)',
        'Yao, S., Yu, D., Zhao, J., et al. (2023). "Tree of Thoughts: Deliberate Problem Solving with Large Language Models." NeurIPS 2023. [arXiv:2305.10601](https://arxiv.org/abs/2305.10601)',
        'Yao, S., Zhao, J., Yu, D., et al. (2023). "ReAct: Synergizing Reasoning and Acting in Language Models." ICLR 2023. [arXiv:2210.03629](https://arxiv.org/abs/2210.03629)',
        'Turpin, M., Michael, J., Perez, E., & Bowman, S. R. (2023). "Language Models Don\'t Always Say What They Think: Unfaithful Explanations in Chain-of-Thought Prompting." NeurIPS 2023. [arXiv:2305.04388](https://arxiv.org/abs/2305.04388)',
        'Anthropic. Claude API documentation: [Thinking](https://platform.claude.com/docs/en/build-with-claude/thinking) and [Extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking).',
        'OpenAI. API documentation: [Reasoning models](https://developers.openai.com/api/docs/guides/reasoning).',
        'Google. [Gemini API: Thinking](https://aistudio.google.com/docs/thinking).',
        'DeepSeek. [DeepSeek API: Thinking Mode](https://api-docs.deepseek.com/guides/thinking_mode).',
        'OpenAI. [OpenAI API: Models](https://developers.openai.com/api/docs/models).',
      ],
    },
  },
  faqSchema: {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Chain-of-thought는 모든 모델에서 작동합니까?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: '똑같이 잘 작동하지는 않습니다. Wei et al.(2022)은 chain-of-thought 프롬프팅이 약 100B 파라미터 이상의 모델에서만 효과를 냈고, 작은 모델은 유창하지만 비논리적인 단계를 쓰는 경우가 많았다고 보고했습니다. 결과는 모델과 작업에 따라 다르므로 소형 또는 로컬 모델은 직접 만든 프롬프트로 테스트하십시오. 내장 추론을 갖춘 최전선 모델(Claude Opus 5.5, GPT-6.3 Astra)에서는 내장 모드가 프롬프트 수준 CoT를 불필요하게 만드는 경우가 많습니다.'
        }
      },
      {
        '@type': 'Question',
        name: 'Chain-of-thought는 비용을 증가시킵니까?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: '예. 프롬프트 수준 CoT는 모델이 최종 답변 전에 추론을 적기 때문에 출력 토큰이 늘어납니다. 내장 추론 모드(Claude adaptive thinking, OpenAI GPT-6.3 Astra)도 사고 토큰을 소비하며, Anthropic과 OpenAI는 이를 출력 토큰으로 과금합니다. 사용 사례에서 둘을 모두 시험해 비용과 정확도를 비교하십시오.'
        }
      },
      {
        '@type': 'Question',
        name: '언제 zero-shot 대신 few-shot CoT를 사용해야 합니까?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: '먼저 zero-shot CoT를 사용하세요 — 더 간단한 방법입니다. zero-shot이 신뢰할 수 없거나 도메인에 특정 추론 패턴이 필요한 경우 (예: 표준 라인 구조의 재무 분석) few-shot (보통 예시 2~5개)으로 전환하세요.'
        }
      },
      {
        '@type': 'Question',
        name: 'Chain-of-thought를 구조화된 출력(JSON)과 결합할 수 있습니까?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: '예. 모델에게 먼저 일반 텍스트로 추론을 보여준 다음 최종 답변이 있는 JSON 객체를 생성하도록 요청할 수 있습니다. 지시를 결합하세요: 단계별로 생각하세요. 그런 다음 결과를 유효한 JSON으로 생성하세요.'
        }
      },
      {
        '@type': 'Question',
        name: 'Chain-of-thought와 tree-of-thought의 차이는 무엇입니까?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Chain-of-thought는 선형 순서입니다: 1단계 → 2단계 → ... → 결론. Tree-of-thought는 여러 분기 (대안적 추론 경로)를 탐색하고 답변에 도달하기 전에 더 약한 것을 제거합니다. Tree-of-thought는 더 어려운 탐색형 문제에서 도움이 될 수 있지만 비용이 더 많이 듭니다 (여러 모델 호출 필요).'
        }
      },
      {
        '@type': 'Question',
        name: 'OpenAI GPT-6.3 Astra는 chain-of-thought 프롬프팅이 필요합니까?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: '대체로 필요하지 않습니다. OpenAI의 추론 모델(예: GPT-6.3 Astra)은 자동으로 활성화되는 내장 추론 기능을 갖추고 있습니다. 단계별로 생각해 지시를 추가할 필요가 대체로 없습니다. GPT-6.3 Astra에 문제를 제시하고 지출할 추론 예산을 제어하기 위해 노력 수준 (low/medium/high/xhigh/max)을 설정하기만 하면 됩니다.'
        }
      },
      {
        '@type': 'Question',
        name: '내장 추론 모델의 추론을 감사할 수 있습니까?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: '예. 다만 모델에 따라 다릅니다. Claude 5 모델에서는 사고 텍스트가 기본적으로 숨겨져 있으며, API를 통해 요약을 요청할 수 있습니다. OpenAI는 원시 추론 토큰을 공개하지 않고 요약을 제공합니다. 출력에서 읽을 수 있는 추론이 필요하면 프롬프트 수준 CoT나 DeepSeek-V4-Pro처럼 추론을 출력하는 오픈 모델을 사용하십시오. 서면 추론은 유용한 확인 수단이지만, 모델이 실제로 어떻게 답에 도달했는지를 증명하지는 않습니다.'
        }
      },
      {
        '@type': 'Question',
        name: 'Chain-of-thought 프롬프팅은 실시간 애플리케이션에 적합합니까?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: '프롬프트 수준 CoT는 지연 시간을 증가시킵니다 (출력 토큰이 더 많으면 생성이 느려짐). 실시간 사용 사례의 경우 최소 추론이 있는 소형 모델을 사용하거나 토큰이 들어올 때 보여주기 위해 스트리밍 엔드포인트를 사용하세요. 내장 추론 모드는 더 많은 지연 시간을 추가할 수 있습니다; 특정 사용 사례를 벤치마크하세요.'
        }
      },
      {
        '@type': 'Question',
        name: 'Chain-of-thought와 프롬프트 체이닝은 어떻게 다릅니까?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Chain-of-thought는 하나의 프롬프트 안에서 모델이 단계별로 추론하게 합니다. 프롬프트 체이닝은 작업을 여러 개의 별도 프롬프트로 나누고, 각 출력이 다음 프롬프트로 전달됩니다. 둘은 함께 쓸 수 있으며, 체인의 한 단계가 다단계 추론을 필요로 할 때 그 단계 안에서 chain-of-thought를 사용합니다.'
        }
      },
      {
        '@type': 'Question',
        name: 'CoT(Chain-of-Thought) 프롬프팅이란 무엇입니까?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'CoT 프롬프팅은 언어 모델이 최종 답을 내기 전에 중간 추론 단계를 작성하도록 요청하는 기법입니다. Google 연구진(Wei et al., 2022)은 풀이 예시를 프롬프트에 넣는 방법(퓨샷 CoT)을 제시했습니다. Kojima et al.(2022)은 "Let\'s think step by step" 같은 문구만으로 예시 없이도 작동함(제로샷 CoT)을 보였습니다.'
        }
      },
      {
        '@type': 'Question',
        name: '제로샷 CoT는 항상 짧은 답변을 생성합니까?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: '아닙니다. "Let\'s think step by step" 같은 문구를 넣으면 모델이 추론 과정을 작성하므로 출력은 대체로 길어집니다. Kojima et al.(2022)은 두 번째 프롬프트로 그 추론에서 짧은 최종 답을 추출했습니다. 결과를 한눈에 보려면 마지막 줄을 "답:"으로 시작하도록 요청하십시오.'
        }
      },
    ]
  },
  itemListSchema: {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Chain-of-thought 변형',
    numberOfItems: 6,
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Zero-shot CoT',
        description: '예시 없이 "Let\'s think step by step"을 덧붙입니다. InstructGPT의 MultiArith 정확도를 17.7%에서 78.7%로 높였습니다(Kojima et al., 2022).'
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Few-shot CoT',
        description: '추론이 명시된 예시를 보여 주고 새 문제에 적용합니다. 540B 모델로 GSM8K 최고 성적을 냈습니다(Wei et al., 2022).'
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Automatic CoT',
        description: '다양한 질문에서 예시를 스스로 생성합니다. 10개 벤치마크에서 직접 작성한 예시와 같거나 더 나았습니다(Zhang et al., 2022).'
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: 'Self-consistency',
        description: '여러 추론 경로를 생성해 다수결로 정합니다. 표준 CoT 대비 GSM8K +17.9%를 보고했습니다(Wang et al., 2023).'
      },
      {
        '@type': 'ListItem',
        position: 5,
        name: 'Tree of Thoughts',
        description: '여러 추론 가지를 탐색하고 약한 가지를 쳐냅니다. Game of 24에서 74%를 풀었고, CoT를 쓴 GPT-4는 4%였습니다(Yao et al., 2023).'
      },
      {
        '@type': 'ListItem',
        position: 6,
        name: 'ReAct',
        description: '추론과 외부 행동(API 호출, 검색, 코드 실행)을 번갈아 수행합니다. 실시간 데이터나 검증이 필요한 작업에 적합합니다.'
      },
    ]
  },
},
  };