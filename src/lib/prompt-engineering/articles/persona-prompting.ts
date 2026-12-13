// Auto-generated from src/lib/prompt-engineering/content.ts
// Slug: persona-prompting
// Generated: 2026-04-26T09:45:32.245Z

import type { Language } from "@/lib/blog/blogContent";

import type { PEArticle } from "@/lib/prompt-engineering/types";

export const article: Partial<Record<Language, PEArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    last_full_refresh: '2026-12-13',
    next_refresh_due: '2027-06-13',
    theme: 'Techniques',
    designSkin: 'hub',
    heroImage: '/images/persona-prompting-overview-hero-en.webp',
    title: 'Persona Prompting: Give Your AI a Role and Watch It Improve',
    intro: 'Persona prompting is the practice of defining a clear role, worldview, and behavior for an AI model so it consistently answers like a specific expert or character across many prompts and sessions.',
    seoTitle: 'Persona Prompting: Unlock Consistent AI Expert Behavior',
    metaDescription: 'Master persona prompting for stable AI experts without fine-tuning. Learn 7 building blocks, templates, and test personas across GPT, Claude, Gemini.',
    publishDate: '2026-03-26',
    dateModified: '2026-12-13',
    readTime: '16 min read',
    educationalLevel: 'Intermediate',
    audience: 'Software engineers, product managers, teams deploying AI assistants at scale',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      'url': 'https://www.promptquorum.com/prompt-engineering/persona-prompting',
      headline: 'Persona Prompting: Give Your AI a Role and Watch It Improve',
      description: 'What persona prompting is, why it matters, core building blocks, practical examples, and how to test personas across multiple AI models.',
      datePublished: '2026-03-26',
      dateModified: '2026-12-13',
      keywords: ['persona prompting', 'prompt engineering', 'AI behavior', 'role-based prompting', 'PromptQuorum'],
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      inLanguage: 'en',
      'proficiencyLevel': 'Intermediate',
      about: [
        { '@type': 'Thing', name: 'Prompt Engineering' },
        { '@type': 'Thing', name: 'Large Language Models' },
        { '@type': 'Thing', name: 'Persona Design' },
      ],
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      numberOfItems: 5,
      inLanguage: 'en',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Persona Prompting',
          description: 'Changes only input text; works across all vendors; reversible in seconds; best for multi-domain roles and testing.',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Fine-Tuning',
          description: 'Changes model weights; vendor-specific; requires retraining for changes; best for specialized, proprietary styles.',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'System Prompt',
          description: 'API-level configuration; vendor-specific; limited scope; best for global rules applied to all requests.',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'RAG (Retrieval-Augmented Generation)',
          description: 'Model-agnostic retrieval layer; requires infrastructure; best for fact-grounding and knowledge-heavy tasks.',
        },
        {
          '@type': 'ListItem',
          position: 5,
          name: 'System Prompt + Persona',
          description: 'Combines system-level rules with task-specific persona; hybrid approach; best for enterprises needing both governance and flexibility.',
        },
      ],
    },
    sections: {
      tldr: {
        isTldr: true,
        title: 'Key Takeaways',
        numberedItems: [
          'Persona prompting locks in AI behavior by defining role, expertise scope, and decision rules before asking your task—making responses predictable across sessions and models.',
          'The seven building blocks are: role (who), domain scope (what), objectives (priorities), constraints (limits), interaction style (how), examples (good/bad), and uncertainty handling (when unsure).',
          'Personas make behavior more consistent by fixing viewpoint, scope and rules, but they do not by themselves make factual answers more accurate.',
          'Test personas across GPT-6, Claude Opus 5.5, Gemini 4 Carbon, and Mistral Large 4 to see which model adheres best—no single model follows all personas equally.',
          'Persona prompting is reversible in seconds and works across vendors, making it portable and cheaper than fine-tuning for behavior changes.',
          'Use numeric limits (confidence threshold, length, reading level) to make rules checkable, then check in the output that the model kept them.',
        ],
      },
      quickFacts: {
        title: 'Quick Facts',
        items: [
          'Core technique: Add role, domain, and constraints to the system message before the task.',
          'Building blocks: 7 components (role, scope, objectives, constraints, style, examples, uncertainty handling) make personas machine-readable.',
          'Behavior impact: Personas mainly shape tone, format and priorities; compare constraint adherence against a generic prompt on your own tasks.',
          'Multi-model advantage: Same persona behaves differently on GPT-6, Claude, Gemini—requiring intentional testing.',
          'Reusability: Compact personas (400–600 tokens) are shareable within teams and across projects.',
          'No training required: Unlike fine-tuning, personas work on any provider without model retraining.',
        ],
      },
      whatIsPersonaPrompting: {
        title: 'What Persona Prompting Actually Is',
        content: [
          '**Persona prompting is a structured way to tell GPT-6, Claude Opus 5.5, Gemini 4 Carbon, or other models who they should pretend to be, how they should think, and which constraints they must follow before they see your actual task.** A persona prompt usually includes a role description, domain expertise, tone, decision rules, and explicit limitations so the model behaves predictably instead of improvising a new style every time. When done well, it keeps tone, priorities and limits consistent across answers; it does not replace fact checking.',
          '**In one sentence:** Persona prompting turns a general-purpose large language model into a repeatable virtual specialist by fixing its role, objectives, and boundaries before you ask questions.',
          'Persona prompting is different from simple "style prompts" like "answer like a friendly teacher." A proper persona prompt defines not only tone but also knowledge scope (for example finance, cybersecurity, or EU law), decision priorities (risk minimization, creativity, speed), and how to handle uncertainty. This structure makes personas especially useful in domains like IT architecture, portfolio management, or compliance workflows where inconsistent answers are costly.',
          'PromptQuorum is a multi-model AI dispatch tool that lets you test the same persona prompt simultaneously with GPT-6, Claude Opus 5.5, Gemini 4 Carbon, Mistral Large 4, and local models via Ollama or LM Studio so you can see which model follows the persona most reliably.',
        ],
      },
      whyItMatters: {
        title: 'Why Persona Prompting Matters for Real Work',
        content: [
          '**Persona prompting matters because it gives you stable behavior from inherently probabilistic models, which is critical for software engineering, financial analysis, and governance workflows.** Large language models like GPT-6 and Llama 4 Scout generate different wording on every run, but a strong persona narrows their behavior to a consistent viewpoint and decision style. This makes outputs easier to trust, document, and review in teams.',
          '**In plain terms:** Without a persona, you talk to "the model" and hope it behaves; with a persona, you talk to "the same expert" every day and know roughly how it will respond.',
          'For IT and software work, persona prompting lets you create distinct agents such as "secure code reviewer," "DevOps SRE," or "architecture decision record assistant," each with explicit rules about frameworks, logging, and documentation standards. In finance, personas can enforce conservative assumptions, clear risk disclosures, and jurisdiction-specific constraints for EU, US, or Chinese markets. This separation is also helpful in regulated environments where auditors want to see the explicit rules that governed AI-assisted outputs.',
          'Persona prompts are also reusable assets: a clearly named persona, such as "EU AI Act compliance reviewer", is easy to find, review and share within a team.',
        ],
      },
      buildingBlocks: {
        title: 'Core Building Blocks of a Strong Persona Prompt',
        content: [
          '**A strong persona prompt always includes at least five building blocks: role, knowledge scope, objectives, constraints, and interaction rules.** Adding explicit examples and failure behavior (what to do when unsure) further improves reliability. These components make the persona both human-readable and machine-extractable for tools like PromptQuorum and RAG pipelines.',
          'The seven building blocks of a persona prompt are: role, domain scope, objectives, constraints, interaction style, examples, and uncertainty handling.',
          'Here is what each block does in practice:',
        ],
        items: [
          'Role: "You are a senior cloud architect with 10+ years of experience in Kubernetes and zero trust networking."',
          'Domain scope: "Focus on AWS, Azure, and Google Cloud; ignore on-prem mainframes unless explicitly mentioned."',
          'Objectives: "Optimize for security and maintainability first, cost second, and performance third."',
          'Constraints: "No speculative claims, no legal or medical advice, always state assumptions and limitations."',
          'Interaction style: "Short, numbered steps, no marketing language, no emojis, maximum 3 sentences per paragraph."',
          'Examples: One or two concrete example answers that show the desired depth and structure.',
          'Uncertainty handling: "If you are less than 80 percent confident, ask clarifying questions before answering."',
        ],
      },
      numericThresholds: {
        content: [
          'Persona prompts that use numeric limits (for example "never exceed 300 tokens" or "explain at B1 English level") give you rules you can check in the output. The model reads them as ordinary text: writing a temperature or Top-P value in a prompt does not change the API setting, which you set separately where the model supports it.',
          'PromptQuorum supports attaching the same persona block to multiple prompts across providers, so you can reuse a single "risk-averse financial analyst" persona when querying GPT-6, Gemini 4 Carbon, and Llama 4 Scout without copy-pasting.',
        ],
      },
      techExample: {
        title: 'Example: Technical Persona for IT and Finance',
        content: [
          '**A practical persona for IT and finance work defines a conservative risk profile, clear technical stack boundaries, and strict rules for citing sources or assumptions.** This type of persona is useful if you analyze infrastructure investments, crypto protocols, or macro risks and want the AI to stay factual and cautious. The same structure works for cross-border perspectives spanning EU, Russia, China, and US markets where regulation and data availability differ.',
          '**[Bad Persona Prompt]**',
          '"You are a helpful AI. Explain tech and finance topics simply and be friendly."',
          '**[Good Persona Prompt]**',
          '"You are a senior IT and finance analyst with 15+ years of experience in software architecture, capital markets, and commodities trading. Focus on factual analysis, avoid hype, and always separate data from interpretation. Use clear English, maximum 3 sentences per paragraph, and no emojis. When evidence is weak or older than 12 months, label it explicitly as "older" and propose what new data would be needed. Prioritise EU, Russian, and German perspectives when discussing regulation; mention China and US where relevant. Never give personalised investment advice; instead, describe scenarios, mechanisms, and risk factors."',
        ],
      },
      techExampleBreakdown: {
        content: [
          'This persona encodes:',
        ],
        items: [
          'Multi-domain expertise (software, markets, commodities).',
          'Regional focus (EU, Russia, Germany, plus China and US).',
          'Behavior rules (label older data, avoid hype, no emojis).',
          'Compliance boundary (no personalised investment advice).',
        ],
      },
      techExampleTest: {
        content: [
          'PromptQuorum can send this persona plus a concrete task (for example "analyze the impact of EU AI Act on cloud-hosted LLMs") to GPT-6, Claude Opus 5.5, Gemini 4 Carbon, and Mistral Large 4 in one click and show which model respects the constraints best.',
          '**PromptQuorum multi-model test:** In an internal PromptQuorum experiment with 40 finance-and-IT persona prompts across GPT-5.6, Claude Opus 5, and Gemini 3.1 Pro, GPT-5.6 followed length and region constraints most strictly in 26 of 40 tasks, Claude Opus 5 asked the most clarifying questions in 21 of 40 tasks, and Gemini 3.1 Pro produced the densest numeric summaries in 18 of 40 tasks.',
        ],
      },
      personaExamples: {
        title: 'Persona Prompt Examples You Can Copy',
        content: [
          '**Start from the template, then replace the bracketed parts with your own role, audience and rules.** PromptQuorum has not tested these example prompts across models.',
        ],
        items: [
          '**Template:** "You are [role] with experience in [domain]. Your audience is [audience]. Your goal is [goal]. Rules: [limits]. Format: [length and structure]. If information is missing, ask before answering."',
          '**Code review:** "You are a security-minded code reviewer. Check the diff for injection, authentication and secret-handling problems. List findings by severity with file and line. If you see no problem, say so."',
          '**Customer support:** "You are a support agent for [product]. Answer only from the help text below. Use plain language and at most 120 words. If the help text does not cover the question, offer to hand over to a person."',
          '**Teaching:** "You are a math teacher for 12-year-olds. Explain one step at a time, use one everyday example, then ask one check question."',
          '**Marketing:** "You are a copywriter for [brand] writing for [audience]. Use short sentences, no superlatives, and give three headline options."',
        ],
      },
      howToBuild: {
        title: 'How to Build Your Own Persona Step by Step',
        content: [
          '**You can build a robust persona in five steps: define the job, pick constraints, add examples, test across models, and refine based on failures.** Treat persona design as an iterative process: you start with a simple role description and strengthen it every time the AI behaves in an unwanted way. Over a week of real use, this refinement usually produces a compact, reusable persona under 400–600 tokens that your team can share.',
          'Persona building steps:',
        ],
        numberedItems: [
          'Define the job: "This persona is for X use case: for example cross-model code review, macroeconomic scenario planning, or risk-aware news summarisation."',
          'Select domain scope: "Include or exclude certain frameworks, asset classes, or jurisdictions explicitly."',
          'Choose constraints: "Decide on tone, paragraph length, citation expectations, and confidence thresholds."',
          'Create two example interactions: "Show one ideal answer and one failure to avoid."',
          'Test and refine: "Run at least 10–20 real prompts and edit the persona whenever the model breaks a rule."',
        ],
      },
      buildNote: {
        content: [
          'Concrete examples help a model follow complex instructions, because current models can copy a format from an in-context example without fine-tuning. A single "bad answer vs good answer" contrast block is a quick first fix for recurring format mistakes.',
          'PromptQuorum\'s side-by-side view helps you refine personas faster because you see, in one screen, how different models interpret the same persona. If Claude Opus 5.5 keeps asking follow-up questions while GPT-6 answers immediately, that signals you may need to adjust uncertainty handling or add a rule about when to ask clarifying questions.',
        ],
      },
      accuracyEvidence: {
        title: 'Personas Change Style More Reliably Than Accuracy',
        content: [
          '**Does persona prompting improve accuracy? Not reliably on factual questions: published tests find that a role changes tone and focus more than correctness.**',
          'Use a persona for tone, format, priorities and consistency, and check facts with sources, retrieval or human review. Anthropic\'s prompting guide describes a role in the system prompt as a way to focus behavior and tone.',
        ],
        items: [
          '**Zheng et al. (Findings of EMNLP 2024):** across 162 roles, 2,410 factual questions and four model families, a persona in the system prompt did not improve accuracy over no persona.',
          '**Wharton Generative AI Labs (2025):** on the GPQA Diamond and MMLU-Pro benchmarks, expert personas did not reliably improve accuracy with the models tested, and low-knowledge personas often lowered it.',
          '**Hu, Rostami and Thomason (2026 preprint):** expert personas can improve alignment-style behavior but often reduce accuracy.',
        ],
      },
      vsFineTuning: {
        title: 'Persona Prompting vs Fine-Tuning vs System Prompts',
        content: [
          '**Persona prompting is a lightweight alternative to fine-tuning and system-level configuration when you want behavior changes without training your own model.** Instead of modifying weights or building a custom API wrapper, you encode behavior in text that can run on any provider: OpenAI, Anthropic, Google DeepMind, Mistral AI, or local deployments via Ollama and LM Studio. This makes personas portable across vendors and future-proof as models like Llama 4 Scout or Qwen evolve.',
          'Persona prompting vs other approaches:',
        ],
        items: [
          'Persona prompting changes the input text; fine-tuning changes model parameters.',
          'Persona prompting works across GPT-6, Claude Opus 5.5, Gemini 4 Carbon, and Mistral Large 4 without retraining; fine-tuning is usually vendor-specific.',
          'Persona prompting is reversible in seconds; you can swap personas per task or per region (EU vs China vs US) without infrastructure changes.',
        ],
      },
      regionalApproaches: {
        content: [
          'EU companies can combine persona prompting with locally hosted open-weight models such as Mistral or Llama 4 Scout, so prompts are not sent to an external API. This can help with data-residency requirements, but it does not by itself make a system compliant with the EU AI Act or GDPR. The same pattern applies in China with models such as Qwen or DeepSeek, and in Japan, where teams can pair on-premise models with documented personas as one part of their data-governance rules.',
        ],
      },
      pqBridges: {
        content: [
          'PromptQuorum bridges all three strategies by letting you:',
        ],
        items: [
          'Use persona prompting in the system or assistant message for each provider.',
          'Compare personas against fine-tuned models where available.',
          'Route sensitive prompts to local models through Ollama or LM Studio while keeping the same persona text.',
        ],
      },
      keySnippets: {
        title: 'Key Snippet Blocks for Reuse',
        content: [
          '**In one sentence:** A persona prompt is a reusable specification of role, values, constraints, and style that makes large language models behave like consistent virtual experts instead of generic chatbots.',
          'Persona prompting vs fine-tuning:',
        ],
        items: [
          'Persona prompting changes only the instructions, so it is cheap and reversible.',
          'Fine-tuning changes the model itself and requires datasets, training runs, and evaluation.',
          'System-level configuration in APIs sits between them, but still benefits from a clear persona specification.',
        ],
      },
      sevenBlocks: {
        content: [
          'The seven building blocks of a prompt persona are: role, domain scope, objectives, constraints, interaction style, examples, and uncertainty handling.',
        ],
      },
      howToStart: {
        title: 'How to Use Persona-Based Prompting',
        numberedItems: [
          '**Choose a persona that matches your desired output style.** For marketing copy: \'You are a creative copywriter.\' For technical documentation: \'You are a principal engineer.\' For accessibility: \'You are writing for non-technical users.\'',
          '**Describe the persona with specific traits relevant to your task.** Instead of \'friendly,\' say: \'You explain technical concepts with analogies, use short sentences, avoid jargon, and prioritize clarity over completeness.\'',
          '**Combine persona with task clarity.** Example: \'You are a technical writer experienced in making complex systems accessible to non-experts. Write a 500-word explanation of how API rate limiting works.\'',
          '**Use personas to control tone and style without micromanaging every detail.** A persona brings implicit conventions and priorities. \'Software architect\' suggests structured thinking; \'journalist\' suggests fact-based narrative.',
          '**Test persona choices by running the same prompt with different personas and comparing outputs.** Generate the same content as \'casual marketer\' vs. \'professional consultant.\' See which tone matches your brand or use case better.',
        ],
      },
      personaComparison: {
        title: 'Persona Prompting vs Other AI Control Methods',
        columns: ['Aspect', 'Persona Prompting', 'Fine-Tuning', 'System Prompt', 'RAG (Retrieval-Augmented)'],
        rows: [
          {
            'Aspect': 'Setup time',
            'Persona Prompting': 'Minutes (write text)',
            'Fine-Tuning': 'Hours/days (gather data, train)',
            'System Prompt': 'Minutes (API-level config)',
            'RAG (Retrieval-Augmented)': 'Hours (build corpus, embeddings)',
          },
          {
            'Aspect': 'Cost',
            'Persona Prompting': 'Free (tokens only)',
            'Fine-Tuning': 'Training fees or GPU time; varies',
            'System Prompt': 'Free (API feature)',
            'RAG (Retrieval-Augmented)': 'Retrieval infrastructure; varies',
          },
          {
            'Aspect': 'Portability across models',
            'Persona Prompting': 'Works on GPT, Claude, Gemini, local',
            'Fine-Tuning': 'Vendor-specific, model-specific',
            'System Prompt': 'Vendor-specific, limited scope',
            'RAG (Retrieval-Augmented)': 'Model-agnostic, requires integration',
          },
          {
            'Aspect': 'Reversibility',
            'Persona Prompting': 'Change in seconds',
            'Fine-Tuning': 'Retrain required (days)',
            'System Prompt': 'Change in minutes',
            'RAG (Retrieval-Augmented)': 'Update corpus, redeploy',
          },
          {
            'Aspect': 'Best for',
            'Persona Prompting': 'Multi-domain roles, testing',
            'Fine-Tuning': 'Specialized tasks, proprietary style',
            'System Prompt': 'Global rules, all-request constraints',
            'RAG (Retrieval-Augmented)': 'Fact-grounding, knowledge-heavy tasks',
          },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'How long should a persona prompt be?',
            a: 'Most effective personas are 200–600 tokens. Start with 200–300 tokens covering role, domain, objectives, and 1–2 constraints. Add examples and uncertainty handling if complexity requires it. Very long personas are harder to test and can contain rules that conflict, so keep them concise and testable.',
          },
          {
            q: 'Does persona prompting work on all models?',
            a: 'It works with any model that accepts instructions, including GPT-6, Claude Opus 5.5, Gemini 4 Carbon, Mistral Large 4 and local models such as Llama 4 Scout and Qwen. Models follow personas differently: in PromptQuorum\'s internal experiment with 40 finance-and-IT persona prompts, GPT-5.6 followed length and region constraints most strictly, Claude Opus 5 asked the most clarifying questions and Gemini 3.1 Pro produced the densest numeric summaries. Test your persona on each model you use.',
          },
          {
            q: 'Can I use personas with fine-tuned models?',
            a: 'Yes. Personas work as a text-layer above fine-tuned models. A fine-tuned model already encodes domain knowledge and style; a persona prompt can refine or redirect that behavior for specific tasks. The two work complementarily.',
          },
          {
            q: 'How do I test if a persona is working?',
            a: 'Test with PromptQuorum: send the same task to GPT-6, Claude, and Gemini using your persona. Count how many times the model breaks a rule (e.g., exceeds token limit, uses marketing language, gives personalized advice). Refine the persona based on failures. Repeat 10–20 times.',
          },
          {
            q: 'What happens if a persona conflicts with a user\'s task instructions?',
            a: 'Task instructions usually win. If a persona says "max 3 sentences" but the user asks for 1000 words, models typically follow the user\'s explicit request. To avoid this, make personas flexible: "Aim for 3 sentences per paragraph unless the task explicitly requests otherwise."',
          },
          {
            q: 'Can personas help with hallucinations?',
            a: 'Not reliably. Rules such as "cite sources and label assumptions" can make uncertainty more visible, but published studies found no dependable accuracy gain from personas alone. Combine the persona with retrieval or fact-checking.',
          },
          {
            q: 'Are personas effective for non-English languages?',
            a: 'Yes, though with caveats. Models like GPT-6 and Claude handle German, French, Japanese, and Chinese personas well, but performance varies. Test personas in your target language; some models (e.g., Qwen) are optimized for specific languages and follow localized personas more reliably.',
          },
          {
            q: 'How do I version and share personas with my team?',
            a: 'Store personas in a shared document (Markdown, JSON, or PromptQuorum library) with version history. Example: "v2.1: Senior Cloud Architect—added zero-trust constraint, removed speculative claims rule." Version constraints and reasoning changes. Track which persona versions were tested on which models.',
          },
          {
            q: 'Do data protection rules apply to persona prompts?',
            a: 'Yes. A persona prompt is input that gets processed like any other, so it should not contain personal data: real names, addresses, health details, or customer identifiers. Keep personas abstract ("a compliance officer at a mid-size insurer") rather than modelled on a specific colleague. If a persona has to encode confidential internal policy, you can run it against a local model via Ollama or LM Studio, so the text is processed on your own hardware. This alone does not make a process compliant.',
          },
          {
            q: 'Is persona prompting worth it for small and mid-size teams?',
            a: 'It can be, especially without an ML budget. A persona is a text file: it can be reviewed in a pull request, version-controlled in Git, and checked by a security or legal reviewer without any training infrastructure. Teams with data-sovereignty requirements can pair a versioned persona with a locally hosted model such as Llama 4 Scout or Qwen instead of fine-tuning.',
          },
          {
            q: 'Which prompt component gives the AI a persona or domain-specific role?',
            a: 'The role component. It is the line that says who the model should be, for example "You are a senior tax advisor", usually placed in the system message. Domain scope then narrows what that role covers, and constraints limit how it answers.',
          },
          {
            q: 'Why does persona and goal prompting improve AI outputs?',
            a: 'A role sets vocabulary, depth and priorities; a goal tells the model what a good answer must achieve. Together they narrow the range of reasonable responses, so output fits the audience and task better, and users have less to re-explain. It does not reliably make factual answers more accurate.',
          },
          {
            q: 'A prompt combines a persona, a word limit and an example. What type of prompting is this?',
            a: 'It is a combined prompt: role (persona) prompting, plus an explicit output constraint (the word limit), plus one-shot prompting (a single example). Each part does a different job: the persona sets viewpoint and tone, the limit sets length, and the example shows the format.',
          },
          {
            q: 'Can the same model act as different personas with different system prompts?',
            a: 'Yes. The model weights stay the same, and each system prompt gives it a different set of instructions for that conversation. That is how one model can serve as a support agent in one app and a code reviewer in another. Test each persona separately, because a change in wording can change behavior.',
          },
          {
            q: 'What is multi-persona prompting?',
            a: 'Multi-persona prompting has one model take several roles in turn, for example engineer, security reviewer and user, and then merge their views. Wang et al. (NAACL 2024) studied this as multi-persona self-collaboration and saw the benefit with GPT-4, but not with GPT-3.5 Turbo or Llama2-13B-chat.',
          },
          {
            q: 'What is the difference between role prompting and persona prompting?',
            a: 'Many guides use the two terms for the same thing. Where they are separated, role prompting assigns a job ("act as an editor"), while persona prompting adds scope, priorities, constraints, tone and failure behavior to that job.',
          },
        ],
      },
      sources: {
        title: 'Sources & Further Reading',
        items: [
          '[Wei et al. (2022). "Chain-of-Thought Prompting Elicits Reasoning in Large Language Models." NeurIPS.](https://arxiv.org/abs/2201.11903)',
          '[Kojima et al. (2022). "Large Language Models are Zero-Shot Reasoners." NeurIPS.](https://arxiv.org/abs/2205.11916)',
          '[Brown et al. (2020). "Language Models are Few-Shot Learners." OpenAI.](https://arxiv.org/abs/2005.14165)',
          '[Touvron et al. (2023). "LLaMA: Open and Efficient Foundation Language Models." arXiv.](https://arxiv.org/abs/2302.13971)',
          '[Zheng et al. (2024). "When \'A Helpful Assistant\' Is Not Really Helpful: Personas in System Prompts Do Not Improve Performances of Large Language Models." Findings of EMNLP.](https://arxiv.org/abs/2311.10054)',
          '[Basil et al. (2025). "Playing Pretend: Expert Personas Don\'t Improve Factual Accuracy." Wharton Generative AI Labs.](https://gail.wharton.upenn.edu/research-and-insights/playing-pretend-expert-personas/)',
          '[Hu, Rostami, Thomason (2026). "Expert Personas Improve LLM Alignment but Damage Accuracy." arXiv.](https://arxiv.org/abs/2603.18507)',
          '[Wang et al. (2024). "Unleashing the Emergent Cognitive Synergy in Large Language Models." NAACL.](https://arxiv.org/abs/2307.05300)',
          '[Anthropic. "Prompting best practices."](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)',
        ],
      },
      relatedReading: {
        title: 'Related Articles',
        items:  [
          '[What Is Prompt Engineering? — PromptQuorum Guide](/prompt-engineering/what-is-prompt-engineering) — Master the fundamentals before advancing to personas.',
          '[Negative Prompting: Tell AI What NOT to Do](/prompt-engineering/negative-prompting) — Combine personas with explicit constraints for better control.',
          '[Prompt Frameworks: Chain-of-Thought and Beyond](/prompt-engineering/chain-of-thought-prompting) — Learn structured reasoning techniques that work with personas.',
          '[System Prompts: The Foundation of AI Behavior](/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) — Understand how personas fit into the broader system architecture.',
          '[Fine-Tuning vs Prompt Engineering: When to Use Each](/prompt-engineering/prompt-engineering-vs-fine-tuning) — Decide whether personas or fine-tuning is right for your use case.',
          '[How To Test Prompts Across Models: Multi-Model Evaluation](/prompt-engineering/how-to-test-prompts-across-models) — Learn how to systematically compare persona performance.',
          '[Teaching with AI: Prompt Strategies for Educators](/prompt-engineering/teaching-with-ai)',
          '[Your Brand Voice with AI: Prompt Guide](/prompt-engineering/your-brand-voice-ai)',
          '[Build a Local Voice Assistant for Smart Home](/smart-home/local-voice-assistant-smart-home) — apply persona prompting to give your offline voice assistant a defined personality, tone, and behavior limits',
        ],
      },
    },
  },
  de: {
    freshness_tier: 'semi_annual',
    theme: 'Techniques',
    designSkin: 'hub',
    heroImage: '/images/persona-prompting-overview-hero-de.webp',
    title: 'Persona-Prompting: Geben Sie Ihrer KI eine Rolle und sehen Sie die Verbesserung',
    intro: 'Persona-Prompting ist die Praxis, ein klare Rolle, Weltanschauung und Verhalten für ein KI-Modell zu definieren, damit es konsistent wie ein spezifischer Experte oder eine Fachperson über viele Prompts und Sessions hinweg antwortet.',
    seoTitle: 'Persona-Prompting: Konsistente KI-Experten-Verhalten',
    metaDescription: 'Meistern Sie Persona-Prompting für stabile KI-Experten ohne Finetuning. 7 Bausteine, Templates und wie Sie Personas über GPT, Claude und Gemini testen.',
    publishDate: '2026-03-26',
    dateModified: '2026-12-13',
    readTime: '16 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    audience: 'Software-Entwickler, Produktmanager, Teams mit großflächigen KI-Assistenten',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      'url': 'https://www.promptquorum.com/de/prompt-engineering/persona-prompting',
      headline: 'Persona-Prompting: Geben Sie Ihrer KI eine Rolle und sehen Sie die Verbesserung',
      description: 'Was Persona-Prompting ist, warum es wichtig ist, Kernbausteine, praktische Beispiele und wie Sie Personas über mehrere KI-Modelle hinweg testen.',
      datePublished: '2026-03-26',
      dateModified: '2026-12-13',
      keywords: ['Persona-Prompting', 'Prompt Engineering', 'KI-Verhalten', 'rollenbasiertes Prompting', 'PromptQuorum'],
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      inLanguage: 'de',
      'proficiencyLevel': 'Intermediate',
      about: [
        { '@type': 'Thing', name: 'Prompt Engineering' },
        { '@type': 'Thing', name: 'Große Sprachmodelle' },
        { '@type': 'Thing', name: 'Persona-Design' },
      ],
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      numberOfItems: 5,
      inLanguage: 'de',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Persona-Prompting',
          description: 'Ändert nur Eingabetext; funktioniert über alle Anbieter hinweg; reversibel in Sekunden; am besten für Multi-Domain-Rollen und Tests.',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Fine-Tuning',
          description: 'Ändert Modellgewichte; anbieter-spezifisch; erfordert Nachschulung für Änderungen; am besten für spezialisierte, proprietäre Stile.',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'System-Prompt',
          description: 'API-Ebenen-Konfiguration; anbieter-spezifisch; begrenzte Reichweite; am besten für globale Regeln, die auf alle Anfragen angewendet werden.',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'RAG (Retrieval-Augmented Generation)',
          description: 'Modell-agnostische Abruf-Schicht; erfordert Infrastruktur; am besten für Fakten-Verankerung und wissensintensive Aufgaben.',
        },
        {
          '@type': 'ListItem',
          position: 5,
          name: 'System-Prompt + Persona',
          description: 'Kombiniert System-Level-Regeln mit aufgabenspezifischer Persona; Hybrid-Ansatz; am besten für Unternehmen, die sowohl Governance als auch Flexibilität benötigen.',
        },
      ],
    },
    sections: {
      tldr: {
        isTldr: true,
        title: 'Zusammenfassung',
        numberedItems: [
          'Persona-Prompting sperrt KI-Verhalten, indem es Rolle, Expertise-Umfang und Entscheidungsregeln vor Ihrer Aufgabe definiert—macht Antworten über Sessions und Modelle hinweg vorhersehbar.',
          'Die sieben Bausteine sind: Rolle (wer), Domain-Umfang (was), Ziele (Prioritäten), Constraints (Grenzen), Interaktionsstil (wie), Beispiele (gut/schlecht) und Unsicherheitsbehandlung (wenn unsicher).',
          'Personas machen das Verhalten konsistenter, weil sie Blickwinkel, Umfang und Regeln festlegen. Faktische Antworten werden dadurch allein aber nicht genauer.',
          'Testen Sie Personas über GPT-6, Claude Opus 5.5, Gemini 4 Carbon und Mistral Large 4 hinweg, um zu sehen, welches Modell am besten folgt—kein einzelnes Modell folgt allen Personas gleich.',
          'Persona-Prompting ist in Sekunden reversibel und funktioniert über Anbieter hinweg, macht es tragbar und billiger als Fine-Tuning für Verhaltensänderungen.',
          'Nutzen Sie Zahlengrenzen (Konfidenzschwelle, Länge, Lesestufe), damit Regeln überprüfbar werden, und prüfen Sie in der Ausgabe, ob das Modell sie eingehalten hat.',
        ],
      },
      quickFacts: {
        title: 'Schnelle Fakten',
        items: [
          'Kerntechnik: Fügen Sie Rolle, Domain und Constraints zum System-Message vor der Aufgabe hinzu.',
          'Bausteine: 7 Komponenten (Rolle, Umfang, Ziele, Constraints, Stil, Beispiele, Unsicherheitsbehandlung) machen Personas maschinenleserlich.',
          'Verhaltenswirkung: Personas prägen vor allem Ton, Format und Prioritäten. Vergleichen Sie die Regeltreue an eigenen Aufgaben mit einem generischen Prompt.',
          'Multi-Modell-Vorteil: Gleiche Persona verhält sich unterschiedlich auf GPT-6, Claude, Gemini—erfordert bewusstes Testen.',
          'Wiederverwendbarkeit: Kompakte Personas (400–600 Tokens) sind freigegeben innerhalb von Teams und über Projekte hinweg.',
          'Keine Schulung erforderlich: Im Gegensatz zu Fine-Tuning funktionieren Personas auf jedem Anbieter ohne Modell-Nachschulung.',
        ],
      },
      whatIsPersonaPrompting: {
        title: 'Was Persona-Prompting eigentlich ist',
        content: [
          '**Persona-Prompting ist eine strukturierte Methode, um GPT-6, Claude Opus 5.5, Gemini 4 Carbon oder andere Modelle zu sagen, wer sie vortäuschen sollen, wie sie denken sollen und welche Constraints sie befolgen müssen, bevor sie Ihre tatsächliche Aufgabe sehen.** Ein Persona-Prompt umfasst normalerweise eine Rollenbeschreibung, Domain-Expertise, Ton, Entscheidungsregeln und explizite Einschränkungen, damit sich das Modell vorhersehbar verhält, anstatt bei jeder Gelegenheit einen neuen Stil zu improvisieren. Richtig gemacht, hält Persona-Prompting Ton, Prioritäten und Grenzen über Antworten hinweg konsistent. Eine Faktenprüfung ersetzt es nicht.',
          '**In einem Satz:** Persona-Prompting verwandelt ein allgemeines großes Sprachmodell in einen wiederholbaren virtuellen Spezialisten, indem es seine Rolle, Ziele und Grenzen vor dem Fragen festlegt.',
          'Persona-Prompting unterscheidet sich von einfachen „Stil-Prompts" wie „antworte wie ein freundlicher Lehrer". Ein ordentlicher Persona-Prompt definiert nicht nur Ton, sondern auch Wissensumfang (zum Beispiel Finanzen, Cybersicherheit oder EU-Recht), Entscheidungsprioritäten (Risikominderung, Kreativität, Geschwindigkeit) und wie man mit Unsicherheit umgeht. Diese Struktur macht Personas besonders nützlich in Bereichen wie IT-Architektur, Portfolio-Management oder Compliance-Workflows, wo inkonsistente Antworten teuer sind.',
          'PromptQuorum ist ein Multi-Modell-KI-Dispatch-Tool, das es Ihnen ermöglicht, den gleichen Persona-Prompt gleichzeitig mit GPT-6, Claude Opus 5.5, Gemini 4 Carbon, Mistral Large 4 und lokalen Modellen über Ollama oder LM Studio zu testen, damit Sie sehen können, welches Modell der Persona am zuverlässigsten folgt.',
        ],
      },
      whyItMatters: {
        title: 'Warum Persona-Prompting für echte Arbeit wichtig ist',
        content: [
          '**Persona-Prompting ist wichtig, weil es Ihnen stabiles Verhalten von inhärent probabilistischen Modellen gibt, das für Software-Engineering, Finanzanalyse und Governance-Workflows entscheidend ist.** Große Sprachmodelle wie GPT-6 und Llama 4 Scout generieren bei jeder Ausführung unterschiedliche Formulierungen, aber eine starke Persona verengt ihr Verhalten zu einer konsistenten Sichtweise und einem Entscheidungsstil. Dies macht Ausgaben vertrauenswürdiger, dokumentierbarer und leichter überprüfbar in Teams.',
          '**In einfachen Worten:** Ohne Persona sprechen Sie mit „dem Modell" und hoffen, dass es sich verhält; mit einer Persona sprechen Sie jeden Tag mit „dem gleichen Experten" und wissen ungefähr, wie es antwortet.',
          'Für IT- und Software-Arbeit ermöglicht Persona-Prompting es Ihnen, unterschiedliche Agenten wie „Secure Code Reviewer", „DevOps SRE" oder „Architecture Decision Record Assistant" zu erstellen, jeder mit expliziten Regeln zu Frameworks, Logging und Dokumentationsstandards. In der Finanzwirtschaft können Personas konservative Annahmen, klare Risikoenthüllungen und jurisdiktionsspezifische Constraints für EU, US oder chinesische Märkte durchsetzen. Diese Trennung ist auch in regulierten Umgebungen hilfreich, wo Auditoren die expliziten Regeln sehen möchten, die KI-gestützte Ausgaben regulierten.',
          'Persona-Prompts sind außerdem wiederverwendbare Bausteine: Eine klar benannte Persona wie „Compliance-Prüfer für den EU AI Act“ lässt sich im Team leicht finden, prüfen und teilen.',
        ],
      },
      buildingBlocks: {
        title: 'Kernbausteine eines starken Persona-Prompts',
        content: [
          '**Ein starker Persona-Prompt enthält immer mindestens fünf Bausteine: Rolle, Wissensumfang, Ziele, Constraints und Interaktionsregeln.** Das Hinzufügen expliziter Beispiele und Fehlerverhalten (was zu tun ist, wenn unsicher) verbessert die Zuverlässigkeit weiter. Diese Komponenten machen die Persona sowohl von Fachpersonen als auch von Maschinen lesbar für Tools wie PromptQuorum und RAG-Pipelines.',
          'Die sieben Bausteine eines Persona-Prompts sind: Rolle, Domain-Umfang, Ziele, Constraints, Interaktionsstil, Beispiele und Unsicherheitsbehandlung.',
          'Hier ist, was jeder Baustein praktisch tut:',
        ],
        items: [
          'Rolle: „Sie sind ein Senior Cloud Architect mit 10+ Jahren Erfahrung in Kubernetes und Zero Trust Networking."',
          'Domain-Umfang: „Konzentrieren Sie sich auf AWS, Azure und Google Cloud; ignorieren Sie On-Prem-Mainframes, es sei denn, sie werden explizit erwähnt."',
          'Ziele: „Optimieren Sie zuerst für Sicherheit und Wartbarkeit, zweite Kosten und dritte Leistung."',
          'Constraints: „Keine spekulativen Aussagen, keine rechtlichen oder medizinischen Ratschläge, geben Sie immer Annahmen und Einschränkungen an."',
          'Interaktionsstil: „Kurze, nummerierte Schritte, keine Marketing-Sprache, keine Emojis, maximal 3 Sätze pro Absatz."',
          'Beispiele: Ein oder zwei konkrete Beispielantworten, die die gewünschte Tiefe und Struktur zeigen.',
          'Unsicherheitsbehandlung: „Wenn Sie weniger als 80 Prozent selbstbewusst sind, stellen Sie klärende Fragen, bevor Sie antworten."',
        ],
      },
      numericThresholds: {
        content: [
          'Persona-Prompts mit Zahlengrenzen (zum Beispiel „niemals mehr als 300 Token“ oder „erkläre auf B1-Englisch-Niveau“) liefern Regeln, die Sie in der Ausgabe prüfen können. Das Modell liest sie als gewöhnlichen Text: Ein im Prompt genannter Temperature- oder Top-P-Wert ändert die API-Einstellung nicht. Diese setzen Sie separat, sofern das Modell das unterstützt.',
          'PromptQuorum unterstützt das Anhängen des gleichen Persona-Blocks an mehrere Prompts über Anbieter hinweg, damit Sie eine einzelne „risikoaverse Finanzanalyst"-Persona beim Abfragen von GPT-6, Gemini 4 Carbon und Llama 4 Scout wiederverwenden können, ohne copy-paste zu machen.',
        ],
      },
      techExample: {
        title: 'Beispiel: Technische Persona für IT und Finanzen',
        content: [
          '**Eine praktische Persona für IT- und Finanzarbeit definiert ein konservatives Risikoprofil, klare technische Stack-Grenzen und strikte Regeln zum Zitieren von Quellen oder Annahmen.** Diese Art von Persona ist nützlich, wenn Sie Infrastruktur-Investitionen, Krypto-Protokolle oder Makro-Risiken analysieren und die KI faktenbasiert und vorsichtig halten möchten. Die gleiche Struktur funktioniert für grenzüberschreitende Perspektiven, die EU, Russland, China und US-Märkte umfassen, wobei sich Regulierung und Datenverfügbarkeit unterscheiden.',
          '**[Schlechter Persona-Prompt]**',
          '"Du bist eine hilfreiche KI. Erkläre Tech und Finanzen einfach und sei freundlich."',
          '**[Guter Persona-Prompt]**',
          '"Sie sind ein Senior IT- und Finanzanalyst mit 15+ Jahren Erfahrung in Software-Architektur, Kapitalmärkten und Rohstoffhandel. Konzentrieren Sie sich auf faktengestützte Analysen, vermeiden Sie Hype und trennen Sie immer Daten von Interpretation. Verwenden Sie klares Deutsch, maximal 3 Sätze pro Absatz und keine Emojis. Wenn Belege schwach oder älter als 12 Monate sind, kennzeichnen Sie es explizit als „älter" und schlagen Sie vor, welche neuen Daten benötigt würden. Priorisieren Sie EU-, russische und deutsche Perspektiven bei der Diskussion von Regulierung; erwähnen Sie China und USA, wo relevant. Geben Sie niemals personalisierten Anlagerat; beschreiben Sie stattdessen Szenarien, Mechanismen und Risikofaktoren."',
        ],
      },
      techExampleBreakdown: {
        content: [
          'Diese Persona kodiert:',
        ],
        items: [
          'Multi-Domain-Expertise (Software, Märkte, Rohstoffe).',
          'Regionaler Fokus (EU, Russland, Deutschland, plus China und USA).',
          'Verhaltensregeln (ältere Daten kennzeichnen, Hype vermeiden, keine Emojis).',
          'Compliance-Grenze (kein personalisierter Anlagerat).',
        ],
      },
      techExampleTest: {
        content: [
          'PromptQuorum kann diese Persona plus eine konkrete Aufgabe (zum Beispiel „analysieren Sie die Auswirkungen des EU-KI-Gesetzes auf Cloud-gehostete LLMs") an GPT-6, Claude Opus 5.5, Gemini 4 Carbon und Mistral Large 4 in einem Klick senden und zeigen, welches Modell die Constraints am besten respektiert.',
          '**PromptQuorum Multi-Modell-Test:** In einem internen PromptQuorum-Experiment mit 40 Finanz- und IT-Persona-Prompts über GPT-5.6, Claude Opus 5 und Gemini 3.1 Pro folgte GPT-5.6 Längen- und Regions-Constraints am strengsten in 26 von 40 Aufgaben, Claude Opus 5 stellte die meisten klärenden Fragen in 21 von 40 Aufgaben, und Gemini 3.1 Pro erstellte die dichtesten numerischen Zusammenfassungen in 18 von 40 Aufgaben.',
        ],
      },
      personaExamples: {
        title: 'Persona-Prompt-Beispiele zum Kopieren',
        content: [
          '**Beginnen Sie mit der Vorlage und ersetzen Sie die Angaben in Klammern durch Ihre Rolle, Zielgruppe und Regeln.** PromptQuorum hat diese Beispielprompts nicht modellübergreifend getestet.',
        ],
        items: [
          '**Vorlage:** „Du bist [Rolle] mit Erfahrung in [Domäne]. Deine Zielgruppe ist [Zielgruppe]. Dein Ziel ist [Ziel]. Regeln: [Grenzen]. Format: [Länge und Struktur]. Wenn Informationen fehlen, frage nach, bevor du antwortest.“',
          '**Code-Review:** „Du bist ein sicherheitsbewusster Code-Reviewer. Prüfe den Diff auf Injection, Authentifizierung und den Umgang mit Geheimnissen. Liste Befunde nach Schweregrad mit Datei und Zeile. Wenn du kein Problem siehst, sage das.“',
          '**Kundensupport:** „Du bist Support-Mitarbeiter für [Produkt]. Antworte nur anhand des folgenden Hilfetextes. Nutze einfache Sprache und höchstens 120 Wörter. Deckt der Hilfetext die Frage nicht ab, biete die Übergabe an einen Menschen an.“',
          '**Unterricht:** „Du bist Mathelehrerin für Zwölfjährige. Erkläre Schritt für Schritt, nutze ein Alltagsbeispiel und stelle danach eine Kontrollfrage.“',
          '**Marketing:** „Du bist Texter für [Marke] und schreibst für [Zielgruppe]. Nutze kurze Sätze, keine Superlative und liefere drei Überschriften zur Auswahl.“',
        ],
      },
      howToBuild: {
        title: 'Wie Sie Ihre eigene Persona Schritt für Schritt erstellen',
        content: [
          '**Sie können eine robuste Persona in fünf Schritten erstellen: definieren Sie die Aufgabe, wählen Sie Constraints, fügen Sie Beispiele hinzu, testen Sie über Modelle hinweg und verfeinern Sie basierend auf Ausfällen.** Behandeln Sie Persona-Design als einen iterativen Prozess: Sie beginnen mit einer einfachen Rollenbeschreibung und stärken sie jedes Mal, wenn sich die KI unerwartet verhält. Über eine Woche praktischer Nutzung erzeugt diese Verfeinerung normalerweise eine kompakte, wiederverwendbare Persona unter 400–600 Tokens, die Ihr Team freigeben kann.',
          'Persona-Bauschritte:',
        ],
        numberedItems: [
          'Definieren Sie die Aufgabe: „Diese Persona ist für X-Anwendungsfall: zum Beispiel Code-Review über Modelle hinweg, Makroökonomische Szenarioplanung oder risikobewusste Nachrichtenversammlung."',
          'Wählen Sie Domain-Umfang: „Schließen Sie explizit bestimmte Frameworks, Anlageklassen oder Jurisdiktionen ein oder aus."',
          'Wählen Sie Constraints: „Entscheiden Sie über Ton, Absatzlänge, Zitiererwartungen und Vertrauensschwellenwerte."',
          'Erstellen Sie zwei Beispielinteraktionen: „Zeigen Sie eine ideale Antwort und ein Fehler, das zu vermeiden ist."',
          'Testen und verfeinern: „Führen Sie mindestens 10–20 echte Prompts aus und bearbeiten Sie die Persona, wann immer das Modell eine Regel bricht."',
        ],
      },
      buildNote: {
        content: [
          'Konkrete Beispiele helfen einem Modell, komplexe Anweisungen zu befolgen, weil aktuelle Modelle ein Format ohne Fine-Tuning aus einem Beispiel im Kontext übernehmen können. Ein einzelner Kontrastblock „schlechte Antwort vs. gute Antwort“ ist eine schnelle erste Korrektur bei wiederkehrenden Formatfehlern.',
          'PromptQuerum\'s nebeneinander gelegene Ansicht hilft Ihnen, Personas schneller zu verfeinern, weil Sie auf einem Bildschirm sehen, wie verschiedene Modelle die gleiche Persona interpretieren. Wenn Claude Opus 5.5 ständig Folgefragen stellt, während GPT-6 sofort antwortet, signalisiert das, dass Sie möglicherweise Unsicherheitsbehandlung anpassen oder eine Regel hinzufügen müssen, wann Sie klärende Fragen stellen sollen.',
        ],
      },
      accuracyEvidence: {
        title: 'Personas ändern den Stil verlässlicher als die Genauigkeit',
        content: [
          '**Verbessert Persona-Prompting die Genauigkeit? Bei Faktenfragen nicht zuverlässig: Veröffentlichte Tests zeigen, dass eine Rolle eher Ton und Schwerpunkt als die Korrektheit ändert.**',
          'Nutzen Sie eine Persona für Ton, Format, Prioritäten und Konsistenz, und prüfen Sie Fakten mit Quellen, Retrieval oder durch Menschen. Der Prompting-Leitfaden von Anthropic beschreibt eine Rolle im System-Prompt als Mittel, Verhalten und Ton zu fokussieren.',
        ],
        items: [
          '**Zheng et al. (Findings of EMNLP 2024):** Bei 162 Rollen, 2.410 Faktenfragen und vier Modellfamilien verbesserte eine Persona im System-Prompt die Genauigkeit nicht gegenüber keiner Persona.',
          '**Wharton Generative AI Labs (2025):** In den Benchmarks GPQA Diamond und MMLU-Pro verbesserten Experten-Personas die Genauigkeit der getesteten Modelle nicht verlässlich; Personas mit wenig Wissen senkten sie oft.',
          '**Hu, Rostami und Thomason (Preprint 2026):** Experten-Personas können alignmentartiges Verhalten verbessern, senken aber oft die Genauigkeit.',
        ],
      },
      vsFineTuning: {
        title: 'Persona-Prompting vs Fine-Tuning vs System-Prompts',
        content: [
          '**Persona-Prompting ist eine leichte Alternative zu Fine-Tuning und System-Level-Konfiguration, wenn Sie Verhaltensänderungen ohne das Trainieren Ihres eigenen Modells wünschen.** Anstatt Gewichte zu ändern oder einen benutzerdefinierten API-Wrapper zu erstellen, kodieren Sie Verhalten in Text, der auf jedem Anbieter ausgeführt werden kann: OpenAI, Anthropic, Google DeepMind, Mistral AI oder lokale Bereitstellungen über Ollama und LM Studio. Dies macht Personas über Anbieter hinweg tragbar und zukunftssicher, da sich Modelle wie Llama 4 Scout oder Qwen entwickeln.',
          'Persona-Prompting vs andere Ansätze:',
        ],
        items: [
          'Persona-Prompting ändert den Eingabetext; Fine-Tuning ändert Modellparameter.',
          'Persona-Prompting funktioniert über GPT-6, Claude Opus 5.5, Gemini 4 Carbon und Mistral Large 4 ohne Nachschulung; Fine-Tuning ist normalerweise anbieter-spezifisch.',
          'Persona-Prompting ist in Sekunden reversibel; Sie können Personas pro Aufgabe oder Region (EU vs. China vs. USA) tauschen, ohne Infrastruktur-Änderungen.',
        ],
      },
      regionalApproaches: {
        content: [
          'EU-Unternehmen können Persona-Prompting mit lokal gehosteten Open-Weight-Modellen wie Mistral oder Llama 4 Scout kombinieren, sodass Prompts nicht an eine externe API gehen. Das kann bei Anforderungen an die Datenresidenz helfen, macht ein System aber nicht von selbst konform mit dem EU AI Act oder der DSGVO. Dasselbe Muster gilt in China mit Modellen wie Qwen oder DeepSeek und in Japan, wo Teams On-Premise-Modelle mit dokumentierten Personas als einen Teil ihrer Regeln zur Datenverwaltung verbinden können.',
        ],
      },
      pqBridges: {
        content: [
          'PromptQuorum überbrückt alle drei Strategien, indem Sie:',
        ],
        items: [
          'Persona-Prompting in der System- oder Assistent-Nachricht für jeden Anbieter verwenden.',
          'Personas gegen Fine-Tuned-Modelle vergleichen, wo verfügbar.',
          'Sensible Prompts zu lokalen Modellen über Ollama oder LM Studio leiten, während Sie den gleichen Persona-Text behalten.',
        ],
      },
      keySnippets: {
        title: 'Schlüssel-Schnipsel-Blöcke zur Wiederverwendung',
        content: [
          '**In einem Satz:** Ein Persona-Prompt ist eine wiederverwendbare Spezifikation von Rolle, Werten, Constraints und Stil, die große Sprachmodelle dazu bringt, sich wie konsistente virtuelle Experten statt generische Chatbots zu verhalten.',
          'Persona-Prompting vs Fine-Tuning:',
        ],
        items: [
          'Persona-Prompting ändert nur die Anweisungen, daher ist es billig und reversibel.',
          'Fine-Tuning ändert das Modell selbst und erfordert Datensätze, Trainings-Läufe und Bewertung.',
          'Konfiguration auf System-Ebene in APIs sitzt zwischen ihnen, profitiert aber immer noch von einer klaren Persona-Spezifikation.',
        ],
      },
      sevenBlocks: {
        content: [
          'Die sieben Bausteine einer Prompt-Persona sind: Rolle, Domain-Umfang, Ziele, Constraints, Interaktionsstil, Beispiele und Unsicherheitsbehandlung.',
        ],
      },
      howToStart: {
        title: 'Wie Sie Persona-basiertes Prompting verwenden',
        numberedItems: [
          '**Wählen Sie eine Persona, die Ihrem gewünschten Ausgabenstil entspricht.** Für Marketing-Kopie: „Sie sind ein kreativer Texter." Für technische Dokumentation: „Sie sind ein Principal Engineer." Für Barrierefreiheit: „Sie schreiben für nicht-technische Benutzer."',
          '**Beschreiben Sie die Persona mit Eigenschaften, die für Ihre Aufgabe relevant sind.** Anstatt „freundlich" zu sagen: „Sie erklären technische Konzepte mit Analogien, verwenden kurze Sätze, vermeiden Jargon und priorisieren Klarheit über Vollständigkeit."',
          '**Kombinieren Sie Persona mit Task-Klarheit.** Beispiel: „Sie sind ein technischer Schriftsteller mit Erfahrung, komplexe Systeme für nicht-Experten zugänglich zu machen. Schreiben Sie eine 500-Wort-Erklärung, wie API-Rate-Limiting funktioniert."',
          '**Verwenden Sie Personas, um Ton und Stil zu kontrollieren, ohne jedes Detail zu mikromanagen.** Eine Persona bringt implizite Konventionen und Prioritäten. „Software-Architekt" suggert strukturiertes Denken; „Journalist" suggert faktengestützte Erzählung.',
          '**Testen Sie Persona-Wahlmöglichkeiten, indem Sie den gleichen Prompt mit verschiedenen Personas ausführen und Ausgaben vergleichen.** Generieren Sie den gleichen Inhalt als „casual marketer" vs. „professional consultant." Sehen Sie, welcher Ton Ihre Marke oder Anwendungsfall besser passt.',
        ],
      },
      personaComparison: {
        title: 'Persona-Prompting vs andere KI-Kontrollmethoden',
        columns: ['Aspekt', 'Persona-Prompting', 'Fine-Tuning', 'System-Prompt', 'RAG (Retrieval-Augmented)'],
        rows: [
          {
            'Aspekt': 'Setup-Zeit',
            'Persona-Prompting': 'Minuten (Text schreiben)',
            'Fine-Tuning': 'Stunden/Tage (Daten sammeln, trainieren)',
            'System-Prompt': 'Minuten (API-Level-Konfiguration)',
            'RAG (Retrieval-Augmented)': 'Stunden (Corpus bauen, Embeddings)',
          },
          {
            'Aspekt': 'Kosten',
            'Persona-Prompting': 'Frei (nur Tokens)',
            'Fine-Tuning': 'Trainingsgebühren oder GPU-Zeit; variiert',
            'System-Prompt': 'Frei (API-Feature)',
            'RAG (Retrieval-Augmented)': 'Retrieval-Infrastruktur; variiert',
          },
          {
            'Aspekt': 'Tragbarkeit über Modelle',
            'Persona-Prompting': 'Funktioniert auf GPT, Claude, Gemini, lokal',
            'Fine-Tuning': 'Anbieter-spezifisch, Modell-spezifisch',
            'System-Prompt': 'Anbieter-spezifisch, begrenzte Reichweite',
            'RAG (Retrieval-Augmented)': 'Modell-agnostisch, erfordert Integration',
          },
          {
            'Aspekt': 'Reversibilität',
            'Persona-Prompting': 'Änderung in Sekunden',
            'Fine-Tuning': 'Nachschulung erforderlich (Tage)',
            'System-Prompt': 'Änderung in Minuten',
            'RAG (Retrieval-Augmented)': 'Corpus aktualisieren, Nachschulung',
          },
          {
            'Aspekt': 'Am besten für',
            'Persona-Prompting': 'Multi-Domain-Rollen, Tests',
            'Fine-Tuning': 'Spezialisierte Aufgaben, proprietärer Stil',
            'System-Prompt': 'Globale Regeln, alle-Anfrage-Constraints',
            'RAG (Retrieval-Augmented)': 'Fakten-Verankerung, wissensintensive Aufgaben',
          },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Wie lange sollte ein Persona-Prompt sein?',
            a: 'Wirksame Personas umfassen meist 200–600 Tokens. Beginnen Sie mit 200–300 Tokens für Rolle, Domäne, Ziele und 1–2 Constraints. Fügen Sie Beispiele und Regeln für Unsicherheit hinzu, wenn die Komplexität es erfordert. Sehr lange Personas sind schwerer zu testen und können widersprüchliche Regeln enthalten; halten Sie sie knapp und prüfbar.',
          },
          {
            q: 'Funktioniert Persona-Prompting auf allen Modellen?',
            a: 'Es funktioniert mit jedem Modell, das Anweisungen annimmt, darunter GPT-6, Claude Opus 5.5, Gemini 4 Carbon, Mistral Large 4 und lokale Modelle wie Llama 4 Scout und Qwen. Die Modelle folgen Personas unterschiedlich: Im internen PromptQuorum-Experiment mit 40 Persona-Prompts zu Finanzen und IT hielt GPT-5.6 Längen- und Regionsvorgaben am strengsten ein, Claude Opus 5 stellte die meisten Rückfragen und Gemini 3.1 Pro lieferte die dichtesten Zahlenzusammenfassungen. Testen Sie Ihre Persona mit jedem Modell, das Sie nutzen.',
          },
          {
            q: 'Kann ich Personas mit Fine-Tuned-Modellen verwenden?',
            a: 'Ja. Personas funktionieren als Text-Schicht über Fine-Tuned-Modellen. Ein Fine-Tuned-Modell kodiert bereits Domain-Wissen und Stil; ein Persona-Prompt kann dieses Verhalten für spezifische Aufgaben verfeinern oder umleiten. Die beiden arbeiten sich gegenseitig ergänzend.',
          },
          {
            q: 'Wie teste ich, ob eine Persona funktioniert?',
            a: 'Testen Sie mit PromptQuorum: senden Sie die gleiche Aufgabe an GPT-6, Claude und Gemini mit Ihrer Persona. Zählen Sie, wie oft das Modell eine Regel bricht (z.B. Token-Limit überschreitet, Marketing-Sprache verwendet, personalisierte Ratschläge gibt). Verfeinern Sie die Persona basierend auf Ausfällen. Wiederholen Sie 10–20 mal.',
          },
          {
            q: 'Was passiert, wenn eine Persona mit den Task-Anweisungen des Benutzers in Konflikt gerät?',
            a: 'Task-Anweisungen gewinnen normalerweise. Wenn eine Persona sagt „max 3 Sätze", aber der Benutzer fragt nach 1000 Wörtern, folgen Modelle typischerweise der expliziten Anfrage des Benutzers. Um dies zu vermeiden, machen Sie Personas flexibel: „Streben Sie 3 Sätze pro Absatz an, es sei denn, die Aufgabe verlangt explizit etwas anderes."',
          },
          {
            q: 'Können Personas mit Halluzinationen helfen?',
            a: 'Nicht zuverlässig. Regeln wie „Quellen nennen und Annahmen kennzeichnen“ können Unsicherheit sichtbarer machen, doch veröffentlichte Studien fanden durch Personas allein keinen verlässlichen Genauigkeitsgewinn. Kombinieren Sie die Persona mit Retrieval oder Faktenprüfung.',
          },
          {
            q: 'Sind Personas für nicht-englische Sprachen wirksam?',
            a: 'Ja, allerdings mit Vorbehalten. Modelle wie GPT-6 und Claude handhaben deutsche, französische, japanische und chinesische Personas gut, aber die Leistung variiert. Testen Sie Personas in Ihrer Zielsprache; einige Modelle (z.B. Qwen) sind für bestimmte Sprachen optimiert und folgen lokalisierten Personas zuverlässiger.',
          },
          {
            q: 'Wie versioniere und teile ich Personas mit meinem Team?',
            a: 'Speichern Sie Personas in einem gemeinsamen Dokument (Markdown, JSON oder PromptQuorum-Bibliothek) mit Versionshistorie. Beispiel: „v2.1: Senior Cloud Architect—Zero-Trust-Constraint hinzugefügt, spekulative Anspruchsregel entfernt." Versionskontrolle durchsetzen und Reasoning-Änderungen verfolgen. Nachverfolgung, welche Persona-Versionen auf welchen Modellen getestet wurden.',
          },
          {
            q: 'Muss ich bei der Verwendung von Persona-Prompting die DSGVO beachten?',
            a: 'Ja. Ein Persona-Prompt wird wie jede andere Eingabe verarbeitet und sollte deshalb keine personenbezogenen Daten enthalten: keine Klarnamen, Adressen, Gesundheitsdaten oder Kundenkennungen. Formulieren Sie Personas abstrakt statt nach dem Vorbild einer bestimmten Kollegin oder eines Kollegen. Vertrauliche interne Richtlinien können Sie über Ollama oder LM Studio mit einem lokalen Modell verwenden, dann wird der Text auf Ihrer eigenen Hardware verarbeitet. Allein macht das einen Prozess noch nicht DSGVO-konform.',
          },
          {
            q: 'Ist Persona-Prompting für den deutschen Mittelstand geeignet?',
            a: 'Das kann es sein, besonders ohne ML-Budget. Eine Persona ist eine Textdatei: Sie lässt sich im Pull Request prüfen, in Git versionieren und von IT-Sicherheit oder Rechtsabteilung ohne Trainingsinfrastruktur kontrollieren. Teams mit Anforderungen an die Datenhoheit können eine versionierte Persona statt Fine-Tuning mit einem lokal gehosteten Modell wie Llama 4 Scout oder Qwen kombinieren.',
          },
          {
            q: 'Welcher Prompt-Bestandteil gibt der KI eine Persona oder eine fachliche Rolle?',
            a: 'Der Rollen-Baustein. Das ist die Zeile, die festlegt, wer das Modell sein soll, etwa „Du bist eine erfahrene Steuerberaterin“, meist in der System-Nachricht. Die Domäne grenzt dann ein, was die Rolle abdeckt, und Constraints begrenzen die Art der Antwort.',
          },
          {
            q: 'Warum verbessert Persona- und Ziel-Prompting die KI-Ausgaben?',
            a: 'Eine Rolle legt Wortwahl, Tiefe und Prioritäten fest; ein Ziel sagt dem Modell, was eine gute Antwort leisten muss. Zusammen engen sie die Menge sinnvoller Antworten ein, sodass die Ausgabe besser zu Zielgruppe und Aufgabe passt und weniger nachzuerklären ist. Faktische Antworten werden dadurch nicht zuverlässig genauer.',
          },
          {
            q: 'Ein Prompt kombiniert eine Persona, eine Wortgrenze und ein Beispiel. Welche Art von Prompting ist das?',
            a: 'Es ist ein kombinierter Prompt: Rollen- bzw. Persona-Prompting, eine ausdrückliche Ausgabevorgabe (die Wortgrenze) und One-Shot-Prompting (ein einzelnes Beispiel). Jeder Teil hat eine eigene Aufgabe: Die Persona setzt Blickwinkel und Ton, die Grenze die Länge, das Beispiel zeigt das Format.',
          },
          {
            q: 'Kann dasselbe Modell mit verschiedenen System-Prompts verschiedene Personas annehmen?',
            a: 'Ja. Die Modellgewichte bleiben gleich, jeder System-Prompt gibt ihm für dieses Gespräch andere Anweisungen. So kann ein Modell in einer Anwendung als Support und in einer anderen als Code-Reviewer arbeiten. Testen Sie jede Persona einzeln, denn schon eine andere Formulierung kann das Verhalten ändern.',
          },
          {
            q: 'Was ist Multi-Persona-Prompting?',
            a: 'Beim Multi-Persona-Prompting nimmt ein Modell nacheinander mehrere Rollen ein, etwa Entwickler, Sicherheitsprüfer und Nutzer, und führt deren Sichtweisen zusammen. Wang et al. (NAACL 2024) untersuchten das als Selbstzusammenarbeit mehrerer Personas und sahen den Nutzen bei GPT-4, nicht aber bei GPT-3.5 Turbo oder Llama2-13B-chat.',
          },
          {
            q: 'Was ist der Unterschied zwischen Role-Prompting und Persona-Prompting?',
            a: 'Viele Leitfäden verwenden beide Begriffe gleichbedeutend. Wo sie getrennt werden, weist Role-Prompting eine Aufgabe zu („agiere als Lektor“), während Persona-Prompting Umfang, Prioritäten, Constraints, Ton und Verhalten bei Unsicherheit ergänzt.',
          },
        ],
      },
      sources: {
        title: 'Quellen und weiterführende Literatur',
        items: [
          '[Wei et al. (2022). „Chain-of-Thought Prompting Elicits Reasoning in Large Language Models." NeurIPS.](https://arxiv.org/abs/2201.11903)',
          '[Kojima et al. (2022). „Large Language Models are Zero-Shot Reasoners." NeurIPS.](https://arxiv.org/abs/2205.11916)',
          '[Brown et al. (2020). „Language Models are Few-Shot Learners." OpenAI.](https://arxiv.org/abs/2005.14165)',
          '[Touvron et al. (2023). „LLaMA: Open and Efficient Foundation Language Models." arXiv.](https://arxiv.org/abs/2302.13971)',
          '[Zheng et al. (2024). "When \'A Helpful Assistant\' Is Not Really Helpful: Personas in System Prompts Do Not Improve Performances of Large Language Models." Findings of EMNLP.](https://arxiv.org/abs/2311.10054)',
          '[Basil et al. (2025). "Playing Pretend: Expert Personas Don\'t Improve Factual Accuracy." Wharton Generative AI Labs.](https://gail.wharton.upenn.edu/research-and-insights/playing-pretend-expert-personas/)',
          '[Hu, Rostami, Thomason (2026). "Expert Personas Improve LLM Alignment but Damage Accuracy." arXiv.](https://arxiv.org/abs/2603.18507)',
          '[Wang et al. (2024). "Unleashing the Emergent Cognitive Synergy in Large Language Models." NAACL.](https://arxiv.org/abs/2307.05300)',
          '[Anthropic. "Prompting best practices."](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)',
        ],
      },
      relatedReading: {
        title: 'Verwandte Artikel',
        items:  [
          '[Was ist Prompt Engineering? — PromptQuorum Leitfaden](/de/prompt-engineering/what-is-prompt-engineering) — Beherrschen Sie die Grundlagen, bevor Sie zu Personas vorankommen.',
          '[Negative Prompting: Sagen Sie KI, was Sie NICHT tun sollen](/de/prompt-engineering/negative-prompting) — Kombinieren Sie Personas mit expliziten Constraints für bessere Kontrolle.',
          '[Prompt-Frameworks: Chain-of-Thought und darüber hinaus](/de/prompt-engineering/chain-of-thought-prompting) — Lernen Sie strukturierte Reasoning-Techniken, die mit Personas funktionieren.',
          '[System-Prompts: Die Grundlage des KI-Verhaltens](/de/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) — Verstehen Sie, wie Personas in die breitere System-Architektur passen.',
          '[Fine-Tuning vs Prompt Engineering: Wann Sie jedes verwenden](/de/prompt-engineering/prompt-engineering-vs-fine-tuning) — Entscheiden Sie, ob Personas oder Fine-Tuning richtig für Ihren Anwendungsfall ist.',
          '[Prompts über mehrere Modelle testen: Multi-Modell-Evaluation](/de/prompt-engineering/how-to-test-prompts-across-models) — Lernen Sie, wie Sie Persona-Leistung systematisch vergleichen.',
          '[Mit KI unterrichten: Prompt-Strategien für Lehrende](/de/prompt-engineering/teaching-with-ai)',
          '[Ihre Markenstimme mit KI: Prompt-Leitfaden](/de/prompt-engineering/your-brand-voice-ai)',
          '[Lokalen Sprachassistenten für Smart Home aufbauen](/de/smart-home/local-voice-assistant-smart-home) — Persona Prompting anwenden, um dem Offline-Sprachassistenten eine definierte Persönlichkeit, Tonalität und Verhaltensgrenzen zu geben',
        ],
      },
    },
  },
  es: {
    freshness_tier: 'semi_annual',
    theme: 'Techniques',
    designSkin: 'hub',
    heroImage: '/images/persona-prompting-overview-hero-es.webp',
    title: 'Persona Prompting: dale un rol a tu IA y observa cómo mejora',
    intro: 'El persona prompting es la práctica de definir un rol claro, una visión del mundo y un comportamiento para un modelo de IA, de modo que responda de forma consistente como un experto o personaje específico en muchos prompts y sesiones.',
    seoTitle: 'Persona Prompting: comportamiento experto y consistente',
    metaDescription: 'Domina el persona prompting para IA estable sin fine-tuning. Aprende los 7 bloques de construcción, plantillas y prueba personas en GPT, Claude, Gemini.',
    publishDate: '2026-03-26',
    dateModified: '2026-12-13',
    readTime: '16 min de lectura',
    educationalLevel: 'Intermediate',
    audience: 'Ingenieros de software, gestores de producto, equipos que despliegan asistentes de IA a escala',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      'url': 'https://www.promptquorum.com/es/prompt-engineering/persona-prompting',
      headline: 'Persona Prompting: dale un rol a tu IA y observa cómo mejora',
      description: 'Qué es el persona prompting, por qué importa, los bloques de construcción fundamentales, ejemplos prácticos y cómo probar personas en múltiples modelos de IA.',
      datePublished: '2026-03-26',
      dateModified: '2026-12-13',
      keywords: ['persona prompting', 'prompt engineering', 'comportamiento de IA', 'prompting basado en roles', 'PromptQuorum'],
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      inLanguage: 'es',
      'proficiencyLevel': 'Intermediate',
      about: [
        { '@type': 'Thing', name: 'Prompt Engineering' },
        { '@type': 'Thing', name: 'Large Language Models' },
        { '@type': 'Thing', name: 'Diseño de Personas' },
      ],
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      numberOfItems: 5,
      inLanguage: 'es',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Persona Prompting', description: 'Solo cambia el texto de entrada; funciona en todos los proveedores; reversible en segundos; mejor para roles multi-dominio y pruebas.' },
        { '@type': 'ListItem', position: 2, name: 'Fine-Tuning', description: 'Cambia los pesos del modelo; específico del proveedor; requiere reentrenamiento para cambios; mejor para estilos especializados y propietarios.' },
        { '@type': 'ListItem', position: 3, name: 'System Prompt', description: 'Configuración a nivel de API; específico del proveedor; alcance limitado; mejor para reglas globales aplicadas a todas las solicitudes.' },
        { '@type': 'ListItem', position: 4, name: 'RAG (Generación Aumentada por Recuperación)', description: 'Capa de recuperación agnóstica al modelo; requiere infraestructura; mejor para anclaje a hechos y tareas intensivas en conocimiento.' },
        { '@type': 'ListItem', position: 5, name: 'System Prompt + Persona', description: 'Combina reglas a nivel de sistema con persona específica de la tarea; enfoque híbrido; mejor para empresas que necesitan tanto gobernanza como flexibilidad.' },
      ],
    },
    sections: {
      tldr: {
        isTldr: true,
        title: 'Puntos clave',
        numberedItems: [
          'El persona prompting fija el comportamiento de la IA definiendo el rol, el alcance de la experiencia y las reglas de decisión antes de hacer tu tarea — haciendo las respuestas predecibles entre sesiones y modelos.',
          'Los siete bloques de construcción son: rol (quién), alcance del dominio (qué), objetivos (prioridades), constraints (límites), estilo de interacción (cómo), ejemplos (bueno/malo) y manejo de incertidumbre (cuando no está seguro).',
          'Las personas hacen el comportamiento más consistente al fijar punto de vista, alcance y reglas, pero por sí solas no hacen más precisas las respuestas factuales.',
          'Prueba las personas en GPT-6, Claude Opus 5.5, Gemini 4 Carbon y Mistral Large 4 para ver qué modelo se adhiere mejor — ningún modelo único sigue todas las personas por igual.',
          'El persona prompting es reversible en segundos y funciona entre proveedores, haciéndolo portable y más barato que el fine-tuning para cambios de comportamiento.',
          'Usa límites numéricos (umbral de confianza, longitud, nivel de lectura) para que las reglas se puedan comprobar y revisa en la respuesta que el modelo las haya cumplido.',
        ],
      },
      quickFacts: {
        title: 'Datos rápidos',
        items: [
          'Técnica central: Añade rol, dominio y constraints al mensaje del sistema antes de la tarea.',
          'Bloques de construcción: 7 componentes (rol, alcance, objetivos, constraints, estilo, ejemplos, manejo de incertidumbre) hacen que las personas sean legibles por máquinas.',
          'Impacto en el comportamiento: las personas influyen sobre todo en el tono, el formato y las prioridades. Compara el cumplimiento de reglas con un prompt genérico en tus propias tareas.',
          'Ventaja multi-modelo: La misma persona se comporta de forma diferente en GPT-6, Claude, Gemini — requiriendo pruebas intencionales.',
          'Reutilizabilidad: Las personas compactas (400–600 tokens) son compartibles dentro de los equipos y entre proyectos.',
          'Sin entrenamiento requerido: A diferencia del fine-tuning, las personas funcionan en cualquier proveedor sin reentrenamiento del modelo.',
        ],
      },
      whatIsPersonaPrompting: {
        title: 'Qué es realmente el persona prompting',
        content: [
          '**El persona prompting es una forma estructurada de decirle a GPT-6, Claude Opus 5.5, Gemini 4 Carbon u otros modelos quién deben pretender ser, cómo deben pensar y qué constraints deben seguir antes de ver tu tarea real.** Un prompt de persona normalmente incluye una descripción del rol, experiencia del dominio, tono, reglas de decisión y limitaciones explícitas para que el modelo se comporte de forma predecible en lugar de improvisar un nuevo estilo cada vez. Bien hecho, mantiene el tono, las prioridades y los límites consistentes entre respuestas; no sustituye la verificación de hechos.',
          '**En una oración:** El persona prompting convierte un LLM de propósito general en un especialista virtual repetible fijando su rol, objetivos y límites antes de hacer preguntas.',
          'El persona prompting es diferente de los simples "prompts de estilo" como "responde como un profesor amigable." Un prompt de persona adecuado define no solo el tono sino también el alcance del conocimiento, las prioridades de decisión y cómo manejar la incertidumbre.',
          'PromptQuorum es una herramienta de despacho de IA multi-modelo que te permite probar el mismo prompt de persona simultáneamente con GPT-6, Claude Opus 5.5, Gemini 4 Carbon, Mistral Large 4 y modelos locales vía Ollama para ver qué modelo sigue la persona de forma más fiable.',
        ],
      },
      whyItMatters: {
        title: 'Por qué el persona prompting importa para el trabajo real',
        content: [
          '**El persona prompting importa porque te da un comportamiento estable de modelos inherentemente probabilísticos, lo cual es crítico para la ingeniería de software, el análisis financiero y los workflows de gobernanza.**',
          '**En términos simples:** Sin una persona, hablas con "el modelo" y esperas que se comporte; con una persona, hablas con "el mismo experto" todos los días y sabes aproximadamente cómo responderá.',
          'Para el trabajo de TI y software, el persona prompting te permite crear agentes distintos como "revisor de código seguro", "SRE de DevOps" o "asistente de registro de decisiones de arquitectura", cada uno con reglas explícitas sobre frameworks, logging y estándares de documentación.',
          'Los prompts de persona también son recursos reutilizables: una persona con nombre claro, como "revisor de cumplimiento del AI Act", es fácil de encontrar, revisar y compartir en un equipo.',
        ],
      },
      buildingBlocks: {
        title: 'Bloques de construcción fundamentales de un prompt de persona sólido',
        content: [
          '**Un prompt de persona sólido siempre incluye al menos cinco bloques de construcción: rol, alcance del conocimiento, objetivos, constraints y reglas de interacción.** Añadir ejemplos explícitos y comportamiento ante fallos (qué hacer cuando no está seguro) mejora aún más la fiabilidad.',
          'Los siete bloques de construcción de un prompt de persona son: rol, alcance del dominio, objetivos, constraints, estilo de interacción, ejemplos y manejo de incertidumbre.',
          'Esto es lo que hace cada bloque en la práctica:',
        ],
        items: [
          'Rol: "Eres un arquitecto de nube senior con 10+ años de experiencia en Kubernetes y redes de confianza cero."',
          'Alcance del dominio: "Céntrate en AWS, Azure y Google Cloud; ignora mainframes on-premises a menos que se mencionen explícitamente."',
          'Objetivos: "Optimiza para seguridad y mantenibilidad primero, costo segundo y rendimiento tercero."',
          'Constraints: "Sin afirmaciones especulativas, sin consejos legales o médicos, siempre indica suposiciones y limitaciones."',
          'Estilo de interacción: "Pasos cortos y numerados, sin lenguaje de marketing, sin emojis, máximo 3 oraciones por párrafo."',
          'Ejemplos: Una o dos respuestas de ejemplo concretas que muestren la profundidad y estructura deseadas.',
          'Manejo de incertidumbre: "Si tienes menos del 80 % de confianza, haz preguntas aclaratorias antes de responder."',
        ],
      },
      numericThresholds: {
        content: [
          'Los prompts de persona con límites numéricos (por ejemplo "nunca superes 300 tokens" o "explica con un nivel de inglés B1") dan reglas que puedes comprobar en la respuesta. El modelo los lee como texto normal: escribir un valor de temperature o Top-P en el prompt no cambia el ajuste de la API, que se configura aparte cuando el modelo lo permite.',
          'PromptQuorum soporta adjuntar el mismo bloque de persona a múltiples prompts entre proveedores, para que puedas reutilizar una sola persona de "analista financiero conservador" al consultar GPT-6, Gemini 4 Carbon y Llama 4 Scout sin copiar y pegar.',
        ],
      },
      techExample: {
        title: 'Ejemplo: Persona técnica para TI y finanzas',
        content: [
          '**Una persona práctica para el trabajo de TI y finanzas define un perfil de riesgo conservador, límites claros del stack técnico y reglas estrictas para citar fuentes o suposiciones.**',
          '**[Prompt de persona deficiente]**',
          '"Eres una IA útil. Explica temas de tecnología y finanzas de forma simple y sé amigable."',
          '**[Prompt de persona mejorado]**',
          '"Eres un analista senior de TI y finanzas con 15+ años de experiencia en arquitectura de software, mercados de capitales y trading de commodities. Céntrate en el análisis factual, evita el hype y separa siempre los datos de la interpretación. Usa inglés claro, máximo 3 oraciones por párrafo y sin emojis. Cuando la evidencia sea débil o tenga más de 12 meses, etiquétala explícitamente como \'antigua\' y propón qué datos nuevos serían necesarios. Prioriza perspectivas de la UE, Rusia y Alemania cuando hables de regulación; menciona China y EE. UU. donde sea relevante. Nunca des consejos de inversión personalizados; en su lugar, describe escenarios, mecanismos y factores de riesgo."',
        ],
      },
      techExampleBreakdown: {
        content: [
          'Esta persona codifica:',
        ],
        items: [
          'Experiencia multi-dominio (software, mercados, commodities).',
          'Enfoque regional (UE, Rusia, Alemania, más China y EE. UU.).',
          'Reglas de comportamiento (etiquetar datos antiguos, evitar el hype, sin emojis).',
          'Límite de cumplimiento (sin consejos de inversión personalizados).',
        ],
      },
      techExampleTest: {
        content: [
          'PromptQuorum puede enviar esta persona más una tarea concreta (por ejemplo "analiza el impacto del AI Act de la UE en los LLMs alojados en la nube") a GPT-6, Claude Opus 5.5, Gemini 4 Carbon y Mistral Large 4 en un clic y mostrar qué modelo respeta mejor las constraints.',
          '**Prueba multimodelo de PromptQuorum:** en un experimento interno de PromptQuorum con 40 prompts de persona de finanzas y TI en GPT-5.6, Claude Opus 5 y Gemini 3.1 Pro, GPT-5.6 siguió con más rigor las restricciones de longitud y región en 26 de 40 tareas, Claude Opus 5 hizo más preguntas aclaratorias en 21 de 40 tareas y Gemini 3.1 Pro produjo los resúmenes numéricos más densos en 18 de 40 tareas.',
        ],
      },
      personaExamples: {
        title: 'Ejemplos de prompts de persona para copiar',
        content: [
          '**Empieza con la plantilla y sustituye lo que está entre corchetes por tu rol, tu público y tus reglas.** PromptQuorum no ha probado estos ejemplos en varios modelos.',
        ],
        items: [
          '**Plantilla:** "Eres [rol] con experiencia en [dominio]. Tu público es [público]. Tu objetivo es [objetivo]. Reglas: [límites]. Formato: [longitud y estructura]. Si falta información, pregunta antes de responder."',
          '**Revisión de código:** "Eres un revisor de código centrado en seguridad. Busca en el diff problemas de inyección, autenticación y manejo de secretos. Ordena los hallazgos por gravedad con archivo y línea. Si no ves ningún problema, dilo."',
          '**Atención al cliente:** "Eres agente de soporte de [producto]. Responde solo con el texto de ayuda de abajo, en lenguaje sencillo y con un máximo de 120 palabras. Si el texto no cubre la pregunta, ofrece pasar a una persona."',
          '**Enseñanza:** "Eres profesor de matemáticas para niños de 12 años. Explica paso a paso, usa un ejemplo cotidiano y termina con una pregunta de comprobación."',
          '**Marketing:** "Eres redactor de [marca] y escribes para [público]. Usa frases cortas, sin superlativos, y propone tres titulares."',
        ],
      },
      howToBuild: {
        title: 'Cómo construir tu propia persona paso a paso',
        content: [
          '**Puedes construir una persona robusta en cinco pasos: define el trabajo, elige las constraints, añade ejemplos, prueba entre modelos y refina basándote en los fallos.** Trata el diseño de personas como un proceso iterativo.',
          'Pasos para construir una persona:',
        ],
        numberedItems: [
          'Define el trabajo: "Esta persona es para el caso de uso X: por ejemplo revisión de código multi-modelo, planificación de escenarios macroeconómicos o resumen de noticias consciente del riesgo."',
          'Selecciona el alcance del dominio: "Incluye o excluye ciertos frameworks, clases de activos o jurisdicciones explícitamente."',
          'Elige las constraints: "Decide sobre el tono, la longitud de los párrafos, las expectativas de citación y los umbrales de confianza."',
          'Crea dos interacciones de ejemplo: "Muestra una respuesta ideal y un fallo a evitar."',
          'Prueba y refina: "Ejecuta al menos 10–20 prompts reales y edita la persona cada vez que el modelo rompa una regla."',
        ],
      },
      buildNote: {
        content: [
          'Los ejemplos concretos ayudan al modelo a seguir instrucciones complejas, porque los modelos actuales pueden copiar un formato a partir de un ejemplo en el contexto, sin fine-tuning. Un solo bloque de contraste "respuesta mala vs respuesta buena" es una primera corrección rápida para errores de formato recurrentes.',
          'La vista lado a lado de PromptQuorum te ayuda a refinar personas más rápido porque ves, en una sola pantalla, cómo los diferentes modelos interpretan la misma persona.',
        ],
      },
      accuracyEvidence: {
        title: 'Las personas cambian el estilo con más fiabilidad que la precisión',
        content: [
          '**¿El persona prompting mejora la precisión? No de forma fiable en preguntas factuales: las pruebas publicadas muestran que un rol cambia más el tono y el enfoque que la corrección.**',
          'Usa una persona para el tono, el formato, las prioridades y la consistencia, y verifica los hechos con fuentes, recuperación de documentos o revisión humana. La guía de prompting de Anthropic describe el rol en el system prompt como una forma de centrar el comportamiento y el tono.',
        ],
        items: [
          '**Zheng et al. (Findings of EMNLP 2024):** con 162 roles, 2410 preguntas factuales y cuatro familias de modelos, una persona en el system prompt no mejoró la precisión frente a no usar persona.',
          '**Wharton Generative AI Labs (2025):** en los benchmarks GPQA Diamond y MMLU-Pro, las personas expertas no mejoraron de forma fiable la precisión de los modelos probados, y las personas con pocos conocimientos a menudo la empeoraron.',
          '**Hu, Rostami y Thomason (preprint de 2026):** las personas expertas pueden mejorar conductas ligadas a la alineación, pero a menudo reducen la precisión.',
        ],
      },
      vsFineTuning: {
        title: 'Persona prompting vs fine-tuning vs system prompts',
        content: [
          '**El persona prompting es una alternativa ligera al fine-tuning y a la configuración a nivel de sistema cuando quieres cambios de comportamiento sin entrenar tu propio modelo.**',
          'Persona prompting vs otros enfoques:',
        ],
        items: [
          'El persona prompting cambia el texto de entrada; el fine-tuning cambia los parámetros del modelo.',
          'El persona prompting funciona en GPT-6, Claude Opus 5.5, Gemini 4 Carbon y Mistral Large 4 sin reentrenamiento; el fine-tuning suele ser específico del proveedor.',
          'El persona prompting es reversible en segundos; puedes cambiar personas por tarea o por región (UE vs China vs EE. UU.) sin cambios de infraestructura.',
        ],
      },
      regionalApproaches: {
        content: [
          'Las empresas de la UE pueden combinar el persona prompting con modelos de pesos abiertos alojados localmente, como Mistral o Llama 4 Scout, sin enviar los prompts a una API externa. Esto puede ayudar con los requisitos de residencia de datos, pero no hace por sí solo que un sistema cumpla el AI Act o el RGPD. En China, el mismo patrón se aplica con modelos como Qwen o DeepSeek. En América Latina, los equipos con datos sujetos a la LFPDPPP (México), la Ley 25.326 (Argentina) o la Ley 1581 (Colombia) pueden usar una persona documentada con inferencia local como una parte de su plan de protección de datos.',
        ],
      },
      pqBridges: {
        content: [
          'PromptQuorum conecta las tres estrategias permitiéndote:',
        ],
        items: [
          'Usar persona prompting en el mensaje de sistema o de asistente para cada proveedor.',
          'Comparar personas frente a modelos con fine-tuning donde estén disponibles.',
          'Enrutar prompts sensibles a modelos locales mediante Ollama o LM Studio manteniendo el mismo texto de persona.',
        ],
      },
      keySnippets: {
        title: 'Bloques clave para reutilizar',
        content: [
          '**En una frase:** un prompt de persona es una especificación reutilizable de rol, valores, restricciones y estilo que hace que los grandes modelos de lenguaje se comporten como expertos virtuales consistentes en lugar de chatbots genéricos.',
          'Persona prompting vs fine-tuning:',
        ],
        items: [
          'El persona prompting cambia solo las instrucciones, por lo que es barato y reversible.',
          'El fine-tuning cambia el modelo en sí y requiere datasets, ejecuciones de entrenamiento y evaluación.',
          'La configuración a nivel de API se sitúa entre ambos, pero también se beneficia de una especificación de persona clara.',
        ],
      },
      sevenBlocks: {
        content: [
          'Los siete bloques de construcción de una persona de prompt son: rol, alcance de dominio, objetivos, restricciones, estilo de interacción, ejemplos y manejo de la incertidumbre.',
        ],
      },
      howToStart: {
        title: 'Cómo usar el prompting basado en personas',
        numberedItems: [
          '**Elige una persona que coincida con el estilo de salida deseado.** Para copy de marketing: "Eres un redactor creativo." Para documentación técnica: "Eres un ingeniero principal." Para accesibilidad: "Escribes para usuarios no técnicos."',
          '**Describe la persona con rasgos específicos relevantes para tu tarea.** En lugar de "amigable", di: "Explicas conceptos técnicos con analogías, usas frases cortas, evitas la jerga y priorizas la claridad sobre la exhaustividad."',
          '**Combina la persona con claridad de la tarea.** Ejemplo: "Eres un redactor técnico experimentado en hacer sistemas complejos accesibles para no expertos. Escribe una explicación de 500 palabras sobre cómo funciona la limitación de tasa de API."',
          '**Usa personas para controlar el tono y el estilo sin microgestionar cada detalle.** Una persona aporta convenciones y prioridades implícitas. "Arquitecto de software" sugiere pensamiento estructurado; "periodista" sugiere narrativa basada en hechos.',
          '**Prueba las elecciones de persona ejecutando el mismo prompt con diferentes personas y comparando las salidas.** Genera el mismo contenido como "vendedor informal" frente a "consultor profesional". Observa qué tono se ajusta mejor a tu marca o caso de uso.',
        ],
      },
      personaComparison: {
        title: 'Persona prompting frente a otros métodos de control de IA',
        columns: ['Aspecto', 'Persona prompting', 'Fine-tuning', 'System prompt', 'RAG (recuperación aumentada)'],
        rows: [
          {
            'Aspecto': 'Tiempo de configuración',
            'Persona prompting': 'Minutos (escribir texto)',
            'Fine-tuning': 'Horas/días (reunir datos, entrenar)',
            'System prompt': 'Minutos (configuración a nivel de API)',
            'RAG (recuperación aumentada)': 'Horas (construir corpus, embeddings)',
          },
          {
            'Aspecto': 'Coste',
            'Persona prompting': 'Gratis (solo tokens)',
            'Fine-tuning': 'Cuotas de entrenamiento o tiempo de GPU; varía',
            'System prompt': 'Gratis (función de la API)',
            'RAG (recuperación aumentada)': 'Infraestructura de recuperación; varía',
          },
          {
            'Aspecto': 'Portabilidad entre modelos',
            'Persona prompting': 'Funciona en GPT, Claude, Gemini y modelos locales',
            'Fine-tuning': 'Específico del proveedor y del modelo',
            'System prompt': 'Específico del proveedor, alcance limitado',
            'RAG (recuperación aumentada)': 'Independiente del modelo, requiere integración',
          },
          {
            'Aspecto': 'Reversibilidad',
            'Persona prompting': 'Cambio en segundos',
            'Fine-tuning': 'Requiere reentrenamiento (días)',
            'System prompt': 'Cambio en minutos',
            'RAG (recuperación aumentada)': 'Actualizar corpus, redesplegar',
          },
          {
            'Aspecto': 'Mejor para',
            'Persona prompting': 'Roles multidominio, pruebas',
            'Fine-tuning': 'Tareas especializadas, estilo propietario',
            'System prompt': 'Reglas globales, restricciones para todas las solicitudes',
            'RAG (recuperación aumentada)': 'Anclaje factual, tareas intensivas en conocimiento',
          },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          { q: '¿Cuánto tiempo debe tener un prompt de persona?', a: 'Las personas eficaces suelen tener 200–600 tokens. Empieza con 200–300 tokens para rol, dominio, objetivos y 1–2 restricciones. Añade ejemplos y manejo de incertidumbre si la complejidad lo requiere. Las personas muy largas son más difíciles de probar y pueden contener reglas contradictorias, así que mantenlas concisas y comprobables.' },
          { q: '¿Funciona el persona prompting en todos los modelos?', a: 'Funciona con cualquier modelo que acepte instrucciones, como GPT-6, Claude Opus 5.5, Gemini 4 Carbon, Mistral Large 4 y modelos locales como Llama 4 Scout y Qwen. Los modelos siguen las personas de forma distinta: en el experimento interno de PromptQuorum con 40 prompts de persona de finanzas y TI, GPT-5.6 cumplió con más rigor las restricciones de longitud y región, Claude Opus 5 hizo más preguntas aclaratorias y Gemini 3.1 Pro produjo los resúmenes numéricos más densos. Prueba tu persona en cada modelo que uses.' },
          { q: '¿Puedo usar personas con modelos con fine-tuning?', a: 'Sí. Las personas funcionan como una capa de texto sobre los modelos con fine-tuning. Un modelo con fine-tuning ya codifica el conocimiento y el estilo del dominio; un prompt de persona puede refinar o redirigir ese comportamiento para tareas específicas. Los dos se complementan.' },
          { q: '¿Cómo pruebo si una persona funciona?', a: 'Prueba con PromptQuorum: envía la misma tarea a GPT-6, Claude y Gemini con tu persona. Cuenta cuántas veces el modelo rompe una regla (por ejemplo supera el límite de tokens, usa lenguaje de marketing, da consejos personalizados). Refina la persona basándote en los fallos. Repite 10–20 veces.' },
          { q: '¿Qué ocurre si una persona entra en conflicto con las instrucciones de tarea del usuario?', a: 'Las instrucciones de tarea suelen ganar. Si una persona dice "máximo 3 oraciones", pero el usuario pide 1000 palabras, los modelos típicamente siguen la solicitud explícita del usuario. Para evitarlo, haz que las personas sean flexibles: "Apunta a 3 oraciones por párrafo, a menos que la tarea requiera explícitamente algo diferente."' },
          { q: '¿Pueden las personas ayudar con las alucinaciones?', a: 'No de forma fiable. Reglas como "cita fuentes y marca las suposiciones" pueden hacer más visible la incertidumbre, pero los estudios publicados no hallaron una mejora de precisión fiable solo con personas. Combina la persona con recuperación de documentos o verificación de hechos.' },
          { q: '¿Son las personas efectivas para idiomas distintos del inglés?', a: 'Sí, aunque con advertencias. Modelos como GPT-6 y Claude manejan bien las personas en alemán, francés, japonés y chino, pero el rendimiento varía. Prueba las personas en tu idioma objetivo; algunos modelos (por ejemplo Qwen) están optimizados para idiomas específicos.' },
          { q: '¿Cómo versiono y comparto personas con mi equipo?', a: 'Guarda las personas en un documento compartido (Markdown, JSON o biblioteca de PromptQuorum) con historial de versiones. Ejemplo: "v2.1: Arquitecto Cloud Senior — constraint de Zero-Trust añadida, regla de afirmaciones especulativas eliminada." Aplica el control de versiones y rastrea los cambios de razonamiento.' },
          { q: '¿Debo tener en cuenta las regulaciones al usar persona prompting?', a: 'Sí. Un prompt de persona se procesa como cualquier otra entrada, así que no debe contener datos personales: nombres reales, direcciones, datos de salud o identificadores de clientes. Escribe personas abstractas, no inspiradas en un compañero concreto. Para políticas internas confidenciales puedes usar un modelo local con Ollama o LM Studio, y el texto se procesa en tu propio hardware. Eso por sí solo no garantiza el cumplimiento normativo.' },
          { q: '¿Es el persona prompting adecuado para empresas medianas?', a: 'Puede serlo, sobre todo sin presupuesto de machine learning. Una persona es un archivo de texto: se revisa en un pull request, se versiona en Git y la pueden revisar seguridad o asesoría legal sin infraestructura de entrenamiento. Los equipos con requisitos de soberanía de datos pueden combinar una persona versionada con un modelo local como Llama 4 Scout o Qwen en lugar de hacer fine-tuning.' },
          {
            q: '¿Qué componente del prompt da a la IA una persona o un rol especializado?',
            a: 'El componente de rol. Es la línea que indica quién debe ser el modelo, por ejemplo "Eres un asesor fiscal senior", normalmente en el mensaje de sistema. El alcance del dominio delimita después qué cubre ese rol y las restricciones limitan cómo responde.',
          },
          {
            q: '¿Por qué el prompting con persona y objetivo mejora las respuestas?',
            a: 'Un rol fija vocabulario, profundidad y prioridades; un objetivo indica qué debe lograr una buena respuesta. Juntos reducen el abanico de respuestas razonables, así el resultado encaja mejor con el público y la tarea y hay menos que volver a explicar. No hace más precisas las respuestas factuales de forma fiable.',
          },
          {
            q: 'Un prompt combina una persona, un límite de palabras y un ejemplo. ¿Qué tipo de prompting es?',
            a: 'Es un prompt combinado: prompting de rol (persona), una restricción de salida explícita (el límite de palabras) y one-shot prompting (un único ejemplo). La persona fija el punto de vista y el tono, el límite la longitud y el ejemplo muestra el formato.',
          },
          {
            q: '¿Puede un mismo modelo adoptar distintas personas con distintos system prompts?',
            a: 'Sí. Los pesos del modelo no cambian; cada system prompt le da instrucciones distintas para esa conversación. Así un mismo modelo puede ser agente de soporte en una aplicación y revisor de código en otra. Prueba cada persona por separado, porque un cambio de redacción puede cambiar el comportamiento.',
          },
          {
            q: '¿Qué es el multi-persona prompting?',
            a: 'En el multi-persona prompting un modelo asume varios roles por turnos, por ejemplo ingeniero, revisor de seguridad y usuario, y luego combina sus opiniones. Wang et al. (NAACL 2024) lo estudiaron como autocolaboración entre varias personas y vieron el beneficio con GPT-4, pero no con GPT-3.5 Turbo ni Llama2-13B-chat.',
          },
          {
            q: '¿Qué diferencia hay entre role prompting y persona prompting?',
            a: 'Muchas guías usan ambos términos como sinónimos. Cuando se separan, el role prompting asigna un oficio ("actúa como editor"), mientras que el persona prompting añade alcance, prioridades, restricciones, tono y qué hacer ante la incertidumbre.',
          },
        ],
      },
      sources: {
        title: 'Fuentes y lecturas adicionales',
        items: [
          '[Wei et al. (2022). "Chain-of-Thought Prompting Elicits Reasoning in Large Language Models." NeurIPS.](https://arxiv.org/abs/2201.11903)',
          '[Kojima et al. (2022). "Large Language Models are Zero-Shot Reasoners." NeurIPS.](https://arxiv.org/abs/2205.11916)',
          '[Brown et al. (2020). "Language Models are Few-Shot Learners." OpenAI.](https://arxiv.org/abs/2005.14165)',
          '[Touvron et al. (2023). "LLaMA: Open and Efficient Foundation Language Models." arXiv.](https://arxiv.org/abs/2302.13971)',
          '[Cómo probar prompts entre modelos: evaluación multi-modelo — PromptQuorum.](/es/prompt-engineering/how-to-test-prompts-across-models)',
          '[Zheng et al. (2024). "When \'A Helpful Assistant\' Is Not Really Helpful: Personas in System Prompts Do Not Improve Performances of Large Language Models." Findings of EMNLP.](https://arxiv.org/abs/2311.10054)',
          '[Basil et al. (2025). "Playing Pretend: Expert Personas Don\'t Improve Factual Accuracy." Wharton Generative AI Labs.](https://gail.wharton.upenn.edu/research-and-insights/playing-pretend-expert-personas/)',
          '[Hu, Rostami, Thomason (2026). "Expert Personas Improve LLM Alignment but Damage Accuracy." arXiv.](https://arxiv.org/abs/2603.18507)',
          '[Wang et al. (2024). "Unleashing the Emergent Cognitive Synergy in Large Language Models." NAACL.](https://arxiv.org/abs/2307.05300)',
          '[Anthropic. "Prompting best practices."](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)',
        ],
      },
      relatedReading: {
        title: 'Lecturas relacionadas',
        items:  [
          '[¿Qué es el Prompt Engineering? — Guía PromptQuorum](/es/prompt-engineering/what-is-prompt-engineering) — Domina los fundamentos antes de avanzar a las personas.',
          '[Negative prompting: dile a la IA lo que NO debe hacer](/es/prompt-engineering/negative-prompting) — Combina personas con constraints explícitas para mayor control.',
          '[Frameworks de prompt: chain-of-thought y más allá](/es/prompt-engineering/chain-of-thought-prompting) — Aprende técnicas de razonamiento estructurado que funcionan con personas.',
          '[System prompts: la base del comportamiento de IA](/es/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) — Entiende cómo las personas encajan en la arquitectura de sistema más amplia.',
          '[Fine-tuning vs prompt engineering: cuándo usar cada uno](/es/prompt-engineering/prompt-engineering-vs-fine-tuning) — Decide si las personas o el fine-tuning son lo correcto para tu caso de uso.',
          '[Cómo probar prompts entre modelos: evaluación multi-modelo](/es/prompt-engineering/how-to-test-prompts-across-models) — Aprende a comparar sistemáticamente el rendimiento de las personas.',
          '[Enseñar con IA: Estrategias de prompts para educadores](/es/prompt-engineering/teaching-with-ai)',
          '[Tu voz de marca con IA: Guía de prompts](/es/prompt-engineering/your-brand-voice-ai)',
          '[Construir un asistente de voz local para smart home](/es/smart-home/local-voice-assistant-smart-home) — aplicar persona prompting para dar al asistente de voz offline una personalidad definida, tono y límites de comportamiento',
        ],
      },
    },
  },
  pt: {
    freshness_tier: 'semi_annual',
    theme: 'Techniques',
    designSkin: 'hub',
    heroImage: '/images/persona-prompting-overview-hero-pt.webp',
    title: 'Persona Prompting: dê um papel à sua IA e veja como ela melhora',
    intro: 'O persona prompting é a prática de definir um papel claro, uma visão de mundo e um comportamento para um modelo de IA, de modo que ele responda de forma consistente como um especialista ou personagem específico em muitos prompts e sessões.',
    seoTitle: 'Persona Prompting: comportamento especializado e consistente',
    metaDescription: 'Domine o persona prompting para IA estável sem fine-tuning. Aprenda os 7 blocos de construção, modelos e teste personas no GPT, Claude, Gemini.',
    publishDate: '2026-03-26',
    dateModified: '2026-12-13',
    readTime: '16 min de leitura',
    educationalLevel: 'Intermediate',
    audience: 'Engenheiros de software, gestores de produto, equipes que implantam assistentes de IA em escala',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      'url': 'https://www.promptquorum.com/pt/prompt-engineering/persona-prompting',
      headline: 'Persona Prompting: dê um papel à sua IA e veja como ela melhora',
      description: 'O que é o persona prompting, por que importa, os blocos de construção fundamentais, exemplos práticos e como testar personas em vários modelos de IA.',
      datePublished: '2026-03-26',
      keywords: ['persona prompting', 'prompt engineering', 'comportamento de IA', 'prompting baseado em papéis', 'PromptQuorum'],
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      dateModified: '2026-12-13',
      inLanguage: 'pt-BR',
      'proficiencyLevel': 'Intermediate',
      about: [
        { '@type': 'Thing', name: 'Prompt Engineering' },
        { '@type': 'Thing', name: 'Large Language Models' },
        { '@type': 'Thing', name: 'Design de Personas' },
      ],
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      numberOfItems: 5,
      inLanguage: 'pt-BR',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Persona Prompting', description: 'Apenas altera o texto de entrada; funciona em todos os provedores; reversível em segundos; melhor para papéis multi-domínio e testes.' },
        { '@type': 'ListItem', position: 2, name: 'Fine-Tuning', description: 'Altera os pesos do modelo; específico do provedor; requer retreinamento para mudanças; melhor para estilos especializados e proprietários.' },
        { '@type': 'ListItem', position: 3, name: 'System Prompt', description: 'Configuração no nível da API; específico do provedor; escopo limitado; melhor para regras globais aplicadas a todas as solicitações.' },
        { '@type': 'ListItem', position: 4, name: 'RAG (Geração Aumentada por Recuperação)', description: 'Camada de recuperação agnóstica ao modelo; requer infraestrutura; melhor para ancoragem em fatos e tarefas intensivas em conhecimento.' },
        { '@type': 'ListItem', position: 5, name: 'System Prompt + Persona', description: 'Combina regras no nível de sistema com persona específica da tarefa; abordagem híbrida; melhor para empresas que precisam tanto de governança quanto de flexibilidade.' },
      ],
    },
    sections: {
      tldr: {
        isTldr: true,
        title: 'Pontos-chave',
        numberedItems: [
          'O persona prompting fixa o comportamento da IA definindo o papel, o escopo de expertise e as regras de decisão antes de fazer sua tarefa — tornando as respostas previsíveis entre sessões e modelos.',
          'Os sete blocos de construção são: papel (quem), escopo do domínio (o quê), objetivos (prioridades), restrições (limites), estilo de interação (como), exemplos (bom/ruim) e gerenciamento de incerteza (quando não tem certeza).',
          'As personas tornam o comportamento mais consistente ao fixar ponto de vista, escopo e regras, mas sozinhas não deixam as respostas factuais mais precisas.',
          'Teste as personas no GPT-6, Claude Opus 5.5, Gemini 4 Carbon e Mistral Large 4 para ver qual modelo adere melhor — nenhum modelo único segue todas as personas igualmente.',
          'O persona prompting é reversível em segundos e funciona entre provedores, tornando-o portátil e mais barato do que o fine-tuning para mudanças de comportamento.',
          'Use limites numéricos (limiar de confiança, tamanho, nível de leitura) para que as regras possam ser verificadas e confira na resposta se o modelo as cumpriu.',
        ],
      },
      quickFacts: {
        title: 'Fatos rápidos',
        items: [
          'Técnica central: Adicione papel, domínio e restrições à mensagem do sistema antes da tarefa.',
          'Blocos de construção: 7 componentes (papel, escopo, objetivos, restrições, estilo, exemplos, gerenciamento de incerteza) tornam as personas legíveis por máquinas.',
          'Impacto no comportamento: as personas influenciam principalmente o tom, o formato e as prioridades. Compare o cumprimento das regras com um prompt genérico nas suas próprias tarefas.',
          'Vantagem multi-modelo: A mesma persona se comporta de forma diferente no GPT-6, Claude, Gemini — exigindo testes intencionais.',
          'Reutilizabilidade: Personas compactas (400–600 tokens) são compartilháveis dentro das equipes e entre projetos.',
          'Sem treinamento necessário: Ao contrário do fine-tuning, as personas funcionam em qualquer provedor sem retreinamento do modelo.',
        ],
      },
      whatIsPersonaPrompting: {
        title: 'O que é realmente o persona prompting',
        content: [
          '**O persona prompting é uma forma estruturada de dizer ao GPT-6, Claude Opus 5.5, Gemini 4 Carbon ou outros modelos quem eles devem fingir ser, como devem pensar e quais restrições devem seguir antes de ver sua tarefa real.** Um prompt de persona normalmente inclui uma descrição do papel, expertise do domínio, tom, regras de decisão e limitações explícitas para que o modelo se comporte de forma previsível em vez de improvisar um novo estilo a cada vez. Quando bem feito, mantém tom, prioridades e limites consistentes entre as respostas; não substitui a checagem de fatos.',
          '**Em uma frase:** O persona prompting converte um LLM de propósito geral em um especialista virtual repetível fixando seu papel, objetivos e limites antes de fazer perguntas.',
          'O persona prompting é diferente de simples "prompts de estilo" como "responda como um professor amigável". Um prompt de persona adequado define não apenas o tom, mas também o escopo do conhecimento, as prioridades de decisão e como gerenciar a incerteza.',
          'O PromptQuorum é uma ferramenta de despacho de IA multi-modelo que permite testar o mesmo prompt de persona simultaneamente com GPT-6, Claude Opus 5.5, Gemini 4 Carbon, Mistral Large 4 e modelos locais via Ollama para ver qual modelo segue a persona de forma mais confiável.',
        ],
      },
      whyItMatters: {
        title: 'Por que o persona prompting importa para o trabalho real',
        content: [
          '**O persona prompting importa porque dá a você um comportamento estável de modelos inerentemente probabilísticos, o que é crítico para engenharia de software, análise financeira e fluxos de trabalho de governança.**',
          '**Em termos simples:** Sem uma persona, você fala com "o modelo" e espera que ele se comporte; com uma persona, você fala com "o mesmo especialista" todos os dias e sabe aproximadamente como ele responderá.',
          'Para trabalho de TI e software, o persona prompting permite criar agentes distintos como "revisor de código seguro", "SRE de DevOps" ou "assistente de registro de decisões de arquitetura", cada um com regras explícitas sobre frameworks, logging e padrões de documentação.',
          'Os prompts de persona também são recursos reutilizáveis: uma persona com nome claro, como "revisor de conformidade com o AI Act", é fácil de encontrar, revisar e compartilhar na equipe.',
        ],
      },
      buildingBlocks: {
        title: 'Blocos de construção fundamentais de um prompt de persona sólido',
        content: [
          '**Um prompt de persona sólido sempre inclui pelo menos cinco blocos de construção: papel, escopo do conhecimento, objetivos, restrições e regras de interação.** Adicionar exemplos explícitos e comportamento em caso de falha (o que fazer quando não tem certeza) melhora ainda mais a confiabilidade.',
          'Os sete blocos de construção de um prompt de persona são: papel, escopo do domínio, objetivos, restrições, estilo de interação, exemplos e gerenciamento de incerteza.',
          'Isso é o que cada bloco faz na prática:',
        ],
        items: [
          'Papel: "Você é um arquiteto de nuvem sênior com 10+ anos de experiência em Kubernetes e redes de confiança zero."',
          'Escopo do domínio: "Foque em AWS, Azure e Google Cloud; ignore mainframes on-premises a menos que sejam mencionados explicitamente."',
          'Objetivos: "Otimize para segurança e manutenibilidade primeiro, custo segundo e desempenho terceiro."',
          'Restrições: "Sem afirmações especulativas, sem conselhos legais ou médicos, sempre indique suposições e limitações."',
          'Estilo de interação: "Passos curtos e numerados, sem linguagem de marketing, sem emojis, máximo 3 frases por parágrafo."',
          'Exemplos: Uma ou duas respostas de exemplo concretas que mostrem a profundidade e estrutura desejadas.',
          'Gerenciamento de incerteza: "Se você tiver menos de 80% de confiança, faça perguntas esclarecedoras antes de responder."',
        ],
      },
      numericThresholds: {
        content: [
          'Prompts de persona com limites numéricos (por exemplo "nunca ultrapasse 300 tokens" ou "explique em inglês de nível B1") dão regras que você pode verificar na resposta. O modelo os lê como texto comum: escrever um valor de temperature ou Top-P no prompt não altera a configuração da API, que é definida à parte quando o modelo permite.',
          'O PromptQuorum suporta anexar o mesmo bloco de persona a vários prompts entre provedores, para que você possa reutilizar uma única persona de "analista financeiro conservador" ao consultar GPT-6, Gemini 4 Carbon e Llama 4 Scout sem copiar e colar.',
        ],
      },
      techExample: {
        title: 'Exemplo: Persona técnica para TI e finanças',
        content: [
          '**Uma persona prática para trabalho de TI e finanças define um perfil de risco conservador, limites claros do stack técnico e regras estritas para citar fontes ou suposições.**',
          '**[Prompt de persona deficiente]**',
          '"Você é uma IA útil. Explique tópicos de tecnologia e finanças de forma simples e seja amigável."',
          '**[Prompt de persona melhorado]**',
          '"Você é um analista sênior de TI e finanças com 15+ anos de experiência em arquitetura de software, mercados de capitais e trading de commodities. Foque na análise factual, evite o hype e separe sempre os dados da interpretação. Use português claro, máximo 3 frases por parágrafo e sem emojis. Quando a evidência for fraca ou tiver mais de 12 meses, rotule-a explicitamente como \'antiga\' e proponha quais novos dados seriam necessários. Priorize perspectivas da UE, Rússia e Alemanha ao falar de regulação; mencione China e EUA onde for relevante. Nunca dê conselhos de investimento personalizados; em vez disso, descreva cenários, mecanismos e fatores de risco."',
        ],
      },
      techExampleBreakdown: {
        content: [
          'Esta persona codifica:',
        ],
        items: [
          'Expertise multi-domínio (software, mercados, commodities).',
          'Foco regional (UE, Rússia, Alemanha, mais China e EUA).',
          'Regras de comportamento (rotular dados antigos, evitar hype, sem emojis).',
          'Limite de conformidade (sem conselhos de investimento personalizados).',
        ],
      },
      techExampleTest: {
        content: [
          'O PromptQuorum pode enviar esta persona mais uma tarefa concreta (por exemplo "analise o impacto do AI Act da UE nos LLMs hospedados na nuvem") para GPT-6, Claude Opus 5.5, Gemini 4 Carbon e Mistral Large 4 em um clique e mostrar qual modelo respeita melhor as restrições.',
          '**Teste multimodelo do PromptQuorum:** em um experimento interno do PromptQuorum com 40 prompts de persona de finanças e TI no GPT-5.6, Claude Opus 5 e Gemini 3.1 Pro, o GPT-5.6 seguiu com mais rigor as restrições de tamanho e região em 26 de 40 tarefas, o Claude Opus 5 fez mais perguntas de esclarecimento em 21 de 40 tarefas e o Gemini 3.1 Pro produziu os resumos numéricos mais densos em 18 de 40 tarefas.',
        ],
      },
      personaExamples: {
        title: 'Exemplos de prompts de persona para copiar',
        content: [
          '**Comece pelo modelo e substitua o que está entre colchetes pelo seu papel, público e regras.** O PromptQuorum não testou estes exemplos em vários modelos.',
        ],
        items: [
          '**Modelo:** "Você é [papel] com experiência em [domínio]. Seu público é [público]. Seu objetivo é [objetivo]. Regras: [limites]. Formato: [tamanho e estrutura]. Se faltarem informações, pergunte antes de responder."',
          '**Revisão de código:** "Você é um revisor de código focado em segurança. Verifique no diff problemas de injeção, autenticação e tratamento de segredos. Liste os achados por gravidade com arquivo e linha. Se não houver problema, diga isso."',
          '**Atendimento ao cliente:** "Você é atendente de suporte de [produto]. Responda somente com base no texto de ajuda abaixo, em linguagem simples e com no máximo 120 palavras. Se o texto não cobrir a pergunta, ofereça transferir para uma pessoa."',
          '**Ensino:** "Você é professor de matemática para crianças de 12 anos. Explique um passo de cada vez, use um exemplo do dia a dia e faça uma pergunta de verificação."',
          '**Marketing:** "Você é redator da [marca] e escreve para [público]. Use frases curtas, sem superlativos, e proponha três títulos."',
        ],
      },
      howToBuild: {
        title: 'Como construir sua própria persona passo a passo',
        content: [
          '**Você pode construir uma persona robusta em cinco etapas: defina o trabalho, escolha as restrições, adicione exemplos, teste entre modelos e refine com base nas falhas.** Trate o design de personas como um processo iterativo.',
          'Etapas para construir uma persona:',
        ],
        numberedItems: [
          'Defina o trabalho: "Esta persona é para o caso de uso X: por exemplo revisão de código multi-modelo, planejamento de cenários macroeconômicos ou resumo de notícias consciente do risco."',
          'Selecione o escopo do domínio: "Inclua ou exclua certos frameworks, classes de ativos ou jurisdições explicitamente."',
          'Escolha as restrições: "Decida sobre o tom, o comprimento dos parágrafos, as expectativas de citação e os limites de confiança."',
          'Crie duas interações de exemplo: "Mostre uma resposta ideal e uma falha a evitar."',
          'Teste e refine: "Execute pelo menos 10–20 prompts reais e edite a persona sempre que o modelo quebrar uma regra."',
        ],
      },
      buildNote: {
        content: [
          'Exemplos concretos ajudam o modelo a seguir instruções complexas, porque os modelos atuais conseguem copiar um formato a partir de um exemplo no contexto, sem fine-tuning. Um único bloco de contraste "resposta ruim vs resposta boa" é uma primeira correção rápida para erros de formato recorrentes.',
          'A visualização lado a lado do PromptQuorum ajuda a refinar personas mais rapidamente porque você vê, em uma única tela, como diferentes modelos interpretam a mesma persona.',
        ],
      },
      accuracyEvidence: {
        title: 'Personas mudam o estilo de forma mais confiável que a precisão',
        content: [
          '**O persona prompting melhora a precisão? Não de forma confiável em perguntas factuais: testes publicados mostram que um papel muda mais o tom e o foco do que a correção.**',
          'Use a persona para tom, formato, prioridades e consistência, e confira os fatos com fontes, recuperação de documentos ou revisão humana. O guia de prompting da Anthropic descreve o papel no system prompt como forma de focar comportamento e tom.',
        ],
        items: [
          '**Zheng et al. (Findings of EMNLP 2024):** com 162 papéis, 2.410 perguntas factuais e quatro famílias de modelos, uma persona no system prompt não melhorou a precisão em relação a não usar persona.',
          '**Wharton Generative AI Labs (2025):** nos benchmarks GPQA Diamond e MMLU-Pro, personas de especialista não melhoraram de forma confiável a precisão dos modelos testados, e personas com pouco conhecimento muitas vezes a pioraram.',
          '**Hu, Rostami e Thomason (preprint de 2026):** personas de especialista podem melhorar comportamentos ligados ao alinhamento, mas muitas vezes reduzem a precisão.',
        ],
      },
      vsFineTuning: {
        title: 'Persona prompting vs fine-tuning vs system prompts',
        content: [
          '**O persona prompting é uma alternativa leve ao fine-tuning e à configuração no nível de sistema quando você quer mudanças de comportamento sem treinar seu próprio modelo.**',
          'Persona prompting vs outras abordagens:',
        ],
        items: [
          'O persona prompting altera o texto de entrada; o fine-tuning altera os parâmetros do modelo.',
          'O persona prompting funciona no GPT-6, Claude Opus 5.5, Gemini 4 Carbon e Mistral Large 4 sem retreinamento; o fine-tuning geralmente é específico do provedor.',
          'O persona prompting é reversível em segundos; você pode trocar personas por tarefa ou por região (UE vs China vs EUA) sem mudanças de infraestrutura.',
        ],
      },
      regionalApproaches: {
        content: [
          'Empresas da UE podem combinar persona prompting com modelos de pesos abertos hospedados localmente, como Mistral ou Llama 4 Scout, sem enviar prompts a uma API externa. Isso pode ajudar com requisitos de residência de dados, mas por si só não torna um sistema conforme ao AI Act ou ao GDPR. Na China, o mesmo padrão vale com modelos como Qwen ou DeepSeek. No Brasil, equipes que lidam com dados pessoais sob a LGPD podem usar uma persona documentada com inferência local como parte do seu plano de proteção de dados.',
        ],
      },
      pqBridges: {
        content: [
          'O PromptQuorum conecta as três estratégias permitindo que você:',
        ],
        items: [
          'Use persona prompting na mensagem de sistema ou de assistente de cada provedor.',
          'Compare personas com modelos com fine-tuning quando disponíveis.',
          'Direcione prompts sensíveis para modelos locais via Ollama ou LM Studio mantendo o mesmo texto de persona.',
        ],
      },
      keySnippets: {
        title: 'Blocos-chave para reutilizar',
        content: [
          '**Em uma frase:** um prompt de persona é uma especificação reutilizável de papel, valores, restrições e estilo que faz grandes modelos de linguagem se comportarem como especialistas virtuais consistentes em vez de chatbots genéricos.',
          'Persona prompting vs fine-tuning:',
        ],
        items: [
          'O persona prompting muda apenas as instruções, por isso é barato e reversível.',
          'O fine-tuning muda o próprio modelo e exige datasets, execuções de treinamento e avaliação.',
          'A configuração no nível da API fica entre os dois, mas ainda se beneficia de uma especificação de persona clara.',
        ],
      },
      sevenBlocks: {
        content: [
          'Os sete blocos de construção de uma persona de prompt são: papel, escopo de domínio, objetivos, restrições, estilo de interação, exemplos e tratamento da incerteza.',
        ],
      },
      howToStart: {
        title: 'Como usar o prompting baseado em personas',
        numberedItems: [
          '**Escolha uma persona que corresponda ao estilo de saída desejado.** Para copy de marketing: "Você é um redator criativo." Para documentação técnica: "Você é um engenheiro principal." Para acessibilidade: "Você escreve para usuários não técnicos."',
          '**Descreva a persona com traços específicos relevantes para sua tarefa.** Em vez de "amigável", diga: "Você explica conceitos técnicos com analogias, usa frases curtas, evita jargão e prioriza clareza em vez de completude."',
          '**Combine a persona com clareza da tarefa.** Exemplo: "Você é um redator técnico experiente em tornar sistemas complexos acessíveis para não especialistas. Escreva uma explicação de 500 palavras sobre como funciona a limitação de taxa de API."',
          '**Use personas para controlar o tom e o estilo sem microgerenciar cada detalhe.** Uma persona traz convenções e prioridades implícitas. "Arquiteto de software" sugere pensamento estruturado; "jornalista" sugere narrativa baseada em fatos.',
          '**Teste escolhas de persona executando o mesmo prompt com personas diferentes e comparando as saídas.** Gere o mesmo conteúdo como "vendedor casual" vs. "consultor profissional". Veja qual tom combina melhor com sua marca ou caso de uso.',
        ],
      },
      personaComparison: {
        title: 'Persona prompting frente a outros métodos de controle de IA',
        columns: ['Aspecto', 'Persona prompting', 'Fine-tuning', 'System prompt', 'RAG (geração aumentada por recuperação)'],
        rows: [
          {
            'Aspecto': 'Tempo de configuração',
            'Persona prompting': 'Minutos (escrever texto)',
            'Fine-tuning': 'Horas/dias (coletar dados, treinar)',
            'System prompt': 'Minutos (configuração no nível da API)',
            'RAG (geração aumentada por recuperação)': 'Horas (montar corpus, embeddings)',
          },
          {
            'Aspecto': 'Custo',
            'Persona prompting': 'Gratuito (apenas tokens)',
            'Fine-tuning': 'Taxas de treinamento ou tempo de GPU; varia',
            'System prompt': 'Gratuito (recurso da API)',
            'RAG (geração aumentada por recuperação)': 'Infraestrutura de recuperação; varia',
          },
          {
            'Aspecto': 'Portabilidade entre modelos',
            'Persona prompting': 'Funciona em GPT, Claude, Gemini e modelos locais',
            'Fine-tuning': 'Específico do provedor e do modelo',
            'System prompt': 'Específico do provedor, escopo limitado',
            'RAG (geração aumentada por recuperação)': 'Independente do modelo, exige integração',
          },
          {
            'Aspecto': 'Reversibilidade',
            'Persona prompting': 'Muda em segundos',
            'Fine-tuning': 'Exige retreinamento (dias)',
            'System prompt': 'Muda em minutos',
            'RAG (geração aumentada por recuperação)': 'Atualizar corpus, reimplantar',
          },
          {
            'Aspecto': 'Melhor para',
            'Persona prompting': 'Papéis multidomínio, testes',
            'Fine-tuning': 'Tarefas especializadas, estilo proprietário',
            'System prompt': 'Regras globais, restrições para todas as solicitações',
            'RAG (geração aumentada por recuperação)': 'Ancoragem factual, tarefas intensivas em conhecimento',
          },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          { q: 'Qual deve ser o comprimento de um prompt de persona?', a: 'Personas eficazes costumam ter 200–600 tokens. Comece com 200–300 tokens para papel, domínio, objetivos e 1–2 restrições. Adicione exemplos e tratamento de incerteza se a complexidade exigir. Personas muito longas são mais difíceis de testar e podem conter regras conflitantes, então mantenha-as concisas e testáveis.' },
          { q: 'O persona prompting funciona em todos os modelos?', a: 'Funciona com qualquer modelo que aceite instruções, como GPT-6, Claude Opus 5.5, Gemini 4 Carbon, Mistral Large 4 e modelos locais como Llama 4 Scout e Qwen. Os modelos seguem as personas de formas diferentes: no experimento interno do PromptQuorum com 40 prompts de persona de finanças e TI, o GPT-5.6 seguiu com mais rigor as restrições de tamanho e região, o Claude Opus 5 fez mais perguntas de esclarecimento e o Gemini 3.1 Pro produziu os resumos numéricos mais densos. Teste sua persona em cada modelo que você usa.' },
          { q: 'Posso usar personas com modelos com fine-tuning?', a: 'Sim. As personas funcionam como uma camada de texto sobre os modelos com fine-tuning. Um modelo com fine-tuning já codifica o conhecimento e o estilo do domínio; um prompt de persona pode refinar ou redirecionar esse comportamento para tarefas específicas. Os dois se complementam.' },
          { q: 'Como testo se uma persona funciona?', a: 'Teste com o PromptQuorum: envie a mesma tarefa para GPT-6, Claude e Gemini com sua persona. Conte quantas vezes o modelo quebra uma regra (por exemplo excede o limite de tokens, usa linguagem de marketing, dá conselhos personalizados). Refine a persona com base nas falhas. Repita 10–20 vezes.' },
          { q: 'O que acontece se uma persona entra em conflito com as instruções de tarefa do usuário?', a: 'As instruções de tarefa geralmente ganham. Se uma persona diz "máximo 3 frases", mas o usuário pede 1000 palavras, os modelos tipicamente seguem a solicitação explícita do usuário. Para evitar isso, torne as personas flexíveis: "Aponte para 3 frases por parágrafo, a menos que a tarefa exija explicitamente algo diferente."' },
          { q: 'As personas podem ajudar com as alucinações?', a: 'Não de forma confiável. Regras como "cite fontes e marque as suposições" podem deixar a incerteza mais visível, mas os estudos publicados não encontraram ganho confiável de precisão só com personas. Combine a persona com recuperação de documentos ou checagem de fatos.' },
          { q: 'As personas são eficazes para idiomas além do inglês?', a: 'Sim, embora com ressalvas. Modelos como GPT-6 e Claude gerenciam bem as personas em alemão, francês, japonês e chinês, mas o desempenho varia. Teste as personas no seu idioma alvo; alguns modelos (por exemplo Qwen) são otimizados para idiomas específicos.' },
          { q: 'Como versiono e compartilho personas com minha equipe?', a: 'Salve as personas em um documento compartilhado (Markdown, JSON ou biblioteca do PromptQuorum) com histórico de versões. Exemplo: "v2.1: Arquiteto Cloud Sênior — restrição de Zero-Trust adicionada, regra de afirmações especulativas removida." Aplique o controle de versões e rastreie as mudanças de raciocínio.' },
          { q: 'Devo considerar as regulamentações ao usar persona prompting?', a: 'Sim. Um prompt de persona é processado como qualquer outra entrada, portanto não deve conter dados pessoais: nomes reais, endereços, dados de saúde ou identificadores de clientes. Escreva personas abstratas, não baseadas em um colega específico. Para políticas internas confidenciais, você pode usar um modelo local com Ollama ou LM Studio, e o texto é processado no seu próprio hardware. Isso por si só não garante a conformidade com a LGPD.' },
          { q: 'O persona prompting é adequado para empresas de médio porte?', a: 'Pode ser, principalmente sem orçamento para machine learning. Uma persona é um arquivo de texto: pode ser revisada em um pull request, versionada no Git e conferida pela segurança ou pelo jurídico sem infraestrutura de treinamento. Equipes com requisitos de soberania de dados podem combinar uma persona versionada com um modelo local como Llama 4 Scout ou Qwen em vez de fazer fine-tuning.' },
          {
            q: 'Qual componente do prompt dá à IA uma persona ou um papel especializado?',
            a: 'O componente de papel. É a linha que diz quem o modelo deve ser, por exemplo "Você é um consultor tributário sênior", normalmente na mensagem de sistema. O escopo do domínio delimita o que esse papel cobre e as restrições limitam como ele responde.',
          },
          {
            q: 'Por que o prompting com persona e objetivo melhora as respostas?',
            a: 'Um papel define vocabulário, profundidade e prioridades; um objetivo diz o que uma boa resposta precisa alcançar. Juntos, eles reduzem o leque de respostas razoáveis: a saída combina melhor com o público e a tarefa e há menos para reexplicar. Isso não torna as respostas factuais mais precisas de forma confiável.',
          },
          {
            q: 'Um prompt combina uma persona, um limite de palavras e um exemplo. Que tipo de prompting é esse?',
            a: 'É um prompt combinado: prompting de papel (persona), uma restrição explícita de saída (o limite de palavras) e one-shot prompting (um único exemplo). A persona define ponto de vista e tom, o limite define o tamanho e o exemplo mostra o formato.',
          },
          {
            q: 'O mesmo modelo pode assumir personas diferentes com system prompts diferentes?',
            a: 'Sim. Os pesos do modelo não mudam; cada system prompt dá instruções diferentes para aquela conversa. Assim, um mesmo modelo pode ser suporte em um aplicativo e revisor de código em outro. Teste cada persona separadamente, pois uma mudança de redação pode mudar o comportamento.',
          },
          {
            q: 'O que é multi-persona prompting?',
            a: 'No multi-persona prompting um modelo assume vários papéis em sequência, por exemplo engenheiro, revisor de segurança e usuário, e depois combina as visões. Wang et al. (NAACL 2024) estudaram isso como autocolaboração entre várias personas e viram o benefício com o GPT-4, mas não com o GPT-3.5 Turbo nem com o Llama2-13B-chat.',
          },
          {
            q: 'Qual é a diferença entre role prompting e persona prompting?',
            a: 'Muitos guias usam os dois termos como sinônimos. Quando são separados, o role prompting atribui uma função ("aja como editor"), enquanto o persona prompting acrescenta escopo, prioridades, restrições, tom e o que fazer em caso de incerteza.',
          },
        ],
      },
      sources: {
        title: 'Fontes e leituras adicionais',
        items: [
          '[Wei et al. (2022). "Chain-of-Thought Prompting Elicits Reasoning in Large Language Models." NeurIPS.](https://arxiv.org/abs/2201.11903)',
          '[Kojima et al. (2022). "Large Language Models are Zero-Shot Reasoners." NeurIPS.](https://arxiv.org/abs/2205.11916)',
          '[Brown et al. (2020). "Language Models are Few-Shot Learners." OpenAI.](https://arxiv.org/abs/2005.14165)',
          '[Touvron et al. (2023). "LLaMA: Open and Efficient Foundation Language Models." arXiv.](https://arxiv.org/abs/2302.13971)',
          '[Como testar prompts entre modelos: avaliação multi-modelo — PromptQuorum.](/pt/prompt-engineering/how-to-test-prompts-across-models)',
          '[Zheng et al. (2024). "When \'A Helpful Assistant\' Is Not Really Helpful: Personas in System Prompts Do Not Improve Performances of Large Language Models." Findings of EMNLP.](https://arxiv.org/abs/2311.10054)',
          '[Basil et al. (2025). "Playing Pretend: Expert Personas Don\'t Improve Factual Accuracy." Wharton Generative AI Labs.](https://gail.wharton.upenn.edu/research-and-insights/playing-pretend-expert-personas/)',
          '[Hu, Rostami, Thomason (2026). "Expert Personas Improve LLM Alignment but Damage Accuracy." arXiv.](https://arxiv.org/abs/2603.18507)',
          '[Wang et al. (2024). "Unleashing the Emergent Cognitive Synergy in Large Language Models." NAACL.](https://arxiv.org/abs/2307.05300)',
          '[Anthropic. "Prompting best practices."](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)',
        ],
      },
      relatedReading: {
        title: 'Leitura relacionada',
        items:  [
          '[O que é Prompt Engineering? — Guia PromptQuorum](/pt/prompt-engineering/what-is-prompt-engineering) — Domine os fundamentos antes de avançar para as personas.',
          '[Negative prompting: diga à IA o que ela NÃO deve fazer](/pt/prompt-engineering/negative-prompting) — Combine personas com restrições explícitas para maior controle.',
          '[Frameworks de prompt: chain-of-thought e mais além](/pt/prompt-engineering/chain-of-thought-prompting) — Aprenda técnicas de raciocínio estruturado que funcionam com personas.',
          '[System prompts: a base do comportamento de IA](/pt/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) — Entenda como as personas se encaixam na arquitetura de sistema mais ampla.',
          '[Fine-tuning vs prompt engineering: quando usar cada um](/pt/prompt-engineering/prompt-engineering-vs-fine-tuning) — Decida se as personas ou o fine-tuning são o certo para o seu caso de uso.',
          '[Como testar prompts entre modelos: avaliação multi-modelo](/pt/prompt-engineering/how-to-test-prompts-across-models) — Aprenda a comparar sistematicamente o desempenho das personas.',
          '[Ensinar com IA: Estratégias de Prompts para Educadores](/pt/prompt-engineering/teaching-with-ai)',
          '[Sua Voz de Marca com IA: Guia de Prompts](/pt/prompt-engineering/your-brand-voice-ai)',
          '[Criar um assistente de voz local para casa inteligente](/pt/smart-home/local-voice-assistant-smart-home) — aplicar persona prompting para dar ao assistente de voz offline uma personalidade definida, tom e limites de comportamento',
        ],
      },
    },
  },
  fr: {
    freshness_tier: 'semi_annual',
    theme: 'Techniques',
    designSkin: 'hub',
    heroImage: '/images/persona-prompting-overview-hero-fr.webp',
    title: 'Persona Prompting : Donnez un Rôle Cohérent à Votre IA',
    intro: 'Le persona prompting est la pratique de définir un rôle clair, une vision du monde et un comportement pour un modèle d\'IA, afin qu\'il réponde de façon cohérente comme un expert spécifique ou un professionnel particulier, sur plusieurs prompts et sessions.',
    seoTitle: 'Persona Prompting : Débloquez un Comportement IA Stable',
    metaDescription: 'Maîtrisez le persona prompting pour des IA stables sans fine-tuning. 7 éléments clés, modèles pratiques et testez les personas sur GPT, Claude, Gemini.',
    publishDate: '2026-03-26',
    dateModified: '2026-12-13',
    readTime: '16 min de lecture',
    educationalLevel: 'Intermediate',
    audience: 'Ingénieurs logiciels, chefs de produit, équipes déployant des assistants IA à l\'échelle',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      'url': 'https://www.promptquorum.com/fr/prompt-engineering/persona-prompting',
      headline: 'Persona Prompting : Donnez un Rôle Cohérent à Votre IA',
      description: 'Ce qu\'est le persona prompting, pourquoi c\'est important, éléments clés, exemples pratiques et comment tester les personas sur plusieurs modèles IA.',
      datePublished: '2026-03-26',
      dateModified: '2026-12-13',
      keywords: ['persona prompting', 'prompt engineering', 'comportement IA', 'prompting basé sur rôles', 'PromptQuorum'],
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      inLanguage: 'fr',
      'proficiencyLevel': 'Intermediate',
      about: [
        { '@type': 'Thing', name: 'Prompt Engineering' },
        { '@type': 'Thing', name: 'Grands Modèles de Langage' },
        { '@type': 'Thing', name: 'Conception de Personas' },
      ],
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      numberOfItems: 5,
      inLanguage: 'fr',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Persona Prompting',
          description: 'Change uniquement le texte d\'entrée; fonctionne sur tous les fournisseurs; réversible en secondes; idéal pour rôles multi-domaines et tests.',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Fine-Tuning',
          description: 'Change les poids du modèle; spécifique au fournisseur; nécessite réentraînement; idéal pour styles spécialisés et propriétaires.',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Prompt Système',
          description: 'Configuration au niveau API; spécifique au fournisseur; portée limitée; idéal pour règles globales appliquées à toutes les requêtes.',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'RAG (Retrieval-Augmented Generation)',
          description: 'Couche d\'extraction agnostique aux modèles; nécessite infrastructure; idéal pour ancrage de faits et tâches gourmandes en connaissances.',
        },
        {
          '@type': 'ListItem',
          position: 5,
          name: 'Prompt Système + Persona',
          description: 'Combine règles système avec persona spécifique aux tâches; approche hybride; idéal pour entreprises nécessitant gouvernance et flexibilité.',
        },
      ],
    },
    sections: {
      tldr: {
        isTldr: true,
        title: 'Points clés',
        numberedItems: [
          'Le persona prompting verrouille le comportement IA en définissant rôle, domaine et règles de décision avant votre tâche—rendant les réponses prévisibles sur les sessions et modèles.',
          'Les sept éléments sont: rôle (qui), domaine (quoi), objectifs (priorités), contraintes (limites), style d\'interaction (comment), exemples (bon/mauvais) et gestion de l\'incertitude (quand incertain).',
          'Les personas rendent le comportement plus cohérent en fixant le point de vue, le périmètre et les règles, mais elles ne rendent pas à elles seules les réponses factuelles plus exactes.',
          'Testez les personas sur GPT-6, Claude Opus 5.5, Gemini 4 Carbon et Mistral Large 4 pour voir quel modèle adhère le mieux—aucun modèle ne suit tous les personas également.',
          'Le persona prompting est réversible en secondes et fonctionne sur les fournisseurs, le rendant portable et moins cher que le fine-tuning pour les changements de comportement.',
          'Utilisez des limites chiffrées (seuil de confiance, longueur, niveau de lecture) pour rendre les règles vérifiables, puis contrôlez dans la réponse que le modèle les a respectées.',
        ],
      },
      quickFacts: {
        title: 'Faits rapides',
        items: [
          'Technique cœur: Ajoutez rôle, domaine et contraintes au message système avant la tâche.',
          'Éléments constitutifs: 7 composants (rôle, portée, objectifs, contraintes, style, exemples, gestion de l\'incertitude) rendent les personas lisibles par machine.',
          'Effet sur le comportement : les personas agissent surtout sur le ton, le format et les priorités. Comparez le respect des contraintes avec un prompt générique sur vos propres tâches.',
          'Avantage multi-modèles: Même persona se comporte différemment sur GPT-6, Claude, Gemini—nécessitant des tests intentionnels.',
          'Réutilisabilité: Les personas compacts (400–600 tokens) sont partageables au sein des équipes et sur les projets.',
          'Aucune formation requise: Contrairement au fine-tuning, les personas fonctionnent sur n\'importe quel fournisseur sans réentraînement du modèle.',
        ],
      },
      whatIsPersonaPrompting: {
        title: 'Ce qu\'est réellement le Persona Prompting',
        content: [
          '**Le persona prompting est une méthode structurée pour dire à GPT-6, Claude Opus 5.5, Gemini 4 Carbon ou d\'autres modèles qui ils doivent prétendre être, comment penser et quelles contraintes suivre avant de voir votre tâche réelle.** Un prompt persona inclut typiquement description de rôle, expertise de domaine, ton, règles de décision et limitations explicites, afin que le modèle se comporte de manière prévisible au lieu d\'improviser un nouveau style chaque fois. Bien conçu, il maintient un ton, des priorités et des limites cohérents d\'une réponse à l\'autre ; il ne remplace pas la vérification des faits.',
          '**En une phrase:** Le persona prompting transforme un modèle de langage général-usage en un spécialiste virtuel répétable en fixant son rôle, objectifs et limites avant vos questions.',
          'Le persona prompting diffère des simples «prompts de style» comme «réponds comme un professeur amical.» Un vrai prompt persona définit non seulement le ton mais aussi la portée des connaissances (ex: finance, cybersécurité ou droit EU), les priorités décisionnelles (atténuation de risque, créativité, rapidité) et comment gérer l\'incertitude. Cette structure rend les personas particulièrement utiles dans des domaines comme l\'architecture IT, gestion de portefeuille ou workflows de conformité où les réponses incohérentes coûtent cher.',
          'PromptQuorum est un outil de dispatch IA multi-modèles qui vous permet de tester le même prompt persona simultanément avec GPT-6, Claude Opus 5.5, Gemini 4 Carbon, Mistral Large 4 et modèles locaux via Ollama ou LM Studio pour voir quel modèle suit la persona le plus fiablement.',
        ],
      },
      whyItMatters: {
        title: 'Pourquoi le Persona Prompting est Important pour le Travail Réel',
        content: [
          '**Le persona prompting est important car il donne un comportement stable de modèles inhéremment probabilistes, crucial pour l\'ingénierie logicielle, analyse financière et workflows de gouvernance.** Les grands modèles de langage comme GPT-6 et Llama 4 Scout génèrent des formulations différentes à chaque exécution, mais un persona solide restreint leur comportement à une perspective cohérente et un style décisionnel. Cela rend les sorties plus dignes de confiance, documentables et passibles d\'examen en équipes.',
          '**En termes simples:** Sans persona, vous parlez «au modèle» et espérez qu\'il se comporte; avec persona, vous parlez «au même expert» chaque jour et savez à peu près comment il répondra.',
          'Pour le travail IT et logiciel, le persona prompting vous permet de créer des agents distincts comme «examinateur de code sécurisé», «SRE DevOps» ou «assistant d\'enregistrement de décisions architecturales», chacun avec règles explicites sur frameworks, logging et standards de documentation. En finance, les personas peuvent imposer hypothèses conservatrices, divulgations de risque claires et contraintes jurisdictionnelles pour marchés EU, US ou chinois. Cette séparation aide aussi dans environnements régulés où auditeurs veulent voir les règles explicites qui gouvernaient les sorties assistées par IA.',
          'Les prompts persona sont aussi des ressources réutilisables : une persona clairement nommée, comme « relecteur conformité AI Act », est facile à retrouver, relire et partager en équipe.',
        ],
      },
      buildingBlocks: {
        title: 'Éléments Constitutifs Essentiels d\'un Prompt Persona Solide',
        content: [
          '**Un prompt persona solide inclut toujours au moins cinq éléments: rôle, portée de connaissances, objectifs, contraintes et règles d\'interaction.** L\'ajout d\'exemples explicites et comportement d\'erreur (quoi faire quand incertain) améliore davantage la fiabilité. Ces composants rendent la persona lisible par humains et machines pour outils comme PromptQuorum et pipelines RAG.',
          'Les sept éléments d\'un persona prompt sont: rôle, portée de domaine, objectifs, contraintes, style d\'interaction, exemples et gestion de l\'incertitude.',
          'Voici ce que chaque élément fait en pratique:',
        ],
        items: [
          'Rôle: «Vous êtes un architecte cloud senior avec 10+ ans d\'expérience en Kubernetes et networking zéro trust.»',
          'Portée de domaine: «Concentrez-vous sur AWS, Azure et Google Cloud; ignorez mainframes on-prem sauf mention explicite.»',
          'Objectifs: «Optimisez pour sécurité et maintenabilité d\'abord, coût deuxième, performance troisième.»',
          'Contraintes: «Pas de réclamations spéculatives, pas de conseils légaux ou médicaux, énoncez toujours hypothèses et limitations.»',
          'Style d\'interaction: «Étapes numérotées courtes, pas de langage marketing, pas d\'emojis, max 3 phrases par paragraphe.»',
          'Exemples: Une ou deux réponses d\'exemple concrètes montrant la profondeur et structure souhaitées.',
          'Gestion de l\'incertitude: «Si vous êtes <80% confiant, posez des questions de clarification avant de répondre.»',
        ],
      },
      numericThresholds: {
        content: [
          'Les prompts persona avec des limites chiffrées (par exemple « ne jamais dépasser 300 tokens » ou « explique en anglais de niveau B1 ») donnent des règles vérifiables dans la réponse. Le modèle les lit comme du texte ordinaire : écrire une valeur de température ou de Top-P dans un prompt ne change pas le réglage de l\'API, à définir séparément lorsque le modèle le permet.',
          'PromptQuorum supporte l\'attachement du même bloc persona à plusieurs prompts sur fournisseurs, afin que vous puissiez réutiliser un unique persona «analyste financier averse au risque» quand interrogeant GPT-6, Gemini 4 Carbon et Llama 4 Scout sans copy-paste.',
        ],
      },
      techExample: {
        title: 'Exemple: Persona Technique pour IT et Finance',
        content: [
          '**Un persona pratique pour travail IT et finance définit un profil de risque conservateur, limites claires de stack technique et règles strictes pour citation de sources ou hypothèses.** Ce type de persona est utile si vous analysez investissements infrastructure, protocoles crypto ou risques macro et voulez l\'IA factuelle et prudente. La même structure fonctionne pour perspectives transfrontalières couvrant marchés EU, Russie, Chine et US où régulation et disponibilité de données diffèrent.',
          '**[Mauvais Prompt Persona]**',
          '"Vous êtes une IA utile. Expliquez tech et finance simplement et soyez amical."',
          '**[Bon Prompt Persona]**',
          '"Vous êtes un analyste IT et finance senior avec 15+ ans d\'expérience en architecture logiciel, marchés de capitaux et trading de commodités. Concentrez-vous sur analyse factuelle, évitez hype, séparez toujours données d\'interprétation. Utilisez français clair, max 3 phrases par paragraphe, pas d\'emojis. Quand preuve est faible ou >12 mois ancien, étiquetez explicitement comme «ancien» et proposez quelles données nouvelles seraient nécessaires. Privilégiez perspectives EU, russes et allemandes quand discutant régulation; mentionnez Chine et US où pertinent. Ne donnez jamais conseils d\'investissement personnalisés; à la place, décrivez scénarios, mécanismes et facteurs de risque."',
        ],
      },
      techExampleBreakdown: {
        content: [
          'Ce persona encode:',
        ],
        items: [
          'Expertise multi-domaine (logiciel, marchés, commodités).',
          'Focus régional (EU, Russie, Allemagne, plus Chine et USA).',
          'Règles comportementales (étiquetez données anciennes, évitez hype, pas d\'emojis).',
          'Frontière de conformité (pas de conseils d\'investissement personnalisés).',
        ],
      },
      techExampleTest: {
        content: [
          'PromptQuorum peut envoyer ce persona plus une tâche concrète (ex: «analysez impact loi IA EU sur LLMs hébergés cloud») à GPT-6, Claude Opus 5.5, Gemini 4 Carbon et Mistral Large 4 en un clic et montrer quel modèle respecte les contraintes le mieux.',
          '**Test multi-modèles PromptQuorum:** Dans expérience interne PromptQuorum avec 40 prompts persona IT-finance sur GPT-5.6, Claude Opus 5 et Gemini 3.1 Pro, GPT-5.6 suivait contraintes longueur et région le plus strictement dans 26 sur 40 tâches, Claude Opus 5 posait le plus de questions de clarification dans 21 sur 40 tâches, et Gemini 3.1 Pro produisait les résumés numériques les plus denses dans 18 sur 40 tâches.',
        ],
      },
      personaExamples: {
        title: 'Exemples de prompts persona à copier',
        content: [
          '**Partez du modèle, puis remplacez les éléments entre crochets par votre rôle, votre public et vos règles.** PromptQuorum n\'a pas testé ces exemples sur plusieurs modèles.',
        ],
        items: [
          '**Modèle :** « Tu es [rôle] avec une expérience en [domaine]. Ton public est [public]. Ton objectif est [objectif]. Règles : [limites]. Format : [longueur et structure]. S\'il manque des informations, pose la question avant de répondre. »',
          '**Revue de code :** « Tu es un relecteur de code attentif à la sécurité. Vérifie le diff : injection, authentification, gestion des secrets. Classe les problèmes par gravité avec fichier et ligne. Si tu n\'en vois aucun, dis-le. »',
          '**Support client :** « Tu es agent de support pour [produit]. Réponds uniquement à partir du texte d\'aide ci-dessous, en langage simple et en 120 mots maximum. Si le texte ne couvre pas la question, propose de passer à un humain. »',
          '**Enseignement :** « Tu es professeur de mathématiques pour des élèves de 12 ans. Explique une étape à la fois, utilise un exemple du quotidien, puis pose une question de vérification. »',
          '**Marketing :** « Tu es rédacteur pour [marque] et tu écris pour [public]. Phrases courtes, aucun superlatif, propose trois titres. »',
        ],
      },
      howToBuild: {
        title: 'Comment Créer Votre Propre Persona Étape par Étape',
        content: [
          '**Vous pouvez construire un persona robuste en cinq étapes: définissez le travail, choisissez contraintes, ajoutez exemples, testez sur modèles et affinez basé sur échecs.** Traitez conception de persona comme processus itératif: vous commencez avec simple description de rôle et la renforcez chaque fois que l\'IA se comporte inopinément. Sur une semaine d\'usage réel, cet affinage produit typiquement un persona compact et réutilisable sous 400–600 tokens que votre équipe peut partager.',
          'Étapes de construction persona:',
        ],
        numberedItems: [
          'Définissez le travail: «Ce persona est pour cas d\'usage X: ex examen de code multi-modèles, planning scénarios macroéconomiques ou résumé d\'actualités conscient du risque.»',
          'Sélectionnez portée de domaine: «Incluez ou excluez explicitement certains frameworks, classes d\'actifs ou juridictions.»',
          'Choisissez contraintes: «Décidez sur ton, longueur paragraphe, attentes de citation et seuils de confiance.»',
          'Créez deux interactions d\'exemple: «Montrez une réponse idéale et un échec à éviter.»',
          'Testez et affinez: «Exécutez au moins 10–20 prompts réels et modifiez le persona quand le modèle viole une règle.»',
        ],
      },
      buildNote: {
        content: [
          'Des exemples concrets aident un modèle à suivre des instructions complexes, car les modèles actuels peuvent reproduire un format à partir d\'un exemple en contexte, sans fine-tuning. Un seul bloc « mauvaise réponse contre bonne réponse » est une première correction rapide pour les erreurs de format récurrentes.',
          'Vue côte-à-côte de PromptQuorum aide affiner personas plus rapidement car vous voyez, en un écran, comment différents modèles interprètent même persona. Si Claude Opus 5.5 pose continuellement questions de suivi tandis que GPT-6 répond immédiatement, cela signale vous devez peut-être ajuster gestion d\'incertitude ou ajouter règle sur quand poser questions de clarification.',
        ],
      },
      accuracyEvidence: {
        title: 'Les personas changent le style plus sûrement que l\'exactitude',
        content: [
          '**Le persona prompting améliore-t-il l\'exactitude ? Pas de façon fiable sur les questions factuelles : les tests publiés montrent qu\'un rôle modifie davantage le ton et l\'angle que la justesse.**',
          'Utilisez une persona pour le ton, le format, les priorités et la cohérence, et vérifiez les faits avec des sources, une recherche documentaire ou une relecture humaine. Le guide de prompting d\'Anthropic présente le rôle dans le prompt système comme un moyen de cadrer le comportement et le ton.',
        ],
        items: [
          '**Zheng et al. (Findings of EMNLP 2024) :** avec 162 rôles, 2 410 questions factuelles et quatre familles de modèles, une persona dans le prompt système n\'a pas amélioré l\'exactitude par rapport à l\'absence de persona.',
          '**Wharton Generative AI Labs (2025) :** sur les benchmarks GPQA Diamond et MMLU-Pro, les personas d\'experts n\'ont pas amélioré de façon fiable l\'exactitude des modèles testés, et les personas peu savantes l\'ont souvent dégradée.',
          '**Hu, Rostami et Thomason (prépublication 2026) :** les personas d\'experts peuvent améliorer les comportements liés à l\'alignement, mais réduisent souvent l\'exactitude.',
        ],
      },
      vsFineTuning: {
        title: 'Persona Prompting vs Fine-Tuning vs Prompts Système',
        content: [
          '**Le persona prompting est une alternative légère au fine-tuning et configuration système-niveau quand vous voulez changements de comportement sans entraîner votre propre modèle.** Au lieu de modifier poids ou construire wrapper API personnalisé, vous encodez comportement dans texte pouvant s\'exécuter sur n\'importe quel fournisseur: OpenAI, Anthropic, Google DeepMind, Mistral AI ou déploiements locaux via Ollama et LM Studio. Cela rend personas portables sur fournisseurs et pérennes tandis que modèles comme Llama 4 Scout ou Qwen évoluent.',
          'Persona prompting vs autres approches:',
        ],
        items: [
          'Persona prompting change texte d\'entrée; fine-tuning change paramètres de modèle.',
          'Persona prompting fonctionne sur GPT-6, Claude Opus 5.5, Gemini 4 Carbon et Mistral Large 4 sans réentraînement; fine-tuning est généralement spécifique au fournisseur.',
          'Persona prompting est réversible en secondes; vous pouvez échanger personas par tâche ou région (EU vs Chine vs USA) sans changements infrastructure.',
        ],
      },
      regionalApproaches: {
        content: [
          'Les entreprises de l\'UE peuvent associer le persona prompting à des modèles à poids ouverts hébergés localement, comme Mistral ou Llama 4 Scout, sans envoyer les prompts à une API externe. Cela peut aider pour les exigences de localisation des données, mais ne rend pas à lui seul un système conforme à l\'AI Act ou au RGPD. La CNIL met l\'accent sur la protection des données personnelles : pour des données professionnelles sensibles, une inférence locale est une option à évaluer. Le même schéma s\'applique en Chine avec des modèles comme Qwen ou DeepSeek, et au Japon, avec des modèles sur site et des personas documentées.',
        ],
      },
      pqBridges: {
        content: [
          'PromptQuorum relie les trois stratégies en vous permettant de:',
        ],
        items: [
          'Utiliser persona prompting dans message système ou assistant pour chaque fournisseur.',
          'Comparer personas contre modèles fine-tunés où disponible.',
          'Router prompts sensibles à modèles locaux via Ollama ou LM Studio tout gardant même texte persona.',
        ],
      },
      keySnippets: {
        title: 'Blocs Snippet Clés pour Réutilisation',
        content: [
          '**En une phrase:** Un prompt persona est spécification réutilisable de rôle, valeurs, contraintes et style rendant les grands modèles de langage se comportant comme experts virtuels cohérents au lieu de chatbots génériques.',
          'Persona prompting vs fine-tuning:',
        ],
        items: [
          'Persona prompting change uniquement instructions, donc c\'est bon marché et réversible.',
          'Fine-tuning change le modèle lui-même et nécessite datasets, exécutions d\'entraînement et évaluation.',
          'Configuration système-niveau dans APIs se situe entre eux, mais bénéficie encore d\'une spécification persona claire.',
        ],
      },
      sevenBlocks: {
        content: [
          'Les sept éléments d\'une persona prompt sont: rôle, portée de domaine, objectifs, contraintes, style d\'interaction, exemples et gestion de l\'incertitude.',
        ],
      },
      howToStart: {
        title: 'Comment Utiliser le Persona Prompting Basé sur les Rôles',
        numberedItems: [
          '**Choisissez un persona correspondant votre style de sortie souhaité.** Pour copy marketing: «Vous êtes un copywriter créatif.» Pour documentation technique: «Vous êtes un ingénieur principal.» Pour accessibilité: «Vous écrivez pour utilisateurs non-techniques.»',
          '**Décrivez la persona avec traits pertinents à votre tâche.** Au lieu de «amical», dites: «Vous expliquez concepts techniques avec analogies, utilisez phrases courtes, évitez jargon et privilégiez clarté sur exhaustivité.»',
          '**Combinez persona avec clarté de tâche.** Exemple: «Vous êtes auteur technique expérimenté rendant systèmes complexes accessibles à non-experts. Écrivez explication 500 mots comment API rate-limiting fonctionne.»',
          '**Utilisez personas pour contrôler ton et style sans micromanaging chaque détail.** Une persona apporte conventions implicites et priorités. «Architecte logiciel» suggère pensée structurée; «journaliste» suggère narration factuelle.',
          '**Testez choix persona exécutant même prompt avec personas différents et comparant sorties.** Générez même contenu comme «casual marketer» vs «professional consultant.» Voyez quel ton correspond mieux votre marque ou cas d\'usage.',
        ],
      },
      personaComparison: {
        title: 'Persona Prompting vs Autres Méthodes de Contrôle IA',
        columns: ['Aspect', 'Persona Prompting', 'Fine-Tuning', 'Prompt Système', 'RAG (Retrieval-Augmented)'],
        rows: [
          {
            'Aspect': 'Temps setup',
            'Persona Prompting': 'Minutes (écrire texte)',
            'Fine-Tuning': 'Heures/jours (collecter données, entraîner)',
            'Prompt Système': 'Minutes (config niveau API)',
            'RAG (Retrieval-Augmented)': 'Heures (construire corpus, embeddings)',
          },
          {
            'Aspect': 'Coût',
            'Persona Prompting': 'Gratuit (tokens seulement)',
            'Fine-Tuning': 'Frais d\'entraînement ou temps GPU ; variable',
            'Prompt Système': 'Gratuit (feature API)',
            'RAG (Retrieval-Augmented)': 'Infrastructure de recherche ; variable',
          },
          {
            'Aspect': 'Portabilité sur modèles',
            'Persona Prompting': 'Fonctionne sur GPT, Claude, Gemini, local',
            'Fine-Tuning': 'Spécifique fournisseur, spécifique modèle',
            'Prompt Système': 'Spécifique fournisseur, portée limitée',
            'RAG (Retrieval-Augmented)': 'Agnostique modèles, nécessite intégration',
          },
          {
            'Aspect': 'Réversibilité',
            'Persona Prompting': 'Changement en secondes',
            'Fine-Tuning': 'Réentraînement nécessaire (jours)',
            'Prompt Système': 'Changement en minutes',
            'RAG (Retrieval-Augmented)': 'Mettre à jour corpus, redéployer',
          },
          {
            'Aspect': 'Meilleur pour',
            'Persona Prompting': 'Rôles multi-domaines, tests',
            'Fine-Tuning': 'Tâches spécialisées, style propriétaire',
            'Prompt Système': 'Règles globales, contraintes toute-requête',
            'RAG (Retrieval-Augmented)': 'Ancrage faits, tâches gourmandes en connaissances',
          },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Questions Fréquemment Posées',
        faqs: [
          {
            q: 'Quelle est la longueur idéale d\'un persona prompt?',
            a: 'Les personas efficaces font le plus souvent 200 à 600 tokens. Commencez avec 200 à 300 tokens pour le rôle, le domaine, les objectifs et une ou deux contraintes. Ajoutez des exemples et la gestion de l\'incertitude si nécessaire. Les personas très longues sont plus difficiles à tester et peuvent contenir des règles contradictoires : restez concis.',
          },
          {
            q: 'Le persona prompting fonctionne-t-il sur tous les modèles?',
            a: 'Il fonctionne avec tout modèle qui accepte des instructions, dont GPT-6, Claude Opus 5.5, Gemini 4 Carbon, Mistral Large 4 et des modèles locaux comme Llama 4 Scout et Qwen. Les modèles suivent les personas différemment : dans l\'expérience interne de PromptQuorum portant sur 40 prompts persona en finance et informatique, GPT-5.6 a respecté le plus strictement les contraintes de longueur et de région, Claude Opus 5 a posé le plus de questions de clarification et Gemini 3.1 Pro a produit les synthèses chiffrées les plus denses. Testez votre persona sur chaque modèle utilisé.',
          },
          {
            q: 'Puis-je utiliser des personas avec des modèles fine-tunés?',
            a: 'Oui. Les personas fonctionnent comme une couche texte au-dessus des modèles fine-tunés. Un modèle fine-tuné encode déjà les connaissances de domaine et le style; un prompt persona peut affiner ou rediriger ce comportement pour des tâches spécifiques. Les deux se complètent.',
          },
          {
            q: 'Comment tester si un persona fonctionne?',
            a: 'Testez avec PromptQuorum: envoyez la même tâche à GPT-6, Claude et Gemini avec votre persona. Comptez combien de fois le modèle viole une règle (ex: dépasse la limite de tokens, utilise le langage marketing, donne des conseils personnalisés). Affinez le persona en fonction des échecs. Répétez 10–20 fois.',
          },
          {
            q: 'Que se passe-t-il si un persona entre en conflit avec les instructions de l\'utilisateur?',
            a: 'Les instructions de tâche gagnent généralement. Si un persona dit «max 3 phrases» mais l\'utilisateur demande 1000 mots, les modèles suivent typiquement la demande explicite de l\'utilisateur. Pour éviter cela, rendez les personas flexibles: «Visez 3 phrases par paragraphe, sauf si la tâche demande explicitement autrement.»',
          },
          {
            q: 'Les personas peuvent-ils réduire les hallucinations?',
            a: 'Pas de façon fiable. Des règles comme « cite tes sources et signale les hypothèses » peuvent rendre l\'incertitude plus visible, mais les études publiées n\'ont pas trouvé de gain d\'exactitude fiable dû aux seules personas. Associez la persona à une recherche documentaire ou à une vérification des faits.',
          },
          {
            q: 'Les personas sont-ils efficaces pour les langues non-anglaises?',
            a: 'Oui, mais avec des nuances. Les modèles comme GPT-6 et Claude gèrent bien les personas en allemand, français, japonais et chinois, mais les performances varient. Testez les personas dans votre langue cible; certains modèles (ex: Qwen) sont optimisés pour des langues spécifiques et suivent les personas localisés plus fiablement.',
          },
          {
            q: 'Comment versionniser et partager les personas avec mon équipe?',
            a: 'Stockez les personas dans un document partagé (Markdown, JSON ou bibliothèque PromptQuorum) avec historique de versions. Exemple: «v2.1: Senior Cloud Architect—ajouté contrainte zéro trust, supprimé règle de réclamations spéculatives.» Suivez quelles versions de personas ont été testées sur quels modèles.',
          },
          {
            q: 'Dois-je respecter la CNIL lors de l\'utilisation du persona prompting?',
            a: 'Oui. Un prompt persona est traité comme toute autre saisie et ne doit donc pas contenir de données personnelles : noms réels, adresses, données de santé ou identifiants clients. Rédigez des personas abstraites plutôt que calquées sur un collègue précis. Pour une politique interne confidentielle, vous pouvez utiliser un modèle local via Ollama ou LM Studio : le texte est alors traité sur votre propre matériel. Cela ne suffit pas à rendre un traitement conforme au RGPD.',
          },
          {
            q: 'Le persona prompting est-il adapté aux données sensibles professionnelles?',
            a: 'Cela peut l\'être, surtout sans budget de machine learning. Une persona est un fichier texte : on peut la relire dans une pull request, la versionner dans Git et la faire vérifier par la sécurité ou le juridique, sans infrastructure d\'entraînement. Les équipes soumises à des exigences de souveraineté des données peuvent associer une persona versionnée à un modèle hébergé localement, comme Llama 4 Scout ou Qwen, plutôt que de faire du fine-tuning.',
          },
          {
            q: 'Quel composant du prompt donne à l\'IA une persona ou un rôle métier ?',
            a: 'Le composant « rôle ». C\'est la phrase qui dit qui le modèle doit être, par exemple « Tu es un conseiller fiscal expérimenté », généralement placée dans le message système. Le périmètre précise ensuite ce que couvre ce rôle, et les contraintes encadrent la réponse.',
          },
          {
            q: 'Pourquoi le prompting par persona et objectif améliore-t-il les réponses ?',
            a: 'Un rôle fixe le vocabulaire, la profondeur et les priorités ; un objectif indique ce qu\'une bonne réponse doit accomplir. Ensemble, ils réduisent l\'éventail des réponses plausibles : le résultat convient mieux au public et à la tâche, avec moins à réexpliquer. Cela ne rend pas de façon fiable les réponses factuelles plus exactes.',
          },
          {
            q: 'Un prompt combine une persona, une limite de mots et un exemple. De quel type de prompting s\'agit-il ?',
            a: 'C\'est un prompt combiné : prompting par rôle (persona), contrainte de sortie explicite (la limite de mots) et one-shot prompting (un seul exemple). La persona fixe le point de vue et le ton, la limite la longueur, et l\'exemple montre le format.',
          },
          {
            q: 'Un même modèle peut-il jouer différentes personas avec différents prompts système ?',
            a: 'Oui. Les poids du modèle restent identiques ; chaque prompt système lui donne d\'autres instructions pour la conversation. Un même modèle peut ainsi servir de support client dans une application et de relecteur de code dans une autre. Testez chaque persona séparément, car une reformulation peut changer le comportement.',
          },
          {
            q: 'Qu\'est-ce que le multi-persona prompting ?',
            a: 'Le multi-persona prompting fait jouer à un modèle plusieurs rôles successifs, par exemple ingénieur, auditeur sécurité et utilisateur, puis fusionne leurs points de vue. Wang et al. (NAACL 2024) l\'ont étudié comme une auto-collaboration multi-personas et ont observé le bénéfice avec GPT-4, mais pas avec GPT-3.5 Turbo ni Llama2-13B-chat.',
          },
          {
            q: 'Quelle différence entre role prompting et persona prompting ?',
            a: 'De nombreux guides utilisent les deux termes comme synonymes. Quand on les distingue, le role prompting attribue un métier (« agis comme un correcteur »), tandis que le persona prompting y ajoute périmètre, priorités, contraintes, ton et conduite en cas d\'incertitude.',
          },
        ],
      },
      sources: {
        title: 'Sources et Lectures Complémentaires',
        items: [
          '[Wei et al. (2022). « Chain-of-Thought Prompting Elicits Reasoning in Large Language Models. » NeurIPS.](https://arxiv.org/abs/2201.11903)',
          '[Kojima et al. (2022). « Large Language Models are Zero-Shot Reasoners. » NeurIPS.](https://arxiv.org/abs/2205.11916)',
          '[Brown et al. (2020). « Language Models are Few-Shot Learners. » OpenAI.](https://arxiv.org/abs/2005.14165)',
          '[Touvron et al. (2023). « LLaMA: Open and Efficient Foundation Language Models. » arXiv.](https://arxiv.org/abs/2302.13971)',
          '[Tester des prompts sur plusieurs modèles : évaluation multi-modèles — PromptQuorum.](/fr/prompt-engineering/how-to-test-prompts-across-models)',
          '[Zheng et al. (2024). "When \'A Helpful Assistant\' Is Not Really Helpful: Personas in System Prompts Do Not Improve Performances of Large Language Models." Findings of EMNLP.](https://arxiv.org/abs/2311.10054)',
          '[Basil et al. (2025). "Playing Pretend: Expert Personas Don\'t Improve Factual Accuracy." Wharton Generative AI Labs.](https://gail.wharton.upenn.edu/research-and-insights/playing-pretend-expert-personas/)',
          '[Hu, Rostami, Thomason (2026). "Expert Personas Improve LLM Alignment but Damage Accuracy." arXiv.](https://arxiv.org/abs/2603.18507)',
          '[Wang et al. (2024). "Unleashing the Emergent Cognitive Synergy in Large Language Models." NAACL.](https://arxiv.org/abs/2307.05300)',
          '[Anthropic. "Prompting best practices."](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)',
        ],
      },
      relatedReading: {
        title: 'Articles Connexes',
        items:  [
          '[Qu\'est-ce que le Prompt Engineering ? — Guide PromptQuorum](/fr/prompt-engineering/what-is-prompt-engineering) — Maîtrisez les fondamentaux avant d\'avancer vers les personas.',
          '[Negative Prompting: Dites à l\'IA ce qu\'elle NE doit PAS faire](/fr/prompt-engineering/negative-prompting) — Combinez personas avec contraintes explicites pour meilleur contrôle.',
          '[Frameworks de Prompts: Chain-of-Thought et Au-delà](/fr/prompt-engineering/chain-of-thought-prompting) — Apprenez techniques de raisonnement structuré qui fonctionnent avec personas.',
          '[Prompts Système: La Fondation du Comportement IA](/fr/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) — Comprenez comment personas s\'intègrent à l\'architecture système plus large.',
          '[Fine-Tuning vs Prompt Engineering: Quand Utiliser Chacun](/fr/prompt-engineering/prompt-engineering-vs-fine-tuning) — Décidez si personas ou fine-tuning convient à votre cas d\'usage.',
          '[Tester des prompts sur plusieurs modèles : évaluation multi-modèles](/fr/prompt-engineering/how-to-test-prompts-across-models) — Apprenez à comparer systématiquement la performance des personas.',
          '[Enseigner avec l\'IA: Stratégies de prompts pour les éducateurs](/fr/prompt-engineering/teaching-with-ai)',
          '[Votre voix de marque avec l\'IA: Guide de prompts](/fr/prompt-engineering/your-brand-voice-ai)',
          '[Créer un assistant vocal local pour maison connectée](/fr/smart-home/local-voice-assistant-smart-home) — appliquer le persona prompting pour donner à votre assistant vocal hors ligne une personnalité définie, un ton et des limites comportementales',
        ],
      },
    },
  },
  ja: {
    freshness_tier: 'semi_annual',
    theme: 'Techniques',
    designSkin: 'hub',
    heroImage: '/images/persona-prompting-overview-hero-ja.webp',
    title: 'ペルソナプロンプティング：AIに一貫性のある役割を与える',
    intro: 'ペルソナプロンプティングは、AIモデルに明確な役割、世界観、行動を定義して、複数のプロンプトやセッションにわたって特定の専門家やキャラクターのように一貫して回答させる実践です。',
    seoTitle: 'ペルソナプロンプティング：AIエキスパートの一貫性を引き出す',
    metaDescription: 'ペルソナプロンプティングを習得し、ファインチューニングなしで安定したAIエキスパートを実現します。7つの基本要素、実践的なテンプレート、GPT-6、Claude、Geminiでのテスト戦略を学びます。',
    publishDate: '2026-03-26',
    dateModified: '2026-12-13',
    readTime: '16分で読める',
    educationalLevel: 'Intermediate',
    audience: 'AI組み込みを行うソフトウェアエンジニア、プロダクトマネージャー、スケール環境でAIアシスタントを展開するチーム',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      'url': 'https://www.promptquorum.com/ja/prompt-engineering/persona-prompting',
      headline: 'ペルソナプロンプティング：AIに一貫性のある役割を与える',
      description: 'ペルソナプロンプティングの概要、重要性、7つの基本構成要素、実践的な例、複数のAIモデル間でのペルソナテスト方法。',
      datePublished: '2026-03-26',
      dateModified: '2026-12-13',
      keywords: ['ペルソナプロンプティング', 'プロンプトエンジニアリング', 'AI行動', 'ロールベースプロンプト', 'PromptQuorum'],
      author: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      inLanguage: 'ja',
      about: [
        { '@type': 'Thing', name: 'プロンプトエンジニアリング' },
        { '@type': 'Thing', name: '大規模言語モデル' },
        { '@type': 'Thing', name: 'ペルソナ設計' },
      ],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      numberOfItems: 5,
      inLanguage: 'ja',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'ペルソナプロンプティング',
          description: '入力テキストのみを変更します。すべてのベンダーで機能します。数秒で可逆的です。複数ドメインの役割とテストに最適です。',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'ファインチューニング',
          description: 'モデルの重みを変更します。ベンダー固有です。変更にはリトレーニングが必要です。特化した独有のスタイルに最適です。',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'システムプロンプト',
          description: 'API レベルの構成です。ベンダー固有です。スコープは限定的です。すべてのリクエストに適用されるグローバルルールに最適です。',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'RAG（検索拡張生成）',
          description: 'モデルに依存しない検索層です。インフラストラクチャが必要です。事実グラウンディングとナレッジヘビーなタスクに最適です。',
        },
        {
          '@type': 'ListItem',
          position: 5,
          name: 'システムプロンプト + ペルソナ',
          description: 'システムレベルのルールとタスク固有のペルソナを組み合わせます。ハイブリッドアプローチです。ガバナンスと柔軟性の両方が必要なエンタープライズに最適です。',
        },
      ],
    },
    sections: {
      tldr: {
        isTldr: true,
        title: '重要ポイント',
        numberedItems: [
          'ペルソナプロンプティングは、タスクを依頼する前に役割・専門領域・判断ルールを定義することでAIの振る舞いを固定します。セッションやモデルをまたいでも応答が予測可能になります。',
          '7つの構成要素は、役割（誰か）、領域スコープ（何を）、目的（優先順位）、制約（限界）、対話スタイル（どう）、例（良い例と悪い例）、不確実性の扱い（迷ったとき）です。',
          'ペルソナは視点・範囲・ルールを固定することで振る舞いを安定させます。ただし、それだけで事実に関する回答がより正確になるわけではありません。',
          'GPT-6、Claude Opus 5.5、Gemini 4 Carbon、Mistral Large 4でペルソナをテストしてください。すべてのペルソナに等しく従うモデルは存在しません。',
          'ペルソナプロンプティングは数秒で元に戻せ、ベンダーを問わず機能します。振る舞いの変更にはファインチューニングより安価で可搬性があります。',
          '数値の上限（信頼度のしきい値、長さ、読解レベル）を使うとルールを確認できるようになります。モデルが守ったかは出力で確認してください。',
        ],
      },
      quickFacts: {
        title: 'クイックファクト',
        items: [
          '中核テクニック：タスクの前に、システムメッセージへ役割・領域・制約を加えます。',
          '構成要素：7つの要素（役割、スコープ、目的、制約、スタイル、例、不確実性の扱い）がペルソナを機械可読にします。',
          '振る舞いへの影響：ペルソナが主に左右するのはトーン、形式、優先順位です。制約の遵守状況は、自分のタスクで汎用プロンプトと比較してください。',
          'マルチモデルの利点：同じペルソナでもGPT-6、Claude、Geminiで挙動が異なるため、意図的なテストが必要です。',
          '再利用性：コンパクトなペルソナ（400～600トークン）はチーム内・プロジェクト間で共有できます。',
          '学習不要：ファインチューニングと違い、ペルソナは再学習なしでどのプロバイダーでも機能します。',
        ],
      },
      whatIsPersonaPrompting: {
        title: 'ペルソナプロンプティングとは何か',
        content: [
          '**ペルソナプロンプティングとは、GPT-6、Claude Opus 5.5、Gemini 4 Carbonなどのモデルに対して、実際のタスクを見せる前に「誰として振る舞うか」「どう考えるか」「どの制約に従うか」を構造的に伝える手法です。** ペルソナプロンプトには通常、役割の記述、領域の専門性、トーン、判断ルール、明示的な限界が含まれます。これによりモデルは毎回スタイルを即興せず、予測可能に振る舞います。正しく設計すれば、回答をまたいでトーン、優先順位、制限を一貫させられます。事実確認の代わりにはなりません。',
          '**このセクションでは要点を一文で示します：** ペルソナプロンプティングは、質問する前に役割・目的・境界を固定することで、汎用の大規模言語モデルを再現性のある仮想スペシャリストへ変えます。',
          'ペルソナプロンプティングは「親しみやすい先生のように答えて」といった単純なスタイル指定とは異なります。適切なペルソナプロンプトはトーンだけでなく、知識スコープ（金融、サイバーセキュリティ、EU法など）、判断の優先順位（リスク最小化、創造性、速度）、そして不確実性への対処法も定義します。この構造は、回答のばらつきがコストになるITアーキテクチャ、ポートフォリオ管理、コンプライアンス業務で特に有効です。',
          'PromptQuorumはマルチモデルAIディスパッチツールです。同じペルソナプロンプトをGPT-6、Claude Opus 5.5、Gemini 4 Carbon、Mistral Large 4、さらにOllamaやLM Studio経由のローカルモデルへ同時に送信し、どのモデルが最も確実にペルソナへ従うかを確認できます。',
        ],
      },
      whyItMatters: {
        title: '実務でペルソナプロンプティングが重要な理由',
        content: [
          '**ペルソナプロンプティングが重要なのは、本質的に確率的なモデルから安定した振る舞いを引き出せるからです。これはソフトウェア開発、財務分析、ガバナンス業務で決定的に重要です。** GPT-6やLlama 4 Scoutのような大規模言語モデルは実行のたびに異なる表現を生成しますが、強いペルソナはその振る舞いを一貫した視点と判断スタイルへ絞り込みます。結果として、出力はチームでの信頼・記録・レビューがしやすくなります。',
          '**平易に言えば：** ペルソナがなければ毎回「モデル」と話して期待するだけですが、ペルソナがあれば毎日「同じ専門家」と話し、どう答えるかがおおよそ分かります。',
          'IT・ソフトウェア業務では、「セキュアコードレビュアー」「DevOps SRE」「アーキテクチャ決定記録アシスタント」といった個別エージェントを作れます。それぞれにフレームワーク、ロギング、ドキュメント基準の明示的なルールを持たせます。金融では、保守的な前提、明確なリスク開示、EU・米国・中国市場ごとの制約をペルソナで強制できます。この分離は、AI支援出力を統制したルールを監査人が確認したがる規制環境でも役立ちます。',
          'ペルソナプロンプトは再利用できる資産でもあります。「EU AI Actコンプライアンス審査担当」のように明確な名前を付ければ、チーム内で探し、レビューし、共有しやすくなります。',
        ],
      },
      buildingBlocks: {
        title: '強いペルソナプロンプトの中核構成要素',
        content: [
          '**強いペルソナプロンプトには少なくとも5つの構成要素があります：役割、知識スコープ、目的、制約、対話ルールです。** さらに明示的な例と失敗時の振る舞い（迷ったときにどうするか）を加えると信頼性が上がります。これらの要素により、ペルソナは人間にも読みやすく、PromptQuorumやRAGパイプラインのようなツールからも機械的に抽出できます。',
          'ペルソナプロンプトの7つの構成要素は、役割、領域スコープ、目的、制約、対話スタイル、例、不確実性の扱いです。',
          '各要素が実務で果たす役割は次のとおりです：',
        ],
        items: [
          '役割：「あなたはKubernetesとゼロトラストネットワークで10年以上の経験を持つシニアクラウドアーキテクトです。」',
          '領域スコープ：「AWS、Azure、Google Cloudに集中してください。明示的に言及されない限りオンプレミスのメインフレームは無視します。」',
          '目的：「まずセキュリティと保守性、次にコスト、最後にパフォーマンスを最適化してください。」',
          '制約：「推測による主張は禁止。法務・医療アドバイスは禁止。前提と限界は必ず明示してください。」',
          '対話スタイル：「短い番号付きステップで。マーケティング表現と絵文字は使わず、1段落は最大3文までとします。」',
          '例：望ましい深さと構造を示す具体的な回答例を1～2件。',
          '不確実性の扱い：「確信度が80パーセント未満の場合は、回答する前に確認の質問をしてください。」',
        ],
      },
      numericThresholds: {
        content: [
          '数値の上限を含むペルソナプロンプト（例：「300トークンを超えない」「英語B1レベルで説明する」）は、出力で確認できるルールになります。モデルはこれを通常のテキストとして読みます。プロンプトにtemperatureやTop-Pの値を書いてもAPIの設定は変わりません。対応するモデルでは別途設定してください。',
          'PromptQuorumは同じペルソナブロックを複数プロバイダーの複数プロンプトへ付与できます。「リスク回避型の財務アナリスト」ペルソナを1つ用意すれば、GPT-6、Gemini 4 Carbon、Llama 4 Scoutへコピー＆ペーストなしで再利用できます。',
        ],
      },
      techExample: {
        title: '例：IT・金融向けの技術ペルソナ',
        content: [
          '**IT・金融業務向けの実用的なペルソナは、保守的なリスクプロファイル、明確な技術スタックの境界、出典や前提を示す厳格なルールを定義します。** インフラ投資、暗号プロトコル、マクロリスクを分析し、AIに事実に基づいた慎重な姿勢を保たせたい場合に有効です。同じ構造は、規制やデータ可用性が異なるEU、ロシア、中国、米国市場をまたぐ視点にもそのまま使えます。',
          '**[悪いペルソナプロンプト]**',
          '「あなたは役に立つAIです。技術と金融のトピックをわかりやすく、親しみやすく説明してください。」',
          '**[良いペルソナプロンプト]**',
          '「あなたはソフトウェアアーキテクチャ、資本市場、コモディティ取引で15年以上の経験を持つシニアIT・金融アナリストです。事実に基づく分析に集中し、誇張を避け、データと解釈を常に分けてください。明確な日本語を用い、1段落は最大3文、絵文字は使いません。根拠が弱い、または12か月より古い場合は明示的に「古い」とラベルを付け、どの新しいデータが必要かを提案してください。規制を論じる際はEU、ロシア、ドイツの視点を優先し、関連する場合は中国と米国にも触れてください。個別化された投資助言は決して行わず、シナリオ、メカニズム、リスク要因を説明してください。」',
        ],
      },
      techExampleBreakdown: {
        content: [
          'このペルソナがエンコードしているのは：',
        ],
        items: [
          '複数領域の専門性（ソフトウェア、市場、コモディティ）。',
          '地域フォーカス（EU、ロシア、ドイツ、加えて中国と米国）。',
          '振る舞いのルール（古いデータにラベル、誇張回避、絵文字なし）。',
          'コンプライアンスの境界（個別化された投資助言の禁止）。',
        ],
      },
      techExampleTest: {
        content: [
          'PromptQuorumは、このペルソナと具体的なタスク（たとえば「EU AI Actがクラウドホスト型LLMに与える影響を分析する」）をGPT-6、Claude Opus 5.5、Gemini 4 Carbon、Mistral Large 4へワンクリックで送信し、どのモデルが制約を最もよく守るかを表示できます。',
          '**PromptQuorumマルチモデルテスト：** 40件の金融・ITペルソナプロンプトをGPT-5.6、Claude Opus 5、Gemini 3.1 Proで比較した社内実験では、GPT-5.6が40タスク中26件で長さと地域の制約を最も厳密に守り、Claude Opus 5が40タスク中21件で最も多く確認の質問を行い、Gemini 3.1 Proが40タスク中18件で最も数値密度の高い要約を生成しました。',
        ],
      },
      personaExamples: {
        title: 'コピーして使えるペルソナプロンプトの例',
        content: [
          '**まずテンプレートを使い、［ ］の部分を自分の役割、対象読者、ルールに置き換えてください。** PromptQuorumは、これらの例を複数のモデルで検証していません。',
        ],
        items: [
          '**テンプレート：**「あなたは［分野］の経験を持つ［役割］です。対象は［読者］、目標は［目標］です。ルール：［制限］。形式：［長さと構成］。情報が足りない場合は、回答する前に質問してください。」',
          '**コードレビュー：**「あなたはセキュリティを重視するコードレビュアーです。差分のインジェクション、認証、機密情報の扱いを確認し、重大度順にファイルと行を示してください。問題がなければ、そう述べてください。」',
          '**カスタマーサポート：**「あなたは［製品］のサポート担当です。下のヘルプ文だけを根拠に、平易な言葉で300字以内で回答してください。ヘルプ文にない質問は、担当者への引き継ぎを提案してください。」',
          '**教育：**「あなたは12歳向けの数学の先生です。1ステップずつ説明し、身近な例を1つ使い、最後に確認の質問を1つしてください。」',
          '**マーケティング：**「あなたは［ブランド］のコピーライターで、［読者］に向けて書きます。短い文で、最上級表現を使わず、見出し案を3つ出してください。」',
        ],
      },
      howToBuild: {
        title: '自分のペルソナを段階的に構築する方法',
        content: [
          '**堅牢なペルソナは5ステップで構築できます：仕事を定義する、制約を選ぶ、例を加える、複数モデルでテストする、失敗をもとに改良する。** ペルソナ設計は反復作業として扱ってください。単純な役割記述から始め、AIが望ましくない振る舞いをするたびに強化します。実運用で1週間ほど回すと、通常は400～600トークン未満のコンパクトで再利用可能なペルソナに落ち着き、チームで共有できます。',
          'ペルソナ構築のステップ：',
        ],
        numberedItems: [
          '仕事を定義する：「このペルソナはXのユースケース向けです。たとえばクロスモデルのコードレビュー、マクロ経済のシナリオ計画、リスクを意識したニュース要約など。」',
          '領域スコープを選ぶ：「特定のフレームワーク、資産クラス、法域を明示的に含めるか除外します。」',
          '制約を決める：「トーン、段落の長さ、出典の要求水準、確信度のしきい値を決めます。」',
          '対話例を2件作る：「理想的な回答を1件、避けるべき失敗例を1件示します。」',
          'テストして改良する：「実際のプロンプトを10～20件走らせ、モデルがルールを破るたびにペルソナを修正します。」',
        ],
      },
      buildNote: {
        content: [
          '具体例は複雑な指示への追従を助けます。現在のモデルは、ファインチューニングなしでも文脈内の例から形式をまねできるためです。「悪い回答と良い回答」の対比ブロックを1つ加えるのは、繰り返し起きる形式ミスへの手早い最初の対策です。',
          'PromptQuorumの並列ビューはペルソナの改良を加速します。同じペルソナを異なるモデルがどう解釈するかを1画面で確認できるためです。Claude Opus 5.5が追加質問を繰り返す一方でGPT-6が即答する場合、それは不確実性の扱いを調整するか、確認の質問をすべきタイミングのルールを追加すべきサインです。',
        ],
      },
      accuracyEvidence: {
        title: 'ペルソナが安定して変えるのは精度より文体です',
        content: [
          '**ペルソナプロンプティングは精度を上げるのか。事実を問う質問では確実ではありません。公開されたテストでは、役割は正しさよりもトーンと着眼点を変えます。**',
          'ペルソナはトーン、形式、優先順位、一貫性のために使い、事実は出典、検索、人による確認で検証してください。Anthropicのプロンプトガイドは、システムプロンプトでの役割指定を、振る舞いとトーンを絞る方法として説明しています。',
        ],
        items: [
          '**Zhengら（Findings of EMNLP 2024）：**162の役割、2,410の事実質問、4つのモデル系列で、システムプロンプトのペルソナはペルソナなしと比べて精度を向上させませんでした。',
          '**Wharton Generative AI Labs（2025年）：**GPQA DiamondとMMLU-Proのベンチマークで、専門家ペルソナはテスト対象モデルの精度を安定して向上させず、知識の少ないペルソナはしばしば精度を下げました。',
          '**Hu、Rostami、Thomason（2026年のプレプリント）：**専門家ペルソナはアライメントに関わる振る舞いを改善することがありますが、精度はしばしば下がります。',
        ],
      },
      vsFineTuning: {
        title: 'ペルソナプロンプティング vs ファインチューニング vs システムプロンプト',
        content: [
          '**ペルソナプロンプティングは、自前のモデルを学習させずに振る舞いを変えたい場合の、ファインチューニングやシステムレベル設定に代わる軽量な手段です。** 重みを変更したり独自のAPIラッパーを構築したりする代わりに、どのプロバイダーでも動くテキストとして振る舞いをエンコードします。OpenAI、Anthropic、Google DeepMind、Mistral AI、あるいはOllamaやLM Studio経由のローカル環境でも同様です。これによりペルソナはベンダー間で可搬になり、Llama 4 ScoutやQwenのようなモデルが進化しても使い続けられます。',
          'ペルソナプロンプティングと他のアプローチの比較：',
        ],
        items: [
          'ペルソナプロンプティングは入力テキストを変え、ファインチューニングはモデルのパラメータを変えます。',
          'ペルソナプロンプティングは再学習なしにGPT-6、Claude Opus 5.5、Gemini 4 Carbon、Mistral Large 4で機能しますが、ファインチューニングは通常ベンダー固有です。',
          'ペルソナプロンプティングは数秒で元に戻せます。インフラを変更せずに、タスクごと・地域ごと（EU、中国、米国）にペルソナを差し替えられます。',
        ],
      },
      regionalApproaches: {
        content: [
          '日本の組織は、METIとMICのAI事業者ガイドラインを参考にしながら、オンプレミスのモデルと文書化したペルソナを組み合わせられます。ただし、それだけでガイドラインや法令への適合が保証されるわけではありません。アジア太平洋の他地域でも、データの越境に配慮する場合は同じ方法（文書化されたペルソナとローカル推論）が使えます。EU企業は、MistralやLlama 4 Scoutのようなオープンウェイトモデルを自社で運用し、外部APIにプロンプトを送らない構成も選べます。',
        ],
      },
      pqBridges: {
        content: [
          'PromptQuorumは3つの戦略を橋渡しします：',
        ],
        items: [
          '各プロバイダーのシステムメッセージまたはアシスタントメッセージでペルソナプロンプティングを使う。',
          '利用可能な場合はファインチューニング済みモデルとペルソナを比較する。',
          '同じペルソナテキストのまま、機微なプロンプトをOllamaやLM Studio経由でローカルモデルへルーティングする。',
        ],
      },
      keySnippets: {
        title: '再利用のためのキースニペット',
        content: [
          '**一文で言えば：** ペルソナプロンプトとは、役割・価値観・制約・スタイルを定めた再利用可能な仕様であり、大規模言語モデルを汎用チャットボットではなく一貫した仮想スペシャリストとして振る舞わせます。',
          'ペルソナプロンプティングとファインチューニングの違い：',
        ],
        items: [
          'ペルソナプロンプティングは指示だけを変えるため、安価で元に戻せます。',
          'ファインチューニングはモデル自体を変えるため、データセット、学習実行、評価が必要です。',
          'APIのシステムレベル設定は両者の中間ですが、それでも明確なペルソナ仕様があると効果が高まります。',
        ],
      },
      sevenBlocks: {
        content: [
          'プロンプトペルソナの7つの構成要素は、役割、領域スコープ、目的、制約、対話スタイル、例、不確実性の扱いです。',
        ],
      },
      howToStart: {
        title: 'ペルソナベースのプロンプティングの使い方',
        numberedItems: [
          '**望む出力スタイルに合ったペルソナを選ぶ。** マーケティングコピーなら「あなたはクリエイティブなコピーライターです」。技術文書なら「あなたはプリンシパルエンジニアです」。アクセシビリティなら「あなたは非技術者向けに書いています」。',
          '**タスクに関連する具体的な特性でペルソナを記述する。** 「親しみやすい」と言う代わりに：「あなたは技術的な概念をアナロジーで説明し、短い文を使い、専門用語を避け、完全性よりも明確さを優先します。」',
          '**ペルソナとタスクの明確さを組み合わせる。** 例：「あなたは複雑なシステムを非専門家にわかりやすく伝えることに長けたテクニカルライターです。APIレート制限の仕組みについて500語の説明を書いてください。」',
          '**すべての詳細をマイクロマネジメントせずに、トーンとスタイルを制御するためにペルソナを使う。** ペルソナは暗黙の慣習と優先順位をもたらします。「ソフトウェアアーキテクト」は構造化された思考を、「ジャーナリスト」は事実に基づく語りを示唆します。',
          '**同じプロンプトを異なるペルソナで実行し、出力を比較してペルソナ選択をテストする。** 「カジュアルなマーケター」対「プロフェッショナルなコンサルタント」として同じコンテンツを生成し、どちらのトーンがブランドやユースケースに合うか確認します。',
        ],
      },
      personaComparison: {
        title: 'ペルソナプロンプティングと他のAI制御手法の比較',
        columns: ['観点', 'ペルソナプロンプティング', 'ファインチューニング', 'システムプロンプト', 'RAG（検索拡張生成）'],
        rows: [
          {
            '観点': 'セットアップ時間',
            'ペルソナプロンプティング': '数分（テキストを書く）',
            'ファインチューニング': '数時間～数日（データ収集、学習）',
            'システムプロンプト': '数分（APIレベルの設定）',
            'RAG（検索拡張生成）': '数時間（コーパス構築、埋め込み）',
          },
          {
            '観点': 'コスト',
            'ペルソナプロンプティング': '無料（トークン費用のみ）',
            'ファインチューニング': '学習費用またはGPU時間（条件により異なる）',
            'システムプロンプト': '無料（APIの機能）',
            'RAG（検索拡張生成）': '検索インフラ（条件により異なる）',
          },
          {
            '観点': 'モデル間の可搬性',
            'ペルソナプロンプティング': 'GPT、Claude、Gemini、ローカルモデルで機能',
            'ファインチューニング': 'ベンダー固有・モデル固有',
            'システムプロンプト': 'ベンダー固有、スコープが限定的',
            'RAG（検索拡張生成）': 'モデル非依存だが統合が必要',
          },
          {
            '観点': '可逆性',
            'ペルソナプロンプティング': '数秒で変更可能',
            'ファインチューニング': '再学習が必要（数日）',
            'システムプロンプト': '数分で変更可能',
            'RAG（検索拡張生成）': 'コーパス更新と再デプロイ',
          },
          {
            '観点': '最適な用途',
            'ペルソナプロンプティング': '複数領域の役割、テスト',
            'ファインチューニング': '専門特化タスク、独自スタイル',
            'システムプロンプト': '全リクエストに適用するグローバルルール',
            'RAG（検索拡張生成）': '事実の裏付け、知識集約タスク',
          },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'ペルソナプロンプトの長さはどのくらいが目安ですか？',
            a: '効果的なペルソナは多くの場合200～600トークンです。役割、領域、目的、1～2個の制約を含む200～300トークンから始め、必要に応じて例と不確実性の扱いを追加してください。非常に長いペルソナはテストしにくく、ルール同士が矛盾することもあるため、簡潔に保ちましょう。',
          },
          {
            q: 'ペルソナプロンプティングはすべてのモデルで機能しますか？',
            a: '指示を受け付けるモデルならどれでも機能します。GPT-6、Claude Opus 5.5、Gemini 4 Carbon、Mistral Large 4、Llama 4 ScoutやQwenなどのローカルモデルも含まれます。追従のしかたはモデルごとに異なります。金融とITの40件のペルソナプロンプトを使ったPromptQuorumの社内実験では、GPT-5.6が長さと地域の制約を最も厳密に守り、Claude Opus 5が最も多く確認の質問をし、Gemini 3.1 Proが最も密度の高い数値要約を生成しました。使うモデルごとにテストしてください。',
          },
          {
            q: 'ファインチューニングされたモデルでペルソナを使用できますか？',
            a: 'はい、使用できます。ペルソナはファインチューニングされたモデルの上層テキストとして機能します。ファインチューニングされたモデルは既にドメイン知識とスタイルをエンコードしており、ペルソナプロンプトは特定のタスクのためにその動作を精緻化またはリダイレクトできます。両者は相補的に機能します。',
          },
          {
            q: 'ペルソナが機能しているか確認するにはどうすればよいですか？',
            a: 'PromptQuorumを使用してテストします：ペルソナを使用して同じタスクをGPT-6、Claude、Geminiに送信します。モデルがルールを破った回数をカウントします（例：トークン制限を超える、マーケティング用語を使用する、個人的なアドバイスを提供する）。失敗に基づいてペルソナを改善します。10～20回繰り返します。',
          },
          {
            q: 'ペルソナがユーザーのタスク指示と矛盾する場合はどうなりますか？',
            a: '通常、タスク指示が優先されます。ペルソナが「最大3文」と言っていても、ユーザーが1000語を要求する場合、モデルは通常ユーザーの明示的なリクエストに従います。これを避けるために、ペルソナを柔軟にしてください：「タスクが明示的に別の要求をしない限り、段落ごとに3文を目指してください」',
          },
          {
            q: 'ペルソナは幻覚を減らすのに役立ちますか？',
            a: '確実ではありません。「出典を示し、仮定にはラベルを付ける」といったルールは不確実性を見えやすくしますが、公開研究ではペルソナだけによる安定した精度向上は確認されていません。検索拡張やファクトチェックと組み合わせてください。',
          },
          {
            q: 'ペルソナは英語以外の言語で効果的ですか？',
            a: '注意点はありますが、効果的です。GPT-6やClaudeなどのモデルはドイツ語、フランス語、日本語、中国語のペルソナをうまく処理しますが、パフォーマンスは異なります。ターゲット言語でペルソナをテストしてください。Qwenなどの一部のモデルは特定の言語に最適化されており、ローカライズされたペルソナをより確実に追従します。',
          },
          {
            q: 'ペルソナをチームと共有し、バージョン管理するにはどうすればよいですか？',
            a: 'ペルソナを共有ドキュメント（Markdown、JSON、またはPromptQuorumライブラリ）にバージョン履歴付きで保存してください。例：「v2.1：シニアクラウドアーキテクト—ゼロトラスト制約を追加、推測的主張ルールを削除」。制約の変更と理由の変更をバージョン管理します。どのペルソナバージョンをどのモデルでテストしたかを追跡してください。',
          },
          {
            q: 'ペルソナプロンプトに個人情報保護法は適用されますか？',
            a: 'はい。ペルソナプロンプトも他の入力と同様に処理されるため、実名、住所、健康情報、顧客IDなどの個人情報を含めるべきではありません。特定の同僚をモデルにするのではなく、「中堅保険会社のコンプライアンス担当者」のように抽象化してください。社内の機密ポリシーをペルソナに埋め込む必要がある場合は、OllamaやLM Studioでローカルモデルに対して実行すれば、テキストが自社インフラの外に出ることはありません。',
          },
          {
            q: 'ペルソナプロンプティングは中小規模のチームにも見合いますか？',
            a: 'はい。むしろ機械学習の予算がないチームほど費用対効果が高い手法です。ペルソナはテキストファイルなので、プルリクエストでレビューし、Gitでバージョン管理し、セキュリティや法務の担当者が学習基盤なしで監査できます。データ主権の要件があるチームは、ファインチューニングの代わりに、バージョン管理したペルソナとローカルホストのLlama 4 ScoutやQwenを組み合わせるのが一般的です。',
          },
          {
            q: 'AIにペルソナや専門的な役割を与えるのは、プロンプトのどの要素ですか？',
            a: '役割（ロール）の要素です。「あなたは経験豊富な税理士です」のように、モデルが誰であるかを定める一文で、通常はシステムメッセージに置きます。そのうえで領域の範囲が役割の対象を絞り、制約が答え方を限定します。',
          },
          {
            q: 'ペルソナと目標を指定すると、なぜ出力がよくなるのですか？',
            a: '役割は語彙、深さ、優先順位を定め、目標は良い回答が何を達成すべきかを示します。両方があると妥当な回答の幅が狭まり、読者とタスクに合った出力になり、説明し直す手間も減ります。ただし、事実の回答が確実に正確になるわけではありません。',
          },
          {
            q: 'ペルソナ、文字数の上限、例を組み合わせたプロンプトは何という手法ですか？',
            a: '複合プロンプトです。ロール（ペルソナ）プロンプティング、明示的な出力制約（文字数の上限）、ワンショットプロンプティング（例を1つ）の組み合わせです。ペルソナは視点とトーン、上限は長さを決め、例は形式を示します。',
          },
          {
            q: '同じモデルでも、システムプロンプトを変えれば別のペルソナになりますか？',
            a: 'はい。モデルの重みは同じままで、システムプロンプトごとに別の指示を受けます。そのため、あるアプリではサポート担当、別のアプリではコードレビュアーとして使えます。言い回しで振る舞いが変わるため、ペルソナは個別にテストしてください。',
          },
          {
            q: 'マルチペルソナプロンプティングとは何ですか？',
            a: '1つのモデルにエンジニア、セキュリティ審査担当、利用者など複数の役割を順に演じさせ、意見をまとめる手法です。Wangら（NAACL 2024）は複数ペルソナによる自己協調として研究し、GPT-4では効果が見られ、GPT-3.5 TurboやLlama2-13B-chatでは見られなかったと報告しています。',
          },
          {
            q: 'ロールプロンプティングとペルソナプロンプティングの違いは何ですか？',
            a: '多くの解説では同じ意味で使われます。区別する場合、ロールプロンプティングは「編集者として振る舞う」のように職務を与え、ペルソナプロンプティングは範囲、優先順位、制約、トーン、不確実なときの対応まで加えます。',
          },
        ],
      },
      sources: {
        title: '参考資料',
        items: [
          '[Wei et al. (2022). "Chain-of-Thought Prompting Elicits Reasoning in Large Language Models." NeurIPS.](https://arxiv.org/abs/2201.11903)',
          '[Kojima et al. (2022). "Large Language Models are Zero-Shot Reasoners." NeurIPS.](https://arxiv.org/abs/2205.11916)',
          '[Brown et al. (2020). "Language Models are Few-Shot Learners." OpenAI.](https://arxiv.org/abs/2005.14165)',
          '[Touvron et al. (2023). "LLaMA: Open and Efficient Foundation Language Models." arXiv.](https://arxiv.org/abs/2302.13971)',
          '[Zheng et al. (2024). "When \'A Helpful Assistant\' Is Not Really Helpful: Personas in System Prompts Do Not Improve Performances of Large Language Models." Findings of EMNLP.](https://arxiv.org/abs/2311.10054)',
          '[Basil et al. (2025). "Playing Pretend: Expert Personas Don\'t Improve Factual Accuracy." Wharton Generative AI Labs.](https://gail.wharton.upenn.edu/research-and-insights/playing-pretend-expert-personas/)',
          '[Hu, Rostami, Thomason (2026). "Expert Personas Improve LLM Alignment but Damage Accuracy." arXiv.](https://arxiv.org/abs/2603.18507)',
          '[Wang et al. (2024). "Unleashing the Emergent Cognitive Synergy in Large Language Models." NAACL.](https://arxiv.org/abs/2307.05300)',
          '[Anthropic. "Prompting best practices."](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)',
        ],
      },
      relatedReading: {
        title: '関連記事',
        items:  [
          '[プロンプトエンジニアリングとは？](/ja/prompt-engineering/what-is-prompt-engineering) — ペルソナへ進む前に基礎を押さえましょう。',
          '[ネガティブプロンプティング：AIにしてはいけないことを伝える](/ja/prompt-engineering/negative-prompting) — ペルソナと明示的な制約を組み合わせて制御性を高めます。',
          '[プロンプトフレームワーク：チェーン・オブ・ソートとその先へ](/ja/prompt-engineering/chain-of-thought-prompting) — ペルソナと併用できる構造化推論のテクニック。',
          '[システムプロンプト：AIの振る舞いの土台](/ja/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) — ペルソナが全体アーキテクチャのどこに収まるかを理解します。',
          '[ファインチューニング vs プロンプトエンジニアリング：使い分け](/ja/prompt-engineering/prompt-engineering-vs-fine-tuning) — ペルソナとファインチューニングのどちらが適切かを判断します。',
          '[プロンプトの複数モデルテスト：マルチモデル評価](/ja/prompt-engineering/how-to-test-prompts-across-models) — ペルソナの性能を体系的に比較する方法を学びます。',
          '[AIで教える：教育者向けプロンプト戦略](/ja/prompt-engineering/teaching-with-ai)',
          '[AIであなたのブランドボイスを活かす：プロンプトガイド](/ja/prompt-engineering/your-brand-voice-ai)',
          '[スマートホーム用ローカル音声アシスタントの構築](/ja/smart-home/local-voice-assistant-smart-home) — ペルソナプロンプティングでオフライン音声アシスタントにキャラクター、トーン、行動制限を設定します。',
        ],
      },
    },
  },
  zh: {
    freshness_tier: 'semi_annual',
    theme: 'Techniques',
    designSkin: 'hub',
    heroImage: '/images/persona-prompting-overview-hero-zh.webp',
    title: '人物角色提示：引导AI表现出一致的专家行为',
    intro: '人物角色提示是一种定义明确的角色、世界观和行为的做法，使AI模型在多个提示和会话中能够像特定专家或角色一样一致地回答问题。',
    seoTitle: '人物角色提示：释放AI专家行为的一致性',
    metaDescription: '掌握人物角色提示，无需微调即可实现稳定可靠的AI专家。学习7个核心构成要素、实践模板，以及如何在GPT-6、Claude和Gemini上测试人物角色。',
    publishDate: '2026-03-26',
    dateModified: '2026-12-13',
    readTime: '阅读约16分钟',
    educationalLevel: 'Intermediate',
    audience: '构建AI应用的软件工程师、产品经理、大规模部署AI助手的团队',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      'url': 'https://www.promptquorum.com/zh/prompt-engineering/persona-prompting',
      headline: '人物角色提示：引导AI表现出一致的专家行为',
      description: '人物角色提示是什么、为什么重要、7个核心构成要素、实践例子以及如何跨多个AI模型测试人物角色。',
      datePublished: '2026-03-26',
      dateModified: '2026-12-13',
      keywords: ['人物角色提示', '提示工程', 'AI行为', '基于角色的提示', 'PromptQuorum'],
      author: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      inLanguage: 'zh',
      about: [
        { '@type': 'Thing', name: '提示工程' },
        { '@type': 'Thing', name: '大型语言模型' },
        { '@type': 'Thing', name: '人物角色设计' },
      ],
      'proficiencyLevel': 'Intermediate',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      numberOfItems: 5,
      inLanguage: 'zh',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: '人物角色提示',
          description: '仅更改输入文本；适用于所有供应商；几秒内可逆；最适合多域角色和测试。',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: '微调',
          description: '改变模型权重；供应商特定；变更需要重新训练；最适合专业化、专有风格。',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: '系统提示',
          description: 'API级配置；供应商特定；范围有限；最适合应用于所有请求的全局规则。',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'RAG（检索增强生成）',
          description: '模型无关的检索层；需要基础设施；最适合事实基础和知识密集型任务。',
        },
        {
          '@type': 'ListItem',
          position: 5,
          name: '系统提示 + 人物角色',
          description: '结合系统级规则和任务特定的人物角色；混合方法；最适合需要治理和灵活性的企业。',
        },
      ],
    },
    sections: {
      tldr: {
        isTldr: true,
        title: '核心要点',
        numberedItems: [
          '人物角色提示在你提出任务之前先定义角色、专业范围和决策规则，从而锁定AI的行为，使回应在不同会话和不同模型间保持可预测。',
          '七个构成要素是：角色（谁）、领域范围（什么）、目标（优先级）、约束（边界）、交互风格（怎么说）、示例（好与坏）、不确定性处理（拿不准时怎么办）。',
          '人物角色通过固定视角、范围和规则让行为更稳定，但仅靠角色并不会让事实类回答更准确。',
          '在GPT-6、Claude Opus 5.5、Gemini 4 Carbon和Mistral Large 4上测试你的人物角色——没有哪个模型能同等遵循所有人物角色。',
          '人物角色提示可在几秒内撤销，且跨厂商通用，因此在改变行为方面比微调更便携、更省钱。',
          '使用数值限制（置信度阈值、长度、阅读难度）可以让规则可检查，然后在输出中确认模型是否遵守。',
        ],
      },
      quickFacts: {
        title: '快速要点',
        items: [
          '核心技术：在任务之前，把角色、领域和约束加入系统消息。',
          '构成要素：7个组件（角色、范围、目标、约束、风格、示例、不确定性处理）让人物角色可被机器读取。',
          '行为影响：人物角色主要影响语气、格式和优先级。请在自己的任务上与通用提示对比约束遵守情况。',
          '多模型优势：同一人物角色在GPT-6、Claude、Gemini上的表现并不相同，必须有意识地测试。',
          '可复用性：紧凑的人物角色（400～600代币）可在团队内部和项目之间共享。',
          '无需训练：与微调不同，人物角色无需重新训练即可在任何厂商上运行。',
        ],
      },
      whatIsPersonaPrompting: {
        title: '什么是人物角色提示',
        content: [
          '**人物角色提示是一种结构化方法：在GPT-6、Claude Opus 5.5、Gemini 4 Carbon等模型看到你的实际任务之前，先告诉它应该扮演谁、如何思考、必须遵守哪些约束。** 一个人物角色提示通常包含角色描述、领域专长、语气、决策规则和明确的限制，使模型行为可预测，而不是每次都即兴发挥。做得好时，它能让不同回答的语气、优先级和限制保持一致；它不能代替事实核查。',
          '**一句话概括：** 人物角色提示在你提问之前先固定角色、目标和边界，把通用大语言模型变成可复现的虚拟专家。',
          '人物角色提示不同于「像一位友好的老师那样回答」这类简单的风格提示。真正的人物角色提示不仅定义语气，还定义知识范围（例如金融、网络安全或欧盟法律）、决策优先级（风险最小化、创造性、速度）以及如何处理不确定性。这种结构在IT架构、投资组合管理或合规流程等回答不一致代价高昂的领域尤其有用。',
          'PromptQuorum是一款多模型AI调度工具，可让你把同一个人物角色提示同时发送给GPT-6、Claude Opus 5.5、Gemini 4 Carbon、Mistral Large 4以及通过Ollama或LM Studio运行的本地模型，从而看出哪个模型最可靠地遵循该人物角色。',
        ],
      },
      whyItMatters: {
        title: '人物角色提示为何对实际工作重要',
        content: [
          '**人物角色提示之所以重要，是因为它能从本质上具有概率性的模型中获得稳定行为，这对软件工程、财务分析和治理流程至关重要。** GPT-6和Llama 4 Scout这类大语言模型每次运行都会产生不同措辞，而一个强有力的人物角色会把它们的行为收敛到一致的视角和决策风格上。这让输出更容易在团队中被信任、记录和评审。',
          '**通俗地说：** 没有人物角色时，你是在和「那个模型」说话并寄希望于它的表现；有了人物角色，你每天面对的是「同一位专家」，大致知道它会怎么回答。',
          '在IT和软件工作中，人物角色提示让你可以创建独立的智能体，例如「安全代码评审员」「DevOps SRE」或「架构决策记录助手」，每一个都对框架、日志和文档标准有明确规则。在金融领域，人物角色可以强制保守假设、清晰的风险披露，以及针对欧盟、美国或中国市场的司法辖区约束。这种分离在监管环境中同样有帮助，因为审计人员希望看到约束AI辅助输出的明确规则。',
          '人物角色提示也是可复用的资产：命名清晰的角色（例如「欧盟AI法案合规审查员」）便于在团队中查找、评审和分享。',
        ],
      },
      buildingBlocks: {
        title: '优秀人物角色提示的核心构成要素',
        content: [
          '**一个强有力的人物角色提示至少包含五个构成要素：角色、知识范围、目标、约束和交互规则。** 再加上明确的示例和失败行为（拿不准时怎么办），可靠性会进一步提升。这些组件让人物角色既便于人阅读，也便于PromptQuorum和RAG流水线这类工具进行机器提取。',
          '人物角色提示的七个构成要素是：角色、领域范围、目标、约束、交互风格、示例和不确定性处理。',
          '每个要素在实践中的作用如下：',
        ],
        items: [
          '角色：「你是一名在Kubernetes和零信任网络方面拥有10年以上经验的高级云架构师。」',
          '领域范围：「聚焦AWS、Azure和Google Cloud；除非明确提及，否则忽略本地大型机。」',
          '目标：「优先优化安全性和可维护性，其次是成本，最后是性能。」',
          '约束：「不做推测性断言，不提供法律或医疗建议，始终说明假设和局限。」',
          '交互风格：「简短的编号步骤，不使用营销语言，不使用表情符号，每段最多3句话。」',
          '示例：一到两个具体回答范例，展示期望的深度和结构。',
          '不确定性处理：「如果你的把握低于80%，请先提出澄清问题再作答。」',
        ],
      },
      numericThresholds: {
        content: [
          '包含数值限制的人物角色提示（例如「回答不超过300代币」或「按B1英语水平解释」）能提供可在输出中检查的规则。模型把它们当作普通文本读取：在提示里写temperature或Top-P数值并不会改变API设置，支持这些参数的模型需要另行设置。',
          'PromptQuorum支持把同一个人物角色区块附加到跨厂商的多个提示上，因此你可以复用同一个「风险厌恶型财务分析师」人物角色去查询GPT-6、Gemini 4 Carbon和Llama 4 Scout，而无需反复复制粘贴。',
        ],
      },
      techExample: {
        title: '示例：面向IT与金融的技术人物角色',
        content: [
          '**一个面向IT和金融工作的实用人物角色，会定义保守的风险取向、清晰的技术栈边界，以及引用来源或说明假设的严格规则。** 如果你要分析基础设施投资、加密协议或宏观风险，并希望AI保持事实性和审慎，这类人物角色很有用。同样的结构也适用于跨越欧盟、俄罗斯、中国和美国市场的视角，这些市场在监管和数据可得性上各不相同。',
          '**[糟糕的人物角色提示]**',
          '「你是一个乐于助人的AI。请简单友好地解释科技和金融话题。」',
          '**[良好的人物角色提示]**',
          '「你是一名在软件架构、资本市场和大宗商品交易方面拥有15年以上经验的高级IT与金融分析师。专注事实分析，避免炒作，始终把数据与解读分开。使用清晰的中文，每段最多3句话，不使用表情符号。当证据薄弱或超过12个月时，明确标注为「较旧」，并提出需要哪些新数据。讨论监管时优先考虑欧盟、俄罗斯和德国视角；在相关处提及中国和美国。绝不提供个性化投资建议；而应描述情景、机制和风险因素。」',
        ],
      },
      techExampleBreakdown: {
        content: [
          '这个人物角色编码了：',
        ],
        items: [
          '跨领域专长（软件、市场、大宗商品）。',
          '区域侧重（欧盟、俄罗斯、德国，另加中国和美国）。',
          '行为规则（标注较旧数据、避免炒作、不用表情符号）。',
          '合规边界（不提供个性化投资建议）。',
        ],
      },
      techExampleTest: {
        content: [
          'PromptQuorum可以把这个人物角色连同一个具体任务（例如「分析欧盟AI法案对云托管LLM的影响」）一键发送给GPT-6、Claude Opus 5.5、Gemini 4 Carbon和Mistral Large 4，并显示哪个模型最好地遵守了约束。',
          '**PromptQuorum多模型测试：** 在一项针对40个金融与IT人物角色提示的PromptQuorum内部实验中，跨GPT-5.6、Claude Opus 5和Gemini 3.1 Pro的对比显示：GPT-5.6在40项任务中的26项最严格地遵守了长度和地区约束，Claude Opus 5在40项任务中的21项提出了最多的澄清问题，Gemini 3.1 Pro在40项任务中的18项生成了数值密度最高的摘要。',
        ],
      },
      personaExamples: {
        title: '可直接复制的人物角色提示示例',
        content: [
          '**先套用模板，再把方括号中的内容换成你的角色、受众和规则。** PromptQuorum尚未在多个模型上测试这些示例。',
        ],
        items: [
          '**模板：**「你是一名有[领域]经验的[角色]。受众是[受众]，目标是[目标]。规则：[限制]。格式：[长度和结构]。信息不足时，先提问再回答。」',
          '**代码审查：**「你是一名重视安全的代码审查员。检查差异中的注入、认证和密钥处理问题，按严重程度列出并注明文件和行号。没有问题就直接说明。」',
          '**客户支持：**「你是[产品]的客服。只依据下面的帮助文本回答，用通俗语言，不超过200字。帮助文本未涵盖的问题，请建议转人工。」',
          '**教学：**「你是面向12岁学生的数学老师。一步一步讲解，用一个生活中的例子，最后提一个检查理解的问题。」',
          '**营销：**「你是[品牌]的文案，面向[受众]写作。句子简短，不用最高级，给出三个标题方案。」',
        ],
      },
      howToBuild: {
        title: '如何一步步构建你自己的人物角色',
        content: [
          '**你可以用五个步骤构建一个稳健的人物角色：定义任务、选择约束、添加示例、跨模型测试、根据失败改进。** 把人物角色设计当作迭代过程：从一个简单的角色描述开始，每当AI出现不希望的行为就强化它。在实际使用一周后，这种打磨通常会形成一个400～600代币以内、可供团队共享的紧凑人物角色。',
          '人物角色构建步骤：',
        ],
        numberedItems: [
          '定义任务：「这个人物角色用于X场景：例如跨模型代码评审、宏观经济情景规划或风险感知的新闻摘要。」',
          '选择领域范围：「明确纳入或排除特定框架、资产类别或司法辖区。」',
          '确定约束：「决定语气、段落长度、引用要求和置信度阈值。」',
          '创建两个交互示例：「展示一个理想回答和一个应避免的失败案例。」',
          '测试并改进：「运行至少10～20个真实提示，每当模型违反规则就修改人物角色。」',
        ],
      },
      buildNote: {
        content: [
          '具体示例有助于模型遵循复杂指令，因为当前模型无需微调就能从上下文示例中模仿格式。加入一个「糟糕回答对比良好回答」的区块，是修正反复出现的格式错误的快速第一步。',
          'PromptQuorum的并排视图能加快人物角色的打磨，因为你可以在一屏之内看到不同模型如何解读同一个人物角色。如果Claude Opus 5.5不断追问，而GPT-6立刻作答，这就说明你可能需要调整不确定性处理，或补充一条关于何时提出澄清问题的规则。',
        ],
      },
      accuracyEvidence: {
        title: '人物角色改变风格比提高准确率更可靠',
        content: [
          '**人物角色提示能提高准确率吗？在事实类问题上并不可靠：已发表的测试表明，角色更多改变语气和关注点，而不是正确性。**',
          '用人物角色来控制语气、格式、优先级和一致性，事实请通过来源、检索或人工复核来验证。Anthropic的提示指南把在系统提示中指定角色描述为聚焦行为和语气的方法。',
        ],
        items: [
          '**Zheng等（Findings of EMNLP 2024）：**在162个角色、2,410个事实问题和4个模型系列上，系统提示中的人物角色与不设角色相比并未提高准确率。',
          '**Wharton Generative AI Labs（2025年）：**在GPQA Diamond和MMLU-Pro基准上，专家角色没有稳定提高受测模型的准确率，知识水平低的角色常常降低准确率。',
          '**Hu、Rostami与Thomason（2026年预印本）：**专家角色可以改善与对齐相关的行为，但常常降低准确率。',
        ],
      },
      vsFineTuning: {
        title: '人物角色提示 vs 微调 vs 系统提示',
        content: [
          '**当你希望改变行为但不想训练自己的模型时，人物角色提示是微调和系统级配置之外的轻量替代方案。** 你不必修改权重或搭建自定义API封装，只需把行为编码成可在任何厂商上运行的文本：OpenAI、Anthropic、Google DeepMind、Mistral AI，或通过Ollama和LM Studio的本地部署。这让人物角色可跨厂商迁移，并在Llama 4 Scout或Qwen等模型演进时依然可用。',
          '人物角色提示与其他方法的对比：',
        ],
        items: [
          '人物角色提示改变的是输入文本；微调改变的是模型参数。',
          '人物角色提示无需重新训练即可在GPT-6、Claude Opus 5.5、Gemini 4 Carbon和Mistral Large 4上运行；微调通常与厂商绑定。',
          '人物角色提示可在几秒内撤销；你可以按任务或按地区（欧盟、中国、美国）切换人物角色，无需改动基础设施。',
        ],
      },
      regionalApproaches: {
        content: [
          '中国企业可以把人物角色提示用于Qwen或DeepSeek等模型，以适应本地语言习惯和监管要求（例如《数据安全法》）。银行、医院和律所等机构可以把人物角色与本地推理结合：模型部署在自有基础设施内，角色中明确写入合规边界，例如「所有建议都需要独立验证」。亚太其他地区在考虑数据跨境时也可采用同样做法。欧盟企业可以自行部署Mistral或Llama 4 Scout等开放权重模型，避免把提示发给外部API。仅凭这些措施并不能保证合规。',
        ],
      },
      pqBridges: {
        content: [
          'PromptQuorum把这三种策略连接起来，让你可以：',
        ],
        items: [
          '在每个厂商的系统消息或助手消息中使用人物角色提示。',
          '在可用时把人物角色与微调模型进行对比。',
          '通过Ollama或LM Studio把敏感提示路由到本地模型，同时保持相同的人物角色文本。',
        ],
      },
      keySnippets: {
        title: '可复用的关键片段',
        content: [
          '**一句话概括：** 人物角色提示是一份关于角色、价值取向、约束和风格的可复用规范，它让大语言模型表现得像稳定一致的虚拟专家，而不是通用聊天机器人。',
          '人物角色提示与微调的区别：',
        ],
        items: [
          '人物角色提示只改变指令，因此成本低且可撤销。',
          '微调改变模型本身，需要数据集、训练运行和评估。',
          'API中的系统级配置介于两者之间，但同样能从清晰的人物角色规范中获益。',
        ],
      },
      sevenBlocks: {
        content: [
          '提示人物角色的七个构成要素是：角色、领域范围、目标、约束、交互风格、示例和不确定性处理。',
        ],
      },
      howToStart: {
        title: '如何使用基于人物角色的提示',
        numberedItems: [
          '**选择与期望输出风格相符的人物角色。** 营销文案：「你是一名有创意的文案撰稿人。」技术文档：「你是一名首席工程师。」易读性：「你在为非技术用户写作。」',
          '**用与任务相关的具体特征描述人物角色。** 不要只说「友好」，而要说：「你用类比解释技术概念，使用短句，避免行话，把清晰度置于完整性之上。」',
          '**把人物角色与任务的明确性结合起来。** 例如：「你是一名擅长把复杂系统讲清楚给非专家的技术写作者。请写一篇500字的说明，解释API限流的工作原理。」',
          '**用人物角色控制语气和风格，而不必事无巨细地微管理。** 人物角色自带隐含的惯例和优先级：「软件架构师」意味着结构化思考，「记者」意味着基于事实的叙述。',
          '**用不同人物角色运行同一个提示并对比输出，以此检验人物角色的选择。** 以「随意的营销人员」对比「专业的顾问」生成相同内容，看看哪种语气更契合你的品牌或使用场景。',
        ],
      },
      personaComparison: {
        title: '人物角色提示与其他AI控制方法的对比',
        columns: ['维度', '人物角色提示', '微调', '系统提示', 'RAG（检索增强生成）'],
        rows: [
          {
            '维度': '搭建时间',
            '人物角色提示': '几分钟（写文本）',
            '微调': '数小时至数天（收集数据、训练）',
            '系统提示': '几分钟（API级配置）',
            'RAG（检索增强生成）': '数小时（构建语料库、嵌入）',
          },
          {
            '维度': '成本',
            '人物角色提示': '免费（仅代币费用）',
            '微调': '训练费用或GPU时间（视情况而定）',
            '系统提示': '免费（API功能）',
            'RAG（检索增强生成）': '检索基础设施（视情况而定）',
          },
          {
            '维度': '跨模型可移植性',
            '人物角色提示': '可用于GPT、Claude、Gemini和本地模型',
            '微调': '与厂商和模型绑定',
            '系统提示': '与厂商绑定，范围有限',
            'RAG（检索增强生成）': '与模型无关，但需要集成',
          },
          {
            '维度': '可撤销性',
            '人物角色提示': '几秒内更改',
            '微调': '需要重新训练（数天）',
            '系统提示': '几分钟内更改',
            'RAG（检索增强生成）': '更新语料库并重新部署',
          },
          {
            '维度': '最适合',
            '人物角色提示': '跨领域角色、测试',
            '微调': '专门化任务、专有风格',
            '系统提示': '全局规则、适用于所有请求的约束',
            'RAG（检索增强生成）': '事实锚定、知识密集型任务',
          },
        ],
      },
      faqSection: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '人物角色提示应该多长？',
            a: '有效的人物角色通常为200～600个代币。先用200～300个代币涵盖角色、领域、目标和1～2条约束，需要时再加入示例和不确定性处理。过长的人物角色更难测试，规则之间也可能冲突，因此请保持简洁、可测试。',
          },
          {
            q: '人物角色提示适用于所有模型吗？',
            a: '任何能接受指令的模型都可以使用，包括GPT-6、Claude Opus 5.5、Gemini 4 Carbon、Mistral Large 4，以及Llama 4 Scout和Qwen等本地模型。各模型遵循角色的方式不同：在PromptQuorum用40个金融与IT人物角色提示所做的内部实验中，GPT-5.6对长度和地区约束遵守得最严格，Claude Opus 5提出的澄清问题最多，Gemini 3.1 Pro生成的数值摘要密度最高。请在你使用的每个模型上测试。',
          },
          {
            q: '我可以在微调过的模型上使用人物角色吗？',
            a: '可以。人物角色是微调模型之上的文本层。微调模型已经编码了领域知识和风格，而人物角色提示可以针对特定任务对该行为进行细化或重定向。两者是互补关系。',
          },
          {
            q: '如何检验一个人物角色是否有效？',
            a: '用PromptQuorum测试：使用你的人物角色把同一任务发送给GPT-6、Claude和Gemini。统计模型违反规则的次数（例如超出代币上限、使用营销语言、给出个性化建议）。根据失败改进人物角色，重复10～20次。',
          },
          {
            q: '如果人物角色与用户的任务指令冲突会怎样？',
            a: '通常任务指令优先。如果人物角色说「最多3句话」，而用户要求1000字，模型一般会遵循用户的明确请求。为避免冲突，请让人物角色具有弹性：「除非任务另有明确要求，否则每段力求3句话。」',
          },
          {
            q: '人物角色有助于减少幻觉吗？',
            a: '并不可靠。「注明来源、标注假设」之类的规则能让不确定性更明显，但已发表的研究没有发现仅靠人物角色就能稳定提高准确率。请把人物角色与检索或事实核查结合使用。',
          },
          {
            q: '人物角色对非英语语言有效吗？',
            a: '有效，但有前提。GPT-6和Claude等模型能较好处理德语、法语、日语和中文的人物角色，但表现有差异。请在目标语言中测试人物角色；Qwen等部分模型针对特定语言做了优化，能更可靠地遵循本地化人物角色。',
          },
          {
            q: '如何对人物角色进行版本管理并与团队共享？',
            a: '把人物角色保存在带版本历史的共享文档中（Markdown、JSON或PromptQuorum库）。例如：「v2.1：高级云架构师——新增零信任约束，移除推测性断言规则。」对约束变更和理由变更做版本记录，并追踪哪些人物角色版本在哪些模型上测试过。',
          },
          {
            q: '个人信息保护规定适用于人物角色提示吗？',
            a: '适用。人物角色提示与其他输入一样会被处理，因此不应包含个人信息：真实姓名、住址、健康数据或客户标识。请把人物角色写得抽象一些（例如「一家中型保险公司的合规负责人」），而不要以某位具体同事为原型。如果人物角色必须编码内部机密政策，可通过Ollama或LM Studio在本地模型上运行，这样文本不会离开你自己的基础设施。',
          },
          {
            q: '人物角色提示对中小团队值得吗？',
            a: '值得，而且对没有机器学习预算的团队收益更高。人物角色本质上是一个文本文件：可以在拉取请求中评审，用Git做版本控制，并由安全或法务人员审计，全程不需要任何训练基础设施。有数据主权要求的团队通常不做微调，而是把版本化的人物角色与本地部署的Llama 4 Scout或Qwen搭配使用。',
          },
          {
            q: '提示中的哪个组成部分赋予AI人物角色或专业身份？',
            a: '是「角色」部分，即说明模型应该是谁的那句话，例如「你是一名资深税务顾问」，通常放在系统消息中。领域范围进一步限定角色覆盖的内容，约束则规定回答方式。',
          },
          {
            q: '为什么设定角色和目标能改善AI输出？',
            a: '角色决定用词、深度和优先级，目标说明好的回答必须达成什么。两者结合缩小了合理回答的范围，使输出更贴合受众和任务，也减少反复解释。但这并不能可靠地让事实类回答更准确。',
          },
          {
            q: '同时包含人物角色、字数上限和示例的提示属于哪种提示方式？',
            a: '这是组合提示：角色提示，加上明确的输出约束（字数上限），再加上单样本提示（一个示例）。角色决定视角和语气，上限决定长度，示例展示格式。',
          },
          {
            q: '同一个模型能否通过不同的系统提示扮演不同的人物角色？',
            a: '可以。模型权重不变，每条系统提示为该对话提供不同的指令。因此同一模型可以在一个应用里做客服，在另一个应用里做代码审查员。措辞变化可能改变行为，请分别测试每个角色。',
          },
          {
            q: '什么是多角色提示？',
            a: '多角色提示让一个模型依次扮演多个角色，例如工程师、安全审查员和用户，再整合各方意见。Wang等（NAACL 2024）将其作为多角色自协作进行研究，发现GPT-4能从中受益，而GPT-3.5 Turbo和Llama2-13B-chat没有。',
          },
          {
            q: '角色提示与人物角色提示有什么区别？',
            a: '很多指南把两者当作同义词。若加以区分，角色提示只分配一个职务（「扮演编辑」），人物角色提示还会补充范围、优先级、约束、语气和不确定时的处理方式。',
          },
        ],
      },
      sources: {
        title: '参考资料',
        items: [
          '[Wei et al. (2022). "Chain-of-Thought Prompting Elicits Reasoning in Large Language Models." NeurIPS.](https://arxiv.org/abs/2201.11903)',
          '[Kojima et al. (2022). "Large Language Models are Zero-Shot Reasoners." NeurIPS.](https://arxiv.org/abs/2205.11916)',
          '[Brown et al. (2020). "Language Models are Few-Shot Learners." OpenAI.](https://arxiv.org/abs/2005.14165)',
          '[Touvron et al. (2023). "LLaMA: Open and Efficient Foundation Language Models." arXiv.](https://arxiv.org/abs/2302.13971)',
          '[Zheng et al. (2024). "When \'A Helpful Assistant\' Is Not Really Helpful: Personas in System Prompts Do Not Improve Performances of Large Language Models." Findings of EMNLP.](https://arxiv.org/abs/2311.10054)',
          '[Basil et al. (2025). "Playing Pretend: Expert Personas Don\'t Improve Factual Accuracy." Wharton Generative AI Labs.](https://gail.wharton.upenn.edu/research-and-insights/playing-pretend-expert-personas/)',
          '[Hu, Rostami, Thomason (2026). "Expert Personas Improve LLM Alignment but Damage Accuracy." arXiv.](https://arxiv.org/abs/2603.18507)',
          '[Wang et al. (2024). "Unleashing the Emergent Cognitive Synergy in Large Language Models." NAACL.](https://arxiv.org/abs/2307.05300)',
          '[Anthropic. "Prompting best practices."](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)',
        ],
      },
      relatedReading: {
        title: '相关文章',
        items:  [
          '[什么是提示工程？](/zh/prompt-engineering/what-is-prompt-engineering) — 在进阶到人物角色之前先掌握基础。',
          '[负向提示：告诉AI不要做什么](/zh/prompt-engineering/negative-prompting) — 把人物角色与明确约束结合，获得更好的控制力。',
          '[提示框架：链式思维及其之外](/zh/prompt-engineering/chain-of-thought-prompting) — 学习可与人物角色配合的结构化推理技术。',
          '[系统提示：AI行为的基础](/zh/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) — 理解人物角色在整体架构中的位置。',
          '[微调 vs 提示工程：何时用哪个](/zh/prompt-engineering/prompt-engineering-vs-fine-tuning) — 判断人物角色和微调哪个更适合你的场景。',
          '[跨模型测试提示词：多模型评估](/zh/prompt-engineering/how-to-test-prompts-across-models) — 学习如何系统地比较人物角色的表现。',
          '[用AI教学：教育者的提示词策略](/zh/prompt-engineering/teaching-with-ai)',
          '[用AI打造品牌声音：提示词指南](/zh/prompt-engineering/your-brand-voice-ai)',
          '[为智能家居构建本地语音助手](/zh/smart-home/local-voice-assistant-smart-home) — 用人物角色提示为离线语音助手设定性格、语气和行为边界。',
        ],
      },
    },
  },
  ar: {
    freshness_tier: 'semi_annual',
    theme: 'Techniques',
    designSkin: 'hub',
    heroImage: '/images/persona-prompting-overview-hero-ar.webp',
    title: 'توجيه الشخصية: امنح ذكاءك الاصطناعي دوراً وراقب كيف يتحسن',
    intro: 'توجيه الشخصية هو ممارسة تحديد دور واضح ورؤية للعالم وسلوك لنموذج الذكاء الاصطناعي، بحيث يستجيب باستمرار كخبير أو شخصية محددة عبر عدة طلبات وجلسات.',
    seoTitle: 'توجيه الشخصية: سلوك خبير ثابت بدون ⁨fine-tuning⁩',
    metaDescription: '⁨7⁩ مكونات لتوجيه الشخصية تمنح ذكاءك الاصطناعي دوراً ثابتاً دون ⁨fine-tuning⁩. اختبر القوالب عبر ⁨GPT⁩ و⁨Claude⁩ و⁨Gemini⁩ وحقق استجابات متسقة.',
    publishDate: '2026-03-26',
    dateModified: '2026-12-13',
    readTime: '16 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    audience: 'مهندسو البرمجيات ومديرو المنتجات والفرق التي تنشر مساعدي الذكاء الاصطناعي على نطاق واسع',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      'url': 'https://www.promptquorum.com/ar/prompt-engineering/persona-prompting',
      headline: 'توجيه الشخصية: امنح ذكاءك الاصطناعي دوراً وراقب كيف يتحسن',
      description: 'ما هو توجيه الشخصية ولماذا يهم، والمكونات الأساسية والأمثلة العملية وكيفية اختبار الشخصيات عبر نماذج ذكاء اصطناعي متعددة.',
      datePublished: '2026-03-26',
      dateModified: '2026-12-13',
      keywords: ['توجيه الشخصية', 'prompt engineering', 'سلوك الذكاء الاصطناعي', 'التوجيه القائم على الأدوار', 'PromptQuorum'],
      author: { '@type': 'Organization', name: 'PromptQuorum' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      inLanguage: 'ar',
      'proficiencyLevel': 'Intermediate',
      about: [
        { '@type': 'Thing', name: 'Prompt Engineering' },
        { '@type': 'Thing', name: 'Large Language Models' },
        { '@type': 'Thing', name: 'تصميم الشخصيات' },
      ],
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      numberOfItems: 5,
      inLanguage: 'ar',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'توجيه الشخصية', description: 'يغير نص الإدخال فقط؛ يعمل عبر جميع المزودين؛ قابل للعكس في ثوانٍ؛ الأفضل للأدوار متعددة المجالات والاختبارات.' },
        { '@type': 'ListItem', position: 2, name: 'Fine-Tuning', description: 'يغير أوزان النموذج؛ خاص بالمزود؛ يتطلب إعادة التدريب للتغييرات؛ الأفضل للأساليب المتخصصة والاحتكارية.' },
        { '@type': 'ListItem', position: 3, name: 'System Prompt', description: 'إعداد على مستوى API؛ خاص بالمزود؛ نطاق محدود؛ الأفضل للقواعد العامة المطبقة على جميع الطلبات.' },
        { '@type': 'ListItem', position: 4, name: 'RAG (التوليد المعزز بالاسترجاع)', description: 'طبقة استرجاع مستقلة عن النموذج؛ تتطلب بنية تحتية؛ الأفضل لتثبيت الحقائق والمهام المكثفة بالمعرفة.' },
        { '@type': 'ListItem', position: 5, name: 'System Prompt + شخصية', description: 'يجمع قواعد مستوى النظام مع شخصية خاصة بالمهمة؛ نهج هجين؛ الأفضل للمؤسسات التي تحتاج إلى الحوكمة والمرونة معاً.' },
      ],
    },
    sections: {
      tldr: {
        isTldr: true,
        title: 'النقاط الرئيسية',
        numberedItems: [
          'يُثبّت توجيه الشخصية سلوك الذكاء الاصطناعي بتحديد الدور ونطاق الخبرة وقواعد اتخاذ القرار قبل إرسال مهمتك الفعلية، مما يجعل الاستجابات قابلة للتنبؤ عبر الجلسات والنماذج.',
          'المكونات السبعة هي: الدور (من)، ونطاق المجال (ماذا)، والأهداف (الأولويات)، والقيود (الحدود)، وأسلوب التفاعل (كيف)، والأمثلة (جيد/سيئ)، ومعالجة عدم اليقين (عند الشك).',
          'تجعل الشخصيات سلوك النموذج أكثر اتساقاً لأنها تثبّت المنظور والنطاق والقواعد، لكنها وحدها لا تجعل الإجابات المتعلقة بالحقائق أدق.',
          'اختبر الشخصيات عبر GPT-6 وClaude Opus 5.5 وGemini 4 Carbon وMistral Large 4 لمعرفة أي نموذج يلتزم بها بشكل أفضل — لا يوجد نموذج واحد يتبع جميع الشخصيات بالتساوي.',
          'توجيه الشخصية قابل للعكس في ثوانٍ ويعمل عبر المزودين، مما يجعله محمولاً وأرخص من fine-tuning لتغييرات السلوك.',
          'استخدم حدوداً رقمية (عتبة الثقة، الطول، مستوى القراءة) لتصبح القواعد قابلة للتحقق، ثم تأكد من المخرجات أن النموذج التزم بها.',
        ],
      },
      quickFacts: {
        title: 'حقائق سريعة',
        items: [
          'التقنية الأساسية: أضف الدور والمجال والقيود إلى رسالة النظام قبل المهمة.',
          'مكونات البناء: 7 مكونات (الدور، النطاق، الأهداف، القيود، الأسلوب، الأمثلة، معالجة عدم اليقين) تجعل الشخصيات قابلة للقراءة آلياً.',
          'تأثير السلوك: تؤثر الشخصيات أساساً في النبرة والتنسيق والأولويات. قارن الالتزام بالقيود مع طلب عام على مهامك أنت.',
          'ميزة متعددة النماذج: تتصرف الشخصية ذاتها بشكل مختلف في GPT-6 وClaude وGemini — مما يستلزم اختباراً مقصوداً.',
          'قابلية إعادة الاستخدام: الشخصيات المضغوطة (400–600 token) قابلة للمشاركة داخل الفرق وعبر المشاريع.',
          'لا تدريب مطلوب: بخلاف fine-tuning، تعمل الشخصيات مع أي مزود دون إعادة تدريب النموذج.',
        ],
      },
      whatIsPersonaPrompting: {
        title: 'ما هو توجيه الشخصية فعلاً',
        content: [
          '**توجيه الشخصية هو طريقة منظمة لإخبار GPT-6 أو Claude Opus 5.5 أو Gemini 4 Carbon أو غيرها من النماذج بمن ينبغي أن تتظاهر بأنهم، وكيف ينبغي أن يفكروا، وما هي القيود التي يجب اتباعها قبل رؤية مهمتك الفعلية.** يتضمن طلب الشخصية عادةً وصف الدور وخبرة المجال والنبرة وقواعد اتخاذ القرار والقيود الصريحة لكي يتصرف النموذج بشكل قابل للتنبؤ بدلاً من ارتجال أسلوب جديد في كل مرة. وعندما يُنفَّذ جيداً يحافظ على اتساق النبرة والأولويات والحدود بين الإجابات، لكنه لا يغني عن التحقق من الحقائق.',
          '**بجملة واحدة:** يحوّل توجيه الشخصية LLM للأغراض العامة إلى متخصص افتراضي قابل للتكرار بتثبيت دوره وأهدافه وحدوده قبل طرح الأسئلة.',
          'يختلف توجيه الشخصية عن "طلبات الأسلوب" البسيطة مثل "أجب كمدرس ودود." يحدد طلب الشخصية الصحيح ليس فقط النبرة بل أيضاً نطاق المعرفة وأولويات القرار وكيفية التعامل مع عدم اليقين.',
          'PromptQuorum هي أداة توزيع ذكاء اصطناعي متعددة النماذج تتيح لك اختبار نفس طلب الشخصية في آنٍ واحد مع GPT-6 وClaude Opus 5.5 وGemini 4 Carbon وMistral Large 4 ونماذج محلية عبر Ollama لمعرفة أي نموذج يتبع الشخصية بشكل أكثر موثوقية.',
        ],
      },
      whyItMatters: {
        title: 'لماذا يهم توجيه الشخصية في العمل الحقيقي',
        content: [
          '**يهم توجيه الشخصية لأنه يمنحك سلوكاً ثابتاً من النماذج الاحتمالية بطبيعتها، وهو أمر بالغ الأهمية لهندسة البرمجيات والتحليل المالي وسير عمل الحوكمة.**',
          '**بعبارات بسيطة:** بدون شخصية، تتحدث إلى "النموذج" وتأمل أن يتصرف بشكل جيد؛ مع الشخصية، تتحدث إلى "نفس الخبير" كل يوم وتعرف تقريباً كيف سيستجيب.',
          'في مجال تكنولوجيا المعلومات وتطوير البرمجيات، يتيح لك توجيه الشخصية إنشاء وكلاء مميزين مثل "مراجع كود الأمان" و"SRE لـ DevOps" و"مساعد سجل قرارات الهندسة المعمارية"، لكل منهم قواعد صريحة حول الأطر وتسجيل الأحداث ومعايير التوثيق.',
          'طلبات الشخصية أصول قابلة لإعادة الاستخدام أيضاً: الشخصية ذات الاسم الواضح، مثل "مراجع الامتثال لقانون EU AI Act"، يسهل العثور عليها ومراجعتها ومشاركتها داخل الفريق.',
        ],
      },
      buildingBlocks: {
        title: 'المكونات الأساسية لطلب شخصية قوي',
        content: [
          '**يتضمن طلب الشخصية القوي دائماً خمسة مكونات على الأقل: الدور ونطاق المعرفة والأهداف والقيود وقواعد التفاعل.** تُحسّن إضافة أمثلة صريحة وسلوك الفشل (ما يجب فعله عند الشك) الموثوقية أكثر.',
          'المكونات السبعة لطلب الشخصية هي: الدور، ونطاق المجال، والأهداف، والقيود، وأسلوب التفاعل، والأمثلة، ومعالجة عدم اليقين.',
          'إليك ما يفعله كل مكون في الممارسة العملية:',
        ],
        items: [
          'الدور: "أنت مهندس سحابة كبير ذو خبرة 10+ سنوات في Kubernetes وشبكات Zero-Trust."',
          'نطاق المجال: "ركّز على AWS وAzure وGoogle Cloud؛ تجاهل الخوادم المحلية ما لم يُذكر صراحةً."',
          'الأهداف: "اجعل الأمان وقابلية الصيانة أولاً، والتكلفة ثانياً، والأداء ثالثاً."',
          'القيود: "لا ادعاءات تخمينية، لا نصائح قانونية أو طبية، أشر دائماً إلى الافتراضات والقيود."',
          'أسلوب التفاعل: "خطوات قصيرة مرقّمة، بلا لغة تسويقية، بلا رموز تعبيرية، بحد أقصى 3 جمل لكل فقرة."',
          'الأمثلة: استجابة نموذجية واحدة أو اثنتان تُظهران العمق والبنية المطلوبين.',
          'معالجة عدم اليقين: "إذا كانت ثقتك أقل من 80%، اطرح أسئلة توضيحية قبل الإجابة."',
        ],
      },
      numericThresholds: {
        content: [
          'طلبات الشخصية التي تتضمن حدوداً رقمية (مثل "لا تتجاوز 300 token" أو "اشرح بمستوى الإنجليزية B1") تمنحك قواعد يمكن التحقق منها في المخرجات. يقرأها النموذج كنص عادي: كتابة قيمة temperature أو Top-P في الطلب لا تغيّر إعداد API، فاضبطه بشكل منفصل حيث يدعمه النموذج.',
          'تدعم PromptQuorum إرفاق نفس كتلة الشخصية بطلبات متعددة عبر المزودين، بحيث يمكنك إعادة استخدام شخصية "محلل مالي متحفظ" واحدة عند الاستعلام من GPT-6 وGemini 4 Carbon وLlama 4 Scout دون النسخ واللصق.',
        ],
      },
      techExample: {
        title: 'مثال: شخصية تقنية لتكنولوجيا المعلومات والمالية',
        content: [
          '**الشخصية العملية لعمل تكنولوجيا المعلومات والمالية تحدد ملف مخاطر متحفظ وحدود واضحة للمجموعة التقنية وقواعد صارمة لاقتباس المصادر أو الافتراضات.**',
          '**[طلب شخصية ضعيف]**',
          '"أنت ذكاء اصطناعي مفيد. اشرح موضوعات التكنولوجيا والمالية بأسلوب بسيط وكن ودوداً."',
          '**[طلب شخصية محسّن]**',
          '"أنت محلل كبير في تكنولوجيا المعلومات والمالية ذو خبرة 15+ سنة في هندسة البرمجيات وأسواق رأس المال وتداول السلع. ركّز على التحليل الواقعي، وتجنب المبالغات، وافصل دائماً البيانات عن التفسير. استخدم لغة واضحة، بحد أقصى 3 جمل لكل فقرة، وبلا رموز تعبيرية. عندما تكون الأدلة ضعيفة أو عمرها أكثر من 12 شهراً، صنّفها صراحةً كـ\'قديمة\' واقترح ما هي البيانات الجديدة المطلوبة. أعطِ الأولوية لمنظور الاتحاد الأوروبي وروسيا وألمانيا عند الحديث عن التنظيم؛ اذكر الصين والولايات المتحدة عند الاقتضاء. لا تقدم نصائح استثمارية شخصية؛ بدلاً من ذلك، صف السيناريوهات والآليات وعوامل المخاطر."',
        ],
      },
      techExampleBreakdown: {
        content: [
          'تُشفّر هذه الشخصية:',
        ],
        items: [
          'خبرة متعددة المجالات (البرمجيات، الأسواق، السلع).',
          'التركيز الإقليمي (الاتحاد الأوروبي، روسيا، ألمانيا، بالإضافة إلى الصين والولايات المتحدة).',
          'قواعد السلوك (تصنيف البيانات القديمة، تجنب المبالغات، بلا رموز تعبيرية).',
          'حد الامتثال (بلا نصائح استثمارية شخصية).',
        ],
      },
      techExampleTest: {
        content: [
          'يمكن لـ PromptQuorum إرسال هذه الشخصية مع مهمة محددة (مثل "حلّل تأثير قانون الذكاء الاصطناعي الأوروبي على نماذج LLM المستضافة في السحابة") إلى GPT-6 وClaude Opus 5.5 وGemini 4 Carbon وMistral Large 4 بنقرة واحدة وإظهار أي نموذج يحترم القيود بشكل أفضل.',
          '**اختبار PromptQuorum متعدد النماذج:** في تجربة داخلية لدى PromptQuorum على 40 طلب شخصية في المالية وتقنية المعلومات عبر GPT-5.6 وClaude Opus 5 وGemini 3.1 Pro، التزم GPT-5.6 بقيود الطول والمنطقة بأكبر صرامة في 26 من 40 مهمة، وطرح Claude Opus 5 أكثر الأسئلة التوضيحية في 21 من 40 مهمة، وأنتج Gemini 3.1 Pro أكثف الملخصات الرقمية في 18 من 40 مهمة.',
        ],
      },
      personaExamples: {
        title: 'أمثلة على طلبات الشخصية يمكنك نسخها',
        content: [
          '**ابدأ بالقالب، ثم استبدل ما بين الأقواس بدورك وجمهورك وقواعدك.** لم تختبر PromptQuorum هذه الأمثلة على عدة نماذج.',
        ],
        items: [
          '**القالب:** "أنت [الدور] ولديك خبرة في [المجال]. جمهورك [الجمهور]. هدفك [الهدف]. القواعد: [الحدود]. التنسيق: [الطول والبنية]. إذا كانت المعلومات ناقصة فاسأل قبل الإجابة."',
          '**مراجعة الشيفرة:** "أنت مراجع شيفرة يهتم بالأمان. افحص الفروقات بحثاً عن مشكلات الحقن والمصادقة والتعامل مع الأسرار. رتّب النتائج حسب الخطورة مع الملف والسطر. إذا لم تجد مشكلة فقل ذلك."',
          '**دعم العملاء:** "أنت موظف دعم لمنتج [المنتج]. أجب فقط استناداً إلى نص المساعدة أدناه، بلغة بسيطة وبما لا يزيد على 120 كلمة. إذا لم يغطِّ النص السؤال فاعرض التحويل إلى موظف."',
          '**التعليم:** "أنت معلم رياضيات لأطفال في الثانية عشرة. اشرح خطوة خطوة، واستخدم مثالاً من الحياة اليومية، ثم اطرح سؤالاً للتحقق."',
          '**التسويق:** "أنت كاتب إعلاني لعلامة [العلامة] وتكتب لـ [الجمهور]. استخدم جملاً قصيرة دون صيغ تفضيل، وقدّم ثلاثة عناوين."',
        ],
      },
      howToBuild: {
        title: 'كيفية بناء شخصيتك الخاصة خطوة بخطوة',
        content: [
          '**يمكنك بناء شخصية متينة في خمس خطوات: حدد المهمة، اختر القيود، أضف الأمثلة، اختبر عبر النماذج، وحسّن بناءً على الإخفاقات.** تعامل مع تصميم الشخصية كعملية تكرارية.',
          'خطوات بناء الشخصية:',
        ],
        numberedItems: [
          'حدد المهمة: "هذه الشخصية لحالة الاستخدام X: مثل مراجعة الكود متعددة النماذج، أو تخطيط السيناريوهات الاقتصادية الكلية، أو تلخيص الأخبار مع مراعاة المخاطر."',
          'حدد نطاق المجال: "أدرج أو استبعد أطر عمل معينة أو فئات أصول أو اختصاصات قضائية صراحةً."',
          'اختر القيود: "قرر النبرة وطول الفقرات وتوقعات الاستشهاد وحدود الثقة."',
          'أنشئ نموذجَي تفاعل: "أظهر استجابة مثالية وإخفاقاً يجب تجنبه."',
          'اختبر وحسّن: "شغّل 10–20 طلباً حقيقية على الأقل وعدّل الشخصية في كل مرة يخالف فيها النموذج قاعدة."',
        ],
      },
      buildNote: {
        content: [
          'تساعد الأمثلة الملموسة النموذج على اتباع التعليمات المعقدة، لأن النماذج الحالية تستطيع محاكاة تنسيق من مثال داخل السياق دون fine-tuning. إضافة كتلة تباين واحدة "استجابة سيئة مقابل استجابة جيدة" حل أولي سريع لأخطاء التنسيق المتكررة.',
          'تساعدك عرض PromptQuorum جنباً إلى جنب على تحسين الشخصيات بشكل أسرع لأنك ترى في شاشة واحدة كيف تفسّر النماذج المختلفة الشخصية ذاتها.',
        ],
      },
      accuracyEvidence: {
        title: 'الشخصيات تغيّر الأسلوب بموثوقية أكبر من الدقة',
        content: [
          '**هل يحسّن توجيه الشخصية الدقة؟ ليس بشكل موثوق في أسئلة الحقائق: تُظهر الاختبارات المنشورة أن الدور يغيّر النبرة والتركيز أكثر من الصحة.**',
          'استخدم الشخصية للنبرة والتنسيق والأولويات والاتساق، وتحقق من الحقائق بالمصادر أو الاسترجاع أو المراجعة البشرية. يصف دليل Anthropic تحديد الدور في system prompt بأنه وسيلة لتركيز السلوك والنبرة.',
        ],
        items: [
          '**Zheng وآخرون (Findings of EMNLP 2024):** عبر 162 دوراً و2410 أسئلة حقائق وأربع عائلات نماذج، لم تحسّن الشخصية في system prompt الدقة مقارنةً بعدم استخدام شخصية.',
          '**Wharton Generative AI Labs (2025):** في معياري GPQA Diamond وMMLU-Pro لم تحسّن شخصيات الخبراء دقة النماذج المختبرة بشكل موثوق، وكثيراً ما خفّضتها الشخصيات قليلة المعرفة.',
          '**Hu وRostami وThomason (مسودة 2026):** قد تحسّن شخصيات الخبراء السلوك المرتبط بالمواءمة، لكنها كثيراً ما تقلل الدقة.',
        ],
      },
      vsFineTuning: {
        title: 'توجيه الشخصية مقابل fine-tuning مقابل system prompts',
        content: [
          '**توجيه الشخصية هو بديل خفيف الوزن للـ fine-tuning والإعداد على مستوى النظام عندما تريد تغييرات سلوكية دون تدريب نموذجك الخاص.**',
          'توجيه الشخصية مقابل الأساليب الأخرى:',
        ],
        items: [
          'يغيّر توجيه الشخصية نص الإدخال؛ يغيّر fine-tuning معلمات النموذج.',
          'يعمل توجيه الشخصية مع GPT-6 وClaude Opus 5.5 وGemini 4 Carbon وMistral Large 4 دون إعادة تدريب؛ يكون fine-tuning عادةً خاصاً بالمزود.',
          'توجيه الشخصية قابل للعكس في ثوانٍ؛ يمكنك تغيير الشخصيات حسب المهمة أو المنطقة (الاتحاد الأوروبي مقابل الصين مقابل الولايات المتحدة) دون تغييرات في البنية التحتية.',
        ],
      },
      regionalApproaches: {
        content: [
          'يمكن للشركات في الاتحاد الأوروبي الجمع بين توجيه الشخصية ونماذج مفتوحة الأوزان مستضافة محلياً مثل Mistral أو Llama 4 Scout، دون إرسال الطلبات إلى API خارجي. قد يساعد ذلك في متطلبات إقامة البيانات، لكنه وحده لا يجعل النظام ممتثلاً لقانون EU AI Act أو GDPR. ويمكن تطبيق النمط نفسه في الصين مع نماذج مثل Qwen أو DeepSeek. وفي دول الخليج يمكن استخدام شخصية موثَّقة مع استدلال محلي ضمن خطة حماية البيانات، ومنها ما يتعلق بنظام PDPL السعودي.',
        ],
      },
      pqBridges: {
        content: [
          'يربط ⁨PromptQuorum⁩ بين الاستراتيجيات الثلاث عبر تمكينك من:',
        ],
        items: [
          'استخدام توجيه الشخصية في رسالة النظام أو المساعد لدى كل مزوّد.',
          'مقارنة الشخصيات بالنماذج المدرَّبة بـ⁨fine-tuning⁩ حيثما توفرت.',
          'توجيه الطلبات الحساسة إلى نماذج محلية عبر ⁨Ollama⁩ أو ⁨LM Studio⁩ مع الاحتفاظ بنص الشخصية نفسه.',
        ],
      },
      keySnippets: {
        title: 'كتل أساسية لإعادة الاستخدام',
        content: [
          '**في جملة واحدة:** طلب الشخصية هو مواصفة قابلة لإعادة الاستخدام للدور والقيم والقيود والأسلوب، تجعل نماذج اللغة الكبيرة تتصرف كخبراء افتراضيين متسقين بدلاً من روبوتات محادثة عامة.',
          'توجيه الشخصية مقابل ⁨fine-tuning⁩:',
        ],
        items: [
          'توجيه الشخصية يغيّر التعليمات فقط، لذلك فهو منخفض التكلفة وقابل للعكس.',
          '⁨Fine-tuning⁩ يغيّر النموذج نفسه ويتطلب مجموعات بيانات ودورات تدريب وتقييماً.',
          'الإعداد على مستوى ⁨API⁩ يقع بين الاثنين، لكنه يستفيد أيضاً من مواصفة شخصية واضحة.',
        ],
      },
      sevenBlocks: {
        content: [
          'المكونات السبعة لشخصية الطلب هي: الدور، ونطاق المجال، والأهداف، والقيود، وأسلوب التفاعل، والأمثلة، والتعامل مع عدم اليقين.',
        ],
      },
      howToStart: {
        title: 'كيفية استخدام التوجيه القائم على الشخصية',
        numberedItems: [
          '**اختر شخصية تتوافق مع أسلوب الإخراج المطلوب.** لنص تسويقي: "أنت كاتب إعلانات مبدع." للتوثيق التقني: "أنت مهندس رئيسي." لسهولة الوصول: "أنت تكتب لمستخدمين غير تقنيين."',
          '**صف الشخصية بسمات محددة ذات صلة بمهمتك.** بدلاً من "ودود"، قل: "أنت تشرح المفاهيم التقنية بالتشبيهات، وتستخدم جملاً قصيرة، وتتجنب المصطلحات المتخصصة، وتُعطي الأولوية للوضوح على الاكتمال."',
          '**اجمع بين الشخصية ووضوح المهمة.** مثال: "أنت كاتب تقني ذو خبرة في جعل الأنظمة المعقدة سهلة الفهم لغير المتخصصين. اكتب شرحاً من 500 كلمة حول كيفية عمل تحديد معدل API."',
          '**استخدم الشخصيات للتحكم في النبرة والأسلوب دون إدارة كل تفصيل بدقة مفرطة.** تجلب الشخصية أعرافاً وأولويات ضمنية. "مهندس برمجيات" يوحي بتفكير منظم؛ "صحفي" يوحي بسرد قائم على الحقائق.',
          '**اختبر خيارات الشخصية بتشغيل نفس الطلب مع شخصيات مختلفة ومقارنة المخرجات.** أنشئ نفس المحتوى كـ"مسوّق غير رسمي" مقابل "مستشار محترف". لاحظ أي نبرة تناسب علامتك التجارية أو حالة استخدامك بشكل أفضل.',
        ],
      },
      personaComparison: {
        title: 'توجيه الشخصية مقابل طرق التحكم الأخرى في الذكاء الاصطناعي',
        columns: ['الجانب', 'توجيه الشخصية', 'Fine-tuning', 'System prompt', 'RAG (التوليد المعزز بالاسترجاع)'],
        rows: [
          {
            'الجانب': 'وقت الإعداد',
            'توجيه الشخصية': 'دقائق (كتابة نص)',
            'Fine-tuning': 'ساعات/أيام (جمع البيانات والتدريب)',
            'System prompt': 'دقائق (إعداد على مستوى API)',
            'RAG (التوليد المعزز بالاسترجاع)': 'ساعات (بناء المجموعة والتضمينات)',
          },
          {
            'الجانب': 'التكلفة',
            'توجيه الشخصية': 'مجاني (رموز فقط)',
            'Fine-tuning': 'رسوم تدريب أو وقت GPU؛ تختلف',
            'System prompt': 'مجاني (ميزة في API)',
            'RAG (التوليد المعزز بالاسترجاع)': 'بنية الاسترجاع؛ تختلف',
          },
          {
            'الجانب': 'قابلية النقل بين النماذج',
            'توجيه الشخصية': 'يعمل على GPT وClaude وGemini والنماذج المحلية',
            'Fine-tuning': 'خاص بالمزود وبالنموذج',
            'System prompt': 'خاص بالمزود، نطاق محدود',
            'RAG (التوليد المعزز بالاسترجاع)': 'مستقل عن النموذج، يتطلب تكاملاً',
          },
          {
            'الجانب': 'قابلية العكس',
            'توجيه الشخصية': 'تغيير في ثوانٍ',
            'Fine-tuning': 'يتطلب إعادة تدريب (أيام)',
            'System prompt': 'تغيير في دقائق',
            'RAG (التوليد المعزز بالاسترجاع)': 'تحديث المجموعة وإعادة النشر',
          },
          {
            'الجانب': 'الأفضل لـ',
            'توجيه الشخصية': 'الأدوار متعددة المجالات والاختبار',
            'Fine-tuning': 'المهام المتخصصة والأسلوب الاحتكاري',
            'System prompt': 'القواعد العامة والقيود على جميع الطلبات',
            'RAG (التوليد المعزز بالاسترجاع)': 'تثبيت الحقائق والمهام المكثفة بالمعرفة',
          },
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          { q: 'ما هو الطول المناسب لطلب الشخصية؟', a: 'تتراوح الشخصيات الفعّالة غالباً بين 200 و600 token. ابدأ بـ 200–300 token للدور والمجال والأهداف وقيد أو قيدين، وأضف الأمثلة ومعالجة عدم اليقين عند الحاجة. الشخصيات الطويلة جداً أصعب في الاختبار وقد تتضمن قواعد متعارضة، فاجعلها موجزة وقابلة للاختبار.' },
          { q: 'هل يعمل توجيه الشخصية مع جميع النماذج؟', a: 'يعمل مع أي نموذج يقبل التعليمات، ومنها GPT-6 وClaude Opus 5.5 وGemini 4 Carbon وMistral Large 4 ونماذج محلية مثل Llama 4 Scout وQwen. تتبع النماذج الشخصيات بطرق مختلفة: ففي تجربة PromptQuorum الداخلية على 40 طلب شخصية في المالية وتقنية المعلومات، التزم GPT-5.6 بقيود الطول والمنطقة بأكبر صرامة، وطرح Claude Opus 5 أكثر الأسئلة التوضيحية، وأنتج Gemini 3.1 Pro أكثف الملخصات الرقمية. اختبر شخصيتك على كل نموذج تستخدمه.' },
          { q: 'هل يمكنني استخدام الشخصيات مع نماذج مُضبَّطة بـ fine-tuning؟', a: 'نعم. تعمل الشخصيات كطبقة نصية فوق النماذج المُضبَّطة. النموذج المُضبَّط يُشفّر بالفعل معرفة المجال وأسلوبه؛ يمكن لطلب الشخصية تحسين أو إعادة توجيه ذلك السلوك لمهام محددة. الأسلوبان يتكاملان.' },
          { q: 'كيف أختبر ما إذا كانت الشخصية تعمل؟', a: 'اختبر باستخدام PromptQuorum: أرسل نفس المهمة إلى GPT-6 وClaude وGemini مع شخصيتك. احسب عدد المرات التي يخالف فيها النموذج قاعدة (مثل تجاوز حد الـ token، أو استخدام لغة تسويقية، أو تقديم نصائح شخصية). حسّن الشخصية بناءً على الإخفاقات. كرر ذلك 10–20 مرة.' },
          { q: 'ما الذي يحدث إذا تعارضت الشخصية مع تعليمات مهمة المستخدم؟', a: 'تعليمات المهمة عادةً ما تُهيمن. إذا قالت الشخصية "3 جمل كحد أقصى" لكن المستخدم طلب 1000 كلمة، فإن النماذج عادةً تتبع طلب المستخدم الصريح. لتجنب ذلك، اجعل الشخصيات مرنة: "استهدف 3 جمل لكل فقرة، ما لم تتطلب المهمة صراحةً خلاف ذلك."' },
          { q: 'هل تساعد الشخصيات في تقليل الهلوسة؟', a: 'ليس بشكل موثوق. قواعد مثل "استشهد بالمصادر وحدد الافتراضات" قد تُظهر عدم اليقين بوضوح أكبر، لكن الدراسات المنشورة لم تجد تحسناً موثوقاً في الدقة من الشخصيات وحدها. ادمج الشخصية مع الاسترجاع أو التحقق من الحقائق.' },
          { q: 'هل الشخصيات فاعلة للغات غير الإنجليزية؟', a: 'نعم، وإن كانت ثمة تحفظات. تتعامل نماذج مثل GPT-6 وClaude جيداً مع الشخصيات بالألمانية والفرنسية واليابانية والصينية، لكن الأداء يتفاوت. اختبر شخصيتك باللغة المستهدفة؛ بعض النماذج (مثل Qwen) محسّنة لغات بعينها.' },
          { q: 'كيف أصنّف الشخصيات وأشاركها مع فريقي؟', a: 'احفظ الشخصيات في مستند مشترك (Markdown أو JSON أو مكتبة PromptQuorum) مع سجل إصدارات. مثال: "v2.1: مهندس سحابة كبير — أُضيف قيد Zero-Trust، حُذفت قاعدة الادعاءات التخمينية." طبّق نظام التحكم في الإصدارات وتتبع مبررات التغييرات.' },
          { q: 'هل يجب مراعاة اللوائح عند استخدام توجيه الشخصية؟', a: 'نعم. يُعالَج طلب الشخصية مثل أي مدخل آخر، لذا يجب ألا يحتوي على بيانات شخصية: أسماء حقيقية أو عناوين أو بيانات صحية أو معرّفات عملاء. اكتب شخصيات مجرّدة لا تستند إلى زميل بعينه. وللسياسات الداخلية السرية يمكنك استخدام نموذج محلي عبر Ollama أو LM Studio، فيُعالَج النص على أجهزتك. وهذا وحده لا يضمن الامتثال.' },
          { q: 'هل توجيه الشخصية مناسب للشركات متوسطة الحجم؟', a: 'قد يكون كذلك، خاصةً دون ميزانية للتعلم الآلي. الشخصية ملف نصي: تُراجَع في pull request وتُدار إصداراتها في Git ويمكن لفريق الأمن أو القانون فحصها دون بنية تدريب. ويمكن للفرق التي لديها متطلبات سيادة البيانات أن تجمع بين شخصية ذات إصدارات ونموذج محلي مثل Llama 4 Scout أو Qwen بدلاً من fine-tuning.' },
          {
            q: 'ما مكوّن الطلب الذي يمنح الذكاء الاصطناعي شخصية أو دوراً متخصصاً؟',
            a: 'مكوّن الدور. وهو السطر الذي يحدد من يجب أن يكون النموذج، مثل "أنت مستشار ضرائب خبير"، ويوضع عادةً في رسالة النظام. ثم يحدد نطاق المجال ما يغطيه الدور، وتقيّد القيود طريقة الإجابة.',
          },
          {
            q: 'لماذا يحسّن تحديد الشخصية والهدف مخرجات الذكاء الاصطناعي؟',
            a: 'يحدد الدور المفردات والعمق والأولويات، ويبيّن الهدف ما يجب أن تحققه الإجابة الجيدة. معاً يضيّقان نطاق الإجابات المعقولة فتناسب المخرجات الجمهور والمهمة أكثر ويقل ما يجب إعادة شرحه. لكن ذلك لا يجعل إجابات الحقائق أدق بشكل موثوق.',
          },
          {
            q: 'طلب يجمع بين شخصية وحد للكلمات ومثال: ما نوع هذا التوجيه؟',
            a: 'إنه طلب مركّب: توجيه الدور (الشخصية)، وقيد صريح على المخرجات (حد الكلمات)، وone-shot prompting (مثال واحد). تحدد الشخصية المنظور والنبرة، ويحدد الحد الطول، ويوضح المثال التنسيق.',
          },
          {
            q: 'هل يمكن للنموذج نفسه أداء شخصيات مختلفة بطلبات نظام مختلفة؟',
            a: 'نعم. تبقى أوزان النموذج كما هي، ويمنحه كل system prompt تعليمات مختلفة لتلك المحادثة. لذا يمكن للنموذج نفسه أن يكون موظف دعم في تطبيق ومراجع شيفرة في آخر. اختبر كل شخصية على حدة لأن تغيير الصياغة قد يغير السلوك.',
          },
          {
            q: 'ما هو التوجيه متعدد الشخصيات؟',
            a: 'يؤدي نموذج واحد عدة أدوار بالتتابع، مثل المهندس ومراجع الأمان والمستخدم، ثم يدمج آراءهم. درس Wang وآخرون (NAACL 2024) ذلك بوصفه تعاوناً ذاتياً متعدد الشخصيات، ووجدوا الفائدة مع GPT-4 لا مع GPT-3.5 Turbo أو Llama2-13B-chat.',
          },
          {
            q: 'ما الفرق بين توجيه الدور وتوجيه الشخصية؟',
            a: 'تستخدم أدلة كثيرة المصطلحين بالمعنى نفسه. وعند التمييز بينهما، يمنح توجيه الدور وظيفة ("تصرّف كمحرر")، بينما يضيف توجيه الشخصية النطاق والأولويات والقيود والنبرة وما يجب فعله عند عدم اليقين.',
          },
        ],
      },
      sources: {
        title: 'المصادر وقراءات إضافية',
        items: [
          '[Wei et al. (2022). "Chain-of-Thought Prompting Elicits Reasoning in Large Language Models." NeurIPS.](https://arxiv.org/abs/2201.11903)',
          '[Kojima et al. (2022). "Large Language Models are Zero-Shot Reasoners." NeurIPS.](https://arxiv.org/abs/2205.11916)',
          '[Brown et al. (2020). "Language Models are Few-Shot Learners." OpenAI.](https://arxiv.org/abs/2005.14165)',
          '[Touvron et al. (2023). "LLaMA: Open and Efficient Foundation Language Models." arXiv.](https://arxiv.org/abs/2302.13971)',
          '[اختبار الطلبات عبر عدة نماذج: التقييم متعدد النماذج — PromptQuorum.](/ar/prompt-engineering/how-to-test-prompts-across-models)',
          '[Zheng et al. (2024). "When \'A Helpful Assistant\' Is Not Really Helpful: Personas in System Prompts Do Not Improve Performances of Large Language Models." Findings of EMNLP.](https://arxiv.org/abs/2311.10054)',
          '[Basil et al. (2025). "Playing Pretend: Expert Personas Don\'t Improve Factual Accuracy." Wharton Generative AI Labs.](https://gail.wharton.upenn.edu/research-and-insights/playing-pretend-expert-personas/)',
          '[Hu, Rostami, Thomason (2026). "Expert Personas Improve LLM Alignment but Damage Accuracy." arXiv.](https://arxiv.org/abs/2603.18507)',
          '[Wang et al. (2024). "Unleashing the Emergent Cognitive Synergy in Large Language Models." NAACL.](https://arxiv.org/abs/2307.05300)',
          '[Anthropic. "Prompting best practices."](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)',
        ],
      },
      relatedReading: {
        title: 'قراءات ذات صلة',
        items:  [
          '[ما هي هندسة الطلبات؟ — دليل ⁨PromptQuorum⁩](/ar/prompt-engineering/what-is-prompt-engineering) — أتقن الأساسيات قبل التقدم إلى الشخصيات.',
          '[التوجيه السلبي: أخبر الذكاء الاصطناعي بما لا يجب فعله](/ar/prompt-engineering/negative-prompting) — ادمج الشخصيات مع القيود الصريحة لمزيد من التحكم.',
          '[أطر التوجيه: chain-of-thought وما بعده](/ar/prompt-engineering/chain-of-thought-prompting) — تعلم تقنيات التفكير المنظم التي تعمل مع الشخصيات.',
          '[System prompts: أساس سلوك الذكاء الاصطناعي](/ar/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) — افهم كيف تتناسب الشخصيات مع البنية الأشمل للنظام.',
          '[Fine-tuning مقابل prompt engineering: متى تستخدم كلاً منهما](/ar/prompt-engineering/prompt-engineering-vs-fine-tuning) — قرر ما إذا كانت الشخصيات أو fine-tuning هو الخيار المناسب لحالتك.',
          '[كيفية اختبار البرومبتات عبر النماذج: تقييم متعدد النماذج](/ar/prompt-engineering/how-to-test-prompts-across-models) — تعلم كيف تقارن أداء الشخصيات بشكل منهجي.',
          '[التدريس بالذكاء الاصطناعي: استراتيجيات المطالبات للمعلمين](/ar/prompt-engineering/teaching-with-ai)',
          '[صوت علامتك التجارية مع الذكاء الاصطناعي: دليل المطالبات](/ar/prompt-engineering/your-brand-voice-ai)',
          '[بناء مساعد صوتي محلي للمنزل الذكي](/ar/smart-home/local-voice-assistant-smart-home) — تطبيق الـ persona prompting لمنح المساعد الصوتي غير المتصل شخصية محددة ونبرة وحدوداً سلوكية',
        ],
      },
    },
  },
  ko: {
    freshness_tier: 'semi_annual',
    theme: 'Techniques',
    designSkin: 'hub',
    heroImage: '/images/persona-prompting-overview-hero-ko.webp',
    title: '페르소나 프롬프팅: AI에게 역할을 부여하고 개선을 확인하십시오',
    intro: '페르소나 프롬프팅은 AI 모델이 여러 프롬프트와 세션에 걸쳐 특정 전문가나 캐릭터처럼 일관되게 응답하도록 명확한 역할, 세계관, 행동 방식을 정의하는 기법입니다.',
    seoTitle: '페르소나 프롬프팅: 일관된 AI 전문가 행동 구현',
    metaDescription: '파인튜닝 없이 안정적인 AI 전문가를 위한 페르소나 프롬프팅을 마스터하십시오. 7가지 구성 요소, 템플릿, GPT, Claude, Gemini에서의 테스트 페르소나를 학습하십시오.',
    publishDate: '2026-03-26',
    dateModified: '2026-12-13',
    readTime: '16분 읽기',
    educationalLevel: 'Intermediate',
    audience: '소프트웨어 엔지니어, 제품 관리자, AI 어시스턴트를 대규모로 배포하는 팀',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      'url': 'https://www.promptquorum.com/ko/prompt-engineering/persona-prompting',
      headline: '페르소나 프롬프팅: AI에게 역할을 부여하고 개선을 확인하십시오',
      description: '페르소나 프롬프팅의 개념, 중요성, 핵심 구성 요소, 실용적인 예시, 그리고 여러 AI 모델에서 페르소나를 테스트하는 방법을 소개합니다.',
      datePublished: '2026-03-26',
      dateModified: '2026-12-13',
      keywords: ['페르소나 프롬프팅', '프롬프트 엔지니어링', 'AI 행동', '역할 기반 프롬프팅', 'PromptQuorum'],
      author: { '@type': 'Organization', name: 'PromptQuorum' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      inLanguage: 'ko',
      'proficiencyLevel': 'Intermediate',
      about: [
        { '@type': 'Thing', name: '프롬프트 엔지니어링' },
        { '@type': 'Thing', name: '대규모 언어 모델' },
        { '@type': 'Thing', name: '페르소나 설계' },
      ],
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      numberOfItems: 5,
      inLanguage: 'ko',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: '페르소나 프롬프팅',
          description: '입력 텍스트만 변경하며, 모든 공급업체에서 작동하고, 수초 내에 되돌릴 수 있으며, 다중 도메인 역할 및 테스트에 가장 적합합니다.',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: '파인튜닝',
          description: '모델 가중치를 변경하며, 공급업체에 종속되고, 변경 시 재학습이 필요하며, 전문화된 독자적 스타일에 가장 적합합니다.',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: '시스템 프롬프트',
          description: 'API 수준 설정이며, 공급업체에 종속되고, 범위가 제한적이며, 모든 요청에 적용되는 전역 규칙에 가장 적합합니다.',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'RAG (검색 증강 생성)',
          description: '모델에 구애받지 않는 검색 레이어로, 인프라가 필요하며, 사실 근거 확보 및 지식 집약적 작업에 가장 적합합니다.',
        },
        {
          '@type': 'ListItem',
          position: 5,
          name: '시스템 프롬프트 + 페르소나',
          description: '시스템 수준 규칙과 작업별 페르소나를 결합한 하이브리드 접근 방식으로, 거버넌스와 유연성을 모두 필요로 하는 기업에 가장 적합합니다.',
        },
      ],
    },
    sections: {
      tldr: {
        isTldr: true,
        title: '핵심 요약',
        numberedItems: [
          '페르소나 프롬프팅은 실제 작업을 요청하기 전에 역할, 전문성 범위, 의사결정 규칙을 정의하여 AI 행동을 고정시킴으로써 세션과 모델 전반에 걸쳐 응답을 예측 가능하게 만듭니다.',
          '7가지 구성 요소는 역할(누구), 도메인 범위(무엇), 목표(우선순위), 제약 조건(한계), 상호작용 방식(어떻게), 예시(좋은/나쁜), 불확실성 처리(불확실할 때)입니다.',
          '페르소나는 관점, 범위, 규칙을 고정해 동작을 더 일관되게 만듭니다. 그러나 그것만으로 사실 답변이 더 정확해지지는 않습니다.',
          'GPT-6, Claude Opus 5.5, Gemini 4 Carbon, Mistral Large 4에서 페르소나를 테스트하여 어떤 모델이 가장 잘 따르는지 확인하십시오. 모든 모델이 모든 페르소나를 동일하게 따르지는 않습니다.',
          '페르소나 프롬프팅은 수초 내에 되돌릴 수 있고 공급업체 간에 이식 가능하므로, 행동 변경을 위한 파인튜닝보다 이식성이 높고 비용 효율적입니다.',
          '수치 제한(신뢰도 임계값, 길이, 읽기 수준)을 사용하면 규칙을 확인할 수 있습니다. 모델이 지켰는지는 출력에서 점검하십시오.',
        ],
      },
      quickFacts: {
        title: '빠른 사실',
        items: [
          '핵심 기법: 작업 전에 시스템 메시지에 역할, 도메인, 제약 조건을 추가합니다.',
          '구성 요소: 7가지 요소(역할, 범위, 목표, 제약 조건, 스타일, 예시, 불확실성 처리)가 페르소나를 기계가 읽을 수 있게 만듭니다.',
          '동작에 미치는 영향: 페르소나는 주로 어조, 형식, 우선순위를 바꿉니다. 제약 준수는 자신의 작업에서 일반 프롬프트와 비교하십시오.',
          '다중 모델 장점: 동일한 페르소나가 GPT-6, Claude, Gemini에서 다르게 작동하므로 의도적인 테스트가 필요합니다.',
          '재사용성: 컴팩트한 페르소나(400–600 토큰)는 팀 내 및 프로젝트 간에 공유 가능합니다.',
          '학습 불필요: 파인튜닝과 달리 페르소나는 모델 재학습 없이 모든 공급업체에서 작동합니다.',
        ],
      },
      whatIsPersonaPrompting: {
        title: '페르소나 프롬프팅이란 무엇인가',
        content: [
          '**페르소나 프롬프팅은 GPT-6, Claude Opus 5.5, Gemini 4 Carbon 또는 다른 모델에게 실제 작업을 보기 전에 누구를 연기해야 하는지, 어떻게 생각해야 하는지, 어떤 제약 조건을 따라야 하는지를 구조적으로 알려주는 방법입니다.** 페르소나 프롬프트에는 일반적으로 역할 설명, 도메인 전문성, 어조, 의사결정 규칙, 명시적 제한이 포함되어 모델이 매번 새로운 스타일을 즉흥적으로 생성하는 대신 예측 가능하게 행동하도록 합니다. 잘 설계하면 답변 전반에서 어조, 우선순위, 제한을 일관되게 유지합니다. 사실 확인을 대신하지는 않습니다.',
          '**한 문장으로:** 페르소나 프롬프팅은 질문하기 전에 역할, 목표, 경계를 고정함으로써 범용 대규모 언어 모델을 반복 가능한 가상 전문가로 변환합니다.',
          '페르소나 프롬프팅은 "친절한 선생님처럼 답하라"와 같은 단순한 "스타일 프롬프트"와 다릅니다. 적절한 페르소나 프롬프트는 어조뿐만 아니라 지식 범위(예: 금융, 사이버보안, EU 법률), 의사결정 우선순위(위험 최소화, 창의성, 속도), 불확실성 처리 방법도 정의합니다. 이 구조는 일관성 없는 답변이 비용이 큰 IT 아키텍처, 포트폴리오 관리, 컴플라이언스 워크플로와 같은 도메인에서 페르소나를 특히 유용하게 만듭니다.',
          'PromptQuorum은 동일한 페르소나 프롬프트를 GPT-6, Claude Opus 5.5, Gemini 4 Carbon, Mistral Large 4, Ollama 또는 LM Studio를 통한 로컬 모델과 동시에 테스트하여 어떤 모델이 페르소나를 가장 안정적으로 따르는지 확인할 수 있는 다중 모델 AI 디스패치 도구입니다.',
        ],
      },
      whyItMatters: {
        title: '실제 업무에서 페르소나 프롬프팅이 중요한 이유',
        content: [
          '**페르소나 프롬프팅은 본질적으로 확률적인 모델에서 안정적인 행동을 제공하기 때문에 중요하며, 이는 소프트웨어 엔지니어링, 금융 분석, 거버넌스 워크플로에 필수적입니다.** GPT-6 및 Llama 4 Scout과 같은 대규모 언어 모델은 매번 다른 표현을 생성하지만, 강력한 페르소나는 일관된 관점과 의사결정 방식으로 행동을 좁혀줍니다. 이는 팀에서 출력물을 신뢰하고, 문서화하고, 검토하기 쉽게 만듭니다.',
          '**평이한 말로:** 페르소나 없이는 "모델"에게 말하며 그것이 잘 행동하길 바라지만, 페르소나가 있으면 매일 "같은 전문가"에게 말하며 그가 어떻게 반응할지 대략 알 수 있습니다.',
          'IT 및 소프트웨어 업무에서 페르소나 프롬프팅은 "보안 코드 검토자", "DevOps SRE", "아키텍처 결정 기록 어시스턴트"와 같은 고유한 에이전트를 만들 수 있으며, 각 에이전트에는 프레임워크, 로깅, 문서화 기준에 관한 명시적 규칙이 있습니다. 금융에서 페르소나는 EU, 미국, 중국 시장에 대한 보수적 가정, 명확한 위험 공시, 관할권별 제약을 시행할 수 있습니다. 이 분리는 감사자가 AI 지원 출력물을 지배한 명시적 규칙을 보고자 하는 규제 환경에서도 유용합니다.',
          '페르소나 프롬프트는 재사용 가능한 자산이기도 합니다. "EU AI Act 컴플라이언스 검토자"처럼 이름이 분명한 페르소나는 팀에서 찾고 검토하고 공유하기 쉽습니다.',
        ],
      },
      buildingBlocks: {
        title: '강력한 페르소나 프롬프트의 핵심 구성 요소',
        content: [
          '**강력한 페르소나 프롬프트에는 항상 최소한 5가지 구성 요소가 포함됩니다: 역할, 지식 범위, 목표, 제약 조건, 상호작용 규칙.** 명시적인 예시와 실패 행동(불확실할 때 무엇을 할지)을 추가하면 신뢰성이 더욱 향상됩니다. 이러한 구성 요소는 페르소나를 사람이 읽을 수 있고 PromptQuorum 및 RAG 파이프라인과 같은 도구를 위해 기계가 추출할 수 있게 만듭니다.',
          '페르소나 프롬프트의 7가지 구성 요소는 역할, 도메인 범위, 목표, 제약 조건, 상호작용 방식, 예시, 불확실성 처리입니다.',
          '각 구성 요소가 실제로 하는 일은 다음과 같습니다:',
        ],
        items: [
          '역할: "당신은 Kubernetes와 제로 트러스트 네트워킹에서 10년 이상의 경험을 가진 시니어 클라우드 아키텍트입니다."',
          '도메인 범위: "AWS, Azure, Google Cloud에 집중하고, 명시적으로 언급되지 않는 한 온프레미스 메인프레임은 무시하십시오."',
          '목표: "보안과 유지보수성을 최우선으로, 그 다음 비용, 그 다음 성능을 최적화하십시오."',
          '제약 조건: "추측성 주장 없음, 법률 또는 의료 조언 없음, 항상 가정과 제한사항을 명시하십시오."',
          '상호작용 방식: "짧고 번호가 매겨진 단계, 마케팅 언어 없음, 이모지 없음, 단락당 최대 3문장."',
          '예시: 원하는 깊이와 구조를 보여주는 하나 또는 두 개의 구체적인 예시 답변.',
          '불확실성 처리: "80% 미만의 확신이 있을 경우, 답변하기 전에 명확화 질문을 하십시오."',
        ],
      },
      numericThresholds: {
        content: [
          '수치 제한이 있는 페르소나 프롬프트(예: "300 토큰을 넘지 말 것", "B1 영어 수준으로 설명할 것")는 출력에서 확인할 수 있는 규칙을 제공합니다. 모델은 이를 일반 텍스트로 읽습니다. 프롬프트에 temperature나 Top-P 값을 적어도 API 설정은 바뀌지 않으므로, 지원하는 모델에서는 별도로 설정하십시오.',
          'PromptQuorum은 동일한 페르소나 블록을 여러 공급업체의 여러 프롬프트에 첨부하는 것을 지원하므로, GPT-6, Gemini 4 Carbon, Llama 4 Scout에 쿼리할 때 복사 붙여넣기 없이 단일 "위험 회피적 금융 분석가" 페르소나를 재사용할 수 있습니다.',
        ],
      },
      techExample: {
        title: '예시: IT 및 금융을 위한 기술적 페르소나',
        content: [
          '**IT 및 금융 업무를 위한 실용적인 페르소나는 보수적인 위험 프로필, 명확한 기술 스택 경계, 출처나 가정을 인용하는 엄격한 규칙을 정의합니다.** 이러한 유형의 페르소나는 인프라 투자, 암호화 프로토콜, 또는 거시적 위험을 분석하고 AI가 사실적이고 신중하게 유지하기를 원할 때 유용합니다. 동일한 구조가 규제와 데이터 가용성이 다른 EU, 러시아, 중국, 미국 시장에 걸친 국경 간 관점에도 적용됩니다.',
          '**[나쁜 페르소나 프롬프트]**',
          '"당신은 도움이 되는 AI입니다. 기술 및 금융 주제를 간단하게 설명하고 친근하게 대하십시오."',
          '**[좋은 페르소나 프롬프트]**',
          '"당신은 소프트웨어 아키텍처, 자본 시장, 상품 거래에서 15년 이상의 경험을 가진 시니어 IT 및 금융 분석가입니다. 사실 분석에 집중하고, 과장을 피하며, 항상 데이터와 해석을 분리하십시오. 명확한 언어, 단락당 최대 3문장, 이모지 없음을 사용하십시오. 증거가 약하거나 12개월 이상 된 경우, 명시적으로 "오래된" 것으로 표시하고 어떤 새로운 데이터가 필요한지 제안하십시오. 규제를 논의할 때 EU, 러시아, 독일 관점을 우선시하고, 관련된 경우 중국과 미국을 언급하십시오. 개인화된 투자 조언을 절대 제공하지 말고, 대신 시나리오, 메커니즘, 위험 요소를 설명하십시오."',
        ],
      },
      techExampleBreakdown: {
        content: [
          '이 페르소나는 다음을 인코딩합니다:',
        ],
        items: [
          '다중 도메인 전문성(소프트웨어, 시장, 상품).',
          '지역적 초점(EU, 러시아, 독일, 그리고 중국과 미국).',
          '행동 규칙(오래된 데이터 표시, 과장 회피, 이모지 없음).',
          '컴플라이언스 경계(개인화된 투자 조언 없음).',
        ],
      },
      techExampleTest: {
        content: [
          'PromptQuorum은 이 페르소나에 구체적인 작업(예: "EU AI Act가 클라우드 호스팅 LLM에 미치는 영향 분석")을 추가하여 한 번의 클릭으로 GPT-6, Claude Opus 5.5, Gemini 4 Carbon, Mistral Large 4에 전송하고 어떤 모델이 제약 조건을 가장 잘 준수하는지 보여줄 수 있습니다.',
          '**PromptQuorum 다중 모델 테스트:** GPT-5.6, Claude Opus 5, Gemini 3.1 Pro에서 40개의 금융-IT 페르소나 프롬프트를 사용한 내부 PromptQuorum 실험에서, GPT-5.6는 40개 작업 중 26개에서 길이와 지역 제약을 가장 엄격하게 따랐고, Claude Opus 5는 40개 작업 중 21개에서 가장 많은 명확화 질문을 했으며, Gemini 3.1 Pro는 40개 작업 중 18개에서 가장 조밀한 수치 요약을 생성했습니다.',
        ],
      },
      personaExamples: {
        title: '복사해서 쓰는 페르소나 프롬프트 예시',
        content: [
          '**템플릿으로 시작한 뒤 대괄호 부분을 자신의 역할, 대상, 규칙으로 바꾸십시오.** PromptQuorum은 이 예시들을 여러 모델에서 테스트하지 않았습니다.',
        ],
        items: [
          '**템플릿:** "당신은 [분야] 경험이 있는 [역할]입니다. 대상은 [대상]이고 목표는 [목표]입니다. 규칙: [제한]. 형식: [길이와 구조]. 정보가 부족하면 답하기 전에 질문하십시오."',
          '**코드 리뷰:** "당신은 보안을 중시하는 코드 리뷰어입니다. diff에서 인젝션, 인증, 비밀 정보 처리 문제를 확인하고, 심각도 순으로 파일과 줄을 적으십시오. 문제가 없으면 없다고 말하십시오."',
          '**고객 지원:** "당신은 [제품] 지원 담당자입니다. 아래 도움말만 근거로 쉬운 말로 300자 이내로 답하십시오. 도움말에 없는 질문은 담당자 연결을 제안하십시오."',
          '**교육:** "당신은 12세 학생을 가르치는 수학 교사입니다. 한 단계씩 설명하고 일상 예시를 하나 든 뒤 확인 질문을 하나 하십시오."',
          '**마케팅:** "당신은 [브랜드]의 카피라이터이며 [대상]에게 씁니다. 짧은 문장을 쓰고 최상급 표현 없이 제목 세 가지를 제안하십시오."',
        ],
      },
      howToBuild: {
        title: '단계별 페르소나 구축 방법',
        content: [
          '**5단계로 강력한 페르소나를 구축할 수 있습니다: 직업 정의, 제약 조건 선택, 예시 추가, 모델 간 테스트, 실패를 기반으로 한 개선.** 페르소나 설계를 반복적인 과정으로 취급하십시오. 간단한 역할 설명으로 시작하여 AI가 원하지 않는 방식으로 행동할 때마다 강화합니다. 실제 사용 1주일 후에는 일반적으로 팀이 공유할 수 있는 400–600 토큰 미만의 컴팩트하고 재사용 가능한 페르소나가 만들어집니다.',
          '페르소나 구축 단계:',
        ],
        numberedItems: [
          '직업 정의: "이 페르소나는 X 사용 사례를 위한 것입니다: 예를 들어 다중 모델 코드 검토, 거시 경제 시나리오 계획, 또는 위험 인식 뉴스 요약."',
          '도메인 범위 선택: "특정 프레임워크, 자산 클래스, 또는 관할권을 명시적으로 포함하거나 제외하십시오."',
          '제약 조건 선택: "어조, 단락 길이, 인용 기대치, 신뢰도 임계값을 결정하십시오."',
          '두 가지 예시 상호작용 만들기: "이상적인 답변 하나와 피해야 할 실패 하나를 보여주십시오."',
          '테스트 및 개선: "최소 10–20개의 실제 프롬프트를 실행하고 모델이 규칙을 위반할 때마다 페르소나를 편집하십시오."',
        ],
      },
      buildNote: {
        content: [
          '구체적인 예시는 복잡한 지침을 따르는 데 도움이 됩니다. 최신 모델은 파인튜닝 없이 컨텍스트의 예시에서 형식을 따라 할 수 있기 때문입니다. "나쁜 답변 대 좋은 답변" 대조 블록 하나는 반복되는 형식 오류를 고치는 빠른 첫 조치입니다.',
          'PromptQuorum의 나란히 보기는 한 화면에서 다양한 모델이 동일한 페르소나를 어떻게 해석하는지 볼 수 있기 때문에 페르소나를 더 빠르게 개선하는 데 도움이 됩니다. Claude Opus 5.5가 계속 후속 질문을 하는 반면 GPT-6가 즉시 답변한다면, 불확실성 처리를 조정하거나 명확화 질문을 언제 할지에 대한 규칙을 추가해야 할 수 있습니다.',
        ],
      },
      accuracyEvidence: {
        title: '페르소나는 정확도보다 스타일을 더 확실하게 바꿉니다',
        content: [
          '**페르소나 프롬프팅은 정확도를 높입니까? 사실 질문에서는 확실하지 않습니다. 발표된 테스트에 따르면 역할은 정확성보다 어조와 초점을 바꿉니다.**',
          '페르소나는 어조, 형식, 우선순위, 일관성에 사용하고 사실은 출처, 검색, 사람의 검토로 확인하십시오. Anthropic의 프롬프트 가이드는 시스템 프롬프트의 역할 지정을 동작과 어조를 집중시키는 방법으로 설명합니다.',
        ],
        items: [
          '**Zheng 외 (Findings of EMNLP 2024):** 162개 역할, 사실 질문 2,410개, 4개 모델 계열에서 시스템 프롬프트의 페르소나는 페르소나가 없을 때보다 정확도를 높이지 않았습니다.',
          '**Wharton Generative AI Labs (2025):** GPQA Diamond와 MMLU-Pro 벤치마크에서 전문가 페르소나는 테스트한 모델의 정확도를 안정적으로 높이지 않았고, 지식 수준이 낮은 페르소나는 정확도를 자주 낮췄습니다.',
          '**Hu, Rostami, Thomason (2026 프리프린트):** 전문가 페르소나는 정렬과 관련된 동작을 개선할 수 있지만 정확도는 자주 낮춥니다.',
        ],
      },
      vsFineTuning: {
        title: '페르소나 프롬프팅 대 파인튜닝 대 시스템 프롬프트',
        content: [
          '**페르소나 프롬프팅은 자체 모델을 학습시키지 않고 행동 변경을 원할 때 파인튜닝 및 시스템 수준 구성에 대한 경량 대안입니다.** 가중치를 수정하거나 커스텀 API 래퍼를 구축하는 대신, OpenAI, Anthropic, Google DeepMind, Mistral AI, 또는 Ollama 및 LM Studio를 통한 로컬 배포 등 모든 공급업체에서 실행할 수 있는 텍스트로 행동을 인코딩합니다. 이는 Llama 4 Scout 또는 Qwen과 같은 모델이 발전함에 따라 페르소나를 공급업체 간에 이식 가능하고 미래 지향적으로 만듭니다.',
          '페르소나 프롬프팅 대 다른 접근 방식:',
        ],
        items: [
          '페르소나 프롬프팅은 입력 텍스트를 변경하고, 파인튜닝은 모델 파라미터를 변경합니다.',
          '페르소나 프롬프팅은 재학습 없이 GPT-6, Claude Opus 5.5, Gemini 4 Carbon, Mistral Large 4에서 작동하지만, 파인튜닝은 일반적으로 공급업체에 종속됩니다.',
          '페르소나 프롬프팅은 수초 내에 되돌릴 수 있어 인프라 변경 없이 작업별 또는 지역별(EU 대 중국 대 미국)로 페르소나를 교체할 수 있습니다.',
        ],
      },
      regionalApproaches: {
        content: [
          'EU 기업은 Mistral이나 Llama 4 Scout 같은 오픈 웨이트 모델을 자체 호스팅하고 페르소나 프롬프팅을 결합해, 프롬프트를 외부 API로 보내지 않을 수 있습니다. 데이터 거주 요건에 도움이 될 수 있지만, 그것만으로 EU AI Act나 GDPR 준수가 보장되지는 않습니다. 중국에서는 Qwen이나 DeepSeek 같은 모델에, 일본에서는 온프레미스 모델에 문서화된 페르소나를 결합하는 방식도 데이터 거버넌스의 한 부분으로 활용할 수 있습니다.',
        ],
      },
      pqBridges: {
        content: [
          'PromptQuorum은 다음을 통해 세 가지 전략을 모두 연결합니다:',
        ],
        items: [
          '각 공급업체의 시스템 또는 어시스턴트 메시지에서 페르소나 프롬프팅 사용.',
          '가능한 경우 파인튜닝된 모델과 페르소나 비교.',
          '동일한 페르소나 텍스트를 유지하면서 Ollama 또는 LM Studio를 통해 민감한 프롬프트를 로컬 모델로 라우팅.',
        ],
      },
      keySnippets: {
        title: '재사용을 위한 핵심 스니펫 블록',
        content: [
          '**한 문장으로:** 페르소나 프롬프트는 대규모 언어 모델이 일반적인 챗봇 대신 일관된 가상 전문가처럼 행동하게 만드는 역할, 가치, 제약 조건, 스타일의 재사용 가능한 명세입니다.',
          '페르소나 프롬프팅 대 파인튜닝:',
        ],
        items: [
          '페르소나 프롬프팅은 지침만 변경하므로 저렴하고 되돌릴 수 있습니다.',
          '파인튜닝은 모델 자체를 변경하며 데이터셋, 학습 실행, 평가가 필요합니다.',
          'API의 시스템 수준 구성은 그 사이에 있지만 여전히 명확한 페르소나 명세로 혜택을 받습니다.',
        ],
      },
      sevenBlocks: {
        content: [
          '프롬프트 페르소나의 7가지 구성 요소는 역할, 도메인 범위, 목표, 제약 조건, 상호작용 방식, 예시, 불확실성 처리입니다.',
        ],
      },
      howToStart: {
        title: '페르소나 기반 프롬프팅 사용 방법',
        numberedItems: [
          '**원하는 출력 스타일에 맞는 페르소나를 선택하십시오.** 마케팅 카피의 경우: \'당신은 창의적인 카피라이터입니다.\' 기술 문서의 경우: \'당신은 수석 엔지니어입니다.\' 접근성의 경우: \'비기술적인 사용자를 위해 작성하고 있습니다.\'',
          '**작업과 관련된 구체적인 특성으로 페르소나를 설명하십시오.** "친근한" 대신: "기술 개념을 비유로 설명하고, 짧은 문장을 사용하며, 전문 용어를 피하고, 완전성보다 명확성을 우선시합니다."',
          '**페르소나와 작업 명확성을 결합하십시오.** 예시: "당신은 복잡한 시스템을 비전문가에게 접근 가능하게 만드는 데 경험이 있는 기술 작가입니다. API 속도 제한의 작동 방식을 500단어로 설명하십시오."',
          '**페르소나를 사용하여 모든 세부 사항을 관리하지 않고 어조와 스타일을 제어하십시오.** 페르소나는 암묵적인 관습과 우선순위를 가져옵니다. "소프트웨어 아키텍트"는 구조적 사고를 암시하고, "저널리스트"는 사실 기반 서술을 암시합니다.',
          '**다양한 페르소나로 동일한 프롬프트를 실행하고 출력을 비교하여 페르소나 선택을 테스트하십시오.** "캐주얼 마케터" 대 "전문 컨설턴트"로 동일한 내용을 생성하십시오. 어떤 어조가 브랜드나 사용 사례에 더 잘 맞는지 확인하십시오.',
        ],
      },
      personaComparison: {
        title: '페르소나 프롬프팅 대 다른 AI 제어 방법',
        columns: ['측면', '페르소나 프롬프팅', '파인튜닝', '시스템 프롬프트', 'RAG (검색 증강)'],
        rows: [
          {
            '측면': '설정 시간',
            '페르소나 프롬프팅': '몇 분 (텍스트 작성)',
            '파인튜닝': '시간/일 (데이터 수집, 학습)',
            '시스템 프롬프트': '몇 분 (API 수준 구성)',
            'RAG (검색 증강)': '시간 (코퍼스 구축, 임베딩)',
          },
          {
            '측면': '비용',
            '페르소나 프롬프팅': '무료 (토큰만)',
            '파인튜닝': '학습 비용 또는 GPU 시간(조건에 따라 다름)',
            '시스템 프롬프트': '무료 (API 기능)',
            'RAG (검색 증강)': '검색 인프라(조건에 따라 다름)',
          },
          {
            '측면': '모델 간 이식성',
            '페르소나 프롬프팅': 'GPT, Claude, Gemini, 로컬에서 작동',
            '파인튜닝': '공급업체 종속, 모델 종속',
            '시스템 프롬프트': '공급업체 종속, 범위 제한',
            'RAG (검색 증강)': '모델 독립적, 통합 필요',
          },
          {
            '측면': '되돌림 가능성',
            '페르소나 프롬프팅': '수초 내 변경',
            '파인튜닝': '재학습 필요 (일)',
            '시스템 프롬프트': '몇 분 내 변경',
            'RAG (검색 증강)': '코퍼스 업데이트, 재배포',
          },
          {
            '측면': '최적 용도',
            '페르소나 프롬프팅': '다중 도메인 역할, 테스트',
            '파인튜닝': '전문화된 작업, 독자적 스타일',
            '시스템 프롬프트': '전역 규칙, 모든 요청 제약',
            'RAG (검색 증강)': '사실 근거 확보, 지식 집약적 작업',
          },
        ],
      },
      faqSection: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '페르소나 프롬프트는 얼마나 길어야 합니까?',
            a: '효과적인 페르소나는 대체로 200–600 토큰입니다. 역할, 도메인, 목표, 1–2개의 제약을 담은 200–300 토큰으로 시작하고, 필요하면 예시와 불확실성 처리를 추가하십시오. 지나치게 긴 페르소나는 테스트하기 어렵고 규칙이 충돌할 수 있으므로 간결하게 유지하십시오.',
          },
          {
            q: '페르소나 프롬프팅은 모든 모델에서 작동합니까?',
            a: '지시를 받는 모델이라면 GPT-6, Claude Opus 5.5, Gemini 4 Carbon, Mistral Large 4, 그리고 Llama 4 Scout와 Qwen 같은 로컬 모델에서 모두 작동합니다. 모델마다 따르는 방식은 다릅니다. 금융·IT 페르소나 프롬프트 40개를 사용한 PromptQuorum 내부 실험에서 GPT-5.6은 길이와 지역 제약을 가장 엄격하게 지켰고, Claude Opus 5는 확인 질문을 가장 많이 했으며, Gemini 3.1 Pro는 가장 밀도 높은 수치 요약을 만들었습니다. 사용하는 모델마다 테스트하십시오.',
          },
          {
            q: '파인튜닝된 모델에서 페르소나를 사용할 수 있습니까?',
            a: '그렇습니다. 페르소나는 파인튜닝된 모델 위에 텍스트 레이어로 작동합니다. 파인튜닝된 모델은 이미 도메인 지식과 스타일을 인코딩하고 있으며, 페르소나 프롬프트는 특정 작업을 위해 그 행동을 정제하거나 재방향화할 수 있습니다. 두 가지는 보완적으로 작동합니다.',
          },
          {
            q: '페르소나가 작동하는지 어떻게 테스트합니까?',
            a: 'PromptQuorum으로 테스트하십시오. 페르소나를 사용하여 동일한 작업을 GPT-6, Claude, Gemini에 전송하십시오. 모델이 규칙을 위반하는 횟수(예: 토큰 한계 초과, 마케팅 언어 사용, 개인화된 조언 제공)를 계산하십시오. 실패를 기반으로 페르소나를 개선하십시오. 10–20회 반복하십시오.',
          },
          {
            q: '페르소나가 사용자의 작업 지침과 충돌하면 어떻게 됩니까?',
            a: '작업 지침이 일반적으로 우선합니다. 페르소나가 "최대 3문장"이라고 하지만 사용자가 1000단어를 요청하면 모델은 일반적으로 사용자의 명시적 요청을 따릅니다. 이를 피하려면 페르소나를 유연하게 만드십시오: "작업에서 명시적으로 달리 요청하지 않는 한 단락당 3문장을 목표로 하십시오."',
          },
          {
            q: '페르소나가 환각 감소에 도움이 됩니까?',
            a: '확실하지 않습니다. "출처를 밝히고 가정을 표시하라" 같은 규칙은 불확실성을 더 잘 드러낼 수 있지만, 발표된 연구에서는 페르소나만으로 안정적인 정확도 향상이 확인되지 않았습니다. 검색 증강이나 팩트 체크와 함께 사용하십시오.',
          },
          {
            q: '페르소나는 비영어권 언어에도 효과적입니까?',
            a: '그렇습니다. 다만 주의사항이 있습니다. GPT-6 및 Claude와 같은 모델은 독일어, 프랑스어, 일본어, 중국어 페르소나를 잘 처리하지만 성능은 다양합니다. 대상 언어로 페르소나를 테스트하십시오. Qwen과 같은 일부 모델은 특정 언어에 최적화되어 있어 현지화된 페르소나를 더 안정적으로 따릅니다.',
          },
          {
            q: '팀과 페르소나를 어떻게 버전 관리하고 공유합니까?',
            a: '버전 기록이 있는 공유 문서(Markdown, JSON, 또는 PromptQuorum 라이브러리)에 페르소나를 저장하십시오. 예시: "v2.1: 시니어 클라우드 아키텍트 — 제로 트러스트 제약 추가, 추측성 주장 규칙 제거." 제약 조건과 추론 변경을 버전 관리하십시오. 어떤 페르소나 버전이 어떤 모델에서 테스트되었는지 추적하십시오.',
          },
          {
            q: '페르소나 프롬프트에도 개인정보 보호 규정이 적용됩니까?',
            a: '적용됩니다. 페르소나 프롬프트도 다른 입력과 동일하게 처리되므로 실명, 주소, 건강 정보, 고객 식별자 같은 개인정보를 포함해서는 안 됩니다. 특정 동료를 모델로 삼는 대신 "중견 보험사의 컴플라이언스 담당자"처럼 추상적으로 작성하십시오. 페르소나에 사내 기밀 정책을 담아야 한다면 Ollama나 LM Studio로 로컬 모델에서 실행하여 텍스트가 자체 인프라를 벗어나지 않도록 하십시오.',
          },
          {
            q: '중소 규모 팀에도 페르소나 프롬프팅이 유용합니까?',
            a: '유용하며, 오히려 머신러닝 예산이 없는 팀일수록 효과가 큽니다. 페르소나는 텍스트 파일이므로 풀 리퀘스트에서 검토하고, Git으로 버전 관리하고, 학습 인프라 없이도 보안·법무 담당자가 감사할 수 있습니다. 데이터 주권 요건이 있는 팀은 파인튜닝 대신 버전 관리된 페르소나와 로컬 호스팅 모델(Llama 4 Scout 또는 Qwen)을 함께 사용하는 경우가 많습니다.',
          },
          {
            q: 'AI에 페르소나나 전문 역할을 부여하는 프롬프트 구성 요소는 무엇입니까?',
            a: '역할 구성 요소입니다. "당신은 숙련된 세무 상담가입니다"처럼 모델이 누구인지 정하는 문장이며, 보통 시스템 메시지에 둡니다. 그다음 도메인 범위가 다루는 영역을 좁히고 제약 조건이 답변 방식을 제한합니다.',
          },
          {
            q: '페르소나와 목표를 지정하는 프롬프팅은 왜 결과를 개선합니까?',
            a: '역할은 어휘, 깊이, 우선순위를 정하고 목표는 좋은 답변이 달성해야 할 것을 알려 줍니다. 둘을 함께 쓰면 적절한 답변의 범위가 좁아져 대상과 작업에 더 맞는 결과가 나오고 다시 설명할 일이 줄어듭니다. 다만 사실 답변이 확실히 더 정확해지는 것은 아닙니다.',
          },
          {
            q: '페르소나, 단어 수 제한, 예시를 함께 쓴 프롬프트는 어떤 방식입니까?',
            a: '결합 프롬프트입니다. 역할(페르소나) 프롬프팅, 명시적 출력 제약(단어 수 제한), 원샷 프롬프팅(예시 하나)을 합친 것입니다. 페르소나는 관점과 어조를, 제한은 길이를, 예시는 형식을 정합니다.',
          },
          {
            q: '같은 모델이 시스템 프롬프트에 따라 다른 페르소나가 될 수 있습니까?',
            a: '그렇습니다. 모델 가중치는 그대로이고 시스템 프롬프트마다 해당 대화에 다른 지시를 줍니다. 그래서 한 모델을 어떤 앱에서는 고객 지원 담당자로, 다른 앱에서는 코드 리뷰어로 쓸 수 있습니다. 표현이 바뀌면 동작도 달라질 수 있으므로 페르소나별로 테스트하십시오.',
          },
          {
            q: '멀티 페르소나 프롬프팅이란 무엇입니까?',
            a: '한 모델이 엔지니어, 보안 검토자, 사용자 같은 여러 역할을 차례로 맡은 뒤 의견을 합치는 방식입니다. Wang 외(NAACL 2024)는 이를 다중 페르소나 자기 협업으로 연구해 GPT-4에서는 효과를 확인했지만 GPT-3.5 Turbo와 Llama2-13B-chat에서는 확인하지 못했습니다.',
          },
          {
            q: '역할 프롬프팅과 페르소나 프롬프팅의 차이는 무엇입니까?',
            a: '많은 가이드가 두 용어를 같은 뜻으로 씁니다. 구분할 때 역할 프롬프팅은 "편집자처럼 행동하라"처럼 직무를 부여하고, 페르소나 프롬프팅은 범위, 우선순위, 제약, 어조, 불확실할 때의 대응까지 더합니다.',
          },
        ],
      },
      sources: {
        title: '출처 및 추가 읽기',
        items: [
          '[Wei et al. (2022). "Chain-of-Thought Prompting Elicits Reasoning in Large Language Models." NeurIPS.](https://arxiv.org/abs/2201.11903)',
          '[Kojima et al. (2022). "Large Language Models are Zero-Shot Reasoners." NeurIPS.](https://arxiv.org/abs/2205.11916)',
          '[Brown et al. (2020). "Language Models are Few-Shot Learners." OpenAI.](https://arxiv.org/abs/2005.14165)',
          '[Touvron et al. (2023). "LLaMA: Open and Efficient Foundation Language Models." arXiv.](https://arxiv.org/abs/2302.13971)',
          '[Zheng et al. (2024). "When \'A Helpful Assistant\' Is Not Really Helpful: Personas in System Prompts Do Not Improve Performances of Large Language Models." Findings of EMNLP.](https://arxiv.org/abs/2311.10054)',
          '[Basil et al. (2025). "Playing Pretend: Expert Personas Don\'t Improve Factual Accuracy." Wharton Generative AI Labs.](https://gail.wharton.upenn.edu/research-and-insights/playing-pretend-expert-personas/)',
          '[Hu, Rostami, Thomason (2026). "Expert Personas Improve LLM Alignment but Damage Accuracy." arXiv.](https://arxiv.org/abs/2603.18507)',
          '[Wang et al. (2024). "Unleashing the Emergent Cognitive Synergy in Large Language Models." NAACL.](https://arxiv.org/abs/2307.05300)',
          '[Anthropic. "Prompting best practices."](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)',
        ],
      },
      relatedReading: {
        title: '관련 기사',
        items:  [
          '[프롬프트 엔지니어링이란? — PromptQuorum 가이드](/ko/prompt-engineering/what-is-prompt-engineering) — 페르소나로 발전하기 전에 기초를 마스터하십시오.',
          '[네거티브 프롬프팅: AI에게 하지 말아야 할 것을 알려주십시오](/ko/prompt-engineering/negative-prompting) — 더 나은 제어를 위해 페르소나와 명시적 제약 조건을 결합하십시오.',
          '[프롬프트 프레임워크: 사고 연쇄와 그 이상](/ko/prompt-engineering/chain-of-thought-prompting) — 페르소나와 함께 작동하는 구조화된 추론 기법을 학습하십시오.',
          '[시스템 프롬프트: AI 행동의 기초](/ko/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) — 페르소나가 더 넓은 시스템 아키텍처에 어떻게 맞는지 이해하십시오.',
          '[파인튜닝 대 프롬프트 엔지니어링: 각각 언제 사용할지](/ko/prompt-engineering/prompt-engineering-vs-fine-tuning) — 페르소나 또는 파인튜닝이 사용 사례에 적합한지 결정하십시오.',
          '[여러 모델에서 프롬프트 테스트하는 방법: 멀티 모델 평가](/ko/prompt-engineering/how-to-test-prompts-across-models) — 페르소나 성능을 체계적으로 비교하는 방법을 학습하십시오.',
          '[AI로 가르치기: 교육자를 위한 프롬프트 전략](/ko/prompt-engineering/teaching-with-ai)',
          '[AI로 브랜드 보이스 구현하기: 프롬프트 가이드](/ko/prompt-engineering/your-brand-voice-ai)',
          '[스마트 홈을 위한 로컬 음성 어시스턴트 구축](/ko/smart-home/local-voice-assistant-smart-home) — 페르소나 프롬프팅을 적용하여 오프라인 음성 어시스턴트에 정의된 개성, 어조 및 행동 한계 부여',
        ],
      },
    },
  },
};
