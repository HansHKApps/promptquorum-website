// Auto-generated from src/lib/prompt-engineering/content.ts
// Slug: ai-code-review
// Generated: 2026-04-26T09:45:32.245Z

import type { Language } from "@/lib/blog/blogContent";

import type { PEArticle } from "@/lib/prompt-engineering/types";
import { keyToSlug } from "@/lib/prompt-engineering/slugs";
import { buildOgImageObject } from "@/lib/imageObjectSchema";

const OG_SLUG = keyToSlug('ai-code-review');

export const article: Partial<Record<Language, PEArticle>> = {
    en: {
      designSkin: 'hub',
      freshness_tier: 'semi_annual',
      next_refresh_due: '2027-04-29',
      last_full_refresh: '2026-12-13',
      current_models_mentioned: ['Llama 4 Scout', 'Devstral Small 2'],
      theme: 'Use Cases',
      heroImage: '/images/ai-code-review-overview-hero-en.webp',
      title: 'AI Code Review 2026: Best Tools Ranked (CodeRabbit, Greptile, Snyk) + Prompt Framework',
      intro: 'AI code review tools caught 44–82% of seeded bugs in a July 2025 benchmark run by Greptile on 50 bugs from five open-source repositories. Treat vendor-run numbers as directional: Greptile sells one of the tools tested and independent results may differ. The practical challenge is signal-to-noise: AI reviewers can bury logic and security findings under style comments, which teaches developers to ignore them. Scoped prompts that prioritize security and logic over formatting are the main lever.',
      leadAnswerBlock: '**In a July 2025 benchmark run by Greptile on 50 seeded bugs, Greptile caught 82%, Cursor Bugbot 58%, GitHub Copilot 52% and CodeRabbit 44%; because that test is vendor-run, compare pricing, platforms and self-hosting too, and trial two tools on your own pull requests.**',
      publishDate: '2026-03-24',
      dateModified: '2026-12-22',
      toc: [
        { label: 'Key Takeaways', anchor: 'key-takeaways' },
        { label: 'What AI Code Review Actually Does', anchor: 'what-it-does' },
        { label: 'AI Code Review Tools Comparison', anchor: 'tools' },
        { label: 'CodeRabbit vs Greptile', anchor: 'coderabbit-vs-greptile' },
        { label: 'Greptile Alternatives', anchor: 'greptile-alternatives' },
        { label: 'Snyk and SonarQube vs AI Reviewers', anchor: 'snyk-sonarqube' },
        { label: 'Security Checks on Pull Requests', anchor: 'security-checks' },
        { label: 'Self-Hosted and Bring-Your-Own-LLM Options', anchor: 'self-hosted-byo' },
        { label: 'The Signal-to-Noise Problem', anchor: 'signal-noise' },
        { label: 'How to Write Prompts for AI Code Review', anchor: 'prompts' },
        { label: 'The Code Review Prompt Framework', anchor: 'framework' },
        { label: 'Security-Focused AI Code Review', anchor: 'security' },
        { label: 'AI Bug Triaging', anchor: 'bug-triaging' },
        { label: 'Context Window and Codebase Coverage', anchor: 'context' },
        { label: 'Global and Regional Considerations', anchor: 'regional' },
        { label: 'How to Use AI for Code Review', anchor: 'how-to' },
        { label: 'Common Mistakes', anchor: 'common-mistakes' },
        { label: 'Related Reading', anchor: 'related-reading' },
        { label: 'FAQ', anchor: 'faq' },
        { label: 'Sources', anchor: 'sources' },
      ],
      seoTitle: 'AI Code Review 2026: CodeRabbit vs Greptile vs Snyk',
      metaDescription: 'CodeRabbit vs Greptile vs Snyk vs Qodo compared: pricing, free tiers, self-hosting, Bitbucket support and vendor-reported bug catch rates of 44–82%.',
      ogTitle: 'AI Code Review 2026: Best Tools Ranked (CodeRabbit, Greptile, Snyk) + Prompt Framework',
      ogDescription: 'CodeRabbit vs Greptile vs Snyk vs Qodo: pricing, free tiers, self-hosting and vendor-reported catch rates — plus the 5-part prompt framework that cuts style noise.',
      twitterTitle: 'AI Code Review 2026: Best Tools Ranked + Prompt Framework',
      twitterDescription: 'CodeRabbit vs Greptile vs Snyk vs Qodo: pricing, free tiers, self-hosting and catch rates. 5-part prompt framework inside.',
      readTime: '13 min read',
      educationalLevel: 'Intermediate',
      aboutTopics: ['AI code review', 'CodeRabbit', 'Static analysis'],
      howToName: 'How to Use AI for Code Review',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        url: 'https://www.promptquorum.com/prompt-engineering/ai-code-review',
        inLanguage: 'en',
        headline: 'AI Code Review 2026: Best Tools Ranked (CodeRabbit, Greptile, Snyk) + Prompt Framework',
        description: 'CodeRabbit, Greptile, Qodo, Cursor Bugbot, GitHub Copilot and Snyk compared on pricing, free tiers, self-hosting and vendor-reported bug catch rates (44–82%). Includes a 5-part prompt framework to cut review noise.',
        datePublished: '2026-03-24',
        dateModified: '2026-12-22',
        proficiencyLevel: 'Intermediate',
        author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com', logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' } },
        image: buildOgImageObject(OG_SLUG, 'en'),
        keywords: ['AI code review', 'code review tools', 'CodeRabbit', 'Greptile', 'static analysis', 'SAST', 'GitHub Copilot', 'prompt engineering', 'security testing'],
        mentions: [
          { '@type': 'SoftwareApplication', name: 'CodeRabbit' },
          { '@type': 'SoftwareApplication', name: 'Greptile' },
          { '@type': 'SoftwareApplication', name: 'Snyk Code' },
          { '@type': 'SoftwareApplication', name: 'GitHub Copilot' },
          { '@type': 'SoftwareApplication', name: 'Qodo' },
          { '@type': 'SoftwareApplication', name: 'Cursor Bugbot' },
          { '@type': 'SoftwareApplication', name: 'Graphite Agent' },
        ],
        about: [
          { '@type': 'Thing', name: 'AI Code Review Tools', description: 'Automated software tools that analyze code PRs and identify bugs, security vulnerabilities, and style issues' },
          { '@type': 'Thing', name: 'Signal-to-Noise Problem', description: 'The challenge that AI code review comments can be dominated by style issues rather than logic bugs' },
          { '@type': 'Thing', name: 'Prompt Engineering for Code Review', description: 'Techniques for structuring AI instructions to prioritize logic and security findings over style comments' },
          { '@type': 'Thing', name: 'Chain-of-Thought Prompting', description: 'The method of asking AI models to trace execution paths step-by-step before identifying bugs' },
          { '@type': 'Thing', name: 'Code Review Automation', description: 'Integration of AI code review tools into CI/CD pipelines and pull request workflows' },
          { '@type': 'Thing', name: 'Data Protection in AI Code Review', description: 'Considerations for using AI code review under European data protection requirements' },
        ],
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['.article-intro', '.key-takeaways']
        }
      },
      howToSchema: {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: 'How to Use AI for Code Review',
        step: [
          { '@type': 'HowToStep', position: 1, name: 'Brief AI on codebase architecture and constraints' },
          { '@type': 'HowToStep', position: 2, name: 'Ask for specific bug categories not generic review' },
          { '@type': 'HowToStep', position: 3, name: 'Use Chain-of-Thought to trace execution paths' },
          { '@type': 'HowToStep', position: 4, name: 'Run multi-model review for high-risk changes' },
          { '@type': 'HowToStep', position: 5, name: 'Treat AI as first-pass filter, not final arbiter' },
        ],
      },
      quickFacts: [
        '**Highest catch rate in the Greptile-run test:** Greptile at 82% (vendor-run, July 2025, 50 seeded bugs) — Cursor Bugbot 58%, GitHub Copilot 52%, CodeRabbit 44%',
        '**Pricing models differ:** CodeRabbit $1 per review on Essentials ($3 on Advanced); Greptile Pro $1 per review credit; Cursor Bugbot about $1.00–$1.50 per review; Snyk Code Team from $25 per month',
        '**Free options:** CodeRabbit on public repositories, plus PR summaries on private ones; Greptile Starter for one developer; Snyk Code Free (100 tests per month)',
        '**Self-hosting:** Enterprise plans only at CodeRabbit (500+ seats per its docs), Greptile and Qodo',
        '**The signal problem:** AI reviewers can bury logic and security findings under style comments — measure the share of comments your developers act on',
        '**The fix:** scoped prompts (5-part framework) shift comments toward logic and security',
      ],
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'AI Code Review Tools Comparison 2026',
        numberOfItems: 5,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Greptile', description: '82% catch rate in Greptile\'s July 2025 benchmark (vendor-run). Free Starter plan for one developer; Pro at $1 per review credit. Self-hosting on Enterprise.' },
          { '@type': 'ListItem', position: 2, name: 'Cursor Bugbot', description: '58% catch rate in the same benchmark. Usage-based billing. GitHub, GitLab, Bitbucket and Azure DevOps Services.' },
          { '@type': 'ListItem', position: 3, name: 'GitHub Copilot', description: '52% catch rate in the same benchmark. Code review included in Copilot Pro, Pro+, Max, Business and Enterprise; billed in AI credits.' },
          { '@type': 'ListItem', position: 4, name: 'CodeRabbit', description: '44% catch rate in the same benchmark. $1 per review on Essentials, $3 on Advanced. Free on public repositories.' },
          { '@type': 'ListItem', position: 5, name: 'Qodo', description: 'Not included in that benchmark. Pro Team from $30 per month in pooled credits; Enterprise adds on-prem and air-gapped deployment.' },
        ],
      },
      sections: {

        tldr: {
          title: 'Key Takeaways',
          isTldr: true,
          items: [
            'In a July 2025 benchmark run by Greptile (50 seeded bugs), AI reviewers caught 44–82%: Greptile 82%, Cursor Bugbot 58%, GitHub Copilot 52%, CodeRabbit 44% — vendor-run, so directional only',
            'Pricing has moved toward per-review billing: CodeRabbit charges $1 per review on Essentials and $3 on Advanced, Greptile Pro $1 per credit, Cursor Bugbot about $1.00–$1.50 per review on average; Snyk Code Team starts at $25 per month',
            'CodeRabbit reviews public repositories for free and Greptile Starter is free for one developer; Qodo has a 14-day trial but no permanent free tier',
            'Self-hosting is an Enterprise-plan feature at CodeRabbit (offered to 500+ seat customers per its docs), Greptile and Qodo; self-hosted CodeRabbit still sends code to the LLM provider you configure',
            'AI reviewers can bury logic and security findings under style comments; no public dataset we could verify quantifies the ratio, so measure the share of comments developers act on and use scoped prompts to push it up',
            'Snyk Code is a security scanner (92/100 in a 2025 third-party comparison of three security tools), not a general pull-request reviewer — run it next to an AI reviewer',
            'GDPR may require a Data Protection Impact Assessment (Article 35) before cloud AI code review processes source code that touches personal data — check with your data protection officer',
            'Cloud frontier models offer context windows around 1M tokens (roughly 75,000–100,000 lines of code, an estimate); the open-weight Llama 4 Scout supports 10M tokens locally',
          ],
        },

        definition: {
          id: 'what-it-does',
          title: 'What AI Code Review Actually Does',
          snippets: [
            { type: 'in-one-sentence', text: 'AI code review is a first-pass filter that surfaces logic bugs, security issues and standards violations the moment a pull request opens, so human reviewers spend their time on logic and architecture instead of variable naming.' },
            { type: 'in-plain-terms', text: 'Think of it as a spellchecker for code. It catches the obvious problems before a colleague ever looks at your pull request, so the human review can be about whether the approach is right rather than whether you forgot a null check.' },
          ],
          content: [
            'AI code review tools analyse pull requests, detect logic bugs, flag security vulnerabilities, enforce coding standards, and generate actionable fix suggestions — operating in seconds rather than the hours required for manual peer review.',
            'Traditional peer code review is often among the most time-consuming tasks in software development workflows, requiring senior engineers to context-switch between their own work and evaluating others\' code. AI code review tools integrate directly into CI/CD pipelines and pull request workflows — GitHub, GitLab, Bitbucket, and Azure DevOps — and begin analysing code the moment a PR is opened, without waiting for a human reviewer to become available.',
          ],
        },

        toolComparison: {
          id: 'tools',
          title: 'AI Code Review Tools: Which One to Use',
          content: [
            'In a July 2025 benchmark run by Greptile on 50 seeded bugs, Greptile caught 82%, Cursor Bugbot 58%, GitHub Copilot 52% and CodeRabbit 44% (default settings, hosted plans). Greptile sells one of the tools tested and independent results may differ, so read the figures as directional, not as a verdict.',
            'CodeRabbit now bills new customers per review: Essentials costs $1 per review (up to 25 files), Advanced $3 (up to 50 files), and Enterprise draws on a committed budget. Public repositories are reviewed for free, and the Free plan gives private repositories PR summaries plus IDE and CLI reviews. Existing seat subscriptions keep their prices ($24 per developer per month for Essentials on annual billing).',
            'A single active developer can use Greptile Starter at no cost, with a monthly allowance of 50 credits. The paid Pro plan charges by usage instead of by seat, at $1 for each credit. A Base review uses 1 credit, a Plus review 3 and an Apex review 10. Qodo Pro Team starts at $30 per month for 2,000 pooled credits (about 19 PR reviews, per Qodo) and has no permanent free tier. GitHub Copilot code review is available on Copilot Pro, Pro+, Max, Business and Enterprise (not Copilot Free) and consumes AI credits — GitHub documents averages of about $0.25 (Lite), $1.50 (Balanced) and $10 (Max) per review, plus GitHub Actions minutes.',
          ],
          columns: ['Tool', 'Catch rate (vendor test)', 'Git platforms', 'Self-hosting', 'List price'],
          rows: [
            { Tool: '[Greptile](https://www.greptile.com)', 'Catch rate (vendor test)': '82%', 'Git platforms': 'GitHub, GitLab, Bitbucket, Cursor Origin', 'Self-hosting': 'Enterprise', 'List price': 'Free Starter; Pro $1 per credit' },
            { Tool: '[Cursor Bugbot](https://cursor.com/bugbot)', 'Catch rate (vendor test)': '58%', 'Git platforms': 'GitHub, GitLab, Bitbucket, Azure DevOps', 'Self-hosting': 'Self-hosted Git supported', 'List price': 'Usage-based, about $1.00–$1.50 per review' },
            { Tool: '[GitHub Copilot](https://github.com/features/copilot)', 'Catch rate (vendor test)': '52%', 'Git platforms': 'GitHub', 'Self-hosting': 'No', 'List price': 'In paid plans; AI-credit billing' },
            { Tool: '[CodeRabbit](https://www.coderabbit.ai)', 'Catch rate (vendor test)': '44%', 'Git platforms': 'GitHub, GitLab, Azure DevOps, Bitbucket', 'Self-hosting': 'Enterprise (500+ seats)', 'List price': '$1 per review (Essentials), $3 (Advanced)' },
            { Tool: '[Qodo](https://www.qodo.ai)', 'Catch rate (vendor test)': 'Not tested', 'Git platforms': 'GitHub, GitLab, Bitbucket, Azure', 'Self-hosting': 'Enterprise (on-prem)', 'List price': 'Pro Team from $30/mo (credits)' },
            { Tool: '[Snyk Code](https://snyk.io)', 'Catch rate (vendor test)': 'Not tested', 'Git platforms': 'Via SCM integrations', 'Self-hosting': 'Not stated', 'List price': 'Free; Team from $25/mo' },
            { Tool: 'Traditional SAST', 'Catch rate (vendor test)': 'Not tested', 'Git platforms': 'Varies', 'Self-hosting': 'Varies', 'List price': 'Varies' },
          ],
          tableFormat: true,
          callouts: [
            { type: 'info', label: 'Provenance', text: 'Catch rates: Greptile-run benchmark, July 2025, not measured by PromptQuorum. List prices from the vendors\' pricing pages; plans change often, so confirm before buying.' },
          ],
        },

        vsComparison: {
          id: 'coderabbit-vs-greptile',
          title: 'CodeRabbit vs Greptile: Pricing, Platforms and Detection Compared',
          content: [
            'CodeRabbit and Greptile both bill new customers by usage: CodeRabbit per review ($1 on Essentials, $3 on Advanced), Greptile per credit ($1, with deeper reviews using more credits). In Greptile\'s own July 2025 benchmark Greptile caught 82% of seeded bugs and CodeRabbit 44%.',
            'That gap comes from a vendor-run test with default settings that scored only whether the known bug was caught, not false positives, so it does not predict results on your code. Cost depends on pull request size and review depth: CodeRabbit counts extra reviews for large PRs and re-reviews, while Greptile charges more credits for Plus and Apex reviews.',
            'Qodo is a third option: Pro Team starts at $30 per month for 2,000 pooled credits, with a 14-day trial and no permanent free tier. It supports GitHub, GitLab, Bitbucket and Azure DevOps.',
            'For a test not run by one of these two vendors, Martian publishes an open-source [Code Review Bench](https://withmartian.com/post/code-review-bench-v0) with offline and live online views. CodeRabbit and Greptile have each cited it in their own favour at different dates, so read the live leaderboard yourself.',
          ],
          columns: ['Factor', 'CodeRabbit', 'Greptile'],
          rows: [
            { Factor: 'Catch rate (Greptile test)', CodeRabbit: '44%', Greptile: '82%' },
            { Factor: 'Free tier', CodeRabbit: 'Public repos free; PR summaries on private', Greptile: 'Starter: 1 dev, 50 credits/mo' },
            { Factor: 'Paid entry price', CodeRabbit: '$1/review; $3 on Advanced', Greptile: '$1 per credit, no seat fees' },
            { Factor: 'Trial', CodeRabbit: '14 days of Advanced, no card', Greptile: '14 days (Pro)' },
            { Factor: 'Git platforms', CodeRabbit: 'GitHub, GitLab, Azure DevOps, Bitbucket', Greptile: 'GitHub, GitLab, Bitbucket, Cursor Origin' },
            { Factor: 'Self-hosting', CodeRabbit: 'Enterprise (500+ seats)', Greptile: 'Enterprise' },
            { Factor: 'Own LLM provider', CodeRabbit: 'Documented (self-hosted)', Greptile: 'Yes (self-hosted)' },
          ],
          tableFormat: true,
        },

        alternatives: {
          id: 'greptile-alternatives',
          title: 'Greptile Alternatives: CodeRabbit, Qodo, Cursor Bugbot, Copilot and Graphite',
          content: [
            'The closest alternatives to Greptile are CodeRabbit, Qodo, Cursor Bugbot, GitHub Copilot code review and Graphite Agent. Choose by Git platform, by price model (seats, credits or usage) and by deployment (cloud or self-hosted), not by one benchmark.',
          ],
          items: [
            '**CodeRabbit** — per-review pricing ($1 Essentials, $3 Advanced), free on public repositories, self-hosting on Enterprise. Caught 44% in Greptile\'s test.',
            '**Qodo** — Pro Team from $30 per month in pooled credits, 14-day trial; GitHub, GitLab, Bitbucket and Azure DevOps; Enterprise adds on-prem or air-gapped deployment, Gerrit and your own LLM keys. Not in Greptile\'s test.',
            '**Cursor Bugbot** — usage-based, about $1.00–$1.50 per review on average; GitHub, GitLab, Bitbucket and Azure DevOps Services, including GitHub Enterprise Server, self-hosted GitLab and Bitbucket Data Center. Caught 58% in Greptile\'s test. Cursor belongs to SpaceX since August 2026, and its app is now called Grok Build.',
            '**GitHub Copilot code review** — included in Copilot Pro, Pro+, Max, Business and Enterprise, billed in AI credits (about $0.25 to $10 per review by effort level). Caught 52% in Greptile\'s test.',
            '**Graphite Agent** — the AI reviewer from Graphite; Graphite\'s Team plan lists unlimited AI reviews at $40 per user per month (annual billing). Cursor announced its acquisition of Graphite on December 19, 2025.',
          ],
        },

        snykSonar: {
          id: 'snyk-sonarqube',
          title: 'Snyk and SonarQube Scan for Vulnerabilities; AI Reviewers Read the Pull Request',
          content: [
            'Snyk Code is a security scanner, not a general pull-request reviewer: it flags vulnerabilities such as injection and hardcoded credentials in the IDE, pull requests and CI, while CodeRabbit, Greptile or Qodo comment on logic, edge cases and design in the diff. Most teams run one of each.',
            'Snyk Code plans ([snyk.io/plans](https://snyk.io/plans)): Free covers 100 Snyk Code tests per month; Team starts at $25 per month for teams of up to 10 developers (1,000 tests per month), and third-party pricing guides describe it as billed per contributing developer, so check the total at checkout; Enterprise is credit-based. Both plans also cover open-source dependency, container and infrastructure-as-code scanning. The plans page does not list AI pull request summaries or AI code review among plan features.',
            'SonarQube is primarily rule-based static analysis: it applies fixed quality and security rules and enforces quality gates, which is deterministic and repeatable. An LLM reviewer adds contextual comments but its output can vary between runs, so use the rule engine as the merge gate and the AI reviewer as an additional reader.',
          ],
        },

        securityChecks: {
          id: 'security-checks',
          title: 'Security Checks on Pull Requests: Greptile vs CodeRabbit vs Qodo vs Snyk',
          content: [
            'Greptile and CodeRabbit both add security review to pull requests, but they package it differently: Greptile switches it on by default, while CodeRabbit includes PR Security Review in Advanced and Enterprise. PromptQuorum has not tested either security feature, and we found no independent benchmark that compares their vulnerability detection.',
            'Check data handling before you connect private code. Greptile states it may train models on de-identified cloud customer data unless an admin turns this off under Data & Privacy; see its [security page](https://www.greptile.com/security). To compare tools fairly, open the same past pull requests that changed authentication, billing or parsers in each one and count the findings your developers would act on.',
          ],
          columns: ['Tool', 'What it checks', 'How it is billed'],
          rows: [
            { 'Tool': '[Greptile](https://www.greptile.com/security-check)', 'What it checks': 'Opengrep rules, dependency CVEs, AI agent', 'How it is billed': 'No separate price listed; uses review credits' },
            { 'Tool': '[CodeRabbit](https://www.coderabbit.ai/pricing)', 'What it checks': 'Severity, reachability, merge blocking', 'How it is billed': 'Advanced ($3 per review); Deep Scan extra' },
            { 'Tool': '[Qodo](https://www.qodo.ai)', 'What it checks': 'Agents for critical issues and team rules', 'How it is billed': 'Included in credit-based reviews' },
            { 'Tool': '[Snyk Code](https://snyk.io/plans/)', 'What it checks': 'Code, dependencies, containers, IaC', 'How it is billed': 'Free tier; Team from $25 per month' },
          ],
          tableFormat: true,
        },

        selfHosted: {
          id: 'self-hosted-byo',
          title: 'Self-Hosted, On-Prem and Bring-Your-Own-LLM Options',
          content: [
            'Self-hosting is an Enterprise-plan feature at the three vendors that document it — CodeRabbit, Greptile and Qodo — and none lists it on a self-serve plan. For code that must never leave your infrastructure, run an open-weight model locally — see [Best Local LLMs for Code Review](/local-llms/best-local-llms-code-review).',
          ],
          items: [
            '**CodeRabbit** — Enterprise only; the docs say it is offered to customers with 500+ seats and runs as a container image against GitHub Enterprise Server, GitLab self-managed, Azure DevOps or Bitbucket Data Center. Self-hosted CodeRabbit still sends review prompts and source code to the LLM provider you configure, and the docs say you can connect your own LLM provider or account.',
            '**Greptile** — Enterprise only ("self-host in your own infrastructure"), deployed with Docker Compose or Helm; you configure your own LLM provider. Supported hosts include GitHub Enterprise, GitLab Self-Managed, Bitbucket Data Center, Gitea and Perforce.',
            '**Qodo** — Enterprise adds single-tenant SaaS, on-prem or air-gapped deployment, Gerrit support and your own LLM keys.',
            '**CodeRabbit CLI** — reviews uncommitted local changes before a pull request exists. It authenticates against CodeRabbit\'s backend and the documentation page we checked does not state whether analysed code stays on your machine, so it is not a substitute for fully local review.',
            '**OpenQodex** — open source under Apache 2.0 and free to run on your machine, in your own CI or on your own server; it has no server or account of its own. Scanners run first, then a separate Claude Code or Codex process on your own login (or a model on your own API key) reviews the change before you push, and that reviewer still sends the change to its model service. Made by Qodex, not Qodo; the project calls itself pre-1.0. [Our review](/power-local-llm/openqodex-review).',
          ],
        },

        signalToNoise: {
          id: 'signal-noise',
          title: 'Why Is Signal-to-Noise a Problem in AI Code Review?',
          content: [
            'AI code review tools can raise many style comments while missing critical bugs (they caught 44–82% in the vendor-run test above), creating a comment volume problem that can cause developer adoption collapse.',
            'Industry guides commonly report that AI reviewers produce many style, duplication and test-coverage comments relative to logic and security findings. We could not verify a public dataset that quantifies the ratio, so measure it yourself: the share of AI comments your developers act on is the number that matters. Tools whose comments are mostly ignored teach engineers to ignore all feedback, including critical findings.',
            'A likely cause is training data: models see far more style variation than logic errors in the codebases they learn from, so they surface what is frequent, not what matters most.',
            'Prompt engineering that instructs the model to prioritise logic and security over style is the main lever for shifting the mix; tune the prompt, then re-measure the action rate.',
            '**In One Sentence:** AI code review tools can generate mostly style comments — scoped prompts and a tracked action rate keep logic and security findings visible.',
          ],
          callouts: [
            { type: 'warning', label: 'Warning', text: 'Teams that deploy AI code review without scoping prompts risk developer adoption collapse. Engineers start ignoring ALL comments — including critical security findings — when most comments are noise. Always configure explicit review priorities before rolling out to the team.' },
          ],
        },

        promptStructure: {
          id: 'prompts',
          title: 'How to Write Prompts for AI Code Review',
          content: [
            'Scoped, context-rich prompts — specifying language, framework, review priorities, and output format — reduce false positives and improve signal quality; vague prompts like "review this code" produce generic, high-noise output.',
            'Prompt engineering is the practice of structuring AI instructions to constrain and direct model output. For code review, one of the most important variables is explicit scope: when you tell the model exactly which classes of issues to prioritise, it produces fewer style comments and more logic and security findings.',
          ],
          image: '/images/code-review-workflow-en.svg',
          imageCaption: 'AI code review workflow: add function context, specify the review focus, then triage the findings.',
        },

        promptFramework: {
          id: 'framework',
          title: 'What Is the Code Review Prompt Framework?',
          content: [
            'Use this structure for any AI code review request:',
            '**In Plain Terms:** The framework is a five-part template (role, scope, context, output format, noise instruction) that transforms vague code review requests into structured prompts that produce more focused results by explicitly constraining what the AI should focus on.',
          ],
          items: [
            '**Role** — "You are a senior software engineer with expertise in [language/framework] security."',
            '**Scope** — "Review only for: (1) logic bugs, (2) missing edge cases, (3) security vulnerabilities, (4) performance regressions. Do NOT comment on style, naming, or formatting."',
            '**Context** — "Language: TypeScript. Framework: Next.js 14. This endpoint handles authenticated user data — treat all inputs as untrusted."',
            '**Output format** — "For each issue: state severity (Critical / High / Medium), quote the specific line, explain the risk, and provide a corrected code snippet."',
            '**Noise instruction** — "If you find nothing in a category, state \'None found\' — do not add padding comments."',
          ],
          callouts: [
            { type: 'pro-tip', label: 'Pro Tip', text: 'One of the most useful lines you can add to any AI code review prompt is: "Do NOT comment on style, naming, or formatting." This one constraint reduces comment noise and steers the model toward logic bugs and security issues — the findings that actually prevent production incidents.' },
          ],
        },

        badGoodPrompts: {
          title: 'What Is the Difference Between a Bad and a Good Code Review Prompt?',
          content: ['**[Bad Prompt]**'],
          blockquote: 'Review this code.',
        },

        goodPrompt: {
          title: 'What Does a Good Code Review Prompt Look Like?',
          content: ['**[Good Prompt]**'],
          blockquote: 'You are a senior TypeScript engineer specialising in security. Review the following Next.js API route for: (1) authentication bypass risks, (2) SQL injection or NoSQL injection vectors, (3) missing input validation, (4) unhandled promise rejections. Do not comment on style or variable naming. For each issue found: state severity (Critical / High / Medium), quote the line, explain why it is exploitable, and provide a corrected version. If no issues exist in a category, write \'None found.\'',
        },

        promptOutcome: {
          content: [
            'The structured prompt produces a triage-ready security report. For example, the open prompt can return a dozen comments about variable naming and one buried security finding the engineer never reads.',
          ],
        },

        chainOfThought: {
          title: 'How Does Chain-of-Thought Improve Complex Logic Review?',
          content: [
            'Chain-of-Thought (CoT) prompting — asking the model to trace data flow through each function before producing findings — surfaces logic bugs that single-step review misses, because the model must model the execution path explicitly rather than pattern-matching against common error signatures.',
            'Use this extension for any function with complex conditional logic: "Before identifying bugs: trace the input data through each branch of this function step by step. Identify every path where a null, empty string, or unexpected type could propagate. Then list every path that reaches an unhandled state."',
          ],
        },

        security: {
          id: 'security',
          title: 'How Do You Perform Security-Focused AI Code Review?',
          content: [
            'AI-powered SAST (Static Application Security Testing) tools trained on real-world vulnerability datasets scored 84–92 out of 100 on AI-generated code in a 2025 third-party comparison (not measured by PromptQuorum).',
            'Rule-based static analysis applies fixed patterns, while AI-assisted tools also reason about how code paths interact. The two are complementary, which is why many teams run a rule engine as the merge gate and an AI reviewer or scanner alongside it.',
            'Three security-focused tools, scored in a 2025 third-party comparison on AI-generated code (sanj.dev; not measured by PromptQuorum):',
          ],
          columns: ['Tool', 'Score (third-party)', 'False positives (cited by source)', 'Best For'],
          rows: [
            { Tool: '[Snyk Code + DeepCode AI](https://snyk.io)', 'Score (third-party)': '92/100', 'False positives (cited by source)': '8%', 'Best For': 'Teams shipping daily with IDE integration' },
            { Tool: '[Semgrep Enterprise](https://semgrep.dev)', 'Score (third-party)': '87/100', 'False positives (cited by source)': '12%', 'Best For': 'Policy-as-code; custom YAML rule packs' },
            { Tool: '[GitHub Advanced Security (CodeQL)](https://codeql.github.com)', 'Score (third-party)': '84/100', 'False positives (cited by source)': '5%', 'Best For': 'GitHub-first orgs; deep semantic coverage' },
          ],
          tableFormat: true,
          image: '/images/code-review-security-steps-en.svg',
          imageCaption: 'Four security categories for AI code review prompts: injection, authentication, secrets and business logic.',
        },

        securityDetails: {
          content: [
            'Snyk Code detects SQL injection, cross-site scripting (XSS), weak cryptographic defaults, and hardcoded credentials in real time as developers write code — before a PR is even opened. CodeQL performs semantic analysis using an Abstract Syntax Tree (AST), making it capable of detecting complex multi-step vulnerability chains that pattern-matching tools miss.',
          ],
        },

        bugTriaging: {
          id: 'bug-triaging',
          title: 'What Is AI Bug Triaging?',
          content: [
            'AI-powered bug triaging classifies bugs by severity, predicts production impact and routes issues to the right engineer, reducing the time engineers spend debating priority.',
            'AI bug triaging is the downstream step after detection. In a paper by Khaleefulla, Sudeep and Savithri ([IJERT](https://www.ijert.org/automated-bug-categorization-and-task-assignment-system-using-artificial-intelligence-a-comprehensive-frame-work-for-enhanced-software-development-workflow-optimization)), the authors report over 85% accuracy in bug classification, 82% precision in priority prediction and a 65% reduction in average triage time for their system. These are the authors\' own results, not measured by PromptQuorum.',
            'The gain comes mainly from faster classification and routing rather than faster fixing. Severity conventions differ between projects, so accuracy reported for one system may not transfer to yours; pilot on your own backlog before relying on it.',
          ],
          callouts: [
            { type: 'info', label: 'Did You Know', text: 'The time saving in AI triage is not faster fixing — it is faster classification and routing. Engineers spend less time debating priority and more time resolving the issues that matter.' },
          ],
        },

        contextWindow: {
          id: 'context',
          title: 'Why Does Context Window Size Determine Codebase Coverage?',
          content: [
            'A model\'s context window determines how much of your codebase it can analyse simultaneously — the difference between reviewing a single file, a full PR diff, and an entire repository determines which bugs are detectable.',
            'Cloud frontier models now offer context windows around 1M tokens, and open-weight models such as Llama 4 Scout reach 10M tokens locally with no code leaving your infrastructure. Lines-of-code figures are estimates at roughly 10–13 tokens per line; check each vendor\'s documentation for its current limit.',
          ],
          columns: ['Model class', 'Context Window', 'Lines of Code (estimate)', 'Use Case'],
          rows: [
            { 'Model class': 'Cloud frontier models', 'Context Window': 'Around 1M tokens', 'Lines of Code (estimate)': '~75,000–100,000 lines', 'Use Case': 'Full-project PR review' },
            { 'Model class': 'Llama 4 Scout (local, Meta)', 'Context Window': '10M tokens', 'Lines of Code (estimate)': '~750,000–1,000,000 lines', 'Use Case': 'Largest context, fully private' },
          ],
          tableFormat: true,
        },

        globalContext: {
          id: 'regional',
          title: 'How Do Regional Regulations Affect AI Code Review?',
          content: [
            'European enterprises sending source code to external AI APIs may need a Data Protection Impact Assessment (DPIA) under GDPR Article 35 before deployment, particularly when the code or the data it touches involves personal data processing. GDPR and the EU AI Act can apply at the same time to AI-assisted code review when personal data is processed, so involve your data protection officer before rollout. This is general information, not legal advice; confirm the requirements with your data protection officer or counsel.',
            'For EU teams, CodeRabbit offers self-hosted deployment on its Enterprise plan (500+ seats per its docs), although the self-hosted agent still sends prompts and code to the LLM provider you configure. Open-weight models, including Mistral AI (France) models, can be run locally via Ollama for teams that must keep code out of third-party clouds.',
            'Teams in China may use open-weight models such as Qwen3 (Alibaba) and DeepSeek as locally deployable code review models; both support Chinese-language code comments and documentation, which matters for mixed-language codebases. Teams in Japan working under METI data governance guidelines may run Llama 4 Scout or Llama 3.3-based review workflows locally via Ollama — Llama 4 Scout is a 67 GB download there and needs memory to match — so code does not reach external APIs.',
          ],
        },

        relatedReading: {
          title: 'Related Reading',
          items: [
            '[Write Better Code With AI](/prompt-engineering/write-better-code-with-ai) — how to structure prompts for code generation that produces reviewable output',
            '[What Is Prompt Engineering?](/prompt-engineering/what-is-prompt-engineering) — foundational techniques for writing structured AI instructions',
            '[AI Limitations — What LLMs Can\'t Do](/prompt-engineering/ai-limitations-what-llms-cant-do) — the architectural reason AI code review produces false positives and misses context-dependent bugs',
            '[Chain-of-Thought Prompting](/prompt-engineering/chain-of-thought-prompting) — the reasoning technique used to trace execution paths for complex logic bug detection',
            '[Prompt Injection & Security](/prompt-engineering/prompt-injection-and-security) — security vulnerabilities in AI-assisted development workflows including code review manipulation',
            '[RAG Explained](/prompt-engineering/rag-explained) — how full-codebase indexing tools like Greptile use retrieval to extend context beyond model limits',
            '[Best Local LLMs for Code Review](/local-llms/best-local-llms-code-review) — local model alternatives for private code review',
            '[Best Local LLMs for Coding](/local-llms/best-local-llms-for-coding) — Kimi K2.6, Qwen 3.6, Devstral ranked for coding tasks',
            '[Constrained Prompting](/prompt-engineering/constrained-prompting) — the technique behind the "do NOT comment on style" instruction',
          ],
        },
        howToStart: {
          id: 'how-to',
          title: 'How to Use AI for Code Review',
          numberedItems: [
            '**Brief the AI on your codebase architecture, naming conventions, and constraints before asking it to review code.** Provide a short context doc: \'This is a Next.js app. We use TypeScript strict mode, no `any` types, all components must have JSDoc, all API endpoints must have rate limiting.\' Without this, the AI makes generic comments that miss project-specific issues.',
            '**Ask AI to check for specific categories of bugs: security, performance, logic, consistency.** Instead of \'review this code,\' ask: \'Review for security vulnerabilities (inputs, auth, data exposure), then check if this pattern matches our established error handling.\' Specific questions produce more focused, useful feedback.',
            '**Use Chain-of-Thought (CoT) prompting: ask the model to trace execution before producing feedback.** For complex functions, ask \'Trace the execution for input X, then identify any logic errors.\' This makes the AI\'s reasoning transparent and catches subtle bugs humans might miss.',
            '**Use multi-model code review for high-risk changes (auth, payments, infrastructure).** Run the same code through three models from different vendors. When all three flag the same issue, it\'s a strong signal. When only one model catches something, investigate carefully.',
            '**Treat AI as a first-pass filter, not the final arbiter.** AI is excellent at catching obvious bugs (missing returns, type mismatches, SQL injection patterns) but can miss context-specific issues (performance implications, scaling problems, team conventions). Always have a human review AI-based feedback.',
          ],
        },

        commonMistakes: {
          id: 'common-mistakes',
          title: 'Common Mistakes in AI Code Review',
          mistakes: [
            {
              mistake: 'Deploying AI review with default settings and no prompt customization.',
              problem: 'Default AI review can produce mostly style comments. Developers start ignoring all comments. Critical security findings get buried.',
              fix: 'Use the 5-part prompt framework. Explicitly exclude style/naming. Scope to logic, security, and performance.',
            },
            {
              mistake: 'Using AI code review as the only review layer.',
              problem: 'AI reviewers caught 44–82% of seeded bugs in Greptile\'s July 2025 benchmark — not 100%. Context-specific issues (scaling implications, team conventions, business logic errors) require human judgment.',
              fix: 'AI is the first-pass filter. Human reviewers focus on architecture, business logic, and the bugs AI misses.',
            },
            {
              mistake: 'Reviewing only PR diffs without codebase context.',
              problem: 'Bugs caused by cross-file interactions are invisible to tools that only see changed lines. A function change that breaks a caller in another file won\'t be caught.',
              fix: 'Check each vendor\'s docs for how much repository context it uses. Prefer tools that index the whole repository for high-risk changes and reserve diff-focused review for low-risk PRs.',
            },
            {
              mistake: 'Not measuring developer action rate on AI comments.',
              problem: 'Without tracking what percentage of AI comments developers act on, you can\'t tell if the tool is producing value or noise. Teams assume AI review is working when it may have already collapsed.',
              fix: 'Track action rate monthly. If below 40%, tighten prompt scope. If below 20%, the tool is producing pure noise — reconfigure or replace.',
            },
          ],
        },

        faq: {
          id: 'faq',
          title: 'AI Code Review FAQ',
          faqs: [
            {
              q: 'What is the most accurate AI code review tool in 2026?',
              a: 'No tool is the most accurate in every test. In a July 2025 benchmark run by Greptile on 50 bugs from five open-source repositories, Greptile caught 82%, Cursor Bugbot 58%, GitHub Copilot 52% and CodeRabbit 44% (default settings, hosted plans). Because Greptile sells one of the tools tested and independent results may differ, use the figures as a starting point and run a two-week trial on your own pull requests. For security scanning, Snyk Code is a separate category: a scanner that complements a pull-request reviewer.',
            },
            {
              q: 'CodeRabbit vs Greptile: which should I choose, and is CodeRabbit worth it?',
              a: 'Choose Greptile if the highest seeded-bug catch rate matters most: it caught 82% against CodeRabbit\'s 44% in Greptile\'s own July 2025 test, and Pro bills prepaid credits at $1 each with no seat fees. Choose CodeRabbit if you want free reviews on public repositories, fixed per-review prices ($1 on Essentials, $3 on Advanced) or PR Security Review on Advanced. Both offer a 14-day trial and reserve self-hosting for Enterprise. Whether CodeRabbit is worth it depends on pull request volume and size, so estimate the bill from your own history.',
            },
            {
              q: 'Are CodeRabbit and Greptile free?',
              a: 'Partly. CodeRabbit reviews public repositories for free, and its Free plan gives private repositories PR summaries plus IDE and CLI reviews; full private pull request reviews cost $1 (Essentials) or $3 (Advanced) each, with a 14-day trial. Greptile Starter is free for one active developer with 50 credits per month; Pro credits cost $1 each, and qualifying non-commercial open-source projects can apply for free access.',
            },
            {
              q: 'Does Greptile support Bitbucket?',
              a: 'Yes. Greptile\'s own materials say it works with GitHub, GitLab, Bitbucket and Cursor Origin, and its pricing page lists Bitbucket Data Center under self-hosted Enterprise deployments. CodeRabbit, Qodo and Cursor Bugbot also list Bitbucket support.',
            },
            {
              q: 'What are the best Greptile alternatives?',
              a: 'The closest alternatives are CodeRabbit, Qodo, Cursor Bugbot, GitHub Copilot code review and Graphite Agent (Cursor announced its acquisition of Graphite on December 19, 2025). In Greptile\'s July 2025 test Bugbot caught 58%, Copilot 52% and CodeRabbit 44%; Qodo was not tested. Pick by Git platform, by price model (per review, credits or usage) and by deployment (self-hosting is an Enterprise feature at CodeRabbit, Greptile and Qodo).',
            },
            {
              q: 'Which AI code review tools offer self-hosted or on-prem deployment, and can I bring my own LLM key?',
              a: 'CodeRabbit (Enterprise plan; its docs say it is offered to customers with 500+ seats and supports GitHub Enterprise Server, GitLab self-managed, Azure DevOps and Bitbucket Data Center), Greptile (Enterprise) and Qodo (Enterprise: single-tenant SaaS, on-prem and air-gapped) document self-hosting. Self-hosted CodeRabbit still sends prompts and source code to the LLM provider you configure, and its docs say you can connect your own LLM provider or account. CodeRabbit\'s CLI reviews local changes before a pull request but authenticates against CodeRabbit\'s backend. For code that must never leave your infrastructure, run an open-weight model locally.',
            },
            {
              q: 'Is Snyk an AI code review tool?',
              a: 'Snyk Code is a security scanner with AI assistance that checks code in the IDE, pull requests and CI. Snyk\'s plans page lists real-time scanning and source-code-manager integrations but not AI pull request summaries or general code review. The Free plan covers 100 Snyk Code tests per month, Team starts at $25 per month for up to 10 developers, and Enterprise is credit-based. Pair it with a pull request reviewer such as CodeRabbit or Greptile; SonarQube is likewise primarily rule-based static analysis rather than an LLM reviewer.',
            },
            {
              q: 'How much does AI code review reduce review time?',
              a: 'We found no independent figure that transfers to every team. Vendor pages quote single customers, for example a Rippling engineering leader saying Cursor Bugbot helps give back 40% of time spent on code reviews. In the Khaleefulla et al. paper (IJERT), the authors report a 65% reduction in average triage time for their AI triage system. Measure your own review time and the share of AI comments developers act on before and after a trial.',
            },
            {
              q: 'How does AI code review compare to traditional static analysis (SAST)?',
              a: 'Rule-based SAST applies fixed vulnerability signatures, which makes results repeatable but can miss how code paths interact. AI-powered tools add contextual reasoning, though their output can vary between runs. sanj.dev scored Snyk Code, Semgrep Enterprise and CodeQL at 84–92/100 on AI-generated code (not measured by PromptQuorum). The two approaches are complementary.',
            },
            {
              q: 'Is AI code review GDPR-compliant for European teams?',
              a: 'Not automatically. Sending source code that touches personal data processing to external AI APIs may require a Data Protection Impact Assessment (DPIA) under GDPR Article 35; ask your data protection officer. GDPR and the EU AI Act can apply at the same time. For strict requirements, use self-hosting (CodeRabbit Enterprise, offered to 500+ seat customers, still sends code to the LLM provider you configure) or run open-weight models locally via Ollama so no code leaves your infrastructure.',
            },
            {
              q: 'Does Chain-of-Thought prompting improve AI code review quality?',
              a: 'Yes — for complex logic with multiple conditional branches, Chain-of-Thought (CoT) prompting asks the model to trace data flow through each execution path before generating findings. This surfaces logic bugs that pattern-matching misses, because the model must explicitly model every path a null value or unexpected input type can take through the function — rather than matching the code against templates of common errors. CoT is most valuable for security-sensitive functions and complex state management; it adds latency and is unnecessary for simple utility functions.',
            },
            {
              q: 'What share of AI code review comments are actually useful?',
              a: 'We could not confirm a verified public figure, and the share varies by tool, prompt and codebase, so measure it: count the share of AI comments your developers act on over a month. If most comments are ignored, tighten the scope — explicitly exclude style comments and ask for logic, security and performance findings only — and re-measure.',
            },
            {
              q: 'Which AI model is best for code review?',
              a: 'There is no single best model. Run the same high-risk change through two or three models from different vendors and treat issues flagged by more than one as high-confidence. Models differ in context window (cloud frontier models offer around 1M tokens, roughly 75,000–100,000 lines of code; Llama 4 Scout supports 10M tokens locally), in how well they follow a scope instruction, and in cost per review. Test candidates on your own past pull requests with known bugs before standardising.',
            },
            {
              q: 'How do I reduce false positives in AI code review?',
              a: 'Three techniques: (1) scope the prompt explicitly — "review only for logic bugs, security vulnerabilities, and performance regressions; do NOT comment on style or naming"; (2) add a noise instruction — "if you find nothing in a category, write None found, do not add padding comments"; (3) use Chain-of-Thought for complex functions — ask the model to trace execution paths before producing findings. Track the share of comments developers act on and tighten the scope if it drops below 40%.',
            },
            {
              q: 'How should I integrate AI code review into our CI/CD pipeline?',
              a: 'Most tools install as a GitHub or GitLab app or bot that reviews every pull request automatically; platform support varies, so check the comparison table above. Run AI review in parallel with other checks (linting, unit tests) and block merges only for critical security findings, leaving other findings as advisory comments for developer discretion.',
            },
            {
              q: 'Can AI code review detect security vulnerabilities better than dedicated SAST tools?',
              a: 'Comparisons by third parties such as sanj.dev scored the security tools Snyk Code, Semgrep Enterprise and CodeQL at 84–92/100 on AI-generated code (not measured by PromptQuorum), and rule-based static analysis remains useful as a fast merge gate. An AI reviewer adds context but its output can vary between runs. Use lightweight SAST and linting for speed, and add AI review for high-risk changes (authentication, payments, infrastructure).',
            },
            {
              q: 'Can I run AI code review locally for fully private code?',
              a: 'Yes. Devstral Small 2 (24B, Mistral AI, a 15 GB download in Ollama) and Llama 4 Scout (a 67 GB download, 10M context) can run on your own hardware via Ollama. Inference then happens locally, so code is not sent to a cloud reviewer; this can remove the third-party processing step a DPIA would otherwise need to cover, but check model download and update behaviour with your security team. Smaller local models may miss issues that larger cloud models catch, so test them on your own past pull requests.',
            },
            {
              q: 'What is the best AI code review tool for small teams (under 10 developers)?',
              a: 'GitHub Copilot code review is a low-friction option if your team already pays for a Copilot plan that includes it; usage is billed in AI credits. CodeRabbit reviews public repositories for free, Greptile Starter is free for one active developer, Snyk Code Free covers 100 tests per month, and Qodo has a 14-day trial but no permanent free tier. Promptfoo (free, open-source) can automate code review assertions in CI/CD. With per-review billing, watch pull request volume before you set a budget.',
            },
            {
              q: 'CodeRabbit vs Snyk: which one do I need?',
              a: 'They solve different problems. CodeRabbit is a pull request reviewer that comments on logic, design and, on Advanced, security findings; Snyk Code is a security scanner that also sits beside Snyk\'s dependency, container and infrastructure-as-code scanning. If you can only pick one, choose Snyk for vulnerability scanning coverage, and CodeRabbit for faster feedback on every pull request. Many teams run both.',
            },
            {
              q: 'Does Greptile security review post findings on pull requests, and what does it cost?',
              a: 'Yes. Greptile says its security review combines Opengrep rule scanning, dependency CVE checks and an AI agent on every pull request, and that it is enabled for all users. Its pricing page lists no separate security price: reviews draw credits at $1 each. CodeRabbit instead includes PR Security Review in Advanced at $3 per review.',
            },
            {
              q: 'SonarQube vs Greptile: which fits private repositories?',
              a: 'SonarQube applies fixed quality and security rules and can block a merge with a quality gate; Greptile writes contextual review comments using your repository as context. For private code, check where analysis runs: Greptile offers self-hosting only on Enterprise. Teams often use the rule engine as the merge gate and the AI reviewer as a second reader.',
            },
            {
              q: 'Is Greptile worth it, and how noisy are its comments?',
              a: 'PromptQuorum has not tested Greptile. Its published 82% catch rate counts only whether the seeded bug was found and ignores false positives and style comments, so it says nothing about noise. Run the 14-day Pro trial on recent pull requests and track the share of comments your developers act on and the credits each review used.',
            },
            {
              q: 'What is a good prompt for AI code review?',
              a: 'State the role, the scope, the context, the output format and a noise rule. For example: "You are a senior TypeScript engineer. Review only for logic bugs, missing edge cases and security vulnerabilities, not style. For each issue give severity, the line, the risk and a fix. If a category has no issues, write None found."',
            },
          ],
        },

        sources: {
          id: 'sources',
          title: 'Sources & Further Reading',
          items: [
            '[Greptile, 2025. "AI code review bug catch benchmark"](https://www.greptile.com/benchmarks) — vendor-run evaluation of five tools on 50 seeded bugs from five open-source repositories (July 2025); source of the 82% / 58% / 52% / 44% catch rates',
            '[CodeRabbit pricing](https://www.coderabbit.ai/pricing) and [plan limits](https://docs.coderabbit.ai/management/plans) — per-review prices, Free plan, open-source access',
            '[CodeRabbit self-hosted documentation](https://docs.coderabbit.ai/self-hosted/github) — Enterprise self-hosting, supported platforms, 500+ seat offer, own-LLM-provider option',
            '[CodeRabbit CLI documentation](https://docs.coderabbit.ai/cli) — local review of uncommitted changes',
            '[OpenQodex README](https://github.com/openqodex/openqodex) and [privacy page](https://github.com/openqodex/openqodex/blob/main/docs/privacy.md) — free open-source review before a push, reviewer data flow, telemetry',
            '[Greptile pricing](https://www.greptile.com/pricing) — Starter, Pro credits, review tiers, Enterprise self-hosting',
            '[Qodo pricing](https://www.qodo.ai/pricing/) — Pro Team and Enterprise plans, trial, on-prem options',
            '[Snyk plans](https://snyk.io/plans/) — Snyk Code Free, Team and Enterprise limits',
            '[Cursor Bugbot documentation](https://cursor.com/docs/bugbot) — supported Git platforms and billing',
            '[GitHub Docs: Copilot code review](https://docs.github.com/en/copilot/concepts/agents/code-review) — plans that include code review and AI-credit billing',
            '[Graphite, 2025. "Effective prompt engineering for AI code reviews"](https://graphite.com/guides/effective-prompt-engineering-ai-code-reviews) — technical guide to scoped prompts for reducing false positives and improving signal',
            '[Sanjay, 2025. "Best AI Code Security Tools 2025: Snyk vs Semgrep vs CodeQL"](https://sanj.dev/post/ai-code-security-tools-comparison) — third-party benchmark of three SAST tools on AI-generated code (source of the 92 / 87 / 84 scores)',
            '[Khaleefulla, Sudeep and Savithri. "Automated Bug Categorization and Task Assignment System Using Artificial Intelligence" (IJERT)](https://www.ijert.org/automated-bug-categorization-and-task-assignment-system-using-artificial-intelligence-a-comprehensive-frame-work-for-enhanced-software-development-workflow-optimization) — authors\' own results: over 85% classification accuracy, 82% priority precision, 65% shorter triage time',
            '[DigitalApplied. "AI Code Review Automation: Complete Guide"](https://www.digitalapplied.com/blog/ai-code-review-automation-guide-2025) — overview of review tools and published vendor figures',
            '[Greptile security review](https://www.greptile.com/security-check) — scan types on pull requests',
            '[Greptile security practices](https://www.greptile.com/security) — self-hosting, LLM providers, AI-training opt-out',
            '[Martian Code Review Bench](https://withmartian.com/post/code-review-bench-v0) — open-source benchmark of AI code reviewers',
            '[Cursor Bugbot](https://cursor.com/bugbot) — average cost per review',
            '[Grok, "Cursor is now Grok Build"](https://grok.com/news/cursor-is-now-grok-build) — ownership and product naming',
            '[Graphite pricing](https://graphite.com/pricing) — plan prices and AI reviews',
            '[Ollama: devstral-small-2](https://ollama.com/library/devstral-small-2) and [llama4](https://ollama.com/library/llama4) — download sizes and context windows',
            '**Note:** Catch rates are vendor-reported and were not measured by PromptQuorum; prices are list prices from the vendor pages above. AI code review is a fast-moving market — verify current pricing and platform support on vendor websites before purchasing.',
          ],
        },

      },
    },

    de: {
      designSkin: 'hub',
      theme: 'Use Cases',
      heroImage: '/images/ai-code-review-overview-hero-de.webp',
      title: 'KI-Code-Review 2026: Die besten Tools im Ranking (CodeRabbit, Greptile, Snyk) + Prompt-Framework',
      intro: 'KI-Code-Review-Tools fanden in einem Benchmark, den Greptile im Juli 2025 mit 50 Bugs aus fünf Open-Source-Repositories durchgeführt hat, 44–82% der eingebauten Bugs. Betrachten Sie vom Hersteller durchgeführte Zahlen als Richtwert: Greptile verkauft eines der getesteten Tools, und unabhängige Ergebnisse können abweichen. Die praktische Herausforderung ist das Signal-Rausch-Verhältnis: KI-Reviewer können Logik- und Sicherheitsbefunde unter Stilkommentaren begraben, was Entwickler dazu bringt, sie zu ignorieren. Eng gefasste Prompts, die Sicherheit und Logik vor Formatierung priorisieren, sind der wichtigste Hebel.',
      leadAnswerBlock: '**In einem von Greptile im Juli 2025 durchgeführten Benchmark mit 50 eingebauten Bugs erkannte Greptile 82%, Cursor Bugbot 58%, GitHub Copilot 52% und CodeRabbit 44%. Da der Test vom Hersteller stammt, vergleichen Sie auch Preise, Plattformen und Self-Hosting und testen Sie zwei Tools an Ihren eigenen Pull Requests.**',
      publishDate: '2026-03-24',
      dateModified: '2026-12-22',
      toc: [
        { label: 'Zusammenfassung', anchor: 'key-takeaways' },
        { label: 'Was KI-Code-Review tatsächlich leistet', anchor: 'what-it-does' },
        { label: 'KI-Code-Review-Tools im Vergleich', anchor: 'tools' },
        { label: 'CodeRabbit vs Greptile', anchor: 'coderabbit-vs-greptile' },
        { label: 'Greptile-Alternativen', anchor: 'greptile-alternatives' },
        { label: 'Snyk und SonarQube vs KI-Reviewer', anchor: 'snyk-sonarqube' },
        { label: 'Sicherheitsprüfungen bei Pull Requests', anchor: 'security-checks' },
        { label: 'Self-Hosting und Bring-Your-Own-LLM', anchor: 'self-hosted-byo' },
        { label: 'Das Signal-Rausch-Problem', anchor: 'signal-noise' },
        { label: 'Prompts für KI-Code-Review schreiben', anchor: 'prompts' },
        { label: 'Das Code-Review-Prompt-Framework', anchor: 'framework' },
        { label: 'Sicherheitsorientiertes KI-Code-Review', anchor: 'security' },
        { label: 'KI-Bug-Triaging', anchor: 'bug-triaging' },
        { label: 'Kontextfenster und Codebase-Abdeckung', anchor: 'context' },
        { label: 'Globale und regionale Überlegungen', anchor: 'regional' },
        { label: 'So nutzen Sie KI für Code-Review', anchor: 'how-to' },
        { label: 'Häufige Fehler', anchor: 'common-mistakes' },
        { label: 'Weiterführende Lektüre', anchor: 'related-reading' },
        { label: 'FAQ', anchor: 'faq' },
        { label: 'Quellen', anchor: 'sources' },
      ],
      seoTitle: 'KI-Code-Review 2026: CodeRabbit vs Greptile vs Snyk',
      metaDescription: 'CodeRabbit vs Greptile vs Snyk vs Qodo im Vergleich: Preise, Gratis-Tarife, Self-Hosting, Bitbucket-Support und Erkennungsraten von 44–82% (Hersteller).',
      ogTitle: 'KI-Code-Review 2026: Die besten Tools im Ranking (CodeRabbit, Greptile, Snyk) + Prompt-Framework',
      ogDescription: 'CodeRabbit vs Greptile vs Snyk vs Qodo: Preise, Gratis-Tarife, Self-Hosting und herstellereigene Erkennungsraten — plus das 5-teilige Prompt-Framework gegen Stil-Rauschen.',
      twitterTitle: 'KI-Code-Review 2026: Die besten Tools im Ranking + Prompt-Framework',
      twitterDescription: 'CodeRabbit vs Greptile vs Snyk vs Qodo: Preise, Gratis-Tarife, Self-Hosting und Erkennungsraten. Mit 5-teiligem Prompt-Framework.',
      readTime: '13 Min. Lesezeit',
      educationalLevel: 'Intermediate',
      aboutTopics: ['KI-Code-Review', 'CodeRabbit', 'Statische Analyse'],
      howToName: 'So nutzen Sie KI für Code-Review',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        url: 'https://www.promptquorum.com/de/prompt-engineering/ai-code-review',
        inLanguage: 'de',
        headline: 'KI-Code-Review 2026: Die besten Tools im Ranking (CodeRabbit, Greptile, Snyk) + Prompt-Framework',
        description: 'CodeRabbit, Greptile, Qodo, Cursor Bugbot, GitHub Copilot und Snyk im Vergleich bei Preisen, Gratis-Tarifen, Self-Hosting und herstellereigenen Bug-Erkennungsraten (44–82%). Mit einem 5-teiligen Prompt-Framework gegen Review-Rauschen.',
        datePublished: '2026-03-24',
        dateModified: '2026-12-22',
        proficiencyLevel: 'Intermediate',
        author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com', logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' } },
        image: buildOgImageObject(OG_SLUG, 'de'),
        keywords: ['KI-Code-Review', 'Code-Review-Tools', 'CodeRabbit', 'Greptile', 'Statische Analyse', 'SAST', 'GitHub Copilot', 'Prompt Engineering', 'Sicherheitstests'],
        mentions: [
          { '@type': 'SoftwareApplication', name: 'CodeRabbit' },
          { '@type': 'SoftwareApplication', name: 'Greptile' },
          { '@type': 'SoftwareApplication', name: 'Snyk Code' },
          { '@type': 'SoftwareApplication', name: 'GitHub Copilot' },
          { '@type': 'SoftwareApplication', name: 'Qodo' },
          { '@type': 'SoftwareApplication', name: 'Cursor Bugbot' },
          { '@type': 'SoftwareApplication', name: 'Graphite Agent' },
        ],
        about: [
          { '@type': 'Thing', name: 'KI-Code-Review-Tools', description: 'Automatisierte Software-Tools, die Code-PRs analysieren und Bugs, Sicherheitslücken und Stilprobleme erkennen' },
          { '@type': 'Thing', name: 'Signal-Rausch-Problem', description: 'Die Herausforderung, dass KI-Review-Kommentare von Stilfragen statt von Logikfehlern dominiert sein können' },
          { '@type': 'Thing', name: 'Prompt Engineering für Code-Review', description: 'Techniken zur Strukturierung von KI-Anweisungen, damit Logik- und Sicherheitsbefunde Vorrang vor Stilkommentaren haben' },
          { '@type': 'Thing', name: 'Chain-of-Thought-Prompting', description: 'Die Methode, KI-Modelle Ausführungspfade Schritt für Schritt nachvollziehen zu lassen, bevor sie Bugs benennen' },
          { '@type': 'Thing', name: 'Code-Review-Automatisierung', description: 'Integration von KI-Code-Review-Tools in CI/CD-Pipelines und Pull-Request-Workflows' },
          { '@type': 'Thing', name: 'Datenschutz beim KI-Code-Review', description: 'Überlegungen zum Einsatz von KI-Code-Review unter europäischen Datenschutzanforderungen' },
        ],
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['.article-intro', '.key-takeaways']
        }
      },
      howToSchema: {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        inLanguage: 'de',
        name: 'So nutzen Sie KI für Code-Review',
        step: [
          { '@type': 'HowToStep', position: 1, name: 'Die KI über Codebase-Architektur und Rahmenbedingungen briefen' },
          { '@type': 'HowToStep', position: 2, name: 'Nach bestimmten Bug-Kategorien fragen, nicht nach einem allgemeinen Review' },
          { '@type': 'HowToStep', position: 3, name: 'Chain-of-Thought nutzen, um Ausführungspfade nachzuvollziehen' },
          { '@type': 'HowToStep', position: 4, name: 'Bei risikoreichen Änderungen ein Multi-Modell-Review durchführen' },
          { '@type': 'HowToStep', position: 5, name: 'KI als Filter für die erste Prüfung behandeln, nicht als letzte Instanz' },
        ],
      },
      quickFacts: [
        '**Höchste Erkennungsrate im von Greptile durchgeführten Test:** Greptile mit 82% (vom Hersteller durchgeführt, Juli 2025, 50 eingebaute Bugs) — Cursor Bugbot 58%, GitHub Copilot 52%, CodeRabbit 44%',
        '**Preismodelle unterscheiden sich:** CodeRabbit $1 pro Review bei Essentials ($3 bei Advanced); Greptile Pro $1 pro Review-Credit; Cursor Bugbot etwa $1,00–$1,50 pro Review; Snyk Code Team ab $25 pro Monat',
        '**Kostenlose Optionen:** CodeRabbit für öffentliche Repositories, plus PR-Zusammenfassungen für private; Greptile Starter für einen Entwickler; Snyk Code Free (100 Tests pro Monat)',
        '**Self-Hosting:** nur in Enterprise-Tarifen bei CodeRabbit (500+ Sitzplätze laut Dokumentation), Greptile und Qodo',
        '**Das Signalproblem:** KI-Reviewer können Logik- und Sicherheitsbefunde unter Stilkommentaren begraben — messen Sie den Anteil der Kommentare, die Ihre Entwickler umsetzen',
        '**Die Lösung:** eng gefasste Prompts (5-teiliges Framework) verlagern die Kommentare hin zu Logik und Sicherheit',
      ],
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        inLanguage: 'de',
        name: 'KI-Code-Review-Tools im Vergleich 2026',
        numberOfItems: 5,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Greptile', description: '82% Erkennungsrate in Greptiles Benchmark vom Juli 2025 (vom Hersteller durchgeführt). Kostenloser Starter-Tarif für einen Entwickler; Pro für $1 pro Review-Credit. Self-Hosting im Enterprise-Tarif.' },
          { '@type': 'ListItem', position: 2, name: 'Cursor Bugbot', description: '58% Erkennungsrate im selben Benchmark. Nutzungsbasierte Abrechnung. GitHub, GitLab, Bitbucket und Azure DevOps Services.' },
          { '@type': 'ListItem', position: 3, name: 'GitHub Copilot', description: '52% Erkennungsrate im selben Benchmark. Code-Review in Copilot Pro, Pro+, Max, Business und Enterprise enthalten; Abrechnung in KI-Credits.' },
          { '@type': 'ListItem', position: 4, name: 'CodeRabbit', description: '44% Erkennungsrate im selben Benchmark. $1 pro Review bei Essentials, $3 bei Advanced. Kostenlos für öffentliche Repositories.' },
          { '@type': 'ListItem', position: 5, name: 'Qodo', description: 'In diesem Benchmark nicht enthalten. Pro Team ab $30 pro Monat in gemeinsamen Credits; Enterprise ergänzt On-Prem- und Air-Gapped-Betrieb.' },
        ],
      },
      sections: {

        tldr: {
          title: 'Zusammenfassung',
          isTldr: true,
          items: [
            'In einem von Greptile im Juli 2025 durchgeführten Benchmark (50 eingebaute Bugs) fanden KI-Reviewer 44–82%: Greptile 82%, Cursor Bugbot 58%, GitHub Copilot 52%, CodeRabbit 44% — vom Hersteller durchgeführt, daher nur ein Richtwert',
            'Die Abrechnung verlagert sich auf Preise pro Review: CodeRabbit verlangt $1 pro Review bei Essentials und $3 bei Advanced, Greptile Pro $1 pro Credit, Cursor Bugbot im Schnitt etwa $1,00–$1,50 pro Review; Snyk Code Team beginnt bei $25 pro Monat',
            'CodeRabbit prüft öffentliche Repositories kostenlos, Greptile Starter ist für einen Entwickler gratis; Qodo bietet eine 14-tägige Testphase, aber keinen dauerhaften Gratis-Tarif',
            'Self-Hosting ist bei CodeRabbit (laut Dokumentation für Kunden mit 500+ Sitzplätzen), Greptile und Qodo ein Enterprise-Feature; selbst gehostetes CodeRabbit sendet Code weiterhin an den von Ihnen konfigurierten LLM-Anbieter',
            'KI-Reviewer können Logik- und Sicherheitsbefunde unter Stilkommentaren begraben; keine öffentliche Datenbasis, die wir verifizieren konnten, beziffert das Verhältnis — messen Sie daher den Anteil der Kommentare, die Entwickler umsetzen, und heben Sie ihn mit eng gefassten Prompts an',
            'Snyk Code ist ein Sicherheits-Scanner (92/100 in einem Drittanbieter-Vergleich von drei Sicherheits-Tools aus dem Jahr 2025), kein allgemeiner Pull-Request-Reviewer — setzen Sie es neben einem KI-Reviewer ein',
            'Die DSGVO kann eine Datenschutz-Folgenabschätzung (Artikel 35) verlangen, bevor ein Cloud-basiertes KI-Code-Review Quellcode verarbeitet, der personenbezogene Daten berührt — klären Sie das mit Ihrem Datenschutzbeauftragten',
            'Cloud-Frontier-Modelle bieten Kontextfenster von rund 1M Tokens (etwa 75.000–100.000 Codezeilen, eine Schätzung); das Open-Weight-Modell Llama 4 Scout unterstützt lokal 10M Tokens',
          ],
        },

        definition: {
          id: 'what-it-does',
          title: 'Was KI-Code-Review tatsächlich leistet',
          snippets: [
            { type: 'in-one-sentence', text: 'KI-Code-Review ist ein Filter für die erste Prüfung, der Logikfehler, Sicherheitsprobleme und Verstöße gegen Standards in dem Moment sichtbar macht, in dem ein Pull Request geöffnet wird, sodass menschliche Reviewer ihre Zeit auf Logik und Architektur statt auf Variablennamen verwenden.' },
            { type: 'in-plain-terms', text: 'Stellen Sie es sich wie eine Rechtschreibprüfung für Code vor. Sie fängt die offensichtlichen Probleme ab, bevor eine Kollegin oder ein Kollege Ihren Pull Request überhaupt ansieht, sodass das menschliche Review die Frage klären kann, ob der Ansatz stimmt, statt ob Sie eine Null-Prüfung vergessen haben.' },
          ],
          content: [
            'KI-Code-Review-Tools analysieren Pull Requests, erkennen Logikfehler, markieren Sicherheitslücken, setzen Coding-Standards durch und erzeugen umsetzbare Korrekturvorschläge — in Sekunden statt in den Stunden, die ein manuelles Peer-Review braucht.',
            'Das klassische Peer-Code-Review gehört oft zu den zeitaufwendigsten Aufgaben in Software-Entwicklungs-Workflows: Senior-Entwickler müssen zwischen ihrer eigenen Arbeit und der Bewertung fremden Codes hin- und herwechseln. KI-Code-Review-Tools integrieren sich direkt in CI/CD-Pipelines und Pull-Request-Workflows — GitHub, GitLab, Bitbucket und Azure DevOps — und beginnen mit der Analyse, sobald ein PR geöffnet wird, ohne darauf zu warten, dass ein menschlicher Reviewer verfügbar ist.',
          ],
        },

        toolComparison: {
          id: 'tools',
          title: 'KI-Code-Review-Tools: Welches Sie einsetzen sollten',
          content: [
            'In einem von Greptile im Juli 2025 durchgeführten Benchmark mit 50 eingebauten Bugs fand Greptile 82%, Cursor Bugbot 58%, GitHub Copilot 52% und CodeRabbit 44% (Standardeinstellungen, gehostete Tarife). Greptile verkauft eines der getesteten Tools, und unabhängige Ergebnisse können abweichen; lesen Sie die Zahlen daher als Richtwert, nicht als Urteil.',
            'CodeRabbit rechnet für Neukunden jetzt pro Review ab: Essentials kostet $1 pro Review (bis 25 Dateien), Advanced $3 (bis 50 Dateien), Enterprise läuft über ein vertraglich zugesagtes Budget. Öffentliche Repositories werden kostenlos geprüft, und der Gratis-Tarif liefert für private Repositories PR-Zusammenfassungen sowie Reviews in IDE und CLI. Bestehende Sitzplatz-Abos behalten ihre Preise ($24 pro Entwickler und Monat für Essentials bei jährlicher Abrechnung).',
            'Greptile Starter ist für einen aktiven Entwickler kostenlos (50 Credits pro Monat). Pro kennt keine Sitzplatzgebühren: Ein Credit kostet $1, ein Base-Review verbraucht 1 Credit, ein Plus-Review 3 und ein Apex-Review 10. Qodo Pro Team beginnt bei $30 pro Monat für 2.000 gemeinsam genutzte Credits (laut Qodo etwa 19 PR-Reviews) und hat keinen dauerhaften Gratis-Tarif. GitHub Copilot Code Review gibt es in Copilot Pro, Pro+, Max, Business und Enterprise (nicht in Copilot Free) und verbraucht KI-Credits — GitHub nennt als Durchschnitt etwa $0,25 (Lite), $1,50 (Balanced) und $10 (Max) pro Review, zuzüglich GitHub-Actions-Minuten.',
          ],
          columns: ['Tool', 'Erkennungsrate (Herstellertest)', 'Git-Plattformen', 'Self-Hosting', 'Listenpreis'],
          rows: [
            { Tool: '[Greptile](https://www.greptile.com)', 'Erkennungsrate (Herstellertest)': '82%', 'Git-Plattformen': 'GitHub, GitLab, Bitbucket, Cursor Origin', 'Self-Hosting': 'Enterprise', 'Listenpreis': 'Starter kostenlos; Pro $1 pro Credit' },
            { Tool: '[Cursor Bugbot](https://cursor.com/bugbot)', 'Erkennungsrate (Herstellertest)': '58%', 'Git-Plattformen': 'GitHub, GitLab, Bitbucket, Azure DevOps', 'Self-Hosting': 'Selbst gehostetes Git unterstützt', 'Listenpreis': 'Nutzungsbasiert, ca. $1,00–$1,50 pro Review' },
            { Tool: '[GitHub Copilot](https://github.com/features/copilot)', 'Erkennungsrate (Herstellertest)': '52%', 'Git-Plattformen': 'GitHub', 'Self-Hosting': 'Nein', 'Listenpreis': 'In kostenpflichtigen Tarifen; Abrechnung in KI-Credits' },
            { Tool: '[CodeRabbit](https://www.coderabbit.ai)', 'Erkennungsrate (Herstellertest)': '44%', 'Git-Plattformen': 'GitHub, GitLab, Azure DevOps, Bitbucket', 'Self-Hosting': 'Enterprise (500+ Sitzplätze)', 'Listenpreis': '$1 pro Review (Essentials), $3 (Advanced)' },
            { Tool: '[Qodo](https://www.qodo.ai)', 'Erkennungsrate (Herstellertest)': 'Nicht getestet', 'Git-Plattformen': 'GitHub, GitLab, Bitbucket, Azure', 'Self-Hosting': 'Enterprise (On-Prem)', 'Listenpreis': 'Pro Team ab $30/Monat (Credits)' },
            { Tool: '[Snyk Code](https://snyk.io)', 'Erkennungsrate (Herstellertest)': 'Nicht getestet', 'Git-Plattformen': 'Über SCM-Integrationen', 'Self-Hosting': 'Keine Angabe', 'Listenpreis': 'Gratis; Team ab $25/Monat' },
            { Tool: 'Klassisches SAST', 'Erkennungsrate (Herstellertest)': 'Nicht getestet', 'Git-Plattformen': 'Unterschiedlich', 'Self-Hosting': 'Unterschiedlich', 'Listenpreis': 'Unterschiedlich' },
          ],
          tableFormat: true,
          callouts: [
            { type: 'info', label: 'Herkunft der Daten', text: 'Erkennungsraten: von Greptile durchgeführter Benchmark, Juli 2025, nicht von PromptQuorum gemessen. Listenpreise von den Preisseiten der Hersteller; Tarife ändern sich häufig, bestätigen Sie sie daher vor dem Kauf.' },
          ],
        },

        vsComparison: {
          id: 'coderabbit-vs-greptile',
          title: 'CodeRabbit vs Greptile: Preise, Plattformen und Erkennung im Vergleich',
          content: [
            'CodeRabbit und Greptile rechnen für Neukunden nach Nutzung ab: CodeRabbit pro Review ($1 bei Essentials, $3 bei Advanced), Greptile pro Credit ($1, gründlichere Reviews kosten mehr Credits). In Greptiles eigenem Benchmark vom Juli 2025 fand Greptile 82% der eingebauten Bugs, CodeRabbit 44%.',
            'Dieser Abstand stammt aus einem Herstellertest mit Standardeinstellungen, der nur wertete, ob der bekannte Bug gefunden wurde, nicht die Falsch-Positiven. Er sagt also nichts Sicheres über Ihren Code aus. Die Kosten hängen von PR-Größe und Review-Tiefe ab: CodeRabbit zählt bei großen PRs und erneuten Prüfungen zusätzliche Reviews, Greptile berechnet für Plus und Apex mehr Credits.',
            'Qodo ist eine dritte Option: Pro Team beginnt bei $30 pro Monat für 2.000 gemeinsam genutzte Credits, mit 14-tägiger Testphase und ohne dauerhaften Gratis-Tarif. Unterstützt werden GitHub, GitLab, Bitbucket und Azure DevOps.',
            'Für einen Test, den keiner der beiden Anbieter durchgeführt hat: Martian veröffentlicht den quelloffenen [Code Review Bench](https://withmartian.com/post/code-review-bench-v0) mit Offline- und laufend aktualisierter Online-Ansicht. CodeRabbit und Greptile haben ihn zu unterschiedlichen Zeitpunkten jeweils zu ihren Gunsten zitiert, lesen Sie daher die aktuelle Rangliste selbst.',
          ],
          columns: ['Faktor', 'CodeRabbit', 'Greptile'],
          rows: [
            { Faktor: 'Erkennungsrate (Greptile-Test)', CodeRabbit: '44%', Greptile: '82%' },
            { Faktor: 'Kostenloser Tarif', CodeRabbit: 'Öffentliche Repos gratis; PR-Zusammenfassungen privat', Greptile: 'Starter: 1 Entwickler, 50 Credits/Monat' },
            { Faktor: 'Einstiegspreis (kostenpflichtig)', CodeRabbit: '$1/Review; $3 bei Advanced', Greptile: '$1 pro Credit, keine Sitzplatzgebühr' },
            { Faktor: 'Testphase', CodeRabbit: '14 Tage Advanced, ohne Karte', Greptile: '14 Tage (Pro)' },
            { Faktor: 'Git-Plattformen', CodeRabbit: 'GitHub, GitLab, Azure DevOps, Bitbucket', Greptile: 'GitHub, GitLab, Bitbucket, Cursor Origin' },
            { Faktor: 'Self-Hosting', CodeRabbit: 'Enterprise (500+ Sitzplätze)', Greptile: 'Enterprise' },
            { Faktor: 'Eigener LLM-Anbieter', CodeRabbit: 'Dokumentiert (Self-Hosting)', Greptile: 'Ja (Self-Hosting)' },
          ],
          tableFormat: true,
        },

        alternatives: {
          id: 'greptile-alternatives',
          title: 'Greptile-Alternativen: CodeRabbit, Qodo, Cursor Bugbot, Copilot und Graphite',
          content: [
            'Die engsten Alternativen zu Greptile sind CodeRabbit, Qodo, Cursor Bugbot, GitHub Copilot Code Review und Graphite Agent. Wählen Sie nach Git-Plattform, nach Preismodell (Sitzplätze, Credits oder Nutzung) und nach Bereitstellung (Cloud oder selbst gehostet), nicht anhand eines einzelnen Benchmarks.',
          ],
          items: [
            '**CodeRabbit** — Abrechnung pro Review ($1 Essentials, $3 Advanced), kostenlos für öffentliche Repositories, Self-Hosting in Enterprise. 44% in Greptiles Test.',
            '**Qodo** — Pro Team ab $30 pro Monat in gemeinsam genutzten Credits, 14 Tage Testphase; GitHub, GitLab, Bitbucket und Azure DevOps; Enterprise ergänzt On-Prem- oder Air-Gapped-Betrieb, Gerrit und eigene LLM-Keys. Nicht in Greptiles Test.',
            '**Cursor Bugbot** — nutzungsbasiert, im Schnitt etwa $1,00–$1,50 pro Review; GitHub, GitLab, Bitbucket und Azure DevOps Services, einschließlich GitHub Enterprise Server, selbst gehostetem GitLab und Bitbucket Data Center. 58% in Greptiles Test. Cursor gehört seit August 2026 zu SpaceX, die App heißt jetzt Grok Build.',
            '**GitHub Copilot Code Review** — in Copilot Pro, Pro+, Max, Business und Enterprise enthalten, Abrechnung in KI-Credits (je nach Aufwandsstufe etwa $0,25 bis $10 pro Review). Fand 52% in Greptiles Test.',
            '**Graphite Agent** — der KI-Reviewer von Graphite; der Team-Tarif nennt unbegrenzte KI-Reviews für $40 pro Nutzer und Monat (jährliche Abrechnung). Cursor kündigte die Übernahme von Graphite am 19. Dezember 2025 an.',
          ],
        },

        snykSonar: {
          id: 'snyk-sonarqube',
          title: 'Snyk und SonarQube scannen auf Schwachstellen; KI-Reviewer lesen den Pull Request',
          content: [
            'Snyk Code ist ein Sicherheits-Scanner, kein allgemeiner Pull-Request-Reviewer: Es markiert Schwachstellen wie Injection und hartkodierte Zugangsdaten in der IDE, in Pull Requests und in CI, während CodeRabbit, Greptile oder Qodo Logik, Randfälle und Design im Diff kommentieren. Die meisten Teams setzen jeweils eines von beiden ein.',
            'Snyk-Code-Tarife ([snyk.io/plans](https://snyk.io/plans)): Free umfasst 100 Snyk-Code-Tests pro Monat; Team beginnt bei $25 pro Monat für Teams mit bis zu 10 Entwicklern (1.000 Tests pro Monat), wobei Preisübersichten Dritter eine Abrechnung pro aktivem Entwickler beschreiben, prüfen Sie daher die Summe vor dem Kauf; Enterprise läuft über Credits. Beide Tarife decken auch Scans von Open-Source-Abhängigkeiten, Containern und Infrastructure-as-Code ab. Die Tarifseite nennt weder KI-Zusammenfassungen von Pull Requests noch KI-Code-Review.',
            'SonarQube ist in erster Linie regelbasierte statische Analyse: Es wendet feste Qualitäts- und Sicherheitsregeln an und erzwingt Quality Gates, was deterministisch und wiederholbar ist. Ein LLM-Reviewer ergänzt kontextbezogene Kommentare, aber seine Ausgabe kann zwischen Durchläufen variieren; nutzen Sie daher die Regel-Engine als Merge-Gate und den KI-Reviewer als zusätzlichen Leser.',
          ],
        },

        securityChecks: {
          id: 'security-checks',
          title: 'Sicherheitsprüfungen bei Pull Requests: Greptile vs CodeRabbit vs Qodo vs Snyk',
          content: [
            'Greptile und CodeRabbit ergänzen Pull Requests beide um eine Sicherheitsprüfung, verpacken sie aber unterschiedlich: Bei Greptile ist sie standardmäßig aktiv, CodeRabbit führt PR Security Review in Advanced und Enterprise. PromptQuorum hat keine der beiden Sicherheitsfunktionen getestet, und wir haben keinen unabhängigen Benchmark zum Vergleich ihrer Schwachstellenerkennung gefunden.',
            'Prüfen Sie den Umgang mit Daten, bevor Sie privaten Code verbinden. Greptile gibt an, anonymisierte Cloud-Kundendaten zum Training von Modellen nutzen zu dürfen, solange ein Admin dies nicht unter Data & Privacy abschaltet; siehe die [Sicherheitsseite](https://www.greptile.com/security). Für einen fairen Vergleich öffnen Sie in jedem Tool dieselben früheren Pull Requests zu Authentifizierung, Abrechnung oder Parsern und zählen die Befunde, die Ihre Entwickler umsetzen würden.',
          ],
          columns: ['Tool', 'Was geprüft wird', 'Abrechnung'],
          rows: [
            { 'Tool': '[Greptile](https://www.greptile.com/security-check)', 'Was geprüft wird': 'Opengrep-Regeln, CVE-Abhängigkeiten, KI-Agent', 'Abrechnung': 'Kein eigener Preis; verbraucht Review-Credits' },
            { 'Tool': '[CodeRabbit](https://www.coderabbit.ai/pricing)', 'Was geprüft wird': 'Schweregrad, Erreichbarkeit, Merge-Sperre', 'Abrechnung': 'Advanced ($3 pro Review); Deep Scan extra' },
            { 'Tool': '[Qodo](https://www.qodo.ai)', 'Was geprüft wird': 'Agenten für kritische Fehler und Teamregeln', 'Abrechnung': 'In den Credit-Reviews enthalten' },
            { 'Tool': '[Snyk Code](https://snyk.io/plans/)', 'Was geprüft wird': 'Code, Abhängigkeiten, Container, IaC', 'Abrechnung': 'Gratis-Tarif; Team ab $25 pro Monat' },
          ],
          tableFormat: true,
        },

        selfHosted: {
          id: 'self-hosted-byo',
          title: 'Self-Hosting, On-Prem und Bring-Your-Own-LLM',
          content: [
            'Self-Hosting ist bei den drei Anbietern, die es dokumentieren — CodeRabbit, Greptile und Qodo —, ein Enterprise-Feature, und keiner nennt es für einen Self-Serve-Tarif. Für Code, der Ihre Infrastruktur nie verlassen darf, betreiben Sie ein Open-Weight-Modell lokal — siehe [Beste lokale LLMs für Code-Review](/de/local-llms/best-local-llms-code-review).',
          ],
          items: [
            '**CodeRabbit** — nur Enterprise; laut Dokumentation wird es Kunden mit 500+ Sitzplätzen angeboten und läuft als Container-Image gegen GitHub Enterprise Server, GitLab self-managed, Azure DevOps oder Bitbucket Data Center. Selbst gehostetes CodeRabbit sendet Review-Prompts und Quellcode weiterhin an den von Ihnen konfigurierten LLM-Anbieter, und laut Dokumentation können Sie Ihren eigenen LLM-Anbieter oder Ihr eigenes Konto anbinden.',
            '**Greptile** — nur Enterprise („self-host in your own infrastructure“), Installation per Docker Compose oder Helm; den LLM-Anbieter konfigurieren Sie selbst. Unterstützt werden unter anderem GitHub Enterprise, GitLab Self-Managed, Bitbucket Data Center, Gitea und Perforce.',
            '**Qodo** — Enterprise ergänzt Single-Tenant-SaaS, On-Prem- oder Air-Gapped-Betrieb, Gerrit-Unterstützung und eigene LLM-Keys.',
            '**CodeRabbit CLI** — prüft nicht committete lokale Änderungen, bevor ein Pull Request existiert. Es authentifiziert sich gegenüber dem Backend von CodeRabbit, und die von uns geprüfte Dokumentationsseite gibt nicht an, ob analysierter Code auf Ihrem Rechner bleibt; es ist daher kein Ersatz für ein vollständig lokales Review.',
            '**OpenQodex** — quelloffen unter Apache 2.0 und kostenlos nutzbar auf Ihrem Rechner, in Ihrer eigenen CI oder auf Ihrem eigenen Server; es hat weder einen eigenen Server noch ein eigenes Konto. Zuerst laufen Scanner, danach prüft vor dem Push ein separater Claude-Code- oder Codex-Prozess mit Ihrem eigenen Login (oder ein Modell mit Ihrem eigenen API-Schlüssel) die Änderung; dieser Reviewer sendet die Änderung weiterhin an seinen Modelldienst. Hersteller ist Qodex, nicht Qodo; das Projekt nennt sich selbst Pre-1.0. [Unser Test](/de/power-local-llm/openqodex-review).',
          ],
        },

        signalToNoise: {
          id: 'signal-noise',
          title: 'Warum ist das Signal-Rausch-Verhältnis beim KI-Code-Review ein Problem?',
          content: [
            'KI-Code-Review-Tools können viele Stilkommentare liefern und dennoch kritische Bugs übersehen (im oben genannten Herstellertest fanden sie 44–82%), das erzeugt ein Problem der Kommentarmenge, das zum Einbruch der Akzeptanz bei Entwicklern führen kann.',
            'Branchenleitfäden berichten häufig, dass KI-Reviewer im Verhältnis zu Logik- und Sicherheitsbefunden viele Kommentare zu Stil, Duplikation und Testabdeckung erzeugen. Eine öffentliche Datenbasis, die dieses Verhältnis beziffert, konnten wir nicht verifizieren; messen Sie es daher selbst: Der Anteil der KI-Kommentare, die Ihre Entwickler umsetzen, ist die Zahl, auf die es ankommt. Tools, deren Kommentare meist ignoriert werden, bringen Ingenieure dazu, jedes Feedback zu ignorieren, auch kritische Befunde.',
            'Eine wahrscheinliche Ursache sind die Trainingsdaten: Die Modelle sehen in den Codebasen, aus denen sie lernen, weit mehr Stilvarianten als Logikfehler und zeigen daher an, was häufig ist, nicht was am wichtigsten ist.',
            'Prompt Engineering, das das Modell anweist, Logik und Sicherheit vor Stil zu priorisieren, ist der wichtigste Hebel, um die Mischung zu verschieben; passen Sie den Prompt an und messen Sie die Aktionsrate danach erneut.',
            '**In einem Satz:** KI-Code-Review-Tools können überwiegend Stilkommentare erzeugen — eng gefasste Prompts und eine erfasste Aktionsrate halten Logik- und Sicherheitsbefunde sichtbar.',
          ],
          callouts: [
            { type: 'warning', label: 'Warnung', text: 'Teams, die KI-Code-Review ohne eng gefasste Prompts einführen, riskieren einen Einbruch der Akzeptanz bei Entwicklern. Ingenieure beginnen, ALLE Kommentare zu ignorieren — auch kritische Sicherheitsbefunde —, wenn die meisten Kommentare Rauschen sind. Konfigurieren Sie vor dem Rollout im Team immer explizite Review-Prioritäten.' },
          ],
        },

        promptStructure: {
          id: 'prompts',
          title: 'Wie schreibt man Prompts für KI-Code-Review?',
          content: [
            'Eng gefasste, kontextreiche Prompts — mit Angabe von Sprache, Framework, Review-Prioritäten und Ausgabeformat — verringern Falsch-Positive und verbessern die Signalqualität; vage Prompts wie „Überprüfe diesen Code“ erzeugen allgemeine Ausgaben mit viel Rauschen.',
            'Prompt Engineering ist die Praxis, KI-Anweisungen so zu strukturieren, dass die Modellausgabe eingegrenzt und gelenkt wird. Beim Code-Review ist ein expliziter Umfang einer der wichtigsten Hebel: Wenn Sie dem Modell genau sagen, welche Problemklassen es priorisieren soll, erzeugt es weniger Stilkommentare und mehr Logik- und Sicherheitsbefunde.',
          ],
          image: '/images/code-review-workflow-de.svg',
          imageCaption: 'KI-Code-Review-Workflow: Funktionskontext ergänzen, Review-Fokus festlegen, Ergebnisse priorisieren.',
        },

        promptFramework: {
          id: 'framework',
          title: 'Was ist das Code-Review-Prompt-Framework?',
          content: [
            'Verwenden Sie diese Struktur für jede KI-Code-Review-Anfrage:',
            '**In einfachen Worten:** Das Framework ist eine fünfteilige Vorlage (Rolle, Umfang, Kontext, Ausgabeformat, Rausch-Anweisung), die vage Code-Review-Anfragen in strukturierte Prompts verwandelt, die fokussiertere Ergebnisse liefern, weil sie ausdrücklich eingrenzen, worauf sich die KI konzentrieren soll.',
          ],
          items: [
            '**Rolle** — „Sie sind ein Senior Software Engineer mit Expertise in der Sicherheit von [Sprache/Framework].“',
            '**Umfang** — „Prüfen Sie nur auf: (1) Logikfehler, (2) fehlende Randfälle, (3) Sicherheitslücken, (4) Performance-Regressionen. Kommentieren Sie NICHT Stil, Benennung oder Formatierung.“',
            '**Kontext** — „Sprache: TypeScript. Framework: Next.js 14. Dieser Endpunkt verarbeitet Daten authentifizierter Nutzer — behandeln Sie alle Eingaben als nicht vertrauenswürdig.“',
            '**Ausgabeformat** — „Nennen Sie für jedes Problem den Schweregrad (Critical / High / Medium), zitieren Sie die betreffende Zeile, erklären Sie das Risiko und liefern Sie einen korrigierten Code-Ausschnitt.“',
            '**Rausch-Anweisung** — „Wenn Sie in einer Kategorie nichts finden, geben Sie „Keine gefunden“ an — fügen Sie keine Füllkommentare hinzu.“',
          ],
          callouts: [
            { type: 'pro-tip', label: 'Profi-Tipp', text: 'Eine der nützlichsten Zeilen, die Sie einem KI-Code-Review-Prompt hinzufügen können, lautet: „Kommentieren Sie NICHT Stil, Benennung oder Formatierung.“ Diese eine Einschränkung verringert das Kommentar-Rauschen und lenkt das Modell auf Logikfehler und Sicherheitsprobleme — die Befunde, die Produktionsvorfälle tatsächlich verhindern.' },
          ],
        },

        badGoodPrompts: {
          title: 'Was unterscheidet einen schlechten von einem guten Code-Review-Prompt?',
          content: ['**[Schlechter Prompt]**'],
          blockquote: 'Überprüfe diesen Code.',
        },

        goodPrompt: {
          title: 'Wie sieht ein guter Code-Review-Prompt aus?',
          content: ['**[Guter Prompt]**'],
          blockquote: 'Sie sind ein Senior-TypeScript-Engineer mit Schwerpunkt Sicherheit. Prüfen Sie die folgende Next.js-API-Route auf: (1) Risiken für eine Umgehung der Authentifizierung, (2) SQL-Injection- oder NoSQL-Injection-Vektoren, (3) fehlende Eingabevalidierung, (4) unbehandelte Promise-Rejections. Kommentieren Sie weder Stil noch Variablenbenennung. Nennen Sie für jedes gefundene Problem den Schweregrad (Critical / High / Medium), zitieren Sie die Zeile, erklären Sie, warum es ausnutzbar ist, und liefern Sie eine korrigierte Version. Wenn in einer Kategorie keine Probleme vorliegen, schreiben Sie „Keine gefunden.“',
        },

        promptOutcome: {
          content: [
            'Der strukturierte Prompt liefert einen Sicherheitsbericht, der sich direkt priorisieren lässt. Der offene Prompt kann zum Beispiel ein Dutzend Kommentare zu Variablennamen und einen vergrabenen Sicherheitsbefund, den der Entwickler nie liest.',
          ],
        },

        chainOfThought: {
          title: 'Wie verbessert Chain-of-Thought die Prüfung komplexer Logik?',
          content: [
            'Chain-of-Thought-Prompting (CoT) — das Modell wird aufgefordert, den Datenfluss durch jede Funktion nachzuvollziehen, bevor es Befunde liefert — deckt Logikfehler auf, die ein einstufiges Review übersieht, weil das Modell den Ausführungspfad explizit nachbilden muss, statt Muster gängiger Fehlersignaturen abzugleichen.',
            'Nutzen Sie diese Erweiterung für jede Funktion mit komplexer bedingter Logik: „Bevor Sie Bugs benennen: Verfolgen Sie die Eingabedaten Schritt für Schritt durch jeden Zweig dieser Funktion. Identifizieren Sie jeden Pfad, auf dem ein Null-Wert, ein leerer String oder ein unerwarteter Typ weitergegeben werden könnte. Listen Sie dann jeden Pfad auf, der in einem unbehandelten Zustand endet.“',
          ],
        },

        security: {
          id: 'security',
          title: 'Wie führt man ein sicherheitsorientiertes KI-Code-Review durch?',
          content: [
            'KI-gestützte SAST-Tools (Static Application Security Testing), die auf realen Schwachstellen-Datensätzen trainiert wurden, erreichten bei KI-generiertem Code in einem Drittanbieter-Vergleich von 2025 Werte von 84–92 von 100 (nicht von PromptQuorum gemessen).',
            'Regelbasierte statische Analyse wendet feste Muster an, während KI-gestützte Tools zusätzlich bewerten, wie Codepfade zusammenwirken. Beide ergänzen einander, weshalb viele Teams eine Regel-Engine als Merge-Gate und daneben einen KI-Reviewer oder Scanner einsetzen.',
            'Drei sicherheitsorientierte Tools, bewertet in einem Drittanbieter-Vergleich von 2025 an KI-generiertem Code (sanj.dev; nicht von PromptQuorum gemessen):',
          ],
          columns: ['Tool', 'Bewertung (Drittanbieter)', 'Falsch-Positive (laut Quelle)', 'Geeignet für'],
          rows: [
            { Tool: '[Snyk Code + DeepCode AI](https://snyk.io)', 'Bewertung (Drittanbieter)': '92/100', 'Falsch-Positive (laut Quelle)': '8%', 'Geeignet für': 'Teams mit täglichen Releases und IDE-Integration' },
            { Tool: '[Semgrep Enterprise](https://semgrep.dev)', 'Bewertung (Drittanbieter)': '87/100', 'Falsch-Positive (laut Quelle)': '12%', 'Geeignet für': 'Policy-as-Code; eigene YAML-Regelpakete' },
            { Tool: '[GitHub Advanced Security (CodeQL)](https://codeql.github.com)', 'Bewertung (Drittanbieter)': '84/100', 'Falsch-Positive (laut Quelle)': '5%', 'Geeignet für': 'GitHub-zentrierte Organisationen; tiefe semantische Abdeckung' },
          ],
          tableFormat: true,
          image: '/images/code-review-security-steps-de.svg',
          imageCaption: 'Vier Sicherheitskategorien für KI-Code-Review-Prompts: Injection, Authentifizierung, Secrets und Geschäftslogik.',
        },

        securityDetails: {
          content: [
            'Snyk Code erkennt SQL-Injection, Cross-Site-Scripting (XSS), schwache kryptografische Voreinstellungen und hartkodierte Zugangsdaten in Echtzeit, während Entwickler Code schreiben — noch bevor ein PR geöffnet wird. CodeQL führt eine semantische Analyse auf Basis eines Abstract Syntax Tree (AST) durch und kann damit komplexe, mehrstufige Schwachstellenketten erkennen, die Mustererkennungs-Tools entgehen.',
          ],
        },

        bugTriaging: {
          id: 'bug-triaging',
          title: 'Was ist KI-Bug-Triaging?',
          content: [
            'KI-gestütztes Bug-Triaging klassifiziert Bugs nach Schweregrad, sagt die Auswirkung auf die Produktion vorher und leitet Probleme an die richtige Ingenieurin oder den richtigen Ingenieur weiter, sodass weniger Zeit für Prioritätsdiskussionen draufgeht.',
            'KI-Bug-Triaging ist der nachgelagerte Schritt nach der Erkennung. In einer Arbeit von Khaleefulla, Sudeep und Savithri ([IJERT](https://www.ijert.org/automated-bug-categorization-and-task-assignment-system-using-artificial-intelligence-a-comprehensive-frame-work-for-enhanced-software-development-workflow-optimization)) berichten die Autoren bei ihrem System von über 85% Genauigkeit bei der Bug-Klassifizierung, 82% Präzision bei der Prioritätsvorhersage und einer um 65% verkürzten durchschnittlichen Triage-Zeit. Das sind die eigenen Ergebnisse der Autoren, nicht von PromptQuorum gemessen.',
            'Der Gewinn stammt hauptsächlich aus schnellerer Klassifizierung und Weiterleitung, nicht aus schnellerem Beheben. Konventionen zum Schweregrad unterscheiden sich zwischen Projekten, sodass die für ein System berichtete Genauigkeit nicht auf Ihres übertragbar sein muss; testen Sie mit Ihrem eigenen Backlog in einem Pilot, bevor Sie sich darauf verlassen.',
          ],
          callouts: [
            { type: 'info', label: 'Wussten Sie schon', text: 'Die Zeitersparnis beim KI-Triaging stammt nicht aus schnellerem Beheben, sondern aus schnellerer Klassifizierung und Weiterleitung. Ingenieure verbringen weniger Zeit mit Prioritätsdiskussionen und mehr Zeit mit der Lösung der Probleme, auf die es ankommt.' },
          ],
        },

        contextWindow: {
          id: 'context',
          title: 'Warum bestimmt die Größe des Kontextfensters die Codebase-Abdeckung?',
          content: [
            'Das Kontextfenster eines Modells bestimmt, wie viel Ihrer Codebase es gleichzeitig analysieren kann — der Unterschied zwischen der Prüfung einer einzelnen Datei, eines vollständigen PR-Diffs und eines gesamten Repositories entscheidet darüber, welche Bugs erkennbar sind.',
            'Cloud-Frontier-Modelle bieten inzwischen Kontextfenster von rund 1M Tokens, und Open-Weight-Modelle wie Llama 4 Scout erreichen lokal 10M Tokens, ohne dass Code Ihre Infrastruktur verlässt. Die Angaben zu Codezeilen sind Schätzungen bei etwa 10–13 Tokens pro Zeile; prüfen Sie die aktuelle Grenze in der Dokumentation des jeweiligen Anbieters.',
          ],
          columns: ['Modellklasse', 'Kontextfenster', 'Codezeilen (Schätzung)', 'Anwendungsfall'],
          rows: [
            { 'Modellklasse': 'Cloud-Frontier-Modelle', 'Kontextfenster': 'Rund 1M Tokens', 'Codezeilen (Schätzung)': '~75.000–100.000 Zeilen', 'Anwendungsfall': 'PR-Review über das gesamte Projekt' },
            { 'Modellklasse': 'Llama 4 Scout (lokal, Meta)', 'Kontextfenster': '10M Tokens', 'Codezeilen (Schätzung)': '~750.000–1.000.000 Zeilen', 'Anwendungsfall': 'Größter Kontext, vollständig privat' },
          ],
          tableFormat: true,
        },

        globalContext: {
          id: 'regional',
          title: 'Wie wirken sich regionale Vorschriften auf KI-Code-Review aus?',
          content: [
            'Europäische Unternehmen, die Quellcode an externe KI-APIs senden, benötigen vor dem Einsatz möglicherweise eine Datenschutz-Folgenabschätzung (DPIA) nach Artikel 35 DSGVO, insbesondere wenn der Code oder die Daten, die er berührt, die Verarbeitung personenbezogener Daten betreffen. DSGVO und EU-KI-Verordnung (EU AI Act) können beim KI-gestützten Code-Review gleichzeitig gelten, wenn personenbezogene Daten verarbeitet werden; binden Sie daher vor dem Rollout Ihre Datenschutzbeauftragte oder Ihren Datenschutzbeauftragten ein. Dies ist eine allgemeine Information, keine Rechtsberatung; klären Sie die Anforderungen mit Ihrer Datenschutzbeauftragten, Ihrem Datenschutzbeauftragten oder Ihrer Rechtsberatung.',
            'Für EU-Teams bietet CodeRabbit im Enterprise-Tarif eine selbst gehostete Bereitstellung an (500+ Sitzplätze laut Dokumentation), wobei der selbst gehostete Agent Prompts und Code weiterhin an den von Ihnen konfigurierten LLM-Anbieter sendet. Open-Weight-Modelle, darunter Modelle von Mistral AI (Frankreich), lassen sich für Teams, die Code aus Clouds von Drittanbietern heraushalten müssen, lokal über Ollama betreiben.',
            'Teams in China können offene Modelle wie Qwen3 (Alibaba) und DeepSeek lokal für das Code-Review einsetzen; beide verstehen chinesische Kommentare und Dokumentation, was bei mehrsprachigen Codebasen zählt. Teams in Japan, die unter den METI-Leitlinien zur Data Governance arbeiten, können Review-Workflows mit Llama 4 Scout oder Llama 3.3 lokal über Ollama betreiben — Llama 4 Scout ist dort ein 67-GB-Download und braucht entsprechend viel Speicher — sodass kein Code an externe APIs geht.',
          ],
        },

        relatedReading: {
          title: 'Weiterführende Lektüre',
          items: [
            '[Besseren Code mit KI schreiben](/de/prompt-engineering/write-better-code-with-ai) — wie Sie Prompts für Code-Generierung strukturieren, die prüfbare Ergebnisse liefert',
            '[Was ist Prompt Engineering?](/de/prompt-engineering/what-is-prompt-engineering) — grundlegende Techniken zum Schreiben strukturierter KI-Anweisungen',
            '[KI-Grenzen — was LLMs nicht können](/de/prompt-engineering/ai-limitations-what-llms-cant-do) — der architektonische Grund, warum KI-Code-Review Falsch-Positive erzeugt und kontextabhängige Bugs übersieht',
            '[Chain-of-Thought-Prompting](/de/prompt-engineering/chain-of-thought-prompting) — die Reasoning-Technik, mit der Ausführungspfade für die Erkennung komplexer Logikfehler nachvollzogen werden',
            '[Prompt Injection und Sicherheit](/de/prompt-engineering/prompt-injection-and-security) — Sicherheitslücken in KI-gestützten Entwicklungs-Workflows, einschließlich Manipulation von Code-Reviews',
            '[RAG erklärt](/de/prompt-engineering/rag-explained) — wie Tools mit Indexierung der gesamten Codebase wie Greptile per Retrieval den Kontext über Modellgrenzen hinaus erweitern',
            '[Beste lokale LLMs für Code-Review](/de/local-llms/best-local-llms-code-review) — lokale Modellalternativen für privates Code-Review',
            '[Beste lokale LLMs für Coding](/de/local-llms/best-local-llms-for-coding) — Kimi K2.6, Qwen 3.6, Devstral im Ranking für Coding-Aufgaben',
            '[Constrained Prompting](/de/prompt-engineering/constrained-prompting) — die Technik hinter der Anweisung „Kommentieren Sie NICHT Stil“',
          ],
        },
        howToStart: {
          id: 'how-to',
          title: 'So nutzen Sie KI für Code-Review',
          numberedItems: [
            '**Briefen Sie die KI über Ihre Codebase-Architektur, Namenskonventionen und Rahmenbedingungen, bevor Sie sie Code prüfen lassen.** Geben Sie ein kurzes Kontextdokument mit: „Dies ist eine Next.js-App. Wir nutzen den strikten TypeScript-Modus, keine `any`-Typen, alle Komponenten müssen JSDoc haben, alle API-Endpunkte müssen ein Rate Limiting haben.“ Ohne diesen Kontext liefert die KI allgemeine Kommentare, die projektspezifische Probleme verfehlen.',
            '**Lassen Sie die KI auf bestimmte Bug-Kategorien prüfen: Sicherheit, Performance, Logik, Konsistenz.** Fragen Sie statt „Überprüfe diesen Code“ lieber: „Prüfe auf Sicherheitslücken (Eingaben, Authentifizierung, Datenpreisgabe) und kontrolliere dann, ob dieses Muster zu unserer etablierten Fehlerbehandlung passt.“ Spezifische Fragen liefern fokussierteres, nützlicheres Feedback.',
            '**Nutzen Sie Chain-of-Thought-Prompting (CoT): Lassen Sie das Modell die Ausführung nachvollziehen, bevor es Feedback gibt.** Bitten Sie bei komplexen Funktionen: „Verfolge die Ausführung für Eingabe X und benenne dann alle Logikfehler.“ Das macht die Argumentation der KI nachvollziehbar und findet subtile Bugs, die Menschen entgehen könnten.',
            '**Nutzen Sie bei risikoreichen Änderungen (Authentifizierung, Zahlungen, Infrastruktur) ein Multi-Modell-Code-Review.** Lassen Sie denselben Code von drei Modellen verschiedener Anbieter prüfen. Wenn alle drei dasselbe Problem melden, ist das ein starkes Signal. Wenn nur ein Modell etwas findet, untersuchen Sie es sorgfältig.',
            '**Behandeln Sie die KI als Filter für die erste Prüfung, nicht als letzte Instanz.** KI ist hervorragend darin, offensichtliche Bugs zu finden (fehlende Returns, Typkonflikte, SQL-Injection-Muster), kann aber kontextspezifische Probleme übersehen (Performance-Folgen, Skalierungsprobleme, Team-Konventionen). Lassen Sie KI-basiertes Feedback immer von einem Menschen prüfen.',
          ],
        },

        commonMistakes: {
          id: 'common-mistakes',
          title: 'Häufige Fehler beim KI-Code-Review',
          mistakes: [
            {
              mistake: 'KI-Review mit Standardeinstellungen und ohne angepasste Prompts einführen.',
              problem: 'Standard-KI-Review kann überwiegend Stilkommentare erzeugen. Entwickler beginnen, alle Kommentare zu ignorieren. Kritische Sicherheitsbefunde gehen unter.',
              fix: 'Nutzen Sie das 5-teilige Prompt-Framework. Schließen Sie Stil und Benennung ausdrücklich aus. Beschränken Sie den Umfang auf Logik, Sicherheit und Performance.',
            },
            {
              mistake: 'KI-Code-Review als einzige Review-Ebene verwenden.',
              problem: 'KI-Reviewer fanden in Greptiles Benchmark vom Juli 2025 44–82% der eingebauten Bugs — nicht 100%. Kontextspezifische Probleme (Skalierungsfolgen, Team-Konventionen, Fehler in der Geschäftslogik) erfordern menschliches Urteilsvermögen.',
              fix: 'KI ist der Filter für die erste Prüfung. Menschliche Reviewer konzentrieren sich auf Architektur, Geschäftslogik und die Bugs, die der KI entgehen.',
            },
            {
              mistake: 'Nur PR-Diffs ohne Codebase-Kontext prüfen.',
              problem: 'Bugs, die durch Wechselwirkungen zwischen Dateien entstehen, sind für Tools unsichtbar, die nur geänderte Zeilen sehen. Eine Funktionsänderung, die einen Aufrufer in einer anderen Datei bricht, wird nicht erkannt.',
              fix: 'Prüfen Sie in der Dokumentation jedes Anbieters, wie viel Repository-Kontext er nutzt. Bevorzugen Sie bei risikoreichen Änderungen Tools, die das gesamte Repository indexieren, und reservieren Sie diff-fokussiertes Review für risikoarme PRs.',
            },
            {
              mistake: 'Die Aktionsrate der Entwickler bei KI-Kommentaren nicht messen.',
              problem: 'Ohne Erfassung, welcher Anteil der KI-Kommentare von Entwicklern umgesetzt wird, lässt sich nicht erkennen, ob das Tool Nutzen oder Rauschen erzeugt. Teams gehen davon aus, dass KI-Review funktioniert, obwohl die Akzeptanz möglicherweise längst eingebrochen ist.',
              fix: 'Erfassen Sie die Aktionsrate monatlich. Liegt sie unter 40%, grenzen Sie den Prompt-Umfang enger ein. Liegt sie unter 20%, erzeugt das Tool reines Rauschen — konfigurieren Sie es neu oder ersetzen Sie es.',
            },
          ],
        },

        faq: {
          id: 'faq',
          title: 'KI-Code-Review FAQ',
          faqs: [
            {
              q: 'Welches ist das genaueste KI-Code-Review-Tool im Jahr 2026?',
              a: 'Kein Tool ist in jedem Test das genaueste. In einem Benchmark, den Greptile im Juli 2025 mit 50 Bugs aus fünf Open-Source-Repositories durchgeführt hat, fand Greptile 82%, Cursor Bugbot 58%, GitHub Copilot 52% und CodeRabbit 44% (Standardeinstellungen, gehostete Tarife). Da Greptile eines der getesteten Tools verkauft und unabhängige Ergebnisse abweichen können, nutzen Sie die Zahlen als Ausgangspunkt und führen Sie eine zweiwöchige Testphase mit Ihren eigenen Pull Requests durch. Für Sicherheits-Scans ist Snyk Code eine eigene Kategorie: ein Scanner, der einen Pull-Request-Reviewer ergänzt.',
            },
            {
              q: 'CodeRabbit vs Greptile: Was sollte ich wählen, und lohnt sich CodeRabbit?',
              a: 'Wählen Sie Greptile, wenn die höchste Erkennungsrate bei eingebauten Bugs zählt: In Greptiles eigenem Test vom Juli 2025 waren es 82% gegenüber 44% bei CodeRabbit, und Pro rechnet über Prepaid-Credits zu je $1 ohne Sitzplatzgebühr ab. Wählen Sie CodeRabbit, wenn Sie kostenlose Reviews für öffentliche Repositories, feste Preise pro Review ($1 bei Essentials, $3 bei Advanced) oder PR Security Review in Advanced wollen. Beide bieten 14 Tage Testphase und reservieren Self-Hosting für Enterprise. Ob sich CodeRabbit lohnt, hängt von Anzahl und Größe Ihrer Pull Requests ab; schätzen Sie die Rechnung anhand Ihrer eigenen Historie.',
            },
            {
              q: 'Sind CodeRabbit und Greptile kostenlos?',
              a: 'Teilweise. CodeRabbit prüft öffentliche Repositories kostenlos, und der Gratis-Tarif liefert für private Repositories PR-Zusammenfassungen sowie Reviews in IDE und CLI; vollständige Reviews privater Pull Requests kosten $1 (Essentials) oder $3 (Advanced), mit 14 Tagen Testphase. Greptile Starter ist für einen aktiven Entwickler mit 50 Credits pro Monat gratis; Pro-Credits kosten je $1, und qualifizierte nicht-kommerzielle Open-Source-Projekte können kostenlosen Zugang beantragen.',
            },
            {
              q: 'Unterstützt Greptile Bitbucket?',
              a: 'Ja. Laut eigenen Angaben arbeitet Greptile mit GitHub, GitLab, Bitbucket und Cursor Origin, und die Preisseite nennt Bitbucket Data Center für selbst gehostete Enterprise-Installationen. Auch CodeRabbit, Qodo und Cursor Bugbot nennen Bitbucket-Unterstützung.',
            },
            {
              q: 'Was sind die besten Greptile-Alternativen?',
              a: 'Die engsten Alternativen sind CodeRabbit, Qodo, Cursor Bugbot, GitHub Copilot Code Review und Graphite Agent (Cursor kündigte die Übernahme von Graphite am 19. Dezember 2025 an). In Greptiles Test vom Juli 2025 fand Bugbot 58%, Copilot 52% und CodeRabbit 44%; Qodo wurde nicht getestet. Wählen Sie nach Git-Plattform, Preismodell (pro Review, Credits oder Nutzung) und Betriebsart (Self-Hosting ist bei CodeRabbit, Greptile und Qodo eine Enterprise-Funktion).',
            },
            {
              q: 'Welche KI-Code-Review-Tools bieten Self-Hosting oder On-Prem-Deployment, und kann ich einen eigenen LLM-Key verwenden?',
              a: 'CodeRabbit (Enterprise-Tarif; laut Dokumentation wird er Kunden mit 500+ Sitzplätzen angeboten und unterstützt GitHub Enterprise Server, GitLab self-managed, Azure DevOps und Bitbucket Data Center), Greptile (Enterprise) und Qodo (Enterprise: Single-Tenant-SaaS, On-Prem und Air-Gapped) dokumentieren Self-Hosting. Selbst gehostetes CodeRabbit sendet Prompts und Quellcode weiterhin an den von Ihnen konfigurierten LLM-Anbieter, und laut Dokumentation können Sie Ihren eigenen LLM-Anbieter oder Ihr eigenes Konto anbinden. Die CLI von CodeRabbit prüft lokale Änderungen vor einem Pull Request, authentifiziert sich aber gegenüber dem Backend von CodeRabbit. Für Code, der Ihre Infrastruktur nie verlassen darf, betreiben Sie ein Open-Weight-Modell lokal.',
            },
            {
              q: 'Ist Snyk ein KI-Code-Review-Tool?',
              a: 'Snyk Code ist ein Sicherheits-Scanner mit KI-Unterstützung, der Code in der IDE, in Pull Requests und in CI prüft. Die Tarifseite von Snyk nennt Echtzeit-Scans und Integrationen in Versionsverwaltungen, aber weder KI-Zusammenfassungen von Pull Requests noch allgemeines Code-Review. Der Gratis-Tarif umfasst 100 Snyk-Code-Tests pro Monat, Team beginnt bei $25 pro Monat für bis zu 10 Entwickler, Enterprise läuft über Credits. Kombinieren Sie es mit einem PR-Reviewer wie CodeRabbit oder Greptile; SonarQube ist ebenfalls vor allem regelbasierte statische Analyse und kein LLM-Reviewer.',
            },
            {
              q: 'Wie stark verkürzt KI-Code-Review die Review-Zeit?',
              a: 'Eine unabhängige Zahl, die für jedes Team gilt, haben wir nicht gefunden. Herstellerseiten zitieren einzelne Kunden, etwa eine Führungskraft aus der Entwicklung bei Rippling, laut der Cursor Bugbot 40% der Review-Zeit zurückgibt. In der Arbeit von Khaleefulla et al. (IJERT) berichten die Autoren für ihr KI-Triage-System von 65% kürzerer durchschnittlicher Triage-Zeit. Messen Sie Ihre eigene Review-Zeit und den Anteil umgesetzter KI-Kommentare vor und nach einer Testphase.',
            },
            {
              q: 'Wie schneidet KI-Code-Review im Vergleich zu klassischer statischer Analyse (SAST) ab?',
              a: 'Regelbasiertes SAST wendet feste Schwachstellensignaturen an: Die Ergebnisse sind reproduzierbar, das Zusammenspiel von Codepfaden kann aber unentdeckt bleiben. KI-Tools ergänzen kontextbezogenes Schlussfolgern, ihre Ausgabe kann jedoch von Lauf zu Lauf abweichen. sanj.dev bewertete Snyk Code, Semgrep Enterprise und CodeQL bei KI-generiertem Code mit 84–92/100 (nicht von PromptQuorum gemessen). Beide Ansätze ergänzen sich.',
            },
            {
              q: 'Ist KI-Code-Review für europäische Teams mit der DSGVO vereinbar?',
              a: 'Nicht automatisch. Das Senden von Quellcode, der die Verarbeitung personenbezogener Daten berührt, an externe KI-APIs kann eine Datenschutz-Folgenabschätzung (DPIA) nach Artikel 35 DSGVO erfordern; fragen Sie Ihre Datenschutzbeauftragte oder Ihren Datenschutzbeauftragten. DSGVO und EU-KI-Verordnung (EU AI Act) können gleichzeitig gelten. Bei strengen Anforderungen nutzen Sie Self-Hosting (CodeRabbit Enterprise, Kunden mit 500+ Sitzplätzen angeboten, sendet Code weiterhin an den von Ihnen konfigurierten LLM-Anbieter) oder betreiben Open-Weight-Modelle lokal über Ollama, sodass kein Code Ihre Infrastruktur verlässt.',
            },
            {
              q: 'Verbessert Chain-of-Thought-Prompting die Qualität von KI-Code-Review?',
              a: 'Ja — bei komplexer Logik mit mehreren bedingten Zweigen fordert Chain-of-Thought-Prompting (CoT) das Modell auf, den Datenfluss durch jeden Ausführungspfad nachzuvollziehen, bevor es Befunde liefert. Das deckt Logikfehler auf, die Mustererkennung übersieht, weil das Modell explizit jeden Pfad nachbilden muss, den ein Null-Wert oder ein unerwarteter Eingabetyp durch die Funktion nehmen kann — statt den Code mit Vorlagen gängiger Fehler abzugleichen. CoT ist am wertvollsten bei sicherheitskritischen Funktionen und komplexem Zustandsmanagement; es erhöht die Latenz und ist für einfache Hilfsfunktionen unnötig.',
            },
            {
              q: 'Welcher Anteil der KI-Code-Review-Kommentare ist tatsächlich nützlich?',
              a: 'Eine belastbare öffentliche Zahl konnten wir nicht bestätigen, und der Anteil variiert je nach Tool, Prompt und Codebase; messen Sie ihn daher selbst: Zählen Sie einen Monat lang den Anteil der KI-Kommentare, die Ihre Entwickler umsetzen. Wenn die meisten Kommentare ignoriert werden, grenzen Sie den Umfang enger ein — schließen Sie Stilkommentare ausdrücklich aus und fordern Sie nur Befunde zu Logik, Sicherheit und Performance an — und messen Sie erneut.',
            },
            {
              q: 'Welches KI-Modell ist für Code-Review am besten?',
              a: 'Es gibt kein einzelnes bestes Modell. Lassen Sie dieselbe risikoreiche Änderung von zwei oder drei Modellen verschiedener Anbieter prüfen und behandeln Sie Probleme, die mehr als ein Modell meldet, als hochgradig verlässlich. Die Modelle unterscheiden sich im Kontextfenster (Cloud-Frontier-Modelle bieten rund 1M Tokens, etwa 75.000–100.000 Codezeilen; Llama 4 Scout unterstützt lokal 10M Tokens), darin, wie gut sie einer Umfangsanweisung folgen, und bei den Kosten pro Review. Testen Sie Kandidaten an Ihren eigenen früheren Pull Requests mit bekannten Bugs, bevor Sie sich auf einen Standard festlegen.',
            },
            {
              q: 'Wie verringere ich Falsch-Positive beim KI-Code-Review?',
              a: 'Drei Techniken: (1) den Prompt ausdrücklich eingrenzen — „Prüfe nur auf Logikfehler, Sicherheitslücken und Performance-Regressionen; kommentiere NICHT Stil oder Benennung“; (2) eine Rausch-Anweisung ergänzen — „Wenn du in einer Kategorie nichts findest, schreibe Keine gefunden, füge keine Füllkommentare hinzu“; (3) bei komplexen Funktionen Chain-of-Thought nutzen — das Modell soll Ausführungspfade nachvollziehen, bevor es Befunde liefert. Erfassen Sie den Anteil der Kommentare, die Entwickler umsetzen, und grenzen Sie den Umfang enger ein, wenn er unter 40% fällt.',
            },
            {
              q: 'Wie binde ich KI-Code-Review in unsere CI/CD-Pipeline ein?',
              a: 'Die meisten Tools werden als GitHub- oder GitLab-App oder -Bot installiert, der jeden Pull Request automatisch prüft; die Plattformunterstützung variiert, prüfen Sie daher die Vergleichstabelle oben. Lassen Sie das KI-Review parallel zu anderen Prüfungen (Linting, Unit-Tests) laufen und blockieren Sie Merges nur bei kritischen Sicherheitsbefunden; andere Befunde bleiben beratende Kommentare, über die Entwickler nach eigenem Ermessen entscheiden.',
            },
            {
              q: 'Kann KI-Code-Review Sicherheitslücken besser erkennen als spezialisierte SAST-Tools?',
              a: 'Vergleiche Dritter wie sanj.dev bewerteten die Sicherheitstools Snyk Code, Semgrep Enterprise und CodeQL bei KI-generiertem Code mit 84–92/100 (nicht von PromptQuorum gemessen), und regelbasierte statische Analyse bleibt als schnelle Merge-Schranke nützlich. Ein KI-Reviewer bringt Kontext ein, seine Ausgabe kann aber zwischen Läufen abweichen. Nutzen Sie schlankes SAST und Linting für das Tempo und KI-Review zusätzlich bei risikoreichen Änderungen (Authentifizierung, Zahlungen, Infrastruktur).',
            },
            {
              q: 'Kann ich KI-Code-Review lokal für vollständig privaten Code betreiben?',
              a: 'Ja. Devstral Small 2 (24B, Mistral AI, 15-GB-Download in Ollama) und Llama 4 Scout (67-GB-Download, 10M Kontext) lassen sich über Ollama auf eigener Hardware betreiben. Die Inferenz läuft dann lokal, sodass kein Code an einen Cloud-Reviewer geht; das kann den Verarbeitungsschritt bei Dritten erübrigen, den sonst eine Datenschutz-Folgenabschätzung abdecken müsste, prüfen Sie aber Download- und Update-Verhalten der Modelle mit Ihrem Security-Team. Kleinere lokale Modelle können Probleme übersehen, die größere Cloud-Modelle finden; testen Sie sie an eigenen früheren Pull Requests.',
            },
            {
              q: 'Welches ist das beste KI-Code-Review-Tool für kleine Teams (unter 10 Entwickler)?',
              a: 'GitHub Copilot Code Review ist eine unkomplizierte Option, wenn Ihr Team bereits einen Copilot-Tarif bezahlt, der es enthält; abgerechnet wird in KI-Credits. CodeRabbit prüft öffentliche Repositories kostenlos, Greptile Starter ist für einen aktiven Entwickler gratis, Snyk Code Free umfasst 100 Tests pro Monat, und Qodo hat 14 Tage Testphase, aber keinen dauerhaften Gratis-Tarif. Promptfoo (kostenlos, Open Source) kann Prüfungen für Code-Review in CI/CD automatisieren. Bei Abrechnung pro Review sollten Sie die PR-Menge beobachten, bevor Sie ein Budget festlegen.',
            },
            {
              q: 'CodeRabbit vs Snyk: Was brauche ich?',
              a: 'Sie lösen unterschiedliche Aufgaben. CodeRabbit ist ein PR-Reviewer, der Logik, Design und bei Advanced auch Sicherheitsbefunde kommentiert; Snyk Code ist ein Sicherheits-Scanner, ergänzt um Snyks Scans für Abhängigkeiten, Container und Infrastructure-as-Code. Wenn Sie nur eines wählen können: Snyk für die Abdeckung beim Schwachstellen-Scan, CodeRabbit für schnelleres Feedback bei jedem Pull Request. Viele Teams nutzen beide.',
            },
            {
              q: 'Postet Greptiles Security Review Befunde in Pull Requests, und was kostet es?',
              a: 'Ja. Laut Greptile kombiniert die Sicherheitsprüfung Opengrep-Regelscans, CVE-Prüfungen der Abhängigkeiten und einen KI-Agenten bei jedem Pull Request und ist für alle Nutzer aktiviert. Die Preisseite nennt keinen eigenen Sicherheitspreis: Reviews verbrauchen Credits zu je $1. CodeRabbit führt PR Security Review dagegen in Advanced für $3 pro Review.',
            },
            {
              q: 'SonarQube vs Greptile: Was passt zu privaten Repositories?',
              a: 'SonarQube wendet feste Qualitäts- und Sicherheitsregeln an und kann einen Merge per Quality Gate blockieren; Greptile schreibt kontextbezogene Review-Kommentare mit Ihrem Repository als Kontext. Prüfen Sie bei privatem Code, wo die Analyse läuft: Greptile bietet Self-Hosting nur in Enterprise. Teams nutzen oft die Regel-Engine als Merge-Schranke und den KI-Reviewer als zweiten Leser.',
            },
            {
              q: 'Lohnt sich Greptile, und wie viel Rauschen erzeugen die Kommentare?',
              a: 'PromptQuorum hat Greptile nicht getestet. Die veröffentlichte Erkennungsrate von 82% zählt nur, ob der eingebaute Bug gefunden wurde, und ignoriert Falsch-Positive und Stilkommentare, sagt also nichts über das Rauschen. Testen Sie Pro 14 Tage an aktuellen Pull Requests und verfolgen Sie den Anteil umgesetzter Kommentare und die je Review verbrauchten Credits.',
            },
            {
              q: 'Wie sieht ein guter Prompt für KI-Code-Review aus?',
              a: 'Nennen Sie Rolle, Umfang, Kontext, Ausgabeformat und eine Rauschregel. Zum Beispiel: „Sie sind Senior-TypeScript-Entwickler. Prüfen Sie nur auf Logikfehler, fehlende Randfälle und Sicherheitslücken, nicht auf Stil. Nennen Sie je Befund Schweregrad, Zeile, Risiko und Korrektur. Hat eine Kategorie keine Befunde, schreiben Sie Nichts gefunden.“',
            },
          ],
        },

        sources: {
          id: 'sources',
          title: 'Quellen & weiterführende Lektüre',
          items: [
            '[Greptile, 2025. "AI code review bug catch benchmark"](https://www.greptile.com/benchmarks) — vom Hersteller durchgeführte Bewertung von fünf Tools anhand von 50 eingebauten Bugs aus fünf Open-Source-Repositories (Juli 2025); Quelle der Erkennungsraten 82% / 58% / 52% / 44%',
            '[CodeRabbit Preise](https://www.coderabbit.ai/pricing) und [Tariflimits](https://docs.coderabbit.ai/management/plans) — Preise pro Review, Gratis-Tarif, Open-Source-Zugang',
            '[CodeRabbit self-hosted documentation](https://docs.coderabbit.ai/self-hosted/github) — Enterprise-Self-Hosting, unterstützte Plattformen, Angebot ab 500+ Sitzplätzen, Option für den eigenen LLM-Anbieter',
            '[CodeRabbit CLI documentation](https://docs.coderabbit.ai/cli) — lokales Review nicht committeter Änderungen',
            '[OpenQodex README](https://github.com/openqodex/openqodex) und [Datenschutzseite](https://github.com/openqodex/openqodex/blob/main/docs/privacy.md) — kostenloses Open-Source-Review vor dem Push, Datenfluss des Reviewers, Telemetrie',
            '[Greptile Preise](https://www.greptile.com/pricing) — Starter, Pro-Credits, Review-Stufen, Enterprise-Self-Hosting',
            '[Qodo pricing](https://www.qodo.ai/pricing/) — Pro Team und Enterprise-Tarife, Testphase, On-Prem-Optionen',
            '[Snyk plans](https://snyk.io/plans/) — Grenzen von Snyk Code Free, Team und Enterprise',
            '[Cursor-Bugbot-Dokumentation](https://cursor.com/docs/bugbot) — unterstützte Git-Plattformen und Abrechnung',
            '[GitHub Docs: Copilot code review](https://docs.github.com/en/copilot/concepts/agents/code-review) — Tarife mit Code-Review und Abrechnung in KI-Credits',
            '[Graphite, 2025. "Effective prompt engineering for AI code reviews"](https://graphite.com/guides/effective-prompt-engineering-ai-code-reviews) — technischer Leitfaden zu eng gefassten Prompts, um Falsch-Positive zu verringern und das Signal zu verbessern',
            '[Sanjay, 2025. "Best AI Code Security Tools 2025: Snyk vs Semgrep vs CodeQL"](https://sanj.dev/post/ai-code-security-tools-comparison) — Drittanbieter-Benchmark von drei SAST-Tools an KI-generiertem Code (Quelle der Werte 92 / 87 / 84)',
            '[Khaleefulla, Sudeep und Savithri. "Automated Bug Categorization and Task Assignment System Using Artificial Intelligence" (IJERT)](https://www.ijert.org/automated-bug-categorization-and-task-assignment-system-using-artificial-intelligence-a-comprehensive-frame-work-for-enhanced-software-development-workflow-optimization) — eigene Ergebnisse der Autoren: über 85% Klassifizierungsgenauigkeit, 82% Präzision bei der Priorität, 65% kürzere Triage-Zeit',
            '[DigitalApplied. „AI Code Review Automation: Complete Guide“](https://www.digitalapplied.com/blog/ai-code-review-automation-guide-2025) — Überblick über Review-Tools und veröffentlichte Herstellerzahlen',
            '[Greptile Security Review](https://www.greptile.com/security-check) — Scan-Arten bei Pull Requests',
            '[Greptile Sicherheitspraxis](https://www.greptile.com/security) — Self-Hosting, LLM-Anbieter, Opt-out vom KI-Training',
            '[Martian Code Review Bench](https://withmartian.com/post/code-review-bench-v0) — quelloffener Benchmark für KI-Code-Reviewer',
            '[Cursor Bugbot](https://cursor.com/bugbot) — durchschnittliche Kosten pro Review',
            '[Grok, „Cursor is now Grok Build“](https://grok.com/news/cursor-is-now-grok-build) — Eigentümer und Produktname',
            '[Graphite Preise](https://graphite.com/pricing) — Tarife und KI-Reviews',
            '[Ollama: devstral-small-2](https://ollama.com/library/devstral-small-2) und [llama4](https://ollama.com/library/llama4) — Downloadgrößen und Kontextfenster',
            '**Hinweis:** Die Erkennungsraten stammen von den Herstellern und wurden nicht von PromptQuorum gemessen; die Preise sind Listenpreise von den oben genannten Herstellerseiten. KI-Code-Review ist ein sich schnell entwickelnder Markt — prüfen Sie aktuelle Preise und Plattformunterstützung vor dem Kauf auf den Websites der Hersteller.',
          ],
        },

      },
    },

    es: {
      designSkin: 'hub',
      theme: 'Use Cases',
      heroImage: '/images/ai-code-review-overview-hero-es.webp',
      title: 'Revisión de Código con IA 2026: Ranking de Herramientas (CodeRabbit, Greptile, Snyk) + Framework de Prompts',
      intro: 'Las herramientas de revisión de código con IA detectaron entre el 44 y el 82 % de los bugs sembrados en un benchmark de julio de 2025 ejecutado por Greptile sobre 50 bugs de cinco repositorios de código abierto. Toma las cifras de los proveedores como orientativas: Greptile vende una de las herramientas evaluadas y los resultados independientes pueden diferir. El reto práctico es la relación señal/ruido: los revisores de IA pueden enterrar los hallazgos de lógica y seguridad bajo comentarios de estilo, lo que enseña a los desarrolladores a ignorarlos. Los prompts acotados que priorizan la seguridad y la lógica sobre el formato son la palanca principal.',
      leadAnswerBlock: '**En el benchmark de Greptile de julio de 2025 (50 bugs sembrados), Greptile detectó el 82 %, Cursor Bugbot el 58 %, GitHub Copilot el 52 % y CodeRabbit el 44 %. Al ser de un proveedor, compara también precios, plataformas y autohospedaje.**',
      publishDate: '2026-03-24',
      dateModified: '2026-12-22',
      toc: [
        { label: 'Puntos clave', anchor: 'key-takeaways' },
        { label: 'Qué hace realmente la revisión de código con IA', anchor: 'what-it-does' },
        { label: 'Comparativa de herramientas de revisión de código con IA', anchor: 'tools' },
        { label: 'CodeRabbit vs Greptile', anchor: 'coderabbit-vs-greptile' },
        { label: 'Alternativas a Greptile', anchor: 'greptile-alternatives' },
        { label: 'Snyk y SonarQube vs revisores de IA', anchor: 'snyk-sonarqube' },
        { label: 'Controles de seguridad en los pull requests', anchor: 'security-checks' },
        { label: 'Opciones autohospedadas y con tu propio LLM', anchor: 'self-hosted-byo' },
        { label: 'El problema señal/ruido', anchor: 'signal-noise' },
        { label: 'Cómo escribir prompts para revisión de código con IA', anchor: 'prompts' },
        { label: 'El framework de prompts para revisión de código', anchor: 'framework' },
        { label: 'Revisión de código con IA enfocada en seguridad', anchor: 'security' },
        { label: 'Triaje de bugs con IA', anchor: 'bug-triaging' },
        { label: 'Ventana de contexto y cobertura del código base', anchor: 'context' },
        { label: 'Consideraciones globales y regionales', anchor: 'regional' },
        { label: 'Cómo usar IA para revisión de código', anchor: 'how-to' },
        { label: 'Errores comunes', anchor: 'common-mistakes' },
        { label: 'Lectura relacionada', anchor: 'related-reading' },
        { label: 'FAQ', anchor: 'faq' },
        { label: 'Fuentes', anchor: 'sources' },
      ],
      seoTitle: 'Revisión de Código IA 2026: CodeRabbit vs Greptile vs Snyk',
      metaDescription: 'CodeRabbit vs Greptile vs Snyk vs Qodo: precios, planes gratuitos, autohospedaje, Bitbucket y detección de bugs del 44–82 % según los proveedores.',
      ogTitle: 'Revisión de Código con IA 2026: Ranking de Herramientas (CodeRabbit, Greptile, Snyk) + Framework de Prompts',
      ogDescription: 'CodeRabbit vs Greptile vs Snyk vs Qodo: precios, planes gratuitos, autohospedaje y tasas de detección según los proveedores — más el framework de prompts de 5 partes que reduce el ruido de estilo.',
      twitterTitle: 'Revisión de Código con IA 2026: Ranking de Herramientas + Framework de Prompts',
      twitterDescription: 'CodeRabbit vs Greptile vs Snyk vs Qodo: precios, planes gratuitos, autohospedaje y tasas de detección. Incluye framework de prompts de 5 partes.',
      readTime: '13 min de lectura',
      educationalLevel: 'Intermediate',
      aboutTopics: ['Revisión de código con IA', 'CodeRabbit', 'Análisis estático'],
      howToName: 'Cómo usar IA para revisión de código',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        url: 'https://www.promptquorum.com/es/prompt-engineering/ai-code-review',
        inLanguage: 'es',
        headline: 'Revisión de Código con IA 2026: Ranking de Herramientas (CodeRabbit, Greptile, Snyk) + Framework de Prompts',
        description: 'CodeRabbit, Greptile, Qodo, Cursor Bugbot, GitHub Copilot y Snyk comparados en precios, planes gratuitos, autohospedaje y tasas de detección de bugs según los proveedores (44–82 %). Incluye un framework de prompts de 5 partes para reducir el ruido de las revisiones.',
        datePublished: '2026-03-24',
        dateModified: '2026-12-22',
        proficiencyLevel: 'Intermediate',
        author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com', logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' } },
        image: buildOgImageObject(OG_SLUG, 'es'),
        keywords: ['revisión de código con IA', 'herramientas de revisión de código', 'CodeRabbit', 'Greptile', 'análisis estático', 'SAST', 'GitHub Copilot', 'prompt engineering', 'pruebas de seguridad'],
        mentions: [
          { '@type': 'SoftwareApplication', name: 'CodeRabbit' },
          { '@type': 'SoftwareApplication', name: 'Greptile' },
          { '@type': 'SoftwareApplication', name: 'Snyk Code' },
          { '@type': 'SoftwareApplication', name: 'GitHub Copilot' },
          { '@type': 'SoftwareApplication', name: 'Qodo' },
          { '@type': 'SoftwareApplication', name: 'Cursor Bugbot' },
          { '@type': 'SoftwareApplication', name: 'Graphite Agent' },
        ],
        about: [
          { '@type': 'Thing', name: 'Herramientas de revisión de código con IA', description: 'Herramientas de software automatizadas que analizan PRs e identifican bugs, vulnerabilidades de seguridad y problemas de estilo' },
          { '@type': 'Thing', name: 'Problema señal/ruido', description: 'El desafío de que los comentarios de revisión de IA pueden estar dominados por problemas de estilo en lugar de bugs de lógica' },
          { '@type': 'Thing', name: 'Prompt engineering para revisión de código', description: 'Técnicas para estructurar instrucciones de IA que prioricen hallazgos de lógica y seguridad sobre comentarios de estilo' },
          { '@type': 'Thing', name: 'Prompting Chain-of-Thought', description: 'El método de pedir a los modelos de IA que tracen rutas de ejecución paso a paso antes de identificar bugs' },
          { '@type': 'Thing', name: 'Automatización de revisión de código', description: 'Integración de herramientas de revisión de código con IA en pipelines CI/CD y flujos de trabajo de pull requests' },
          { '@type': 'Thing', name: 'Protección de datos en la revisión de código con IA', description: 'Consideraciones para usar revisión de código con IA bajo los requisitos europeos de protección de datos' },
        ],
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['.article-intro', '.key-takeaways']
        }
      },
      howToSchema: {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: 'Cómo usar IA para revisión de código',
        inLanguage: 'es',
        step: [
          { '@type': 'HowToStep', position: 1, name: 'Informar a la IA sobre la arquitectura del código base y las restricciones' },
          { '@type': 'HowToStep', position: 2, name: 'Pedir categorías específicas de bugs, no una revisión genérica' },
          { '@type': 'HowToStep', position: 3, name: 'Usar Chain-of-Thought para trazar rutas de ejecución' },
          { '@type': 'HowToStep', position: 4, name: 'Ejecutar revisión multi-modelo para cambios de alto riesgo' },
          { '@type': 'HowToStep', position: 5, name: 'Tratar la IA como filtro de primera pasada, no como árbitro final' },
        ],
      },
      quickFacts: [
        '**Mayor detección en la prueba ejecutada por Greptile:** Greptile con el 82 % (ejecutada por el proveedor, julio de 2025, 50 bugs sembrados) — Cursor Bugbot 58 %, GitHub Copilot 52 %, CodeRabbit 44 %',
        '**Los modelos de precio difieren:** CodeRabbit $1 por revisión en Essentials ($3 en Advanced); Greptile Pro $1 por crédito de revisión; Cursor Bugbot unos $1.00–$1.50 por revisión; Snyk Code Team desde $25 al mes',
        '**Opciones gratuitas:** CodeRabbit en repositorios públicos, y resúmenes de PR en los privados; Greptile Starter para un desarrollador; Snyk Code Free (100 análisis al mes)',
        '**Autohospedaje:** solo en planes Enterprise de CodeRabbit (500+ puestos según su documentación), Greptile y Qodo',
        '**El problema de señal:** los revisores de IA pueden enterrar los hallazgos de lógica y seguridad bajo comentarios de estilo — mide la proporción de comentarios sobre los que actúan tus desarrolladores',
        '**La solución:** los prompts acotados (framework de 5 partes) desplazan los comentarios hacia lógica y seguridad',
      ],
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'Comparativa de herramientas de revisión de código con IA 2026',
        inLanguage: 'es',
        numberOfItems: 5,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Greptile', description: '82 % de detección en el benchmark de Greptile de julio de 2025 (ejecutado por el proveedor). Plan Starter gratuito para un desarrollador; Pro a $1 por crédito de revisión. Autohospedaje en Enterprise.' },
          { '@type': 'ListItem', position: 2, name: 'Cursor Bugbot', description: '58 % de detección en el mismo benchmark. Facturación por uso. GitHub, GitLab, Bitbucket y Azure DevOps Services.' },
          { '@type': 'ListItem', position: 3, name: 'GitHub Copilot', description: '52 % de detección en el mismo benchmark. Revisión de código incluida en Copilot Pro, Pro+, Max, Business y Enterprise; facturada en créditos de IA.' },
          { '@type': 'ListItem', position: 4, name: 'CodeRabbit', description: '44% de detección en el mismo benchmark. $1 por revisión en Essentials, $3 en Advanced. Gratis en repositorios públicos.' },
          { '@type': 'ListItem', position: 5, name: 'Qodo', description: 'No incluida en ese benchmark. Pro Team desde $30 al mes en créditos compartidos; Enterprise añade despliegue on-prem y aislado.' },
        ],
      },
      sections: {

        tldr: {
          title: 'Puntos clave',
          isTldr: true,
          items: [
            'En un benchmark de julio de 2025 ejecutado por Greptile (50 bugs sembrados), los revisores de IA detectaron entre el 44 y el 82 %: Greptile 82 %, Cursor Bugbot 58 %, GitHub Copilot 52 %, CodeRabbit 44 % — ejecutada por el proveedor, por lo que solo es orientativa',
            'El cobro se ha movido hacia el pago por revisión: CodeRabbit cobra $1 por revisión en Essentials y $3 en Advanced, Greptile Pro $1 por crédito, Cursor Bugbot unos $1.00–$1.50 por revisión de media; Snyk Code Team parte de $25 al mes',
            'CodeRabbit revisa gratis los repositorios públicos y Greptile Starter es gratis para un desarrollador; Qodo ofrece 14 días de prueba, pero no un plan gratuito permanente',
            'El autohospedaje es una función de los planes Enterprise en CodeRabbit (ofrecido a clientes con 500+ puestos según su documentación), Greptile y Qodo; CodeRabbit autohospedado sigue enviando código al proveedor de LLM que configures',
            'Los revisores de IA pueden enterrar los hallazgos de lógica y seguridad bajo comentarios de estilo; ningún conjunto de datos público que hayamos podido verificar cuantifica la proporción, así que mide la proporción de comentarios sobre los que actúan los desarrolladores y usa prompts acotados para aumentarla',
            'Snyk Code es un escáner de seguridad (92/100 en una comparativa de terceros de 2025 de tres herramientas de seguridad), no un revisor general de pull requests — úsalo junto a un revisor de IA',
            'El RGPD puede exigir una Evaluación de Impacto de Protección de Datos (Artículo 35) antes de que una revisión de código con IA en la nube procese código fuente que afecta a datos personales — consúltalo con tu delegado de protección de datos',
            'Los modelos frontier en la nube ofrecen ventanas de contexto de alrededor de 1M de tokens (aproximadamente 75,000–100,000 líneas de código, una estimación); el modelo de pesos abiertos Llama 4 Scout admite 10M de tokens en local',
          ],
        },

        definition: {
          id: 'what-it-does',
          title: 'Qué hace realmente la revisión de código con IA',
          snippets: [
            { type: 'in-one-sentence', text: 'La revisión de código con IA es un filtro de primera pasada que detecta errores de lógica, problemas de seguridad y violaciones de estándares en cuanto se abre un pull request, para que los revisores humanos dediquen su tiempo a la lógica y la arquitectura en lugar de a los nombres de variables.' },
            { type: 'in-plain-terms', text: 'Piénsalo como un corrector ortográfico para código. Detecta los problemas evidentes antes de que un compañero mire tu pull request, así la revisión humana trata sobre si el enfoque es correcto y no sobre si olvidaste comprobar un null.' },
          ],
          content: [
            'Las herramientas de revisión de código con IA analizan pull requests, detectan bugs de lógica, señalan vulnerabilidades de seguridad, aplican estándares de codificación y generan sugerencias de corrección accionables — funcionando en segundos en lugar de las horas que requiere la revisión manual por pares.',
            'La revisión de código por pares tradicional suele ser una de las tareas que más tiempo consumen en los flujos de trabajo de desarrollo de software, y obliga a los ingenieros senior a cambiar de contexto entre su propio trabajo y la evaluación del código de otros. Las herramientas de revisión de código con IA se integran directamente en pipelines CI/CD y flujos de trabajo de pull request — GitHub, GitLab, Bitbucket y Azure DevOps — y comienzan a analizar el código en el momento en que se abre un PR, sin esperar a que un revisor humano esté disponible.',
          ],
        },

        toolComparison: {
          id: 'tools',
          title: 'Herramientas de revisión de código con IA: cuál usar',
          content: [
            'En un benchmark de julio de 2025 ejecutado por Greptile sobre 50 bugs sembrados, Greptile detectó el 82 %, Cursor Bugbot el 58 %, GitHub Copilot el 52 % y CodeRabbit el 44 % (configuración por defecto, planes alojados). Greptile vende una de las herramientas evaluadas y los resultados independientes pueden diferir, así que lee las cifras como orientativas, no como un veredicto.',
            'CodeRabbit ahora cobra a los clientes nuevos por revisión: Essentials cuesta $1 por revisión (hasta 25 archivos), Advanced $3 (hasta 50 archivos) y Enterprise consume un presupuesto comprometido. Los repositorios públicos se revisan gratis, y el plan Free ofrece en los privados resúmenes de PR y revisiones en el IDE y la CLI. Las suscripciones por puesto ya contratadas mantienen su precio ($24 por desarrollador al mes en Essentials con facturación anual).',
            'Greptile Starter es gratis para un desarrollador activo (50 créditos al mes). Pro no cobra por puesto: cada crédito cuesta $1, y una revisión Base usa 1 crédito, una Plus 3 y una Apex 10. Qodo Pro Team parte de $30 al mes por 2,000 créditos compartidos (unas 19 revisiones de PR, según Qodo) y no tiene plan gratuito permanente. La revisión de código de GitHub Copilot está disponible en Copilot Pro, Pro+, Max, Business y Enterprise (no en Copilot Free) y consume créditos de IA — GitHub documenta medias de unos $0.25 (Lite), $1.50 (Balanced) y $10 (Max) por revisión, más minutos de GitHub Actions.',
          ],
          columns: ['Herramienta', 'Detección (prueba del proveedor)', 'Plataformas Git', 'Autohospedaje', 'Precio de lista'],
          rows: [
            { 'Herramienta': '[Greptile](https://www.greptile.com)', 'Detección (prueba del proveedor)': '82 %', 'Plataformas Git': 'GitHub, GitLab, Bitbucket, Cursor Origin', 'Autohospedaje': 'Enterprise', 'Precio de lista': 'Starter gratis; Pro $1 por crédito' },
            { 'Herramienta': '[Cursor Bugbot](https://cursor.com/bugbot)', 'Detección (prueba del proveedor)': '58 %', 'Plataformas Git': 'GitHub, GitLab, Bitbucket, Azure DevOps', 'Autohospedaje': 'Compatible con Git autohospedado', 'Precio de lista': 'Por uso, unos $1.00–$1.50 por revisión' },
            { 'Herramienta': '[GitHub Copilot](https://github.com/features/copilot)', 'Detección (prueba del proveedor)': '52 %', 'Plataformas Git': 'GitHub', 'Autohospedaje': 'No', 'Precio de lista': 'En planes de pago; facturación en créditos de IA' },
            { 'Herramienta': '[CodeRabbit](https://www.coderabbit.ai)', 'Detección (prueba del proveedor)': '44 %', 'Plataformas Git': 'GitHub, GitLab, Azure DevOps, Bitbucket', 'Autohospedaje': 'Enterprise (500+ puestos)', 'Precio de lista': '$1 por revisión (Essentials), $3 (Advanced)' },
            { 'Herramienta': '[Qodo](https://www.qodo.ai)', 'Detección (prueba del proveedor)': 'No evaluado', 'Plataformas Git': 'GitHub, GitLab, Bitbucket, Azure', 'Autohospedaje': 'Enterprise (on-prem)', 'Precio de lista': 'Pro Team desde $30/mes (créditos)' },
            { 'Herramienta': '[Snyk Code](https://snyk.io)', 'Detección (prueba del proveedor)': 'No evaluado', 'Plataformas Git': 'Mediante integraciones SCM', 'Autohospedaje': 'No indicado', 'Precio de lista': 'Gratis; Team desde $25/mes' },
            { 'Herramienta': 'SAST tradicional', 'Detección (prueba del proveedor)': 'No evaluado', 'Plataformas Git': 'Variable', 'Autohospedaje': 'Variable', 'Precio de lista': 'Variable' },
          ],
          tableFormat: true,
          callouts: [
            { type: 'info', label: 'Procedencia', text: 'Tasas de detección: benchmark ejecutado por Greptile, julio de 2025, no medido por PromptQuorum. Precios de lista tomados de las páginas de precios de los proveedores; los planes cambian con frecuencia, así que confírmalos antes de comprar.' },
          ],
        },

        vsComparison: {
          id: 'coderabbit-vs-greptile',
          title: 'CodeRabbit vs Greptile: precios, plataformas y detección comparados',
          content: [
            'CodeRabbit y Greptile cobran a los clientes nuevos según el uso: CodeRabbit por revisión ($1 en Essentials, $3 en Advanced) y Greptile por crédito ($1, las revisiones más profundas consumen más). En el benchmark propio de Greptile de julio de 2025, Greptile detectó el 82% de los errores sembrados y CodeRabbit el 44%.',
            'Esa diferencia viene de una prueba del propio proveedor con la configuración por defecto, que solo puntuaba si se detectaba el error conocido, no los falsos positivos, así que no predice los resultados en tu código. El coste depende del tamaño del PR y de la profundidad: CodeRabbit cuenta revisiones adicionales en PR grandes y nuevas revisiones, y Greptile cobra más créditos en Plus y Apex.',
            'Qodo es una tercera opción: Pro Team parte de $30 al mes por 2,000 créditos compartidos, con 14 días de prueba y sin plan gratuito permanente. Admite GitHub, GitLab, Bitbucket y Azure DevOps.',
            'Para una prueba que no haya hecho ninguno de los dos proveedores, Martian publica el [Code Review Bench](https://withmartian.com/post/code-review-bench-v0) de código abierto, con vistas offline y en línea actualizadas. CodeRabbit y Greptile lo han citado a su favor en fechas distintas, así que consulta tú la clasificación vigente.',
          ],
          columns: ['Factor', 'CodeRabbit', 'Greptile'],
          rows: [
            { 'Factor': 'Detección (prueba de Greptile)', 'CodeRabbit': '44 %', 'Greptile': '82 %' },
            { 'Factor': 'Plan gratuito', 'CodeRabbit': 'Repos públicos gratis; resúmenes en privados', 'Greptile': 'Starter: 1 desarrollador, 50 créditos/mes' },
            { 'Factor': 'Precio de entrada de pago', 'CodeRabbit': '$1/revisión; $3 en Advanced', 'Greptile': '$1 por crédito, sin cuota por puesto' },
            { 'Factor': 'Prueba', 'CodeRabbit': '14 días de Advanced, sin tarjeta', 'Greptile': '14 días (Pro)' },
            { 'Factor': 'Plataformas Git', 'CodeRabbit': 'GitHub, GitLab, Azure DevOps, Bitbucket', 'Greptile': 'GitHub, GitLab, Bitbucket, Cursor Origin' },
            { 'Factor': 'Autohospedaje', 'CodeRabbit': 'Enterprise (500+ puestos)', 'Greptile': 'Enterprise' },
            { 'Factor': 'Proveedor de LLM propio', 'CodeRabbit': 'Documentado (autoalojado)', 'Greptile': 'Sí (autoalojado)' },
          ],
          tableFormat: true,
        },

        alternatives: {
          id: 'greptile-alternatives',
          title: 'Alternativas a Greptile: CodeRabbit, Qodo, Cursor Bugbot, Copilot y Graphite',
          content: [
            'Las alternativas más cercanas a Greptile son CodeRabbit, Qodo, Cursor Bugbot, GitHub Copilot code review y Graphite Agent. Elige según la plataforma Git, el modelo de precios (puestos, créditos o uso) y el despliegue (en la nube o autohospedado), no según un único benchmark.',
          ],
          items: [
            '**CodeRabbit** — pago por revisión ($1 Essentials, $3 Advanced), gratis en repositorios públicos, autoalojamiento en Enterprise. Detectó el 44% en la prueba de Greptile.',
            '**Qodo** — Pro Team desde $30 al mes en créditos compartidos, 14 días de prueba; GitHub, GitLab, Bitbucket y Azure DevOps; Enterprise añade despliegue on-prem o aislado, Gerrit y tus propias claves de LLM. No está en la prueba de Greptile.',
            '**Cursor Bugbot** — por uso, unos $1.00–$1.50 por revisión de media; GitHub, GitLab, Bitbucket y Azure DevOps Services, incluidos GitHub Enterprise Server, GitLab autoalojado y Bitbucket Data Center. Detectó el 58% en la prueba de Greptile. Cursor pertenece a SpaceX desde agosto de 2026 y su aplicación se llama ahora Grok Build.',
            '**GitHub Copilot code review** — incluido en Copilot Pro, Pro+, Max, Business y Enterprise, facturado en créditos de IA (unos $0.25 a $10 por revisión según el nivel de esfuerzo). Detectó el 52 % en la prueba de Greptile.',
            '**Graphite Agent** — el revisor de IA de Graphite; su plan Team indica revisiones de IA ilimitadas por $40 por usuario al mes (facturación anual). Cursor anunció la compra de Graphite el 19 de diciembre de 2025.',
          ],
        },

        snykSonar: {
          id: 'snyk-sonarqube',
          title: 'Snyk y SonarQube escanean vulnerabilidades; los revisores de IA leen el pull request',
          content: [
            'Snyk Code es un escáner de seguridad, no un revisor general de pull requests: señala vulnerabilidades como inyección y credenciales codificadas en el IDE, los pull requests y CI, mientras que CodeRabbit, Greptile o Qodo comentan lógica, casos límite y diseño en el diff. La mayoría de los equipos usan uno de cada tipo.',
            'Planes de Snyk Code ([snyk.io/plans](https://snyk.io/plans)): Free incluye 100 análisis de Snyk Code al mes; Team parte de $25 al mes para equipos de hasta 10 desarrolladores (1,000 análisis al mes), y las guías de precios de terceros lo describen como cobro por desarrollador activo, así que revisa el total antes de pagar; Enterprise funciona con créditos. Ambos planes cubren también el análisis de dependencias de código abierto, contenedores e infraestructura como código. La página de planes no menciona resúmenes de PR ni revisión de código con IA.',
            'SonarQube es principalmente análisis estático basado en reglas: aplica reglas fijas de calidad y seguridad y hace cumplir quality gates, lo que es determinista y repetible. Un revisor LLM aporta comentarios contextuales, pero su salida puede variar entre ejecuciones, así que usa el motor de reglas como puerta de fusión y el revisor de IA como lector adicional.',
          ],
        },

        securityChecks: {
          id: 'security-checks',
          title: 'Seguridad en los pull requests: Greptile vs CodeRabbit vs Qodo vs Snyk',
          content: [
            'Greptile y CodeRabbit añaden revisión de seguridad a los pull requests, pero la empaquetan de forma distinta: Greptile la activa por defecto y CodeRabbit incluye PR Security Review en Advanced y Enterprise. PromptQuorum no ha probado ninguna de las dos funciones de seguridad, y no hemos encontrado un benchmark independiente que compare su detección de vulnerabilidades.',
            'Comprueba el tratamiento de los datos antes de conectar código privado. Greptile indica que puede entrenar modelos con datos anonimizados de clientes de la nube salvo que un administrador lo desactive en Data & Privacy; consulta su [página de seguridad](https://www.greptile.com/security). Para una comparación justa, abre en cada herramienta los mismos pull requests antiguos sobre autenticación, facturación o analizadores y cuenta los hallazgos que tus desarrolladores atenderían.',
          ],
          columns: ['Herramienta', 'Qué analiza', 'Cómo se cobra'],
          rows: [
            { 'Herramienta': '[Greptile](https://www.greptile.com/security-check)', 'Qué analiza': 'Reglas Opengrep, CVE de dependencias, IA', 'Cómo se cobra': 'Sin precio aparte; usa créditos de revisión' },
            { 'Herramienta': '[CodeRabbit](https://www.coderabbit.ai/pricing)', 'Qué analiza': 'Gravedad, alcanzabilidad, bloqueo de merge', 'Cómo se cobra': 'Advanced ($3 por revisión); Deep Scan aparte' },
            { 'Herramienta': '[Qodo](https://www.qodo.ai)', 'Qué analiza': 'Agentes para fallos críticos y reglas', 'Cómo se cobra': 'Incluido en las revisiones por créditos' },
            { 'Herramienta': '[Snyk Code](https://snyk.io/plans/)', 'Qué analiza': 'Código, dependencias, contenedores, IaC', 'Cómo se cobra': 'Plan gratis; Team desde $25 al mes' },
          ],
          tableFormat: true,
        },

        selfHosted: {
          id: 'self-hosted-byo',
          title: 'Opciones autohospedadas, on-prem y con tu propio LLM',
          content: [
            'El autohospedaje es una función de los planes Enterprise en los tres proveedores que lo documentan — CodeRabbit, Greptile y Qodo — y ninguno lo ofrece en un plan de autoservicio. Para código que nunca debe salir de tu infraestructura, ejecuta un modelo de pesos abiertos en local — consulta [Mejores LLMs locales para revisión de código](/es/local-llms/best-local-llms-code-review).',
          ],
          items: [
            '**CodeRabbit** — solo Enterprise; la documentación indica que se ofrece a clientes con 500+ puestos y se ejecuta como imagen de contenedor frente a GitHub Enterprise Server, GitLab self-managed, Azure DevOps o Bitbucket Data Center. CodeRabbit autohospedado sigue enviando prompts de revisión y código fuente al proveedor de LLM que configures, y la documentación indica que puedes conectar tu propio proveedor o cuenta de LLM.',
            '**Greptile** — solo Enterprise ("self-host in your own infrastructure"), con Docker Compose o Helm; tú configuras el proveedor de LLM. Admite entre otros GitHub Enterprise, GitLab Self-Managed, Bitbucket Data Center, Gitea y Perforce.',
            '**Qodo** — Enterprise añade SaaS de inquilino único, despliegue on-prem o aislado, soporte para Gerrit y tus propias claves de LLM.',
            '**CodeRabbit CLI** — revisa cambios locales sin confirmar antes de que exista un pull request. Se autentica contra el backend de CodeRabbit y la página de documentación que consultamos no indica si el código analizado permanece en tu equipo, por lo que no sustituye a una revisión totalmente local.',
            '**OpenQodex** — código abierto bajo Apache 2.0 y gratuito para usar en tu equipo, en tu propia CI o en tu propio servidor; no tiene servidor ni cuenta propios. Primero se ejecutan escáneres y luego un proceso aparte de Claude Code o Codex, con tu propia sesión (o un modelo con tu propia clave de API), revisa el cambio antes del push; ese revisor sigue enviando el cambio a su servicio de modelos. Lo hace Qodex, no Qodo; el proyecto se describe como previo a la 1.0. [Nuestra reseña](/es/power-local-llm/openqodex-review).',
          ],
        },

        signalToNoise: {
          id: 'signal-noise',
          title: '¿Por qué la relación señal/ruido es un problema en la revisión de código con IA?',
          content: [
            'Las herramientas de revisión de código con IA pueden generar muchos comentarios de estilo y aun así pasar por alto bugs críticos (detectaron el 44–82 % en la prueba del proveedor descrita arriba), lo que crea un problema de volumen de comentarios que puede provocar el colapso de la adopción por parte de los desarrolladores.',
            'Las guías del sector suelen informar de que los revisores de IA producen muchos comentarios de estilo, duplicación y cobertura de tests en relación con los hallazgos de lógica y seguridad. No pudimos verificar un conjunto de datos público que cuantifique la proporción, así que mídela tú mismo: la proporción de comentarios de IA sobre los que actúan tus desarrolladores es la cifra que importa. Las herramientas cuyos comentarios se ignoran en su mayoría enseñan a los ingenieros a ignorar todo el feedback, incluidos los hallazgos críticos.',
            'Una causa probable son los datos de entrenamiento: los modelos ven mucha más variación de estilo que errores de lógica en las bases de código con las que aprenden, así que muestran lo que es frecuente, no lo que más importa.',
            'El prompt engineering que instruye al modelo a priorizar lógica y seguridad sobre estilo es la palanca principal para cambiar la mezcla; ajusta el prompt y vuelve a medir la tasa de acción.',
            '**En una oración:** Las herramientas de revisión de código con IA pueden generar sobre todo comentarios de estilo — los prompts acotados y una tasa de acción medida mantienen visibles los hallazgos de lógica y seguridad.',
          ],
          callouts: [
            { type: 'warning', label: 'Advertencia', text: 'Los equipos que despliegan revisión de código con IA sin acotar los prompts corren el riesgo de que colapse la adopción por parte de los desarrolladores. Los ingenieros empiezan a ignorar TODOS los comentarios — incluidos los hallazgos críticos de seguridad — cuando la mayoría de los comentarios son ruido. Configura siempre prioridades de revisión explícitas antes de desplegar al equipo.' },
          ],
        },

        promptStructure: {
          id: 'prompts',
          title: 'Cómo escribir prompts para revisión de código con IA',
          content: [
            'Los prompts acotados y con contexto rico — que especifican lenguaje, framework, prioridades de revisión y formato de salida — reducen los falsos positivos y mejoran la calidad de la señal; los prompts vagos como "revisa este código" producen salidas genéricas con mucho ruido.',
            'El prompt engineering es la práctica de estructurar instrucciones de IA para restringir y dirigir la salida del modelo. Para la revisión de código, una de las variables más importantes es el alcance explícito: cuando le dices al modelo exactamente qué clases de problemas priorizar, produce menos comentarios de estilo y más hallazgos de lógica y seguridad.',
          ],
          image: '/images/code-review-workflow-es.svg',
          imageCaption: 'Flujo de revisión de código con IA: añade contexto de la función, define el foco de la revisión y prioriza los hallazgos.',
        },

        promptFramework: {
          id: 'framework',
          title: '¿Cuál es el framework de prompts para revisión de código?',
          content: [
            'Usa esta estructura para cualquier solicitud de revisión de código con IA:',
            '**En términos sencillos:** El framework es una plantilla de cinco partes (rol, alcance, contexto, formato de salida, instrucción de ruido) que transforma solicitudes de revisión de código vagas en prompts estructurados que producen resultados más enfocados al restringir explícitamente en qué debe centrarse la IA.',
          ],
          items: [
            '**Rol** — "Eres un ingeniero de software senior con experiencia en seguridad de [lenguaje/framework]."',
            '**Alcance** — "Revisa solo: (1) bugs de lógica, (2) casos límite que faltan, (3) vulnerabilidades de seguridad, (4) regresiones de rendimiento. NO comentes sobre estilo, nombres o formato."',
            '**Contexto** — "Lenguaje: TypeScript. Framework: Next.js 14. Este endpoint maneja datos de usuario autenticado — trata todas las entradas como no confiables."',
            '**Formato de salida** — "Para cada problema: indica la gravedad (Crítico / Alto / Medio), cita la línea específica, explica el riesgo y proporciona un fragmento de código corregido."',
            '**Instrucción de ruido** — "Si no encuentras nada en una categoría, escribe \'Nada encontrado\' — no añadas comentarios de relleno."',
          ],
          callouts: [
            { type: 'pro-tip', label: 'Consejo Pro', text: 'Una de las líneas más útiles que puedes añadir a cualquier prompt de revisión de código con IA es: "NO comentes sobre estilo, nombres o formato." Esta única restricción reduce el ruido de comentarios y orienta al modelo hacia bugs de lógica y problemas de seguridad — los hallazgos que realmente previenen incidentes en producción.' },
          ],
        },

        badGoodPrompts: {
          title: '¿Cuál es la diferencia entre un prompt de revisión de código malo y uno bueno?',
          content: ['**[Prompt malo]**'],
          blockquote: 'Revisa este código.',
        },

        goodPrompt: {
          title: '¿Cómo es un buen prompt de revisión de código?',
          content: ['**[Prompt bueno]**'],
          blockquote: 'Eres un ingeniero TypeScript senior especializado en seguridad. Revisa la siguiente ruta API de Next.js para: (1) riesgos de bypass de autenticación, (2) vectores de inyección SQL o NoSQL, (3) falta de validación de entradas, (4) promesas rechazadas no manejadas. No comentes sobre estilo ni nombres de variables. Para cada problema encontrado: indica la gravedad (Crítico / Alto / Medio), cita la línea, explica por qué es explotable y proporciona una versión corregida. Si no hay problemas en una categoría, escribe \'Nada encontrado\'.',
        },

        promptOutcome: {
          content: [
            'El prompt estructurado produce un informe de seguridad listo para triaje. Por ejemplo, el prompt abierto puede devolver una docena de comentarios sobre nombres de variables y un hallazgo de seguridad enterrado que el ingeniero nunca lee.',
          ],
        },

        chainOfThought: {
          title: '¿Cómo mejora Chain-of-Thought la revisión de lógica compleja?',
          content: [
            'El prompting Chain-of-Thought (CoT) — pedir al modelo que trace el flujo de datos a través de cada función antes de producir hallazgos — saca a la luz bugs de lógica que la revisión de un solo paso pierde, porque el modelo debe modelar explícitamente la ruta de ejecución en lugar de hacer coincidencia de patrones contra firmas de error comunes.',
            'Usa esta extensión para cualquier función con lógica condicional compleja: "Antes de identificar bugs: traza los datos de entrada a través de cada rama de esta función paso a paso. Identifica cada ruta donde un valor nulo, una cadena vacía o un tipo inesperado podría propagarse. Luego lista cada ruta que llega a un estado no manejado."',
          ],
        },

        security: {
          id: 'security',
          title: '¿Cómo se realiza una revisión de código con IA enfocada en seguridad?',
          content: [
            'Las herramientas SAST (Static Application Security Testing) impulsadas por IA entrenadas en conjuntos de datos de vulnerabilidades reales obtuvieron 84–92 sobre 100 en código generado por IA en una comparativa de terceros de 2025 (no medida por PromptQuorum).',
            'El análisis estático basado en reglas aplica patrones fijos, mientras que las herramientas asistidas por IA también razonan sobre cómo interactúan las rutas de código. Ambos enfoques son complementarios, por eso muchos equipos usan un motor de reglas como puerta de fusión y un revisor de IA o un escáner a su lado.',
            'Tres herramientas enfocadas en seguridad, puntuadas en una comparativa de terceros de 2025 sobre código generado por IA (sanj.dev; no medidas por PromptQuorum):',
          ],
          columns: ['Herramienta', 'Puntuación (terceros)', 'Falsos positivos (según la fuente)', 'Ideal para'],
          rows: [
            { 'Herramienta': '[Snyk Code + DeepCode AI](https://snyk.io)', 'Puntuación (terceros)': '92/100', 'Falsos positivos (según la fuente)': '8%', 'Ideal para': 'Equipos con entregas diarias e integración en el IDE' },
            { 'Herramienta': '[Semgrep Enterprise](https://semgrep.dev)', 'Puntuación (terceros)': '87/100', 'Falsos positivos (según la fuente)': '12%', 'Ideal para': 'Policy-as-code; paquetes de reglas YAML personalizadas' },
            { 'Herramienta': '[GitHub Advanced Security (CodeQL)](https://codeql.github.com)', 'Puntuación (terceros)': '84/100', 'Falsos positivos (según la fuente)': '5%', 'Ideal para': 'Organizaciones GitHub-first; cobertura semántica profunda' },
          ],
          tableFormat: true,
          image: '/images/code-review-security-steps-es.svg',
          imageCaption: 'Cuatro categorías de seguridad en prompts de revisión con IA: inyección, autenticación, secretos y lógica de negocio.',
        },

        securityDetails: {
          content: [
            'Snyk Code detecta inyección SQL, cross-site scripting (XSS), valores criptográficos débiles predeterminados y credenciales codificadas en tiempo real mientras los desarrolladores escriben código — antes de que se abra siquiera un PR. CodeQL realiza análisis semántico usando un Árbol de Sintaxis Abstracta (AST), lo que le permite detectar cadenas de vulnerabilidades complejas de varios pasos que las herramientas de coincidencia de patrones pierden.',
          ],
        },

        bugTriaging: {
          id: 'bug-triaging',
          title: '¿Qué es el triaje de bugs con IA?',
          content: [
            'El triaje de bugs impulsado por IA clasifica los bugs por gravedad, predice el impacto en producción y enruta los problemas al ingeniero correcto, lo que reduce el tiempo que los ingenieros dedican a debatir la prioridad.',
            'El triaje de bugs con IA es el paso posterior a la detección. En un artículo de Khaleefulla, Sudeep y Savithri ([IJERT](https://www.ijert.org/automated-bug-categorization-and-task-assignment-system-using-artificial-intelligence-a-comprehensive-frame-work-for-enhanced-software-development-workflow-optimization)), los autores informan de más del 85 % de precisión en la clasificación de bugs, un 82 % de precisión en la predicción de prioridad y una reducción del 65 % en el tiempo promedio de triaje de su sistema. Son resultados propios de los autores, no medidos por PromptQuorum.',
            'La ganancia proviene principalmente de una clasificación y un enrutamiento más rápidos, no de una corrección más rápida. Las convenciones de gravedad difieren entre proyectos, así que la precisión informada para un sistema puede no trasladarse al tuyo; haz un piloto con tu propio backlog antes de confiar en ella.',
          ],
          callouts: [
            { type: 'info', label: '¿Sabías que?', text: 'El ahorro de tiempo en el triaje con IA no está en la corrección más rápida — está en la clasificación y el enrutamiento más rápidos. Los ingenieros dedican menos tiempo a debatir la prioridad y más tiempo a resolver los problemas que importan.' },
          ],
        },

        contextWindow: {
          id: 'context',
          title: '¿Por qué el tamaño de la ventana de contexto determina la cobertura del código base?',
          content: [
            'La ventana de contexto de un modelo determina cuánto de tu código base puede analizar simultáneamente — la diferencia entre revisar un solo archivo, un diff de PR completo y todo un repositorio determina qué bugs son detectables.',
            'Los modelos frontier en la nube ofrecen ahora ventanas de contexto de alrededor de 1M de tokens, y los modelos de pesos abiertos como Llama 4 Scout alcanzan 10M de tokens en local sin que ningún código salga de tu infraestructura. Las cifras de líneas de código son estimaciones a razón de unos 10–13 tokens por línea; consulta la documentación de cada proveedor para conocer su límite actual.',
          ],
          columns: ['Clase de modelo', 'Ventana de contexto', 'Líneas de código (estimación)', 'Caso de uso'],
          rows: [
            { 'Clase de modelo': 'Modelos frontier en la nube', 'Ventana de contexto': 'Alrededor de 1M de tokens', 'Líneas de código (estimación)': '~75,000–100,000 líneas', 'Caso de uso': 'Revisión de PR de proyecto completo' },
            { 'Clase de modelo': 'Llama 4 Scout (local, Meta)', 'Ventana de contexto': '10M de tokens', 'Líneas de código (estimación)': '~750,000–1,000,000 líneas', 'Caso de uso': 'Mayor contexto, totalmente privado' },
          ],
          tableFormat: true,
        },

        globalContext: {
          id: 'regional',
          title: '¿Cómo afectan las regulaciones regionales a la revisión de código con IA?',
          content: [
            'Las empresas europeas que envían código fuente a APIs de IA externas pueden necesitar una Evaluación de Impacto de Protección de Datos (EIPD) bajo el Artículo 35 del RGPD antes del despliegue, en particular cuando el código o los datos que toca implican tratamiento de datos personales. El RGPD y la Ley de IA de la UE pueden aplicarse al mismo tiempo a la revisión de código asistida por IA cuando se procesan datos personales, así que involucra a tu delegado de protección de datos antes del despliegue. Esto es información general, no asesoramiento jurídico; confirma los requisitos con tu delegado de protección de datos o con un asesor legal.',
            'Para equipos de la UE, CodeRabbit ofrece despliegue autohospedado en su plan Enterprise (500+ puestos según su documentación), aunque el agente autohospedado sigue enviando prompts y código al proveedor de LLM que configures. Los modelos de pesos abiertos, incluidos los de Mistral AI (Francia), pueden ejecutarse en local con Ollama para los equipos que deben mantener el código fuera de nubes de terceros.',
            'Los equipos en China pueden usar modelos de pesos abiertos como Qwen3 (Alibaba) y DeepSeek desplegados en local para revisar código; ambos admiten comentarios y documentación en chino, algo importante en bases de código multilingües. Los equipos en Japón que siguen las directrices de gobernanza de datos del METI pueden ejecutar flujos de revisión con Llama 4 Scout o Llama 3.3 en local mediante Ollama — allí Llama 4 Scout es una descarga de 67 GB y necesita memoria acorde — para que el código no llegue a API externas.',
          ],
        },

        relatedReading: {
          title: 'Lectura relacionada',
          items: [
            '[Escribe mejor código con IA](/es/prompt-engineering/write-better-code-with-ai) — cómo estructurar prompts para generación de código que produce salidas revisables',
            '[¿Qué es el Prompt Engineering?](/es/prompt-engineering/what-is-prompt-engineering) — técnicas fundamentales para escribir instrucciones de IA estructuradas',
            '[Limitaciones de la IA — Qué no pueden hacer los LLMs](/es/prompt-engineering/ai-limitations-what-llms-cant-do) — la razón arquitectónica por la que la revisión de código con IA produce falsos positivos y pierde bugs que dependen del contexto',
            '[Chain-of-Thought Prompting](/es/prompt-engineering/chain-of-thought-prompting) — la técnica de razonamiento usada para trazar rutas de ejecución en la detección de bugs de lógica complejos',
            '[Prompt Injection y Seguridad](/es/prompt-engineering/prompt-injection-and-security) — vulnerabilidades de seguridad en flujos de trabajo de desarrollo asistido por IA, incluida la manipulación de la revisión de código',
            '[RAG Explicado](/es/prompt-engineering/rag-explained) — cómo las herramientas de indexación de código base completo como Greptile usan recuperación para extender el contexto más allá de los límites del modelo',
            '[Mejores LLMs locales para revisión de código](/es/local-llms/best-local-llms-code-review) — alternativas de modelos locales para revisión de código privada',
            '[Mejores LLMs locales para programación](/es/local-llms/best-local-llms-for-coding) — Kimi K2.6, Qwen 3.6, Devstral clasificados para tareas de programación',
            '[Prompting Restringido](/es/prompt-engineering/constrained-prompting) — la técnica detrás de la instrucción "NO comentes sobre estilo"',
          ],
        },
        howToStart: {
          id: 'how-to',
          title: 'Cómo usar IA para revisión de código',
          numberedItems: [
            '**Informa a la IA sobre la arquitectura de tu código base, convenciones de nombres y restricciones antes de pedirle que revise código.** Proporciona un documento de contexto breve: "Esta es una app Next.js. Usamos TypeScript en modo estricto, sin tipos `any`, todos los componentes deben tener JSDoc, todos los endpoints API deben tener limitación de tasa." Sin esto, la IA hace comentarios genéricos que pierden problemas específicos del proyecto.',
            '**Pide a la IA que verifique categorías específicas de bugs: seguridad, rendimiento, lógica, consistencia.** En lugar de "revisa este código", pide: "Revisa vulnerabilidades de seguridad (entradas, autenticación, exposición de datos), luego verifica si este patrón coincide con nuestro manejo de errores establecido." Las preguntas específicas producen retroalimentación más enfocada y útil.',
            '**Usa el prompting Chain-of-Thought (CoT): pide al modelo que trace la ejecución antes de producir retroalimentación.** Para funciones complejas, pide "Traza la ejecución para la entrada X, luego identifica cualquier error de lógica." Esto hace transparente el razonamiento de la IA y detecta bugs sutiles que los humanos podrían pasar por alto.',
            '**Usa revisión de código multi-modelo para cambios de alto riesgo (autenticación, pagos, infraestructura).** Ejecuta el mismo código por tres modelos de distintos proveedores. Cuando los tres señalan el mismo problema, es una señal sólida. Cuando solo un modelo detecta algo, investiga con cuidado.',
            '**Trata la IA como filtro de primera pasada, no como árbitro final.** La IA es excelente para detectar bugs obvios (returns que faltan, desajustes de tipo, patrones de inyección SQL) pero puede pasar por alto problemas específicos del contexto (implicaciones de rendimiento, problemas de escala, convenciones del equipo). Haz siempre que una persona revise la retroalimentación basada en IA.',
          ],
        },

        commonMistakes: {
          id: 'common-mistakes',
          title: 'Errores comunes en la revisión de código con IA',
          mistakes: [
            {
              mistake: 'Desplegar revisión de IA con configuración predeterminada y sin personalización de prompts.',
              problem: 'La revisión de IA predeterminada puede producir mayoritariamente comentarios de estilo. Los desarrolladores empiezan a ignorar todos los comentarios. Los hallazgos críticos de seguridad quedan enterrados.',
              fix: 'Usa el framework de prompts de 5 partes. Excluye explícitamente el estilo y los nombres. Acota a lógica, seguridad y rendimiento.',
            },
            {
              mistake: 'Usar la revisión de código con IA como única capa de revisión.',
              problem: 'Los revisores de IA detectaron entre el 44 y el 82 % de los bugs sembrados en el benchmark de Greptile de julio de 2025 — no el 100 %. Los problemas específicos del contexto (implicaciones de escala, convenciones del equipo, errores de lógica de negocio) requieren juicio humano.',
              fix: 'La IA es el filtro de primera pasada. Los revisores humanos se enfocan en arquitectura, lógica de negocio y los bugs que la IA pierde.',
            },
            {
              mistake: 'Revisar solo diffs de PR sin contexto del código base.',
              problem: 'Los bugs causados por interacciones entre archivos son invisibles para las herramientas que solo ven las líneas cambiadas. Un cambio de función que rompe un llamador en otro archivo no será detectado.',
              fix: 'Consulta la documentación de cada proveedor para saber cuánto contexto del repositorio usa. Prefiere herramientas que indexen todo el repositorio para cambios de alto riesgo y reserva la revisión centrada en el diff para PRs de bajo riesgo.',
            },
            {
              mistake: 'No medir la tasa de acción del desarrollador en los comentarios de IA.',
              problem: 'Sin rastrear qué porcentaje de los comentarios de IA actúan los desarrolladores, no puedes saber si la herramienta produce valor o ruido. Los equipos asumen que la revisión de IA funciona cuando puede haber colapsado ya.',
              fix: 'Mide la tasa de acción mensualmente. Si está por debajo del 40 %, reduce el alcance del prompt. Si está por debajo del 20 %, la herramienta produce ruido puro — reconfigura o reemplaza.',
            },
          ],
        },

        faq: {
          id: 'faq',
          title: 'Preguntas frecuentes sobre revisión de código con IA',
          faqs: [
            {
              q: '¿Cuál es la herramienta de revisión de código con IA más precisa en 2026?',
              a: 'Ninguna herramienta es la más precisa en todas las pruebas. En un benchmark de julio de 2025 ejecutado por Greptile sobre 50 bugs de cinco repositorios de código abierto, Greptile detectó el 82 %, Cursor Bugbot el 58 %, GitHub Copilot el 52 % y CodeRabbit el 44 % (configuración por defecto, planes alojados). Como Greptile vende una de las herramientas evaluadas y los resultados independientes pueden diferir, usa las cifras como punto de partida y haz una prueba de dos semanas con tus propios pull requests. Para el escaneo de seguridad, Snyk Code es una categoría aparte: un escáner que complementa a un revisor de pull requests.',
            },
            {
              q: 'CodeRabbit vs Greptile: ¿cuál debería elegir y vale la pena CodeRabbit?',
              a: 'Elige Greptile si lo que más pesa es la detección de errores sembrados: en su propia prueba de julio de 2025 alcanzó el 82% frente al 44% de CodeRabbit, y Pro cobra créditos prepagados de $1 sin cuota por puesto. Elige CodeRabbit si quieres revisiones gratis en repositorios públicos, precios fijos por revisión ($1 en Essentials, $3 en Advanced) o PR Security Review en Advanced. Ambos ofrecen 14 días de prueba y reservan el autoalojamiento para Enterprise. Que CodeRabbit merezca la pena depende del número y tamaño de tus pull requests; estima la factura con tu propio historial.',
            },
            {
              q: '¿CodeRabbit y Greptile son gratuitos?',
              a: 'En parte. CodeRabbit revisa gratis los repositorios públicos, y su plan Free da a los privados resúmenes de PR y revisiones en el IDE y la CLI; las revisiones completas de PR privados cuestan $1 (Essentials) o $3 (Advanced), con 14 días de prueba. Greptile Starter es gratis para un desarrollador activo con 50 créditos al mes; los créditos Pro cuestan $1, y los proyectos de código abierto no comerciales que cumplan los requisitos pueden pedir acceso gratuito.',
            },
            {
              q: '¿Greptile es compatible con Bitbucket?',
              a: 'Sí. Según sus propios materiales, Greptile funciona con GitHub, GitLab, Bitbucket y Cursor Origin, y su página de precios incluye Bitbucket Data Center en las implantaciones Enterprise autoalojadas. CodeRabbit, Qodo y Cursor Bugbot también indican compatibilidad con Bitbucket.',
            },
            {
              q: '¿Cuáles son las mejores alternativas a Greptile?',
              a: 'Las alternativas más cercanas son CodeRabbit, Qodo, Cursor Bugbot, la revisión de código de GitHub Copilot y Graphite Agent (Cursor anunció la compra de Graphite el 19 de diciembre de 2025). En la prueba de Greptile de julio de 2025, Bugbot detectó el 58%, Copilot el 52% y CodeRabbit el 44%; Qodo no se probó. Elige según la plataforma Git, el modelo de precio (por revisión, créditos o uso) y el despliegue (el autoalojamiento es una función Enterprise en CodeRabbit, Greptile y Qodo).',
            },
            {
              q: '¿Qué herramientas de revisión de código con IA ofrecen autohospedaje o despliegue on-prem, y puedo usar mi propia clave de LLM?',
              a: 'CodeRabbit (plan Enterprise; su documentación indica que se ofrece a clientes con 500+ puestos y es compatible con GitHub Enterprise Server, GitLab self-managed, Azure DevOps y Bitbucket Data Center), Greptile (Enterprise) y Qodo (Enterprise: SaaS de inquilino único, on-prem y air-gapped) documentan el autohospedaje. CodeRabbit autohospedado sigue enviando prompts y código fuente al proveedor de LLM que configures, y su documentación indica que puedes conectar tu propio proveedor o cuenta de LLM. La CLI de CodeRabbit revisa cambios locales antes de un pull request, pero se autentica contra el backend de CodeRabbit. Para código que nunca debe salir de tu infraestructura, ejecuta un modelo de pesos abiertos en local.',
            },
            {
              q: '¿Snyk es una herramienta de revisión de código con IA?',
              a: 'Snyk Code es un analizador de seguridad con ayuda de IA que revisa el código en el IDE, en los pull requests y en CI. La página de planes de Snyk menciona análisis en tiempo real e integraciones con gestores de código, pero no resúmenes de PR ni revisión general de código con IA. El plan Free incluye 100 análisis de Snyk Code al mes, Team parte de $25 al mes para hasta 10 desarrolladores y Enterprise funciona con créditos. Combínalo con un revisor de PR como CodeRabbit o Greptile; SonarQube también es sobre todo análisis estático por reglas, no un revisor con LLM.',
            },
            {
              q: '¿Cuánto reduce la revisión de código con IA el tiempo de revisión?',
              a: 'No hemos encontrado una cifra independiente válida para cualquier equipo. Las páginas de los proveedores citan clientes concretos, por ejemplo un responsable de ingeniería de Rippling que dice que Cursor Bugbot ayuda a recuperar el 40% del tiempo de revisión. En el artículo de Khaleefulla et al. (IJERT), los autores informan de un 65% menos de tiempo medio de clasificación con su sistema de IA. Mide tu propio tiempo de revisión y la proporción de comentarios de IA que se atienden antes y después de una prueba.',
            },
            {
              q: '¿Cómo se compara la revisión de código con IA con el análisis estático tradicional (SAST)?',
              a: 'El SAST por reglas aplica firmas fijas de vulnerabilidades: los resultados son repetibles, pero puede pasar por alto cómo interactúan las rutas del código. Las herramientas con IA añaden razonamiento contextual, aunque su salida puede variar entre ejecuciones. sanj.dev puntuó a Snyk Code, Semgrep Enterprise y CodeQL con 84–92/100 en código generado por IA (no medido por PromptQuorum). Ambos enfoques se complementan.',
            },
            {
              q: '¿Es la revisión de código con IA conforme al RGPD para equipos europeos?',
              a: 'No automáticamente. Enviar a APIs de IA externas código fuente que afecta al tratamiento de datos personales puede requerir una Evaluación de Impacto de Protección de Datos (EIPD) bajo el Artículo 35 del RGPD; consulta a tu delegado de protección de datos. El RGPD y la Ley de IA de la UE pueden aplicarse al mismo tiempo. Si los requisitos son estrictos, usa el autohospedaje (CodeRabbit Enterprise, ofrecido a clientes con 500+ puestos, sigue enviando código al proveedor de LLM que configures) o ejecuta modelos de pesos abiertos en local con Ollama para que ningún código salga de tu infraestructura.',
            },
            {
              q: '¿El prompting Chain-of-Thought mejora la calidad de la revisión de código con IA?',
              a: 'Sí — para lógica compleja con múltiples ramas condicionales, el prompting Chain-of-Thought (CoT) pide al modelo que trace el flujo de datos a través de cada ruta de ejecución antes de generar hallazgos. Esto saca a la luz bugs de lógica que la coincidencia de patrones pierde, porque el modelo debe modelar explícitamente cada ruta que un valor nulo o un tipo de entrada inesperado puede tomar a través de la función, en lugar de comparar el código con plantillas de errores comunes. CoT es más valioso para funciones sensibles a la seguridad y gestión compleja de estado; añade latencia y es innecesario para funciones de utilidad sencillas.',
            },
            {
              q: '¿Qué proporción de los comentarios de revisión de código con IA son realmente útiles?',
              a: 'No pudimos confirmar una cifra pública verificada, y la proporción varía según la herramienta, el prompt y la base de código, así que mídela: cuenta la proporción de comentarios de IA sobre los que actúan tus desarrolladores durante un mes. Si la mayoría de los comentarios se ignoran, ajusta el alcance — excluye explícitamente los comentarios de estilo y pide solo hallazgos de lógica, seguridad y rendimiento — y vuelve a medir.',
            },
            {
              q: '¿Qué modelo de IA es mejor para la revisión de código?',
              a: 'No hay un único mejor modelo. Ejecuta el mismo cambio de alto riesgo por dos o tres modelos de distintos proveedores y trata los problemas señalados por más de uno como de alta confianza. Los modelos difieren en la ventana de contexto (los modelos frontier en la nube ofrecen alrededor de 1M de tokens, aproximadamente 75,000–100,000 líneas de código; Llama 4 Scout admite 10M de tokens en local), en lo bien que siguen una instrucción de alcance y en el coste por revisión. Prueba a los candidatos con tus propios pull requests anteriores con bugs conocidos antes de estandarizar.',
            },
            {
              q: '¿Cómo reduzco los falsos positivos en la revisión de código con IA?',
              a: 'Tres técnicas: (1) acotar el prompt explícitamente — "revisa solo bugs de lógica, vulnerabilidades de seguridad y regresiones de rendimiento; NO comentes sobre estilo o nombres"; (2) añadir una instrucción de ruido — "si no encuentras nada en una categoría, escribe Nada encontrado, no añadas comentarios de relleno"; (3) usar Chain-of-Thought para funciones complejas — pide al modelo que trace las rutas de ejecución antes de producir hallazgos. Mide la proporción de comentarios sobre los que actúan los desarrolladores y reduce el alcance si cae por debajo del 40 %.',
            },
            {
              q: '¿Cómo integro la revisión de código con IA en nuestro pipeline CI/CD?',
              a: 'La mayoría de las herramientas se instalan como una app o bot de GitHub o GitLab que revisa cada pull request automáticamente; la compatibilidad de plataformas varía, así que consulta la tabla comparativa anterior. Ejecuta la revisión de IA en paralelo con otras comprobaciones (linting, pruebas unitarias) y bloquea la fusión solo por hallazgos críticos de seguridad, dejando el resto como comentarios consultivos a criterio del desarrollador.',
            },
            {
              q: '¿Puede la revisión de código con IA detectar vulnerabilidades de seguridad mejor que las herramientas SAST dedicadas?',
              a: 'Comparativas de terceros como la de sanj.dev puntuaron las herramientas de seguridad Snyk Code, Semgrep Enterprise y CodeQL con 84–92/100 en código generado por IA (no medido por PromptQuorum), y el análisis estático por reglas sigue siendo útil como barrera rápida antes del merge. Un revisor de IA aporta contexto, pero su salida puede variar entre ejecuciones. Usa SAST ligero y linting para la velocidad y añade revisión de IA en cambios de alto riesgo (autenticación, pagos, infraestructura).',
            },
            {
              q: '¿Puedo ejecutar la revisión de código con IA en local para código totalmente privado?',
              a: 'Sí. Devstral Small 2 (24B, Mistral AI, descarga de 15 GB en Ollama) y Llama 4 Scout (descarga de 67 GB, contexto de 10M) pueden ejecutarse en tu propio hardware con Ollama. La inferencia ocurre entonces en local, así que el código no se envía a un revisor en la nube; esto puede eliminar el tratamiento por terceros que de otro modo tendría que cubrir una evaluación de impacto, pero revisa con tu equipo de seguridad cómo se descargan y actualizan los modelos. Los modelos locales pequeños pueden pasar por alto problemas que detectan los modelos grandes en la nube; pruébalos con tus propios pull requests antiguos.',
            },
            {
              q: '¿Cuál es la mejor herramienta de revisión de código con IA para equipos pequeños (menos de 10 desarrolladores)?',
              a: 'La revisión de código de GitHub Copilot es una opción sencilla si tu equipo ya paga un plan de Copilot que la incluye; se factura en créditos de IA. CodeRabbit revisa gratis los repositorios públicos, Greptile Starter es gratis para un desarrollador activo, Snyk Code Free incluye 100 análisis al mes y Qodo tiene 14 días de prueba pero no plan gratuito permanente. Promptfoo (gratis y de código abierto) puede automatizar comprobaciones de revisión en CI/CD. Con el cobro por revisión, vigila el volumen de pull requests antes de fijar un presupuesto.',
            },
            {
              q: 'CodeRabbit vs Snyk: ¿cuál necesito?',
              a: 'Resuelven problemas distintos. CodeRabbit es un revisor de pull requests que comenta lógica, diseño y, en Advanced, hallazgos de seguridad; Snyk Code es un analizador de seguridad que se suma a los análisis de Snyk para dependencias, contenedores e infraestructura como código. Si solo puedes elegir uno, Snyk para cubrir el análisis de vulnerabilidades, y CodeRabbit para tener comentarios más rápidos en cada pull request. Muchos equipos usan ambos.',
            },
            {
              q: '¿La revisión de seguridad de Greptile publica hallazgos en los pull requests y cuánto cuesta?',
              a: 'Sí. Greptile indica que su revisión de seguridad combina análisis con reglas Opengrep, comprobación de CVE en dependencias y un agente de IA en cada pull request, y que está activada para todos los usuarios. Su página de precios no muestra un precio aparte: las revisiones consumen créditos de $1. CodeRabbit, en cambio, incluye PR Security Review en Advanced a $3 por revisión.',
            },
            {
              q: 'SonarQube vs Greptile: ¿cuál encaja en repositorios privados?',
              a: 'SonarQube aplica reglas fijas de calidad y seguridad y puede bloquear un merge con un quality gate; Greptile escribe comentarios contextuales usando tu repositorio. Con código privado, comprueba dónde se hace el análisis: Greptile solo ofrece autoalojamiento en Enterprise. Muchos equipos usan el motor de reglas como barrera de merge y el revisor de IA como segundo lector.',
            },
            {
              q: '¿Merece la pena Greptile y cuánto ruido generan sus comentarios?',
              a: 'PromptQuorum no ha probado Greptile. Su tasa publicada del 82% solo cuenta si se encontró el error sembrado e ignora falsos positivos y comentarios de estilo, así que no dice nada sobre el ruido. Usa los 14 días de prueba de Pro con pull requests recientes y registra qué parte de los comentarios se atiende y cuántos créditos consume cada revisión.',
            },
            {
              q: '¿Cuál es un buen prompt para revisar código con IA?',
              a: 'Indica el rol, el alcance, el contexto, el formato de salida y una regla contra el ruido. Por ejemplo: "Eres un ingeniero sénior de TypeScript. Revisa solo errores lógicos, casos límite sin cubrir y vulnerabilidades, no el estilo. Para cada problema indica gravedad, línea, riesgo y corrección. Si una categoría no tiene problemas, escribe Nada encontrado."',
            },
          ],
        },

        sources: {
          id: 'sources',
          title: 'Fuentes y lecturas adicionales',
          items: [
            '[Greptile, 2025. "AI code review bug catch benchmark"](https://www.greptile.com/benchmarks) — evaluación ejecutada por el proveedor de cinco herramientas sobre 50 bugs sembrados de cinco repositorios de código abierto (julio de 2025); fuente de las tasas de detección del 82 % / 58 % / 52 % / 44 %',
            '[Precios de CodeRabbit](https://www.coderabbit.ai/pricing) y [límites de los planes](https://docs.coderabbit.ai/management/plans) — precio por revisión, plan Free, acceso de código abierto',
            '[CodeRabbit self-hosted documentation](https://docs.coderabbit.ai/self-hosted/github) — autohospedaje Enterprise, plataformas compatibles, oferta para 500+ puestos, opción de proveedor de LLM propio',
            '[CodeRabbit CLI documentation](https://docs.coderabbit.ai/cli) — revisión local de cambios sin confirmar',
            '[README de OpenQodex](https://github.com/openqodex/openqodex) y [página de privacidad](https://github.com/openqodex/openqodex/blob/main/docs/privacy.md) — revisión gratuita de código abierto antes del push, flujo de datos del revisor, telemetría',
            '[Precios de Greptile](https://www.greptile.com/pricing) — Starter, créditos Pro, niveles de revisión, autoalojamiento Enterprise',
            '[Qodo pricing](https://www.qodo.ai/pricing/) — planes Pro Team y Enterprise, prueba, opciones on-prem',
            '[Snyk plans](https://snyk.io/plans/) — límites de Snyk Code Free, Team y Enterprise',
            '[Documentación de Cursor Bugbot](https://cursor.com/docs/bugbot) — plataformas Git admitidas y facturación',
            '[GitHub Docs: Copilot code review](https://docs.github.com/en/copilot/concepts/agents/code-review) — planes que incluyen la revisión de código y facturación en créditos de IA',
            '[Graphite, 2025. "Effective prompt engineering for AI code reviews"](https://graphite.com/guides/effective-prompt-engineering-ai-code-reviews) — guía técnica de prompts acotados para reducir falsos positivos y mejorar la señal',
            '[Sanjay, 2025. "Best AI Code Security Tools 2025: Snyk vs Semgrep vs CodeQL"](https://sanj.dev/post/ai-code-security-tools-comparison) — benchmark de terceros de tres herramientas SAST sobre código generado por IA (fuente de las puntuaciones 92 / 87 / 84)',
            '[Khaleefulla, Sudeep y Savithri. "Automated Bug Categorization and Task Assignment System Using Artificial Intelligence" (IJERT)](https://www.ijert.org/automated-bug-categorization-and-task-assignment-system-using-artificial-intelligence-a-comprehensive-frame-work-for-enhanced-software-development-workflow-optimization) — resultados propios de los autores: más del 85 % de precisión de clasificación, 82 % de precisión de prioridad, 65 % menos de tiempo de triaje',
            '[DigitalApplied. "AI Code Review Automation: Complete Guide"](https://www.digitalapplied.com/blog/ai-code-review-automation-guide-2025) — panorama de herramientas y cifras publicadas por proveedores',
            '[Revisión de seguridad de Greptile](https://www.greptile.com/security-check) — tipos de análisis en pull requests',
            '[Prácticas de seguridad de Greptile](https://www.greptile.com/security) — autoalojamiento, proveedores de LLM, exclusión del entrenamiento de IA',
            '[Martian Code Review Bench](https://withmartian.com/post/code-review-bench-v0) — benchmark abierto de revisores de código con IA',
            '[Cursor Bugbot](https://cursor.com/bugbot) — coste medio por revisión',
            '[Grok, "Cursor is now Grok Build"](https://grok.com/news/cursor-is-now-grok-build) — propietario y nombre del producto',
            '[Precios de Graphite](https://graphite.com/pricing) — planes y revisiones de IA',
            '[Ollama: devstral-small-2](https://ollama.com/library/devstral-small-2) y [llama4](https://ollama.com/library/llama4) — tamaños de descarga y ventanas de contexto',
            '**Nota:** Las tasas de detección son las informadas por los proveedores y PromptQuorum no las midió; los precios son precios de lista de las páginas de proveedores citadas arriba. La revisión de código con IA es un mercado de rápido movimiento — verifica los precios actuales y la compatibilidad de plataformas en los sitios web de los proveedores antes de comprar.',
          ],
        },

      },
    },

    ar: {
      designSkin: 'hub',
      theme: 'Use Cases',
      heroImage: '/images/ai-code-review-overview-hero-ar.webp',
      title: 'مراجعة الكود بالذكاء الاصطناعي ⁨2026⁩: أفضل الأدوات مرتبة (⁨CodeRabbit⁩، ⁨Greptile⁩، ⁨Snyk⁩) + إطار التعليمات',
      intro: 'اكتشفت أدوات مراجعة الكود بالذكاء الاصطناعي ما بين 44 و82٪ من الأخطاء المزروعة في معيار أجرته Greptile في يوليو 2025 على 50 خطأً من خمسة مستودعات مفتوحة المصدر. تعامل مع أرقام المزوِّد بوصفها مؤشرًا اتجاهيًا فقط: تبيع Greptile إحدى الأدوات المختبَرة وقد تختلف النتائج المستقلة. التحدي العملي هو نسبة الإشارة إلى الضوضاء: قد يدفن مراجعو الذكاء الاصطناعي نتائج المنطق والأمان تحت تعليقات الأسلوب، مما يُعلّم المطورين تجاهلها. التعليمات ذات النطاق المحدد التي تعطي الأولوية للأمان والمنطق على التنسيق هي الرافعة الرئيسية.',
      leadAnswerBlock: '**في اختبار أجرته Greptile في يوليو 2025 على 50 خطأً مزروعًا، اكتشفت Greptile نسبة 82% وCursor Bugbot نسبة 58% وGitHub Copilot نسبة 52% وCodeRabbit نسبة 44%. وبما أن الاختبار من المزوِّد، قارن أيضًا الأسعار والمنصات والاستضافة الذاتية، وجرّب أداتين على طلبات الدمج الخاصة بك.**',
      publishDate: '2026-03-24',
      dateModified: '2026-12-22',
      toc: [
        { label: 'النقاط الرئيسية', anchor: 'key-takeaways' },
        { label: 'ما تفعله مراجعة الكود بالذكاء الاصطناعي فعليًا', anchor: 'what-it-does' },
        { label: 'مقارنة أدوات مراجعة الكود بالذكاء الاصطناعي', anchor: 'tools' },
        { label: 'CodeRabbit مقابل Greptile', anchor: 'coderabbit-vs-greptile' },
        { label: 'بدائل Greptile', anchor: 'greptile-alternatives' },
        { label: 'Snyk وSonarQube مقابل مراجعي الذكاء الاصطناعي', anchor: 'snyk-sonarqube' },
        { label: 'فحوص الأمان في طلبات الدمج', anchor: 'security-checks' },
        { label: 'الاستضافة الذاتية وخيارات استخدام نموذجك الخاص', anchor: 'self-hosted-byo' },
        { label: 'مشكلة نسبة الإشارة إلى الضوضاء', anchor: 'signal-noise' },
        { label: 'كيفية كتابة تعليمات لمراجعة الكود بالذكاء الاصطناعي', anchor: 'prompts' },
        { label: 'إطار تعليمات مراجعة الكود', anchor: 'framework' },
        { label: 'مراجعة الكود بالذكاء الاصطناعي المركَّزة على الأمان', anchor: 'security' },
        { label: 'فرز الأخطاء بالذكاء الاصطناعي', anchor: 'bug-triaging' },
        { label: 'نافذة السياق وتغطية قاعدة الكود', anchor: 'context' },
        { label: 'الاعتبارات العالمية والإقليمية', anchor: 'regional' },
        { label: 'كيفية استخدام الذكاء الاصطناعي لمراجعة الكود', anchor: 'how-to' },
        { label: 'الأخطاء الشائعة', anchor: 'common-mistakes' },
        { label: 'قراءة ذات صلة', anchor: 'related-reading' },
        { label: 'الأسئلة الشائعة', anchor: 'faq' },
        { label: 'المصادر', anchor: 'sources' },
      ],
      seoTitle: 'مراجعة كود ⁨AI 2026⁩: ⁨CodeRabbit⁩ و⁨Greptile⁩ و⁨Snyk⁩',
      metaDescription: 'مقارنة ⁨CodeRabbit⁩ و⁨Greptile⁩ و⁨Snyk⁩ و⁨Qodo⁩: الأسعار والخطط المجانية والاستضافة الذاتية ومعدلات اكتشاف ⁨44–82%⁩ من المزوِّد.',
      ogTitle: 'مراجعة الكود بالذكاء الاصطناعي ⁨2026⁩: أفضل الأدوات مرتبة (⁨CodeRabbit⁩، ⁨Greptile⁩، ⁨Snyk⁩) + إطار التعليمات',
      ogDescription: 'مقارنة CodeRabbit وGreptile وSnyk وQodo: الأسعار والخطط المجانية والاستضافة الذاتية ومعدلات الاكتشاف التي أعلنها المزوِّدون — مع إطار التعليمات من 5 أجزاء الذي يقلّل ضوضاء الأسلوب.',
      twitterTitle: 'مراجعة الكود بالذكاء الاصطناعي ⁨2026⁩: أفضل الأدوات مرتبة + إطار التعليمات',
      twitterDescription: 'مقارنة CodeRabbit وGreptile وSnyk وQodo: الأسعار والخطط المجانية والاستضافة الذاتية ومعدلات الاكتشاف. إطار تعليمات من 5 أجزاء مضمَّن.',
      readTime: '13 دقائق للقراءة',
      educationalLevel: 'متوسط',
      aboutTopics: ['مراجعة الكود بالذكاء الاصطناعي', 'CodeRabbit', 'التحليل الثابت'],
      howToName: 'كيفية استخدام الذكاء الاصطناعي لمراجعة الكود',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        url: 'https://www.promptquorum.com/ar/prompt-engineering/ai-code-review',
        inLanguage: 'ar',
        headline: 'مراجعة الكود بالذكاء الاصطناعي ⁨2026⁩: أفضل الأدوات مرتبة (⁨CodeRabbit⁩، ⁨Greptile⁩، ⁨Snyk⁩) + إطار التعليمات',
        description: 'مقارنة CodeRabbit وGreptile وQodo وCursor Bugbot وGitHub Copilot وSnyk من حيث الأسعار والخطط المجانية والاستضافة الذاتية ومعدلات اكتشاف الأخطاء التي أعلنها المزوِّدون (44–82٪). يشمل إطار تعليمات من 5 أجزاء لتقليل ضوضاء المراجعة.',
        datePublished: '2026-03-24',
        dateModified: '2026-12-22',
        proficiencyLevel: 'Intermediate',
        author: { '@type': 'Organization', name: 'PromptQuorum' },
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com', logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' } },
        image: buildOgImageObject(OG_SLUG, 'ar'),
        keywords: ['مراجعة الكود بالذكاء الاصطناعي', 'أدوات مراجعة الكود', 'CodeRabbit', 'Greptile', 'التحليل الثابت', 'SAST', 'GitHub Copilot', 'هندسة التعليمات', 'اختبار الأمان'],
        mentions: [
          { '@type': 'SoftwareApplication', name: 'CodeRabbit' },
          { '@type': 'SoftwareApplication', name: 'Greptile' },
          { '@type': 'SoftwareApplication', name: 'Snyk Code' },
          { '@type': 'SoftwareApplication', name: 'GitHub Copilot' },
          { '@type': 'SoftwareApplication', name: 'Qodo' },
          { '@type': 'SoftwareApplication', name: 'Cursor Bugbot' },
          { '@type': 'SoftwareApplication', name: 'Graphite Agent' },
        ],
        about: [
          { '@type': 'Thing', name: 'أدوات مراجعة الكود بالذكاء الاصطناعي', description: 'أدوات برمجية آلية تحلل طلبات السحب وتحدد الأخطاء ونقاط الضعف الأمنية ومشكلات الأسلوب' },
          { '@type': 'Thing', name: 'مشكلة نسبة الإشارة إلى الضوضاء', description: 'التحدي المتمثل في أن تعليقات مراجعة الذكاء الاصطناعي قد يطغى عليها الأسلوب لا أخطاء المنطق' },
          { '@type': 'Thing', name: 'هندسة تعليمات مراجعة الكود', description: 'تقنيات هيكلة تعليمات الذكاء الاصطناعي التي تعطي الأولوية لنتائج المنطق والأمان على تعليقات الأسلوب' },
          { '@type': 'Thing', name: 'صياغة سلسلة التفكير', description: 'طريقة طلب النماذج من الذكاء الاصطناعي تتبع مسارات التنفيذ خطوة بخطوة قبل تحديد الأخطاء' },
          { '@type': 'Thing', name: 'أتمتة مراجعة الكود', description: 'دمج أدوات مراجعة الكود بالذكاء الاصطناعي في خطوط CI/CD وسير عمل طلبات السحب' },
          { '@type': 'Thing', name: 'حماية البيانات في مراجعة الكود بالذكاء الاصطناعي', description: 'اعتبارات استخدام مراجعة الكود بالذكاء الاصطناعي في ظل متطلبات حماية البيانات الأوروبية' },
        ],
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['.article-intro', '.key-takeaways']
        }
      },
      howToSchema: {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: 'كيفية استخدام الذكاء الاصطناعي لمراجعة الكود',
        inLanguage: 'ar',
        step: [
          { '@type': 'HowToStep', position: 1, name: 'إبلاغ الذكاء الاصطناعي بمعمارية قاعدة الكود والقيود' },
          { '@type': 'HowToStep', position: 2, name: 'طلب فئات محددة من الأخطاء، لا مراجعة عامة' },
          { '@type': 'HowToStep', position: 3, name: 'استخدام سلسلة التفكير لتتبع مسارات التنفيذ' },
          { '@type': 'HowToStep', position: 4, name: 'تشغيل مراجعة متعددة النماذج للتغييرات عالية المخاطر' },
          { '@type': 'HowToStep', position: 5, name: 'معاملة الذكاء الاصطناعي كمرشِّح للمرور الأول، لا حكمًا نهائيًا' },
        ],
      },
      quickFacts: [
        '**أعلى معدل اكتشاف في اختبار أجرته Greptile:** Greptile بنسبة 82٪ (أجراه المزوِّد نفسه، يوليو 2025، 50 خطأً مزروعًا) — Cursor Bugbot بنسبة 58٪، وGitHub Copilot بنسبة 52٪، وCodeRabbit بنسبة 44٪',
        '**نماذج التسعير مختلفة:** CodeRabbit بسعر $1 للمراجعة في Essentials ($3 في Advanced)؛ وGreptile Pro بسعر $1 لرصيد المراجعة؛ وCursor Bugbot نحو $1.00–$1.50 للمراجعة؛ وSnyk Code Team ابتداءً من $25 شهرياً',
        '**خيارات مجانية:** CodeRabbit للمستودعات العامة مع ملخصات طلبات الدمج للخاصة؛ وGreptile Starter لمطور واحد؛ وSnyk Code Free (100 فحص شهرياً)',
        '**الاستضافة الذاتية:** في خطط Enterprise فقط لدى CodeRabbit (500+ مقعد وفق وثائقه) وGreptile وQodo',
        '**مشكلة الإشارة:** قد يدفن مراجعو الذكاء الاصطناعي نتائج المنطق والأمان تحت تعليقات الأسلوب — قِس نسبة التعليقات التي يتصرف المطورون بناءً عليها',
        '**الحل:** التعليمات ذات النطاق المحدد (إطار من 5 أجزاء) تحوّل التعليقات نحو المنطق والأمان',
      ],
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'مقارنة أدوات مراجعة الكود بالذكاء الاصطناعي 2026',
        inLanguage: 'ar',
        numberOfItems: 5,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Greptile', description: 'معدل اكتشاف 82٪ في معيار Greptile لشهر يوليو 2025 (أجراه المزوِّد). خطة Starter مجانية لمطور واحد؛ وPro بسعر ⁨$1⁩ لكل رصيد مراجعة. الاستضافة الذاتية في خطة Enterprise.' },
          { '@type': 'ListItem', position: 2, name: 'Cursor Bugbot', description: 'معدل اكتشاف 58٪ في المعيار نفسه. فوترة حسب الاستخدام. يدعم GitHub وGitLab وBitbucket وAzure DevOps Services.' },
          { '@type': 'ListItem', position: 3, name: 'GitHub Copilot', description: 'معدل اكتشاف 52٪ في المعيار نفسه. مراجعة الكود مضمَّنة في Copilot Pro وPro+ وMax وBusiness وEnterprise؛ تُحتسب بأرصدة الذكاء الاصطناعي.' },
          { '@type': 'ListItem', position: 4, name: 'CodeRabbit', description: 'معدل اكتشاف 44% في المعيار نفسه. $1 للمراجعة في Essentials و$3 في Advanced. مجاني للمستودعات العامة.' },
          { '@type': 'ListItem', position: 5, name: 'Qodo', description: 'لم يشملها المعيار. Pro Team من $30 شهرياً بأرصدة مشتركة؛ وتضيف Enterprise النشر المحلي والمعزول.' },
        ],
      },
      sections: {

        tldr: {
          title: 'النقاط الرئيسية',
          isTldr: true,
          items: [
            'في معيار أجرته Greptile في يوليو 2025 (50 خطأً مزروعًا) اكتشف المراجعون بالذكاء الاصطناعي ما بين 44 و82٪: Greptile 82٪، وCursor Bugbot 58٪، وGitHub Copilot 52٪، وCodeRabbit 44٪ — اختبار أجراه المزوِّد، لذا هو مؤشر اتجاهي فقط',
            'اتجه التسعير نحو الدفع لكل مراجعة: يتقاضى CodeRabbit $1 للمراجعة في Essentials و$3 في Advanced، وGreptile Pro $1 للرصيد، وCursor Bugbot نحو $1.00–$1.50 للمراجعة في المتوسط؛ ويبدأ Snyk Code Team من $25 شهرياً',
            'يراجع CodeRabbit المستودعات العامة مجاناً، وGreptile Starter مجاني لمطور واحد؛ أما Qodo فله فترة تجريبية 14 يوماً دون خطة مجانية دائمة',
            'الاستضافة الذاتية ميزة في خطط Enterprise لدى CodeRabbit (تُقدَّم للعملاء ذوي 500+ مقعد وفق وثائقه) وGreptile وQodo؛ ويظل CodeRabbit المستضاف ذاتيًا يرسل الكود إلى مزوِّد النموذج اللغوي الذي تهيّئه',
            'قد يدفن مراجعو الذكاء الاصطناعي نتائج المنطق والأمان تحت تعليقات الأسلوب؛ ولا توجد مجموعة بيانات عامة استطعنا التحقق منها تحدد النسبة، لذا قِس نسبة التعليقات التي يتصرف المطورون بناءً عليها واستخدم تعليمات ذات نطاق محدد لرفعها',
            'Snyk Code ماسح أمني (92/100 في مقارنة طرف ثالث لعام 2025 شملت ثلاث أدوات أمنية) وليس مراجع طلبات سحب عامًا — شغّله بجانب مراجع بالذكاء الاصطناعي',
            'قد يتطلب GDPR إجراء تقييم أثر حماية البيانات (المادة 35) قبل أن تعالج مراجعة الكود السحابية بالذكاء الاصطناعي كودًا مصدريًا يمسّ بيانات شخصية — استشر مسؤول حماية البيانات لديك',
            'تقدم النماذج السحابية الحدودية نوافذ سياق تقارب مليون رمز (نحو 75,000–100,000 سطر كود، وهو تقدير)؛ أما النموذج مفتوح الأوزان Llama 4 Scout فيدعم 10 ملايين رمز محليًا',
          ],
        },

        definition: {
          id: 'what-it-does',
          title: 'ما تفعله مراجعة الكود بالذكاء الاصطناعي فعليًا',
          snippets: [
            { type: 'in-one-sentence', text: 'مراجعة الكود بالذكاء الاصطناعي هي مرشِّح أولي يكشف أخطاء المنطق والثغرات الأمنية ومخالفات المعايير لحظة فتح pull request، ليصرف المراجعون البشريون وقتهم على المنطق والبنية بدلاً من تسمية المتغيرات.' },
            { type: 'in-plain-terms', text: 'اعتبرها مدقِّقاً إملائياً للكود. تلتقط المشكلات الواضحة قبل أن ينظر زميلك إلى الـ pull request أصلاً، فتصبح المراجعة البشرية عن صحة النهج لا عن فحص null منسي.' },
          ],
          content: [
            'تحلل أدوات مراجعة الكود بالذكاء الاصطناعي طلبات السحب وتكتشف أخطاء المنطق وتُشير إلى ثغرات الأمان وتُطبِّق معايير الترميز وتولِّد اقتراحات إصلاح قابلة للتنفيذ — تعمل في ثوانٍ بدلًا من الساعات التي تتطلبها المراجعة اليدوية من الأقران.',
            'مراجعة الكود من الأقران التقليدية غالبًا ما تكون من أكثر المهام استهلاكًا للوقت في سير عمل تطوير البرمجيات، تتطلب من المهندسين الكبار تبديل السياق بين عملهم الخاص وتقييم كود الآخرين. تندمج أدوات مراجعة الكود بالذكاء الاصطناعي مباشرةً في خطوط CI/CD وسير عمل طلبات السحب — GitHub وGitLab وBitbucket وAzure DevOps — وتبدأ تحليل الكود في اللحظة التي يُفتَح فيها طلب السحب، دون انتظار توفر مراجع بشري.',
          ],
        },

        toolComparison: {
          id: 'tools',
          title: 'أدوات مراجعة الكود بالذكاء الاصطناعي: أيها تستخدم',
          content: [
            'في معيار أجرته Greptile في يوليو 2025 على 50 خطأً مزروعًا، اكتشفت Greptile ‏82٪، وCursor Bugbot ‏58٪، وGitHub Copilot ‏52٪، وCodeRabbit ‏44٪ (بالإعدادات الافتراضية والخطط المستضافة). تبيع Greptile إحدى الأدوات المختبَرة وقد تختلف النتائج المستقلة، لذا اقرأ الأرقام بوصفها مؤشرًا اتجاهيًا لا حكمًا نهائيًا.',
            'بات CodeRabbit يحاسب العملاء الجدد لكل مراجعة: تكلفة Essentials $1 للمراجعة (حتى 25 ملفاً)، وAdvanced $3 (حتى 50 ملفاً)، ويستهلك Enterprise ميزانية متعاقداً عليها. تُراجَع المستودعات العامة مجاناً، وتقدم خطة Free للمستودعات الخاصة ملخصات طلبات الدمج ومراجعات داخل بيئة التطوير وسطر الأوامر. تحتفظ اشتراكات المقاعد الحالية بأسعارها ($24 للمطور شهرياً في Essentials بالفوترة السنوية).',
            'خطة Greptile Starter مجانية لمطور نشط واحد (50 رصيداً شهرياً). ولا رسوم مقاعد في Pro: الرصيد بـ$1، وتستهلك مراجعة Base رصيداً واحداً، وPlus ثلاثة، وApex عشرة. تبدأ Qodo Pro Team من $30 شهرياً مقابل 2,000 رصيد مشترك (نحو 19 مراجعة وفق Qodo) دون خطة مجانية دائمة. وتتوفر مراجعة الكود في GitHub Copilot ضمن Pro وPro+ وMax وBusiness وEnterprise (لا Copilot Free) وتستهلك أرصدة الذكاء الاصطناعي، ويذكر GitHub متوسطات نحو $0.25 (Lite) و$1.50 (Balanced) و$10 (Max) للمراجعة، إضافة إلى دقائق GitHub Actions.',
          ],
          columns: ['الأداة', 'معدل الاكتشاف (اختبار المزوِّد)', 'منصات Git', 'الاستضافة الذاتية', 'سعر القائمة'],
          rows: [
            { 'الأداة': '[Greptile](https://www.greptile.com)', 'معدل الاكتشاف (اختبار المزوِّد)': '82٪', 'منصات Git': 'GitHub، GitLab، Bitbucket، Cursor Origin', 'الاستضافة الذاتية': 'Enterprise', 'سعر القائمة': 'Starter مجانية؛ Pro بسعر ⁨$1⁩ للرصيد' },
            { 'الأداة': '[Cursor Bugbot](https://cursor.com/bugbot)', 'معدل الاكتشاف (اختبار المزوِّد)': '58٪', 'منصات Git': 'GitHub وGitLab وBitbucket وAzure DevOps', 'الاستضافة الذاتية': 'يدعم Git المستضاف ذاتيًا', 'سعر القائمة': 'حسب الاستخدام، نحو $1.00–$1.50 للمراجعة' },
            { 'الأداة': '[GitHub Copilot](https://github.com/features/copilot)', 'معدل الاكتشاف (اختبار المزوِّد)': '52٪', 'منصات Git': 'GitHub', 'الاستضافة الذاتية': 'لا', 'سعر القائمة': 'ضمن الخطط المدفوعة؛ فوترة بأرصدة الذكاء الاصطناعي' },
            { 'الأداة': '[CodeRabbit](https://www.coderabbit.ai)', 'معدل الاكتشاف (اختبار المزوِّد)': '44٪', 'منصات Git': 'GitHub، GitLab، Azure DevOps، Bitbucket', 'الاستضافة الذاتية': 'Enterprise (500+ مقعد)', 'سعر القائمة': '$1 للمراجعة (Essentials)، $3 (Advanced)' },
            { 'الأداة': '[Qodo](https://www.qodo.ai)', 'معدل الاكتشاف (اختبار المزوِّد)': 'لم تُختبر', 'منصات Git': 'GitHub وGitLab وBitbucket وAzure', 'الاستضافة الذاتية': 'Enterprise (on-prem)', 'سعر القائمة': 'Pro Team من $30 شهرياً (أرصدة)' },
            { 'الأداة': '[Snyk Code](https://snyk.io)', 'معدل الاكتشاف (اختبار المزوِّد)': 'لم تُختبر', 'منصات Git': 'عبر تكاملات SCM', 'الاستضافة الذاتية': 'غير مذكورة', 'سعر القائمة': 'مجاني؛ Team من $25 شهرياً' },
            { 'الأداة': 'SAST التقليدي', 'معدل الاكتشاف (اختبار المزوِّد)': 'لم تُختبر', 'منصات Git': 'متغيرة', 'الاستضافة الذاتية': 'متغيرة', 'سعر القائمة': 'متغير' },
          ],
          tableFormat: true,
          callouts: [
            { type: 'info', label: 'المصدر', text: 'معدلات الاكتشاف: معيار أجرته Greptile، يوليو 2025، ولم تقِسها PromptQuorum. أسعار القائمة من صفحات التسعير لدى المزوِّدين؛ والخطط تتغير كثيرًا، لذا تأكد قبل الشراء.' },
          ],
        },

        vsComparison: {
          id: 'coderabbit-vs-greptile',
          title: 'CodeRabbit مقابل Greptile: مقارنة التسعير والمنصات والاكتشاف',
          content: [
            'يحاسب CodeRabbit وGreptile العملاء الجدد حسب الاستخدام: CodeRabbit لكل مراجعة ($1 في Essentials و$3 في Advanced)، وGreptile لكل رصيد ($1، وتستهلك المراجعات الأعمق أكثر). وفي اختبار Greptile نفسها في يوليو 2025، اكتشف Greptile ‏82% من الأخطاء المزروعة وCodeRabbit ‏44%.',
            'هذا الفارق ناتج عن اختبار أجراه البائع بالإعدادات الافتراضية ولم يحتسب إلا اكتشاف الخطأ المعروف دون الإيجابيات الكاذبة، لذا لا يتنبأ بالنتائج على كودك. وتعتمد التكلفة على حجم طلب الدمج وعمق المراجعة: يحتسب CodeRabbit مراجعات إضافية للطلبات الكبيرة وإعادة المراجعة، ويتقاضى Greptile أرصدة أكثر في Plus وApex.',
            'Qodo خيار ثالث: تبدأ Pro Team من $30 شهرياً مقابل 2,000 رصيد مشترك، مع تجربة 14 يوماً ودون خطة مجانية دائمة. وتدعم GitHub وGitLab وBitbucket وAzure DevOps.',
            'للحصول على اختبار لم يجرِه أي من البائعَين، تنشر Martian معيار [Code Review Bench](https://withmartian.com/post/code-review-bench-v0) مفتوح المصدر بعرضين: غير متصل ومباشر محدَّث. وقد استشهد كل من CodeRabbit وGreptile به لصالحه في تواريخ مختلفة، فاطّلع على الترتيب الحالي بنفسك.',
          ],
          columns: ['العامل', 'CodeRabbit', 'Greptile'],
          rows: [
            { 'العامل': 'معدل الاكتشاف (اختبار Greptile)', 'CodeRabbit': '44٪', 'Greptile': '82٪' },
            { 'العامل': 'الخطة المجانية', 'CodeRabbit': 'العامة مجانية؛ ملخصات للخاصة', 'Greptile': 'Starter: مطور واحد، 50 رصيداً شهرياً' },
            { 'العامل': 'سعر الدخول المدفوع', 'CodeRabbit': '$1 للمراجعة؛ $3 في Advanced', 'Greptile': '$1 للرصيد دون رسوم مقاعد' },
            { 'العامل': 'التجربة', 'CodeRabbit': '14 يوماً من Advanced دون بطاقة', 'Greptile': '14 يوماً (Pro)' },
            { 'العامل': 'منصات Git', 'CodeRabbit': 'GitHub، GitLab، Azure DevOps، Bitbucket', 'Greptile': 'GitHub، GitLab، Bitbucket، Cursor Origin' },
            { 'العامل': 'الاستضافة الذاتية', 'CodeRabbit': 'Enterprise (500+ مقعد)', 'Greptile': 'Enterprise' },
            { 'العامل': 'مزوِّد نموذج لغوي خاص بك', 'CodeRabbit': 'موثق (استضافة ذاتية)', 'Greptile': 'نعم (استضافة ذاتية)' },
          ],
          tableFormat: true,
        },

        alternatives: {
          id: 'greptile-alternatives',
          title: 'بدائل Greptile: CodeRabbit وQodo وCursor Bugbot وCopilot وGraphite',
          content: [
            'أقرب البدائل إلى Greptile هي CodeRabbit وQodo وCursor Bugbot ومراجعة الكود في GitHub Copilot وGraphite Agent. اختر حسب منصة Git ونموذج التسعير (مقاعد أو أرصدة أو استخدام) والنشر (سحابي أو مستضاف ذاتيًا)، لا حسب معيار واحد.',
          ],
          items: [
            '**CodeRabbit** — دفع لكل مراجعة ($1 في Essentials و$3 في Advanced)، مجاني للمستودعات العامة، واستضافة ذاتية في Enterprise. سجّل 44% في اختبار Greptile.',
            '**Qodo** — تبدأ Pro Team من $30 شهرياً بأرصدة مشتركة، مع تجربة 14 يوماً؛ تدعم GitHub وGitLab وBitbucket وAzure DevOps؛ وتضيف Enterprise النشر المحلي أو المعزول وGerrit ومفاتيح LLM الخاصة بك. لم يشملها اختبار Greptile.',
            '**Cursor Bugbot** — حسب الاستخدام، نحو $1.00–$1.50 للمراجعة في المتوسط؛ يدعم GitHub وGitLab وBitbucket وAzure DevOps Services، ومنها GitHub Enterprise Server وGitLab المستضاف ذاتياً وBitbucket Data Center. سجّل 58% في اختبار Greptile. انتقلت ملكية Cursor إلى SpaceX في أغسطس 2026، وأصبح اسم تطبيقها Grok Build.',
            '**مراجعة الكود في GitHub Copilot** — مضمَّنة في Copilot Pro وPro+ وMax وBusiness وEnterprise، وتُحتسب بأرصدة الذكاء الاصطناعي (نحو ⁨$0.25⁩ إلى ⁨$10⁩ للمراجعة حسب مستوى الجهد). اكتشفت 52٪ في اختبار Greptile.',
            '**Graphite Agent** — مراجع الذكاء الاصطناعي من Graphite؛ وتذكر خطة Team مراجعات غير محدودة بسعر $40 للمستخدم شهرياً (فوترة سنوية). وأعلنت Cursor استحواذها على Graphite في 19 ديسمبر 2025.',
          ],
        },

        snykSonar: {
          id: 'snyk-sonarqube',
          title: 'Snyk وSonarQube يفحصان الثغرات؛ ومراجعو الذكاء الاصطناعي يقرؤون طلب السحب',
          content: [
            'Snyk Code ماسح أمني وليس مراجع طلبات سحب عامًا: يرصد الثغرات مثل الحقن وبيانات الاعتماد المكتوبة في الكود داخل IDE وطلبات السحب وCI، بينما تعلّق CodeRabbit أو Greptile أو Qodo على المنطق وحالات الحافة والتصميم في الفروق. تشغّل معظم الفرق أداة من كل نوع.',
            'خطط Snyk Code ([snyk.io/plans](https://snyk.io/plans)): تشمل Free ‏100 فحص Snyk Code شهرياً؛ وتبدأ Team من $25 شهرياً للفرق حتى 10 مطورين (1,000 فحص شهرياً)، وتصفها أدلة تسعير من أطراف ثالثة بأنها تُحتسب لكل مطور مساهم، فتحقق من الإجمالي قبل الدفع؛ وتعمل Enterprise بالأرصدة. وتغطي الخطتان أيضاً فحص تبعيات المصادر المفتوحة والحاويات والبنية التحتية ككود. ولا تذكر صفحة الخطط ملخصات طلبات الدمج أو مراجعة الكود بالذكاء الاصطناعي.',
            'SonarQube في الأساس تحليل ثابت قائم على القواعد: يطبّق قواعد جودة وأمان ثابتة ويفرض بوابات الجودة، وهذا حتمي وقابل للتكرار. يضيف المراجع القائم على نموذج لغوي تعليقات سياقية لكن مخرجاته قد تتفاوت بين التشغيلات، لذا استخدم محرك القواعد بوابةً للدمج والمراجع بالذكاء الاصطناعي قارئًا إضافيًا.',
          ],
        },

        securityChecks: {
          id: 'security-checks',
          title: 'أمان طلبات الدمج: Greptile وCodeRabbit وQodo وSnyk',
          content: [
            'يضيف كل من Greptile وCodeRabbit مراجعة أمنية لطلبات الدمج لكن بطريقة مختلفة: تفعّلها Greptile افتراضياً، ويدرج CodeRabbit ميزة PR Security Review في Advanced وEnterprise. لم تختبر PromptQuorum أياً من الميزتين الأمنيتين، ولم نجد معياراً مستقلاً يقارن قدرتهما على اكتشاف الثغرات.',
            'تحقق من معالجة البيانات قبل ربط كود خاص. تذكر Greptile أنها قد تدرّب النماذج على بيانات عملاء السحابة بعد إزالة التعريف ما لم يعطّل المسؤول ذلك من Data & Privacy؛ راجع [صفحة الأمان](https://www.greptile.com/security). وللمقارنة العادلة، افتح في كل أداة طلبات الدمج القديمة نفسها التي غيّرت المصادقة أو الفوترة أو المحللات، وعُدّ الملاحظات التي سيعالجها مطوروك.',
          ],
          columns: ['الأداة', 'ما الذي تفحصه', 'طريقة المحاسبة'],
          rows: [
            { 'الأداة': '[Greptile](https://www.greptile.com/security-check)', 'ما الذي تفحصه': 'قواعد Opengrep وثغرات CVE ووكيل ذكاء اصطناعي', 'طريقة المحاسبة': 'لا سعر منفصل؛ تستهلك أرصدة المراجعة' },
            { 'الأداة': '[CodeRabbit](https://www.coderabbit.ai/pricing)', 'ما الذي تفحصه': 'الخطورة وقابلية الوصول ومنع الدمج', 'طريقة المحاسبة': 'Advanced ‏($3 للمراجعة)؛ Deep Scan إضافي' },
            { 'الأداة': '[Qodo](https://www.qodo.ai)', 'ما الذي تفحصه': 'وكلاء للأخطاء الحرجة وقواعد الفريق', 'طريقة المحاسبة': 'ضمن المراجعات القائمة على الأرصدة' },
            { 'الأداة': '[Snyk Code](https://snyk.io/plans/)', 'ما الذي تفحصه': 'الكود والتبعيات والحاويات وIaC', 'طريقة المحاسبة': 'طبقة مجانية؛ Team من $25 شهرياً' },
          ],
          tableFormat: true,
        },

        selfHosted: {
          id: 'self-hosted-byo',
          title: 'الاستضافة الذاتية والنشر داخل المؤسسة وخيار استخدام نموذجك اللغوي الخاص',
          content: [
            'الاستضافة الذاتية ميزة في خطط Enterprise لدى المزوِّدين الثلاثة الذين يوثقونها — CodeRabbit وGreptile وQodo — ولا يدرجها أي منهم في خطة بالاشتراك الذاتي. للكود الذي يجب ألا يغادر بنيتك التحتية، شغّل نموذجًا مفتوح الأوزان محليًا — راجع [أفضل النماذج اللغوية الكبيرة المحلية لمراجعة الكود](/ar/local-llms/best-local-llms-code-review).',
          ],
          items: [
            '**CodeRabbit** — Enterprise فقط؛ تذكر الوثائق أنه يُقدَّم للعملاء ذوي 500+ مقعد ويعمل كصورة حاوية (container image) مع GitHub Enterprise Server أو GitLab المستضاف ذاتيًا أو Azure DevOps أو Bitbucket Data Center. ويظل CodeRabbit المستضاف ذاتيًا يرسل تعليمات المراجعة والكود المصدري إلى مزوِّد النموذج اللغوي الذي تهيّئه، وتذكر الوثائق أنه يمكنك ربط مزوِّد النموذج اللغوي أو الحساب الخاص بك.',
            '**Greptile** — في Enterprise فقط ("self-host in your own infrastructure")، عبر Docker Compose أو Helm، وتضبط أنت مزود LLM. ومن المنصات المدعومة GitHub Enterprise وGitLab Self-Managed وBitbucket Data Center وGitea وPerforce.',
            '**Qodo** — تضيف Enterprise خدمة SaaS أحادية المستأجر، والنشر المحلي أو المعزول، ودعم Gerrit، ومفاتيح LLM الخاصة بك.',
            '**CodeRabbit CLI** — يراجع التغييرات المحلية غير المودَعة قبل وجود طلب سحب. ويصادق على خادم CodeRabbit الخلفي، ولا تذكر صفحة الوثائق التي راجعناها ما إذا كان الكود المحلَّل يبقى على جهازك، لذا فهو ليس بديلًا عن المراجعة المحلية الكاملة.',
            '**OpenQodex** — مفتوح المصدر بترخيص Apache 2.0 ومجاني التشغيل على جهازك أو في CI الخاص بك أو على خادمك؛ وليس له خادم أو حساب خاص به. تعمل الماسحات أولًا، ثم تراجع عملية منفصلة من Claude Code أو Codex بتسجيل دخولك أنت (أو نموذج بمفتاح API خاص بك) التغيير قبل الدفع؛ ويظل هذا المراجع يرسل التغيير إلى خدمة النماذج التابعة له. الجهة المطوّرة هي Qodex وليست Qodo، ويصف المشروع نفسه بأنه قبل 1.0. [مراجعتنا](/ar/power-local-llm/openqodex-review).',
          ],
        },

        signalToNoise: {
          id: 'signal-noise',
          title: 'لماذا نسبة الإشارة إلى الضوضاء مشكلة في مراجعة الكود بالذكاء الاصطناعي؟',
          content: [
            'قد تكتب أدوات مراجعة الكود بالذكاء الاصطناعي تعليقات أسلوبية كثيرة وتفوتها أخطاء حرجة (اكتشفت 44–82٪ في اختبار المزوِّد أعلاه)، مما يخلق مشكلة حجم تعليقات قد تتسبب في انهيار تبني المطورين.',
            'تذكر الأدلة الصناعية عمومًا أن مراجعي الذكاء الاصطناعي يُنتجون تعليقات كثيرة عن الأسلوب والتكرار وتغطية الاختبارات قياسًا بنتائج المنطق والأمان. لم نتمكن من التحقق من مجموعة بيانات عامة تحدد هذه النسبة، لذا قِسها بنفسك: نسبة تعليقات الذكاء الاصطناعي التي يتصرف المطورون بناءً عليها هي الرقم المهم. والأدوات التي يُتجاهل معظم تعليقاتها تُعلّم المهندسين تجاهل كل الملاحظات بما فيها النتائج الحرجة.',
            'من الأسباب المحتملة بيانات التدريب: ترى النماذج في قواعد الكود التي تتعلم منها تنوعًا في الأسلوب أكبر بكثير من أخطاء المنطق، فتُبرز ما هو متكرر لا ما يهم أكثر.',
            'وهندسة التعليمات التي تُرشد النموذج إلى إعطاء الأولوية للمنطق والأمان على الأسلوب هي الرافعة الرئيسية لتغيير هذا المزيج؛ اضبط التعليمة ثم أعد قياس معدل التصرف.',
            '**في جملة واحدة:** قد تولّد أدوات مراجعة الكود بالذكاء الاصطناعي تعليقات أسلوبية في معظمها — والتعليمات ذات النطاق المحدد ومعدل تصرف يُتتبَّع يُبقيان نتائج المنطق والأمان ظاهرة.',
          ],
          callouts: [
            { type: 'warning', label: 'تحذير', text: 'الفرق التي تنشر مراجعة الكود بالذكاء الاصطناعي دون تحديد نطاق التعليمات تخاطر بانهيار تبني المطورين. يبدأ المهندسون في تجاهل كل التعليقات — بما فيها النتائج الأمنية الحرجة — حين تكون معظم التعليقات ضوضاء. اضبط دائمًا أولويات مراجعة صريحة قبل النشر للفريق.' },
          ],
        },

        promptStructure: {
          id: 'prompts',
          title: 'كيفية كتابة تعليمات لمراجعة الكود بالذكاء الاصطناعي',
          content: [
            'التعليمات ذات النطاق المحدد والسياق الغني — التي تُحدِّد اللغة والإطار وأولويات المراجعة وتنسيق المخرجات — تُقلِّل النتائج الإيجابية الكاذبة وتُحسِّن جودة الإشارة؛ التعليمات الغامضة مثل "راجع هذا الكود" تُنتج مخرجات عامة مع ضوضاء كثيرة.',
            'هندسة التعليمات هي ممارسة هيكلة تعليمات الذكاء الاصطناعي لتقييد مخرجات النموذج وتوجيهها. لمراجعة الكود، من أهم المتغيرات النطاقُ الصريح: حين تخبر النموذج بالضبط ما فئات المشكلات التي تُعطيها أولوية، يُنتج تعليقات أسلوبية أقل ونتائج منطق وأمان أكثر.',
          ],
          image: '/images/code-review-workflow-ar.svg',
          imageCaption: 'سير عمل مراجعة الكود بالذكاء الاصطناعي: إضافة سياق الدالة وتحديد محور المراجعة ثم فرز النتائج.',
        },

        promptFramework: {
          id: 'framework',
          title: 'ما هو إطار التعليمات لمراجعة الكود؟',
          content: [
            'استخدم هذا الهيكل لأي طلب مراجعة كود بالذكاء الاصطناعي:',
            '**بعبارات بسيطة:** الإطار هو قالب من خمسة أجزاء (الدور، النطاق، السياق، تنسيق المخرجات، تعليمة الضوضاء) يحوِّل طلبات مراجعة الكود الغامضة إلى تعليمات منظَّمة تُنتج نتائج أكثر تركيزًا بتقييد صريح لما يجب أن يركز عليه الذكاء الاصطناعي.',
          ],
          items: [
            '**الدور** — "أنت مهندس برمجيات كبير متخصص في أمان [اللغة/الإطار]."',
            '**النطاق** — "راجع فقط لـ: (١) أخطاء المنطق، (٢) حالات حافة مفقودة، (٣) ثغرات الأمان، (٤) انحدار الأداء. لا تُعلِّق على الأسلوب أو الأسماء أو التنسيق."',
            '**السياق** — "اللغة: TypeScript. الإطار: Next.js 14. هذه النقطة الطرفية تتعامل مع بيانات المستخدم المصادَق — عامِل جميع المدخلات كغير موثوقة."',
            '**تنسيق المخرجات** — "لكل مشكلة: حدِّد الخطورة (حرجة / عالية / متوسطة)، اقتبس السطر المحدد، اشرح المخاطرة وقدِّم مقتطف كود مُصلَح."',
            '**تعليمة الضوضاء** — "إذا لم تجد شيئًا في فئة، اكتب \'لا شيء موجود\' — لا تُضف تعليقات حشو."',
          ],
          callouts: [
            { type: 'pro-tip', label: 'نصيحة احترافية', text: 'من أنفع الأسطر التي يمكنك إضافتها لأي تعليمة مراجعة كود بالذكاء الاصطناعي هو: "لا تُعلِّق على الأسلوب أو الأسماء أو التنسيق." هذا القيد الواحد يُقلِّل ضوضاء التعليقات ويوجّه النموذج نحو أخطاء المنطق ومشكلات الأمان — النتائج التي تمنع فعليًا حوادث الإنتاج.' },
          ],
        },

        badGoodPrompts: {
          title: 'ما الفرق بين تعليمة مراجعة كود سيئة وجيدة؟',
          content: ['**[تعليمة سيئة]**'],
          blockquote: 'راجع هذا الكود.',
        },

        goodPrompt: {
          title: 'كيف تبدو تعليمة مراجعة كود جيدة؟',
          content: ['**[تعليمة جيدة]**'],
          blockquote: 'أنت مهندس TypeScript كبير متخصص في الأمان. راجع مسار API لـ Next.js التالي لـ: (١) مخاطر تجاوز المصادقة، (٢) متجهات حقن SQL أو NoSQL، (٣) غياب التحقق من المدخلات، (٤) الوعود المرفوضة غير المعالَجة. لا تُعلِّق على الأسلوب أو أسماء المتغيرات. لكل مشكلة موجودة: حدِّد الخطورة (حرجة / عالية / متوسطة)، اقتبس السطر، اشرح سبب كونه قابلًا للاستغلال وقدِّم نسخة مُصلَحة. إذا لم تكن هناك مشكلات في فئة، اكتب \'لا شيء موجود\'.',
        },

        promptOutcome: {
          content: [
            'التعليمة المنظَّمة تُنتج تقرير أمان جاهزًا للفرز. على سبيل المثال، قد تُعيد التعليمة المفتوحة اثني عشر تعليقًا على أسماء المتغيرات ونتيجة أمنية واحدة مدفونة لا يقرأها المهندس.',
          ],
        },

        chainOfThought: {
          title: 'كيف تُحسِّن سلسلة التفكير مراجعة المنطق المعقد؟',
          content: [
            'صياغة سلسلة التفكير (CoT) — طلب النموذج تتبع تدفق البيانات عبر كل دالة قبل إنتاج النتائج — تكشف عن أخطاء المنطق التي تفوتها المراجعة أحادية الخطوة، لأن النموذج يجب أن ينمذج صراحةً مسار التنفيذ بدلًا من مطابقة الأنماط مقابل تواقيع أخطاء شائعة.',
            'استخدم هذا الامتداد لأي دالة ذات منطق شرطي معقد: "قبل تحديد الأخطاء: تتبع بيانات الإدخال عبر كل فرع من هذه الدالة خطوة بخطوة. حدِّد كل مسار قد تنتشر فيه قيمة null أو سلسلة فارغة أو نوع غير متوقع. ثم سرِّد كل مسار يصل إلى حالة غير معالَجة."',
          ],
        },

        security: {
          id: 'security',
          title: 'كيف تُجري مراجعة كود بالذكاء الاصطناعي مركَّزة على الأمان؟',
          content: [
            'أدوات SAST (الاختبار الثابت لأمان التطبيقات) المدعومة بالذكاء الاصطناعي والمُدرَّبة على مجموعات بيانات ثغرات حقيقية سجّلت 84–92 من 100 على الكود المولَّد بالذكاء الاصطناعي في مقارنة طرف ثالث لعام 2025 (لم تقِسها PromptQuorum).',
            'يطبّق التحليل الثابت القائم على القواعد أنماطًا ثابتة، بينما تستدل الأدوات المدعومة بالذكاء الاصطناعي أيضًا على كيفية تفاعل مسارات الكود. والنهجان متكاملان، ولهذا تشغّل فرق كثيرة محرك قواعد كبوابة دمج ومراجعًا أو ماسحًا بالذكاء الاصطناعي إلى جانبه.',
            'ثلاث أدوات مركَّزة على الأمان، سُجّلت درجاتها في مقارنة طرف ثالث لعام 2025 على كود مولَّد بالذكاء الاصطناعي (sanj.dev؛ لم تقِسها PromptQuorum):',
          ],
          columns: ['الأداة', 'الدرجة (طرف ثالث)', 'الإيجابيات الكاذبة (حسب المصدر)', 'الأفضل لـ'],
          rows: [
            { 'الأداة': '[Snyk Code + DeepCode AI](https://snyk.io)', 'الدرجة (طرف ثالث)': '92/100', 'الإيجابيات الكاذبة (حسب المصدر)': '8%', 'الأفضل لـ': 'الفرق ذات التسليم اليومي مع تكامل IDE' },
            { 'الأداة': '[Semgrep Enterprise](https://semgrep.dev)', 'الدرجة (طرف ثالث)': '87/100', 'الإيجابيات الكاذبة (حسب المصدر)': '12%', 'الأفضل لـ': 'السياسة كرمز؛ حزم قواعد YAML مخصصة' },
            { 'الأداة': '[GitHub Advanced Security (CodeQL)](https://codeql.github.com)', 'الدرجة (طرف ثالث)': '84/100', 'الإيجابيات الكاذبة (حسب المصدر)': '5%', 'الأفضل لـ': 'المنظمات التي تعتمد أولًا على GitHub؛ تغطية دلالية عميقة' },
          ],
          tableFormat: true,
          image: '/images/code-review-security-steps-ar.svg',
          imageCaption: 'أربع فئات أمنية لتعليمات مراجعة الكود بالذكاء الاصطناعي: الحقن والمصادقة والأسرار ومنطق الأعمال.',
        },

        securityDetails: {
          content: [
            'Snyk Code يكتشف حقن SQL والبرمجة النصية عبر المواقع (XSS) والقيم المشفَّرة الضعيفة للتشفير وبيانات الاعتماد المُشفَّرة في الكود في الوقت الحقيقي بينما يكتب المطورون الكود — قبل فتح طلب السحب. CodeQL يُجري تحليلًا دلاليًا باستخدام شجرة بنية مجردة (AST)، مما يجعله قادرًا على اكتشاف سلاسل ثغرات معقدة متعددة الخطوات تفوتها أدوات مطابقة الأنماط.',
          ],
        },

        bugTriaging: {
          id: 'bug-triaging',
          title: 'ما هو فرز الأخطاء بالذكاء الاصطناعي؟',
          content: [
            'يصنّف فرز الأخطاء المدعوم بالذكاء الاصطناعي الأخطاء حسب الخطورة ويتنبأ بالتأثير الإنتاجي ويوجّه المشكلات للمهندس الصحيح، مما يقلل الوقت الذي يقضيه المهندسون في نقاش الأولوية.',
            'فرز الأخطاء بالذكاء الاصطناعي هو الخطوة التالية للاكتشاف. في ورقة لـ Khaleefulla وSudeep وSavithri ([IJERT](https://www.ijert.org/automated-bug-categorization-and-task-assignment-system-using-artificial-intelligence-a-comprehensive-frame-work-for-enhanced-software-development-workflow-optimization))، يذكر المؤلفون أكثر من 85٪ دقة في تصنيف الأخطاء و82٪ دقة في التنبؤ بالأولوية وتقليلًا بنسبة 65٪ في متوسط وقت الفرز لنظامهم. هذه نتائج المؤلفين أنفسهم، ولم تقِسها PromptQuorum.',
            'يأتي الكسب أساسًا من تصنيف وتوجيه أسرع لا من إصلاح أسرع. وتختلف اصطلاحات الخطورة بين المشاريع، فقد لا تنطبق الدقة المذكورة لنظام ما على نظامك؛ فجرّب على قائمة الأخطاء المتراكمة لديك قبل الاعتماد عليها.',
          ],
          callouts: [
            { type: 'info', label: 'هل تعلم؟', text: 'وفورات الوقت في فرز الأخطاء بالذكاء الاصطناعي ليست في الإصلاح الأسرع — بل في التصنيف والتوجيه الأسرع. يقضي المهندسون وقتًا أقل في نقاش الأولوية ووقتًا أكثر في حل المشكلات المهمة.' },
          ],
        },

        contextWindow: {
          id: 'context',
          title: 'لماذا يُحدِّد حجم نافذة السياق تغطية قاعدة الكود؟',
          content: [
            'تُحدِّد نافذة سياق النموذج مقدار كودك الذي يستطيع تحليله في وقت واحد — الفرق بين مراجعة ملف واحد وفرق طلب سحب كامل ومستودع كامل يُحدِّد ما هو قابل للاكتشاف من الأخطاء.',
            'تقدم النماذج السحابية الحدودية اليوم نوافذ سياق تقارب مليون رمز، وتصل نماذج مفتوحة الأوزان مثل Llama 4 Scout إلى 10 ملايين رمز محليًا دون أن يغادر أي كود بنيتك التحتية. أرقام أسطر الكود تقديرات عند نحو 10–13 رمزًا للسطر؛ راجع وثائق كل مزوِّد لمعرفة حده الحالي.',
          ],
          columns: ['فئة النموذج', 'نافذة السياق', 'أسطر الكود (تقدير)', 'حالة الاستخدام'],
          rows: [
            { 'فئة النموذج': 'النماذج السحابية الحدودية', 'نافذة السياق': 'نحو مليون رمز', 'أسطر الكود (تقدير)': '~75,000–100,000 سطر', 'حالة الاستخدام': 'مراجعة طلب سحب المشروع الكامل' },
            { 'فئة النموذج': 'Llama 4 Scout (محلي، Meta)', 'نافذة السياق': '10 ملايين رمز', 'أسطر الكود (تقدير)': '~750,000–1,000,000 سطر', 'حالة الاستخدام': 'أكبر سياق، خاص تمامًا' },
          ],
          tableFormat: true,
        },

        globalContext: {
          id: 'regional',
          title: 'كيف تؤثر اللوائح الإقليمية على مراجعة الكود بالذكاء الاصطناعي؟',
          content: [
            'قد تحتاج الشركات الأوروبية التي ترسل الكود المصدري إلى واجهات API خارجية للذكاء الاصطناعي إلى إجراء تقييم أثر حماية البيانات (DPIA) بموجب المادة 35 من GDPR قبل النشر، خصوصًا حين يتضمن الكود أو البيانات التي يمسّها معالجة بيانات شخصية. قد ينطبق GDPR وقانون الذكاء الاصطناعي الأوروبي في وقت واحد على مراجعة الكود المدعومة بالذكاء الاصطناعي حين تُعالَج بيانات شخصية، لذا أشرك مسؤول حماية البيانات لديك قبل الإطلاق. هذه معلومات عامة وليست استشارة قانونية؛ تأكد من المتطلبات مع مسؤول حماية البيانات لديك أو مستشارك القانوني.',
            'لفرق الاتحاد الأوروبي، يقدم CodeRabbit نشرًا مستضافًا ذاتيًا في خطة Enterprise (500+ مقعد وفق وثائقه)، مع أن الوكيل المستضاف ذاتيًا يظل يرسل التعليمات والكود إلى مزوِّد النموذج اللغوي الذي تهيّئه. ويمكن تشغيل النماذج مفتوحة الأوزان، ومنها نماذج Mistral AI (فرنسا)، محليًا عبر Ollama للفرق التي يجب أن تُبقي الكود خارج سحابات الأطراف الثالثة.',
            'يمكن للفرق في الصين استخدام نماذج مفتوحة الأوزان مثل Qwen3 (Alibaba) وDeepSeek منشورة محلياً لمراجعة الكود؛ وكلاهما يدعم التعليقات والتوثيق بالصينية، وهو مهم لقواعد الكود متعددة اللغات. ويمكن للفرق في اليابان الملتزمة بإرشادات METI لحوكمة البيانات تشغيل مسارات مراجعة محلية عبر Ollama باستخدام Llama 4 Scout أو Llama 3.3 — حجم تنزيل Llama 4 Scout هناك 67 GB ويحتاج ذاكرة تناسبه — كي لا يصل الكود إلى واجهات خارجية.',
          ],
        },

        relatedReading: {
          title: 'قراءة ذات صلة',
          items: [
            '[اكتب كودًا أفضل بالذكاء الاصطناعي](/ar/prompt-engineering/write-better-code-with-ai) — كيفية هيكلة التعليمات لتوليد الكود الذي ينتج مخرجات قابلة للمراجعة',
            '[ما هي هندسة التعليمات؟](/ar/prompt-engineering/what-is-prompt-engineering) — تقنيات أساسية لكتابة تعليمات ذكاء اصطناعي منظَّمة',
            '[قيود الذكاء الاصطناعي — ما لا تستطيع النماذج اللغوية الكبيرة فعله](/ar/prompt-engineering/ai-limitations-what-llms-cant-do) — السبب المعماري وراء إنتاج مراجعة الكود بالذكاء الاصطناعي نتائج إيجابية كاذبة وتفويتها أخطاء تعتمد على السياق',
            '[صياغة سلسلة التفكير](/ar/prompt-engineering/chain-of-thought-prompting) — تقنية الاستدلال المستخدمة لتتبع مسارات التنفيذ في اكتشاف أخطاء المنطق المعقدة',
            '[حقن التعليمات والأمان](/ar/prompt-engineering/prompt-injection-and-security) — ثغرات أمنية في سير عمل التطوير المدعوم بالذكاء الاصطناعي، بما في ذلك التلاعب بمراجعة الكود',
            '[RAG موضَّح](/ar/prompt-engineering/rag-explained) — كيف تستخدم أدوات فهرسة قاعدة الكود الكاملة مثل Greptile الاسترجاع لتوسيع السياق خارج حدود النموذج',
            '[أفضل النماذج اللغوية الكبيرة المحلية لمراجعة الكود](/ar/local-llms/best-local-llms-code-review) — بدائل النماذج المحلية لمراجعة الكود الخاصة',
            '[أفضل النماذج اللغوية الكبيرة المحلية للبرمجة](/ar/local-llms/best-local-llms-for-coding) — Kimi K2.6 وQwen 3.6 وDevstral مُصنَّفة لمهام البرمجة',
            '[الصياغة المقيَّدة](/ar/prompt-engineering/constrained-prompting) — التقنية وراء تعليمة "لا تُعلِّق على الأسلوب"',
          ],
        },
        howToStart: {
          id: 'how-to',
          title: 'كيفية استخدام الذكاء الاصطناعي لمراجعة الكود',
          numberedItems: [
            '**أبلغ الذكاء الاصطناعي بمعمارية قاعدة الكود واصطلاحات التسمية والقيود قبل طلبه مراجعة الكود.** قدِّم وثيقة سياق موجزة: "هذا تطبيق Next.js. نستخدم TypeScript في الوضع الصارم، بلا أنواع `any`، يجب أن تحتوي جميع المكونات على JSDoc، يجب أن تحتوي جميع نقاط نهاية API على تحديد للمعدل." بدون ذلك، يقدم الذكاء الاصطناعي تعليقات عامة تفوِّت المشكلات الخاصة بالمشروع.',
            '**اطلب من الذكاء الاصطناعي التحقق من فئات محددة من الأخطاء: الأمان والأداء والمنطق والاتساق.** بدلًا من "راجع هذا الكود"، اطلب: "راجع لثغرات الأمان (المدخلات والمصادقة وكشف البيانات)، ثم تحقق مما إذا كان هذا النمط يتوافق مع معالجة الأخطاء الراسخة لدينا." الأسئلة المحددة تُنتج ملاحظات أكثر تركيزًا وإفادة.',
            '**استخدم صياغة سلسلة التفكير (CoT): اطلب من النموذج تتبع التنفيذ قبل إنتاج الملاحظات.** للدوال المعقدة، اطلب "تتبع التنفيذ للمدخل X، ثم حدِّد أي أخطاء منطق." هذا يجعل استدلال الذكاء الاصطناعي شفافًا ويكتشف الأخطاء الدقيقة التي قد يفوتها البشر.',
            '**استخدم مراجعة الكود متعددة النماذج للتغييرات عالية المخاطر (المصادقة والمدفوعات والبنية التحتية).** شغِّل الكود ذاته عبر ثلاثة نماذج من مزوِّدين مختلفين. حين تُشير النماذج الثلاثة إلى المشكلة ذاتها، فهذه إشارة قوية. وحين يكتشف نموذج واحد فقط شيئًا، حقِّق بعناية.',
            '**عامِل الذكاء الاصطناعي كمرشِّح للمرور الأول، لا حكمًا نهائيًا.** الذكاء الاصطناعي ممتاز في اكتشاف الأخطاء الواضحة (المرتجعات المفقودة وعدم تطابق الأنواع وأنماط حقن SQL) لكنه قد يفوِّت المشكلات الخاصة بالسياق (تداعيات الأداء ومشكلات التوسع واصطلاحات الفريق). دائمًا اضمن مراجعة بشرية للملاحظات القائمة على الذكاء الاصطناعي.',
          ],
        },

        commonMistakes: {
          id: 'common-mistakes',
          title: 'الأخطاء الشائعة في مراجعة الكود بالذكاء الاصطناعي',
          mistakes: [
            {
              mistake: 'نشر مراجعة الذكاء الاصطناعي بالإعدادات الافتراضية دون تخصيص التعليمات.',
              problem: 'قد تنتج مراجعة الذكاء الاصطناعي الافتراضية تعليقات أسلوبية في معظمها. يبدأ المطورون في تجاهل كل التعليقات. وتُدفن النتائج الأمنية الحرجة.',
              fix: 'استخدم إطار التعليمات من 5 أجزاء. استبعد الأسلوب/الأسماء صراحةً. حدِّد النطاق بالمنطق والأمان والأداء.',
            },
            {
              mistake: 'استخدام مراجعة الكود بالذكاء الاصطناعي كطبقة مراجعة وحيدة.',
              problem: 'اكتشف المراجعون بالذكاء الاصطناعي 44–82٪ من الأخطاء المزروعة في معيار Greptile لشهر يوليو 2025 — وليس 100٪. المشكلات الخاصة بالسياق (تداعيات التوسع واصطلاحات الفريق وأخطاء منطق الأعمال) تتطلب حكمًا بشريًا.',
              fix: 'الذكاء الاصطناعي هو مرشِّح المرور الأول. يركز المراجعون البشريون على المعمارية ومنطق الأعمال والأخطاء التي يفوتها الذكاء الاصطناعي.',
            },
            {
              mistake: 'مراجعة فروق طلب السحب فقط دون سياق قاعدة الكود.',
              problem: 'الأخطاء الناجمة عن تفاعلات بين الملفات غير مرئية للأدوات التي ترى الأسطر المُغيَّرة فقط. تغيير دالة يكسر مُستدعيًا في ملف آخر لن يُكتَشف.',
              fix: 'راجع وثائق كل مزوِّد لمعرفة مقدار سياق المستودع الذي يستخدمه. فضّل الأدوات التي تفهرس المستودع كاملًا للتغييرات عالية المخاطر، واحتفظ بالمراجعة المرتكزة على الفروق لطلبات السحب منخفضة المخاطر.',
            },
            {
              mistake: 'عدم قياس معدل تصرف المطورين في تعليقات الذكاء الاصطناعي.',
              problem: 'بدون تتبع نسبة تعليقات الذكاء الاصطناعي التي يتصرف بها المطورون، لا يمكنك معرفة ما إذا كانت الأداة تُنتج قيمة أو ضوضاء. الفرق تفترض أن مراجعة الذكاء الاصطناعي تعمل في حين قد انهارت بالفعل.',
              fix: 'تتبع معدل التصرف شهريًا. إذا كان أقل من 40٪، ضيِّق نطاق التعليمة. إذا كان أقل من 20٪، الأداة تُنتج ضوضاء بحتة — أعد التكوين أو الاستبدال.',
            },
          ],
        },

        faq: {
          id: 'faq',
          title: 'أسئلة شائعة حول مراجعة الكود بالذكاء الاصطناعي',
          faqs: [
            {
              q: 'ما هي أدق أداة لمراجعة الكود بالذكاء الاصطناعي في 2026؟',
              a: 'لا توجد أداة هي الأدق في كل اختبار. في معيار أجرته Greptile في يوليو 2025 على 50 خطأً من خمسة مستودعات مفتوحة المصدر، اكتشفت Greptile ‏82٪، وCursor Bugbot ‏58٪، وGitHub Copilot ‏52٪، وCodeRabbit ‏44٪ (بالإعدادات الافتراضية والخطط المستضافة). ولأن Greptile تبيع إحدى الأدوات المختبَرة وقد تختلف النتائج المستقلة، استخدم الأرقام نقطة انطلاق وأجرِ تجربة لمدة أسبوعين على طلبات السحب الخاصة بك. أما لفحص الأمان فإن Snyk Code فئة منفصلة: ماسح يكمّل مراجع طلبات السحب.',
            },
            {
              q: 'CodeRabbit مقابل Greptile: أيهما أختار، وهل يستحق CodeRabbit الاستخدام؟',
              a: 'اختر Greptile إذا كان معدل اكتشاف الأخطاء المزروعة هو الأهم: سجّل 82% مقابل 44% لـCodeRabbit في اختبار Greptile نفسها في يوليو 2025، وتحاسب Pro بأرصدة مدفوعة مسبقاً بـ$1 دون رسوم مقاعد. واختر CodeRabbit إذا أردت مراجعة مجانية للمستودعات العامة، أو سعراً ثابتاً للمراجعة ($1 في Essentials و$3 في Advanced)، أو PR Security Review في Advanced. كلاهما يقدم 14 يوماً تجريبياً ويقصر الاستضافة الذاتية على Enterprise. وجدوى CodeRabbit تعتمد على عدد طلبات الدمج وحجمها، فقدّر الفاتورة من سجلك.',
            },
            {
              q: 'هل CodeRabbit وGreptile مجانيان؟',
              a: 'جزئياً. يراجع CodeRabbit المستودعات العامة مجاناً، وتمنح خطة Free المستودعات الخاصة ملخصات طلبات الدمج ومراجعات في بيئة التطوير وسطر الأوامر؛ وتكلف المراجعة الكاملة لطلب خاص $1 (Essentials) أو $3 (Advanced) مع تجربة 14 يوماً. خطة Greptile Starter مجانية لمطور نشط واحد مع 50 رصيداً شهرياً؛ ورصيد Pro بـ$1، ويمكن لمشاريع المصدر المفتوح غير التجارية المؤهلة طلب استخدام مجاني.',
            },
            {
              q: 'هل تدعم Greptile منصة Bitbucket؟',
              a: 'نعم. تفيد مواد Greptile بأنها تعمل مع GitHub وGitLab وBitbucket وCursor Origin، وتذكر صفحة أسعارها Bitbucket Data Center ضمن نشر Enterprise المستضاف ذاتياً. كما يعلن CodeRabbit وQodo وCursor Bugbot دعم Bitbucket.',
            },
            {
              q: 'ما أفضل بدائل Greptile؟',
              a: 'أقرب البدائل: CodeRabbit وQodo وCursor Bugbot ومراجعة الكود في GitHub Copilot وGraphite Agent (أعلنت Cursor استحواذها على Graphite في 19 ديسمبر 2025). في اختبار Greptile في يوليو 2025 اكتشف Bugbot ‏58% وCopilot ‏52% وCodeRabbit ‏44%، ولم يُختبر Qodo. اختر حسب منصة Git ونموذج السعر (لكل مراجعة أو أرصدة أو استخدام) وطريقة النشر (الاستضافة الذاتية ميزة Enterprise لدى CodeRabbit وGreptile وQodo).',
            },
            {
              q: 'ما أدوات مراجعة الكود بالذكاء الاصطناعي التي توفر الاستضافة الذاتية أو النشر داخل المؤسسة (on-prem)، وهل يمكنني استخدام مفتاح LLM الخاص بي؟',
              a: 'توثّق الاستضافة الذاتية كل من CodeRabbit (خطة Enterprise؛ تذكر وثائقه أنه يُقدَّم للعملاء ذوي 500+ مقعد ويدعم GitHub Enterprise Server وGitLab المستضاف ذاتيًا وAzure DevOps وBitbucket Data Center) وGreptile (Enterprise) وQodo (Enterprise: SaaS أحادي المستأجر، وداخل المؤسسة، ومعزول عن الشبكة). ويظل CodeRabbit المستضاف ذاتيًا يرسل التعليمات والكود المصدري إلى مزوِّد النموذج اللغوي الذي تهيّئه، وتذكر وثائقه أنه يمكنك ربط مزوِّد النموذج اللغوي أو الحساب الخاص بك. ويراجع CodeRabbit CLI التغييرات المحلية قبل طلب السحب لكنه يصادق على خادم CodeRabbit الخلفي. وللكود الذي يجب ألا يغادر بنيتك التحتية، شغّل نموذجًا مفتوح الأوزان محليًا.',
            },
            {
              q: 'هل Snyk أداة لمراجعة الكود بالذكاء الاصطناعي؟',
              a: 'Snyk Code ماسح أمني مدعوم بالذكاء الاصطناعي يفحص الكود في بيئة التطوير وطلبات الدمج وCI. تذكر صفحة خطط Snyk الفحص الفوري والتكامل مع أنظمة إدارة الكود، لا ملخصات طلبات الدمج ولا المراجعة العامة للكود. تشمل Free ‏100 فحص شهرياً، وتبدأ Team من $25 شهرياً حتى 10 مطورين، وتعمل Enterprise بالأرصدة. اقرنه بمراجع طلبات دمج مثل CodeRabbit أو Greptile؛ وSonarQube كذلك تحليل ساكن قائم على القواعد أساساً لا مراجع LLM.',
            },
            {
              q: 'بكم تُقلِّل مراجعة الكود بالذكاء الاصطناعي من وقت المراجعة؟',
              a: 'لم نجد رقماً مستقلاً يصلح لكل الفرق. تستشهد صفحات البائعين بعملاء منفردين، مثل مسؤول هندسي في Rippling يقول إن Cursor Bugbot يساعد على استعادة 40% من وقت مراجعة الكود. وفي ورقة Khaleefulla وزملائه (IJERT) يذكر المؤلفون انخفاض متوسط وقت الفرز 65% في نظامهم. قِس وقت المراجعة لديك ونسبة التعليقات التي تُعالَج قبل التجربة وبعدها.',
            },
            {
              q: 'كيف تقارن مراجعة الكود بالذكاء الاصطناعي بالتحليل الثابت التقليدي (SAST)؟',
              a: 'يطبّق SAST القائم على القواعد بصمات ثغرات ثابتة: نتائجه قابلة للتكرار، لكنه قد يغفل تفاعل مسارات التنفيذ. تضيف أدوات الذكاء الاصطناعي استدلالاً سياقياً، غير أن مخرجاتها قد تتغير بين تشغيل وآخر. قيّم sanj.dev أدوات Snyk Code وSemgrep Enterprise وCodeQL بين 84 و92 من 100 على كود مولّد بالذكاء الاصطناعي (ليس من قياس PromptQuorum). والنهجان متكاملان.',
            },
            {
              q: 'هل مراجعة الكود بالذكاء الاصطناعي متوافقة مع GDPR للفرق الأوروبية؟',
              a: 'ليس تلقائيًا. قد يتطلب إرسال الكود المصدري الذي يمسّ معالجة بيانات شخصية إلى واجهات API خارجية للذكاء الاصطناعي إجراء تقييم أثر حماية البيانات (DPIA) بموجب المادة 35 من GDPR؛ استشر مسؤول حماية البيانات لديك. وقد ينطبق GDPR وقانون الذكاء الاصطناعي الأوروبي في وقت واحد. وللمتطلبات الصارمة، استخدم الاستضافة الذاتية (CodeRabbit Enterprise، المقدَّم للعملاء ذوي 500+ مقعد، ويظل يرسل الكود إلى مزوِّد النموذج اللغوي الذي تهيّئه) أو شغّل نماذج مفتوحة الأوزان محليًا عبر Ollama بحيث لا يغادر أي كود بنيتك التحتية.',
            },
            {
              q: 'هل تُحسِّن صياغة سلسلة التفكير جودة مراجعة الكود بالذكاء الاصطناعي؟',
              a: 'نعم — للمنطق المعقد ذي الفروع الشرطية المتعددة، تطلب صياغة سلسلة التفكير (CoT) من النموذج تتبع تدفق البيانات عبر كل مسار تنفيذ قبل توليد النتائج. هذا يكشف أخطاء المنطق التي تفوتها مطابقة الأنماط، لأن النموذج يجب أن ينمذج صراحةً كل مسار قد تسلكه قيمة null أو نوع إدخال غير متوقع عبر الدالة — بدلًا من مطابقة الكود مع قوالب الأخطاء الشائعة. وتكون CoT أكثر قيمة للدوال الحساسة أمنيًا ولإدارة الحالة المعقدة؛ وهي تضيف زمن استجابة وغير ضرورية للدوال المساعدة البسيطة.',
            },
            {
              q: 'ما حصة تعليقات مراجعة الكود بالذكاء الاصطناعي المفيدة فعليًا؟',
              a: 'لم نتمكن من تأكيد رقم عام موثَّق، وتختلف الحصة باختلاف الأداة والتعليمة وقاعدة الكود، لذا قِسها: احسب نسبة تعليقات الذكاء الاصطناعي التي يتصرف المطورون بناءً عليها على مدى شهر. إذا كان معظم التعليقات يُتجاهل، فضيّق النطاق — استثنِ تعليقات الأسلوب صراحةً واطلب نتائج المنطق والأمان والأداء فقط — ثم أعد القياس.',
            },
            {
              q: 'ما نموذج الذكاء الاصطناعي الأفضل لمراجعة الكود؟',
              a: 'لا يوجد نموذج أفضل وحيد. مرّر التغيير عالي المخاطر نفسه عبر نموذجين أو ثلاثة من مزوِّدين مختلفين، وعامِل المشكلات التي يرصدها أكثر من نموذج على أنها عالية الثقة. تختلف النماذج في نافذة السياق (تقدم النماذج السحابية الحدودية نحو مليون رمز، أي ما يقارب 75,000–100,000 سطر كود؛ ويدعم Llama 4 Scout ‏10 ملايين رمز محليًا)، وفي مدى التزامها بتعليمة النطاق، وفي تكلفة المراجعة الواحدة. اختبر النماذج المرشحة على طلبات السحب السابقة الخاصة بك التي تحتوي أخطاء معروفة قبل اعتماد أحدها.',
            },
            {
              q: 'كيف أُقلِّل النتائج الإيجابية الكاذبة في مراجعة الكود بالذكاء الاصطناعي؟',
              a: 'ثلاث تقنيات: (١) تحديد نطاق التعليمة صراحةً — "راجع فقط لأخطاء المنطق وثغرات الأمان وانحدار الأداء؛ لا تُعلِّق على الأسلوب أو الأسماء"؛ (٢) إضافة تعليمة ضوضاء — "إذا لم تجد شيئًا في فئة، اكتب لا شيء موجود، لا تُضف تعليقات حشو"؛ (٣) استخدام سلسلة التفكير للدوال المعقدة — اطلب من النموذج تتبع مسارات التنفيذ قبل إنتاج النتائج. تتبع نسبة التعليقات التي يتصرف المطورون بناءً عليها وضيِّق النطاق إذا انخفضت عن 40٪.',
            },
            {
              q: 'كيف أدمج مراجعة الكود بالذكاء الاصطناعي في خط CI/CD لدينا؟',
              a: 'تُثبَّت معظم الأدوات كتطبيق أو بوت على GitHub أو GitLab يراجع كل طلب سحب تلقائيًا؛ ويختلف دعم المنصات، لذا راجع جدول المقارنة أعلاه. شغّل مراجعة الذكاء الاصطناعي بالتوازي مع الفحوصات الأخرى (التدقيق واختبارات الوحدة) وامنع الدمج فقط للنتائج الأمنية الحرجة، واترك النتائج الأخرى تعليقات استشارية تُترك لتقدير المطور.',
            },
            {
              q: 'هل تستطيع مراجعة الكود بالذكاء الاصطناعي اكتشاف ثغرات الأمان بشكل أفضل من أدوات SAST المتخصصة؟',
              a: 'قيّمت مقارنات أطراف ثالثة مثل sanj.dev أدوات الأمان Snyk Code وSemgrep Enterprise وCodeQL بين 84 و92 من 100 على كود مولّد بالذكاء الاصطناعي (ليس من قياس PromptQuorum)، ويبقى التحليل الساكن القائم على القواعد بوابة دمج سريعة مفيدة. يضيف مراجع الذكاء الاصطناعي سياقاً لكن مخرجاته قد تختلف. استخدم SAST وفحص أسلوب خفيفين للسرعة، وأضف المراجعة بالذكاء الاصطناعي للتغييرات عالية الخطورة (المصادقة والمدفوعات والبنية التحتية).',
            },
            {
              q: 'هل يمكنني تشغيل مراجعة الكود بالذكاء الاصطناعي محليًا لكود خاص تمامًا؟',
              a: 'نعم. يمكن تشغيل Devstral Small 2 ‏(24B من Mistral AI، تنزيل 15 GB في Ollama) وLlama 4 Scout (تنزيل 67 GB وسياق 10M) على عتادك عبر Ollama. يجري الاستدلال محلياً فلا يُرسل الكود إلى مراجع سحابي، وقد يلغي ذلك خطوة المعالجة لدى طرف ثالث التي كان تقييم الأثر سيشملها، لكن تحقق مع فريق الأمان من سلوك تنزيل النماذج وتحديثها. قد تفوّت النماذج المحلية الصغيرة مشكلات تكشفها النماذج السحابية الأكبر، فجرّبها على طلبات دمج قديمة.',
            },
            {
              q: 'ما هي أفضل أداة لمراجعة الكود بالذكاء الاصطناعي للفرق الصغيرة (أقل من 10 مطورين)؟',
              a: 'مراجعة الكود في GitHub Copilot خيار سهل إذا كان فريقك يدفع أصلاً لخطة Copilot تتضمنها، وتُحتسب بأرصدة الذكاء الاصطناعي. يراجع CodeRabbit المستودعات العامة مجاناً، وGreptile Starter مجاني لمطور نشط واحد، ويشمل Snyk Code Free ‏100 فحص شهرياً، ولدى Qodo تجربة 14 يوماً دون خطة مجانية دائمة. ويمكن لأداة Promptfoo المجانية مفتوحة المصدر أتمتة فحوص المراجعة في CI/CD. مع الدفع لكل مراجعة، راقب عدد طلبات الدمج قبل تحديد الميزانية.',
            },
            {
              q: 'CodeRabbit أم Snyk: أيهما أحتاج؟',
              a: 'يعالجان مشكلتين مختلفتين. CodeRabbit مراجع لطلبات الدمج يعلّق على المنطق والتصميم، وعلى ملاحظات الأمان في Advanced؛ وSnyk Code ماسح أمني يكمله فحص Snyk للتبعيات والحاويات والبنية التحتية ككود. إن اقتصرت على واحد فاختر Snyk لتغطية فحص الثغرات، وCodeRabbit لملاحظات أسرع على كل طلب دمج. وكثير من الفرق تستخدم الاثنين.',
            },
            {
              q: 'هل تنشر مراجعة الأمان في Greptile ملاحظاتها على طلبات الدمج، وكم تكلف؟',
              a: 'نعم. تقول Greptile إن مراجعتها الأمنية تجمع فحص قواعد Opengrep والتحقق من ثغرات CVE في التبعيات ووكيل ذكاء اصطناعي على كل طلب دمج، وإنها مفعّلة لجميع المستخدمين. لا تذكر صفحة الأسعار سعراً منفصلاً: تستهلك المراجعات أرصدة بـ$1. أما CodeRabbit فيدرج PR Security Review في Advanced بـ$3 للمراجعة.',
            },
            {
              q: 'SonarQube أم Greptile: أيهما يناسب المستودعات الخاصة؟',
              a: 'يطبق SonarQube قواعد ثابتة للجودة والأمان ويمكنه منع الدمج ببوابة جودة؛ ويكتب Greptile تعليقات مراجعة مستندة إلى مستودعك. مع الكود الخاص تحقق من مكان تنفيذ التحليل: لا تتيح Greptile الاستضافة الذاتية إلا في Enterprise. وكثير من الفرق تستخدم محرك القواعد بوابةً للدمج ومراجع الذكاء الاصطناعي قارئاً ثانياً.',
            },
            {
              q: 'هل يستحق Greptile ثمنه، وما مقدار الضجيج في تعليقاته؟',
              a: 'لم تختبر PromptQuorum أداة Greptile. معدلها المنشور 82% يحتسب فقط اكتشاف الخطأ المزروع ويتجاهل الإيجابيات الكاذبة وتعليقات الأسلوب، فلا يدل على مقدار الضجيج. استخدم تجربة Pro لمدة 14 يوماً على طلبات دمج حديثة، وتتبّع نسبة التعليقات المعالَجة والأرصدة المستهلكة لكل مراجعة.',
            },
            {
              q: 'ما الأمر الجيد لمراجعة الكود بالذكاء الاصطناعي؟',
              a: 'حدد الدور والنطاق والسياق وصيغة المخرجات وقاعدة لمنع الضجيج. مثال: "أنت مهندس TypeScript خبير. راجع أخطاء المنطق والحالات الحدية المفقودة والثغرات الأمنية فقط دون الأسلوب. لكل مشكلة اذكر الخطورة والسطر والخطر والإصلاح. إذا لم توجد مشكلات في فئة فاكتب لا يوجد."',
            },
          ],
        },

        sources: {
          id: 'sources',
          title: 'المصادر والقراءات الإضافية',
          items: [
            '[Greptile, 2025. "AI code review bug catch benchmark"](https://www.greptile.com/benchmarks) — تقييم أجراه المزوِّد لخمس أدوات على 50 خطأً مزروعًا من خمسة مستودعات مفتوحة المصدر (يوليو 2025)؛ مصدر معدلات الاكتشاف 82٪ / 58٪ / 52٪ / 44٪',
            '[أسعار CodeRabbit](https://www.coderabbit.ai/pricing) و[حدود الخطط](https://docs.coderabbit.ai/management/plans) — سعر المراجعة وخطة Free ودعم المصدر المفتوح',
            '[وثائق CodeRabbit للاستضافة الذاتية](https://docs.coderabbit.ai/self-hosted/github) — الاستضافة الذاتية في Enterprise والمنصات المدعومة وعرض 500+ مقعد وخيار مزوِّد نموذج لغوي خاص',
            '[وثائق CodeRabbit CLI](https://docs.coderabbit.ai/cli) — مراجعة محلية للتغييرات غير المودَعة',
            '[ملف README لـ OpenQodex](https://github.com/openqodex/openqodex) و[صفحة الخصوصية](https://github.com/openqodex/openqodex/blob/main/docs/privacy.md) — مراجعة مجانية مفتوحة المصدر قبل الدفع، وتدفق بيانات المراجع، والقياس عن بُعد',
            '[أسعار Greptile](https://www.greptile.com/pricing) — Starter وأرصدة Pro ومستويات المراجعة والاستضافة الذاتية',
            '[تسعير Qodo](https://www.qodo.ai/pricing/) — خطتا Pro Team وEnterprise والتجربة وخيارات النشر داخل المؤسسة',
            '[خطط Snyk](https://snyk.io/plans/) — حدود Snyk Code في خطط Free وTeam وEnterprise',
            '[توثيق Cursor Bugbot](https://cursor.com/docs/bugbot) — منصات Git المدعومة والفوترة',
            '[وثائق GitHub: مراجعة الكود في Copilot](https://docs.github.com/en/copilot/concepts/agents/code-review) — الخطط التي تشمل مراجعة الكود والفوترة بأرصدة الذكاء الاصطناعي',
            '[Graphite, 2025. "Effective prompt engineering for AI code reviews"](https://graphite.com/guides/effective-prompt-engineering-ai-code-reviews) — دليل تقني للتعليمات ذات النطاق المحدد لتقليل النتائج الإيجابية الكاذبة وتحسين الإشارة',
            '[Sanjay, 2025. "Best AI Code Security Tools 2025: Snyk vs Semgrep vs CodeQL"](https://sanj.dev/post/ai-code-security-tools-comparison) — معيار من طرف ثالث لثلاث أدوات SAST على كود مولَّد بالذكاء الاصطناعي (مصدر الدرجات 92 / 87 / 84)',
            '[Khaleefulla وSudeep وSavithri. "Automated Bug Categorization and Task Assignment System Using Artificial Intelligence" (IJERT)](https://www.ijert.org/automated-bug-categorization-and-task-assignment-system-using-artificial-intelligence-a-comprehensive-frame-work-for-enhanced-software-development-workflow-optimization) — نتائج المؤلفين أنفسهم: أكثر من 85٪ دقة تصنيف و82٪ دقة أولوية وتقليل وقت الفرز بنسبة 65٪',
            '[DigitalApplied، "AI Code Review Automation: Complete Guide"](https://www.digitalapplied.com/blog/ai-code-review-automation-guide-2025) — نظرة على أدوات المراجعة وأرقام البائعين المنشورة',
            '[مراجعة الأمان في Greptile](https://www.greptile.com/security-check) — أنواع الفحص على طلبات الدمج',
            '[ممارسات الأمان في Greptile](https://www.greptile.com/security) — الاستضافة الذاتية ومزودو LLM ورفض التدريب',
            '[Martian Code Review Bench](https://withmartian.com/post/code-review-bench-v0) — معيار مفتوح المصدر لمراجعي الكود بالذكاء الاصطناعي',
            '[Cursor Bugbot](https://cursor.com/bugbot) — متوسط تكلفة المراجعة',
            '[Grok، "Cursor is now Grok Build"](https://grok.com/news/cursor-is-now-grok-build) — الملكية واسم المنتج',
            '[أسعار Graphite](https://graphite.com/pricing) — الخطط ومراجعات الذكاء الاصطناعي',
            '[Ollama: devstral-small-2](https://ollama.com/library/devstral-small-2) و[llama4](https://ollama.com/library/llama4) — أحجام التنزيل ونوافذ السياق',
            '**ملاحظة:** معدلات الاكتشاف أعلنها المزوِّدون ولم تقِسها PromptQuorum؛ والأسعار هي أسعار القائمة من صفحات المزوِّدين أعلاه. مراجعة الكود بالذكاء الاصطناعي سوق سريع التطور — تحقق من الأسعار الحالية ودعم المنصات على مواقع المزوِّدين قبل الشراء.',
          ],
        },

      },
    },

    pt: {
      designSkin: 'hub',
      theme: 'Use Cases',
      heroImage: '/images/ai-code-review-overview-hero-pt.webp',
      title: 'Revisão de Código com IA 2026: Melhores Ferramentas (CodeRabbit, Greptile, Snyk) + Framework de Prompts',
      intro: 'As ferramentas de revisão de código com IA detectaram 44–82% dos bugs inseridos em um benchmark de julho de 2025 executado pela Greptile com 50 bugs de cinco repositórios de código aberto. Trate os números executados pelos fornecedores como indicativos: a Greptile vende uma das ferramentas testadas e resultados independentes podem diferir. O desafio prático é a relação sinal/ruído: os revisores de IA podem enterrar descobertas de lógica e segurança sob comentários de estilo, o que ensina os desenvolvedores a ignorá-los. Prompts com escopo, que priorizam segurança e lógica sobre formatação, são a principal alavanca.',
      leadAnswerBlock: '**No benchmark de julho de 2025 da Greptile (50 bugs inseridos), a Greptile detectou 82%, o Cursor Bugbot 58%, o GitHub Copilot 52% e o CodeRabbit 44%. Como o teste é do fornecedor, compare também preços, plataformas e auto-hospedagem e teste duas ferramentas.**',
      publishDate: '2026-03-24',
      dateModified: '2026-12-22',
      toc: [
        { label: 'Pontos principais', anchor: 'key-takeaways' },
        { label: 'O que a revisão de código com IA realmente faz', anchor: 'what-it-does' },
        { label: 'Comparativo de ferramentas de revisão de código com IA', anchor: 'tools' },
        { label: 'CodeRabbit vs Greptile', anchor: 'coderabbit-vs-greptile' },
        { label: 'Alternativas à Greptile', anchor: 'greptile-alternatives' },
        { label: 'Snyk e SonarQube vs revisores de IA', anchor: 'snyk-sonarqube' },
        { label: 'Verificações de segurança nos pull requests', anchor: 'security-checks' },
        { label: 'Opções auto-hospedadas e com seu próprio LLM', anchor: 'self-hosted-byo' },
        { label: 'O problema sinal/ruído', anchor: 'signal-noise' },
        { label: 'Como escrever prompts para revisão de código com IA', anchor: 'prompts' },
        { label: 'O framework de prompts para revisão de código', anchor: 'framework' },
        { label: 'Revisão de código com IA focada em segurança', anchor: 'security' },
        { label: 'Triagem de bugs com IA', anchor: 'bug-triaging' },
        { label: 'Janela de contexto e cobertura da base de código', anchor: 'context' },
        { label: 'Considerações globais e regionais', anchor: 'regional' },
        { label: 'Como usar IA para revisão de código', anchor: 'how-to' },
        { label: 'Erros comuns', anchor: 'common-mistakes' },
        { label: 'Leitura relacionada', anchor: 'related-reading' },
        { label: 'FAQ', anchor: 'faq' },
        { label: 'Fontes', anchor: 'sources' },
      ],
      seoTitle: 'Revisão de Código IA 2026: CodeRabbit vs Greptile vs Snyk',
      metaDescription: 'CodeRabbit vs Greptile vs Snyk vs Qodo: preços, planos gratuitos, auto-hospedagem, Bitbucket e taxas de detecção de 44–82% (dados dos fornecedores).',
      ogTitle: 'Revisão de Código com IA 2026: Melhores Ferramentas (CodeRabbit, Greptile, Snyk) + Framework de Prompts',
      ogDescription: 'CodeRabbit vs Greptile vs Snyk vs Qodo: preços, planos gratuitos, auto-hospedagem e taxas de detecção informadas pelos fornecedores — mais o framework de prompts de 5 partes que reduz o ruído de estilo.',
      twitterTitle: 'Revisão de Código com IA 2026: Melhores Ferramentas + Framework de Prompts',
      twitterDescription: 'CodeRabbit vs Greptile vs Snyk vs Qodo: preços, planos gratuitos, auto-hospedagem e taxas de detecção. Framework de prompts de 5 partes incluído.',
      readTime: '13 min de leitura',
      educationalLevel: 'Intermediate',
      aboutTopics: ['Revisão de código com IA', 'CodeRabbit', 'Análise estática'],
      howToName: 'Como usar IA para revisão de código',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        url: 'https://www.promptquorum.com/pt/prompt-engineering/ai-code-review',
        inLanguage: 'pt-BR',
        headline: 'Revisão de Código com IA 2026: Melhores Ferramentas (CodeRabbit, Greptile, Snyk) + Framework de Prompts',
        description: 'CodeRabbit, Greptile, Qodo, Cursor Bugbot, GitHub Copilot e Snyk comparados em preços, planos gratuitos, auto-hospedagem e taxas de detecção informadas pelos fornecedores (44–82%). Inclui um framework de prompts de 5 partes para reduzir o ruído da revisão.',
        datePublished: '2026-03-24',
        dateModified: '2026-12-22',
        proficiencyLevel: 'Intermediate',
        author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com', logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' } },
        image: buildOgImageObject(OG_SLUG, 'pt'),
        keywords: ['revisão de código com IA', 'ferramentas de revisão de código', 'CodeRabbit', 'Greptile', 'análise estática', 'SAST', 'GitHub Copilot', 'prompt engineering', 'testes de segurança'],
        mentions: [
          { '@type': 'SoftwareApplication', name: 'CodeRabbit' },
          { '@type': 'SoftwareApplication', name: 'Greptile' },
          { '@type': 'SoftwareApplication', name: 'Snyk Code' },
          { '@type': 'SoftwareApplication', name: 'GitHub Copilot' },
          { '@type': 'SoftwareApplication', name: 'Qodo' },
          { '@type': 'SoftwareApplication', name: 'Cursor Bugbot' },
          { '@type': 'SoftwareApplication', name: 'Graphite Agent' },
        ],
        about: [
          { '@type': 'Thing', name: 'Ferramentas de revisão de código com IA', description: 'Ferramentas de software automatizadas que analisam PRs de código e identificam bugs, vulnerabilidades de segurança e problemas de estilo' },
          { '@type': 'Thing', name: 'Problema sinal/ruído', description: 'O desafio de que os comentários de revisão de código com IA podem ser dominados por problemas de estilo em vez de bugs de lógica' },
          { '@type': 'Thing', name: 'Prompt engineering para revisão de código', description: 'Técnicas para estruturar instruções de IA que priorizem descobertas de lógica e segurança sobre comentários de estilo' },
          { '@type': 'Thing', name: 'Prompting Chain-of-Thought', description: 'O método de pedir aos modelos de IA que rastreiem caminhos de execução passo a passo antes de identificar bugs' },
          { '@type': 'Thing', name: 'Automação de revisão de código', description: 'Integração de ferramentas de revisão de código com IA em pipelines CI/CD e fluxos de trabalho de pull requests' },
          { '@type': 'Thing', name: 'Proteção de dados na revisão de código com IA', description: 'Considerações para usar revisão de código com IA sob os requisitos europeus de proteção de dados' },
        ],
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['.article-intro', '.key-takeaways']
        }
      },
      howToSchema: {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: 'Como usar IA para revisão de código',
        inLanguage: 'pt-BR',
        step: [
          { '@type': 'HowToStep', position: 1, name: 'Informar a IA sobre a arquitetura da base de código e as restrições' },
          { '@type': 'HowToStep', position: 2, name: 'Solicitar categorias específicas de bugs, não uma revisão genérica' },
          { '@type': 'HowToStep', position: 3, name: 'Usar Chain-of-Thought para rastrear caminhos de execução' },
          { '@type': 'HowToStep', position: 4, name: 'Executar revisão multi-modelo para mudanças de alto risco' },
          { '@type': 'HowToStep', position: 5, name: 'Tratar a IA como filtro de primeira passagem, não como árbitro final' },
        ],
      },
      quickFacts: [
        '**Maior taxa de detecção no teste executado pela Greptile:** Greptile com 82% (executado pelo fornecedor, julho de 2025, 50 bugs inseridos) — Cursor Bugbot 58%, GitHub Copilot 52%, CodeRabbit 44%',
        '**Os modelos de preço variam:** CodeRabbit $1 por revisão no Essentials ($3 no Advanced); Greptile Pro $1 por crédito de revisão; Cursor Bugbot cerca de $1.00–$1.50 por revisão; Snyk Code Team a partir de $25 por mês',
        '**Opções gratuitas:** CodeRabbit em repositórios públicos, além de resumos de PR nos privados; Greptile Starter para um desenvolvedor; Snyk Code Free (100 testes por mês)',
        '**Auto-hospedagem:** apenas em planos Enterprise na CodeRabbit (500+ assentos, segundo a documentação), na Greptile e na Qodo',
        '**O problema do sinal:** os revisores de IA podem enterrar descobertas de lógica e segurança sob comentários de estilo — meça a parcela de comentários que seus desenvolvedores acatam',
        '**A solução:** prompts com escopo (framework de 5 partes) deslocam os comentários para lógica e segurança',
      ],
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'Comparativo de ferramentas de revisão de código com IA 2026',
        inLanguage: 'pt-BR',
        numberOfItems: 5,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Greptile', description: '82% de detecção no benchmark da Greptile de julho de 2025 (executado pelo fornecedor). Plano Starter gratuito para um desenvolvedor; Pro a $1 por crédito de revisão. Auto-hospedagem no Enterprise.' },
          { '@type': 'ListItem', position: 2, name: 'Cursor Bugbot', description: '58% de detecção no mesmo benchmark. Cobrança por uso. GitHub, GitLab, Bitbucket e Azure DevOps Services.' },
          { '@type': 'ListItem', position: 3, name: 'GitHub Copilot', description: '52% de detecção no mesmo benchmark. Revisão de código incluída no Copilot Pro, Pro+, Max, Business e Enterprise; cobrada em créditos de IA.' },
          { '@type': 'ListItem', position: 4, name: 'CodeRabbit', description: '44% de detecção no mesmo benchmark. $1 por revisão no Essentials, $3 no Advanced. Grátis em repositórios públicos.' },
          { '@type': 'ListItem', position: 5, name: 'Qodo', description: 'Fora desse benchmark. Pro Team a partir de $30 por mês em créditos compartilhados; o Enterprise acrescenta implantação local e isolada.' },
        ],
      },
      sections: {

        tldr: {
          title: 'Pontos principais',
          isTldr: true,
          items: [
            'Em um benchmark de julho de 2025 executado pela Greptile (50 bugs inseridos), os revisores de IA detectaram 44–82%: Greptile 82%, Cursor Bugbot 58%, GitHub Copilot 52%, CodeRabbit 44% — executado pelo fornecedor, portanto apenas indicativo',
            'A cobrança está migrando para o pagamento por revisão: o CodeRabbit cobra $1 por revisão no Essentials e $3 no Advanced, o Greptile Pro $1 por crédito, o Cursor Bugbot em média cerca de $1.00–$1.50 por revisão; o Snyk Code Team começa em $25 por mês',
            'O CodeRabbit revisa repositórios públicos de graça e o Greptile Starter é gratuito para um desenvolvedor; o Qodo tem teste de 14 dias, mas não um plano gratuito permanente',
            'A auto-hospedagem é um recurso de plano Enterprise no CodeRabbit (oferecido a clientes com 500+ assentos, segundo sua documentação), na Greptile e na Qodo; o CodeRabbit auto-hospedado ainda envia código ao provedor de LLM que você configurar',
            'Os revisores de IA podem enterrar descobertas de lógica e segurança sob comentários de estilo; nenhum conjunto de dados público que pudéssemos verificar quantifica a proporção, então meça a parcela de comentários que os desenvolvedores acatam e use prompts com escopo para elevá-la',
            'O Snyk Code é um scanner de segurança (92/100 em uma comparação de terceiros de 2025 entre três ferramentas de segurança), não um revisor geral de pull requests — execute-o ao lado de um revisor de IA',
            'O GDPR pode exigir uma Avaliação de Impacto sobre a Proteção de Dados (Artigo 35) antes de a revisão de código com IA na nuvem processar código-fonte que envolva dados pessoais — consulte seu encarregado de proteção de dados',
            'Modelos frontier na nuvem oferecem janelas de contexto de cerca de 1M de tokens (aproximadamente 75.000–100.000 linhas de código, uma estimativa); o Llama 4 Scout de pesos abertos suporta 10M de tokens localmente',
          ],
        },

        definition: {
          id: 'what-it-does',
          title: 'O que a revisão de código com IA realmente faz',
          snippets: [
            { type: 'in-one-sentence', text: 'A revisão de código com IA é um filtro de primeira passagem que expõe bugs de lógica, problemas de segurança e violações de padrões no momento em que um pull request é aberto, para que os revisores humanos gastem o tempo deles com lógica e arquitetura em vez de nomes de variáveis.' },
            { type: 'in-plain-terms', text: 'Pense nela como um corretor ortográfico para código. Ela pega os problemas óbvios antes de um colega sequer olhar o seu pull request, então a revisão humana passa a ser sobre se a abordagem está certa, e não sobre uma verificação de null esquecida.' },
          ],
          content: [
            'As ferramentas de revisão de código com IA analisam pull requests, detectam bugs de lógica, sinalizam vulnerabilidades de segurança, aplicam padrões de codificação e geram sugestões de correção acionáveis — operando em segundos em vez das horas exigidas pela revisão manual por pares.',
            'A revisão de código por pares tradicional costuma estar entre as tarefas mais demoradas nos fluxos de trabalho de desenvolvimento de software, exigindo que engenheiros sênior alternem entre seu próprio trabalho e a avaliação do código de outros. As ferramentas de revisão de código com IA se integram diretamente em pipelines CI/CD e fluxos de trabalho de pull request — GitHub, GitLab, Bitbucket e Azure DevOps — e começam a analisar o código no momento em que um PR é aberto, sem esperar que um revisor humano esteja disponível.',
          ],
        },

        toolComparison: {
          id: 'tools',
          title: 'Ferramentas de revisão de código com IA: qual usar',
          content: [
            'Em um benchmark de julho de 2025 executado pela Greptile com 50 bugs inseridos, a Greptile detectou 82%, o Cursor Bugbot 58%, o GitHub Copilot 52% e o CodeRabbit 44% (configurações padrão, planos hospedados). A Greptile vende uma das ferramentas testadas e resultados independentes podem diferir, então leia os números como indicativos, e não como um veredito.',
            'O CodeRabbit agora cobra novos clientes por revisão: o Essentials custa $1 por revisão (até 25 arquivos), o Advanced $3 (até 50 arquivos) e o Enterprise consome um orçamento contratado. Repositórios públicos são revisados de graça, e o plano Free oferece aos privados resumos de PR e revisões na IDE e na CLI. Assinaturas por usuário já existentes mantêm o preço ($24 por desenvolvedor ao mês no Essentials com cobrança anual).',
            'O Greptile Starter é gratuito para um desenvolvedor ativo (50 créditos por mês). O Pro não cobra por usuário: cada crédito custa $1, e uma revisão Base usa 1 crédito, uma Plus 3 e uma Apex 10. O Qodo Pro Team começa em $30 por mês por 2,000 créditos compartilhados (cerca de 19 revisões de PR, segundo a Qodo) e não tem plano gratuito permanente. A revisão de código do GitHub Copilot está disponível no Copilot Pro, Pro+, Max, Business e Enterprise (não no Copilot Free) e consome créditos de IA — o GitHub documenta médias de cerca de $0.25 (Lite), $1.50 (Balanced) e $10 (Max) por revisão, além de minutos do GitHub Actions.',
          ],
          columns: ['Ferramenta', 'Taxa de detecção (teste do fornecedor)', 'Plataformas Git', 'Auto-hospedagem', 'Preço de tabela'],
          rows: [
            { 'Ferramenta': '[Greptile](https://www.greptile.com)', 'Taxa de detecção (teste do fornecedor)': '82%', 'Plataformas Git': 'GitHub, GitLab, Bitbucket, Cursor Origin', 'Auto-hospedagem': 'Enterprise', 'Preço de tabela': 'Starter gratuito; Pro $1 por crédito' },
            { 'Ferramenta': '[Cursor Bugbot](https://cursor.com/bugbot)', 'Taxa de detecção (teste do fornecedor)': '58%', 'Plataformas Git': 'GitHub, GitLab, Bitbucket, Azure DevOps', 'Auto-hospedagem': 'Git auto-hospedado compatível', 'Preço de tabela': 'Por uso, cerca de $1.00–$1.50 por revisão' },
            { 'Ferramenta': '[GitHub Copilot](https://github.com/features/copilot)', 'Taxa de detecção (teste do fornecedor)': '52%', 'Plataformas Git': 'GitHub', 'Auto-hospedagem': 'Não', 'Preço de tabela': 'Em planos pagos; cobrança em créditos de IA' },
            { 'Ferramenta': '[CodeRabbit](https://www.coderabbit.ai)', 'Taxa de detecção (teste do fornecedor)': '44%', 'Plataformas Git': 'GitHub, GitLab, Azure DevOps, Bitbucket', 'Auto-hospedagem': 'Enterprise (500+ assentos)', 'Preço de tabela': '$1 por revisão (Essentials), $3 (Advanced)' },
            { 'Ferramenta': '[Qodo](https://www.qodo.ai)', 'Taxa de detecção (teste do fornecedor)': 'Não testada', 'Plataformas Git': 'GitHub, GitLab, Bitbucket, Azure', 'Auto-hospedagem': 'Enterprise (on-premises)', 'Preço de tabela': 'Pro Team a partir de $30/mês (créditos)' },
            { 'Ferramenta': '[Snyk Code](https://snyk.io)', 'Taxa de detecção (teste do fornecedor)': 'Não testado', 'Plataformas Git': 'Via integrações com SCM', 'Auto-hospedagem': 'Não informado', 'Preço de tabela': 'Grátis; Team a partir de $25/mês' },
            { 'Ferramenta': 'SAST tradicional', 'Taxa de detecção (teste do fornecedor)': 'Não testado', 'Plataformas Git': 'Varia', 'Auto-hospedagem': 'Varia', 'Preço de tabela': 'Varia' },
          ],
          tableFormat: true,
          callouts: [
            { type: 'info', label: 'Origem dos dados', text: 'Taxas de detecção: benchmark executado pela Greptile, julho de 2025, não medido pela PromptQuorum. Preços de tabela das páginas de preços dos fornecedores; os planos mudam com frequência, então confirme antes de comprar.' },
          ],
        },

        vsComparison: {
          id: 'coderabbit-vs-greptile',
          title: 'CodeRabbit vs Greptile: preços, plataformas e detecção comparados',
          content: [
            'CodeRabbit e Greptile cobram novos clientes por uso: o CodeRabbit por revisão ($1 no Essentials, $3 no Advanced) e o Greptile por crédito ($1, revisões mais profundas consomem mais). No benchmark da própria Greptile, de julho de 2025, a Greptile encontrou 82% dos bugs inseridos e o CodeRabbit 44%.',
            'Essa diferença vem de um teste do próprio fornecedor com configurações padrão, que só pontuava a detecção do bug conhecido, não os falsos positivos; portanto, não prevê o resultado no seu código. O custo depende do tamanho do PR e da profundidade: o CodeRabbit conta revisões extras em PRs grandes e novas passagens, e o Greptile cobra mais créditos em Plus e Apex.',
            'O Qodo é uma terceira opção: o Pro Team começa em $30 por mês por 2,000 créditos compartilhados, com teste de 14 dias e sem plano gratuito permanente. Ele atende GitHub, GitLab, Bitbucket e Azure DevOps.',
            'Para um teste que nenhum dos dois fornecedores conduziu, a Martian publica o [Code Review Bench](https://withmartian.com/post/code-review-bench-v0), de código aberto, com visões offline e online atualizadas. CodeRabbit e Greptile já o citaram a seu favor em datas diferentes, então consulte você mesmo o ranking atual.',
          ],
          columns: ['Fator', 'CodeRabbit', 'Greptile'],
          rows: [
            { 'Fator': 'Taxa de detecção (teste da Greptile)', 'CodeRabbit': '44%', 'Greptile': '82%' },
            { 'Fator': 'Plano gratuito', 'CodeRabbit': 'Repos públicos grátis; resumos nos privados', 'Greptile': 'Starter: 1 dev, 50 créditos/mês' },
            { 'Fator': 'Preço de entrada pago', 'CodeRabbit': '$1/revisão; $3 no Advanced', 'Greptile': '$1 por crédito, sem taxa por usuário' },
            { 'Fator': 'Teste', 'CodeRabbit': '14 dias de Advanced, sem cartão', 'Greptile': '14 dias (Pro)' },
            { 'Fator': 'Plataformas Git', 'CodeRabbit': 'GitHub, GitLab, Azure DevOps, Bitbucket', 'Greptile': 'GitHub, GitLab, Bitbucket, Cursor Origin' },
            { 'Fator': 'Auto-hospedagem', 'CodeRabbit': 'Enterprise (500+ assentos)', 'Greptile': 'Enterprise' },
            { 'Fator': 'Provedor de LLM próprio', 'CodeRabbit': 'Documentado (auto-hospedado)', 'Greptile': 'Sim (auto-hospedado)' },
          ],
          tableFormat: true,
        },

        alternatives: {
          id: 'greptile-alternatives',
          title: 'Alternativas à Greptile: CodeRabbit, Qodo, Cursor Bugbot, Copilot e Graphite',
          content: [
            'As alternativas mais próximas à Greptile são CodeRabbit, Qodo, Cursor Bugbot, revisão de código do GitHub Copilot e Graphite Agent. Escolha pela plataforma Git, pelo modelo de preço (assentos, créditos ou uso) e pela implantação (na nuvem ou auto-hospedada), não por um único benchmark.',
          ],
          items: [
            '**CodeRabbit** — cobrança por revisão ($1 Essentials, $3 Advanced), grátis em repositórios públicos, auto-hospedagem no Enterprise. Encontrou 44% no teste da Greptile.',
            '**Qodo** — Pro Team a partir de $30 por mês em créditos compartilhados, teste de 14 dias; GitHub, GitLab, Bitbucket e Azure DevOps; o Enterprise acrescenta implantação local ou isolada, Gerrit e suas próprias chaves de LLM. Fora do teste da Greptile.',
            '**Cursor Bugbot** — por uso, em média cerca de $1.00–$1.50 por revisão; GitHub, GitLab, Bitbucket e Azure DevOps Services, incluindo GitHub Enterprise Server, GitLab auto-hospedado e Bitbucket Data Center. Encontrou 58% no teste da Greptile. A Cursor pertence à SpaceX desde agosto de 2026 e seu aplicativo agora se chama Grok Build.',
            '**Revisão de código do GitHub Copilot** — incluída no Copilot Pro, Pro+, Max, Business e Enterprise, cobrada em créditos de IA (cerca de $0.25 a $10 por revisão, conforme o nível de esforço). Detectou 52% no teste da Greptile.',
            '**Graphite Agent** — o revisor de IA da Graphite; o plano Team informa revisões de IA ilimitadas por $40 por usuário ao mês (cobrança anual). A Cursor anunciou a compra da Graphite em 19 de dezembro de 2025.',
          ],
        },

        snykSonar: {
          id: 'snyk-sonarqube',
          title: 'Snyk e SonarQube varrem vulnerabilidades; revisores de IA leem o pull request',
          content: [
            'O Snyk Code é um scanner de segurança, não um revisor geral de pull requests: ele sinaliza vulnerabilidades como injeção e credenciais codificadas na IDE, em pull requests e no CI, enquanto CodeRabbit, Greptile ou Qodo comentam lógica, casos extremos e design no diff. A maioria das equipes executa um de cada.',
            'Planos do Snyk Code ([snyk.io/plans](https://snyk.io/plans)): o Free cobre 100 testes do Snyk Code por mês; o Team começa em $25 por mês para equipes de até 10 desenvolvedores (1,000 testes por mês), e guias de preço de terceiros o descrevem como cobrança por desenvolvedor ativo, então confira o total antes de pagar; o Enterprise funciona por créditos. Os dois planos também cobrem dependências de código aberto, contêineres e infraestrutura como código. A página de planos não cita resumos de PR nem revisão de código com IA.',
            'O SonarQube é principalmente análise estática baseada em regras: aplica regras fixas de qualidade e segurança e impõe quality gates, o que é determinístico e repetível. Um revisor com LLM adiciona comentários contextuais, mas sua saída pode variar entre execuções, então use o mecanismo de regras como portão de merge e o revisor de IA como um leitor adicional.',
          ],
        },

        securityChecks: {
          id: 'security-checks',
          title: 'Segurança nos pull requests: Greptile vs CodeRabbit vs Qodo vs Snyk',
          content: [
            'Greptile e CodeRabbit adicionam revisão de segurança aos pull requests, mas de formas diferentes: a Greptile a ativa por padrão, e o CodeRabbit inclui o PR Security Review no Advanced e no Enterprise. A PromptQuorum não testou nenhum dos dois recursos de segurança, e não encontramos um benchmark independente que compare a detecção de vulnerabilidades deles.',
            'Verifique o tratamento de dados antes de conectar código privado. A Greptile informa que pode treinar modelos com dados anonimizados de clientes na nuvem, a menos que um administrador desative isso em Data & Privacy; veja a [página de segurança](https://www.greptile.com/security). Para uma comparação justa, abra em cada ferramenta os mesmos pull requests antigos sobre autenticação, cobrança ou parsers e conte os achados que seus desenvolvedores resolveriam.',
          ],
          columns: ['Ferramenta', 'O que é verificado', 'Como é cobrado'],
          rows: [
            { 'Ferramenta': '[Greptile](https://www.greptile.com/security-check)', 'O que é verificado': 'Regras Opengrep, CVEs de dependências, IA', 'Como é cobrado': 'Sem preço separado; usa créditos de revisão' },
            { 'Ferramenta': '[CodeRabbit](https://www.coderabbit.ai/pricing)', 'O que é verificado': 'Gravidade, alcançabilidade, bloqueio de merge', 'Como é cobrado': 'Advanced ($3 por revisão); Deep Scan à parte' },
            { 'Ferramenta': '[Qodo](https://www.qodo.ai)', 'O que é verificado': 'Agentes para falhas críticas e regras', 'Como é cobrado': 'Incluído nas revisões por créditos' },
            { 'Ferramenta': '[Snyk Code](https://snyk.io/plans/)', 'O que é verificado': 'Código, dependências, contêineres, IaC', 'Como é cobrado': 'Plano grátis; Team a partir de $25 por mês' },
          ],
          tableFormat: true,
        },

        selfHosted: {
          id: 'self-hosted-byo',
          title: 'Opções auto-hospedadas, on-premises e com seu próprio LLM',
          content: [
            'A auto-hospedagem é um recurso de plano Enterprise nos três fornecedores que a documentam — CodeRabbit, Greptile e Qodo — e nenhum a lista em um plano de autoatendimento. Para código que nunca pode sair da sua infraestrutura, execute um modelo de pesos abertos localmente — veja [Melhores LLMs locais para revisão de código](/pt/local-llms/best-local-llms-code-review).',
          ],
          items: [
            '**CodeRabbit** — apenas Enterprise; a documentação diz que é oferecido a clientes com 500+ assentos e roda como imagem de contêiner junto ao GitHub Enterprise Server, GitLab self-managed, Azure DevOps ou Bitbucket Data Center. O CodeRabbit auto-hospedado ainda envia prompts de revisão e código-fonte ao provedor de LLM que você configurar, e a documentação diz que você pode conectar seu próprio provedor ou conta de LLM.',
            '**Greptile** — apenas Enterprise ("self-host in your own infrastructure"), com Docker Compose ou Helm; você configura o provedor de LLM. Atende, entre outros, GitHub Enterprise, GitLab Self-Managed, Bitbucket Data Center, Gitea e Perforce.',
            '**Qodo** — o Enterprise acrescenta SaaS dedicado, implantação local ou isolada, suporte a Gerrit e suas próprias chaves de LLM.',
            '**CodeRabbit CLI** — revisa alterações locais não commitadas antes de existir um pull request. Ela se autentica no backend do CodeRabbit e a página de documentação que consultamos não informa se o código analisado permanece na sua máquina, portanto não substitui uma revisão totalmente local.',
            '**OpenQodex** — código aberto sob Apache 2.0 e gratuito para rodar na sua máquina, na sua própria CI ou no seu próprio servidor; não tem servidor nem conta próprios. Primeiro rodam scanners e depois um processo separado do Claude Code ou do Codex, com o seu próprio login (ou um modelo com a sua própria chave de API), revisa a alteração antes do push; esse revisor ainda envia a alteração ao serviço de modelos dele. Feito pela Qodex, não pela Qodo; o projeto se diz anterior à 1.0. [Nossa análise](/pt/power-local-llm/openqodex-review).',
          ],
        },

        signalToNoise: {
          id: 'signal-noise',
          title: 'Por que a relação sinal/ruído é um problema na revisão de código com IA?',
          content: [
            'As ferramentas de revisão de código com IA podem gerar muitos comentários de estilo e ainda deixar passar bugs críticos (detectaram 44–82% no teste do fornecedor acima), criando um problema de volume de comentários que pode provocar o colapso da adoção pelos desenvolvedores.',
            'Guias do setor costumam relatar que os revisores de IA produzem muitos comentários de estilo, duplicação e cobertura de testes em relação a descobertas de lógica e segurança. Não conseguimos verificar um conjunto de dados público que quantifique essa proporção, então meça você mesmo: a parcela de comentários de IA que seus desenvolvedores acatam é o número que importa. Ferramentas cujos comentários são em sua maioria ignorados ensinam os engenheiros a ignorar todo o feedback, incluindo as descobertas críticas.',
            'Uma causa provável são os dados de treinamento: os modelos veem muito mais variação de estilo do que erros de lógica nas bases de código com as quais aprendem, então mostram o que é frequente, não o que mais importa.',
            'O prompt engineering que instrui o modelo a priorizar lógica e segurança sobre estilo é a principal alavanca para mudar essa mistura; ajuste o prompt e meça de novo a taxa de ação.',
            '**Em uma sentença:** As ferramentas de revisão de código com IA podem gerar majoritariamente comentários de estilo — prompts com escopo e uma taxa de ação acompanhada mantêm visíveis as descobertas de lógica e segurança.',
          ],
          callouts: [
            { type: 'warning', label: 'Aviso', text: 'Equipes que implantam revisão de código com IA sem delimitar os prompts correm o risco de colapso da adoção pelos desenvolvedores. Os engenheiros começam a ignorar TODOS os comentários — incluindo as descobertas críticas de segurança — quando a maioria dos comentários é ruído. Sempre configure prioridades de revisão explícitas antes de implantar para a equipe.' },
          ],
        },

        promptStructure: {
          id: 'prompts',
          title: 'Como escrever prompts para revisão de código com IA',
          content: [
            'Prompts com escopo e contexto rico — especificando linguagem, framework, prioridades de revisão e formato de saída — reduzem os falsos positivos e melhoram a qualidade do sinal; prompts vagos como "revise este código" produzem saídas genéricas com muito ruído.',
            'O prompt engineering é a prática de estruturar instruções de IA para restringir e direcionar a saída do modelo. Para revisão de código, uma das variáveis mais importantes é o escopo explícito: quando você diz ao modelo exatamente quais classes de problemas priorizar, ele produz menos comentários de estilo e mais descobertas de lógica e segurança.',
          ],
          image: '/images/code-review-workflow-pt.svg',
          imageCaption: 'Fluxo de revisão de código com IA: adicione o contexto da função, defina o foco da revisão e priorize os achados.',
        },

        promptFramework: {
          id: 'framework',
          title: 'Qual é o framework de prompts para revisão de código?',
          content: [
            'Use esta estrutura para qualquer solicitação de revisão de código com IA:',
            '**Em termos simples:** O framework é um modelo de cinco partes (função, escopo, contexto, formato de saída, instrução de ruído) que transforma solicitações de revisão de código vagas em prompts estruturados que produzem resultados mais focados ao restringir explicitamente no que a IA deve se concentrar.',
          ],
          items: [
            '**Função** — "Você é um engenheiro de software sênior com experiência em segurança de [linguagem/framework]."',
            '**Escopo** — "Revise apenas: (1) bugs de lógica, (2) casos extremos ausentes, (3) vulnerabilidades de segurança, (4) regressões de desempenho. NÃO comente sobre estilo, nomes ou formatação."',
            '**Contexto** — "Linguagem: TypeScript. Framework: Next.js 14. Este endpoint lida com dados de usuário autenticado — trate todas as entradas como não confiáveis."',
            '**Formato de saída** — "Para cada problema: declare a gravidade (Crítico / Alto / Médio), cite a linha específica, explique o risco e forneça um trecho de código corrigido."',
            '**Instrução de ruído** — "Se não encontrar nada em uma categoria, escreva \'Nada encontrado\' — não adicione comentários de preenchimento."',
          ],
          callouts: [
            { type: 'pro-tip', label: 'Dica Pro', text: 'Uma das linhas mais úteis que você pode adicionar a qualquer prompt de revisão de código com IA é: "NÃO comente sobre estilo, nomes ou formatação." Essa única restrição reduz o ruído de comentários e direciona o modelo para bugs de lógica e problemas de segurança — as descobertas que realmente previnem incidentes em produção.' },
          ],
        },

        badGoodPrompts: {
          title: 'Qual é a diferença entre um prompt de revisão de código ruim e um bom?',
          content: ['**[Prompt ruim]**'],
          blockquote: 'Revise este código.',
        },

        goodPrompt: {
          title: 'Como é um bom prompt de revisão de código?',
          content: ['**[Prompt bom]**'],
          blockquote: 'Você é um engenheiro TypeScript sênior especializado em segurança. Revise a seguinte rota de API do Next.js para: (1) riscos de bypass de autenticação, (2) vetores de injeção SQL ou NoSQL, (3) falta de validação de entradas, (4) promessas rejeitadas não tratadas. Não comente sobre estilo ou nomes de variáveis. Para cada problema encontrado: declare a gravidade (Crítico / Alto / Médio), cite a linha, explique por que é explorável e forneça uma versão corrigida. Se não houver problemas em uma categoria, escreva \'Nada encontrado\'.',
        },

        promptOutcome: {
          content: [
            'O prompt estruturado produz um relatório de segurança pronto para triagem. Por exemplo, o prompt aberto pode devolver uma dúzia de comentários sobre nomes de variáveis e uma descoberta de segurança enterrada que o engenheiro nunca lê.',
          ],
        },

        chainOfThought: {
          title: 'Como o Chain-of-Thought melhora a revisão de lógica complexa?',
          content: [
            'O prompting Chain-of-Thought (CoT) — pedir ao modelo que rastreie o fluxo de dados por cada função antes de produzir descobertas — revela bugs de lógica que a revisão de etapa única perde, porque o modelo deve modelar explicitamente o caminho de execução em vez de fazer correspondência de padrões contra assinaturas de erro comuns.',
            'Use esta extensão para qualquer função com lógica condicional complexa: "Antes de identificar bugs: rastreie os dados de entrada por cada ramo desta função passo a passo. Identifique cada caminho onde um valor nulo, string vazia ou tipo inesperado poderia se propagar. Em seguida, liste cada caminho que atinge um estado não tratado."',
          ],
        },

        security: {
          id: 'security',
          title: 'Como realizar revisão de código com IA focada em segurança?',
          content: [
            'As ferramentas SAST (Static Application Security Testing) impulsionadas por IA, treinadas em conjuntos de dados de vulnerabilidades reais, obtiveram pontuações de 84–92 de 100 em código gerado por IA em uma comparação de terceiros de 2025 (não medida pela PromptQuorum).',
            'A análise estática baseada em regras aplica padrões fixos, enquanto as ferramentas assistidas por IA também raciocinam sobre como os caminhos do código interagem. As duas abordagens são complementares, e por isso muitas equipes usam um mecanismo de regras como portão de merge e um revisor ou scanner de IA ao lado dele.',
            'Três ferramentas focadas em segurança, pontuadas em uma comparação de terceiros de 2025 com código gerado por IA (sanj.dev; não medidas pela PromptQuorum):',
          ],
          columns: ['Ferramenta', 'Pontuação (terceiros)', 'Falsos positivos (segundo a fonte)', 'Ideal para'],
          rows: [
            { 'Ferramenta': '[Snyk Code + DeepCode AI](https://snyk.io)', 'Pontuação (terceiros)': '92/100', 'Falsos positivos (segundo a fonte)': '8%', 'Ideal para': 'Equipes com entregas diárias e integração com a IDE' },
            { 'Ferramenta': '[Semgrep Enterprise](https://semgrep.dev)', 'Pontuação (terceiros)': '87/100', 'Falsos positivos (segundo a fonte)': '12%', 'Ideal para': 'Policy-as-code; pacotes de regras YAML personalizadas' },
            { 'Ferramenta': '[GitHub Advanced Security (CodeQL)](https://codeql.github.com)', 'Pontuação (terceiros)': '84/100', 'Falsos positivos (segundo a fonte)': '5%', 'Ideal para': 'Organizações GitHub-first; cobertura semântica profunda' },
          ],
          tableFormat: true,
          image: '/images/code-review-security-steps-pt.svg',
          imageCaption: 'Quatro categorias de segurança para prompts de revisão com IA: injeção, autenticação, segredos e lógica de negócio.',
        },

        securityDetails: {
          content: [
            'O Snyk Code detecta injeção SQL, cross-site scripting (XSS), padrões criptográficos fracos e credenciais codificadas em tempo real enquanto os desenvolvedores escrevem o código — antes mesmo de um PR ser aberto. O CodeQL realiza análise semântica usando uma Árvore de Sintaxe Abstrata (AST), sendo capaz de detectar cadeias de vulnerabilidades complexas de múltiplas etapas que ferramentas de correspondência de padrões perdem.',
          ],
        },

        bugTriaging: {
          id: 'bug-triaging',
          title: 'O que é triagem de bugs com IA?',
          content: [
            'A triagem de bugs impulsionada por IA classifica bugs por gravidade, prevê o impacto em produção e encaminha problemas ao engenheiro correto, reduzindo o tempo que os engenheiros gastam debatendo prioridade.',
            'A triagem de bugs com IA é a etapa posterior à detecção. Em um artigo de Khaleefulla, Sudeep e Savithri ([IJERT](https://www.ijert.org/automated-bug-categorization-and-task-assignment-system-using-artificial-intelligence-a-comprehensive-frame-work-for-enhanced-software-development-workflow-optimization)), os autores relatam mais de 85% de precisão na classificação de bugs, 82% de precisão na previsão de prioridade e uma redução de 65% no tempo médio de triagem para o sistema deles. Esses são resultados dos próprios autores, não medidos pela PromptQuorum.',
            'O ganho vem principalmente da classificação e do encaminhamento mais rápidos, e não de uma correção mais rápida. As convenções de gravidade diferem entre projetos, então a precisão relatada para um sistema pode não se aplicar ao seu; faça um piloto no seu próprio backlog antes de confiar nela.',
          ],
          callouts: [
            { type: 'info', label: 'Você sabia?', text: 'A economia de tempo na triagem com IA não está na correção mais rápida — está na classificação e no encaminhamento mais rápidos. Os engenheiros dedicam menos tempo debatendo prioridade e mais tempo resolvendo os problemas que importam.' },
          ],
        },

        contextWindow: {
          id: 'context',
          title: 'Por que o tamanho da janela de contexto determina a cobertura da base de código?',
          content: [
            'A janela de contexto de um modelo determina quanto da sua base de código ele pode analisar simultaneamente — a diferença entre revisar um único arquivo, um diff de PR completo e um repositório inteiro determina quais bugs são detectáveis.',
            'Os modelos frontier na nuvem agora oferecem janelas de contexto de cerca de 1M de tokens, e modelos de pesos abertos como o Llama 4 Scout chegam a 10M de tokens localmente, sem que nenhum código saia da sua infraestrutura. Os números de linhas de código são estimativas, a cerca de 10–13 tokens por linha; consulte a documentação de cada fornecedor para saber o limite atual.',
          ],
          columns: ['Classe de modelo', 'Janela de contexto', 'Linhas de código (estimativa)', 'Caso de uso'],
          rows: [
            { 'Classe de modelo': 'Modelos frontier na nuvem', 'Janela de contexto': 'Cerca de 1M de tokens', 'Linhas de código (estimativa)': '~75.000–100.000 linhas', 'Caso de uso': 'Revisão de PR de projeto completo' },
            { 'Classe de modelo': 'Llama 4 Scout (local, Meta)', 'Janela de contexto': '10M de tokens', 'Linhas de código (estimativa)': '~750.000–1.000.000 linhas', 'Caso de uso': 'Maior contexto, totalmente privado' },
          ],
          tableFormat: true,
        },

        globalContext: {
          id: 'regional',
          title: 'Como as regulamentações regionais afetam a revisão de código com IA?',
          content: [
            'Empresas europeias que enviam código-fonte a APIs de IA externas podem precisar de uma Avaliação de Impacto sobre a Proteção de Dados (DPIA) nos termos do Artigo 35 do GDPR antes da implantação, em especial quando o código ou os dados que ele toca envolvem o tratamento de dados pessoais. O GDPR e a Lei de IA da UE podem se aplicar ao mesmo tempo à revisão de código assistida por IA quando dados pessoais são tratados, então envolva seu encarregado de proteção de dados antes da implantação. Esta é uma informação geral, não aconselhamento jurídico; confirme os requisitos com seu encarregado de proteção de dados ou com um advogado.',
            'Para equipes da UE, o CodeRabbit oferece implantação auto-hospedada no plano Enterprise (500+ assentos, segundo sua documentação), embora o agente auto-hospedado ainda envie prompts e código ao provedor de LLM que você configurar. Modelos de pesos abertos, incluindo modelos da Mistral AI (França), podem ser executados localmente via Ollama por equipes que precisam manter o código fora de nuvens de terceiros.',
            'Equipes na China podem usar modelos de pesos abertos como Qwen3 (Alibaba) e DeepSeek implantados localmente para revisão de código; ambos aceitam comentários e documentação em chinês, o que importa em bases de código multilíngues. Equipes no Japão que seguem as diretrizes de governança de dados do METI podem rodar fluxos de revisão com Llama 4 Scout ou Llama 3.3 localmente pelo Ollama — ali o Llama 4 Scout é um download de 67 GB e exige memória compatível — para que o código não chegue a APIs externas.',
          ],
        },

        relatedReading: {
          title: 'Leitura relacionada',
          items: [
            '[Escreva código melhor com IA](/pt/prompt-engineering/write-better-code-with-ai) — como estruturar prompts para geração de código que produz saídas revisáveis',
            '[O que é Prompt Engineering?](/pt/prompt-engineering/what-is-prompt-engineering) — técnicas fundamentais para escrever instruções de IA estruturadas',
            '[Limitações da IA — O que os LLMs não podem fazer](/pt/prompt-engineering/ai-limitations-what-llms-cant-do) — a razão arquitetural pela qual a revisão de código com IA produz falsos positivos e perde bugs que dependem de contexto',
            '[Chain-of-Thought Prompting](/pt/prompt-engineering/chain-of-thought-prompting) — a técnica de raciocínio usada para rastrear caminhos de execução na detecção de bugs de lógica complexa',
            '[Prompt Injection e Segurança](/pt/prompt-engineering/prompt-injection-and-security) — vulnerabilidades de segurança em fluxos de trabalho de desenvolvimento assistido por IA, incluindo a manipulação da revisão de código',
            '[RAG Explicado](/pt/prompt-engineering/rag-explained) — como ferramentas de indexação de base de código completa como a Greptile usam recuperação para estender o contexto além dos limites do modelo',
            '[Melhores LLMs locais para revisão de código](/pt/local-llms/best-local-llms-code-review) — alternativas de modelos locais para revisão de código privada',
            '[Melhores LLMs locais para programação](/pt/local-llms/best-local-llms-for-coding) — Kimi K2.6, Qwen 3.6, Devstral classificados para tarefas de programação',
            '[Prompting Restrito](/pt/prompt-engineering/constrained-prompting) — a técnica por trás da instrução "NÃO comente sobre estilo"',
          ],
        },
        howToStart: {
          id: 'how-to',
          title: 'Como usar IA para revisão de código',
          numberedItems: [
            '**Informe a IA sobre a arquitetura da sua base de código, convenções de nomenclatura e restrições antes de pedir que ela revise o código.** Forneça um documento de contexto breve: \'Este é um aplicativo Next.js. Usamos TypeScript em modo estrito, sem tipos `any`, todos os componentes devem ter JSDoc, todos os endpoints de API devem ter limitação de taxa.\' Sem isso, a IA faz comentários genéricos que perdem problemas específicos do projeto.',
            '**Peça à IA que verifique categorias específicas de bugs: segurança, desempenho, lógica, consistência.** Em vez de \'revise este código\', peça: \'Revise para vulnerabilidades de segurança (entradas, autenticação, exposição de dados), depois verifique se este padrão corresponde ao nosso tratamento de erros estabelecido.\' Perguntas específicas produzem feedback mais focado e útil.',
            '**Use o prompting Chain-of-Thought (CoT): peça ao modelo que rastreie a execução antes de produzir feedback.** Para funções complexas, peça \'Rastreie a execução para a entrada X, depois identifique quaisquer erros de lógica.\' Isso torna o raciocínio da IA transparente e detecta bugs sutis que os humanos podem perder.',
            '**Use revisão de código multi-modelo para mudanças de alto risco (autenticação, pagamentos, infraestrutura).** Execute o mesmo código por três modelos de fornecedores diferentes. Quando os três sinalizam o mesmo problema, é um sinal sólido. Quando apenas um modelo detecta algo, investigue com cuidado.',
            '**Trate a IA como filtro de primeira passagem, não como árbitro final.** A IA é excelente para detectar bugs óbvios (returns ausentes, incompatibilidades de tipo, padrões de injeção SQL), mas pode perder problemas específicos do contexto (implicações de desempenho, problemas de escala, convenções da equipe). Sempre tenha uma revisão humana do feedback baseado em IA.',
          ],
        },

        commonMistakes: {
          id: 'common-mistakes',
          title: 'Erros comuns na revisão de código com IA',
          mistakes: [
            {
              mistake: 'Implantar revisão de IA com configurações padrão e sem personalização de prompts.',
              problem: 'A revisão de IA padrão pode produzir majoritariamente comentários de estilo. Os desenvolvedores passam a ignorar todos os comentários. As descobertas críticas de segurança ficam enterradas.',
              fix: 'Use o framework de prompts de 5 partes. Exclua explicitamente estilo/nomes. Delimite para lógica, segurança e desempenho.',
            },
            {
              mistake: 'Usar a revisão de código com IA como única camada de revisão.',
              problem: 'Os revisores de IA detectaram 44–82% dos bugs inseridos no benchmark de julho de 2025 da Greptile — não 100%. Problemas específicos do contexto (implicações de escala, convenções da equipe, erros de lógica de negócios) exigem julgamento humano.',
              fix: 'A IA é o filtro de primeira passagem. Os revisores humanos se concentram em arquitetura, lógica de negócios e nos bugs que a IA perde.',
            },
            {
              mistake: 'Revisar apenas diffs de PR sem contexto da base de código.',
              problem: 'Bugs causados por interações entre arquivos são invisíveis para ferramentas que veem apenas as linhas alteradas. Uma mudança de função que quebra um chamador em outro arquivo não será detectada.',
              fix: 'Consulte a documentação de cada fornecedor para saber quanto contexto do repositório ele usa. Prefira ferramentas que indexam o repositório inteiro para mudanças de alto risco e reserve a revisão focada no diff para PRs de baixo risco.',
            },
            {
              mistake: 'Não medir a taxa de ação do desenvolvedor nos comentários de IA.',
              problem: 'Sem rastrear qual porcentagem dos comentários de IA os desenvolvedores acatam, você não pode saber se a ferramenta está produzindo valor ou ruído. As equipes assumem que a revisão de IA está funcionando quando ela pode já ter entrado em colapso.',
              fix: 'Rastreie a taxa de ação mensalmente. Se estiver abaixo de 40%, restrinja o escopo do prompt. Se estiver abaixo de 20%, a ferramenta está produzindo ruído puro — reconfigure ou substitua.',
            },
          ],
        },

        faq: {
          id: 'faq',
          title: 'FAQ sobre revisão de código com IA',
          faqs: [
            {
              q: 'Qual é a ferramenta de revisão de código com IA mais precisa em 2026?',
              a: 'Nenhuma ferramenta é a mais precisa em todos os testes. Em um benchmark de julho de 2025 executado pela Greptile com 50 bugs de cinco repositórios de código aberto, a Greptile detectou 82%, o Cursor Bugbot 58%, o GitHub Copilot 52% e o CodeRabbit 44% (configurações padrão, planos hospedados). Como a Greptile vende uma das ferramentas testadas e resultados independentes podem diferir, use os números como ponto de partida e faça um teste de duas semanas com seus próprios pull requests. Para varredura de segurança, o Snyk Code é outra categoria: um scanner que complementa um revisor de pull requests.',
            },
            {
              q: 'CodeRabbit vs Greptile: qual devo escolher, e o CodeRabbit vale a pena?',
              a: 'Escolha o Greptile se a detecção de bugs inseridos for o mais importante: no teste da própria empresa, de julho de 2025, foram 82% contra 44% do CodeRabbit, e o Pro cobra créditos pré-pagos de $1 sem taxa por usuário. Escolha o CodeRabbit se quiser revisões grátis em repositórios públicos, preço fixo por revisão ($1 no Essentials, $3 no Advanced) ou o PR Security Review no Advanced. Ambos oferecem 14 dias de teste e reservam a auto-hospedagem ao Enterprise. Se o CodeRabbit vale a pena depende do número e do tamanho dos seus pull requests; estime a fatura pelo seu histórico.',
            },
            {
              q: 'CodeRabbit e Greptile são gratuitos?',
              a: 'Em parte. O CodeRabbit revisa repositórios públicos de graça, e o plano Free oferece aos privados resumos de PR e revisões na IDE e na CLI; revisões completas de PRs privados custam $1 (Essentials) ou $3 (Advanced), com teste de 14 dias. O Greptile Starter é gratuito para um desenvolvedor ativo com 50 créditos por mês; créditos Pro custam $1 cada, e projetos de código aberto não comerciais qualificados podem pedir acesso gratuito.',
            },
            {
              q: 'A Greptile oferece suporte ao Bitbucket?',
              a: 'Sim. Segundo os próprios materiais, o Greptile funciona com GitHub, GitLab, Bitbucket e Cursor Origin, e a página de preços lista o Bitbucket Data Center nas implantações Enterprise auto-hospedadas. CodeRabbit, Qodo e Cursor Bugbot também informam suporte ao Bitbucket.',
            },
            {
              q: 'Quais são as melhores alternativas à Greptile?',
              a: 'As alternativas mais próximas são CodeRabbit, Qodo, Cursor Bugbot, a revisão de código do GitHub Copilot e o Graphite Agent (a Cursor anunciou a compra da Graphite em 19 de dezembro de 2025). No teste da Greptile de julho de 2025, o Bugbot encontrou 58%, o Copilot 52% e o CodeRabbit 44%; o Qodo não foi testado. Escolha pela plataforma Git, pelo modelo de preço (por revisão, créditos ou uso) e pela implantação (auto-hospedagem é recurso Enterprise no CodeRabbit, no Greptile e no Qodo).',
            },
            {
              q: 'Quais ferramentas de revisão de código com IA oferecem auto-hospedagem ou implantação on-prem, e posso usar minha própria chave de LLM?',
              a: 'CodeRabbit (plano Enterprise; a documentação diz que é oferecido a clientes com 500+ assentos e oferece suporte a GitHub Enterprise Server, GitLab self-managed, Azure DevOps e Bitbucket Data Center), Greptile (Enterprise) e Qodo (Enterprise: SaaS de locatário único, on-premises e air-gapped) documentam a auto-hospedagem. O CodeRabbit auto-hospedado ainda envia prompts e código-fonte ao provedor de LLM que você configurar, e a documentação diz que você pode conectar seu próprio provedor ou conta de LLM. A CLI do CodeRabbit revisa alterações locais antes de um pull request, mas se autentica no backend do CodeRabbit. Para código que nunca pode sair da sua infraestrutura, execute um modelo de pesos abertos localmente.',
            },
            {
              q: 'O Snyk é uma ferramenta de revisão de código com IA?',
              a: 'O Snyk Code é um scanner de segurança com apoio de IA que analisa o código na IDE, nos pull requests e no CI. A página de planos da Snyk cita análise em tempo real e integrações com gerenciadores de código, mas não resumos de PR nem revisão geral de código com IA. O plano Free cobre 100 testes do Snyk Code por mês, o Team começa em $25 por mês para até 10 desenvolvedores e o Enterprise funciona por créditos. Combine-o com um revisor de PR como CodeRabbit ou Greptile; o SonarQube também é principalmente análise estática por regras, não um revisor com LLM.',
            },
            {
              q: 'Quanto a revisão de código com IA reduz o tempo de revisão?',
              a: 'Não encontramos um número independente válido para qualquer equipe. Páginas de fornecedores citam clientes isolados, por exemplo um líder de engenharia da Rippling que diz que o Cursor Bugbot ajuda a recuperar 40% do tempo gasto em revisões. No artigo de Khaleefulla et al. (IJERT), os autores relatam 65% menos tempo médio de triagem com o sistema de IA deles. Meça o seu tempo de revisão e a parcela de comentários de IA atendidos antes e depois de um teste.',
            },
            {
              q: 'Como a revisão de código com IA se compara à análise estática tradicional (SAST)?',
              a: 'O SAST baseado em regras aplica assinaturas fixas de vulnerabilidades: os resultados são repetíveis, mas a interação entre caminhos do código pode passar despercebida. Ferramentas com IA acrescentam raciocínio contextual, embora a saída possa variar entre execuções. O sanj.dev avaliou Snyk Code, Semgrep Enterprise e CodeQL com 84–92/100 em código gerado por IA (não medido pela PromptQuorum). As duas abordagens se complementam.',
            },
            {
              q: 'A revisão de código com IA está em conformidade com o GDPR para equipes europeias?',
              a: 'Não automaticamente. Enviar código-fonte que envolve o tratamento de dados pessoais para APIs de IA externas pode exigir uma Avaliação de Impacto sobre a Proteção de Dados (DPIA) nos termos do Artigo 35 do GDPR; consulte seu encarregado de proteção de dados. O GDPR e a Lei de IA da UE podem se aplicar ao mesmo tempo. Para requisitos rigorosos, use a auto-hospedagem (CodeRabbit Enterprise, oferecido a clientes com 500+ assentos, ainda envia o código ao provedor de LLM que você configurar) ou execute modelos de pesos abertos localmente via Ollama, para que nenhum código saia da sua infraestrutura.',
            },
            {
              q: 'O prompting Chain-of-Thought melhora a qualidade da revisão de código com IA?',
              a: 'Sim — para lógica complexa com múltiplos ramos condicionais, o prompting Chain-of-Thought (CoT) pede ao modelo que rastreie o fluxo de dados por cada caminho de execução antes de gerar descobertas. Isso revela bugs de lógica que a correspondência de padrões perde, porque o modelo deve modelar explicitamente cada caminho que um valor nulo ou tipo de entrada inesperado pode percorrer pela função — em vez de comparar o código com modelos de erros comuns. O CoT é mais valioso para funções sensíveis à segurança e gerenciamento complexo de estado; ele adiciona latência e é desnecessário para funções utilitárias simples.',
            },
            {
              q: 'Que parcela dos comentários de revisão de código com IA é realmente útil?',
              a: 'Não conseguimos confirmar um número público verificado, e a parcela varia conforme a ferramenta, o prompt e a base de código, então meça: conte a parcela de comentários de IA que seus desenvolvedores acatam ao longo de um mês. Se a maioria dos comentários é ignorada, restrinja o escopo — exclua explicitamente comentários de estilo e peça apenas descobertas de lógica, segurança e desempenho — e meça de novo.',
            },
            {
              q: 'Qual modelo de IA é melhor para revisão de código?',
              a: 'Não existe um único melhor modelo. Execute a mesma mudança de alto risco por dois ou três modelos de fornecedores diferentes e trate os problemas sinalizados por mais de um como de alta confiança. Os modelos diferem na janela de contexto (modelos frontier na nuvem oferecem cerca de 1M de tokens, aproximadamente 75.000–100.000 linhas de código; o Llama 4 Scout suporta 10M de tokens localmente), em quão bem seguem uma instrução de escopo e no custo por revisão. Teste os candidatos em pull requests anteriores seus com bugs conhecidos antes de padronizar.',
            },
            {
              q: 'Como reduzo os falsos positivos na revisão de código com IA?',
              a: 'Três técnicas: (1) delimite o prompt explicitamente — "revise apenas bugs de lógica, vulnerabilidades de segurança e regressões de desempenho; NÃO comente sobre estilo ou nomes"; (2) adicione uma instrução de ruído — "se não encontrar nada em uma categoria, escreva Nada encontrado, não adicione comentários de preenchimento"; (3) use Chain-of-Thought em funções complexas — peça ao modelo que rastreie os caminhos de execução antes de produzir descobertas. Acompanhe a parcela de comentários que os desenvolvedores acatam e restrinja o escopo se ela cair abaixo de 40%.',
            },
            {
              q: 'Como devo integrar a revisão de código com IA ao nosso pipeline CI/CD?',
              a: 'A maioria das ferramentas é instalada como um app ou bot do GitHub ou GitLab que revisa cada pull request automaticamente; o suporte de plataformas varia, então consulte a tabela comparativa acima. Execute a revisão de IA em paralelo com outras verificações (linting, testes unitários) e bloqueie merges apenas para descobertas críticas de segurança, deixando as demais como comentários consultivos a critério do desenvolvedor.',
            },
            {
              q: 'A revisão de código com IA pode detectar vulnerabilidades de segurança melhor que ferramentas SAST dedicadas?',
              a: 'Comparações de terceiros como a do sanj.dev avaliaram as ferramentas de segurança Snyk Code, Semgrep Enterprise e CodeQL com 84–92/100 em código gerado por IA (não medido pela PromptQuorum), e a análise estática por regras continua útil como barreira rápida antes do merge. Um revisor de IA traz contexto, mas a saída pode variar entre execuções. Use SAST leve e linting pela velocidade e acrescente revisão por IA em mudanças de alto risco (autenticação, pagamentos, infraestrutura).',
            },
            {
              q: 'Posso executar a revisão de código com IA localmente para código totalmente privado?',
              a: 'Sim. O Devstral Small 2 (24B, Mistral AI, download de 15 GB no Ollama) e o Llama 4 Scout (download de 67 GB, contexto de 10M) podem rodar no seu próprio hardware com o Ollama. A inferência ocorre localmente, então o código não vai para um revisor na nuvem; isso pode eliminar o tratamento por terceiros que um relatório de impacto teria de cobrir, mas confira com a equipe de segurança como os modelos são baixados e atualizados. Modelos locais menores podem deixar passar problemas que modelos maiores na nuvem encontram; teste-os em seus pull requests antigos.',
            },
            {
              q: 'Qual é a melhor ferramenta de revisão de código com IA para equipes pequenas (menos de 10 desenvolvedores)?',
              a: 'A revisão de código do GitHub Copilot é uma opção simples se a equipe já paga um plano do Copilot que a inclui; o uso é cobrado em créditos de IA. O CodeRabbit revisa repositórios públicos de graça, o Greptile Starter é gratuito para um desenvolvedor ativo, o Snyk Code Free cobre 100 testes por mês e o Qodo tem teste de 14 dias, sem plano gratuito permanente. O Promptfoo (gratuito e de código aberto) pode automatizar verificações de revisão no CI/CD. Com cobrança por revisão, acompanhe o volume de pull requests antes de definir o orçamento.',
            },
            {
              q: 'CodeRabbit vs Snyk: de qual eu preciso?',
              a: 'Eles resolvem problemas diferentes. O CodeRabbit é um revisor de pull requests que comenta lógica, design e, no Advanced, achados de segurança; o Snyk Code é um scanner de segurança, somado às análises da Snyk para dependências, contêineres e infraestrutura como código. Se só puder escolher um: Snyk para cobrir a varredura de vulnerabilidades, CodeRabbit para retorno mais rápido em cada pull request. Muitas equipes usam os dois.',
            },
            {
              q: 'A revisão de segurança da Greptile publica achados nos pull requests e quanto custa?',
              a: 'Sim. A Greptile diz que a revisão de segurança combina regras Opengrep, checagem de CVEs nas dependências e um agente de IA em cada pull request, ativada para todos os usuários. A página de preços não traz valor separado: as revisões consomem créditos de $1. Já o CodeRabbit inclui o PR Security Review no Advanced por $3 a revisão.',
            },
            {
              q: 'SonarQube vs Greptile: qual serve para repositórios privados?',
              a: 'O SonarQube aplica regras fixas de qualidade e segurança e pode bloquear um merge com um quality gate; o Greptile escreve comentários contextuais usando o seu repositório. Com código privado, veja onde a análise roda: a Greptile só oferece auto-hospedagem no Enterprise. Muitas equipes usam o motor de regras como barreira de merge e o revisor de IA como segundo leitor.',
            },
            {
              q: 'O Greptile vale a pena e quanto ruído os comentários geram?',
              a: 'A PromptQuorum não testou o Greptile. A taxa publicada de 82% conta apenas se o bug inserido foi encontrado e ignora falsos positivos e comentários de estilo, então não diz nada sobre ruído. Use os 14 dias de teste do Pro em pull requests recentes e acompanhe a parcela de comentários atendidos e os créditos gastos por revisão.',
            },
            {
              q: 'Qual é um bom prompt para revisão de código com IA?',
              a: 'Informe papel, escopo, contexto, formato de saída e uma regra contra ruído. Por exemplo: "Você é um engenheiro TypeScript sênior. Revise apenas erros de lógica, casos extremos ausentes e vulnerabilidades, não o estilo. Para cada problema, informe gravidade, linha, risco e correção. Se uma categoria não tiver problemas, escreva Nada encontrado."',
            },
          ],
        },

        sources: {
          id: 'sources',
          title: 'Fontes e leituras adicionais',
          items: [
            '[Greptile, 2025. "AI code review bug catch benchmark"](https://www.greptile.com/benchmarks) — avaliação executada pelo fornecedor com cinco ferramentas e 50 bugs inseridos de cinco repositórios de código aberto (julho de 2025); fonte das taxas de detecção de 82% / 58% / 52% / 44%',
            '[Preços do CodeRabbit](https://www.coderabbit.ai/pricing) e [limites dos planos](https://docs.coderabbit.ai/management/plans) — preço por revisão, plano Free, acesso de código aberto',
            '[Documentação de auto-hospedagem do CodeRabbit](https://docs.coderabbit.ai/self-hosted/github) — auto-hospedagem Enterprise, plataformas compatíveis, oferta para 500+ assentos, opção de provedor de LLM próprio',
            '[Documentação da CLI do CodeRabbit](https://docs.coderabbit.ai/cli) — revisão local de alterações não commitadas',
            '[README do OpenQodex](https://github.com/openqodex/openqodex) e [página de privacidade](https://github.com/openqodex/openqodex/blob/main/docs/privacy.md) — revisão gratuita de código aberto antes do push, fluxo de dados do revisor, telemetria',
            '[Preços da Greptile](https://www.greptile.com/pricing) — Starter, créditos Pro, níveis de revisão, auto-hospedagem Enterprise',
            '[Preços da Qodo](https://www.qodo.ai/pricing/) — planos Pro Team e Enterprise, teste, opções on-premises',
            '[Planos do Snyk](https://snyk.io/plans/) — limites do Snyk Code Free, Team e Enterprise',
            '[Documentação do Cursor Bugbot](https://cursor.com/docs/bugbot) — plataformas Git atendidas e cobrança',
            '[Documentação do GitHub: revisão de código do Copilot](https://docs.github.com/en/copilot/concepts/agents/code-review) — planos que incluem revisão de código e cobrança em créditos de IA',
            '[Graphite, 2025. "Effective prompt engineering for AI code reviews"](https://graphite.com/guides/effective-prompt-engineering-ai-code-reviews) — guia técnico de prompts com escopo para reduzir falsos positivos e melhorar o sinal',
            '[Sanjay, 2025. "Best AI Code Security Tools 2025: Snyk vs Semgrep vs CodeQL"](https://sanj.dev/post/ai-code-security-tools-comparison) — benchmark de terceiros de três ferramentas SAST em código gerado por IA (fonte das pontuações 92 / 87 / 84)',
            '[Khaleefulla, Sudeep e Savithri. "Automated Bug Categorization and Task Assignment System Using Artificial Intelligence" (IJERT)](https://www.ijert.org/automated-bug-categorization-and-task-assignment-system-using-artificial-intelligence-a-comprehensive-frame-work-for-enhanced-software-development-workflow-optimization) — resultados dos próprios autores: mais de 85% de precisão de classificação, 82% de precisão de prioridade, 65% menos tempo de triagem',
            '[DigitalApplied. "AI Code Review Automation: Complete Guide"](https://www.digitalapplied.com/blog/ai-code-review-automation-guide-2025) — panorama das ferramentas e números publicados por fornecedores',
            '[Revisão de segurança da Greptile](https://www.greptile.com/security-check) — tipos de análise em pull requests',
            '[Práticas de segurança da Greptile](https://www.greptile.com/security) — auto-hospedagem, provedores de LLM, recusa do treinamento de IA',
            '[Martian Code Review Bench](https://withmartian.com/post/code-review-bench-v0) — benchmark aberto de revisores de código com IA',
            '[Cursor Bugbot](https://cursor.com/bugbot) — custo médio por revisão',
            '[Grok, "Cursor is now Grok Build"](https://grok.com/news/cursor-is-now-grok-build) — controle e nome do produto',
            '[Preços da Graphite](https://graphite.com/pricing) — planos e revisões de IA',
            '[Ollama: devstral-small-2](https://ollama.com/library/devstral-small-2) e [llama4](https://ollama.com/library/llama4) — tamanhos de download e janelas de contexto',
            '**Nota:** As taxas de detecção são informadas pelos fornecedores e não foram medidas pela PromptQuorum; os preços são preços de tabela das páginas dos fornecedores acima. A revisão de código com IA é um mercado em rápida evolução — verifique os preços atuais e o suporte de plataformas nos sites dos fornecedores antes de comprar.',
          ],
        },

      },
    },

    fr: {
      designSkin: 'hub',
      theme: 'Use Cases',
      heroImage: '/images/ai-code-review-overview-hero-fr.webp',
      title: 'Révision de code par IA en 2026 : classement des outils (CodeRabbit, Greptile, Snyk) + framework de prompts',
      intro: 'Les outils de révision de code par IA ont détecté 44–82% des bugs injectés lors d\'un benchmark de juillet 2025 mené par Greptile sur 50 bugs issus de cinq dépôts open source. Considérez les chiffres publiés par les éditeurs comme indicatifs : Greptile vend l\'un des outils testés et des résultats indépendants peuvent différer. Le défi pratique est le rapport signal-bruit : les relecteurs IA peuvent noyer les constats de logique et de sécurité sous des commentaires de style, ce qui apprend aux développeurs à les ignorer. Des prompts ciblés qui privilégient la sécurité et la logique plutôt que la mise en forme sont le principal levier.',
      leadAnswerBlock: '**Dans un benchmark mené par Greptile en juillet 2025 sur 50 bugs injectés, Greptile en a détecté 82%, Cursor Bugbot 58%, GitHub Copilot 52% et CodeRabbit 44%. Ce test émanant d\'un éditeur, comparez aussi tarifs, plateformes et auto-hébergement, et essayez deux outils sur vos propres pull requests.**',
      publishDate: '2026-03-24',
      dateModified: '2026-12-22',
      toc: [
        { label: 'Points clés', anchor: 'key-takeaways' },
        { label: 'Ce que fait réellement la révision de code par IA', anchor: 'what-it-does' },
        { label: 'Comparatif des outils de révision de code par IA', anchor: 'tools' },
        { label: 'CodeRabbit vs Greptile', anchor: 'coderabbit-vs-greptile' },
        { label: 'Alternatives à Greptile', anchor: 'greptile-alternatives' },
        { label: 'Snyk et SonarQube face aux relecteurs IA', anchor: 'snyk-sonarqube' },
        { label: 'Contrôles de sécurité sur les pull requests', anchor: 'security-checks' },
        { label: 'Options auto-hébergées et avec votre propre LLM', anchor: 'self-hosted-byo' },
        { label: 'Le problème du rapport signal-bruit', anchor: 'signal-noise' },
        { label: 'Comment rédiger des prompts pour la révision de code par IA', anchor: 'prompts' },
        { label: 'Le framework de prompts de révision de code', anchor: 'framework' },
        { label: 'Révision de code par IA axée sur la sécurité', anchor: 'security' },
        { label: 'Triage des bugs par IA', anchor: 'bug-triaging' },
        { label: 'Fenêtre de contexte et couverture de la base de code', anchor: 'context' },
        { label: 'Considérations mondiales et régionales', anchor: 'regional' },
        { label: 'Comment utiliser l\'IA pour la révision de code', anchor: 'how-to' },
        { label: 'Erreurs courantes', anchor: 'common-mistakes' },
        { label: 'Lectures complémentaires', anchor: 'related-reading' },
        { label: 'FAQ', anchor: 'faq' },
        { label: 'Sources', anchor: 'sources' },
      ],
      seoTitle: 'Révision de code IA 2026 : CodeRabbit vs Greptile vs Snyk',
      metaDescription: 'CodeRabbit vs Greptile vs Snyk vs Qodo : tarifs, offres gratuites, auto-hébergement, Bitbucket et taux de détection de 44–82% annoncés par les éditeurs.',
      ogTitle: 'Révision de code par IA en 2026 : classement des outils (CodeRabbit, Greptile, Snyk) + framework de prompts',
      ogDescription: 'CodeRabbit vs Greptile vs Snyk vs Qodo : tarifs, offres gratuites, auto-hébergement et taux de détection annoncés par les éditeurs — plus le framework de prompts en 5 parties qui réduit le bruit de style.',
      twitterTitle: 'Révision de code par IA en 2026 : classement des outils + framework de prompts',
      twitterDescription: 'CodeRabbit vs Greptile vs Snyk vs Qodo : tarifs, offres gratuites, auto-hébergement et taux de détection. Framework de prompts en 5 parties inclus.',
      readTime: '13 min de lecture',
      educationalLevel: 'Intermediate',
      aboutTopics: ['Révision de code par IA', 'CodeRabbit', 'Analyse statique'],
      howToName: 'Comment utiliser l\'IA pour la révision de code',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        url: 'https://www.promptquorum.com/fr/prompt-engineering/ai-code-review',
        inLanguage: 'fr',
        headline: 'Révision de code par IA en 2026 : classement des outils (CodeRabbit, Greptile, Snyk) + framework de prompts',
        description: 'CodeRabbit, Greptile, Qodo, Cursor Bugbot, GitHub Copilot et Snyk comparés sur les tarifs, les offres gratuites, l\'auto-hébergement et les taux de détection de bugs annoncés par les éditeurs (44–82%). Inclut un framework de prompts en 5 parties pour réduire le bruit des révisions.',
        datePublished: '2026-03-24',
        dateModified: '2026-12-22',
        proficiencyLevel: 'Intermediate',
        author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com', logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' } },
        image: buildOgImageObject(OG_SLUG, 'fr'),
        keywords: ['révision de code par IA', 'outils de révision de code', 'CodeRabbit', 'Greptile', 'analyse statique', 'SAST', 'GitHub Copilot', 'prompt engineering', 'tests de sécurité'],
        mentions: [
          { '@type': 'SoftwareApplication', name: 'CodeRabbit' },
          { '@type': 'SoftwareApplication', name: 'Greptile' },
          { '@type': 'SoftwareApplication', name: 'Snyk Code' },
          { '@type': 'SoftwareApplication', name: 'GitHub Copilot' },
          { '@type': 'SoftwareApplication', name: 'Qodo' },
          { '@type': 'SoftwareApplication', name: 'Cursor Bugbot' },
          { '@type': 'SoftwareApplication', name: 'Graphite Agent' },
        ],
        about: [
          { '@type': 'Thing', name: 'Outils de révision de code par IA', description: 'Outils logiciels automatisés qui analysent les pull requests et identifient les bugs, les failles de sécurité et les problèmes de style' },
          { '@type': 'Thing', name: 'Problème du rapport signal-bruit', description: 'Le défi lié au fait que les commentaires de révision de code par IA peuvent être dominés par des problèmes de style plutôt que par des bugs de logique' },
          { '@type': 'Thing', name: 'Prompt engineering pour la révision de code', description: 'Techniques de structuration des instructions données à l\'IA pour privilégier les constats de logique et de sécurité plutôt que les commentaires de style' },
          { '@type': 'Thing', name: 'Chain-of-Thought Prompting', description: 'La méthode qui consiste à demander aux modèles d\'IA de suivre les chemins d\'exécution pas à pas avant d\'identifier les bugs' },
          { '@type': 'Thing', name: 'Automatisation de la révision de code', description: 'Intégration des outils de révision de code par IA dans les pipelines CI/CD et les workflows de pull requests' },
          { '@type': 'Thing', name: 'Protection des données dans la révision de code par IA', description: 'Points à considérer pour utiliser la révision de code par IA au regard des exigences européennes de protection des données' },
        ],
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['.article-intro', '.key-takeaways']
        }
      },
      howToSchema: {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        inLanguage: 'fr',
        name: 'Comment utiliser l\'IA pour la révision de code',
        step: [
          { '@type': 'HowToStep', position: 1, name: 'Présenter à l\'IA l\'architecture et les contraintes de la base de code' },
          { '@type': 'HowToStep', position: 2, name: 'Demander des catégories de bugs précises plutôt qu\'une révision générique' },
          { '@type': 'HowToStep', position: 3, name: 'Utiliser le Chain-of-Thought pour suivre les chemins d\'exécution' },
          { '@type': 'HowToStep', position: 4, name: 'Lancer une révision multi-modèles pour les changements à haut risque' },
          { '@type': 'HowToStep', position: 5, name: 'Traiter l\'IA comme un filtre de premier passage, pas comme l\'arbitre final' },
        ],
      },
      quickFacts: [
        '**Meilleur taux de détection dans le test mené par Greptile :** Greptile avec 82% (test réalisé par l\'éditeur, juillet 2025, 50 bugs injectés) — Cursor Bugbot 58%, GitHub Copilot 52%, CodeRabbit 44%',
        '**Des modèles de prix différents :** CodeRabbit $1 par revue en Essentials ($3 en Advanced) ; Greptile Pro $1 par crédit de revue ; Cursor Bugbot environ $1.00–$1.50 par revue ; Snyk Code Team dès $25 par mois',
        '**Options gratuites :** CodeRabbit sur les dépôts publics, plus des résumés de PR sur les dépôts privés ; Greptile Starter pour un développeur ; Snyk Code Free (100 analyses par mois)',
        '**Auto-hébergement :** uniquement dans les offres Enterprise chez CodeRabbit (500+ sièges selon sa documentation), Greptile et Qodo',
        '**Le problème du signal :** les relecteurs IA peuvent noyer les constats de logique et de sécurité sous des commentaires de style — mesurez la part de commentaires auxquels vos développeurs donnent suite',
        '**La solution :** des prompts ciblés (framework en 5 parties) orientent les commentaires vers la logique et la sécurité',
      ],
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        inLanguage: 'fr',
        name: 'Comparatif des outils de révision de code par IA en 2026',
        numberOfItems: 5,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Greptile', description: 'Taux de détection de 82% dans le benchmark de juillet 2025 de Greptile (test réalisé par l\'éditeur). Offre Starter gratuite pour un développeur ; Pro à $1 par crédit de révision. Auto-hébergement avec Enterprise.' },
          { '@type': 'ListItem', position: 2, name: 'Cursor Bugbot', description: 'Taux de détection de 58% dans le même benchmark. Facturation à l\'usage. GitHub, GitLab, Bitbucket et Azure DevOps Services.' },
          { '@type': 'ListItem', position: 3, name: 'GitHub Copilot', description: 'Taux de détection de 52% dans le même benchmark. Révision de code incluse dans Copilot Pro, Pro+, Max, Business et Enterprise ; facturée en crédits d\'IA.' },
          { '@type': 'ListItem', position: 4, name: 'CodeRabbit', description: '44 % de détection au même benchmark. $1 par revue en Essentials, $3 en Advanced. Gratuit sur les dépôts publics.' },
          { '@type': 'ListItem', position: 5, name: 'Qodo', description: 'Absent de ce benchmark. Pro Team dès $30 par mois en crédits partagés ; Enterprise ajoute le déploiement sur site et isolé.' },
        ],
      },
      sections: {

        tldr: {
          title: 'Points clés',
          isTldr: true,
          items: [
            'Lors d\'un benchmark de juillet 2025 mené par Greptile (50 bugs injectés), les relecteurs IA ont détecté 44–82% : Greptile 82%, Cursor Bugbot 58%, GitHub Copilot 52%, CodeRabbit 44% — test réalisé par l\'éditeur, donc indicatif seulement',
            'La facturation évolue vers le paiement à la revue : CodeRabbit demande $1 par revue en Essentials et $3 en Advanced, Greptile Pro $1 par crédit, Cursor Bugbot environ $1.00–$1.50 par revue en moyenne ; Snyk Code Team démarre à $25 par mois',
            'CodeRabbit relit gratuitement les dépôts publics et Greptile Starter est gratuit pour un développeur ; Qodo propose 14 jours d’essai, mais pas d’offre gratuite permanente',
            'L\'auto-hébergement est une fonctionnalité des offres Enterprise chez CodeRabbit (proposé aux clients de 500+ sièges selon sa documentation), Greptile et Qodo ; CodeRabbit auto-hébergé envoie toujours le code au fournisseur de LLM que vous configurez',
            'Les relecteurs IA peuvent noyer les constats de logique et de sécurité sous des commentaires de style ; aucun jeu de données public que nous ayons pu vérifier ne chiffre ce rapport : mesurez donc la part de commentaires auxquels les développeurs donnent suite et utilisez des prompts ciblés pour l\'augmenter',
            'Snyk Code est un scanner de sécurité (92/100 dans une comparaison tierce de 2025 portant sur trois outils de sécurité), pas un relecteur général de pull requests — utilisez-le en complément d\'un relecteur IA',
            'Le RGPD peut exiger une analyse d\'impact relative à la protection des données (article 35) avant que la révision de code par IA dans le cloud ne traite du code source qui touche à des données personnelles — consultez votre délégué à la protection des données',
            'Les modèles frontier du cloud offrent des fenêtres de contexte d\'environ 1M tokens (à peu près 75,000–100,000 lignes de code, estimation) ; le modèle open-weight Llama 4 Scout prend en charge 10M tokens en local',
          ],
        },

        definition: {
          id: 'what-it-does',
          title: 'Ce que fait réellement la révision de code par IA',
          snippets: [
            { type: 'in-one-sentence', text: 'La révision de code par IA est un filtre de premier passage qui fait ressortir les bugs de logique, les problèmes de sécurité et les écarts aux standards dès l\'ouverture d\'une pull request, afin que les relecteurs humains consacrent leur temps à la logique et à l\'architecture plutôt qu\'au nommage des variables.' },
            { type: 'in-plain-terms', text: 'Voyez-la comme un correcteur orthographique pour le code. Elle intercepte les problèmes évidents avant même qu\'un collègue ne regarde votre pull request, de sorte que la relecture humaine puisse porter sur la pertinence de l\'approche plutôt que sur un test de nullité oublié.' },
          ],
          content: [
            'Les outils de révision de code par IA analysent les pull requests, détectent les bugs de logique, signalent les failles de sécurité, font appliquer les standards de codage et génèrent des suggestions de correctifs exploitables — en quelques secondes, là où la relecture manuelle par des pairs demande des heures.',
            'La relecture de code par les pairs compte souvent parmi les tâches les plus chronophages des workflows de développement logiciel : elle oblige les ingénieurs seniors à passer de leur propre travail à l\'évaluation du code des autres. Les outils de révision de code par IA s\'intègrent directement dans les pipelines CI/CD et les workflows de pull requests — GitHub, GitLab, Bitbucket et Azure DevOps — et commencent à analyser le code dès l\'ouverture d\'une PR, sans attendre qu\'un relecteur humain se libère.',
          ],
        },

        toolComparison: {
          id: 'tools',
          title: 'Outils de révision de code par IA : lequel utiliser',
          content: [
            'Lors d\'un benchmark de juillet 2025 mené par Greptile sur 50 bugs injectés, Greptile a détecté 82%, Cursor Bugbot 58%, GitHub Copilot 52% et CodeRabbit 44% (paramètres par défaut, offres hébergées). Greptile vend l\'un des outils testés et des résultats indépendants peuvent différer : lisez ces chiffres comme indicatifs, pas comme un verdict.',
            'CodeRabbit facture désormais les nouveaux clients à la revue : Essentials coûte $1 par revue (jusqu’à 25 fichiers), Advanced $3 (jusqu’à 50 fichiers), et Enterprise puise dans un budget engagé. Les dépôts publics sont relus gratuitement, et l’offre Free fournit aux dépôts privés des résumés de PR ainsi que des revues dans l’IDE et la CLI. Les abonnements par siège déjà souscrits conservent leurs tarifs ($24 par développeur et par mois pour Essentials en facturation annuelle).',
            'Greptile Starter est gratuit pour un développeur actif (50 crédits par mois). Pro n’a pas de frais par siège : un crédit coûte $1, une revue Base en consomme 1, une revue Plus 3 et une revue Apex 10. Qodo Pro Team démarre à $30 par mois pour 2 000 crédits partagés (environ 19 revues de PR selon Qodo) et n’a pas d’offre gratuite permanente. La revue de code de GitHub Copilot est disponible avec Copilot Pro, Pro+, Max, Business et Enterprise (pas Copilot Free) et consomme des crédits d’IA — GitHub indique des moyennes d’environ $0.25 (Lite), $1.50 (Balanced) et $10 (Max) par revue, plus des minutes GitHub Actions.',
          ],
          columns: ['Outil', 'Taux de détection (test éditeur)', 'Plateformes Git', 'Auto-hébergement', 'Prix catalogue'],
          rows: [
            { 'Outil': '[Greptile](https://www.greptile.com)', 'Taux de détection (test éditeur)': '82%', 'Plateformes Git': 'GitHub, GitLab, Bitbucket, Cursor Origin', 'Auto-hébergement': 'Enterprise', 'Prix catalogue': 'Starter gratuit ; Pro $1 par crédit' },
            { 'Outil': '[Cursor Bugbot](https://cursor.com/bugbot)', 'Taux de détection (test éditeur)': '58%', 'Plateformes Git': 'GitHub, GitLab, Bitbucket, Azure DevOps', 'Auto-hébergement': 'Git auto-hébergé pris en charge', 'Prix catalogue': 'À l’usage, env. $1.00–$1.50 par revue' },
            { 'Outil': '[GitHub Copilot](https://github.com/features/copilot)', 'Taux de détection (test éditeur)': '52%', 'Plateformes Git': 'GitHub', 'Auto-hébergement': 'Non', 'Prix catalogue': 'Inclus dans les offres payantes ; facturation en crédits d\'IA' },
            { 'Outil': '[CodeRabbit](https://www.coderabbit.ai)', 'Taux de détection (test éditeur)': '44%', 'Plateformes Git': 'GitHub, GitLab, Azure DevOps, Bitbucket', 'Auto-hébergement': 'Enterprise (500+ sièges)', 'Prix catalogue': '$1 par revue (Essentials), $3 (Advanced)' },
            { 'Outil': '[Qodo](https://www.qodo.ai)', 'Taux de détection (test éditeur)': 'Non testé', 'Plateformes Git': 'GitHub, GitLab, Bitbucket, Azure', 'Auto-hébergement': 'Enterprise (sur site)', 'Prix catalogue': 'Pro Team dès $30/mois (crédits)' },
            { 'Outil': '[Snyk Code](https://snyk.io)', 'Taux de détection (test éditeur)': 'Non testé', 'Plateformes Git': 'Via les intégrations SCM', 'Auto-hébergement': 'Non précisé', 'Prix catalogue': 'Gratuit ; Team dès $25/mois' },
            { 'Outil': 'SAST traditionnel', 'Taux de détection (test éditeur)': 'Non testé', 'Plateformes Git': 'Variable', 'Auto-hébergement': 'Variable', 'Prix catalogue': 'Variable' },
          ],
          tableFormat: true,
          callouts: [
            { type: 'info', label: 'Provenance', text: 'Taux de détection : benchmark réalisé par Greptile, juillet 2025, non mesuré par PromptQuorum. Les prix catalogue proviennent des pages tarifaires des éditeurs ; les offres changent souvent, confirmez donc avant tout achat.' },
          ],
        },

        vsComparison: {
          id: 'coderabbit-vs-greptile',
          title: 'CodeRabbit vs Greptile : tarifs, plateformes et détection comparés',
          content: [
            'CodeRabbit et Greptile facturent les nouveaux clients à l’usage : CodeRabbit à la revue ($1 en Essentials, $3 en Advanced), Greptile au crédit ($1, les revues plus poussées en consomment davantage). Dans le benchmark de Greptile de juillet 2025, Greptile a trouvé 82 % des bugs injectés et CodeRabbit 44 %.',
            'Cet écart vient d’un test mené par l’éditeur avec les réglages par défaut, qui ne notait que la détection du bug connu, pas les faux positifs : il ne prédit donc pas les résultats sur votre code. Le coût dépend de la taille de la PR et de la profondeur de la revue : CodeRabbit compte des revues supplémentaires pour les grosses PR et les nouvelles passes, tandis que Greptile facture davantage de crédits en Plus et Apex.',
            'Qodo est une troisième option : Pro Team démarre à $30 par mois pour 2 000 crédits partagés, avec 14 jours d’essai et sans offre gratuite permanente. Il prend en charge GitHub, GitLab, Bitbucket et Azure DevOps.',
            'Pour un test qu’aucun de ces deux éditeurs n’a mené, Martian publie le [Code Review Bench](https://withmartian.com/post/code-review-bench-v0) open source, avec des vues hors ligne et en ligne actualisées. CodeRabbit et Greptile l’ont chacun cité à leur avantage à des dates différentes : consultez vous-même le classement en cours.',
          ],
          columns: ['Critère', 'CodeRabbit', 'Greptile'],
          rows: [
            { 'Critère': 'Taux de détection (test Greptile)', 'CodeRabbit': '44%', 'Greptile': '82%' },
            { 'Critère': 'Offre gratuite', 'CodeRabbit': 'Dépôts publics gratuits ; résumés en privé', 'Greptile': 'Starter : 1 développeur, 50 crédits/mois' },
            { 'Critère': 'Prix d\'entrée payant', 'CodeRabbit': '$1/revue ; $3 en Advanced', 'Greptile': '$1 par crédit, sans frais par siège' },
            { 'Critère': 'Essai', 'CodeRabbit': '14 jours d’Advanced, sans carte', 'Greptile': '14 jours (Pro)' },
            { 'Critère': 'Plateformes Git', 'CodeRabbit': 'GitHub, GitLab, Azure DevOps, Bitbucket', 'Greptile': 'GitHub, GitLab, Bitbucket, Cursor Origin' },
            { 'Critère': 'Auto-hébergement', 'CodeRabbit': 'Enterprise (500+ sièges)', 'Greptile': 'Enterprise' },
            { 'Critère': 'Fournisseur LLM personnel', 'CodeRabbit': 'Documenté (auto-hébergé)', 'Greptile': 'Oui (auto-hébergé)' },
          ],
          tableFormat: true,
        },

        alternatives: {
          id: 'greptile-alternatives',
          title: 'Alternatives à Greptile : CodeRabbit, Qodo, Cursor Bugbot, Copilot et Graphite',
          content: [
            'Les alternatives les plus proches de Greptile sont CodeRabbit, Qodo, Cursor Bugbot, GitHub Copilot code review et Graphite Agent. Choisissez selon la plateforme Git, selon le modèle tarifaire (sièges, crédits ou usage) et selon le déploiement (cloud ou auto-hébergé), pas selon un seul benchmark.',
          ],
          items: [
            '**CodeRabbit** — facturation à la revue ($1 Essentials, $3 Advanced), gratuit sur les dépôts publics, auto-hébergement en Enterprise. 44 % au test de Greptile.',
            '**Qodo** — Pro Team dès $30 par mois en crédits partagés, 14 jours d’essai ; GitHub, GitLab, Bitbucket et Azure DevOps ; Enterprise ajoute le déploiement sur site ou isolé, Gerrit et vos propres clés LLM. Absent du test de Greptile.',
            '**Cursor Bugbot** — à l’usage, environ $1.00–$1.50 par revue en moyenne ; GitHub, GitLab, Bitbucket et Azure DevOps Services, y compris GitHub Enterprise Server, GitLab auto-hébergé et Bitbucket Data Center. 58 % au test de Greptile. Cursor appartient à SpaceX depuis août 2026 et son application s’appelle désormais Grok Build.',
            '**GitHub Copilot code review** — inclus dans Copilot Pro, Pro+, Max, Business et Enterprise, facturé en crédits d\'IA (environ $0.25 à $10 par révision selon le niveau d\'effort). A détecté 52% lors du test de Greptile.',
            '**Graphite Agent** — le relecteur IA de Graphite ; son offre Team annonce des revues IA illimitées à $40 par utilisateur et par mois (facturation annuelle). Cursor a annoncé le rachat de Graphite le 19 décembre 2025.',
          ],
        },

        snykSonar: {
          id: 'snyk-sonarqube',
          title: 'Snyk et SonarQube analysent les vulnérabilités ; les relecteurs IA lisent la pull request',
          content: [
            'Snyk Code est un scanner de sécurité, pas un relecteur général de pull requests : il signale des vulnérabilités comme les injections et les identifiants codés en dur dans l\'IDE, les pull requests et la CI, tandis que CodeRabbit, Greptile ou Qodo commentent la logique, les cas limites et la conception dans le diff. La plupart des équipes utilisent un outil de chaque type.',
            'Offres Snyk Code ([snyk.io/plans](https://snyk.io/plans)) : Free couvre 100 analyses Snyk Code par mois ; Team démarre à $25 par mois pour les équipes jusqu’à 10 développeurs (1 000 analyses par mois), et des guides tarifaires tiers décrivent une facturation par développeur contributeur : vérifiez le total avant de payer ; Enterprise fonctionne par crédits. Les deux offres couvrent aussi les dépendances open source, les conteneurs et l’infrastructure as code. La page des offres ne mentionne ni résumés de PR ni revue de code par IA.',
            'SonarQube relève principalement de l\'analyse statique à base de règles : il applique des règles fixes de qualité et de sécurité et fait respecter des quality gates, ce qui est déterministe et reproductible. Un relecteur LLM ajoute des commentaires contextuels, mais ses résultats peuvent varier d\'une exécution à l\'autre : utilisez donc le moteur de règles comme barrière de merge et le relecteur IA comme lecteur supplémentaire.',
          ],
        },

        securityChecks: {
          id: 'security-checks',
          title: 'Sécurité des pull requests : Greptile vs CodeRabbit vs Qodo vs Snyk',
          content: [
            'Greptile et CodeRabbit ajoutent tous deux une revue de sécurité aux pull requests, mais la proposent différemment : Greptile l’active par défaut, CodeRabbit inclut PR Security Review dans Advanced et Enterprise. PromptQuorum n’a testé aucune de ces deux fonctions, et nous n’avons trouvé aucun benchmark indépendant comparant leur détection des vulnérabilités.',
            'Vérifiez le traitement des données avant de connecter du code privé. Greptile indique pouvoir entraîner des modèles sur des données clients anonymisées du cloud, sauf si un administrateur le désactive dans Data & Privacy ; voir sa [page sécurité](https://www.greptile.com/security). Pour comparer équitablement, ouvrez dans chaque outil les mêmes anciennes pull requests touchant à l’authentification, à la facturation ou aux analyseurs, et comptez les constats que vos développeurs traiteraient.',
          ],
          columns: ['Outil', 'Ce qui est analysé', 'Facturation'],
          rows: [
            { 'Outil': '[Greptile](https://www.greptile.com/security-check)', 'Ce qui est analysé': 'Règles Opengrep, CVE des dépendances, agent IA', 'Facturation': 'Pas de prix séparé ; crédits de revue' },
            { 'Outil': '[CodeRabbit](https://www.coderabbit.ai/pricing)', 'Ce qui est analysé': 'Gravité, accessibilité, blocage du merge', 'Facturation': 'Advanced ($3 par revue) ; Deep Scan en sus' },
            { 'Outil': '[Qodo](https://www.qodo.ai)', 'Ce qui est analysé': 'Agents pour erreurs critiques et règles', 'Facturation': 'Inclus dans les revues à crédits' },
            { 'Outil': '[Snyk Code](https://snyk.io/plans/)', 'Ce qui est analysé': 'Code, dépendances, conteneurs, IaC', 'Facturation': 'Offre gratuite ; Team dès $25 par mois' },
          ],
          tableFormat: true,
        },

        selfHosted: {
          id: 'self-hosted-byo',
          title: 'Options auto-hébergées, sur site et avec votre propre LLM',
          content: [
            'L\'auto-hébergement est une fonctionnalité des offres Enterprise chez les trois éditeurs qui le documentent — CodeRabbit, Greptile et Qodo — et aucun ne le propose dans une offre en libre-service. Pour un code qui ne doit jamais quitter votre infrastructure, exécutez un modèle open-weight en local — voir [Meilleurs LLM locaux pour la révision de code](/fr/local-llms/best-local-llms-code-review).',
          ],
          items: [
            '**CodeRabbit** — Enterprise uniquement ; la documentation indique qu\'il est proposé aux clients de 500+ sièges et qu\'il s\'exécute sous forme d\'image de conteneur avec GitHub Enterprise Server, GitLab auto-hébergé, Azure DevOps ou Bitbucket Data Center. CodeRabbit auto-hébergé envoie toujours les prompts de révision et le code source au fournisseur de LLM que vous configurez, et la documentation indique que vous pouvez connecter votre propre fournisseur ou compte LLM.',
            '**Greptile** — Enterprise uniquement (« self-host in your own infrastructure »), via Docker Compose ou Helm ; vous configurez le fournisseur de LLM. Hôtes pris en charge notamment : GitHub Enterprise, GitLab Self-Managed, Bitbucket Data Center, Gitea et Perforce.',
            '**Qodo** — Enterprise ajoute le SaaS à locataire unique, le déploiement sur site ou isolé, la prise en charge de Gerrit et vos propres clés LLM.',
            '**CodeRabbit CLI** — révise les modifications locales non commitées avant qu\'une pull request n\'existe. Elle s\'authentifie auprès du backend de CodeRabbit et la page de documentation que nous avons consultée n\'indique pas si le code analysé reste sur votre machine : elle ne remplace donc pas une révision entièrement locale.',
            '**OpenQodex** — libre sous licence Apache 2.0 et gratuit à exécuter sur votre machine, dans votre propre CI ou sur votre propre serveur ; il n\'a ni serveur ni compte propres. Des scanners tournent d\'abord, puis un processus Claude Code ou Codex distinct, sous votre propre session (ou un modèle avec votre propre clé d\'API), relit la modification avant le push ; ce relecteur envoie quand même la modification à son service de modèles. Édité par Qodex, pas par Qodo ; le projet se dit antérieur à la 1.0. [Notre test](/fr/power-local-llm/openqodex-review).',
          ],
        },

        signalToNoise: {
          id: 'signal-noise',
          title: 'Pourquoi le rapport signal-bruit pose-t-il problème dans la révision de code par IA ?',
          content: [
            'Les outils de révision de code par IA peuvent produire beaucoup de commentaires de style tout en manquant des bugs critiques (ils en ont détecté 44–82% dans le test de l’éditeur ci-dessus), ce qui crée un problème de volume de commentaires pouvant entraîner l\'effondrement de l\'adoption par les développeurs.',
            'Les guides sectoriels rapportent couramment que les relecteurs IA produisent beaucoup de commentaires de style, de duplication et de couverture de tests par rapport aux constats de logique et de sécurité. Nous n\'avons pas pu vérifier de jeu de données public qui chiffre ce rapport ; mesurez-le donc vous-même : la part des commentaires de l\'IA auxquels vos développeurs donnent suite est le chiffre qui compte. Les outils dont les commentaires sont surtout ignorés apprennent aux ingénieurs à ignorer tous les retours, y compris les constats critiques.',
            'Une cause probable tient aux données d\'entraînement : les modèles voient bien plus de variations de style que d\'erreurs de logique dans les bases de code sur lesquelles ils apprennent ; ils font donc ressortir ce qui est fréquent, pas ce qui compte le plus.',
            'Un prompt engineering qui demande au modèle de privilégier la logique et la sécurité plutôt que le style est le principal levier pour modifier ce mélange ; ajustez le prompt, puis mesurez à nouveau le taux d\'action.',
            '**En une phrase :** les outils de révision de code par IA peuvent générer surtout des commentaires de style — des prompts ciblés et un taux d\'action suivi gardent visibles les constats de logique et de sécurité.',
          ],
          callouts: [
            { type: 'warning', label: 'Avertissement', text: 'Les équipes qui déploient la révision de code par IA sans cibler les prompts risquent un effondrement de l\'adoption par les développeurs. Les ingénieurs se mettent à ignorer TOUS les commentaires — y compris les constats de sécurité critiques — lorsque la plupart des commentaires sont du bruit. Configurez toujours des priorités de révision explicites avant le déploiement auprès de l\'équipe.' },
          ],
        },

        promptStructure: {
          id: 'prompts',
          title: 'Comment rédiger des prompts pour la révision de code par IA',
          content: [
            'Des prompts ciblés et riches en contexte — précisant le langage, le framework, les priorités de révision et le format de sortie — réduisent les faux positifs et améliorent la qualité du signal ; des prompts vagues comme « révise ce code » produisent une sortie générique et très bruyante.',
            'Le prompt engineering est la pratique qui consiste à structurer les instructions données à l\'IA pour contraindre et orienter la sortie du modèle. Pour la révision de code, l’une des variables les plus importantes est un périmètre explicite : lorsque vous indiquez précisément au modèle quelles classes de problèmes privilégier, il produit moins de commentaires de style et davantage de constats de logique et de sécurité.',
          ],
          image: '/images/code-review-workflow-fr.svg',
          imageCaption: 'Workflow de révision de code par IA : ajouter le contexte de la fonction, cibler la revue, trier les résultats.',
        },

        promptFramework: {
          id: 'framework',
          title: 'Qu\'est-ce que le framework de prompts de révision de code ?',
          content: [
            'Utilisez cette structure pour toute demande de révision de code par IA :',
            '**En termes simples :** le framework est un modèle en cinq parties (rôle, périmètre, contexte, format de sortie, consigne anti-bruit) qui transforme des demandes de révision de code vagues en prompts structurés produisant des résultats plus ciblés, en limitant explicitement ce sur quoi l\'IA doit se concentrer.',
          ],
          items: [
            '**Rôle** — « Tu es un ingénieur logiciel senior spécialisé dans la sécurité de [langage/framework]. »',
            '**Périmètre** — « Révise uniquement : (1) les bugs de logique, (2) les cas limites manquants, (3) les failles de sécurité, (4) les régressions de performance. Ne commente PAS le style, le nommage ni la mise en forme. »',
            '**Contexte** — « Langage : TypeScript. Framework : Next.js 14. Ce endpoint traite des données d\'utilisateurs authentifiés — considère toutes les entrées comme non fiables. »',
            '**Format de sortie** — « Pour chaque problème : indique la gravité (Critique / Élevée / Moyenne), cite la ligne concernée, explique le risque et fournis un extrait de code corrigé. »',
            '**Consigne anti-bruit** — « Si tu ne trouves rien dans une catégorie, indique \'Aucun problème trouvé\' — n\'ajoute pas de commentaires de remplissage. »',
          ],
          callouts: [
            { type: 'pro-tip', label: 'Astuce', text: 'L’une des lignes les plus utiles à ajouter à n\'importe quel prompt de révision de code par IA est : « Ne commente PAS le style, le nommage ni la mise en forme. » Cette seule contrainte réduit le bruit des commentaires et oriente le modèle vers les bugs de logique et les problèmes de sécurité — les constats qui empêchent réellement les incidents en production.' },
          ],
        },

        badGoodPrompts: {
          title: 'Quelle est la différence entre un mauvais et un bon prompt de révision de code ?',
          content: ['**[Mauvais prompt]**'],
          blockquote: 'Révise ce code.',
        },

        goodPrompt: {
          title: 'À quoi ressemble un bon prompt de révision de code ?',
          content: ['**[Bon prompt]**'],
          blockquote: 'Tu es un ingénieur TypeScript senior spécialisé dans la sécurité. Révise la route d\'API Next.js suivante pour : (1) les risques de contournement d\'authentification, (2) les vecteurs d\'injection SQL ou NoSQL, (3) la validation d\'entrée manquante, (4) les promesses rejetées non gérées. Ne commente pas le style ni le nommage des variables. Pour chaque problème trouvé : indique la gravité (Critique / Élevée / Moyenne), cite la ligne, explique pourquoi il est exploitable et fournis une version corrigée. Si aucun problème n\'existe dans une catégorie, écris \'Aucun problème trouvé.\'',
        },

        promptOutcome: {
          content: [
            'Le prompt structuré produit un rapport de sécurité prêt pour le triage. Par exemple, le prompt ouvert peut renvoyer une douzaine de commentaires sur le nommage des variables et un constat de sécurité noyé que l\'ingénieur ne lit jamais.',
          ],
        },

        chainOfThought: {
          title: 'Comment le Chain-of-Thought améliore-t-il la révision de logique complexe ?',
          content: [
            'Le prompting Chain-of-Thought (CoT) — demander au modèle de suivre le flux de données dans chaque fonction avant de formuler ses constats — fait ressortir des bugs de logique que la révision en une seule étape manque, car le modèle doit modéliser explicitement le chemin d\'exécution au lieu de le comparer à des signatures d\'erreurs courantes.',
            'Utilisez cette extension pour toute fonction à logique conditionnelle complexe : « Avant d\'identifier les bugs : suis les données d\'entrée dans chaque branche de cette fonction, pas à pas. Identifie chaque chemin où une valeur nulle, une chaîne vide ou un type inattendu pourrait se propager. Puis liste chaque chemin qui aboutit à un état non géré. »',
          ],
        },

        security: {
          id: 'security',
          title: 'Comment réaliser une révision de code par IA axée sur la sécurité ?',
          content: [
            'Les outils SAST (Static Application Security Testing) assistés par IA, entraînés sur des jeux de données de vulnérabilités réelles, ont obtenu 84–92 sur 100 sur du code généré par IA dans une comparaison tierce de 2025 (non mesurée par PromptQuorum).',
            'L\'analyse statique à base de règles applique des motifs fixes, tandis que les outils assistés par IA raisonnent aussi sur l\'interaction entre les chemins de code. Les deux sont complémentaires, c\'est pourquoi de nombreuses équipes utilisent un moteur de règles comme barrière de merge et, à ses côtés, un relecteur IA ou un scanner.',
            'Trois outils axés sur la sécurité, notés dans une comparaison tierce de 2025 portant sur du code généré par IA (sanj.dev ; non mesurée par PromptQuorum) :',
          ],
          columns: ['Outil', 'Score (tiers)', 'Faux positifs (selon la source)', 'Idéal pour'],
          rows: [
            { 'Outil': '[Snyk Code + DeepCode AI](https://snyk.io)', 'Score (tiers)': '92/100', 'Faux positifs (selon la source)': '8 %', 'Idéal pour': 'Équipes qui livrent chaque jour avec intégration IDE' },
            { 'Outil': '[Semgrep Enterprise](https://semgrep.dev)', 'Score (tiers)': '87/100', 'Faux positifs (selon la source)': '12 %', 'Idéal pour': 'Policy-as-code ; packs de règles YAML personnalisés' },
            { 'Outil': '[GitHub Advanced Security (CodeQL)](https://codeql.github.com)', 'Score (tiers)': '84/100', 'Faux positifs (selon la source)': '5 %', 'Idéal pour': 'Organisations centrées sur GitHub ; couverture sémantique approfondie' },
          ],
          tableFormat: true,
          image: '/images/code-review-security-steps-fr.svg',
          imageCaption: 'Quatre catégories de sécurité pour les prompts de revue de code IA : injection, authentification, secrets, logique métier.',
        },

        securityDetails: {
          content: [
            'Snyk Code détecte en temps réel les injections SQL, le cross-site scripting (XSS), les paramètres cryptographiques par défaut faibles et les identifiants codés en dur pendant que les développeurs écrivent le code — avant même l\'ouverture d\'une PR. CodeQL réalise une analyse sémantique à l\'aide d\'un arbre syntaxique abstrait (AST), ce qui lui permet de détecter des chaînes de vulnérabilités complexes en plusieurs étapes que les outils de reconnaissance de motifs manquent.',
          ],
        },

        bugTriaging: {
          id: 'bug-triaging',
          title: 'Qu\'est-ce que le triage de bugs par IA ?',
          content: [
            'Le triage de bugs assisté par IA classe les bugs par gravité, prédit leur impact en production et oriente les tickets vers le bon ingénieur, ce qui réduit le temps que les ingénieurs passent à débattre des priorités.',
            'Le triage de bugs par IA est l\'étape qui suit la détection. Dans un article de Khaleefulla, Sudeep et Savithri ([IJERT](https://www.ijert.org/automated-bug-categorization-and-task-assignment-system-using-artificial-intelligence-a-comprehensive-frame-work-for-enhanced-software-development-workflow-optimization)), les auteurs rapportent plus de 85% de précision dans la classification des bugs, 82% de précision dans la prédiction des priorités et une réduction de 65% du temps de triage moyen pour leur système. Ce sont les résultats des auteurs eux-mêmes, non mesurés par PromptQuorum.',
            'Le gain provient surtout d\'une classification et d\'un routage plus rapides plutôt que de corrections plus rapides. Les conventions de gravité diffèrent d\'un projet à l\'autre : la précision rapportée pour un système peut donc ne pas se transposer au vôtre ; faites un pilote sur votre propre backlog avant de vous y fier.',
          ],
          callouts: [
            { type: 'info', label: 'Le saviez-vous', text: 'Le gain de temps du triage par IA ne vient pas de corrections plus rapides, mais d\'une classification et d\'un routage plus rapides. Les ingénieurs passent moins de temps à débattre des priorités et davantage à résoudre les problèmes qui comptent.' },
          ],
        },

        contextWindow: {
          id: 'context',
          title: 'Pourquoi la taille de la fenêtre de contexte détermine-t-elle la couverture de la base de code ?',
          content: [
            'La fenêtre de contexte d\'un modèle détermine la quantité de code qu\'il peut analyser simultanément — la différence entre réviser un seul fichier, un diff de PR complet ou un dépôt entier détermine quels bugs sont détectables.',
            'Les modèles frontier du cloud offrent désormais des fenêtres de contexte d\'environ 1M tokens, et les modèles open-weight comme Llama 4 Scout atteignent 10M tokens en local, sans qu\'aucun code ne quitte votre infrastructure. Les chiffres en lignes de code sont des estimations à environ 10–13 tokens par ligne ; consultez la documentation de chaque éditeur pour connaître sa limite actuelle.',
          ],
          columns: ['Classe de modèle', 'Fenêtre de contexte', 'Lignes de code (estimation)', 'Cas d\'usage'],
          rows: [
            { 'Classe de modèle': 'Modèles frontier du cloud', 'Fenêtre de contexte': 'Environ 1M tokens', 'Lignes de code (estimation)': '~75,000–100,000 lignes', 'Cas d\'usage': 'Révision de PR sur un projet entier' },
            { 'Classe de modèle': 'Llama 4 Scout (local, Meta)', 'Fenêtre de contexte': '10M tokens', 'Lignes de code (estimation)': '~750,000–1,000,000 lignes', 'Cas d\'usage': 'Plus grand contexte, entièrement privé' },
          ],
          tableFormat: true,
        },

        globalContext: {
          id: 'regional',
          title: 'Comment les réglementations régionales affectent-elles la révision de code par IA ?',
          content: [
            'Les entreprises européennes qui envoient du code source à des API d\'IA externes peuvent avoir besoin d\'une analyse d\'impact relative à la protection des données (AIPD) au titre de l\'article 35 du RGPD avant le déploiement, en particulier lorsque le code ou les données qu\'il touche impliquent le traitement de données personnelles. Le RGPD et le règlement européen sur l\'IA peuvent s\'appliquer en même temps à la révision de code assistée par IA lorsque des données personnelles sont traitées : impliquez donc votre délégué à la protection des données avant le déploiement. Ce sont des informations générales, pas un avis juridique ; confirmez les exigences auprès de votre délégué à la protection des données ou de votre conseil juridique.',
            'Pour les équipes de l\'UE, CodeRabbit propose un déploiement auto-hébergé dans son offre Enterprise (500+ sièges selon sa documentation), même si l\'agent auto-hébergé envoie toujours les prompts et le code au fournisseur de LLM que vous configurez. Les modèles open-weight, dont ceux de Mistral AI (France), peuvent être exécutés en local via Ollama pour les équipes qui doivent garder leur code hors des clouds tiers.',
            'Les équipes en Chine peuvent utiliser des modèles à poids ouverts comme Qwen3 (Alibaba) et DeepSeek, déployés en local pour la revue de code ; tous deux gèrent les commentaires et la documentation en chinois, ce qui compte pour les bases de code multilingues. Les équipes au Japon soumises aux lignes directrices du METI sur la gouvernance des données peuvent exécuter en local, via Ollama, des workflows de revue avec Llama 4 Scout ou Llama 3.3 — Llama 4 Scout y représente un téléchargement de 67 Go et exige la mémoire correspondante — afin que le code n’atteigne pas d’API externe.',
          ],
        },

        relatedReading: {
          title: 'Lectures complémentaires',
          items: [
            '[Écrire un meilleur code avec l\'IA](/fr/prompt-engineering/write-better-code-with-ai) — comment structurer des prompts de génération de code qui produisent un code facile à réviser',
            '[Qu\'est-ce que le prompt engineering ?](/fr/prompt-engineering/what-is-prompt-engineering) — techniques fondamentales pour rédiger des instructions structurées pour l\'IA',
            '[Limites de l\'IA — ce que les LLM ne savent pas faire](/fr/prompt-engineering/ai-limitations-what-llms-cant-do) — la raison architecturale pour laquelle la révision de code par IA produit des faux positifs et manque des bugs dépendants du contexte',
            '[Chain-of-Thought Prompting](/fr/prompt-engineering/chain-of-thought-prompting) — la technique de raisonnement utilisée pour suivre les chemins d\'exécution et détecter les bugs de logique complexes',
            '[Injection de prompt et sécurité](/fr/prompt-engineering/prompt-injection-and-security) — vulnérabilités de sécurité dans les workflows de développement assistés par IA, y compris la manipulation de la révision de code',
            '[RAG expliqué](/fr/prompt-engineering/rag-explained) — comment les outils qui indexent toute la base de code, comme Greptile, utilisent la récupération pour dépasser les limites de contexte des modèles',
            '[Meilleurs LLM locaux pour la révision de code](/fr/local-llms/best-local-llms-code-review) — alternatives locales pour la révision de code privé',
            '[Meilleurs LLM locaux pour le code](/fr/local-llms/best-local-llms-for-coding) — Kimi K2.6, Qwen 3.6, Devstral classés pour les tâches de programmation',
            '[Constrained Prompting](/fr/prompt-engineering/constrained-prompting) — la technique derrière la consigne « ne commente PAS le style »',
          ],
        },
        howToStart: {
          id: 'how-to',
          title: 'Comment utiliser l\'IA pour la révision de code',
          numberedItems: [
            '**Présentez à l\'IA l\'architecture, les conventions de nommage et les contraintes de votre base de code avant de lui demander de réviser du code.** Fournissez un court document de contexte : \'Ceci est une application Next.js. Nous utilisons le mode strict de TypeScript, aucun type `any`, tous les composants doivent avoir du JSDoc, tous les endpoints d\'API doivent avoir une limitation de débit.\' Sans cela, l\'IA formule des commentaires génériques qui passent à côté des problèmes propres au projet.',
            '**Demandez à l\'IA de vérifier des catégories de bugs précises : sécurité, performance, logique, cohérence.** Au lieu de \'révise ce code\', demandez : \'Révise les vulnérabilités de sécurité (entrées, authentification, exposition de données), puis vérifie si ce motif correspond à notre gestion d\'erreurs établie.\' Des questions précises produisent des retours plus ciblés et plus utiles.',
            '**Utilisez le prompting Chain-of-Thought (CoT) : demandez au modèle de suivre l\'exécution avant de formuler ses retours.** Pour les fonctions complexes, demandez \'Suis l\'exécution pour l\'entrée X, puis identifie les erreurs de logique.\' Cela rend le raisonnement de l\'IA transparent et permet de repérer des bugs subtils que les humains pourraient manquer.',
            '**Utilisez la révision de code multi-modèles pour les changements à haut risque (authentification, paiements, infrastructure).** Soumettez le même code à trois modèles de fournisseurs différents. Lorsque les trois signalent le même problème, c\'est un signal fort. Lorsqu\'un seul modèle détecte quelque chose, enquêtez avec soin.',
            '**Traitez l\'IA comme un filtre de premier passage, pas comme l\'arbitre final.** L\'IA excelle à repérer les bugs évidents (retours manquants, types incompatibles, motifs d\'injection SQL) mais peut manquer des problèmes propres au contexte (implications de performance, problèmes de passage à l\'échelle, conventions d\'équipe). Faites toujours relire par un humain les retours issus de l\'IA.',
          ],
        },

        commonMistakes: {
          id: 'common-mistakes',
          title: 'Erreurs courantes dans la révision de code par IA',
          mistakes: [
            {
              mistake: 'Déployer la révision par IA avec les paramètres par défaut et sans personnaliser les prompts.',
              problem: 'La révision par IA par défaut peut produire surtout des commentaires de style. Les développeurs se mettent à ignorer tous les commentaires. Les constats de sécurité critiques sont noyés.',
              fix: 'Utilisez le framework de prompts en 5 parties. Excluez explicitement le style et le nommage. Limitez le périmètre à la logique, à la sécurité et à la performance.',
            },
            {
              mistake: 'Utiliser la révision de code par IA comme unique niveau de relecture.',
              problem: 'Les relecteurs IA ont détecté 44–82% des bugs injectés dans le benchmark de juillet 2025 de Greptile — pas 100%. Les problèmes dépendants du contexte (implications de passage à l\'échelle, conventions d\'équipe, erreurs de logique métier) exigent un jugement humain.',
              fix: 'L\'IA est le filtre de premier passage. Les relecteurs humains se concentrent sur l\'architecture, la logique métier et les bugs que l\'IA manque.',
            },
            {
              mistake: 'Réviser uniquement les diffs de PR sans contexte de la base de code.',
              problem: 'Les bugs causés par des interactions entre fichiers sont invisibles pour les outils qui ne voient que les lignes modifiées. Une modification de fonction qui casse un appelant dans un autre fichier ne sera pas détectée.',
              fix: 'Consultez la documentation de chaque éditeur pour savoir quelle part du contexte du dépôt il utilise. Privilégiez les outils qui indexent tout le dépôt pour les changements à haut risque et réservez la révision centrée sur le diff aux PR à faible risque.',
            },
            {
              mistake: 'Ne pas mesurer le taux d\'action des développeurs sur les commentaires de l\'IA.',
              problem: 'Sans suivre le pourcentage de commentaires de l\'IA auxquels les développeurs donnent suite, vous ne pouvez pas savoir si l\'outil apporte de la valeur ou du bruit. Les équipes supposent que la révision par IA fonctionne alors qu\'elle peut déjà avoir échoué.',
              fix: 'Suivez le taux d\'action chaque mois. Sous 40%, resserrez le périmètre du prompt. Sous 20%, l\'outil ne produit que du bruit — reconfigurez-le ou remplacez-le.',
            },
          ],
        },

        faq: {
          id: 'faq',
          title: 'FAQ sur la révision de code par IA',
          faqs: [
            {
              q: 'Quel est l\'outil de révision de code par IA le plus précis en 2026 ?',
              a: 'Aucun outil n\'est le plus précis dans tous les tests. Lors d\'un benchmark de juillet 2025 mené par Greptile sur 50 bugs issus de cinq dépôts open source, Greptile a détecté 82%, Cursor Bugbot 58%, GitHub Copilot 52% et CodeRabbit 44% (paramètres par défaut, offres hébergées). Comme Greptile vend l\'un des outils testés et que des résultats indépendants peuvent différer, utilisez ces chiffres comme point de départ et menez un essai de deux semaines sur vos propres pull requests. Pour l\'analyse de sécurité, Snyk Code est une catégorie à part : un scanner qui complète un relecteur de pull requests.',
            },
            {
              q: 'CodeRabbit vs Greptile : lequel choisir, et CodeRabbit vaut-il le coup ?',
              a: 'Choisissez Greptile si la détection des bugs injectés prime : son propre test de juillet 2025 lui attribue 82 % contre 44 % pour CodeRabbit, et Pro facture des crédits prépayés à $1 sans frais par siège. Choisissez CodeRabbit si vous voulez des revues gratuites sur les dépôts publics, un prix fixe par revue ($1 en Essentials, $3 en Advanced) ou PR Security Review en Advanced. Les deux offrent 14 jours d’essai et réservent l’auto-hébergement à Enterprise. L’intérêt de CodeRabbit dépend du nombre et de la taille de vos pull requests : estimez la facture à partir de votre historique.',
            },
            {
              q: 'CodeRabbit et Greptile sont-ils gratuits ?',
              a: 'En partie. CodeRabbit relit gratuitement les dépôts publics, et son offre Free donne aux dépôts privés des résumés de PR et des revues dans l’IDE et la CLI ; les revues complètes de PR privées coûtent $1 (Essentials) ou $3 (Advanced), avec 14 jours d’essai. Greptile Starter est gratuit pour un développeur actif avec 50 crédits par mois ; les crédits Pro coûtent $1, et les projets open source non commerciaux éligibles peuvent demander un accès gratuit.',
            },
            {
              q: 'Greptile prend-il en charge Bitbucket ?',
              a: 'Oui. D’après ses propres supports, Greptile fonctionne avec GitHub, GitLab, Bitbucket et Cursor Origin, et sa page de prix cite Bitbucket Data Center pour les déploiements Enterprise auto-hébergés. CodeRabbit, Qodo et Cursor Bugbot annoncent aussi la prise en charge de Bitbucket.',
            },
            {
              q: 'Quelles sont les meilleures alternatives à Greptile ?',
              a: 'Les alternatives les plus proches sont CodeRabbit, Qodo, Cursor Bugbot, la revue de code de GitHub Copilot et Graphite Agent (Cursor a annoncé le rachat de Graphite le 19 décembre 2025). Dans le test de Greptile de juillet 2025, Bugbot a trouvé 58 %, Copilot 52 % et CodeRabbit 44 % ; Qodo n’a pas été testé. Choisissez selon la plateforme Git, le modèle de prix (à la revue, par crédits ou à l’usage) et le déploiement (l’auto-hébergement est une fonction Enterprise chez CodeRabbit, Greptile et Qodo).',
            },
            {
              q: 'Quels outils de révision de code par IA proposent l\'auto-hébergement ou un déploiement on-prem, et puis-je utiliser ma propre clé LLM ?',
              a: 'CodeRabbit (offre Enterprise ; sa documentation indique qu\'elle est proposée aux clients de 500+ sièges et qu\'elle prend en charge GitHub Enterprise Server, GitLab auto-hébergé, Azure DevOps et Bitbucket Data Center), Greptile (Enterprise) et Qodo (Enterprise : SaaS mono-locataire, sur site et isolé du réseau) documentent l\'auto-hébergement. CodeRabbit auto-hébergé envoie toujours les prompts et le code source au fournisseur de LLM que vous configurez, et sa documentation indique que vous pouvez connecter votre propre fournisseur ou compte LLM. La CLI de CodeRabbit révise les modifications locales avant une pull request, mais s\'authentifie auprès du backend de CodeRabbit. Pour un code qui ne doit jamais quitter votre infrastructure, exécutez un modèle open-weight en local.',
            },
            {
              q: 'Snyk est-il un outil de révision de code par IA ?',
              a: 'Snyk Code est un scanner de sécurité assisté par IA qui analyse le code dans l’IDE, les pull requests et la CI. La page des offres Snyk cite l’analyse en temps réel et les intégrations avec les gestionnaires de code, mais ni résumés de PR ni revue de code générale par IA. L’offre Free couvre 100 analyses Snyk Code par mois, Team démarre à $25 par mois jusqu’à 10 développeurs et Enterprise fonctionne par crédits. Associez-le à un relecteur de PR comme CodeRabbit ou Greptile ; SonarQube relève lui aussi surtout de l’analyse statique par règles, pas de la revue par LLM.',
            },
            {
              q: 'Dans quelle mesure la révision de code par IA réduit-elle le temps de révision ?',
              a: 'Nous n’avons trouvé aucun chiffre indépendant valable pour toutes les équipes. Les pages des éditeurs citent des clients isolés, par exemple un responsable ingénierie de Rippling selon qui Cursor Bugbot aide à récupérer 40 % du temps passé en revue de code. Dans l’article de Khaleefulla et al. (IJERT), les auteurs rapportent une baisse de 65 % du temps moyen de triage avec leur système IA. Mesurez votre propre temps de revue et la part des commentaires IA traités avant et après un essai.',
            },
            {
              q: 'Comment la révision de code par IA se compare-t-elle à l\'analyse statique traditionnelle (SAST) ?',
              a: 'Le SAST à règles applique des signatures de vulnérabilités fixes : les résultats sont reproductibles, mais les interactions entre chemins d’exécution peuvent lui échapper. Les outils à base d’IA ajoutent un raisonnement contextuel, au prix d’une sortie qui peut varier d’une exécution à l’autre. sanj.dev a noté Snyk Code, Semgrep Enterprise et CodeQL 84–92/100 sur du code généré par IA (non mesuré par PromptQuorum). Les deux approches sont complémentaires.',
            },
            {
              q: 'La révision de code par IA est-elle conforme au RGPD pour les équipes européennes ?',
              a: 'Pas automatiquement. L\'envoi à des API d\'IA externes de code source qui touche au traitement de données personnelles peut nécessiter une analyse d\'impact relative à la protection des données (AIPD) au titre de l\'article 35 du RGPD ; consultez votre délégué à la protection des données. Le RGPD et le règlement européen sur l\'IA peuvent s\'appliquer en même temps. Pour des exigences strictes, utilisez l\'auto-hébergement (CodeRabbit Enterprise, proposé aux clients de 500+ sièges, envoie toujours le code au fournisseur de LLM que vous configurez) ou exécutez des modèles open-weight en local via Ollama afin qu\'aucun code ne quitte votre infrastructure.',
            },
            {
              q: 'Le prompting Chain-of-Thought améliore-t-il la qualité de la révision de code par IA ?',
              a: 'Oui — pour une logique complexe comportant plusieurs branches conditionnelles, le prompting Chain-of-Thought (CoT) demande au modèle de suivre le flux de données dans chaque chemin d\'exécution avant de formuler ses constats. Cela fait ressortir des bugs de logique que la simple reconnaissance de motifs manque, car le modèle doit modéliser explicitement chaque chemin qu\'une valeur nulle ou un type d\'entrée inattendu peut emprunter dans la fonction — au lieu de comparer le code à des modèles d\'erreurs courantes. Le CoT est surtout utile pour les fonctions sensibles du point de vue de la sécurité et pour la gestion d\'état complexe ; il ajoute de la latence et n\'est pas nécessaire pour de simples fonctions utilitaires.',
            },
            {
              q: 'Quelle part des commentaires de révision de code par IA est réellement utile ?',
              a: 'Nous n\'avons pas pu confirmer de chiffre public vérifié, et cette part varie selon l\'outil, le prompt et la base de code : mesurez-la donc, en comptant sur un mois la part des commentaires de l\'IA auxquels vos développeurs donnent suite. Si la plupart des commentaires sont ignorés, resserrez le périmètre — excluez explicitement les commentaires de style et demandez uniquement des constats de logique, de sécurité et de performance — puis mesurez à nouveau.',
            },
            {
              q: 'Quel modèle d\'IA est le meilleur pour la révision de code ?',
              a: 'Il n\'existe pas de meilleur modèle unique. Soumettez le même changement à haut risque à deux ou trois modèles de fournisseurs différents et considérez les problèmes signalés par plus d\'un modèle comme très fiables. Les modèles diffèrent par la fenêtre de contexte (les modèles frontier du cloud offrent environ 1M tokens, soit à peu près 75,000–100,000 lignes de code ; Llama 4 Scout prend en charge 10M tokens en local), par leur capacité à respecter une consigne de périmètre et par le coût par révision. Testez les candidats sur vos propres anciennes pull requests contenant des bugs connus avant de standardiser.',
            },
            {
              q: 'Comment réduire les faux positifs dans la révision de code par IA ?',
              a: 'Trois techniques : (1) délimiter explicitement le prompt — « révise uniquement les bugs de logique, les failles de sécurité et les régressions de performance ; ne commente PAS le style ni le nommage » ; (2) ajouter une consigne anti-bruit — « si tu ne trouves rien dans une catégorie, écris Aucun problème trouvé, n\'ajoute pas de commentaires de remplissage » ; (3) utiliser le Chain-of-Thought pour les fonctions complexes — demander au modèle de suivre les chemins d\'exécution avant de produire ses constats. Suivez la part de commentaires auxquels les développeurs donnent suite et resserrez le périmètre si elle tombe sous 40%.',
            },
            {
              q: 'Comment intégrer la révision de code par IA à notre pipeline CI/CD ?',
              a: 'La plupart des outils s\'installent comme une application ou un bot GitHub ou GitLab qui révise automatiquement chaque pull request ; la prise en charge des plateformes varie, consultez donc le tableau comparatif ci-dessus. Exécutez la révision par IA en parallèle des autres vérifications (lint, tests unitaires) et ne bloquez les merges que pour les constats de sécurité critiques, en laissant les autres constats sous forme de commentaires consultatifs à la discrétion des développeurs.',
            },
            {
              q: 'La révision de code par IA peut-elle détecter les failles de sécurité mieux que les outils SAST dédiés ?',
              a: 'Des comparatifs tiers comme celui de sanj.dev ont noté les outils de sécurité Snyk Code, Semgrep Enterprise et CodeQL 84–92/100 sur du code généré par IA (non mesuré par PromptQuorum), et l’analyse statique à règles reste utile comme barrière rapide avant le merge. Un relecteur IA apporte du contexte, mais sa sortie peut varier. Utilisez un SAST léger et un linting pour la vitesse, et ajoutez la revue par IA pour les changements à risque (authentification, paiements, infrastructure).',
            },
            {
              q: 'Puis-je exécuter la révision de code par IA en local pour un code entièrement privé ?',
              a: 'Oui. Devstral Small 2 (24B, Mistral AI, 15 Go à télécharger dans Ollama) et Llama 4 Scout (67 Go, contexte de 10M) peuvent tourner sur votre propre matériel avec Ollama. L’inférence a alors lieu en local, le code n’est donc pas envoyé à un relecteur cloud ; cela peut supprimer le traitement par un tiers qu’une analyse d’impact devrait sinon couvrir, mais vérifiez avec votre équipe sécurité le téléchargement et la mise à jour des modèles. Les petits modèles locaux peuvent manquer des problèmes que de grands modèles cloud détectent : testez-les sur vos anciennes pull requests.',
            },
            {
              q: 'Quel est le meilleur outil de révision de code par IA pour les petites équipes (moins de 10 développeurs) ?',
              a: 'La revue de code de GitHub Copilot est une option simple si votre équipe paie déjà une offre Copilot qui l’inclut ; elle est facturée en crédits d’IA. CodeRabbit relit gratuitement les dépôts publics, Greptile Starter est gratuit pour un développeur actif, Snyk Code Free couvre 100 analyses par mois et Qodo propose 14 jours d’essai sans offre gratuite permanente. Promptfoo (gratuit, open source) peut automatiser des vérifications de revue en CI/CD. Avec une facturation à la revue, surveillez le volume de pull requests avant de fixer un budget.',
            },
            {
              q: 'CodeRabbit vs Snyk : duquel ai-je besoin ?',
              a: 'Ils répondent à des besoins différents. CodeRabbit relit les pull requests et commente la logique, la conception et, en Advanced, des constats de sécurité ; Snyk Code est un scanner de sécurité, complété par les analyses Snyk des dépendances, des conteneurs et de l’infrastructure as code. S’il faut n’en choisir qu’un : Snyk pour la couverture de l’analyse des vulnérabilités, CodeRabbit pour un retour plus rapide sur chaque pull request. Beaucoup d’équipes utilisent les deux.',
            },
            {
              q: 'La revue de sécurité de Greptile publie-t-elle ses constats dans les pull requests, et combien coûte-t-elle ?',
              a: 'Oui. Greptile indique que sa revue de sécurité combine des règles Opengrep, la vérification des CVE des dépendances et un agent IA sur chaque pull request, et qu’elle est activée pour tous les utilisateurs. Sa page de prix n’affiche pas de tarif séparé : les revues consomment des crédits à $1. CodeRabbit inclut pour sa part PR Security Review dans Advanced à $3 par revue.',
            },
            {
              q: 'SonarQube vs Greptile : lequel convient à des dépôts privés ?',
              a: 'SonarQube applique des règles fixes de qualité et de sécurité et peut bloquer un merge avec un quality gate ; Greptile rédige des commentaires contextuels à partir de votre dépôt. Pour du code privé, vérifiez où l’analyse s’exécute : Greptile ne propose l’auto-hébergement qu’en Enterprise. Beaucoup d’équipes utilisent le moteur de règles comme barrière de merge et le relecteur IA comme second lecteur.',
            },
            {
              q: 'Greptile vaut-il le coup, et ses commentaires sont-ils bruyants ?',
              a: 'PromptQuorum n’a pas testé Greptile. Son taux publié de 82 % compte uniquement la détection du bug injecté et ignore les faux positifs et les remarques de style : il ne dit rien du bruit. Profitez des 14 jours d’essai Pro sur des pull requests récentes et suivez la part des commentaires traités et les crédits consommés par revue.',
            },
            {
              q: 'Quel est un bon prompt pour la revue de code par IA ?',
              a: 'Précisez le rôle, le périmètre, le contexte, le format de sortie et une règle anti-bruit. Par exemple : « Vous êtes ingénieur TypeScript senior. Cherchez uniquement les erreurs de logique, les cas limites oubliés et les failles de sécurité, pas le style. Pour chaque problème, donnez la gravité, la ligne, le risque et une correction. Si une catégorie est vide, écrivez Rien à signaler. »',
            },
          ],
        },

        sources: {
          id: 'sources',
          title: 'Sources et lectures complémentaires',
          items: [
            '[Greptile, 2025. "AI code review bug catch benchmark"](https://www.greptile.com/benchmarks) — évaluation réalisée par l\'éditeur de cinq outils sur 50 bugs injectés issus de cinq dépôts open source (juillet 2025) ; source des taux de détection de 82% / 58% / 52% / 44%',
            '[Tarifs CodeRabbit](https://www.coderabbit.ai/pricing) et [limites des offres](https://docs.coderabbit.ai/management/plans) — prix par revue, offre Free, accès open source',
            '[Documentation d\'auto-hébergement de CodeRabbit](https://docs.coderabbit.ai/self-hosted/github) — auto-hébergement Enterprise, plateformes prises en charge, offre à partir de 500+ sièges, option de fournisseur LLM personnel',
            '[Documentation de la CLI CodeRabbit](https://docs.coderabbit.ai/cli) — révision locale des modifications non commitées',
            '[README d\'OpenQodex](https://github.com/openqodex/openqodex) et [page de confidentialité](https://github.com/openqodex/openqodex/blob/main/docs/privacy.md) — revue libre et gratuite avant le push, flux de données du relecteur, télémétrie',
            '[Tarifs Greptile](https://www.greptile.com/pricing) — Starter, crédits Pro, niveaux de revue, auto-hébergement Enterprise',
            '[Tarifs de Qodo](https://www.qodo.ai/pricing/) — offres Pro Team et Enterprise, essai, options sur site',
            '[Offres Snyk](https://snyk.io/plans/) — limites de Snyk Code Free, Team et Enterprise',
            '[Documentation Cursor Bugbot](https://cursor.com/docs/bugbot) — plateformes Git prises en charge et facturation',
            '[GitHub Docs : Copilot code review](https://docs.github.com/en/copilot/concepts/agents/code-review) — offres incluant la révision de code et facturation en crédits d\'IA',
            '[Graphite, 2025. "Effective prompt engineering for AI code reviews"](https://graphite.com/guides/effective-prompt-engineering-ai-code-reviews) — guide technique sur les prompts ciblés pour réduire les faux positifs et améliorer le signal',
            '[Sanjay, 2025. "Best AI Code Security Tools 2025: Snyk vs Semgrep vs CodeQL"](https://sanj.dev/post/ai-code-security-tools-comparison) — benchmark tiers de trois outils SAST sur du code généré par IA (source des scores 92 / 87 / 84)',
            '[Khaleefulla, Sudeep et Savithri. "Automated Bug Categorization and Task Assignment System Using Artificial Intelligence" (IJERT)](https://www.ijert.org/automated-bug-categorization-and-task-assignment-system-using-artificial-intelligence-a-comprehensive-frame-work-for-enhanced-software-development-workflow-optimization) — résultats des auteurs eux-mêmes : plus de 85% de précision de classification, 82% de précision de priorité, temps de triage réduit de 65%',
            '[DigitalApplied. « AI Code Review Automation: Complete Guide »](https://www.digitalapplied.com/blog/ai-code-review-automation-guide-2025) — panorama des outils et chiffres publiés par les éditeurs',
            '[Revue de sécurité Greptile](https://www.greptile.com/security-check) — types d’analyses sur les pull requests',
            '[Pratiques de sécurité de Greptile](https://www.greptile.com/security) — auto-hébergement, fournisseurs de LLM, refus de l’entraînement IA',
            '[Martian Code Review Bench](https://withmartian.com/post/code-review-bench-v0) — benchmark open source des relecteurs de code IA',
            '[Cursor Bugbot](https://cursor.com/bugbot) — coût moyen par revue',
            '[Grok, « Cursor is now Grok Build »](https://grok.com/news/cursor-is-now-grok-build) — propriétaire et nom du produit',
            '[Tarifs Graphite](https://graphite.com/pricing) — offres et revues IA',
            '[Ollama : devstral-small-2](https://ollama.com/library/devstral-small-2) et [llama4](https://ollama.com/library/llama4) — tailles de téléchargement et fenêtres de contexte',
            '**Remarque :** les taux de détection sont ceux annoncés par les éditeurs et n\'ont pas été mesurés par PromptQuorum ; les prix sont les prix catalogue des pages d\'éditeurs ci-dessus. La révision de code par IA est un marché en évolution rapide — vérifiez les tarifs et la prise en charge des plateformes actuels sur les sites des éditeurs avant tout achat.',
          ],
        },

      },
    },

    ja: {
      designSkin: 'hub',
      theme: 'Use Cases',
      heroImage: '/images/ai-code-review-overview-hero-ja.webp',
      title: 'AI コードレビュー2026：おすすめツール比較（CodeRabbit、Greptile、Snyk）とプロンプトフレームワーク',
      intro: 'AI コードレビューツールは、Greptile が2025年7月に5つのオープンソースリポジトリの50件のバグで実施したベンチマークで、意図的に埋め込まれたバグの44～82%を検出しました。ベンダー実施の数値は参考値として扱ってください。Greptile はテスト対象のツールの1つを販売しており、独立した結果は異なる可能性があります。実務上の課題はシグナル・ノイズ比です。AI レビュアーはロジックやセキュリティの指摘をスタイルのコメントの中に埋もれさせることがあり、開発者がそれらを無視するようになります。セキュリティとロジックをスタイルより優先する、範囲を絞ったプロンプトが主な対策です。',
      leadAnswerBlock: '**Greptileが5つのオープンソースリポジトリの50件の埋め込みバグで2025年7月に実施したベンチマークでは、検出率はGreptile 82%、Cursor Bugbot 58%、GitHub Copilot 52%、CodeRabbit 44%でした。ベンダー実施のテストなので、価格・対応プラットフォーム・セルフホストも比較し、自社のプルリクエストで2つのツールを試してください。**',
      publishDate: '2026-03-24',
      dateModified: '2026-12-22',
      toc: [
        { label: '重要ポイント', anchor: 'key-takeaways' },
        { label: 'AI コードレビューが実際にすること', anchor: 'what-it-does' },
        { label: 'AI コードレビューツール比較', anchor: 'tools' },
        { label: 'CodeRabbit と Greptile の比較', anchor: 'coderabbit-vs-greptile' },
        { label: 'Greptile の代替ツール', anchor: 'greptile-alternatives' },
        { label: 'Snyk・SonarQube と AI レビュアーの違い', anchor: 'snyk-sonarqube' },
        { label: 'プルリクエストのセキュリティチェック', anchor: 'security-checks' },
        { label: 'セルフホストと独自 LLM の選択肢', anchor: 'self-hosted-byo' },
        { label: 'シグナル・ノイズ比の問題', anchor: 'signal-noise' },
        { label: 'AI コードレビュー用プロンプトの書き方', anchor: 'prompts' },
        { label: 'コードレビュープロンプトフレームワーク', anchor: 'framework' },
        { label: 'セキュリティ重視の AI コードレビュー', anchor: 'security' },
        { label: 'AI バグトリアージ', anchor: 'bug-triaging' },
        { label: 'コンテキストウィンドウとコードベースの範囲', anchor: 'context' },
        { label: 'グローバルおよび地域的な考慮事項', anchor: 'regional' },
        { label: 'AI をコードレビューに使う方法', anchor: 'how-to' },
        { label: 'よくある間違い', anchor: 'common-mistakes' },
        { label: '関連資料', anchor: 'related-reading' },
        { label: 'FAQ', anchor: 'faq' },
        { label: 'ソース', anchor: 'sources' },
      ],
      seoTitle: 'AIレビュー：CodeRabbit・Greptile・Snyk',
      metaDescription: 'CodeRabbit、Greptile、Snyk、Qodoを比較。料金、無料枠、セルフホスト、Bitbucket対応、ベンダー報告のバグ検出率44～82%を解説します。',
      ogTitle: 'AI コードレビュー2026：おすすめツール比較（CodeRabbit、Greptile、Snyk）とプロンプトフレームワーク',
      ogDescription: 'CodeRabbit、Greptile、Snyk、Qodoの料金、無料枠、セルフホスト、ベンダー報告の検出率を比較。スタイルのノイズを減らす5要素のプロンプトフレームワークも紹介します。',
      twitterTitle: 'AI コードレビュー2026：ツール比較とプロンプトフレームワーク',
      twitterDescription: 'CodeRabbit、Greptile、Snyk、Qodoの料金、無料枠、セルフホスト、検出率を比較。5要素のプロンプトフレームワーク付き。',
      readTime: '13分で読める',
      educationalLevel: 'Intermediate',
      aboutTopics: ['AI コードレビュー', 'CodeRabbit', '静的解析'],
      howToName: 'AI をコードレビューに使う方法',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        url: 'https://www.promptquorum.com/ja/prompt-engineering/ai-code-review',
        inLanguage: 'ja',
        headline: 'AI コードレビュー2026：おすすめツール比較（CodeRabbit、Greptile、Snyk）とプロンプトフレームワーク',
        description: 'CodeRabbit、Greptile、Qodo、Cursor Bugbot、GitHub Copilot、Snyk を料金、無料枠、セルフホスト、ベンダー報告のバグ検出率（44～82%）で比較。レビューのノイズを減らす5要素のプロンプトフレームワークも紹介します。',
        datePublished: '2026-03-24',
        dateModified: '2026-12-22',
        proficiencyLevel: 'Intermediate',
        author: { '@type': 'Organization', name: 'PromptQuorum' },
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com', logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' } },
        image: buildOgImageObject(OG_SLUG, 'ja'),
        keywords: ['AI コードレビュー', 'コードレビューツール', 'CodeRabbit', 'Greptile', '静的解析', 'SAST', 'GitHub Copilot', 'プロンプトエンジニアリング', 'セキュリティテスト'],
        mentions: [
          { '@type': 'SoftwareApplication', name: 'CodeRabbit' },
          { '@type': 'SoftwareApplication', name: 'Greptile' },
          { '@type': 'SoftwareApplication', name: 'Snyk Code' },
          { '@type': 'SoftwareApplication', name: 'GitHub Copilot' },
          { '@type': 'SoftwareApplication', name: 'Qodo' },
          { '@type': 'SoftwareApplication', name: 'Cursor Bugbot' },
          { '@type': 'SoftwareApplication', name: 'Graphite Agent' },
        ],
        about: [
          { '@type': 'Thing', name: 'AI コードレビューツール', description: 'コードの PR を分析し、バグ、セキュリティ脆弱性、スタイルの問題を特定する自動化ソフトウェアツール' },
          { '@type': 'Thing', name: 'シグナル・ノイズ比の問題', description: 'AI コードレビューのコメントがロジックバグではなくスタイルの問題に偏りうるという課題' },
          { '@type': 'Thing', name: 'コードレビューのためのプロンプトエンジニアリング', description: 'スタイルのコメントよりもロジックとセキュリティの指摘を優先するよう、AI への指示を構造化する手法' },
          { '@type': 'Thing', name: 'Chain-of-Thought プロンプティング', description: 'バグを特定する前に、AI モデルに実行パスを一歩ずつ追跡させる手法' },
          { '@type': 'Thing', name: 'コードレビューの自動化', description: 'AI コードレビューツールを CI/CD パイプラインやプルリクエストのワークフローに組み込むこと' },
          { '@type': 'Thing', name: 'AI コードレビューにおけるデータ保護', description: '欧州のデータ保護要件の下で AI コードレビューを利用する際の考慮事項' },
        ],
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['.article-intro', '.key-takeaways']
        }
      },
      howToSchema: {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        inLanguage: 'ja',
        name: 'AI をコードレビューに使う方法',
        step: [
          { '@type': 'HowToStep', position: 1, name: 'コードベースのアーキテクチャと制約を AI に説明する' },
          { '@type': 'HowToStep', position: 2, name: '漠然としたレビューではなく、特定のバグカテゴリを指定する' },
          { '@type': 'HowToStep', position: 3, name: 'Chain-of-Thought で実行パスを追跡させる' },
          { '@type': 'HowToStep', position: 4, name: '高リスクの変更にはマルチモデルレビューを行う' },
          { '@type': 'HowToStep', position: 5, name: 'AI は最終判断者ではなく、一次フィルターとして扱う' },
        ],
      },
      quickFacts: [
        '**Greptile 実施のテストで最高の検出率：** Greptile が82%（ベンダー実施、2025年7月、埋め込みバグ50件）——Cursor Bugbot は58%、GitHub Copilot は52%、CodeRabbit は44%',
        '**料金体系は異なります:** CodeRabbitはEssentialsで1レビュー$1（Advancedは$3）、Greptile Proはレビュークレジット1つ$1、Cursor Bugbotは1レビュー約$1.00〜$1.50、Snyk Code Teamは月$25から',
        '**無料で使える範囲:** CodeRabbitは公開リポジトリのレビューと非公開リポジトリのPR要約、Greptile Starterは開発者1名、Snyk Code Freeは月100テスト',
        '**セルフホスト：** CodeRabbit（ドキュメントによると500席以上）、Greptile、Qodo では Enterprise プランのみ',
        '**シグナルの問題：** AI レビュアーはロジックやセキュリティの指摘をスタイルのコメントの中に埋もれさせることがあります——開発者が対応したコメントの割合を測定してください',
        '**対策：** 範囲を絞ったプロンプト（5要素のフレームワーク）で、コメントをロジックとセキュリティに寄せる',
      ],
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        inLanguage: 'ja',
        name: 'AI コードレビューツール比較 2026',
        numberOfItems: 5,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Greptile', description: 'Greptile の2025年7月のベンチマーク（ベンダー実施）で検出率82%。開発者1人向けの無料 Starter プラン；Pro は1レビュークレジットあたり$1。セルフホストは Enterprise。' },
          { '@type': 'ListItem', position: 2, name: 'Cursor Bugbot', description: '同じベンチマークで検出率58%。従量課金。GitHub、GitLab、Bitbucket、Azure DevOps Services に対応。' },
          { '@type': 'ListItem', position: 3, name: 'GitHub Copilot', description: '同じベンチマークで検出率52%。コードレビューは Copilot Pro、Pro+、Max、Business、Enterprise に含まれ、AI クレジットで課金。' },
          { '@type': 'ListItem', position: 4, name: 'CodeRabbit', description: '同じベンチマークで検出率44%。Essentialsは1レビュー$1、Advancedは$3。公開リポジトリは無料。' },
          { '@type': 'ListItem', position: 5, name: 'Qodo', description: 'このベンチマークの対象外。Pro Teamは共有クレジットで月$30から。Enterpriseはオンプレミスとエアギャップに対応。' },
        ],
      },
      sections: {

        tldr: {
          title: '重要ポイント',
          isTldr: true,
          items: [
            'Greptile が2025年7月に実施したベンチマーク（埋め込みバグ50件）で、AI レビュアーは44～82%を検出しました：Greptile 82%、Cursor Bugbot 58%、GitHub Copilot 52%、CodeRabbit 44%——ベンダー実施のため、参考値にとどまります',
            '課金はレビューごとの従量制に移っています。CodeRabbitはEssentialsで1レビュー$1、Advancedで$3、Greptile Proは1クレジット$1、Cursor Bugbotは平均で1レビュー約$1.00〜$1.50、Snyk Code Teamは月$25からです',
            'CodeRabbitは公開リポジトリを無料でレビューし、Greptile Starterは開発者1名まで無料です。Qodoは14日間の試用のみで、恒久的な無料プランはありません',
            'セルフホストは CodeRabbit（ドキュメントによると500席以上の顧客に提供）、Greptile、Qodo では Enterprise プランの機能です；セルフホストの CodeRabbit でも、コードは設定した LLM プロバイダーに送信されます',
            'AI レビュアーはロジックやセキュリティの指摘をスタイルのコメントの中に埋もれさせることがあります。検証できた公開データセットでこの比率を定量化したものはないため、開発者が対応したコメントの割合を測定し、範囲を絞ったプロンプトでそれを高めてください',
            'Snyk Code はセキュリティスキャナー（セキュリティツール3つの2025年の第三者比較で92/100）であり、汎用のプルリクエストレビュアーではありません——AI レビュアーと並べて運用してください',
            'ソースコードが個人データに関わる場合、クラウドの AI コードレビューで処理する前に、GDPR（第35条）に基づくデータ保護影響評価が必要になる可能性があります——データ保護責任者に確認してください',
            'クラウドのフロンティアモデルのコンテキストウィンドウは約1Mトークン（コード約75,000～100,000行、推定値）；オープンウェイトの Llama 4 Scout はローカルで10Mトークンに対応します',
          ],
        },

        definition: {
          id: 'what-it-does',
          title: 'AI コードレビューが実際にすること',
          snippets: [
            { type: 'in-one-sentence', text: 'AI コードレビューは、プルリクエストが開かれた時点でロジックバグ、セキュリティ問題、規約違反を洗い出す一次フィルターであり、人間のレビュアーは変数名ではなくロジックとアーキテクチャに時間を使えるようになります。' },
            { type: 'in-plain-terms', text: 'コード版のスペルチェッカーだと考えてください。同僚がプルリクエストを見る前に明らかな問題を拾うため、人間のレビューは「null チェックの漏れ」ではなく「そのアプローチが正しいか」に集中できます。' },
          ],
          content: [
            'AI コードレビューツールは、プルリクエストを分析し、ロジックバグを検出し、セキュリティ脆弱性を指摘し、コーディング規約を適用し、実行可能な修正案を生成します。手動のピアレビューに必要な数時間ではなく、数秒で動作します。',
            '従来のピアコードレビューは、ソフトウェア開発のワークフローで特に時間のかかる作業のひとつになりがちで、シニアエンジニアが自分の作業と他者のコードの評価を行き来する必要があります。AI コードレビューツールは、GitHub、GitLab、Bitbucket、Azure DevOps の CI/CD パイプラインとプルリクエストのワークフローに直接組み込まれ、PR が開かれた瞬間に、人間のレビュアーの手が空くのを待たずにコードの分析を始めます。',
          ],
        },

        toolComparison: {
          id: 'tools',
          title: 'AI コードレビューツール：どれを使うべきか',
          content: [
            'Greptile が2025年7月に埋め込みバグ50件で実施したベンチマークでは、Greptile が82%、Cursor Bugbot が58%、GitHub Copilot が52%、CodeRabbit が44%を検出しました（デフォルト設定、ホスト型プラン）。Greptile はテスト対象のツールの1つを販売しており、独立した結果は異なる可能性があるため、数値は評決ではなく参考値として読んでください。',
            'CodeRabbitは新規顧客にレビューごとの課金を適用しています。Essentialsは1レビュー$1（25ファイルまで）、Advancedは$3（50ファイルまで）、Enterpriseは契約した予算から消費します。公開リポジトリは無料でレビューされ、Freeプランでは非公開リポジトリにもPR要約とIDE・CLIでのレビューが提供されます。既存のシート契約は従来の価格のままです（Essentialsは年払いで開発者1人あたり月$24）。',
            'Greptile Starterはアクティブな開発者1名まで無料です（月50クレジット）。Proにシート料金はなく、1クレジット$1で、Baseレビューは1、Plusは3、Apexは10クレジットを消費します。Qodo Pro Teamは共有2,000クレジット（Qodoによると約19件のPRレビュー）で月$30からで、恒久的な無料プランはありません。GitHub Copilotのコードレビューは、Copilot Pro、Pro+、Max、Business、Enterpriseで利用でき（Copilot Freeは対象外）、AIクレジットを消費します。GitHubの公表する平均は1レビューあたり約$0.25（Lite）、$1.50（Balanced）、$10（Max）で、GitHub Actionsの分数も加わります。',
          ],
          columns: ['ツール', '検出率（ベンダーのテスト）', 'Git プラットフォーム', 'セルフホスト', '定価'],
          rows: [
            { 'ツール': '[Greptile](https://www.greptile.com)', '検出率（ベンダーのテスト）': '82%', 'Git プラットフォーム': 'GitHub、GitLab、Bitbucket、Cursor Origin', 'セルフホスト': 'Enterprise', '定価': '無料の Starter；Pro は1クレジット$1' },
            { 'ツール': '[Cursor Bugbot](https://cursor.com/bugbot)', '検出率（ベンダーのテスト）': '58%', 'Git プラットフォーム': 'GitHub、GitLab、Bitbucket、Azure DevOps', 'セルフホスト': 'セルフホストの Git に対応', '定価': '従量制、1レビュー約$1.00〜$1.50' },
            { 'ツール': '[GitHub Copilot](https://github.com/features/copilot)', '検出率（ベンダーのテスト）': '52%', 'Git プラットフォーム': 'GitHub', 'セルフホスト': 'なし', '定価': '有料プランに含まれる；AI クレジット課金' },
            { 'ツール': '[CodeRabbit](https://www.coderabbit.ai)', '検出率（ベンダーのテスト）': '44%', 'Git プラットフォーム': 'GitHub、GitLab、Azure DevOps、Bitbucket', 'セルフホスト': 'Enterprise（500席以上）', '定価': '1レビュー$1（Essentials）、$3（Advanced）' },
            { 'ツール': '[Qodo](https://www.qodo.ai)', '検出率（ベンダーのテスト）': 'テスト対象外', 'Git プラットフォーム': 'GitHub、GitLab、Bitbucket、Azure', 'セルフホスト': 'Enterprise（オンプレミス）', '定価': 'Pro Teamは月$30から（クレジット制）' },
            { 'ツール': '[Snyk Code](https://snyk.io)', '検出率（ベンダーのテスト）': 'テスト対象外', 'Git プラットフォーム': 'SCM 連携経由', 'セルフホスト': '記載なし', '定価': '無料、Teamは月$25から' },
            { 'ツール': '従来型 SAST', '検出率（ベンダーのテスト）': '未テスト', 'Git プラットフォーム': '製品による', 'セルフホスト': '製品による', '定価': '製品による' },
          ],
          tableFormat: true,
          callouts: [
            { type: 'info', label: '出典区分', text: '検出率：Greptile 実施のベンチマーク、2025年7月、PromptQuorum が測定したものではありません。定価は各ベンダーの料金ページによるもので、プランは頻繁に変わるため、購入前に確認してください。' },
          ],
        },

        vsComparison: {
          id: 'coderabbit-vs-greptile',
          title: 'CodeRabbit と Greptile の比較：料金、プラットフォーム、検出力',
          content: [
            'CodeRabbitもGreptileも新規顧客には使った分を課金します。CodeRabbitはレビュー単位（Essentials $1、Advanced $3）、Greptileはクレジット単位（1クレジット$1で、深いレビューほど多く消費）です。Greptile自身が2025年7月に実施したベンチマークでは、仕込んだバグの検出率はGreptileが82%、CodeRabbitが44%でした。',
            'この差はベンダーがデフォルト設定で行ったテストの結果で、既知のバグを見つけたかだけを評価し、誤検知は数えていません。そのため、あなたのコードでの結果を予測するものではありません。費用はPRの大きさとレビューの深さで変わります。CodeRabbitは大きなPRや再レビューで追加レビューを数え、GreptileはPlusとApexで多くのクレジットを消費します。',
            '第三の選択肢がQodoです。Pro Teamは共有2,000クレジットで月$30から、14日間の試用があり、恒久的な無料プランはありません。GitHub、GitLab、Bitbucket、Azure DevOpsに対応します。',
            'この2社以外が実施するテストとして、Martianがオープンソースの[Code Review Bench](https://withmartian.com/post/code-review-bench-v0)を公開しており、オフラインと随時更新のオンラインの両方の結果があります。CodeRabbitとGreptileはそれぞれ別の時点で自社に有利な結果を引用しているため、最新の順位表をご自身で確認してください。',
          ],
          columns: ['項目', 'CodeRabbit', 'Greptile'],
          rows: [
            { '項目': '検出率（Greptile のテスト）', 'CodeRabbit': '44%', 'Greptile': '82%' },
            { '項目': '無料枠', 'CodeRabbit': '公開リポジトリ無料、非公開はPR要約', 'Greptile': 'Starter: 開発者1名、月50クレジット' },
            { '項目': '有料の入門価格', 'CodeRabbit': '1レビュー$1、Advancedは$3', 'Greptile': '1クレジット$1、シート料金なし' },
            { '項目': 'トライアル', 'CodeRabbit': 'Advancedを14日間、カード不要', 'Greptile': '14日間（Pro）' },
            { '項目': 'Git プラットフォーム', 'CodeRabbit': 'GitHub、GitLab、Azure DevOps、Bitbucket', 'Greptile': 'GitHub、GitLab、Bitbucket、Cursor Origin' },
            { '項目': 'セルフホスト', 'CodeRabbit': 'Enterprise（500席以上）', 'Greptile': 'Enterprise' },
            { '項目': '独自の LLM プロバイダー', 'CodeRabbit': '対応を明記（セルフホスト）', 'Greptile': '対応（セルフホスト）' },
          ],
          tableFormat: true,
        },

        alternatives: {
          id: 'greptile-alternatives',
          title: 'Greptile の代替ツール：CodeRabbit、Qodo、Cursor Bugbot、Copilot、Graphite',
          content: [
            'Greptile に最も近い代替は、CodeRabbit、Qodo、Cursor Bugbot、GitHub Copilot のコードレビュー、Graphite Agent です。1つのベンチマークではなく、Git プラットフォーム、料金モデル（シート、クレジット、従量課金）、デプロイ形態（クラウドかセルフホストか）で選んでください。',
          ],
          items: [
            '**CodeRabbit** — レビュー単位の課金（Essentials $1、Advanced $3）、公開リポジトリは無料、セルフホストはEnterprise。Greptileのテストでは44%。',
            '**Qodo** — Pro Teamは共有クレジットで月$30から、14日間の試用。GitHub、GitLab、Bitbucket、Azure DevOpsに対応し、Enterpriseではオンプレミスやエアギャップ環境、Gerrit、独自LLMキーが追加されます。Greptileのテスト対象外です。',
            '**Cursor Bugbot** — 従量制で1レビュー平均約$1.00〜$1.50。GitHub、GitLab、Bitbucket、Azure DevOps Servicesに対応し、GitHub Enterprise Server、セルフホスト版GitLab、Bitbucket Data Centerも含みます。Greptileのテストでは58%。Cursorは2026年8月からSpaceX傘下で、アプリはGrok Buildという名称になりました。',
            '**GitHub Copilot のコードレビュー** —— Copilot Pro、Pro+、Max、Business、Enterprise に含まれ、AI クレジットで課金（努力レベルにより1レビューあたり約$0.25～$10）。Greptile のテストでは52%を検出。',
            '**Graphite Agent** — GraphiteのAIレビュアー。TeamプランはAIレビュー無制限で、年払いの場合1ユーザー月$40と記載されています。Cursorは2025年12月19日にGraphiteの買収を発表しました。',
          ],
        },

        snykSonar: {
          id: 'snyk-sonarqube',
          title: 'Snyk と SonarQube は脆弱性をスキャンし、AI レビュアーはプルリクエストを読む',
          content: [
            'Snyk Code は、汎用のプルリクエストレビュアーではなくセキュリティスキャナーです。IDE、プルリクエスト、CI でインジェクションやハードコードされた認証情報などの脆弱性を指摘します。一方、CodeRabbit、Greptile、Qodo は差分のロジック、エッジケース、設計にコメントします。ほとんどのチームは、それぞれを1つずつ運用しています。',
            'Snyk Codeのプラン（[snyk.io/plans](https://snyk.io/plans)）: Freeは月100回のSnyk Codeテスト、Teamは開発者10名までで月$25から（月1,000テスト）です。第三者の料金解説ではアクティブな開発者ごとの課金と説明されているため、支払い前に合計額を確認してください。Enterpriseはクレジット制です。どちらのプランもオープンソース依存関係、コンテナ、IaCのスキャンを含みます。プランのページには、PRのAI要約やAIコードレビューの記載はありません。',
            'SonarQube は主にルールベースの静的解析です。固定の品質・セキュリティルールを適用し、品質ゲートを強制するため、決定的で再現性があります。LLM レビュアーは文脈を踏まえたコメントを加えますが、出力は実行ごとに変わる可能性があります。そのため、ルールエンジンをマージのゲートとし、AI レビュアーを追加の読み手として使ってください。',
          ],
        },

        securityChecks: {
          id: 'security-checks',
          title: 'PRのセキュリティチェック：Greptile・CodeRabbit・Qodo・Snykの比較',
          content: [
            'GreptileもCodeRabbitもプルリクエストにセキュリティレビューを追加しますが、提供方法が異なります。Greptileは標準で有効、CodeRabbitはPR Security ReviewをAdvancedとEnterpriseに含めています。PromptQuorumはどちらのセキュリティ機能もテストしていません。脆弱性の検出力を比較した独立ベンチマークも見つかりませんでした。',
            '非公開コードを接続する前にデータの扱いを確認してください。Greptileは、管理者がData & Privacyでオフにしない限り、匿名化したクラウド顧客データをモデル学習に使う場合があるとしています。詳しくは[セキュリティのページ](https://www.greptile.com/security)を参照してください。公平に比べるには、認証・課金・パーサーを変更した過去の同じPRを各ツールで開き、開発者が対応する指摘の数を数えます。',
          ],
          columns: ['ツール', 'チェック内容', '課金'],
          rows: [
            { 'ツール': '[Greptile](https://www.greptile.com/security-check)', 'チェック内容': 'Opengrepルール、依存関係のCVE、AIエージェント', '課金': '別料金の記載なし、レビュークレジットを消費' },
            { 'ツール': '[CodeRabbit](https://www.coderabbit.ai/pricing)', 'チェック内容': '重大度、到達可能性、マージのブロック', '課金': 'Advanced（1レビュー$3）、Deep Scanは別料金' },
            { 'ツール': '[Qodo](https://www.qodo.ai)', 'チェック内容': '重大な不具合とルール向けのエージェント', '課金': 'クレジット制レビューに含まれる' },
            { 'ツール': '[Snyk Code](https://snyk.io/plans/)', 'チェック内容': 'コード、依存関係、コンテナ、IaC', '課金': '無料プランあり、Teamは月$25から' },
          ],
          tableFormat: true,
        },

        selfHosted: {
          id: 'self-hosted-byo',
          title: 'セルフホスト、オンプレミス、独自 LLM の選択肢',
          content: [
            'セルフホストは、文書化している3社——CodeRabbit、Greptile、Qodo——では Enterprise プランの機能であり、セルフサービスのプランに載せているところはありません。コードをインフラの外に出せない場合は、オープンウェイトモデルをローカルで実行してください——[コードレビューに最適なローカル LLM](/ja/local-llms/best-local-llms-code-review) を参照。',
          ],
          items: [
            '**CodeRabbit** —— Enterprise のみ；ドキュメントによると500席以上の顧客に提供され、コンテナイメージとして GitHub Enterprise Server、GitLab セルフマネージド、Azure DevOps、Bitbucket Data Center に対して動作します。セルフホストの CodeRabbit でも、レビュー用のプロンプトとソースコードは設定した LLM プロバイダーに送信され、ドキュメントでは独自の LLM プロバイダーまたはアカウントを接続できるとされています。',
            '**Greptile** — Enterpriseのみ（「self-host in your own infrastructure」）。Docker ComposeまたはHelmで導入し、LLMプロバイダーは自社で設定します。GitHub Enterprise、GitLab Self-Managed、Bitbucket Data Center、Gitea、Perforceなどに対応します。',
            '**Qodo** — Enterpriseではシングルテナント SaaS、オンプレミスやエアギャップ環境、Gerrit対応、独自LLMキーが追加されます。',
            '**CodeRabbit CLI** —— プルリクエストが存在する前に、コミット前のローカルの変更をレビューします。CodeRabbit のバックエンドで認証され、確認したドキュメントページには分析したコードがマシン上にとどまるかどうかが記載されていないため、完全なローカルレビューの代わりにはなりません。',
            '**OpenQodex** —— Apache 2.0のオープンソースで、手元のマシン、自社CI、自前サーバーで無料で動かせます。専用のサーバーもアカウントもありません。まずスキャナーが動き、続いて別のClaude CodeまたはCodexプロセスが、ご自身のログイン（または自分のAPIキーのモデル）でプッシュ前に変更をレビューします。このレビュアーも変更をモデルサービスへ送ります。開発元はQodexでQodoではなく、プロジェクトは1.0前としています。[当サイトのレビュー](/ja/power-local-llm/openqodex-review)。',
          ],
        },

        signalToNoise: {
          id: 'signal-noise',
          title: 'AI コードレビューでシグナル・ノイズ比が問題になるのはなぜですか？',
          content: [
            'AI コードレビューツールは、スタイルのコメントを多く出しながら重大なバグを見逃すことがあります（上記のベンダー実施テストでの検出率は44～82%）。その結果コメント量が問題となり、開発者の採用が崩壊する原因になりえます。',
            '業界のガイドでは、AI レビュアーはロジックやセキュリティの指摘に比べてスタイル、重複、テストカバレッジのコメントを多く出すとよく報告されています。検証できた公開データセットでこの比率を定量化したものはないため、自分で測定してください。重要なのは、開発者が対応した AI コメントの割合です。コメントの大半が無視されるツールは、重大な指摘を含むすべてのフィードバックを無視するようエンジニアに教え込んでしまいます。',
            '考えられる原因は学習データです。モデルが学習するコードベースにはロジックエラーよりスタイルのばらつきのほうがはるかに多く含まれるため、重要なものではなく、頻繁に目にするものを指摘するようになります。',
            'モデルにスタイルよりロジックとセキュリティを優先するよう指示するプロンプトエンジニアリングは、この構成を変える主な手段です。プロンプトを調整し、アクション率を再測定してください。',
            '**一言で言えば：** AI コードレビューツールはスタイルのコメントばかりを生成することがあります——範囲を絞ったプロンプトと、追跡したアクション率が、ロジックとセキュリティの指摘を見えるまま保ちます。',
          ],
          callouts: [
            { type: 'warning', label: '警告', text: 'プロンプトの範囲を絞らずに AI コードレビューを導入すると、開発者の採用が崩壊するリスクがあります。コメントの大半がノイズだと、エンジニアは重大なセキュリティ指摘を含むすべてのコメントを無視し始めます。チームに展開する前に、必ずレビューの優先事項を明示的に設定してください。' },
          ],
        },

        promptStructure: {
          id: 'prompts',
          title: 'AI コードレビュー用プロンプトの書き方',
          content: [
            '言語、フレームワーク、レビューの優先事項、出力形式を指定した、範囲が絞られ文脈が豊富なプロンプトは、誤検知を減らしシグナルの質を高めます。「このコードをレビューして」のような漠然としたプロンプトは、汎用的でノイズの多い出力になります。',
            'プロンプトエンジニアリングとは、モデルの出力を制約し方向づけるために AI への指示を構造化する手法です。コードレビューで特に重要な変数のひとつは、明示的なスコープです。優先すべき問題の種類をモデルに正確に伝えると、スタイルのコメントが減り、ロジックとセキュリティの指摘が増えます。',
          ],
          image: '/images/code-review-workflow-ja.svg',
          imageCaption: 'AIコードレビューのワークフロー：関数の文脈を加え、レビューの焦点を指定し、結果を優先順位付けします。',
        },

        promptFramework: {
          id: 'framework',
          title: 'コードレビュープロンプトフレームワークとは？',
          content: [
            'すべての AI コードレビューのリクエストに、この構造を使用してください：',
            '**わかりやすく言うと：** このフレームワークは、5要素（役割、スコープ、コンテキスト、出力形式、ノイズ除外指示）のテンプレートです。AI が注目すべき対象を明示的に絞ることで、漠然としたコードレビューの依頼を構造化したプロンプトに変え、より焦点の定まった結果を得られます。',
          ],
          items: [
            '**役割** —— 「あなたは [言語/フレームワーク] のセキュリティに精通したシニアソフトウェアエンジニアです。」',
            '**スコープ** —— 「次の観点のみレビューしてください：(1) ロジックバグ、(2) 欠落しているエッジケース、(3) セキュリティ脆弱性、(4) パフォーマンスの退行。スタイル、命名、フォーマットにはコメントしないでください。」',
            '**コンテキスト** —— 「言語：TypeScript。フレームワーク：Next.js 14。このエンドポイントは認証済みユーザーのデータを処理します——すべての入力を信頼できないものとして扱ってください。」',
            '**出力形式** —— 「問題ごとに、重大度（Critical / High / Medium）を示し、該当する行を引用し、リスクを説明し、修正したコードスニペットを提示してください。」',
            '**ノイズ除外指示** —— 「あるカテゴリで何も見つからない場合は『該当なし』と記し、水増しのコメントを加えないでください。」',
          ],
          callouts: [
            { type: 'pro-tip', label: 'プロのヒント', text: 'AI コードレビューのプロンプトに加えると特に役立つ1行は「スタイル、命名、フォーマットにはコメントしないでください。」です。この制約1つでコメントのノイズが減り、モデルは本番インシデントを実際に防ぐロジックバグとセキュリティ問題に集中するようになります。' },
          ],
        },

        badGoodPrompts: {
          title: '悪いコードレビュープロンプトと良いプロンプトの違いは？',
          content: ['**[悪いプロンプト]**'],
          blockquote: 'このコードをレビューして。',
        },

        goodPrompt: {
          title: '良いコードレビュープロンプトはどのようなものですか？',
          content: ['**[良いプロンプト]**'],
          blockquote: 'あなたはセキュリティを専門とするシニア TypeScript エンジニアです。次の Next.js の API ルートを、(1) 認証バイパスのリスク、(2) SQL インジェクションまたは NoSQL インジェクションの経路、(3) 入力検証の欠落、(4) 未処理の Promise rejection の観点でレビューしてください。スタイルや変数名にはコメントしないでください。見つかった問題ごとに、重大度（Critical / High / Medium）を示し、該当行を引用し、なぜ悪用可能かを説明し、修正版を提示してください。あるカテゴリに問題がなければ「該当なし」と書いてください。',
        },

        promptOutcome: {
          content: [
            '構造化されたプロンプトは、そのままトリアージに使えるセキュリティレポートを生成します。たとえば、漠然としたプロンプトでは、変数名に関するコメントが12件ほど返り、エンジニアが読まない埋もれたセキュリティ指摘が1件残ることがあります。',
          ],
        },

        chainOfThought: {
          title: 'Chain-of-Thought は複雑なロジックのレビューをどう改善しますか？',
          content: [
            'Chain-of-Thought（CoT）プロンプティング——指摘を出す前に、各関数でのデータフローを追跡するようモデルに求める手法——は、一段階のレビューが見落とすロジックバグを見つけます。モデルは、よくあるエラーのシグネチャとのパターンマッチングではなく、実行パスを明示的にモデル化しなければならないためです。',
            '複雑な条件ロジックを持つ関数には、この拡張を使ってください：「バグを特定する前に：この関数の各分岐を通る入力データを一歩ずつ追跡してください。null、空文字列、想定外の型が伝播しうるすべてのパスを特定してください。その上で、未処理の状態に到達するすべてのパスを列挙してください。」',
          ],
        },

        security: {
          id: 'security',
          title: 'セキュリティ重視の AI コードレビューはどう行いますか？',
          content: [
            '実際の脆弱性データセットで学習した AI 搭載 SAST（Static Application Security Testing）ツールは、2025年の第三者比較で AI 生成コードに対して84～92/100を記録しました（PromptQuorum は測定していません）。',
            'ルールベースの静的解析は固定のパターンを適用しますが、AI 支援のツールはコードパス同士がどう作用するかも推論します。両者は補完関係にあり、そのため多くのチームがルールエンジンをマージゲートとし、その横で AI レビュアーまたはスキャナーを実行しています。',
            'AI 生成コードを対象とした2025年の第三者比較（sanj.dev；PromptQuorum は測定していません）でスコアが付けられた、セキュリティ重視のツール3つ：',
          ],
          columns: ['ツール', 'スコア（第三者）', '誤検知率（出典の記載）', '最適な用途'],
          rows: [
            { 'ツール': '[Snyk Code + DeepCode AI](https://snyk.io)', 'スコア（第三者）': '92/100', '誤検知率（出典の記載）': '8%', '最適な用途': 'IDE 連携で毎日リリースするチーム' },
            { 'ツール': '[Semgrep Enterprise](https://semgrep.dev)', 'スコア（第三者）': '87/100', '誤検知率（出典の記載）': '12%', '最適な用途': 'Policy-as-Code；カスタム YAML ルールパック' },
            { 'ツール': '[GitHub Advanced Security (CodeQL)](https://codeql.github.com)', 'スコア（第三者）': '84/100', '誤検知率（出典の記載）': '5%', '最適な用途': 'GitHub 中心の組織；深いセマンティック解析' },
          ],
          tableFormat: true,
          image: '/images/code-review-security-steps-ja.svg',
          imageCaption: 'AIコードレビュー用プロンプトの4つのセキュリティ分類：インジェクション、認証、シークレット、ビジネスロジック。',
        },

        securityDetails: {
          content: [
            'Snyk Code は、開発者がコードを書いている最中に、PR が開かれる前から、SQL インジェクション、クロスサイトスクリプティング（XSS）、脆弱な暗号のデフォルト設定、ハードコードされた認証情報をリアルタイムで検出します。CodeQL は抽象構文木（AST）を用いたセマンティック解析を行うため、パターンマッチングのツールが見落とす、複数ステップにわたる複雑な脆弱性の連鎖を検出できます。',
          ],
        },

        bugTriaging: {
          id: 'bug-triaging',
          title: 'AI バグトリアージとは？',
          content: [
            'AI 搭載のバグトリアージは、バグを重大度で分類し、本番環境への影響を予測し、問題を適切なエンジニアに振り分けることで、エンジニアが優先度の議論に費やす時間を減らします。',
            'AI バグトリアージは、検出の後に続く工程です。Khaleefulla、Sudeep、Savithri の論文（[IJERT](https://www.ijert.org/automated-bug-categorization-and-task-assignment-system-using-artificial-intelligence-a-comprehensive-frame-work-for-enhanced-software-development-workflow-optimization)）では、著者らが自らのシステムについて、バグ分類で85%超の精度、優先度予測で82%の適合率、平均トリアージ時間の65%短縮を報告しています。これらは著者ら自身の結果であり、PromptQuorum が測定したものではありません。',
            '効果は主に、修正が速くなることではなく、分類と振り分けが速くなることによるものです。重大度の基準はプロジェクトごとに異なるため、あるシステムで報告された精度が自社に当てはまるとは限りません。頼る前に、自社のバックログで試験運用してください。',
          ],
          callouts: [
            { type: 'info', label: '豆知識', text: 'AI トリアージの時間短縮の主因は、修正が速くなることではなく、分類と振り分けが速くなることです。エンジニアは優先度の議論に費やす時間を減らし、重要な問題の解決により多くの時間を使えます。' },
          ],
        },

        contextWindow: {
          id: 'context',
          title: 'コンテキストウィンドウの大きさがコードベースの範囲を決めるのはなぜですか？',
          content: [
            'モデルのコンテキストウィンドウは、コードベースのどれだけを同時に分析できるかを決めます。1つのファイル、PR の差分全体、リポジトリ全体のどれをレビューするかによって、検出できるバグが変わります。',
            'クラウドのフロンティアモデルのコンテキストウィンドウは現在約1Mトークンで、Llama 4 Scout のようなオープンウェイトモデルはローカルで10Mトークンに達し、コードがインフラの外に出ることはありません。コード行数は1行あたり約10～13トークンとした推定値です；現在の上限は各ベンダーのドキュメントで確認してください。',
          ],
          columns: ['モデルの種類', 'コンテキストウィンドウ', 'コード行数（推定）', 'ユースケース'],
          rows: [
            { 'モデルの種類': 'クラウドのフロンティアモデル', 'コンテキストウィンドウ': '約1Mトークン', 'コード行数（推定）': '約75,000～100,000行', 'ユースケース': 'プロジェクト全体の PR レビュー' },
            { 'モデルの種類': 'Llama 4 Scout（ローカル、Meta）', 'コンテキストウィンドウ': '10Mトークン', 'コード行数（推定）': '約750,000～1,000,000行', 'ユースケース': '最大のコンテキスト、完全にプライベート' },
          ],
          tableFormat: true,
        },

        globalContext: {
          id: 'regional',
          title: '地域の規制は AI コードレビューにどう影響しますか？',
          content: [
            '欧州企業がソースコードを外部の AI API に送る場合、特にコードまたはそれが扱うデータが個人データの処理に関わる場合、導入前に GDPR 第35条に基づくデータ保護影響評価（DPIA）が必要になる可能性があります。個人データが処理される場合、AI 支援のコードレビューには GDPR と EU AI Act が同時に適用されうるため、展開前にデータ保護責任者を関与させてください。これは一般的な情報であり、法的助言ではありません。要件はデータ保護責任者または弁護士に確認してください。',
            'EU のチーム向けに、CodeRabbit は Enterprise プランでセルフホスト型のデプロイを提供しています（ドキュメントによると500席以上）が、セルフホストのエージェントでも、プロンプトとコードは設定した LLM プロバイダーに送信されます。Mistral AI（フランス）のモデルを含むオープンウェイトモデルは、コードをサードパーティのクラウドの外に置く必要があるチーム向けに、Ollama 経由でローカルで実行できます。',
            '中国のチームは、Qwen3（Alibaba）やDeepSeekなどのオープンウェイトモデルをローカルに配置してコードレビューに使えます。どちらも中国語のコメントやドキュメントに対応し、多言語のコードベースで役立ちます。日本でMETIのデータガバナンス指針に沿うチームは、Llama 4 ScoutやLlama 3.3を使ったレビューをOllamaでローカル実行できます。Llama 4 ScoutはOllamaでは67 GBのダウンロードで、相応のメモリが必要ですが、コードが外部APIに渡りません。',
          ],
        },

        relatedReading: {
          title: '関連資料',
          items: [
            '[AI でより良いコードを書く](/ja/prompt-engineering/write-better-code-with-ai) —— レビューしやすい出力を生むコード生成用プロンプトの構造化方法',
            '[プロンプトエンジニアリングとは？](/ja/prompt-engineering/what-is-prompt-engineering) —— 構造化した AI 指示を書くための基本テクニック',
            '[AI の限界——LLM にできないこと](/ja/prompt-engineering/ai-limitations-what-llms-cant-do) —— AI コードレビューが誤検知を出し、文脈依存のバグを見逃す構造的な理由',
            '[Chain-of-Thought プロンプティング](/ja/prompt-engineering/chain-of-thought-prompting) —— 複雑なロジックバグの検出で実行パスを追跡するための推論テクニック',
            '[プロンプトインジェクションとセキュリティ](/ja/prompt-engineering/prompt-injection-and-security) —— コードレビューの操作を含む、AI 支援開発ワークフローのセキュリティ脆弱性',
            '[RAG 解説](/ja/prompt-engineering/rag-explained) —— Greptile のようなコードベース全体をインデックス化するツールが、検索でモデルの上限を超えてコンテキストを広げる仕組み',
            '[コードレビューに最適なローカル LLM](/ja/local-llms/best-local-llms-code-review) —— 非公開コードのレビュー向けローカルモデルの代替',
            '[コーディングに最適なローカル LLM](/ja/local-llms/best-local-llms-for-coding) —— Kimi K2.6、Qwen 3.6、Devstral をコーディングタスクでランキング',
            '[制約付きプロンプティング](/ja/prompt-engineering/constrained-prompting) —— 「スタイルにコメントしない」という指示の背後にある手法',
          ],
        },
        howToStart: {
          id: 'how-to',
          title: 'AI をコードレビューに使う方法',
          numberedItems: [
            '**コードのレビューを頼む前に、コードベースのアーキテクチャ、命名規則、制約を AI に説明します。** 短いコンテキスト文書を渡します：「これは Next.js アプリです。TypeScript の strict モードを使い、`any` 型は使わず、すべてのコンポーネントに JSDoc が必要で、すべての API エンドポイントにレート制限が必要です。」これがないと、AI はプロジェクト固有の問題を見逃す汎用的なコメントを出します。',
            '**セキュリティ、パフォーマンス、ロジック、一貫性といった特定のバグカテゴリを確認するよう AI に依頼します。** 「このコードをレビューして」ではなく、「セキュリティ脆弱性（入力、認証、データ露出）をレビューし、その後このパターンが確立済みのエラー処理と一致するか確認して」と依頼します。具体的な質問のほうが、焦点の定まった有用なフィードバックを生みます。',
            '**Chain-of-Thought（CoT）プロンプティングを使い、フィードバックを出す前に実行を追跡させます。** 複雑な関数には「入力 X に対する実行を追跡し、その後ロジックエラーを特定して」と依頼します。これにより AI の推論が見えるようになり、人間が見落としかねない微妙なバグを捉えられます。',
            '**リスクの高い変更（認証、決済、インフラ）にはマルチモデルのコードレビューを使います。** 同じコードを、異なるベンダーの3つのモデルに通します。3つとも同じ問題を指摘した場合は強いシグナルです。1つのモデルだけが検出した場合は、慎重に調査します。',
            '**AI は最終判断者ではなく、一次フィルターとして扱います。** AI は明らかなバグ（return の欠落、型の不一致、SQL インジェクションのパターン）の検出に優れていますが、文脈依存の問題（パフォーマンスへの影響、スケーリングの問題、チームの規約）は見逃すことがあります。AI によるフィードバックは、必ず人間がレビューしてください。',
          ],
        },

        commonMistakes: {
          id: 'common-mistakes',
          title: 'AI コードレビューのよくある間違い',
          mistakes: [
            {
              mistake: 'デフォルト設定のまま、プロンプトをカスタマイズせずに AI レビューを導入する。',
              problem: 'デフォルトの AI レビューは、コメントの大半がスタイルに関するものになりえます。開発者はすべてのコメントを無視し始め、重大なセキュリティ指摘が埋もれます。',
              fix: '5要素のプロンプトフレームワークを使います。スタイルと命名を明示的に除外し、ロジック、セキュリティ、パフォーマンスにスコープを絞ります。',
            },
            {
              mistake: 'AI コードレビューを唯一のレビュー層として使う。',
              problem: 'Greptile の2025年7月のベンチマークで、AI レビュアーが検出した埋め込みバグは44～82%で、100%ではありません。文脈依存の問題（スケーリングへの影響、チームの規約、ビジネスロジックのエラー）には人間の判断が必要です。',
              fix: 'AI は一次フィルターです。人間のレビュアーは、アーキテクチャ、ビジネスロジック、AI が見逃すバグに集中します。',
            },
            {
              mistake: 'コードベースの文脈なしで PR の差分だけをレビューする。',
              problem: 'ファイルをまたぐ相互作用が原因のバグは、変更された行しか見ないツールには見えません。ある関数の変更が別ファイルの呼び出し元を壊しても、検出されません。',
              fix: '各ベンダーのドキュメントで、リポジトリのどこまでの文脈を使うか確認します。リスクの高い変更にはリポジトリ全体をインデックス化するツールを選び、差分中心のレビューはリスクの低い PR に限ります。',
            },
            {
              mistake: 'AI コメントに対する開発者のアクション率を測定しない。',
              problem: '開発者が対応した AI コメントの割合を追跡しないと、ツールが価値を生んでいるのかノイズを生んでいるのか判断できません。チームは AI レビューが機能していると思い込んでいても、すでに崩壊しているかもしれません。',
              fix: 'アクション率を毎月追跡します。40%を下回ったらプロンプトのスコープを絞ります。20%を下回る場合は、ツールが純粋なノイズを出しているので、再設定するか入れ替えます。',
            },
          ],
        },

        faq: {
          id: 'faq',
          title: 'AI コードレビュー FAQ',
          faqs: [
            {
              q: '2026年で最も正確なAI コードレビューツールはどれですか？',
              a: 'すべてのテストで最も正確なツールはありません。Greptile が2025年7月に5つのオープンソースリポジトリの50件のバグで実施したベンチマークでは、Greptile が82%、Cursor Bugbot が58%、GitHub Copilot が52%、CodeRabbit が44%を検出しました（デフォルト設定、ホスト型プラン）。Greptile はテスト対象のツールの1つを販売しており、独立した結果は異なる可能性があるため、数値は出発点として使い、自社のプルリクエストで2週間のトライアルを行ってください。セキュリティスキャンについては、Snyk Code は別カテゴリで、プルリクエストのレビュアーを補完するスキャナーです。',
            },
            {
              q: 'CodeRabbit vs Greptile：どちらを選ぶべきですか。CodeRabbitは導入する価値がありますか。',
              a: '仕込みバグの検出率を最優先するならGreptileです。同社の2025年7月のテストでは82%、CodeRabbitは44%でした。Proはシート料金なしで、1クレジット$1の前払い制です。公開リポジトリの無料レビュー、固定のレビュー単価（Essentials $1、Advanced $3）、AdvancedのPR Security Reviewを重視するならCodeRabbitです。どちらも14日間の試用があり、セルフホストはEnterpriseに限られます。CodeRabbitが見合うかはPRの件数と大きさ次第なので、過去の履歴から請求額を見積もってください。',
            },
            {
              q: 'CodeRabbit と Greptile は無料ですか？',
              a: '一部は無料です。CodeRabbitは公開リポジトリを無料でレビューし、Freeプランでは非公開リポジトリにPR要約とIDE・CLIのレビューを提供します。非公開PRの本格的なレビューは1件$1（Essentials）または$3（Advanced）で、14日間の試用があります。Greptile Starterはアクティブな開発者1名まで月50クレジット付きで無料です。Proのクレジットは1つ$1で、条件を満たす非商用のオープンソースプロジェクトは無料利用を申請できます。',
            },
            {
              q: 'Greptile は Bitbucket に対応していますか？',
              a: '対応しています。Greptileの公式資料によると、GitHub、GitLab、Bitbucket、Cursor Originで動作し、料金ページではセルフホストのEnterprise導入先にBitbucket Data Centerが挙げられています。CodeRabbit、Qodo、Cursor BugbotもBitbucket対応を明記しています。',
            },
            {
              q: 'Greptile のおすすめの代替ツールは何ですか？',
              a: '近い代替はCodeRabbit、Qodo、Cursor Bugbot、GitHub Copilotのコードレビュー、Graphite Agentです（Cursorは2025年12月19日にGraphiteの買収を発表しました）。Greptileの2025年7月のテストでは、Bugbotが58%、Copilotが52%、CodeRabbitが44%で、Qodoは対象外でした。Gitプラットフォーム、料金体系（レビュー単位、クレジット、従量）、導入形態（セルフホストはCodeRabbit、Greptile、QodoともにEnterprise機能）で選びます。',
            },
            {
              q: 'セルフホストやオンプレミス導入に対応するAIコードレビューツールはどれですか。自分のLLMキーは使えますか。',
              a: 'CodeRabbit（Enterprise プラン。ドキュメントによると500席以上の顧客に提供され、GitHub Enterprise Server、GitLab セルフマネージド、Azure DevOps、Bitbucket Data Center に対応）、Greptile（Enterprise）、Qodo（Enterprise：シングルテナント SaaS、オンプレミス、エアギャップ）がセルフホストを文書化しています。セルフホストの CodeRabbit でも、プロンプトとソースコードは設定した LLM プロバイダーに送信され、ドキュメントでは独自の LLM プロバイダーまたはアカウントを接続できるとされています。CodeRabbit の CLI はプルリクエスト前にローカルの変更をレビューしますが、CodeRabbit のバックエンドで認証されます。コードをインフラの外に出せない場合は、オープンウェイトモデルをローカルで実行してください。',
            },
            {
              q: 'Snyk は AI コードレビューツールですか？',
              a: 'Snyk CodeはAI支援付きのセキュリティスキャナーで、IDE、プルリクエスト、CIでコードを検査します。Snykのプランページにはリアルタイムスキャンやソース管理との連携はありますが、PRのAI要約や一般的なコードレビューの記載はありません。Freeは月100回のSnyk Codeテスト、Teamは開発者10名までで月$25から、Enterpriseはクレジット制です。CodeRabbitやGreptileなどのPRレビュアーと組み合わせてください。SonarQubeも主にルールベースの静的解析で、LLMレビュアーではありません。',
            },
            {
              q: 'AI コードレビューはレビュー時間をどれだけ短縮しますか？',
              a: 'どのチームにも当てはまる独立した数値は見つかりませんでした。ベンダーのページは個別の顧客の声を載せていて、たとえばRipplingの技術責任者はCursor Bugbotがコードレビュー時間の40%を取り戻すのに役立つと述べています。Khaleefullaらの論文（IJERT）では、AIトリアージシステムで平均トリアージ時間が65%短くなったと著者が報告しています。試用の前後で、自分たちのレビュー時間とAIコメントへの対応率を測ってください。',
            },
            {
              q: 'AI コードレビューは従来の静的解析（SAST）とどう違いますか？',
              a: 'ルールベースのSASTは固定の脆弱性シグネチャを適用するため結果は再現できますが、コードパス同士の相互作用を見落とすことがあります。AIツールは文脈を踏まえた推論を加える一方、実行ごとに出力が変わることがあります。sanj.devはAI生成コードに対してSnyk Code、Semgrep Enterprise、CodeQLを84〜92/100と評価しました（PromptQuorumの測定ではありません）。両者は補完関係にあります。',
            },
            {
              q: 'AI コードレビューは欧州チームにとって GDPR に準拠していますか？',
              a: '自動的には準拠しません。個人データの処理に関わるソースコードを外部の AI API に送る場合、GDPR 第35条に基づくデータ保護影響評価（DPIA）が必要になる可能性があります。データ保護責任者に相談してください。GDPR と EU AI Act は同時に適用される場合があります。厳格な要件がある場合は、セルフホスト（CodeRabbit Enterprise。500席以上の顧客に提供され、コードは設定した LLM プロバイダーに送信されます）を使うか、Ollama 経由でオープンウェイトモデルをローカルで実行し、コードがインフラの外に出ないようにしてください。',
            },
            {
              q: 'Chain-of-Thought プロンプティングは AI コードレビューの品質を改善しますか？',
              a: 'はい。複数の条件分岐を持つ複雑なロジックでは、Chain-of-Thought（CoT）プロンプティングによって、指摘を生成する前に各実行パスでのデータフローをモデルに追跡させます。これにより、パターンマッチングでは見落とすロジックバグが見つかります。モデルは、よくあるエラーのテンプレートとコードを照合するのではなく、null 値や想定外の入力型が関数内でたどりうるすべてのパスを明示的にモデル化する必要があるためです。CoT はセキュリティ上重要な関数や複雑な状態管理で最も効果的です。遅延が増えるため、単純なユーティリティ関数には不要です。',
            },
            {
              q: 'AI コードレビューコメントのうち、実際に役立つ割合はどれくらいですか？',
              a: '検証できた公開数値は確認できておらず、割合はツール、プロンプト、コードベースによって異なるため、測定してください。1か月間、開発者が対応した AI コメントの割合を数えます。コメントの大半が無視されている場合は、スコープを絞ります——スタイルのコメントを明示的に除外し、ロジック、セキュリティ、パフォーマンスの指摘のみを求め、再測定してください。',
            },
            {
              q: 'コードレビューに最適な AI モデルはどれですか？',
              a: '唯一の最適なモデルはありません。リスクの高い変更を、異なるベンダーの2～3モデルに通し、複数のモデルが指摘した問題を確度の高いものとして扱ってください。モデルは、コンテキストウィンドウ（クラウドのフロンティアモデルは約1Mトークン、コード約75,000～100,000行；Llama 4 Scout はローカルで10Mトークンに対応）、スコープ指示への従い方、レビュー1回あたりのコストが異なります。標準化する前に、既知のバグを含む過去の自社プルリクエストで候補を試してください。',
            },
            {
              q: 'AI コードレビューの誤検知はどう減らせますか？',
              a: '3つの手法があります。(1) プロンプトのスコープを明示する——「ロジックバグ、セキュリティ脆弱性、パフォーマンスの退行のみをレビューし、スタイルや命名にはコメントしないこと」；(2) ノイズ除外の指示を加える——「カテゴリに該当するものがなければ『該当なし』と書き、水増しのコメントを加えないこと」；(3) 複雑な関数には Chain-of-Thought を使う——指摘を出す前に実行パスを追跡させる。開発者が対応したコメントの割合を追跡し、40%を下回ったらスコープを絞ってください。',
            },
            {
              q: 'AI コードレビューを CI/CD パイプラインに組み込むにはどうすればよいですか？',
              a: 'ほとんどのツールは GitHub または GitLab のアプリやボットとして導入でき、すべてのプルリクエストを自動でレビューします。対応プラットフォームはツールによって異なるため、上の比較表を確認してください。AI レビューは他のチェック（リンター、ユニットテスト）と並行して実行し、マージのブロックは重大なセキュリティ指摘に限り、その他の指摘は開発者の判断に委ねる助言コメントにとどめます。',
            },
            {
              q: 'AI コードレビューは、専用の SAST ツールよりセキュリティ脆弱性をうまく検出できますか？',
              a: 'sanj.devなどの第三者比較では、セキュリティツールのSnyk Code、Semgrep Enterprise、CodeQLがAI生成コードで84〜92/100と評価されました（PromptQuorumの測定ではありません）。ルールベースの静的解析は、素早いマージ前の関門として今も有用です。AIレビュアーは文脈を加えますが、出力は実行ごとに変わり得ます。速度には軽量なSASTとLintを使い、認証・決済・インフラなど高リスクの変更にはAIレビューを追加してください。',
            },
            {
              q: '完全に非公開のコードに対して、AI コードレビューをローカルで実行できますか？',
              a: 'できます。Devstral Small 2（24B、Mistral AI、Ollamaでは15 GBのダウンロード）とLlama 4 Scout（67 GB、コンテキスト10M）は、Ollamaを使って自社ハードウェアで動かせます。推論がローカルで行われるためコードはクラウドのレビュアーに送られず、DPIAで扱う第三者処理の工程を省ける場合があります。ただし、モデルのダウンロードと更新の挙動はセキュリティ担当と確認してください。小型のローカルモデルは大型クラウドモデルが見つける問題を見落とすことがあるため、過去のPRで検証してください。',
            },
            {
              q: '小規模チーム（開発者10人未満）におすすめの AI コードレビューツールは何ですか？',
              a: 'チームがすでにコードレビューを含むCopilotプランを契約しているなら、GitHub Copilotのコードレビューは導入しやすい選択肢で、AIクレジットで課金されます。CodeRabbitは公開リポジトリを無料でレビューし、Greptile Starterは開発者1名まで無料、Snyk Code Freeは月100テスト、Qodoは14日間の試用のみです。Promptfoo（無料のオープンソース）はCI/CDのレビュー検証を自動化できます。レビュー単位の課金では、予算を決める前にPR件数を確認してください。',
            },
            {
              q: 'CodeRabbit vs Snyk：どちらが必要ですか？',
              a: '役割が異なります。CodeRabbitはPRレビュアーで、ロジックや設計、Advancedではセキュリティの指摘も行います。Snyk Codeはセキュリティスキャナーで、依存関係、コンテナ、IaCのスキャンとあわせて使えます。1つだけ選ぶなら、脆弱性スキャンの網羅性を求めるならSnyk、PRごとの素早いフィードバックにはCodeRabbitです。両方を併用するチームも多くあります。',
            },
            {
              q: 'Greptileのセキュリティレビューは指摘をPRに投稿しますか？費用は？',
              a: '投稿します。Greptileによると、セキュリティレビューはOpengrepのルールスキャン、依存関係のCVE確認、AIエージェントを組み合わせて各PRで動作し、全ユーザーで有効です。料金ページに別料金の記載はなく、レビューは1つ$1のクレジットを消費します。CodeRabbitはPR Security ReviewをAdvanced（1レビュー$3）に含めています。',
            },
            {
              q: 'SonarQube vs Greptile：非公開リポジトリに向くのは？',
              a: 'SonarQubeは固定の品質・セキュリティルールを適用し、Quality Gateでマージを止められます。Greptileはリポジトリを文脈にしたレビューコメントを書きます。非公開コードでは解析がどこで実行されるかを確認してください。GreptileのセルフホストはEnterpriseのみです。ルールエンジンをマージの関門に、AIレビュアーを第二の読み手にするチームが多くあります。',
            },
            {
              q: 'Greptileは使う価値がありますか？コメントのノイズは？',
              a: 'PromptQuorumはGreptileをテストしていません。公表されている82%の検出率は仕込んだバグを見つけたかだけを数え、誤検知やスタイル指摘を無視しているため、ノイズについては何も示しません。Proの14日間の試用で直近のPRを使い、対応されたコメントの割合と1レビューの消費クレジットを記録してください。',
            },
            {
              q: 'AIコードレビューに適したプロンプトは？',
              a: '役割、範囲、文脈、出力形式、ノイズ抑制のルールを指定します。例：「あなたはシニアTypeScriptエンジニアです。スタイルではなく、ロジックの不具合、考慮漏れの境界条件、脆弱性だけを確認してください。問題ごとに重大度、該当行、リスク、修正案を示してください。該当がない分類は『該当なし』と書いてください。」',
            },
          ],
        },

        sources: {
          id: 'sources',
          title: 'ソースと参考資料',
          items: [
            '[Greptile, 2025. "AI code review bug catch benchmark"](https://www.greptile.com/benchmarks) —— 5つのオープンソースリポジトリの埋め込みバグ50件で5つのツールを評価した、ベンダー実施の評価（2025年7月）；検出率82% / 58% / 52% / 44%の出典',
            '[CodeRabbitの料金](https://www.coderabbit.ai/pricing)と[プランの上限](https://docs.coderabbit.ai/management/plans) — レビュー単価、Freeプラン、オープンソース向け提供',
            '[CodeRabbit のセルフホストドキュメント](https://docs.coderabbit.ai/self-hosted/github) —— Enterprise のセルフホスト、対応プラットフォーム、500席以上の提供条件、独自 LLM プロバイダーのオプション',
            '[CodeRabbit CLI のドキュメント](https://docs.coderabbit.ai/cli) —— コミット前のローカルの変更のレビュー',
            '[OpenQodexのREADME](https://github.com/openqodex/openqodex)と[プライバシーのページ](https://github.com/openqodex/openqodex/blob/main/docs/privacy.md) — プッシュ前の無料オープンソースレビュー、レビュアーのデータの流れ、テレメトリ',
            '[Greptileの料金](https://www.greptile.com/pricing) — Starter、Proクレジット、レビュー階層、Enterpriseのセルフホスト',
            '[Qodo の料金](https://www.qodo.ai/pricing/) —— Pro Team と Enterprise のプラン、トライアル、オンプレミスのオプション',
            '[Snyk のプラン](https://snyk.io/plans/) —— Snyk Code の Free、Team、Enterprise の上限',
            '[Cursor Bugbotのドキュメント](https://cursor.com/docs/bugbot) — 対応Gitプラットフォームと課金',
            '[GitHub Docs: Copilot code review](https://docs.github.com/en/copilot/concepts/agents/code-review) —— コードレビューを含むプランと AI クレジット課金',
            '[Graphite, 2025. "Effective prompt engineering for AI code reviews"](https://graphite.com/guides/effective-prompt-engineering-ai-code-reviews) —— 誤検知を減らしシグナルを高める、範囲を絞ったプロンプトの技術ガイド',
            '[Sanjay, 2025. "Best AI Code Security Tools 2025: Snyk vs Semgrep vs CodeQL"](https://sanj.dev/post/ai-code-security-tools-comparison) —— AI 生成コードに対する3つの SAST ツールの第三者ベンチマーク（92 / 87 / 84のスコアの出典）',
            '[Khaleefulla、Sudeep、Savithri. "Automated Bug Categorization and Task Assignment System Using Artificial Intelligence" (IJERT)](https://www.ijert.org/automated-bug-categorization-and-task-assignment-system-using-artificial-intelligence-a-comprehensive-frame-work-for-enhanced-software-development-workflow-optimization) —— 著者ら自身の結果：分類精度85%超、優先度の適合率82%、トリアージ時間65%短縮',
            '[DigitalApplied「AI Code Review Automation: Complete Guide」](https://www.digitalapplied.com/blog/ai-code-review-automation-guide-2025) — レビューツールの概要とベンダー公表値',
            '[Greptileセキュリティレビュー](https://www.greptile.com/security-check) — PRで実行されるスキャンの種類',
            '[Greptileのセキュリティ方針](https://www.greptile.com/security) — セルフホスト、LLMプロバイダー、AI学習のオプトアウト',
            '[Martian Code Review Bench](https://withmartian.com/post/code-review-bench-v0) — AIコードレビュアーのオープンソースベンチマーク',
            '[Cursor Bugbot](https://cursor.com/bugbot) — 1レビューの平均費用',
            '[Grok「Cursor is now Grok Build」](https://grok.com/news/cursor-is-now-grok-build) — 所有者と製品名',
            '[Graphiteの料金](https://graphite.com/pricing) — プランとAIレビュー',
            '[Ollama: devstral-small-2](https://ollama.com/library/devstral-small-2)と[llama4](https://ollama.com/library/llama4) — ダウンロードサイズとコンテキスト長',
            '**注：** 検出率はベンダーの報告によるもので、PromptQuorum が測定したものではありません；価格は上記のベンダーページの定価です。AI コードレビューは変化の速い市場です——購入前に、ベンダーのウェブサイトで最新の料金とプラットフォーム対応を確認してください。',
          ],
        },

      },
    },

    zh: {
      designSkin: 'hub',
      theme: 'Use Cases',
      heroImage: '/images/ai-code-review-overview-hero-zh.webp',
      title: 'AI 代码审查 2026：工具排名（CodeRabbit、Greptile、Snyk）与提示框架',
      intro: 'AI 代码审查工具在 Greptile 于 2025 年 7 月针对五个开源仓库的 50 个缺陷运行的基准测试中，检出了 44–82% 的植入缺陷。请把厂商自测的数字仅作方向性参考：Greptile 销售被测工具之一，独立测试的结果可能不同。实际难题在于信噪比：AI 审查工具可能把逻辑和安全方面的发现淹没在风格评论之中，让开发者学会忽略它们。限定范围、优先关注安全与逻辑而非格式的提示，是最主要的改进手段。',
      leadAnswerBlock: '**在 Greptile 于 2025 年 7 月针对 50 个植入缺陷运行的基准测试中，Greptile 检出 82%，Cursor Bugbot 58%，GitHub Copilot 52%，CodeRabbit 44%。由于该测试由厂商自行运行，请同时比较价格、平台与自托管，并在自己的 Pull Request 上试用两款工具。**',
      publishDate: '2026-03-24',
      dateModified: '2026-12-22',
      toc: [
        { label: '关键要点', anchor: 'key-takeaways' },
        { label: 'AI 代码审查实际做什么', anchor: 'what-it-does' },
        { label: 'AI 代码审查工具比较', anchor: 'tools' },
        { label: 'CodeRabbit 与 Greptile 对比', anchor: 'coderabbit-vs-greptile' },
        { label: 'Greptile 的替代方案', anchor: 'greptile-alternatives' },
        { label: 'Snyk 和 SonarQube 与 AI 审查工具的区别', anchor: 'snyk-sonarqube' },
        { label: 'Pull Request 安全检查', anchor: 'security-checks' },
        { label: '自托管与自带 LLM 方案', anchor: 'self-hosted-byo' },
        { label: '信噪比问题', anchor: 'signal-noise' },
        { label: '如何为 AI 代码审查编写提示', anchor: 'prompts' },
        { label: '代码审查提示框架', anchor: 'framework' },
        { label: '以安全为导向的 AI 代码审查', anchor: 'security' },
        { label: 'AI 缺陷分诊', anchor: 'bug-triaging' },
        { label: '上下文窗口与代码库覆盖范围', anchor: 'context' },
        { label: '全球与地区性考量', anchor: 'regional' },
        { label: '如何使用 AI 进行代码审查', anchor: 'how-to' },
        { label: '常见错误', anchor: 'common-mistakes' },
        { label: '相关阅读', anchor: 'related-reading' },
        { label: '常见问题', anchor: 'faq' },
        { label: '来源', anchor: 'sources' },
      ],
      seoTitle: 'AI代码审查：CodeRabbit、Greptile、Snyk',
      metaDescription: 'CodeRabbit、Greptile、Snyk、Qodo对比：价格、免费版、自托管、Bitbucket支持，以及厂商自测的44–82%缺陷检出率。',
      ogTitle: 'AI 代码审查 2026：工具排名（CodeRabbit、Greptile、Snyk）与提示框架',
      ogDescription: 'CodeRabbit、Greptile、Snyk、Qodo对比：价格、免费版、自托管和厂商自测检出率，另附可减少风格噪声的 5 部分提示框架。',
      twitterTitle: 'AI 代码审查 2026：工具排名与提示框架',
      twitterDescription: 'CodeRabbit、Greptile、Snyk、Qodo对比：价格、免费版、自托管和检出率，内附 5 部分提示框架。',
      readTime: '阅读约13分钟',
      educationalLevel: 'Intermediate',
      aboutTopics: ['AI 代码审查', 'CodeRabbit', '静态分析'],
      howToName: '如何使用 AI 进行代码审查',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        url: 'https://www.promptquorum.com/zh/prompt-engineering/ai-code-review',
        inLanguage: 'zh',
        headline: 'AI 代码审查 2026：工具排名（CodeRabbit、Greptile、Snyk）与提示框架',
        description: '对比 CodeRabbit、Greptile、Qodo、Cursor Bugbot、GitHub Copilot 和 Snyk 的价格、免费版、自托管以及厂商自测缺陷检出率（44–82%），并附可减少审查噪声的 5 部分提示框架。',
        datePublished: '2026-03-24',
        dateModified: '2026-12-22',
        proficiencyLevel: 'Intermediate',
        author: { '@type': 'Organization', name: 'PromptQuorum' },
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com', logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' } },
        image: buildOgImageObject(OG_SLUG, 'zh'),
        keywords: ['AI 代码审查', '代码审查工具', 'CodeRabbit', 'Greptile', '静态分析', 'SAST', 'GitHub Copilot', '提示工程', '安全测试'],
        mentions: [
          { '@type': 'SoftwareApplication', name: 'CodeRabbit' },
          { '@type': 'SoftwareApplication', name: 'Greptile' },
          { '@type': 'SoftwareApplication', name: 'Snyk Code' },
          { '@type': 'SoftwareApplication', name: 'GitHub Copilot' },
          { '@type': 'SoftwareApplication', name: 'Qodo' },
          { '@type': 'SoftwareApplication', name: 'Cursor Bugbot' },
          { '@type': 'SoftwareApplication', name: 'Graphite Agent' },
        ],
        about: [
          { '@type': 'Thing', name: 'AI 代码审查工具', description: '自动分析代码拉取请求并识别缺陷、安全漏洞和风格问题的软件工具' },
          { '@type': 'Thing', name: '信噪比问题', description: 'AI 代码审查评论可能以风格问题为主，而非逻辑缺陷' },
          { '@type': 'Thing', name: '面向代码审查的提示工程', description: '通过构造 AI 指令，使逻辑和安全方面的发现优先于风格评论的技巧' },
          { '@type': 'Thing', name: '思维链提示', description: '要求 AI 模型在识别缺陷之前逐步追踪执行路径的方法' },
          { '@type': 'Thing', name: '代码审查自动化', description: '将 AI 代码审查工具集成到 CI/CD 管道和拉取请求工作流中' },
          { '@type': 'Thing', name: 'AI 代码审查中的数据保护', description: '在欧洲数据保护要求下使用 AI 代码审查时需要考虑的事项' },
        ],
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['.article-intro', '.key-takeaways']
        }
      },
      howToSchema: {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        inLanguage: 'zh',
        name: '如何使用 AI 进行代码审查',
        step: [
          { '@type': 'HowToStep', position: 1, name: '向 AI 说明代码库架构和约束' },
          { '@type': 'HowToStep', position: 2, name: '要求检查具体的缺陷类别，而不是泛泛审查' },
          { '@type': 'HowToStep', position: 3, name: '使用思维链追踪执行路径' },
          { '@type': 'HowToStep', position: 4, name: '对高风险变更运行多模型审查' },
          { '@type': 'HowToStep', position: 5, name: '把 AI 当作初筛过滤器，而不是最终裁决者' },
        ],
      },
      quickFacts: [
        '**在 Greptile 运行的测试中检出率最高：** Greptile 为 82%（厂商自测，2025 年 7 月，50 个植入缺陷）——Cursor Bugbot 58%，GitHub Copilot 52%，CodeRabbit 44%',
        '**计费方式不同：** CodeRabbit 在 Essentials 上每次审查 $1（Advanced 为 $3）；Greptile Pro 每个审查积分 $1；Cursor Bugbot 每次审查约 $1.00–$1.50；Snyk Code Team 每月 $25 起',
        '**免费选项：** CodeRabbit 免费审查公开仓库，私有仓库可用 PR 摘要；Greptile Starter 供 1 名开发者使用；Snyk Code Free 每月 100 次测试',
        '**自托管：** 仅限企业版方案，涉及 CodeRabbit（据其文档为 500+ 席位）、Greptile 和 Qodo',
        '**信号问题：** AI 审查工具可能把逻辑和安全方面的发现淹没在风格评论之中——请衡量开发者实际采纳的评论占比',
        '**解决办法：** 限定范围的提示（5 部分框架）能让评论更多地转向逻辑和安全',
      ],
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        inLanguage: 'zh',
        name: 'AI 代码审查工具比较 2026',
        numberOfItems: 5,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Greptile', description: '在 Greptile 2025 年 7 月的基准测试（厂商自测）中检出率为 82%。提供面向一名开发者的免费 Starter 方案；Pro 为每次审查额度 $1。企业版支持自托管。' },
          { '@type': 'ListItem', position: 2, name: 'Cursor Bugbot', description: '在同一基准测试中检出率为 58%。按用量计费。支持 GitHub、GitLab、Bitbucket 和 Azure DevOps Services。' },
          { '@type': 'ListItem', position: 3, name: 'GitHub Copilot', description: '在同一基准测试中检出率为 52%。代码审查包含在 Copilot Pro、Pro+、Max、Business 和 Enterprise 中；按 AI 额度计费。' },
          { '@type': 'ListItem', position: 4, name: 'CodeRabbit', description: '同一基准测试中检出率 44%。Essentials 每次 $1，Advanced $3。公开仓库免费。' },
          { '@type': 'ListItem', position: 5, name: 'Qodo', description: '未纳入该基准测试。Pro Team 每月 $30 起（共享积分）；Enterprise 支持本地和隔离网络部署。' },
        ],
      },
      sections: {

        tldr: {
          title: '关键要点',
          isTldr: true,
          items: [
            '在 Greptile 于 2025 年 7 月运行的基准测试中（50 个植入缺陷），AI 审查工具检出了 44–82%：Greptile 82%，Cursor Bugbot 58%，GitHub Copilot 52%，CodeRabbit 44%——属厂商自测，仅供方向性参考',
            '计费正转向按次收费：CodeRabbit 在 Essentials 上每次审查 $1、Advanced 上 $3，Greptile Pro 每积分 $1，Cursor Bugbot 平均每次约 $1.00–$1.50；Snyk Code Team 每月 $25 起',
            'CodeRabbit 免费审查公开仓库，Greptile Starter 对 1 名开发者免费；Qodo 提供 14 天试用，但没有长期免费套餐',
            '自托管是 CodeRabbit（据其文档面向 500+ 席位的客户）、Greptile 和 Qodo 的企业版功能；自托管的 CodeRabbit 仍会把代码发送给你配置的 LLM 提供商',
            'AI 审查工具可能把逻辑和安全方面的发现淹没在风格评论之中；我们没有找到可验证的公开数据集来量化这一比例，因此请衡量开发者采纳评论的占比，并用限定范围的提示来提高它',
            'Snyk Code 是安全扫描器（在 2025 年对三款安全工具的第三方对比中得分 92/100），不是通用的拉取请求审查工具——请与 AI 审查工具搭配使用',
            '在云端 AI 代码审查处理涉及个人数据的源代码之前，GDPR 可能要求进行数据保护影响评估（第 35 条）——请咨询你的数据保护官',
            '云端前沿模型的上下文窗口约为 1M 令牌（约 75,000–100,000 行代码，为估算值）；开源权重的 Llama 4 Scout 在本地支持 10M 令牌',
          ],
        },

        definition: {
          id: 'what-it-does',
          title: 'AI 代码审查实际做什么',
          snippets: [
            { type: 'in-one-sentence', text: 'AI 代码审查是一道初筛：在 pull request 打开的那一刻就暴露逻辑缺陷、安全问题和规范违规，让人工审查者把时间花在逻辑和架构上，而不是变量命名。' },
            { type: 'in-plain-terms', text: '可以把它看作代码版的拼写检查。在同事翻开你的 pull request 之前，它就把显而易见的问题挑出来了，于是人工审查讨论的是方案对不对，而不是你是否漏了一个 null 判断。' },
          ],
          content: [
            'AI 代码审查工具分析拉取请求、检测逻辑缺陷、标记安全漏洞、强制执行编码规范，并生成可操作的修复建议——只需几秒，而人工同行审查需要数小时。',
            '传统的同行代码审查往往是软件开发工作流中最耗时的任务之一，要求资深工程师在自己的工作与评审他人代码之间来回切换。AI 代码审查工具直接集成到 CI/CD 管道和拉取请求工作流中——GitHub、GitLab、Bitbucket 和 Azure DevOps——在 PR 打开的那一刻就开始分析代码，无需等待人工审查者有空。',
          ],
        },

        toolComparison: {
          id: 'tools',
          title: 'AI 代码审查工具：该选哪一个',
          content: [
            '在 Greptile 于 2025 年 7 月运行的基准测试中，针对 50 个植入缺陷，Greptile 检出 82%，Cursor Bugbot 58%，GitHub Copilot 52%，CodeRabbit 44%（默认设置，托管方案）。Greptile 销售被测工具之一，独立测试的结果可能不同，因此请把这些数字当作方向性参考，而不是定论。',
            'CodeRabbit 现在对新客户按次计费：Essentials 每次审查 $1（最多 25 个文件），Advanced 每次 $3（最多 50 个文件），Enterprise 从约定预算中扣除。公开仓库免费审查，Free 套餐为私有仓库提供 PR 摘要以及 IDE 和 CLI 审查。原有按席位订阅保持原价（Essentials 按年付费时每位开发者每月 $24）。',
            'Greptile Starter 对 1 名活跃开发者免费（每月 50 积分）。Pro 没有席位费：每积分 $1，Base 审查用 1 积分，Plus 用 3，Apex 用 10。Qodo Pro Team 每月 $30 起，含 2,000 个团队共享积分（据 Qodo，约 19 次 PR 审查），没有长期免费套餐。GitHub Copilot 代码审查在 Copilot Pro、Pro+、Max、Business 和 Enterprise 中提供（不含 Copilot Free），消耗 AI 积分——GitHub 公布的平均值约为每次 $0.25（Lite）、$1.50（Balanced）和 $10（Max），另需 GitHub Actions 分钟数。',
          ],
          columns: ['工具', '检出率（厂商测试）', 'Git 平台', '自托管', '标价'],
          rows: [
            { '工具': '[Greptile](https://www.greptile.com)', '检出率（厂商测试）': '82%', 'Git 平台': 'GitHub、GitLab、Bitbucket、Cursor Origin', '自托管': '企业版', '标价': '免费 Starter；Pro 每个额度 $1' },
            { '工具': '[Cursor Bugbot](https://cursor.com/bugbot)', '检出率（厂商测试）': '58%', 'Git 平台': 'GitHub、GitLab、Bitbucket、Azure DevOps', '自托管': '支持自托管 Git', '标价': '按用量，每次约 $1.00–$1.50' },
            { '工具': '[GitHub Copilot](https://github.com/features/copilot)', '检出率（厂商测试）': '52%', 'Git 平台': 'GitHub', '自托管': '否', '标价': '含于付费方案；按 AI 额度计费' },
            { '工具': '[CodeRabbit](https://www.coderabbit.ai)', '检出率（厂商测试）': '44%', 'Git 平台': 'GitHub、GitLab、Azure DevOps、Bitbucket', '自托管': '企业版（500+ 席位）', '标价': '每次 $1（Essentials）、$3（Advanced）' },
            { '工具': '[Qodo](https://www.qodo.ai)', '检出率（厂商测试）': '未测试', 'Git 平台': 'GitHub、GitLab、Bitbucket、Azure', '自托管': '企业版（本地部署）', '标价': 'Pro Team 每月 $30 起（积分）' },
            { '工具': '[Snyk Code](https://snyk.io)', '检出率（厂商测试）': '未测试', 'Git 平台': '通过 SCM 集成', '自托管': '未说明', '标价': '免费；Team 每月 $25 起' },
            { '工具': '传统 SAST', '检出率（厂商测试）': '未测试', 'Git 平台': '视产品而定', '自托管': '视产品而定', '标价': '视产品而定' },
          ],
          tableFormat: true,
          callouts: [
            { type: 'info', label: '数据来源说明', text: '检出率：Greptile 运行的基准测试，2025 年 7 月，非 PromptQuorum 实测。标价取自各厂商的定价页面；方案经常变动，购买前请自行确认。' },
          ],
        },

        vsComparison: {
          id: 'coderabbit-vs-greptile',
          title: 'CodeRabbit 与 Greptile 对比：价格、平台与检测能力',
          content: [
            'CodeRabbit 和 Greptile 都对新客户按用量收费：CodeRabbit 按次（Essentials $1，Advanced $3），Greptile 按积分（每积分 $1，深度审查消耗更多）。在 Greptile 自己于 2025 年 7 月进行的基准测试中，Greptile 发现了 82% 的预埋缺陷，CodeRabbit 为 44%。',
            '这一差距来自厂商以默认设置自行开展的测试，只统计是否发现已知缺陷，不计误报，因此无法预测在您代码上的表现。费用取决于 PR 大小和审查深度：CodeRabbit 对大型 PR 和重新审查另计次数，Greptile 在 Plus 和 Apex 上收取更多积分。',
            'Qodo 是第三个选择：Pro Team 每月 $30 起，含 2,000 个共享积分，提供 14 天试用，没有长期免费套餐。支持 GitHub、GitLab、Bitbucket 和 Azure DevOps。',
            '若要参考并非由这两家厂商开展的测试，Martian 发布了开源的 [Code Review Bench](https://withmartian.com/post/code-review-bench-v0)，包含离线和持续更新的在线两种视图。CodeRabbit 和 Greptile 在不同时间都引用过对自己有利的结果，请自行查看最新排行榜。',
          ],
          columns: ['对比项', 'CodeRabbit', 'Greptile'],
          rows: [
            { '对比项': '检出率（Greptile 测试）', CodeRabbit: '44%', Greptile: '82%' },
            { '对比项': '免费版', CodeRabbit: '公开仓库免费；私有仓库有 PR 摘要', Greptile: 'Starter：1 名开发者，每月 50 积分' },
            { '对比项': '付费入门价', CodeRabbit: '每次 $1；Advanced $3', Greptile: '每积分 $1，无席位费' },
            { '对比项': '试用', CodeRabbit: 'Advanced 试用 14 天，无需信用卡', Greptile: '14 天（Pro）' },
            { '对比项': 'Git 平台', CodeRabbit: 'GitHub、GitLab、Azure DevOps、Bitbucket', Greptile: 'GitHub、GitLab、Bitbucket、Cursor Origin' },
            { '对比项': '自托管', CodeRabbit: '企业版（500+ 席位）', Greptile: '企业版' },
            { '对比项': '自带 LLM 提供商', CodeRabbit: '有文档说明（自托管）', Greptile: '支持（自托管）' },
          ],
          tableFormat: true,
        },

        alternatives: {
          id: 'greptile-alternatives',
          title: 'Greptile 的替代方案：CodeRabbit、Qodo、Cursor Bugbot、Copilot 和 Graphite',
          content: [
            'Greptile 最接近的替代方案是 CodeRabbit、Qodo、Cursor Bugbot、GitHub Copilot 代码审查和 Graphite Agent。请按 Git 平台、价格模式（席位、额度或用量）和部署方式（云端或自托管）来选择，而不是只看某一项基准测试。',
          ],
          items: [
            '**CodeRabbit** — 按次计费（Essentials $1，Advanced $3），公开仓库免费，Enterprise 支持自托管。在 Greptile 的测试中为 44%。',
            '**Qodo** — Pro Team 每月 $30 起（团队共享积分），14 天试用；支持 GitHub、GitLab、Bitbucket 和 Azure DevOps；Enterprise 增加本地或隔离网络部署、Gerrit 和自带 LLM 密钥。未纳入 Greptile 的测试。',
            '**Cursor Bugbot** — 按用量计费，平均每次约 $1.00–$1.50；支持 GitHub、GitLab、Bitbucket 和 Azure DevOps Services，包括 GitHub Enterprise Server、自托管 GitLab 和 Bitbucket Data Center。在 Greptile 的测试中为 58%。Cursor 自 2026 年 8 月起归 SpaceX 所有，其应用现名为 Grok Build。',
            '**GitHub Copilot 代码审查** —— 包含在 Copilot Pro、Pro+、Max、Business 和 Enterprise 中，按 AI 额度计费（按投入程度每次审查约 $0.25 至 $10）。在 Greptile 的测试中检出 52%。',
            '**Graphite Agent** — Graphite 的 AI 审查器；其 Team 套餐标明 AI 审查不限量，按年付费时每位用户每月 $40。Cursor 于 2025 年 12 月 19 日宣布收购 Graphite。',
          ],
        },

        snykSonar: {
          id: 'snyk-sonarqube',
          title: 'Snyk 和 SonarQube 扫描漏洞；AI 审查工具阅读拉取请求',
          content: [
            'Snyk Code 是安全扫描器，不是通用的拉取请求审查工具：它在 IDE、拉取请求和 CI 中标记注入、硬编码凭据等漏洞，而 CodeRabbit、Greptile 或 Qodo 则针对 diff 中的逻辑、边界情况和设计发表评论。大多数团队两类工具各用一个。',
            'Snyk Code 套餐（[snyk.io/plans](https://snyk.io/plans)）：Free 每月含 100 次 Snyk Code 测试；Team 每月 $25 起，面向最多 10 名开发者的团队（每月 1,000 次测试），第三方价格指南称其按活跃开发者计费，付款前请核对总额；Enterprise 按积分计费。两个套餐还涵盖开源依赖、容器和基础设施即代码扫描。套餐页面未列出 PR 的 AI 摘要或 AI 代码审查。',
            'SonarQube 主要是基于规则的静态分析：它应用固定的质量和安全规则并执行质量门禁，结果确定且可重复。LLM 审查工具能增加上下文相关的评论，但其输出在不同运行之间可能有差异，因此请把规则引擎作为合并门禁，把 AI 审查工具作为额外的阅读者。',
          ],
        },

        securityChecks: {
          id: 'security-checks',
          title: 'PR 安全检查：Greptile、CodeRabbit、Qodo 与 Snyk 对比',
          content: [
            'Greptile 和 CodeRabbit 都为 Pull Request 增加安全审查，但打包方式不同：Greptile 默认开启，CodeRabbit 将 PR Security Review 放在 Advanced 和 Enterprise 中。PromptQuorum 未测试过这两项安全功能，我们也未找到比较其漏洞检出能力的独立基准测试。',
            '连接私有代码之前请核对数据处理方式。Greptile 表明，除非管理员在 Data & Privacy 中关闭，它可能使用去标识化的云端客户数据训练模型；详见其[安全页面](https://www.greptile.com/security)。要公平比较，请在每个工具中打开相同的、涉及认证、计费或解析器改动的历史 PR，统计开发者会实际处理的发现数量。',
          ],
          columns: ['工具', '检查内容', '计费方式'],
          rows: [
            { '工具': '[Greptile](https://www.greptile.com/security-check)', '检查内容': 'Opengrep 规则、依赖 CVE、AI 代理', '计费方式': '无单独价格；消耗审查积分' },
            { '工具': '[CodeRabbit](https://www.coderabbit.ai/pricing)', '检查内容': '严重程度、可达性、合并拦截', '计费方式': 'Advanced（每次 $3）；Deep Scan 另计' },
            { '工具': '[Qodo](https://www.qodo.ai)', '检查内容': '针对严重问题和团队规则的代理', '计费方式': '包含在积分审查中' },
            { '工具': '[Snyk Code](https://snyk.io/plans/)', '检查内容': '代码、依赖、容器、IaC', '计费方式': '有免费版；Team 每月 $25 起' },
          ],
          tableFormat: true,
        },

        selfHosted: {
          id: 'self-hosted-byo',
          title: '自托管、本地部署与自带 LLM 方案',
          content: [
            '在有文档说明的三家厂商——CodeRabbit、Greptile 和 Qodo——那里，自托管都是企业版方案的功能，且没有一家把它列在自助购买的方案中。对于绝不能离开你自身基础设施的代码，请在本地运行开源权重模型——参见[最适合代码审查的本地 LLM](/zh/local-llms/best-local-llms-code-review)。',
          ],
          items: [
            '**CodeRabbit** —— 仅限企业版；文档说明该方案面向 500+ 席位的客户，以容器镜像形式运行，对接 GitHub Enterprise Server、GitLab 自托管、Azure DevOps 或 Bitbucket Data Center。自托管的 CodeRabbit 仍会把审查提示和源代码发送给你配置的 LLM 提供商，文档说明你可以连接自己的 LLM 提供商或账户。',
            '**Greptile** — 仅 Enterprise（“self-host in your own infrastructure”），用 Docker Compose 或 Helm 部署，由您配置 LLM 提供商。支持 GitHub Enterprise、GitLab Self-Managed、Bitbucket Data Center、Gitea、Perforce 等。',
            '**Qodo** — Enterprise 增加单租户 SaaS、本地或隔离网络部署、Gerrit 支持和自带 LLM 密钥。',
            '**CodeRabbit CLI** —— 在拉取请求出现之前审查尚未提交的本地更改。它会向 CodeRabbit 的后端进行身份验证，而且我们查阅的文档页面没有说明被分析的代码是否留在你的机器上，因此它不能替代完全本地的审查。',
            '**OpenQodex** —— 采用 Apache 2.0 的开源工具，可在你的机器、自己的 CI 或自己的服务器上免费运行；它自身没有服务器或账号。先运行扫描器，再由独立的 Claude Code 或 Codex 进程以你自己的登录（或使用你自己 API 密钥的模型）在推送前评审改动；该评审者仍会把改动发送到其模型服务。开发方是 Qodex，不是 Qodo；项目自称尚未到 1.0。[我们的评测](/zh/power-local-llm/openqodex-review)。',
          ],
        },

        signalToNoise: {
          id: 'signal-noise',
          title: '为什么信噪比是 AI 代码审查的一个问题？',
          content: [
            'AI 代码审查工具可能给出大量风格评论，却漏掉关键缺陷（上述厂商自测中的检出率为 44–82%）——这造成了评论量问题，可能导致开发者不再采用。',
            '行业指南普遍报告称，相对于逻辑和安全方面的发现，AI 审查工具会产生大量关于风格、重复和测试覆盖率的评论。我们没有找到可验证的公开数据集来量化这一比例，因此请自行衡量：开发者实际采纳的 AI 评论占比才是关键数字。评论大多被忽略的工具，会让工程师学会忽略所有反馈，包括关键发现。',
            '一个可能的原因是训练数据：模型在所学代码库中见到的风格差异远多于逻辑错误，因此它呈现的是出现频率高的内容，而不是最重要的内容。',
            '通过提示工程指示模型优先关注逻辑和安全而非风格，是改变评论构成的主要手段；调整提示后，请重新衡量行动率。',
            '**一句话总结：** AI 代码审查工具可能产生以风格为主的评论——限定范围的提示加上持续跟踪的行动率，能让逻辑和安全方面的发现保持可见。',
          ],
          callouts: [
            { type: 'warning', label: '警告', text: '部署 AI 代码审查却不限定提示范围的团队，有开发者不再采用的风险。当大多数评论都是噪声时，工程师会开始忽略所有评论——包括关键的安全发现。推广到团队之前，务必先配置明确的审查优先级。' },
          ],
        },

        promptStructure: {
          id: 'prompts',
          title: '如何为 AI 代码审查编写提示',
          content: [
            '限定范围且上下文丰富的提示——指明语言、框架、审查优先级和输出格式——可以减少误报并提高信号质量；像“审查这段代码”这样含糊的提示，只会产生泛泛而噪声很高的输出。',
            '提示工程是构造 AI 指令以约束和引导模型输出的实践。对代码审查而言，最重要的变量之一是明确的范围：当你告诉模型究竟要优先关注哪几类问题时，它产生的风格评论更少，逻辑和安全方面的发现更多。',
          ],
          image: '/images/code-review-workflow-zh.svg',
          imageCaption: 'AI 代码审查工作流程：补充函数上下文、指定审查重点、再对结果分级处理。',
        },

        promptFramework: {
          id: 'framework',
          title: '什么是代码审查提示框架？',
          content: [
            '对任何 AI 代码审查请求都可使用这一结构：',
            '**通俗地说：** 该框架是一个五部分模板（角色、范围、上下文、输出格式、噪声指令），通过明确限定 AI 应关注的内容，把含糊的代码审查请求变成结构化的提示，从而得到更聚焦的结果。',
          ],
          items: [
            '**角色** —— “你是一名资深软件工程师，精通 [语言/框架] 安全。”',
            '**范围** —— “仅审查：(1) 逻辑缺陷，(2) 缺失的边界情况，(3) 安全漏洞，(4) 性能退化。不要评论风格、命名或格式。”',
            '**上下文** —— “语言：TypeScript。框架：Next.js 14。该端点处理已通过身份验证的用户数据——把所有输入都视为不可信。”',
            '**输出格式** —— “对每个问题：说明严重程度（Critical / High / Medium），引用具体的行，解释风险，并给出修正后的代码片段。”',
            '**噪声指令** —— “如果某个类别中没有发现任何问题，请写“未发现”——不要添加凑数的评论。”',
          ],
          callouts: [
            { type: 'pro-tip', label: '专业提示', text: '可以加到任何 AI 代码审查提示中、很有用的一句话是：“不要评论风格、命名或格式。”这一条约束能减少评论噪声，引导模型聚焦逻辑缺陷和安全问题——也就是真正能防止生产事故的发现。' },
          ],
        },

        badGoodPrompts: {
          title: '糟糕的代码审查提示与好的代码审查提示有何区别？',
          content: ['**[糟糕的提示]**'],
          blockquote: '审查这段代码。',
        },

        goodPrompt: {
          title: '好的代码审查提示是什么样的？',
          content: ['**[好的提示]**'],
          blockquote: '你是一名专注于安全的资深 TypeScript 工程师。请审查下面这个 Next.js API 路由，检查：(1) 绕过身份验证的风险，(2) SQL 注入或 NoSQL 注入途径，(3) 缺失的输入验证，(4) 未处理的 Promise 拒绝。不要评论风格或变量命名。对发现的每个问题：说明严重程度（Critical / High / Medium），引用相应的行，解释为什么可被利用，并给出修正版本。如果某个类别中没有问题，请写“未发现”。',
        },

        promptOutcome: {
          content: [
            '结构化的提示会产出可直接用于分诊的安全报告。例如，开放式的提示可能返回十几条关于变量命名的评论，外加一条被埋没、工程师永远不会读到的安全发现。',
          ],
        },

        chainOfThought: {
          title: '思维链如何改进复杂逻辑的审查？',
          content: [
            '思维链（CoT）提示——要求模型在给出发现之前，先追踪数据在各个函数中的流向——能发现单步审查遗漏的逻辑缺陷，因为模型必须显式地建模执行路径，而不是对照常见错误特征做模式匹配。',
            '对任何带有复杂条件逻辑的函数，都可使用这一扩展：“在识别缺陷之前：逐步追踪输入数据经过该函数的每个分支。找出 null、空字符串或意外类型可能传播的每一条路径。然后列出到达未处理状态的每一条路径。”',
          ],
        },

        security: {
          id: 'security',
          title: '如何进行以安全为导向的 AI 代码审查？',
          content: [
            '在真实漏洞数据集上训练的 AI 驱动 SAST（静态应用安全测试）工具，在 2025 年的一项第三方对比中，于 AI 生成代码上得分 84–92（满分 100）（非 PromptQuorum 实测）。',
            '基于规则的静态分析应用固定的模式，而 AI 辅助工具还会推理代码路径如何相互作用。两者是互补的，这也是许多团队把规则引擎作为合并门禁、同时并行使用 AI 审查工具或扫描器的原因。',
            '三款以安全为导向的工具，在 2025 年第三方对 AI 生成代码的对比中的得分（sanj.dev；非 PromptQuorum 实测）：',
          ],
          columns: ['工具', '得分（第三方）', '误报率（来源所述）', '最适合'],
          rows: [
            { '工具': '[Snyk Code + DeepCode AI](https://snyk.io)', '得分（第三方）': '92/100', '误报率（来源所述）': '8%', '最适合': '每天交付、使用 IDE 集成的团队' },
            { '工具': '[Semgrep Enterprise](https://semgrep.dev)', '得分（第三方）': '87/100', '误报率（来源所述）': '12%', '最适合': '策略即代码；自定义 YAML 规则包' },
            { '工具': '[GitHub Advanced Security (CodeQL)](https://codeql.github.com)', '得分（第三方）': '84/100', '误报率（来源所述）': '5%', '最适合': '以 GitHub 为先的组织；深度语义覆盖' },
          ],
          tableFormat: true,
          image: '/images/code-review-security-steps-zh.svg',
          imageCaption: 'AI 代码审查提示词的四类安全问题：注入、认证、密钥泄露和业务逻辑缺陷。',
        },

        securityDetails: {
          content: [
            'Snyk Code 在开发者编写代码时实时检测 SQL 注入、跨站脚本（XSS）、薄弱的加密默认值和硬编码凭据——甚至在 PR 打开之前。CodeQL 使用抽象语法树（AST）进行语义分析，因此能检测模式匹配工具遗漏的复杂多步漏洞链。',
          ],
        },

        bugTriaging: {
          id: 'bug-triaging',
          title: '什么是 AI 缺陷分诊？',
          content: [
            'AI 驱动的缺陷分诊按严重程度对缺陷分类，预测对生产的影响，并将问题分派给合适的工程师，从而减少工程师花在争论优先级上的时间。',
            'AI 缺陷分诊是检测之后的下游步骤。在 Khaleefulla、Sudeep 和 Savithri 的一篇论文（[IJERT](https://www.ijert.org/automated-bug-categorization-and-task-assignment-system-using-artificial-intelligence-a-comprehensive-frame-work-for-enhanced-software-development-workflow-optimization)）中，作者报告其系统在缺陷分类上达到 85% 以上的准确率，在优先级预测上达到 82% 的精确率，平均分诊时间缩短 65%。这些是作者自己的结果，并非 PromptQuorum 实测。',
            '收益主要来自更快的分类和分派，而不是更快的修复。各项目的严重程度约定不同，某个系统报告的准确率未必适用于你的项目；依赖它之前，请先在你自己的积压缺陷上做试点。',
          ],
          callouts: [
            { type: 'info', label: '你知道吗', text: 'AI 分诊节省的时间不在于更快修复，而在于更快分类和分派。工程师花在争论优先级上的时间更少，更多时间用于解决真正重要的问题。' },
          ],
        },

        contextWindow: {
          id: 'context',
          title: '为什么上下文窗口大小决定代码库覆盖范围？',
          content: [
            '模型的上下文窗口决定了它能同时分析多少代码库内容——审查单个文件、完整的 PR diff 还是整个仓库，决定了哪些缺陷能被发现。',
            '云端前沿模型现在的上下文窗口约为 1M 令牌，而 Llama 4 Scout 等开源权重模型在本地可达 10M 令牌，代码不会离开你的基础设施。代码行数为估算值，按每行约 10–13 个令牌计算；请查阅各厂商文档了解其当前限制。',
          ],
          columns: ['模型类别', '上下文窗口', '代码行数（估算）', '使用场景'],
          rows: [
            { '模型类别': '云端前沿模型', '上下文窗口': '约 1M 令牌', '代码行数（估算）': '约 75,000–100,000 行', '使用场景': '整个项目的 PR 审查' },
            { '模型类别': 'Llama 4 Scout（本地，Meta）', '上下文窗口': '10M 令牌', '代码行数（估算）': '约 750,000–1,000,000 行', '使用场景': '最大的上下文，完全私有' },
          ],
          tableFormat: true,
        },

        globalContext: {
          id: 'regional',
          title: '地区性法规如何影响 AI 代码审查？',
          content: [
            '欧洲企业把源代码发送给外部 AI API，在部署前可能需要根据 GDPR 第 35 条进行数据保护影响评估（DPIA），特别是当代码或其接触的数据涉及个人数据处理时。当处理个人数据时，GDPR 和欧盟 AI 法案可能同时适用于 AI 辅助代码审查，因此在推广之前请让你的数据保护官参与。这是一般性信息，不构成法律意见；请与你的数据保护官或法律顾问确认具体要求。',
            '对于欧盟团队，CodeRabbit 在其企业版方案中提供自托管部署（据其文档为 500+ 席位），不过自托管代理仍会把提示和代码发送给你配置的 LLM 提供商。必须让代码远离第三方云的团队，可以通过 Ollama 在本地运行开源权重模型，包括 Mistral AI（法国）的模型。',
            '中国团队可将 Qwen3（阿里巴巴）和 DeepSeek 等开放权重模型本地部署用于代码审查；两者都支持中文注释和文档，对混合语言代码库很重要。在日本遵循 METI 数据治理指引的团队，可通过 Ollama 在本地运行基于 Llama 4 Scout 或 Llama 3.3 的审查流程——Llama 4 Scout 在 Ollama 上需下载 67 GB，并需要相应内存——使代码不会进入外部 API。',
          ],
        },

        relatedReading: {
          title: '相关阅读',
          items: [
            '[借助 AI 编写更好的代码](/zh/prompt-engineering/write-better-code-with-ai) —— 如何构造代码生成提示，使产出的代码便于审查',
            '[什么是提示工程？](/zh/prompt-engineering/what-is-prompt-engineering) —— 编写结构化 AI 指令的基础技巧',
            '[AI 的局限——LLM 做不到什么](/zh/prompt-engineering/ai-limitations-what-llms-cant-do) —— AI 代码审查产生误报、漏掉依赖上下文的缺陷的架构性原因',
            '[思维链提示](/zh/prompt-engineering/chain-of-thought-prompting) —— 用于追踪执行路径、检测复杂逻辑缺陷的推理技术',
            '[提示注入与安全](/zh/prompt-engineering/prompt-injection-and-security) —— AI 辅助开发工作流中的安全漏洞，包括对代码审查的操纵',
            '[RAG 详解](/zh/prompt-engineering/rag-explained) —— Greptile 等全代码库索引工具如何借助检索突破模型的上下文限制',
            '[最适合代码审查的本地 LLM](/zh/local-llms/best-local-llms-code-review) —— 用于私有代码审查的本地模型替代方案',
            '[最适合编程的本地 LLM](/zh/local-llms/best-local-llms-for-coding) —— Kimi K2.6、Qwen 3.6、Devstral 在编程任务上的排名',
            '[约束式提示](/zh/prompt-engineering/constrained-prompting) —— “不要评论风格”这条指令背后的技术',
          ],
        },
        howToStart: {
          id: 'how-to',
          title: '如何使用 AI 进行代码审查',
          numberedItems: [
            '**在要求 AI 审查代码之前，先向它说明你的代码库架构、命名约定和约束。** 提供一份简短的上下文文档：“这是一个 Next.js 应用。我们使用 TypeScript 严格模式，不使用 `any` 类型，所有组件都必须有 JSDoc，所有 API 端点都必须有速率限制。”没有这些，AI 只会给出错过项目特有问题的泛泛评论。',
            '**让 AI 检查具体的缺陷类别：安全、性能、逻辑、一致性。** 不要说“审查这段代码”，而是问：“审查安全漏洞（输入、身份验证、数据暴露），然后检查这种写法是否符合我们既定的错误处理方式。”具体的问题会带来更聚焦、更有用的反馈。',
            '**使用思维链（CoT）提示：让模型在给出反馈之前先追踪执行过程。** 对于复杂函数，可以要求：“追踪输入 X 的执行过程，然后找出其中的逻辑错误。”这会让 AI 的推理过程变得透明，并发现人可能漏掉的细微缺陷。',
            '**对高风险变更（身份验证、支付、基础设施）使用多模型代码审查。** 把同一段代码交给来自不同厂商的三个模型。三个模型都标出同一个问题时，这是强信号；只有一个模型发现的问题，则要仔细调查。',
            '**把 AI 当作初筛过滤器，而不是最终裁决者。** AI 擅长发现明显的缺陷（缺少 return、类型不匹配、SQL 注入模式），但可能漏掉依赖具体上下文的问题（性能影响、扩展性问题、团队约定）。务必让人来复核基于 AI 的反馈。',
          ],
        },

        commonMistakes: {
          id: 'common-mistakes',
          title: 'AI 代码审查中的常见错误',
          mistakes: [
            {
              mistake: '使用默认设置部署 AI 审查，不做任何提示定制。',
              problem: '默认的 AI 审查可能产生以风格为主的评论。开发者开始忽略所有评论，关键的安全发现也被埋没。',
              fix: '使用 5 部分提示框架。明确排除风格/命名。把范围限定在逻辑、安全和性能上。',
            },
            {
              mistake: '把 AI 代码审查当作唯一的审查层。',
              problem: '在 Greptile 2025 年 7 月的基准测试中，AI 审查工具检出了 44–82% 的植入缺陷——并非 100%。依赖具体上下文的问题（扩展性影响、团队约定、业务逻辑错误）需要人工判断。',
              fix: 'AI 是初筛过滤器。人工审查者负责架构、业务逻辑，以及 AI 漏掉的缺陷。',
            },
            {
              mistake: '只审查 PR diff，而没有代码库上下文。',
              problem: '由跨文件交互引起的缺陷，对只看到被修改行的工具来说是不可见的。某个函数的改动破坏了另一个文件中的调用方，这样的问题不会被发现。',
              fix: '查阅各厂商文档，了解它使用多少仓库上下文。对高风险变更优先选择会索引整个仓库的工具，把聚焦 diff 的审查留给低风险 PR。',
            },
            {
              mistake: '不衡量开发者对 AI 评论的行动率。',
              problem: '如果不跟踪开发者对多大比例的 AI 评论采取了行动，就无法判断工具是在创造价值还是在制造噪声。团队以为 AI 审查有效，实际上它可能早已失效。',
              fix: '每月跟踪行动率。如果低于 40%，就收紧提示范围。如果低于 20%，说明工具产生的完全是噪声——请重新配置或更换。',
            },
          ],
        },

        faq: {
          id: 'faq',
          title: 'AI 代码审查常见问题',
          faqs: [
            {
              q: '2026 年最准确的 AI 代码审查工具是哪一个？',
              a: '没有哪个工具在所有测试中都最准确。在 Greptile 于 2025 年 7 月针对五个开源仓库的 50 个缺陷运行的基准测试中，Greptile 检出 82%，Cursor Bugbot 58%，GitHub Copilot 52%，CodeRabbit 44%（默认设置，托管方案）。由于 Greptile 销售被测工具之一，且独立测试的结果可能不同，请把这些数字作为起点，并在你自己的拉取请求上做两周试用。就安全扫描而言，Snyk Code 属于另一个类别：它是对拉取请求审查工具的补充的扫描器。',
            },
            {
              q: 'CodeRabbit 与 Greptile 该选哪个？CodeRabbit 值得用吗？',
              a: '如果最看重预埋缺陷检出率，选 Greptile：在其 2025 年 7 月的自测中为 82%，CodeRabbit 为 44%，Pro 按每积分 $1 预付，没有席位费。如果希望公开仓库免费审查、每次固定价格（Essentials $1，Advanced $3）或使用 Advanced 中的 PR Security Review，选 CodeRabbit。两者都有 14 天试用，自托管仅限 Enterprise。CodeRabbit 是否划算取决于 PR 的数量和大小，请用您的历史数据估算账单。',
            },
            {
              q: 'CodeRabbit 和 Greptile 免费吗？',
              a: '部分免费。CodeRabbit 免费审查公开仓库，Free 套餐为私有仓库提供 PR 摘要以及 IDE 和 CLI 审查；私有 PR 的完整审查每次 $1（Essentials）或 $3（Advanced），可试用 14 天。Greptile Starter 对 1 名活跃开发者免费，每月 50 积分；Pro 积分每个 $1，符合条件的非商业开源项目可申请免费使用。',
            },
            {
              q: 'Greptile 支持 Bitbucket 吗？',
              a: '支持。根据 Greptile 官方资料，它可用于 GitHub、GitLab、Bitbucket 和 Cursor Origin，其价格页在自托管 Enterprise 部署中列出了 Bitbucket Data Center。CodeRabbit、Qodo 和 Cursor Bugbot 也标明支持 Bitbucket。',
            },
            {
              q: 'Greptile 有哪些最好的替代方案？',
              a: '最接近的替代品是 CodeRabbit、Qodo、Cursor Bugbot、GitHub Copilot 代码审查和 Graphite Agent（Cursor 于 2025 年 12 月 19 日宣布收购 Graphite）。在 Greptile 2025 年 7 月的测试中，Bugbot 为 58%，Copilot 为 52%，CodeRabbit 为 44%；Qodo 未参测。请按 Git 平台、计费方式（按次、积分或用量）和部署方式（CodeRabbit、Greptile 和 Qodo 的自托管均为 Enterprise 功能）选择。',
            },
            {
              q: '哪些 AI 代码审查工具支持自托管或本地（on-prem）部署？能否使用自己的 LLM 密钥？',
              a: 'CodeRabbit（企业版方案；其文档说明该方案面向 500+ 席位的客户，支持 GitHub Enterprise Server、GitLab 自托管、Azure DevOps 和 Bitbucket Data Center）、Greptile（企业版）和 Qodo（企业版：单租户 SaaS、本地部署和气隙部署）都有自托管的文档说明。自托管的 CodeRabbit 仍会把提示和源代码发送给你配置的 LLM 提供商，其文档说明你可以连接自己的 LLM 提供商或账户。CodeRabbit 的 CLI 可在拉取请求之前审查本地更改，但会向 CodeRabbit 的后端进行身份验证。对于绝不能离开你自身基础设施的代码，请在本地运行开源权重模型。',
            },
            {
              q: 'Snyk 是 AI 代码审查工具吗？',
              a: 'Snyk Code 是带 AI 辅助的安全扫描器，可在 IDE、Pull Request 和 CI 中检查代码。Snyk 套餐页列出了实时扫描和代码托管平台集成，但没有 PR 的 AI 摘要或通用代码审查。Free 每月含 100 次 Snyk Code 测试，Team 面向最多 10 名开发者、每月 $25 起，Enterprise 按积分计费。建议搭配 CodeRabbit 或 Greptile 等 PR 审查器；SonarQube 同样主要是基于规则的静态分析，而非 LLM 审查器。',
            },
            {
              q: 'AI 代码审查能减少多少审查时间？',
              a: '我们没有找到适用于所有团队的独立数字。厂商页面引用的是个别客户，例如 Rippling 的一位工程负责人称 Cursor Bugbot 帮助节省了代码审查时间的 40%。在 Khaleefulla 等人的论文（IJERT）中，作者称其 AI 分诊系统使平均分诊时间缩短 65%。请在试用前后测量您自己的审查时间和 AI 评论的采纳比例。',
            },
            {
              q: 'AI 代码审查与传统静态分析（SAST）相比如何？',
              a: '基于规则的 SAST 套用固定漏洞特征，结果可复现，但可能忽略代码路径之间的相互作用。AI 工具增加了上下文推理，但每次运行的输出可能不同。sanj.dev 对 AI 生成代码的评分为：Snyk Code、Semgrep Enterprise 和 CodeQL 在 84–92/100 之间（并非 PromptQuorum 测得）。两种方法互为补充。',
            },
            {
              q: 'AI 代码审查对欧洲团队来说符合 GDPR 吗？',
              a: '不会自动符合。把涉及个人数据处理的源代码发送给外部 AI API，可能需要根据 GDPR 第 35 条进行数据保护影响评估（DPIA）；请咨询你的数据保护官。GDPR 和欧盟 AI 法案可能同时适用。对于严格的要求，请使用自托管（CodeRabbit 企业版，面向 500+ 席位的客户，仍会把代码发送给你配置的 LLM 提供商），或通过 Ollama 在本地运行开源权重模型，使代码不离开你的基础设施。',
            },
            {
              q: '思维链提示能提高 AI 代码审查的质量吗？',
              a: '能——对于带有多个条件分支的复杂逻辑，思维链（CoT）提示会要求模型在给出发现之前，沿着每条执行路径追踪数据流。这能发现模式匹配遗漏的逻辑缺陷，因为模型必须显式地建模 null 值或意外输入类型在函数中可能经过的每一条路径，而不是把代码与常见错误的模板相匹配。CoT 对安全敏感函数和复杂状态管理最有价值；它会增加延迟，对简单的工具函数则没有必要。',
            },
            {
              q: 'AI 代码审查评论中有多少比例真正有用？',
              a: '我们没有找到可验证的公开数字，而且该比例因工具、提示和代码库而异，因此请自行衡量：统计一个月内开发者采纳的 AI 评论占比。如果大多数评论被忽略，请收紧范围——明确排除风格评论，只要求逻辑、安全和性能方面的发现——然后重新衡量。',
            },
            {
              q: '哪个 AI 模型最适合代码审查？',
              a: '没有唯一最好的模型。把同一个高风险变更交给来自不同厂商的两三个模型，把被多个模型标出的问题视为高置信度。模型之间的差异体现在上下文窗口（云端前沿模型约为 1M 令牌，大约 75,000–100,000 行代码；Llama 4 Scout 在本地支持 10M 令牌）、遵循范围指令的能力以及每次审查的成本。在统一采用之前，请用你自己过去已知存在缺陷的拉取请求来测试候选模型。',
            },
            {
              q: '如何减少 AI 代码审查中的误报？',
              a: '三种方法：(1) 明确限定提示的范围——“仅审查逻辑缺陷、安全漏洞和性能退化；不要评论风格或命名”；(2) 添加噪声指令——“如果某个类别中没有发现问题，请写“未发现”，不要添加凑数的评论”；(3) 对复杂函数使用思维链——要求模型在给出发现之前先追踪执行路径。跟踪开发者对评论采取行动的比例，如果低于 40%，就收紧范围。',
            },
            {
              q: '如何把 AI 代码审查集成到我们的 CI/CD 管道中？',
              a: '大多数工具以 GitHub 或 GitLab 应用或机器人的形式安装，自动审查每个拉取请求；各平台的支持情况不同，请查看上面的比较表。让 AI 审查与其他检查（lint、单元测试）并行运行，只有关键的安全发现才阻止合并，其他发现则作为建议性评论，由开发者自行决定。',
            },
            {
              q: 'AI 代码审查在检测安全漏洞方面能比专用 SAST 工具更好吗？',
              a: 'sanj.dev 等第三方比较对 Snyk Code、Semgrep Enterprise 和 CodeQL 这三款安全工具在 AI 生成代码上的评分为 84–92/100（并非 PromptQuorum 测得），基于规则的静态分析仍适合作为快速的合并关卡。AI 审查器能提供上下文，但输出可能因运行而异。用轻量 SAST 和 lint 保证速度，对高风险改动（认证、支付、基础设施）再加 AI 审查。',
            },
            {
              q: '我可以在本地运行 AI 代码审查来保护完全私有的代码吗？',
              a: '可以。Devstral Small 2（24B，Mistral AI，在 Ollama 上需下载 15 GB）和 Llama 4 Scout（下载 67 GB，上下文 10M）都能通过 Ollama 在自有硬件上运行。推理在本地完成，代码不会发送给云端审查器，这可能省去原本需在 DPIA 中说明的第三方处理环节，但请与安全团队确认模型的下载和更新行为。较小的本地模型可能漏掉大型云端模型能发现的问题，请用历史 PR 进行测试。',
            },
            {
              q: '10 人以下的小团队最适合哪款 AI 代码审查工具？',
              a: '如果团队已订阅包含该功能的 Copilot 套餐，GitHub Copilot 代码审查上手门槛低，按 AI 积分计费。CodeRabbit 免费审查公开仓库，Greptile Starter 对 1 名活跃开发者免费，Snyk Code Free 每月 100 次测试，Qodo 有 14 天试用但没有长期免费套餐。Promptfoo（免费开源）可在 CI/CD 中自动化代码审查断言。按次计费时，请先观察 PR 数量再定预算。',
            },
            {
              q: 'CodeRabbit vs Snyk：我需要哪一个？',
              a: '两者解决的问题不同。CodeRabbit 是 PR 审查器，评论逻辑和设计，Advanced 还包含安全发现；Snyk Code 是安全扫描器，并配合 Snyk 的依赖、容器和基础设施即代码扫描。若只能选一个：需要漏洞扫描覆盖面选 Snyk，想让每个 PR 更快得到反馈选 CodeRabbit。许多团队两者并用。',
            },
            {
              q: 'Greptile 的安全审查会把发现发布到 PR 上吗？费用是多少？',
              a: '会。Greptile 称其安全审查在每个 PR 上结合 Opengrep 规则扫描、依赖 CVE 检查和 AI 代理，并对所有用户启用。价格页没有单独的安全价格：审查消耗每个 $1 的积分。CodeRabbit 则将 PR Security Review 包含在 Advanced 中，每次审查 $3。',
            },
            {
              q: 'SonarQube vs Greptile：私有仓库适合哪一个？',
              a: 'SonarQube 应用固定的质量和安全规则，并可用质量门禁阻止合并；Greptile 以您的仓库为上下文撰写审查评论。对私有代码，请确认分析在哪里运行：Greptile 仅在 Enterprise 提供自托管。许多团队用规则引擎作合并关卡，用 AI 审查器作第二读者。',
            },
            {
              q: 'Greptile 值得用吗？评论噪声大吗？',
              a: 'PromptQuorum 未测试过 Greptile。其公布的 82% 检出率只统计是否发现预埋缺陷，忽略误报和风格类评论，因此无法说明噪声情况。请用 Pro 的 14 天试用在近期 PR 上测试，记录被采纳的评论比例和每次审查消耗的积分。',
            },
            {
              q: 'AI 代码审查的好提示词是什么样的？',
              a: '写明角色、范围、背景、输出格式和降噪规则。例如：“你是一名资深 TypeScript 工程师。只检查逻辑错误、遗漏的边界情况和安全漏洞，不评论风格。每个问题给出严重程度、代码行、风险和修复方案。某一类没有问题时写‘未发现’。”',
            },
          ],
        },

        sources: {
          id: 'sources',
          title: '来源与延伸阅读',
          items: [
            '[Greptile，2025 年。“AI 代码审查缺陷检出基准测试”](https://www.greptile.com/benchmarks) —— 厂商自测，在五个开源仓库的 50 个植入缺陷上评估五款工具（2025 年 7 月）；82% / 58% / 52% / 44% 检出率的来源',
            '[CodeRabbit 价格](https://www.coderabbit.ai/pricing)和[套餐限制](https://docs.coderabbit.ai/management/plans) — 按次价格、Free 套餐、开源支持',
            '[CodeRabbit 自托管文档](https://docs.coderabbit.ai/self-hosted/github) —— 企业版自托管、支持的平台、500+ 席位的供应条件、自带 LLM 提供商的选项',
            '[CodeRabbit CLI 文档](https://docs.coderabbit.ai/cli) —— 对未提交更改的本地审查',
            '[OpenQodex README](https://github.com/openqodex/openqodex) 和[隐私页面](https://github.com/openqodex/openqodex/blob/main/docs/privacy.md) — 推送前的免费开源评审、评审者的数据流向、遥测',
            '[Greptile 价格](https://www.greptile.com/pricing) — Starter、Pro 积分、审查档位、Enterprise 自托管',
            '[Qodo 定价](https://www.qodo.ai/pricing/) —— Pro Team 和企业版方案、试用、本地部署选项',
            '[Snyk 方案](https://snyk.io/plans/) —— Snyk Code Free、Team 和 Enterprise 的限制',
            '[Cursor Bugbot 文档](https://cursor.com/docs/bugbot) — 支持的 Git 平台与计费',
            '[GitHub 文档：Copilot 代码审查](https://docs.github.com/en/copilot/concepts/agents/code-review) —— 包含代码审查的方案和 AI 额度计费',
            '[Graphite，2025 年。“AI 代码审查的有效提示工程”](https://graphite.com/guides/effective-prompt-engineering-ai-code-reviews) —— 关于用限定范围的提示来减少误报、提高信号的技术指南',
            '[Sanjay，2025 年。“2025 年最佳 AI 代码安全工具：Snyk vs Semgrep vs CodeQL”](https://sanj.dev/post/ai-code-security-tools-comparison) —— 三款 SAST 工具在 AI 生成代码上的第三方基准测试（92 / 87 / 84 分的来源）',
            '[Khaleefulla、Sudeep 和 Savithri。“使用人工智能的自动化缺陷分类与任务分配系统”（IJERT）](https://www.ijert.org/automated-bug-categorization-and-task-assignment-system-using-artificial-intelligence-a-comprehensive-frame-work-for-enhanced-software-development-workflow-optimization) —— 作者自己的结果：85% 以上的分类准确率，82% 的优先级精确率，分诊时间缩短 65%',
            '[DigitalApplied，“AI Code Review Automation: Complete Guide”](https://www.digitalapplied.com/blog/ai-code-review-automation-guide-2025) — 审查工具概览与厂商公布数据',
            '[Greptile 安全审查](https://www.greptile.com/security-check) — PR 上的扫描类型',
            '[Greptile 安全实践](https://www.greptile.com/security) — 自托管、LLM 提供商、退出 AI 训练',
            '[Martian Code Review Bench](https://withmartian.com/post/code-review-bench-v0) — AI 代码审查器的开源基准测试',
            '[Cursor Bugbot](https://cursor.com/bugbot) — 每次审查的平均费用',
            '[Grok，“Cursor is now Grok Build”](https://grok.com/news/cursor-is-now-grok-build) — 归属与产品名称',
            '[Graphite 价格](https://graphite.com/pricing) — 套餐与 AI 审查',
            '[Ollama：devstral-small-2](https://ollama.com/library/devstral-small-2) 和 [llama4](https://ollama.com/library/llama4) — 下载大小与上下文窗口',
            '**注意：** 检出率由厂商报告，并非 PromptQuorum 实测；价格为上述厂商页面中的标价。AI 代码审查市场变化很快——购买前请在厂商网站上核实当前的价格和平台支持情况。',
          ],
        },

      },
    },

  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-04-29',
    last_full_refresh: '2026-12-13',
    theme: 'Use Cases',
    heroImage: '/images/ai-code-review-overview-hero-ko.webp',
    title: 'AI 코드 리뷰 2026: 최고 도구 순위 (CodeRabbit, Greptile, Snyk) + 프롬프트 프레임워크',
    intro: 'AI 코드 리뷰 도구는 Greptile이 2025년 7월에 다섯 개의 오픈소스 저장소에서 가져온 50개 버그로 실행한 벤치마크에서 심어 둔 버그의 44–82%를 잡아냈습니다. 벤더가 직접 실행한 수치는 방향성을 보여 주는 참고치로만 보십시오. Greptile은 테스트 대상 도구 중 하나를 판매하며 독립적인 결과는 다를 수 있습니다. 실무상의 과제는 신호 대 잡음 비율입니다. AI 리뷰어는 로직과 보안 발견 사항을 스타일 코멘트 속에 묻어 버릴 수 있으며, 이는 개발자가 코멘트를 무시하도록 만듭니다. 보안과 로직을 형식보다 우선하도록 범위를 한정한 프롬프트가 가장 큰 해결 수단입니다.',
    leadAnswerBlock: '**2025년 7월 Greptile이 50개의 삽입 버그로 실행한 벤치마크에서 탐지율은 Greptile 82%, Cursor Bugbot 58%, GitHub Copilot 52%, CodeRabbit 44%였습니다. 벤더가 직접 실행한 테스트이므로 가격, 지원 플랫폼, 자체 호스팅도 함께 비교하고 자사 풀 리퀘스트에서 두 도구를 시험해 보시기 바랍니다.**',
    publishDate: '2026-03-24',
    dateModified: '2026-12-22',
    toc: [
      { label: '핵심 내용', anchor: 'key-takeaways' },
      { label: 'AI 코드 리뷰가 실제로 하는 일', anchor: 'what-it-does' },
      { label: 'AI 코드 리뷰 도구 비교', anchor: 'tools' },
      { label: 'CodeRabbit vs Greptile', anchor: 'coderabbit-vs-greptile' },
      { label: 'Greptile 대안', anchor: 'greptile-alternatives' },
      { label: 'Snyk 및 SonarQube와 AI 리뷰어', anchor: 'snyk-sonarqube' },
        { label: '풀 리퀘스트 보안 검사', anchor: 'security-checks' },
      { label: '자체 호스팅 및 자체 LLM 연결 옵션', anchor: 'self-hosted-byo' },
      { label: '신호 대 잡음 문제', anchor: 'signal-noise' },
      { label: 'AI 코드 리뷰를 위한 프롬프트 작성법', anchor: 'prompts' },
      { label: '코드 리뷰 프롬프트 프레임워크', anchor: 'framework' },
      { label: '보안 중심 AI 코드 리뷰', anchor: 'security' },
      { label: 'AI 버그 트리아지', anchor: 'bug-triaging' },
      { label: '컨텍스트 윈도우와 코드베이스 커버리지', anchor: 'context' },
      { label: '글로벌 및 지역별 고려사항', anchor: 'regional' },
      { label: 'AI를 코드 리뷰에 활용하는 방법', anchor: 'how-to' },
      { label: '흔한 실수', anchor: 'common-mistakes' },
      { label: '관련 읽을거리', anchor: 'related-reading' },
      { label: 'FAQ', anchor: 'faq' },
      { label: '참고 자료', anchor: 'sources' },
    ],
    seoTitle: 'AI 코드 리뷰 비교: CodeRabbit·Greptile·Snyk',
    metaDescription: 'CodeRabbit, Greptile, Snyk, Qodo 비교: 가격, 무료 플랜, 자체 호스팅, Bitbucket 지원, 벤더 보고 버그 탐지율 44–82%.',
    ogTitle: 'AI 코드 리뷰 2026: 최고 도구 순위 (CodeRabbit, Greptile, Snyk) + 프롬프트 프레임워크',
    ogDescription: 'CodeRabbit vs Greptile vs Snyk vs Qodo: 가격, 무료 플랜, 자체 호스팅, 벤더 보고 탐지율 — 그리고 스타일 잡음을 줄이는 5단계 프롬프트 프레임워크.',
    twitterTitle: 'AI 코드 리뷰 2026: 최고 도구 순위 + 프롬프트 프레임워크',
    twitterDescription: 'CodeRabbit vs Greptile vs Snyk vs Qodo: 가격, 무료 플랜, 자체 호스팅, 탐지율. 5단계 프롬프트 프레임워크 포함.',
    readTime: '13분 읽기',
    educationalLevel: 'Intermediate',
    aboutTopics: ['AI 코드 리뷰', 'CodeRabbit', '정적 분석'],
    howToName: 'AI를 코드 리뷰에 활용하는 방법',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      url: 'https://www.promptquorum.com/ko/prompt-engineering/ai-code-review',
      inLanguage: 'ko',
      headline: 'AI 코드 리뷰 2026: 최고 도구 순위 (CodeRabbit, Greptile, Snyk) + 프롬프트 프레임워크',
      description: 'CodeRabbit, Greptile, Qodo, Cursor Bugbot, GitHub Copilot, Snyk를 가격, 무료 플랜, 자체 호스팅, 벤더 보고 버그 탐지율(44–82%) 기준으로 비교합니다. 리뷰 잡음을 줄이는 5단계 프롬프트 프레임워크를 포함합니다.',
      datePublished: '2026-03-24',
      dateModified: '2026-12-22',
      proficiencyLevel: 'Intermediate',
      author: { '@type': 'Organization', name: 'PromptQuorum' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      image: buildOgImageObject(OG_SLUG, 'ko'),
      keywords: ['AI 코드 리뷰', 'AI 코드 검토 도구', 'CodeRabbit', 'Greptile', '정적 분석', 'SAST', 'GitHub Copilot', '프롬프트 엔지니어링', '보안 테스트'],
      mentions: [
        { '@type': 'SoftwareApplication', name: 'CodeRabbit' },
        { '@type': 'SoftwareApplication', name: 'Greptile' },
        { '@type': 'SoftwareApplication', name: 'Snyk Code' },
        { '@type': 'SoftwareApplication', name: 'GitHub Copilot' },
        { '@type': 'SoftwareApplication', name: 'Qodo' },
        { '@type': 'SoftwareApplication', name: 'Cursor Bugbot' },
        { '@type': 'SoftwareApplication', name: 'Graphite Agent' },
      ],
      about: [
        { '@type': 'Thing', name: 'AI 코드 리뷰 도구', description: 'PR을 분석하고 버그, 보안 취약점, 스타일 문제를 식별하는 자동화된 소프트웨어 도구' },
        { '@type': 'Thing', name: '신호 대 잡음 문제', description: 'AI 코드 리뷰 코멘트가 로직 버그보다 스타일 문제에 치우칠 수 있다는 과제' },
        { '@type': 'Thing', name: '코드 리뷰를 위한 프롬프트 엔지니어링', description: '스타일 코멘트보다 로직 및 보안 결과를 우선하도록 AI 지시를 구조화하는 기법' },
        { '@type': 'Thing', name: 'Chain-of-Thought 프롬프팅', description: 'AI 모델에게 버그를 식별하기 전에 단계별로 실행 경로를 추적하도록 요청하는 방법' },
        { '@type': 'Thing', name: '코드 리뷰 자동화', description: 'CI/CD 파이프라인 및 pull request 워크플로우에 AI 코드 리뷰 도구를 통합하는 것' },
        { '@type': 'Thing', name: 'AI 코드 리뷰의 데이터 보호', description: '유럽 데이터 보호 요건 아래에서 AI 코드 리뷰를 사용할 때의 고려 사항' },
      ],
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['.article-intro', '.key-takeaways'],
      },
    },
    howToSchema: {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: 'AI를 코드 리뷰에 활용하는 방법',
      inLanguage: 'ko',
      step: [
        { '@type': 'HowToStep', position: 1, name: '코드베이스 아키텍처와 제약 조건을 AI에게 알립니다' },
        { '@type': 'HowToStep', position: 2, name: '일반적인 리뷰가 아닌 특정 버그 범주를 요청합니다' },
        { '@type': 'HowToStep', position: 3, name: 'Chain-of-Thought를 사용하여 실행 경로를 추적합니다' },
        { '@type': 'HowToStep', position: 4, name: '고위험 변경 사항에 대해 다중 모델 리뷰를 실행합니다' },
        { '@type': 'HowToStep', position: 5, name: 'AI를 최종 중재자가 아닌 1차 필터로 취급합니다' },
      ],
    },
    quickFacts: [
      '**Greptile 실행 테스트에서 가장 높은 탐지율:** Greptile 82% (벤더 자체 실행, 2025년 7월, 심어 둔 버그 50개) — Cursor Bugbot 58%, GitHub Copilot 52%, CodeRabbit 44%',
      '**요금 방식이 다릅니다:** CodeRabbit은 Essentials에서 리뷰당 $1(Advanced는 $3), Greptile Pro는 리뷰 크레딧당 $1, Cursor Bugbot은 리뷰당 약 $1.00–$1.50, Snyk Code Team은 월 $25부터입니다',
      '**무료 옵션:** CodeRabbit은 공개 저장소 리뷰와 비공개 저장소 PR 요약, Greptile Starter는 개발자 1명, Snyk Code Free는 월 100회 테스트를 제공합니다',
      '**자체 호스팅:** CodeRabbit(문서 기준 500석 이상), Greptile, Qodo 모두 Enterprise 플랜에서만 제공',
      '**신호 문제:** AI 리뷰어는 로직과 보안 발견 사항을 스타일 코멘트 속에 묻어 버릴 수 있습니다 — 개발자가 실제로 실행에 옮기는 코멘트의 비율을 측정하십시오',
      '**해결책:** 범위를 한정한 프롬프트(5단계 프레임워크)가 코멘트를 로직과 보안 쪽으로 옮깁니다',
    ],
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      inLanguage: 'ko',
      name: 'AI 코드 리뷰 도구 비교 2026',
      numberOfItems: 5,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Greptile', description: 'Greptile의 2025년 7월 벤치마크(벤더 자체 실행)에서 탐지율 82%. 개발자 1명용 무료 Starter 플랜, Pro는 리뷰 크레딧당 $1. 자체 호스팅은 Enterprise.' },
        { '@type': 'ListItem', position: 2, name: 'Cursor Bugbot', description: '같은 벤치마크에서 탐지율 58%. 사용량 기반 과금. GitHub, GitLab, Bitbucket, Azure DevOps Services 지원.' },
        { '@type': 'ListItem', position: 3, name: 'GitHub Copilot', description: '같은 벤치마크에서 탐지율 52%. 코드 리뷰는 Copilot Pro, Pro+, Max, Business, Enterprise에 포함되며 AI 크레딧으로 과금.' },
        { '@type': 'ListItem', position: 4, name: 'CodeRabbit', description: '같은 벤치마크에서 검출률 44%. Essentials 리뷰당 $1, Advanced $3. 공개 저장소 무료.' },
        { '@type': 'ListItem', position: 5, name: 'Qodo', description: '해당 벤치마크에 포함되지 않음. Pro Team은 공용 크레딧 월 $30부터, Enterprise는 온프레미스·폐쇄망 배포.' },
      ],
    },
    sections: {

      tldr: {
        title: '핵심 내용',
        isTldr: true,
        items: [
          '2025년 7월 Greptile이 실행한 벤치마크(심어 둔 버그 50개)에서 AI 리뷰어는 44–82%를 잡아냈습니다: Greptile 82%, Cursor Bugbot 58%, GitHub Copilot 52%, CodeRabbit 44% — 벤더가 직접 실행했으므로 방향성만 참고하십시오',
          '과금은 리뷰 단위로 옮겨 가고 있습니다. CodeRabbit은 Essentials에서 리뷰당 $1, Advanced에서 $3, Greptile Pro는 크레딧당 $1, Cursor Bugbot은 평균 리뷰당 약 $1.00–$1.50이며 Snyk Code Team은 월 $25부터입니다',
          'CodeRabbit은 공개 저장소를 무료로 리뷰하고 Greptile Starter는 개발자 1명에게 무료입니다. Qodo는 14일 체험만 있고 상시 무료 요금제는 없습니다',
          '자체 호스팅은 CodeRabbit(문서 기준 500석 이상 고객에게 제공), Greptile, Qodo 모두 Enterprise 플랜 기능이며, 자체 호스팅 CodeRabbit도 코드를 사용자가 설정한 LLM 제공업체로 보냅니다',
          'AI 리뷰어는 로직과 보안 발견 사항을 스타일 코멘트 속에 묻어 버릴 수 있습니다. 확인할 수 있는 공개 데이터셋 중에는 그 비율을 정량화한 것이 없으므로, 개발자가 실행에 옮기는 코멘트의 비율을 측정하고 범위를 한정한 프롬프트로 그 비율을 끌어올리십시오',
          'Snyk Code는 일반 pull request 리뷰어가 아니라 보안 스캐너입니다(보안 도구 3종을 비교한 2025년 서드파티 비교에서 92/100). AI 리뷰어와 함께 실행하십시오',
          '클라우드 AI 코드 리뷰가 개인 데이터와 관련된 소스 코드를 처리하기 전에 GDPR에 따라 데이터 보호 영향 평가(제35조)가 필요할 수 있습니다 — 데이터 보호 책임자와 확인하십시오',
          '클라우드 프론티어 모델의 컨텍스트 윈도우는 약 1M 토큰(대략 75,000–100,000줄의 코드, 추정치)이며, 오픈 웨이트 모델 Llama 4 Scout는 로컬에서 10M 토큰을 지원합니다',
        ],
      },

      definition: {
        id: 'what-it-does',
        title: 'AI 코드 리뷰가 실제로 하는 일',
        snippets: [
          { type: 'in-one-sentence', text: 'AI 코드 리뷰는 pull request가 열리는 즉시 로직 버그, 보안 문제, 규약 위반을 드러내는 1차 필터이며, 사람 리뷰어는 변수명 대신 로직과 아키텍처에 시간을 쓸 수 있습니다.' },
          { type: 'in-plain-terms', text: '코드용 맞춤법 검사기라고 생각하시면 됩니다. 동료가 pull request를 열어 보기도 전에 명백한 문제를 걸러 내므로, 사람의 리뷰는 null 검사를 빠뜨렸는지가 아니라 접근 방식이 타당한지에 집중할 수 있습니다.' },
        ],
        content: [
          'AI 코드 리뷰 도구는 pull request를 분석하고, 로직 버그를 탐지하고, 보안 취약점을 표시하고, 코딩 표준을 적용하며, 실행 가능한 수정 제안을 생성합니다 — 사람이 직접 하는 동료 리뷰에 필요한 수 시간이 아니라 수 초 안에 동작합니다.',
          '전통적인 동료 코드 리뷰는 소프트웨어 개발 워크플로우에서 시간이 많이 드는 작업 중 하나인 경우가 많으며, 시니어 엔지니어가 자신의 작업과 다른 사람의 코드를 평가하는 일 사이에서 컨텍스트를 전환해야 합니다. AI 코드 리뷰 도구는 GitHub, GitLab, Bitbucket, Azure DevOps 등 CI/CD 파이프라인과 pull request 워크플로우에 직접 통합되며, PR이 열리는 순간 사람 리뷰어가 시간이 날 때까지 기다리지 않고 코드를 분석하기 시작합니다.',
        ],
      },

      toolComparison: {
        id: 'tools',
        title: 'AI 코드 리뷰 도구: 어떤 것을 사용할까',
        content: [
          'Greptile이 2025년 7월에 실행한 벤치마크에서 Greptile은 심어 둔 버그 50개 중 82%, Cursor Bugbot은 58%, GitHub Copilot은 52%, CodeRabbit은 44%를 잡아냈습니다(기본 설정, 호스팅 플랜). Greptile은 테스트 대상 도구 중 하나를 판매하며 독립적인 결과는 다를 수 있으므로, 이 수치는 결론이 아닌 방향성으로 읽으십시오.',
          'CodeRabbit은 이제 신규 고객에게 리뷰 단위로 과금합니다. Essentials는 리뷰당 $1(파일 25개까지), Advanced는 $3(파일 50개까지)이며 Enterprise는 약정 예산에서 차감합니다. 공개 저장소는 무료로 리뷰하고, Free 요금제는 비공개 저장소에 PR 요약과 IDE·CLI 리뷰를 제공합니다. 기존 좌석 구독은 가격이 유지됩니다(Essentials 연간 결제 시 개발자당 월 $24).',
          'Greptile Starter는 활성 개발자 1명에게 무료입니다(월 50크레딧). Pro는 좌석 요금 없이 크레딧당 $1이며 Base 리뷰는 1, Plus는 3, Apex는 10크레딧을 사용합니다. Qodo Pro Team은 팀 공용 2,000크레딧(Qodo 기준 PR 리뷰 약 19건)에 월 $30부터이며 상시 무료 요금제는 없습니다. GitHub Copilot 코드 리뷰는 Copilot Pro, Pro+, Max, Business, Enterprise에서 제공되고(Copilot Free 제외) AI 크레딧을 소모합니다. GitHub가 밝힌 평균은 리뷰당 약 $0.25(Lite), $1.50(Balanced), $10(Max)이며 GitHub Actions 사용 시간도 추가됩니다.',
        ],
        columns: ['도구', '탐지율 (벤더 테스트)', 'Git 플랫폼', '자체 호스팅', '정가'],
        rows: [
          { '도구': '[Greptile](https://www.greptile.com)', '탐지율 (벤더 테스트)': '82%', 'Git 플랫폼': 'GitHub, GitLab, Bitbucket, Cursor Origin', '자체 호스팅': 'Enterprise', '정가': '무료 Starter; Pro 크레딧당 $1' },
          { '도구': '[Cursor Bugbot](https://cursor.com/bugbot)', '탐지율 (벤더 테스트)': '58%', 'Git 플랫폼': 'GitHub, GitLab, Bitbucket, Azure DevOps', '자체 호스팅': '자체 호스팅 Git 지원', '정가': '사용량 기반, 리뷰당 약 $1.00–$1.50' },
          { '도구': '[GitHub Copilot](https://github.com/features/copilot)', '탐지율 (벤더 테스트)': '52%', 'Git 플랫폼': 'GitHub', '자체 호스팅': '아니요', '정가': '유료 플랜에 포함; AI 크레딧 과금' },
          { '도구': '[CodeRabbit](https://www.coderabbit.ai)', '탐지율 (벤더 테스트)': '44%', 'Git 플랫폼': 'GitHub, GitLab, Azure DevOps, Bitbucket', '자체 호스팅': 'Enterprise (500석 이상)', '정가': '리뷰당 $1(Essentials), $3(Advanced)' },
          { '도구': '[Qodo](https://www.qodo.ai)', '탐지율 (벤더 테스트)': '테스트 안 됨', 'Git 플랫폼': 'GitHub, GitLab, Bitbucket, Azure', '자체 호스팅': 'Enterprise (온프레미스)', '정가': 'Pro Team 월 $30부터(크레딧)' },
          { '도구': '[Snyk Code](https://snyk.io)', '탐지율 (벤더 테스트)': '테스트 안 됨', 'Git 플랫폼': 'SCM 연동을 통해', '자체 호스팅': '명시되어 있지 않음', '정가': '무료, Team 월 $25부터' },
          { '도구': '전통적인 SAST', '탐지율 (벤더 테스트)': '테스트 안 됨', 'Git 플랫폼': '다양함', '자체 호스팅': '다양함', '정가': '다양함' },
        ],
        tableFormat: true,
        callouts: [
          { type: 'info', label: '출처 표기', text: '탐지율: Greptile 실행 벤치마크, 2025년 7월, PromptQuorum이 측정한 것이 아닙니다. 정가는 각 벤더의 가격 페이지 기준이며 플랜은 자주 바뀌므로 구매 전에 확인하십시오.' },
        ],
      },

      vsComparison: {
        id: 'coderabbit-vs-greptile',
        title: 'CodeRabbit vs Greptile: 가격, 플랫폼, 탐지율 비교',
        content: [
          'CodeRabbit과 Greptile은 모두 신규 고객에게 사용량 기준으로 과금합니다. CodeRabbit은 리뷰 단위(Essentials $1, Advanced $3), Greptile은 크레딧 단위(크레딧당 $1, 심층 리뷰는 더 많이 소모)입니다. Greptile이 2025년 7월 직접 실시한 벤치마크에서 심어 둔 버그 검출률은 Greptile 82%, CodeRabbit 44%였습니다.',
          '이 차이는 업체가 기본 설정으로 직접 실시한 테스트 결과이며, 알려진 버그를 찾았는지만 평가하고 오탐은 세지 않았으므로 귀사의 코드에서의 결과를 예측하지 않습니다. 비용은 PR 크기와 리뷰 깊이에 따라 달라집니다. CodeRabbit은 큰 PR과 재리뷰를 추가 리뷰로 계산하고, Greptile은 Plus와 Apex에 더 많은 크레딧을 부과합니다.',
          '세 번째 선택지는 Qodo입니다. Pro Team은 공용 2,000크레딧에 월 $30부터이며 14일 체험이 있고 상시 무료 요금제는 없습니다. GitHub, GitLab, Bitbucket, Azure DevOps를 지원합니다.',
            '두 업체가 직접 하지 않은 테스트를 원한다면 Martian이 공개한 오픈소스 [Code Review Bench](https://withmartian.com/post/code-review-bench-v0)를 참고할 수 있습니다. 오프라인 결과와 계속 갱신되는 온라인 결과를 제공합니다. CodeRabbit과 Greptile은 서로 다른 시점에 자사에 유리한 결과를 인용했으므로 최신 순위표를 직접 확인하십시오.',
        ],
        columns: ['항목', 'CodeRabbit', 'Greptile'],
        rows: [
          { '항목': '탐지율 (Greptile 테스트)', CodeRabbit: '44%', Greptile: '82%' },
          { '항목': '무료 플랜', CodeRabbit: '공개 저장소 무료, 비공개는 PR 요약', Greptile: 'Starter: 개발자 1명, 월 50크레딧' },
          { '항목': '유료 시작 가격', CodeRabbit: '리뷰당 $1, Advanced $3', Greptile: '크레딧당 $1, 좌석 요금 없음' },
          { '항목': '체험판', CodeRabbit: 'Advanced 14일, 카드 불필요', Greptile: '14일(Pro)' },
          { '항목': 'Git 플랫폼', CodeRabbit: 'GitHub, GitLab, Azure DevOps, Bitbucket', Greptile: 'GitHub, GitLab, Bitbucket, Cursor Origin' },
          { '항목': '자체 호스팅', CodeRabbit: 'Enterprise (500석 이상)', Greptile: 'Enterprise' },
          { '항목': '자체 LLM 제공업체', CodeRabbit: '문서에 명시(자체 호스팅)', Greptile: '지원(자체 호스팅)' },
        ],
        tableFormat: true,
      },

      alternatives: {
        id: 'greptile-alternatives',
        title: 'Greptile 대안: CodeRabbit, Qodo, Cursor Bugbot, Copilot, Graphite',
        content: [
          'Greptile에 가장 가까운 대안은 CodeRabbit, Qodo, Cursor Bugbot, GitHub Copilot 코드 리뷰, Graphite Agent입니다. 하나의 벤치마크가 아니라 Git 플랫폼, 가격 모델(좌석, 크레딧, 사용량), 배포 방식(클라우드 또는 자체 호스팅)을 기준으로 선택하십시오.',
        ],
        items: [
          '**CodeRabbit** — 리뷰 단위 과금(Essentials $1, Advanced $3), 공개 저장소 무료, Enterprise에서 자체 호스팅. Greptile 테스트에서 44%.',
          '**Qodo** — Pro Team은 공용 크레딧으로 월 $30부터, 14일 체험. GitHub, GitLab, Bitbucket, Azure DevOps 지원. Enterprise는 온프레미스·폐쇄망 배포, Gerrit, 자체 LLM 키를 추가합니다. Greptile 테스트에는 포함되지 않았습니다.',
          '**Cursor Bugbot** — 사용량 기반, 평균 리뷰당 약 $1.00–$1.50. GitHub, GitLab, Bitbucket, Azure DevOps Services를 지원하며 GitHub Enterprise Server, 자체 호스팅 GitLab, Bitbucket Data Center도 포함합니다. Greptile 테스트에서 58%. Cursor는 2026년 8월부터 SpaceX 소유이며 앱 이름은 Grok Build로 바뀌었습니다.',
          '**GitHub Copilot 코드 리뷰** — Copilot Pro, Pro+, Max, Business, Enterprise에 포함되며 AI 크레딧으로 과금됩니다(노력 수준에 따라 리뷰당 약 $0.25에서 $10). Greptile 테스트에서 52%를 잡아냈습니다.',
          '**Graphite Agent** — Graphite의 AI 리뷰어입니다. Team 요금제는 AI 리뷰 무제한, 연간 결제 시 사용자당 월 $40로 안내합니다. Cursor는 2025년 12월 19일 Graphite 인수를 발표했습니다.',
        ],
      },

      snykSonar: {
        id: 'snyk-sonarqube',
        title: 'Snyk와 SonarQube는 취약점을 스캔하고, AI 리뷰어는 pull request를 읽습니다',
        content: [
          'Snyk Code는 일반 pull request 리뷰어가 아니라 보안 스캐너입니다. IDE, pull request, CI에서 인젝션과 하드코딩된 자격 증명 같은 취약점을 표시하는 반면, CodeRabbit, Greptile, Qodo는 diff의 로직, 엣지 케이스, 설계에 대해 코멘트합니다. 대부분의 팀은 각각 하나씩 함께 사용합니다.',
          'Snyk Code 요금제([snyk.io/plans](https://snyk.io/plans)): Free는 월 100회 Snyk Code 테스트, Team은 개발자 10명 이하 팀에 월 $25부터(월 1,000회 테스트)입니다. 제3자 요금 안내에서는 활동 개발자 1인당 과금으로 설명하므로 결제 전에 총액을 확인하십시오. Enterprise는 크레딧 방식입니다. 두 요금제 모두 오픈소스 의존성, 컨테이너, 코드형 인프라 검사도 포함합니다. 요금제 페이지에는 PR의 AI 요약이나 AI 코드 리뷰가 없습니다.',
          'SonarQube는 주로 규칙 기반 정적 분석입니다. 고정된 품질 및 보안 규칙을 적용하고 품질 게이트를 강제하므로 결정적이고 반복 가능합니다. LLM 리뷰어는 맥락에 맞는 코멘트를 추가하지만 출력이 실행마다 달라질 수 있으므로, 규칙 엔진을 머지 게이트로 사용하고 AI 리뷰어는 추가 독자로 사용하십시오.',
        ],
      },

        securityChecks: {
          id: 'security-checks',
          title: 'PR 보안 검사: Greptile, CodeRabbit, Qodo, Snyk 비교',
          content: [
            'Greptile과 CodeRabbit은 모두 풀 리퀘스트에 보안 리뷰를 더하지만 제공 방식이 다릅니다. Greptile은 기본으로 켜져 있고, CodeRabbit은 PR Security Review를 Advanced와 Enterprise에 포함합니다. PromptQuorum은 두 보안 기능을 테스트하지 않았으며, 취약점 검출력을 비교한 독립 벤치마크도 찾지 못했습니다.',
            '비공개 코드를 연결하기 전에 데이터 처리 방식을 확인하십시오. Greptile은 관리자가 Data & Privacy에서 끄지 않는 한 비식별화한 클라우드 고객 데이터를 모델 학습에 사용할 수 있다고 밝힙니다. 자세한 내용은 [보안 페이지](https://www.greptile.com/security)를 참고하십시오. 공정하게 비교하려면 인증, 결제, 파서를 바꾼 과거의 같은 PR을 각 도구에서 열고 개발자가 실제로 조치할 지적 수를 세십시오.',
          ],
          columns: ['도구', '검사 내용', '과금 방식'],
          rows: [
            { '도구': '[Greptile](https://www.greptile.com/security-check)', '검사 내용': 'Opengrep 규칙, 의존성 CVE, AI 에이전트', '과금 방식': '별도 가격 없음, 리뷰 크레딧 사용' },
            { '도구': '[CodeRabbit](https://www.coderabbit.ai/pricing)', '검사 내용': '심각도, 도달 가능성, 병합 차단', '과금 방식': 'Advanced(리뷰당 $3), Deep Scan 별도' },
            { '도구': '[Qodo](https://www.qodo.ai)', '검사 내용': '치명적 오류와 팀 규칙용 에이전트', '과금 방식': '크레딧 리뷰에 포함' },
            { '도구': '[Snyk Code](https://snyk.io/plans/)', '검사 내용': '코드, 의존성, 컨테이너, IaC', '과금 방식': '무료 등급, Team 월 $25부터' },
          ],
          tableFormat: true,
        },

      selfHosted: {
        id: 'self-hosted-byo',
        title: '자체 호스팅, 온프레미스, 자체 LLM 연결 옵션',
        content: [
          '자체 호스팅은 이를 문서화한 세 벤더 — CodeRabbit, Greptile, Qodo — 모두에서 Enterprise 플랜 기능이며, 셀프 서비스 플랜에 포함된 곳은 없습니다. 코드가 인프라 밖으로 나가서는 안 되는 경우 오픈 웨이트 모델을 로컬에서 실행하십시오 — [코드 리뷰를 위한 최고의 로컬 LLM](/ko/local-llms/best-local-llms-code-review)을 참조하십시오.',
        ],
        items: [
          '**CodeRabbit** — Enterprise 전용입니다. 문서에 따르면 500석 이상 고객에게 제공되며, GitHub Enterprise Server, GitLab 자체 관리형, Azure DevOps 또는 Bitbucket Data Center를 대상으로 컨테이너 이미지로 실행됩니다. 자체 호스팅 CodeRabbit도 리뷰 프롬프트와 소스 코드를 사용자가 설정한 LLM 제공업체로 보내며, 문서에는 자체 LLM 제공업체 또는 계정을 연결할 수 있다고 되어 있습니다.',
          '**Greptile** — Enterprise 전용("self-host in your own infrastructure")이며 Docker Compose 또는 Helm으로 배포하고 LLM 제공업체는 직접 설정합니다. GitHub Enterprise, GitLab Self-Managed, Bitbucket Data Center, Gitea, Perforce 등을 지원합니다.',
          '**Qodo** — Enterprise는 단일 테넌트 SaaS, 온프레미스·폐쇄망 배포, Gerrit 지원, 자체 LLM 키를 추가합니다.',
          '**CodeRabbit CLI** — pull request가 만들어지기 전에 커밋하지 않은 로컬 변경 사항을 리뷰합니다. CodeRabbit 백엔드에 인증하며, 확인한 문서 페이지에는 분석된 코드가 사용자 컴퓨터에 남는지 명시되어 있지 않으므로 완전한 로컬 리뷰를 대체하지 못합니다.',
          '**OpenQodex** — Apache 2.0 오픈소스이며 내 컴퓨터, 자체 CI, 자체 서버에서 무료로 실행할 수 있습니다. 자체 서버나 계정은 없습니다. 먼저 스캐너가 실행되고, 이어서 별도의 Claude Code 또는 Codex 프로세스가 내 로그인(또는 내 API 키의 모델)으로 푸시 전에 변경을 검토하며, 이 리뷰어도 변경을 자신의 모델 서비스로 보냅니다. 만든 곳은 Qodex이며 Qodo가 아니고, 프로젝트는 1.0 이전이라고 밝힙니다. [저희 리뷰](/ko/power-local-llm/openqodex-review).',
        ],
      },

      signalToNoise: {
        id: 'signal-noise',
        title: 'AI 코드 리뷰에서 신호 대 잡음이 문제인 이유는 무엇입니까?',
        content: [
          'AI 코드 리뷰 도구는 스타일 코멘트를 많이 남기면서도 치명적인 버그를 놓칠 수 있습니다(위의 벤더 실행 테스트 탐지율 44–82%) — 이로 인해 코멘트 양 문제가 생기고 개발자 채택률 붕괴로 이어질 수 있습니다.',
          '업계 가이드들은 대체로 AI 리뷰어가 로직 및 보안 발견 사항에 비해 스타일, 중복, 테스트 커버리지 코멘트를 많이 만든다고 보고합니다. 그 비율을 정량화한 공개 데이터셋은 확인하지 못했으므로 직접 측정하십시오. 중요한 숫자는 개발자가 실행에 옮기는 AI 코멘트의 비율입니다. 코멘트 대부분이 무시되는 도구는 엔지니어가 치명적인 발견 사항을 포함한 모든 피드백을 무시하도록 가르칩니다.',
          '가능한 원인은 학습 데이터입니다. 모델은 학습하는 코드베이스에서 로직 오류보다 스타일 변형을 훨씬 많이 보기 때문에, 가장 중요한 것이 아니라 가장 자주 나타나는 것을 드러냅니다.',
          '스타일보다 로직과 보안을 우선하도록 모델에 지시하는 프롬프트 엔지니어링이 코멘트 구성을 바꾸는 가장 큰 수단입니다. 프롬프트를 조정한 뒤 실행률을 다시 측정하십시오.',
          '**한 문장으로:** AI 코드 리뷰 도구는 대부분 스타일 코멘트를 만들어 낼 수 있으며, 범위를 한정한 프롬프트와 추적하는 실행률이 로직과 보안 발견 사항을 눈에 띄게 유지합니다.',
        ],
        callouts: [
          { type: 'warning', label: '경고', text: '프롬프트 범위를 한정하지 않고 AI 코드 리뷰를 배포하는 팀은 개발자 채택률 붕괴 위험이 있습니다. 대부분의 코멘트가 잡음이면 엔지니어들은 중요한 보안 발견 사항을 포함한 모든 코멘트를 무시하기 시작합니다. 팀에 배포하기 전에 항상 명시적인 리뷰 우선순위를 구성하십시오.' },
        ],
      },

      promptStructure: {
        id: 'prompts',
        title: 'AI 코드 리뷰를 위한 프롬프트 작성법',
        content: [
          '언어, 프레임워크, 리뷰 우선순위, 출력 형식을 지정한 범위 한정형의 맥락이 풍부한 프롬프트는 오탐을 줄이고 신호 품질을 높입니다. "이 코드를 리뷰해 주세요" 같은 모호한 프롬프트는 일반적이고 잡음이 많은 출력을 만듭니다.',
          '프롬프트 엔지니어링은 모델 출력을 제약하고 이끌도록 AI 지시를 구조화하는 방법입니다. 코드 리뷰에서 중요한 변수 중 하나는 명시적인 범위입니다. 모델에게 어떤 종류의 문제를 우선할지 정확히 알려 주면 스타일 코멘트는 줄고 로직 및 보안 발견 사항은 늘어납니다.',
        ],
        image: '/images/code-review-workflow-ko.svg',
        imageCaption: 'AI 코드 리뷰 워크플로우: 함수 컨텍스트 추가, 리뷰 초점 지정, 결과 분류 순으로 진행합니다.',
      },

      promptFramework: {
        id: 'framework',
        title: '코드 리뷰 프롬프트 프레임워크란 무엇입니까?',
        content: [
          '모든 AI 코드 리뷰 요청에 이 구조를 사용하십시오.',
          '**쉽게 말해:** 이 프레임워크는 역할, 범위, 컨텍스트, 출력 형식, 잡음 지시로 이루어진 5단계 템플릿으로, AI가 무엇에 집중해야 하는지 명시적으로 제한하여 모호한 코드 리뷰 요청을 더 집중된 결과를 내는 구조화된 프롬프트로 바꿉니다.',
        ],
        items: [
          '**역할** — "당신은 [언어/프레임워크] 보안에 전문성을 갖춘 시니어 소프트웨어 엔지니어입니다."',
          '**범위** — "다음 항목만 리뷰하십시오: (1) 로직 버그, (2) 누락된 엣지 케이스, (3) 보안 취약점, (4) 성능 저하. 스타일, 이름, 형식에 대해서는 코멘트하지 마십시오."',
          '**컨텍스트** — "언어: TypeScript. 프레임워크: Next.js 14. 이 엔드포인트는 인증된 사용자 데이터를 처리합니다 — 모든 입력을 신뢰할 수 없는 것으로 취급하십시오."',
          '**출력 형식** — "각 문제마다 심각도(Critical / High / Medium)를 명시하고, 해당 줄을 인용하고, 위험을 설명하고, 수정된 코드 스니펫을 제공하십시오."',
          '**잡음 지시** — "어떤 범주에서 아무것도 발견하지 못했다면 \'발견 없음\'이라고 명시하고, 채우기용 코멘트를 추가하지 마십시오."',
        ],
        callouts: [
          { type: 'pro-tip', label: '전문가 팁', text: 'AI 코드 리뷰 프롬프트에 추가하면 특히 유용한 한 줄은 "스타일, 이름, 형식에 대해서는 코멘트하지 마십시오."입니다. 이 제약 하나가 코멘트 잡음을 줄이고 모델이 로직 버그와 보안 문제에 집중하도록 합니다 — 프로덕션 인시던트를 실제로 막는 발견 사항들입니다.' },
        ],
      },

      badGoodPrompts: {
        title: '나쁜 코드 리뷰 프롬프트와 좋은 코드 리뷰 프롬프트의 차이는 무엇입니까?',
        content: ['**[나쁜 프롬프트]**'],
        blockquote: '이 코드를 리뷰해 주세요.',
      },

      goodPrompt: {
        title: '좋은 코드 리뷰 프롬프트는 어떤 모습입니까?',
        content: ['**[좋은 프롬프트]**'],
        blockquote: '당신은 보안을 전문으로 하는 시니어 TypeScript 엔지니어입니다. 다음 Next.js API 라우트를 리뷰하십시오: (1) 인증 우회 위험, (2) SQL 인젝션 또는 NoSQL 인젝션 경로, (3) 누락된 입력 검증, (4) 처리되지 않은 promise 거부. 스타일이나 변수 이름에 대해서는 코멘트하지 마십시오. 발견한 각 문제마다 심각도(Critical / High / Medium)를 명시하고, 해당 줄을 인용하고, 왜 악용 가능한지 설명하고, 수정된 버전을 제공하십시오. 어떤 범주에 문제가 없으면 \'발견 없음\'이라고 쓰십시오.',
      },

      promptOutcome: {
        content: [
          '구조화된 프롬프트는 바로 분류할 수 있는 보안 보고서를 만듭니다. 예를 들어 범위가 열려 있는 프롬프트는 변수 이름에 대한 코멘트 십여 개와, 엔지니어가 읽지 않는 묻혀 버린 보안 발견 사항 하나를 만듭니다.',
        ],
      },

      chainOfThought: {
        title: 'Chain-of-Thought는 복잡한 로직 리뷰를 어떻게 개선합니까?',
        content: [
          'Chain-of-Thought(CoT) 프롬프팅은 모델에게 발견 사항을 생성하기 전에 각 함수를 통과하는 데이터 흐름을 추적하도록 요청하는 방식입니다. 모델이 일반적인 오류 패턴과 대조하는 대신 실행 경로를 명시적으로 모델링해야 하므로, 단일 단계 리뷰가 놓치는 로직 버그를 드러냅니다.',
          '복잡한 조건부 로직이 있는 모든 함수에 이 확장을 사용하십시오: "버그를 식별하기 전에: 이 함수의 각 분기를 통해 입력 데이터를 단계별로 추적하십시오. null, 빈 문자열 또는 예상치 못한 타입이 전파될 수 있는 모든 경로를 식별하십시오. 그런 다음 처리되지 않은 상태에 도달하는 모든 경로를 나열하십시오."',
        ],
      },

      security: {
        id: 'security',
        title: '보안 중심 AI 코드 리뷰는 어떻게 수행합니까?',
        content: [
          '실제 취약점 데이터셋으로 학습한 AI 기반 SAST(Static Application Security Testing) 도구는 2025년 서드파티 비교에서 AI 생성 코드에 대해 100점 만점에 84–92점을 받았습니다(PromptQuorum이 측정한 것이 아님).',
          '규칙 기반 정적 분석은 고정된 패턴을 적용하는 반면, AI 지원 도구는 코드 경로가 서로 어떻게 상호작용하는지도 추론합니다. 두 방식은 서로 보완적이며, 그래서 많은 팀이 규칙 엔진을 머지 게이트로 실행하고 AI 리뷰어나 스캐너를 함께 사용합니다.',
          'AI 생성 코드를 대상으로 한 2025년 서드파티 비교(sanj.dev; PromptQuorum이 측정한 것이 아님)에서 점수를 받은 세 가지 보안 도구입니다.',
        ],
        columns: ['도구', '점수 (서드파티)', '오탐률(출처 기준)', '적합한 용도'],
        rows: [
          { '도구': '[Snyk Code + DeepCode AI](https://snyk.io)', '점수 (서드파티)': '92/100', '오탐률(출처 기준)': '8%', '적합한 용도': 'IDE 통합으로 매일 배포하는 팀' },
          { '도구': '[Semgrep Enterprise](https://semgrep.dev)', '점수 (서드파티)': '87/100', '오탐률(출처 기준)': '12%', '적합한 용도': 'Policy-as-code; 커스텀 YAML 규칙 팩' },
          { '도구': '[GitHub Advanced Security (CodeQL)](https://codeql.github.com)', '점수 (서드파티)': '84/100', '오탐률(출처 기준)': '5%', '적합한 용도': 'GitHub 우선 조직; 깊은 시맨틱 커버리지' },
        ],
        tableFormat: true,
        image: '/images/code-review-security-steps-ko.svg',
        imageCaption: 'AI 코드 리뷰 프롬프트의 4가지 보안 범주: 인젝션, 인증, 시크릿, 비즈니스 로직.',
      },

      securityDetails: {
        content: [
          'Snyk Code는 개발자가 코드를 작성하는 동안 실시간으로, 즉 PR이 열리기 전에 SQL 인젝션, 크로스 사이트 스크립팅(XSS), 취약한 암호화 기본값, 하드코딩된 자격 증명을 탐지합니다. CodeQL은 추상 구문 트리(AST)를 사용해 시맨틱 분석을 수행하므로, 패턴 매칭 도구가 놓치는 복잡한 다단계 취약점 체인을 탐지할 수 있습니다.',
        ],
      },

      bugTriaging: {
        id: 'bug-triaging',
        title: 'AI 버그 트리아지란 무엇입니까?',
        content: [
          'AI 기반 버그 트리아지는 버그를 심각도별로 분류하고, 프로덕션 영향을 예측하고, 이슈를 적절한 엔지니어에게 배정하여 엔지니어가 우선순위를 논의하는 데 쓰는 시간을 줄입니다.',
          'AI 버그 트리아지는 탐지 이후의 단계입니다. Khaleefulla, Sudeep, Savithri의 논문([IJERT](https://www.ijert.org/automated-bug-categorization-and-task-assignment-system-using-artificial-intelligence-a-comprehensive-frame-work-for-enhanced-software-development-workflow-optimization))에서 저자들은 자신들의 시스템이 버그 분류에서 85% 이상의 정확도, 우선순위 예측에서 82%의 정밀도, 평균 트리아지 시간 65% 감소를 달성했다고 보고합니다. 이는 저자들 자신의 결과이며 PromptQuorum이 측정한 것이 아닙니다.',
          '이득은 수정 속도가 아니라 주로 더 빠른 분류와 배정에서 나옵니다. 심각도 기준은 프로젝트마다 다르므로 한 시스템에서 보고된 정확도가 여러분의 프로젝트에 그대로 적용되지 않을 수 있습니다. 의존하기 전에 자신의 백로그로 시범 운영해 보십시오.',
        ],
        callouts: [
          { type: 'info', label: '알고 계셨나요?', text: 'AI 트리아지에서 시간 절약은 더 빠른 수정에서 오는 것이 아니라 더 빠른 분류와 라우팅에서 옵니다. 엔지니어들은 우선순위를 논의하는 시간을 줄이고 중요한 문제를 해결하는 시간을 더 많이 사용합니다.' },
        ],
      },

      contextWindow: {
        id: 'context',
        title: '컨텍스트 윈도우 크기가 코드베이스 커버리지를 결정하는 이유는 무엇입니까?',
        content: [
          '모델의 컨텍스트 윈도우는 코드베이스의 얼마만큼을 동시에 분석할 수 있는지를 결정합니다. 단일 파일, 전체 PR diff, 전체 저장소 중 무엇을 리뷰하느냐의 차이가 어떤 버그를 탐지할 수 있는지를 결정합니다.',
          '클라우드 프론티어 모델의 컨텍스트 윈도우는 이제 약 1M 토큰이며, Llama 4 Scout 같은 오픈 웨이트 모델은 코드가 인프라 밖으로 나가지 않은 채 로컬에서 10M 토큰에 도달합니다. 코드 줄 수는 줄당 대략 10–13 토큰을 기준으로 한 추정치이므로, 현재 한도는 각 벤더의 문서에서 확인하십시오.',
        ],
        columns: ['모델 유형', '컨텍스트 윈도우', '코드 줄 수 (추정)', '사용 사례'],
        rows: [
          { '모델 유형': '클라우드 프론티어 모델', '컨텍스트 윈도우': '약 1M 토큰', '코드 줄 수 (추정)': '~75,000–100,000줄', '사용 사례': '프로젝트 전체 PR 리뷰' },
          { '모델 유형': 'Llama 4 Scout (로컬, Meta)', '컨텍스트 윈도우': '10M 토큰', '코드 줄 수 (추정)': '~750,000–1,000,000줄', '사용 사례': '가장 큰 컨텍스트, 완전한 프라이버시' },
        ],
        tableFormat: true,
      },

      globalContext: {
        id: 'regional',
        title: '지역별 규정은 AI 코드 리뷰에 어떤 영향을 줍니까?',
        content: [
          '소스 코드를 외부 AI API로 보내는 유럽 기업은, 특히 코드나 그것이 다루는 데이터가 개인 데이터 처리와 관련된 경우, 도입 전에 GDPR 제35조에 따른 데이터 보호 영향 평가(DPIA)가 필요할 수 있습니다. 개인 데이터가 처리되는 경우 GDPR과 EU AI법이 AI 지원 코드 리뷰에 동시에 적용될 수 있으므로, 도입 전에 데이터 보호 책임자를 참여시키십시오. 이는 일반적인 정보이며 법률 자문이 아닙니다. 요건은 데이터 보호 책임자 또는 법률 전문가와 확인하십시오.',
          'EU 팀의 경우 CodeRabbit은 Enterprise 플랜에서 자체 호스팅 배포를 제공하지만(문서 기준 500석 이상), 자체 호스팅 에이전트도 프롬프트와 코드를 사용자가 설정한 LLM 제공업체로 보냅니다. Mistral AI(프랑스) 모델을 포함한 오픈 웨이트 모델은 코드를 서드파티 클라우드 밖에 두어야 하는 팀을 위해 Ollama로 로컬에서 실행할 수 있습니다.',
          '중국의 팀은 Qwen3(Alibaba)와 DeepSeek 같은 오픈 웨이트 모델을 로컬에 배포해 코드 리뷰에 사용할 수 있습니다. 두 모델 모두 중국어 주석과 문서를 지원해 여러 언어가 섞인 코드베이스에 유리합니다. 일본에서 METI 데이터 거버넌스 지침을 따르는 팀은 Ollama로 Llama 4 Scout 또는 Llama 3.3 기반 리뷰를 로컬에서 실행할 수 있습니다. Llama 4 Scout는 Ollama에서 67 GB를 내려받아야 하며 그에 맞는 메모리가 필요하지만 코드가 외부 API로 나가지 않습니다.',
        ],
      },

      relatedReading: {
        title: '관련 읽을거리',
        items: [
          '[AI로 더 나은 코드 작성하기](/ko/prompt-engineering/write-better-code-with-ai) — 리뷰하기 쉬운 출력을 만드는 코드 생성 프롬프트 구조화 방법',
          '[프롬프트 엔지니어링이란?](/ko/prompt-engineering/what-is-prompt-engineering) — 구조화된 AI 지시를 작성하는 기본 기법',
          '[AI의 한계 — LLM이 할 수 없는 일](/ko/prompt-engineering/ai-limitations-what-llms-cant-do) — AI 코드 리뷰가 오탐을 만들고 컨텍스트에 의존하는 버그를 놓치는 구조적 이유',
          '[Chain-of-Thought 프롬프팅](/ko/prompt-engineering/chain-of-thought-prompting) — 복잡한 로직 버그 탐지를 위해 실행 경로를 추적하는 추론 기법',
          '[프롬프트 인젝션과 보안](/ko/prompt-engineering/prompt-injection-and-security) — 코드 리뷰 조작을 포함한 AI 지원 개발 워크플로우의 보안 취약점',
          '[RAG 설명](/ko/prompt-engineering/rag-explained) — Greptile 같은 전체 코드베이스 인덱싱 도구가 검색으로 모델 한계를 넘어 컨텍스트를 확장하는 방법',
          '[코드 리뷰를 위한 최고의 로컬 LLM](/ko/local-llms/best-local-llms-code-review) — 비공개 코드 리뷰를 위한 로컬 모델 대안',
          '[코딩을 위한 최고의 로컬 LLM](/ko/local-llms/best-local-llms-for-coding) — 코딩 작업 기준으로 순위를 매긴 Kimi K2.6, Qwen 3.6, Devstral',
          '[제약 프롬프팅](/ko/prompt-engineering/constrained-prompting) — "스타일에 대해 코멘트하지 마십시오" 지시의 배경이 되는 기법',
        ],
      },
      howToStart: {
        id: 'how-to',
        title: 'AI를 코드 리뷰에 활용하는 방법',
        numberedItems: [
          '**코드를 리뷰하도록 요청하기 전에 코드베이스 아키텍처, 네이밍 규칙, 제약 조건을 AI에게 알립니다.** 짧은 컨텍스트 문서를 제공하십시오: \'이것은 Next.js 앱입니다. TypeScript strict 모드를 사용하고, `any` 타입은 쓰지 않으며, 모든 컴포넌트에 JSDoc이 있어야 하고, 모든 API 엔드포인트에 rate limiting이 있어야 합니다.\' 이것이 없으면 AI는 프로젝트별 문제를 놓치는 일반적인 코멘트를 합니다.',
          '**AI에게 보안, 성능, 로직, 일관성 같은 특정 버그 범주를 확인하도록 요청합니다.** \'이 코드를 리뷰해 주세요\' 대신 이렇게 요청하십시오: \'보안 취약점(입력, 인증, 데이터 노출)을 리뷰한 다음, 이 패턴이 우리가 정립한 오류 처리 방식과 일치하는지 확인해 주세요.\' 구체적인 질문이 더 집중되고 유용한 피드백을 만듭니다.',
          '**Chain-of-Thought(CoT) 프롬프팅을 사용합니다: 피드백을 내기 전에 모델에게 실행을 추적하도록 요청합니다.** 복잡한 함수에는 \'입력 X에 대한 실행을 추적한 다음 로직 오류를 식별해 주세요\'라고 요청하십시오. 이렇게 하면 AI의 추론이 투명해지고 사람이 놓칠 수 있는 미묘한 버그를 잡아냅니다.',
          '**고위험 변경(인증, 결제, 인프라)에는 다중 모델 코드 리뷰를 사용합니다.** 같은 코드를 서로 다른 벤더의 모델 세 개에 실행하십시오. 세 모델이 모두 같은 문제를 지적하면 강한 신호입니다. 한 모델만 발견한 것은 신중하게 조사하십시오.',
          '**AI를 최종 중재자가 아닌 1차 필터로 취급합니다.** AI는 명백한 버그(누락된 return, 타입 불일치, SQL 인젝션 패턴)를 잡는 데 뛰어나지만 컨텍스트별 문제(성능 영향, 확장 문제, 팀 규칙)는 놓칠 수 있습니다. AI 기반 피드백은 항상 사람이 검토하게 하십시오.',
        ],
      },

      commonMistakes: {
        id: 'common-mistakes',
        title: 'AI 코드 리뷰에서 흔한 실수',
        mistakes: [
          {
            mistake: '프롬프트 커스터마이징 없이 기본 설정으로 AI 리뷰를 배포하는 것.',
            problem: '기본 AI 리뷰는 대부분 스타일 코멘트를 만들 수 있습니다. 개발자들이 모든 코멘트를 무시하기 시작합니다. 중요한 보안 발견 사항이 묻힙니다.',
            fix: '5단계 프롬프트 프레임워크를 사용하십시오. 스타일/이름을 명시적으로 제외하십시오. 로직, 보안, 성능으로 범위를 한정하십시오.',
          },
          {
            mistake: 'AI 코드 리뷰를 유일한 리뷰 계층으로 사용하는 것.',
            problem: 'Greptile의 2025년 7월 벤치마크에서 AI 리뷰어는 심어 둔 버그의 44–82%를 잡아냈습니다 — 100%가 아닙니다. 컨텍스트별 문제(확장 영향, 팀 규칙, 비즈니스 로직 오류)에는 사람의 판단이 필요합니다.',
            fix: 'AI는 1차 필터입니다. 사람 리뷰어는 아키텍처, 비즈니스 로직, AI가 놓치는 버그에 집중하십시오.',
          },
          {
            mistake: '코드베이스 컨텍스트 없이 PR diff만 리뷰하는 것.',
            problem: '파일 간 상호작용으로 생기는 버그는 변경된 줄만 보는 도구에는 보이지 않습니다. 다른 파일의 호출자를 깨뜨리는 함수 변경은 잡히지 않습니다.',
            fix: '각 벤더가 저장소 컨텍스트를 얼마나 사용하는지 문서에서 확인하십시오. 고위험 변경에는 저장소 전체를 인덱싱하는 도구를 선호하고, diff 중심 리뷰는 저위험 PR에 한정하십시오.',
          },
          {
            mistake: 'AI 코멘트에 대한 개발자 실행률을 측정하지 않는 것.',
            problem: '개발자가 실행에 옮기는 AI 코멘트의 비율을 추적하지 않으면 도구가 가치를 만드는지 잡음을 만드는지 알 수 없습니다. 팀은 AI 리뷰가 잘 동작한다고 가정하지만 이미 붕괴했을 수 있습니다.',
            fix: '실행률을 매월 추적하십시오. 40% 미만이면 프롬프트 범위를 좁히십시오. 20% 미만이면 도구가 순수한 잡음을 만드는 것이므로 재구성하거나 교체하십시오.',
          },
        ],
      },

      faq: {
        id: 'faq',
        title: 'AI 코드 리뷰 FAQ',
        faqs: [
          {
            q: '2026년에 가장 정확한 AI 코드 리뷰 도구는 무엇입니까?',
            a: '모든 테스트에서 가장 정확한 도구는 없습니다. Greptile이 2025년 7월에 다섯 개의 오픈소스 저장소에서 가져온 50개 버그로 실행한 벤치마크에서 Greptile은 82%, Cursor Bugbot은 58%, GitHub Copilot은 52%, CodeRabbit은 44%를 잡아냈습니다(기본 설정, 호스팅 플랜). Greptile이 테스트 대상 도구 중 하나를 판매하고 독립적인 결과는 다를 수 있으므로, 이 수치는 출발점으로 사용하고 자신의 pull request로 2주간 시험해 보십시오. 보안 스캔의 경우 Snyk Code는 별도 범주로, pull request 리뷰어를 보완하는 스캐너입니다.',
          },
          {
            q: 'CodeRabbit vs Greptile: 어느 쪽을 선택해야 하며 CodeRabbit은 쓸 만한 가치가 있습니까?',
            a: '심어 둔 버그 검출률이 가장 중요하면 Greptile을 선택하십시오. Greptile의 2025년 7월 자체 테스트에서 82%, CodeRabbit은 44%였으며 Pro는 좌석 요금 없이 크레딧당 $1을 선불합니다. 공개 저장소 무료 리뷰, 리뷰당 고정 가격(Essentials $1, Advanced $3), Advanced의 PR Security Review가 필요하면 CodeRabbit을 선택하십시오. 둘 다 14일 체험이 있고 자체 호스팅은 Enterprise에만 있습니다. CodeRabbit이 값어치를 하는지는 PR 수와 크기에 달려 있으므로 과거 기록으로 청구액을 추산하십시오.',
          },
          {
            q: 'CodeRabbit과 Greptile은 무료입니까?',
            a: '일부는 무료입니다. CodeRabbit은 공개 저장소를 무료로 리뷰하며 Free 요금제는 비공개 저장소에 PR 요약과 IDE·CLI 리뷰를 제공합니다. 비공개 PR의 전체 리뷰는 건당 $1(Essentials) 또는 $3(Advanced)이며 14일 체험이 있습니다. Greptile Starter는 활성 개발자 1명에게 월 50크레딧과 함께 무료이고, Pro 크레딧은 개당 $1이며 자격을 갖춘 비상업 오픈소스 프로젝트는 무료 이용을 신청할 수 있습니다.',
          },
          {
            q: 'Greptile은 Bitbucket을 지원합니까?',
            a: '지원합니다. Greptile 공식 자료에 따르면 GitHub, GitLab, Bitbucket, Cursor Origin에서 작동하며, 요금 페이지는 자체 호스팅 Enterprise 배포 대상으로 Bitbucket Data Center를 명시합니다. CodeRabbit, Qodo, Cursor Bugbot도 Bitbucket 지원을 안내합니다.',
          },
          {
            q: 'Greptile의 가장 좋은 대안은 무엇입니까?',
            a: '가장 가까운 대안은 CodeRabbit, Qodo, Cursor Bugbot, GitHub Copilot 코드 리뷰, Graphite Agent입니다(Cursor는 2025년 12월 19일 Graphite 인수를 발표했습니다). Greptile의 2025년 7월 테스트에서 Bugbot은 58%, Copilot은 52%, CodeRabbit은 44%였고 Qodo는 시험하지 않았습니다. Git 플랫폼, 과금 방식(리뷰 단위, 크레딧, 사용량), 배포 방식(자체 호스팅은 CodeRabbit, Greptile, Qodo 모두 Enterprise 기능)으로 고르십시오.',
          },
          {
            q: '자체 호스팅이나 온프레미스 배포를 지원하는 AI 코드 리뷰 도구는 무엇이며, 자체 LLM 키를 사용할 수 있습니까?',
            a: 'CodeRabbit(Enterprise 플랜. 문서에 따르면 500석 이상 고객에게 제공되며 GitHub Enterprise Server, GitLab 자체 관리형, Azure DevOps, Bitbucket Data Center를 지원), Greptile(Enterprise), Qodo(Enterprise: 단일 테넌트 SaaS, 온프레미스, 에어갭)가 자체 호스팅을 문서화하고 있습니다. 자체 호스팅 CodeRabbit도 프롬프트와 소스 코드를 사용자가 설정한 LLM 제공업체로 보내며, 문서에는 자체 LLM 제공업체 또는 계정을 연결할 수 있다고 되어 있습니다. CodeRabbit의 CLI는 pull request 전에 로컬 변경 사항을 리뷰하지만 CodeRabbit 백엔드에 인증합니다. 코드가 인프라 밖으로 나가서는 안 되는 경우 오픈 웨이트 모델을 로컬에서 실행하십시오.',
          },
          {
            q: 'Snyk는 AI 코드 리뷰 도구입니까?',
            a: 'Snyk Code는 IDE, 풀 리퀘스트, CI에서 코드를 검사하는 AI 지원 보안 스캐너입니다. Snyk 요금제 페이지에는 실시간 검사와 소스 코드 관리 도구 연동은 있지만 PR의 AI 요약이나 일반 코드 리뷰는 없습니다. Free는 월 100회 Snyk Code 테스트, Team은 개발자 10명까지 월 $25부터, Enterprise는 크레딧 방식입니다. CodeRabbit이나 Greptile 같은 PR 리뷰어와 함께 사용하십시오. SonarQube 역시 LLM 리뷰어가 아니라 주로 규칙 기반 정적 분석 도구입니다.',
          },
          {
            q: 'AI 코드 리뷰는 리뷰 시간을 얼마나 줄여줍니까?',
            a: '모든 팀에 적용할 수 있는 독립적인 수치는 찾지 못했습니다. 업체 페이지는 개별 고객 사례를 인용합니다. 예를 들어 Rippling의 엔지니어링 책임자는 Cursor Bugbot이 코드 리뷰 시간의 40%를 돌려준다고 말합니다. Khaleefulla 등의 논문(IJERT)에서 저자들은 AI 분류 시스템으로 평균 분류 시간이 65% 줄었다고 보고합니다. 체험 전후로 자체 리뷰 시간과 AI 코멘트 반영 비율을 측정하십시오.',
          },
          {
            q: 'AI 코드 리뷰는 전통적인 정적 분석(SAST)과 어떻게 비교됩니까?',
            a: '규칙 기반 SAST는 고정된 취약점 시그니처를 적용하므로 결과가 재현되지만 코드 경로 사이의 상호작용을 놓칠 수 있습니다. AI 도구는 문맥 추론을 더하지만 실행마다 출력이 달라질 수 있습니다. sanj.dev는 AI 생성 코드에 대해 Snyk Code, Semgrep Enterprise, CodeQL을 84–92/100으로 평가했습니다(PromptQuorum이 측정한 것은 아닙니다). 두 방식은 서로 보완합니다.',
          },
          {
            q: 'AI 코드 리뷰는 유럽 팀에게 GDPR을 준수합니까?',
            a: '자동으로는 아닙니다. 개인 데이터 처리와 관련된 소스 코드를 외부 AI API로 보내는 것은 GDPR 제35조에 따른 데이터 보호 영향 평가(DPIA)가 필요할 수 있으므로 데이터 보호 책임자에게 문의하십시오. GDPR과 EU AI법이 동시에 적용될 수 있습니다. 엄격한 요건이 있는 경우 자체 호스팅(CodeRabbit Enterprise는 500석 이상 고객에게 제공되며, 여전히 코드를 사용자가 설정한 LLM 제공업체로 보냄)을 사용하거나, Ollama로 오픈 웨이트 모델을 로컬에서 실행하여 코드가 인프라 밖으로 나가지 않도록 하십시오.',
          },
          {
            q: 'Chain-of-Thought 프롬프팅이 AI 코드 리뷰 품질을 향상시킵니까?',
            a: '예 — 여러 조건부 분기가 있는 복잡한 로직의 경우 Chain-of-Thought(CoT) 프롬프팅은 모델에게 발견 사항을 생성하기 전에 각 실행 경로를 통해 데이터 흐름을 추적하도록 요청합니다. 이는 패턴 매칭이 놓치는 로직 버그를 드러냅니다. 모델이 코드를 일반적인 오류 템플릿과 대조하는 대신, null 값이나 예상치 못한 입력 타입이 함수를 통해 취할 수 있는 모든 경로를 명시적으로 모델링해야 하기 때문입니다. CoT는 보안에 민감한 함수와 복잡한 상태 관리에서 가장 가치가 크며, 지연 시간을 늘리고 단순한 유틸리티 함수에는 불필요합니다.',
          },
          {
            q: 'AI 코드 리뷰 코멘트 중 실제로 유용한 비중은 얼마입니까?',
            a: '검증된 공개 수치는 확인하지 못했으며, 그 비중은 도구, 프롬프트, 코드베이스에 따라 달라지므로 직접 측정하십시오. 한 달 동안 개발자가 실행에 옮기는 AI 코멘트의 비율을 세어 보십시오. 대부분의 코멘트가 무시된다면 범위를 좁히고 — 스타일 코멘트를 명시적으로 제외하고 로직, 보안, 성능 발견 사항만 요청하십시오 — 다시 측정하십시오.',
          },
          {
            q: '코드 리뷰에 가장 좋은 AI 모델은 무엇입니까?',
            a: '단 하나의 최고 모델은 없습니다. 같은 고위험 변경을 서로 다른 벤더의 모델 두세 개에 실행하고, 둘 이상이 지적한 문제를 신뢰도가 높은 것으로 취급하십시오. 모델은 컨텍스트 윈도우(클라우드 프론티어 모델은 약 1M 토큰, 대략 75,000–100,000줄의 코드를 제공하고 Llama 4 Scout는 로컬에서 10M 토큰을 지원), 범위 지시를 따르는 정도, 리뷰당 비용에서 차이가 있습니다. 표준으로 정하기 전에 알려진 버그가 있는 자신의 과거 pull request로 후보를 테스트하십시오.',
          },
          {
            q: 'AI 코드 리뷰에서 오탐을 줄이려면 어떻게 해야 합니까?',
            a: '세 가지 기법이 있습니다. (1) 프롬프트 범위를 명시적으로 한정합니다 — "로직 버그, 보안 취약점, 성능 저하만 리뷰하고 스타일이나 이름에 대해서는 코멘트하지 마십시오". (2) 잡음 지시를 추가합니다 — "어떤 범주에서 아무것도 발견하지 못했다면 발견 없음이라고 쓰고 채우기용 코멘트를 추가하지 마십시오". (3) 복잡한 함수에는 Chain-of-Thought를 사용합니다 — 발견 사항을 내기 전에 모델에게 실행 경로를 추적하도록 요청합니다. 개발자가 실행에 옮기는 코멘트의 비율을 추적하고 40% 아래로 떨어지면 범위를 좁히십시오.',
          },
          {
            q: 'AI 코드 리뷰를 CI/CD 파이프라인에 어떻게 통합해야 합니까?',
            a: '대부분의 도구는 모든 pull request를 자동으로 리뷰하는 GitHub 또는 GitLab 앱이나 봇으로 설치됩니다. 플랫폼 지원은 다르므로 위의 비교 표를 확인하십시오. AI 리뷰를 다른 검사(린팅, 단위 테스트)와 병렬로 실행하고, 치명적인 보안 발견 사항에 대해서만 머지를 차단하며, 나머지 발견 사항은 개발자의 재량에 맡기는 참고용 코멘트로 남겨 두십시오.',
          },
          {
            q: 'AI 코드 리뷰가 전용 SAST 도구보다 보안 취약점을 더 잘 탐지할 수 있습니까?',
            a: 'sanj.dev 같은 제3자 비교는 보안 도구 Snyk Code, Semgrep Enterprise, CodeQL을 AI 생성 코드에서 84–92/100으로 평가했습니다(PromptQuorum이 측정한 것은 아닙니다). 규칙 기반 정적 분석은 빠른 병합 관문으로 여전히 유용합니다. AI 리뷰어는 문맥을 더하지만 출력이 실행마다 달라질 수 있습니다. 속도는 가벼운 SAST와 린트로 확보하고, 인증·결제·인프라처럼 위험한 변경에는 AI 리뷰를 추가하십시오.',
          },
          {
            q: '코드를 완전히 비공개로 유지하면서 AI 코드 리뷰를 로컬에서 실행할 수 있습니까?',
            a: '가능합니다. Devstral Small 2(24B, Mistral AI, Ollama에서 15 GB 다운로드)와 Llama 4 Scout(67 GB 다운로드, 컨텍스트 10M)는 Ollama로 자체 하드웨어에서 실행할 수 있습니다. 추론이 로컬에서 이루어지므로 코드가 클라우드 리뷰어로 전송되지 않으며, DPIA에서 다뤄야 했을 제3자 처리 단계를 없앨 수 있습니다. 다만 모델의 다운로드와 업데이트 동작은 보안팀과 확인하십시오. 작은 로컬 모델은 큰 클라우드 모델이 찾는 문제를 놓칠 수 있으므로 과거 PR로 시험하십시오.',
          },
          {
            q: '소규모 팀(개발자 10명 미만)에게 가장 좋은 AI 코드 리뷰 도구는 무엇입니까?',
            a: '팀이 이미 코드 리뷰가 포함된 Copilot 요금제를 쓰고 있다면 GitHub Copilot 코드 리뷰는 도입이 쉬운 선택이며 AI 크레딧으로 과금됩니다. CodeRabbit은 공개 저장소를 무료로 리뷰하고, Greptile Starter는 활성 개발자 1명에게 무료이며, Snyk Code Free는 월 100회 테스트를 제공하고, Qodo는 14일 체험만 있습니다. Promptfoo(무료 오픈소스)는 CI/CD에서 코드 리뷰 검증을 자동화합니다. 리뷰 단위 과금에서는 예산을 정하기 전에 PR 수를 확인하십시오.',
          },
            {
              q: 'CodeRabbit과 Snyk 중 무엇이 필요합니까?',
              a: '두 도구는 해결하는 문제가 다릅니다. CodeRabbit은 로직과 설계를, Advanced에서는 보안 지적까지 남기는 PR 리뷰어이고, Snyk Code는 의존성·컨테이너·IaC 검사와 함께 쓰는 보안 스캐너입니다. 하나만 고른다면 취약점 검사 범위가 중요하면 Snyk, PR마다 빠른 피드백에는 CodeRabbit입니다. 둘을 함께 쓰는 팀도 많습니다.',
            },
            {
              q: 'Greptile 보안 리뷰는 PR에 결과를 게시합니까? 비용은 얼마입니까?',
              a: '게시합니다. Greptile에 따르면 보안 리뷰는 모든 PR에서 Opengrep 규칙 검사, 의존성 CVE 확인, AI 에이전트를 결합하며 모든 사용자에게 활성화되어 있습니다. 요금 페이지에 별도 보안 가격은 없으며 리뷰는 개당 $1인 크레딧을 사용합니다. CodeRabbit은 PR Security Review를 Advanced(리뷰당 $3)에 포함합니다.',
            },
            {
              q: 'SonarQube와 Greptile 중 비공개 저장소에는 무엇이 맞습니까?',
              a: 'SonarQube는 고정된 품질·보안 규칙을 적용하고 Quality Gate로 병합을 막을 수 있으며, Greptile은 저장소를 문맥으로 삼아 리뷰 코멘트를 작성합니다. 비공개 코드라면 분석이 어디에서 실행되는지 확인하십시오. Greptile의 자체 호스팅은 Enterprise에만 있습니다. 규칙 엔진을 병합 관문으로, AI 리뷰어를 두 번째 검토자로 쓰는 팀이 많습니다.',
            },
            {
              q: 'Greptile은 쓸 만합니까? 코멘트 노이즈는 어느 정도입니까?',
              a: 'PromptQuorum은 Greptile을 테스트하지 않았습니다. 공개된 82% 검출률은 심어 둔 버그를 찾았는지만 세고 오탐과 스타일 코멘트는 무시하므로 노이즈에 대해서는 알려 주지 않습니다. Pro 14일 체험으로 최근 PR을 돌려 반영된 코멘트 비율과 리뷰당 사용 크레딧을 기록하십시오.',
            },
            {
              q: 'AI 코드 리뷰에 좋은 프롬프트는 무엇입니까?',
              a: '역할, 범위, 맥락, 출력 형식, 노이즈 규칙을 지정합니다. 예: "당신은 시니어 TypeScript 엔지니어입니다. 스타일이 아니라 로직 오류, 누락된 예외 상황, 보안 취약점만 검토하십시오. 문제마다 심각도, 해당 줄, 위험, 수정안을 제시하고, 해당 항목이 없으면 발견 없음이라고 쓰십시오."',
            },
        ],
      },

      sources: {
        id: 'sources',
        title: '참고 자료 및 추가 읽을거리',
        items: [
          '[Greptile, 2025. "AI code review bug catch benchmark"](https://www.greptile.com/benchmarks) — 다섯 개의 오픈소스 저장소에서 가져온 심어 둔 버그 50개로 도구 5종을 평가한 벤더 자체 실행 평가(2025년 7월); 82% / 58% / 52% / 44% 탐지율의 출처',
          '[CodeRabbit 요금](https://www.coderabbit.ai/pricing), [요금제 한도](https://docs.coderabbit.ai/management/plans) — 리뷰당 가격, Free 요금제, 오픈소스 지원',
          '[CodeRabbit 자체 호스팅 문서](https://docs.coderabbit.ai/self-hosted/github) — Enterprise 자체 호스팅, 지원 플랫폼, 500석 이상 제공 조건, 자체 LLM 제공업체 옵션',
          '[CodeRabbit CLI 문서](https://docs.coderabbit.ai/cli) — 커밋하지 않은 변경 사항의 로컬 리뷰',
          '[OpenQodex README](https://github.com/openqodex/openqodex) 및 [개인정보 페이지](https://github.com/openqodex/openqodex/blob/main/docs/privacy.md) — 푸시 전 무료 오픈소스 리뷰, 리뷰어의 데이터 흐름, 텔레메트리',
          '[Greptile 요금](https://www.greptile.com/pricing) — Starter, Pro 크레딧, 리뷰 등급, Enterprise 자체 호스팅',
          '[Qodo 가격](https://www.qodo.ai/pricing/) — Pro Team 및 Enterprise 플랜, 체험판, 온프레미스 옵션',
          '[Snyk 플랜](https://snyk.io/plans/) — Snyk Code Free, Team, Enterprise 한도',
          '[Cursor Bugbot 문서](https://cursor.com/docs/bugbot) — 지원 Git 플랫폼과 과금',
          '[GitHub Docs: Copilot 코드 리뷰](https://docs.github.com/en/copilot/concepts/agents/code-review) — 코드 리뷰가 포함된 플랜과 AI 크레딧 과금',
          '[Graphite, 2025. "Effective prompt engineering for AI code reviews"](https://graphite.com/guides/effective-prompt-engineering-ai-code-reviews) — 오탐을 줄이고 신호를 개선하기 위한 범위 한정 프롬프트 기술 가이드',
          '[Sanjay, 2025. "Best AI Code Security Tools 2025: Snyk vs Semgrep vs CodeQL"](https://sanj.dev/post/ai-code-security-tools-comparison) — AI 생성 코드에서 SAST 도구 3종을 비교한 서드파티 벤치마크(92 / 87 / 84 점수의 출처)',
          '[Khaleefulla, Sudeep and Savithri. "Automated Bug Categorization and Task Assignment System Using Artificial Intelligence" (IJERT)](https://www.ijert.org/automated-bug-categorization-and-task-assignment-system-using-artificial-intelligence-a-comprehensive-frame-work-for-enhanced-software-development-workflow-optimization) — 저자들 자신의 결과: 분류 정확도 85% 이상, 우선순위 정밀도 82%, 트리아지 시간 65% 단축',
          '[DigitalApplied, "AI Code Review Automation: Complete Guide"](https://www.digitalapplied.com/blog/ai-code-review-automation-guide-2025) — 리뷰 도구 개요와 업체 공개 수치',
            '[Greptile 보안 리뷰](https://www.greptile.com/security-check) — PR에서 실행되는 검사 종류',
            '[Greptile 보안 관행](https://www.greptile.com/security) — 자체 호스팅, LLM 제공업체, AI 학습 거부',
            '[Martian Code Review Bench](https://withmartian.com/post/code-review-bench-v0) — AI 코드 리뷰어 오픈소스 벤치마크',
            '[Cursor Bugbot](https://cursor.com/bugbot) — 리뷰당 평균 비용',
            '[Grok, "Cursor is now Grok Build"](https://grok.com/news/cursor-is-now-grok-build) — 소유 관계와 제품명',
            '[Graphite 요금](https://graphite.com/pricing) — 요금제와 AI 리뷰',
            '[Ollama: devstral-small-2](https://ollama.com/library/devstral-small-2), [llama4](https://ollama.com/library/llama4) — 다운로드 크기와 컨텍스트 창',
          '**참고:** 탐지율은 벤더가 보고한 수치이며 PromptQuorum이 측정한 것이 아닙니다. 가격은 위 벤더 페이지의 정가입니다. AI 코드 리뷰는 빠르게 변하는 시장이므로 구매 전에 벤더 웹사이트에서 최신 가격과 플랫폼 지원을 확인하십시오.',
        ],
      },

    },
  },
};
