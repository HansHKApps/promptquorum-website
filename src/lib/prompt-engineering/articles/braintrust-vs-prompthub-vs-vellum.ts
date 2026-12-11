// Braintrust vs PromptHub vs Vellum vs Promptfoo comparison
// Slug: braintrust-vs-prompthub-vs-vellum-vs-promptfoo
// Generated: 2026-04-29. Full refresh 2026-12-11 (facts checked against vendor pages).

import { authorPerson } from "@/lib/author";
import type { Language } from "@/lib/blog/blogContent";
import type { PEArticle } from "@/lib/prompt-engineering/types";

export const article: Partial<Record<Language, PEArticle>> = {
  en: {
    theme: "Tools & Platforms",
    designSkin: "hub",
    heroImage: "/images/braintrust-vs-prompthub-vs-vellum-overview-hero-en.webp",
    title: "Braintrust vs PromptHub vs Vellum vs Promptfoo (2026)",
    seoTitle: "Braintrust vs PromptHub vs Vellum vs Promptfoo (2026)",
    intro: "**Braintrust is a hosted evaluation and logging platform, PromptHub is a prompt library with Git-style versioning, and Promptfoo is an open-source test runner for CI/CD. Vellum now markets a personal AI assistant, so check with the vendor before choosing its prompt platform for a new project.** This comparison is based on vendor documentation and pricing pages, not on hands-on testing.",
    metaDescription: "Braintrust, PromptHub, Vellum and Promptfoo compared: evaluation, prompt versioning, CI/CD and prices. Vellum now markets a personal assistant instead.",
    ogTitle: "Braintrust vs PromptHub vs Vellum vs Promptfoo: What Changed in 2026",
    ogDescription: "Promptfoo is now part of OpenAI, Vellum has changed focus, and PromptHub runs evaluations on its Team plan. Prices and comparison table inside.",
    twitterTitle: "Braintrust vs PromptHub vs Vellum vs Promptfoo: What Changed in 2026",
    twitterDescription: "Promptfoo is now part of OpenAI, Vellum has changed focus, and PromptHub runs evaluations on its Team plan. Prices and comparison table inside.",
    publishDate: "2026-04-10",
    dateModified: "2026-12-11",
    readTime: "8 min read",
    educationalLevel: "Intermediate",
    audience: "Prompt engineers and engineering managers choosing a prompt management stack",
    primaryTerm: "Braintrust vs PromptHub vs Vellum vs Promptfoo",
    aboutTopics: [
      "Prompt Management",
      "LLM Evaluation",
      "Prompt Versioning",
    ],
    freshness_tier: "semi_annual",
    next_refresh_due: "2027-06-11",
    lastFactChecked: "2026-12-11",
    last_full_refresh: "2026-12-11",
    toc: [
      {
        label: "Each of the Four Tools Solves a Different Problem",
        anchor: "#what-is",
      },
      {
        label: "The Comparison Uses Five Criteria From Vendor Documentation",
        anchor: "#evaluation-criteria",
      },
      {
        label: "Braintrust Combines Evaluation and Production Logs",
        anchor: "#braintrust",
      },
      {
        label: "PromptHub Versions Prompts With Branches and Merge Requests",
        anchor: "#prompthub",
      },
      {
        label: "Vellum Has Shifted Its Public Focus to a Personal Assistant",
        anchor: "#vellum",
      },
      {
        label: "Promptfoo Runs Open-Source Prompt Tests in CI/CD",
        anchor: "#promptfoo",
      },
      {
        label: "PromptQuorum Compares Models Before You Pick a Tool",
        anchor: "#promptquorum",
      },
      {
        label: "Braintrust, PromptHub, Vellum and Promptfoo Side by Side",
        anchor: "#comparison-table",
      },
      {
        label: "Your Team Type Decides Which Tool Fits",
        anchor: "#which-tool",
      },
      {
        label: "Five Mistakes Cause Most Bad Tool Choices",
        anchor: "#common-mistakes",
      },
      {
        label: "Six Steps Lead to a Defensible Choice",
        anchor: "#how-to-choose",
      },
      {
        label: "Frequently Asked Questions",
        anchor: "#faq",
      },
      {
        label: "Related Reading",
        anchor: "#related-reading",
      },
      {
        label: "Sources",
        anchor: "#sources",
      },
    ],
    quickFacts: [
      "Braintrust: free Starter plan; Pro costs $249 per month",
      "PromptHub: free plan; Pro $12 per month; Team $20 per user per month",
      "Promptfoo: free MIT-licensed Community edition, with custom-priced Enterprise plans; OpenAI announced its acquisition on March 9, 2026",
      "Vellum: its website now markets a personal AI assistant; we found no public price for the prompt platform",
      "PromptQuorum (our own product): free beta for comparing one prompt across 25+ AI services",
    ],
    sections: {
      keyTakeaways: {
        id: "key-takeaways",
        isTldr: true,
        items: [
          "Pick Braintrust if you want hosted experiments, scorers and production logs in one place.",
          "Pick PromptHub if non-developers need a shared, versioned prompt library.",
          "Pick Promptfoo if developers want prompt tests in Git and CI without a subscription.",
          "Before choosing Vellum for a new project, confirm the status of its prompt platform: the company changed its public focus in 2026.",
          "Many teams can start with one tool and add a second only when a clear gap appears.",
        ],
      },
      whatIs: {
        id: "what-is",
        title: "Each of the Four Tools Solves a Different Problem",
        content: [
          "**Braintrust, PromptHub, Vellum and Promptfoo overlap, but they start from different jobs.** Braintrust starts from measuring output quality, PromptHub from storing and versioning prompts, Vellum's developer platform from building and deploying prompt workflows, and Promptfoo from automated testing.",
          "For a wider overview see [Best Prompt Engineering Tools](/prompt-engineering/best-prompt-engineering-tools-2026) and [Best Prompt Optimization Tools for Teams](/prompt-engineering/best-prompt-optimization-tools-for-teams).",
        ],
        snippets: [
          {
            type: "in-one-sentence",
            text: "Braintrust measures, PromptHub versions, Promptfoo tests in CI, and Vellum has moved its public focus to a personal assistant.",
          },
          {
            type: "in-plain-terms",
            text: "Think of Promptfoo as automated tests, PromptHub as a shared repository for prompts, and Braintrust as a quality dashboard.",
          },
        ],
      },
      evaluationCriteria: {
        id: "evaluation-criteria",
        title: "The Comparison Uses Five Criteria From Vendor Documentation",
        content: [
          "**We compared collaboration, experimentation, evaluation, CI/CD integration and public pricing, using each vendor's own pages.** We did not run hands-on tests.",
        ],
        columns: [
          "Criterion",
          "What to check",
        ],
        rows: [
          {
            Criterion: "Collaboration",
            "What to check": "Shared workspace, roles, review of changes",
          },
          {
            Criterion: "Experimentation",
            "What to check": "Comparing prompt variants side by side or on live traffic",
          },
          {
            Criterion: "Evaluation",
            "What to check": "Automated scorers, LLM-as-a-judge, custom code",
          },
          {
            Criterion: "CI/CD",
            "What to check": "Command line, API, checks on pull requests",
          },
          {
            Criterion: "Pricing",
            "What to check": "Published plans and usage limits",
          },
        ],
      },
      braintrust: {
        id: "braintrust",
        title: "Braintrust Combines Evaluation and Production Logs",
        content: [
          "**Braintrust is a hosted platform for running evaluations, logging production traces and comparing experiments.** The free Starter plan includes 1 GB of processed data, 10,000 scores per month, 14 days of data retention and unlimited users. Pro costs $249 per month and includes 5 GB, 50,000 scores and 30 days of retention; usage above that is billed extra ([pricing](https://www.braintrust.dev/pricing)).",
          "Scorers can be ready-made (Autoevals), LLM-as-a-judge or your own code. Prompts are versioned and can be assigned to environments. For the metrics behind scoring, see [Prompt Evaluation Metrics](/prompt-engineering/prompt-evaluation-metrics).",
        ],
        items: [
          "Loop, a built-in assistant that creates datasets and scorers from production traces",
          "[Hosted MCP server](https://docs.braintrust.dev/integrations/developer-tools/mcp) for tools such as Claude Code and Cursor",
          "GitHub Action `braintrustdata/eval-action` for running evals in CI",
          "Role-based access: basic roles on Pro, custom roles on Enterprise; not on Starter",
          "SOC 2 Type II, [according to Braintrust](https://www.braintrust.dev/docs/security)",
        ],
        callouts: [
          {
            type: "tip",
            label: "Check the Usage Limits",
            text: "The monthly fee is not the whole bill. Estimate how much trace data and how many scores you will produce before choosing a plan.",
          },
        ],
      },
      prompthub: {
        id: "prompthub",
        title: "PromptHub Versions Prompts With Branches and Merge Requests",
        content: [
          "**PromptHub is a web platform for storing, versioning and sharing prompts.** It offers Git-style versioning with branches, merge requests and a REST API, so non-developers can edit prompts in the browser.",
          "The Free plan allows only public prompts and 2,000 requests per month. Pro ($12 per month, one seat) adds private prompts and 10,000 requests. Team ($20 per user per month) includes 50,000 requests plus evaluations and pipelines that run checks on every commit or merge. Annual billing is cheaper, and Enterprise is custom-priced ([pricing](https://www.prompthub.us/pricing)).",
        ],
      },
      vellum: {
        id: "vellum",
        title: "Vellum Has Shifted Its Public Focus to a Personal Assistant",
        content: [
          "**Vellum was known as a platform for building, evaluating and deploying prompts, but in May 2026 it [introduced a personal AI assistant](https://www.vellum.ai/blog/introducing-vellum), and that is what vellum.ai now markets.** Vellum has also [announced the shutdown of its hosted assistant platform](https://www.vellum.ai/vellum-assistant-platform-shutdown): cloud assistants are switched off from November 7, 2026, and downloads close on December 13, 2026.",
          "The [developer documentation](https://docs.vellum.ai) for prompts, workflows, evaluations and deployments is still online, and the shutdown notice does not mention that platform. We found no public price or statement about its future. Ask Vellum for written confirmation before you build on it.",
          "For A/B tests, the Vellum documentation describes [release tags for each variant](https://docs.vellum.ai/product/deployments/managing-releases), with your own application splitting the traffic between them.",
        ],
      },
      promptfoo: {
        id: "promptfoo",
        title: "Promptfoo Runs Open-Source Prompt Tests in CI/CD",
        content: [
          "**Promptfoo is an open-source command-line tool that runs prompt test cases against one or more models.** You define tests in YAML, keep them in Git and run them on pull requests with the [Promptfoo GitHub Action](https://www.promptfoo.dev/docs/integrations/github-action/).",
          "The Community edition is free under the MIT license and includes up to 10,000 red-teaming probes per month. Enterprise and On-Premise plans have custom pricing and add team sharing, SSO and support ([pricing](https://www.promptfoo.dev/pricing/)). OpenAI [announced the acquisition](https://openai.com/index/openai-to-acquire-promptfoo/) on March 9, 2026 and said the project stays open source. You still pay your model providers for API calls.",
        ],
        codeBlock: "prompts:\n  - \"Summarize in 3 bullets: {{text}}\"\nproviders:\n  - openai:gpt-5.6\n  - anthropic:claude-opus-4-7\ntests:\n  - vars:\n      text: \"Long document...\"\n    assert:\n      - type: llm-rubric\n        value: \"Exactly 3 bullets\"",
        codeLanguage: "yaml",
        callouts: [
          {
            type: "tip",
            label: "Check Cost per Test Run",
            text: "Every test case calls a model. Multiply test cases by providers to estimate API cost before running the suite on every pull request.",
          },
        ],
      },
      promptquorum: {
        id: "promptquorum",
        title: "PromptQuorum Compares Models Before You Pick a Tool",
        content: [
          "**[PromptQuorum](/features), our own product, sends one prompt to 25+ AI services so you can compare the answers before you build tests around one model.** It is free during the beta.",
          "It is built for individual users: it has no shared team workspace and no CI/CD integration, so it does not replace any of the four tools above.",
        ],
        items: [
          "25+ AI services, some dispatched automatically and some by copy and paste",
          "Local models through tools such as Ollama and LM Studio",
          "9 built-in prompt frameworks",
          "Side-by-side answers with consensus analysis",
        ],
      },
      comparisonTable: {
        id: "comparison-table",
        title: "Braintrust, PromptHub, Vellum and Promptfoo Side by Side",
        content: [
          "**No single tool leads on all five criteria.** Prices are the vendors' published US dollar prices.",
        ],
        columns: [
          "Tool",
          "Primary use",
          "Collaboration",
          "CI/CD",
          "Price",
          "Best for",
        ],
        rows: [
          {
            Tool: "[Braintrust](https://www.braintrust.dev)",
            "Primary use": "Evaluation, logging",
            Collaboration: "Shared projects",
            "CI/CD": "GitHub Action",
            Price: "Free / $249 mo",
            "Best for": "Measuring quality",
          },
          {
            Tool: "[PromptHub](https://www.prompthub.us)",
            "Primary use": "Prompt versioning",
            Collaboration: "Branches, merges",
            "CI/CD": "Pipelines (Team)",
            Price: "Free / $12 / $20 user",
            "Best for": "Shared prompt library",
          },
          {
            Tool: "[Vellum](https://docs.vellum.ai)",
            "Primary use": "Prompt workflows",
            Collaboration: "Shared workspace",
            "CI/CD": "API, SDKs",
            Price: "Not published",
            "Best for": "Check status first",
          },
          {
            Tool: "[Promptfoo](https://www.promptfoo.dev)",
            "Primary use": "Prompt testing",
            Collaboration: "Via Git",
            "CI/CD": "GitHub Action",
            Price: "Free / custom",
            "Best for": "Developer teams",
          },
          {
            Tool: "[PromptQuorum](https://www.promptquorum.com)",
            "Primary use": "Model comparison",
            Collaboration: "Single user",
            "CI/CD": "None",
            Price: "Free beta",
            "Best for": "Choosing a model",
          },
        ],
      },
      whichTool: {
        id: "which-tool",
        title: "Your Team Type Decides Which Tool Fits",
        content: [
          "**Match the tool to your biggest bottleneck and to the people who will use it.**",
          "For ownership and review rules see [Prompt Engineering Setup for Small Teams](/prompt-engineering/prompt-engineering-setup-small-teams).",
        ],
        numberedItems: [
          {
            title: "Engineering teams that need to measure quality: Braintrust",
            whyItMatters: "Experiments, scorers and production logs sit in one place.",
          },
          {
            title: "Content or product teams that edit prompts: PromptHub",
            whyItMatters: "Editing works in the browser, with version history.",
          },
          {
            title: "Developer and platform teams preventing regressions: Promptfoo",
            whyItMatters: "Tests live in Git and run on pull requests.",
          },
          {
            title: "Existing Vellum customers: confirm the roadmap",
            whyItMatters: "Ask about support and export options, and keep a copy of your prompts and test sets.",
          },
          {
            title: "Individuals choosing a model: PromptQuorum",
            whyItMatters: "Compare answers from several models first.",
          },
        ],
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Five Mistakes Cause Most Bad Tool Choices",
        mistakes: [
          {
            mistake: "Buying several tools at once",
            problem: "You pay for overlapping features and nobody knows which result counts.",
            fix: "Start with one tool and add a second when you can name the gap.",
          },
          {
            mistake: "Skipping the free plans",
            problem: "You pay before you know your usage.",
            fix: "Run your own prompts through Promptfoo or a free plan first.",
          },
          {
            mistake: "Choosing by name instead of workflow",
            problem: "The people who must use the tool cannot or will not.",
            fix: "Decide first who writes prompts and who writes tests.",
          },
          {
            mistake: "Having no evaluation dataset",
            problem: "No tool can tell you whether a change helped.",
            fix: "Collect 20–50 real inputs with the expected results.",
          },
          {
            mistake: "Not checking vendor status",
            problem: "Products get acquired or change direction.",
            fix: "Check recent announcements and make sure you can export your prompts.",
          },
        ],
      },
      howToChoose: {
        id: "how-to-choose",
        title: "Six Steps Lead to a Defensible Choice",
        numberedItems: [
          "Name your main bottleneck: output quality, versioning or regressions.",
          "Decide who will use the tool: developers, non-developers or both.",
          "Build a test set of 20–50 inputs with expected results.",
          "Try the free plan or free edition with your own prompts.",
          "Estimate the monthly cost from seats, requests, data and model API calls.",
          "Check data handling, export options and the vendor's current status before committing.",
        ],
        callouts: [
          {
            type: "tip",
            label: "Example Budget for Five People",
            text: "PromptHub Team costs $100 per month for five users. Adding Braintrust Pro brings the platform fees to $349 per month, before usage overages and model API costs.",
          },
        ],
      },
      faqSection: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "What is the main difference between Braintrust and PromptHub?",
            a: "Braintrust is built around measuring output quality with experiments, scorers and logs. PromptHub is built around storing and versioning prompts. PromptHub also offers evaluations on its Team plan, but its starting point is the prompt library.",
          },
          {
            q: "Is Promptfoo really free?",
            a: "The Community edition is free and MIT-licensed. Promptfoo also sells Enterprise and On-Premise plans, and you pay your model providers for the API calls your tests make.",
          },
          {
            q: "Is Vellum still a prompt management platform?",
            a: "Its developer documentation is still online, but vellum.ai now markets a personal AI assistant, and we found no public price for the prompt platform. Confirm its status with Vellum before starting a new project.",
          },
          {
            q: "Which tools handle prompt versioning?",
            a: "PromptHub offers Git-style versioning with branches and merge requests. Braintrust versions prompts and assigns them to environments. Vellum documents release tags for deployments. With Promptfoo, you version prompt files in Git.",
          },
          {
            q: "Which tools support review or approval of prompt changes?",
            a: "PromptHub offers merge requests and can run checks on every merge. With Promptfoo, you use pull request reviews in your Git host. Check each vendor's documentation if you need a formal sign-off step.",
          },
          {
            q: "How do I run Promptfoo in GitHub Actions?",
            a: "Commit your Promptfoo config to the repository and add the promptfoo/promptfoo-action step to a workflow. It runs the evaluation on pull requests and posts the results as a comment.",
          },
          {
            q: "Are there alternatives to these four tools?",
            a: "Yes. Arize Phoenix offers self-hostable tracing and evaluation under the Elastic License 2.0. Confident AI has a free plan and a Starter plan at $200 per month. Galileo, another evaluation vendor, was [acquired by Cisco](https://www.cisco.com/site/us/en/about/corporate-development/acquisitions/galileo/index.html) in May 2026.",
          },
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[GPT, Claude, or Gemini? How to Pick the Right Model](/prompt-engineering/gpt-claude-or-gemini-how-to-pick-the-right-model) — choose a model before an evaluation tool",
          "[Best Prompt Optimization Tools for Teams](/prompt-engineering/best-prompt-optimization-tools-for-teams) — more tools for team workflows",
          "[How to Evaluate Prompt Quality](/prompt-engineering/how-to-evaluate-prompt-quality) — methods for measuring outputs",
          "[Prompt Chaining](/prompt-engineering/prompt-chaining) — multi-step workflows that benefit from testing",
          "[Manual vs Automated Prompt Optimization](/prompt-engineering/manual-vs-automated-prompt-optimization) — when to tune by hand",
          "[Prompt Evaluation Metrics](/prompt-engineering/prompt-evaluation-metrics) — accuracy, relevance and latency",
        ],
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Braintrust Pricing](https://www.braintrust.dev/pricing) — plans, prices and usage limits",
          "[Braintrust Security](https://www.braintrust.dev/docs/security) — security statement",
          "[Braintrust MCP](https://docs.braintrust.dev/integrations/developer-tools/mcp) — MCP integration",
          "[PromptHub Pricing](https://www.prompthub.us/pricing) — plans and features",
          "[PromptHub](https://www.prompthub.us/) — Git-style versioning, pipelines, API",
          "[Introducing Vellum (Vellum blog)](https://www.vellum.ai/blog/introducing-vellum) — announcement of the personal assistant",
          "[Vellum Personal Assistant Platform Shutdown](https://www.vellum.ai/vellum-assistant-platform-shutdown) — shutdown dates for the hosted assistant platform",
          "[Vellum Docs](https://docs.vellum.ai) — developer documentation",
          "[Vellum Docs: Managing Releases](https://docs.vellum.ai/product/deployments/managing-releases) — A/B testing with release tags",
          "[Promptfoo Pricing](https://www.promptfoo.dev/pricing/) — plans and limits",
          "[Promptfoo on GitHub](https://github.com/promptfoo/promptfoo) — source code and MIT license",
          "[OpenAI to acquire Promptfoo](https://openai.com/index/openai-to-acquire-promptfoo/) — acquisition announcement",
          "[PromptQuorum Features](https://www.promptquorum.com/features) — product features",
          "[Arize Phoenix on GitHub](https://github.com/Arize-ai/phoenix) — license",
          "[Confident AI Pricing](https://www.confident-ai.com/pricing) — plans and prices",
          "[Cisco: Galileo acquisition](https://www.cisco.com/site/us/en/about/corporate-development/acquisitions/galileo/index.html) — completion of the Galileo acquisition",
        ],
      },
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Braintrust vs PromptHub vs Vellum vs Promptfoo (2026)",
      description: "Braintrust, PromptHub, Vellum and Promptfoo compared: evaluation, prompt versioning, CI/CD and prices. Vellum now markets a personal assistant instead.",
      datePublished: "2026-04-10",
      dateModified: "2026-12-11",
      author: authorPerson(),
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com",
      },
      url: "https://www.promptquorum.com/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo",
      inLanguage: "en",
      about: [
        {
          "@type": "Thing",
          name: "Prompt Management",
        },
        {
          "@type": "Thing",
          name: "LLM Evaluation",
        },
        {
          "@type": "SoftwareApplication",
          name: "Braintrust",
        },
        {
          "@type": "SoftwareApplication",
          name: "PromptHub",
        },
        {
          "@type": "SoftwareApplication",
          name: "Vellum",
        },
        {
          "@type": "SoftwareApplication",
          name: "Promptfoo",
        },
      ],
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: [
          ".article-intro",
          ".key-takeaways",
        ],
      },
    },
    itemListSchema: {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Prompt management tools compared",
      numberOfItems: 5,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Braintrust",
          description: "Evaluation, logging / Free / $249 mo / Measuring quality",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "PromptHub",
          description: "Prompt versioning / Free / $12 / $20 user / Shared prompt library",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Vellum",
          description: "Prompt workflows / Not published / Check status first",
        },
        {
          "@type": "ListItem",
          position: 4,
          name: "Promptfoo",
          description: "Prompt testing / Free / custom / Developer teams",
        },
        {
          "@type": "ListItem",
          position: 5,
          name: "PromptQuorum",
          description: "Model comparison / Free beta / Choosing a model",
        },
      ],
      inLanguage: "en",
      url: "https://www.promptquorum.com/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo",
    },
  },
  de: {
    theme: "Tools & Plattformen",
    designSkin: "hub",
    heroImage: "/images/braintrust-vs-prompthub-vs-vellum-overview-hero-de.webp",
    title: "Braintrust vs PromptHub vs Vellum vs Promptfoo (2026)",
    seoTitle: "Braintrust vs PromptHub vs Vellum vs Promptfoo (2026)",
    intro: "**Braintrust ist eine gehostete Plattform für Evaluierung und Logging, PromptHub eine Prompt-Bibliothek mit Git-ähnlicher Versionierung und Promptfoo ein Open-Source-Testwerkzeug für CI/CD. Vellum bewirbt inzwischen einen persönlichen KI-Assistenten – klären Sie daher mit dem Anbieter den Stand der Prompt-Plattform, bevor Sie sie für ein neues Projekt wählen.** Dieser Vergleich beruht auf Dokumentation und Preisseiten der Anbieter, nicht auf eigenen Tests.",
    metaDescription: "Braintrust, PromptHub, Vellum und Promptfoo im Vergleich: Evaluierung, Prompt-Versionierung, CI/CD und Preise. Vellum bewirbt jetzt einen Assistenten.",
    ogTitle: "Braintrust, PromptHub, Vellum, Promptfoo: Was sich 2026 geändert hat",
    ogDescription: "Promptfoo gehört jetzt zu OpenAI, Vellum hat den Fokus geändert, PromptHub evaluiert im Team-Tarif. Mit Preisen und Vergleichstabelle.",
    twitterTitle: "Braintrust, PromptHub, Vellum, Promptfoo: Was sich 2026 geändert hat",
    twitterDescription: "Promptfoo gehört jetzt zu OpenAI, Vellum hat den Fokus geändert, PromptHub evaluiert im Team-Tarif. Mit Preisen und Vergleichstabelle.",
    publishDate: "2026-04-10",
    dateModified: "2026-12-11",
    readTime: "9 Min. Lesezeit",
    educationalLevel: "Intermediate",
    audience: "Prompt-Engineers und Engineering Manager, die einen Prompt-Management-Stack auswählen",
    primaryTerm: "Braintrust vs PromptHub vs Vellum vs Promptfoo",
    aboutTopics: [
      "Prompt-Management",
      "LLM-Evaluierung",
      "Prompt-Versionierung",
    ],
    freshness_tier: "semi_annual",
    next_refresh_due: "2027-06-11",
    toc: [
      {
        label: "Jedes der vier Tools löst ein anderes Problem",
        anchor: "#what-is",
      },
      {
        label: "Der Vergleich nutzt fünf Kriterien aus der Anbieterdokumentation",
        anchor: "#evaluation-criteria",
      },
      {
        label: "Braintrust verbindet Evaluierung und Produktions-Logs",
        anchor: "#braintrust",
      },
      {
        label: "PromptHub versioniert Prompts mit Branches und Merge Requests",
        anchor: "#prompthub",
      },
      {
        label: "Vellum hat seinen öffentlichen Fokus auf einen Assistenten verlegt",
        anchor: "#vellum",
      },
      {
        label: "Promptfoo führt Open-Source-Prompt-Tests in CI/CD aus",
        anchor: "#promptfoo",
      },
      {
        label: "PromptQuorum vergleicht Modelle, bevor Sie ein Tool wählen",
        anchor: "#promptquorum",
      },
      {
        label: "Braintrust, PromptHub, Vellum und Promptfoo im direkten Vergleich",
        anchor: "#comparison-table",
      },
      {
        label: "Ihr Teamtyp entscheidet, welches Tool passt",
        anchor: "#which-tool",
      },
      {
        label: "Fünf Fehler führen meist zur falschen Tool-Wahl",
        anchor: "#common-mistakes",
      },
      {
        label: "Sechs Schritte führen zu einer begründeten Wahl",
        anchor: "#how-to-choose",
      },
      {
        label: "Häufig gestellte Fragen",
        anchor: "#faq",
      },
      {
        label: "Weiterführende Artikel",
        anchor: "#related-reading",
      },
      {
        label: "Quellen",
        anchor: "#sources",
      },
    ],
    quickFacts: [
      "Braintrust: kostenloser Starter-Tarif; Pro kostet 249 US-$ pro Monat",
      "PromptHub: kostenloser Tarif; Pro 12 US-$ pro Monat; Team 20 US-$ pro Nutzer und Monat",
      "Promptfoo: kostenlose Community-Edition unter MIT-Lizenz, Enterprise-Tarife auf Anfrage; OpenAI kündigte die Übernahme am 9. März 2026 an",
      "Vellum: Die Website bewirbt jetzt einen persönlichen KI-Assistenten; einen öffentlichen Preis für die Prompt-Plattform haben wir nicht gefunden",
      "PromptQuorum (unser eigenes Produkt): kostenlose Beta zum Vergleich eines Prompts über 25+ KI-Dienste",
    ],
    sections: {
      keyTakeaways: {
        id: "key-takeaways",
        isTldr: true,
        items: [
          "Wählen Sie Braintrust, wenn Sie Experimente, Scorer und Produktions-Logs gehostet an einem Ort wollen.",
          "Wählen Sie PromptHub, wenn auch Nicht-Entwickler eine gemeinsame, versionierte Prompt-Bibliothek brauchen.",
          "Wählen Sie Promptfoo, wenn Entwickler Prompt-Tests in Git und CI ohne Abo wollen.",
          "Klären Sie vor einem neuen Projekt mit Vellum den Stand der Prompt-Plattform: Das Unternehmen hat 2026 seinen öffentlichen Fokus geändert.",
          "Viele Teams können mit einem Tool beginnen und erst bei einer klaren Lücke ein zweites ergänzen.",
        ],
      },
      whatIs: {
        id: "what-is",
        title: "Jedes der vier Tools löst ein anderes Problem",
        content: [
          "**Braintrust, PromptHub, Vellum und Promptfoo überschneiden sich, haben aber unterschiedliche Ausgangspunkte.** Braintrust misst die Ausgabequalität, PromptHub speichert und versioniert Prompts, die Entwicklerplattform von Vellum baut und deployt Prompt-Workflows, und Promptfoo testet automatisiert.",
          "Einen breiteren Überblick bieten [Best Prompt Engineering Tools](/de/prompt-engineering/best-prompt-engineering-tools-2026) und [Tools zur Prompt-Optimierung für Teams](/de/prompt-engineering/best-prompt-optimization-tools-for-teams).",
        ],
        snippets: [
          {
            type: "in-one-sentence",
            text: "Braintrust misst, PromptHub versioniert, Promptfoo testet in CI, und Vellum hat seinen öffentlichen Fokus auf einen persönlichen Assistenten verlegt.",
          },
          {
            type: "in-plain-terms",
            text: "Promptfoo sind die automatischen Tests, PromptHub das gemeinsame Archiv für Prompts und Braintrust das Qualitäts-Dashboard.",
          },
        ],
      },
      evaluationCriteria: {
        id: "evaluation-criteria",
        title: "Der Vergleich nutzt fünf Kriterien aus der Anbieterdokumentation",
        content: [
          "**Wir vergleichen Zusammenarbeit, Experimente, Evaluierung, CI/CD-Integration und öffentliche Preise anhand der Seiten der Anbieter.** Eigene Praxistests haben wir nicht durchgeführt.",
        ],
        columns: [
          "Kriterium",
          "Worauf achten",
        ],
        rows: [
          {
            Kriterium: "Zusammenarbeit",
            "Worauf achten": "Gemeinsamer Workspace, Rollen, Prüfung von Änderungen",
          },
          {
            Kriterium: "Experimente",
            "Worauf achten": "Prompt-Varianten nebeneinander oder im Live-Traffic",
          },
          {
            Kriterium: "Evaluierung",
            "Worauf achten": "Automatische Scorer, LLM als Bewerter, eigener Code",
          },
          {
            Kriterium: "CI/CD",
            "Worauf achten": "Kommandozeile, API, Prüfungen bei Pull Requests",
          },
          {
            Kriterium: "Preise",
            "Worauf achten": "Veröffentlichte Tarife und Nutzungsgrenzen",
          },
        ],
      },
      braintrust: {
        id: "braintrust",
        title: "Braintrust verbindet Evaluierung und Produktions-Logs",
        content: [
          "**Braintrust ist eine gehostete Plattform, um Evaluierungen auszuführen, Produktions-Traces zu protokollieren und Experimente zu vergleichen.** Der kostenlose Starter-Tarif enthält 1 GB verarbeitete Daten, 10.000 Scores pro Monat, 14 Tage Datenspeicherung und unbegrenzt viele Nutzer. Pro kostet 249 US-$ pro Monat und enthält 5 GB, 50.000 Scores und 30 Tage Speicherung; Mehrverbrauch wird extra berechnet ([Preise](https://www.braintrust.dev/pricing)).",
          "Scorer können fertig sein (Autoevals), ein LLM als Bewerter nutzen oder aus eigenem Code bestehen. Prompts werden versioniert und lassen sich Umgebungen zuordnen. Mehr zu den Kennzahlen: [Metriken zur Prompt-Evaluierung](/de/prompt-engineering/prompt-evaluation-metrics).",
        ],
        items: [
          "Loop, ein integrierter Assistent, der aus Produktions-Traces Datensätze und Scorer erstellt",
          "[Gehosteter MCP-Server](https://docs.braintrust.dev/integrations/developer-tools/mcp) für Werkzeuge wie Claude Code und Cursor",
          "GitHub Action `braintrustdata/eval-action` für Evaluierungen in CI",
          "Rollenbasierter Zugriff: einfache Rollen in Pro, eigene Rollen in Enterprise; nicht im Starter-Tarif",
          "SOC 2 Type II, [laut Braintrust](https://www.braintrust.dev/docs/security)",
        ],
        callouts: [
          {
            type: "tip",
            label: "Nutzungsgrenzen prüfen",
            text: "Die Monatsgebühr ist nicht die ganze Rechnung. Schätzen Sie vor der Tarifwahl, wie viele Trace-Daten und Scores anfallen.",
          },
        ],
      },
      prompthub: {
        id: "prompthub",
        title: "PromptHub versioniert Prompts mit Branches und Merge Requests",
        content: [
          "**PromptHub ist eine Web-Plattform zum Speichern, Versionieren und Teilen von Prompts.** Sie bietet Git-ähnliche Versionierung mit Branches, Merge Requests und eine REST-API, sodass auch Nicht-Entwickler Prompts im Browser bearbeiten können.",
          "Der Free-Tarif erlaubt nur öffentliche Prompts und 2.000 Anfragen pro Monat. Pro (12 US-$ pro Monat, ein Nutzer) bringt private Prompts und 10.000 Anfragen. Team (20 US-$ pro Nutzer und Monat) enthält 50.000 Anfragen sowie Evaluierungen und Pipelines, die bei jedem Commit oder Merge prüfen. Jährliche Zahlung ist günstiger, Enterprise gibt es auf Anfrage ([Preise](https://www.prompthub.us/pricing)).",
        ],
      },
      vellum: {
        id: "vellum",
        title: "Vellum hat seinen öffentlichen Fokus auf einen Assistenten verlegt",
        content: [
          "**Vellum war als Plattform zum Bauen, Evaluieren und Deployen von Prompts bekannt, hat aber im Mai 2026 [einen persönlichen KI-Assistenten vorgestellt](https://www.vellum.ai/blog/introducing-vellum) – diesen bewirbt vellum.ai jetzt.** Vellum hat außerdem [die Einstellung seiner gehosteten Assistenten-Plattform angekündigt](https://www.vellum.ai/vellum-assistant-platform-shutdown): Cloud-Assistenten werden ab dem 7. November 2026 abgeschaltet, Downloads enden am 13. Dezember 2026.",
          "Die [Entwicklerdokumentation](https://docs.vellum.ai) zu Prompts, Workflows, Evaluierungen und Deployments ist weiterhin online, und die Abschaltmitteilung erwähnt diese Plattform nicht. Einen öffentlichen Preis oder eine Aussage zu ihrer Zukunft haben wir nicht gefunden. Lassen Sie sich diese schriftlich bestätigen, bevor Sie darauf aufbauen.",
          "Für A/B-Tests beschreibt die Vellum-Dokumentation [Release-Tags je Variante](https://docs.vellum.ai/product/deployments/managing-releases), wobei Ihre eigene Anwendung den Traffic aufteilt.",
        ],
      },
      promptfoo: {
        id: "promptfoo",
        title: "Promptfoo führt Open-Source-Prompt-Tests in CI/CD aus",
        content: [
          "**Promptfoo ist ein Open-Source-Kommandozeilenwerkzeug, das Prompt-Testfälle gegen ein oder mehrere Modelle ausführt.** Sie definieren Tests in YAML, versionieren sie in Git und führen sie mit der [Promptfoo GitHub Action](https://www.promptfoo.dev/docs/integrations/github-action/) bei Pull Requests aus.",
          "Die Community-Edition ist unter der MIT-Lizenz kostenlos und enthält bis zu 10.000 Red-Teaming-Anfragen (Probes) pro Monat. Enterprise- und On-Premise-Tarife haben individuelle Preise und ergänzen Team-Freigabe, SSO und Support ([Preise](https://www.promptfoo.dev/pricing/)). OpenAI [kündigte am 9. März 2026 die Übernahme an](https://openai.com/index/openai-to-acquire-promptfoo/) und erklärte, das Projekt bleibe Open Source. Die API-Aufrufe zahlen Sie weiterhin an die Modellanbieter.",
        ],
        codeBlock: "prompts:\n  - \"Fasse in 3 Punkten zusammen: {{text}}\"\nproviders:\n  - openai:gpt-5.6\n  - anthropic:claude-opus-4-7\ntests:\n  - vars:\n      text: \"Langes Dokument...\"\n    assert:\n      - type: llm-rubric\n        value: \"Genau 3 Aufzählungspunkte\"",
        codeLanguage: "yaml",
        callouts: [
          {
            type: "tip",
            label: "Kosten pro Testlauf prüfen",
            text: "Jeder Testfall ruft ein Modell auf. Multiplizieren Sie Testfälle mit Anbietern, bevor die Suite bei jedem Pull Request läuft.",
          },
        ],
      },
      promptquorum: {
        id: "promptquorum",
        title: "PromptQuorum vergleicht Modelle, bevor Sie ein Tool wählen",
        content: [
          "**[PromptQuorum](/de/features), unser eigenes Produkt, sendet einen Prompt an 25+ KI-Dienste, damit Sie die Antworten vergleichen, bevor Sie Tests rund um ein Modell bauen.** Während der Beta ist es kostenlos.",
          "Es ist für Einzelnutzer gebaut: ohne gemeinsamen Team-Workspace und ohne CI/CD-Integration. Es ersetzt daher keines der vier Tools.",
        ],
        items: [
          "25+ KI-Dienste, teils automatisch angesteuert, teils per Kopieren und Einfügen",
          "Lokale Modelle über Werkzeuge wie Ollama und LM Studio",
          "9 integrierte Prompt-Frameworks",
          "Antworten nebeneinander mit Konsensanalyse",
        ],
      },
      comparisonTable: {
        id: "comparison-table",
        title: "Braintrust, PromptHub, Vellum und Promptfoo im direkten Vergleich",
        content: [
          "**Kein Tool führt bei allen fünf Kriterien.** Die Preise sind die veröffentlichten US-Dollar-Preise der Anbieter.",
        ],
        columns: [
          "Tool",
          "Hauptzweck",
          "Zusammenarbeit",
          "CI/CD",
          "Preis",
          "Geeignet für",
        ],
        rows: [
          {
            Tool: "[Braintrust](https://www.braintrust.dev)",
            Hauptzweck: "Evaluierung, Logging",
            Zusammenarbeit: "Gemeinsame Projekte",
            "CI/CD": "GitHub Action",
            Preis: "Gratis / 249 $ mtl.",
            "Geeignet für": "Qualität messen",
          },
          {
            Tool: "[PromptHub](https://www.prompthub.us)",
            Hauptzweck: "Prompt-Versionierung",
            Zusammenarbeit: "Branches, Merges",
            "CI/CD": "Pipelines (Team)",
            Preis: "Gratis / 12 $ / 20 $",
            "Geeignet für": "Prompt-Bibliothek",
          },
          {
            Tool: "[Vellum](https://docs.vellum.ai)",
            Hauptzweck: "Prompt-Workflows",
            Zusammenarbeit: "Geteilter Workspace",
            "CI/CD": "API, SDKs",
            Preis: "Nicht veröffentlicht",
            "Geeignet für": "Erst Stand klären",
          },
          {
            Tool: "[Promptfoo](https://www.promptfoo.dev)",
            Hauptzweck: "Prompt-Tests",
            Zusammenarbeit: "Über Git",
            "CI/CD": "GitHub Action",
            Preis: "Gratis / Anfrage",
            "Geeignet für": "Entwicklerteams",
          },
          {
            Tool: "[PromptQuorum](https://www.promptquorum.com)",
            Hauptzweck: "Modellvergleich",
            Zusammenarbeit: "Einzelnutzer",
            "CI/CD": "Keine",
            Preis: "Gratis-Beta",
            "Geeignet für": "Modellwahl",
          },
        ],
      },
      whichTool: {
        id: "which-tool",
        title: "Ihr Teamtyp entscheidet, welches Tool passt",
        content: [
          "**Wählen Sie nach Ihrem größten Engpass und nach den Menschen, die damit arbeiten.**",
          "Zu Verantwortlichkeiten und Reviews: [Prompt Engineering für kleine Teams](/de/prompt-engineering/prompt-engineering-setup-small-teams).",
        ],
        numberedItems: [
          {
            title: "Entwicklerteams, die Qualität messen müssen: Braintrust",
            whyItMatters: "Experimente, Scorer und Produktions-Logs liegen an einem Ort.",
          },
          {
            title: "Content- oder Produktteams, die Prompts bearbeiten: PromptHub",
            whyItMatters: "Bearbeitung im Browser mit Versionsverlauf.",
          },
          {
            title: "Entwickler- und Plattformteams gegen Regressionen: Promptfoo",
            whyItMatters: "Tests liegen in Git und laufen bei Pull Requests.",
          },
          {
            title: "Bestehende Vellum-Kunden: Roadmap bestätigen lassen",
            whyItMatters: "Fragen Sie nach Support und Export und sichern Sie Prompts und Testdaten.",
          },
          {
            title: "Einzelpersonen bei der Modellwahl: PromptQuorum",
            whyItMatters: "Zuerst Antworten mehrerer Modelle vergleichen.",
          },
        ],
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Fünf Fehler führen meist zur falschen Tool-Wahl",
        mistakes: [
          {
            mistake: "Mehrere Tools auf einmal kaufen",
            problem: "Sie zahlen für überlappende Funktionen, und niemand weiß, welches Ergebnis zählt.",
            fix: "Mit einem Tool beginnen und ein zweites ergänzen, wenn Sie die Lücke benennen können.",
          },
          {
            mistake: "Kostenlose Tarife überspringen",
            problem: "Sie zahlen, bevor Sie Ihre Nutzung kennen.",
            fix: "Eigene Prompts zuerst mit Promptfoo oder einem Gratis-Tarif testen.",
          },
          {
            mistake: "Nach Namen statt nach Workflow wählen",
            problem: "Die vorgesehenen Nutzer können oder wollen das Tool nicht verwenden.",
            fix: "Zuerst klären, wer Prompts und wer Tests schreibt.",
          },
          {
            mistake: "Kein Evaluierungsdatensatz",
            problem: "Kein Tool kann sagen, ob eine Änderung geholfen hat.",
            fix: "20–50 echte Eingaben mit erwarteten Ergebnissen sammeln.",
          },
          {
            mistake: "Den Stand des Anbieters nicht prüfen",
            problem: "Produkte werden übernommen oder ändern die Richtung.",
            fix: "Aktuelle Ankündigungen lesen und den Export Ihrer Prompts sicherstellen.",
          },
        ],
      },
      howToChoose: {
        id: "how-to-choose",
        title: "Sechs Schritte führen zu einer begründeten Wahl",
        numberedItems: [
          "Benennen Sie den größten Engpass: Qualität, Versionierung oder Regressionen.",
          "Klären Sie, wer das Tool nutzt: Entwickler, Nicht-Entwickler oder beide.",
          "Bauen Sie einen Testdatensatz mit 20–50 Eingaben und erwarteten Ergebnissen.",
          "Probieren Sie den Gratis-Tarif oder die freie Edition mit eigenen Prompts aus.",
          "Schätzen Sie die Monatskosten aus Nutzern, Anfragen, Daten und Modell-API-Aufrufen.",
          "Prüfen Sie vor der Entscheidung Datenverarbeitung, Export und aktuellen Stand des Anbieters.",
        ],
        callouts: [
          {
            type: "tip",
            label: "Beispielbudget für fünf Personen",
            text: "PromptHub Team kostet für fünf Nutzer 100 US-$ pro Monat. Mit Braintrust Pro sind es 349 US-$ Plattformgebühren pro Monat, ohne Mehrverbrauch und Modell-API-Kosten.",
          },
        ],
      },
      faqSection: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Was ist der Hauptunterschied zwischen Braintrust und PromptHub?",
            a: "Braintrust dreht sich um das Messen der Ausgabequalität mit Experimenten, Scorern und Logs. PromptHub dreht sich um das Speichern und Versionieren von Prompts. Im Team-Tarif bietet PromptHub auch Evaluierungen, Ausgangspunkt bleibt aber die Prompt-Bibliothek.",
          },
          {
            q: "Ist Promptfoo wirklich kostenlos?",
            a: "Die Community-Edition ist kostenlos und MIT-lizenziert. Promptfoo verkauft außerdem Enterprise- und On-Premise-Tarife, und die API-Aufrufe Ihrer Tests zahlen Sie an die Modellanbieter.",
          },
          {
            q: "Ist Vellum noch eine Plattform für Prompt-Management?",
            a: "Die Entwicklerdokumentation ist weiterhin online, aber vellum.ai bewirbt jetzt einen persönlichen KI-Assistenten, und wir haben keinen öffentlichen Preis für die Prompt-Plattform gefunden. Klären Sie den Stand vor einem neuen Projekt mit Vellum.",
          },
          {
            q: "Welche Tools gibt es für Prompt-Versionierung?",
            a: "PromptHub bietet Git-ähnliche Versionierung mit Branches und Merge Requests. Braintrust versioniert Prompts und ordnet sie Umgebungen zu. Vellum dokumentiert Release-Tags für Deployments. Bei Promptfoo versionieren Sie die Prompt-Dateien in Git.",
          },
          {
            q: "Welche Tools unterstützen die Freigabe von Prompt-Änderungen?",
            a: "PromptHub bietet Merge Requests und kann bei jedem Merge Prüfungen ausführen. Mit Promptfoo nutzen Sie Pull-Request-Reviews Ihrer Git-Plattform. Wenn Sie eine formale Freigabe brauchen, prüfen Sie die jeweilige Dokumentation.",
          },
          {
            q: "Wie führe ich Promptfoo in GitHub Actions aus?",
            a: "Legen Sie die Promptfoo-Konfiguration ins Repository und fügen Sie den Schritt promptfoo/promptfoo-action zu einem Workflow hinzu. Er führt die Evaluierung bei Pull Requests aus und postet die Ergebnisse als Kommentar.",
          },
          {
            q: "Gibt es Alternativen zu diesen vier Tools?",
            a: "Ja. Arize Phoenix bietet selbst hostbares Tracing und Evaluierung unter der Elastic License 2.0. Confident AI hat einen kostenlosen Tarif und einen Starter-Tarif für 200 US-$ pro Monat. Galileo, ein weiterer Evaluierungsanbieter, wurde im Mai 2026 [von Cisco übernommen](https://www.cisco.com/site/us/en/about/corporate-development/acquisitions/galileo/index.html).",
          },
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[GPT, Claude oder Gemini? Das richtige Modell wählen](/de/prompt-engineering/gpt-claude-or-gemini-how-to-pick-the-right-model) — erst das Modell, dann das Evaluierungstool",
          "[Tools zur Prompt-Optimierung für Teams](/de/prompt-engineering/best-prompt-optimization-tools-for-teams) — weitere Werkzeuge für Teams",
          "[Prompt-Qualität bewerten](/de/prompt-engineering/how-to-evaluate-prompt-quality) — Methoden zum Messen von Ausgaben",
          "[Prompt Chaining](/de/prompt-engineering/prompt-chaining) — mehrstufige Abläufe, die von Tests profitieren",
          "[Manuelle vs. automatisierte Prompt-Optimierung](/de/prompt-engineering/manual-vs-automated-prompt-optimization) — wann man von Hand optimiert",
          "[Metriken zur Prompt-Evaluierung](/de/prompt-engineering/prompt-evaluation-metrics) — Genauigkeit, Relevanz und Latenz",
        ],
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Braintrust Pricing](https://www.braintrust.dev/pricing) — Tarife, Preise und Nutzungsgrenzen",
          "[Braintrust Security](https://www.braintrust.dev/docs/security) — Angaben zur Sicherheit",
          "[Braintrust MCP](https://docs.braintrust.dev/integrations/developer-tools/mcp) — MCP-Integration",
          "[PromptHub Pricing](https://www.prompthub.us/pricing) — Tarife und Funktionen",
          "[PromptHub](https://www.prompthub.us/) — Git-ähnliche Versionierung, Pipelines, API",
          "[Introducing Vellum (Vellum blog)](https://www.vellum.ai/blog/introducing-vellum) — Vorstellung des persönlichen Assistenten",
          "[Vellum Personal Assistant Platform Shutdown](https://www.vellum.ai/vellum-assistant-platform-shutdown) — Termine zur Abschaltung der gehosteten Assistenten-Plattform",
          "[Vellum Docs](https://docs.vellum.ai) — Entwicklerdokumentation",
          "[Vellum Docs: Managing Releases](https://docs.vellum.ai/product/deployments/managing-releases) — A/B-Tests mit Release-Tags",
          "[Promptfoo Pricing](https://www.promptfoo.dev/pricing/) — Tarife und Grenzen",
          "[Promptfoo on GitHub](https://github.com/promptfoo/promptfoo) — Quellcode und MIT-Lizenz",
          "[OpenAI to acquire Promptfoo](https://openai.com/index/openai-to-acquire-promptfoo/) — Ankündigung der Übernahme",
          "[PromptQuorum Features](https://www.promptquorum.com/features) — Produktfunktionen",
          "[Arize Phoenix on GitHub](https://github.com/Arize-ai/phoenix) — Lizenz",
          "[Confident AI Pricing](https://www.confident-ai.com/pricing) — Tarife und Preise",
          "[Cisco: Galileo acquisition](https://www.cisco.com/site/us/en/about/corporate-development/acquisitions/galileo/index.html) — Abschluss der Galileo-Übernahme",
        ],
      },
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Braintrust vs PromptHub vs Vellum vs Promptfoo (2026)",
      description: "Braintrust, PromptHub, Vellum und Promptfoo im Vergleich: Evaluierung, Prompt-Versionierung, CI/CD und Preise. Vellum bewirbt jetzt einen Assistenten.",
      datePublished: "2026-04-10",
      dateModified: "2026-12-11",
      author: authorPerson(),
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com",
      },
      url: "https://www.promptquorum.com/de/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo",
      inLanguage: "de",
      about: [
        {
          "@type": "Thing",
          name: "Prompt-Management",
        },
        {
          "@type": "Thing",
          name: "LLM-Evaluierung",
        },
        {
          "@type": "SoftwareApplication",
          name: "Braintrust",
        },
        {
          "@type": "SoftwareApplication",
          name: "PromptHub",
        },
        {
          "@type": "SoftwareApplication",
          name: "Vellum",
        },
        {
          "@type": "SoftwareApplication",
          name: "Promptfoo",
        },
      ],
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: [
          ".article-intro",
          ".key-takeaways",
        ],
      },
    },
    itemListSchema: {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Prompt-Management-Tools im Vergleich",
      numberOfItems: 5,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Braintrust",
          description: "Evaluierung, Logging / Gratis / 249 $ mtl. / Qualität messen",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "PromptHub",
          description: "Prompt-Versionierung / Gratis / 12 $ / 20 $ / Prompt-Bibliothek",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Vellum",
          description: "Prompt-Workflows / Nicht veröffentlicht / Erst Stand klären",
        },
        {
          "@type": "ListItem",
          position: 4,
          name: "Promptfoo",
          description: "Prompt-Tests / Gratis / Anfrage / Entwicklerteams",
        },
        {
          "@type": "ListItem",
          position: 5,
          name: "PromptQuorum",
          description: "Modellvergleich / Gratis-Beta / Modellwahl",
        },
      ],
      inLanguage: "de",
      url: "https://www.promptquorum.com/de/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo",
    },
  },
  es: {
    theme: "Tools & Platforms",
    designSkin: "hub",
    heroImage: "/images/braintrust-vs-prompthub-vs-vellum-overview-hero-es.webp",
    title: "Braintrust vs PromptHub vs Vellum vs Promptfoo (2026)",
    seoTitle: "Braintrust vs PromptHub vs Vellum vs Promptfoo (2026)",
    intro: "**Braintrust es una plataforma alojada de evaluación y registro, PromptHub es una biblioteca de prompts con versionado al estilo Git y Promptfoo es una herramienta de código abierto para pruebas en CI/CD. Vellum ahora promociona un asistente personal de IA, así que confirme con el proveedor antes de elegir su plataforma de prompts para un proyecto nuevo.** Esta comparación se basa en la documentación y las páginas de precios de los proveedores, no en pruebas propias.",
    metaDescription: "Braintrust, PromptHub, Vellum y Promptfoo comparados: evaluación, versionado de prompts, CI/CD y precios. Vellum ahora promociona un asistente personal.",
    ogTitle: "Braintrust, PromptHub, Vellum y Promptfoo: qué cambió en 2026",
    ogDescription: "Promptfoo ya forma parte de OpenAI, Vellum cambió de enfoque y PromptHub evalúa en su plan Team. Con precios y tabla comparativa.",
    twitterTitle: "Braintrust, PromptHub, Vellum y Promptfoo: qué cambió en 2026",
    twitterDescription: "Promptfoo ya forma parte de OpenAI, Vellum cambió de enfoque y PromptHub evalúa en su plan Team. Con precios y tabla comparativa.",
    publishDate: "2026-04-10",
    dateModified: "2026-12-11",
    readTime: "9 min de lectura",
    educationalLevel: "Intermediate",
    audience: "Ingenieros de prompts y engineering managers que eligen un stack de gestión de prompts",
    primaryTerm: "Braintrust vs PromptHub vs Vellum vs Promptfoo",
    aboutTopics: [
      "Gestión de prompts",
      "Evaluación de LLM",
      "Versionado de prompts",
    ],
    freshness_tier: "semi_annual",
    next_refresh_due: "2027-06-11",
    toc: [
      {
        label: "Cada una de las cuatro herramientas resuelve un problema distinto",
        anchor: "#what-is",
      },
      {
        label: "La comparación usa cinco criterios de la documentación de los proveedores",
        anchor: "#evaluation-criteria",
      },
      {
        label: "Braintrust combina evaluación y registros de producción",
        anchor: "#braintrust",
      },
      {
        label: "PromptHub versiona prompts con ramas y merge requests",
        anchor: "#prompthub",
      },
      {
        label: "Vellum ha trasladado su enfoque público a un asistente personal",
        anchor: "#vellum",
      },
      {
        label: "Promptfoo ejecuta pruebas de prompts de código abierto en CI/CD",
        anchor: "#promptfoo",
      },
      {
        label: "PromptQuorum compara modelos antes de elegir herramienta",
        anchor: "#promptquorum",
      },
      {
        label: "Braintrust, PromptHub, Vellum y Promptfoo frente a frente",
        anchor: "#comparison-table",
      },
      {
        label: "El tipo de equipo decide qué herramienta encaja",
        anchor: "#which-tool",
      },
      {
        label: "Cinco errores explican la mayoría de las malas elecciones",
        anchor: "#common-mistakes",
      },
      {
        label: "Seis pasos llevan a una elección justificada",
        anchor: "#how-to-choose",
      },
      {
        label: "Preguntas frecuentes",
        anchor: "#faq",
      },
      {
        label: "Lecturas relacionadas",
        anchor: "#related-reading",
      },
      {
        label: "Fuentes",
        anchor: "#sources",
      },
    ],
    quickFacts: [
      "Braintrust: plan Starter gratuito; Pro cuesta 249 US$ al mes",
      "PromptHub: plan gratuito; Pro 12 US$ al mes; Team 20 US$ por usuario al mes",
      "Promptfoo: edición Community gratuita con licencia MIT y planes Enterprise a medida; OpenAI anunció su adquisición el 9 de marzo de 2026",
      "Vellum: su sitio web ahora promociona un asistente personal de IA; no encontramos un precio público de la plataforma de prompts",
      "PromptQuorum (producto nuestro): beta gratuita para comparar un prompt en más de 25 servicios de IA",
    ],
    sections: {
      keyTakeaways: {
        id: "key-takeaways",
        isTldr: true,
        items: [
          "Elija Braintrust si quiere experimentos, puntuadores y registros de producción alojados en un solo lugar.",
          "Elija PromptHub si personas sin perfil técnico necesitan una biblioteca de prompts compartida y versionada.",
          "Elija Promptfoo si los desarrolladores quieren pruebas de prompts en Git y CI sin suscripción.",
          "Antes de elegir Vellum para un proyecto nuevo, confirme la situación de su plataforma de prompts: la empresa cambió su enfoque público en 2026.",
          "Muchos equipos pueden empezar con una herramienta y añadir otra solo cuando aparezca una carencia clara.",
        ],
      },
      whatIs: {
        id: "what-is",
        title: "Cada una de las cuatro herramientas resuelve un problema distinto",
        content: [
          "**Braintrust, PromptHub, Vellum y Promptfoo se solapan, pero parten de tareas diferentes.** Braintrust parte de medir la calidad de las respuestas, PromptHub de guardar y versionar prompts, la plataforma de desarrollo de Vellum de construir y desplegar flujos de prompts, y Promptfoo de las pruebas automatizadas.",
          "Para una visión más amplia, vea [Mejores herramientas de prompt engineering](/es/prompt-engineering/best-prompt-engineering-tools-2026) y [Herramientas de optimización de prompts para equipos](/es/prompt-engineering/best-prompt-optimization-tools-for-teams).",
        ],
        snippets: [
          {
            type: "in-one-sentence",
            text: "Braintrust mide, PromptHub versiona, Promptfoo prueba en CI y Vellum ha trasladado su enfoque público a un asistente personal.",
          },
          {
            type: "in-plain-terms",
            text: "Promptfoo son las pruebas automáticas, PromptHub el repositorio compartido de prompts y Braintrust el panel de calidad.",
          },
        ],
      },
      evaluationCriteria: {
        id: "evaluation-criteria",
        title: "La comparación usa cinco criterios de la documentación de los proveedores",
        content: [
          "**Comparamos colaboración, experimentación, evaluación, integración CI/CD y precios públicos a partir de las páginas de cada proveedor.** No hicimos pruebas prácticas.",
        ],
        columns: [
          "Criterio",
          "Qué revisar",
        ],
        rows: [
          {
            Criterio: "Colaboración",
            "Qué revisar": "Espacio compartido, roles, revisión de cambios",
          },
          {
            Criterio: "Experimentación",
            "Qué revisar": "Variantes en paralelo o con tráfico real",
          },
          {
            Criterio: "Evaluación",
            "Qué revisar": "Puntuadores, LLM como juez, código propio",
          },
          {
            Criterio: "CI/CD",
            "Qué revisar": "Línea de comandos, API, controles en pull requests",
          },
          {
            Criterio: "Precios",
            "Qué revisar": "Planes publicados y límites de uso",
          },
        ],
      },
      braintrust: {
        id: "braintrust",
        title: "Braintrust combina evaluación y registros de producción",
        content: [
          "**Braintrust es una plataforma alojada para ejecutar evaluaciones, registrar trazas de producción y comparar experimentos.** El plan Starter gratuito incluye 1 GB de datos procesados, 10.000 puntuaciones al mes, 14 días de retención y usuarios ilimitados. Pro cuesta 249 US$ al mes e incluye 5 GB, 50.000 puntuaciones y 30 días de retención; el exceso se cobra aparte ([precios](https://www.braintrust.dev/pricing)).",
          "Los puntuadores pueden ser prediseñados (Autoevals), un LLM como juez o código propio. Los prompts se versionan y pueden asignarse a entornos. Sobre las métricas, vea [Métricas de evaluación de prompts](/es/prompt-engineering/prompt-evaluation-metrics).",
        ],
        items: [
          "Loop, un asistente integrado que crea conjuntos de datos y puntuadores a partir de trazas de producción",
          "[Servidor MCP alojado](https://docs.braintrust.dev/integrations/developer-tools/mcp) para herramientas como Claude Code y Cursor",
          "GitHub Action `braintrustdata/eval-action` para evaluar en CI",
          "Acceso por roles: roles básicos en Pro y personalizados en Enterprise; no disponible en Starter",
          "SOC 2 Type II, [según Braintrust](https://www.braintrust.dev/docs/security)",
        ],
        callouts: [
          {
            type: "tip",
            label: "Revise los límites de uso",
            text: "La cuota mensual no es toda la factura. Calcule cuántos datos y puntuaciones generará antes de elegir plan.",
          },
        ],
      },
      prompthub: {
        id: "prompthub",
        title: "PromptHub versiona prompts con ramas y merge requests",
        content: [
          "**PromptHub es una plataforma web para guardar, versionar y compartir prompts.** Ofrece versionado al estilo Git con ramas, merge requests y una API REST, de modo que personas no técnicas pueden editar prompts en el navegador.",
          "El plan Free solo permite prompts públicos y 2.000 solicitudes al mes. Pro (12 US$ al mes, un usuario) añade prompts privados y 10.000 solicitudes. Team (20 US$ por usuario al mes) incluye 50.000 solicitudes, evaluaciones y pipelines que revisan cada commit o merge. El pago anual es más barato y Enterprise tiene precio a medida ([precios](https://www.prompthub.us/pricing)).",
        ],
      },
      vellum: {
        id: "vellum",
        title: "Vellum ha trasladado su enfoque público a un asistente personal",
        content: [
          "**Vellum era conocida como plataforma para crear, evaluar y desplegar prompts, pero en mayo de 2026 [presentó un asistente personal de IA](https://www.vellum.ai/blog/introducing-vellum), que es lo que vellum.ai promociona ahora.** Vellum también [anunció el cierre de su plataforma de asistentes alojados](https://www.vellum.ai/vellum-assistant-platform-shutdown): los asistentes en la nube se apagan a partir del 7 de noviembre de 2026 y las descargas se cierran el 13 de diciembre de 2026.",
          "La [documentación para desarrolladores](https://docs.vellum.ai) sobre prompts, flujos, evaluaciones y despliegues sigue en línea, y el aviso de cierre no menciona esa plataforma. No encontramos un precio público ni una declaración sobre su futuro. Pida confirmación por escrito antes de construir sobre ella.",
          "Para pruebas A/B, la documentación de Vellum describe [etiquetas de versión por variante](https://docs.vellum.ai/product/deployments/managing-releases), y su propia aplicación reparte el tráfico entre ellas.",
        ],
      },
      promptfoo: {
        id: "promptfoo",
        title: "Promptfoo ejecuta pruebas de prompts de código abierto en CI/CD",
        content: [
          "**Promptfoo es una herramienta de línea de comandos de código abierto que ejecuta casos de prueba de prompts contra uno o varios modelos.** Las pruebas se definen en YAML, se guardan en Git y se ejecutan en los pull requests con la [GitHub Action de Promptfoo](https://www.promptfoo.dev/docs/integrations/github-action/).",
          "La edición Community es gratuita con licencia MIT e incluye hasta 10.000 sondas de red teaming al mes. Los planes Enterprise y On-Premise tienen precio a medida y añaden uso en equipo, SSO y soporte ([precios](https://www.promptfoo.dev/pricing/)). OpenAI [anunció la adquisición](https://openai.com/index/openai-to-acquire-promptfoo/) el 9 de marzo de 2026 y dijo que el proyecto sigue siendo de código abierto. Las llamadas a las API de los modelos se pagan aparte.",
        ],
        codeBlock: "prompts:\n  - \"Resume en 3 puntos: {{text}}\"\nproviders:\n  - openai:gpt-5.6\n  - anthropic:claude-opus-4-7\ntests:\n  - vars:\n      text: \"Documento largo...\"\n    assert:\n      - type: llm-rubric\n        value: \"Exactamente 3 viñetas\"",
        codeLanguage: "yaml",
        callouts: [
          {
            type: "tip",
            label: "Revise el coste por ejecución",
            text: "Cada caso de prueba llama a un modelo. Multiplique casos por proveedores antes de ejecutar la suite en cada pull request.",
          },
        ],
      },
      promptquorum: {
        id: "promptquorum",
        title: "PromptQuorum compara modelos antes de elegir herramienta",
        content: [
          "**[PromptQuorum](/es/features), nuestro propio producto, envía un prompt a más de 25 servicios de IA para comparar respuestas antes de crear pruebas en torno a un modelo.** Es gratuito durante la beta.",
          "Está pensado para usuarios individuales: no tiene espacio de equipo compartido ni integración CI/CD, así que no sustituye a ninguna de las cuatro herramientas.",
        ],
        items: [
          "Más de 25 servicios de IA, unos automáticos y otros con copiar y pegar",
          "Modelos locales mediante herramientas como Ollama y LM Studio",
          "9 marcos de prompts integrados",
          "Respuestas en paralelo con análisis de consenso",
        ],
      },
      comparisonTable: {
        id: "comparison-table",
        title: "Braintrust, PromptHub, Vellum y Promptfoo frente a frente",
        content: [
          "**Ninguna herramienta lidera en los cinco criterios.** Los precios son los publicados en dólares estadounidenses.",
        ],
        columns: [
          "Herramienta",
          "Uso principal",
          "Colaboración",
          "CI/CD",
          "Precio",
          "Ideal para",
        ],
        rows: [
          {
            Herramienta: "[Braintrust](https://www.braintrust.dev)",
            "Uso principal": "Evaluación, registros",
            Colaboración: "Proyectos compartidos",
            "CI/CD": "GitHub Action",
            Precio: "Gratis / 249 US$ mes",
            "Ideal para": "Medir calidad",
          },
          {
            Herramienta: "[PromptHub](https://www.prompthub.us)",
            "Uso principal": "Versionado",
            Colaboración: "Ramas y merges",
            "CI/CD": "Pipelines (Team)",
            Precio: "Gratis / 12 / 20 US$",
            "Ideal para": "Biblioteca compartida",
          },
          {
            Herramienta: "[Vellum](https://docs.vellum.ai)",
            "Uso principal": "Flujos de prompts",
            Colaboración: "Espacio compartido",
            "CI/CD": "API y SDK",
            Precio: "No publicado",
            "Ideal para": "Confirmar estado",
          },
          {
            Herramienta: "[Promptfoo](https://www.promptfoo.dev)",
            "Uso principal": "Pruebas de prompts",
            Colaboración: "Mediante Git",
            "CI/CD": "GitHub Action",
            Precio: "Gratis / a medida",
            "Ideal para": "Desarrolladores",
          },
          {
            Herramienta: "[PromptQuorum](https://www.promptquorum.com)",
            "Uso principal": "Comparar modelos",
            Colaboración: "Un usuario",
            "CI/CD": "Ninguna",
            Precio: "Beta gratuita",
            "Ideal para": "Elegir modelo",
          },
        ],
      },
      whichTool: {
        id: "which-tool",
        title: "El tipo de equipo decide qué herramienta encaja",
        content: [
          "**Elija según su mayor cuello de botella y las personas que usarán la herramienta.**",
          "Sobre responsables y revisiones, vea [Prompt engineering en equipos pequeños](/es/prompt-engineering/prompt-engineering-setup-small-teams).",
        ],
        numberedItems: [
          {
            title: "Equipos de ingeniería que deben medir calidad: Braintrust",
            whyItMatters: "Experimentos, puntuadores y registros en un solo lugar.",
          },
          {
            title: "Equipos de contenido o producto que editan prompts: PromptHub",
            whyItMatters: "Edición en el navegador con historial de versiones.",
          },
          {
            title: "Equipos de desarrollo que evitan regresiones: Promptfoo",
            whyItMatters: "Las pruebas viven en Git y se ejecutan en los pull requests.",
          },
          {
            title: "Clientes actuales de Vellum: confirmen la hoja de ruta",
            whyItMatters: "Pregunten por soporte y exportación y guarden copia de prompts y pruebas.",
          },
          {
            title: "Personas que eligen modelo: PromptQuorum",
            whyItMatters: "Compare primero las respuestas de varios modelos.",
          },
        ],
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Cinco errores explican la mayoría de las malas elecciones",
        mistakes: [
          {
            mistake: "Comprar varias herramientas a la vez",
            problem: "Paga funciones repetidas y nadie sabe qué resultado vale.",
            fix: "Empiece con una y añada otra cuando pueda nombrar la carencia.",
          },
          {
            mistake: "Saltarse los planes gratuitos",
            problem: "Paga antes de conocer su consumo.",
            fix: "Pruebe sus prompts primero con Promptfoo o un plan gratuito.",
          },
          {
            mistake: "Elegir por nombre y no por flujo de trabajo",
            problem: "Quienes deben usarla no pueden o no quieren.",
            fix: "Decida primero quién escribe prompts y quién escribe pruebas.",
          },
          {
            mistake: "No tener un conjunto de evaluación",
            problem: "Ninguna herramienta puede decir si un cambio ayudó.",
            fix: "Reúna de 20 a 50 entradas reales con el resultado esperado.",
          },
          {
            mistake: "No revisar la situación del proveedor",
            problem: "Los productos se adquieren o cambian de rumbo.",
            fix: "Lea los anuncios recientes y asegúrese de poder exportar sus prompts.",
          },
        ],
      },
      howToChoose: {
        id: "how-to-choose",
        title: "Seis pasos llevan a una elección justificada",
        numberedItems: [
          "Identifique su principal cuello de botella: calidad, versionado o regresiones.",
          "Decida quién usará la herramienta: desarrolladores, perfiles no técnicos o ambos.",
          "Prepare de 20 a 50 entradas de prueba con resultados esperados.",
          "Pruebe el plan o la edición gratuita con sus propios prompts.",
          "Estime el coste mensual según usuarios, solicitudes, datos y llamadas a las API.",
          "Revise el tratamiento de datos, la exportación y la situación actual del proveedor.",
        ],
        callouts: [
          {
            type: "tip",
            label: "Presupuesto de ejemplo para cinco personas",
            text: "PromptHub Team cuesta 100 US$ al mes para cinco usuarios. Con Braintrust Pro, las cuotas suman 349 US$ al mes, sin contar excesos de uso ni llamadas a las API.",
          },
        ],
      },
      faqSection: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Cuál es la principal diferencia entre Braintrust y PromptHub?",
            a: "Braintrust se centra en medir la calidad con experimentos, puntuadores y registros. PromptHub se centra en guardar y versionar prompts. PromptHub también ofrece evaluaciones en el plan Team, pero parte de la biblioteca de prompts.",
          },
          {
            q: "¿Promptfoo es realmente gratis?",
            a: "La edición Community es gratuita y tiene licencia MIT. Promptfoo también vende planes Enterprise y On-Premise, y las llamadas a las API de los modelos las paga usted.",
          },
          {
            q: "¿Vellum sigue siendo una plataforma de gestión de prompts?",
            a: "Su documentación para desarrolladores sigue en línea, pero vellum.ai ahora promociona un asistente personal de IA y no encontramos un precio público de la plataforma de prompts. Confirme su situación antes de empezar un proyecto.",
          },
          {
            q: "¿Qué herramientas permiten versionar prompts?",
            a: "PromptHub ofrece versionado al estilo Git con ramas y merge requests. Braintrust versiona prompts y los asigna a entornos. Vellum documenta etiquetas de versión para despliegues. Con Promptfoo, los archivos se versionan en Git.",
          },
          {
            q: "¿Qué herramientas permiten revisar o aprobar cambios de prompts?",
            a: "PromptHub ofrece merge requests y puede ejecutar controles en cada merge. Con Promptfoo se usan las revisiones de pull requests. Si necesita una aprobación formal, consulte la documentación de cada proveedor.",
          },
          {
            q: "¿Cómo ejecuto Promptfoo en GitHub Actions?",
            a: "Guarde la configuración en el repositorio y añada el paso promptfoo/promptfoo-action a un workflow. Ejecuta la evaluación en los pull requests y publica los resultados como comentario.",
          },
          {
            q: "¿Hay alternativas a estas cuatro herramientas?",
            a: "Sí. Arize Phoenix ofrece trazas y evaluación autoalojables con la Elastic License 2.0. Confident AI tiene un plan gratuito y un plan Starter de 200 US$ al mes. Galileo, otro proveedor de evaluación, fue [adquirido por Cisco](https://www.cisco.com/site/us/en/about/corporate-development/acquisitions/galileo/index.html) en mayo de 2026.",
          },
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[GPT, Claude o Gemini: cómo elegir modelo](/es/prompt-engineering/gpt-claude-or-gemini-how-to-pick-the-right-model) — elija el modelo antes que la herramienta",
          "[Herramientas de optimización de prompts para equipos](/es/prompt-engineering/best-prompt-optimization-tools-for-teams) — más opciones para equipos",
          "[Cómo evaluar la calidad de un prompt](/es/prompt-engineering/how-to-evaluate-prompt-quality) — métodos para medir respuestas",
          "[Encadenamiento de prompts](/es/prompt-engineering/prompt-chaining) — flujos de varios pasos que conviene probar",
          "[Optimización manual frente a automática](/es/prompt-engineering/manual-vs-automated-prompt-optimization) — cuándo ajustar a mano",
          "[Métricas de evaluación de prompts](/es/prompt-engineering/prompt-evaluation-metrics) — precisión, relevancia y latencia",
        ],
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Braintrust Pricing](https://www.braintrust.dev/pricing) — planes, precios y límites",
          "[Braintrust Security](https://www.braintrust.dev/docs/security) — declaración de seguridad",
          "[Braintrust MCP](https://docs.braintrust.dev/integrations/developer-tools/mcp) — integración MCP",
          "[PromptHub Pricing](https://www.prompthub.us/pricing) — planes y funciones",
          "[PromptHub](https://www.prompthub.us/) — versionado, pipelines y API",
          "[Introducing Vellum (Vellum blog)](https://www.vellum.ai/blog/introducing-vellum) — anuncio del asistente personal",
          "[Vellum Personal Assistant Platform Shutdown](https://www.vellum.ai/vellum-assistant-platform-shutdown) — fechas de cierre de la plataforma de asistentes alojados",
          "[Vellum Docs](https://docs.vellum.ai) — documentación para desarrolladores",
          "[Vellum Docs: Managing Releases](https://docs.vellum.ai/product/deployments/managing-releases) — pruebas A/B con etiquetas de versión",
          "[Promptfoo Pricing](https://www.promptfoo.dev/pricing/) — planes y límites",
          "[Promptfoo on GitHub](https://github.com/promptfoo/promptfoo) — código fuente y licencia MIT",
          "[OpenAI to acquire Promptfoo](https://openai.com/index/openai-to-acquire-promptfoo/) — anuncio de la adquisición",
          "[PromptQuorum Features](https://www.promptquorum.com/features) — funciones del producto",
          "[Arize Phoenix on GitHub](https://github.com/Arize-ai/phoenix) — licencia",
          "[Confident AI Pricing](https://www.confident-ai.com/pricing) — planes y precios",
          "[Cisco: Galileo acquisition](https://www.cisco.com/site/us/en/about/corporate-development/acquisitions/galileo/index.html) — cierre de la adquisición de Galileo",
        ],
      },
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Braintrust vs PromptHub vs Vellum vs Promptfoo (2026)",
      description: "Braintrust, PromptHub, Vellum y Promptfoo comparados: evaluación, versionado de prompts, CI/CD y precios. Vellum ahora promociona un asistente personal.",
      datePublished: "2026-04-10",
      dateModified: "2026-12-11",
      author: authorPerson(),
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com",
      },
      url: "https://www.promptquorum.com/es/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo",
      inLanguage: "es",
      about: [
        {
          "@type": "Thing",
          name: "Gestión de prompts",
        },
        {
          "@type": "Thing",
          name: "Evaluación de LLM",
        },
        {
          "@type": "SoftwareApplication",
          name: "Braintrust",
        },
        {
          "@type": "SoftwareApplication",
          name: "PromptHub",
        },
        {
          "@type": "SoftwareApplication",
          name: "Vellum",
        },
        {
          "@type": "SoftwareApplication",
          name: "Promptfoo",
        },
      ],
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: [
          ".article-intro",
          ".key-takeaways",
        ],
      },
    },
    itemListSchema: {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Comparación de herramientas de gestión de prompts",
      numberOfItems: 5,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Braintrust",
          description: "Evaluación, registros / Gratis / 249 US$ mes / Medir calidad",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "PromptHub",
          description: "Versionado / Gratis / 12 / 20 US$ / Biblioteca compartida",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Vellum",
          description: "Flujos de prompts / No publicado / Confirmar estado",
        },
        {
          "@type": "ListItem",
          position: 4,
          name: "Promptfoo",
          description: "Pruebas de prompts / Gratis / a medida / Desarrolladores",
        },
        {
          "@type": "ListItem",
          position: 5,
          name: "PromptQuorum",
          description: "Comparar modelos / Beta gratuita / Elegir modelo",
        },
      ],
      inLanguage: "es",
      url: "https://www.promptquorum.com/es/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo",
    },
  },
  pt: {
    theme: "Tools & Platforms",
    designSkin: "hub",
    heroImage: "/images/braintrust-vs-prompthub-vs-vellum-overview-hero-pt.webp",
    title: "Braintrust vs PromptHub vs Vellum vs Promptfoo (2026)",
    seoTitle: "Braintrust vs PromptHub vs Vellum vs Promptfoo (2026)",
    intro: "**O Braintrust é uma plataforma hospedada de avaliação e registro, o PromptHub é uma biblioteca de prompts com versionamento no estilo Git e o Promptfoo é uma ferramenta de código aberto para testes em CI/CD. A Vellum agora divulga um assistente pessoal de IA; por isso, confirme com o fornecedor antes de escolher a plataforma de prompts dela para um projeto novo.** Esta comparação se baseia na documentação e nas páginas de preços dos fornecedores, não em testes próprios.",
    metaDescription: "Braintrust, PromptHub, Vellum e Promptfoo comparados: avaliação, versionamento de prompts, CI/CD e preços. A Vellum agora divulga um assistente pessoal.",
    ogTitle: "Braintrust, PromptHub, Vellum e Promptfoo: o que mudou em 2026",
    ogDescription: "O Promptfoo agora faz parte da OpenAI, a Vellum mudou de foco e o PromptHub avalia no plano Team. Com preços e tabela comparativa.",
    twitterTitle: "Braintrust, PromptHub, Vellum e Promptfoo: o que mudou em 2026",
    twitterDescription: "O Promptfoo agora faz parte da OpenAI, a Vellum mudou de foco e o PromptHub avalia no plano Team. Com preços e tabela comparativa.",
    publishDate: "2026-04-10",
    dateModified: "2026-12-11",
    readTime: "9 min de leitura",
    educationalLevel: "Intermediate",
    audience: "Engenheiros de prompts e gerentes de engenharia escolhendo um stack de gerenciamento de prompts",
    primaryTerm: "Braintrust vs PromptHub vs Vellum vs Promptfoo",
    aboutTopics: [
      "Gerenciamento de prompts",
      "Avaliação de LLM",
      "Versionamento de prompts",
    ],
    freshness_tier: "semi_annual",
    next_refresh_due: "2027-06-11",
    toc: [
      {
        label: "Cada uma das quatro ferramentas resolve um problema diferente",
        anchor: "#what-is",
      },
      {
        label: "A comparação usa cinco critérios da documentação dos fornecedores",
        anchor: "#evaluation-criteria",
      },
      {
        label: "O Braintrust combina avaliação e logs de produção",
        anchor: "#braintrust",
      },
      {
        label: "O PromptHub versiona prompts com branches e merge requests",
        anchor: "#prompthub",
      },
      {
        label: "A Vellum mudou o foco público para um assistente pessoal",
        anchor: "#vellum",
      },
      {
        label: "O Promptfoo roda testes de prompts de código aberto no CI/CD",
        anchor: "#promptfoo",
      },
      {
        label: "O PromptQuorum compara modelos antes de você escolher a ferramenta",
        anchor: "#promptquorum",
      },
      {
        label: "Braintrust, PromptHub, Vellum e Promptfoo lado a lado",
        anchor: "#comparison-table",
      },
      {
        label: "O tipo de equipe define qual ferramenta serve",
        anchor: "#which-tool",
      },
      {
        label: "Cinco erros explicam a maioria das escolhas ruins",
        anchor: "#common-mistakes",
      },
      {
        label: "Seis passos levam a uma escolha justificável",
        anchor: "#how-to-choose",
      },
      {
        label: "Perguntas frequentes",
        anchor: "#faq",
      },
      {
        label: "Leitura relacionada",
        anchor: "#related-reading",
      },
      {
        label: "Fontes",
        anchor: "#sources",
      },
    ],
    quickFacts: [
      "Braintrust: plano Starter gratuito; o Pro custa US$ 249 por mês",
      "PromptHub: plano gratuito; Pro US$ 12 por mês; Team US$ 20 por usuário por mês",
      "Promptfoo: edição Community gratuita com licença MIT e planos Enterprise sob consulta; a OpenAI anunciou a aquisição em 9 de março de 2026",
      "Vellum: o site agora divulga um assistente pessoal de IA; não encontramos preço público da plataforma de prompts",
      "PromptQuorum (nosso produto): beta gratuito para comparar um prompt em mais de 25 serviços de IA",
    ],
    sections: {
      keyTakeaways: {
        id: "key-takeaways",
        isTldr: true,
        items: [
          "Escolha o Braintrust se quiser experimentos, avaliadores e logs de produção hospedados em um só lugar.",
          "Escolha o PromptHub se pessoas não desenvolvedoras precisarem de uma biblioteca de prompts compartilhada e versionada.",
          "Escolha o Promptfoo se os desenvolvedores quiserem testes de prompts no Git e no CI sem assinatura.",
          "Antes de escolher a Vellum para um projeto novo, confirme a situação da plataforma de prompts: a empresa mudou o foco público em 2026.",
          "Muitas equipes podem começar com uma ferramenta e adicionar outra só quando surgir uma lacuna clara.",
        ],
      },
      whatIs: {
        id: "what-is",
        title: "Cada uma das quatro ferramentas resolve um problema diferente",
        content: [
          "**Braintrust, PromptHub, Vellum e Promptfoo se sobrepõem, mas partem de tarefas diferentes.** O Braintrust parte da medição de qualidade, o PromptHub do armazenamento e versionamento, a plataforma de desenvolvimento da Vellum da criação e implantação de fluxos de prompts, e o Promptfoo dos testes automatizados.",
          "Para uma visão mais ampla, veja [Melhores ferramentas de engenharia de prompts](/pt/prompt-engineering/best-prompt-engineering-tools-2026) e [Ferramentas de otimização de prompts para equipes](/pt/prompt-engineering/best-prompt-optimization-tools-for-teams).",
        ],
        snippets: [
          {
            type: "in-one-sentence",
            text: "O Braintrust mede, o PromptHub versiona, o Promptfoo testa no CI e a Vellum mudou o foco público para um assistente pessoal.",
          },
          {
            type: "in-plain-terms",
            text: "O Promptfoo são os testes automáticos, o PromptHub o repositório compartilhado de prompts e o Braintrust o painel de qualidade.",
          },
        ],
      },
      evaluationCriteria: {
        id: "evaluation-criteria",
        title: "A comparação usa cinco critérios da documentação dos fornecedores",
        content: [
          "**Comparamos colaboração, experimentação, avaliação, integração CI/CD e preços públicos com base nas páginas de cada fornecedor.** Não fizemos testes práticos.",
        ],
        columns: [
          "Critério",
          "O que verificar",
        ],
        rows: [
          {
            Critério: "Colaboração",
            "O que verificar": "Espaço compartilhado, papéis, revisão de mudanças",
          },
          {
            Critério: "Experimentação",
            "O que verificar": "Variantes lado a lado ou em tráfego real",
          },
          {
            Critério: "Avaliação",
            "O que verificar": "Avaliadores, LLM como juiz, código próprio",
          },
          {
            Critério: "CI/CD",
            "O que verificar": "Linha de comando, API, checagens em pull requests",
          },
          {
            Critério: "Preços",
            "O que verificar": "Planos publicados e limites de uso",
          },
        ],
      },
      braintrust: {
        id: "braintrust",
        title: "O Braintrust combina avaliação e logs de produção",
        content: [
          "**O Braintrust é uma plataforma hospedada para executar avaliações, registrar traces de produção e comparar experimentos.** O plano Starter gratuito inclui 1 GB de dados processados, 10.000 pontuações por mês, 14 dias de retenção e usuários ilimitados. O Pro custa US$ 249 por mês e inclui 5 GB, 50.000 pontuações e 30 dias de retenção; o excedente é cobrado à parte ([preços](https://www.braintrust.dev/pricing)).",
          "Os avaliadores podem ser prontos (Autoevals), um LLM como juiz ou código próprio. Os prompts são versionados e podem ser atribuídos a ambientes. Sobre métricas, veja [Métricas de avaliação de prompts](/pt/prompt-engineering/prompt-evaluation-metrics).",
        ],
        items: [
          "Loop, um assistente integrado que cria conjuntos de dados e avaliadores a partir de traces de produção",
          "[Servidor MCP hospedado](https://docs.braintrust.dev/integrations/developer-tools/mcp) para ferramentas como Claude Code e Cursor",
          "GitHub Action `braintrustdata/eval-action` para avaliar no CI",
          "Acesso por papéis: papéis básicos no Pro e personalizados no Enterprise; não há no Starter",
          "SOC 2 Type II, [segundo a Braintrust](https://www.braintrust.dev/docs/security)",
        ],
        callouts: [
          {
            type: "tip",
            label: "Confira os limites de uso",
            text: "A mensalidade não é a conta inteira. Estime quantos dados e pontuações você vai gerar antes de escolher o plano.",
          },
        ],
      },
      prompthub: {
        id: "prompthub",
        title: "O PromptHub versiona prompts com branches e merge requests",
        content: [
          "**O PromptHub é uma plataforma web para armazenar, versionar e compartilhar prompts.** Ele oferece versionamento no estilo Git com branches, merge requests e uma API REST, para que pessoas não desenvolvedoras editem prompts no navegador.",
          "O plano Free permite só prompts públicos e 2.000 requisições por mês. O Pro (US$ 12 por mês, um usuário) adiciona prompts privados e 10.000 requisições. O Team (US$ 20 por usuário por mês) inclui 50.000 requisições, avaliações e pipelines que checam cada commit ou merge. A cobrança anual é mais barata e o Enterprise é sob consulta ([preços](https://www.prompthub.us/pricing)).",
        ],
      },
      vellum: {
        id: "vellum",
        title: "A Vellum mudou o foco público para um assistente pessoal",
        content: [
          "**A Vellum era conhecida como plataforma para criar, avaliar e implantar prompts, mas em maio de 2026 [lançou um assistente pessoal de IA](https://www.vellum.ai/blog/introducing-vellum), que é o que o vellum.ai divulga agora.** A Vellum também [anunciou o encerramento da plataforma hospedada de assistentes](https://www.vellum.ai/vellum-assistant-platform-shutdown): os assistentes na nuvem são desligados a partir de 7 de novembro de 2026 e os downloads terminam em 13 de dezembro de 2026.",
          "A [documentação para desenvolvedores](https://docs.vellum.ai) sobre prompts, fluxos, avaliações e implantações continua no ar, e o aviso de encerramento não cita essa plataforma. Não encontramos preço público nem declaração sobre o futuro dela. Peça confirmação por escrito antes de construir sobre ela.",
          "Para testes A/B, a documentação da Vellum descreve [tags de versão para cada variante](https://docs.vellum.ai/product/deployments/managing-releases), e a sua aplicação divide o tráfego entre elas.",
        ],
      },
      promptfoo: {
        id: "promptfoo",
        title: "O Promptfoo roda testes de prompts de código aberto no CI/CD",
        content: [
          "**O Promptfoo é uma ferramenta de linha de comando de código aberto que executa casos de teste de prompts em um ou mais modelos.** Você define os testes em YAML, guarda no Git e executa nos pull requests com a [GitHub Action do Promptfoo](https://www.promptfoo.dev/docs/integrations/github-action/).",
          "A edição Community é gratuita sob a licença MIT e inclui até 10.000 sondagens de red teaming por mês. Os planos Enterprise e On-Premise têm preço sob consulta e adicionam compartilhamento em equipe, SSO e suporte ([preços](https://www.promptfoo.dev/pricing/)). A OpenAI [anunciou a aquisição](https://openai.com/index/openai-to-acquire-promptfoo/) em 9 de março de 2026 e disse que o projeto continua de código aberto. As chamadas de API aos modelos são pagas à parte.",
        ],
        codeBlock: "prompts:\n  - \"Resuma em 3 tópicos: {{text}}\"\nproviders:\n  - openai:gpt-5.6\n  - anthropic:claude-opus-4-7\ntests:\n  - vars:\n      text: \"Documento longo...\"\n    assert:\n      - type: llm-rubric\n        value: \"Exatamente 3 tópicos\"",
        codeLanguage: "yaml",
        callouts: [
          {
            type: "tip",
            label: "Confira o custo por execução",
            text: "Cada caso de teste chama um modelo. Multiplique casos por provedores antes de rodar a suíte em todo pull request.",
          },
        ],
      },
      promptquorum: {
        id: "promptquorum",
        title: "O PromptQuorum compara modelos antes de você escolher a ferramenta",
        content: [
          "**O [PromptQuorum](/pt/features), nosso próprio produto, envia um prompt a mais de 25 serviços de IA para você comparar respostas antes de criar testes em torno de um modelo.** É gratuito durante o beta.",
          "Ele foi feito para usuários individuais: não tem espaço de equipe compartilhado nem integração CI/CD, então não substitui nenhuma das quatro ferramentas.",
        ],
        items: [
          "Mais de 25 serviços de IA, alguns automáticos e outros por copiar e colar",
          "Modelos locais via ferramentas como Ollama e LM Studio",
          "9 frameworks de prompts integrados",
          "Respostas lado a lado com análise de consenso",
        ],
      },
      comparisonTable: {
        id: "comparison-table",
        title: "Braintrust, PromptHub, Vellum e Promptfoo lado a lado",
        content: [
          "**Nenhuma ferramenta lidera nos cinco critérios.** Os preços são os publicados em dólares americanos.",
        ],
        columns: [
          "Ferramenta",
          "Uso principal",
          "Colaboração",
          "CI/CD",
          "Preço",
          "Ideal para",
        ],
        rows: [
          {
            Ferramenta: "[Braintrust](https://www.braintrust.dev)",
            "Uso principal": "Avaliação, logs",
            Colaboração: "Projetos compartilhados",
            "CI/CD": "GitHub Action",
            Preço: "Grátis / US$ 249 mês",
            "Ideal para": "Medir qualidade",
          },
          {
            Ferramenta: "[PromptHub](https://www.prompthub.us)",
            "Uso principal": "Versionamento",
            Colaboração: "Branches e merges",
            "CI/CD": "Pipelines (Team)",
            Preço: "Grátis / US$ 12 / 20",
            "Ideal para": "Biblioteca comum",
          },
          {
            Ferramenta: "[Vellum](https://docs.vellum.ai)",
            "Uso principal": "Fluxos de prompts",
            Colaboração: "Espaço compartilhado",
            "CI/CD": "API e SDKs",
            Preço: "Não publicado",
            "Ideal para": "Confirmar situação",
          },
          {
            Ferramenta: "[Promptfoo](https://www.promptfoo.dev)",
            "Uso principal": "Testes de prompts",
            Colaboração: "Via Git",
            "CI/CD": "GitHub Action",
            Preço: "Grátis / consulta",
            "Ideal para": "Desenvolvedores",
          },
          {
            Ferramenta: "[PromptQuorum](https://www.promptquorum.com)",
            "Uso principal": "Comparar modelos",
            Colaboração: "Um usuário",
            "CI/CD": "Nenhuma",
            Preço: "Beta gratuito",
            "Ideal para": "Escolher modelo",
          },
        ],
      },
      whichTool: {
        id: "which-tool",
        title: "O tipo de equipe define qual ferramenta serve",
        content: [
          "**Escolha pelo seu maior gargalo e por quem vai usar a ferramenta.**",
          "Sobre responsáveis e revisões, veja [Engenharia de prompts em equipes pequenas](/pt/prompt-engineering/prompt-engineering-setup-small-teams).",
        ],
        numberedItems: [
          {
            title: "Equipes de engenharia que precisam medir qualidade: Braintrust",
            whyItMatters: "Experimentos, avaliadores e logs em um só lugar.",
          },
          {
            title: "Equipes de conteúdo ou produto que editam prompts: PromptHub",
            whyItMatters: "Edição no navegador com histórico de versões.",
          },
          {
            title: "Equipes de desenvolvimento que evitam regressões: Promptfoo",
            whyItMatters: "Os testes ficam no Git e rodam nos pull requests.",
          },
          {
            title: "Clientes atuais da Vellum: confirmem o roadmap",
            whyItMatters: "Perguntem sobre suporte e exportação e guardem cópias de prompts e testes.",
          },
          {
            title: "Pessoas escolhendo um modelo: PromptQuorum",
            whyItMatters: "Compare antes as respostas de vários modelos.",
          },
        ],
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Cinco erros explicam a maioria das escolhas ruins",
        mistakes: [
          {
            mistake: "Comprar várias ferramentas de uma vez",
            problem: "Você paga recursos repetidos e ninguém sabe qual resultado vale.",
            fix: "Comece com uma e adicione outra quando souber nomear a lacuna.",
          },
          {
            mistake: "Pular os planos gratuitos",
            problem: "Você paga antes de conhecer seu consumo.",
            fix: "Teste seus prompts primeiro com o Promptfoo ou um plano gratuito.",
          },
          {
            mistake: "Escolher pelo nome, não pelo fluxo de trabalho",
            problem: "Quem precisa usar não consegue ou não quer.",
            fix: "Defina antes quem escreve prompts e quem escreve testes.",
          },
          {
            mistake: "Não ter um conjunto de avaliação",
            problem: "Nenhuma ferramenta consegue dizer se a mudança ajudou.",
            fix: "Reúna de 20 a 50 entradas reais com o resultado esperado.",
          },
          {
            mistake: "Não verificar a situação do fornecedor",
            problem: "Produtos são adquiridos ou mudam de rumo.",
            fix: "Leia os anúncios recentes e garanta que consegue exportar seus prompts.",
          },
        ],
      },
      howToChoose: {
        id: "how-to-choose",
        title: "Seis passos levam a uma escolha justificável",
        numberedItems: [
          "Identifique o principal gargalo: qualidade, versionamento ou regressões.",
          "Defina quem vai usar: desenvolvedores, não desenvolvedores ou ambos.",
          "Monte de 20 a 50 entradas de teste com resultados esperados.",
          "Teste o plano ou a edição gratuita com seus próprios prompts.",
          "Estime o custo mensal com usuários, requisições, dados e chamadas de API.",
          "Verifique tratamento de dados, exportação e situação atual do fornecedor.",
        ],
        callouts: [
          {
            type: "tip",
            label: "Orçamento de exemplo para cinco pessoas",
            text: "O PromptHub Team custa US$ 100 por mês para cinco usuários. Com o Braintrust Pro, as mensalidades somam US$ 349, sem excedentes nem custos de API.",
          },
        ],
      },
      faqSection: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Qual é a principal diferença entre Braintrust e PromptHub?",
            a: "O Braintrust é centrado em medir a qualidade com experimentos, avaliadores e logs. O PromptHub é centrado em armazenar e versionar prompts. O PromptHub também oferece avaliações no plano Team, mas parte da biblioteca de prompts.",
          },
          {
            q: "O Promptfoo é mesmo gratuito?",
            a: "A edição Community é gratuita e tem licença MIT. O Promptfoo também vende planos Enterprise e On-Premise, e as chamadas de API dos testes são pagas por você aos provedores.",
          },
          {
            q: "A Vellum ainda é uma plataforma de gerenciamento de prompts?",
            a: "A documentação para desenvolvedores continua no ar, mas o vellum.ai agora divulga um assistente pessoal de IA e não encontramos preço público da plataforma de prompts. Confirme a situação antes de começar um projeto.",
          },
          {
            q: "Quais ferramentas fazem versionamento de prompts?",
            a: "O PromptHub oferece versionamento no estilo Git com branches e merge requests. O Braintrust versiona prompts e os atribui a ambientes. A Vellum documenta tags de versão para implantações. Com o Promptfoo, os arquivos são versionados no Git.",
          },
          {
            q: "Quais ferramentas permitem revisar ou aprovar mudanças em prompts?",
            a: "O PromptHub tem merge requests e pode rodar checagens a cada merge. Com o Promptfoo, você usa a revisão de pull requests. Se precisar de aprovação formal, consulte a documentação de cada fornecedor.",
          },
          {
            q: "Como rodar o Promptfoo no GitHub Actions?",
            a: "Salve a configuração no repositório e adicione o passo promptfoo/promptfoo-action a um workflow. Ele executa a avaliação nos pull requests e publica os resultados em um comentário.",
          },
          {
            q: "Existem alternativas a essas quatro ferramentas?",
            a: "Sim. O Arize Phoenix oferece tracing e avaliação auto-hospedáveis sob a Elastic License 2.0. A Confident AI tem um plano gratuito e um plano Starter de US$ 200 por mês. A Galileo, outro fornecedor de avaliação, foi [adquirida pela Cisco](https://www.cisco.com/site/us/en/about/corporate-development/acquisitions/galileo/index.html) em maio de 2026.",
          },
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[GPT, Claude ou Gemini: como escolher o modelo](/pt/prompt-engineering/gpt-claude-or-gemini-how-to-pick-the-right-model) — escolha o modelo antes da ferramenta",
          "[Ferramentas de otimização de prompts para equipes](/pt/prompt-engineering/best-prompt-optimization-tools-for-teams) — mais opções para equipes",
          "[Como avaliar a qualidade de um prompt](/pt/prompt-engineering/how-to-evaluate-prompt-quality) — métodos para medir respostas",
          "[Encadeamento de prompts](/pt/prompt-engineering/prompt-chaining) — fluxos de várias etapas que pedem testes",
          "[Otimização manual vs. automatizada](/pt/prompt-engineering/manual-vs-automated-prompt-optimization) — quando ajustar à mão",
          "[Métricas de avaliação de prompts](/pt/prompt-engineering/prompt-evaluation-metrics) — precisão, relevância e latência",
        ],
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Braintrust Pricing](https://www.braintrust.dev/pricing) — planos, preços e limites",
          "[Braintrust Security](https://www.braintrust.dev/docs/security) — declaração de segurança",
          "[Braintrust MCP](https://docs.braintrust.dev/integrations/developer-tools/mcp) — integração MCP",
          "[PromptHub Pricing](https://www.prompthub.us/pricing) — planos e recursos",
          "[PromptHub](https://www.prompthub.us/) — versionamento, pipelines e API",
          "[Introducing Vellum (Vellum blog)](https://www.vellum.ai/blog/introducing-vellum) — anúncio do assistente pessoal",
          "[Vellum Personal Assistant Platform Shutdown](https://www.vellum.ai/vellum-assistant-platform-shutdown) — datas de encerramento da plataforma hospedada de assistentes",
          "[Vellum Docs](https://docs.vellum.ai) — documentação para desenvolvedores",
          "[Vellum Docs: Managing Releases](https://docs.vellum.ai/product/deployments/managing-releases) — testes A/B com tags de versão",
          "[Promptfoo Pricing](https://www.promptfoo.dev/pricing/) — planos e limites",
          "[Promptfoo on GitHub](https://github.com/promptfoo/promptfoo) — código-fonte e licença MIT",
          "[OpenAI to acquire Promptfoo](https://openai.com/index/openai-to-acquire-promptfoo/) — anúncio da aquisição",
          "[PromptQuorum Features](https://www.promptquorum.com/features) — recursos do produto",
          "[Arize Phoenix on GitHub](https://github.com/Arize-ai/phoenix) — licença",
          "[Confident AI Pricing](https://www.confident-ai.com/pricing) — planos e preços",
          "[Cisco: Galileo acquisition](https://www.cisco.com/site/us/en/about/corporate-development/acquisitions/galileo/index.html) — conclusão da aquisição da Galileo",
        ],
      },
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Braintrust vs PromptHub vs Vellum vs Promptfoo (2026)",
      description: "Braintrust, PromptHub, Vellum e Promptfoo comparados: avaliação, versionamento de prompts, CI/CD e preços. A Vellum agora divulga um assistente pessoal.",
      datePublished: "2026-04-10",
      dateModified: "2026-12-11",
      author: authorPerson(),
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com",
      },
      url: "https://www.promptquorum.com/pt/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo",
      inLanguage: "pt-BR",
      about: [
        {
          "@type": "Thing",
          name: "Gerenciamento de prompts",
        },
        {
          "@type": "Thing",
          name: "Avaliação de LLM",
        },
        {
          "@type": "SoftwareApplication",
          name: "Braintrust",
        },
        {
          "@type": "SoftwareApplication",
          name: "PromptHub",
        },
        {
          "@type": "SoftwareApplication",
          name: "Vellum",
        },
        {
          "@type": "SoftwareApplication",
          name: "Promptfoo",
        },
      ],
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: [
          ".article-intro",
          ".key-takeaways",
        ],
      },
    },
    itemListSchema: {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Comparação de ferramentas de gerenciamento de prompts",
      numberOfItems: 5,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Braintrust",
          description: "Avaliação, logs / Grátis / US$ 249 mês / Medir qualidade",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "PromptHub",
          description: "Versionamento / Grátis / US$ 12 / 20 / Biblioteca comum",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Vellum",
          description: "Fluxos de prompts / Não publicado / Confirmar situação",
        },
        {
          "@type": "ListItem",
          position: 4,
          name: "Promptfoo",
          description: "Testes de prompts / Grátis / consulta / Desenvolvedores",
        },
        {
          "@type": "ListItem",
          position: 5,
          name: "PromptQuorum",
          description: "Comparar modelos / Beta gratuito / Escolher modelo",
        },
      ],
      inLanguage: "pt-BR",
      url: "https://www.promptquorum.com/pt/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo",
    },
  },
  fr: {
    theme: "Outils & Plateformes",
    designSkin: "hub",
    heroImage: "/images/braintrust-vs-prompthub-vs-vellum-overview-hero-fr.webp",
    title: "Braintrust vs PromptHub vs Vellum vs Promptfoo (2026)",
    seoTitle: "Braintrust vs PromptHub vs Vellum vs Promptfoo (2026)",
    intro: "**Braintrust est une plateforme hébergée d'évaluation et de journalisation, PromptHub une bibliothèque de prompts avec un versionnage de type Git, et Promptfoo un outil de test open source pour la CI/CD. Vellum met désormais en avant un assistant personnel d'IA : vérifiez donc auprès de l'éditeur avant de choisir sa plateforme de prompts pour un nouveau projet.** Ce comparatif s'appuie sur la documentation et les pages tarifaires des éditeurs, pas sur des essais.",
    metaDescription: "Braintrust, PromptHub, Vellum et Promptfoo comparés : évaluation, versionnage des prompts, CI/CD et tarifs. Vellum met désormais en avant un assistant.",
    ogTitle: "Braintrust, PromptHub, Vellum, Promptfoo : ce qui a changé en 2026",
    ogDescription: "Promptfoo fait désormais partie d'OpenAI, Vellum a changé de cap et PromptHub évalue dans son offre Team. Avec tarifs et tableau.",
    twitterTitle: "Braintrust, PromptHub, Vellum, Promptfoo : ce qui a changé en 2026",
    twitterDescription: "Promptfoo fait désormais partie d'OpenAI, Vellum a changé de cap et PromptHub évalue dans son offre Team. Avec tarifs et tableau.",
    publishDate: "2026-04-10",
    dateModified: "2026-12-11",
    readTime: "9 min de lecture",
    educationalLevel: "Intermediate",
    audience: "Ingénieurs prompts et responsables techniques qui choisissent une stack de gestion de prompts",
    primaryTerm: "Braintrust vs PromptHub vs Vellum vs Promptfoo",
    aboutTopics: [
      "Gestion de prompts",
      "Évaluation de LLM",
      "Versionnage de prompts",
    ],
    freshness_tier: "semi_annual",
    next_refresh_due: "2027-06-11",
    toc: [
      {
        label: "Chacun des quatre outils répond à un problème différent",
        anchor: "#what-is",
      },
      {
        label: "La comparaison repose sur cinq critères tirés de la documentation des éditeurs",
        anchor: "#evaluation-criteria",
      },
      {
        label: "Braintrust réunit évaluation et journaux de production",
        anchor: "#braintrust",
      },
      {
        label: "PromptHub versionne les prompts avec branches et merge requests",
        anchor: "#prompthub",
      },
      {
        label: "Vellum a déplacé son cap public vers un assistant personnel",
        anchor: "#vellum",
      },
      {
        label: "Promptfoo exécute des tests de prompts open source en CI/CD",
        anchor: "#promptfoo",
      },
      {
        label: "PromptQuorum compare les modèles avant le choix d'un outil",
        anchor: "#promptquorum",
      },
      {
        label: "Braintrust, PromptHub, Vellum et Promptfoo côte à côte",
        anchor: "#comparison-table",
      },
      {
        label: "Le type d'équipe détermine l'outil adapté",
        anchor: "#which-tool",
      },
      {
        label: "Cinq erreurs expliquent la plupart des mauvais choix",
        anchor: "#common-mistakes",
      },
      {
        label: "Six étapes mènent à un choix défendable",
        anchor: "#how-to-choose",
      },
      {
        label: "Questions fréquentes",
        anchor: "#faq",
      },
      {
        label: "Lectures associées",
        anchor: "#related-reading",
      },
      {
        label: "Sources",
        anchor: "#sources",
      },
    ],
    quickFacts: [
      "Braintrust : offre Starter gratuite ; Pro à 249 $ US par mois",
      "PromptHub : offre gratuite ; Pro à 12 $ US par mois ; Team à 20 $ US par utilisateur et par mois",
      "Promptfoo : édition Community gratuite sous licence MIT, offres Enterprise sur devis ; OpenAI a annoncé son acquisition le 9 mars 2026",
      "Vellum : son site met désormais en avant un assistant personnel d'IA ; nous n'avons pas trouvé de tarif public pour la plateforme de prompts",
      "PromptQuorum (notre produit) : bêta gratuite pour comparer un prompt sur plus de 25 services d'IA",
    ],
    sections: {
      keyTakeaways: {
        id: "key-takeaways",
        isTldr: true,
        items: [
          "Choisissez Braintrust si vous voulez réunir expériences, évaluateurs et journaux de production sur une plateforme hébergée.",
          "Choisissez PromptHub si des non-développeurs ont besoin d'une bibliothèque de prompts partagée et versionnée.",
          "Choisissez Promptfoo si les développeurs veulent des tests de prompts dans Git et la CI sans abonnement.",
          "Avant de choisir Vellum pour un nouveau projet, vérifiez la situation de sa plateforme de prompts : l'entreprise a changé de cap public en 2026.",
          "Beaucoup d'équipes peuvent commencer avec un seul outil et n'en ajouter un second qu'en cas de manque clair.",
        ],
      },
      whatIs: {
        id: "what-is",
        title: "Chacun des quatre outils répond à un problème différent",
        content: [
          "**Braintrust, PromptHub, Vellum et Promptfoo se recoupent, mais ne partent pas du même besoin.** Braintrust part de la mesure de la qualité, PromptHub du stockage et du versionnage, la plateforme développeur de Vellum de la construction et du déploiement de flux de prompts, et Promptfoo des tests automatisés.",
          "Pour une vue plus large, consultez [Les outils de prompt engineering](/fr/prompt-engineering/best-prompt-engineering-tools-2026) et [Les outils d'optimisation de prompts pour les équipes](/fr/prompt-engineering/best-prompt-optimization-tools-for-teams).",
        ],
        snippets: [
          {
            type: "in-one-sentence",
            text: "Braintrust mesure, PromptHub versionne, Promptfoo teste en CI, et Vellum a déplacé son cap public vers un assistant personnel.",
          },
          {
            type: "in-plain-terms",
            text: "Promptfoo, ce sont les tests automatiques ; PromptHub, le dépôt partagé des prompts ; Braintrust, le tableau de bord qualité.",
          },
        ],
      },
      evaluationCriteria: {
        id: "evaluation-criteria",
        title: "La comparaison repose sur cinq critères tirés de la documentation des éditeurs",
        content: [
          "**Nous comparons la collaboration, l'expérimentation, l'évaluation, l'intégration CI/CD et les tarifs publics à partir des pages des éditeurs.** Nous n'avons pas réalisé d'essais pratiques.",
        ],
        columns: [
          "Critère",
          "À vérifier",
        ],
        rows: [
          {
            Critère: "Collaboration",
            "À vérifier": "Espace partagé, rôles, relecture des changements",
          },
          {
            Critère: "Expérimentation",
            "À vérifier": "Variantes côte à côte ou sur trafic réel",
          },
          {
            Critère: "Évaluation",
            "À vérifier": "Évaluateurs, LLM comme juge, code maison",
          },
          {
            Critère: "CI/CD",
            "À vérifier": "Ligne de commande, API, contrôles sur les pull requests",
          },
          {
            Critère: "Tarifs",
            "À vérifier": "Offres publiées et limites d'usage",
          },
        ],
      },
      braintrust: {
        id: "braintrust",
        title: "Braintrust réunit évaluation et journaux de production",
        content: [
          "**Braintrust est une plateforme hébergée pour lancer des évaluations, journaliser les traces de production et comparer des expériences.** L'offre gratuite Starter comprend 1 Go de données traitées, 10 000 scores par mois, 14 jours de conservation et un nombre illimité d'utilisateurs. Pro coûte 249 $ US par mois et comprend 5 Go, 50 000 scores et 30 jours de conservation ; le dépassement est facturé en plus ([tarifs](https://www.braintrust.dev/pricing)).",
          "Les évaluateurs peuvent être prêts à l'emploi (Autoevals), un LLM juge ou votre propre code. Les prompts sont versionnés et peuvent être affectés à des environnements. Sur les métriques, voir [Les métriques d'évaluation des prompts](/fr/prompt-engineering/prompt-evaluation-metrics).",
        ],
        items: [
          "Loop, un assistant intégré qui crée jeux de données et évaluateurs à partir des traces de production",
          "[Serveur MCP hébergé](https://docs.braintrust.dev/integrations/developer-tools/mcp) pour des outils comme Claude Code et Cursor",
          "GitHub Action `braintrustdata/eval-action` pour évaluer en CI",
          "Accès par rôles : rôles de base en Pro, rôles personnalisés en Enterprise ; absent de Starter",
          "SOC 2 Type II, [selon Braintrust](https://www.braintrust.dev/docs/security)",
        ],
        callouts: [
          {
            type: "tip",
            label: "Vérifiez les limites d'usage",
            text: "L'abonnement n'est pas toute la facture. Estimez le volume de données et de scores avant de choisir une offre.",
          },
        ],
      },
      prompthub: {
        id: "prompthub",
        title: "PromptHub versionne les prompts avec branches et merge requests",
        content: [
          "**PromptHub est une plateforme web pour stocker, versionner et partager des prompts.** Elle propose un versionnage de type Git avec branches, merge requests et API REST, pour que des non-développeurs modifient les prompts dans le navigateur.",
          "L'offre Free n'autorise que des prompts publics et 2 000 requêtes par mois. Pro (12 $ US par mois, un utilisateur) ajoute les prompts privés et 10 000 requêtes. Team (20 $ US par utilisateur et par mois) comprend 50 000 requêtes, les évaluations et des pipelines qui contrôlent chaque commit ou merge. La facturation annuelle est moins chère et Enterprise est sur devis ([tarifs](https://www.prompthub.us/pricing)).",
        ],
      },
      vellum: {
        id: "vellum",
        title: "Vellum a déplacé son cap public vers un assistant personnel",
        content: [
          "**Vellum était connue comme plateforme pour construire, évaluer et déployer des prompts, mais elle a [présenté un assistant personnel d'IA](https://www.vellum.ai/blog/introducing-vellum) en mai 2026, et c'est ce que vellum.ai met désormais en avant.** Vellum a aussi [annoncé l'arrêt de sa plateforme d'assistants hébergés](https://www.vellum.ai/vellum-assistant-platform-shutdown) : les assistants cloud sont désactivés à partir du 7 novembre 2026 et les téléchargements ferment le 13 décembre 2026.",
          "La [documentation développeur](https://docs.vellum.ai) sur les prompts, les flux, les évaluations et les déploiements reste en ligne, et l'avis d'arrêt ne mentionne pas cette plateforme. Nous n'avons trouvé ni tarif public ni déclaration sur son avenir. Demandez une confirmation écrite avant de construire dessus.",
          "Pour les tests A/B, la documentation de Vellum décrit [des étiquettes de version par variante](https://docs.vellum.ai/product/deployments/managing-releases), votre application répartissant elle-même le trafic.",
        ],
      },
      promptfoo: {
        id: "promptfoo",
        title: "Promptfoo exécute des tests de prompts open source en CI/CD",
        content: [
          "**Promptfoo est un outil en ligne de commande open source qui exécute des cas de test de prompts sur un ou plusieurs modèles.** Les tests sont définis en YAML, versionnés dans Git et lancés sur les pull requests avec la [GitHub Action Promptfoo](https://www.promptfoo.dev/docs/integrations/github-action/).",
          "L'édition Community est gratuite sous licence MIT et comprend jusqu'à 10 000 sondes de red teaming par mois. Les offres Enterprise et On-Premise sont sur devis et ajoutent le partage en équipe, le SSO et le support ([tarifs](https://www.promptfoo.dev/pricing/)). OpenAI a [annoncé l'acquisition](https://openai.com/index/openai-to-acquire-promptfoo/) le 9 mars 2026 en précisant que le projet reste open source. Les appels d'API aux modèles restent à votre charge.",
        ],
        codeBlock: "prompts:\n  - \"Résume en 3 points : {{text}}\"\nproviders:\n  - openai:gpt-5.6\n  - anthropic:claude-opus-4-7\ntests:\n  - vars:\n      text: \"Long document...\"\n    assert:\n      - type: llm-rubric\n        value: \"Exactement 3 puces\"",
        codeLanguage: "yaml",
        callouts: [
          {
            type: "tip",
            label: "Vérifiez le coût par exécution",
            text: "Chaque cas de test appelle un modèle. Multipliez les cas par les fournisseurs avant de lancer la suite à chaque pull request.",
          },
        ],
      },
      promptquorum: {
        id: "promptquorum",
        title: "PromptQuorum compare les modèles avant le choix d'un outil",
        content: [
          "**[PromptQuorum](/fr/features), notre propre produit, envoie un prompt à plus de 25 services d'IA pour comparer les réponses avant de bâtir des tests autour d'un modèle.** Il est gratuit pendant la bêta.",
          "Il vise les utilisateurs individuels : pas d'espace d'équipe partagé ni d'intégration CI/CD, il ne remplace donc aucun des quatre outils.",
        ],
        items: [
          "Plus de 25 services d'IA, certains interrogés automatiquement, d'autres par copier-coller",
          "Modèles locaux via des outils comme Ollama et LM Studio",
          "9 frameworks de prompts intégrés",
          "Réponses côte à côte avec analyse de consensus",
        ],
      },
      comparisonTable: {
        id: "comparison-table",
        title: "Braintrust, PromptHub, Vellum et Promptfoo côte à côte",
        content: [
          "**Aucun outil ne domine sur les cinq critères.** Les prix sont ceux publiés en dollars américains.",
        ],
        columns: [
          "Outil",
          "Usage principal",
          "Collaboration",
          "CI/CD",
          "Prix",
          "Idéal pour",
        ],
        rows: [
          {
            Outil: "[Braintrust](https://www.braintrust.dev)",
            "Usage principal": "Évaluation, journaux",
            Collaboration: "Projets partagés",
            "CI/CD": "GitHub Action",
            Prix: "Gratuit / 249 $ mois",
            "Idéal pour": "Mesurer la qualité",
          },
          {
            Outil: "[PromptHub](https://www.prompthub.us)",
            "Usage principal": "Versionnage",
            Collaboration: "Branches, merges",
            "CI/CD": "Pipelines (Team)",
            Prix: "Gratuit / 12 $ / 20 $",
            "Idéal pour": "Bibliothèque commune",
          },
          {
            Outil: "[Vellum](https://docs.vellum.ai)",
            "Usage principal": "Flux de prompts",
            Collaboration: "Espace partagé",
            "CI/CD": "API, SDK",
            Prix: "Non publié",
            "Idéal pour": "Vérifier le statut",
          },
          {
            Outil: "[Promptfoo](https://www.promptfoo.dev)",
            "Usage principal": "Tests de prompts",
            Collaboration: "Via Git",
            "CI/CD": "GitHub Action",
            Prix: "Gratuit / sur devis",
            "Idéal pour": "Développeurs",
          },
          {
            Outil: "[PromptQuorum](https://www.promptquorum.com)",
            "Usage principal": "Comparer les modèles",
            Collaboration: "Un utilisateur",
            "CI/CD": "Aucune",
            Prix: "Bêta gratuite",
            "Idéal pour": "Choisir un modèle",
          },
        ],
      },
      whichTool: {
        id: "which-tool",
        title: "Le type d'équipe détermine l'outil adapté",
        content: [
          "**Choisissez selon votre principal blocage et les personnes qui utiliseront l'outil.**",
          "Sur les responsabilités et les relectures, voir [Le prompt engineering en petite équipe](/fr/prompt-engineering/prompt-engineering-setup-small-teams).",
        ],
        numberedItems: [
          {
            title: "Équipes techniques qui doivent mesurer la qualité : Braintrust",
            whyItMatters: "Expériences, évaluateurs et journaux au même endroit.",
          },
          {
            title: "Équipes contenu ou produit qui modifient les prompts : PromptHub",
            whyItMatters: "Édition dans le navigateur avec historique des versions.",
          },
          {
            title: "Équipes de développement contre les régressions : Promptfoo",
            whyItMatters: "Les tests vivent dans Git et tournent sur les pull requests.",
          },
          {
            title: "Clients actuels de Vellum : faites confirmer la feuille de route",
            whyItMatters: "Renseignez-vous sur le support et l'export, et gardez une copie des prompts et des tests.",
          },
          {
            title: "Particuliers qui choisissent un modèle : PromptQuorum",
            whyItMatters: "Comparez d'abord les réponses de plusieurs modèles.",
          },
        ],
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Cinq erreurs expliquent la plupart des mauvais choix",
        mistakes: [
          {
            mistake: "Acheter plusieurs outils d'un coup",
            problem: "Vous payez des fonctions en double et personne ne sait quel résultat compte.",
            fix: "Commencez avec un outil et ajoutez-en un quand vous savez nommer le manque.",
          },
          {
            mistake: "Ignorer les offres gratuites",
            problem: "Vous payez avant de connaître votre consommation.",
            fix: "Testez d'abord vos prompts avec Promptfoo ou une offre gratuite.",
          },
          {
            mistake: "Choisir au nom plutôt qu'au flux de travail",
            problem: "Les utilisateurs prévus ne peuvent ou ne veulent pas s'en servir.",
            fix: "Décidez d'abord qui écrit les prompts et qui écrit les tests.",
          },
          {
            mistake: "Ne pas avoir de jeu d'évaluation",
            problem: "Aucun outil ne peut dire si un changement a aidé.",
            fix: "Rassemblez 20 à 50 entrées réelles avec le résultat attendu.",
          },
          {
            mistake: "Ne pas vérifier la situation de l'éditeur",
            problem: "Les produits sont rachetés ou changent de direction.",
            fix: "Lisez les annonces récentes et vérifiez que vous pouvez exporter vos prompts.",
          },
        ],
      },
      howToChoose: {
        id: "how-to-choose",
        title: "Six étapes mènent à un choix défendable",
        numberedItems: [
          "Nommez votre principal blocage : qualité, versionnage ou régressions.",
          "Décidez qui utilisera l'outil : développeurs, non-développeurs ou les deux.",
          "Constituez 20 à 50 entrées de test avec les résultats attendus.",
          "Essayez l'offre ou l'édition gratuite avec vos propres prompts.",
          "Estimez le coût mensuel selon les utilisateurs, requêtes, données et appels d'API.",
          "Vérifiez le traitement des données, l'export et la situation actuelle de l'éditeur.",
        ],
        callouts: [
          {
            type: "tip",
            label: "Exemple de budget pour cinq personnes",
            text: "PromptHub Team coûte 100 $ US par mois pour cinq utilisateurs. Avec Braintrust Pro, les abonnements atteignent 349 $ US par mois, hors dépassements et coûts d'API.",
          },
        ],
      },
      faqSection: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Quelle est la principale différence entre Braintrust et PromptHub ?",
            a: "Braintrust est centré sur la mesure de la qualité avec expériences, évaluateurs et journaux. PromptHub est centré sur le stockage et le versionnage des prompts. PromptHub propose aussi des évaluations dans l'offre Team, mais part de la bibliothèque de prompts.",
          },
          {
            q: "Promptfoo est-il vraiment gratuit ?",
            a: "L'édition Community est gratuite et sous licence MIT. Promptfoo vend aussi des offres Enterprise et On-Premise, et vous payez les appels d'API de vos tests aux fournisseurs de modèles.",
          },
          {
            q: "Vellum est-elle toujours une plateforme de gestion de prompts ?",
            a: "Sa documentation développeur reste en ligne, mais vellum.ai met désormais en avant un assistant personnel d'IA, et nous n'avons pas trouvé de tarif public pour la plateforme de prompts. Vérifiez sa situation avant de démarrer un projet.",
          },
          {
            q: "Quels outils gèrent le versionnage des prompts ?",
            a: "PromptHub propose un versionnage de type Git avec branches et merge requests. Braintrust versionne les prompts et les affecte à des environnements. Vellum documente des étiquettes de version pour les déploiements. Avec Promptfoo, vous versionnez les fichiers dans Git.",
          },
          {
            q: "Quels outils permettent de relire ou d'approuver les changements de prompts ?",
            a: "PromptHub propose des merge requests et peut lancer des contrôles à chaque merge. Avec Promptfoo, vous utilisez la relecture des pull requests. Pour une validation formelle, consultez la documentation de chaque éditeur.",
          },
          {
            q: "Comment exécuter Promptfoo dans GitHub Actions ?",
            a: "Ajoutez la configuration au dépôt puis l'étape promptfoo/promptfoo-action à un workflow. Elle lance l'évaluation sur les pull requests et publie les résultats en commentaire.",
          },
          {
            q: "Existe-t-il des alternatives à ces quatre outils ?",
            a: "Oui. Arize Phoenix propose traçage et évaluation auto-hébergeables sous Elastic License 2.0. Confident AI a une offre gratuite et une offre Starter à 200 $ US par mois. Galileo, un autre éditeur d'évaluation, a été [racheté par Cisco](https://www.cisco.com/site/us/en/about/corporate-development/acquisitions/galileo/index.html) en mai 2026.",
          },
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Lectures associées",
        items: [
          "[GPT, Claude ou Gemini : comment choisir](/fr/prompt-engineering/gpt-claude-or-gemini-how-to-pick-the-right-model) — choisir le modèle avant l'outil",
          "[Outils d'optimisation de prompts pour les équipes](/fr/prompt-engineering/best-prompt-optimization-tools-for-teams) — d'autres options pour les équipes",
          "[Évaluer la qualité d'un prompt](/fr/prompt-engineering/how-to-evaluate-prompt-quality) — méthodes pour mesurer les réponses",
          "[Chaînage de prompts](/fr/prompt-engineering/prompt-chaining) — des flux en plusieurs étapes à tester",
          "[Optimisation manuelle ou automatisée](/fr/prompt-engineering/manual-vs-automated-prompt-optimization) — quand ajuster à la main",
          "[Métriques d'évaluation des prompts](/fr/prompt-engineering/prompt-evaluation-metrics) — exactitude, pertinence et latence",
        ],
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Braintrust Pricing](https://www.braintrust.dev/pricing) — offres, tarifs et limites",
          "[Braintrust Security](https://www.braintrust.dev/docs/security) — déclaration de sécurité",
          "[Braintrust MCP](https://docs.braintrust.dev/integrations/developer-tools/mcp) — intégration MCP",
          "[PromptHub Pricing](https://www.prompthub.us/pricing) — offres et fonctions",
          "[PromptHub](https://www.prompthub.us/) — versionnage, pipelines et API",
          "[Introducing Vellum (Vellum blog)](https://www.vellum.ai/blog/introducing-vellum) — annonce de l'assistant personnel",
          "[Vellum Personal Assistant Platform Shutdown](https://www.vellum.ai/vellum-assistant-platform-shutdown) — dates d'arrêt de la plateforme d'assistants hébergés",
          "[Vellum Docs](https://docs.vellum.ai) — documentation développeur",
          "[Vellum Docs: Managing Releases](https://docs.vellum.ai/product/deployments/managing-releases) — tests A/B avec étiquettes de version",
          "[Promptfoo Pricing](https://www.promptfoo.dev/pricing/) — offres et limites",
          "[Promptfoo on GitHub](https://github.com/promptfoo/promptfoo) — code source et licence MIT",
          "[OpenAI to acquire Promptfoo](https://openai.com/index/openai-to-acquire-promptfoo/) — annonce de l'acquisition",
          "[PromptQuorum Features](https://www.promptquorum.com/features) — fonctions du produit",
          "[Arize Phoenix on GitHub](https://github.com/Arize-ai/phoenix) — licence",
          "[Confident AI Pricing](https://www.confident-ai.com/pricing) — offres et tarifs",
          "[Cisco: Galileo acquisition](https://www.cisco.com/site/us/en/about/corporate-development/acquisitions/galileo/index.html) — finalisation du rachat de Galileo",
        ],
      },
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Braintrust vs PromptHub vs Vellum vs Promptfoo (2026)",
      description: "Braintrust, PromptHub, Vellum et Promptfoo comparés : évaluation, versionnage des prompts, CI/CD et tarifs. Vellum met désormais en avant un assistant.",
      datePublished: "2026-04-10",
      dateModified: "2026-12-11",
      author: authorPerson(),
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com",
      },
      url: "https://www.promptquorum.com/fr/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo",
      inLanguage: "fr",
      about: [
        {
          "@type": "Thing",
          name: "Gestion de prompts",
        },
        {
          "@type": "Thing",
          name: "Évaluation de LLM",
        },
        {
          "@type": "SoftwareApplication",
          name: "Braintrust",
        },
        {
          "@type": "SoftwareApplication",
          name: "PromptHub",
        },
        {
          "@type": "SoftwareApplication",
          name: "Vellum",
        },
        {
          "@type": "SoftwareApplication",
          name: "Promptfoo",
        },
      ],
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: [
          ".article-intro",
          ".key-takeaways",
        ],
      },
    },
    itemListSchema: {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Comparatif des outils de gestion de prompts",
      numberOfItems: 5,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Braintrust",
          description: "Évaluation, journaux / Gratuit / 249 $ mois / Mesurer la qualité",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "PromptHub",
          description: "Versionnage / Gratuit / 12 $ / 20 $ / Bibliothèque commune",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Vellum",
          description: "Flux de prompts / Non publié / Vérifier le statut",
        },
        {
          "@type": "ListItem",
          position: 4,
          name: "Promptfoo",
          description: "Tests de prompts / Gratuit / sur devis / Développeurs",
        },
        {
          "@type": "ListItem",
          position: 5,
          name: "PromptQuorum",
          description: "Comparer les modèles / Bêta gratuite / Choisir un modèle",
        },
      ],
      inLanguage: "fr",
      url: "https://www.promptquorum.com/fr/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo",
    },
  },
  ja: {
    theme: "ツール比較",
    designSkin: "hub",
    heroImage: "/images/braintrust-vs-prompthub-vs-vellum-overview-hero-ja.webp",
    title: "Braintrust・PromptHubなど4種比較 2026",
    seoTitle: "Braintrust・PromptHubなど4種比較 2026",
    intro: "**Braintrustはホスト型の評価・ログ基盤、PromptHubはGit風のバージョン管理を備えたプロンプトライブラリ、PromptfooはCI/CD向けのオープンソースのテストツールです。Vellumは現在、個人向けAIアシスタントを前面に出しているため、新規プロジェクトでプロンプト基盤を選ぶ前に提供元へ確認してください。** この比較は各社のドキュメントと料金ページに基づくもので、実機テストは行っていません。",
    metaDescription: "Braintrust、PromptHub、Vellum、Promptfooを比較。評価、プロンプトのバージョン管理、CI/CD、料金を各社の公開情報で整理。Vellumは現在、個人向けアシスタントを前面に出しています。",
    ogTitle: "Braintrust vs PromptHub vs Vellum vs Promptfoo：2026年の変化",
    ogDescription: "PromptfooはOpenAI傘下に、Vellumは方向転換、PromptHubはTeamプランで評価に対応。料金と比較表つき。",
    twitterTitle: "Braintrust vs PromptHub vs Vellum vs Promptfoo：2026年の変化",
    twitterDescription: "PromptfooはOpenAI傘下に、Vellumは方向転換、PromptHubはTeamプランで評価に対応。料金と比較表つき。",
    publishDate: "2026-04-10",
    dateModified: "2026-12-11",
    readTime: "8分で読める",
    educationalLevel: "Intermediate",
    audience: "プロンプト管理ツールを選ぶプロンプトエンジニアと開発マネージャー",
    primaryTerm: "プロンプト管理ツール",
    aboutTopics: [
      "プロンプト管理",
      "LLM評価",
      "プロンプトのバージョン管理",
    ],
    freshness_tier: "semi_annual",
    next_refresh_due: "2027-06-11",
    toc: [
      {
        label: "4つのツールはそれぞれ異なる課題を解決する",
        anchor: "#what-is",
      },
      {
        label: "比較は各社ドキュメントに基づく5つの基準で行う",
        anchor: "#evaluation-criteria",
      },
      {
        label: "Braintrustは評価と本番ログをまとめて扱う",
        anchor: "#braintrust",
      },
      {
        label: "PromptHubはブランチとマージリクエストでプロンプトを管理する",
        anchor: "#prompthub",
      },
      {
        label: "Vellumは公開上の軸足を個人向けアシスタントに移した",
        anchor: "#vellum",
      },
      {
        label: "PromptfooはオープンソースのプロンプトテストをCI/CDで実行する",
        anchor: "#promptfoo",
      },
      {
        label: "PromptQuorumはツール選定の前にモデルを比較する",
        anchor: "#promptquorum",
      },
      {
        label: "Braintrust、PromptHub、Vellum、Promptfooの比較表",
        anchor: "#comparison-table",
      },
      {
        label: "適したツールはチームのタイプで決まる",
        anchor: "#which-tool",
      },
      {
        label: "ツール選びの失敗は5つのパターンに多い",
        anchor: "#common-mistakes",
      },
      {
        label: "6つの手順で根拠のある選択ができる",
        anchor: "#how-to-choose",
      },
      {
        label: "よくある質問",
        anchor: "#faq",
      },
      {
        label: "関連記事",
        anchor: "#related-reading",
      },
      {
        label: "出典",
        anchor: "#sources",
      },
    ],
    quickFacts: [
      "Braintrust：Starterプランは無料、Proは月額249米ドル",
      "PromptHub：無料プランあり。Proは月額12米ドル、Teamは1ユーザー月額20米ドル",
      "Promptfoo：MITライセンスの無料Community版と個別見積もりのEnterprise版。OpenAIが2026年3月9日に買収を発表",
      "Vellum：公式サイトは現在、個人向けAIアシスタントを紹介。プロンプト基盤の公開料金は確認できませんでした",
      "PromptQuorum（当社製品）：1つのプロンプトを25以上のAIサービスで比較できる無料ベータ版",
    ],
    sections: {
      keyTakeaways: {
        id: "key-takeaways",
        isTldr: true,
        items: [
          "実験・スコアラー・本番ログをホスト環境でまとめたいならBraintrust。",
          "開発者以外もバージョン管理されたプロンプトライブラリを使うならPromptHub。",
          "サブスクリプションなしでGitとCIにプロンプトテストを置くならPromptfoo。",
          "Vellumは2026年に公開上の方向性を変えたため、新規採用の前にプロンプト基盤の状況を確認してください。",
          "多くのチームは1つのツールで始め、明確な不足が出てから2つ目を追加できます。",
        ],
      },
      whatIs: {
        id: "what-is",
        title: "4つのツールはそれぞれ異なる課題を解決する",
        content: [
          "**Braintrust、PromptHub、Vellum、Promptfooは機能が重なりますが、出発点が違います。** Braintrustは出力品質の測定、PromptHubは保存とバージョン管理、Vellumの開発者向け基盤はプロンプトワークフローの構築とデプロイ、Promptfooは自動テストが中心です。",
          "より広い比較は[プロンプトエンジニアリングツール](/ja/prompt-engineering/best-prompt-engineering-tools-2026)と[チーム向けプロンプト最適化ツール](/ja/prompt-engineering/best-prompt-optimization-tools-for-teams)を参照してください。",
        ],
        snippets: [
          {
            type: "in-one-sentence",
            text: "Braintrustは測定、PromptHubはバージョン管理、PromptfooはCIでのテストを担い、Vellumは公開上の軸足を個人向けアシスタントに移しました。",
          },
          {
            type: "in-plain-terms",
            text: "Promptfooは自動テスト、PromptHubはプロンプトの共有保管庫、Braintrustは品質ダッシュボードのようなものです。",
          },
        ],
      },
      evaluationCriteria: {
        id: "evaluation-criteria",
        title: "比較は各社ドキュメントに基づく5つの基準で行う",
        content: [
          "**共同作業、実験、評価、CI/CD連携、公開料金の5点を各社の公式ページで比較しました。** 実際の操作テストは行っていません。",
        ],
        columns: [
          "基準",
          "確認する点",
        ],
        rows: [
          {
            "基準": "共同作業",
            "確認する点": "共有ワークスペース、権限、変更レビュー",
          },
          {
            "基準": "実験",
            "確認する点": "バリアントの並列比較や実トラフィックでの比較",
          },
          {
            "基準": "評価",
            "確認する点": "自動スコアラー、LLMによる判定、独自コード",
          },
          {
            "基準": "CI/CD",
            "確認する点": "コマンドライン、API、プルリクエストの検査",
          },
          {
            "基準": "料金",
            "確認する点": "公開プランと利用上限",
          },
        ],
      },
      braintrust: {
        id: "braintrust",
        title: "Braintrustは評価と本番ログをまとめて扱う",
        content: [
          "**Braintrustは、評価の実行、本番トレースの記録、実験の比較を行うホスト型プラットフォームです。** 無料のStarterプランは処理データ1GB、月10,000スコア、データ保持14日、ユーザー数無制限です。Proは月額249米ドルで、5GB、50,000スコア、30日保持を含み、超過分は追加料金です（[料金](https://www.braintrust.dev/pricing)）。",
          "スコアラーは既製のAutoevals、LLMによる判定、独自コードから選べます。プロンプトはバージョン管理され、環境に割り当てられます。指標については[プロンプト評価指標](/ja/prompt-engineering/prompt-evaluation-metrics)を参照してください。",
        ],
        items: [
          "Loop：本番トレースからデータセットとスコアラーを作る組み込みアシスタント",
          "Claude CodeやCursorなどから使える[ホスト型MCPサーバー](https://docs.braintrust.dev/integrations/developer-tools/mcp)",
          "CIで評価を実行するGitHub Action `braintrustdata/eval-action`",
          "ロールベースのアクセス制御：Proは基本ロール、Enterpriseはカスタムロール（Starterにはなし）",
          "SOC 2 Type II（[Braintrustの公表](https://www.braintrust.dev/docs/security)による）",
        ],
        callouts: [
          {
            type: "tip",
            label: "利用上限を確認する",
            text: "請求は月額料金だけではありません。プランを選ぶ前に、トレースのデータ量とスコア数を見積もってください。",
          },
        ],
      },
      prompthub: {
        id: "prompthub",
        title: "PromptHubはブランチとマージリクエストでプロンプトを管理する",
        content: [
          "**PromptHubは、プロンプトを保存・バージョン管理・共有するWebプラットフォームです。** ブランチ、マージリクエスト、REST APIを備えたGit風の管理ができ、開発者でなくてもブラウザで編集できます。",
          "Freeプランは公開プロンプトのみで月2,000リクエストです。Pro（月額12米ドル、1ユーザー）は非公開プロンプトと10,000リクエスト、Team（1ユーザー月額20米ドル）は50,000リクエストに加え、評価と、コミットやマージごとに検査するパイプラインを含みます。年払いは割安で、Enterpriseは個別見積もりです（[料金](https://www.prompthub.us/pricing)）。",
        ],
      },
      vellum: {
        id: "vellum",
        title: "Vellumは公開上の軸足を個人向けアシスタントに移した",
        content: [
          "**Vellumはプロンプトの構築・評価・デプロイ基盤として知られていましたが、2026年5月に[個人向けAIアシスタントを発表](https://www.vellum.ai/blog/introducing-vellum)し、現在vellum.aiはこの製品を紹介しています。** また、[ホスト型アシスタント基盤の終了を告知](https://www.vellum.ai/vellum-assistant-platform-shutdown)しており、クラウド上のアシスタントは2026年11月7日から停止され、ダウンロードは2026年12月13日に締め切られます。",
          "プロンプト、ワークフロー、評価、デプロイの[開発者向けドキュメント](https://docs.vellum.ai)は公開されたままで、終了の告知はこの基盤に触れていません。公開料金や今後についての説明は確認できませんでした。採用する前に書面で確認してください。",
          "A/Bテストについて、Vellumのドキュメントは[バリアントごとのリリースタグ](https://docs.vellum.ai/product/deployments/managing-releases)を使い、トラフィックの振り分けは自分のアプリ側で行う方法を説明しています。",
        ],
      },
      promptfoo: {
        id: "promptfoo",
        title: "PromptfooはオープンソースのプロンプトテストをCI/CDで実行する",
        content: [
          "**Promptfooは、プロンプトのテストケースを1つまたは複数のモデルに対して実行するオープンソースのコマンドラインツールです。** テストをYAMLで定義してGitで管理し、[Promptfoo GitHub Action](https://www.promptfoo.dev/docs/integrations/github-action/)でプルリクエストごとに実行できます。",
          "Community版はMITライセンスで無料、レッドチーミングのプローブは月10,000件までです。EnterpriseとOn-Premiseは個別見積もりで、チーム共有、SSO、サポートが加わります（[料金](https://www.promptfoo.dev/pricing/)）。OpenAIは2026年3月9日に[買収を発表](https://openai.com/index/openai-to-acquire-promptfoo/)し、プロジェクトはオープンソースのままとしています。モデルのAPI料金は別途かかります。",
        ],
        codeBlock: "prompts:\n  - \"3つの箇条書きで要約してください: {{text}}\"\nproviders:\n  - openai:gpt-5.6\n  - anthropic:claude-opus-4-7\ntests:\n  - vars:\n      text: \"長い文書...\"\n    assert:\n      - type: llm-rubric\n        value: \"箇条書きがちょうど3つ\"",
        codeLanguage: "yaml",
        callouts: [
          {
            type: "tip",
            label: "1回の実行コストを確認する",
            text: "テストケースごとにモデルを呼び出します。毎回のプルリクエストで実行する前に、ケース数×プロバイダー数で見積もってください。",
          },
        ],
      },
      promptquorum: {
        id: "promptquorum",
        title: "PromptQuorumはツール選定の前にモデルを比較する",
        content: [
          "**当社の[PromptQuorum](/ja/features)は、1つのプロンプトを25以上のAIサービスに送り、特定モデル向けのテストを作る前に回答を比較できます。** ベータ期間中は無料です。",
          "個人利用向けの設計で、チーム共有ワークスペースやCI/CD連携はないため、上の4ツールの代わりにはなりません。",
        ],
        items: [
          "25以上のAIサービス（自動送信とコピー＆ペースト）",
          "OllamaやLM Studioなどを通じたローカルモデル",
          "9種類の組み込みプロンプトフレームワーク",
          "回答の並列表示とコンセンサス分析",
        ],
      },
      comparisonTable: {
        id: "comparison-table",
        title: "Braintrust、PromptHub、Vellum、Promptfooの比較表",
        content: [
          "**5つの基準すべてで先行するツールはありません。** 料金は各社が公開する米ドル価格です。",
        ],
        columns: [
          "ツール",
          "主な用途",
          "共同作業",
          "CI/CD",
          "料金",
          "向いている用途",
        ],
        rows: [
          {
            "ツール": "[Braintrust](https://www.braintrust.dev)",
            "主な用途": "評価・ログ",
            "共同作業": "共有プロジェクト",
            "CI/CD": "GitHub Action",
            "料金": "無料 / 月$249",
            "向いている用途": "品質の測定",
          },
          {
            "ツール": "[PromptHub](https://www.prompthub.us)",
            "主な用途": "バージョン管理",
            "共同作業": "ブランチ・マージ",
            "CI/CD": "パイプライン（Team）",
            "料金": "無料 / $12 / $20",
            "向いている用途": "共有ライブラリ",
          },
          {
            "ツール": "[Vellum](https://docs.vellum.ai)",
            "主な用途": "ワークフロー",
            "共同作業": "共有ワークスペース",
            "CI/CD": "API・SDK",
            "料金": "非公開",
            "向いている用途": "先に状況確認",
          },
          {
            "ツール": "[Promptfoo](https://www.promptfoo.dev)",
            "主な用途": "テスト",
            "共同作業": "Git経由",
            "CI/CD": "GitHub Action",
            "料金": "無料 / 見積もり",
            "向いている用途": "開発チーム",
          },
          {
            "ツール": "[PromptQuorum](https://www.promptquorum.com)",
            "主な用途": "モデル比較",
            "共同作業": "個人向け",
            "CI/CD": "なし",
            "料金": "無料ベータ",
            "向いている用途": "モデル選び",
          },
        ],
      },
      whichTool: {
        id: "which-tool",
        title: "適したツールはチームのタイプで決まる",
        content: [
          "**最大の課題と、実際に使う人に合わせて選びます。**",
          "担当とレビューのルールは[小規模チームのプロンプトエンジニアリング](/ja/prompt-engineering/prompt-engineering-setup-small-teams)を参照してください。",
        ],
        numberedItems: [
          {
            title: "品質を測定したい開発チーム：Braintrust",
            whyItMatters: "実験、スコアラー、本番ログを一か所で扱えます。",
          },
          {
            title: "プロンプトを編集するコンテンツ・製品チーム：PromptHub",
            whyItMatters: "ブラウザで編集でき、履歴が残ります。",
          },
          {
            title: "リグレッションを防ぎたい開発・基盤チーム：Promptfoo",
            whyItMatters: "テストをGitで管理し、プルリクエストで実行できます。",
          },
          {
            title: "Vellumの既存ユーザー：今後の方針を確認する",
            whyItMatters: "サポートとエクスポート方法を問い合わせ、プロンプトとテストの控えを保存してください。",
          },
          {
            title: "モデルを選びたい個人：PromptQuorum",
            whyItMatters: "まず複数モデルの回答を比較します。",
          },
        ],
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "ツール選びの失敗は5つのパターンに多い",
        mistakes: [
          {
            mistake: "複数のツールを一度に契約する",
            problem: "重複機能に支払い、どの結果を信じるか分からなくなります。",
            fix: "1つで始め、不足を言葉にできてから追加します。",
          },
          {
            mistake: "無料プランを試さない",
            problem: "利用量を知らないまま支払うことになります。",
            fix: "まずPromptfooか無料プランで自分のプロンプトを試します。",
          },
          {
            mistake: "知名度で選ぶ",
            problem: "実際の担当者が使えない、または使わない結果になります。",
            fix: "誰がプロンプトを書き、誰がテストを書くかを先に決めます。",
          },
          {
            mistake: "評価データセットがない",
            problem: "変更が改善かどうか、どのツールでも判断できません。",
            fix: "実際の入力と期待結果を20〜50件集めます。",
          },
          {
            mistake: "提供元の状況を確認しない",
            problem: "製品は買収や方向転換があります。",
            fix: "最近の発表を読み、プロンプトを書き出せることを確認します。",
          },
        ],
      },
      howToChoose: {
        id: "how-to-choose",
        title: "6つの手順で根拠のある選択ができる",
        numberedItems: [
          "最大の課題（品質、バージョン管理、リグレッション）を特定する。",
          "誰が使うか（開発者、非開発者、両方）を決める。",
          "期待結果つきのテスト入力を20〜50件用意する。",
          "無料プランや無料版を自分のプロンプトで試す。",
          "ユーザー数、リクエスト、データ量、API料金から月額を見積もる。",
          "データの扱い、エクスポート、提供元の現状を確認してから契約する。",
        ],
        callouts: [
          {
            type: "tip",
            label: "5人チームの予算例",
            text: "PromptHub Teamは5人で月額100米ドルです。Braintrust Proを加えると基本料金は月額349米ドルで、超過料金とモデルのAPI料金は別です。",
          },
        ],
      },
      faqSection: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "BraintrustとPromptHubの主な違いは？",
            a: "Braintrustは実験、スコアラー、ログで出力品質を測ることが中心です。PromptHubはプロンプトの保存とバージョン管理が中心です。PromptHubもTeamプランで評価に対応しますが、出発点はプロンプトライブラリです。",
          },
          {
            q: "Promptfooは本当に無料ですか？",
            a: "Community版は無料でMITライセンスです。有料のEnterpriseとOn-Premiseもあり、テストで使うモデルのAPI料金は別途かかります。",
          },
          {
            q: "Vellumは今もプロンプト管理プラットフォームですか？",
            a: "開発者向けドキュメントは公開されていますが、vellum.aiは現在、個人向けAIアシスタントを紹介しており、プロンプト基盤の公開料金は確認できませんでした。新規採用の前に提供元へ確認してください。",
          },
          {
            q: "プロンプトのバージョン管理ができるツールは？",
            a: "PromptHubはブランチとマージリクエストを備えたGit風の管理ができます。Braintrustはプロンプトをバージョン管理して環境に割り当てます。Vellumはデプロイ用のリリースタグを文書化しています。PromptfooではファイルをGitで管理します。",
          },
          {
            q: "プロンプト変更のレビューや承認ができるツールは？",
            a: "PromptHubはマージリクエストを備え、マージのたびに検査を実行できます。Promptfooではプルリクエストのレビューを使います。正式な承認手順が必要な場合は各社のドキュメントを確認してください。",
          },
          {
            q: "PromptfooをGitHub Actionsで実行するには？",
            a: "設定ファイルをリポジトリに置き、ワークフローにpromptfoo/promptfoo-actionを追加します。プルリクエストで評価を実行し、結果をコメントに投稿します。",
          },
          {
            q: "この4つ以外の選択肢はありますか？",
            a: "あります。Arize PhoenixはElastic License 2.0のもとでセルフホストできるトレースと評価の基盤です。Confident AIは無料プランと月額200米ドルのStarterプランがあります。評価ツールのGalileoは2026年5月に[Ciscoに買収されました](https://www.cisco.com/site/us/en/about/corporate-development/acquisitions/galileo/index.html)。",
          },
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[GPT・Claude・Geminiの選び方](/ja/prompt-engineering/gpt-claude-or-gemini-how-to-pick-the-right-model) — ツールの前にモデルを選ぶ",
          "[チーム向けプロンプト最適化ツール](/ja/prompt-engineering/best-prompt-optimization-tools-for-teams) — その他の選択肢",
          "[プロンプト品質の評価方法](/ja/prompt-engineering/how-to-evaluate-prompt-quality) — 出力を測る方法",
          "[プロンプトチェーン](/ja/prompt-engineering/prompt-chaining) — テストが役立つ多段階の処理",
          "[手動と自動のプロンプト最適化](/ja/prompt-engineering/manual-vs-automated-prompt-optimization) — 手作業が向く場面",
          "[プロンプト評価指標](/ja/prompt-engineering/prompt-evaluation-metrics) — 正確性、関連性、レイテンシ",
        ],
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[Braintrust Pricing](https://www.braintrust.dev/pricing) — プラン、料金、利用上限",
          "[Braintrust Security](https://www.braintrust.dev/docs/security) — セキュリティに関する説明",
          "[Braintrust MCP](https://docs.braintrust.dev/integrations/developer-tools/mcp) — MCP連携",
          "[PromptHub Pricing](https://www.prompthub.us/pricing) — プランと機能",
          "[PromptHub](https://www.prompthub.us/) — バージョン管理、パイプライン、API",
          "[Introducing Vellum (Vellum blog)](https://www.vellum.ai/blog/introducing-vellum) — 個人向けアシスタントの発表",
          "[Vellum Personal Assistant Platform Shutdown](https://www.vellum.ai/vellum-assistant-platform-shutdown) — ホスト型アシスタント基盤の終了日程",
          "[Vellum Docs](https://docs.vellum.ai) — 開発者向けドキュメント",
          "[Vellum Docs: Managing Releases](https://docs.vellum.ai/product/deployments/managing-releases) — リリースタグによるA/Bテスト",
          "[Promptfoo Pricing](https://www.promptfoo.dev/pricing/) — プランと上限",
          "[Promptfoo on GitHub](https://github.com/promptfoo/promptfoo) — ソースコードとMITライセンス",
          "[OpenAI to acquire Promptfoo](https://openai.com/index/openai-to-acquire-promptfoo/) — 買収の発表",
          "[PromptQuorum Features](https://www.promptquorum.com/features) — 製品の機能",
          "[Arize Phoenix on GitHub](https://github.com/Arize-ai/phoenix) — ライセンス",
          "[Confident AI Pricing](https://www.confident-ai.com/pricing) — プランと料金",
          "[Cisco: Galileo acquisition](https://www.cisco.com/site/us/en/about/corporate-development/acquisitions/galileo/index.html) — Galileo買収の完了",
        ],
      },
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Braintrust・PromptHubなど4種比較 2026",
      description: "Braintrust、PromptHub、Vellum、Promptfooを比較。評価、プロンプトのバージョン管理、CI/CD、料金を各社の公開情報で整理。Vellumは現在、個人向けアシスタントを前面に出しています。",
      datePublished: "2026-04-10",
      dateModified: "2026-12-11",
      author: authorPerson(),
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com",
      },
      url: "https://www.promptquorum.com/ja/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo",
      inLanguage: "ja",
      about: [
        {
          "@type": "Thing",
          name: "プロンプト管理",
        },
        {
          "@type": "Thing",
          name: "LLM評価",
        },
        {
          "@type": "SoftwareApplication",
          name: "Braintrust",
        },
        {
          "@type": "SoftwareApplication",
          name: "PromptHub",
        },
        {
          "@type": "SoftwareApplication",
          name: "Vellum",
        },
        {
          "@type": "SoftwareApplication",
          name: "Promptfoo",
        },
      ],
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: [
          ".article-intro",
          ".key-takeaways",
        ],
      },
    },
    itemListSchema: {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "プロンプト管理ツール比較",
      numberOfItems: 5,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Braintrust",
          description: "評価・ログ / 無料 / 月$249 / 品質の測定",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "PromptHub",
          description: "バージョン管理 / 無料 / $12 / $20 / 共有ライブラリ",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Vellum",
          description: "ワークフロー / 非公開 / 先に状況確認",
        },
        {
          "@type": "ListItem",
          position: 4,
          name: "Promptfoo",
          description: "テスト / 無料 / 見積もり / 開発チーム",
        },
        {
          "@type": "ListItem",
          position: 5,
          name: "PromptQuorum",
          description: "モデル比較 / 無料ベータ / モデル選び",
        },
      ],
      inLanguage: "ja",
      url: "https://www.promptquorum.com/ja/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo",
    },
  },
  zh: {
    theme: "工具比较",
    designSkin: "hub",
    heroImage: "/images/braintrust-vs-prompthub-vs-vellum-overview-hero-zh.webp",
    title: "Braintrust与PromptHub等四款工具对比 2026",
    seoTitle: "Braintrust与PromptHub等四款工具对比 2026",
    intro: "**Braintrust 是托管式评测与日志平台，PromptHub 是带 Git 式版本管理的提示词库，Promptfoo 是用于 CI/CD 的开源测试工具。Vellum 目前主推个人 AI 助手，因此在新项目中选用其提示词平台之前，请先向厂商确认。** 本文依据各厂商的文档和价格页整理，未做实际上手测试。",
    metaDescription: "对比 Braintrust、PromptHub、Vellum 和 Promptfoo：评测能力、提示词版本管理、CI/CD 集成与价格，均依据各厂商公开资料整理。Vellum 官网目前主推个人 AI 助手。",
    ogTitle: "Braintrust、PromptHub、Vellum、Promptfoo：2026 年有哪些变化",
    ogDescription: "Promptfoo 已并入 OpenAI，Vellum 转向，PromptHub 在 Team 套餐提供评测。附价格与对比表。",
    twitterTitle: "Braintrust、PromptHub、Vellum、Promptfoo：2026 年有哪些变化",
    twitterDescription: "Promptfoo 已并入 OpenAI，Vellum 转向，PromptHub 在 Team 套餐提供评测。附价格与对比表。",
    publishDate: "2026-04-10",
    dateModified: "2026-12-11",
    readTime: "阅读约8分钟",
    educationalLevel: "Intermediate",
    audience: "选择提示词管理工具的提示词工程师和研发经理",
    primaryTerm: "提示词管理工具",
    aboutTopics: [
      "提示词管理",
      "LLM 评测",
      "提示词版本管理",
    ],
    freshness_tier: "semi_annual",
    next_refresh_due: "2027-06-11",
    toc: [
      {
        label: "四款工具解决的是不同的问题",
        anchor: "#what-is",
      },
      {
        label: "本次对比依据厂商文档中的五项标准",
        anchor: "#evaluation-criteria",
      },
      {
        label: "Braintrust 把评测与生产日志放在一起",
        anchor: "#braintrust",
      },
      {
        label: "PromptHub 用分支和合并请求管理提示词版本",
        anchor: "#prompthub",
      },
      {
        label: "Vellum 已把对外重心转向个人助手",
        anchor: "#vellum",
      },
      {
        label: "Promptfoo 在 CI/CD 中运行开源提示词测试",
        anchor: "#promptfoo",
      },
      {
        label: "PromptQuorum 帮你在选工具前先对比模型",
        anchor: "#promptquorum",
      },
      {
        label: "Braintrust、PromptHub、Vellum 与 Promptfoo 并排对比",
        anchor: "#comparison-table",
      },
      {
        label: "团队类型决定哪款工具合适",
        anchor: "#which-tool",
      },
      {
        label: "多数选型失误来自五个常见错误",
        anchor: "#common-mistakes",
      },
      {
        label: "六个步骤做出有依据的选择",
        anchor: "#how-to-choose",
      },
      {
        label: "常见问题",
        anchor: "#faq",
      },
      {
        label: "相关阅读",
        anchor: "#related-reading",
      },
      {
        label: "参考来源",
        anchor: "#sources",
      },
    ],
    quickFacts: [
      "Braintrust：Starter 套餐免费，Pro 为每月 249 美元",
      "PromptHub：有免费套餐；Pro 每月 12 美元；Team 每用户每月 20 美元",
      "Promptfoo：MIT 许可的免费 Community 版，另有定制报价的 Enterprise 版；OpenAI 于 2026 年 3 月 9 日宣布收购",
      "Vellum：官网目前主推个人 AI 助手；我们未找到提示词平台的公开价格",
      "PromptQuorum（本站自有产品）：免费测试版，可在 25+ 个 AI 服务上对比同一提示词",
    ],
    sections: {
      keyTakeaways: {
        id: "key-takeaways",
        isTldr: true,
        items: [
          "想在一个托管平台上管理实验、评分器和生产日志，选 Braintrust。",
          "非开发人员也需要共享、带版本记录的提示词库，选 PromptHub。",
          "开发者想在 Git 和 CI 中做提示词测试且不订阅服务，选 Promptfoo。",
          "新项目选用 Vellum 之前，请确认其提示词平台的现状：该公司在 2026 年改变了对外主打方向。",
          "很多团队可以先用一款工具，出现明确缺口后再加第二款。",
        ],
      },
      whatIs: {
        id: "what-is",
        title: "四款工具解决的是不同的问题",
        content: [
          "**Braintrust、PromptHub、Vellum 和 Promptfoo 功能有重叠，但出发点不同。** Braintrust 从衡量输出质量出发，PromptHub 从存储和版本管理出发，Vellum 的开发者平台从构建和部署提示词工作流出发，Promptfoo 从自动化测试出发。",
          "更全面的介绍见[提示工程工具](/zh/prompt-engineering/best-prompt-engineering-tools-2026)和[团队提示词优化工具](/zh/prompt-engineering/best-prompt-optimization-tools-for-teams)。",
        ],
        snippets: [
          {
            type: "in-one-sentence",
            text: "Braintrust 负责评测，PromptHub 负责版本管理，Promptfoo 在 CI 中做测试，Vellum 则把对外重心转向了个人助手。",
          },
          {
            type: "in-plain-terms",
            text: "可以把 Promptfoo 看作自动化测试，PromptHub 看作提示词的共享仓库，Braintrust 看作质量仪表盘。",
          },
        ],
      },
      evaluationCriteria: {
        id: "evaluation-criteria",
        title: "本次对比依据厂商文档中的五项标准",
        content: [
          "**我们依据各厂商官方页面对比协作、实验、评测、CI/CD 集成和公开价格五项。** 未进行实际操作测试。",
        ],
        columns: [
          "标准",
          "需要确认的内容",
        ],
        rows: [
          {
            "标准": "协作",
            "需要确认的内容": "共享工作区、角色权限、变更审查",
          },
          {
            "标准": "实验",
            "需要确认的内容": "并排对比版本或在真实流量上对比",
          },
          {
            "标准": "评测",
            "需要确认的内容": "自动评分器、LLM 评判、自定义代码",
          },
          {
            "标准": "CI/CD",
            "需要确认的内容": "命令行、API、拉取请求检查",
          },
          {
            "标准": "价格",
            "需要确认的内容": "公开套餐和用量上限",
          },
        ],
      },
      braintrust: {
        id: "braintrust",
        title: "Braintrust 把评测与生产日志放在一起",
        content: [
          "**Braintrust 是用于运行评测、记录生产追踪数据和对比实验的托管平台。** 免费的 Starter 套餐包含 1 GB 处理数据、每月 10,000 次评分、14 天数据保留和不限用户数。Pro 每月 249 美元，包含 5 GB、50,000 次评分和 30 天保留期，超出部分另行计费（[价格](https://www.braintrust.dev/pricing)）。",
          "评分器可以使用现成的 Autoevals、LLM 评判或自己编写的代码。提示词有版本记录，并可分配到不同环境。指标说明见[提示词评测指标](/zh/prompt-engineering/prompt-evaluation-metrics)。",
        ],
        items: [
          "Loop：内置助手，可根据生产追踪数据生成数据集和评分器",
          "供 Claude Code、Cursor 等工具使用的[托管 MCP 服务器](https://docs.braintrust.dev/integrations/developer-tools/mcp)",
          "在 CI 中运行评测的 GitHub Action `braintrustdata/eval-action`",
          "基于角色的访问控制：Pro 提供基础角色，Enterprise 提供自定义角色；Starter 不提供",
          "SOC 2 Type II（[据 Braintrust 说明](https://www.braintrust.dev/docs/security)）",
        ],
        callouts: [
          {
            type: "tip",
            label: "先核对用量上限",
            text: "账单不只是月费。选套餐之前，先估算会产生多少追踪数据和评分次数。",
          },
        ],
      },
      prompthub: {
        id: "prompthub",
        title: "PromptHub 用分支和合并请求管理提示词版本",
        content: [
          "**PromptHub 是用于存储、管理版本和分享提示词的网页平台。** 它提供带分支、合并请求和 REST API 的 Git 式版本管理，非开发人员也能在浏览器中编辑。",
          "Free 套餐只支持公开提示词，每月 2,000 次请求。Pro（每月 12 美元，单用户）增加私有提示词和 10,000 次请求。Team（每用户每月 20 美元）包含 50,000 次请求，以及评测和在每次提交或合并时执行检查的流水线。按年付费更便宜，Enterprise 为定制报价（[价格](https://www.prompthub.us/pricing)）。",
        ],
      },
      vellum: {
        id: "vellum",
        title: "Vellum 已把对外重心转向个人助手",
        content: [
          "**Vellum 曾以构建、评测和部署提示词的平台而知名，但它在 2026 年 5 月[发布了个人 AI 助手](https://www.vellum.ai/blog/introducing-vellum)，vellum.ai 目前主推的就是该产品。** Vellum 还[宣布关停其托管助手平台](https://www.vellum.ai/vellum-assistant-platform-shutdown)：云端助手自 2026 年 11 月 7 日起停用，数据下载于 2026 年 12 月 13 日关闭。",
          "关于提示词、工作流、评测和部署的[开发者文档](https://docs.vellum.ai)仍在线，关停公告也没有提到该平台。我们未找到它的公开价格或有关其未来的说明。在其上开发之前，请先取得书面确认。",
          "关于 A/B 测试，Vellum 文档介绍的做法是[为每个版本设置发布标签](https://docs.vellum.ai/product/deployments/managing-releases)，由你自己的应用在它们之间分配流量。",
        ],
      },
      promptfoo: {
        id: "promptfoo",
        title: "Promptfoo 在 CI/CD 中运行开源提示词测试",
        content: [
          "**Promptfoo 是开源命令行工具，可针对一个或多个模型运行提示词测试用例。** 用 YAML 定义测试、在 Git 中管理，并通过 [Promptfoo GitHub Action](https://www.promptfoo.dev/docs/integrations/github-action/) 在拉取请求上运行。",
          "Community 版以 MIT 许可免费提供，每月最多 10,000 次红队测试探测。Enterprise 和 On-Premise 套餐为定制报价，增加团队共享、SSO 和技术支持（[价格](https://www.promptfoo.dev/pricing/)）。OpenAI 于 2026 年 3 月 9 日[宣布收购](https://openai.com/index/openai-to-acquire-promptfoo/)，并表示项目将继续开源。模型 API 调用费用仍需自行支付。",
        ],
        codeBlock: "prompts:\n  - \"用 3 个要点总结：{{text}}\"\nproviders:\n  - openai:gpt-5.6\n  - anthropic:claude-opus-4-7\ntests:\n  - vars:\n      text: \"长文档……\"\n    assert:\n      - type: llm-rubric\n        value: \"恰好 3 个要点\"",
        codeLanguage: "yaml",
        callouts: [
          {
            type: "tip",
            label: "先算单次运行成本",
            text: "每个测试用例都会调用模型。在让测试套件随每个拉取请求运行之前，先用用例数乘以提供商数进行估算。",
          },
        ],
      },
      promptquorum: {
        id: "promptquorum",
        title: "PromptQuorum 帮你在选工具前先对比模型",
        content: [
          "**本站自有产品 [PromptQuorum](/zh/features) 可把同一提示词发给 25+ 个 AI 服务，让你在围绕某个模型编写测试之前先对比回答。** 测试版期间免费。",
          "它面向个人用户，没有团队共享工作区，也没有 CI/CD 集成，因此不能替代上述四款工具。",
        ],
        items: [
          "25+ 个 AI 服务，部分自动发送，部分通过复制粘贴",
          "通过 Ollama、LM Studio 等工具使用本地模型",
          "9 个内置提示词框架",
          "回答并排展示并做共识分析",
        ],
      },
      comparisonTable: {
        id: "comparison-table",
        title: "Braintrust、PromptHub、Vellum 与 Promptfoo 并排对比",
        content: [
          "**没有一款工具在五项标准上全部领先。** 价格为各厂商公布的美元价格。",
        ],
        columns: [
          "工具",
          "主要用途",
          "协作",
          "CI/CD",
          "价格",
          "适合",
        ],
        rows: [
          {
            "工具": "[Braintrust](https://www.braintrust.dev)",
            "主要用途": "评测与日志",
            "协作": "共享项目",
            "CI/CD": "GitHub Action",
            "价格": "免费 / 每月$249",
            "适合": "衡量质量",
          },
          {
            "工具": "[PromptHub](https://www.prompthub.us)",
            "主要用途": "版本管理",
            "协作": "分支与合并",
            "CI/CD": "流水线（Team）",
            "价格": "免费 / $12 / $20",
            "适合": "共享提示词库",
          },
          {
            "工具": "[Vellum](https://docs.vellum.ai)",
            "主要用途": "提示词工作流",
            "协作": "共享工作区",
            "CI/CD": "API 与 SDK",
            "价格": "未公开",
            "适合": "先确认现状",
          },
          {
            "工具": "[Promptfoo](https://www.promptfoo.dev)",
            "主要用途": "提示词测试",
            "协作": "通过 Git",
            "CI/CD": "GitHub Action",
            "价格": "免费 / 定制",
            "适合": "开发团队",
          },
          {
            "工具": "[PromptQuorum](https://www.promptquorum.com)",
            "主要用途": "模型对比",
            "协作": "单用户",
            "CI/CD": "无",
            "价格": "免费测试版",
            "适合": "选择模型",
          },
        ],
      },
      whichTool: {
        id: "which-tool",
        title: "团队类型决定哪款工具合适",
        content: [
          "**按照最大的瓶颈和实际使用者来选择。**",
          "分工与审查规则见[小团队提示工程](/zh/prompt-engineering/prompt-engineering-setup-small-teams)。",
        ],
        numberedItems: [
          {
            title: "需要衡量质量的研发团队：Braintrust",
            whyItMatters: "实验、评分器和生产日志集中在一处。",
          },
          {
            title: "编辑提示词的内容或产品团队：PromptHub",
            whyItMatters: "在浏览器中编辑，并保留版本历史。",
          },
          {
            title: "防止回归的开发和平台团队：Promptfoo",
            whyItMatters: "测试放在 Git 中，随拉取请求运行。",
          },
          {
            title: "现有 Vellum 用户：确认后续规划",
            whyItMatters: "询问支持和导出方式，并保留提示词和测试集副本。",
          },
          {
            title: "正在选模型的个人：PromptQuorum",
            whyItMatters: "先对比多个模型的回答。",
          },
        ],
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "多数选型失误来自五个常见错误",
        mistakes: [
          {
            mistake: "一次购买多款工具",
            problem: "为重叠功能付费，而且没人知道以哪个结果为准。",
            fix: "先用一款，能说清缺口时再添加。",
          },
          {
            mistake: "跳过免费套餐",
            problem: "还不了解用量就开始付费。",
            fix: "先用 Promptfoo 或免费套餐测试自己的提示词。",
          },
          {
            mistake: "按名气而不是工作流程选择",
            problem: "实际使用者用不了或不愿用。",
            fix: "先确定谁写提示词、谁写测试。",
          },
          {
            mistake: "没有评测数据集",
            problem: "任何工具都无法判断改动是否有效。",
            fix: "收集 20–50 条真实输入及预期结果。",
          },
          {
            mistake: "不核实厂商现状",
            problem: "产品可能被收购或改变方向。",
            fix: "查看近期公告，并确认能导出自己的提示词。",
          },
        ],
      },
      howToChoose: {
        id: "how-to-choose",
        title: "六个步骤做出有依据的选择",
        numberedItems: [
          "明确主要瓶颈：输出质量、版本管理还是回归问题。",
          "确定使用者：开发者、非开发者还是两者。",
          "准备 20–50 条带预期结果的测试输入。",
          "用自己的提示词试用免费套餐或免费版。",
          "根据用户数、请求量、数据量和模型 API 调用估算月成本。",
          "签约前核实数据处理方式、导出能力和厂商现状。",
        ],
        callouts: [
          {
            type: "tip",
            label: "五人团队预算示例",
            text: "PromptHub Team 五个用户每月 100 美元。加上 Braintrust Pro，平台费用为每月 349 美元，不含超量费用和模型 API 费用。",
          },
        ],
      },
      faqSection: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Braintrust 和 PromptHub 的主要区别是什么？",
            a: "Braintrust 以实验、评分器和日志来衡量输出质量为核心。PromptHub 以存储提示词和版本管理为核心。PromptHub 在 Team 套餐中也提供评测，但出发点仍是提示词库。",
          },
          {
            q: "Promptfoo 真的免费吗？",
            a: "Community 版免费并采用 MIT 许可。Promptfoo 也销售 Enterprise 和 On-Premise 套餐，测试产生的模型 API 费用需要自行支付。",
          },
          {
            q: "Vellum 现在还是提示词管理平台吗？",
            a: "它的开发者文档仍在线，但 vellum.ai 目前主推个人 AI 助手，我们也未找到提示词平台的公开价格。开始新项目前请向 Vellum 确认。",
          },
          {
            q: "哪些工具支持提示词版本管理？",
            a: "PromptHub 提供带分支和合并请求的 Git 式版本管理。Braintrust 对提示词做版本管理并分配到环境。Vellum 的文档介绍了用于部署的发布标签。使用 Promptfoo 时，直接在 Git 中管理提示词文件。",
          },
          {
            q: "哪些工具支持对提示词修改进行审查或批准？",
            a: "PromptHub 提供合并请求，并可在每次合并时执行检查。使用 Promptfoo 时可借助拉取请求审查。如果需要正式审批步骤，请查阅各厂商文档。",
          },
          {
            q: "如何在 GitHub Actions 中运行 Promptfoo？",
            a: "把配置文件提交到仓库，并在工作流中添加 promptfoo/promptfoo-action 步骤。它会在拉取请求上运行评测，并以评论形式发布结果。",
          },
          {
            q: "这四款工具之外还有其他选择吗？",
            a: "有。Arize Phoenix 提供可自托管的追踪与评测，采用 Elastic License 2.0。Confident AI 有免费套餐和每月 200 美元的 Starter 套餐。另一家评测厂商 Galileo 已于 2026 年 5 月[被 Cisco 收购](https://www.cisco.com/site/us/en/about/corporate-development/acquisitions/galileo/index.html)。",
          },
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[GPT、Claude 还是 Gemini：如何选模型](/zh/prompt-engineering/gpt-claude-or-gemini-how-to-pick-the-right-model) — 先选模型再选工具",
          "[团队提示词优化工具](/zh/prompt-engineering/best-prompt-optimization-tools-for-teams) — 更多团队选项",
          "[如何评估提示词质量](/zh/prompt-engineering/how-to-evaluate-prompt-quality) — 衡量输出的方法",
          "[提示词链](/zh/prompt-engineering/prompt-chaining) — 适合系统测试的多步流程",
          "[手动与自动提示词优化](/zh/prompt-engineering/manual-vs-automated-prompt-optimization) — 何时手动调整",
          "[提示词评测指标](/zh/prompt-engineering/prompt-evaluation-metrics) — 准确性、相关性和延迟",
        ],
      },
      sources: {
        id: "sources",
        title: "参考来源",
        items: [
          "[Braintrust Pricing](https://www.braintrust.dev/pricing) — 套餐、价格和用量上限",
          "[Braintrust Security](https://www.braintrust.dev/docs/security) — 安全说明",
          "[Braintrust MCP](https://docs.braintrust.dev/integrations/developer-tools/mcp) — MCP 集成",
          "[PromptHub Pricing](https://www.prompthub.us/pricing) — 套餐与功能",
          "[PromptHub](https://www.prompthub.us/) — 版本管理、流水线、API",
          "[Introducing Vellum (Vellum blog)](https://www.vellum.ai/blog/introducing-vellum) — 个人助手发布公告",
          "[Vellum Personal Assistant Platform Shutdown](https://www.vellum.ai/vellum-assistant-platform-shutdown) — 托管助手平台关停日期",
          "[Vellum Docs](https://docs.vellum.ai) — 开发者文档",
          "[Vellum Docs: Managing Releases](https://docs.vellum.ai/product/deployments/managing-releases) — 使用发布标签做 A/B 测试",
          "[Promptfoo Pricing](https://www.promptfoo.dev/pricing/) — 套餐与限制",
          "[Promptfoo on GitHub](https://github.com/promptfoo/promptfoo) — 源代码与 MIT 许可",
          "[OpenAI to acquire Promptfoo](https://openai.com/index/openai-to-acquire-promptfoo/) — 收购公告",
          "[PromptQuorum Features](https://www.promptquorum.com/features) — 产品功能",
          "[Arize Phoenix on GitHub](https://github.com/Arize-ai/phoenix) — 许可协议",
          "[Confident AI Pricing](https://www.confident-ai.com/pricing) — 套餐与价格",
          "[Cisco: Galileo acquisition](https://www.cisco.com/site/us/en/about/corporate-development/acquisitions/galileo/index.html) — Galileo 收购完成",
        ],
      },
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Braintrust与PromptHub等四款工具对比 2026",
      description: "对比 Braintrust、PromptHub、Vellum 和 Promptfoo：评测能力、提示词版本管理、CI/CD 集成与价格，均依据各厂商公开资料整理。Vellum 官网目前主推个人 AI 助手。",
      datePublished: "2026-04-10",
      dateModified: "2026-12-11",
      author: authorPerson(),
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com",
      },
      url: "https://www.promptquorum.com/zh/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo",
      inLanguage: "zh",
      about: [
        {
          "@type": "Thing",
          name: "提示词管理",
        },
        {
          "@type": "Thing",
          name: "LLM 评测",
        },
        {
          "@type": "SoftwareApplication",
          name: "Braintrust",
        },
        {
          "@type": "SoftwareApplication",
          name: "PromptHub",
        },
        {
          "@type": "SoftwareApplication",
          name: "Vellum",
        },
        {
          "@type": "SoftwareApplication",
          name: "Promptfoo",
        },
      ],
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: [
          ".article-intro",
          ".key-takeaways",
        ],
      },
    },
    itemListSchema: {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "提示词管理工具对比",
      numberOfItems: 5,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Braintrust",
          description: "评测与日志 / 免费 / 每月$249 / 衡量质量",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "PromptHub",
          description: "版本管理 / 免费 / $12 / $20 / 共享提示词库",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Vellum",
          description: "提示词工作流 / 未公开 / 先确认现状",
        },
        {
          "@type": "ListItem",
          position: 4,
          name: "Promptfoo",
          description: "提示词测试 / 免费 / 定制 / 开发团队",
        },
        {
          "@type": "ListItem",
          position: 5,
          name: "PromptQuorum",
          description: "模型对比 / 免费测试版 / 选择模型",
        },
      ],
      inLanguage: "zh",
      url: "https://www.promptquorum.com/zh/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo",
    },
  },
  ar: {
    theme: "Tools & Platforms",
    designSkin: "hub",
    heroImage: "/images/braintrust-vs-prompthub-vs-vellum-overview-hero-ar.webp",
    title: "Braintrust وPromptHub وVellum وPromptfoo (2026)",
    seoTitle: "Braintrust وPromptHub وVellum وPromptfoo (2026)",
    intro: "**Braintrust منصة مستضافة للتقييم وتسجيل البيانات، وPromptHub مكتبة مطالبات مع إدارة إصدارات على نمط Git، وPromptfoo أداة اختبار مفتوحة المصدر لخطوط CI/CD. أما Vellum فتروّج الآن لمساعد ذكاء اصطناعي شخصي، لذا تأكد من المورّد قبل اختيار منصة المطالبات لديه لمشروع جديد.** تستند هذه المقارنة إلى وثائق المورّدين وصفحات أسعارهم، لا إلى اختبارات عملية.",
    metaDescription: "مقارنة بين Braintrust وPromptHub وVellum وPromptfoo: التقييم وإدارة إصدارات المطالبات والتكامل مع CI/CD والأسعار. تركّز Vellum الآن على مساعد شخصي.",
    ogTitle: "Braintrust وPromptHub وVellum وPromptfoo: ما الذي تغيّر في 2026",
    ogDescription: "أصبحت Promptfoo جزءاً من OpenAI، وغيّرت Vellum تركيزها، ويقدّم PromptHub التقييم في خطة Team. مع الأسعار وجدول المقارنة.",
    twitterTitle: "Braintrust وPromptHub وVellum وPromptfoo: ما الذي تغيّر في 2026",
    twitterDescription: "أصبحت Promptfoo جزءاً من OpenAI، وغيّرت Vellum تركيزها، ويقدّم PromptHub التقييم في خطة Team. مع الأسعار وجدول المقارنة.",
    publishDate: "2026-04-10",
    dateModified: "2026-12-11",
    readTime: "9 دقائق للقراءة",
    educationalLevel: "Intermediate",
    audience: "مهندسو المطالبات ومديرو الهندسة الذين يختارون أدوات إدارة المطالبات",
    primaryTerm: "مقارنة Braintrust وPromptHub وVellum وPromptfoo",
    aboutTopics: [
      "إدارة المطالبات",
      "تقييم النماذج اللغوية",
      "إصدارات المطالبات",
    ],
    freshness_tier: "semi_annual",
    next_refresh_due: "2027-06-11",
    toc: [
      {
        label: "كل أداة من الأربع تحل مشكلة مختلفة",
        anchor: "#what-is",
      },
      {
        label: "تعتمد المقارنة على خمسة معايير من وثائق المورّدين",
        anchor: "#evaluation-criteria",
      },
      {
        label: "تجمع Braintrust بين التقييم وسجلات الإنتاج",
        anchor: "#braintrust",
      },
      {
        label: "يدير PromptHub إصدارات المطالبات بالفروع وطلبات الدمج",
        anchor: "#prompthub",
      },
      {
        label: "نقلت Vellum تركيزها المعلن إلى مساعد شخصي",
        anchor: "#vellum",
      },
      {
        label: "يشغّل Promptfoo اختبارات مطالبات مفتوحة المصدر في CI/CD",
        anchor: "#promptfoo",
      },
      {
        label: "يقارن PromptQuorum النماذج قبل أن تختار أداة",
        anchor: "#promptquorum",
      },
      {
        label: "مقارنة مباشرة بين Braintrust وPromptHub وVellum وPromptfoo",
        anchor: "#comparison-table",
      },
      {
        label: "نوع فريقك يحدد الأداة المناسبة",
        anchor: "#which-tool",
      },
      {
        label: "خمسة أخطاء تقف وراء أغلب الاختيارات السيئة",
        anchor: "#common-mistakes",
      },
      {
        label: "ست خطوات تقود إلى اختيار مبرر",
        anchor: "#how-to-choose",
      },
      {
        label: "الأسئلة الشائعة",
        anchor: "#faq",
      },
      {
        label: "مقالات ذات صلة",
        anchor: "#related-reading",
      },
      {
        label: "المصادر",
        anchor: "#sources",
      },
    ],
    quickFacts: [
      "Braintrust: خطة Starter مجانية؛ وخطة Pro بسعر 249 دولاراً أمريكياً شهرياً",
      "PromptHub: خطة مجانية؛ Pro بسعر 12 دولاراً شهرياً؛ Team بسعر 20 دولاراً لكل مستخدم شهرياً",
      "Promptfoo: إصدار Community مجاني برخصة MIT وخطط Enterprise بأسعار مخصصة؛ وأعلنت OpenAI استحواذها عليه في 9 مارس 2026",
      "Vellum: يروّج موقعها الآن لمساعد شخصي؛ ولم نجد سعراً معلناً لمنصة المطالبات",
      "PromptQuorum (منتجنا): نسخة تجريبية مجانية لمقارنة مطالبة واحدة عبر أكثر من 25 خدمة ذكاء اصطناعي",
    ],
    sections: {
      keyTakeaways: {
        id: "key-takeaways",
        isTldr: true,
        items: [
          "اختر Braintrust إذا أردت التجارب والمقيّمات وسجلات الإنتاج في منصة مستضافة واحدة.",
          "اختر PromptHub إذا كان غير المطورين يحتاجون إلى مكتبة مطالبات مشتركة ذات إصدارات.",
          "اختر Promptfoo إذا أراد المطورون اختبارات المطالبات داخل Git وCI دون اشتراك.",
          "قبل اختيار Vellum لمشروع جديد، تأكد من وضع منصة المطالبات لديها: فقد غيّرت الشركة تركيزها المعلن في 2026.",
          "يمكن لكثير من الفرق البدء بأداة واحدة وإضافة ثانية عند ظهور حاجة واضحة.",
        ],
      },
      whatIs: {
        id: "what-is",
        title: "كل أداة من الأربع تحل مشكلة مختلفة",
        content: [
          "**تتداخل Braintrust وPromptHub وVellum وPromptfoo في الوظائف لكن منطلقاتها مختلفة.** تنطلق Braintrust من قياس جودة المخرجات، وPromptHub من حفظ المطالبات وإدارة إصداراتها، ومنصة المطورين في Vellum من بناء سير عمل المطالبات ونشرها، وPromptfoo من الاختبار الآلي.",
          "لنظرة أوسع راجع [أدوات هندسة المطالبات](/ar/prompt-engineering/best-prompt-engineering-tools-2026) و[أدوات تحسين المطالبات للفرق](/ar/prompt-engineering/best-prompt-optimization-tools-for-teams).",
        ],
        snippets: [
          {
            type: "in-one-sentence",
            text: "Braintrust تقيس، وPromptHub يدير الإصدارات، وPromptfoo يختبر داخل CI، أما Vellum فنقلت تركيزها المعلن إلى مساعد شخصي.",
          },
          {
            type: "in-plain-terms",
            text: "Promptfoo بمثابة الاختبارات الآلية، وPromptHub المستودع المشترك للمطالبات، وBraintrust لوحة متابعة الجودة.",
          },
        ],
      },
      evaluationCriteria: {
        id: "evaluation-criteria",
        title: "تعتمد المقارنة على خمسة معايير من وثائق المورّدين",
        content: [
          "**قارنّا التعاون والتجارب والتقييم والتكامل مع CI/CD والأسعار المعلنة استناداً إلى صفحات كل مورّد.** ولم نجرِ اختبارات عملية.",
        ],
        columns: [
          "المعيار",
          "ما يجب التحقق منه",
        ],
        rows: [
          {
            "المعيار": "التعاون",
            "ما يجب التحقق منه": "مساحة عمل مشتركة وأدوار ومراجعة التغييرات",
          },
          {
            "المعيار": "التجارب",
            "ما يجب التحقق منه": "مقارنة الصيغ جنباً إلى جنب أو على حركة حقيقية",
          },
          {
            "المعيار": "التقييم",
            "ما يجب التحقق منه": "مقيّمات آلية أو نموذج حَكَم أو كود خاص",
          },
          {
            "المعيار": "CI/CD",
            "ما يجب التحقق منه": "سطر الأوامر وواجهة API وفحص طلبات الدمج",
          },
          {
            "المعيار": "الأسعار",
            "ما يجب التحقق منه": "الخطط المعلنة وحدود الاستخدام",
          },
        ],
      },
      braintrust: {
        id: "braintrust",
        title: "تجمع Braintrust بين التقييم وسجلات الإنتاج",
        content: [
          "**Braintrust منصة مستضافة لتشغيل التقييمات وتسجيل آثار الإنتاج ومقارنة التجارب.** تتضمن خطة Starter المجانية 1 غيغابايت من البيانات المعالجة و10,000 درجة تقييم شهرياً واحتفاظاً بالبيانات 14 يوماً وعدداً غير محدود من المستخدمين. وتكلّف Pro ‏249 دولاراً شهرياً وتشمل 5 غيغابايت و50,000 درجة واحتفاظاً 30 يوماً، ويُحسب الزائد بشكل منفصل ([الأسعار](https://www.braintrust.dev/pricing)).",
          "يمكن أن تكون المقيّمات جاهزة (Autoevals) أو نموذجاً لغوياً حَكَماً أو كوداً تكتبه. وتُحفظ إصدارات المطالبات ويمكن ربطها ببيئات. وللاطلاع على المقاييس راجع [مقاييس تقييم المطالبات](/ar/prompt-engineering/prompt-evaluation-metrics).",
        ],
        items: [
          "Loop: مساعد مدمج ينشئ مجموعات بيانات ومقيّمات من آثار الإنتاج",
          "[خادم MCP مستضاف](https://docs.braintrust.dev/integrations/developer-tools/mcp) لأدوات مثل Claude Code وCursor",
          "إجراء GitHub باسم `braintrustdata/eval-action` لتشغيل التقييم في CI",
          "صلاحيات حسب الأدوار: أدوار أساسية في Pro ومخصصة في Enterprise، ولا تتوفر في Starter",
          "شهادة SOC 2 Type II [بحسب Braintrust](https://www.braintrust.dev/docs/security)",
        ],
        callouts: [
          {
            type: "tip",
            label: "تحقق من حدود الاستخدام",
            text: "الاشتراك الشهري ليس الفاتورة كلها. قدّر حجم بيانات التتبع وعدد درجات التقييم قبل اختيار الخطة.",
          },
        ],
      },
      prompthub: {
        id: "prompthub",
        title: "يدير PromptHub إصدارات المطالبات بالفروع وطلبات الدمج",
        content: [
          "**PromptHub منصة ويب لحفظ المطالبات وإدارة إصداراتها ومشاركتها.** يقدّم إدارة إصدارات على نمط Git مع فروع وطلبات دمج وواجهة REST API، فيستطيع غير المطورين التعديل من المتصفح.",
          "تسمح خطة Free بالمطالبات العامة فقط و2,000 طلب شهرياً. وتضيف Pro ‏(12 دولاراً شهرياً لمستخدم واحد) المطالبات الخاصة و10,000 طلب. وتشمل Team ‏(20 دولاراً لكل مستخدم شهرياً) 50,000 طلب إضافة إلى التقييمات وخطوط فحص تعمل مع كل commit أو دمج. الدفع السنوي أرخص، وخطة Enterprise بسعر مخصص ([الأسعار](https://www.prompthub.us/pricing)).",
        ],
      },
      vellum: {
        id: "vellum",
        title: "نقلت Vellum تركيزها المعلن إلى مساعد شخصي",
        content: [
          "**عُرفت Vellum كمنصة لبناء المطالبات وتقييمها ونشرها، لكنها [قدّمت مساعد ذكاء اصطناعي شخصياً](https://www.vellum.ai/blog/introducing-vellum) في مايو 2026، وهو ما يروّج له موقع vellum.ai الآن.** كما [أعلنت إغلاق منصة المساعدين المستضافة](https://www.vellum.ai/vellum-assistant-platform-shutdown): تُوقف المساعدات السحابية بدءاً من 7 نوفمبر 2026، وينتهي التنزيل في 13 ديسمبر 2026.",
          "لا تزال [وثائق المطورين](https://docs.vellum.ai) الخاصة بالمطالبات وسير العمل والتقييم والنشر متاحة، ولا يذكر إشعار الإغلاق هذه المنصة. لم نجد سعراً معلناً ولا بياناً عن مستقبلها. اطلب تأكيداً مكتوباً قبل البناء عليها.",
          "ولاختبارات A/B تصف وثائق Vellum [وسوم إصدار لكل صيغة](https://docs.vellum.ai/product/deployments/managing-releases)، على أن يوزّع تطبيقك أنت حركة المستخدمين بينها.",
        ],
      },
      promptfoo: {
        id: "promptfoo",
        title: "يشغّل Promptfoo اختبارات مطالبات مفتوحة المصدر في CI/CD",
        content: [
          "**Promptfoo أداة سطر أوامر مفتوحة المصدر تشغّل حالات اختبار المطالبات على نموذج واحد أو أكثر.** تعرّف الاختبارات بصيغة YAML وتحفظها في Git وتشغّلها على طلبات الدمج عبر [إجراء Promptfoo على GitHub](https://www.promptfoo.dev/docs/integrations/github-action/).",
          "إصدار Community مجاني برخصة MIT ويشمل حتى 10,000 محاولة اختبار أمني (red teaming) شهرياً. وخطتا Enterprise وOn-Premise بأسعار مخصصة وتضيفان المشاركة الجماعية وSSO والدعم ([الأسعار](https://www.promptfoo.dev/pricing/)). وقد [أعلنت OpenAI الاستحواذ](https://openai.com/index/openai-to-acquire-promptfoo/) في 9 مارس 2026 وقالت إن المشروع سيبقى مفتوح المصدر. وتظل تدفع تكلفة استدعاءات API لمزوّدي النماذج.",
        ],
        codeBlock: "prompts:\n  - \"لخّص في 3 نقاط: {{text}}\"\nproviders:\n  - openai:gpt-5.6\n  - anthropic:claude-opus-4-7\ntests:\n  - vars:\n      text: \"مستند طويل...\"\n    assert:\n      - type: llm-rubric\n        value: \"ثلاث نقاط بالضبط\"",
        codeLanguage: "yaml",
        callouts: [
          {
            type: "tip",
            label: "احسب تكلفة كل تشغيل",
            text: "كل حالة اختبار تستدعي نموذجاً. اضرب عدد الحالات في عدد المزوّدين قبل تشغيل المجموعة مع كل طلب دمج.",
          },
        ],
      },
      promptquorum: {
        id: "promptquorum",
        title: "يقارن PromptQuorum النماذج قبل أن تختار أداة",
        content: [
          "**يرسل [PromptQuorum](/ar/features)، وهو منتجنا، مطالبة واحدة إلى أكثر من 25 خدمة ذكاء اصطناعي لتقارن الإجابات قبل بناء الاختبارات حول نموذج معيّن.** وهو مجاني خلال الفترة التجريبية.",
          "وهو مصمم للأفراد: بلا مساحة عمل مشتركة وبلا تكامل مع CI/CD، لذلك لا يغني عن أي من الأدوات الأربع.",
        ],
        items: [
          "أكثر من 25 خدمة ذكاء اصطناعي، بعضها آلياً وبعضها بالنسخ واللصق",
          "نماذج محلية عبر أدوات مثل Ollama وLM Studio",
          "9 أطر مدمجة لصياغة المطالبات",
          "إجابات متجاورة مع تحليل للتوافق",
        ],
      },
      comparisonTable: {
        id: "comparison-table",
        title: "مقارنة مباشرة بين Braintrust وPromptHub وVellum وPromptfoo",
        content: [
          "**لا توجد أداة تتفوق في المعايير الخمسة كلها.** الأسعار هي المعلنة بالدولار الأمريكي.",
        ],
        columns: [
          "الأداة",
          "الاستخدام الأساسي",
          "التعاون",
          "CI/CD",
          "السعر",
          "تناسب",
        ],
        rows: [
          {
            "الأداة": "[Braintrust](https://www.braintrust.dev)",
            "الاستخدام الأساسي": "التقييم والسجلات",
            "التعاون": "مشاريع مشتركة",
            "CI/CD": "GitHub Action",
            "السعر": "مجاني / ‎$249 شهرياً",
            "تناسب": "قياس الجودة",
          },
          {
            "الأداة": "[PromptHub](https://www.prompthub.us)",
            "الاستخدام الأساسي": "إدارة الإصدارات",
            "التعاون": "فروع ودمج",
            "CI/CD": "خطوط فحص (Team)",
            "السعر": "مجاني / ‎$12 / ‎$20",
            "تناسب": "مكتبة مشتركة",
          },
          {
            "الأداة": "[Vellum](https://docs.vellum.ai)",
            "الاستخدام الأساسي": "سير عمل المطالبات",
            "التعاون": "مساحة مشتركة",
            "CI/CD": "API وSDK",
            "السعر": "غير معلن",
            "تناسب": "تحقق من الوضع أولاً",
          },
          {
            "الأداة": "[Promptfoo](https://www.promptfoo.dev)",
            "الاستخدام الأساسي": "اختبار المطالبات",
            "التعاون": "عبر Git",
            "CI/CD": "GitHub Action",
            "السعر": "مجاني / مخصص",
            "تناسب": "فرق التطوير",
          },
          {
            "الأداة": "[PromptQuorum](https://www.promptquorum.com)",
            "الاستخدام الأساسي": "مقارنة النماذج",
            "التعاون": "مستخدم واحد",
            "CI/CD": "لا يوجد",
            "السعر": "تجريبي مجاني",
            "تناسب": "اختيار النموذج",
          },
        ],
      },
      whichTool: {
        id: "which-tool",
        title: "نوع فريقك يحدد الأداة المناسبة",
        content: [
          "**اختر وفق أكبر عائق لديك ومن سيستخدم الأداة.**",
          "لقواعد المسؤولية والمراجعة راجع [هندسة المطالبات للفرق الصغيرة](/ar/prompt-engineering/prompt-engineering-setup-small-teams).",
        ],
        numberedItems: [
          {
            title: "فرق هندسية تحتاج إلى قياس الجودة: Braintrust",
            whyItMatters: "التجارب والمقيّمات وسجلات الإنتاج في مكان واحد.",
          },
          {
            title: "فرق المحتوى أو المنتج التي تعدّل المطالبات: PromptHub",
            whyItMatters: "تعديل من المتصفح مع سجل للإصدارات.",
          },
          {
            title: "فرق التطوير التي تمنع التراجع في الجودة: Promptfoo",
            whyItMatters: "الاختبارات في Git وتعمل على طلبات الدمج.",
          },
          {
            title: "عملاء Vellum الحاليون: تأكدوا من خطة المنتج",
            whyItMatters: "اسألوا عن الدعم والتصدير واحتفظوا بنسخة من المطالبات والاختبارات.",
          },
          {
            title: "أفراد يختارون نموذجاً: PromptQuorum",
            whyItMatters: "قارن إجابات عدة نماذج أولاً.",
          },
        ],
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "خمسة أخطاء تقف وراء أغلب الاختيارات السيئة",
        mistakes: [
          {
            mistake: "شراء عدة أدوات دفعة واحدة",
            problem: "تدفع مقابل ميزات متكررة ولا يعرف أحد أي نتيجة تُعتمد.",
            fix: "ابدأ بأداة واحدة وأضف أخرى حين تستطيع تحديد النقص.",
          },
          {
            mistake: "تجاهل الخطط المجانية",
            problem: "تدفع قبل أن تعرف حجم استخدامك.",
            fix: "جرّب مطالباتك أولاً في Promptfoo أو خطة مجانية.",
          },
          {
            mistake: "الاختيار بالاسم لا بسير العمل",
            problem: "من يفترض أن يستخدم الأداة لا يستطيع أو لا يريد.",
            fix: "حدد أولاً من يكتب المطالبات ومن يكتب الاختبارات.",
          },
          {
            mistake: "غياب مجموعة بيانات للتقييم",
            problem: "لا تستطيع أي أداة أن تقول إن التغيير أفاد.",
            fix: "اجمع من 20 إلى 50 مدخلاً حقيقياً مع النتيجة المتوقعة.",
          },
          {
            mistake: "عدم التحقق من وضع المورّد",
            problem: "المنتجات يُستحوذ عليها أو تغيّر اتجاهها.",
            fix: "اقرأ الإعلانات الأخيرة وتأكد من إمكانية تصدير مطالباتك.",
          },
        ],
      },
      howToChoose: {
        id: "how-to-choose",
        title: "ست خطوات تقود إلى اختيار مبرر",
        numberedItems: [
          "حدد العائق الأساسي: الجودة أو إدارة الإصدارات أو التراجع.",
          "حدد المستخدمين: مطورون أو غير مطورين أو كلاهما.",
          "جهّز من 20 إلى 50 مدخلاً للاختبار مع النتائج المتوقعة.",
          "جرّب الخطة أو الإصدار المجاني بمطالباتك.",
          "قدّر التكلفة الشهرية من المستخدمين والطلبات والبيانات واستدعاءات API.",
          "تحقق من معالجة البيانات وإمكانية التصدير ووضع المورّد قبل الالتزام.",
        ],
        callouts: [
          {
            type: "tip",
            label: "مثال لميزانية خمسة أشخاص",
            text: "تكلّف خطة PromptHub Team ‏100 دولار شهرياً لخمسة مستخدمين. ومع Braintrust Pro تصل رسوم المنصتين إلى 349 دولاراً شهرياً، دون الاستخدام الزائد وتكاليف API.",
          },
        ],
      },
      faqSection: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "ما الفرق الرئيسي بين Braintrust وPromptHub؟",
            a: "تتمحور Braintrust حول قياس الجودة بالتجارب والمقيّمات والسجلات. ويتمحور PromptHub حول حفظ المطالبات وإدارة إصداراتها. يقدّم PromptHub التقييم أيضاً في خطة Team، لكن منطلقه هو مكتبة المطالبات.",
          },
          {
            q: "هل Promptfoo مجاني فعلاً؟",
            a: "إصدار Community مجاني برخصة MIT. وتبيع Promptfoo أيضاً خطتي Enterprise وOn-Premise، وتدفع أنت تكلفة استدعاءات النماذج في اختباراتك.",
          },
          {
            q: "هل ما زالت Vellum منصة لإدارة المطالبات؟",
            a: "وثائق المطورين لا تزال متاحة، لكن vellum.ai يروّج الآن لمساعد شخصي، ولم نجد سعراً معلناً لمنصة المطالبات. تأكد من وضعها قبل بدء مشروع جديد.",
          },
          {
            q: "ما الأدوات التي تدير إصدارات المطالبات؟",
            a: "يقدّم PromptHub إدارة إصدارات على نمط Git مع فروع وطلبات دمج. وتحفظ Braintrust الإصدارات وتربطها ببيئات. وتوثّق Vellum وسوم إصدار للنشر. ومع Promptfoo تدير ملفات المطالبات في Git.",
          },
          {
            q: "ما الأدوات التي تدعم مراجعة تغييرات المطالبات أو اعتمادها؟",
            a: "يوفّر PromptHub طلبات الدمج ويمكنه تشغيل فحوص عند كل دمج. ومع Promptfoo تستخدم مراجعة طلبات الدمج. إذا احتجت إلى اعتماد رسمي فراجع وثائق كل مورّد.",
          },
          {
            q: "كيف أشغّل Promptfoo في GitHub Actions؟",
            a: "أضف ملف الإعداد إلى المستودع ثم أضف خطوة promptfoo/promptfoo-action إلى سير العمل. تشغّل التقييم على طلبات الدمج وتنشر النتائج في تعليق.",
          },
          {
            q: "هل توجد بدائل لهذه الأدوات الأربع؟",
            a: "نعم. يوفّر Arize Phoenix تتبعاً وتقييماً قابلين للاستضافة الذاتية برخصة Elastic License 2.0. ولدى Confident AI خطة مجانية وخطة Starter بسعر 200 دولار شهرياً. أما Galileo فقد [استحوذت عليها Cisco](https://www.cisco.com/site/us/en/about/corporate-development/acquisitions/galileo/index.html) في مايو 2026.",
          },
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "مقالات ذات صلة",
        items: [
          "[GPT أم Claude أم Gemini: كيف تختار النموذج](/ar/prompt-engineering/gpt-claude-or-gemini-how-to-pick-the-right-model) — اختر النموذج قبل الأداة",
          "[أدوات تحسين المطالبات للفرق](/ar/prompt-engineering/best-prompt-optimization-tools-for-teams) — خيارات إضافية للفرق",
          "[كيف تقيّم جودة المطالبة](/ar/prompt-engineering/how-to-evaluate-prompt-quality) — طرق لقياس المخرجات",
          "[تسلسل المطالبات](/ar/prompt-engineering/prompt-chaining) — سير عمل متعدد الخطوات يستفيد من الاختبار",
          "[التحسين اليدوي مقابل الآلي](/ar/prompt-engineering/manual-vs-automated-prompt-optimization) — متى تعدّل يدوياً",
          "[مقاييس تقييم المطالبات](/ar/prompt-engineering/prompt-evaluation-metrics) — الدقة والملاءمة وزمن الاستجابة",
        ],
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[Braintrust Pricing](https://www.braintrust.dev/pricing) — الخطط والأسعار وحدود الاستخدام",
          "[Braintrust Security](https://www.braintrust.dev/docs/security) — بيان الأمان",
          "[Braintrust MCP](https://docs.braintrust.dev/integrations/developer-tools/mcp) — تكامل MCP",
          "[PromptHub Pricing](https://www.prompthub.us/pricing) — الخطط والميزات",
          "[PromptHub](https://www.prompthub.us/) — إدارة الإصدارات وخطوط الفحص وAPI",
          "[Introducing Vellum (Vellum blog)](https://www.vellum.ai/blog/introducing-vellum) — إعلان المساعد الشخصي",
          "[Vellum Personal Assistant Platform Shutdown](https://www.vellum.ai/vellum-assistant-platform-shutdown) — مواعيد إغلاق منصة المساعدين المستضافة",
          "[Vellum Docs](https://docs.vellum.ai) — وثائق المطورين",
          "[Vellum Docs: Managing Releases](https://docs.vellum.ai/product/deployments/managing-releases) — اختبارات A/B بوسوم الإصدار",
          "[Promptfoo Pricing](https://www.promptfoo.dev/pricing/) — الخطط والحدود",
          "[Promptfoo on GitHub](https://github.com/promptfoo/promptfoo) — الكود المصدري ورخصة MIT",
          "[OpenAI to acquire Promptfoo](https://openai.com/index/openai-to-acquire-promptfoo/) — إعلان الاستحواذ",
          "[PromptQuorum Features](https://www.promptquorum.com/features) — ميزات المنتج",
          "[Arize Phoenix on GitHub](https://github.com/Arize-ai/phoenix) — الرخصة",
          "[Confident AI Pricing](https://www.confident-ai.com/pricing) — الخطط والأسعار",
          "[Cisco: Galileo acquisition](https://www.cisco.com/site/us/en/about/corporate-development/acquisitions/galileo/index.html) — إتمام الاستحواذ على Galileo",
        ],
      },
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Braintrust وPromptHub وVellum وPromptfoo (2026)",
      description: "مقارنة بين Braintrust وPromptHub وVellum وPromptfoo: التقييم وإدارة إصدارات المطالبات والتكامل مع CI/CD والأسعار. تركّز Vellum الآن على مساعد شخصي.",
      datePublished: "2026-04-10",
      dateModified: "2026-12-11",
      author: authorPerson(),
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com",
      },
      url: "https://www.promptquorum.com/ar/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo",
      inLanguage: "ar",
      about: [
        {
          "@type": "Thing",
          name: "إدارة المطالبات",
        },
        {
          "@type": "Thing",
          name: "تقييم النماذج اللغوية",
        },
        {
          "@type": "SoftwareApplication",
          name: "Braintrust",
        },
        {
          "@type": "SoftwareApplication",
          name: "PromptHub",
        },
        {
          "@type": "SoftwareApplication",
          name: "Vellum",
        },
        {
          "@type": "SoftwareApplication",
          name: "Promptfoo",
        },
      ],
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: [
          ".article-intro",
          ".key-takeaways",
        ],
      },
    },
    itemListSchema: {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "مقارنة أدوات إدارة المطالبات",
      numberOfItems: 5,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Braintrust",
          description: "التقييم والسجلات / مجاني / ‎$249 شهرياً / قياس الجودة",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "PromptHub",
          description: "إدارة الإصدارات / مجاني / ‎$12 / ‎$20 / مكتبة مشتركة",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Vellum",
          description: "سير عمل المطالبات / غير معلن / تحقق من الوضع أولاً",
        },
        {
          "@type": "ListItem",
          position: 4,
          name: "Promptfoo",
          description: "اختبار المطالبات / مجاني / مخصص / فرق التطوير",
        },
        {
          "@type": "ListItem",
          position: 5,
          name: "PromptQuorum",
          description: "مقارنة النماذج / تجريبي مجاني / اختيار النموذج",
        },
      ],
      inLanguage: "ar",
      url: "https://www.promptquorum.com/ar/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo",
    },
  },
  ko: {
    theme: "Tools & Platforms",
    designSkin: "hub",
    heroImage: "/images/braintrust-vs-prompthub-vs-vellum-overview-hero-ko.webp",
    title: "Braintrust·PromptHub 등 4개 도구 비교 (2026)",
    seoTitle: "Braintrust·PromptHub 등 4개 도구 비교 (2026)",
    intro: "**Braintrust는 호스팅형 평가·로깅 플랫폼, PromptHub는 Git 방식 버전 관리를 갖춘 프롬프트 라이브러리, Promptfoo는 CI/CD용 오픈소스 테스트 도구입니다. Vellum은 현재 개인용 AI 비서를 내세우고 있으므로, 새 프로젝트에 프롬프트 플랫폼을 선택하기 전에 업체에 확인하세요.** 이 비교는 각 업체의 문서와 요금 페이지에 근거하며 직접 테스트한 결과가 아닙니다.",
    metaDescription: "Braintrust, PromptHub, Vellum, Promptfoo의 평가, 버전 관리, CI/CD, 요금을 공개 자료로 비교합니다. Vellum은 현재 개인 비서를 내세웁니다.",
    ogTitle: "Braintrust vs PromptHub vs Vellum vs Promptfoo: 2026년의 변화",
    ogDescription: "Promptfoo는 OpenAI에 합류했고, Vellum은 방향을 바꿨으며, PromptHub는 Team 요금제에서 평가를 지원합니다. 요금과 비교표 포함.",
    twitterTitle: "Braintrust vs PromptHub vs Vellum vs Promptfoo: 2026년의 변화",
    twitterDescription: "Promptfoo는 OpenAI에 합류했고, Vellum은 방향을 바꿨으며, PromptHub는 Team 요금제에서 평가를 지원합니다. 요금과 비교표 포함.",
    publishDate: "2026-04-10",
    dateModified: "2026-12-11",
    readTime: "8분 분량",
    educationalLevel: "Intermediate",
    audience: "프롬프트 관리 도구를 고르는 프롬프트 엔지니어와 엔지니어링 매니저",
    primaryTerm: "Braintrust vs PromptHub vs Vellum vs Promptfoo",
    aboutTopics: [
      "프롬프트 관리",
      "LLM 평가",
      "프롬프트 버전 관리",
    ],
    freshness_tier: "semi_annual",
    next_refresh_due: "2027-06-11",
    toc: [
      {
        label: "네 가지 도구는 서로 다른 문제를 해결한다",
        anchor: "#what-is",
      },
      {
        label: "업체 문서에 근거한 다섯 가지 기준으로 비교한다",
        anchor: "#evaluation-criteria",
      },
      {
        label: "Braintrust는 평가와 프로덕션 로그를 함께 다룬다",
        anchor: "#braintrust",
      },
      {
        label: "PromptHub는 브랜치와 병합 요청으로 프롬프트 버전을 관리한다",
        anchor: "#prompthub",
      },
      {
        label: "Vellum은 공개 방향을 개인 비서로 옮겼다",
        anchor: "#vellum",
      },
      {
        label: "Promptfoo는 오픈소스 프롬프트 테스트를 CI/CD에서 실행한다",
        anchor: "#promptfoo",
      },
      {
        label: "PromptQuorum은 도구를 고르기 전에 모델을 비교한다",
        anchor: "#promptquorum",
      },
      {
        label: "Braintrust, PromptHub, Vellum, Promptfoo 한눈에 비교",
        anchor: "#comparison-table",
      },
      {
        label: "팀 유형에 따라 맞는 도구가 달라진다",
        anchor: "#which-tool",
      },
      {
        label: "잘못된 선택은 대부분 다섯 가지 실수에서 나온다",
        anchor: "#common-mistakes",
      },
      {
        label: "여섯 단계로 근거 있는 선택을 한다",
        anchor: "#how-to-choose",
      },
      {
        label: "자주 묻는 질문",
        anchor: "#faq",
      },
      {
        label: "관련 글",
        anchor: "#related-reading",
      },
      {
        label: "출처",
        anchor: "#sources",
      },
    ],
    quickFacts: [
      "Braintrust: Starter 요금제는 무료, Pro는 월 249달러",
      "PromptHub: 무료 요금제 제공, Pro는 월 12달러, Team은 사용자당 월 20달러",
      "Promptfoo: MIT 라이선스의 무료 Community 에디션과 별도 견적의 Enterprise 요금제. OpenAI가 2026년 3월 9일 인수를 발표",
      "Vellum: 웹사이트가 현재 개인용 AI 비서를 소개하며, 프롬프트 플랫폼의 공개 요금은 찾지 못했습니다",
      "PromptQuorum(자사 제품): 하나의 프롬프트를 25개 이상의 AI 서비스에서 비교하는 무료 베타",
    ],
    sections: {
      keyTakeaways: {
        id: "key-takeaways",
        isTldr: true,
        items: [
          "실험, 채점기, 프로덕션 로그를 호스팅 환경 한곳에 두려면 Braintrust를 선택하세요.",
          "비개발자도 버전 관리되는 공유 프롬프트 라이브러리가 필요하면 PromptHub를 선택하세요.",
          "구독 없이 Git과 CI에서 프롬프트 테스트를 하려면 Promptfoo를 선택하세요.",
          "Vellum은 2026년에 공개 방향을 바꿨으므로, 새 프로젝트에 도입하기 전에 프롬프트 플랫폼의 현황을 확인하세요.",
          "많은 팀은 도구 하나로 시작하고 분명한 부족함이 생길 때 두 번째를 추가해도 됩니다.",
        ],
      },
      whatIs: {
        id: "what-is",
        title: "네 가지 도구는 서로 다른 문제를 해결한다",
        content: [
          "**Braintrust, PromptHub, Vellum, Promptfoo는 기능이 겹치지만 출발점이 다릅니다.** Braintrust는 출력 품질 측정, PromptHub는 저장과 버전 관리, Vellum의 개발자 플랫폼은 프롬프트 워크플로 구축과 배포, Promptfoo는 자동 테스트에서 출발합니다.",
          "더 넓은 비교는 [프롬프트 엔지니어링 도구](/ko/prompt-engineering/best-prompt-engineering-tools-2026)와 [팀용 프롬프트 최적화 도구](/ko/prompt-engineering/best-prompt-optimization-tools-for-teams)를 참고하세요.",
        ],
        snippets: [
          {
            type: "in-one-sentence",
            text: "Braintrust는 측정, PromptHub는 버전 관리, Promptfoo는 CI 테스트를 담당하며, Vellum은 공개 방향을 개인 비서로 옮겼습니다.",
          },
          {
            type: "in-plain-terms",
            text: "Promptfoo는 자동 테스트, PromptHub는 프롬프트 공유 저장소, Braintrust는 품질 대시보드라고 생각하면 됩니다.",
          },
        ],
      },
      evaluationCriteria: {
        id: "evaluation-criteria",
        title: "업체 문서에 근거한 다섯 가지 기준으로 비교한다",
        content: [
          "**협업, 실험, 평가, CI/CD 연동, 공개 요금을 각 업체의 공식 페이지로 비교했습니다.** 직접 사용 테스트는 하지 않았습니다.",
        ],
        columns: [
          "기준",
          "확인할 내용",
        ],
        rows: [
          {
            "기준": "협업",
            "확인할 내용": "공유 작업 공간, 역할, 변경 검토",
          },
          {
            "기준": "실험",
            "확인할 내용": "변형을 나란히 또는 실제 트래픽에서 비교",
          },
          {
            "기준": "평가",
            "확인할 내용": "자동 채점기, LLM 심판, 직접 작성한 코드",
          },
          {
            "기준": "CI/CD",
            "확인할 내용": "명령줄, API, 풀 리퀘스트 검사",
          },
          {
            "기준": "요금",
            "확인할 내용": "공개 요금제와 사용 한도",
          },
        ],
      },
      braintrust: {
        id: "braintrust",
        title: "Braintrust는 평가와 프로덕션 로그를 함께 다룬다",
        content: [
          "**Braintrust는 평가를 실행하고 프로덕션 트레이스를 기록하며 실험을 비교하는 호스팅 플랫폼입니다.** 무료 Starter 요금제는 처리 데이터 1GB, 월 10,000점의 채점, 14일 데이터 보관, 무제한 사용자를 제공합니다. Pro는 월 249달러로 5GB, 50,000점, 30일 보관이 포함되며 초과분은 별도 청구됩니다([요금](https://www.braintrust.dev/pricing)).",
          "채점기는 기본 제공(Autoevals), LLM 심판, 직접 작성한 코드 중에서 고를 수 있습니다. 프롬프트는 버전 관리되며 환경에 지정할 수 있습니다. 지표는 [프롬프트 평가 지표](/ko/prompt-engineering/prompt-evaluation-metrics)를 참고하세요.",
        ],
        items: [
          "Loop: 프로덕션 트레이스에서 데이터셋과 채점기를 만드는 내장 어시스턴트",
          "Claude Code, Cursor 등에서 쓰는 [호스팅 MCP 서버](https://docs.braintrust.dev/integrations/developer-tools/mcp)",
          "CI에서 평가를 실행하는 GitHub Action `braintrustdata/eval-action`",
          "역할 기반 접근 제어: Pro는 기본 역할, Enterprise는 맞춤 역할(Starter에는 없음)",
          "SOC 2 Type II([Braintrust 설명](https://www.braintrust.dev/docs/security) 기준)",
        ],
        callouts: [
          {
            type: "tip",
            label: "사용 한도를 확인하세요",
            text: "월 요금이 청구액의 전부는 아닙니다. 요금제를 고르기 전에 트레이스 데이터와 채점 횟수를 추정하세요.",
          },
        ],
      },
      prompthub: {
        id: "prompthub",
        title: "PromptHub는 브랜치와 병합 요청으로 프롬프트 버전을 관리한다",
        content: [
          "**PromptHub는 프롬프트를 저장, 버전 관리, 공유하는 웹 플랫폼입니다.** 브랜치, 병합 요청, REST API를 갖춘 Git 방식 버전 관리를 제공해 비개발자도 브라우저에서 편집할 수 있습니다.",
          "Free 요금제는 공개 프롬프트만 가능하며 월 2,000건 요청입니다. Pro(월 12달러, 사용자 1명)는 비공개 프롬프트와 10,000건을 더합니다. Team(사용자당 월 20달러)은 50,000건과 함께 평가, 그리고 커밋이나 병합마다 검사하는 파이프라인을 포함합니다. 연간 결제는 더 저렴하고 Enterprise는 별도 견적입니다([요금](https://www.prompthub.us/pricing)).",
        ],
      },
      vellum: {
        id: "vellum",
        title: "Vellum은 공개 방향을 개인 비서로 옮겼다",
        content: [
          "**Vellum은 프롬프트를 구축, 평가, 배포하는 플랫폼으로 알려졌지만 2026년 5월 [개인용 AI 비서를 발표](https://www.vellum.ai/blog/introducing-vellum)했고, 현재 vellum.ai는 이 제품을 소개합니다.** 또한 [호스팅 비서 플랫폼의 종료를 공지](https://www.vellum.ai/vellum-assistant-platform-shutdown)했습니다. 클라우드 비서는 2026년 11월 7일부터 중지되고 다운로드는 2026년 12월 13일에 마감됩니다.",
          "프롬프트, 워크플로, 평가, 배포에 관한 [개발자 문서](https://docs.vellum.ai)는 여전히 공개되어 있으며 종료 공지는 이 플랫폼을 언급하지 않습니다. 공개 요금이나 향후 계획에 대한 설명은 찾지 못했습니다. 도입 전에 서면 확인을 받으세요.",
          "A/B 테스트의 경우 Vellum 문서는 [변형별 릴리스 태그](https://docs.vellum.ai/product/deployments/managing-releases)를 두고 트래픽 분배는 사용자의 애플리케이션이 하는 방식을 설명합니다.",
        ],
      },
      promptfoo: {
        id: "promptfoo",
        title: "Promptfoo는 오픈소스 프롬프트 테스트를 CI/CD에서 실행한다",
        content: [
          "**Promptfoo는 하나 이상의 모델에 프롬프트 테스트 케이스를 실행하는 오픈소스 명령줄 도구입니다.** 테스트를 YAML로 정의해 Git에서 관리하고 [Promptfoo GitHub Action](https://www.promptfoo.dev/docs/integrations/github-action/)으로 풀 리퀘스트에서 실행합니다.",
          "Community 에디션은 MIT 라이선스로 무료이며 레드 티밍 프로브를 월 10,000건까지 제공합니다. Enterprise와 On-Premise는 별도 견적으로 팀 공유, SSO, 지원이 추가됩니다([요금](https://www.promptfoo.dev/pricing/)). OpenAI는 2026년 3월 9일 [인수를 발표](https://openai.com/index/openai-to-acquire-promptfoo/)하며 프로젝트는 오픈소스로 유지된다고 밝혔습니다. 모델 API 호출 비용은 별도입니다.",
        ],
        codeBlock: "prompts:\n  - \"3개의 글머리표로 요약하세요: {{text}}\"\nproviders:\n  - openai:gpt-5.6\n  - anthropic:claude-opus-4-7\ntests:\n  - vars:\n      text: \"긴 문서...\"\n    assert:\n      - type: llm-rubric\n        value: \"글머리표 정확히 3개\"",
        codeLanguage: "yaml",
        callouts: [
          {
            type: "tip",
            label: "실행당 비용을 확인하세요",
            text: "테스트 케이스마다 모델을 호출합니다. 모든 풀 리퀘스트에서 실행하기 전에 케이스 수에 제공업체 수를 곱해 보세요.",
          },
        ],
      },
      promptquorum: {
        id: "promptquorum",
        title: "PromptQuorum은 도구를 고르기 전에 모델을 비교한다",
        content: [
          "**자사 제품인 [PromptQuorum](/ko/features)은 하나의 프롬프트를 25개 이상의 AI 서비스에 보내, 특정 모델용 테스트를 만들기 전에 답변을 비교하게 해 줍니다.** 베타 기간에는 무료입니다.",
          "개인 사용자용으로 설계되어 팀 공유 작업 공간과 CI/CD 연동이 없으므로 위 네 도구를 대체하지 않습니다.",
        ],
        items: [
          "25개 이상의 AI 서비스(일부는 자동 전송, 일부는 복사·붙여넣기)",
          "Ollama, LM Studio 같은 도구를 통한 로컬 모델",
          "9개의 내장 프롬프트 프레임워크",
          "답변 나란히 보기와 합의 분석",
        ],
      },
      comparisonTable: {
        id: "comparison-table",
        title: "Braintrust, PromptHub, Vellum, Promptfoo 한눈에 비교",
        content: [
          "**다섯 가지 기준 모두에서 앞서는 도구는 없습니다.** 가격은 각 업체가 공개한 미국 달러 기준입니다.",
        ],
        columns: [
          "도구",
          "주요 용도",
          "협업",
          "CI/CD",
          "가격",
          "적합한 용도",
        ],
        rows: [
          {
            "도구": "[Braintrust](https://www.braintrust.dev)",
            "주요 용도": "평가·로깅",
            "협업": "공유 프로젝트",
            "CI/CD": "GitHub Action",
            "가격": "무료 / 월 $249",
            "적합한 용도": "품질 측정",
          },
          {
            "도구": "[PromptHub](https://www.prompthub.us)",
            "주요 용도": "버전 관리",
            "협업": "브랜치·병합",
            "CI/CD": "파이프라인(Team)",
            "가격": "무료 / $12 / $20",
            "적합한 용도": "공유 라이브러리",
          },
          {
            "도구": "[Vellum](https://docs.vellum.ai)",
            "주요 용도": "워크플로",
            "협업": "공유 작업 공간",
            "CI/CD": "API·SDK",
            "가격": "미공개",
            "적합한 용도": "현황 먼저 확인",
          },
          {
            "도구": "[Promptfoo](https://www.promptfoo.dev)",
            "주요 용도": "프롬프트 테스트",
            "협업": "Git 기반",
            "CI/CD": "GitHub Action",
            "가격": "무료 / 견적",
            "적합한 용도": "개발팀",
          },
          {
            "도구": "[PromptQuorum](https://www.promptquorum.com)",
            "주요 용도": "모델 비교",
            "협업": "개인용",
            "CI/CD": "없음",
            "가격": "무료 베타",
            "적합한 용도": "모델 선택",
          },
        ],
      },
      whichTool: {
        id: "which-tool",
        title: "팀 유형에 따라 맞는 도구가 달라진다",
        content: [
          "**가장 큰 병목과 실제 사용자를 기준으로 고르세요.**",
          "담당과 검토 규칙은 [소규모 팀의 프롬프트 엔지니어링](/ko/prompt-engineering/prompt-engineering-setup-small-teams)을 참고하세요.",
        ],
        numberedItems: [
          {
            title: "품질 측정이 필요한 개발팀: Braintrust",
            whyItMatters: "실험, 채점기, 프로덕션 로그를 한곳에서 다룹니다.",
          },
          {
            title: "프롬프트를 편집하는 콘텐츠·제품팀: PromptHub",
            whyItMatters: "브라우저에서 편집하고 버전 이력을 남깁니다.",
          },
          {
            title: "회귀를 막으려는 개발·플랫폼팀: Promptfoo",
            whyItMatters: "테스트를 Git에 두고 풀 리퀘스트에서 실행합니다.",
          },
          {
            title: "기존 Vellum 고객: 로드맵 확인",
            whyItMatters: "지원과 내보내기 방법을 문의하고 프롬프트와 테스트 세트를 백업하세요.",
          },
          {
            title: "모델을 고르는 개인: PromptQuorum",
            whyItMatters: "먼저 여러 모델의 답변을 비교합니다.",
          },
        ],
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "잘못된 선택은 대부분 다섯 가지 실수에서 나온다",
        mistakes: [
          {
            mistake: "여러 도구를 한꺼번에 구매",
            problem: "겹치는 기능에 돈을 내고 어떤 결과를 따를지 모르게 됩니다.",
            fix: "하나로 시작하고 부족한 점을 설명할 수 있을 때 추가하세요.",
          },
          {
            mistake: "무료 요금제를 건너뛰기",
            problem: "사용량을 모른 채 비용을 지불합니다.",
            fix: "먼저 Promptfoo나 무료 요금제로 프롬프트를 시험하세요.",
          },
          {
            mistake: "워크플로가 아닌 이름값으로 선택",
            problem: "실제 사용자가 쓰지 못하거나 쓰지 않습니다.",
            fix: "누가 프롬프트를 쓰고 누가 테스트를 작성할지 먼저 정하세요.",
          },
          {
            mistake: "평가 데이터셋이 없음",
            problem: "어떤 도구도 변경이 도움이 됐는지 알려줄 수 없습니다.",
            fix: "실제 입력과 기대 결과를 20~50개 모으세요.",
          },
          {
            mistake: "업체 현황을 확인하지 않음",
            problem: "제품은 인수되거나 방향을 바꿉니다.",
            fix: "최근 공지를 읽고 프롬프트를 내보낼 수 있는지 확인하세요.",
          },
        ],
      },
      howToChoose: {
        id: "how-to-choose",
        title: "여섯 단계로 근거 있는 선택을 한다",
        numberedItems: [
          "가장 큰 병목(품질, 버전 관리, 회귀)을 정합니다.",
          "누가 사용할지(개발자, 비개발자, 둘 다) 정합니다.",
          "기대 결과가 있는 테스트 입력 20~50개를 준비합니다.",
          "내 프롬프트로 무료 요금제나 무료 에디션을 사용해 봅니다.",
          "사용자 수, 요청, 데이터, 모델 API 호출로 월 비용을 추정합니다.",
          "계약 전에 데이터 처리, 내보내기, 업체 현황을 확인합니다.",
        ],
        callouts: [
          {
            type: "tip",
            label: "5인 팀 예산 예시",
            text: "PromptHub Team은 5명에 월 100달러입니다. Braintrust Pro를 더하면 플랫폼 요금은 월 349달러이며, 초과 사용료와 모델 API 비용은 별도입니다.",
          },
        ],
      },
      faqSection: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Braintrust와 PromptHub의 가장 큰 차이는 무엇인가요?",
            a: "Braintrust는 실험, 채점기, 로그로 출력 품질을 측정하는 것이 중심입니다. PromptHub는 프롬프트 저장과 버전 관리가 중심입니다. PromptHub도 Team 요금제에서 평가를 지원하지만 출발점은 프롬프트 라이브러리입니다.",
          },
          {
            q: "Promptfoo는 정말 무료인가요?",
            a: "Community 에디션은 무료이며 MIT 라이선스입니다. 유료 Enterprise와 On-Premise 요금제도 있고, 테스트에서 발생하는 모델 API 비용은 직접 부담합니다.",
          },
          {
            q: "Vellum은 아직 프롬프트 관리 플랫폼인가요?",
            a: "개발자 문서는 여전히 공개되어 있지만 vellum.ai는 현재 개인용 AI 비서를 소개하며, 프롬프트 플랫폼의 공개 요금은 찾지 못했습니다. 새 프로젝트를 시작하기 전에 업체에 확인하세요.",
          },
          {
            q: "프롬프트 버전 관리가 가능한 도구는?",
            a: "PromptHub는 브랜치와 병합 요청을 갖춘 Git 방식 버전 관리를 제공합니다. Braintrust는 프롬프트를 버전 관리하고 환경에 지정합니다. Vellum은 배포용 릴리스 태그를 문서화하고 있습니다. Promptfoo에서는 프롬프트 파일을 Git으로 관리합니다.",
          },
          {
            q: "프롬프트 변경의 검토나 승인을 지원하는 도구는?",
            a: "PromptHub는 병합 요청을 제공하고 병합 때마다 검사를 실행할 수 있습니다. Promptfoo는 풀 리퀘스트 검토를 활용합니다. 정식 승인 절차가 필요하면 각 업체 문서를 확인하세요.",
          },
          {
            q: "GitHub Actions에서 Promptfoo를 어떻게 실행하나요?",
            a: "설정 파일을 저장소에 넣고 워크플로에 promptfoo/promptfoo-action 단계를 추가합니다. 풀 리퀘스트에서 평가를 실행하고 결과를 댓글로 게시합니다.",
          },
          {
            q: "이 네 가지 외에 대안이 있나요?",
            a: "있습니다. Arize Phoenix는 Elastic License 2.0으로 직접 호스팅할 수 있는 트레이싱·평가 도구입니다. Confident AI는 무료 요금제와 월 200달러의 Starter 요금제가 있습니다. 평가 업체 Galileo는 2026년 5월 [Cisco에 인수되었습니다](https://www.cisco.com/site/us/en/about/corporate-development/acquisitions/galileo/index.html).",
          },
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[GPT, Claude, Gemini 중 모델 고르기](/ko/prompt-engineering/gpt-claude-or-gemini-how-to-pick-the-right-model) — 도구보다 모델을 먼저 선택",
          "[팀용 프롬프트 최적화 도구](/ko/prompt-engineering/best-prompt-optimization-tools-for-teams) — 팀을 위한 다른 선택지",
          "[프롬프트 품질 평가 방법](/ko/prompt-engineering/how-to-evaluate-prompt-quality) — 출력을 측정하는 방법",
          "[프롬프트 체이닝](/ko/prompt-engineering/prompt-chaining) — 테스트가 유용한 다단계 워크플로",
          "[수동 vs 자동 프롬프트 최적화](/ko/prompt-engineering/manual-vs-automated-prompt-optimization) — 직접 조정할 때",
          "[프롬프트 평가 지표](/ko/prompt-engineering/prompt-evaluation-metrics) — 정확도, 관련성, 지연 시간",
        ],
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Braintrust Pricing](https://www.braintrust.dev/pricing) — 요금제, 가격, 사용 한도",
          "[Braintrust Security](https://www.braintrust.dev/docs/security) — 보안 관련 설명",
          "[Braintrust MCP](https://docs.braintrust.dev/integrations/developer-tools/mcp) — MCP 연동",
          "[PromptHub Pricing](https://www.prompthub.us/pricing) — 요금제와 기능",
          "[PromptHub](https://www.prompthub.us/) — 버전 관리, 파이프라인, API",
          "[Introducing Vellum (Vellum blog)](https://www.vellum.ai/blog/introducing-vellum) — 개인 비서 발표",
          "[Vellum Personal Assistant Platform Shutdown](https://www.vellum.ai/vellum-assistant-platform-shutdown) — 호스팅 비서 플랫폼 종료 일정",
          "[Vellum Docs](https://docs.vellum.ai) — 개발자 문서",
          "[Vellum Docs: Managing Releases](https://docs.vellum.ai/product/deployments/managing-releases) — 릴리스 태그를 이용한 A/B 테스트",
          "[Promptfoo Pricing](https://www.promptfoo.dev/pricing/) — 요금제와 한도",
          "[Promptfoo on GitHub](https://github.com/promptfoo/promptfoo) — 소스 코드와 MIT 라이선스",
          "[OpenAI to acquire Promptfoo](https://openai.com/index/openai-to-acquire-promptfoo/) — 인수 발표",
          "[PromptQuorum Features](https://www.promptquorum.com/features) — 제품 기능",
          "[Arize Phoenix on GitHub](https://github.com/Arize-ai/phoenix) — 라이선스",
          "[Confident AI Pricing](https://www.confident-ai.com/pricing) — 요금제와 가격",
          "[Cisco: Galileo acquisition](https://www.cisco.com/site/us/en/about/corporate-development/acquisitions/galileo/index.html) — Galileo 인수 완료",
        ],
      },
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Braintrust·PromptHub 등 4개 도구 비교 (2026)",
      description: "Braintrust, PromptHub, Vellum, Promptfoo의 평가, 버전 관리, CI/CD, 요금을 공개 자료로 비교합니다. Vellum은 현재 개인 비서를 내세웁니다.",
      datePublished: "2026-04-10",
      dateModified: "2026-12-11",
      author: authorPerson(),
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com",
      },
      url: "https://www.promptquorum.com/ko/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo",
      inLanguage: "ko",
      about: [
        {
          "@type": "Thing",
          name: "프롬프트 관리",
        },
        {
          "@type": "Thing",
          name: "LLM 평가",
        },
        {
          "@type": "SoftwareApplication",
          name: "Braintrust",
        },
        {
          "@type": "SoftwareApplication",
          name: "PromptHub",
        },
        {
          "@type": "SoftwareApplication",
          name: "Vellum",
        },
        {
          "@type": "SoftwareApplication",
          name: "Promptfoo",
        },
      ],
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: [
          ".article-intro",
          ".key-takeaways",
        ],
      },
    },
    itemListSchema: {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "프롬프트 관리 도구 비교",
      numberOfItems: 5,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Braintrust",
          description: "평가·로깅 / 무료 / 월 $249 / 품질 측정",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "PromptHub",
          description: "버전 관리 / 무료 / $12 / $20 / 공유 라이브러리",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Vellum",
          description: "워크플로 / 미공개 / 현황 먼저 확인",
        },
        {
          "@type": "ListItem",
          position: 4,
          name: "Promptfoo",
          description: "프롬프트 테스트 / 무료 / 견적 / 개발팀",
        },
        {
          "@type": "ListItem",
          position: 5,
          name: "PromptQuorum",
          description: "모델 비교 / 무료 베타 / 모델 선택",
        },
      ],
      inLanguage: "ko",
      url: "https://www.promptquorum.com/ko/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo",
    },
  },
};
