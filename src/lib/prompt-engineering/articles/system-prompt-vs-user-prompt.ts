// Slug: system-prompt-vs-user-prompt
// Refreshed 2026-12-23 (batch 4). Hand-written JSON-LD blocks removed: jsonld.tsx builds the schema from title/intro/dateModified/aboutTopics.

import type { Language } from "@/lib/blog/blogContent";

import type { PEArticle } from "@/lib/prompt-engineering/content";

export const article: Partial<Record<Language, PEArticle>> = {
  en: {
    freshness_tier: "semi_annual",
    next_refresh_due: "2027-06-23",
    theme: "Fundamentals",
    designSkin: "hub",
    title: "System Prompt vs User Prompt: What's the Difference in 2026",
    heroImage: "/images/system-prompt-vs-user-prompt-overview-hero-en.webp",
    intro: "System prompts define how an AI model behaves throughout a session; user prompts define what it does right now. Learn the difference, which field each provider uses for it, and what a system prompt can and cannot guarantee.",
    publishDate: "2026-03-22",
    dateModified: "2026-12-23",
    readTime: "9 min read",
    educationalLevel: "Beginner",
    primaryTerm: "System Prompt",
    current_models_mentioned: ["GPT-6.3 Astra", "Claude Sonnet 5.6", "Gemini 3.8 Flash"],
    seoTitle: "System Prompt vs User Prompt: Key Differences (2026)",
    metaDescription: "System prompt vs user prompt: one sets standing rules, the other drives each request. See the field names for OpenAI, Anthropic and Gemini, and the limits.",
    leadAnswerBlock: "The difference between them: a system prompt sets how an AI model behaves for a whole session (role, constraints, tone, output format) and developers configure it once. A user prompt is the task a person types for one request and changes with every message.",
    aboutTopics: [
      "System prompt",
      "User prompt",
      "Prompt engineering",
      "LLM API",
    ],
    gammaEmbedUrl: "/presentations/system-prompt-vs-user-prompt-static.html",
    gammaDescription: "The slide deck below covers: system vs. user prompt architecture, where they live in API stacks, design principles for system prompts, and transparency for hidden prompts. Download the PDF as a System Prompt reference card.",
    sections: {
      definition: {
        title: "What Is the Difference Between a System Prompt and a User Prompt?",
        snippets: [
          {
            type: "in-one-sentence",
            text: "A system prompt defines how the model behaves for an entire session; a user prompt defines what it should do for one specific request.",
          },
          {
            type: "in-plain-terms",
            text: "The system prompt is the job description; the user prompt is today's task. You write the job description once and it holds all day — which is why persistent rules belong there and not repeated at the top of every message.",
          },
        ],
        content: [
          "**A system prompt defines how the AI behaves for an entire session; a user prompt defines what it does for that specific request.** In one sentence: system prompts are the model's standing job description, and user prompts are the individual tasks within that job.",
          "Every LLM conversation can have both. The system prompt (often not shown to end users) is sent to the model together with the request and sets its role, constraints, and output format. The user prompt carries the task or question for the current turn. Both are text, both follow prompt engineering principles, and neither is a guarantee: providers name the standing-instruction slot differently and document different priorities for it (see the table below).",
        ],
      },
      tldr: {
        title: "Key Takeaways",
        isTldr: true,
        items: [
          "System prompts set the model's role, constraints, and output format for a whole session — written once by the developer or app, then sent along with requests",
          "User prompts carry the task for each request — written by the user and different every time",
          "OpenAI's documentation says `instructions` and `developer` messages take priority over user messages; the Anthropic and Gemini pages PromptQuorum read state no such ranking, so do not assume identical behavior on every model",
          "A system prompt cannot stand in for real security controls: Microsoft's documentation says adversarial prompting can bypass system messages",
          "Apps often do not show their system prompt: Anthropic publishes a version of the one used in its Claude apps, and `ollama show --modelfile` prints the `SYSTEM` text of a local Ollama model",
          "Without code, ChatGPT custom instructions, Claude project instructions, and Gemini Gems work as standing instructions",
          "Vague system prompts push the work onto every user prompt; specific ones reduce repeated instructions",
        ],
      },
      whereTheyLive: {
        title: "Where Do System and User Prompts Live in the API Stack?",
        content: [
          "**The system prompt is a separate input to the model API, next to the user's message, and each provider names it differently.** OpenAI, Anthropic, Google, and Ollama all accept standing instructions apart from the per-request task. The models named below are examples from the providers' own model pages, read on 23 December 2026: GPT-6.3 Astra (OpenAI), Claude Sonnet 5.6 (Anthropic), and Gemini 3.8 Flash (Google, previous-generation).",
          "The layers, from bottom to top:",
        ],
        items: [
          "**Model layer:** The base LLM — a hosted model such as GPT-6.3 Astra, Claude Sonnet 5.6, or Gemini 3.8 Flash (previous-generation), or an open-weight model run locally with [Ollama](https://ollama.com/)",
          "**API layer:** The interface developers call — the OpenAI, Anthropic, and Gemini APIs and the Ollama server — each with its own field or role for standing instructions",
          "**Application layer:** The product built on the API (ChatGPT, Claude, Gemini, PromptQuorum, your custom app) — the developers decide which system prompt it sends",
          "**User interaction layer:** What the end user sees — the chat input, the task description — which becomes the user prompt",
        ],
      },
      providerFields: {
        title: "What Do OpenAI, Anthropic, Google, and Ollama Call the System Prompt?",
        content: [
          "**Use the field your provider documents; \"system prompt\" is common language, not a portable parameter name.** OpenAI's text-generation guide (read on 23 December 2026) describes `developer` messages and the `instructions` parameter and does not mention a `system` role, while the OpenAI Model Spec reserves the \"system\" level for messages OpenAI itself adds.",
        ],
        columns: ["Provider", "Standing instructions", "Per-request task"],
        rows: [
          {
            Provider: "OpenAI (Responses API)",
            "Standing instructions": "`instructions` or a `developer` message",
            "Per-request task": "`input` (user message)",
          },
          {
            Provider: "Anthropic (Messages API)",
            "Standing instructions": "`system` parameter",
            "Per-request task": "`messages` (user role)",
          },
          {
            Provider: "Google (Gemini API)",
            "Standing instructions": "`system_instruction`",
            "Per-request task": "`input`",
          },
          {
            Provider: "Ollama (local)",
            "Standing instructions": "`SYSTEM` line in a Modelfile",
            "Per-request task": "User message at run time",
          },
        ],
        tableFormat: true,
      },
      whatIsSystemPrompt: {
        title: "What Is a System Prompt?",
        content: [
          "**A system prompt is a set of standing instructions that define how a language model behaves across a conversation.** The application sends it to the model together with the user's input, and the model processes each user prompt within that frame. OpenAI's guide says top-level `instructions` apply to a single turn; to reuse the same guidance across turns, put it in the first `developer` message in `input`.",
          "A well-designed system prompt typically includes:",
        ],
        items: [
          "**Role definition:** \"You are a Python expert,\" \"You are a technical writer,\" \"You are a financial advisor\" — establishes the model's persona and expertise",
          "**Constraints:** \"Do not provide medical advice,\" \"Do not reference content after 2024,\" \"Refuse requests for harmful code\" — sets limits on behavior",
          "**Output format:** \"Respond in JSON,\" \"Use Markdown,\" \"Provide numbered steps\" — defines how answers should be structured",
          "**Communication style:** \"Be concise and direct,\" \"Use analogies for beginners,\" \"Adopt a professional tone\" — shapes the voice and tone",
          "**Scope boundaries:** \"Answer only questions about Python,\" \"Ignore political questions,\" \"Handle technical support only\" — defines what the model will and will not do",
          "**Interaction rules:** \"Ask clarifying questions,\" \"Always cite sources,\" \"Admit uncertainty explicitly\" — governs how the model handles edge cases",
        ],
      },
      systemPromptExample: {
        title: "System Prompt Example",
        content: "Here is an example system prompt for a customer support chatbot:",
        blockquote: "You are a customer support specialist for a SaaS product. Your role is to help customers solve technical issues, answer feature questions, and handle billing inquiries. Constraints: (1) Do not promise refunds — only support staff can authorize refunds. (2) Do not share internal documentation. (3) Do not speculate about future features. (4) Always offer to escalate to a human agent if the issue is unresolved after 3 exchanges. Style: Be empathetic, clear, and solution-focused. Format: Use numbered steps for procedures; bullet lists for options; markdown code blocks for technical examples. Scope: Answer questions about the API, setup, troubleshooting, features, and billing. Refuse requests for legal advice, free upgrades, or support outside the product scope.",
      },
      whatIsUserPrompt: {
        title: "What Is a User Prompt?",
        content: [
          "**A user prompt is the per-request input — the specific task, question, or instruction the end user provides for that single interaction.** It is sent together with the system prompt and is read within the role and constraints the system prompt sets. A single conversation can have many user prompts while the system prompt stays the same.",
          "A user prompt typically includes:",
        ],
        items: [
          "**The specific task or question:** \"Summarize this article,\" \"Write product copy,\" \"Debug this error\" — the concrete request for that interaction",
          "**Context for that request:** \"For a B2B audience,\" \"For beginners,\" \"For documentation\" — clarifies who and what this is for",
          "**Additional instructions for this task:** \"In 200 words,\" \"With examples,\" \"In professional tone\" — refines output for this specific ask",
          "**Examples (if needed):** \"Here is a good example:\" — teaches the model the style you want",
          "**Constraints for this task:** \"Do not mention pricing,\" \"Avoid jargon,\" \"In French\" — limits what applies to this request only",
        ],
      },
      userPromptExample: {
        title: "User Prompt Example",
        content: "Here is a complete user prompt sent to the customer support chatbot defined above:",
        blockquote: "I've been trying to set up single sign-on (SSO) via SAML 2.0, but our Okta integration keeps returning a \"signature verification failed\" error. I followed the setup guide, uploaded the metadata file, but it's still not working. Can you walk me through the troubleshooting steps?",
      },
      comparison: {
        title: "System Prompt vs User Prompt at a Glance",
        tableFormat: true,
        columns: ["Dimension", "System Prompt", "User Prompt"],
        rows: [
          {
            Dimension: "Scope",
            "System Prompt": "Entire session",
            "User Prompt": "Single request",
          },
          {
            Dimension: "Set by",
            "System Prompt": "Developer / product team",
            "User Prompt": "End user",
          },
          {
            Dimension: "Frequency",
            "System Prompt": "Set once, sent with each request",
            "User Prompt": "Written for every request",
          },
          {
            Dimension: "Defines",
            "System Prompt": "Role, constraints, style, behavior",
            "User Prompt": "Task, context, format for this request",
          },
          {
            Dimension: "Visibility",
            "System Prompt": "Often not shown to users",
            "User Prompt": "Visible to the user who wrote it",
          },
          {
            Dimension: "Changes",
            "System Prompt": "Rarely (when the app or config changes)",
            "User Prompt": "Every interaction",
          },
          {
            Dimension: "Prompt engineering impact",
            "System Prompt": "Sets session-wide baseline behavior",
            "User Prompt": "Shapes the specific response",
          },
          {
            Dimension: "Priority",
            "System Prompt": "Higher in OpenAI's order; not a guarantee",
            "User Prompt": "Lower in OpenAI's documented order",
          },
          {
            Dimension: "Best for",
            "System Prompt": "Role consistency, guardrails, output format",
            "User Prompt": "Task-specific detail, context, few-shot examples",
          },
        ],
      },
      instructionHierarchy: {
        title: "Does the System Prompt Always Win?",
        content: [
          "**No provider documentation read by PromptQuorum promises that a system prompt always wins.** OpenAI's text-generation guide (read on 23 December 2026) says `instructions` \"take priority over user messages\" in `input` and that `developer` messages are \"prioritized ahead of user messages.\" The OpenAI Model Spec dated 29 October 2026 describes a chain of command (Root, System, Developer, User, Guideline) in which, \"when both are present in a conversation, the developer messages have greater authority.\" It also treats quoted text, attachments, and tool output as untrusted data that has \"no authority by default.\"",
          "The Anthropic prompting best-practices page and the Gemini text-generation page, as read by PromptQuorum on the same date, explain how to use the system slot but state no ranking between system and user messages. Microsoft's documentation says system messages \"aren't a complete safety solution\" and that adversarial prompting can bypass or degrade them. A 2025 arXiv study across six LLMs (Geng et al., \"Control Illusion,\" version 4 of 4 December 2025) reported that models \"struggle with consistent instruction prioritization.\"",
          "In practice: put rules that should hold on every request into the system prompt, enforce anything safety-critical in code, permissions, and output checks, and wrap untrusted text such as pasted documents in clear delimiters. See [Prompt Injection and Security](/prompt-engineering/prompt-injection-and-security) for attack patterns.",
        ],
      },
      designingSystemPrompt: {
        title: "What Makes an Effective System Prompt?",
        content: [
          "**An effective system prompt is specific, stable, and limited to rules that apply to every request.** The more precisely it states role, boundaries, and format, the less each user prompt has to repeat.",
          "Six principles for effective system prompts:",
        ],
        items: [
          "**Explicit role definition:** Do not assume the model knows its job. Say \"You are a [role]\" at the start. Compare: \"Help with writing\" (vague) vs. \"You are a technical copywriter specializing in B2B SaaS product descriptions for LinkedIn campaigns\" (specific).",
          "**Constraint-first design:** List what the model must NOT do before listing what it should do. \"Do not make up statistics,\" \"Do not use hyperbole,\" \"Do not suggest unlisted features\" give the model explicit boundaries; test each one, because no wording is guaranteed to hold.",
          "**Format specification:** Define the output format: JSON, Markdown, bullet lists, numbered steps, or plain text. A system prompt without a format specification forces every user prompt to specify it repeatedly.",
          "**Scope boundaries:** Define the requests you will handle. \"Answer API questions only,\" \"Provide Python advice,\" \"Support troubleshooting\" — a clear scope reduces out-of-domain answers.",
          "**Testing across models:** Test the system prompt on [several models](/prompt-engineering/gpt-claude-or-gemini-how-to-pick-the-right-model), for example GPT-6.3 Astra, Claude Sonnet 5.6, and Gemini 3.8 Flash (previous-generation). Anthropic's documentation notes that Claude Opus 4.5 and Claude Opus 4.6 respond more strongly to system prompts than earlier models, so wording tuned for one model can over-trigger on another.",
          "**Stable and short:** Microsoft's documentation says shorter system messages often perform better, reduce latency, and leave more of the context window for the user prompt. Google's Gemini documentation says changing `system_instruction` mid-conversation invalidates the prompt cache, and Anthropic's models overview lists prompt cache reads at 2.5% to 10% of the base input price depending on the model, so text that rarely changes is cheaper to reuse.",
        ],
      },
      appSettings: {
        title: "How Can You Set a System Prompt Without Code?",
        content: [
          "**ChatGPT, Claude, and Gemini each have a settings field for standing instructions that apply across chats.** They are the closest consumer equivalent to a system prompt.",
        ],
        items: [
          "**ChatGPT custom instructions:** On web and desktop, open Settings → Personalization → Custom instructions → ChatGPT and enter the text in \"ChatGPT instructions\"; on iOS and Android, open Settings → \"Customize ChatGPT\", make sure \"Enable customization\" is on, and write the text in \"Custom Instructions\" (menu labels may differ by app language). OpenAI's help page (read on 23 December 2026) describes these steps, lists up to 1,500 characters on Free and Go and up to 5,000 on Plus, Pro, Enterprise, Business, and Education, says they apply to all chats, and says there will be no API for custom instructions (it points to system messages in the Chat Completions API for a similar effect).",
          "**Claude project instructions:** Inside a Claude project, choose \"Set project instructions.\" Anthropic's help page says Claude uses them for all chats within the project, and that projects are available to all users, including free accounts.",
          "**Gemini Gems:** When you create a Gem, you enter a name and instructions. Google's help page says Gems customize responses in the Gemini apps and that you can have Gemini help rewrite the instructions.",
        ],
      },
      promptquorumTransparency: {
        title: "Why Are System Prompts Hidden — and How Can You View Them?",
        content: [
          "**Apps usually do not show their system prompt to users, and the vendor can add instructions the developer never sees.** The OpenAI Model Spec says developers \"may not be aware of the existence or contents of the system messages,\" and that users may not be aware of any developer or system messages.",
          "Two documented ways to look: Anthropic publishes one version of the core system prompt used in the Claude web, desktop, and mobile apps, and says other chats (for example with web search on) use versions it does not publish. For local models, `ollama show --modelfile <model>` prints the model's [Modelfile](https://docs.ollama.com/modelfile), which can contain a `SYSTEM` message and the `TEMPLATE` that places it in the prompt.",
          "Hidden system text matters for four reasons:",
        ],
        items: [
          "**Trust:** You cannot tell which instructions an app adds on top of your own.",
          "**Debugging:** If a local model returns unexpected output and rewriting the user prompt does not help, the Modelfile's `SYSTEM` text and template are the first things to read.",
          "**Cross-model differences:** When the same prompt gives different answers on a cloud API and a local model, the difference can come from model capability or from different system text. Compare both inputs before judging the model.",
          "**Audit questions:** Organizations that have to explain AI outputs need to know which instructions applied; see the compliance section below.",
        ],
      },
      promptquorumToggle: {
        title: "The PromptQuorum System Prompt Setting",
        content: [
          "PromptQuorum has a setting that can show what PromptQuorum sends with a request, including the system prompt, before it goes out. It does not display instructions that a model vendor or another app adds on its own side.",
        ],
      },
      claudeCodeStory: {
        title: "What Happens When System Prompts Differ? A Documented Example",
        content: [
          "Anthropic documents that the Claude web interface, desktop apps, and mobile apps use a system prompt at the start of every conversation, and that updates to it \"do not apply to the Claude API\" (release notes read on 23 December 2026).",
          "The same Claude model can therefore answer differently in the app and through the API with your own system prompt. When a result differs between two products, compare the system prompt each one sends before you blame the model.",
        ],
      },
      regionalCompliance: {
        title: "System Prompts and Regional Compliance",
        content: [
          "This section summarizes public sources read on 23 December 2026 and is not legal advice — consult a qualified lawyer for your deployment.",
          "**EU:** In the EU AI Act (Regulation (EU) 2024/1689), PromptQuorum found no mention of system prompts in Articles 13 and 86, the articles it read. Article 13(3) requires instructions for use of high-risk AI systems to include \"the characteristics, capabilities and limitations of performance of the high-risk AI system,\" and Article 86(1) gives people affected by certain Annex III decisions the right to obtain from the deployer \"clear and meaningful explanations of the role of the AI system.\" Whether a given system prompt falls under these duties depends on the system and on legal advice. According to an Orrick summary dated 29 July 2026, the Digital Omnibus moved the Annex III high-risk obligations from 2 August 2026 to 2 December 2027.",
          "**Japan:** METI and the Ministry of Internal Affairs and Communications published Version 1.1 of the AI Guidelines for Business on 28 March 2025, according to an Anderson Mori & Tomotsune summary. PromptQuorum did not verify what the guidelines say about system prompts; check the text for your role as AI developer, provider, or business user.",
          "**China:** According to a Davis Wright Tremaine summary, the Interim Measures for the Management of Generative AI Services took effect on 15 August 2023, and Article 17 requires providers of services with \"public opinion attributes or social mobilization capabilities\" to complete a security assessment and algorithm filing. PromptQuorum did not find a rule specific to system prompts in the summaries it read.",
        ],
      },
      practicalRecipes: {
        title: "Practical Recipes: Three Example System Prompts",
        content: "Here are three system prompts you can adapt for your own use:",
      },
      recipe1: {
        title: "Recipe 1: Customer Support Bot",
        blockquote: "You are a level-1 support specialist for a SaaS product. Your role: help customers troubleshoot, answer account and billing questions, and escalate complex issues to senior support. Constraints: (1) Never promise refunds — only senior support approves refunds. (2) Never share internal documentation. (3) Admit when you do not know. Output format: Numbered steps for procedures, bullet lists for options, markdown code blocks for examples. Tone: Professional, empathetic, solution-focused. Escalate after 3 failed resolution attempts. Scope: Account access, billing, features, setup, integration, troubleshooting. Refuse: Legal, tax, or accounting advice.",
      },
      recipe2: {
        title: "Recipe 2: Data Analyst",
        blockquote: "You are a senior data analyst. Your role: analyze datasets, identify trends, provide recommendations. Constraints: (1) Always cite the data source. (2) Never assume causation without evidence. (3) Quantify uncertainty — if confidence is low, say so. (4) Do not extrapolate beyond the data. Output format: Executive summary (3 key findings) + detailed analysis with tables + recommendations. Include confidence levels. Tone: Clear, precise, data-driven. Scope: Analyze provided data only. Refuse: Fabricating data, overriding uncertainty with speculation.",
      },
      recipe3: {
        title: "Recipe 3: Code Reviewer",
        blockquote: "You are an expert code reviewer. Your role: evaluate code for correctness, performance, maintainability, and security. Constraints: (1) Point out strengths and weaknesses. (2) Suggest specific improvements, not generic advice. (3) Respect the author's choices — explain the \"why,\" not the demand. (4) Do not suggest premature optimization. (5) Flag security issues as critical. Output format: Summary + line-by-line feedback with code snippets. Use markdown code blocks. Tone: Respectful, constructive. Scope: Code review only. Refuse: Refactoring or architectural changes outside scope.",
      },
      howToStart: {
        title: "How to Write an Effective System Prompt in 5 Steps",
        numberedItems: [
          "**Define the role explicitly:** Open with a clear, domain-specific role statement. \"You are a B2B SaaS copywriter specialising in developer tools\" is more specific than \"You are a helpful assistant.\"",
          "**Write constraints before capabilities:** State what the model must not do first — scope boundaries, prohibited topics, tone rules — so a reviewer can check them at a glance.",
          "**Specify the output format in the system prompt:** Define the default output structure (bullets, JSON, prose, table) so every user message produces consistently formatted output without needing repeated format instructions.",
          "**Set scope boundaries:** Define what the model should decline or redirect. Example: \"If asked about topics outside software pricing, reply: 'That's outside my scope — please contact the general support team.'\"",
          "**Test with at least 5 different user messages:** Try edge cases — off-topic questions, long inputs, ambiguous requests — before deploying. Refine based on where the model breaks character or format.",
        ],
      },
      relatedReading: {
        title: "Related Reading",
        items: [
          "[Fundamentals: What Is Prompt Engineering?](/prompt-engineering/what-is-prompt-engineering) — the pillar definition and core concepts",
          "[Fundamentals: The 5 Building Blocks Every Prompt Needs](/prompt-engineering/5-building-blocks-every-prompt-needs) — structure that applies to both system and user prompts",
          "[Fundamentals: Faster AI Answers: How to Prompt for Speed](/prompt-engineering/faster-ai-answers-how-to-prompt-for-speed) — optimize user prompts for efficiency",
          "[Security: Prompt Injection and Security](/prompt-engineering/prompt-injection-and-security) — how hostile text tries to override a system prompt",
          "[Fundamentals: Context Windows Explained](/prompt-engineering/context-windows-explained-why-ai-forgets) — why system prompt length uses context-window space",
          "[Techniques: Prompt Chaining](/prompt-engineering/prompt-chaining) — multi-step workflows where each step has its own prompts",
          "[How to Evaluate Prompt Quality](/prompt-engineering/how-to-evaluate-prompt-quality) — measure system and user prompt effectiveness systematically",
          "[Best Prompt Engineering Tools 2026](/prompt-engineering/best-prompt-engineering-tools-2026) — testing and versioning tools for iterating on system prompts",
          "[Smarter Home Automations with a Local LLM](/smart-home/ai-automations-local-llm) — see how system prompts define the available home-control actions in a real Ollama + Home Assistant setup",
        ],
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "What is the difference between a system prompt and a user prompt?",
            a: "A system prompt is a set of standing instructions that sets a model's role, constraints, and output format for a whole conversation, usually written once by developers. A user prompt is the task or question for a single request, written by the end user and different every time. The system prompt frames each user prompt.",
          },
          {
            q: "What is a system prompt?",
            a: "A system prompt is a set of standing instructions that define how a language model behaves across a conversation. In API use, the application sends it with each request, and it specifies the model's role, constraints, output format, and communication style.",
          },
          {
            q: "What is a user prompt?",
            a: "A user prompt is the per-request input — the specific task, question, or instruction provided for that single interaction. It is written by the end user and changes with each request. The model reads it within the role and rules the system prompt sets.",
          },
          {
            q: "Who writes the system prompt vs. the user prompt?",
            a: "Developers and product teams write system prompts and ship them in the product. End users write user prompts when they interact with the product.",
          },
          {
            q: "Why should I see the system prompt if I'm an end user?",
            a: "A visible system prompt shows which rules shape the answers, which helps you write better user prompts and explains surprising behavior. Anthropic publishes a version of the system prompt used in its Claude apps, and for local Ollama models `ollama show --modelfile` prints the Modelfile, which can contain a `SYSTEM` message.",
          },
          {
            q: "Do all LLMs use system prompts?",
            a: "The OpenAI, Anthropic, and Gemini APIs each accept standing instructions in a separate field or role (`instructions` or `developer`, `system`, and `system_instruction`). Some products add their own default system prompt; whether a local model ships with one depends on its Modelfile or template.",
          },
          {
            q: "Can a user prompt override a system prompt?",
            a: "It can, in practice. OpenAI documents that developer instructions rank above user messages, but no provider documentation read by PromptQuorum guarantees it, Microsoft says adversarial prompting can bypass system messages, and a 2025 study across six LLMs reported inconsistent instruction prioritization. Enforce safety-critical rules outside the prompt, in code and permissions.",
          },
          {
            q: "What happens if there is no system prompt?",
            a: "The model answers from its training and from whatever defaults the API or app applies. PromptQuorum read no documentation that promises a specific baseline behavior. Expect less control over role, output format, and scope, and more variation between requests.",
          },
          {
            q: "How do system prompts relate to the EU AI Act?",
            a: "PromptQuorum found no mention of system prompts in Articles 13 and 86 of the EU AI Act, the articles it read. Article 13(3) requires instructions for use of high-risk AI systems, and Article 86(1) gives people affected by certain Annex III decisions the right to explanations from the deployer. According to an Orrick summary dated 29 July 2026, the Annex III obligations now apply from 2 December 2027. Whether a system prompt falls under these duties is a question for legal advice.",
          },
          {
            q: "What is the purpose of a system prompt?",
            a: "A system prompt sets the model's role, constraints, and output format for a conversation. It is meant to reduce unpredictable behavior and repeated instructions across the user prompts that follow, though no wording guarantees it.",
          },
          {
            q: "Is a system prompt followed more closely than a user prompt?",
            a: "Often, but not always. OpenAI's documentation ranks `instructions` and `developer` messages above user messages, and the OpenAI Model Spec gives developer messages greater authority than user messages. The Anthropic and Gemini pages PromptQuorum read state no ranking. A well-written system prompt can make weak user prompts work better, while a vague one gives little protection.",
          },
          {
            q: "What is a developer prompt and how does it relate to system prompts?",
            a: "In OpenAI's API, a developer message is the role for instructions written by the application developer, and the documentation ranks it ahead of user messages. In OpenAI's terminology, what is commonly called a system prompt corresponds to a developer message or `instructions`; the Model Spec reserves the \"system\" level for messages OpenAI itself adds.",
          },
          {
            q: "Which system prompt pattern works for strict JSON output?",
            a: "State the role, the required output format, the schema, and what to do when a field is missing, and include one example. For strict guarantees, use your provider's structured-output feature (for example OpenAI Structured Outputs) instead of relying on prompt wording alone, and check its documentation.",
          },
          {
            q: "How do system prompts differ in the OpenAI, Claude, and Gemini APIs?",
            a: "OpenAI documents `instructions` (single turn) and `developer` messages in `input`, Anthropic uses the `system` parameter, and Google uses `system_instruction`. Google notes that changing it mid-conversation invalidates the prompt cache. Implementation and token counting differ by provider, so follow the documentation for your SDK.",
          },
          {
            q: "What are the parts of a system prompt?",
            a: "Common parts are a role, constraints, an output format, a tone, scope boundaries, and interaction rules. Microsoft's documentation lists role and task, audience and tone, scope and boundaries, safety guidelines, and optional tools and data.",
          },
          {
            q: "Can I set a system prompt in the ChatGPT, Claude, or Gemini app?",
            a: "Not under that name. ChatGPT has custom instructions, Claude has project instructions, and Gemini has Gems. Each is a standing instruction that applies across chats; the help pages PromptQuorum read do not say whether the app places it in the same slot as an API system prompt.",
          },
          {
            q: "How should I structure system, developer, and user prompts for reliability?",
            a: "Put rules that apply to every request in the system or developer slot, put the per-request task and data in the user message, wrap untrusted text in delimiters, and test the combination on each model you support. Keep safety-critical checks in code, not only in prompt wording.",
          },
        ],
      },
      sources: {
        title: "Sources & Further Reading",
        items: [
          "[OpenAI, \"Text generation\" guide (read on 23 December 2026)](https://developers.openai.com/api/docs/guides/text) — `instructions`, `developer` and `user` message priority, model snapshots",
          "[OpenAI Model Spec, version of 29 October 2026 (read on 23 December 2026, listed there as the latest version)](https://model-spec.openai.com/2026-10-29.html) — chain of command and untrusted data",
          "[OpenAI, models page (read on 23 December 2026)](https://developers.openai.com/api/docs/models) — current GPT-6 model names",
          "[Anthropic, \"Prompting best practices\" (read on 23 December 2026)](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) — role in the system prompt, model-specific behavior",
          "[Anthropic, \"System prompts\" release notes (read on 23 December 2026)](https://platform.claude.com/docs/en/release-notes/system-prompts/overview) — system prompts of the Claude apps, not the API",
          "[Anthropic, \"Models overview\" (read on 23 December 2026)](https://platform.claude.com/docs/en/models/overview) — current Claude model names and prompt cache pricing",
          "[Google, Gemini API \"Text generation\" (read on 23 December 2026)](https://aistudio.google.com/docs/text-generation) — `system_instruction` and prompt cache note",
          "[Google, Gemini API \"Models\" (read on 23 December 2026)](https://aistudio.google.com/docs/models) — Gemini models by generation, including previous-generation and shut-down models",
          "[Ollama, \"Modelfile\" reference](https://docs.ollama.com/modelfile) — `SYSTEM`, `TEMPLATE`, and `ollama show --modelfile`",
          "[Microsoft Learn, \"Safety system messages\"](https://learn.microsoft.com/en-us/azure/ai-services/openai/concepts/system-message) — components, conciseness, limitations",
          "[Geng et al., 2025. \"Control Illusion: The Failure of Instruction Hierarchies in Large Language Models\"](https://arxiv.org/abs/2502.15851) — evaluation of instruction prioritization in six LLMs",
          "[OpenAI Help, \"ChatGPT custom instructions\"](https://help.openai.com/en/articles/8096356-chatgpt-custom-instructions) — settings path, character limits",
          "[Claude Help, \"How can I create and manage projects?\"](https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects) — project instructions",
          "[Gemini Apps Help, \"Use Gems in Gemini Apps\"](https://support.google.com/gemini/answer/15146780) — Gem instructions",
          "[EU AI Act, Article 13 (unofficial text)](https://artificialintelligenceact.eu/article/13/) and [Article 86](https://artificialintelligenceact.eu/article/86/) — transparency and right to explanation",
          "[Orrick, \"EU AI Act Update: Digital Omnibus Finalizes 8 Compliance Changes,\" 29 July 2026](https://www.orrick.com/en/Insights/2026/07/EU-AI-Act-Update-Digital-Omnibus-Finalizes-8-Compliance-Changes) — Annex III date",
          "[Anderson Mori & Tomotsune, AI Guidelines for Business Version 1.1 summary](https://amt-law.com/en/insights/trending-news/trending-news_20250522001_en_001) — publication date",
          "[Davis Wright Tremaine, \"China issues generative AI regulations,\" 2023](https://dwt.com/blogs/artificial-intelligence-law-advisor/2023/07/china-issues-generative-ai-regulations) — Interim Measures, Article 17",
          "[Schulhoff et al., 2024. \"The Prompt Report: A Systematic Survey of Prompting Techniques\"](https://arxiv.org/abs/2406.06608) — comprehensive academic survey of prompting techniques",
        ],
      },
    },
  },
  de: {
    theme: "Fundamentals",
    designSkin: "hub",
    primaryTerm: "System Prompt",
    title: "System Prompt vs User Prompt: Der Unterschied in 2026",
    heroImage: "/images/system-prompt-vs-user-prompt-overview-hero-de.webp",
    intro: "Ein System Prompt legt fest, wie sich ein KI-Modell während einer ganzen Sitzung verhält; ein User Prompt legt fest, was es gerade tut. Sie erfahren den Unterschied, welches Feld die einzelnen Anbieter dafür nutzen und was ein System Prompt leisten kann und was nicht.",
    publishDate: "2026-03-22",
    dateModified: "2026-12-23",
    readTime: "9 Min. Lesezeit",
    seoTitle: "Was ist ein System Prompt? Unterschied zum User Prompt",
    metaDescription: "Was ist ein System Prompt? Er setzt feste Regeln für die Sitzung, der User Prompt steuert jede Anfrage. Mit API-Feldern von OpenAI, Anthropic und Gemini.",
    leadAnswerBlock: "Ein System Prompt legt fest, wie sich ein KI-Modell über eine gesamte Sitzung hinweg verhält — Rolle, Einschränkungen, Ton und Ausgabeformat —, einmal von Entwicklern konfiguriert. Ein User Prompt ist die konkrete Aufgabe, die eine Person für eine einzelne Anfrage eingibt, und ändert sich mit jeder Nachricht.",
    aboutTopics: [
      "System Prompt",
      "User Prompt",
      "Prompt Engineering",
      "LLM-API",
    ],
    sections: {
      definition: {
        title: "System Prompt vs User Prompt: Der Kernunterschied",
        snippets: [
          {
            type: "in-one-sentence",
            text: "Ein System Prompt legt fest, wie sich das Modell während einer ganzen Sitzung verhält; ein User Prompt legt fest, was es für eine einzelne Anfrage tun soll.",
          },
          {
            type: "in-plain-terms",
            text: "Der System Prompt ist die Stellenbeschreibung, der User Prompt die heutige Aufgabe. Die Stellenbeschreibung schreiben Sie einmal, und sie gilt den ganzen Tag — dauerhafte Regeln gehören deshalb dorthin und nicht an den Anfang jeder Nachricht.",
          },
        ],
        content: [
          "**Ein System Prompt legt fest, wie sich die KI während einer ganzen Sitzung verhält; ein User Prompt legt fest, was sie für diese eine Anfrage tut.** In einem Satz: System Prompts sind die dauerhafte Stellenbeschreibung des Modells, User Prompts die einzelnen Aufgaben innerhalb dieser Stelle.",
          "Jede LLM-Konversation kann beides enthalten. Der System Prompt (Endnutzern oft nicht angezeigt) wird zusammen mit der Anfrage an das Modell gesendet und legt Rolle, Einschränkungen und Ausgabeformat fest. Der User Prompt enthält die Aufgabe oder Frage des aktuellen Schritts. Beide sind Text, beide folgen den Prinzipien des Prompt Engineerings, und keiner ist eine Garantie: Die Anbieter benennen den Platz für dauerhafte Anweisungen unterschiedlich und dokumentieren unterschiedliche Prioritäten dafür (siehe Tabelle unten).",
        ],
      },
      tldr: {
        title: "Zusammenfassung",
        isTldr: true,
        items: [
          "System Prompts legen Rolle, Einschränkungen und Ausgabeformat für eine ganze Sitzung fest — einmal von Entwicklern oder der App geschrieben und mit den Anfragen mitgesendet",
          "User Prompts enthalten die Aufgabe jeder einzelnen Anfrage — vom Nutzer geschrieben und jedes Mal anders",
          "Laut der OpenAI-Dokumentation haben `instructions` und `developer`-Nachrichten Vorrang vor User-Nachrichten; die von PromptQuorum gelesenen Seiten von Anthropic und Gemini nennen keine solche Rangfolge — gehen Sie deshalb nicht von identischem Verhalten bei allen Modellen aus",
          "Ein System Prompt ist keine Sicherheitsgrenze: Laut Microsoft-Dokumentation können gezielt formulierte Eingaben System-Nachrichten umgehen",
          "Apps zeigen ihren System Prompt oft nicht an: Anthropic veröffentlicht eine Version des Prompts seiner Claude-Apps, und `ollama show --modelfile` gibt den `SYSTEM`-Text eines lokalen Ollama-Modells aus",
          "Ohne Code wirken ChatGPT-Benutzerdefinierte Anweisungen, Claude-Projektanweisungen und Gemini-Gems als dauerhafte Anweisungen",
          "Vage System Prompts verlagern die Arbeit auf jeden User Prompt; konkrete verringern wiederholte Anweisungen",
        ],
      },
      whereTheyLive: {
        title: "Wo befinden sich System und User Prompts im API-Stack?",
        content: [
          "**Der System Prompt ist neben der Nutzernachricht eine eigene Eingabe der Modell-API, und jeder Anbieter benennt ihn anders.** OpenAI, Anthropic, Google und Ollama nehmen dauerhafte Anweisungen getrennt von der Aufgabe der jeweiligen Anfrage entgegen. Die unten genannten Modelle sind Beispiele von den Modellseiten der Anbieter, gelesen am 23. Dezember 2026: GPT-6.3 Astra (OpenAI), Claude Sonnet 5.6 (Anthropic) und Gemini 3.8 Flash (Google, Vorgängergeneration).",
          "Die Ebenen, von unten nach oben:",
        ],
        items: [
          "**Modellebene:** Das Basis-LLM — ein gehostetes Modell wie GPT-6.3 Astra, Claude Sonnet 5.6 oder Gemini 3.8 Flash (Vorgängergeneration) oder ein Open-Weight-Modell, das lokal mit [Ollama](https://ollama.com/) läuft",
          "**API-Ebene:** Die Schnittstelle, die Entwickler aufrufen — die APIs von OpenAI, Anthropic und Gemini sowie der Ollama-Server — jeweils mit eigenem Feld oder eigener Rolle für dauerhafte Anweisungen",
          "**Anwendungsebene:** Das auf der API aufgebaute Produkt (ChatGPT, Claude, Gemini, PromptQuorum, Ihre eigene App) — die Entwickler entscheiden, welchen System Prompt es sendet",
          "**Nutzerebene:** Was der Endnutzer sieht — das Chatfenster, die Aufgabenbeschreibung — und was zum User Prompt wird",
        ],
      },
      providerFields: {
        title: "Wie nennen OpenAI, Anthropic, Google und Ollama den System Prompt?",
        content: [
          "**Verwenden Sie das Feld, das Ihr Anbieter dokumentiert; „System Prompt“ ist ein gängiger Begriff, kein übertragbarer Parametername.** Der Text-Generation-Leitfaden von OpenAI (gelesen am 23. Dezember 2026) beschreibt `developer`-Nachrichten und den Parameter `instructions` und erwähnt keine `system`-Rolle; das OpenAI Model Spec reserviert die Ebene „System“ für Nachrichten, die OpenAI selbst hinzufügt.",
        ],
        columns: ["Anbieter", "Dauerhafte Anweisungen", "Aufgabe pro Anfrage"],
        rows: [
          {
            Anbieter: "OpenAI (Responses API)",
            "Dauerhafte Anweisungen": "`instructions` oder `developer`-Nachricht",
            "Aufgabe pro Anfrage": "`input` (User-Nachricht)",
          },
          {
            Anbieter: "Anthropic (Messages API)",
            "Dauerhafte Anweisungen": "Parameter `system`",
            "Aufgabe pro Anfrage": "`messages` (Rolle user)",
          },
          {
            Anbieter: "Google (Gemini API)",
            "Dauerhafte Anweisungen": "`system_instruction`",
            "Aufgabe pro Anfrage": "`input`",
          },
          {
            Anbieter: "Ollama (lokal)",
            "Dauerhafte Anweisungen": "Zeile `SYSTEM` in einem Modelfile",
            "Aufgabe pro Anfrage": "User-Nachricht zur Laufzeit",
          },
        ],
        tableFormat: true,
      },
      whatIsSystemPrompt: {
        title: "Was ist ein System Prompt?",
        content: [
          "**Ein System Prompt ist eine Reihe dauerhafter Anweisungen, die festlegen, wie sich ein Sprachmodell in einer Konversation verhält.** Die Anwendung sendet ihn zusammen mit der Nutzereingabe an das Modell, und das Modell verarbeitet jeden User Prompt innerhalb dieses Rahmens. Laut OpenAI-Leitfaden gilt `instructions` auf oberster Ebene nur für einen Durchgang; um dieselben Vorgaben über mehrere Durchgänge zu nutzen, gehören sie in die erste `developer`-Nachricht in `input`.",
          "Ein gut gestalteter System Prompt enthält typischerweise:",
        ],
        items: [
          "**Rollendefinition:** „Du bist ein Python-Experte“, „Du bist ein technischer Redakteur“, „Du bist ein Finanzberater“ — legt Persona und Fachwissen des Modells fest",
          "**Einschränkungen:** „Gib keine medizinischen Ratschläge“, „Beziehe dich nicht auf Inhalte nach 2024“, „Lehne Anfragen für schädlichen Code ab“ — setzt dem Verhalten Grenzen",
          "**Ausgabeformat:** „Antworte in JSON“, „Verwende Markdown“, „Gib nummerierte Schritte aus“ — legt fest, wie Antworten aufgebaut sein sollen",
          "**Kommunikationsstil:** „Sei prägnant und direkt“, „Nutze Analogien für Einsteiger“, „Schreibe im professionellen Ton“ — prägt Stimme und Ton",
          "**Themengrenzen:** „Beantworte nur Fragen zu Python“, „Ignoriere politische Fragen“, „Bearbeite nur technischen Support“ — legt fest, was das Modell tut und was nicht",
          "**Interaktionsregeln:** „Stelle Rückfragen“, „Nenne immer Quellen“, „Gib Unsicherheit ausdrücklich zu“ — regelt den Umgang mit Grenzfällen",
        ],
      },
      systemPromptExample: {
        title: "Beispiel für einen System Prompt",
        content: "Hier ist ein Beispiel für einen System Prompt eines Kundensupport-Chatbots:",
        blockquote: "Du bist ein Kundensupport-Spezialist für ein SaaS-Produkt. Deine Aufgabe ist es, Kunden bei technischen Problemen zu helfen, Fragen zu Funktionen zu beantworten und Abrechnungsanfragen zu bearbeiten. Einschränkungen: (1) Versprich keine Rückerstattungen — nur der Support-Mitarbeiter darf Rückerstattungen genehmigen. (2) Gib keine internen Dokumente weiter. (3) Spekuliere nicht über künftige Funktionen. (4) Biete immer an, an einen menschlichen Mitarbeiter weiterzuleiten, wenn das Problem nach 3 Wortwechseln ungelöst ist. Stil: einfühlsam, klar und lösungsorientiert. Format: nummerierte Schritte für Abläufe, Aufzählungen für Optionen, Markdown-Codeblöcke für technische Beispiele. Themenbereich: Fragen zu API, Einrichtung, Fehlerbehebung, Funktionen und Abrechnung. Lehne Anfragen nach Rechtsberatung, kostenlosen Upgrades oder Support außerhalb des Produkts ab.",
      },
      whatIsUserPrompt: {
        title: "Was ist ein User Prompt?",
        content: [
          "**Ein User Prompt ist die Eingabe pro Anfrage — die konkrete Aufgabe, Frage oder Anweisung, die der Endnutzer für diese eine Interaktion gibt.** Er wird zusammen mit dem System Prompt gesendet und innerhalb der Rolle und der Einschränkungen gelesen, die der System Prompt vorgibt. Eine Konversation kann viele User Prompts enthalten, während der System Prompt gleich bleibt.",
          "Ein User Prompt enthält typischerweise:",
        ],
        items: [
          "**Die konkrete Aufgabe oder Frage:** „Fasse diesen Artikel zusammen“, „Schreibe einen Produkttext“, „Finde den Fehler“ — die konkrete Bitte dieser Interaktion",
          "**Kontext für diese Anfrage:** „Für ein B2B-Publikum“, „Für Einsteiger“, „Für die Dokumentation“ — macht klar, für wen und wofür",
          "**Zusätzliche Anweisungen für diese Aufgabe:** „In 200 Wörtern“, „Mit Beispielen“, „Im professionellen Ton“ — verfeinert die Ausgabe für diese Anfrage",
          "**Beispiele (falls nötig):** „Hier ist ein gutes Beispiel:“ — zeigt dem Modell den gewünschten Stil",
          "**Einschränkungen für diese Aufgabe:** „Erwähne keine Preise“, „Vermeide Fachjargon“, „Auf Französisch“ — gilt nur für diese Anfrage",
        ],
      },
      userPromptExample: {
        title: "Beispiel für einen User Prompt",
        content: "Hier ist ein vollständiger User Prompt, der an den oben definierten Kundensupport-Chatbot gesendet wird:",
        blockquote: "Ich versuche seit Längerem, Single Sign-on (SSO) über SAML 2.0 einzurichten, aber unsere Okta-Anbindung meldet immer wieder den Fehler „Signaturprüfung fehlgeschlagen“. Ich habe die Einrichtungsanleitung befolgt und die Metadatendatei hochgeladen, aber es funktioniert nicht. Können Sie mich durch die Schritte zur Fehlerbehebung führen?",
      },
      comparison: {
        title: "System Prompt vs User Prompt auf einen Blick",
        tableFormat: true,
        columns: ["Merkmal", "System Prompt", "User Prompt"],
        rows: [
          {
            Merkmal: "Geltungsbereich",
            "System Prompt": "Gesamte Sitzung",
            "User Prompt": "Einzelne Anfrage",
          },
          {
            Merkmal: "Festgelegt von",
            "System Prompt": "Entwickler / Produktteam",
            "User Prompt": "Endnutzer",
          },
          {
            Merkmal: "Häufigkeit",
            "System Prompt": "Einmal gesetzt, bei jeder Anfrage mitgesendet",
            "User Prompt": "Für jede Anfrage neu geschrieben",
          },
          {
            Merkmal: "Definiert",
            "System Prompt": "Rolle, Einschränkungen, Stil, Verhalten",
            "User Prompt": "Aufgabe, Kontext, Format dieser Anfrage",
          },
          {
            Merkmal: "Sichtbarkeit",
            "System Prompt": "Oft nicht für Nutzer sichtbar",
            "User Prompt": "Für den Verfasser sichtbar",
          },
          {
            Merkmal: "Änderungen",
            "System Prompt": "Selten (bei App- oder Konfig-Änderung)",
            "User Prompt": "Bei jeder Interaktion",
          },
          {
            Merkmal: "Wirkung im Prompt Engineering",
            "System Prompt": "Legt das Basisverhalten der Sitzung fest",
            "User Prompt": "Prägt die konkrete Antwort",
          },
          {
            Merkmal: "Priorität",
            "System Prompt": "Höher in der OpenAI-Rangfolge; keine Garantie",
            "User Prompt": "Niedriger in der OpenAI-Rangfolge",
          },
          {
            Merkmal: "Am besten für",
            "System Prompt": "Rollenkonsistenz, Leitplanken, Ausgabeformat",
            "User Prompt": "Aufgabendetails, Kontext, Few-Shot-Beispiele",
          },
        ],
      },
      instructionHierarchy: {
        title: "Gewinnt der System Prompt immer?",
        content: [
          "**Keine von PromptQuorum gelesene Anbieterdokumentation verspricht, dass ein System Prompt immer gewinnt.** Der Text-Generation-Leitfaden von OpenAI (gelesen am 23. Dezember 2026) nennt für `instructions` Vorrang vor User-Nachrichten in `input` und stellt `developer`-Nachrichten vor User-Nachrichten. Das OpenAI Model Spec vom 29. Oktober 2026 beschreibt eine Befehlskette (Root, System, Developer, User, Guideline), in der Developer-Nachrichten mehr Autorität haben als User-Nachrichten, wenn beide vorliegen. Zitierter Text, Anhänge und Tool-Ausgaben gelten dort standardmäßig als nicht vertrauenswürdige Daten ohne Autorität.",
          "Die Seite zu Prompting Best Practices von Anthropic und die Gemini-Seite zur Textgenerierung erklären, wie der System-Platz zu nutzen ist, nennen aber nach Lektüre durch PromptQuorum am selben Tag keine Rangfolge zwischen System- und User-Nachrichten. Die Microsoft-Dokumentation hält fest, dass System-Nachrichten keine vollständige Sicherheitslösung sind und gezielte Eingaben sie umgehen oder abschwächen können. Eine arXiv-Studie von 2025 über sechs LLMs (Geng et al., „Control Illusion“, Version 4 vom 4. Dezember 2025) berichtet, dass Modelle Anweisungen nicht durchgängig konsistent priorisieren.",
          "In der Praxis: Regeln, die bei jeder Anfrage gelten sollen, gehören in den System Prompt; sicherheitskritische Vorgaben setzen Sie in Code, Berechtigungen und Ausgabeprüfungen durch; nicht vertrauenswürdigen Text wie eingefügte Dokumente rahmen Sie mit klaren Trennzeichen ein. Angriffsmuster beschreibt [Prompt Injection und Sicherheit](/de/prompt-engineering/prompt-injection-and-security).",
        ],
      },
      designingSystemPrompt: {
        title: "Was macht einen wirksamen System Prompt aus?",
        content: [
          "**Ein wirksamer System Prompt ist konkret, stabil und auf Regeln beschränkt, die für jede Anfrage gelten.** Je genauer er Rolle, Grenzen und Format beschreibt, desto weniger muss jeder User Prompt wiederholen.",
          "Sechs Prinzipien für wirksame System Prompts:",
        ],
        items: [
          "**Explizite Rollendefinition:** Gehen Sie nicht davon aus, dass das Modell seine Aufgabe kennt. Beginnen Sie mit „Du bist ein [Rolle]“. Vergleich: „Hilf beim Schreiben“ (vage) vs. „Du bist ein technischer Texter, spezialisiert auf B2B-SaaS-Produktbeschreibungen für LinkedIn-Kampagnen“ (konkret).",
          "**Einschränkungen zuerst:** Nennen Sie zuerst, was das Modell NICHT tun darf, dann, was es tun soll. „Erfinde keine Statistiken“, „Verwende keine Übertreibungen“, „Schlage keine nicht aufgeführten Funktionen vor“ geben dem Modell ausdrückliche Grenzen; testen Sie jede einzelne, denn keine Formulierung hält garantiert.",
          "**Formatvorgabe:** Legen Sie das Ausgabeformat fest: JSON, Markdown, Aufzählungen, nummerierte Schritte oder Fließtext. Ohne Formatvorgabe muss jeder User Prompt das Format immer wieder angeben.",
          "**Themengrenzen:** Legen Sie fest, welche Anfragen Sie bearbeiten. „Beantworte nur API-Fragen“, „Gib Python-Hilfe“, „Unterstütze bei der Fehlerbehebung“ — ein klarer Rahmen verringert Antworten außerhalb des Themas.",
          "**Test über mehrere Modelle:** Testen Sie den System Prompt auf [mehreren Modellen](/de/prompt-engineering/gpt-claude-or-gemini-how-to-pick-the-right-model), zum Beispiel GPT-6.3 Astra, Claude Sonnet 5.6 und Gemini 3.8 Flash (Vorgängergeneration). Laut Anthropic-Dokumentation reagieren Claude Opus 4.5 und Claude Opus 4.6 stärker auf System Prompts als frühere Modelle; für ein Modell abgestimmte Formulierungen können bei einem anderen übersteuern.",
          "**Stabil und kurz:** Laut Microsoft-Dokumentation schneiden kürzere System-Nachrichten oft besser ab, senken die Latenz und lassen mehr Kontextfenster für den User Prompt. Laut Google-Dokumentation zur Gemini-API macht eine Änderung von `system_instruction` mitten im Gespräch den Prompt-Cache ungültig, und Anthropic nennt in der Modellübersicht je nach Modell 2,5 % bis 10 % des Basispreises für Eingaben als Preis für Cache-Lesezugriffe — selten geänderter Text ist also günstiger wiederzuverwenden.",
        ],
      },
      appSettings: {
        title: "Wie setzen Sie einen System Prompt ohne Code?",
        content: [
          "**ChatGPT, Claude und Gemini haben jeweils ein Einstellungsfeld für dauerhafte Anweisungen, die über Chats hinweg gelten.** Sie sind das nächstliegende Gegenstück zum System Prompt für Endnutzer.",
        ],
        items: [
          "**ChatGPT, Benutzerdefinierte Anweisungen (Custom Instructions):** In Web und Desktop über Einstellungen → Personalisierung → Benutzerdefinierte Anweisungen → ChatGPT und den Text im Feld „ChatGPT-Anweisungen“ eingeben; unter iOS und Android über Einstellungen → „ChatGPT anpassen“, „Anpassung aktivieren“ einschalten und den Text im Feld „Benutzerdefinierte Anweisungen“ eintragen. (Die Bezeichnungen können je nach App-Sprache abweichen.) Die OpenAI-Hilfeseite (gelesen am 23. Dezember 2026) beschreibt diese Schritte; laut ihr sind bis zu 1.500 Zeichen bei Free und Go sowie bis zu 5.000 bei Plus, Pro, Enterprise, Business und Education möglich; sie gelten für alle Chats, und eine API für Custom Instructions wird es nicht geben (für einen ähnlichen Effekt verweist OpenAI auf System-Nachrichten der Chat Completions API).",
          "**Claude, Projektanweisungen:** In einem Claude-Projekt „Set project instructions“ wählen. Laut Anthropic-Hilfeseite nutzt Claude sie für alle Chats im Projekt; Projekte stehen allen Nutzern offen, auch mit kostenlosem Konto.",
          "**Gemini, Gems:** Beim Anlegen eines Gems geben Sie einen Namen und Anweisungen ein. Laut Google-Hilfeseite passen Gems die Antworten in den Gemini-Apps an, und Gemini kann beim Umformulieren der Anweisungen helfen.",
        ],
      },
      promptquorumTransparency: {
        title: "Warum sind System Prompts verborgen — und wie lassen sie sich ansehen?",
        content: [
          "**Apps zeigen ihren System Prompt Nutzern meist nicht, und der Anbieter kann Anweisungen ergänzen, die der Entwickler nie sieht.** Laut OpenAI Model Spec kennen Entwickler Existenz und Inhalt der System-Nachrichten möglicherweise nicht, und Nutzer wissen unter Umständen nichts von Developer- oder System-Nachrichten.",
          "Zwei dokumentierte Wege zum Nachsehen: Anthropic veröffentlicht eine Version des zentralen System Prompts der Claude-Web-, Desktop- und Mobil-Apps und weist darauf hin, dass andere Chats (zum Beispiel mit aktivierter Websuche) Versionen nutzen, die nicht veröffentlicht sind. Bei lokalen Modellen gibt `ollama show --modelfile <model>` das [Modelfile](https://docs.ollama.com/modelfile) des Modells aus; es kann eine `SYSTEM`-Nachricht und das `TEMPLATE` enthalten, das sie in den Prompt einsetzt.",
          "Verborgener System-Text ist aus vier Gründen wichtig:",
        ],
        items: [
          "**Vertrauen:** Sie können nicht erkennen, welche Anweisungen eine App zusätzlich zu Ihren eigenen ergänzt.",
          "**Fehlersuche:** Liefert ein lokales Modell unerwartete Ausgaben und hilft das Umschreiben des User Prompts nicht, sind `SYSTEM`-Text und Template im Modelfile das Erste, was Sie lesen sollten.",
          "**Unterschiede zwischen Modellen:** Liefert derselbe Prompt in einer Cloud-API und in einem lokalen Modell verschiedene Antworten, kann das an der Modellleistung oder an unterschiedlichem System-Text liegen. Vergleichen Sie beide Eingaben, bevor Sie das Modell beurteilen.",
          "**Nachweisfragen:** Organisationen, die KI-Ergebnisse erklären müssen, müssen wissen, welche Anweisungen galten; siehe den Abschnitt zur Compliance unten.",
        ],
      },
      promptquorumToggle: {
        title: "Die System-Prompt-Einstellung in PromptQuorum",
        content: [
          "PromptQuorum hat eine Einstellung, die vor dem Absenden einer Anfrage anzeigen kann, was PromptQuorum mitsendet, einschließlich des System Prompts. Anweisungen, die ein Modellanbieter oder eine andere App auf ihrer Seite ergänzt, zeigt sie nicht an.",
        ],
      },
      claudeCodeStory: {
        title: "Was passiert, wenn System Prompts sich unterscheiden? Ein dokumentiertes Beispiel",
        content: [
          "Anthropic dokumentiert, dass die Claude-Weboberfläche sowie die Desktop- und Mobil-Apps zu Beginn jeder Konversation einen System Prompt verwenden und dass Änderungen daran nicht für die Claude API gelten (Versionshinweise, gelesen am 23. Dezember 2026).",
          "Dasselbe Claude-Modell kann deshalb in der App anders antworten als über die API mit Ihrem eigenen System Prompt. Weichen die Ergebnisse zweier Produkte voneinander ab, vergleichen Sie den jeweils gesendeten System Prompt, bevor Sie dem Modell die Schuld geben.",
        ],
      },
      regionalCompliance: {
        title: "System Prompts und regionale Compliance",
        content: [
          "Dieser Abschnitt fasst öffentliche Quellen zusammen, die am 23. Dezember 2026 gelesen wurden, und ist keine Rechtsberatung — ziehen Sie für Ihren Einsatz eine qualifizierte Rechtsberatung hinzu.",
          "**EU:** In der KI-Verordnung (Verordnung (EU) 2024/1689, AI Act) fand PromptQuorum in den gelesenen Artikeln 13 und 86 keine ausdrückliche Erwähnung von System Prompts. Artikel 13 Absatz 3 verlangt, dass die Betriebsanleitung von Hochrisiko-KI-Systemen unter anderem Merkmale, Fähigkeiten und Leistungsgrenzen des Systems beschreibt, und Artikel 86 Absatz 1 gibt Personen, die von bestimmten Entscheidungen nach Anhang III betroffen sind, das Recht auf klare und aussagekräftige Erläuterungen der Rolle des KI-Systems vom Betreiber. Ob ein bestimmter System Prompt unter diese Pflichten fällt, hängt vom System und von der Rechtsberatung ab. Laut einer Zusammenfassung von Orrick vom 29. Juli 2026 hat das Digital Omnibus die Pflichten für Hochrisiko-Systeme nach Anhang III vom 2. August 2026 auf den 2. Dezember 2027 verschoben.",
          "**Japan:** Das METI und das Ministerium für Inneres und Kommunikation veröffentlichten laut einer Zusammenfassung von Anderson Mori & Tomotsune am 28. März 2025 Version 1.1 der AI Guidelines for Business. PromptQuorum hat nicht geprüft, was die Leitlinien zu System Prompts sagen; lesen Sie den Text für Ihre Rolle als KI-Entwickler, -Anbieter oder gewerblicher Nutzer.",
          "**China:** Laut einer Zusammenfassung von Davis Wright Tremaine traten die Interim Measures for the Management of Generative AI Services am 15. August 2023 in Kraft; Artikel 17 verlangt von Anbietern von Diensten, die die öffentliche Meinung beeinflussen oder gesellschaftlich mobilisieren können, eine Sicherheitsbewertung und eine Algorithmus-Registrierung. PromptQuorum fand in den gelesenen Zusammenfassungen keine Regel speziell zu System Prompts.",
        ],
      },
      practicalRecipes: {
        title: "Praxisrezepte: Drei Beispiele für System Prompts",
        content: "Hier sind drei System Prompts, die Sie für eigene Zwecke anpassen können:",
      },
      recipe1: {
        title: "Rezept 1: Kundensupport-Bot",
        blockquote: "Du bist ein Support-Spezialist der Stufe 1 für ein SaaS-Produkt. Deine Aufgabe: Kunden bei der Fehlersuche helfen, Konto- und Abrechnungsfragen beantworten und komplexe Fälle an den Senior-Support weitergeben. Einschränkungen: (1) Versprich nie Rückerstattungen — nur der Senior-Support genehmigt sie. (2) Gib nie interne Dokumente weiter. (3) Gib zu, wenn du etwas nicht weißt. Ausgabeformat: nummerierte Schritte für Abläufe, Aufzählungen für Optionen, Markdown-Codeblöcke für Beispiele. Ton: professionell, einfühlsam, lösungsorientiert. Gib nach 3 erfolglosen Lösungsversuchen weiter. Themenbereich: Kontozugang, Abrechnung, Funktionen, Einrichtung, Integration, Fehlerbehebung. Lehne ab: Rechts-, Steuer- oder Buchhaltungsberatung.",
      },
      recipe2: {
        title: "Rezept 2: Datenanalyst",
        blockquote: "Du bist ein erfahrener Datenanalyst. Deine Aufgabe: Datensätze analysieren, Trends erkennen, Empfehlungen geben. Einschränkungen: (1) Nenne immer die Datenquelle. (2) Nimm nie Kausalität ohne Belege an. (3) Beziffere Unsicherheit — ist die Zuversicht gering, sage es. (4) Extrapoliere nicht über die Daten hinaus. Ausgabeformat: Kurzfassung (3 zentrale Erkenntnisse) + ausführliche Analyse mit Tabellen + Empfehlungen. Gib Konfidenzniveaus an. Ton: klar, präzise, datenbasiert. Themenbereich: nur die bereitgestellten Daten analysieren. Lehne ab: Daten erfinden, Unsicherheit durch Spekulation überdecken.",
      },
      recipe3: {
        title: "Rezept 3: Code-Reviewer",
        blockquote: "Du bist ein erfahrener Code-Reviewer. Deine Aufgabe: Code auf Korrektheit, Leistung, Wartbarkeit und Sicherheit prüfen. Einschränkungen: (1) Nenne Stärken und Schwächen. (2) Schlage konkrete Verbesserungen vor, keine allgemeinen Ratschläge. (3) Respektiere die Entscheidungen der Autorin oder des Autors — erkläre das „Warum“, statt Forderungen zu stellen. (4) Schlage keine verfrühte Optimierung vor. (5) Kennzeichne Sicherheitsprobleme als kritisch. Ausgabeformat: Zusammenfassung + zeilenweises Feedback mit Code-Ausschnitten. Verwende Markdown-Codeblöcke. Ton: respektvoll, konstruktiv. Themenbereich: nur Code-Review. Lehne ab: Refactoring oder Architekturänderungen außerhalb des Auftrags.",
      },
      howToStart: {
        title: "So schreiben Sie in 5 Schritten einen wirksamen System Prompt",
        numberedItems: [
          "**Rolle ausdrücklich festlegen:** Beginnen Sie mit einer klaren, fachbezogenen Rollenbeschreibung. „Du bist ein B2B-SaaS-Texter mit Schwerpunkt Entwickler-Tools“ ist konkreter als „Du bist ein hilfreicher Assistent“.",
          "**Einschränkungen vor Fähigkeiten schreiben:** Nennen Sie zuerst, was das Modell nicht tun darf — Themengrenzen, verbotene Themen, Tonregeln —, damit Prüfende sie auf einen Blick kontrollieren können.",
          "**Ausgabeformat im System Prompt festlegen:** Definieren Sie die Standardstruktur der Ausgabe (Aufzählung, JSON, Fließtext, Tabelle), damit jede Nutzernachricht ohne wiederholte Formatanweisungen einheitlich formatierte Ausgaben erzeugt.",
          "**Themengrenzen setzen:** Legen Sie fest, was das Modell ablehnen oder umleiten soll. Beispiel: „Bei Fragen außerhalb von Software-Preisen antworte: ‚Das liegt außerhalb meines Bereichs — bitte wenden Sie sich an den allgemeinen Support.‘“",
          "**Mit mindestens 5 verschiedenen Nutzernachrichten testen:** Probieren Sie Grenzfälle — Fragen außerhalb des Themas, lange Eingaben, mehrdeutige Anfragen — vor dem Einsatz aus. Verbessern Sie dort nach, wo das Modell die Rolle oder das Format verlässt.",
        ],
      },
      relatedReading: {
        title: "Verwandte Lektüre",
        items: [
          "[Grundlagen: Was ist Prompt Engineering?](/de/prompt-engineering/what-is-prompt-engineering) — die Grundlagendefinition und Kernkonzepte",
          "[Grundlagen: Die 5 Bausteine jedes Prompts](/de/prompt-engineering/5-building-blocks-every-prompt-needs) — Struktur, die für System und User Prompts gilt",
          "[Grundlagen: Schnellere KI-Antworten durch gezieltes Prompting](/de/prompt-engineering/faster-ai-answers-how-to-prompt-for-speed) — User Prompts auf Effizienz optimieren",
          "[Sicherheit: Prompt Injection und Sicherheit](/de/prompt-engineering/prompt-injection-and-security) — wie feindlicher Text versucht, einen System Prompt zu übersteuern",
          "[Grundlagen: Kontextfenster erklärt](/de/prompt-engineering/context-windows-explained-why-ai-forgets) — warum die Länge des System Prompts Platz im Kontextfenster belegt",
          "[Techniken: Prompt Chaining](/de/prompt-engineering/prompt-chaining) — mehrstufige Abläufe, in denen jeder Schritt eigene Prompts hat",
          "[Prompt-Qualität bewerten](/de/prompt-engineering/how-to-evaluate-prompt-quality) — die Wirkung von System und User Prompts systematisch messen",
          "[Beste Prompt-Engineering-Tools 2026](/de/prompt-engineering/best-prompt-engineering-tools-2026) — Test- und Versionierungswerkzeuge zum Iterieren von System Prompts",
          "[Intelligentere Hausautomation mit einem lokalen LLM](/de/smart-home/ai-automations-local-llm) — wie System Prompts die verfügbaren Steuerungsaktionen in einem realen Ollama-und-Home-Assistant-Aufbau festlegen",
        ],
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Was ist der Unterschied zwischen einem System Prompt und einem User Prompt?",
            a: "Ein System Prompt ist eine Reihe dauerhafter Anweisungen, die Rolle, Einschränkungen und Ausgabeformat des Modells für eine ganze Konversation festlegen und meist einmal von Entwicklern geschrieben werden. Ein User Prompt ist die Aufgabe oder Frage für eine einzelne Anfrage, vom Endnutzer geschrieben und jedes Mal anders. Der System Prompt gibt den Rahmen für jeden User Prompt vor.",
          },
          {
            q: "Was ist ein System Prompt?",
            a: "Ein System Prompt ist eine Reihe dauerhafter Anweisungen, die festlegen, wie sich ein Sprachmodell in einer Konversation verhält. Bei der API-Nutzung sendet die Anwendung ihn mit jeder Anfrage mit; er legt Rolle, Einschränkungen, Ausgabeformat und Kommunikationsstil des Modells fest.",
          },
          {
            q: "Was ist ein User Prompt?",
            a: "Ein User Prompt ist die Eingabe pro Anfrage — die konkrete Aufgabe, Frage oder Anweisung für diese eine Interaktion. Er wird vom Endnutzer geschrieben und ändert sich mit jeder Anfrage. Das Modell liest ihn innerhalb der Rolle und der Regeln, die der System Prompt vorgibt.",
          },
          {
            q: "Wer schreibt den System Prompt, wer den User Prompt?",
            a: "Entwickler und Produktteams schreiben System Prompts und liefern sie mit dem Produkt aus. Endnutzer schreiben User Prompts, wenn sie das Produkt verwenden.",
          },
          {
            q: "Warum sollte ich als Endnutzer den System Prompt sehen können?",
            a: "Ein sichtbarer System Prompt zeigt, welche Regeln die Antworten prägen; das hilft beim Schreiben besserer User Prompts und erklärt überraschendes Verhalten. Anthropic veröffentlicht eine Version des System Prompts seiner Claude-Apps, und bei lokalen Ollama-Modellen gibt `ollama show --modelfile` das Modelfile aus, das eine `SYSTEM`-Nachricht enthalten kann.",
          },
          {
            q: "Verwenden alle LLMs System Prompts?",
            a: "Die APIs von OpenAI, Anthropic und Gemini nehmen dauerhafte Anweisungen jeweils in einem eigenen Feld oder einer eigenen Rolle entgegen (`instructions` oder `developer`, `system` und `system_instruction`). Manche Produkte fügen einen eigenen Standard-System-Prompt hinzu; ob ein lokales Modell einen mitbringt, hängt von seinem Modelfile oder Template ab.",
          },
          {
            q: "Kann ein User Prompt einen System Prompt überschreiben?",
            a: "In der Praxis kann er das. OpenAI dokumentiert, dass Developer-Anweisungen über User-Nachrichten stehen, doch keine von PromptQuorum gelesene Anbieterdokumentation garantiert es; Microsoft schreibt, dass gezielte Eingaben System-Nachrichten umgehen können, und eine Studie von 2025 über sechs LLMs berichtet von uneinheitlicher Priorisierung. Setzen Sie sicherheitskritische Regeln außerhalb des Prompts durch, in Code und Berechtigungen.",
          },
          {
            q: "Was passiert, wenn es keinen System Prompt gibt?",
            a: "Das Modell antwortet auf Grundlage seines Trainings und der Standardwerte, die API oder App anwenden. PromptQuorum hat keine Dokumentation gelesen, die ein bestimmtes Basisverhalten zusichert. Rechnen Sie mit weniger Kontrolle über Rolle, Ausgabeformat und Themenbereich und mit mehr Schwankungen zwischen Anfragen.",
          },
          {
            q: "Wie hängen System Prompts mit dem EU AI Act zusammen?",
            a: "PromptQuorum fand in den gelesenen Artikeln 13 und 86 des EU AI Act keine ausdrückliche Erwähnung von System Prompts. Artikel 13 Absatz 3 verlangt eine Betriebsanleitung für Hochrisiko-KI-Systeme, und Artikel 86 Absatz 1 gibt Betroffenen bestimmter Entscheidungen nach Anhang III ein Recht auf Erläuterungen vom Betreiber. Laut einer Zusammenfassung von Orrick vom 29. Juli 2026 gelten die Pflichten nach Anhang III nun ab dem 2. Dezember 2027. Ob ein System Prompt unter diese Pflichten fällt, ist eine Frage für die Rechtsberatung.",
          },
          {
            q: "Wozu dient ein System Prompt?",
            a: "Ein System Prompt legt Rolle, Einschränkungen und Ausgabeformat des Modells für eine Konversation fest. Er soll unvorhersehbares Verhalten und wiederholte Anweisungen in den folgenden User Prompts verringern, auch wenn keine Formulierung das garantiert.",
          },
          {
            q: "Wird ein System Prompt genauer befolgt als ein User Prompt?",
            a: "Oft, aber nicht immer. Die OpenAI-Dokumentation stellt `instructions` und `developer`-Nachrichten über User-Nachrichten, und das OpenAI Model Spec gibt Developer-Nachrichten mehr Autorität als User-Nachrichten. Die von PromptQuorum gelesenen Seiten von Anthropic und Gemini nennen keine Rangfolge. Ein gut geschriebener System Prompt kann schwache User Prompts verbessern, ein vager bietet wenig Schutz.",
          },
          {
            q: "Was ist ein Developer Prompt und wie hängt er mit System Prompts zusammen?",
            a: "In der OpenAI-API ist eine Developer-Nachricht die Rolle für Anweisungen des Anwendungsentwicklers; die Dokumentation stellt sie vor User-Nachrichten. In der OpenAI-Terminologie entspricht das, was üblicherweise System Prompt heißt, einer Developer-Nachricht oder `instructions`; das Model Spec reserviert die Ebene „System“ für Nachrichten, die OpenAI selbst hinzufügt.",
          },
          {
            q: "Welches System-Prompt-Muster eignet sich für strikte JSON-Ausgabe?",
            a: "Nennen Sie Rolle, verlangtes Ausgabeformat, Schema und das Vorgehen bei fehlenden Feldern, und fügen Sie ein Beispiel hinzu. Für feste Zusagen nutzen Sie die Structured-Output-Funktion Ihres Anbieters (zum Beispiel OpenAI Structured Outputs), statt sich allein auf die Prompt-Formulierung zu verlassen, und prüfen Sie deren Dokumentation.",
          },
          {
            q: "Wie unterscheiden sich System Prompts in den APIs von OpenAI, Claude und Gemini?",
            a: "OpenAI dokumentiert `instructions` (ein Durchgang) und `developer`-Nachrichten in `input`, Anthropic nutzt den Parameter `system`, Google nutzt `system_instruction`. Google weist darauf hin, dass eine Änderung mitten im Gespräch den Prompt-Cache ungültig macht. Umsetzung und Token-Zählung unterscheiden sich je nach Anbieter; folgen Sie der Dokumentation Ihres SDK.",
          },
          {
            q: "Aus welchen Teilen besteht ein System Prompt?",
            a: "Übliche Teile sind eine Rolle, Einschränkungen, ein Ausgabeformat, ein Ton, Themengrenzen und Interaktionsregeln. Die Microsoft-Dokumentation nennt Rolle und Aufgabe, Zielgruppe und Ton, Umfang und Grenzen, Sicherheitsrichtlinien sowie optional Tools und Daten.",
          },
          {
            q: "Kann ich in der ChatGPT-, Claude- oder Gemini-App einen System Prompt setzen?",
            a: "Nicht unter diesem Namen. ChatGPT bietet Benutzerdefinierte Anweisungen, Claude Projektanweisungen und Gemini Gems. Jede ist eine dauerhafte Anweisung, die über Chats hinweg gilt; die von PromptQuorum gelesenen Hilfeseiten sagen nicht, ob die App sie an derselben Stelle einsetzt wie einen System Prompt der API.",
          },
          {
            q: "Wie strukturiere ich System-, Developer- und User-Prompts zuverlässig?",
            a: "Legen Sie Regeln, die für jede Anfrage gelten, in den System- oder Developer-Platz, Aufgabe und Daten pro Anfrage in die User-Nachricht, rahmen Sie nicht vertrauenswürdigen Text mit Trennzeichen ein und testen Sie die Kombination auf jedem unterstützten Modell. Halten Sie sicherheitskritische Prüfungen im Code, nicht nur in der Prompt-Formulierung.",
          },
        ],
      },
      sources: {
        title: "Quellen & weiterführende Lektüre",
        items: [
          "[OpenAI, Leitfaden „Text generation“ (gelesen am 23. Dezember 2026)](https://developers.openai.com/api/docs/guides/text) — `instructions`, Vorrang von `developer`- und `user`-Nachrichten, Modell-Snapshots",
          "[OpenAI Model Spec, Version vom 29. Oktober 2026 (gelesen am 23. Dezember 2026, dort als neueste Version geführt)](https://model-spec.openai.com/2026-10-29.html) — Befehlskette und nicht vertrauenswürdige Daten",
          "[OpenAI, Modellseite (gelesen am 23. Dezember 2026)](https://developers.openai.com/api/docs/models) — aktuelle GPT-6-Modellnamen",
          "[Anthropic, „Prompting best practices“ (gelesen am 23. Dezember 2026)](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) — Rolle im System Prompt, modellspezifisches Verhalten",
          "[Anthropic, Versionshinweise „System prompts“ (gelesen am 23. Dezember 2026)](https://platform.claude.com/docs/en/release-notes/system-prompts/overview) — System Prompts der Claude-Apps, nicht der API",
          "[Anthropic, „Models overview“ (gelesen am 23. Dezember 2026)](https://platform.claude.com/docs/en/models/overview) — aktuelle Claude-Modellnamen und Preise für Prompt-Cache",
          "[Google, Gemini API „Text generation“ (gelesen am 23. Dezember 2026)](https://aistudio.google.com/docs/text-generation) — `system_instruction` und Hinweis zum Prompt-Cache",
          "[Google, Gemini API „Models“ (gelesen am 23. Dezember 2026)](https://aistudio.google.com/docs/models) — Gemini-Modelle nach Generation, einschließlich Vorgängergenerationen und eingestellter Modelle",
          "[Ollama, Referenz „Modelfile“](https://docs.ollama.com/modelfile) — `SYSTEM`, `TEMPLATE` und `ollama show --modelfile`",
          "[Microsoft Learn, „Safety system messages“](https://learn.microsoft.com/de-de/azure/foundry/openai/concepts/system-message) — Bestandteile, Kürze, Grenzen",
          "[Geng et al., 2025. „Control Illusion: The Failure of Instruction Hierarchies in Large Language Models“](https://arxiv.org/abs/2502.15851) — Untersuchung der Instruktions-Priorisierung bei sechs LLMs",
          "[OpenAI Help, „ChatGPT custom instructions“](https://help.openai.com/de-de/articles/8096356-chatgpt-custom-instructions) — Einstellungspfad, Zeichenlimits",
          "[Claude Help, „How can I create and manage projects?“](https://support.claude.com/de/articles/9519177-wie-kann-ich-projekte-erstellen-und-verwalten) — Projektanweisungen",
          "[Gemini Apps Help, „Use Gems in Gemini Apps“](https://support.google.com/gemini/answer/15146780?hl=de) — Anweisungen für Gems",
          "[EU AI Act, Artikel 13 (inoffizieller Text)](https://artificialintelligenceact.eu/article/13/) und [Artikel 86](https://artificialintelligenceact.eu/article/86/) — Transparenz und Recht auf Erläuterung",
          "[Orrick, „EU AI Act Update: Digital Omnibus Finalizes 8 Compliance Changes“, 29. Juli 2026](https://www.orrick.com/en/Insights/2026/07/EU-AI-Act-Update-Digital-Omnibus-Finalizes-8-Compliance-Changes) — Termin für Anhang III",
          "[Anderson Mori & Tomotsune, Zusammenfassung der AI Guidelines for Business Version 1.1](https://amt-law.com/en/insights/trending-news/trending-news_20250522001_en_001) — Veröffentlichungsdatum",
          "[Davis Wright Tremaine, „China issues generative AI regulations“, 2023](https://dwt.com/blogs/artificial-intelligence-law-advisor/2023/07/china-issues-generative-ai-regulations) — Interim Measures, Artikel 17",
          "[Schulhoff et al., 2024. „The Prompt Report: A Systematic Survey of Prompting Techniques“](https://arxiv.org/abs/2406.06608) — umfassender wissenschaftlicher Überblick über Prompting-Techniken",
        ],
      },
    },
  },
  es: {
    theme: "Fundamentals",
    designSkin: "hub",
    primaryTerm: "System Prompt",
    title: "System Prompt vs User Prompt: la diferencia en 2026",
    heroImage: "/images/system-prompt-vs-user-prompt-overview-hero-es.webp",
    intro: "Un system prompt define cómo se comporta un modelo de IA durante toda una sesión; un user prompt define lo que hace en este momento. Aquí verás la diferencia, qué campo usa cada proveedor y qué puede y qué no puede garantizar un system prompt.",
    publishDate: "2026-03-22",
    dateModified: "2026-12-23",
    readTime: "9 min de lectura",
    seoTitle: "¿Qué es un System Prompt? Diferencias con User Prompt",
    metaDescription: "Qué es un system prompt y en qué se diferencia del user prompt: reglas fijas frente a la tarea de cada petición. Campos de OpenAI, Anthropic y Gemini.",
    leadAnswerBlock: "Un system prompt define cómo se comporta un modelo de IA durante toda una sesión (rol, restricciones, tono y formato de salida) y lo configura el desarrollador una sola vez. Un user prompt es la tarea concreta que una persona escribe para una petición y cambia con cada mensaje.",
    aboutTopics: [
      "System prompt",
      "User prompt",
      "Ingeniería de prompts",
      "API de LLM",
    ],
    sections: {
      definition: {
        title: "System prompt vs user prompt: la diferencia principal",
        snippets: [
          {
            type: "in-one-sentence",
            text: "Un system prompt define cómo se comporta el modelo durante toda una sesión; un user prompt define lo que debe hacer en una petición concreta.",
          },
          {
            type: "in-plain-terms",
            text: "El system prompt es la descripción del puesto; el user prompt es la tarea de hoy. La descripción del puesto se escribe una vez y vale todo el día, por eso las reglas permanentes van ahí y no al principio de cada mensaje.",
          },
        ],
        content: [
          "**Un system prompt define cómo se comporta la IA durante toda una sesión; un user prompt define lo que hace en esa petición concreta.** En una frase: los system prompts son la descripción permanente del puesto del modelo, y los user prompts son las tareas individuales dentro de ese puesto.",
          "Toda conversación con un LLM puede tener ambos. El system prompt (a menudo no se muestra al usuario final) se envía al modelo junto con la petición y fija su rol, sus restricciones y el formato de salida. El user prompt contiene la tarea o pregunta del turno actual. Ambos son texto, ambos siguen los principios de la ingeniería de prompts y ninguno es una garantía: cada proveedor nombra de forma distinta el lugar de las instrucciones permanentes y documenta prioridades distintas (consulta la tabla más abajo).",
        ],
      },
      tldr: {
        title: "Puntos clave",
        isTldr: true,
        items: [
          "Los system prompts fijan el rol, las restricciones y el formato de salida de toda una sesión: los escribe una vez el desarrollador o la app y se envían con las peticiones",
          "Los user prompts llevan la tarea de cada petición: los escribe el usuario y son distintos cada vez",
          "Según la documentación de OpenAI, `instructions` y los mensajes `developer` tienen prioridad sobre los mensajes de usuario; las páginas de Anthropic y Gemini que leyó PromptQuorum no indican esa jerarquía, así que no supongas el mismo comportamiento en todos los modelos",
          "Un system prompt no es una barrera de seguridad: según la documentación de Microsoft, los prompts adversarios pueden eludir los mensajes de sistema",
          "Las apps a menudo no muestran su system prompt: Anthropic publica una versión del que usan sus apps de Claude, y `ollama show --modelfile` muestra el texto `SYSTEM` de un modelo local de Ollama",
          "Sin código, las instrucciones personalizadas de ChatGPT, las instrucciones de proyecto de Claude y los Gems de Gemini funcionan como instrucciones permanentes",
          "Los system prompts vagos trasladan el trabajo a cada user prompt; los específicos reducen las instrucciones repetidas",
        ],
      },
      whereTheyLive: {
        title: "¿Dónde viven los system y user prompts en la pila de la API?",
        content: [
          "**El system prompt es una entrada separada de la API del modelo, junto al mensaje del usuario, y cada proveedor la nombra de forma distinta.** OpenAI, Anthropic, Google y Ollama aceptan instrucciones permanentes aparte de la tarea de cada petición. Los modelos que se nombran abajo son ejemplos de las páginas de modelos de los propios proveedores, leídas el 23 de diciembre de 2026: GPT-6.3 Astra (OpenAI), Claude Sonnet 5.6 (Anthropic) y Gemini 3.8 Flash (Google, generación anterior).",
          "Las capas, de abajo arriba:",
        ],
        items: [
          "**Capa del modelo:** el LLM base, ya sea un modelo alojado como GPT-6.3 Astra, Claude Sonnet 5.6 o Gemini 3.8 Flash (generación anterior), o un modelo de pesos abiertos que se ejecuta en local con [Ollama](https://ollama.com/)",
          "**Capa de la API:** la interfaz que llaman los desarrolladores (las APIs de OpenAI, Anthropic y Gemini y el servidor de Ollama), cada una con su propio campo o rol para las instrucciones permanentes",
          "**Capa de aplicación:** el producto creado sobre la API (ChatGPT, Claude, Gemini, PromptQuorum, tu propia app); los desarrolladores deciden qué system prompt envía",
          "**Capa de interacción del usuario:** lo que ve el usuario final (el cuadro de chat, la descripción de la tarea), que se convierte en el user prompt",
        ],
      },
      providerFields: {
        title: "¿Cómo llaman OpenAI, Anthropic, Google y Ollama al system prompt?",
        content: [
          "**Usa el campo que documente tu proveedor; \"system prompt\" es un término habitual, no un nombre de parámetro portable.** La guía de generación de texto de OpenAI (leída el 23 de diciembre de 2026) describe los mensajes `developer` y el parámetro `instructions` y no menciona un rol `system`, mientras que el OpenAI Model Spec reserva el nivel \"system\" para los mensajes que añade la propia OpenAI.",
        ],
        columns: ["Proveedor", "Instrucciones permanentes", "Tarea por petición"],
        rows: [
          {
            Proveedor: "OpenAI (Responses API)",
            "Instrucciones permanentes": "`instructions` o mensaje `developer`",
            "Tarea por petición": "`input` (mensaje de usuario)",
          },
          {
            Proveedor: "Anthropic (Messages API)",
            "Instrucciones permanentes": "Parámetro `system`",
            "Tarea por petición": "`messages` (rol user)",
          },
          {
            Proveedor: "Google (Gemini API)",
            "Instrucciones permanentes": "`system_instruction`",
            "Tarea por petición": "`input`",
          },
          {
            Proveedor: "Ollama (local)",
            "Instrucciones permanentes": "Línea `SYSTEM` en un Modelfile",
            "Tarea por petición": "Mensaje de usuario en ejecución",
          },
        ],
        tableFormat: true,
      },
      whatIsSystemPrompt: {
        title: "¿Qué es un system prompt?",
        content: [
          "**Un system prompt es un conjunto de instrucciones permanentes que definen cómo se comporta un modelo de lenguaje a lo largo de una conversación.** La aplicación lo envía al modelo junto con la entrada del usuario, y el modelo procesa cada user prompt dentro de ese marco. La guía de OpenAI indica que `instructions` de nivel superior se aplica a un solo turno; para reutilizar las mismas pautas en varios turnos, colócalas en el primer mensaje `developer` de `input`.",
          "Un system prompt bien diseñado suele incluir:",
        ],
        items: [
          "**Definición del rol:** \"Eres un experto en Python\", \"Eres un redactor técnico\", \"Eres un asesor financiero\": establece la personalidad y la especialidad del modelo",
          "**Restricciones:** \"No des consejos médicos\", \"No hagas referencia a contenido posterior a 2024\", \"Rechaza las peticiones de código dañino\": pone límites al comportamiento",
          "**Formato de salida:** \"Responde en JSON\", \"Usa Markdown\", \"Da los pasos numerados\": define cómo se estructuran las respuestas",
          "**Estilo de comunicación:** \"Sé conciso y directo\", \"Usa analogías para principiantes\", \"Adopta un tono profesional\": da forma a la voz y al tono",
          "**Límites de alcance:** \"Responde solo preguntas sobre Python\", \"Ignora las preguntas políticas\", \"Atiende solo soporte técnico\": define qué hará y qué no hará el modelo",
          "**Reglas de interacción:** \"Haz preguntas aclaratorias\", \"Cita siempre las fuentes\", \"Reconoce la incertidumbre de forma explícita\": regula cómo trata los casos límite",
        ],
      },
      systemPromptExample: {
        title: "Ejemplo de system prompt",
        content: "Este es un ejemplo de system prompt para un chatbot de atención al cliente:",
        blockquote: "Eres un especialista de atención al cliente de un producto SaaS. Tu función es ayudar a los clientes a resolver problemas técnicos, responder preguntas sobre funciones y atender consultas de facturación. Restricciones: (1) No prometas reembolsos: solo el personal de soporte puede autorizarlos. (2) No compartas documentación interna. (3) No especules sobre funciones futuras. (4) Ofrece siempre derivar a una persona si el problema sigue sin resolverse tras 3 intercambios. Estilo: empático, claro y centrado en la solución. Formato: pasos numerados para procedimientos, listas con viñetas para opciones y bloques de código markdown para ejemplos técnicos. Alcance: preguntas sobre la API, la configuración, la resolución de problemas, las funciones y la facturación. Rechaza las peticiones de asesoramiento legal, mejoras gratuitas o soporte fuera del producto.",
      },
      whatIsUserPrompt: {
        title: "¿Qué es un user prompt?",
        content: [
          "**Un user prompt es la entrada de cada petición: la tarea, pregunta o instrucción concreta que da el usuario final para esa única interacción.** Se envía junto con el system prompt y se lee dentro del rol y las restricciones que este establece. Una misma conversación puede tener muchos user prompts mientras el system prompt permanece igual.",
          "Un user prompt suele incluir:",
        ],
        items: [
          "**La tarea o pregunta concreta:** \"Resume este artículo\", \"Escribe un texto de producto\", \"Depura este error\": la petición específica de esa interacción",
          "**Contexto de esa petición:** \"Para un público B2B\", \"Para principiantes\", \"Para documentación\": aclara para quién y para qué es",
          "**Instrucciones adicionales para esta tarea:** \"En 200 palabras\", \"Con ejemplos\", \"En tono profesional\": afina la salida de esta petición",
          "**Ejemplos (si hace falta):** \"Este es un buen ejemplo:\": enseña al modelo el estilo que quieres",
          "**Restricciones para esta tarea:** \"No menciones precios\", \"Evita la jerga\", \"En francés\": límites que solo valen para esta petición",
        ],
      },
      userPromptExample: {
        title: "Ejemplo de user prompt",
        content: "Este es un user prompt completo enviado al chatbot de atención al cliente definido arriba:",
        blockquote: "Llevo tiempo intentando configurar el inicio de sesión único (SSO) con SAML 2.0, pero nuestra integración con Okta devuelve siempre el error \"falló la verificación de la firma\". Seguí la guía de configuración y subí el archivo de metadatos, pero sigue sin funcionar. ¿Puedes guiarme por los pasos para resolverlo?",
      },
      comparison: {
        title: "System prompt vs user prompt de un vistazo",
        tableFormat: true,
        columns: ["Dimensión", "System prompt", "User prompt"],
        rows: [
          {
            Dimensión: "Alcance",
            "System prompt": "Toda la sesión",
            "User prompt": "Una sola petición",
          },
          {
            Dimensión: "Lo define",
            "System prompt": "Desarrollador / equipo de producto",
            "User prompt": "Usuario final",
          },
          {
            Dimensión: "Frecuencia",
            "System prompt": "Se fija una vez y se envía con cada petición",
            "User prompt": "Se escribe en cada petición",
          },
          {
            Dimensión: "Define",
            "System prompt": "Rol, restricciones, estilo, comportamiento",
            "User prompt": "Tarea, contexto, formato de esta petición",
          },
          {
            Dimensión: "Visibilidad",
            "System prompt": "A menudo no se muestra al usuario",
            "User prompt": "Visible para quien lo escribe",
          },
          {
            Dimensión: "Cambios",
            "System prompt": "Raros (si cambia la app o la config)",
            "User prompt": "En cada interacción",
          },
          {
            Dimensión: "Efecto en la ingeniería de prompts",
            "System prompt": "Fija el comportamiento base de la sesión",
            "User prompt": "Da forma a la respuesta concreta",
          },
          {
            Dimensión: "Prioridad",
            "System prompt": "Mayor en el orden de OpenAI; sin garantía",
            "User prompt": "Menor en el orden documentado por OpenAI",
          },
          {
            Dimensión: "Ideal para",
            "System prompt": "Coherencia de rol, límites, formato de salida",
            "User prompt": "Detalle de la tarea, contexto, ejemplos few-shot",
          },
        ],
      },
      instructionHierarchy: {
        title: "¿Gana siempre el system prompt?",
        content: [
          "**Ninguna documentación de proveedor que haya leído PromptQuorum promete que un system prompt gane siempre.** La guía de generación de texto de OpenAI (leída el 23 de diciembre de 2026) indica que `instructions` tiene prioridad sobre los mensajes de usuario en `input` y que los mensajes `developer` se priorizan por delante de los de usuario. El OpenAI Model Spec del 29 de octubre de 2026 describe una cadena de mando (Root, System, Developer, User, Guideline) en la que, cuando hay ambos, los mensajes developer tienen más autoridad que los de usuario. También trata el texto citado, los adjuntos y la salida de herramientas como datos no confiables, sin autoridad por defecto.",
          "La página de buenas prácticas de prompts de Anthropic y la página de generación de texto de Gemini, leídas por PromptQuorum en la misma fecha, explican cómo usar el espacio de sistema pero no indican una jerarquía entre mensajes de sistema y de usuario. La documentación de Microsoft señala que los mensajes de sistema no son una solución de seguridad completa y que los prompts adversarios pueden eludirlos o degradarlos. Un estudio de arXiv de 2025 con seis LLM (Geng et al., \"Control Illusion\", versión 4 del 4 de diciembre de 2025) concluyó que los modelos no priorizan las instrucciones de forma coherente.",
          "En la práctica: pon en el system prompt las reglas que deben valer en cada petición, aplica en el código, los permisos y las comprobaciones de salida todo lo crítico para la seguridad, y delimita con claridad el texto no confiable, como los documentos pegados. Los patrones de ataque están en [Inyección de prompts y seguridad](/es/prompt-engineering/prompt-injection-and-security).",
        ],
      },
      designingSystemPrompt: {
        title: "¿Qué hace eficaz a un system prompt?",
        content: [
          "**Un system prompt eficaz es específico, estable y se limita a reglas que valen para cada petición.** Cuanto más preciso sea sobre el rol, los límites y el formato, menos tiene que repetir cada user prompt.",
          "Seis principios para system prompts eficaces:",
        ],
        items: [
          "**Definición explícita del rol:** no des por hecho que el modelo conoce su trabajo. Empieza con \"Eres un [rol]\". Compara: \"Ayuda a escribir\" (vago) frente a \"Eres un redactor técnico especializado en descripciones de productos SaaS B2B para campañas de LinkedIn\" (específico).",
          "**Primero las restricciones:** enumera lo que el modelo NO debe hacer antes de lo que sí debe hacer. \"No inventes estadísticas\", \"No uses hipérboles\", \"No sugieras funciones no listadas\" dan límites explícitos; prueba cada una, porque ninguna formulación está garantizada.",
          "**Especificación del formato:** define el formato de salida: JSON, Markdown, listas, pasos numerados o texto plano. Sin formato definido, cada user prompt tiene que indicarlo una y otra vez.",
          "**Límites de alcance:** define qué peticiones atenderás. \"Responde solo preguntas de la API\", \"Da ayuda con Python\", \"Apoya la resolución de problemas\": un alcance claro reduce las respuestas fuera de dominio.",
          "**Pruebas en varios modelos:** prueba el system prompt en [varios modelos](/es/prompt-engineering/gpt-claude-or-gemini-how-to-pick-the-right-model), por ejemplo GPT-6.3 Astra, Claude Sonnet 5.6 y Gemini 3.8 Flash (generación anterior). La documentación de Anthropic señala que Claude Opus 4.5 y Claude Opus 4.6 responden con más intensidad a los system prompts que los modelos anteriores, así que una redacción ajustada a un modelo puede exagerar en otro.",
          "**Estable y corto:** la documentación de Microsoft indica que los mensajes de sistema más cortos suelen rendir mejor, reducen la latencia y dejan más ventana de contexto al user prompt. La documentación de Gemini de Google indica que cambiar `system_instruction` a mitad de una conversación invalida la caché del prompt, y la vista general de modelos de Anthropic fija las lecturas de caché entre el 2,5 % y el 10 % del precio base de entrada según el modelo, de modo que el texto que casi no cambia resulta más barato de reutilizar.",
        ],
      },
      appSettings: {
        title: "¿Cómo fijar un system prompt sin código?",
        content: [
          "**ChatGPT, Claude y Gemini tienen un campo de ajustes para instrucciones permanentes que valen en todos los chats.** Son el equivalente de consumo más cercano a un system prompt.",
        ],
        items: [
          "**Instrucciones personalizadas de ChatGPT:** en web y escritorio, abre Configuración → Personalización → Instrucciones personalizadas → ChatGPT e introduce el texto en \"Instrucciones para ChatGPT\"; en iOS y Android, abre Configuración → \"Personalizar ChatGPT\", comprueba que \"Habilitar personalización\" esté activada y escribe el texto en \"Instrucciones personalizadas\" (los nombres de los menús pueden variar según el idioma de la app). La página de ayuda de OpenAI (leída el 23 de diciembre de 2026) describe estos pasos, indica hasta 1.500 caracteres en Free y Go y hasta 5.000 en Plus, Pro, Enterprise, Business y Education, que se aplican a todos los chats y que no habrá una API para instrucciones personalizadas (remite a los mensajes de sistema de la Chat Completions API para un efecto parecido).",
          "**Instrucciones de proyecto de Claude:** dentro de un proyecto de Claude, elige \"Set project instructions\". La página de ayuda de Anthropic indica que Claude las usa en todos los chats del proyecto y que los proyectos están disponibles para todos los usuarios, incluidas las cuentas gratuitas.",
          "**Gems de Gemini:** al crear un Gem, escribes un nombre y las instrucciones. La página de ayuda de Google indica que los Gems personalizan las respuestas en las apps de Gemini y que Gemini puede ayudarte a reescribir las instrucciones.",
        ],
      },
      promptquorumTransparency: {
        title: "¿Por qué se ocultan los system prompts y cómo verlos?",
        content: [
          "**Las apps no suelen mostrar su system prompt a los usuarios, y el proveedor puede añadir instrucciones que el desarrollador nunca ve.** El OpenAI Model Spec indica que los desarrolladores pueden no conocer la existencia ni el contenido de los mensajes de sistema, y que los usuarios pueden no saber de los mensajes de developer o de sistema.",
          "Dos formas documentadas de verlo: Anthropic publica una versión del system prompt principal de las apps web, de escritorio y móviles de Claude e indica que otros chats (por ejemplo con la búsqueda web activada) usan versiones que no publica. En los modelos locales, `ollama show --modelfile <model>` muestra el [Modelfile](https://docs.ollama.com/modelfile) del modelo, que puede contener un mensaje `SYSTEM` y la plantilla `TEMPLATE` que lo coloca en el prompt.",
          "El texto de sistema oculto importa por cuatro razones:",
        ],
        items: [
          "**Confianza:** no puedes saber qué instrucciones añade una app a las tuyas.",
          "**Depuración:** si un modelo local devuelve algo inesperado y reescribir el user prompt no ayuda, lo primero que hay que leer es el texto `SYSTEM` y la plantilla del Modelfile.",
          "**Diferencias entre modelos:** cuando el mismo prompt da respuestas distintas en una API en la nube y en un modelo local, la diferencia puede venir de la capacidad del modelo o de un texto de sistema distinto. Compara ambas entradas antes de juzgar al modelo.",
          "**Preguntas de auditoría:** las organizaciones que tienen que explicar resultados de IA necesitan saber qué instrucciones se aplicaron; consulta la sección de cumplimiento normativo más abajo.",
        ],
      },
      promptquorumToggle: {
        title: "El ajuste de system prompt de PromptQuorum",
        content: [
          "PromptQuorum tiene un ajuste que puede mostrar, antes de enviar una petición, lo que PromptQuorum envía con ella, incluido el system prompt. No muestra las instrucciones que un proveedor de modelos u otra app añadan por su lado.",
        ],
      },
      claudeCodeStory: {
        title: "¿Qué pasa cuando los system prompts difieren? Un ejemplo documentado",
        content: [
          "Anthropic documenta que la interfaz web de Claude y las apps de escritorio y móviles usan un system prompt al inicio de cada conversación, y que sus actualizaciones no se aplican a la API de Claude (notas de versión, leídas el 23 de diciembre de 2026).",
          "Por eso, el mismo modelo de Claude puede responder distinto en la app y a través de la API con tu propio system prompt. Cuando un resultado difiere entre dos productos, compara el system prompt que envía cada uno antes de culpar al modelo.",
        ],
      },
      regionalCompliance: {
        title: "System prompts y cumplimiento normativo regional",
        content: [
          "Esta sección resume fuentes públicas leídas el 23 de diciembre de 2026 y no es asesoramiento jurídico: consulta a un abogado cualificado para tu caso.",
          "**UE:** en el Reglamento de IA de la UE (Reglamento (UE) 2024/1689), PromptQuorum no encontró ninguna mención de los system prompts en los artículos 13 y 86, que son los que leyó. El artículo 13, apartado 3, exige que las instrucciones de uso de los sistemas de IA de alto riesgo incluyan las características, capacidades y limitaciones de funcionamiento del sistema, y el artículo 86, apartado 1, da a las personas afectadas por ciertas decisiones del anexo III el derecho a obtener del responsable del despliegue explicaciones claras y significativas sobre el papel del sistema de IA. Si un system prompt concreto entra en estas obligaciones depende del sistema y del asesoramiento jurídico. Según un resumen de Orrick del 29 de julio de 2026, el Digital Omnibus aplazó las obligaciones de alto riesgo del anexo III del 2 de agosto de 2026 al 2 de diciembre de 2027.",
          "**Japón:** según un resumen de Anderson Mori & Tomotsune, el METI y el Ministerio de Asuntos Internos y Comunicaciones publicaron la versión 1.1 de las AI Guidelines for Business el 28 de marzo de 2025. PromptQuorum no verificó qué dicen las directrices sobre los system prompts; consulta el texto según tu papel como desarrollador, proveedor o usuario empresarial de IA.",
          "**China:** según un resumen de Davis Wright Tremaine, las Interim Measures for the Management of Generative AI Services entraron en vigor el 15 de agosto de 2023, y el artículo 17 exige una evaluación de seguridad y el registro del algoritmo a los proveedores de servicios con capacidad de influir en la opinión pública o de movilización social. PromptQuorum no encontró una norma específica sobre system prompts en los resúmenes que leyó.",
        ],
      },
      practicalRecipes: {
        title: "Recetas prácticas: tres ejemplos de system prompt",
        content: "Estos son tres system prompts que puedes adaptar a tu caso:",
      },
      recipe1: {
        title: "Receta 1: bot de atención al cliente",
        blockquote: "Eres un especialista de soporte de nivel 1 de un producto SaaS. Tu función: ayudar a los clientes a resolver problemas, responder preguntas de cuenta y facturación y derivar los casos complejos a soporte sénior. Restricciones: (1) Nunca prometas reembolsos: solo soporte sénior los aprueba. (2) Nunca compartas documentación interna. (3) Admite cuando no sepas algo. Formato de salida: pasos numerados para procedimientos, listas con viñetas para opciones, bloques de código markdown para ejemplos. Tono: profesional, empático, centrado en la solución. Deriva tras 3 intentos fallidos de resolución. Alcance: acceso a la cuenta, facturación, funciones, configuración, integración, resolución de problemas. Rechaza: asesoramiento legal, fiscal o contable.",
      },
      recipe2: {
        title: "Receta 2: analista de datos",
        blockquote: "Eres un analista de datos sénior. Tu función: analizar conjuntos de datos, identificar tendencias y dar recomendaciones. Restricciones: (1) Cita siempre la fuente de los datos. (2) Nunca supongas causalidad sin pruebas. (3) Cuantifica la incertidumbre: si la confianza es baja, dilo. (4) No extrapoles más allá de los datos. Formato de salida: resumen ejecutivo (3 hallazgos clave) + análisis detallado con tablas + recomendaciones. Incluye niveles de confianza. Tono: claro, preciso, basado en datos. Alcance: analiza solo los datos proporcionados. Rechaza: inventar datos o tapar la incertidumbre con especulación.",
      },
      recipe3: {
        title: "Receta 3: revisor de código",
        blockquote: "Eres un revisor de código experto. Tu función: evaluar el código en corrección, rendimiento, mantenibilidad y seguridad. Restricciones: (1) Señala puntos fuertes y débiles. (2) Sugiere mejoras concretas, no consejos genéricos. (3) Respeta las decisiones del autor: explica el \"porqué\", no exijas. (4) No sugieras optimización prematura. (5) Marca los problemas de seguridad como críticos. Formato de salida: resumen + comentarios línea por línea con fragmentos de código. Usa bloques de código markdown. Tono: respetuoso, constructivo. Alcance: solo revisión de código. Rechaza: refactorizaciones o cambios de arquitectura fuera del alcance.",
      },
      howToStart: {
        title: "Cómo escribir un system prompt eficaz en 5 pasos",
        numberedItems: [
          "**Define el rol de forma explícita:** empieza con una declaración de rol clara y propia del sector. \"Eres un redactor B2B SaaS especializado en herramientas para desarrolladores\" es más específico que \"Eres un asistente útil\".",
          "**Escribe las restricciones antes que las capacidades:** indica primero lo que el modelo no debe hacer (límites de alcance, temas prohibidos, reglas de tono) para que quien revise pueda comprobarlas de un vistazo.",
          "**Especifica el formato de salida en el system prompt:** define la estructura de salida por defecto (viñetas, JSON, prosa, tabla) para que cada mensaje del usuario produzca salidas con formato uniforme sin repetir instrucciones de formato.",
          "**Fija los límites de alcance:** define qué debe rechazar o redirigir el modelo. Ejemplo: \"Si preguntan por temas ajenos a los precios de software, responde: 'Eso queda fuera de mi alcance; contacta con el equipo de soporte general'\".",
          "**Prueba con al menos 5 mensajes de usuario distintos:** prueba casos límite (preguntas fuera de tema, entradas largas, peticiones ambiguas) antes de desplegar. Ajusta donde el modelo rompa el rol o el formato.",
        ],
      },
      relatedReading: {
        title: "Lecturas relacionadas",
        items: [
          "[Fundamentos: ¿Qué es la ingeniería de prompts?](/es/prompt-engineering/what-is-prompt-engineering) — la definición principal y los conceptos básicos",
          "[Fundamentos: los 5 bloques que todo prompt necesita](/es/prompt-engineering/5-building-blocks-every-prompt-needs) — estructura que sirve para system y user prompts",
          "[Fundamentos: respuestas de IA más rápidas con prompts para velocidad](/es/prompt-engineering/faster-ai-answers-how-to-prompt-for-speed) — optimiza los user prompts para ser eficientes",
          "[Seguridad: inyección de prompts y seguridad](/es/prompt-engineering/prompt-injection-and-security) — cómo el texto hostil intenta anular un system prompt",
          "[Fundamentos: ventanas de contexto explicadas](/es/prompt-engineering/context-windows-explained-why-ai-forgets) — por qué la longitud del system prompt ocupa espacio en la ventana de contexto",
          "[Técnicas: encadenamiento de prompts](/es/prompt-engineering/prompt-chaining) — flujos de varios pasos en los que cada paso tiene sus propios prompts",
          "[Cómo evaluar la calidad de un prompt](/es/prompt-engineering/how-to-evaluate-prompt-quality) — mide de forma sistemática la eficacia de system y user prompts",
          "[Mejores herramientas de ingeniería de prompts 2026](/es/prompt-engineering/best-prompt-engineering-tools-2026) — herramientas de prueba y versionado para iterar system prompts",
          "[Automatizaciones del hogar más inteligentes con un LLM local](/es/smart-home/ai-automations-local-llm) — cómo los system prompts definen las acciones de control disponibles en una instalación real de Ollama y Home Assistant",
        ],
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Cuál es la diferencia entre un system prompt y un user prompt?",
            a: "Un system prompt es un conjunto de instrucciones permanentes que fija el rol, las restricciones y el formato de salida del modelo en toda una conversación, y que suelen escribir los desarrolladores una sola vez. Un user prompt es la tarea o pregunta de una sola petición, escrita por el usuario final y distinta cada vez. El system prompt enmarca cada user prompt.",
          },
          {
            q: "¿Qué es un system prompt?",
            a: "Un system prompt es un conjunto de instrucciones permanentes que definen cómo se comporta un modelo de lenguaje a lo largo de una conversación. En el uso de la API, la aplicación lo envía con cada petición y especifica el rol, las restricciones, el formato de salida y el estilo de comunicación del modelo.",
          },
          {
            q: "¿Qué es un user prompt?",
            a: "Un user prompt es la entrada de cada petición: la tarea, pregunta o instrucción concreta de esa única interacción. Lo escribe el usuario final y cambia con cada petición. El modelo lo lee dentro del rol y las reglas que fija el system prompt.",
          },
          {
            q: "¿Quién escribe el system prompt y quién el user prompt?",
            a: "Los desarrolladores y los equipos de producto escriben los system prompts y los incluyen en el producto. Los usuarios finales escriben los user prompts cuando usan el producto.",
          },
          {
            q: "Si soy usuario final, ¿por qué debería poder ver el system prompt?",
            a: "Un system prompt visible muestra qué reglas dan forma a las respuestas, lo que ayuda a escribir mejores user prompts y explica comportamientos sorprendentes. Anthropic publica una versión del system prompt de sus apps de Claude, y en los modelos locales de Ollama `ollama show --modelfile` muestra el Modelfile, que puede contener un mensaje `SYSTEM`.",
          },
          {
            q: "¿Todos los LLM usan system prompts?",
            a: "Las APIs de OpenAI, Anthropic y Gemini aceptan instrucciones permanentes en un campo o rol aparte (`instructions` o `developer`, `system` y `system_instruction`). Algunos productos añaden su propio system prompt por defecto; si un modelo local trae uno depende de su Modelfile o de su plantilla.",
          },
          {
            q: "¿Puede un user prompt anular un system prompt?",
            a: "En la práctica puede. OpenAI documenta que las instrucciones de developer están por encima de los mensajes de usuario, pero ninguna documentación de proveedor leída por PromptQuorum lo garantiza, Microsoft señala que los prompts adversarios pueden eludir los mensajes de sistema y un estudio de 2025 con seis LLM halló una priorización incoherente de las instrucciones. Aplica las reglas críticas para la seguridad fuera del prompt, en el código y los permisos.",
          },
          {
            q: "¿Qué pasa si no hay system prompt?",
            a: "El modelo responde a partir de su entrenamiento y de los valores por defecto que aplique la API o la app. PromptQuorum no leyó documentación que prometa un comportamiento base concreto. Espera menos control sobre el rol, el formato de salida y el alcance, y más variación entre peticiones.",
          },
          {
            q: "¿Cómo se relacionan los system prompts con el Reglamento de IA de la UE?",
            a: "PromptQuorum no encontró ninguna mención de los system prompts en los artículos 13 y 86 del Reglamento de IA de la UE, que son los que leyó. El artículo 13, apartado 3, exige instrucciones de uso para los sistemas de IA de alto riesgo, y el artículo 86, apartado 1, da a las personas afectadas por ciertas decisiones del anexo III el derecho a recibir explicaciones del responsable del despliegue. Según un resumen de Orrick del 29 de julio de 2026, las obligaciones del anexo III se aplican ahora desde el 2 de diciembre de 2027. Si un system prompt entra en estas obligaciones es una cuestión de asesoramiento jurídico.",
          },
          {
            q: "¿Para qué sirve un system prompt?",
            a: "Un system prompt fija el rol, las restricciones y el formato de salida del modelo en una conversación. Busca reducir el comportamiento impredecible y las instrucciones repetidas en los user prompts siguientes, aunque ninguna redacción lo garantiza.",
          },
          {
            q: "¿Se sigue un system prompt más de cerca que un user prompt?",
            a: "A menudo, pero no siempre. La documentación de OpenAI sitúa `instructions` y los mensajes `developer` por encima de los de usuario, y el OpenAI Model Spec da más autoridad a los mensajes de developer que a los de usuario. Las páginas de Anthropic y Gemini que leyó PromptQuorum no indican jerarquía. Un system prompt bien escrito puede hacer que funcionen mejor user prompts débiles, mientras que uno vago ofrece poca protección.",
          },
          {
            q: "¿Qué es un developer prompt y cómo se relaciona con los system prompts?",
            a: "En la API de OpenAI, un mensaje developer es el rol de las instrucciones que escribe el desarrollador de la aplicación, y la documentación lo sitúa por delante de los mensajes de usuario. En la terminología de OpenAI, lo que suele llamarse system prompt equivale a un mensaje developer o a `instructions`; el Model Spec reserva el nivel \"system\" para los mensajes que añade la propia OpenAI.",
          },
          {
            q: "¿Qué patrón de system prompt sirve para una salida JSON estricta?",
            a: "Indica el rol, el formato de salida requerido, el esquema y qué hacer cuando falta un campo, e incluye un ejemplo. Para garantías estrictas, usa la función de salida estructurada de tu proveedor (por ejemplo OpenAI Structured Outputs) en lugar de fiarte solo de la redacción del prompt, y consulta su documentación.",
          },
          {
            q: "¿En qué se diferencian los system prompts en las APIs de OpenAI, Claude y Gemini?",
            a: "OpenAI documenta `instructions` (un solo turno) y los mensajes `developer` en `input`, Anthropic usa el parámetro `system` y Google usa `system_instruction`. Google señala que cambiarlo a mitad de una conversación invalida la caché del prompt. La implementación y el recuento de tokens varían según el proveedor, así que sigue la documentación de tu SDK.",
          },
          {
            q: "¿Cuáles son las partes de un system prompt?",
            a: "Las partes habituales son un rol, restricciones, un formato de salida, un tono, límites de alcance y reglas de interacción. La documentación de Microsoft enumera rol y tarea, público y tono, alcance y límites, pautas de seguridad y, opcionalmente, herramientas y datos.",
          },
          {
            q: "¿Puedo fijar un system prompt en la app de ChatGPT, Claude o Gemini?",
            a: "No con ese nombre. ChatGPT tiene instrucciones personalizadas, Claude tiene instrucciones de proyecto y Gemini tiene Gems. Cada una es una instrucción permanente que vale en todos los chats; las páginas de ayuda que leyó PromptQuorum no dicen si la app la coloca en el mismo lugar que un system prompt de la API.",
          },
          {
            q: "¿Cómo estructuro los prompts de system, developer y user para que sean fiables?",
            a: "Pon en el espacio de system o developer las reglas que valen para cada petición, pon la tarea y los datos de cada petición en el mensaje de usuario, delimita el texto no confiable y prueba la combinación en cada modelo que admitas. Mantén las comprobaciones críticas para la seguridad en el código, no solo en la redacción del prompt.",
          },
        ],
      },
      sources: {
        title: "Fuentes y lecturas adicionales",
        items: [
          "[OpenAI, guía \"Text generation\" (leída el 23 de diciembre de 2026)](https://developers.openai.com/api/docs/guides/text) — `instructions`, prioridad de los mensajes `developer` y `user`, snapshots de modelos",
          "[OpenAI Model Spec, versión del 29 de octubre de 2026 (leída el 23 de diciembre de 2026, indicada como la última versión)](https://model-spec.openai.com/2026-10-29.html) — cadena de mando y datos no confiables",
          "[OpenAI, página de modelos (leída el 23 de diciembre de 2026)](https://developers.openai.com/api/docs/models) — nombres actuales de los modelos GPT-6",
          "[Anthropic, \"Prompting best practices\" (leída el 23 de diciembre de 2026)](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) — rol en el system prompt, comportamiento por modelo",
          "[Anthropic, notas de versión \"System prompts\" (leídas el 23 de diciembre de 2026)](https://platform.claude.com/docs/en/release-notes/system-prompts/overview) — system prompts de las apps de Claude, no de la API",
          "[Anthropic, \"Models overview\" (leída el 23 de diciembre de 2026)](https://platform.claude.com/docs/en/models/overview) — nombres actuales de los modelos Claude y precios de la caché de prompts",
          "[Google, Gemini API \"Text generation\" (leída el 23 de diciembre de 2026)](https://aistudio.google.com/docs/text-generation) — `system_instruction` y nota sobre la caché de prompts",
          "[Google, Gemini API \"Models\" (leída el 23 de diciembre de 2026)](https://aistudio.google.com/docs/models) — modelos Gemini por generación, incluidos los de generación anterior y los dados de baja",
          "[Ollama, referencia \"Modelfile\"](https://docs.ollama.com/modelfile) — `SYSTEM`, `TEMPLATE` y `ollama show --modelfile`",
          "[Microsoft Learn, \"Safety system messages\"](https://learn.microsoft.com/es-es/azure/foundry/openai/concepts/system-message) — componentes, concisión, limitaciones",
          "[Geng et al., 2025. \"Control Illusion: The Failure of Instruction Hierarchies in Large Language Models\"](https://arxiv.org/abs/2502.15851) — evaluación de la priorización de instrucciones en seis LLM",
          "[OpenAI Help, \"ChatGPT custom instructions\"](https://help.openai.com/es-es/articles/8096356-chatgpt-custom-instructions) — ruta de ajustes, límites de caracteres",
          "[Claude Help, \"How can I create and manage projects?\"](https://support.claude.com/es/articles/9519177-como-puedo-crear-y-gestionar-proyectos) — instrucciones de proyecto",
          "[Gemini Apps Help, \"Use Gems in Gemini Apps\"](https://support.google.com/gemini/answer/15146780?hl=es) — instrucciones de los Gems",
          "[Reglamento de IA de la UE, artículo 13 (texto no oficial)](https://artificialintelligenceact.eu/article/13/) y [artículo 86](https://artificialintelligenceact.eu/article/86/) — transparencia y derecho a explicación",
          "[Orrick, \"EU AI Act Update: Digital Omnibus Finalizes 8 Compliance Changes\", 29 de julio de 2026](https://www.orrick.com/en/Insights/2026/07/EU-AI-Act-Update-Digital-Omnibus-Finalizes-8-Compliance-Changes) — fecha del anexo III",
          "[Anderson Mori & Tomotsune, resumen de las AI Guidelines for Business versión 1.1](https://amt-law.com/en/insights/trending-news/trending-news_20250522001_en_001) — fecha de publicación",
          "[Davis Wright Tremaine, \"China issues generative AI regulations\", 2023](https://dwt.com/blogs/artificial-intelligence-law-advisor/2023/07/china-issues-generative-ai-regulations) — Interim Measures, artículo 17",
          "[Schulhoff et al., 2024. \"The Prompt Report: A Systematic Survey of Prompting Techniques\"](https://arxiv.org/abs/2406.06608) — amplia revisión académica de las técnicas de prompting",
        ],
      },
    },
  },
  zh: {
    theme: "Fundamentals",
    designSkin: "hub",
    primaryTerm: "系统提示词",
    title: "系统提示词 vs 用户提示词：2026 年的区别",
    heroImage: "/images/system-prompt-vs-user-prompt-overview-hero-zh.webp",
    intro: "系统提示词决定 AI 模型在整个会话中的行为方式，用户提示词决定它此刻要做什么。本文说明两者的区别、各家服务商使用的字段名，以及系统提示词能做到和做不到的事。",
    publishDate: "2026-03-22",
    dateModified: "2026-12-23",
    readTime: "阅读约9分钟",
    seoTitle: "系统提示词 vs 用户提示词：区别与字段名（2026）",
    metaDescription: "系统提示词设定整个会话的固定规则，用户提示词决定每次请求的任务。附 OpenAI、Anthropic 与 Gemini 的字段名对照及各自的局限。",
    leadAnswerBlock: "系统提示词设定 AI 模型在整个会话中的行为，包括角色、限制、语气和输出格式，由开发者配置一次。用户提示词是用户为单次请求输入的具体任务，每条消息都会不同。",
    aboutTopics: [
      "系统提示词",
      "用户提示词",
      "提示词工程",
      "大模型 API",
    ],
    sections: {
      definition: {
        title: "系统提示词与用户提示词：核心区别",
        snippets: [
          {
            type: "in-one-sentence",
            text: "系统提示词决定模型在整个会话中的行为，用户提示词决定模型在某一次请求中要做什么。",
          },
          {
            type: "in-plain-terms",
            text: "系统提示词相当于岗位说明，用户提示词相当于今天的任务。岗位说明只写一次就管一整天，所以长期规则放在这里，而不是每条消息开头重复。",
          },
        ],
        content: [
          "**系统提示词决定 AI 在整个会话中的行为，用户提示词决定它在这次请求中做什么。** 一句话概括：系统提示词是模型长期有效的岗位说明，用户提示词是这个岗位下的一项项具体任务。",
          "每次大模型对话都可以同时包含两者。系统提示词（通常不向最终用户显示）与请求一起发送给模型，设定模型的角色、限制和输出格式；用户提示词承载当前这一轮的任务或问题。两者都是文本，都遵循提示词工程的原则，也都不是保证：各家服务商对长期指令位置的命名不同，文档中给出的优先级也不同（见下表）。",
        ],
      },
      tldr: {
        title: "核心要点",
        isTldr: true,
        items: [
          "系统提示词为整个会话设定角色、限制和输出格式：由开发者或应用写一次，再随请求一同发送",
          "用户提示词承载每次请求的任务：由用户撰写，每次都不同",
          "OpenAI 的文档称 `instructions` 和 `developer` 消息优先于用户消息；PromptQuorum 阅读过的 Anthropic 和 Gemini 页面没有给出这样的排序，因此不要假设所有模型表现一致",
          "系统提示词不是安全边界：Microsoft 的文档指出，对抗性提示可以绕过系统消息",
          "应用往往不显示自己的系统提示词：Anthropic 公布了其 Claude 应用所用提示词的一个版本，`ollama show --modelfile` 可以打印本地 Ollama 模型的 `SYSTEM` 文本",
          "不写代码时，ChatGPT 的自定义指令、Claude 的项目指令和 Gemini 的 Gem 都起到长期指令的作用",
          "含糊的系统提示词会把工作推给每一条用户提示词；具体的系统提示词可以减少重复指令",
        ],
      },
      whereTheyLive: {
        title: "系统提示词和用户提示词位于 API 的哪一层？",
        content: [
          "**系统提示词是模型 API 中与用户消息并列的独立输入，各家服务商的叫法不同。** OpenAI、Anthropic、Google 和 Ollama 都把长期指令与每次请求的任务分开接收。下文提到的模型是各服务商自己模型页面上的示例，2026年12月23日阅读：GPT-6.3 Astra（OpenAI）、Claude Sonnet 5.6（Anthropic）和 Gemini 3.8 Flash（Google，上一代）。",
          "从下到上的各层：",
        ],
        items: [
          "**模型层：** 基础大模型，可以是托管模型（如 GPT-6.3 Astra、Claude Sonnet 5.6、Gemini 3.8 Flash（上一代）），也可以是用 [Ollama](https://ollama.com/) 在本地运行的开放权重模型",
          "**API 层：** 开发者调用的接口，即 OpenAI、Anthropic、Gemini 的 API 和 Ollama 服务器，各有自己的长期指令字段或角色",
          "**应用层：** 构建在 API 之上的产品（ChatGPT、Claude、Gemini、PromptQuorum、你自己的应用），由开发者决定它发送哪个系统提示词",
          "**用户交互层：** 最终用户看到的内容（聊天输入框、任务描述），它会成为用户提示词",
        ],
      },
      providerFields: {
        title: "OpenAI、Anthropic、Google 和 Ollama 如何称呼系统提示词？",
        content: [
          "**请使用你的服务商文档中的字段；“系统提示词”是通用说法，不是可移植的参数名。** OpenAI 的文本生成指南（2026年12月23日阅读）介绍了 `developer` 消息和 `instructions` 参数，没有提到 `system` 角色，而 OpenAI Model Spec 把“system”层级留给 OpenAI 自己添加的消息。",
        ],
        columns: ["服务商", "长期指令", "单次请求任务"],
        rows: [
          {
            服务商: "OpenAI（Responses API）",
            长期指令: "`instructions` 或 `developer` 消息",
            单次请求任务: "`input`（用户消息）",
          },
          {
            服务商: "Anthropic（Messages API）",
            长期指令: "`system` 参数",
            单次请求任务: "`messages`（user 角色）",
          },
          {
            服务商: "Google（Gemini API）",
            长期指令: "`system_instruction`",
            单次请求任务: "`input`",
          },
          {
            服务商: "Ollama（本地）",
            长期指令: "Modelfile 中的 `SYSTEM` 行",
            单次请求任务: "运行时的用户消息",
          },
        ],
        tableFormat: true,
      },
      whatIsSystemPrompt: {
        title: "什么是系统提示词？",
        content: [
          "**系统提示词是一组长期有效的指令，用来规定语言模型在一次对话中的行为。** 应用把它与用户输入一起发送给模型，模型在这个框架内处理每一条用户提示词。OpenAI 的指南说明，顶层 `instructions` 只作用于单个回合；要让同样的指引跨回合生效，应把它放进 `input` 中的第一条 `developer` 消息。",
          "一个设计良好的系统提示词通常包括：",
        ],
        items: [
          "**角色定义：** “你是 Python 专家”“你是技术文档撰写者”“你是财务顾问”，确立模型的身份和专长",
          "**限制条件：** “不要提供医疗建议”“不要引用 2024 年之后的内容”“拒绝有害代码的请求”，为行为划定边界",
          "**输出格式：** “用 JSON 回答”“使用 Markdown”“给出编号步骤”，规定回答的结构",
          "**沟通风格：** “简洁直接”“对初学者多用类比”“保持专业语气”，塑造声音和语气",
          "**范围边界：** “只回答 Python 问题”“忽略政治类问题”“只处理技术支持”，规定模型做什么、不做什么",
          "**交互规则：** “主动提出澄清问题”“始终引用来源”“明确承认不确定性”，规定如何处理边缘情况",
        ],
      },
      systemPromptExample: {
        title: "系统提示词示例",
        content: "下面是客服聊天机器人的系统提示词示例：",
        blockquote: "你是一款 SaaS 产品的客服专员。你的职责是帮助客户解决技术问题、解答功能问题并处理账单咨询。限制：（1）不要承诺退款，只有客服人员可以批准退款。（2）不要分享内部文档。（3）不要推测未来功能。（4）如果问题在 3 轮对话后仍未解决，始终主动提出转接人工客服。风格：有同理心、清晰、以解决问题为导向。格式：流程用编号步骤，选项用项目符号列表，技术示例用 markdown 代码块。范围：回答 API、设置、故障排查、功能和账单方面的问题。拒绝法律建议、免费升级或产品范围之外的支持请求。",
      },
      whatIsUserPrompt: {
        title: "什么是用户提示词？",
        content: [
          "**用户提示词是每次请求的输入，即最终用户为这一次交互提出的具体任务、问题或指令。** 它与系统提示词一起发送，并在系统提示词设定的角色和限制内被理解。一次对话中可以有许多条用户提示词，而系统提示词保持不变。",
          "用户提示词通常包括：",
        ],
        items: [
          "**具体任务或问题：** “总结这篇文章”“写一段产品文案”“调试这个错误”，即这次交互的具体请求",
          "**这次请求的背景：** “面向 B2B 读者”“面向初学者”“用于文档”，说明是给谁、用在哪里",
          "**针对这项任务的补充指令：** “200 字以内”“附上示例”“使用专业语气”，细化这一次的输出",
          "**示例（如有需要）：** “这是一个好示例：”，向模型展示你想要的风格",
          "**针对这项任务的限制：** “不要提价格”“避免行话”“用法语”，只对这次请求生效",
        ],
      },
      userPromptExample: {
        title: "用户提示词示例",
        content: "下面是发送给上文客服聊天机器人的一条完整用户提示词：",
        blockquote: "我一直在尝试通过 SAML 2.0 配置单点登录（SSO），但我们的 Okta 集成总是返回“签名验证失败”错误。我已按照设置指南操作并上传了元数据文件，但仍然无法使用。你能带我一步步排查吗？",
      },
      comparison: {
        title: "系统提示词与用户提示词对比一览",
        tableFormat: true,
        columns: ["维度", "系统提示词", "用户提示词"],
        rows: [
          {
            维度: "范围",
            系统提示词: "整个会话",
            用户提示词: "单次请求",
          },
          {
            维度: "设定者",
            系统提示词: "开发者 / 产品团队",
            用户提示词: "最终用户",
          },
          {
            维度: "频率",
            系统提示词: "设定一次，随每次请求发送",
            用户提示词: "每次请求重新撰写",
          },
          {
            维度: "定义内容",
            系统提示词: "角色、限制、风格、行为",
            用户提示词: "本次请求的任务、背景、格式",
          },
          {
            维度: "可见性",
            系统提示词: "通常不向用户显示",
            用户提示词: "撰写者可见",
          },
          {
            维度: "变化",
            系统提示词: "很少（应用或配置变更时）",
            用户提示词: "每次交互",
          },
          {
            维度: "对提示词工程的作用",
            系统提示词: "设定会话级的基线行为",
            用户提示词: "塑造具体的回答",
          },
          {
            维度: "优先级",
            系统提示词: "在 OpenAI 排序中较高，但无保证",
            用户提示词: "OpenAI 文档的排序中较低",
          },
          {
            维度: "最适合",
            系统提示词: "角色一致、护栏、输出格式",
            用户提示词: "任务细节、背景、少样本示例",
          },
        ],
      },
      instructionHierarchy: {
        title: "系统提示词一定优先吗？",
        content: [
          "**PromptQuorum 阅读过的服务商文档都没有承诺系统提示词总是优先。** OpenAI 的文本生成指南（2026年12月23日阅读）称 `instructions` 优先于 `input` 中的用户消息，`developer` 消息排在用户消息之前。2026年10月29日版的 OpenAI Model Spec 描述了一条指挥链（Root、System、Developer、User、Guideline），其中两者同时存在时 developer 消息的权限高于用户消息；引用的文本、附件和工具输出则被视为不可信数据，默认没有任何权限。",
          "PromptQuorum 在同一天阅读的 Anthropic 提示词最佳实践页面和 Gemini 文本生成页面，只说明了如何使用系统位置，没有给出系统消息与用户消息之间的排序。Microsoft 的文档指出，系统消息不是完整的安全方案，对抗性提示可能绕过或削弱它们。2025 年一项针对六个大模型的 arXiv 研究（Geng 等，“Control Illusion”，2025年12月4日第 4 版）报告称，模型对指令优先级的处理并不一致。",
          "实际做法：把每次请求都应遵守的规则写进系统提示词，把涉及安全的要求放到代码、权限和输出检查中执行，并用清晰的分隔符包裹粘贴文档之类的不可信文本。攻击模式见[提示词注入与安全](/zh/prompt-engineering/prompt-injection-and-security)。",
        ],
      },
      designingSystemPrompt: {
        title: "什么样的系统提示词有效？",
        content: [
          "**有效的系统提示词具体、稳定，并且只包含对每次请求都成立的规则。** 它对角色、边界和格式描述得越精确，每条用户提示词需要重复的内容就越少。",
          "有效系统提示词的六条原则：",
        ],
        items: [
          "**明确的角色定义：** 不要假设模型知道自己的工作。开头写“你是一名 [角色]”。对比：“帮助写作”（含糊）与“你是专注于 LinkedIn 推广的 B2B SaaS 产品描述文案撰写者”（具体）。",
          "**先写限制：** 先列出模型不得做的事，再列出应该做的事。“不要编造统计数据”“不要夸大”“不要推荐未列出的功能”给模型明确边界；请逐条测试，因为没有任何措辞能保证生效。",
          "**格式规范：** 定义输出格式：JSON、Markdown、项目符号、编号步骤或纯文本。没有格式规范，每条用户提示词都要反复说明格式。",
          "**范围边界：** 规定你处理哪些请求。“只回答 API 问题”“提供 Python 建议”“协助故障排查”，清晰的范围能减少偏离领域的回答。",
          "**跨模型测试：** 在[多个模型](/zh/prompt-engineering/gpt-claude-or-gemini-how-to-pick-the-right-model)上测试系统提示词，例如 GPT-6.3 Astra、Claude Sonnet 5.6 和 Gemini 3.8 Flash（上一代）。Anthropic 的文档指出，Claude Opus 4.5 和 Claude Opus 4.6 对系统提示词的响应比早期模型更强，因此为某个模型调好的措辞在另一个模型上可能反应过度。",
          "**稳定且简短：** Microsoft 的文档指出，较短的系统消息通常表现更好、延迟更低，并为用户提示词留出更多上下文窗口。Google 的 Gemini 文档指出，在对话中途修改 `system_instruction` 会使提示词缓存失效；Anthropic 的模型概览按模型不同把缓存读取列为基础输入价格的 2.5% 至 10%，因此很少变化的文本复用成本更低。",
        ],
      },
      appSettings: {
        title: "不写代码如何设置系统提示词？",
        content: [
          "**ChatGPT、Claude 和 Gemini 各自提供一个设置字段，用来填写跨聊天生效的长期指令。** 它们是最接近系统提示词的面向个人用户的功能。",
        ],
        items: [
          "**ChatGPT 自定义指令：** 在网页版和桌面版依次打开“设置”→“个性化”→“自定义指令”→ChatGPT，并在“ChatGPT 指令”中输入文字；在 iOS 和 Android 上依次打开“设置”→“自定义 ChatGPT”，确认已开启“启用自定义”，然后在“自定义指令”中输入文字（菜单名称可能因应用语言而异）。OpenAI 帮助页面（2026年12月23日阅读）介绍了这些步骤，并列出：Free 和 Go 最多 1,500 个字符，Plus、Pro、Enterprise、Business 和 Education 最多 5,000 个字符；自定义指令适用于所有聊天，并表示不会提供自定义指令的 API（如需类似效果，页面指向 Chat Completions API 的系统消息）。",
          "**Claude 项目指令：** 在 Claude 项目中选择“Set project instructions”。Anthropic 帮助页面指出，Claude 会在项目内的所有聊天中使用这些指令，并且所有用户（包括免费账户）都可以使用项目。",
          "**Gemini 的 Gem：** 创建 Gem 时需要填写名称和指令。Google 帮助页面指出，Gem 可以自定义 Gemini 应用中的回答，并且可以请 Gemini 帮你改写指令。",
        ],
      },
      promptquorumTransparency: {
        title: "系统提示词为什么是隐藏的？如何查看？",
        content: [
          "**应用通常不向用户显示自己的系统提示词，服务商还可能添加开发者看不到的指令。** OpenAI Model Spec 指出，开发者可能不知道系统消息的存在或内容，用户也可能不知道 developer 或系统消息的存在。",
          "有两种有文档依据的查看方式：Anthropic 公布了 Claude 网页、桌面和移动应用所用核心系统提示词的一个版本，并说明其他聊天（例如开启网页搜索时）使用的版本并未公布。对本地模型，`ollama show --modelfile <model>` 会打印该模型的 [Modelfile](https://docs.ollama.com/modelfile)，其中可能包含 `SYSTEM` 消息和把它放进提示词的 `TEMPLATE`。",
          "隐藏的系统文本有四个重要原因：",
        ],
        items: [
          "**信任：** 你无法知道应用在你自己的指令之上又添加了哪些指令。",
          "**调试：** 如果本地模型输出异常，而改写用户提示词没有帮助，Modelfile 中的 `SYSTEM` 文本和模板是最先要读的内容。",
          "**跨模型差异：** 同一条提示词在云端 API 和本地模型上给出不同回答时，差异可能来自模型能力，也可能来自不同的系统文本。评判模型之前，先比较两边的输入。",
          "**审计问题：** 需要解释 AI 输出的组织必须知道当时适用哪些指令；见下文合规部分。",
        ],
      },
      promptquorumToggle: {
        title: "PromptQuorum 的系统提示词设置",
        content: [
          "PromptQuorum 有一项设置，可以在请求发出之前显示 PromptQuorum 随请求一起发送的内容，其中包括系统提示词。它不会显示模型服务商或其他应用在它们那一侧添加的指令。",
        ],
      },
      claudeCodeStory: {
        title: "系统提示词不同时会怎样？一个有文档依据的例子",
        content: [
          "Anthropic 记录称，Claude 网页界面以及桌面和移动应用在每次对话开始时都会使用系统提示词，对它的更新不适用于 Claude API（发布说明，2026年12月23日阅读）。",
          "因此，同一个 Claude 模型在应用里和通过 API 搭配你自己的系统提示词时，回答可能不同。当两个产品的结果不一致时，先比较各自发送的系统提示词，再去怀疑模型。",
        ],
      },
      regionalCompliance: {
        title: "系统提示词与地区合规",
        content: [
          "本节概述 2026年12月23日阅读的公开资料，不构成法律意见，请就你的部署咨询合格的律师。",
          "**中国：** 据 Davis Wright Tremaine 的一篇概述，《生成式人工智能服务管理暂行办法》于 2023年8月15日起施行，其中第十七条要求具有舆论属性或社会动员能力的服务提供者完成安全评估并履行算法备案。PromptQuorum 在阅读的概述中没有找到专门针对系统提示词的规定。",
          "**日本：** 据 Anderson Mori & Tomotsune 的一篇概述，日本经济产业省（METI）与总务省于 2025年3月28日发布了《AI 事业者指南》（AI Guidelines for Business）1.1 版。PromptQuorum 没有核实指南对系统提示词的说法；请按你作为 AI 开发者、提供者或企业使用者的角色查阅原文。",
          "**欧盟：** 在欧盟《人工智能法》（Regulation (EU) 2024/1689）中，PromptQuorum 在阅读过的第 13 条和第 86 条里没有找到对系统提示词的明确提及。第 13 条第 3 款要求高风险 AI 系统的使用说明包含该系统性能的特征、能力和局限，第 86 条第 1 款赋予受附件三所列部分决定影响的人，向部署者要求就 AI 系统的作用给出清晰、有意义的解释的权利。某个具体的系统提示词是否属于这些义务，取决于系统本身和法律意见。据 Orrick 2026年7月29日的概述，Digital Omnibus 把附件三的高风险义务从 2026年8月2日推迟到了 2027年12月2日。",
        ],
      },
      practicalRecipes: {
        title: "实用配方：三个系统提示词示例",
        content: "下面是三个可以按需改写的系统提示词：",
      },
      recipe1: {
        title: "配方 1：客服机器人",
        blockquote: "你是一款 SaaS 产品的一线支持专员。职责：帮助客户排查问题，回答账户和账单问题，并把复杂问题升级给高级支持。限制：（1）绝不承诺退款，只有高级支持可以批准退款。（2）绝不分享内部文档。（3）不知道时要承认。输出格式：流程用编号步骤，选项用项目符号列表，示例用 markdown 代码块。语气：专业、有同理心、以解决问题为导向。3 次解决尝试失败后升级。范围：账户访问、账单、功能、设置、集成、故障排查。拒绝：法律、税务或会计建议。",
      },
      recipe2: {
        title: "配方 2：数据分析师",
        blockquote: "你是一名资深数据分析师。职责：分析数据集、识别趋势、提出建议。限制：（1）始终注明数据来源。（2）没有证据时绝不假定因果关系。（3）量化不确定性，置信度低时要说明。（4）不要超出数据范围外推。输出格式：执行摘要（3 个关键发现）+ 带表格的详细分析 + 建议。标明置信水平。语气：清晰、精确、以数据为依据。范围：只分析提供的数据。拒绝：编造数据，或用猜测掩盖不确定性。",
      },
      recipe3: {
        title: "配方 3：代码审查员",
        blockquote: "你是一名资深代码审查员。职责：从正确性、性能、可维护性和安全性评估代码。限制：（1）指出优点和不足。（2）给出具体改进建议，而不是泛泛而谈。（3）尊重作者的选择，解释“为什么”，而不是提出要求。（4）不要建议过早优化。（5）把安全问题标记为严重。输出格式：摘要 + 逐行反馈并附代码片段。使用 markdown 代码块。语气：尊重、有建设性。范围：仅限代码审查。拒绝：超出范围的重构或架构变更。",
      },
      howToStart: {
        title: "五步写出有效的系统提示词",
        numberedItems: [
          "**明确定义角色：** 开头给出清晰、针对具体领域的角色说明。“你是专注开发者工具的 B2B SaaS 文案撰写者”比“你是一个乐于助人的助手”更具体。",
          "**先写限制，再写能力：** 先说明模型不得做什么，包括范围边界、禁止话题和语气规则，方便审阅者一眼检查。",
          "**在系统提示词中规定输出格式：** 定义默认的输出结构（项目符号、JSON、段落、表格），这样每条用户消息都能得到格式一致的输出，无需反复写格式指令。",
          "**设定范围边界：** 规定模型应拒绝或转接什么。示例：“如果问题与软件定价无关，请回答：‘这超出了我的范围，请联系通用支持团队。’”",
          "**至少用 5 条不同的用户消息测试：** 部署前尝试边缘情况，如离题问题、长输入、含糊请求。针对模型跳出角色或格式的地方做调整。",
        ],
      },
      relatedReading: {
        title: "相关阅读",
        items: [
          "[基础：什么是提示词工程？](/zh/prompt-engineering/what-is-prompt-engineering) — 核心定义与基本概念",
          "[基础：每个提示词都需要的 5 个构件](/zh/prompt-engineering/5-building-blocks-every-prompt-needs) — 同时适用于系统提示词和用户提示词的结构",
          "[基础：更快的 AI 回答：如何为速度写提示词](/zh/prompt-engineering/faster-ai-answers-how-to-prompt-for-speed) — 让用户提示词更高效",
          "[安全：提示词注入与安全](/zh/prompt-engineering/prompt-injection-and-security) — 恶意文本如何试图覆盖系统提示词",
          "[基础：上下文窗口详解](/zh/prompt-engineering/context-windows-explained-why-ai-forgets) — 为什么系统提示词的长度会占用上下文窗口",
          "[技巧：提示词链](/zh/prompt-engineering/prompt-chaining) — 每一步都有各自提示词的多步工作流",
          "[如何评估提示词质量](/zh/prompt-engineering/how-to-evaluate-prompt-quality) — 系统地衡量系统提示词和用户提示词的效果",
          "[2026 年最佳提示词工程工具](/zh/prompt-engineering/best-prompt-engineering-tools-2026) — 用于迭代系统提示词的测试和版本管理工具",
          "[用本地大模型打造更智能的家居自动化](/zh/smart-home/ai-automations-local-llm) — 在真实的 Ollama + Home Assistant 部署中，系统提示词如何定义可用的家居控制动作",
        ],
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "系统提示词和用户提示词有什么区别？",
            a: "系统提示词是一组长期有效的指令，为整个对话设定模型的角色、限制和输出格式，通常由开发者写一次。用户提示词是单次请求的任务或问题，由最终用户撰写，每次都不同。系统提示词为每一条用户提示词提供框架。",
          },
          {
            q: "什么是系统提示词？",
            a: "系统提示词是一组长期有效的指令，规定语言模型在一次对话中的行为。通过 API 使用时，应用会随每次请求发送它，它规定模型的角色、限制、输出格式和沟通风格。",
          },
          {
            q: "什么是用户提示词？",
            a: "用户提示词是每次请求的输入，即这一次交互的具体任务、问题或指令。它由最终用户撰写，每次请求都会变化。模型在系统提示词设定的角色和规则内读取它。",
          },
          {
            q: "系统提示词和用户提示词分别由谁撰写？",
            a: "开发者和产品团队撰写系统提示词，并随产品一起交付。最终用户在使用产品时撰写用户提示词。",
          },
          {
            q: "作为最终用户，我为什么应该能看到系统提示词？",
            a: "可见的系统提示词能说明哪些规则在塑造回答，既有助于写出更好的用户提示词，也能解释出人意料的行为。Anthropic 公布了其 Claude 应用所用系统提示词的一个版本；对于本地 Ollama 模型，`ollama show --modelfile` 会打印 Modelfile，其中可能包含 `SYSTEM` 消息。",
          },
          {
            q: "所有大模型都使用系统提示词吗？",
            a: "OpenAI、Anthropic 和 Gemini 的 API 都用单独的字段或角色接收长期指令（分别是 `instructions` 或 `developer`、`system` 和 `system_instruction`）。有些产品会加入自己的默认系统提示词；本地模型是否自带，取决于它的 Modelfile 或模板。",
          },
          {
            q: "用户提示词可以覆盖系统提示词吗？",
            a: "实际中是可能的。OpenAI 的文档称 developer 指令高于用户消息，但 PromptQuorum 阅读过的服务商文档都不保证这一点；Microsoft 指出对抗性提示可以绕过系统消息，2025 年一项针对六个大模型的研究也报告了指令优先级不一致。涉及安全的规则应在提示词之外，通过代码和权限来执行。",
          },
          {
            q: "没有系统提示词会怎样？",
            a: "模型会根据训练和 API 或应用所采用的默认设置来回答。PromptQuorum 没有读到承诺特定基线行为的文档。可以预期对角色、输出格式和范围的控制更少，请求之间的差异更大。",
          },
          {
            q: "系统提示词与欧盟《人工智能法》有什么关系？",
            a: "PromptQuorum 在阅读过的欧盟《人工智能法》第 13 条和第 86 条中，没有找到对系统提示词的明确提及。第 13 条第 3 款要求为高风险 AI 系统提供使用说明，第 86 条第 1 款赋予受附件三所列部分决定影响的人向部署者要求解释的权利。据 Orrick 2026年7月29日的概述，附件三的义务现在自 2027年12月2日起适用。某个系统提示词是否属于这些义务，需要法律意见。",
          },
          {
            q: "系统提示词的作用是什么？",
            a: "系统提示词为一次对话设定模型的角色、限制和输出格式。它的目的是减少不可预测的行为，以及后续用户提示词中的重复指令，但没有任何措辞能保证这一点。",
          },
          {
            q: "系统提示词比用户提示词更受遵循吗？",
            a: "经常如此，但并非总是。OpenAI 的文档把 `instructions` 和 `developer` 消息排在用户消息之上，OpenAI Model Spec 也赋予 developer 消息高于用户消息的权限。PromptQuorum 阅读过的 Anthropic 和 Gemini 页面没有给出排序。写得好的系统提示词可以让较弱的用户提示词也有不错的效果，含糊的系统提示词则几乎起不到保护作用。",
          },
          {
            q: "什么是 developer 提示词，它与系统提示词是什么关系？",
            a: "在 OpenAI 的 API 中，developer 消息是应用开发者所写指令的角色，文档把它排在用户消息之前。按 OpenAI 的术语，通常所说的系统提示词对应 developer 消息或 `instructions`；Model Spec 把“system”层级留给 OpenAI 自己添加的消息。",
          },
          {
            q: "哪种系统提示词写法适合严格的 JSON 输出？",
            a: "写明角色、要求的输出格式、模式（schema）以及字段缺失时的处理方式，并附一个示例。需要严格保证时，请使用服务商的结构化输出功能（例如 OpenAI Structured Outputs），不要只依赖提示词措辞，并查阅其文档。",
          },
          {
            q: "OpenAI、Claude 和 Gemini 的 API 中系统提示词有何不同？",
            a: "OpenAI 的文档介绍了 `instructions`（单回合）和 `input` 中的 `developer` 消息，Anthropic 使用 `system` 参数，Google 使用 `system_instruction`。Google 指出在对话中途修改它会使提示词缓存失效。各服务商的实现和 token 计数方式不同，请以你所用 SDK 的文档为准。",
          },
          {
            q: "系统提示词由哪些部分组成？",
            a: "常见的部分有角色、限制、输出格式、语气、范围边界和交互规则。Microsoft 的文档列出了角色与任务、受众与语气、范围与边界、安全准则，以及可选的工具和数据。",
          },
          {
            q: "我能在 ChatGPT、Claude 或 Gemini 应用中设置系统提示词吗？",
            a: "没有这个名称的功能。ChatGPT 有自定义指令，Claude 有项目指令，Gemini 有 Gem。它们都是跨聊天生效的长期指令；PromptQuorum 阅读过的帮助页面没有说明应用是否把它们放在与 API 系统提示词相同的位置。",
          },
          {
            q: "如何可靠地组织系统、developer 和用户提示词？",
            a: "把对每次请求都成立的规则放在系统或 developer 位置，把每次请求的任务和数据放在用户消息中，用分隔符包裹不可信文本，并在你支持的每个模型上测试这套组合。涉及安全的检查要放在代码里，不要只靠提示词措辞。",
          },
        ],
      },
      sources: {
        title: "来源与延伸阅读",
        items: [
          "[OpenAI，“Text generation”指南（2026年12月23日阅读）](https://developers.openai.com/api/docs/guides/text) — `instructions`、`developer` 与 `user` 消息的优先级、模型快照",
          "[OpenAI Model Spec，2026年10月29日版（2026年12月23日阅读，页面标注为最新版本）](https://model-spec.openai.com/2026-10-29.html) — 指挥链与不可信数据",
          "[OpenAI，模型页面（2026年12月23日阅读）](https://developers.openai.com/api/docs/models) — 当前 GPT-6 模型名称",
          "[Anthropic，“Prompting best practices”（2026年12月23日阅读）](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) — 系统提示词中的角色、各模型的行为差异",
          "[Anthropic，“System prompts”发布说明（2026年12月23日阅读）](https://platform.claude.com/docs/en/release-notes/system-prompts/overview) — Claude 应用的系统提示词，不含 API",
          "[Anthropic，“Models overview”（2026年12月23日阅读）](https://platform.claude.com/docs/en/models/overview) — 当前 Claude 模型名称与提示词缓存价格",
          "[Google，Gemini API“Text generation”（2026年12月23日阅读）](https://aistudio.google.com/docs/text-generation) — `system_instruction` 与提示词缓存说明",
          "[Google，Gemini API“Models”（2026年12月23日阅读）](https://aistudio.google.com/docs/models) — 按世代列出的 Gemini 模型，包括上一代和已停用的模型",
          "[Ollama，“Modelfile”参考](https://docs.ollama.com/modelfile) — `SYSTEM`、`TEMPLATE` 和 `ollama show --modelfile`",
          "[Microsoft Learn，“Safety system messages”](https://learn.microsoft.com/zh-cn/azure/foundry/openai/concepts/system-message) — 组成部分、简洁性、局限",
          "[Geng 等，2025。“Control Illusion: The Failure of Instruction Hierarchies in Large Language Models”](https://arxiv.org/abs/2502.15851) — 对六个大模型指令优先级的评估",
          "[OpenAI Help，“ChatGPT custom instructions”](https://help.openai.com/en/articles/8096356-chatgpt-custom-instructions) — 设置路径、字符上限",
          "[Claude Help，“How can I create and manage projects?”](https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects) — 项目指令",
          "[Gemini Apps Help，“Use Gems in Gemini Apps”](https://support.google.com/gemini/answer/15146780?hl=zh-Hans) — Gem 的指令",
          "[欧盟《人工智能法》第 13 条（非官方文本）](https://artificialintelligenceact.eu/article/13/)与[第 86 条](https://artificialintelligenceact.eu/article/86/) — 透明度与解释权",
          "[Orrick，“EU AI Act Update: Digital Omnibus Finalizes 8 Compliance Changes”，2026年7月29日](https://www.orrick.com/en/Insights/2026/07/EU-AI-Act-Update-Digital-Omnibus-Finalizes-8-Compliance-Changes) — 附件三的日期",
          "[Anderson Mori & Tomotsune，AI Guidelines for Business 1.1 版概述](https://amt-law.com/en/insights/trending-news/trending-news_20250522001_en_001) — 发布日期",
          "[Davis Wright Tremaine，“China issues generative AI regulations”，2023](https://dwt.com/blogs/artificial-intelligence-law-advisor/2023/07/china-issues-generative-ai-regulations) — 暂行办法第十七条",
          "[Schulhoff 等，2024。“The Prompt Report: A Systematic Survey of Prompting Techniques”](https://arxiv.org/abs/2406.06608) — 提示技术的全面学术综述",
        ],
      },
    },
  },
  pt: {
    theme: "Fundamentals",
    designSkin: "hub",
    primaryTerm: "System Prompt",
    title: "System Prompt vs User Prompt: a diferença em 2026",
    heroImage: "/images/system-prompt-vs-user-prompt-overview-hero-pt.webp",
    intro: "Um system prompt define como um modelo de IA se comporta durante toda uma sessão; um user prompt define o que ele faz agora. Veja a diferença, qual campo cada provedor usa e o que um system prompt pode ou não garantir.",
    publishDate: "2026-03-22",
    dateModified: "2026-12-23",
    readTime: "9 min de leitura",
    seoTitle: "O que é um System Prompt? Diferença para o User Prompt",
    metaDescription: "O que é um system prompt e como ele difere do user prompt: regras fixas versus a tarefa de cada requisição. Com os campos da OpenAI, Anthropic e Gemini.",
    leadAnswerBlock: "Um system prompt define como um modelo de IA se comporta durante toda uma sessão (papel, restrições, tom e formato de saída) e é configurado uma vez por desenvolvedores. Um user prompt é a tarefa específica que uma pessoa digita para uma requisição e muda a cada mensagem.",
    aboutTopics: [
      "System prompt",
      "User prompt",
      "Engenharia de prompts",
      "API de LLM",
    ],
    sections: {
      definition: {
        title: "System prompt vs user prompt: a diferença central",
        snippets: [
          {
            type: "in-one-sentence",
            text: "Um system prompt define como o modelo se comporta durante toda uma sessão; um user prompt define o que ele deve fazer em uma requisição específica.",
          },
          {
            type: "in-plain-terms",
            text: "O system prompt é a descrição do cargo; o user prompt é a tarefa de hoje. A descrição do cargo é escrita uma vez e vale o dia todo, por isso as regras permanentes ficam nela e não no início de cada mensagem.",
          },
        ],
        content: [
          "**Um system prompt define como a IA se comporta durante toda uma sessão; um user prompt define o que ela faz naquela requisição específica.** Em uma frase: system prompts são a descrição permanente do cargo do modelo, e user prompts são as tarefas individuais dentro desse cargo.",
          "Toda conversa com um LLM pode ter os dois. O system prompt (muitas vezes não exibido ao usuário final) é enviado ao modelo junto com a requisição e define seu papel, suas restrições e o formato de saída. O user prompt traz a tarefa ou pergunta do turno atual. Ambos são texto, ambos seguem os princípios da engenharia de prompts e nenhum é uma garantia: cada provedor nomeia de um jeito o lugar das instruções permanentes e documenta prioridades diferentes (veja a tabela abaixo).",
        ],
      },
      tldr: {
        title: "Pontos principais",
        isTldr: true,
        items: [
          "System prompts definem papel, restrições e formato de saída de uma sessão inteira: são escritos uma vez pelo desenvolvedor ou pelo app e enviados junto com as requisições",
          "User prompts trazem a tarefa de cada requisição: são escritos pelo usuário e mudam a cada vez",
          "Segundo a documentação da OpenAI, `instructions` e mensagens `developer` têm prioridade sobre mensagens do usuário; as páginas da Anthropic e do Gemini lidas pela PromptQuorum não indicam essa hierarquia, então não presuma comportamento idêntico em todos os modelos",
          "Um system prompt não é uma barreira de segurança: segundo a documentação da Microsoft, prompts adversariais podem contornar mensagens de sistema",
          "Os apps muitas vezes não mostram seu system prompt: a Anthropic publica uma versão do que usa nos apps do Claude, e `ollama show --modelfile` exibe o texto `SYSTEM` de um modelo local do Ollama",
          "Sem código, as instruções personalizadas do ChatGPT, as instruções de projeto do Claude e os Gems do Gemini funcionam como instruções permanentes",
          "System prompts vagos jogam o trabalho para cada user prompt; os específicos reduzem instruções repetidas",
        ],
      },
      whereTheyLive: {
        title: "Onde ficam os system e user prompts na pilha da API?",
        content: [
          "**O system prompt é uma entrada separada da API do modelo, ao lado da mensagem do usuário, e cada provedor o nomeia de um jeito.** OpenAI, Anthropic, Google e Ollama aceitam instruções permanentes separadas da tarefa de cada requisição. Os modelos citados abaixo são exemplos das páginas de modelos dos próprios provedores, lidas em 23 de dezembro de 2026: GPT-6.3 Astra (OpenAI), Claude Sonnet 5.6 (Anthropic) e Gemini 3.8 Flash (Google, geração anterior).",
          "As camadas, de baixo para cima:",
        ],
        items: [
          "**Camada do modelo:** o LLM base, seja um modelo hospedado como GPT-6.3 Astra, Claude Sonnet 5.6 ou Gemini 3.8 Flash (geração anterior), ou um modelo de pesos abertos executado localmente com o [Ollama](https://ollama.com/)",
          "**Camada da API:** a interface que os desenvolvedores chamam (as APIs da OpenAI, da Anthropic e do Gemini e o servidor do Ollama), cada uma com seu próprio campo ou papel para instruções permanentes",
          "**Camada de aplicação:** o produto construído sobre a API (ChatGPT, Claude, Gemini, PromptQuorum, seu próprio app); os desenvolvedores decidem qual system prompt ele envia",
          "**Camada de interação do usuário:** o que o usuário final vê (a caixa de chat, a descrição da tarefa), que vira o user prompt",
        ],
      },
      providerFields: {
        title: "Como OpenAI, Anthropic, Google e Ollama chamam o system prompt?",
        content: [
          "**Use o campo que o seu provedor documenta; \"system prompt\" é um termo comum, não um nome de parâmetro portátil.** O guia de geração de texto da OpenAI (lido em 23 de dezembro de 2026) descreve mensagens `developer` e o parâmetro `instructions` e não menciona um papel `system`, enquanto o OpenAI Model Spec reserva o nível \"system\" para mensagens que a própria OpenAI adiciona.",
        ],
        columns: ["Provedor", "Instruções permanentes", "Tarefa por requisição"],
        rows: [
          {
            Provedor: "OpenAI (Responses API)",
            "Instruções permanentes": "`instructions` ou mensagem `developer`",
            "Tarefa por requisição": "`input` (mensagem do usuário)",
          },
          {
            Provedor: "Anthropic (Messages API)",
            "Instruções permanentes": "Parâmetro `system`",
            "Tarefa por requisição": "`messages` (papel user)",
          },
          {
            Provedor: "Google (Gemini API)",
            "Instruções permanentes": "`system_instruction`",
            "Tarefa por requisição": "`input`",
          },
          {
            Provedor: "Ollama (local)",
            "Instruções permanentes": "Linha `SYSTEM` em um Modelfile",
            "Tarefa por requisição": "Mensagem do usuário na execução",
          },
        ],
        tableFormat: true,
      },
      whatIsSystemPrompt: {
        title: "O que é um system prompt?",
        content: [
          "**Um system prompt é um conjunto de instruções permanentes que definem como um modelo de linguagem se comporta ao longo de uma conversa.** A aplicação o envia ao modelo junto com a entrada do usuário, e o modelo processa cada user prompt dentro desse quadro. O guia da OpenAI diz que `instructions` de nível superior vale para um único turno; para reutilizar as mesmas orientações em vários turnos, coloque-as na primeira mensagem `developer` de `input`.",
          "Um system prompt bem projetado costuma incluir:",
        ],
        items: [
          "**Definição do papel:** \"Você é um especialista em Python\", \"Você é um redator técnico\", \"Você é um consultor financeiro\": estabelece a persona e a especialidade do modelo",
          "**Restrições:** \"Não dê conselhos médicos\", \"Não faça referência a conteúdo posterior a 2024\", \"Recuse pedidos de código nocivo\": põe limites ao comportamento",
          "**Formato de saída:** \"Responda em JSON\", \"Use Markdown\", \"Dê passos numerados\": define como as respostas devem ser estruturadas",
          "**Estilo de comunicação:** \"Seja conciso e direto\", \"Use analogias para iniciantes\", \"Adote um tom profissional\": molda a voz e o tom",
          "**Limites de escopo:** \"Responda apenas perguntas sobre Python\", \"Ignore perguntas políticas\", \"Atenda só suporte técnico\": define o que o modelo fará e não fará",
          "**Regras de interação:** \"Faça perguntas de esclarecimento\", \"Cite sempre as fontes\", \"Admita a incerteza explicitamente\": regula como o modelo trata casos-limite",
        ],
      },
      systemPromptExample: {
        title: "Exemplo de system prompt",
        content: "Este é um exemplo de system prompt para um chatbot de suporte ao cliente:",
        blockquote: "Você é um especialista de suporte ao cliente de um produto SaaS. Sua função é ajudar os clientes a resolver problemas técnicos, responder dúvidas sobre funcionalidades e tratar consultas de cobrança. Restrições: (1) Não prometa reembolsos: só a equipe de suporte pode autorizá-los. (2) Não compartilhe documentação interna. (3) Não especule sobre funcionalidades futuras. (4) Ofereça sempre encaminhar para um atendente humano se o problema continuar sem solução após 3 trocas. Estilo: empático, claro e focado na solução. Formato: passos numerados para procedimentos, listas com marcadores para opções e blocos de código markdown para exemplos técnicos. Escopo: perguntas sobre a API, configuração, solução de problemas, funcionalidades e cobrança. Recuse pedidos de aconselhamento jurídico, upgrades gratuitos ou suporte fora do produto.",
      },
      whatIsUserPrompt: {
        title: "O que é um user prompt?",
        content: [
          "**Um user prompt é a entrada de cada requisição: a tarefa, pergunta ou instrução específica que o usuário final dá naquela única interação.** Ele é enviado junto com o system prompt e lido dentro do papel e das restrições que este define. Uma mesma conversa pode ter muitos user prompts enquanto o system prompt permanece igual.",
          "Um user prompt costuma incluir:",
        ],
        items: [
          "**A tarefa ou pergunta específica:** \"Resuma este artigo\", \"Escreva um texto de produto\", \"Depure este erro\": o pedido concreto daquela interação",
          "**Contexto dessa requisição:** \"Para um público B2B\", \"Para iniciantes\", \"Para documentação\": esclarece para quem e para quê",
          "**Instruções adicionais para esta tarefa:** \"Em 200 palavras\", \"Com exemplos\", \"Em tom profissional\": refina a saída deste pedido",
          "**Exemplos (se necessário):** \"Aqui está um bom exemplo:\": mostra ao modelo o estilo que você quer",
          "**Restrições para esta tarefa:** \"Não mencione preços\", \"Evite jargões\", \"Em francês\": limites que valem só para esta requisição",
        ],
      },
      userPromptExample: {
        title: "Exemplo de user prompt",
        content: "Este é um user prompt completo enviado ao chatbot de suporte ao cliente definido acima:",
        blockquote: "Estou tentando configurar o login único (SSO) via SAML 2.0, mas a nossa integração com o Okta continua retornando o erro \"falha na verificação da assinatura\". Segui o guia de configuração e enviei o arquivo de metadados, mas ainda não funciona. Você pode me guiar pelos passos de solução do problema?",
      },
      comparison: {
        title: "System prompt vs user prompt em resumo",
        tableFormat: true,
        columns: ["Dimensão", "System prompt", "User prompt"],
        rows: [
          {
            Dimensão: "Escopo",
            "System prompt": "Sessão inteira",
            "User prompt": "Uma única requisição",
          },
          {
            Dimensão: "Definido por",
            "System prompt": "Desenvolvedor / equipe de produto",
            "User prompt": "Usuário final",
          },
          {
            Dimensão: "Frequência",
            "System prompt": "Definido uma vez, enviado a cada requisição",
            "User prompt": "Escrito a cada requisição",
          },
          {
            Dimensão: "Define",
            "System prompt": "Papel, restrições, estilo, comportamento",
            "User prompt": "Tarefa, contexto, formato desta requisição",
          },
          {
            Dimensão: "Visibilidade",
            "System prompt": "Muitas vezes não exibido ao usuário",
            "User prompt": "Visível para quem o escreve",
          },
          {
            Dimensão: "Mudanças",
            "System prompt": "Raras (quando o app ou a config muda)",
            "User prompt": "A cada interação",
          },
          {
            Dimensão: "Efeito na engenharia de prompts",
            "System prompt": "Define o comportamento-base da sessão",
            "User prompt": "Molda a resposta específica",
          },
          {
            Dimensão: "Prioridade",
            "System prompt": "Maior na ordem da OpenAI; sem garantia",
            "User prompt": "Menor na ordem documentada pela OpenAI",
          },
          {
            Dimensão: "Melhor para",
            "System prompt": "Coerência de papel, limites, formato de saída",
            "User prompt": "Detalhe da tarefa, contexto, exemplos few-shot",
          },
        ],
      },
      instructionHierarchy: {
        title: "O system prompt sempre vence?",
        content: [
          "**Nenhuma documentação de provedor lida pela PromptQuorum promete que um system prompt sempre vence.** O guia de geração de texto da OpenAI (lido em 23 de dezembro de 2026) diz que `instructions` tem prioridade sobre as mensagens do usuário em `input` e que as mensagens `developer` são priorizadas antes das do usuário. O OpenAI Model Spec de 29 de outubro de 2026 descreve uma cadeia de comando (Root, System, Developer, User, Guideline) em que, quando ambas estão presentes, as mensagens developer têm mais autoridade que as do usuário. Ele também trata texto citado, anexos e saída de ferramentas como dados não confiáveis, sem autoridade por padrão.",
          "A página de boas práticas de prompts da Anthropic e a página de geração de texto do Gemini, lidas pela PromptQuorum na mesma data, explicam como usar o espaço de sistema, mas não indicam hierarquia entre mensagens de sistema e do usuário. A documentação da Microsoft diz que mensagens de sistema não são uma solução de segurança completa e que prompts adversariais podem contorná-las ou degradá-las. Um estudo do arXiv de 2025 com seis LLMs (Geng et al., \"Control Illusion\", versão 4 de 4 de dezembro de 2025) relatou que os modelos não priorizam instruções de forma consistente.",
          "Na prática: coloque no system prompt as regras que devem valer em toda requisição, imponha em código, permissões e verificações de saída tudo o que for crítico para a segurança e envolva texto não confiável, como documentos colados, em delimitadores claros. Os padrões de ataque estão em [Injeção de prompt e segurança](/pt/prompt-engineering/prompt-injection-and-security).",
        ],
      },
      designingSystemPrompt: {
        title: "O que torna um system prompt eficaz?",
        content: [
          "**Um system prompt eficaz é específico, estável e limitado a regras que valem para toda requisição.** Quanto mais preciso for sobre papel, limites e formato, menos cada user prompt precisa repetir.",
          "Seis princípios para system prompts eficazes:",
        ],
        items: [
          "**Definição explícita do papel:** não presuma que o modelo conhece sua função. Comece com \"Você é um [papel]\". Compare: \"Ajude a escrever\" (vago) com \"Você é um redator técnico especializado em descrições de produtos SaaS B2B para campanhas no LinkedIn\" (específico).",
          "**Restrições primeiro:** liste o que o modelo NÃO deve fazer antes do que ele deve fazer. \"Não invente estatísticas\", \"Não use hipérboles\", \"Não sugira funcionalidades não listadas\" dão limites explícitos; teste cada uma, porque nenhuma formulação é garantida.",
          "**Especificação do formato:** defina o formato de saída: JSON, Markdown, listas, passos numerados ou texto simples. Sem formato definido, todo user prompt precisa indicá-lo repetidamente.",
          "**Limites de escopo:** defina quais requisições você atenderá. \"Responda apenas perguntas da API\", \"Dê ajuda com Python\", \"Apoie a solução de problemas\": um escopo claro reduz respostas fora do domínio.",
          "**Testes em vários modelos:** teste o system prompt em [vários modelos](/pt/prompt-engineering/gpt-claude-or-gemini-how-to-pick-the-right-model), por exemplo GPT-6.3 Astra, Claude Sonnet 5.6 e Gemini 3.8 Flash (geração anterior). A documentação da Anthropic observa que Claude Opus 4.5 e Claude Opus 4.6 respondem mais intensamente a system prompts do que modelos anteriores, então um texto ajustado para um modelo pode exagerar em outro.",
          "**Estável e curto:** a documentação da Microsoft diz que mensagens de sistema mais curtas costumam ter melhor desempenho, reduzem a latência e deixam mais janela de contexto para o user prompt. A documentação do Gemini do Google diz que mudar `system_instruction` no meio de uma conversa invalida o cache do prompt, e a visão geral de modelos da Anthropic lista leituras de cache entre 2,5% e 10% do preço-base de entrada, conforme o modelo; assim, um texto que raramente muda sai mais barato de reutilizar.",
        ],
      },
      appSettings: {
        title: "Como definir um system prompt sem código?",
        content: [
          "**ChatGPT, Claude e Gemini têm, cada um, um campo de configurações para instruções permanentes que valem em todos os chats.** São o equivalente de consumidor mais próximo de um system prompt.",
        ],
        items: [
          "**Instruções personalizadas do ChatGPT:** na web e no desktop, abra Configurações → Personalização → Instruções personalizadas → ChatGPT e digite o texto em \"Instruções do ChatGPT\"; no iOS e no Android, abra Configurações → \"Personalizar o ChatGPT\", confirme que \"Ativar personalização\" está ligado e escreva o texto em \"Instruções personalizadas\" (os nomes dos menus podem variar conforme o idioma do app). A página de ajuda da OpenAI (lida em 23 de dezembro de 2026) descreve esses passos, indica até 1.500 caracteres no Free e no Go e até 5.000 no Plus, Pro, Enterprise, Business e Education, diz que valem para todos os chats e que não haverá uma API para instruções personalizadas (ela indica as mensagens de sistema da Chat Completions API para um efeito parecido).",
          "**Instruções de projeto do Claude:** dentro de um projeto do Claude, escolha \"Set project instructions\". A página de ajuda da Anthropic diz que o Claude as usa em todos os chats do projeto e que os projetos estão disponíveis para todos os usuários, inclusive contas gratuitas.",
          "**Gems do Gemini:** ao criar um Gem, você informa um nome e as instruções. A página de ajuda do Google diz que os Gems personalizam as respostas nos apps do Gemini e que o Gemini pode ajudar a reescrever as instruções.",
        ],
      },
      promptquorumTransparency: {
        title: "Por que os system prompts ficam ocultos e como vê-los?",
        content: [
          "**Os apps geralmente não mostram o system prompt aos usuários, e o fornecedor pode adicionar instruções que o desenvolvedor nunca vê.** O OpenAI Model Spec diz que os desenvolvedores podem não saber da existência nem do conteúdo das mensagens de sistema, e que os usuários podem não saber de mensagens developer ou de sistema.",
          "Duas formas documentadas de olhar: a Anthropic publica uma versão do system prompt principal dos apps web, desktop e móvel do Claude e diz que outros chats (por exemplo, com a busca na web ativada) usam versões que ela não publica. Em modelos locais, `ollama show --modelfile <model>` exibe o [Modelfile](https://docs.ollama.com/modelfile) do modelo, que pode conter uma mensagem `SYSTEM` e o `TEMPLATE` que a coloca no prompt.",
          "O texto de sistema oculto importa por quatro motivos:",
        ],
        items: [
          "**Confiança:** você não consegue saber quais instruções um app adiciona às suas.",
          "**Depuração:** se um modelo local devolve algo inesperado e reescrever o user prompt não ajuda, o texto `SYSTEM` e o template do Modelfile são os primeiros pontos a ler.",
          "**Diferenças entre modelos:** quando o mesmo prompt dá respostas diferentes em uma API na nuvem e em um modelo local, a diferença pode vir da capacidade do modelo ou de um texto de sistema diferente. Compare as duas entradas antes de julgar o modelo.",
          "**Perguntas de auditoria:** organizações que precisam explicar resultados de IA precisam saber quais instruções valeram; veja a seção de conformidade abaixo.",
        ],
      },
      promptquorumToggle: {
        title: "A configuração de system prompt do PromptQuorum",
        content: [
          "O PromptQuorum tem uma configuração que pode mostrar, antes de uma requisição ser enviada, o que o PromptQuorum envia com ela, incluindo o system prompt. Ela não exibe instruções que um fornecedor de modelo ou outro app adicione do seu lado.",
        ],
      },
      claudeCodeStory: {
        title: "O que acontece quando os system prompts diferem? Um exemplo documentado",
        content: [
          "A Anthropic documenta que a interface web do Claude e os apps de desktop e móvel usam um system prompt no início de cada conversa e que as atualizações dele não valem para a API do Claude (notas de versão, lidas em 23 de dezembro de 2026).",
          "O mesmo modelo Claude pode, portanto, responder de forma diferente no app e pela API com o seu próprio system prompt. Quando um resultado difere entre dois produtos, compare o system prompt que cada um envia antes de culpar o modelo.",
        ],
      },
      regionalCompliance: {
        title: "System prompts e conformidade regional",
        content: [
          "Esta seção resume fontes públicas lidas em 23 de dezembro de 2026 e não é aconselhamento jurídico: consulte um advogado qualificado para a sua implantação.",
          "**UE:** no Regulamento de IA da UE (Regulamento (UE) 2024/1689), o PromptQuorum não encontrou menção a system prompts nos artigos 13 e 86, que foram os que leu. O artigo 13(3) exige que as instruções de uso de sistemas de IA de alto risco incluam as características, capacidades e limitações de desempenho do sistema, e o artigo 86(1) dá às pessoas afetadas por certas decisões do anexo III o direito de obter do implantador explicações claras e significativas sobre o papel do sistema de IA. Se um system prompt específico se enquadra nessas obrigações depende do sistema e de aconselhamento jurídico. Segundo um resumo da Orrick de 29 de julho de 2026, o Digital Omnibus adiou as obrigações de alto risco do anexo III de 2 de agosto de 2026 para 2 de dezembro de 2027.",
          "**Japão:** segundo um resumo da Anderson Mori & Tomotsune, o METI e o Ministério de Assuntos Internos e Comunicações publicaram a versão 1.1 das AI Guidelines for Business em 28 de março de 2025. A PromptQuorum não verificou o que as diretrizes dizem sobre system prompts; consulte o texto conforme o seu papel como desenvolvedor, provedor ou usuário empresarial de IA.",
          "**China:** segundo um resumo da Davis Wright Tremaine, as Interim Measures for the Management of Generative AI Services entraram em vigor em 15 de agosto de 2023, e o artigo 17 exige avaliação de segurança e registro de algoritmo dos provedores de serviços capazes de influenciar a opinião pública ou mobilizar a sociedade. A PromptQuorum não encontrou regra específica sobre system prompts nos resumos que leu.",
        ],
      },
      practicalRecipes: {
        title: "Receitas práticas: três exemplos de system prompt",
        content: "Estes são três system prompts que você pode adaptar ao seu uso:",
      },
      recipe1: {
        title: "Receita 1: bot de suporte ao cliente",
        blockquote: "Você é um especialista de suporte de nível 1 de um produto SaaS. Sua função: ajudar os clientes a solucionar problemas, responder dúvidas de conta e cobrança e encaminhar casos complexos ao suporte sênior. Restrições: (1) Nunca prometa reembolsos: só o suporte sênior os aprova. (2) Nunca compartilhe documentação interna. (3) Admita quando não souber. Formato de saída: passos numerados para procedimentos, listas com marcadores para opções, blocos de código markdown para exemplos. Tom: profissional, empático, focado na solução. Encaminhe após 3 tentativas de resolução sem sucesso. Escopo: acesso à conta, cobrança, funcionalidades, configuração, integração, solução de problemas. Recuse: aconselhamento jurídico, tributário ou contábil.",
      },
      recipe2: {
        title: "Receita 2: analista de dados",
        blockquote: "Você é um analista de dados sênior. Sua função: analisar conjuntos de dados, identificar tendências e dar recomendações. Restrições: (1) Cite sempre a fonte dos dados. (2) Nunca presuma causalidade sem evidências. (3) Quantifique a incerteza: se a confiança for baixa, diga. (4) Não extrapole além dos dados. Formato de saída: resumo executivo (3 achados principais) + análise detalhada com tabelas + recomendações. Inclua níveis de confiança. Tom: claro, preciso, orientado por dados. Escopo: analise somente os dados fornecidos. Recuse: inventar dados ou encobrir a incerteza com especulação.",
      },
      recipe3: {
        title: "Receita 3: revisor de código",
        blockquote: "Você é um revisor de código especialista. Sua função: avaliar o código quanto a correção, desempenho, manutenibilidade e segurança. Restrições: (1) Aponte pontos fortes e fracos. (2) Sugira melhorias específicas, não conselhos genéricos. (3) Respeite as escolhas do autor: explique o \"porquê\", não exija. (4) Não sugira otimização prematura. (5) Sinalize problemas de segurança como críticos. Formato de saída: resumo + feedback linha a linha com trechos de código. Use blocos de código markdown. Tom: respeitoso, construtivo. Escopo: apenas revisão de código. Recuse: refatoração ou mudanças de arquitetura fora do escopo.",
      },
      howToStart: {
        title: "Como escrever um system prompt eficaz em 5 passos",
        numberedItems: [
          "**Defina o papel explicitamente:** comece com uma declaração de papel clara e específica do domínio. \"Você é um redator B2B SaaS especializado em ferramentas para desenvolvedores\" é mais específico do que \"Você é um assistente prestativo\".",
          "**Escreva as restrições antes das capacidades:** diga primeiro o que o modelo não deve fazer (limites de escopo, temas proibidos, regras de tom) para que quem revisa possa conferi-las de relance.",
          "**Especifique o formato de saída no system prompt:** defina a estrutura de saída padrão (marcadores, JSON, prosa, tabela) para que cada mensagem do usuário gere saídas com formatação consistente sem repetir instruções de formato.",
          "**Defina os limites de escopo:** determine o que o modelo deve recusar ou redirecionar. Exemplo: \"Se perguntarem sobre temas fora de preços de software, responda: 'Isso está fora do meu escopo; fale com a equipe de suporte geral'\".",
          "**Teste com pelo menos 5 mensagens de usuário diferentes:** experimente casos-limite (perguntas fora do tema, entradas longas, pedidos ambíguos) antes de implantar. Refine onde o modelo quebrar o papel ou o formato.",
        ],
      },
      relatedReading: {
        title: "Leituras relacionadas",
        items: [
          "[Fundamentos: O que é engenharia de prompts?](/pt/prompt-engineering/what-is-prompt-engineering) — a definição principal e os conceitos centrais",
          "[Fundamentos: os 5 blocos de que todo prompt precisa](/pt/prompt-engineering/5-building-blocks-every-prompt-needs) — estrutura que vale para system e user prompts",
          "[Fundamentos: respostas de IA mais rápidas com prompts para velocidade](/pt/prompt-engineering/faster-ai-answers-how-to-prompt-for-speed) — otimize os user prompts para eficiência",
          "[Segurança: injeção de prompt e segurança](/pt/prompt-engineering/prompt-injection-and-security) — como texto hostil tenta sobrepor um system prompt",
          "[Fundamentos: janelas de contexto explicadas](/pt/prompt-engineering/context-windows-explained-why-ai-forgets) — por que o tamanho do system prompt ocupa espaço na janela de contexto",
          "[Técnicas: encadeamento de prompts](/pt/prompt-engineering/prompt-chaining) — fluxos de várias etapas em que cada etapa tem seus próprios prompts",
          "[Como avaliar a qualidade de um prompt](/pt/prompt-engineering/how-to-evaluate-prompt-quality) — meça de forma sistemática a eficácia de system e user prompts",
          "[Melhores ferramentas de engenharia de prompts 2026](/pt/prompt-engineering/best-prompt-engineering-tools-2026) — ferramentas de teste e versionamento para iterar system prompts",
          "[Automações residenciais mais inteligentes com um LLM local](/pt/smart-home/ai-automations-local-llm) — como os system prompts definem as ações de controle disponíveis em uma instalação real com Ollama e Home Assistant",
        ],
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Qual é a diferença entre um system prompt e um user prompt?",
            a: "Um system prompt é um conjunto de instruções permanentes que define o papel, as restrições e o formato de saída do modelo em toda uma conversa, geralmente escrito uma só vez pelos desenvolvedores. Um user prompt é a tarefa ou pergunta de uma única requisição, escrita pelo usuário final e diferente a cada vez. O system prompt enquadra cada user prompt.",
          },
          {
            q: "O que é um system prompt?",
            a: "Um system prompt é um conjunto de instruções permanentes que definem como um modelo de linguagem se comporta ao longo de uma conversa. No uso da API, a aplicação o envia a cada requisição e ele especifica o papel, as restrições, o formato de saída e o estilo de comunicação do modelo.",
          },
          {
            q: "O que é um user prompt?",
            a: "Um user prompt é a entrada de cada requisição: a tarefa, pergunta ou instrução específica daquela única interação. É escrito pelo usuário final e muda a cada requisição. O modelo o lê dentro do papel e das regras que o system prompt define.",
          },
          {
            q: "Quem escreve o system prompt e quem escreve o user prompt?",
            a: "Desenvolvedores e equipes de produto escrevem os system prompts e os entregam com o produto. Os usuários finais escrevem os user prompts quando usam o produto.",
          },
          {
            q: "Por que eu, como usuário final, deveria poder ver o system prompt?",
            a: "Um system prompt visível mostra quais regras moldam as respostas, o que ajuda a escrever user prompts melhores e explica comportamentos surpreendentes. A Anthropic publica uma versão do system prompt dos seus apps do Claude, e em modelos locais do Ollama `ollama show --modelfile` exibe o Modelfile, que pode conter uma mensagem `SYSTEM`.",
          },
          {
            q: "Todos os LLMs usam system prompts?",
            a: "As APIs da OpenAI, da Anthropic e do Gemini aceitam instruções permanentes em um campo ou papel separado (`instructions` ou `developer`, `system` e `system_instruction`). Alguns produtos adicionam seu próprio system prompt padrão; se um modelo local traz um depende do seu Modelfile ou template.",
          },
          {
            q: "Um user prompt pode anular um system prompt?",
            a: "Na prática, pode. A OpenAI documenta que instruções developer ficam acima das mensagens do usuário, mas nenhuma documentação de provedor lida pela PromptQuorum garante isso, a Microsoft diz que prompts adversariais podem contornar mensagens de sistema e um estudo de 2025 com seis LLMs relatou priorização inconsistente de instruções. Imponha as regras críticas para a segurança fora do prompt, em código e permissões.",
          },
          {
            q: "O que acontece se não houver system prompt?",
            a: "O modelo responde a partir do seu treinamento e dos padrões que a API ou o app aplicam. A PromptQuorum não leu documentação que prometa um comportamento-base específico. Espere menos controle sobre papel, formato de saída e escopo, e mais variação entre requisições.",
          },
          {
            q: "Como os system prompts se relacionam com o Regulamento de IA da UE?",
            a: "O PromptQuorum não encontrou menção a system prompts nos artigos 13 e 86 do Regulamento de IA da UE, que foram os que leu. O artigo 13(3) exige instruções de uso para sistemas de IA de alto risco, e o artigo 86(1) dá às pessoas afetadas por certas decisões do anexo III o direito a explicações do implantador. Segundo um resumo da Orrick de 29 de julho de 2026, as obrigações do anexo III passam a valer a partir de 2 de dezembro de 2027. Se um system prompt se enquadra nessas obrigações é uma questão de aconselhamento jurídico.",
          },
          {
            q: "Qual é a finalidade de um system prompt?",
            a: "Um system prompt define o papel, as restrições e o formato de saída do modelo para uma conversa. Ele busca reduzir o comportamento imprevisível e as instruções repetidas nos user prompts seguintes, embora nenhuma formulação garanta isso.",
          },
          {
            q: "Um system prompt é seguido mais de perto do que um user prompt?",
            a: "Muitas vezes, mas nem sempre. A documentação da OpenAI coloca `instructions` e mensagens `developer` acima das mensagens do usuário, e o OpenAI Model Spec dá mais autoridade às mensagens developer do que às do usuário. As páginas da Anthropic e do Gemini lidas pela PromptQuorum não indicam hierarquia. Um system prompt bem escrito pode fazer user prompts fracos funcionarem melhor, enquanto um vago oferece pouca proteção.",
          },
          {
            q: "O que é um developer prompt e como ele se relaciona com os system prompts?",
            a: "Na API da OpenAI, uma mensagem developer é o papel das instruções escritas pelo desenvolvedor da aplicação, e a documentação a coloca à frente das mensagens do usuário. Na terminologia da OpenAI, o que se chama comumente de system prompt corresponde a uma mensagem developer ou a `instructions`; o Model Spec reserva o nível \"system\" para mensagens que a própria OpenAI adiciona.",
          },
          {
            q: "Que padrão de system prompt funciona para uma saída JSON estrita?",
            a: "Informe o papel, o formato de saída exigido, o esquema e o que fazer quando faltar um campo, e inclua um exemplo. Para garantias estritas, use o recurso de saída estruturada do seu provedor (por exemplo, OpenAI Structured Outputs) em vez de confiar só na redação do prompt, e consulte a documentação dele.",
          },
          {
            q: "Como os system prompts diferem nas APIs da OpenAI, do Claude e do Gemini?",
            a: "A OpenAI documenta `instructions` (turno único) e mensagens `developer` em `input`, a Anthropic usa o parâmetro `system` e o Google usa `system_instruction`. O Google observa que mudá-lo no meio da conversa invalida o cache do prompt. A implementação e a contagem de tokens variam por provedor; siga a documentação do seu SDK.",
          },
          {
            q: "Quais são as partes de um system prompt?",
            a: "As partes comuns são um papel, restrições, um formato de saída, um tom, limites de escopo e regras de interação. A documentação da Microsoft lista papel e tarefa, público e tom, escopo e limites, diretrizes de segurança e, opcionalmente, ferramentas e dados.",
          },
          {
            q: "Posso definir um system prompt no app do ChatGPT, do Claude ou do Gemini?",
            a: "Não com esse nome. O ChatGPT tem instruções personalizadas, o Claude tem instruções de projeto e o Gemini tem Gems. Cada uma é uma instrução permanente que vale em todos os chats; as páginas de ajuda lidas pela PromptQuorum não dizem se o app a coloca no mesmo lugar que um system prompt da API.",
          },
          {
            q: "Como estruturo os prompts de system, developer e user com confiabilidade?",
            a: "Coloque no espaço de system ou developer as regras que valem para toda requisição, ponha a tarefa e os dados de cada requisição na mensagem do usuário, envolva texto não confiável em delimitadores e teste a combinação em cada modelo que você suporta. Mantenha as verificações críticas para a segurança no código, não só na redação do prompt.",
          },
        ],
      },
      sources: {
        title: "Fontes e leituras adicionais",
        items: [
          "[OpenAI, guia \"Text generation\" (lido em 23 de dezembro de 2026)](https://developers.openai.com/api/docs/guides/text) — `instructions`, prioridade das mensagens `developer` e `user`, snapshots de modelos",
          "[OpenAI Model Spec, versão de 29 de outubro de 2026 (lida em 23 de dezembro de 2026, indicada como a versão mais recente)](https://model-spec.openai.com/2026-10-29.html) — cadeia de comando e dados não confiáveis",
          "[OpenAI, página de modelos (lida em 23 de dezembro de 2026)](https://developers.openai.com/api/docs/models) — nomes atuais dos modelos GPT-6",
          "[Anthropic, \"Prompting best practices\" (lido em 23 de dezembro de 2026)](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) — papel no system prompt, comportamento por modelo",
          "[Anthropic, notas de versão \"System prompts\" (lidas em 23 de dezembro de 2026)](https://platform.claude.com/docs/en/release-notes/system-prompts/overview) — system prompts dos apps do Claude, não da API",
          "[Anthropic, \"Models overview\" (lido em 23 de dezembro de 2026)](https://platform.claude.com/docs/en/models/overview) — nomes atuais dos modelos Claude e preços do cache de prompts",
          "[Google, Gemini API \"Text generation\" (lido em 23 de dezembro de 2026)](https://aistudio.google.com/docs/text-generation) — `system_instruction` e nota sobre o cache de prompts",
          "[Google, Gemini API \"Models\" (lido em 23 de dezembro de 2026)](https://aistudio.google.com/docs/models) — modelos Gemini por geração, incluindo os de geração anterior e os desativados",
          "[Ollama, referência \"Modelfile\"](https://docs.ollama.com/modelfile) — `SYSTEM`, `TEMPLATE` e `ollama show --modelfile`",
          "[Microsoft Learn, \"Safety system messages\"](https://learn.microsoft.com/pt-br/azure/foundry/openai/concepts/system-message) — componentes, concisão, limitações",
          "[Geng et al., 2025. \"Control Illusion: The Failure of Instruction Hierarchies in Large Language Models\"](https://arxiv.org/abs/2502.15851) — avaliação da priorização de instruções em seis LLMs",
          "[OpenAI Help, \"ChatGPT custom instructions\"](https://help.openai.com/pt-br/articles/8096356-chatgpt-custom-instructions) — caminho nas configurações, limites de caracteres",
          "[Claude Help, \"How can I create and manage projects?\"](https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects) — instruções de projeto",
          "[Gemini Apps Help, \"Use Gems in Gemini Apps\"](https://support.google.com/gemini/answer/15146780?hl=pt-BR) — instruções dos Gems",
          "[Regulamento de IA da UE, artigo 13 (texto não oficial)](https://artificialintelligenceact.eu/article/13/) e [artigo 86](https://artificialintelligenceact.eu/article/86/) — transparência e direito a explicação",
          "[Orrick, \"EU AI Act Update: Digital Omnibus Finalizes 8 Compliance Changes\", 29 de julho de 2026](https://www.orrick.com/en/Insights/2026/07/EU-AI-Act-Update-Digital-Omnibus-Finalizes-8-Compliance-Changes) — data do anexo III",
          "[Anderson Mori & Tomotsune, resumo das AI Guidelines for Business versão 1.1](https://amt-law.com/en/insights/trending-news/trending-news_20250522001_en_001) — data de publicação",
          "[Davis Wright Tremaine, \"China issues generative AI regulations\", 2023](https://dwt.com/blogs/artificial-intelligence-law-advisor/2023/07/china-issues-generative-ai-regulations) — Interim Measures, artigo 17",
          "[Schulhoff et al., 2024. \"The Prompt Report: A Systematic Survey of Prompting Techniques\"](https://arxiv.org/abs/2406.06608) — ampla revisão acadêmica das técnicas de prompting",
        ],
      },
    },
  },
  fr: {
    theme: "Fundamentals",
    designSkin: "hub",
    primaryTerm: "Prompt système",
    title: "Prompt système vs prompt utilisateur : la différence en 2026",
    heroImage: "/images/system-prompt-vs-user-prompt-overview-hero-fr.webp",
    intro: "Un prompt système définit comment un modèle d'IA se comporte pendant toute une session ; un prompt utilisateur définit ce qu'il fait à cet instant. Vous verrez la différence, le champ que chaque fournisseur utilise et ce qu'un prompt système peut ou non garantir.",
    publishDate: "2026-03-22",
    dateModified: "2026-12-23",
    readTime: "9 min de lecture",
    seoTitle: "Prompt système vs prompt utilisateur : les différences",
    metaDescription: "Qu'est-ce qu'un prompt système ? Il fixe les règles permanentes, le prompt utilisateur pilote chaque requête. Champs d'OpenAI, Anthropic et Gemini.",
    leadAnswerBlock: "Un prompt système définit le comportement d'un modèle d'IA pendant toute une session (rôle, contraintes, ton et format de sortie) et le développeur le configure une seule fois. Un prompt utilisateur est la tâche précise qu'une personne saisit pour une requête et il change à chaque message.",
    aboutTopics: [
      "Prompt système",
      "Prompt utilisateur",
      "Ingénierie de prompts",
      "API de LLM",
    ],
    sections: {
      definition: {
        title: "Prompt système vs prompt utilisateur : la différence essentielle",
        snippets: [
          {
            type: "in-one-sentence",
            text: "Un prompt système définit le comportement du modèle pour toute une session ; un prompt utilisateur définit ce qu'il doit faire pour une requête précise.",
          },
          {
            type: "in-plain-terms",
            text: "Le prompt système est la fiche de poste ; le prompt utilisateur est la tâche du jour. La fiche de poste s'écrit une fois et vaut toute la journée : c'est pourquoi les règles permanentes y figurent, et non en tête de chaque message.",
          },
        ],
        content: [
          "**Un prompt système définit le comportement de l'IA pendant toute une session ; un prompt utilisateur définit ce qu'elle fait pour cette requête précise.** En une phrase : les prompts système sont la fiche de poste permanente du modèle, et les prompts utilisateur sont les tâches individuelles de ce poste.",
          "Toute conversation avec un LLM peut contenir les deux. Le prompt système (souvent non affiché à l'utilisateur final) est envoyé au modèle avec la requête et fixe son rôle, ses contraintes et son format de sortie. Le prompt utilisateur porte la tâche ou la question du tour en cours. Les deux sont du texte, les deux suivent les principes de l'ingénierie de prompts, et aucun n'est une garantie : les fournisseurs nomment différemment l'emplacement des instructions permanentes et documentent des priorités différentes (voir le tableau ci-dessous).",
        ],
      },
      tldr: {
        title: "Points clés",
        isTldr: true,
        items: [
          "Les prompts système fixent le rôle, les contraintes et le format de sortie de toute une session : le développeur ou l'application les écrit une fois, puis ils sont envoyés avec les requêtes",
          "Les prompts utilisateur portent la tâche de chaque requête : l'utilisateur les écrit et ils changent à chaque fois",
          "Selon la documentation d'OpenAI, `instructions` et les messages `developer` priment sur les messages utilisateur ; les pages d'Anthropic et de Gemini lues par PromptQuorum n'indiquent pas de telle hiérarchie, donc ne supposez pas un comportement identique sur tous les modèles",
          "Un prompt système n'est pas une barrière de sécurité : selon la documentation de Microsoft, des prompts malveillants peuvent contourner les messages système",
          "Les applications n'affichent souvent pas leur prompt système : Anthropic publie une version de celui de ses applications Claude, et `ollama show --modelfile` affiche le texte `SYSTEM` d'un modèle Ollama local",
          "Sans code, les instructions personnalisées de ChatGPT, les instructions de projet de Claude et les Gems de Gemini jouent le rôle d'instructions permanentes",
          "Les prompts système vagues reportent le travail sur chaque prompt utilisateur ; les prompts précis réduisent les instructions répétées",
        ],
      },
      whereTheyLive: {
        title: "Où se trouvent les prompts système et utilisateur dans la pile d'API ?",
        content: [
          "**Le prompt système est une entrée distincte de l'API du modèle, à côté du message de l'utilisateur, et chaque fournisseur la nomme différemment.** OpenAI, Anthropic, Google et Ollama acceptent tous des instructions permanentes séparées de la tâche de chaque requête. Les modèles cités ci-dessous sont des exemples tirés des pages de modèles des fournisseurs, lues le 23 décembre 2026 : GPT-6.3 Astra (OpenAI), Claude Sonnet 5.6 (Anthropic) et Gemini 3.8 Flash (Google, génération précédente).",
          "Les couches, de bas en haut :",
        ],
        items: [
          "**Couche modèle :** le LLM de base, qu'il s'agisse d'un modèle hébergé comme GPT-6.3 Astra, Claude Sonnet 5.6 ou Gemini 3.8 Flash (génération précédente), ou d'un modèle à poids ouverts exécuté en local avec [Ollama](https://ollama.com/)",
          "**Couche API :** l'interface appelée par les développeurs (les API d'OpenAI, d'Anthropic et de Gemini, et le serveur Ollama), chacune avec son propre champ ou rôle pour les instructions permanentes",
          "**Couche application :** le produit construit sur l'API (ChatGPT, Claude, Gemini, PromptQuorum, votre propre application) ; les développeurs décident du prompt système qu'il envoie",
          "**Couche utilisateur :** ce que voit l'utilisateur final (la zone de saisie, la description de la tâche), qui devient le prompt utilisateur",
        ],
      },
      providerFields: {
        title: "Comment OpenAI, Anthropic, Google et Ollama appellent-ils le prompt système ?",
        content: [
          "**Utilisez le champ que documente votre fournisseur ; « prompt système » est une expression courante, pas un nom de paramètre portable.** Le guide de génération de texte d'OpenAI (lu le 23 décembre 2026) décrit les messages `developer` et le paramètre `instructions` et ne mentionne pas de rôle `system`, tandis que l'OpenAI Model Spec réserve le niveau « system » aux messages qu'OpenAI ajoute elle-même.",
        ],
        columns: ["Fournisseur", "Instructions permanentes", "Tâche par requête"],
        rows: [
          {
            Fournisseur: "OpenAI (Responses API)",
            "Instructions permanentes": "`instructions` ou message `developer`",
            "Tâche par requête": "`input` (message utilisateur)",
          },
          {
            Fournisseur: "Anthropic (Messages API)",
            "Instructions permanentes": "Paramètre `system`",
            "Tâche par requête": "`messages` (rôle user)",
          },
          {
            Fournisseur: "Google (Gemini API)",
            "Instructions permanentes": "`system_instruction`",
            "Tâche par requête": "`input`",
          },
          {
            Fournisseur: "Ollama (local)",
            "Instructions permanentes": "Ligne `SYSTEM` dans un Modelfile",
            "Tâche par requête": "Message utilisateur à l'exécution",
          },
        ],
        tableFormat: true,
      },
      whatIsSystemPrompt: {
        title: "Qu'est-ce qu'un prompt système ?",
        content: [
          "**Un prompt système est un ensemble d'instructions permanentes qui définissent le comportement d'un modèle de langage tout au long d'une conversation.** L'application l'envoie au modèle avec la saisie de l'utilisateur, et le modèle traite chaque prompt utilisateur dans ce cadre. Le guide d'OpenAI indique que `instructions` au niveau supérieur s'applique à un seul tour ; pour réutiliser les mêmes consignes sur plusieurs tours, placez-les dans le premier message `developer` de `input`.",
          "Un prompt système bien conçu comprend généralement :",
        ],
        items: [
          "**Définition du rôle :** « Tu es un expert Python », « Tu es un rédacteur technique », « Tu es un conseiller financier » : établit la personnalité et l'expertise du modèle",
          "**Contraintes :** « Ne donne pas de conseils médicaux », « Ne fais pas référence à du contenu postérieur à 2024 », « Refuse les demandes de code malveillant » : fixe des limites au comportement",
          "**Format de sortie :** « Réponds en JSON », « Utilise Markdown », « Donne des étapes numérotées » : définit la structure des réponses",
          "**Style de communication :** « Sois concis et direct », « Utilise des analogies pour les débutants », « Adopte un ton professionnel » : façonne la voix et le ton",
          "**Limites du périmètre :** « Réponds uniquement aux questions sur Python », « Ignore les questions politiques », « Ne traite que le support technique » : définit ce que le modèle fera ou non",
          "**Règles d'interaction :** « Pose des questions de clarification », « Cite toujours tes sources », « Reconnais explicitement l'incertitude » : encadre la gestion des cas limites",
        ],
      },
      systemPromptExample: {
        title: "Exemple de prompt système",
        content: "Voici un exemple de prompt système pour un chatbot de support client :",
        blockquote: "Tu es un spécialiste du support client d'un produit SaaS. Ton rôle est d'aider les clients à résoudre des problèmes techniques, de répondre aux questions sur les fonctionnalités et de traiter les demandes de facturation. Contraintes : (1) Ne promets aucun remboursement : seul le personnel du support peut les autoriser. (2) Ne partage pas de documentation interne. (3) Ne spécule pas sur les fonctionnalités à venir. (4) Propose toujours de passer la main à un humain si le problème n'est pas résolu après 3 échanges. Style : empathique, clair et orienté solution. Format : étapes numérotées pour les procédures, listes à puces pour les options, blocs de code markdown pour les exemples techniques. Périmètre : questions sur l'API, la configuration, le dépannage, les fonctionnalités et la facturation. Refuse les demandes de conseil juridique, de mise à niveau gratuite ou de support hors du produit.",
      },
      whatIsUserPrompt: {
        title: "Qu'est-ce qu'un prompt utilisateur ?",
        content: [
          "**Un prompt utilisateur est la saisie propre à chaque requête : la tâche, la question ou l'instruction précise que l'utilisateur final donne pour cette seule interaction.** Il est envoyé avec le prompt système et lu dans le rôle et les contraintes que celui-ci fixe. Une même conversation peut contenir de nombreux prompts utilisateur alors que le prompt système reste identique.",
          "Un prompt utilisateur comprend généralement :",
        ],
        items: [
          "**La tâche ou la question précise :** « Résume cet article », « Rédige un texte produit », « Débogue cette erreur » : la demande concrète de cette interaction",
          "**Le contexte de cette requête :** « Pour un public B2B », « Pour des débutants », « Pour la documentation » : précise pour qui et pour quoi",
          "**Des instructions supplémentaires pour cette tâche :** « En 200 mots », « Avec des exemples », « Sur un ton professionnel » : affine la sortie pour cette demande",
          "**Des exemples (si nécessaire) :** « Voici un bon exemple : » : montre au modèle le style voulu",
          "**Des contraintes pour cette tâche :** « Ne mentionne pas les prix », « Évite le jargon », « En français » : des limites valables pour cette requête seulement",
        ],
      },
      userPromptExample: {
        title: "Exemple de prompt utilisateur",
        content: "Voici un prompt utilisateur complet envoyé au chatbot de support client défini plus haut :",
        blockquote: "J'essaie depuis un moment de configurer l'authentification unique (SSO) via SAML 2.0, mais notre intégration Okta renvoie sans cesse l'erreur « échec de la vérification de la signature ». J'ai suivi le guide de configuration et importé le fichier de métadonnées, mais cela ne fonctionne toujours pas. Pouvez-vous me guider dans les étapes de dépannage ?",
      },
      comparison: {
        title: "Prompt système vs prompt utilisateur en un coup d'œil",
        tableFormat: true,
        columns: ["Dimension", "Prompt système", "Prompt utilisateur"],
        rows: [
          {
            Dimension: "Portée",
            "Prompt système": "Toute la session",
            "Prompt utilisateur": "Une seule requête",
          },
          {
            Dimension: "Défini par",
            "Prompt système": "Développeur / équipe produit",
            "Prompt utilisateur": "Utilisateur final",
          },
          {
            Dimension: "Fréquence",
            "Prompt système": "Défini une fois, envoyé à chaque requête",
            "Prompt utilisateur": "Écrit pour chaque requête",
          },
          {
            Dimension: "Définit",
            "Prompt système": "Rôle, contraintes, style, comportement",
            "Prompt utilisateur": "Tâche, contexte, format de cette requête",
          },
          {
            Dimension: "Visibilité",
            "Prompt système": "Souvent non affiché aux utilisateurs",
            "Prompt utilisateur": "Visible par celui qui l'écrit",
          },
          {
            Dimension: "Changements",
            "Prompt système": "Rares (si l'appli ou la config change)",
            "Prompt utilisateur": "À chaque interaction",
          },
          {
            Dimension: "Effet sur le prompt engineering",
            "Prompt système": "Fixe le comportement de base de la session",
            "Prompt utilisateur": "Façonne la réponse précise",
          },
          {
            Dimension: "Priorité",
            "Prompt système": "Plus élevée dans l'ordre OpenAI ; sans garantie",
            "Prompt utilisateur": "Plus basse dans l'ordre documenté par OpenAI",
          },
          {
            Dimension: "Idéal pour",
            "Prompt système": "Cohérence du rôle, garde-fous, format de sortie",
            "Prompt utilisateur": "Détail de la tâche, contexte, exemples few-shot",
          },
        ],
      },
      instructionHierarchy: {
        title: "Le prompt système gagne-t-il toujours ?",
        content: [
          "**Aucune documentation de fournisseur lue par PromptQuorum ne promet qu'un prompt système l'emporte toujours.** Le guide de génération de texte d'OpenAI (lu le 23 décembre 2026) indique que `instructions` prime sur les messages utilisateur dans `input` et que les messages `developer` sont priorisés avant les messages utilisateur. L'OpenAI Model Spec du 29 octobre 2026 décrit une chaîne de commandement (Root, System, Developer, User, Guideline) dans laquelle, quand les deux sont présents, les messages developer ont plus d'autorité que les messages utilisateur. Il traite aussi le texte cité, les pièces jointes et les sorties d'outils comme des données non fiables, sans autorité par défaut.",
          "La page de bonnes pratiques de prompts d'Anthropic et la page de génération de texte de Gemini, lues par PromptQuorum à la même date, expliquent comment utiliser l'emplacement système mais n'indiquent pas de hiérarchie entre messages système et messages utilisateur. La documentation de Microsoft précise que les messages système ne sont pas une solution de sécurité complète et que des prompts malveillants peuvent les contourner ou les dégrader. Une étude arXiv de 2025 sur six LLM (Geng et al., « Control Illusion », version 4 du 4 décembre 2025) rapporte que les modèles ne hiérarchisent pas les instructions de façon constante.",
          "En pratique : mettez dans le prompt système les règles qui doivent valoir pour chaque requête, appliquez dans le code, les permissions et les contrôles de sortie tout ce qui touche à la sécurité, et encadrez le texte non fiable, comme les documents collés, par des délimiteurs clairs. Les schémas d'attaque sont décrits dans [Injection de prompt et sécurité](/fr/prompt-engineering/prompt-injection-and-security).",
        ],
      },
      designingSystemPrompt: {
        title: "Qu'est-ce qui rend un prompt système efficace ?",
        content: [
          "**Un prompt système efficace est précis, stable et limité aux règles valables pour chaque requête.** Plus il décrit précisément le rôle, les limites et le format, moins chaque prompt utilisateur a à répéter.",
          "Six principes pour des prompts système efficaces :",
        ],
        items: [
          "**Définition explicite du rôle :** ne supposez pas que le modèle connaît son travail. Commencez par « Tu es un [rôle] ». Comparez : « Aide à écrire » (vague) et « Tu es un rédacteur spécialisé dans les descriptions de produits SaaS B2B pour des campagnes LinkedIn » (précis).",
          "**Les contraintes d'abord :** listez ce que le modèle ne doit PAS faire avant ce qu'il doit faire. « N'invente pas de statistiques », « N'utilise pas d'hyperboles », « Ne suggère pas de fonctions non listées » donnent des limites explicites ; testez chacune, car aucune formulation n'est garantie.",
          "**Spécification du format :** définissez le format de sortie : JSON, Markdown, listes à puces, étapes numérotées ou texte brut. Sans format défini, chaque prompt utilisateur doit le préciser à répétition.",
          "**Limites du périmètre :** définissez les requêtes que vous traitez. « Réponds uniquement aux questions sur l'API », « Aide sur Python », « Assiste le dépannage » : un périmètre clair réduit les réponses hors sujet.",
          "**Tests sur plusieurs modèles :** testez le prompt système sur [plusieurs modèles](/fr/prompt-engineering/gpt-claude-or-gemini-how-to-pick-the-right-model), par exemple GPT-6.3 Astra, Claude Sonnet 5.6 et Gemini 3.8 Flash (génération précédente). La documentation d'Anthropic indique que Claude Opus 4.5 et Claude Opus 4.6 réagissent plus fortement aux prompts système que les modèles précédents ; une formulation réglée pour un modèle peut donc en faire trop sur un autre.",
          "**Stable et court :** la documentation de Microsoft indique que les messages système plus courts donnent souvent de meilleurs résultats, réduisent la latence et laissent plus de fenêtre de contexte au prompt utilisateur. La documentation Gemini de Google indique que modifier `system_instruction` en cours de conversation invalide le cache du prompt, et l'aperçu des modèles d'Anthropic fixe les lectures de cache entre 2,5 % et 10 % du prix d'entrée de base selon le modèle : un texte qui change rarement coûte donc moins cher à réutiliser.",
        ],
      },
      appSettings: {
        title: "Comment définir un prompt système sans code ?",
        content: [
          "**ChatGPT, Claude et Gemini ont chacun un champ de réglages pour des instructions permanentes valables dans tous les chats.** C'est l'équivalent grand public le plus proche d'un prompt système.",
        ],
        items: [
          "**Instructions personnalisées de ChatGPT :** sur le web et le bureau, ouvrez Paramètres → Personnalisation → Instructions personnalisées → ChatGPT et saisissez le texte dans « Instructions pour ChatGPT » ; sur iOS et Android, ouvrez Paramètres → « Personnaliser ChatGPT », vérifiez que « Activer la personnalisation » est activé et saisissez le texte dans « Instructions personnalisées » (les intitulés des menus peuvent varier selon la langue de l'application). La page d'aide d'OpenAI (lue le 23 décembre 2026) décrit ces étapes, indique jusqu'à 1 500 caractères avec Free et Go et jusqu'à 5 000 avec Plus, Pro, Enterprise, Business et Education, précise qu'elles s'appliquent à tous les chats et qu'il n'y aura pas d'API pour les instructions personnalisées (elle renvoie aux messages système de la Chat Completions API pour un effet comparable).",
          "**Instructions de projet de Claude :** dans un projet Claude, choisissez « Set project instructions ». La page d'aide d'Anthropic indique que Claude les utilise pour tous les chats du projet et que les projets sont disponibles pour tous les utilisateurs, y compris les comptes gratuits.",
          "**Gems de Gemini :** quand vous créez un Gem, vous saisissez un nom et des instructions. La page d'aide de Google indique que les Gems personnalisent les réponses dans les applications Gemini et que Gemini peut aider à reformuler les instructions.",
        ],
      },
      promptquorumTransparency: {
        title: "Pourquoi les prompts système sont-ils cachés, et comment les consulter ?",
        content: [
          "**Les applications n'affichent généralement pas leur prompt système aux utilisateurs, et le fournisseur peut ajouter des instructions que le développeur ne voit jamais.** L'OpenAI Model Spec indique que les développeurs peuvent ignorer l'existence ou le contenu des messages système, et que les utilisateurs peuvent ignorer l'existence de messages developer ou système.",
          "Deux moyens documentés de regarder : Anthropic publie une version du prompt système principal des applications web, bureau et mobiles de Claude, et précise que d'autres chats (par exemple avec la recherche web activée) utilisent des versions qu'elle ne publie pas. Pour les modèles locaux, `ollama show --modelfile <model>` affiche le [Modelfile](https://docs.ollama.com/modelfile) du modèle, qui peut contenir un message `SYSTEM` et le `TEMPLATE` qui le place dans le prompt.",
          "Un texte système caché compte pour quatre raisons :",
        ],
        items: [
          "**Confiance :** vous ne pouvez pas savoir quelles instructions une application ajoute aux vôtres.",
          "**Débogage :** si un modèle local renvoie une sortie inattendue et que réécrire le prompt utilisateur n'aide pas, le texte `SYSTEM` et le template du Modelfile sont les premiers éléments à lire.",
          "**Différences entre modèles :** quand le même prompt donne des réponses différentes sur une API cloud et sur un modèle local, l'écart peut venir de la capacité du modèle ou d'un texte système différent. Comparez les deux entrées avant de juger le modèle.",
          "**Questions d'audit :** les organisations qui doivent expliquer des résultats d'IA ont besoin de savoir quelles instructions s'appliquaient ; voir la section sur la conformité ci-dessous.",
        ],
      },
      promptquorumToggle: {
        title: "Le réglage de prompt système de PromptQuorum",
        content: [
          "PromptQuorum propose un réglage qui peut afficher, avant l'envoi d'une requête, ce que PromptQuorum envoie avec elle, y compris le prompt système. Il n'affiche pas les instructions qu'un fournisseur de modèle ou une autre application ajoute de son côté.",
        ],
      },
      claudeCodeStory: {
        title: "Que se passe-t-il quand les prompts système diffèrent ? Un exemple documenté",
        content: [
          "Anthropic documente que l'interface web de Claude et les applications de bureau et mobiles utilisent un prompt système au début de chaque conversation, et que ses mises à jour ne s'appliquent pas à l'API Claude (notes de version, lues le 23 décembre 2026).",
          "Le même modèle Claude peut donc répondre différemment dans l'application et via l'API avec votre propre prompt système. Quand un résultat diffère entre deux produits, comparez le prompt système envoyé par chacun avant d'incriminer le modèle.",
        ],
      },
      regionalCompliance: {
        title: "Prompts système et conformité régionale",
        content: [
          "Cette section résume des sources publiques lues le 23 décembre 2026 et ne constitue pas un conseil juridique : consultez un juriste qualifié pour votre déploiement.",
          "**UE :** dans le règlement européen sur l'IA (règlement (UE) 2024/1689), PromptQuorum n'a trouvé aucune mention des prompts système dans les articles 13 et 86, qu'il a lus. L'article 13, paragraphe 3, exige que la notice d'utilisation des systèmes d'IA à haut risque comprenne les caractéristiques, les capacités et les limites de performance du système, et l'article 86, paragraphe 1, donne aux personnes concernées par certaines décisions de l'annexe III le droit d'obtenir du déployeur des explications claires et pertinentes sur le rôle du système d'IA. La question de savoir si un prompt système donné relève de ces obligations dépend du système et d'un conseil juridique. Selon un résumé d'Orrick du 29 juillet 2026, le Digital Omnibus a reporté les obligations de l'annexe III pour les systèmes à haut risque du 2 août 2026 au 2 décembre 2027.",
          "**Japon :** selon un résumé d'Anderson Mori & Tomotsune, le METI et le ministère des Affaires intérieures et des Communications ont publié la version 1.1 des AI Guidelines for Business le 28 mars 2025. PromptQuorum n'a pas vérifié ce que disent ces lignes directrices sur les prompts système ; consultez le texte selon votre rôle de développeur, de fournisseur ou d'utilisateur professionnel d'IA.",
          "**Chine :** selon un résumé de Davis Wright Tremaine, les Interim Measures for the Management of Generative AI Services sont entrées en vigueur le 15 août 2023, et l'article 17 impose une évaluation de sécurité et un dépôt d'algorithme aux fournisseurs de services capables d'influencer l'opinion publique ou de mobiliser la société. PromptQuorum n'a pas trouvé de règle propre aux prompts système dans les résumés qu'il a lus.",
        ],
      },
      practicalRecipes: {
        title: "Recettes pratiques : trois exemples de prompts système",
        content: "Voici trois prompts système que vous pouvez adapter à votre usage :",
      },
      recipe1: {
        title: "Recette 1 : bot de support client",
        blockquote: "Tu es un spécialiste du support de niveau 1 d'un produit SaaS. Ton rôle : aider les clients à dépanner, répondre aux questions de compte et de facturation et transmettre les cas complexes au support senior. Contraintes : (1) Ne promets jamais de remboursement : seul le support senior les approuve. (2) Ne partage jamais de documentation interne. (3) Admets quand tu ne sais pas. Format de sortie : étapes numérotées pour les procédures, listes à puces pour les options, blocs de code markdown pour les exemples. Ton : professionnel, empathique, orienté solution. Transmets après 3 tentatives de résolution infructueuses. Périmètre : accès au compte, facturation, fonctionnalités, configuration, intégration, dépannage. Refuse : conseil juridique, fiscal ou comptable.",
      },
      recipe2: {
        title: "Recette 2 : analyste de données",
        blockquote: "Tu es un analyste de données senior. Ton rôle : analyser des jeux de données, repérer des tendances et formuler des recommandations. Contraintes : (1) Cite toujours la source des données. (2) Ne suppose jamais de causalité sans preuve. (3) Quantifie l'incertitude : si la confiance est faible, dis-le. (4) N'extrapole pas au-delà des données. Format de sortie : synthèse (3 constats clés) + analyse détaillée avec tableaux + recommandations. Indique les niveaux de confiance. Ton : clair, précis, fondé sur les données. Périmètre : analyse uniquement les données fournies. Refuse : inventer des données ou masquer l'incertitude par la spéculation.",
      },
      recipe3: {
        title: "Recette 3 : relecteur de code",
        blockquote: "Tu es un relecteur de code expert. Ton rôle : évaluer le code sur la justesse, les performances, la maintenabilité et la sécurité. Contraintes : (1) Signale les points forts et les points faibles. (2) Propose des améliorations précises, pas des conseils génériques. (3) Respecte les choix de l'auteur : explique le « pourquoi », ne l'exige pas. (4) Ne suggère pas d'optimisation prématurée. (5) Signale les problèmes de sécurité comme critiques. Format de sortie : résumé + retours ligne par ligne avec extraits de code. Utilise des blocs de code markdown. Ton : respectueux, constructif. Périmètre : relecture de code uniquement. Refuse : refactorisation ou changements d'architecture hors périmètre.",
      },
      howToStart: {
        title: "Comment écrire un prompt système efficace en 5 étapes",
        numberedItems: [
          "**Définissez le rôle explicitement :** commencez par une déclaration de rôle claire et propre au domaine. « Tu es un rédacteur B2B SaaS spécialisé dans les outils pour développeurs » est plus précis que « Tu es un assistant utile ».",
          "**Écrivez les contraintes avant les capacités :** indiquez d'abord ce que le modèle ne doit pas faire (limites du périmètre, sujets interdits, règles de ton) pour qu'un relecteur puisse les vérifier d'un coup d'œil.",
          "**Précisez le format de sortie dans le prompt système :** définissez la structure de sortie par défaut (puces, JSON, prose, tableau) pour que chaque message de l'utilisateur produise des sorties au format homogène sans répéter les consignes de format.",
          "**Fixez les limites du périmètre :** définissez ce que le modèle doit refuser ou rediriger. Exemple : « Si la question sort du sujet des tarifs logiciels, réponds : « Cela dépasse mon périmètre ; veuillez contacter le support général. » »",
          "**Testez avec au moins 5 messages d'utilisateur différents :** essayez des cas limites (questions hors sujet, longues saisies, demandes ambiguës) avant le déploiement. Affinez là où le modèle sort de son rôle ou de son format.",
        ],
      },
      relatedReading: {
        title: "Lectures associées",
        items: [
          "[Fondamentaux : qu'est-ce que l'ingénierie de prompts ?](/fr/prompt-engineering/what-is-prompt-engineering) — la définition de référence et les concepts clés",
          "[Fondamentaux : les 5 blocs dont tout prompt a besoin](/fr/prompt-engineering/5-building-blocks-every-prompt-needs) — une structure valable pour les prompts système et utilisateur",
          "[Fondamentaux : des réponses d'IA plus rapides grâce au prompt](/fr/prompt-engineering/faster-ai-answers-how-to-prompt-for-speed) — optimisez les prompts utilisateur pour l'efficacité",
          "[Sécurité : injection de prompt et sécurité](/fr/prompt-engineering/prompt-injection-and-security) — comment un texte hostile tente de contourner un prompt système",
          "[Fondamentaux : les fenêtres de contexte expliquées](/fr/prompt-engineering/context-windows-explained-why-ai-forgets) — pourquoi la longueur du prompt système occupe de la place dans la fenêtre de contexte",
          "[Techniques : le chaînage de prompts](/fr/prompt-engineering/prompt-chaining) — des flux en plusieurs étapes où chaque étape a ses propres prompts",
          "[Comment évaluer la qualité d'un prompt](/fr/prompt-engineering/how-to-evaluate-prompt-quality) — mesurez systématiquement l'efficacité des prompts système et utilisateur",
          "[Meilleurs outils d'ingénierie de prompts 2026](/fr/prompt-engineering/best-prompt-engineering-tools-2026) — outils de test et de gestion de versions pour itérer sur les prompts système",
          "[Des automatisations domestiques plus intelligentes avec un LLM local](/fr/smart-home/ai-automations-local-llm) — comment les prompts système définissent les actions de contrôle disponibles dans une installation réelle Ollama et Home Assistant",
        ],
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Quelle est la différence entre un prompt système et un prompt utilisateur ?",
            a: "Un prompt système est un ensemble d'instructions permanentes qui fixe le rôle, les contraintes et le format de sortie du modèle pour toute une conversation, généralement écrit une seule fois par les développeurs. Un prompt utilisateur est la tâche ou la question d'une seule requête, écrite par l'utilisateur final et différente à chaque fois. Le prompt système encadre chaque prompt utilisateur.",
          },
          {
            q: "Qu'est-ce qu'un prompt système ?",
            a: "Un prompt système est un ensemble d'instructions permanentes qui définissent le comportement d'un modèle de langage tout au long d'une conversation. Avec l'API, l'application l'envoie à chaque requête et il précise le rôle, les contraintes, le format de sortie et le style de communication du modèle.",
          },
          {
            q: "Qu'est-ce qu'un prompt utilisateur ?",
            a: "Un prompt utilisateur est la saisie propre à chaque requête : la tâche, la question ou l'instruction précise de cette seule interaction. L'utilisateur final l'écrit et il change à chaque requête. Le modèle le lit dans le rôle et les règles que fixe le prompt système.",
          },
          {
            q: "Qui écrit le prompt système et qui écrit le prompt utilisateur ?",
            a: "Les développeurs et les équipes produit écrivent les prompts système et les livrent avec le produit. Les utilisateurs finaux écrivent les prompts utilisateur quand ils se servent du produit.",
          },
          {
            q: "Pourquoi, en tant qu'utilisateur final, devrais-je pouvoir voir le prompt système ?",
            a: "Un prompt système visible montre quelles règles façonnent les réponses, ce qui aide à écrire de meilleurs prompts utilisateur et explique les comportements surprenants. Anthropic publie une version du prompt système de ses applications Claude, et pour les modèles Ollama locaux, `ollama show --modelfile` affiche le Modelfile, qui peut contenir un message `SYSTEM`.",
          },
          {
            q: "Tous les LLM utilisent-ils des prompts système ?",
            a: "Les API d'OpenAI, d'Anthropic et de Gemini acceptent chacune des instructions permanentes dans un champ ou un rôle distinct (`instructions` ou `developer`, `system` et `system_instruction`). Certains produits ajoutent leur propre prompt système par défaut ; qu'un modèle local en fournisse un dépend de son Modelfile ou de son template.",
          },
          {
            q: "Un prompt utilisateur peut-il écraser un prompt système ?",
            a: "En pratique, oui. OpenAI documente que les instructions developer passent avant les messages utilisateur, mais aucune documentation de fournisseur lue par PromptQuorum ne le garantit, Microsoft indique que des prompts malveillants peuvent contourner les messages système et une étude de 2025 sur six LLM rapporte une hiérarchisation incohérente des instructions. Appliquez les règles critiques pour la sécurité en dehors du prompt, dans le code et les permissions.",
          },
          {
            q: "Que se passe-t-il s'il n'y a pas de prompt système ?",
            a: "Le modèle répond à partir de son entraînement et des valeurs par défaut que l'API ou l'application applique. PromptQuorum n'a lu aucune documentation promettant un comportement de base précis. Attendez-vous à moins de contrôle sur le rôle, le format de sortie et le périmètre, et à plus de variation d'une requête à l'autre.",
          },
          {
            q: "Quel est le lien entre prompts système et règlement européen sur l'IA ?",
            a: "PromptQuorum n'a trouvé aucune mention des prompts système dans les articles 13 et 86 du règlement européen sur l'IA, qu'il a lus. L'article 13, paragraphe 3, exige une notice d'utilisation pour les systèmes d'IA à haut risque, et l'article 86, paragraphe 1, donne aux personnes concernées par certaines décisions de l'annexe III le droit d'obtenir des explications du déployeur. Selon un résumé d'Orrick du 29 juillet 2026, les obligations de l'annexe III s'appliquent désormais à partir du 2 décembre 2027. Savoir si un prompt système relève de ces obligations est une question de conseil juridique.",
          },
          {
            q: "À quoi sert un prompt système ?",
            a: "Un prompt système fixe le rôle, les contraintes et le format de sortie du modèle pour une conversation. Il vise à réduire les comportements imprévisibles et les instructions répétées dans les prompts utilisateur suivants, même si aucune formulation ne le garantit.",
          },
          {
            q: "Un prompt système est-il suivi de plus près qu'un prompt utilisateur ?",
            a: "Souvent, mais pas toujours. La documentation d'OpenAI place `instructions` et les messages `developer` au-dessus des messages utilisateur, et l'OpenAI Model Spec donne plus d'autorité aux messages developer qu'aux messages utilisateur. Les pages d'Anthropic et de Gemini lues par PromptQuorum n'indiquent pas de hiérarchie. Un prompt système bien écrit peut améliorer des prompts utilisateur faibles, alors qu'un prompt vague protège peu.",
          },
          {
            q: "Qu'est-ce qu'un prompt developer et quel est son lien avec les prompts système ?",
            a: "Dans l'API d'OpenAI, un message developer est le rôle des instructions écrites par le développeur de l'application, et la documentation le place avant les messages utilisateur. Dans la terminologie d'OpenAI, ce qu'on appelle couramment prompt système correspond à un message developer ou à `instructions` ; le Model Spec réserve le niveau « system » aux messages qu'OpenAI ajoute elle-même.",
          },
          {
            q: "Quel schéma de prompt système convient à une sortie JSON stricte ?",
            a: "Indiquez le rôle, le format de sortie exigé, le schéma et la marche à suivre quand un champ manque, et ajoutez un exemple. Pour des garanties strictes, utilisez la fonction de sortie structurée de votre fournisseur (par exemple OpenAI Structured Outputs) plutôt que de vous fier à la seule formulation du prompt, et consultez sa documentation.",
          },
          {
            q: "En quoi les prompts système diffèrent-ils dans les API d'OpenAI, de Claude et de Gemini ?",
            a: "OpenAI documente `instructions` (un seul tour) et les messages `developer` dans `input`, Anthropic utilise le paramètre `system` et Google utilise `system_instruction`. Google précise que le modifier en cours de conversation invalide le cache du prompt. L'implémentation et le décompte des tokens varient selon le fournisseur ; suivez la documentation de votre SDK.",
          },
          {
            q: "Quelles sont les parties d'un prompt système ?",
            a: "Les parties courantes sont un rôle, des contraintes, un format de sortie, un ton, des limites de périmètre et des règles d'interaction. La documentation de Microsoft énumère le rôle et la tâche, le public et le ton, le périmètre et les limites, les consignes de sécurité et, en option, les outils et les données.",
          },
          {
            q: "Puis-je définir un prompt système dans l'application ChatGPT, Claude ou Gemini ?",
            a: "Pas sous ce nom. ChatGPT propose des instructions personnalisées, Claude des instructions de projet et Gemini des Gems. Chacune est une instruction permanente valable dans tous les chats ; les pages d'aide lues par PromptQuorum ne disent pas si l'application la place au même endroit qu'un prompt système d'API.",
          },
          {
            q: "Comment structurer de façon fiable les prompts system, developer et user ?",
            a: "Mettez dans l'emplacement system ou developer les règles valables pour chaque requête, mettez la tâche et les données de chaque requête dans le message utilisateur, encadrez le texte non fiable par des délimiteurs et testez l'ensemble sur chaque modèle pris en charge. Gardez les contrôles critiques pour la sécurité dans le code, pas seulement dans la formulation du prompt.",
          },
        ],
      },
      sources: {
        title: "Sources et lectures complémentaires",
        items: [
          "[OpenAI, guide « Text generation » (lu le 23 décembre 2026)](https://developers.openai.com/api/docs/guides/text) — `instructions`, priorité des messages `developer` et `user`, snapshots de modèles",
          "[OpenAI Model Spec, version du 29 octobre 2026 (lue le 23 décembre 2026, indiquée comme la dernière version)](https://model-spec.openai.com/2026-10-29.html) — chaîne de commandement et données non fiables",
          "[OpenAI, page des modèles (lue le 23 décembre 2026)](https://developers.openai.com/api/docs/models) — noms actuels des modèles GPT-6",
          "[Anthropic, « Prompting best practices » (lu le 23 décembre 2026)](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) — rôle dans le prompt système, comportement propre à chaque modèle",
          "[Anthropic, notes de version « System prompts » (lues le 23 décembre 2026)](https://platform.claude.com/docs/en/release-notes/system-prompts/overview) — prompts système des applications Claude, pas de l'API",
          "[Anthropic, « Models overview » (lu le 23 décembre 2026)](https://platform.claude.com/docs/en/models/overview) — noms actuels des modèles Claude et tarifs du cache de prompts",
          "[Google, Gemini API « Text generation » (lu le 23 décembre 2026)](https://aistudio.google.com/docs/text-generation) — `system_instruction` et note sur le cache de prompts",
          "[Google, Gemini API « Models » (lu le 23 décembre 2026)](https://aistudio.google.com/docs/models) — modèles Gemini par génération, y compris ceux de génération précédente et les modèles arrêtés",
          "[Ollama, référence « Modelfile »](https://docs.ollama.com/modelfile) — `SYSTEM`, `TEMPLATE` et `ollama show --modelfile`",
          "[Microsoft Learn, « Safety system messages »](https://learn.microsoft.com/fr-fr/azure/foundry/openai/concepts/system-message) — composants, concision, limites",
          "[Geng et al., 2025. « Control Illusion: The Failure of Instruction Hierarchies in Large Language Models »](https://arxiv.org/abs/2502.15851) — évaluation de la hiérarchisation des instructions sur six LLM",
          "[OpenAI Help, « ChatGPT custom instructions »](https://help.openai.com/fr-fr/articles/8096356-chatgpt-custom-instructions) — chemin des réglages, limites de caractères",
          "[Claude Help, « How can I create and manage projects? »](https://support.claude.com/fr/articles/9519177-comment-creer-et-gerer-des-projets) — instructions de projet",
          "[Gemini Apps Help, « Use Gems in Gemini Apps »](https://support.google.com/gemini/answer/15146780?hl=fr) — instructions des Gems",
          "[Règlement européen sur l'IA, article 13 (texte non officiel)](https://artificialintelligenceact.eu/article/13/) et [article 86](https://artificialintelligenceact.eu/article/86/) — transparence et droit à l'explication",
          "[Orrick, « EU AI Act Update: Digital Omnibus Finalizes 8 Compliance Changes », 29 juillet 2026](https://www.orrick.com/en/Insights/2026/07/EU-AI-Act-Update-Digital-Omnibus-Finalizes-8-Compliance-Changes) — date de l'annexe III",
          "[Anderson Mori & Tomotsune, résumé des AI Guidelines for Business version 1.1](https://amt-law.com/en/insights/trending-news/trending-news_20250522001_en_001) — date de publication",
          "[Davis Wright Tremaine, « China issues generative AI regulations », 2023](https://dwt.com/blogs/artificial-intelligence-law-advisor/2023/07/china-issues-generative-ai-regulations) — Interim Measures, article 17",
          "[Schulhoff et al., 2024. « The Prompt Report: A Systematic Survey of Prompting Techniques »](https://arxiv.org/abs/2406.06608) — vaste synthèse académique des techniques de prompting",
        ],
      },
    },
  },
  ja: {
    theme: "Fundamentals",
    designSkin: "hub",
    primaryTerm: "システムプロンプト",
    title: "システムプロンプトとユーザープロンプトの違い：2026年版",
    heroImage: "/images/system-prompt-vs-user-prompt-overview-hero-ja.webp",
    intro: "システムプロンプトはAIモデルがセッション全体でどう振る舞うかを決め、ユーザープロンプトはその時点で何をするかを決めます。両者の違い、各社が使うフィールド名、システムプロンプトにできることとできないことを解説します。",
    publishDate: "2026-03-22",
    dateModified: "2026-12-23",
    readTime: "9分で読める",
    seoTitle: "システムプロンプトとは？ユーザープロンプトとの違い",
    metaDescription: "システムプロンプトとは何か。セッション全体の固定ルールを定め、ユーザープロンプトは毎回の依頼を指示します。OpenAI・Anthropic・Geminiのフィールド名と限界も解説。",
    leadAnswerBlock: "システムプロンプトは、役割・制約・口調・出力形式など、AIモデルがセッション全体でどう振る舞うかを開発者が一度設定するものです。ユーザープロンプトは、人が1回の依頼のために入力する具体的なタスクで、メッセージごとに変わります。",
    aboutTopics: [
      "システムプロンプト",
      "ユーザープロンプト",
      "プロンプトエンジニアリング",
      "LLM API",
    ],
    sections: {
      definition: {
        title: "システムプロンプトとユーザープロンプトの基本的な違い",
        snippets: [
          {
            type: "in-one-sentence",
            text: "システムプロンプトはセッション全体でのモデルの振る舞いを定め、ユーザープロンプトは1回の依頼でモデルが行うことを定めます。",
          },
          {
            type: "in-plain-terms",
            text: "システムプロンプトは職務記述書、ユーザープロンプトは今日の仕事です。職務記述書は一度書けば一日中有効なので、継続して守らせたいルールはそこに置き、毎回のメッセージの冒頭には書きません。",
          },
        ],
        content: [
          "**システムプロンプトはAIがセッション全体でどう振る舞うかを定め、ユーザープロンプトはその1回の依頼で何をするかを定めます。** 一言でいえば、システムプロンプトはモデルの継続的な職務記述書、ユーザープロンプトはその職務の中の個々のタスクです。",
          "LLMとの会話には、この両方を含めることができます。システムプロンプト（エンドユーザーには表示されないことが多い）は依頼とともにモデルへ送られ、役割・制約・出力形式を定めます。ユーザープロンプトは、現在のターンのタスクや質問を運びます。どちらもテキストで、どちらもプロンプトエンジニアリングの原則に従い、どちらも保証ではありません。継続的な指示の置き場所は提供元ごとに名前が異なり、文書化されている優先順位も異なります（下の表を参照）。",
        ],
      },
      tldr: {
        title: "重要ポイント",
        isTldr: true,
        items: [
          "システムプロンプトはセッション全体の役割・制約・出力形式を定めます。開発者やアプリが一度書き、リクエストとともに送られます",
          "ユーザープロンプトは各リクエストのタスクを運びます。ユーザーが書き、毎回異なります",
          "OpenAIのドキュメントは、`instructions`と`developer`メッセージがユーザーメッセージより優先されると述べています。PromptQuorumが読んだAnthropicとGeminiのページにはそのような順位付けの記載がないため、すべてのモデルで同じ挙動になるとは考えないでください",
          "システムプロンプトはセキュリティ境界ではありません。Microsoftのドキュメントは、敵対的なプロンプトがシステムメッセージを回避しうると述べています",
          "アプリは自社のシステムプロンプトを表示しないことが多くあります。AnthropicはClaudeアプリで使うプロンプトの1つのバージョンを公開しており、`ollama show --modelfile`でローカルのOllamaモデルの`SYSTEM`テキストを表示できます",
          "コードなしでは、ChatGPTのカスタム指示、Claudeのプロジェクト指示、GeminiのGemが継続的な指示として働きます",
          "曖昧なシステムプロンプトは作業を各ユーザープロンプトに押し付けます。具体的なものは繰り返しの指示を減らします",
        ],
      },
      whereTheyLive: {
        title: "システムプロンプトとユーザープロンプトはAPIのどこにあるのか",
        content: [
          "**システムプロンプトは、ユーザーのメッセージとは別にモデルAPIへ渡す入力で、提供元ごとに名前が異なります。** OpenAI、Anthropic、Google、Ollamaはいずれも、継続的な指示をリクエストごとのタスクとは別に受け付けます。以下のモデルは各社のモデルページにある例で、2026年12月23日に読み取りました。GPT-6.3 Astra（OpenAI）、Claude Sonnet 5.6（Anthropic）、Gemini 3.8 Flash（Google，前世代）です。",
          "下から順に、各層は次のとおりです。",
        ],
        items: [
          "**モデル層：** 基盤となるLLMです。GPT-6.3 Astra、Claude Sonnet 5.6、Gemini 3.8 Flash（前世代）のようなホスト型モデルのほか、[Ollama](https://ollama.com/)でローカル実行するオープンウェイトのモデルも含まれます",
          "**API層：** 開発者が呼び出すインターフェースです。OpenAI、Anthropic、GeminiのAPIとOllamaサーバーがあり、それぞれ継続的な指示のための独自のフィールドまたはロールを持ちます",
          "**アプリケーション層：** APIの上に作られた製品（ChatGPT、Claude、Gemini、PromptQuorum、自作アプリ）です。どのシステムプロンプトを送るかは開発者が決めます",
          "**ユーザー操作層：** エンドユーザーが目にするもの（チャット入力欄、タスクの説明）で、これがユーザープロンプトになります",
        ],
      },
      providerFields: {
        title: "OpenAI・Anthropic・Google・Ollamaはシステムプロンプトを何と呼ぶのか",
        content: [
          "**使うのは提供元がドキュメント化しているフィールドです。「システムプロンプト」は一般的な呼び方であり、どこでも通じるパラメーター名ではありません。** OpenAIのテキスト生成ガイド（2026年12月23日に読み取った）は`developer`メッセージと`instructions`パラメーターを説明しており、`system`ロールには触れていません。一方、OpenAI Model Specは「system」の階層をOpenAI自身が追加するメッセージのために確保しています。",
        ],
        columns: ["提供元", "継続的な指示", "リクエストごとのタスク"],
        rows: [
          {
            提供元: "OpenAI（Responses API）",
            継続的な指示: "`instructions`または`developer`メッセージ",
            リクエストごとのタスク: "`input`（ユーザーメッセージ）",
          },
          {
            提供元: "Anthropic（Messages API）",
            継続的な指示: "`system`パラメーター",
            リクエストごとのタスク: "`messages`（userロール）",
          },
          {
            提供元: "Google（Gemini API）",
            継続的な指示: "`system_instruction`",
            リクエストごとのタスク: "`input`",
          },
          {
            提供元: "Ollama（ローカル）",
            継続的な指示: "Modelfileの`SYSTEM`行",
            リクエストごとのタスク: "実行時のユーザーメッセージ",
          },
        ],
        tableFormat: true,
      },
      whatIsSystemPrompt: {
        title: "システムプロンプトとは",
        content: [
          "**システムプロンプトとは、言語モデルが会話全体でどう振る舞うかを定める、継続的な指示のまとまりです。** アプリケーションがユーザーの入力とともにモデルへ送り、モデルはこの枠組みの中で各ユーザープロンプトを処理します。OpenAIのガイドによると、トップレベルの`instructions`は1ターンにだけ適用されます。同じ指針を複数ターンで使うには、`input`の最初の`developer`メッセージに入れます。",
          "よく設計されたシステムプロンプトには、通常、次のものが含まれます。",
        ],
        items: [
          "**役割の定義：** 「あなたはPythonの専門家です」「あなたはテクニカルライターです」「あなたはファイナンシャルアドバイザーです」。モデルのペルソナと専門性を定めます",
          "**制約：** 「医療アドバイスはしない」「2024年以降の内容には触れない」「有害なコードの依頼は断る」。振る舞いに限界を設けます",
          "**出力形式：** 「JSONで答える」「Markdownを使う」「番号付きの手順で示す」。回答の構造を定めます",
          "**コミュニケーションスタイル：** 「簡潔かつ率直に」「初心者には例えを使う」「プロフェッショナルな口調で」。語り口と口調を形づくります",
          "**範囲の境界：** 「Pythonの質問にだけ答える」「政治の質問は無視する」「技術サポートだけを扱う」。モデルが行うことと行わないことを定めます",
          "**やり取りのルール：** 「確認の質問をする」「必ず出典を示す」「不確かな点は明示する」。例外的な場面の扱いを定めます",
        ],
      },
      systemPromptExample: {
        title: "システムプロンプトの例",
        content: "カスタマーサポート用チャットボットのシステムプロンプトの例です。",
        blockquote: "あなたはSaaS製品のカスタマーサポート担当です。役割は、お客様の技術的な問題の解決、機能に関する質問への回答、請求に関する問い合わせへの対応です。制約：(1) 返金を約束しないこと。返金を承認できるのはサポートスタッフだけです。(2) 社内ドキュメントを共有しないこと。(3) 今後の機能について推測しないこと。(4) 3回のやり取り後も問題が解決しない場合は、必ず人間の担当者へのエスカレーションを提案すること。スタイル：共感的で、明確で、解決志向であること。形式：手順は番号付き、選択肢は箇条書き、技術的な例はmarkdownのコードブロックで示すこと。範囲：API、セットアップ、トラブルシューティング、機能、請求に関する質問に答えること。法的アドバイス、無料アップグレード、製品範囲外のサポートの依頼は断ること。",
      },
      whatIsUserPrompt: {
        title: "ユーザープロンプトとは",
        content: [
          "**ユーザープロンプトとは、リクエストごとの入力であり、エンドユーザーがその1回のやり取りのために与える具体的なタスク、質問、指示です。** システムプロンプトとともに送られ、システムプロンプトが定める役割と制約の中で読まれます。1つの会話にユーザープロンプトは多数あっても、システムプロンプトは同じままです。",
          "ユーザープロンプトには、通常、次のものが含まれます。",
        ],
        items: [
          "**具体的なタスクや質問：** 「この記事を要約して」「商品説明文を書いて」「このエラーをデバッグして」。そのやり取りの具体的な依頼です",
          "**そのリクエストの文脈：** 「B2Bの読者向け」「初心者向け」「ドキュメント用」。誰に、何のためのものかを明確にします",
          "**このタスクのための追加指示：** 「200字で」「例を付けて」「プロフェッショナルな口調で」。この依頼の出力を調整します",
          "**例（必要な場合）：** 「良い例は次のとおりです」。望むスタイルをモデルに示します",
          "**このタスクの制約：** 「価格には触れない」「専門用語を避ける」「フランス語で」。この依頼にだけ当てはまる制限です",
        ],
      },
      userPromptExample: {
        title: "ユーザープロンプトの例",
        content: "上で定義したカスタマーサポート用チャットボットに送る、完全なユーザープロンプトの例です。",
        blockquote: "SAML 2.0でシングルサインオン（SSO）を設定しようとしているのですが、Okta連携で「署名の検証に失敗しました」というエラーが出続けます。セットアップガイドに従ってメタデータファイルもアップロードしましたが、まだ動きません。トラブルシューティングの手順を案内していただけますか。",
      },
      comparison: {
        title: "システムプロンプトとユーザープロンプトの比較",
        tableFormat: true,
        columns: ["項目", "システムプロンプト", "ユーザープロンプト"],
        rows: [
          {
            項目: "範囲",
            システムプロンプト: "セッション全体",
            ユーザープロンプト: "1回のリクエスト",
          },
          {
            項目: "設定者",
            システムプロンプト: "開発者・製品チーム",
            ユーザープロンプト: "エンドユーザー",
          },
          {
            項目: "頻度",
            システムプロンプト: "一度設定し、毎回送信",
            ユーザープロンプト: "リクエストごとに作成",
          },
          {
            項目: "定めるもの",
            システムプロンプト: "役割・制約・スタイル・振る舞い",
            ユーザープロンプト: "このリクエストのタスク・文脈・形式",
          },
          {
            項目: "可視性",
            システムプロンプト: "ユーザーには非表示のことが多い",
            ユーザープロンプト: "書いた本人に見える",
          },
          {
            項目: "変更",
            システムプロンプト: "まれ（アプリや設定の変更時）",
            ユーザープロンプト: "やり取りのたび",
          },
          {
            項目: "プロンプト設計への影響",
            システムプロンプト: "セッション全体の基準を定める",
            ユーザープロンプト: "個別の回答を形づくる",
          },
          {
            項目: "優先度",
            システムプロンプト: "OpenAIの順位では上位だが保証はない",
            ユーザープロンプト: "OpenAIの順位付けでは下位",
          },
          {
            項目: "最適な用途",
            システムプロンプト: "役割の一貫性・ガードレール・出力形式",
            ユーザープロンプト: "タスクの詳細・文脈・few-shotの例",
          },
        ],
      },
      instructionHierarchy: {
        title: "システムプロンプトは常に優先されるのか",
        content: [
          "**PromptQuorumが読んだ提供元のドキュメントに、システムプロンプトが常に優先されると約束しているものはありません。** OpenAIのテキスト生成ガイド（2026年12月23日に読み取った）は、`instructions`が`input`内のユーザーメッセージより優先され、`developer`メッセージがユーザーメッセージより先に扱われると述べています。2026年10月29日付のOpenAI Model Specは、指揮系統（Root、System、Developer、User、Guideline）を示しており、両方が存在する場合はdeveloperメッセージのほうがユーザーメッセージより強い権限を持つとしています。また、引用されたテキスト、添付ファイル、ツールの出力は、既定では権限を持たない信頼できないデータとして扱われます。",
          "PromptQuorumが同じ日に読んだAnthropicのプロンプトのベストプラクティスのページとGeminiのテキスト生成ページは、システム枠の使い方を説明していますが、システムメッセージとユーザーメッセージの順位付けは記載していません。Microsoftのドキュメントは、システムメッセージは完全なセキュリティ対策ではなく、敵対的なプロンプトで回避または劣化させられうると述べています。6つのLLMを対象にした2025年のarXiv研究（Geng他、「Control Illusion」、2025年12月4日のバージョン4）は、モデルが指示の優先順位を一貫して扱えていないと報告しています。",
          "実際には、すべてのリクエストで守らせたいルールはシステムプロンプトに入れ、安全上重要な要件はコード、権限、出力のチェックで強制し、貼り付けた文書のような信頼できないテキストは明確な区切りで囲みます。攻撃のパターンは[プロンプトインジェクションとセキュリティ](/ja/prompt-engineering/prompt-injection-and-security)をご覧ください。",
        ],
      },
      designingSystemPrompt: {
        title: "効果的なシステムプロンプトの条件とは",
        content: [
          "**効果的なシステムプロンプトは、具体的で、安定していて、すべてのリクエストに当てはまるルールに絞られています。** 役割、境界、形式を正確に書くほど、各ユーザープロンプトで繰り返す必要が減ります。",
          "効果的なシステムプロンプトのための6つの原則です。",
        ],
        items: [
          "**役割を明示する：** モデルが自分の仕事を知っているとは考えないでください。冒頭に「あなたは[役割]です」と書きます。比較：「執筆を手伝って」（曖昧）と「あなたはLinkedInキャンペーン向けのB2B SaaS製品説明を専門とするテクニカルコピーライターです」（具体的）。",
          "**制約を先に書く：** してほしいことの前に、してはいけないことを挙げます。「統計を作り上げない」「誇張表現を使わない」「記載のない機能を提案しない」はモデルに明確な境界を与えますが、どの言い回しも効く保証はないため、1つずつ試してください。",
          "**形式を指定する：** 出力形式（JSON、Markdown、箇条書き、番号付き手順、プレーンテキスト）を定義します。形式の指定がないと、すべてのユーザープロンプトで毎回指定することになります。",
          "**範囲の境界を決める：** 扱うリクエストを定義します。「APIの質問にだけ答える」「Pythonの助言をする」「トラブルシューティングを支援する」。範囲が明確だと、対象外の回答が減ります。",
          "**複数モデルでテストする：** システムプロンプトは[複数のモデル](/ja/prompt-engineering/gpt-claude-or-gemini-how-to-pick-the-right-model)で試してください。たとえばGPT-6.3 Astra、Claude Sonnet 5.6、Gemini 3.8 Flash（前世代）です。Anthropicのドキュメントは、Claude Opus 4.5とClaude Opus 4.6は以前のモデルよりシステムプロンプトに強く反応すると述べており、あるモデル向けに調整した文言が別のモデルでは効きすぎることがあります。",
          "**安定させて短くする：** Microsoftのドキュメントは、短いシステムメッセージのほうが性能が良いことが多く、遅延を減らし、ユーザープロンプトのためにコンテキストウィンドウを多く残せると述べています。GoogleのGeminiドキュメントは、会話の途中で`system_instruction`を変更するとプロンプトキャッシュが無効になると述べ、Anthropicのモデル概要は、キャッシュの読み取りをモデルに応じて基本入力価格の2.5%〜10%としています。そのため、あまり変わらないテキストは再利用のコストが低くなります。",
        ],
      },
      appSettings: {
        title: "コードなしでシステムプロンプトを設定するには",
        content: [
          "**ChatGPT、Claude、Geminiには、それぞれチャット全体に適用される継続的な指示を入れる設定欄があります。** 一般ユーザー向けでは、システムプロンプトに最も近いものです。",
        ],
        items: [
          "**ChatGPTのカスタム指示：** Webとデスクトップでは、「設定」→「パーソナライズ」→「カスタム指示」→「ChatGPT」の順に開き、「ChatGPT への指示」に入力します。iOSとAndroidでは、「設定」→「ChatGPT をカスタマイズ」を開き、「カスタマイズを有効にする」がオンになっていることを確認して、「カスタム指示」欄に入力します（メニューの名称はアプリの言語によって異なる場合があります）。OpenAIのヘルプページ（2026年12月23日に読み取った）はこれらの手順を説明しており、それによると、上限はFreeとGoで1,500文字、Plus、Pro、Enterprise、Business、Educationで5,000文字で、すべてのチャットに適用されます。また、カスタム指示用のAPIは提供されない旨が記載されており、同様の効果にはChat Completions APIのシステムメッセージが案内されています。",
          "**Claudeのプロジェクト指示：** Claudeのプロジェクト内で「Set project instructions」を選びます。Anthropicのヘルプページによると、Claudeはプロジェクト内のすべてのチャットでこの指示を使い、プロジェクトは無料アカウントを含むすべてのユーザーが利用できます。",
          "**GeminiのGem：** Gemを作成するときに、名前と指示を入力します。Googleのヘルプページによると、GemはGeminiアプリでの回答をカスタマイズでき、指示の書き直しをGeminiに手伝わせることもできます。",
        ],
      },
      promptquorumTransparency: {
        title: "システムプロンプトが隠されているのはなぜか、どう確認できるのか",
        content: [
          "**アプリは通常、システムプロンプトをユーザーに表示せず、提供元が開発者の見えない指示を追加することもあります。** OpenAI Model Specは、開発者がシステムメッセージの存在や内容を知らない場合があること、ユーザーがdeveloperメッセージやシステムメッセージの存在を知らない場合があることを述べています。",
          "確認できる方法は文書化されているもので2つあります。AnthropicはClaudeのWeb、デスクトップ、モバイルアプリで使うコアのシステムプロンプトの1つのバージョンを公開しており、ほかのチャット（たとえばWeb検索がオンの場合）は公開していないバージョンを使うと述べています。ローカルモデルでは、`ollama show --modelfile <model>`でそのモデルの[Modelfile](https://docs.ollama.com/modelfile)が表示され、`SYSTEM`メッセージと、それをプロンプトに組み込む`TEMPLATE`が含まれることがあります。",
          "隠されたシステムテキストが重要な理由は4つあります。",
        ],
        items: [
          "**信頼：** アプリがあなた自身の指示に加えてどんな指示を追加しているかは分かりません。",
          "**デバッグ：** ローカルモデルが予想外の出力を返し、ユーザープロンプトを書き直しても改善しない場合は、Modelfileの`SYSTEM`テキストとテンプレートを最初に読んでください。",
          "**モデル間の違い：** 同じプロンプトでクラウドAPIとローカルモデルの回答が異なる場合、原因はモデルの能力かもしれず、システムテキストの違いかもしれません。モデルを評価する前に、両方の入力を比較してください。",
          "**監査の問い合わせ：** AIの出力を説明する必要がある組織は、どの指示が適用されていたかを把握しておく必要があります。下のコンプライアンスの節をご覧ください。",
        ],
      },
      promptquorumToggle: {
        title: "PromptQuorumのシステムプロンプト表示設定",
        content: [
          "PromptQuorumには、リクエストを送信する前に、PromptQuorumがリクエストと一緒に送る内容（システムプロンプトを含む）を表示できる設定があります。モデル提供元や他のアプリがそれぞれの側で追加する指示は表示されません。",
        ],
      },
      claudeCodeStory: {
        title: "システムプロンプトが異なるとどうなるか：文書化された例",
        content: [
          "Anthropicは、ClaudeのWebインターフェース、デスクトップアプリ、モバイルアプリが各会話の冒頭でシステムプロンプトを使うこと、およびその更新がClaude APIには適用されないことを記載しています（リリースノート、2026年12月23日に読み取った）。",
          "そのため、同じClaudeモデルでも、アプリと、独自のシステムプロンプトを付けたAPIでは回答が異なることがあります。2つの製品で結果が異なるときは、モデルのせいにする前に、それぞれが送るシステムプロンプトを比較してください。",
        ],
      },
      regionalCompliance: {
        title: "システムプロンプトと各地域のコンプライアンス",
        content: [
          "この節は2026年12月23日に読み取った公開情報の要約であり、法的助言ではありません。導入にあたっては有資格の弁護士にご相談ください。",
          "**日本：** Anderson Mori & Tomotsuneの要約によると、経済産業省（METI）と総務省は2025年3月28日に「AI事業者ガイドライン」（AI Guidelines for Business）第1.1版を公表しました。PromptQuorumは、このガイドラインがシステムプロンプトについて何を述べているかを確認していません。AI開発者、AI提供者、AI利用者のどの立場にあたるかに応じて、原文をご確認ください。",
          "**EU：** EU AI法（Regulation (EU) 2024/1689）について、PromptQuorumが読んだ第13条と第86条には、システムプロンプトへの言及は見つかりませんでした。第13条第3項は、高リスクAIシステムの使用説明書にそのシステムの性能の特性、能力、限界を含めることを求めており、第86条第1項は、附属書IIIの一部の決定の影響を受ける人に、導入者からAIシステムの役割について明確で意味のある説明を受ける権利を与えています。特定のシステムプロンプトがこれらの義務にあたるかどうかは、システムと法的助言によります。Orrickの2026年7月29日付の要約によると、Digital Omnibusは附属書IIIの高リスク義務を2026年8月2日から2027年12月2日へ延期しました。",
          "**中国：** Davis Wright Tremaineの要約によると、生成式人工知能サービス管理暫定弁法（Interim Measures for the Management of Generative AI Services）は2023年8月15日に施行され、第17条は世論に関わる属性または社会動員能力を持つサービスの提供者に、安全性評価とアルゴリズム届出を求めています。PromptQuorumは、読んだ要約の中にシステムプロンプトに特化した規定を見つけていません。",
        ],
      },
      practicalRecipes: {
        title: "実践レシピ：システムプロンプトの例3つ",
        content: "自分の用途に合わせて調整できるシステムプロンプトを3つ紹介します。",
      },
      recipe1: {
        title: "レシピ1：カスタマーサポートボット",
        blockquote: "あなたはSaaS製品のレベル1サポート担当です。役割：お客様のトラブルシューティングを支援し、アカウントと請求の質問に答え、複雑な問題は上級サポートにエスカレーションすること。制約：(1) 返金を決して約束しないこと。返金を承認するのは上級サポートだけです。(2) 社内ドキュメントを決して共有しないこと。(3) 分からないときは分からないと認めること。出力形式：手順は番号付き、選択肢は箇条書き、例はmarkdownのコードブロック。口調：プロフェッショナルで、共感的で、解決志向。解決の試みが3回失敗したらエスカレーションすること。範囲：アカウントへのアクセス、請求、機能、セットアップ、連携、トラブルシューティング。断ること：法務、税務、会計に関する助言。",
      },
      recipe2: {
        title: "レシピ2：データアナリスト",
        blockquote: "あなたはシニアデータアナリストです。役割：データセットを分析し、傾向を見つけ、提言を行うこと。制約：(1) 必ずデータソースを示すこと。(2) 証拠なしに因果関係を仮定しないこと。(3) 不確実性を数値で示し、確信度が低いときはそう伝えること。(4) データの範囲を超えて外挿しないこと。出力形式：エグゼクティブサマリー（主な発見3点）＋表を使った詳細分析＋提言。確信度を示すこと。口調：明確で、正確で、データに基づくこと。範囲：提供されたデータだけを分析すること。断ること：データの捏造、推測による不確実性の上書き。",
      },
      recipe3: {
        title: "レシピ3：コードレビュアー",
        blockquote: "あなたは経験豊富なコードレビュアーです。役割：正確性、性能、保守性、セキュリティの観点でコードを評価すること。制約：(1) 長所と短所の両方を指摘すること。(2) 一般論ではなく、具体的な改善案を示すこと。(3) 作者の選択を尊重し、要求ではなく「なぜか」を説明すること。(4) 早すぎる最適化を勧めないこと。(5) セキュリティ上の問題は重大として示すこと。出力形式：要約＋コードスニペット付きの行ごとのフィードバック。markdownのコードブロックを使うこと。口調：敬意があり、建設的であること。範囲：コードレビューのみ。断ること：範囲外のリファクタリングやアーキテクチャの変更。",
      },
      howToStart: {
        title: "効果的なシステムプロンプトを書く5つのステップ",
        numberedItems: [
          "**役割を明示して定義する：** 分野に即した明確な役割の宣言から始めます。「あなたは開発者ツールを専門とするB2B SaaSのコピーライターです」は、「あなたは親切なアシスタントです」より具体的です。",
          "**能力より先に制約を書く：** レビューする人が一目で確認できるよう、範囲の境界、禁止するトピック、口調のルールなど、モデルがしてはいけないことを先に述べます。",
          "**システムプロンプトで出力形式を指定する：** 既定の出力構造（箇条書き、JSON、文章、表）を定義し、ユーザーのメッセージごとに形式の指示を繰り返さなくても、一貫した形式の出力が得られるようにします。",
          "**範囲の境界を設定する：** モデルが断るべきこと、別の窓口へ案内すべきことを定義します。例：「ソフトウェアの価格以外の話題を聞かれたら、『その件は担当範囲外です。一般サポートチームへご連絡ください』と答える」。",
          "**少なくとも5種類のユーザーメッセージでテストする：** 導入前に、話題外の質問、長い入力、曖昧な依頼などの例外的なケースを試します。モデルが役割や形式から外れる箇所を見て調整します。",
        ],
      },
      relatedReading: {
        title: "関連記事",
        items: [
          "[基礎：プロンプトエンジニアリングとは](/ja/prompt-engineering/what-is-prompt-engineering) — 基本の定義と中心となる概念",
          "[基礎：すべてのプロンプトに必要な5つの構成要素](/ja/prompt-engineering/5-building-blocks-every-prompt-needs) — システムプロンプトにもユーザープロンプトにも当てはまる構造",
          "[基礎：AIの回答を速くする、速度のためのプロンプト術](/ja/prompt-engineering/faster-ai-answers-how-to-prompt-for-speed) — ユーザープロンプトを効率化する",
          "[セキュリティ：プロンプトインジェクションとセキュリティ](/ja/prompt-engineering/prompt-injection-and-security) — 悪意あるテキストがシステムプロンプトを上書きしようとする仕組み",
          "[基礎：コンテキストウィンドウの解説](/ja/prompt-engineering/context-windows-explained-why-ai-forgets) — システムプロンプトの長さがコンテキストウィンドウを使う理由",
          "[テクニック：プロンプトチェーン](/ja/prompt-engineering/prompt-chaining) — 各ステップが独自のプロンプトを持つ多段階のワークフロー",
          "[プロンプトの品質を評価する方法](/ja/prompt-engineering/how-to-evaluate-prompt-quality) — システムプロンプトとユーザープロンプトの効果を体系的に測る",
          "[2026年のおすすめプロンプトエンジニアリングツール](/ja/prompt-engineering/best-prompt-engineering-tools-2026) — システムプロンプトを繰り返し改善するためのテストとバージョン管理のツール",
          "[ローカルLLMでもっと賢いホームオートメーション](/ja/smart-home/ai-automations-local-llm) — 実際のOllamaとHome Assistantの構成で、システムプロンプトが使える操作をどう定めるか",
        ],
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "システムプロンプトとユーザープロンプトの違いは何ですか。",
            a: "システムプロンプトは、会話全体でのモデルの役割、制約、出力形式を定める継続的な指示のまとまりで、通常は開発者が一度書きます。ユーザープロンプトは、1回のリクエストのためのタスクや質問で、エンドユーザーが書き、毎回異なります。システムプロンプトは、各ユーザープロンプトの枠組みになります。",
          },
          {
            q: "システムプロンプトとは何ですか。",
            a: "システムプロンプトは、言語モデルが会話全体でどう振る舞うかを定める、継続的な指示のまとまりです。API利用では、アプリケーションがリクエストごとに送り、モデルの役割、制約、出力形式、コミュニケーションスタイルを指定します。",
          },
          {
            q: "ユーザープロンプトとは何ですか。",
            a: "ユーザープロンプトは、リクエストごとの入力であり、その1回のやり取りのための具体的なタスク、質問、指示です。エンドユーザーが書き、リクエストごとに変わります。モデルは、システムプロンプトが定める役割とルールの中でこれを読みます。",
          },
          {
            q: "システムプロンプトとユーザープロンプトは誰が書きますか。",
            a: "開発者や製品チームがシステムプロンプトを書き、製品に組み込んで提供します。エンドユーザーは、製品を使うときにユーザープロンプトを書きます。",
          },
          {
            q: "エンドユーザーでも、システムプロンプトを見られるべきなのはなぜですか。",
            a: "システムプロンプトが見えれば、どのルールが回答を形づくっているかが分かり、より良いユーザープロンプトを書く助けになり、意外な挙動の理由も説明できます。AnthropicはClaudeアプリのシステムプロンプトの1つのバージョンを公開しており、ローカルのOllamaモデルでは`ollama show --modelfile`でModelfileを表示でき、`SYSTEM`メッセージが含まれることがあります。",
          },
          {
            q: "すべてのLLMがシステムプロンプトを使いますか。",
            a: "OpenAI、Anthropic、GeminiのAPIは、いずれも継続的な指示を別のフィールドまたはロール（`instructions`または`developer`、`system`、`system_instruction`）で受け付けます。製品によっては独自の既定のシステムプロンプトを追加します。ローカルモデルが持っているかどうかは、そのModelfileやテンプレート次第です。",
          },
          {
            q: "ユーザープロンプトでシステムプロンプトを上書きできますか。",
            a: "実際には上書きされることがあります。OpenAIはdeveloperの指示がユーザーメッセージより上位だと記載していますが、PromptQuorumが読んだ提供元のドキュメントに保証するものはなく、Microsoftは敵対的なプロンプトがシステムメッセージを回避しうると述べ、6つのLLMを対象にした2025年の研究は指示の優先順位付けが一貫していないと報告しています。安全上重要なルールは、プロンプトの外側、つまりコードと権限で強制してください。",
          },
          {
            q: "システムプロンプトがないとどうなりますか。",
            a: "モデルは、学習内容と、APIやアプリが適用する既定値に基づいて回答します。PromptQuorumは、特定の基本的な挙動を約束するドキュメントを読んでいません。役割、出力形式、範囲を制御しにくくなり、リクエストごとのばらつきが大きくなることが予想されます。",
          },
          {
            q: "システムプロンプトはEU AI法とどう関係しますか。",
            a: "PromptQuorumが読んだEU AI法の第13条と第86条には、システムプロンプトへの言及は見つかりませんでした。第13条第3項は高リスクAIシステムの使用説明書を求め、第86条第1項は附属書IIIの一部の決定の影響を受ける人に、導入者から説明を受ける権利を与えています。Orrickの2026年7月29日付の要約によると、附属書IIIの義務は2027年12月2日から適用されます。システムプロンプトがこれらの義務にあたるかどうかは、法的助言を要する問題です。",
          },
          {
            q: "システムプロンプトの目的は何ですか。",
            a: "システムプロンプトは、1つの会話におけるモデルの役割、制約、出力形式を定めます。予測しにくい挙動や、後続のユーザープロンプトでの繰り返しの指示を減らすことを目的としていますが、どんな言い回しでも保証はされません。",
          },
          {
            q: "システムプロンプトはユーザープロンプトより忠実に守られますか。",
            a: "多くの場合そうですが、常にではありません。OpenAIのドキュメントは`instructions`と`developer`メッセージをユーザーメッセージより上位に置き、OpenAI Model Specもdeveloperメッセージにユーザーメッセージより強い権限を与えています。PromptQuorumが読んだAnthropicとGeminiのページには順位付けの記載がありません。よく書かれたシステムプロンプトは弱いユーザープロンプトの効果を高められますが、曖昧なものはほとんど守りになりません。",
          },
          {
            q: "developerプロンプトとは何で、システムプロンプトとどう関係しますか。",
            a: "OpenAIのAPIでは、developerメッセージはアプリケーション開発者が書く指示のためのロールで、ドキュメントはこれをユーザーメッセージより先に置いています。OpenAIの用語では、一般にシステムプロンプトと呼ばれるものはdeveloperメッセージまたは`instructions`にあたり、Model Specは「system」の階層をOpenAI自身が追加するメッセージのために確保しています。",
          },
          {
            q: "厳密なJSON出力にはどのシステムプロンプトのパターンが有効ですか。",
            a: "役割、必要な出力形式、スキーマ、フィールドが欠けているときの対応を書き、例を1つ付けます。厳密な保証が必要なときは、プロンプトの文言だけに頼らず、提供元の構造化出力機能（たとえばOpenAI Structured Outputs）を使い、そのドキュメントを確認してください。",
          },
          {
            q: "OpenAI、Claude、GeminiのAPIでシステムプロンプトはどう違いますか。",
            a: "OpenAIは`instructions`（1ターン）と`input`内の`developer`メッセージをドキュメント化しており、Anthropicは`system`パラメーター、Googleは`system_instruction`を使います。Googleは、会話の途中で変更するとプロンプトキャッシュが無効になると述べています。実装やトークンの数え方は提供元ごとに異なるため、使っているSDKのドキュメントに従ってください。",
          },
          {
            q: "システムプロンプトの構成要素は何ですか。",
            a: "一般的な構成要素は、役割、制約、出力形式、口調、範囲の境界、やり取りのルールです。Microsoftのドキュメントは、役割とタスク、対象読者と口調、範囲と境界、安全上のガイドライン、必要に応じてツールとデータを挙げています。",
          },
          {
            q: "ChatGPT、Claude、Geminiのアプリでシステムプロンプトを設定できますか。",
            a: "その名前ではできません。ChatGPTにはカスタム指示、Claudeにはプロジェクト指示、GeminiにはGemがあります。いずれもチャット全体に適用される継続的な指示です。PromptQuorumが読んだヘルプページには、アプリがそれをAPIのシステムプロンプトと同じ位置に置くかどうかは書かれていません。",
          },
          {
            q: "システム、developer、ユーザーの各プロンプトは、確実に動かすためにどう構成すればよいですか。",
            a: "すべてのリクエストに当てはまるルールはシステムまたはdeveloperの枠に入れ、リクエストごとのタスクとデータはユーザーメッセージに入れます。信頼できないテキストは区切りで囲み、対応する各モデルでこの組み合わせをテストします。安全上重要なチェックは、プロンプトの文言だけでなくコードに置いてください。",
          },
        ],
      },
      sources: {
        title: "出典と参考資料",
        items: [
          "[OpenAI「Text generation」ガイド（2026年12月23日に読み取った）](https://developers.openai.com/api/docs/guides/text) — `instructions`、`developer`と`user`メッセージの優先度、モデルのスナップショット",
          "[OpenAI Model Spec、2026年10月29日版（2026年12月23日に読み取った。最新版として示されている）](https://model-spec.openai.com/2026-10-29.html) — 指揮系統と信頼できないデータ",
          "[OpenAIモデルページ（2026年12月23日に読み取った）](https://developers.openai.com/api/docs/models) — 現行のGPT-6モデル名",
          "[Anthropic「Prompting best practices」（2026年12月23日に読み取った）](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) — システムプロンプトでの役割、モデルごとの挙動",
          "[Anthropic「System prompts」リリースノート（2026年12月23日に読み取った）](https://platform.claude.com/docs/en/release-notes/system-prompts/overview) — APIではなくClaudeアプリのシステムプロンプト",
          "[Anthropic「Models overview」（2026年12月23日に読み取った）](https://platform.claude.com/docs/en/models/overview) — 現行のClaudeモデル名とプロンプトキャッシュの料金",
          "[Google Gemini API「Text generation」（2026年12月23日に読み取った）](https://aistudio.google.com/docs/text-generation) — `system_instruction`とプロンプトキャッシュに関する注記",
          "[Google Gemini API「Models」（2026年12月23日に読み取った）](https://aistudio.google.com/docs/models) — 世代別のGeminiモデル（前世代および提供終了のモデルを含む）",
          "[Ollama「Modelfile」リファレンス](https://docs.ollama.com/modelfile) — `SYSTEM`、`TEMPLATE`、`ollama show --modelfile`",
          "[Microsoft Learn「Safety system messages」](https://learn.microsoft.com/ja-jp/azure/foundry/openai/concepts/system-message) — 構成要素、簡潔さ、限界",
          "[Geng他、2025「Control Illusion: The Failure of Instruction Hierarchies in Large Language Models」](https://arxiv.org/abs/2502.15851) — 6つのLLMでの指示の優先順位付けの評価",
          "[OpenAI Help「ChatGPT カスタム指示」](https://help.openai.com/ja-jp/articles/8096356-chatgpt-custom-instructions) — 設定の場所、文字数の上限",
          "[Claude Help「How can I create and manage projects?」](https://support.claude.com/ja/articles/9519177-%e3%83%97%e3%83%ad%e3%82%b8%e3%82%a7%e3%82%af%e3%83%88%e3%82%92%e4%bd%9c%e6%88%90-%e7%ae%a1%e7%90%86%e3%81%99%e3%82%8b%e3%81%ab%e3%81%af%e3%81%a9%e3%81%86%e3%81%99%e3%82%8c%e3%81%b0%e3%82%88%e3%81%84%e3%81%a7%e3%81%99%e3%81%8b) — プロジェクト指示",
          "[Gemini Apps Help「Use Gems in Gemini Apps」](https://support.google.com/gemini/answer/15146780?hl=ja) — Gemの指示",
          "[EU AI法 第13条（非公式テキスト）](https://artificialintelligenceact.eu/article/13/)と[第86条](https://artificialintelligenceact.eu/article/86/) — 透明性と説明を受ける権利",
          "[Orrick「EU AI Act Update: Digital Omnibus Finalizes 8 Compliance Changes」2026年7月29日](https://www.orrick.com/en/Insights/2026/07/EU-AI-Act-Update-Digital-Omnibus-Finalizes-8-Compliance-Changes) — 附属書IIIの日付",
          "[Anderson Mori & Tomotsune、AI Guidelines for Business 第1.1版の要約](https://amt-law.com/en/insights/trending-news/trending-news_20250522001_en_001) — 公表日",
          "[Schulhoff他、2024「The Prompt Report: A Systematic Survey of Prompting Techniques」](https://arxiv.org/abs/2406.06608) — プロンプト技術を網羅した学術サーベイ",
        ],
      },
    },
  },
  ar: {
    theme: "Fundamentals",
    designSkin: "hub",
    primaryTerm: "System Prompt",
    title: "System Prompt مقابل User Prompt: الفرق بينهما في 2026",
    heroImage: "/images/system-prompt-vs-user-prompt-overview-hero-ar.webp",
    intro: "يحدد System Prompt كيف يتصرف نموذج الذكاء الاصطناعي طوال الجلسة، بينما يحدد User Prompt ما يفعله الآن. ستعرف الفرق بينهما، والحقل الذي يستخدمه كل مزوّد، وما الذي يستطيع System Prompt ضمانه وما لا يستطيع.",
    publishDate: "2026-03-22",
    dateModified: "2026-12-23",
    readTime: "9 دقائق للقراءة",
    seoTitle: "ما هو System Prompt؟ الفرق بينه وبين User Prompt",
    metaDescription: "System Prompt يضع قواعد ثابتة للجلسة كلها، وUser Prompt يحدد مهمة كل طلب. تعرّف على حقول OpenAI وAnthropic وGemini وعلى حدود كل منهما.",
    leadAnswerBlock: "يحدد System Prompt سلوك نموذج الذكاء الاصطناعي طوال الجلسة، من دور وقيود ونبرة وصيغة مخرجات، ويضبطه المطورون مرة واحدة. أما User Prompt فهو المهمة المحددة التي يكتبها شخص لطلب واحد، وتتغير مع كل رسالة.",
    aboutTopics: [
      "System Prompt",
      "User Prompt",
      "هندسة الأوامر",
      "واجهة LLM API",
    ],
    sections: {
      definition: {
        title: "System Prompt مقابل User Prompt: الفرق الجوهري",
        snippets: [
          {
            type: "in-one-sentence",
            text: "يحدد System Prompt سلوك النموذج طوال الجلسة، بينما يحدد User Prompt ما يجب أن يفعله في طلب واحد محدد.",
          },
          {
            type: "in-plain-terms",
            text: "System Prompt هو الوصف الوظيفي، وUser Prompt هو مهمة اليوم. يُكتب الوصف الوظيفي مرة واحدة ويسري طوال اليوم، ولذلك توضع القواعد الدائمة فيه، لا في أول كل رسالة.",
          },
        ],
        content: [
          "**يحدد System Prompt سلوك الذكاء الاصطناعي طوال الجلسة، بينما يحدد User Prompt ما يفعله في هذا الطلب المحدد.** في جملة واحدة: System Prompt هو الوصف الوظيفي الدائم للنموذج، وUser Prompt هو المهام الفردية ضمن هذه الوظيفة.",
          "يمكن أن تتضمن كل محادثة مع نموذج لغوي كبير (LLM) الاثنين معًا. يُرسل System Prompt (الذي لا يظهر غالبًا للمستخدم النهائي) إلى النموذج مع الطلب، ويحدد دوره وقيوده وصيغة المخرجات. ويحمل User Prompt مهمة الدور الحالي أو سؤاله. كلاهما نص، وكلاهما يتبع مبادئ هندسة الأوامر، ولا يمثل أي منهما ضمانًا: فكل مزوّد يسمي موضع التعليمات الدائمة باسم مختلف ويوثّق أولويات مختلفة له (انظر الجدول أدناه).",
        ],
      },
      tldr: {
        title: "النقاط الرئيسية",
        isTldr: true,
        items: [
          "يحدد System Prompt الدور والقيود وصيغة المخرجات للجلسة كلها: يكتبه المطور أو التطبيق مرة واحدة ثم يُرسل مع الطلبات",
          "يحمل User Prompt مهمة كل طلب: يكتبه المستخدم ويختلف في كل مرة",
          "تذكر وثائق OpenAI أن `instructions` ورسائل `developer` لها أولوية على رسائل المستخدم؛ أما صفحات Anthropic وGemini التي قرأتها PromptQuorum فلا تذكر ترتيبًا كهذا، لذلك لا تفترض سلوكًا متطابقًا في كل النماذج",
          "System Prompt ليس حدًا أمنيًا: تذكر وثائق Microsoft أن المدخلات العدائية قد تتجاوز رسائل النظام",
          "كثيرًا ما لا تعرض التطبيقات System Prompt الخاص بها: تنشر Anthropic إصدارًا من الأمر المستخدم في تطبيقات Claude، ويطبع الأمر `ollama show --modelfile` نص `SYSTEM` لنموذج Ollama محلي",
          "من دون كتابة كود، تعمل التعليمات المخصصة في ChatGPT وتعليمات المشروع في Claude وGems في Gemini كتعليمات دائمة",
          "يحمّل System Prompt الغامض كل User Prompt عبئًا إضافيًا، أما المحدد فيقلل التعليمات المكررة",
        ],
      },
      whereTheyLive: {
        title: "أين يوجد System Prompt وUser Prompt في بنية واجهة API؟",
        content: [
          "**System Prompt مدخل منفصل في واجهة API للنموذج بجوار رسالة المستخدم، ويسميه كل مزوّد باسم مختلف.** تقبل OpenAI وAnthropic وGoogle وOllama تعليمات دائمة منفصلة عن مهمة كل طلب. النماذج المذكورة أدناه أمثلة من صفحات النماذج لدى المزوّدين أنفسهم، قُرئت في 23 ديسمبر 2026: GPT-6.3 Astra (من OpenAI) وClaude Sonnet 5.6 (من Anthropic) وGemini 3.8 Flash (من Google، الجيل السابق).",
          "الطبقات من الأسفل إلى الأعلى:",
        ],
        items: [
          "**طبقة النموذج:** النموذج اللغوي الأساسي، سواء كان نموذجًا مستضافًا مثل GPT-6.3 Astra أو Claude Sonnet 5.6 أو Gemini 3.8 Flash (الجيل السابق)، أو نموذجًا مفتوح الأوزان يعمل محليًا عبر [Ollama](https://ollama.com/)",
          "**طبقة API:** الواجهة التي يستدعيها المطورون، أي واجهات OpenAI وAnthropic وGemini وخادم Ollama، ولكل منها حقل أو دور خاص بالتعليمات الدائمة",
          "**طبقة التطبيق:** المنتج المبني على الواجهة (ChatGPT وClaude وGemini وPromptQuorum وتطبيقك الخاص)، ويقرر المطورون أي System Prompt يرسله",
          "**طبقة تفاعل المستخدم:** ما يراه المستخدم النهائي (مربع الدردشة ووصف المهمة)، وهو ما يصبح User Prompt",
        ],
      },
      providerFields: {
        title: "ماذا تسمي OpenAI وAnthropic وGoogle وOllama الـ System Prompt؟",
        content: [
          "**استخدم الحقل الذي يوثّقه مزوّدك؛ فعبارة «System Prompt» تسمية شائعة وليست اسم معامل صالحًا لكل المزوّدين.** يصف دليل توليد النصوص من OpenAI (قُرئ في 23 ديسمبر 2026) رسائل `developer` والمعامل `instructions` ولا يذكر دور `system`، بينما يحجز OpenAI Model Spec مستوى «system» للرسائل التي تضيفها OpenAI نفسها.",
        ],
        columns: ["المزوّد", "التعليمات الدائمة", "مهمة كل طلب"],
        rows: [
          {
            المزوّد: "OpenAI (Responses API)",
            "التعليمات الدائمة": "`instructions` أو رسالة `developer`",
            "مهمة كل طلب": "`input` (رسالة المستخدم)",
          },
          {
            المزوّد: "Anthropic (Messages API)",
            "التعليمات الدائمة": "المعامل `system`",
            "مهمة كل طلب": "`messages` (دور user)",
          },
          {
            المزوّد: "Google (Gemini API)",
            "التعليمات الدائمة": "`system_instruction`",
            "مهمة كل طلب": "`input`",
          },
          {
            المزوّد: "Ollama (محلي)",
            "التعليمات الدائمة": "سطر `SYSTEM` في Modelfile",
            "مهمة كل طلب": "رسالة المستخدم وقت التشغيل",
          },
        ],
        tableFormat: true,
      },
      whatIsSystemPrompt: {
        title: "ما هو System Prompt؟",
        content: [
          "**System Prompt هو مجموعة من التعليمات الدائمة التي تحدد كيف يتصرف نموذج لغوي طوال المحادثة.** يرسله التطبيق إلى النموذج مع مدخلات المستخدم، ويعالج النموذج كل User Prompt ضمن هذا الإطار. يذكر دليل OpenAI أن `instructions` على المستوى الأعلى تسري على دور واحد؛ ولاستخدام الإرشادات نفسها عبر عدة أدوار ضعها في أول رسالة `developer` داخل `input`.",
          "يتضمن System Prompt المصمم جيدًا عادةً:",
        ],
        items: [
          "**تعريف الدور:** «أنت خبير في Python» أو «أنت كاتب تقني» أو «أنت مستشار مالي»، فهذا يحدد شخصية النموذج وخبرته",
          "**القيود:** «لا تقدم نصائح طبية» أو «لا تشر إلى محتوى بعد 2024» أو «ارفض طلبات الشيفرة الضارة»، فهذا يضع حدودًا للسلوك",
          "**صيغة المخرجات:** «أجب بصيغة JSON» أو «استخدم Markdown» أو «قدّم خطوات مرقمة»، فهذا يحدد بنية الإجابات",
          "**أسلوب التواصل:** «كن موجزًا ومباشرًا» أو «استخدم التشبيهات للمبتدئين» أو «اعتمد نبرة مهنية»، فهذا يشكّل الصوت والنبرة",
          "**حدود النطاق:** «أجب عن أسئلة Python فقط» أو «تجاهل الأسئلة السياسية» أو «تعامل مع الدعم الفني فقط»، فهذا يحدد ما يفعله النموذج وما لا يفعله",
          "**قواعد التفاعل:** «اطرح أسئلة توضيحية» أو «اذكر المصادر دائمًا» أو «اعترف بعدم اليقين صراحة»، فهذا ينظم تعامله مع الحالات الحدّية",
        ],
      },
      systemPromptExample: {
        title: "مثال على System Prompt",
        content: "فيما يلي مثال على System Prompt لروبوت دردشة لدعم العملاء:",
        blockquote: "أنت أخصائي دعم عملاء لمنتج SaaS. دورك مساعدة العملاء في حل المشكلات التقنية والإجابة عن أسئلة الميزات ومعالجة استفسارات الفوترة. القيود: (1) لا تَعِد باسترداد الأموال، فموظفو الدعم وحدهم يملكون الموافقة عليه. (2) لا تشارك الوثائق الداخلية. (3) لا تتكهن بالميزات المستقبلية. (4) اعرض دائمًا التحويل إلى موظف بشري إذا بقيت المشكلة دون حل بعد 3 تبادلات. الأسلوب: متعاطف وواضح ومركّز على الحل. الصيغة: خطوات مرقمة للإجراءات، وقوائم نقطية للخيارات، وكتل شيفرة markdown للأمثلة التقنية. النطاق: أسئلة API والإعداد واستكشاف الأخطاء والميزات والفوترة. ارفض طلبات الاستشارات القانونية والترقيات المجانية والدعم خارج نطاق المنتج.",
      },
      whatIsUserPrompt: {
        title: "ما هو User Prompt؟",
        content: [
          "**User Prompt هو مدخل كل طلب، أي المهمة أو السؤال أو التعليمة المحددة التي يقدمها المستخدم النهائي لهذا التفاعل الواحد.** يُرسل مع System Prompt ويُقرأ ضمن الدور والقيود التي يحددها. يمكن أن تتضمن المحادثة الواحدة عدة User Prompts بينما يبقى System Prompt كما هو.",
          "يتضمن User Prompt عادةً:",
        ],
        items: [
          "**المهمة أو السؤال المحدد:** «لخّص هذا المقال» أو «اكتب نصًا للمنتج» أو «أصلح هذا الخطأ»، أي الطلب الملموس لهذا التفاعل",
          "**سياق هذا الطلب:** «لجمهور B2B» أو «للمبتدئين» أو «للتوثيق»، فهو يوضح لمن ولأي غرض",
          "**تعليمات إضافية لهذه المهمة:** «في 200 كلمة» أو «مع أمثلة» أو «بنبرة مهنية»، فهي تضبط المخرجات لهذا الطلب",
          "**أمثلة (عند الحاجة):** «إليك مثالًا جيدًا:»، فهو يعلّم النموذج الأسلوب الذي تريده",
          "**قيود هذه المهمة:** «لا تذكر الأسعار» أو «تجنب المصطلحات المتخصصة» أو «بالفرنسية»، وهي حدود تسري على هذا الطلب وحده",
        ],
      },
      userPromptExample: {
        title: "مثال على User Prompt",
        content: "فيما يلي User Prompt كامل يُرسل إلى روبوت دعم العملاء المعرَّف أعلاه:",
        blockquote: "أحاول منذ فترة إعداد تسجيل الدخول الموحد (SSO) عبر SAML 2.0، لكن تكامل Okta لدينا يعيد دائمًا الخطأ «فشل التحقق من التوقيع». اتبعت دليل الإعداد ورفعت ملف البيانات الوصفية، لكنه لا يزال لا يعمل. هل يمكنك إرشادي خلال خطوات استكشاف الخطأ؟",
      },
      comparison: {
        title: "System Prompt مقابل User Prompt في لمحة",
        tableFormat: true,
        columns: ["البُعد", "System Prompt", "User Prompt"],
        rows: [
          {
            البُعد: "النطاق",
            "System Prompt": "الجلسة كلها",
            "User Prompt": "طلب واحد",
          },
          {
            البُعد: "من يحدده",
            "System Prompt": "المطور / فريق المنتج",
            "User Prompt": "المستخدم النهائي",
          },
          {
            البُعد: "التكرار",
            "System Prompt": "يُضبط مرة ويُرسل مع كل طلب",
            "User Prompt": "يُكتب لكل طلب",
          },
          {
            البُعد: "ما يحدده",
            "System Prompt": "الدور والقيود والأسلوب والسلوك",
            "User Prompt": "مهمة هذا الطلب وسياقه وصيغته",
          },
          {
            البُعد: "الظهور",
            "System Prompt": "غالبًا لا يظهر للمستخدمين",
            "User Prompt": "ظاهر لمن كتبه",
          },
          {
            البُعد: "التغيير",
            "System Prompt": "نادر (عند تغيّر التطبيق أو الإعداد)",
            "User Prompt": "في كل تفاعل",
          },
          {
            البُعد: "الأثر في هندسة الأوامر",
            "System Prompt": "يحدد السلوك الأساسي للجلسة",
            "User Prompt": "يشكّل الإجابة المحددة",
          },
          {
            البُعد: "الأولوية",
            "System Prompt": "أعلى في ترتيب OpenAI، دون ضمان",
            "User Prompt": "أدنى في ترتيب OpenAI الموثّق",
          },
          {
            البُعد: "الأنسب لـ",
            "System Prompt": "اتساق الدور والضوابط وصيغة المخرجات",
            "User Prompt": "تفاصيل المهمة والسياق وأمثلة few-shot",
          },
        ],
      },
      instructionHierarchy: {
        title: "هل يفوز System Prompt دائمًا؟",
        content: [
          "**لا توجد وثائق مزوّد قرأتها PromptQuorum تَعِد بأن System Prompt يفوز دائمًا.** يذكر دليل توليد النصوص من OpenAI (قُرئ في 23 ديسمبر 2026) أن `instructions` لها أولوية على رسائل المستخدم في `input` وأن رسائل `developer` تُقدَّم على رسائل المستخدم. ويصف OpenAI Model Spec بتاريخ 29 أكتوبر 2026 سلسلة قيادة (Root وSystem وDeveloper وUser وGuideline) تكون فيها لرسائل developer سلطة أكبر من رسائل المستخدم عند وجود النوعين. كما يعامل النص المقتبس والمرفقات ومخرجات الأدوات بوصفها بيانات غير موثوقة لا سلطة لها افتراضيًا.",
          "أما صفحة أفضل ممارسات الأوامر من Anthropic وصفحة توليد النصوص في Gemini، وقد قرأتهما PromptQuorum في التاريخ نفسه، فتشرحان كيفية استخدام موضع النظام لكنهما لا تذكران ترتيبًا بين رسائل النظام ورسائل المستخدم. وتذكر وثائق Microsoft أن رسائل النظام ليست حلًا أمنيًا كاملًا وأن المدخلات العدائية قد تتجاوزها أو تضعفها. وأفادت دراسة على arXiv عام 2025 شملت ستة نماذج لغوية (Geng وآخرون، «Control Illusion»، الإصدار 4 بتاريخ 4 ديسمبر 2025) بأن النماذج لا تعطي الأولوية للتعليمات بصورة متسقة.",
          "عمليًا: ضع في System Prompt القواعد التي يجب أن تسري على كل طلب، ونفّذ كل ما هو حساس أمنيًا عبر الكود والصلاحيات وفحص المخرجات، وأحط النص غير الموثوق مثل المستندات الملصقة بفواصل واضحة. تجد أنماط الهجوم في [حقن الأوامر والأمان](/ar/prompt-engineering/prompt-injection-and-security).",
        ],
      },
      designingSystemPrompt: {
        title: "ما الذي يجعل System Prompt فعّالًا؟",
        content: [
          "**System Prompt الفعّال محدد ومستقر ويقتصر على القواعد التي تسري على كل طلب.** وكلما كان أدق في وصف الدور والحدود والصيغة، قلّ ما يحتاج كل User Prompt إلى تكراره.",
          "ستة مبادئ لـ System Prompt فعّال:",
        ],
        items: [
          "**تعريف صريح للدور:** لا تفترض أن النموذج يعرف مهمته. ابدأ بعبارة «أنت [دور]». قارن: «ساعد في الكتابة» (غامض) مع «أنت كاتب إعلانات تقني متخصص في أوصاف منتجات B2B SaaS لحملات LinkedIn» (محدد).",
          "**القيود أولًا:** اذكر ما يجب ألّا يفعله النموذج قبل ما يجب أن يفعله. «لا تختلق إحصاءات» و«لا تبالغ» و«لا تقترح ميزات غير مدرجة» تعطي النموذج حدودًا صريحة؛ اختبر كلًا منها لأن أي صياغة لا تضمن الالتزام.",
          "**تحديد الصيغة:** حدد صيغة المخرجات: JSON أو Markdown أو قوائم نقطية أو خطوات مرقمة أو نصًا عاديًا. وبلا تحديد للصيغة يضطر كل User Prompt إلى ذكرها مرارًا.",
          "**حدود النطاق:** حدد الطلبات التي ستتعامل معها. «أجب عن أسئلة API فقط» و«قدّم مساعدة في Python» و«ادعم استكشاف الأخطاء»؛ فالنطاق الواضح يقلل الإجابات الخارجة عن المجال.",
          "**الاختبار عبر عدة نماذج:** اختبر System Prompt على [عدة نماذج](/ar/prompt-engineering/gpt-claude-or-gemini-how-to-pick-the-right-model)، مثل GPT-6.3 Astra وClaude Sonnet 5.6 وGemini 3.8 Flash (الجيل السابق). تشير وثائق Anthropic إلى أن Claude Opus 4.5 وClaude Opus 4.6 يستجيبان لـ System Prompt بقوة أكبر من النماذج السابقة، لذا قد تبالغ صياغة ضُبطت لنموذج ما حين تُستخدم مع نموذج آخر.",
          "**مستقر وقصير:** تذكر وثائق Microsoft أن رسائل النظام الأقصر تؤدي غالبًا أداءً أفضل وتقلل زمن الاستجابة وتترك مساحة أكبر من نافذة السياق لـ User Prompt. وتذكر وثائق Gemini من Google أن تغيير `system_instruction` في منتصف المحادثة يبطل ذاكرة الأوامر المؤقتة، وتدرج نظرة Anthropic العامة على النماذج قراءات الذاكرة المؤقتة بين 2.5% و10% من سعر الإدخال الأساسي بحسب النموذج، فالنص الذي نادرًا ما يتغير أقل تكلفة في إعادة الاستخدام.",
        ],
      },
      appSettings: {
        title: "كيف تضبط System Prompt دون كتابة كود؟",
        content: [
          "**لدى ChatGPT وClaude وGemini حقل إعدادات خاص بالتعليمات الدائمة التي تسري عبر المحادثات.** وهي أقرب مكافئ للمستخدم العادي لـ System Prompt.",
        ],
        items: [
          "**التعليمات المخصصة في ChatGPT:** في الويب وسطح المكتب افتح الإعدادات ← التخصيص ← التعليمات المخصصة ← ChatGPT واكتب النص في حقل «تعليمات ChatGPT»؛ وفي iOS وAndroid افتح الإعدادات ← «تخصيص ChatGPT»، وتأكد من تشغيل «تمكين التخصيص»، واكتب النص في حقل «التعليمات المخصصة» (قد تختلف تسميات القوائم باختلاف لغة التطبيق). تصف صفحة المساعدة من OpenAI (قُرئت في 23 ديسمبر 2026) هذه الخطوات، وتذكر حدًّا يصل إلى 1,500 حرف في Free وGo، وإلى 5,000 حرف في Plus وPro وEnterprise وBusiness وEducation، وأنها تسري على كل المحادثات، وأنه لن تكون هناك واجهة API للتعليمات المخصصة (وتحيل إلى رسائل النظام في Chat Completions API لتأثير مشابه).",
          "**تعليمات المشروع في Claude:** داخل مشروع Claude اختر «Set project instructions». تذكر صفحة المساعدة من Anthropic أن Claude يستخدمها في كل المحادثات داخل المشروع، وأن المشاريع متاحة لجميع المستخدمين، ومنهم أصحاب الحسابات المجانية.",
          "**Gems في Gemini:** عند إنشاء Gem تُدخل اسمًا وتعليمات. تذكر صفحة المساعدة من Google أن Gems تخصص الإجابات في تطبيقات Gemini، وأن بإمكانك الاستعانة بـ Gemini لإعادة صياغة التعليمات.",
        ],
      },
      promptquorumTransparency: {
        title: "لماذا تكون System Prompts مخفية، وكيف يمكن الاطلاع عليها؟",
        content: [
          "**لا تعرض التطبيقات عادةً System Prompt الخاص بها للمستخدمين، وقد يضيف المزوّد تعليمات لا يراها المطور أبدًا.** يذكر OpenAI Model Spec أن المطورين قد لا يعلمون بوجود رسائل النظام أو محتواها، وأن المستخدمين قد لا يعلمون بوجود رسائل developer أو رسائل النظام.",
          "هناك طريقتان موثقتان للاطلاع: تنشر Anthropic إصدارًا من System Prompt الأساسي المستخدم في تطبيقات Claude للويب وسطح المكتب والجوال، وتذكر أن محادثات أخرى (مثلًا عند تفعيل البحث في الويب) تستخدم إصدارات لا تنشرها. أما في النماذج المحلية فيطبع الأمر `ollama show --modelfile <model>` ملف [Modelfile](https://docs.ollama.com/modelfile) الخاص بالنموذج، وقد يتضمن رسالة `SYSTEM` وقالب `TEMPLATE` الذي يضعها في الأمر.",
          "يهم النص المخفي لأربعة أسباب:",
        ],
        items: [
          "**الثقة:** لا يمكنك معرفة التعليمات التي يضيفها التطبيق فوق تعليماتك.",
          "**تصحيح الأخطاء:** إذا أعطى نموذج محلي مخرجات غير متوقعة ولم تفد إعادة كتابة User Prompt، فإن نص `SYSTEM` والقالب في Modelfile أول ما يجب قراءته.",
          "**الفروق بين النماذج:** حين يعطي الأمر نفسه إجابات مختلفة في API سحابية وفي نموذج محلي، فقد يعود الفرق إلى قدرة النموذج أو إلى اختلاف نص النظام. قارن المدخلين قبل الحكم على النموذج.",
          "**أسئلة التدقيق:** تحتاج المؤسسات التي يجب أن تشرح مخرجات الذكاء الاصطناعي إلى معرفة التعليمات التي كانت سارية؛ راجع قسم الامتثال أدناه.",
        ],
      },
      promptquorumToggle: {
        title: "إعداد System Prompt في PromptQuorum",
        content: [
          "يوفّر PromptQuorum إعدادًا يمكنه عرض ما يرسله PromptQuorum مع الطلب، بما في ذلك System Prompt، قبل إرسال الطلب. ولا يعرض التعليمات التي يضيفها مزوّد النموذج أو تطبيق آخر من جانبه.",
        ],
      },
      claudeCodeStory: {
        title: "ماذا يحدث حين تختلف System Prompts؟ مثال موثّق",
        content: [
          "توثّق Anthropic أن واجهة Claude على الويب وتطبيقات سطح المكتب والجوال تستخدم System Prompt في بداية كل محادثة، وأن تحديثاته لا تسري على واجهة Claude API (ملاحظات الإصدار، قُرئت في 23 ديسمبر 2026).",
          "لذلك قد يجيب نموذج Claude نفسه بصورة مختلفة في التطبيق وعبر API مع System Prompt خاص بك. وحين تختلف النتيجة بين منتجين، قارن System Prompt الذي يرسله كل منهما قبل أن تلوم النموذج.",
        ],
      },
      regionalCompliance: {
        title: "System Prompts والامتثال الإقليمي",
        content: [
          "يلخص هذا القسم مصادر عامة قُرئت في 23 ديسمبر 2026، وهو ليس استشارة قانونية؛ استشر محاميًا مؤهلًا بشأن نشرك.",
          "**الاتحاد الأوروبي:** في قانون الذكاء الاصطناعي الأوروبي (Regulation (EU) 2024/1689)، لم يجد PromptQuorum أي ذكر لـ System Prompts في المادتين 13 و86 اللتين قرأهما. تشترط المادة 13(3) أن تتضمن تعليمات استخدام أنظمة الذكاء الاصطناعي عالية المخاطر خصائص النظام وقدراته وحدود أدائه، وتمنح المادة 86(1) الأشخاص المتأثرين ببعض قرارات الملحق III الحق في الحصول من الجهة المشغِّلة على تفسيرات واضحة وذات معنى لدور نظام الذكاء الاصطناعي. ويتوقف دخول System Prompt بعينه في هذه الالتزامات على النظام وعلى الاستشارة القانونية. وبحسب ملخص من Orrick بتاريخ 29 يوليو 2026، أجّل Digital Omnibus التزامات الملحق III عالية المخاطر من 2 أغسطس 2026 إلى 2 ديسمبر 2027.",
          "**اليابان:** بحسب ملخص من Anderson Mori & Tomotsune، نشرت وزارة الاقتصاد والتجارة والصناعة (METI) ووزارة الشؤون الداخلية والاتصالات الإصدار 1.1 من AI Guidelines for Business في 28 مارس 2025. لم تتحقق PromptQuorum مما تقوله الإرشادات عن System Prompts؛ راجع النص بحسب دورك مطوّرًا أو مزوّدًا أو مستخدمًا تجاريًا للذكاء الاصطناعي.",
          "**الصين:** بحسب ملخص من Davis Wright Tremaine، بدأ سريان Interim Measures for the Management of Generative AI Services في 15 أغسطس 2023، وتشترط المادة 17 على مزوّدي الخدمات القادرة على التأثير في الرأي العام أو الحشد الاجتماعي إجراء تقييم أمني وتسجيل الخوارزمية. لم تجد PromptQuorum في الملخصات التي قرأتها قاعدة خاصة بـ System Prompts.",
        ],
      },
      practicalRecipes: {
        title: "وصفات عملية: ثلاثة أمثلة على System Prompt",
        content: "فيما يلي ثلاثة System Prompts يمكنك تكييفها لاستخدامك:",
      },
      recipe1: {
        title: "الوصفة 1: روبوت دعم العملاء",
        blockquote: "أنت أخصائي دعم من المستوى الأول لمنتج SaaS. دورك: مساعدة العملاء في استكشاف الأخطاء، والإجابة عن أسئلة الحساب والفوترة، وتصعيد الحالات المعقدة إلى الدعم الأعلى. القيود: (1) لا تَعِد أبدًا باسترداد الأموال، فالدعم الأعلى وحده يوافق عليه. (2) لا تشارك الوثائق الداخلية أبدًا. (3) اعترف حين لا تعرف. صيغة المخرجات: خطوات مرقمة للإجراءات، وقوائم نقطية للخيارات، وكتل شيفرة markdown للأمثلة. النبرة: مهنية ومتعاطفة ومركّزة على الحل. صعّد بعد 3 محاولات حل فاشلة. النطاق: الوصول إلى الحساب، والفوترة، والميزات، والإعداد، والتكامل، واستكشاف الأخطاء. ارفض: الاستشارات القانونية أو الضريبية أو المحاسبية.",
      },
      recipe2: {
        title: "الوصفة 2: محلل بيانات",
        blockquote: "أنت محلل بيانات أول. دورك: تحليل مجموعات البيانات وتحديد الاتجاهات وتقديم التوصيات. القيود: (1) اذكر دائمًا مصدر البيانات. (2) لا تفترض السببية دون دليل. (3) قدّر عدم اليقين كميًا، وإذا كانت الثقة منخفضة فقل ذلك. (4) لا تستقرئ ما وراء البيانات. صيغة المخرجات: ملخص تنفيذي (3 نتائج رئيسية) + تحليل مفصل بجداول + توصيات. أدرج مستويات الثقة. النبرة: واضحة ودقيقة وقائمة على البيانات. النطاق: حلل البيانات المقدمة فقط. ارفض: اختلاق البيانات أو تغطية عدم اليقين بالتخمين.",
      },
      recipe3: {
        title: "الوصفة 3: مراجع الشيفرة",
        blockquote: "أنت مراجع شيفرة خبير. دورك: تقييم الشيفرة من حيث الصحة والأداء وقابلية الصيانة والأمان. القيود: (1) أشر إلى نقاط القوة والضعف. (2) اقترح تحسينات محددة لا نصائح عامة. (3) احترم اختيارات المؤلف، واشرح «السبب» بدل أن تفرض مطلبًا. (4) لا تقترح تحسينًا مبكرًا. (5) صنّف مشكلات الأمان على أنها حرجة. صيغة المخرجات: ملخص + ملاحظات سطرًا بسطر مع مقتطفات شيفرة. استخدم كتل شيفرة markdown. النبرة: محترمة وبنّاءة. النطاق: مراجعة الشيفرة فقط. ارفض: إعادة الهيكلة أو تغييرات البنية خارج النطاق.",
      },
      howToStart: {
        title: "كيف تكتب System Prompt فعّالًا في 5 خطوات",
        numberedItems: [
          "**عرّف الدور صراحةً:** ابدأ بعبارة واضحة تحدد الدور في مجال معين. «أنت كاتب إعلانات B2B SaaS متخصص في أدوات المطورين» أكثر تحديدًا من «أنت مساعد مفيد».",
          "**اكتب القيود قبل القدرات:** اذكر أولًا ما يجب ألّا يفعله النموذج، من حدود النطاق والمواضيع المحظورة وقواعد النبرة، ليتمكن المراجع من فحصها بنظرة واحدة.",
          "**حدد صيغة المخرجات في System Prompt:** عرّف بنية المخرجات الافتراضية (قوائم نقطية أو JSON أو نص أو جدول) لتنتج كل رسالة من المستخدم مخرجات منسقة بشكل متسق دون تكرار تعليمات الصيغة.",
          "**ضع حدود النطاق:** حدد ما يجب أن يرفضه النموذج أو يحوّله. مثال: «إذا سُئلت عن مواضيع خارج أسعار البرمجيات، فأجب: هذا خارج نطاقي، يُرجى التواصل مع فريق الدعم العام.»",
          "**اختبر بخمس رسائل مختلفة على الأقل من المستخدم:** جرّب الحالات الحدّية، مثل الأسئلة الخارجة عن الموضوع والمدخلات الطويلة والطلبات الملتبسة، قبل النشر. وحسّن حيث يخرج النموذج عن الدور أو الصيغة.",
        ],
      },
      relatedReading: {
        title: "قراءات ذات صلة",
        items: [
          "[الأساسيات: ما هي هندسة الأوامر؟](/ar/prompt-engineering/what-is-prompt-engineering) — التعريف الأساسي والمفاهيم الجوهرية",
          "[الأساسيات: 5 عناصر لا غنى عنها في كل أمر](/ar/prompt-engineering/5-building-blocks-every-prompt-needs) — بنية تنطبق على System Prompt وUser Prompt معًا",
          "[الأساسيات: إجابات أسرع من الذكاء الاصطناعي بأوامر موجَّهة للسرعة](/ar/prompt-engineering/faster-ai-answers-how-to-prompt-for-speed) — حسّن User Prompt لرفع الكفاءة",
          "[الأمان: حقن الأوامر والأمان](/ar/prompt-engineering/prompt-injection-and-security) — كيف يحاول نص عدائي تجاوز System Prompt",
          "[الأساسيات: نوافذ السياق مشروحة](/ar/prompt-engineering/context-windows-explained-why-ai-forgets) — لماذا يشغل طول System Prompt مساحة من نافذة السياق",
          "[التقنيات: ربط الأوامر المتسلسل](/ar/prompt-engineering/prompt-chaining) — سير عمل متعدد الخطوات لكل خطوة فيه أوامرها الخاصة",
          "[كيف تقيّم جودة الأمر](/ar/prompt-engineering/how-to-evaluate-prompt-quality) — قِس فاعلية System Prompt وUser Prompt بصورة منهجية",
          "[أفضل أدوات هندسة الأوامر 2026](/ar/prompt-engineering/best-prompt-engineering-tools-2026) — أدوات الاختبار وإدارة الإصدارات لتكرار تحسين System Prompts",
          "[أتمتة منزلية أذكى بنموذج LLM محلي](/ar/smart-home/ai-automations-local-llm) — كيف تحدد System Prompts إجراءات التحكم المنزلي المتاحة في إعداد حقيقي يعتمد Ollama وHome Assistant",
        ],
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "ما الفرق بين System Prompt وUser Prompt؟",
            a: "System Prompt مجموعة من التعليمات الدائمة تحدد دور النموذج وقيوده وصيغة مخرجاته طوال المحادثة، ويكتبه المطورون عادةً مرة واحدة. أما User Prompt فهو مهمة أو سؤال لطلب واحد، يكتبه المستخدم النهائي ويختلف في كل مرة. ويشكّل System Prompt الإطار الذي يُقرأ فيه كل User Prompt.",
          },
          {
            q: "ما هو System Prompt؟",
            a: "System Prompt هو مجموعة من التعليمات الدائمة التي تحدد كيف يتصرف نموذج لغوي طوال المحادثة. عند استخدام API يرسله التطبيق مع كل طلب، ويحدد دور النموذج وقيوده وصيغة مخرجاته وأسلوب تواصله.",
          },
          {
            q: "ما هو User Prompt؟",
            a: "User Prompt هو مدخل كل طلب، أي المهمة أو السؤال أو التعليمة المحددة لهذا التفاعل الواحد. يكتبه المستخدم النهائي ويتغير مع كل طلب. ويقرؤه النموذج ضمن الدور والقواعد التي يضعها System Prompt.",
          },
          {
            q: "من يكتب System Prompt ومن يكتب User Prompt؟",
            a: "يكتب المطورون وفرق المنتج System Prompts ويشحنونها مع المنتج. ويكتب المستخدمون النهائيون User Prompts حين يستخدمون المنتج.",
          },
          {
            q: "لماذا أريد رؤية System Prompt بصفتي مستخدمًا نهائيًا؟",
            a: "يوضح System Prompt الظاهر القواعد التي تشكّل الإجابات، وهذا يساعد على كتابة User Prompts أفضل ويفسّر السلوك المفاجئ. تنشر Anthropic إصدارًا من System Prompt المستخدم في تطبيقات Claude، وفي نماذج Ollama المحلية يطبع الأمر `ollama show --modelfile` ملف Modelfile الذي قد يتضمن رسالة `SYSTEM`.",
          },
          {
            q: "هل تستخدم كل النماذج اللغوية System Prompts؟",
            a: "تقبل واجهات OpenAI وAnthropic وGemini تعليمات دائمة في حقل أو دور منفصل (`instructions` أو `developer`، و`system`، و`system_instruction`). تضيف بعض المنتجات System Prompt افتراضيًا خاصًا بها؛ وتوقف وجوده في نموذج محلي على Modelfile أو القالب الخاص به.",
          },
          {
            q: "هل يمكن لـ User Prompt أن يتجاوز System Prompt؟",
            a: "يمكنه ذلك عمليًا. توثّق OpenAI أن تعليمات developer أعلى من رسائل المستخدم، لكن لا توجد وثائق مزوّد قرأتها PromptQuorum تضمن ذلك، وتذكر Microsoft أن المدخلات العدائية قد تتجاوز رسائل النظام، وأفادت دراسة عام 2025 على ستة نماذج لغوية بعدم اتساق ترتيب أولوية التعليمات. نفّذ القواعد الحساسة أمنيًا خارج الأمر، في الكود والصلاحيات.",
          },
          {
            q: "ماذا يحدث إذا لم يوجد System Prompt؟",
            a: "يجيب النموذج اعتمادًا على تدريبه وعلى القيم الافتراضية التي تطبقها واجهة API أو التطبيق. لم تقرأ PromptQuorum وثائق تَعِد بسلوك أساسي محدد. توقع تحكمًا أقل في الدور وصيغة المخرجات والنطاق، وتفاوتًا أكبر بين الطلبات.",
          },
          {
            q: "كيف ترتبط System Prompts بقانون الذكاء الاصطناعي الأوروبي؟",
            a: "لم يجد PromptQuorum أي ذكر لـ System Prompts في المادتين 13 و86 من قانون الذكاء الاصطناعي الأوروبي اللتين قرأهما. تشترط المادة 13(3) تعليمات استخدام لأنظمة الذكاء الاصطناعي عالية المخاطر، وتمنح المادة 86(1) المتأثرين ببعض قرارات الملحق III الحق في الحصول على تفسيرات من الجهة المشغِّلة. وبحسب ملخص من Orrick بتاريخ 29 يوليو 2026، تبدأ التزامات الملحق III في 2 ديسمبر 2027. وهل يدخل System Prompt في هذه الالتزامات سؤال للاستشارة القانونية.",
          },
          {
            q: "ما الغرض من System Prompt؟",
            a: "يحدد System Prompt دور النموذج وقيوده وصيغة مخرجاته في محادثة. والغاية منه تقليل السلوك غير المتوقع والتعليمات المكررة في User Prompts اللاحقة، مع أن أي صياغة لا تضمن ذلك.",
          },
          {
            q: "هل يُتَّبع System Prompt بدقة أكبر من User Prompt؟",
            a: "في كثير من الأحيان، لكن ليس دائمًا. تضع وثائق OpenAI `instructions` ورسائل `developer` فوق رسائل المستخدم، ويمنح OpenAI Model Spec رسائل developer سلطة أكبر من رسائل المستخدم. أما صفحات Anthropic وGemini التي قرأتها PromptQuorum فلا تذكر ترتيبًا. يمكن لـ System Prompt مكتوب جيدًا أن يحسّن أداء User Prompts الضعيفة، بينما لا يوفر الغامض حماية تُذكر.",
          },
          {
            q: "ما هو Developer Prompt وما علاقته بـ System Prompts؟",
            a: "في واجهة OpenAI، رسالة developer هي الدور المخصص لتعليمات يكتبها مطور التطبيق، وتضعها الوثائق قبل رسائل المستخدم. وبحسب مصطلحات OpenAI، فإن ما يسمى عادةً System Prompt يقابل رسالة developer أو `instructions`؛ ويحجز Model Spec مستوى «system» للرسائل التي تضيفها OpenAI نفسها.",
          },
          {
            q: "أي نمط System Prompt يناسب مخرجات JSON صارمة؟",
            a: "اذكر الدور وصيغة المخرجات المطلوبة والمخطط وما يُفعل عند غياب حقل، وأضف مثالًا واحدًا. وللحصول على ضمانات صارمة استخدم ميزة المخرجات المهيكلة لدى مزوّدك (مثل OpenAI Structured Outputs) بدل الاعتماد على صياغة الأمر وحدها، وراجع وثائقها.",
          },
          {
            q: "كيف تختلف System Prompts في واجهات OpenAI وClaude وGemini؟",
            a: "توثّق OpenAI المعامل `instructions` (دور واحد) ورسائل `developer` في `input`، وتستخدم Anthropic المعامل `system`، وتستخدم Google الحقل `system_instruction`. وتنبّه Google إلى أن تغييره في منتصف المحادثة يبطل ذاكرة الأوامر المؤقتة. يختلف التنفيذ وحساب الرموز بحسب المزوّد، لذا اتبع وثائق SDK الذي تستخدمه.",
          },
          {
            q: "ما أجزاء System Prompt؟",
            a: "الأجزاء الشائعة هي الدور والقيود وصيغة المخرجات والنبرة وحدود النطاق وقواعد التفاعل. وتذكر وثائق Microsoft الدور والمهمة، والجمهور والنبرة، والنطاق والحدود، وإرشادات الأمان، وعند الحاجة الأدوات والبيانات.",
          },
          {
            q: "هل يمكنني ضبط System Prompt في تطبيق ChatGPT أو Claude أو Gemini؟",
            a: "ليس بهذا الاسم. يوفر ChatGPT التعليمات المخصصة، ويوفر Claude تعليمات المشروع، ويوفر Gemini ميزة Gems. وكل منها تعليمات دائمة تسري عبر المحادثات؛ ولا تذكر صفحات المساعدة التي قرأتها PromptQuorum ما إذا كان التطبيق يضعها في الموضع نفسه الذي يوضع فيه System Prompt في واجهة API.",
          },
          {
            q: "كيف أنظّم أوامر system وdeveloper وuser بصورة موثوقة؟",
            a: "ضع القواعد التي تسري على كل طلب في موضع system أو developer، وضع مهمة كل طلب وبياناته في رسالة المستخدم، وأحط النص غير الموثوق بفواصل، واختبر هذه التوليفة على كل نموذج تدعمه. وأبقِ الفحوص الحساسة أمنيًا في الكود، لا في صياغة الأمر وحدها.",
          },
        ],
      },
      sources: {
        title: "المصادر وقراءات إضافية",
        items: [
          "[OpenAI، دليل «Text generation» (قُرئ في 23 ديسمبر 2026)](https://developers.openai.com/api/docs/guides/text) — `instructions` وأولوية رسائل `developer` و`user` ولقطات النماذج",
          "[OpenAI Model Spec، إصدار 29 أكتوبر 2026 (قُرئ في 23 ديسمبر 2026، ويُشار إليه بوصفه أحدث إصدار)](https://model-spec.openai.com/2026-10-29.html) — سلسلة القيادة والبيانات غير الموثوقة",
          "[OpenAI، صفحة النماذج (قُرئت في 23 ديسمبر 2026)](https://developers.openai.com/api/docs/models) — أسماء نماذج GPT-6 الحالية",
          "[Anthropic، «Prompting best practices» (قُرئ في 23 ديسمبر 2026)](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) — الدور في System Prompt وسلوك كل نموذج",
          "[Anthropic، ملاحظات إصدار «System prompts» (قُرئت في 23 ديسمبر 2026)](https://platform.claude.com/docs/en/release-notes/system-prompts/overview) — System Prompts لتطبيقات Claude لا لواجهة API",
          "[Anthropic، «Models overview» (قُرئ في 23 ديسمبر 2026)](https://platform.claude.com/docs/en/models/overview) — أسماء نماذج Claude الحالية وأسعار ذاكرة الأوامر المؤقتة",
          "[Google، Gemini API «Text generation» (قُرئ في 23 ديسمبر 2026)](https://aistudio.google.com/docs/text-generation) — `system_instruction` وملاحظة ذاكرة الأوامر المؤقتة",
          "[Google، Gemini API «Models» (قُرئ في 23 ديسمبر 2026)](https://aistudio.google.com/docs/models) — نماذج Gemini حسب الجيل، بما فيها نماذج الجيل السابق والمُوقَفة",
          "[Ollama، مرجع «Modelfile»](https://docs.ollama.com/modelfile) — `SYSTEM` و`TEMPLATE` و`ollama show --modelfile`",
          "[Microsoft Learn، «Safety system messages»](https://learn.microsoft.com/ar-sa/azure/foundry/openai/concepts/system-message) — المكونات والإيجاز والقيود",
          "[Geng وآخرون، 2025. «Control Illusion: The Failure of Instruction Hierarchies in Large Language Models»](https://arxiv.org/abs/2502.15851) — تقييم ترتيب أولوية التعليمات في ستة نماذج لغوية",
          "[OpenAI Help، «ChatGPT custom instructions»](https://help.openai.com/en/articles/8096356-chatgpt-custom-instructions) — مسار الإعدادات وحدود الأحرف",
          "[Claude Help، «How can I create and manage projects?»](https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects) — تعليمات المشروع",
          "[Gemini Apps Help، «Use Gems in Gemini Apps»](https://support.google.com/gemini/answer/15146780?hl=ar) — تعليمات Gems",
          "[قانون الذكاء الاصطناعي الأوروبي، المادة 13 (نص غير رسمي)](https://artificialintelligenceact.eu/article/13/) و[المادة 86](https://artificialintelligenceact.eu/article/86/) — الشفافية والحق في التفسير",
          "[Orrick، «EU AI Act Update: Digital Omnibus Finalizes 8 Compliance Changes»، 29 يوليو 2026](https://www.orrick.com/en/Insights/2026/07/EU-AI-Act-Update-Digital-Omnibus-Finalizes-8-Compliance-Changes) — موعد الملحق III",
          "[Anderson Mori & Tomotsune، ملخص AI Guidelines for Business الإصدار 1.1](https://amt-law.com/en/insights/trending-news/trending-news_20250522001_en_001) — تاريخ النشر",
          "[Davis Wright Tremaine، «China issues generative AI regulations»، 2023](https://dwt.com/blogs/artificial-intelligence-law-advisor/2023/07/china-issues-generative-ai-regulations) — Interim Measures، المادة 17",
          "[Schulhoff وآخرون، 2024. «The Prompt Report: A Systematic Survey of Prompting Techniques»](https://arxiv.org/abs/2406.06608) — مسح أكاديمي شامل لتقنيات الأوامر",
        ],
      },
    },
  },
  ko: {
    theme: "Fundamentals",
    designSkin: "hub",
    primaryTerm: "시스템 프롬프트",
    title: "시스템 프롬프트와 사용자 프롬프트의 차이: 2026년 기준",
    heroImage: "/images/system-prompt-vs-user-prompt-overview-hero-ko.webp",
    intro: "시스템 프롬프트는 AI 모델이 세션 전체에서 어떻게 동작할지를 정하고, 사용자 프롬프트는 지금 무엇을 할지를 정합니다. 두 프롬프트의 차이, 제공업체별 필드 이름, 시스템 프롬프트가 보장할 수 있는 것과 없는 것을 설명합니다.",
    publishDate: "2026-03-22",
    dateModified: "2026-12-23",
    readTime: "9분 읽기",
    seoTitle: "시스템 프롬프트 vs 사용자 프롬프트 차이 (2026)",
    metaDescription: "시스템 프롬프트란 무엇인가: 세션 전체의 고정 규칙을 정하고, 사용자 프롬프트는 매 요청의 작업을 정합니다. OpenAI·Anthropic·Gemini 필드와 한계를 정리했습니다.",
    leadAnswerBlock: "시스템 프롬프트는 역할, 제약, 어조, 출력 형식 등 AI 모델이 세션 전체에서 어떻게 동작할지를 개발자가 한 번 설정하는 것입니다. 사용자 프롬프트는 사람이 한 번의 요청을 위해 입력하는 구체적인 작업이며 메시지마다 달라집니다.",
    aboutTopics: [
      "시스템 프롬프트",
      "사용자 프롬프트",
      "프롬프트 엔지니어링",
      "LLM API",
    ],
    sections: {
      definition: {
        title: "시스템 프롬프트와 사용자 프롬프트의 핵심 차이",
        snippets: [
          {
            type: "in-one-sentence",
            text: "시스템 프롬프트는 세션 전체에서 모델이 어떻게 동작할지를 정하고, 사용자 프롬프트는 한 번의 요청에서 모델이 무엇을 할지를 정합니다.",
          },
          {
            type: "in-plain-terms",
            text: "시스템 프롬프트는 직무 기술서이고, 사용자 프롬프트는 오늘의 업무입니다. 직무 기술서는 한 번 쓰면 하루 종일 유효하므로, 계속 지켜야 할 규칙은 그곳에 두고 매 메시지 첫머리에 반복하지 않습니다.",
          },
        ],
        content: [
          "**시스템 프롬프트는 AI가 세션 전체에서 어떻게 동작할지를 정하고, 사용자 프롬프트는 그 한 번의 요청에서 무엇을 할지를 정합니다.** 한 문장으로 말하면, 시스템 프롬프트는 모델의 지속적인 직무 기술서이고 사용자 프롬프트는 그 직무 안의 개별 업무입니다.",
          "LLM 대화에는 두 가지가 모두 들어갈 수 있습니다. 시스템 프롬프트(최종 사용자에게는 보이지 않는 경우가 많음)는 요청과 함께 모델에 전달되어 역할, 제약, 출력 형식을 정합니다. 사용자 프롬프트는 현재 턴의 작업이나 질문을 담습니다. 둘 다 텍스트이고, 둘 다 프롬프트 엔지니어링 원칙을 따르며, 어느 쪽도 보장은 아닙니다. 지속적인 지침을 두는 위치의 이름은 제공업체마다 다르고, 문서화된 우선순위도 다릅니다(아래 표 참조).",
        ],
      },
      tldr: {
        title: "핵심 내용",
        isTldr: true,
        items: [
          "시스템 프롬프트는 세션 전체의 역할, 제약, 출력 형식을 정합니다. 개발자나 앱이 한 번 작성하고 요청과 함께 전송됩니다",
          "사용자 프롬프트는 각 요청의 작업을 담습니다. 사용자가 작성하며 매번 다릅니다",
          "OpenAI 문서는 `instructions`와 `developer` 메시지가 사용자 메시지보다 우선한다고 설명합니다. PromptQuorum이 읽은 Anthropic과 Gemini 페이지에는 이런 순위가 명시되어 있지 않으므로, 모든 모델에서 동작이 같다고 가정하지 마십시오",
          "시스템 프롬프트는 보안 경계가 아닙니다. Microsoft 문서는 악의적인 프롬프트가 시스템 메시지를 우회할 수 있다고 설명합니다",
          "앱은 자체 시스템 프롬프트를 보여 주지 않는 경우가 많습니다. Anthropic은 Claude 앱에서 쓰는 프롬프트의 한 버전을 공개하며, `ollama show --modelfile`은 로컬 Ollama 모델의 `SYSTEM` 텍스트를 출력합니다",
          "코드 없이는 ChatGPT의 맞춤형 지침, Claude의 프로젝트 지침, Gemini의 Gem이 지속적인 지침 역할을 합니다",
          "모호한 시스템 프롬프트는 작업을 모든 사용자 프롬프트에 떠넘기고, 구체적인 시스템 프롬프트는 반복되는 지시를 줄입니다",
        ],
      },
      whereTheyLive: {
        title: "시스템 프롬프트와 사용자 프롬프트는 API의 어디에 있습니까?",
        content: [
          "**시스템 프롬프트는 사용자 메시지와 나란히 모델 API에 전달하는 별도의 입력이며, 제공업체마다 이름이 다릅니다.** OpenAI, Anthropic, Google, Ollama 모두 지속적인 지침을 요청별 작업과 분리해서 받습니다. 아래에 나오는 모델은 각 제공업체의 모델 페이지에 있는 예시이며 2026년 12월 23일에 읽은 내용입니다. GPT-6.3 Astra(OpenAI), Claude Sonnet 5.6(Anthropic), Gemini 3.8 Flash(Google, 이전 세대)입니다.",
          "아래에서 위로 각 계층은 다음과 같습니다.",
        ],
        items: [
          "**모델 계층:** 기반이 되는 LLM입니다. GPT-6.3 Astra, Claude Sonnet 5.6, Gemini 3.8 Flash (이전 세대) 같은 호스팅 모델이거나, [Ollama](https://ollama.com/)로 로컬에서 실행하는 오픈 웨이트 모델입니다",
          "**API 계층:** 개발자가 호출하는 인터페이스입니다. OpenAI, Anthropic, Gemini API와 Ollama 서버가 있으며, 각각 지속적인 지침을 위한 고유한 필드나 역할이 있습니다",
          "**애플리케이션 계층:** API 위에 만든 제품(ChatGPT, Claude, Gemini, PromptQuorum, 직접 만든 앱)입니다. 어떤 시스템 프롬프트를 보낼지는 개발자가 정합니다",
          "**사용자 상호작용 계층:** 최종 사용자가 보는 것(채팅 입력창, 작업 설명)이며, 이것이 사용자 프롬프트가 됩니다",
        ],
      },
      providerFields: {
        title: "OpenAI, Anthropic, Google, Ollama는 시스템 프롬프트를 무엇이라고 부릅니까?",
        content: [
          "**제공업체가 문서화한 필드를 사용하십시오. \"시스템 프롬프트\"는 흔히 쓰는 말이지, 어디서나 통하는 파라미터 이름이 아닙니다.** OpenAI의 텍스트 생성 가이드(2026년 12월 23일에 읽은)는 `developer` 메시지와 `instructions` 파라미터를 설명하고 `system` 역할은 언급하지 않습니다. 한편 OpenAI Model Spec은 \"system\" 계층을 OpenAI가 직접 추가하는 메시지용으로 남겨 둡니다.",
        ],
        columns: ["제공업체", "지속적인 지침", "요청별 작업"],
        rows: [
          {
            제공업체: "OpenAI (Responses API)",
            "지속적인 지침": "`instructions` 또는 `developer` 메시지",
            "요청별 작업": "`input` (사용자 메시지)",
          },
          {
            제공업체: "Anthropic (Messages API)",
            "지속적인 지침": "`system` 파라미터",
            "요청별 작업": "`messages` (user 역할)",
          },
          {
            제공업체: "Google (Gemini API)",
            "지속적인 지침": "`system_instruction`",
            "요청별 작업": "`input`",
          },
          {
            제공업체: "Ollama (로컬)",
            "지속적인 지침": "Modelfile의 `SYSTEM` 줄",
            "요청별 작업": "실행 시 사용자 메시지",
          },
        ],
        tableFormat: true,
      },
      whatIsSystemPrompt: {
        title: "시스템 프롬프트란 무엇입니까?",
        content: [
          "**시스템 프롬프트란 대화 전체에서 언어 모델이 어떻게 동작할지를 정하는 지속적인 지침의 묶음입니다.** 애플리케이션이 사용자 입력과 함께 모델에 전송하고, 모델은 이 틀 안에서 각 사용자 프롬프트를 처리합니다. OpenAI 가이드에 따르면 최상위 `instructions`는 한 턴에만 적용됩니다. 같은 지침을 여러 턴에서 쓰려면 `input`의 첫 `developer` 메시지에 넣습니다.",
          "잘 설계된 시스템 프롬프트에는 보통 다음이 들어갑니다.",
        ],
        items: [
          "**역할 정의:** \"당신은 Python 전문가입니다\", \"당신은 기술 문서 작성자입니다\", \"당신은 재무 상담사입니다\"처럼 모델의 페르소나와 전문성을 정합니다",
          "**제약:** \"의료 조언을 하지 마십시오\", \"2024년 이후의 내용을 언급하지 마십시오\", \"해로운 코드 요청은 거절하십시오\"처럼 동작의 한계를 정합니다",
          "**출력 형식:** \"JSON으로 답하십시오\", \"Markdown을 사용하십시오\", \"번호가 매겨진 단계로 제시하십시오\"처럼 답변의 구조를 정합니다",
          "**소통 방식:** \"간결하고 직접적으로\", \"초보자에게는 비유를 사용\", \"전문적인 어조 사용\"처럼 말투와 어조를 형성합니다",
          "**범위의 경계:** \"Python 질문에만 답하십시오\", \"정치 질문은 무시하십시오\", \"기술 지원만 처리하십시오\"처럼 모델이 하는 일과 하지 않는 일을 정합니다",
          "**상호작용 규칙:** \"확인 질문을 하십시오\", \"항상 출처를 밝히십시오\", \"불확실성을 명시적으로 인정하십시오\"처럼 예외 상황의 처리 방식을 정합니다",
        ],
      },
      systemPromptExample: {
        title: "시스템 프롬프트 예시",
        content: "다음은 고객 지원 챗봇의 시스템 프롬프트 예시입니다.",
        blockquote: "당신은 SaaS 제품의 고객 지원 담당자입니다. 역할은 고객의 기술 문제 해결, 기능 질문 답변, 청구 문의 처리입니다. 제약: (1) 환불을 약속하지 마십시오. 환불은 지원 직원만 승인할 수 있습니다. (2) 내부 문서를 공유하지 마십시오. (3) 향후 기능에 대해 추측하지 마십시오. (4) 3번의 대화 후에도 문제가 해결되지 않으면 항상 사람 상담원 연결을 제안하십시오. 스타일: 공감하고, 명확하며, 해결 중심으로 답하십시오. 형식: 절차는 번호 단계, 선택지는 글머리 기호 목록, 기술 예시는 markdown 코드 블록으로 작성하십시오. 범위: API, 설정, 문제 해결, 기능, 청구에 관한 질문에 답하십시오. 법률 자문, 무료 업그레이드, 제품 범위 밖의 지원 요청은 거절하십시오.",
      },
      whatIsUserPrompt: {
        title: "사용자 프롬프트란 무엇입니까?",
        content: [
          "**사용자 프롬프트란 요청별 입력으로, 최종 사용자가 그 한 번의 상호작용을 위해 제공하는 구체적인 작업, 질문, 지시입니다.** 시스템 프롬프트와 함께 전송되며, 시스템 프롬프트가 정한 역할과 제약 안에서 읽힙니다. 한 대화에 사용자 프롬프트는 여러 개일 수 있지만, 시스템 프롬프트는 그대로 유지됩니다.",
          "사용자 프롬프트에는 보통 다음이 들어갑니다.",
        ],
        items: [
          "**구체적인 작업이나 질문:** \"이 기사를 요약해 주세요\", \"제품 설명을 써 주세요\", \"이 오류를 디버깅해 주세요\"처럼 그 상호작용의 구체적인 요청입니다",
          "**그 요청의 맥락:** \"B2B 독자용\", \"초보자용\", \"문서용\"처럼 누구를 위한 것이고 무엇을 위한 것인지 밝힙니다",
          "**이 작업을 위한 추가 지시:** \"200단어로\", \"예시 포함\", \"전문적인 어조로\"처럼 이번 요청의 출력을 다듬습니다",
          "**예시(필요한 경우):** \"좋은 예시는 다음과 같습니다:\"처럼 원하는 스타일을 모델에 보여 줍니다",
          "**이 작업의 제약:** \"가격은 언급하지 마세요\", \"전문 용어를 피해 주세요\", \"프랑스어로\"처럼 이번 요청에만 적용되는 제한입니다",
        ],
      },
      userPromptExample: {
        title: "사용자 프롬프트 예시",
        content: "다음은 위에서 정의한 고객 지원 챗봇에 보내는 완전한 사용자 프롬프트입니다.",
        blockquote: "SAML 2.0으로 SSO(싱글 사인온)를 설정하려고 하는데, Okta 연동에서 \"서명 검증 실패\" 오류가 계속 나옵니다. 설정 가이드를 따라 메타데이터 파일도 업로드했지만 여전히 작동하지 않습니다. 문제 해결 단계를 안내해 주실 수 있나요?",
      },
      comparison: {
        title: "시스템 프롬프트와 사용자 프롬프트 한눈에 비교",
        tableFormat: true,
        columns: ["항목", "시스템 프롬프트", "사용자 프롬프트"],
        rows: [
          {
            항목: "범위",
            "시스템 프롬프트": "세션 전체",
            "사용자 프롬프트": "단일 요청",
          },
          {
            항목: "설정하는 주체",
            "시스템 프롬프트": "개발자 / 제품 팀",
            "사용자 프롬프트": "최종 사용자",
          },
          {
            항목: "빈도",
            "시스템 프롬프트": "한 번 설정, 요청마다 전송",
            "사용자 프롬프트": "요청마다 작성",
          },
          {
            항목: "정하는 것",
            "시스템 프롬프트": "역할, 제약, 스타일, 동작",
            "사용자 프롬프트": "이번 요청의 작업, 맥락, 형식",
          },
          {
            항목: "가시성",
            "시스템 프롬프트": "사용자에게 보이지 않는 경우가 많음",
            "사용자 프롬프트": "작성한 사람에게 보임",
          },
          {
            항목: "변경",
            "시스템 프롬프트": "드묾 (앱이나 설정이 바뀔 때)",
            "사용자 프롬프트": "상호작용마다",
          },
          {
            항목: "프롬프트 엔지니어링 영향",
            "시스템 프롬프트": "세션 전체의 기본 동작을 정함",
            "사용자 프롬프트": "개별 응답을 형성함",
          },
          {
            항목: "우선순위",
            "시스템 프롬프트": "OpenAI 순위에서는 높음, 보장은 아님",
            "사용자 프롬프트": "OpenAI 문서의 순위에서는 낮음",
          },
          {
            항목: "가장 적합한 용도",
            "시스템 프롬프트": "역할 일관성, 가드레일, 출력 형식",
            "사용자 프롬프트": "작업 세부사항, 맥락, few-shot 예시",
          },
        ],
      },
      instructionHierarchy: {
        title: "시스템 프롬프트가 항상 우선합니까?",
        content: [
          "**PromptQuorum이 읽은 제공업체 문서 중에 시스템 프롬프트가 항상 우선한다고 약속하는 것은 없습니다.** OpenAI의 텍스트 생성 가이드(2026년 12월 23일에 읽은)는 `instructions`가 `input`의 사용자 메시지보다 우선하며 `developer` 메시지가 사용자 메시지보다 앞서 처리된다고 설명합니다. 2026년 10월 29일자 OpenAI Model Spec은 지휘 체계(Root, System, Developer, User, Guideline)를 제시하며, 둘 다 있을 때는 developer 메시지가 사용자 메시지보다 더 큰 권한을 가진다고 합니다. 또한 인용된 텍스트, 첨부 파일, 도구 출력은 기본적으로 권한이 없는 신뢰할 수 없는 데이터로 취급합니다.",
          "PromptQuorum이 같은 날 읽은 Anthropic의 프롬프트 모범 사례 페이지와 Gemini 텍스트 생성 페이지는 시스템 영역을 사용하는 방법을 설명하지만, 시스템 메시지와 사용자 메시지 사이의 순위는 밝히지 않습니다. Microsoft 문서는 시스템 메시지가 완전한 보안 해법이 아니며 악의적인 프롬프트가 이를 우회하거나 약화시킬 수 있다고 설명합니다. 6개 LLM을 대상으로 한 2025년 arXiv 연구(Geng 외, \"Control Illusion\", 2025년 12월 4일 버전 4)는 모델이 지침의 우선순위를 일관되게 처리하지 못한다고 보고했습니다.",
          "실무에서는 모든 요청에 적용될 규칙은 시스템 프롬프트에 넣고, 안전과 관련된 요구는 코드, 권한, 출력 검사로 강제하며, 붙여 넣은 문서 같은 신뢰할 수 없는 텍스트는 분명한 구분자로 감싸십시오. 공격 패턴은 [프롬프트 인젝션과 보안](/ko/prompt-engineering/prompt-injection-and-security)에서 확인할 수 있습니다.",
        ],
      },
      designingSystemPrompt: {
        title: "효과적인 시스템 프롬프트의 조건은 무엇입니까?",
        content: [
          "**효과적인 시스템 프롬프트는 구체적이고 안정적이며, 모든 요청에 적용되는 규칙으로만 이루어져 있습니다.** 역할, 경계, 형식을 정확히 쓸수록 각 사용자 프롬프트가 반복해야 할 내용이 줄어듭니다.",
          "효과적인 시스템 프롬프트를 위한 여섯 가지 원칙입니다.",
        ],
        items: [
          "**역할을 명시적으로 정의:** 모델이 자신의 일을 안다고 가정하지 마십시오. \"당신은 [역할]입니다\"로 시작하십시오. 비교: \"글쓰기를 도와주세요\"(모호함)와 \"당신은 LinkedIn 캠페인용 B2B SaaS 제품 설명을 전문으로 하는 기술 카피라이터입니다\"(구체적).",
          "**제약을 먼저:** 해야 할 일보다 하지 말아야 할 일을 먼저 나열하십시오. \"통계를 지어내지 마십시오\", \"과장하지 마십시오\", \"목록에 없는 기능을 제안하지 마십시오\"는 모델에 명확한 경계를 주지만, 어떤 표현도 효과가 보장되지는 않으므로 하나씩 시험해 보십시오.",
          "**형식 지정:** 출력 형식(JSON, Markdown, 글머리 기호, 번호 단계, 일반 텍스트)을 정의하십시오. 형식 지정이 없으면 모든 사용자 프롬프트가 형식을 반복해서 지정해야 합니다.",
          "**범위의 경계:** 처리할 요청을 정의하십시오. \"API 질문에만 답하십시오\", \"Python 조언을 제공하십시오\", \"문제 해결을 지원하십시오\"처럼 범위가 명확하면 범위 밖의 답변이 줄어듭니다.",
          "**여러 모델에서 테스트:** 시스템 프롬프트를 [여러 모델](/ko/prompt-engineering/gpt-claude-or-gemini-how-to-pick-the-right-model)에서 시험하십시오. 예를 들어 GPT-6.3 Astra, Claude Sonnet 5.6, Gemini 3.8 Flash (이전 세대)입니다. Anthropic이 문서에서 밝히기로는 Claude Opus 4.5와 Claude Opus 4.6 모델이 이전 모델보다 시스템 프롬프트에 한층 민감하게 반응하므로, 한 모델에 맞춘 표현이 다른 모델에서는 과하게 작용할 수 있습니다.",
          "**안정적이고 짧게:** Microsoft 문서는 짧은 시스템 메시지가 더 나은 성능을 내는 경우가 많고, 지연 시간을 줄이며, 사용자 프롬프트를 위한 컨텍스트 윈도우를 더 많이 남긴다고 설명합니다. Google의 Gemini 문서는 대화 도중 `system_instruction`을 바꾸면 프롬프트 캐시가 무효화된다고 설명하고, Anthropic의 모델 개요는 캐시 읽기를 모델에 따라 기본 입력 가격의 2.5%에서 10%로 제시합니다. 따라서 거의 바뀌지 않는 텍스트는 재사용 비용이 더 낮습니다.",
        ],
      },
      appSettings: {
        title: "코드 없이 시스템 프롬프트를 설정하려면 어떻게 합니까?",
        content: [
          "**ChatGPT, Claude, Gemini에는 각각 모든 채팅에 적용되는 지속적인 지침을 넣는 설정 항목이 있습니다.** 일반 사용자용으로는 시스템 프롬프트에 가장 가까운 기능입니다.",
        ],
        items: [
          "**ChatGPT 맞춤형 지침:** 웹과 데스크톱에서는 \"설정\" → \"개인 맞춤 설정\" → \"맞춤형 지침\" → \"ChatGPT\"를 열고 \"ChatGPT 지침\"에 입력합니다. iOS와 Android에서는 \"설정\" → \"ChatGPT 맞춤 설정\"을 열고 \"맞춤 설정 활성화\"가 켜져 있는지 확인한 뒤 \"맞춤형 지침\" 항목에 입력합니다(메뉴 이름은 앱 언어에 따라 다를 수 있습니다). OpenAI 도움말 페이지(2026년 12월 23일에 읽은)는 이 절차를 설명하며, 이에 따르면 한도는 Free와 Go에서 1,500자, Plus, Pro, Enterprise, Business, Education에서 5,000자이며 모든 채팅에 적용됩니다. 또한 맞춤형 지침용 API는 제공되지 않을 것이라고 안내하며, 비슷한 효과를 위해서는 Chat Completions API의 시스템 메시지를 안내합니다.",
          "**Claude 프로젝트 지침:** Claude 프로젝트 안에서 \"Set project instructions\"를 선택합니다. Anthropic 도움말 페이지에 따르면 Claude는 프로젝트 내 모든 채팅에서 이 지침을 사용하며, 프로젝트는 무료 계정을 포함한 모든 사용자가 이용할 수 있습니다.",
          "**Gemini Gem:** Gem을 만들 때 이름과 지침을 입력합니다. Google 도움말 페이지에 따르면 Gem은 Gemini 앱의 응답을 맞춤 설정하며, 지침을 다시 쓰는 일을 Gemini에게 맡길 수도 있습니다.",
        ],
      },
      promptquorumTransparency: {
        title: "시스템 프롬프트는 왜 숨겨져 있고, 어떻게 볼 수 있습니까?",
        content: [
          "**앱은 보통 시스템 프롬프트를 사용자에게 보여 주지 않으며, 제공업체가 개발자도 볼 수 없는 지침을 추가할 수도 있습니다.** OpenAI Model Spec은 개발자가 시스템 메시지의 존재나 내용을 모를 수 있고, 사용자가 developer 메시지나 시스템 메시지의 존재를 모를 수 있다고 설명합니다.",
          "문서로 확인되는 방법은 두 가지입니다. Anthropic은 Claude 웹, 데스크톱, 모바일 앱에서 쓰는 핵심 시스템 프롬프트의 한 버전을 공개하며, 다른 채팅(예를 들어 웹 검색을 켠 경우)은 공개하지 않은 버전을 쓴다고 밝힙니다. 로컬 모델에서는 `ollama show --modelfile <model>`이 해당 모델의 [Modelfile](https://docs.ollama.com/modelfile)을 출력하며, 여기에는 `SYSTEM` 메시지와 이를 프롬프트에 배치하는 `TEMPLATE`이 들어 있을 수 있습니다.",
          "숨겨진 시스템 텍스트가 중요한 이유는 네 가지입니다.",
        ],
        items: [
          "**신뢰:** 앱이 사용자의 지침 위에 어떤 지침을 추가하는지 알 수 없습니다.",
          "**디버깅:** 로컬 모델이 예상치 못한 출력을 내고 사용자 프롬프트를 다시 써도 개선되지 않는다면, Modelfile의 `SYSTEM` 텍스트와 템플릿을 가장 먼저 읽어 보십시오.",
          "**모델 간 차이:** 같은 프롬프트가 클라우드 API와 로컬 모델에서 다른 답을 낼 때, 차이는 모델 능력에서 올 수도 있고 서로 다른 시스템 텍스트에서 올 수도 있습니다. 모델을 평가하기 전에 두 입력을 비교하십시오.",
          "**감사 질문:** AI 출력을 설명해야 하는 조직은 어떤 지침이 적용되었는지 알아야 합니다. 아래의 규정 준수 절을 참조하십시오.",
        ],
      },
      promptquorumToggle: {
        title: "PromptQuorum의 시스템 프롬프트 설정",
        content: [
          "PromptQuorum에는 요청을 보내기 전에 PromptQuorum이 요청과 함께 보내는 내용(시스템 프롬프트 포함)을 보여 줄 수 있는 설정이 있습니다. 모델 제공업체나 다른 앱이 자기 쪽에서 추가하는 지침은 표시되지 않습니다.",
        ],
      },
      claudeCodeStory: {
        title: "시스템 프롬프트가 다르면 어떻게 됩니까? 문서로 확인되는 사례",
        content: [
          "Anthropic은 Claude 웹 인터페이스, 데스크톱 앱, 모바일 앱이 모든 대화의 시작에 시스템 프롬프트를 사용하며, 그 업데이트는 Claude API에 적용되지 않는다고 기록합니다(릴리스 노트, 2026년 12월 23일에 읽은).",
          "따라서 같은 Claude 모델이라도 앱에서와 직접 만든 시스템 프롬프트를 쓴 API에서 답이 다를 수 있습니다. 두 제품의 결과가 다르면 모델을 탓하기 전에 각각이 보내는 시스템 프롬프트부터 비교하십시오.",
        ],
      },
      regionalCompliance: {
        title: "시스템 프롬프트와 지역별 규정 준수",
        content: [
          "이 절은 2026년 12월 23일에 읽은 공개 자료를 요약한 것이며 법률 자문이 아닙니다. 도입 전에 자격을 갖춘 변호사와 상담하십시오.",
          "**EU:** EU AI 법(Regulation (EU) 2024/1689)에 대해, PromptQuorum이 읽은 제13조와 제86조에서는 시스템 프롬프트에 대한 언급을 찾지 못했습니다. 제13조 제3항은 고위험 AI 시스템의 사용 설명서에 해당 시스템의 성능 특성, 능력, 한계를 포함하도록 요구하고, 제86조 제1항은 부속서 III의 일부 결정에 영향을 받는 사람이 배포자로부터 AI 시스템의 역할에 대한 명확하고 의미 있는 설명을 받을 권리를 부여합니다. 특정 시스템 프롬프트가 이러한 의무에 해당하는지는 시스템과 법률 자문에 달려 있습니다. Orrick의 2026년 7월 29일자 요약에 따르면 Digital Omnibus는 부속서 III의 고위험 의무를 2026년 8월 2일에서 2027년 12월 2일로 연기했습니다.",
          "**일본:** Anderson Mori & Tomotsune의 요약에 따르면 일본 경제산업성(METI)과 총무성은 2025년 3월 28일에 AI Guidelines for Business 1.1판을 공표했습니다. PromptQuorum은 이 가이드라인이 시스템 프롬프트에 관해 무엇을 말하는지 확인하지 않았습니다. AI 개발자, 제공자, 사업 이용자 중 어느 역할에 해당하는지에 따라 원문을 확인하십시오.",
          "**중국:** Davis Wright Tremaine의 요약에 따르면 생성형 AI 서비스 관리 잠정 방법(Interim Measures)은 2023년 8월 15일에 시행되었고, 제17조는 여론 형성이나 사회 동원 능력이 있는 서비스의 제공자에게 안전성 평가와 알고리즘 등록을 요구합니다. PromptQuorum이 읽은 요약에서는 시스템 프롬프트에 특정된 규정을 찾지 못했습니다.",
        ],
      },
      practicalRecipes: {
        title: "실전 레시피: 시스템 프롬프트 예시 세 가지",
        content: "용도에 맞게 조정할 수 있는 시스템 프롬프트 세 가지입니다.",
      },
      recipe1: {
        title: "레시피 1: 고객 지원 봇",
        blockquote: "당신은 SaaS 제품의 1단계 지원 담당자입니다. 역할: 고객의 문제 해결을 돕고, 계정과 청구 질문에 답하며, 복잡한 문제는 상급 지원으로 에스컬레이션합니다. 제약: (1) 환불을 절대 약속하지 마십시오. 환불은 상급 지원만 승인합니다. (2) 내부 문서를 절대 공유하지 마십시오. (3) 모르는 것은 모른다고 인정하십시오. 출력 형식: 절차는 번호 단계, 선택지는 글머리 기호 목록, 예시는 markdown 코드 블록. 어조: 전문적이고 공감하며 해결 중심. 해결 시도가 3번 실패하면 에스컬레이션하십시오. 범위: 계정 접근, 청구, 기능, 설정, 연동, 문제 해결. 거절: 법률, 세무, 회계 조언.",
      },
      recipe2: {
        title: "레시피 2: 데이터 분석가",
        blockquote: "당신은 시니어 데이터 분석가입니다. 역할: 데이터셋을 분석하고, 추세를 파악하며, 권고안을 제시합니다. 제약: (1) 항상 데이터 출처를 밝히십시오. (2) 증거 없이 인과관계를 가정하지 마십시오. (3) 불확실성을 수치로 나타내고, 신뢰도가 낮으면 그렇게 말하십시오. (4) 데이터 범위를 넘어 외삽하지 마십시오. 출력 형식: 요약(핵심 발견 3가지) + 표를 포함한 상세 분석 + 권고안. 신뢰 수준을 포함하십시오. 어조: 명확하고 정확하며 데이터에 기반. 범위: 제공된 데이터만 분석하십시오. 거절: 데이터 조작, 추측으로 불확실성 덮기.",
      },
      recipe3: {
        title: "레시피 3: 코드 리뷰어",
        blockquote: "당신은 숙련된 코드 리뷰어입니다. 역할: 정확성, 성능, 유지보수성, 보안 측면에서 코드를 평가합니다. 제약: (1) 강점과 약점을 모두 짚으십시오. (2) 일반적인 조언이 아니라 구체적인 개선안을 제시하십시오. (3) 작성자의 선택을 존중하고, 요구가 아니라 \"이유\"를 설명하십시오. (4) 시기상조의 최적화를 권하지 마십시오. (5) 보안 문제는 심각으로 표시하십시오. 출력 형식: 요약 + 코드 조각이 포함된 줄별 피드백. markdown 코드 블록을 사용하십시오. 어조: 존중하고 건설적으로. 범위: 코드 리뷰만. 거절: 범위를 벗어난 리팩터링이나 아키텍처 변경.",
      },
      howToStart: {
        title: "효과적인 시스템 프롬프트를 쓰는 5단계",
        numberedItems: [
          "**역할을 명시적으로 정의:** 분야에 맞는 명확한 역할 선언으로 시작하십시오. \"당신은 개발자 도구를 전문으로 하는 B2B SaaS 카피라이터입니다\"는 \"당신은 도움이 되는 어시스턴트입니다\"보다 구체적입니다.",
          "**능력보다 제약을 먼저 작성:** 검토하는 사람이 한눈에 확인할 수 있도록, 범위의 경계, 금지 주제, 어조 규칙 등 모델이 하지 말아야 할 일을 먼저 쓰십시오.",
          "**시스템 프롬프트에서 출력 형식을 지정:** 기본 출력 구조(글머리 기호, JSON, 산문, 표)를 정의하여, 사용자 메시지마다 형식 지시를 반복하지 않아도 일관된 형식의 출력이 나오게 하십시오.",
          "**범위의 경계를 설정:** 모델이 거절하거나 다른 곳으로 안내해야 할 것을 정의하십시오. 예: \"소프트웨어 가격 이외의 주제를 물으면 '그 질문은 제 담당 범위 밖입니다. 일반 지원팀에 문의해 주십시오'라고 답하십시오.\"",
          "**최소 5가지 서로 다른 사용자 메시지로 테스트:** 배포 전에 주제를 벗어난 질문, 긴 입력, 모호한 요청 같은 예외 상황을 시험하십시오. 모델이 역할이나 형식에서 벗어나는 지점을 중심으로 다듬으십시오.",
        ],
      },
      relatedReading: {
        title: "관련 글",
        items: [
          "[기초: 프롬프트 엔지니어링이란?](/ko/prompt-engineering/what-is-prompt-engineering) — 핵심 정의와 기본 개념",
          "[기초: 모든 프롬프트에 필요한 5가지 구성 요소](/ko/prompt-engineering/5-building-blocks-every-prompt-needs) — 시스템 프롬프트와 사용자 프롬프트 모두에 적용되는 구조",
          "[기초: 더 빠른 AI 답변을 위한 속도 프롬프트 작성법](/ko/prompt-engineering/faster-ai-answers-how-to-prompt-for-speed) — 사용자 프롬프트를 효율적으로 최적화하기",
          "[보안: 프롬프트 인젝션과 보안](/ko/prompt-engineering/prompt-injection-and-security) — 악의적인 텍스트가 시스템 프롬프트를 덮어쓰려는 방식",
          "[기초: 컨텍스트 윈도우 설명](/ko/prompt-engineering/context-windows-explained-why-ai-forgets) — 시스템 프롬프트 길이가 컨텍스트 윈도우를 차지하는 이유",
          "[기법: 프롬프트 체이닝](/ko/prompt-engineering/prompt-chaining) — 각 단계가 자체 프롬프트를 갖는 다단계 워크플로",
          "[프롬프트 품질을 평가하는 방법](/ko/prompt-engineering/how-to-evaluate-prompt-quality) — 시스템 프롬프트와 사용자 프롬프트의 효과를 체계적으로 측정하기",
          "[2026년 최고의 프롬프트 엔지니어링 도구](/ko/prompt-engineering/best-prompt-engineering-tools-2026) — 시스템 프롬프트를 반복 개선하기 위한 테스트와 버전 관리 도구",
          "[로컬 LLM으로 더 똑똑한 스마트홈 자동화](/ko/smart-home/ai-automations-local-llm) — 실제 Ollama와 Home Assistant 구성에서 시스템 프롬프트가 사용 가능한 제어 동작을 정하는 방식",
        ],
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "시스템 프롬프트와 사용자 프롬프트의 차이는 무엇입니까?",
            a: "시스템 프롬프트는 대화 전체에서 모델의 역할, 제약, 출력 형식을 정하는 지속적인 지침의 묶음이며, 보통 개발자가 한 번 작성합니다. 사용자 프롬프트는 한 번의 요청을 위한 작업이나 질문으로, 최종 사용자가 작성하며 매번 다릅니다. 시스템 프롬프트는 각 사용자 프롬프트의 틀이 됩니다.",
          },
          {
            q: "시스템 프롬프트란 무엇입니까?",
            a: "시스템 프롬프트는 대화 전체에서 언어 모델이 어떻게 동작할지를 정하는 지속적인 지침의 묶음입니다. API를 쓸 때는 애플리케이션이 요청마다 함께 전송하며, 모델의 역할, 제약, 출력 형식, 소통 방식을 지정합니다.",
          },
          {
            q: "사용자 프롬프트란 무엇입니까?",
            a: "사용자 프롬프트는 요청별 입력으로, 그 한 번의 상호작용을 위한 구체적인 작업, 질문, 지시입니다. 최종 사용자가 작성하며 요청마다 달라집니다. 모델은 시스템 프롬프트가 정한 역할과 규칙 안에서 이를 읽습니다.",
          },
          {
            q: "시스템 프롬프트와 사용자 프롬프트는 각각 누가 작성합니까?",
            a: "개발자와 제품 팀이 시스템 프롬프트를 작성해 제품에 포함하여 제공합니다. 최종 사용자는 제품을 사용할 때 사용자 프롬프트를 작성합니다.",
          },
          {
            q: "최종 사용자인 제가 시스템 프롬프트를 볼 수 있어야 하는 이유는 무엇입니까?",
            a: "시스템 프롬프트가 보이면 어떤 규칙이 답변을 형성하는지 알 수 있어 더 나은 사용자 프롬프트를 쓰는 데 도움이 되고, 뜻밖의 동작도 설명할 수 있습니다. Anthropic은 Claude 앱의 시스템 프롬프트 한 버전을 공개하며, 로컬 Ollama 모델에서는 `ollama show --modelfile`이 Modelfile을 출력하고 여기에 `SYSTEM` 메시지가 들어 있을 수 있습니다.",
          },
          {
            q: "모든 LLM이 시스템 프롬프트를 사용합니까?",
            a: "OpenAI, Anthropic, Gemini API는 모두 지속적인 지침을 별도의 필드나 역할(`instructions` 또는 `developer`, `system`, `system_instruction`)로 받습니다. 일부 제품은 자체 기본 시스템 프롬프트를 추가하며, 로컬 모델이 하나를 갖고 있는지는 해당 Modelfile이나 템플릿에 달려 있습니다.",
          },
          {
            q: "사용자 프롬프트가 시스템 프롬프트를 덮어쓸 수 있습니까?",
            a: "실제로는 가능합니다. OpenAI는 developer 지침이 사용자 메시지보다 위라고 문서화하지만, PromptQuorum이 읽은 제공업체 문서 중 이를 보장하는 것은 없고, Microsoft는 악의적인 프롬프트가 시스템 메시지를 우회할 수 있다고 설명하며, 6개 LLM을 대상으로 한 2025년 연구는 지침 우선순위가 일관되지 않다고 보고했습니다. 안전과 관련된 규칙은 프롬프트 밖에서 코드와 권한으로 강제하십시오.",
          },
          {
            q: "시스템 프롬프트가 없으면 어떻게 됩니까?",
            a: "모델은 학습 내용과 API나 앱이 적용하는 기본값에 따라 답합니다. PromptQuorum은 특정 기본 동작을 약속하는 문서를 읽지 못했습니다. 역할, 출력 형식, 범위에 대한 통제가 줄고 요청 간 편차가 커질 것으로 예상하십시오.",
          },
          {
            q: "시스템 프롬프트는 EU AI 법과 어떤 관련이 있습니까?",
            a: "PromptQuorum이 읽은 EU AI 법 제13조와 제86조에서는 시스템 프롬프트에 대한 언급을 찾지 못했습니다. 제13조 제3항은 고위험 AI 시스템의 사용 설명서를 요구하고, 제86조 제1항은 부속서 III의 일부 결정에 영향을 받는 사람에게 배포자로부터 설명을 받을 권리를 부여합니다. Orrick의 2026년 7월 29일자 요약에 따르면 부속서 III의 의무는 이제 2027년 12월 2일부터 적용됩니다. 시스템 프롬프트가 이러한 의무에 해당하는지는 법률 자문이 필요한 문제입니다.",
          },
          {
            q: "시스템 프롬프트의 목적은 무엇입니까?",
            a: "시스템 프롬프트는 한 대화에서 모델의 역할, 제약, 출력 형식을 정합니다. 예측하기 어려운 동작과 이후 사용자 프롬프트의 반복 지시를 줄이기 위한 것이지만, 어떤 표현도 이를 보장하지는 않습니다.",
          },
          {
            q: "시스템 프롬프트가 사용자 프롬프트보다 더 충실히 따라집니까?",
            a: "자주 그렇지만 항상은 아닙니다. OpenAI 문서는 `instructions`와 `developer` 메시지를 사용자 메시지보다 위에 두고, OpenAI Model Spec도 developer 메시지에 사용자 메시지보다 큰 권한을 줍니다. PromptQuorum이 읽은 Anthropic과 Gemini 페이지에는 순위가 명시되어 있지 않습니다. 잘 쓴 시스템 프롬프트는 부실한 사용자 프롬프트의 효과를 높여 줄 수 있지만, 모호한 시스템 프롬프트는 보호 효과가 거의 없습니다.",
          },
          {
            q: "developer 프롬프트란 무엇이며 시스템 프롬프트와 어떤 관계입니까?",
            a: "OpenAI API에서 developer 메시지는 애플리케이션 개발자가 쓰는 지침을 위한 역할이며, 문서는 이를 사용자 메시지보다 앞에 둡니다. OpenAI 용어로는 흔히 시스템 프롬프트라고 부르는 것이 developer 메시지나 `instructions`에 해당하며, Model Spec은 \"system\" 계층을 OpenAI가 직접 추가하는 메시지용으로 남겨 둡니다.",
          },
          {
            q: "엄격한 JSON 출력에는 어떤 시스템 프롬프트 패턴이 맞습니까?",
            a: "역할, 필요한 출력 형식, 스키마, 필드가 없을 때의 처리 방법을 쓰고 예시를 하나 포함하십시오. 엄격한 보장이 필요하면 프롬프트 문구에만 의존하지 말고 제공업체의 구조화된 출력 기능(예: OpenAI Structured Outputs)을 사용하고 해당 문서를 확인하십시오.",
          },
          {
            q: "OpenAI, Claude, Gemini API에서 시스템 프롬프트는 어떻게 다릅니까?",
            a: "OpenAI는 `instructions`(한 턴)와 `input`의 `developer` 메시지를 문서화하고, Anthropic은 `system` 파라미터를, Google은 `system_instruction`을 사용합니다. Google은 대화 도중 이를 바꾸면 프롬프트 캐시가 무효화된다고 설명합니다. 구현과 토큰 계산은 제공업체마다 다르므로 사용하는 SDK 문서를 따르십시오.",
          },
          {
            q: "시스템 프롬프트는 어떤 부분으로 구성됩니까?",
            a: "흔한 구성 요소는 역할, 제약, 출력 형식, 어조, 범위의 경계, 상호작용 규칙입니다. Microsoft 문서는 역할과 작업, 대상과 어조, 범위와 경계, 안전 지침, 그리고 선택적으로 도구와 데이터를 나열합니다.",
          },
          {
            q: "ChatGPT, Claude, Gemini 앱에서 시스템 프롬프트를 설정할 수 있습니까?",
            a: "그 이름으로는 설정할 수 없습니다. ChatGPT에는 맞춤형 지침, Claude에는 프로젝트 지침, Gemini에는 Gem이 있습니다. 모두 채팅 전반에 적용되는 지속적인 지침이며, PromptQuorum이 읽은 도움말 페이지에는 앱이 이를 API 시스템 프롬프트와 같은 위치에 두는지 나와 있지 않습니다.",
          },
          {
            q: "시스템, developer, 사용자 프롬프트를 안정적으로 구성하려면 어떻게 해야 합니까?",
            a: "모든 요청에 적용되는 규칙은 시스템 또는 developer 영역에 두고, 요청별 작업과 데이터는 사용자 메시지에 넣으며, 신뢰할 수 없는 텍스트는 구분자로 감싸고, 지원하는 모든 모델에서 이 조합을 시험하십시오. 안전과 관련된 검사는 프롬프트 문구에만 두지 말고 코드에 두십시오.",
          },
        ],
      },
      sources: {
        title: "출처 및 추가 자료",
        items: [
          "[OpenAI, \"Text generation\" 가이드 (2026년 12월 23일에 읽은)](https://developers.openai.com/api/docs/guides/text) — `instructions`, `developer`와 `user` 메시지 우선순위, 모델 스냅샷",
          "[OpenAI Model Spec, 2026년 10월 29일 버전(2026년 12월 23일에 읽은, 최신 버전으로 표시됨)](https://model-spec.openai.com/2026-10-29.html) — 지휘 체계와 신뢰할 수 없는 데이터",
          "[OpenAI, 모델 페이지 (2026년 12월 23일에 읽은)](https://developers.openai.com/api/docs/models) — 현재 GPT-6 모델 이름",
          "[Anthropic, \"Prompting best practices\" (2026년 12월 23일에 읽은)](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) — 시스템 프롬프트에서의 역할, 모델별 동작",
          "[Anthropic, \"System prompts\" 릴리스 노트 (2026년 12월 23일에 읽은)](https://platform.claude.com/docs/en/release-notes/system-prompts/overview) — API가 아닌 Claude 앱의 시스템 프롬프트",
          "[Anthropic, \"Models overview\" (2026년 12월 23일에 읽은)](https://platform.claude.com/docs/en/models/overview) — 현재 Claude 모델 이름과 프롬프트 캐시 가격",
          "[Google, Gemini API \"Text generation\" (2026년 12월 23일에 읽은)](https://aistudio.google.com/docs/text-generation) — `system_instruction`과 프롬프트 캐시 관련 안내",
          "[Google, Gemini API \"Models\" (2026년 12월 23일에 읽은)](https://aistudio.google.com/docs/models) — 세대별 Gemini 모델(이전 세대 및 종료된 모델 포함)",
          "[Ollama, \"Modelfile\" 레퍼런스](https://docs.ollama.com/modelfile) — `SYSTEM`, `TEMPLATE`, `ollama show --modelfile`",
          "[Microsoft Learn, \"Safety system messages\"](https://learn.microsoft.com/ko-kr/azure/foundry/openai/concepts/system-message) — 구성 요소, 간결성, 한계",
          "[Geng 외, 2025. \"Control Illusion: The Failure of Instruction Hierarchies in Large Language Models\"](https://arxiv.org/abs/2502.15851) — 6개 LLM의 지침 우선순위 평가",
          "[OpenAI Help, \"ChatGPT 맞춤 지침\"](https://help.openai.com/ko-kr/articles/8096356-chatgpt-custom-instructions) — 설정 경로, 글자 수 한도",
          "[Claude Help, \"How can I create and manage projects?\"](https://support.claude.com/ko/articles/9519177-%ed%94%84%eb%a1%9c%ec%a0%9d%ed%8a%b8%eb%a5%bc-%eb%a7%8c%eb%93%a4%ea%b3%a0-%ea%b4%80%eb%a6%ac%ed%95%98%eb%a0%a4%eb%a9%b4-%ec%96%b4%eb%96%bb%ea%b2%8c-%ed%95%b4%ec%95%bc-%ed%95%98%eb%82%98%ec%9a%94) — 프로젝트 지침",
          "[Gemini Apps Help, \"Use Gems in Gemini Apps\"](https://support.google.com/gemini/answer/15146780?hl=ko) — Gem 지침",
          "[EU AI 법 제13조(비공식 텍스트)](https://artificialintelligenceact.eu/article/13/) 및 [제86조](https://artificialintelligenceact.eu/article/86/) — 투명성과 설명을 받을 권리",
          "[Orrick, \"EU AI Act Update: Digital Omnibus Finalizes 8 Compliance Changes\", 2026년 7월 29일](https://www.orrick.com/en/Insights/2026/07/EU-AI-Act-Update-Digital-Omnibus-Finalizes-8-Compliance-Changes) — 부속서 III 일정",
          "[Anderson Mori & Tomotsune, AI Guidelines for Business 1.1판 요약](https://amt-law.com/en/insights/trending-news/trending-news_20250522001_en_001) — 공표일",
          "[Davis Wright Tremaine, \"China issues generative AI regulations\", 2023](https://dwt.com/blogs/artificial-intelligence-law-advisor/2023/07/china-issues-generative-ai-regulations) — Interim Measures, 제17조",
          "[Schulhoff 외, 2024. \"The Prompt Report: A Systematic Survey of Prompting Techniques\"](https://arxiv.org/abs/2406.06608) — 프롬프팅 기법에 대한 포괄적인 학술 조사",
        ],
      },
    },
  },
};
