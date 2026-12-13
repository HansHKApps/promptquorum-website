// Auto-generated from src/lib/prompt-engineering/content.ts
// Slug: co-star-framework
// Generated: 2026-04-26T09:45:32.245Z

import type { Language } from "@/lib/blog/blogContent";

import type { PEArticle } from "@/lib/prompt-engineering/types";

export const article: Partial<Record<Language, PEArticle>> = {
    en: {
      freshness_tier: 'semi_annual',
      theme: 'Frameworks',
      designSkin: 'hub',
      title: 'CO-STAR Prompt Framework: Context, Objective, Style, Tone, Audience, Response — Complete Guide',
      seoTitle: 'CO-STAR: Context, Objective, Style, Tone, Audience, Response',
      metaDescription: 'The CO-STAR prompt framework: Context, Objective, Style, Tone, Audience, and Response. What each field means, templates, and examples for 2026.',
      ogDescription: 'CO-STAR: 6-component prompt framework. Master voice and tone control.',
      twitterDescription: 'CO-STAR: Context, Objective, Style, Tone, Audience, Response. Control every aspect of AI output quality and voice.',
      intro: 'The CO-STAR Framework is a structured prompt format that helps you design clear, multi-step instructions for complex tasks by defining Context, Objective, Style, Tone, Audience, and Response in one coherent message. In PromptQuorum, the CO-STAR Framework is available as a built-in option that any user can select and apply across all supported models.',
      publishDate: '2026-03-24',
      readTime: '8 min read',
      educationalLevel: 'Intermediate',
      primaryTerm: 'CO-STAR Prompt Framework',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        'url': 'https://www.promptquorum.com/prompt-engineering/co-star-framework',
        headline: 'The CO-STAR Framework',
        description: 'How the CO-STAR Framework (Context, Objective, Style, Tone, Audience, Response) works, when to use it, and how PromptQuorum offers CO-STAR as a built-in option.',
        datePublished: '2026-03-24',
        dateModified: '2026-12-13',
        keywords: ['CO-STAR Framework', 'Context Objective Style Tone Audience Response', 'prompt frameworks', 'prompt engineering', 'PromptQuorum'],
        author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
        about: [
          { '@type': 'Thing', name: 'Prompt Engineering' },
          { '@type': 'Thing', name: 'Prompt Frameworks' },
          { '@type': 'Thing', name: 'Large Language Models' },
        ],
        mentions: [
          { '@type': 'SoftwareApplication', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
          { '@type': 'SoftwareApplication', name: 'Ollama', url: 'https://ollama.ai' },
        ],
        'proficiencyLevel': 'Intermediate',
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['.article-intro', '.key-takeaways', 'h2'],
        },
      },
      howToSchema: {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        'name': 'Use the CO-STAR Framework',
        'step': [
          { '@type': 'HowToStep', 'name': 'Define Context', 'text': 'Start with background information and relevant facts the model needs to understand the task.' },
          { '@type': 'HowToStep', 'name': 'State Objective', 'text': 'Clearly define the single main goal of the task. Be specific about what success looks like.' },
          { '@type': 'HowToStep', 'name': 'Specify Style', 'text': 'Describe structural or rhetorical preferences (e.g., "step-by-step explanation", "bullet points").' },
          { '@type': 'HowToStep', 'name': 'Set Tone', 'text': 'Define the emotional flavor or voice (e.g., "formal", "friendly", "direct", "technical").' },
          { '@type': 'HowToStep', 'name': 'Identify Audience', 'text': 'Describe who will read or use the output. This helps the model calibrate complexity and language.' },
          { '@type': 'HowToStep', 'name': 'Specify Response Format', 'text': 'State exactly how you want the output structured (JSON, markdown, plain text, etc.).' }
        ]
      },
      faqSchema: {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': [
          {
            '@type': 'Question',
            'name': 'What does CO-STAR stand for?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'CO-STAR stands for Context, Objective, Style, Tone, Audience, and Response. Each letter represents one component of a structured AI prompt. Together, the six components give the model a complete brief — equivalent to what a human writer would need to produce the right output on the first attempt.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Where does the CO-STAR framework come from?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'GovTech Singapore says that its officers follow the CO-STAR Framework, featured in its Prompt Engineering Playbook, to craft better prompts. The framework is a prompt structure and is not tied to a specific AI vendor or product.',
            },
          },
          {
            '@type': 'Question',
            'name': 'When should I use CO-STAR instead of a simpler prompt?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Use CO-STAR when multiple dimensions matter at once — when the output needs a specific structure AND tone AND must be calibrated for a particular audience. If you only need a factual answer or a simple format, a shorter prompt or single-step approach is sufficient. CO-STAR shines on documentation, customer-facing content, onboarding materials, and multi-stakeholder communications.',
            },
          },
          {
            '@type': 'Question',
            'name': 'How is CO-STAR different from CRAFT?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Both are structured prompt frameworks but with different emphases. CO-STAR (Context, Objective, Style, Tone, Audience, Response) focuses on communication dimensions — who reads it, how it should feel. CRAFT (Context, Role, Audience, Format, Tone) has five fields and asks for a role for the model, while CO-STAR states the objective and separates style from tone. CO-STAR is better for audience-centric content; CRAFT suits marketing and communication writing where the role, the reader and the voice matter.',
            },
          },
          {
            '@type': 'Question',
            'name': 'How is CO-STAR different from SPECS?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'SPECS (Scope, Purpose, Examples, Constraints, Steps) is problem-solving oriented — it starts from a problem and works toward a solution. CO-STAR is communication-oriented — it starts from an audience and works toward the right message. Use SPECS for analytical and problem-solving tasks; use CO-STAR for content creation and communication tasks.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Can I use CO-STAR with local models via Ollama?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Yes. CO-STAR is a prompt-level technique — it works with any model that follows instructions. Local models respond to the same six-component structure. Smaller models may handle fewer constraints simultaneously, so prioritize the most important 3-4 components if you\'re using a model under 7B parameters.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Do I need all six CO-STAR components in every prompt?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'No. Context and Objective are essential. Style, Tone, Audience, and Response improve quality but can be omitted for simple tasks. Start with Context + Objective + Response as the minimum viable CO-STAR prompt, then add Style, Tone, and Audience when the output needs calibration.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Can I combine CO-STAR with Chain-of-Thought or APE?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Yes. CO-STAR defines WHAT the model should produce and HOW it should feel. Chain-of-Thought or APE define how the model should THINK. You can use CO-STAR for the brief and add "Think step by step before producing the final response" as an additional instruction. The frameworks are complementary, not competing.',
            },
          },
          {
            '@type': 'Question',
            'name': 'How do you use the CO-STAR method to write a prompt?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Fill out each of the six CO-STAR fields: write the context, state your objective, specify the style (bullets, narrative, steps), choose the tone (formal, casual, technical), identify the audience, and define the response format. You can format them as labeled lines or structured text. Send all six components together as one prompt to the AI model.',
            },
          },
          {
            '@type': 'Question',
            'name': 'What are the best alternatives to the CO-STAR framework?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Top alternatives include RTF (Role, Task, Format—simpler, 3 components), CRAFT (Context, Role, Audience, Format, Tone—marketing and communication writing), SPECS (Scope, Purpose, Examples, Constraints, Steps—problem-solving), and TRACE (Think, Reason, Analyze, Conclude, Explain—reasoning-oriented). Choose based on your task type and complexity needs.',
            },
          },
          {
            '@type': 'Question',
            'name': 'How does CO-STAR compare to RISEN, CRAFT, and other prompt frameworks?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'CO-STAR (6 components, audience-centric) is for communication-heavy tasks. CRAFT (5 components, role-focused) is for marketing and communication writing where the reader and the voice matter. RISEN emphasizes role and goals. SPECS focuses on problem-solving with constraints. TRACE adds reasoning transparency. CO-STAR excels when audience, tone, and style matter equally; other frameworks shine for different task profiles.',
            },
          },
        ]
      },
      sections: {
        whatIsCOSTAR: {
          title: 'What the CO-STAR Framework Is',
          snippets: [
            { type: 'in-one-sentence', text: 'CO-STAR is a six-part prompt template — Context, Objective, Style, Tone, Audience, Response — that separates what you want said from how it should sound and who it is for.' },
            { type: 'in-plain-terms', text: 'Most weak output comes from collapsing three questions into one. CO-STAR pulls them apart: what is the goal, what voice should it use, and who is reading. Answer each and the model stops guessing at the other two.' },
          ],
          content: [
            '**The CO-STAR Framework is a prompt engineering pattern for complex instructions where you need models to understand not just what to do, but how, for whom, and in which style.** Instead of writing a single vague sentence, you break your prompt into explicit CO-STAR components so that all large language models receive a complete brief.',
            'The acronym typically expands as:',
          ],
          items: [
            'Context: Background information and relevant facts.',
            'Objective: The single main goal of the task.',
            'Style: Structural or rhetorical preferences (for example "step-by-step explanation").',
            'Tone: The emotional flavor or voice (for example "formal," "friendly," "direct").',
            'Audience: Who will read or use the output.',
            'Response: The exact output format you expect.',
          ],
        },
        whyCOSTARWorks: {
          title: 'Why the CO-STAR Framework Works',
          content: [
            '**The CO-STAR Framework works because it mirrors how humans write good briefs: it makes the model aware of context, goal, and audience before it starts generating.** When these elements are explicit, the model does not have to infer them from a short, ambiguous instruction.',
            'This leads to several practical benefits:',
          ],
          items: [
            'Higher consistency across runs, because the same structure is reused.',
            'Easier collaboration, since the prompt reads like a shared specification.',
            'Better cross-model comparability, because all providers see the same breakdown.',
          ],
        },
        components: {
          title: 'The CO-STAR Components in Detail',
          content: [
            '**A strong CO-STAR prompt includes all six components, each written as a short, clear instruction or sentence.** You can format them as labeled lines or as a structured paragraph; the important part is that each component is easy to spot and edit.',
            'Typical component descriptions:',
          ],
          items: [
            'Context: What the task is about, what has already happened, and any constraints or data sources.',
            'Objective: One concise statement of what success looks like.',
            'Style: Whether you want a narrative, a list, a step-by-step guide, or another structure.',
            'Tone: Whether the voice should be formal, neutral, conversational, or something else.',
            'Audience: The specific group you are targeting, including their role and knowledge level.',
            'Response: The required format, such as headings, bullets, length limit, or JSON fields.',
          ],
        },
        badVsGoodExample: {
          title: 'Example: Bad vs Good CO-STAR Prompt',
          content: [
            '**The value of the CO-STAR Framework becomes clear when you compare an unstructured prompt with a CO-STAR-based prompt for the same task.** Here is an example for a technical explainer.',
            '**[Bad Prompt]**',
            '"Explain APIs to our customers."',
            '**[Good Prompt]**',
            '"Context: We offer a SaaS platform and are adding an API so customers can integrate our product with their internal tools. Many of them are non-technical business users. Objective: Explain what an API is and why it matters for our product, in a way that reduces fear and encourages adoption. Style: Use short sections with H2 headings and bullet points for key ideas. Include a simple real-world analogy. Tone: Clear, reassuring, and non-technical. Avoid jargon where possible and explain any necessary technical terms. Audience: Business users and managers with no programming background. Response: 700–900 word article with an intro, 3–4 main sections, and a short conclusion that invites them to talk to their account manager."',
            'The CO-STAR version defines every important dimension explicitly, making it much more likely that the model produces something your customers can actually use.',
          ],
        },
        whenToUse: {
          title: 'When to Use the CO-STAR Framework',
          content: [
            '**You should use the CO-STAR Framework when you are dealing with multi-constraint tasks where audience, structure, and tone all matter at the same time.** This includes many common workflows in product, marketing, customer success, and education.',
            'Typical use cases:',
          ],
          items: [
            'Writing product documentation or onboarding guides.',
            'Creating educational articles or explainers for non-expert audiences.',
            'Drafting structured internal memos, strategy notes, or policy documents.',
            'Preparing support macros or help-center content that must be consistent in tone.',
          ],
        },
        howToWrite: {
          title: 'How to Write a CO-STAR Prompt in Practice',
          content: [
            '**Writing a CO-STAR prompt is straightforward if you think of it as filling out six lines of a brief, then sending them together as one instruction.** You can store this pattern and reuse it for different tasks by changing only the details.',
            'A generic template looks like this:',
          ],
          items: [
            'Context: [What is happening, what this is about, relevant background.]',
            'Objective: [Single primary goal for this prompt.]',
            'Style: [Preferred structure, such as bullets, narrative, or step-by-step.]',
            'Tone: [Voice and emotional feel you want.]',
            'Audience: [Who will read this and what they know.]',
            'Response: [Exact format, length, and any special requirements.]',
          ],
        },
        howPQImplements: {
          title: 'How PromptQuorum Implements the CO-STAR Framework',
          content: [
            '**PromptQuorum is a multi-model AI dispatch tool that includes the CO-STAR Framework as one of its built-in prompt options so users can apply Context–Objective–Style–Tone–Audience–Response prompting without memorizing the pattern.** When you select the CO-STAR Framework in PromptQuorum, the app provides dedicated input fields for each component and automatically assembles them into a single structured prompt.',
            'Inside PromptQuorum, you can:',
          ],
          items: [
            'Fill out CO-STAR fields for a task and dispatch the resulting prompt to multiple large language models, including both proprietary and open-source options.',
            'Save CO-STAR prompts as templates for recurring workflows, such as documentation updates, feature announcements, or quarterly summaries.',
            'Share these templates with your team so that everyone uses the same structure, even if they are new to prompt engineering.',
          ],
        },
        usingCOSTARWithOthers: {
          title: 'Using CO-STAR Alongside Other Frameworks',
          content: [
            '**You should position the CO-STAR Framework alongside other prompt frameworks by assigning each one a clear role in your workflow.** CO-STAR excels at multi-constraint communication tasks where audience and structure are both important.',
            'A simple strategy is:',
          ],
          items: [
            'Use CO-STAR for structured explanations, guides, and communication pieces.',
            'Use CRAFT when you are focused on pure marketing and brand voice for specific channels.',
            'Use Single Step or specification-style frameworks for tightly formatted outputs such as reports or JSON.',
            'Use reasoning-oriented frameworks like Analyze–Plan–Execute when you want the model to expose its intermediate thinking.',
          ],
        },

        keyTakeaways: {
          title: 'Key Takeaways',
          isTldr: true,
          content: [
            '**CO-STAR** = Context, Objective, Style, Tone, Audience, Response — six labeled components that eliminate guesswork from AI prompts',
            'CO-STAR is strongest for **multi-constraint communication tasks** where audience, structure, and tone all matter simultaneously',
            'The framework mirrors how humans write good briefs: make context, goal, and audience explicit before the model starts generating',
            'CO-STAR prompts are portable across all language models — cloud APIs and local models',
            'Use CO-STAR for documentation, onboarding guides, explainers, internal memos, and help-center content',
            'For pure reasoning tasks, use APE or Chain-of-Thought instead. For simple single-output tasks, use Single-Step.',
          ],
        },

        quickFacts: {
          title: 'Quick Facts',
          items: [
            '**CO-STAR =** Context, Objective, Style, Tone, Audience, Response',
            '**Best for:** Multi-constraint communication tasks (documentation, explainers, onboarding, memos)',
            '**Components:** 6 — more than APE (3), comparable to CRAFT (5) and SPECS (5)',
            '**Minimum viable:** Context + Objective + Response (3 of 6)',
            '**Key strength:** Audience and Tone awareness — audience and tone each have their own field',
            '**Works on:** All language models — cloud and local',
          ],
        },

        frameworkComparison: {
          title: 'CO-STAR vs Other Prompt Frameworks',
          columns: ['Framework', 'Components', 'Focus', 'Best For'],
          rows: [
            { 'Framework': 'CO-STAR', 'Components': '6 (Context, Objective, Style, Tone, Audience, Response)', 'Focus': 'Audience-centric communication', 'Best For': 'Documentation, explainers, customer content' },
            { 'Framework': 'CRAFT', 'Components': '5 (Context, Role, Audience, Format, Tone)', 'Focus': 'Role, reader and voice', 'Best For': 'Marketing, channel-specific content' },
            { 'Framework': 'SPECS', 'Components': '5 (Scope, Purpose, Examples, Constraints, Steps)', 'Focus': 'Problem-solving with examples', 'Best For': 'Analytical tasks, troubleshooting' },
            { 'Framework': 'APE', 'Components': '3 (Analyze, Plan, Execute)', 'Focus': 'Visible reasoning', 'Best For': 'Complex analysis, strategy, code review' },
            { 'Framework': 'RTF', 'Components': '3 (Role, Task, Format)', 'Focus': 'Minimal structure', 'Best For': 'Quick tasks, simple outputs' },
            { 'Framework': 'Single-Step', 'Components': '1 (one instruction)', 'Focus': 'Speed', 'Best For': 'Well-defined, simple tasks' },
          ],
        },

        commonMistakes: {
          title: 'Common Mistakes With the CO-STAR Framework',
          numberedItems: [
            '**Writing Context as a single vague sentence.** Why it hurts: "We\'re a SaaS company" tells the model almost nothing. It doesn\'t know your product, your customers, or the situation. Fix: Include specific background: what product, what problem, what\'s already happened, what data is available.',
            '**Confusing Style and Tone.** Why it hurts: Style = structure (bullets, headings, step-by-step). Tone = voice (formal, friendly, urgent). Mixing them produces prompts where neither is clear. Fix: Style answers "what does it look like?" Tone answers "how does it sound?" Keep them in separate lines.',
            '**Skipping Audience for internal documents.** Why it hurts: "Internal" is not an audience. A memo for engineers reads differently from a memo for the CFO. Without specifying who reads it, the model defaults to generic mid-level prose. Fix: Name the reader\'s role, knowledge level, and what they\'ll do with the output.',
            '**Making Response too vague ("a document").** Why it hurts: The model chooses its own length, structure, and format — which changes every run. Fix: Specify format (bullets, headings, JSON), length (word count or section count), and any structural requirements (intro, conclusion, CTA).',
          ],
        },

        expandedFAQ: {
          title: 'Frequently Asked Questions',
          faqs: [
            { q: 'What does CO-STAR stand for?', a: 'CO-STAR stands for Context, Objective, Style, Tone, Audience, and Response. Each letter represents one component of a structured AI prompt. Together, the six components give the model a complete brief — equivalent to what a human writer would need to produce the right output on the first attempt.' },
            { q: 'Where does the CO-STAR framework come from?', a: 'GovTech Singapore says that its officers follow the CO-STAR Framework, featured in its Prompt Engineering Playbook, to craft better prompts. The framework is a prompt structure and is not tied to a specific AI vendor or product.' },
            { q: 'When should I use CO-STAR instead of a simpler prompt?', a: 'Use CO-STAR when multiple dimensions matter at once — when the output needs a specific structure AND tone AND must be calibrated for a particular audience. If you only need a factual answer or a simple format, a shorter prompt or single-step approach is sufficient. CO-STAR shines on documentation, customer-facing content, onboarding materials, and multi-stakeholder communications.' },
            { q: 'How is CO-STAR different from CRAFT?', a: 'Both are structured prompt frameworks but with different emphases. CO-STAR (Context, Objective, Style, Tone, Audience, Response) focuses on communication dimensions — who reads it, how it should feel. CRAFT (Context, Role, Audience, Format, Tone) has five fields and asks for a role for the model, while CO-STAR states the objective and separates style from tone. CO-STAR is better for audience-centric content; CRAFT suits marketing and communication writing where the role, the reader and the voice matter.' },
            { q: 'How is CO-STAR different from SPECS?', a: 'SPECS (Scope, Purpose, Examples, Constraints, Steps) is problem-solving oriented — it starts from a problem and works toward a solution. CO-STAR is communication-oriented — it starts from an audience and works toward the right message. Use SPECS for analytical and problem-solving tasks; use CO-STAR for content creation and communication tasks.' },
            { q: 'Can I use CO-STAR with local models via Ollama?', a: 'Yes. CO-STAR is a prompt-level technique — it works with any model that follows instructions. Local models respond to the same six-component structure. Smaller models may handle fewer constraints simultaneously, so prioritize the most important 3-4 components if you\'re using a model under 7B parameters.' },
            { q: 'Do I need all six CO-STAR components in every prompt?', a: 'No. Context and Objective are essential. Style, Tone, Audience, and Response improve quality but can be omitted for simple tasks. Start with Context + Objective + Response as the minimum viable CO-STAR prompt, then add Style, Tone, and Audience when the output needs calibration.' },
            { q: 'Can I combine CO-STAR with Chain-of-Thought or APE?', a: 'Yes. CO-STAR defines WHAT the model should produce and HOW it should feel. Chain-of-Thought or APE define how the model should THINK. You can use CO-STAR for the brief and add "Think step by step before producing the final response" as an additional instruction. The frameworks are complementary, not competing.' },
            { q: 'How do you use the CO-STAR method to write a prompt?', a: 'Fill out each of the six CO-STAR fields: write the context, state your objective, specify the style (bullets, narrative, steps), choose the tone (formal, casual, technical), identify the audience, and define the response format. You can format them as labeled lines or structured text. Send all six components together as one prompt to the AI model.' },
            { q: 'What are the best alternatives to the CO-STAR framework?', a: 'Top alternatives include RTF (Role, Task, Format—simpler, 3 components), CRAFT (Context, Role, Audience, Format, Tone—marketing and communication writing), SPECS (Scope, Purpose, Examples, Constraints, Steps—problem-solving), and TRACE (Think, Reason, Analyze, Conclude, Explain—reasoning-oriented). Choose based on your task type and complexity needs.' },
            { q: 'How does CO-STAR compare to RISEN, CRAFT, and other prompt frameworks?', a: 'CO-STAR (6 components, audience-centric) is for communication-heavy tasks. CRAFT (5 components, role-focused) is for marketing and communication writing where the reader and the voice matter. RISEN emphasizes role and goals. SPECS focuses on problem-solving with constraints. TRACE adds reasoning transparency. CO-STAR excels when audience, tone, and style matter equally; other frameworks shine for different task profiles.' },
          ],
        },

        sources: {
          title: 'Sources',
          items: [
            '[GovTech Singapore: "Mastering the art of prompt engineering with Empower"](https://www.tech.gov.sg/technews/mastering-the-art-of-prompt-engineering-with-empower/) — the CO-STAR fields as GovTech describes them',
            '[White et al. (2023). "A Prompt Pattern Catalog to Enhance Prompt Engineering with ChatGPT." arXiv:2302.11382](https://arxiv.org/abs/2302.11382) — prompt pattern taxonomy including structured communication patterns',
            '[Anthropic. "Prompt Engineering Guide." docs.anthropic.com](https://docs.anthropic.com) — structured prompting best practices applicable to CO-STAR',
            '[OpenAI. "Prompt Engineering Guide." platform.openai.com](https://platform.openai.com/docs/guides/prompt-engineering) — role, context, and format specification guidance',
            '[Google. "Gemini API: Prompting Strategies." ai.google.dev](https://ai.google.dev) — structured prompt strategies',
          ],
        },

        relatedReading: {
          title: 'Related Reading',
          items: [
            '[Which Prompt Framework Should You Use?](/prompt-engineering/which-prompt-framework-should-you-use) — CO-STAR vs CRAFT vs SPECS vs APE comparison',
            '[CRAFT Framework](/prompt-engineering/craft-framework) — role-focused alternative to CO-STAR',
            '[SPECS Framework](/prompt-engineering/specs-framework) — problem-solving alternative to CO-STAR',
            '[APE Framework](/prompt-engineering/ape-framework) — reasoning-focused framework (Analyze, Plan, Execute)',
            '[5 Building Blocks Every Prompt Needs](/prompt-engineering/5-building-blocks-every-prompt-needs) — the universal building blocks CO-STAR organizes',
            '[Persona Prompting](/prompt-engineering/persona-prompting) — deep dive into the role/audience dimension CO-STAR touches',
            '[Framework CO-STAR (Português)](/pt/prompt-engineering/co-star-framework) — versão em português deste guia',
          ],
        },

        howToStart: {
          title: 'How to Use the CO-STAR Framework',
          numberedItems: [
            '**Context:** Provide relevant background information the model needs. Example: "We offer a SaaS platform adding an API. Many customers are non-technical business users."',
            '**Objective:** State what you want in one sentence. Example: "Explain what an API is and why it matters, in a way that reduces fear and encourages adoption."',
            '**Style:** Specify the structure. Example: "Use short sections with H2 headings and bullet points. Include a simple real-world analogy."',
            '**Tone:** Define the voice and emotional register. Example: "Clear, reassuring, and non-technical. Avoid jargon; explain necessary technical terms."',
            '**Audience:** Name who will read the output and their knowledge level. Example: "Business users and managers with no programming background."',
            '**Response:** State the exact format, length, and deliverable. Example: "700-900 word article with intro, 3-4 main sections, and a conclusion inviting them to contact their account manager."',
          ],
        },
      },
    },
    de: {
      freshness_tier: 'semi_annual',
      theme: 'Frameworks',
      designSkin: 'hub',
      title: 'CO-STAR-Prompt-Framework: Kontext, Ziel, Stil, Ton, Zielgruppe, Response — Vollständiger Leitfaden',
      seoTitle: 'CO-STAR: Kontext, Ziel, Stil, Ton, Zielgruppe, Response',
      metaDescription: 'Das CO-STAR-Framework: Kontext, Ziel, Stil, Ton, Zielgruppe und Response. Was jedes Feld bedeutet, Vorlagen und Beispiele für 2026.',
      intro: 'Das CO-STAR-Framework ist ein strukturiertes Prompt-Format, das Ihnen hilft, klare, mehrstufige Anweisungen für komplexe Aufgaben zu entwerfen, indem Sie Kontext, Ziel, Stil, Ton, Zielgruppe und Response in einer kohärenten Botschaft definieren. In PromptQuorum ist das CO-STAR-Framework als integrierte Option verfügbar, die jeder Benutzer auswählen und auf alle unterstützten Modelle anwenden kann.',
      publishDate: '2026-03-24',
      readTime: '10 Min. Lesezeit',
      educationalLevel: 'Intermediate',
      primaryTerm: 'CO-STAR-Framework',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        'url': 'https://www.promptquorum.com/de/prompt-engineering/co-star-framework',
        headline: 'CO-STAR-Framework: Kontext, Ziel, Stil, Ton, Zielgruppe, Response',
        description: 'Das CO-STAR-Framework strukturiert komplexe Prompts in 6 Komponenten: Kontext, Ziel, Stil, Ton, Zielgruppe und Response. Wie es funktioniert, wann man es einsetzt, und wie PromptQuorum es als integrierte Option anbietet.',
        datePublished: '2026-03-24',
        dateModified: '2026-12-13',
        keywords: ['CO-STAR-Framework', 'Prompt-Engineering', 'KI-Prompts', 'Prompt-Struktur', 'PromptQuorum'],
        author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
        about: [
          { '@type': 'Thing', name: 'Prompt-Engineering' },
          { '@type': 'Thing', name: 'Prompt-Frameworks' },
          { '@type': 'Thing', name: 'Große Sprachmodelle' },
        ],
        mentions: [
          { '@type': 'SoftwareApplication', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
          { '@type': 'SoftwareApplication', name: 'Ollama', url: 'https://ollama.ai' },
        ],
        'proficiencyLevel': 'Intermediate',
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['.article-intro', '.key-takeaways', 'h2'],
        },
      },
      faqSchema: {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': [
          {
            '@type': 'Question',
            'name': 'Was bedeutet CO-STAR?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'CO-STAR steht für Context (Kontext), Objective (Ziel), Style (Stil), Tone (Ton), Audience (Zielgruppe) und Response (Antwort). Jeder Buchstabe repräsentiert eine Komponente eines strukturierten KI-Prompts. Zusammen bilden die sechs Komponenten ein vollständiges Briefing — entsprechend dem, was ein menschlicher Autor benötigen würde, um beim ersten Versuch die richtige Ausgabe zu produzieren.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Woher stammt das CO-STAR-Framework?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'GovTech Singapore schreibt, dass seine Mitarbeitenden das CO-STAR-Framework aus dem hauseigenen Prompt Engineering Playbook nutzen, um bessere Prompts zu formulieren. Das Framework ist eine Prompt-Struktur und an keinen bestimmten KI-Anbieter und kein Produkt gebunden.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Wann sollte ich CO-STAR anstelle eines einfacheren Prompts verwenden?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Verwenden Sie CO-STAR, wenn mehrere Dimensionen gleichzeitig wichtig sind — wenn die Ausgabe eine bestimmte Struktur UND einen bestimmten Ton UND eine Kalibrierung für ein bestimmtes Publikum benötigt. Wenn Sie nur eine sachliche Antwort oder ein einfaches Format benötigen, ist ein kürzerer Prompt oder Single-Step-Ansatz ausreichend. CO-STAR glänzt bei Dokumentation, kundenorientiertem Inhalt, Onboarding-Materialien und Multi-Stakeholder-Kommunikation.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Wie unterscheidet sich CO-STAR von CRAFT?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Beide sind strukturierte Prompt-Frameworks, aber mit unterschiedlichen Schwerpunkten. CO-STAR (Context, Objective, Style, Tone, Audience, Response) konzentriert sich auf Kommunikationsdimensionen — wer liest es, wie sollte es sich anfühlen. CRAFT (Context, Role, Audience, Format, Tone) hat fünf Felder und verlangt eine Rolle für das Modell, während CO-STAR das Ziel benennt und Stil vom Ton trennt. CO-STAR ist besser für zielgruppenorientierte Inhalte; CRAFT passt zu Marketing- und Kommunikationstexten, bei denen Rolle, Leser und Tonfall zählen.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Wie unterscheidet sich CO-STAR von SPECS?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'SPECS (Scope, Purpose, Examples, Constraints, Steps) ist problemlösungsorientiert — es geht von einem Problem aus und arbeitet auf eine Lösung hin. CO-STAR ist kommunikationsorientiert — es geht von einer Zielgruppe aus und arbeitet auf die richtige Botschaft hin. Verwenden Sie SPECS für analytische und problemlösende Aufgaben; verwenden Sie CO-STAR für Content-Erstellung und Kommunikationsaufgaben.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Kann ich CO-STAR mit lokalen Modellen über Ollama verwenden?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Ja. CO-STAR ist eine Prompt-Ebenen-Technik — sie funktioniert mit jedem Modell, das Anweisungen befolgt. Lokale Modelle reagieren auf die gleiche sechsteilige Struktur. Kleinere Modelle können möglicherweise weniger Einschränkungen gleichzeitig bewältigen, daher priorisieren Sie die wichtigsten 3–4 Komponenten, wenn Sie ein Modell unter 7B-Parametern verwenden.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Benötige ich alle sechs CO-STAR-Komponenten in jedem Prompt?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Nein. Context und Objective sind essentiell. Stil, Ton, Zielgruppe und Response verbessern die Qualität, können aber bei einfachen Aufgaben weggelassen werden. Beginnen Sie mit Context + Objective + Response als minimal lebensfähigen CO-STAR-Prompt, dann fügen Sie Stil, Ton und Zielgruppe hinzu, wenn die Ausgabe Kalibrierung benötigt.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Kann ich CO-STAR mit Chain-of-Thought oder APE kombinieren?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Ja. CO-STAR definiert WAS das Modell produzieren soll und WIE es sich anfühlen soll. Chain-of-Thought oder APE definieren, wie das Modell DENKEN soll. Sie können CO-STAR für das Briefing verwenden und „Denken Sie Schritt für Schritt, bevor Sie die endgültige Antwort erstellen" als zusätzliche Anweisung hinzufügen. Die Frameworks ergänzen sich gegenseitig, sind nicht konkurrierend.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Ist das CO-STAR-Framework DSGVO-konform?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Das CO-STAR-Framework selbst ist ein Prompt-Engineering-Konzept und unterliegt nicht direkt der DSGVO. Wenn Sie jedoch mit lokalen Modellen (wie Ollama) oder selbstgehosteten KI-Systemen arbeiten, können die Prompt-Daten auf Ihrem Rechner bleiben, sofern keine Cloud-Dienste eingebunden sind. Ob die Verarbeitung DSGVO-konform ist, hängt aber unter anderem von Rechtsgrundlage, Zweck und technischen und organisatorischen Maßnahmen ab, nicht vom Framework. Dies ist keine Rechtsberatung; klären Sie den Einzelfall mit Ihrem Datenschutzbeauftragten.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Ist das CO-STAR-Framework für den deutschen Mittelstand geeignet?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Es kann gut passen: CO-STAR eignet sich für interne Dokumentation, Kundenkommunikation und Team-Workflows, weil es Prompts einheitlich strukturiert und keine eigene Software braucht. Die IT-Sicherheit und der Datenschutz hängen vom eingesetzten KI-System ab, nicht vom Framework. PromptQuorum bietet CO-STAR als integrierte Option, die mit lokalen Alternativen kompatibel ist.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Was steht CO-STAR für?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'CO-STAR steht für Context (Kontext), Objective (Ziel), Style (Stil), Tone (Ton), Audience (Zielgruppe) und Response (Antwort). Es ist ein sechsteiliges Framework, das Ihnen hilft, klare, strukturierte Prompts zu schreiben, indem Sie explizit jedes Element definieren, das beeinflusst, wie das Modell die Ausgabe erzeugt.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Wie unterscheidet sich CO-STAR von Chain-of-Thought?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Chain-of-Thought fordert das Modell auf zu „Schritt für Schritt denken". CO-STAR definiert WAS die Ausgabe sein soll und WIE es sich anfühlen soll. Sie lösen unterschiedliche Probleme: CoT verbessert das Reasoning; CO-STAR verbessert die Output-Konsistenz und Zielgruppenpassung. Sie können sie kombinieren.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Wann sollte ich CO-STAR statt einfacherer Prompts verwenden?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Verwenden Sie CO-STAR, wenn die Output-Qualität von Zielgruppenpassung, Ton, Stil oder Format abhängt. Beispiele: Schreiben für nicht-technische Leser, Erstellung von Marketing-Copy, Produktion formaler Dokumentation. Für einfache sachliche Fragen sind einfachere Prompts ausreichend.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Kann ich CO-STAR mit jedem Sprachmodell verwenden?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Ja. CO-STAR funktioniert mit allen großen Sprachmodellen: proprietären APIs, Open-Source-Modellen und lokalen Modellen wie Ollama. Das Framework ist modellunabhängig; es strukturiert Ihre Eingabe einfach klar, damit jedes Modell Ihre Erwartungen versteht.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Muss ich CO-STAR exakt befolgen?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Nein. CO-STAR ist ein Leitfaden, keine starre Vorlage. Überspringen Sie Komponenten, die nicht auf Ihre Aufgabe zutreffen, ordnen Sie sie neu an, oder kombinieren Sie sie mit anderen Frameworks. Das Ziel ist Klarheit über das, was Sie wollen und wie es sich anfühlen soll.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Wie erkenne ich, ob mein CO-STAR-Prompt effektiv ist?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Testen Sie ihn an 3–5 repräsentativen Eingaben und überprüfen Sie: (1) Entspricht die Ausgabe dem angegebenen Stil? (2) Ist der Ton konsistent mit Ihrem Briefing? (3) Spricht die Antwort die Zielgruppe an, die Sie benannt haben? Falls eine Frage nein ist, verfeinern Sie diese CO-STAR-Komponente.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Kann ich CO-STAR mit anderen Frameworks kombinieren?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Ja. CO-STAR definiert WAS und WIE die Ausgabe sich anfühlen soll. Chain-of-Thought oder APE definieren WIE das Modell DENKEN soll. Sie können CO-STAR für das Briefing verwenden und „Denken Sie Schritt für Schritt" als zusätzliche Anweisung hinzufügen.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Muss ich CO-STAR-Elemente in einer bestimmten Reihenfolge platzieren?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Keine strikte Reihenfolge erforderlich. Beginnen Sie mit Objective, damit das Modell weiß, was Sie wollen. Dann fügen Sie nach Bedarf Kontext, Zielgruppe, Stil und Ton hinzu. Response kann überall platziert werden, wo es sinnvoll ist. Experimentieren Sie, um zu sehen, was für Ihren Anwendungsfall funktioniert.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Brauche ich alle sechs CO-STAR-Komponenten?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Nein. Kontext und Ziel sind essentiell. Stil, Ton, Zielgruppe und Response verbessern die Qualität, können aber bei einfachen Aufgaben weggelassen werden. Beginnen Sie mit Context + Objective + Response als minimalem CO-STAR-Prompt, dann fügen Sie Stil, Ton und Zielgruppe hinzu, wenn die Ausgabe Kalibrierung benötigt.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Funktioniert CO-STAR mit lokalen Modellen wie Ollama?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Ja absolut. CO-STAR ist eine Prompt-Ebenen-Technik — sie funktioniert mit jedem Modell, das Anweisungen befolgt. Lokale Modelle reagieren auf die gleiche sechsteilige Struktur. Kleinere Modelle können möglicherweise weniger Constraints gleichzeitig bewältigen, also priorisieren Sie die wichtigsten 3–4 Komponenten bei Modellen unter 7B Parametern.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Wann sollte ich das CO-STAR-Framework verwenden?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Verwenden Sie CO-STAR, wenn mehrere Dimensionen gleichzeitig wichtig sind — wenn die Ausgabe eine bestimmte Struktur UND einen bestimmten Ton UND muss für ein bestimmtes Publikum kalibriert sein. Wenn Sie nur eine sachliche Antwort oder ein einfaches Format benötigen, ist ein kürzerer Prompt oder ein Single-Step-Ansatz ausreichend. CO-STAR glänzt bei Dokumentation, kundenorientiertem Inhalt, Onboarding-Materialien und Mehrfach-Stakeholder-Kommunikation.',
            },
          },
        ]
      },
      sections: {
        wasIstCOSTAR: {
          title: 'Was das CO-STAR-Framework ist',
          snippets: [
            { type: 'in-one-sentence', text: 'CO-STAR ist eine sechsteilige Prompt-Vorlage — Kontext, Ziel, Stil, Tonfall, Zielgruppe, Antwortformat — die trennt, was gesagt werden soll, wie es klingen soll und für wen es bestimmt ist.' },
            { type: 'in-plain-terms', text: 'Schwache Ergebnisse entstehen meist, weil drei Fragen zu einer verschmelzen. CO-STAR trennt sie: Was ist das Ziel, welche Stimme soll es haben, wer liest mit? Beantworten Sie jede — und das Modell muss die anderen beiden nicht mehr erraten.' },
          ],
          content: [
            '**Das CO-STAR-Framework ist ein Prompt-Engineering-Muster für komplexe Anweisungen, bei denen Modelle nicht nur verstehen sollen, was zu tun ist, sondern wie, für wen und in welchem Stil.** Anstatt einen einzelnen vagen Satz zu schreiben, zerlegen Sie Ihren Prompt in explizite CO-STAR-Komponenten, damit alle großen Sprachmodelle ein vollständiges Briefing erhalten.',
            'Das Akronym wird typischerweise wie folgt erweitert:',
          ],
          items: [
            'C — Context (Kontext): Hintergrundsinformationen und relevante Fakten.',
            'O — Objective (Ziel): Das einzelne Hauptziel der Aufgabe.',
            'S — Style (Stil): Strukturelle oder rhetorische Vorlieben (zum Beispiel „Schritt-für-Schritt-Erklärung").',
            'T — Tone (Ton): Der emotionale Charakter oder die Stimme (zum Beispiel „formal", „freundlich", „direkt").',
            'A — Audience (Zielgruppe): Wer wird die Ausgabe lesen oder verwenden.',
            'R — Response (Antwort): Das genaue Ausgabeformat, das Sie erwarten.',
          ],
        },
        warumCOSTARWirkt: {
          title: 'Warum das CO-STAR-Framework funktioniert',
          content: [
            '**Das CO-STAR-Framework funktioniert, weil es widerspiegelt, wie Menschen gute Briefe schreiben: Es macht das Modell auf Kontext, Ziel und Publikum aufmerksam, bevor es mit der Generierung beginnt.** Wenn diese Elemente explizit sind, muss das Modell sie nicht aus einer kurzen, mehrdeutigen Anweisung ableiten.',
            'Dies führt zu mehreren praktischen Vorteilen:',
          ],
          items: [
            'Höhere Konsistenz über Läufe hinweg, da die gleiche Struktur wiederverwendet wird.',
            'Einfachere Zusammenarbeit, da der Prompt wie eine gemeinsame Spezifikation lesbar ist.',
            'Bessere Cross-Model-Vergleichbarkeit, da alle Anbieter die gleiche Aufschlüsselung sehen.',
          ],
        },
        komponenten: {
          title: 'Die CO-STAR-Komponenten im Detail',
          content: [
            '**Ein starker CO-STAR-Prompt umfasst alle sechs Komponenten, jeweils als kurze, klare Anweisung oder Satz geschrieben.** Sie können sie als beschriftete Zeilen oder als strukturierten Absatz formatieren; das Wichtigste ist, dass jede Komponente leicht zu erkennen und zu bearbeiten ist.',
            'Typische Komponentenbeschreibungen:',
          ],
          items: [
            'Context: Was es geht, was bereits geschehen ist und alle Einschränkungen oder Datenquellen.',
            'Objective: Eine prägnante Aussage über das Erfolgsaussehen.',
            'Style: Ob Sie eine Erzählung, eine Liste, eine Schritt-für-Schritt-Anleitung oder eine andere Struktur möchten.',
            'Tone: Ob die Stimme formal, neutral, gesprächig oder etwas anderes sein sollte.',
            'Audience: Die spezifische Gruppe, die Sie anstreben, einschließlich ihrer Rolle und ihres Wissensstandes.',
            'Response: Das erforderliche Format, z. B. Überschriften, Aufzählungszeichen, Längenbegrenzung oder JSON-Felder.',
          ],
        },
        schlechtesVsGutesBeispiel: {
          title: 'Beispiel: Schlechter vs. Guter CO-STAR-Prompt',
          content: [
            '**Der Wert des CO-STAR-Frameworks wird deutlich, wenn Sie einen unstrukturierten Prompt mit einem CO-STAR-basierten Prompt für die gleiche Aufgabe vergleichen.** Hier ist ein Beispiel für eine technische Erklärung.',
            '**[Schlechter Prompt]**',
            '"Erklären Sie APIs unseren Kunden."',
            '**[Guter Prompt]**',
            '"Context: Wir bieten eine SaaS-Plattform und fügen eine API hinzu, damit Kunden unser Produkt in ihre internen Tools integrieren können. Viele von ihnen sind nicht-technische Geschäftsbenutzer. Objective: Erklären Sie, was eine API ist und warum sie für unser Produkt wichtig ist, auf eine Weise, die Angst reduziert und Einführung fördert. Style: Verwenden Sie kurze Abschnitte mit H2-Überschriften und Aufzählungszeichen für Schlüsselideen. Fügen Sie eine einfache reale Analogie ein. Tone: Klar, beruhigend und nicht technisch. Vermeiden Sie Jargon, wo möglich, und erklären Sie alle notwendigen technischen Begriffe. Audience: Geschäftsbenutzer und Manager ohne Programmierhintergrund. Response: 700–900 Wort-Artikel mit Intro, 3–4 Hauptabschnitten und kurzer Zusammenfassung, die sie einlädt, mit ihrem Account Manager zu sprechen."',
            'Die CO-STAR-Version definiert jede wichtige Dimension explizit und macht es viel wahrscheinlicher, dass das Modell etwas produziert, das Ihre Kunden tatsächlich verwenden können.',
          ],
        },
        wann: {
          title: 'Wann sollte man das CO-STAR-Framework verwenden',
          content: [
            '**Sie sollten das CO-STAR-Framework verwenden, wenn Sie mit Multi-Constraint-Aufgaben umgehen, bei denen Zielgruppe, Struktur und Ton gleichzeitig wichtig sind.** Dies umfasst viele allgemeine Workflows in Produkt, Marketing, Kundenerfolg und Bildung.',
            'Typische Anwendungsfälle:',
          ],
          items: [
            'Schreiben von Produktdokumentation oder Onboarding-Leitfäden.',
            'Erstellen von Bildungsartikeln oder Erklärungen für Nicht-Expert-Publika.',
            'Verfassen von strukturierten internen Memos, Strategienotizen oder Richtliniendokumenten.',
            'Vorbereitung von Support-Makros oder Help-Center-Inhalten, die einen konsistenten Ton aufrechterhalten müssen.',
          ],
        },
        wieMan: {
          title: 'Wie man einen CO-STAR-Prompt praktisch schreibt',
          content: [
            '**Das Schreiben eines CO-STAR-Prompts ist unkompliziert, wenn Sie es sich als Ausfüllen von sechs Zeilen eines Briefings vorstellen, das Sie zusammen als eine Anweisung senden.** Sie können dieses Muster speichern und durch Ändern nur der Details für verschiedene Aufgaben wiederverwenden.',
            'Eine generische Vorlage sieht so aus:',
          ],
          items: [
            'Context: [Was passiert, worum geht es, relevanter Hintergrund.]',
            'Objective: [Einzelnes Hauptziel für diesen Prompt.]',
            'Style: [Bevorzugte Struktur, z. B. Aufzählungszeichen, Erzählung oder Schritt-für-Schritt.]',
            'Tone: [Stimme und emotionales Gefühl, das Sie möchten.]',
            'Audience: [Wer wird dies lesen und was wissen sie.]',
            'Response: [Genaues Format, Länge und spezielle Anforderungen.]',
          ],
        },
        wiePQImplementiert: {
          title: 'Wie PromptQuorum das CO-STAR-Framework implementiert',
          content: [
            '**PromptQuorum ist ein Multi-Model-KI-Dispatch-Tool, das das CO-STAR-Framework als integrierte Prompt-Option enthält, damit Benutzer Context-Objective-Style-Tone-Audience-Response-Prompting anwenden können, ohne das Muster auswendig zu lernen.** Wenn Sie das CO-STAR-Framework in PromptQuorum auswählen, bietet die App dedizierte Eingabefelder für jede Komponente und stellt sie automatisch in einen einzigen strukturierten Prompt zusammen.',
            'In PromptQuorum können Sie:',
          ],
          items: [
            'Füllen Sie CO-STAR-Felder für eine Aufgabe aus und leiten Sie den resultierenden Prompt an mehrere große Sprachmodelle weiter, einschließlich proprietärer und Open-Source-Optionen.',
            'Speichern Sie CO-STAR-Prompts als Vorlagen für wiederkehrende Workflows, z. B. Dokumentationsaktualisierungen, Feature-Ankündigungen oder vierteljährliche Zusammenfassungen.',
            'Teilen Sie diese Vorlagen mit Ihrem Team, damit alle die gleiche Struktur verwenden, auch wenn sie neu im Prompt-Engineering sind.',
          ],
        },
        zusammenMitAnderen: {
          title: 'Verwendung von CO-STAR zusammen mit anderen Frameworks',
          content: [
            '**Sie sollten das CO-STAR-Framework neben anderen Prompt-Frameworks positionieren, indem Sie jedem eine klare Rolle in Ihrem Workflow zuweisen.** CO-STAR zeichnet sich bei Multi-Constraint-Kommunikationsaufgaben aus, bei denen Zielgruppe und Struktur beide wichtig sind.',
            'Eine einfache Strategie ist:',
          ],
          items: [
            'Verwenden Sie CO-STAR für strukturierte Erklärungen, Leitfäden und Kommunikationsstücke.',
            'Verwenden Sie CRAFT, wenn Sie sich auf reine Marketingsprache und Markenstimme für spezifische Kanäle konzentrieren.',
            'Verwenden Sie Single Step oder Specification-Style-Frameworks für eng formatierte Ausgaben wie Berichte oder JSON.',
            'Verwenden Sie Reasoning-Frameworks wie Analyze-Plan-Execute, wenn das Modell sein Zwischendenken offenlegen soll.',
          ],
        },
        schluesselErkenntnisse: {
          title: 'Schlüsselerkentnisse',
          isTldr: true,
          content: [
            '**CO-STAR** = C — Context (Kontext), O — Objective (Ziel), S — Style (Stil), T — Tone (Ton), A — Audience (Zielgruppe), R — Response (Antwort) — sechs beschriftete Komponenten, die Vermutungen aus KI-Prompts eliminieren',
            'CO-STAR ist am stärksten für **Multi-Constraint-Kommunikationsaufgaben**, bei denen Zielgruppe, Struktur und Ton gleichzeitig wichtig sind',
            'Das Framework spiegelt wider, wie Menschen gute Briefe schreiben: Kontext, Ziel und Publikum vor der Modellgenerierung explizit machen',
            'CO-STAR-Prompts sind tragbar über alle Sprachmodelle — Cloud-APIs und lokale Modelle',
            'Verwenden Sie CO-STAR für Dokumentation, Onboarding-Leitfäden, Erklärungen, interne Memos und Help-Center-Inhalte',
            'Für reine Reasoning-Aufgaben verwenden Sie APE oder Chain-of-Thought. Für einfache Single-Output-Aufgaben verwenden Sie Single-Step.',
          ],
        },
        schnelleFakten: {
          title: 'Schnelle Fakten',
          items: [
            '**CO-STAR =** C — Context (Kontext), O — Objective (Ziel), S — Style (Stil), T — Tone (Ton), A — Audience (Zielgruppe), R — Response (Antwort)',
            '**Best für:** Multi-Constraint-Kommunikationsaufgaben (Dokumentation, Erklärungen, Onboarding, Memos)',
            '**Komponenten:** 6 — mehr als APE (3), vergleichbar mit CRAFT (5) und SPECS (5)',
            '**Minimal lebensfähig:** Context + Objective + Response (3 von 6)',
            '**Kernstärke:** Zielgruppen- und Ton-Bewusstsein — Zielgruppe und Ton haben je ein eigenes Feld',
            '**Funktioniert auf:** Alle Sprachmodelle — Cloud und lokal',
          ],
        },
        frameworkVergleich: {
          title: 'CO-STAR vs. andere Prompt-Frameworks',
          columns: ['Framework', 'Komponenten', 'Fokus', 'Am besten für'],
          rows: [
            { 'Framework': 'CO-STAR', 'Komponenten': '6 (Context, Objective, Style, Tone, Audience, Response)', 'Fokus': 'Zielgruppenorientierte Kommunikation', 'Am besten für': 'Dokumentation, Erklärungen, Kundeninhalt' },
            { 'Framework': 'CRAFT', 'Komponenten': '5 (Context, Role, Audience, Format, Tone)', 'Fokus': 'Rolle, Leser und Ton', 'Am besten für': 'Marketing, kanalspezifische Inhalte' },
            { 'Framework': 'SPECS', 'Komponenten': '5 (Scope, Purpose, Examples, Constraints, Steps)', 'Fokus': 'Problemlösung mit Beispielen', 'Am besten für': 'Analytische Aufgaben, Fehlerbehebung' },
            { 'Framework': 'APE', 'Komponenten': '3 (Analyze, Plan, Execute)', 'Fokus': 'Sichtbares Reasoning', 'Am besten für': 'Komplexe Analyse, Strategie, Code-Review' },
            { 'Framework': 'RTF', 'Komponenten': '3 (Role, Task, Format)', 'Fokus': 'Minimale Struktur', 'Am besten für': 'Schnelle Aufgaben, einfache Ausgaben' },
            { 'Framework': 'Single-Step', 'Komponenten': '1 (eine Anweisung)', 'Fokus': 'Geschwindigkeit', 'Am besten für': 'Wohldefinierte, einfache Aufgaben' },
          ],
        },
        haeufigeFehler: {
          title: 'Häufige Fehler mit dem CO-STAR-Framework',
          numberedItems: [
            '**Context als einen einzelnen vagen Satz schreiben.** Warum es schadet: "Wir sind ein SaaS-Unternehmen" sagt dem Modell fast nichts. Es kennt Ihr Produkt, Ihre Kunden oder die Situation nicht. Reparieren: Spezifischen Hintergrund einbeziehen: Was Produkt, welches Problem, was bereits geschehen ist, welche Daten verfügbar sind.',
            '**Style und Tone verwechseln.** Warum es schadet: Style = Struktur (Aufzählungszeichen, Überschriften, Schritt-für-Schritt). Tone = Stimme (formal, freundlich, dringend). Diese zu mischen führt zu Prompts, bei denen keines klar ist. Reparieren: Style beantwortet "wie sieht es aus?" Tone beantwortet "wie klingt es?" Halten Sie sie in separaten Zeilen.',
            '**Audience bei internen Dokumenten überspringen.** Warum es schadet: "Intern" ist keine Zielgruppe. Ein Memo für Ingenieure liest sich anders als ein Memo für den CFO. Ohne Angabe, wer es liest, verfällt das Modell zu generischer Mid-Level-Prosa. Reparieren: Nennen Sie die Rolle des Lesers, sein Wissensniveau und was er mit der Ausgabe tun wird.',
            '**Response zu vage machen ("ein Dokument").** Warum es schadet: Das Modell wählt seine eigene Länge, Struktur und Format — was bei jedem Durchlauf ändert. Reparieren: Format (Aufzählungszeichen, Überschriften, JSON), Länge (Wortanzahl oder Abschnittsanzahl) und alle strukturellen Anforderungen (Intro, Schluss, CTA) angeben.',
          ],
        },
        erweitertesFAQ: {
          title: 'Häufig gestellte Fragen',
          faqs: [
            {
              q: 'Was bedeutet CO-STAR?',
              a: 'CO-STAR steht für Context (Kontext), Objective (Ziel), Style (Stil), Tone (Ton), Audience (Zielgruppe) und Response (Antwort). Jeder Buchstabe repräsentiert eine Komponente eines strukturierten KI-Prompts. Zusammen bilden die sechs Komponenten ein vollständiges Briefing — entsprechend dem, was ein menschlicher Autor benötigen würde, um beim ersten Versuch die richtige Ausgabe zu produzieren.'
            },
            {
              q: 'Woher stammt das CO-STAR-Framework?',
              a: 'GovTech Singapore schreibt, dass seine Mitarbeitenden das CO-STAR-Framework aus dem hauseigenen Prompt Engineering Playbook nutzen, um bessere Prompts zu formulieren. Das Framework ist eine Prompt-Struktur und an keinen bestimmten KI-Anbieter und kein Produkt gebunden.'
            },
            {
              q: 'Wann sollte ich CO-STAR anstelle eines einfacheren Prompts verwenden?',
              a: 'Verwenden Sie CO-STAR, wenn mehrere Dimensionen gleichzeitig wichtig sind — wenn die Ausgabe eine bestimmte Struktur UND einen bestimmten Ton UND eine Kalibrierung für ein bestimmtes Publikum benötigt. Wenn Sie nur eine sachliche Antwort oder ein einfaches Format benötigen, ist ein kürzerer Prompt oder Single-Step-Ansatz ausreichend. CO-STAR glänzt bei Dokumentation, kundenorientiertem Inhalt, Onboarding-Materialien und Multi-Stakeholder-Kommunikation.'
            },
            {
              q: 'Wie unterscheidet sich CO-STAR von CRAFT?',
              a: 'Beide sind strukturierte Prompt-Frameworks, aber mit unterschiedlichen Schwerpunkten. CO-STAR (Context, Objective, Style, Tone, Audience, Response) konzentriert sich auf Kommunikationsdimensionen — wer liest es, wie sollte es sich anfühlen. CRAFT (Context, Role, Audience, Format, Tone) hat fünf Felder und verlangt eine Rolle für das Modell, während CO-STAR das Ziel benennt und Stil vom Ton trennt. CO-STAR ist besser für zielgruppenorientierte Inhalte; CRAFT passt zu Marketing- und Kommunikationstexten, bei denen Rolle, Leser und Tonfall zählen.'
            },
            {
              q: 'Wie unterscheidet sich CO-STAR von SPECS?',
              a: 'SPECS (Scope, Purpose, Examples, Constraints, Steps) ist problemlösungsorientiert — es geht von einem Problem aus und arbeitet auf eine Lösung hin. CO-STAR ist kommunikationsorientiert — es geht von einer Zielgruppe aus und arbeitet auf die richtige Botschaft hin. Verwenden Sie SPECS für analytische und problemlösende Aufgaben; verwenden Sie CO-STAR für Content-Erstellung und Kommunikationsaufgaben.'
            },
            {
              q: 'Kann ich CO-STAR mit lokalen Modellen über Ollama verwenden?',
              a: 'Ja. CO-STAR ist eine Prompt-Ebenen-Technik — sie funktioniert mit jedem Modell, das Anweisungen befolgt. Lokale Modelle reagieren auf die gleiche sechsteilige Struktur. Kleinere Modelle können möglicherweise weniger Einschränkungen gleichzeitig bewältigen, daher priorisieren Sie die wichtigsten 3–4 Komponenten, wenn Sie ein Modell unter 7B-Parametern verwenden.'
            },
            {
              q: 'Benötige ich alle sechs CO-STAR-Komponenten in jedem Prompt?',
              a: 'Nein. Context und Objective sind essentiell. Stil, Ton, Zielgruppe und Response verbessern die Qualität, können aber bei einfachen Aufgaben weggelassen werden. Beginnen Sie mit Context + Objective + Response als minimal lebensfähigen CO-STAR-Prompt, dann fügen Sie Stil, Ton und Zielgruppe hinzu, wenn die Ausgabe Kalibrierung benötigt.'
            },
            {
              q: 'Kann ich CO-STAR mit Chain-of-Thought oder APE kombinieren?',
              a: 'Ja. CO-STAR definiert WAS das Modell produzieren soll und WIE es sich anfühlen soll. Chain-of-Thought oder APE definieren, wie das Modell DENKEN soll. Sie können CO-STAR für das Briefing verwenden und „Denken Sie Schritt für Schritt, bevor Sie die endgültige Antwort erstellen" als zusätzliche Anweisung hinzufügen. Die Frameworks ergänzen sich gegenseitig, sind nicht konkurrierend.'
            },
            {
              q: 'Ist das CO-STAR-Framework DSGVO-konform?',
              a: 'Das CO-STAR-Framework selbst ist ein Prompt-Engineering-Konzept und unterliegt nicht direkt der DSGVO. Wenn Sie jedoch mit lokalen Modellen (wie Ollama) oder selbstgehosteten KI-Systemen arbeiten, können die Prompt-Daten auf Ihrem Rechner bleiben, sofern keine Cloud-Dienste eingebunden sind. Ob die Verarbeitung DSGVO-konform ist, hängt aber unter anderem von Rechtsgrundlage, Zweck und technischen und organisatorischen Maßnahmen ab, nicht vom Framework. Dies ist keine Rechtsberatung; klären Sie den Einzelfall mit Ihrem Datenschutzbeauftragten.'
            },
            {
              q: 'Ist das CO-STAR-Framework für den deutschen Mittelstand geeignet?',
              a: 'Es kann gut passen: CO-STAR eignet sich für interne Dokumentation, Kundenkommunikation und Team-Workflows, weil es Prompts einheitlich strukturiert und keine eigene Software braucht. Die IT-Sicherheit und der Datenschutz hängen vom eingesetzten KI-System ab, nicht vom Framework. PromptQuorum bietet CO-STAR als integrierte Option, die mit lokalen Alternativen kompatibel ist.'
            },
          ],
        },
        quellen: {
          title: 'Quellen',
          items: [
            '[GovTech Singapore: "Mastering the art of prompt engineering with Empower"](https://www.tech.gov.sg/technews/mastering-the-art-of-prompt-engineering-with-empower/) — die CO-STAR-Felder in der Beschreibung von GovTech (englisch)',
            '[White et al. (2023). „A Prompt Pattern Catalog to Enhance Prompt Engineering with ChatGPT." arXiv:2302.11382](https://arxiv.org/abs/2302.11382) — Taxonomie von Prompt-Mustern, einschließlich strukturierter Kommunikationsmuster',
            '[Anthropic. „Prompt Engineering Guide." docs.anthropic.com](https://docs.anthropic.com) — Best Practices für strukturierte Prompting, anwendbar auf CO-STAR',
            '[OpenAI. „Prompt Engineering Guide." platform.openai.com](https://platform.openai.com/docs/guides/prompt-engineering) — Anleitung zu Rolle, Kontext und Format-Spezifikation',
            '[Google. „Gemini API: Prompting Strategies." ai.google.dev](https://ai.google.dev) — Strategien für strukturierte Prompts',
          ],
        },
        weitereLektuere: {
          title: 'Weiterführende Literatur',
          items: [
            '[Welches Prompt-Framework sollten Sie verwenden?](/de/prompt-engineering/which-prompt-framework-should-you-use) — Vergleich CO-STAR vs CRAFT vs SPECS vs APE',
            '[CRAFT-Framework](/de/prompt-engineering/craft-framework) — Rollenorientierte Alternative zu CO-STAR',
            '[SPECS-Framework](/de/prompt-engineering/specs-framework) — Problemlösungsorientierte Alternative zu CO-STAR',
            '[APE-Framework](/de/prompt-engineering/ape-framework) — Reasoning-fokussiertes Framework (Analyze, Plan, Execute)',
            '[5 Bausteine, die jeder Prompt benötigt](/de/prompt-engineering/5-building-blocks-every-prompt-needs) — Die universellen Bausteine, die CO-STAR organisiert',
            '[Persona-Prompting](/de/prompt-engineering/persona-prompting) — Tiefgang in die Rollen-/Zielgruppendimension, die CO-STAR berührt',
          ],
        },
        wieManSieAnwendet: {
          title: 'Wie man das CO-STAR-Framework anwendet',
          numberedItems: [
            '**Context:** Bieten Sie relevante Hintergrundsinformationen, die das Modell benötigt. Beispiel: „Überprüfen Sie einen Pull-Request für eine React-Komponentenbibliothek. Das Projekt erzwingt TypeScript-Strict-Modus, unveränderliche Zustand und nur funktionale Komponenten."',
            '**Objective:** Sagen Sie in einem Satz, was Sie möchten. Beispiel: „Überprüfen Sie diesen Code auf Typsicherheit und Verstöße gegen funktionale Programmierung."',
            '**Style:** Spezifizieren Sie Ton und Format. Beispiel: „Seien Sie direkt und kritisch. Geben Sie Feedback als Aufzählungsliste zurück. Verwenden Sie technische Sprache."',
            '**Tone:** Definieren Sie die Stimme und emotionalen Charakter. Beispiel: „Formal, präzise und sachlich."',
            '**Audience:** Nennen Sie, wer die Ausgabe liest und ihr Wissensniveau. Beispiel: „Erfahrene Backend-Ingenieure, die mit React-Best-Practices vertraut sind."',
            '**Response:** Geben Sie genau an, wie Ausgaben strukturiert sein sollen. Beispiel: „Rückgabe als JSON: { issues: [...], summary: string, confidence: high|medium|low }."',
          ],
        },
        faqSection: {
          id: 'faq',
          title: 'Häufig gestellte Fragen',
          faqs: [
            { q: 'Was steht CO-STAR für?', a: 'CO-STAR steht für Context (Kontext), Objective (Ziel), Style (Stil), Tone (Ton), Audience (Zielgruppe) und Response (Antwort). Es ist ein sechsteiliges Framework, das Ihnen hilft, klare, strukturierte Prompts zu schreiben, indem Sie explizit jedes Element definieren, das beeinflusst, wie das Modell die Ausgabe erzeugt.' },
            { q: 'Wie unterscheidet sich CO-STAR von Chain-of-Thought?', a: 'Chain-of-Thought fordert das Modell auf zu „Schritt für Schritt denken". CO-STAR definiert WAS die Ausgabe sein soll und WIE es sich anfühlen soll. Sie lösen unterschiedliche Probleme: CoT verbessert das Reasoning; CO-STAR verbessert die Output-Konsistenz und Zielgruppenpassung. Sie können sie kombinieren.' },
            { q: 'Wann sollte ich CO-STAR statt einfacherer Prompts verwenden?', a: 'Verwenden Sie CO-STAR, wenn die Output-Qualität von Zielgruppenpassung, Ton, Stil oder Format abhängt. Beispiele: Schreiben für nicht-technische Leser, Erstellung von Marketing-Copy, Produktion formaler Dokumentation. Für einfache sachliche Fragen sind einfachere Prompts ausreichend.' },
            { q: 'Kann ich CO-STAR mit jedem Sprachmodell verwenden?', a: 'Ja. CO-STAR funktioniert mit allen großen Sprachmodellen: proprietären APIs, Open-Source-Modellen und lokalen Modellen wie Ollama. Das Framework ist modellunabhängig; es strukturiert Ihre Eingabe einfach klar, damit jedes Modell Ihre Erwartungen versteht.' },
            { q: 'Muss ich CO-STAR exakt befolgen?', a: 'Nein. CO-STAR ist ein Leitfaden, keine starre Vorlage. Überspringen Sie Komponenten, die nicht auf Ihre Aufgabe zutreffen, ordnen Sie sie neu an, oder kombinieren Sie sie mit anderen Frameworks. Das Ziel ist Klarheit über das, was Sie wollen und wie es sich anfühlen soll.' },
            { q: 'Wie erkenne ich, ob mein CO-STAR-Prompt effektiv ist?', a: 'Testen Sie ihn an 3–5 repräsentativen Eingaben und überprüfen Sie: (1) Entspricht die Ausgabe dem angegebenen Stil? (2) Ist der Ton konsistent mit Ihrem Briefing? (3) Spricht die Antwort die Zielgruppe an, die Sie benannt haben? Falls eine Frage nein ist, verfeinern Sie diese CO-STAR-Komponente.' },
            { q: 'Kann ich CO-STAR mit anderen Frameworks kombinieren?', a: 'Ja. CO-STAR definiert WAS und WIE die Ausgabe sich anfühlen soll. Chain-of-Thought oder APE definieren WIE das Modell DENKEN soll. Sie können CO-STAR für das Briefing verwenden und „Denken Sie Schritt für Schritt" als zusätzliche Anweisung hinzufügen.' },
            { q: 'Muss ich CO-STAR-Elemente in einer bestimmten Reihenfolge platzieren?', a: 'Keine strikte Reihenfolge erforderlich. Beginnen Sie mit Objective, damit das Modell weiß, was Sie wollen. Dann fügen Sie nach Bedarf Kontext, Zielgruppe, Stil und Ton hinzu. Response kann überall platziert werden, wo es sinnvoll ist. Experimentieren Sie, um zu sehen, was für Ihren Anwendungsfall funktioniert.' },
            { q: 'Brauche ich alle sechs CO-STAR-Komponenten?', a: 'Nein. Kontext und Ziel sind essentiell. Stil, Ton, Zielgruppe und Response verbessern die Qualität, können aber bei einfachen Aufgaben weggelassen werden. Beginnen Sie mit Context + Objective + Response als minimalem CO-STAR-Prompt, dann fügen Sie Stil, Ton und Zielgruppe hinzu, wenn die Ausgabe Kalibrierung benötigt.' },
            { q: 'Funktioniert CO-STAR mit lokalen Modellen wie Ollama?', a: 'Ja absolut. CO-STAR ist eine Prompt-Ebenen-Technik — sie funktioniert mit jedem Modell, das Anweisungen befolgt. Lokale Modelle reagieren auf die gleiche sechsteilige Struktur. Kleinere Modelle können möglicherweise weniger Constraints gleichzeitig bewältigen, also priorisieren Sie die wichtigsten 3–4 Komponenten bei Modellen unter 7B Parametern.' },
            { q: 'Wann sollte ich das CO-STAR-Framework verwenden?', a: 'Verwenden Sie CO-STAR, wenn mehrere Dimensionen gleichzeitig wichtig sind — wenn die Ausgabe eine bestimmte Struktur UND einen bestimmten Ton UND muss für ein bestimmtes Publikum kalibriert sein. Wenn Sie nur eine sachliche Antwort oder ein einfaches Format benötigen, ist ein kürzerer Prompt oder ein Single-Step-Ansatz ausreichend. CO-STAR glänzt bei Dokumentation, kundenorientiertem Inhalt, Onboarding-Materialien und Mehrfach-Stakeholder-Kommunikation.' },
          ],
        },
      },
    },
    es: {
      freshness_tier: 'semi_annual',
      theme: 'Frameworks',
      designSkin: 'hub',
      title: 'Framework CO-STAR: Contexto, Objetivo, Estilo, Tono, Audiencia, Respuesta — Guía Completa',
      seoTitle: 'CO-STAR: Contexto, Objetivo, Estilo, Tono, Audiencia, Respuesta',
      metaDescription: 'El framework CO-STAR: Contexto, Objetivo, Estilo, Tono, Audiencia y Respuesta. Qué significa cada campo, plantillas y ejemplos para 2026.',
      ogDescription: 'CO-STAR: framework de prompt de 6 componentes. Domina el control de voz y tono.',
      twitterDescription: 'CO-STAR: Contexto, Objetivo, Estilo, Tono, Audiencia, Respuesta. Controla cada aspecto de la calidad y voz del output de IA.',
      intro: 'El Framework CO-STAR es un formato de prompt estructurado que te ayuda a diseñar instrucciones claras y de múltiples pasos para tareas complejas al definir Contexto, Objetivo, Estilo, Tono, Audiencia y Respuesta en un único mensaje coherente. En PromptQuorum, el Framework CO-STAR está disponible como opción integrada que cualquier usuario puede seleccionar y aplicar en todos los modelos compatibles.',
      publishDate: '2026-03-24',
      readTime: '8 min de lectura',
      educationalLevel: 'Intermediate',
      primaryTerm: 'Framework CO-STAR',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        url: 'https://www.promptquorum.com/es/prompt-engineering/co-star-framework',
        inLanguage: 'es',
        headline: 'Framework CO-STAR: Contexto, Objetivo, Estilo, Tono, Audiencia, Respuesta',
        description: 'Cómo funciona el Framework CO-STAR (Contexto, Objetivo, Estilo, Tono, Audiencia, Respuesta), cuándo usarlo y cómo PromptQuorum lo ofrece como opción integrada.',
        datePublished: '2026-03-24',
        dateModified: '2026-12-13',
        keywords: ['Framework CO-STAR', 'Contexto Objetivo Estilo Tono Audiencia Respuesta', 'frameworks de prompt', 'prompt engineering', 'PromptQuorum'],
        author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
        about: [
          { '@type': 'Thing', name: 'Prompt Engineering' },
          { '@type': 'Thing', name: 'Frameworks de Prompt' },
          { '@type': 'Thing', name: 'Modelos de Lenguaje de Gran Escala' },
        ],
        mentions: [
          { '@type': 'SoftwareApplication', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
          { '@type': 'SoftwareApplication', name: 'Ollama', url: 'https://ollama.ai' },
        ],
        'proficiencyLevel': 'Intermediate',
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['.article-intro', '.key-takeaways', 'h2'],
        },
      },
      faqSchema: {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        inLanguage: 'es',
        mainEntity: [
          {
            '@type': 'Question',
            'name': '¿Qué significa CO-STAR?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'CO-STAR significa Contexto, Objetivo, Estilo, Tono, Audiencia y Respuesta. Cada letra representa un componente de un prompt de IA estructurado. Juntos, los seis componentes le dan al modelo un brief completo — equivalente a lo que un escritor humano necesitaría para producir el output correcto en el primer intento.',
            },
          },
          {
            '@type': 'Question',
            'name': '¿De dónde procede el framework CO-STAR?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'GovTech Singapur indica que su personal sigue el framework CO-STAR, incluido en su Prompt Engineering Playbook, para redactar mejores prompts. El framework es una estructura de prompt y no está ligado a ningún proveedor ni producto de IA concreto.',
            },
          },
          {
            '@type': 'Question',
            'name': '¿Cuándo debo usar CO-STAR en lugar de un prompt más simple?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Usa CO-STAR cuando múltiples dimensiones importan a la vez — cuando el output necesita una estructura específica Y tono Y debe calibrarse para una audiencia particular. Si solo necesitas una respuesta factual o un formato simple, un prompt más corto o enfoque de un solo paso es suficiente. CO-STAR brilla en documentación, contenido de cara al cliente, materiales de onboarding y comunicaciones con múltiples partes interesadas.',
            },
          },
          {
            '@type': 'Question',
            'name': '¿En qué se diferencia CO-STAR de CRAFT?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Ambos son frameworks de prompt estructurados pero con diferentes énfasis. CO-STAR (Contexto, Objetivo, Estilo, Tono, Audiencia, Respuesta) se centra en las dimensiones de comunicación — quién lo lee, cómo debe sentirse. CRAFT (Contexto, Rol, Audiencia, Formato, Tono) tiene cinco campos y pide un rol para el modelo, mientras que CO-STAR indica el objetivo y separa el estilo del tono. CO-STAR es mejor para contenido orientado a la audiencia; CRAFT encaja en textos de marketing y comunicación donde importan el rol, el lector y la voz.',
            },
          },
          {
            '@type': 'Question',
            'name': '¿En qué se diferencia CO-STAR de SPECS?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'SPECS (Scope, Purpose, Examples, Constraints, Steps) está orientado a la resolución de problemas — comienza desde un problema y trabaja hacia una solución. CO-STAR está orientado a la comunicación — comienza desde una audiencia y trabaja hacia el mensaje correcto. Usa SPECS para tareas analíticas y de resolución de problemas; usa CO-STAR para creación de contenido y tareas de comunicación.',
            },
          },
          {
            '@type': 'Question',
            'name': '¿Puedo usar CO-STAR con modelos locales via Ollama?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Sí. CO-STAR es una técnica a nivel de prompt — funciona con cualquier modelo que siga instrucciones. Los modelos locales responden a la misma estructura de seis componentes. Los modelos más pequeños pueden manejar menos restricciones simultáneamente, así que prioriza los 3-4 componentes más importantes si usas un modelo bajo 7B de parámetros.',
            },
          },
          {
            '@type': 'Question',
            'name': '¿Necesito los seis componentes CO-STAR en cada prompt?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'No. Contexto y Objetivo son esenciales. Estilo, Tono, Audiencia y Respuesta mejoran la calidad pero pueden omitirse para tareas simples. Empieza con Contexto + Objetivo + Respuesta como el prompt CO-STAR mínimo viable, luego añade Estilo, Tono y Audiencia cuando el output necesite calibración.',
            },
          },
          {
            '@type': 'Question',
            'name': '¿Puedo combinar CO-STAR con Chain-of-Thought o APE?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Sí. CO-STAR define QUÉ debe producir el modelo y CÓMO debe sentirse. Chain-of-Thought o APE definen cómo debe PENSAR el modelo. Puedes usar CO-STAR para el brief y añadir "Piensa paso a paso antes de producir la respuesta final" como instrucción adicional. Los frameworks son complementarios, no competidores.',
            },
          },
          {
            '@type': 'Question',
            'name': '¿Qué significa CO-STAR?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'CO-STAR significa Contexto, Objetivo, Estilo, Tono, Audiencia y Respuesta. Es un framework de seis partes que te ayuda a escribir prompts claros y estructurados al definir explícitamente cada elemento que influye en cómo el modelo produce el output.',
            },
          },
          {
            '@type': 'Question',
            'name': '¿En qué se diferencia CO-STAR de Chain-of-Thought?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Chain-of-Thought pide al modelo "pensar paso a paso". CO-STAR define QUÉ debe ser el output y CÓMO debe sentirse. Resuelven diferentes problemas: CoT mejora el razonamiento; CO-STAR mejora la consistencia del output y la alineación con la audiencia. Puedes combinarlos.',
            },
          },
          {
            '@type': 'Question',
            'name': '¿Cuándo debo usar CO-STAR en lugar de prompts más simples?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Usa CO-STAR cuando la calidad del output depende de la alineación con la audiencia, el tono, el estilo o el formato. Ejemplos: escribir para lectores no técnicos, crear copy de marketing, producir documentación formal. Para preguntas factuales simples, los prompts más simples son suficientes.',
            },
          },
          {
            '@type': 'Question',
            'name': '¿Puedo usar CO-STAR con cualquier modelo de lenguaje?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Sí. CO-STAR funciona con todos los modelos de lenguaje principales: APIs propietarias, modelos de código abierto y modelos locales como Ollama. El framework es agnóstico al modelo; simplemente estructura tu entrada claramente para que cualquier modelo entienda tus expectativas.',
            },
          },
          {
            '@type': 'Question',
            'name': '¿Debo seguir CO-STAR exactamente?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'No. CO-STAR es una guía, no una plantilla rígida. Omite componentes que no apliquen a tu tarea, reordénalos o combínalos con otros frameworks. El objetivo es claridad sobre lo que quieres y cómo debe sentirse.',
            },
          },
          {
            '@type': 'Question',
            'name': '¿Cómo sé si mi prompt CO-STAR es efectivo?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Pruébalo en 3-5 entradas representativas y verifica: (1) ¿El output coincide con el estilo especificado? (2) ¿Es el tono consistente con tu brief? (3) ¿La respuesta se dirige a la audiencia que nombraste? Si alguna es negativa, refina ese componente CO-STAR.',
            },
          },
          {
            '@type': 'Question',
            'name': '¿Puedo combinar CO-STAR con otros frameworks?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Sí. CO-STAR define QUÉ y CÓMO debe sentirse el output. Chain-of-Thought o APE definen CÓMO debe PENSAR el modelo. Puedes usar CO-STAR para el brief y añadir "piensa paso a paso" como instrucción adicional.',
            },
          },
          {
            '@type': 'Question',
            'name': '¿Debo colocar los elementos CO-STAR en un orden específico?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'No se requiere un orden estricto. Empieza con Objetivo para que el modelo sepa lo que quieres. Luego añade Contexto, Audiencia, Estilo y Tono según sea necesario. La Respuesta puede colocarse donde tenga más sentido. Experimenta para ver qué funciona para tu caso de uso.',
            },
          },
          {
            '@type': 'Question',
            'name': '¿Necesito los seis componentes CO-STAR?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'No. Contexto y Objetivo son esenciales. Estilo, Tono, Audiencia y Respuesta mejoran la calidad pero pueden omitirse para tareas simples. Empieza con Contexto + Objetivo + Respuesta como prompt CO-STAR mínimo, luego añade Estilo, Tono y Audiencia cuando el output necesite calibración.',
            },
          },
          {
            '@type': 'Question',
            'name': '¿Funciona CO-STAR con modelos locales como Ollama?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Sí, absolutamente. CO-STAR es una técnica a nivel de prompt — funciona con cualquier modelo que siga instrucciones. Los modelos locales responden a la misma estructura de seis partes. Los modelos más pequeños pueden manejar menos restricciones simultáneamente, así que prioriza los 3-4 componentes más importantes con modelos bajo 7B parámetros.',
            },
          },
          {
            '@type': 'Question',
            'name': '¿Qué significa CO-STAR en prompt engineering?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'CO-STAR significa Contexto, Objetivo, Estilo, Tono, Audiencia y Respuesta. Estos seis componentes trabajan juntos para darle al modelo de IA un brief completo. El Contexto proporciona antecedentes, el Objetivo establece el objetivo, el Estilo define la estructura, el Tono establece la voz, la Audiencia aclara quién lo leerá y la Respuesta especifica el formato exacto necesario.',
            },
          },
          {
            '@type': 'Question',
            'name': '¿Cómo se usa el método CO-STAR para escribir un prompt?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Completa cada uno de los seis campos CO-STAR: escribe el contexto, establece tu objetivo, especifica el estilo (puntos, narrativa, pasos), elige el tono (formal, casual, técnico), identifica la audiencia y define el formato de respuesta. Puedes formatearlos como líneas etiquetadas o texto estructurado. Envía los seis componentes juntos como un prompt al modelo de IA.',
            },
          },
          {
            '@type': 'Question',
            'name': '¿Cuáles son las mejores alternativas al framework CO-STAR?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Las principales alternativas incluyen RTF (Rol, Tarea, Formato — más simple, 3 componentes), CRAFT (Contexto, Rol, Audiencia, Formato, Tono — textos de marketing y comunicación), SPECS (Scope, Purpose, Examples, Constraints, Steps — resolución de problemas) y TRACE (Think, Reason, Analyze, Conclude, Explain— orientado al razonamiento). Elige según el tipo de tarea y las necesidades de complejidad.',
            },
          },
        ],
      },
      sections: {
        whatIsCOSTAR: {
          title: 'Qué es el Framework CO-STAR',
          snippets: [
            { type: 'in-one-sentence', text: 'CO-STAR es una plantilla de prompt de seis partes — contexto, objetivo, estilo, tono, audiencia y formato de respuesta — que separa qué quieres decir de cómo debe sonar y para quién es.' },
            { type: 'in-plain-terms', text: 'Casi todo el resultado flojo viene de fundir tres preguntas en una. CO-STAR las separa: cuál es el objetivo, qué voz debe usar y quién lo va a leer. Responde a cada una y el modelo deja de adivinar las otras dos.' },
          ],
          content: [
            '**El Framework CO-STAR es un patrón de prompt engineering para instrucciones complejas donde necesitas que los modelos entiendan no solo qué hacer, sino cómo, para quién y en qué estilo.** En lugar de escribir una sola oración vaga, divides tu prompt en componentes CO-STAR explícitos para que todos los modelos de lenguaje reciban un brief completo.',
            'El acrónimo se expande típicamente como:',
          ],
          items: [
            'Contexto: Información de fondo y hechos relevantes.',
            'Objetivo: El único objetivo principal de la tarea.',
            'Estilo: Preferencias estructurales o retóricas (por ejemplo "explicación paso a paso").',
            'Tono: El sabor emocional o la voz (por ejemplo "formal", "amigable", "directo").',
            'Audiencia: Quién leerá o usará el output.',
            'Respuesta: El formato exacto de output que esperas.',
          ],
        },
        whyCOSTARWorks: {
          title: 'Por qué funciona el Framework CO-STAR',
          content: [
            '**El Framework CO-STAR funciona porque refleja cómo los humanos escriben buenos briefs: hace que el modelo sea consciente del contexto, objetivo y audiencia antes de comenzar a generar.** Cuando estos elementos son explícitos, el modelo no tiene que inferirlos de una instrucción corta y ambigua.',
            'Esto lleva a varios beneficios prácticos:',
          ],
          items: [
            'Mayor consistencia entre ejecuciones, porque se reutiliza la misma estructura.',
            'Colaboración más fácil, ya que el prompt se lee como una especificación compartida.',
            'Mejor comparabilidad entre modelos, porque todos los proveedores ven el mismo desglose.',
          ],
        },
        components: {
          title: 'Los Componentes CO-STAR en Detalle',
          content: [
            '**Un prompt CO-STAR sólido incluye los seis componentes, cada uno escrito como una instrucción o oración corta y clara.** Puedes formatearlos como líneas etiquetadas o como un párrafo estructurado; lo importante es que cada componente sea fácil de identificar y editar.',
            'Descripciones típicas de los componentes:',
          ],
          items: [
            'Contexto: De qué trata la tarea, qué ha ocurrido ya y cualquier restricción o fuente de datos.',
            'Objetivo: Una declaración concisa de cómo se ve el éxito.',
            'Estilo: Si quieres una narrativa, una lista, una guía paso a paso u otra estructura.',
            'Tono: Si la voz debe ser formal, neutral, conversacional u otro.',
            'Audiencia: El grupo específico al que te diriges, incluyendo su rol y nivel de conocimiento.',
            'Respuesta: El formato requerido, como encabezados, puntos, límite de longitud o campos JSON.',
          ],
        },
        badVsGoodExample: {
          title: 'Ejemplo: Prompt CO-STAR malo vs bueno',
          content: [
            '**El valor del Framework CO-STAR se vuelve claro cuando comparas un prompt no estructurado con un prompt basado en CO-STAR para la misma tarea.** Aquí hay un ejemplo para un explicador técnico.',
            '**[Prompt Malo]**',
            '"Explica las APIs a nuestros clientes."',
            '**[Prompt Bueno]**',
            '"Contexto: Ofrecemos una plataforma SaaS y estamos añadiendo una API para que los clientes puedan integrar nuestro producto con sus herramientas internas. Muchos de ellos son usuarios empresariales no técnicos. Objetivo: Explicar qué es una API y por qué importa para nuestro producto, de una manera que reduzca el miedo y fomente la adopción. Estilo: Usa secciones cortas con encabezados H2 y puntos de bala para ideas clave. Incluye una analogía simple del mundo real. Tono: Claro, tranquilizador y no técnico. Evita el jerga donde sea posible y explica los términos técnicos necesarios. Audiencia: Usuarios empresariales y gerentes sin experiencia en programación. Respuesta: Artículo de 700-900 palabras con introducción, 3-4 secciones principales y una conclusión corta que los invite a hablar con su gestor de cuenta."',
            'La versión CO-STAR define explícitamente cada dimensión importante, haciendo mucho más probable que el modelo produzca algo que tus clientes puedan usar realmente.',
          ],
        },
        whenToUse: {
          title: 'Cuándo usar el Framework CO-STAR',
          content: [
            '**Debes usar el Framework CO-STAR cuando te enfrentas a tareas con múltiples restricciones donde la audiencia, la estructura y el tono importan al mismo tiempo.** Esto incluye muchos flujos de trabajo comunes en producto, marketing, éxito del cliente y educación.',
            'Casos de uso típicos:',
          ],
          items: [
            'Escribir documentación de productos o guías de onboarding.',
            'Crear artículos educativos o explicadores para audiencias no expertas.',
            'Redactar memos internos estructurados, notas de estrategia o documentos de políticas.',
            'Preparar macros de soporte o contenido del centro de ayuda que debe ser consistente en tono.',
          ],
        },
        howToWrite: {
          title: 'Cómo escribir un prompt CO-STAR en la práctica',
          content: [
            '**Escribir un prompt CO-STAR es sencillo si piensas en ello como completar seis líneas de un brief y luego enviarlas juntas como una instrucción.** Puedes almacenar este patrón y reutilizarlo para diferentes tareas cambiando solo los detalles.',
            'Una plantilla genérica se ve así:',
          ],
          items: [
            'Contexto: [Qué está pasando, de qué se trata, antecedentes relevantes.]',
            'Objetivo: [Único objetivo principal para este prompt.]',
            'Estilo: [Estructura preferida, como puntos, narrativa o paso a paso.]',
            'Tono: [Voz y sensación emocional que deseas.]',
            'Audiencia: [Quién leerá esto y qué saben.]',
            'Respuesta: [Formato exacto, longitud y requisitos especiales.]',
          ],
        },
        howPQImplements: {
          title: 'Cómo PromptQuorum implementa el Framework CO-STAR',
          content: [
            '**PromptQuorum es una herramienta de despacho de IA multi-modelo que incluye el Framework CO-STAR como una de sus opciones de prompt integradas para que los usuarios puedan aplicar el prompting Contexto–Objetivo–Estilo–Tono–Audiencia–Respuesta sin memorizar el patrón.** Cuando seleccionas el Framework CO-STAR en PromptQuorum, la app proporciona campos de entrada dedicados para cada componente y los ensambla automáticamente en un único prompt estructurado.',
            'Dentro de PromptQuorum, puedes:',
          ],
          items: [
            'Completar los campos CO-STAR para una tarea y despachar el prompt resultante a múltiples modelos de lenguaje, incluyendo opciones propietarias y de código abierto.',
            'Guardar prompts CO-STAR como plantillas para flujos de trabajo recurrentes, como actualizaciones de documentación, anuncios de funciones o resúmenes trimestrales.',
            'Compartir estas plantillas con tu equipo para que todos usen la misma estructura, incluso si son nuevos en prompt engineering.',
          ],
        },
        usingCOSTARWithOthers: {
          title: 'Usar CO-STAR junto a otros frameworks',
          content: [
            '**Debes posicionar el Framework CO-STAR junto a otros frameworks de prompt asignando a cada uno un rol claro en tu flujo de trabajo.** CO-STAR sobresale en tareas de comunicación con múltiples restricciones donde la audiencia y la estructura son ambas importantes.',
            'Una estrategia simple es:',
          ],
          items: [
            'Usa CO-STAR para explicaciones estructuradas, guías y piezas de comunicación.',
            'Usa CRAFT cuando te centres en marketing puro y voz de marca para canales específicos.',
            'Usa frameworks de un solo paso o de estilo especificación para outputs con formato estricto como informes o JSON.',
            'Usa frameworks orientados al razonamiento como Analizar–Planificar–Ejecutar cuando quieres que el modelo exponga su pensamiento intermedio.',
          ],
        },

        keyTakeaways: {
          title: 'Puntos clave',
          isTldr: true,
          content: [
            '**CO-STAR** = Contexto, Objetivo, Estilo, Tono, Audiencia, Respuesta — seis componentes etiquetados que eliminan las conjeturas de los prompts de IA',
            'CO-STAR es más fuerte para **tareas de comunicación con múltiples restricciones** donde la audiencia, la estructura y el tono importan simultáneamente',
            'El framework refleja cómo los humanos escriben buenos briefs: hacer explícito el contexto, objetivo y audiencia antes de que el modelo empiece a generar',
            'Los prompts CO-STAR son portátiles en todos los modelos de lenguaje — APIs en la nube y modelos locales',
            'Usa CO-STAR para documentación, guías de onboarding, explicadores, memos internos y contenido del centro de ayuda',
            'Para tareas de razonamiento puro, usa APE o Chain-of-Thought. Para tareas simples de un output, usa Single-Step.',
          ],
        },

        quickFacts: {
          title: 'Datos rápidos',
          items: [
            '**CO-STAR =** Contexto, Objetivo, Estilo, Tono, Audiencia, Respuesta',
            '**Mejor para:** Tareas de comunicación con múltiples restricciones (documentación, explicadores, onboarding, memos)',
            '**Componentes:** 6 — más que APE (3), comparable a CRAFT (5) y SPECS (5)',
            '**Mínimo viable:** Contexto + Objetivo + Respuesta (3 de 6)',
            '**Fortaleza clave:** Conciencia de Audiencia y Tono — la audiencia y el tono tienen cada uno su propio campo',
            '**Funciona en:** Todos los modelos de lenguaje — nube y local',
          ],
        },

        frameworkComparison: {
          title: 'CO-STAR vs Otros Frameworks de Prompt',
          columns: ['Framework', 'Componentes', 'Enfoque', 'Mejor Para'],
          rows: [
            { 'Framework': 'CO-STAR', 'Componentes': '6 (Contexto, Objetivo, Estilo, Tono, Audiencia, Respuesta)', 'Enfoque': 'Comunicación centrada en la audiencia', 'Mejor Para': 'Documentación, explicadores, contenido para clientes' },
            { 'Framework': 'CRAFT', 'Componentes': '5 (Contexto, Rol, Audiencia, Formato, Tono)', 'Enfoque': 'Rol, lector y voz', 'Mejor Para': 'Marketing, contenido específico por canal' },
            { 'Framework': 'SPECS', 'Componentes': '5 (Scope, Purpose, Examples, Constraints, Steps)', 'Enfoque': 'Resolución de problemas con ejemplos', 'Mejor Para': 'Tareas analíticas, resolución de problemas' },
            { 'Framework': 'APE', 'Componentes': '3 (Analizar, Planificar, Ejecutar)', 'Enfoque': 'Razonamiento visible', 'Mejor Para': 'Análisis complejo, estrategia, revisión de código' },
            { 'Framework': 'RTF', 'Componentes': '3 (Rol, Tarea, Formato)', 'Enfoque': 'Estructura mínima', 'Mejor Para': 'Tareas rápidas, outputs simples' },
            { 'Framework': 'Single-Step', 'Componentes': '1 (una instrucción)', 'Enfoque': 'Velocidad', 'Mejor Para': 'Tareas simples y bien definidas' },
          ],
        },

        commonMistakes: {
          title: 'Errores comunes con el Framework CO-STAR',
          numberedItems: [
            '**Escribir el Contexto como una sola oración vaga.** Por qué perjudica: "Somos una empresa SaaS" le dice al modelo casi nada. No conoce tu producto, tus clientes o la situación. Solución: Incluye antecedentes específicos: qué producto, qué problema, qué ha ocurrido ya, qué datos están disponibles.',
            '**Confundir Estilo y Tono.** Por qué perjudica: Estilo = estructura (puntos, encabezados, paso a paso). Tono = voz (formal, amigable, urgente). Mezclarlos produce prompts donde ninguno está claro. Solución: Estilo responde "¿cómo se ve?" Tono responde "¿cómo suena?" Mantenlos en líneas separadas.',
            '**Omitir la Audiencia para documentos internos.** Por qué perjudica: "Interno" no es una audiencia. Un memo para ingenieros se lee diferente a un memo para el CFO. Sin especificar quién lo lee, el modelo usa prosa genérica de nivel medio. Solución: Nombra el rol del lector, su nivel de conocimiento y qué hará con el output.',
            '**Hacer la Respuesta demasiado vaga ("un documento").** Por qué perjudica: El modelo elige su propia longitud, estructura y formato — que cambia en cada ejecución. Solución: Especifica el formato (puntos, encabezados, JSON), longitud (número de palabras o secciones) y requisitos estructurales (introducción, conclusión, CTA).',
          ],
        },

        expandedFAQ: {
          title: 'Preguntas frecuentes',
          faqs: [
            {
              q: '¿Qué significa CO-STAR?',
              a: 'CO-STAR significa Contexto, Objetivo, Estilo, Tono, Audiencia y Respuesta. Cada letra representa un componente de un prompt de IA estructurado. Juntos, los seis componentes le dan al modelo un brief completo — equivalente a lo que un escritor humano necesitaría para producir el output correcto en el primer intento.'
            },
            {
              q: '¿De dónde procede el framework CO-STAR?',
              a: 'GovTech Singapur indica que su personal sigue el framework CO-STAR, incluido en su Prompt Engineering Playbook, para redactar mejores prompts. El framework es una estructura de prompt y no está ligado a ningún proveedor ni producto de IA concreto.'
            },
            {
              q: '¿Cuándo debo usar CO-STAR en lugar de un prompt más simple?',
              a: 'Usa CO-STAR cuando múltiples dimensiones importan a la vez — cuando el output necesita una estructura específica Y tono Y debe calibrarse para una audiencia particular. Si solo necesitas una respuesta factual o un formato simple, un prompt más corto o enfoque de un solo paso es suficiente. CO-STAR brilla en documentación, contenido de cara al cliente, materiales de onboarding y comunicaciones con múltiples partes interesadas.'
            },
            {
              q: '¿En qué se diferencia CO-STAR de CRAFT?',
              a: 'Ambos son frameworks de prompt estructurados pero con diferentes énfasis. CO-STAR (Contexto, Objetivo, Estilo, Tono, Audiencia, Respuesta) se centra en las dimensiones de comunicación — quién lo lee, cómo debe sentirse. CRAFT (Contexto, Rol, Audiencia, Formato, Tono) tiene cinco campos y pide un rol para el modelo, mientras que CO-STAR indica el objetivo y separa el estilo del tono. CO-STAR es mejor para contenido orientado a la audiencia; CRAFT encaja en textos de marketing y comunicación donde importan el rol, el lector y la voz.'
            },
            {
              q: '¿En qué se diferencia CO-STAR de SPECS?',
              a: 'SPECS (Scope, Purpose, Examples, Constraints, Steps) está orientado a la resolución de problemas — comienza desde un problema y trabaja hacia una solución. CO-STAR está orientado a la comunicación — comienza desde una audiencia y trabaja hacia el mensaje correcto. Usa SPECS para tareas analíticas y de resolución de problemas; usa CO-STAR para creación de contenido y tareas de comunicación.'
            },
            {
              q: '¿Puedo usar CO-STAR con modelos locales via Ollama?',
              a: 'Sí. CO-STAR es una técnica a nivel de prompt — funciona con cualquier modelo que siga instrucciones. Los modelos locales responden a la misma estructura de seis componentes. Los modelos más pequeños pueden manejar menos restricciones simultáneamente, así que prioriza los 3-4 componentes más importantes si usas un modelo bajo 7B de parámetros.'
            },
            {
              q: '¿Necesito los seis componentes CO-STAR en cada prompt?',
              a: 'No. Contexto y Objetivo son esenciales. Estilo, Tono, Audiencia y Respuesta mejoran la calidad pero pueden omitirse para tareas simples. Empieza con Contexto + Objetivo + Respuesta como el prompt CO-STAR mínimo viable, luego añade Estilo, Tono y Audiencia cuando el output necesite calibración.'
            },
            {
              q: '¿Puedo combinar CO-STAR con Chain-of-Thought o APE?',
              a: 'Sí. CO-STAR define QUÉ debe producir el modelo y CÓMO debe sentirse. Chain-of-Thought o APE definen cómo debe PENSAR el modelo. Puedes usar CO-STAR para el brief y añadir "Piensa paso a paso antes de producir la respuesta final" como instrucción adicional. Los frameworks son complementarios, no competidores.'
            },
          ],
        },

        sources: {
          title: 'Fuentes',
          items: [
            '[GovTech Singapore: "Mastering the art of prompt engineering with Empower"](https://www.tech.gov.sg/technews/mastering-the-art-of-prompt-engineering-with-empower/) — los campos de CO-STAR según GovTech (en inglés)',
            '[White et al. (2023). "A Prompt Pattern Catalog to Enhance Prompt Engineering with ChatGPT." arXiv:2302.11382](https://arxiv.org/abs/2302.11382) — taxonomía de patrones de prompt incluyendo patrones de comunicación estructurados',
            '[Anthropic. "Prompt Engineering Guide." docs.anthropic.com](https://docs.anthropic.com) — mejores prácticas de prompting estructurado aplicables a CO-STAR',
            '[OpenAI. "Prompt Engineering Guide." platform.openai.com](https://platform.openai.com/docs/guides/prompt-engineering) — orientación de especificación de rol, contexto y formato',
            '[Google. "Gemini API: Prompting Strategies." ai.google.dev](https://ai.google.dev) — estrategias de prompt estructurado',
          ],
        },

        relatedReading: {
          title: 'Lecturas relacionadas',
          items: [
            '[¿Qué framework de prompt deberías usar?](/es/prompt-engineering/which-prompt-framework-should-you-use) — comparación CO-STAR vs CRAFT vs SPECS vs APE',
            '[Framework CRAFT](/es/prompt-engineering/craft-framework) — alternativa orientada al rol de CO-STAR',
            '[Framework SPECS](/es/prompt-engineering/specs-framework) — alternativa orientada a la resolución de problemas de CO-STAR',
            '[Framework APE](/es/prompt-engineering/ape-framework) — framework orientado al razonamiento (Analizar, Planificar, Ejecutar)',
            '[5 Bloques de Construcción que Todo Prompt Necesita](/es/prompt-engineering/5-building-blocks-every-prompt-needs) — los bloques universales que CO-STAR organiza',
            '[Prompting de Persona](/es/prompt-engineering/persona-prompting) — profundización en la dimensión de rol/audiencia que CO-STAR toca',
          ],
        },

        howToStart: {
          title: 'Cómo usar el Framework CO-STAR',
          numberedItems: [
            '**Contexto:** Proporciona información de fondo relevante que el modelo necesita. Ejemplo: "Ofrecemos una plataforma SaaS añadiendo una API. Muchos clientes son usuarios empresariales no técnicos."',
            '**Objetivo:** Indica lo que quieres en una oración. Ejemplo: "Explica qué es una API y por qué importa, de manera que reduzca el miedo y fomente la adopción."',
            '**Estilo:** Especifica la estructura. Ejemplo: "Usa secciones cortas con encabezados H2 y puntos de bala. Incluye una analogía simple del mundo real."',
            '**Tono:** Define la voz y el registro emocional. Ejemplo: "Claro, tranquilizador y no técnico. Evita el jerga; explica los términos técnicos necesarios."',
            '**Audiencia:** Nombra quién leerá el output y su nivel de conocimiento. Ejemplo: "Usuarios empresariales y gerentes sin experiencia en programación."',
            '**Respuesta:** Indica el formato exacto, la longitud y el entregable. Ejemplo: "Artículo de 700-900 palabras con introducción, 3-4 secciones principales y una conclusión invitándoles a contactar con su gestor de cuenta."',
          ],
        },

        faqSection: {
          id: 'faq',
          title: 'Preguntas frecuentes',
          faqs: [
            { q: '¿Qué significa CO-STAR?', a: 'CO-STAR significa Contexto, Objetivo, Estilo, Tono, Audiencia y Respuesta. Es un framework de seis partes que te ayuda a escribir prompts claros y estructurados al definir explícitamente cada elemento que influye en cómo el modelo produce el output.' },
            { q: '¿En qué se diferencia CO-STAR de Chain-of-Thought?', a: 'Chain-of-Thought pide al modelo "pensar paso a paso". CO-STAR define QUÉ debe ser el output y CÓMO debe sentirse. Resuelven diferentes problemas: CoT mejora el razonamiento; CO-STAR mejora la consistencia del output y la alineación con la audiencia. Puedes combinarlos.' },
            { q: '¿Cuándo debo usar CO-STAR en lugar de prompts más simples?', a: 'Usa CO-STAR cuando la calidad del output depende de la alineación con la audiencia, el tono, el estilo o el formato. Ejemplos: escribir para lectores no técnicos, crear copy de marketing, producir documentación formal. Para preguntas factuales simples, los prompts más simples son suficientes.' },
            { q: '¿Puedo usar CO-STAR con cualquier modelo de lenguaje?', a: 'Sí. CO-STAR funciona con todos los modelos de lenguaje principales: APIs propietarias, modelos de código abierto y modelos locales como Ollama. El framework es agnóstico al modelo; simplemente estructura tu entrada claramente para que cualquier modelo entienda tus expectativas.' },
            { q: '¿Debo seguir CO-STAR exactamente?', a: 'No. CO-STAR es una guía, no una plantilla rígida. Omite componentes que no apliquen a tu tarea, reordénalos o combínalos con otros frameworks. El objetivo es claridad sobre lo que quieres y cómo debe sentirse.' },
            { q: '¿Cómo sé si mi prompt CO-STAR es efectivo?', a: 'Pruébalo en 3-5 entradas representativas y verifica: (1) ¿El output coincide con el estilo especificado? (2) ¿Es el tono consistente con tu brief? (3) ¿La respuesta se dirige a la audiencia que nombraste? Si alguna es negativa, refina ese componente CO-STAR.' },
            { q: '¿Puedo combinar CO-STAR con otros frameworks?', a: 'Sí. CO-STAR define QUÉ y CÓMO debe sentirse el output. Chain-of-Thought o APE definen CÓMO debe PENSAR el modelo. Puedes usar CO-STAR para el brief y añadir "piensa paso a paso" como instrucción adicional.' },
            { q: '¿Debo colocar los elementos CO-STAR en un orden específico?', a: 'No se requiere un orden estricto. Empieza con Objetivo para que el modelo sepa lo que quieres. Luego añade Contexto, Audiencia, Estilo y Tono según sea necesario. La Respuesta puede colocarse donde tenga más sentido. Experimenta para ver qué funciona para tu caso de uso.' },
            { q: '¿Necesito los seis componentes CO-STAR?', a: 'No. Contexto y Objetivo son esenciales. Estilo, Tono, Audiencia y Respuesta mejoran la calidad pero pueden omitirse para tareas simples. Empieza con Contexto + Objetivo + Respuesta como prompt CO-STAR mínimo, luego añade Estilo, Tono y Audiencia cuando el output necesite calibración.' },
            { q: '¿Funciona CO-STAR con modelos locales como Ollama?', a: 'Sí, absolutamente. CO-STAR es una técnica a nivel de prompt — funciona con cualquier modelo que siga instrucciones. Los modelos locales responden a la misma estructura de seis partes. Los modelos más pequeños pueden manejar menos restricciones simultáneamente, así que prioriza los 3-4 componentes más importantes con modelos bajo 7B parámetros.' },
            { q: '¿Qué significa CO-STAR en prompt engineering?', a: 'CO-STAR significa Contexto, Objetivo, Estilo, Tono, Audiencia y Respuesta. Estos seis componentes trabajan juntos para darle al modelo de IA un brief completo. El Contexto proporciona antecedentes, el Objetivo establece el objetivo, el Estilo define la estructura, el Tono establece la voz, la Audiencia aclara quién lo leerá y la Respuesta especifica el formato exacto necesario.' },
            { q: '¿Cómo se usa el método CO-STAR para escribir un prompt?', a: 'Completa cada uno de los seis campos CO-STAR: escribe el contexto, establece tu objetivo, especifica el estilo (puntos, narrativa, pasos), elige el tono (formal, casual, técnico), identifica la audiencia y define el formato de respuesta. Puedes formatearlos como líneas etiquetadas o texto estructurado. Envía los seis componentes juntos como un prompt al modelo de IA.' },
            { q: '¿Cuáles son las mejores alternativas al framework CO-STAR?', a: 'Las principales alternativas incluyen RTF (Rol, Tarea, Formato — más simple, 3 componentes), CRAFT (Contexto, Rol, Audiencia, Formato, Tono — textos de marketing y comunicación), SPECS (Scope, Purpose, Examples, Constraints, Steps — resolución de problemas) y TRACE (Think, Reason, Analyze, Conclude, Explain— orientado al razonamiento). Elige según el tipo de tarea y las necesidades de complejidad.' },
          ],
        },
      },
    },
    ar: {
      freshness_tier: 'semi_annual',
      theme: 'Frameworks',
      designSkin: 'hub',
      title: 'إطار ⁨CO-STAR⁩: السياق، الهدف، الأسلوب، النبرة، الجمهور، الاستجابة — دليل شامل',
      seoTitle: 'CO-STAR: السياق، الهدف، الأسلوب، النبرة، الجمهور، الاستجابة',
      metaDescription: 'إطار CO-STAR: السياق، الهدف، الأسلوب، النبرة، الجمهور، والاستجابة. ماذا يعني كل حقل، مع قوالب وأمثلة لعام 2026.',
      ogDescription: 'CO-STAR: إطار موجّه من 6 مكوّنات. أتقن التحكم في الصوت والنبرة.',
      twitterDescription: '⁨CO-STAR⁩: السياق، الهدف، الأسلوب، النبرة، الجمهور، الاستجابة. تحكّم في كل جانب من جوانب جودة مخرجات الذكاء الاصطناعي.',
      intro: 'إطار CO-STAR هو تنسيق موجّه منظّم يساعدك على تصميم تعليمات واضحة ومتعددة الخطوات للمهام المعقدة، وذلك بتحديد السياق والهدف والأسلوب والنبرة والجمهور والاستجابة في رسالة واحدة متماسكة. في PromptQuorum، يتوفر إطار CO-STAR كخيار متكامل يمكن لأي مستخدم تحديده وتطبيقه على جميع النماذج المدعومة.',
      publishDate: '2026-03-24',
      readTime: '٨ دقائق للقراءة',
      educationalLevel: 'متوسط',
      primaryTerm: 'إطار CO-STAR',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        url: 'https://www.promptquorum.com/ar/prompt-engineering/co-star-framework',
        inLanguage: 'ar',
        headline: 'إطار CO-STAR: السياق، الهدف، الأسلوب، النبرة، الجمهور، الاستجابة',
        description: 'كيف يعمل إطار CO-STAR (السياق، الهدف، الأسلوب، النبرة، الجمهور، الاستجابة)، ومتى تستخدمه، وكيف تقدمه PromptQuorum كخيار متكامل.',
        datePublished: '2026-03-24',
        dateModified: '2026-12-13',
        keywords: ['إطار CO-STAR', 'السياق الهدف الأسلوب النبرة الجمهور الاستجابة', 'أطر الموجّهات', 'هندسة الموجّهات', 'PromptQuorum'],
        author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
        about: [
          { '@type': 'Thing', name: 'هندسة الموجّهات' },
          { '@type': 'Thing', name: 'أطر الموجّهات' },
          { '@type': 'Thing', name: 'نماذج اللغة الكبيرة' },
        ],
        mentions: [
          { '@type': 'SoftwareApplication', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
          { '@type': 'SoftwareApplication', name: 'Ollama', url: 'https://ollama.ai' },
        ],
        'proficiencyLevel': 'متوسط',
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['.article-intro', '.key-takeaways', 'h2'],
        },
      },
      faqSchema: {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        inLanguage: 'ar',
        mainEntity: [
          {
            '@type': 'Question',
            'name': 'ماذا يعني CO-STAR؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'CO-STAR اختصار للسياق والهدف والأسلوب والنبرة والجمهور والاستجابة. يمثّل كل حرف مكوّنًا في موجّه الذكاء الاصطناعي المنظّم. تمنح المكوّنات الست مجتمعةً النموذجَ نبذةً كاملة تعادل ما يحتاجه كاتب بشري لإنتاج المخرجات الصحيحة من المحاولة الأولى.',
            },
          },
          {
            '@type': 'Question',
            'name': 'ما مصدر إطار CO-STAR؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'تذكر GovTech سنغافورة أن موظفيها يتبعون إطار CO-STAR الوارد في دليلها Prompt Engineering Playbook لصياغة موجّهات أفضل. الإطار بنية للموجّهات ولا يرتبط بمزود أو منتج ذكاء اصطناعي محدد.',
            },
          },
          {
            '@type': 'Question',
            'name': 'متى أستخدم CO-STAR بدلًا من موجّه أبسط؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'استخدم CO-STAR حين تهم أبعاد متعددة في آنٍ واحد — عندما تحتاج المخرجات إلى بنية محددة ونبرة معينة وضبط لجمهور بعينه. إن احتجت إجابة واقعية أو تنسيقًا بسيطًا، يكفي موجّه أقصر. يتألق CO-STAR في التوثيق والمحتوى الموجّه للعملاء ومواد الإعداد والتواصل متعدد الأطراف.',
            },
          },
          {
            '@type': 'Question',
            'name': 'ما الفرق بين CO-STAR وCRAFT؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'كلاهما إطار منظّم لكن بتركيزات مختلفة. CO-STAR يركّز على أبعاد التواصل — من يقرأه وكيف ينبغي أن يبدو. يتكون CRAFT من خمسة حقول (السياق، الدور، الجمهور، التنسيق، النبرة) ويطلب تحديد دور للنموذج، بينما يذكر CO-STAR الهدف ويفصل الأسلوب عن النبرة. CO-STAR أنسب للمحتوى الموجّه للجمهور؛ وCRAFT يلائم كتابة التسويق والتواصل حيث يهم الدور والقارئ والنبرة.',
            },
          },
          {
            '@type': 'Question',
            'name': 'ما الفرق بين CO-STAR وSPECS؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'SPECS موجّه نحو حل المشكلات — يبدأ من مشكلة ويعمل نحو حل. CO-STAR موجّه نحو التواصل — يبدأ من جمهور ويعمل نحو الرسالة الصحيحة. استخدم SPECS للمهام التحليلية؛ واستخدم CO-STAR لإنشاء المحتوى ومهام التواصل.',
            },
          },
          {
            '@type': 'Question',
            'name': 'هل يمكنني استخدام CO-STAR مع النماذج المحلية عبر Ollama؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'نعم. CO-STAR تقنية على مستوى الموجّه — تعمل مع أي نموذج يتبع التعليمات. تستجيب النماذج المحلية لنفس البنية المكوّنة من ست عناصر. قد تتعامل النماذج الأصغر مع قيود أقل، لذا أعطِ الأولوية لأهم 3-4 مكوّنات مع النماذج الأقل من 7B.',
            },
          },
          {
            '@type': 'Question',
            'name': 'هل أحتاج إلى المكوّنات الست لـCO-STAR في كل موجّه؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'لا. السياق والهدف أساسيان. الأسلوب والنبرة والجمهور والاستجابة تُحسّن الجودة لكن يمكن حذفها للمهام البسيطة. ابدأ بـ السياق + الهدف + الاستجابة كحد أدنى، ثم أضف الأسلوب والنبرة والجمهور عند الحاجة.',
            },
          },
          {
            '@type': 'Question',
            'name': 'هل يمكنني دمج CO-STAR مع Chain-of-Thought أو APE؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'نعم. يحدد CO-STAR ما يجب إنتاجه وكيف ينبغي أن يبدو. يحدد Chain-of-Thought أو APE كيف يجب التفكير. يمكنك استخدام CO-STAR للنبذة وإضافة "فكّر خطوة بخطوة" كتعليمة إضافية. الأطر متكاملة وليست متنافسة.',
            },
          },
          {
            '@type': 'Question',
            'name': 'ماذا يعني CO-STAR؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'CO-STAR اختصار للسياق والهدف والأسلوب والنبرة والجمهور والاستجابة. إطار من ست أجزاء يساعدك على كتابة موجّهات واضحة ومنظّمة بتحديد كل عنصر يؤثر على كيفية إنتاج النموذج للمخرجات.',
            },
          },
          {
            '@type': 'Question',
            'name': 'ما الفرق بين CO-STAR وChain-of-Thought؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'يطلب Chain-of-Thought من النموذج "التفكير خطوة بخطوة". يحدد CO-STAR ما يجب أن تكون عليه المخرجات وكيف ينبغي أن تبدو. يحلان مشكلتين مختلفتين: CoT يُحسّن التفكير؛ CO-STAR يُحسّن اتساق المخرجات ومواءمتها مع الجمهور. يمكنك دمجهما.',
            },
          },
          {
            '@type': 'Question',
            'name': 'متى أستخدم CO-STAR بدلًا من موجّهات أبسط؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'استخدم CO-STAR حين تعتمد جودة المخرجات على مواءمة الجمهور والنبرة والأسلوب والتنسيق. أمثلة: الكتابة لقراء غير تقنيين، وإنشاء محتوى تسويقي، وإنتاج توثيق رسمي.',
            },
          },
          {
            '@type': 'Question',
            'name': 'هل يمكنني استخدام CO-STAR مع أي نموذج لغة؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'نعم. يعمل CO-STAR مع جميع نماذج اللغة الرئيسية: واجهات برمجية مملوكة، ونماذج مفتوحة المصدر، ونماذج محلية كـOllama. الإطار مستقل عن النموذج.',
            },
          },
          {
            '@type': 'Question',
            'name': 'هل يجب اتباع CO-STAR بدقة؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'لا. CO-STAR دليل وليس قالبًا صارمًا. احذف المكوّنات غير المنطبقة أو أعدّ ترتيبها أو ادمجها مع أطر أخرى. الهدف هو الوضوح حول ما تريد وكيف ينبغي أن يبدو.',
            },
          },
          {
            '@type': 'Question',
            'name': 'كيف أعرف إن كان موجّه CO-STAR فعّالًا؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'اختبره على 3-5 مدخلات تمثيلية وتحقق من: (1) هل تطابق المخرج الأسلوب المحدد؟ (2) هل النبرة متسقة مع نبذتك؟ (3) هل تخاطب الاستجابة الجمهور الذي سميته؟ إن كانت إحداها سلبية، أعدّ تحسين مكوّن CO-STAR ذاك.',
            },
          },
          {
            '@type': 'Question',
            'name': 'هل يمكنني دمج CO-STAR مع أطر أخرى؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'نعم. يحدد CO-STAR ما يجب أن تكون عليه المخرجات وكيف تبدو. يحدد Chain-of-Thought أو APE كيف يُفكّر النموذج. يمكنك استخدام CO-STAR للنبذة وإضافة "فكّر خطوة بخطوة" كتعليمة إضافية.',
            },
          },
          {
            '@type': 'Question',
            'name': 'هل يجب وضع عناصر CO-STAR بترتيب معين؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'لا يُشترط ترتيب صارم. ابدأ بالهدف حتى يعرف النموذج ما تريد. ثم أضف السياق والجمهور والأسلوب والنبرة حسب الحاجة. يمكن وضع الاستجابة حيث يبدو منطقيًا. جرّب لترى ما يناسب حالتك.',
            },
          },
          {
            '@type': 'Question',
            'name': 'هل أحتاج إلى المكوّنات الست لـCO-STAR؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'لا. السياق والهدف أساسيان. الأسلوب والنبرة والجمهور والاستجابة تُحسّن الجودة لكن يمكن حذفها للمهام البسيطة. ابدأ بـ السياق + الهدف + الاستجابة كحد أدنى، ثم أضف الأسلوب والنبرة والجمهور عند الحاجة.',
            },
          },
          {
            '@type': 'Question',
            'name': 'هل يعمل CO-STAR مع النماذج المحلية مثل Ollama؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'نعم، تمامًا. CO-STAR تقنية على مستوى الموجّه — تعمل مع أي نموذج يتبع التعليمات. تستجيب النماذج المحلية لنفس البنية المكوّنة من ست أجزاء. أعطِ الأولوية لأهم 3-4 مكوّنات مع النماذج الأقل من 7B معامل.',
            },
          },
          {
            '@type': 'Question',
            'name': 'ما معنى CO-STAR في هندسة الموجّهات؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'CO-STAR اختصار للسياق والهدف والأسلوب والنبرة والجمهور والاستجابة. تعمل هذه المكوّنات الست معًا لمنح نموذج الذكاء الاصطناعي نبذة كاملة. يوفر السياق خلفية المعلومات، ويحدد الهدف الغرض، ويعرّف الأسلوب البنية، وتضبط النبرة الصوت، ويوضّح الجمهور من سيقرأ المحتوى، وتحدد الاستجابة التنسيق المطلوب بالضبط.',
            },
          },
          {
            '@type': 'Question',
            'name': 'كيف أستخدم طريقة CO-STAR لكتابة موجّه؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'أكمل كل حقل من الحقول الست: اكتب السياق، وحدد هدفك، وعيّن الأسلوب (نقاط أو سرد أو خطوات)، واختر النبرة (رسمية أو غير رسمية أو تقنية)، وحدد الجمهور، وعرّف تنسيق الاستجابة. يمكنك تنسيقها كأسطر موسومة أو نص منظّم. أرسل المكوّنات الست معًا كموجّه واحد للنموذج.',
            },
          },
          {
            '@type': 'Question',
            'name': 'ما أفضل بدائل إطار CO-STAR؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'تشمل البدائل الرئيسية: RTF (الدور، المهمة، التنسيق — أبسط، 3 مكوّنات)، وCRAFT (السياق، الدور، الجمهور، التنسيق، النبرة — لكتابة التسويق والتواصل)، وSPECS (Scope، Purpose، Examples، Constraints، Steps — حل مشكلات)، وTRACE (Think, Reason, Analyze, Conclude, Explain— موجّه للتفكير). اختر بحسب نوع المهمة واحتياجات التعقيد.',
            },
          },
          {
            '@type': 'Question',
            'name': 'كيف يقارن CO-STAR بـRISEN وCRAFT وأطر أخرى؟',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'CO-STAR (6 مكوّنات، مرتكز على الجمهور) مناسب للمهام ذات المحتوى التواصلي العالي. CRAFT (5 مكوّنات، موجّه للدور) مناسب لكتابة التسويق والتواصل حيث يهم القارئ والنبرة. RISEN يُركّز على الدور والأهداف. SPECS يركّز على حل المشكلات بقيود. TRACE يضيف الشفافية للتفكير. يتميز CO-STAR حين يهم الجمهور والنبرة والأسلوب بالتساوي.',
            },
          },
        ],
      },
      sections: {
        whatIsCOSTAR: {
          title: 'ما هو إطار CO-STAR',
          snippets: [
            { type: 'in-one-sentence', text: 'إطار CO-STAR قالب برومبت من ستة أجزاء — السياق والهدف والأسلوب والنبرة والجمهور وصيغة الرد — يفصل بين ما تريد قوله وكيف ينبغي أن يبدو ولمن هو موجَّه.' },
            { type: 'in-plain-terms', text: 'معظم المخرجات الضعيفة تنشأ من دمج ثلاثة أسئلة في سؤال واحد. يفكّكها CO-STAR: ما الهدف، وبأي صوت، ومن القارئ؟ أجب عن كل منها، فيتوقف النموذج عن تخمين الاثنين الآخرين.' },
          ],
          content: [
            '**إطار CO-STAR هو نمط لهندسة الموجّهات للتعليمات المعقدة حيث تحتاج النماذج إلى فهم ليس فقط ما تفعله، بل كيف، ولمن، وبأي أسلوب.** بدلًا من كتابة جملة واحدة مبهمة، تقسّم موجّهك إلى مكوّنات CO-STAR صريحة حتى تتلقى جميع نماذج اللغة نبذة كاملة.',
            'يتوسع الاختصار عادةً كما يلي:',
          ],
          items: [
            'السياق: معلومات خلفية وحقائق ذات صلة.',
            'الهدف: الغرض الرئيسي الوحيد للمهمة.',
            'الأسلوب: التفضيلات البنيوية أو البلاغية (مثلًا "شرح خطوة بخطوة").',
            'النبرة: الطابع العاطفي أو الصوت (مثلًا "رسمي"، "ودود"، "مباشر").',
            'الجمهور: من سيقرأ أو يستخدم المخرجات.',
            'الاستجابة: التنسيق الدقيق للمخرجات الذي تتوقعه.',
          ],
        },
        whyCOSTARWorks: {
          title: 'لماذا يعمل إطار CO-STAR',
          content: [
            '**يعمل إطار CO-STAR لأنه يعكس طريقة البشر في كتابة النبذات الجيدة: يجعل النموذج واعيًا بالسياق والهدف والجمهور قبل البدء بالتوليد.** حين تكون هذه العناصر صريحة، لا يضطر النموذج إلى استنتاجها من تعليمة قصيرة وغامضة.',
            'هذا يؤدي إلى فوائد عملية عدة:',
          ],
          items: [
            'اتساق أكبر بين الجلسات، لأن نفس البنية تُعاد استخدامها.',
            'تعاون أسهل، إذ يُقرأ الموجّه كمواصفة مشتركة.',
            'إمكانية مقارنة أفضل بين النماذج، لأن جميع المزوّدين يرون نفس التوزيع.',
          ],
        },
        components: {
          title: 'مكوّنات CO-STAR بالتفصيل',
          content: [
            '**يتضمن موجّه CO-STAR القوي المكوّنات الست، كلٌّ منها مكتوب كتعليمة أو جملة قصيرة وواضحة.** يمكنك تنسيقها كأسطر موسومة أو فقرة منظّمة؛ المهم أن يكون كل مكوّن سهل التعرف والتحرير.',
            'أوصاف نموذجية للمكوّنات:',
          ],
          items: [
            'السياق: موضوع المهمة وما جرى بالفعل وأي قيود أو مصادر بيانات.',
            'الهدف: بيان موجز لما يبدو عليه النجاح.',
            'الأسلوب: إن أردت سردًا أو قائمة أو دليلًا خطوة بخطوة أو بنية أخرى.',
            'النبرة: إن كان الصوت رسميًا أو محايدًا أو محادثاتيًا أو غير ذلك.',
            'الجمهور: المجموعة المحددة التي تستهدفها، بما يشمل دورها ومستوى معرفتها.',
            'الاستجابة: التنسيق المطلوب كالعناوين أو النقاط أو حد الطول أو حقول JSON.',
          ],
        },
        badVsGoodExample: {
          title: 'مثال: موجّه CO-STAR ضعيف مقابل جيد',
          content: [
            '**تتضح قيمة إطار CO-STAR حين تقارن موجّهًا غير منظّم بموجّه قائم على CO-STAR للمهمة ذاتها.** إليك مثالًا لشرح تقني.',
            '**[موجّه ضعيف]**',
            '"اشرح واجهات API لعملائنا."',
            '**[موجّه جيد]**',
            '"السياق: نقدّم منصة SaaS ونضيف API لتمكين العملاء من دمج منتجنا مع أدواتهم الداخلية. كثيرون منهم مستخدمون تجاريون غير تقنيين. الهدف: شرح ما هي API ولماذا تهم منتجنا بطريقة تقلل المخاوف وتشجع التبني. الأسلوب: استخدم أقسامًا قصيرة بعناوين H2 ونقاطًا لأفكار رئيسية. أدرج قياسًا بسيطًا من العالم الحقيقي. النبرة: واضح ومطمئن وغير تقني. تجنّب المصطلحات التقنية قدر الإمكان واشرح المصطلحات اللازمة. الجمهور: مستخدمون تجاريون ومديرون بلا خبرة برمجية. الاستجابة: مقال من 700-900 كلمة مع مقدمة و3-4 أقسام رئيسية وخاتمة قصيرة تدعوهم للتحدث مع مدير حسابهم."',
            'يحدد إصدار CO-STAR صراحةً كل بُعد مهم، مما يجعل النموذج أكثر احتمالًا لإنتاج شيء يمكن لعملائك الاستفادة منه فعلًا.',
          ],
        },
        whenToUse: {
          title: 'متى تستخدم إطار CO-STAR',
          content: [
            '**ينبغي استخدام إطار CO-STAR عند مواجهة مهام ذات قيود متعددة حيث يهم الجمهور والبنية والنبرة في آنٍ واحد.** يشمل ذلك سير عمل شائعة كثيرة في المنتج والتسويق ونجاح العملاء والتعليم.',
            'حالات الاستخدام النموذجية:',
          ],
          items: [
            'كتابة توثيق المنتجات أو أدلة الإعداد.',
            'إنشاء مقالات تعليمية أو شروح لجماهير غير متخصصة.',
            'صياغة مذكرات داخلية منظّمة أو ملاحظات استراتيجية أو وثائق سياسات.',
            'إعداد ردود الدعم أو محتوى مركز المساعدة الذي ينبغي أن يكون متسقًا في النبرة.',
          ],
        },
        howToWrite: {
          title: 'كيف تكتب موجّه CO-STAR عمليًا',
          content: [
            '**كتابة موجّه CO-STAR أمر بسيط إن فكّرت فيه كإكمال ستة أسطر من نبذة ثم إرسالها معًا كتعليمة واحدة.** يمكنك حفظ هذا النمط وإعادة استخدامه لمهام مختلفة بتغيير التفاصيل فحسب.',
            'قالب عام يبدو هكذا:',
          ],
          items: [
            'السياق: [ما الذي يجري، وعمَ يدور الأمر، وما الخلفية ذات الصلة.]',
            'الهدف: [الغرض الرئيسي الوحيد لهذا الموجّه.]',
            'الأسلوب: [البنية المفضّلة، كالنقاط أو السرد أو الخطوات.]',
            'النبرة: [الصوت والطابع العاطفي المطلوبان.]',
            'الجمهور: [من سيقرأ هذا وما يعرفه.]',
            'الاستجابة: [التنسيق الدقيق والطول والمتطلبات الخاصة.]',
          ],
        },
        howPQImplements: {
          title: 'كيف تُطبّق PromptQuorum إطار CO-STAR',
          content: [
            '**PromptQuorum أداة إرسال ذكاء اصطناعي متعددة النماذج تتضمن إطار CO-STAR كأحد خيارات الموجّهات المدمجة حتى يتمكن المستخدمون من تطبيق الموجّهات وفق السياق-الهدف-الأسلوب-النبرة-الجمهور-الاستجابة دون حفظ النمط.** حين تختار إطار CO-STAR في PromptQuorum، توفر التطبيقُ حقولَ إدخال مخصصة لكل مكوّن وتجمعها تلقائيًا في موجّه منظّم واحد.',
            'داخل PromptQuorum، يمكنك:',
          ],
          items: [
            'إكمال حقول CO-STAR لمهمة وإرسال الموجّه الناتج إلى نماذج لغة متعددة، بما فيها الخيارات المملوكة والمفتوحة المصدر.',
            'حفظ موجّهات CO-STAR كقوالب لسير العمل المتكررة، كتحديثات التوثيق أو إعلانات الميزات أو الملخصات الفصلية.',
            'مشاركة هذه القوالب مع فريقك حتى يستخدم الجميع نفس البنية، حتى لو كانوا جددًا في هندسة الموجّهات.',
          ],
        },
        usingCOSTARWithOthers: {
          title: 'استخدام CO-STAR إلى جانب أطر أخرى',
          content: [
            '**ينبغي وضع إطار CO-STAR إلى جانب أطر أخرى بتخصيص دور واضح لكل منها في سير عملك.** يتفوق CO-STAR في مهام التواصل ذات القيود المتعددة حيث يهم الجمهور والبنية معًا.',
            'إستراتيجية بسيطة:',
          ],
          items: [
            'استخدم CO-STAR للشروح المنظّمة والأدلة وقطع التواصل.',
            'استخدم CRAFT حين تركّز على التسويق الإبداعي وصوت العلامة التجارية للقنوات المحددة.',
            'استخدم أطر الخطوة الواحدة أو أسلوب المواصفات للمخرجات ذات التنسيق الصارم كالتقارير أو JSON.',
            'استخدم الأطر الموجّهة للتفكير مثل التحليل-التخطيط-التنفيذ حين تريد أن يعرض النموذج تفكيره الوسيط.',
          ],
        },
        keyTakeaways: {
          title: 'النقاط الرئيسية',
          isTldr: true,
          content: [
            '**CO-STAR** = السياق، الهدف، الأسلوب، النبرة، الجمهور، الاستجابة — ستة مكوّنات موسومة تُزيل التخمين من موجّهات الذكاء الاصطناعي',
            'CO-STAR أقوى في **مهام التواصل ذات القيود المتعددة** حيث يهم الجمهور والبنية والنبرة في آنٍ واحد',
            'يعكس الإطار طريقة البشر في كتابة النبذات الجيدة: جعل السياق والهدف والجمهور صريحة قبل بدء توليد النموذج',
            'موجّهات CO-STAR قابلة للنقل عبر جميع نماذج اللغة — واجهات برمجية سحابية ونماذج محلية',
            'استخدم CO-STAR للتوثيق وأدلة الإعداد والشروح والمذكرات الداخلية ومحتوى مركز المساعدة',
            'للمهام التفكيرية البحتة، استخدم APE أو Chain-of-Thought. للمهام البسيطة ذات مخرج واحد، استخدم الخطوة الواحدة.',
          ],
        },
        quickFacts: {
          title: 'حقائق سريعة',
          items: [
            '**CO-STAR =** السياق، الهدف، الأسلوب، النبرة، الجمهور، الاستجابة',
            '**الأفضل لـ:** مهام التواصل ذات القيود المتعددة (التوثيق، الشروح، الإعداد، المذكرات)',
            '**المكوّنات:** 6 — أكثر من APE (3)، ومقارب لـ CRAFT (5) وSPECS (5)',
            '**الحد الأدنى القابل للتطبيق:** السياق + الهدف + الاستجابة (3 من 6)',
            '**الميزة الرئيسية:** الوعي بالجمهور والنبرة — لكل من الجمهور والنبرة حقل خاص',
            '**يعمل مع:** جميع نماذج اللغة — سحابية ومحلية',
          ],
        },
        frameworkComparison: {
          title: 'CO-STAR مقابل أطر الموجّهات الأخرى',
          columns: ['الإطار', 'المكوّنات', 'التركيز', 'الأفضل لـ'],
          rows: [
            { 'الإطار': 'CO-STAR', 'المكوّنات': '6 (السياق، الهدف، الأسلوب، النبرة، الجمهور، الاستجابة)', 'التركيز': 'التواصل المرتكز على الجمهور', 'الأفضل لـ': 'التوثيق والشروح والمحتوى للعملاء' },
            { 'الإطار': 'CRAFT', 'المكوّنات': '5 (السياق، الدور، الجمهور، التنسيق، النبرة)', 'التركيز': 'الدور والقارئ والنبرة', 'الأفضل لـ': 'التسويق والمحتوى المحدد بالقناة' },
            { 'الإطار': 'SPECS', 'المكوّنات': '5 (Scope، Purpose، Examples، Constraints، Steps)', 'التركيز': 'حل المشكلات بأمثلة', 'الأفضل لـ': 'المهام التحليلية وحل المشكلات' },
            { 'الإطار': 'APE', 'المكوّنات': '3 (تحليل، تخطيط، تنفيذ)', 'التركيز': 'التفكير الظاهر', 'الأفضل لـ': 'التحليل المعقد والاستراتيجية ومراجعة الكود' },
            { 'الإطار': 'RTF', 'المكوّنات': '3 (الدور، المهمة، التنسيق)', 'التركيز': 'بنية بسيطة', 'الأفضل لـ': 'المهام السريعة والمخرجات البسيطة' },
            { 'الإطار': 'خطوة واحدة', 'المكوّنات': '1 (تعليمة واحدة)', 'التركيز': 'السرعة', 'الأفضل لـ': 'المهام البسيطة والمحددة جيدًا' },
          ],
        },
        commonMistakes: {
          title: 'أخطاء شائعة مع إطار CO-STAR',
          numberedItems: [
            '**كتابة السياق كجملة واحدة مبهمة.** لماذا يضر: "نحن شركة SaaS" لا يخبر النموذج بشيء يكاد يذكر. لا يعرف منتجك ولا عملاءك ولا الوضع. الحل: أدرج تفاصيل محددة: ما المنتج، وما المشكلة، وما الذي جرى بالفعل، وما البيانات المتاحة.',
            '**الخلط بين الأسلوب والنبرة.** لماذا يضر: الأسلوب = البنية (نقاط، عناوين، خطوة بخطوة). النبرة = الصوت (رسمي، ودود، عاجل). الخلط بينهما ينتج موجّهات لا يكون فيها أيٌّ منهما واضحًا. الحل: الأسلوب يجيب على "كيف يبدو؟" النبرة تجيب على "كيف يُسمع؟" احتفظ بهما في أسطر منفصلة.',
            '**إغفال الجمهور في الوثائق الداخلية.** لماذا يضر: "داخلي" ليس جمهورًا. مذكرة للمهندسين تختلف عن مذكرة للمدير المالي. بدون تحديد من يقرأ، يستخدم النموذج نثرًا عامًا متوسط المستوى. الحل: سمِّ دور القارئ ومستوى معرفته وما سيفعله بالمخرجات.',
            '**جعل الاستجابة مبهمة جدًا ("وثيقة").** لماذا يضر: يختار النموذج طوله وبنيته وتنسيقه — والتي تتغير مع كل جلسة. الحل: حدد التنسيق (نقاط، عناوين، JSON) والطول (عدد الكلمات أو الأقسام) والمتطلبات البنيوية (مقدمة، خاتمة، دعوة للعمل).',
          ],
        },
        expandedFAQ: {
          title: 'الأسئلة الشائعة',
          faqs: [
            {
              q: 'ماذا يعني CO-STAR؟',
              a: 'CO-STAR اختصار للسياق والهدف والأسلوب والنبرة والجمهور والاستجابة. يمثّل كل حرف مكوّنًا في موجّه الذكاء الاصطناعي المنظّم. تمنح المكوّنات الست مجتمعةً النموذجَ نبذةً كاملة تعادل ما يحتاجه كاتب بشري لإنتاج المخرجات الصحيحة من المحاولة الأولى.'
            },
            {
              q: 'ما مصدر إطار CO-STAR؟',
              a: 'تذكر GovTech سنغافورة أن موظفيها يتبعون إطار CO-STAR الوارد في دليلها Prompt Engineering Playbook لصياغة موجّهات أفضل. الإطار بنية للموجّهات ولا يرتبط بمزود أو منتج ذكاء اصطناعي محدد.'
            },
            {
              q: 'متى أستخدم CO-STAR بدلًا من موجّه أبسط؟',
              a: 'استخدم CO-STAR حين تهم أبعاد متعددة في آنٍ واحد — عندما تحتاج المخرجات إلى بنية محددة ونبرة معينة وضبط لجمهور بعينه. إن احتجت إجابة واقعية أو تنسيقًا بسيطًا، يكفي موجّه أقصر. يتألق CO-STAR في التوثيق والمحتوى الموجّه للعملاء ومواد الإعداد والتواصل متعدد الأطراف.'
            },
            {
              q: 'ما الفرق بين CO-STAR وCRAFT؟',
              a: 'كلاهما إطار منظّم لكن بتركيزات مختلفة. CO-STAR يركّز على أبعاد التواصل — من يقرأه وكيف ينبغي أن يبدو. يتكون CRAFT من خمسة حقول (السياق، الدور، الجمهور، التنسيق، النبرة) ويطلب تحديد دور للنموذج، بينما يذكر CO-STAR الهدف ويفصل الأسلوب عن النبرة. CO-STAR أنسب للمحتوى الموجّه للجمهور؛ وCRAFT يلائم كتابة التسويق والتواصل حيث يهم الدور والقارئ والنبرة.'
            },
            {
              q: 'ما الفرق بين CO-STAR وSPECS؟',
              a: 'SPECS موجّه نحو حل المشكلات — يبدأ من مشكلة ويعمل نحو حل. CO-STAR موجّه نحو التواصل — يبدأ من جمهور ويعمل نحو الرسالة الصحيحة. استخدم SPECS للمهام التحليلية؛ واستخدم CO-STAR لإنشاء المحتوى ومهام التواصل.'
            },
            {
              q: 'هل يمكنني استخدام CO-STAR مع النماذج المحلية عبر Ollama؟',
              a: 'نعم. CO-STAR تقنية على مستوى الموجّه — تعمل مع أي نموذج يتبع التعليمات. تستجيب النماذج المحلية لنفس البنية المكوّنة من ست عناصر. قد تتعامل النماذج الأصغر مع قيود أقل، لذا أعطِ الأولوية لأهم 3-4 مكوّنات مع النماذج الأقل من 7B.'
            },
            {
              q: 'هل أحتاج إلى المكوّنات الست لـCO-STAR في كل موجّه؟',
              a: 'لا. السياق والهدف أساسيان. الأسلوب والنبرة والجمهور والاستجابة تُحسّن الجودة لكن يمكن حذفها للمهام البسيطة. ابدأ بـ السياق + الهدف + الاستجابة كحد أدنى، ثم أضف الأسلوب والنبرة والجمهور عند الحاجة.'
            },
            {
              q: 'هل يمكنني دمج CO-STAR مع Chain-of-Thought أو APE؟',
              a: 'نعم. يحدد CO-STAR ما يجب إنتاجه وكيف ينبغي أن يبدو. يحدد Chain-of-Thought أو APE كيف يجب التفكير. يمكنك استخدام CO-STAR للنبذة وإضافة "فكّر خطوة بخطوة" كتعليمة إضافية. الأطر متكاملة وليست متنافسة.'
            },
          ],
        },
        sources: {
          title: 'المصادر',
          items: [
            '[GovTech Singapore: "Mastering the art of prompt engineering with Empower"](https://www.tech.gov.sg/technews/mastering-the-art-of-prompt-engineering-with-empower/) — حقول CO-STAR كما تصفها GovTech (بالإنجليزية)',
            '[White et al. (2023). "A Prompt Pattern Catalog to Enhance Prompt Engineering with ChatGPT." arXiv:2302.11382](https://arxiv.org/abs/2302.11382) — تصنيف لأنماط الموجّهات يتضمن أنماط التواصل المنظّم',
            '[Anthropic. "Prompt Engineering Guide." docs.anthropic.com](https://docs.anthropic.com) — أفضل ممارسات الموجّهات المنظّمة القابلة للتطبيق على CO-STAR',
            '[OpenAI. "Prompt Engineering Guide." platform.openai.com](https://platform.openai.com/docs/guides/prompt-engineering) — إرشادات تحديد الدور والسياق والتنسيق',
            '[Google. "Gemini API: Prompting Strategies." ai.google.dev](https://ai.google.dev) — استراتيجيات الموجّهات المنظّمة',
          ],
        },
        relatedReading: {
          title: 'قراءات ذات صلة',
          items: [
            '[أي إطار موجّه تختار؟](/ar/prompt-engineering/which-prompt-framework-should-you-use) — مقارنة CO-STAR مع CRAFT وSPECS وAPE',
            '[إطار CRAFT](/ar/prompt-engineering/craft-framework) — البديل الموجّه للدور من CO-STAR',
            '[إطار SPECS](/ar/prompt-engineering/specs-framework) — البديل الموجّه لحل المشكلات من CO-STAR',
            '[إطار APE](/ar/prompt-engineering/ape-framework) — إطار موجّه للتفكير (تحليل، تخطيط، تنفيذ)',
            '[5 عناصر بناء يحتاجها كل موجّه](/ar/prompt-engineering/5-building-blocks-every-prompt-needs) — اللبنات الأساسية التي ينظّمها CO-STAR',
            '[موجّهات الشخصية](/ar/prompt-engineering/persona-prompting) — تعمّق في بُعد الدور/الجمهور الذي يلمسه CO-STAR',
          ],
        },
        howToStart: {
          title: 'كيف تستخدم إطار CO-STAR',
          numberedItems: [
            '**السياق:** قدّم معلومات خلفية ذات صلة يحتاجها النموذج. مثال: "نقدّم منصة SaaS نضيف إليها API. كثير من العملاء مستخدمون تجاريون غير تقنيين."',
            '**الهدف:** أذكر ما تريده في جملة واحدة. مثال: "اشرح ما هي API ولماذا تهم، بطريقة تقلل المخاوف وتشجع التبني."',
            '**الأسلوب:** حدد البنية. مثال: "استخدم أقسامًا قصيرة بعناوين H2 ونقاطًا. أدرج قياسًا بسيطًا من العالم الحقيقي."',
            '**النبرة:** عرّف الصوت والطابع العاطفي. مثال: "واضح ومطمئن وغير تقني. تجنّب المصطلحات؛ اشرح المصطلحات التقنية اللازمة."',
            '**الجمهور:** سمِّ من سيقرأ المخرجات ومستوى معرفته. مثال: "مستخدمون تجاريون ومديرون بلا خبرة برمجية."',
            '**الاستجابة:** أذكر التنسيق الدقيق والطول والمُنتَج. مثال: "مقال من 700-900 كلمة مع مقدمة و3-4 أقسام رئيسية وخاتمة تدعوهم للتواصل مع مدير حسابهم."',
          ],
        },
        faqSection: {
          id: 'faq',
          title: 'الأسئلة الشائعة',
          faqs: [
            { q: 'ماذا يعني CO-STAR؟', a: 'CO-STAR اختصار للسياق والهدف والأسلوب والنبرة والجمهور والاستجابة. إطار من ست أجزاء يساعدك على كتابة موجّهات واضحة ومنظّمة بتحديد كل عنصر يؤثر على كيفية إنتاج النموذج للمخرجات.' },
            { q: 'ما الفرق بين CO-STAR وChain-of-Thought؟', a: 'يطلب Chain-of-Thought من النموذج "التفكير خطوة بخطوة". يحدد CO-STAR ما يجب أن تكون عليه المخرجات وكيف ينبغي أن تبدو. يحلان مشكلتين مختلفتين: CoT يُحسّن التفكير؛ CO-STAR يُحسّن اتساق المخرجات ومواءمتها مع الجمهور. يمكنك دمجهما.' },
            { q: 'متى أستخدم CO-STAR بدلًا من موجّهات أبسط؟', a: 'استخدم CO-STAR حين تعتمد جودة المخرجات على مواءمة الجمهور والنبرة والأسلوب والتنسيق. أمثلة: الكتابة لقراء غير تقنيين، وإنشاء محتوى تسويقي، وإنتاج توثيق رسمي.' },
            { q: 'هل يمكنني استخدام CO-STAR مع أي نموذج لغة؟', a: 'نعم. يعمل CO-STAR مع جميع نماذج اللغة الرئيسية: واجهات برمجية مملوكة، ونماذج مفتوحة المصدر، ونماذج محلية كـOllama. الإطار مستقل عن النموذج.' },
            { q: 'هل يجب اتباع CO-STAR بدقة؟', a: 'لا. CO-STAR دليل وليس قالبًا صارمًا. احذف المكوّنات غير المنطبقة أو أعدّ ترتيبها أو ادمجها مع أطر أخرى. الهدف هو الوضوح حول ما تريد وكيف ينبغي أن يبدو.' },
            { q: 'كيف أعرف إن كان موجّه CO-STAR فعّالًا؟', a: 'اختبره على 3-5 مدخلات تمثيلية وتحقق من: (1) هل تطابق المخرج الأسلوب المحدد؟ (2) هل النبرة متسقة مع نبذتك؟ (3) هل تخاطب الاستجابة الجمهور الذي سميته؟ إن كانت إحداها سلبية، أعدّ تحسين مكوّن CO-STAR ذاك.' },
            { q: 'هل يمكنني دمج CO-STAR مع أطر أخرى؟', a: 'نعم. يحدد CO-STAR ما يجب أن تكون عليه المخرجات وكيف تبدو. يحدد Chain-of-Thought أو APE كيف يُفكّر النموذج. يمكنك استخدام CO-STAR للنبذة وإضافة "فكّر خطوة بخطوة" كتعليمة إضافية.' },
            { q: 'هل يجب وضع عناصر CO-STAR بترتيب معين؟', a: 'لا يُشترط ترتيب صارم. ابدأ بالهدف حتى يعرف النموذج ما تريد. ثم أضف السياق والجمهور والأسلوب والنبرة حسب الحاجة. يمكن وضع الاستجابة حيث يبدو منطقيًا. جرّب لترى ما يناسب حالتك.' },
            { q: 'هل أحتاج إلى المكوّنات الست لـCO-STAR؟', a: 'لا. السياق والهدف أساسيان. الأسلوب والنبرة والجمهور والاستجابة تُحسّن الجودة لكن يمكن حذفها للمهام البسيطة. ابدأ بـ السياق + الهدف + الاستجابة كحد أدنى، ثم أضف الأسلوب والنبرة والجمهور عند الحاجة.' },
            { q: 'هل يعمل CO-STAR مع النماذج المحلية مثل Ollama؟', a: 'نعم، تمامًا. CO-STAR تقنية على مستوى الموجّه — تعمل مع أي نموذج يتبع التعليمات. تستجيب النماذج المحلية لنفس البنية المكوّنة من ست أجزاء. أعطِ الأولوية لأهم 3-4 مكوّنات مع النماذج الأقل من 7B معامل.' },
            { q: 'ما معنى CO-STAR في هندسة الموجّهات؟', a: 'CO-STAR اختصار للسياق والهدف والأسلوب والنبرة والجمهور والاستجابة. تعمل هذه المكوّنات الست معًا لمنح نموذج الذكاء الاصطناعي نبذة كاملة. يوفر السياق خلفية المعلومات، ويحدد الهدف الغرض، ويعرّف الأسلوب البنية، وتضبط النبرة الصوت، ويوضّح الجمهور من سيقرأ المحتوى، وتحدد الاستجابة التنسيق المطلوب بالضبط.' },
            { q: 'كيف أستخدم طريقة CO-STAR لكتابة موجّه؟', a: 'أكمل كل حقل من الحقول الست: اكتب السياق، وحدد هدفك، وعيّن الأسلوب (نقاط أو سرد أو خطوات)، واختر النبرة (رسمية أو غير رسمية أو تقنية)، وحدد الجمهور، وعرّف تنسيق الاستجابة. يمكنك تنسيقها كأسطر موسومة أو نص منظّم. أرسل المكوّنات الست معًا كموجّه واحد للنموذج.' },
            { q: 'ما أفضل بدائل إطار CO-STAR؟', a: 'تشمل البدائل الرئيسية: RTF (الدور، المهمة، التنسيق — أبسط، 3 مكوّنات)، وCRAFT (السياق، الدور، الجمهور، التنسيق، النبرة — لكتابة التسويق والتواصل)، وSPECS (Scope، Purpose، Examples، Constraints، Steps — حل مشكلات)، وTRACE (Think, Reason, Analyze, Conclude, Explain— موجّه للتفكير). اختر بحسب نوع المهمة واحتياجات التعقيد.' },
            { q: 'كيف يقارن CO-STAR بـRISEN وCRAFT وأطر أخرى؟', a: 'CO-STAR (6 مكوّنات، مرتكز على الجمهور) مناسب للمهام ذات المحتوى التواصلي العالي. CRAFT (5 مكوّنات، موجّه للدور) مناسب لكتابة التسويق والتواصل حيث يهم القارئ والنبرة. RISEN يُركّز على الدور والأهداف. SPECS يركّز على حل المشكلات بقيود. TRACE يضيف الشفافية للتفكير. يتميز CO-STAR حين يهم الجمهور والنبرة والأسلوب بالتساوي.' },
          ],
        },
      },
    },
    pt: {
      freshness_tier: 'semi_annual',
      theme: 'Frameworks',
      designSkin: 'hub',
      title: 'Framework CO-STAR: Contexto, Objetivo, Estilo, Tom, Audiência, Resposta — Guia Completo',
      seoTitle: 'CO-STAR: Contexto, Objetivo, Estilo, Tom, Audiência, Resposta',
      metaDescription: 'O framework CO-STAR: Contexto, Objetivo, Estilo, Tom, Audiência e Resposta. O que cada campo significa, modelos e exemplos para 2026.',
      ogDescription: 'CO-STAR: framework de prompt de 6 componentes. Domine o controle de voz e tom.',
      twitterDescription: 'CO-STAR: Contexto, Objetivo, Estilo, Tom, Audiência, Resposta. Controle cada aspecto da qualidade e voz da saída de IA.',
      intro: 'O Framework CO-STAR é um formato de prompt estruturado que ajuda você a projetar instruções claras e de múltiplas etapas para tarefas complexas ao definir Contexto, Objetivo, Estilo, Tom, Audiência e Resposta em uma única mensagem coerente. No PromptQuorum, o Framework CO-STAR está disponível como opção integrada que qualquer usuário pode selecionar e aplicar em todos os modelos compatíveis.',
      publishDate: '2026-03-24',
      readTime: '8 min de leitura',
      educationalLevel: 'Intermediate',
      primaryTerm: 'Framework CO-STAR',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        url: 'https://www.promptquorum.com/pt/prompt-engineering/co-star-framework',
        inLanguage: 'pt-BR',
        headline: 'Framework CO-STAR: Contexto, Objetivo, Estilo, Tom, Audiência, Resposta',
        description: 'Como funciona o Framework CO-STAR (Contexto, Objetivo, Estilo, Tom, Audiência, Resposta), quando usá-lo e como o PromptQuorum o oferece como opção integrada.',
        datePublished: '2026-03-24',
        dateModified: '2026-12-13',
        keywords: ['Framework CO-STAR', 'Contexto Objetivo Estilo Tom Audiência Resposta', 'frameworks de prompt', 'prompt engineering', 'PromptQuorum'],
        author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
        about: [
          { '@type': 'Thing', name: 'Prompt Engineering' },
          { '@type': 'Thing', name: 'Frameworks de Prompt' },
          { '@type': 'Thing', name: 'Modelos de Linguagem de Grande Escala' },
        ],
        mentions: [
          { '@type': 'SoftwareApplication', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
          { '@type': 'SoftwareApplication', name: 'Ollama', url: 'https://ollama.ai' },
        ],
        'proficiencyLevel': 'Intermediate',
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['.article-intro', '.key-takeaways', 'h2'],
        },
      },
      faqSchema: {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        inLanguage: 'pt-BR',
        mainEntity: [
          {
            '@type': 'Question',
            'name': 'O que significa CO-STAR?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'CO-STAR significa Contexto, Objetivo, Estilo, Tom, Audiência e Resposta. Cada letra representa um componente de um prompt de IA estruturado. Juntos, os seis componentes dão ao modelo um briefing completo — equivalente ao que um escritor humano precisaria para produzir a saída correta na primeira tentativa.',
            },
          },
          {
            '@type': 'Question',
            'name': 'De onde vem o framework CO-STAR?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'A GovTech Singapura informa que seus funcionários seguem o framework CO-STAR, apresentado no seu Prompt Engineering Playbook, para escrever prompts melhores. O framework é uma estrutura de prompt e não está ligado a um fornecedor ou produto de IA específico.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Quando devo usar CO-STAR em vez de um prompt mais simples?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Use CO-STAR quando múltiplas dimensões importam ao mesmo tempo — quando a saída precisa de uma estrutura específica E tom E deve ser calibrada para uma audiência particular. Se você só precisa de uma resposta factual ou um formato simples, um prompt mais curto ou abordagem de uma etapa é suficiente.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Em que o CO-STAR difere do CRAFT?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Ambos são frameworks de prompt estruturados mas com ênfases diferentes. CO-STAR (Contexto, Objetivo, Estilo, Tom, Audiência, Resposta) foca nas dimensões de comunicação — quem lê, como deve se sentir. CRAFT (Contexto, Papel, Audiência, Formato, Tom) tem cinco campos e pede um papel para o modelo, enquanto o CO-STAR declara o objetivo e separa o estilo do tom. O CO-STAR é melhor para conteúdo centrado na audiência; o CRAFT serve para textos de marketing e comunicação em que o papel, o leitor e a voz importam.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Em que o CO-STAR difere do SPECS?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'SPECS (Scope, Purpose, Examples, Constraints, Steps) está orientado à resolução de problemas — começa de um problema e trabalha em direção a uma solução. CO-STAR está orientado à comunicação — começa de uma audiência e trabalha em direção à mensagem correta.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Posso usar CO-STAR com modelos locais via Ollama?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Sim. CO-STAR é uma técnica no nível do prompt — funciona com qualquer modelo que siga instruções. Os modelos locais respondem à mesma estrutura de seis componentes.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Preciso dos seis componentes CO-STAR em cada prompt?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Não. Contexto e Objetivo são essenciais. Estilo, Tom, Audiência e Resposta melhoram a qualidade mas podem ser omitidos para tarefas simples. Comece com Contexto + Objetivo + Resposta como o prompt CO-STAR mínimo viável.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Posso combinar CO-STAR com Chain-of-Thought ou APE?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Sim. CO-STAR define O QUE o modelo deve produzir e COMO deve se sentir. Chain-of-Thought ou APE definem como o modelo deve PENSAR. Você pode usar CO-STAR para o briefing e adicionar "Pense passo a passo antes de produzir a resposta final" como instrução adicional.',
            },
          },
          {
            '@type': 'Question',
            'name': 'O que significa CO-STAR?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'CO-STAR significa Contexto, Objetivo, Estilo, Tom, Audiência e Resposta. É um framework de seis partes que ajuda você a escrever prompts claros e estruturados ao definir explicitamente cada elemento que influencia como o modelo produz a saída.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Em que o CO-STAR difere do Chain-of-Thought?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Chain-of-Thought pede ao modelo "pensar passo a passo". CO-STAR define O QUE deve ser a saída e COMO deve se sentir. Eles resolvem problemas diferentes: CoT melhora o raciocínio; CO-STAR melhora a consistência da saída e o alinhamento com a audiência.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Quando devo usar CO-STAR em vez de prompts mais simples?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Use CO-STAR quando a qualidade da saída depende do alinhamento com a audiência, o tom, o estilo ou o formato. Para perguntas factuais simples, prompts mais simples são suficientes.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Posso usar CO-STAR com qualquer modelo de linguagem?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Sim. CO-STAR funciona com todos os principais modelos de linguagem: APIs proprietárias, modelos de código aberto e modelos locais como Ollama. O framework é agnóstico ao modelo.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Devo seguir CO-STAR exatamente?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Não. CO-STAR é um guia, não um modelo rígido. Omita componentes que não se aplicam à sua tarefa, reordene-os ou combine-os com outros frameworks.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Como sei se meu prompt CO-STAR é eficaz?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Teste-o em 3-5 entradas representativas e verifique: (1) A saída corresponde ao estilo especificado? (2) O tom é consistente com seu briefing? (3) A resposta aborda a audiência que você nomeou?',
            },
          },
          {
            '@type': 'Question',
            'name': 'Posso combinar CO-STAR com outros frameworks?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Sim. CO-STAR define O QUE e COMO deve se sentir a saída. Chain-of-Thought ou APE definem COMO o modelo deve PENSAR.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Devo colocar os elementos CO-STAR em uma ordem específica?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Não é exigida uma ordem estrita. Comece com Objetivo para que o modelo saiba o que você quer. Depois adicione Contexto, Audiência, Estilo e Tom conforme necessário.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Preciso dos seis componentes CO-STAR?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Não. Contexto e Objetivo são essenciais. Estilo, Tom, Audiência e Resposta melhoram a qualidade mas podem ser omitidos para tarefas simples.',
            },
          },
          {
            '@type': 'Question',
            'name': 'O CO-STAR funciona com modelos locais como Ollama?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Sim, absolutamente. CO-STAR é uma técnica no nível do prompt — funciona com qualquer modelo que siga instruções.',
            },
          },
          {
            '@type': 'Question',
            'name': 'O que significa CO-STAR em prompt engineering?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'CO-STAR significa Contexto, Objetivo, Estilo, Tom, Audiência e Resposta. Esses seis componentes trabalham juntos para dar ao modelo de IA um briefing completo.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Como se usa o método CO-STAR para escrever um prompt?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Preencha cada um dos seis campos CO-STAR: escreva o contexto, estabeleça seu objetivo, especifique o estilo, escolha o tom, identifique a audiência e defina o formato de resposta. Envie os seis componentes juntos como um prompt ao modelo de IA.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Quais são as melhores alternativas ao framework CO-STAR?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'As principais alternativas incluem RTF (Papel, Tarefa, Formato — mais simples, 3 componentes), CRAFT (Contexto, Papel, Audiência, Formato, Tom — textos de marketing e comunicação), SPECS (Scope, Purpose, Examples, Constraints, Steps — resolução de problemas) e TRACE (Think, Reason, Analyze, Conclude, Explain— orientado ao raciocínio).',
            },
          },
          {
            '@type': 'Question',
            'name': 'Como o CO-STAR se compara ao RISEN, CRAFT e outros frameworks?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'CO-STAR (6 componentes, centrado na audiência) é para tarefas com muita comunicação. CRAFT (5 componentes, orientado ao papel) é para textos de marketing e comunicação em que o leitor e a voz importam. RISEN enfatiza o papel e os objetivos. SPECS foca na resolução de problemas com restrições. TRACE adiciona transparência ao raciocínio.',
            },
          },
        ],
      },
      sections: {
        whatIsCOSTAR: {
          title: 'O que é o Framework CO-STAR',
          snippets: [
            { type: 'in-one-sentence', text: 'O CO-STAR é um template de prompt de seis partes — contexto, objetivo, estilo, tom, público e formato de resposta — que separa o que você quer dizer de como deve soar e para quem é.' },
            { type: 'in-plain-terms', text: 'Quase todo resultado fraco vem de juntar três perguntas em uma. O CO-STAR as separa: qual é o objetivo, que voz usar e quem vai ler. Responda cada uma e o modelo para de adivinhar as outras duas.' },
          ],
          content: [
            '**O Framework CO-STAR é um padrão de prompt engineering para instruções complexas onde você precisa que os modelos entendam não apenas o que fazer, mas como, para quem e em que estilo.** Em vez de escrever uma única frase vaga, você divide seu prompt em componentes CO-STAR explícitos para que todos os modelos de linguagem recebam um briefing completo.',
            'O acrônimo se expande tipicamente como:',
          ],
          items: [
            'Contexto: Informações de fundo e fatos relevantes.',
            'Objetivo: O único objetivo principal da tarefa.',
            'Estilo: Preferências estruturais ou retóricas (por exemplo "explicação passo a passo").',
            'Tom: O sabor emocional ou a voz (por exemplo "formal", "amigável", "direto").',
            'Audiência: Quem irá ler ou usar a saída.',
            'Resposta: O formato exato de saída que você espera.',
          ],
        },
        whyCOSTARWorks: {
          title: 'Por que o Framework CO-STAR funciona',
          content: [
            '**O Framework CO-STAR funciona porque reflete como os humanos escrevem bons briefings: torna o modelo ciente do contexto, objetivo e audiência antes de começar a gerar.** Quando esses elementos são explícitos, o modelo não precisa inferi-los de uma instrução curta e ambígua.',
            'Isso leva a vários benefícios práticos:',
          ],
          items: [
            'Maior consistência entre execuções, porque a mesma estrutura é reutilizada.',
            'Colaboração mais fácil, pois o prompt se lê como uma especificação compartilhada.',
            'Melhor comparabilidade entre modelos, porque todos os provedores veem o mesmo detalhamento.',
          ],
        },
        components: {
          title: 'Os Componentes CO-STAR em Detalhe',
          content: [
            '**Um prompt CO-STAR sólido inclui os seis componentes, cada um escrito como uma instrução ou frase curta e clara.** Você pode formatá-los como linhas rotuladas ou como um parágrafo estruturado.',
            'Descrições típicas dos componentes:',
          ],
          items: [
            'Contexto: Do que trata a tarefa, o que já aconteceu e quaisquer restrições ou fontes de dados.',
            'Objetivo: Uma declaração concisa de como é o sucesso.',
            'Estilo: Se você quer uma narrativa, uma lista, um guia passo a passo ou outra estrutura.',
            'Tom: Se a voz deve ser formal, neutra, conversacional ou outra.',
            'Audiência: O grupo específico ao qual você está se dirigindo, incluindo seu papel e nível de conhecimento.',
            'Resposta: O formato necessário, como cabeçalhos, marcadores, limite de comprimento ou campos JSON.',
          ],
        },
        badVsGoodExample: {
          title: 'Exemplo: Prompt CO-STAR ruim vs bom',
          content: [
            '**O valor do Framework CO-STAR fica claro quando você compara um prompt não estruturado com um prompt baseado em CO-STAR para a mesma tarefa.**',
            '**[Prompt Ruim]**',
            '"Explique as APIs para nossos clientes."',
            '**[Prompt Bom]**',
            '"Contexto: Oferecemos uma plataforma SaaS e estamos adicionando uma API para que os clientes possam integrar nosso produto com suas ferramentas internas. Muitos deles são usuários empresariais não técnicos. Objetivo: Explicar o que é uma API e por que importa para o nosso produto, de uma forma que reduza o medo e incentive a adoção. Estilo: Use seções curtas com cabeçalhos H2 e marcadores para ideias-chave. Inclua uma analogia simples do mundo real. Tom: Claro, tranquilizador e não técnico. Evite jargão onde possível e explique os termos técnicos necessários. Audiência: Usuários empresariais e gerentes sem experiência em programação. Resposta: Artigo de 700-900 palavras com introdução, 3-4 seções principais e uma conclusão curta que os convide a falar com seu gerente de conta."',
          ],
        },
        whenToUse: {
          title: 'Quando usar o Framework CO-STAR',
          content: [
            '**Você deve usar o Framework CO-STAR quando enfrenta tarefas com múltiplas restrições onde audiência, estrutura e tom importam ao mesmo tempo.** Isso inclui muitos fluxos de trabalho comuns em produto, marketing, sucesso do cliente e educação.',
            'Casos de uso típicos:',
          ],
          items: [
            'Escrever documentação de produtos ou guias de integração.',
            'Criar artigos educacionais ou explicadores para audiências não especializadas.',
            'Redigir memorandos internos estruturados, notas de estratégia ou documentos de políticas.',
            'Preparar macros de suporte ou conteúdo do centro de ajuda que deve ser consistente em tom.',
          ],
        },
        howToWrite: {
          title: 'Como escrever um prompt CO-STAR na prática',
          content: [
            '**Escrever um prompt CO-STAR é simples se você pensar nisso como preencher seis linhas de um briefing e depois enviá-las juntas como uma instrução.**',
            'Um modelo genérico se parece com isso:',
          ],
          items: [
            'Contexto: [O que está acontecendo, sobre o que é, contexto relevante.]',
            'Objetivo: [Único objetivo principal para este prompt.]',
            'Estilo: [Estrutura preferida, como marcadores, narrativa ou passo a passo.]',
            'Tom: [Voz e sensação emocional que você deseja.]',
            'Audiência: [Quem lerá isso e o que eles sabem.]',
            'Resposta: [Formato exato, comprimento e requisitos especiais.]',
          ],
        },
        howPQImplements: {
          title: 'Como o PromptQuorum implementa o Framework CO-STAR',
          content: [
            '**O PromptQuorum é uma ferramenta de despacho de IA multi-modelo que inclui o Framework CO-STAR como uma de suas opções de prompt integradas para que os usuários possam aplicar o prompting Contexto–Objetivo–Estilo–Tom–Audiência–Resposta sem memorizar o padrão.**',
            'Dentro do PromptQuorum, você pode:',
          ],
          items: [
            'Preencher os campos CO-STAR para uma tarefa e despachar o prompt resultante para múltiplos modelos de linguagem, incluindo opções proprietárias e de código aberto.',
            'Salvar prompts CO-STAR como modelos para fluxos de trabalho recorrentes, como atualizações de documentação, anúncios de recursos ou resumos trimestrais.',
            'Compartilhar esses modelos com sua equipe para que todos usem a mesma estrutura, mesmo que sejam novos em prompt engineering.',
          ],
        },
        usingCOSTARWithOthers: {
          title: 'Usar CO-STAR junto a outros frameworks',
          content: [
            '**Você deve posicionar o Framework CO-STAR junto a outros frameworks de prompt atribuindo a cada um um papel claro no seu fluxo de trabalho.**',
            'Uma estratégia simples é:',
          ],
          items: [
            'Use CO-STAR para explicações estruturadas, guias e peças de comunicação.',
            'Use CRAFT quando focar em marketing puro e voz da marca para canais específicos.',
            'Use frameworks de uma etapa ou estilo especificação para saídas com formato estrito como relatórios ou JSON.',
            'Use frameworks orientados ao raciocínio como Analisar–Planejar–Executar quando quiser que o modelo exponha seu pensamento intermediário.',
          ],
        },

        keyTakeaways: {
          title: 'Pontos-chave',
          isTldr: true,
          content: [
            '**CO-STAR** = Contexto, Objetivo, Estilo, Tom, Audiência, Resposta — seis componentes rotulados que eliminam as suposições dos prompts de IA',
            'CO-STAR é mais forte para **tarefas de comunicação com múltiplas restrições** onde audiência, estrutura e tom importam simultaneamente',
            'O framework reflete como os humanos escrevem bons briefings: tornar o contexto, objetivo e audiência explícitos antes que o modelo comece a gerar',
            'Os prompts CO-STAR são portáteis em todos os modelos de linguagem — APIs na nuvem e modelos locais',
            'Use CO-STAR para documentação, guias de integração, explicadores, memorandos internos e conteúdo do centro de ajuda',
            'Para tarefas de raciocínio puro, use APE ou Chain-of-Thought. Para tarefas simples de uma saída, use Single-Step.',
          ],
        },

        quickFacts: {
          title: 'Dados rápidos',
          items: [
            '**CO-STAR =** Contexto, Objetivo, Estilo, Tom, Audiência, Resposta',
            '**Melhor para:** Tarefas de comunicação com múltiplas restrições (documentação, explicadores, integração, memorandos)',
            '**Componentes:** 6 — mais que APE (3), comparável a CRAFT (5) e SPECS (5)',
            '**Mínimo viável:** Contexto + Objetivo + Resposta (3 de 6)',
            '**Ponto forte:** Consciência de Audiência e Tom — audiência e tom têm cada um seu próprio campo',
            '**Funciona em:** Todos os modelos de linguagem — nuvem e local',
          ],
        },

        frameworkComparison: {
          title: 'CO-STAR vs Outros Frameworks de Prompt',
          columns: ['Framework', 'Componentes', 'Foco', 'Melhor Para'],
          rows: [
            { 'Framework': 'CO-STAR', 'Componentes': '6 (Contexto, Objetivo, Estilo, Tom, Audiência, Resposta)', 'Foco': 'Comunicação centrada na audiência', 'Melhor Para': 'Documentação, explicadores, conteúdo para clientes' },
            { 'Framework': 'CRAFT', 'Componentes': '5 (Contexto, Papel, Audiência, Formato, Tom)', 'Foco': 'Papel, leitor e voz', 'Melhor Para': 'Marketing, conteúdo específico por canal' },
            { 'Framework': 'SPECS', 'Componentes': '5 (Scope, Purpose, Examples, Constraints, Steps)', 'Foco': 'Resolução de problemas com exemplos', 'Melhor Para': 'Tarefas analíticas, resolução de problemas' },
            { 'Framework': 'APE', 'Componentes': '3 (Analisar, Planejar, Executar)', 'Foco': 'Raciocínio visível', 'Melhor Para': 'Análise complexa, estratégia, revisão de código' },
            { 'Framework': 'RTF', 'Componentes': '3 (Papel, Tarefa, Formato)', 'Foco': 'Estrutura mínima', 'Melhor Para': 'Tarefas rápidas, saídas simples' },
            { 'Framework': 'Single-Step', 'Componentes': '1 (uma instrução)', 'Foco': 'Velocidade', 'Melhor Para': 'Tarefas simples e bem definidas' },
          ],
        },

        commonMistakes: {
          title: 'Erros comuns com o Framework CO-STAR',
          numberedItems: [
            '**Escrever o Contexto como uma única frase vaga.** Por que prejudica: "Somos uma empresa SaaS" diz ao modelo quase nada. Solução: Inclua contexto específico: que produto, que problema, o que já aconteceu, quais dados estão disponíveis.',
            '**Confundir Estilo e Tom.** Por que prejudica: Estilo = estrutura (marcadores, cabeçalhos, passo a passo). Tom = voz (formal, amigável, urgente). Solução: Estilo responde "como parece?" Tom responde "como soa?" Mantenha-os em linhas separadas.',
            '**Omitir a Audiência para documentos internos.** Por que prejudica: "Interno" não é uma audiência. Um memorando para engenheiros se lê diferente de um memorando para o CFO. Solução: Nomeie o papel do leitor, seu nível de conhecimento e o que ele fará com a saída.',
            '**Tornar a Resposta vaga demais ("um documento").** Por que prejudica: O modelo escolhe seu próprio comprimento, estrutura e formato — que muda em cada execução. Solução: Especifique o formato (marcadores, cabeçalhos, JSON), comprimento (número de palavras ou seções) e requisitos estruturais (introdução, conclusão, CTA).',
          ],
        },

        expandedFAQ: {
          title: 'Perguntas frequentes',
          faqs: [
            {
              q: 'O que significa CO-STAR?',
              a: 'CO-STAR significa Contexto, Objetivo, Estilo, Tom, Audiência e Resposta. Cada letra representa um componente de um prompt de IA estruturado. Juntos, os seis componentes dão ao modelo um briefing completo — equivalente ao que um escritor humano precisaria para produzir a saída correta na primeira tentativa.'
            },
            {
              q: 'De onde vem o framework CO-STAR?',
              a: 'A GovTech Singapura informa que seus funcionários seguem o framework CO-STAR, apresentado no seu Prompt Engineering Playbook, para escrever prompts melhores. O framework é uma estrutura de prompt e não está ligado a um fornecedor ou produto de IA específico.'
            },
            {
              q: 'Quando devo usar CO-STAR em vez de um prompt mais simples?',
              a: 'Use CO-STAR quando múltiplas dimensões importam ao mesmo tempo — quando a saída precisa de uma estrutura específica E tom E deve ser calibrada para uma audiência particular. Se você só precisa de uma resposta factual ou um formato simples, um prompt mais curto ou abordagem de uma etapa é suficiente.'
            },
            {
              q: 'Em que o CO-STAR difere do CRAFT?',
              a: 'Ambos são frameworks de prompt estruturados mas com ênfases diferentes. CO-STAR (Contexto, Objetivo, Estilo, Tom, Audiência, Resposta) foca nas dimensões de comunicação — quem lê, como deve se sentir. CRAFT (Contexto, Papel, Audiência, Formato, Tom) tem cinco campos e pede um papel para o modelo, enquanto o CO-STAR declara o objetivo e separa o estilo do tom. O CO-STAR é melhor para conteúdo centrado na audiência; o CRAFT serve para textos de marketing e comunicação em que o papel, o leitor e a voz importam.'
            },
            {
              q: 'Em que o CO-STAR difere do SPECS?',
              a: 'SPECS (Scope, Purpose, Examples, Constraints, Steps) está orientado à resolução de problemas — começa de um problema e trabalha em direção a uma solução. CO-STAR está orientado à comunicação — começa de uma audiência e trabalha em direção à mensagem correta.'
            },
            {
              q: 'Posso usar CO-STAR com modelos locais via Ollama?',
              a: 'Sim. CO-STAR é uma técnica no nível do prompt — funciona com qualquer modelo que siga instruções. Os modelos locais respondem à mesma estrutura de seis componentes.'
            },
            {
              q: 'Preciso dos seis componentes CO-STAR em cada prompt?',
              a: 'Não. Contexto e Objetivo são essenciais. Estilo, Tom, Audiência e Resposta melhoram a qualidade mas podem ser omitidos para tarefas simples. Comece com Contexto + Objetivo + Resposta como o prompt CO-STAR mínimo viável.'
            },
            {
              q: 'Posso combinar CO-STAR com Chain-of-Thought ou APE?',
              a: 'Sim. CO-STAR define O QUE o modelo deve produzir e COMO deve se sentir. Chain-of-Thought ou APE definem como o modelo deve PENSAR. Você pode usar CO-STAR para o briefing e adicionar "Pense passo a passo antes de produzir a resposta final" como instrução adicional.'
            },
          ],
        },

        sources: {
          title: 'Fontes',
          items: [
            '[GovTech Singapore: "Mastering the art of prompt engineering with Empower"](https://www.tech.gov.sg/technews/mastering-the-art-of-prompt-engineering-with-empower/) — os campos do CO-STAR segundo a GovTech (em inglês)',
            '[White et al. (2023). "A Prompt Pattern Catalog to Enhance Prompt Engineering with ChatGPT." arXiv:2302.11382](https://arxiv.org/abs/2302.11382)',
            '[Anthropic. "Prompt Engineering Guide." docs.anthropic.com](https://docs.anthropic.com)',
            '[OpenAI. "Prompt Engineering Guide." platform.openai.com](https://platform.openai.com/docs/guides/prompt-engineering)',
            '[Google. "Gemini API: Prompting Strategies." ai.google.dev](https://ai.google.dev)',
          ],
        },

        relatedReading: {
          title: 'Leituras relacionadas',
          items: [
            '[Qual framework de prompt você deve usar?](/pt/prompt-engineering/which-prompt-framework-should-you-use)',
            '[Framework CRAFT](/pt/prompt-engineering/craft-framework)',
            '[Framework SPECS](/pt/prompt-engineering/specs-framework)',
            '[Framework APE](/pt/prompt-engineering/ape-framework)',
            '[5 Blocos de Construção que Todo Prompt Precisa](/pt/prompt-engineering/5-building-blocks-every-prompt-needs)',
            '[Prompting de Persona](/pt/prompt-engineering/persona-prompting)',
          ],
        },

        howToStart: {
          title: 'Como usar o Framework CO-STAR',
          numberedItems: [
            '**Contexto:** Forneça informações de fundo relevantes que o modelo precisa. Exemplo: "Oferecemos uma plataforma SaaS adicionando uma API. Muitos clientes são usuários empresariais não técnicos."',
            '**Objetivo:** Diga o que você quer em uma frase. Exemplo: "Explique o que é uma API e por que importa, de uma forma que reduza o medo e incentive a adoção."',
            '**Estilo:** Especifique a estrutura. Exemplo: "Use seções curtas com cabeçalhos H2 e marcadores. Inclua uma analogia simples do mundo real."',
            '**Tom:** Defina a voz e o registro emocional. Exemplo: "Claro, tranquilizador e não técnico. Evite jargão; explique os termos técnicos necessários."',
            '**Audiência:** Nomeie quem lerá a saída e seu nível de conhecimento. Exemplo: "Usuários empresariais e gerentes sem experiência em programação."',
            '**Resposta:** Indique o formato exato, o comprimento e o entregável. Exemplo: "Artigo de 700-900 palavras com introdução, 3-4 seções principais e uma conclusão convidando-os a contatar seu gerente de conta."',
          ],
        },

        faqSection: {
          id: 'faq',
          title: 'Perguntas frequentes',
          faqs: [
            { q: 'O que significa CO-STAR?', a: 'CO-STAR significa Contexto, Objetivo, Estilo, Tom, Audiência e Resposta. É um framework de seis partes que ajuda você a escrever prompts claros e estruturados ao definir explicitamente cada elemento que influencia como o modelo produz a saída.' },
            { q: 'Em que o CO-STAR difere do Chain-of-Thought?', a: 'Chain-of-Thought pede ao modelo "pensar passo a passo". CO-STAR define O QUE deve ser a saída e COMO deve se sentir. Eles resolvem problemas diferentes: CoT melhora o raciocínio; CO-STAR melhora a consistência da saída e o alinhamento com a audiência.' },
            { q: 'Quando devo usar CO-STAR em vez de prompts mais simples?', a: 'Use CO-STAR quando a qualidade da saída depende do alinhamento com a audiência, o tom, o estilo ou o formato. Para perguntas factuais simples, prompts mais simples são suficientes.' },
            { q: 'Posso usar CO-STAR com qualquer modelo de linguagem?', a: 'Sim. CO-STAR funciona com todos os principais modelos de linguagem: APIs proprietárias, modelos de código aberto e modelos locais como Ollama. O framework é agnóstico ao modelo.' },
            { q: 'Devo seguir CO-STAR exatamente?', a: 'Não. CO-STAR é um guia, não um modelo rígido. Omita componentes que não se aplicam à sua tarefa, reordene-os ou combine-os com outros frameworks.' },
            { q: 'Como sei se meu prompt CO-STAR é eficaz?', a: 'Teste-o em 3-5 entradas representativas e verifique: (1) A saída corresponde ao estilo especificado? (2) O tom é consistente com seu briefing? (3) A resposta aborda a audiência que você nomeou?' },
            { q: 'Posso combinar CO-STAR com outros frameworks?', a: 'Sim. CO-STAR define O QUE e COMO deve se sentir a saída. Chain-of-Thought ou APE definem COMO o modelo deve PENSAR.' },
            { q: 'Devo colocar os elementos CO-STAR em uma ordem específica?', a: 'Não é exigida uma ordem estrita. Comece com Objetivo para que o modelo saiba o que você quer. Depois adicione Contexto, Audiência, Estilo e Tom conforme necessário.' },
            { q: 'Preciso dos seis componentes CO-STAR?', a: 'Não. Contexto e Objetivo são essenciais. Estilo, Tom, Audiência e Resposta melhoram a qualidade mas podem ser omitidos para tarefas simples.' },
            { q: 'O CO-STAR funciona com modelos locais como Ollama?', a: 'Sim, absolutamente. CO-STAR é uma técnica no nível do prompt — funciona com qualquer modelo que siga instruções.' },
            { q: 'O que significa CO-STAR em prompt engineering?', a: 'CO-STAR significa Contexto, Objetivo, Estilo, Tom, Audiência e Resposta. Esses seis componentes trabalham juntos para dar ao modelo de IA um briefing completo.' },
            { q: 'Como se usa o método CO-STAR para escrever um prompt?', a: 'Preencha cada um dos seis campos CO-STAR: escreva o contexto, estabeleça seu objetivo, especifique o estilo, escolha o tom, identifique a audiência e defina o formato de resposta. Envie os seis componentes juntos como um prompt ao modelo de IA.' },
            { q: 'Quais são as melhores alternativas ao framework CO-STAR?', a: 'As principais alternativas incluem RTF (Papel, Tarefa, Formato — mais simples, 3 componentes), CRAFT (Contexto, Papel, Audiência, Formato, Tom — textos de marketing e comunicação), SPECS (Scope, Purpose, Examples, Constraints, Steps — resolução de problemas) e TRACE (Think, Reason, Analyze, Conclude, Explain— orientado ao raciocínio).' },
            { q: 'Como o CO-STAR se compara ao RISEN, CRAFT e outros frameworks?', a: 'CO-STAR (6 componentes, centrado na audiência) é para tarefas com muita comunicação. CRAFT (5 componentes, orientado ao papel) é para textos de marketing e comunicação em que o leitor e a voz importam. RISEN enfatiza o papel e os objetivos. SPECS foca na resolução de problemas com restrições. TRACE adiciona transparência ao raciocínio.' },
          ],
        },
      },
    },
    fr: {
      freshness_tier: 'semi_annual',
      theme: 'Frameworks',
      designSkin: 'hub',
      title: 'Framework CO-STAR : Contexte, Objectif, Style, Ton, Audience, Réponse — Guide complet',
      seoTitle: 'CO-STAR : Contexte, Objectif, Style, Ton, Audience, Réponse',
      metaDescription: 'Le framework CO-STAR : Contexte, Objectif, Style, Ton, Audience et Réponse. Ce que signifie chaque champ, modèles et exemples pour 2026.',
      intro: 'Le framework CO-STAR est un format de prompt structuré qui vous aide à concevoir des instructions claires et multi-étapes pour les tâches complexes en définissant Contexte, Objectif, Style, Ton, Audience et Réponse dans un seul message cohérent. Dans PromptQuorum, le framework CO-STAR est disponible comme option intégrée que tout utilisateur peut sélectionner et appliquer sur tous les modèles supportés.',
      publishDate: '2026-03-24',
      readTime: '8 min de lecture',
      educationalLevel: 'Intermediate',
      primaryTerm: 'Framework CO-STAR',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        'url': 'https://www.promptquorum.com/fr/prompt-engineering/co-star-framework',
        headline: 'Framework CO-STAR : Contexte, Objectif, Style, Ton, Audience, Réponse',
        description: 'Comment fonctionne le framework CO-STAR (Contexte, Objectif, Style, Ton, Audience, Réponse), quand l\'utiliser, et comment PromptQuorum l\'intègre comme option native.',
        datePublished: '2026-03-24',
        dateModified: '2026-12-13',
        keywords: ['Framework CO-STAR', 'Prompt Engineering', 'IA', 'Prompts structurés', 'PromptQuorum'],
        author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
        about: [
          { '@type': 'Thing', name: 'Prompt Engineering' },
          { '@type': 'Thing', name: 'Frameworks de Prompts' },
          { '@type': 'Thing', name: 'Modèles de Langage' },
        ],
        mentions: [
          { '@type': 'SoftwareApplication', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
          { '@type': 'SoftwareApplication', name: 'Ollama', url: 'https://ollama.ai' },
        ],
        'proficiencyLevel': 'Intermediate',
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['.article-intro', '.key-takeaways', 'h2'],
        },
      },
      faqSchema: {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': [
          {
            '@type': 'Question',
            'name': 'Que signifie CO-STAR ?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'CO-STAR signifie Context (Contexte), Objective (Objectif), Style (Style), Tone (Ton), Audience (Audience) et Response (Réponse). Chaque lettre représente un composant d\'un prompt IA structuré. Ensemble, les six composants forment un brief complet — équivalent à ce qu\'un auteur humain aurait besoin pour produire la bonne sortie au premier essai.',
            },
          },
          {
            '@type': 'Question',
            'name': 'D\'où vient le framework CO-STAR ?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'GovTech Singapour indique que ses agents suivent le framework CO-STAR, présenté dans son Prompt Engineering Playbook, pour rédiger de meilleurs prompts. Le framework est une structure de prompt et n\'est lié à aucun fournisseur ni produit IA particulier.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Quand devrais-je utiliser CO-STAR au lieu d\'un prompt plus simple ?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Utilisez CO-STAR quand plusieurs dimensions sont importantes simultanément — quand la sortie a besoin d\'une structure spécifique ET d\'un tone spécifique ET d\'une calibration pour une audience particulière. Si vous avez juste besoin d\'une réponse factuelle ou d\'un format simple, un prompt plus court ou Single-Step suffisent. CO-STAR brille sur documentation, contenu orienté client, matériels d\'intégration et communication multi-parties prenantes.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Comment CO-STAR diffère-t-il de CRAFT ?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Les deux sont des frameworks structurés mais avec des orientations différentes. CO-STAR (Context, Objective, Style, Tone, Audience, Response) se concentre sur dimensions de communication — qui lit, comment ça doit sonner. CRAFT (Context, Role, Audience, Format, Tone) compte cinq champs et demande un rôle pour le modèle, tandis que CO-STAR énonce l\'objectif et sépare le style du ton. CO-STAR convient mieux aux contenus orientés audience ; CRAFT convient aux textes de marketing et de communication où le rôle, le lecteur et la voix comptent.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Comment CO-STAR diffère-t-il de SPECS ?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'SPECS (Scope, Purpose, Examples, Constraints, Steps) est orienté résolution de problèmes — commence par un problème, aboutit à solution. CO-STAR est orienté communication — commence par audience, aboutit au bon message. Utilisez SPECS pour tâches analytiques; CO-STAR pour création de contenu et communication.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Puis-je utiliser CO-STAR avec les modèles locaux via Ollama ?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Oui. CO-STAR est une technique au niveau du prompt — fonctionne avec tout modèle qui suit les instructions. Les modèles locaux répondent à la même structure six composants. Les modèles plus petits gèrent moins de contraintes simultanément, donc priorisez les 3–4 composants les plus importants pour modèles sous 7B paramètres.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Ai-je besoin des six composants CO-STAR dans chaque prompt ?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Non. Contexte et Objectif sont essentiels. Style, Tone, Audience et Response améliorent la qualité mais peuvent être omis pour tâches simples. Commencez par Context + Objective + Response comme prompt CO-STAR minimal viable, puis ajoutez Style, Tone et Audience quand la calibration est nécessaire.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Puis-je combiner CO-STAR avec Chain-of-Thought ou APE ?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Oui. CO-STAR définit QUOI produire et COMMENT ça doit sonner. Chain-of-Thought ou APE définissent COMMENT le modèle doit penser. Vous pouvez utiliser CO-STAR pour le brief et ajouter « Réfléchis étape par étape avant de produire la réponse finale » comme instruction supplémentaire. Les frameworks se complètent.',
            },
          },
          {
            '@type': 'Question',
            'name': 'CO-STAR fonctionne-t-il avec tous les modèles ?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Oui. CO-STAR fonctionne avec tous les grands modèles de langage — propriétaires, open-source ou locaux. Les modèles plus grands gèrent mieux la nuance et contextes complexes, mais tous bénéficient d\'une structure CO-STAR claire et complète comparé à prompts vagues.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Existe-t-il des considérations réglementaires pour CO-STAR en France ou Europe ?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Le framework CO-STAR lui-même est une technique d\'ingénierie de prompts neutre. Quand vous travaillez avec données sensibles en France, observez CNIL — l\'autorité de protection des données recommande l\'utilisation de modèles locaux ou auto-hébergés pour données sensibles. CO-STAR supporte ces setups, tout comme Ollama et modèles compatibles.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Comment commencer avec CO-STAR pratiquement ?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Commencez simple : énoncez le Contexte, l\'Objectif et le format Response souhaité. Une fois maîtrisés, ajoutez Style et Tone pour affiner la qualité. Définissez l\'Audience (cible, niveau de connaissances) pour adapter la complexité. Sauvegardez vos meilleurs prompts CO-STAR comme modèles pour réutilisation rapide.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Que signifie CO-STAR?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'CO-STAR signifie Context (Contexte), Objective (Objectif), Style (Style), Tone (Ton), Audience (Audience) et Response (Réponse). C\'est un framework à six composants qui vous aide à écrire des prompts clairs et structurés en définissant explicitement chaque élément qui influence la façon dont le modèle produit une sortie.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Comment CO-STAR diffère-t-il de Chain-of-Thought?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Chain-of-Thought demande au modèle de « penser étape par étape ». CO-STAR définit CE que la sortie doit être et COMMENT elle doit se sentir. Ils résolvent des problèmes différents: CoT améliore le raisonnement; CO-STAR améliore la cohérence de la sortie et l\'adaptation au public. Vous pouvez les combiner.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Quand dois-je utiliser CO-STAR plutôt que des prompts plus simples?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Utilisez CO-STAR quand la qualité de la sortie dépend de l\'adaptation au public, du ton, du style ou du format. Exemples: écrire pour des lecteurs non techniques, créer du contenu marketing, produire de la documentation formelle. Pour les questions factuelles simples, des prompts plus simples suffisent.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Puis-je utiliser CO-STAR avec n\'importe quel modèle de langage?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Oui. CO-STAR fonctionne avec tous les grands modèles de langage: APIs propriétaires, modèles open-source et modèles locaux comme Ollama. Le framework est agnostique du modèle; il structure simplement votre entrée clairement afin que chaque modèle comprenne vos attentes.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Dois-je suivre CO-STAR exactement?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Non. CO-STAR est un guide, pas un modèle rigide. Omettez les composants qui ne s\'appliquent pas à votre tâche, réorganisez-les ou combinez-les avec d\'autres frameworks. L\'objectif est la clarté sur ce que vous voulez et comment cela doit se sentir.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Comment savoir si mon prompt CO-STAR est efficace?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Testez-le sur 3–5 entrées représentatives et vérifiez: (1) La sortie correspond-elle au style spécifié? (2) Le ton est-il cohérent avec votre briefing? (3) La réponse s\'adresse-t-elle au public nommé? Si l\'une d\'elles est non, affinez ce composant CO-STAR.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Puis-je combiner CO-STAR avec d\'autres frameworks?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Oui. CO-STAR définit CE et COMMENT la sortie doit se sentir. Chain-of-Thought ou APE définissent COMMENT le modèle doit PENSER. Vous pouvez utiliser CO-STAR pour le briefing et ajouter « Pensez étape par étape » comme instruction supplémentaire.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Dois-je placer les éléments CO-STAR dans un ordre spécifique?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Aucun ordre strict requis. Commencez par Objective pour que le modèle sache ce que vous voulez. Puis ajoutez Contexte, Audience, Style et Ton selon les besoins. Response peut être placé n\'importe où où cela a du sens. Expérimentez pour trouver ce qui fonctionne pour votre cas d\'usage.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Ai-je besoin de tous les six composants CO-STAR?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Non. Contexte et Objectif sont essentiels. Style, Ton, Audience et Response améliorent la qualité mais peuvent être omis pour les tâches simples. Commencez avec Context + Objective + Response comme prompt CO-STAR minimal viable, puis ajoutez Style, Ton et Audience quand la sortie nécessite un calibrage.',
            },
          },
          {
            '@type': 'Question',
            'name': 'CO-STAR fonctionne-t-il avec les modèles locaux comme Ollama?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Absolument. CO-STAR est une technique au niveau du prompt — elle fonctionne avec n\'importe quel modèle qui suit les instructions. Les modèles locaux répondent à la même structure à six éléments. Les modèles plus petits peuvent gérer moins de contraintes simultanément, donc priorisez les 3–4 composants les plus importants avec des modèles sous 7B paramètres.',
            },
          },
          {
            '@type': 'Question',
            'name': 'CO-STAR est-il pertinent pour le marché français et francophone ?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Oui, il peut convenir aux entreprises et équipes en France, en Belgique et dans les pays francophones pour la documentation produit, la communication client et les workflows internes. L\'approche structurée améliore la clarté et la cohérence — particulièrement précieuse dans les contextes multilingues et les grandes organisations.',
            },
          },
        ]
      },
      sections: {
        ceQuestCOSTAR: {
          title: 'Ce qu\'est le framework CO-STAR',
          snippets: [
            { type: 'in-one-sentence', text: 'CO-STAR est un modèle de prompt en six parties — contexte, objectif, style, ton, audience, format de réponse — qui distingue ce que vous voulez dire de la manière dont cela doit sonner et de la personne à qui cela s\'adresse.' },
            { type: 'in-plain-terms', text: 'La plupart des sorties médiocres viennent de trois questions fondues en une. CO-STAR les sépare : quel est l\'objectif, quelle voix adopter, qui va lire. Répondez à chacune et le modèle cesse de deviner les deux autres.' },
          ],
          content: [
            '**Le framework CO-STAR est un pattern d\'ingénierie de prompts pour instructions complexes où vous avez besoin que les modèles comprennent non seulement QUOI faire, mais COMMENT, pour QUI et dans quel STYLE.** Plutôt qu\'écrire une phrase vague, vous décomposez le prompt en composants CO-STAR explicites afin que tous les grands modèles de langage reçoivent un brief complet.',
            'L\'acronyme se développe généralement comme suit:',
          ],
          items: [
            'C — Context (Contexte) : Informations d\'arrière-plan et faits pertinents.',
            'O — Objective (Objectif) : L\'unique objectif principal de la tâche.',
            'S — Style (Style) : Préférences structurelles ou rhétoriques (par exemple « explication étape par étape »).',
            'T — Tone (Ton) : Le caractère émotionnel ou la voix (par exemple « formel », « amical », « direct »).',
            'A — Audience (Audience) : Qui lira ou utilisera la sortie.',
            'R — Response (Réponse) : Le format exacte de sortie que vous attendez.',
          ],
        },
        pourquoiCOSTARFonctionne: {
          title: 'Pourquoi le framework CO-STAR fonctionne',
          content: [
            '**Le framework CO-STAR fonctionne parce qu\'il reflète comment les humains écrivent de bons briefs : il sensibilise le modèle au contexte, l\'objectif et l\'audience avant qu\'il commence à générer.** Quand ces éléments sont explicites, le modèle n\'a pas besoin de les déduire d\'une instruction courte et ambiguë.',
            'Cela entraîne plusieurs avantages pratiques :',
          ],
          items: [
            'Cohérence supérieure entre les exécutions, car la même structure est réutilisée.',
            'Collaboration simplifiée, puisque le prompt se lit comme une spécification partagée.',
            'Meilleure comparabilité multi-modèles, car tous les fournisseurs voient la même décomposition.',
          ],
        },
        composants: {
          title: 'Les composants CO-STAR en détail',
          content: [
            '**Un fort prompt CO-STAR inclut les six composants, chacun écrit comme une instruction ou phrase courte et claire.** Vous pouvez les formater comme lignes étiquetées ou comme paragraphe structuré; l\'important est que chaque composant soit facile à repérer et modifier.',
            'Descriptions typiques de composants :',
          ],
          items: [
            'Context: Ce dont il s\'agit, ce qui s\'est déjà passé, et toutes les contraintes ou sources de données.',
            'Objective: Une déclaration concise de ce que le succès ressemble.',
            'Style: Voulez-vous un récit, une liste, un guide étape par étape, ou autre structure.',
            'Tone: Voulez-vous un ton formel, neutre, conversationnel, ou autre.',
            'Audience: Le groupe spécifique visé, y compris leur rôle et niveau de connaissances.',
            'Response: Le format requis, par exemple en-têtes, puces, limite de longueur ou champs JSON.',
          ],
        },
        mauvaisVsPromp: {
          title: 'Exemple : mauvais vs bon prompt CO-STAR',
          content: [
            '**La valeur du framework CO-STAR devient évidente quand on compare un prompt non structuré avec un prompt basé sur CO-STAR pour la même tâche.** Voici un exemple pour une explication technique.',
            '**[Mauvais Prompt]**',
            '"Explique les APIs à nos clients."',
            '**[Bon Prompt]**',
            '"Context: Nous offrons une plateforme SaaS et ajoutons une API afin que les clients intègrent notre produit à leurs outils internes. Beaucoup sont des utilisateurs commerciaux non techniques. Objective: Explique ce qu\'une API est et pourquoi ça compte pour notre produit, d\'une manière qui réduit la peur et encourage l\'adoption. Style: Utilise des sections courtes avec en-têtes H2 et puces pour les idées clés. Inclus une simple analogie réelle. Tone: Clair, rassurant et non technique. Évite le jargon où possible; explique tout terme technique nécessaire. Audience: Utilisateurs commerciaux et managers sans expérience en programmation. Response: Article de 700–900 mots avec intro, 3–4 sections principales et conclusion courte invitant à contacter leur gestionnaire de compte."',
            'La version CO-STAR définit chaque dimension importante explicitement, ce qui rend beaucoup plus probable que le modèle produise quelque chose que vos clients peuvent vraiment utiliser.',
          ],
        },
        quandUtiliser: {
          title: 'Quand utiliser le framework CO-STAR',
          content: [
            '**Utilisez le framework CO-STAR quand vous traitez des tâches multi-contraintes où audience, structure et ton importent simultanément.** Ceci inclut de nombreux workflows communs en produit, marketing, succès client et éducation.',
            'Cas d\'usage typiques :',
          ],
          items: [
            'Rédaction de documentation produit ou guides d\'intégration.',
            'Création d\'articles éducatifs ou explications pour publics non-experts.',
            'Rédaction de memos internes structurés, notes stratégiques ou documents politiques.',
            'Préparation de macros support ou contenu help-center qui doit maintenir un ton cohérent.',
          ],
        },
        commentEcrire: {
          title: 'Comment écrire un prompt CO-STAR en pratique',
          content: [
            '**Écrire un prompt CO-STAR est simple si vous le pensez comme remplir six lignes d\'un brief, puis les envoyer ensemble comme une instruction.** Vous pouvez stocker ce pattern et le réutiliser pour différentes tâches en changeant seulement les détails.',
            'Un modèle générique ressemble à ceci :',
          ],
          items: [
            'Context: [Ce qui se passe, de quoi ça parle, contexte pertinent.]',
            'Objective: [Objectif principal unique pour ce prompt.]',
            'Style: [Structure préférée, par exemple puces, récit ou étape par étape.]',
            'Tone: [Voix et feeling émotionnel que vous voulez.]',
            'Audience: [Qui va lire ça et ce qu\'ils connaissent.]',
            'Response: [Format exact, longueur et besoins spéciaux.]',
          ],
        },
        commentPQImplemente: {
          title: 'Comment PromptQuorum implémente le framework CO-STAR',
          content: [
            '**PromptQuorum est un outil de dispatch multi-modèle IA qui inclut le framework CO-STAR comme option intégrée afin que les utilisateurs puissent appliquer le prompting Context–Objective–Style–Tone–Audience–Response sans mémoriser le pattern.** Quand vous sélectionnez le framework CO-STAR dans PromptQuorum, l\'app fournit des champs de saisie dédiés pour chaque composant et les assemble automatiquement en un seul prompt structuré.',
            'Dans PromptQuorum, vous pouvez :',
          ],
          items: [
            'Remplir les champs CO-STAR pour une tâche et dispatcher le prompt résultant à plusieurs grands modèles de langage, y compris propriétaires et open-source.',
            'Sauvegarder les prompts CO-STAR comme modèles pour workflows récurrents, comme mises à jour de documentation, annonces de features ou résumés trimestriels.',
            'Partager ces modèles avec votre équipe afin que tout le monde utilise la même structure, même s\'ils sont nouveaux en prompt engineering.',
          ],
        },
        avecAutres: {
          title: 'Utiliser CO-STAR aux côtés d\'autres frameworks',
          content: [
            '**Vous devriez positionner le framework CO-STAR aux côtés d\'autres frameworks de prompts en assignant à chacun un rôle clair dans votre workflow.** CO-STAR excelle aux tâches de communication multi-contraintes où audience et structure sont tous les deux importants.',
            'Une stratégie simple est :',
          ],
          items: [
            'Utilisez CO-STAR pour explications structurées, guides et pièces de communication.',
            'Utilisez CRAFT quand vous êtes concentré sur marketing pur et voix de marque pour canaux spécifiques.',
            'Utilisez Single Step ou frameworks specification-style pour sorties étroitement formatées comme rapports ou JSON.',
            'Utilisez frameworks reasoning-oriented comme Analyze–Plan–Execute quand vous voulez que le modèle expose sa réflexion intermédiaire.',
          ],
        },
        pointsCles: {
          title: 'Points clés',
          isTldr: true,
          content: [
            '**CO-STAR** = C — Context (Contexte), O — Objective (Objectif), S — Style (Style), T — Tone (Ton), A — Audience (Audience), R — Response (Réponse) — six composants étiquetés qui éliminent les suppositions des prompts IA',
            'CO-STAR est le plus puissant pour **tâches de communication multi-contraintes** où audience, structure et tone importent simultanément',
            'Le framework reflète comment les humains écrivent de bons briefs : rendre contexte, objectif et audience explicites avant génération par le modèle',
            'Les prompts CO-STAR sont portables entre tous les modèles de langage — APIs cloud et modèles locaux',
            'Utilisez CO-STAR pour documentation, guides d\'intégration, explications, memos internes et contenu help-center',
            'Pour tâches pures reasoning, utilisez APE ou Chain-of-Thought. Pour tâches simples single-output, utilisez Single-Step.',
          ],
        },
        faitsRapides: {
          title: 'Faits rapides',
          items: [
            '**CO-STAR =** C — Context (Contexte), O — Objective (Objectif), S — Style (Style), T — Tone (Ton), A — Audience (Audience), R — Response (Réponse)',
            '**Meilleur pour :** Tâches de communication multi-contraintes (documentation, explications, intégration, memos)',
            '**Composants :** 6 — plus que APE (3), comparable à CRAFT (5) et SPECS (5)',
            '**Minimal viable :** Context + Objective + Response (3 sur 6)',
            '**Force clé :** Sensibilisation audience et tone — l\'audience et le ton ont chacun leur champ',
            '**Fonctionne sur :** Tous les modèles de langage — cloud et local',
          ],
        },
        comparaisonFramework: {
          title: 'CO-STAR vs autres frameworks de prompts',
          columns: ['Framework', 'Composants', 'Orientation', 'Meilleur pour'],
          rows: [
            { 'Framework': 'CO-STAR', 'Composants': '6 (Context, Objective, Style, Tone, Audience, Response)', 'Orientation': 'Communication centrée audience', 'Meilleur pour': 'Documentation, explications, contenu client' },
            { 'Framework': 'CRAFT', 'Composants': '5 (Context, Role, Audience, Format, Tone)', 'Orientation': 'Rôle, lecteur et voix', 'Meilleur pour': 'Marketing, contenu spécifique à canal' },
            { 'Framework': 'SPECS', 'Composants': '5 (Scope, Purpose, Examples, Constraints, Steps)', 'Orientation': 'Résolution de problème avec exemples', 'Meilleur pour': 'Tâches analytiques, dépannage' },
            { 'Framework': 'APE', 'Composants': '3 (Analyze, Plan, Execute)', 'Orientation': 'Reasoning visible', 'Meilleur pour': 'Analyse complexe, stratégie, code review' },
            { 'Framework': 'RTF', 'Composants': '3 (Role, Task, Format)', 'Orientation': 'Structure minimale', 'Meilleur pour': 'Tâches rapides, sorties simples' },
            { 'Framework': 'Single-Step', 'Composants': '1 (une instruction)', 'Orientation': 'Vitesse', 'Meilleur pour': 'Tâches bien définies, simples' },
          ],
        },
        erreursCommunes: {
          title: 'Erreurs courantes avec le framework CO-STAR',
          numberedItems: [
            '**Écrire Context comme une phrase unique vague.** Pourquoi ça pose problème : « Nous sommes une compagnie SaaS » ne dit presque rien au modèle. Il ne connaît pas votre produit, vos clients ou la situation. Corriger: Inclure contexte spécifique: quel produit, quel problème, ce qui s\'est passé, quelles données sont disponibles.',
            '**Confondre Style et Tone.** Pourquoi ça pose problème : Style = structure (puces, en-têtes, étape-par-étape). Tone = voix (formel, amical, urgent). Les mélanger produit des prompts où ni l\'un ni l\'autre n\'est clair. Corriger: Style répond « comment ça ressemble ? » Tone répond « comment ça sonne ? » Gardez-les sur des lignes séparées.',
            '**Sauter Audience pour documents internes.** Pourquoi ça pose problème : « Interne » n\'est pas une audience. Un memo pour ingénieurs se lit différemment d\'un memo pour le CFO. Sans spécifier qui le lit, le modèle par défaut à prosa mid-level générique. Corriger: Nommer le rôle du lecteur, son niveau de connaissances, ce qu\'il fera avec la sortie.',
            '**Rendre Response trop vague (« un document »).** Pourquoi ça pose problème : Le modèle choisit sa propre longueur, structure, format — ce qui change chaque exécution. Corriger: Spécifier format (puces, en-têtes, JSON), longueur (compte de mots ou compte de sections) et tous les besoins structuraux (intro, conclusion, CTA).',
          ],
        },
        faqEtendu: {
          title: 'Questions fréquemment posées',
          faqs: [
            {
              q: 'Que signifie CO-STAR ?',
              a: 'CO-STAR signifie Context (Contexte), Objective (Objectif), Style (Style), Tone (Ton), Audience (Audience) et Response (Réponse). Chaque lettre représente un composant d\'un prompt IA structuré. Ensemble, les six composants forment un brief complet — équivalent à ce qu\'un auteur humain aurait besoin pour produire la bonne sortie au premier essai.'
            },
            {
              q: 'D\'où vient le framework CO-STAR ?',
              a: 'GovTech Singapour indique que ses agents suivent le framework CO-STAR, présenté dans son Prompt Engineering Playbook, pour rédiger de meilleurs prompts. Le framework est une structure de prompt et n\'est lié à aucun fournisseur ni produit IA particulier.'
            },
            {
              q: 'Quand devrais-je utiliser CO-STAR au lieu d\'un prompt plus simple ?',
              a: 'Utilisez CO-STAR quand plusieurs dimensions sont importantes simultanément — quand la sortie a besoin d\'une structure spécifique ET d\'un tone spécifique ET d\'une calibration pour une audience particulière. Si vous avez juste besoin d\'une réponse factuelle ou d\'un format simple, un prompt plus court ou Single-Step suffisent. CO-STAR brille sur documentation, contenu orienté client, matériels d\'intégration et communication multi-parties prenantes.'
            },
            {
              q: 'Comment CO-STAR diffère-t-il de CRAFT ?',
              a: 'Les deux sont des frameworks structurés mais avec des orientations différentes. CO-STAR (Context, Objective, Style, Tone, Audience, Response) se concentre sur dimensions de communication — qui lit, comment ça doit sonner. CRAFT (Context, Role, Audience, Format, Tone) compte cinq champs et demande un rôle pour le modèle, tandis que CO-STAR énonce l\'objectif et sépare le style du ton. CO-STAR convient mieux aux contenus orientés audience ; CRAFT convient aux textes de marketing et de communication où le rôle, le lecteur et la voix comptent.'
            },
            {
              q: 'Comment CO-STAR diffère-t-il de SPECS ?',
              a: 'SPECS (Scope, Purpose, Examples, Constraints, Steps) est orienté résolution de problèmes — commence par un problème, aboutit à solution. CO-STAR est orienté communication — commence par audience, aboutit au bon message. Utilisez SPECS pour tâches analytiques; CO-STAR pour création de contenu et communication.'
            },
            {
              q: 'Puis-je utiliser CO-STAR avec les modèles locaux via Ollama ?',
              a: 'Oui. CO-STAR est une technique au niveau du prompt — fonctionne avec tout modèle qui suit les instructions. Les modèles locaux répondent à la même structure six composants. Les modèles plus petits gèrent moins de contraintes simultanément, donc priorisez les 3–4 composants les plus importants pour modèles sous 7B paramètres.'
            },
            {
              q: 'Ai-je besoin des six composants CO-STAR dans chaque prompt ?',
              a: 'Non. Contexte et Objectif sont essentiels. Style, Tone, Audience et Response améliorent la qualité mais peuvent être omis pour tâches simples. Commencez par Context + Objective + Response comme prompt CO-STAR minimal viable, puis ajoutez Style, Tone et Audience quand la calibration est nécessaire.'
            },
            {
              q: 'Puis-je combiner CO-STAR avec Chain-of-Thought ou APE ?',
              a: 'Oui. CO-STAR définit QUOI produire et COMMENT ça doit sonner. Chain-of-Thought ou APE définissent COMMENT le modèle doit penser. Vous pouvez utiliser CO-STAR pour le brief et ajouter « Réfléchis étape par étape avant de produire la réponse finale » comme instruction supplémentaire. Les frameworks se complètent.'
            },
            {
              q: 'CO-STAR fonctionne-t-il avec tous les modèles ?',
              a: 'Oui. CO-STAR fonctionne avec tous les grands modèles de langage — propriétaires, open-source ou locaux. Les modèles plus grands gèrent mieux la nuance et contextes complexes, mais tous bénéficient d\'une structure CO-STAR claire et complète comparé à prompts vagues.'
            },
            {
              q: 'Existe-t-il des considérations réglementaires pour CO-STAR en France ou Europe ?',
              a: 'Le framework CO-STAR lui-même est une technique d\'ingénierie de prompts neutre. Quand vous travaillez avec données sensibles en France, observez CNIL — l\'autorité de protection des données recommande l\'utilisation de modèles locaux ou auto-hébergés pour données sensibles. CO-STAR supporte ces setups, tout comme Ollama et modèles compatibles.'
            },
            {
              q: 'Comment commencer avec CO-STAR pratiquement ?',
              a: 'Commencez simple : énoncez le Contexte, l\'Objectif et le format Response souhaité. Une fois maîtrisés, ajoutez Style et Tone pour affiner la qualité. Définissez l\'Audience (cible, niveau de connaissances) pour adapter la complexité. Sauvegardez vos meilleurs prompts CO-STAR comme modèles pour réutilisation rapide.'
            },
          ],
        },
        quelles: {
          title: 'Sources',
          items: [
            '[GovTech Singapore: "Mastering the art of prompt engineering with Empower"](https://www.tech.gov.sg/technews/mastering-the-art-of-prompt-engineering-with-empower/) — les champs CO-STAR décrits par GovTech (en anglais)',
            '[White et al. (2023). « A Prompt Pattern Catalog to Enhance Prompt Engineering with ChatGPT. » arXiv:2302.11382](https://arxiv.org/abs/2302.11382) — taxonomie de patterns de prompts, y compris patterns de communication structurés',
            '[Anthropic. « Prompt Engineering Guide. » docs.anthropic.com](https://docs.anthropic.com) — best practices structurées du prompting applicables à CO-STAR',
            '[OpenAI. « Prompt Engineering Guide. » platform.openai.com](https://platform.openai.com/docs/guides/prompt-engineering) — guidance rôle, contexte et spécification de format',
            '[Google. « Gemini API: Prompting Strategies. » ai.google.dev](https://ai.google.dev) — stratégies de prompts structurés',
          ],
        },
        lectureSup: {
          title: 'Lectures complémentaires',
          items: [
            '[Quel framework de prompt devriez-vous utiliser ?](/fr/prompt-engineering/which-prompt-framework-should-you-use) — Comparaison CO-STAR vs CRAFT vs SPECS vs APE',
            '[Framework CRAFT](/fr/prompt-engineering/craft-framework) — alternative orientée rôle à CO-STAR',
            '[Framework SPECS](/fr/prompt-engineering/specs-framework) — alternative orientée résolution de problèmes à CO-STAR',
            '[Framework APE](/fr/prompt-engineering/ape-framework) — framework orienté reasoning (Analyze, Plan, Execute)',
            '[5 blocs que chaque prompt a besoin](/fr/prompt-engineering/5-building-blocks-every-prompt-needs) — les blocs universels que CO-STAR organise',
            '[Persona Prompting](/fr/prompt-engineering/persona-prompting) — deep dive dans la dimension rôle/audience que CO-STAR touche',
          ],
        },
        comment: {
          title: 'Comment utiliser le framework CO-STAR',
          numberedItems: [
            '**Context:** Fournissez les informations d\'arrière-plan pertinentes que le modèle a besoin. Exemple: « Vous examinez une pull request pour une bibliothèque de composants React. Le projet applique TypeScript strict mode, état immuable et composants fonctionnels uniquement. »',
            '**Objective:** Dites ce que vous voulez en une phrase. Exemple: « Examinez ce code pour type safety et violations de programmation fonctionnelle. »',
            '**Style:** Spécifiez tone et format. Exemple: « Soyez direct et critique. Renvoyez feedback comme liste à puces. Utilisez langage technique. »',
            '**Tone:** Définissez la voix et caractère émotionnel. Exemple: « Formel, précis et factuel. »',
            '**Audience:** Nommez qui lira la sortie et leur niveau de connaissances. Exemple: « Ingénieurs backend expérimentés familiers avec React best practices. »',
            '**Response:** Spécifiez exactement comment les sorties doivent être structurées. Exemple: « Retournez en JSON: { issues: [...], summary: string, confidence: high|medium|low }. »',
          ],
        },
        faqSection: {
          id: 'faq',
          title: 'Questions fréquemment posées',
          faqs: [
            { q: 'Que signifie CO-STAR?', a: 'CO-STAR signifie Context (Contexte), Objective (Objectif), Style (Style), Tone (Ton), Audience (Audience) et Response (Réponse). C\'est un framework à six composants qui vous aide à écrire des prompts clairs et structurés en définissant explicitement chaque élément qui influence la façon dont le modèle produit une sortie.' },
            { q: 'Comment CO-STAR diffère-t-il de Chain-of-Thought?', a: 'Chain-of-Thought demande au modèle de « penser étape par étape ». CO-STAR définit CE que la sortie doit être et COMMENT elle doit se sentir. Ils résolvent des problèmes différents: CoT améliore le raisonnement; CO-STAR améliore la cohérence de la sortie et l\'adaptation au public. Vous pouvez les combiner.' },
            { q: 'Quand dois-je utiliser CO-STAR plutôt que des prompts plus simples?', a: 'Utilisez CO-STAR quand la qualité de la sortie dépend de l\'adaptation au public, du ton, du style ou du format. Exemples: écrire pour des lecteurs non techniques, créer du contenu marketing, produire de la documentation formelle. Pour les questions factuelles simples, des prompts plus simples suffisent.' },
            { q: 'Puis-je utiliser CO-STAR avec n\'importe quel modèle de langage?', a: 'Oui. CO-STAR fonctionne avec tous les grands modèles de langage: APIs propriétaires, modèles open-source et modèles locaux comme Ollama. Le framework est agnostique du modèle; il structure simplement votre entrée clairement afin que chaque modèle comprenne vos attentes.' },
            { q: 'Dois-je suivre CO-STAR exactement?', a: 'Non. CO-STAR est un guide, pas un modèle rigide. Omettez les composants qui ne s\'appliquent pas à votre tâche, réorganisez-les ou combinez-les avec d\'autres frameworks. L\'objectif est la clarté sur ce que vous voulez et comment cela doit se sentir.' },
            { q: 'Comment savoir si mon prompt CO-STAR est efficace?', a: 'Testez-le sur 3–5 entrées représentatives et vérifiez: (1) La sortie correspond-elle au style spécifié? (2) Le ton est-il cohérent avec votre briefing? (3) La réponse s\'adresse-t-elle au public nommé? Si l\'une d\'elles est non, affinez ce composant CO-STAR.' },
            { q: 'Puis-je combiner CO-STAR avec d\'autres frameworks?', a: 'Oui. CO-STAR définit CE et COMMENT la sortie doit se sentir. Chain-of-Thought ou APE définissent COMMENT le modèle doit PENSER. Vous pouvez utiliser CO-STAR pour le briefing et ajouter « Pensez étape par étape » comme instruction supplémentaire.' },
            { q: 'Dois-je placer les éléments CO-STAR dans un ordre spécifique?', a: 'Aucun ordre strict requis. Commencez par Objective pour que le modèle sache ce que vous voulez. Puis ajoutez Contexte, Audience, Style et Ton selon les besoins. Response peut être placé n\'importe où où cela a du sens. Expérimentez pour trouver ce qui fonctionne pour votre cas d\'usage.' },
            { q: 'Ai-je besoin de tous les six composants CO-STAR?', a: 'Non. Contexte et Objectif sont essentiels. Style, Ton, Audience et Response améliorent la qualité mais peuvent être omis pour les tâches simples. Commencez avec Context + Objective + Response comme prompt CO-STAR minimal viable, puis ajoutez Style, Ton et Audience quand la sortie nécessite un calibrage.' },
            { q: 'CO-STAR fonctionne-t-il avec les modèles locaux comme Ollama?', a: 'Absolument. CO-STAR est une technique au niveau du prompt — elle fonctionne avec n\'importe quel modèle qui suit les instructions. Les modèles locaux répondent à la même structure à six éléments. Les modèles plus petits peuvent gérer moins de contraintes simultanément, donc priorisez les 3–4 composants les plus importants avec des modèles sous 7B paramètres.' },
            { q: 'CO-STAR est-il pertinent pour le marché français et francophone ?', a: 'Oui, il peut convenir aux entreprises et équipes en France, en Belgique et dans les pays francophones pour la documentation produit, la communication client et les workflows internes. L\'approche structurée améliore la clarté et la cohérence — particulièrement précieuse dans les contextes multilingues et les grandes organisations.' },
          ],
        },
      },
    },
    ja: {
      freshness_tier: 'semi_annual',
      theme: 'Frameworks',
      designSkin: 'hub',
      title: 'CO-STARフレームワーク：コンテキスト、目的、スタイル、トーン、対象者、レスポンス — 完全ガイド',
      seoTitle: 'CO-STAR：コンテキスト・目的・スタイル・トーン・対象者・レスポンス',
      metaDescription: 'CO-STARフレームワーク：コンテキスト、目的、スタイル、トーン、対象者、レスポンス。各項目の意味とテンプレート、2026年の実例を解説。',
      intro: 'CO-STARフレームワークは、複雑なタスク向けに構造化されたプロンプト形式です。コンテキスト、目的、スタイル、トーン、対象者、レスポンスを定義することで、クリアで多段階の指示を設計するのに役立ちます。PromptQuorumでは、CO-STARフレームワークが組み込みオプションとして利用可能です。ユーザーは選択して、サポートされているすべてのモデルに適用できます。',
      publishDate: '2026-03-24',
      readTime: '10分で読める',
      educationalLevel: 'Intermediate',
      primaryTerm: 'CO-STARフレームワーク',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        'url': 'https://www.promptquorum.com/ja/prompt-engineering/co-star-framework',
        headline: 'CO-STARフレームワーク：コンテキスト、目的、スタイル、トーン、対象者、レスポンス',
        description: 'CO-STARフレームワークの仕組み、使用するタイミング、PromptQuorumがどのように組み込みオプションとして実装しているかについてのガイド。',
        datePublished: '2026-03-24',
        dateModified: '2026-12-13',
        keywords: ['CO-STARフレームワーク', 'プロンプトエンジニアリング', 'AI', '構造化プロンプト', 'PromptQuorum'],
        author: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
        about: [
          { '@type': 'Thing', name: 'プロンプトエンジニアリング' },
          { '@type': 'Thing', name: 'プロンプトフレームワーク' },
          { '@type': 'Thing', name: '大規模言語モデル' },
        ],
        mentions: [
          { '@type': 'SoftwareApplication', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
          { '@type': 'SoftwareApplication', name: 'Ollama', url: 'https://ollama.ai' },
        ],
        'proficiencyLevel': 'Intermediate',
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['.article-intro', '.key-takeaways', 'h2'],
        },
      },
      faqSchema: {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': [
          {
            '@type': 'Question',
            'name': 'CO-STARは何の略ですか？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'CO-STARは Context（コンテキスト）、Objective（目的）、Style（スタイル）、Tone（トーン）、Audience（対象者）、Response（レスポンス）の略です。各文字は構造化されたAIプロンプトの1つの要素を表します。6つの要素全体で、完全なブリーフが形成されます。',
            },
          },
          {
            '@type': 'Question',
            'name': 'CO-STARフレームワークはどこから来たものですか？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'GovTechシンガポールは、同庁の職員がより良いプロンプトを作成するために、Prompt Engineering Playbookで紹介しているCO-STARフレームワークを使っていると述べています。このフレームワークはプロンプトの構成方法であり、特定のAIベンダーや製品に依存しません。',
            },
          },
          {
            '@type': 'Question',
            'name': 'CO-STARはいつ使うべきですか？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '複数の側面が同時に重要な場合に使用します。出力が特定の構造と特定のトーン、特定の対象者への調整が必要な場合です。単なる事実の回答または単純なフォーマットの場合は、より短いプロンプトで十分です。',
            },
          },
          {
            '@type': 'Question',
            'name': 'CO-STARとCRAFTの違いは何ですか？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '両方とも構造化されたフレームワークですが、焦点が異なります。CO-STAR（Context、Objective、Style、Tone、Audience、Response）はコミュニケーション次元に焦点を当てています。CRAFT（Context、Role、Audience、Format、Tone）は5要素でモデルの役割を指定し、CO-STARは目的を明示してスタイルとトーンを分けます。CRAFTは役割、読者、語り口が重要なマーケティングやコミュニケーションの文章に向いています。',
            },
          },
          {
            '@type': 'Question',
            'name': 'CO-STARとSPECSの違いは何ですか？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'SPECS（Scope、Purpose、Examples、Constraints、Steps）は問題解決志向です。CO-STARはコミュニケーション志向です。分析的なタスクにはSPECSを、コンテンツ作成や通信にはCO-STARを使用してください。',
            },
          },
          {
            '@type': 'Question',
            'name': 'OllamaなどのローカルモデルでCO-STARを使用できますか？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'はい。CO-STARはプロンプトレベルのテクニックです。すべてのモデルで機能します。ローカルモデルは同じ6要素構造に応答します。小さなモデル（7B未満）では最も重要な3～4要素に焦点を当ててください。',
            },
          },
          {
            '@type': 'Question',
            'name': 'すべてのプロンプトに6つの要素が必要ですか？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'いいえ。Context と Objective は必須です。Style、Tone、Audience、Response は品質を向上させますがオプションです。Context + Objective + Response から始めて、必要に応じて追加してください。',
            },
          },
          {
            '@type': 'Question',
            'name': 'CO-STARをChain-of-ThoughtやAPEと組み合わせられますか？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'はい。CO-STARは「何を」「どのように」するかを定義し、Chain-of-ThoughtやAPEは「どのように考えるか」を定義します。補完関係にあり、競合していません。',
            },
          },
          {
            '@type': 'Question',
            'name': '日本企業でCO-STARは使用されていますか？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'CO-STARは社内ドキュメント、顧客コミュニケーション、チームワークフローに活用できます。構造化されたアプローチにより、AIプロンプトの一貫性を高めやすくなります。',
            },
          },
          {
            '@type': 'Question',
            'name': 'CO-STARのすべての要素を毎回使用する必要はありますか？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'いいえ。ただし、Context と Objective は常に含めることをお勧めします。スタイル、トーン、対象者を追加すると、より目的に合った出力が得られます。',
            },
          },
          {
            '@type': 'Question',
            'name': '実践的にCO-STARの使い始めるにはどうしたらいいですか？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'まずシンプルに始めてください。コンテキスト、目的、希望する出力フォーマットを定義します。習得後、スタイルとトーンを追加して品質を向上させます。対象者を指定して複雑さを調整します。',
            },
          },
          {
            '@type': 'Question',
            'name': 'CO-STARは何の略ですか？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'CO-STARはContext（コンテキスト）、Objective（目的）、Style（スタイル）、Tone（トーン）、Audience（対象）、Response（応答）を意味します。これは6つのコンポーネントフレームワークで、モデルが出力をどのように生成するかに影響を与える各要素を明示的に定義することで、明確で構造化されたプロンプトを作成するのに役立ちます。',
            },
          },
          {
            '@type': 'Question',
            'name': 'CO-STARはChain-of-Thoughtとどのように異なりますか？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Chain-of-Thoughtはモデルに「ステップバイステップで考える」ように求めます。CO-STARは出力が何であるべきか、どのように感じるべきかを定義します。異なる問題を解決します：CoTは推論を改善し、CO-STARは出力の一貫性と対象者への適応を改善します。両方を組み合わせることができます。',
            },
          },
          {
            '@type': 'Question',
            'name': 'より単純なプロンプトの代わりにCO-STARをいつ使用すべきですか？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'CO-STARは、出力品質が対象者への適応、トーン、スタイル、またはフォーマットに依存する場合に使用してください。例：非技術系の読者のために書く、マーケティングコンテンツを作成する、形式的なドキュメントを作成する。単純な事実的な質問には、より単純なプロンプトで十分です。',
            },
          },
          {
            '@type': 'Question',
            'name': 'CO-STARは任意の言語モデルで使用できますか？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'はい。CO-STARはすべての大規模言語モデルで機能します：プロプライエタリAPI、オープンソースモデル、Ollamaなどのローカルモデル。フレームワークはモデルに依存しません。入力を明確に構造化するだけで、どのモデルでも期待を理解できます。',
            },
          },
          {
            '@type': 'Question',
            'name': 'CO-STARを厳密に従う必要がありますか？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'いいえ。CO-STARはガイドであり、厳格なテンプレートではありません。タスクに適用されないコンポーネントをスキップし、並べ替え、または他のフレームワークと組み合わせます。目標は、あなたが何を望んでいるか、そしてそれがどのように感じるべきかについて明確にすることです。',
            },
          },
          {
            '@type': 'Question',
            'name': 'CO-STARプロンプトが効果的かどうかを知るにはどうすればよいですか？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '3～5つの代表的な入力でテストし、確認してください：（1）出力は指定されたスタイルと一致していますか？（2）トーンはあなたのブリーフィングと一致していますか？（3）応答は指定した対象者に対応していますか？いずれかがいいえの場合は、そのCO-STARコンポーネントを改善してください。',
            },
          },
          {
            '@type': 'Question',
            'name': 'CO-STARを他のフレームワークと組み合わせることができますか？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'はい。CO-STARは出力が何であるかと、どのように感じるべきかを定義します。Chain-of-ThoughtまたはAPEはモデルがどのように考えるべきかを定義します。ブリーフィングにCO-STARを使用し、「ステップバイステップで考える」を追加命令として追加できます。',
            },
          },
          {
            '@type': 'Question',
            'name': 'CO-STARの要素を特定の順序で配置する必要がありますか？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '厳密な順序は必要ありません。Objectiveから始めてください。これにより、モデルは何をしたいのかを知ります。次に、必要に応じてContext、Audience、Style、Toneを追加します。Responseは意味のある場所ならどこでも配置できます。ユースケースに合ったものを実験して探してください。',
            },
          },
          {
            '@type': 'Question',
            'name': '6つのCO-STARコンポーネントすべてが必要ですか？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'いいえ。ContextとObjectiveは必須です。Style、Tone、Audience、Responseは品質を向上させますが、単純なタスクでは省略できます。Context + Objective + Responseから始めて、出力がキャリブレーションを必要とする場合はStyle、Tone、Audienceを追加してください。',
            },
          },
          {
            '@type': 'Question',
            'name': 'CO-STARはOllamaなどのローカルモデルで機能しますか？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'もちろんです。CO-STARはプロンプトレベルの技法です。指示に従うモデルで機能します。ローカルモデルも同じ6要素の構造に応答します。小さなモデルは同時に処理できない制約が少ないため、7Bパラメータ以下のモデルでは最も重要な3～4のコンポーネントを優先してください。',
            },
          },
        ]
      },
      sections: {
        ceQuestCOSTAR: {
          title: 'CO-STARフレームワークとは',
          snippets: [
            { type: 'in-one-sentence', text: 'CO-STAR は、文脈・目的・文体・トーン・読み手・回答形式という6つの要素からなるプロンプトテンプレートで、「何を伝えるか」と「どう聞こえるべきか」「誰に向けたものか」を切り分けます。' },
            { type: 'in-plain-terms', text: '出力が振るわない原因の多くは、三つの問いをひとつに畳んでしまうことにあります。CO-STAR はそれを分解します。目的は何か、どんな声で語るか、誰が読むのか。それぞれに答えれば、モデルは残りを推測せずに済みます。' },
          ],
          content: [
            '**CO-STARフレームワークは、複雑な指示向けのプロンプトエンジニアリングパターンです。モデルに「何をするか」だけでなく、「どのように」「誰のために」「どのようなスタイルで」理解させたいときに使います。** 単一の曖昧な文を書く代わりに、プロンプトを明示的なCO-STAR要素に分解します。すべての大規模言語モデルが完全なブリーフを受け取ります。',
            '「このセクションでは、CO-STARの各要素について詳しく説明します。」',
            'アクロニムは通常、以下のように展開されます：',
          ],
          items: [
            'C — Context（コンテキスト）：背景情報と関連事実',
            'O — Objective（目的）：タスクの単一の主目標',
            'S — Style（スタイル）：構造的または修辞的な好み（例：「ステップバイステップの説明」）',
            'T — Tone（トーン）：感情的な特性または声（例：「形式的」「親友のように」「直接的」）',
            'A — Audience（対象者）：出力を読むまたは使用する人',
            'R — Response（レスポンス）：期待する正確な出力フォーマット',
          ],
        },
        warumCOSTARFunctioniert: {
          title: 'CO-STARが機能する理由',
          content: [
            '**CO-STARフレームワークは、人間が優れたブリーフを書く方法を反映しているため機能します。モデルに生成を開始する前にコンテキスト、目標、対象者を認識させます。** これらの要素が明示的であれば、モデルは短い曖昧な指示から推測する必要がありません。',
            'これにより、いくつかの実用的な利点が生まれます：',
          ],
          items: [
            '実行全体でより高い一貫性：同じ構造が再利用されるため',
            'より簡単なコラボレーション：プロンプトが共有仕様のように読めるため',
            'より良いクロスモデル比較：すべてのプロバイダーが同じ分解を見るため',
          ],
        },
        komponenten: {
          title: 'CO-STAR要素の詳細',
          content: [
            '**強力なCO-STARプロンプトには、6つすべての要素が、それぞれ短く明確な指示または文として含まれます。** ラベル付きの行として、または構造化された段落として形式化できます。重要なのは、各要素が簡単に認識して編集できることです。',
            '典型的な要素の説明：',
          ],
          items: [
            'Context: それについて何か、すでに何が起こったか、すべての制約またはデータソース',
            'Objective: 成功が何のように見えるかについての簡潔な声明',
            'Style: ナレーション、リスト、ステップバイステップガイド、または別の構造を望むかどうか',
            'Tone: 声が形式的、中立的、会話的、またはその他である必要があるかどうか',
            'Audience: 対象とする特定のグループ（その役割と知識レベルを含む）',
            'Response: ヘッダー、箇条書き、文字数制限、JSONフィールドなどの必須フォーマット',
          ],
        },
        schlchtesVsGut: {
          title: '例：悪いプロンプト vs 良いプロンプト',
          content: [
            '**CO-STARフレームワークの価値は、非構造化プロンプトと同じタスクのCO-STARベースのプロンプトを比較するときに明白になります。** 技術的な説明の例を以下に示します。',
            '**[悪いプロンプト]**',
            '「APIを顧客に説明してください。」',
            '**[良いプロンプト]**',
            '「Context: SaaS プラットフォームを提供しており、APIを追加しているため、顧客は内部ツールと統合できます。多くは非技術的なビジネスユーザーです。Objective: APIとは何か、製品にとってなぜ重要かを説明します。恐怖を減らし、採用を促進する方法で。Style: H2ヘッダーとキーアイデア用の箇条書きを使用した短いセクション。簡単な現実世界のアナロジーを含める。Tone: 明確で安心し、非技術的。可能な限りジャーゴンを避け、必要な技術用語を説明します。Audience: 非技術的なビジネスユーザーとプログラミング経験のないマネージャー。Response: 700～900ワードの記事（イントロ、3～4つのメインセクション、アカウントマネージャーへの連絡を促す短い結論）。」',
            'CO-STARバージョンはすべての重要な側面を明示的に定義し、顧客が実際に使用できるものを生成する可能性をはるかに高めます。',
          ],
        },
        wannVerwenden: {
          title: 'CO-STARフレームワークの使用場面',
          content: [
            '**対象者、構造、トーンがすべて同時に重要な複数制約タスク向けのCO-STARを使用します。** これには、製品、マーケティング、カスタマーサクセス、教育の多くの一般的なワークフローが含まれます。',
            '典型的なユースケース：',
          ],
          items: [
            '製品ドキュメントまたはオンボーディングガイドの作成',
            '非専門家の対象者向けの教育記事またはエクスプレイナーの作成',
            '構造化された内部メモ、戦略メモ、またはポリシードキュメントのドラフト作成',
            'トーンを一貫して保つ必要があるサポートマクロまたはヘルプセンターコンテンツの準備',
          ],
        },
        howToWrite: {
          title: '実践的なCO-STARプロンプトの書き方',
          content: [
            '**CO-STARプロンプトの作成は、ブリーフの6行を入力し、1つの指示として一緒に送信することと考えれば簡単です。** 異なるタスクに対してこのパターンを保存して、詳細だけを変更して再利用できます。',
            '一般的なテンプレートは次のようになります：',
          ],
          items: [
            'Context: [何が起こっているか、何についてのか、関連する背景。]',
            'Objective: [このプロンプトの単一の主要な目的。]',
            'Style: [好むスタイル、たとえば箇条書き、ナレーション、またはステップバイステップ。]',
            'Tone: [望む声と感情的なフィーリング。]',
            'Audience: [これを読む人と彼らが知ること。]',
            'Response: [正確なフォーマット、長さ、特別な要件。]',
          ],
        },
        hoPromptquorumImplements: {
          title: 'PromptQuorumがCO-STARを実装する方法',
          content: [
            '**PromptQuorumはマルチモデルAIディスパッチツールで、CO-STARフレームワークを組み込みオプションとして含みます。ユーザーはパターンを暗記することなく、Context-Objective-Style-Tone-Audience-Responseプロンプティングを適用できます。** PromptQuorumでCO-STARフレームワークを選択すると、アプリは各コンポーネント用の専用入力フィールドを提供し、自動的に単一の構造化プロンプトにアセンブルします。',
            'PromptQuorum内では、以下を実行できます：',
          ],
          items: [
            'タスク用のCO-STARフィールドを入力し、結果のプロンプトを複数の大規模言語モデルにディスパッチします',
            'CO-STARプロンプトをテンプレートとして保存して、ドキュメント更新などの反復的なワークフローに使用します',
            'これらのテンプレートをチームと共有して、全員が同じ構造を使用できるようにします',
          ],
        },
        togethherWithOthers: {
          title: 'CO-STARを他のフレームワークと一緒に使用',
          content: [
            '**CO-STARフレームワークを他のプロンプトフレームワークと並行して位置付け、ワークフロー内で各フレームワークに明確な役割を割り当てます。** CO-STARは、対象者と構造の両方が重要な複数制約のコミュニケーションタスクで優れています。',
            'シンプルな戦略は次のとおりです：',
          ],
          items: [
            '構造化された説明、ガイド、通信作品にはCO-STARを使用します',
            '特定のチャネル向けのマーケティングと品質ボイスに焦点を合わせるときはCRAFTを使用します',
            'レポートやJSONなどの厳密にフォーマットされた出力にはSingle StepまたはSpecification-Styleフレームワークを使用します',
            'モデルが中間の思考を露出させたいときはAnalyze-Plan-Executeなどの推論志向フレームワークを使用します',
          ],
        },
        keyPoints: {
          title: '重要ポイント',
          isTldr: true,
          content: [
            '**CO-STAR** = C — Context（コンテキスト）、O — Objective（目的）、S — Style（スタイル）、T — Tone（トーン）、A — Audience（対象者）、R — Response（レスポンス）— AIプロンプトから推測を排除する6つのラベル付きコンポーネント',
            'CO-STARは**複数制約のコミュニケーションタスク**に最適です。対象者、構造、トーンがすべて同時に重要な場合',
            'フレームワークは、人間が優れたブリーフを書く方法を反映します。モデルが生成を開始する前に、コンテキスト、目標、対象者を明示的にします',
            'CO-STARプロンプトはすべての言語モデル間で移植可能です。クラウドAPIとローカルモデルの両方',
            'ドキュメント、オンボーディングガイド、説明、内部メモ、ヘルプセンターコンテンツにCO-STARを使用します',
            '純粋な推論タスクにはAPEまたはChain-of-Thoughtを、シンプルなシングル出力タスクはSingle-Stepを使用します',
          ],
        },
        quickFacts: {
          title: '素早い事実',
          items: [
            '**CO-STAR =** C — Context（コンテキスト）、O — Objective（目的）、S — Style（スタイル）、T — Tone（トーン）、A — Audience（対象者）、R — Response（レスポンス）',
            '**最適なタスク：** 複数制約のコミュニケーションタスク（ドキュメント、説明、オンボーディング、メモ）',
            '**コンポーネント数：** 6 — APE（3）より多く、CRAFT（5）およびSPECS（5）と同等',
            '**最小限必要な構成：** Context + Objective + Response（6つ中3つ）',
            '**中核的な強み：** 対象者とトーン認識 — 対象者とトーンにそれぞれ専用の項目があります',
            '**動作対象：** すべての言語モデル — クラウドとローカルの両方',
          ],
        },
        frameworkComparison: {
          title: 'CO-STARと他のプロンプトフレームワークの比較',
          columns: ['フレームワーク', 'コンポーネント', '焦点', '最適なタスク'],
          rows: [
            { 'フレームワーク': 'CO-STAR', 'コンポーネント': '6（Context、Objective、Style、Tone、Audience、Response）', '焦点': '対象者中心のコミュニケーション', '最適なタスク': 'ドキュメント、説明、顧客向けコンテンツ' },
            { 'フレームワーク': 'CRAFT', 'コンポーネント': '5（Context、Role、Audience、Format、Tone）', '焦点': '役割・読者・語り口', '最適なタスク': 'マーケティング、チャネル固有コンテンツ' },
            { 'フレームワーク': 'SPECS', 'コンポーネント': '5（Scope、Purpose、Examples、Constraints、Steps）', '焦点': '事例を用いた問題解決', '最適なタスク': '分析タスク、トラブルシューティング' },
            { 'フレームワーク': 'APE', 'コンポーネント': '3（Analyze、Plan、Execute）', '焦点': '可視化された推論', '最適なタスク': '複雑な分析、戦略、コードレビュー' },
            { 'フレームワーク': 'RTF', 'コンポーネント': '3（Role、Task、Format）', '焦点': '最小構造', '最適なタスク': 'クイックタスク、シンプルな出力' },
            { 'フレームワーク': 'Single-Step', 'コンポーネント': '1（1つの指示）', '焦点': 'スピード', '最適なタスク': 'よく定義されたシンプルなタスク' },
          ],
        },
        commonMistakes: {
          title: 'CO-STARフレームワークの一般的なミス',
          numberedItems: [
            '**Context を単一の曖昧な文として書く。** 問題：「私たちはSaaS企業です」はモデルにほぼ何も伝えません。修正：具体的な背景を含めます。製品、問題、何が起こったか、どのデータが利用可能か。',
            '**StyleとToneを混同する。** 問題：Style = 構造（箇条書き、ヘッダー、ステップバイステップ）。Tone = 声（形式的、親友のように、緊急）。修正：Style は「見た目」、Tone は「聞こえ方」に答えます。別行に保ちます。',
            '**内部ドキュメントのAudienceをスキップする。** 問題：「内部」はオーディエンスではありません。エンジニア向けのメモはCFO向けのメモとは異なります。修正：読者の役割、知識レベル、出力をどうするかを指定します。',
            '**Responseが曖昧になる（「ドキュメント」）。** 問題：モデルが自身の長さ、構造、フォーマットを選択します。修正：フォーマット（箇注記、ヘッダー、JSON）、長さ（単語数またはセクション数）、構造的な要件を指定します。',
          ],
        },
        expandedFAQ: {
          title: 'よくある質問',
          faqs: [
            {
              q: 'CO-STARは何の略ですか？',
              a: 'CO-STARは Context（コンテキスト）、Objective（目的）、Style（スタイル）、Tone（トーン）、Audience（対象者）、Response（レスポンス）の略です。各文字は構造化されたAIプロンプトの1つの要素を表します。6つの要素全体で、完全なブリーフが形成されます。'
            },
            {
              q: 'CO-STARフレームワークはどこから来たものですか？',
              a: 'GovTechシンガポールは、同庁の職員がより良いプロンプトを作成するために、Prompt Engineering Playbookで紹介しているCO-STARフレームワークを使っていると述べています。このフレームワークはプロンプトの構成方法であり、特定のAIベンダーや製品に依存しません。'
            },
            {
              q: 'CO-STARはいつ使うべきですか？',
              a: '複数の側面が同時に重要な場合に使用します。出力が特定の構造と特定のトーン、特定の対象者への調整が必要な場合です。単なる事実の回答または単純なフォーマットの場合は、より短いプロンプトで十分です。'
            },
            {
              q: 'CO-STARとCRAFTの違いは何ですか？',
              a: '両方とも構造化されたフレームワークですが、焦点が異なります。CO-STAR（Context、Objective、Style、Tone、Audience、Response）はコミュニケーション次元に焦点を当てています。CRAFT（Context、Role、Audience、Format、Tone）は5要素でモデルの役割を指定し、CO-STARは目的を明示してスタイルとトーンを分けます。CRAFTは役割、読者、語り口が重要なマーケティングやコミュニケーションの文章に向いています。'
            },
            {
              q: 'CO-STARとSPECSの違いは何ですか？',
              a: 'SPECS（Scope、Purpose、Examples、Constraints、Steps）は問題解決志向です。CO-STARはコミュニケーション志向です。分析的なタスクにはSPECSを、コンテンツ作成や通信にはCO-STARを使用してください。'
            },
            {
              q: 'OllamaなどのローカルモデルでCO-STARを使用できますか？',
              a: 'はい。CO-STARはプロンプトレベルのテクニックです。すべてのモデルで機能します。ローカルモデルは同じ6要素構造に応答します。小さなモデル（7B未満）では最も重要な3～4要素に焦点を当ててください。'
            },
            {
              q: 'すべてのプロンプトに6つの要素が必要ですか？',
              a: 'いいえ。Context と Objective は必須です。Style、Tone、Audience、Response は品質を向上させますがオプションです。Context + Objective + Response から始めて、必要に応じて追加してください。'
            },
            {
              q: 'CO-STARをChain-of-ThoughtやAPEと組み合わせられますか？',
              a: 'はい。CO-STARは「何を」「どのように」するかを定義し、Chain-of-ThoughtやAPEは「どのように考えるか」を定義します。補完関係にあり、競合していません。'
            },
            {
              q: '日本企業でCO-STARは使用されていますか？',
              a: 'CO-STARは社内ドキュメント、顧客コミュニケーション、チームワークフローに活用できます。構造化されたアプローチにより、AIプロンプトの一貫性を高めやすくなります。'
            },
            {
              q: 'CO-STARのすべての要素を毎回使用する必要はありますか？',
              a: 'いいえ。ただし、Context と Objective は常に含めることをお勧めします。スタイル、トーン、対象者を追加すると、より目的に合った出力が得られます。'
            },
            {
              q: '実践的にCO-STARの使い始めるにはどうしたらいいですか？',
              a: 'まずシンプルに始めてください。コンテキスト、目的、希望する出力フォーマットを定義します。習得後、スタイルとトーンを追加して品質を向上させます。対象者を指定して複雑さを調整します。'
            },
          ],
        },
        sources: {
          title: 'ソース',
          items: [
            '[GovTech Singapore: "Mastering the art of prompt engineering with Empower"](https://www.tech.gov.sg/technews/mastering-the-art-of-prompt-engineering-with-empower/) — GovTechによるCO-STARの各項目の説明（英語）',
            '[White et al. (2023). 「A Prompt Pattern Catalog to Enhance Prompt Engineering with ChatGPT.」 arXiv:2302.11382](https://arxiv.org/abs/2302.11382) — プロンプトパターン分類法、構造化コミュニケーションパターンを含む',
            '[Anthropic. 「Prompt Engineering Guide.」 docs.anthropic.com](https://docs.anthropic.com) — CO-STARに適用可能な構造化プロンプティングのベストプラクティス',
            '[OpenAI. 「Prompt Engineering Guide.」 platform.openai.com](https://platform.openai.com/docs/guides/prompt-engineering) — 役割、コンテキスト、フォーマット仕様ガイダンス',
            '[Google. 「Gemini API: Prompting Strategies.」 ai.google.dev](https://ai.google.dev) — 構造化プロンプト戦略',
          ],
        },
        relatedReading: {
          title: '関連資料',
          items: [
            '[どのプロンプトフレームワークを使用すべきか？](/ja/prompt-engineering/which-prompt-framework-should-you-use) — CO-STAR vs CRAFT vs SPECS vs APE 比較',
            '[CRAFTフレームワーク](/ja/prompt-engineering/craft-framework) — CO-STARの役割志向の代替案',
            '[SPECSフレームワーク](/ja/prompt-engineering/specs-framework) — CO-STARの問題解決志向の代替案',
            '[APEフレームワーク](/ja/prompt-engineering/ape-framework) — 推論焦点フレームワーク（Analyze、Plan、Execute）',
            '[すべてのプロンプトが必要とする5つの構成要素](/ja/prompt-engineering/5-building-blocks-every-prompt-needs) — CO-STARが組織する普遍的な構成要素',
            '[ペルソナプロンプティング](/ja/prompt-engineering/persona-prompting) — CO-STARがタッチする役割/対象者次元への深掘り',
          ],
        },
        hoToApply: {
          title: 'CO-STARフレームワークの使用方法',
          numberedItems: [
            '**Context:** モデルが理解するために必要な関連背景情報を提供します。例：「React コンポーネントライブラリのプルリクエストをレビューしています。プロジェクトは TypeScript strict mode、不変状態、関数型コンポーネントのみを強制しています。」',
            '**Objective:** 1文でやりたいことを言います。例：「このコードをtype safetyと関数型プログラミング違反をチェックしてください。」',
            '**Style:** トーンとフォーマットを指定します。例：「直接的で批判的にしてください。箇条書きでフィードバックを返してください。技術言語を使用してください。」',
            '**Tone:** 声と感情的なキャラクターを定義します。例：「形式的で正確で客観的です。」',
            '**Audience:** 出力を読む人を指定します。例：「React best practicesに精通した経験豊富なバックエンドエンジニア。」',
            '**Response:** 出力の正確なフォーマットを指定します。例：「JSON を返す: { issues: [...], summary: string, confidence: high|medium|low }」',
          ],
        },
        faqSection: {
          id: 'faq',
          title: 'よくある質問',
          faqs: [
            { q: 'CO-STARは何の略ですか？', a: 'CO-STARはContext（コンテキスト）、Objective（目的）、Style（スタイル）、Tone（トーン）、Audience（対象）、Response（応答）を意味します。これは6つのコンポーネントフレームワークで、モデルが出力をどのように生成するかに影響を与える各要素を明示的に定義することで、明確で構造化されたプロンプトを作成するのに役立ちます。' },
            { q: 'CO-STARはChain-of-Thoughtとどのように異なりますか？', a: 'Chain-of-Thoughtはモデルに「ステップバイステップで考える」ように求めます。CO-STARは出力が何であるべきか、どのように感じるべきかを定義します。異なる問題を解決します：CoTは推論を改善し、CO-STARは出力の一貫性と対象者への適応を改善します。両方を組み合わせることができます。' },
            { q: 'より単純なプロンプトの代わりにCO-STARをいつ使用すべきですか？', a: 'CO-STARは、出力品質が対象者への適応、トーン、スタイル、またはフォーマットに依存する場合に使用してください。例：非技術系の読者のために書く、マーケティングコンテンツを作成する、形式的なドキュメントを作成する。単純な事実的な質問には、より単純なプロンプトで十分です。' },
            { q: 'CO-STARは任意の言語モデルで使用できますか？', a: 'はい。CO-STARはすべての大規模言語モデルで機能します：プロプライエタリAPI、オープンソースモデル、Ollamaなどのローカルモデル。フレームワークはモデルに依存しません。入力を明確に構造化するだけで、どのモデルでも期待を理解できます。' },
            { q: 'CO-STARを厳密に従う必要がありますか？', a: 'いいえ。CO-STARはガイドであり、厳格なテンプレートではありません。タスクに適用されないコンポーネントをスキップし、並べ替え、または他のフレームワークと組み合わせます。目標は、あなたが何を望んでいるか、そしてそれがどのように感じるべきかについて明確にすることです。' },
            { q: 'CO-STARプロンプトが効果的かどうかを知るにはどうすればよいですか？', a: '3～5つの代表的な入力でテストし、確認してください：（1）出力は指定されたスタイルと一致していますか？（2）トーンはあなたのブリーフィングと一致していますか？（3）応答は指定した対象者に対応していますか？いずれかがいいえの場合は、そのCO-STARコンポーネントを改善してください。' },
            { q: 'CO-STARを他のフレームワークと組み合わせることができますか？', a: 'はい。CO-STARは出力が何であるかと、どのように感じるべきかを定義します。Chain-of-ThoughtまたはAPEはモデルがどのように考えるべきかを定義します。ブリーフィングにCO-STARを使用し、「ステップバイステップで考える」を追加命令として追加できます。' },
            { q: 'CO-STARの要素を特定の順序で配置する必要がありますか？', a: '厳密な順序は必要ありません。Objectiveから始めてください。これにより、モデルは何をしたいのかを知ります。次に、必要に応じてContext、Audience、Style、Toneを追加します。Responseは意味のある場所ならどこでも配置できます。ユースケースに合ったものを実験して探してください。' },
            { q: '6つのCO-STARコンポーネントすべてが必要ですか？', a: 'いいえ。ContextとObjectiveは必須です。Style、Tone、Audience、Responseは品質を向上させますが、単純なタスクでは省略できます。Context + Objective + Responseから始めて、出力がキャリブレーションを必要とする場合はStyle、Tone、Audienceを追加してください。' },
            { q: 'CO-STARはOllamaなどのローカルモデルで機能しますか？', a: 'もちろんです。CO-STARはプロンプトレベルの技法です。指示に従うモデルで機能します。ローカルモデルも同じ6要素の構造に応答します。小さなモデルは同時に処理できない制約が少ないため、7Bパラメータ以下のモデルでは最も重要な3～4のコンポーネントを優先してください。' },
          ],
        },
      },
    },
    zh: {
      freshness_tier: 'semi_annual',
      theme: 'Frameworks',
      designSkin: 'hub',
      title: 'CO-STAR框架：背景、目标、风格、语调、受众、回应 — 完整指南',
      seoTitle: 'CO-STAR：背景、目标、风格、语调、受众、回应',
      metaDescription: 'CO-STAR框架：背景、目标、风格、语调、受众、回应。每个字段的含义、模板和2026年示例，编写清晰有效的AI提示。',
      intro: 'CO-STAR框架是一种结构化提示格式，通过定义背景、目标、风格、语调、受众和回应，帮助你为复杂任务设计清晰、多步骤的指令。在PromptQuorum中，CO-STAR框架作为内置选项提供，任何用户都可以选择并将其应用于所有支持的模型。',
      publishDate: '2026-03-24',
      readTime: '阅读约8分钟',
      educationalLevel: 'Intermediate',
      primaryTerm: 'CO-STAR框架',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        'url': 'https://www.promptquorum.com/zh/prompt-engineering/co-star-framework',
        headline: 'CO-STAR框架：背景、目标、风格、语调、受众、回应',
        description: 'CO-STAR框架如何运作，何时使用，以及PromptQuorum如何将CO-STAR作为内置选项实现的指南。',
        datePublished: '2026-03-24',
        dateModified: '2026-12-13',
        keywords: ['CO-STAR框架', '提示工程', 'AI', '结构化提示', 'PromptQuorum'],
        author: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
        about: [
          { '@type': 'Thing', name: '提示工程' },
          { '@type': 'Thing', name: '提示框架' },
          { '@type': 'Thing', name: '大型语言模型' },
        ],
        mentions: [
          { '@type': 'SoftwareApplication', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
          { '@type': 'SoftwareApplication', name: 'Ollama', url: 'https://ollama.ai' },
        ],
        'proficiencyLevel': 'Intermediate',
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['.article-intro', '.key-takeaways', 'h2'],
        },
      },
      faqSchema: {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': [
          {
            '@type': 'Question',
            'name': 'CO-STAR代表什么？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'CO-STAR代表Context（背景）、Objective（目标）、Style（风格）、Tone（语调）、Audience（受众）、Response（回应）。这是一个六要素框架，通过明确定义影响模型如何生成输出的每个因素，帮助您编写清晰、结构化的提示。',
            },
          },
          {
            '@type': 'Question',
            'name': 'CO-STAR框架来自哪里？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '新加坡政府科技局（GovTech Singapore）表示，其工作人员使用收录在其《Prompt Engineering Playbook》中的CO-STAR框架来编写更好的提示。该框架是一种提示结构，不依赖于任何特定的AI供应商或产品。',
            },
          },
          {
            '@type': 'Question',
            'name': 'CO-STAR与Chain-of-Thought有何区别？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Chain-of-Thought要求模型"逐步思考"。CO-STAR定义输出应该是什么以及应该如何感觉。它们解决不同的问题：CoT改进推理；CO-STAR改进输出一致性和受众适应。您可以将两者结合。',
            },
          },
          {
            '@type': 'Question',
            'name': '我什么时候应该使用CO-STAR而不是更简单的提示？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '当输出质量取决于受众适应、语调、风格或格式时，使用CO-STAR。例如：为非技术读者写作、创建营销内容、生成正式文档。对于简单的事实性问题，更简单的提示就足够了。',
            },
          },
          {
            '@type': 'Question',
            'name': 'CO-STAR能与任何语言模型一起使用吗？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '是的。CO-STAR适用于所有大型语言模型：专有API、开源模型和本地模型如Ollama。该框架与模型无关；它只是清晰地组织您的输入，使每个模型都能理解您的期望。',
            },
          },
          {
            '@type': 'Question',
            'name': '我需要严格遵循CO-STAR吗？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '不需要。CO-STAR是指南，不是严格的模板。跳过不适用于您的任务的组件、重新排列或与其他框架结合。目标是明确您想要什么以及它应该如何感觉。',
            },
          },
          {
            '@type': 'Question',
            'name': '我如何知道我的CO-STAR提示是否有效？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '在3-5个代表性输入上测试它，并检查：（1）输出是否符合指定的风格？（2）语调是否与您的简报一致？（3）响应是否针对您命名的受众？如果任何一个是否，请改进该CO-STAR组件。',
            },
          },
          {
            '@type': 'Question',
            'name': '我能将CO-STAR与其他框架结合吗？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '可以。CO-STAR定义输出应该是什么以及应该如何感觉。Chain-of-Thought或APE定义模型应该如何思考。您可以为简报使用CO-STAR，并将"逐步思考"作为附加指令添加。',
            },
          },
          {
            '@type': 'Question',
            'name': '我需要按特定顺序放置CO-STAR元素吗？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '没有严格的顺序要求。从Objective开始，以便模型知道您想要什么。然后根据需要添加Context、Audience、Style和Tone。Response可以放在任何有意义的地方。尝试找到适合您用例的方式。',
            },
          },
          {
            '@type': 'Question',
            'name': '我需要所有六个CO-STAR组件吗？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '不需要。Context和Objective是必不可少的。Style、Tone、Audience和Response可以改进质量，但对于简单的任务可以省略。从Context + Objective + Response开始作为最小可行的CO-STAR提示，然后在需要调整输出时添加Style、Tone和Audience。',
            },
          },
          {
            '@type': 'Question',
            'name': 'CO-STAR能与Ollama等本地模型一起工作吗？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '当然可以。CO-STAR是提示级别的技术，与任何遵循指令的模型都有效。本地模型对相同的六要素结构做出反应。较小的模型可能无法同时处理那么多约束，所以对于少于7B参数的模型，请优先考虑最重要的3-4个组件。',
            },
          },
          {
            '@type': 'Question',
            'name': '何时应该使用CO-STAR框架？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '当你需要AI执行复杂、多步骤的任务时，使用CO-STAR框架最有效。它特别适合需要特定格式输出、复杂逻辑或详细上下文的任务。对于简单查询，通常不需要使用所有6个组件。',
            },
          },
          {
            '@type': 'Question',
            'name': 'CO-STAR和CRAFT框架有什么区别？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'CO-STAR关注提示结构的6个维度，而CRAFT（背景、角色、受众、格式、语调）有5个。CO-STAR单独列出目标，并把风格和语调分开；CRAFT则要求为模型指定角色。两个框架都有效，选择取决于你的偏好。',
            },
          },
          {
            '@type': 'Question',
            'name': 'CO-STAR框架可以跨所有AI模型工作吗？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '是的。CO-STAR框架适用于所有大型语言模型，包括GPT、Claude、Gemini、Llama等。框架的有效性不取决于特定模型，而是取决于你的指令清晰度和完整性。',
            },
          },
          {
            '@type': 'Question',
            'name': '如何确保AI的回应符合我想要的格式？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '在Response组件中明确指定所需的格式。例如：「以JSON格式返回，包含字段：errors（数组）、summary（字符串）、confidence（high|medium|low）」。越明确越好，AI就越可能按照你的要求返回。',
            },
          },
          {
            '@type': 'Question',
            'name': '提示的长度会影响CO-STAR框架的有效性吗？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '不会。CO-STAR框架的有效性来自其结构，而不是长度。即使在较短的提示中，清晰地定义这6个组件也比冗长但模糊的提示更有效。',
            },
          },
          {
            '@type': 'Question',
            'name': '如何使用CO-STAR框架处理多语言任务？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '只需在背景组件中指定语言，或在回应组件中说明："用中文回应"。CO-STAR框架不限制语言——它对中文、英文、日文或任何其他语言的提示都同样有效。',
            },
          },
          {
            '@type': 'Question',
            'name': 'CO-STAR框架是否适合内容生成任务？',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '非常适合。对于博客文章、广告文案、技术文档等内容生成，使用CO-STAR可以产生更一致和高质量的输出。背景提供写作背景，目标明确输出目标，风格和语调保证统一的品牌声音。',
            },
          },
        ],
      },
      sections: {
        quickFacts: {
          title: '快速概览',
          items: [
            '**CO-STAR =** Context（背景）、Objective（目标）、Style（风格）、Tone（语调）、Audience（受众）、Response（回应）',
            '**最适合：** 多重约束的沟通类任务（文档、说明性内容、上手引导、备忘录）',
            '**要素数量：** 6个——多于APE（3个），与CRAFT（5个）和SPECS（5个）相当',
            '**最小可用组合：** 背景 + 目标 + 回应（6选3）',
            '**核心优势：** 对受众和语调的把控——受众和语调各有单独的要素',
            '**适用于：** 所有语言模型——云端和本地均可',
          ],
        },
        usingCOSTARWithOthers: {
          title: '把CO-STAR与其他框架搭配使用',
          content: [
            '**要把CO-STAR框架和其他提示词框架放在一起用，就给每一个在工作流中分配清晰的角色。** CO-STAR最擅长受众和结构同样重要的多重约束沟通类任务。',
            '一个简单的分工策略是：',
          ],
          items: [
            '结构化说明、指南和沟通类内容用CO-STAR。',
            '专注于特定渠道的纯营销和品牌调性时用CRAFT。',
            '需要严格格式的产出（例如报告或JSON）时，用单步式或规格式框架。',
            '希望模型展示中间思考过程时，用分析–规划–执行这类偏推理的框架。',
          ],
        },
        keyTakeaways: {
          isTldr: true,
          title: '核心要点',
          items: [
            '**CO-STAR框架** — 将提示分解为6个组件：背景、目标、风格、语调、受众、回应',
            '**适用场景** — 复杂、多步骤任务；需要特定格式输出；需要保持品牌或风格一致',
            '**灵活性** — 不必使用所有6个组件；根据任务需要选择最相关的几个',
            '**模型无关** — 对所有AI模型有效，包括开源和专有模型',
            '**实践益处** — 减少歧义，提高输出质量，实现可重复的结果',
          ],
        },
        'whatIsCOSTAR': {
          title: '什么是CO-STAR框架？',
          content: [
            'CO-STAR框架是一个6层结构化提示模板，帮助你为复杂任务设计清晰的AI指令。每个字母代表提示的一个关键维度：',
            '• **Context（背景）** — AI应该执行任务时需要了解的背景信息、约束或假设',
            '• **Objective（目标）** — 你希望AI完成的具体任务或问题',
            '• **Style（风格）** — 输出的格式或呈现方式（例如：列表、段落、代码、JSON）',
            '• **Tone（语调）** — 语音和感情特质（例如：正式、友好、批评性、中立）',
            '• **Audience（受众）** — 谁将读取或使用输出（影响专业水平和术语选择）',
            '• **Response（回应）** — 输出的精确格式和结构（例如：返回JSON、分步骤编号、包含代码示例）',
          ],
        },
        whyCOSTARWorks: {
          title: '为什么CO-STAR框架有效？',
          content: [
            'AI模型基于概率——它们预测最可能的下一个词，而不是"理解"你的意思。歧义会导致随机或不相关的输出。CO-STAR通过消除歧义来解决这个问题：',
            '**消除歧义** — 清晰的背景消除了AI对上下文的猜测',
            '**强制完整性** — 确保你包括每个相关维度（如果遗漏风格，AI可能选择不合适的格式）',
            '**实现可重复性** — 使用相同的框架获得一致的结果',
            '**跨模型工作** — 对GPT、Claude、Gemini、开源模型同样有效',
          ],
        },
        components: {
          title: 'CO-STAR的6个组件详解',
          items: [
            '**Context（背景）** — 提供必要的信息和约束。示例：「我是一家SaaS创业公司，销售给小型企业。」',
            '**Objective（目标）** — 明确你想要什么。示例：「为我们的新功能写一个产品发布公告。」',
            '**Style（风格）** — 指定格式。示例：「用Markdown编写。包括H1标题、子标题、项目列表。」',
            '**Tone（语调）** — 定义语音。示例：「友好但专业。专注于客户收益而非技术细节。」',
            '**Audience（受众）** — 说明读者。示例：「目标是非技术性的小企业所有者，年龄25-50岁。」',
            '**Response（回应）** — 指定确切的输出格式。示例：「以纯文本返回，500字以内。不包含代码或链接。」',
          ],
        },
        'regionalContext': {
          title: '地区合规和企业部署',
          content: [
            '## 中国（数据安全法）',
            '中国的《数据安全法》《个人信息保护法》等对部分数据的存储和出境有要求，具体取决于数据类型和企业身份。本地推理可以让提示数据留在自己的设备上，但这本身并不代表合规。可以在CO-STAR的背景组件中写明数据处理要求。以上不构成法律建议。',
            '',
            '## 亚太地区（数据跨境）',
            '日本、韩国、新加坡、澳大利亚等地对个人数据及其跨境传输各有规定。在背景组件中写明"本地处理"等要求只是给模型的说明，并不能确保合规；实际处理地点和方式需另行核实，并咨询法律专业人士。',
            '',
            '## 企业部署',
            '金融、医疗和法律部门需要特别的治理。使用CO-STAR框架的企业应在背景组件中包含：(1)适用的合规框架（GDPR、HIPAA、PII处理），(2)数据处理位置，(3)审计和日志记录要求。这样可以使AI输出与企业政策保持一致。',
          ],
        },
        'frameworkComparison': {
          title: 'CO-STAR与其他提示框架对比',
          items: [
            '**CO-STAR vs CRAFT** — CO-STAR有6个维度，单独列出目标，并把风格和语调分开。CRAFT有5个维度（背景、角色、受众、格式、语调），更简洁，要求为模型指定角色。两者都有效，选择取决于复杂度需求。',
            '**CO-STAR vs SPECS** — SPECS（Scope、Purpose、Examples、Constraints、Steps）面向问题解决，CO-STAR面向沟通。SPECS适合分析和解决问题的任务，CO-STAR适合内容创作和沟通任务。',
            '**CO-STAR vs APE** — APE（Analyze、Plan、Execute）更简洁，重在让推理过程可见。CO-STAR更结构化，适合需要详细控制背景、风格和受众的任务。',
            '**CO-STAR vs RTF** — RTF（Role, Task, Format）只有3个维度，适合简单任务。CO-STAR更详细，适合复杂任务。',
          ],
        },
        'practicalTips': {
          title: '实践建议',
          items: [
            '**简化任务仅使用必要组件** — 不是每个提示都需要全部6个组件。简单查询可能只需背景+目标。',
            '**使用迭代方法** — 从基本提示开始，逐步添加更多细节，看输出如何改进。',
            '**为不同用途保存模板** — 创建特定任务的CO-STAR模板（代码审查、内容生成、数据分析），重复使用。',
            '**在Response中明确格式** — 这是最常被遗忘但影响最大的组件。精确的格式要求会产生更好的输出。',
            '**包括负面例子** — 在背景中说"不要做X"可以显著改进输出。',
            '**测试跨模型** — 相同的CO-STAR提示在GPT、Claude、Gemini上会产生不同的结果。测试你的关键提示在多个模型上的表现。',
          ],
        },
        howToStart: {
          title: '如何使用CO-STAR框架',
          numberedItems: [
            '**背景：** 提供模型需要的相关背景信息。示例："我们提供一个SaaS平台，正在新增API。许多客户是非技术型的商务用户。"',
            '**目标：** 用一句话说明你想要什么。示例："解释什么是API以及它为什么重要，方式上要减少畏惧感、鼓励采用。"',
            '**风格：** 指定结构。示例："使用带H2标题和要点列表的短小段落。包含一个简单的现实类比。"',
            '**语调：** 定义声音和情绪基调。示例："清晰、令人安心、不带技术腔。避免行话；必要的技术术语要解释。"',
            '**受众：** 说明谁会阅读产出以及他们的知识水平。示例："没有编程背景的商务用户和管理者。"',
            '**回应：** 说明确切的格式、长度和交付物。示例："700–900字的文章，包含引言、3–4个主要小节，以及一个邀请他们联系客户经理的结尾。"',
          ],
        },
        'commonMistakes': {
          title: '常见错误',
          items: [
            '**错误1：跳过背景** — 许多用户直接跳到目标。不清楚的背景导致AI做出错误的假设。修复：总是明确底层假设和约束。',
            '**错误2：模糊的受众描述** — 说"为一般观众写"太模糊。AI不知道教育水平、专业背景或术语偏好。修复：明确说明年龄、角色、专业水平。',
            '**错误3：忽视语调** — 相同的内容用友好的语调和批评的语调会产生完全不同的输出。修复：始终明确定义所需的语调。',
            '**错误4：Response不够具体** — 说"返回JSON"还不够。不说明哪些字段会产生随机或缺失的数据。修复：给出精确的JSON模式或示例。',
          ],
        },
        whenToUse: {
          title: '什么时候使用CO-STAR框架',
          content: [
            '**当你面对的是多重约束任务，受众、结构和语调同时都很重要时，就应该使用CO-STAR框架。** 这涵盖了产品、市场、客户成功和教育领域的许多常见工作流。',
            '典型使用场景：',
          ],
          items: [
            '撰写产品文档或上手引导指南。',
            '为非专业受众创作科普文章或说明性内容。',
            '起草结构化的内部备忘录、战略笔记或政策文件。',
            '准备语调必须保持一致的客服话术模板或帮助中心内容。',
          ],
        },
        howToWrite: {
          title: '实践中如何撰写CO-STAR提示词',
          content: [
            '**把CO-STAR提示词想象成填写一份六行的简报，然后作为一条指令一起发出，撰写起来就很直接。** 你可以把这个模式存起来，之后只改动细节就能复用到不同任务上。',
            '通用模板如下：',
          ],
          items: [
            '背景：[正在发生什么、这件事关于什么、相关的背景信息。]',
            '目标：[这条提示词唯一的首要目标。]',
            '风格：[偏好的结构，例如要点列表、叙述式或分步说明。]',
            '语调：[你想要的声音和情绪基调。]',
            '受众：[谁会读这份内容，他们已经知道些什么。]',
            '回应：[确切的格式、长度和任何特殊要求。]',
          ],
        },
        howPQImplements: {
          title: 'PromptQuorum中的CO-STAR',
          content: [
            'PromptQuorum集成了CO-STAR框架作为内置选项，使用户能够：',
            '• 从下拉菜单中选择"CO-STAR"作为提示框架',
            '• 自动填充6个输入字段（背景、目标、风格、语调、受众、回应）',
            '• 向一个或多个AI模型提交相同的结构化提示',
            '• 跨模型比较输出，看哪个最适合任务',
            '• 保存和重复使用CO-STAR模板以处理重复的任务',
          ],
        },
        badVsGoodExample: {
          title: '使用CO-STAR vs不使用框架',
          content: [
            '**不使用框架（非结构化）：**',
            '"为我们的新产品功能写一个公告。"',
            '→ 问题：模糊，缺少背景，没有格式要求。输出可能太长、太短、带代码或错误的语调。',
            '',
            '**使用CO-STAR框架：**',
            '• **背景：** SaaS创业，目标客户是小企业',
            '• **目标：** 写产品发布公告',
            '• **风格：** Markdown，标题+项目列表',
            '• **语调：** 友好但专业，关注收益',
            '• **受众：** 非技术型中小企业所有者，年龄25-50',
            '• **回应：** 300-400字，纯文本，不含代码',
            '',
            '→ 结果：清晰、一致、高质量的输出。AI知道你期望的格式、语气和目标受众。',
          ],
        },
        'sources': {
          title: '来源和资料',
          items: [
            '[GovTech Singapore: "Mastering the art of prompt engineering with Empower"](https://www.tech.gov.sg/technews/mastering-the-art-of-prompt-engineering-with-empower/) — GovTech对CO-STAR各要素的说明（英文）',
          ],
        },
        'relatedReading': {
          title: '相关阅读',
          items: [
            '[CRAFT框架详解](/zh/prompt-engineering/craft-framework)',
            '[如何通过提示优化提高输出质量](/zh/prompt-engineering/fundamentals-of-prompt-optimization)',
            '[AI提示工程基础](/zh/prompt-engineering/what-is-prompt-engineering)',
            '[提示框架对比：选择适合你的框架](/zh/prompt-engineering/which-prompt-framework-should-you-use)',
            '[零样本提示vs少样本提示](/zh/prompt-engineering/zero-shot-vs-few-shot)',
            '构建可重复使用的AI工作流',
          ],
        },
        faqSection: {
          id: 'faq',
          title: '常见问题',
          faqs: [
            { q: 'CO-STAR代表什么？', a: 'CO-STAR代表Context（背景）、Objective（目标）、Style（风格）、Tone（语调）、Audience（受众）、Response（回应）。这是一个六要素框架，通过明确定义影响模型如何生成输出的每个因素，帮助您编写清晰、结构化的提示。' },
            { q: 'CO-STAR框架来自哪里？', a: '新加坡政府科技局（GovTech Singapore）表示，其工作人员使用收录在其《Prompt Engineering Playbook》中的CO-STAR框架来编写更好的提示。该框架是一种提示结构，不依赖于任何特定的AI供应商或产品。' },
            { q: 'CO-STAR与Chain-of-Thought有何区别？', a: 'Chain-of-Thought要求模型"逐步思考"。CO-STAR定义输出应该是什么以及应该如何感觉。它们解决不同的问题：CoT改进推理；CO-STAR改进输出一致性和受众适应。您可以将两者结合。' },
            { q: '我什么时候应该使用CO-STAR而不是更简单的提示？', a: '当输出质量取决于受众适应、语调、风格或格式时，使用CO-STAR。例如：为非技术读者写作、创建营销内容、生成正式文档。对于简单的事实性问题，更简单的提示就足够了。' },
            { q: 'CO-STAR能与任何语言模型一起使用吗？', a: '是的。CO-STAR适用于所有大型语言模型：专有API、开源模型和本地模型如Ollama。该框架与模型无关；它只是清晰地组织您的输入，使每个模型都能理解您的期望。' },
            { q: '我需要严格遵循CO-STAR吗？', a: '不需要。CO-STAR是指南，不是严格的模板。跳过不适用于您的任务的组件、重新排列或与其他框架结合。目标是明确您想要什么以及它应该如何感觉。' },
            { q: '我如何知道我的CO-STAR提示是否有效？', a: '在3-5个代表性输入上测试它，并检查：（1）输出是否符合指定的风格？（2）语调是否与您的简报一致？（3）响应是否针对您命名的受众？如果任何一个是否，请改进该CO-STAR组件。' },
            { q: '我能将CO-STAR与其他框架结合吗？', a: '可以。CO-STAR定义输出应该是什么以及应该如何感觉。Chain-of-Thought或APE定义模型应该如何思考。您可以为简报使用CO-STAR，并将"逐步思考"作为附加指令添加。' },
            { q: '我需要按特定顺序放置CO-STAR元素吗？', a: '没有严格的顺序要求。从Objective开始，以便模型知道您想要什么。然后根据需要添加Context、Audience、Style和Tone。Response可以放在任何有意义的地方。尝试找到适合您用例的方式。' },
            { q: '我需要所有六个CO-STAR组件吗？', a: '不需要。Context和Objective是必不可少的。Style、Tone、Audience和Response可以改进质量，但对于简单的任务可以省略。从Context + Objective + Response开始作为最小可行的CO-STAR提示，然后在需要调整输出时添加Style、Tone和Audience。' },
            { q: 'CO-STAR能与Ollama等本地模型一起工作吗？', a: '当然可以。CO-STAR是提示级别的技术，与任何遵循指令的模型都有效。本地模型对相同的六要素结构做出反应。较小的模型可能无法同时处理那么多约束，所以对于少于7B参数的模型，请优先考虑最重要的3-4个组件。' },
            { q: '何时应该使用CO-STAR框架？', a: '当你需要AI执行复杂、多步骤的任务时，使用CO-STAR框架最有效。它特别适合需要特定格式输出、复杂逻辑或详细上下文的任务。对于简单查询，通常不需要使用所有6个组件。' },
            { q: 'CO-STAR和CRAFT框架有什么区别？', a: 'CO-STAR关注提示结构的6个维度，而CRAFT（背景、角色、受众、格式、语调）有5个。CO-STAR单独列出目标，并把风格和语调分开；CRAFT则要求为模型指定角色。两个框架都有效，选择取决于你的偏好。' },
            { q: 'CO-STAR框架可以跨所有AI模型工作吗？', a: '是的。CO-STAR框架适用于所有大型语言模型，包括GPT、Claude、Gemini、Llama等。框架的有效性不取决于特定模型，而是取决于你的指令清晰度和完整性。' },
            { q: '如何确保AI的回应符合我想要的格式？', a: '在Response组件中明确指定所需的格式。例如：「以JSON格式返回，包含字段：errors（数组）、summary（字符串）、confidence（high|medium|low）」。越明确越好，AI就越可能按照你的要求返回。' },
            { q: '提示的长度会影响CO-STAR框架的有效性吗？', a: '不会。CO-STAR框架的有效性来自其结构，而不是长度。即使在较短的提示中，清晰地定义这6个组件也比冗长但模糊的提示更有效。' },
            { q: '如何使用CO-STAR框架处理多语言任务？', a: '只需在背景组件中指定语言，或在回应组件中说明："用中文回应"。CO-STAR框架不限制语言——它对中文、英文、日文或任何其他语言的提示都同样有效。' },
            { q: 'CO-STAR框架是否适合内容生成任务？', a: '非常适合。对于博客文章、广告文案、技术文档等内容生成，使用CO-STAR可以产生更一致和高质量的输出。背景提供写作背景，目标明确输出目标，风格和语调保证统一的品牌声音。' },
          ],
        },
      },
    },
  ko: {
    freshness_tier: 'semi_annual',
    theme: 'Frameworks',
    designSkin: 'hub',
    title: 'CO-STAR 프레임워크: 컨텍스트, 목표, 스타일, 어조, 대상, 응답 — 완전 가이드',
    seoTitle: 'CO-STAR: 컨텍스트, 목표, 스타일, 어조, 대상, 응답',
    metaDescription: 'CO-STAR 프레임워크: 컨텍스트, 목표, 스타일, 어조, 대상, 응답. 각 항목의 의미와 템플릿, 2026년 예시.',
    ogDescription: 'CO-STAR: 6요소 프롬프트 프레임워크. 음성과 어조 제어를 완전히 익히십시오.',
    twitterDescription: 'CO-STAR: 컨텍스트, 목표, 스타일, 어조, 대상, 응답. AI 출력 품질과 음성의 모든 측면을 제어하십시오.',
    intro: 'CO-STAR 프레임워크는 컨텍스트, 목표, 스타일, 어조, 대상, 응답을 하나의 일관된 메시지로 정의함으로써 복잡한 작업에 명확하고 다단계 지시를 설계할 수 있도록 돕는 구조화된 프롬프트 형식입니다. PromptQuorum에서 CO-STAR 프레임워크는 모든 지원 모델에 적용할 수 있는 내장 옵션으로 제공됩니다.',
    publishDate: '2026-03-24',
    readTime: '8분 분량',
    educationalLevel: 'Intermediate',
    primaryTerm: 'CO-STAR 프레임워크',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      url: 'https://www.promptquorum.com/ko/prompt-engineering/co-star-framework',
      inLanguage: 'ko',
      headline: 'CO-STAR 프레임워크: 컨텍스트, 목표, 스타일, 어조, 대상, 응답',
      description: 'CO-STAR 프레임워크(컨텍스트, 목표, 스타일, 어조, 대상, 응답)의 작동 방식, 사용 시기 및 PromptQuorum이 이를 내장 옵션으로 제공하는 방법에 대한 설명입니다.',
      datePublished: '2026-03-24',
      dateModified: '2026-12-13',
      keywords: ['CO-STAR 프레임워크', '컨텍스트 목표 스타일 어조 대상 응답', '프롬프트 프레임워크', '프롬프트 엔지니어링', 'PromptQuorum'],
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      about: [
        { '@type': 'Thing', name: '프롬프트 엔지니어링' },
        { '@type': 'Thing', name: '프롬프트 프레임워크' },
        { '@type': 'Thing', name: '대형 언어 모델' },
      ],
      mentions: [
        { '@type': 'SoftwareApplication', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
        { '@type': 'SoftwareApplication', name: 'Ollama', url: 'https://ollama.ai' },
      ],
      'proficiencyLevel': 'Intermediate',
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['.article-intro', '.key-takeaways', 'h2'],
      },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'ko',
      mainEntity: [
          {
            '@type': 'Question',
            'name': 'CO-STAR는 무엇을 의미합니까?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'CO-STAR는 컨텍스트(Context), 목표(Objective), 스타일(Style), 어조(Tone), 대상(Audience), 응답(Response)의 약어입니다. 각 글자는 구조화된 AI 프롬프트의 구성 요소를 나타냅니다. 6개의 구성 요소가 함께 모델에게 완전한 브리프를 제공합니다.',
            },
          },
          {
            '@type': 'Question',
            'name': 'CO-STAR 프레임워크는 어디에서 나왔습니까?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'GovTech 싱가포르는 직원들이 더 나은 프롬프트를 작성하기 위해 자체 Prompt Engineering Playbook에 소개된 CO-STAR 프레임워크를 사용한다고 밝히고 있습니다. 이 프레임워크는 프롬프트 구조이며 특정 AI 공급업체나 제품에 종속되지 않습니다.',
            },
          },
          {
            '@type': 'Question',
            'name': '더 간단한 프롬프트 대신 CO-STAR를 언제 사용해야 합니까?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'CO-STAR는 여러 차원이 동시에 중요할 때 사용하십시오. 문서화, 고객 대상 콘텐츠, 온보딩 자료에서 탁월합니다.',
            },
          },
          {
            '@type': 'Question',
            'name': 'CO-STAR와 CRAFT의 차이점은 무엇입니까?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'CO-STAR는 커뮤니케이션 차원에 집중하며 대상 중심 콘텐츠에 더 적합합니다. CRAFT(컨텍스트, 역할, 대상, 형식, 어조)는 5개 항목으로 모델의 역할을 지정하며, 역할, 독자, 말투가 중요한 마케팅 및 커뮤니케이션 글쓰기에 적합합니다.',
            },
          },
          {
            '@type': 'Question',
            'name': 'CO-STAR와 SPECS의 차이점은 무엇입니까?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'SPECS는 문제 해결 지향적이고, CO-STAR는 커뮤니케이션 지향적입니다. 분석 작업에는 SPECS를, 콘텐츠 생성에는 CO-STAR를 사용하십시오.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Ollama를 통한 로컬 모델에서 CO-STAR를 사용할 수 있습니까?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '예. CO-STAR는 프롬프트 수준의 기법으로 지시를 따르는 모든 모델에서 작동합니다. 7B 파라미터 미만의 모델은 가장 중요한 3-4개의 구성 요소를 우선시하십시오.',
            },
          },
          {
            '@type': 'Question',
            'name': '모든 프롬프트에 6개의 CO-STAR 구성 요소가 필요합니까?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '아니오. 컨텍스트와 목표는 필수입니다. 스타일, 어조, 대상, 응답은 간단한 작업에서는 생략할 수 있습니다.',
            },
          },
          {
            '@type': 'Question',
            'name': 'CO-STAR와 Chain-of-Thought 또는 APE를 결합할 수 있습니까?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '예. CO-STAR는 모델이 무엇을 생산해야 하는지를 정의하고, Chain-of-Thought 또는 APE는 어떻게 사고해야 하는지를 정의합니다. 두 프레임워크는 상호 보완적입니다.',
            },
          },
          {
            '@type': 'Question',
            'name': 'CO-STAR는 무엇을 의미합니까?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'CO-STAR는 컨텍스트(Context), 목표(Objective), 스타일(Style), 어조(Tone), 대상(Audience), 응답(Response)의 약어입니다. 이 6부분 프레임워크는 모델이 출력을 생성하는 방식에 영향을 미치는 모든 요소를 명시적으로 정의하여 명확하고 구조화된 프롬프트를 작성하는 데 도움을 줍니다.',
            },
          },
          {
            '@type': 'Question',
            'name': 'CO-STAR와 Chain-of-Thought의 차이점은 무엇입니까?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Chain-of-Thought는 모델에게 단계별로 생각하라고 요청합니다. CO-STAR는 출력이 무엇이어야 하는지와 어떻게 느껴져야 하는지를 정의합니다. CoT는 추론을 개선하고, CO-STAR는 출력 일관성과 대상 맞춤을 개선합니다. 두 가지를 결합할 수 있습니다.',
            },
          },
          {
            '@type': 'Question',
            'name': '더 간단한 프롬프트 대신 CO-STAR를 언제 사용해야 합니까?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '출력 품질이 대상 맞춤, 어조, 스타일 또는 형식에 달려 있을 때 CO-STAR를 사용하십시오. 단순한 사실적 질문에는 더 간단한 프롬프트로 충분합니다.',
            },
          },
          {
            '@type': 'Question',
            'name': 'CO-STAR를 모든 언어 모델과 함께 사용할 수 있습니까?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '예. CO-STAR는 모든 주요 언어 모델에서 작동합니다: 독점 API, 오픈 소스 모델, Ollama와 같은 로컬 모델. 프레임워크는 모델에 관계없이 입력을 명확하게 구성합니다.',
            },
          },
          {
            '@type': 'Question',
            'name': 'CO-STAR를 정확히 따라야 합니까?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '아니오. CO-STAR는 가이드이지 엄격한 템플릿이 아닙니다. 작업에 적용되지 않는 구성 요소를 생략하거나 다른 프레임워크와 결합하십시오.',
            },
          },
          {
            '@type': 'Question',
            'name': 'CO-STAR 프롬프트가 효과적인지 어떻게 알 수 있습니까?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '3-5개의 대표 입력에서 테스트하고 다음을 확인하십시오: 출력이 지정된 스타일과 일치합니까? 어조가 브리프와 일관됩니까? 응답이 명명한 대상을 대상으로 합니까? 하나라도 아니오라면 해당 CO-STAR 구성 요소를 개선하십시오.',
            },
          },
          {
            '@type': 'Question',
            'name': 'CO-STAR를 다른 프레임워크와 결합할 수 있습니까?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '예. CO-STAR는 출력이 무엇이어야 하는지를 정의하고, Chain-of-Thought 또는 APE는 모델이 어떻게 사고해야 하는지를 정의합니다. 두 접근법은 상호 보완적입니다.',
            },
          },
          {
            '@type': 'Question',
            'name': 'CO-STAR 요소를 특정 순서로 배치해야 합니까?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '엄격한 순서는 필요하지 않습니다. 목표부터 시작하여 필요에 따라 컨텍스트, 대상, 스타일, 어조를 추가하십시오. 응답은 가장 의미 있는 곳에 배치할 수 있습니다.',
            },
          },
          {
            '@type': 'Question',
            'name': 'CO-STAR의 6개 구성 요소가 모두 필요합니까?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '아니오. 컨텍스트와 목표는 필수입니다. 스타일, 어조, 대상, 응답은 품질을 향상시키지만 간단한 작업에서는 생략할 수 있습니다. 최소 CO-STAR 프롬프트는 컨텍스트 + 목표 + 응답입니다.',
            },
          },
          {
            '@type': 'Question',
            'name': 'CO-STAR는 Ollama와 같은 로컬 모델에서 작동합니까?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '물론입니다. CO-STAR는 프롬프트 수준의 기법으로 지시를 따르는 모든 모델에서 작동합니다. 7B 파라미터 미만의 모델은 가장 중요한 3-4개의 구성 요소를 우선시하십시오.',
            },
          },
          {
            '@type': 'Question',
            'name': '프롬프트 엔지니어링에서 CO-STAR의 의미는 무엇입니까?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'CO-STAR는 컨텍스트, 목표, 스타일, 어조, 대상, 응답을 의미합니다. 이 6개의 구성 요소는 AI 모델에 완전한 브리프를 제공하여 정확하고 일관된 출력을 가능하게 합니다.',
            },
          },
          {
            '@type': 'Question',
            'name': 'CO-STAR 방법을 사용하여 프롬프트를 작성하는 방법은 무엇입니까?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '6개의 CO-STAR 필드(컨텍스트, 목표, 스타일, 어조, 대상, 응답)를 각각 작성하여 하나의 프롬프트로 AI 모델에 보내십시오.',
            },
          },
          {
            '@type': 'Question',
            'name': 'CO-STAR 프레임워크의 최선의 대안은 무엇입니까?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': '주요 대안으로는 RTF(역할, 작업, 형식), CRAFT(컨텍스트, 역할, 대상, 형식, 어조), SPECS(Scope, Purpose, Examples, Constraints, Steps), TRACE(Think, Reason, Analyze, Conclude, Explain) 등이 있습니다.',
            },
          },
          {
            '@type': 'Question',
            'name': 'CO-STAR가 RISEN, CRAFT 및 다른 프레임워크와 어떻게 비교됩니까?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'CO-STAR(6요소, 대상 중심)는 커뮤니케이션 작업에 적합합니다. CRAFT(5요소, 역할 지향)는 마케팅 및 커뮤니케이션 글쓰기에, RISEN은 역할과 목표에, SPECS는 문제 해결에 집중합니다.',
            },
          },
        ],
    },
    leadAnswerBlock: 'CO-STAR 프레임워크는 명확하고 일관된 AI 출력을 만들기 위해 프롬프트를 컨텍스트, 목표, 스타일, 어조, 대상, 응답의 6개 부분으로 나누는 구조화된 방법입니다. 복잡한 문서화, 커뮤니케이션, 교육 작업에 효과적입니다.',
    sections: {
      whatIsCOSTAR: {
        title: 'CO-STAR 프레임워크란 무엇입니까',
        snippets: [
          { type: 'in-one-sentence', text: 'CO-STAR는 맥락, 목적, 문체, 어조, 독자, 응답 형식이라는 여섯 요소로 구성된 프롬프트 템플릿으로, 무엇을 말할지와 어떤 느낌이어야 하는지, 누구를 위한 것인지를 분리합니다.' },
          { type: 'in-plain-terms', text: '결과가 부실한 대부분의 원인은 세 가지 질문을 하나로 뭉뚱그리는 데 있습니다. CO-STAR는 이를 분리합니다. 목적은 무엇인지, 어떤 목소리로 말할지, 누가 읽을지입니다. 각각에 답하면 모델이 나머지 둘을 추측할 필요가 없어집니다.' },
        ],
        content: [
          '**CO-STAR 프레임워크는 복잡한 지시를 위한 프롬프트 엔지니어링 패턴으로, 모델이 무엇을 해야 하는지뿐만 아니라 어떻게, 누구를 위해, 어떤 스타일로 해야 하는지를 이해해야 하는 경우에 사용됩니다.** 하나의 모호한 문장을 작성하는 대신, 모든 언어 모델이 완전한 브리프를 받을 수 있도록 프롬프트를 명시적인 CO-STAR 구성 요소로 나눕니다.',
          '약어는 일반적으로 다음과 같이 확장됩니다:',
        ],
        items: [
          '컨텍스트(Context): 배경 정보 및 관련 사실.',
          '목표(Objective): 작업의 유일한 주요 목적.',
          '스타일(Style): 구조적 또는 수사적 선호도(예: 단계별 설명).',
          '어조(Tone): 감정적 색조 또는 음성(예: 공식적, 친근한, 직접적).',
          '대상(Audience): 출력을 읽거나 사용할 사람.',
          '응답(Response): 기대하는 정확한 출력 형식.',
        ],
      },
      whyCOSTARWorks: {
        title: 'CO-STAR 프레임워크가 효과적인 이유',
        content: [
          '**CO-STAR 프레임워크는 인간이 좋은 브리프를 작성하는 방식을 반영하기 때문에 효과적입니다: 생성을 시작하기 전에 모델이 컨텍스트, 목표, 대상을 인식하도록 합니다.** 이러한 요소들이 명시적일 때 모델은 짧고 모호한 지시에서 이를 추론할 필요가 없습니다.',
          '이는 여러 실질적인 이점으로 이어집니다:',
        ],
        items: [
          '동일한 구조가 재사용되므로 실행 간 일관성이 높아집니다.',
          '프롬프트가 공유 사양처럼 읽히므로 협업이 더 쉬워집니다.',
          '모든 공급자가 동일한 분류를 보므로 모델 간 비교 가능성이 향상됩니다.',
        ],
      },
      components: {
        title: 'CO-STAR 구성 요소 상세 설명',
        content: [
          '**강력한 CO-STAR 프롬프트는 6개의 구성 요소를 모두 포함하며, 각각은 짧고 명확한 지시 또는 문장으로 작성됩니다.** 레이블이 있는 줄이나 구조화된 단락으로 형식화할 수 있으며, 중요한 것은 각 구성 요소를 쉽게 식별하고 편집할 수 있어야 한다는 점입니다.',
          '구성 요소에 대한 일반적인 설명:',
        ],
        items: [
          '컨텍스트: 작업 내용, 이미 발생한 일, 모든 제약 또는 데이터 소스.',
          '목표: 성공이 어떤 모습인지에 대한 간결한 진술.',
          '스타일: 서술, 목록, 단계별 가이드 또는 다른 구조를 원하는지 여부.',
          '어조: 음성이 공식적, 중립적, 대화적 또는 기타여야 하는지 여부.',
          '대상: 역할 및 지식 수준을 포함하여 대상으로 하는 특정 그룹.',
          '응답: 제목, 글머리 기호, 길이 제한 또는 JSON 필드와 같은 필요한 형식.',
        ],
      },
      badVsGoodExample: {
        title: '예시: 나쁜 CO-STAR 프롬프트 vs 좋은 CO-STAR 프롬프트',
        content: [
          '**동일한 작업에 대해 비구조적 프롬프트와 CO-STAR 기반 프롬프트를 비교할 때 CO-STAR 프레임워크의 가치가 명확해집니다.** 다음은 기술 설명서의 예시입니다.',
          '**[나쁜 프롬프트]**',
          '"고객에게 API를 설명해 주세요."',
          '**[좋은 프롬프트]**',
          '"컨텍스트: 저희는 SaaS 플랫폼을 제공하며 고객이 내부 도구와 제품을 통합할 수 있도록 API를 추가하고 있습니다. 많은 고객이 비기술적인 비즈니스 사용자입니다. 목표: API가 무엇인지, 왜 제품에 중요한지를 두려움을 줄이고 채택을 장려하는 방식으로 설명하십시오. 스타일: H2 제목과 주요 아이디어에 대한 글머리 기호가 있는 짧은 섹션을 사용하십시오. 간단한 실제 사례 비유를 포함하십시오. 어조: 명확하고 안심시키며 비기술적으로 작성하십시오. 가능한 한 전문 용어를 피하고 필요한 기술 용어를 설명하십시오. 대상: 프로그래밍 경험이 없는 비즈니스 사용자 및 관리자. 응답: 소개, 주요 섹션 3-4개, 계정 관리자와 상담을 권유하는 짧은 결론이 있는 700-900단어 기사."',
          'CO-STAR 버전은 모든 중요한 차원을 명시적으로 정의하므로 모델이 고객이 실제로 사용할 수 있는 결과물을 생성할 가능성이 훨씬 높아집니다.',
        ],
      },
      whenToUse: {
        title: 'CO-STAR 프레임워크를 사용해야 할 때',
        content: [
          '**대상, 구조, 어조가 동시에 중요한 여러 제약이 있는 작업을 처리할 때 CO-STAR 프레임워크를 사용해야 합니다.** 여기에는 제품, 마케팅, 고객 성공, 교육 분야의 많은 일반적인 워크플로우가 포함됩니다.',
          '일반적인 사용 사례:',
        ],
        items: [
          '제품 문서 또는 온보딩 가이드 작성.',
          '비전문 대상을 위한 교육 기사 또는 설명서 작성.',
          '구조화된 내부 메모, 전략 노트 또는 정책 문서 초안 작성.',
          '어조가 일관되어야 하는 지원 매크로 또는 도움말 센터 콘텐츠 준비.',
        ],
      },
      howToWrite: {
        title: '실제로 CO-STAR 프롬프트를 작성하는 방법',
        content: [
          '**CO-STAR 프롬프트 작성은 브리프의 여섯 줄을 채우고 하나의 지시로 함께 보내는 것으로 생각하면 간단합니다.** 이 패턴을 저장하고 세부 사항만 변경하여 다른 작업에 재사용할 수 있습니다.',
          '일반 템플릿은 다음과 같습니다:',
        ],
        items: [
          '컨텍스트: [무슨 일이 일어나고 있는지, 무엇에 관한 것인지, 관련 배경.]',
          '목표: [이 프롬프트의 유일한 주요 목적.]',
          '스타일: [선호하는 구조, 예: 글머리 기호, 서술, 단계별.]',
          '어조: [원하는 음성 및 감정적 느낌.]',
          '대상: [누가 이것을 읽을 것이며 그들이 아는 것.]',
          '응답: [정확한 형식, 길이 및 특별 요구사항.]',
        ],
      },
      howPQImplements: {
        title: 'PromptQuorum이 CO-STAR 프레임워크를 구현하는 방법',
        content: [
          '**PromptQuorum은 사용자가 패턴을 암기하지 않고도 컨텍스트-목표-스타일-어조-대상-응답 프롬프팅을 적용할 수 있도록 CO-STAR 프레임워크를 내장 프롬프트 옵션 중 하나로 포함하는 멀티 모델 AI 디스패치 도구입니다.** PromptQuorum에서 CO-STAR 프레임워크를 선택하면 앱이 각 구성 요소에 대한 전용 입력 필드를 제공하고 자동으로 하나의 구조화된 프롬프트로 조립합니다.',
          'PromptQuorum 내에서 다음을 수행할 수 있습니다:',
        ],
        items: [
          '작업에 대한 CO-STAR 필드를 작성하고 결과 프롬프트를 독점 및 오픈 소스 옵션을 포함한 여러 언어 모델에 디스패치합니다.',
          '문서 업데이트, 기능 발표 또는 분기 요약과 같은 반복 워크플로우를 위한 CO-STAR 프롬프트를 템플릿으로 저장합니다.',
          '이러한 템플릿을 팀과 공유하여 프롬프트 엔지니어링이 처음인 경우에도 모두가 동일한 구조를 사용할 수 있습니다.',
        ],
      },
      usingCOSTARWithOthers: {
        title: '다른 프레임워크와 함께 CO-STAR 사용',
        content: [
          '**워크플로우에서 각 프레임워크에 명확한 역할을 할당하여 CO-STAR 프레임워크를 다른 프레임워크와 함께 배치해야 합니다.** CO-STAR는 대상과 구조가 모두 중요한 여러 제약이 있는 커뮤니케이션 작업에서 탁월합니다.',
          '간단한 전략:',
        ],
        items: [
          'CO-STAR는 구조화된 설명, 가이드 및 커뮤니케이션 자료에 사용하십시오.',
          'CRAFT는 특정 채널을 위한 순수 마케팅과 브랜드 음성에 집중할 때 사용하십시오.',
          '보고서나 JSON과 같이 엄격한 형식의 출력에는 단일 단계 또는 사양 스타일 프레임워크를 사용하십시오.',
          '모델이 중간 사고 과정을 노출하도록 하려면 분석-계획-실행과 같은 추론 지향 프레임워크를 사용하십시오.',
        ],
      },
      keyTakeaways: {
        title: '핵심 요점',
        isTldr: true,
        content: [
          '**CO-STAR** = 컨텍스트, 목표, 스타일, 어조, 대상, 응답 — AI 프롬프트에서 추측을 제거하는 6개의 레이블이 있는 구성 요소',
          'CO-STAR는 대상, 구조, 어조가 동시에 중요한 **여러 제약이 있는 커뮤니케이션 작업**에서 가장 강력합니다',
          '프레임워크는 인간이 좋은 브리프를 작성하는 방식을 반영합니다: 모델이 생성을 시작하기 전에 컨텍스트, 목표, 대상을 명시적으로 만들기',
          'CO-STAR 프롬프트는 모든 언어 모델에서 이식 가능합니다 — 클라우드 API 및 로컬 모델',
          '문서화, 온보딩 가이드, 설명서, 내부 메모, 도움말 센터 콘텐츠에 CO-STAR를 사용하십시오',
          '순수 추론 작업에는 APE 또는 Chain-of-Thought를 사용하십시오. 단순한 단일 출력 작업에는 단일 단계를 사용하십시오.',
        ],
      },
      quickFacts: {
        title: '빠른 사실',
        items: [
          '**CO-STAR =** 컨텍스트, 목표, 스타일, 어조, 대상, 응답',
          '**최적 사용 사례:** 여러 제약이 있는 커뮤니케이션 작업(문서화, 설명서, 온보딩, 메모)',
          '**구성 요소:** 6개 — APE(3개)보다 많고, CRAFT(5개) 및 SPECS(5개)와 비슷',
          '**최소 실행 가능:** 컨텍스트 + 목표 + 응답(6개 중 3개)',
          '**핵심 강점:** 대상 및 어조 인식 — 대상과 어조에 각각 별도의 항목이 있습니다',
          '**작동 대상:** 모든 언어 모델 — 클라우드 및 로컬',
        ],
      },
      frameworkComparison: {
        title: 'CO-STAR vs 다른 프롬프트 프레임워크',
        columns: ['프레임워크', '구성 요소', '초점', '최적 사용 사례'],
        rows: [
          { '프레임워크': 'CO-STAR', '구성 요소': '6개 (컨텍스트, 목표, 스타일, 어조, 대상, 응답)', '초점': '대상 중심 커뮤니케이션', '최적 사용 사례': '문서화, 설명서, 고객 대상 콘텐츠' },
          { '프레임워크': 'CRAFT', '구성 요소': '5개 (컨텍스트, 역할, 대상, 형식, 어조)', '초점': '역할, 독자, 말투', '최적 사용 사례': '마케팅, 채널별 콘텐츠' },
          { '프레임워크': 'SPECS', '구성 요소': '5개 (Scope, Purpose, Examples, Constraints, Steps)', '초점': '예시를 통한 문제 해결', '최적 사용 사례': '분석 작업, 문제 해결' },
          { '프레임워크': 'APE', '구성 요소': '3개 (분석, 계획, 실행)', '초점': '가시적 추론', '최적 사용 사례': '복잡한 분석, 전략, 코드 리뷰' },
          { '프레임워크': 'RTF', '구성 요소': '3개 (역할, 작업, 형식)', '초점': '최소 구조', '최적 사용 사례': '빠른 작업, 단순 출력' },
          { '프레임워크': '단일 단계', '구성 요소': '1개 (하나의 지시)', '초점': '속도', '최적 사용 사례': '단순하고 잘 정의된 작업' },
        ],
      },
      commonMistakes: {
        title: 'CO-STAR 프레임워크의 일반적인 실수',
        numberedItems: [
          '**컨텍스트를 하나의 모호한 문장으로 작성하기.** 왜 문제가 되는지: "저희는 SaaS 회사입니다"는 모델에게 거의 아무것도 알려주지 않습니다. 해결책: 구체적인 배경을 포함하십시오: 어떤 제품, 어떤 문제, 이미 발생한 일, 어떤 데이터를 사용할 수 있는지.',
          '**스타일과 어조를 혼동하기.** 왜 문제가 되는지: 스타일 = 구조(글머리 기호, 제목, 단계별). 어조 = 음성(공식적, 친근한, 긴급한). 해결책: 스타일은 어떻게 보이는가에 답하고, 어조는 어떻게 들리는가에 답합니다. 별도의 줄로 유지하십시오.',
          '**내부 문서의 대상 생략하기.** 왜 문제가 되는지: 내부라는 단어는 대상이 아닙니다. 엔지니어를 위한 메모는 CFO를 위한 메모와 다르게 읽힙니다. 해결책: 독자의 역할, 지식 수준, 출력으로 무엇을 할 것인지를 명확히 하십시오.',
          '**응답을 너무 모호하게 만들기(예: 문서).** 왜 문제가 되는지: 모델이 자체 길이, 구조, 형식을 선택하며 실행마다 변경됩니다. 해결책: 형식(글머리 기호, 제목, JSON), 길이(단어 수 또는 섹션 수), 구조적 요구사항을 지정하십시오.',
        ],
      },
      expandedFAQ: {
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'CO-STAR는 무엇을 의미합니까?',
            a: 'CO-STAR는 컨텍스트(Context), 목표(Objective), 스타일(Style), 어조(Tone), 대상(Audience), 응답(Response)의 약어입니다. 각 글자는 구조화된 AI 프롬프트의 구성 요소를 나타냅니다. 6개의 구성 요소가 함께 모델에게 완전한 브리프를 제공합니다.'
          },
          {
            q: 'CO-STAR 프레임워크는 어디에서 나왔습니까?',
            a: 'GovTech 싱가포르는 직원들이 더 나은 프롬프트를 작성하기 위해 자체 Prompt Engineering Playbook에 소개된 CO-STAR 프레임워크를 사용한다고 밝히고 있습니다. 이 프레임워크는 프롬프트 구조이며 특정 AI 공급업체나 제품에 종속되지 않습니다.',
          },
          {
            q: '더 간단한 프롬프트 대신 CO-STAR를 언제 사용해야 합니까?',
            a: 'CO-STAR는 여러 차원이 동시에 중요할 때 사용하십시오. 문서화, 고객 대상 콘텐츠, 온보딩 자료에서 탁월합니다.'
          },
          {
            q: 'CO-STAR와 CRAFT의 차이점은 무엇입니까?',
            a: 'CO-STAR는 커뮤니케이션 차원에 집중하며 대상 중심 콘텐츠에 더 적합합니다. CRAFT(컨텍스트, 역할, 대상, 형식, 어조)는 5개 항목으로 모델의 역할을 지정하며, 역할, 독자, 말투가 중요한 마케팅 및 커뮤니케이션 글쓰기에 적합합니다.'
          },
          {
            q: 'CO-STAR와 SPECS의 차이점은 무엇입니까?',
            a: 'SPECS는 문제 해결 지향적이고, CO-STAR는 커뮤니케이션 지향적입니다. 분석 작업에는 SPECS를, 콘텐츠 생성에는 CO-STAR를 사용하십시오.'
          },
          {
            q: 'Ollama를 통한 로컬 모델에서 CO-STAR를 사용할 수 있습니까?',
            a: '예. CO-STAR는 프롬프트 수준의 기법으로 지시를 따르는 모든 모델에서 작동합니다. 7B 파라미터 미만의 모델은 가장 중요한 3-4개의 구성 요소를 우선시하십시오.'
          },
          {
            q: '모든 프롬프트에 6개의 CO-STAR 구성 요소가 필요합니까?',
            a: '아니오. 컨텍스트와 목표는 필수입니다. 스타일, 어조, 대상, 응답은 간단한 작업에서는 생략할 수 있습니다.'
          },
          {
            q: 'CO-STAR와 Chain-of-Thought 또는 APE를 결합할 수 있습니까?',
            a: '예. CO-STAR는 모델이 무엇을 생산해야 하는지를 정의하고, Chain-of-Thought 또는 APE는 어떻게 사고해야 하는지를 정의합니다. 두 프레임워크는 상호 보완적입니다.'
          },
        ],
      },
      sources: {
        title: '출처',
        items: [
          '[GovTech Singapore: "Mastering the art of prompt engineering with Empower"](https://www.tech.gov.sg/technews/mastering-the-art-of-prompt-engineering-with-empower/) — GovTech가 설명하는 CO-STAR 항목(영어)',
          '[White et al. (2023). "A Prompt Pattern Catalog to Enhance Prompt Engineering with ChatGPT." arXiv:2302.11382](https://arxiv.org/abs/2302.11382) — 구조화된 커뮤니케이션 패턴을 포함한 프롬프트 패턴 분류법',
          '[Anthropic. "Prompt Engineering Guide." docs.anthropic.com](https://docs.anthropic.com) — CO-STAR에 적용 가능한 구조화된 프롬프팅 모범 사례',
          '[OpenAI. "Prompt Engineering Guide." platform.openai.com](https://platform.openai.com/docs/guides/prompt-engineering) — 역할, 컨텍스트, 형식 사양 지침',
          '[Google. "Gemini API: Prompting Strategies." ai.google.dev](https://ai.google.dev) — 구조화된 프롬프트 전략',
        ],
      },
      relatedReading: {
        title: '관련 읽기',
        items: [
          '[어떤 프롬프트 프레임워크를 사용해야 합니까?](/ko/prompt-engineering/which-prompt-framework-should-you-use) — CO-STAR vs CRAFT vs SPECS vs APE 비교',
          '[CRAFT 프레임워크](/ko/prompt-engineering/craft-framework) — CO-STAR의 역할 지향 대안',
          '[SPECS 프레임워크](/ko/prompt-engineering/specs-framework) — CO-STAR의 문제 해결 지향 대안',
          '[APE 프레임워크](/ko/prompt-engineering/ape-framework) — 추론 지향 프레임워크(분석, 계획, 실행)',
          '[모든 프롬프트에 필요한 5가지 구성 요소](/ko/prompt-engineering/5-building-blocks-every-prompt-needs) — CO-STAR가 구성하는 범용 구성 요소',
          '[페르소나 프롬프팅](/ko/prompt-engineering/persona-prompting) — CO-STAR가 다루는 역할/대상 차원의 심층 탐구',
        ],
      },
      howToStart: {
        title: 'CO-STAR 프레임워크를 사용하는 방법',
        numberedItems: [
          '**컨텍스트:** 모델이 필요로 하는 관련 배경 정보를 제공하십시오. 예시: "저희는 SaaS 플랫폼을 제공하며 API를 추가하고 있습니다. 많은 고객이 비기술적인 비즈니스 사용자입니다."',
          '**목표:** 원하는 것을 한 문장으로 명시하십시오. 예시: "API가 무엇인지, 왜 중요한지를 두려움을 줄이고 채택을 장려하는 방식으로 설명하십시오."',
          '**스타일:** 구조를 지정하십시오. 예시: "H2 제목과 글머리 기호가 있는 짧은 섹션을 사용하십시오. 간단한 실제 사례 비유를 포함하십시오."',
          '**어조:** 음성과 감정적 톤을 정의하십시오. 예시: "명확하고 안심시키며 비기술적으로 작성하십시오. 전문 용어를 피하고 필요한 기술 용어를 설명하십시오."',
          '**대상:** 출력을 읽을 사람과 그들의 지식 수준을 명확히 하십시오. 예시: "프로그래밍 경험이 없는 비즈니스 사용자 및 관리자."',
          '**응답:** 정확한 형식, 길이, 결과물을 명시하십시오. 예시: "소개, 주요 섹션 3-4개, 계정 관리자와 연락하도록 초대하는 짧은 결론이 있는 700-900단어 기사."',
        ],
      },
      faqSection: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
            { q: 'CO-STAR는 무엇을 의미합니까?', a: 'CO-STAR는 컨텍스트(Context), 목표(Objective), 스타일(Style), 어조(Tone), 대상(Audience), 응답(Response)의 약어입니다. 이 6부분 프레임워크는 모델이 출력을 생성하는 방식에 영향을 미치는 모든 요소를 명시적으로 정의하여 명확하고 구조화된 프롬프트를 작성하는 데 도움을 줍니다.' },
            { q: 'CO-STAR와 Chain-of-Thought의 차이점은 무엇입니까?', a: 'Chain-of-Thought는 모델에게 단계별로 생각하라고 요청합니다. CO-STAR는 출력이 무엇이어야 하는지와 어떻게 느껴져야 하는지를 정의합니다. CoT는 추론을 개선하고, CO-STAR는 출력 일관성과 대상 맞춤을 개선합니다. 두 가지를 결합할 수 있습니다.' },
            { q: '더 간단한 프롬프트 대신 CO-STAR를 언제 사용해야 합니까?', a: '출력 품질이 대상 맞춤, 어조, 스타일 또는 형식에 달려 있을 때 CO-STAR를 사용하십시오. 단순한 사실적 질문에는 더 간단한 프롬프트로 충분합니다.' },
            { q: 'CO-STAR를 모든 언어 모델과 함께 사용할 수 있습니까?', a: '예. CO-STAR는 모든 주요 언어 모델에서 작동합니다: 독점 API, 오픈 소스 모델, Ollama와 같은 로컬 모델. 프레임워크는 모델에 관계없이 입력을 명확하게 구성합니다.' },
            { q: 'CO-STAR를 정확히 따라야 합니까?', a: '아니오. CO-STAR는 가이드이지 엄격한 템플릿이 아닙니다. 작업에 적용되지 않는 구성 요소를 생략하거나 다른 프레임워크와 결합하십시오.' },
            { q: 'CO-STAR 프롬프트가 효과적인지 어떻게 알 수 있습니까?', a: '3-5개의 대표 입력에서 테스트하고 다음을 확인하십시오: 출력이 지정된 스타일과 일치합니까? 어조가 브리프와 일관됩니까? 응답이 명명한 대상을 대상으로 합니까? 하나라도 아니오라면 해당 CO-STAR 구성 요소를 개선하십시오.' },
            { q: 'CO-STAR를 다른 프레임워크와 결합할 수 있습니까?', a: '예. CO-STAR는 출력이 무엇이어야 하는지를 정의하고, Chain-of-Thought 또는 APE는 모델이 어떻게 사고해야 하는지를 정의합니다. 두 접근법은 상호 보완적입니다.' },
            { q: 'CO-STAR 요소를 특정 순서로 배치해야 합니까?', a: '엄격한 순서는 필요하지 않습니다. 목표부터 시작하여 필요에 따라 컨텍스트, 대상, 스타일, 어조를 추가하십시오. 응답은 가장 의미 있는 곳에 배치할 수 있습니다.' },
            { q: 'CO-STAR의 6개 구성 요소가 모두 필요합니까?', a: '아니오. 컨텍스트와 목표는 필수입니다. 스타일, 어조, 대상, 응답은 품질을 향상시키지만 간단한 작업에서는 생략할 수 있습니다. 최소 CO-STAR 프롬프트는 컨텍스트 + 목표 + 응답입니다.' },
            { q: 'CO-STAR는 Ollama와 같은 로컬 모델에서 작동합니까?', a: '물론입니다. CO-STAR는 프롬프트 수준의 기법으로 지시를 따르는 모든 모델에서 작동합니다. 7B 파라미터 미만의 모델은 가장 중요한 3-4개의 구성 요소를 우선시하십시오.' },
            { q: '프롬프트 엔지니어링에서 CO-STAR의 의미는 무엇입니까?', a: 'CO-STAR는 컨텍스트, 목표, 스타일, 어조, 대상, 응답을 의미합니다. 이 6개의 구성 요소는 AI 모델에 완전한 브리프를 제공하여 정확하고 일관된 출력을 가능하게 합니다.' },
            { q: 'CO-STAR 방법을 사용하여 프롬프트를 작성하는 방법은 무엇입니까?', a: '6개의 CO-STAR 필드(컨텍스트, 목표, 스타일, 어조, 대상, 응답)를 각각 작성하여 하나의 프롬프트로 AI 모델에 보내십시오.' },
            { q: 'CO-STAR 프레임워크의 최선의 대안은 무엇입니까?', a: '주요 대안으로는 RTF(역할, 작업, 형식), CRAFT(컨텍스트, 역할, 대상, 형식, 어조), SPECS(Scope, Purpose, Examples, Constraints, Steps), TRACE(Think, Reason, Analyze, Conclude, Explain) 등이 있습니다.' },
            { q: 'CO-STAR가 RISEN, CRAFT 및 다른 프레임워크와 어떻게 비교됩니까?', a: 'CO-STAR(6요소, 대상 중심)는 커뮤니케이션 작업에 적합합니다. CRAFT(5요소, 역할 지향)는 마케팅 및 커뮤니케이션 글쓰기에, RISEN은 역할과 목표에, SPECS는 문제 해결에 집중합니다.' },
          ],
      },
    },
  },
};
