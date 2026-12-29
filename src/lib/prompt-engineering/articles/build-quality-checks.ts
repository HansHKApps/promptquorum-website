// Auto-generated from src/lib/prompt-engineering/content.ts
// Slug: build-quality-checks
// Generated: 2026-04-26T09:45:32.245Z

import type { Language } from "@/lib/blog/blogContent";

import type { PEArticle } from "@/lib/prompt-engineering/types";
import { keyToSlug } from "@/lib/prompt-engineering/slugs";
import { buildOgImageObject } from "@/lib/imageObjectSchema";

const OG_SLUG = keyToSlug('build-quality-checks');

export const article: Partial<Record<Language, PEArticle>> = {
    en: {
      freshness_tier: 'semi_annual',
      next_refresh_due: '2027-06-13',
      theme: 'Fundamentals',
      designSkin: 'hub',
      heroImage: '/images/build-quality-checks-overview-hero-en.webp',
      title: 'AI Code Quality Checks: Catching Hallucinations in CI/CD',
      seoTitle: 'AI Code Quality Checks: Catch Hallucinations in CI/CD',
      metaDescription: 'Add AI-aware quality gates to your CI/CD pipeline: dependency existence checks, API reality validation, slopsquatting detection, and multi-model cross-review. Step-by-step framework.',
      ogTitle: '3 Ways AI-Generated Code Breaks Your CI/CD — And How to Fix Them',
      ogDescription: 'AI-generated code can look fine yet import packages that don\'t exist or call APIs that were never built. Traditional lint and tests can miss this. Here is how to build gates that catch more of it.',
      twitterTitle: 'Will Your CI/CD Catch AI Hallucinations? What to Add',
      twitterDescription: 'AI code can hallucinate packages, APIs, and logic, and your CI/CD may not catch it. Add these gates. Framework + checklist inside.',
      intro: '**AI-generated code can fail in ways that traditional quality gates miss: Veracode\'s 2025 test of over 100 models found security flaws in 45% of generated code samples, and a USENIX Security 2025 study found that 19.7% of the packages recommended by the models it tested did not exist.** To keep these hallucinations out of production, build quality checks must evolve from generic "tests + coverage" gates into AI-aware pipelines that detect unreal APIs, fake dependencies, and confident-but-wrong logic before merge.',
      publishDate: '2026-03-24',
      dateModified: '2026-12-13',
      readTime: '12 min read',
      educationalLevel: 'Intermediate',
      audience: 'Development team leads and DevOps engineers integrating AI coding assistants into production CI/CD pipelines',
      primaryTerm: 'AI Code Quality Checks',
      aboutTopics: ['CI/CD Security', 'AI Code Hallucinations', 'Dependency Validation'],
      toc: [
        { label: 'Key Takeaways', anchor: '#key-takeaways' },
        { label: 'What Changes When AI Writes Your Code?', anchor: '#what-changes' },
        { label: 'Which Hallucination Types Must Your Gates Catch?', anchor: '#hallucination-types' },
        { label: 'What Does an AI-Aware CI/CD Architecture Look Like?', anchor: '#architecture' },
        { label: 'Which Concrete Checks Should You Add?', anchor: '#concrete-checks' },
        { label: 'How Do You Stop Hallucinated Packages From Being Installed?', anchor: '#dependency-hardening' },
        { label: 'How Do You Handle Hallucinations in the Pipeline?', anchor: '#hallucination-handling' },
        { label: 'How Do You Make AI Quality Checks Developer-Friendly?', anchor: '#developer-friendly' },
        { label: 'How Do You Know the Quality Gate Actually Works?', anchor: '#gate-effectiveness' },
        { label: 'Example: Extending a Classic Gate for AI Code', anchor: '#example' },
        { label: 'Step-by-Step: How Do You Set Up AI-Aware Quality Checks?', anchor: '#how-to-start' },
        { label: 'Common Mistakes to Avoid', anchor: '#common-mistakes' },
        { label: 'Regional Considerations', anchor: '#regional-context' },
        { label: 'FAQ', anchor: '#faq' },
        { label: 'Related Reading', anchor: '#related-reading' },
        { label: 'Sources', anchor: '#sources' },
      ],
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'AI Code Quality Checks: Catching Hallucinations in CI/CD',
        description: 'Design CI/CD quality gates for AI-generated code. Includes hallucination detection, dependency validation, security gates, and developer-friendly practices.',
        datePublished: '2026-03-24',
        dateModified: '2026-12-13',
        author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com', logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' } },
        image: buildOgImageObject(OG_SLUG, 'en'),
        keywords: ['quality gates', 'CI/CD', 'AI hallucinations', 'code review', 'security scanning', 'dependency validation', 'build checks'],
        proficiencyLevel: 'Intermediate',
        audience: { '@type': 'Audience', audienceType: 'Development team leads and DevOps engineers integrating AI coding assistants' },
        about: [
          { '@type': 'Thing', name: 'AI Code Quality' },
          { '@type': 'Thing', name: 'CI/CD Pipelines' },
          { '@type': 'Thing', name: 'Hallucination Detection' },
        ],
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
        mentions: [
          { '@type': 'SoftwareApplication', name: 'SAST' },
          { '@type': 'SoftwareApplication', name: 'DAST' },
          { '@type': 'SoftwareApplication', name: 'Snyk' },
          { '@type': 'SoftwareApplication', name: 'Bandit' },
        ],
      },
      howToSchema: {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: 'How to Build AI-Aware Quality Checks',
        inLanguage: 'en',
        step: [
          {
            '@type': 'HowToStep',
            name: 'Add a dependency validation step',
            text: 'Check that all imported packages actually exist in your package manager. Verify every import or require statement resolves to a real package in npm, pip, PyPI, or your internal registry.',
          },
          {
            '@type': 'HowToStep',
            name: 'Scan for hallucination patterns',
            text: 'Run a linter or custom script that checks every API call against the actual SDK or service documentation. Flag calls to methods or endpoints that do not exist in your codebase or SDK versions.',
          },
          {
            '@type': 'HowToStep',
            name: 'Add a security-focused gate',
            text: 'Run SAST tools like Bandit (Python), ESLint-Security (JavaScript), or Snyk on changed files. Scan for SQL injection patterns, overly broad CORS rules, hardcoded credentials, and insecure deserialization.',
          },
          {
            '@type': 'HowToStep',
            name: 'Use multi-model validation for critical paths',
            text: 'For code touching authentication, payments, or infrastructure, run the code through multiple AI models asking whether it matches the intended logic and whether there are security risks.',
          },
          {
            '@type': 'HowToStep',
            name: 'Require human code review focused on logic',
            text: 'Automated gates catch obvious hallucinations. Code reviewers should verify: Does this do what was intended? Are edge cases handled? Is the approach appropriate for the use case?',
          },
        ],
      },
      sections: {

        tldr: {
          id: 'key-takeaways',
          title: 'Key Takeaways',
          isTldr: true,
          items: [
            'AI-generated code introduces new failure modes — hallucinated APIs, fabricated dependencies, and requirement-breaking logic — that traditional quality gates were not designed to catch.',
            'Treat hallucinations as a structural risk: assume they will happen wherever AI is allowed to write or refactor code, and design tests and policies to detect them.',
            'An AI-aware gate architecture layers pre-commit checks, PR-level policies, deeper CI analysis, security and dependency gates, and runtime feedback.',
            'Concrete AI-specific checks include dependency existence checks, API reality checks, higher coverage thresholds on new code, and stricter security gates on AI-touched files.',
            'Developer-friendly gates explain failures clearly, differentiate warnings from hard blocks, support documented overrides, and are tuned to minimise noisy false positives.',
          ],
        },

        definition: {
          id: 'what-changes',
          title: 'What Changes When AI Writes Your Code?',
          content: [
            '**When AI writes code, quality gates must defend against a new class of problems: hallucinated APIs, fabricated dependencies, and patterns that look correct but fail at runtime or under attack.** This is structurally different from what lint and unit tests were designed to detect.',
            'These problems show up across languages and models. Typical problems with [AI-generated code](/prompt-engineering/write-better-code-with-ai) include:',
          ],
          items: [
            '**Security vulnerabilities:** generated code can contain exploitable bugs, especially in input validation, authentication, and cryptography. A 2021 academic study of GitHub Copilot found about 40% of 1,689 generated programs vulnerable in security-relevant scenarios.',
            '**Fabricated packages:** language models sometimes recommend libraries or package names that do not exist in the ecosystem, opening the door for "typosquatting/slopsquatting" attacks if attackers later register those names.',
            '**Hallucinated APIs and functions:** models can invent methods, parameters, or configuration flags that look plausible but are absent from your actual SDKs or internal services.',
            '**Requirement-conflicting logic:** code that compiles and passes superficial tests but does the wrong thing compared to the original requirements (for example, mixing up `amountDue` and `amountPaid`).',
            '**Unsafe defaults:** use of insecure patterns such as broad CORS rules, permissive JWT validation, weak password policies, or debug logging of sensitive data.',
          ],
          callouts: [
            { type: 'key-point', label: 'Quick Facts', text: '≥80% coverage threshold recommended for AI-generated lines. 5-stage gate architecture: pre-commit → PR review → CI → security → runtime monitoring. Zero new high/critical findings required on changed files.' },
            { type: 'warning', label: 'Slopsquatting Risk', text: 'When an AI model invents a package name, attackers can register that name with malicious code. Once your team runs npm install or pip install on it, the package can execute arbitrary code in your build environment. See also: [Prompt Injection and Security](/prompt-engineering/prompt-injection-and-security).' },
          ],
        },

        definitionConclusion: {
          content: [
            'Traditional checks (lint, unit tests, coverage thresholds) catch some of this, but they were not designed for confidently hallucinated behaviour.',
          ],
        },

        hallucinations: {
          id: 'hallucination-types',
          title: 'Which Hallucination Types Must Your Gates Catch?',
          content: [
            '**Code hallucinations are not only syntax errors; they include logical, structural, and dependency-level fabrications that often pass superficial checks.** Designing effective gates requires understanding each category. For techniques to reduce them at the prompt level, see [AI Hallucinations: How to Stop Them](/prompt-engineering/ai-hallucinations-why-ai-makes-things-up).',
            'Common categories to design around:',
          ],
          items: [
            '**Logic hallucinations:** wrong algorithms, missing edge-case handling, "happy-path only" code that breaks on real data.',
            '**Mapping/type errors:** incorrect assumptions about types or mappings between domain objects, leading to subtle data corruption.',
            '**Naming confusion:** variable or function names swapped or misused in ways that still compile but violate domain rules.',
            '**Resource hallucinations:** unbounded memory or CPU usage (for example, loading entire tables into memory), ignoring performance constraints.',
            '**API / library hallucinations:** calls to methods, endpoints, or configuration options that are not present in your versions of libraries or services.',
            '**Security hallucinations:** code that looks structured and "secure-ish" but quietly omits essential checks such as authorization, sanitisation, or rate limiting.',
          ],
          snippets: [
            { type: 'in-one-sentence', text: 'A code hallucination is any AI-generated output — a package name, API method, config flag, or algorithm — that does not correspond to anything that actually exists or works in your environment.' },
            { type: 'in-plain-terms', text: 'Think of it like an AI confidently giving you directions to a street that doesn\'t exist. The directions look plausible, but following them leads nowhere — or somewhere dangerous.' },
          ],
          callouts: [
            { type: 'key-point', label: 'Structural vs Syntax', text: 'In Python or JavaScript, a call to a method that does not exist can pass lint and fail only at runtime. Type checkers and SDK-aware linting catch many such calls, but not a wrong config value or wrong behaviour. That is why you need layers beyond lint and unit tests.' },
          ],
        },

        hallucinationsConclusion: {
          content: [
            'A robust build system should assume these will appear wherever AI is allowed to write or refactor code.',
          ],
        },

        architecture: {
          id: 'architecture',
          title: 'What Does an AI-Aware CI/CD Gate Architecture Look Like?',
          content: [
            '**AI-aware build quality checks should form a multi-stage gate: pre-commit filters, PR-level policy checks, deep analysis in CI, and post-deployment monitoring.** No single stage catches all failure modes.',
            'A practical architecture:',
          ],
          items: [
            '**Pre-commit / local hooks** — Enforce baseline formatting and linting. Optionally forbid direct committing of large AI-generated diffs without a short human-written summary of changes.',
            '**Pull request quality gate** — Add AI-specific checks on top of normal ones: unit tests, coverage thresholds, style, conventional static analysis, plus AI-aware checks (detect unknown or non-existent packages, verify referenced APIs exist, flag new endpoints without tests).',
            '**Deeper CI analysis** — Run extended test suites and property-based tests for code touched by AI. Apply [security scanners (SAST/DAST)](/prompt-engineering/ai-code-review) with a focus on newly modified code paths. Analyse complexity and potential performance hotspots.',
            '**Pattern and drift detection** — Compare new code against established project patterns: architecture, error handling, logging. Flag code that diverges strongly from your usual idioms.',
            '**Security and dependency gates** — Require "no new high or critical vulnerabilities" from your security tooling on changed lines. Block builds if new dependencies are unapproved, unpinned, or from suspicious sources.',
            '**Runtime monitoring and feedback** — Track error rates, latency, and resource usage for endpoints recently modified by AI-assisted changes. Feed incidents back into prompts and quality rules to harden gates over time.',
          ],
          callouts: [
            { type: 'pro-tip', label: 'Start With Dependency Validation', text: 'Add dependency existence checks first: they are cheap and give a clear yes or no. A package that exists is not automatically safe, so add age, maintainer, and allow-list checks next.' },
          ],
        },

        architectureConclusion: {
          content: [
            'This layered approach treats AI-generated code as a first-class risk category rather than just "more code".',
          ],
        },

        concreteChecks: {
          id: 'concrete-checks',
          title: 'Which Concrete Checks Should You Add for AI-Generated Code?',
          content: [
            '**To make quality gates AI-aware, add explicit checks for hallucinations, dependency fabrication, and unsafe defaults on top of your existing test and coverage rules.** These integrate into any CI/CD system as policy-as-code.',
            'Examples of enforceable policies:',
          ],
          items: [
            '**Tests and coverage** — Minimum coverage for new or changed lines (for example, ≥80%). Mandatory tests for all new public endpoints, background jobs, or exported functions.',
            '**Security gates** — No new high/critical findings from SAST or dependency scanners on changed code. Require manual review for AI-generated code that touches authentication, payments, admin features, or personal data. Tooling guidance: [AI Code Review: Tools and Verification](/prompt-engineering/ai-code-review).',
            '**Dependency sanity checks** — New packages must exist in the target registry and meet minimum maturity signals (downloads, stars, last publish date) unless explicitly whitelisted. Known typosquats fail the build immediately.',
            '**API reality checks** — Static analysis to ensure all invoked methods and endpoints exist in your codebase or documented SDK. Optional: restrict usage to an allowlist of approved APIs in sensitive areas.',
            '**Pattern and performance checks** — Enforce standard error-handling and logging wrappers. Flag newly added functions with unusually high complexity or obvious O(n²)/O(n³) patterns on large data paths.',
          ],
          callouts: [
            { type: 'best-practice', label: 'Coverage Threshold', text: 'Apply a stricter coverage threshold to AI-generated lines than to legacy code. Legacy code at 60% coverage may be acceptable; newly AI-generated code should reach ≥80% before merge.' },
          ],
        },

        concreteChecksConclusion: {
          content: [
            'Many of these can be implemented as "policy as code" in your CI system, custom linters, or specialised plugins.',
          ],
        },
        dependencyHardening: {
          id: 'dependency-hardening',
          title: 'How Do You Stop Hallucinated Packages From Being Installed?',
          content: [
            '**Checking that a package exists is not enough, because an attacker can register a hallucinated name before you install it.** A USENIX Security 2025 study of 576,000 Python and JavaScript code samples found that 19.7% of recommended packages did not exist (at least 5.2% on average for commercial models and 21.7% for open-source models), and 43% of the hallucinated names it re-tested came back in all 10 repeat runs.',
          ],
          items: [
            '**Check more than existence:** review publish date, download history, maintainers, and the linked repository before approving a new package.',
            '**Install from a lockfile:** use `npm ci`, or `pip install --require-hashes`, so CI installs only what was reviewed.',
            '**Restrict sources:** use an allow-list or a private registry proxy for dependencies.',
            '**Limit install scripts:** where your project allows it, install with `npm ci --ignore-scripts`.',
            '**Try new packages in isolation:** test them in an environment without production credentials.',
          ],
        },


        hallucinationHandling: {
          id: 'hallucination-handling',
          title: 'How Do You Handle Hallucinations Explicitly in the Pipeline?',
          content: [
            '**Hallucinations are a structural defect class, not temporary bugs; your build system should assume they happen and focus on detection and containment.** This mindset determines which tools and tests you prioritise.',
            'Practical strategies:',
          ],
          items: [
            '**Execution-based verification** — Don\'t rely on compilation alone. Run targeted tests that stress AI-generated code with edge cases, invalid inputs, and randomised data. Property-based tests are particularly effective at flushing out logic and mapping errors.',
            '**Grounding with real context** — When using AI to propose changes, supply real schemas, API specs, and configuration files as context. This reduces the chance of invented functions and parameters and makes it easier to detect when generated code deviates from reality.',
            '**Hybrid static + AI analysis** — Combine conventional static analysis with AI-based review. Static tools are good at data-flow and taint analysis; AI reviewers are good at reading intent and spotting higher-level requirement mismatches.',
            '**Multi-model cross-checking** — For important changes, have one model generate code and a different model review it. Areas where reviewers disagree or express low confidence can be flagged for human attention.',
            '**Hallucination blacklists and rules** — As you discover recurring hallucinated patterns — fake package names, made-up flags, invented endpoints — encode them as explicit rules. Future appearances then cause an automatic build failure or a strong warning.',
          ],
          callouts: [
            { type: 'warning', label: 'Compilation ≠ Correctness', text: 'An AI-generated function can compile cleanly, pass all existing tests, and still silently misimplement a requirement. Always test new code paths with at least one test that would fail if the logic were inverted or subtly wrong.' },
          ],
        },

        hallucinationHandlingConclusion: {
          content: [
            'By treating hallucinations as an expected class of defect, you can design tests and gates that catch more of them.',
          ],
        },

        developerFriendly: {
          id: 'developer-friendly',
          title: 'How Do You Make AI Quality Checks Developer-Friendly?',
          content: [
            '**Quality gates only work if developers trust them; AI-aware checks should be transparent, explain failures clearly, and avoid noisy false positives.** High false-positive rates lead teams to disable or bypass gates entirely.',
            'Guidelines:',
          ],
          items: [
            '**Explain the "why" for each failure** — Error messages should show exactly which line or package violated which rule, and ideally link to documentation on how to fix or override it.',
            '**Differentiate hard blocks from warnings** — For new rules, start in "warning" mode to gather data and reduce frustration; promote to "blocking" only once signal-to-noise is acceptable.',
            '**Allow documented overrides** — Some AI-generated changes will be consciously risky or unusual. Provide a documented override mechanism (for example, a labelled comment plus a ticket link) so teams can proceed when appropriate while leaving an audit trail.',
            '**Measure false positives and iterate** — Track how often a gate blocks valid changes or forces unnecessary work. Adjust thresholds, refine rules, or narrow scope where needed.',
            '**Expose AI-specific dashboards** — Show how many issues were caught related to AI-generated code, how many vulnerabilities were avoided, and how often hallucinated dependencies were blocked. This builds confidence that the extra gates are worth the friction.',
          ],
          callouts: [
            { type: 'pro-tip', label: 'Warning-First Rollout', text: 'Always introduce a new gate in warning mode for at least one sprint before making it blocking. This lets you measure signal-to-noise and build developer trust before it starts breaking builds.' },
          ],
        },

        developerFriendlyConclusion: {
          content: [
            'A good AI-aware pipeline feels like a safety net, not an arbitrary obstacle course.',
          ],
        },
        gateEffectiveness: {
          id: 'gate-effectiveness',
          title: 'How Do You Know the Quality Gate Actually Works?',
          content: [
            '**A gate works when a failing check really stops the merge and developers still trust its findings.** Verify both, and repeat the check after pipeline changes.',
          ],
          items: [
            '**Make failure binding:** require the checks in branch protection; a dashboard alone stops nothing.',
            '**Break a rule on purpose:** open a test pull request with a fake package name and confirm that it cannot be merged.',
            '**Sample the findings:** label them weekly as true or false, separately for each gate.',
            '**Let deterministic checks block:** keep AI reviewer comments advisory until you have measured them; a reviewing model can repeat the generator\'s mistakes.',
            '**Track escaped defects:** when a bug reaches production, add the test or rule that would have caught it.',
            '**Evaluate LLM features too:** if your product calls a model, run a fixed evaluation set in CI with thresholds you set.',
          ],
        },


        example: {
          id: 'example',
          title: 'Example: Extending a Classic Gate for AI-Generated Code',
          content: [
            '**You can evolve an existing "tests + coverage + lint" gate into an AI-aware gate by layering targeted checks on top.** No full pipeline rebuild required.',
            'Baseline gate:',
          ],
          items: [
            'Run unit tests.',
            'Enforce minimum overall coverage.',
            'Run linters and formatters.',
          ],
        },

        exampleExtension: {
          content: ['AI-aware extension:'],
          items: [
            '**New/changed code coverage:** require a higher coverage threshold for new lines than for legacy code.',
            '**Dependency check:** fail if a new package is unknown, unapproved, or obviously suspicious.',
            '**API reality check:** scan for calls to functions or endpoints that don\'t exist in your codebase or official SDK versions.',
            '**Security scan:** require zero high/critical findings on changed files.',
            '**Manual review label:** if AI contributed more than N lines in a file, require explicit human approval from a senior developer before merge.',
          ],
        },

        exampleConclusion: {
          content: [
            'This approach avoids a complete rebuild of your process while directly targeting AI-specific risks.',
          ],
        },

        howToStart: {
          id: 'how-to-start',
          title: 'Step-by-Step: How Do You Set Up AI-Aware Quality Checks?',
          numberedItems: [
            '**Add a dependency validation step: check that all imported packages actually exist in your package manager.** Before running tests, verify that every package mentioned in `import` or `require` statements exists in npm, pip, PyPI, or your internal registry. AI hallucinations often invent plausible-sounding package names.',
            '**Scan for common hallucination patterns: non-existent APIs, functions with wrong signatures, and fabricated config flags.** Run a linter or custom script checking if every API call matches the actual SDK or service documentation. Flag calls to methods that don\'t exist.',
            '**Add a security-focused gate: SAST plus explicit checks for common AI-generated vulnerabilities.** Use tools like Bandit (Python), ESLint-Security (JavaScript), or Snyk. Also scan for: SQL injection patterns, overly broad CORS rules, hardcoded credentials, insecure deserialization.',
            '**Use multi-model code validation for critical paths (auth, payments, infrastructure).** Before merging, run your code through multiple AI models asking "Does this code match the intended logic? Any security risks?" Flag divergence.',
            '**Require human code review with focus on logic vs. syntax.** Automated gates catch obvious hallucinations. Code reviewers should verify: Does this do what was intended? Are edge cases handled? Is the approach appropriate for the use case?',
          ],
        },

        commonMistakes: {
          id: 'common-mistakes',
          title: 'Common Mistakes to Avoid',
          mistakes: [
            {
              mistake: 'Treating AI-generated code as equivalent to human-written code in quality risk',
              problem: 'Standard lint and unit test thresholds are calibrated for code written and reviewed by humans. AI-generated code can pass all traditional gates while containing hallucinated APIs, fabricated packages, and silently wrong logic.',
              fix: 'Apply a separate risk tier for AI-generated or AI-modified code. Use stricter coverage thresholds (≥80% for new lines), require security scans on all AI-touched files, and add dependency existence checks.',
            },
            {
              mistake: 'Relying on compilation as proof of correctness',
              problem: 'A successful build proves little: AI-generated code can call methods that do not exist (especially in dynamically typed languages), import unvetted packages, or implement logic that violates requirements. Compilation is necessary but not sufficient.',
              fix: 'Add runtime validation: property-based tests, edge-case tests, and integration tests that would fail if the logic were subtly wrong. SDK-aware linting that verifies method signatures is more effective than type checking alone.',
            },
            {
              mistake: 'Not checking whether suggested packages actually exist in the registry',
              problem: 'Language models frequently invent plausible package names when they do not know the correct one. Developers who run npm install or pip install on a hallucinated package name may install a malicious package later registered by an attacker (slopsquatting).',
              fix: 'Run a dependency validation step that calls the npm/PyPI/Maven registry API for every new package import. Fail the build if the package is unresolvable or has no publish history.',
            },
            {
              mistake: 'Starting new gates in blocking mode without data',
              problem: 'A new gate introduced as a hard blocker will encounter false positives, creating friction and eroding developer trust. Teams will seek workarounds or request the gate be removed.',
              fix: 'Run every new gate in warning mode for at least one sprint. Measure signal-to-noise, fix false positives, and only promote to blocking once the gate is demonstrably reliable.',
            },
            {
              mistake: 'Omitting AI-specific dashboards and metrics',
              problem: 'Without visibility into how many hallucination-related issues were caught, teams cannot justify the overhead of AI-aware gates or tune them effectively.',
              fix: 'Instrument your CI to tag issues by category (dependency hallucination, API hallucination, security finding, logic flag). Expose a weekly summary of issues caught per category.',
            },
          ],
        },

        regionalContext: {
          id: 'regional-context',
          title: 'Regional Considerations for AI Code Quality',
          content: [
            '**Which AI-aware checks you must run depends on your region, industry, and data.** The notes below are a general overview, not legal advice.',
          ],
          items: [
            '**EU (GDPR / NIS2):** GDPR Article 25 requires data protection by design and by default; reviewing and testing code that processes personal data helps you show this. NIS2 lists supply chain security among the required risk-management measures for essential and important entities, implemented through national laws (Germany: in force since 6 December 2025).',
            '**United States (SOC 2 / FedRAMP):** SOC 2 audits examine change management controls, so keep a traceable human review for AI-generated changes. FedRAMP has its own vulnerability scanning and inventory requirements; check the baseline that applies to your service.',
            '**Japan (AI Guidelines for Business, METI and MIC, first published 2024):** the guidelines are non-binding and risk-based. Recording how you check AI-generated code fits that approach.',
            '**China (Cybersecurity Law / Data Security Law / PIPL):** these laws govern how systems process data in China, whether a person or a model wrote the code. Get local advice on which security review obligations apply.',
          ],
        },

        faqSection: {
          id: 'faq',
          title: 'Frequently Asked Questions',
          faqs: [
            { q: 'What is an AI-aware build quality check?', a: 'An AI-aware build quality check is a CI/CD gate designed to catch failure modes specific to AI-generated code: hallucinated APIs, fabricated package names, and logic errors that compile but violate requirements. Unlike traditional lint and coverage gates, these checks verify that referenced packages actually exist and that invoked APIs match your actual SDK or service definitions.' },
            { q: 'How is AI-generated code different from human-written code in terms of quality risk?', a: 'AI-generated code introduces structural failure modes that human-written code rarely exhibits: invented package names that do not exist in any registry, method calls absent from your SDK versions, and code that satisfies superficial tests while silently misimplementing requirements. Traditional gates detect syntax errors and coverage gaps but were not designed for confident hallucinations.' },
            { q: 'How do I detect hallucinated package names in my CI/CD pipeline?', a: 'Add a dependency validation step that checks whether every imported package actually exists in your target registry (npm, PyPI, Maven, etc.) before running tests. Implement it as a pre-commit hook or CI job that calls the registry API. Packages that cannot be resolved or have no publish history should fail the build immediately.' },
            { q: 'What security checks should I add for AI-generated code?', a: 'Run SAST tools like Bandit (Python), ESLint-Security (JavaScript), or Snyk on every changed file. Require zero new high or critical findings on AI-modified code paths. Mandate manual security review for AI-generated code that touches authentication, payments, admin features, or personal data.' },
            { q: 'Is a hallucinated API the same as a runtime error?', a: 'A hallucinated API is a method, parameter, or configuration option that a model invents and that does not exist in your SDK or service. In dynamically typed code it can look correct, pass lint, and fail only when that line runs. The runtime error is the symptom; hallucination detection aims to catch the cause earlier in the pipeline.' },
            { q: 'Can I use AI tools to review AI-generated code?', a: 'Yes. Multi-model cross-checking is an effective pattern: one model generates code, a different model reviews it. Areas where the reviewer model expresses uncertainty or disagrees with the generator can be flagged for human attention. This works best on risk-critical paths like authentication, payment processing, or infrastructure configuration.' },
            { q: 'How do I introduce AI-aware quality checks without slowing my team down?', a: 'Start all new rules in warning mode to gather data before blocking merges. Explain failure reasons clearly in error messages with links to documentation. Allow documented overrides so teams can proceed on unusual but valid cases while leaving an audit trail. Track false-positive rates per gate and adjust thresholds where friction exceeds value.' },
            { q: 'What is slopsquatting and why is it dangerous for AI-assisted development?', a: 'Slopsquatting occurs when an AI model invents a plausible-sounding package name that does not actually exist in any registry. If an attacker later registers that name with malicious code, any developer who installs it via npm install or pip install can execute the attacker\'s payload. The risk is highest in AI-assisted development because developers often install suggested packages without individually verifying them against official registries.' },
            { q: 'How do AI code review tools handle false positives and hallucinations?', a: 'Common approaches are giving the reviewer more repository context, confirming findings with tests or static analysis before they block a merge, and collecting developer feedback on wrong comments. Tools differ, so measure on your own pull requests: label a sample of comments as correct or wrong, and keep AI comments advisory until the error rate is acceptable.' },
            { q: 'How do I set up quality gates in CI/CD to block bad AI-generated code before merge?', a: 'Run tests, SAST, and a dependency check on every pull request, mark these jobs as required status checks on the protected branch, and require human approval for authentication, payment, and infrastructure changes. Then prove the gate works: open a test pull request with a deliberately fake package name and confirm that the merge is blocked. If your product calls a language model, also run a fixed evaluation set in CI with thresholds you define.' },
            { q: 'Which data protection rules apply to AI-generated code?', a: 'The rules apply to the personal data your software processes, whoever or whatever wrote the code. Under GDPR Article 25 (data protection by design), build in appropriate safeguards and review and test AI-generated code that touches personal data as you would any other code. Also check what code and data your coding assistant sends to its provider. This is general information, not legal advice.' },
            { q: 'Can a small team without security specialists use these checks?', a: 'Yes, by starting small: add a dependency check and one SAST tool first, make them required on pull requests once false positives are acceptable, and have a second person review changes to authentication, payments, and personal data. Add further gates only when you can maintain them.' },
          ],
        },

        relatedReading: {
          id: 'related-reading',
          title: 'Related Reading',
          items: [
            '[Write Better Code With AI](/prompt-engineering/write-better-code-with-ai) — how to structure prompts for code generation that produces reviewable output',
            '[AI Code Review: Tools and Verification](/prompt-engineering/ai-code-review) — using AI to review code quality and security',
            '[What Is Prompt Engineering?](/prompt-engineering/what-is-prompt-engineering) — foundational principles for reliable AI output',
            '[Prompt Injection and Security](/prompt-engineering/prompt-injection-and-security) — attack patterns that affect AI-assisted development pipelines',
            '[AI Hallucinations: How to Stop Them](/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — techniques to reduce hallucinations in AI-generated outputs',
            '[How to Evaluate Prompt Quality](/prompt-engineering/how-to-evaluate-prompt-quality) — evaluation frameworks applicable to code generation quality',
          ],
        },

        sources: {
          id: 'sources',
          title: 'Sources',
          items: [
            '[OWASP Top 10 for LLM Applications](https://owasp.org/www-project-top-10-for-large-language-model-applications/) — OWASP, 2025. Security risks specific to LLM-generated code and AI-assisted development.',
            '[GitHub CodeQL Documentation](https://codeql.github.com/docs/) — GitHub. Static analysis engine used for security scanning of AI-modified code paths.',
            '[Spracklen et al., "We Have a Package for You!"](https://arxiv.org/abs/2406.10279) — USENIX Security 2025.',
            '[Veracode 2025 GenAI Code Security Report](https://www.veracode.com/blog/genai-code-security-report/) — Veracode, 2025.',
            '[Pearce et al., "Asleep at the Keyboard?"](https://arxiv.org/abs/2108.09293) — 2021.',
            '[Snyk: Slopsquatting Mitigation Strategies](https://snyk.io/articles/slopsquatting-mitigation-strategies/) — Snyk.',
            '[NIST AI Risk Management Framework (AI RMF 1.0)](https://airc.nist.gov/Home) — NIST, 2023. Framework for managing risks from AI systems including code quality and governance.',
          ],
        },

      },
    },

    de: {
      freshness_tier: 'semi_annual',
      next_refresh_due: '2027-06-13',
      theme: 'Fundamentals',
      designSkin: 'hub',
      heroImage: '/images/build-quality-checks-overview-hero-de.webp',
      title: 'KI-Build-Quality-Checks: Halluzinationen und gefälschte Abhängigkeiten erkennen',
      seoTitle: 'KI-Code-Qualitätsprüfung: Halluzinationen in CI/CD erkennen',
      metaDescription: 'KI-Code absichern: Abhängigkeitsprüfung, API-Validierung, Slopsquatting-Erkennung und Multi-Modell-Review in der CI/CD-Pipeline. Schritt für Schritt.',
      ogTitle: '3 Wege, wie KI-generierter Code Ihre CI/CD-Pipeline bricht – und wie Sie es beheben',
      ogDescription: 'KI-generierter Code kann sauber aussehen und trotzdem nicht existierende Pakete oder APIs verwenden. Herkömmliche Tests übersehen das unter Umständen. So bauen Sie Gates, die mehr davon abfangen.',
      twitterTitle: 'Erkennt Ihre CI/CD KI-Halluzinationen? Das sollten Sie ergänzen',
      twitterDescription: 'KI-Code kann Pakete, APIs und Logik halluzinieren, und Ihre CI/CD bemerkt es womöglich nicht. Diese Gates helfen. Framework + Checkliste.',
      intro: '**KI-generierter Code kann auf Arten versagen, die herkömmliche Qualitätsgates übersehen: Veracodes Test von 2025 mit über 100 Modellen fand in 45 % der generierten Codebeispiele Sicherheitslücken, und laut einer Studie auf der USENIX Security 2025 existierten 19,7 % der von den getesteten Modellen empfohlenen Pakete nicht.** Um diese Halluzinationen aus der Produktion fernzuhalten, müssen Build-Quality-Checks von generischen „Tests + Coverage"-Gates zu KI-bewussten Pipelines weiterentwickelt werden, die unwirkliche APIs, gefälschte Abhängigkeiten und zuversichtlich-aber-falschen Code vor dem Merge erkennen.',
      publishDate: '2026-03-24',
      dateModified: '2026-12-13',
      readTime: '12 Min. Lesezeit',
      educationalLevel: 'Intermediate',
      audience: 'Entwicklungsleiter und DevOps-Ingenieure, die KI-Coding-Assistenten in produktive CI/CD-Pipelines integrieren',
      primaryTerm: 'KI-Build-Quality-Checks',
      aboutTopics: ['CI/CD-Sicherheit', 'KI-Code-Halluzinationen', 'Abhängigkeitsvalidierung'],
      toc: [
        { label: 'Wichtigste Erkenntnisse', anchor: '#key-takeaways' },
        { label: 'Was ändert sich, wenn KI Ihren Code schreibt?', anchor: '#what-changes' },
        { label: 'Welche Halluzinationstypen muss Ihre Pipeline erkennen?', anchor: '#hallucination-types' },
        { label: 'Wie sieht eine KI-bewusste CI/CD-Gate-Architektur aus?', anchor: '#architecture' },
        { label: 'Welche konkreten Prüfungen sollten Sie hinzufügen?', anchor: '#concrete-checks' },
        { label: 'Wie verhindern Sie die Installation halluzinierter Pakete?', anchor: '#dependency-hardening' },
        { label: 'Wie behandeln Sie Halluzinationen explizit in der Pipeline?', anchor: '#hallucination-handling' },
        { label: 'Wie gestalten Sie KI-Qualitätsprüfungen entwicklerfreundlich?', anchor: '#developer-friendly' },
        { label: 'Woher wissen Sie, dass das Quality Gate wirklich greift?', anchor: '#gate-effectiveness' },
        { label: 'Beispiel: Erweiterung eines klassischen Gates für KI-Code', anchor: '#example' },
        { label: 'Schritt für Schritt: KI-bewusste Qualitätsprüfungen einrichten', anchor: '#how-to-start' },
        { label: 'Häufige Fehler vermeiden', anchor: '#common-mistakes' },
        { label: 'Regionale Überlegungen', anchor: '#regional-context' },
        { label: 'FAQ', anchor: '#faq' },
        { label: 'Weiterführende Literatur', anchor: '#related-reading' },
        { label: 'Quellen', anchor: '#sources' },
      ],
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'KI-Build-Quality-Checks: Halluzinationen und gefälschte Abhängigkeiten erkennen',
        description: 'CI/CD-Qualitätsgates für KI-generierten Code entwerfen. Mit Halluzinationserkennung, Abhängigkeitsvalidierung, Sicherheitsgates und entwicklerfreundlichen Praktiken.',
        url: 'https://www.promptquorum.com/de/prompt-engineering/build-quality-checks',
        inLanguage: 'de',
        datePublished: '2026-03-24',
        dateModified: '2026-12-13',
        author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com', logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' } },
        image: buildOgImageObject(OG_SLUG, 'de'),
        keywords: ['Qualitätsgates', 'CI/CD', 'KI-Halluzinationen', 'Code-Review', 'Sicherheitsscanning', 'Abhängigkeitsvalidierung', 'Build-Prüfungen'],
        proficiencyLevel: 'Intermediate',
        audience: { '@type': 'Audience', audienceType: 'Entwicklungsleiter und DevOps-Ingenieure, die KI-Coding-Assistenten integrieren' },
        about: [
          { '@type': 'Thing', name: 'KI-Code-Qualität' },
          { '@type': 'Thing', name: 'CI/CD-Pipelines' },
          { '@type': 'Thing', name: 'Halluzinationserkennung' },
        ],
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
        mentions: [
          { '@type': 'SoftwareApplication', name: 'SAST' },
          { '@type': 'SoftwareApplication', name: 'DAST' },
          { '@type': 'SoftwareApplication', name: 'Snyk' },
          { '@type': 'SoftwareApplication', name: 'Bandit' },
        ],
      },
      howToSchema: {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: 'Wie man KI-bewusste Build-Quality-Checks einrichtet',
        inLanguage: 'de',
        step: [
          { '@type': 'HowToStep', name: 'Abhängigkeitsvalidierungsschritt hinzufügen', text: 'Prüfen Sie, ob alle importierten Pakete tatsächlich in Ihrem Paketmanager existieren. Verifizieren Sie, dass jede import- oder require-Anweisung zu einem echten Paket in npm, pip, PyPI oder Ihrer internen Registry aufgelöst wird.' },
          { '@type': 'HowToStep', name: 'Auf Halluzinationsmuster scannen', text: 'Führen Sie einen Linter oder ein benutzerdefiniertes Skript aus, das jeden API-Aufruf gegen die tatsächliche SDK- oder Service-Dokumentation prüft. Markieren Sie Aufrufe zu Methoden oder Endpunkten, die in Ihrer Codebasis oder SDK-Versionen nicht existieren.' },
          { '@type': 'HowToStep', name: 'Sicherheitsfokussiertes Gate hinzufügen', text: 'Führen Sie SAST-Tools wie Bandit (Python), ESLint-Security (JavaScript) oder Snyk auf geänderten Dateien aus. Scannen Sie auf SQL-Injection-Muster, zu offene CORS-Regeln, hartcodierte Zugangsdaten und unsichere Deserialisierung.' },
          { '@type': 'HowToStep', name: 'Multi-Modell-Validierung für kritische Pfade einsetzen', text: 'Führen Sie Code, der Authentifizierung, Zahlungen oder Infrastruktur berührt, durch mehrere KI-Modelle und fragen Sie, ob er der beabsichtigten Logik entspricht und ob Sicherheitsrisiken bestehen.' },
          { '@type': 'HowToStep', name: 'Menschliches Code-Review mit Fokus auf Logik vorschreiben', text: 'Automatisierte Gates fangen offensichtliche Halluzinationen ab. Code-Reviewer sollten prüfen: Tut dieser Code das, was beabsichtigt war? Sind Randfälle berücksichtigt? Ist der Ansatz für den Anwendungsfall geeignet?' },
        ],
      },
      sections: {
        tldr: {
          id: 'key-takeaways',
          title: 'Wichtigste Erkenntnisse',
          isTldr: true,
          items: [
            'KI-generierter Code führt neue Fehlerklassen ein – halluzinierte APIs, gefälschte Abhängigkeiten und anforderungsbrechende Logik –, die herkömmliche Qualitätsgates nicht erkennen.',
            'Behandeln Sie Halluzinationen als strukturelles Risiko: Gehen Sie davon aus, dass sie überall auftreten, wo KI Code schreiben oder refaktorieren darf, und entwerfen Sie Tests und Richtlinien für deren Erkennung.',
            'Eine KI-bewusste Gate-Architektur schichtet Pre-Commit-Prüfungen, PR-Richtlinien, tiefere CI-Analyse, Sicherheits- und Abhängigkeitsgates sowie Laufzeit-Feedback.',
            'Konkrete KI-spezifische Prüfungen umfassen Abhängigkeitsexistenzprüfungen, API-Realitätschecks, höhere Coverage-Schwellenwerte für neuen Code und striktere Sicherheitsgates für KI-berührte Dateien.',
            'Entwicklerfreundliche Gates erklären Fehler klar, unterscheiden Warnungen von harten Blockierungen, unterstützen dokumentierte Ausnahmen und sind auf minimale False Positives abgestimmt.',
          ],
        },
        definition: {
          id: 'what-changes',
          title: 'Was ändert sich, wenn KI Ihren Code schreibt?',
          content: [
            '**Wenn KI Code schreibt, müssen Qualitätsgates eine neue Klasse von Problemen abwehren: halluzinierte APIs, gefälschte Abhängigkeiten und Muster, die korrekt aussehen, aber zur Laufzeit oder unter Angriffen versagen.** Das unterscheidet sich strukturell von dem, was Lint und Unit-Tests erkennen sollten.',
            'Diese Probleme treten über Sprachen und Modelle hinweg auf. Typische Probleme mit [KI-generiertem Code](/de/prompt-engineering/write-better-code-with-ai) sind:',
          ],
          items: [
            '**Sicherheitslücken:** Generierter Code kann ausnutzbare Fehler enthalten, insbesondere bei Eingabevalidierung, Authentifizierung und Kryptografie. Eine akademische Studie von 2021 zu GitHub Copilot fand etwa 40 % von 1.689 generierten Programmen in sicherheitsrelevanten Szenarien verwundbar.',
            '**Gefälschte Pakete:** Sprachmodelle empfehlen manchmal Bibliotheken oder Paketnamen, die im Ökosystem nicht existieren, und öffnen damit die Tür für Typosquatting-/Slopsquatting-Angriffe, wenn Angreifer diese Namen später registrieren.',
            '**Halluzinierte APIs und Funktionen:** Modelle können Methoden, Parameter oder Konfigurationsflags erfinden, die plausibel erscheinen, aber in Ihren tatsächlichen SDKs oder internen Services fehlen.',
            '**Anforderungsverletzende Logik:** Code, der kompiliert und oberflächliche Tests besteht, aber im Vergleich zu den ursprünglichen Anforderungen das Falsche tut (zum Beispiel `fälligerBetrag` und `bezahlterBetrag` vertauscht).',
            '**Unsichere Standardwerte:** Verwendung unsicherer Muster wie offene CORS-Regeln, permissive JWT-Validierung, schwache Passwortrichtlinien oder Debug-Logging sensibler Daten.',
          ],
          callouts: [
            { type: 'key-point', label: 'Quick Facts', text: '≥80 % Coverage-Schwellenwert empfohlen für KI-generierte Zeilen. 5-stufige Gate-Architektur: Pre-Commit → PR-Review → CI → Sicherheit → Laufzeit-Monitoring. Null neue hohe oder kritische Findings auf geänderten Dateien erforderlich.' },
            { type: 'warning', label: 'Slopsquatting-Risiko', text: 'Wenn ein KI-Modell einen Paketnamen erfindet, können Angreifer diesen Namen mit schädlichem Code registrieren. Sobald Ihr Team npm install oder pip install darauf ausführt, kann beliebiger Code in Ihrer Build-Umgebung ausgeführt werden. Siehe auch: [Prompt Injection und Sicherheit](/de/prompt-engineering/prompt-injection-and-security).' },
          ],
        },
        definitionConclusion: {
          content: [
            'Herkömmliche Prüfungen (Lint, Unit-Tests, Coverage-Schwellenwerte) fangen einen Teil davon ab, wurden aber nicht für zuversichtlich halluziniertes Verhalten entwickelt.',
          ],
        },
        hallucinations: {
          id: 'hallucination-types',
          title: 'Welche Halluzinationstypen muss Ihre Pipeline erkennen?',
          content: [
            '**Code-Halluzinationen sind nicht nur Syntaxfehler; sie umfassen logische, strukturelle und abhängigkeitsbezogene Fälschungen, die oberflächliche Prüfungen oft bestehen.** Effektive Gates zu entwerfen erfordert das Verständnis jeder Kategorie. Techniken zur Reduzierung auf Prompt-Ebene finden Sie unter [KI-Halluzinationen: So stoppen Sie sie](/de/prompt-engineering/ai-hallucinations-why-ai-makes-things-up).',
            'Häufige Kategorien, auf die Sie Ihre Gates ausrichten sollten:',
          ],
          items: [
            '**Logik-Halluzinationen:** falsche Algorithmen, fehlende Randfall-Behandlung, „Happy-Path-only"-Code, der bei echten Daten versagt.',
            '**Zuordnungs-/Typfehler:** falsche Annahmen über Typen oder Zuordnungen zwischen Domänenobjekten, die zu subtiler Datenbeschädigung führen.',
            '**Namensverwirrung:** Variablen- oder Funktionsnamen vertauscht oder falsch verwendet auf eine Art, die noch kompiliert, aber Domänenregeln verletzt.',
            '**Ressourcen-Halluzinationen:** unbegrenzte Speicher- oder CPU-Nutzung (zum Beispiel ganze Tabellen in den Speicher laden), die Performance-Constraints ignoriert.',
            '**API-/Bibliotheks-Halluzinationen:** Aufrufe von Methoden, Endpunkten oder Konfigurationsoptionen, die in Ihren Versionen der Bibliotheken oder Services nicht vorhanden sind.',
            '**Sicherheits-Halluzinationen:** Code, der strukturiert und „sicher" aussieht, aber wichtige Prüfungen wie Autorisierung, Bereinigung oder Rate-Limiting stillschweigend weglässt.',
          ],
          snippets: [
            { type: 'in-one-sentence', text: 'Eine Code-Halluzination ist jede KI-generierte Ausgabe – ein Paketname, eine API-Methode, ein Konfigurationsflag oder ein Algorithmus –, die nichts entspricht, was in Ihrer Umgebung tatsächlich existiert oder funktioniert.' },
            { type: 'in-plain-terms', text: 'Stellen Sie es sich vor wie eine KI, die Ihnen selbstsicher den Weg zu einer Straße beschreibt, die nicht existiert. Die Beschreibung klingt plausibel, führt aber nirgendwohin – oder zu etwas Gefährlichem.' },
          ],
          callouts: [
            { type: 'key-point', label: 'Strukturell vs. syntaktisch', text: 'In Python oder JavaScript kann der Aufruf einer nicht existierenden Methode das Linting bestehen und erst zur Laufzeit scheitern. Typprüfer und SDK-bewusstes Linting fangen viele solcher Aufrufe ab, aber keinen falschen Konfigurationswert und kein falsches Verhalten. Deshalb braucht es Ebenen über Lint und Unit-Tests hinaus.' },
          ],
        },
        hallucinationsConclusion: {
          content: [
            'Ein robustes Build-System sollte davon ausgehen, dass diese Fehler überall auftreten, wo KI Code schreiben oder refaktorieren darf.',
          ],
        },
        architecture: {
          id: 'architecture',
          title: 'Wie sieht eine KI-bewusste CI/CD-Gate-Architektur aus?',
          content: [
            '**KI-bewusste Build-Quality-Checks sollten ein mehrstufiges Gate bilden: Pre-Commit-Filter, PR-Richtlinienprüfungen, tiefere Analyse im CI und Post-Deployment-Monitoring.** Keine einzelne Stufe fängt alle Fehlerarten ab.',
            'Eine praktische Architektur:',
          ],
          items: [
            '**Pre-Commit / lokale Hooks** — Grundlegendes Formatting und Linting erzwingen. Optional: direktes Committen großer KI-generierter Diffs ohne kurze menschliche Zusammenfassung der Änderungen verbieten.',
            '**Pull-Request-Qualitätsgate** — KI-spezifische Prüfungen auf gewöhnliche aufsetzen: Unit-Tests, Coverage-Schwellenwerte, Style, konventionelle statische Analyse, plus KI-bewusste Checks (unbekannte oder nicht existierende Pakete erkennen, referenzierte APIs überprüfen, neue Endpunkte ohne Tests markieren).',
            '**Tiefere CI-Analyse** — Erweiterte Testsuiten und Property-based Tests für KI-berührten Code ausführen. [Sicherheits-Scanner (SAST/DAST)](/de/prompt-engineering/ai-code-review) mit Fokus auf neu geänderte Codepfade einsetzen. Komplexität und potenzielle Performance-Hotspots analysieren.',
            '**Muster- und Drift-Erkennung** — Neuen Code mit etablierten Projektmustern vergleichen: Architektur, Fehlerbehandlung, Logging. Code markieren, der stark von den üblichen Idiomen abweicht.',
            '**Sicherheits- und Abhängigkeitsgates** — „Keine neuen hohen oder kritischen Schwachstellen" aus Ihren Sicherheits-Tools auf geänderten Zeilen verlangen. Builds blockieren, wenn neue Abhängigkeiten nicht genehmigt, nicht gepinnt oder aus verdächtigen Quellen stammen.',
            '**Laufzeit-Monitoring und Feedback** — Fehlerraten, Latenz und Ressourcennutzung für Endpunkte verfolgen, die durch KI-gestützte Änderungen kürzlich modifiziert wurden. Vorfälle in Prompts und Qualitätsregeln zurückführen, um Gates über die Zeit zu härten.',
          ],
          callouts: [
            { type: 'pro-tip', label: 'Mit Abhängigkeitsvalidierung beginnen', text: 'Führen Sie zuerst Existenzprüfungen für Abhängigkeiten ein: Sie sind günstig und liefern ein klares Ja oder Nein. Ein existierendes Paket ist aber nicht automatisch sicher, ergänzen Sie deshalb Prüfungen zu Alter, Maintainern und Allowlist.' },
          ],
        },
        architectureConclusion: {
          content: [
            'Dieser geschichtete Ansatz behandelt KI-generierten Code als erstklassige Risikokategorie und nicht nur als „mehr Code".',
          ],
        },
        concreteChecks: {
          id: 'concrete-checks',
          title: 'Welche konkreten Prüfungen sollten Sie für KI-generierten Code hinzufügen?',
          content: [
            '**Um Qualitätsgates KI-bewusst zu machen, fügen Sie explizite Prüfungen für Halluzinationen, Abhängigkeitsfälschungen und unsichere Standardwerte zu Ihren bestehenden Test- und Coverage-Regeln hinzu.** Diese lassen sich in jedem CI/CD-System als Policy-as-Code integrieren.',
            'Beispiele für durchsetzbare Richtlinien:',
          ],
          items: [
            '**Tests und Coverage** — Mindest-Coverage für neue oder geänderte Zeilen (zum Beispiel ≥80 %). Pflichthafte Tests für alle neuen öffentlichen Endpunkte, Background-Jobs oder exportierten Funktionen.',
            '**Sicherheitsgates** — Keine neuen hohen oder kritischen Findings von SAST oder Abhängigkeits-Scannern auf geändertem Code. Manuelle Reviews für KI-generierten Code verlangen, der Authentifizierung, Zahlungen, Admin-Funktionen oder personenbezogene Daten berührt. Empfehlung: [KI-Code-Review: Tools und Verfahren](/de/prompt-engineering/ai-code-review).',
            '**Abhängigkeitssanitätsprüfungen** — Neue Pakete müssen in der Ziel-Registry existieren und Mindest-Reifesignale erfüllen (Downloads, Stars, letztes Veröffentlichungsdatum), sofern nicht explizit auf der Whitelist. Bekannte Typosquats brechen den Build sofort ab.',
            '**API-Realitätschecks** — Statische Analyse, die sicherstellt, dass alle aufgerufenen Methoden und Endpunkte in Ihrer Codebasis oder dokumentierten SDK vorhanden sind. Optional: Verwendung auf eine Whitelist genehmigter APIs in sensiblen Bereichen beschränken.',
            '**Muster- und Performance-Prüfungen** — Standard-Fehlerbehandlungs- und Logging-Wrapper erzwingen. Neu hinzugefügte Funktionen mit ungewöhnlich hoher Komplexität oder offensichtlichen O(n²)/O(n³)-Mustern auf großen Datenpfaden markieren.',
          ],
          callouts: [
            { type: 'best-practice', label: 'Coverage-Schwellenwert', text: 'Wenden Sie einen strengeren Coverage-Schwellenwert auf KI-generierte Zeilen an als auf Legacy-Code. Legacy-Code mit 60 % Coverage kann akzeptabel sein; neu KI-generierter Code sollte vor dem Merge ≥80 % erreichen.' },
          ],
        },
        concreteChecksConclusion: {
          content: [
            'Viele davon können als „Policy as Code" in Ihrem CI-System, benutzerdefinierten Lintern oder spezialisierten Plugins implementiert werden.',
          ],
        },
        dependencyHardening: {
          id: 'dependency-hardening',
          title: 'Wie verhindern Sie die Installation halluzinierter Pakete?',
          content: [
            '**Zu prüfen, ob ein Paket existiert, reicht nicht, denn ein Angreifer kann einen halluzinierten Namen registrieren, bevor Sie ihn installieren.** Eine Studie auf der USENIX Security 2025 mit 576.000 Python- und JavaScript-Codebeispielen fand, dass 19,7 % der empfohlenen Pakete nicht existierten (im Schnitt mindestens 5,2 % bei kommerziellen und 21,7 % bei Open-Source-Modellen), und 43 % der erneut getesteten halluzinierten Namen traten in allen 10 Wiederholungen wieder auf.',
          ],
          items: [
            '**Mehr als die Existenz prüfen:** Veröffentlichungsdatum, Downloadverlauf, Maintainer und verlinktes Repository ansehen, bevor ein neues Paket freigegeben wird.',
            '**Aus dem Lockfile installieren:** `npm ci` oder `pip install --require-hashes` nutzen, damit die CI nur Geprüftes installiert.',
            '**Quellen einschränken:** eine Allowlist oder einen privaten Registry-Proxy für Abhängigkeiten verwenden.',
            '**Installationsskripte begrenzen:** wo das Projekt es erlaubt, mit `npm ci --ignore-scripts` installieren.',
            '**Neue Pakete isoliert testen:** in einer Umgebung ohne Produktivzugangsdaten.',
          ],
        },

        hallucinationHandling: {
          id: 'hallucination-handling',
          title: 'Wie behandeln Sie Halluzinationen explizit in der Pipeline?',
          content: [
            '**Halluzinationen sind eine strukturelle Fehlerklasse und keine temporären Bugs; Ihr Build-System sollte davon ausgehen, dass sie vorkommen, und sich auf Erkennung und Eindämmung konzentrieren.** Diese Denkweise bestimmt, welche Tools und Tests Sie priorisieren.',
            'Praktische Strategien:',
          ],
          items: [
            '**Ausführungsbasierte Verifikation** — Verlassen Sie sich nicht allein auf die Kompilierung. Führen Sie gezielte Tests durch, die KI-generierten Code mit Randfällen, ungültigen Eingaben und zufälligen Daten belasten. Property-based Tests sind besonders effektiv beim Aufdecken von Logik- und Zuordnungsfehlern.',
            '**Verankerung mit echtem Kontext** — Wenn Sie KI zur Ausarbeitung von Änderungen einsetzen, liefern Sie echte Schemas, API-Spezifikationen und Konfigurationsdateien als Kontext. Dies reduziert die Chance erfundener Funktionen und Parameter und erleichtert die Erkennung, wenn generierter Code von der Realität abweicht.',
            '**Hybrid aus statischer und KI-Analyse** — Kombinieren Sie konventionelle statische Analyse mit KI-basiertem Review. Statische Tools sind gut bei Datenfluss- und Taint-Analyse; KI-Reviewer sind gut beim Lesen von Absichten und Erkennen von Anforderungsabweichungen auf höherer Ebene.',
            '**Multi-Modell-Kreuzprüfung** — Lassen Sie bei wichtigen Änderungen ein Modell den Code generieren und ein anderes ihn überprüfen. Stellen, an denen Reviewer nicht übereinstimmen oder geringe Konfidenz zeigen, können für menschliche Aufmerksamkeit markiert werden.',
            '**Halluzinations-Blacklists und Regeln** — Wenn Sie wiederkehrende halluzinierte Muster entdecken – gefälschte Paketnamen, erfundene Flags, erfundene Endpunkte – codieren Sie diese als explizite Regeln. Zukünftige Vorkommen verursachen dann automatisch einen Build-Fehler oder eine starke Warnung.',
          ],
          callouts: [
            { type: 'warning', label: 'Kompilierung ≠ Korrektheit', text: 'Eine KI-generierte Funktion kann sauber kompilieren, alle bestehenden Tests bestehen und trotzdem eine Anforderung still falsch implementieren. Testen Sie neue Codepfade immer mit mindestens einem Test, der scheitern würde, wenn die Logik umgekehrt oder subtil falsch wäre.' },
          ],
        },
        hallucinationHandlingConclusion: {
          content: [
            'Indem Sie Halluzinationen als erwartete Fehlerklasse behandeln, können Sie Tests und Gates entwickeln, die mehr davon abfangen.',
          ],
        },
        developerFriendly: {
          id: 'developer-friendly',
          title: 'Wie gestalten Sie KI-Qualitätsprüfungen entwicklerfreundlich?',
          content: [
            '**Qualitätsgates funktionieren nur, wenn Entwickler ihnen vertrauen; KI-bewusste Prüfungen sollten transparent sein, Fehler klar erklären und laute False Positives vermeiden.** Hohe False-Positive-Raten veranlassen Teams, Gates vollständig zu deaktivieren oder zu umgehen.',
            'Leitlinien:',
          ],
          items: [
            '**Das „Warum" für jeden Fehler erklären** — Fehlermeldungen sollten genau zeigen, welche Zeile oder welches Paket gegen welche Regel verstoßen hat, und idealerweise auf Dokumentation verlinken, wie man es behebt oder übergeht.',
            '**Harte Blockierungen von Warnungen unterscheiden** — Für neue Regeln im „Warnungs"-Modus beginnen, um Daten zu sammeln und Frustration zu reduzieren; erst auf „blockierend" hochstufen, wenn das Signal-Rausch-Verhältnis akzeptabel ist.',
            '**Dokumentierte Ausnahmen ermöglichen** — Einige KI-generierte Änderungen werden bewusst riskant oder ungewöhnlich sein. Einen dokumentierten Ausnahme-Mechanismus bereitstellen (zum Beispiel ein beschrifteter Kommentar plus Ticket-Link), damit Teams bei Bedarf fortfahren können, während ein Audit-Trail erhalten bleibt.',
            '**False Positives messen und iterieren** — Verfolgen, wie oft ein Gate gültige Änderungen blockiert oder unnötige Arbeit erzwingt. Schwellenwerte anpassen, Regeln verfeinern oder den Geltungsbereich einengen, wo dies nötig ist.',
            '**KI-spezifische Dashboards bereitstellen** — Zeigen, wie viele Probleme im Zusammenhang mit KI-generiertem Code abgefangen wurden, wie viele Schwachstellen vermieden wurden und wie oft halluzinierte Abhängigkeiten blockiert wurden. Dies schafft Vertrauen, dass die zusätzlichen Gates die Reibung wert sind.',
          ],
          callouts: [
            { type: 'pro-tip', label: 'Warning-First-Rollout', text: 'Führen Sie ein neues Gate immer mindestens einen Sprint lang im Warnungsmodus ein, bevor Sie es blockierend machen. So können Sie Signal-Rausch-Verhältnis messen und Entwicklervertrauen aufbauen, bevor es Builds abbricht.' },
          ],
        },
        developerFriendlyConclusion: {
          content: [
            'Eine gute KI-bewusste Pipeline fühlt sich wie ein Sicherheitsnetz an, nicht wie ein willkürlicher Hindernisparcours.',
          ],
        },
        gateEffectiveness: {
          id: 'gate-effectiveness',
          title: 'Woher wissen Sie, dass das Quality Gate wirklich greift?',
          content: [
            '**Ein Gate funktioniert, wenn ein fehlgeschlagener Check den Merge tatsächlich stoppt und die Entwickler seinen Befunden weiter vertrauen.** Prüfen Sie beides und wiederholen Sie die Prüfung nach Pipeline-Änderungen.',
          ],
          items: [
            '**Fehlschläge verbindlich machen:** die Checks in der Branch Protection vorschreiben; ein Dashboard allein stoppt nichts.',
            '**Eine Regel absichtlich brechen:** einen Test-Pull-Request mit erfundenem Paketnamen öffnen und prüfen, dass er nicht gemergt werden kann.',
            '**Befunde stichprobenartig prüfen:** wöchentlich je Gate als richtig oder falsch markieren.',
            '**Deterministische Checks blockieren lassen:** KI-Kommentare beratend halten, bis sie gemessen sind; ein prüfendes Modell kann die Fehler des generierenden wiederholen.',
            '**Durchgerutschte Fehler verfolgen:** nach einem Produktionsfehler den Test oder die Regel ergänzen, die ihn gefunden hätte.',
            '**Auch LLM-Funktionen evaluieren:** ruft Ihr Produkt ein Modell auf, ein festes Evaluationsset mit eigenen Schwellenwerten in der CI ausführen.',
          ],
        },

        example: {
          id: 'example',
          title: 'Beispiel: Erweiterung eines klassischen Gates für KI-generierten Code',
          content: [
            '**Sie können ein bestehendes „Tests + Coverage + Lint"-Gate zu einem KI-bewussten Gate weiterentwickeln, indem Sie gezielte Prüfungen aufsetzen.** Kein vollständiger Pipeline-Neuaufbau erforderlich.',
            'Basis-Gate:',
          ],
          items: [
            'Unit-Tests ausführen.',
            'Mindest-Gesamt-Coverage erzwingen.',
            'Linter und Formatter ausführen.',
          ],
        },
        exampleExtension: {
          content: ['KI-bewusste Erweiterung:'],
          items: [
            '**Coverage für neuen/geänderten Code:** für neue Zeilen einen höheren Coverage-Schwellenwert als für Legacy-Code verlangen.',
            '**Abhängigkeitsprüfung:** Scheitern, wenn ein neues Paket unbekannt, nicht genehmigt oder offensichtlich verdächtig ist.',
            '**API-Realitätscheck:** nach Aufrufen von Funktionen oder Endpunkten scannen, die in Ihrer Codebasis oder den offiziellen SDK-Versionen nicht existieren.',
            '**Sicherheits-Scan:** null hohe oder kritische Findings auf geänderten Dateien verlangen.',
            '**Manuelles-Review-Label:** wenn KI in einer Datei mehr als N Zeilen beigetragen hat, explizite menschliche Genehmigung eines Senior-Entwicklers vor dem Merge verlangen.',
          ],
        },
        exampleConclusion: {
          content: [
            'Dieser Ansatz vermeidet einen vollständigen Umbau Ihres Prozesses und zielt direkt auf KI-spezifische Risiken ab.',
          ],
        },
        howToStart: {
          id: 'how-to-start',
          title: 'Schritt für Schritt: Wie richten Sie KI-bewusste Qualitätsprüfungen ein?',
          numberedItems: [
            '**Abhängigkeitsvalidierungsschritt hinzufügen: prüfen, ob alle importierten Pakete tatsächlich in Ihrem Paketmanager existieren.** Verifizieren Sie vor dem Ausführen von Tests, dass jedes Paket in `import`- oder `require`-Anweisungen in npm, pip, PyPI oder Ihrer internen Registry vorhanden ist. KI-Halluzinationen erfinden oft plausibel klingende Paketnamen.',
            '**Auf häufige Halluzinationsmuster scannen: nicht existierende APIs, Funktionen mit falschen Signaturen und erfundene Konfigurationsflags.** Einen Linter oder ein benutzerdefiniertes Skript ausführen, das prüft, ob jeder API-Aufruf mit der tatsächlichen SDK- oder Service-Dokumentation übereinstimmt. Aufrufe zu nicht existierenden Methoden markieren.',
            '**Sicherheitsfokussiertes Gate hinzufügen: SAST plus explizite Prüfungen für häufige KI-generierte Schwachstellen.** Tools wie Bandit (Python), ESLint-Security (JavaScript) oder Snyk einsetzen. Außerdem scannen auf: SQL-Injection-Muster, zu offene CORS-Regeln, hartcodierte Zugangsdaten, unsichere Deserialisierung.',
            '**Multi-Modell-Code-Validierung für kritische Pfade (Auth, Zahlungen, Infrastruktur) einsetzen.** Vor dem Merge den Code durch mehrere KI-Modelle laufen lassen und fragen: „Entspricht dieser Code der beabsichtigten Logik? Gibt es Sicherheitsrisiken?" Abweichungen markieren.',
            '**Menschliches Code-Review mit Fokus auf Logik vs. Syntax vorschreiben.** Automatisierte Gates fangen offensichtliche Halluzinationen ab. Code-Reviewer sollten prüfen: Tut dieser Code das, was beabsichtigt war? Sind Randfälle berücksichtigt? Ist der Ansatz für den Anwendungsfall geeignet?',
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: 'Häufige Fehler vermeiden',
          mistakes: [
            {
              mistake: 'KI-generierten Code in Bezug auf Qualitätsrisiken als gleichwertig mit menschlich geschriebenem Code behandeln',
              problem: 'Standard-Lint- und Unit-Test-Schwellenwerte sind für manuell geschriebenen und geprüften Code kalibriert. KI-generierter Code kann alle herkömmlichen Gates bestehen, während er halluzinierte APIs, gefälschte Pakete und still falschen Code enthält.',
              fix: 'Eine separate Risikostufe für KI-generierten oder KI-modifizierten Code anwenden. Strengere Coverage-Schwellenwerte (≥80 % für neue Zeilen), Sicherheits-Scans auf allen KI-berührten Dateien und Abhängigkeitsexistenzprüfungen vorschreiben.',
            },
            {
              mistake: 'Die Kompilierung als Korrektheitsbeweis akzeptieren',
              problem: 'Ein erfolgreicher Build beweist wenig: KI-generierter Code kann nicht existierende Methoden aufrufen (besonders in dynamisch typisierten Sprachen), ungeprüfte Pakete importieren oder Anforderungen verletzende Logik implementieren. Kompilieren ist notwendig, aber nicht ausreichend.',
              fix: 'Laufzeitvalidierung hinzufügen: Property-based Tests, Randfall-Tests und Integrationstests, die scheitern würden, wenn die Logik subtil falsch wäre. SDK-bewusstes Linten, das Methodensignaturen verifiziert, ist effektiver als Type-Checking allein.',
            },
            {
              mistake: 'Nicht prüfen, ob vorgeschlagene Pakete tatsächlich in der Registry existieren',
              problem: 'Sprachmodelle erfinden häufig plausible Paketnamen, wenn sie den korrekten nicht kennen. Entwickler, die npm install oder pip install auf einem halluzinierten Paketnamen ausführen, können ein schädliches Paket installieren, das ein Angreifer später registriert hat (Slopsquatting).',
              fix: 'Einen Abhängigkeitsvalidierungsschritt ausführen, der die npm/PyPI/Maven-Registry-API für jeden neuen Paket-Import aufruft. Den Build scheitern lassen, wenn das Paket nicht auflösbar ist oder keine Veröffentlichungshistorie hat.',
            },
            {
              mistake: 'Neue Gates ohne Daten im blockierenden Modus starten',
              problem: 'Ein neues Gate, das als harter Blocker eingeführt wird, wird auf False Positives stoßen, Reibung erzeugen und das Entwicklervertrauen untergraben. Teams werden Umgehungen suchen oder beantragen, das Gate zu entfernen.',
              fix: 'Jedes neue Gate mindestens einen Sprint im Warnungsmodus ausführen. Signal-Rausch-Verhältnis messen, False Positives beheben und erst auf blockierend hochstufen, wenn das Gate nachweislich zuverlässig ist.',
            },
            {
              mistake: 'KI-spezifische Dashboards und Metriken weglassen',
              problem: 'Ohne Sichtbarkeit darüber, wie viele halluzinationsbezogene Probleme abgefangen wurden, können Teams den Overhead von KI-bewussten Gates nicht rechtfertigen oder sie effektiv anpassen.',
              fix: 'Ihr CI instrumentieren, um Probleme nach Kategorie zu kennzeichnen (Abhängigkeits-Halluzination, API-Halluzination, Sicherheitsfinding, Logik-Markierung). Eine wöchentliche Zusammenfassung der abgefangenen Probleme pro Kategorie bereitstellen.',
            },
          ],
        },
        regionalContext: {
          id: 'regional-context',
          title: 'Regionale Überlegungen für KI-Code-Qualität',
          content: [
            '**Welche KI-bewussten Prüfungen Sie durchführen müssen, hängt von Region, Branche und Daten ab.** Die folgenden Hinweise sind ein allgemeiner Überblick und keine Rechtsberatung.',
          ],
          items: [
            '**EU (DSGVO / NIS2):** DSGVO Artikel 25 verlangt Datenschutz durch Technikgestaltung und datenschutzfreundliche Voreinstellungen; Review und Tests von Code, der personenbezogene Daten verarbeitet, helfen beim Nachweis. NIS2 zählt die Sicherheit der Lieferkette zu den Risikomanagementmaßnahmen für wesentliche und wichtige Einrichtungen. Das deutsche Umsetzungsgesetz gilt seit dem 6. Dezember 2025.',
            '**Deutschland / DACH (BSI IT-Grundschutz):** Das IT-Grundschutz-Kompendium enthält Bausteine zu Softwareentwicklung und Änderungsmanagement, in deren Rahmen sich Prüfungen für KI-generierten Code dokumentieren lassen.',
            '**Vereinigte Staaten (SOC 2 / FedRAMP):** SOC-2-Audits prüfen Kontrollen im Änderungsmanagement, halten Sie deshalb ein nachverfolgbares menschliches Review für KI-generierte Änderungen fest. FedRAMP hat eigene Anforderungen an Schwachstellenscans und Inventare; prüfen Sie die für Ihren Dienst geltende Baseline.',
            '**Japan (AI Guidelines for Business von METI und MIC, erstmals 2024):** Die Leitlinien sind unverbindlich und risikobasiert. Zu dokumentieren, wie Sie KI-generierten Code prüfen, passt zu diesem Ansatz.',
            '**China (Cybersicherheitsgesetz / Datensicherheitsgesetz / PIPL):** Diese Gesetze regeln, wie Systeme Daten in China verarbeiten, unabhängig davon, ob ein Mensch oder ein Modell den Code geschrieben hat. Klären Sie mit lokaler Beratung, welche Prüfpflichten gelten.',
          ],
        },
        faqSection: {
          id: 'faq',
          title: 'Häufig gestellte Fragen',
          faqs: [
            { q: 'Was ist ein KI-bewusster Build-Quality-Check?', a: 'Ein KI-bewusster Build-Quality-Check ist ein CI/CD-Gate, das speziell für Fehlerarten konzipiert wurde, die bei KI-generiertem Code auftreten: halluzinierte APIs, erfundene Paketnamen und Logikfehler, die zwar kompilieren, aber Anforderungen verletzen. Im Gegensatz zu herkömmlichen Lint- und Coverage-Gates überprüfen diese Checks, ob referenzierte Pakete tatsächlich existieren und ob aufgerufene APIs mit Ihrer tatsächlichen SDK- oder Service-Definition übereinstimmen.' },
            { q: 'Wie unterscheidet sich KI-generierter Code in Bezug auf Qualitätsrisiken von menschlich geschriebenem Code?', a: 'KI-generierter Code weist strukturelle Fehlermuster auf, die bei menschlich geschriebenem Code kaum vorkommen: erfundene Paketnamen, die in keiner Registry existieren, Methodenaufrufe, die in Ihrer SDK-Version fehlen, und Code, der oberflächliche Tests besteht, aber Anforderungen lautlos falsch implementiert. Herkömmliche Gates erkennen Syntaxfehler und Coverage-Lücken, wurden aber nicht für zuversichtliche Halluzinationen entwickelt.' },
            { q: 'Wie erkenne ich halluzinierte Paketnamen in meiner CI/CD-Pipeline?', a: 'Fügen Sie einen Abhängigkeitsvalidierungsschritt hinzu, der prüft, ob jedes importierte Paket tatsächlich in Ihrer Ziel-Registry (npm, PyPI, Maven usw.) vorhanden ist – bevor Tests ausgeführt werden. Implementieren Sie ihn als Pre-Commit-Hook oder als CI-Job, der die Registry-API aufruft. Pakete, die nicht aufgelöst werden können oder keine Veröffentlichungshistorie haben, sollten den Build sofort zum Scheitern bringen.' },
            { q: 'Welche Sicherheitsprüfungen sollte ich für KI-generierten Code hinzufügen?', a: 'Führen Sie SAST-Tools wie Bandit (Python), ESLint-Security (JavaScript) oder Snyk für jede geänderte Datei aus. Verlangen Sie null neue hohe oder kritische Findings auf KI-modifizierten Codepfaden. Schreiben Sie manuelle Sicherheitsreviews für KI-generierten Code vor, der Authentifizierung, Zahlungen, Admin-Funktionen oder personenbezogene Daten berührt.' },
            { q: 'Ist eine halluzinierte API dasselbe wie ein Laufzeitfehler?', a: 'Eine halluzinierte API ist eine Methode, ein Parameter oder eine Konfigurationsoption, die ein Modell erfindet und die es in Ihrem SDK oder Service nicht gibt. In dynamisch typisiertem Code kann sie korrekt aussehen, das Linting bestehen und erst beim Ausführen dieser Zeile scheitern. Der Laufzeitfehler ist das Symptom; die Halluzinationserkennung soll die Ursache früher in der Pipeline finden.' },
            { q: 'Kann ich KI-Tools nutzen, um KI-generierten Code zu überprüfen?', a: 'Ja. Multi-Modell-Kreuzprüfung ist ein effektives Muster: Ein Modell generiert Code, ein anderes überprüft ihn. Stellen, an denen das prüfende Modell Unsicherheit zeigt oder dem generierenden widerspricht, können für menschliche Aufmerksamkeit markiert werden. Dies funktioniert am besten auf risikokritischen Pfaden wie Authentifizierung, Zahlungsverarbeitung oder Infrastrukturkonfiguration.' },
            { q: 'Wie führe ich KI-bewusste Qualitätsprüfungen ein, ohne mein Team zu verlangsamen?', a: 'Starten Sie alle neuen Regeln im Warnungsmodus, um Daten zu sammeln, bevor Merges blockiert werden. Erklären Sie Fehlergründe klar in Fehlermeldungen mit Links zur Dokumentation. Erlauben Sie dokumentierte Ausnahmen, damit Teams bei ungewöhnlichen, aber gültigen Fällen fortfahren können, während ein Audit-Trail erhalten bleibt. Verfolgen Sie False-Positive-Raten pro Gate und passen Sie Schwellenwerte an, wo die Reibung den Nutzen übersteigt.' },
            { q: 'Was ist Slopsquatting und warum ist es gefährlich für KI-gestützte Entwicklung?', a: 'Slopsquatting tritt auf, wenn ein KI-Modell einen plausibel klingenden Paketnamen erfindet, der in keiner Registry existiert. Wenn ein Angreifer diesen Namen später mit schädlichem Code registriert, führt jeder Entwickler, der ihn via npm install oder pip install installiert, möglicherweise den Payload des Angreifers aus. Das Risiko ist bei KI-gestützter Entwicklung besonders hoch, da Entwickler vorgeschlagene Pakete oft nicht einzeln gegen offizielle Registries prüfen.' },
            { q: 'Wie gehen KI-Code-Review-Tools mit False Positives und Halluzinationen um?', a: 'Übliche Ansätze sind mehr Repository-Kontext für den Reviewer, das Bestätigen von Befunden durch Tests oder statische Analyse, bevor sie einen Merge blockieren, und Entwicklerfeedback zu falschen Kommentaren. Die Tools unterscheiden sich, messen Sie deshalb an Ihren eigenen Pull Requests: Markieren Sie eine Stichprobe der Kommentare als richtig oder falsch und lassen Sie KI-Kommentare beratend, bis die Fehlerquote akzeptabel ist.' },
            { q: 'Wie richte ich Quality Gates in CI/CD ein, die schlechten KI-Code vor dem Merge blockieren?', a: 'Führen Sie bei jedem Pull Request Tests, SAST und eine Abhängigkeitsprüfung aus, machen Sie diese Jobs im geschützten Branch zu erforderlichen Status-Checks und verlangen Sie menschliche Freigabe für Änderungen an Authentifizierung, Zahlungen und Infrastruktur. Belegen Sie dann die Wirkung: Öffnen Sie einen Test-Pull-Request mit einem absichtlich erfundenen Paketnamen und prüfen Sie, dass der Merge blockiert wird. Ruft Ihr Produkt ein Sprachmodell auf, führen Sie zusätzlich ein festes Evaluationsset mit selbst festgelegten Schwellenwerten in der CI aus.' },
            { q: 'Welche DSGVO-Anforderungen gelten für die Verwendung von KI-Code-Generierung?', a: 'Die Regeln knüpfen an die personenbezogenen Daten an, die Ihre Software verarbeitet, unabhängig davon, wer den Code geschrieben hat. Nach DSGVO Artikel 25 (Datenschutz durch Technikgestaltung) sind geeignete Schutzmaßnahmen einzuplanen; prüfen und testen Sie KI-generierten Code mit Personenbezug wie jeden anderen Code. Klären Sie außerdem, welche Codeteile und Daten Ihr Coding-Assistent an den Anbieter sendet. Dies ist eine allgemeine Information, keine Rechtsberatung.' },
            { q: 'Ist der Einsatz von KI-Code-Generierung im deutschen Mittelstand sinnvoll – und was sind die besonderen Risiken?', a: 'KI-Coding-Assistenten können auch kleineren Entwicklungsteams Zeit sparen. Schwierig wird es, wenn keine Sicherheitsfachleute Halluzinationen und Schwachstellen systematisch abfangen. Sinnvoll ist ein schrittweiser Rollout: zuerst Abhängigkeitsprüfung und ein SAST-Tool, dazu ein zweites Augenpaar für Authentifizierung, Zahlungen und personenbezogene Daten, weitere Gates erst, wenn das Team sie pflegen kann.' },
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Weiterführende Literatur',
          items: [
            '[Besseren Code mit KI schreiben](/de/prompt-engineering/write-better-code-with-ai) — wie man Prompts für die Code-Generierung strukturiert, die überprüfbaren Output produzieren',
            '[KI-Code-Review: Tools und Verfahren](/de/prompt-engineering/ai-code-review) — KI für Code-Qualität und Sicherheitsüberprüfung einsetzen',
            '[Was ist Prompt Engineering?](/de/prompt-engineering/what-is-prompt-engineering) — grundlegende Prinzipien für zuverlässige KI-Ausgaben',
            '[Prompt Injection und Sicherheit](/de/prompt-engineering/prompt-injection-and-security) — Angriffsmuster, die KI-gestützte Entwicklungs-Pipelines betreffen',
            '[KI-Halluzinationen: So stoppen Sie sie](/de/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — Techniken zur Reduzierung von Halluzinationen in KI-generierten Ausgaben',
            '[Wie man Prompt-Qualität bewertet](/de/prompt-engineering/how-to-evaluate-prompt-quality) — Bewertungsrahmen für Code-Generierungsqualität',
          ],
        },
        sources: {
          id: 'sources',
          title: 'Quellen',
          items: [
            '[OWASP Top 10 für LLM-Anwendungen](https://owasp.org/www-project-top-10-for-large-language-model-applications/) — OWASP, 2025. Sicherheitsrisiken für LLM-generierten Code und KI-gestützte Entwicklung.',
            '[GitHub CodeQL-Dokumentation](https://codeql.github.com/docs/) — GitHub. Static-Analysis-Engine für Sicherheits-Scanning von KI-modifizierten Codepfaden.',
            '[Spracklen et al., "We Have a Package for You!"](https://arxiv.org/abs/2406.10279) — USENIX Security 2025.',
            '[Veracode 2025 GenAI Code Security Report](https://www.veracode.com/blog/genai-code-security-report/) — Veracode, 2025.',
            '[Pearce et al., "Asleep at the Keyboard?"](https://arxiv.org/abs/2108.09293) — 2021.',
            '[Snyk: Slopsquatting Mitigation Strategies](https://snyk.io/articles/slopsquatting-mitigation-strategies/) — Snyk.',
            '[NIST AI Risk Management Framework (AI RMF 1.0)](https://airc.nist.gov/Home) — NIST, 2023. Rahmenwerk für das Management von Risiken aus KI-Systemen einschließlich Code-Qualität und Governance.',
          ],
        },
      },
    },
    es: {
      freshness_tier: 'semi_annual',
      next_refresh_due: '2027-06-13',
      theme: 'Fundamentals',
      designSkin: 'hub',
      heroImage: '/images/build-quality-checks-overview-hero-es.webp',
      title: 'Calidad de código IA en CI/CD: detectar alucinaciones y dependencias fabricadas',
      seoTitle: 'Calidad de código IA: detectar alucinaciones en CI/CD',
      metaDescription: 'Añade controles de calidad con IA a tu pipeline CI/CD: validación de dependencias, verificación de APIs, detección de slopsquatting y revisión multimodelo.',
      ogTitle: '3 formas en que el código generado por IA rompe tu CI/CD — y cómo solucionarlo',
      ogDescription: 'El código generado por IA puede parecer correcto e inventar paquetes o APIs que no existen. Los tests y el lint tradicionales pueden pasarlo por alto. Aquí aprenderás a construir gates que detecten más casos.',
      twitterTitle: '¿Detecta tu CI/CD las alucinaciones de IA? Qué añadir',
      twitterDescription: 'El código IA puede alucinar paquetes, APIs y lógica, y tu CI/CD quizá no lo detecte. Añade estos gates. Framework + checklist.',
      intro: '**El código generado por IA puede fallar de formas que los gates de calidad tradicionales no detectan: la prueba de Veracode de 2025 con más de 100 modelos halló fallos de seguridad en el 45 % de las muestras de código generado, y un estudio presentado en USENIX Security 2025 halló que el 19,7 % de los paquetes recomendados por los modelos probados no existían.** Para mantener estas alucinaciones fuera de producción, los controles de calidad de build deben evolucionar de gates genéricos de "tests + cobertura" a pipelines conscientes de IA que detecten APIs irreales, dependencias falsas y lógica que es confiada pero incorrecta antes del merge.',
      publishDate: '2026-03-24',
      dateModified: '2026-12-13',
      readTime: '12 min de lectura',
      educationalLevel: 'Intermediate',
      audience: 'Líderes de equipos de desarrollo e ingenieros DevOps que integran asistentes de codificación IA en pipelines CI/CD de producción',
      primaryTerm: 'Controles de calidad de código IA',
      aboutTopics: ['Seguridad CI/CD', 'Alucinaciones de código IA', 'Validación de dependencias'],
      toc: [
        { label: 'Puntos clave', anchor: '#key-takeaways' },
        { label: '¿Qué cambia cuando la IA escribe tu código?', anchor: '#what-changes' },
        { label: '¿Qué tipos de alucinaciones deben atrapar tus gates?', anchor: '#hallucination-types' },
        { label: '¿Cómo es una arquitectura CI/CD de gate consciente de IA?', anchor: '#architecture' },
        { label: '¿Qué controles concretos debes añadir?', anchor: '#concrete-checks' },
        { label: '¿Cómo evitas que se instalen paquetes alucinados?', anchor: '#dependency-hardening' },
        { label: '¿Cómo manejas las alucinaciones en el pipeline?', anchor: '#hallucination-handling' },
        { label: '¿Cómo hacer que los controles de calidad IA sean amigables para el desarrollador?', anchor: '#developer-friendly' },
        { label: '¿Cómo sabes que el quality gate funciona de verdad?', anchor: '#gate-effectiveness' },
        { label: 'Ejemplo: Extender un gate clásico para código IA', anchor: '#example' },
        { label: 'Paso a paso: ¿cómo configurar controles de calidad conscientes de IA?', anchor: '#how-to-start' },
        { label: 'Errores comunes a evitar', anchor: '#common-mistakes' },
        { label: 'Consideraciones regionales', anchor: '#regional-context' },
        { label: 'FAQ', anchor: '#faq' },
        { label: 'Lecturas relacionadas', anchor: '#related-reading' },
        { label: 'Fuentes', anchor: '#sources' },
      ],
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'Calidad de código IA en CI/CD: detectar alucinaciones y dependencias fabricadas',
        description: 'Diseña gates de calidad CI/CD para código generado por IA. Incluye detección de alucinaciones, validación de dependencias, gates de seguridad y prácticas amigables para el desarrollador.',
        datePublished: '2026-03-24',
        dateModified: '2026-12-13',
        author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
        url: 'https://www.promptquorum.com/es/prompt-engineering/build-quality-checks',
        inLanguage: 'es',
        keywords: ['gates de calidad', 'CI/CD', 'alucinaciones IA', 'revisión de código', 'escaneo de seguridad', 'validación de dependencias', 'controles de build'],
        proficiencyLevel: 'Intermediate',
        audience: { '@type': 'Audience', audienceType: 'Líderes de equipos de desarrollo e ingenieros DevOps que integran asistentes de codificación IA' },
        about: [
          { '@type': 'Thing', name: 'Calidad de código IA' },
          { '@type': 'Thing', name: 'Pipelines CI/CD' },
          { '@type': 'Thing', name: 'Detección de alucinaciones' },
        ],
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
        mentions: [
          { '@type': 'SoftwareApplication', name: 'SAST' },
          { '@type': 'SoftwareApplication', name: 'DAST' },
          { '@type': 'SoftwareApplication', name: 'Snyk' },
          { '@type': 'SoftwareApplication', name: 'Bandit' },
        ],
      },
      howToSchema: {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: 'Cómo construir controles de calidad conscientes de IA',
        inLanguage: 'es',
        step: [
          { '@type': 'HowToStep', name: 'Añadir un paso de validación de dependencias', text: 'Verifica que todos los paquetes importados realmente existen en tu gestor de paquetes. Comprueba que cada instrucción import o require se resuelve a un paquete real en npm, pip, PyPI o tu registro interno.' },
          { '@type': 'HowToStep', name: 'Escanear patrones de alucinación', text: 'Ejecuta un linter o script personalizado que compruebe cada llamada a la API contra la documentación real del SDK o servicio. Marca las llamadas a métodos o endpoints que no existen en tu base de código o versiones de SDK.' },
          { '@type': 'HowToStep', name: 'Añadir un gate centrado en seguridad', text: 'Ejecuta herramientas SAST como Bandit (Python), ESLint-Security (JavaScript) o Snyk en los archivos modificados. Escanea patrones de inyección SQL, reglas CORS demasiado amplias, credenciales hardcodeadas y deserialización insegura.' },
          { '@type': 'HowToStep', name: 'Usar validación multi-modelo para rutas críticas', text: 'Para código que toca autenticación, pagos o infraestructura, ejecuta el código a través de múltiples modelos de IA preguntando si coincide con la lógica prevista y si hay riesgos de seguridad.' },
          { '@type': 'HowToStep', name: 'Requerir revisión humana centrada en la lógica', text: 'Los gates automatizados detectan alucinaciones obvias. Los revisores de código deben verificar: ¿hace esto lo que se pretendía? ¿Se manejan los casos límite? ¿Es el enfoque apropiado para el caso de uso?' },
        ],
      },
      sections: {
        tldr: {
          id: 'key-takeaways',
          title: 'Puntos clave',
          isTldr: true,
          items: [
            'El código generado por IA introduce nuevos modos de fallo — APIs alucinadas, dependencias fabricadas y lógica que rompe los requisitos — que los gates de calidad tradicionales no estaban diseñados para detectar.',
            'Trata las alucinaciones como un riesgo estructural: asume que ocurrirán dondequiera que se permita a la IA escribir o refactorizar código, y diseña tests y políticas para detectarlas.',
            'Una arquitectura de gate consciente de IA aplica capas de controles de pre-commit, políticas a nivel de PR, análisis más profundo en CI, gates de seguridad y dependencias, y retroalimentación en tiempo de ejecución.',
            'Los controles concretos específicos para IA incluyen controles de existencia de dependencias, controles de realidad de APIs, umbrales de cobertura más altos en código nuevo y gates de seguridad más estrictos en archivos modificados por IA.',
            'Los gates amigables para el desarrollador explican los fallos claramente, diferencian advertencias de bloqueos duros, admiten excepciones documentadas y están ajustados para minimizar falsos positivos ruidosos.',
          ],
        },
        definition: {
          id: 'what-changes',
          title: '¿Qué cambia cuando la IA escribe tu código?',
          content: [
            '**Cuando la IA escribe código, los gates de calidad deben defenderse contra una nueva clase de problemas: APIs alucinadas, dependencias fabricadas y patrones que parecen correctos pero fallan en tiempo de ejecución o bajo ataque.** Esto es estructuralmente diferente de lo que lint y los tests unitarios fueron diseñados para detectar.',
            'Estos problemas aparecen en distintos lenguajes y modelos. Problemas típicos del [código generado por IA](/es/prompt-engineering/write-better-code-with-ai):',
          ],
          items: [
            '**Vulnerabilidades de seguridad:** el código generado puede contener errores explotables, sobre todo en validación de entradas, autenticación y criptografía. Un estudio académico de 2021 sobre GitHub Copilot halló vulnerables cerca del 40 % de 1.689 programas generados en escenarios relevantes para la seguridad.',
            '**Paquetes fabricados:** los modelos de lenguaje a veces recomiendan bibliotecas o nombres de paquetes que no existen en el ecosistema, abriendo la puerta a ataques de "typosquatting/slopsquatting" si los atacantes registran esos nombres más tarde.',
            '**APIs y funciones alucinadas:** los modelos pueden inventar métodos, parámetros o flags de configuración que parecen plausibles pero están ausentes de tus SDKs reales o servicios internos.',
            '**Lógica que entra en conflicto con los requisitos:** código que compila y pasa tests superficiales pero hace algo incorrecto en comparación con los requisitos originales.',
            '**Valores predeterminados inseguros:** uso de patrones inseguros como reglas CORS amplias, validación JWT permisiva, políticas de contraseñas débiles o registro de depuración de datos sensibles.',
          ],
          callouts: [
            { type: 'key-point', label: 'Datos clave', text: 'Umbral de cobertura recomendado de ≥80 % para líneas generadas por IA. Gates por capas: pre-commit → revisión de PR → CI → seguridad → monitorización en ejecución. Cero hallazgos nuevos altos o críticos en los archivos modificados.' },
            { type: 'warning', label: 'Riesgo de slopsquatting', text: 'Cuando un modelo inventa un nombre de paquete, un atacante puede registrarlo con código malicioso. Si tu equipo ejecuta npm install o pip install con ese nombre, el código puede ejecutarse en tu entorno de build. Ver también: [Inyección de prompts y seguridad](/es/prompt-engineering/prompt-injection-and-security).' },
          ],
        },
        definitionConclusion: {
          content: [
            'Los controles tradicionales (lint, tests unitarios, umbrales de cobertura) detectan algo de esto, pero no fueron diseñados para comportamiento alucinado confiado.',
          ],
        },
        hallucinations: {
          id: 'hallucination-types',
          title: '¿Qué tipos de alucinaciones deben atrapar tus gates?',
          content: [
            '**Las alucinaciones de código no son solo errores de sintaxis; incluyen fabricaciones lógicas, estructurales y a nivel de dependencias que a menudo pasan los controles superficiales.** Diseñar gates efectivos requiere entender cada categoría. Consulta también: [Alucinaciones de IA](/es/prompt-engineering/ai-hallucinations-why-ai-makes-things-up).',
            'Categorías comunes alrededor de las que diseñar:',
          ],
          items: [
            '**Alucinaciones lógicas:** algoritmos incorrectos, manejo de casos límite ausente, código de "ruta feliz" que falla con datos reales.',
            '**Errores de mapeo/tipo:** suposiciones incorrectas sobre tipos o mapeos entre objetos del dominio, que llevan a corrupción sutil de datos.',
            '**Confusión de nombres:** nombres de variables o funciones intercambiados o mal usados de formas que siguen compilando pero violan las reglas del dominio.',
            '**Alucinaciones de recursos:** uso ilimitado de memoria o CPU (por ejemplo, cargar tablas enteras en memoria), ignorando restricciones de rendimiento.',
            '**Alucinaciones de API/biblioteca:** llamadas a métodos, endpoints u opciones de configuración que no están presentes en tus versiones de bibliotecas o servicios.',
            '**Alucinaciones de seguridad:** código que parece estructurado y "bastante seguro" pero silenciosamente omite controles esenciales como autorización, saneamiento o limitación de velocidad.',
          ],
          snippets: [
            { type: 'in-one-sentence', text: 'Una alucinación de código es cualquier salida generada por IA — un nombre de paquete, método de API, flag de configuración o algoritmo — que no corresponde a nada que realmente exista o funcione en tu entorno.' },
            { type: 'in-plain-terms', text: 'Piénsalo como una IA que confiadamente te da indicaciones para una calle que no existe. Las indicaciones parecen plausibles, pero seguirlas no lleva a ningún lado — o a algún lugar peligroso.' },
          ],
          callouts: [
            { type: 'key-point', label: 'Estructural frente a sintáctico', text: 'En Python o JavaScript, una llamada a un método inexistente puede pasar el lint y fallar solo en ejecución. Los comprobadores de tipos y el lint que conoce el SDK detectan muchas de estas llamadas, pero no un valor de configuración erróneo ni un comportamiento erróneo. Por eso hacen falta capas además del lint y las pruebas unitarias.' },
          ],
        },
        hallucinationsConclusion: {
          content: [
            'Un sistema de build robusto debe asumir que estas aparecerán dondequiera que se permita a la IA escribir o refactorizar código.',
          ],
        },
        architecture: {
          id: 'architecture',
          title: '¿Cómo es una arquitectura CI/CD de gate consciente de IA?',
          content: [
            '**Los controles de calidad de build conscientes de IA deben formar un gate de múltiples etapas: filtros de pre-commit, controles de política a nivel de PR, análisis profundo en CI, y monitoreo post-despliegue.** Ninguna etapa única detecta todos los modos de fallo.',
            'Una arquitectura práctica:',
          ],
          items: [
            '**Hooks de pre-commit / locales** — Impone el formato y lint de línea base. Opcionalmente, prohíbe hacer commit directamente de grandes diffs generados por IA sin un breve resumen escrito por humanos de los cambios.',
            '**Gate de calidad de pull request** — Añade controles específicos para IA además de los normales: tests unitarios, umbrales de cobertura, estilo, análisis estático convencional, más controles conscientes de IA (detectar paquetes desconocidos o inexistentes, verificar que las APIs referenciadas existen, marcar nuevos endpoints sin tests).',
            '**Análisis CI más profundo** — Ejecuta suites de tests extendidas y tests basados en propiedades para código tocado por IA. Aplica escáneres de seguridad (SAST/DAST) con enfoque en rutas de código nuevas. Analiza la complejidad y posibles puntos calientes de rendimiento. Consulta también: [Revisión de Código con IA 2026](/es/prompt-engineering/ai-code-review).',
            '**Detección de patrones y deriva** — Compara el código nuevo con los patrones establecidos del proyecto: arquitectura, manejo de errores, registro. Marca el código que diverge fuertemente de tus modismos habituales.',
            '**Gates de seguridad y dependencias** — Requiere "cero nuevas vulnerabilidades altas o críticas" de tus herramientas de seguridad en las líneas modificadas. Bloquea los builds si las nuevas dependencias no están aprobadas, no están fijadas o provienen de fuentes sospechosas.',
            '**Monitoreo en tiempo de ejecución y retroalimentación** — Rastrea tasas de error, latencia y uso de recursos para endpoints modificados recientemente por cambios asistidos por IA. Retroalimenta los incidentes en los prompts y reglas de calidad para endurecer los gates con el tiempo.',
          ],
          callouts: [
            { type: 'pro-tip', label: 'Empieza por validar dependencias', text: 'Añade primero las comprobaciones de existencia de dependencias: son baratas y dan un sí o no claro. Que un paquete exista no lo hace seguro, así que añade después controles de antigüedad, mantenedores y lista de permitidos.' },
          ],
        },
        architectureConclusion: {
          content: [
            'Este enfoque por capas trata el código generado por IA como una categoría de riesgo de primera clase en lugar de simplemente "más código".',
          ],
        },
        concreteChecks: {
          id: 'concrete-checks',
          title: '¿Qué controles concretos debes añadir para el código generado por IA?',
          content: [
            '**Para hacer los gates de calidad conscientes de IA, añade controles explícitos para alucinaciones, fabricación de dependencias y valores predeterminados inseguros además de tus reglas existentes de tests y cobertura.**',
            'Ejemplos de políticas imponibles:',
          ],
          items: [
            '**Tests y cobertura** — Cobertura mínima para líneas nuevas o modificadas (por ejemplo, ≥80%). Tests obligatorios para todos los nuevos endpoints públicos, trabajos en segundo plano o funciones exportadas.',
            '**Gates de seguridad** — Sin nuevos hallazgos altos/críticos de SAST o escáneres de dependencias en código modificado. Requiere revisión manual para código generado por IA que toca autenticación, pagos, características de administración o datos personales.',
            '**Controles de sanidad de dependencias** — Los nuevos paquetes deben existir en el registro objetivo y cumplir señales mínimas de madurez (descargas, estrellas, última fecha de publicación) a menos que estén explícitamente en la lista blanca.',
            '**Controles de realidad de APIs** — Análisis estático para asegurar que todos los métodos y endpoints invocados existen en tu base de código o SDK documentado.',
            '**Controles de patrones y rendimiento** — Impone envoltorios estándar de manejo de errores y registro. Marca las funciones recién añadidas con complejidad inusualmente alta o patrones obvios O(n²)/O(n³) en rutas de datos grandes.',
          ],
          callouts: [
            { type: 'best-practice', label: 'Umbral de cobertura', text: 'Aplica un umbral de cobertura más estricto a las líneas generadas por IA que al código heredado. Un 60 % puede ser aceptable en código heredado; el código nuevo generado por IA debería alcanzar ≥80 % antes del merge.' },
          ],
        },
        concreteChecksConclusion: {
          content: [
            'Muchos de estos pueden implementarse como "política como código" en tu sistema CI, linters personalizados o plugins especializados.',
          ],
        },
        dependencyHardening: {
          id: 'dependency-hardening',
          title: '¿Cómo evitas que se instalen paquetes alucinados?',
          content: [
            '**Comprobar que un paquete existe no basta, porque un atacante puede registrar un nombre alucinado antes de que lo instales.** Un estudio de USENIX Security 2025 con 576.000 muestras de código Python y JavaScript halló que el 19,7 % de los paquetes recomendados no existían (de media, al menos un 5,2 % en modelos comerciales y un 21,7 % en modelos de código abierto), y el 43 % de los nombres alucinados vueltos a probar reaparecieron en las 10 repeticiones.',
          ],
          items: [
            '**Comprueba más que la existencia:** revisa fecha de publicación, historial de descargas, mantenedores y repositorio antes de aprobar un paquete nuevo.',
            '**Instala desde un lockfile:** usa `npm ci` o `pip install --require-hashes` para que la CI instale solo lo revisado.',
            '**Restringe las fuentes:** usa una lista de permitidos o un proxy de registro privado.',
            '**Limita los scripts de instalación:** si el proyecto lo permite, instala con `npm ci --ignore-scripts`.',
            '**Prueba paquetes nuevos de forma aislada:** en un entorno sin credenciales de producción.',
          ],
        },

        hallucinationHandling: {
          id: 'hallucination-handling',
          title: '¿Cómo manejas las alucinaciones explícitamente en el pipeline?',
          content: [
            '**Las alucinaciones son una clase de defecto estructural, no errores temporales; tu sistema de build debe asumir que ocurren y centrarse en la detección y contención.**',
            'Estrategias prácticas:',
          ],
          items: [
            '**Verificación basada en ejecución** — No te fíes solo de la compilación. Ejecuta tests dirigidos que estresen el código generado por IA con casos límite, entradas no válidas y datos aleatorizados.',
            '**Anclaje con contexto real** — Cuando uses IA para proponer cambios, proporciona esquemas reales, especificaciones de APIs y archivos de configuración como contexto.',
            '**Análisis estático híbrido + IA** — Combina el análisis estático convencional con revisión basada en IA. Las herramientas estáticas son buenas en análisis de flujo de datos; los revisores de IA son buenos para leer la intención y detectar discordancias de requisitos de alto nivel.',
            '**Verificación cruzada multi-modelo** — Para cambios importantes, haz que un modelo genere código y un modelo diferente lo revise. Las áreas donde los revisores no están de acuerdo o expresan baja confianza pueden marcarse para atención humana.',
            '**Listas negras de alucinaciones y reglas** — A medida que descubres patrones recurrentes alucinados — nombres de paquetes falsos, flags inventados, endpoints inventados — codifícalos como reglas explícitas.',
          ],
          callouts: [
            { type: 'warning', label: 'Compilar no es ser correcto', text: 'Una función generada por IA puede compilar, pasar todas las pruebas existentes y aun así implementar mal un requisito. Prueba cada ruta nueva con al menos un test que fallaría si la lógica estuviera invertida o ligeramente mal.' },
          ],
        },
        hallucinationHandlingConclusion: {
          content: [
            'Al tratar las alucinaciones como una clase esperada de defecto, puedes diseñar tests y gates que detecten más de ellas.',
          ],
        },
        developerFriendly: {
          id: 'developer-friendly',
          title: '¿Cómo hacer que los controles de calidad IA sean amigables para el desarrollador?',
          content: [
            '**Los gates de calidad solo funcionan si los desarrolladores confían en ellos; los controles conscientes de IA deben ser transparentes, explicar los fallos claramente y evitar los falsos positivos ruidosos.**',
            'Directrices:',
          ],
          items: [
            '**Explica el "por qué" de cada fallo** — Los mensajes de error deben mostrar exactamente qué línea o paquete violó qué regla, e idealmente enlazar a documentación sobre cómo solucionarlo o anularlo.',
            '**Diferencia los bloqueos duros de las advertencias** — Para nuevas reglas, empieza en modo de "advertencia" para recopilar datos y reducir la frustración; promueve a "bloqueo" solo cuando la relación señal-ruido sea aceptable.',
            '**Permite excepciones documentadas** — Algunos cambios generados por IA serán conscientemente arriesgados o inusuales. Proporciona un mecanismo de excepción documentado para que los equipos puedan continuar cuando sea apropiado mientras dejan un rastro de auditoría.',
            '**Mide los falsos positivos e itera** — Rastrea con qué frecuencia un gate bloquea cambios válidos o fuerza trabajo innecesario. Ajusta los umbrales, refina las reglas o reduce el alcance donde sea necesario.',
            '**Expone dashboards específicos para IA** — Muestra cuántos problemas se detectaron relacionados con código generado por IA, cuántas vulnerabilidades se evitaron y con qué frecuencia se bloquearon dependencias alucinadas.',
          ],
          callouts: [
            { type: 'pro-tip', label: 'Primero en modo aviso', text: 'Introduce cada gate nuevo en modo aviso durante al menos un sprint antes de hacerlo bloqueante. Así mides la relación señal-ruido y generas confianza.' },
          ],
        },
        developerFriendlyConclusion: {
          content: [
            'Un buen pipeline consciente de IA se siente como una red de seguridad, no como un curso de obstáculos arbitrario.',
          ],
        },
        gateEffectiveness: {
          id: 'gate-effectiveness',
          title: '¿Cómo sabes que el quality gate funciona de verdad?',
          content: [
            '**Un gate funciona cuando un control fallido detiene realmente el merge y los desarrolladores siguen confiando en sus hallazgos.** Verifica ambas cosas y repítelo tras cambiar el pipeline.',
          ],
          items: [
            '**Haz vinculante el fallo:** exige los controles en la protección de rama; un panel por sí solo no detiene nada.',
            '**Rompe una regla a propósito:** abre un pull request de prueba con un paquete inventado y confirma que no se puede fusionar.',
            '**Muestrea los hallazgos:** etiquétalos cada semana como correctos o falsos, por separado en cada gate.',
            '**Que bloqueen los controles deterministas:** mantén los comentarios de IA como orientativos hasta medirlos; el modelo revisor puede repetir los errores del generador.',
            '**Sigue los defectos que se escapan:** tras un fallo en producción, añade la prueba o regla que lo habría detectado.',
            '**Evalúa también las funciones LLM:** si tu producto llama a un modelo, ejecuta en CI un conjunto fijo de evaluación con tus umbrales.',
          ],
        },

        example: {
          id: 'example',
          title: 'Ejemplo: Extender un gate clásico para código generado por IA',
          content: [
            '**Puedes evolucionar un gate existente de "tests + cobertura + lint" a un gate consciente de IA añadiendo controles dirigidos encima.** No se requiere reconstruir el pipeline completo.',
            'Gate de línea base:',
          ],
          items: [
            'Ejecutar tests unitarios.',
            'Imponer la cobertura general mínima.',
            'Ejecutar linters y formatters.',
          ],
        },
        exampleExtension: {
          content: ['Extensión consciente de IA:'],
          items: [
            '**Cobertura de código nuevo/modificado:** requiere un umbral de cobertura más alto para las nuevas líneas que para el código legacy.',
            '**Control de dependencias:** falla si un nuevo paquete es desconocido, no aprobado o obviamente sospechoso.',
            '**Control de realidad de APIs:** escanea llamadas a funciones o endpoints que no existen en tu base de código o versiones oficiales del SDK.',
            '**Escaneo de seguridad:** requiere cero hallazgos altos/críticos en los archivos modificados.',
            '**Etiqueta de revisión manual:** si la IA contribuyó más de N líneas en un archivo, requiere aprobación explícita de un desarrollador senior antes del merge.',
          ],
        },
        exampleConclusion: {
          content: ['Este enfoque evita una reconstrucción completa de tu proceso mientras se dirige directamente a los riesgos específicos de la IA.'],
        },
        howToStart: {
          id: 'how-to-start',
          title: 'Paso a paso: ¿cómo configurar controles de calidad conscientes de IA?',
          numberedItems: [
            '**Añade un paso de validación de dependencias: verifica que todos los paquetes importados existan en tu gestor de paquetes.** Antes de ejecutar los tests, confirma que cada paquete mencionado en las instrucciones `import` o `require` existe en npm, pip, PyPI o tu registro interno. Las alucinaciones de IA a menudo inventan nombres de paquetes que suenan plausibles.',
            '**Escanea patrones comunes de alucinación: APIs inexistentes, funciones con firmas incorrectas y flags de configuración fabricados.** Ejecuta un linter o script personalizado que compruebe si cada llamada a la API coincide con la documentación real del SDK o servicio.',
            '**Añade un gate centrado en seguridad: SAST más controles explícitos para vulnerabilidades comunes en código IA.** Usa herramientas como Bandit (Python), ESLint-Security (JavaScript) o Snyk. También escanea: patrones de inyección SQL, reglas CORS demasiado amplias, credenciales hardcodeadas, deserialización insegura.',
            '**Usa validación de código multi-modelo para rutas críticas (auth, pagos, infraestructura).** Antes del merge, ejecuta tu código a través de múltiples modelos de IA preguntando "¿Este código coincide con la lógica prevista? ¿Hay riesgos de seguridad?" Marca las divergencias.',
            '**Requiere revisión humana del código centrada en la lógica frente a la sintaxis.** Los gates automatizados detectan alucinaciones obvias. Los revisores de código deben verificar: ¿hace esto lo que se pretendía? ¿Se manejan los casos límite? ¿Es el enfoque apropiado para el caso de uso?',
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: 'Errores comunes a evitar',
          mistakes: [
            { mistake: 'Tratar el código generado por IA como equivalente al código escrito por humanos en riesgo de calidad', problem: 'Los umbrales estándar de lint y tests unitarios están calibrados para código escrito y revisado por humanos. El código generado por IA puede pasar todos los gates tradicionales mientras contiene APIs alucinadas, paquetes fabricados y lógica silenciosamente incorrecta.', fix: 'Aplica un nivel de riesgo separado para el código generado o modificado por IA. Usa umbrales de cobertura más estrictos (≥80% para nuevas líneas), requiere escaneos de seguridad en todos los archivos tocados por IA y añade controles de existencia de dependencias.' },
            { mistake: 'Confiar en la compilación como prueba de corrección', problem: 'Un build correcto demuestra poco: el código generado por IA puede llamar a métodos que no existen (sobre todo en lenguajes de tipado dinámico), importar paquetes sin revisar o implementar lógica que incumple los requisitos. Compilar es necesario, pero no suficiente.', fix: 'Añade validación en tiempo de ejecución: tests basados en propiedades, tests de casos límite y tests de integración que fallarían si la lógica fuera sutilmente incorrecta.' },
            { mistake: 'No comprobar si los paquetes sugeridos realmente existen en el registro', problem: 'Los modelos de lenguaje frecuentemente inventan nombres de paquetes plausibles cuando no conocen el correcto. Los desarrolladores que ejecutan npm install o pip install en un nombre alucinado pueden instalar un paquete malicioso registrado más tarde por un atacante (slopsquatting).', fix: 'Ejecuta un paso de validación de dependencias que llame a la API del registro npm/PyPI/Maven para cada nueva importación de paquete. Falla el build si el paquete no se puede resolver o no tiene historial de publicación.' },
            { mistake: 'Iniciar nuevos gates en modo de bloqueo sin datos', problem: 'Un nuevo gate introducido como bloqueo duro encontrará falsos positivos, creando fricción y erosionando la confianza de los desarrolladores.', fix: 'Ejecuta cada nuevo gate en modo de advertencia durante al menos un sprint. Mide la relación señal-ruido y solo promueve a bloqueo una vez que el gate sea demostrablemente fiable.' },
            { mistake: 'Omitir dashboards y métricas específicas para IA', problem: 'Sin visibilidad sobre cuántos problemas relacionados con alucinaciones se detectaron, los equipos no pueden justificar la sobrecarga de los gates conscientes de IA ni ajustarlos efectivamente.', fix: 'Instrumenta tu CI para etiquetar los problemas por categoría. Expone un resumen semanal de problemas detectados por categoría.' },
          ],
        },
        regionalContext: {
          id: 'regional-context',
          title: 'Consideraciones regionales para la calidad del código IA',
          content: [
            '**Qué controles de IA debes ejecutar depende de tu región, sector y datos.** Las notas siguientes son una visión general y no asesoramiento legal.',
          ],
          items: [
            '**UE (RGPD / NIS2):** el artículo 25 del RGPD exige protección de datos desde el diseño y por defecto; revisar y probar el código que trata datos personales ayuda a demostrarlo. NIS2 incluye la seguridad de la cadena de suministro entre las medidas de gestión de riesgos para entidades esenciales e importantes, aplicada mediante leyes nacionales.',
            '**Estados Unidos (SOC 2 / FedRAMP):** las auditorías SOC 2 examinan los controles de gestión de cambios, así que conserva una revisión humana trazable de los cambios generados por IA. FedRAMP tiene requisitos propios de escaneo de vulnerabilidades e inventario; comprueba la línea base aplicable a tu servicio.',
            '**Japón (AI Guidelines for Business del METI y el MIC, publicadas por primera vez en 2024):** son directrices no vinculantes y basadas en riesgos. Documentar cómo revisas el código generado por IA encaja con ese enfoque.',
            '**China (Ley de ciberseguridad / Ley de seguridad de datos / PIPL):** estas leyes regulan cómo los sistemas tratan datos en China, lo haya escrito una persona o un modelo. Consulta localmente qué obligaciones de revisión se aplican.',
          ],
        },
        faqSection: {
          id: 'faq',
          title: 'Preguntas frecuentes',
          faqs: [
            { q: '¿Qué es un control de calidad de build consciente de IA?', a: 'Un control de calidad de build consciente de IA es un gate CI/CD diseñado para detectar modos de fallo específicos del código generado por IA: APIs alucinadas, nombres de paquetes fabricados y errores lógicos que compilan pero violan los requisitos.' },
            { q: '¿En qué se diferencia el código generado por IA del código escrito por humanos en riesgo de calidad?', a: 'El código generado por IA introduce modos de fallo estructurales que el código escrito por humanos raramente muestra: nombres de paquetes inventados, llamadas a métodos ausentes de tus versiones de SDK, y código que satisface tests superficiales mientras implementa incorrectamente los requisitos.' },
            { q: '¿Cómo detecto nombres de paquetes alucinados en mi pipeline CI/CD?', a: 'Añade un paso de validación de dependencias que compruebe si cada paquete importado realmente existe en tu registro objetivo antes de ejecutar los tests. Los paquetes que no se pueden resolver o no tienen historial de publicación deben fallar el build inmediatamente.' },
            { q: '¿Qué controles de seguridad debo añadir para el código generado por IA?', a: 'Ejecuta herramientas SAST como Bandit (Python), ESLint-Security (JavaScript) o Snyk en cada archivo modificado. Requiere cero nuevos hallazgos altos o críticos en rutas de código modificadas por IA.' },
            { q: '¿Una API alucinada es lo mismo que un error en tiempo de ejecución?', a: 'Una API alucinada es un método, parámetro u opción de configuración que un modelo inventa y que no existe en tu SDK o servicio. En código de tipado dinámico puede parecer correcta, pasar el lint y fallar solo al ejecutarse esa línea. El error en ejecución es el síntoma; la detección de alucinaciones busca la causa antes en el pipeline.' },
            { q: '¿Puedo usar herramientas de IA para revisar código generado por IA?', a: 'Sí. La verificación cruzada multi-modelo es un patrón efectivo: un modelo genera código, un modelo diferente lo revisa. Esto funciona mejor en rutas de riesgo crítico como autenticación, procesamiento de pagos o configuración de infraestructura.' },
            { q: '¿Cómo introduzco controles de calidad conscientes de IA sin ralentizar a mi equipo?', a: 'Empieza todas las nuevas reglas en modo de advertencia para recopilar datos antes de bloquear los merges. Permite excepciones documentadas para que los equipos puedan continuar en casos inusuales pero válidos mientras dejan un rastro de auditoría.' },
            { q: '¿Qué es el slopsquatting y por qué es peligroso?', a: 'El slopsquatting ocurre cuando un modelo de IA inventa un nombre de paquete que suena plausible pero no existe en ningún registro. Si un atacante registra más tarde ese nombre con código malicioso, cualquier desarrollador que lo instale ejecuta el payload del atacante.' },
            { q: '¿Cómo gestionan las herramientas de revisión de código con IA los falsos positivos y las alucinaciones?', a: 'Los enfoques habituales son dar más contexto del repositorio al revisor, confirmar los hallazgos con pruebas o análisis estático antes de que bloqueen un merge y recoger la opinión de los desarrolladores sobre comentarios erróneos. Las herramientas difieren, así que mide con tus propios pull requests: etiqueta una muestra de comentarios como correctos o erróneos y mantén los comentarios de IA como orientativos hasta que la tasa de error sea aceptable.' },
            { q: '¿Cómo configuro quality gates en CI/CD que bloqueen código de IA defectuoso antes del merge?', a: 'Ejecuta en cada pull request pruebas, SAST y una comprobación de dependencias, marca esos jobs como comprobaciones obligatorias en la rama protegida y exige aprobación humana para cambios de autenticación, pagos e infraestructura. Después demuestra que funciona: abre un pull request de prueba con un nombre de paquete inventado a propósito y confirma que el merge queda bloqueado. Si tu producto llama a un modelo de lenguaje, ejecuta además un conjunto fijo de evaluación en CI con umbrales definidos por ti.' },
            { q: '¿Qué normas de protección de datos se aplican al código generado por IA?', a: 'Las normas se aplican a los datos personales que trata tu software, lo haya escrito quien lo haya escrito. Según el artículo 25 del RGPD (protección de datos desde el diseño), incorpora salvaguardas adecuadas y revisa y prueba el código de IA que toca datos personales como cualquier otro. Comprueba también qué código y datos envía tu asistente de programación a su proveedor. Es información general, no asesoramiento legal.' },
            { q: '¿Puede usar estos controles un equipo pequeño sin especialistas en seguridad?', a: 'Sí, empezando poco a poco: añade primero una comprobación de dependencias y una herramienta SAST, hazlas obligatorias en los pull requests cuando los falsos positivos sean aceptables y pide que una segunda persona revise los cambios de autenticación, pagos y datos personales. Añade más gates solo cuando puedas mantenerlos.' },
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Lecturas relacionadas',
          items: [
            '[Escribe mejor código con IA](/es/prompt-engineering/write-better-code-with-ai) — cómo estructurar prompts para la generación de código que produce salida revisable',
            '[Revisión de código IA: herramientas y verificación](/es/prompt-engineering/ai-code-review) — usar IA para revisar la calidad del código y la seguridad',
            '[¿Qué es el prompt engineering?](/es/prompt-engineering/what-is-prompt-engineering) — principios fundamentales para la salida fiable de IA',
            '[Inyección de prompts y seguridad](/es/prompt-engineering/prompt-injection-and-security) — patrones de ataque que afectan los pipelines de desarrollo asistido por IA',
            '[Alucinaciones de IA: cómo detenerlas](/es/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — técnicas para reducir alucinaciones en salidas de IA generadas',
            '[Cómo evaluar la calidad del prompt](/es/prompt-engineering/how-to-evaluate-prompt-quality) — marcos de evaluación aplicables a la calidad de generación de código',
          ],
        },
        sources: {
          id: 'sources',
          title: 'Fuentes',
          items: [
            '[OWASP Top 10 para aplicaciones LLM](https://owasp.org/www-project-top-10-for-large-language-model-applications/) — OWASP, 2025. Riesgos de seguridad específicos para código generado por LLM y desarrollo asistido por IA.',
            '[Documentación de GitHub CodeQL](https://codeql.github.com/docs/) — GitHub. Motor de análisis estático usado para escaneo de seguridad de rutas de código modificadas por IA.',
            '[Spracklen et al., "We Have a Package for You!"](https://arxiv.org/abs/2406.10279) — USENIX Security 2025.',
            '[Veracode 2025 GenAI Code Security Report](https://www.veracode.com/blog/genai-code-security-report/) — Veracode, 2025.',
            '[Pearce et al., "Asleep at the Keyboard?"](https://arxiv.org/abs/2108.09293) — 2021.',
            '[Snyk: Slopsquatting Mitigation Strategies](https://snyk.io/articles/slopsquatting-mitigation-strategies/) — Snyk.',
            '[NIST AI Risk Management Framework (AI RMF 1.0)](https://airc.nist.gov/Home) — NIST, 2023. Marco para gestionar riesgos de sistemas de IA incluyendo calidad de código y gobernanza.',
          ],
        },
      },
    },
    ar: {
      freshness_tier: 'semi_annual',
      next_refresh_due: '2027-06-13',
      theme: 'Fundamentals',
      designSkin: 'hub',
      heroImage: '/images/build-quality-checks-overview-hero-ar.webp',
      title: 'جودة كود الذكاء الاصطناعي في ⁨CI/CD⁩: كشف الهلوسة والتبعيات المختلَقة',
      seoTitle: 'جودة كود الذكاء الاصطناعي: كشف الهلوسة في ⁨CI/CD⁩',
      metaDescription: 'أضف بوابات جودة بالذكاء الاصطناعي إلى خط أنابيب ⁨CI/CD⁩: التحقق من التبعيات وتحقق من ⁨APIs⁩ وكشف ⁨slopsquatting⁩ ومراجعة متعددة النماذج.',
      ogTitle: '3 طرق يكسر فيها الكود المولَّد بالذكاء الاصطناعي CI/CD — وكيفية إصلاحه',
      ogDescription: 'قد يبدو الكود المولَّد بالذكاء الاصطناعي سليمًا وهو يستخدم حزمًا أو APIs غير موجودة. قد لا تكتشف الاختبارات التقليدية ذلك. تعلَّم كيفية بناء بوابات تكتشف المزيد منه.',
      twitterTitle: 'هل يكتشف CI/CD هلوسة الذكاء الاصطناعي؟ إليك ما تضيفه',
      twitterDescription: 'قد يُهلوِس الكود المولَّد بالذكاء الاصطناعي حزمًا وAPIs ومنطقًا، وقد لا يلتقطه CI/CD. أضف هذه البوابات. إطار عمل + قائمة تحقق.',
      intro: '**قد يفشل الكود المولَّد بالذكاء الاصطناعي بطرق لا تكشفها بوابات الجودة التقليدية: وجد اختبار Veracode لعام 2025 على أكثر من 100 نموذج ثغرات أمنية في 45% من عينات الكود المولَّدة، ووجدت دراسة قُدِّمت في USENIX Security 2025 أن 19.7% من الحزم التي أوصت بها النماذج المختبَرة غير موجودة.** لإبقاء هذه الهلوسة خارج الإنتاج، يجب أن تتطور بوابات جودة البناء من بوابات "اختبارات + تغطية" العامة إلى خطوط أنابيب واعية بالذكاء الاصطناعي تكتشف APIs غير واقعية وتبعيات مزيفة ومنطقًا واثقًا لكنه خاطئ قبل الدمج.',
      publishDate: '2026-03-24',
      dateModified: '2026-12-13',
      readTime: '١٢ دقيقة للقراءة',
      educationalLevel: 'متوسط',
      audience: 'قادة فرق التطوير ومهندسو DevOps الذين يدمجون مساعدي البرمجة بالذكاء الاصطناعي في خطوط أنابيب CI/CD للإنتاج',
      primaryTerm: 'بوابات جودة كود الذكاء الاصطناعي',
      aboutTopics: ['أمان CI/CD', 'هلوسة كود الذكاء الاصطناعي', 'التحقق من التبعيات'],
      toc: [
        { label: 'النقاط الرئيسية', anchor: '#key-takeaways' },
        { label: 'ما الذي يتغير حين يكتب الذكاء الاصطناعي كودك؟', anchor: '#what-changes' },
        { label: 'ما أنواع الهلوسة التي يجب أن تلتقطها بواباتك؟', anchor: '#hallucination-types' },
        { label: 'كيف تبدو بنية CI/CD البوابة الواعية بالذكاء الاصطناعي؟', anchor: '#architecture' },
        { label: 'ما البوابات المحددة التي يجب إضافتها؟', anchor: '#concrete-checks' },
        { label: 'كيف تمنع تثبيت الحزم المُهلوَسة؟', anchor: '#dependency-hardening' },
        { label: 'كيف تتعامل مع الهلوسة في خط الأنابيب؟', anchor: '#hallucination-handling' },
        { label: 'كيف تجعل بوابات جودة الذكاء الاصطناعي صديقة للمطور؟', anchor: '#developer-friendly' },
        { label: 'كيف تعرف أن بوابة الجودة تعمل فعلًا؟', anchor: '#gate-effectiveness' },
        { label: 'مثال: توسيع بوابة كلاسيكية لكود الذكاء الاصطناعي', anchor: '#example' },
        { label: 'خطوة بخطوة: كيفية إعداد بوابات جودة واعية بالذكاء الاصطناعي؟', anchor: '#how-to-start' },
        { label: 'الأخطاء الشائعة', anchor: '#common-mistakes' },
        { label: 'الاعتبارات الإقليمية', anchor: '#regional-context' },
        { label: 'الأسئلة الشائعة', anchor: '#faq' },
        { label: 'قراءة ذات صلة', anchor: '#related-reading' },
        { label: 'المصادر', anchor: '#sources' },
      ],
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'جودة كود الذكاء الاصطناعي في CI/CD: كشف الهلوسة والتبعيات المختلَقة',
        description: 'صمِّم بوابات جودة CI/CD للكود المولَّد بالذكاء الاصطناعي. يشمل كشف الهلوسة والتحقق من التبعيات وبوابات الأمان والممارسات الصديقة للمطور.',
        datePublished: '2026-03-24',
        dateModified: '2026-12-13',
        author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
        url: 'https://www.promptquorum.com/ar/prompt-engineering/build-quality-checks',
        inLanguage: 'ar',
        keywords: ['بوابات الجودة', 'CI/CD', 'هلوسة الذكاء الاصطناعي', 'مراجعة الكود', 'فحص الأمان', 'التحقق من التبعيات', 'بوابات البناء'],
        proficiencyLevel: 'Intermediate',
        audience: { '@type': 'Audience', audienceType: 'قادة فرق التطوير ومهندسو DevOps الذين يدمجون مساعدي البرمجة بالذكاء الاصطناعي' },
        about: [
          { '@type': 'Thing', name: 'جودة كود الذكاء الاصطناعي' },
          { '@type': 'Thing', name: 'خطوط أنابيب CI/CD' },
          { '@type': 'Thing', name: 'كشف الهلوسة' },
        ],
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
        mentions: [
          { '@type': 'SoftwareApplication', name: 'SAST' },
          { '@type': 'SoftwareApplication', name: 'DAST' },
          { '@type': 'SoftwareApplication', name: 'Snyk' },
          { '@type': 'SoftwareApplication', name: 'Bandit' },
        ],
      },
      howToSchema: {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: 'كيفية بناء بوابات جودة واعية بالذكاء الاصطناعي',
        inLanguage: 'ar',
        step: [
          { '@type': 'HowToStep', name: 'إضافة خطوة التحقق من التبعيات', text: 'تحقق من وجود جميع الحزم المستوردة فعليًا في مدير الحزم. تأكد من حل كل عبارة import أو require إلى حزمة حقيقية في npm أو pip أو PyPI أو سجلك الداخلي.' },
          { '@type': 'HowToStep', name: 'فحص أنماط الهلوسة', text: 'شغِّل linter أو script مخصصًا يتحقق من كل استدعاء API مقابل وثائق SDK أو الخدمة الفعلية. ضَعْ علامة على استدعاءات المناهج أو نقاط النهاية الغائبة عن قاعدة كودك أو إصدارات SDK.' },
          { '@type': 'HowToStep', name: 'إضافة بوابة متمركزة على الأمان', text: 'شغِّل أدوات SAST مثل Bandit (Python) وESLint-Security (JavaScript) أو Snyk على الملفات المعدَّلة. افحص أنماط حقن SQL وقواعد CORS الواسعة جدًا وبيانات الاعتماد المُشفَّرة والتحلل غير الآمن.' },
          { '@type': 'HowToStep', name: 'استخدام التحقق متعدد النماذج للمسارات الحرجة', text: 'للكود الذي يلمس المصادقة والمدفوعات أو البنية التحتية، شغِّل الكود عبر نماذج ذكاء اصطناعي متعددة سائلًا ما إذا كان يتطابق مع المنطق المقصود وما إذا كانت هناك مخاطر أمان.' },
          { '@type': 'HowToStep', name: 'اشتراط مراجعة بشرية متمركزة على المنطق', text: 'البوابات الآلية تكتشف الهلوسة الواضحة. المراجعون البشريون يجب أن يتحققوا: هل يفعل هذا ما أُريد به؟ هل تُعالَج الحالات الحافة؟ هل النهج مناسب لحالة الاستخدام؟' },
        ],
      },
      sections: {
        tldr: {
          id: 'key-takeaways',
          title: 'النقاط الرئيسية',
          isTldr: true,
          items: [
            'يُدخِل الكود المولَّد بالذكاء الاصطناعي أنماط فشل جديدة — APIs مُهلوَسة وتبعيات مختلَقة ومنطق يكسر المتطلبات — لم تُصمَّم بوابات الجودة التقليدية لكشفها.',
            'عامِل الهلوسة كمخاطرة هيكلية: افترض أنها ستحدث في أي مكان يُسمَح فيه للذكاء الاصطناعي بكتابة الكود أو إعادة هيكلته، وصمِّم الاختبارات والسياسات لكشفها.',
            'بنية البوابة الواعية بالذكاء الاصطناعي تُطبِّق طبقات من بوابات pre-commit وسياسات على مستوى PR وتحليل أعمق في CI وبوابات الأمان والتبعيات وتغذية راجعة في وقت التشغيل.',
            'البوابات المحددة للذكاء الاصطناعي تشمل فحوصات وجود التبعيات وفحوصات واقعية للAPIs وعتبات تغطية أعلى في الكود الجديد وبوابات أمان أكثر صرامة في الملفات المعدَّلة بالذكاء الاصطناعي.',
            'البوابات الصديقة للمطور تشرح الإخفاقات بوضوح وتُفرِّق بين التحذيرات والحجب الصارم وتسمح بالاستثناءات الموثَّقة ومضبوطة لتقليل النتائج الإيجابية الكاذبة الصاخبة.',
          ],
        },
        definition: {
          id: 'what-changes',
          title: 'ما الذي يتغير حين يكتب الذكاء الاصطناعي كودك؟',
          content: [
            '**حين يكتب الذكاء الاصطناعي الكود، يجب أن تدافع بوابات الجودة ضد فئة جديدة من المشكلات: APIs مُهلوَسة وتبعيات مختلَقة وأنماط تبدو صحيحة لكنها تفشل في وقت التشغيل أو تحت الهجوم.** هذا مختلف هيكليًا عما صُمِّم lint واختبارات الوحدة لكشفه.',
            'تظهر هذه المشكلات في لغات ونماذج مختلفة. من المشكلات المعتادة في [الكود المولَّد بالذكاء الاصطناعي](/ar/prompt-engineering/write-better-code-with-ai):',
          ],
          items: [
            '**ثغرات أمنية:** قد يحتوي الكود المولَّد على أخطاء قابلة للاستغلال، خصوصًا في التحقق من المدخلات والمصادقة والتشفير. وجدت دراسة أكاديمية لعام 2021 حول GitHub Copilot أن نحو 40% من 1,689 برنامجًا مولَّدًا في سيناريوهات حساسة أمنيًا كانت معرَّضة للثغرات.',
            '**الحزم المختلَقة:** تُوصي النماذج اللغوية أحيانًا بمكتبات أو أسماء حزم غير موجودة في النظام البيئي، مما يفتح الباب لهجمات "typosquatting/slopsquatting" إذا سجَّل المهاجمون تلك الأسماء لاحقًا.',
            '**APIs ودوال مُهلوَسة:** يمكن للنماذج اختراع مناهج أو معاملات أو أعلام تكوين تبدو معقولة لكنها غائبة عن SDKs الفعلية أو خدماتك الداخلية.',
            '**منطق يتعارض مع المتطلبات:** كود يُصرَّف ويجتاز اختبارات سطحية لكن يفعل شيئًا خاطئًا مقارنةً بالمتطلبات الأصلية.',
            '**قيم افتراضية غير آمنة:** استخدام أنماط غير آمنة مثل قواعد CORS الواسعة والتحقق الأذوني من JWT وسياسات كلمات المرور الضعيفة أو تسجيل البيانات الحساسة للتصحيح.',
          ],
          callouts: [
            { type: 'key-point', label: 'حقائق سريعة', text: 'يُوصى بعتبة تغطية ≥80% للأسطر المولَّدة بالذكاء الاصطناعي. بوابات متعددة الطبقات: pre-commit ← مراجعة PR ← CI ← الأمان ← مراقبة وقت التشغيل. لا نتائج جديدة عالية أو حرجة في الملفات المعدَّلة.' },
            { type: 'warning', label: 'خطر slopsquatting', text: 'عندما يخترع النموذج اسم حزمة، قد يسجّله مهاجم بكود خبيث. إذا شغّل فريقك npm install أو pip install على ذلك الاسم فقد يُنفَّذ الكود في بيئة البناء. انظر أيضًا: [حقن الموجّهات والأمان](/ar/prompt-engineering/prompt-injection-and-security).' },
          ],
        },
        definitionConclusion: {
          content: [
            'البوابات التقليدية (lint واختبارات الوحدة وعتبات التغطية) تكتشف بعض هذا، لكنها لم تُصمَّم للسلوك الهالوسي الواثق.',
          ],
        },
        hallucinations: {
          id: 'hallucination-types',
          title: 'ما أنواع الهلوسة التي يجب أن تلتقطها بواباتك؟',
          content: [
            '**هلوسات الكود ليست مجرد أخطاء نحوية؛ تشمل اختلاقات منطقية وهيكلية وعلى مستوى التبعيات كثيرًا ما تجتاز الفحوصات السطحية.** تصميم بوابات فعَّالة يتطلب فهم كل فئة. انظر أيضًا: [هلوسات الذكاء الاصطناعي](/ar/prompt-engineering/ai-hallucinations-why-ai-makes-things-up).',
            'الفئات الشائعة التي تُصمَّم البوابات حولها:',
          ],
          items: [
            '**هلوسات منطقية:** خوارزميات خاطئة وغياب معالجة الحالات الحافة وكود "المسار السعيد" الذي يفشل مع البيانات الحقيقية.',
            '**أخطاء التعيين/النوع:** افتراضات خاطئة حول الأنواع أو التعيينات بين كائنات المجال، مما يؤدي إلى تلف بيانات دقيق.',
            '**ارتباك الأسماء:** أسماء متغيرات أو دوال متبادلة أو مستخدمة خاطئة بطرق لا تزال تُصرَّف لكن تنتهك قواعد المجال.',
            '**هلوسات الموارد:** استخدام غير محدود للذاكرة أو المعالج (مثلًا تحميل جداول كاملة في الذاكرة)، متجاهلًا قيود الأداء.',
            '**هلوسات API/المكتبة:** استدعاءات لمناهج أو نقاط نهاية أو خيارات تكوين غير موجودة في إصدارات مكتباتك أو خدماتك.',
            '**هلوسات الأمان:** كود يبدو منظمًا و"آمنًا إلى حد ما" لكن يُهمِل بصمت فحوصات ضرورية مثل التفويض والتعقيم أو تحديد المعدل.',
          ],
          snippets: [
            { type: 'in-one-sentence', text: 'هلوسة الكود هي أي مخرجات مولَّدة بالذكاء الاصطناعي — اسم حزمة أو منهج API أو علم تكوين أو خوارزمية — لا يقابله شيء موجود فعليًا أو يعمل في بيئتك.' },
            { type: 'in-plain-terms', text: 'فكِّر فيه كذكاء اصطناعي يعطيك بثقة اتجاهات لشارع غير موجود. الاتجاهات تبدو معقولة، لكن اتباعها لا يصل إلى أي مكان — أو إلى مكان خطير.' },
          ],
          callouts: [
            { type: 'key-point', label: 'بنيوي مقابل نحوي', text: 'في Python أو JavaScript، قد يجتاز استدعاء منهج غير موجود فحص lint ثم يفشل وقت التشغيل فقط. تكشف أدوات فحص الأنواع وlint المدرك لـ SDK كثيرًا من هذه الاستدعاءات، لكنها لا تكشف قيمة تكوين خاطئة أو سلوكًا خاطئًا. لذلك تحتاج إلى طبقات تتجاوز lint واختبارات الوحدة.' },
          ],
        },
        hallucinationsConclusion: {
          content: [
            'نظام بناء قوي يجب أن يفترض ظهورها في أي مكان يُسمَح فيه للذكاء الاصطناعي بكتابة الكود أو إعادة هيكلته.',
          ],
        },
        architecture: {
          id: 'architecture',
          title: 'كيف تبدو بنية CI/CD البوابة الواعية بالذكاء الاصطناعي؟',
          content: [
            '**يجب أن تُشكِّل بوابات جودة البناء الواعية بالذكاء الاصطناعي بوابةً متعددة المراحل: مرشِّحات pre-commit وفحوصات سياسة على مستوى PR وتحليل عميق في CI ورصد ما بعد النشر.** لا مرحلة واحدة تكتشف جميع أنماط الفشل.',
            'بنية عملية:',
          ],
          items: [
            '**Hooks pre-commit / محلية** — يفرض التنسيق والتحليل الأساسي. اختياريًا، يمنع الـ commit مباشرةً من فروقات كبيرة مولَّدة بالذكاء الاصطناعي بدون ملخص مكتوب بشريًا للتغييرات.',
            '**بوابة جودة طلب السحب** — تضيف بوابات محددة للذكاء الاصطناعي إضافةً للعادية: اختبارات الوحدة وعتبات التغطية والأسلوب والتحليل الثابت التقليدي، بالإضافة إلى بوابات واعية بالذكاء الاصطناعي (كشف الحزم غير المعروفة أو غير الموجودة والتحقق من وجود APIs المشار إليها ووضع علامة على نقاط النهاية الجديدة بلا اختبارات).',
            '**تحليل CI الأعمق** — يشغِّل مجموعات اختبار موسَّعة واختبارات قائمة على الخصائص للكود الملمس بالذكاء الاصطناعي. يُطبِّق ماسحات الأمان (SAST/DAST) مع التركيز على مسارات الكود الجديدة. يُحلِّل التعقيد ونقاط الأداء المحتملة. انظر أيضًا: [مراجعة الكود بالذكاء الاصطناعي ⁨2026⁩](/ar/prompt-engineering/ai-code-review).',
            '**كشف الأنماط والانجراف** — يُقارِن الكود الجديد بأنماط المشروع الراسخة: البنية المعمارية ومعالجة الأخطاء والتسجيل. يضع علامة على الكود المنحرف بشكل قوي عن أساليبك المعتادة.',
            '**بوابات الأمان والتبعيات** — يشترط "صفر ثغرات جديدة عالية أو حرجة" من أدوات الأمان في السطور المعدَّلة. يحجب عمليات البناء إذا كانت التبعيات الجديدة غير معتمدة أو غير مثبَّتة أو من مصادر مشبوهة.',
            '**رصد وقت التشغيل والتغذية الراجعة** — يتتبع معدلات الأخطاء والزمن الاستجابة واستخدام الموارد لنقاط النهاية المعدَّلة مؤخرًا بتغييرات مدعومة بالذكاء الاصطناعي. يُغذِّي الحوادث في التعليمات وقواعد الجودة لتصليب البوابات بمرور الوقت.',
          ],
          callouts: [
            { type: 'pro-tip', label: 'ابدأ بالتحقق من التبعيات', text: 'ابدأ بفحص وجود التبعيات: فهو قليل التكلفة ويعطي جوابًا واضحًا بنعم أو لا. وجود الحزمة لا يعني أنها آمنة، لذا أضف بعد ذلك فحوصات العمر والقائمين على الصيانة والقائمة المسموح بها.' },
          ],
        },
        architectureConclusion: {
          content: [
            'هذا النهج متعدد الطبقات يُعامِل الكود المولَّد بالذكاء الاصطناعي كفئة مخاطر من الدرجة الأولى بدلًا من مجرد "المزيد من الكود".',
          ],
        },
        concreteChecks: {
          id: 'concrete-checks',
          title: 'ما البوابات المحددة التي يجب إضافتها للكود المولَّد بالذكاء الاصطناعي؟',
          content: [
            '**لجعل بوابات الجودة واعية بالذكاء الاصطناعي، أضف بوابات صريحة للهلوسة واختلاق التبعيات والقيم الافتراضية غير الآمنة إضافةً لقواعد الاختبار والتغطية الحالية.**',
            'أمثلة على سياسات قابلة للتطبيق:',
          ],
          items: [
            '**الاختبارات والتغطية** — تغطية دنيا للسطور الجديدة أو المعدَّلة (مثلًا ≥80%). اختبارات إلزامية لجميع نقاط النهاية العامة الجديدة أو المهام في الخلفية أو الدوال المُصدَّرة.',
            '**بوابات الأمان** — بلا نتائج SAST جديدة عالية/حرجة أو ماسحات تبعيات في الكود المعدَّل. اشترط مراجعة يدوية للكود المولَّد بالذكاء الاصطناعي الذي يلمس المصادقة والمدفوعات وميزات الإدارة أو البيانات الشخصية.',
            '**فحوصات صحة التبعيات** — الحزم الجديدة يجب أن توجد في السجل المستهدف وتستوفي الحد الأدنى من إشارات النضج (تنزيلات ونجوم وتاريخ آخر نشر) ما لم تكن في القائمة البيضاء صراحةً.',
            '**فحوصات واقعية للAPIs** — التحليل الثابت لضمان وجود جميع المناهج ونقاط النهاية المستدعاة في قاعدة كودك أو SDK الموثَّق.',
            '**فحوصات الأنماط والأداء** — يفرض أغلفة معالجة الأخطاء والتسجيل القياسية. يضع علامة على الدوال المضافة حديثًا ذات التعقيد غير المعتاد أو الأنماط الواضحة O(n²)/O(n³) في مسارات البيانات الكبيرة.',
          ],
          callouts: [
            { type: 'best-practice', label: 'عتبة التغطية', text: 'طبّق عتبة تغطية أشد على الأسطر المولَّدة بالذكاء الاصطناعي من الكود القديم. قد تكون تغطية 60% مقبولة للكود القديم، أما الكود الجديد المولَّد فينبغي أن يبلغ ≥80% قبل الدمج.' },
          ],
        },
        concreteChecksConclusion: {
          content: [
            'يمكن تطبيق كثير من هذه كـ "سياسة كرمز" في نظام CI أو linters مخصصة أو إضافات متخصصة.',
          ],
        },
        dependencyHardening: {
          id: 'dependency-hardening',
          title: 'كيف تمنع تثبيت الحزم المُهلوَسة؟',
          content: [
            '**التحقق من وجود الحزمة لا يكفي، لأن المهاجم قد يسجّل اسمًا مُهلوَسًا قبل أن تثبّته.** وجدت دراسة في USENIX Security 2025 على 576,000 عينة كود بلغتي Python وJavaScript أن 19.7% من الحزم الموصى بها غير موجودة (بمتوسط لا يقل عن 5.2% للنماذج التجارية و21.7% للنماذج مفتوحة المصدر)، وأن 43% من الأسماء المُهلوَسة التي أعيد اختبارها تكررت في المحاولات العشر كلها.',
          ],
          items: [
            '**تحقق من أكثر من الوجود:** تاريخ النشر وسجل التنزيلات والقائمين على الصيانة والمستودع المرتبط قبل اعتماد حزمة جديدة.',
            '**ثبّت من ملف القفل:** استخدم `npm ci` أو `pip install --require-hashes` كي لا يثبّت CI إلا ما رُوجع.',
            '**قيّد المصادر:** قائمة مسموح بها أو وكيل لسجل خاص.',
            '**قيّد سكربتات التثبيت:** إن سمح المشروع، ثبّت باستخدام `npm ci --ignore-scripts`.',
            '**جرّب الحزم الجديدة بمعزل:** في بيئة لا تحتوي على بيانات اعتماد الإنتاج.',
          ],
        },

        hallucinationHandling: {
          id: 'hallucination-handling',
          title: 'كيف تتعامل مع الهلوسة صراحةً في خط الأنابيب؟',
          content: [
            '**الهلوسات هي فئة من العيوب الهيكلية، لا أخطاء مؤقتة؛ يجب أن يفترض نظام بنائك حدوثها ويركز على الكشف والاحتواء.**',
            'استراتيجيات عملية:',
          ],
          items: [
            '**التحقق القائم على التشغيل** — لا تعتمد على التصريف وحده. شغِّل اختبارات موجَّهة تضغط الكود المولَّد بالذكاء الاصطناعي بحالات حافة ومدخلات غير صالحة وبيانات عشوائية.',
            '**الترسيخ بسياق حقيقي** — حين تستخدم الذكاء الاصطناعي لاقتراح تغييرات، قدِّم مخططات حقيقية ومواصفات APIs وملفات تكوين كسياق.',
            '**التحليل الثابت الهجين + الذكاء الاصطناعي** — اجمع التحليل الثابت التقليدي مع المراجعة القائمة على الذكاء الاصطناعي. الأدوات الثابتة جيدة في تحليل تدفق البيانات؛ مراجعو الذكاء الاصطناعي جيدون في قراءة القصد وكشف التناقضات في المتطلبات رفيعة المستوى.',
            '**التحقق المتبادل متعدد النماذج** — للتغييرات المهمة، اجعل نموذجًا يولِّد الكود ونموذجًا مختلفًا يراجعه. المناطق التي لا يتفق فيها المراجعون أو يعبِّرون عن ثقة منخفضة يمكن وضع علامة عليها لانتباه بشري.',
            '**قوائم الحظر للهلوسة والقواعد** — مع اكتشاف الأنماط المتكررة المُهلوَسة — أسماء حزم مزيفة وأعلام مخترعة ونقاط نهاية مخترعة — رمِّزها كقواعد صريحة.',
          ],
          callouts: [
            { type: 'warning', label: 'التصريف لا يعني الصحة', text: 'قد تُصرَّف دالة مولَّدة بالذكاء الاصطناعي وتجتاز كل الاختبارات الموجودة ثم تنفّذ متطلبًا بشكل خاطئ. اختبر كل مسار جديد باختبار واحد على الأقل يفشل إذا انعكس المنطق أو اختل قليلًا.' },
          ],
        },
        hallucinationHandlingConclusion: {
          content: [
            'بمعاملة الهلوسات كفئة متوقعة من العيوب، يمكنك تصميم اختبارات وبوابات تكتشف المزيد منها.',
          ],
        },
        developerFriendly: {
          id: 'developer-friendly',
          title: 'كيف تجعل بوابات جودة الذكاء الاصطناعي صديقة للمطور؟',
          content: [
            '**بوابات الجودة تعمل فقط إذا وثق بها المطورون؛ البوابات الواعية بالذكاء الاصطناعي يجب أن تكون شفافة وتشرح الإخفاقات بوضوح وتتجنب النتائج الإيجابية الكاذبة الصاخبة.**',
            'إرشادات:',
          ],
          items: [
            '**اشرح "السبب" لكل إخفاق** — يجب أن تُوضِح رسائل الخطأ بالضبط أي سطر أو حزمة انتهكت أي قاعدة، ومثاليًا ترتبط بوثائق حول كيفية الإصلاح أو التجاوز.',
            '**فرِّق بين الحجب الصارم والتحذيرات** — للقواعد الجديدة، ابدأ في وضع "التحذير" لجمع البيانات وتقليل الإحباط؛ روِّج إلى "الحجب" فقط حين تكون نسبة الإشارة إلى الضوضاء مقبولة.',
            '**اسمح بالاستثناءات الموثَّقة** — بعض التغييرات المولَّدة بالذكاء الاصطناعي ستكون محفوفة بمخاطر واعية أو غير مألوفة. وفِّر آلية استثناء موثَّقة حتى تتمكن الفرق من المتابعة حين يكون مناسبًا مع ترك أثر تدقيق.',
            '**قِس النتائج الإيجابية الكاذبة وكرِّر** — تتبَّع كم مرة تحجب بوابة تغييرات صالحة أو تفرض عملًا غير ضروري. اضبط العتبات وقلِّص القواعد أو الاستهداف حيثما كان ضروريًا.',
            '**اعرض لوحات تحكم محددة للذكاء الاصطناعي** — أظهر كم مشكلة مرتبطة بالكود المولَّد بالذكاء الاصطناعي تم كشفها وكم ثغرة جرى تفاديها وكم مرة حُجِبت التبعيات المُهلوَسة.',
          ],
          callouts: [
            { type: 'pro-tip', label: 'التحذير أولًا', text: 'أدخِل كل بوابة جديدة في وضع التحذير لمدة sprint واحد على الأقل قبل جعلها مانعة، لتقيس نسبة الإشارة إلى الضوضاء وتبني الثقة.' },
          ],
        },
        developerFriendlyConclusion: {
          content: [
            'خط أنابيب واعٍ بالذكاء الاصطناعي جيد يبدو شبكة أمان، لا مسار عقبات تعسفي.',
          ],
        },
        gateEffectiveness: {
          id: 'gate-effectiveness',
          title: 'كيف تعرف أن بوابة الجودة تعمل فعلًا؟',
          content: [
            '**تعمل البوابة عندما يمنع الفحص الفاشل الدمج فعلًا ويظل المطورون يثقون بنتائجها.** تحقق من الأمرين وأعد التحقق بعد أي تغيير في خط الأنابيب.',
          ],
          items: [
            '**اجعل الفشل مُلزِمًا:** اشترط الفحوصات في حماية الفرع، فلوحة العرض وحدها لا توقف شيئًا.',
            '**اكسر قاعدة عمدًا:** افتح طلب سحب تجريبيًا باسم حزمة وهمي وتأكد من تعذّر دمجه.',
            '**خذ عينات من النتائج:** صنّفها أسبوعيًا إلى صحيحة وخاطئة لكل بوابة.',
            '**دع الفحوصات الحتمية تمنع:** أبقِ تعليقات الذكاء الاصطناعي استشارية حتى تقيسها، فقد يكرر النموذج المراجِع أخطاء المولِّد.',
            '**تتبّع العيوب المتسربة:** بعد أي خطأ في الإنتاج أضف الاختبار أو القاعدة التي كانت ستكشفه.',
            '**قيّم ميزات LLM أيضًا:** إذا كان منتجك يستدعي نموذجًا، فشغّل في CI مجموعة تقييم ثابتة بعتباتك.',
          ],
        },

        example: {
          id: 'example',
          title: 'مثال: توسيع بوابة كلاسيكية للكود المولَّد بالذكاء الاصطناعي',
          content: [
            '**يمكنك تطوير بوابة "اختبارات + تغطية + lint" حالية إلى بوابة واعية بالذكاء الاصطناعي بإضافة بوابات موجَّهة فوقها.** لا تُلزَم بإعادة بناء خط الأنابيب الكامل.',
            'البوابة الأساسية:',
          ],
          items: [
            'تشغيل اختبارات الوحدة.',
            'فرض الحد الأدنى من التغطية الإجمالية.',
            'تشغيل linters والمنسِّقات.',
          ],
        },
        exampleExtension: {
          content: ['توسيع واعٍ بالذكاء الاصطناعي:'],
          items: [
            '**تغطية الكود الجديد/المعدَّل:** اشترط عتبة تغطية أعلى للسطور الجديدة مقارنةً بالكود القديم.',
            '**فحص التبعيات:** أفشِل إذا كانت حزمة جديدة مجهولة أو غير معتمدة أو مشبوهة بشكل واضح.',
            '**فحص واقعية الAPIs:** افحص استدعاءات الدوال أو نقاط النهاية الغير موجودة في قاعدة كودك أو إصدارات SDK الرسمية.',
            '**فحص الأمان:** اشترط صفر نتائج عالية/حرجة في الملفات المعدَّلة.',
            '**علامة المراجعة اليدوية:** إذا ساهم الذكاء الاصطناعي بأكثر من N سطر في ملف، اشترط موافقة صريحة من مطور كبير قبل الدمج.',
          ],
        },
        exampleConclusion: {
          content: ['هذا النهج يتجنب إعادة بناء كاملة لعمليتك مع التعامل المباشر مع المخاطر المحددة للذكاء الاصطناعي.'],
        },
        howToStart: {
          id: 'how-to-start',
          title: 'خطوة بخطوة: كيفية إعداد بوابات جودة واعية بالذكاء الاصطناعي',
          numberedItems: [
            '**أضف خطوة التحقق من التبعيات: تحقق من وجود جميع الحزم المستوردة في مدير الحزم.** قبل تشغيل الاختبارات، تأكد من وجود كل حزمة مذكورة في عبارات `import` أو `require` في npm أو pip أو PyPI أو سجلك الداخلي. هلوسات الذكاء الاصطناعي كثيرًا ما تخترع أسماء حزم تبدو معقولة.',
            '**افحص أنماط الهلوسة الشائعة: APIs غير موجودة ودوال بتوقيعات خاطئة وأعلام تكوين مختلَقة.** شغِّل linter أو script مخصصًا يتحقق مما إذا كان كل استدعاء API يتطابق مع وثائق SDK أو الخدمة الفعلية.',
            '**أضف بوابة متمركزة على الأمان: SAST بالإضافة إلى بوابات صريحة للثغرات الشائعة في الكود المولَّد بالذكاء الاصطناعي.** استخدم أدوات مثل Bandit (Python) وESLint-Security (JavaScript) أو Snyk. افحص أيضًا: أنماط حقن SQL وقواعد CORS الواسعة جدًا وبيانات الاعتماد المُشفَّرة والتحلل غير الآمن.',
            '**استخدم التحقق متعدد النماذج للمسارات الحرجة (مصادقة ومدفوعات وبنية تحتية).** قبل الدمج، شغِّل كودك عبر نماذج ذكاء اصطناعي متعددة سائلًا "هل هذا الكود يتطابق مع المنطق المقصود؟ هل هناك مخاطر أمان؟" ضَعْ علامة على التباينات.',
            '**اشترط مراجعة بشرية للكود المتمركزة على المنطق مقابل النحو.** البوابات الآلية تكتشف الهلوسة الواضحة. المراجعون البشريون يجب أن يتحققوا: هل يفعل هذا ما أُريد به؟ هل تُعالَج الحالات الحافة؟ هل النهج مناسب لحالة الاستخدام؟',
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: 'الأخطاء الشائعة التي يجب تجنبها',
          mistakes: [
            { mistake: 'معاملة الكود المولَّد بالذكاء الاصطناعي كمكافئ للكود المكتوب بشريًا في مخاطر الجودة', problem: 'عتبات lint واختبارات الوحدة القياسية مُعايَرة للكود المكتوب والمراجَع بشريًا. الكود المولَّد بالذكاء الاصطناعي يمكن أن يجتاز جميع البوابات التقليدية مع احتوائه على APIs مُهلوَسة وحزم مختلَقة ومنطق خاطئ بصمت.', fix: 'طبِّق مستوى مخاطر منفصلًا للكود المولَّد أو المعدَّل بالذكاء الاصطناعي. استخدم عتبات تغطية أكثر صرامة (≥80٪ للسطور الجديدة) واشترط فحوصات الأمان في جميع الملفات الملمسة بالذكاء الاصطناعي وأضف فحوصات وجود التبعيات.' },
            { mistake: 'الاعتماد على التصريف كدليل على الصحة', problem: 'نجاح البناء لا يثبت الكثير: قد يستدعي الكود المولَّد بالذكاء الاصطناعي مناهج غير موجودة (خاصة في اللغات ديناميكية الأنواع) أو يستورد حزمًا غير مدقَّقة أو ينفّذ منطقًا يخالف المتطلبات. التصريف ضروري لكنه غير كافٍ.', fix: 'أضف التحقق في وقت التشغيل: اختبارات قائمة على الخصائص واختبارات الحالات الحافة واختبارات التكامل التي تفشل إذا كان المنطق خاطئًا بدقة.' },
            { mistake: 'عدم التحقق من وجود الحزم المقترحة فعليًا في السجل', problem: 'تخترع النماذج اللغوية أحيانًا أسماء حزم معقولة حين لا تعرف الاسم الصحيح. المطورون الذين ينفِّذون npm install أو pip install على اسم مُهلوَس قد يثبِّتون حزمة خبيثة سجَّلها مهاجم لاحقًا (slopsquatting).', fix: 'شغِّل خطوة التحقق من التبعيات التي تستدعي API سجل npm/PyPI/Maven لكل استيراد حزمة جديد. أفشِل عملية البناء إذا تعذَّر حل الحزمة أو لم يكن لها تاريخ نشر.' },
            { mistake: 'إطلاق بوابات جديدة في وضع الحجب بدون بيانات', problem: 'بوابة جديدة مُقدَّمة كحجب صارم ستجد نتائج إيجابية كاذبة وتخلق احتكاكًا وتُآكِل ثقة المطور.', fix: 'شغِّل كل بوابة جديدة في وضع التحذير لمدة sprint واحدة على الأقل. قِس نسبة الإشارة إلى الضوضاء وروِّج إلى الحجب فقط حين تكون البوابة موثوقة بشكل موثَّق.' },
            { mistake: 'إغفال لوحات التحكم والمقاييس المحددة للذكاء الاصطناعي', problem: 'بدون رؤية حول كم مشكلة مرتبطة بالهلوسة جرى كشفها، لا يمكن للفرق تبرير العبء الإضافي للبوابات الواعية بالذكاء الاصطناعي ولا ضبطها بفعالية.', fix: 'قِس CI لوضع علامة على المشكلات حسب الفئة. اعرض ملخصًا أسبوعيًا للمشكلات المكتشفة حسب الفئة.' },
          ],
        },
        regionalContext: {
          id: 'regional-context',
          title: 'الاعتبارات الإقليمية لجودة كود الذكاء الاصطناعي',
          content: [
            '**تعتمد فحوصات الذكاء الاصطناعي المطلوبة منك على منطقتك وقطاعك وبياناتك.** الملاحظات التالية نظرة عامة وليست استشارة قانونية.',
          ],
          items: [
            '**الاتحاد الأوروبي (GDPR / NIS2):** تشترط المادة 25 من GDPR حماية البيانات بالتصميم وبشكل افتراضي، ومراجعة الكود الذي يعالج البيانات الشخصية واختباره يساعدان على إثبات ذلك. تُدرج NIS2 أمن سلسلة التوريد ضمن تدابير إدارة المخاطر للكيانات الأساسية والمهمة، ويُطبَّق ذلك عبر القوانين الوطنية.',
            '**الولايات المتحدة (SOC 2 / FedRAMP):** تفحص مراجعات SOC 2 ضوابط إدارة التغيير، لذا احتفظ بمراجعة بشرية قابلة للتتبع للتغييرات المولَّدة بالذكاء الاصطناعي. لدى FedRAMP متطلبات خاصة لفحص الثغرات وجرد المكونات، فتحقق من خط الأساس المنطبق على خدمتك.',
            '**اليابان (AI Guidelines for Business من METI وMIC، نُشرت أول مرة عام 2024):** إرشادات غير ملزمة وقائمة على المخاطر. توثيق طريقة فحصك للكود المولَّد بالذكاء الاصطناعي ينسجم مع هذا النهج.',
            '**الصين (قانون الأمن السيبراني / قانون أمن البيانات / PIPL):** تنظّم هذه القوانين كيفية معالجة الأنظمة للبيانات في الصين، سواء كتب الكود إنسان أو نموذج. استشر محليًا لمعرفة التزامات المراجعة المنطبقة.',
          ],
        },
        faqSection: {
          id: 'faq',
          title: 'الأسئلة الشائعة',
          faqs: [
            { q: 'ما هي بوابة جودة البناء الواعية بالذكاء الاصطناعي؟', a: 'بوابة جودة البناء الواعية بالذكاء الاصطناعي هي بوابة CI/CD مُصمَّمة لكشف أنماط فشل محددة في الكود المولَّد بالذكاء الاصطناعي: APIs مُهلوَسة وأسماء حزم مختلَقة وأخطاء منطقية تُصرَّف لكن تنتهك المتطلبات.' },
            { q: 'كيف يختلف الكود المولَّد بالذكاء الاصطناعي من حيث مخاطر الجودة؟', a: 'يُدخِل الكود المولَّد بالذكاء الاصطناعي أنماط فشل هيكلية نادرًا ما يُظهرها الكود المكتوب بشريًا: أسماء حزم مخترعة وإصدارات SDK واستدعاءات مناهج غير موجودة وكود يجتاز اختبارات سطحية مع تطبيق غير صحيح للمتطلبات.' },
            { q: 'كيف أكتشف أسماء الحزم المُهلوَسة في خط أنابيب CI/CD؟', a: 'أضف خطوة التحقق من التبعيات التي تتحقق من وجود كل حزمة مستوردة فعليًا في سجلك المستهدف قبل تشغيل الاختبارات. الحزم التي يتعذَّر حلها أو لا يكون لها تاريخ نشر يجب أن تُفشِل عملية البناء فورًا.' },
            { q: 'ما فحوصات الأمان التي يجب إضافتها للكود المولَّد بالذكاء الاصطناعي؟', a: 'شغِّل أدوات SAST مثل Bandit (Python) وESLint-Security (JavaScript) أو Snyk على كل ملف معدَّل. اشترط صفر نتائج جديدة عالية أو حرجة في مسارات الكود المعدَّلة بالذكاء الاصطناعي.' },
            { q: 'هل API مُهلوَسة هي نفسها خطأ في وقت التشغيل؟', a: 'API المُهلوَسة منهج أو معامل أو خيار تكوين يخترعه النموذج ولا وجود له في SDK أو خدمتك. في الكود ديناميكي الأنواع قد تبدو صحيحة وتجتاز lint ولا تفشل إلا عند تنفيذ ذلك السطر. خطأ وقت التشغيل هو العَرَض، أما كشف الهلوسة فيهدف إلى التقاط السبب في وقت أبكر من خط الأنابيب.' },
            { q: 'هل يمكنني استخدام أدوات الذكاء الاصطناعي لمراجعة الكود المولَّد بالذكاء الاصطناعي؟', a: 'نعم. التحقق المتبادل متعدد النماذج هو نمط فعَّال: نموذج يولِّد الكود ونموذج مختلف يراجعه. هذا يعمل بشكل أفضل في مسارات المخاطر الحرجة مثل المصادقة ومعالجة المدفوعات أو تكوين البنية التحتية.' },
            { q: 'كيف أُدخِل بوابات جودة واعية بالذكاء الاصطناعي دون إبطاء فريقي؟', a: 'ابدأ جميع القواعد الجديدة في وضع التحذير لجمع البيانات قبل حجب عمليات الدمج. اسمح بالاستثناءات الموثَّقة حتى تتمكن الفرق من المتابعة في الحالات غير المعتادة لكن الصالحة مع ترك أثر تدقيق.' },
            { q: 'ما هو slopsquatting ولماذا هو خطير على التطوير المدعوم بالذكاء الاصطناعي؟', a: 'slopsquatting يحدث حين يخترع نموذج ذكاء اصطناعي اسم حزمة يبدو معقولًا لكنه غير موجود فعليًا في أي سجل. إذا سجَّل مهاجم لاحقًا ذلك الاسم بكود خبيث، فإن أي مطور ينفذ npm install أو pip install عليه يُنفِّذ حمولة المهاجم.' },
            { q: 'كيف تتعامل أدوات مراجعة الكود بالذكاء الاصطناعي مع الإيجابيات الكاذبة والهلوسة؟', a: 'تشمل الأساليب الشائعة منح المراجِع سياقًا أوسع من المستودع، وتأكيد النتائج بالاختبارات أو التحليل الثابت قبل أن تمنع الدمج، وجمع ملاحظات المطورين على التعليقات الخاطئة. تختلف الأدوات، لذا قِس على طلبات السحب لديك: صنِّف عينة من التعليقات إلى صحيحة وخاطئة، وأبقِ تعليقات الذكاء الاصطناعي استشارية حتى يصبح معدل الخطأ مقبولًا.' },
            { q: 'كيف أُعدّ بوابات جودة في CI/CD تمنع كود الذكاء الاصطناعي السيئ قبل الدمج؟', a: 'شغّل الاختبارات وSAST وفحص التبعيات على كل طلب سحب، واجعل هذه المهام فحوصات إلزامية على الفرع المحمي، واشترط موافقة بشرية على تغييرات المصادقة والمدفوعات والبنية التحتية. ثم أثبت أنها تعمل: افتح طلب سحب تجريبيًا باسم حزمة وهمي عمدًا وتأكد من منع الدمج. وإذا كان منتجك يستدعي نموذجًا لغويًا، فشغّل أيضًا في CI مجموعة تقييم ثابتة بعتبات تحددها.' },
            { q: 'ما قواعد حماية البيانات المنطبقة على الكود المولَّد بالذكاء الاصطناعي؟', a: 'تنطبق القواعد على البيانات الشخصية التي يعالجها برنامجك أيًّا كان من كتب الكود. في السعودية ينظّم ذلك نظام حماية البيانات الشخصية (PDPL)، وفي دول أخرى قوانينها الخاصة. راجِع واختبر كود الذكاء الاصطناعي الذي يلمس البيانات الشخصية كأي كود آخر، وتحقق مما يرسله مساعد البرمجة إلى مزوِّده. هذه معلومات عامة وليست استشارة قانونية.' },
            { q: 'هل يستطيع فريق صغير دون متخصصين في الأمن استخدام هذه الفحوصات؟', a: 'نعم، بالبدء تدريجيًا: أضف أولًا فحص التبعيات وأداة SAST واحدة، واجعلهما إلزاميين على طلبات السحب عندما تصبح الإيجابيات الكاذبة مقبولة، واطلب من شخص ثانٍ مراجعة تغييرات المصادقة والمدفوعات والبيانات الشخصية. أضف بوابات أخرى فقط عندما تستطيع صيانتها.' },
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'قراءة ذات صلة',
          items: [
            '[كتابة كود أفضل بالذكاء الاصطناعي](/ar/prompt-engineering/write-better-code-with-ai) — كيفية هيكلة التعليمات لتوليد الكود الذي ينتج مخرجات قابلة للمراجعة',
            '[مراجعة الكود بالذكاء الاصطناعي: الأدوات والتحقق](/ar/prompt-engineering/ai-code-review) — استخدام الذكاء الاصطناعي لمراجعة جودة الكود والأمان',
            '[ما هي هندسة التعليمات؟](/ar/prompt-engineering/what-is-prompt-engineering) — المبادئ الأساسية لمخرجات الذكاء الاصطناعي الموثوقة',
            '[حقن التعليمات والأمان](/ar/prompt-engineering/prompt-injection-and-security) — أنماط هجوم تؤثر على خطوط أنابيب التطوير المدعوم بالذكاء الاصطناعي',
            '[هلوسة الذكاء الاصطناعي: كيفية إيقافها](/ar/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — تقنيات لتقليل الهلوسة في مخرجات الذكاء الاصطناعي المولَّدة',
            '[كيفية تقييم جودة التعليمات](/ar/prompt-engineering/how-to-evaluate-prompt-quality) — أُطر تقييم قابلة للتطبيق على جودة توليد الكود',
          ],
        },
        sources: {
          id: 'sources',
          title: 'المصادر',
          items: [
            '[OWASP Top 10 لتطبيقات LLM](https://owasp.org/www-project-top-10-for-large-language-model-applications/) — OWASP، 2025. مخاطر الأمان المحددة للكود المولَّد بـ LLM والتطوير المدعوم بالذكاء الاصطناعي.',
            '[وثائق GitHub CodeQL](https://codeql.github.com/docs/) — GitHub. محرك التحليل الثابت المستخدم لفحص الأمان لمسارات الكود المعدَّلة بالذكاء الاصطناعي.',
            '[Spracklen et al., "We Have a Package for You!"](https://arxiv.org/abs/2406.10279) — USENIX Security 2025.',
            '[Veracode 2025 GenAI Code Security Report](https://www.veracode.com/blog/genai-code-security-report/) — Veracode, 2025.',
            '[Pearce et al., "Asleep at the Keyboard?"](https://arxiv.org/abs/2108.09293) — 2021.',
            '[Snyk: Slopsquatting Mitigation Strategies](https://snyk.io/articles/slopsquatting-mitigation-strategies/) — Snyk.',
            '[إطار NIST لإدارة مخاطر الذكاء الاصطناعي (AI RMF 1.0)](https://airc.nist.gov/Home) — NIST، 2023. إطار لإدارة مخاطر أنظمة الذكاء الاصطناعي بما يشمل جودة الكود والحوكمة.',
          ],
        },
      },
    },
    pt: {
      freshness_tier: 'semi_annual',
      next_refresh_due: '2027-06-13',
      theme: 'Fundamentals',
      designSkin: 'hub',
      heroImage: '/images/build-quality-checks-overview-hero-pt.webp',
      title: 'Verificações de qualidade de código IA no CI/CD: detectar alucinações e dependências fabricadas',
      seoTitle: 'Qualidade de código IA: detectar alucinações no CI/CD',
      metaDescription: 'Adicione gates de qualidade com IA ao seu pipeline CI/CD: validação de dependências, verificação de APIs, detecção de slopsquatting e revisão multi-modelo.',
      ogTitle: '3 formas como o código gerado por IA quebra seu CI/CD — e como corrigir',
      ogDescription: 'O código gerado por IA pode parecer correto e usar pacotes ou APIs que não existem. Testes e lint tradicionais podem deixar isso passar. Aprenda a construir gates que peguem mais desses erros.',
      twitterTitle: 'Seu CI/CD detecta alucinações de IA? Veja o que adicionar',
      twitterDescription: 'Código de IA pode alucinar pacotes, APIs e lógica, e seu CI/CD talvez não perceba. Adicione estes gates. Framework + checklist.',
      intro: '**O código gerado por IA pode falhar de formas que os gates de qualidade tradicionais não percebem: o teste de 2025 da Veracode com mais de 100 modelos encontrou falhas de segurança em 45% das amostras de código geradas, e um estudo apresentado na USENIX Security 2025 constatou que 19,7% dos pacotes recomendados pelos modelos testados não existiam.** Para manter essas alucinações fora da produção, as verificações de qualidade de build devem evoluir de gates genéricos de "testes + cobertura" para pipelines conscientes de IA que detectem APIs irreais, dependências falsas e lógica confiante mas incorreta antes do merge.',
      publishDate: '2026-03-24',
      dateModified: '2026-12-13',
      readTime: '12 min de leitura',
      educationalLevel: 'Intermediate',
      audience: 'Líderes de equipes de desenvolvimento e engenheiros DevOps que integram assistentes de codificação IA em pipelines CI/CD de produção',
      primaryTerm: 'Verificações de qualidade de código IA',
      aboutTopics: ['Segurança CI/CD', 'Alucinações de código IA', 'Validação de dependências'],
      toc: [
        { label: 'Pontos-chave', anchor: '#key-takeaways' },
        { label: 'O que muda quando a IA escreve seu código?', anchor: '#what-changes' },
        { label: 'Quais tipos de alucinações seus gates devem pegar?', anchor: '#hallucination-types' },
        { label: 'Como é uma arquitetura CI/CD de gate consciente de IA?', anchor: '#architecture' },
        { label: 'Quais verificações concretas você deve adicionar?', anchor: '#concrete-checks' },
        { label: 'Como impedir a instalação de pacotes alucinados?', anchor: '#dependency-hardening' },
        { label: 'Como você lida com alucinações no pipeline?', anchor: '#hallucination-handling' },
        { label: 'Como tornar as verificações de qualidade IA amigáveis ao desenvolvedor?', anchor: '#developer-friendly' },
        { label: 'Como saber se o quality gate realmente funciona?', anchor: '#gate-effectiveness' },
        { label: 'Exemplo: Estender um gate clássico para código IA', anchor: '#example' },
        { label: 'Passo a passo: como configurar verificações de qualidade conscientes de IA?', anchor: '#how-to-start' },
        { label: 'Erros comuns a evitar', anchor: '#common-mistakes' },
        { label: 'Considerações regionais', anchor: '#regional-context' },
        { label: 'FAQ', anchor: '#faq' },
        { label: 'Leituras relacionadas', anchor: '#related-reading' },
        { label: 'Fontes', anchor: '#sources' },
      ],
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'Verificações de qualidade de código IA no CI/CD: detectar alucinações e dependências fabricadas',
        description: 'Projete gates de qualidade CI/CD para código gerado por IA. Inclui detecção de alucinações, validação de dependências, gates de segurança e práticas amigáveis ao desenvolvedor.',
        datePublished: '2026-03-24',
        dateModified: '2026-12-13',
        author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
        url: 'https://www.promptquorum.com/pt/prompt-engineering/build-quality-checks',
        inLanguage: 'pt-BR',
        keywords: ['gates de qualidade', 'CI/CD', 'alucinações IA', 'revisão de código', 'escaneamento de segurança', 'validação de dependências', 'verificações de build'],
        proficiencyLevel: 'Intermediate',
        audience: { '@type': 'Audience', audienceType: 'Líderes de equipes de desenvolvimento e engenheiros DevOps que integram assistentes de codificação IA' },
        about: [
          { '@type': 'Thing', name: 'Qualidade de código IA' },
          { '@type': 'Thing', name: 'Pipelines CI/CD' },
          { '@type': 'Thing', name: 'Detecção de alucinações' },
        ],
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
        mentions: [
          { '@type': 'SoftwareApplication', name: 'SAST' },
          { '@type': 'SoftwareApplication', name: 'DAST' },
          { '@type': 'SoftwareApplication', name: 'Snyk' },
          { '@type': 'SoftwareApplication', name: 'Bandit' },
        ],
      },
      howToSchema: {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: 'Como construir verificações de qualidade conscientes de IA',
        inLanguage: 'pt-BR',
        step: [
          { '@type': 'HowToStep', name: 'Adicionar uma etapa de validação de dependências', text: 'Verifique se todos os pacotes importados realmente existem em seu gerenciador de pacotes. Confirme que cada instrução import ou require se resolve para um pacote real em npm, pip, PyPI ou seu registro interno.' },
          { '@type': 'HowToStep', name: 'Escanear padrões de alucinação', text: 'Execute um linter ou script personalizado que verifique cada chamada de API contra a documentação real do SDK ou serviço. Sinalize chamadas para métodos ou endpoints que não existem em sua base de código ou versões de SDK.' },
          { '@type': 'HowToStep', name: 'Adicionar um gate focado em segurança', text: 'Execute ferramentas SAST como Bandit (Python), ESLint-Security (JavaScript) ou Snyk em arquivos alterados. Escaneie padrões de injeção SQL, regras CORS excessivamente amplas, credenciais hardcoded e desserialização insegura.' },
          { '@type': 'HowToStep', name: 'Usar validação multi-modelo para caminhos críticos', text: 'Para código que toca autenticação, pagamentos ou infraestrutura, execute o código através de múltiplos modelos de IA perguntando se ele corresponde à lógica pretendida e se há riscos de segurança.' },
          { '@type': 'HowToStep', name: 'Exigir revisão humana de código focada na lógica', text: 'Gates automatizados detectam alucinações óbvias. Os revisores de código devem verificar: isso faz o que foi pretendido? Os casos extremos são tratados? A abordagem é adequada para o caso de uso?' },
        ],
      },
      sections: {
        tldr: {
          id: 'key-takeaways',
          title: 'Pontos-chave',
          isTldr: true,
          items: [
            'O código gerado por IA introduz novos modos de falha — APIs alucinadas, dependências fabricadas e lógica que quebra os requisitos — que os gates de qualidade tradicionais não foram projetados para detectar.',
            'Trate alucinações como um risco estrutural: assuma que elas ocorrerão onde quer que a IA possa escrever ou refatorar código, e projete testes e políticas para detectá-las.',
            'Uma arquitetura de gate consciente de IA empilha verificações de pré-commit, políticas de nível de PR, análise mais profunda no CI, gates de segurança e dependências, e feedback em tempo de execução.',
            'Verificações concretas específicas de IA incluem verificações de existência de dependências, verificações de realidade de APIs, limites de cobertura mais altos em código novo e gates de segurança mais rígidos em arquivos modificados por IA.',
            'Gates amigáveis ao desenvolvedor explicam falhas claramente, diferenciam avisos de bloqueios rígidos, suportam exceções documentadas e são ajustados para minimizar falsos positivos ruidosos.',
          ],
        },
        definition: {
          id: 'what-changes',
          title: 'O que muda quando a IA escreve seu código?',
          content: [
            '**Quando a IA escreve código, os gates de qualidade devem se defender contra uma nova classe de problemas: APIs alucinadas, dependências fabricadas e padrões que parecem corretos mas falham em tempo de execução ou sob ataque.** Isso é estruturalmente diferente do que lint e testes unitários foram projetados para detectar.',
            'Esses problemas aparecem em diferentes linguagens e modelos. Problemas típicos do [código gerado por IA](/pt/prompt-engineering/write-better-code-with-ai):',
          ],
          items: [
            '**Vulnerabilidades de segurança:** o código gerado pode conter falhas exploráveis, principalmente em validação de entradas, autenticação e criptografia. Um estudo acadêmico de 2021 sobre o GitHub Copilot achou vulneráveis cerca de 40% de 1.689 programas gerados em cenários relevantes para segurança.',
            '**Pacotes fabricados:** modelos de linguagem às vezes recomendam bibliotecas ou nomes de pacotes que não existem no ecossistema, abrindo a porta para ataques de "typosquatting/slopsquatting" se atacantes registrarem esses nomes mais tarde.',
            '**APIs e funções alucinadas:** modelos podem inventar métodos, parâmetros ou flags de configuração que parecem plausíveis mas estão ausentes em seus SDKs reais ou serviços internos.',
            '**Lógica em conflito com os requisitos:** código que compila e passa em testes superficiais mas faz algo errado em comparação com os requisitos originais.',
            '**Padrões inseguros por padrão:** uso de padrões inseguros como regras CORS amplas, validação JWT permissiva, políticas de senha fracas ou log de depuração de dados sensíveis.',
          ],
          callouts: [
            { type: 'key-point', label: 'Dados rápidos', text: '≥80% de cobertura recomendado para linhas geradas por IA. Arquitetura de gate de 5 estágios: pré-commit → revisão de PR → CI → segurança → monitoramento em tempo de execução. Zero novos achados altos/críticos exigidos em arquivos alterados.' },
            { type: 'warning', label: 'Risco de slopsquatting', text: 'Quando um modelo de IA inventa um nome de pacote, atacantes podem registrar esse nome com código malicioso. Uma vez que sua equipe execute npm install ou pip install nele, o pacote pode executar código arbitrário em seu ambiente de build. Veja também: [Prompt injection e segurança](/pt/prompt-engineering/prompt-injection-and-security).' },
          ],
        },
        definitionConclusion: {
          content: [
            'Verificações tradicionais (lint, testes unitários, limites de cobertura) detectam parte disso, mas não foram projetadas para comportamento alucinado confiante.',
          ],
        },
        hallucinations: {
          id: 'hallucination-types',
          title: 'Quais tipos de alucinações seus gates devem detectar?',
          content: [
            '**Alucinações de código não são apenas erros de sintaxe; incluem fabricações lógicas, estruturais e em nível de dependências que frequentemente passam por verificações superficiais.** Projetar gates eficazes requer entender cada categoria. Veja também: [Alucinações de IA](/pt/prompt-engineering/ai-hallucinations-why-ai-makes-things-up).',
            'Categorias comuns para projetar:',
          ],
          items: [
            '**Alucinações lógicas:** algoritmos incorretos, tratamento de casos extremos ausente, código de "caminho feliz" que quebra com dados reais.',
            '**Erros de mapeamento/tipo:** suposições incorretas sobre tipos ou mapeamentos entre objetos do domínio, levando a corrupção sutil de dados.',
            '**Confusão de nomes:** nomes de variáveis ou funções trocados ou mal usados de formas que ainda compilam mas violam as regras do domínio.',
            '**Alucinações de recursos:** uso ilimitado de memória ou CPU (por exemplo, carregando tabelas inteiras na memória), ignorando restrições de desempenho.',
            '**Alucinações de API/biblioteca:** chamadas para métodos, endpoints ou opções de configuração que não estão presentes em suas versões de bibliotecas ou serviços.',
            '**Alucinações de segurança:** código que parece estruturado e "seguro" mas silenciosamente omite verificações essenciais como autorização, sanitização ou limitação de taxa.',
          ],
          snippets: [
            { type: 'in-one-sentence', text: 'Uma alucinação de código é qualquer saída gerada por IA — um nome de pacote, método de API, flag de configuração ou algoritmo — que não corresponde a nada que realmente exista ou funcione em seu ambiente.' },
            { type: 'in-plain-terms', text: 'Pense nisso como uma IA dando confiadamente direções para uma rua que não existe. As direções parecem plausíveis, mas segui-las não leva a lugar nenhum — ou a algum lugar perigoso.' },
          ],
          callouts: [
            { type: 'key-point', label: 'Estrutural vs. Sintático', text: 'Em Python ou JavaScript, a chamada a um método inexistente pode passar no lint e só falhar em execução. Verificadores de tipos e lint com conhecimento do SDK pegam muitas dessas chamadas, mas não um valor de configuração errado nem um comportamento errado. Por isso são necessárias camadas além de lint e testes unitários.' },
          ],
        },
        hallucinationsConclusion: {
          content: [
            'Um sistema de build robusto deve assumir que esses problemas aparecerão onde quer que a IA possa escrever ou refatorar código.',
          ],
        },
        architecture: {
          id: 'architecture',
          title: 'Como é uma arquitetura de gate CI/CD consciente de IA?',
          content: [
            '**As verificações de qualidade de build conscientes de IA devem formar um gate de múltiplos estágios: filtros de pré-commit, verificações de política em nível de PR, análise profunda no CI e monitoramento pós-implantação.** Nenhum estágio único detecta todos os modos de falha.',
            'Uma arquitetura prática:',
          ],
          items: [
            '**Hooks de pré-commit / locais** — Impõe formatação e lint de linha de base. Opcionalmente, proíbe fazer commit diretamente de grandes diffs gerados por IA sem um breve resumo escrito por humanos das alterações.',
            '**Gate de qualidade de pull request** — Adiciona verificações específicas de IA sobre as normais: testes unitários, limites de cobertura, estilo, análise estática convencional, mais verificações conscientes de IA (detectar pacotes desconhecidos ou inexistentes, verificar que APIs referenciadas existem, sinalizar novos endpoints sem testes).',
            '**Análise CI mais profunda** — Executa suites de testes estendidas e testes baseados em propriedades para código modificado por IA. Aplica scanners de segurança (SAST/DAST) com foco em caminhos de código recém-modificados. Analisa complexidade e possíveis pontos críticos de desempenho. Veja também: [Revisão de Código com IA 2026](/pt/prompt-engineering/ai-code-review).',
            '**Detecção de padrões e desvios** — Compara novo código com padrões estabelecidos do projeto: arquitetura, tratamento de erros, log. Sinaliza código que diverge fortemente de seus idiomas habituais.',
            '**Gates de segurança e dependências** — Exige "zero novas vulnerabilidades altas ou críticas" de suas ferramentas de segurança em linhas alteradas. Bloqueia builds se novas dependências não estão aprovadas, não estão fixadas ou vêm de fontes suspeitas.',
            '**Monitoramento em tempo de execução e feedback** — Rastreia taxas de erro, latência e uso de recursos para endpoints recentemente modificados por alterações assistidas por IA. Alimente incidentes de volta em prompts e regras de qualidade para fortalecer gates ao longo do tempo.',
          ],
          callouts: [
            { type: 'pro-tip', label: 'Comece com validação de dependências', text: 'Comece pela verificação de existência das dependências: é barata e dá um sim ou não claro. Um pacote existir não o torna seguro, então depois adicione checagens de idade, mantenedores e lista de permitidos.' },
          ],
        },
        architectureConclusion: {
          content: [
            'Essa abordagem em camadas trata o código gerado por IA como uma categoria de risco de primeira classe em vez de apenas "mais código".',
          ],
        },
        concreteChecks: {
          id: 'concrete-checks',
          title: 'Quais verificações concretas você deve adicionar para código gerado por IA?',
          content: [
            '**Para tornar os gates de qualidade conscientes de IA, adicione verificações explícitas para alucinações, fabricação de dependências e padrões inseguros por padrão sobre suas regras existentes de testes e cobertura.**',
            'Exemplos de políticas aplicáveis:',
          ],
          items: [
            '**Testes e cobertura** — Cobertura mínima para linhas novas ou alteradas (por exemplo, ≥80%). Testes obrigatórios para todos os novos endpoints públicos, jobs em segundo plano ou funções exportadas.',
            '**Gates de segurança** — Sem novos achados altos/críticos de SAST ou scanners de dependências em código alterado. Exija revisão manual para código gerado por IA que toque autenticação, pagamentos, recursos de administração ou dados pessoais.',
            '**Verificações de sanidade de dependências** — Novos pacotes devem existir no registro de destino e atender aos sinais mínimos de maturidade (downloads, estrelas, data da última publicação) a menos que estejam explicitamente na lista de permissões.',
            '**Verificações de realidade de APIs** — Análise estática para garantir que todos os métodos e endpoints invocados existem em sua base de código ou SDK documentado.',
            '**Verificações de padrões e desempenho** — Impõe wrappers padrão de tratamento de erros e log. Sinaliza funções recém-adicionadas com complexidade incomumente alta ou padrões óbvios de O(n²)/O(n³) em caminhos de dados grandes.',
          ],
          callouts: [
            { type: 'best-practice', label: 'Limite de cobertura', text: 'Aplique um limite de cobertura mais rígido para linhas geradas por IA do que para código legado. Código legado com 60% de cobertura pode ser aceitável; código gerado por IA recentemente deve atingir ≥80% antes do merge.' },
          ],
        },
        concreteChecksConclusion: {
          content: [
            'Muitas dessas verificações podem ser implementadas como "política como código" em seu sistema CI, linters personalizados ou plugins especializados.',
          ],
        },
        dependencyHardening: {
          id: 'dependency-hardening',
          title: 'Como impedir a instalação de pacotes alucinados?',
          content: [
            '**Verificar se um pacote existe não basta, porque um atacante pode registrar um nome alucinado antes de você instalá-lo.** Um estudo da USENIX Security 2025 com 576.000 amostras de código Python e JavaScript constatou que 19,7% dos pacotes recomendados não existiam (em média, pelo menos 5,2% nos modelos comerciais e 21,7% nos de código aberto), e 43% dos nomes alucinados testados de novo reapareceram nas 10 repetições.',
          ],
          items: [
            '**Verifique mais que a existência:** data de publicação, histórico de downloads, mantenedores e repositório antes de aprovar um pacote novo.',
            '**Instale a partir do lockfile:** use `npm ci` ou `pip install --require-hashes` para o CI instalar só o que foi revisado.',
            '**Restrinja as fontes:** use lista de permitidos ou um proxy de registro privado.',
            '**Limite scripts de instalação:** se o projeto permitir, instale com `npm ci --ignore-scripts`.',
            '**Teste pacotes novos isoladamente:** em um ambiente sem credenciais de produção.',
          ],
        },

        hallucinationHandling: {
          id: 'hallucination-handling',
          title: 'Como você lida com alucinações explicitamente no pipeline?',
          content: [
            '**Alucinações são uma classe de defeito estrutural, não bugs temporários; seu sistema de build deve assumir que elas acontecem e focar em detecção e contenção.**',
            'Estratégias práticas:',
          ],
          items: [
            '**Verificação baseada em execução** — Não dependa apenas da compilação. Execute testes direcionados que estressem o código gerado por IA com casos extremos, entradas inválidas e dados aleatorizados. Testes baseados em propriedades são particularmente eficazes para detectar erros de lógica e mapeamento.',
            '**Ancoragem com contexto real** — Ao usar IA para propor alterações, forneça esquemas reais, especificações de API e arquivos de configuração como contexto. Isso reduz a chance de funções e parâmetros inventados.',
            '**Análise estática híbrida + IA** — Combine análise estática convencional com revisão baseada em IA. Ferramentas estáticas são boas em análise de fluxo de dados; revisores de IA são bons para ler intenção e detectar incompatibilidades de requisitos de nível superior.',
            '**Verificação cruzada multi-modelo** — Para alterações importantes, faça um modelo gerar código e um modelo diferente revisá-lo. Áreas onde os revisores discordam ou expressam baixa confiança podem ser sinalizadas para atenção humana.',
            '**Listas negras e regras de alucinação** — À medida que você descobre padrões alucinados recorrentes — nomes de pacotes falsos, flags inventados, endpoints inventados — codifique-os como regras explícitas. Aparições futuras causam então uma falha automática de build ou um aviso forte.',
          ],
          callouts: [
            { type: 'warning', label: 'Compilação ≠ Correção', text: 'Uma função gerada por IA pode compilar corretamente, passar em todos os testes existentes e ainda implementar silenciosamente um requisito incorretamente. Sempre teste novos caminhos de código com pelo menos um teste que falharia se a lógica fosse invertida ou sutilmente errada.' },
          ],
        },
        hallucinationHandlingConclusion: {
          content: [
            'Ao tratar alucinações como uma classe esperada de defeito, você pode projetar testes e gates que detectem mais delas.',
          ],
        },
        developerFriendly: {
          id: 'developer-friendly',
          title: 'Como tornar as verificações de qualidade IA amigáveis ao desenvolvedor?',
          content: [
            '**Gates de qualidade só funcionam se os desenvolvedores confiam neles; verificações conscientes de IA devem ser transparentes, explicar falhas claramente e evitar falsos positivos ruidosos.**',
            'Diretrizes:',
          ],
          items: [
            '**Explique o "porquê" de cada falha** — Mensagens de erro devem mostrar exatamente qual linha ou pacote violou qual regra, e idealmente ter um link para documentação sobre como corrigir ou substituir.',
            '**Diferencie bloqueios rígidos de avisos** — Para novas regras, comece no modo de "aviso" para coletar dados e reduzir frustração; promova para "bloqueio" somente quando a relação sinal-ruído for aceitável.',
            '**Permita exceções documentadas** — Algumas alterações geradas por IA serão conscientemente arriscadas ou incomuns. Forneça um mecanismo de exceção documentado para que as equipes possam continuar quando apropriado enquanto deixam uma trilha de auditoria.',
            '**Meça falsos positivos e itere** — Rastreie com que frequência um gate bloqueia alterações válidas ou força trabalho desnecessário. Ajuste limites, refine regras ou reduza o escopo onde necessário.',
            '**Exponha dashboards específicos de IA** — Mostre quantos problemas foram detectados relacionados ao código gerado por IA, quantas vulnerabilidades foram evitadas e com que frequência dependências alucinadas foram bloqueadas.',
          ],
          callouts: [
            { type: 'pro-tip', label: 'Implantação com aviso primeiro', text: 'Sempre introduza um novo gate no modo de aviso por pelo menos um sprint antes de torná-lo bloqueante. Isso permite medir a relação sinal-ruído e construir confiança do desenvolvedor antes que ele comece a quebrar builds.' },
          ],
        },
        developerFriendlyConclusion: {
          content: [
            'Um bom pipeline consciente de IA parece uma rede de segurança, não um percurso de obstáculos arbitrário.',
          ],
        },
        gateEffectiveness: {
          id: 'gate-effectiveness',
          title: 'Como saber se o quality gate realmente funciona?',
          content: [
            '**Um gate funciona quando uma verificação reprovada de fato impede o merge e os desenvolvedores continuam confiando nos achados.** Confira as duas coisas e repita após mudar o pipeline.',
          ],
          items: [
            '**Torne a falha obrigatória:** exija as verificações na proteção de branch; um painel sozinho não impede nada.',
            '**Quebre uma regra de propósito:** abra um pull request de teste com um pacote inventado e confirme que ele não pode ser mesclado.',
            '**Amostre os achados:** rotule-os semanalmente como verdadeiros ou falsos, por gate.',
            '**Deixe as verificações determinísticas bloquearem:** mantenha comentários de IA consultivos até medi-los; o modelo revisor pode repetir os erros do gerador.',
            '**Acompanhe defeitos que escaparam:** após um bug em produção, adicione o teste ou a regra que o teria detectado.',
            '**Avalie também recursos com LLM:** se seu produto chama um modelo, rode no CI um conjunto fixo de avaliação com seus limites.',
          ],
        },

        example: {
          id: 'example',
          title: 'Exemplo: Estender um gate clássico para código gerado por IA',
          content: [
            '**Você pode evoluir um gate existente de "testes + cobertura + lint" para um gate consciente de IA adicionando verificações direcionadas por cima.** Não é necessária uma reconstrução completa do pipeline.',
            'Gate de linha de base:',
          ],
          items: [
            'Executar testes unitários.',
            'Impor cobertura geral mínima.',
            'Executar linters e formatters.',
          ],
        },
        exampleExtension: {
          content: ['Extensão consciente de IA:'],
          items: [
            '**Cobertura de código novo/alterado:** exija um limite de cobertura mais alto para novas linhas do que para código legado.',
            '**Verificação de dependências:** falhe se um novo pacote for desconhecido, não aprovado ou obviamente suspeito.',
            '**Verificação de realidade de APIs:** escaneie chamadas para funções ou endpoints que não existem em sua base de código ou versões oficiais do SDK.',
            '**Escaneamento de segurança:** exija zero achados altos/críticos em arquivos alterados.',
            '**Rótulo de revisão manual:** se a IA contribuiu mais de N linhas em um arquivo, exija aprovação humana explícita de um desenvolvedor sênior antes do merge.',
          ],
        },
        exampleConclusion: {
          content: [
            'Essa abordagem evita uma reconstrução completa do seu processo enquanto direciona diretamente os riscos específicos da IA.',
          ],
        },
        howToStart: {
          id: 'how-to-start',
          title: 'Passo a passo: como configurar verificações de qualidade conscientes de IA?',
          numberedItems: [
            '**Adicione uma etapa de validação de dependências: verifique se todos os pacotes importados realmente existem em seu gerenciador de pacotes.** Antes de executar os testes, confirme que cada pacote mencionado em instruções `import` ou `require` existe em npm, pip, PyPI ou seu registro interno. Alucinações de IA frequentemente inventam nomes de pacotes que soam plausíveis.',
            '**Escaneie padrões comuns de alucinação: APIs inexistentes, funções com assinaturas erradas e flags de configuração fabricados.** Execute um linter ou script personalizado verificando se cada chamada de API corresponde à documentação real do SDK ou serviço.',
            '**Adicione um gate focado em segurança: SAST mais verificações explícitas para vulnerabilidades comuns em código IA.** Use ferramentas como Bandit (Python), ESLint-Security (JavaScript) ou Snyk. Também escaneie: padrões de injeção SQL, regras CORS excessivamente amplas, credenciais hardcoded, desserialização insegura.',
            '**Use validação de código multi-modelo para caminhos críticos (auth, pagamentos, infraestrutura).** Antes do merge, execute seu código através de múltiplos modelos de IA perguntando "Este código corresponde à lógica pretendida? Há riscos de segurança?" Sinalize divergências.',
            '**Exija revisão humana de código com foco na lógica vs. sintaxe.** Gates automatizados detectam alucinações óbvias. Os revisores de código devem verificar: isso faz o que foi pretendido? Os casos extremos são tratados? A abordagem é adequada para o caso de uso?',
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: 'Erros comuns a evitar',
          mistakes: [
            { mistake: 'Tratar o código gerado por IA como equivalente ao código escrito por humanos em risco de qualidade', problem: 'Os limites padrão de lint e testes unitários são calibrados para código escrito e revisado por humanos. O código gerado por IA pode passar em todos os gates tradicionais enquanto contém APIs alucinadas, pacotes fabricados e lógica silenciosamente errada.', fix: 'Aplique um nível de risco separado para código gerado ou modificado por IA. Use limites de cobertura mais rígidos (≥80% para novas linhas), exija escaneamentos de segurança em todos os arquivos modificados por IA e adicione verificações de existência de dependências.' },
            { mistake: 'Depender da compilação como prova de correção', problem: 'Um build bem-sucedido prova pouco: o código gerado por IA pode chamar métodos inexistentes (sobretudo em linguagens de tipagem dinâmica), importar pacotes não avaliados ou implementar lógica que viola requisitos. Compilar é necessário, mas não suficiente.', fix: 'Adicione validação em tempo de execução: testes baseados em propriedades, testes de casos extremos e testes de integração que falhariam se a lógica fosse sutilmente errada.' },
            { mistake: 'Não verificar se os pacotes sugeridos realmente existem no registro', problem: 'Modelos de linguagem frequentemente inventam nomes de pacotes plausíveis quando não conhecem o correto. Desenvolvedores que executam npm install ou pip install em um nome alucinado podem instalar um pacote malicioso registrado mais tarde por um atacante (slopsquatting).', fix: 'Execute uma etapa de validação de dependências que chame a API do registro npm/PyPI/Maven para cada nova importação de pacote. Falhe o build se o pacote não puder ser resolvido ou não tiver histórico de publicação.' },
            { mistake: 'Iniciar novos gates no modo de bloqueio sem dados', problem: 'Um novo gate introduzido como bloqueador rígido encontrará falsos positivos, criando atrito e erosão da confiança do desenvolvedor. As equipes buscarão contornar ou remover o gate.', fix: 'Execute cada novo gate no modo de aviso por pelo menos um sprint. Meça a relação sinal-ruído, corrija falsos positivos e só promova para bloqueio quando o gate for demonstravelmente confiável.' },
            { mistake: 'Omitir dashboards e métricas específicos de IA', problem: 'Sem visibilidade sobre quantos problemas relacionados a alucinações foram detectados, as equipes não podem justificar a sobrecarga dos gates conscientes de IA ou ajustá-los efetivamente.', fix: 'Instrumente seu CI para marcar problemas por categoria. Exponha um resumo semanal de problemas detectados por categoria.' },
          ],
        },
        regionalContext: {
          id: 'regional-context',
          title: 'Considerações regionais para qualidade de código IA',
          content: [
            '**Quais verificações de IA você precisa executar depende da sua região, setor e dados.** As notas abaixo são uma visão geral, não aconselhamento jurídico.',
          ],
          items: [
            '**UE (RGPD / NIS2):** o artigo 25 do RGPD exige proteção de dados desde a concepção e por padrão; revisar e testar código que trata dados pessoais ajuda a demonstrar isso. A NIS2 inclui a segurança da cadeia de suprimentos entre as medidas de gestão de risco para entidades essenciais e importantes, aplicada por leis nacionais.',
            '**Estados Unidos (SOC 2 / FedRAMP):** auditorias SOC 2 examinam controles de gestão de mudanças, então mantenha revisão humana rastreável das mudanças geradas por IA. O FedRAMP tem requisitos próprios de varredura de vulnerabilidades e inventário; verifique a baseline aplicável ao seu serviço.',
            '**Japão (AI Guidelines for Business do METI e do MIC, publicadas pela primeira vez em 2024):** são diretrizes não vinculantes e baseadas em risco. Documentar como você verifica o código gerado por IA combina com essa abordagem.',
            '**China (Lei de Cibersegurança / Lei de Segurança de Dados / PIPL):** essas leis regem como sistemas tratam dados na China, tenha uma pessoa ou um modelo escrito o código. Confirme localmente quais obrigações de revisão se aplicam.',
          ],
        },
        faqSection: {
          id: 'faq',
          title: 'Perguntas frequentes',
          faqs: [
            { q: 'O que é uma verificação de qualidade de build consciente de IA?', a: 'Uma verificação de qualidade de build consciente de IA é um gate CI/CD projetado para detectar modos de falha específicos do código gerado por IA: APIs alucinadas, nomes de pacotes fabricados e erros lógicos que compilam mas violam os requisitos.' },
            { q: 'Em que o código gerado por IA difere do código escrito por humanos em risco de qualidade?', a: 'O código gerado por IA introduz modos de falha estruturais que o código escrito por humanos raramente apresenta: nomes de pacotes inventados, chamadas de métodos ausentes das suas versões de SDK e código que satisfaz testes superficiais enquanto implementa incorretamente os requisitos.' },
            { q: 'Como detecto nomes de pacotes alucinados no meu pipeline CI/CD?', a: 'Adicione uma etapa de validação de dependências que verifique se cada pacote importado realmente existe em seu registro de destino antes de executar os testes. Pacotes que não podem ser resolvidos ou não têm histórico de publicação devem falhar o build imediatamente.' },
            { q: 'Quais verificações de segurança devo adicionar para código gerado por IA?', a: 'Execute ferramentas SAST como Bandit (Python), ESLint-Security (JavaScript) ou Snyk em cada arquivo modificado. Exija zero novos achados altos ou críticos em caminhos de código modificados por IA.' },
            { q: 'Uma API alucinada é o mesmo que um erro em tempo de execução?', a: 'Uma API alucinada é um método, parâmetro ou opção de configuração que um modelo inventa e que não existe no seu SDK ou serviço. Em código de tipagem dinâmica, ela pode parecer correta, passar no lint e só falhar quando a linha é executada. O erro em execução é o sintoma; a detecção de alucinações busca a causa antes no pipeline.' },
            { q: 'Posso usar ferramentas de IA para revisar código gerado por IA?', a: 'Sim. A verificação cruzada multi-modelo é um padrão eficaz: um modelo gera código, um modelo diferente o revisa. Isso funciona melhor em caminhos de risco crítico como autenticação, processamento de pagamentos ou configuração de infraestrutura.' },
            { q: 'Como introduzo verificações de qualidade conscientes de IA sem atrasar minha equipe?', a: 'Inicie todas as novas regras no modo de aviso para coletar dados antes de bloquear merges. Permita exceções documentadas para que as equipes possam continuar em casos incomuns mas válidos enquanto deixam uma trilha de auditoria.' },
            { q: 'O que é slopsquatting e por que é perigoso para o desenvolvimento assistido por IA?', a: 'O slopsquatting ocorre quando um modelo de IA inventa um nome de pacote que soa plausível mas não existe em nenhum registro. Se um atacante registrar mais tarde esse nome com código malicioso, qualquer desenvolvedor que executar npm install ou pip install nele executa o payload do atacante.' },
            { q: 'Como as ferramentas de revisão de código com IA lidam com falsos positivos e alucinações?', a: 'As abordagens comuns são dar ao revisor mais contexto do repositório, confirmar os achados com testes ou análise estática antes de bloquearem um merge e coletar feedback dos desenvolvedores sobre comentários errados. As ferramentas variam, então meça nos seus próprios pull requests: rotule uma amostra de comentários como corretos ou errados e mantenha os comentários de IA consultivos até a taxa de erro ser aceitável.' },
            { q: 'Como configurar quality gates no CI/CD que bloqueiem código ruim de IA antes do merge?', a: 'Rode testes, SAST e uma checagem de dependências em cada pull request, torne esses jobs verificações obrigatórias na branch protegida e exija aprovação humana para mudanças em autenticação, pagamentos e infraestrutura. Depois prove que funciona: abra um pull request de teste com um nome de pacote inventado de propósito e confirme que o merge é bloqueado. Se seu produto chama um modelo de linguagem, rode também no CI um conjunto fixo de avaliação com limites definidos por você.' },
            { q: 'Quais regras de proteção de dados se aplicam ao código gerado por IA?', a: 'As regras valem para os dados pessoais que seu software trata, independentemente de quem escreveu o código. No Brasil, a LGPD prevê medidas de segurança desde a concepção de produtos e serviços (art. 46), e a ANPD é a autoridade responsável. Revise e teste código de IA que toca dados pessoais como qualquer outro e verifique o que seu assistente de código envia ao fornecedor. Informação geral, não aconselhamento jurídico.' },
            { q: 'Uma equipe pequena sem especialistas em segurança pode usar essas verificações?', a: 'Sim, começando pequeno: adicione primeiro uma checagem de dependências e uma ferramenta SAST, torne-as obrigatórias nos pull requests quando os falsos positivos forem aceitáveis e peça que uma segunda pessoa revise mudanças em autenticação, pagamentos e dados pessoais. Adicione outros gates só quando conseguir mantê-los.' },
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Leituras relacionadas',
          items: [
            '[Escreva melhor código com IA](/pt/prompt-engineering/write-better-code-with-ai) — como estruturar prompts para geração de código que produz saída revisável',
            '[Revisão de código IA: ferramentas e verificação](/pt/prompt-engineering/ai-code-review) — usando IA para revisar qualidade de código e segurança',
            '[O que é prompt engineering?](/pt/prompt-engineering/what-is-prompt-engineering) — princípios fundamentais para saída confiável de IA',
            '[Injeção de prompts e segurança](/pt/prompt-engineering/prompt-injection-and-security) — padrões de ataque que afetam pipelines de desenvolvimento assistido por IA',
            '[Alucinações de IA: como pará-las](/pt/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — técnicas para reduzir alucinações em saídas geradas por IA',
            '[Como avaliar a qualidade do prompt](/pt/prompt-engineering/how-to-evaluate-prompt-quality) — frameworks de avaliação aplicáveis à qualidade de geração de código',
          ],
        },
        sources: {
          id: 'sources',
          title: 'Fontes',
          items: [
            '[OWASP Top 10 para Aplicações LLM](https://owasp.org/www-project-top-10-for-large-language-model-applications/) — OWASP, 2025. Riscos de segurança específicos para código gerado por LLM e desenvolvimento assistido por IA.',
            '[Documentação do GitHub CodeQL](https://codeql.github.com/docs/) — GitHub. Motor de análise estática usado para escaneamento de segurança de caminhos de código modificados por IA.',
            '[Spracklen et al., "We Have a Package for You!"](https://arxiv.org/abs/2406.10279) — USENIX Security 2025.',
            '[Veracode 2025 GenAI Code Security Report](https://www.veracode.com/blog/genai-code-security-report/) — Veracode, 2025.',
            '[Pearce et al., "Asleep at the Keyboard?"](https://arxiv.org/abs/2108.09293) — 2021.',
            '[Snyk: Slopsquatting Mitigation Strategies](https://snyk.io/articles/slopsquatting-mitigation-strategies/) — Snyk.',
            '[NIST AI Risk Management Framework (AI RMF 1.0)](https://airc.nist.gov/Home) — NIST, 2023. Framework para gerenciar riscos de sistemas de IA incluindo qualidade de código e governança.',
          ],
        },
      },
    },
    fr: {
      freshness_tier: 'semi_annual',
      next_refresh_due: '2027-06-13',
      theme: 'Fundamentals',
      designSkin: 'hub',
      heroImage: '/images/build-quality-checks-overview-hero-fr.webp',
      title: 'Qualité CI/CD pour code généré par IA : détecter hallucinations et dépendances fabriquées',
      seoTitle: 'Qualité du Code IA : Détecter les Hallucinations en CI/CD',
      metaDescription: 'Ajoutez des contrôles qualité IA à votre pipeline CI/CD : validation des dépendances, vérification des API, détection du slopsquatting et revue multi-modèle. Guide pas-à-pas.',
      ogTitle: '3 façons dont le code IA casse votre CI/CD — et comment y remédier',
      ogDescription: 'Le code généré par IA peut sembler correct tout en utilisant des paquets ou des API inexistants. Les tests classiques peuvent le manquer. Voici comment construire des gates qui en interceptent davantage.',
      twitterTitle: 'Votre CI/CD détecte-t-il les hallucinations IA ? Quoi ajouter',
      twitterDescription: 'Le code IA peut halluciner des paquets, des API et de la logique, sans que votre CI/CD le voie. Ajoutez ces gates. Guide + checklist.',
      intro: '**Le code généré par IA peut échouer d’une façon que les gates qualité classiques ne voient pas : le test 2025 de Veracode sur plus de 100 modèles a trouvé des failles de sécurité dans 45 % des échantillons de code générés, et une étude présentée à USENIX Security 2025 a montré que 19,7 % des packages recommandés par les modèles testés n’existaient pas.** Pour maintenir ces hallucinations hors de la production, les checks qualité doivent évoluer en pipelines adaptés à l\'IA, capables de détecter API irréelles, dépendances fictives et logique erronée avant le merge.',
      publishDate: '2026-03-24',
      dateModified: '2026-12-13',
      readTime: '12 min de lecture',
      educationalLevel: 'Intermediate',
      audience: 'Responsables d\'équipes de développement et ingénieurs DevOps intégrant des assistants de codage IA dans leurs pipelines CI/CD de production',
      primaryTerm: 'vérifications qualité CI/CD pour l\'IA',
      aboutTopics: ['Sécurité CI/CD', 'Hallucinations du code IA', 'Validation des dépendances'],
      toc: [
        { label: 'Points clés', anchor: '#key-takeaways' },
        { label: 'Qu\'est-ce qui change quand l\'IA écrit votre code ?', anchor: '#what-changes' },
        { label: 'Quels types d\'hallucinations votre pipeline doit-il détecter ?', anchor: '#hallucination-types' },
        { label: 'À quoi ressemble une architecture CI/CD adaptée à l\'IA ?', anchor: '#architecture' },
        { label: 'Quelles vérifications concrètes ajouter pour le code IA ?', anchor: '#concrete-checks' },
        { label: 'Comment empêcher l’installation de packages hallucinés ?', anchor: '#dependency-hardening' },
        { label: 'Comment gérer les hallucinations dans le pipeline ?', anchor: '#hallucination-handling' },
        { label: 'Comment rendre les checks qualité conviviaux pour les développeurs ?', anchor: '#developer-friendly' },
        { label: 'Comment savoir si le quality gate fonctionne vraiment ?', anchor: '#gate-effectiveness' },
        { label: 'Exemple : étendre une gate classique pour le code IA', anchor: '#example' },
        { label: 'Étape par étape : mettre en place des vérifications adaptées à l\'IA', anchor: '#how-to-start' },
        { label: 'Erreurs courantes à éviter', anchor: '#common-mistakes' },
        { label: 'Considérations régionales', anchor: '#regional-context' },
        { label: 'FAQ', anchor: '#faq' },
        { label: 'Lectures complémentaires', anchor: '#related-reading' },
        { label: 'Sources', anchor: '#sources' },
      ],
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'Qualité CI/CD pour code généré par IA : détecter hallucinations et dépendances fabriquées',
        description: 'Concevoir des gates qualité CI/CD pour le code généré par IA. Inclut la détection des hallucinations, la validation des dépendances, les gates sécurité et les bonnes pratiques.',
        url: 'https://www.promptquorum.com/fr/prompt-engineering/build-quality-checks',
        inLanguage: 'fr',
        datePublished: '2026-03-24',
        dateModified: '2026-12-13',
        author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com', logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' } },
        image: buildOgImageObject(OG_SLUG, 'fr'),
        keywords: ['gates qualité', 'CI/CD', 'hallucinations IA', 'revue de code', 'analyse statique', 'validation des dépendances', 'checks de build'],
        proficiencyLevel: 'Intermediate',
        audience: { '@type': 'Audience', audienceType: 'Responsables d\'équipes de développement et ingénieurs DevOps intégrant des assistants IA' },
        about: [
          { '@type': 'Thing', name: 'Qualité du code IA' },
          { '@type': 'Thing', name: 'Pipelines CI/CD' },
          { '@type': 'Thing', name: 'Détection des hallucinations' },
        ],
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
        mentions: [
          { '@type': 'SoftwareApplication', name: 'SAST' },
          { '@type': 'SoftwareApplication', name: 'DAST' },
          { '@type': 'SoftwareApplication', name: 'Snyk' },
          { '@type': 'SoftwareApplication', name: 'Bandit' },
        ],
      },
      howToSchema: {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: 'Comment mettre en place des vérifications qualité CI/CD adaptées à l\'IA',
        inLanguage: 'fr',
        step: [
          { '@type': 'HowToStep', name: 'Ajouter une étape de validation des dépendances', text: 'Vérifiez que tous les packages importés existent réellement dans votre gestionnaire de packages. Confirmez que chaque instruction import ou require se résout vers un vrai package dans npm, pip, PyPI ou votre registre interne.' },
          { '@type': 'HowToStep', name: 'Scanner les patterns d\'hallucination', text: 'Exécutez un linter ou un script personnalisé qui vérifie chaque appel API par rapport à la documentation réelle du SDK ou du service. Signalez les appels vers des méthodes ou endpoints absents de votre codebase ou de vos versions SDK.' },
          { '@type': 'HowToStep', name: 'Ajouter une gate orientée sécurité', text: 'Exécutez des outils SAST comme Bandit (Python), ESLint-Security (JavaScript) ou Snyk sur les fichiers modifiés. Recherchez les injections SQL, les règles CORS trop permissives, les credentials en dur et la désérialisation non sécurisée.' },
          { '@type': 'HowToStep', name: 'Utiliser la validation multi-modèles pour les chemins critiques', text: 'Pour le code touchant l\'authentification, les paiements ou l\'infrastructure, soumettez-le à plusieurs modèles IA en demandant s\'il correspond à la logique prévue et s\'il présente des risques de sécurité.' },
          { '@type': 'HowToStep', name: 'Exiger une revue humaine axée sur la logique', text: 'Les gates automatisées détectent les hallucinations évidentes. Les relecteurs doivent vérifier : ce code fait-il ce qui était prévu ? Les cas limites sont-ils gérés ? L\'approche est-elle adaptée au cas d\'usage ?' },
        ],
      },
      sections: {
        tldr: {
          id: 'key-takeaways',
          title: 'Points clés',
          isTldr: true,
          items: [
            'Le code IA introduit de nouvelles classes d\'erreurs — API hallucinées, dépendances fabriquées, logique invalide — que les gates qualité classiques ne détectent pas.',
            'Traitez les hallucinations comme un risque structurel : partez du principe qu\'elles surviendront partout où l\'IA est autorisée à écrire ou refactoriser du code.',
            'Une architecture de gates adaptée à l\'IA superpose des checks pre-commit, des politiques PR, une analyse CI approfondie, des gates sécurité et un feedback en production.',
            'Les checks spécifiques à l\'IA incluent la validation des dépendances, les vérifications de réalité des API, des seuils de couverture plus élevés pour le nouveau code et des gates sécurité renforcées.',
            'Des gates conviviales expliquent clairement les échecs, distinguent avertissements et blocages, autorisent les dérogations documentées et minimisent les faux positifs.',
          ],
        },
        definition: {
          id: 'what-changes',
          title: 'Qu\'est-ce qui change quand l\'IA écrit votre code ?',
          content: [
            '**Quand l\'IA écrit du code, les gates qualité doivent se défendre contre une nouvelle classe de problèmes : API hallucinées, dépendances fabriquées et patterns qui semblent corrects mais échouent à l\'exécution ou sous attaque.** C\'est structurellement différent de ce que lint et tests unitaires ont été conçus à détecter.',
            'Ces problèmes apparaissent dans de nombreux langages et modèles. Problèmes typiques du [code généré par IA](/fr/prompt-engineering/write-better-code-with-ai) :',
          ],
          items: [
            '**Vulnérabilités de sécurité :** le code généré peut contenir des bugs exploitables, surtout dans la validation des entrées, l’authentification et la cryptographie. Une étude universitaire de 2021 sur GitHub Copilot a jugé vulnérables environ 40 % de 1 689 programmes générés dans des scénarios sensibles.',
            '**Packages fabriqués :** les modèles de langage recommandent parfois des bibliothèques ou noms de packages inexistants, ouvrant la voie à des attaques de typosquatting/slopsquatting si des attaquants enregistrent ces noms plus tard.',
            '**API et fonctions hallucinées :** les modèles peuvent inventer des méthodes, paramètres ou flags de configuration absents de vos SDK réels ou services internes.',
            '**Logique violant les exigences :** du code qui compile et passe les tests superficiels mais fait la mauvaise chose par rapport aux exigences originales (par exemple, confondre `montantDû` et `montantPayé`).',
            '**Valeurs par défaut non sécurisées :** utilisation de patterns non sécurisés comme des règles CORS trop permissives, une validation JWT laxiste, des politiques de mots de passe faibles ou des logs de debug exposant des données sensibles.',
          ],
          callouts: [
            { type: 'key-point', label: 'Faits clés', text: 'Seuil de couverture ≥80 % recommandé pour les lignes générées par IA. Architecture en 5 étapes : pre-commit → révision PR → CI → sécurité → monitoring en production. Zéro nouveau finding critique exigé sur les fichiers modifiés.' },
            { type: 'warning', label: 'Risque de slopsquatting', text: 'Quand un modèle IA invente un nom de package, des attaquants peuvent enregistrer ce nom avec du code malveillant. Dès que votre équipe exécute npm install ou pip install dessus, le code peut s\'exécuter dans votre environnement de build. Voir aussi : [Injection de prompts et sécurité](/fr/prompt-engineering/prompt-injection-and-security).' },
          ],
        },
        definitionConclusion: {
          content: ['Les checks classiques (lint, tests unitaires, seuils de couverture) en détectent une partie, mais n\'ont pas été conçus pour les comportements hallucinés avec confiance.'],
        },
        hallucinations: {
          id: 'hallucination-types',
          title: 'Quels types d\'hallucinations votre pipeline doit-il détecter ?',
          content: [
            '**Les hallucinations de code ne sont pas seulement des erreurs de syntaxe ; elles incluent des fabrications logiques, structurelles et au niveau des dépendances qui passent souvent les vérifications superficielles.** Pour concevoir des gates efficaces, il faut comprendre chaque catégorie. Pour les techniques de réduction au niveau du prompt, voir [Hallucinations IA : comment les stopper](/fr/prompt-engineering/ai-hallucinations-why-ai-makes-things-up).',
            'Catégories courantes à couvrir :',
          ],
          items: [
            '**Hallucinations logiques :** algorithmes incorrects, gestion manquante des cas limites, code « happy-path only » qui échoue sur des données réelles.',
            '**Erreurs de mapping/typage :** hypothèses incorrectes sur les types ou mappings entre objets du domaine, entraînant une corruption silencieuse des données.',
            '**Confusion de nommage :** noms de variables ou fonctions inversés ou mal utilisés d\'une façon qui compile encore mais viole les règles métier.',
            '**Hallucinations de ressources :** consommation mémoire ou CPU non bornée (par exemple, charger des tables entières en mémoire), ignorant les contraintes de performance.',
            '**Hallucinations API/bibliothèque :** appels à des méthodes, endpoints ou options de configuration absents de vos versions de bibliothèques ou services.',
            '**Hallucinations de sécurité :** code qui semble structuré et « sécurisé » mais omet silencieusement des vérifications essentielles comme l\'autorisation, la sanitisation ou le rate limiting.',
          ],
          snippets: [
            { type: 'in-one-sentence', text: 'Une hallucination de code est toute sortie générée par IA — un nom de package, une méthode API, un flag de configuration ou un algorithme — qui ne correspond à rien qui existe ou fonctionne réellement dans votre environnement.' },
            { type: 'in-plain-terms', text: 'Imaginez une IA qui vous donne avec assurance des indications vers une rue qui n\'existe pas. Les indications semblent plausibles, mais elles ne mènent nulle part — ou quelque part de dangereux.' },
          ],
          callouts: [
            { type: 'key-point', label: 'Structurel vs syntaxique', text: 'En Python ou JavaScript, l’appel d’une méthode inexistante peut passer le lint et n’échouer qu’à l’exécution. Les vérificateurs de types et un lint connaissant le SDK détectent beaucoup de ces appels, mais pas une valeur de configuration erronée ni un comportement faux. D’où le besoin de couches au-delà du lint et des tests unitaires.' },
          ],
        },
        hallucinationsConclusion: {
          content: ['Un système de build robuste doit supposer que ces erreurs apparaîtront partout où l\'IA est autorisée à écrire ou refactoriser du code.'],
        },
        architecture: {
          id: 'architecture',
          title: 'À quoi ressemble une architecture CI/CD adaptée à l\'IA ?',
          content: [
            '**Les checks qualité adaptés à l\'IA doivent former une gate multi-étapes : filtres pre-commit, politiques au niveau PR, analyse approfondie en CI et monitoring post-déploiement.** Aucune étape seule ne détecte tous les modes d\'échec.',
            'Une architecture pratique :',
          ],
          items: [
            '**Pre-commit / hooks locaux** — Appliquer le formatage et le lint de base. En option : interdire le commit direct de larges diffs générés par IA sans résumé humain des changements.',
            '**Gate qualité au niveau PR** — Ajouter des checks spécifiques à l\'IA par-dessus les checks normaux : tests unitaires, seuils de couverture, style, analyse statique, plus des checks IA (détecter les packages inconnus ou inexistants, vérifier l\'existence des API référencées, signaler les nouveaux endpoints sans tests).',
            '**Analyse CI approfondie** — Exécuter des suites de tests étendues et des tests à base de propriétés pour le code touché par IA. Utiliser des [scanners sécurité (SAST/DAST)](/fr/prompt-engineering/ai-code-review) sur les chemins de code nouvellement modifiés. Analyser la complexité et les hotspots de performance potentiels.',
            '**Détection de patterns et de dérives** — Comparer le nouveau code aux patterns établis du projet : architecture, gestion des erreurs, logging. Signaler le code qui s\'écarte fortement des idiomes habituels.',
            '**Gates sécurité et dépendances** — Exiger « zéro nouvelle vulnérabilité critique » des outils de sécurité sur les lignes modifiées. Bloquer les builds si de nouvelles dépendances sont non approuvées, non épinglées ou de sources suspectes.',
            '**Monitoring en production et feedback** — Suivre les taux d\'erreur, la latence et l\'utilisation des ressources pour les endpoints récemment modifiés par des changements IA. Réintégrer les incidents dans les prompts et règles qualité.',
          ],
          callouts: [
            { type: 'pro-tip', label: 'Commencer par la validation des dépendances', text: 'Commencez par vérifier l’existence des dépendances : c’est peu coûteux et la réponse est nette. Un package qui existe n’est pas forcément sûr, ajoutez ensuite des contrôles sur l’ancienneté, les mainteneurs et une liste autorisée.' },
          ],
        },
        architectureConclusion: {
          content: ['Cette approche en couches traite le code généré par IA comme une catégorie de risque de première classe, pas seulement comme « plus de code ».'],
        },
        concreteChecks: {
          id: 'concrete-checks',
          title: 'Quelles vérifications concrètes ajouter pour le code généré par IA ?',
          content: [
            '**Pour rendre les gates qualité adaptées à l\'IA, ajoutez des checks explicites pour les hallucinations, la fabrication de dépendances et les valeurs par défaut non sécurisées.** Ces checks s\'intègrent dans n\'importe quel système CI/CD comme policy-as-code.',
            'Exemples de politiques applicables :',
          ],
          items: [
            '**Tests et couverture** — Couverture minimale pour les lignes nouvelles ou modifiées (par exemple ≥80 %). Tests obligatoires pour tous les nouveaux endpoints publics, jobs en arrière-plan ou fonctions exportées.',
            '**Gates sécurité** — Zéro nouveau finding critique des outils SAST ou scanners de dépendances sur le code modifié. Exiger une revue manuelle pour le code IA touchant l\'authentification, les paiements, les fonctions admin ou les données personnelles. Guide outillage : [Revue de code IA : outils et méthodes](/fr/prompt-engineering/ai-code-review).',
            '**Checks de sanité des dépendances** — Les nouveaux packages doivent exister dans le registre cible et satisfaire des signaux minimaux de maturité (téléchargements, étoiles, date de dernière publication), sauf exception explicite. Les typosquats connus font échouer le build immédiatement.',
            '**Vérifications de réalité des API** — Analyse statique s\'assurant que toutes les méthodes et endpoints appelés existent dans votre codebase ou SDK documenté. En option : restreindre l\'usage à une liste approuvée d\'API dans les zones sensibles.',
            '**Checks de patterns et de performance** — Appliquer les wrappers standard de gestion d\'erreurs et de logging. Signaler les nouvelles fonctions avec une complexité inhabituellement élevée ou des patterns O(n²)/O(n³) évidents.',
          ],
          callouts: [
            { type: 'best-practice', label: 'Seuil de couverture', text: 'Appliquez un seuil de couverture plus strict aux lignes générées par IA qu\'au code legacy. Du code legacy à 60 % de couverture peut être acceptable ; du code nouvellement généré par IA devrait atteindre ≥80 % avant le merge.' },
          ],
        },
        concreteChecksConclusion: {
          content: ['Beaucoup de ces checks peuvent être implémentés comme « policy as code » dans votre système CI, des linters personnalisés ou des plugins spécialisés.'],
        },
        dependencyHardening: {
          id: 'dependency-hardening',
          title: 'Comment empêcher l’installation de packages hallucinés ?',
          content: [
            '**Vérifier qu’un package existe ne suffit pas, car un attaquant peut enregistrer un nom halluciné avant que vous l’installiez.** Une étude d’USENIX Security 2025 sur 576 000 échantillons de code Python et JavaScript a montré que 19,7 % des packages recommandés n’existaient pas (en moyenne au moins 5,2 % pour les modèles commerciaux et 21,7 % pour les modèles open source), et 43 % des noms hallucinés retestés sont revenus lors des 10 répétitions.',
          ],
          items: [
            '**Vérifiez plus que l’existence :** date de publication, historique des téléchargements, mainteneurs et dépôt lié avant d’approuver un nouveau package.',
            '**Installez depuis un lockfile :** `npm ci` ou `pip install --require-hashes` pour que la CI n’installe que ce qui a été relu.',
            '**Limitez les sources :** liste autorisée ou proxy de registre privé.',
            '**Encadrez les scripts d’installation :** si le projet le permet, installez avec `npm ci --ignore-scripts`.',
            '**Testez les nouveaux packages à l’écart :** dans un environnement sans identifiants de production.',
          ],
        },

        hallucinationHandling: {
          id: 'hallucination-handling',
          title: 'Comment gérer les hallucinations explicitement dans le pipeline ?',
          content: [
            '**Les hallucinations sont une classe de défauts structurels, pas des bugs temporaires ; votre système de build doit supposer qu\'elles se produisent et se concentrer sur la détection et le confinement.** Cet état d\'esprit détermine quels outils et tests prioriser.',
            'Stratégies pratiques :',
          ],
          items: [
            '**Vérification basée sur l\'exécution** — Ne vous fiez pas à la compilation seule. Exécutez des tests ciblés qui soumettent le code généré par IA à des cas limites, des entrées invalides et des données aléatoires. Les tests à base de propriétés sont particulièrement efficaces pour détecter les erreurs logiques et de mapping.',
            '**Ancrage avec du contexte réel** — Quand vous utilisez l\'IA pour proposer des changements, fournissez des schémas réels, des spécifications API et des fichiers de configuration en contexte. Cela réduit les risques de fonctions et paramètres inventés.',
            '**Analyse hybride statique + IA** — Combinez l\'analyse statique classique avec la revue basée sur l\'IA. Les outils statiques excellent en analyse de flux de données ; les réviseurs IA excellent pour lire l\'intention et repérer les écarts aux exigences.',
            '**Validation croisée multi-modèles** — Pour les changements importants, demandez à un modèle de générer le code et à un autre de le réviser. Les passages où les réviseurs divergent peuvent être signalés pour attention humaine.',
            '**Blacklists et règles d\'hallucination** — Quand vous découvrez des patterns hallucinés récurrents, encodez-les comme règles explicites. Les occurrences futures provoquent automatiquement un échec de build ou un avertissement fort.',
          ],
          callouts: [
            { type: 'warning', label: 'Compilation ≠ Correctness', text: 'Une fonction générée par IA peut compiler proprement, passer tous les tests existants et toujours implémenter silencieusement une exigence de façon incorrecte. Testez toujours les nouveaux chemins de code avec au moins un test qui échouerait si la logique était inversée.' },
          ],
        },
        hallucinationHandlingConclusion: {
          content: ['En traitant les hallucinations comme une classe de défauts attendue, vous pouvez concevoir des tests et des gates qui en détectent davantage.'],
        },
        developerFriendly: {
          id: 'developer-friendly',
          title: 'Comment rendre les checks qualité IA conviviaux pour les développeurs ?',
          content: [
            '**Les gates qualité ne fonctionnent que si les développeurs leur font confiance ; les checks adaptés à l\'IA doivent être transparents, expliquer clairement les échecs et éviter les faux positifs bruyants.** Des taux élevés de faux positifs poussent les équipes à désactiver ou contourner les gates.',
            'Directives :',
          ],
          items: [
            '**Expliquer le « pourquoi » de chaque échec** — Les messages d\'erreur doivent montrer exactement quelle ligne ou quel package a violé quelle règle, et idéalement lier à la documentation sur la façon de le corriger.',
            '**Distinguer blocages forts et avertissements** — Pour les nouvelles règles, démarrer en mode « avertissement » ; promouvoir en « bloquant » seulement quand le ratio signal/bruit est acceptable.',
            '**Autoriser les dérogations documentées** — Fournir un mécanisme de dérogation documenté pour que les équipes puissent avancer quand c\'est approprié tout en laissant une trace d\'audit.',
            '**Mesurer les faux positifs et itérer** — Suivre la fréquence à laquelle une gate bloque des changements valides. Ajuster les seuils, affiner les règles ou réduire le périmètre selon les besoins.',
            '**Exposer des tableaux de bord spécifiques à l\'IA** — Montrer combien de problèmes liés au code IA ont été détectés, combien de vulnérabilités ont été évitées et combien de dépendances hallucinées ont été bloquées.',
          ],
          callouts: [
            { type: 'pro-tip', label: 'Déploiement warning-first', text: 'Introduisez toujours une nouvelle gate en mode avertissement pendant au moins un sprint avant de la rendre bloquante. Cela vous permet de mesurer le ratio signal/bruit et de renforcer la confiance des développeurs.' },
          ],
        },
        developerFriendlyConclusion: {
          content: ['Un bon pipeline adapté à l\'IA ressemble à un filet de sécurité, pas à un parcours d\'obstacles arbitraire.'],
        },
        gateEffectiveness: {
          id: 'gate-effectiveness',
          title: 'Comment savoir si le quality gate fonctionne vraiment ?',
          content: [
            '**Un gate fonctionne quand un contrôle en échec bloque réellement le merge et que les développeurs gardent confiance dans ses constats.** Vérifiez les deux, puis revérifiez après tout changement du pipeline.',
          ],
          items: [
            '**Rendez l’échec contraignant :** exigez les contrôles dans la protection de branche ; un tableau de bord seul n’arrête rien.',
            '**Enfreignez une règle exprès :** ouvrez une pull request de test avec un package inventé et vérifiez qu’elle ne peut pas être mergée.',
            '**Échantillonnez les constats :** classez-les chaque semaine en vrais ou faux, gate par gate.',
            '**Laissez bloquer les contrôles déterministes :** gardez les commentaires IA consultatifs tant qu’ils ne sont pas mesurés ; un modèle relecteur peut répéter les erreurs du générateur.',
            '**Suivez les défauts passés au travers :** après un bug en production, ajoutez le test ou la règle qui l’aurait détecté.',
            '**Évaluez aussi les fonctions LLM :** si votre produit appelle un modèle, lancez en CI un jeu d’évaluation fixe avec vos seuils.',
          ],
        },

        example: {
          id: 'example',
          title: 'Exemple : étendre une gate classique pour le code généré par IA',
          content: [
            '**Vous pouvez faire évoluer une gate existante « tests + couverture + lint » en une gate adaptée à l\'IA en superposant des checks ciblés.** Aucune reconstruction complète du pipeline n\'est nécessaire.',
            'Gate de base :',
          ],
          items: ['Exécuter les tests unitaires.', 'Appliquer la couverture globale minimale.', 'Exécuter les linters et formatters.'],
        },
        exampleExtension: {
          content: ['Extension adaptée à l\'IA :'],
          items: [
            '**Couverture du code nouveau/modifié :** exiger un seuil de couverture plus élevé pour les nouvelles lignes que pour le code legacy.',
            '**Check de dépendances :** échouer si un nouveau package est inconnu, non approuvé ou manifestement suspect.',
            '**Vérification de réalité API :** scanner les appels vers des fonctions ou endpoints absents de votre codebase ou des versions SDK officielles.',
            '**Scan de sécurité :** exiger zéro finding critique sur les fichiers modifiés.',
            '**Label de revue manuelle :** si l\'IA a contribué plus de N lignes dans un fichier, exiger l\'approbation explicite d\'un développeur senior avant le merge.',
          ],
        },
        exampleConclusion: {
          content: ['Cette approche évite une reconstruction complète de votre processus tout en ciblant directement les risques spécifiques à l\'IA.'],
        },
        howToStart: {
          id: 'how-to-start',
          title: 'Étape par étape : comment mettre en place des vérifications qualité adaptées à l\'IA ?',
          numberedItems: [
            '**Ajouter une étape de validation des dépendances : vérifier que tous les packages importés existent dans votre gestionnaire de packages.** Avant d\'exécuter les tests, confirmez que chaque package dans les instructions `import` ou `require` existe dans npm, pip, PyPI ou votre registre interne. Les hallucinations IA inventent souvent des noms de packages plausibles.',
            '**Scanner les patterns d\'hallucination courants : API inexistantes, fonctions aux mauvaises signatures, flags de configuration inventés.** Exécuter un linter ou script personnalisé vérifiant si chaque appel API correspond à la documentation réelle du SDK ou service. Signaler les appels vers des méthodes inexistantes.',
            '**Ajouter une gate orientée sécurité : SAST plus checks explicites pour les vulnérabilités courantes du code IA.** Utiliser des outils comme Bandit (Python), ESLint-Security (JavaScript) ou Snyk. Scanner aussi : injections SQL, règles CORS trop permissives, credentials en dur, désérialisation non sécurisée.',
            '**Utiliser la validation de code multi-modèles pour les chemins critiques (auth, paiements, infrastructure).** Avant le merge, soumettre le code à plusieurs modèles IA en demandant : « Ce code correspond-il à la logique prévue ? Y a-t-il des risques de sécurité ? » Signaler les divergences.',
            '**Exiger une revue humaine axée sur la logique plutôt que la syntaxe.** Les gates automatisées détectent les hallucinations évidentes. Les relecteurs doivent vérifier : ce code fait-il ce qui était prévu ? Les cas limites sont-ils gérés ? L\'approche est-elle adaptée au cas d\'usage ?',
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: 'Erreurs courantes à éviter',
          mistakes: [
            { mistake: 'Traiter le code généré par IA comme équivalent au code humain en termes de risques qualité', problem: 'Les seuils standard de lint et tests unitaires sont calibrés pour du code écrit et relu par des humains. Le code IA peut passer toutes les gates classiques tout en contenant des API hallucinées, des packages fictifs et une logique silencieusement incorrecte.', fix: 'Appliquer un niveau de risque séparé pour le code généré ou modifié par IA. Utiliser des seuils de couverture plus stricts (≥80 % pour les nouvelles lignes), des scans sécurité sur tous les fichiers touchés par IA et des checks d\'existence des dépendances.' },
            { mistake: 'S\'appuyer sur la compilation comme preuve de correctness', problem: 'Un build réussi prouve peu de choses : le code généré par IA peut appeler des méthodes inexistantes (surtout dans les langages à typage dynamique), importer des packages non vérifiés ou implémenter une logique contraire aux exigences. La compilation est nécessaire mais pas suffisante.', fix: 'Ajouter une validation à l\'exécution : tests à base de propriétés, tests de cas limites et tests d\'intégration qui échoueraient si la logique était subtilement incorrecte. Un lint conscient du SDK est plus efficace que la vérification de types seule.' },
            { mistake: 'Ne pas vérifier si les packages suggérés existent dans le registre', problem: 'Les modèles de langage inventent fréquemment des noms de packages plausibles. Les développeurs qui installent un nom halluciné peuvent installer un package malveillant enregistré par un attaquant (slopsquatting).', fix: 'Exécuter une étape de validation qui appelle l\'API du registre npm/PyPI/Maven pour chaque nouvel import de package. Faire échouer le build si le package est non résolvable ou sans historique de publication.' },
            { mistake: 'Démarrer de nouvelles gates en mode bloquant sans données', problem: 'Une gate bloquante sans période de rodage rencontrera des faux positifs et érodera la confiance des développeurs. Les équipes chercheront des contournements.', fix: 'Exécuter chaque nouvelle gate en mode avertissement pendant au moins un sprint. Mesurer le ratio signal/bruit et ne passer en bloquant qu\'une fois la gate démontrablement fiable.' },
            { mistake: 'Omettre les tableaux de bord et métriques spécifiques à l\'IA', problem: 'Sans visibilité sur le nombre de problèmes liés aux hallucinations détectés, les équipes ne peuvent pas justifier le surcoût des gates adaptées à l\'IA ni les affiner efficacement.', fix: 'Instrumenter votre CI pour étiqueter les problèmes par catégorie. Exposer un résumé hebdomadaire des problèmes détectés par catégorie.' },
          ],
        },
        regionalContext: {
          id: 'regional-context',
          title: 'Considérations régionales pour la qualité du code IA',
          content: [
            '**Les checks IA à exécuter dépendent de votre région, de votre secteur et de vos données.** Les notes suivantes sont un aperçu général et non un avis juridique.',
          ],
          items: [
            '**UE (RGPD / NIS2) :** l’article 25 du RGPD impose la protection des données dès la conception et par défaut ; relire et tester le code qui traite des données personnelles aide à le démontrer. NIS2 cite la sécurité de la chaîne d’approvisionnement parmi les mesures de gestion des risques des entités essentielles et importantes, via les lois nationales.',
            '**États-Unis (SOC 2 / FedRAMP) :** les audits SOC 2 examinent les contrôles de gestion des changements ; gardez une revue humaine traçable des changements générés par IA. FedRAMP a ses propres exigences de scan des vulnérabilités et d’inventaire ; vérifiez le référentiel applicable à votre service.',
            '**Japon (AI Guidelines for Business du METI et du MIC, publiées pour la première fois en 2024) :** ces lignes directrices non contraignantes reposent sur les risques. Documenter vos contrôles du code généré par IA s’inscrit dans cette approche.',
            '**Chine (Loi sur la cybersécurité / Loi sur la sécurité des données / PIPL) :** ces lois encadrent le traitement des données en Chine, que le code vienne d’un humain ou d’un modèle. Faites confirmer localement les obligations de revue applicables.',
          ],
        },
        faqSection: {
          id: 'faq',
          title: 'Questions fréquentes',
          faqs: [
            { q: 'Qu\'est-ce qu\'un check qualité CI/CD adapté à l\'IA ?', a: 'Un check qualité adapté à l\'IA est une gate CI/CD conçue pour détecter les modes d\'échec spécifiques au code généré par IA : API hallucinées, noms de packages fabriqués et erreurs logiques qui compilent mais violent les exigences. Contrairement aux gates lint et couverture classiques, ces checks vérifient que les packages référencés existent réellement et que les API appelées correspondent à votre SDK ou service réel.' },
            { q: 'En quoi le code généré par IA diffère-t-il du code humain en termes de risques qualité ?', a: 'Le code IA présente des modes d\'échec structurels rares dans le code humain : noms de packages inventés absents de tout registre, appels de méthodes absents de vos versions SDK, et code qui passe les tests superficiels tout en implémentant silencieusement les exigences de façon incorrecte. Les gates classiques détectent les erreurs de syntaxe et les lacunes de couverture, mais n\'ont pas été conçues pour les hallucinations confiantes.' },
            { q: 'Comment détecter les noms de packages hallucinés dans mon pipeline CI/CD ?', a: 'Ajoutez une étape de validation des dépendances qui vérifie si chaque package importé existe dans votre registre cible (npm, PyPI, Maven, etc.) avant d\'exécuter les tests. Implémentez-la comme un hook pre-commit ou un job CI appelant l\'API du registre. Les packages non résolubles ou sans historique de publication doivent faire échouer le build immédiatement.' },
            { q: 'Quels checks de sécurité ajouter pour le code généré par IA ?', a: 'Exécutez des outils SAST comme Bandit (Python), ESLint-Security (JavaScript) ou Snyk sur chaque fichier modifié. Exigez zéro nouveau finding critique sur les chemins de code modifiés par IA. Imposez une revue manuelle pour le code IA touchant l\'authentification, les paiements, les fonctions admin ou les données personnelles.' },
            { q: 'Une API hallucinée est-elle la même chose qu\'une erreur d\'exécution ?', a: 'Une API hallucinée est une méthode, un paramètre ou une option de configuration inventés par un modèle et absents de votre SDK ou service. En code typé dynamiquement, elle peut sembler correcte, passer le lint et n’échouer qu’à l’exécution de cette ligne. L’erreur d’exécution est le symptôme ; la détection des hallucinations vise la cause plus tôt dans le pipeline.' },
            { q: 'Puis-je utiliser des outils IA pour réviser du code généré par IA ?', a: 'Oui. La validation croisée multi-modèles est un pattern efficace : un modèle génère le code, un autre le révise. Les passages où le réviseur exprime une incertitude ou contredit le générateur peuvent être signalés pour attention humaine. Cette approche fonctionne mieux sur les chemins à risque élevé comme l\'authentification ou le traitement des paiements.' },
            { q: 'Comment introduire des vérifications qualité IA sans ralentir mon équipe ?', a: 'Démarrez toutes les nouvelles règles en mode avertissement pour collecter des données avant de bloquer les merges. Expliquez clairement les raisons d\'échec. Autorisez des dérogations documentées et suivez les taux de faux positifs par gate pour ajuster les seuils.' },
            { q: 'Qu\'est-ce que le slopsquatting et pourquoi est-il dangereux pour le développement assisté par IA ?', a: 'Le slopsquatting survient quand un modèle IA invente un nom de package plausible qui n\'existe dans aucun registre. Si un attaquant enregistre ensuite ce nom avec du code malveillant, tout développeur qui l\'installe via npm install ou pip install exécute la charge utile de l\'attaquant. Le risque est particulièrement élevé car les développeurs ne vérifient souvent pas chaque package suggéré individuellement.' },
            { q: 'Comment les outils de revue de code IA gèrent-ils les faux positifs et les hallucinations ?', a: 'Les approches courantes consistent à donner plus de contexte du dépôt au relecteur, à confirmer les constats par des tests ou de l’analyse statique avant de bloquer un merge et à recueillir les retours des développeurs sur les commentaires erronés. Les outils diffèrent : mesurez sur vos propres pull requests, classez un échantillon de commentaires en justes ou faux et gardez les commentaires IA consultatifs tant que le taux d’erreur reste trop élevé.' },
            { q: 'Comment mettre en place des quality gates CI/CD qui bloquent le mauvais code IA avant le merge ?', a: 'Lancez à chaque pull request les tests, le SAST et un contrôle des dépendances, rendez ces jobs obligatoires sur la branche protégée et exigez une approbation humaine pour l’authentification, les paiements et l’infrastructure. Prouvez ensuite que cela fonctionne : ouvrez une pull request de test avec un nom de package volontairement inventé et vérifiez que le merge est bloqué. Si votre produit appelle un modèle de langage, exécutez aussi en CI un jeu d’évaluation fixe avec vos seuils.' },
            { q: 'Quelles règles de protection des données s’appliquent au code généré par IA ?', a: 'Les règles portent sur les données personnelles que traite votre logiciel, quel que soit l’auteur du code. Au titre de l’article 25 du RGPD (protection dès la conception), prévoyez des garanties adaptées et relisez et testez le code IA touchant des données personnelles comme tout autre code. Vérifiez aussi quels extraits et données votre assistant de code envoie à son fournisseur. Information générale, pas un avis juridique.' },
            { q: 'Une petite équipe sans spécialiste sécurité peut-elle utiliser ces contrôles ?', a: 'Oui, en commençant petit : ajoutez d’abord un contrôle des dépendances et un outil SAST, rendez-les obligatoires sur les pull requests quand les faux positifs sont acceptables et faites relire par une seconde personne les changements d’authentification, de paiement et de données personnelles. N’ajoutez d’autres gates que si vous pouvez les maintenir.' },
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: 'Lectures complémentaires',
          items: [
            '[Écrire du meilleur code avec l\'IA](/fr/prompt-engineering/write-better-code-with-ai) — comment structurer les prompts de génération de code pour produire des sorties révisables',
            '[Revue de code IA : outils et méthodes](/fr/prompt-engineering/ai-code-review) — utiliser l\'IA pour la qualité du code et la sécurité',
            '[Qu\'est-ce que le prompt engineering ?](/fr/prompt-engineering/what-is-prompt-engineering) — principes fondamentaux pour des sorties IA fiables',
            '[Injection de prompts et sécurité](/fr/prompt-engineering/prompt-injection-and-security) — patterns d\'attaque affectant les pipelines de développement assistés par IA',
            '[Hallucinations IA : comment les stopper](/fr/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — techniques pour réduire les hallucinations dans les sorties générées par IA',
            '[Comment évaluer la qualité des prompts](/fr/prompt-engineering/how-to-evaluate-prompt-quality) — cadres d\'évaluation applicables à la qualité de génération de code',
          ],
        },
        sources: {
          id: 'sources',
          title: 'Sources',
          items: [
            '[OWASP Top 10 pour les applications LLM](https://owasp.org/www-project-top-10-for-large-language-model-applications/) — OWASP, 2025. Risques de sécurité spécifiques au code généré par LLM et au développement assisté par IA.',
            '[Documentation GitHub CodeQL](https://codeql.github.com/docs/) — GitHub. Moteur d\'analyse statique pour le scanning de sécurité des chemins de code modifiés par IA.',
            '[Spracklen et al., "We Have a Package for You!"](https://arxiv.org/abs/2406.10279) — USENIX Security 2025.',
            '[Veracode 2025 GenAI Code Security Report](https://www.veracode.com/blog/genai-code-security-report/) — Veracode, 2025.',
            '[Pearce et al., "Asleep at the Keyboard?"](https://arxiv.org/abs/2108.09293) — 2021.',
            '[Snyk: Slopsquatting Mitigation Strategies](https://snyk.io/articles/slopsquatting-mitigation-strategies/) — Snyk.',
            '[NIST AI Risk Management Framework (AI RMF 1.0)](https://airc.nist.gov/Home) — NIST, 2023. Cadre de gestion des risques des systèmes IA incluant la qualité du code et la gouvernance.',
          ],
        },
      },
    },
    ja: {
      freshness_tier: 'semi_annual',
      next_refresh_due: '2027-06-13',
      theme: 'ファンダメンタルズ',
      designSkin: 'hub',
      heroImage: '/images/build-quality-checks-overview-hero-ja.webp',
      title: 'AIを想定したビルド品質チェック：ハルシネーションと架空の依存関係を検出する',
      seoTitle: 'AIコード品質チェック：CI/CDでハルシネーションを検出',
      metaDescription: 'CI/CDパイプラインにAI対応品質ゲートを追加：依存関係の存在確認、APIリアリティチェック、スロップスクワッティング検出、マルチモデルクロスレビュー。ステップバイステップガイド。',
      ogTitle: 'AI生成コードがCI/CDを壊す3つの原因と対処法',
      ogDescription: 'AI生成コードは一見正しくても、存在しないパッケージやAPIを使うことがある。従来のlintやテストでは見逃される場合がある。より多くを捕捉するゲートの構築方法を解説。',
      twitterTitle: 'あなたのCI/CDはAIハルシネーションを検出できますか',
      twitterDescription: 'AIコードはパッケージ・API・ロジックを幻覚することがあり、CI/CDが見逃す場合も。追加すべきゲートとチェックリスト。',
      intro: '**AI生成コードは、従来の品質ゲートでは見落とされる形で失敗することがあります。Veracodeが2025年に100を超えるモデルを対象に行ったテストでは、生成コードサンプルの45%にセキュリティ上の欠陥が見つかり、USENIX Security 2025の研究では、テストしたモデルが推奨したパッケージの19.7%が実在しませんでした。** このようなハルシネーションを本番環境から排除するには、ビルド品質チェックを汎用的な「テスト+カバレッジ」ゲートから、存在しないAPI・偽の依存関係・自信たっぷりだが間違ったロジックをマージ前に検出するAI対応パイプラインへと進化させる必要があります。',
      publishDate: '2026-03-24',
      dateModified: '2026-12-13',
      readTime: '12分で読める',
      educationalLevel: 'Intermediate',
      audience: 'AI coding assistantを本番CI/CDパイプラインに統合する開発チームリードとDevOpsエンジニア',
      primaryTerm: 'AIビルド品質チェック',
      aboutTopics: ['CI/CDセキュリティ', 'AIコードハルシネーション', '依存関係バリデーション'],
      toc: [
        { label: '重要ポイント', anchor: '#key-takeaways' },
        { label: 'AIがコードを書くと何が変わるか？', anchor: '#what-changes' },
        { label: 'ゲートが検出すべきハルシネーションの種類は？', anchor: '#hallucination-types' },
        { label: 'AI対応CI/CDアーキテクチャはどのようなものか？', anchor: '#architecture' },
        { label: '追加すべき具体的なチェックは？', anchor: '#concrete-checks' },
        { label: 'ハルシネーションされたパッケージのインストールをどう防ぎますか？', anchor: '#dependency-hardening' },
        { label: 'パイプラインでのハルシネーション対処法', anchor: '#hallucination-handling' },
        { label: '開発者に優しいAI品質チェックの構築方法', anchor: '#developer-friendly' },
        { label: '品質ゲートが実際に機能していることをどう確認しますか？', anchor: '#gate-effectiveness' },
        { label: '例：従来のゲートをAIコード向けに拡張する', anchor: '#example' },
        { label: 'ステップバイステップ：AI対応品質チェックの設定方法', anchor: '#how-to-start' },
        { label: '避けるべきよくあるミス', anchor: '#common-mistakes' },
        { label: '地域別考慮事項', anchor: '#regional-context' },
        { label: 'よくある質問', anchor: '#faq' },
        { label: '関連記事', anchor: '#related-reading' },
        { label: '参考文献', anchor: '#sources' },
      ],
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'AIを想定したビルド品質チェック：ハルシネーションと架空の依存関係を検出する',
        description: 'AI生成コード向けCI/CD品質ゲートの設計方法。ハルシネーション検出、依存関係バリデーション、セキュリティゲート、開発者フレンドリーな手法を解説。',
        datePublished: '2026-03-24',
        dateModified: '2026-12-13',
        url: 'https://www.promptquorum.com/ja/prompt-engineering/build-quality-checks',
        inLanguage: 'ja',
        author: { '@type': 'Organization', name: 'PromptQuorum' },
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
        image: buildOgImageObject(OG_SLUG, 'ja'),
        keywords: ['品質ゲート', 'CI/CD', 'AIハルシネーション', 'コードレビュー', 'セキュリティスキャン', '依存関係バリデーション', 'ビルドチェック'],
        proficiencyLevel: 'Intermediate',
        audience: { '@type': 'Audience', audienceType: 'AI coding assistantを統合する開発チームリードとDevOpsエンジニア' },
        about: [
          { '@type': 'Thing', name: 'AIコード品質' },
          { '@type': 'Thing', name: 'CI/CDパイプライン' },
          { '@type': 'Thing', name: 'ハルシネーション検出' },
        ],
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
        mentions: [
          { '@type': 'SoftwareApplication', name: 'SAST' },
          { '@type': 'SoftwareApplication', name: 'DAST' },
          { '@type': 'SoftwareApplication', name: 'Snyk' },
          { '@type': 'SoftwareApplication', name: 'Bandit' },
        ],
      },
      howToSchema: {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: 'AI対応品質チェックの構築方法',
        inLanguage: 'ja',
        step: [
          {
            '@type': 'HowToStep',
            name: '依存関係バリデーションステップを追加する',
            text: 'インポートされたすべてのパッケージがパッケージマネージャーに実際に存在するかを確認します。npmやpip、PyPI、または内部レジストリ内のすべてのimport・requireステートメントが実際のパッケージに解決されることを確認します。',
          },
          {
            '@type': 'HowToStep',
            name: 'ハルシネーションパターンをスキャンする',
            text: '実際のSDKまたはサービスドキュメントに対してすべてのAPIコールを確認するlinterまたはカスタムスクリプトを実行します。コードベースやSDKバージョンに存在しないメソッドやエンドポイントへの呼び出しにフラグを立てます。',
          },
          {
            '@type': 'HowToStep',
            name: 'セキュリティ重視のゲートを追加する',
            text: '変更されたファイルにBandit（Python）、ESLint-Security（JavaScript）、Snykなどのツールを実行します。SQLインジェクションパターン、過度に広いCORSルール、ハードコードされた認証情報、安全でないデシリアライゼーションをスキャンします。',
          },
          {
            '@type': 'HowToStep',
            name: 'クリティカルパスにマルチモデル検証を使用する',
            text: '認証、決済、またはインフラに触れるコードについて、意図したロジックと一致するか、セキュリティリスクがないかを複数のAIモデルでコードを確認します。',
          },
          {
            '@type': 'HowToStep',
            name: 'ロジック重視の人間コードレビューを要求する',
            text: '自動ゲートは明らかなハルシネーションを検出します。コードレビュアーは、意図どおりに動作するか、エッジケースが処理されているか、アプローチがユースケースに適切かを確認します。',
          },
        ],
      },
      sections: {
        tldr: {
          id: 'key-takeaways',
          title: '重要ポイント',
          isTldr: true,
          items: [
            'AI生成コードは従来の品質ゲートが検出するよう設計されていない新しい障害モードをもたらします：ハルシネーションされたAPI、架空の依存関係、要件を破壊するロジック。',
            'ハルシネーションを構造的リスクとして扱ってください。AIがコードの作成やリファクタリングを許可される場所ならどこでも発生すると仮定し、それを検出するためにテストとポリシーを設計します。',
            'AI対応ゲートアーキテクチャは複数の段階をレイヤー化します：プリコミットチェック、PRレベルポリシー、深いCI分析、セキュリティと依存関係ゲート、ランタイムフィードバック。',
            '具体的なAI固有のチェックには、依存関係存在チェック、API実在確認、新しいコードの高いカバレッジしきい値、AIが触れたファイルの厳しいセキュリティゲートが含まれます。',
            '開発者フレンドリーなゲートは失敗を明確に説明し、警告とハードブロックを区別し、文書化されたオーバーライドをサポートし、ノイズの多い偽陽性を最小化するように調整されます。',
          ],
        },

        definition: {
          id: 'what-changes',
          title: 'AIがコードを書くと何が変わるか？',
          content: [
            '**AIがコードを書く場合、品質ゲートは新しいクラスの問題から防御する必要があります：ハルシネーションされたAPI、架空の依存関係、そして正しく見えるが実行時または攻撃下で失敗するパターン。** これは、lintや単体テストが検出するよう設計されたものとは構造的に異なります。',
            'こうした問題は言語やモデルを問わず起こります。[AI生成コード](/ja/prompt-engineering/write-better-code-with-ai)でよく見られる問題は次のとおりです：',
          ],
          items: [
            '**セキュリティ脆弱性：** 生成コードには、特に入力検証・認証・暗号処理で悪用可能なバグが含まれることがあります。GitHub Copilotを対象とした2021年の学術研究では、セキュリティに関わるシナリオで生成された1,689本のプログラムの約40%に脆弱性がありました。',
            '**架空のパッケージ：** 言語モデルは正しい名前がわからない場合にエコシステムに存在しないライブラリやパッケージ名を推奨することがあります。',
            '**ハルシネーションされたAPIと関数：** モデルは実際のSDKや内部サービスに存在しない、もっともらしく見えるがメソッド、パラメータ、設定フラグを発明することがあります。',
            '**要件に反するロジック：** コンパイルされて表面的なテストを通過するが、元の要件と比較して間違ったことを行うコード（例：`amountDue`と`amountPaid`の混同）。',
            '**安全でないデフォルト：** 広いCORSルール、許容的なJWTバリデーション、弱いパスワードポリシー、機密データのデバッグログなどの安全でないパターンの使用。',
          ],
          callouts: [
            { type: 'key-point', label: 'クイックファクト', text: 'AI生成行には≥80%のカバレッジしきい値を推奨。5段階ゲートアーキテクチャ：プリコミット → PRレビュー → CI → セキュリティ → ランタイム監視。変更ファイルに新規の高/重大な問題ゼロを要求。' },
            { type: 'warning', label: 'スロップスクワッティングリスク', text: 'AIモデルが存在しないパッケージ名を発明した場合、攻撃者はその名前を悪意のあるコードで登録できます。チームがnpm installまたはpip installを実行すると、パッケージがビルド環境で任意のコードを実行する可能性があります。参照：[プロンプトインジェクションとセキュリティ](/ja/prompt-engineering/prompt-injection-and-security)。' },
          ],
        },

        definitionConclusion: {
          content: [
            '従来のチェック（lint、単体テスト、カバレッジしきい値）はこれらの一部を検出しますが、自信たっぷりのハルシネーション動作のために設計されていませんでした。',
          ],
        },

        hallucinations: {
          id: 'hallucination-types',
          title: 'ゲートが検出すべきハルシネーションの種類は？',
          content: [
            '**コードハルシネーションは構文エラーだけではありません。表面的なチェックを通過することが多い論理的、構造的、依存関係レベルの偽造も含まれます。** 効果的なゲートを設計するには、各カテゴリを理解する必要があります。プロンプトレベルでの削減技術については、[AIハルシネーション：止める方法](/ja/prompt-engineering/ai-hallucinations-why-ai-makes-things-up)を参照してください。',
            '設計時に考慮すべき主なカテゴリ：',
          ],
          items: [
            '**ロジックハルシネーション：** 間違ったアルゴリズム、欠落したエッジケース処理、実データで壊れる「ハッピーパスのみ」のコード。',
            '**マッピング/型エラー：** ドメインオブジェクト間の型やマッピングの誤った仮定で、微妙なデータ破損につながります。',
            '**命名の混乱：** コンパイルされるがドメインルールに違反するような方法で変数や関数名が入れ替えられたり誤使用されたりします。',
            '**リソースハルシネーション：** 制限のないメモリやCPU使用量（例：テーブル全体をメモリに読み込む）、パフォーマンス制約の無視。',
            '**API/ライブラリハルシネーション：** ライブラリまたはサービスの実際のバージョンに存在しないメソッド、エンドポイント、または設定オプションへの呼び出し。',
            '**セキュリティハルシネーション：** 構造化されて「セキュアっぽい」見た目だが、認証、サニタイゼーション、レート制限などの必須チェックをひそかに省略するコード。',
          ],
          snippets: [
            { type: 'in-one-sentence', text: 'コードハルシネーションとは、AI生成出力（パッケージ名、APIメソッド、設定フラグ、アルゴリズム）が実際には環境内に存在しないか機能しないものを指します。' },
            { type: 'in-plain-terms', text: 'AIが存在しない道への道案内を自信を持って提供するようなものです。道案内はもっともらしく見えますが、従うとどこにも行けません——または危険な場所に行きます。' },
          ],
          callouts: [
            { type: 'key-point', label: '構造的 vs 構文的', text: 'PythonやJavaScriptでは、存在しないメソッドの呼び出しがlintを通過し、実行時に初めて失敗することがあります。型チェッカーやSDK対応のlintはその多くを検出しますが、誤った設定値や誤った挙動までは検出できません。そのためlintと単体テスト以外の層が必要です。' },
          ],
        },

        hallucinationsConclusion: {
          content: [
            '堅牢なビルドシステムは、AIがコードの作成やリファクタリングを許可される場所ならどこでもこれらが発生すると仮定する必要があります。',
          ],
        },

        architecture: {
          id: 'architecture',
          title: 'AI対応CI/CDゲートアーキテクチャはどのようなものか？',
          content: [
            '**AI対応ビルド品質チェックは多段階ゲートを形成する必要があります：プリコミットフィルター、PRレベルポリシーチェック、CIでの深い分析、デプロイ後のモニタリング。** 単一の段階ですべての障害モードを検出することはできません。',
            '実用的なアーキテクチャ：',
          ],
          items: [
            '**プリコミット/ローカルフック** — ベースラインフォーマットとlintingを強制します。オプションで、変更の短い人間が書いた要約なしに大きなAI生成の差分を直接コミットすることを禁止します。',
            '**プルリクエスト品質ゲート** — 通常のものに加えてAI固有のチェックを追加します：単体テスト、カバレッジしきい値、スタイル、従来の静的解析、さらにAI対応チェック（不明または存在しないパッケージを検出、参照されたAPIが存在することを確認、テストなしの新しいエンドポイントにフラグ）。',
            '**より深いCI分析** — AIが触れたコードに対して拡張テストスイートとプロパティベーステストを実行します。新たに修正されたコードパスに重点を置いた[セキュリティスキャナー（SAST/DAST）](/ja/prompt-engineering/ai-code-review)を適用します。複雑さと潜在的なパフォーマンスホットスポットを分析します。',
            '**パターンとドリフト検出** — 新しいコードを確立されたプロジェクトパターン（アーキテクチャ、エラー処理、ロギング）と比較します。通常のイディオムから大きく逸脱するコードにフラグを立てます。',
            '**セキュリティと依存関係ゲート** — 変更された行のセキュリティツールから「新規の高または重大な脆弱性なし」を要求します。新しい依存関係が未承認、未固定、または疑わしいソースからの場合はビルドをブロックします。',
            '**ランタイムモニタリングとフィードバック** — AI支援の変更によって最近修正されたエンドポイントのエラーレート、レイテンシ、リソース使用量を追跡します。インシデントをプロンプトと品質ルールにフィードバックして、ゲートを時間をかけて強化します。',
          ],
          callouts: [
            { type: 'pro-tip', label: '依存関係バリデーションから始める', text: 'まず依存関係の存在チェックを導入してください。低コストで結果が明確です。ただしパッケージが存在しても安全とは限らないため、次に公開からの期間、メンテナー、許可リストの確認を追加します。' },
          ],
        },

        architectureConclusion: {
          content: [
            'このレイヤードアプローチは、AI生成コードを単なる「より多くのコード」ではなく、ファーストクラスのリスクカテゴリとして扱います。',
          ],
        },

        concreteChecks: {
          id: 'concrete-checks',
          title: 'AI生成コードに追加すべき具体的なチェックは？',
          content: [
            '**品質ゲートをAI対応にするには、既存のテストとカバレッジルールに加えて、ハルシネーション、依存関係の偽造、安全でないデフォルトに対する明示的なチェックを追加してください。** これらはポリシーとしてのコードとして任意のCI/CDシステムに統合されます。',
            '実施可能なポリシーの例：',
          ],
          items: [
            '**テストとカバレッジ** — 新規または変更された行の最低カバレッジ（例：≥80%）。すべての新しいパブリックエンドポイント、バックグラウンドジョブ、エクスポートされた関数の必須テスト。',
            '**セキュリティゲート** — 変更されたコードのSASTまたは依存関係スキャナーからの新規の高/重大な問題なし。認証、決済、管理機能、または個人データに触れるAI生成コードには手動レビューを要求します。ツールのガイダンス：[AIコードレビュー：ツールと検証](/ja/prompt-engineering/ai-code-review)。',
            '**依存関係の正気チェック** — 新しいパッケージは対象レジストリに存在し、明示的にホワイトリストに登録されていない限り、最低限の成熟度シグナル（ダウンロード数、スター、最終公開日）を満たす必要があります。既知のtyposquatはビルドを即座に失敗させます。',
            '**API実在確認** — 呼び出されたすべてのメソッドとエンドポイントがコードベースまたはドキュメント化されたSDKに存在することを確認する静的解析。オプション：機密エリアで承認済みAPIのallowlistへの使用制限。',
            '**パターンとパフォーマンスチェック** — 標準のエラー処理とロギングラッパーを強制します。大きなデータパスで明らかにO(n²)/O(n³)パターンを持つ異常に高い複雑さの新しく追加された関数にフラグを立てます。',
          ],
          callouts: [
            { type: 'best-practice', label: 'カバレッジしきい値', text: 'AI生成行にはレガシーコードより厳格なカバレッジしきい値を適用してください。60%カバレッジのレガシーコードは許容できるかもしれませんが、新しくAI生成されたコードはマージ前に≥80%に達する必要があります。' },
          ],
        },

        concreteChecksConclusion: {
          content: [
            'これらの多くは、CIシステムのポリシーとしてのコード、カスタムlinter、または特殊プラグインとして実装できます。',
          ],
        },
        dependencyHardening: {
          id: 'dependency-hardening',
          title: 'ハルシネーションされたパッケージのインストールをどう防ぎますか？',
          content: [
            '**パッケージの存在確認だけでは不十分です。攻撃者が架空の名前を先に登録しているかもしれないためです。** USENIX Security 2025の研究では、PythonとJavaScriptの576,000件のコードサンプルを調べた結果、推奨パッケージの19.7%が実在せず（商用モデルで平均5.2%以上、オープンソースモデルで21.7%）、再テストした架空の名前の43%は10回の繰り返しすべてで現れました。',
          ],
          items: [
            '**存在以外も確認する：** 新しいパッケージは公開日、ダウンロード履歴、メンテナー、リンク先リポジトリを確認してから承認します。',
            '**ロックファイルからインストールする：** `npm ci`や`pip install --require-hashes`を使い、CIがレビュー済みのものだけを入れるようにします。',
            '**取得元を制限する：** 許可リストまたはプライベートレジストリのプロキシを使います。',
            '**インストールスクリプトを制限する：** 可能であれば`npm ci --ignore-scripts`で導入します。',
            '**新規パッケージは隔離して試す：** 本番の認証情報がない環境でテストします。',
          ],
        },


        hallucinationHandling: {
          id: 'hallucination-handling',
          title: 'パイプラインでハルシネーションを明示的に処理する方法は？',
          content: [
            '**ハルシネーションは一時的なバグではなく構造的な欠陥クラスです。ビルドシステムはそれが発生すると仮定し、検出と封じ込めに集中する必要があります。** この考え方が、どのツールとテストを優先するかを決定します。',
            '実用的な戦略：',
          ],
          items: [
            '**実行ベースの検証** — コンパイルのみに頼らないでください。エッジケース、無効な入力、ランダム化されたデータでAI生成コードにストレスをかける対象テストを実行します。プロパティベーステストはロジックとマッピングエラーを明らかにするのに特に効果的です。',
            '**実際のコンテキストによるグラウンディング** — AIを使用して変更を提案する場合、実際のスキーマ、API仕様、設定ファイルをコンテキストとして提供します。これにより、発明された関数とパラメータの可能性が減り、生成されたコードが現実から逸脱したときに検出しやすくなります。',
            '**ハイブリッド静的 + AIレビュー** — 従来の静的解析とAIベースのレビューを組み合わせます。静的ツールはデータフローとテイント分析が得意です。AIレビュアーは意図を読み取り、高レベルの要件の不一致を見つけるのが得意です。',
            '**マルチモデルクロスチェック** — 重要な変更には、一方のモデルがコードを生成し、別のモデルがレビューします。レビュアーが意見が合わなかったり低い信頼度を示したりするエリアを人間のレビューのためにフラグ立てできます。',
            '**ハルシネーションブラックリストとルール** — 繰り返し発生するハルシネーションパターン（偽のパッケージ名、作り上げられたフラグ、発明されたエンドポイント）を発見したら、それらを明示的なルールとしてエンコードします。今後の出現は自動的なビルド失敗または強い警告を引き起こします。',
          ],
          callouts: [
            { type: 'warning', label: 'コンパイル ≠ 正確さ', text: 'AI生成関数はクリーンにコンパイルされ、すべての既存テストを通過し、それでも要件を静かに誤実装する可能性があります。ロジックが反転または微妙に間違っていた場合に失敗するテストを少なくとも1つ使用して、常に新しいコードパスをテストしてください。' },
          ],
        },

        hallucinationHandlingConclusion: {
          content: [
            'ハルシネーションを予期される欠陥クラスとして扱うことで、それらをより多く検出するテストとゲートを設計できます。',
          ],
        },

        developerFriendly: {
          id: 'developer-friendly',
          title: '開発者に優しいAI品質チェックを構築するには？',
          content: [
            '**品質ゲートは開発者がそれらを信頼する場合にのみ機能します。AI対応チェックは透明であり、失敗を明確に説明し、ノイズの多い偽陽性を避ける必要があります。** 高い偽陽性率はチームをゲートを完全に無効化またはバイパスさせます。',
            'ガイドライン：',
          ],
          items: [
            '**各失敗の「なぜ」を説明する** — エラーメッセージは、どの行またはパッケージがどのルールに違反したかを正確に示し、理想的には修正またはオーバーライドする方法のドキュメントにリンクする必要があります。',
            '**ハードブロックと警告を区別する** — 新しいルールについては、データを収集してフラストレーションを減らすために「警告」モードで開始します。シグナル対ノイズが許容できたらのみ「ブロッキング」に昇格させます。',
            '**文書化されたオーバーライドを許可する** — 一部のAI生成の変更は意図的にリスクがあるか異常です。適切な場合にチームが進められるように文書化されたオーバーライドメカニズム（例：ラベル付きコメントとチケットリンク）を提供し、監査証跡を残します。',
            '**偽陽性を測定して反復する** — ゲートが有効な変更をどれだけ頻繁にブロックするか、または不必要な作業を強制するかを追跡します。必要に応じてしきい値を調整し、ルールを洗練させ、またはスコープを絞り込みます。',
            '**AI固有のダッシュボードを公開する** — AI生成コードに関連して検出された問題の数、回避された脆弱性の数、ブロックされたハルシネーション依存関係の回数を示します。これにより、追加のゲートが摩擦に値するという信頼が構築されます。',
          ],
          callouts: [
            { type: 'pro-tip', label: '警告優先のロールアウト', text: '常に新しいゲートをブロッキングにする前に少なくとも1スプリントの間警告モードで導入してください。これによりシグナル対ノイズを測定し、ビルドが壊れ始める前に開発者の信頼を構築できます。' },
          ],
        },

        developerFriendlyConclusion: {
          content: [
            '優れたAI対応パイプラインは、任意の障害コースではなく、セーフティネットのように感じられます。',
          ],
        },
        gateEffectiveness: {
          id: 'gate-effectiveness',
          title: '品質ゲートが実際に機能していることをどう確認しますか？',
          content: [
            '**ゲートが機能しているとは、失敗したチェックが実際にマージを止め、開発者がその指摘を信頼し続けている状態です。** 両方を確認し、パイプラインを変更したら再確認してください。',
          ],
          items: [
            '**失敗に強制力を持たせる：** ブランチ保護でチェックを必須にします。ダッシュボードだけでは何も止まりません。',
            '**わざとルールを破る：** 架空のパッケージ名を含むテスト用プルリクエストを作り、マージできないことを確認します。',
            '**指摘を抜き取り確認する：** 毎週、ゲートごとに正誤を分類します。',
            '**ブロックは決定的なチェックに任せる：** AIのコメントは測定できるまで参考扱いにします。レビュー側のモデルが生成側と同じ誤りをすることがあります。',
            '**すり抜けた欠陥を追う：** 本番で不具合が出たら、検出できたはずのテストやルールを追加します。',
            '**LLM機能も評価する：** 製品がモデルを呼び出すなら、固定の評価セットをしきい値付きでCIで実行します。',
          ],
        },


        example: {
          id: 'example',
          title: '例：従来のゲートをAI生成コード向けに拡張する',
          content: [
            '**既存の「テスト + カバレッジ + lint」ゲートは、対象チェックをレイヤー化することでAI対応ゲートに進化できます。** 完全なパイプラインの再構築は不要です。',
            'ベースラインゲート：',
          ],
          items: [
            '単体テストを実行します。',
            '最低限の全体的なカバレッジを強制します。',
            'linterとフォーマッターを実行します。',
          ],
        },

        exampleExtension: {
          content: ['AI対応の拡張：'],
          items: [
            '**新規/変更されたコードのカバレッジ：** レガシーコードより新しい行に高いカバレッジしきい値を要求します。',
            '**依存関係チェック：** 新しいパッケージが不明、未承認、または明らかに疑わしい場合は失敗させます。',
            '**API実在確認：** コードベースまたは公式SDKバージョンに存在しない関数やエンドポイントへの呼び出しをスキャンします。',
            '**セキュリティスキャン：** 変更されたファイルで高/重大な問題ゼロを要求します。',
            '**手動レビューラベル：** AIがファイルにN行以上貢献した場合、マージ前にシニア開発者からの明示的な人間の承認を要求します。',
          ],
        },

        exampleConclusion: {
          content: [
            'このアプローチはプロセスの完全な再構築を避けながら、AI固有のリスクを直接対象とします。',
          ],
        },

        howToStart: {
          id: 'how-to-start',
          title: 'ステップバイステップ：AI対応品質チェックの設定方法',
          numberedItems: [
            '**依存関係バリデーションステップを追加する：インポートされたすべてのパッケージがパッケージマネージャーに実際に存在するかを確認します。** テスト実行前に、importまたはrequireステートメントに記載されたすべてのパッケージがnpm、pip、PyPI、または内部レジストリに存在することを確認します。AIハルシネーションはしばしばもっともらしい名前のパッケージ名を発明します。',
            '**一般的なハルシネーションパターンをスキャンする：存在しないAPI、間違ったシグネチャを持つ関数、架空の設定フラグ。** すべてのAPIコールが実際のSDKまたはサービスドキュメントと一致するかを確認するlinterまたはカスタムスクリプトを実行します。存在しないメソッドへの呼び出しにフラグを立てます。',
            '**セキュリティ重視のゲートを追加する：SAST と一般的なAI生成脆弱性の明示的なチェック。** Bandit（Python）、ESLint-Security（JavaScript）、Snykなどのツールを使用します。SQLインジェクションパターン、過度に広いCORSルール、ハードコードされた認証情報、安全でないデシリアライゼーションもスキャンします。',
            '**クリティカルパス（認証、決済、インフラ）にマルチモデルコードバリデーションを使用します。** マージ前に複数のAIモデルに「このコードは意図したロジックと一致するか？セキュリティリスクはあるか？」と確認させます。乖離にフラグを立てます。',
            '**ロジック対構文に焦点を当てた人間コードレビューを要求します。** 自動ゲートは明らかなハルシネーションを検出します。コードレビュアーは確認する必要があります：意図したことをしているか？エッジケースは処理されているか？アプローチはユースケースに適切か？',
          ],
        },

        commonMistakes: {
          id: 'common-mistakes',
          title: '避けるべきよくあるミス',
          mistakes: [
            {
              mistake: 'AI生成コードを品質リスクにおいて人間が書いたコードと同等に扱う',
              problem: '標準的なlintと単体テストのしきい値は、人間が書いてレビューしたコードのために較正されています。AI生成コードはハルシネーションされたAPI、架空のパッケージ、静かに間違ったロジックを含みながら、すべての従来のゲートを通過できます。',
              fix: 'AI生成またはAI修正コードに別のリスクティアを適用します。より厳格なカバレッジしきい値（新しい行に≥80%）、すべてのAIが触れたファイルのセキュリティスキャン、依存関係存在チェックを追加します。',
            },
            {
              mistake: 'コンパイルを正確さの証明として頼る',
              problem: 'ビルドが成功しても証明になるものはわずかです。AI生成コードは、存在しないメソッドを呼んだり（特に動的型付け言語）、未審査のパッケージを読み込んだり、要件に反するロジックを実装したりします。コンパイルは必要条件ですが十分条件ではありません。',
              fix: 'ランタイムバリデーションを追加します：プロパティベーステスト、エッジケーステスト、ロジックが微妙に間違っていた場合に失敗する統合テスト。型チェックだけよりメソッドシグネチャを検証するSDK対応lintingがより効果的です。',
            },
            {
              mistake: '提案されたパッケージがレジストリに実際に存在するかを確認しない',
              problem: '言語モデルは正しい名前がわからない場合にもっともらしいパッケージ名を頻繁に発明します。ハルシネーションされたパッケージ名でnpm installまたはpip installを実行する開発者は、後で攻撃者によって登録された悪意のあるパッケージをインストールする可能性があります（スロップスクワッティング）。',
              fix: 'すべての新しいパッケージインポートに対してnpm/PyPI/MavenレジストリAPIを呼び出す依存関係バリデーションステップを実行します。パッケージが解決できないか公開履歴がない場合はビルドを失敗させます。',
            },
            {
              mistake: 'データなしでブロッキングモードで新しいゲートを開始する',
              problem: 'ハードブロッカーとして導入された新しいゲートは偽陽性に遭遇し、摩擦を生んで開発者の信頼を損ないます。チームは回避策を探すかゲートの削除を要求します。',
              fix: '少なくとも1スプリントの間、警告モードですべての新しいゲートを実行します。シグナル対ノイズを測定し、偽陽性を修正し、ゲートが確実に信頼できることが実証されたときのみブロッキングに昇格させます。',
            },
            {
              mistake: 'AI固有のダッシュボードとメトリクスを省略する',
              problem: 'ハルシネーション関連の問題がいくつ検出されたかの可視性なしには、チームはAI対応ゲートのオーバーヘッドを正当化したり、効果的に調整したりすることができません。',
              fix: 'CIをカテゴリ別（依存関係ハルシネーション、APIハルシネーション、セキュリティ発見、ロジックフラグ）に問題にタグ付けするように計装します。カテゴリ別に検出された問題の週次サマリーを公開します。',
            },
          ],
        },

        regionalContext: {
          id: 'regional-context',
          title: 'AIコード品質の地域別考慮事項',
          content: [
            '**どのAI対応チェックが必要かは、地域・業種・扱うデータによって異なります。** 以下は一般的な概要であり、法的助言ではありません。',
          ],
          items: [
            '**日本（経済産業省・総務省「AI事業者ガイドライン」、2024年初版）：** 拘束力のないリスクベースの指針です。AI生成コードの確認方法を記録しておくことは、この考え方に沿います。',
            '**アジア太平洋地域（データ越境ルール）：** APACのデータ越境規制（日本の個人情報保護法、シンガポールのPDPA、韓国のPIPAなど）は、個人データを処理するシステムのコード品質基準に影響します。機密データを処理するパスには、ローカルレビューと依存関係の全件検証を推奨します。',
            '**米国（SOC 2 / FedRAMP）：** SOC 2監査では変更管理の統制が確認されるため、AI生成の変更には追跡可能な人間のレビューを残してください。FedRAMPには独自の脆弱性スキャンとインベントリの要件があるので、対象サービスに適用されるベースラインを確認してください。',
            '**EU（GDPR / NIS2）：** GDPR第25条は設計段階およびデフォルトでのデータ保護を求めており、個人データを処理するコードのレビューとテストはその説明に役立ちます。NIS2は、重要な事業体のリスク管理措置の一つとしてサプライチェーンのセキュリティを挙げ、各国法で実施されます。',
          ],
        },

        faqSection: {
          id: 'faq',
          title: 'よくある質問',
          faqs: [
            { q: 'AI対応ビルド品質チェックとは何ですか？', a: 'AI対応ビルド品質チェックとは、AI生成コードに固有の障害モードを検出するCI/CDゲートです。ハルシネーションしたAPI、架空のパッケージ名、コンパイルされるが要件を違反するロジックエラーなどが対象です。従来のlintやカバレッジゲートとは異なり、参照されたパッケージが実際に存在するか、呼び出されたAPIが実際のSDKまたはサービス定義と一致するかを確認します。' },
            { q: 'AI生成コードと人間が書いたコードでは品質リスクにどのような違いがありますか？', a: 'AI生成コードは、人間が書いたコードではほとんど見られない構造的な障害モードをもたらします。存在しないレジストリのパッケージ名の発明、SDKバージョンに存在しないメソッド呼び出し、表面的なテストは通過するが要件を静かに誤実装するコードなどです。従来のゲートは構文エラーやカバレッジのギャップを検出しますが、自信たっぷりのハルシネーションに対しては設計されていません。' },
            { q: 'CI/CDパイプラインでハルシネーションされたパッケージ名を検出するには？', a: 'テスト実行前に、インポートされたすべてのパッケージが対象レジストリ（npm、PyPI、Mavenなど）に実際に存在するかを確認する依存関係バリデーションステップを追加してください。プリコミットフックまたはレジストリAPIを呼び出すCIジョブとして実装します。解決できないか公開履歴のないパッケージはビルドを即座に失敗させてください。' },
            { q: 'AI生成コードに追加すべきセキュリティチェックは何ですか？', a: '変更されたファイルごとにBandit（Python）、ESLint-Security（JavaScript）、Snykなどのツールを実行してください。AI修正コードパスでの新しい高/重大な問題をゼロに要求します。認証、決済、管理機能、個人データに触れるAI生成コードには手動セキュリティレビューを義務付けてください。' },
            { q: 'ハルシネーションされたAPIとランタイムエラーは同じですか？', a: 'ハルシネーションされたAPIとは、モデルが作り出した、SDKやサービスに実在しないメソッド・パラメータ・設定オプションのことです。動的型付けのコードでは正しく見えてlintを通過し、その行が実行されて初めて失敗することがあります。ランタイムエラーは症状であり、ハルシネーション検出はより早い段階で原因を捉えることを目指します。' },
            { q: 'AIツールを使ってAI生成コードをレビューできますか？', a: 'はい。マルチモデルクロスチェックは効果的なパターンです。一方のモデルがコードを生成し、別のモデルがレビューします。レビューモデルが不確かさを示すか生成者と意見が異なるエリアを人間のレビューのためにフラグ立てできます。認証、決済処理、インフラ設定などリスクの高いパスで最も効果的です。' },
            { q: 'チームを遅らせずにAI対応品質チェックを導入するには？', a: 'マージをブロックする前にデータを収集するために、すべての新しいルールをまず警告モードで開始してください。エラーメッセージに失敗理由をドキュメントへのリンクと共に明確に説明してください。異常だが有効なケースでチームが進められるよう、文書化されたオーバーライドを許可してください。ゲートごとの偽陽性率を追跡し、摩擦が価値を超える場合はしきい値を調整してください。' },
            { q: 'スロップスクワッティングとは何ですか？なぜAI支援開発で危険なのですか？', a: 'スロップスクワッティングは、AIモデルがいかなるレジストリにも実際には存在しない、もっともらしい名前のパッケージ名を発明するときに発生します。攻撃者が後でその名前を悪意のあるコードで登録した場合、npm installまたはpip installを実行する開発者は攻撃者のペイロードを実行します。このリスクはAI支援開発で特に高く、開発者は個々のパッケージを公式レジストリに対して個別に確認せずにインストールすることが多いためです。' },
            { q: 'AIコードレビューツールは偽陽性やハルシネーションにどう対処しますか？', a: '一般的な方法は、レビュアーに渡すリポジトリの文脈を増やす、マージを止める前にテストや静的解析で指摘を確認する、誤った指摘について開発者のフィードバックを集める、の3つです。ツールごとに違うため、自社のプルリクエストで測定してください。コメントの一部を正誤に分類し、誤り率が許容できるまでAIのコメントは参考扱いにします。' },
            { q: '不適切なAI生成コードをマージ前に止めるCI/CDの品質ゲートはどう設定しますか？', a: 'プルリクエストごとにテスト、SAST、依存関係チェックを実行し、保護ブランチの必須ステータスチェックにして、認証・決済・インフラの変更には人間の承認を必須にします。次に効果を確かめます。架空のパッケージ名を含むテスト用プルリクエストを作り、マージできないことを確認してください。製品が言語モデルを呼び出す場合は、固定の評価セットと自社で決めたしきい値もCIで実行します。' },
            { q: '経済産業省のAI事業者ガイドラインはCI/CDパイプラインにどう関係しますか？', a: '経済産業省と総務省の「AI事業者ガイドライン」は2024年に初版が公開された拘束力のない指針で、リスクに応じた対応を求めています。CI/CDでは、ハルシネーション検出ゲートを設ける理由、検出結果、改善の履歴を記録しておくと、社内のAIガバナンスの説明に役立ちます。特定の実装を義務付けるものではありません。' },
            { q: '金融・医療・重要インフラ分野でAIコード品質チェックを導入する際の特別な注意点は何ですか？', a: '規制の厳しい分野では、より厳格な運用が望まれます。金融ではAI生成コードのレビュー証跡を残すこと、医療では認証や個人データを扱うコードに人間のレビューを必須にすること、重要インフラでは依存関係をすべて確認することを推奨します。SASTでは「新規の高・重大な脆弱性ゼロ」をAIが修正した全ファイルに適用すると分かりやすい基準になります。具体的な義務は所管の規制を確認してください。' },
          ],
        },

        relatedReading: {
          id: 'related-reading',
          title: '関連記事',
          items: [
            '[AIでより良いコードを書く](/ja/prompt-engineering/write-better-code-with-ai) — レビュー可能な出力を生成するコード生成のためのプロンプト構造',
            '[AIコードレビュー：ツールと検証](/ja/prompt-engineering/ai-code-review) — AIを使ったコード品質とセキュリティのレビュー',
            '[プロンプトエンジニアリングとは？](/ja/prompt-engineering/what-is-prompt-engineering) — 信頼できるAI出力のための基礎原則',
            '[プロンプトインジェクションとセキュリティ](/ja/prompt-engineering/prompt-injection-and-security) — AI支援開発パイプラインに影響する攻撃パターン',
            '[AIハルシネーション：止める方法](/ja/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — AI生成出力のハルシネーションを減らす技術',
            '[プロンプト品質の評価方法](/ja/prompt-engineering/how-to-evaluate-prompt-quality) — コード生成品質に適用できる評価フレームワーク',
          ],
        },

        sources: {
          id: 'sources',
          title: '参考文献',
          items: [
            '[OWASP Top 10 LLMアプリケーション向け](https://owasp.org/www-project-top-10-for-large-language-model-applications/) — OWASP, 2025年。LLM生成コードとAI支援開発に固有のセキュリティリスク。',
            '[GitHub CodeQLドキュメント](https://codeql.github.com/docs/) — GitHub。AI修正コードパスのセキュリティスキャンに使用される静的解析エンジン。',
            '[Spracklen et al., "We Have a Package for You!"](https://arxiv.org/abs/2406.10279) — USENIX Security 2025.',
            '[Veracode 2025 GenAI Code Security Report](https://www.veracode.com/blog/genai-code-security-report/) — Veracode, 2025.',
            '[Pearce et al., "Asleep at the Keyboard?"](https://arxiv.org/abs/2108.09293) — 2021.',
            '[Snyk: Slopsquatting Mitigation Strategies](https://snyk.io/articles/slopsquatting-mitigation-strategies/) — Snyk.',
            '[NIST AI Risk Management Framework (AI RMF 1.0)](https://airc.nist.gov/Home) — NIST, 2023年。コード品質とガバナンスを含むAIシステムのリスク管理フレームワーク。',
          ],
        },
      },
    },
    zh: {
      freshness_tier: 'semi_annual',
      next_refresh_due: '2027-06-13',
      theme: '基础知识',
      designSkin: 'hub',
      heroImage: '/images/build-quality-checks-overview-hero-zh.webp',
      title: '面向AI的构建质量检查：检测幻觉与伪造依赖项',
      seoTitle: 'AI代码质量检查：在CI/CD中检测幻觉与虚假依赖',
      metaDescription: '为CI/CD管道添加AI感知质量门：依赖存在性验证、API真实性检查、Slopsquatting检测和多模型交叉审查。分步框架指南。',
      ogTitle: 'AI生成代码以3种方式破坏CI/CD——以及修复方法',
      ogDescription: 'AI生成的代码可能看起来正确，却使用了不存在的包和API。传统lint和测试可能漏掉这些问题。本文介绍如何构建能拦截更多问题的质量门。',
      twitterTitle: '您的CI/CD能发现AI幻觉吗？应添加哪些检查',
      twitterDescription: 'AI代码可能出现虚假包、虚假API和逻辑错误，CI/CD未必能发现。添加这些质量门。框架+检查清单。',
      intro: '**AI生成代码可能以传统质量门控发现不了的方式出错：Veracode在2025年对100多个模型的测试中，45%的生成代码样本存在安全缺陷；USENIX Security 2025的一项研究发现，受测模型推荐的软件包中有19.7%根本不存在。** 要将这些幻觉拒之于生产环境之外，构建质量检查必须从通用的"测试+覆盖率"门控演进为AI感知流水线，在合并前检测不存在的API、伪造依赖项以及看似正确实则有误的逻辑。',
      publishDate: '2026-03-24',
      dateModified: '2026-12-13',
      readTime: '阅读约12分钟',
      educationalLevel: 'Intermediate',
      audience: '将AI编码助手集成到生产CI/CD流水线的开发团队负责人和DevOps工程师',
      primaryTerm: 'AI构建质量检查',
      aboutTopics: ['CI/CD安全', 'AI代码幻觉', '依赖项验证'],
      toc: [
        { label: '核心要点', anchor: '#key-takeaways' },
        { label: 'AI编写代码会带来哪些变化？', anchor: '#what-changes' },
        { label: '门控必须捕获哪些幻觉类型？', anchor: '#hallucination-types' },
        { label: 'AI感知CI/CD架构是什么样的？', anchor: '#architecture' },
        { label: '应该添加哪些具体检查？', anchor: '#concrete-checks' },
        { label: '如何阻止安装幻觉软件包？', anchor: '#dependency-hardening' },
        { label: '如何在流水线中处理幻觉？', anchor: '#hallucination-handling' },
        { label: '如何让AI质量检查对开发者友好？', anchor: '#developer-friendly' },
        { label: '如何确认质量门控真的起作用？', anchor: '#gate-effectiveness' },
        { label: '示例：将传统门控扩展到AI代码', anchor: '#example' },
        { label: '分步指南：如何设置AI感知质量检查？', anchor: '#how-to-start' },
        { label: '应避免的常见错误', anchor: '#common-mistakes' },
        { label: '地区注意事项', anchor: '#regional-context' },
        { label: '常见问题', anchor: '#faq' },
        { label: '相关阅读', anchor: '#related-reading' },
        { label: '参考来源', anchor: '#sources' },
      ],
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: '面向AI的构建质量检查：检测幻觉与伪造依赖项',
        description: 'AI生成代码的CI/CD质量门控设计方法，涵盖幻觉检测、依赖项验证、安全门控及开发者友好实践。',
        datePublished: '2026-03-24',
        dateModified: '2026-12-13',
        url: 'https://www.promptquorum.com/zh/prompt-engineering/build-quality-checks',
        inLanguage: 'zh',
        author: { '@type': 'Organization', name: 'PromptQuorum' },
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
        image: buildOgImageObject(OG_SLUG, 'zh'),
        keywords: ['质量门控', 'CI/CD', 'AI幻觉', '代码审查', '安全扫描', '依赖项验证', '构建检查'],
        proficiencyLevel: 'Intermediate',
        audience: { '@type': 'Audience', audienceType: '将AI编码助手集成到生产流水线的开发团队负责人和DevOps工程师' },
        about: [
          { '@type': 'Thing', name: 'AI代码质量' },
          { '@type': 'Thing', name: 'CI/CD流水线' },
          { '@type': 'Thing', name: '幻觉检测' },
        ],
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
        mentions: [
          { '@type': 'SoftwareApplication', name: 'SAST' },
          { '@type': 'SoftwareApplication', name: 'DAST' },
          { '@type': 'SoftwareApplication', name: 'Snyk' },
          { '@type': 'SoftwareApplication', name: 'Bandit' },
        ],
      },
      howToSchema: {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: '如何构建AI感知质量检查',
        inLanguage: 'zh',
        step: [
          {
            '@type': 'HowToStep',
            name: '添加依赖项验证步骤',
            text: '检查所有导入的包是否在包管理器中真实存在。验证npm、pip、PyPI或内部注册表中每条import或require语句都能解析到真实包。',
          },
          {
            '@type': 'HowToStep',
            name: '扫描幻觉模式',
            text: '运行linter或自定义脚本，对照实际SDK或服务文档检查每个API调用。标记代码库或SDK版本中不存在的方法或端点调用。',
          },
          {
            '@type': 'HowToStep',
            name: '添加安全重点门控',
            text: '对更改的文件运行Bandit（Python）、ESLint-Security（JavaScript）或Snyk等SAST工具。扫描SQL注入模式、过于宽松的CORS规则、硬编码凭据和不安全的反序列化。',
          },
          {
            '@type': 'HowToStep',
            name: '对关键路径使用多模型验证',
            text: '对涉及认证、支付或基础设施的代码，通过多个AI模型询问代码是否符合预期逻辑、是否存在安全风险。标记分歧之处。',
          },
          {
            '@type': 'HowToStep',
            name: '要求以逻辑为重点的人工代码审查',
            text: '自动门控捕获明显的幻觉。代码审查者应验证：代码是否做了预期的事？边界情况是否处理？方法是否适合该用例？',
          },
        ],
      },
      sections: {
        tldr: {
          id: 'key-takeaways',
          title: '核心要点',
          isTldr: true,
          items: [
            'AI生成代码引入了传统质量门控无法检测的新故障模式：幻觉API、伪造依赖项以及破坏需求的逻辑。',
            '将幻觉视为结构性风险：假设它们会在任何允许AI编写或重构代码的地方出现，并设计测试和策略来检测它们。',
            'AI感知门控架构分层叠加：预提交检查、PR级策略、深度CI分析、安全和依赖项门控、运行时反馈。',
            '具体的AI专用检查包括：依赖项存在性检查、API实存验证、新代码更高覆盖率阈值，以及AI修改文件的更严格安全门控。',
            '对开发者友好的门控应清晰解释失败原因、区分警告与硬性阻止、支持有文档记录的覆盖，并调整以最小化嘈杂的误报。',
          ],
        },

        definition: {
          id: 'what-changes',
          title: 'AI编写代码会带来哪些变化？',
          content: [
            '**当AI编写代码时，质量门控必须防御一类新问题：幻觉API、伪造依赖项，以及看起来正确但在运行时或攻击下失败的模式。** 这与lint和单元测试设计检测的问题在结构上截然不同。',
            '这些问题在不同语言和模型中都会出现。[AI生成代码](/zh/prompt-engineering/write-better-code-with-ai)的典型问题包括：',
          ],
          items: [
            '**安全漏洞：** 生成代码可能包含可利用的缺陷，尤其是在输入验证、身份认证和加密方面。一项2021年针对GitHub Copilot的学术研究发现，在与安全相关的场景中生成的1,689个程序里约40%存在漏洞。',
            '**伪造包：** 当语言模型不知道正确名称时，有时会推荐生态系统中不存在的库或包名，为"投机注册"攻击创造机会。',
            '**幻觉API和函数：** 模型可能发明看似合理但在实际SDK或内部服务中不存在的方法、参数或配置标志。',
            '**违反需求的逻辑：** 能编译并通过表面测试，但与原始需求相比做了错误的事（例如混淆`amountDue`和`amountPaid`）。',
            '**不安全的默认值：** 使用宽松CORS规则、允许性JWT验证、弱密码策略或敏感数据调试日志等不安全模式。',
          ],
          callouts: [
            { type: 'key-point', label: '快速事实', text: 'AI生成行推荐≥80%覆盖率阈值。5阶段门控架构：预提交 → PR审查 → CI → 安全 → 运行时监控。要求更改文件上零新增高危/严重问题。' },
            { type: 'warning', label: '投机注册风险', text: '当AI模型发明了一个不存在的包名时，攻击者可以用恶意代码注册该名称。一旦团队运行npm install或pip install，该包就可能在构建环境中执行任意代码。另请参阅：[提示注入与安全](/zh/prompt-engineering/prompt-injection-and-security)。' },
          ],
        },

        definitionConclusion: {
          content: [
            '传统检查（lint、单元测试、覆盖率阈值）能捕获其中一些问题，但并非为自信的幻觉行为而设计。',
          ],
        },

        hallucinations: {
          id: 'hallucination-types',
          title: '门控必须捕获哪些幻觉类型？',
          content: [
            '**代码幻觉不仅仅是语法错误，还包括经常能通过表面检查的逻辑、结构和依赖项级别的伪造。** 设计有效的门控需要理解每个类别。有关在提示层面减少幻觉的技术，请参阅[AI幻觉：如何阻止它们](/zh/prompt-engineering/ai-hallucinations-why-ai-makes-things-up)。',
            '设计时需考虑的常见类别：',
          ],
          items: [
            '**逻辑幻觉：** 错误的算法、缺少边界情况处理、在真实数据上崩溃的"仅处理正常路径"代码。',
            '**映射/类型错误：** 对域对象之间类型或映射的错误假设，导致微妙的数据损坏。',
            '**命名混乱：** 变量或函数名以仍能编译但违反域规则的方式被调换或误用。',
            '**资源幻觉：** 无限制的内存或CPU使用（例如将整个表加载到内存中），忽视性能约束。',
            '**API/库幻觉：** 调用库或服务实际版本中不存在的方法、端点或配置选项。',
            '**安全幻觉：** 看起来结构化且"安全感"十足，但悄悄省略了授权、清理或限流等关键检查的代码。',
          ],
          snippets: [
            { type: 'in-one-sentence', text: '代码幻觉是指AI生成的输出（包名、API方法、配置标志或算法）与您环境中实际存在或有效的任何内容不对应。' },
            { type: 'in-plain-terms', text: '就像AI自信地给出通往一条不存在的街道的路线一样。路线看起来合理，但按照它走只会走到没有路的地方——或者更危险的地方。' },
          ],
          callouts: [
            { type: 'key-point', label: '结构性 vs 语法性', text: '在Python或JavaScript中，调用不存在的方法可能通过lint，直到运行时才失败。类型检查器和理解SDK的lint能发现许多此类调用，但发现不了错误的配置值或错误的行为。因此需要在lint和单元测试之外再加层次。' },
          ],
        },

        hallucinationsConclusion: {
          content: [
            '一个健壮的构建系统应当假设这些问题会在任何允许AI编写或重构代码的地方出现。',
          ],
        },

        architecture: {
          id: 'architecture',
          title: 'AI感知CI/CD门控架构是什么样的？',
          content: [
            '**AI感知构建质量检查应形成多阶段门控：预提交过滤器、PR级策略检查、CI中的深度分析以及部署后监控。** 没有任何单一阶段能捕获所有故障模式。',
            '实用架构：',
          ],
          items: [
            '**预提交/本地钩子** — 强制执行基准格式和linting。可选择禁止直接提交没有人工编写摘要的大型AI生成diff。',
            '**拉取请求质量门控** — 在正常检查之上添加AI专用检查：单元测试、覆盖率阈值、风格、常规静态分析，加上AI感知检查（检测未知或不存在的包、验证引用的API存在、标记无测试的新端点）。',
            '**深度CI分析** — 对AI修改的代码运行扩展测试套件和基于属性的测试。将[安全扫描器（SAST/DAST）](/zh/prompt-engineering/ai-code-review)重点应用于新修改的代码路径。分析复杂度和潜在性能热点。',
            '**模式和漂移检测** — 将新代码与已建立的项目模式（架构、错误处理、日志记录）进行比较。标记与通常惯用语大幅偏离的代码。',
            '**安全和依赖项门控** — 要求安全工具对更改行报告"零新增高危或严重漏洞"。如果新依赖项未经批准、未固定版本或来自可疑来源，则阻止构建。',
            '**运行时监控和反馈** — 跟踪最近由AI辅助变更修改的端点的错误率、延迟和资源使用情况。将事件反馈到提示和质量规则中以随时间强化门控。',
          ],
          callouts: [
            { type: 'pro-tip', label: '从依赖项验证开始', text: '先加入依赖项存在性检查：成本低，结果是明确的是或否。但软件包存在并不代表安全，之后应再检查发布时长、维护者和允许列表。' },
          ],
        },

        architectureConclusion: {
          content: [
            '这种分层方法将AI生成代码视为一等风险类别，而不仅仅是"更多代码"。',
          ],
        },

        concreteChecks: {
          id: 'concrete-checks',
          title: '应该为AI生成代码添加哪些具体检查？',
          content: [
            '**要使质量门控具备AI感知能力，请在现有测试和覆盖率规则之上添加针对幻觉、依赖项伪造和不安全默认值的显式检查。** 这些可以作为策略即代码集成到任何CI/CD系统中。',
            '可执行策略示例：',
          ],
          items: [
            '**测试和覆盖率** — 新增或更改行的最低覆盖率（例如≥80%）。所有新公共端点、后台任务或导出函数的强制测试。',
            '**安全门控** — 变更代码的SAST或依赖项扫描器零新增高危/严重问题。要求对涉及认证、支付、管理功能或个人数据的AI生成代码进行人工审查。工具指导：[AI代码审查：工具与验证](/zh/prompt-engineering/ai-code-review)。',
            '**依赖项合理性检查** — 新包必须存在于目标注册表中，并满足最低成熟度信号（下载量、star数、最后发布日期），除非明确加入白名单。已知的投机注册包立即使构建失败。',
            '**API实存验证** — 静态分析以确保所有调用的方法和端点在代码库或已文档化的SDK中存在。可选：在敏感区域限制使用已批准API的白名单。',
            '**模式和性能检查** — 强制执行标准错误处理和日志记录包装器。标记在大数据路径上具有明显O(n²)/O(n³)模式的异常高复杂度新增函数。',
          ],
          callouts: [
            { type: 'best-practice', label: '覆盖率阈值', text: '对AI生成行应用比遗留代码更严格的覆盖率阈值。遗留代码60%覆盖率可能可以接受；新AI生成代码在合并前应达到≥80%。' },
          ],
        },

        concreteChecksConclusion: {
          content: [
            '其中许多可以作为CI系统中的策略即代码、自定义linter或专用插件来实现。',
          ],
        },
        dependencyHardening: {
          id: 'dependency-hardening',
          title: '如何阻止安装幻觉软件包？',
          content: [
            '**只检查软件包是否存在并不够，因为攻击者可能在你安装之前就注册了幻觉出来的名称。** USENIX Security 2025的一项研究分析了576,000个Python和JavaScript代码样本，发现19.7%的推荐软件包不存在（商业模型平均至少5.2%，开源模型21.7%），且被重新测试的幻觉名称中有43%在10次重复运行中每次都出现。',
          ],
          items: [
            '**不止检查存在性：** 批准新包前查看发布日期、下载历史、维护者和关联仓库。',
            '**按锁文件安装：** 使用`npm ci`或`pip install --require-hashes`，让CI只安装审查过的内容。',
            '**限制来源：** 使用允许列表或私有镜像代理。',
            '**限制安装脚本：** 在项目允许时使用`npm ci --ignore-scripts`安装。',
            '**隔离试用新包：** 在不含生产凭据的环境中测试。',
          ],
        },


        hallucinationHandling: {
          id: 'hallucination-handling',
          title: '如何在流水线中显式处理幻觉？',
          content: [
            '**幻觉是结构性缺陷类别，不是临时性错误；您的构建系统应假设它们会发生，并专注于检测和遏制。** 这种心态决定了您优先考虑哪些工具和测试。',
            '实用策略：',
          ],
          items: [
            '**基于执行的验证** — 不要仅依赖编译。运行针对AI生成代码的有针对性测试，使用边界情况、无效输入和随机化数据进行压力测试。基于属性的测试对于暴露逻辑和映射错误特别有效。',
            '**用真实上下文进行接地** — 使用AI提议变更时，提供真实的模式、API规范和配置文件作为上下文。这减少了发明函数和参数的可能性，并使检测生成代码何时偏离现实变得更容易。',
            '**混合静态 + AI分析** — 将传统静态分析与AI审查相结合。静态工具擅长数据流和污点分析；AI审查者擅长读取意图并发现更高层次的需求不匹配。',
            '**多模型交叉检查** — 对于重要变更，让一个模型生成代码，另一个模型审查它。审查者不同意或表示低置信度的地方可以标记供人工关注。',
            '**幻觉黑名单和规则** — 当您发现反复出现的幻觉模式（假包名、编造的标志、发明的端点）时，将它们编码为显式规则。未来出现则触发自动构建失败或强烈警告。',
          ],
          callouts: [
            { type: 'warning', label: '编译 ≠ 正确性', text: 'AI生成函数可以干净地编译、通过所有现有测试，却仍然悄悄误实现需求。始终用至少一个在逻辑被反转或微妙错误时会失败的测试来测试新代码路径。' },
          ],
        },

        hallucinationHandlingConclusion: {
          content: [
            '通过将幻觉视为预期的缺陷类别，您可以设计能捕获更多此类问题的测试和门控。',
          ],
        },

        developerFriendly: {
          id: 'developer-friendly',
          title: '如何让AI质量检查对开发者友好？',
          content: [
            '**质量门控只有在开发者信任它们时才有效；AI感知检查应该透明、清晰解释失败，并避免嘈杂的误报。** 高误报率会导致团队完全禁用或绕过门控。',
            '指导原则：',
          ],
          items: [
            '**解释每次失败的"原因"** — 错误消息应准确显示哪行或哪个包违反了哪个规则，并最好链接到如何修复或覆盖的文档。',
            '**区分硬阻止和警告** — 对于新规则，以"警告"模式开始以收集数据并减少挫败感；只有在信噪比可接受后才升级为"阻止"。',
            '**允许有文档记录的覆盖** — 一些AI生成的变更会是有意为之的风险或异常情况。提供有文档记录的覆盖机制（例如带标签的注释加上工单链接），让团队在适当时可以继续推进，同时留下审计记录。',
            '**衡量误报并迭代** — 跟踪门控阻止有效变更或强制不必要工作的频率。在需要时调整阈值、精化规则或缩小范围。',
            '**公开AI专用仪表板** — 显示捕获了多少与AI生成代码相关的问题、避免了多少漏洞，以及有多少次幻觉依赖项被阻止。这建立了额外门控值得付出摩擦的信心。',
          ],
          callouts: [
            { type: 'pro-tip', label: '警告优先推出', text: '始终在使新门控变为阻止之前，以警告模式运行至少一个迭代周期。这让您能够衡量信噪比并在开始阻止构建之前建立开发者信任。' },
          ],
        },

        developerFriendlyConclusion: {
          content: [
            '一个好的AI感知流水线应该感觉像一张安全网，而不是一个任意的障碍赛道。',
          ],
        },
        gateEffectiveness: {
          id: 'gate-effectiveness',
          title: '如何确认质量门控真的起作用？',
          content: [
            '**门控起作用的标志是：失败的检查确实阻止合并，而且开发者仍然信任它的结果。** 两点都要验证，流水线变更后应再次验证。',
          ],
          items: [
            '**让失败具有约束力：** 在分支保护中要求这些检查；单靠看板拦不住任何东西。',
            '**故意违反规则：** 提交含虚假包名的测试拉取请求，确认无法合并。',
            '**抽查结果：** 每周按门控把发现标为真或假。',
            '**让确定性检查负责阻止：** 在完成测量前AI评论仅作参考，审查模型可能重复生成模型的错误。',
            '**跟踪漏网缺陷：** 生产环境出现问题后，补上本应发现它的测试或规则。',
            '**同样评测LLM功能：** 如果产品调用模型，在CI中用固定评测集和自定阈值运行。',
          ],
        },


        example: {
          id: 'example',
          title: '示例：将传统门控扩展到AI生成代码',
          content: [
            '**您可以通过在现有"测试+覆盖率+lint"门控之上叠加针对性检查，将其演进为AI感知门控。** 无需完全重建流水线。',
            '基准门控：',
          ],
          items: [
            '运行单元测试。',
            '强制执行最低总体覆盖率。',
            '运行linter和格式化工具。',
          ],
        },

        exampleExtension: {
          content: ['AI感知扩展：'],
          items: [
            '**新增/更改代码覆盖率：** 对新行要求比遗留代码更高的覆盖率阈值。',
            '**依赖项检查：** 如果新包未知、未经批准或明显可疑则失败。',
            '**API实存验证：** 扫描代码库或官方SDK版本中不存在的函数或端点调用。',
            '**安全扫描：** 要求更改文件上零高危/严重问题。',
            '**人工审查标签：** 如果AI在文件中贡献了超过N行，在合并前要求高级开发者的明确人工批准。',
          ],
        },

        exampleConclusion: {
          content: [
            '这种方法避免了完全重建流程，同时直接针对AI特有的风险。',
          ],
        },

        howToStart: {
          id: 'how-to-start',
          title: '分步指南：如何设置AI感知质量检查？',
          numberedItems: [
            '**添加依赖项验证步骤：检查所有导入的包在包管理器中是否真实存在。** 在运行测试之前，验证import或require语句中提到的每个包是否存在于npm、pip、PyPI或内部注册表中。AI幻觉经常发明听起来合理的包名。',
            '**扫描常见幻觉模式：不存在的API、签名错误的函数和虚构的配置标志。** 运行检查每个API调用是否与实际SDK或服务文档匹配的linter或自定义脚本。标记对不存在方法的调用。',
            '**添加安全重点门控：SAST加上对常见AI生成漏洞的显式检查。** 使用Bandit（Python）、ESLint-Security（JavaScript）或Snyk等工具。同时扫描SQL注入模式、过于宽松的CORS规则、硬编码凭据和不安全的反序列化。',
            '**对关键路径（认证、支付、基础设施）使用多模型代码验证。** 在合并之前，通过多个AI模型询问"这段代码是否符合预期逻辑？是否存在安全风险？"标记分歧。',
            '**要求以逻辑对比语法为重点的人工代码审查。** 自动门控捕获明显的幻觉。代码审查者应验证：这做了预期的事吗？边界情况处理了吗？方法适合该用例吗？',
          ],
        },

        commonMistakes: {
          id: 'common-mistakes',
          title: '应避免的常见错误',
          mistakes: [
            {
              mistake: '在质量风险上将AI生成代码等同于人工编写代码',
              problem: '标准lint和单元测试阈值是针对人工编写和审查的代码校准的。AI生成代码可以通过所有传统门控，同时包含幻觉API、伪造包和悄悄错误的逻辑。',
              fix: '对AI生成或AI修改的代码应用单独的风险等级。使用更严格的覆盖率阈值（新行≥80%）、对所有AI修改文件进行安全扫描，并添加依赖项存在性检查。',
            },
            {
              mistake: '将编译作为正确性的证明',
              problem: '构建成功并不能证明多少：AI生成代码可能调用不存在的方法（动态类型语言中尤其如此）、导入未经审查的软件包，或实现违反需求的逻辑。编译是必要条件，但不充分。',
              fix: '添加运行时验证：基于属性的测试、边界情况测试，以及在逻辑微妙错误时会失败的集成测试。能验证方法签名的SDK感知linting比单独的类型检查更有效。',
            },
            {
              mistake: '不检查建议的包是否真实存在于注册表中',
              problem: '语言模型在不知道正确名称时会频繁发明听起来合理的包名。在幻觉包名上运行npm install或pip install的开发者可能会安装攻击者后来注册的恶意包（投机注册）。',
              fix: '运行依赖项验证步骤，为每个新包导入调用npm/PyPI/Maven注册表API。如果包无法解析或没有发布历史，则使构建失败。',
            },
            {
              mistake: '在没有数据的情况下以阻止模式启动新门控',
              problem: '作为硬阻止引入的新门控会遇到误报，造成摩擦并侵蚀开发者信任。团队会寻找变通方法或要求删除门控。',
              fix: '以警告模式运行每个新门控至少一个迭代周期。衡量信噪比，修复误报，只有在门控被证明可靠时才升级为阻止。',
            },
            {
              mistake: '省略AI专用仪表板和指标',
              problem: '如果不了解捕获了多少幻觉相关问题，团队就无法证明AI感知门控的开销是合理的，也无法有效调整它们。',
              fix: '对CI进行检测，按类别（依赖项幻觉、API幻觉、安全发现、逻辑标志）标记问题。公开每个类别每周捕获问题的摘要。',
            },
          ],
        },

        regionalContext: {
          id: 'regional-context',
          title: '地区注意事项',
          content: [
            '**需要执行哪些AI感知检查，取决于所在地区、行业和数据类型。** 以下为一般性概述，不构成法律意见。',
          ],
          items: [
            '**中国（网络安全法 / 数据安全法 / 个人信息保护法）：** 这些法律规范系统在中国如何处理数据，无论代码由人还是模型编写。具体适用哪些审查义务，请咨询当地专业人士。',
            '**亚太地区（数据跨境规则）：** 各司法管辖区的个人信息保护法（如日本个人信息保护法、新加坡PDPA、韩国PIPA）适用于处理个人数据的系统。对敏感数据相关代码路径，建议本地审查并核查第三方依赖。',
            '**企业部署（金融/医疗/法律）：** 受严格监管的行业宜采用更严格的做法，例如保留审查记录、对认证和个人数据代码路径设置人工审查，并将“变更文件零新增高危漏洞”作为SAST门控标准。具体义务以监管要求为准。',
          ],
        },

        faqSection: {
          id: 'faq',
          title: '常见问题',
          faqs: [
            { q: 'AI感知构建质量检查是什么？', a: 'AI感知构建质量检查是专门用于捕获AI生成代码特有故障模式的CI/CD门控：幻觉API、伪造包名，以及能编译但违反需求的逻辑错误。与传统lint和覆盖率门控不同，这些检查会验证引用的包是否真实存在，以及调用的API是否与实际SDK或服务定义匹配。' },
            { q: 'AI生成代码与人工编写代码在质量风险上有何不同？', a: 'AI生成代码引入了人工编写代码中极少出现的结构性故障模式：在任何注册表中都不存在的包名、SDK版本中不存在的方法调用，以及通过表面测试但悄悄误实现需求的代码。传统门控能检测语法错误和覆盖率缺口，但并非为自信的幻觉而设计。' },
            { q: '如何在CI/CD流水线中检测幻觉包名？', a: '在运行测试前，添加一个依赖项验证步骤，检查每个导入的包是否在目标注册表（npm、PyPI、Maven等）中实际存在。将其实现为调用注册表API的预提交钩子或CI任务。无法解析或没有发布历史的包应立即使构建失败。' },
            { q: '应该为AI生成代码添加哪些安全检查？', a: '对每个更改的文件运行Bandit（Python）、ESLint-Security（JavaScript）或Snyk等SAST工具。要求AI修改的代码路径上零新增高危/严重问题。对涉及认证、支付、管理功能或个人数据的AI生成代码强制要求人工安全审查。' },
            { q: '幻觉API与运行时错误相同吗？', a: '幻觉API是模型编造的、在你的SDK或服务中并不存在的方法、参数或配置选项。在动态类型代码中，它看起来正确、能通过lint，直到执行到那一行才失败。运行时错误是症状，幻觉检测的目标是在流水线更早阶段发现原因。' },
            { q: '能用AI工具来审查AI生成的代码吗？', a: '可以。多模型交叉检查是一种有效模式：一个模型生成代码，另一个模型审查它。审查模型表示不确定或与生成者意见不同的地方可以标记供人工关注。这种方法在认证、支付处理或基础设施配置等高风险路径上效果最佳。' },
            { q: '如何在不拖慢团队的情况下引入AI感知质量检查？', a: '在阻止合并之前先以警告模式启动所有新规则以收集数据。在错误消息中清晰解释失败原因并附上文档链接。允许有文档记录的覆盖机制，以便团队在不寻常但合理的情况下继续推进同时留下审计记录。跟踪每个门控的误报率，在摩擦超过价值时调整阈值。' },
            { q: '什么是slopsquatting，它为什么对AI辅助开发有危险？', a: 'Slopsquatting（投机注册）是指AI模型发明了一个听起来合理但实际上不存在于任何注册表中的包名。如果攻击者随后以该名称注册恶意代码，任何运行npm install或pip install的开发者都会执行攻击者的payload。这种风险在AI辅助开发中尤为突出，因为开发者在安装之前通常不会逐一核实建议的包。' },
            { q: 'AI代码审查工具如何处理误报和幻觉？', a: '常见做法是给审查模型更多仓库上下文、在阻止合并前用测试或静态分析确认问题，以及收集开发者对错误评论的反馈。各工具表现不同，请在自己的拉取请求上测量：抽样把评论标为正确或错误，在错误率可接受之前让AI评论仅作参考。' },
            { q: '如何在CI/CD中设置质量门控，在合并前拦截有问题的AI代码？', a: '对每个拉取请求运行测试、SAST和依赖项检查，把这些任务设为受保护分支的必需状态检查，并要求认证、支付和基础设施变更经人工批准。然后验证效果：提交一个故意使用虚假包名的测试拉取请求，确认无法合并。如果产品调用语言模型，还应在CI中运行固定评测集，并使用自己设定的阈值。' },
            { q: '中国《数据安全法》（2021年）如何影响AI生成代码的质量检查要求？', a: '《数据安全法》和《个人信息保护法》（PIPL）针对数据和个人信息的处理，不区分代码由人还是AI编写。实践中建议：对处理个人信息的模块进行人工安全审查、保持依赖项可追溯、保存SAST扫描结果。这些是建议做法，不是法律意见，具体义务请咨询当地专业人士。' },
            { q: '金融、医疗和法律行业如何通过AI代码质量检查满足合规要求？', a: '这些行业通常需要更严格的做法：金融机构保留AI代码审查记录，医疗机构对认证和个人数据代码设置人工审查，法律服务核查与客户数据相关的依赖项。可将“变更文件零新增高危漏洞”作为SAST门控标准。质量检查本身不能保证合规，应与合规团队确认具体要求。' },
          ],
        },

        relatedReading: {
          id: 'related-reading',
          title: '相关阅读',
          items: [
            '[用AI编写更好的代码](/zh/prompt-engineering/write-better-code-with-ai) — 如何构建提示以生成可审查的代码生成输出',
            '[AI代码审查：工具与验证](/zh/prompt-engineering/ai-code-review) — 使用AI审查代码质量和安全性',
            '[什么是提示工程？](/zh/prompt-engineering/what-is-prompt-engineering) — 可靠AI输出的基础原则',
            '[提示注入与安全](/zh/prompt-engineering/prompt-injection-and-security) — 影响AI辅助开发流水线的攻击模式',
            '[AI幻觉：如何阻止它们](/zh/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — 减少AI生成输出中幻觉的技术',
            '[如何评估提示质量](/zh/prompt-engineering/how-to-evaluate-prompt-quality) — 适用于代码生成质量的评估框架',
          ],
        },

        sources: {
          id: 'sources',
          title: '参考来源',
          items: [
            '[OWASP大型语言模型应用Top 10](https://owasp.org/www-project-top-10-for-large-language-model-applications/) — OWASP, 2025年。LLM生成代码和AI辅助开发特有的安全风险。',
            '[GitHub CodeQL文档](https://codeql.github.com/docs/) — GitHub。用于AI修改代码路径安全扫描的静态分析引擎。',
            '[Spracklen et al., "We Have a Package for You!"](https://arxiv.org/abs/2406.10279) — USENIX Security 2025.',
            '[Veracode 2025 GenAI Code Security Report](https://www.veracode.com/blog/genai-code-security-report/) — Veracode, 2025.',
            '[Pearce et al., "Asleep at the Keyboard?"](https://arxiv.org/abs/2108.09293) — 2021.',
            '[Snyk: Slopsquatting Mitigation Strategies](https://snyk.io/articles/slopsquatting-mitigation-strategies/) — Snyk.',
            '[NIST AI风险管理框架（AI RMF 1.0）](https://airc.nist.gov/Home) — NIST, 2023年。包括代码质量和治理的AI系统风险管理框架。',
          ],
        },
      },
    },
    ko: {
      freshness_tier: 'semi_annual',
      next_refresh_due: '2027-06-13',
      theme: 'Fundamentals',
      designSkin: 'hub',
      heroImage: '/images/build-quality-checks-overview-hero-ko.webp',
      title: 'AI 코드 품질 검사: CI/CD에서 환각 감지하기',
      seoTitle: 'AI 코드 품질 검사: CI/CD에서 환각 잡기',
      metaDescription: 'CI/CD 파이프라인에 AI 인식 품질 게이트 추가하기: 의존성 존재 확인, API 현실 검증, slopsquatting 감지, 다중 모델 교차 검토. 단계별 프레임워크.',
      ogTitle: 'AI 생성 코드가 CI/CD를 망가뜨리는 3가지 방법 — 해결책',
      ogDescription: 'AI 생성 코드는 정상처럼 보여도 존재하지 않는 패키지나 API를 사용할 수 있습니다. 기존 린트와 테스트가 놓칠 수 있습니다. 더 많이 잡아내는 게이트 구축 방법을 알아보십시오.',
      twitterTitle: 'CI/CD가 AI 환각을 잡습니까? 추가해야 할 것들',
      twitterDescription: 'AI 코드는 패키지, API, 로직에서 환각을 일으킬 수 있고 CI/CD가 놓칠 수 있습니다. 이 게이트를 추가하십시오. 프레임워크 + 체크리스트 포함.',
      intro: '**AI 생성 코드는 기존 품질 게이트가 놓치는 방식으로 실패할 수 있습니다. Veracode가 2025년에 100개가 넘는 모델을 시험한 결과 생성 코드 샘플의 45%에서 보안 결함이 발견되었고, USENIX Security 2025 연구에서는 시험한 모델이 추천한 패키지의 19.7%가 존재하지 않았습니다.** 이러한 환각이 프로덕션에 들어가지 않도록 하려면, 빌드 품질 검사가 일반적인 "테스트 + 커버리지" 게이트에서 비현실적인 API, 가짜 의존성, 자신 있지만 틀린 로직을 병합 전에 감지하는 AI 인식 파이프라인으로 발전해야 합니다.',
      publishDate: '2026-03-24',
      dateModified: '2026-12-13',
      readTime: '12분 분량',
      educationalLevel: 'Intermediate',
      audience: 'AI 코딩 어시스턴트를 프로덕션 CI/CD 파이프라인에 통합하는 개발팀 리더와 DevOps 엔지니어',
      primaryTerm: 'AI 코드 품질 검사',
      aboutTopics: ['CI/CD 보안', 'AI 코드 환각', '의존성 검증'],
      toc: [
        { label: '핵심 요점', anchor: '#key-takeaways' },
        { label: 'AI가 코드를 작성할 때 무엇이 바뀌는가?', anchor: '#what-changes' },
        { label: '게이트가 잡아야 하는 환각 유형은 무엇인가?', anchor: '#hallucination-types' },
        { label: 'AI 인식 CI/CD 아키텍처는 어떻게 생겼는가?', anchor: '#architecture' },
        { label: '어떤 구체적인 검사를 추가해야 하는가?', anchor: '#concrete-checks' },
        { label: '환각 패키지의 설치를 어떻게 막습니까?', anchor: '#dependency-hardening' },
        { label: '파이프라인에서 환각을 어떻게 처리하는가?', anchor: '#hallucination-handling' },
        { label: 'AI 품질 검사를 개발자 친화적으로 만드는 방법은?', anchor: '#developer-friendly' },
        { label: '품질 게이트가 실제로 작동하는지 어떻게 압니까?', anchor: '#gate-effectiveness' },
        { label: '예시: AI 코드용 클래식 게이트 확장하기', anchor: '#example' },
        { label: '단계별: AI 인식 품질 검사 설정 방법', anchor: '#how-to-start' },
        { label: '피해야 할 흔한 실수들', anchor: '#common-mistakes' },
        { label: '지역별 고려사항', anchor: '#regional-context' },
        { label: 'FAQ', anchor: '#faq' },
        { label: '관련 읽을거리', anchor: '#related-reading' },
        { label: '출처', anchor: '#sources' },
      ],
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'AI 코드 품질 검사: CI/CD에서 환각 감지하기',
        description: 'AI 생성 코드를 위한 CI/CD 품질 게이트를 설계하십시오. 환각 감지, 의존성 검증, 보안 게이트, 개발자 친화적 실천을 포함합니다.',
        datePublished: '2026-03-24',
        dateModified: '2026-12-13',
        author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
        url: 'https://www.promptquorum.com/ko/prompt-engineering/build-quality-checks',
        inLanguage: 'ko',
        keywords: ['품질 게이트', 'CI/CD', 'AI 환각', '코드 리뷰', '보안 스캔', '의존성 검증', '빌드 검사'],
        proficiencyLevel: 'Intermediate',
        audience: { '@type': 'Audience', audienceType: 'AI 코딩 어시스턴트를 통합하는 개발팀 리더와 DevOps 엔지니어' },
        about: [
          { '@type': 'Thing', name: 'AI 코드 품질' },
          { '@type': 'Thing', name: 'CI/CD 파이프라인' },
          { '@type': 'Thing', name: '환각 감지' },
        ],
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] },
        mentions: [
          { '@type': 'SoftwareApplication', name: 'SAST' },
          { '@type': 'SoftwareApplication', name: 'DAST' },
          { '@type': 'SoftwareApplication', name: 'Snyk' },
          { '@type': 'SoftwareApplication', name: 'Bandit' },
        ],
      },
      howToSchema: {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: 'AI 인식 품질 게이트 구축 방법',
        inLanguage: 'ko',
        step: [
          { '@type': 'HowToStep', name: '의존성 검증 단계 추가', text: '가져온 모든 패키지가 패키지 관리자에 실제로 존재하는지 확인하십시오. 모든 import 또는 require 구문이 npm, pip, PyPI 또는 내부 레지스트리의 실제 패키지로 해석되는지 확인하십시오.' },
          { '@type': 'HowToStep', name: '환각 패턴 스캔', text: '각 API 호출을 실제 SDK 또는 서비스 문서와 대조하는 커스텀 린터 또는 스크립트를 실행하십시오. 코드베이스 또는 SDK 버전에 없는 메서드 호출이나 엔드포인트를 표시하십시오.' },
          { '@type': 'HowToStep', name: '보안 중심 게이트 추가', text: '수정된 파일에 Bandit(Python), ESLint-Security(JavaScript) 또는 Snyk와 같은 SAST 도구를 실행하십시오. SQL 인젝션 패턴, 과도하게 넓은 CORS 규칙, 하드코딩된 자격 증명, 안전하지 않은 역직렬화를 스캔하십시오.' },
          { '@type': 'HowToStep', name: '중요 경로에 다중 모델 검증 사용', text: '인증, 결제 또는 인프라를 다루는 코드의 경우 여러 AI 모델을 통해 코드를 실행하면서 의도된 로직과 일치하는지, 보안 위험이 있는지 질문하십시오.' },
          { '@type': 'HowToStep', name: '로직 중심 사람 검토 요구', text: '자동화된 게이트는 명백한 환각을 감지합니다. 코드 검토자는 다음을 확인해야 합니다: 이것이 의도된 대로 동작합니까? 엣지 케이스가 처리됩니까? 사용 사례에 적합한 접근 방식입니까?' },
        ],
      },
      sections: {
        tldr: {
          id: 'key-takeaways',
          title: '핵심 요점',
          isTldr: true,
          items: [
            'AI 생성 코드는 전통적인 품질 게이트가 감지하도록 설계되지 않은 새로운 실패 패턴을 도입합니다 — 환각된 API, 조작된 의존성, 요구사항을 깨는 로직.',
            '환각을 구조적 위험으로 취급하십시오: AI가 코드를 작성하거나 리팩터링하도록 허용되는 곳 어디서나 발생한다고 가정하고, 이를 감지하기 위한 테스트와 정책을 설계하십시오.',
            'AI 인식 게이트 아키텍처는 pre-commit 게이트, PR 레벨 정책, CI에서의 심층 분석, 보안 및 의존성 게이트, 런타임 피드백의 레이어를 적용합니다.',
            'AI 전용 구체적인 검사에는 의존성 존재 확인, API 현실 검사, 새 코드에 대한 높은 커버리지 임계값, AI가 수정한 파일에 대한 더 엄격한 보안 게이트가 포함됩니다.',
            '개발자 친화적인 게이트는 실패를 명확하게 설명하고, 경고와 강력한 차단을 구분하며, 문서화된 예외를 허용하고, 시끄러운 거짓 양성을 최소화하도록 조정됩니다.',
          ],
        },
        definition: {
          id: 'what-changes',
          title: 'AI가 코드를 작성할 때 무엇이 바뀌는가?',
          content: [
            '**AI가 코드를 작성할 때, 품질 게이트는 새로운 문제 클래스에 대응해야 합니다: 환각된 API, 조작된 의존성, 올바르게 보이지만 런타임이나 공격 하에 실패하는 패턴.** 이는 lint와 단위 테스트가 감지하도록 설계된 것과는 구조적으로 다릅니다.',
            '이런 문제는 언어와 모델에 관계없이 나타납니다. [AI 생성 코드](/ko/prompt-engineering/write-better-code-with-ai)의 대표적인 문제는 다음과 같습니다:',
          ],
          items: [
            '**보안 취약점:** 생성 코드에는 특히 입력 검증, 인증, 암호화에서 악용 가능한 버그가 있을 수 있습니다. GitHub Copilot을 다룬 2021년 학술 연구에서는 보안 관련 시나리오에서 생성한 프로그램 1,689개 중 약 40%가 취약했습니다.',
            '**조작된 패키지:** 언어 모델은 때때로 생태계에 존재하지 않는 라이브러리나 패키지 이름을 추천합니다, 공격자가 나중에 해당 이름을 등록하면 "typosquatting/slopsquatting" 공격의 문을 열어줍니다.',
            '**환각된 API와 함수:** 모델은 그럴듯하게 보이지만 실제 SDK나 내부 서비스에 없는 메서드, 매개변수 또는 구성 플래그를 만들어낼 수 있습니다.',
            '**요구사항과 충돌하는 로직:** 컴파일되고 표면적인 테스트를 통과하지만 원래 요구사항과 비교하여 잘못된 작업을 수행하는 코드.',
            '**안전하지 않은 기본값:** 넓은 CORS 규칙, 허용적인 JWT 검증, 약한 비밀번호 정책, 민감한 데이터의 디버그 로깅과 같은 안전하지 않은 패턴 사용.',
          ],
          callouts: [
            { type: 'key-point', label: '핵심 수치', text: 'AI 생성 라인에는 ≥80% 커버리지 기준을 권장합니다. 계층형 게이트: pre-commit → PR 리뷰 → CI → 보안 → 런타임 모니터링. 변경 파일에 새로운 높음·심각 등급 결과가 없어야 합니다.' },
            { type: 'warning', label: '슬롭스쿼팅 위험', text: '모델이 패키지 이름을 지어내면 공격자가 그 이름으로 악성 코드를 등록할 수 있습니다. 팀이 그 이름으로 npm install 또는 pip install을 실행하면 빌드 환경에서 코드가 실행될 수 있습니다. 참고: [프롬프트 인젝션과 보안](/ko/prompt-engineering/prompt-injection-and-security).' },
          ],
        },
        definitionConclusion: {
          content: [
            '전통적인 검사(lint, 단위 테스트, 커버리지 임계값)는 이 중 일부를 감지하지만, 자신 있는 환각 동작을 위해 설계되지는 않았습니다.',
          ],
        },
        hallucinations: {
          id: 'hallucination-types',
          title: '게이트가 잡아야 하는 환각 유형은 무엇인가?',
          content: [
            '**코드 환각은 단순히 구문 오류가 아닙니다; 표면적인 검사를 통과하는 논리적, 구조적, 의존성 수준의 조작을 포함합니다.** 효과적인 게이트 설계는 각 카테고리를 이해해야 합니다. 함께 보기: [AI 환각](/ko/prompt-engineering/ai-hallucinations-why-ai-makes-things-up).',
            '게이트 설계를 위한 일반적인 카테고리:',
          ],
          items: [
            '**논리적 환각:** 잘못된 알고리즘, 누락된 엣지 케이스 처리, 실제 데이터로 실패하는 "해피 패스" 코드.',
            '**매핑/타입 오류:** 도메인 객체 간의 타입이나 매핑에 대한 잘못된 가정, 미묘한 데이터 손상으로 이어짐.',
            '**이름 혼동:** 여전히 컴파일되지만 도메인 규칙을 위반하는 방식으로 교환되거나 잘못 사용된 변수 또는 함수 이름.',
            '**리소스 환각:** 무제한 메모리 또는 CPU 사용(예: 전체 테이블을 메모리에 로드), 성능 제약을 무시함.',
            '**API/라이브러리 환각:** 라이브러리나 서비스 버전에 없는 메서드, 엔드포인트 또는 구성 옵션 호출.',
            '**보안 환각:** 구조화되고 "꽤 안전해 보이는" 코드이지만 인증, 새니타이징 또는 속도 제한과 같은 필수 검사를 조용히 생략함.',
          ],
          snippets: [
            { type: 'in-one-sentence', text: '코드 환각은 AI 생성 출력 — 패키지 이름, API 메서드, 구성 플래그 또는 알고리즘 — 으로 실제 환경에서 존재하거나 작동하는 것이 아무것도 없는 것입니다.' },
            { type: 'in-plain-terms', text: 'AI가 자신 있게 존재하지 않는 거리에 대한 길안내를 제공하는 것으로 생각하십시오. 안내는 그럴듯해 보이지만 따라가도 아무 곳도 가지 않습니다 — 또는 위험한 곳으로 갑니다.' },
          ],
          callouts: [
            { type: 'key-point', label: '구조적 오류와 구문 오류', text: 'Python이나 JavaScript에서는 존재하지 않는 메서드 호출이 lint를 통과하고 실행 시점에야 실패할 수 있습니다. 타입 검사기와 SDK를 인식하는 lint는 이런 호출을 많이 잡아내지만 잘못된 설정값이나 잘못된 동작은 잡지 못합니다. 그래서 lint와 단위 테스트 이외의 계층이 필요합니다.' },
          ],
        },
        hallucinationsConclusion: {
          content: [
            '강력한 빌드 시스템은 AI가 코드를 작성하거나 리팩터링하도록 허용되는 곳 어디서나 이것이 나타날 것이라고 가정해야 합니다.',
          ],
        },
        architecture: {
          id: 'architecture',
          title: 'AI 인식 CI/CD 아키텍처는 어떻게 생겼는가?',
          content: [
            '**AI 인식 빌드 품질 검사는 다단계 게이트를 형성해야 합니다: pre-commit 필터, PR 레벨 정책 검사, CI에서의 심층 분석, 배포 후 모니터링.** 어떤 단일 단계도 모든 실패 패턴을 감지하지 못합니다.',
            '실용적인 아키텍처:',
          ],
          items: [
            '**Pre-commit / 로컬 훅** — 기준 형식과 린트를 적용합니다. 선택적으로 변경 사항의 간단한 사람이 작성한 요약 없이 대규모 AI 생성 diff를 직접 커밋하는 것을 금지합니다.',
            '**풀 리퀘스트 품질 게이트** — 정상적인 검사 외에 AI 전용 검사를 추가합니다: 단위 테스트, 커버리지 임계값, 스타일, 기존 정적 분석, AI 인식 검사(알 수 없거나 존재하지 않는 패키지 감지, 참조된 API가 존재하는지 검증, 테스트 없는 새 엔드포인트 표시).',
            '**더 깊은 CI 분석** — AI가 수정한 코드에 대해 확장된 테스트 스위트와 속성 기반 테스트를 실행합니다. 새로운 코드 경로에 초점을 맞춰 보안 스캐너(SAST/DAST)를 적용합니다. 복잡성과 잠재적 성능 핫스팟을 분석합니다. 함께 보기: [AI 코드 리뷰 2026](/ko/prompt-engineering/ai-code-review).',
            '**패턴 및 드리프트 감지** — 새 코드를 프로젝트의 확립된 패턴과 비교합니다: 아키텍처, 오류 처리, 로깅. 일반적인 관용구에서 강하게 벗어난 코드를 표시합니다.',
            '**보안 및 의존성 게이트** — 수정된 줄에서 보안 도구로부터 "새로운 높음 또는 심각한 취약점 없음"을 요구합니다. 새 의존성이 승인되지 않았거나, 고정되지 않았거나, 의심스러운 소스에서 나온 경우 빌드를 차단합니다.',
            '**런타임 모니터링 및 피드백** — AI 지원 변경으로 최근 수정된 엔드포인트의 오류율, 지연 시간, 리소스 사용량을 추적합니다. 인시던트를 프롬프트와 품질 규칙으로 피드백하여 시간이 지남에 따라 게이트를 강화합니다.',
          ],
          callouts: [
            { type: 'pro-tip', label: '의존성 검증부터 시작하십시오', text: '먼저 의존성 존재 확인을 추가하십시오. 비용이 적고 결과가 분명합니다. 다만 패키지가 존재한다고 안전한 것은 아니므로 이어서 게시 기간, 관리자, 허용 목록 검사를 추가하십시오.' },
          ],
        },
        architectureConclusion: {
          content: [
            '이 계층화된 접근 방식은 AI 생성 코드를 단순히 "더 많은 코드"가 아니라 1급 위험 카테고리로 취급합니다.',
          ],
        },
        concreteChecks: {
          id: 'concrete-checks',
          title: 'AI 생성 코드에 어떤 구체적인 검사를 추가해야 하는가?',
          content: [
            '**품질 게이트를 AI 인식으로 만들려면 기존 테스트 및 커버리지 규칙 외에 환각, 의존성 조작, 안전하지 않은 기본값에 대한 명시적인 검사를 추가하십시오.**',
            '적용 가능한 정책 예시:',
          ],
          items: [
            '**테스트 및 커버리지** — 새 줄이나 수정된 줄에 대한 최소 커버리지(예: ≥80%). 모든 새로운 공개 엔드포인트, 백그라운드 작업 또는 내보낸 함수에 필수 테스트.',
            '**보안 게이트** — 수정된 코드에서 SAST 또는 의존성 스캐너로부터 새로운 높음/심각한 발견 없음. 인증, 결제, 관리 기능 또는 개인 데이터를 다루는 AI 생성 코드에 대해 수동 검토 요구.',
            '**의존성 건전성 검사** — 새 패키지가 대상 레지스트리에 존재하고 명시적으로 허용 목록에 있지 않은 한 최소 성숙도 신호(다운로드, 별, 최근 게시 날짜)를 충족해야 합니다.',
            '**API 현실 검사** — 호출된 모든 메서드와 엔드포인트가 코드베이스나 문서화된 SDK에 존재하는지 보장하는 정적 분석.',
            '**패턴 및 성능 검사** — 표준 오류 처리 및 로깅 래퍼를 적용합니다. 큰 데이터 경로에서 비정상적으로 높은 복잡성이나 명백한 O(n²)/O(n³) 패턴이 있는 새로 추가된 함수를 표시합니다.',
          ],
          callouts: [
            { type: 'best-practice', label: '커버리지 기준', text: 'AI 생성 라인에는 기존 코드보다 엄격한 커버리지 기준을 적용하십시오. 기존 코드의 60%는 허용될 수 있지만 새 AI 생성 코드는 병합 전에 ≥80%에 도달해야 합니다.' },
          ],
        },
        concreteChecksConclusion: {
          content: [
            '이 중 많은 부분은 CI 시스템, 커스텀 린터 또는 전문 플러그인에서 "코드로서의 정책"으로 구현할 수 있습니다.',
          ],
        },
        dependencyHardening: {
          id: 'dependency-hardening',
          title: '환각 패키지의 설치를 어떻게 막습니까?',
          content: [
            '**패키지 존재 여부만 확인해서는 부족합니다. 설치하기 전에 공격자가 환각 이름을 먼저 등록할 수 있기 때문입니다.** USENIX Security 2025 연구는 Python과 JavaScript 코드 샘플 576,000개를 분석해 추천 패키지의 19.7%가 존재하지 않았고(상용 모델 평균 최소 5.2%, 오픈 소스 모델 21.7%), 다시 시험한 환각 이름의 43%가 10회 반복 모두에서 나타났다고 밝혔습니다.',
          ],
          items: [
            '**존재 이상을 확인하십시오:** 새 패키지를 승인하기 전에 게시일, 다운로드 이력, 관리자, 연결된 저장소를 확인합니다.',
            '**잠금 파일로 설치하십시오:** `npm ci` 또는 `pip install --require-hashes`를 사용해 CI가 검토된 것만 설치하게 합니다.',
            '**출처를 제한하십시오:** 허용 목록이나 사설 레지스트리 프록시를 사용합니다.',
            '**설치 스크립트를 제한하십시오:** 프로젝트가 허용하면 `npm ci --ignore-scripts`로 설치합니다.',
            '**새 패키지는 격리해 시험하십시오:** 운영 자격 증명이 없는 환경에서 테스트합니다.',
          ],
        },

        hallucinationHandling: {
          id: 'hallucination-handling',
          title: '파이프라인에서 환각을 어떻게 처리하는가?',
          content: [
            '**환각은 일시적인 오류가 아닌 구조적 결함 클래스입니다; 빌드 시스템은 이것이 발생한다고 가정하고 감지와 억제에 집중해야 합니다.**',
            '실용적인 전략:',
          ],
          items: [
            '**실행 기반 검증** — 컴파일만 신뢰하지 마십시오. 엣지 케이스, 유효하지 않은 입력, 무작위 데이터로 AI 생성 코드에 스트레스를 주는 대상 테스트를 실행하십시오.',
            '**실제 컨텍스트로 고정** — 변경 사항을 제안하기 위해 AI를 사용할 때 실제 스키마, API 사양, 구성 파일을 컨텍스트로 제공하십시오.',
            '**하이브리드 정적 분석 + AI** — 기존 정적 분석을 AI 기반 검토와 결합하십시오. 정적 도구는 데이터 흐름 분석에 뛰어나고; AI 검토자는 의도를 읽고 고수준 요구사항 불일치를 감지하는 데 뛰어납니다.',
            '**다중 모델 교차 검증** — 중요한 변경의 경우 한 모델이 코드를 생성하고 다른 모델이 검토하게 하십시오. 검토자가 동의하지 않거나 낮은 신뢰도를 표현하는 영역은 사람의 주의가 필요한 것으로 표시할 수 있습니다.',
            '**환각 블랙리스트 및 규칙** — 반복적으로 환각된 패턴을 발견함에 따라 — 가짜 패키지 이름, 조작된 플래그, 조작된 엔드포인트 — 이를 명시적인 규칙으로 코딩하십시오.',
          ],
          callouts: [
            { type: 'warning', label: '컴파일은 정확성이 아닙니다', text: 'AI가 생성한 함수는 컴파일되고 기존 테스트를 모두 통과해도 요구사항을 잘못 구현할 수 있습니다. 로직이 뒤집히거나 미묘하게 틀리면 실패하는 테스트를 새 경로마다 하나 이상 작성하십시오.' },
          ],
        },
        hallucinationHandlingConclusion: {
          content: [
            '환각을 예상되는 결함 클래스로 취급함으로써 더 많이 감지하는 테스트와 게이트를 설계할 수 있습니다.',
          ],
        },
        developerFriendly: {
          id: 'developer-friendly',
          title: 'AI 품질 검사를 개발자 친화적으로 만드는 방법은?',
          content: [
            '**품질 게이트는 개발자가 신뢰할 때만 작동합니다; AI 인식 검사는 투명하고, 실패를 명확하게 설명하며, 시끄러운 거짓 양성을 피해야 합니다.**',
            '지침:',
          ],
          items: [
            '**각 실패에 대한 "이유" 설명** — 오류 메시지는 어떤 줄이나 패키지가 어떤 규칙을 위반했는지 정확하게 보여주어야 하며, 이상적으로는 수정하거나 재정의하는 방법에 대한 문서 링크를 포함해야 합니다.',
            '**강력한 차단과 경고 구분** — 새 규칙의 경우 데이터를 수집하고 좌절을 줄이기 위해 "경고" 모드로 시작하십시오; 신호 대 잡음 비율이 수용 가능할 때만 "차단"으로 승격하십시오.',
            '**문서화된 예외 허용** — 일부 AI 생성 변경은 의도적으로 위험하거나 비정상적일 수 있습니다. 팀이 감사 추적을 남기면서 적절한 경우 계속 진행할 수 있도록 문서화된 예외 메커니즘을 제공하십시오.',
            '**거짓 양성 측정 및 반복** — 게이트가 유효한 변경을 얼마나 자주 차단하거나 불필요한 작업을 강요하는지 추적하십시오. 필요한 경우 임계값을 조정하고, 규칙을 다듬거나 범위를 줄이십시오.',
            '**AI 전용 대시보드 노출** — AI 생성 코드와 관련하여 감지된 문제 수, 예방된 취약점 수, 환각된 의존성이 차단된 빈도를 보여주십시오.',
          ],
          callouts: [
            { type: 'pro-tip', label: '경고 모드 우선', text: '새 게이트는 차단으로 바꾸기 전에 최소 한 스프린트 동안 경고 모드로 운영하십시오. 신호 대 잡음 비율을 측정하고 신뢰를 쌓을 수 있습니다.' },
          ],
        },
        developerFriendlyConclusion: {
          content: [
            '좋은 AI 인식 파이프라인은 임의적인 장애물 코스가 아닌 안전망처럼 느껴집니다.',
          ],
        },
        gateEffectiveness: {
          id: 'gate-effectiveness',
          title: '품질 게이트가 실제로 작동하는지 어떻게 압니까?',
          content: [
            '**게이트가 작동한다는 것은 실패한 검사가 실제로 병합을 막고 개발자가 그 결과를 계속 신뢰한다는 뜻입니다.** 두 가지를 모두 확인하고 파이프라인을 바꾼 뒤에는 다시 확인하십시오.',
          ],
          items: [
            '**실패에 강제력을 주십시오:** 브랜치 보호에서 검사를 필수로 지정합니다. 대시보드만으로는 아무것도 막지 못합니다.',
            '**일부러 규칙을 어기십시오:** 가짜 패키지 이름을 넣은 테스트 풀 리퀘스트를 열어 병합이 안 되는지 확인합니다.',
            '**결과를 표본 점검하십시오:** 매주 게이트별로 참과 거짓을 분류합니다.',
            '**차단은 결정적 검사에 맡기십시오:** AI 댓글은 측정하기 전까지 참고용으로 둡니다. 검토 모델이 생성 모델의 실수를 반복할 수 있습니다.',
            '**빠져나간 결함을 추적하십시오:** 운영에서 버그가 나면 잡아냈어야 할 테스트나 규칙을 추가합니다.',
            '**LLM 기능도 평가하십시오:** 제품이 모델을 호출한다면 고정 평가 세트를 직접 정한 기준값으로 CI에서 실행합니다.',
          ],
        },

        example: {
          id: 'example',
          title: '예시: AI 생성 코드용 클래식 게이트 확장하기',
          content: [
            '**기존 "테스트 + 커버리지 + lint" 게이트를 그 위에 대상 검사를 추가하여 AI 인식 게이트로 발전시킬 수 있습니다.** 전체 파이프라인 재구축이 필요하지 않습니다.',
            '기준 게이트:',
          ],
          items: [
            '단위 테스트 실행.',
            '최소 전체 커버리지 적용.',
            '린터와 포매터 실행.',
          ],
        },
        exampleExtension: {
          content: ['AI 인식 확장:'],
          items: [
            '**새/수정된 코드 커버리지:** 레거시 코드보다 새로운 줄에 더 높은 커버리지 임계값 요구.',
            '**의존성 검사:** 새 패키지가 알 수 없거나 미승인되었거나 명백히 의심스러운 경우 실패.',
            '**API 현실 검사:** 코드베이스나 공식 SDK 버전에 존재하지 않는 함수 호출이나 엔드포인트를 스캔.',
            '**보안 스캔:** 수정된 파일에서 새로운 높음/심각한 발견 없음 요구.',
            '**수동 검토 표시:** AI가 파일에서 N줄 이상 기여한 경우 병합 전 시니어 개발자의 명시적 승인 요구.',
          ],
        },
        exampleConclusion: {
          content: ['이 접근 방식은 AI 특정 위험을 직접 다루면서 프로세스의 완전한 재구축을 피합니다.'],
        },
        howToStart: {
          id: 'how-to-start',
          title: '단계별: AI 인식 품질 검사 설정 방법',
          numberedItems: [
            '**의존성 검증 단계 추가: 가져온 모든 패키지가 패키지 관리자에 존재하는지 확인하십시오.** 테스트 실행 전에 `import` 또는 `require` 구문에 언급된 모든 패키지가 npm, pip, PyPI 또는 내부 레지스트리에 존재하는지 확인하십시오. AI 환각은 종종 그럴듯하게 들리는 패키지 이름을 만들어냅니다.',
            '**일반적인 환각 패턴 스캔: 존재하지 않는 API, 잘못된 서명이 있는 함수, 조작된 구성 플래그.** 각 API 호출이 실제 SDK 또는 서비스 문서와 일치하는지 확인하는 커스텀 린터 또는 스크립트를 실행하십시오.',
            '**보안 중심 게이트 추가: SAST와 AI 생성 코드의 일반적인 취약점에 대한 명시적인 검사.** Bandit(Python), ESLint-Security(JavaScript) 또는 Snyk와 같은 도구를 사용하십시오. 또한 스캔하십시오: SQL 인젝션 패턴, 과도하게 넓은 CORS 규칙, 하드코딩된 자격 증명, 안전하지 않은 역직렬화.',
            '**중요 경로(인증, 결제, 인프라)에 다중 모델 코드 검증 사용.** 병합 전에 여러 AI 모델을 통해 코드를 실행하면서 "이 코드가 의도된 로직과 일치합니까? 보안 위험이 있습니까?"라고 질문하십시오. 불일치를 표시하십시오.',
            '**구문이 아닌 로직 중심 사람 코드 검토 요구.** 자동화된 게이트는 명백한 환각을 감지합니다. 코드 검토자는 다음을 확인해야 합니다: 이것이 의도된 대로 동작합니까? 엣지 케이스가 처리됩니까? 사용 사례에 적합한 접근 방식입니까?',
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: '피해야 할 흔한 실수들',
          mistakes: [
            { mistake: 'AI 생성 코드를 품질 위험 면에서 인간이 작성한 코드와 동등하게 취급하기', problem: '표준 lint 및 단위 테스트 임계값은 인간이 작성하고 검토한 코드에 맞게 보정되어 있습니다. AI 생성 코드는 환각된 API, 조작된 패키지, 조용히 잘못된 로직을 포함하면서 모든 전통적인 게이트를 통과할 수 있습니다.', fix: 'AI가 생성하거나 수정한 코드에 별도의 위험 등급을 적용하십시오. 더 엄격한 커버리지 임계값(새 줄에 ≥80%), AI가 수정한 모든 파일에 보안 스캔 요구, 의존성 존재 검사 추가.' },
            { mistake: '컴파일을 정확성의 증거로 신뢰하기', problem: '빌드 성공은 증명하는 바가 적습니다. AI 생성 코드는 존재하지 않는 메서드를 호출하거나(특히 동적 타입 언어) 검토되지 않은 패키지를 가져오거나 요구사항을 어기는 로직을 구현할 수 있습니다. 컴파일은 필요조건이지 충분조건이 아닙니다.', fix: '런타임 검증을 추가하십시오: 속성 기반 테스트, 엣지 케이스 테스트, 로직이 미묘하게 잘못된 경우 실패하는 통합 테스트.' },
            { mistake: '제안된 패키지가 레지스트리에 실제로 존재하는지 확인하지 않기', problem: '언어 모델은 올바른 이름을 모를 때 종종 그럴듯한 패키지 이름을 만들어냅니다. 환각된 이름으로 npm install 또는 pip install을 실행하는 개발자는 공격자가 나중에 등록한 악성 패키지를 설치할 수 있습니다(slopsquatting).', fix: '각 새 패키지 가져오기에 대해 npm/PyPI/Maven 레지스트리 API를 호출하는 의존성 검증 단계를 실행하십시오. 패키지를 해결할 수 없거나 게시 이력이 없으면 빌드를 실패시키십시오.' },
            { mistake: '데이터 없이 차단 모드로 새 게이트 시작하기', problem: '강력한 차단으로 도입된 새 게이트는 거짓 양성을 만나 마찰을 일으키고 개발자 신뢰를 침식합니다.', fix: '적어도 한 스프린트 동안 경고 모드로 각 새 게이트를 실행하십시오. 신호 대 잡음 비율을 측정하고 게이트가 입증 가능하게 신뢰할 수 있을 때만 차단으로 승격하십시오.' },
            { mistake: 'AI 전용 대시보드와 메트릭 생략하기', problem: '환각 관련 문제가 얼마나 감지되었는지에 대한 가시성 없이는 팀이 AI 인식 게이트의 오버헤드를 정당화하거나 효과적으로 조정할 수 없습니다.', fix: 'CI를 계측하여 카테고리별 문제에 태그를 붙이십시오. 카테고리별 감지된 문제에 대한 주간 요약을 노출하십시오.' },
          ],
        },
        regionalContext: {
          id: 'regional-context',
          title: 'AI 코드 품질에 대한 지역별 고려사항',
          content: [
            '**어떤 AI 인식 검사를 해야 하는지는 지역, 업종, 데이터에 따라 다릅니다.** 아래 내용은 일반적인 개요이며 법률 자문이 아닙니다.',
          ],
          items: [
            '**EU(GDPR/NIS2):** GDPR 제25조는 설계 및 기본 설정에 의한 데이터 보호를 요구하며, 개인 데이터를 처리하는 코드의 검토와 테스트는 이를 입증하는 데 도움이 됩니다. NIS2는 필수 및 중요 기관의 위험 관리 조치에 공급망 보안을 포함하며 각국 법률로 시행됩니다.',
            '**미국(SOC 2/FedRAMP):** SOC 2 감사는 변경 관리 통제를 확인하므로 AI 생성 변경에는 추적 가능한 사람 검토를 남기십시오. FedRAMP에는 자체 취약점 스캔 및 인벤토리 요구사항이 있으니 서비스에 적용되는 기준선을 확인하십시오.',
            '**일본(METI·MIC의 AI Guidelines for Business, 2024년 최초 발행):** 구속력 없는 위험 기반 지침입니다. AI 생성 코드를 어떻게 점검하는지 기록해 두는 것은 이 접근에 부합합니다.',
            '**중국(사이버보안법/데이터보안법/PIPL):** 이 법률들은 코드를 사람이 썼든 모델이 썼든 중국에서의 데이터 처리를 규율합니다. 어떤 검토 의무가 적용되는지 현지 자문을 받으십시오.',
          ],
        },
        faqSection: {
          id: 'faq',
          title: '자주 묻는 질문',
          faqs: [
            { q: 'AI 인식 빌드 품질 검사란 무엇입니까?', a: 'AI 인식 빌드 품질 검사는 AI 생성 코드의 특정 실패 패턴을 감지하도록 설계된 CI/CD 게이트입니다: 환각된 API, 조작된 패키지 이름, 컴파일은 되지만 요구사항을 위반하는 논리 오류.' },
            { q: 'AI 생성 코드는 품질 위험 면에서 인간이 작성한 코드와 어떻게 다릅니까?', a: 'AI 생성 코드는 인간이 작성한 코드에서 거의 나타나지 않는 구조적 실패 패턴을 도입합니다: 조작된 패키지 이름, SDK 버전에 없는 메서드 호출, 요구사항을 잘못 구현하면서 표면적인 테스트를 통과하는 코드.' },
            { q: 'CI/CD 파이프라인에서 환각된 패키지 이름을 어떻게 감지합니까?', a: '테스트 실행 전에 가져온 각 패키지가 대상 레지스트리에 실제로 존재하는지 확인하는 의존성 검증 단계를 추가하십시오. 해결할 수 없거나 게시 이력이 없는 패키지는 즉시 빌드를 실패시켜야 합니다.' },
            { q: 'AI 생성 코드에 어떤 보안 검사를 추가해야 합니까?', a: '수정된 모든 파일에 Bandit(Python), ESLint-Security(JavaScript) 또는 Snyk와 같은 SAST 도구를 실행하십시오. AI가 수정한 코드 경로에서 새로운 높음 또는 심각한 발견이 없을 것을 요구하십시오.' },
            { q: '환각된 API는 런타임 오류와 같습니까?', a: '환각 API는 모델이 만들어 낸, SDK나 서비스에 실제로 없는 메서드, 매개변수 또는 설정 옵션입니다. 동적 타입 코드에서는 올바르게 보이고 lint를 통과하다가 해당 줄이 실행될 때에야 실패할 수 있습니다. 런타임 오류는 증상이며, 환각 감지는 파이프라인의 더 이른 단계에서 원인을 잡는 것이 목표입니다.' },
            { q: 'AI 도구를 사용하여 AI 생성 코드를 검토할 수 있습니까?', a: '예. 다중 모델 교차 검증은 효과적인 패턴입니다: 한 모델이 코드를 생성하고 다른 모델이 검토합니다. 인증, 결제 처리 또는 인프라 구성과 같은 중요 위험 경로에서 가장 잘 작동합니다.' },
            { q: '팀을 느리게 하지 않고 AI 인식 품질 검사를 어떻게 도입합니까?', a: '병합을 차단하기 전에 데이터를 수집하기 위해 모든 새 규칙을 경고 모드로 시작하십시오. 팀이 감사 추적을 남기면서 비정상적이지만 유효한 경우에 계속 진행할 수 있도록 문서화된 예외를 허용하십시오.' },
            { q: 'slopsquatting이란 무엇이며 왜 위험합니까?', a: 'slopsquatting은 AI 모델이 그럴듯하게 들리지만 실제로는 어떤 레지스트리에도 존재하지 않는 패키지 이름을 만들어낼 때 발생합니다. 공격자가 나중에 악성 코드로 해당 이름을 등록하면, 이를 설치하는 모든 개발자는 공격자의 페이로드를 실행하게 됩니다.' },
            { q: 'AI 코드 리뷰 도구는 오탐과 환각을 어떻게 처리합니까?', a: '일반적인 방법은 리뷰 모델에 저장소 맥락을 더 제공하고, 병합을 막기 전에 테스트나 정적 분석으로 지적 사항을 확인하며, 잘못된 댓글에 대한 개발자 피드백을 모으는 것입니다. 도구마다 다르므로 자체 풀 리퀘스트에서 측정하십시오. 댓글 표본을 맞음과 틀림으로 분류하고 오류율이 허용 수준이 될 때까지 AI 댓글은 참고용으로 두십시오.' },
            { q: '병합 전에 문제 있는 AI 코드를 막는 CI/CD 품질 게이트는 어떻게 설정합니까?', a: '모든 풀 리퀘스트에서 테스트, SAST, 의존성 검사를 실행하고 보호 브랜치의 필수 상태 검사로 지정한 뒤, 인증·결제·인프라 변경에는 사람 승인을 요구하십시오. 그다음 작동을 증명하십시오. 일부러 가짜 패키지 이름을 넣은 테스트 풀 리퀘스트를 열어 병합이 차단되는지 확인합니다. 제품이 언어 모델을 호출한다면 직접 정한 기준값으로 고정 평가 세트도 CI에서 실행하십시오.' },
            { q: 'AI 생성 코드에는 어떤 개인정보 보호 규정이 적용됩니까?', a: '규정은 코드를 누가 작성했든 소프트웨어가 처리하는 개인정보에 적용됩니다. 한국에서는 개인정보 보호법(PIPA)과 개인정보보호위원회(PIPC)가 관련됩니다. 개인정보를 다루는 AI 코드는 다른 코드와 똑같이 검토하고 테스트하며, 코딩 도우미가 제공업체에 무엇을 전송하는지도 확인하십시오. 일반 정보이며 법률 자문이 아닙니다.' },
            { q: '보안 전문가가 없는 소규모 팀도 이 검사를 사용할 수 있습니까?', a: '네, 작게 시작하면 됩니다. 먼저 의존성 검사와 SAST 도구 하나를 추가하고, 오탐이 허용 수준이 되면 풀 리퀘스트의 필수 검사로 지정하며, 인증·결제·개인정보 변경은 두 번째 사람이 검토하게 하십시오. 추가 게이트는 유지할 수 있을 때만 늘리십시오.' },
          ],
        },
        relatedReading: {
          id: 'related-reading',
          title: '관련 읽을거리',
          items: [
            '[AI로 더 나은 코드 작성하기](/ko/prompt-engineering/write-better-code-with-ai) — 검토 가능한 출력을 생성하는 코드 생성을 위한 프롬프트 구조화 방법',
            '[AI 코드 리뷰: 도구와 검증](/ko/prompt-engineering/ai-code-review) — AI를 사용하여 코드 품질과 보안 검토하기',
            '[프롬프트 엔지니어링이란 무엇입니까?](/ko/prompt-engineering/what-is-prompt-engineering) — 신뢰할 수 있는 AI 출력을 위한 기본 원칙',
            '[프롬프트 인젝션과 보안](/ko/prompt-engineering/prompt-injection-and-security) — AI 지원 개발 파이프라인에 영향을 미치는 공격 패턴',
            '[AI 환각: 멈추는 방법](/ko/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — AI 생성 출력의 환각을 줄이는 기술',
            '[프롬프트 품질 평가 방법](/ko/prompt-engineering/how-to-evaluate-prompt-quality) — 코드 생성 품질에 적용 가능한 평가 프레임워크',
          ],
        },
        sources: {
          id: 'sources',
          title: '출처',
          items: [
            '[LLM 애플리케이션을 위한 OWASP Top 10](https://owasp.org/www-project-top-10-for-large-language-model-applications/) — OWASP, 2025. LLM 생성 코드 및 AI 지원 개발에 특정한 보안 위험.',
            '[GitHub CodeQL 문서](https://codeql.github.com/docs/) — GitHub. AI 수정 코드 경로의 보안 스캔에 사용되는 정적 분석 엔진.',
            '[Spracklen et al., "We Have a Package for You!"](https://arxiv.org/abs/2406.10279) — USENIX Security 2025.',
            '[Veracode 2025 GenAI Code Security Report](https://www.veracode.com/blog/genai-code-security-report/) — Veracode, 2025.',
            '[Pearce et al., "Asleep at the Keyboard?"](https://arxiv.org/abs/2108.09293) — 2021.',
            '[Snyk: Slopsquatting Mitigation Strategies](https://snyk.io/articles/slopsquatting-mitigation-strategies/) — Snyk.',
            '[NIST AI 위험 관리 프레임워크(AI RMF 1.0)](https://airc.nist.gov/Home) — NIST, 2023. 코드 품질과 거버넌스를 포함한 AI 시스템 위험 관리 프레임워크.',
          ],
        },
      },
    },
  };
