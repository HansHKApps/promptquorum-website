// PromptLayer vs Mirascope vs PromptPerfect comparison
// Slug: promptlayer-vs-mirascope-vs-promptperfect
// Written: 2026-08-27

import { authorPerson } from "@/lib/author";
import type { Language } from "@/lib/blog/blogContent";
import type { PEArticle } from "@/lib/prompt-engineering/types";

export const article: Partial<Record<Language, PEArticle>> = {
  en: {
    theme: 'Tools & Platforms',
    designSkin: 'hub',
    heroImage: '/images/promptlayer-vs-mirascope-vs-promptperfect-overview-hero-en.webp',
    title: 'PromptLayer vs Mirascope vs PromptPerfect (2026)',
    seoTitle: 'PromptLayer vs Mirascope (2026): Features and Alternatives',
    metaDescription: 'PromptLayer ($49/mo Pro) logs and versions prompts. Mirascope is a free MIT library for LLM code. PromptPerfect shut down in 2026. See alternatives.',
    intro: '**PromptLayer is a hosted platform that logs, versions and evaluates prompts (free tier, Pro $49/month). Mirascope is a free, MIT-licensed library for writing typed LLM code. PromptPerfect, a prompt rewriting service, is no longer available: its official notice set September 1, 2026 as the end date.**',
    publishDate: '2026-04-10',
    dateModified: '2026-12-11',
    readTime: '8 min read',
    educationalLevel: 'Intermediate',
    audience: 'Prompt engineers and developers choosing between PromptLayer, Mirascope, and PromptPerfect',
    primaryTerm: 'PromptLayer vs Mirascope vs PromptPerfect',
    aboutTopics: [
      'Prompt Management',
      'LLM Observability',
      'Prompt Optimization',
    ],
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    lastFactChecked: '2026-12-11',
    leadAnswerBlock: '**Pick PromptLayer to log, version and evaluate prompts on a hosted platform. Pick Mirascope to write typed LLM code in Python with a free MIT library. PromptPerfect shut down after September 1, 2026, so it is no longer an option.**',
    toc: [
      {
        label: 'What PromptLayer, Mirascope, and PromptPerfect Each Do',
        anchor: '#what-is',
      },
      {
        label: 'How We Compared These Tools',
        anchor: '#evaluation-criteria',
      },
      {
        label: 'PromptLayer: LLM Observability and Prompt Versioning',
        anchor: '#promptlayer',
      },
      {
        label: 'Mirascope: Type-Safe Python SDK for LLM Apps',
        anchor: '#mirascope',
      },
      {
        label: 'PromptPerfect: Shut Down in 2026',
        anchor: '#promptperfect',
      },
      {
        label: 'Head-to-Head: All 3 Tools Compared',
        anchor: '#comparison-table',
      },
      {
        label: 'Tool Selection by Use Case',
        anchor: '#which-tool',
      },
      {
        label: 'Regional Considerations',
        anchor: '#regional-context',
      },
      {
        label: 'Common Mistakes',
        anchor: '#common-mistakes',
      },
      {
        label: 'How to Choose',
        anchor: '#how-to-choose',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: 'Related Reading',
        anchor: '#related-reading',
      },
      {
        label: 'Sources',
        anchor: '#sources',
      },
    ],
    quickFacts: [
      'PromptLayer Free: 5 users, 2,500 requests/month, 10 prompts; Pro: $49/month',
      'PromptLayer Team: $500/month, 25 users, 100,000+ requests/month',
      'Mirascope library: MIT license, no license fee; version 2.8.2 released October 22, 2026',
      'Mirascope is a Python library; a TypeScript package is published as an alpha',
      'PromptPerfect: no longer available after September 1, 2026, according to its official notice',
      'PromptLayer lists OpenAI, Anthropic, Google, Amazon Bedrock, Mistral, Cohere and other providers',
    ],
    sections: {
      keyTakeaways: {
        isTldr: true,
        items: [
          'PromptLayer is the hosted option of the three: request logs, prompt versions, A/B releases and evaluations.',
          'Mirascope is a free, open-source library for developers who want typed LLM calls in their own code.',
          'PromptPerfect is shut down. Its official notice says it is no longer available after September 1, 2026, following the Elastic acquisition of Jina AI.',
          'PromptLayer and Mirascope solve different problems and can be used together.',
          'PromptLayer includes evaluation features. For eval-focused tools, compare Braintrust or Promptfoo.',
          'Common alternatives: Pydantic AI, Instructor or LangChain for Mirascope; Langfuse, LangSmith or Braintrust for PromptLayer.',
        ],
      },
      whatIs: {
        id: 'what-is',
        title: 'What PromptLayer, Mirascope, and PromptPerfect Each Do',
        content: [
          '**PromptLayer, Mirascope and PromptPerfect addressed three different problems.** PromptLayer records your LLM requests and manages prompt templates. Mirascope is a library that turns LLM calls into typed functions. PromptPerfect took a prompt and returned a rewritten version, until the service ended in 2026.',
          'The difference is the stage of work. PromptLayer shows how each prompt version behaves in use. Mirascope structures the code that sends the prompt. PromptPerfect edited the wording of the prompt itself.',
          'For a broader ranking, see [Best Prompt Engineering Tools 2026](/prompt-engineering/best-prompt-engineering-tools-2026). For evaluation and CI/CD tools, see [Braintrust vs PromptHub vs Vellum vs Promptfoo](/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo).',
        ],
        snippets: [
          {
            type: 'in-one-sentence',
            text: 'PromptLayer is a hosted prompt platform, Mirascope is a code library, and PromptPerfect was a prompt rewriter that has shut down.',
          },
          {
            type: 'in-plain-terms',
            text: 'PromptLayer is the logbook (what did the model get and return?), Mirascope is the toolbox for writing the code, and PromptPerfect was the editing assistant that is no longer offered.',
          },
        ],
      },
      evaluationCriteria: {
        id: 'evaluation-criteria',
        title: 'How We Compared These Tools',
        content: [
          '**This comparison covers five criteria: primary use case, integration method, provider support, observability and pricing.** It is based on vendor documentation, pricing pages and public repositories, not on hands-on testing.',
          'In short: PromptLayer for a hosted prompt log and registry, Mirascope for typed LLM code, and neither of them if you only want automatic prompt rewriting.',
        ],
        columns: [
          'Criterion',
          'What It Measures',
          'Why It Matters',
        ],
        rows: [
          {
            Criterion: 'Primary use case',
            'What It Measures': 'The core workflow problem the tool solves',
            'Why It Matters': 'These tools solve different problems — buying the wrong one wastes budget and setup time',
          },
          {
            Criterion: 'Integration method',
            'What It Measures': 'SDK wrapper, Python library, or web UI',
            'Why It Matters': 'Determines who on the team can use it and how much setup is required',
          },
          {
            Criterion: 'LLM provider support',
            'What It Measures': 'Which models and APIs are supported natively',
            'Why It Matters': 'Teams switching providers or using multiple models need broad support',
          },
          {
            Criterion: 'Observability',
            'What It Measures': 'Whether the tool logs, tracks cost, and surfaces production errors',
            'Why It Matters': 'Production debugging and cost control require real-time visibility into LLM calls',
          },
          {
            Criterion: 'Pricing',
            'What It Measures': 'Free tier limits and paid plan starting costs',
            'Why It Matters': 'Budget predictability for small teams; free tiers determine when paid upgrade is needed',
          },
        ],
      },
      promptlayer: {
        id: 'promptlayer',
        title: 'PromptLayer: LLM Observability and Prompt Versioning',
        content: [
          '**PromptLayer is a hosted platform for prompt management, request logging and evaluation.** It offers Python and JavaScript SDKs. You can run a stored template with `client.run(prompt_name="support-reply", input_variables={...})`, or report calls you make directly to a provider with `log_request`.',
          'Request logs record inputs, outputs, model and latency. A/B releases split traffic between prompt versions by percentage or user segment. Evaluations score outputs with datasets, LLM-as-judge, human grading or code checks, and can run automatically on each new prompt version.',
          'Prompt templates are stored by name and version, so non-engineers can edit them in the web interface without a code deployment.',
        ],
        items: [
          'Free: $0, 5 users, 2,500 requests/month, 10 prompts, 10 playground runs/day',
          'Pro: $49/month, 5 users, 2,500+ requests ($0.003 per extra transaction), unlimited prompts',
          'Team: $500/month, 25 users, 100,000+ requests ($0.002 per extra transaction), webhooks',
          'Enterprise: custom price, SSO, RBAC, deployment approvals, HIPAA with BAA, EU cloud or self-hosted on GCP/AWS/Azure',
          'Providers include OpenAI, Azure OpenAI, Anthropic, Google, Amazon Bedrock, OpenRouter, Mistral and Cohere',
        ],
        callouts: [
          {
            type: 'warning',
            label: 'Check the Integration First',
            text: 'Calls are logged when you run them through PromptLayer or report them to it. If your application calls a provider directly, plan the logging code before you choose a paid plan.',
          },
        ],
      },
      mirascope: {
        id: 'mirascope',
        title: 'Mirascope: Type-Safe Python SDK for LLM Apps',
        content: [
          '**Mirascope is an open-source library that defines LLM calls as typed functions.** In the current 2.x API you decorate a Python function with `@llm.call("provider/model")`, return the prompt text, and call the function. Passing a Pydantic model as `format` returns structured, validated output.',
          'Built-in providers include OpenAI, Anthropic, Google, Together, Groq, Ollama and MLX. The model string selects the provider, so switching models usually means changing that one string.',
          'The library also includes tracing and versioning decorators (`ops.trace`, `ops.version`) based on OpenTelemetry, so you can send traces to a backend of your choice. It is code you run yourself, not a prompt editor for non-developers.',
        ],
        items: [
          'License: MIT, no license fee for the library',
          'Languages: Python 3.10 or later; TypeScript package in alpha',
          'Structured output: Pydantic models',
          'Tracing and versioning through OpenTelemetry-based decorators',
          'Supports tool calls, agents, streaming and async',
        ],
        callouts: [
          {
            type: 'tip',
            label: 'What You Pay For',
            text: 'The library is free under the MIT license. You still pay the model provider for API usage, and any hosted service you connect, including services offered by the Mirascope project, has its own terms.',
          },
        ],
      },
      promptperfect: {
        id: 'promptperfect',
        title: 'PromptPerfect: Shut Down in 2026',
        content: [
          '**PromptPerfect is no longer available.** The official notice on the product site reads: "Following Jina AI\'s acquisition by Elastic in October 2025, PromptPerfect will no longer be available after September 1, 2026."',
          'The service rewrote prompts for text and image models through a web interface and an API. No code was needed to use the web interface.',
          'If you relied on it, the closest replacements depend on the job: ask a current chat model to critique and rewrite your prompt, or use an optimization library such as [DSPy](https://github.com/stanfordnlp/dspy) if you write code.',
        ],
        items: [
          'Status: no longer available after September 1, 2026',
          'Former free tier: 10 optimizations/day',
          'Former Pro plan: $19.99/month, 500 optimizations/day',
          'Former Pro Max plan: $99.99/month, 1,500 optimizations/day',
          'Former targets: text models and image models such as Midjourney and Stable Diffusion',
        ],
        callouts: [
          {
            type: 'warning',
            label: 'Do Not Plan Around PromptPerfect',
            text: 'Do not start new workflows on PromptPerfect. Remove its API calls from existing scripts and keep a copy of any prompts you still have.',
          },
          {
            type: 'warning',
            label: 'Compare Rewrites Yourself',
            text: 'Whatever replaces it, test the rewritten prompt against the original on the same inputs. A longer prompt is not automatically a better one.',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Head-to-Head: All 3 Tools Compared',
        content: [
          '**PromptLayer and Mirascope differ in who uses them, how they integrate and what they cost.** The PromptPerfect column shows its former offer for reference.',
        ],
        columns: [
          'Feature',
          '[PromptLayer](https://www.promptlayer.com)',
          '[Mirascope](https://mirascope.com)',
          '[PromptPerfect](https://promptperfect.jina.ai)',
        ],
        rows: [
          {
            Feature: 'Primary use case',
            PromptLayer: 'Prompt platform',
            Mirascope: 'LLM app development',
            PromptPerfect: 'Prompt rewriting (ended)',
          },
          {
            Feature: 'Integration method',
            PromptLayer: 'SDK + web platform',
            Mirascope: 'Python library',
            PromptPerfect: 'Was web UI + API',
          },
          {
            Feature: 'Target user',
            PromptLayer: 'Engineering + product teams',
            Mirascope: 'Developers',
            PromptPerfect: 'Was creators, non-developers',
          },
          {
            Feature: 'LLM provider support',
            PromptLayer: 'OpenAI, Anthropic, Google + more',
            Mirascope: 'OpenAI, Anthropic, Google + more',
            PromptPerfect: 'No longer available',
          },
          {
            Feature: 'Production logging',
            PromptLayer: 'Yes, hosted',
            Mirascope: 'Tracing via OpenTelemetry',
            PromptPerfect: 'No',
          },
          {
            Feature: 'Free tier',
            PromptLayer: '2,500 requests/month',
            Mirascope: 'Library is free (MIT)',
            PromptPerfect: 'No longer available',
          },
          {
            Feature: 'Paid starting price',
            PromptLayer: '$49/month (Pro)',
            Mirascope: '$0 for the library',
            PromptPerfect: 'Was $19.99/month',
          },
        ],
        callouts: [
          {
            type: 'insight',
            label: 'They Can Work Together',
            text: 'A development team can write its calls with Mirascope and use PromptLayer as the hosted log and prompt registry. Neither requires the other.',
          },
        ],
      },
      whichTool: {
        id: 'which-tool',
        title: 'Tool Selection by Use Case',
        content: [
          '**Choose PromptLayer if you want a hosted place to log requests, version prompts, let non-engineers edit them and evaluate changes.**',
          '**Choose Mirascope if you write Python and want typed, testable, provider-independent LLM calls without a subscription for the library.**',
          '**If you were looking for PromptPerfect, use a chat model to rewrite prompts, or DSPy for programmatic optimization.**',
          '**To check whether a prompt works across providers, [PromptQuorum](/features) sends the same prompt to several AI models side by side.**',
          'PromptLayer is a weaker fit if data must not leave your infrastructure and you do not want an Enterprise contract. Mirascope is a weaker fit if your team does not write code.',
          'For a team workflow with review ownership and CI/CD gates, see [Prompt Engineering Setup for Small Teams](/prompt-engineering/prompt-engineering-setup-small-teams).',
        ],
      },
      regionalContext: {
        id: 'regional-context',
        title: 'Regional Considerations for PromptLayer, Mirascope, and PromptPerfect',
        content: [
          '**Where your prompts are processed matters if they contain personal data.** According to its pricing page, PromptLayer hosts the Free, Pro and Team plans in the US; EU cloud hosting and self-hosting are Enterprise options. The vendor states SOC 2 Type 2, GDPR, HIPAA and CCPA compliance.',
          'Mirascope runs inside your own application. Prompts still go to whichever model provider you call, unless you use a local model, for example through Ollama.',
          'Under GDPR, sending personal data to a provider outside the EU needs a legal basis for the transfer and usually a data processing agreement. Similar rules exist elsewhere. This is general information, not legal advice.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Common Mistakes',
        content: [
          'The most common mistake is choosing a tool for a problem you do not have yet.',
        ],
        numberedItems: [
          'Building on PromptPerfect. The service is no longer available, even though older tool lists still mention it.',
          'Treating Mirascope and PromptLayer as substitutes. One is a code library, the other a hosted platform.',
          'Assuming a library keeps data local. With Mirascope your prompts still reach the model provider you call.',
          'Following old code examples. Tutorials written for Mirascope 1.x use different decorators than the 2.x API.',
          'Reading only the monthly price. PromptLayer paid plans also bill usage above the included volume.',
        ],
      },
      howToChoose: {
        id: 'how-to-choose',
        title: 'How to Choose',
        content: [
          '**Answer three questions: Do you need a hosted dashboard? Do you write code? Do prompts contain sensitive data?**',
        ],
        numberedItems: [
          'If non-engineers need to edit and track prompts, start with the PromptLayer free tier.',
          'If you write Python and want typed LLM calls, add Mirascope to your project.',
          'If you only want a prompt rewritten, use a chat model; PromptPerfect is no longer offered.',
          'If you need systematic evaluation, try PromptLayer evaluations or compare Braintrust and Promptfoo.',
          'If data must stay on your own infrastructure, use Mirascope with a local model, or ask about PromptLayer self-hosting.',
        ],
        callouts: [
          {
            type: 'tip',
            label: 'Free-First Path',
            text: 'Start with Mirascope (free library) for the code and add the PromptLayer free tier (2,500 requests/month) when you want a shared log and prompt registry. Model API usage is billed separately by your provider.',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'What is PromptLayer used for?',
            a: 'PromptLayer logs LLM requests, stores and versions prompt templates, splits traffic between versions and runs evaluations. Teams use it to see what a prompt did in production and to change prompts without a code deployment.',
          },
          {
            q: 'What are the best Mirascope alternatives?',
            a: 'The usual alternatives are Pydantic AI for typed agents, Instructor for structured output, LangChain for larger orchestration workflows, and the official OpenAI or Anthropic SDKs if you use a single provider.',
          },
          {
            q: 'What are the best PromptLayer alternatives?',
            a: 'Langfuse, LangSmith and Braintrust are common alternatives for logging, prompt management and evaluation. Compare hosting options, self-hosting and pricing on each vendor\'s own site.',
          },
          {
            q: 'Is PromptPerfect still available?',
            a: 'No. The official notice says PromptPerfect is no longer available after September 1, 2026, following the acquisition of Jina AI by Elastic in October 2025.',
          },
          {
            q: 'What can I use instead of PromptPerfect?',
            a: 'For manual work, ask a current chat model to critique and rewrite your prompt, then test both versions. Developers can use DSPy, an open-source library that optimizes prompts against a metric.',
          },
          {
            q: 'Should I choose PromptLayer or Mirascope?',
            a: 'Choose PromptLayer for a hosted log, prompt registry and evaluations. Choose Mirascope for writing typed LLM code. They can be used together.',
          },
          {
            q: 'Is Mirascope better than LangChain?',
            a: 'It depends on the task. Mirascope is a thinner layer around model calls; LangChain offers a broader set of components for agents and workflows.',
          },
          {
            q: 'Which providers does Mirascope support?',
            a: 'Built-in providers include OpenAI, Anthropic, Google, Together, Groq, Ollama and MLX, among others. The Mirascope documentation has the current list.',
          },
        ],
      },
      relatedReading: {
        title: 'Related Reading',
        items: [
          '[Braintrust vs PromptHub vs Vellum vs Promptfoo (2026) — a 4-tool comparison covering eval, CI/CD, A/B testing, and version control](/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo)',
          '[Best Prompt Engineering Tools 2026 — a ranked overview of 10+ tools across all prompt workflow categories](/prompt-engineering/best-prompt-engineering-tools-2026)',
          '[Prompt Engineering Setup for Small Teams — roles, review workflows, and tooling decisions for 2–10 person teams](/prompt-engineering/prompt-engineering-setup-small-teams)',
          '[How to Evaluate Prompt Quality — metrics, scoring functions, and frameworks for measuring LLM output accuracy and relevance](/prompt-engineering/how-to-evaluate-prompt-quality)',
        ],
      },
      sources: {
        title: 'Sources',
        items: [
          '[PromptLayer Pricing](https://www.promptlayer.com/pricing): plans, limits and hosting options.',
          '[PromptLayer Documentation](https://docs.promptlayer.com): SDKs, supported providers, A/B releases and evaluations.',
          '[Mirascope GitHub Repository](https://github.com/Mirascope/mirascope): source code, MIT license and releases.',
          '[Mirascope on PyPI](https://pypi.org/project/mirascope/): current Python version and requirements.',
          '[PromptPerfect product site](https://promptperfect.jina.ai): official end-of-service notice.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'PromptLayer vs Mirascope vs PromptPerfect (2026)',
      description: 'PromptLayer is a hosted prompt platform, Mirascope is a free library for typed LLM code, and PromptPerfect shut down in 2026. Features, pricing and alternatives.',
      datePublished: '2026-04-10',
      dateModified: '2026-12-11',
      author: authorPerson(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      url: 'https://www.promptquorum.com/prompt-engineering/promptlayer-vs-mirascope-vs-promptperfect',
      inLanguage: 'en',
      about: [
        {
          '@type': 'Thing',
          name: 'Prompt Management',
        },
        {
          '@type': 'Thing',
          name: 'LLM Observability',
        },
        {
          '@type': 'SoftwareApplication',
          name: 'PromptLayer',
        },
        {
          '@type': 'SoftwareApplication',
          name: 'Mirascope',
        },
        {
          '@type': 'SoftwareApplication',
          name: 'PromptPerfect',
        },
      ],
      proficiencyLevel: 'Intermediate',
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: [
          '.article-intro',
          '.key-takeaways',
        ],
      },
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'PromptLayer vs Mirascope vs PromptPerfect: Tool Comparison',
      inLanguage: 'en',
      url: 'https://www.promptquorum.com/prompt-engineering/promptlayer-vs-mirascope-vs-promptperfect',
      numberOfItems: 3,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'PromptLayer',
          description: 'Hosted platform for request logging, prompt versioning, A/B releases and evaluations',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Mirascope',
          description: 'Open-source library for typed LLM calls with Pydantic structured output',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'PromptPerfect',
          description: 'Former prompt rewriting service, no longer available after September 1, 2026',
        },
      ],
    },
  },
  de: {
    theme: 'Tools & Plattformen',
    designSkin: 'hub',
    heroImage: '/images/promptlayer-vs-mirascope-vs-promptperfect-overview-hero-de.webp',
    title: 'PromptLayer vs Mirascope vs PromptPerfect (2026)',
    seoTitle: 'PromptLayer vs Mirascope 2026: Vergleich und Alternativen',
    metaDescription: 'PromptLayer (Pro $49/Monat) protokolliert und versioniert Prompts, Mirascope ist eine freie MIT-Bibliothek, PromptPerfect wurde 2026 eingestellt.',
    intro: '**PromptLayer ist eine gehostete Plattform, die Prompts protokolliert, versioniert und evaluiert (Gratis-Tarif, Pro $49/Monat). Mirascope ist eine kostenlose Bibliothek unter MIT-Lizenz für typisierten LLM-Code. PromptPerfect, ein Dienst zum Umschreiben von Prompts, ist nicht mehr verfügbar: Der offizielle Hinweis nennt den 1. September 2026 als Ende.**',
    publishDate: '2026-04-10',
    dateModified: '2026-12-11',
    readTime: '8 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    audience: 'Prompt-Engineers und Entwickler, die zwischen PromptLayer, Mirascope und PromptPerfect wählen',
    primaryTerm: 'PromptLayer vs Mirascope vs PromptPerfect',
    aboutTopics: [
      'Prompt Management',
      'LLM Observability',
      'Prompt Optimization',
    ],
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    lastFactChecked: '2026-12-11',
    leadAnswerBlock: '**Wählen Sie PromptLayer, um Prompts auf einer gehosteten Plattform zu protokollieren, zu versionieren und zu evaluieren. Wählen Sie Mirascope, um mit einer freien MIT-Bibliothek typisierten LLM-Code in Python zu schreiben. PromptPerfect wurde nach dem 1. September 2026 eingestellt und scheidet aus.**',
    toc: [
      {
        label: 'Was PromptLayer, Mirascope und PromptPerfect jeweils können',
        anchor: '#what-is',
      },
      {
        label: 'Wie wir diese Tools verglichen haben',
        anchor: '#evaluation-criteria',
      },
      {
        label: 'PromptLayer: LLM-Observability und Prompt-Versionierung',
        anchor: '#promptlayer',
      },
      {
        label: 'Mirascope: Type-Safe Python-SDK für LLM-Apps',
        anchor: '#mirascope',
      },
      {
        label: 'PromptPerfect: 2026 eingestellt',
        anchor: '#promptperfect',
      },
      {
        label: 'Direktvergleich: Alle 3 Tools auf einen Blick',
        anchor: '#comparison-table',
      },
      {
        label: 'Tool-Auswahl nach Anwendungsfall',
        anchor: '#which-tool',
      },
      {
        label: 'Regionale Hinweise',
        anchor: '#regional-context',
      },
      {
        label: 'Typische Fehler',
        anchor: '#common-mistakes',
      },
      {
        label: 'Wie Sie das richtige Tool wählen',
        anchor: '#how-to-choose',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: 'Weiterführende Links',
        anchor: '#related-reading',
      },
      {
        label: 'Quellen',
        anchor: '#sources',
      },
    ],
    quickFacts: [
      'PromptLayer Free: 5 Nutzer, 2.500 Anfragen/Monat, 10 Prompts; Pro: $49/Monat',
      'PromptLayer Team: $500/Monat, 25 Nutzer, 100.000+ Anfragen/Monat',
      'Mirascope-Bibliothek: MIT-Lizenz, keine Lizenzgebühr; Version 2.8.2 vom 22. Oktober 2026',
      'Mirascope ist eine Python-Bibliothek; ein TypeScript-Paket gibt es als Alpha',
      'PromptPerfect: laut offiziellem Hinweis nach dem 1. September 2026 nicht mehr verfügbar',
      'PromptLayer nennt OpenAI, Anthropic, Google, Amazon Bedrock, Mistral, Cohere und weitere Anbieter',
    ],
    sections: {
      keyTakeaways: {
        isTldr: true,
        items: [
          'PromptLayer ist die gehostete Option: Anfrage-Logs, Prompt-Versionen, A/B-Releases und Evaluationen.',
          'Mirascope ist eine kostenlose Open-Source-Bibliothek für Entwickler, die typisierte LLM-Aufrufe im eigenen Code wollen.',
          'PromptPerfect ist eingestellt. Laut offiziellem Hinweis ist der Dienst nach dem 1. September 2026 nicht mehr verfügbar, nach der Übernahme von Jina AI durch Elastic.',
          'PromptLayer und Mirascope lösen unterschiedliche Probleme und lassen sich kombinieren.',
          'PromptLayer enthält Evaluationsfunktionen. Wer vor allem evaluieren will, sollte Braintrust oder Promptfoo vergleichen.',
          'Gängige Alternativen: Pydantic AI, Instructor oder LangChain statt Mirascope; Langfuse, LangSmith oder Braintrust statt PromptLayer.',
        ],
      },
      whatIs: {
        id: 'what-is',
        title: 'Was PromptLayer, Mirascope und PromptPerfect jeweils können',
        content: [
          '**PromptLayer, Mirascope und PromptPerfect lösten drei verschiedene Probleme.** PromptLayer zeichnet LLM-Anfragen auf und verwaltet Prompt-Vorlagen. Mirascope ist eine Bibliothek, die LLM-Aufrufe zu typisierten Funktionen macht. PromptPerfect nahm einen Prompt entgegen und gab eine umgeschriebene Version zurück, bis der Dienst 2026 endete.',
          'Der Unterschied liegt in der Arbeitsphase. PromptLayer zeigt, wie sich jede Prompt-Version im Einsatz verhält. Mirascope strukturiert den Code, der den Prompt sendet. PromptPerfect bearbeitete die Formulierung selbst.',
          'Eine breitere Übersicht bietet [Best Prompt Engineering Tools 2026](/de/prompt-engineering/best-prompt-engineering-tools-2026). Zu Evaluation und CI/CD siehe [Braintrust vs PromptHub vs Vellum vs Promptfoo](/de/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo).',
        ],
        snippets: [
          {
            type: 'in-one-sentence',
            text: 'PromptLayer ist eine gehostete Prompt-Plattform, Mirascope eine Code-Bibliothek, und PromptPerfect war ein Prompt-Umschreiber, der eingestellt wurde.',
          },
          {
            type: 'in-plain-terms',
            text: 'PromptLayer ist das Logbuch (was ging ans Modell, was kam zurück?), Mirascope der Werkzeugkasten für den Code, und PromptPerfect war der Lektor, den es nicht mehr gibt.',
          },
        ],
      },
      evaluationCriteria: {
        id: 'evaluation-criteria',
        title: 'Wie wir diese Tools verglichen haben',
        content: [
          '**Der Vergleich umfasst fünf Kriterien: Hauptanwendung, Integration, Anbieter-Unterstützung, Observability und Preis.** Er beruht auf Herstellerdokumentation, Preisseiten und öffentlichen Repositorys, nicht auf eigenen Tests.',
          'Kurz gesagt: PromptLayer für ein gehostetes Prompt-Log samt Register, Mirascope für typisierten LLM-Code, und keines von beiden, wenn Sie nur automatisches Umschreiben suchen.',
        ],
        columns: [
          'Kriterium',
          'Was gemessen wird',
          'Warum es wichtig ist',
        ],
        rows: [
          {
            Kriterium: 'Primärer Anwendungsfall',
            'Was gemessen wird': 'Das zentrale Workflow-Problem, das das Tool löst',
            'Warum es wichtig ist': 'Diese Tools lösen unterschiedliche Probleme — das falsche kostet Budget und Einrichtungszeit',
          },
          {
            Kriterium: 'Integrationsmethode',
            'Was gemessen wird': 'SDK-Wrapper, Python-Bibliothek oder Web-Oberfläche',
            'Warum es wichtig ist': 'Bestimmt, wer im Team es nutzen kann und wie viel Einrichtungsaufwand erforderlich ist',
          },
          {
            Kriterium: 'LLM-Provider-Unterstützung',
            'Was gemessen wird': 'Welche Modelle und APIs nativ unterstützt werden',
            'Warum es wichtig ist': 'Teams, die Provider wechseln oder mehrere Modelle nutzen, benötigen breite Unterstützung',
          },
          {
            Kriterium: 'Observability',
            'Was gemessen wird': 'Ob das Tool Aufrufe protokolliert, Kosten verfolgt und Produktionsfehler anzeigt',
            'Warum es wichtig ist': 'Debugging und Kostenkontrolle in der Produktion erfordern Echtzeit-Einblick in LLM-Aufrufe',
          },
          {
            Kriterium: 'Preisgestaltung',
            'Was gemessen wird': 'Limits des kostenlosen Tarifs und Einstiegskosten der bezahlten Pläne',
            'Warum es wichtig ist': 'Budgetsicherheit für kleine Teams; kostenlose Tarife bestimmen, wann ein Upgrade erforderlich ist',
          },
        ],
      },
      promptlayer: {
        id: 'promptlayer',
        title: 'PromptLayer: LLM-Observability und Prompt-Versionierung',
        content: [
          '**PromptLayer ist eine gehostete Plattform für Prompt-Verwaltung, Anfrage-Protokollierung und Evaluation.** Es gibt SDKs für Python und JavaScript. Gespeicherte Vorlagen führen Sie mit `client.run(prompt_name="support-reply", input_variables={...})` aus; direkte Aufrufe an einen Anbieter melden Sie mit `log_request`.',
          'Die Logs erfassen Eingaben, Ausgaben, Modell und Latenz. A/B-Releases verteilen den Traffic nach Prozentsatz oder Nutzersegment auf Prompt-Versionen. Evaluationen bewerten Ausgaben mit Datensätzen, LLM-as-Judge, menschlicher Bewertung oder Code-Prüfungen und können bei jeder neuen Version automatisch laufen.',
          'Prompt-Vorlagen werden nach Name und Version gespeichert, sodass auch Nicht-Entwickler sie in der Weboberfläche ohne Deployment ändern können.',
        ],
        items: [
          'Free: $0, 5 Nutzer, 2.500 Anfragen/Monat, 10 Prompts, 10 Playground-Läufe/Tag',
          'Pro: $49/Monat, 5 Nutzer, 2.500+ Anfragen ($0,003 je zusätzliche Transaktion), unbegrenzte Prompts',
          'Team: $500/Monat, 25 Nutzer, 100.000+ Anfragen ($0,002 je zusätzliche Transaktion), Webhooks',
          'Enterprise: individueller Preis, SSO, RBAC, Deployment-Freigaben, HIPAA mit BAA, EU-Cloud oder Self-Hosting auf GCP/AWS/Azure',
          'Anbieter u. a.: OpenAI, Azure OpenAI, Anthropic, Google, Amazon Bedrock, OpenRouter, Mistral und Cohere',
        ],
        callouts: [
          {
            type: 'warning',
            label: 'Erst die Integration prüfen',
            text: 'Protokolliert wird, was über PromptLayer läuft oder dorthin gemeldet wird. Ruft Ihre Anwendung einen Anbieter direkt auf, planen Sie den Logging-Code ein, bevor Sie einen Bezahltarif wählen.',
          },
        ],
      },
      mirascope: {
        id: 'mirascope',
        title: 'Mirascope: Type-Safe Python-SDK für LLM-Apps',
        content: [
          '**Mirascope ist eine Open-Source-Bibliothek, die LLM-Aufrufe als typisierte Funktionen definiert.** In der aktuellen 2.x-API versehen Sie eine Python-Funktion mit `@llm.call("provider/model")`, geben den Prompt-Text zurück und rufen die Funktion auf. Ein Pydantic-Modell als `format` liefert strukturierte, validierte Ausgaben.',
          'Eingebaute Anbieter sind unter anderem OpenAI, Anthropic, Google, Together, Groq, Ollama und MLX. Die Modell-Zeichenkette bestimmt den Anbieter, ein Modellwechsel bedeutet also meist nur eine geänderte Zeile.',
          'Die Bibliothek bringt außerdem Tracing- und Versionierungs-Dekoratoren (`ops.trace`, `ops.version`) auf Basis von OpenTelemetry mit; die Traces senden Sie an ein Backend Ihrer Wahl. Es ist Code, den Sie selbst betreiben, kein Prompt-Editor für Nicht-Entwickler.',
        ],
        items: [
          'Lizenz: MIT, keine Lizenzgebühr für die Bibliothek',
          'Sprachen: Python ab 3.10; TypeScript-Paket im Alpha-Stadium',
          'Strukturierte Ausgabe: Pydantic-Modelle',
          'Tracing und Versionierung über OpenTelemetry-basierte Dekoratoren',
          'Unterstützt Tool-Aufrufe, Agenten, Streaming und Async',
        ],
        callouts: [
          {
            type: 'tip',
            label: 'Wofür Sie zahlen',
            text: 'Die Bibliothek ist unter der MIT-Lizenz kostenlos. Die API-Nutzung bezahlen Sie weiterhin beim Modellanbieter, und gehostete Dienste, auch die des Mirascope-Projekts, haben eigene Bedingungen.',
          },
        ],
      },
      promptperfect: {
        id: 'promptperfect',
        title: 'PromptPerfect: 2026 eingestellt',
        content: [
          '**PromptPerfect ist nicht mehr verfügbar.** Der offizielle Hinweis auf der Produktseite lautet: "Following Jina AI\'s acquisition by Elastic in October 2025, PromptPerfect will no longer be available after September 1, 2026."',
          'Der Dienst schrieb Prompts für Text- und Bildmodelle über eine Weboberfläche und eine API um. Für die Weboberfläche war kein Code nötig.',
          'Der passende Ersatz hängt von der Aufgabe ab: Lassen Sie ein aktuelles Chat-Modell Ihren Prompt kritisieren und umschreiben, oder nutzen Sie als Entwickler eine Optimierungsbibliothek wie [DSPy](https://github.com/stanfordnlp/dspy).',
        ],
        items: [
          'Status: nach dem 1. September 2026 nicht mehr verfügbar',
          'Früherer Gratis-Tarif: 10 Optimierungen/Tag',
          'Früherer Pro-Tarif: $19,99/Monat, 500 Optimierungen/Tag',
          'Früherer Pro-Max-Tarif: $99,99/Monat, 1.500 Optimierungen/Tag',
          'Frühere Zielmodelle: Textmodelle und Bildmodelle wie Midjourney und Stable Diffusion',
        ],
        callouts: [
          {
            type: 'warning',
            label: 'Nicht mehr einplanen',
            text: 'Beginnen Sie keine neuen Abläufe mit PromptPerfect. Entfernen Sie API-Aufrufe aus bestehenden Skripten und sichern Sie Prompts, die Sie noch haben.',
          },
          {
            type: 'warning',
            label: 'Umschreibungen selbst prüfen',
            text: 'Testen Sie bei jedem Ersatz den neuen Prompt gegen das Original mit denselben Eingaben. Länger heißt nicht automatisch besser.',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Direktvergleich: Alle 3 Tools auf einen Blick',
        content: [
          '**PromptLayer und Mirascope unterscheiden sich bei Zielgruppe, Integration und Kosten.** Die Spalte PromptPerfect zeigt zum Vergleich das frühere Angebot.',
        ],
        columns: [
          'Merkmal',
          '[PromptLayer](https://www.promptlayer.com)',
          '[Mirascope](https://mirascope.com)',
          '[PromptPerfect](https://promptperfect.jina.ai)',
        ],
        rows: [
          {
            Merkmal: 'Primärer Anwendungsfall',
            PromptLayer: 'Prompt-Plattform',
            Mirascope: 'LLM-App-Entwicklung',
            PromptPerfect: 'Prompt-Umschreiben (beendet)',
          },
          {
            Merkmal: 'Integrationsmethode',
            PromptLayer: 'SDK + Webplattform',
            Mirascope: 'Python-Bibliothek',
            PromptPerfect: 'War Web-UI + API',
          },
          {
            Merkmal: 'Zielnutzer',
            PromptLayer: 'Entwicklung + Produktteams',
            Mirascope: 'Entwickler',
            PromptPerfect: 'War Kreative',
          },
          {
            Merkmal: 'LLM-Provider-Unterstützung',
            PromptLayer: 'OpenAI, Anthropic, Google u. a.',
            Mirascope: 'OpenAI, Anthropic, Google u. a.',
            PromptPerfect: 'Nicht mehr verfügbar',
          },
          {
            Merkmal: 'Produktions-Logging',
            PromptLayer: 'Ja, gehostet',
            Mirascope: 'Tracing via OpenTelemetry',
            PromptPerfect: 'Nein',
          },
          {
            Merkmal: 'Kostenloser Tarif',
            PromptLayer: '2.500 Anfragen/Monat',
            Mirascope: 'Bibliothek kostenlos (MIT)',
            PromptPerfect: 'Nicht mehr verfügbar',
          },
          {
            Merkmal: 'Bezahlter Einstiegspreis',
            PromptLayer: '$49/Monat (Pro)',
            Mirascope: '$0 für die Bibliothek',
            PromptPerfect: 'War $19,99/Monat',
          },
        ],
        callouts: [
          {
            type: 'insight',
            label: 'Kombinierbar',
            text: 'Ein Entwicklungsteam kann seine Aufrufe mit Mirascope schreiben und PromptLayer als gehostetes Log und Prompt-Register nutzen. Keines setzt das andere voraus.',
          },
        ],
      },
      whichTool: {
        id: 'which-tool',
        title: 'Tool-Auswahl nach Anwendungsfall',
        content: [
          '**Wählen Sie PromptLayer, wenn Sie Anfragen gehostet protokollieren, Prompts versionieren, von Nicht-Entwicklern bearbeiten lassen und Änderungen evaluieren wollen.**',
          '**Wählen Sie Mirascope, wenn Sie Python schreiben und typisierte, testbare, anbieterunabhängige LLM-Aufrufe ohne Abo für die Bibliothek wollen.**',
          '**Wenn Sie PromptPerfect gesucht haben: Lassen Sie ein Chat-Modell den Prompt umschreiben oder optimieren Sie programmatisch mit DSPy.**',
          '**Ob ein Prompt anbieterübergreifend funktioniert, prüfen Sie mit [PromptQuorum](/de/features): Derselbe Prompt geht parallel an mehrere KI-Modelle.**',
          'PromptLayer passt weniger, wenn Daten Ihre Infrastruktur nicht verlassen dürfen und Sie keinen Enterprise-Vertrag wollen. Mirascope passt weniger, wenn Ihr Team nicht programmiert.',
          'Zum Team-Workflow mit Review-Verantwortung und CI/CD-Gates siehe [Prompt Engineering Setup für kleine Teams](/de/prompt-engineering/prompt-engineering-setup-small-teams).',
        ],
      },
      regionalContext: {
        id: 'regional-context',
        title: 'Regionale Hinweise zu PromptLayer, Mirascope und PromptPerfect',
        content: [
          '**Enthalten Prompts personenbezogene Daten, kommt es auf den Verarbeitungsort an.** Laut Preisseite hostet PromptLayer die Tarife Free, Pro und Team in den USA; EU-Cloud und Self-Hosting gibt es im Enterprise-Tarif. Der Anbieter gibt an, SOC 2 Type 2, DSGVO, HIPAA und CCPA einzuhalten.',
          'Mirascope läuft innerhalb Ihrer Anwendung. Prompts gehen trotzdem an den aufgerufenen Modellanbieter, sofern Sie kein lokales Modell nutzen, etwa über Ollama.',
          'Nach der DSGVO braucht die Übermittlung personenbezogener Daten in Länder außerhalb der EU eine Rechtsgrundlage (Art. 44 ff.), und bei Auftragsverarbeitung ist ein AVV nach Art. 28 nötig. Dies ist eine allgemeine Information, keine Rechtsberatung.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Typische Fehler',
        content: [
          'Der häufigste Fehler: ein Tool für ein Problem zu wählen, das Sie noch gar nicht haben.',
        ],
        numberedItems: [
          'Auf PromptPerfect aufbauen. Der Dienst ist nicht mehr verfügbar, auch wenn ältere Tool-Listen ihn noch nennen.',
          'Mirascope und PromptLayer als austauschbar behandeln. Das eine ist eine Bibliothek, das andere eine gehostete Plattform.',
          'Annehmen, eine Bibliothek halte Daten lokal. Auch mit Mirascope erreichen Prompts den aufgerufenen Modellanbieter.',
          'Alten Codebeispielen folgen. Anleitungen für Mirascope 1.x nutzen andere Dekoratoren als die 2.x-API.',
          'Nur den Monatspreis lesen. Die Bezahltarife von PromptLayer berechnen auch Nutzung über das Kontingent hinaus.',
        ],
      },
      howToChoose: {
        id: 'how-to-choose',
        title: 'Wie Sie das richtige Tool wählen',
        content: [
          '**Beantworten Sie drei Fragen: Brauchen Sie ein gehostetes Dashboard? Schreiben Sie Code? Enthalten die Prompts sensible Daten?**',
        ],
        numberedItems: [
          'Sollen Nicht-Entwickler Prompts bearbeiten und nachverfolgen, starten Sie mit dem Gratis-Tarif von PromptLayer.',
          'Schreiben Sie Python und wollen typisierte LLM-Aufrufe, binden Sie Mirascope ein.',
          'Soll nur ein Prompt umgeschrieben werden, nutzen Sie ein Chat-Modell; PromptPerfect gibt es nicht mehr.',
          'Für systematische Evaluation testen Sie die Evaluationen von PromptLayer oder vergleichen Braintrust und Promptfoo.',
          'Müssen Daten auf eigener Infrastruktur bleiben, nutzen Sie Mirascope mit lokalem Modell oder fragen nach Self-Hosting bei PromptLayer.',
        ],
        callouts: [
          {
            type: 'tip',
            label: 'Erst kostenlos starten',
            text: 'Beginnen Sie mit Mirascope (freie Bibliothek) für den Code und ergänzen Sie den Gratis-Tarif von PromptLayer (2.500 Anfragen/Monat), sobald Sie ein gemeinsames Log brauchen. Die Modell-API rechnet Ihr Anbieter separat ab.',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Wofür wird PromptLayer verwendet?',
            a: 'PromptLayer protokolliert LLM-Anfragen, speichert und versioniert Prompt-Vorlagen, verteilt Traffic auf Versionen und führt Evaluationen aus. Teams sehen so, was ein Prompt in der Produktion bewirkt hat, und ändern ihn ohne Deployment.',
          },
          {
            q: 'Welche Alternativen zu Mirascope gibt es?',
            a: 'Gängig sind Pydantic AI für typisierte Agenten, Instructor für strukturierte Ausgaben, LangChain für größere Orchestrierung sowie die offiziellen SDKs von OpenAI oder Anthropic bei nur einem Anbieter.',
          },
          {
            q: 'Welche Alternativen zu PromptLayer gibt es?',
            a: 'Langfuse, LangSmith und Braintrust sind gängige Alternativen für Logging, Prompt-Verwaltung und Evaluation. Vergleichen Sie Hosting, Self-Hosting und Preise auf den Seiten der Anbieter.',
          },
          {
            q: 'Ist PromptPerfect noch verfügbar?',
            a: 'Nein. Laut offiziellem Hinweis ist PromptPerfect nach dem 1. September 2026 nicht mehr verfügbar, nach der Übernahme von Jina AI durch Elastic im Oktober 2025.',
          },
          {
            q: 'Was kann ich statt PromptPerfect nutzen?',
            a: 'Lassen Sie ein aktuelles Chat-Modell den Prompt kritisieren und umschreiben und testen Sie beide Versionen. Entwickler können DSPy nutzen, eine Open-Source-Bibliothek, die Prompts anhand einer Metrik optimiert.',
          },
          {
            q: 'Soll ich PromptLayer oder Mirascope wählen?',
            a: 'PromptLayer für gehostetes Log, Prompt-Register und Evaluationen, Mirascope für typisierten LLM-Code. Beide lassen sich kombinieren.',
          },
          {
            q: 'Ist Mirascope besser als LangChain?',
            a: 'Das hängt von der Aufgabe ab. Mirascope ist eine schlankere Schicht um Modellaufrufe; LangChain bietet mehr Bausteine für Agenten und Workflows.',
          },
          {
            q: 'Welche Anbieter unterstützt Mirascope?',
            a: 'Eingebaut sind unter anderem OpenAI, Anthropic, Google, Together, Groq, Ollama und MLX. Die aktuelle Liste steht in der Mirascope-Dokumentation.',
          },
          {
            q: 'Muss ich bei PromptLayer die DSGVO beachten?',
            a: 'Ja, sobald Prompts personenbezogene Daten enthalten. Laut Preisseite liegen Free, Pro und Team in den USA; prüfen Sie Auftragsverarbeitungsvertrag und Rechtsgrundlage für die Übermittlung. Das ist keine Rechtsberatung.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Links',
        items: [
          '[Braintrust vs PromptHub vs Vellum vs Promptfoo (2026) — 4-Tool-Vergleich für Evaluation, CI/CD, A/B-Tests und Versionskontrolle](/de/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo)',
          '[Best Prompt Engineering Tools 2026 — gerankte Übersicht über 10+ Tools in allen Prompt-Workflow-Kategorien](/de/prompt-engineering/best-prompt-engineering-tools-2026)',
          '[Prompt Engineering Setup für kleine Teams — Rollen, Review-Workflows und Tooling-Entscheidungen für 2–10-Personen-Teams](/de/prompt-engineering/prompt-engineering-setup-small-teams)',
          '[Wie Sie Prompt-Qualität evaluieren — Metriken, Scoring-Funktionen und Frameworks für die Messung von LLM-Ausgabegenauigkeit und Relevanz](/de/prompt-engineering/how-to-evaluate-prompt-quality)',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[PromptLayer Preise](https://www.promptlayer.com/pricing): Tarife, Limits und Hosting.',
          '[PromptLayer Dokumentation](https://docs.promptlayer.com): SDKs, Anbieter, A/B-Releases und Evaluationen.',
          '[Mirascope auf GitHub](https://github.com/Mirascope/mirascope): Quellcode, MIT-Lizenz und Releases.',
          '[Mirascope auf PyPI](https://pypi.org/project/mirascope/): aktuelle Python-Version und Voraussetzungen.',
          '[PromptPerfect-Produktseite](https://promptperfect.jina.ai): offizieller Hinweis zur Einstellung.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'PromptLayer vs Mirascope vs PromptPerfect (2026)',
      description: 'PromptLayer ist eine gehostete Prompt-Plattform, Mirascope eine freie Bibliothek für typisierten LLM-Code, PromptPerfect wurde 2026 eingestellt. Funktionen, Preise, Alternativen.',
      datePublished: '2026-04-10',
      dateModified: '2026-12-11',
      author: authorPerson(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      url: 'https://www.promptquorum.com/de/prompt-engineering/promptlayer-vs-mirascope-vs-promptperfect',
      inLanguage: 'de',
      about: [
        {
          '@type': 'Thing',
          name: 'Prompt Management',
        },
        {
          '@type': 'Thing',
          name: 'LLM Observability',
        },
        {
          '@type': 'SoftwareApplication',
          name: 'PromptLayer',
        },
        {
          '@type': 'SoftwareApplication',
          name: 'Mirascope',
        },
        {
          '@type': 'SoftwareApplication',
          name: 'PromptPerfect',
        },
      ],
      proficiencyLevel: 'Intermediate',
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: [
          '.article-intro',
          '.key-takeaways',
        ],
      },
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'PromptLayer vs Mirascope vs PromptPerfect: Tool-Vergleich',
      inLanguage: 'de',
      url: 'https://www.promptquorum.com/de/prompt-engineering/promptlayer-vs-mirascope-vs-promptperfect',
      numberOfItems: 3,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'PromptLayer',
          description: 'Gehostete Plattform für Logging, Prompt-Versionierung, A/B-Releases und Evaluationen',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Mirascope',
          description: 'Open-Source-Bibliothek für typisierte LLM-Aufrufe mit strukturierter Pydantic-Ausgabe',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'PromptPerfect',
          description: 'Früherer Dienst zum Umschreiben von Prompts, nach dem 1. September 2026 nicht mehr verfügbar',
        },
      ],
    },
  },
  es: {
    theme: 'Tools & Platforms',
    designSkin: 'hub',
    heroImage: '/images/promptlayer-vs-mirascope-vs-promptperfect-overview-hero-es.webp',
    title: 'PromptLayer vs Mirascope vs PromptPerfect (2026)',
    seoTitle: 'PromptLayer vs Mirascope 2026: comparativa y alternativas',
    metaDescription: 'PromptLayer (Pro $49/mes) registra y versiona prompts, Mirascope es una biblioteca MIT gratuita y PromptPerfect cerró en 2026. Comparativa y alternativas.',
    intro: '**PromptLayer es una plataforma alojada que registra, versiona y evalúa prompts (plan gratuito, Pro $49/mes). Mirascope es una biblioteca gratuita con licencia MIT para escribir código LLM tipado. PromptPerfect, un servicio de reescritura de prompts, ya no está disponible: su aviso oficial fijó el final en el 1 de septiembre de 2026.**',
    publishDate: '2026-04-10',
    dateModified: '2026-12-11',
    readTime: '8 min de lectura',
    educationalLevel: 'Intermediate',
    audience: 'Ingenieros de prompts y desarrolladores eligiendo entre PromptLayer, Mirascope y PromptPerfect',
    primaryTerm: 'PromptLayer vs Mirascope vs PromptPerfect',
    aboutTopics: [
      'Gestión de Prompts',
      'Observabilidad LLM',
      'Optimización de Prompts',
    ],
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    lastFactChecked: '2026-12-11',
    leadAnswerBlock: '**Elige PromptLayer para registrar, versionar y evaluar prompts en una plataforma alojada. Elige Mirascope para escribir código LLM tipado en Python con una biblioteca MIT gratuita. PromptPerfect cerró después del 1 de septiembre de 2026, así que ya no es una opción.**',
    toc: [
      {
        label: 'Qué hacen PromptLayer, Mirascope y PromptPerfect',
        anchor: '#what-is',
      },
      {
        label: 'Cómo comparamos estas herramientas',
        anchor: '#evaluation-criteria',
      },
      {
        label: 'PromptLayer: observabilidad LLM y versionado de prompts',
        anchor: '#promptlayer',
      },
      {
        label: 'Mirascope: SDK Python type-safe para apps LLM',
        anchor: '#mirascope',
      },
      {
        label: 'PromptPerfect: cerrado en 2026',
        anchor: '#promptperfect',
      },
      {
        label: 'Cara a cara: las 3 herramientas comparadas',
        anchor: '#comparison-table',
      },
      {
        label: 'Selección de herramienta por caso de uso',
        anchor: '#which-tool',
      },
      {
        label: 'Consideraciones regionales',
        anchor: '#regional-context',
      },
      {
        label: 'Errores comunes',
        anchor: '#common-mistakes',
      },
      {
        label: 'Cómo elegir',
        anchor: '#how-to-choose',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: 'Lecturas relacionadas',
        anchor: '#related-reading',
      },
      {
        label: 'Fuentes',
        anchor: '#sources',
      },
    ],
    quickFacts: [
      'PromptLayer Free: 5 usuarios, 2.500 solicitudes/mes, 10 prompts; Pro: $49/mes',
      'PromptLayer Team: $500/mes, 25 usuarios, más de 100.000 solicitudes/mes',
      'Biblioteca Mirascope: licencia MIT, sin coste de licencia; versión 2.8.2 del 22 de octubre de 2026',
      'Mirascope es una biblioteca de Python; hay un paquete de TypeScript en fase alfa',
      'PromptPerfect: no disponible después del 1 de septiembre de 2026, según su aviso oficial',
      'PromptLayer enumera OpenAI, Anthropic, Google, Amazon Bedrock, Mistral, Cohere y otros proveedores',
    ],
    sections: {
      keyTakeaways: {
        isTldr: true,
        items: [
          'PromptLayer es la opción alojada: registros de solicitudes, versiones de prompts, lanzamientos A/B y evaluaciones.',
          'Mirascope es una biblioteca gratuita y de código abierto para quienes quieren llamadas LLM tipadas en su propio código.',
          'PromptPerfect ha cerrado. Su aviso oficial dice que no está disponible después del 1 de septiembre de 2026, tras la compra de Jina AI por Elastic.',
          'PromptLayer y Mirascope resuelven problemas distintos y pueden usarse juntos.',
          'PromptLayer incluye evaluaciones. Si evaluar es lo principal, compara Braintrust o Promptfoo.',
          'Alternativas habituales: Pydantic AI, Instructor o LangChain frente a Mirascope; Langfuse, LangSmith o Braintrust frente a PromptLayer.',
        ],
      },
      whatIs: {
        id: 'what-is',
        title: 'Qué hacen PromptLayer, Mirascope y PromptPerfect',
        content: [
          '**PromptLayer, Mirascope y PromptPerfect abordaban tres problemas distintos.** PromptLayer registra tus solicitudes a modelos y gestiona plantillas de prompts. Mirascope es una biblioteca que convierte las llamadas LLM en funciones tipadas. PromptPerfect recibía un prompt y devolvía una versión reescrita, hasta que el servicio terminó en 2026.',
          'La diferencia está en la fase de trabajo. PromptLayer muestra cómo se comporta cada versión en uso. Mirascope estructura el código que envía el prompt. PromptPerfect editaba la redacción del propio prompt.',
          'Para una clasificación más amplia, consulta [Best Prompt Engineering Tools 2026](/es/prompt-engineering/best-prompt-engineering-tools-2026). Para evaluación y CI/CD, consulta [Braintrust vs PromptHub vs Vellum vs Promptfoo](/es/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo).',
        ],
        snippets: [
          {
            type: 'in-one-sentence',
            text: 'PromptLayer es una plataforma alojada de prompts, Mirascope es una biblioteca de código y PromptPerfect era un reescritor de prompts que ya cerró.',
          },
          {
            type: 'in-plain-terms',
            text: 'PromptLayer es la bitácora (qué recibió el modelo y qué respondió), Mirascope es la caja de herramientas para el código y PromptPerfect era el corrector que ya no se ofrece.',
          },
        ],
      },
      evaluationCriteria: {
        id: 'evaluation-criteria',
        title: 'Cómo comparamos estas herramientas',
        content: [
          '**La comparativa usa cinco criterios: caso de uso principal, integración, proveedores compatibles, observabilidad y precio.** Se basa en documentación, páginas de precios y repositorios públicos, no en pruebas propias.',
          'En resumen: PromptLayer para un registro de prompts alojado, Mirascope para código LLM tipado, y ninguno si solo buscas reescritura automática.',
        ],
        columns: [
          'Criterio',
          'Qué mide',
          'Por qué importa',
        ],
        rows: [
          {
            Criterio: 'Caso de uso principal',
            'Qué mide': 'El problema central del flujo de trabajo que resuelve la herramienta',
            'Por qué importa': 'Estas herramientas resuelven problemas distintos — la incorrecta desperdicia presupuesto y tiempo',
          },
          {
            Criterio: 'Método de integración',
            'Qué mide': 'SDK wrapper, biblioteca Python o interfaz web',
            'Por qué importa': 'Determina quién en el equipo puede usarla y cuánta configuración se requiere',
          },
          {
            Criterio: 'Soporte de proveedor LLM',
            'Qué mide': 'Qué modelos y APIs están soportados de forma nativa',
            'Por qué importa': 'Los equipos que cambian de proveedor o usan múltiples modelos necesitan soporte amplio',
          },
          {
            Criterio: 'Observabilidad',
            'Qué mide': 'Si la herramienta registra, rastrea costes y muestra errores en producción',
            'Por qué importa': 'La depuración en producción y el control de costes requieren visibilidad en tiempo real de las llamadas LLM',
          },
          {
            Criterio: 'Precios',
            'Qué mide': 'Límites del tier gratuito y costes iniciales de planes de pago',
            'Por qué importa': 'Previsibilidad presupuestaria para equipos pequeños; el tier gratuito marca cuándo pagar',
          },
        ],
      },
      promptlayer: {
        id: 'promptlayer',
        title: 'PromptLayer: observabilidad LLM y versionado de prompts',
        content: [
          '**PromptLayer es una plataforma alojada de gestión de prompts, registro de solicitudes y evaluación.** Ofrece SDK para Python y JavaScript. Puedes ejecutar una plantilla guardada con `client.run(prompt_name="support-reply", input_variables={...})` o comunicar con `log_request` las llamadas que haces directamente a un proveedor.',
          'Los registros guardan entradas, salidas, modelo y latencia. Los lanzamientos A/B reparten el tráfico entre versiones por porcentaje o segmento de usuarios. Las evaluaciones puntúan salidas con conjuntos de datos, un LLM como juez, revisión humana o código, y pueden ejecutarse con cada versión nueva.',
          'Las plantillas se guardan por nombre y versión, de modo que quien no programa puede editarlas en la web sin desplegar código.',
        ],
        items: [
          'Free: $0, 5 usuarios, 2.500 solicitudes/mes, 10 prompts, 10 ejecuciones de playground/día',
          'Pro: $49/mes, 5 usuarios, 2.500+ solicitudes ($0,003 por transacción extra), prompts ilimitados',
          'Team: $500/mes, 25 usuarios, 100.000+ solicitudes ($0,002 por transacción extra), webhooks',
          'Enterprise: precio a medida, SSO, RBAC, aprobaciones de despliegue, HIPAA con BAA, nube en la UE o autoalojado en GCP/AWS/Azure',
          'Proveedores: OpenAI, Azure OpenAI, Anthropic, Google, Amazon Bedrock, OpenRouter, Mistral y Cohere, entre otros',
        ],
        callouts: [
          {
            type: 'warning',
            label: 'Revisa primero la integración',
            text: 'Se registran las llamadas que pasan por PromptLayer o que le comunicas. Si tu aplicación llama directamente a un proveedor, planifica ese código antes de contratar un plan de pago.',
          },
        ],
      },
      mirascope: {
        id: 'mirascope',
        title: 'Mirascope: SDK Python type-safe para apps LLM',
        content: [
          '**Mirascope es una biblioteca de código abierto que define las llamadas LLM como funciones tipadas.** En la API 2.x actual decoras una función de Python con `@llm.call("provider/model")`, devuelves el texto del prompt y llamas a la función. Al pasar un modelo Pydantic en `format` obtienes una salida estructurada y validada.',
          'Entre los proveedores integrados están OpenAI, Anthropic, Google, Together, Groq, Ollama y MLX. La cadena del modelo elige el proveedor, así que cambiar de modelo suele ser cambiar esa cadena.',
          'La biblioteca incluye además decoradores de trazas y versiones (`ops.trace`, `ops.version`) basados en OpenTelemetry, y tú eliges adónde enviar las trazas. Es código que ejecutas tú, no un editor de prompts para quien no programa.',
        ],
        items: [
          'Licencia: MIT, sin coste de licencia por la biblioteca',
          'Lenguajes: Python 3.10 o posterior; paquete TypeScript en alfa',
          'Salida estructurada: modelos Pydantic',
          'Trazas y versiones con decoradores basados en OpenTelemetry',
          'Admite llamadas a herramientas, agentes, streaming y asincronía',
        ],
        callouts: [
          {
            type: 'tip',
            label: 'Qué se paga',
            text: 'La biblioteca es gratuita con licencia MIT. El uso de la API se paga al proveedor del modelo, y cualquier servicio alojado, incluidos los del proyecto Mirascope, tiene sus propias condiciones.',
          },
        ],
      },
      promptperfect: {
        id: 'promptperfect',
        title: 'PromptPerfect: cerrado en 2026',
        content: [
          '**PromptPerfect ya no está disponible.** El aviso oficial de la web del producto dice: "Following Jina AI\'s acquisition by Elastic in October 2025, PromptPerfect will no longer be available after September 1, 2026."',
          'El servicio reescribía prompts para modelos de texto e imagen mediante una web y una API. Para usar la web no hacía falta programar.',
          'El sustituto depende de la tarea: pide a un modelo de chat actual que critique y reescriba tu prompt, o usa una biblioteca de optimización como [DSPy](https://github.com/stanfordnlp/dspy) si programas.',
        ],
        items: [
          'Estado: no disponible después del 1 de septiembre de 2026',
          'Antiguo plan gratuito: 10 optimizaciones/día',
          'Antiguo plan Pro: $19,99/mes, 500 optimizaciones/día',
          'Antiguo plan Pro Max: $99,99/mes, 1.500 optimizaciones/día',
          'Antiguos destinos: modelos de texto y de imagen como Midjourney y Stable Diffusion',
        ],
        callouts: [
          {
            type: 'warning',
            label: 'No planifiques con PromptPerfect',
            text: 'No inicies flujos nuevos con PromptPerfect. Quita sus llamadas API de tus scripts y guarda los prompts que aún tengas.',
          },
          {
            type: 'warning',
            label: 'Compara tú las reescrituras',
            text: 'Con cualquier sustituto, prueba el prompt reescrito contra el original con las mismas entradas. Más largo no significa mejor.',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Cara a cara: las 3 herramientas comparadas',
        content: [
          '**PromptLayer y Mirascope difieren en usuarios, integración y coste.** La columna de PromptPerfect muestra su antigua oferta como referencia.',
        ],
        columns: [
          'Característica',
          '[PromptLayer](https://www.promptlayer.com)',
          '[Mirascope](https://mirascope.com)',
          '[PromptPerfect](https://promptperfect.jina.ai)',
        ],
        rows: [
          {
            'Característica': 'Caso de uso principal',
            PromptLayer: 'Plataforma de prompts',
            Mirascope: 'Desarrollo de apps LLM',
            PromptPerfect: 'Reescritura (terminada)',
          },
          {
            'Característica': 'Método de integración',
            PromptLayer: 'SDK + plataforma web',
            Mirascope: 'Biblioteca de Python',
            PromptPerfect: 'Era web + API',
          },
          {
            'Característica': 'Usuario objetivo',
            PromptLayer: 'Ingeniería y producto',
            Mirascope: 'Desarrolladores',
            PromptPerfect: 'Eran creadores',
          },
          {
            'Característica': 'Soporte de proveedor LLM',
            PromptLayer: 'OpenAI, Anthropic, Google y más',
            Mirascope: 'OpenAI, Anthropic, Google y más',
            PromptPerfect: 'No disponible',
          },
          {
            'Característica': 'Logging en producción',
            PromptLayer: 'Sí, alojado',
            Mirascope: 'Trazas con OpenTelemetry',
            PromptPerfect: 'No',
          },
          {
            'Característica': 'Tier gratuito',
            PromptLayer: '2.500 solicitudes/mes',
            Mirascope: 'Biblioteca gratuita (MIT)',
            PromptPerfect: 'No disponible',
          },
          {
            'Característica': 'Precio inicial de pago',
            PromptLayer: '$49/mes (Pro)',
            Mirascope: '$0 por la biblioteca',
            PromptPerfect: 'Era $19,99/mes',
          },
        ],
        callouts: [
          {
            type: 'insight',
            label: 'Pueden combinarse',
            text: 'Un equipo puede escribir sus llamadas con Mirascope y usar PromptLayer como registro alojado de solicitudes y prompts. Ninguno exige el otro.',
          },
        ],
      },
      whichTool: {
        id: 'which-tool',
        title: 'Selección de herramienta por caso de uso',
        content: [
          '**Elige PromptLayer si quieres registrar solicitudes en un servicio alojado, versionar prompts, que los edite gente sin perfil técnico y evaluar cambios.**',
          '**Elige Mirascope si programas en Python y quieres llamadas LLM tipadas, comprobables e independientes del proveedor, sin suscripción por la biblioteca.**',
          '**Si buscabas PromptPerfect, pide la reescritura a un modelo de chat o usa DSPy para optimizar por código.**',
          '**Para comprobar si un prompt funciona con varios proveedores, [PromptQuorum](/es/features) envía el mismo prompt a varios modelos de IA en paralelo.**',
          'PromptLayer encaja peor si los datos no pueden salir de tu infraestructura y no quieres un contrato Enterprise. Mirascope encaja peor si tu equipo no programa.',
          'Para un flujo de equipo con responsables de revisión y controles de CI/CD, consulta [Prompt Engineering Setup for Small Teams](/es/prompt-engineering/prompt-engineering-setup-small-teams).',
        ],
      },
      regionalContext: {
        id: 'regional-context',
        title: 'Consideraciones regionales para PromptLayer, Mirascope y PromptPerfect',
        content: [
          '**Si tus prompts contienen datos personales, importa dónde se procesan.** Según su página de precios, PromptLayer aloja los planes Free, Pro y Team en EE. UU.; la nube en la UE y el autoalojamiento son opciones Enterprise. El proveedor declara cumplir SOC 2 Type 2, RGPD, HIPAA y CCPA.',
          'Mirascope se ejecuta dentro de tu aplicación. Los prompts siguen llegando al proveedor del modelo que llames, salvo que uses un modelo local, por ejemplo con Ollama.',
          'Según el RGPD, enviar datos personales fuera de la UE requiere una base para la transferencia y, normalmente, un contrato de encargo del tratamiento. En otros países hay normas similares. Es información general, no asesoramiento jurídico.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Errores comunes',
        content: [
          'El error más común es elegir una herramienta para un problema que todavía no tienes.',
        ],
        numberedItems: [
          'Construir sobre PromptPerfect. El servicio ya no está disponible, aunque listas antiguas lo sigan citando.',
          'Tratar Mirascope y PromptLayer como equivalentes. Uno es una biblioteca y el otro una plataforma alojada.',
          'Suponer que una biblioteca mantiene los datos en local. Con Mirascope los prompts siguen llegando al proveedor.',
          'Copiar ejemplos antiguos. Los tutoriales de Mirascope 1.x usan decoradores distintos de la API 2.x.',
          'Mirar solo la cuota mensual. Los planes de pago de PromptLayer cobran también el uso que supera lo incluido.',
        ],
      },
      howToChoose: {
        id: 'how-to-choose',
        title: 'Cómo elegir',
        content: [
          '**Responde tres preguntas: ¿necesitas un panel alojado? ¿Programas? ¿Tus prompts contienen datos sensibles?**',
        ],
        numberedItems: [
          'Si personas sin perfil técnico deben editar y seguir prompts, empieza con el plan gratuito de PromptLayer.',
          'Si programas en Python y quieres llamadas tipadas, añade Mirascope.',
          'Si solo quieres reescribir un prompt, usa un modelo de chat; PromptPerfect ya no se ofrece.',
          'Si necesitas evaluación sistemática, prueba las evaluaciones de PromptLayer o compara Braintrust y Promptfoo.',
          'Si los datos deben quedarse en tu infraestructura, usa Mirascope con un modelo local o pregunta por el autoalojamiento de PromptLayer.',
        ],
        callouts: [
          {
            type: 'tip',
            label: 'Empieza gratis',
            text: 'Comienza con Mirascope (biblioteca gratuita) y añade el plan gratuito de PromptLayer (2.500 solicitudes/mes) cuando necesites un registro compartido. El uso de la API lo cobra aparte tu proveedor.',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Para qué se usa PromptLayer?',
            a: 'PromptLayer registra solicitudes LLM, guarda y versiona plantillas, reparte tráfico entre versiones y ejecuta evaluaciones. Sirve para ver qué hizo un prompt en producción y cambiarlo sin desplegar código.',
          },
          {
            q: '¿Qué alternativas a Mirascope hay?',
            a: 'Las habituales son Pydantic AI para agentes tipados, Instructor para salida estructurada, LangChain para orquestación más amplia y los SDK oficiales de OpenAI o Anthropic si usas un solo proveedor.',
          },
          {
            q: '¿Qué alternativas a PromptLayer hay?',
            a: 'Langfuse, LangSmith y Braintrust son alternativas comunes para registro, gestión de prompts y evaluación. Compara alojamiento y precios en la web de cada proveedor.',
          },
          {
            q: '¿PromptPerfect sigue disponible?',
            a: 'No. Su aviso oficial dice que no está disponible después del 1 de septiembre de 2026, tras la compra de Jina AI por Elastic en octubre de 2025.',
          },
          {
            q: '¿Qué puedo usar en lugar de PromptPerfect?',
            a: 'Pide a un modelo de chat actual que critique y reescriba tu prompt y prueba ambas versiones. Si programas, DSPy es una biblioteca abierta que optimiza prompts según una métrica.',
          },
          {
            q: '¿Elijo PromptLayer o Mirascope?',
            a: 'PromptLayer para un registro alojado, gestión de prompts y evaluaciones; Mirascope para escribir código LLM tipado. Pueden usarse juntos.',
          },
          {
            q: '¿Es Mirascope mejor que LangChain?',
            a: 'Depende de la tarea. Mirascope es una capa más ligera sobre las llamadas al modelo; LangChain ofrece más componentes para agentes y flujos.',
          },
          {
            q: '¿Qué proveedores admite Mirascope?',
            a: 'Integra OpenAI, Anthropic, Google, Together, Groq, Ollama y MLX, entre otros. La documentación de Mirascope tiene la lista actual.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Braintrust vs PromptHub vs Vellum vs Promptfoo (2026) — comparativa de 4 herramientas que cubre eval, CI/CD, A/B testing y control de versiones](/es/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo)',
          '[Mejores herramientas de prompt engineering 2026 — ranking de 10+ herramientas en todas las categorías de flujo de trabajo de prompts](/es/prompt-engineering/best-prompt-engineering-tools-2026)',
          '[Configuración de prompt engineering para equipos pequeños — roles, flujos de revisión y decisiones de herramientas para equipos de 2–10 personas](/es/prompt-engineering/prompt-engineering-setup-small-teams)',
          '[Cómo evaluar la calidad de prompts — métricas, funciones de scoring y frameworks para medir la precisión y relevancia del output LLM](/es/prompt-engineering/how-to-evaluate-prompt-quality)',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Precios de PromptLayer](https://www.promptlayer.com/pricing): planes, límites y alojamiento.',
          '[Documentación de PromptLayer](https://docs.promptlayer.com): SDK, proveedores, lanzamientos A/B y evaluaciones.',
          '[Mirascope en GitHub](https://github.com/Mirascope/mirascope): código fuente, licencia MIT y versiones.',
          '[Mirascope en PyPI](https://pypi.org/project/mirascope/): versión actual y requisitos de Python.',
          '[Web de PromptPerfect](https://promptperfect.jina.ai): aviso oficial de fin del servicio.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'PromptLayer vs Mirascope vs PromptPerfect (2026)',
      description: 'PromptLayer es una plataforma alojada de prompts, Mirascope una biblioteca gratuita de código LLM tipado y PromptPerfect cerró en 2026. Funciones, precios y alternativas.',
      datePublished: '2026-04-10',
      dateModified: '2026-12-11',
      author: authorPerson(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      url: 'https://www.promptquorum.com/es/prompt-engineering/promptlayer-vs-mirascope-vs-promptperfect',
      inLanguage: 'es',
      about: [
        {
          '@type': 'Thing',
          name: 'Gestión de Prompts',
        },
        {
          '@type': 'Thing',
          name: 'Observabilidad LLM',
        },
        {
          '@type': 'SoftwareApplication',
          name: 'PromptLayer',
        },
        {
          '@type': 'SoftwareApplication',
          name: 'Mirascope',
        },
        {
          '@type': 'SoftwareApplication',
          name: 'PromptPerfect',
        },
      ],
      proficiencyLevel: 'Intermediate',
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: [
          '.article-intro',
          '.key-takeaways',
        ],
      },
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'PromptLayer vs Mirascope vs PromptPerfect: Comparativa de herramientas',
      inLanguage: 'es',
      url: 'https://www.promptquorum.com/es/prompt-engineering/promptlayer-vs-mirascope-vs-promptperfect',
      numberOfItems: 3,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'PromptLayer',
          description: 'Plataforma alojada para registro, versiones de prompts, lanzamientos A/B y evaluaciones',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Mirascope',
          description: 'Biblioteca de código abierto para llamadas LLM tipadas con salida Pydantic',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'PromptPerfect',
          description: 'Antiguo servicio de reescritura de prompts, no disponible después del 1 de septiembre de 2026',
        },
      ],
    },
  },
  ar: {
    theme: 'Tools & Platforms',
    designSkin: 'hub',
    heroImage: '/images/promptlayer-vs-mirascope-vs-promptperfect-overview-hero-ar.webp',
    title: '⁨PromptLayer⁩ مقابل ⁨Mirascope⁩ مقابل ⁨PromptPerfect⁩ (⁨2026⁩)',
    seoTitle: 'PromptLayer مقابل Mirascope في 2026 وأبرز البدائل',
    metaDescription: 'يسجّل PromptLayer الموجّهات ويدير إصداراتها (Pro بسعر $49 شهرياً)، وMirascope مكتبة مجانية برخصة MIT، وتوقفت PromptPerfect عام 2026. قارن البدائل.',
    intro: '**PromptLayer منصة مستضافة تسجّل الموجّهات وتدير إصداراتها وتقيّمها (خطة مجانية، وخطة Pro بسعر $49 شهرياً). وMirascope مكتبة مجانية برخصة MIT لكتابة شيفرة LLM محددة الأنواع. أما خدمة PromptPerfect لإعادة كتابة الموجّهات فلم تعد متاحة، إذ حدد إشعارها الرسمي 1 سبتمبر 2026 موعداً لانتهائها.**',
    publishDate: '2026-04-10',
    dateModified: '2026-12-11',
    readTime: '٨ دقائق للقراءة',
    educationalLevel: 'Intermediate',
    audience: 'مهندسو الموجّهات والمطوّرون الذين يختارون بين PromptLayer وMirascope وPromptPerfect',
    primaryTerm: 'PromptLayer vs Mirascope vs PromptPerfect',
    aboutTopics: [
      'إدارة الموجّهات',
      'مراقبة نماذج اللغة',
      'تحسين الموجّهات',
    ],
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    lastFactChecked: '2026-12-11',
    leadAnswerBlock: '**اختر PromptLayer لتسجيل الموجّهات وإدارة إصداراتها وتقييمها على منصة مستضافة. واختر Mirascope لكتابة شيفرة LLM محددة الأنواع بلغة Python بمكتبة مجانية. أما PromptPerfect فتوقفت بعد 1 سبتمبر 2026 ولم تعد خياراً.**',
    toc: [
      {
        label: 'ما الذي تفعله PromptLayer وMirascope وPromptPerfect',
        anchor: '#what-is',
      },
      {
        label: 'كيف نقارن هذه الأدوات',
        anchor: '#evaluation-criteria',
      },
      {
        label: 'PromptLayer: مراقبة نماذج اللغة وإصدار الموجّهات',
        anchor: '#promptlayer',
      },
      {
        label: 'Mirascope: مكتبة Python آمنة النوع لتطبيقات نماذج اللغة',
        anchor: '#mirascope',
      },
      {
        label: 'PromptPerfect: توقفت عام 2026',
        anchor: '#promptperfect',
      },
      {
        label: 'مقارنة مباشرة: الأدوات الثلاث',
        anchor: '#comparison-table',
      },
      {
        label: 'اختيار الأداة حسب حالة الاستخدام',
        anchor: '#which-tool',
      },
      {
        label: 'الاعتبارات الإقليمية',
        anchor: '#regional-context',
      },
      {
        label: 'الأخطاء الشائعة',
        anchor: '#common-mistakes',
      },
      {
        label: 'كيف تختار',
        anchor: '#how-to-choose',
      },
      {
        label: 'الأسئلة الشائعة',
        anchor: '#faq',
      },
      {
        label: 'قراءات ذات صلة',
        anchor: '#related-reading',
      },
      {
        label: 'المصادر',
        anchor: '#sources',
      },
    ],
    quickFacts: [
      'خطة PromptLayer المجانية: 5 مستخدمين و2,500 طلب شهرياً و10 موجّهات؛ خطة Pro بسعر $49 شهرياً',
      'خطة PromptLayer Team: $500 شهرياً، 25 مستخدماً، أكثر من 100,000 طلب شهرياً',
      'مكتبة Mirascope برخصة MIT دون رسوم ترخيص؛ صدر الإصدار 2.8.2 في 22 أكتوبر 2026',
      'Mirascope مكتبة Python، وتتوفر حزمة TypeScript بنسخة ألفا',
      'PromptPerfect: غير متاحة بعد 1 سبتمبر 2026 وفق إشعارها الرسمي',
      'تذكر PromptLayer دعمها OpenAI وAnthropic وGoogle وAmazon Bedrock وMistral وCohere وغيرها',
    ],
    sections: {
      keyTakeaways: {
        isTldr: true,
        items: [
          'PromptLayer هي الخيار المستضاف: سجلات الطلبات وإصدارات الموجّهات وإطلاقات A/B والتقييمات.',
          'Mirascope مكتبة مجانية مفتوحة المصدر للمطورين الذين يريدون استدعاءات LLM محددة الأنواع داخل شيفرتهم.',
          'توقفت PromptPerfect. ويفيد إشعارها الرسمي بأنها غير متاحة بعد 1 سبتمبر 2026 عقب استحواذ Elastic على Jina AI.',
          'تحل PromptLayer وMirascope مشكلتين مختلفتين ويمكن استخدامهما معاً.',
          'تتضمن PromptLayer ميزات تقييم. وإن كان التقييم أولويتك فقارن أيضاً Braintrust أو Promptfoo.',
          'بدائل شائعة: Pydantic AI أو Instructor أو LangChain بدلاً من Mirascope؛ وLangfuse أو LangSmith أو Braintrust بدلاً من PromptLayer.',
        ],
      },
      whatIs: {
        id: 'what-is',
        title: 'ما الذي تفعله PromptLayer وMirascope وPromptPerfect',
        content: [
          '**تعالج PromptLayer وMirascope وPromptPerfect ثلاث مشكلات مختلفة.** تسجّل PromptLayer طلباتك إلى النماذج وتدير قوالب الموجّهات. وMirascope مكتبة تحوّل استدعاءات LLM إلى دوال محددة الأنواع. أما PromptPerfect فكانت تستقبل موجّهاً وتعيد صياغته، إلى أن انتهت الخدمة عام 2026.',
          'يكمن الفرق في مرحلة العمل. تُظهر PromptLayer أداء كل إصدار أثناء الاستخدام، وتنظّم Mirascope الشيفرة التي ترسل الموجّه، وكانت PromptPerfect تعدّل صياغة الموجّه نفسه.',
          'لتصنيف أوسع راجع [Best Prompt Engineering Tools 2026](/ar/prompt-engineering/best-prompt-engineering-tools-2026)، ولأدوات التقييم وCI/CD راجع [Braintrust vs PromptHub vs Vellum vs Promptfoo](/ar/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo).',
        ],
        snippets: [
          {
            type: 'in-one-sentence',
            text: 'PromptLayer منصة موجّهات مستضافة، وMirascope مكتبة برمجية، وPromptPerfect أداة إعادة صياغة توقفت عن العمل.',
          },
          {
            type: 'in-plain-terms',
            text: 'PromptLayer هي دفتر السجلات (ماذا استقبل النموذج وبماذا رد؟)، وMirascope صندوق أدوات لكتابة الشيفرة، وPromptPerfect كانت المحرر المساعد الذي لم يعد متاحاً.',
          },
        ],
      },
      evaluationCriteria: {
        id: 'evaluation-criteria',
        title: 'كيف نقارن هذه الأدوات',
        content: [
          '**تعتمد المقارنة خمسة معايير: الاستخدام الأساسي وطريقة الدمج ودعم المزودين والمراقبة والسعر.** وهي مبنية على وثائق الشركات وصفحات الأسعار والمستودعات العامة، لا على اختبار عملي.',
          'باختصار: PromptLayer لسجل موجّهات مستضاف، وMirascope لشيفرة محددة الأنواع، ولا أيّ منهما إن كنت تريد إعادة الصياغة الآلية فقط.',
        ],
        columns: [
          'المعيار',
          'ما يقيسه',
          'لماذا يهم',
        ],
        rows: [
          {
            'المعيار': 'حالة الاستخدام الرئيسية',
            'ما يقيسه': 'المشكلة الجوهرية في سير العمل التي تحلها الأداة',
            'لماذا يهم': 'هذه الأدوات تحل مشاكل مختلفة — شراء الأداة الخاطئة يُهدر الميزانية ووقت الإعداد',
          },
          {
            'المعيار': 'طريقة التكامل',
            'ما يقيسه': 'SDK wrapper، أو مكتبة Python، أو واجهة ويب',
            'لماذا يهم': 'تحدد من يستطيع في الفريق استخدامها وكمية الإعداد المطلوبة',
          },
          {
            'المعيار': 'دعم مزوّد نماذج اللغة',
            'ما يقيسه': 'النماذج و APIs المدعومة بشكل أصلي',
            'لماذا يهم': 'الفرق التي تغيّر المزوّد أو تستخدم نماذج متعددة تحتاج دعمًا واسعًا',
          },
          {
            'المعيار': 'المراقبة',
            'ما يقيسه': 'ما إذا كانت الأداة تسجّل وتتتبّع التكاليف وتعرض الأخطاء في الإنتاج',
            'لماذا يهم': 'تصحيح الأخطاء في الإنتاج والتحكم في التكاليف يتطلبان رؤية فورية لاستدعاءات نماذج اللغة',
          },
          {
            'المعيار': 'الأسعار',
            'ما يقيسه': 'حدود الطبقة المجانية وتكاليف بدء الخطط المدفوعة',
            'لماذا يهم': 'إمكانية التنبؤ بالميزانية للفرق الصغيرة؛ الطبقات المجانية تحدد متى تحتاج إلى الترقية',
          },
        ],
      },
      promptlayer: {
        id: 'promptlayer',
        title: 'PromptLayer: مراقبة نماذج اللغة وإصدار الموجّهات',
        content: [
          '**PromptLayer منصة مستضافة لإدارة الموجّهات وتسجيل الطلبات والتقييم.** وتوفر حزم تطوير بلغتي Python وJavaScript. يمكنك تشغيل قالب محفوظ عبر `client.run(prompt_name="support-reply", input_variables={...})`، أو الإبلاغ عبر `log_request` عن الاستدعاءات التي ترسلها مباشرة إلى المزود.',
          'تحفظ السجلات المدخلات والمخرجات والنموذج وزمن الاستجابة. وتوزّع إطلاقات A/B الحركة بين الإصدارات بنسبة مئوية أو حسب شريحة المستخدمين. وتقيّم الأداة المخرجات بمجموعات بيانات أو نموذج حَكَم أو تقييم بشري أو شيفرة، ويمكن تشغيل ذلك مع كل إصدار جديد.',
          'تُحفظ القوالب بالاسم ورقم الإصدار، فيستطيع غير المبرمجين تعديلها من الواجهة دون نشر شيفرة.',
        ],
        items: [
          'Free: ‏$0، خمسة مستخدمين، 2,500 طلب شهرياً، 10 موجّهات، 10 تشغيلات تجريبية يومياً',
          'Pro: ‏$49 شهرياً، خمسة مستخدمين، 2,500 طلب فأكثر ($0.003 لكل معاملة إضافية)، موجّهات غير محدودة',
          'Team: ‏$500 شهرياً، 25 مستخدماً، 100,000 طلب فأكثر ($0.002 لكل معاملة إضافية)، Webhooks',
          'Enterprise: سعر مخصص، SSO وRBAC وموافقات النشر وHIPAA مع BAA، سحابة أوروبية أو استضافة ذاتية على GCP/AWS/Azure',
          'من المزودين: OpenAI وAzure OpenAI وAnthropic وGoogle وAmazon Bedrock وOpenRouter وMistral وCohere',
        ],
        callouts: [
          {
            type: 'warning',
            label: 'تحقق من الدمج أولاً',
            text: 'لا تُسجَّل إلا الاستدعاءات التي تمر عبر PromptLayer أو تُبلَّغ إليها. إن كان تطبيقك يستدعي المزود مباشرة فخطط لشيفرة التسجيل قبل اختيار خطة مدفوعة.',
          },
        ],
      },
      mirascope: {
        id: 'mirascope',
        title: 'Mirascope: مكتبة Python آمنة النوع لتطبيقات نماذج اللغة',
        content: [
          '**Mirascope مكتبة مفتوحة المصدر تعرّف استدعاءات LLM كدوال محددة الأنواع.** في واجهة 2.x الحالية تضيف المزخرف `@llm.call("provider/model")` إلى دالة Python، وتعيد نص الموجّه، ثم تستدعي الدالة. وتمرير نموذج Pydantic في `format` يعطيك مخرجات منظمة ومتحققاً منها.',
          'من المزودين المدمجين OpenAI وAnthropic وGoogle وTogether وGroq وOllama وMLX. ويحدد اسم النموذج المزود، فتبديل النموذج يعني غالباً تغيير هذا النص وحده.',
          'تتضمن المكتبة أيضاً مزخرفات للتتبع وإدارة الإصدارات (`ops.trace` و`ops.version`) مبنية على OpenTelemetry، وأنت تحدد وجهة بيانات التتبع. وهي شيفرة تشغّلها بنفسك، لا محرر موجّهات لغير المبرمجين.',
        ],
        items: [
          'الرخصة: MIT دون رسوم ترخيص للمكتبة',
          'اللغات: Python 3.10 فأحدث؛ وحزمة TypeScript بنسخة ألفا',
          'مخرجات منظمة: نماذج Pydantic',
          'تتبع وإدارة إصدارات بمزخرفات مبنية على OpenTelemetry',
          'تدعم استدعاء الأدوات والوكلاء والبث والتنفيذ غير المتزامن',
        ],
        callouts: [
          {
            type: 'tip',
            label: 'ما الذي تدفع ثمنه',
            text: 'المكتبة مجانية برخصة MIT. لكنك تدفع لمزود النموذج مقابل استخدام API، ولأي خدمة مستضافة، بما فيها خدمات مشروع Mirascope، شروطها الخاصة.',
          },
        ],
      },
      promptperfect: {
        id: 'promptperfect',
        title: 'PromptPerfect: توقفت عام 2026',
        content: [
          '**لم تعد PromptPerfect متاحة.** وينص الإشعار الرسمي على موقع المنتج: "Following Jina AI\'s acquisition by Elastic in October 2025, PromptPerfect will no longer be available after September 1, 2026."',
          'كانت الخدمة تعيد كتابة الموجّهات لنماذج النصوص والصور عبر واجهة ويب وAPI، ولم يتطلب استخدام الواجهة أي برمجة.',
          'يعتمد البديل على المهمة: اطلب من نموذج محادثة حديث نقد موجّهك وإعادة صياغته، أو استخدم مكتبة تحسين مثل [DSPy](https://github.com/stanfordnlp/dspy) إن كنت مبرمجاً.',
        ],
        items: [
          'الحالة: غير متاحة بعد 1 سبتمبر 2026',
          'الخطة المجانية سابقاً: 10 عمليات تحسين يومياً',
          'خطة Pro سابقاً: $19.99 شهرياً، 500 عملية يومياً',
          'خطة Pro Max سابقاً: $99.99 شهرياً، 1,500 عملية يومياً',
          'النماذج المستهدفة سابقاً: نماذج النصوص ونماذج الصور مثل Midjourney وStable Diffusion',
        ],
        callouts: [
          {
            type: 'warning',
            label: 'لا تبنِ خططك عليها',
            text: 'لا تبدأ سير عمل جديداً على PromptPerfect. أزل استدعاءاتها من النصوص البرمجية واحتفظ بما لديك من موجّهات.',
          },
          {
            type: 'warning',
            label: 'قارن الصياغات بنفسك',
            text: 'أياً كان البديل، اختبر الموجّه المعاد صياغته مقابل الأصلي بالمدخلات نفسها. فالأطول ليس أفضل بالضرورة.',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'مقارنة مباشرة: الأدوات الثلاث',
        content: [
          '**تختلف PromptLayer وMirascope في المستخدمين وطريقة الدمج والتكلفة.** ويعرض عمود PromptPerfect عرضها السابق للمرجعية.',
        ],
        columns: [
          'الميزة',
          '[PromptLayer](https://www.promptlayer.com)',
          '[Mirascope](https://mirascope.com)',
          '[PromptPerfect](https://promptperfect.jina.ai)',
        ],
        rows: [
          {
            'الميزة': 'حالة الاستخدام الرئيسية',
            PromptLayer: 'منصة موجّهات',
            Mirascope: 'تطوير تطبيقات LLM',
            PromptPerfect: 'إعادة صياغة (انتهت)',
          },
          {
            'الميزة': 'طريقة التكامل',
            PromptLayer: 'SDK ومنصة ويب',
            Mirascope: 'مكتبة Python',
            PromptPerfect: 'كانت ويب وAPI',
          },
          {
            'الميزة': 'المستخدم المستهدف',
            PromptLayer: 'فرق الهندسة والمنتج',
            Mirascope: 'المطورون',
            PromptPerfect: 'كانت لصناع المحتوى',
          },
          {
            'الميزة': 'دعم مزوّد نماذج اللغة',
            PromptLayer: 'OpenAI وAnthropic وGoogle وغيرها',
            Mirascope: 'OpenAI وAnthropic وGoogle وغيرها',
            PromptPerfect: 'غير متاحة',
          },
          {
            'الميزة': 'التسجيل في بيئة الإنتاج',
            PromptLayer: 'نعم، مستضافة',
            Mirascope: 'تتبع عبر OpenTelemetry',
            PromptPerfect: 'لا',
          },
          {
            'الميزة': 'الطبقة المجانية',
            PromptLayer: '2,500 طلب شهرياً',
            Mirascope: 'المكتبة مجانية (MIT)',
            PromptPerfect: 'غير متاحة',
          },
          {
            'الميزة': 'سعر البدء المدفوع',
            PromptLayer: '$49 شهرياً (Pro)',
            Mirascope: '$0 للمكتبة',
            PromptPerfect: 'كانت $19.99 شهرياً',
          },
        ],
        callouts: [
          {
            type: 'insight',
            label: 'يمكن الجمع بينهما',
            text: 'يستطيع الفريق كتابة استدعاءاته بمكتبة Mirascope واستخدام PromptLayer سجلاً مستضافاً ومستودعاً للموجّهات. ولا تشترط إحداهما الأخرى.',
          },
        ],
      },
      whichTool: {
        id: 'which-tool',
        title: 'اختيار الأداة حسب حالة الاستخدام',
        content: [
          '**اختر PromptLayer إن أردت تسجيل الطلبات في خدمة مستضافة وإدارة إصدارات الموجّهات وإتاحة تعديلها لغير المبرمجين وتقييم التغييرات.**',
          '**اختر Mirascope إن كنت تبرمج بلغة Python وتريد استدعاءات محددة الأنواع وقابلة للاختبار ومستقلة عن المزود دون اشتراك للمكتبة.**',
          '**إن كنت تبحث عن PromptPerfect فاطلب إعادة الصياغة من نموذج محادثة، أو استخدم DSPy للتحسين البرمجي.**',
          '**للتحقق من نجاح الموجّه لدى عدة مزودين، يرسل [PromptQuorum](/ar/features) الموجّه نفسه إلى عدة نماذج ذكاء اصطناعي جنباً إلى جنب.**',
          'لا تناسبك PromptLayer كثيراً إن كانت البيانات لا يجوز أن تغادر بنيتك ولا تريد عقد Enterprise. ولا تناسب Mirascope فريقاً لا يبرمج.',
          'لسير عمل جماعي يتضمن مسؤوليات المراجعة وبوابات CI/CD راجع [Prompt Engineering Setup for Small Teams](/ar/prompt-engineering/prompt-engineering-setup-small-teams).',
        ],
      },
      regionalContext: {
        id: 'regional-context',
        title: 'الاعتبارات الإقليمية لـ PromptLayer وMirascope وPromptPerfect',
        content: [
          '**إذا تضمنت الموجّهات بيانات شخصية فمكان معالجتها مهم.** وفق صفحة الأسعار، تُستضاف خطط Free وPro وTeam من PromptLayer في الولايات المتحدة، وتتاح السحابة الأوروبية والاستضافة الذاتية في خطة Enterprise. وتصرّح الشركة بالتزامها بمعايير SOC 2 Type 2 وGDPR وHIPAA وCCPA.',
          'تعمل Mirascope داخل تطبيقك، لكن الموجّهات تصل مع ذلك إلى مزود النموذج المستدعى ما لم تستخدم نموذجاً محلياً، مثلاً عبر Ollama.',
          'تضع أنظمة حماية البيانات الشخصية، ومنها النظام السعودي PDPL، شروطاً لنقل البيانات خارج الدولة. هذه معلومات عامة وليست استشارة قانونية.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'الأخطاء الشائعة',
        content: [
          'الخطأ الأكثر شيوعاً هو اختيار أداة لمشكلة لم تواجهها بعد.',
        ],
        numberedItems: [
          'البناء على PromptPerfect. الخدمة لم تعد متاحة وإن ظلت قوائم الأدوات القديمة تذكرها.',
          'اعتبار Mirascope وPromptLayer بديلين لبعضهما. إحداهما مكتبة والأخرى منصة مستضافة.',
          'افتراض أن المكتبة تُبقي البيانات محلياً. مع Mirascope تصل الموجّهات إلى مزود النموذج.',
          'اتباع أمثلة قديمة. دروس Mirascope 1.x تستخدم مزخرفات تختلف عن واجهة 2.x.',
          'النظر إلى الاشتراك الشهري فقط. خطط PromptLayer المدفوعة تحتسب أيضاً الاستخدام الزائد عن الحصة.',
        ],
      },
      howToChoose: {
        id: 'how-to-choose',
        title: 'كيف تختار',
        content: [
          '**أجب عن ثلاثة أسئلة: هل تحتاج لوحة تحكم مستضافة؟ هل تكتب الشيفرة؟ هل في موجّهاتك بيانات حساسة؟**',
        ],
        numberedItems: [
          'إن كان على غير المبرمجين تعديل الموجّهات ومتابعتها فابدأ بالخطة المجانية من PromptLayer.',
          'إن كنت تبرمج بلغة Python وتريد استدعاءات محددة الأنواع فأضف Mirascope.',
          'إن كنت تريد إعادة صياغة موجّه فقط فاستخدم نموذج محادثة؛ فلم تعد PromptPerfect متاحة.',
          'إن احتجت تقييماً منهجياً فجرّب تقييمات PromptLayer أو قارن Braintrust وPromptfoo.',
          'إن وجب بقاء البيانات في بنيتك فاستخدم Mirascope مع نموذج محلي، أو استفسر عن الاستضافة الذاتية لدى PromptLayer.',
        ],
        callouts: [
          {
            type: 'tip',
            label: 'ابدأ مجاناً',
            text: 'ابدأ بمكتبة Mirascope المجانية للشيفرة، ثم أضف الخطة المجانية من PromptLayer (2,500 طلب شهرياً) عند حاجتك إلى سجل مشترك. أما استخدام API فيحاسبك عليه المزود على حدة.',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'فيمَ تُستخدم PromptLayer؟',
            a: 'تسجّل طلبات LLM وتحفظ قوالب الموجّهات وإصداراتها وتوزّع الحركة بين الإصدارات وتشغّل التقييمات. تستخدمها الفرق لمعرفة أداء الموجّه في بيئة الإنتاج وتعديله دون نشر شيفرة.',
          },
          {
            q: 'ما بدائل Mirascope؟',
            a: 'أشهرها Pydantic AI للوكلاء محددي الأنواع، وInstructor للمخرجات المنظمة، وLangChain للتنسيق الأوسع، وحزم OpenAI أو Anthropic الرسمية إن كنت تستخدم مزوداً واحداً.',
          },
          {
            q: 'ما بدائل PromptLayer؟',
            a: 'من البدائل الشائعة للتسجيل وإدارة الموجّهات والتقييم: Langfuse وLangSmith وBraintrust. قارن خيارات الاستضافة والأسعار على موقع كل شركة.',
          },
          {
            q: 'هل ما زالت PromptPerfect متاحة؟',
            a: 'لا. يفيد الإشعار الرسمي بأنها غير متاحة بعد 1 سبتمبر 2026، عقب استحواذ Elastic على Jina AI في أكتوبر 2025.',
          },
          {
            q: 'ما البديل عن PromptPerfect؟',
            a: 'اطلب من نموذج محادثة حديث نقد الموجّه وإعادة صياغته ثم اختبر النسختين. ويستطيع المبرمجون استخدام DSPy، وهي مكتبة مفتوحة المصدر تحسّن الموجّهات وفق مقياس محدد.',
          },
          {
            q: 'هل أختار PromptLayer أم Mirascope؟',
            a: 'PromptLayer للسجل المستضاف ومستودع الموجّهات والتقييم، وMirascope لكتابة شيفرة محددة الأنواع. ويمكن استخدامهما معاً.',
          },
          {
            q: 'هل Mirascope أفضل من LangChain؟',
            a: 'يعتمد ذلك على المهمة. Mirascope طبقة أخف حول استدعاءات النموذج، بينما تقدم LangChain مكونات أكثر للوكلاء وسير العمل.',
          },
          {
            q: 'ما المزودون الذين تدعمهم Mirascope؟',
            a: 'من المزودين المدمجين OpenAI وAnthropic وGoogle وTogether وGroq وOllama وMLX وغيرهم. والقائمة المحدثة في وثائق Mirascope.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Braintrust vs PromptHub vs Vellum vs Promptfoo (2026) — مقارنة 4 أدوات تغطي التقييم و CI/CD واختبار A/B والتحكم في الإصدارات](/ar/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo)',
          '[أفضل أدوات هندسة الموجّهات 2026 — تصنيف 10+ أدوات عبر جميع فئات سير عمل الموجّهات](/ar/prompt-engineering/best-prompt-engineering-tools-2026)',
          '[إعداد هندسة الموجّهات للفرق الصغيرة — الأدوار وسير المراجعة وقرارات الأدوات للفرق من 2–10 أشخاص](/ar/prompt-engineering/prompt-engineering-setup-small-teams)',
          '[كيف تقيّم جودة الموجّهات — المقاييس ودوال التسجيل والأطر لقياس دقة وملاءمة مخرجات نماذج اللغة](/ar/prompt-engineering/how-to-evaluate-prompt-quality)',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[أسعار PromptLayer](https://www.promptlayer.com/pricing): الخطط والحدود وخيارات الاستضافة.',
          '[وثائق PromptLayer](https://docs.promptlayer.com): حزم التطوير والمزودون وإطلاقات A/B والتقييمات.',
          '[مستودع Mirascope على GitHub](https://github.com/Mirascope/mirascope): الشيفرة ورخصة MIT والإصدارات.',
          '[Mirascope على PyPI](https://pypi.org/project/mirascope/): الإصدار الحالي ومتطلبات Python.',
          '[موقع PromptPerfect](https://promptperfect.jina.ai): الإشعار الرسمي بانتهاء الخدمة.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'PromptLayer vs Mirascope vs PromptPerfect (2026)',
      description: 'PromptLayer منصة موجّهات مستضافة، وMirascope مكتبة مجانية لشيفرة LLM محددة الأنواع، وتوقفت PromptPerfect عام 2026. الميزات والأسعار والبدائل.',
      datePublished: '2026-04-10',
      dateModified: '2026-12-11',
      author: authorPerson(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      url: 'https://www.promptquorum.com/ar/prompt-engineering/promptlayer-vs-mirascope-vs-promptperfect',
      inLanguage: 'ar',
      about: [
        {
          '@type': 'Thing',
          name: 'إدارة الموجّهات',
        },
        {
          '@type': 'Thing',
          name: 'مراقبة نماذج اللغة',
        },
        {
          '@type': 'SoftwareApplication',
          name: 'PromptLayer',
        },
        {
          '@type': 'SoftwareApplication',
          name: 'Mirascope',
        },
        {
          '@type': 'SoftwareApplication',
          name: 'PromptPerfect',
        },
      ],
      proficiencyLevel: 'Intermediate',
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: [
          '.article-intro',
          '.key-takeaways',
        ],
      },
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'PromptLayer vs Mirascope vs PromptPerfect: مقارنة الأدوات',
      inLanguage: 'ar',
      url: 'https://www.promptquorum.com/ar/prompt-engineering/promptlayer-vs-mirascope-vs-promptperfect',
      numberOfItems: 3,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'PromptLayer',
          description: 'منصة مستضافة لتسجيل الطلبات وإدارة إصدارات الموجّهات وإطلاقات A/B والتقييم',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Mirascope',
          description: 'مكتبة مفتوحة المصدر لاستدعاءات LLM محددة الأنواع مع مخرجات Pydantic',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'PromptPerfect',
          description: 'خدمة سابقة لإعادة كتابة الموجّهات، غير متاحة بعد 1 سبتمبر 2026',
        },
      ],
    },
  },
  pt: {
    theme: 'Ferramentas e Plataformas',
    designSkin: 'hub',
    heroImage: '/images/promptlayer-vs-mirascope-vs-promptperfect-overview-hero-pt.webp',
    title: 'PromptLayer vs Mirascope vs PromptPerfect (2026)',
    seoTitle: 'PromptLayer vs Mirascope 2026: comparação e alternativas',
    metaDescription: 'PromptLayer (Pro $49/mês) registra e versiona prompts, Mirascope é uma biblioteca MIT gratuita e o PromptPerfect saiu do ar em 2026. Compare as opções.',
    intro: '**O PromptLayer é uma plataforma hospedada que registra, versiona e avalia prompts (plano gratuito, Pro $49/mês). O Mirascope é uma biblioteca gratuita com licença MIT para escrever código LLM tipado. O PromptPerfect, um serviço de reescrita de prompts, não está mais disponível: o aviso oficial definiu 1º de setembro de 2026 como data final.**',
    publishDate: '2026-04-10',
    dateModified: '2026-12-11',
    readTime: '8 min de leitura',
    educationalLevel: 'Intermediate',
    audience: 'Engenheiros de prompts e desenvolvedores escolhendo entre PromptLayer, Mirascope e PromptPerfect',
    primaryTerm: 'PromptLayer vs Mirascope vs PromptPerfect',
    aboutTopics: [
      'Gerenciamento de Prompts',
      'Observabilidade LLM',
      'Otimização de Prompts',
    ],
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    lastFactChecked: '2026-12-11',
    leadAnswerBlock: '**Escolha o PromptLayer para registrar, versionar e avaliar prompts em uma plataforma hospedada. Escolha o Mirascope para escrever código LLM tipado em Python com uma biblioteca MIT gratuita. O PromptPerfect saiu do ar depois de 1º de setembro de 2026 e deixou de ser uma opção.**',
    toc: [
      {
        label: 'O que fazem PromptLayer, Mirascope e PromptPerfect',
        anchor: '#what-is',
      },
      {
        label: 'Como comparamos essas ferramentas',
        anchor: '#evaluation-criteria',
      },
      {
        label: 'PromptLayer: observabilidade LLM e versionamento de prompts',
        anchor: '#promptlayer',
      },
      {
        label: 'Mirascope: SDK Python type-safe para apps LLM',
        anchor: '#mirascope',
      },
      {
        label: 'PromptPerfect: encerrado em 2026',
        anchor: '#promptperfect',
      },
      {
        label: 'Frente a frente: as 3 ferramentas comparadas',
        anchor: '#comparison-table',
      },
      {
        label: 'Seleção de ferramenta por caso de uso',
        anchor: '#which-tool',
      },
      {
        label: 'Considerações regionais',
        anchor: '#regional-context',
      },
      {
        label: 'Erros comuns',
        anchor: '#common-mistakes',
      },
      {
        label: 'Como escolher',
        anchor: '#how-to-choose',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: 'Leituras relacionadas',
        anchor: '#related-reading',
      },
      {
        label: 'Fontes',
        anchor: '#sources',
      },
    ],
    quickFacts: [
      'PromptLayer Free: 5 usuários, 2.500 requisições/mês, 10 prompts; Pro: $49/mês',
      'PromptLayer Team: $500/mês, 25 usuários, mais de 100.000 requisições/mês',
      'Biblioteca Mirascope: licença MIT, sem custo de licença; versão 2.8.2 de 22 de outubro de 2026',
      'O Mirascope é uma biblioteca Python; há um pacote TypeScript em versão alfa',
      'PromptPerfect: indisponível depois de 1º de setembro de 2026, segundo o aviso oficial',
      'O PromptLayer lista OpenAI, Anthropic, Google, Amazon Bedrock, Mistral, Cohere e outros provedores',
    ],
    sections: {
      keyTakeaways: {
        isTldr: true,
        items: [
          'O PromptLayer é a opção hospedada: logs de requisições, versões de prompts, releases A/B e avaliações.',
          'O Mirascope é uma biblioteca gratuita e de código aberto para quem quer chamadas LLM tipadas no próprio código.',
          'O PromptPerfect foi encerrado. O aviso oficial diz que ele não está disponível depois de 1º de setembro de 2026, após a compra da Jina AI pela Elastic.',
          'PromptLayer e Mirascope resolvem problemas diferentes e podem ser usados juntos.',
          'O PromptLayer inclui avaliações. Se avaliar é o principal, compare Braintrust ou Promptfoo.',
          'Alternativas comuns: Pydantic AI, Instructor ou LangChain no lugar do Mirascope; Langfuse, LangSmith ou Braintrust no lugar do PromptLayer.',
        ],
      },
      whatIs: {
        id: 'what-is',
        title: 'O que fazem PromptLayer, Mirascope e PromptPerfect',
        content: [
          '**PromptLayer, Mirascope e PromptPerfect tratavam de três problemas diferentes.** O PromptLayer registra suas requisições e gerencia modelos de prompt. O Mirascope é uma biblioteca que transforma chamadas LLM em funções tipadas. O PromptPerfect recebia um prompt e devolvia uma versão reescrita, até o serviço acabar em 2026.',
          'A diferença está na etapa do trabalho. O PromptLayer mostra como cada versão se comporta em uso. O Mirascope estrutura o código que envia o prompt. O PromptPerfect editava a redação do prompt.',
          'Para um ranking mais amplo, veja [Best Prompt Engineering Tools 2026](/pt/prompt-engineering/best-prompt-engineering-tools-2026). Para avaliação e CI/CD, veja [Braintrust vs PromptHub vs Vellum vs Promptfoo](/pt/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo).',
        ],
        snippets: [
          {
            type: 'in-one-sentence',
            text: 'O PromptLayer é uma plataforma hospedada de prompts, o Mirascope é uma biblioteca de código e o PromptPerfect era um reescritor de prompts que foi encerrado.',
          },
          {
            type: 'in-plain-terms',
            text: 'O PromptLayer é o diário de bordo (o que o modelo recebeu e respondeu?), o Mirascope é a caixa de ferramentas do código e o PromptPerfect era o revisor que não existe mais.',
          },
        ],
      },
      evaluationCriteria: {
        id: 'evaluation-criteria',
        title: 'Como comparamos essas ferramentas',
        content: [
          '**A comparação usa cinco critérios: caso de uso principal, integração, provedores compatíveis, observabilidade e preço.** Ela se baseia em documentação, páginas de preço e repositórios públicos, não em testes próprios.',
          'Em resumo: PromptLayer para um registro hospedado de prompts, Mirascope para código LLM tipado, e nenhum dos dois se você só quer reescrita automática.',
        ],
        columns: [
          'Critério',
          'O que mede',
          'Por que importa',
        ],
        rows: [
          {
            'Critério': 'Caso de uso principal',
            'O que mede': 'O problema central do fluxo de trabalho que a ferramenta resolve',
            'Por que importa': 'Essas ferramentas resolvem problemas distintos — comprar a errada desperdiça orçamento e tempo de configuração',
          },
          {
            'Critério': 'Método de integração',
            'O que mede': 'SDK wrapper, biblioteca Python ou interface web',
            'Por que importa': 'Determina quem na equipe pode usá-la e quanta configuração é necessária',
          },
          {
            'Critério': 'Suporte a provedor LLM',
            'O que mede': 'Quais modelos e APIs são suportados nativamente',
            'Por que importa': 'Equipes que trocam de provedor ou usam múltiplos modelos precisam de suporte amplo',
          },
          {
            'Critério': 'Observabilidade',
            'O que mede': 'Se a ferramenta registra, rastreia custos e mostra erros em produção',
            'Por que importa': 'Depuração em produção e controle de custos requerem visibilidade em tempo real das chamadas LLM',
          },
          {
            'Critério': 'Preços',
            'O que mede': 'Limites do nível gratuito e custos iniciais de planos pagos',
            'Por que importa': 'Previsibilidade orçamentária para equipes pequenas; o nível gratuito indica quando pagar',
          },
        ],
      },
      promptlayer: {
        id: 'promptlayer',
        title: 'PromptLayer: observabilidade LLM e versionamento de prompts',
        content: [
          '**O PromptLayer é uma plataforma hospedada de gestão de prompts, registro de requisições e avaliação.** Há SDKs para Python e JavaScript. Você executa um modelo salvo com `client.run(prompt_name="support-reply", input_variables={...})` ou informa com `log_request` as chamadas feitas direto a um provedor.',
          'Os logs guardam entradas, saídas, modelo e latência. Releases A/B dividem o tráfego entre versões por porcentagem ou segmento de usuários. As avaliações pontuam saídas com datasets, LLM como juiz, revisão humana ou código, e podem rodar a cada nova versão.',
          'Os modelos de prompt são salvos por nome e versão, então quem não programa pode editá-los na interface web sem deploy.',
        ],
        items: [
          'Free: $0, 5 usuários, 2.500 requisições/mês, 10 prompts, 10 execuções no playground/dia',
          'Pro: $49/mês, 5 usuários, 2.500+ requisições ($0,003 por transação extra), prompts ilimitados',
          'Team: $500/mês, 25 usuários, 100.000+ requisições ($0,002 por transação extra), webhooks',
          'Enterprise: preço sob consulta, SSO, RBAC, aprovação de deploy, HIPAA com BAA, nuvem na UE ou auto-hospedagem em GCP/AWS/Azure',
          'Provedores: OpenAI, Azure OpenAI, Anthropic, Google, Amazon Bedrock, OpenRouter, Mistral e Cohere, entre outros',
        ],
        callouts: [
          {
            type: 'warning',
            label: 'Verifique a integração antes',
            text: 'São registradas as chamadas que passam pelo PromptLayer ou que você informa a ele. Se a sua aplicação chama um provedor direto, planeje esse código antes de assinar um plano pago.',
          },
        ],
      },
      mirascope: {
        id: 'mirascope',
        title: 'Mirascope: SDK Python type-safe para apps LLM',
        content: [
          '**O Mirascope é uma biblioteca de código aberto que define chamadas LLM como funções tipadas.** Na API 2.x atual, você decora uma função Python com `@llm.call("provider/model")`, retorna o texto do prompt e chama a função. Passar um modelo Pydantic em `format` gera saída estruturada e validada.',
          'Os provedores integrados incluem OpenAI, Anthropic, Google, Together, Groq, Ollama e MLX. A string do modelo escolhe o provedor, então trocar de modelo costuma ser trocar essa string.',
          'A biblioteca também traz decoradores de tracing e versionamento (`ops.trace`, `ops.version`) baseados em OpenTelemetry, e você escolhe para onde enviar os traces. É código que você mesmo executa, não um editor de prompts para quem não programa.',
        ],
        items: [
          'Licença: MIT, sem custo de licença pela biblioteca',
          'Linguagens: Python 3.10 ou superior; pacote TypeScript em alfa',
          'Saída estruturada: modelos Pydantic',
          'Tracing e versionamento com decoradores baseados em OpenTelemetry',
          'Suporta chamadas de ferramentas, agentes, streaming e async',
        ],
        callouts: [
          {
            type: 'tip',
            label: 'Pelo que você paga',
            text: 'A biblioteca é gratuita sob a licença MIT. O uso da API continua sendo pago ao provedor do modelo, e serviços hospedados, inclusive os do projeto Mirascope, têm termos próprios.',
          },
        ],
      },
      promptperfect: {
        id: 'promptperfect',
        title: 'PromptPerfect: encerrado em 2026',
        content: [
          '**O PromptPerfect não está mais disponível.** O aviso oficial no site do produto diz: "Following Jina AI\'s acquisition by Elastic in October 2025, PromptPerfect will no longer be available after September 1, 2026."',
          'O serviço reescrevia prompts para modelos de texto e imagem por uma interface web e uma API. Para usar a interface web não era preciso programar.',
          'O substituto depende da tarefa: peça a um modelo de chat atual para criticar e reescrever o prompt ou, se você programa, use uma biblioteca de otimização como o [DSPy](https://github.com/stanfordnlp/dspy).',
        ],
        items: [
          'Status: indisponível depois de 1º de setembro de 2026',
          'Antigo plano gratuito: 10 otimizações/dia',
          'Antigo plano Pro: $19,99/mês, 500 otimizações/dia',
          'Antigo plano Pro Max: $99,99/mês, 1.500 otimizações/dia',
          'Antigos alvos: modelos de texto e de imagem como Midjourney e Stable Diffusion',
        ],
        callouts: [
          {
            type: 'warning',
            label: 'Não conte com o PromptPerfect',
            text: 'Não comece fluxos novos com o PromptPerfect. Remova as chamadas de API dos scripts e guarde os prompts que você ainda tiver.',
          },
          {
            type: 'warning',
            label: 'Compare você mesmo',
            text: 'Com qualquer substituto, teste o prompt reescrito contra o original com as mesmas entradas. Mais longo não significa melhor.',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Frente a frente: as 3 ferramentas comparadas',
        content: [
          '**PromptLayer e Mirascope diferem em público, integração e custo.** A coluna do PromptPerfect mostra a oferta antiga como referência.',
        ],
        columns: [
          'Característica',
          '[PromptLayer](https://www.promptlayer.com)',
          '[Mirascope](https://mirascope.com)',
          '[PromptPerfect](https://promptperfect.jina.ai)',
        ],
        rows: [
          {
            'Característica': 'Caso de uso principal',
            PromptLayer: 'Plataforma de prompts',
            Mirascope: 'Desenvolvimento de apps LLM',
            PromptPerfect: 'Reescrita (encerrada)',
          },
          {
            'Característica': 'Método de integração',
            PromptLayer: 'SDK + plataforma web',
            Mirascope: 'Biblioteca Python',
            PromptPerfect: 'Era web + API',
          },
          {
            'Característica': 'Usuário-alvo',
            PromptLayer: 'Engenharia e produto',
            Mirascope: 'Desenvolvedores',
            PromptPerfect: 'Eram criadores',
          },
          {
            'Característica': 'Suporte a provedor LLM',
            PromptLayer: 'OpenAI, Anthropic, Google e mais',
            Mirascope: 'OpenAI, Anthropic, Google e mais',
            PromptPerfect: 'Indisponível',
          },
          {
            'Característica': 'Logging em produção',
            PromptLayer: 'Sim, hospedado',
            Mirascope: 'Tracing com OpenTelemetry',
            PromptPerfect: 'Não',
          },
          {
            'Característica': 'Nível gratuito',
            PromptLayer: '2.500 requisições/mês',
            Mirascope: 'Biblioteca gratuita (MIT)',
            PromptPerfect: 'Indisponível',
          },
          {
            'Característica': 'Preço inicial pago',
            PromptLayer: '$49/mês (Pro)',
            Mirascope: '$0 pela biblioteca',
            PromptPerfect: 'Era $19,99/mês',
          },
        ],
        callouts: [
          {
            type: 'insight',
            label: 'Dá para combinar',
            text: 'Uma equipe pode escrever as chamadas com o Mirascope e usar o PromptLayer como log hospedado e registro de prompts. Um não exige o outro.',
          },
        ],
      },
      whichTool: {
        id: 'which-tool',
        title: 'Seleção de ferramenta por caso de uso',
        content: [
          '**Escolha o PromptLayer se quiser registrar requisições em um serviço hospedado, versionar prompts, deixar não programadores editá-los e avaliar mudanças.**',
          '**Escolha o Mirascope se você programa em Python e quer chamadas LLM tipadas, testáveis e independentes de provedor, sem assinatura pela biblioteca.**',
          '**Se você procurava o PromptPerfect, peça a reescrita a um modelo de chat ou use o DSPy para otimizar por código.**',
          '**Para ver se um prompt funciona em vários provedores, o [PromptQuorum](/pt/features) envia o mesmo prompt a vários modelos de IA lado a lado.**',
          'O PromptLayer se encaixa pior se os dados não podem sair da sua infraestrutura e você não quer contrato Enterprise. O Mirascope se encaixa pior se a equipe não programa.',
          'Para um fluxo de equipe com responsáveis por revisão e etapas de CI/CD, veja [Prompt Engineering Setup for Small Teams](/pt/prompt-engineering/prompt-engineering-setup-small-teams).',
        ],
      },
      regionalContext: {
        id: 'regional-context',
        title: 'Considerações regionais para PromptLayer, Mirascope e PromptPerfect',
        content: [
          '**Se os prompts contêm dados pessoais, importa onde eles são processados.** Segundo a página de preços, o PromptLayer hospeda os planos Free, Pro e Team nos EUA; nuvem na UE e auto-hospedagem são opções Enterprise. A empresa declara conformidade com SOC 2 Type 2, GDPR, HIPAA e CCPA.',
          'O Mirascope roda dentro da sua aplicação. Os prompts ainda chegam ao provedor do modelo chamado, a menos que você use um modelo local, por exemplo via Ollama.',
          'Pela LGPD, a transferência internacional de dados pessoais precisa de uma das hipóteses previstas na lei. Isto é informação geral, não é aconselhamento jurídico.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erros comuns',
        content: [
          'O erro mais comum é escolher uma ferramenta para um problema que você ainda não tem.',
        ],
        numberedItems: [
          'Construir sobre o PromptPerfect. O serviço não está mais disponível, embora listas antigas ainda o citem.',
          'Tratar Mirascope e PromptLayer como substitutos. Um é uma biblioteca, o outro uma plataforma hospedada.',
          'Achar que uma biblioteca mantém os dados locais. Com o Mirascope os prompts ainda vão ao provedor.',
          'Seguir exemplos antigos. Tutoriais do Mirascope 1.x usam decoradores diferentes da API 2.x.',
          'Olhar só a mensalidade. Os planos pagos do PromptLayer também cobram o uso acima do incluído.',
        ],
      },
      howToChoose: {
        id: 'how-to-choose',
        title: 'Como escolher',
        content: [
          '**Responda três perguntas: você precisa de um painel hospedado? Você programa? Os prompts têm dados sensíveis?**',
        ],
        numberedItems: [
          'Se quem não programa precisa editar e acompanhar prompts, comece pelo plano gratuito do PromptLayer.',
          'Se você programa em Python e quer chamadas tipadas, adicione o Mirascope.',
          'Se só quer reescrever um prompt, use um modelo de chat; o PromptPerfect não é mais oferecido.',
          'Se precisa de avaliação sistemática, teste as avaliações do PromptLayer ou compare Braintrust e Promptfoo.',
          'Se os dados precisam ficar na sua infraestrutura, use o Mirascope com modelo local ou pergunte sobre a auto-hospedagem do PromptLayer.',
        ],
        callouts: [
          {
            type: 'tip',
            label: 'Comece de graça',
            text: 'Comece com o Mirascope (biblioteca gratuita) e adicione o plano gratuito do PromptLayer (2.500 requisições/mês) quando precisar de um log compartilhado. O uso da API é cobrado à parte pelo provedor.',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Para que serve o PromptLayer?',
            a: 'O PromptLayer registra requisições LLM, salva e versiona modelos de prompt, divide tráfego entre versões e roda avaliações. Serve para ver o que um prompt fez em produção e mudá-lo sem deploy.',
          },
          {
            q: 'Quais são as alternativas ao Mirascope?',
            a: 'As mais comuns são Pydantic AI para agentes tipados, Instructor para saída estruturada, LangChain para orquestração maior e os SDKs oficiais da OpenAI ou Anthropic se você usa um só provedor.',
          },
          {
            q: 'Quais são as alternativas ao PromptLayer?',
            a: 'Langfuse, LangSmith e Braintrust são alternativas comuns para logging, gestão de prompts e avaliação. Compare hospedagem e preços no site de cada empresa.',
          },
          {
            q: 'O PromptPerfect ainda está disponível?',
            a: 'Não. O aviso oficial diz que ele não está disponível depois de 1º de setembro de 2026, após a compra da Jina AI pela Elastic em outubro de 2025.',
          },
          {
            q: 'O que usar no lugar do PromptPerfect?',
            a: 'Peça a um modelo de chat atual para criticar e reescrever o prompt e teste as duas versões. Quem programa pode usar o DSPy, biblioteca aberta que otimiza prompts com base em uma métrica.',
          },
          {
            q: 'Escolho PromptLayer ou Mirascope?',
            a: 'PromptLayer para log hospedado, registro de prompts e avaliações; Mirascope para escrever código LLM tipado. Eles podem ser usados juntos.',
          },
          {
            q: 'O Mirascope é melhor que o LangChain?',
            a: 'Depende da tarefa. O Mirascope é uma camada mais fina sobre as chamadas ao modelo; o LangChain oferece mais componentes para agentes e fluxos.',
          },
          {
            q: 'Quais provedores o Mirascope suporta?',
            a: 'Entre os integrados estão OpenAI, Anthropic, Google, Together, Groq, Ollama e MLX. A documentação do Mirascope traz a lista atual.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Braintrust vs PromptHub vs Vellum vs Promptfoo (2026) — comparativa de 4 ferramentas que cobre avaliação, CI/CD, testes A/B e controle de versões](/pt/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo)',
          '[Melhores ferramentas de prompt engineering 2026 — ranking de 10+ ferramentas em todas as categorias de fluxo de trabalho de prompts](/pt/prompt-engineering/best-prompt-engineering-tools-2026)',
          '[Configuração de prompt engineering para equipes pequenas — funções, fluxos de revisão e decisões de ferramentas para equipes de 2 a 10 pessoas](/pt/prompt-engineering/prompt-engineering-setup-small-teams)',
          '[Como avaliar a qualidade de prompts — métricas, funções de pontuação e frameworks para medir a precisão e relevância da saída LLM](/pt/prompt-engineering/how-to-evaluate-prompt-quality)',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Preços do PromptLayer](https://www.promptlayer.com/pricing): planos, limites e hospedagem.',
          '[Documentação do PromptLayer](https://docs.promptlayer.com): SDKs, provedores, releases A/B e avaliações.',
          '[Mirascope no GitHub](https://github.com/Mirascope/mirascope): código-fonte, licença MIT e versões.',
          '[Mirascope no PyPI](https://pypi.org/project/mirascope/): versão atual e requisitos de Python.',
          '[Site do PromptPerfect](https://promptperfect.jina.ai): aviso oficial de encerramento.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'PromptLayer vs Mirascope vs PromptPerfect (2026)',
      description: 'O PromptLayer é uma plataforma hospedada de prompts, o Mirascope uma biblioteca gratuita para código LLM tipado e o PromptPerfect foi encerrado em 2026. Recursos, preços e alternativas.',
      datePublished: '2026-04-10',
      dateModified: '2026-12-11',
      author: authorPerson(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      url: 'https://www.promptquorum.com/pt/prompt-engineering/promptlayer-vs-mirascope-vs-promptperfect',
      inLanguage: 'pt-BR',
      about: [
        {
          '@type': 'Thing',
          name: 'Gerenciamento de Prompts',
        },
        {
          '@type': 'Thing',
          name: 'Observabilidade LLM',
        },
        {
          '@type': 'SoftwareApplication',
          name: 'PromptLayer',
        },
        {
          '@type': 'SoftwareApplication',
          name: 'Mirascope',
        },
        {
          '@type': 'SoftwareApplication',
          name: 'PromptPerfect',
        },
      ],
      proficiencyLevel: 'Intermediate',
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: [
          '.article-intro',
          '.key-takeaways',
        ],
      },
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'PromptLayer vs Mirascope vs PromptPerfect: Comparativa de ferramentas',
      inLanguage: 'pt-BR',
      url: 'https://www.promptquorum.com/pt/prompt-engineering/promptlayer-vs-mirascope-vs-promptperfect',
      numberOfItems: 3,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'PromptLayer',
          description: 'Plataforma hospedada para logs, versionamento de prompts, releases A/B e avaliações',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Mirascope',
          description: 'Biblioteca de código aberto para chamadas LLM tipadas com saída Pydantic',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'PromptPerfect',
          description: 'Antigo serviço de reescrita de prompts, indisponível depois de 1º de setembro de 2026',
        },
      ],
    },
  },
  fr: {
    theme: 'Outils & Plateformes',
    designSkin: 'hub',
    heroImage: '/images/promptlayer-vs-mirascope-vs-promptperfect-overview-hero-fr.webp',
    title: 'PromptLayer vs Mirascope vs PromptPerfect (2026)',
    seoTitle: 'PromptLayer vs Mirascope 2026 : comparatif et alternatives',
    metaDescription: 'PromptLayer (Pro $49/mois) journalise et versionne les prompts, Mirascope est une bibliothèque MIT gratuite, PromptPerfect a fermé en 2026. Comparatif.',
    intro: '**PromptLayer est une plateforme hébergée qui journalise, versionne et évalue les prompts (offre gratuite, Pro à $49/mois). Mirascope est une bibliothèque gratuite sous licence MIT pour écrire du code LLM typé. PromptPerfect, un service de réécriture de prompts, n’est plus disponible : son avis officiel fixait la fin au 1er septembre 2026.**',
    publishDate: '2026-04-10',
    dateModified: '2026-12-11',
    readTime: '8 min de lecture',
    educationalLevel: 'Intermediate',
    audience: 'Ingénieurs prompt et développeurs choisissant entre PromptLayer, Mirascope et PromptPerfect',
    primaryTerm: 'PromptLayer vs Mirascope vs PromptPerfect',
    aboutTopics: [
      'Prompt Management',
      'LLM Observability',
      'Prompt Optimization',
    ],
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    lastFactChecked: '2026-12-11',
    leadAnswerBlock: '**Choisissez PromptLayer pour journaliser, versionner et évaluer vos prompts sur une plateforme hébergée. Choisissez Mirascope pour écrire du code LLM typé en Python avec une bibliothèque MIT gratuite. PromptPerfect a fermé après le 1er septembre 2026 : ce n’est plus une option.**',
    toc: [
      {
        label: 'Ce que font PromptLayer, Mirascope et PromptPerfect',
        anchor: '#what-is',
      },
      {
        label: 'Critères de comparaison des outils',
        anchor: '#evaluation-criteria',
      },
      {
        label: 'PromptLayer : observabilité LLM et gestion des versions de prompts',
        anchor: '#promptlayer',
      },
      {
        label: 'Mirascope : SDK Python à typage fort pour applications LLM',
        anchor: '#mirascope',
      },
      {
        label: 'PromptPerfect : fermé en 2026',
        anchor: '#promptperfect',
      },
      {
        label: 'Comparatif direct : les 3 outils face à face',
        anchor: '#comparison-table',
      },
      {
        label: 'Choix de l\'outil selon le cas d\'usage',
        anchor: '#which-tool',
      },
      {
        label: 'Considérations régionales',
        anchor: '#regional-context',
      },
      {
        label: 'Erreurs courantes',
        anchor: '#common-mistakes',
      },
      {
        label: 'Comment choisir',
        anchor: '#how-to-choose',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: 'Lectures complémentaires',
        anchor: '#related-reading',
      },
      {
        label: 'Sources',
        anchor: '#sources',
      },
    ],
    quickFacts: [
      'PromptLayer Free : 5 utilisateurs, 2 500 requêtes/mois, 10 prompts ; Pro : $49/mois',
      'PromptLayer Team : $500/mois, 25 utilisateurs, plus de 100 000 requêtes/mois',
      'Bibliothèque Mirascope : licence MIT, sans frais de licence ; version 2.8.2 du 22 octobre 2026',
      'Mirascope est une bibliothèque Python ; un paquet TypeScript existe en version alpha',
      'PromptPerfect : plus disponible après le 1er septembre 2026, selon son avis officiel',
      'PromptLayer cite OpenAI, Anthropic, Google, Amazon Bedrock, Mistral, Cohere et d’autres fournisseurs',
    ],
    sections: {
      keyTakeaways: {
        isTldr: true,
        items: [
          'PromptLayer est l’option hébergée : journaux de requêtes, versions de prompts, déploiements A/B et évaluations.',
          'Mirascope est une bibliothèque open source gratuite pour les développeurs qui veulent des appels LLM typés dans leur propre code.',
          'PromptPerfect a fermé. Son avis officiel indique qu’il n’est plus disponible après le 1er septembre 2026, à la suite du rachat de Jina AI par Elastic.',
          'PromptLayer et Mirascope répondent à des besoins différents et peuvent s’utiliser ensemble.',
          'PromptLayer comprend des évaluations. Si l’évaluation est prioritaire, comparez Braintrust ou Promptfoo.',
          'Alternatives courantes : Pydantic AI, Instructor ou LangChain pour Mirascope ; Langfuse, LangSmith ou Braintrust pour PromptLayer.',
        ],
      },
      whatIs: {
        id: 'what-is',
        title: 'Ce que font PromptLayer, Mirascope et PromptPerfect',
        content: [
          '**PromptLayer, Mirascope et PromptPerfect répondaient à trois problèmes distincts.** PromptLayer enregistre vos requêtes LLM et gère les modèles de prompts. Mirascope est une bibliothèque qui transforme les appels LLM en fonctions typées. PromptPerfect recevait un prompt et en renvoyait une version réécrite, jusqu’à l’arrêt du service en 2026.',
          'La différence tient à l’étape de travail. PromptLayer montre comment chaque version se comporte en usage réel. Mirascope structure le code qui envoie le prompt. PromptPerfect retouchait la formulation du prompt.',
          'Pour un classement plus large, voir [Best Prompt Engineering Tools 2026](/fr/prompt-engineering/best-prompt-engineering-tools-2026). Pour l’évaluation et la CI/CD, voir [Braintrust vs PromptHub vs Vellum vs Promptfoo](/fr/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo).',
        ],
        snippets: [
          {
            type: 'in-one-sentence',
            text: 'PromptLayer est une plateforme de prompts hébergée, Mirascope une bibliothèque de code, et PromptPerfect un outil de réécriture qui a fermé.',
          },
          {
            type: 'in-plain-terms',
            text: 'PromptLayer est le journal de bord (qu’a reçu et répondu le modèle ?), Mirascope la boîte à outils pour le code, et PromptPerfect le relecteur qui n’existe plus.',
          },
        ],
      },
      evaluationCriteria: {
        id: 'evaluation-criteria',
        title: 'Critères de comparaison des outils',
        content: [
          '**Ce comparatif porte sur cinq critères : usage principal, intégration, fournisseurs pris en charge, observabilité et prix.** Il repose sur la documentation, les pages tarifaires et les dépôts publics, et non sur des essais de notre part.',
          'En bref : PromptLayer pour un journal de prompts hébergé, Mirascope pour du code LLM typé, et aucun des deux si vous cherchez seulement la réécriture automatique.',
        ],
        columns: [
          'Critère',
          'Ce qui est mesuré',
          'Pourquoi c\'est important',
        ],
        rows: [
          {
            'Critère': 'Cas d\'usage principal',
            'Ce qui est mesuré': 'Le problème de workflow central résolu par l\'outil',
            'Pourquoi c\'est important': 'Ces outils résolvent des problèmes différents — choisir le mauvais gaspille budget et temps de configuration',
          },
          {
            'Critère': 'Méthode d\'intégration',
            'Ce qui est mesuré': 'Wrapper SDK, bibliothèque Python ou interface web',
            'Pourquoi c\'est important': 'Détermine qui dans l\'équipe peut l\'utiliser et la complexité de la mise en place',
          },
          {
            'Critère': 'Support des fournisseurs LLM',
            'Ce qui est mesuré': 'Quels modèles et APIs sont supportés nativement',
            'Pourquoi c\'est important': 'Les équipes changeant de fournisseur ou utilisant plusieurs modèles ont besoin d\'un support étendu',
          },
          {
            'Critère': 'Observabilité',
            'Ce qui est mesuré': 'Si l\'outil journalise, suit les coûts et remonte les erreurs en production',
            'Pourquoi c\'est important': 'Le débogage et le contrôle des coûts en production nécessitent une visibilité en temps réel',
          },
          {
            'Critère': 'Tarification',
            'Ce qui est mesuré': 'Limites du plan gratuit et coût de départ des plans payants',
            'Pourquoi c\'est important': 'Prévisibilité budgétaire pour les petites équipes ; le plan gratuit indique quand payer',
          },
        ],
      },
      promptlayer: {
        id: 'promptlayer',
        title: 'PromptLayer : observabilité LLM et gestion des versions de prompts',
        content: [
          '**PromptLayer est une plateforme hébergée de gestion de prompts, de journalisation et d’évaluation.** Elle propose des SDK Python et JavaScript. Vous exécutez un modèle enregistré avec `client.run(prompt_name="support-reply", input_variables={...})`, ou vous déclarez avec `log_request` les appels faits directement à un fournisseur.',
          'Les journaux conservent entrées, sorties, modèle et latence. Les déploiements A/B répartissent le trafic entre versions par pourcentage ou segment d’utilisateurs. Les évaluations notent les sorties avec des jeux de données, un LLM juge, une relecture humaine ou du code, et peuvent se lancer à chaque nouvelle version.',
          'Les modèles de prompts sont enregistrés par nom et version : les non-développeurs peuvent les modifier dans l’interface web sans déploiement.',
        ],
        items: [
          'Free : $0, 5 utilisateurs, 2 500 requêtes/mois, 10 prompts, 10 exécutions playground/jour',
          'Pro : $49/mois, 5 utilisateurs, 2 500+ requêtes ($0,003 par transaction supplémentaire), prompts illimités',
          'Team : $500/mois, 25 utilisateurs, 100 000+ requêtes ($0,002 par transaction supplémentaire), webhooks',
          'Enterprise : sur devis, SSO, RBAC, approbation des déploiements, HIPAA avec BAA, cloud UE ou auto-hébergement sur GCP/AWS/Azure',
          'Fournisseurs : OpenAI, Azure OpenAI, Anthropic, Google, Amazon Bedrock, OpenRouter, Mistral et Cohere, entre autres',
        ],
        callouts: [
          {
            type: 'warning',
            label: 'Vérifiez d’abord l’intégration',
            text: 'Sont journalisés les appels qui passent par PromptLayer ou que vous lui déclarez. Si votre application appelle un fournisseur directement, prévoyez ce code avant de choisir une offre payante.',
          },
        ],
      },
      mirascope: {
        id: 'mirascope',
        title: 'Mirascope : SDK Python à typage fort pour applications LLM',
        content: [
          '**Mirascope est une bibliothèque open source qui définit les appels LLM comme des fonctions typées.** Avec l’API 2.x actuelle, vous décorez une fonction Python avec `@llm.call("provider/model")`, renvoyez le texte du prompt et appelez la fonction. Un modèle Pydantic passé en `format` donne une sortie structurée et validée.',
          'Les fournisseurs intégrés comprennent OpenAI, Anthropic, Google, Together, Groq, Ollama et MLX. La chaîne du modèle désigne le fournisseur : changer de modèle revient souvent à changer cette chaîne.',
          'La bibliothèque fournit aussi des décorateurs de traçage et de versionnage (`ops.trace`, `ops.version`) fondés sur OpenTelemetry ; vous choisissez où envoyer les traces. C’est du code que vous exécutez vous-même, pas un éditeur de prompts pour non-développeurs.',
        ],
        items: [
          'Licence : MIT, sans frais de licence pour la bibliothèque',
          'Langages : Python 3.10 ou plus ; paquet TypeScript en alpha',
          'Sortie structurée : modèles Pydantic',
          'Traçage et versionnage par décorateurs basés sur OpenTelemetry',
          'Prend en charge les appels d’outils, les agents, le streaming et l’asynchrone',
        ],
        callouts: [
          {
            type: 'tip',
            label: 'Ce que vous payez',
            text: 'La bibliothèque est gratuite sous licence MIT. L’usage de l’API reste facturé par le fournisseur du modèle, et tout service hébergé, y compris ceux du projet Mirascope, a ses propres conditions.',
          },
        ],
      },
      promptperfect: {
        id: 'promptperfect',
        title: 'PromptPerfect : fermé en 2026',
        content: [
          '**PromptPerfect n’est plus disponible.** L’avis officiel sur le site du produit dit : "Following Jina AI\'s acquisition by Elastic in October 2025, PromptPerfect will no longer be available after September 1, 2026."',
          'Le service réécrivait des prompts pour les modèles de texte et d’image via une interface web et une API. L’interface web ne demandait aucun code.',
          'Le remplacement dépend du besoin : demandez à un modèle conversationnel actuel de critiquer et réécrire votre prompt, ou utilisez une bibliothèque d’optimisation comme [DSPy](https://github.com/stanfordnlp/dspy) si vous codez.',
        ],
        items: [
          'Statut : plus disponible après le 1er septembre 2026',
          'Ancienne offre gratuite : 10 optimisations/jour',
          'Ancienne offre Pro : $19,99/mois, 500 optimisations/jour',
          'Ancienne offre Pro Max : $99,99/mois, 1 500 optimisations/jour',
          'Anciennes cibles : modèles de texte et d’image comme Midjourney et Stable Diffusion',
        ],
        callouts: [
          {
            type: 'warning',
            label: 'Ne comptez plus dessus',
            text: 'Ne lancez aucun nouveau flux sur PromptPerfect. Retirez ses appels d’API de vos scripts et conservez les prompts que vous avez encore.',
          },
          {
            type: 'warning',
            label: 'Comparez les réécritures',
            text: 'Quel que soit le remplaçant, testez le prompt réécrit contre l’original avec les mêmes entrées. Plus long ne veut pas dire meilleur.',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Comparatif direct : les 3 outils face à face',
        content: [
          '**PromptLayer et Mirascope diffèrent par leur public, leur intégration et leur coût.** La colonne PromptPerfect rappelle son ancienne offre.',
        ],
        columns: [
          'Caractéristique',
          '[PromptLayer](https://www.promptlayer.com)',
          '[Mirascope](https://mirascope.com)',
          '[PromptPerfect](https://promptperfect.jina.ai)',
        ],
        rows: [
          {
            'Caractéristique': 'Cas d\'usage principal',
            PromptLayer: 'Plateforme de prompts',
            Mirascope: 'Développement d’apps LLM',
            PromptPerfect: 'Réécriture (arrêtée)',
          },
          {
            'Caractéristique': 'Méthode d\'intégration',
            PromptLayer: 'SDK + plateforme web',
            Mirascope: 'Bibliothèque Python',
            PromptPerfect: 'Était web + API',
          },
          {
            'Caractéristique': 'Utilisateur cible',
            PromptLayer: 'Ingénierie et produit',
            Mirascope: 'Développeurs',
            PromptPerfect: 'Était les créateurs',
          },
          {
            'Caractéristique': 'Support fournisseurs LLM',
            PromptLayer: 'OpenAI, Anthropic, Google, etc.',
            Mirascope: 'OpenAI, Anthropic, Google, etc.',
            PromptPerfect: 'Plus disponible',
          },
          {
            'Caractéristique': 'Journalisation production',
            PromptLayer: 'Oui, hébergée',
            Mirascope: 'Traçage via OpenTelemetry',
            PromptPerfect: 'Non',
          },
          {
            'Caractéristique': 'Plan gratuit',
            PromptLayer: '2 500 requêtes/mois',
            Mirascope: 'Bibliothèque gratuite (MIT)',
            PromptPerfect: 'Plus disponible',
          },
          {
            'Caractéristique': 'Prix payant de départ',
            PromptLayer: '$49/mois (Pro)',
            Mirascope: '$0 pour la bibliothèque',
            PromptPerfect: 'Était $19,99/mois',
          },
        ],
        callouts: [
          {
            type: 'insight',
            label: 'Ils se combinent',
            text: 'Une équipe peut écrire ses appels avec Mirascope et utiliser PromptLayer comme journal hébergé et registre de prompts. Aucun n’exige l’autre.',
          },
        ],
      },
      whichTool: {
        id: 'which-tool',
        title: 'Choix de l\'outil selon le cas d\'usage',
        content: [
          '**Choisissez PromptLayer pour journaliser les requêtes sur un service hébergé, versionner les prompts, les faire modifier par des non-développeurs et évaluer les changements.**',
          '**Choisissez Mirascope si vous codez en Python et voulez des appels LLM typés, testables et indépendants du fournisseur, sans abonnement pour la bibliothèque.**',
          '**Si vous cherchiez PromptPerfect, demandez la réécriture à un modèle conversationnel ou utilisez DSPy pour optimiser par le code.**',
          '**Pour vérifier qu’un prompt fonctionne chez plusieurs fournisseurs, [PromptQuorum](/fr/features) envoie le même prompt à plusieurs modèles d’IA en parallèle.**',
          'PromptLayer convient moins si les données ne doivent pas quitter votre infrastructure et que vous ne voulez pas de contrat Enterprise. Mirascope convient moins à une équipe qui ne code pas.',
          'Pour un flux d’équipe avec responsables de relecture et contrôles CI/CD, voir [Prompt Engineering Setup for Small Teams](/fr/prompt-engineering/prompt-engineering-setup-small-teams).',
        ],
      },
      regionalContext: {
        id: 'regional-context',
        title: 'Considérations régionales pour PromptLayer, Mirascope et PromptPerfect',
        content: [
          '**Si vos prompts contiennent des données personnelles, le lieu de traitement compte.** Selon sa page tarifaire, PromptLayer héberge les offres Free, Pro et Team aux États-Unis ; le cloud UE et l’auto-hébergement relèvent de l’offre Enterprise. L’éditeur déclare respecter SOC 2 Type 2, le RGPD, HIPAA et le CCPA.',
          'Mirascope s’exécute dans votre application. Les prompts partent tout de même chez le fournisseur du modèle appelé, sauf si vous utilisez un modèle local, par exemple avec Ollama.',
          'Selon le RGPD, un transfert de données personnelles hors de l’UE nécessite un fondement juridique et, en général, un contrat de sous-traitance. Information générale, pas un conseil juridique.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erreurs courantes',
        content: [
          'L’erreur la plus fréquente : choisir un outil pour un problème que vous n’avez pas encore.',
        ],
        numberedItems: [
          'Construire sur PromptPerfect. Le service n’est plus disponible, même si d’anciennes listes le citent encore.',
          'Traiter Mirascope et PromptLayer comme interchangeables. L’un est une bibliothèque, l’autre une plateforme hébergée.',
          'Croire qu’une bibliothèque garde les données en local. Avec Mirascope, les prompts atteignent toujours le fournisseur.',
          'Suivre d’anciens exemples. Les tutoriels Mirascope 1.x utilisent d’autres décorateurs que l’API 2.x.',
          'Ne regarder que l’abonnement. Les offres payantes de PromptLayer facturent aussi l’usage au-delà du volume inclus.',
        ],
      },
      howToChoose: {
        id: 'how-to-choose',
        title: 'Comment choisir',
        content: [
          '**Répondez à trois questions : faut-il un tableau de bord hébergé ? Codez-vous ? Les prompts contiennent-ils des données sensibles ?**',
        ],
        numberedItems: [
          'Si des non-développeurs doivent modifier et suivre les prompts, commencez par l’offre gratuite de PromptLayer.',
          'Si vous codez en Python et voulez des appels typés, ajoutez Mirascope.',
          'Pour simplement réécrire un prompt, utilisez un modèle conversationnel ; PromptPerfect n’est plus proposé.',
          'Pour une évaluation systématique, essayez les évaluations de PromptLayer ou comparez Braintrust et Promptfoo.',
          'Si les données doivent rester chez vous, utilisez Mirascope avec un modèle local ou renseignez-vous sur l’auto-hébergement de PromptLayer.',
        ],
        callouts: [
          {
            type: 'tip',
            label: 'Commencer gratuitement',
            text: 'Démarrez avec Mirascope (bibliothèque gratuite) puis ajoutez l’offre gratuite de PromptLayer (2 500 requêtes/mois) quand un journal partagé devient utile. L’usage de l’API est facturé à part par votre fournisseur.',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquemment posées',
        faqs: [
          {
            q: 'À quoi sert PromptLayer ?',
            a: 'PromptLayer journalise les requêtes LLM, stocke et versionne les prompts, répartit le trafic entre versions et lance des évaluations. On voit ce qu’un prompt a fait en production et on le modifie sans déploiement.',
          },
          {
            q: 'Quelles sont les alternatives à Mirascope ?',
            a: 'Les plus courantes sont Pydantic AI pour des agents typés, Instructor pour la sortie structurée, LangChain pour une orchestration plus large et les SDK officiels d’OpenAI ou d’Anthropic avec un seul fournisseur.',
          },
          {
            q: 'Quelles sont les alternatives à PromptLayer ?',
            a: 'Langfuse, LangSmith et Braintrust sont des alternatives courantes pour la journalisation, la gestion de prompts et l’évaluation. Comparez hébergement et tarifs sur le site de chaque éditeur.',
          },
          {
            q: 'PromptPerfect est-il encore disponible ?',
            a: 'Non. Son avis officiel indique qu’il n’est plus disponible après le 1er septembre 2026, à la suite du rachat de Jina AI par Elastic en octobre 2025.',
          },
          {
            q: 'Par quoi remplacer PromptPerfect ?',
            a: 'Demandez à un modèle conversationnel actuel de critiquer et réécrire votre prompt, puis testez les deux versions. Les développeurs peuvent utiliser DSPy, une bibliothèque ouverte qui optimise les prompts selon une métrique.',
          },
          {
            q: 'Faut-il choisir PromptLayer ou Mirascope ?',
            a: 'PromptLayer pour le journal hébergé, le registre de prompts et les évaluations ; Mirascope pour écrire du code LLM typé. Les deux se combinent.',
          },
          {
            q: 'Mirascope est-il meilleur que LangChain ?',
            a: 'Cela dépend de la tâche. Mirascope est une couche plus fine autour des appels au modèle ; LangChain offre davantage de composants pour les agents et les flux.',
          },
          {
            q: 'Quels fournisseurs Mirascope prend-il en charge ?',
            a: 'Parmi les fournisseurs intégrés : OpenAI, Anthropic, Google, Together, Groq, Ollama et MLX. La documentation de Mirascope donne la liste à jour.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Braintrust vs PromptHub vs Vellum vs Promptfoo (2026) — comparatif 4 outils pour l\'évaluation, CI/CD, tests A/B et contrôle de version](/fr/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo)',
          '[Meilleurs outils de prompt engineering 2026 — vue d\'ensemble classée de 10+ outils dans toutes les catégories de workflow de prompts](/fr/prompt-engineering/best-prompt-engineering-tools-2026)',
          '[Configuration de prompt engineering pour les petites équipes — rôles, workflows de revue et décisions d\'outillage pour les équipes de 2 à 10 personnes](/fr/prompt-engineering/prompt-engineering-setup-small-teams)',
          '[Évaluer la qualité des prompts — métriques, fonctions de scoring et frameworks pour mesurer la précision et la pertinence des sorties LLM](/fr/prompt-engineering/how-to-evaluate-prompt-quality)',
        ],
      },
      sources: {
        title: 'Sources',
        items: [
          '[Tarifs PromptLayer](https://www.promptlayer.com/pricing) : offres, limites et hébergement.',
          '[Documentation PromptLayer](https://docs.promptlayer.com) : SDK, fournisseurs, déploiements A/B et évaluations.',
          '[Mirascope sur GitHub](https://github.com/Mirascope/mirascope) : code source, licence MIT et versions.',
          '[Mirascope sur PyPI](https://pypi.org/project/mirascope/) : version actuelle et prérequis Python.',
          '[Site de PromptPerfect](https://promptperfect.jina.ai) : avis officiel d’arrêt du service.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'PromptLayer vs Mirascope vs PromptPerfect (2026)',
      description: 'PromptLayer est une plateforme de prompts hébergée, Mirascope une bibliothèque gratuite pour du code LLM typé, et PromptPerfect a fermé en 2026. Fonctions, prix et alternatives.',
      datePublished: '2026-04-10',
      dateModified: '2026-12-11',
      author: authorPerson(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      url: 'https://www.promptquorum.com/fr/prompt-engineering/promptlayer-vs-mirascope-vs-promptperfect',
      inLanguage: 'fr',
      about: [
        {
          '@type': 'Thing',
          name: 'Prompt Management',
        },
        {
          '@type': 'Thing',
          name: 'LLM Observability',
        },
        {
          '@type': 'SoftwareApplication',
          name: 'PromptLayer',
        },
        {
          '@type': 'SoftwareApplication',
          name: 'Mirascope',
        },
        {
          '@type': 'SoftwareApplication',
          name: 'PromptPerfect',
        },
      ],
      proficiencyLevel: 'Intermediate',
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: [
          '.article-intro',
          '.key-takeaways',
        ],
      },
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'PromptLayer vs Mirascope vs PromptPerfect : comparatif d\'outils',
      inLanguage: 'fr',
      url: 'https://www.promptquorum.com/fr/prompt-engineering/promptlayer-vs-mirascope-vs-promptperfect',
      numberOfItems: 3,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'PromptLayer',
          description: 'Plateforme hébergée : journalisation, versionnage de prompts, déploiements A/B et évaluations',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Mirascope',
          description: 'Bibliothèque open source pour des appels LLM typés avec sortie Pydantic',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'PromptPerfect',
          description: 'Ancien service de réécriture de prompts, plus disponible après le 1er septembre 2026',
        },
      ],
    },
  },
  ja: {
    theme: 'ツール & プラットフォーム',
    designSkin: 'hub',
    heroImage: '/images/promptlayer-vs-mirascope-vs-promptperfect-overview-hero-ja.webp',
    title: 'PromptLayer vs Mirascope vs PromptPerfect（2026年）',
    seoTitle: 'PromptLayerとMirascope比較2026',
    metaDescription: 'PromptLayer（Pro月額$49）はプロンプトの記録と版管理、Mirascopeは無料のMITライブラリ、PromptPerfectは2026年に終了。3つの違いと代替ツールを解説します。',
    intro: '**PromptLayerはプロンプトの記録・版管理・評価を行うホスト型プラットフォームです（無料プランあり、Proは月額$49）。Mirascopeは型付きのLLMコードを書くためのMITライセンスの無料ライブラリです。プロンプト書き換えサービスのPromptPerfectは利用できなくなりました。公式の告知では2026年9月1日が終了日です。**',
    publishDate: '2026-04-10',
    dateModified: '2026-12-11',
    readTime: '8分で読める',
    educationalLevel: 'Intermediate',
    audience: 'PromptLayer、Mirascope、PromptPerfectの選択を検討しているプロンプトエンジニアと開発者',
    primaryTerm: 'PromptLayer vs Mirascope vs PromptPerfect',
    aboutTopics: [
      'Prompt Management',
      'LLM Observability',
      'Prompt Optimization',
    ],
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    lastFactChecked: '2026-12-11',
    leadAnswerBlock: '**ホスト型でプロンプトを記録・版管理・評価するならPromptLayer、無料のMITライブラリでPythonの型付きLLMコードを書くならMirascopeです。PromptPerfectは2026年9月1日をもって終了したため、選択肢になりません。**',
    toc: [
      {
        label: 'PromptLayer・Mirascope・PromptPerfectの機能概要',
        anchor: '#what-is',
      },
      {
        label: '比較方法',
        anchor: '#evaluation-criteria',
      },
      {
        label: 'PromptLayer：LLM観測とプロンプトバージョン管理',
        anchor: '#promptlayer',
      },
      {
        label: 'Mirascope：型安全なPython LLMライブラリ',
        anchor: '#mirascope',
      },
      {
        label: 'PromptPerfect：2026年に終了',
        anchor: '#promptperfect',
      },
      {
        label: '3ツール一覧比較',
        anchor: '#comparison-table',
      },
      {
        label: 'ユースケース別ツール選択',
        anchor: '#which-tool',
      },
      {
        label: '地域別の考慮事項',
        anchor: '#regional-context',
      },
      {
        label: 'よくある間違い',
        anchor: '#common-mistakes',
      },
      {
        label: '選び方',
        anchor: '#how-to-choose',
      },
      {
        label: 'よくある質問',
        anchor: '#faq',
      },
      {
        label: '関連記事',
        anchor: '#related-reading',
      },
      {
        label: '参考資料',
        anchor: '#sources',
      },
    ],
    quickFacts: [
      'PromptLayer Free：5ユーザー、月2,500リクエスト、プロンプト10件。Proは月額$49',
      'PromptLayer Team：月額$500、25ユーザー、月10万リクエスト以上',
      'MirascopeライブラリはMITライセンスでライセンス料なし。バージョン2.8.2は2026年10月22日公開',
      'MirascopeはPythonライブラリで、TypeScriptパッケージはアルファ版',
      'PromptPerfect：公式告知によると2026年9月1日より後は利用不可',
      'PromptLayerはOpenAI、Anthropic、Google、Amazon Bedrock、Mistral、Cohereなどに対応',
    ],
    sections: {
      keyTakeaways: {
        isTldr: true,
        items: [
          'PromptLayerはホスト型の選択肢です。リクエストログ、プロンプトの版管理、A/Bリリース、評価を備えます。',
          'Mirascopeは、自分のコードで型付きLLM呼び出しを行いたい開発者向けの無料オープンソースライブラリです。',
          'PromptPerfectは終了しました。公式告知は、ElasticによるJina AI買収を受け、2026年9月1日より後は利用できないとしています。',
          'PromptLayerとMirascopeは解決する課題が異なり、併用できます。',
          'PromptLayerには評価機能があります。評価を重視する場合はBraintrustやPromptfooも比較してください。',
          '主な代替：Mirascopeの代わりはPydantic AI、Instructor、LangChain。PromptLayerの代わりはLangfuse、LangSmith、Braintrust。',
        ],
      },
      whatIs: {
        id: 'what-is',
        title: 'PromptLayer・Mirascope・PromptPerfectの機能概要',
        content: [
          '**PromptLayer、Mirascope、PromptPerfectは、それぞれ別の課題に対応するツールです。** PromptLayerはLLMへのリクエストを記録し、プロンプトテンプレートを管理します。MirascopeはLLM呼び出しを型付き関数にするライブラリです。PromptPerfectは入力したプロンプトを書き換えて返すサービスでしたが、2026年に終了しました。',
          '違いは作業の段階にあります。PromptLayerは各バージョンが実運用でどう動くかを示します。Mirascopeはプロンプトを送るコードを整理します。PromptPerfectはプロンプトの文面そのものを直していました。',
          'より広い比較は[Best Prompt Engineering Tools 2026](/ja/prompt-engineering/best-prompt-engineering-tools-2026)、評価とCI/CDは[Braintrust vs PromptHub vs Vellum vs Promptfoo](/ja/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo)をご覧ください。',
        ],
        snippets: [
          {
            type: 'in-one-sentence',
            text: 'PromptLayerはホスト型のプロンプト基盤、Mirascopeはコードライブラリ、PromptPerfectは終了したプロンプト書き換えサービスです。',
          },
          {
            type: 'in-plain-terms',
            text: 'PromptLayerは記録帳（モデルに何を送り、何が返ったか）、Mirascopeはコードを書く道具箱、PromptPerfectは提供を終えた添削係です。',
          },
        ],
      },
      evaluationCriteria: {
        id: 'evaluation-criteria',
        title: '比較方法',
        content: [
          '**比較の軸は、主な用途、導入方法、対応プロバイダー、可観測性、料金の5つです。** 各社のドキュメント、料金ページ、公開リポジトリに基づくもので、実機テストではありません。',
          '要約すると、ホスト型のプロンプト記録ならPromptLayer、型付きLLMコードならMirascope、自動書き換えだけが目的ならどちらも不要です。',
        ],
        columns: [
          '評価軸',
          '測定内容',
          '重要な理由',
        ],
        rows: [
          {
            '評価軸': '主要ユースケース',
            '測定内容': 'ツールが解決するコアなワークフロー上の問題',
            '重要な理由': '各ツールが異なる問題を解決するため、誤ったツールを購入するとコストと設定時間を無駄にします',
          },
          {
            '評価軸': '統合方法',
            '測定内容': 'SDKラッパー、Pythonライブラリ、またはWeb UI',
            '重要な理由': 'チームの誰が使えるか、どれだけ設定が必要かを決定します',
          },
          {
            '評価軸': 'LLMプロバイダー対応',
            '測定内容': 'ネイティブにサポートされているモデルとAPI',
            '重要な理由': 'プロバイダーを切り替えたり複数モデルを使うチームには幅広い対応が必要です',
          },
          {
            '評価軸': 'Observability',
            '測定内容': 'ツールがコールを記録し、コストを追跡し、本番エラーを表示するか',
            '重要な理由': '本番環境のデバッグとコスト管理にはLLMコールへのリアルタイムの可視性が必要です',
          },
          {
            '評価軸': '価格',
            '測定内容': '無料プランの上限と有料プランの開始コスト',
            '重要な理由': '小規模チームの予算予測；無料プランはアップグレード時期の判断基準になります',
          },
        ],
      },
      promptlayer: {
        id: 'promptlayer',
        title: 'PromptLayer：LLM観測とプロンプトバージョン管理',
        content: [
          '**PromptLayerは、プロンプト管理、リクエスト記録、評価を行うホスト型プラットフォームです。** PythonとJavaScriptのSDKがあります。保存したテンプレートは`client.run(prompt_name="support-reply", input_variables={...})`で実行でき、プロバイダーを直接呼び出した場合は`log_request`で記録を送ります。',
          'ログには入力、出力、モデル、レイテンシが残ります。A/Bリリースは割合やユーザー層でトラフィックをバージョンに振り分けます。評価機能はデータセット、LLMによる採点、人手の採点、コードによる判定に対応し、新バージョンごとに自動実行できます。',
          'テンプレートは名前とバージョンで保存されるため、エンジニア以外もデプロイなしでWeb画面から編集できます。',
        ],
        items: [
          'Free：$0、5ユーザー、月2,500リクエスト、プロンプト10件、Playground実行1日10回',
          'Pro：月額$49、5ユーザー、2,500リクエスト以上（超過は1件$0.003）、プロンプト無制限',
          'Team：月額$500、25ユーザー、10万リクエスト以上（超過は1件$0.002）、Webhook',
          'Enterprise：個別見積もり。SSO、RBAC、デプロイ承認、BAA付きHIPAA、EUクラウドまたはGCP/AWS/Azureでのセルフホスト',
          '対応先：OpenAI、Azure OpenAI、Anthropic、Google、Amazon Bedrock、OpenRouter、Mistral、Cohereなど',
        ],
        callouts: [
          {
            type: 'warning',
            label: '先に導入方法を確認',
            text: '記録されるのは、PromptLayer経由で実行した呼び出し、またはPromptLayerに送った呼び出しです。アプリがプロバイダーを直接呼ぶ場合は、有料プランを選ぶ前に記録用コードを検討してください。',
          },
        ],
      },
      mirascope: {
        id: 'mirascope',
        title: 'Mirascope：型安全なPython LLMライブラリ',
        content: [
          '**Mirascopeは、LLM呼び出しを型付き関数として定義するオープンソースライブラリです。** 現行の2.x APIでは、Python関数に`@llm.call("provider/model")`を付けてプロンプト文を返し、関数を呼び出します。`format`にPydanticモデルを渡すと、検証済みの構造化出力が得られます。',
          '組み込みプロバイダーにはOpenAI、Anthropic、Google、Together、Groq、Ollama、MLXなどがあります。モデル名の文字列でプロバイダーが決まるため、モデルの切り替えは通常その文字列の変更で済みます。',
          'OpenTelemetryベースのトレースとバージョン管理のデコレーター（`ops.trace`、`ops.version`）もあり、トレースの送信先は自分で選べます。自分で動かすコードであり、非開発者向けのプロンプト編集画面ではありません。',
        ],
        items: [
          'ライセンス：MIT（ライブラリのライセンス料なし）',
          '言語：Python 3.10以降。TypeScriptパッケージはアルファ版',
          '構造化出力：Pydanticモデル',
          'OpenTelemetryベースのデコレーターでトレースと版管理',
          'ツール呼び出し、エージェント、ストリーミング、非同期に対応',
        ],
        callouts: [
          {
            type: 'tip',
            label: '費用がかかる部分',
            text: 'ライブラリはMITライセンスで無料です。API利用料はモデル提供元に支払います。Mirascopeプロジェクトが提供するものを含め、ホスト型サービスには別の利用条件があります。',
          },
        ],
      },
      promptperfect: {
        id: 'promptperfect',
        title: 'PromptPerfect：2026年に終了',
        content: [
          '**PromptPerfectは利用できなくなりました。** 製品サイトの公式告知には「Following Jina AI\'s acquisition by Elastic in October 2025, PromptPerfect will no longer be available after September 1, 2026.」と書かれています。',
          'テキストモデルと画像モデル向けのプロンプトを、Web画面とAPIで書き換えるサービスでした。Web画面はコードを書かずに利用できました。',
          '代わりの方法は目的によります。最新のチャットモデルにプロンプトの批評と書き換えを依頼するか、開発者なら[DSPy](https://github.com/stanfordnlp/dspy)のような最適化ライブラリを使います。',
        ],
        items: [
          '状態：2026年9月1日より後は利用不可',
          '以前の無料プラン：1日10回の最適化',
          '以前のProプラン：月額$19.99、1日500回',
          '以前のPro Maxプラン：月額$99.99、1日1,500回',
          '以前の対象：テキストモデル、MidjourneyやStable Diffusionなどの画像モデル',
        ],
        callouts: [
          {
            type: 'warning',
            label: '今後の計画に含めない',
            text: 'PromptPerfectを前提にした新しいワークフローは作らないでください。既存スクリプトのAPI呼び出しを外し、手元に残るプロンプトは保存しておきます。',
          },
          {
            type: 'warning',
            label: '書き換え結果は自分で比較',
            text: 'どの代替手段でも、同じ入力で元のプロンプトと比べてください。長いほど良いとは限りません。',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: '3ツール一覧比較',
        content: [
          '**PromptLayerとMirascopeは、利用者、導入方法、費用が異なります。** PromptPerfectの列は参考として以前の内容を示します。',
        ],
        columns: [
          '特徴',
          '[PromptLayer](https://www.promptlayer.com)',
          '[Mirascope](https://mirascope.com)',
          '[PromptPerfect](https://promptperfect.jina.ai)',
        ],
        rows: [
          {
            '特徴': '主要ユースケース',
            PromptLayer: 'プロンプト基盤',
            Mirascope: 'LLMアプリ開発',
            PromptPerfect: '書き換え（終了）',
          },
          {
            '特徴': '統合方法',
            PromptLayer: 'SDK＋Web基盤',
            Mirascope: 'Pythonライブラリ',
            PromptPerfect: '以前はWeb＋API',
          },
          {
            '特徴': '対象ユーザー',
            PromptLayer: '開発・プロダクトチーム',
            Mirascope: '開発者',
            PromptPerfect: '以前はクリエイター',
          },
          {
            '特徴': 'LLMプロバイダー対応',
            PromptLayer: 'OpenAI、Anthropic、Googleほか',
            Mirascope: 'OpenAI、Anthropic、Googleほか',
            PromptPerfect: '利用不可',
          },
          {
            '特徴': '本番ロギング',
            PromptLayer: 'あり（ホスト型）',
            Mirascope: 'OpenTelemetryでトレース',
            PromptPerfect: 'なし',
          },
          {
            '特徴': '無料プラン',
            PromptLayer: '月2,500リクエスト',
            Mirascope: 'ライブラリは無料（MIT）',
            PromptPerfect: '利用不可',
          },
          {
            '特徴': '有料プランの開始価格',
            PromptLayer: '月額$49（Pro）',
            Mirascope: 'ライブラリは$0',
            PromptPerfect: '以前は月額$19.99',
          },
        ],
        callouts: [
          {
            type: 'insight',
            label: '併用できる',
            text: '開発チームはMirascopeで呼び出しを書き、PromptLayerをホスト型のログとプロンプト管理に使えます。どちらも相手を必須としません。',
          },
        ],
      },
      whichTool: {
        id: 'which-tool',
        title: 'ユースケース別ツール選択',
        content: [
          '**PromptLayerは、ホスト型でリクエストを記録し、プロンプトを版管理し、非エンジニアに編集させ、変更を評価したい場合に向きます。**',
          '**Mirascopeは、Pythonを書き、ライブラリの購読料なしで型付き・テスト可能・プロバイダー非依存の呼び出しをしたい場合に向きます。**',
          '**PromptPerfectを探していた場合は、チャットモデルに書き換えを依頼するか、DSPyでプログラム的に最適化してください。**',
          '**プロンプトが複数のプロバイダーで通用するかは、[PromptQuorum](/ja/features)で同じプロンプトを複数のAIモデルに並べて送ると確認できます。**',
          'データを自社インフラ外に出せず、Enterprise契約もしない場合、PromptLayerは向きません。コードを書かないチームにMirascopeは向きません。',
          'レビュー担当やCI/CDゲートを含むチーム運用は[Prompt Engineering Setup for Small Teams](/ja/prompt-engineering/prompt-engineering-setup-small-teams)をご覧ください。',
        ],
      },
      regionalContext: {
        id: 'regional-context',
        title: '地域別の考慮事項',
        content: [
          '**プロンプトに個人データが含まれる場合は、処理される場所が重要です。** 料金ページによると、PromptLayerのFree、Pro、Teamは米国でホストされ、EUクラウドとセルフホストはEnterpriseの選択肢です。同社はSOC 2 Type 2、GDPR、HIPAA、CCPAへの準拠を表明しています。',
          'Mirascopeは自分のアプリ内で動きます。ただしOllamaなどでローカルモデルを使わない限り、プロンプトは呼び出し先のモデル提供元に送られます。',
          '日本の個人情報保護法には、外国にある第三者への個人データ提供に関する規定があります。これは一般的な情報であり、法的助言ではありません。',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'よくある間違い',
        content: [
          'よくある失敗は、まだ抱えていない課題のためにツールを選ぶことです。',
        ],
        numberedItems: [
          'PromptPerfectを前提にする。古いツール一覧に残っていても、サービスは利用できません。',
          'MirascopeとPromptLayerを代替関係と考える。一方はライブラリ、他方はホスト型基盤です。',
          'ライブラリならデータは手元に残ると思い込む。Mirascopeでもプロンプトはモデル提供元に届きます。',
          '古いコード例に従う。Mirascope 1.x向けの記事は、2.x APIとは異なるデコレーターを使います。',
          '月額だけを見る。PromptLayerの有料プランは、含まれる量を超えた利用にも課金します。',
        ],
      },
      howToChoose: {
        id: 'how-to-choose',
        title: '選び方',
        content: [
          '**3つの質問に答えてください。ホスト型の画面は必要か。コードを書くか。プロンプトに機微なデータはあるか。**',
        ],
        numberedItems: [
          '非エンジニアがプロンプトを編集・追跡するなら、PromptLayerの無料プランから始めます。',
          'Pythonで型付きのLLM呼び出しをしたいなら、Mirascopeを導入します。',
          'プロンプトを書き換えたいだけなら、チャットモデルを使います。PromptPerfectは提供終了です。',
          '体系的な評価が必要なら、PromptLayerの評価機能を試すか、BraintrustとPromptfooを比較します。',
          'データを自社内に置く必要があるなら、ローカルモデルとMirascopeを使うか、PromptLayerのセルフホストを相談します。',
        ],
        callouts: [
          {
            type: 'tip',
            label: 'まず無料で',
            text: 'コードはMirascope（無料ライブラリ）で書き始め、共有ログが必要になったらPromptLayerの無料プラン（月2,500リクエスト）を追加します。モデルのAPI利用料は別途かかります。',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'PromptLayerは何に使いますか？',
            a: 'LLMリクエストの記録、プロンプトテンプレートの保存と版管理、バージョン間のトラフィック分割、評価に使います。本番でプロンプトがどう動いたかを確認し、デプロイなしで変更できます。',
          },
          {
            q: 'Mirascopeの代替ツールは？',
            a: '型付きエージェントならPydantic AI、構造化出力ならInstructor、大きなワークフローならLangChain、プロバイダーが1社ならOpenAIやAnthropicの公式SDKが一般的です。',
          },
          {
            q: 'PromptLayerの代替ツールは？',
            a: 'ログ、プロンプト管理、評価ではLangfuse、LangSmith、Braintrustがよく挙げられます。ホスティングと料金は各社のサイトで比較してください。',
          },
          {
            q: 'PromptPerfectは今も使えますか？',
            a: 'いいえ。公式告知によると、2025年10月のElasticによるJina AI買収を受け、2026年9月1日より後は利用できません。',
          },
          {
            q: 'PromptPerfectの代わりに何を使えますか？',
            a: '最新のチャットモデルに批評と書き換えを依頼し、両方の版を試してください。開発者は、指標に沿ってプロンプトを最適化するオープンソースのDSPyも使えます。',
          },
          {
            q: 'PromptLayerとMirascopeはどちらを選ぶべきですか？',
            a: 'ホスト型のログ、プロンプト管理、評価ならPromptLayer、型付きのLLMコードならMirascopeです。併用もできます。',
          },
          {
            q: 'MirascopeはLangChainより優れていますか？',
            a: '用途によります。Mirascopeはモデル呼び出しを薄く包むもので、LangChainはエージェントやワークフロー向けの部品がより豊富です。',
          },
          {
            q: 'Mirascopeはどのプロバイダーに対応していますか？',
            a: '組み込みではOpenAI、Anthropic、Google、Together、Groq、Ollama、MLXなどに対応します。最新の一覧は公式ドキュメントにあります。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Braintrust vs PromptHub vs Vellum vs Promptfoo（2026年）— 評価・CI/CD・A/Bテスト・バージョン管理をカバーする4ツール比較](/ja/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo)',
          '[Best Prompt Engineering Tools 2026 — あらゆるプロンプトワークフローカテゴリの10以上のツールのランク付き概要](/ja/prompt-engineering/best-prompt-engineering-tools-2026)',
          '[小規模チームのプロンプトエンジニアリング設定 — 2〜10人チームの役割・レビューワークフロー・ツール決定](/ja/prompt-engineering/prompt-engineering-setup-small-teams)',
          '[プロンプト品質の評価方法 — LLM出力の精度と関連性を測定するメトリクス・スコアリング関数・フレームワーク](/ja/prompt-engineering/how-to-evaluate-prompt-quality)',
        ],
      },
      sources: {
        id: 'sources',
        title: '参考資料',
        items: [
          '[PromptLayer料金](https://www.promptlayer.com/pricing)：プラン、上限、ホスティング。',
          '[PromptLayerドキュメント](https://docs.promptlayer.com)：SDK、対応プロバイダー、A/Bリリース、評価。',
          '[Mirascope GitHub](https://github.com/Mirascope/mirascope)：ソースコード、MITライセンス、リリース。',
          '[Mirascope（PyPI）](https://pypi.org/project/mirascope/)：現行バージョンとPythonの要件。',
          '[PromptPerfect製品サイト](https://promptperfect.jina.ai)：公式の終了告知。',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'PromptLayer vs Mirascope vs PromptPerfect（2026年）',
      description: 'PromptLayerはホスト型のプロンプト基盤、Mirascopeは型付きLLMコード向けの無料ライブラリ、PromptPerfectは2026年に終了。機能、料金、代替ツールを解説。',
      datePublished: '2026-04-10',
      dateModified: '2026-12-11',
      author: authorPerson(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      url: 'https://www.promptquorum.com/ja/prompt-engineering/promptlayer-vs-mirascope-vs-promptperfect',
      inLanguage: 'ja',
      about: [
        {
          '@type': 'Thing',
          name: 'プロンプト管理',
        },
        {
          '@type': 'Thing',
          name: 'LLM観測',
        },
        {
          '@type': 'SoftwareApplication',
          name: 'PromptLayer',
        },
        {
          '@type': 'SoftwareApplication',
          name: 'Mirascope',
        },
        {
          '@type': 'SoftwareApplication',
          name: 'PromptPerfect',
        },
      ],
      proficiencyLevel: 'Intermediate',
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: [
          '.article-intro',
          '.key-takeaways',
        ],
      },
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'PromptLayer・Mirascope・PromptPerfect ツール比較',
      inLanguage: 'ja',
      url: 'https://www.promptquorum.com/ja/prompt-engineering/promptlayer-vs-mirascope-vs-promptperfect',
      numberOfItems: 3,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'PromptLayer',
          description: 'ログ記録、プロンプト版管理、A/Bリリース、評価を行うホスト型基盤',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Mirascope',
          description: 'Pydanticの構造化出力に対応した型付きLLM呼び出しのオープンソースライブラリ',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'PromptPerfect',
          description: '2026年9月1日より後は利用できない、以前のプロンプト書き換えサービス',
        },
      ],
    },
  },
  zh: {
    theme: '工具与平台',
    designSkin: 'hub',
    heroImage: '/images/promptlayer-vs-mirascope-vs-promptperfect-overview-hero-zh.webp',
    title: 'PromptLayer vs Mirascope vs PromptPerfect (2026)',
    seoTitle: 'PromptLayer对比Mirascope（2026）与替代',
    metaDescription: 'PromptLayer（Pro 版 $49/月）负责提示词记录与版本管理，Mirascope 是免费的 MIT 开源库，PromptPerfect 已于 2026 年停止服务。本文对比三者并列出替代工具。',
    intro: '**PromptLayer 是一个托管平台，用于记录、版本管理和评估提示词（有免费版，Pro 版 $49/月）。Mirascope 是用于编写类型化 LLM 代码的免费开源库（MIT 许可）。提示词改写服务 PromptPerfect 已停止提供：官方公告将 2026 年 9 月 1 日定为终止日期。**',
    publishDate: '2026-04-10',
    dateModified: '2026-12-11',
    readTime: '阅读约8分钟',
    educationalLevel: 'Intermediate',
    audience: '正在评估 PromptLayer、Mirascope 和 PromptPerfect 的提示词工程师和开发者',
    primaryTerm: 'PromptLayer vs Mirascope vs PromptPerfect',
    aboutTopics: [
      'Prompt Management',
      'LLM Observability',
      'Prompt Optimization',
    ],
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    lastFactChecked: '2026-12-11',
    leadAnswerBlock: '**需要托管平台来记录、版本管理和评估提示词，选 PromptLayer；想用免费的 MIT 库在 Python 中编写类型化 LLM 代码，选 Mirascope。PromptPerfect 在 2026 年 9 月 1 日之后已停止服务，不再是可选项。**',
    toc: [
      {
        label: 'PromptLayer、Mirascope 和 PromptPerfect 各自的功能',
        anchor: '#what-is',
      },
      {
        label: '评估方法',
        anchor: '#evaluation-criteria',
      },
      {
        label: 'PromptLayer：LLM 可观测性与提示词版本管理',
        anchor: '#promptlayer',
      },
      {
        label: 'Mirascope：类型安全的 Python LLM 库',
        anchor: '#mirascope',
      },
      {
        label: 'PromptPerfect：已于 2026 年停止服务',
        anchor: '#promptperfect',
      },
      {
        label: '三工具横向对比',
        anchor: '#comparison-table',
      },
      {
        label: '按使用场景选择工具',
        anchor: '#which-tool',
      },
      {
        label: '地区合规注意事项',
        anchor: '#regional-context',
      },
      {
        label: '常见误区',
        anchor: '#common-mistakes',
      },
      {
        label: '如何选择',
        anchor: '#how-to-choose',
      },
      {
        label: '常见问题',
        anchor: '#faq',
      },
      {
        label: '延伸阅读',
        anchor: '#related-reading',
      },
      {
        label: '参考资料',
        anchor: '#sources',
      },
    ],
    quickFacts: [
      'PromptLayer 免费版：5 个用户，每月 2,500 次请求，10 个提示词；Pro 版 $49/月',
      'PromptLayer Team 版：$500/月，25 个用户，每月 10 万次以上请求',
      'Mirascope 库采用 MIT 许可，无授权费；2.8.2 版发布于 2026 年 10 月 22 日',
      'Mirascope 是 Python 库，另有处于 alpha 阶段的 TypeScript 包',
      'PromptPerfect：官方公告称 2026 年 9 月 1 日之后不再提供',
      'PromptLayer 列出的服务商包括 OpenAI、Anthropic、Google、Amazon Bedrock、Mistral、Cohere 等',
    ],
    sections: {
      keyTakeaways: {
        isTldr: true,
        items: [
          'PromptLayer 是托管方案：请求日志、提示词版本、A/B 发布和评估。',
          'Mirascope 是免费开源库，适合想在自己代码里做类型化 LLM 调用的开发者。',
          'PromptPerfect 已停止服务。官方公告称，在 Elastic 收购 Jina AI 后，该产品自 2026 年 9 月 1 日之后不再提供。',
          'PromptLayer 和 Mirascope 解决的问题不同，可以搭配使用。',
          'PromptLayer 带有评估功能。如果以评估为主，可再比较 Braintrust 或 Promptfoo。',
          '常见替代：Mirascope 可换 Pydantic AI、Instructor 或 LangChain；PromptLayer 可换 Langfuse、LangSmith 或 Braintrust。',
        ],
      },
      whatIs: {
        id: 'what-is',
        title: 'PromptLayer、Mirascope 和 PromptPerfect 各自的功能',
        content: [
          '**PromptLayer、Mirascope 和 PromptPerfect 针对三个不同的问题。** PromptLayer 记录 LLM 请求并管理提示词模板。Mirascope 是把 LLM 调用写成类型化函数的库。PromptPerfect 接收提示词并返回改写版本，该服务已于 2026 年结束。',
          '区别在于所处的工作阶段。PromptLayer 展示各版本提示词在实际使用中的表现，Mirascope 组织发送提示词的代码，PromptPerfect 修改的是提示词措辞本身。',
          '更全面的排名见 [Best Prompt Engineering Tools 2026](/zh/prompt-engineering/best-prompt-engineering-tools-2026)，评估与 CI/CD 工具见 [Braintrust vs PromptHub vs Vellum vs Promptfoo](/zh/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo)。',
        ],
        snippets: [
          {
            type: 'in-one-sentence',
            text: 'PromptLayer 是托管提示词平台，Mirascope 是代码库，PromptPerfect 是已停止服务的提示词改写工具。',
          },
          {
            type: 'in-plain-terms',
            text: 'PromptLayer 像记录本（模型收到了什么、回了什么），Mirascope 像写代码的工具箱，PromptPerfect 则是已经下线的改稿助手。',
          },
        ],
      },
      evaluationCriteria: {
        id: 'evaluation-criteria',
        title: '评估方法',
        content: [
          '**本对比使用五个标准：主要用途、接入方式、服务商支持、可观测性和价格。** 内容依据厂商文档、定价页面和公开代码仓库，并非实测。',
          '简而言之：需要托管的提示词日志选 PromptLayer，需要类型化 LLM 代码选 Mirascope；只想自动改写提示词的话，两者都不是。',
        ],
        columns: [
          '评估维度',
          '衡量内容',
          '重要原因',
        ],
        rows: [
          {
            '评估维度': '主要用途',
            '衡量内容': '工具解决的核心工作流问题',
            '重要原因': '这些工具解决不同的问题 — 选错工具会浪费预算和部署时间',
          },
          {
            '评估维度': '集成方式',
            '衡量内容': 'SDK 封装层、Python 库还是 Web 界面',
            '重要原因': '决定团队中谁能使用它，以及需要多少配置工作',
          },
          {
            '评估维度': 'LLM 提供商支持',
            '衡量内容': '原生支持哪些模型和 API',
            '重要原因': '需要切换提供商或使用多个模型的团队需要广泛的支持',
          },
          {
            '评估维度': '可观测性',
            '衡量内容': '工具是否记录调用、追踪成本并暴露生产错误',
            '重要原因': '生产环境调试和成本控制需要对 LLM 调用的实时可见性',
          },
          {
            '评估维度': '价格',
            '衡量内容': '免费套餐限制和付费套餐起始成本',
            '重要原因': '小型团队的预算可预测性；免费套餐决定何时需要升级',
          },
        ],
      },
      promptlayer: {
        id: 'promptlayer',
        title: 'PromptLayer：LLM 可观测性与提示词版本管理',
        content: [
          '**PromptLayer 是用于提示词管理、请求记录和评估的托管平台。** 提供 Python 和 JavaScript SDK。可用 `client.run(prompt_name="support-reply", input_variables={...})` 运行已保存的模板；直接调用服务商时，可用 `log_request` 上报记录。',
          '日志记录输入、输出、模型和延迟。A/B 发布按百分比或用户分组在不同版本间分配流量。评估功能支持数据集、LLM 评审、人工打分和代码检查，并可在每个新版本上自动运行。',
          '模板按名称和版本保存，非工程人员可以在网页界面修改，无需部署代码。',
        ],
        items: [
          'Free：$0，5 个用户，每月 2,500 次请求，10 个提示词，每天 10 次 Playground 运行',
          'Pro：$49/月，5 个用户，2,500 次以上请求（超出部分每次 $0.003），提示词不限',
          'Team：$500/月，25 个用户，10 万次以上请求（超出部分每次 $0.002），支持 Webhook',
          'Enterprise：定制价格，SSO、RBAC、部署审批、含 BAA 的 HIPAA、欧盟云或在 GCP/AWS/Azure 自托管',
          '支持的服务商包括 OpenAI、Azure OpenAI、Anthropic、Google、Amazon Bedrock、OpenRouter、Mistral、Cohere',
        ],
        callouts: [
          {
            type: 'warning',
            label: '先确认接入方式',
            text: '只有通过 PromptLayer 运行或上报给它的调用才会被记录。如果应用直接调用服务商，请在选择付费版之前先规划记录代码。',
          },
        ],
      },
      mirascope: {
        id: 'mirascope',
        title: 'Mirascope：类型安全的 Python LLM 库',
        content: [
          '**Mirascope 是把 LLM 调用定义为类型化函数的开源库。** 在当前的 2.x API 中，用 `@llm.call("provider/model")` 装饰一个 Python 函数，返回提示词文本，然后调用该函数。把 Pydantic 模型传给 `format` 即可得到经过校验的结构化输出。',
          '内置服务商包括 OpenAI、Anthropic、Google、Together、Groq、Ollama 和 MLX 等。模型字符串决定服务商，因此切换模型通常只需改这一处。',
          '该库还提供基于 OpenTelemetry 的追踪与版本装饰器（`ops.trace`、`ops.version`），追踪数据发往哪里由你决定。它是你自己运行的代码，不是给非开发者用的提示词编辑器。',
        ],
        items: [
          '许可：MIT，库本身无授权费',
          '语言：Python 3.10 及以上；TypeScript 包处于 alpha 阶段',
          '结构化输出：Pydantic 模型',
          '通过基于 OpenTelemetry 的装饰器做追踪和版本管理',
          '支持工具调用、智能体、流式输出和异步',
        ],
        callouts: [
          {
            type: 'tip',
            label: '费用在哪里',
            text: '该库按 MIT 许可免费使用。模型 API 用量仍需向服务商付费；任何托管服务（包括 Mirascope 项目提供的服务）都有各自的条款。',
          },
        ],
      },
      promptperfect: {
        id: 'promptperfect',
        title: 'PromptPerfect：已于 2026 年停止服务',
        content: [
          '**PromptPerfect 已不再提供。** 产品网站上的官方公告写道：“Following Jina AI\'s acquisition by Elastic in October 2025, PromptPerfect will no longer be available after September 1, 2026.”',
          '该服务通过网页界面和 API 为文本模型与图像模型改写提示词，使用网页界面无需编写代码。',
          '替代方法取决于需求：让当前的聊天模型点评并改写提示词；如果会写代码，可以使用 [DSPy](https://github.com/stanfordnlp/dspy) 这类优化库。',
        ],
        items: [
          '状态：2026 年 9 月 1 日之后不再提供',
          '原免费版：每天 10 次优化',
          '原 Pro 版：$19.99/月，每天 500 次',
          '原 Pro Max 版：$99.99/月，每天 1,500 次',
          '原支持对象：文本模型，以及 Midjourney、Stable Diffusion 等图像模型',
        ],
        callouts: [
          {
            type: 'warning',
            label: '不要再依赖它',
            text: '不要基于 PromptPerfect 建立新流程。从现有脚本中移除其 API 调用，并保存手头仍有的提示词。',
          },
          {
            type: 'warning',
            label: '自己比较改写结果',
            text: '无论用什么替代，都应在相同输入上对比改写版和原版。更长不一定更好。',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: '三工具横向对比',
        content: [
          '**PromptLayer 与 Mirascope 在使用者、接入方式和费用上不同。** PromptPerfect 一列列出其原有内容，仅供参考。',
        ],
        columns: [
          '特征',
          '[PromptLayer](https://www.promptlayer.com)',
          '[Mirascope](https://mirascope.com)',
          '[PromptPerfect](https://promptperfect.jina.ai)',
        ],
        rows: [
          {
            '特征': '主要用途',
            PromptLayer: '提示词平台',
            Mirascope: 'LLM 应用开发',
            PromptPerfect: '提示词改写（已结束）',
          },
          {
            '特征': '集成方式',
            PromptLayer: 'SDK + 网页平台',
            Mirascope: 'Python 库',
            PromptPerfect: '原为网页 + API',
          },
          {
            '特征': '目标用户',
            PromptLayer: '工程与产品团队',
            Mirascope: '开发者',
            PromptPerfect: '原为创作者',
          },
          {
            '特征': 'LLM 提供商支持',
            PromptLayer: 'OpenAI、Anthropic、Google 等',
            Mirascope: 'OpenAI、Anthropic、Google 等',
            PromptPerfect: '不再提供',
          },
          {
            '特征': '生产日志',
            PromptLayer: '有（托管）',
            Mirascope: '通过 OpenTelemetry 追踪',
            PromptPerfect: '无',
          },
          {
            '特征': '免费套餐',
            PromptLayer: '每月 2,500 次请求',
            Mirascope: '库免费（MIT）',
            PromptPerfect: '不再提供',
          },
          {
            '特征': '付费套餐起始价格',
            PromptLayer: '$49/月（Pro）',
            Mirascope: '库为 $0',
            PromptPerfect: '原 $19.99/月',
          },
        ],
        callouts: [
          {
            type: 'insight',
            label: '可以搭配使用',
            text: '开发团队可以用 Mirascope 编写调用，同时把 PromptLayer 作为托管日志和提示词仓库。两者互不依赖。',
          },
        ],
      },
      whichTool: {
        id: 'which-tool',
        title: '按使用场景选择工具',
        content: [
          '**如果需要托管记录请求、管理提示词版本、让非工程人员编辑并评估改动，选 PromptLayer。**',
          '**如果你写 Python，想要类型化、可测试、不绑定服务商的 LLM 调用，且不想为库订阅付费，选 Mirascope。**',
          '**如果原本想找 PromptPerfect，可以让聊天模型改写提示词，或用 DSPy 做程序化优化。**',
          '**想验证提示词在不同服务商上是否有效，可用 [PromptQuorum](/zh/features) 把同一提示词并排发送给多个 AI 模型。**',
          '如果数据不能离开自有基础设施、又不打算签 Enterprise 合同，PromptLayer 不太合适。如果团队不写代码，Mirascope 不太合适。',
          '包含审核职责和 CI/CD 关卡的团队流程见 [Prompt Engineering Setup for Small Teams](/zh/prompt-engineering/prompt-engineering-setup-small-teams)。',
        ],
      },
      regionalContext: {
        id: 'regional-context',
        title: '地区合规注意事项',
        content: [
          '**如果提示词包含个人信息，处理地点很重要。** 根据其定价页面，PromptLayer 的 Free、Pro、Team 版托管在美国；欧盟云和自托管属于 Enterprise 选项。该公司声明符合 SOC 2 Type 2、GDPR、HIPAA 和 CCPA。',
          'Mirascope 在你自己的应用内运行。除非使用本地模型（例如通过 Ollama），提示词仍会发送给所调用的模型服务商。',
          '在中国，《个人信息保护法》对向境外提供个人信息规定了条件。以上为一般信息，不构成法律意见。',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '常见误区',
        content: [
          '最常见的错误是为还不存在的问题选工具。',
        ],
        numberedItems: [
          '继续围绕 PromptPerfect 做规划。旧的工具清单仍会提到它，但服务已不再提供。',
          '把 Mirascope 和 PromptLayer 当成互相替代品。一个是代码库，另一个是托管平台。',
          '以为用库就能让数据留在本地。使用 Mirascope 时，提示词仍会到达模型服务商。',
          '照搬旧代码示例。面向 Mirascope 1.x 的教程使用的装饰器与 2.x API 不同。',
          '只看月费。PromptLayer 付费版对超出包含额度的用量另行计费。',
        ],
      },
      howToChoose: {
        id: 'how-to-choose',
        title: '如何选择',
        content: [
          '**回答三个问题：需要托管控制台吗？你写代码吗？提示词里有敏感数据吗？**',
        ],
        numberedItems: [
          '如果非工程人员需要编辑和追踪提示词，从 PromptLayer 免费版开始。',
          '如果你写 Python 并想要类型化调用，在项目中加入 Mirascope。',
          '如果只想改写提示词，用聊天模型即可；PromptPerfect 已停止提供。',
          '如果需要系统化评估，试用 PromptLayer 的评估功能，或比较 Braintrust 和 Promptfoo。',
          '如果数据必须留在自有环境，用 Mirascope 搭配本地模型，或咨询 PromptLayer 自托管。',
        ],
        callouts: [
          {
            type: 'tip',
            label: '先从免费开始',
            text: '先用 Mirascope（免费库）写代码，需要共享日志时再加上 PromptLayer 免费版（每月 2,500 次请求）。模型 API 费用由服务商另行收取。',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'PromptLayer 是做什么的？',
            a: 'PromptLayer 记录 LLM 请求、保存并管理提示词版本、在版本间分配流量并运行评估。团队借此查看提示词在生产环境中的表现，并在不部署代码的情况下修改它。',
          },
          {
            q: 'Mirascope 有哪些替代工具？',
            a: '常见选择有：类型化智能体用 Pydantic AI，结构化输出用 Instructor，更复杂的编排用 LangChain，只用一家服务商时可直接用 OpenAI 或 Anthropic 官方 SDK。',
          },
          {
            q: 'PromptLayer 有哪些替代工具？',
            a: '日志、提示词管理和评估方面常见的有 Langfuse、LangSmith 和 Braintrust。请在各厂商网站比较托管方式和价格。',
          },
          {
            q: 'PromptPerfect 还能用吗？',
            a: '不能。官方公告称，在 2025 年 10 月 Elastic 收购 Jina AI 后，PromptPerfect 自 2026 年 9 月 1 日之后不再提供。',
          },
          {
            q: '用什么代替 PromptPerfect？',
            a: '让当前的聊天模型点评并改写提示词，然后测试两个版本。开发者可以用开源库 DSPy，按指标优化提示词。',
          },
          {
            q: 'PromptLayer 和 Mirascope 该选哪个？',
            a: '要托管日志、提示词仓库和评估选 PromptLayer，要编写类型化 LLM 代码选 Mirascope。两者可以一起用。',
          },
          {
            q: 'Mirascope 比 LangChain 好吗？',
            a: '取决于任务。Mirascope 是对模型调用的较薄封装；LangChain 为智能体和工作流提供更多组件。',
          },
          {
            q: 'Mirascope 支持哪些服务商？',
            a: '内置支持 OpenAI、Anthropic、Google、Together、Groq、Ollama、MLX 等。最新列表见 Mirascope 文档。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[Braintrust vs PromptHub vs Vellum vs Promptfoo (2026) — 涵盖评估、CI/CD、A/B 测试和版本管理的四工具对比](/zh/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo)',
          '[Best Prompt Engineering Tools 2026 — 涵盖所有提示词工作流类别的 10 多款工具排名概述](/zh/prompt-engineering/best-prompt-engineering-tools-2026)',
          '[小团队提示词工程配置 — 2 至 10 人团队的角色、审查工作流和工具决策](/zh/prompt-engineering/prompt-engineering-setup-small-teams)',
          '[如何评估提示词质量 — 衡量 LLM 输出准确性和相关性的指标、评分函数和框架](/zh/prompt-engineering/how-to-evaluate-prompt-quality)',
        ],
      },
      sources: {
        id: 'sources',
        title: '参考资料',
        items: [
          '[PromptLayer 定价](https://www.promptlayer.com/pricing)：套餐、限额与托管方式。',
          '[PromptLayer 文档](https://docs.promptlayer.com)：SDK、支持的服务商、A/B 发布与评估。',
          '[Mirascope GitHub 仓库](https://github.com/Mirascope/mirascope)：源代码、MIT 许可和版本发布。',
          '[Mirascope（PyPI）](https://pypi.org/project/mirascope/)：当前版本与 Python 要求。',
          '[PromptPerfect 产品网站](https://promptperfect.jina.ai)：官方停止服务公告。',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'PromptLayer vs Mirascope vs PromptPerfect (2026)',
      description: 'PromptLayer 是托管提示词平台，Mirascope 是编写类型化 LLM 代码的免费库，PromptPerfect 已于 2026 年停止服务。功能、价格与替代工具。',
      datePublished: '2026-04-10',
      dateModified: '2026-12-11',
      author: authorPerson(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      url: 'https://www.promptquorum.com/zh/prompt-engineering/promptlayer-vs-mirascope-vs-promptperfect',
      inLanguage: 'zh',
      about: [
        {
          '@type': 'Thing',
          name: '提示词管理',
        },
        {
          '@type': 'Thing',
          name: 'LLM 可观测性',
        },
        {
          '@type': 'SoftwareApplication',
          name: 'PromptLayer',
        },
        {
          '@type': 'SoftwareApplication',
          name: 'Mirascope',
        },
        {
          '@type': 'SoftwareApplication',
          name: 'PromptPerfect',
        },
      ],
      proficiencyLevel: 'Intermediate',
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: [
          '.article-intro',
          '.key-takeaways',
        ],
      },
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'PromptLayer vs Mirascope vs PromptPerfect：工具对比',
      inLanguage: 'zh',
      url: 'https://www.promptquorum.com/zh/prompt-engineering/promptlayer-vs-mirascope-vs-promptperfect',
      numberOfItems: 3,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'PromptLayer',
          description: '用于请求记录、提示词版本管理、A/B 发布和评估的托管平台',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Mirascope',
          description: '支持 Pydantic 结构化输出的类型化 LLM 调用开源库',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'PromptPerfect',
          description: '原提示词改写服务，2026 年 9 月 1 日之后不再提供',
        },
      ],
    },
  },
  ko: {
    theme: 'Tools & Platforms',
    designSkin: 'hub',
    heroImage: '/images/promptlayer-vs-mirascope-vs-promptperfect-overview-hero-ko.webp',
    title: 'PromptLayer vs Mirascope vs PromptPerfect 비교 (2026)',
    seoTitle: 'PromptLayer vs Mirascope 비교·대안 2026',
    metaDescription: 'PromptLayer(Pro 월 $49)는 프롬프트 기록과 버전 관리, Mirascope는 무료 MIT 라이브러리이며 PromptPerfect는 2026년에 종료됐습니다. 차이와 대안을 정리합니다.',
    intro: '**PromptLayer는 프롬프트를 기록하고 버전을 관리하며 평가하는 호스팅 플랫폼입니다(무료 요금제, Pro 월 $49). Mirascope는 타입이 지정된 LLM 코드를 작성하는 MIT 라이선스의 무료 라이브러리입니다. 프롬프트 재작성 서비스인 PromptPerfect는 더 이상 이용할 수 없으며, 공식 공지는 2026년 9월 1일을 종료일로 밝혔습니다.**',
    publishDate: '2026-04-10',
    dateModified: '2026-12-11',
    readTime: '8분 읽기',
    educationalLevel: 'Intermediate',
    audience: 'PromptLayer, Mirascope, PromptPerfect 중에서 선택하는 프롬프트 엔지니어 및 개발자',
    primaryTerm: 'PromptLayer vs Mirascope vs PromptPerfect',
    aboutTopics: [
      '프롬프트 관리',
      'LLM 옵저버빌리티',
      '프롬프트 최적화',
    ],
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    lastFactChecked: '2026-12-11',
    leadAnswerBlock: '**호스팅 플랫폼에서 프롬프트를 기록·버전 관리·평가하려면 PromptLayer, 무료 MIT 라이브러리로 Python에서 타입이 지정된 LLM 코드를 작성하려면 Mirascope를 선택합니다. PromptPerfect는 2026년 9월 1일 이후 종료되어 선택지가 아닙니다.**',
    toc: [
      {
        label: 'PromptLayer, Mirascope, PromptPerfect 각각의 역할',
        anchor: '#what-is',
      },
      {
        label: '도구 비교 방법',
        anchor: '#evaluation-criteria',
      },
      {
        label: 'PromptLayer: LLM 옵저버빌리티 및 프롬프트 버전 관리',
        anchor: '#promptlayer',
      },
      {
        label: 'Mirascope: LLM 앱을 위한 타입 안전 Python SDK',
        anchor: '#mirascope',
      },
      {
        label: 'PromptPerfect: 2026년 서비스 종료',
        anchor: '#promptperfect',
      },
      {
        label: '3가지 도구 직접 비교',
        anchor: '#comparison-table',
      },
      {
        label: '사용 사례별 도구 선택',
        anchor: '#which-tool',
      },
      {
        label: '지역별 고려 사항',
        anchor: '#regional-context',
      },
      {
        label: '흔한 실수',
        anchor: '#common-mistakes',
      },
      {
        label: '선택 방법',
        anchor: '#how-to-choose',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: '관련 자료',
        anchor: '#related-reading',
      },
      {
        label: '출처',
        anchor: '#sources',
      },
    ],
    quickFacts: [
      'PromptLayer Free: 사용자 5명, 월 2,500건 요청, 프롬프트 10개. Pro: 월 $49',
      'PromptLayer Team: 월 $500, 사용자 25명, 월 100,000건 이상 요청',
      'Mirascope 라이브러리: MIT 라이선스로 라이선스 비용 없음. 2.8.2 버전은 2026년 10월 22일 출시',
      'Mirascope는 Python 라이브러리이며 TypeScript 패키지는 알파 버전입니다',
      'PromptPerfect: 공식 공지에 따라 2026년 9월 1일 이후 이용 불가',
      'PromptLayer는 OpenAI, Anthropic, Google, Amazon Bedrock, Mistral, Cohere 등을 지원 목록에 올려 두었습니다',
    ],
    sections: {
      keyTakeaways: {
        isTldr: true,
        items: [
          'PromptLayer는 호스팅 방식의 선택지입니다. 요청 로그, 프롬프트 버전, A/B 릴리스, 평가를 제공합니다.',
          'Mirascope는 자신의 코드에서 타입이 지정된 LLM 호출을 원하는 개발자를 위한 무료 오픈소스 라이브러리입니다.',
          'PromptPerfect는 종료되었습니다. 공식 공지는 Elastic의 Jina AI 인수에 따라 2026년 9월 1일 이후 이용할 수 없다고 밝혔습니다.',
          'PromptLayer와 Mirascope는 서로 다른 문제를 해결하며 함께 쓸 수 있습니다.',
          'PromptLayer에는 평가 기능이 있습니다. 평가가 핵심이라면 Braintrust나 Promptfoo도 비교해 보십시오.',
          '대표적인 대안: Mirascope 대신 Pydantic AI, Instructor, LangChain. PromptLayer 대신 Langfuse, LangSmith, Braintrust.',
        ],
      },
      whatIs: {
        id: 'what-is',
        title: 'PromptLayer, Mirascope, PromptPerfect 각각의 역할',
        content: [
          '**PromptLayer, Mirascope, PromptPerfect는 서로 다른 세 가지 문제를 다룹니다.** PromptLayer는 LLM 요청을 기록하고 프롬프트 템플릿을 관리합니다. Mirascope는 LLM 호출을 타입이 지정된 함수로 만드는 라이브러리입니다. PromptPerfect는 프롬프트를 받아 다시 써 주는 서비스였으며 2026년에 종료되었습니다.',
          '차이는 작업 단계에 있습니다. PromptLayer는 각 버전이 실제 사용에서 어떻게 동작하는지 보여 줍니다. Mirascope는 프롬프트를 보내는 코드를 구조화합니다. PromptPerfect는 프롬프트 문장 자체를 고쳤습니다.',
          '더 넓은 순위는 [Best Prompt Engineering Tools 2026](/ko/prompt-engineering/best-prompt-engineering-tools-2026), 평가와 CI/CD 도구는 [Braintrust vs PromptHub vs Vellum vs Promptfoo](/ko/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo)를 참고하십시오.',
        ],
        snippets: [
          {
            type: 'in-one-sentence',
            text: 'PromptLayer는 호스팅 프롬프트 플랫폼, Mirascope는 코드 라이브러리, PromptPerfect는 종료된 프롬프트 재작성 서비스입니다.',
          },
          {
            type: 'in-plain-terms',
            text: 'PromptLayer는 기록장(모델이 무엇을 받고 무엇을 답했는가), Mirascope는 코드를 짜는 도구 상자, PromptPerfect는 이제 제공되지 않는 교정 도우미였습니다.',
          },
        ],
      },
      evaluationCriteria: {
        id: 'evaluation-criteria',
        title: '도구 비교 방법',
        content: [
          '**비교 기준은 주요 용도, 연동 방식, 지원 제공업체, 관측성, 가격의 다섯 가지입니다.** 공식 문서, 가격 페이지, 공개 저장소를 근거로 했으며 직접 테스트한 결과가 아닙니다.',
          '요약하면 호스팅 프롬프트 로그는 PromptLayer, 타입이 지정된 LLM 코드는 Mirascope이며, 자동 재작성만 원한다면 둘 다 해당하지 않습니다.',
        ],
        columns: [
          '기준',
          '측정 항목',
          '중요한 이유',
        ],
        rows: [
          {
            '기준': '주요 사용 사례',
            '측정 항목': '도구가 해결하는 핵심 워크플로 문제',
            '중요한 이유': '이 도구들은 서로 다른 문제를 해결합니다 — 잘못된 도구를 구매하면 예산과 설정 시간이 낭비됩니다',
          },
          {
            '기준': '통합 방법',
            '측정 항목': 'SDK 래퍼, Python 라이브러리, 또는 웹 UI',
            '중요한 이유': '팀 내 사용 가능 인원과 필요한 설정 범위가 결정됩니다',
          },
          {
            '기준': 'LLM 공급자 지원',
            '측정 항목': '기본으로 지원되는 모델 및 API',
            '중요한 이유': '공급자를 전환하거나 여러 모델을 사용하는 팀은 폭넓은 지원이 필요합니다',
          },
          {
            '기준': '옵저버빌리티',
            '측정 항목': '도구가 로그를 기록하고, 비용을 추적하며, 프로덕션 오류를 표시하는지 여부',
            '중요한 이유': '프로덕션 디버깅 및 비용 관리를 위해 LLM 호출에 대한 실시간 가시성이 필요합니다',
          },
          {
            '기준': '가격',
            '측정 항목': '무료 플랜 제한 및 유료 플랜 시작 비용',
            '중요한 이유': '소규모 팀의 예산 예측 가능성; 무료 플랜이 유료 업그레이드 시점을 결정합니다',
          },
        ],
      },
      promptlayer: {
        id: 'promptlayer',
        title: 'PromptLayer: LLM 옵저버빌리티 및 프롬프트 버전 관리',
        content: [
          '**PromptLayer는 프롬프트 관리, 요청 로깅, 평가를 제공하는 호스팅 플랫폼입니다.** Python과 JavaScript SDK가 있습니다. 저장한 템플릿은 `client.run(prompt_name="support-reply", input_variables={...})`로 실행하고, 제공업체를 직접 호출한 경우에는 `log_request`로 기록을 보냅니다.',
          '로그에는 입력, 출력, 모델, 지연 시간이 남습니다. A/B 릴리스는 비율이나 사용자 그룹별로 트래픽을 버전에 나눕니다. 평가는 데이터셋, LLM 심사, 사람 채점, 코드 검사를 지원하며 새 버전마다 자동 실행할 수 있습니다.',
          '템플릿은 이름과 버전으로 저장되어, 개발자가 아닌 사람도 배포 없이 웹 화면에서 수정할 수 있습니다.',
        ],
        items: [
          'Free: $0, 사용자 5명, 월 2,500건 요청, 프롬프트 10개, 플레이그라운드 하루 10회',
          'Pro: 월 $49, 사용자 5명, 2,500건 이상(초과 트랜잭션당 $0.003), 프롬프트 무제한',
          'Team: 월 $500, 사용자 25명, 100,000건 이상(초과 트랜잭션당 $0.002), 웹훅',
          'Enterprise: 별도 견적, SSO, RBAC, 배포 승인, BAA 포함 HIPAA, EU 클라우드 또는 GCP/AWS/Azure 자체 호스팅',
          '지원: OpenAI, Azure OpenAI, Anthropic, Google, Amazon Bedrock, OpenRouter, Mistral, Cohere 등',
        ],
        callouts: [
          {
            type: 'warning',
            label: '연동 방식부터 확인',
            text: 'PromptLayer를 통해 실행했거나 PromptLayer로 보낸 호출만 기록됩니다. 애플리케이션이 제공업체를 직접 호출한다면 유료 요금제를 고르기 전에 기록 코드를 계획하십시오.',
          },
        ],
      },
      mirascope: {
        id: 'mirascope',
        title: 'Mirascope: LLM 앱을 위한 타입 안전 Python SDK',
        content: [
          '**Mirascope는 LLM 호출을 타입이 지정된 함수로 정의하는 오픈소스 라이브러리입니다.** 현재 2.x API에서는 Python 함수에 `@llm.call("provider/model")`을 붙이고 프롬프트 문자열을 반환한 뒤 함수를 호출합니다. `format`에 Pydantic 모델을 넘기면 검증된 구조화 출력을 받습니다.',
          '내장 제공업체에는 OpenAI, Anthropic, Google, Together, Groq, Ollama, MLX 등이 있습니다. 모델 문자열이 제공업체를 정하므로 모델 교체는 보통 이 문자열만 바꾸면 됩니다.',
          'OpenTelemetry 기반의 추적·버전 데코레이터(`ops.trace`, `ops.version`)도 포함되어 있으며 추적 데이터를 보낼 곳은 직접 정합니다. 직접 실행하는 코드이며, 비개발자용 프롬프트 편집기는 아닙니다.',
        ],
        items: [
          '라이선스: MIT, 라이브러리 라이선스 비용 없음',
          '언어: Python 3.10 이상, TypeScript 패키지는 알파',
          '구조화 출력: Pydantic 모델',
          'OpenTelemetry 기반 데코레이터로 추적과 버전 관리',
          '도구 호출, 에이전트, 스트리밍, 비동기 지원',
        ],
        callouts: [
          {
            type: 'tip',
            label: '비용이 드는 부분',
            text: '라이브러리는 MIT 라이선스로 무료입니다. 모델 API 사용료는 제공업체에 지불하며, Mirascope 프로젝트가 제공하는 것을 포함한 호스팅 서비스에는 별도 약관이 있습니다.',
          },
        ],
      },
      promptperfect: {
        id: 'promptperfect',
        title: 'PromptPerfect: 2026년 서비스 종료',
        content: [
          '**PromptPerfect는 더 이상 이용할 수 없습니다.** 제품 사이트의 공식 공지는 다음과 같습니다. "Following Jina AI\'s acquisition by Elastic in October 2025, PromptPerfect will no longer be available after September 1, 2026."',
          '웹 화면과 API로 텍스트 모델과 이미지 모델용 프롬프트를 다시 써 주는 서비스였습니다. 웹 화면은 코드 없이 사용할 수 있었습니다.',
          '대체 방법은 목적에 따라 다릅니다. 최신 채팅 모델에 프롬프트 비평과 재작성을 요청하거나, 개발자라면 [DSPy](https://github.com/stanfordnlp/dspy) 같은 최적화 라이브러리를 사용하십시오.',
        ],
        items: [
          '상태: 2026년 9월 1일 이후 이용 불가',
          '이전 무료 요금제: 하루 10회 최적화',
          '이전 Pro: 월 $19.99, 하루 500회',
          '이전 Pro Max: 월 $99.99, 하루 1,500회',
          '이전 대상: 텍스트 모델과 Midjourney, Stable Diffusion 같은 이미지 모델',
        ],
        callouts: [
          {
            type: 'warning',
            label: 'PromptPerfect를 전제로 하지 마십시오',
            text: '새 워크플로를 PromptPerfect에 의존하지 마십시오. 기존 스크립트의 API 호출을 제거하고 남아 있는 프롬프트는 보관하십시오.',
          },
          {
            type: 'warning',
            label: '재작성 결과는 직접 비교',
            text: '어떤 대안을 쓰든 같은 입력으로 원본과 비교하십시오. 길다고 더 좋은 것은 아닙니다.',
          },
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: '3가지 도구 직접 비교',
        content: [
          '**PromptLayer와 Mirascope는 사용자, 연동 방식, 비용이 다릅니다.** PromptPerfect 열은 참고용으로 이전 내용을 보여 줍니다.',
        ],
        columns: [
          '기능',
          '[PromptLayer](https://www.promptlayer.com)',
          '[Mirascope](https://mirascope.com)',
          '[PromptPerfect](https://promptperfect.jina.ai)',
        ],
        rows: [
          {
            '기능': '주요 사용 사례',
            PromptLayer: '프롬프트 플랫폼',
            Mirascope: 'LLM 앱 개발',
            PromptPerfect: '재작성(종료)',
          },
          {
            '기능': '통합 방법',
            PromptLayer: 'SDK + 웹 플랫폼',
            Mirascope: 'Python 라이브러리',
            PromptPerfect: '이전: 웹 + API',
          },
          {
            '기능': '대상 사용자',
            PromptLayer: '개발·제품 팀',
            Mirascope: '개발자',
            PromptPerfect: '이전: 창작자',
          },
          {
            '기능': 'LLM 공급자 지원',
            PromptLayer: 'OpenAI, Anthropic, Google 등',
            Mirascope: 'OpenAI, Anthropic, Google 등',
            PromptPerfect: '이용 불가',
          },
          {
            '기능': '프로덕션 로깅',
            PromptLayer: '있음(호스팅)',
            Mirascope: 'OpenTelemetry 추적',
            PromptPerfect: '없음',
          },
          {
            '기능': '무료 플랜',
            PromptLayer: '월 2,500건 요청',
            Mirascope: '라이브러리 무료(MIT)',
            PromptPerfect: '이용 불가',
          },
          {
            '기능': '유료 시작 가격',
            PromptLayer: '월 $49 (Pro)',
            Mirascope: '라이브러리 $0',
            PromptPerfect: '이전 월 $19.99',
          },
        ],
        callouts: [
          {
            type: 'insight',
            label: '함께 사용 가능',
            text: '개발 팀은 Mirascope로 호출을 작성하고 PromptLayer를 호스팅 로그와 프롬프트 저장소로 쓸 수 있습니다. 어느 쪽도 다른 쪽을 필수로 요구하지 않습니다.',
          },
        ],
      },
      whichTool: {
        id: 'which-tool',
        title: '사용 사례별 도구 선택',
        content: [
          '**호스팅 방식으로 요청을 기록하고, 프롬프트 버전을 관리하며, 비개발자가 수정하고 변경을 평가해야 한다면 PromptLayer를 선택하십시오.**',
          '**Python을 작성하고, 라이브러리 구독료 없이 타입이 지정되고 테스트 가능하며 제공업체에 묶이지 않는 호출을 원한다면 Mirascope를 선택하십시오.**',
          '**PromptPerfect를 찾고 있었다면 채팅 모델에 재작성을 맡기거나 DSPy로 프로그램 방식 최적화를 하십시오.**',
          '**프롬프트가 여러 제공업체에서 통하는지 확인하려면 [PromptQuorum](/ko/features)으로 같은 프롬프트를 여러 AI 모델에 나란히 보낼 수 있습니다.**',
          '데이터가 자체 인프라를 벗어날 수 없고 Enterprise 계약도 원하지 않으면 PromptLayer는 덜 맞습니다. 팀이 코드를 작성하지 않으면 Mirascope는 덜 맞습니다.',
          '검토 책임자와 CI/CD 게이트를 포함한 팀 워크플로는 [Prompt Engineering Setup for Small Teams](/ko/prompt-engineering/prompt-engineering-setup-small-teams)를 참고하십시오.',
        ],
      },
      regionalContext: {
        id: 'regional-context',
        title: 'PromptLayer, Mirascope, PromptPerfect의 지역별 고려 사항',
        content: [
          '**프롬프트에 개인정보가 있다면 처리 위치가 중요합니다.** 가격 페이지에 따르면 PromptLayer의 Free, Pro, Team 요금제는 미국에서 호스팅되며, EU 클라우드와 자체 호스팅은 Enterprise 선택지입니다. 해당 업체는 SOC 2 Type 2, GDPR, HIPAA, CCPA 준수를 밝히고 있습니다.',
          'Mirascope는 사용자의 애플리케이션 안에서 실행됩니다. Ollama 등으로 로컬 모델을 쓰지 않는 한 프롬프트는 호출한 모델 제공업체로 전송됩니다.',
          '한국의 개인정보 보호법은 개인정보의 국외 이전에 요건을 두고 있습니다. 이는 일반 정보이며 법률 자문이 아닙니다.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '흔한 실수',
        content: [
          '가장 흔한 실수는 아직 없는 문제를 위해 도구를 고르는 것입니다.',
        ],
        numberedItems: [
          'PromptPerfect를 기반으로 계획하는 것. 오래된 도구 목록에 남아 있어도 서비스는 이용할 수 없습니다.',
          'Mirascope와 PromptLayer를 대체재로 보는 것. 하나는 라이브러리이고 다른 하나는 호스팅 플랫폼입니다.',
          '라이브러리라서 데이터가 로컬에 남는다고 가정하는 것. Mirascope를 써도 프롬프트는 모델 제공업체에 전달됩니다.',
          '오래된 코드 예제를 따르는 것. Mirascope 1.x용 튜토리얼은 2.x API와 다른 데코레이터를 씁니다.',
          '월 요금만 보는 것. PromptLayer 유료 요금제는 포함량을 넘는 사용도 과금합니다.',
        ],
      },
      howToChoose: {
        id: 'how-to-choose',
        title: '선택 방법',
        content: [
          '**세 가지를 확인하십시오. 호스팅 대시보드가 필요합니까? 코드를 작성합니까? 프롬프트에 민감한 데이터가 있습니까?**',
        ],
        numberedItems: [
          '비개발자가 프롬프트를 수정하고 추적해야 한다면 PromptLayer 무료 요금제로 시작하십시오.',
          'Python에서 타입이 지정된 호출을 원한다면 Mirascope를 추가하십시오.',
          '프롬프트를 다시 쓰기만 하면 된다면 채팅 모델을 사용하십시오. PromptPerfect는 제공되지 않습니다.',
          '체계적인 평가가 필요하면 PromptLayer 평가 기능을 써 보거나 Braintrust와 Promptfoo를 비교하십시오.',
          '데이터가 자체 환경에 남아야 한다면 로컬 모델과 Mirascope를 쓰거나 PromptLayer 자체 호스팅을 문의하십시오.',
        ],
        callouts: [
          {
            type: 'tip',
            label: '무료로 시작하기',
            text: 'Mirascope(무료 라이브러리)로 코드를 시작하고, 공유 로그가 필요해지면 PromptLayer 무료 요금제(월 2,500건)를 더하십시오. 모델 API 사용료는 제공업체가 별도로 청구합니다.',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'PromptLayer는 어디에 사용합니까?',
            a: 'LLM 요청을 기록하고, 프롬프트 템플릿을 저장해 버전을 관리하며, 버전 간 트래픽을 나누고 평가를 실행합니다. 프로덕션에서 프롬프트가 어떻게 동작했는지 확인하고 배포 없이 수정할 수 있습니다.',
          },
          {
            q: 'Mirascope의 대안은 무엇입니까?',
            a: '타입 기반 에이전트는 Pydantic AI, 구조화 출력은 Instructor, 큰 오케스트레이션은 LangChain, 제공업체가 하나라면 OpenAI나 Anthropic의 공식 SDK가 일반적입니다.',
          },
          {
            q: 'PromptLayer의 대안은 무엇입니까?',
            a: '로깅, 프롬프트 관리, 평가에는 Langfuse, LangSmith, Braintrust가 흔히 쓰입니다. 호스팅 방식과 가격은 각 업체 사이트에서 비교하십시오.',
          },
          {
            q: 'PromptPerfect는 아직 사용할 수 있습니까?',
            a: '아니요. 공식 공지에 따르면 2025년 10월 Elastic의 Jina AI 인수에 따라 2026년 9월 1일 이후 이용할 수 없습니다.',
          },
          {
            q: 'PromptPerfect 대신 무엇을 쓸 수 있습니까?',
            a: '최신 채팅 모델에 비평과 재작성을 요청하고 두 버전을 모두 테스트하십시오. 개발자는 지표에 맞춰 프롬프트를 최적화하는 오픈소스 라이브러리 DSPy를 쓸 수 있습니다.',
          },
          {
            q: 'PromptLayer와 Mirascope 중 무엇을 골라야 합니까?',
            a: '호스팅 로그, 프롬프트 저장소, 평가는 PromptLayer, 타입이 지정된 LLM 코드는 Mirascope입니다. 함께 쓸 수도 있습니다.',
          },
          {
            q: 'Mirascope가 LangChain보다 낫습니까?',
            a: '작업에 따라 다릅니다. Mirascope는 모델 호출을 감싸는 얇은 계층이고, LangChain은 에이전트와 워크플로용 구성 요소가 더 많습니다.',
          },
          {
            q: 'Mirascope는 어떤 제공업체를 지원합니까?',
            a: '내장 지원에는 OpenAI, Anthropic, Google, Together, Groq, Ollama, MLX 등이 있습니다. 최신 목록은 Mirascope 문서를 확인하십시오.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 자료',
        items: [
          '[Braintrust vs PromptHub vs Vellum vs Promptfoo (2026) — 평가, CI/CD, A/B 테스트, 버전 관리를 다루는 4가지 도구 비교](/ko/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo)',
          '[Best Prompt Engineering Tools 2026 — 모든 프롬프트 워크플로 카테고리에 걸친 10개 이상의 도구 순위 개요](/ko/prompt-engineering/best-prompt-engineering-tools-2026)',
          '[Prompt Engineering Setup for Small Teams — 2~10인 팀을 위한 역할, 검토 워크플로, 도구 선택 결정](/ko/prompt-engineering/prompt-engineering-setup-small-teams)',
          '[How to Evaluate Prompt Quality — LLM 출력 정확도 및 관련성 측정을 위한 지표, 점수 함수, 프레임워크](/ko/prompt-engineering/how-to-evaluate-prompt-quality)',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[PromptLayer 가격](https://www.promptlayer.com/pricing): 요금제, 한도, 호스팅 방식.',
          '[PromptLayer 문서](https://docs.promptlayer.com): SDK, 지원 제공업체, A/B 릴리스, 평가.',
          '[Mirascope GitHub 저장소](https://github.com/Mirascope/mirascope): 소스 코드, MIT 라이선스, 릴리스.',
          '[Mirascope PyPI](https://pypi.org/project/mirascope/): 현재 버전과 Python 요구 사항.',
          '[PromptPerfect 제품 사이트](https://promptperfect.jina.ai): 공식 서비스 종료 공지.',
        ],
      },
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'PromptLayer vs Mirascope vs PromptPerfect 도구 비교',
      inLanguage: 'ko',
      url: 'https://www.promptquorum.com/ko/prompt-engineering/promptlayer-vs-mirascope-vs-promptperfect',
      numberOfItems: 3,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'PromptLayer',
          description: '요청 로깅, 프롬프트 버전 관리, A/B 릴리스, 평가를 제공하는 호스팅 플랫폼',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Mirascope',
          description: 'Pydantic 구조화 출력을 지원하는 타입 기반 LLM 호출 오픈소스 라이브러리',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'PromptPerfect',
          description: '2026년 9월 1일 이후 이용할 수 없는 이전 프롬프트 재작성 서비스',
        },
      ],
    },
  },
};
